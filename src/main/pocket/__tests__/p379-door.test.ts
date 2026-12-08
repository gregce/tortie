/**
 * The door's peer table (Phase 379, build/p379/SPEC.md D10 to D13; §9.1 rows R1
 * to R12): four routes a Mac that joined as an orchestrator speaks to this door
 * with, in a table of their own; the scope that names them, kept by a raise and
 * a lowering; the Orchestrator invite and its lines; and the handler that
 * answers them, `../peer-server.ts`.
 *
 *   R1   POCKET_PEER_ROUTES holds exactly the four, and no peer id is a phone
 *        route: not in POCKET_ROUTE_IDS, the table, the ledger, the legacy or
 *        an allowed set, `pocketRouteIds()` or the door's lines.
 *   R2   A phone's `servedForDevice` is the door's set itself, and it reaches
 *        no peer route; an Orchestrator scope is served exactly what its
 *        Sessions twin is.
 *   R3   An Orchestrator scope's peer routes are the four; a Sessions scope's
 *        none; `scopeRoutesFor` composes both flavors.
 *   R4   A raise and a lowering KEEP the stored peer routes, and Phase 378's
 *        lowering is still a subtraction.
 *   R5   An Orchestrator invite's routes, its share line, its link and the
 *        joined device's lines; a Sessions invite, line, link and device read
 *        and hash byte for byte as before (377's `ad177978…`).
 *   R6   `createPeerHandler` refuses a phone, a Sessions device, a device of
 *        another folder, an unpaired id, a stale and a replayed signature, each
 *        404 with its word logged once; a route main has not posted spends no
 *        nonce.
 *   R7   Refusal 7 after the port answers: a Remove, a narrowed peer set or a
 *        lowered scope mid-hold answers nothing; a peer POST's answer is acted.
 *   R8   The door process forwards a peer route only while main's posted set,
 *        through `../bind.ts`, names it.
 *   R9   A `propose` over 4,096 bytes and an `answer` over 1 MiB are never
 *        forwarded, through main's own start of the door.
 *   R10  A forwarded peer POST is never answered 404: a late one is CUT.
 *   R11  The hold answered at 12 s with nothing and at once on closing; a port
 *        that never answers is answered for inside the door's bound.
 *   R12  0.119.0's reader (the parent's own `pocketDeviceScopeOf`, served set
 *        and hash, imported from `wt-p379-parent` by absolute path) reads an
 *        Orchestrator scope whole and hashes it equal.
 *
 * THE MOCKS ARE `./p378-invite.test.ts`'s: `electron` with a reversible seal,
 * and `../../log` as a recorder, so a refusal's word can be counted.
 *
 * THE ORCHESTRATOR MAC IS WRITTEN OUT BY HAND: its keys made here, every
 * request signed here through the shipping signer over the shipping binding,
 * so the handler meets the one verifier the door uses, never a stand-in.
 */

import { createCipheriv, createHash, generateKeyPairSync, hkdfSync, randomBytes, sign as signWith, type KeyObject } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { connect as netConnect, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Duplex } from 'node:stream';
import { connect as tlsConnect, type TLSSocket } from 'node:tls';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketDeviceScope } from '../device-scope';
import type { PocketExecutionFields, PocketIdentity, PocketPhoneFields, PocketSealedPresentation, PocketStore } from '../pairing';
import type { PocketInviteFields, PocketInvites as PocketInvitesClass } from '../invites';
import type { DoorAdmission, DoorAnswer } from '../bind';
import type { PocketPeerRouteId } from '../door/table';
import type { DoorForwarded, DoorPeerRequest } from '../door/wire';
import type { PocketPeerPort } from '../peer-server';

let userData = '';
const MARKER = '--tortie-p379-door-test--';
/** Every log call, by level, with its arguments. */
const logCalls: { level: string; args: unknown[] }[] = [];

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true },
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

const pairing = await import('../pairing');
const {
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  PocketRequestVerifier,
  canonicalPocketText,
  confirmPocketDoor,
  describePocketDoor,
  devicesWithScope,
  fieldsWithInvite,
  inviteFieldsOf,
  isPocketFulfilment,
  isPocketSubtraction,
  joinedDeviceOf,
  newIdentity,
  pairFingerprint,
  pairingBinding,
  phoneIdOf,
  pocketExecutionHash,
  shareLineOf,
  signAsPhone,
  writePocketStore
} = pairing;
const invitesMod = await import('../invites');
const { PocketInvites, isOrchestratorInvite } = invitesMod;
const scopeMod = await import('../device-scope');
const {
  POCKET_ORCHESTRATOR_ROUTES,
  holdsOrchestratorRoutes,
  isOrchestratorScope,
  loweredScopeOf,
  peerRoutesForDevice,
  pocketDeviceScopeOf,
  raisedScopeOf,
  scopeRoutesFor,
  servedForDevice
} = scopeMod;
const { createPeerHandler, PEER_HOLD_GRACE_MS } = await import('../peer-server');
const { POCKET_PEER_ROUTES, POCKET_PEER_ROUTE_IDS, POCKET_ROUTES, matchPocketPeerRoute, matchPocketRoute } = await import(
  '../door/table'
);
const { ANSWER_TIMEOUT_MS, PEER_HOLD_MS, PEER_PULL_PAGE_BYTES, PEER_HOLD_ASKS_MAX_BYTES, POCKET_PEER_BODY_CAPS } = await import(
  '../door/limits'
);
const { DOOR_ANSWER_MAX_BYTES, isDoorPeerRequest } = await import('../door/wire');
const { POCKET_ROUTE_LEDGER } = await import('../route-ledger');
const { allowedRoutesOf } = await import('../allowed-routes');
const { pocketRouteIds } = await import('../routes');
const bind = await import('../bind');
const { inProcessDoor } = await import('../door/in-process');
const tlsMod = await import('../tls');
const { LEGACY_ALLOWED_ROUTES, POCKET_ROUTE_IDS } = await import('@shared/ipc/pocket');

const fixture = JSON.parse(readFileSync(join(__dirname, '../../../../build/p377/fixtures/parent-hash.json'), 'utf8')) as {
  fields: PocketExecutionFields;
  text: string;
  lines: string[];
};

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p379-door-'));
  logCalls.length = 0;
});

afterEach(() => {
  vi.useRealTimers();
  rmSync(userData, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// The world the rows share, spelled by hand
// ---------------------------------------------------------------------------

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const NAME = 'mac.tail00000.ts.net';
/** A fixed clock: 2027-01-14 16:02:15 in New York, a Thursday. */
const NOW = Date.UTC(2027, 0, 14, 21, 2, 15);
const PEERS: PocketPeerRouteId[] = ['hold', 'pull', 'propose', 'answer'];
const READ_SORTED = ['blocked', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
const WRITE_SORTED = ['blocked', 'choose', 'keys', 'paste', 'say', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
/** The Read list and the four, sorted: an Orchestrator invite's routes (D12, D13). */
const ORCH_READ = ['answer', 'blocked', 'hold', 'propose', 'pull', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
/** The Read and write list and the four, sorted: 14, inside the 16 (D12). */
const ORCH_WRITE = [
  'answer',
  'blocked',
  'choose',
  'hold',
  'keys',
  'paste',
  'propose',
  'pull',
  'say',
  'screen',
  'scrollback',
  'session',
  'sessions',
  'turns'
];
const INVITE = 'b'.repeat(32);
const PIN = createHash('sha256').update('p379-a-door-key').digest('base64url');

const BASE: PocketExecutionFields = {
  funnelProgram: '/Applications/Tailscale.app/Contents/MacOS/Tailscale',
  tailnet: 'example.github',
  publicName: NAME,
  publicPort: 10000,
  bindAtLaunch: true,
  routes: POCKET_ROUTE_IDS,
  phones: [],
  pushAlerts: false
};

/** A scope as a press writes one, spelled by the test from D2 and D12. */
function scopeOf(level: 'read' | 'read-write', routes: readonly string[], over: Partial<PocketDeviceScope> = {}): PocketDeviceScope {
  return {
    project: P1,
    level,
    agent: 'claude',
    routes: [...routes] as PocketDeviceScope['routes'],
    invite: INVITE,
    ...over
  };
}

function b64u(buf: Buffer): string {
  return buf.toString('base64url');
}

interface FakeMac {
  label: string;
  sign: KeyObject;
  signPublic: string;
  exchangePublic: string;
  clientPublic: string;
}

function makeMac(label = 'Studio'): FakeMac {
  const ed = generateKeyPairSync('ed25519');
  const x = generateKeyPairSync('x25519');
  const ck = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  return {
    label,
    sign: ed.privateKey,
    signPublic: b64u(ed.publicKey.export({ format: 'der', type: 'spki' })),
    exchangePublic: b64u(x.publicKey.export({ format: 'der', type: 'spki' })),
    clientPublic: b64u(ck.publicKey.export({ format: 'der', type: 'spki' }))
  };
}

/** A stored row for this Mac, a phone or held to `scope`. */
function rowOf(mac: FakeMac, scope?: PocketDeviceScope): PocketPhoneFields {
  return {
    id: phoneIdOf(mac.signPublic),
    label: mac.label,
    signingKey: mac.signPublic,
    exchangeKey: mac.exchangePublic,
    clientKey: mac.clientPublic,
    pushToken: '',
    pushEnvironment: '',
    ...(scope === undefined ? {} : { scope })
  };
}

const sha256hex = (body: Buffer): string => createHash('sha256').update(body).digest('hex');

// ---------------------------------------------------------------------------
// R1 — a table of its own, and no peer id is a phone route
// ---------------------------------------------------------------------------

describe('R1', () => {
  it('R1: POCKET_PEER_ROUTES holds exactly the four, frozen, and no peer id is a phone route anywhere', () => {
    // PHASE 382 (build/p382/SPEC.md D1) moved this pin on purpose: the five
    // files routes follow the four, which do not move; POCKET_PEER_ROUTE_IDS
    // stays the Orchestrator's four.
    expect(POCKET_PEER_ROUTES).toEqual([
      { id: 'hold', method: 'GET', path: '/v1/hold' },
      { id: 'pull', method: 'GET', path: '/v1/pull' },
      { id: 'propose', method: 'POST', path: '/v1/propose' },
      { id: 'answer', method: 'POST', path: '/v1/answer' },
      { id: 'tree', method: 'GET', path: '/v1/tree' },
      { id: 'file', method: 'GET', path: '/v1/file' },
      { id: 'changes', method: 'GET', path: '/v1/changes' },
      { id: 'log', method: 'GET', path: '/v1/log' },
      { id: 'commit', method: 'GET', path: '/v1/commit' }
    ]);
    expect(Object.isFrozen(POCKET_PEER_ROUTES)).toBe(true);
    expect([...POCKET_PEER_ROUTE_IDS]).toEqual(PEERS);
    // The scope's word for them is the same four, sorted, and frozen.
    expect([...POCKET_ORCHESTRATOR_ROUTES]).toEqual([...PEERS].sort());
    expect(Object.isFrozen(POCKET_ORCHESTRATOR_ROUTES)).toBe(true);
    const ledger = POCKET_ROUTE_LEDGER.map((r) => r.id);
    const table = POCKET_ROUTES.map((r) => r.id as string);
    for (const id of PEERS) {
      expect(POCKET_ROUTE_IDS as readonly string[]).not.toContain(id);
      expect(table).not.toContain(id);
      expect(ledger).not.toContain(id);
      expect(pocketRouteIds() as readonly string[]).not.toContain(id);
      expect(LEGACY_ALLOWED_ROUTES as readonly string[]).not.toContain(id);
      // An allowed set naming one is not whole: dropped, never partly kept.
      expect(allowedRoutesOf([...LEGACY_ALLOWED_ROUTES, id])).toBeNull();
    }
    // The two tables' paths are disjoint, and neither matcher answers the other's.
    for (const row of POCKET_PEER_ROUTES) {
      expect(matchPocketRoute(row.method, row.path)).toBeNull();
      expect(matchPocketPeerRoute(row.method, row.path)).toBe(row);
      expect(POCKET_ROUTES.map((r) => r.path)).not.toContain(row.path);
    }
    for (const row of POCKET_ROUTES) expect(matchPocketPeerRoute(row.method, row.path)).toBeNull();
    // Equality and nothing else.
    expect(matchPocketPeerRoute('GET', '/v1/hold/')).toBeNull();
    expect(matchPocketPeerRoute('GET', '/V1/HOLD')).toBeNull();
    expect(matchPocketPeerRoute('get', '/v1/hold')).toBeNull();
    expect(matchPocketPeerRoute('POST', '/v1/hold')).toBeNull();
    expect(matchPocketPeerRoute('GET', '/v1/hol')).toBeNull();
    expect(matchPocketPeerRoute('GET', '/v1/holdx')).toBeNull();
    // No peer route is ever a line a person reads: the door's lines name the allowed set alone.
    const answers = describePocketDoor({ ...BASE }).lines.find((l) => l.startsWith('Answers these and nothing else:')) ?? '';
    for (const id of PEERS) expect(answers.split(/[:,]\s*/)).not.toContain(id);
    // The host's dispatch asks one question, and it answers for the peer table alone.
    const headers = { 'x-tortie-phone': 'p', 'x-tortie-timestamp': '1', 'x-tortie-nonce': '0123456789abcdef', 'x-tortie-signature': 's' };
    const asked = (route: string, method: 'GET' | 'POST'): DoorForwarded =>
      ({ route, method, target: '/', headers, body: new Uint8Array(0), channel: 'p' }) as unknown as DoorForwarded;
    for (const id of PEERS) expect(isDoorPeerRequest(asked(id, 'GET'))).toBe(true);
    for (const id of POCKET_ROUTE_IDS) expect(isDoorPeerRequest(asked(id, 'GET'))).toBe(false);
    expect(isDoorPeerRequest({ route: 'pair', presentation: { iv: '', ct: '', tag: '', ek: '', sig: '' } })).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// R2, R3 — who reaches the peer routes
// ---------------------------------------------------------------------------

describe('R2', () => {
  it('R2: a phone is served the door’s set itself and no peer route; an Orchestrator scope is served what its Sessions twin is', () => {
    const door = [...POCKET_ROUTE_IDS];
    expect(servedForDevice(door, undefined)).toBe(door);
    expect(peerRoutesForDevice(undefined)).toEqual([]);
    expect(Object.isFrozen(peerRoutesForDevice(undefined))).toBe(true);
    for (const level of ['read', 'read-write'] as const) {
      const orch = scopeOf(level, scopeRoutesFor(level, 'orchestrator'));
      const sessions = scopeOf(level, scopeRoutesFor(level));
      const served = servedForDevice(door, orch);
      expect(served).toEqual(servedForDevice(door, sessions));
      for (const id of PEERS) expect(served as readonly string[]).not.toContain(id);
    }
  });
});

describe('R3', () => {
  it('R3: an Orchestrator scope reaches the four in the table’s order; a Sessions scope none; a stored subset that subset', () => {
    const orchRead = scopeOf('read', ORCH_READ);
    const orchWrite = scopeOf('read-write', ORCH_WRITE);
    expect(peerRoutesForDevice(orchRead)).toEqual(PEERS);
    expect(peerRoutesForDevice(orchWrite)).toEqual(PEERS);
    expect(isOrchestratorScope(orchRead)).toBe(true);
    expect(isOrchestratorScope(orchWrite)).toBe(true);
    const sessions = scopeOf('read', READ_SORTED);
    expect(peerRoutesForDevice(sessions)).toEqual([]);
    expect(isOrchestratorScope(sessions)).toBe(false);
    expect(isOrchestratorScope(undefined)).toBe(false);
    // A stored copy a later build wrote with one of the four is served that one alone, and is not an Orchestrator.
    const one = scopeOf('read', [...READ_SORTED, 'hold'].sort());
    expect(peerRoutesForDevice(one)).toEqual(['hold']);
    expect(isOrchestratorScope(one)).toBe(false);
    expect(holdsOrchestratorRoutes(ORCH_READ)).toBe(true);
    expect(holdsOrchestratorRoutes(ORCH_READ.filter((id) => id !== 'answer'))).toBe(false);
    // scopeRoutesFor composes both flavors; no flavor is Sessions, the copy it always made.
    expect(scopeRoutesFor('read', 'orchestrator')).toEqual(ORCH_READ);
    expect(scopeRoutesFor('read-write', 'orchestrator')).toEqual(ORCH_WRITE);
    expect(scopeRoutesFor('read')).toEqual(READ_SORTED);
    expect(scopeRoutesFor('read', 'sessions')).toEqual(READ_SORTED);
    expect(scopeRoutesFor('read-write')).toEqual(WRITE_SORTED);
    expect(scopeRoutesFor('read-write', 'orchestrator').length).toBeLessThanOrEqual(16);
    // Both read whole as the five-key scope D2 says.
    expect(pocketDeviceScopeOf(orchRead)).toEqual(orchRead);
    expect(pocketDeviceScopeOf(orchWrite)).toEqual(orchWrite);
  });
});

// ---------------------------------------------------------------------------
// R4 — a raise and a lowering keep the peer routes
// ---------------------------------------------------------------------------

describe('R4', () => {
  it('R4: a raise and a lowering keep the stored peer routes; a Sessions scope moves exactly as before', () => {
    const raised = raisedScopeOf(scopeOf('read', ORCH_READ));
    expect(raised).toEqual(scopeOf('read-write', ORCH_WRITE));
    const lowered = loweredScopeOf(scopeOf('read-write', ORCH_WRITE));
    expect(lowered).toEqual(scopeOf('read', ORCH_READ));
    expect(isOrchestratorScope(raised)).toBe(true);
    expect(isOrchestratorScope(lowered)).toBe(true);
    // A Sessions scope: Phase 378's raise and lowering, byte for byte.
    expect(raisedScopeOf(scopeOf('read', READ_SORTED))).toEqual(scopeOf('read-write', WRITE_SORTED));
    expect(loweredScopeOf(scopeOf('read-write', WRITE_SORTED))).toEqual(scopeOf('read', READ_SORTED));
    expect(raisedScopeOf(scopeOf('read', READ_SORTED)).routes).toEqual(scopeRoutesFor('read-write'));
    // A stored subset is kept as it is, never widened to the four.
    expect(raisedScopeOf(scopeOf('read', [...READ_SORTED, 'hold'].sort())).routes).toEqual([...WRITE_SORTED, 'hold'].sort());
  });

  it('R4: Phase 378’s lowering is still a subtraction for an Orchestrator device, a raise is not, and a lowering that drops the peer routes is not that shape', () => {
    const mac = makeMac('Laptop');
    const writer = rowOf(mac, scopeOf('read-write', ORCH_WRITE));
    const before: PocketExecutionFields = { ...BASE, phones: [writer] };
    const lowered = devicesWithScope(before.phones, writer.id, loweredScopeOf);
    expect(lowered).not.toBeNull();
    const after: PocketExecutionFields = { ...BASE, phones: lowered ?? [] };
    expect(after.phones[0]?.scope?.routes).toEqual(ORCH_READ);
    expect(isPocketSubtraction(before, after)).toBe(true);
    // The other way round is a raise, never a subtraction.
    expect(isPocketSubtraction(after, before)).toBe(false);
    // A lowering that ALSO took the shared folder away is not D15 (b)'s one shape.
    const dropped: PocketExecutionFields = { ...BASE, phones: [{ ...writer, scope: scopeOf('read', READ_SORTED) }] };
    expect(isPocketSubtraction(before, dropped)).toBe(false);
    // A Sessions device's lowering is the subtraction it was.
    const sessionsWriter = rowOf(mac, scopeOf('read-write', WRITE_SORTED));
    const sessionsBefore: PocketExecutionFields = { ...BASE, phones: [sessionsWriter] };
    const sessionsAfter: PocketExecutionFields = {
      ...BASE,
      phones: devicesWithScope(sessionsBefore.phones, sessionsWriter.id, loweredScopeOf) ?? []
    };
    expect(isPocketSubtraction(sessionsBefore, sessionsAfter)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// R5 — the Orchestrator invite, and a Sessions invite as before
// ---------------------------------------------------------------------------

const SHARE = { seal: 'tortie-share-pair-v1', challenge: 'tortie-share-challenge-v1' };

/** `POST /pair`'s body over a share secret, spelled by the test from Phase 378's wire format. */
function presentationOf(secretB64u: string, mac: FakeMac): PocketSealedPresentation {
  const secret = Buffer.from(secretB64u, 'base64url');
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), SHARE.seal, 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const inner = { ck: mac.clientPublic, ek: mac.signPublic, label: mac.label, xk: mac.exchangePublic };
  const ct = Buffer.concat([cipher.update(JSON.stringify(inner), 'utf8'), cipher.final()]);
  const sealed = { iv: b64u(iv), ct: b64u(ct), tag: b64u(cipher.getAuthTag()) };
  const challenge = b64u(Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), SHARE.challenge, 32)));
  const proof = ['tortie-pocket-present-v1', challenge, sealed.iv, sealed.ct, sealed.tag].join('\n');
  return { ...sealed, ek: mac.signPublic, sig: b64u(signWith(null, Buffer.from(proof, 'utf8'), mac.sign)) };
}

interface InviteHost {
  invites: PocketInvitesClass;
  store(): PocketStore;
  fields(): PocketExecutionFields;
}

/** The invites over a store held in memory and sealed through the shipping writer, a door confirmed over them. */
function inviteHost(): InviteHost {
  const minted = newIdentity();
  let store: PocketStore = {
    identity: minted.sealed,
    phones: [],
    publicPort: 10000,
    tailnetFacts: { funnelProgram: BASE.funnelProgram, tailnet: BASE.tailnet, publicName: NAME },
    bindAtLaunch: true,
    enabled: true,
    pushAlerts: false,
    deadPushTokens: [],
    nameConfirmed: null,
    allowedRoutes: null
  };
  expect(writePocketStore(store)).toBe(true);
  const identity = pairing.openIdentity(store.identity);
  const rawFields = (): PocketExecutionFields => ({
    ...BASE,
    phones: store.phones,
    invites: (store.invites ?? []).map((i) => inviteFieldsOf(i))
  });
  const invites: PocketInvitesClass = new PocketInvites({
    fields: () => {
      invites.sweep();
      return rawFields();
    },
    identity: () => identity,
    store: () => store,
    writeStore: (next) => {
      if (!writePocketStore(next)) return false;
      store = next;
      return true;
    },
    publicKeyPin: () => PIN,
    issueCertificate: (clientKey) => b64u(Buffer.from(`cert:${clientKey}`, 'utf8')),
    now: () => NOW
  });
  const summary = describePocketDoor(rawFields());
  expect(
    confirmPocketDoor(rawFields(), { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: summary.lines, hashRead: summary.hash })
  ).not.toBeNull();
  return { invites, store: () => store, fields: rawFields };
}

/** Share `folder` as the sheet does, in `flavor`: draft, the lines and hash shown, the press. */
function share(h: InviteHost, flavor: 'sessions' | 'orchestrator'): { link: string; invite: PocketInviteFields } {
  const drafted = h.invites.draft(P1, 'p1', flavor);
  if ('refusal' in drafted) throw new Error(`share refused: ${drafted.refusal}`);
  const shown = describePocketDoor(fieldsWithInvite(h.fields(), drafted.invite));
  const made = h.invites.confirm({ draft: drafted.draft, linesRead: shown.lines, hashRead: shown.hash });
  if ('refusal' in made) throw new Error(`share refused: ${made.refusal}`);
  return { link: made.link, invite: drafted.invite };
}

/** A link's keys, in order, as the second Mac's parser reads them. */
function keysOf(link: string): string[] {
  return [...new URL(link).searchParams.keys()];
}

describe('R5', () => {
  it('R5: an Orchestrator invite’s routes, its share line and its link’s m=o; the joined device’s lines at Read and raised', () => {
    const tz = process.env['TZ'];
    try {
      process.env['TZ'] = 'America/New_York';
      // The pure line over fixed facts.
      const facts: PocketInviteFields = {
        id: 'a'.repeat(32),
        project: P1,
        name: 'p1',
        level: 'read',
        routes: scopeRoutesFor('read', 'orchestrator'),
        agent: 'claude',
        end: Date.UTC(2027, 0, 14, 21, 2)
      };
      expect(shareLineOf(facts)).toBe(
        'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1) and use its shared folder.'
      );
      expect(isOrchestratorInvite(facts)).toBe(true);
      // Through the shipping press.
      const h = inviteHost();
      const { link, invite } = share(h, 'orchestrator');
      expect(invite.routes).toEqual(ORCH_READ);
      expect(invite.level).toBe('read');
      // PHASE 380 (D4): an Orchestrator draft stays Claude Code's.
      expect(invite.agent).toBe('claude');
      expect(keysOf(link)).toEqual(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'm', 'e']);
      expect(new URL(link).searchParams.get('m')).toBe('o');
      expect(link).toContain(`&n=${b64u(Buffer.from('p1'))}&m=o&e=`);
      // The join writes a device with exactly the invite's routes, Phase 378's one shape.
      const mac = makeMac('Laptop');
      const before = h.fields();
      const answer = h.invites.present(presentationOf(new URL(link).searchParams.get('ps') ?? '', mac));
      expect(answer.state).toBe('allowed');
      const device = h.store().phones.find((p) => p.id === phoneIdOf(mac.signPublic));
      expect(device?.scope).toEqual(scopeOf('read', ORCH_READ, { invite: invite.id }));
      expect(isPocketFulfilment(before, h.fields(), invite, joinedDeviceOf({ label: 'Laptop', signingKey: mac.signPublic, exchangeKey: mac.exchangePublic, clientKey: mac.clientPublic, pushToken: '', pushEnvironment: '' }, invite))).toBe(true);
      const fp = pairFingerprint(mac.signPublic, mac.exchangePublic, mac.clientPublic);
      const lines = describePocketDoor(h.fields()).lines;
      expect(lines).toContain(`Allows "Laptop", key ${fp}, to read the Claude Code sessions in /Users/someone/p1 and use its shared folder`);
      // Raised by a person's press, the line says read and write, and still the shared folder.
      const raised = devicesWithScope(h.fields().phones, device?.id ?? '', raisedScopeOf) ?? [];
      expect(describePocketDoor({ ...h.fields(), phones: raised }).lines).toContain(
        `Allows "Laptop", key ${fp}, to read and write to the Claude Code sessions in /Users/someone/p1 and use its shared folder`
      );
    } finally {
      if (tz === undefined) delete process.env['TZ'];
      else process.env['TZ'] = tz;
    }
  });

  it('R5: a Sessions invite, its line, its link and its device read and hash byte for byte as Phase 378’s', () => {
    const tz = process.env['TZ'];
    try {
      process.env['TZ'] = 'America/New_York';
      // 377's fixture with no invite: the parent's hash, text and lines.
      const fields = { ...fixture.fields, invites: [] } as PocketExecutionFields;
      expect(pocketExecutionHash(fields)).toBe('ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca');
      expect(canonicalPocketText(fields)).toBe(fixture.text);
      expect(describePocketDoor(fields).lines).toEqual(fixture.lines);
      const facts: PocketInviteFields = {
        id: 'a'.repeat(32),
        project: P1,
        name: 'p1',
        level: 'read',
        routes: scopeRoutesFor('read'),
        agent: 'claude',
        end: Date.UTC(2027, 0, 14, 21, 2)
      };
      expect(shareLineOf(facts)).toBe(
        'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).'
      );
      expect(isOrchestratorInvite(facts)).toBe(false);
      const h = inviteHost();
      // The default flavor is Sessions, the draft this always made.
      const { link, invite } = share(h, 'sessions');
      expect(invite.routes).toEqual(READ_SORTED);
      expect(keysOf(link)).toEqual(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e']);
      expect(link).not.toContain('&m=');
      const drafted = h.invites.draft(P2, 'p2');
      if ('refusal' in drafted) throw new Error(drafted.refusal);
      expect(drafted.invite.routes).toEqual(READ_SORTED);
      h.invites.dropDraft();
      const mac = makeMac('Studio');
      expect(h.invites.present(presentationOf(new URL(link).searchParams.get('ps') ?? '', mac)).state).toBe('allowed');
      const fp = pairFingerprint(mac.signPublic, mac.exchangePublic, mac.clientPublic);
      // PHASE 380 (D3, D4; moved on purpose): a Sessions link drafted now is every
      // agent's, so its device's line says so; a Claude Code invite's line (the
      // facts above, as 0.121.0 made them) is Phase 378's byte for byte.
      // PHASE 380.1 (build/p3801/SPEC.md D3, D4; moved on purpose): since then it
      // reaches the folder's shells too, and its device's line names them.
      expect(invite.agent).toBe('*+shell');
      expect(describePocketDoor(h.fields()).lines).toContain(`Allows "Studio", key ${fp}, to read the agent and shell sessions in /Users/someone/p1`);
      // An Orchestrator invite of the same folder is a different agreement: its slot hashes apart.
      const orchFacts = { ...facts, routes: scopeRoutesFor('read', 'orchestrator') };
      expect(pocketExecutionHash(fieldsWithInvite(BASE, orchFacts))).not.toBe(pocketExecutionHash(fieldsWithInvite(BASE, facts)));
    } finally {
      if (tz === undefined) delete process.env['TZ'];
      else process.env['TZ'] = tz;
    }
  });
});

// ---------------------------------------------------------------------------
// R6, R7, R11 — the handler, over the shipping verifier
// ---------------------------------------------------------------------------

interface PortCall {
  readonly route: string;
  readonly device: PocketPhoneFields;
  readonly query: string;
  readonly body: string;
}

interface PeerWorld {
  readonly identity: PocketIdentity;
  phones: PocketPhoneFields[];
  readonly state: { shutting: boolean; stopping: boolean; peer: PocketPeerRouteId[]; clock: number };
  readonly calls: PortCall[];
  /** The folders a hub exists for: the port answers only for a device whose stored folder is one. */
  readonly hubs: Set<string>;
  /** How the next hold answers; by default at once with the device's folder. */
  hold: ((device: PocketPhoneFields, closing: () => boolean) => Promise<unknown | null>) | null;
  readonly door: DoorAdmission;
  readonly handle: (request: DoorPeerRequest) => Promise<DoorAnswer>;
}

function peerWorld(): PeerWorld {
  const minted = newIdentity();
  const identity = pairing.openIdentity(minted.sealed);
  const calls: PortCall[] = [];
  const hubs = new Set<string>([P1]);
  const world: PeerWorld = {
    identity,
    phones: [],
    state: { shutting: false, stopping: false, peer: [...PEERS], clock: NOW },
    calls,
    hubs,
    hold: null,
    door: { stopping: () => world.state.stopping },
    handle: async () => ({ status: 404, body: null })
  };
  const answerFor = (device: PocketPhoneFields): unknown | null =>
    device.scope !== undefined && hubs.has(device.scope.project) ? { folder: device.scope.project } : null;
  const port: PocketPeerPort = {
    hold: (device, query, closing) => {
      calls.push({ route: 'hold', device, query: query.toString(), body: '' });
      return world.hold === null ? Promise.resolve(answerFor(device)) : world.hold(device, closing);
    },
    pull: async (device, query) => {
      calls.push({ route: 'pull', device, query: query.toString(), body: '' });
      return answerFor(device);
    },
    propose: async (device, body) => {
      calls.push({ route: 'propose', device, query: '', body: body.toString('utf8') });
      return answerFor(device);
    },
    answer: async (device, body) => {
      calls.push({ route: 'answer', device, query: '', body: body.toString('utf8') });
      return answerFor(device);
    },
    deviceRemoved: () => undefined
  };
  const verifier = new PocketRequestVerifier({ identity: () => identity, phones: () => world.phones, now: () => world.state.clock });
  const handler = createPeerHandler({
    shuttingDown: () => world.state.shutting,
    peerServed: (id) => world.state.peer.includes(id),
    verify: (input) => {
      const verdict = verifier.verify(input);
      return verdict.ok ? { ok: true, phoneId: verdict.phone.id } : { ok: false, reason: verdict.reason };
    },
    device: (phoneId) => world.phones.find((p) => p.id === phoneId) ?? null,
    stillPaired: (phoneId) => world.phones.some((p) => p.id === phoneId),
    peer: port
  });
  return Object.assign(world, { handle: (request: DoorPeerRequest) => handler(request, world.door) });
}

/** A peer request signed by `mac` as its stored row, through the shipping signer and binding. */
function signed(
  w: PeerWorld,
  mac: FakeMac,
  route: PocketPeerRouteId,
  options: { target?: string; body?: string; nonce?: string; at?: number; channel?: string } = {}
): DoorPeerRequest {
  const method = route === 'propose' || route === 'answer' ? 'POST' : 'GET';
  const target = options.target ?? `/v1/${route}`;
  const body = Buffer.from(options.body ?? '', 'utf8');
  const row = w.phones.find((p) => p.id === phoneIdOf(mac.signPublic)) ?? rowOf(mac);
  const timestamp = String(options.at ?? w.state.clock);
  const nonce = options.nonce ?? randomBytes(12).toString('hex');
  const signature = signAsPhone(mac.sign, {
    method,
    target,
    bodySha256: sha256hex(body),
    timestamp,
    nonce,
    binding: pairingBinding(w.identity, row)
  });
  return {
    route,
    method,
    target,
    headers: { 'x-tortie-phone': row.id, 'x-tortie-timestamp': timestamp, 'x-tortie-nonce': nonce, 'x-tortie-signature': signature },
    body: new Uint8Array(body),
    channel: options.channel ?? row.id
  };
}

/** How many times the handler logged this refusal word. */
function loggedWord(word: string): number {
  return logCalls.filter((c) => c.args[0] === `refused a peer request at the door: ${word}`).length;
}

describe('R6', () => {
  it('R6: a phone, a Sessions device and a device of another folder are refused route; the port is handed the stored row, never the request', async () => {
    const w = peerWorld();
    const phone = makeMac('Phone');
    const sessions = makeMac('Sessions Mac');
    const other = makeMac('Other Mac');
    const ours = makeMac('Our Mac');
    w.phones = [
      rowOf(phone),
      rowOf(sessions, scopeOf('read', READ_SORTED)),
      rowOf(other, scopeOf('read', ORCH_READ, { project: P2 })),
      rowOf(ours, scopeOf('read', ORCH_READ))
    ];
    expect((await w.handle(signed(w, phone, 'pull'))).status).toBe(404);
    expect((await w.handle(signed(w, phone, 'hold'))).status).toBe(404);
    expect((await w.handle(signed(w, sessions, 'propose', { body: '{}' }))).status).toBe(404);
    // Neither reached the port.
    expect(w.calls).toEqual([]);
    // Another folder's orchestrator reaches the port with ITS OWN stored folder, and P2 has no hub here.
    const asked = signed(w, other, 'pull', { target: `/v1/pull?since=&folder=${encodeURIComponent(P1)}` });
    expect((await w.handle(asked)).status).toBe(404);
    expect(w.calls).toHaveLength(1);
    expect(w.calls[0]?.device).toBe(w.phones[2]);
    expect(w.calls[0]?.device.scope?.project).toBe(P2);
    // P1's orchestrator is answered, over P1.
    const answered = await w.handle(signed(w, ours, 'pull'));
    expect(answered).toEqual({ status: 200, body: JSON.stringify({ folder: P1 }) });
    expect(w.calls[1]?.device).toBe(w.phones[3]);
    // The word is logged once per process, whatever the count.
    expect(loggedWord('route')).toBe(1);
  });

  it('R6: an unpaired id, a stale signature, a replay, another device’s channel and a forged signature are each refused 404 before the port', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    const stranger = makeMac('Stranger');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    expect((await w.handle(signed(w, stranger, 'hold'))).status).toBe(404);
    expect(loggedWord('unpaired')).toBe(1);
    expect((await w.handle(signed(w, ours, 'hold', { at: NOW - 61_000 }))).status).toBe(404);
    expect(loggedWord('stale')).toBe(1);
    const once = signed(w, ours, 'pull', { nonce: 'f'.repeat(24) });
    expect((await w.handle(once)).status).toBe(200);
    expect((await w.handle(once)).status).toBe(404);
    expect(loggedWord('replay')).toBe(1);
    expect((await w.handle(signed(w, ours, 'pull', { channel: 'c'.repeat(32) }))).status).toBe(404);
    expect(loggedWord('channel')).toBe(1);
    const forged = signed(w, ours, 'pull');
    // One bit of the signature's own bytes flipped, so the forgery never decodes back to the signature.
    const flipped = Buffer.from(forged.headers['x-tortie-signature'], 'base64url');
    flipped[10] = (flipped[10] ?? 0) ^ 0x01;
    const bad = { ...forged, headers: { ...forged.headers, 'x-tortie-signature': flipped.toString('base64url') } };
    expect((await w.handle(bad)).status).toBe(404);
    expect(loggedWord('signature')).toBe(1);
    // A second unpaired refusal writes no second line.
    expect((await w.handle(signed(w, stranger, 'pull'))).status).toBe(404);
    expect(loggedWord('unpaired')).toBe(1);
    expect(w.calls.map((c) => c.route)).toEqual(['pull']);
  });

  it('R6: a route main has not posted is refused before the signature, so it spends no nonce; the shutdown first of all', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    const request = signed(w, ours, 'pull', { nonce: 'e'.repeat(24) });
    w.state.peer = ['hold'];
    expect((await w.handle(request)).status).toBe(404);
    expect(loggedWord('route')).toBe(1);
    // Posted now: the very same request verifies, because its nonce was never spent.
    w.state.peer = [...PEERS];
    expect((await w.handle(request)).status).toBe(200);
    w.state.shutting = true;
    expect((await w.handle(signed(w, ours, 'pull'))).status).toBe(404);
    w.state.shutting = false;
    w.state.stopping = true;
    expect((await w.handle(signed(w, ours, 'pull'))).status).toBe(404);
    expect(loggedWord('shutdown')).toBe(1);
    expect(w.calls).toHaveLength(1);
  });
});

/** A promise and its resolver. */
function deferred<T>(): { promise: Promise<T>; resolve: (value: T) => void } {
  let resolve: (value: T) => void = () => undefined;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

describe('R7', () => {
  it('R7: a Remove, a narrowed peer set or a scope lowered to Sessions while a hold is held answers nothing', async () => {
    for (const [change, word] of [
      ['remove', 'unpaired'],
      ['peer', 'route'],
      ['scope', 'route']
    ] as const) {
      const w = peerWorld();
      const ours = makeMac('Our Mac');
      w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
      const held = deferred<unknown | null>();
      w.hold = () => held.promise;
      const answer = w.handle(signed(w, ours, 'hold', { target: '/v1/hold?hub=&keys=0&list=' }));
      await new Promise((resolve) => setTimeout(resolve, 5));
      expect(w.calls.map((c) => c.route)).toEqual(['hold']);
      expect(w.calls[0]?.query).toBe('hub=&keys=0&list=');
      if (change === 'remove') w.phones = [];
      if (change === 'peer') w.state.peer = ['pull', 'propose', 'answer'];
      if (change === 'scope') w.phones = [rowOf(ours, scopeOf('read', READ_SORTED))];
      const before = logCalls.length;
      held.resolve({ folder: P1, asks: [] });
      expect(await answer).toEqual({ status: 404, body: null });
      // Refused for the reason that is true of it, by this world's own handler.
      expect(logCalls.slice(before).map((c) => c.args[0])).toEqual([`refused a peer request at the door: ${word}`]);
    }
  });

  it('R7: a peer POST the port answered leaves acted; a GET’s answer is plain; a POST refused before the port is a plain 404', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    const take = '{"op":"take","key":"555","stage":"build","write":"0123456789abcdef0123456789abcdef"}';
    expect(await w.handle(signed(w, ours, 'propose', { body: take }))).toEqual({ status: 200, body: JSON.stringify({ folder: P1 }), acted: true });
    expect(w.calls[0]?.body).toBe(take);
    expect(await w.handle(signed(w, ours, 'answer', { body: '{"answers":[]}' }))).toMatchObject({ status: 200, acted: true });
    expect(await w.handle(signed(w, ours, 'pull'))).toEqual({ status: 200, body: JSON.stringify({ folder: P1 }) });
    w.state.peer = ['hold', 'pull'];
    expect(await w.handle(signed(w, ours, 'propose', { body: take }))).toEqual({ status: 404, body: null });
  });

  it('R7 (the fix round, lens B): a peer POST the port answered while a Remove landed leaves acted, never a 404; a read answered so is still refused', async () => {
    for (const route of ['propose', 'answer', 'pull'] as const) {
      const w = peerWorld();
      const ours = makeMac('Our Mac');
      w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
      // The Remove lands while the port decides: the port has the request, and the row is gone before it answers.
      const push = w.calls.push.bind(w.calls);
      w.calls.push = (...items) => {
        const n = push(...items);
        if (items.some((c) => c.route === route)) w.phones = [];
        return n;
      };
      const request =
        route === 'pull'
          ? signed(w, ours, 'pull')
          : signed(w, ours, route, { body: route === 'propose' ? '{"op":"take","key":"555","stage":"build","write":"0123456789abcdef0123456789abcdef"}' : '{"answers":[]}' });
      const got = await w.handle(request);
      if (route === 'pull') expect(got).toEqual({ status: 404, body: null });
      else expect(got).toEqual({ status: 200, body: JSON.stringify({ folder: P1 }), acted: true });
      expect(w.phones).toEqual([]);
    }
  });

  it('R7: a port that answers nothing, or throws, is a 404, and the throw is logged by its class alone', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    w.hubs.clear();
    expect(await w.handle(signed(w, ours, 'pull'))).toEqual({ status: 404, body: null });
    const secret = 'p379-canary-text-of-a-throw';
    w.hold = () => Promise.reject(new TypeError(secret));
    expect(await w.handle(signed(w, ours, 'hold'))).toEqual({ status: 404, body: null });
    const lines = logCalls.map((c) => String(c.args[0]));
    expect(lines).toContain('the peer port threw: TypeError');
    expect(lines.some((l) => l.includes(secret))).toBe(false);
  });
});

describe('R11', () => {
  it('R11: PEER_HOLD_MS is under the door’s answer bound, with its grace; the page and the asks fit under 2 MiB', () => {
    expect(PEER_HOLD_MS).toBe(12_000);
    expect(PEER_HOLD_MS).toBeLessThan(ANSWER_TIMEOUT_MS);
    expect(PEER_HOLD_MS + PEER_HOLD_GRACE_MS + 100).toBeLessThan(ANSWER_TIMEOUT_MS);
    expect(PEER_PULL_PAGE_BYTES).toBeLessThan(DOOR_ANSWER_MAX_BYTES / 2);
    expect(PEER_HOLD_ASKS_MAX_BYTES).toBeLessThan(DOOR_ANSWER_MAX_BYTES);
    expect(POCKET_PEER_BODY_CAPS).toEqual({ propose: 4_096, answer: 1_048_576 });
    expect(Object.isFrozen(POCKET_PEER_BODY_CAPS)).toBe(true);
  });

  it('R11: a hold whose port only watches closing() is answered at 12 s with nothing new, and at once when the door closes', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    const request = signed(w, ours, 'hold');
    // The verifier's clock is the world's: the handler's two clocks are the faked ones.
    vi.useFakeTimers({ toFake: ['setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'Date'] });
    w.hold = (_device, closing) =>
      new Promise((resolve) => {
        const t = setInterval(() => {
          if (!closing()) return;
          clearInterval(t);
          resolve({ folder: P1, asks: [], moved: false });
        }, 50);
      });
    let settled: DoorAnswer | null = null;
    void w.handle(request).then((a) => {
      settled = a;
    });
    await vi.advanceTimersByTimeAsync(11_900);
    expect(settled).toBeNull();
    await vi.advanceTimersByTimeAsync(200);
    expect(settled).toEqual({ status: 200, body: JSON.stringify({ folder: P1, asks: [], moved: false }) });
    // Closing: the door begins to stop three seconds into a hold.
    let closed: DoorAnswer | null = null;
    void w.handle(signed(w, ours, 'hold')).then((a) => {
      closed = a;
    });
    await vi.advanceTimersByTimeAsync(3_000);
    expect(closed).toBeNull();
    w.state.stopping = true;
    await vi.advanceTimersByTimeAsync(120);
    expect(closed).toEqual({ status: 404, body: null });
  });

  it('R11: a port that never answers is answered for at the hold’s bound and its grace, inside the door’s 15 s', async () => {
    const w = peerWorld();
    const ours = makeMac('Our Mac');
    w.phones = [rowOf(ours, scopeOf('read', ORCH_READ))];
    const request = signed(w, ours, 'hold');
    vi.useFakeTimers({ toFake: ['setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'Date'] });
    w.hold = () => new Promise(() => undefined);
    let settled: DoorAnswer | null = null;
    void w.handle(request).then((a) => {
      settled = a;
    });
    await vi.advanceTimersByTimeAsync(PEER_HOLD_MS + PEER_HOLD_GRACE_MS - 200);
    expect(settled).toBeNull();
    await vi.advanceTimersByTimeAsync(400);
    expect(settled).toEqual({ status: 404, body: null });
    expect(PEER_HOLD_MS + PEER_HOLD_GRACE_MS + 200).toBeLessThan(ANSWER_TIMEOUT_MS);
    // And when the door closes under it, the handler stops waiting at once, whatever the port does.
    let closed: DoorAnswer | null = null;
    void w.handle(signed(w, ours, 'hold')).then((a) => {
      closed = a;
    });
    await vi.advanceTimersByTimeAsync(3_000);
    expect(closed).toBeNull();
    w.state.shutting = true;
    await vi.advanceTimersByTimeAsync(150);
    expect(closed).toEqual({ status: 404, body: null });
  });
});

// ---------------------------------------------------------------------------
// R8, R9, R10 — the door process, started by main through ../bind.ts
// ---------------------------------------------------------------------------

const seal: import('../tls').IdentitySealPort = {
  available: () => true,
  seal: (text) => Buffer.from(`${tlsMod.POCKET_TLS_SEAL_PREFIX}${text}`).toString('base64'),
  open: (blob) => {
    if (typeof blob !== 'string' || blob.length === 0) return '';
    const text = Buffer.from(blob, 'base64').toString('utf8');
    return text.startsWith(tlsMod.POCKET_TLS_SEAL_PREFIX) ? text.slice(tlsMod.POCKET_TLS_SEAL_PREFIX.length) : '';
  }
};

let tlsDir = '';
let doorKey = '';
let client = { id: 'd'.repeat(32), key: '', cert: '', pin: '' };

beforeAll(() => {
  tlsDir = mkdtempSync(join(tmpdir(), 'p379-door-tls-'));
  const made = tlsMod.ensureDoorIdentity({ path: join(tlsDir, 'identity.json'), seal, names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error(`no identity: ${made.reason}`);
  doorKey = made.identity.keyPem;
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  const der = tlsMod.issueClientCertificate(doorKey, spki.toString('base64url'), Date.now());
  client = {
    id: 'd'.repeat(32),
    key: privateKey.export({ type: 'pkcs8', format: 'pem' }).toString(),
    cert: `-----BEGIN CERTIFICATE-----\n${der.toString('base64').replace(/.{1,64}/g, '$&\n')}-----END CERTIFICATE-----\n`,
    pin: createHash('sha256').update(spki).digest('base64url')
  };
});

afterAll(() => {
  rmSync(tlsDir, { recursive: true, force: true });
});

const sockets: (Socket | TLSSocket | Duplex)[] = [];
let sourceOctet = 0;

afterEach(() => {
  for (const s of sockets.splice(0)) s.destroy();
});

async function until(ready: () => boolean, ms = 5_000): Promise<void> {
  const deadline = Date.now() + ms;
  while (!ready()) {
    if (Date.now() > deadline) throw new Error('timed out waiting');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

/** One request on a fresh paired line through a PROXY v2 header of a source of its own; its status and bytes. */
async function ask(port: number, request: string | Buffer): Promise<{ status: number; closed: boolean; bytes: number }> {
  sourceOctet = (sourceOctet % 250) + 1;
  const raw = netConnect(port, '127.0.0.1');
  sockets.push(raw);
  raw.on('error', () => undefined);
  await new Promise<void>((resolve, reject) => {
    raw.once('connect', () => resolve());
    raw.once('error', reject);
  });
  const addresses = Buffer.from([198, 51, 100, sourceOctet, 127, 0, 0, 1, 0xc3, 0x50, 0x27, 0x10]);
  raw.write(Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12]), addresses]));
  await new Promise((resolve) => setTimeout(resolve, 10));
  const shim = new Duplex({
    write(chunk: Buffer, _encoding, callback) {
      raw.write(chunk, () => callback());
    },
    read() {
      /* pushed from the raw socket */
    },
    destroy(err, callback) {
      raw.destroy();
      callback(err);
    }
  });
  sockets.push(shim);
  raw.on('data', (data: Buffer) => shim.push(data));
  raw.on('end', () => shim.push(null));
  raw.on('close', () => shim.destroy());
  const tls = tlsConnect({ socket: shim, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false, key: client.key, cert: client.cert });
  sockets.push(tls);
  const chunks: Buffer[] = [];
  tls.on('data', (d: Buffer) => chunks.push(d));
  tls.on('error', () => undefined);
  let closed = false;
  raw.once('close', () => {
    closed = true;
  });
  await new Promise<void>((resolve) => {
    tls.once('secureConnect', () => resolve());
    raw.once('close', () => resolve());
  });
  tls.write(request);
  await until(() => closed || /\r\n\r\n/.test(Buffer.concat(chunks).toString('latin1')), 10_000);
  const text = Buffer.concat(chunks).toString('latin1');
  tls.destroy();
  return { status: Number(/^HTTP\/1\.1 (\d{3})/.exec(text)?.[1] ?? 0), closed, bytes: text.length };
}

function headersFor(): string {
  return `x-tortie-phone: ${client.id}\r\nx-tortie-timestamp: 1800000000000\r\nx-tortie-nonce: 0123456789abcdef0123\r\nx-tortie-signature: ${'c'.repeat(86)}\r\n`;
}

function peerGet(target: string): string {
  return `GET ${target} HTTP/1.1\r\nHost: ${NAME}:10000\r\n${headersFor()}\r\n`;
}

function peerPost(target: string, body: Buffer): Buffer {
  const head = `POST ${target} HTTP/1.1\r\nHost: ${NAME}:10000\r\n${headersFor()}Content-Length: ${String(body.length)}\r\n\r\n`;
  return Buffer.concat([Buffer.from(head, 'latin1'), body]);
}

/** Main's door, started through `../bind.ts` over an in-process door, its handler recording what it was handed. */
async function mainDoor(options: {
  peer?: PocketPeerRouteId[];
  answerMs?: number;
  answer?: (request: DoorForwarded) => Promise<DoorAnswer>;
}): Promise<{ port: number; seen: DoorForwarded[]; spawn: ReturnType<typeof inProcessDoor> }> {
  bind.resetPocketDoorForTests();
  const spawn = inProcessDoor(options.answerMs === undefined ? {} : { timings: { answerMs: options.answerMs } });
  const seen: DoorForwarded[] = [];
  const started = await bind.startPocketDoor({
    handle: async (request: DoorForwarded) => {
      seen.push(request);
      return options.answer === undefined ? { status: 200, body: '{"ok":true}' } : options.answer(request);
    },
    publicHost: { name: NAME, port: 10000 },
    pins: [{ phoneId: client.id, spkiSha256: client.pin }],
    windowOpen: false,
    routes: [...POCKET_ROUTE_IDS],
    ...(options.peer === undefined ? {} : { peer: options.peer }),
    identity: (o) => tlsMod.ensureDoorIdentity({ ...o, seal }),
    identityPath: join(tlsDir, `bind-${String(Math.random())}.json`),
    spawn
  });
  if (!started.ok) throw new Error(`the door did not open: ${started.reason}`);
  return { port: started.localPort, seen, spawn };
}

describe('R8', () => {
  it('R8: main’s start with no peer set forwards none; updatePocketDoor’s peer set lets them through, an update of the served set keeps it, an empty one shuts them', async () => {
    const door = await mainDoor({});
    try {
      expect((await ask(door.port, peerGet('/v1/hold'))).status).toBe(404);
      expect(door.seen).toEqual([]);
      bind.updatePocketDoor({ peer: [...PEERS] });
      await new Promise((resolve) => setTimeout(resolve, 30));
      expect((await ask(door.port, peerGet('/v1/hold?hub=&keys=0&list='))).status).toBe(200);
      expect(door.seen[0]).toMatchObject({ route: 'hold', method: 'GET', target: '/v1/hold?hub=&keys=0&list=', channel: client.id });
      expect(door.seen[0] !== undefined && isDoorPeerRequest(door.seen[0])).toBe(true);
      bind.updatePocketDoor({ routes: [...POCKET_ROUTE_IDS] });
      await new Promise((resolve) => setTimeout(resolve, 30));
      expect((await ask(door.port, peerGet('/v1/pull'))).status).toBe(200);
      bind.updatePocketDoor({ peer: [] });
      await new Promise((resolve) => setTimeout(resolve, 30));
      expect((await ask(door.port, peerGet('/v1/hold'))).status).toBe(404);
      expect(door.seen.map((r) => r.route)).toEqual(['hold', 'pull']);
      // A phone's route on the same door reads throughout.
      expect((await ask(door.port, peerGet('/v1/blocked'))).status).toBe(200);
    } finally {
      await bind.stopPocketDoor();
      bind.resetPocketDoorForTests();
    }
  });

  it('R8: a start that names the peer set forwards them from its first request', async () => {
    const door = await mainDoor({ peer: ['propose'] });
    try {
      expect((await ask(door.port, peerPost('/v1/propose', Buffer.from('{}')))).status).toBe(200);
      expect((await ask(door.port, peerGet('/v1/hold'))).status).toBe(404);
      expect(door.seen.map((r) => r.route)).toEqual(['propose']);
    } finally {
      await bind.stopPocketDoor();
      bind.resetPocketDoorForTests();
    }
  });
});

describe('R9', () => {
  it('R9: a propose over 4,096 bytes and an answer over 1 MiB are never forwarded to main, at their caps they are', async () => {
    const door = await mainDoor({ peer: [...PEERS] });
    try {
      expect((await ask(door.port, peerPost('/v1/propose', Buffer.alloc(4_097, 0x61)))).status).toBe(404);
      expect((await ask(door.port, peerPost('/v1/answer', Buffer.alloc(1_048_577, 0x61)))).status).toBe(404);
      expect(door.seen).toEqual([]);
      expect(door.spawn.doors[0]?.stats().refused.oversized).toBe(2);
      expect((await ask(door.port, peerPost('/v1/propose', Buffer.alloc(4_096, 0x61)))).status).toBe(200);
      expect((await ask(door.port, peerPost('/v1/answer', Buffer.alloc(1_048_576, 0x61)))).status).toBe(200);
      expect(door.seen.map((r) => r.route)).toEqual(['propose', 'answer']);
    } finally {
      await bind.stopPocketDoor();
      bind.resetPocketDoorForTests();
    }
  });
});

describe('R10', () => {
  it('R10: a forwarded peer POST main answers late is CUT, never 404; a late peer GET is a 404', async () => {
    const door = await mainDoor({ peer: [...PEERS], answerMs: 300, answer: () => new Promise<DoorAnswer>(() => undefined) });
    try {
      const write = await ask(door.port, peerPost('/v1/propose', Buffer.from('{"op":"free","key":"555"}')));
      expect(write.status).toBe(0);
      expect(write.closed).toBe(true);
      expect(write.bytes).toBe(0);
      expect(door.spawn.doors[0]?.stats().writesCut).toBe(1);
      const answerWrite = await ask(door.port, peerPost('/v1/answer', Buffer.from('{"answers":[]}')));
      expect(answerWrite.status).toBe(0);
      expect(door.spawn.doors[0]?.stats().writesCut).toBe(2);
      const read = await ask(door.port, peerGet('/v1/pull'));
      expect(read.status).toBe(404);
      expect(door.spawn.doors[0]?.stats().writesCut).toBe(2);
      expect(door.seen.map((r) => r.route)).toEqual(['propose', 'answer', 'pull']);
    } finally {
      await bind.stopPocketDoor();
      bind.resetPocketDoorForTests();
    }
  });
});

// ---------------------------------------------------------------------------
// R12 — 0.119.0's reader, the parent's own files
// ---------------------------------------------------------------------------

/** The parent tree (`68e59e0b`), the main session's built worktree; `P379_PARENT_CHECKOUT` names another. */
const PARENT = process.env['P379_PARENT_CHECKOUT'] ?? '/private/var/tmp/tortie-wt/wt-p379-parent';
const PARENT_SCOPE = join(PARENT, 'src/main/pocket/device-scope.ts');
const PARENT_PAIRING = join(PARENT, 'src/main/pocket/pairing.ts');
const parentHere = existsSync(PARENT_SCOPE) && existsSync(PARENT_PAIRING);

/** A held Orchestrator device, every field fixed, so its tuple is the same text at every tree. */
function orchestratorFields(level: 'read' | 'read-write'): PocketExecutionFields {
  const device: PocketPhoneFields = {
    id: 'c'.repeat(32),
    label: 'Laptop',
    signingKey: `MCowBQYDK2VwAyEA${'A'.repeat(43)}`,
    exchangeKey: `MCowBQYDK2VuAyEA${'B'.repeat(43)}`,
    clientKey: `MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE${'C'.repeat(86)}`,
    pushToken: '',
    pushEnvironment: '',
    scope: scopeOf(level, level === 'read' ? ORCH_READ : ORCH_WRITE)
  };
  return { ...BASE, phones: [device] };
}

/**
 * Recorded at the parent `68e59e0b` (`wt-p379-parent`, its own pairing.ts's
 * `pocketExecutionHash`) by this row's live half, sb.sh, 2026-12-03: the hash of
 * {@link orchestratorFields} at each level. Held here so the row still says what
 * 0.119.0 hashed once the parent's worktree is gone.
 */
const PARENT_ORCHESTRATOR_HASH = {
  read: '3446eda26335e4b1cf7e7ec662f4a800aa5014da09d96455cb35f14a85ba245d',
  'read-write': 'ed61258f3555b8ba0412465c17afa1d518a759f568ddd74be36ba770ede2148d'
} as const;

describe('R12', () => {
  it.skipIf(!parentHere)('R12: the parent’s own pocketDeviceScopeOf reads an Orchestrator scope whole, serves it Read alone, and its hash and lines agree', async () => {
    const parentScope = (await import(/* @vite-ignore */ PARENT_SCOPE)) as typeof import('../device-scope');
    const parentPairing = (await import(/* @vite-ignore */ PARENT_PAIRING)) as typeof import('../pairing');
    for (const level of ['read', 'read-write'] as const) {
      const scope = scopeOf(level, level === 'read' ? ORCH_READ : ORCH_WRITE);
      // Whole, every key as written: never dropped, never read as a phone.
      expect(parentScope.pocketDeviceScopeOf(scope)).toEqual(pocketDeviceScopeOf(scope));
      expect(parentScope.pocketDeviceScopeOf(scope)).toEqual(scope);
      // Served its level's phone routes alone, never wider: its peer ids are unknown there and never served.
      const served = parentScope.servedForDevice([...POCKET_ROUTE_IDS], scope);
      expect(served).toEqual(servedForDevice([...POCKET_ROUTE_IDS], scope));
      for (const id of PEERS) expect(served as readonly string[]).not.toContain(id);
      // The same tuple, the same text, the same hash.
      const fields = orchestratorFields(level);
      expect(parentPairing.canonicalPocketText(fields)).toBe(canonicalPocketText(fields));
      expect(parentPairing.pocketExecutionHash(fields)).toBe(pocketExecutionHash(fields));
      expect(parentPairing.pocketExecutionHash(fields)).toBe(PARENT_ORCHESTRATOR_HASH[level]);
      // A raise at the parent drops the peer routes, so a downgrade is never wider, and is not HEAD's raise.
      expect(parentScope.raisedScopeOf(scope).routes).toEqual(WRITE_SORTED);
    }
    // A Sessions door, invite and device: the parent's lines and hash, byte for byte.
    const tz = process.env['TZ'];
    try {
      process.env['TZ'] = 'America/New_York';
      const sessionsInvite: PocketInviteFields = {
        id: 'a'.repeat(32),
        project: P1,
        name: 'p1',
        level: 'read',
        routes: scopeRoutesFor('read'),
        agent: 'claude',
        end: Date.UTC(2027, 0, 14, 21, 2)
      };
      expect(parentPairing.shareLineOf(sessionsInvite)).toBe(shareLineOf(sessionsInvite));
      const sessionsFields: PocketExecutionFields = {
        ...BASE,
        phones: [{ ...(orchestratorFields('read').phones[0] as PocketPhoneFields), scope: scopeOf('read', READ_SORTED) }],
        invites: [sessionsInvite]
      };
      expect(parentPairing.describePocketDoor(sessionsFields)).toEqual(describePocketDoor(sessionsFields));
    } finally {
      if (tz === undefined) delete process.env['TZ'];
      else process.env['TZ'] = tz;
    }
  });

  it('R12: as recorded at the parent, the Orchestrator device’s tuple hashes to what 0.119.0 hashed', () => {
    for (const level of ['read', 'read-write'] as const) {
      expect(pocketExecutionHash(orchestratorFields(level))).toBe(PARENT_ORCHESTRATOR_HASH[level]);
    }
  });
});
