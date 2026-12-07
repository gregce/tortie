/**
 * A stored device held to one project and one level: its scope, where it is
 * kept, how it is hashed and drawn (Phase 377, build/p377/SPEC.md D1 to D7,
 * D16; §7.1 rows A1 to A11).
 *
 * THE MOCKS ARE `./pairing.test.ts`'s: `electron` with a reversible seal that
 * also CAPTURES the store's plaintext (so the bytes an older Tortie would read
 * are read here), and `../../log` as a recorder (so the warning words are read
 * and no value reaches a log call). Everything else is the shipping code.
 *
 * MOVED BY PHASE 378 (build/p378/SPEC.md D2, D15; §8.1, "rows A2, A4, A11
 * moved, named"): a scope holds FIVE keys since that phase, the stored routes
 * and the invite beside 377's three, so {@link scope} composes all five and
 * every row reads them. A2 holds the tuple's five elements and the two new
 * keys as hashed facts; A4 refuses 377's three-key scope and reads the two new
 * keys' rules; A11 reads "raising is not a subtraction; lowering by D15 (b)
 * is", where it read "changing its level is not". No other row's expectation
 * moved.
 */

import { generateKeyPairSync } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { PocketConfirmConsent, PocketExecutionFields, PocketPhoneFields, PocketStore } from '../pairing';
import type { Session } from '@shared/types';
import type { PocketDeviceScope } from '../device-scope';

let userData = '';
const MARKER = '--tortie-p377-test--';
/** Every plaintext the store's seal was handed, in order. */
const storePlaintexts: string[] = [];
/** Every log call, by level, with its arguments. */
const logCalls: { level: string; args: unknown[] }[] = [];

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => {
      if (text.startsWith('gmux-pocket-store-v1:')) storePlaintexts.push(text.slice('gmux-pocket-store-v1:'.length));
      return Buffer.from(`${MARKER}${text}`, 'utf8');
    },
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

const {
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  POCKET_EXECUTION_HASH_ALGORITHM,
  canonicalPocketText,
  confirmPocketDoor,
  describePocketDoor,
  isPocketSubtraction,
  narrowPocketDoor,
  newIdentity,
  pairFingerprint,
  pocketConfirmStatus,
  pocketExecutionHash,
  pocketStorePath,
  readPocketStore,
  writePocketStore
} = await import('../pairing');
const {
  POCKET_DEVICE_AGENT,
  POCKET_LEVEL_ROUTES,
  POCKET_SCOPE_PROJECT_MAX,
  loweredScopeOf,
  pocketDeviceScopeOf,
  projectInScope,
  scopeRoutesFor,
  servedForDevice,
  sessionInScope
} = await import('../device-scope');
const { sealText } = await import('../../config/seal');
const { confirmPath } = await import('../../config/confirm-record');
const { POCKET_ROUTES } = await import('../door/table');
const { LEGACY_ALLOWED_ROUTES } = await import('@shared/ipc/pocket');

const fixture = JSON.parse(
  readFileSync(join(__dirname, '../../../../build/p377/fixtures/parent-hash.json'), 'utf8')
) as {
  fields: PocketExecutionFields;
  hash: string;
  emptyHash: string;
  algorithm: string;
  textLength: number;
  text: string;
  lines: string[];
};

beforeEach(() => {
  userData = mkdtempSync(join(tmpdir(), 'p377-scope-'));
  storePlaintexts.length = 0;
  logCalls.length = 0;
});

afterEach(() => {
  rmSync(userData, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// A1 — the parent's hash, text and lines, byte for byte
// ---------------------------------------------------------------------------

describe('A1', () => {
  it('A1: a store with no scoped row hashes, reads and draws exactly as the parent fa76ffd4 did', () => {
    const fields = fixture.fields;
    expect(POCKET_EXECUTION_HASH_ALGORITHM).toBe(fixture.algorithm);
    expect(canonicalPocketText(fields)).toBe(fixture.text);
    expect(canonicalPocketText(fields).length).toBe(fixture.textLength);
    expect(pocketExecutionHash(fields)).toBe(fixture.hash);
    expect(fixture.hash).toBe('ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca');
    expect(describePocketDoor(fields).lines).toEqual(fixture.lines);
    expect(describePocketDoor(fields).hash).toBe(fixture.hash);
    expect(pocketExecutionHash({ ...fields, phones: [] })).toBe(fixture.emptyHash);
    expect(fixture.emptyHash).toBe('82727952298e2f78ed5d4ee87120a996754d5a666f5cc9dd05894b7892100f2d');
    // A phone row carrying `scope: undefined` (a row the reader or a spread made) is still the parent's tuple.
    const spelled = { ...fields, phones: fields.phones.map((p) => ({ ...p, scope: undefined })) };
    expect(pocketExecutionHash(spelled)).toBe(fixture.hash);
    expect(describePocketDoor(spelled).lines).toEqual(fixture.lines);
  });
});

// ---------------------------------------------------------------------------
// The world the rows below share
// ---------------------------------------------------------------------------

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
/** The invite a held device joined through (Phase 378, D2): 32 lowercase hex. */
const INVITE = '0123456789abcdef0123456789abcdef';

/** A held device's scope, all five keys since Phase 378 (D2): its level's routes, sorted, and the invite. */
function scope(level: 'read' | 'read-write', project = P1): PocketDeviceScope {
  return { project, level, agent: 'claude', routes: scopeRoutesFor(level), invite: INVITE };
}

/** A phone row of the fixture, held to `scope`. Every other field is the phone's own. */
function twin(phone: PocketPhoneFields, held: PocketDeviceScope): PocketPhoneFields {
  return { ...phone, scope: held };
}

const fx1 = fixture.fields.phones[0] as PocketPhoneFields;
const fx2 = fixture.fields.phones[1] as PocketPhoneFields;

/** A canonical P-256 SPKI, base64url: what the reader requires of every client key. */
function clientKey(): string {
  const { publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  return publicKey.export({ format: 'der', type: 'spki' }).toString('base64url');
}

function storedPhone(n: string): PocketPhoneFields {
  return {
    id: `p377row${n}`.padEnd(32, '0'),
    label: `Device ${n}`,
    signingKey: `sign-${n}`,
    exchangeKey: `xchg-${n}`,
    clientKey: clientKey(),
    pushToken: '',
    pushEnvironment: ''
  };
}

function storeOf(phones: readonly PocketPhoneFields[]): PocketStore {
  return {
    identity: newIdentity().sealed,
    phones,
    publicPort: 8443,
    tailnetFacts: null,
    bindAtLaunch: true,
    enabled: true,
    pushAlerts: false,
    deadPushTokens: [],
    nameConfirmed: null,
    allowedRoutes: null
  };
}

/** Seal `payload` as the store, exactly as the shipping writer frames it, with none of its rules. */
function plant(payload: Record<string, unknown>): void {
  const sealed = sealText('gmux-pocket-store-v1:', JSON.stringify(payload));
  if (sealed === undefined) throw new Error('p377: the test seal refused');
  mkdirSync(dirname(pocketStorePath()), { recursive: true });
  writeFileSync(pocketStorePath(), `${JSON.stringify({ version: 1, sealed }, null, 2)}\n`, 'utf8');
}

function bareStore(): Record<string, unknown> {
  return { ...storeOf([]) } as Record<string, unknown>;
}

function consentFor(fields: PocketExecutionFields): PocketConfirmConsent {
  const summary = describePocketDoor(fields);
  return { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: summary.lines, hashRead: summary.hash };
}

function session(over: Partial<Session>): Session {
  return {
    id: 's',
    name: 's',
    tmuxName: 's',
    projectPath: P1,
    cwd: P1,
    agent: 'claude',
    status: 'idle',
    createdAt: 0,
    ...over
  } as Session;
}

// ---------------------------------------------------------------------------
// A2 — the scope is hashed, and only where it is
// ---------------------------------------------------------------------------

describe('A2', () => {
  it('A2: a scoped twin hashes apart from the phone and from every twin that differs; row order and scope key order do not', () => {
    const base = fixture.fields;
    const held = { ...base, phones: [twin(fx1, scope('read')), fx2] };
    const hash = pocketExecutionHash(held);
    expect(hash).not.toBe(fixture.hash);
    // MOVED BY PHASE 378 (D2): the tuple appends all five keys, the stored routes and the invite with the three.
    expect(canonicalPocketText(held)).toContain(JSON.stringify([P1, 'read', 'claude', scopeRoutesFor('read'), INVITE]));
    const differing: PocketDeviceScope[] = [
      scope('read-write'),
      scope('read', `${P1}/`),
      scope('read', '/users/someone/p1'),
      scope('read', P2),
      // PHASE 378 (D2): the stored routes and the invite are hashed facts too.
      { ...scope('read'), routes: scopeRoutesFor('read-write') },
      { ...scope('read'), routes: [] },
      { ...scope('read'), invite: 'f'.repeat(32) }
    ];
    const seen = new Set([fixture.hash, hash]);
    for (const other of differing) {
      const h = pocketExecutionHash({ ...base, phones: [twin(fx1, other), fx2] });
      expect(seen.has(h)).toBe(false);
      seen.add(h);
    }
    // The same rows in another order are the same agreement.
    expect(pocketExecutionHash({ ...base, phones: [fx2, twin(fx1, scope('read'))] })).toBe(hash);
    // The same scope with its keys written in another order is the same agreement: the tuple is fixed.
    const shuffled = {
      routes: scopeRoutesFor('read'),
      invite: INVITE,
      agent: 'claude',
      level: 'read',
      project: P1
    } as unknown as PocketDeviceScope;
    expect(pocketExecutionHash({ ...base, phones: [twin(fx1, shuffled), fx2] })).toBe(hash);
    // The label does not move with a scope: it stays the same algorithm.
    expect(canonicalPocketText(held).startsWith(`${POCKET_EXECUTION_HASH_ALGORITHM}\n`)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// A3 — the lines
// ---------------------------------------------------------------------------

describe('A3', () => {
  it('A3: a scoped row is ONE line, at each level, in its sorted place, with no Alerts line', () => {
    const base = fixture.fields;
    const fp1 = pairFingerprint(fx1.signingKey, fx1.exchangeKey, fx1.clientKey);
    const fp2 = pairFingerprint(fx2.signingKey, fx2.exchangeKey, fx2.clientKey);
    expect(fp1).toBe('9d8a 3c1f 23f8 93b1 a61a 3ae7');
    const read = describePocketDoor({ ...base, phones: [twin(fx1, scope('read')), fx2] }).lines;
    expect(read).toEqual([
      ...fixture.lines.slice(0, 6),
      `Allows "Phone 1", key ${fp1}, to read the Claude Code sessions in ${P1}`,
      ...fixture.lines.slice(7)
    ]);
    // Phone 2 held at read-write, its token still in memory: its one line, and no Alerts line for it.
    const write = describePocketDoor({ ...base, phones: [fx1, twin(fx2, scope('read-write', P2))] }).lines;
    expect(write).toEqual([
      ...fixture.lines.slice(0, 7),
      `Allows "Phone 2", key ${fp2}, to read and write to the Claude Code sessions in ${P2}`
    ]);
    expect(write.some((l) => l.startsWith('Alerts for'))).toBe(false);
    // Sorted by id with the phones: the scoped row of the lower id is drawn first.
    const both = describePocketDoor({ ...base, phones: [fx2, twin(fx1, scope('read-write'))] }).lines;
    expect(both[6]).toBe(`Allows "Phone 1", key ${fp1}, to read and write to the Claude Code sessions in ${P1}`);
    expect(both[7]).toBe(fixture.lines[7]);
  });
});

// ---------------------------------------------------------------------------
// A4 — a scope is parsed whole or not at all
// ---------------------------------------------------------------------------

describe('A4', () => {
  it('A4: pocketDeviceScopeOf refuses every shape but the one, and accepts both levels at both bounds', () => {
    // MOVED BY PHASE 378 (D2): the one shape has five keys, the stored routes and the invite beside 377's three.
    const ok = { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE };
    const refused: unknown[] = [
      null,
      undefined,
      'claude',
      7,
      [P1, 'read', 'claude'],
      // 377's own three-key scope: no shipping store holds one (377 D16), and it no longer reads.
      { project: P1, level: 'read', agent: 'claude' },
      { level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE },
      { project: P1, agent: 'claude', routes: scopeRoutesFor('read'), invite: INVITE },
      { project: P1, level: 'read', routes: scopeRoutesFor('read'), invite: INVITE },
      { project: P1, level: 'read', agent: 'claude', invite: INVITE },
      { project: P1, level: 'read', agent: 'claude', routes: scopeRoutesFor('read') },
      { ...ok, routes: ['session', 'blocked'] },
      { ...ok, routes: ['blocked', 'blocked'] },
      { ...ok, routes: ['Blocked'] },
      { ...ok, routes: 'blocked' },
      { ...ok, routes: 'abcdefghijklmnopq'.split('').map((c) => `r${c}`) },
      { ...ok, invite: INVITE.toUpperCase() },
      { ...ok, invite: INVITE.slice(1) },
      { ...ok, invite: 7 },
      { ...ok, extra: 1 },
      { ...ok, agent: 'codex' },
      { ...ok, agent: 'Claude' },
      { ...ok, agent: 'claude ' },
      { ...ok, agent: 'shell' },
      // PHASE 380 (build/p380/SPEC.md D1, D2; moved on purpose): `'*'` is read
      // (below), but never beside a peer route, and no other spelling of it is.
      { ...ok, agent: '*', routes: scopeRoutesFor('read', 'orchestrator') },
      { ...ok, agent: '*', routes: [...scopeRoutesFor('read'), 'pull'].sort() },
      { ...ok, agent: ' *' },
      { ...ok, agent: '**' },
      { ...ok, agent: ['*'] },
      { ...ok, level: 'write' },
      { ...ok, level: 'read_write' },
      { ...ok, level: '' },
      { ...ok, level: 'Read' },
      { ...ok, project: 'Users/someone/p1' },
      { ...ok, project: '' },
      { ...ok, project: `${P1}\0x` },
      { ...ok, project: 7 },
      { ...ok, project: `/${'a'.repeat(POCKET_SCOPE_PROJECT_MAX)}` }
    ];
    for (const raw of refused) expect(pocketDeviceScopeOf(raw)).toBeNull();
    expect(POCKET_SCOPE_PROJECT_MAX).toBe(4096);
    expect(POCKET_DEVICE_AGENT).toBe('claude');
    for (const level of ['read', 'read-write'] as const) {
      for (const project of ['/', `/${'a'.repeat(POCKET_SCOPE_PROJECT_MAX - 1)}`]) {
        const routes = scopeRoutesFor(level);
        const read = pocketDeviceScopeOf({ agent: 'claude', level, project, routes, invite: INVITE });
        expect(read).toEqual({ project, level, agent: 'claude', routes, invite: INVITE });
        expect(Object.isFrozen(read)).toBe(true);
        // PHASE 380 (D1): an every-agent scope reads back with its literal.
        const every = pocketDeviceScopeOf({ agent: '*', level, project, routes, invite: INVITE });
        expect(every).toEqual({ project, level, agent: '*', routes, invite: INVITE });
      }
    }
  });
});

// ---------------------------------------------------------------------------
// A5, A6 — where a scoped row is kept on disk
// ---------------------------------------------------------------------------

describe('A5', () => {
  it('A5: a scoped row is written under scopedPhones alone, and read back with its scope, twice', () => {
    const a = storedPhone('a');
    const b = twin(storedPhone('b'), scope('read'));
    expect(writePocketStore(storeOf([a, b]))).toBe(true);
    const plain = JSON.parse(storePlaintexts[storePlaintexts.length - 1] ?? 'null') as Record<string, unknown>;
    expect(Object.keys(plain).slice(0, 3)).toEqual(['identity', 'phones', 'scopedPhones']);
    expect(plain['phones']).toEqual([a]);
    expect(JSON.stringify(plain['phones'])).not.toContain('scope');
    expect(plain['scopedPhones']).toEqual([b]);
    const first = readPocketStore();
    expect(first.sealKnown).toBe(true);
    expect(first.droppedPhones).toBe(0);
    expect(first.store?.phones).toEqual([a, b]);
    expect(first.store?.phones[1]?.scope).toEqual(scope('read'));
    // The relaunch: a fresh read of the same file is the same store.
    const second = readPocketStore();
    expect(second.store).toEqual(first.store);
    // And writing what was read writes the same bytes again: nothing a caller keeps moves the scope.
    expect(writePocketStore(second.store as PocketStore)).toBe(true);
    expect(storePlaintexts[storePlaintexts.length - 1]).toBe(storePlaintexts[storePlaintexts.length - 2]);
  });
});

describe('A6', () => {
  it('A6: a store of phones alone is sealed as JSON.stringify(store), byte for byte, with no scopedPhones', () => {
    const store = storeOf([storedPhone('a'), storedPhone('b')]);
    expect(writePocketStore(store)).toBe(true);
    const plain = storePlaintexts[storePlaintexts.length - 1];
    expect(plain).toBe(JSON.stringify(store));
    expect(plain).not.toContain('scopedPhones');
    // No phones at all, too.
    const empty = storeOf([]);
    expect(writePocketStore(empty)).toBe(true);
    expect(storePlaintexts[storePlaintexts.length - 1]).toBe(JSON.stringify(empty));
  });
});

// ---------------------------------------------------------------------------
// A7 — every bad row is dropped whole, with a word and no value
// ---------------------------------------------------------------------------

describe('A7', () => {
  it('A7: dropped whole: a scope under phones, a bad scope, a token, a repeated id or client key, a bad row', () => {
    const a = storedPhone('a');
    const b = storedPhone('b');
    const c = storedPhone('c');
    const d = storedPhone('d');
    const e = storedPhone('e');
    const good = storedPhone('g');
    const later = storedPhone('l');
    plant({
      ...bareStore(),
      phones: [a, { ...b, scope: scope('read') }],
      scopedPhones: [
        { ...c, scope: { ...scope('read'), agent: 'codex' } },
        { ...d, scope: scope('read'), pushToken: 'ab'.repeat(32), pushEnvironment: 'development' },
        { ...storedPhone('x'), id: a.id, scope: scope('read') },
        { ...storedPhone('y'), clientKey: a.clientKey, scope: scope('read') },
        { ...good, scope: scope('read-write') },
        { ...later, id: good.id, scope: scope('read') },
        { ...e, clientKey: 'not-a-key', scope: scope('read') },
        'a string',
        { ...storedPhone('z') }
      ]
    });
    const read = readPocketStore();
    expect(read.sealKnown).toBe(true);
    // Only the phones list counts: one phone row (b, which carried a scope) dropped.
    expect(read.droppedPhones).toBe(1);
    expect(read.store?.phones).toEqual([a, { ...good, scope: scope('read-write') }]);
    const warns = logCalls.filter((c) => c.level === 'warn').map((c) => c.args);
    expect(warns).toEqual([
      ['a held device row was dropped: scope'],
      ['a held device row was dropped: push'],
      ['a held device row was dropped: repeat'],
      ['a held device row was dropped: repeat'],
      ['a held device row was dropped: repeat'],
      ['a held device row was dropped: row'],
      ['a held device row was dropped: row'],
      ['a held device row was dropped: scope']
    ]);
    // No value reaches any log call: no folder, label, id or key.
    const logged = JSON.stringify(logCalls);
    for (const value of [P1, a.id, good.id, 'Device', a.clientKey, good.clientKey, 'sign-', 'xchg-', 'abab']) {
      expect(logged).not.toContain(value);
    }
  });

  it('A7: scopedPhones that is not an array reads as no scoped row, and a store with none logs nothing', () => {
    plant({ ...bareStore(), phones: [storedPhone('a')], scopedPhones: { 0: 'x' } });
    expect(readPocketStore().store?.phones.length).toBe(1);
    plant({ ...bareStore(), phones: [storedPhone('a')] });
    expect(readPocketStore().store?.phones.length).toBe(1);
    expect(logCalls).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// A8, A9 — the levels are one list each, and a device is served their intersection
// ---------------------------------------------------------------------------

const NO_LEVEL = ['pair', 'start', 'end', 'remove', 'rename'];

describe('A8', () => {
  it('A8: the two level lists are exactly the decision, frozen, and every route in the table has a decided level', () => {
    expect(POCKET_LEVEL_ROUTES).toEqual({
      read: ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'],
      'read-write': ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'choose', 'say', 'keys', 'paste']
    });
    expect(Object.keys(POCKET_LEVEL_ROUTES)).toEqual(['read', 'read-write']);
    expect(Object.isFrozen(POCKET_LEVEL_ROUTES)).toBe(true);
    expect(Object.isFrozen(POCKET_LEVEL_ROUTES.read)).toBe(true);
    expect(Object.isFrozen(POCKET_LEVEL_ROUTES['read-write'])).toBe(true);
    const read = new Set<string>(POCKET_LEVEL_ROUTES.read);
    const write = new Set<string>(POCKET_LEVEL_ROUTES['read-write']);
    for (const route of POCKET_ROUTES) {
      // A route added to the table is red here until a person decides its level.
      const decided = read.has(route.id) || write.has(route.id) || NO_LEVEL.includes(route.id);
      expect(decided, `${route.id} has no decided level`).toBe(true);
      if (route.signed && route.reads) {
        expect(read.has(route.id), `${route.id} is a signed read`).toBe(true);
        expect(write.has(route.id), `${route.id} is a signed read`).toBe(true);
      }
      if (!route.reads) {
        expect(read.has(route.id), `${route.id} is a write`).toBe(false);
        expect(write.has(route.id), `${route.id}`).toBe(['choose', 'say', 'keys', 'paste'].includes(route.id));
      }
    }
    expect(read.has('pair') || write.has('pair')).toBe(false);
  });
});

describe('A9', () => {
  it('A9: servedForDevice hands a phone the door’s own array, and a level the door’s set narrowed in its order', () => {
    const door = POCKET_ROUTES.map((r) => r.id);
    expect(servedForDevice(door, undefined)).toBe(door);
    expect(servedForDevice(door, scope('read'))).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
    expect(servedForDevice(door, scope('read-write'))).toEqual([
      'blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'choose', 'say', 'keys', 'paste'
    ]);
    expect(Object.isFrozen(servedForDevice(door, scope('read')))).toBe(true);
    // The door's order, not the level's: a door that lists them backwards is answered backwards.
    expect(servedForDevice([...door].reverse(), scope('read'))).toEqual(
      ['scrollback', 'screen', 'sessions', 'turns', 'session', 'blocked']
    );
    // The eleven a 0.111.x Mac serves: no paste, so a read-write device gets no paste.
    const eleven = [...LEGACY_ALLOWED_ROUTES];
    const narrowed = servedForDevice(eleven, scope('read-write'));
    expect(narrowed).not.toContain('paste');
    expect([...narrowed].sort()).toEqual(['blocked', 'choose', 'keys', 'say', 'screen', 'scrollback', 'session', 'sessions', 'turns']);
    // Never wider: a door serving nothing serves a device nothing.
    expect(servedForDevice([], scope('read-write'))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// A10 — which sessions and projects are inside a scope
// ---------------------------------------------------------------------------

describe('A10', () => {
  it('A10: sessionInScope is Claude Code, this Mac, this folder by ===; projectInScope this folder on this Mac', () => {
    const held = scope('read');
    expect(sessionInScope(session({}), held)).toBe(true);
    const out: Partial<Session>[] = [
      { agent: 'shell' },
      { agent: 'codex' },
      { projectPath: P2 },
      { machine: { id: 'm1', label: 'far' } as Session['machine'] },
      { machineGone: { label: 'far', lastStatus: 'exited', lastSeenAt: 0, forgottenAt: 0 } as Session['machineGone'] },
      { projectPath: `${P1}/` },
      { projectPath: '/users/someone/p1' },
      { projectPath: '/Users/someone/p1/../p1' }
    ];
    for (const over of out) expect(sessionInScope(session(over), held), JSON.stringify(over)).toBe(false);
    // The folder, not the cwd: a session started in a subfolder of the project is in it.
    expect(sessionInScope(session({ cwd: `${P1}/sub` }), held)).toBe(true);
    expect(projectInScope({ path: P1 }, held)).toBe(true);
    expect(projectInScope({ path: P1, machineId: 'local' }, held)).toBe(true);
    expect(projectInScope({ path: P1, machineId: 'm1' }, held)).toBe(false);
    expect(projectInScope({ path: P2 }, held)).toBe(false);
    expect(projectInScope({ path: `${P1}/` }, held)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// A11 — taking a scoped row away is a subtraction; changing it is not
// ---------------------------------------------------------------------------

describe('A11', () => {
  it('A11: removing a scoped row narrows a confirmed door with no press; raising its level asks again, lowering it does not', () => {
    const b = twin(fx2, scope('read'));
    const before: PocketExecutionFields = { ...fixture.fields, phones: [fx1, { ...b, pushToken: '', pushEnvironment: '' }] };
    const gone: PocketExecutionFields = { ...before, phones: [fx1] };
    expect(isPocketSubtraction(before, gone)).toBe(true);
    confirmPocketDoor(before, consentFor(before));
    expect(pocketConfirmStatus(before).state).toBe('confirmed');
    const record = narrowPocketDoor(before, gone);
    expect(record?.hash).toBe(pocketExecutionHash(gone));
    expect(pocketConfirmStatus(gone).state).toBe('confirmed');
    // A level raised, or a folder moved, is not one thing taken away.
    confirmPocketDoor(before, consentFor(before));
    const recorded = readFileSync(confirmPath(), 'utf8');
    for (const moved of [scope('read-write'), scope('read', P2)]) {
      const after: PocketExecutionFields = { ...before, phones: [fx1, { ...before.phones[1]!, scope: moved }] };
      expect(isPocketSubtraction(before, after)).toBe(false);
      expect(narrowPocketDoor(before, after)).toBeNull();
      expect(pocketConfirmStatus(after).state).toBe('changed');
    }
    // A scope taken off (a scoped device made a phone) is wider, never a subtraction.
    const widened: PocketExecutionFields = { ...before, phones: [fx1, { ...fx2, pushToken: '', pushEnvironment: '' }] };
    expect(isPocketSubtraction(before, widened)).toBe(false);
    expect(readFileSync(confirmPath(), 'utf8')).toBe(recorded);
    // MOVED BY PHASE 378 (D15 b): LOWERING is a subtraction. Read and write down to
    // Read, its stored routes narrowed to the read list, narrows with no press;
    // a lowering that keeps its read-and-write routes, or moves anything else, does not.
    const rw: PocketExecutionFields = {
      ...fixture.fields,
      phones: [fx1, { ...twin(fx2, scope('read-write')), pushToken: '', pushEnvironment: '' }]
    };
    const lowered: PocketExecutionFields = {
      ...rw,
      phones: [fx1, { ...rw.phones[1]!, scope: loweredScopeOf(scope('read-write')) }]
    };
    expect(lowered.phones[1]?.scope).toEqual(scope('read'));
    const kept: PocketExecutionFields = {
      ...rw,
      phones: [fx1, { ...rw.phones[1]!, scope: { ...scope('read-write'), level: 'read' } }]
    };
    expect(isPocketSubtraction(rw, lowered)).toBe(true);
    expect(isPocketSubtraction(rw, kept)).toBe(false);
    expect(isPocketSubtraction(lowered, rw)).toBe(false);
    confirmPocketDoor(rw, consentFor(rw));
    expect(narrowPocketDoor(rw, kept)).toBeNull();
    expect(narrowPocketDoor(rw, lowered)?.hash).toBe(pocketExecutionHash(lowered));
    expect(pocketConfirmStatus(lowered).state).toBe('confirmed');
  });
});
