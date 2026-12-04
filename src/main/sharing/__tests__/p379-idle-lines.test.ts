/**
 * AN IDLE ORCHESTRATOR JOIN'S LINES, AS THE DOOR COUNTS THEM (Phase 379's
 * third fix round, his ruling (b) of 2026-12-03, "a held request reuses its
 * connection"; D14; rows L0 to L2).
 *
 * THE WORLD, BOTH MACS IN ONE PROCESS, EVERY PIECE THE SHIPPING ONE BUT THE
 * FACTS. His Mac: the shipping door (`bind.startPocketDoor` over
 * `inProcessDoor`: real TLS 1.3, real mutual certificates, its posted peer
 * set), its shipping `createPeerHandler` behind the host's one dispatch, the
 * shipping peer port (`../peer-door.ts`, its hold bound shortened to
 * {@link HOLD_MS}), and the shipping way-back client (`../wayback-client.ts`),
 * whose asks his door signs as the host does; HIS WAY-BACK PANE is a loop of
 * held screen reads through it, as Phase 378's pane polls. The second Mac: a
 * join paired through the shipping invites and `presentToDoor`, the shipping
 * `ShareClient`, the shipping coordinator's hold loop (`../orchestrator.ts`)
 * and the shipping way-back door (`../wayback-door.ts`). Only each Mac's
 * screen is a fact of this file: unchanged after {@link SCREEN_HOLD_MS}, as
 * production's watch answers after 10 s.
 *
 * THE RELAY, FUNNEL'S PLACE, WITH THE DOOR'S COUNT. It writes the PROXY v2
 * header and passes the bytes both ways; when the client half-closes a line it
 * passes the FIN on and HOLDS THE DOOR'S SIDE OPEN UNTIL THE DOOR CLOSES IT,
 * which is what the second reverify saw through Funnel. Its timeline is the
 * door's own count: a line from its connection until the door closed it.
 *
 *   L0  no pane on either Mac: one line at every moment (the parent's Sessions
 *       join with no pane: one);
 *   L1  his way-back pane open and idle, no pane on the second Mac: ONE line
 *       at every moment (the second reverify read two for about 4.5 s of every
 *       10.5 s through Funnel; D14 says one);
 *   L2  his way-back pane and one pane on the second Mac reading his session:
 *       TWO lines at every moment (the reverify: three; D14 and the parent's
 *       Sessions join with one pane: two);
 *   L3  THE PARENT'S Sessions join (Phase 378's, which this phase does not
 *       change: row P3) alone at the door through the same relay, no pane: one
 *       line at every moment;
 *   L4  the same with one pane: two lines at every moment.
 *
 * Each row measures after the loop has settled ({@link SETTLE_MS}: its start
 * pushes the list and pulls the tree once) for {@link MEASURE_MS}. L0, L1 and L2
 * are red at the second fix round's `client.ts`, `orchestrator.ts` and
 * `wayback-door.ts` (the fixer's `before/`: 2 to 3 lines with no pane and 3 with
 * one, because a hold that took the line freed first kept every line it had
 * opened in turn, where a 12 s hold would let all but one close, and the way
 * back's quiet answers went up beside the hold) and green at this round's. L3
 * and L4 are green there too, and with the PARENT's own `client.ts` laid over
 * this one: the parent's Sessions join holds 1 and 2 through this relay. The
 * hold is shortened to {@link HOLD_MS} and the screen's to {@link
 * SCREEN_HOLD_MS} (production: 12 and 10 s). Nothing here reaches past
 * loopback; every server and client is closed in `afterAll`.
 */

import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p379-idle--';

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
vi.mock('../../typed-events', () => ({ broadcastEvent: () => undefined, sendEvent: () => undefined }));
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

userData = mkdtempSync(join(tmpdir(), 'p379-idle-'));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const writesMod = await import('../../pocket/writes');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites } = await import('../../pocket/invites');
const { createPeerHandler } = await import('../../pocket/peer-server');
const wire = await import('../../pocket/door/wire');
const { POCKET_PEER_ROUTE_IDS } = await import('../../pocket/door/table');
const { pairingBindingOf, signRequest } = await import('../../pocket/door-crypto');
const { parseJoinLink } = await import('../link');
const clientMod = await import('../client');
const { joinIdOf, SHARE_LIST_EVERY_MS } = await import('../sessions');
const peerDoorMod = await import('../peer-door');
const wayback = await import('../wayback-client');
const waybackDoor = await import('../wayback-door');
const orch = await import('../orchestrator');
const { setTrashFolderForTests, trashSettled } = await import('../disk');

type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type SharedJoinRecord = import('../store').SharedJoinRecord;
type ShareClient = import('../client').ShareClient;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const NOW = 1_800_000_000_000;
/** His door answers a hold with nothing at this bound (production: PEER_HOLD_MS, 12 s). */
const HOLD_MS = 1_500;
/** A held screen read answers unchanged at this bound (production: SCREEN_HOLD_MS, 10 s): two thirds of the hold, as 10 is of 12. */
const SCREEN_HOLD_MS = 1_000;
/** The loop's start pushes the list and pulls the tree once; a line either opened has gone by then (the client's idle close, 4 s, and the door's). */
const SETTLE_MS = 7_000;
const MEASURE_MS = 6_000;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];

const S = (id: string, agent: string, project: string): Session =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status: 'idle', createdAt: NOW - 3_600_000 }) as unknown as Session;
const SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'idle', style: 0, cells: 4 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0379037903790379-0',
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000379'
};
const REV = '0000000003a9';

/** One Mac's screen fact: at once for no `since` or an old one, held for the current one and then unchanged. */
function screenFact() {
  return async (s: { id: string }, since: string | null = null, closing: () => boolean = () => false) => {
    if (since === REV) {
      const began = Date.now();
      while (Date.now() - began < SCREEN_HOLD_MS && !closing()) await new Promise((r) => setTimeout(r, 25));
      return { sessionId: s.id, revision: REV, at: NOW, unchanged: true, screen: null, why: null, sentence: null };
    }
    return { sessionId: s.id, revision: REV, at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null };
  };
}

function factsOf(sessions: Session[], project: { id: string; path: string; name: string }) {
  return {
    sessions: () => sessions,
    projects: () => [project],
    blockedSince: () => new Map(),
    wakes: () => [],
    activity: () => undefined,
    statusWord: (s: { status: string }) => ({ dot: 'idle', label: s.status }),
    agentLabel: (a: string) => `Agent ${a}`,
    machineLabel: () => null,
    emptyLine: 'Nothing needs you.',
    catchUp: async () => null,
    lastTurn: async () => ({ answerText: null, turnCount: 0 }),
    turns: async () => ({ turns: [], more: false }),
    handoff: () => null,
    screen: screenFact(),
    now: () => NOW
  };
}
const refusedWrite = async () => ({ outcome: 'refused', reason: 'gone', sentence: 'Session not found.' });
const WRITES = { end: refusedWrite, choose: refusedWrite, say: refusedWrite, keys: refusedWrite, start: async () => ({ outcome: 'failed', sentence: 'never' }), remove: refusedWrite, paste: refusedWrite, rename: refusedWrite };

// ---------------------------------------------------------------------------
// His Mac: the door, the invites, the peer port, the way back's client
// ---------------------------------------------------------------------------

const OWNER_SESSIONS: Session[] = [S('s-claude-p1', 'claude', P1)];
const ownerFacts = factsOf(OWNER_SESSIONS, { id: 'proj-1', path: P1, name: 'p1' });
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
  return d === null ? [] : scopeMod.servedForDevice([...ALL] as never, d.scope);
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
  facts: ownerFacts as never,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id) as never
});
const pocketHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: never) => invites.present(p),
  verify: (input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  },
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: writesMod.createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: (id: string) => deviceOf(id) !== null,
    routeServed: () => true,
    now: () => NOW,
    device: () => writesMod.NO_WRITE_DEVICE
  } as never),
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions':
        return routes.sessions(query, phoneId);
      case 'screen':
        return routes.screen(query, closing, phoneId);
      default:
        return null;
    }
  }
} as never);

/** His hub, as the peer port asks it: one tip, an empty tree, every op done. */
const TIP = 'b'.repeat(40);
const fakeHub = {
  tip: () => TIP,
  page: async () => ({ tip: TIP, base: null, files: [{ path: 'state/project.json', text: '{}\n' }], next: null }),
  propose: async () => ({ op: 'take', write: '0'.repeat(32), outcome: 'done', reason: null, holder: null, since: null, tip: TIP }),
  onMoved: () => () => undefined
};
const peerDoor = peerDoorMod.createPeerDoor({
  host: () => ({ listRevision: () => '0000000000a1' }),
  hubFor: () => fakeHub as never,
  releaseFor: () => null,
  dropRelease: () => undefined,
  noteHold: () => undefined,
  holdMs: HOLD_MS
});
const peerHandle = createPeerHandler({
  shuttingDown: () => false,
  peerServed: (id: string) => (POCKET_PEER_ROUTE_IDS as readonly string[]).includes(id),
  verify: ((input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  }) as never,
  device: (id: string) => deviceOf(id),
  stillPaired: (id: string) => deviceOf(id) !== null,
  peer: peerDoor
} as never);
const dispatch = async (request: import('../../pocket/door/wire').DoorForwarded, door: never) =>
  wire.isDoorPeerRequest(request) ? peerHandle(request, door) : pocketHandle(request as never, door);

// ---------------------------------------------------------------------------
// The relay: Funnel's place, counting lines as the door does
// ---------------------------------------------------------------------------

let relay: Server | null = null;
let relayPort = 0;
const relayed = new Set<Socket>();
/** The door's own count: [ms, lines open], from each connection until the door closed it. */
const timeline: [number, number][] = [];
let doorOpen = 0;
/** Every line the relay passed: when it opened, when its client side and its door side closed (for a reading that fails). */
const trace: { opened: number; clientClosed: number | null; doorClosed: number | null }[] = [];

/** The relay's lines as [opened, client closed, door closed], in ms from `from` (for a reading that fails). */
function traceFrom(from: number): (number | null)[][] {
  return trace.map((t) => [t.opened - from, t.clientClosed === null ? null : t.clientClosed - from, t.doorClosed === null ? null : t.doorClosed - from]);
}

function linesAt(from: number, to: number): { start: number; max: number; changes: number } {
  let start = 0;
  for (const [t, n] of timeline) {
    if (t <= from) start = n;
    else break;
  }
  const inside = timeline.filter(([t]) => t > from && t <= to).map(([, n]) => n);
  return { start, max: Math.max(start, ...inside), changes: inside.length };
}

// ---------------------------------------------------------------------------
// The second Mac: the join, its client, the coordinator, the way back's door
// ---------------------------------------------------------------------------

const CLONE = join(userData, 'home', 'p1');
const SECOND_SESSIONS: Session[] = [S('s-orch', 'claude', CLONE)];
const secondFacts = factsOf(SECOND_SESSIONS, { id: 'proj-clone', path: CLONE, name: 'p1' });
let joinRecord: SharedJoinRecord | null = null;
let shareClient: ShareClient | null = null;
/** L3, L4: a Sessions join of the same folder (Phase 378's, unchanged here: the parent's). */
let sessionsClient: ShareClient | null = null;
let deviceId = '';
const sha256Hex = (data: Buffer): string => createHash('sha256').update(data).digest('hex');

beforeAll(async () => {
  mkdirSync(CLONE, { recursive: true });
  setTrashFolderForTests(join(userData, 'gmux', 'sharing', 'trash'));
  const drawn0 = pairing.describePocketDoor(fields());
  const record = pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash });
  if (record === null) throw new Error('the door could not be confirmed');
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle: dispatch,
    publicHost: { name: NAME, port: PORT },
    pins: [],
    windowOpen: false,
    routes: [...ALL, 'pair'],
    peer: [...POCKET_PEER_ROUTE_IDS],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal } as never),
    identityPath: join(userData, 'identity.json'),
    spawn: inProcessDoor()
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 9, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])]);
  // Phase 378.3's DIRECT relay (p3783-door-close.test.ts): both sides half-open, the client's bytes and its FIN
  // passed to the door at once, the door's to the client, and nothing closed by the relay itself; the door's side
  // is counted until THE DOOR has closed it (its FIN, or its socket's close).
  relay = createServer({ allowHalfOpen: true, pauseOnConnect: true }, (c) => {
    relayed.add(c);
    const d = connect({ port: started.localPort, host: '127.0.0.1', allowHalfOpen: true });
    relayed.add(d);
    doorOpen += 1;
    timeline.push([Date.now(), doorOpen]);
    const entry = { opened: Date.now(), clientClosed: null as number | null, doorClosed: null as number | null };
    trace.push(entry);
    let doorHolds = true;
    const doorLets = (): void => {
      if (!doorHolds) return;
      doorHolds = false;
      entry.doorClosed = Date.now();
      doorOpen -= 1;
      timeline.push([Date.now(), doorOpen]);
    };
    d.once('end', doorLets);
    d.once('close', () => {
      doorLets();
      relayed.delete(d);
    });
    c.once('close', () => {
      entry.clientClosed = Date.now();
      relayed.delete(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    d.once('connect', () => {
      d.write(header);
      c.on('data', (b: Buffer) => {
        if (!d.destroyed && !d.writableEnded) d.write(b);
      });
      c.resume();
    });
    d.on('data', (b: Buffer) => {
      if (!c.destroyed && !c.writableEnded) c.write(b);
    });
    c.once('end', () => {
      if (!d.destroyed && !d.writableEnded) d.end();
    });
    d.once('end', () => {
      if (!c.destroyed && !c.writableEnded) c.end();
    });
  });
  await new Promise<void>((r) => relay!.listen(0, '127.0.0.1', () => r()));
  relayPort = (relay.address() as { port: number }).port;

  // His press: an Orchestrator invite of P1, through the shipping invites.
  const d = invites.draft(P1, 'p1', 'orchestrator');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  const shared = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in shared)) throw new Error(`share refused: ${shared.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  // The second Mac's Join: its own keys, one presentation through the relay.
  const link = parseJoinLink(shared.link);
  if (!('link' in link)) throw new Error('the link did not read');
  const env = { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(relayPort)}` } as NodeJS.ProcessEnv;
  const door = { host: link.link.host, port: link.link.port, fp: link.link.fp, dk: link.link.dk, dx: link.link.dx };
  const dial = clientMod.shareDialFor(door, env);
  if (dial === null) throw new Error('no dial');
  const keys = clientMod.newShareKeys();
  const outcome = await clientMod.presentToDoor({ door, dial, ps: link.link.ps, label: 'Second Mac', keys, stopped: () => false });
  if (outcome.state !== 'allowed') throw new Error(`join: ${outcome.state}`);
  const device = { ...keys, cert: outcome.cert };
  deviceId = pairing.phoneIdOf(keys.signingKey);
  const id = joinIdOf(door.dk, keys.signingKey);
  joinRecord = {
    id,
    host: door.host,
    port: door.port,
    fp: door.fp,
    dk: door.dk,
    dx: door.dx,
    from: 'mac',
    name: 'p1',
    folder: 'p1 on mac',
    label: 'Second Mac',
    open: true,
    joinedAt: Date.now(),
    device,
    orchestrator: { clone: CLONE, give: 'read', setup: null, keysGen: 0 }
  } as unknown as SharedJoinRecord;
  shareClient = new clientMod.ShareClient({ door, device, from: 'mac' }, { env });
  // A Sessions join of the same folder, Phase 378's, through the same relay: the parent's join, which this phase
  // does not change (row P3), for L3 and L4.
  const d2 = invites.draft(P1, 'p1', 'sessions');
  if (!('draft' in d2)) throw new Error(`draft refused: ${d2.refusal}`);
  const next2 = pairing.fieldsWithInvite(fields(), d2.invite);
  const drawn2 = pairing.describePocketDoor(next2);
  const shared2 = invites.confirm({ draft: d2.draft, linesRead: drawn2.lines, hashRead: drawn2.hash });
  if (!('link' in shared2)) throw new Error(`share refused: ${shared2.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  const link2 = parseJoinLink(shared2.link);
  if (!('link' in link2)) throw new Error('the link did not read');
  const keys2 = clientMod.newShareKeys();
  const outcome2 = await clientMod.presentToDoor({ door, dial, ps: link2.link.ps, label: 'Third Mac', keys: keys2, stopped: () => false });
  if (outcome2.state !== 'allowed') throw new Error(`join: ${outcome2.state}`);
  sessionsClient = new clientMod.ShareClient({ door, device: { ...keys2, cert: outcome2.cert }, from: 'mac' }, { env });

  // His Mac's way back: asks signed by his door, under the reverse binding, as the host signs them.
  wayback.startWaybackClients({
    host: () => ({
      signWayback: (dev: string, method: 'GET' | 'POST', target: string, body: Buffer) => {
        if (dev !== deviceId) return null;
        const timestamp = String(Date.now());
        const nonce = createHash('sha256').update(`${target}${timestamp}${Math.random()}`).digest('hex').slice(0, 32);
        const binding = pairingBindingOf(made.identity.exchangePrivate, keys.exchangeKey, keys.exchangeKey, made.identity.exchangePublic);
        const signature = signRequest(made.identity.signPrivate, { method, target, bodySha256: sha256Hex(body), timestamp, nonce, binding });
        return { 'x-tortie-phone': pairing.phoneIdOf(made.identity.signPublic), 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': signature };
      },
      deviceKeys: (dev: string) => (dev === deviceId ? { exchangeKey: keys.exchangeKey, signingKey: keys.signingKey, label: 'Second Mac', scope: deviceOf(dev)!.scope! } : null)
    })
  });
  // The second Mac's way-back door over its own facts, and its coordinator's ONE hold loop.
  waybackDoor.startWaybackDoors({
    facts: secondFacts as never,
    writes: WRITES as never,
    join: (jid) => (joinRecord !== null && jid === joinRecord.id ? waybackDoor.waybackJoinOf(joinRecord) : null),
    onSessionsChanged: () => () => undefined,
    onJoinLeft: () => () => undefined
  });
}, 60_000);

afterAll(async () => {
  await orch.stopOrchestrators();
  waybackDoor.stopWaybackDoors();
  wayback.stopWaybackClients();
  peerDoor.close();
  shareClient?.close();
  sessionsClient?.close();
  for (const c of relayed) c.destroy();
  await new Promise<void>((r) => (relay === null ? r() : relay.close(() => r())));
  await bind.stopPocketDoor();
  await trashSettled();
  setTrashFolderForTests(null);
  rmSync(userData, { recursive: true, force: true });
});

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

/** The shipping coordinator, the second Mac's half alone, over this world's join, client and way back. */
function startMember(): void {
  const c = shareClient;
  if (c === null || joinRecord === null) throw new Error('no join');
  const record = joinRecord;
  orch.startOrchestrators({
    manifest: () => ({ listSharedProjects: () => [] }) as never,
    host: () => null,
    userData: () => userData,
    member: {
      joins: () => [{ join: record, orchestrator: record.orchestrator! }],
      clientFor: () => c,
      followList: async () => undefined,
      onJoinsChanged: () => () => undefined,
      receiveRelease: async () => 'old',
      heldKeysGen: async () => 0,
      serveAsks: (joinId, asks, post, fresh) => waybackDoor.serveAsks(joinId, asks, post, fresh === true),
      // Present only where the tree has it (the third fix round's).
      ...('rideHold' in waybackDoor ? { rideHold: (joinId: string) => (waybackDoor as unknown as { rideHold(j: string): Promise<void> }).rideHold(joinId) } : {}),
      onJoinLeft: () => () => undefined
    }
  });
}

/** His way-back pane: held screen reads of the second Mac's session, through the shipping way-back client, until stopped. */
function hisPane(): { stop(): Promise<number> } {
  const pane = new wayback.WaybackShareClient(deviceId);
  let on = true;
  let reads = 0;
  const run = (async () => {
    let since: string | null = null;
    while (on) {
      const a = await pane.screen('s-orch', since);
      reads += 1;
      if (a !== null && !a.unchanged) since = a.revision;
      if (a === null) await sleep(100);
    }
  })();
  return {
    stop: async () => {
      on = false;
      await run;
      return reads;
    }
  };
}

/** A pane on the second Mac reading his session: Phase 378's held screen polls through the join's client. */
function forwardPane(c: ShareClient = shareClient!): { stop(): Promise<number> } {
  let on = true;
  let reads = 0;
  const run = (async () => {
    let since: string | null = null;
    while (on) {
      const a = await c.screen('s-claude-p1', since);
      reads += 1;
      if (a !== null && !a.unchanged) since = a.revision;
      if (a === null) await sleep(100);
    }
  })();
  return {
    stop: async () => {
      on = false;
      await run;
      return reads;
    }
  };
}

/**
 * A Sessions join's list, read as Phase 378's `./sessions.ts` reads an open join's: every
 * {@link SHARE_LIST_EVERY_MS} (3 s), until stopped.
 */
function sessionsList(c: ShareClient): { stop(): Promise<void> } {
  let on = true;
  const run = (async () => {
    while (on) {
      await c.sessions();
      const end = Date.now() + SHARE_LIST_EVERY_MS;
      while (on && Date.now() < end) await sleep(50);
    }
  })();
  return {
    stop: async () => {
      on = false;
      await run;
    }
  };
}

describe('Phase 379, the third fix round: an idle Orchestrator join holds the lines D14 says, as the door counts them', () => {
  it('L0 no pane on either Mac: one line at every moment', async () => {
    startMember();
    await sleep(SETTLE_MS);
    const from = Date.now();
    await sleep(MEASURE_MS);
    const seen = linesAt(from, Date.now());
    expect(seen.max, JSON.stringify({ seen, trace: traceFrom(from) })).toBe(1);
  }, 30_000);

  it('L1 his way-back pane open and idle, no pane on the second Mac: one line at every moment', async () => {
    const pane = hisPane();
    let reads = 0;
    try {
      await sleep(SETTLE_MS);
      const from = Date.now();
      await sleep(MEASURE_MS);
      const seen = linesAt(from, Date.now());
      expect(seen.max, JSON.stringify({ seen, trace: traceFrom(from) })).toBe(1);
    } finally {
      reads = await pane.stop();
    }
    // His pane was answered all along: one held read a cycle.
    expect(reads).toBeGreaterThanOrEqual(Math.floor((SETTLE_MS + MEASURE_MS) / (HOLD_MS + SCREEN_HOLD_MS)));
  }, 40_000);

  it('L2 his way-back pane and one pane on the second Mac reading his session: two lines at every moment', async () => {
    const pane = hisPane();
    const forward = forwardPane();
    let reads = 0;
    try {
      await sleep(SETTLE_MS);
      const from = Date.now();
      await sleep(MEASURE_MS);
      const seen = linesAt(from, Date.now());
      expect(seen.max, JSON.stringify({ seen, trace: traceFrom(from) })).toBe(2);
    } finally {
      reads = await pane.stop();
      await forward.stop();
    }
    expect(reads).toBeGreaterThan(3);
  }, 40_000);

  it('L3 the parent’s Sessions join (Phase 378’s, unchanged) through the same relay with no pane: one line at every moment', async () => {
    // The Orchestrator join stops first, so the Sessions join is alone at the door as at the parent.
    await orch.stopOrchestrators();
    shareClient?.close();
    const list = sessionsList(sessionsClient!);
    try {
      await sleep(SETTLE_MS);
      const from = Date.now();
      await sleep(MEASURE_MS);
      const seen = linesAt(from, Date.now());
      expect(seen.max, JSON.stringify({ seen, trace: traceFrom(from) })).toBe(1);
    } finally {
      await list.stop();
    }
  }, 40_000);

  it('L4 the parent’s Sessions join with one pane: two lines at every moment, as the Orchestrator join with one pane in L2', async () => {
    const list = sessionsList(sessionsClient!);
    const forward = forwardPane(sessionsClient!);
    try {
      await sleep(SETTLE_MS);
      const from = Date.now();
      await sleep(MEASURE_MS);
      const seen = linesAt(from, Date.now());
      expect(seen.max, JSON.stringify({ seen, trace: traceFrom(from) })).toBe(2);
    } finally {
      await forward.stop();
      await list.stop();
    }
  }, 40_000);
});
