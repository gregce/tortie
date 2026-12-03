/**
 * Phase 377 (build/p377/SPEC.md §7.1, row B9): the SHIPPING `PocketHost` with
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
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketRouteId } from '@shared/ipc/pocket';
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

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const QID = '0377037703770377-1';

function S(id: string, agent: string, projectPath: string): Session {
  return { id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath, cwd: projectPath, agent, status: 'idle', createdAt: 1 } as unknown as Session;
}

const SESSIONS: Session[] = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2)];

const FACTS: PocketFacts = {
  sessions: () => SESSIONS,
  projects: () => [],
  blockedSince: () => new Map(),
  activity: () => undefined,
  statusWord: () => ({ dot: 'idle', label: 'idle' }),
  agentLabel: (id) => id,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you',
  wakes: () => [],
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null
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

const tokenFor = (seed: string): string => createHash('sha256').update(`p377-token-${seed}`, 'utf8').digest('hex');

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
/** The host's own per-device answer (private: read here as the handler reads it). */
const deviceServes = (one: Host, phoneId: string, id: PocketRouteId): boolean =>
  (one as unknown as { deviceServes(p: string, r: PocketRouteId): boolean }).deviceServes(phoneId, id);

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
const keysBody = (session: string): string =>
  JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session, turn: QID, write: randomBytes(16).toString('hex') });

/**
 * Two phones paired through the shipping window, A with an alert address, the
 * alerts on and the door confirmed. Answers the host and both phones.
 */
async function twoPhones(): Promise<{ one: Host; a: Phone; b: Phone; aId: string; bId: string }> {
  const one = host();
  await one.setDoor({ on: true });
  await settled(one);
  await allow(one);
  expect(one.status().state).toBe('listening');
  await namePairable(one);
  const a = makePhone('Phone A');
  const b = makePhone('Phone B');
  const aId = await pairPhone(one, a, { apt: tokenFor('a'), ape: 'production' });
  const bId = await pairPhone(one, b);
  await one.setPushAlerts(true);
  await settled(one);
  await allow(one);
  expect(one.status()).toMatchObject({ confirmState: 'confirmed', pushAlerts: true });
  return { one, a, b, aId, bId };
}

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

/**
 * Since Phase 378 a scope holds five keys (build/p378/SPEC.md D2): its stored
 * routes, the level's own list sorted, and the invite it joined through. Only
 * the scope's shape moved here; no expectation did.
 */
const INVITE = '0377037703770377037703770377abcd';
const READ: PocketDeviceScope = { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE };
const READ_WRITE: PocketDeviceScope = { project: P1, level: 'read-write', agent: 'claude', routes: scopeRoutesFor('read-write'), invite: INVITE };

describe('B9: the shipping host with a held device in its store', () => {
  it('B9: both verify; served per level; its line drawn; never a push destination; the relaunch keeps its scope', async () => {
    const { b, aId, bId } = await twoPhones();
    plantScope(bId, READ);
    const one = relaunch();
    await settled(one);

    // The scope moved the hash: the door asks again, over lines that say what B may do.
    const s = one.status();
    expect(s.confirmState).toBe('changed');
    const bLine = s.confirmLines.filter((l) => l.startsWith('Allows "Phone B"'));
    expect(bLine).toHaveLength(1);
    expect(bLine[0]).toMatch(/^Allows "Phone B", key [0-9a-f ]+, to read the Claude Code sessions in \/Users\/someone\/p1$/);
    expect(s.confirmLines.some((l) => l.startsWith('Allows the phone "Phone A", key '))).toBe(true);
    expect(s.confirmLines.some((l) => l.startsWith('Alerts for "Phone B"'))).toBe(false);
    await allow(one);
    expect(one.status().confirmState).toBe('confirmed');

    // deviceServes, per level: the phone the door's set, the held device its level's reads alone.
    for (const id of ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'] as const) {
      expect(deviceServes(one, aId, id), id).toBe(true);
      expect(deviceServes(one, bId, id), id).toBe(true);
    }
    for (const id of ['end', 'choose', 'say', 'keys'] as const) {
      expect(deviceServes(one, aId, id), id).toBe(true);
      expect(deviceServes(one, bId, id), id).toBe(false);
    }
    for (const id of ['blocked', 'keys'] as const) expect(deviceServes(one, 'nobody', id)).toBe(false);

    // Through the host's handler: the verifier admits B over its own channel; its list is its scope's.
    const bRow = rowOf(bId);
    expect(bRow.scope).toEqual(READ);
    const aRow = rowOf(aId);
    const list = await one.handler(signed(one, b, bRow, 'sessions', 'GET', '/v1/sessions?show=all'), OPEN);
    expect(list.status).toBe(200);
    expect((JSON.parse(list.body ?? '{}') as { rows: { sessionId: string }[] }).rows.map((r) => r.sessionId)).toEqual(['s-claude-p1']);
    expect((await one.handler(signed(one, b, bRow, 'session', 'GET', '/v1/session?id=s-shell-p1'), OPEN)).status).toBe(404);
    // B signing over A's channel is `channel`, as for two phones.
    expect((await one.handler(signed(one, b, bRow, 'blocked', 'GET', '/v1/blocked', '', aRow.id), OPEN)).status).toBe(404);
    expect(logged).toContain('warn refused a request at the door: channel');
    // A Read device's write is refused before the write path: nothing acted.
    expect(await one.handler(signed(one, b, bRow, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).toEqual({ status: 404, body: null });
    expect(acted).toEqual([]);

    // Push: A only (its token), never B.
    expect(one.pushDestinations().map((d) => d.phoneId)).toEqual([aId]);

    // The relaunch: the scope kept, confirmed with no press.
    const again = relaunch();
    await settled(again);
    expect(again.status().confirmState).toBe('confirmed');
    expect(readPocketStore().store?.phones.find((p) => p.id === bId)?.scope).toEqual(READ);
    expect(deviceServes(again, bId, 'keys')).toBe(false);
  });

  it('B9: at Read and write the held device reaches the scoped writes: its own session by id, any other as the id nobody has', async () => {
    const { b, bId } = await twoPhones();
    plantScope(bId, READ_WRITE);
    const one = relaunch();
    await settled(one);
    await allow(one);
    expect(one.status().confirmState).toBe('confirmed');
    const bRow = rowOf(bId);
    for (const id of ['choose', 'say', 'keys'] as const) expect(deviceServes(one, bId, id), id).toBe(true);
    for (const id of ['end', 'start', 'remove', 'rename'] as const) expect(deviceServes(one, bId, id), id).toBe(false);
    expect((await one.handler(signed(one, b, bRow, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).status).toBe(200);
    expect((await one.handler(signed(one, b, bRow, 'keys', 'POST', '/v1/keys', keysBody('s-shell-p1')), OPEN)).status).toBe(200);
    expect((await one.handler(signed(one, b, bRow, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p2')), OPEN)).status).toBe(200);
    expect(acted).toEqual(['keys s-claude-p1', 'keys ', 'keys ']);
    const end = JSON.stringify({ batch: false, session: 's-claude-p1', write: randomBytes(16).toString('hex') });
    expect(await one.handler(signed(one, b, bRow, 'end', 'POST', '/v1/end', end), OPEN)).toEqual({ status: 404, body: null });
    expect(acted).toHaveLength(3);
  });

  it('B9: a held row planted with an alert address is dropped whole (D4)', async () => {
    const { aId, bId } = await twoPhones();
    plantScope(bId, READ, { pushToken: tokenFor('b'), pushEnvironment: 'production' });
    expect(readPocketStore().store?.phones.map((p) => p.id)).toEqual([aId]);
  });

  it('B9: a held row built in memory with an alert address is skipped by the push loop (D14)', async () => {
    // The host's own store handed B with a scope AND a token, then confirmed:
    // no reader made it, so only the loop's own first statement keeps it out.
    const { one: two, aId, bId: b2 } = await twoPhones();
    const held = two as unknown as { readStore(): { phones: PocketPhoneFields[] } | null; store: unknown };
    const store = held.readStore();
    if (store === null) throw new Error('no store');
    held.store = {
      ...store,
      phones: store.phones.map((p) => (p.id === b2 ? { ...p, scope: READ, pushToken: tokenFor('b2'), pushEnvironment: 'production' } : p))
    };
    await allow(two);
    expect(two.status().confirmState).toBe('confirmed');
    const destinations = two.pushDestinations().map((d) => d.phoneId);
    expect(destinations).not.toContain(b2);
    expect(destinations).toEqual([aId]);
  });
});
