/**
 * Phase 379 (build/p379/SPEC.md §9.1, rows O1 to O9): the SHIPPING `PocketHost`
 * with an Orchestrator Mac in its sealed store, a phone beside it, and the peer
 * and orchestrator ports recorded.
 *
 *   O1  THE ONE DISPATCH: a phone's request reaches the shipping handler and is
 *       answered as the shipping composer answers it, and a peer request
 *       reaches the peer handler and its port, never the phone's handler.
 *   O2  The posted peer set is non-empty exactly while a held device or an open
 *       invite names all four peer routes, and only while a peer port was
 *       handed; it is posted when it moves and at no other time.
 *   O3  `proposeShare(folder, 'orchestrator')` draws D13's line and refuses,
 *       minting nothing, a folder with no remote a clone may read over https,
 *       and a host with no composition to make the folder; a Sessions draft is
 *       the parent's, key for key.
 *   O4  `confirmShare` makes the hub, the folder and the hub row AFTER the
 *       record and the store write, for an Orchestrator invite alone; a press
 *       whose remote went is refused before anything is recorded; a hub that
 *       could not be made takes its link back and says so on the next draft.
 *   O5  `signWayback` signs under the REVERSE binding: the second Mac's
 *       way-back verifier admits it, a forward binding over the same bytes is
 *       refused, a replay is refused, and no device but an Orchestrator Mac is
 *       signed for.
 *   O6  `deviceKeys` answers an Orchestrator Mac's public keys, label and scope
 *       and nothing else, no private key among them; `doorExchangeKey` the door's
 *       public `dx`.
 *   O7  `removePhone` drops the release through the peer port, after the row
 *       left and before the press's first await, and tells the sharing side.
 *   O8  `listRevision` moves for a change the joined Mac draws and not for an
 *       age, and is composed over the very answer that Mac reads.
 *   O9  `writeMarks` answers exactly what `onWrote` told, and a Remove takes
 *       the Mac's marks with it.
 *
 * The door process and Tailscale are the in-memory stand-ins
 * `p377-host.test.ts` and `p378-door.test.ts` use, with every start input and
 * update recorded; nothing here binds, forks or spawns, and no key here is
 * anybody's.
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
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketSessionsAnswer } from '@shared/ipc/pocket';
import type { SharedWroteMark } from '@shared/ipc/sharing';
import type { Session } from '@shared/types';
import type { FunnelChild, FunnelDeps } from '../funnel';
import type { PocketSealedPresentation } from '../pairing';
import type { PocketPeerPort } from '../peer-server';
import type { PocketFacts, PocketWrites } from '../routes';
import { fakeNameDeps, type FakeNameDeps } from './dns-fixtures';

let userData = '';
const MARKER = '--tortie-p379-host-test--';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  shell: { openExternal: async () => undefined },
  clipboard: { writeText: () => undefined },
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
// The door process, as booleans that RECORD every start input and update
// ---------------------------------------------------------------------------

type DoorUpdate = { pins?: unknown[]; windowOpen?: boolean; windowUntil?: number; routes?: readonly string[]; peer?: readonly string[] };

const door = {
  listening: false,
  starts: 0,
  localPort: 0,
  identity: null as unknown,
  updates: [] as DoorUpdate[],
  inputs: [] as { peer: readonly string[] | undefined }[]
};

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
    startPocketDoor: async (input: { peer?: readonly string[] }) => {
      door.starts += 1;
      door.listening = true;
      door.localPort = 50_000 + door.starts;
      door.inputs.push({ peer: input.peer === undefined ? undefined : [...input.peer] });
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
    updatePocketDoor: (update: DoorUpdate) => {
      if (door.listening) door.updates.push({ ...update, ...(update.peer === undefined ? {} : { peer: [...update.peer] }) });
    },
    onPocketDoorExit: () => () => undefined
  };
});

// ---------------------------------------------------------------------------
// Tailscale, in memory (`p377-host.test.ts`'s stand-in)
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
  nextPid: 79_000,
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
const { phoneIdOf, readPocketStore, writePocketStore, PocketRequestVerifier } = pairing;
const { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity } = await import('../tls');
const { resetFunnelForTests } = await import('../funnel');
const { scopeRoutesFor } = await import('../device-scope');
const { createPocketRoutes } = await import('../routes');
const crypto = await import('../door-crypto');
type Host = InstanceType<typeof PocketHost>;
type PocketPhoneFields = import('../pairing').PocketPhoneFields;
type PocketIdentity = import('../pairing').PocketIdentity;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type DoorForwarded = import('../door/wire').DoorForwarded;

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const P3 = '/Users/someone/p3';
const QID = '0379037903790379-1';
const OPEN = { stopping: () => false };
const PEER_IDS = ['hold', 'pull', 'propose', 'answer'];

let clock = 1_800_000_000_000;
let names: FakeNameDeps = fakeNameDeps();

function S(id: string, agent: string, projectPath: string): Session {
  return { id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath, cwd: projectPath, agent, status: 'idle', createdAt: clock - 3_600_000 } as unknown as Session;
}

let SESSIONS: Session[] = [];

const FACTS: PocketFacts = {
  sessions: () => SESSIONS,
  projects: () => [],
  blockedSince: () => new Map(),
  activity: () => undefined,
  statusWord: (s) => ({ dot: s.status === 'needs_input' ? 'attention' : 'idle', label: s.status }),
  agentLabel: (id) => id,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you',
  wakes: () => [],
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  now: () => clock
};

/** Every write the host's writes were handed, as `verb session`. */
const acted: string[] = [];
const WRITES: PocketWrites = {
  end: async (i) => (acted.push(`end ${i.sessionId}`), { outcome: 'done' }),
  choose: async (i) => (acted.push(`choose ${i.sessionId}`), { outcome: 'done' }),
  say: async (i) => (acted.push(`say ${i.sessionId}`), { outcome: 'done' }),
  keys: async (i) => (acted.push(`keys ${i.sessionId}`), { outcome: 'done' }),
  start: async () => (acted.push('start'), { outcome: 'failed', sentence: 'never' }),
  remove: async (i) => (acted.push(`remove ${i.sessionId}`), { outcome: 'done' }),
  paste: async (i) => (acted.push(`paste ${i.sessionId}`), { outcome: 'done' }),
  rename: async (i) => (acted.push(`rename ${i.sessionId}`), { outcome: 'done', name: 'n' })
} as PocketWrites;

// ---------------------------------------------------------------------------
// The two ports, recorded
// ---------------------------------------------------------------------------

/** Every call the peer port was handed, as `member device …`. */
const peerCalls: string[] = [];
/** Whether the removed device's row was still in the store when the port was told. */
const storeHeldRemoved: boolean[] = [];
const PEER: PocketPeerPort = {
  hold: async (device, query) => (peerCalls.push(`hold ${device.id} ${query.toString()}`), { held: device.id }),
  pull: async (device) => (peerCalls.push(`pull ${device.id}`), { page: 1 }),
  propose: async (device) => (peerCalls.push(`propose ${device.id}`), { outcome: 'done' }),
  answer: async (device) => (peerCalls.push(`answer ${device.id}`), { taken: true }),
  deviceRemoved: (deviceId) => {
    peerCalls.push(`removed ${deviceId}`);
    storeHeldRemoved.push(readPocketStore().store?.phones.some((p) => p.id === deviceId) ?? false);
  }
};

/** Each folder's remote as its git configuration holds it, for the orchestrator port. */
const remotes = new Map<string, string | null>();
/** Every hub made, as `folder name`, with what the record and the store held at that moment. */
const hubCalls: { folder: string; name: string; storedInvites: string[]; recordHash: string | null; doorHash: string }[] = [];
let hubAnswer: { ok: true } | { ok: false; sentence: string } = { ok: true };
const keysSent = new Map<string, number | null>();
let current: Host | null = null;
const ORCHESTRATOR = {
  remoteOf: (folder: string): string | null => remotes.get(folder) ?? null,
  makeHub: async (folder: string, name: string): Promise<{ ok: true } | { ok: false; sentence: string }> => {
    hubCalls.push({
      folder,
      name,
      storedInvites: (readPocketStore().store?.invites ?? []).map((i) => i.id),
      recordHash: pairing.pocketRecordOnFile().record?.hash ?? null,
      doorHash: current === null ? '' : pairing.pocketExecutionHash(current.fields())
    });
    return hubAnswer;
  },
  keysSent: (deviceId: string): number | null => keysSent.get(deviceId) ?? null
};

function host(extra: { peer?: PocketPeerPort | null; orchestrator?: typeof ORCHESTRATOR | null } = {}): Host {
  const one = new PocketHost({
    facts: FACTS,
    writes: WRITES,
    now: () => clock,
    tailscale: ts.deps,
    names,
    onResume: () => () => undefined,
    ...(extra.peer === null ? {} : { peer: extra.peer ?? PEER }),
    ...(extra.orchestrator === null ? {} : { orchestrator: extra.orchestrator ?? ORCHESTRATOR })
  });
  current = one;
  return one;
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
async function allow(one: Host): Promise<void> {
  const s = one.status();
  await one.confirmDoor({ linesRead: s.confirmLines, hashRead: s.confirmHash });
  await settled(one);
}

interface Device {
  label: string;
  sign: KeyObject;
  signPublic: string;
  exchange: KeyObject;
  exchangePublic: string;
  clientPublic: string;
}

function makeDevice(label: string): Device {
  const ed = generateKeyPairSync('ed25519');
  const x = generateKeyPairSync('x25519');
  const ck = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const b64u = (key: KeyObject): string => key.export({ format: 'der', type: 'spki' }).toString('base64url');
  return { label, sign: ed.privateKey, signPublic: b64u(ed.publicKey), exchange: x.privateKey, exchangePublic: b64u(x.publicKey), clientPublic: b64u(ck.publicKey) };
}

/** A phone's presentation, sealed under the PHONE's infos with a hand-written seal (`p377-host.test.ts`'s). */
function presentationOf(secretB64u: string, who: Device): PocketSealedPresentation {
  const secret = Buffer.from(secretB64u, 'base64url');
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), 'tortie-pocket-pair-v1', 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const inner = { ck: who.clientPublic, ek: who.signPublic, label: who.label, xk: who.exchangePublic };
  const ct = Buffer.concat([cipher.update(JSON.stringify(inner), 'utf8'), cipher.final()]);
  const sealed = { iv: iv.toString('base64url'), ct: ct.toString('base64url'), tag: cipher.getAuthTag().toString('base64url') };
  const challenge = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), 'tortie-pocket-challenge-v1', 32)).toString('base64url');
  const proof = ['tortie-pocket-present-v1', challenge, sealed.iv, sealed.ct, sealed.tag].join('\n');
  return { ...sealed, ek: who.signPublic, sig: signWith(null, Buffer.from(proof, 'utf8'), who.sign).toString('base64url') };
}

async function pairPhone(one: Host, who: Device): Promise<string> {
  const offer = await one.beginPairing();
  const secret = (JSON.parse(offer.payload) as { ps: string }).ps;
  one.pairing.present(presentationOf(secret, who));
  const view = one.pairing.view();
  expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(true);
  one.cancelPairing();
  return phoneIdOf(who.signPublic);
}

/** Tortie quits and starts again over the same folder. */
function relaunch(extra: Parameters<typeof host>[0] = {}): Host {
  for (const c of ts.children) c.close(null, 'SIGKILL');
  ts.sessions.clear();
  resetFunnelForTests();
  door.listening = false;
  return host(extra);
}

const identityOf = (one: Host): PocketIdentity => (one as unknown as { identityNow(): PocketIdentity }).identityNow();

const rowOf = (id: string): PocketPhoneFields => {
  const row = readPocketStore().store?.phones.find((p) => p.id === id);
  if (row === undefined) throw new Error(`no row ${id}`);
  return row;
};

/** One request signed the device's own way over its own channel, of either table. */
function signed(one: Host, who: Device, row: PocketPhoneFields, route: string, method: string, target: string, body = ''): DoorForwarded {
  const bytes = Buffer.from(body, 'utf8');
  const nonce = randomBytes(12).toString('hex');
  const timestamp = String(clock);
  const signature = pairing.signAsPhone(who.sign, {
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
    channel: row.id
  } as DoorForwarded;
}

const keysBody = (session: string): string =>
  JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session, turn: QID, write: randomBytes(16).toString('hex') });

/** Plant a device's scope through the shipping store writer (377 D16: tests only). */
function plantScope(id: string, scope: PocketDeviceScope): void {
  const store = readPocketStore().store;
  if (store === null) throw new Error('no store');
  expect(writePocketStore({ ...store, phones: store.phones.map((p) => (p.id === id ? { ...p, scope } : p)) })).toBe(true);
}

const INVITE = '0379037903790379037903790379abcd';
const orchestratorScope = (level: 'read' | 'read-write'): PocketDeviceScope => ({
  project: P1,
  level,
  agent: 'claude',
  routes: scopeRoutesFor(level, 'orchestrator'),
  invite: INVITE
});
const sessionsScope = (level: 'read' | 'read-write'): PocketDeviceScope => ({ project: P1, level, agent: 'claude', routes: scopeRoutesFor(level), invite: INVITE });

/** A door switched on, allowed, published, and its name answered. */
async function publishedHost(extra: Parameters<typeof host>[0] = {}): Promise<Host> {
  const one = host(extra);
  await one.setDoor({ on: true });
  await settled(one);
  await allow(one);
  expect(one.status()).toMatchObject({ state: 'listening', confirmState: 'confirmed' });
  await namePairable(one);
  return one;
}

/**
 * Phone A paired, Mac B paired then held to `scope` (planted), the relaunch
 * that reads it, and his Allow over the door that names it.
 */
async function withHeld(scope: PocketDeviceScope, extra: Parameters<typeof host>[0] = {}): Promise<{ one: Host; a: Device; b: Device; aId: string; bId: string }> {
  const first = await publishedHost(extra);
  const a = makeDevice('Phone A');
  const b = makeDevice('Mac B');
  const aId = await pairPhone(first, a);
  const bId = await pairPhone(first, b);
  plantScope(bId, scope);
  const one = relaunch(extra);
  await settled(one);
  await allow(one);
  expect(one.status()).toMatchObject({ state: 'listening', confirmState: 'confirmed' });
  return { one, a, b, aId, bId };
}

/** His Share of `folder` through the sheet's two presses, as `flavor`. */
function share(one: Host, folder: string, flavor?: 'sessions' | 'orchestrator'): { link: string; invite: string; before: string } {
  const before = pairing.pocketExecutionHash(one.fields());
  const draft = one.proposeShare(folder, flavor);
  expect(draft.refusal).toBeNull();
  const made = one.confirmShare({ draft: draft.draft, linesRead: [draft.line, ...draft.details], hashRead: draft.hash });
  expect(made).toMatchObject({ ok: true, refusal: null });
  if (made.link === null || made.invite === null) throw new Error('no link');
  return { link: made.link, invite: made.invite, before };
}

/** A Mac that joins by `link`, sealed and signed under the SHARE infos through the host's own `/pair`. */
async function joinAsMac(one: Host, link: string, who: Device): Promise<string> {
  const ps = new URL(link).searchParams.get('ps');
  if (ps === null) throw new Error('no secret in the link');
  const presented = { label: who.label, signingKey: who.signPublic, exchangeKey: who.exchangePublic, clientKey: who.clientPublic };
  const body = crypto.sealPresentationWith(Buffer.from(ps, 'base64url'), crypto.SHARE_PAIRING_INFOS, presented, who.sign);
  const answer = await one.handler({ route: 'pair', presentation: JSON.parse(body.toString('utf8')) } as DoorForwarded, OPEN);
  expect(answer.status).toBe(200);
  expect(JSON.parse(answer.body ?? '{}')).toMatchObject({ state: 'allowed' });
  return phoneIdOf(who.signPublic);
}

/** The peer sets the door was told after its last start, in order. */
const peerUpdates = (): (readonly string[])[] => door.updates.filter((u) => u.peer !== undefined).map((u) => u.peer ?? []);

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
  userData = mkdtempSync(join(tmpdir(), 'p379-host-'));
  clock = 1_800_000_000_000;
  logged.length = 0;
  acted.length = 0;
  peerCalls.length = 0;
  storeHeldRemoved.length = 0;
  hubCalls.length = 0;
  hubAnswer = { ok: true };
  keysSent.clear();
  remotes.clear();
  remotes.set(P1, 'git@github.com:someone/p1.git');
  remotes.set(P2, 'http://example.invalid/someone/p2.git');
  remotes.set(P3, null);
  current = null;
  SESSIONS = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-codex-p1', 'codex', P1), S('s-claude-p2', 'claude', P2)];
  resetFunnelForTests();
  Object.assign(door, { listening: false, starts: 0, localPort: 0 });
  door.updates.length = 0;
  door.inputs.length = 0;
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
// O1
// ---------------------------------------------------------------------------

describe('O1: one dispatch, a phone to the shipping handler and a peer route to the peer handler', () => {
  it('O1: a phone is answered by the shipping composer and reaches no port; an Orchestrator Mac’s hold reaches the peer port', async () => {
    const { one, a, b, aId, bId } = await withHeld(orchestratorScope('read'));
    const aRow = rowOf(aId);
    const bRow = rowOf(bId);
    const query = 'show=all&group=project&sort=recent';
    // The phone's read, answered as the shipping composer answers it, byte for byte.
    const list = await one.handler(signed(one, a, aRow, 'sessions', 'GET', `/v1/sessions?${query}`), OPEN);
    expect(list.status).toBe(200);
    expect(list.body).toBe(JSON.stringify(createPocketRoutes(FACTS).sessions(new URLSearchParams(query))));
    // And its write reaches the host's writes, as a phone's always did.
    expect((await one.handler(signed(one, a, aRow, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).status).toBe(200);
    expect(acted).toEqual(['keys s-claude-p1']);
    expect(peerCalls).toEqual([]);
    // The Mac's phone-table read is the shipping handler's too, over its scope: no port.
    const own = await one.handler(signed(one, b, bRow, 'sessions', 'GET', `/v1/sessions?${query}`), OPEN);
    expect(own.status).toBe(200);
    expect((JSON.parse(own.body ?? '{}') as PocketSessionsAnswer).rows.map((r) => r.sessionId)).toEqual(['s-claude-p1']);
    expect(peerCalls).toEqual([]);
    // Its hold: the peer handler, the port handed its own stored row, the port's answer back.
    const held = await one.handler(signed(one, b, bRow, 'hold', 'GET', '/v1/hold?hub=&keys=0&list='), OPEN);
    expect(held).toEqual({ status: 200, body: JSON.stringify({ held: bId }) });
    expect(peerCalls).toEqual([`hold ${bId} hub=&keys=0&list=`]);
    // A peer POST the port answered leaves marked as a write that acted.
    const proposed = await one.handler(signed(one, b, bRow, 'propose', 'POST', '/v1/propose', '{}'), OPEN);
    expect(proposed).toEqual({ status: 200, body: JSON.stringify({ outcome: 'done' }), acted: true });
    // The phone's handler never saw a peer request: its refusal word for a route it has no row for is never logged.
    expect(logged.some((l) => l.includes('refused a request at the door: route'))).toBe(false);
    // A phone asking a peer route reaches the peer handler, which refuses it: 404, the port untouched.
    expect(await one.handler(signed(one, a, aRow, 'hold', 'GET', '/v1/hold'), OPEN)).toEqual({ status: 404, body: null });
    expect(peerCalls).toHaveLength(2);
    expect(logged).toContain('warn refused a peer request at the door: route');
  });

  it('O1: a Sessions Mac’s hold reaches no peer port', async () => {
    const held = await withHeld(sessionsScope('read'));
    const bRow = rowOf(held.bId);
    expect(await held.one.handler(signed(held.one, held.b, bRow, 'hold', 'GET', '/v1/hold'), OPEN)).toEqual({ status: 404, body: null });
    expect(peerCalls).toEqual([]);
  });

  it('O1: with no peer port handed, an Orchestrator Mac’s hold is refused before anything is read', async () => {
    const { one, b, bId } = await withHeld(orchestratorScope('read'), { peer: null });
    expect(await one.handler(signed(one, b, rowOf(bId), 'hold', 'GET', '/v1/hold'), OPEN)).toEqual({ status: 404, body: null });
    expect(peerCalls).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// O2
// ---------------------------------------------------------------------------

describe('O2: the posted peer set is non-empty exactly while an Orchestrator device or invite is held', () => {
  it('O2: a door of phones starts with none; an Orchestrator Mac’s start carries the four; its Remove posts none, once', async () => {
    const first = await publishedHost();
    expect(door.inputs.at(-1)?.peer).toEqual([]);
    const a = makeDevice('Phone A');
    const b = makeDevice('Mac B');
    await pairPhone(first, a);
    const bId = await pairPhone(first, b);
    // Pairing phones moved no peer set: nothing was posted.
    expect(peerUpdates()).toEqual([]);
    plantScope(bId, orchestratorScope('read'));
    const one = relaunch();
    await settled(one);
    await allow(one);
    expect(door.inputs.at(-1)?.peer).toEqual(PEER_IDS);
    // Started with it, so nothing more is posted until it moves.
    expect(peerUpdates()).toEqual([]);
    door.updates.length = 0;
    await one.removePhone(bId);
    await settled(one);
    expect(peerUpdates()).toEqual([[]]);
  });

  it('O2: a Sessions Mac starts with none and posts nothing', async () => {
    await withHeld(sessionsScope('read'));
    expect(door.inputs.at(-1)?.peer).toEqual([]);
    expect(peerUpdates()).toEqual([]);
  });

  it('O2: an Orchestrator Mac with no peer port handed starts with none and posts nothing', async () => {
    await withHeld(orchestratorScope('read'), { peer: null });
    expect(door.inputs.at(-1)?.peer).toEqual([]);
    expect(peerUpdates()).toEqual([]);
  });

  it('O2: an Orchestrator invite posts the four while open and none once cancelled; a Sessions invite posts nothing', async () => {
    const one = await publishedHost();
    await pairPhone(one, makeDevice('Phone A'));
    door.updates.length = 0;
    const plain = share(one, P1);
    expect(peerUpdates()).toEqual([]);
    one.cancelInvite(plain.invite);
    await settled(one);
    expect(peerUpdates()).toEqual([]);
    const orchestrator = share(one, P1, 'orchestrator');
    expect(peerUpdates()).toEqual([PEER_IDS]);
    one.cancelInvite(orchestrator.invite);
    await settled(one);
    expect(peerUpdates()).toEqual([PEER_IDS, []]);
  });

  it('O2: the Mac that joins by an Orchestrator link keeps the four, and its Remove posts none', async () => {
    const one = await publishedHost();
    await pairPhone(one, makeDevice('Phone A'));
    door.updates.length = 0;
    const { link } = share(one, P1, 'orchestrator');
    expect(peerUpdates()).toEqual([PEER_IDS]);
    const mac = makeDevice('Mac B');
    const id = await joinAsMac(one, link, mac);
    // The invite is spent and the device holds the routes now: the set did not move.
    expect(rowOf(id).scope?.routes).toEqual(scopeRoutesFor('read', 'orchestrator'));
    expect(peerUpdates()).toEqual([PEER_IDS]);
    await one.removePhone(id);
    await settled(one);
    expect(peerUpdates()).toEqual([PEER_IDS, []]);
  });
});

// ---------------------------------------------------------------------------
// O3
// ---------------------------------------------------------------------------

const ORCHESTRATOR_LINE =
  /^Lets the first Mac that opens your link before [A-Z][a-z]{2} \d{2}:\d{2} read your Claude Code sessions of p1 \(\/Users\/someone\/p1\) and use its shared folder\.$/;
/**
 * PHASE 380 (D3; moved on purpose): a Sessions draft is every agent's, and its line says so.
 * PHASE 380.1 (build/p3801/SPEC.md D3, D4; moved on purpose): and the folder's shells'.
 */
const SESSIONS_LINE = /^Lets the first Mac that opens your link before [A-Z][a-z]{2} \d{2}:\d{2} read agent and shell sessions of p1 \(\/Users\/someone\/p1\)\.$/;
const NO_REMOTE = 'Orchestrator needs an https remote to clone from. Nothing was changed.';

describe('O3: an Orchestrator draft draws D13’s line, and is refused for a folder with no https remote', () => {
  it('O3: the draft names the shared folder in its one hashed line and says its flavor; nothing is stored', async () => {
    const one = await publishedHost();
    const draft = one.proposeShare(P1, 'orchestrator');
    expect(draft.refusal).toBeNull();
    expect(draft.line).toMatch(ORCHESTRATOR_LINE);
    expect(draft).toMatchObject({ flavor: 'orchestrator', folderLine: null, folder: P1, name: 'p1' });
    expect(draft.details).not.toContain(draft.line);
    expect(draft.hash).toMatch(/^[0-9a-f]{64}$/);
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(hubCalls).toEqual([]);
  });

  it('O3: an http remote, no remote, a local path and a remote the composition could not say are each refused, minting nothing', async () => {
    const one = await publishedHost();
    for (const folder of [P2, P3]) {
      const draft = one.proposeShare(folder, 'orchestrator');
      expect(draft).toEqual({ draft: '', line: '', details: [], hash: '', name: '', folder, refusal: NO_REMOTE, flavor: 'orchestrator', folderLine: null });
    }
    remotes.set(P3, '/Users/someone/elsewhere/p3');
    expect(one.proposeShare(P3, 'orchestrator').refusal).toBe(NO_REMOTE);
    remotes.set(P3, 'file:///Users/someone/p3.git');
    expect(one.proposeShare(P3, 'orchestrator').refusal).toBe(NO_REMOTE);
    // A refused draft names nothing a press could use.
    const refused = one.proposeShare(P2, 'orchestrator');
    expect(one.confirmShare({ draft: refused.draft, linesRead: [], hashRead: '' })).toMatchObject({ ok: false, link: null });
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    // A composition that throws when asked reads as no remote.
    const throwing = relaunch({
      orchestrator: {
        ...ORCHESTRATOR,
        remoteOf: () => {
          throw new Error('p379: the composition could not say');
        }
      }
    });
    await settled(throwing);
    await allow(throwing);
    expect(throwing.status().state).toBe('listening');
    expect(throwing.proposeShare(P1, 'orchestrator').refusal).toBe(NO_REMOTE);
  });

  it('O3: an ssh remote is read as https; an https remote that holds sign-in details of its own is refused', async () => {
    const one = await publishedHost();
    remotes.set(P1, 'ssh://git@example.invalid/someone/p1.git');
    expect(one.proposeShare(P1, 'orchestrator').refusal).toBeNull();
    remotes.set(P1, 'https://example.invalid/someone/p1');
    expect(one.proposeShare(P1, 'orchestrator').refusal).toBeNull();
    remotes.set(P1, 'https://someone:made-up-not-a-key@example.invalid/someone/p1.git');
    expect(one.proposeShare(P1, 'orchestrator').refusal).toBe(NO_REMOTE);
  });

  it('O3: with no composition handed, an Orchestrator share is refused; a Sessions draft is the parent’s, key for key, whatever the flavor word', async () => {
    const one = await publishedHost({ orchestrator: null });
    expect(one.proposeShare(P1, 'orchestrator').refusal).toBe('Tortie cannot make a shared folder here. Nothing was changed.');
    for (const flavor of [undefined, 'sessions', 'Orchestrator', 'evil'] as const) {
      const draft = one.proposeShare(P1, flavor as 'sessions');
      expect(Object.keys(draft)).toEqual(['draft', 'line', 'details', 'hash', 'name', 'folder', 'refusal']);
      expect(draft.line).toMatch(SESSIONS_LINE);
    }
  });
});

// ---------------------------------------------------------------------------
// O4
// ---------------------------------------------------------------------------

describe('O4: Make link makes the hub, the folder and the hub row after the record and the store', () => {
  it('O4: an Orchestrator press records, stores, and only then asks for the hub, once; a Sessions press never asks', async () => {
    const one = await publishedHost();
    const plain = share(one, P1);
    expect(hubCalls).toEqual([]);
    one.cancelInvite(plain.invite);
    const made = share(one, P1, 'orchestrator');
    expect(hubCalls).toHaveLength(1);
    const asked = hubCalls[0];
    expect(asked).toMatchObject({ folder: P1, name: 'p1' });
    // At that moment the invite was in the store and the record on file was the door with it.
    expect(asked?.storedInvites).toEqual([made.invite]);
    expect(asked?.recordHash).toBe(asked?.doorHash);
    expect(asked?.recordHash).not.toBe(made.before);
    await settled(one);
    // A hub that was made keeps the link open.
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([made.invite]);
  });

  it('O4: a press whose remote went since the draft is refused before anything is recorded', async () => {
    const one = await publishedHost();
    const before = pairing.pocketRecordOnFile().record?.hash;
    const draft = one.proposeShare(P1, 'orchestrator');
    remotes.set(P1, null);
    const made = one.confirmShare({ draft: draft.draft, linesRead: [draft.line, ...draft.details], hashRead: draft.hash });
    expect(made).toEqual({ ok: false, link: null, invite: null, refusal: NO_REMOTE });
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(hubCalls).toEqual([]);
  });

  it('O4: a hub that could not be made takes its link back to the record before it, and the next draft says why', async () => {
    const one = await publishedHost();
    await pairPhone(one, makeDevice('Phone A'));
    hubAnswer = { ok: false, sentence: 'A made-up reason the folder could not be made.' };
    const made = share(one, P1, 'orchestrator');
    await settled(one);
    expect(one.sharingStatus().invites).toEqual([]);
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(made.before);
    expect(one.status().confirmState).toBe('confirmed');
    const said = logged.filter((l) => l.includes('shared folder could not be made'));
    expect(said).toEqual(['warn a shared folder could not be made, so its link was taken back']);
    expect(one.proposeShare(P1, 'orchestrator').folderLine).toBe('A made-up reason the folder could not be made.');
    // Made the next time: the link stays, and the reason is forgotten.
    hubAnswer = { ok: true };
    const again = share(one, P1, 'orchestrator');
    await settled(one);
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([again.invite]);
    expect(one.proposeShare(P1, 'orchestrator').folderLine).toBeNull();
  });

  it('O10 (the fix round, lens C): the status says the folder is being made until main’s word, and a link taken back is told once', async () => {
    let finish: (made: { ok: true } | { ok: false; sentence: string }) => void = () => undefined;
    const gated = {
      ...ORCHESTRATOR,
      makeHub: (folder: string, name: string) => {
        hubCalls.push({ folder, name, storedInvites: [], recordHash: undefined, doorHash: undefined } as never);
        return new Promise<{ ok: true } | { ok: false; sentence: string }>((resolve) => (finish = resolve));
      },
      folderLine: () => null
    } as typeof ORCHESTRATOR;
    const one = await publishedHost({ orchestrator: gated });
    const told: { name: string; folder: string }[] = [];
    const off = one.onTakenBack((t) => told.push(t));
    // Made: `making` from the press until the word, then the line, and nothing told.
    const made = share(one, P1, 'orchestrator');
    expect(one.sharingStatus().folders).toEqual([{ folder: P1, line: null, making: true }]);
    finish({ ok: true });
    await settled(one);
    expect(one.sharingStatus().folders).toEqual([{ folder: P1, line: null }]);
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([made.invite]);
    expect(told).toEqual([]);
    one.cancelInvite(made.invite);
    // Not made: the link taken back and told ONCE, by its project's name; nothing told for a link he cancelled.
    share(one, P1, 'orchestrator');
    expect(one.sharingStatus().folders?.[0]?.making).toBe(true);
    finish({ ok: false, sentence: 'A made-up reason.' });
    await settled(one);
    expect(one.sharingStatus().invites).toEqual([]);
    expect(one.sharingStatus().folders).toBeUndefined();
    expect(told).toEqual([{ name: 'p1', folder: P1 }]);
    off();
  });
});

// ---------------------------------------------------------------------------
// O5
// ---------------------------------------------------------------------------

describe('O5: the way back is signed under the reverse binding', () => {
  it('O5: the second Mac’s way-back verifier admits it once; a forward binding over the same bytes is refused', async () => {
    const { one, b, aId, bId } = await withHeld(orchestratorScope('read'));
    const his = identityOf(one);
    const target = '/v1/screen?id=s-claude-p1&since=';
    const headers = one.signWayback(bId, 'GET', target, Buffer.alloc(0));
    expect(headers).not.toBeNull();
    if (headers === null) return;
    expect(Object.keys(headers).sort()).toEqual(['x-tortie-nonce', 'x-tortie-phone', 'x-tortie-signature', 'x-tortie-timestamp']);
    // The second Mac: its own keys the identity, his Mac its one row.
    const second: PocketIdentity = { signPublic: b.signPublic, signPrivate: b.sign, exchangePublic: b.exchangePublic, exchangePrivate: b.exchange };
    const hisRow: PocketPhoneFields = {
      id: phoneIdOf(his.signPublic),
      label: 'his Mac',
      signingKey: his.signPublic,
      exchangeKey: his.exchangePublic,
      clientKey: makeDevice('unused').clientPublic,
      pushToken: '',
      pushEnvironment: ''
    };
    expect(headers['x-tortie-phone']).toBe(hisRow.id);
    const verifier = new PocketRequestVerifier({ identity: () => second, phones: () => [hisRow], now: () => clock });
    const ask = (h: Record<string, string>): ReturnType<typeof verifier.verify> =>
      verifier.verify({ method: 'GET', target, body: Buffer.alloc(0), channel: hisRow.id, headers: h });
    expect(ask(headers)).toMatchObject({ ok: true, phone: { id: hisRow.id } });
    // The same headers again: the nonce is spent.
    expect(ask(headers)).toEqual({ ok: false, reason: 'replay' });
    // The FORWARD binding (this door's exchange key first) over the same bytes, by the same key: refused.
    const nonce = randomBytes(16).toString('hex');
    const timestamp = String(clock);
    const forward = crypto.signRequest(his.signPrivate, {
      method: 'GET',
      target,
      bodySha256: createHash('sha256').update(Buffer.alloc(0)).digest('hex'),
      timestamp,
      nonce,
      binding: crypto.pairingBindingOf(his.exchangePrivate, b.exchangePublic, his.exchangePublic, b.exchangePublic)
    });
    expect(ask({ 'x-tortie-phone': hisRow.id, 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': forward })).toEqual({
      ok: false,
      reason: 'signature'
    });
    // A POST's body is in what it signs: another body is refused.
    const posted = one.signWayback(bId, 'POST', '/v1/keys', Buffer.from('{"a":1}', 'utf8'));
    if (posted === null) throw new Error('no headers');
    expect(verifier.verify({ method: 'POST', target: '/v1/keys', body: Buffer.from('{"a":2}', 'utf8'), channel: hisRow.id, headers: posted })).toEqual({
      ok: false,
      reason: 'signature'
    });
    // Every ask a fresh nonce.
    expect(one.signWayback(bId, 'GET', target, Buffer.alloc(0))?.['x-tortie-nonce']).not.toBe(headers['x-tortie-nonce']);
    // No device but an Orchestrator Mac is signed for.
    expect(one.signWayback(aId, 'GET', target, Buffer.alloc(0))).toBeNull();
    expect(one.signWayback('0'.repeat(32), 'GET', target, Buffer.alloc(0))).toBeNull();
    expect(one.signWayback(bId, 'PUT' as 'GET', target, Buffer.alloc(0))).toBeNull();
  });

  it('O5: a Sessions Mac is never signed for', async () => {
    const { one, bId } = await withHeld(sessionsScope('read-write'));
    expect(one.signWayback(bId, 'GET', '/v1/blocked', Buffer.alloc(0))).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// O6
// ---------------------------------------------------------------------------

describe('O6: a device’s keys are its public ones', () => {
  it('O6: an Orchestrator Mac’s exchange key, signing key, label and scope, and nothing else; never a private key', async () => {
    const { one, aId, bId } = await withHeld(orchestratorScope('read-write'));
    const row = rowOf(bId);
    const keys = one.deviceKeys(bId);
    expect(keys).toEqual({ exchangeKey: row.exchangeKey, signingKey: row.signingKey, label: 'Mac B', scope: orchestratorScope('read-write') });
    expect(Object.keys(keys ?? {}).sort()).toEqual(['exchangeKey', 'label', 'scope', 'signingKey']);
    const his = identityOf(one);
    const text = JSON.stringify(keys);
    for (const secret of [
      his.signPrivate.export({ format: 'der', type: 'pkcs8' }).toString('base64url'),
      his.exchangePrivate.export({ format: 'der', type: 'pkcs8' }).toString('base64url'),
      row.clientKey
    ]) {
      expect(text.includes(secret)).toBe(false);
    }
    expect(one.doorExchangeKey()).toBe(his.exchangePublic);
    expect(one.doorSigningKey()).toBe(his.signPublic);
    // A phone, an id nobody has: nothing.
    expect(one.deviceKeys(aId)).toBeNull();
    expect(one.deviceKeys('0'.repeat(32))).toBeNull();
  });

  it('O6: a Sessions Mac answers nothing', async () => {
    const { one, bId } = await withHeld(sessionsScope('read'));
    expect(one.deviceKeys(bId)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// O7
// ---------------------------------------------------------------------------

describe('O7: Remove drops the release', () => {
  it('O7: the peer port drops the Mac’s release once its row is gone, before the press’s first await, and the sharing side is told', async () => {
    const { one, bId } = await withHeld(orchestratorScope('read'));
    const told: string[] = [];
    const off = one.onDeviceRemoved((id) => told.push(id));
    const pressing = one.removePhone(bId);
    // Synchronous: before removePhone's first await has let anything else run.
    expect(peerCalls).toEqual([`removed ${bId}`]);
    expect(storeHeldRemoved).toEqual([false]);
    expect(told).toEqual([bId]);
    await pressing;
    await settled(one);
    expect(readPocketStore().store?.phones.some((p) => p.id === bId)).toBe(false);
    // An id nobody has removes nothing and tells nobody.
    await one.removePhone('0'.repeat(32));
    expect(peerCalls).toEqual([`removed ${bId}`]);
    off();
  });

  it('O7: a listener that left is not told, and one that throws stops nothing', async () => {
    const { one, aId, bId } = await withHeld(orchestratorScope('read'));
    const told: string[] = [];
    one.onDeviceRemoved(() => {
      throw new Error('p379: a listener that throws');
    });
    const off = one.onDeviceRemoved((id) => told.push(id));
    off();
    await one.removePhone(bId);
    expect(told).toEqual([]);
    expect(peerCalls).toEqual([`removed ${bId}`]);
    expect(logged).toContain('warn a removal listener threw: Error');
    expect(readPocketStore().store?.phones.map((p) => p.id)).toEqual([aId]);
  });
});

// ---------------------------------------------------------------------------
// O8
// ---------------------------------------------------------------------------

describe('O8: a list’s revision moves for a drawn change and not for an age', () => {
  it('O8: it is the joined Mac’s own answer, drawn; an age moves nothing; a name, a status and a new session do', async () => {
    const { one, aId, b, bId } = await withHeld(orchestratorScope('read'));
    const target = '/v1/sessions?show=all&group=project&sort=recent';
    const answerAt = async (): Promise<PocketSessionsAnswer> =>
      JSON.parse((await one.handler(signed(one, b, rowOf(bId), 'sessions', 'GET', target), OPEN)).body ?? '{}') as PocketSessionsAnswer;
    const drawnRevision = (answer: PocketSessionsAnswer): string =>
      createHash('sha256')
        .update(
          JSON.stringify([
            answer.level ?? null,
            answer.groups.map((g) => g.label),
            answer.rows.map((r) => [r.sessionId, r.name, r.statusDot, r.statusTitle, r.waiting, r.question])
          ]),
          'utf8'
        )
        .digest('hex')
        .slice(0, 12);
    const first = one.listRevision(bId);
    expect(first).toMatch(/^[0-9a-f]{12}$/);
    const before = await answerAt();
    expect(drawnRevision(before)).toBe(first);
    // Hours pass: the row's age moves, the revision does not.
    clock += 3 * 60 * 60_000;
    const later = await answerAt();
    expect(later.rows[0]?.ageText).not.toBe(before.rows[0]?.ageText);
    expect(later.at).not.toBe(before.at);
    expect(one.listRevision(bId)).toBe(first);
    // A session outside the scope changing moves nothing.
    SESSIONS = SESSIONS.map((s) => (s.id === 's-claude-p2' ? ({ ...s, name: 'renamed far away' } as Session) : s));
    expect(one.listRevision(bId)).toBe(first);
    // Its own session renamed: moved.
    SESSIONS = SESSIONS.map((s) => (s.id === 's-claude-p1' ? ({ ...s, name: 'a new name' } as Session) : s));
    const renamed = one.listRevision(bId);
    expect(renamed).not.toBe(first);
    expect(drawnRevision(await answerAt())).toBe(renamed);
    // Waiting on him: moved.
    SESSIONS = SESSIONS.map((s) => (s.id === 's-claude-p1' ? ({ ...s, status: 'needs_input' } as Session) : s));
    const waiting = one.listRevision(bId);
    expect(waiting).not.toBe(renamed);
    // A new Claude Code session in the folder: moved.
    SESSIONS = [...SESSIONS, S('s-claude-p1-b', 'claude', P1)];
    expect(one.listRevision(bId)).not.toBe(waiting);
    // A phone has none; an id nobody has none.
    expect(one.listRevision(aId)).toBeNull();
    expect(one.listRevision('0'.repeat(32))).toBeNull();
  });

  it('O8: a Sessions Mac has none', async () => {
    const { one, bId } = await withHeld(sessionsScope('read'));
    expect(one.listRevision(bId)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// O9
// ---------------------------------------------------------------------------

describe('O9: the write marks answer what onWrote saw', () => {
  it('O9: a landed write of the Mac is told and answered alike; a phone’s marks nothing; a Remove takes the marks', async () => {
    const { one, a, aId, b, bId } = await withHeld(orchestratorScope('read-write'));
    const told: SharedWroteMark[] = [];
    one.onWrote((mark) => told.push(mark));
    expect(one.writeMarks()).toEqual([]);
    expect((await one.handler(signed(one, b, rowOf(bId), 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).status).toBe(200);
    expect(told).toEqual([{ sessionId: 's-claude-p1', label: 'Mac B', at: clock }]);
    expect(one.writeMarks()).toEqual(told);
    // The phone's write lands and marks nothing.
    expect((await one.handler(signed(one, a, rowOf(aId), 'keys', 'POST', '/v1/keys', keysBody('s-shell-p1')), OPEN)).status).toBe(200);
    expect(acted).toEqual(['keys s-claude-p1', 'keys s-shell-p1']);
    expect(one.writeMarks()).toEqual(told);
    await one.removePhone(bId);
    expect(one.writeMarks()).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// The owner's status: an Orchestrator Mac says so, a Sessions Mac is the parent's row
// ---------------------------------------------------------------------------

describe('O6: what Settings draws of each Mac', () => {
  it('O6: an Orchestrator Mac carries its flavor and the keys sent to it, a whole count or null', async () => {
    const orchestrator = await withHeld(orchestratorScope('read'));
    const mac = orchestrator.one.sharingStatus().macs[0];
    expect(mac).toMatchObject({ device: orchestrator.bId, flavor: 'orchestrator', keysSent: null });
    keysSent.set(orchestrator.bId, 6);
    expect(orchestrator.one.sharingStatus().macs[0]).toMatchObject({ flavor: 'orchestrator', keysSent: 6 });
    keysSent.set(orchestrator.bId, -1);
    expect(orchestrator.one.sharingStatus().macs[0]?.keysSent).toBeNull();
  });

  it('O11 (the third fix round, the second reverify’s nit): a Send keys press that sealed a generation pushes the status: every sharing listener is told once, and the status it then reads names the keys the Mac was sent', async () => {
    const orchestrator = await withHeld(orchestratorScope('read'));
    const told: number[] = [];
    const offA = orchestrator.one.onSharingChanged(() => told.push(orchestrator.one.sharingStatus().macs[0]?.keysSent ?? -1));
    const offB = orchestrator.one.onSharingChanged(() => told.push(-2));
    keysSent.set(orchestrator.bId, 6);
    orchestrator.one.sharingMoved();
    expect(told).toEqual([6, -2]);
    offA();
    offB();
    orchestrator.one.sharingMoved();
    expect(told).toEqual([6, -2]);
  });

  it('O6: a Sessions Mac’s row in Settings is the parent’s, key for key', async () => {
    const plain = await withHeld(sessionsScope('read'));
    expect(Object.keys(plain.one.sharingStatus().macs[0] ?? {})).toEqual(['device', 'label', 'folder', 'name', 'level', 'joinedAt']);
  });
});
