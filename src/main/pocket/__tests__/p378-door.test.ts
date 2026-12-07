/**
 * Phase 378 (build/p378/SPEC.md §8.1, rows P1 and H1 to H7): the owner's door
 * with an invite open, a Mac joined, and a phone beside them.
 *
 *   P1  A PHONE IS ANSWERED BYTE FOR BYTE AS AT THE PARENT. The world of
 *       `build/p378/phone-at.mts` (two sessions in one folder, a fixed screen,
 *       a recording write set, the clock fixed), composed at HEAD exactly as
 *       that recorder composes it (the shipping `PocketPairing`,
 *       `PocketRequestVerifier`, `createPocketHandler`,
 *       `createPocketWriteHandler` with `phoneWriteDevice`, and
 *       `createDeviceRoutes`), and driven at the handler, the phone's side
 *       sealed and signed with the shipping helpers. Every key of
 *       `build/p378/fixtures/parent-phone.json` that the handler answers is
 *       compared whole; the TLS half (the certificate adopted, the door's
 *       counters) is the recorder's own run, which the integrator makes at both
 *       trees and compares with `cmp`.
 *   H1  The host's `/pair` with an invite open: a phone still pairs (pending,
 *       Allow, allowed) and the invite stays open; the door process is told the
 *       OR of the windows, each with its own deadline.
 *   H2  The door's timer RE-ARMS across a phone window ending while an invite
 *       is open, and tells the door the window shut only when nothing is alive;
 *       a wake sweeps.
 *   H3  `confirmShare` refuses an unconfirmed or unpublished door, a stale
 *       draft and a hash read over other lines; writes the record, then the
 *       store; a store write that fails puts the record back.
 *   H4  The join's notice fires once per device and logs ONE line naming only
 *       the Mac's label and the project; a relaunch says nothing.
 *   H5  Lowering holds at the next request (`deviceServes` false for `keys`);
 *       raising refuses a stale hash.
 *   H6  `wrote` is told once per landed write of a held device, never for a
 *       phone and never for a refusal.
 *   H7  The sessions answer carries `level` for a held device and never for a
 *       phone.
 *
 * PHASE 380.1 (build/p3801/SPEC.md §8.5; moved on purpose): a Sessions link
 * made since that phase reaches the folder's shells too (`'*+shell'`), so H1
 * reads that literal, H5's raise line names shells, H6's session outside the
 * scope is one in another folder (P1's shell is inside now), H7 lists P1's
 * shell beside Claude Code with `agent: 'shell'`, and E11 and §6.3 read the
 * status's `shells` beside `everyAgent`.
 *
 * The host rows use `./p377-host.test.ts`'s in-memory stand-ins for the door
 * process and Tailscale; nothing here binds, forks or spawns.
 */

import { EventEmitter } from 'node:events';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash, generateKeyPairSync, randomBytes, type KeyObject } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketRouteId } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';
import type { FunnelChild, FunnelDeps } from '../funnel';
import type { PocketFacts, PocketWrites } from '../routes';
import { fakeNameDeps, type FakeNameDeps } from './dns-fixtures';

let userData = '';
const MARKER = '--tortie-p378-door-test--';
/** When true, a write under the STORE's seal throws (H3); the record's still works. */
let failStoreSeal = false;
/** Every seal written, by which file it was for, in order. */
const seals: ('record' | 'store' | 'other')[] = [];

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  shell: { openExternal: async () => undefined },
  clipboard: { writeText: () => undefined },
  BrowserWindow: { getAllWindows: () => [] },
  ipcMain: { handle: () => undefined },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => {
      const which = text.startsWith('gmux-config-confirm-v1:') ? 'record' : text.startsWith('gmux-pocket-store-v1:') ? 'store' : 'other';
      if (which === 'store' && failStoreSeal) throw new Error('p378: the store seal refused this write');
      seals.push(which);
      return Buffer.from(`${MARKER}${text}`, 'utf8');
    },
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
// The door process, as booleans that RECORD every update (the window's among them)
// ---------------------------------------------------------------------------

type DoorUpdate = { pins?: unknown[]; windowOpen?: boolean; windowUntil?: number; routes?: readonly PocketRouteId[] };

const door = {
  listening: false,
  starts: 0,
  localPort: 0,
  identity: null as unknown,
  updates: [] as DoorUpdate[],
  inputs: [] as { windowOpen: boolean; windowUntil?: number }[]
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
    startPocketDoor: async (input: { windowOpen: boolean; windowUntil?: number }) => {
      door.starts += 1;
      door.listening = true;
      door.localPort = 50_000 + door.starts;
      door.inputs.push({ windowOpen: input.windowOpen, windowUntil: input.windowUntil });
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
      if (door.listening) door.updates.push(update);
    },
    onPocketDoorExit: () => () => undefined
  };
});

// ---------------------------------------------------------------------------
// Tailscale, in memory (`./p377-host.test.ts`'s stand-in)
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
  nextPid: 90_000,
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
const { phoneIdOf, readPocketStore } = pairing;
const { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity } = await import('../tls');
const { resetFunnelForTests } = await import('../funnel');
const crypto = await import('../door-crypto');
const { createPocketHandler } = await import('../server');
const writesModule = await import('../writes');
const { POCKET_ROUTES } = await import('../door/table');
const { createDeviceRoutes } = await import('../device-routes');
type Host = InstanceType<typeof PocketHost>;
type PocketPhoneFields = import('../pairing').PocketPhoneFields;
type PocketIdentity = import('../pairing').PocketIdentity;
type DoorRequest = import('../door/wire').DoorRequest;

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const QID = '0378037803780378-1';
const OPEN = { stopping: () => false };

// ---------------------------------------------------------------------------
// P1: the phone-at world at HEAD, driven at the handler
// ---------------------------------------------------------------------------

const FIXTURE = join(__dirname, '../../../../build/p378/fixtures/parent-phone.json');

describe('P1: a phone through the shipping door is answered byte for byte as at the parent', () => {
  it('P1: every handler-answered key of build/p378/fixtures/parent-phone.json, at HEAD', async () => {
    const fixture = JSON.parse(readFileSync(FIXTURE, 'utf8')) as Record<string, unknown>;
    const NOW = 1_800_000_000_000;
    const PNAME = 'mac.tail00000.ts.net';
    const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
    const S = (id: string, agent: string): Session =>
      ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: P1, cwd: P1, agent, status: 'idle', createdAt: NOW - 3_600_000 }) as unknown as Session;
    const sessions = [S('s-claude-p1', 'claude'), S('s-shell-p1', 'shell')];
    const SCREEN = {
      cols: 20,
      rows: 2,
      cursor: { x: 2, y: 1, visible: true },
      alternate: false,
      ground: '#131417',
      ink: '#d8dbe2',
      caret: '#e8eaed',
      styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
      lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
      turn: '0378037803780378-0',
      asking: false,
      dialog: null,
      typable: true,
      depth: 0,
      space: '000000000378'
    };
    const facts = {
      sessions: () => sessions,
      projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }],
      blockedSince: () => new Map(),
      wakes: () => [],
      activity: () => ({}),
      statusWord: (s: { status: string }) => ({ dot: 'dot', label: s.status }),
      agentLabel: (a: string) => `Agent ${a}`,
      machineLabel: () => null,
      emptyLine: 'Nothing needs you.',
      catchUp: async () => null,
      lastTurn: async () => ({ answerText: null, turnCount: 0 }),
      turns: async () => ({ turns: [], more: false }),
      handoff: () => null,
      screen: async (s: { id: string }) => ({ sessionId: s.id, revision: '0000000003a8', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
      now: () => NOW
    } as unknown as PocketFacts;
    const writeLog: string[] = [];
    const writes = {
      end: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
      choose: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
      say: async (i: { sessionId: string; text: string }) => (writeLog.push(`say ${i.sessionId} ${i.text}`), { outcome: 'done' }),
      keys: async (i: { sessionId: string; keys: unknown }) => (writeLog.push(`keys ${i.sessionId} ${JSON.stringify(i.keys)}`), { outcome: 'done' }),
      start: async () => ({ outcome: 'failed', sentence: 'never' }),
      remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
      paste: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
      rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
    } as unknown as PocketWrites;
    const identity = pairing.newIdentity().identity;
    let phones: PocketPhoneFields[] = [];
    const fields = () => ({
      funnelProgram: '/x/tailscale',
      tailnet: 'example.ts.net',
      publicName: PNAME,
      publicPort: 8443,
      bindAtLaunch: true,
      routes: ALL,
      phones,
      pushAlerts: false
    });
    const owner = new pairing.PocketPairing({
      identity: () => identity,
      fieldsNow: fields,
      savePhones: (next) => {
        phones = [...next];
        return true;
      },
      publicKeyPin: () => 'A'.repeat(43),
      issueCertificate: (ck) => `certificate-over-${ck.slice(0, 8)}`
    });
    const verifier = new pairing.PocketRequestVerifier({ identity: () => identity, phones: () => phones });
    const isPhone = (id: string): boolean => phones.some((p) => p.id === id);
    const routes = createDeviceRoutes({
      facts,
      device: (id: string) => (isPhone(id) ? { scope: undefined } : null),
      served: (id: string) => (isPhone(id) ? (ALL as PocketRouteId[]) : [])
    });
    const write = writesModule.createPocketWriteHandler({
      shuttingDown: () => false,
      stillPaired: isPhone,
      routeServed: () => true,
      device: (id: string) => (isPhone(id) ? writesModule.phoneWriteDevice(writes) : writesModule.NO_WRITE_DEVICE),
      now: () => NOW
    });
    const handle = createPocketHandler({
      shuttingDown: () => false,
      routeServed: (id) => ALL.includes(id) || id === 'pair',
      deviceServes: (id, r) => isPhone(id) && ALL.includes(r),
      pairingWindowOpen: () => owner.windowOpen(),
      present: (p) => owner.present(p),
      verify: (input) => {
        const v = verifier.verify(input);
        return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
      },
      stillPaired: isPhone,
      write,
      answer: async (route, query, closing, phoneId) => {
        switch (route.id) {
          case 'sessions':
            return routes.sessions(query, phoneId);
          case 'screen':
            return routes.screen(query, closing, phoneId);
          default:
            return null;
        }
      }
    });

    // The phone's side, sealed and signed with the shipping helpers.
    const offer = owner.open();
    const made = keysFor('Phone A');
    const presentAs = async (who: Keys): Promise<{ status: number; body: string | null }> =>
      handle({ route: 'pair', presentation: JSON.parse(pairing.sealPresentationAsPhone(offer.payload, who.presented, who.sign).toString('utf8')) }, OPEN);
    const out: Record<string, unknown> = {};
    out['qr keys'] = Object.keys(JSON.parse(offer.payload) as object);
    const first = await presentAs(made);
    out['POST /pair first'] = { status: first.status, body: first.body };
    const view = owner.view();
    const ownLine = `Allows the phone "Phone A", key ${pairing.pairFingerprint(made.presented.signingKey, made.presented.exchangeKey, made.presented.clientKey)}`;
    out['view after present'] = { state: view.state, lines: view.lines.filter((line) => line !== ownLine) };
    out['allow'] = owner.allow({ acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: view.lines, hashRead: view.hash ?? '' });
    const second = await presentAs(made);
    const pair = JSON.parse(second.body ?? '{}') as Record<string, unknown>;
    out['POST /pair allowed shape'] = { status: second.status, keys: Object.keys(pair).sort(), state: pair['state'] };
    const stranger = await presentAs(keysFor('Other'));
    out['POST /pair second presenter after allow'] = { status: stranger.status, body: stranger.body };
    const row = phones[0];
    if (row === undefined) throw new Error('the phone was not allowed');
    const signedAs = (method: 'GET' | 'POST', route: string, target: string, body = ''): DoorRequest => {
      const bytes = Buffer.from(body, 'utf8');
      const nonce = randomBytes(12).toString('hex');
      const timestamp = String(Date.now());
      const signature = pairing.signAsPhone(made.sign, {
        method,
        target,
        bodySha256: createHash('sha256').update(bytes).digest('hex'),
        timestamp,
        nonce,
        binding: pairing.pairingBinding(identity, row)
      });
      return {
        route,
        method,
        target,
        headers: { 'x-tortie-phone': row.id, 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': signature },
        body: new Uint8Array(bytes),
        channel: row.id
      } as DoorRequest;
    };
    const list = await handle(signedAs('GET', 'sessions', '/v1/sessions?show=all&group=project&sort=recent'), OPEN);
    out['GET /v1/sessions show=all'] = { status: list.status, body: list.body };
    const screen = await handle(signedAs('GET', 'screen', '/v1/screen?id=s-claude-p1'), OPEN);
    out['GET /v1/screen s-claude-p1'] = { status: screen.status, answer: JSON.parse(screen.body ?? 'null') as unknown, problems: [] };
    const keys = await handle(
      signedAs('POST', 'keys', '/v1/keys', JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 's-claude-p1', turn: SCREEN.turn, write: '0'.repeat(32) })),
      OPEN
    );
    out['POST /v1/keys'] = { status: keys.status, body: keys.body };
    const say = await handle(signedAs('POST', 'say', '/v1/say', JSON.stringify({ session: 's-claude-p1', text: 'hello', write: '1'.repeat(32) })), OPEN);
    out['POST /v1/say'] = { status: say.status, body: say.body };
    out['writes reached'] = writeLog;

    // Every key the handler answers, compared whole; the TLS half is the recorder's.
    for (const key of Object.keys(fixture)) {
      if (key === 'certificate adopted' || key === 'door counters') continue;
      expect(out[key], key).toEqual(fixture[key]);
    }
    expect(Object.keys(out).sort()).toEqual(Object.keys(fixture).filter((k) => k !== 'certificate adopted' && k !== 'door counters').sort());
  });
});

// ---------------------------------------------------------------------------
// Keys for a phone, or for a Mac that joins
// ---------------------------------------------------------------------------

interface Keys {
  readonly sign: KeyObject;
  readonly presented: { label: string; signingKey: string; exchangeKey: string; clientKey: string };
}

function keysFor(label: string): Keys {
  const ed = generateKeyPairSync('ed25519');
  const x = generateKeyPairSync('x25519');
  const ck = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const b64u = (key: KeyObject): string => key.export({ format: 'der', type: 'spki' }).toString('base64url');
  return { sign: ed.privateKey, presented: { label, signingKey: b64u(ed.publicKey), exchangeKey: b64u(x.publicKey), clientKey: b64u(ck.publicKey) } };
}

// ---------------------------------------------------------------------------
// The host rows: the shipping PocketHost over the stand-ins
// ---------------------------------------------------------------------------

function S(id: string, agent: string, projectPath: string): Session {
  return { id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath, cwd: projectPath, agent, status: 'idle', createdAt: 1 } as unknown as Session;
}

const SESSIONS: Session[] = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2)];

const FACTS: PocketFacts = {
  sessions: () => SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }] as never,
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
  // A session nobody has (the scoped wrapper's '') is refused as the verb refuses it.
  keys: async (i) =>
    i.sessionId === ''
      ? { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' }
      : (acted.push(`keys ${i.sessionId}`), { outcome: 'done' }),
  start: async () => (acted.push('start'), { outcome: 'failed', sentence: 'never' }),
  remove: async (i) => (acted.push(`remove ${i.sessionId}`), { outcome: 'done' }),
  paste: async (i) => (acted.push(`paste ${i.sessionId}`), { outcome: 'done' }),
  rename: async (i) => (acted.push(`rename ${i.sessionId}`), { outcome: 'done', name: 'n' })
} as PocketWrites;

let clock = 1_800_000_000_000;
let names: FakeNameDeps = fakeNameDeps();
/** The wake the host subscribed to, called by a test as macOS would. */
let wake: (() => void) | null = null;
/** What Copy link wrote to the clipboard, through the tests' setup seam. */
const copied: string[] = [];

function host(): Host {
  return new PocketHost({
    facts: FACTS,
    writes: WRITES,
    now: () => clock,
    tailscale: ts.deps,
    names,
    setup: {
      openExternal: async () => undefined,
      openPath: async () => '',
      writeClipboard: (text) => {
        copied.push(text);
      }
    },
    onResume: (cb) => {
      wake = cb;
      return () => undefined;
    }
  });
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

/** A door switched on, allowed, published, and its name answered. */
async function publishedHost(): Promise<Host> {
  const one = host();
  await one.setDoor({ on: true });
  await settled(one);
  await allow(one);
  expect(one.status()).toMatchObject({ state: 'listening', confirmState: 'confirmed' });
  await namePairable(one);
  return one;
}

/** His Share of P1 through the sheet's two presses. Answers the link and the hash before it. */
function share(one: Host, folder = P1): { link: string; invite: string; before: string } {
  const before = pairing.pocketExecutionHash(one.fields());
  const draft = one.proposeShare(folder);
  expect(draft.refusal).toBeNull();
  const made = one.confirmShare({ draft: draft.draft, linesRead: [draft.line, ...draft.details], hashRead: draft.hash });
  expect(made).toMatchObject({ ok: true, refusal: null });
  if (made.link === null || made.invite === null) throw new Error('no link');
  return { link: made.link, invite: made.invite, before };
}

/** The `/pair` a joining Mac sends for `link`, sealed and signed under the SHARE infos. */
function joinPresentation(link: string, who: Keys): DoorRequest {
  const ps = new URL(link).searchParams.get('ps');
  if (ps === null) throw new Error('no secret in the link');
  const body = crypto.sealPresentationWith(Buffer.from(ps, 'base64url'), crypto.SHARE_PAIRING_INFOS, who.presented, who.sign);
  return { route: 'pair', presentation: JSON.parse(body.toString('utf8')) } as DoorRequest;
}

/** A phone's `/pair` for a code shown by `beginPairing`. */
function phonePresentation(payload: string, who: Keys): DoorRequest {
  return { route: 'pair', presentation: JSON.parse(pairing.sealPresentationAsPhone(payload, who.presented, who.sign).toString('utf8')) } as DoorRequest;
}

const identityOf = (one: Host): PocketIdentity => (one as unknown as { identityNow(): PocketIdentity }).identityNow();
const deviceServes = (one: Host, phoneId: string, id: PocketRouteId): boolean =>
  (one as unknown as { deviceServes(p: string, r: PocketRouteId): boolean }).deviceServes(phoneId, id);

const rowOf = (id: string): PocketPhoneFields => {
  const row = readPocketStore().store?.phones.find((p) => p.id === id);
  if (row === undefined) throw new Error(`no row ${id}`);
  return row;
};

/** One request signed as `who`, over its own channel. */
function signed(one: Host, who: Keys, route: string, method: 'GET' | 'POST', target: string, body = ''): DoorRequest {
  const row = rowOf(phoneIdOf(who.presented.signingKey));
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
  } as DoorRequest;
}

const keysBody = (session: string, write = randomBytes(16).toString('hex')): string =>
  JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session, turn: QID, write });

/** A phone paired through the host's own window and Allow. */
async function pairPhone(one: Host, who: Keys): Promise<string> {
  const offer = await one.beginPairing();
  expect((await one.handler(phonePresentation(offer.payload, who), OPEN)).body).toBe('{"state":"pending"}');
  const view = one.pairing.view();
  expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(true);
  const again = await one.handler(phonePresentation(offer.payload, who), OPEN);
  expect(JSON.parse(again.body ?? '{}')).toMatchObject({ state: 'allowed' });
  return phoneIdOf(who.presented.signingKey);
}

/** A Mac that joins by `link`, answered `allowed` with its certificate. */
async function joinAsMac(one: Host, link: string, who: Keys): Promise<string> {
  const answer = await one.handler(joinPresentation(link, who), OPEN);
  expect(answer.status).toBe(200);
  expect(JSON.parse(answer.body ?? '{}')).toMatchObject({ state: 'allowed' });
  return phoneIdOf(who.presented.signingKey);
}

/** Tortie quits and starts again over the same folder. */
function relaunch(): Host {
  for (const c of ts.children) c.close(null, 'SIGKILL');
  ts.sessions.clear();
  resetFunnelForTests();
  door.listening = false;
  return host();
}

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
  userData = mkdtempSync(join(tmpdir(), 'p378-door-'));
  clock = 1_800_000_000_000;
  failStoreSeal = false;
  seals.length = 0;
  logged.length = 0;
  acted.length = 0;
  copied.length = 0;
  wake = null;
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
  vi.useRealTimers();
  for (const c of ts.children) c.close(null, 'SIGKILL');
  resetFunnelForTests();
  rmSync(userData, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// H1
// ---------------------------------------------------------------------------

describe('H1: the phone is asked first, and an invite stays open beside it', () => {
  it('H1: with an invite open a phone pairs as before (pending, Allow, allowed) and the invite stays open; the door is told the OR', async () => {
    const one = await publishedHost();
    const { invite } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([invite]);
    // Sealed on disk, and read back whole: nothing dropped.
    expect((readPocketStore().store?.invites ?? []).map((i) => i.id)).toEqual([invite]);
    expect(logged.filter((l) => l.includes('dropped'))).toEqual([]);
    // The share opened certificate-less admission, with its end as the door's own deadline.
    expect(door.updates.at(-1)).toEqual({ windowOpen: true, windowUntil: end });
    // A phone pairs through the phone's own window, exactly as before.
    const phone = keysFor('Phone A');
    const offer = await one.beginPairing();
    expect(door.updates.at(-1)).toEqual({ windowOpen: true, windowUntil: Math.max(end, offer.expiresAt) });
    expect((await one.handler(phonePresentation(offer.payload, phone), OPEN)).body).toBe('{"state":"pending"}');
    const view = one.pairing.view();
    expect(view.lines.some((line) => line.startsWith('Lets the first Mac that opens your link before '))).toBe(true);
    expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' })).toMatchObject({ allowed: true });
    const again = await one.handler(phonePresentation(offer.payload, phone), OPEN);
    expect(Object.keys(JSON.parse(again.body ?? '{}') as object).sort()).toEqual(['cert', 'state']);
    // The invite is still open, in the store and in the hash, and the door is confirmed over both.
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([invite]);
    expect((readPocketStore().store?.invites ?? []).map((i) => i.id)).toEqual([invite]);
    expect(one.status().confirmState).toBe('confirmed');
    // Shutting the phone's window leaves the invite's admission open: the OR, never a bare false.
    one.cancelPairing();
    expect(door.updates.at(-1)).toEqual({ windowOpen: true, windowUntil: end });
  });

  it('H1: a Mac presenting while the phone window is open joins through its invite; the phone window is untouched', async () => {
    const one = await publishedHost();
    const { link } = share(one);
    const offer = await one.beginPairing();
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    // PHASE 380 (build/p380/SPEC.md D4; moved on purpose): a Sessions link made
    // since Phase 380 joins as every agent's; PHASE 380.1 (build/p3801/SPEC.md
    // D4; moved on purpose) since Phase 380.1 as every agent's and the shells'.
    expect(rowOf(id).scope).toMatchObject({ project: P1, level: 'read', agent: '*+shell' });
    expect(one.pairing.view().state).toBe('waiting');
    // A PHONE presentation made over the link's secret is refused: the derivations never cross.
    const ps = new URL(link).searchParams.get('ps') ?? '';
    const thief = keysFor('Thief');
    const crossed = pairing.sealPresentationAsPhone(JSON.stringify({ ps }), thief.presented, thief.sign);
    expect((await one.handler({ route: 'pair', presentation: JSON.parse(crossed.toString('utf8')) } as DoorRequest, OPEN)).body).toBe(
      '{"state":"refused"}'
    );
    // And the phone's window still pairs a phone.
    const phone = keysFor('Phone B');
    expect((await one.handler(phonePresentation(offer.payload, phone), OPEN)).body).toBe('{"state":"pending"}');
  });
});

// ---------------------------------------------------------------------------
// H2
// ---------------------------------------------------------------------------

describe('H2: the door’s timer re-arms, and tells the door the window shut only when nothing is alive', () => {
  it('H2: across the phone window’s end with an invite open, then at the invite’s own end with nothing read in between', async () => {
    const one = await publishedHost();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { before } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    const offer = await one.beginPairing();
    expect(offer.expiresAt).toBeLessThan(end);
    // The phone's window ends: the door is told the invite still holds it open, with the invite's end.
    const toPhoneEnd = offer.expiresAt - clock + 100;
    clock += toPhoneEnd;
    vi.advanceTimersByTime(toPhoneEnd);
    expect(door.updates.at(-1)).toEqual({ windowOpen: true, windowUntil: end });
    // Nothing reads the host from here: only its own timer can end the invite.
    const toEnd = end - clock + 100;
    clock += toEnd;
    vi.advanceTimersByTime(toEnd);
    expect(door.updates.at(-1)).toEqual({ windowOpen: false });
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
  });

  it('H2: a wake sweeps an invite whose end passed while the Mac slept, and tells the door', async () => {
    const one = await publishedHost();
    const { before } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    door.updates.length = 0;
    clock = end + 1;
    expect(wake).not.toBeNull();
    wake?.();
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(door.updates).toContainEqual({ windowOpen: false });
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
  });
});

// ---------------------------------------------------------------------------
// H3
// ---------------------------------------------------------------------------

describe('H3: Make link records, then stores, and refuses what his press did not read', () => {
  it('H3: refuses a door that is off or not published, and mints nothing', async () => {
    const off = host();
    expect(off.proposeShare(P1).refusal).toBe('Turn on the connection first.');
    const one = await publishedHost();
    const draft = one.proposeShare(P1);
    expect(draft.refusal).toBeNull();
    await one.setDoor({ on: false });
    await settled(one);
    const made = one.confirmShare({ draft: draft.draft, linesRead: [draft.line, ...draft.details], hashRead: draft.hash });
    expect(made).toMatchObject({ ok: false, link: null });
    expect(made.refusal).not.toBeNull();
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
  });

  it('H3: refuses an unconfirmed door: a moved field reads changed, and no link is made', async () => {
    const one = await publishedHost();
    await one.setPushAlerts(true);
    await settled(one);
    expect(one.status().confirmState).toBe('changed');
    expect(one.proposeShare(P1).refusal).toBe('Turn on the connection first.');
  });

  it('H3: refuses a stale draft and a hash read over other lines', async () => {
    const one = await publishedHost();
    const first = one.proposeShare(P1);
    one.proposeShare(P1);
    // The first draft was replaced by the second: refused.
    expect(one.confirmShare({ draft: first.draft, linesRead: [first.line], hashRead: first.hash })).toMatchObject({ ok: false, link: null });
    // A fresh draft, pressed with the hash of the door WITHOUT the invite: refused.
    const fresh = one.proposeShare(P1);
    const other = pairing.describePocketDoor(one.fields());
    expect(fresh.hash).not.toBe(other.hash);
    expect(one.confirmShare({ draft: fresh.draft, linesRead: other.lines as string[], hashRead: other.hash })).toMatchObject({ ok: false, link: null });
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(other.hash);
  });

  it('H3: writes the record THEN the store; a store write that fails puts the record back and opens nothing', async () => {
    const one = await publishedHost();
    const before = pairing.pocketRecordOnFile().record;
    const draft = one.proposeShare(P1);
    seals.length = 0;
    failStoreSeal = true;
    door.updates.length = 0;
    const made = one.confirmShare({ draft: draft.draft, linesRead: [draft.line, ...draft.details], hashRead: draft.hash });
    expect(made).toMatchObject({ ok: false, link: null });
    expect(pairing.pocketRecordOnFile().record).toEqual(before);
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(door.updates).not.toContainEqual(expect.objectContaining({ windowOpen: true }));
    // The honest press: the record first, then the store.
    failStoreSeal = false;
    const again = one.proposeShare(P1);
    seals.length = 0;
    expect(one.confirmShare({ draft: again.draft, linesRead: [again.line, ...again.details], hashRead: again.hash }).ok).toBe(true);
    expect(seals.filter((s) => s !== 'other').slice(0, 2)).toEqual(['record', 'store']);
  });
});

// ---------------------------------------------------------------------------
// H4
// ---------------------------------------------------------------------------

describe('H4: the join is told once per device, and logged as its label and project alone', () => {
  it('H4: the notice once, one log line naming the label and the project, nothing again on a re-serve or a relaunch', async () => {
    const one = await publishedHost();
    const heard: { device: string; label: string; name: string }[] = [];
    one.onJoined((j) => heard.push(j));
    const { link } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    const mac = keysFor('Studio');
    door.updates.length = 0;
    const id = await joinAsMac(one, link, mac);
    // The door process is handed the Mac's pin at once, so its next handshake
    // is let in, and told the window open now: the join's re-serve, with its
    // own deadline, well before the spent link's end.
    expect(door.updates.some((u) => (u.pins ?? []).some((p) => (p as { phoneId?: string }).phoneId === id))).toBe(true);
    const told = door.updates.filter((u) => u.windowOpen !== undefined).at(-1);
    expect(told?.windowOpen).toBe(true);
    expect(told?.windowUntil).toBeGreaterThan(clock);
    expect(told?.windowUntil).toBeLessThan(end);
    expect(heard).toEqual([{ device: id, label: 'Studio', name: 'p1' }]);
    const lines = logged.filter((l) => /joined/.test(l));
    expect(lines).toEqual(['info a Mac joined a shared project: Studio joined p1']);
    const ps = new URL(link).searchParams.get('ps') ?? '';
    for (const secret of [mac.presented.signingKey, mac.presented.exchangeKey, mac.presented.clientKey, ps, link]) {
      expect(logged.some((l) => l.includes(secret))).toBe(false);
    }
    // The lost answer, re-served to the same key: allowed again, and told nothing more.
    await joinAsMac(one, link, mac);
    expect(heard).toHaveLength(1);
    expect(logged.filter((l) => /joined/.test(l))).toHaveLength(1);
    // THE LATCH ITSELF: told the same device's join again (nothing in the
    // invites does, by construction), the host says nothing more.
    (one as unknown as { joined(device: PocketPhoneFields): void }).joined(rowOf(id));
    expect(heard).toHaveLength(1);
    expect(logged.filter((l) => /joined/.test(l))).toHaveLength(1);
    // A relaunch says nothing again: the join is on disk.
    const again = relaunch();
    const after: unknown[] = [];
    again.onJoined((j) => after.push(j));
    await settled(again);
    expect(again.sharingStatus().macs.map((m) => m.device)).toEqual([id]);
    expect(after).toEqual([]);
    expect(logged.filter((l) => /joined/.test(l))).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// H5
// ---------------------------------------------------------------------------

describe('H5: a level is lowered with no press, and raised only over a fresh hash', () => {
  it('H5: raising refuses a stale hash; lowering holds at the next request', async () => {
    const one = await publishedHost();
    const { link } = share(one);
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    expect(deviceServes(one, id, 'keys')).toBe(false);
    const raise = one.proposeRaise(id);
    // PHASE 380 (D3, D6; moved on purpose): the joined Mac is every agent's, and the raise keeps it so.
    // PHASE 380.1 (D3; moved on purpose): and its shells', which the line he presses names.
    expect(raise?.lines).toEqual([
      expect.stringMatching(/^Allows "Studio", key [0-9a-f ]+, to read and write to the agent and shell sessions in \/Users\/someone\/p1$/)
    ]);
    // A stale hash: the door as it reads now, not raised.
    expect(() => one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: pairing.pocketExecutionHash(one.fields()) })).toThrow();
    expect(rowOf(id).scope?.level).toBe('read');
    one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
    expect(rowOf(id).scope?.level).toBe('read-write');
    expect(one.status().confirmState).toBe('confirmed');
    expect(deviceServes(one, id, 'keys')).toBe(true);
    expect((await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).status).toBe(200);
    // Lowered: no press, the door still confirmed, and the very next keys write refused.
    one.setDeviceLevel(id, 'read');
    expect(rowOf(id).scope?.level).toBe('read');
    expect(one.status().confirmState).toBe('confirmed');
    expect(deviceServes(one, id, 'keys')).toBe(false);
    expect(await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).toEqual({ status: 404, body: null });
  });
});

// ---------------------------------------------------------------------------
// H6
// ---------------------------------------------------------------------------

describe('H6: a held device’s landed write marks his session; nothing else does', () => {
  it('H6: once per landed scoped write; never for a replay, a refusal or a phone', async () => {
    const one = await publishedHost();
    const phone = keysFor('Phone A');
    await pairPhone(one, phone);
    one.cancelPairing();
    const { link } = share(one);
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    const raise = one.proposeRaise(id);
    one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
    const marks: { sessionId: string; label: string; at: number }[] = [];
    one.onWrote((w) => marks.push(w));
    const write = randomBytes(16).toString('hex');
    expect((await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1', write)), OPEN)).status).toBe(200);
    expect(marks).toEqual([{ sessionId: 's-claude-p1', label: 'Studio', at: clock }]);
    // The same write again: answered from the ledger, no act, no mark.
    expect((await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1', write)), OPEN)).status).toBe(200);
    // A session outside its scope: refused as an id nobody has, no mark.
    // PHASE 380.1 (D8; moved on purpose): P1's shell is inside a link made
    // now, so the session outside is P2's.
    const outside = await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p2')), OPEN);
    expect(JSON.parse(outside.body ?? '{}')).toMatchObject({ outcome: 'refused', reason: 'gone' });
    // A phone's landed write marks nothing.
    expect((await one.handler(signed(one, phone, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p2')), OPEN)).status).toBe(200);
    expect(acted).toEqual(['keys s-claude-p1', 'keys s-claude-p2']);
    expect(marks).toHaveLength(1);
  });

  it('H6: the write path tells wrote once, after a done act, with the session and the device; never for a replay, a refusal or a failure; a wrote that throws moves no answer', async () => {
    const told: string[] = [];
    let next: () => Promise<{ outcome: 'done' } | { outcome: 'refused'; reason: 'unreachable'; sentence: string }> = async () => ({ outcome: 'done' });
    const ends: string[] = [];
    const handle = writesModule.createPocketWriteHandler({
      shuttingDown: () => false,
      stillPaired: () => true,
      routeServed: () => true,
      now: () => clock,
      device: () =>
        writesModule.phoneWriteDevice({
          ...WRITES,
          end: (input) => {
            ends.push(input.sessionId);
            return next();
          }
        }),
      wrote: (session, phoneId) => {
        told.push(`${session} ${phoneId}`);
        throw new Error('CANARY-378-wrote');
      }
    });
    const END = POCKET_ROUTES.find((r) => r.id === 'end');
    if (END === undefined) throw new Error('no end route');
    const wid = (n: number): string => n.toString(16).padStart(32, '0');
    const end = (session: string, write: string): Buffer => Buffer.from(JSON.stringify({ session, write, batch: false }), 'utf8');
    const outcome = async (session: string, write: string): Promise<unknown> =>
      (JSON.parse((await handle(END, end(session, write), 'phone-a', OPEN)).body ?? '{}') as { outcome?: unknown }).outcome;
    expect(await outcome('sess-1', wid(1))).toBe('done');
    expect(told).toEqual(['sess-1 phone-a']);
    // The same write again: answered from the ledger, nothing told again.
    expect(await outcome('sess-1', wid(1))).toBe('done');
    // A refusal, and a failure: nothing told.
    next = async () => ({ outcome: 'refused', reason: 'unreachable', sentence: 'the gate’s own sentence' });
    expect(await outcome('sess-2', wid(2))).toBe('refused');
    next = () => Promise.reject(new Error('nope'));
    expect(await outcome('sess-3', wid(3))).toBe('failed');
    expect(told).toEqual(['sess-1 phone-a']);
    expect(ends).toEqual(['sess-1', 'sess-2', 'sess-3']);
    expect(logged.some((l) => l.includes('CANARY'))).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// H7
// ---------------------------------------------------------------------------

describe('H7: the sessions answer tells a held device its level, and never a phone', () => {
  it('H7: level last for the Mac, at each level; absent for the phone', async () => {
    const one = await publishedHost();
    const phone = keysFor('Phone A');
    await pairPhone(one, phone);
    one.cancelPairing();
    const { link } = share(one);
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    const target = '/v1/sessions?show=all&group=project&sort=recent';
    const asMac = JSON.parse((await one.handler(signed(one, mac, 'sessions', 'GET', target), OPEN)).body ?? '{}') as Record<string, unknown>;
    expect(Object.keys(asMac).at(-1)).toBe('level');
    expect(asMac['level']).toBe('read');
    // PHASE 380.1 (build/p3801/SPEC.md D8, D9; moved on purpose): P1's shell
    // is listed beside Claude Code; P2's Claude Code is not.
    expect((asMac['rows'] as { sessionId: string }[]).map((r) => r.sessionId).sort()).toEqual(['s-claude-p1', 's-shell-p1']);
    // PHASE 380 (build/p380/SPEC.md D11; moved on purpose): each held row's agent, last.
    for (const row of asMac['rows'] as Record<string, unknown>[]) {
      expect(Object.keys(row).at(-1)).toBe('agent');
      expect(row['agent']).toBe(row['sessionId'] === 's-shell-p1' ? 'shell' : 'claude');
    }
    const raise = one.proposeRaise(id);
    one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
    const raised = JSON.parse((await one.handler(signed(one, mac, 'sessions', 'GET', target), OPEN)).body ?? '{}') as Record<string, unknown>;
    expect(raised['level']).toBe('read-write');
    const asPhone = JSON.parse((await one.handler(signed(one, phone, 'sessions', 'GET', target), OPEN)).body ?? '{}') as Record<string, unknown>;
    expect(Object.prototype.hasOwnProperty.call(asPhone, 'level')).toBe(false);
    expect((asPhone['rows'] as unknown[]).length).toBe(3);
    // PHASE 380 (D11): never on a phone's row.
    expect((asPhone['rows'] as Record<string, unknown>[]).some((r) => 'agent' in r)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// The host's other sharing presses, each a rule of §4.2 (D8, D13, D16, D17, D46)
// ---------------------------------------------------------------------------

describe('D17: Remove forgets the door only with no phone, no Mac and no invite left', () => {
  it('D17: removing the last device with an invite open narrows and stays confirmed; with nothing left it forgets', async () => {
    const one = await publishedHost();
    const { link } = share(one, P1);
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    expect((readPocketStore().store?.joins ?? []).map((j) => j.device)).toEqual([id]);
    // A second link stays open while the only device is removed.
    const { invite: second } = share(one, P2);
    const marks: unknown[] = [];
    one.onWrote((w) => marks.push(w));
    const after = await one.removePhone(id);
    expect(after.phones).toEqual([]);
    expect(after.confirmState).toBe('confirmed');
    expect(readPocketStore().store?.joins).toBeUndefined();
    // The Remove's own write took the join row: no read after it has a row of
    // a device nobody holds to drop (the reader's `device` word).
    expect(logged.filter((l) => l.includes('a join was dropped'))).toEqual([]);
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([second]);
    // THE FIX ROUND (lens 1): that Remove's forget is owed, not dropped.
    expect(readPocketStore().store?.forgetWhenEmpty).toBe(true);
    // The link, cancelled: nothing is left, so the door is forgotten as the
    // Remove would have forgotten it (it read `confirmed` here before the fix
    // round, published for nobody, while the other order forgot it).
    one.cancelInvite(second);
    expect(one.status().confirmState).toBe('never');
    expect(readPocketStore().store?.invites).toBeUndefined();
    expect(readPocketStore().store?.forgetWhenEmpty).toBeUndefined();
    await settled(one);
    expect(one.status().state).not.toBe('listening');
  });

  // The integrator's row (ablation:p313's SP6a read SP6 red and this file
  // green): the invite clause of the forget only shows when the Remove's
  // narrowing is refused, so here another press has moved the record first.
  it('D17: with the record moved, removing the last device while an invite is open forgets nothing', async () => {
    const one = await publishedHost();
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, share(one, P1).link, mac);
    const { invite: second } = share(one, P2);
    const records = await import('../../config/confirm-record');
    const state = records.readConfirmRecords(pairing.POCKET_EXECUTION_HASH_ALGORITHM);
    const row = state.rows[pairing.POCKET_CONFIRM_RECORD_KEY];
    expect(row).toBeDefined();
    if (row === undefined) return;
    expect(records.writeConfirmRecords({ ...state.rows, [pairing.POCKET_CONFIRM_RECORD_KEY]: { ...row, hash: '0'.repeat(64) } })).toBe(true);
    const after = await one.removePhone(id);
    expect(after.phones).toEqual([]);
    expect(after.confirmState).not.toBe('never');
    expect(one.sharingStatus().invites.map((i) => i.id)).toEqual([second]);
  });

  it('D17: the last phone, with nothing else left, still forgets the door as before', async () => {
    const one = await publishedHost();
    const id = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    const last = await one.removePhone(id);
    expect(last.confirmState).toBe('never');
  });

  it('D17: a Mac removed inside its re-serve takes the re-serve with it, and the door is told at once', async () => {
    const one = await publishedHost();
    const phone = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    const mac = keysFor('Studio');
    const { link } = share(one);
    const id = await joinAsMac(one, link, mac);
    // Its re-serve holds `/pair` open, and the door process was told so.
    expect(door.updates.filter((u) => u.windowOpen !== undefined).at(-1)).toMatchObject({ windowOpen: true });
    door.updates.length = 0;
    await one.removePhone(id);
    expect(door.updates).toContainEqual({ windowOpen: false });
    // The same key presenting again within the ten minutes is refused now.
    expect(await one.handler(joinPresentation(link, mac), OPEN)).toEqual({ status: 404, body: null });
    // A phone's Remove tells the door process nothing of the window, as before.
    door.updates.length = 0;
    await one.removePhone(phone);
    expect(door.updates.filter((u) => u.windowOpen !== undefined)).toEqual([]);
  });

  it('D17: a removed Mac’s write marks go with it (D40), and another device’s stay', async () => {
    const one = await publishedHost();
    const studio = keysFor('Studio');
    const laptop = keysFor('Laptop');
    const first = await joinAsMac(one, share(one, P1).link, studio);
    const second = await joinAsMac(one, share(one, P2).link, laptop);
    for (const [id, who, session] of [
      [first, studio, 's-claude-p1'],
      [second, laptop, 's-claude-p2']
    ] as const) {
      const raise = one.proposeRaise(id);
      one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
      expect((await one.handler(signed(one, who, 'keys', 'POST', '/v1/keys', keysBody(session)), OPEN)).status).toBe(200);
    }
    // The marks live in main's memory alone (D40); read them where they are.
    const held = (one as unknown as { marks: Map<string, { device: string }> }).marks;
    expect([...held.entries()].map(([s, m]) => `${s} ${m.device}`).sort()).toEqual([`s-claude-p1 ${first}`, `s-claude-p2 ${second}`]);
    await one.removePhone(first);
    expect([...held.entries()].map(([s, m]) => `${s} ${m.device}`)).toEqual([`s-claude-p2 ${second}`]);
  });
});

// ---------------------------------------------------------------------------
// The fix round (build/p378/SPEC.md §As built, "The fix round")
// ---------------------------------------------------------------------------

describe('D17b (the fix round, lens 1): removing everything and cancelling everything ends the same in either order', () => {
  it('D17b: Cancel first, then Remove: forgotten, as the other order is (row D17 above)', async () => {
    const one = await publishedHost();
    const id = await joinAsMac(one, share(one, P1).link, keysFor('Studio'));
    const { invite: second } = share(one, P2);
    one.cancelInvite(second);
    expect(one.status().confirmState).toBe('confirmed');
    expect(readPocketStore().store?.forgetWhenEmpty).toBeUndefined();
    expect((await one.removePhone(id)).confirmState).toBe('never');
  });

  it('D17b: a link that ENDS after the last device was removed forgets the door at its end', async () => {
    const one = await publishedHost();
    const phone = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    expect((await one.removePhone(phone)).confirmState).toBe('confirmed');
    expect(readPocketStore().store?.forgetWhenEmpty).toBe(true);
    clock = end + 1;
    expect(one.status().confirmState).toBe('never');
    await settled(one);
    expect(one.status().state).not.toBe('listening');
    expect(readPocketStore().store?.forgetWhenEmpty).toBeUndefined();
  });

  it('D17b: across a relaunch: the link ended while Tortie was quit, and the launch opens no door', async () => {
    const one = await publishedHost();
    const phone = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    await one.removePhone(phone);
    clock = end + 60_000;
    const again = relaunch();
    expect(await again.openAtLaunch()).toBe('refused');
    expect(again.status().confirmState).toBe('never');
  });

  it('D17b: a forget owed with the last link already gone (a quit between the link’s write and the forget) is paid at the launch', async () => {
    const one = await publishedHost();
    const phone = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    const { invite } = share(one);
    await one.removePhone(phone);
    // The link's own write landed and the forget did not: what a quit between the two leaves on disk.
    const held = readPocketStore().store;
    if (held === null) throw new Error('no store');
    expect(pairing.writePocketStore({ ...held, invites: (held.invites ?? []).filter((i) => i.id !== invite) })).toBe(true);
    expect(readPocketStore().store?.forgetWhenEmpty).toBe(true);
    const again = relaunch();
    expect(await again.openAtLaunch()).toBe('refused');
    expect(again.status().confirmState).toBe('never');
    expect(readPocketStore().store?.forgetWhenEmpty).toBeUndefined();
  });

  it('D17b: a device added after the deferral cancels it: a Mac joins by the open link, and nothing is owed', async () => {
    const one = await publishedHost();
    const phone = await pairPhone(one, keysFor('Phone A'));
    one.cancelPairing();
    const { link } = share(one);
    await one.removePhone(phone);
    expect(readPocketStore().store?.forgetWhenEmpty).toBe(true);
    const id = await joinAsMac(one, link, keysFor('Studio'));
    expect(readPocketStore().store?.forgetWhenEmpty).toBeUndefined();
    expect(one.status().confirmState).toBe('confirmed');
    // Its own Remove, with nothing left, forgets the door as the last device always did.
    expect((await one.removePhone(id)).confirmState).toBe('never');
  });

  it('D17b: Share then Cancel on a door no Remove emptied owes nothing: the record is put back and the door stays', async () => {
    const one = await publishedHost();
    const { invite, before } = share(one);
    one.cancelInvite(invite);
    expect(one.status().confirmState).toBe('confirmed');
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
    await settled(one);
    expect(one.status().state).toBe('listening');
  });
});

describe('H8 (the fix round, lens 1): a refusal outside the phone’s own window is `/pair` with no window, as at the parent', () => {
  it('H8: with a link open and the phone window shut, a phone presenting late and a forged link each read 404; inside a window, the 200 refusal; a join still answered', async () => {
    const one = await publishedHost();
    const offer = await one.beginPairing();
    one.cancelPairing();
    const { link } = share(one);
    const forgedLink = (): string => `tortie://join?ps=${randomBytes(16).toString('base64url')}`;
    // A link holds /pair open; the phone's own window is shut.
    expect(await one.handler(phonePresentation(offer.payload, keysFor('Phone, late')), OPEN)).toEqual({ status: 404, body: null });
    expect(await one.handler(joinPresentation(forgedLink(), keysFor('Forger')), OPEN)).toEqual({ status: 404, body: null });
    // Inside a phone window a refusal is the parent's 200, for a phone and for a link.
    await one.beginPairing();
    expect((await one.handler(phonePresentation(offer.payload, keysFor('Phone, stale code')), OPEN)).body).toBe('{"state":"refused"}');
    expect((await one.handler(joinPresentation(forgedLink(), keysFor('Forger, again')), OPEN)).body).toBe('{"state":"refused"}');
    one.cancelPairing();
    // The honest link is answered as before, with the phone's window shut.
    await joinAsMac(one, link, keysFor('Studio'));
  });
});

describe('ESC1 (the fix round, lens 2): a Mac that joined by a link never becomes a phone through the phone window', () => {
  it('ESC1: its own signing key with a fresh client key is refused in the window; the window waits, Allow finds nothing, and the Mac stays held at Read', async () => {
    const one = await publishedHost();
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, share(one).link, mac);
    const offer = await one.beginPairing();
    const again: Keys = { sign: mac.sign, presented: { ...mac.presented, clientKey: keysFor('fresh').presented.clientKey } };
    expect((await one.handler(phonePresentation(offer.payload, again), OPEN)).body).toBe('{"state":"refused"}');
    const view = one.pairing.view();
    expect(view.state).toBe('waiting');
    expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(false);
    expect(rowOf(id).scope?.level).toBe('read');
    expect(rowOf(id).clientKey).toBe(mac.presented.clientKey);
    expect(one.sharingStatus().macs.map((m) => m.device)).toEqual([id]);
    expect(deviceServes(one, id, 'keys')).toBe(false);
  });

  it('ESC1: a phone pending in the window whose key then joins by a link is dropped: the window waits again and Allow finds no phone', async () => {
    const one = await publishedHost();
    const { link } = share(one);
    const offer = await one.beginPairing();
    const both = keysFor('Both');
    expect((await one.handler(phonePresentation(offer.payload, both), OPEN)).body).toBe('{"state":"pending"}');
    expect(one.pairing.view().state).toBe('presented');
    const id = await joinAsMac(one, link, both);
    const view = one.pairing.view();
    expect(view.state).toBe('waiting');
    expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(false);
    expect(rowOf(id).scope?.level).toBe('read');
    expect(deviceServes(one, id, 'keys')).toBe(false);
  });

  it('ESC1: the control: a PHONE pairing again with its own key and a fresh client key is still replaced through his Allow, as at the parent', async () => {
    const one = await publishedHost();
    const phone = keysFor('Phone A');
    const id = await pairPhone(one, phone);
    one.cancelPairing();
    const offer = await one.beginPairing();
    const again: Keys = { sign: phone.sign, presented: { ...phone.presented, clientKey: keysFor('fresh').presented.clientKey } };
    expect((await one.handler(phonePresentation(offer.payload, again), OPEN)).body).toBe('{"state":"pending"}');
    const view = one.pairing.view();
    expect(one.allowPhone({ linesRead: view.lines, hashRead: view.hash ?? '' }).allowed).toBe(true);
    expect(rowOf(id).clientKey).toBe(again.presented.clientKey);
    expect(rowOf(id).scope).toBeUndefined();
  });
});

describe('C8e (the fix round, lens 2): his phone never lists a session or a project this Mac joined', () => {
  it('C8e: the door’s facts are wrapped where they are made, and its routes over them leave a joined session out of the sessions, the blocked rows and the projects', async () => {
    // Where the door's facts are made (src/main/capabilities.ts): wrapped once,
    // and that one `facts` is what the host is handed; the phone's start reads
    // this Mac's own projects alone.
    const made = readFileSync(join(__dirname, '../../capabilities.ts'), 'utf8');
    expect(made.match(/withoutSharedFacts\(createPocketFacts\(/g)?.length).toBe(1);
    expect(made).toMatch(/const facts = withoutSharedFacts\(createPocketFacts\(/);
    expect(made).toMatch(/new PocketHost\(\{\s*facts,/);
    expect(made).toMatch(/createPocketStart\(\{ core: \(\) => withoutSharedCore\(pocketCore\) \}\)/);
    // And DRIVEN: the shipping routes over the wrapped facts, a joined session
    // waiting on its owner among this Mac's own.
    const { createPocketRoutes } = await import('../routes');
    const { withoutSharedFacts } = await import('../../sharing/sessions');
    const joinedId = 'share:0123456789abcdef:s-claude-p1';
    const joined = { ...S(joinedId, 'claude', P1), status: 'needs_input', machine: { id: 'share:0123456789abcdef', label: 'Studio' } } as unknown as Session;
    const mine = { ...S('s-mine-waiting', 'claude', P1), status: 'needs_input' } as unknown as Session;
    const raw: PocketFacts = {
      ...FACTS,
      sessions: () => [...SESSIONS, mine, joined],
      projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }, { id: 'share:0123456789abcdef', path: P1, name: 'p1', machineId: 'share:0123456789abcdef' }] as never,
      blockedSince: () => new Map([[mine.id, clock - 60_000], [joinedId, clock - 60_000]])
    };
    const wrapped = createPocketRoutes(withoutSharedFacts(raw));
    const blocked = JSON.stringify(wrapped.blocked());
    expect(blocked).toContain('s-mine-waiting');
    expect(blocked).not.toContain('share:');
    const listed = JSON.stringify(wrapped.sessions(new URLSearchParams('show=all&group=project&sort=recent')));
    expect(listed).toContain('s-mine-waiting');
    expect(listed).not.toContain('share:');
    // The control: unwrapped, the same routes would list it, so the wrap is what leaves it out.
    expect(JSON.stringify(createPocketRoutes(raw).sessions(new URLSearchParams('show=all&group=project&sort=recent')))).toContain(joinedId);
  });
});

describe('D8, D13: Cancel and the relaunch tell the door what is open', () => {
  it('D8: Cancel of the only link shuts certificate-less admission and puts the record back', async () => {
    const one = await publishedHost();
    door.updates.length = 0;
    const { invite, before } = share(one);
    // Make link told the door process the window it opens, with its end.
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    expect(door.updates).toContainEqual({ windowOpen: true, windowUntil: end });
    door.updates.length = 0;
    const status = one.cancelInvite(invite);
    expect(status.invites).toEqual([]);
    expect(door.updates).toEqual([{ windowOpen: false }]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
  });

  it('D13: a relaunch with a link open starts the door with the window open, its deadline the link’s end', async () => {
    const one = await publishedHost();
    share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    const again = relaunch();
    expect(await again.openAtLaunch()).toBe('opened');
    expect(door.inputs.at(-1)).toEqual({ windowOpen: true, windowUntil: end });
    // And with none, the start says the window is shut, with no deadline.
    again.cancelInvite(again.sharingStatus().invites[0]?.id ?? '');
    const third = relaunch();
    expect(await third.openAtLaunch()).toBe('opened');
    expect(door.inputs.at(-1)).toEqual({ windowOpen: false, windowUntil: undefined });
  });

  it('D13: the relaunch arms the door’s timer, so a kept link shuts at its own end with nothing read', async () => {
    const one = await publishedHost();
    const { before } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    // The relaunch lands 10 ms before the link's end on the host's clock, so
    // the timer it arms fires inside this test's own time.
    clock = end - 10;
    const again = relaunch();
    expect(await again.openAtLaunch()).toBe('opened');
    expect(door.inputs.at(-1)).toEqual({ windowOpen: true, windowUntil: end });
    door.updates.length = 0;
    clock = end + 1;
    // Nothing reads the host from here: only its own timer can end the link.
    for (let i = 0; i < 100 && !door.updates.some((u) => u.windowOpen === false); i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    expect(door.updates).toContainEqual({ windowOpen: false });
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
  });

  it('D13: a read after a link’s end sweeps it first, with no timer and no wake', async () => {
    const one = await publishedHost();
    const { before } = share(one);
    const end = one.sharingStatus().invites[0]?.end ?? 0;
    clock = end + 1;
    expect(one.status().confirmState).toBe('confirmed');
    expect(readPocketStore().store?.invites ?? []).toEqual([]);
    expect(pairing.pocketRecordOnFile().record?.hash).toBe(before);
  });
});

describe('D46: Copy link is main’s own write, and the window is answered a boolean', () => {
  it('D46: an open link is written to the clipboard whole; an unknown one writes nothing', async () => {
    const one = await publishedHost();
    const { link, invite } = share(one);
    expect(one.copyInviteLink(invite)).toBe(true);
    expect(copied).toEqual([link]);
    expect(one.copyInviteLink('0'.repeat(32))).toBe(false);
    expect(one.copyInviteLink(42 as unknown as string)).toBe(false);
    expect(copied).toHaveLength(1);
  });
});

describe('D16: a raise whose store write fails is recorded back as it was', () => {
  it('D16: the record before the raise is on file again, and the Mac is still at Read', async () => {
    const one = await publishedHost();
    const { link } = share(one);
    const id = await joinAsMac(one, link, keysFor('Studio'));
    const before = pairing.pocketRecordOnFile().record;
    const raise = one.proposeRaise(id);
    failStoreSeal = true;
    one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
    failStoreSeal = false;
    expect(pairing.pocketRecordOnFile().record).toEqual(before);
    expect(rowOf(id).scope?.level).toBe('read');
    expect(deviceServes(one, id, 'keys')).toBe(false);
    // A raise asks only on a door confirmed as it stands: nothing is offered on a changed one.
    await one.setPushAlerts(true);
    await settled(one);
    expect(one.proposeRaise(id)).toBeNull();
  });
});

describe('E11 (Phase 380, build/p380/SPEC.md D16): the sharing status says each share’s reach', () => {
  it('E11: `everyAgent` on the every-agent Mac and link alone; never on a Claude Code row, nor on an Orchestrator one', async () => {
    const { scopeRoutesFor } = await import('../device-scope');
    const one = await publishedHost();
    const { link } = share(one);
    const every = await joinAsMac(one, link, keysFor('Every'));
    const { invite: everyLink } = share(one);
    // Planted beside them as 0.121.0 wrote them: a Claude Code Mac, a Claude
    // Code link, and an Orchestrator Mac (always Claude Code's).
    const held = readPocketStore().store;
    if (held === null) throw new Error('no store');
    const open = (held.invites ?? [])[0];
    if (open === undefined) throw new Error('no open invite');
    const rowFor = (who: Keys, scope: Record<string, unknown>): PocketPhoneFields =>
      ({ id: phoneIdOf(who.presented.signingKey), ...who.presented, pushToken: '', pushEnvironment: '', scope }) as unknown as PocketPhoneFields;
    const claudeMac = keysFor('Claude');
    const orchMac = keysFor('Orch');
    // PHASE 380.1 (build/p3801/SPEC.md D12, S10): and a `'*'` Mac and link as
    // 0.122.0 wrote them, which reach every agent and no shell.
    const starMac = keysFor('Star');
    const secret = randomBytes(16);
    const claudeLink = crypto.inviteIdOf(secret);
    const starSecret = randomBytes(16);
    const starLink = crypto.inviteIdOf(starSecret);
    expect(
      pairing.writePocketStore({
        ...held,
        phones: [
          ...held.phones,
          rowFor(claudeMac, { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: 'a'.repeat(32) }),
          rowFor(orchMac, { project: P2, level: 'read', agent: 'claude', routes: scopeRoutesFor('read', 'orchestrator'), invite: 'b'.repeat(32) }),
          rowFor(starMac, { project: P1, level: 'read', agent: '*', routes: scopeRoutesFor('read'), invite: 'c'.repeat(32) })
        ],
        invites: [
          ...(held.invites ?? []),
          { ...open, id: claudeLink, secret: secret.toString('base64url'), agent: 'claude' },
          { ...open, id: starLink, secret: starSecret.toString('base64url'), agent: '*' }
        ]
      })
    ).toBe(true);
    // The host holds the store it last wrote; a relaunch reads the planted one.
    const status = relaunch().sharingStatus();
    const macOf = (label: string) => status.macs.find((m) => m.label === label);
    expect(macOf('Every')?.everyAgent).toBe(true);
    // PHASE 380.1 (build/p3801/SPEC.md D12; moved on purpose): a link made now
    // also reaches shells, and says so after `everyAgent`.
    expect(Object.keys(macOf('Every') ?? {}).slice(-2)).toEqual(['everyAgent', 'shells']);
    expect(macOf('Every')?.shells).toBe(true);
    expect('shells' in (macOf('Claude') ?? {})).toBe(false);
    expect('shells' in (macOf('Orch') ?? {})).toBe(false);
    expect(macOf('Every')?.device).toBe(every);
    expect(macOf('Claude') === undefined ? 'absent' : 'everyAgent' in (macOf('Claude') ?? {})).toBe(false);
    expect(macOf('Orch')?.flavor).toBe('orchestrator');
    expect('everyAgent' in (macOf('Orch') ?? {})).toBe(false);
    const linkOf = (id: string) => status.invites.find((i) => i.id === id);
    expect(linkOf(everyLink)?.everyAgent).toBe(true);
    expect(linkOf(everyLink)?.shells).toBe(true);
    expect(linkOf(claudeLink)).toBeDefined();
    expect('everyAgent' in (linkOf(claudeLink) ?? {})).toBe(false);
    expect('shells' in (linkOf(claudeLink) ?? {})).toBe(false);
    // PHASE 380.1 (S10): a `'*'` Mac and link say every agent and never shells.
    expect(macOf('Star')?.everyAgent).toBe(true);
    expect(Object.keys(macOf('Star') ?? {}).at(-1)).toBe('everyAgent');
    expect(linkOf(starLink)?.everyAgent).toBe(true);
    expect('shells' in (linkOf(starLink) ?? {})).toBe(false);
    expect(status.macs.filter((m) => m.everyAgent === true).map((m) => m.label)).toEqual(['Every', 'Star']);
    expect(status.invites.filter((i) => i.everyAgent === true).map((i) => i.id).sort()).toEqual([everyLink, starLink].sort());
    expect(status.macs.filter((m) => m.shells === true).map((m) => m.label)).toEqual(['Every']);
    expect(status.invites.filter((i) => i.shells === true).map((i) => i.id)).toEqual([everyLink]);
  });
});

describe('§6.3: what Settings, Shared Projects draws', () => {
  it('the door, its Mac with its join time, and its links, and never a secret', async () => {
    const off = host();
    expect(off.sharingStatus()).toEqual({ doorOn: false, reachable: null, macs: [], invites: [] });
    const one = await publishedHost();
    const { link, invite } = share(one);
    const joinedAt = clock;
    const id = await joinAsMac(one, link, keysFor('Studio'));
    const { invite: open } = share(one);
    const status = one.sharingStatus();
    expect(status.doorOn).toBe(true);
    expect(status.reachable).toBe(NAME);
    // PHASE 380 (D16; moved on purpose): an every-agent Mac and link say so, appended last.
    // PHASE 380.1 (D12; moved on purpose): and that they reach shells, after it.
    expect(status.macs).toEqual([
      { device: id, label: 'Studio', folder: P1, name: 'p1', level: 'read', joinedAt, everyAgent: true, shells: true }
    ]);
    expect(status.invites.map((i) => [i.id, i.folder, i.name, i.everyAgent, i.shells])).toEqual([[open, P1, 'p1', true, true]]);
    expect(status.invites.map((i) => i.id)).not.toContain(invite);
    const ps = new URL(link).searchParams.get('ps') ?? '';
    expect(JSON.stringify(status)).not.toContain(ps);
    expect(one.ownPublicName()).toBe(NAME);
  });

  it('its three listeners: a listener that throws moves no answer and silences no other, and one let go hears nothing', async () => {
    const one = await publishedHost();
    const boom = (): never => {
      throw new Error('CANARY-378-listener');
    };
    let changes = 0;
    one.onSharingChanged(boom);
    const stopChanges = one.onSharingChanged(() => {
      changes += 1;
    });
    const joins: string[] = [];
    one.onJoined(boom);
    one.onJoined((j) => joins.push(j.device));
    const wrote: string[] = [];
    one.onWrote(boom);
    one.onWrote((w) => wrote.push(w.sessionId));
    const { link } = share(one);
    expect(changes).toBeGreaterThan(0);
    const mac = keysFor('Studio');
    const id = await joinAsMac(one, link, mac);
    expect(joins).toEqual([id]);
    const raise = one.proposeRaise(id);
    one.confirmRaise({ device: id, linesRead: raise?.lines ?? [], hashRead: raise?.hash ?? '' });
    expect((await one.handler(signed(one, mac, 'keys', 'POST', '/v1/keys', keysBody('s-claude-p1')), OPEN)).status).toBe(200);
    expect(wrote).toEqual(['s-claude-p1']);
    for (const word of ['a sharing listener threw: Error', 'a join listener threw: Error', 'a write listener threw: Error']) {
      expect(logged).toContain(`warn ${word}`);
    }
    expect(logged.some((l) => l.includes('CANARY'))).toBe(false);
    // Let go: the next change is not told to it.
    stopChanges();
    const before = changes;
    one.cancelInvite(share(one).invite);
    expect(changes).toBe(before);
  });
});
