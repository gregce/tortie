/**
 * A LINE IS GIVEN BACK ONLY ONCE THE DOOR HAS CLOSED IT (Phase 378.3,
 * build/p3783/SPEC.md §5, rows L1 to L7).
 *
 * THE WORLD is p378-client.test.ts's: the SHIPPING door on loopback
 * (`bind.startPocketDoor` over `inProcessDoor`), the shipping handler, writes,
 * device routes and `PocketInvites`, three sessions in invented folders, and a
 * Mac joined ONCE, through the shipping invite, `presentToDoor` and a
 * certificate the door issued. Each row then makes its own `ShareClient`s over
 * that one device, dialling a RELAY of its own (the harness dial, D33): Funnel's
 * place, writing the PROXY v2 header from a source of its own, and SHAPED by
 * how late it passes bytes and a close each way, in order, because the door
 * counts a line until it has seen the close and a path, or a busy Mac, can be
 * late:
 *
 *   PROMPT     passes everything at once and closes the client's side itself
 *              on the client's close (p378-client.test.ts's forwarder, the
 *              stand-in's);
 *   DIRECT     passes everything at once and closes nothing itself;
 *   SLOW_DOOR  every byte and the close from the client reach the door 400 ms
 *              late (a busy door, a slow path);
 *   SILENT     once the client has closed, nothing reaches the door and nothing
 *              comes back.
 *
 * THE INVARIANT most rows read: no line is given back while the relay still
 * counts it, on the client's side or the door's. Every give of the row's gate
 * (`DoorLines`, spied for the row and restored) is read against the relay's
 * two counts at that moment. Phase 378 gave a line back 250 ms after this Mac
 * closed it whatever the door had seen, so a door that saw the close 400 ms
 * late still counted it, and a loop held for 300 ms right after a close (L1:
 * the 0.119.0 release run's shape) let the relay count a fourth.
 *
 * Nothing here starts a process or reaches past loopback. The held loop is a
 * busy wait of this file's own, bounded, inside the one row that holds it,
 * and measured with `monitorEventLoopDelay`.
 */

import { randomBytes } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { monitorEventLoopDelay } from 'node:perf_hooks';
import { TLSSocket, createServer as createTlsServer, type Server as TlsServer } from 'node:tls';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p3783--';

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

userData = mkdtempSync(join(tmpdir(), 'p3783-'));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const writesMod = await import('../../pocket/writes');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const { scopedPocketWrites } = await import('../../pocket/device-writes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites } = await import('../../pocket/invites');
const { DOOR_ANSWER_MAX_BYTES } = await import('../../pocket/door/wire');
const { KEEP_ALIVE_TIMEOUT_MS } = await import('../../pocket/door/limits');
const { statusVisual } = await import('@shared/status-words');
const { parseJoinLink } = await import('../link');
const client = await import('../client');

type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type DoorLines = import('../client').DoorLines;
type ShareDoor = import('../client').ShareDoor;
type SharedDeviceKeys = import('../store').SharedDeviceKeys;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const;
type RouteId = (typeof ALL)[number];

const S = (id: string, agent: string, project: string): Session =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status: 'idle', createdAt: Date.now() - 3_600_000 }) as Session;
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1)];
const SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello', style: 0, cells: 5 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0378037803780378-0',
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000378'
};

// ---------------------------------------------------------------------------
// The owner's door, as p378-client.test.ts makes it
// ---------------------------------------------------------------------------

/** While set, every screen the door composes waits on it. */
let screenGate: Promise<void> | null = null;
let screensHeld = 0;
/** While set, every keys write the door takes waits on it (L7). */
let keysGate: Promise<void> | null = null;
const keysSeen: string[] = [];

const facts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }],
  blockedSince: () => new Map<string, number>(),
  wakes: () => [],
  activity: () => undefined,
  statusWord: (s: Session) => {
    const word = statusVisual(s.status, s);
    return { dot: word.dot, label: word.label };
  },
  agentLabel: (a: string) => `Agent ${a}`,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  screen: async (s: Session) => {
    screensHeld += 1;
    try {
      if (screenGate !== null) await screenGate;
      return { sessionId: s.id, revision: '0000000003a8', at: Date.now(), unchanged: false, screen: SCREEN, why: null, sentence: null };
    } finally {
      screensHeld -= 1;
    }
  }
};

const never = async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' });
const writes = {
  end: never,
  choose: never,
  say: never,
  keys: async (input: { sessionId: string; keys: unknown }) => {
    if (keysGate !== null) await keysGate;
    keysSeen.push(`${input.sessionId} ${JSON.stringify(input.keys)}`);
    return { outcome: 'done' };
  },
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: never,
  paste: never,
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
} as unknown as import('../../pocket/routes').PocketWrites;

const made = pairing.newIdentity();
let ownerStore: PocketStore = {
  identity: made.sealed,
  phones: [],
  publicPort: PORT,
  tailnetFacts: null,
  bindAtLaunch: true,
  enabled: true,
  pushAlerts: false,
  deadPushTokens: [],
  nameConfirmed: null,
  allowedRoutes: null
} as unknown as PocketStore;
let doorPin: string | null = null;
let doorPort = 0;

const fields = (): PocketExecutionFields =>
  ({
    funnelProgram: '/x/tailscale',
    tailnet: 'example.ts.net',
    publicName: NAME,
    publicPort: PORT,
    bindAtLaunch: true,
    routes: [...ALL],
    phones: ownerStore.phones,
    pushAlerts: false,
    invites: (ownerStore.invites ?? []).map((i) => pairing.inviteFieldsOf(i))
  }) as PocketExecutionFields;

const deviceOf = (id: string): PocketPhoneFields | null => ownerStore.phones.find((p) => p.id === id) ?? null;
const servedTo = (id: string): readonly string[] => {
  const d = deviceOf(id);
  return d === null ? [] : scopeMod.servedForDevice([...ALL], d.scope);
};
const pinsOf = () => ownerStore.phones.map((p) => ({ phoneId: p.id, spkiSha256: pairing.clientKeyPinOf(p.clientKey) }));

const invites = new PocketInvites({
  fields,
  identity: () => made.identity,
  store: () => ownerStore,
  writeStore: (next: PocketStore) => {
    ownerStore = next;
    bind.updatePocketDoor({ pins: pinsOf() });
    return true;
  },
  publicKeyPin: () => doorPin,
  issueCertificate: (ck: string) => tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, ck, Date.now()).toString('base64url'),
  now: () => Date.now()
});

const verifier = new pairing.PocketRequestVerifier({ identity: () => made.identity, phones: () => ownerStore.phones });
const routes = createDeviceRoutes({
  facts: facts as unknown as import('../../pocket/routes').PocketFacts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id) as never
});
const writeHandler = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: (id: string) => deviceOf(id) !== null,
  routeServed: () => true,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(writes);
    const scope = d.scope;
    const sees = (sessionId: string): boolean => OWNER_SESSIONS.some((s) => s.id === sessionId && scopeMod.sessionInScope(s, scope));
    return { writes: scopedPocketWrites(writes, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  }
} as never);
const handle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => (ALL as readonly string[]).includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: never) => invites.present(p),
  verify: (input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: writeHandler,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id as RouteId) {
      case 'sessions':
        return routes.sessions(query, phoneId);
      case 'screen':
        return routes.screen(query, closing, phoneId);
      default:
        return null;
    }
  }
} as never);

/** One Share of P1 through the shipping invites: its link. */
function shareP1(): string {
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const drawn = pairing.describePocketDoor(pairing.fieldsWithInvite(fields(), d.invite));
  const link = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in link)) throw new Error(`share refused: ${link.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  return link.link;
}

// ---------------------------------------------------------------------------
// The relay: Funnel's place, shaped by when it passes a close each way
// ---------------------------------------------------------------------------

interface RelayShape {
  /**
   * How late every byte and the close from the client reach the door; null:
   * once the client has closed, its close reaches nobody and nothing comes back.
   */
  readonly toDoor: number | null;
  /** How late every byte and the close from the door reach the client. */
  readonly toClient: number;
  /** The relay closes the client's side itself, at once, on the client's close. */
  readonly selfCloses: boolean;
  /** The PROXY v2 header first (the door's listener wants it; a door of a row's own does not). */
  readonly header: boolean;
}

const PROMPT: RelayShape = { toDoor: 0, toClient: 0, selfCloses: true, header: true };
const DIRECT: RelayShape = { toDoor: 0, toClient: 0, selfCloses: false, header: true };
const SLOW_DOOR: RelayShape = { toDoor: 400, toClient: 0, selfCloses: false, header: true };
const SILENT: RelayShape = { toDoor: null, toClient: 0, selfCloses: false, header: true };

let nextSource = 40;

class Relay {
  port = 0;
  /** The client's side: the relay's own count of the client's lines, and the most at once. */
  readonly lines = { open: 0, peak: 0, made: 0 };
  /** The door's side, one per client line, until the door has closed it. */
  readonly door = { open: 0, peak: 0 };
  /** Bytes the relay passed from the door to the client. */
  down = 0;
  /** When the relay read each client line's close: when that line began to close. */
  readonly closeRead: number[] = [];
  /** Cut the next client line that carries a request, as a broken line (L2b). */
  cutNext = false;
  private readonly source: number;
  private readonly server: Server;
  private readonly sockets = new Set<Socket>();
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  constructor(private readonly shape: RelayShape, private readonly target: () => number) {
    nextSource += 1;
    this.source = nextSource;
    this.server = createServer({ allowHalfOpen: true, pauseOnConnect: true }, (c) => this.accept(c));
  }

  listen(): Promise<void> {
    return new Promise((r) =>
      this.server.listen(0, '127.0.0.1', () => {
        this.port = (this.server.address() as { port: number }).port;
        r();
      })
    );
  }

  close(): Promise<void> {
    for (const t of this.timers) clearTimeout(t);
    for (const s of this.sockets) s.destroy();
    return new Promise((r) => this.server.close(() => r()));
  }

  /** Pass a chunk, or the close (null), `ms` late; chunks of one direction keep their order. */
  private pass(to: Socket, ms: number, chunk: Buffer | null): void {
    const act = (): void => {
      if (to.destroyed || to.writableEnded) return;
      if (chunk === null) to.end();
      else to.write(chunk);
    };
    if (ms === 0) {
      act();
      return;
    }
    const t = setTimeout(() => {
      this.timers.delete(t);
      act();
    }, ms);
    this.timers.add(t);
  }

  private accept(c: Socket): void {
    this.lines.open += 1;
    this.lines.made += 1;
    this.lines.peak = Math.max(this.lines.peak, this.lines.open);
    this.sockets.add(c);
    c.once('close', () => {
      this.lines.open -= 1;
      this.sockets.delete(c);
    });
    const d = connect({ port: this.target(), host: '127.0.0.1', allowHalfOpen: true });
    this.door.open += 1;
    this.door.peak = Math.max(this.door.peak, this.door.open);
    this.sockets.add(d);
    // The door's side is let go once the door has closed it: its close (its
    // FIN, which a door sends as it closes its socket) or the socket's end.
    let doorHolds = true;
    const doorLets = (): void => {
      if (!doorHolds) return;
      doorHolds = false;
      this.door.open -= 1;
    };
    d.once('end', doorLets);
    d.once('close', () => {
      doorLets();
      this.sockets.delete(d);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    let silent = false;
    d.once('connect', () => {
      if (this.shape.header) {
        d.write(
          Buffer.concat([
            Buffer.from('0d0a0d0a000d0a515549540a', 'hex'),
            Buffer.from([0x21, 0x11, 0, 12, 198, 51, 100, this.source, 127, 0, 0, 1, 0x30, 0x39, 0x27, 0x10])
          ])
        );
      }
      c.on('data', (b: Buffer) => {
        if (this.cutNext) {
          this.cutNext = false;
          c.destroy();
          d.destroy();
          return;
        }
        this.pass(d, this.shape.toDoor ?? 0, b);
      });
      c.resume();
    });
    d.on('data', (b: Buffer) => {
      if (silent) return;
      this.down += b.length;
      this.pass(c, this.shape.toClient, b);
    });
    c.once('end', () => {
      this.closeRead.push(performance.now());
      if (this.shape.selfCloses) c.end();
      if (this.shape.toDoor === null) {
        silent = true;
        return;
      }
      this.pass(d, this.shape.toDoor, null);
    });
    d.once('end', () => {
      if (!silent) this.pass(c, this.shape.toClient, null);
    });
  }
}

const envOf = (relay: Relay): NodeJS.ProcessEnv => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(relay.port)}` });
const dialOf = (relay: Relay) => client.shareDialFor({ host: NAME, port: PORT }, envOf(relay))!;
const gateOf = (relay: Relay): DoorLines => client.doorLinesFor(dialOf(relay));

/** The relays and clients a row made, all ended in its `finally`. */
const ends: Array<() => unknown> = [];
async function relayOf(shape: RelayShape, target: () => number = () => doorPort): Promise<Relay> {
  const relay = new Relay(shape, target);
  await relay.listen();
  ends.push(() => relay.close());
  return relay;
}
async function endAll(): Promise<void> {
  for (const end of ends.splice(0).reverse()) await end();
}

let joined: { door: ShareDoor; device: SharedDeviceKeys } | null = null;
function clientOf(relay: Relay): import('../client').ShareClient {
  const c = new client.ShareClient({ door: joined!.door, device: joined!.device, from: 'Studio' }, { env: envOf(relay) });
  ends.push(() => c.close());
  return c;
}

// ---------------------------------------------------------------------------
// What a row reads
// ---------------------------------------------------------------------------

interface Give {
  readonly at: number;
  readonly relayLines: number;
  readonly relayDoor: number;
  readonly gate: number;
}

/**
 * Every give of the relay's gate, with the relay's counts at that moment,
 * spied for the row and restored. A give while the relay counts more lines
 * than the client, on either side, is a line the client gave back that is
 * still counted: on the door's side, by the door. `client` reads the client's
 * side alone, as C4 does: with PROMPT the relay answers a close itself, so the
 * door's side is the floor's to cover (L3), not the door's close.
 */
function watchGives(relay: Relay): { gives: Give[]; given: (sides?: 'both' | 'client') => string[]; restore: () => void } {
  const take = client.DoorLines.prototype.take;
  const gives: Give[] = [];
  const spy = vi.spyOn(client.DoorLines.prototype, 'take').mockImplementation(async function (this: DoorLines) {
    const give = await take.call(this);
    if (this !== gateOf(relay)) return give;
    let given = false;
    return () => {
      if (given) return;
      given = true;
      give();
      gives.push({ at: performance.now(), relayLines: relay.lines.open, relayDoor: relay.door.open, gate: this.counts().open });
    };
  });
  return {
    gives,
    given: (sides: 'both' | 'client' = 'both') =>
      gives
        .filter((g) => g.relayLines > g.gate || (sides === 'both' && g.relayDoor > g.gate))
        .map((g) => `a line given back while the relay counted ${String(g.relayLines)} (the door's side ${String(g.relayDoor)}) and the client ${String(g.gate)}`),
    restore: () => spy.mockRestore()
  };
}

/**
 * The event loop held for `ms`, right after each of the relay's client lines
 * has closed and its listeners ran (the 0.119.0 runner's shape: Phase 378's
 * client had armed its 250 ms timer there, and the relay had not yet read the
 * close). A busy wait of this file's own, bounded by `ms`, spied for the row.
 */
function holdLoopAfterEachClose(relay: Relay, ms: number): { holds: () => number; restore: () => void } {
  type Emit = (this: TLSSocket, event: string | symbol, ...args: unknown[]) => boolean;
  const emit = TLSSocket.prototype.emit as unknown as Emit;
  const lines = new WeakSet<object>();
  let holds = 0;
  const held: Emit = function (event, ...args) {
    if (event === 'secureConnect' && this.remotePort === relay.port) lines.add(this);
    const answered = emit.call(this, event, ...args);
    if (event === 'close' && lines.has(this)) {
      const until = performance.now() + ms;
      while (performance.now() < until) {
        // held, as a loaded runner holds a worker
      }
      holds += 1;
    }
    return answered;
  };
  const spy = vi.spyOn(TLSSocket.prototype as unknown as { emit: Emit }, 'emit').mockImplementation(held);
  return { holds: () => holds, restore: () => spy.mockRestore() };
}

const settle = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// The door, and the one join every row's clients are made over
// ---------------------------------------------------------------------------

beforeAll(async () => {
  const drawn = pairing.describePocketDoor(fields());
  const record = pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn.lines, hashRead: drawn.hash });
  if (record === null) throw new Error('the door could not be confirmed');
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle,
    publicHost: { name: NAME, port: PORT },
    pins: [],
    windowOpen: false,
    routes: [...ALL, 'pair'],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal } as never),
    identityPath: join(userData, 'identity.json'),
    spawn: inProcessDoor()
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  doorPort = started.localPort;
  // The join, through the shipping invite and presentation.
  const relay = await relayOf(PROMPT);
  const reading = parseJoinLink(shareP1());
  if (!reading.ok) throw new Error('the link did not read');
  const door: ShareDoor = { host: reading.link.host, port: reading.link.port, fp: reading.link.fp, dk: reading.link.dk, dx: reading.link.dx };
  const keys = client.newShareKeys();
  const answer = await client.presentToDoor({ door, dial: dialOf(relay), ps: reading.link.ps, label: 'Test Mac', keys, stopped: () => false });
  if (answer.state !== 'allowed') throw new Error(`the join was not allowed: ${JSON.stringify(answer)}`);
  joined = { door, device: { ...keys, cert: answer.cert } };
  // His raise, as C5 makes it, so a row can write.
  ownerStore = { ...ownerStore, phones: ownerStore.phones.map((p) => (p.scope === undefined ? p : { ...p, scope: scopeMod.raisedScopeOf(p.scope) })) };
  await endAll();
}, 30_000);

afterAll(async () => {
  await endAll();
  await bind.stopPocketDoor();
  rmSync(userData, { recursive: true, force: true });
});

const KEYS = { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null };

describe('p3783 — a line is given back only once the door has closed it', () => {
  it('L1 C4 under a loop held 300 ms after each close: never a fourth line at the relay, and none given back while it counts it', async () => {
    const relay = await relayOf(PROMPT);
    const watch = watchGives(relay);
    const hold = holdLoopAfterEachClose(relay, 300);
    const delay = monitorEventLoopDelay({ resolution: 1 });
    delay.enable();
    let release: () => void = () => undefined;
    try {
      // C3's two clients, made and closed: the lines a closing client leaves.
      const a = clientOf(relay);
      const b = clientOf(relay);
      expect(await a.sessions()).not.toBeNull();
      expect(await b.sessions()).not.toBeNull();
      a.close();
      b.close();
      // C4: six polls, two held, the list on the third line, then the release.
      const target = clientOf(relay);
      screenGate = new Promise<void>((r) => {
        release = r;
      });
      relay.lines.peak = relay.lines.open;
      const polls = Array.from({ length: 6 }, (_, i) => target.screen('s-claude-p1', `00000000000${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 15_000 });
      expect(await target.sessions()).not.toBeNull();
      release();
      screenGate = null;
      expect((await Promise.all(polls)).every((p) => p !== null)).toBe(true);
      expect(relay.lines.peak).toBeLessThanOrEqual(3);
      // A second join to the same door shares the three.
      const second = clientOf(relay);
      screenGate = new Promise<void>((r) => {
        release = r;
      });
      relay.lines.peak = relay.lines.open;
      const first = Array.from({ length: 2 }, (_, i) => target.screen('s-claude-p1', `00000000001${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 15_000 });
      const more = Array.from({ length: 2 }, (_, i) => second.screen('s-claude-p1', `00000000002${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(3), { timeout: 15_000 });
      release();
      screenGate = null;
      expect((await Promise.all([...first, ...more])).every((p) => p !== null)).toBe(true);
      second.close();
      await vi.waitFor(() => expect(gateOf(relay).counts().open).toBe(relay.lines.open), { timeout: 15_000 });
      expect(relay.lines.peak).toBeLessThanOrEqual(3);
      expect(watch.given('client')).toEqual([]);
      // The row held the loop for real: at least three closes, each held past Phase 378's 250 ms.
      expect(hold.holds()).toBeGreaterThanOrEqual(3);
      expect(delay.max / 1e6).toBeGreaterThanOrEqual(client.SHARE_LINE_GRACE_MS);
      expect(watch.gives.length).toBeGreaterThanOrEqual(3);
    } finally {
      release();
      screenGate = null;
      delay.disable();
      hold.restore();
      watch.restore();
      await endAll();
    }
  }, 60_000);

  it('L2a the idle close: a line idle for SHARE_IDLE_LINE_MS is given back only once the door has closed it', async () => {
    const relay = await relayOf(SLOW_DOOR);
    const watch = watchGives(relay);
    try {
      const c = clientOf(relay);
      expect(await c.sessions()).not.toBeNull();
      expect(relay.lines.open).toBe(1);
      await vi.waitFor(() => expect(relay.closeRead.length).toBe(1), { timeout: client.SHARE_IDLE_LINE_MS + 3_000 });
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.given()).toEqual([]);
      expect(relay.lines.open).toBe(0);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L2b a read asked once more: the idle lines it closes are given back only once the door has closed them', async () => {
    const relay = await relayOf(SLOW_DOOR);
    const watch = watchGives(relay);
    try {
      const c = clientOf(relay);
      // Three idle lines, then the next request's line breaks under it.
      expect((await Promise.all([c.sessions(), c.sessions(), c.sessions()])).every((a) => a !== null)).toBe(true);
      expect(relay.lines.open).toBe(3);
      relay.cutNext = true;
      expect(await c.sessions()).not.toBeNull();
      await vi.waitFor(() => expect(gateOf(relay).counts().open).toBe(relay.lines.open), { timeout: 5_000 });
      // The broken line and the two idle ones the read closed: each given back, none while the relay counted it.
      expect(watch.gives.length).toBeGreaterThanOrEqual(3);
      expect(watch.given()).toEqual([]);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L2c an answer too large: the line it abandons is given back only once the door has closed it', async () => {
    // A door of this row's own that answers past any answer the door composes.
    const material = tls.pocketTlsMaterial()!;
    const big = Buffer.alloc(DOOR_ANSWER_MAX_BYTES + 64 * 1024, 0x20);
    const fake: TlsServer = createTlsServer({ key: material.key, cert: material.cert, minVersion: 'TLSv1.3', requestCert: true, rejectUnauthorized: false }, (s) => {
      s.on('error', () => undefined);
      s.once('data', () => {
        s.write(`HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: ${String(big.length)}\r\nConnection: keep-alive\r\n\r\n`);
        s.write(big);
      });
    });
    await new Promise<void>((r) => fake.listen(0, '127.0.0.1', () => r()));
    ends.push(() => new Promise<void>((r) => fake.close(() => r())));
    const relay = await relayOf({ ...SLOW_DOOR, header: false }, () => (fake.address() as { port: number }).port);
    const watch = watchGives(relay);
    try {
      const c = clientOf(relay);
      expect(await c.sessions()).toBeNull();
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.given()).toEqual([]);
      // Half-closed, a FIN the relay read, never a reset.
      expect(relay.closeRead.length).toBe(1);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L2d the pin\'s refusal: the line it refuses is given back only once that door has closed it, with no request byte', async () => {
    const material = tls.pocketTlsMaterial()!;
    let bytes = 0;
    const wrong: TlsServer = createTlsServer({ key: material.key, cert: material.cert, minVersion: 'TLSv1.3' }, (s) => {
      s.on('error', () => undefined);
      s.on('data', (d: Buffer) => {
        bytes += d.length;
      });
    });
    await new Promise<void>((r) => wrong.listen(0, '127.0.0.1', () => r()));
    ends.push(() => new Promise<void>((r) => wrong.close(() => r())));
    const relay = await relayOf({ ...SLOW_DOOR, header: false }, () => (wrong.address() as { port: number }).port);
    const watch = watchGives(relay);
    try {
      const outcome = await client.presentToDoor({
        door: { host: NAME, port: PORT, fp: randomBytes(32).toString('base64url'), dk: '', dx: '' },
        dial: dialOf(relay),
        ps: randomBytes(16).toString('base64url'),
        label: 'Test Mac',
        keys: client.newShareKeys(),
        stopped: () => false
      });
      expect(outcome).toEqual({ state: 'fault', fault: 'pin' });
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.given()).toEqual([]);
      expect(bytes).toBe(0);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L2e an answer that said Connection: close: its line is given back only once the door has closed it, however late after its answer', async () => {
    // A door of this row's own that answers a presentation `Connection: close`
    // and closes its side 400 ms after the answer, as a door that lingers may.
    const material = tls.pocketTlsMaterial()!;
    const body = Buffer.from(JSON.stringify({ state: 'refused' }), 'utf8');
    const lingering: TlsServer = createTlsServer(
      { key: material.key, cert: material.cert, minVersion: 'TLSv1.3', requestCert: true, rejectUnauthorized: false, allowHalfOpen: true },
      (s) => {
        s.on('error', () => undefined);
        s.once('data', () => {
          s.write(`HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: ${String(body.length)}\r\nConnection: close\r\n\r\n`);
          s.write(body);
          setTimeout(() => s.end(), 400);
        });
      }
    );
    await new Promise<void>((r) => lingering.listen(0, '127.0.0.1', () => r()));
    ends.push(() => new Promise<void>((r) => lingering.close(() => r())));
    const relay = await relayOf({ ...DIRECT, header: false }, () => (lingering.address() as { port: number }).port);
    const watch = watchGives(relay);
    try {
      const outcome = await client.presentToDoor({
        door: { ...joined!.door, fp: doorPin! },
        dial: dialOf(relay),
        ps: randomBytes(16).toString('base64url'),
        label: 'Test Mac',
        keys: client.newShareKeys(),
        stopped: () => false
      });
      expect(outcome).toEqual({ state: 'refused' });
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.given()).toEqual([]);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L3 the floor: a line the relay closes at once is given back no sooner than SHARE_LINE_GRACE_MS after it began to close', async () => {
    const relay = await relayOf(PROMPT);
    const watch = watchGives(relay);
    try {
      const c = clientOf(relay);
      expect(await c.sessions()).not.toBeNull();
      // Counted from before the close began, so a relay that reads it late cannot shorten it.
      const closing = performance.now();
      c.close();
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(relay.closeRead.length).toBe(1);
      expect(watch.gives[0]!.at - closing).toBeGreaterThanOrEqual(client.SHARE_LINE_GRACE_MS - 2);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L4 the bound: a line whose close nothing answers is cut and given back at SHARE_LINE_CLOSE_MS, and not before', async () => {
    // The door's own keep-alive: a door lets an idle line live this long.
    const bound = KEEP_ALIVE_TIMEOUT_MS;
    const relay = await relayOf(SILENT);
    const watch = watchGives(relay);
    try {
      const c = clientOf(relay);
      expect(await c.sessions()).not.toBeNull();
      const began = performance.now();
      c.close();
      await vi.waitFor(() => expect(relay.closeRead.length).toBe(1), { timeout: 5_000 });
      await settle(bound - 500 - (performance.now() - began));
      expect(watch.gives).toEqual([]);
      expect(gateOf(relay).counts().open).toBe(1);
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.gives[0]!.at - began).toBeGreaterThanOrEqual(bound - 2);
      expect(gateOf(relay).counts().open).toBe(0);
      expect(client.SHARE_LINE_CLOSE_MS).toBe(bound);
    } finally {
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L5 a closing idle line is never handed to a request: the write after it lands once, on another line', async () => {
    const relay = await relayOf(SLOW_DOOR);
    const watch = watchGives(relay);
    let release: () => void = () => undefined;
    try {
      const a = clientOf(relay);
      const b = clientOf(relay);
      // a holds two polls and one idle line: the door's three.
      screenGate = new Promise<void>((r) => {
        release = r;
      });
      const polls = Array.from({ length: 2 }, (_, i) => a.screen('s-claude-p1', `00000000005${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 15_000 });
      expect(await a.sessions()).not.toBeNull();
      expect(relay.lines.open).toBe(3);
      // b's read waits for a line and asks a's idle one to close; a writes at once after.
      const read = b.sessions();
      await vi.waitFor(() => expect(relay.closeRead.length).toBe(1), { timeout: 5_000 });
      const seenBefore = keysSeen.length;
      const write = a.keys('s-claude-p1', KEYS);
      await settle(100);
      release();
      screenGate = null;
      expect((await write).outcome).toBe('done');
      expect(keysSeen.length).toBe(seenBefore + 1);
      expect(await read).not.toBeNull();
      expect((await Promise.all(polls)).every((p) => p !== null)).toBe(true);
      expect(watch.given()).toEqual([]);
    } finally {
      release();
      screenGate = null;
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L6 a closing line whose answer still comes is not destroyed when the answer ends: it is given back once the door closed it', async () => {
    const relay = await relayOf(SLOW_DOOR);
    const watch = watchGives(relay);
    let release: () => void = () => undefined;
    try {
      const c = clientOf(relay);
      screenGate = new Promise<void>((r) => {
        release = r;
      });
      const poll = c.screen('s-claude-p1', '000000000060');
      await vi.waitFor(() => expect(screensHeld).toBe(1), { timeout: 15_000 });
      const downBefore = relay.down;
      // The door hears the close 400 ms late: its answer, released in the same turn, comes whole on the closing line.
      c.close();
      release();
      screenGate = null;
      await vi.waitFor(() => expect(relay.closeRead.length).toBe(1), { timeout: 5_000 });
      await vi.waitFor(() => expect(relay.down - downBefore).toBeGreaterThan(200), { timeout: 5_000 });
      await poll;
      await vi.waitFor(() => expect(watch.gives.length).toBe(1), { timeout: 5_000 });
      expect(watch.given()).toEqual([]);
    } finally {
      release();
      screenGate = null;
      watch.restore();
      await endAll();
    }
  }, 30_000);

  it('L7 a line Node hands to this join\'s next request is never closed for another join\'s wait', async () => {
    const relay = await relayOf(PROMPT);
    let release: () => void = () => undefined;
    let releaseKeys: () => void = () => undefined;
    try {
      const a = clientOf(relay);
      const b = clientOf(relay);
      // a's three lines busy: two held polls and a held write; a second write waits in a's own queue.
      screenGate = new Promise<void>((r) => {
        release = r;
      });
      keysGate = new Promise<void>((r) => {
        releaseKeys = r;
      });
      const polls = Array.from({ length: 2 }, (_, i) => a.screen('s-claude-p1', `00000000007${String(i)}`));
      await vi.waitFor(() => expect(screensHeld).toBe(2), { timeout: 15_000 });
      const seenBefore = keysSeen.length;
      const first = a.keys('s-claude-p1', KEYS);
      await vi.waitFor(() => expect(relay.lines.open).toBe(3), { timeout: 5_000 });
      await settle(100);
      const next = a.keys('s-claude-p1', KEYS);
      // b waits for one of the door's three.
      const read = b.sessions();
      await settle(100);
      releaseKeys();
      keysGate = null;
      expect((await first).outcome).toBe('done');
      // The line the first write freed went to the second write, and stayed with it.
      expect((await next).outcome).toBe('done');
      expect(keysSeen.length).toBe(seenBefore + 2);
      release();
      screenGate = null;
      expect(await read).not.toBeNull();
      expect((await Promise.all(polls)).every((p) => p !== null)).toBe(true);
    } finally {
      release();
      releaseKeys();
      screenGate = null;
      keysGate = null;
      await endAll();
    }
  }, 30_000);
});
