/**
 * AN ORCHESTRATOR JOIN'S CLIENT, driven against the SHIPPING door on loopback
 * (Phase 379, build/p379/SPEC.md §9.1 rows K1 to K10).
 *
 * THE WORLD IS build/p379/SPEC.md §2.3's, byte for byte as the spec step's
 * `share-at.mts` builds it: the shipping listener (`bind.startPocketDoor` over
 * `inProcessDoor`: real TLS 1.3, real mutual certificates), a PROXY v2
 * forwarder in Funnel's place, the shipping `createPocketHandler`,
 * `PocketRequestVerifier`, `createDeviceRoutes`, `createPocketWriteHandler`
 * over `scopedPocketWrites` and `PocketInvites`, four owner sessions in
 * invented folders (`/Users/someone/p1`: a Claude Code, a shell, a Codex;
 * `/Users/someone/p2`: a Claude Code) at `NOW = 1_800_000_000_000`, and fake
 * writes that answer the verbs' own unknown-id bytes for an id they do not
 * hold. To it this file adds what an Orchestrator join meets and nothing a
 * Sessions join does: the door's posted PEER set, the door builder's shipping
 * `createPeerHandler` behind the host's ONE dispatch on the route id, and a
 * recording peer port in `../peer-door.ts`'s place. Row K5 runs FIRST and
 * re-derives the spec step's recorded stable form whole (sha256 `55bbe2a9…`),
 * through THIS tree's client, so a Sessions share is P3's byte for byte.
 *
 * PHASE 380 (build/p380/SPEC.md D4, D11; moved on purpose): a Sessions draft
 * made since Phase 380 is an every-agent invite, so K5 plants its invite as
 * 0.121.0 made it (Claude Code's, `plantClaudeShare`) and holds the parent's
 * form byte for byte with exactly one difference taken out: D11's `agent` on
 * every row of a held device's sessions answer, each of which must read
 * `claude`. `p380-joiner-agents.test.ts` holds the every-agent share.
 *
 * THE LINK'S `m`. The grammar's one new key is `./link.ts`'s, a file no
 * builder of this phase owns; the parser this file meets refuses an `m` it
 * does not know. So a join here strips `&m=o` from the link the shipping
 * invites composed and hands the attempt the link's flavor through the one
 * slot claim (`../arrival.ts`'s `claimJoinLink`, wrapped below), exactly the
 * field the parser will hand it (`JoinLink.flavor`, present on an `m=o` link
 * alone). The OWNER's side is unchanged by it: the invite is an Orchestrator
 * invite, so the device the door stores carries the four peer routes.
 *
 * `electron` is mocked with a reversible seal, `../../log` is a recorder.
 * Nothing here starts a process, opens a window or reaches past loopback; it
 * writes only under a mkdtemp it removes.
 */

import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p379-client--';
/** Every log call, by level, with its arguments. */
const logCalls: { level: string; args: unknown[] }[] = [];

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
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      logCalls.push({ level, args });
    };
  return {
    ...real,
    getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') })
  };
});

/** The flavor the next claimed link carries, as `./link.ts` will hand it (`m=o`), or none. */
let nextLinkFlavor: 'orchestrator' | null = null;

vi.mock('../arrival', async (importOriginal) => {
  const real = await importOriginal<typeof import('../arrival')>();
  return {
    ...real,
    claimJoinLink: (handle: string) => {
      const claim = real.claimJoinLink(handle);
      const flavor = nextLinkFlavor;
      nextLinkFlavor = null;
      if (claim === null || !('link' in claim) || flavor === null) return claim;
      return { link: { ...claim.link, flavor } };
    }
  };
});

userData = mkdtempSync(join(tmpdir(), 'p379-client-'));

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const writesMod = await import('../../pocket/writes');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const { scopedPocketWrites } = await import('../../pocket/device-writes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites, joinLinkOf } = await import('../../pocket/invites');
const { inviteIdOf } = await import('../../pocket/door-crypto');
const { createPeerHandler } = await import('../../pocket/peer-server');
const wire = await import('../../pocket/door/wire');
const { POCKET_PEER_ROUTE_IDS } = await import('../../pocket/door/table');
const { parseJoinLink } = await import('../link');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await import('../arrival');
const clientMod = await import('../client');
const sessions = await import('../sessions');
const store = await import('../store');

type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type ShareClient = import('../client').ShareClient;

// ---------------------------------------------------------------------------
// The world, as build/p379/SPEC.md §2.3's share-at.mts builds it
// ---------------------------------------------------------------------------

/** The spec step's recorded stable form of a Phase 378 share at the parent (§0.1 item 3, three runs). */
const P3_STABLE_SHA256 = '55bbe2a9a81852b36e219217fbda48af9ecbb8092dfef23b6c10d1124512b35c';
const NOW = 1_800_000_000_000;
const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
const S = (id: string, agent: string, project: string, extra: Record<string, unknown> = {}) =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status: 'idle', createdAt: NOW - 3_600_000, ...extra }) as unknown as Session;
/** share-at.mts's four. K3 appends a second Claude Code session in P1, after K5. */
const OWNER_SESSIONS: Session[] = [S('s-claude-p1', 'claude', P1), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2), S('s-codex-p1', 'codex', P1)];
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
  turn: '0379037903790379-0',
  asking: false,
  dialog: null,
  typable: true,
  depth: 0,
  space: '000000000379'
};

/**
 * Each session's screen revision. share-at.mts's fact answers `0000000003a9`
 * at once for every session; so does this one for any `since` but the
 * current revision, which it HOLDS until the revision moves or
 * {@link FACT_HOLD_MS} passes (production's watch holds 10 s), answering
 * `unchanged` then. K3 reads the holds it made.
 */
const revisions = new Map<string, string>();
const revOf = (id: string): string => revisions.get(id) ?? '0000000003a9';
const FACT_HOLD_MS = 2_000;
/** The screen holds open now, and the most at once, and whose. */
const factHolds = { now: 0, peak: 0, of: new Set<string>() };

const facts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [
    { id: 'proj-1', path: P1, name: 'p1' },
    { id: 'proj-2', path: P2, name: 'p2' }
  ],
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
  screen: async (s: { id: string }, since: string | null = null, closing: () => boolean = () => false) => {
    if (since !== null && since === revOf(s.id)) {
      factHolds.now += 1;
      factHolds.peak = Math.max(factHolds.peak, factHolds.now);
      factHolds.of.add(s.id);
      try {
        const began = Date.now();
        while (revOf(s.id) === since && Date.now() - began < FACT_HOLD_MS && !closing()) await new Promise((r) => setTimeout(r, 25));
      } finally {
        factHolds.now -= 1;
        factHolds.of.delete(s.id);
      }
      if (revOf(s.id) === since) return { sessionId: s.id, revision: since, at: NOW, unchanged: true, screen: null, why: null, sentence: null };
    }
    return { sessionId: s.id, revision: revOf(s.id), at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null };
  },
  now: () => NOW
};
const writeLog: string[] = [];
/** A session this world holds: the verbs' own unknown-id answer for any other (377 D10). */
const known = (id: string): boolean => OWNER_SESSIONS.some((s) => s.id === id);
const gone = { outcome: 'refused', reason: 'gone', sentence: 'Session not found.' };
const writes = {
  end: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  choose: async (i: { sessionId: string; marker: string }) => (known(i.sessionId) ? (writeLog.push(`choose ${i.sessionId} ${i.marker}`), { outcome: 'done' }) : gone),
  say: async (i: { sessionId: string; text: string }) => (known(i.sessionId) ? (writeLog.push(`say ${i.sessionId} ${i.text}`), { outcome: 'done' }) : gone),
  keys: async (i: { sessionId: string; keys: unknown }) => (known(i.sessionId) ? (writeLog.push(`keys ${i.sessionId} ${JSON.stringify(i.keys)}`), { outcome: 'done' }) : gone),
  start: async () => ({ outcome: 'failed', sentence: 'never' }),
  remove: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never' }),
  paste: async (i: { sessionId: string; text: string }) => (known(i.sessionId) ? (writeLog.push(`paste ${i.sessionId} ${i.text}`), { outcome: 'done' }) : gone),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};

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
  facts: facts as never,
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
  now: () => NOW,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(writes as never);
    const scope = d.scope;
    const sees = (sessionId: string): boolean => OWNER_SESSIONS.some((s) => s.id === sessionId && scopeMod.sessionInScope(s as never, scope));
    return { writes: scopedPocketWrites(writes as never, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  }
} as never);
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
  write: writeHandler,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions':
        return routes.sessions(query, phoneId);
      case 'screen':
        return routes.screen(query, closing, phoneId);
      case 'session': {
        const id = query.get('id');
        return id === null ? null : await routes.session(id, phoneId);
      }
      default:
        return null;
    }
  }
} as never);

// ---------------------------------------------------------------------------
// The peer routes: the door builder's shipping handler over a recording port
// ---------------------------------------------------------------------------

/** The hub's tip and the list revision the port's holds answer with. */
const TIP = 'a'.repeat(40);
let listRevision = '0000000000a1';
/** Main's posted peer set (the handler's `peerServed`). */
const peerPosted = new Set<string>(POCKET_PEER_ROUTE_IDS);
/** What reached the port, in order. */
const port = {
  holds: [] as { device: string; query: string; at: number }[],
  holdsOpen: 0,
  holdsOpenPeak: 0,
  pulls: [] as string[],
  proposes: [] as string[],
  answers: [] as string[],
  answersOpen: 0,
  answersOpenPeak: 0
};
/** `now`: answer every hold at once; `wait`: hold one whose query is current until closing or a release. */
let holdMode: 'now' | 'wait' = 'wait';
const holdReleases = new Set<() => void>();
const releaseHolds = (): void => {
  for (const r of [...holdReleases]) r();
};
/** Hooks run inside the port, to cut a line there (K6), or to hold a hold (K10c). */
let onPropose: (() => void) | null = null;
let onPull: (() => void) | null = null;
let onHold: ((device: string) => Promise<'cut' | 'go'>) | null = null;

const peerPort = {
  async hold(device: PocketPhoneFields, query: URLSearchParams, closing: () => boolean): Promise<unknown | null> {
    port.holds.push({ device: device.id, query: query.toString(), at: Date.now() });
    port.holdsOpen += 1;
    port.holdsOpenPeak = Math.max(port.holdsOpenPeak, port.holdsOpen);
    try {
      if (onHold !== null && (await onHold(device.id)) === 'cut') {
        for (const c of forwarded) c.destroy();
        return null;
      }
      const behind = query.get('hub') !== TIP || query.get('list') !== listRevision;
      if (holdMode === 'wait' && !behind) {
        await new Promise<void>((resolve) => {
          const tick = setInterval(() => {
            if (closing()) done();
          }, 25);
          const done = (): void => {
            clearInterval(tick);
            holdReleases.delete(done);
            resolve();
          };
          holdReleases.add(done);
        });
      }
      return { hub: TIP, keys: null, list: listRevision, asks: [] };
    } finally {
      port.holdsOpen -= 1;
    }
  },
  async pull(_device: PocketPhoneFields, query: URLSearchParams): Promise<unknown | null> {
    port.pulls.push(query.toString());
    onPull?.();
    return { tip: TIP, base: null, files: [{ path: 'state/project.json', text: '{}\n' }], next: null };
  },
  async propose(_device: PocketPhoneFields, body: Buffer): Promise<unknown | null> {
    port.proposes.push(body.toString('utf8'));
    onPropose?.();
    const parsed = JSON.parse(body.toString('utf8')) as { op: { op: string }; write: string };
    return { op: parsed.op.op, write: parsed.write, outcome: 'done', reason: null, holder: null, since: null, tip: TIP };
  },
  async answer(_device: PocketPhoneFields, body: Buffer): Promise<unknown | null> {
    port.answers.push(body.toString('utf8'));
    port.answersOpen += 1;
    port.answersOpenPeak = Math.max(port.answersOpenPeak, port.answersOpen);
    await new Promise((r) => setTimeout(r, 60));
    port.answersOpen -= 1;
    return {};
  },
  deviceRemoved: () => undefined
};
const peerHandle = createPeerHandler({
  shuttingDown: () => false,
  peerServed: (id: string) => peerPosted.has(id),
  verify: ((input: never) => {
    const v = verifier.verify(input);
    return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
  }) as never,
  device: (id: string) => deviceOf(id),
  stillPaired: (id: string) => deviceOf(id) !== null,
  peer: peerPort
} as never);

/** Every request main was handed, by route and by the device that signed it. */
const handed: { route: string; device: string }[] = [];
const handedOf = (route: string, device: string): number => handed.filter((h) => h.route === route && h.device === device).length;

/** The host's ONE dispatch on the route id (D11): a peer request to the peer handler, every other to the phone's. */
const dispatch = async (request: import('../../pocket/door/wire').DoorForwarded, door: never) => {
  const headers = 'headers' in request ? (request.headers as unknown as Record<string, string>) : {};
  handed.push({ route: request.route, device: String(headers['x-tortie-phone'] ?? '') });
  return wire.isDoorPeerRequest(request) ? peerHandle(request, door) : pocketHandle(request as never, door);
};

/** Funnel's place: a PROXY v2 TCP4 header from a fixed source, then the bytes both ways. Counts its lines. */
let forwarder: Server | null = null;
let forwarderPort = 0;
const lines = { open: 0, peak: 0, made: 0 };
/**
 * THE DOOR'S VIEW: the door's side of each forwarded connection, open until the
 * door closes it. share-at.mts's forwarder above keeps counting a connection
 * the door has closed until it reads the client's end, which it stops reading
 * once the door's side is gone (its pipe is undone), so `lines` can count a
 * connection no door holds; `doorSide` is what the door's own four per address
 * (`PER_SOURCE_MAX`) are spent on. `lines` is kept as share-at.mts counts it,
 * for K5.
 */
const doorSide = { open: 0, peak: 0 };
const forwarded = new Set<Socket>();
const spawn = inProcessDoor();
let doorHashBefore = '';
/** A scratch home the Orchestrator joins name their clone under (D18). */
const homeDir = join(userData, 'home');
/** The setups the joins began (D19's hand-in). */
const setupsBegun: string[] = [];

const HARNESS_ENV = (): NodeJS.ProcessEnv => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(forwarderPort)}` });

/** One Share of P1 through the shipping invites, as his press makes it; its link. */
function shareP1(flavor: 'sessions' | 'orchestrator'): string {
  const d = invites.draft(P1, 'p1', flavor);
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const next = pairing.fieldsWithInvite(fields(), d.invite);
  const drawn = pairing.describePocketDoor(next);
  const shared = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in shared)) throw new Error(`share refused: ${shared.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  return shared.link;
}

/**
 * PHASE 380 (D4): a Share of P1 AS 0.121.0 MADE IT, a Claude Code invite, which
 * no shipping draft makes any more: the draft's end minute and routes, a fresh
 * secret and its derived id, `agent: 'claude'`, then the press's own order
 * (the record over the lines drawn, then the store write, then the link).
 * Answers the lines drawn and the link.
 */
function plantClaudeShare(): { lines: readonly string[]; link: string } {
  const d = invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  invites.dropDraft();
  const secret = randomBytes(16);
  const invite = { ...d.invite, id: inviteIdOf(secret), agent: scopeMod.POCKET_DEVICE_AGENT };
  const before = fields();
  const next = pairing.fieldsWithInvite(before, invite);
  const drawn = pairing.describePocketDoor(next);
  const beforeShare = pairing.pocketRecordOnFile().record;
  if (beforeShare === null) throw new Error('no record on file');
  const record = pairing.confirmPocketDoor(next, { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn.lines, hashRead: drawn.hash });
  if (record === null) throw new Error('the share could not be recorded');
  const stored = { ...invite, secret: secret.toString('base64url'), beforeShare };
  ownerStore = { ...ownerStore, invites: [...(ownerStore.invites ?? []), stored] } as PocketStore;
  bind.updatePocketDoor({ pins: pinsOf() });
  return { lines: drawn.lines, link: joinLinkOf(stored, before, made.identity, doorPin!) };
}

/** Join through the shipping slot and this tree's sessions and client, with the harness dial. */
async function joinWith(link: string, flavor: 'orchestrator' | null) {
  resetJoinLinkSlotForTests();
  const arrival = pasteJoinLink(link.replace('&m=o', ''));
  expect(arrival.refusal).toBeNull();
  nextLinkFlavor = flavor;
  return sessions.joinShared(arrival.handle);
}

/** Start this Mac's service fresh, with the harness dial, the scratch home and a recording setup start. */
function startService(deps: Partial<import('../sessions').SharedProjectsDeps> = {}): void {
  sessions.resetSharedProjectsForTests();
  sessions.startSharedProjects({ env: HARNESS_ENV, label: () => 'Second Mac', home: () => homeDir, beginSetup: (id) => setupsBegun.push(id), ...deps });
}

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const sha256 = (text: string): string => createHash('sha256').update(text).digest('hex');

beforeAll(async () => {
  mkdirSync(homeDir, { recursive: true });
  const drawn0 = pairing.describePocketDoor(fields());
  const record = pairing.confirmPocketDoor(fields(), {
    acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT,
    linesRead: drawn0.lines,
    hashRead: drawn0.hash
  });
  if (record === null) throw new Error('the door could not be confirmed');
  doorHashBefore = drawn0.hash;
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
    spawn
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([
    Buffer.from('0d0a0d0a000d0a515549540a', 'hex'),
    Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])
  ]);
  forwarder = createServer((c) => {
    lines.open += 1;
    lines.made += 1;
    lines.peak = Math.max(lines.peak, lines.open);
    forwarded.add(c);
    c.on('close', () => {
      lines.open -= 1;
      forwarded.delete(c);
    });
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    doorSide.open += 1;
    doorSide.peak = Math.max(doorSide.peak, doorSide.open);
    d.on('close', () => {
      doorSide.open -= 1;
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  forwarderPort = (forwarder.address() as { port: number }).port;
}, 30_000);

afterAll(async () => {
  releaseHolds();
  sessions.resetSharedProjectsForTests();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor();
  rmSync(userData, { recursive: true, force: true });
});

/** The Orchestrator join K1 made, for the rows after it. */
let orchJoin = '';
let orchDevice = '';
/** The Sessions join K10 made, the control. */
let sessionsJoin = '';
let sessionsDevice = '';

describe('p379 — an Orchestrator join through the §2.3 world', () => {
  it('K5 a Sessions share is P3 byte for byte: the parent\'s recorded stable form, re-derived through this tree\'s client', async () => {
    // share-at.mts's sequence, line for line, against this file's door.
    const out: Record<string, unknown> = {};
    let shareClient: ShareClient | null = null;
    const placeholderWrite = (a: unknown) => {
      if (a === null || typeof a !== 'object') return a;
      const copy = { ...(a as Record<string, unknown>) };
      if (typeof copy['write'] === 'string') copy['write'] = `<write ${String((copy['write'] as string).length)} hex>`;
      return copy;
    };
    try {
      out['door hash before share'] = doorHashBefore;
      // PHASE 380 (D4): the invite as 0.121.0 made it, Claude Code's.
      const planted = plantClaudeShare();
      out['share lines (minute and folder masked)'] = planted.lines.map((l: string) => l.replace(/before [A-Z][a-z]{2} [0-9]{2}:[0-9]{2}/, 'before <Ddd HH:MM>'));
      const shared = { link: planted.link };
      bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
      const reading = parseJoinLink(shared.link);
      if (!reading.ok) throw new Error(`link: ${reading.reason}`);
      const link = reading.link;
      out['link fields'] = Object.keys(link).sort();
      out['link keys in order'] = [...new URL(shared.link.replace('tortie://join', 'http://join/')).searchParams.keys()];
      const env = HARNESS_ENV();
      const door = { host: link.host, port: link.port, fp: link.fp, dk: link.dk, dx: link.dx };
      const dial = clientMod.shareDialFor(door, env)!;
      const keys = clientMod.newShareKeys();
      const present = await clientMod.presentToDoor({ door, dial, ps: link.ps, label: 'Second Mac', keys, stopped: () => false });
      out['join'] = { state: present.state, cert: present.state === 'allowed' ? '<certificate>' : null };
      if (present.state !== 'allowed') throw new Error('join refused');
      const joined = ownerStore.phones.find((p) => p.scope !== undefined);
      const scope = joined?.scope as unknown as Record<string, unknown> | undefined;
      out['owner stored scope'] =
        scope === undefined
          ? null
          : { keys: Object.keys(scope).sort(), project: scope['project'], level: scope['level'], agent: scope['agent'], routes: scope['routes'], invite: `<${String((scope['invite'] as string).length)} hex>` };
      out['owner device label'] = joined?.['label'] ?? null;
      out['owner invites left'] = (ownerStore.invites ?? []).length;
      out['door hash after join moved'] = pairing.describePocketDoor(fields()).hash !== doorHashBefore;
      const client = new clientMod.ShareClient({ door, device: { ...keys, cert: present.cert }, from: 'mac' }, { env });
      shareClient = client;
      // PHASE 380 (D11): a held device's rows each carry their agent, last;
      // a Claude Code device's every one `claude`. Taken out for P3's form.
      const listedNow = await client.sessions();
      const rowAgents = (listedNow?.rows ?? []).map((r) => (r as { agent?: unknown }).agent);
      expect(rowAgents.length).toBeGreaterThan(0);
      expect(rowAgents.every((a) => a === 'claude')).toBe(true);
      expect((listedNow?.rows ?? []).every((r) => Object.keys(r).at(-1) === 'agent')).toBe(true);
      out['sessions'] =
        listedNow === null
          ? null
          : {
              ...listedNow,
              rows: listedNow.rows.map((r) => {
                const { agent: _agent, ...rest } = r as typeof r & { agent?: string };
                return rest;
              })
            };
      out['session s-claude-p1'] = await client.session('s-claude-p1');
      out['session s-shell-p1'] = await client.session('s-shell-p1');
      out['screen s-claude-p1'] = await client.screen('s-claude-p1', null);
      out['screen s-claude-p2'] = await client.screen('s-claude-p2', null);
      const atRead: Record<string, unknown> = {};
      atRead['keys'] = placeholderWrite(await client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null }));
      atRead['paste'] = placeholderWrite(await client.paste('s-claude-p1', { text: 'pasted', turn: SCREEN.turn, dialog: null }));
      atRead['say'] = placeholderWrite(await client.say('s-claude-p1', 'hello'));
      atRead['choose'] = placeholderWrite(await client.choose('s-claude-p1', { question: '0'.repeat(16), mark: '0'.repeat(12), marker: '1' }));
      out['writes at Read'] = atRead;
      out['writes reached at Read'] = [...writeLog];
      if (joined !== undefined) {
        ownerStore = { ...ownerStore, phones: ownerStore.phones.map((p) => (p.id === joined.id ? { ...p, scope: scopeMod.raisedScopeOf(p.scope!) } : p)) };
      }
      const atRw: Record<string, unknown> = {};
      atRw['sessions level'] = ((await client.sessions()) as { level?: unknown } | null)?.level ?? null;
      atRw['keys'] = placeholderWrite(await client.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null }));
      atRw['keys outside'] = placeholderWrite(await client.keys('s-shell-p1', { keys: [{ t: 'y' }], turn: SCREEN.turn, dialog: null }));
      atRw['paste'] = placeholderWrite(await client.paste('s-claude-p1', { text: 'pasted', turn: SCREEN.turn, dialog: null }));
      atRw['say'] = placeholderWrite(await client.say('s-claude-p1', 'hello'));
      out['writes at Read and write'] = atRw;
      out['writes reached after raise'] = writeLog.slice((out['writes reached at Read'] as string[]).length);
      out['counts'] = { linesPeak: client.counts().linesPeak, pollsPeak: client.counts().pollsPeak, forwarderPeak: lines.peak };
      const stats = spawn.doors[spawn.doors.length - 1]!.stats();
      out['door counters'] = { forwarded: stats.forwarded, refused: Object.fromEntries(Object.entries(stats.refused).filter(([, n]) => (n as number) > 0)) };
    } finally {
      shareClient?.close();
    }
    const stable = JSON.stringify(out).replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
    // No hold was ever asked of a Sessions client, and no peer route reached main.
    expect(handed.filter((h) => (POCKET_PEER_ROUTE_IDS as readonly string[]).includes(h.route))).toEqual([]);
    expect(port.holds).toEqual([]);
    expect(sha256(stable)).toBe(P3_STABLE_SHA256);
    // Take the K5 Mac out, as share-at.mts's world ends with its client gone,
    // and confirm the door again over what is left, as his press would.
    ownerStore = { ...ownerStore, phones: [], invites: [] } as PocketStore;
    writeLog.length = 0;
    const drawnAfter = pairing.describePocketDoor(fields());
    expect(
      pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawnAfter.lines, hashRead: drawnAfter.hash })
    ).not.toBeNull();
  }, 30_000);

  it('K10 a link with no `m` never asks a hold, even to an Orchestrator invite; an `m=o` link whose hold answers 404 stays a Sessions join', async () => {
    // (a) The owner shares as an ORCHESTRATOR (his door stores the four peer
    // routes for the device), but the link this Mac reads carries no `m`.
    startService();
    const end = await joinWith(shareP1('orchestrator'), null);
    expect(end.step).toBe('done');
    const stored = store.readSharedStore().store.joins[0]!;
    const device = ownerStore.phones.find((p) => p.signingKey === stored.device.signingKey);
    expect(device).toBeDefined();
    expect(scopeMod.isOrchestratorScope(device!.scope)).toBe(true);
    const joins = sessions.sharedJoins();
    expect(joins).toHaveLength(1);
    expect(joins[0]?.flavor).toBe('sessions');
    expect(joins[0]?.give).toBeNull();
    const id = joins[0]!.id.slice('share:'.length);
    expect(store.readSharedStore().store.joins[0]?.orchestrator).toBeUndefined();
    // It has a tab, as a Sessions join has, and no client a coordinator could hold through.
    expect(sessions.sharedProjects().map((p) => p.id)).toEqual([`share:${id}`]);
    expect(sessions.clientForJoin(id)).toBeNull();
    expect(sessions.orchestratorJoins()).toEqual([]);
    // Its list is read on Phase 378's timer, and not one hold reached main.
    await sleep(3_400);
    expect(handedOf('sessions', device!.id)).toBeGreaterThanOrEqual(2);
    expect(handedOf('hold', device!.id)).toBe(0);
    expect(port.holds.filter((h) => h.device === device!.id)).toEqual([]);
    expect(setupsBegun).toEqual([]);

    // (b) An `m=o` link whose door serves no hold (main's peer set holds none:
    // the handler answers 404, as a 0.119.0 door answers a route it lacks).
    peerPosted.clear();
    try {
      startService();
      const end2 = await joinWith(shareP1('orchestrator'), 'orchestrator');
      expect(end2.step).toBe('done');
      const joined = sessions.sharedJoins();
      expect(joined).toHaveLength(2);
      const fresh = joined.find((j) => j.id !== `share:${id}`)!;
      // The joining sheet reads this: its arrival said Orchestrator, its join says Sessions (D18's sentence).
      expect(fresh.flavor).toBe('sessions');
      expect(fresh.open).toBe(true);
      sessionsJoin = fresh.id.slice('share:'.length);
      const record = store.readSharedStore().store.joins.find((j) => j.id === sessionsJoin)!;
      expect(record.orchestrator).toBeUndefined();
      sessionsDevice = ownerStore.phones.find((p) => p.signingKey === record.device.signingKey)!.id;
      // The flavor check asked exactly ONE hold, answered 404, and asked no more.
      expect(handedOf('hold', sessionsDevice)).toBe(1);
      expect(port.holds.filter((h) => h.device === sessionsDevice)).toEqual([]);
      expect(sessions.clientForJoin(sessionsJoin)).toBeNull();
      expect(sessions.sharedProjects().map((p) => p.id)).toContain(`share:${sessionsJoin}`);
      expect(setupsBegun).toEqual([]);
      await sleep(500);
      expect(handedOf('hold', sessionsDevice)).toBe(1);
    } finally {
      for (const r of POCKET_PEER_ROUTE_IDS) peerPosted.add(r);
    }
  }, 40_000);

  it('K10c while its first hold is out the candidate has no tab; Stop then keeps it closed, a Sessions join; a hold that got no answer is asked again', async () => {
    // (a) Stop while the first hold is out.
    startService();
    resetJoinLinkSlotForTests();
    const arrival = pasteJoinLink(shareP1('orchestrator').replace('&m=o', ''));
    let reached: () => void = () => undefined;
    const atDoor = new Promise<void>((r) => {
      reached = r;
    });
    let release: () => void = () => undefined;
    const released = new Promise<void>((r) => {
      release = r;
    });
    onHold = async () => {
      reached();
      await released;
      return 'go';
    };
    const tabs: string[][] = [];
    try {
      nextLinkFlavor = 'orchestrator';
      const running = sessions.joinShared(arrival.handle);
      await atDoor;
      for (let i = 0; i < 5; i += 1) {
        tabs.push(sessions.sharedProjects().map((p) => p.id));
        await sleep(20);
      }
      sessions.stopJoinShared(arrival.handle);
      release();
      const end = await running;
      expect(end.step).toBe('stopped');
    } finally {
      onHold = null;
      release();
    }
    const stopped = sessions.sharedJoins().filter((j) => j.id !== `share:${sessionsJoin}`);
    const stoppedRecord = store.readSharedStore().store.joins.find((j) => `share:${j.id}` === stopped[stopped.length - 1]?.id)!;
    expect(stoppedRecord.open).toBe(false);
    expect(stoppedRecord.orchestrator).toBeUndefined();
    // Its tab never drew while its first hold was out, nor after the Stop.
    expect(tabs.every((ids) => !ids.includes(`share:${stoppedRecord.id}`))).toBe(true);
    expect(sessions.sharedProjects().map((p) => p.id)).not.toContain(`share:${stoppedRecord.id}`);
    expect(sessions.clientForJoin(stoppedRecord.id)).toBeNull();
    expect(setupsBegun).toEqual([]);

    // (b) The first hold's line is cut twice, then answered: no answer is a
    // fault and is asked again; it never reads as a door that serves no hold.
    startService();
    let cuts = 2;
    onHold = async () => (cuts-- > 0 ? 'cut' : 'go');
    const holdsBefore = port.holds.length;
    try {
      const end = await joinWith(shareP1('orchestrator'), 'orchestrator');
      expect(end.step).toBe('done');
    } finally {
      onHold = null;
    }
    expect(port.holds.length - holdsBefore).toBe(3);
    const retried = sessions.sharedJoins().find((j) => j.flavor === 'orchestrator');
    expect(retried).toBeDefined();
    expect(setupsBegun).toEqual([retried!.id.slice('share:'.length)]);
    // Leave it, so K1 starts from no Orchestrator join.
    sessions.leaveSharedProject(retried!.id);
    setupsBegun.length = 0;
  }, 40_000);

  it('K1 an Orchestrator join: its first hold served, the block written, no tab, its sessions carry `team`, the setup begun once', async () => {
    startService();
    const holdsBefore = port.holds.length;
    const end = await joinWith(shareP1('orchestrator'), 'orchestrator');
    expect(end.step).toBe('done');
    const joins = sessions.sharedJoins();
    const fresh = joins.find((j) => j.flavor === 'orchestrator');
    expect(fresh).toBeDefined();
    orchJoin = fresh!.id.slice('share:'.length);
    expect(fresh!.give).toBe('read');
    const record = store.readSharedStore().store.joins.find((j) => j.id === orchJoin)!;
    orchDevice = ownerStore.phones.find((p) => p.signingKey === record.device.signingKey)!.id;
    // D18: the clone is named under this Mac's home, the first free `<home>/<name>`.
    expect(record.orchestrator).toEqual({ clone: join(homeDir, 'p1'), give: 'read', setup: null, keysGen: 0 });
    expect(setupsBegun).toEqual([orchJoin]);
    // The flavor check asked ONE hold, with nothing held.
    expect(port.holds.length).toBe(holdsBefore + 1);
    expect(port.holds[holdsBefore]?.query).toBe('keys=0');
    expect(port.holds[holdsBefore]?.device).toBe(orchDevice);
    // No tab of its own: the Sessions joins' tabs only.
    expect(sessions.sharedProjects().map((p) => p.id)).not.toContain(`share:${orchJoin}`);
    // Its sessions, read once because the first hold said a list revision, carry THIS Mac's folder.
    const mine = sessions.sharedSessions().filter((s) => s.machine?.id === `share:${orchJoin}`);
    expect(mine.map((s) => s.id)).toEqual([`share:${orchJoin}:s-claude-p1`]);
    expect(mine[0]?.machine?.shared).toEqual({ level: 'read', team: join(homeDir, 'p1') });
    expect(mine[0]?.machine?.answering).toBe(true);
    // A Sessions join's sessions carry no team.
    const theirs = sessions.sharedSessions().filter((s) => s.machine?.id === `share:${sessionsJoin}`);
    expect(theirs.length).toBeGreaterThan(0);
    expect(theirs.every((s) => s.machine?.shared?.team === undefined)).toBe(true);
    // The coordinator's client is the join's, and its first hold is the check's answer, handed on with no request.
    const c = sessions.clientForJoin(orchJoin)!;
    expect(c).not.toBeNull();
    expect(sessions.clientForJoin(`share:${orchJoin}`)).toBe(c);
    expect(sessions.sharedTargetOf(`share:${orchJoin}:s-claude-p1`)?.client).toBe(c);
    const first = (await c.hold({ hub: null, keys: 0, list: null })) as { hub: string; list: string };
    expect(first).toEqual({ hub: TIP, keys: null, list: listRevision, asks: [] });
    expect(port.holds.length).toBe(holdsBefore + 1);
    // A second Orchestrator join of the same name finds `<home>/p1` taken and names `p1-2`.
    mkdirSync(join(homeDir, 'p1'), { recursive: true });
    expect(store.cloneFolderFor('p1', homeDir)).toBe(join(homeDir, 'p1-2'));
  }, 30_000);

  it('K2 the hold loop re-issues before serving: the next hold reaches the door before an answer is served, one hold at a time', async () => {
    const c = sessions.clientForJoin(orchJoin)!;
    holdMode = 'now';
    try {
      // At most one hold at a time: two calls while one is out are one request.
      const base = port.holds.length;
      const [a, b] = await Promise.all([c.hold({ hub: null, keys: 0, list: null }), c.hold({ hub: null, keys: 0, list: null })]);
      expect(a).toEqual(b);
      expect(port.holds.length).toBe(base + 1);
      // A loop of D32's shape, the coordinator's (`./orchestrator.ts`): the
      // next hold is asked FIRST, and the answer is served only once that hold
      // reached his door. A client that left the hold it answered in flight,
      // or held the next one back, would never reach the serve.
      let query = { hub: null as string | null, keys: 0, list: null as string | null };
      let pending = c.hold(query);
      port.holdsOpenPeak = port.holdsOpen;
      const served: number[] = [];
      for (let round = 0; round < 6; round += 1) {
        const answer = (await pending) as { hub: string; list: string } | null;
        expect(answer).not.toBeNull();
        const at = port.holds.length;
        query = { hub: answer!.hub, keys: 0, list: answer!.list };
        pending = c.hold(query); // THE FIRST ACT
        await vi.waitFor(() => expect(port.holds.length).toBe(at + 1), { timeout: 5_000 });
        served.push(port.holds.length); // the serve, after the next hold is at his door
      }
      await pending;
      expect(served).toHaveLength(6);
      expect(port.holdsOpenPeak).toBeLessThanOrEqual(1);
      expect(c.heldCounts().holding).toBe(false);
    } finally {
      holdMode = 'wait';
    }
  }, 30_000);

  it('K3 lines never above three, held screen polls one while held, a second pane read unheld once a second', async () => {
    const c = sessions.clientForJoin(orchJoin)!;
    OWNER_SESSIONS.push(S('s-claude-p1b', 'claude', P1));
    let looping = true;
    // The hold loop, as the coordinator runs it: re-issue first, serve after.
    const loop = (async () => {
      let query = { hub: null as string | null, keys: 0, list: null as string | null };
      let pending = c.hold(query);
      while (looping) {
        const answer = (await pending) as { hub: string; list: string } | null;
        if (!looping) break;
        if (answer !== null) query = { hub: answer.hub, keys: 0, list: answer.list };
        else await sleep(100);
        pending = c.hold(query);
      }
    })();
    try {
      await vi.waitFor(() => expect(port.holdsOpen).toBe(1), { timeout: 5_000 });
      // Start from a door that holds no line this Mac no longer counts.
      await vi.waitFor(() => expect(doorSide.open).toBeLessThanOrEqual(c.counts().lines), { timeout: 8_000 });
      doorSide.peak = doorSide.open;
      factHolds.peak = factHolds.now;
      const unheldBefore = c.heldCounts().unheldReads;
      let panes = true;
      const pane = async (id: string): Promise<number> => {
        let since: string | null = null;
        let asked = 0;
        while (panes) {
          const a = await c.screen(id, since);
          asked += 1;
          if (a !== null && !a.unchanged) since = a.revision;
          if (a === null) await sleep(50);
        }
        return asked;
      };
      const paneA = pane('s-claude-p1');
      await vi.waitFor(() => expect(factHolds.of.has('s-claude-p1')).toBe(true), { timeout: 5_000 });
      const paneB = pane('s-claude-p1b');
      await sleep(600);
      // A write (Read: the owner's door takes none) and a list read still find a line.
      const write = await c.keys('s-claude-p1', { keys: [{ t: 'x' }], turn: SCREEN.turn, dialog: null });
      expect(write.outcome).toBe('refused');
      expect(await c.sessions()).not.toBeNull();
      await sleep(3_000);
      panes = false;
      await Promise.all([paneA, paneB]);
      // D14: one held poll beside the hold, never two; three lines at most, as the door counts them.
      expect(factHolds.peak).toBe(1);
      expect(c.counts().pollsPeak).toBeLessThanOrEqual(1);
      expect(doorSide.peak).toBeLessThanOrEqual(3);
      expect(c.counts().linesPeak).toBeLessThanOrEqual(3);
      // The second pane, read unheld about once a second for its 3.6 s.
      const unheld = c.heldCounts().unheldReads - unheldBefore;
      expect(unheld).toBeGreaterThanOrEqual(3);
      expect(unheld).toBeLessThanOrEqual(6);
      expect(port.holdsOpenPeak).toBeLessThanOrEqual(1);
    } finally {
      looping = false;
      releaseHolds();
      await loop;
    }
  }, 40_000);

  it('K3b while held, the pane whose screen changed last is the held one; a quiet one yields', async () => {
    const c = sessions.clientForJoin(orchJoin)!;
    let looping = true;
    const loop = (async () => {
      let query = { hub: null as string | null, keys: 0, list: null as string | null };
      let pending = c.hold(query);
      while (looping) {
        const answer = (await pending) as { hub: string; list: string } | null;
        if (!looping) break;
        if (answer !== null) query = { hub: answer.hub, keys: 0, list: answer.list };
        else await sleep(100);
        pending = c.hold(query);
      }
    })();
    let panes = true;
    const pane = async (id: string): Promise<void> => {
      let since: string | null = null;
      while (panes) {
        const a = await c.screen(id, since);
        if (a !== null && !a.unchanged) since = a.revision;
        if (a === null) await sleep(50);
      }
    };
    try {
      await vi.waitFor(() => expect(port.holdsOpen).toBe(1), { timeout: 5_000 });
      const paneA = pane('s-claude-p1');
      await vi.waitFor(() => expect(factHolds.of.has('s-claude-p1')).toBe(true), { timeout: 5_000 });
      const paneB = pane('s-claude-p1b');
      // Past one whole held read of A's (2 s), neither screen moving: A
      // yielded nothing, because nothing changed; B is read unheld.
      await sleep(2_600);
      expect(factHolds.of.has('s-claude-p1')).toBe(true);
      expect(factHolds.of.has('s-claude-p1b')).toBe(false);
      // B's screen moves while A's stays still: once A's held read comes back
      // unchanged, A yields and B takes the one held poll.
      revisions.set('s-claude-p1b', '0000000003b1');
      await vi.waitFor(() => expect(factHolds.of.has('s-claude-p1b')).toBe(true), { timeout: 6_000, interval: 25 });
      expect(factHolds.of.has('s-claude-p1')).toBe(false);
      expect(factHolds.peak).toBeLessThanOrEqual(1);
      panes = false;
      await Promise.all([paneA, paneB]);
    } finally {
      panes = false;
      looping = false;
      releaseHolds();
      await loop;
    }
  }, 40_000);

  it('K4 an Orchestrator join\'s list is read only when its hold says the revision moved, never on a timer', async () => {
    const c = sessions.clientForJoin(orchJoin)!;
    const listsBefore = handedOf('sessions', orchDevice);
    const sessionsBefore = handedOf('sessions', sessionsDevice);
    await sleep(3_600);
    // The Sessions join's tab read its list on Phase 378's timer; the Orchestrator join read none.
    expect(handedOf('sessions', sessionsDevice) - sessionsBefore).toBeGreaterThanOrEqual(1);
    expect(handedOf('sessions', orchDevice)).toBe(listsBefore);
    // The coordinator's rule (`./orchestrator.ts`): refresh when the hold's list moved.
    let known = listRevision;
    const follow = async (): Promise<void> => {
      const answer = (await c.hold({ hub: TIP, keys: 0, list: null })) as { list: string } | null;
      if (answer !== null && answer.list !== known) {
        known = answer.list;
        await sessions.refreshJoinList(orchJoin);
      }
    };
    await follow();
    expect(handedOf('sessions', orchDevice)).toBe(listsBefore);
    listRevision = '0000000000a2';
    await follow();
    expect(handedOf('sessions', orchDevice)).toBe(listsBefore + 1);
    // Refreshes asked while one runs read once more after it, and no more.
    await Promise.all([sessions.refreshJoinList(orchJoin), sessions.refreshJoinList(orchJoin), sessions.refreshJoinList(orchJoin)]);
    expect(handedOf('sessions', orchDevice)).toBe(listsBefore + 3);
    await sleep(3_400);
    expect(handedOf('sessions', orchDevice)).toBe(listsBefore + 3);
    // A relaunch reads the Sessions join's list at once and the Orchestrator join's not at all.
    const relaunchSessions = handedOf('sessions', sessionsDevice);
    const relaunchOrch = handedOf('sessions', orchDevice);
    startService();
    sessions.sharedJoins();
    await sleep(1_000);
    expect(handedOf('sessions', sessionsDevice)).toBeGreaterThan(relaunchSessions);
    expect(handedOf('sessions', orchDevice)).toBe(relaunchOrch);
  }, 40_000);

  it('K6 propose is sent once and never retried; a read is asked once more; a body over the cap is never sent', async () => {
    const c = sessions.clientForJoin(orchJoin)!;
    const write = 'b'.repeat(32);
    const answered = (await c.propose({ op: 'take', key: '555', stage: 'build' }, write)) as Record<string, unknown> | null;
    expect(answered).toMatchObject({ op: 'take', write, outcome: 'done' });
    // Keys sorted at both levels, as the phone writes a body.
    expect(port.proposes[port.proposes.length - 1]).toBe(`{"op":{"key":"555","op":"take","stage":"build"},"write":"${write}"}`);
    // The line is cut inside the act, after his door took the op: the answer never comes back.
    const proposesBefore = port.proposes.length;
    onPropose = () => {
      for (const s of forwarded) s.destroy();
    };
    try {
      expect(await c.propose({ op: 'free', key: '555' }, 'c'.repeat(32))).toBeNull();
    } finally {
      onPropose = null;
    }
    await sleep(600);
    expect(port.proposes.length).toBe(proposesBefore + 1);
    // An op whose body passes the door's cap, and a write id that is not one,
    // send nothing: not one request reaches the door's own parser (the door
    // would cut an over-cap body there, so main's count alone proves nothing).
    const door = (): { parserRequests: number } => spawn.doors[spawn.doors.length - 1]!.stats();
    const parsedBefore = door().parserRequests;
    expect(await c.propose({ op: 'note', to: '0'.repeat(12), text: 'x'.repeat(5_000) }, 'd'.repeat(32))).toBeNull();
    expect(await c.propose({ op: 'free', key: '555' }, 'not-a-write-id')).toBeNull();
    expect(door().parserRequests).toBe(parsedBefore);
    // A pull is a read: a line cut inside it is asked once more and answers.
    const pullsBefore = port.pulls.length;
    let cut = true;
    onPull = () => {
      if (!cut) return;
      cut = false;
      for (const s of forwarded) s.destroy();
    };
    try {
      const page = (await c.pull({ since: null, after: null })) as { tip?: string } | null;
      expect(page?.tip).toBe(TIP);
    } finally {
      onPull = null;
    }
    expect(port.pulls.length).toBe(pullsBefore + 2);
    // The answer route: one POST at a time, its body as the door reads it, an over-cap body never sent.
    const answersBefore = port.answers.length;
    port.answersOpenPeak = 0;
    const [x, y] = await Promise.all([c.answer({ answers: [{ ask: 'a1' }] }), c.answer({ answers: [], list: { rows: [] } })]);
    expect([x, y]).toEqual([true, true]);
    // One POST in flight (D30): the second waited for the first's answer.
    expect(port.answersOpenPeak).toBe(1);
    expect(port.answers.slice(answersBefore)).toEqual(['{"answers":[{"ask":"a1"}]}', '{"answers":[],"list":{"rows":[]}}']);
    const parsedAnswers = door().parserRequests;
    expect(await c.answer({ answers: ['x'.repeat(1_048_577)] })).toBe(false);
    expect(door().parserRequests).toBe(parsedAnswers);
    expect(port.answers.length).toBe(answersBefore + 2);
  }, 30_000);

  it('K9 sharedTargetOf answers the way back\'s client for a way-back id, and this Mac\'s joins first', async () => {
    const wayId = 'share:0123456789abcdef:w1';
    const fake = { sessions: async () => null, screen: async () => null } as unknown as import('../client').ShareClientLike;
    const waySession = { ...S(wayId, 'claude', 'p1 on mac'), machine: { id: 'share:0123456789abcdef', shared: { level: 'read', team: P1 } } } as unknown as Session;
    let told: (() => void) | null = null;
    let broadcasts = 0;
    // Since K4's relaunch this join's list waits for its hold: read it once, as a hold would ask.
    await sessions.refreshJoinList(orchJoin);
    const off = sessions.onSharedSessionsChanged(() => {
      broadcasts += 1;
    });
    try {
      sessions.setWaybackSessions({
        sessions: () => [waySession],
        targetOf: (id) => (id === wayId ? { client: fake, ownerId: 'w1' } : null),
        onChanged: (cb) => {
          told = cb;
          return () => {
            told = null;
          };
        }
      });
      expect(sessions.sharedTargetOf(wayId)).toEqual({ client: fake, ownerId: 'w1' });
      expect(sessions.sharedSessions().map((s) => s.id)).toContain(wayId);
      // This Mac's own joins answer first, with their own client.
      expect(sessions.sharedTargetOf(`share:${orchJoin}:s-claude-p1`)?.client).toBe(sessions.clientForJoin(orchJoin));
      expect(sessions.sharedTargetOf('share:ffffffffffffffff:w9')).toBeNull();
      // Its list moving makes the core broadcast.
      const before = broadcasts;
      told!();
      expect(broadcasts).toBe(before + 1);
      // A way back that throws lists nothing and answers no target; this Mac's joins still list.
      sessions.setWaybackSessions({
        sessions: () => {
          throw new Error('boom');
        },
        targetOf: () => {
          throw new Error('boom');
        }
      });
      expect(told).toBeNull();
      expect(sessions.sharedTargetOf(wayId)).toBeNull();
      expect(sessions.sharedSessions().map((s) => s.id)).toContain(`share:${orchJoin}:s-claude-p1`);
      sessions.setWaybackSessions(null);
      expect(sessions.sharedSessions().map((s) => s.id)).not.toContain(wayId);
    } finally {
      off();
      sessions.setWaybackSessions(null);
    }
  }, 30_000);

  it('K1b the block is changed only through its one writer, held to the reader; Leave tells what else must forget', async () => {
    const left: string[] = [];
    const off = sessions.onSharedJoinLeft((id) => left.push(id));
    try {
      expect(sessions.updateOrchestratorJoin(orchJoin, (o) => ({ ...o, give: 'read-write', keysGen: 2, setup: { rows: [] } }))).toBe(true);
      expect(sessions.orchestratorJoinOf(orchJoin)?.orchestrator).toEqual({ clone: join(homeDir, 'p1'), give: 'read-write', setup: { rows: [] }, keysGen: 2 });
      expect(sessions.sharedJoins().find((j) => j.id === `share:${orchJoin}`)?.give).toBe('read-write');
      // A change the reader would not read back whole is never written.
      expect(sessions.updateOrchestratorJoin(orchJoin, (o) => ({ ...o, give: 'admin' as never }))).toBe(false);
      expect(sessions.updateOrchestratorJoin(orchJoin, (o) => ({ ...o, clone: 'relative/path' }))).toBe(false);
      expect(sessions.updateOrchestratorJoin(sessionsJoin, (o) => o)).toBe(false);
      expect(store.readSharedStore().store.joins.find((j) => j.id === orchJoin)?.orchestrator?.give).toBe('read-write');
      // A write another module made through the store's own writer since this
      // module last read the file is kept by this module's next write.
      const onDisk = store.readSharedStore().store;
      expect(
        store.writeSharedStore({ joins: onDisk.joins.map((j) => (j.id === orchJoin ? { ...j, orchestrator: { ...j.orchestrator!, setup: { step: 'code' } } } : j)) })
      ).toBe(true);
      sessions.openSharedProject(`share:${sessionsJoin}`);
      expect(sessions.closeSharedProject(`share:${sessionsJoin}`)).toBe(true);
      expect(store.readSharedStore().store.joins.find((j) => j.id === orchJoin)?.orchestrator?.setup).toEqual({ step: 'code' });
      // An Orchestrator join has no tab to close or open.
      expect(sessions.closeSharedProject(`share:${orchJoin}`)).toBe(false);
      sessions.leaveSharedProject(`share:${orchJoin}`);
      expect(left).toEqual([orchJoin]);
      expect(sessions.clientForJoin(orchJoin)).toBeNull();
      expect(sessions.sharedSessions().some((s) => s.machine?.id === `share:${orchJoin}`)).toBe(false);
    } finally {
      off();
    }
  }, 30_000);
});

// ---------------------------------------------------------------------------
// The record and the hold's health, with no door
// ---------------------------------------------------------------------------

/** Each value base64url in its one spelling, as the store reads a key: made from bytes, never typed. */
const b64 = (size: number, fill: number): string => Buffer.alloc(size, fill).toString('base64url');
const DEVICE = {
  signingKey: b64(44, 1),
  exchangeKey: b64(44, 2),
  clientKey: b64(91, 3),
  signPrivate: b64(48, 4),
  exchangePrivate: b64(48, 5),
  clientPrivate: b64(138, 6),
  cert: b64(300, 7)
};
const ROW = {
  id: '0123456789abcdef',
  host: 'mac.tail00000.ts.net',
  port: 10000,
  fp: b64(32, 8),
  dk: b64(44, 9),
  dx: b64(44, 10),
  from: 'mac',
  name: 'p1',
  folder: 'p1 on mac',
  label: 'Second Mac',
  open: true,
  joinedAt: 1_800_000_000_000,
  device: DEVICE
};
const BLOCK = { clone: '/Users/someone/p1', give: 'read', setup: null, keysGen: 0 };

/**
 * K8's parent: 0.119.0's own tree (`3e87955d`), named by `P379_PARENT_CHECKOUT`, else the
 * phase's parent worktree when it is here. Neither is on the gates lane, so K8r holds its answer.
 */
const K8_PARENT = process.env['P379_PARENT_CHECKOUT'] ?? '/private/var/tmp/tortie-wt/wt-p379-parent';
const K8_PARENT_STORE = join(K8_PARENT, 'src/main/sharing/store.ts');
const k8ParentHere = existsSync(K8_PARENT_STORE);

/** JSON with every object's keys sorted and an undefined value left out, as `toEqual` reads a record. */
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record).filter((k) => record[k] !== undefined).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonical(record[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}
const k8Hash = (value: unknown): string => createHash('sha256').update(canonical(value)).digest('hex');

/**
 * Recorded from 0.119.0's own `sharedJoinOf` (`3e87955d`, its `src` exported from git into
 * scratch and named by `P379_PARENT_CHECKOUT`) by K8's live half, 2026-12-04: the keys and
 * the sha256 of its answer for `{ ...ROW, orchestrator: BLOCK }`. Held here so K8 still says
 * what 0.119.0 reads once no parent tree is on the machine.
 */
const PARENT_K8_ANSWER = {
  keys: ['device', 'dk', 'dx', 'folder', 'fp', 'from', 'host', 'id', 'joinedAt', 'label', 'name', 'open', 'port'] as readonly string[],
  sha256: '35aa0bfeb093a128107c51225c87f6cc1a56ae6528990996db7c6a7085b6be52'
} as const;

describe('p379 — the join record', () => {
  it('K7 the orchestrator block is read field by field; a bad one is dropped whole and the row kept as a Sessions join', () => {
    expect(store.sharedJoinOf({ ...ROW, orchestrator: BLOCK })?.orchestrator).toEqual(BLOCK);
    expect(store.sharedJoinOf({ ...ROW, orchestrator: { ...BLOCK, give: 'read-write', keysGen: 3, setup: { rows: [1] } } })?.orchestrator).toEqual({
      ...BLOCK,
      give: 'read-write',
      keysGen: 3,
      setup: { rows: [1] }
    });
    // A Sessions row has no block, and reads as it always did.
    const sessionsRow = store.sharedJoinOf(ROW);
    expect(sessionsRow).not.toBeNull();
    expect('orchestrator' in sessionsRow!).toBe(false);
    const bad: unknown[] = [
      { ...BLOCK, clone: 'relative/p1' },
      { ...BLOCK, clone: '/Users/someone/../p1' },
      { ...BLOCK, clone: '/Users/someone/p1/' },
      { ...BLOCK, clone: '/Users//someone/p1' },
      { ...BLOCK, clone: '/Users/some\u0007one/p1' },
      { ...BLOCK, clone: `/${'x'.repeat(1_024)}` },
      { ...BLOCK, clone: '/' },
      { ...BLOCK, give: 'admin' },
      { ...BLOCK, give: undefined },
      { ...BLOCK, keysGen: -1 },
      { ...BLOCK, keysGen: 1.5 },
      { ...BLOCK, keysGen: '1' },
      { ...BLOCK, setup: [1, 2] },
      { ...BLOCK, setup: 'rows' },
      { ...BLOCK, setup: { big: 'x'.repeat(store.SHARED_SETUP_MAX_BYTES) } },
      { clone: BLOCK.clone, give: BLOCK.give, keysGen: 0 },
      'orchestrator',
      [BLOCK],
      null
    ];
    for (const block of bad) {
      const read = store.sharedJoinOf({ ...ROW, orchestrator: block });
      expect(read).not.toBeNull();
      expect(read!.orchestrator).toBeUndefined();
      expect(read!.id).toBe(ROW.id);
    }
    // Through the sealed file: the row is kept, the block dropped, one warning word and a count, no value.
    const before = logCalls.length;
    expect(store.writeSharedStore({ joins: [{ ...ROW, orchestrator: { ...BLOCK, give: 'admin' } }, { ...ROW, id: 'fedcba9876543210', orchestrator: BLOCK }] as never })).toBe(true);
    const read = store.readSharedStore();
    expect(read.store.joins.map((j) => [j.id, j.orchestrator === undefined])).toEqual([
      [ROW.id, true],
      ['fedcba9876543210', false]
    ]);
    const added = logCalls.slice(before);
    expect(added).toHaveLength(1);
    expect(added[0]?.level).toBe('warn');
    expect(JSON.stringify(added)).not.toContain(BLOCK.clone);
    expect(JSON.stringify(added)).not.toContain(DEVICE.signPrivate);
  });

  it.skipIf(!k8ParentHere)('K8 0.119.0\'s own `sharedJoinOf` (the parent\'s file) reads an Orchestrator record as a Sessions join', async () => {
    // Its `electron` meets vitest.config.ts's alias, so the mock above serves it too;
    // its log module is the parent's own file, so it is quieted here.
    vi.doMock(join(K8_PARENT, 'src/main/log/index.ts'), () => ({
      getLog: () => ({ error: () => undefined, warn: () => undefined, info: () => undefined, debug: () => undefined })
    }));
    const parent = (await import(/* @vite-ignore */ K8_PARENT_STORE)) as typeof import('../store');
    const head = store.sharedJoinOf({ ...ROW, orchestrator: BLOCK })!;
    expect(head.orchestrator).toEqual(BLOCK);
    // The parent builds its record from the fields it names: the block is not one of them.
    const read = parent.sharedJoinOf(JSON.parse(JSON.stringify(head)));
    expect(read).not.toBeNull();
    expect('orchestrator' in read!).toBe(false);
    const { orchestrator: _block, ...sessionsShape } = head;
    expect(read).toEqual(sessionsShape);
    // What K8r holds is what this parent answered.
    expect(Object.keys(read!).sort()).toEqual([...PARENT_K8_ANSWER.keys]);
    expect(k8Hash(read)).toBe(PARENT_K8_ANSWER.sha256);
  });

  it('K8r 0.119.0\'s answer as recorded is this build\'s join with the block taken out (re-record with `P379_PARENT_CHECKOUT` naming 0.119.0\'s tree)', () => {
    const head = store.sharedJoinOf({ ...ROW, orchestrator: BLOCK })!;
    const { orchestrator, ...sessionsShape } = head;
    expect(orchestrator).toEqual(BLOCK);
    expect(Object.keys(sessionsShape).sort()).toEqual([...PARENT_K8_ANSWER.keys]);
    expect(k8Hash(sessionsShape)).toBe(PARENT_K8_ANSWER.sha256);
  });

  it('K8b the clone folder is D18\'s: `<home>/<name>`, else the first free `-<n>`, a link taken, a name the clone engine refuses never one', () => {
    const home = mkdtempSync(join(tmpdir(), 'p379-home-'));
    try {
      expect(store.cloneFolderFor('p1', home)).toBe(join(home, 'p1'));
      mkdirSync(join(home, 'p1'));
      writeFileSync(join(home, 'p1-2'), 'x');
      symlinkSync(join(home, 'nowhere'), join(home, 'p1-3'));
      expect(store.cloneFolderFor('p1', home)).toBe(join(home, 'p1-4'));
      expect(store.cloneFolderFor('..', home)).toBeNull();
      expect(store.cloneFolderFor('a/b', home)).toBeNull();
      expect(store.cloneFolderFor('', home)).toBeNull();
      expect(store.cloneFolderFor('p1', 'relative')).toBeNull();
      expect(store.cloneFolderFor('p1', home, () => true)).toBeNull();
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  });

  it('K3c a hold that failed twice in a row, or none answered for 30 s, reads as not answering; one answer and it answers again', async () => {
    // A client whose door is never dialled (`nodial`): every hold fails at once.
    const doorDx = clientMod.newShareKeys().exchangeKey;
    const c = new clientMod.ShareClient(
      { door: { host: ROW.host, port: ROW.port, fp: ROW.fp, dk: ROW.dk, dx: doorDx }, device: client378Keys(), from: 'mac' },
      { env: { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: '10.0.0.1:1' } }
    );
    const told: (boolean | null)[] = [];
    c.onHoldState(() => told.push(c.holdAnswering()));
    try {
      expect(c.holdAnswering()).toBeNull();
      expect(await c.hold({ hub: null, keys: 0, list: null })).toBeNull();
      expect(c.holdAnswering()).toBe(true);
      expect(await c.hold({ hub: null, keys: 0, list: null })).toBeNull();
      expect(c.holdAnswering()).toBe(false);
      expect(told).toEqual([true, false]);
      // A hold query no member makes is never sent.
      expect(clientMod.holdTargetOf({ hub: 'nothex', keys: 0, list: null })).toBeNull();
      expect(clientMod.holdTargetOf({ hub: null, keys: -1, list: null })).toBeNull();
      expect(clientMod.holdTargetOf({ hub: null, keys: 0, list: 'abc' })).toBeNull();
      expect(clientMod.holdTargetOf({ hub: TIP, keys: 3, list: '0000000000a1' })).toBe(`/v1/hold?hub=${TIP}&keys=3&list=0000000000a1`);
      expect(clientMod.pullTargetOf({ since: null, after: null })).toBe('/v1/pull');
      expect(clientMod.pullTargetOf({ since: TIP, after: 'state/claims/555.json' })).toBe(`/v1/pull?since=${TIP}&after=state%2Fclaims%2F555.json`);
      expect(clientMod.pullTargetOf({ since: 'HEAD', after: null })).toBeNull();
      // Thirty seconds with no answer, on its own timer, counted from the
      // LAST hold that answered: one answered at 20 s is told silent at 50 s,
      // not at 30 s after the first ask.
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
      try {
        const fresh = new clientMod.ShareClient(
          { door: { host: ROW.host, port: ROW.port, fp: ROW.fp, dk: ROW.dk, dx: doorDx }, device: client378Keys(), from: 'mac' },
          { env: { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: '10.0.0.1:1' } }
        );
        // Its door answers every hold: the one exchange is stood in for, as the core's methods are borrowed elsewhere.
        (fresh as unknown as { read: () => Promise<unknown> }).read = async () => ({ ok: true, reply: { status: 200, body: Buffer.from('{"hub":null}') } });
        const heard: (boolean | null)[] = [];
        fresh.onHoldState(() => heard.push(fresh.holdAnswering()));
        expect(await fresh.hold({ hub: null, keys: 0, list: null })).toEqual({ hub: null });
        vi.advanceTimersByTime(20_000);
        await fresh.hold({ hub: null, keys: 0, list: null });
        vi.advanceTimersByTime(15_000);
        expect(heard).toEqual([true]);
        vi.advanceTimersByTime(clientMod.SHARE_HOLD_QUIET_MS - 15_000 + 5);
        expect(fresh.holdAnswering()).toBe(false);
        expect(heard).toEqual([true, false]);
        // One answer and it answers again.
        await fresh.hold({ hub: null, keys: 0, list: null });
        expect(heard).toEqual([true, false, true]);
        fresh.close();
      } finally {
        vi.useRealTimers();
      }
    } finally {
      c.close();
    }
  });

  it('K4b an Orchestrator join whose list read did not answer asks again later and later, then waits for its hold', async () => {
    let held: import('../store').SharedStore = {
      joins: [{ ...ROW, orchestrator: BLOCK }, { ...ROW, id: 'fedcba9876543210', from: 'macb', folder: 'p1 on macb' }] as never
    };
    const asked: string[] = [];
    let answerOrch = false;
    const answer = { rows: [], groups: [{ label: 'p1' }], level: 'read' };
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
    try {
      sessions.resetSharedProjectsForTests();
      sessions.startSharedProjects({
        readStore: () => ({ store: held, sealKnown: true }),
        writeStore: (next) => {
          held = next;
          return true;
        },
        clientOf: (j) => {
          const which = j.from === 'mac' ? 'orch' : 'sessions';
          return {
            sessions: async () => {
              asked.push(which);
              return which === 'orch' && !answerOrch ? null : answer;
            },
            close: () => undefined
          } as unknown as ShareClient;
        }
      });
      // The Sessions join (open) is read at once and every 3 s; the Orchestrator join not at all.
      sessions.sharedJoins();
      await vi.advanceTimersByTimeAsync(10_000);
      expect(asked.filter((w) => w === 'orch')).toEqual([]);
      expect(asked.filter((w) => w === 'sessions').length).toBeGreaterThanOrEqual(3);
      // A refresh that does not answer asks again after 6 s, then 12 s; one that answers stops.
      void sessions.refreshJoinList(ROW.id);
      await vi.advanceTimersByTimeAsync(10);
      expect(asked.filter((w) => w === 'orch')).toHaveLength(1);
      await vi.advanceTimersByTimeAsync(6_000);
      expect(asked.filter((w) => w === 'orch')).toHaveLength(2);
      answerOrch = true;
      await vi.advanceTimersByTimeAsync(12_000);
      expect(asked.filter((w) => w === 'orch')).toHaveLength(3);
      await vi.advanceTimersByTimeAsync(120_000);
      expect(asked.filter((w) => w === 'orch')).toHaveLength(3);
    } finally {
      sessions.resetSharedProjectsForTests();
      vi.useRealTimers();
    }
  });
});

/** A key set whose private keys parse: the client signs nothing in K3c (it never dials), but it is built from them. */
function client378Keys(): import('../store').SharedDeviceKeys {
  const keys = clientMod.newShareKeys();
  return { ...keys, cert: 'MIIB' };
}
