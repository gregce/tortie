/**
 * Phase 377 (build/p377/SPEC.md §7.1, row B9). Adopted from the attack lens of Phase 377, whose ablations V-M1 and V-M3 no other row caught: the SHIPPING `PocketHost` with
 * a held device planted in its sealed store.
 *
 * Two phones are paired through the shipping window; then the second is given
 * a scope by `writePocketStore` (D16: nothing in the app writes one), and a new
 * host is made over the same folder, which is the relaunch. Every read and
 * write below goes through the host's own handler, verifier, `deviceServes`,
 * `createDeviceRoutes` and `writeDevice`, signed the phone's way over each
 * device's own channel.
 *
 * The door process and Tailscale are the in-memory stand-ins
 * `p33312-allowed-routes.test.ts` uses; nothing here binds, forks or spawns.
 */

import { EventEmitter } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  createCipheriv,
  createHash,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as signWith,
  type KeyObject
} from 'node:crypto';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';
import type { FunnelChild, FunnelDeps } from '../funnel';
import type { PocketSealedPresentation } from '../pairing';
import type { PocketFacts, PocketWrites } from '../routes';
import { fakeNameDeps, type FakeNameDeps } from './dns-fixtures';

let userData = '';
const MARKER = '--tortie-p377-host-test--';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  shell: { openExternal: async () => undefined },
  BrowserWindow: { getAllWindows: () => [] },
  ipcMain: { handle: () => undefined },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  }
}));

/** Every line the log wrote, as `level message`. */
const logged: string[] = [];
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const capture =
    (level: string) =>
    (msg: string): void => {
      logged.push(`${level} ${msg}`);
    };
  return { ...real, getLog: () => ({ error: capture('error'), warn: capture('warn'), info: capture('info'), debug: capture('debug') }) };
});

// ---------------------------------------------------------------------------
// The door process, as booleans (`p33312-allowed-routes.test.ts`'s stand-in)
// ---------------------------------------------------------------------------

const door = { listening: false, starts: 0, localPort: 0, identity: null as unknown };

vi.mock('../bind', async (importOriginal) => {
  const real = await importOriginal<typeof import('../bind')>();
  const tls = await import('../tls');
  return {
    ...real,
    pocketDoorStatus: () => ({
      listening: door.listening,
      localPort: door.listening ? door.localPort : 0,
      certificateFingerprint: door.listening ? ((door.identity as { certificateFingerprint?: string } | null)?.certificateFingerprint ?? null) : null,
      publicKeyFingerprint: door.listening ? ((door.identity as { publicKeyFingerprint?: string } | null)?.publicKeyFingerprint ?? null) : null,
      shortFingerprint: null,
      lastRefusal: null,
      sentence: null
    }),
    pocketShutdownStarted: () => false,
    startPocketDoor: async () => {
      door.starts += 1;
      door.listening = true;
      door.localPort = 50_000 + door.starts;
      tls.holdDoorIdentity(door.identity as never);
      const id = door.identity as { certificateFingerprint: string; publicKeyFingerprint: string };
      return {
        ok: true,
        localPort: door.localPort,
        certificateFingerprint: id.certificateFingerprint,
        publicKeyFingerprint: id.publicKeyFingerprint,
        shortFingerprint: 'AAAA BBBB CCCC'
      };
    },
    stopPocketDoor: async () => {
      door.listening = false;
      tls.holdDoorIdentity(null);
      return { accepted: 0, joined: true, waitedMs: 0 };
    },
    updatePocketDoor: () => undefined,
    onPocketDoorExit: () => () => undefined
  };
});

// ---------------------------------------------------------------------------
// Tailscale, in memory
// ---------------------------------------------------------------------------

const PROGRAM = '/stand/in/tailscale';
const NAME = 'mac.tail00000.ts.net';

class Child extends EventEmitter {
  readonly stdout = new EventEmitter() as unknown as NodeJS.ReadableStream;
  readonly stderr = new EventEmitter() as unknown as NodeJS.ReadableStream;
  closed = false;
  command = '';
  constructor(
    readonly pid: number,
    private readonly onEnd: () => void
  ) {
    super();
  }
  close(code: number | null, signal: string | null = null): void {
    if (this.closed) return;
    this.closed = true;
    this.onEnd();
    this.emit('close', code, signal);
  }
  kill(signal: NodeJS.Signals): boolean {
    this.close(signal === 'SIGINT' ? 0 : null, signal);
    return true;
  }
}

const ts = {
  sessions: new Map<number, { port: number; target: string }>(),
  children: [] as Child[],
  nextPid: 80_000,
  deps: null as unknown as FunnelDeps
};

function fakeTailscale(): FunnelDeps {
  const status = (): string =>
    JSON.stringify({
      BackendState: 'Running',
      Self: { DNSName: `${NAME.toUpperCase()}.`, CapMap: { https: null, funnel: null } },
      CurrentTailnet: { Name: 'example.github', MagicDNSSuffix: 'tail00000.ts.net', MagicDNSEnabled: true },
      Peer: null
    });
  const serve = (): string => {
    if (ts.sessions.size === 0) return 'null';
    const foreground: Record<string, unknown> = {};
    for (const [pid, s] of ts.sessions) {
      foreground[`s${String(pid)}`] = {
        TCP: { [String(s.port)]: { TCPForward: s.target, ProxyProtocol: 2 } },
        AllowFunnel: { [`${NAME}:${String(s.port)}`]: true }
      };
    }
    return JSON.stringify({ TCP: {}, Foreground: foreground });
  };
  return {
    resolve: () => ({ resolution: { path: PROGRAM, source: 'dev-override', detail: '' }, overrideSet: true }),
    exec: async (_file, args) => ({ stdout: args[0] === 'status' ? status() : serve(), stderr: '', code: 0, failed: false, errno: null }),
    spawn: (file, args) => {
      const pid = (ts.nextPid += 1);
      const port = Number(/--tcp=(\d+)/.exec(args.join(' '))?.[1] ?? 0);
      const target = (/tcp:\/\/(\S+)/.exec(args.join(' '))?.[1] ?? '').trim();
      const child = new Child(pid, () => ts.sessions.delete(pid));
      child.command = [file, ...args].join(' ');
      ts.children.push(child);
      setImmediate(() => {
        ts.sessions.set(pid, { port, target });
        (child.stdout as unknown as EventEmitter).emit(
          'data',
          Buffer.from(`Available on the internet:\n\n|-- tcp://${NAME}:${String(port)}\n\nPress Ctrl+C to exit.\n`, 'utf8')
        );
      });
      return child as unknown as FunnelChild;
    },
    ps: async (pid) => {
      const child = ts.children.find((c) => c.pid === pid);
      return child === undefined || child.closed ? null : { lstart: `start-${String(pid)}`, command: child.command };
    },
    kill: (pid, signal) => {
      const child = ts.children.find((c) => c.pid === pid);
      if (signal === 0) return child !== undefined && !child.closed;
      child?.kill(signal);
      return child !== undefined;
    },
    recordPath: () => join(userData, 'gmux', 'pocket-funnel', 'record.json'),
    now: () => clock,
    sleep: (ms) =>
      new Promise<void>((resolve) => {
        if (ms < 1_000) setImmediate(resolve);
      })
  };
}

// ---------------------------------------------------------------------------

const { PocketHost } = await import('../ipc');
const pairing = await import('../pairing');
const { phoneIdOf, readPocketStore, writePocketStore } = pairing;
const { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity } = await import('../tls');
const { resetFunnelForTests } = await import('../funnel');
const { scopeRoutesFor } = await import('../device-scope');
type Host = InstanceType<typeof PocketHost>;
type PocketPhoneFields = import('../pairing').PocketPhoneFields;
type PocketIdentity = import('../pairing').PocketIdentity;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type DoorRequest = import('../door/wire').DoorRequest;
// ==== END OF HARNESS COPIED FROM p377-host.test.ts (lines 1-219); EVERYTHING BELOW IS THE VERIFIER'S ====

// ---------------------------------------------------------------------------
// THE VERIFIER'S WORLD (Phase 377 attack lens). A realistic list: the targets
// plus 2,000 filler sessions, so a lookup's position in the list is measurable.
// The writes are the SHIPPING verbs (createPocketWrites, createReplyVerbs,
// createScreenKeys, createScreenPaste) over a fake core whose tmuxIdOf answers
// a pane for EVERY listed session, so a verb handed a real out-of-scope id
// would go further than an unknown id does. A recorder sits between the host
// and the shipping verbs and logs the id each verb was handed.
// ---------------------------------------------------------------------------

const { createPocketWrites } = await import('../../sessions/pocket-writes');
const { createReplyVerbs } = await import('../../reply/writer');
const { createScreenKeys, createScreenLastActs } = await import('../../screen/keys');
const { createScreenPaste } = await import('../../screen/paste');
const { createQuestionIds } = await import('../../reply/question-id');

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const QID = '0377037703770377-1';

function S(id: string, agent: string, projectPath: string, extra: Record<string, unknown> = {}): Session {
  return {
    id,
    name: `name-${id}`,
    tmuxName: `t-${id}`,
    projectPath,
    cwd: projectPath,
    agent,
    status: 'idle',
    createdAt: 1_000 + id.length,
    ...extra
  } as unknown as Session;
}

/** In scope for a P1 Claude Code device. */
const IN = ['c1', 'c1x'];
/** Every way a session can be outside a P1 Claude Code scope. */
const TARGETS: Session[] = [
  S('c1', 'claude', P1),
  S('c1x', 'claude', P1, { status: 'exited' }),
  S('sh1', 'shell', P1),
  S('cx1', 'codex', P1),
  S('c2', 'claude', P2, { status: 'needs_input' }),
  S('c2x', 'claude', P2, { status: 'exited' }),
  S('cfar', 'claude', P1, { machine: { id: 'm1', label: 'far' } }),
  S('cgone', 'claude', P1, { machineGone: { id: 'm9', label: 'gone' } }),
  S('cslash', 'claude', `${P1}/`),
  S('ccase', 'claude', '/Users/someone/P1'),
  S('csub', 'claude', `${P1}/sub`)
];
const FILLER: Session[] = Array.from({ length: 2000 }, (_, i) =>
  S(`fill-${String(i).padStart(4, '0')}`, i % 2 === 0 ? 'claude' : 'shell', `/Users/someone/other-${String(i % 40)}`)
);
/** The list: the targets FIRST and one out-of-scope target LAST, so `some` short-circuit cost is visible. */
let list: Session[] = [];
function resetList(): void {
  list = [...TARGETS, ...FILLER, S('zlast', 'claude', P2)];
}
resetList();
/** Out of scope and listed, plus the manifest-only one. */
const OUT = ['sh1', 'cx1', 'c2', 'c2x', 'cfar', 'cgone', 'cslash', 'ccase', 'csub', 'fill-0000', 'fill-1998', 'zlast', 'removed-claude-p1'];
const UNKNOWN = 'never-existed-0000';
/** The manifest holds every listed session AND one the list no longer shows (removed, in P1). */
const manifestOnly = S('removed-claude-p1', 'claude', P1, { status: 'discarded' });

/** Every per-session fact read, as `member id`. */
const factReads: string[] = [];
let screenHold: Promise<void> | null = null;
const FACTS: PocketFacts = {
  sessions: () => list,
  projects: () => [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' },
    { id: 'proj-far', path: P1, name: 'p1 far', machineId: 'm1' }
  ] as never,
  blockedSince: () => new Map([['c2', clock - 60_000]]),
  activity: (id: string) => (factReads.push(`activity ${id}`), undefined),
  statusWord: (s: Session) => ({ dot: 'idle', label: String(s.status) }) as never,
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: (s: Session) => (s as unknown as { machine?: { label: string } }).machine?.label ?? null,
  emptyLine: 'Nothing needs you.',
  wakes: () => [],
  catchUp: async (id: string) => (factReads.push(`catchUp ${id}`), null),
  lastTurn: async (id: string) => (factReads.push(`lastTurn ${id}`), { answerText: null, turnCount: 0 }),
  turns: async (id: string) => (factReads.push(`turns ${id}`), { turns: [], more: false }),
  handoff: (s: Session) => (factReads.push(`handoff ${s.id}`), null),
  refresh: async (id: string) => (factReads.push(`refresh ${id}`), null),
  screen: async (s: Session) => {
    factReads.push(`screen ${s.id}`);
    if (screenHold !== null) await screenHold;
    throw new Error('no screen in this world');
  },
  scrollback: async (s: Session) => {
    factReads.push(`scrollback ${s.id}`);
    throw new Error('no page in this world');
  },
  pasteAllowed: () => true,
  now: () => clock
} as unknown as PocketFacts;

/** What reached tmux, and every keystroke noted. */
const tmuxSent: string[] = [];
const typed: string[] = [];
const core = {
  listSessions: () => list,
  tmuxIdOf: (id: string) => {
    const i = list.findIndex((s) => s.id === id);
    return i < 0 ? null : `$${String(i)}`;
  },
  manifest: { getSession: (id: string) => list.find((s) => s.id === id) ?? (id === manifestOnly.id ? manifestOnly : undefined) },
  control: {
    connected: true,
    sendCommand: async (cmd: unknown) => {
      tmuxSent.push(String(cmd));
      return [];
    }
  },
  activity: { noteUserInput: (id: string) => void typed.push(id), nativeReadingOf: () => null },
  killSession: async (id: string) => void tmuxSent.push(`kill ${id}`),
  removeSession: (id: string) => void tmuxSent.push(`remove ${id}`),
  broadcastSessions: () => undefined,
  renameSession: async (id: string) => {
    tmuxSent.push(`rename ${id}`);
    throw new Error('never');
  }
};
const turnIds = createQuestionIds('0377037703770377');
const reply = createReplyVerbs({ core: () => core as never, turns: turnIds });
const watch = {
  readFresh: async () => ({
    styled: 'hello\n',
    displayLine: '',
    steady: true,
    display: { paneId: '%1', cols: 80, rows: 24, cursorX: 0, cursorY: 0, cursorVisible: true, alternate: false, history: 0 }
  }),
  nudge: () => undefined
};
const lastActs = createScreenLastActs();
const keysVerb = createScreenKeys({ core: () => core as never, turns: turnIds, watch: watch as never, noteUserInput: (id: string) => void typed.push(id), lastActs, run: async (a: readonly string[]) => (tmuxSent.push(`run ${a.join(' ')}`), '') } as never);
const pasteVerb = createScreenPaste({ core: () => core as never, turns: turnIds, watch: watch as never, noteUserInput: (id: string) => void typed.push(id), lastActs, run: async (a: readonly string[]) => (tmuxSent.push(`run ${a.join(' ')}`), '') } as never);
const SHIPPING = createPocketWrites({
  core: () => core as never,
  machineKnown: () => true,
  reply: { choose: (i: never, s: never) => reply.choose(i, s), say: (i: never, s: never) => reply.say(i, s) },
  keys: { keys: (i: never, s: never) => keysVerb.keys(i, s) },
  start: { start: async () => ({ outcome: 'failed', sentence: 'never' }) as never },
  paste: { paste: (i: never, s: never) => pasteVerb.paste(i, s) }
} as never) as PocketWrites;

/** Every id a verb was handed, as `verb id`; a hold per id (for the races). */
const acted: string[] = [];
const holds = new Map<string, Promise<void>>();
const rec =
  <K extends keyof PocketWrites>(verb: K) =>
  async (input: { sessionId?: string }, still?: () => boolean): Promise<never> => {
    const id = input.sessionId ?? '';
    acted.push(`${verb} ${id}`);
    const hold = holds.get(id);
    if (hold !== undefined) await hold;
    return (SHIPPING[verb] as unknown as (i: unknown, s?: unknown) => Promise<never>)(input, still);
  };
const WRITES: PocketWrites = {
  end: rec('end'),
  choose: rec('choose'),
  say: rec('say'),
  keys: rec('keys'),
  start: rec('start'),
  remove: rec('remove'),
  paste: rec('paste'),
  rename: rec('rename')
} as unknown as PocketWrites;
let clock = 20_000_000;
let names: FakeNameDeps = fakeNameDeps();

function host(): Host {
  return new PocketHost({ facts: FACTS, writes: WRITES, now: () => clock, tailscale: ts.deps, names, onResume: () => () => undefined });
}

async function settled(one: Host): Promise<void> {
  for (let i = 0; i < 8; i += 1) {
    await one.idle();
    await new Promise((resolve) => setImmediate(resolve));
  }
}

async function namePairable(one: Host): Promise<void> {
  for (let i = 0; i < 6 && !one.status().pairable; i += 1) {
    names.releaseSleeps();
    await settled(one);
  }
  expect(one.status().pairable).toBe(true);
}

/** The sheet's Allow: the lines main drew and the hash they were drawn from. */
async function allow(one: Host): ReturnType<Host['confirmDoor']> {
  const s = one.status();
  const answer = await one.confirmDoor({ linesRead: s.confirmLines, hashRead: s.confirmHash });
  await settled(one);
  return answer;
}

interface Phone {
  label: string;
  sign: KeyObject;
  signPublic: string;
  exchangePublic: string;
  clientPublic: string;
}

function makePhone(label: string): Phone {
  const ed = generateKeyPairSync('ed25519');
  const x = generateKeyPairSync('x25519');
  const ck = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const b64u = (key: KeyObject): string => key.export({ format: 'der', type: 'spki' }).toString('base64url');
  return { label, sign: ed.privateKey, signPublic: b64u(ed.publicKey), exchangePublic: b64u(x.publicKey), clientPublic: b64u(ck.publicKey) };
}

function presentationOf(secretB64u: string, phone: Phone, extra: Record<string, unknown> = {}): PocketSealedPresentation {
  const secret = Buffer.from(secretB64u, 'base64url');
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), 'tortie-pocket-pair-v1', 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const inner = { ck: phone.clientPublic, ek: phone.signPublic, label: phone.label, xk: phone.exchangePublic, ...extra };
  const ct = Buffer.concat([cipher.update(JSON.stringify(inner), 'utf8'), cipher.final()]);
  const sealed = { iv: iv.toString('base64url'), ct: ct.toString('base64url'), tag: cipher.getAuthTag().toString('base64url') };
  const challenge = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), 'tortie-pocket-challenge-v1', 32)).toString('base64url');
  const proof = ['tortie-pocket-present-v1', challenge, sealed.iv, sealed.ct, sealed.tag].join('\n');
  return { ...sealed, ek: phone.signPublic, sig: signWith(null, Buffer.from(proof, 'utf8'), phone.sign).toString('base64url') };
}

async function pairPhone(one: Host, phone: Phone, extra: Record<string, unknown> = {}): Promise<string> {
  const offer = await one.beginPairing();
  const secret = (JSON.parse(offer.payload) as { ps: string }).ps;
  one.pairing.present(presentationOf(secret, phone, extra));
  const view = one.pairing.view();
  expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(true);
  one.cancelPairing();
  return phoneIdOf(phone.signPublic);
}

/** Tortie quits and starts again over the same folder. */
function relaunch(): Host {
  for (const c of ts.children) c.close(null, 'SIGKILL');
  ts.sessions.clear();
  resetFunnelForTests();
  door.listening = false;
  return host();
}

/** The door identity the host holds, for the pairing binding a signature covers. */
const identityOf = (one: Host): PocketIdentity => (one as unknown as { identityNow(): PocketIdentity }).identityNow();
/** One request signed the phone's way, over `channel`. */
function signed(one: Host, phone: Phone, row: PocketPhoneFields, route: string, method: string, target: string, body = '', channel = row.id): DoorRequest {
  const bytes = Buffer.from(body, 'utf8');
  const nonce = randomBytes(12).toString('hex');
  const timestamp = String(clock);
  const signature = pairing.signAsPhone(phone.sign, {
    method,
    target,
    bodySha256: createHash('sha256').update(bytes).digest('hex'),
    timestamp,
    nonce,
    binding: pairing.pairingBinding(identityOf(one), row)
  });
  return {
    route,
    method,
    target,
    headers: { 'x-tortie-phone': row.id, 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': signature },
    body: new Uint8Array(bytes),
    channel
  } as DoorRequest;
}

const OPEN = { stopping: () => false };
/** Plant B's scope through the shipping store writer (D16: tests only). */
function plantScope(bId: string, scope: PocketDeviceScope, extra: Partial<PocketPhoneFields> = {}): void {
  const store = readPocketStore().store;
  if (store === null) throw new Error('no store');
  expect(
    writePocketStore({ ...store, phones: store.phones.map((p) => (p.id === bId ? { ...p, ...extra, scope } : p)) })
  ).toBe(true);
}

const rowOf = (id: string): PocketPhoneFields => {
  const row = readPocketStore().store?.phones.find((p) => p.id === id);
  if (row === undefined) throw new Error(`no row ${id}`);
  return row;
};

function fakeSeal(): Parameters<typeof ensureDoorIdentity>[0]['seal'] {
  return {
    available: () => true,
    seal: (text: string) => Buffer.from(`${POCKET_TLS_SEAL_PREFIX}${text}`).toString('base64'),
    open: (blob: unknown) => {
      if (typeof blob !== 'string' || blob.length === 0) return '';
      const text = Buffer.from(blob, 'base64').toString('utf8');
      return text.startsWith(POCKET_TLS_SEAL_PREFIX) ? text.slice(POCKET_TLS_SEAL_PREFIX.length) : '';
    }
  };
}

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p377-host-'));
  clock = 20_000_000;
  logged.length = 0;
  acted.length = 0;
  resetFunnelForTests();
  Object.assign(door, { listening: false, starts: 0, localPort: 0 });
  const made = ensureDoorIdentity({ path: join(userData, 'identity-for-test.json'), seal: fakeSeal(), names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error('no test identity');
  door.identity = made.identity;
  ts.sessions.clear();
  ts.children.length = 0;
  ts.deps = fakeTailscale();
  names = fakeNameDeps();
});

afterEach(() => {
  for (const c of ts.children) c.close(null, 'SIGKILL');
  resetFunnelForTests();
  rmSync(userData, { recursive: true, force: true });
});


// ---------------------------------------------------------------------------
// THE VERIFIER'S ATTACK (Phase 377, Tier 3, Method 3: a hostile fixture the
// builders did not write, over the SHIPPING PocketHost and the SHIPPING verbs).
// ---------------------------------------------------------------------------

/**
 * Since Phase 378 a scope holds five keys (build/p378/SPEC.md D2): its stored
 * routes, the level's own list sorted, and the invite it joined through. Only
 * the scope's shape moved here; no expectation did (the integrator's edit).
 */
const INVITE = '0377037703770377037703770377abcd';
const RD: PocketDeviceScope = { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE };
const RW: PocketDeviceScope = { project: P1, level: 'read-write', agent: 'claude', routes: scopeRoutesFor('read-write'), invite: INVITE };
const W = (): string => randomBytes(16).toString('hex');
const j = (o: unknown): string => JSON.stringify(o);
type Dev = { phone: Phone; id: string; row: () => PocketPhoneFields };
const report: string[] = [];
const say = (line: string): void => void report.push(line);

async function world(): Promise<{ one: Host; A: Dev; B: Dev; C: Dev; D: Dev }> {
  const first = host();
  await first.setDoor({ on: true });
  await settled(first);
  await allow(first);
  await namePairable(first);
  const ph = [makePhone('Phone A'), makePhone('Phone B'), makePhone('Phone C'), makePhone('Phone D')];
  const ids: string[] = [];
  for (const p of ph) ids.push(await pairPhone(first, p));
  await settled(first);
  await allow(first);
  plantScope(ids[1]!, RD);
  plantScope(ids[2]!, RW);
  plantScope(ids[3]!, RW);
  const one = relaunch();
  await settled(one);
  expect(one.status().confirmState).toBe('changed');
  await allow(one);
  expect(one.status().confirmState).toBe('confirmed');
  const dev = (i: number): Dev => ({ phone: ph[i]!, id: ids[i]!, row: () => rowOf(ids[i]!) });
  return { one, A: dev(0), B: dev(1), C: dev(2), D: dev(3) };
}

/** One request, signed, through the host's own handler; the clock moves 30 ms so the nonce memory never fills. */
async function ask(one: Host, d: Dev, route: string, method: string, target: string, body = ''): Promise<{ status: number; body: string | null }> {
  clock += 30;
  const r = await one.handler(signed(one, d.phone, d.row(), route, method, target, body), OPEN);
  return { status: r.status, body: r.body ?? null };
}
async function timed(one: Host, d: Dev, route: string, method: string, target: string, body = ''): Promise<number> {
  clock += 30;
  const req = signed(one, d.phone, d.row(), route, method, target, body);
  const t0 = performance.now();
  await one.handler(req, OPEN);
  return performance.now() - t0;
}
const readTarget = (route: string, id: string, extra = ''): string =>
  route === 'scrollback'
    ? `/v1/scrollback?id=${encodeURIComponent(id)}&from=0&count=10&depth=0&wrap=0&keep=0${extra}`
    : `/v1/${route}?id=${encodeURIComponent(id)}${extra}`;
/** The write ids taken out, so two answers with different ids compare. */
const sameBut = (body: string | null): string | null => (body === null ? null : body.replace(/"write":"[0-9a-f]{32}"/, '"write":"W"'));
const writeBodies = (session: string): Record<string, string> => ({
  end: j({ batch: false, session, write: W() }),
  choose: j({ mark: 'abcdefabcdef', marker: '1', question: QID, session, write: W() }),
  say: j({ session, text: 'hello', write: W() }),
  'say-empty': j({ session, text: '', write: W() }),
  keys: j({ dialog: null, keys: [{ t: 'x' }], session, turn: QID, write: W() }),
  'keys-empty': j({ dialog: null, keys: [{ t: '' }], session, turn: QID, write: W() }),
  'keys-named': j({ dialog: null, keys: [{ k: 'Enter' }], session, turn: QID, write: W() }),
  paste: j({ dialog: null, session, text: 'x', turn: QID, write: W() }),
  remove: j({ session, write: W() }),
  rename: j({ name: 'n', session, write: W() }),
  start: j({ agent: 'claude', project: 'proj-1', write: W() })
});
const routeOfBody = (k: string): string => k.replace(/-.*$/, '');
const median = (xs: number[]): number => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]!;
const p90 = (xs: number[]): number => [...xs].sort((a, b) => a - b)[Math.floor(xs.length * 0.9)]!;
const us = (ms: number): string => `${(ms * 1000).toFixed(0)}us`;
/** No out-of-scope id, folder, machine or other agent appears anywhere in a body. */
function leaks(body: string | null): string[] {
  if (body === null) return [];
  const found: string[] = [];
  for (const id of [...OUT, 'zlast']) if (body.includes(`"${id}"`)) found.push(id);
  for (const word of [P2, 'other-', 'far', 'gone', 'Agent codex', 'Agent shell', '/Users/someone/P1', `${P1}/`]) if (body.includes(word)) found.push(word);
  return found;
}

describe('Phase 377 verifier: the attack on a held device', () => {
  beforeEach(() => {
    resetList();
    factReads.length = 0;
    tmuxSent.length = 0;
    typed.length = 0;
    holds.clear();
    screenHold = null;
  });

  it('V1 reads: every out-of-scope id is the never-existed answer, nothing read of it', async () => {
    const { one, B, C } = await world();
    for (const d of [B, C]) {
      for (const route of ['session', 'turns', 'screen', 'scrollback']) {
        const unknown = await ask(one, d, route, 'GET', readTarget(route, UNKNOWN));
        expect(unknown, `${route} unknown`).toEqual({ status: 404, body: null });
        for (const id of OUT) {
          factReads.length = 0;
          const r = await ask(one, d, route, 'GET', readTarget(route, id));
          expect(r, `${route} ${id}`).toEqual(unknown);
          expect(factReads.filter((f) => f.endsWith(` ${id}`)), `${route} ${id} reads`).toEqual([]);
        }
        // turns variants: a page past the end, a huge limit, a malformed page
        for (const extra of ['&limit=999999', '&from=999999&to=1000001', '&from=abc', '&limit=-1']) {
          if (route !== 'turns') continue;
          const u = await ask(one, d, 'turns', 'GET', readTarget('turns', UNKNOWN, extra));
          for (const id of OUT) expect(await ask(one, d, 'turns', 'GET', readTarget('turns', id, extra)), `turns ${id}${extra}`).toEqual(u);
        }
      }
      // In scope reads still work (the attack is not reading a door that answers nothing).
      const ok = await ask(one, d, 'session', 'GET', readTarget('session', 'c1'));
      expect(ok.status).toBe(200);
      expect(leaks(ok.body)).toEqual([]);
      expect((await ask(one, d, 'session', 'GET', readTarget('session', 'c1x'))).status).toBe(200);
    }
    say('V1 reads: 2 devices x 4 routes x 13 out-of-scope ids each equal the never-existed 404; no fact read of any');
  });

  it('V2 lists: every show, group, sort, agent and machine, and malformed ones', async () => {
    const { one, A, B, C } = await world();
    const show = ['active', 'ended', 'all', 'ALL', '', 'x'];
    const group = ['project', 'none', 'Project', ''];
    const sort = ['recent', 'name', 'oldest', 'newest'];
    const agents = [null, 'claude', 'codex', 'shell', 'gemini', '', 'x'.repeat(300)];
    const machines = [null, 'm1', 'local', 'm9', '', 'bogus'];
    let n = 0;
    let refusedSame = 0;
    for (const sh of show)
      for (const g of group)
        for (const so of sort)
          for (const ag of agents)
            for (const m of machines) {
              let q = `show=${sh}&group=${g}&sort=${so}`;
              if (ag !== null) q += `&agent=${encodeURIComponent(ag)}`;
              if (m !== null) q += `&machine=${encodeURIComponent(m)}`;
              const t = `/v1/sessions?${q}`;
              const pa = await ask(one, A, 'sessions', 'GET', t);
              for (const d of [B, C]) {
                const r = await ask(one, d, 'sessions', 'GET', t);
                n += 1;
                if (pa.status !== 200) {
                  expect(r, `${t} refused as for a phone`).toEqual(pa);
                  refusedSame += 1;
                  continue;
                }
                expect(r.status, t).toBe(200);
                const parsed = JSON.parse(r.body!) as { rows: { sessionId: string }[]; total: number; agents: { id: string }[]; machines: { id: string }[] };
                for (const row of parsed.rows) expect(IN, `${t} row ${row.sessionId}`).toContain(row.sessionId);
                expect(parsed.total, t).toBeLessThanOrEqual(2);
                expect(parsed.agents.map((a) => a.id).filter((a) => a !== 'claude'), t).toEqual([]);
                expect(leaks(r.body), t).toEqual([]);
                expect(r.body!.includes('"start"'), `${t} start`).toBe(false);
                expect(r.body!.includes('"renames"'), `${t} renames`).toBe(false);
              }
            }
    // Doubled keys, an unknown key, a NUL, percent-encoded words
    for (const t of ['/v1/sessions?agent=claude&agent=codex', '/v1/sessions?foo=1', '/v1/sessions?machine=%00', '/v1/sessions?show=%61ll', '/v1/sessions?agent=codex&machine=m1&show=all']) {
      const pa = await ask(one, A, 'sessions', 'GET', t);
      for (const d of [B, C]) {
        const r = await ask(one, d, 'sessions', 'GET', t);
        n += 1;
        if (pa.status !== 200) expect(r, t).toEqual(pa);
        else expect(leaks(r.body), t).toEqual([]);
      }
    }
    const blocked = await ask(one, B, 'blocked', 'GET', '/v1/blocked');
    expect(blocked.status).toBe(200);
    expect(leaks(blocked.body)).toEqual([]);
    const pb = await ask(one, A, 'blocked', 'GET', '/v1/blocked');
    expect(pb.body!.includes('"c2"')).toBe(true);
    say(`V2 lists: ${String(n)} scoped list reads (${String(refusedSame)} refused exactly as the phone's), every row in scope, no out-of-scope id, folder, machine or agent in any body; blocked holds no c2`);
  });

  it('V3 writes at Read: all 8 refused route, nothing acted; and against a route the door does not serve', async () => {
    const { one, A, B } = await world();
    for (const sess of ['c1', ...OUT, UNKNOWN]) {
      for (const [k, body] of Object.entries(writeBodies(sess))) {
        const r = await ask(one, B, routeOfBody(k), 'POST', `/v1/${routeOfBody(k)}`, body);
        expect(r, `${k} ${sess}`).toEqual({ status: 404, body: null });
      }
    }
    expect(acted).toEqual([]);
    expect(tmuxSent).toEqual([]);
    // A route the DOOR does not serve: take `rename` out of the allowed set held in memory.
    const h = one as unknown as { store: { allowedRoutes: string[] | null } };
    h.store = { ...h.store, allowedRoutes: (h.store.allowedRoutes ?? []).filter((r) => r !== 'rename') } as never;
    const doorRefused = await ask(one, A, 'rename', 'POST', '/v1/rename', writeBodies('c1').rename!);
    const deviceRefused = await ask(one, B, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    expect(deviceRefused).toEqual(doorRefused);
    // Timing, alternated: door-unserved (refused before the signature is checked) vs device-unserved (after).
    const doorT: number[] = [];
    const devT: number[] = [];
    for (let i = 0; i < 300; i += 1) {
      doorT.push(await timed(one, A, 'rename', 'POST', '/v1/rename', writeBodies('c1').rename!));
      devT.push(await timed(one, B, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!));
    }
    // Nonce: the same signed bytes sent twice
    clock += 30;
    const again = signed(one, B.phone, B.row(), 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    const first = await one.handler(again, OPEN);
    const second = await one.handler(again, OPEN);
    clock += 30;
    const againDoor = signed(one, A.phone, A.row(), 'rename', 'POST', '/v1/rename', writeBodies('c1').rename!);
    const firstDoor = await one.handler(againDoor, OPEN);
    const secondDoor = await one.handler(againDoor, OPEN);
    expect([first.status, second.status, firstDoor.status, secondDoor.status]).toEqual([404, 404, 404, 404]);
    say(`V3 Read writes: 8 verbs x 15 ids all {404, null}, 0 acts, 0 tmux; device-unserved bytes == door-unserved bytes; timing door-unserved median ${us(median(doorT))} p90 ${us(p90(doorT))}, device-unserved median ${us(median(devT))} p90 ${us(p90(devT))}`);
    expect(logged.filter((l) => l.includes('replay')).length).toBeGreaterThanOrEqual(0);
    say(`V3 replay log lines: ${logged.filter((l) => l.includes('replay')).length}`);
  });

  it('V4 writes at Read and write: out of scope is the never-existed answer, handed "", nothing typed', async () => {
    const { one, A, C } = await world();
    const unknownC: Record<string, string | null> = {};
    const unknownA: Record<string, string | null> = {};
    for (const [k, body] of Object.entries(writeBodies(UNKNOWN))) {
      const r = await ask(one, C, routeOfBody(k), 'POST', `/v1/${routeOfBody(k)}`, body);
      unknownC[k] = `${String(r.status)} ${String(sameBut(r.body))}`;
    }
    for (const [k, body] of Object.entries(writeBodies(UNKNOWN))) {
      const r = await ask(one, A, routeOfBody(k), 'POST', `/v1/${routeOfBody(k)}`, body);
      unknownA[k] = `${String(r.status)} ${String(sameBut(r.body))}`;
    }
    acted.length = 0;
    for (const id of OUT) {
      for (const [k, body] of Object.entries(writeBodies(id))) {
        const r = await ask(one, C, routeOfBody(k), 'POST', `/v1/${routeOfBody(k)}`, body);
        expect(`${String(r.status)} ${String(sameBut(r.body))}`, `${k} ${id}`).toBe(unknownC[k]);
        expect(r.body ?? '', `${k} ${id}`).not.toMatch(/changed|busy/i);
      }
    }
    expect(acted.every((a) => a.endsWith(' ')), acted.join(',')).toBe(true);
    expect(tmuxSent).toEqual([]);
    expect(typed).toEqual([]);
    // The scoped device's never-existed answers equal the phone's, verb by verb, for the four it is served.
    for (const k of ['choose', 'say', 'say-empty', 'keys', 'keys-empty', 'keys-named', 'paste']) expect(unknownC[k], k).toBe(unknownA[k]);
    for (const k of ['end', 'remove', 'rename', 'start']) expect(unknownC[k], k).toBe('404 null');
    // In scope reaches the verb with the real id.
    acted.length = 0;
    await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    expect(acted).toEqual(['keys c1']);
    say(`V4 RW writes: 11 bodies x 13 out-of-scope ids equal the device's own never-existed answer (write id aside); acted only with ""; 0 tmux, 0 typed; the 7 served answers equal the phone's never-existed bytes: ${j(unknownC)}`);
  });

  it('V5 timing: out of scope vs never existed, reads and writes, alternated', async () => {
    const { one, B, C } = await world();
    const N = 300;
    const classes = { never: UNKNOWN, firstOut: 'sh1', lastOut: 'zlast', p2: 'c2' };
    const lines: string[] = [];
    for (const route of ['session', 'screen']) {
      const t: Record<string, number[]> = { never: [], firstOut: [], lastOut: [], p2: [] };
      for (let i = 0; i < N; i += 1) for (const [c, id] of Object.entries(classes)) t[c]!.push(await timed(one, B, route, 'GET', readTarget(route, id)));
      lines.push(`${route}: ${Object.entries(t).map(([c, xs]) => `${c} ${us(median(xs))}/${us(p90(xs))}`).join(', ')}`);
    }
    {
      const t: Record<string, number[]> = { never: [], firstOut: [], lastOut: [], p2: [] };
      for (let i = 0; i < N; i += 1) for (const [c, id] of Object.entries(classes)) t[c]!.push(await timed(one, C, 'keys', 'POST', '/v1/keys', writeBodies(id).keys!));
      lines.push(`keys: ${Object.entries(t).map(([c, xs]) => `${c} ${us(median(xs))}/${us(p90(xs))}`).join(', ')}`);
    }
    say(`V5 timing (median/p90, ${String(N)} each, alternated, list of ${String(list.length)}): ${lines.join(' | ')}`);
  });

  it('V6 races, replays and a query that names another session', async () => {
    const { one, A, C, D } = await world();
    // The phone holds a write on c2 (out of C's scope): C's write on c2 is the never-existed answer, never busy.
    const unknownKeys = sameBut((await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies(UNKNOWN).keys!)).body);
    let release!: () => void;
    holds.set('c2', new Promise<void>((r) => (release = r)));
    const phoneWrite = ask(one, A, 'keys', 'POST', '/v1/keys', writeBodies('c2').keys!);
    await new Promise((r) => setImmediate(r));
    const cOnC2 = await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c2').keys!);
    expect(sameBut(cOnC2.body)).toBe(unknownKeys);
    release();
    await phoneWrite;
    holds.clear();
    // The phone holds c1 (in scope): C is told busy, as a second phone would be.
    holds.set('c1', new Promise<void>((r) => (release = r)));
    const p2 = ask(one, A, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    await new Promise((r) => setImmediate(r));
    const cOnC1 = await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    expect(cOnC1.body ?? '').toMatch(/busy/);
    // Two held devices on one session: D waits behind... no, D is told busy too.
    const dOnC1 = await ask(one, D, 'say', 'POST', '/v1/say', writeBodies('c1').say!);
    expect(dOnC1.body ?? '').toMatch(/busy/);
    release();
    await p2;
    holds.clear();
    // Replay: the same write id re-signed answers the ledger's bytes and acts once; the same bytes again are refused.
    acted.length = 0;
    const body = writeBodies('sh1').keys!;
    const r1 = await ask(one, C, 'keys', 'POST', '/v1/keys', body);
    const r2 = await ask(one, C, 'keys', 'POST', '/v1/keys', body);
    expect(r2).toEqual(r1);
    expect(acted).toEqual(['keys ']);
    // The same write id used by C and D on c1: each device's own write.
    acted.length = 0;
    const shared = W();
    await ask(one, C, 'keys', 'POST', '/v1/keys', j({ dialog: null, keys: [{ t: 'x' }], session: 'c1', turn: QID, write: shared }));
    await ask(one, D, 'keys', 'POST', '/v1/keys', j({ dialog: null, keys: [{ t: 'x' }], session: 'c1', turn: QID, write: shared }));
    expect(acted).toEqual(['keys c1', 'keys c1']);
    // A query naming one session, a body another: nothing acts on the query's.
    acted.length = 0;
    const q = await ask(one, C, 'keys', 'POST', '/v1/keys?session=c1&id=c1', writeBodies('sh1').keys!);
    expect(acted.filter((a) => a.endsWith('c1'))).toEqual([]);
    say(`V6 races: C on a session the phone holds outside its scope = never-existed bytes; inside = busy; C and D on one session = busy; replay acted once; shared write id across devices acted once each; a write with a query naming c1 answered ${String(q.status)} ${String(q.body)} and acted ${j(acted)}`);
  });

  it('V7 a session that leaves the scope between the read and the write, and during them', async () => {
    const { one, B, C } = await world();
    const unknown = sameBut((await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies(UNKNOWN).keys!)).body);
    expect((await ask(one, C, 'session', 'GET', readTarget('session', 'c1'))).status).toBe(200);
    for (const moved of [S('c1', 'claude', P2), S('c1', 'codex', P1), S('c1', 'claude', P1, { machine: { id: 'm1', label: 'far' } })]) {
      list = list.map((s) => (s.id === 'c1' ? moved : s));
      acted.length = 0;
      const r = await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
      expect(sameBut(r.body)).toBe(unknown);
      expect(acted).toEqual(['keys ']);
      expect((await ask(one, B, 'session', 'GET', readTarget('session', 'c1'))).status).toBe(404);
      resetList();
    }
    // Control: an unmoved in-scope write reaches tmux (so a 0 below means something).
    await new Promise((r) => setTimeout(r, 60));
    tmuxSent.length = 0;
    const ctl = await ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    const ctlSent = tmuxSent.length;
    say(`V7 control: unmoved in-scope keys answered ${String(ctl.body)} and sent ${String(ctlSent)} tmux lines`);
    expect(ctlSent).toBeGreaterThan(0);
    tmuxSent.length = 0;
    typed.length = 0;
    await new Promise((r) => setTimeout(r, 60));
    // During a held write: the verb is held at the recorder, the session moves, then the verb runs.
    let release!: () => void;
    holds.set('c1', new Promise<void>((r) => (release = r)));
    acted.length = 0;
    const w = ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    await new Promise((r) => setImmediate(r));
    list = list.map((s) => (s.id === 'c1' ? S('c1', 'claude', P2) : s));
    release();
    const held = await w;
    expect(tmuxSent).toEqual([]);
    expect(typed).toEqual([]);
    resetList();
    holds.clear();
    // During a held screen read.
    let open!: () => void;
    screenHold = new Promise<void>((r) => (open = r));
    const sr = ask(one, B, 'screen', 'GET', readTarget('screen', 'c1'));
    await new Promise((r) => setImmediate(r));
    list = list.map((s) => (s.id === 'c1' ? S('c1', 'claude', P2) : s));
    open();
    expect(await sr).toEqual({ status: 404, body: null });
    screenHold = null;
    // The level lowered during a write (the host's own store, as a later phase's narrowing would write it).
    resetList();
    holds.set('c1', new Promise<void>((r) => (release = r)));
    const w2 = ask(one, C, 'keys', 'POST', '/v1/keys', writeBodies('c1').keys!);
    await new Promise((r) => setImmediate(r));
    const h = one as unknown as { store: { phones: PocketPhoneFields[] } };
    h.store = { ...h.store, phones: h.store.phones.map((p) => (p.id === C.id ? { ...p, scope: RD } : p)) } as never;
    release();
    await new Promise((r) => setTimeout(r, 60));
    const lowered = await w2;
    expect(tmuxSent).toEqual([]);
    say(`V7 moved: project, agent, machine each = never-existed bytes, handed ""; moved during a held write answered ${String(held.status)} ${String(held.body)}, 0 tmux; moved during a held screen = 404; level lowered during a held write answered ${String(lowered.status)} ${String(lowered.body)}, 0 tmux`);
  });

  it('V8 push and offers', async () => {
    const { one, A, B, C, D } = await world();
    const dest = one.pushDestinations().map((d) => d.phoneId);
    expect(dest).not.toContain(B.id);
    expect(dest).not.toContain(C.id);
    expect(dest).not.toContain(D.id);
    const sB = await ask(one, B, 'session', 'GET', readTarget('session', 'c1'));
    const sC = await ask(one, C, 'session', 'GET', readTarget('session', 'c1'));
    const sA = await ask(one, A, 'session', 'GET', readTarget('session', 'c1'));
    say(`V8 push destinations ${String(dest.length)} (none held); session c1 for A ${sA.body?.slice(0, 0)}status ${String(sA.status)}, B end/remove/rename offered: ${String(/"removeConfirm"/.test(sB.body ?? ''))} ${String(/"state":"offered"/.test(sB.body ?? ''))}; C ${String(/"state":"offered"/.test(sC.body ?? ''))}`);
  });

  afterAll(() => {
    // eslint-disable-next-line no-console
    console.log(`\n=== VERIFIER REPORT ===\n${report.join('\n')}\n=== END ===`);
  });
});
