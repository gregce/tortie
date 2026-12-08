/**
 * The owner's invite (Phase 378, build/p378/SPEC.md D1 to D17; §8.1 rows A1 to
 * A18): a share line hashed into the door, a one-use secret sealed in the
 * store, the join written by fulfil() with no press, and the door put back by
 * a Cancel.
 *
 * THE MOCKS ARE `./p377-scope-store.test.ts`'s: `electron` with a reversible
 * seal that also CAPTURES the store's plaintext, and `../../log` as a
 * recorder. `node:crypto` is the real one but for `randomBytes(12)`, the IV of
 * a seal, which row A18 alone fixes, to hold `./door-crypto.ts` to the bytes
 * the parent recorded.
 *
 * THE JOINING MAC IS WRITTEN OUT BY HAND, as `./pairing.test.ts` writes its
 * phone: the share infos, the seal, the proof and the link are spelled here
 * from the SPEC's wire format, never from the module under test, so a test
 * that passed would not only prove the module agrees with itself.
 */

import {
  createCipheriv,
  createHash,
  generateKeyPairSync,
  hkdfSync,
  sign as signWith,
  type KeyObject
} from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type {
  PocketExecutionFields,
  PocketIdentity,
  PocketPhoneFields,
  PocketSealedPresentation,
  PocketStore
} from '../pairing';
import type { PocketInviteFields, PocketInvites as PocketInvitesClass, PocketStoredInvite } from '../invites';
import type { PocketDeviceScope } from '../device-scope';

let userData = '';
const MARKER = '--tortie-p378-test--';
/** Every plaintext the store's seal was handed, in order. */
const storePlaintexts: string[] = [];
/** Every log call, by level, with its arguments. */
const logCalls: { level: string; args: unknown[] }[] = [];
/** Row A18 alone: the IV a seal is handed, fixed while set. */
let fixedIv: Buffer | null = null;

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

vi.mock('node:crypto', async (importOriginal) => {
  const real = await importOriginal<typeof import('node:crypto')>();
  const randomBytes = ((size: number, cb?: unknown) =>
    fixedIv !== null && size === 12 && cb === undefined
      ? Buffer.from(fixedIv)
      : (real.randomBytes as (n: number, c?: unknown) => Buffer)(size, cb)) as typeof real.randomBytes;
  return { ...real, randomBytes, default: { ...real, randomBytes } };
});

const pairing = await import('../pairing');
const {
  EMPTY_POCKET_FIELDS,
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  POCKET_EXECUTION_HASH_ALGORITHM,
  PocketPairing,
  canonicalPocketText,
  confirmPocketDoor,
  describePocketDoor,
  devicesWithScope,
  fieldsWithInvite,
  fulfilPocketDoor,
  inviteFieldsOf,
  isPocketFulfilment,
  isPocketSubtraction,
  joinedDeviceOf,
  narrowPocketDoor,
  newIdentity,
  phoneIdOf,
  pocketConfirmStatus,
  pocketExecutionHash,
  pocketStorePath,
  readPocketStore,
  restorePocketRecord,
  shareLineOf,
  writePocketStore
} = pairing;
const invitesMod = await import('../invites');
const { PocketInvites, POCKET_INVITE_MS, POCKET_INVITE_SKEW_MS, POCKET_RESERVE_MS, joinLinkOf } = invitesMod;
const crypto = await import('../door-crypto');
const scopeMod = await import('../device-scope');
const { POCKET_LEVEL_ROUTES, loweredScopeOf, pocketDeviceScopeOf, raisedScopeOf, scopeRoutesFor, servedForDevice } =
  scopeMod;
const { sealText } = await import('../../config/seal');
const { confirmPath } = await import('../../config/confirm-record');
const { DOOR_PINS_MAX } = await import('../door/wire');
const { POCKET_ROUTE_IDS } = await import('@shared/ipc/pocket');
const { createPocketHandler } = await import('../server');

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
  userData = mkdtempSync(join(tmpdir(), 'p378-invite-'));
  storePlaintexts.length = 0;
  logCalls.length = 0;
  fixedIv = null;
});

afterEach(() => {
  rmSync(userData, { recursive: true, force: true });
  fixedIv = null;
});

// ---------------------------------------------------------------------------
// The world the rows share, spelled by hand
// ---------------------------------------------------------------------------

const P1 = '/Users/someone/p1';
const P2 = '/Users/someone/p2';
const NAME = 'mac.tail00000.ts.net';
/** A fixed clock: 2027-01-14 16:02:15 in New York, a Thursday. */
const NOW = Date.UTC(2027, 0, 14, 21, 2, 15);
const READ_SORTED = ['blocked', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
const WRITE_SORTED = ['blocked', 'choose', 'keys', 'paste', 'say', 'screen', 'scrollback', 'session', 'sessions', 'turns'];
const PIN = createHash('sha256').update('p378-a-door-key').digest('base64url');

const BASE: PocketExecutionFields = {
  funnelProgram: '/Applications/Tailscale.app/Contents/MacOS/Tailscale',
  tailnet: 'example.github',
  publicName: NAME,
  publicPort: 8443,
  bindAtLaunch: true,
  routes: POCKET_ROUTE_IDS,
  phones: [],
  pushAlerts: false
};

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

/** A phone row, as the pairing makes one. */
function phoneRow(mac: FakeMac): PocketPhoneFields {
  return {
    id: phoneIdOf(mac.signPublic),
    label: mac.label,
    signingKey: mac.signPublic,
    exchangeKey: mac.exchangePublic,
    clientKey: mac.clientPublic,
    pushToken: '',
    pushEnvironment: ''
  };
}

interface PresentOptions {
  /** The two HKDF infos, the seal's and the challenge's; the share's by default. */
  infos?: { seal: string; challenge: string };
  extra?: Record<string, unknown>;
  signer?: KeyObject;
  outerEk?: string;
  /** Drop a key from the inner JSON. */
  without?: string;
}

const SHARE = { seal: 'tortie-share-pair-v1', challenge: 'tortie-share-challenge-v1' };
const PHONE = { seal: 'tortie-pocket-pair-v1', challenge: 'tortie-pocket-challenge-v1' };

/** A window's challenge, spelled by the test. */
function challengeOf(secretB64u: string, info: string): string {
  return b64u(Buffer.from(hkdfSync('sha256', Buffer.from(secretB64u, 'base64url'), Buffer.alloc(0), info, 32)));
}

/**
 * `POST /pair`'s body, spelled by the test from the SPEC: the inner JSON with
 * sorted keys, AES-256-GCM under HKDF(ps, info.seal), an Ed25519 signature over
 * "tortie-pocket-present-v1\n<challenge>\n<iv>\n<ct>\n<tag>".
 */
function presentationOf(secretB64u: string, mac: FakeMac, options: PresentOptions = {}): PocketSealedPresentation {
  const infos = options.infos ?? SHARE;
  const key = Buffer.from(hkdfSync('sha256', Buffer.from(secretB64u, 'base64url'), Buffer.alloc(0), infos.seal, 32));
  const iv = Buffer.from(createHash('sha256').update(`iv-${mac.signPublic}-${String(Math.random())}`).digest().subarray(0, 12));
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const inner: Record<string, unknown> = {
    ck: mac.clientPublic,
    ek: mac.signPublic,
    label: mac.label,
    xk: mac.exchangePublic,
    ...(options.extra ?? {})
  };
  if (options.without !== undefined) delete inner[options.without];
  const sorted = Object.fromEntries(Object.keys(inner).sort().map((k) => [k, inner[k]]));
  const ct = Buffer.concat([cipher.update(JSON.stringify(sorted), 'utf8'), cipher.final()]);
  const sealed = { iv: b64u(iv), ct: b64u(ct), tag: b64u(cipher.getAuthTag()) };
  const proof = ['tortie-pocket-present-v1', challengeOf(secretB64u, infos.challenge), sealed.iv, sealed.ct, sealed.tag].join(
    '\n'
  );
  const sig = b64u(signWith(null, Buffer.from(proof, 'utf8'), options.signer ?? mac.sign));
  return { ...sealed, ek: options.outerEk ?? mac.signPublic, sig };
}

/** The link's `ps`, read off it as the second Mac's parser would. */
function secretOfLink(link: string): string {
  const url = new URL(link);
  const ps = url.searchParams.get('ps');
  if (ps === null) throw new Error('no ps');
  return ps;
}

function consentFor(fields: PocketExecutionFields): {
  acknowledgement: typeof POCKET_CONFIRM_ACKNOWLEDGEMENT;
  linesRead: readonly string[];
  hashRead: string;
} {
  const summary = describePocketDoor(fields);
  return { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: summary.lines, hashRead: summary.hash };
}

/** A made-up invite's hashed facts: never minted, for the pure rows. */
function inviteFields(over: Partial<PocketInviteFields> = {}): PocketInviteFields {
  return {
    id: 'a'.repeat(32),
    project: P1,
    name: 'p1',
    level: 'read',
    routes: scopeRoutesFor('read'),
    agent: 'claude',
    end: Date.UTC(2027, 0, 15, 21, 2),
    ...over
  };
}

/** A held device's scope over an invite: its folder, the level, Claude Code, the level's sorted routes. */
function heldScope(level: 'read' | 'read-write', over: Partial<PocketDeviceScope> = {}): PocketDeviceScope {
  return {
    project: P1,
    level,
    agent: 'claude',
    routes: scopeRoutesFor(level),
    invite: 'a'.repeat(32),
    ...over
  };
}

/**
 * THE HOST, as small as the invites need: the store held in memory and sealed
 * through the shipping writer, fields that sweep first as the host's do, a
 * door confirmed over them, and a certificate that is the client key's own
 * base64url (public, as the real one is).
 */
interface Host {
  invites: PocketInvitesClass;
  store(): PocketStore;
  fields(): PocketExecutionFields;
  rawFields(): PocketExecutionFields;
  identity: PocketIdentity;
  clock: { now: number };
  failWrites: { on: boolean };
  pin: { value: string | null };
  certs: string[];
  phoneWindow: InstanceType<typeof PocketPairing>;
}

function certOf(clientKey: string): string {
  return b64u(Buffer.from(`cert:${clientKey}`, 'utf8'));
}

function host(over: { phones?: readonly PocketPhoneFields[]; seed?: PocketStore; confirm?: boolean } = {}): Host {
  const minted = newIdentity();
  let store: PocketStore = over.seed ?? {
    identity: minted.sealed,
    phones: [...(over.phones ?? [])],
    publicPort: 8443,
    tailnetFacts: { funnelProgram: BASE.funnelProgram, tailnet: BASE.tailnet, publicName: NAME },
    bindAtLaunch: true,
    enabled: true,
    pushAlerts: false,
    deadPushTokens: [],
    nameConfirmed: null,
    allowedRoutes: null
  };
  if (over.seed === undefined) expect(writePocketStore(store)).toBe(true);
  const identity = pairing.openIdentity(store.identity);
  const clock = { now: NOW };
  const failWrites = { on: false };
  const pin = { value: PIN as string | null };
  const certs: string[] = [];
  const rawFields = (): PocketExecutionFields => ({
    ...BASE,
    phones: store.phones,
    invites: (store.invites ?? []).map((i) => inviteFieldsOf(i))
  });
  // The host's own fields sweep first (D13), as `PocketHost.fields()` does.
  const invites: PocketInvitesClass = new PocketInvites({
    fields: () => {
      invites.sweep();
      return rawFields();
    },
    identity: () => identity,
    store: () => store,
    writeStore: (next) => {
      if (failWrites.on) return false;
      if (!writePocketStore(next)) return false;
      store = next;
      return true;
    },
    publicKeyPin: () => pin.value,
    issueCertificate: (clientKey) => {
      const cert = certOf(clientKey);
      certs.push(cert);
      return cert;
    },
    now: () => clock.now
  });
  const phoneWindow = new PocketPairing({
    identity: () => identity,
    fieldsNow: () => rawFields(),
    savePhones: (phones) => {
      const next = { ...store, phones: [...phones] };
      if (!writePocketStore(next)) return false;
      store = next;
      return true;
    },
    publicKeyPin: () => pin.value,
    issueCertificate: (clientKey) => certOf(clientKey),
    now: () => clock.now
  });
  if (over.confirm !== false) expect(confirmPocketDoor(rawFields(), consentFor(rawFields()))).not.toBeNull();
  return {
    invites,
    store: () => store,
    fields: () => {
      invites.sweep();
      return rawFields();
    },
    rawFields,
    identity,
    clock,
    failWrites,
    pin,
    certs,
    phoneWindow
  };
}

/** Share `folder` through the invites as the sheet does: draft, the line and hash shown, the press. */
function share(h: Host, folder = P1, name = 'p1'): { link: string; invite: string } {
  const drafted = h.invites.draft(folder, name);
  if ('refusal' in drafted) throw new Error(`share refused: ${drafted.refusal}`);
  const shown = describePocketDoor(fieldsWithInvite(h.fields(), drafted.invite));
  const made = h.invites.confirm({ draft: drafted.draft, linesRead: shown.lines, hashRead: shown.hash });
  if ('refusal' in made) throw new Error(`share refused: ${made.refusal}`);
  return made;
}

function recordFile(): string {
  return readFileSync(confirmPath(), 'utf8');
}

// ---------------------------------------------------------------------------
// A1 — a door with no invite hashes exactly as the parent did
// ---------------------------------------------------------------------------

describe('A1', () => {
  it('A1: 377’s fixture fields with invites: [] hash to ad177978… and their canonical text holds no invites row', () => {
    const fields = { ...fixture.fields, invites: [] } as PocketExecutionFields;
    expect(POCKET_EXECUTION_HASH_ALGORITHM).toBe('sha256-pocket-exec-v3');
    expect(pocketExecutionHash(fields)).toBe('ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca');
    expect(canonicalPocketText(fields)).toBe(fixture.text);
    expect(canonicalPocketText(fields)).not.toContain('invites');
    expect(describePocketDoor(fields).lines).toEqual(fixture.lines);
    // No field at all is the same agreement as an empty list.
    expect(pocketExecutionHash(fixture.fields)).toBe(fixture.hash);
    expect(pocketExecutionHash({ ...fields, phones: [] })).toBe(
      '82727952298e2f78ed5d4ee87120a996754d5a666f5cc9dd05894b7892100f2d'
    );
    expect(EMPTY_POCKET_FIELDS.invites).toEqual([]);
    expect(canonicalPocketText(EMPTY_POCKET_FIELDS)).not.toContain('invites');
  });
});

// ---------------------------------------------------------------------------
// A2 — an invite is a slot in the hash, and never its secret
// ---------------------------------------------------------------------------

describe('A2', () => {
  it('A2: an open invite moves the hash as exactly D4’s row; its secret is in no text and no line; order does not count', () => {
    const base = { ...fixture.fields, invites: [] } as PocketExecutionFields;
    const one = inviteFields();
    const secret = b64u(Buffer.from('p378-A2-secret!!'));
    const withSecret = { ...one, secret, beforeShare: null } as unknown as PocketInviteFields;
    const held: PocketExecutionFields = { ...base, invites: [withSecret] };
    expect(pocketExecutionHash(held)).not.toBe(fixture.hash);
    expect(pocketExecutionHash(held)).toBe(pocketExecutionHash({ ...base, invites: [one] }));
    const rows = JSON.parse(canonicalPocketText(held).split('\n')[1] ?? '[]') as [string, unknown][];
    expect(rows.map(([k]) => k)).toEqual([
      'id',
      'bindAtLaunch',
      'funnelProgram',
      'invites',
      'phones',
      'publicName',
      'publicPort',
      'pushAlerts',
      'routes',
      'tailnet'
    ]);
    expect(rows.find(([k]) => k === 'invites')?.[1]).toEqual([
      ['invite-v1', one.id, P1, 'p1', 'read', READ_SORTED, 'claude', one.end]
    ]);
    const hex = Buffer.from(secret, 'base64url').toString('hex');
    for (const text of [canonicalPocketText(held), ...describePocketDoor(held).lines]) {
      expect(text).not.toContain(secret);
      expect(text).not.toContain(hex);
    }
    const two = inviteFields({ id: 'b'.repeat(32), project: P2, name: 'p2' });
    expect(pocketExecutionHash({ ...base, invites: [one, two] })).toBe(pocketExecutionHash({ ...base, invites: [two, one] }));
    // Each fact the press read is in the agreement.
    const moved: Partial<PocketInviteFields>[] = [
      { project: P2 },
      { name: 'other' },
      { end: one.end + 60_000 },
      { routes: scopeRoutesFor('read-write') },
      { id: 'c'.repeat(32) }
    ];
    const seen = new Set([pocketExecutionHash({ ...base, invites: [one] })]);
    for (const m of moved) {
      const h = pocketExecutionHash({ ...base, invites: [{ ...one, ...m }] });
      expect(seen.has(h), JSON.stringify(m)).toBe(false);
      seen.add(h);
    }
  });
});

// ---------------------------------------------------------------------------
// A3 — the share line
// ---------------------------------------------------------------------------

describe('A3', () => {
  it('A3: D3’s line, exactly, in two time zones’ local reading, and the minute shown is the minute stored', () => {
    const tz = process.env['TZ'];
    try {
      const invite = inviteFields({ end: Date.UTC(2027, 0, 14, 21, 2) });
      process.env['TZ'] = 'America/New_York';
      expect(shareLineOf(invite)).toBe(
        'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).'
      );
      process.env['TZ'] = 'Asia/Tokyo';
      expect(shareLineOf(invite)).toBe(
        'Lets the first Mac that opens your link before Fri 06:02 read your Claude Code sessions of p1 (/Users/someone/p1).'
      );
      // The line is drawn after the device lines, one per invite.
      process.env['TZ'] = 'America/New_York';
      const lines = describePocketDoor({ ...BASE, invites: [invite] }).lines;
      expect(lines[lines.length - 1]).toBe(shareLineOf(invite));
      expect(lines[lines.length - 2]).toBe('Allows no phone yet');
      // A press at 16:02:15 makes an end minute exactly: the line says the minute nothing is let in at.
      const h = host();
      const drafted = h.invites.draft(P1, 'p1');
      if ('refusal' in drafted) throw new Error(drafted.refusal);
      expect(drafted.invite.end % 60_000).toBe(0);
      expect(drafted.invite.end).toBe(Date.UTC(2027, 0, 15, 21, 2));
      expect(drafted.invite.end).toBeLessThanOrEqual(NOW + POCKET_INVITE_MS);
      expect(shareLineOf(drafted.invite)).toContain('before Fri 16:02 ');
    } finally {
      if (tz === undefined) delete process.env['TZ'];
      else process.env['TZ'] = tz;
    }
  });
});

// ---------------------------------------------------------------------------
// A4 — the scope, whole or not at all
// ---------------------------------------------------------------------------

describe('A4', () => {
  it('A4: pocketDeviceScopeOf reads D2’s five keys; 377’s three-key scope, 17 routes, a repeat and a bad invite are refused', () => {
    const ok = { project: P1, level: 'read', agent: 'claude', routes: READ_SORTED, invite: 'a'.repeat(32) };
    const refused: unknown[] = [
      { project: P1, level: 'read', agent: 'claude' },
      { ...ok, extra: 1 },
      { project: P1, level: 'read', agent: 'claude', routes: READ_SORTED },
      { project: P1, level: 'read', agent: 'claude', invite: 'a'.repeat(32) },
      { ...ok, routes: Array.from({ length: 17 }, (_, i) => `r${'abcdefghijklmnopq'[i] ?? 'z'}`).map((r) => r.replace(/\d/g, '')) },
      { ...ok, routes: ['blocked', 'blocked'] },
      { ...ok, routes: ['session', 'blocked'] },
      { ...ok, routes: ['Blocked'] },
      { ...ok, routes: ['block3d'] },
      { ...ok, routes: ['a'.repeat(17)] },
      { ...ok, routes: 'blocked' },
      { ...ok, routes: [7] },
      { ...ok, invite: 'a'.repeat(31) },
      { ...ok, invite: 'A'.repeat(32) },
      { ...ok, invite: 'g'.repeat(32) },
      { ...ok, invite: 7 },
      { ...ok, agent: 'codex' },
      { ...ok, level: 'write' },
      { ...ok, project: 'Users/someone/p1' }
    ];
    for (const raw of refused) expect(pocketDeviceScopeOf(raw), JSON.stringify(raw)).toBeNull();
    const sixteen = 'abcdefghijklmnop'.split('').map((c) => `r${c}`);
    for (const level of ['read', 'read-write'] as const) {
      for (const routes of [READ_SORTED, WRITE_SORTED, [], sixteen]) {
        const read = pocketDeviceScopeOf({ ...ok, level, routes });
        expect(read).toEqual({ project: P1, level, agent: 'claude', routes, invite: 'a'.repeat(32) });
        expect(Object.isFrozen(read)).toBe(true);
        expect(Object.isFrozen(read?.routes)).toBe(true);
      }
    }
    // The scopes a press writes are scopes the reader takes back.
    for (const s of [loweredScopeOf(heldScope('read-write')), raisedScopeOf(heldScope('read'))]) {
      expect(pocketDeviceScopeOf(JSON.parse(JSON.stringify(s)))).toEqual(s);
    }
    expect(loweredScopeOf(heldScope('read-write')).routes).toEqual(READ_SORTED);
    expect(raisedScopeOf(heldScope('read')).routes).toEqual(WRITE_SORTED);
  });
});

// ---------------------------------------------------------------------------
// A5 — served: the door's set, the level's list and the stored copy
// ---------------------------------------------------------------------------

describe('A5', () => {
  it('A5: servedForDevice is the three-way intersection, in the door’s order; a route the press never read waits', () => {
    const door = [...POCKET_ROUTE_IDS];
    expect(servedForDevice(door, undefined)).toBe(door);
    expect(servedForDevice(door, heldScope('read'))).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
    // A level whose list grew after the press: the device's stored copy is the read list, so it gets no write.
    const grew = heldScope('read-write', { routes: scopeRoutesFor('read') });
    expect(servedForDevice(door, grew)).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
    for (const w of ['keys', 'paste', 'say', 'choose', 'start', 'end']) expect(servedForDevice(door, grew)).not.toContain(w);
    // A level whose list shrank: a stored copy naming more is narrowed at once.
    const shrank = heldScope('read', { routes: scopeRoutesFor('read-write') });
    expect(servedForDevice(door, shrank)).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
    // A stored copy naming `start`, which no level lists, is served no start: the level narrows it.
    const start = heldScope('read', { routes: [...READ_SORTED, 'start'].sort() as PocketDeviceScope['routes'] });
    expect(servedForDevice(door, start)).not.toContain('start');
    // A door that does not serve a route serves it to nobody.
    expect(servedForDevice(['blocked', 'session'], heldScope('read-write'))).toEqual(['blocked', 'session']);
    expect(Object.isFrozen(servedForDevice(door, heldScope('read')))).toBe(true);
    expect(POCKET_LEVEL_ROUTES.read).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
  });
});

// ---------------------------------------------------------------------------
// A6 — a store with no invite and no join is sealed as the parent sealed it
// ---------------------------------------------------------------------------

describe('A6', () => {
  it('A6: a phone-only store seals JSON.stringify(store), with no invites or joins key, empty lists or none', () => {
    const store: PocketStore = {
      identity: newIdentity().sealed,
      phones: [phoneRow(makeMac('a'))],
      publicPort: 8443,
      tailnetFacts: null,
      bindAtLaunch: true,
      enabled: true,
      pushAlerts: false,
      deadPushTokens: [],
      nameConfirmed: null,
      allowedRoutes: null
    };
    expect(writePocketStore(store)).toBe(true);
    const plain = storePlaintexts[storePlaintexts.length - 1];
    expect(plain).toBe(JSON.stringify(store));
    expect(writePocketStore({ ...store, invites: [], joins: [] })).toBe(true);
    expect(storePlaintexts[storePlaintexts.length - 1]).toBe(plain);
    expect(plain).not.toContain('invites');
    expect(plain).not.toContain('joins');
    // And what is read back holds neither key, so writing it back writes the same bytes.
    const read = readPocketStore().store as PocketStore;
    expect(Object.keys(read)).not.toContain('invites');
    expect(Object.keys(read)).not.toContain('joins');
    expect(writePocketStore(read)).toBe(true);
    expect(storePlaintexts[storePlaintexts.length - 1]).toBe(plain);
  });
});

// ---------------------------------------------------------------------------
// A7 — every bad invite and join row is dropped whole, with a word
// ---------------------------------------------------------------------------

describe('A7', () => {
  it('A7: dropped whole, one word each and no value: a bad invite, a repeated one, a bad join, a repeated one, an orphan', () => {
    const h = host();
    share(h);
    const stored = h.store();
    const good = stored.invites?.[0] as PocketStoredInvite;
    const mac = makeMac('held');
    const held: PocketPhoneFields = { ...phoneRow(mac), scope: heldScope('read', { invite: 'd'.repeat(32) }) };
    const join = { device: held.id, at: NOW, challenge: b64u(Buffer.alloc(32, 7)), cert: certOf(mac.clientPublic), until: NOW + POCKET_RESERVE_MS };
    const plantedPlain = {
      ...JSON.parse(JSON.stringify({ ...stored, invites: undefined, joins: undefined })),
      phones: [],
      scopedPhones: [JSON.parse(JSON.stringify(held))],
      invites: [
        good,
        good,
        { ...good, id: 'f'.repeat(32) },
        { ...good, secret: 'not-a-secret' },
        { ...good, level: 'read-write' },
        { ...good, routes: ['session', 'blocked'] },
        { ...good, end: good.end + 1 },
        { ...good, name: 'bad‮name' },
        { ...good, beforeShare: { ...good.beforeShare, hash: 'nope' } },
        { ...good, extra: 1 },
        'a string'
      ],
      joins: [
        join,
        join,
        { ...join, device: 'e'.repeat(32) },
        { ...join, challenge: 'short' },
        { ...join, until: NOW - 1 },
        { ...join, extra: true }
      ]
    };
    const sealed = sealText('gmux-pocket-store-v1:', JSON.stringify(plantedPlain));
    if (sealed === undefined) throw new Error('the test seal refused');
    mkdirSync(dirname(pocketStorePath()), { recursive: true });
    writeFileSync(pocketStorePath(), `${JSON.stringify({ version: 1, sealed }, null, 2)}\n`, 'utf8');
    logCalls.length = 0;
    const read = readPocketStore().store as PocketStore;
    expect(read.invites).toEqual([good]);
    expect(read.joins).toEqual([join]);
    const warns = logCalls.filter((c) => c.level === 'warn').map((c) => c.args);
    expect(warns).toEqual([
      ['an invite was dropped: repeat'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['an invite was dropped: row'],
      ['a join was dropped: repeat'],
      ['a join was dropped: device'],
      ['a join was dropped: row'],
      ['a join was dropped: row'],
      ['a join was dropped: row']
    ]);
    const logged = JSON.stringify(logCalls);
    for (const value of [good.secret, good.id, P1, 'p1', held.id, join.cert, join.challenge]) expect(logged).not.toContain(value);
  });

  it('A7: invites and joins written are read back whole, through a relaunch, and only from their own keys', () => {
    const h = host();
    const made = share(h);
    const mac = makeMac('Studio');
    expect(h.invites.present(presentationOf(secretOfLink(made.link), mac)).state).toBe('allowed');
    share(h, P2, 'p2');
    const plain = JSON.parse(storePlaintexts[storePlaintexts.length - 1] ?? 'null') as Record<string, unknown>;
    expect(plain['phones']).toEqual([]);
    expect((plain['scopedPhones'] as unknown[]).length).toBe(1);
    expect((plain['invites'] as unknown[]).length).toBe(1);
    expect((plain['joins'] as unknown[]).length).toBe(1);
    const relaunch = readPocketStore().store as PocketStore;
    expect(relaunch.invites).toEqual(h.store().invites);
    expect(relaunch.joins).toEqual(h.store().joins);
    expect(relaunch.phones).toEqual(h.store().phones);
    expect(logCalls.filter((c) => c.level === 'warn')).toEqual([]);
    // What is read back and written again is sealed as the same bytes.
    const sealedBefore = storePlaintexts[storePlaintexts.length - 1];
    expect(writePocketStore(relaunch)).toBe(true);
    expect(storePlaintexts[storePlaintexts.length - 1]).toBe(sealedBefore);
  });
});

// ---------------------------------------------------------------------------
// A8 — life, expiry and the sweep
// ---------------------------------------------------------------------------

describe('A8', () => {
  it('A8: alive from end − 24 h − 2 min up to end; dead at exactly end; 25 h on, the sweep leaves the hash before Share', () => {
    const h = host();
    const beforeShare = pocketExecutionHash(h.rawFields());
    const made = share(h);
    const invite = h.store().invites?.[0] as PocketStoredInvite;
    expect(h.invites.alive().map((i) => i.id)).toEqual([made.invite]);
    h.clock.now = invite.end - POCKET_INVITE_MS - POCKET_INVITE_SKEW_MS;
    expect(h.invites.alive().length).toBe(1);
    h.clock.now = invite.end - POCKET_INVITE_MS - POCKET_INVITE_SKEW_MS - 1;
    expect(h.invites.alive().length).toBe(0);
    h.clock.now = invite.end - 1;
    expect(h.invites.alive().length).toBe(1);
    expect(h.invites.deadline()).toBe(invite.end);
    // At exactly its end: dead, and a presentation is refused.
    h.clock.now = invite.end;
    expect(h.invites.alive().length).toBe(0);
    expect(h.invites.deadline()).toBeNull();
    expect(h.invites.present(presentationOf(secretOfLink(made.link), makeMac())).state).toBe('refused');
    // The present swept it: the store holds it no more and the record is the one before Share.
    expect(h.store().invites ?? []).toEqual([]);
    expect(pocketExecutionHash(h.rawFields())).toBe(beforeShare);
    expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
  });

  it('A8: nobody presents for 25 h: the sweep at fields(), on a resume and from a timer each put the door back', () => {
    for (const how of ['fields', 'resume', 'timer'] as const) {
      const h = host();
      const beforeShare = pocketExecutionHash(h.rawFields());
      share(h);
      expect(pocketExecutionHash(h.rawFields())).not.toBe(beforeShare);
      h.clock.now = NOW + 25 * 60 * 60_000;
      // Before any sweep the store still holds it, and the record still names it.
      expect((h.store().invites ?? []).length).toBe(1);
      if (how === 'fields') h.fields();
      else expect(h.invites.sweep()).toBe(true);
      expect(h.store().invites ?? []).toEqual([]);
      expect(pocketExecutionHash(h.rawFields())).toBe(beforeShare);
      expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
      expect(h.invites.sweep()).toBe(false);
    }
  });
});

// ---------------------------------------------------------------------------
// A9 — Cancel puts the record back byte for byte
// ---------------------------------------------------------------------------

describe('A9', () => {
  it('A9: Cancel before the join writes the record file back byte for byte; after another press it narrows to the same hash', () => {
    const h = host();
    const file = recordFile();
    const made = share(h);
    expect(recordFile()).not.toBe(file);
    expect(h.invites.cancel(made.invite)).toBe('cancelled');
    expect(recordFile()).toBe(file);
    expect(h.store().invites ?? []).toEqual([]);
    // Two shares, cancelled latest first: back to the very first file.
    const a = share(h);
    const b = share(h, P2, 'p2');
    expect(h.invites.cancel(b.invite)).toBe('cancelled');
    expect(h.invites.cancel(a.invite)).toBe('cancelled');
    expect(recordFile()).toBe(file);
    // Two shares, the first cancelled first: another press came between, so a narrowing, the same hash.
    const c = share(h);
    const d = share(h, P2, 'p2');
    expect(h.invites.cancel(c.invite)).toBe('cancelled');
    expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
    expect(pocketExecutionHash(h.rawFields())).toBe(
      pocketExecutionHash({ ...BASE, phones: [], invites: [inviteFieldsOf(h.store().invites?.[0] as PocketStoredInvite)] })
    );
    expect(h.invites.cancel(d.invite)).toBe('cancelled');
    expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
    expect(pocketExecutionHash(h.rawFields())).toBe(pocketExecutionHash({ ...BASE, phones: [] }));
    expect(h.invites.cancel(d.invite)).toBe('unknown');
  });
});

// ---------------------------------------------------------------------------
// A10 — share, join, Remove, Cancel: the phone door's own hash again
// ---------------------------------------------------------------------------

describe('A10', () => {
  it('A10: a phone, two shares, one join, the Mac removed and the other link cancelled: the phone door’s own hash again', () => {
    const phone = phoneRow(makeMac('Phone'));
    const h = host({ phones: [phone] });
    const own = pocketExecutionHash(h.rawFields());
    const a = share(h);
    const b = share(h, P2, 'p2');
    const mac = makeMac('Studio');
    expect(h.invites.present(presentationOf(secretOfLink(a.link), mac)).state).toBe('allowed');
    expect(h.invites.cancel(a.invite)).toBe('joined');
    // Remove, as `PocketHost.removePhone` makes it: the store first, then the narrowing.
    const before = h.rawFields();
    const store = h.store();
    const id = phoneIdOf(mac.signPublic);
    expect(writePocketStore({ ...store, phones: store.phones.filter((p) => p.id !== id), joins: [] })).toBe(true);
    const after: PocketExecutionFields = { ...before, phones: before.phones.filter((p) => p.id !== id) };
    expect(isPocketSubtraction(before, after)).toBe(true);
    expect(narrowPocketDoor(before, after)).not.toBeNull();
    const removed = readPocketStore().store as PocketStore;
    // The host holds the store it wrote: hand the invites that store.
    const h2Store = removed;
    expect(h2Store.invites?.map((i) => i.id)).toEqual([b.invite]);
    // Cancel b over the store with the Mac gone.
    const h2 = host({ seed: h2Store, confirm: false });
    expect(h2.invites.cancel(b.invite)).toBe('cancelled');
    expect(pocketExecutionHash(h2.rawFields())).toBe(own);
    expect(pocketConfirmStatus(h2.rawFields()).state).toBe('confirmed');
  });
});

// ---------------------------------------------------------------------------
// A11 — the two new subtractions, and what is never one
// ---------------------------------------------------------------------------

describe('A11', () => {
  it('A11: one invite gone and one held device lowered are subtractions; a raise, an invite added, a device added are not', () => {
    const phone = phoneRow(makeMac('Phone'));
    const rw: PocketPhoneFields = { ...phoneRow(makeMac('Mac')), scope: heldScope('read-write') };
    const one = inviteFields();
    const two = inviteFields({ id: 'b'.repeat(32), project: P2, name: 'p2' });
    const at = (phones: PocketPhoneFields[], invites: PocketInviteFields[], extra: Partial<PocketExecutionFields> = {}) =>
      ({ ...BASE, phones, invites, ...extra }) as PocketExecutionFields;
    const lowered = devicesWithScope([phone, rw], rw.id, loweredScopeOf) as PocketPhoneFields[];
    const raised = devicesWithScope(lowered, rw.id, raisedScopeOf) as PocketPhoneFields[];
    expect(lowered[1]?.scope).toEqual(heldScope('read'));
    expect(raised[1]?.scope).toEqual(heldScope('read-write'));
    expect(devicesWithScope([phone], phone.id, loweredScopeOf)).toBeNull();
    const cases: [string, PocketExecutionFields, PocketExecutionFields, boolean][] = [
      ['one invite gone', at([phone], [one, two]), at([phone], [two]), true],
      ['the last invite gone', at([phone], [one]), at([phone], []), true],
      ['the last invite gone, the list absent', at([phone], [one]), { ...BASE, phones: [phone] }, true],
      ['a held device lowered', at([phone, rw], []), at(lowered, []), true],
      ['a held device raised', at(lowered, []), at(raised, []), false],
      ['an invite added', at([phone], []), at([phone], [one]), false],
      ['a device added', at([phone], []), at([phone, rw], []), false],
      ['two invites gone at once', at([phone], [one, two]), at([phone], []), false],
      ['an invite gone and alerts on', at([phone], [one]), at([phone], [], { pushAlerts: true }), false],
      ['a lowering that keeps its routes', at([phone, rw], []), at([phone, { ...rw, scope: { ...heldScope('read-write'), level: 'read' } }], []), false],
      ['a lowering of a phone', at([phone], []), at([phone], []), false],
      ['an invite swapped', at([phone], [one]), at([phone], [two]), false]
    ];
    for (const [what, before, after, want] of cases) expect(isPocketSubtraction(before, after), what).toBe(want);
    // And a confirmed door narrows over each, with no press.
    for (const [before, after] of [
      [at([phone], [one]), at([phone], [])],
      [at([phone, rw], []), at(lowered, [])]
    ] as const) {
      confirmPocketDoor(before, consentFor(before));
      expect(narrowPocketDoor(before, after)?.hash).toBe(pocketExecutionHash(after));
      expect(pocketConfirmStatus(after).state).toBe('confirmed');
    }
    // Raising never narrows.
    const low = at(lowered, []);
    confirmPocketDoor(low, consentFor(low));
    expect(narrowPocketDoor(low, at(raised, []))).toBeNull();
    expect(pocketConfirmStatus(at(raised, [])).state).toBe('changed');
  });
});

// ---------------------------------------------------------------------------
// A12 — fulfil(): the one shape, and the twelve widenings (fifteen since Phase 380, eighteen since 380.1)
// ---------------------------------------------------------------------------

describe('A12', () => {
  it('A12: isPocketFulfilment accepts the honest join and refuses each of D9’s twelve widenings, and Phase 380’s three more', () => {
    const phone = phoneRow(makeMac('Phone'));
    const invite = inviteFields();
    const other = inviteFields({ id: 'b'.repeat(32), project: P2, name: 'p2' });
    const before: PocketExecutionFields = { ...BASE, phones: [phone], invites: [invite, other] };
    const mac = makeMac('Studio');
    const presented = {
      label: mac.label,
      signingKey: mac.signPublic,
      exchangeKey: mac.exchangePublic,
      clientKey: mac.clientPublic,
      pushToken: '',
      pushEnvironment: '' as const
    };
    const device = joinedDeviceOf(presented, invite);
    expect(device.scope).toEqual({ project: P1, level: 'read', agent: 'claude', routes: READ_SORTED, invite: invite.id });
    const after = (d: PocketPhoneFields, over: Partial<PocketExecutionFields> = {}): PocketExecutionFields => ({
      ...before,
      invites: [other],
      phones: [phone, d],
      ...over
    });
    expect(isPocketFulfilment(before, after(device), invite, device)).toBe(true);
    const second = joinedDeviceOf({ ...presented, signingKey: makeMac().signPublic, clientKey: makeMac().clientPublic }, invite);
    const widenings: [string, PocketExecutionFields, PocketPhoneFields, PocketInviteFields][] = [
      ['level read-write', after({ ...device, scope: { ...device.scope!, level: 'read-write' } }), { ...device, scope: { ...device.scope!, level: 'read-write' } }, invite],
      ['another folder', after({ ...device, scope: { ...device.scope!, project: P2 } }), { ...device, scope: { ...device.scope!, project: P2 } }, invite],
      ['another agent', after({ ...device, scope: { ...device.scope!, agent: 'codex' as 'claude' } }), { ...device, scope: { ...device.scope!, agent: 'codex' as 'claude' } }, invite],
      ['no scope (a phone)', after({ ...device, scope: undefined }), { ...device, scope: undefined }, invite],
      ['an alert address', after({ ...device, pushToken: 'ab'.repeat(32), pushEnvironment: 'development' }), { ...device, pushToken: 'ab'.repeat(32), pushEnvironment: 'development' }, invite],
      ['two devices', { ...after(device), phones: [phone, device, second] }, device, invite],
      ['alerts switched', after(device, { pushAlerts: true }), device, invite],
      ['a route added to the door', after(device, { routes: [...BASE.routes, 'probe'] }), device, invite],
      ['the invite kept', after(device, { invites: [invite, other] }), device, invite],
      ['a chosen id', after({ ...device, id: 'f'.repeat(32) }), { ...device, id: 'f'.repeat(32) }, invite],
      ['a wider route list', after({ ...device, scope: { ...device.scope!, routes: scopeRoutesFor('read-write') } }), { ...device, scope: { ...device.scope!, routes: scopeRoutesFor('read-write') } }, invite],
      ['another invite named', after({ ...device, scope: { ...device.scope!, invite: other.id } }), { ...device, scope: { ...device.scope!, invite: other.id } }, invite]
    ];
    expect(widenings.length).toBe(12);
    for (const [what, a, d, i] of widenings) expect(isPocketFulfilment(before, a, i, d), what).toBe(false);
    // PHASE 380 (build/p380/SPEC.md D4; moved on purpose): rows 13 to 15, each
    // over the door that holds the invite it names. The honest every-agent join
    // is accepted first, its device the invite's agent exactly.
    const star = inviteFields({ agent: '*' });
    const beforeStar: PocketExecutionFields = { ...BASE, phones: [phone], invites: [star, other] };
    const afterStar = (d: PocketPhoneFields): PocketExecutionFields => ({ ...beforeStar, invites: [other], phones: [phone, d] });
    const starDevice = joinedDeviceOf(presented, star);
    expect(starDevice.scope?.agent).toBe('*');
    expect(isPocketFulfilment(beforeStar, afterStar(starDevice), star, starDevice)).toBe(true);
    const starOverClaude = { ...device, scope: { ...device.scope!, agent: '*' as const } };
    const claudeOverStar = { ...starDevice, scope: { ...starDevice.scope!, agent: 'claude' as const } };
    const starOrch = inviteFields({ agent: '*', routes: scopeRoutesFor('read', 'orchestrator') });
    const beforeOrch: PocketExecutionFields = { ...BASE, phones: [phone], invites: [starOrch, other] };
    const starOrchDevice = joinedDeviceOf(presented, starOrch);
    const more: [string, PocketExecutionFields, PocketExecutionFields, PocketPhoneFields, PocketInviteFields][] = [
      ['13 an every-agent device over a Claude Code invite', before, after(starOverClaude), starOverClaude, invite],
      ['14 a Claude Code device over an every-agent invite', beforeStar, afterStar(claudeOverStar), claudeOverStar, star],
      ['15 an every-agent invite beside the four peer routes', beforeOrch, { ...beforeOrch, invites: [other], phones: [phone, starOrchDevice] }, starOrchDevice, starOrch]
    ];
    expect(widenings.length + more.length).toBe(15);
    for (const [what, b, a, d, i] of more) expect(isPocketFulfilment(b, a, i, d), what).toBe(false);
    // PHASE 380.1 (build/p3801/SPEC.md D4; added, named): rows 16 to 18, each
    // over the door that holds the invite it names. The honest join of a link
    // that reaches the shells is accepted first, its device the invite's agent.
    const shells = inviteFields({ agent: '*+shell' });
    const beforeShells: PocketExecutionFields = { ...BASE, phones: [phone], invites: [shells, other] };
    const afterShells = (d: PocketPhoneFields): PocketExecutionFields => ({ ...beforeShells, invites: [other], phones: [phone, d] });
    const shellsDevice = joinedDeviceOf(presented, shells);
    expect(shellsDevice.scope?.agent).toBe('*+shell');
    expect(isPocketFulfilment(beforeShells, afterShells(shellsDevice), shells, shellsDevice)).toBe(true);
    const shellsOverStar = { ...starDevice, scope: { ...starDevice.scope!, agent: '*+shell' as const } };
    const starOverShells = { ...shellsDevice, scope: { ...shellsDevice.scope!, agent: '*' as const } };
    const shellsOrch = inviteFields({ agent: '*+shell', routes: scopeRoutesFor('read', 'orchestrator') });
    const beforeShellsOrch: PocketExecutionFields = { ...BASE, phones: [phone], invites: [shellsOrch, other] };
    const shellsOrchDevice = joinedDeviceOf(presented, shellsOrch);
    const shellRows: [string, PocketExecutionFields, PocketExecutionFields, PocketPhoneFields, PocketInviteFields][] = [
      ['16 a device reaching shells over an every-agent invite (a 0.122.0 link replayed)', beforeStar, afterStar(shellsOverStar), shellsOverStar, star],
      ['17 an every-agent device over an invite that reaches shells', beforeShells, afterShells(starOverShells), starOverShells, shells],
      [
        '18 an invite reaching shells beside the four peer routes',
        beforeShellsOrch,
        { ...beforeShellsOrch, invites: [other], phones: [phone, shellsOrchDevice] },
        shellsOrchDevice,
        shellsOrch
      ]
    ];
    expect(widenings.length + more.length + shellRows.length).toBe(18);
    for (const [what, b, a, d, i] of shellRows) expect(isPocketFulfilment(b, a, i, d), what).toBe(false);
    // Another invite named the other way: the device is honest for `other`, but `invite` is the one handed.
    expect(isPocketFulfilment(before, after(joinedDeviceOf(presented, other)), invite, joinedDeviceOf(presented, other))).toBe(false);
    // An invite the door does not hold: neither spent nor added beside every invite kept.
    const absent = inviteFields({ id: 'c'.repeat(32) });
    const forAbsent = joinedDeviceOf(presented, absent);
    expect(isPocketFulfilment(before, after(forAbsent), absent, forAbsent)).toBe(false);
    expect(isPocketFulfilment(before, { ...before, phones: [phone, forAbsent] }, absent, forAbsent)).toBe(false);
    // An invite handed with facts the door's does not hold, a wider route list under the same id.
    const wider = { ...invite, routes: scopeRoutesFor('read-write') };
    const forWider = joinedDeviceOf(presented, wider);
    expect(isPocketFulfilment(before, after(forWider), wider, forWider)).toBe(false);
    // A device whose client key a phone already completes handshakes with.
    const twin = { ...device, clientKey: phone.clientKey };
    expect(isPocketFulfilment(before, after(twin), invite, twin)).toBe(false);
    // fulfil records only the honest shape, and only over the record that is on file.
    expect(fulfilPocketDoor(before, after(device), invite, device, NOW)).toBeNull();
    confirmPocketDoor(before, consentFor(before));
    for (const [, a, d, i] of widenings) expect(fulfilPocketDoor(before, a, i, d, NOW)).toBeNull();
    const record = fulfilPocketDoor(before, after(device), invite, device, NOW);
    expect(record?.hash).toBe(pocketExecutionHash(after(device)));
    expect(record?.at).toBe(NOW);
    expect(record?.lines).toEqual(describePocketDoor(after(device)).lines);
    // A compare-and-swap: the same join again finds the record moved.
    expect(fulfilPocketDoor(before, after(device), invite, device, NOW)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// A13 — a join whose store write fails closes rather than widens
// ---------------------------------------------------------------------------

describe('A13', () => {
  it('A13: the store refuses the join: refused, the record back, the invite open; the same Mac then joins', () => {
    const h = host();
    const made = share(h);
    const record = recordFile();
    const shared = pocketExecutionHash(h.rawFields());
    const mac = makeMac('Studio');
    h.failWrites.on = true;
    expect(h.invites.present(presentationOf(secretOfLink(made.link), mac))).toEqual({ state: 'refused' });
    expect(recordFile()).toBe(record);
    expect(pocketExecutionHash(h.rawFields())).toBe(shared);
    expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
    expect(h.invites.alive().map((i) => i.id)).toEqual([made.invite]);
    expect(h.store().phones).toEqual([]);
    h.failWrites.on = false;
    const answer = h.invites.present(presentationOf(secretOfLink(made.link), mac));
    expect(answer).toEqual({ state: 'allowed', cert: certOf(mac.clientPublic) });
    expect(h.store().phones.map((p) => p.id)).toEqual([phoneIdOf(mac.signPublic)]);
    expect(h.store().invites ?? []).toEqual([]);
    expect(pocketConfirmStatus(h.rawFields()).state).toBe('confirmed');
  });

  // The integrator's row (ablation:p313's SP2b read SP2 red and this file
  // green): RECORD BEFORE STORE is only visible when the record refuses, so a
  // join over a record another press moved must store nothing at all.
  it('A13b: the record moved since the Share: refused, NOTHING stored, the invite open (record before store, D9)', () => {
    const h = host();
    const made = share(h);
    const moved: PocketExecutionFields = { ...h.rawFields(), publicPort: 10000 };
    expect(confirmPocketDoor(moved, consentFor(moved))).not.toBeNull();
    const mac = makeMac('Studio');
    expect(h.invites.present(presentationOf(secretOfLink(made.link), mac))).toEqual({ state: 'refused' });
    expect(h.store().phones).toEqual([]);
    expect(readPocketStore().store?.phones ?? []).toEqual([]);
    expect(h.invites.alive().map((i) => i.id)).toEqual([made.invite]);
  });
});

// ---------------------------------------------------------------------------
// A14 — first presenter wins
// ---------------------------------------------------------------------------

describe('A14', () => {
  it('A14: two Macs in the same tick: one allowed, one refused; three through the shipping handler: 1 and 2', async () => {
    const h = host();
    const made = share(h);
    const ps = secretOfLink(made.link);
    const a = makeMac('A');
    const b = makeMac('B');
    const first = h.invites.present(presentationOf(ps, a));
    const late = h.invites.present(presentationOf(ps, b));
    expect(first.state).toBe('allowed');
    expect(late).toEqual({ state: 'refused' });
    expect(h.store().phones.map((p) => p.id)).toEqual([phoneIdOf(a.signPublic)]);
    // Through server.ts's own pair arm: three in one task.
    const h2 = host();
    const made2 = share(h2);
    const handler = createPocketHandler({
      shuttingDown: () => false,
      pairingWindowOpen: () => h2.phoneWindow.windowOpen() || h2.invites.alive().length > 0 || h2.invites.reservesAlive(),
      present: (p) => {
        const phoneAnswer = h2.phoneWindow.present(p);
        return phoneAnswer.state === 'refused' ? h2.invites.present(p) : phoneAnswer;
      },
      verify: () => ({ ok: false, reason: 'unpaired' }),
      stillPaired: () => false,
      routeServed: () => true,
      deviceServes: () => true,
      answer: () => Promise.resolve(null)
    });
    const door = { stopping: () => false };
    const macs = [makeMac('one'), makeMac('two'), makeMac('three')];
    const answers = await Promise.all(
      macs.map((m) => handler({ route: 'pair', presentation: presentationOf(secretOfLink(made2.link), m) }, door))
    );
    const bodies = answers.map((x) => (x.status === 200 ? JSON.parse(String(x.body)).state : `${String(x.status)}`));
    expect(bodies).toEqual(['allowed', 'refused', 'refused']);
    expect(answers[1]?.body).toBe(answers[2]?.body);
    expect(answers[1]?.body).toBe(JSON.stringify({ state: 'refused' }));
    expect(h2.store().phones.length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// A15 — the re-serve
// ---------------------------------------------------------------------------

describe('A15', () => {
  it('A15: the same key within 10 minutes gets the same certificate; another key, and after 10 minutes, refused; it survives a relaunch', () => {
    const h = host();
    const made = share(h);
    const ps = secretOfLink(made.link);
    const mac = makeMac('Studio');
    const joined = h.invites.present(presentationOf(ps, mac));
    expect(joined).toEqual({ state: 'allowed', cert: certOf(mac.clientPublic) });
    expect(h.invites.reservesAlive()).toBe(true);
    expect(h.invites.deadline()).toBe(NOW + POCKET_RESERVE_MS);
    h.clock.now = NOW + POCKET_RESERVE_MS - 1;
    expect(h.invites.present(presentationOf(ps, mac))).toEqual(joined);
    // Another key with the same link: refused, the same bytes a forged one gets.
    expect(h.invites.present(presentationOf(ps, makeMac('thief')))).toEqual({ state: 'refused' });
    // The same key signing over the wrong challenge: refused.
    expect(h.invites.present(presentationOf(b64u(Buffer.alloc(16, 9)), mac))).toEqual({ state: 'refused' });
    // A relaunch: a new owner over the store read back from disk.
    const relaunch = host({ seed: readPocketStore().store as PocketStore, confirm: false });
    relaunch.clock.now = NOW + POCKET_RESERVE_MS - 1;
    expect(relaunch.invites.present(presentationOf(ps, mac))).toEqual(joined);
    relaunch.clock.now = NOW + POCKET_RESERVE_MS;
    expect(relaunch.invites.present(presentationOf(ps, mac))).toEqual({ state: 'refused' });
    expect(relaunch.invites.reservesAlive()).toBe(false);
    expect(relaunch.invites.deadline()).toBeNull();
    // The join's time survives with it.
    expect(relaunch.store().joins?.[0]?.at).toBe(NOW);
  });
});

// ---------------------------------------------------------------------------
// A16 — the infos are never crossed, and an alert address is refused whole
// ---------------------------------------------------------------------------

describe('A16', () => {
  it('A16: a phone presentation over an invite secret, and an invite presentation in the phone window, are each refused', () => {
    const h = host();
    const made = share(h);
    const ps = secretOfLink(made.link);
    // The link's secret, derived as a phone's: refused by the invites.
    expect(h.invites.present(presentationOf(ps, makeMac('phone-shaped'), { infos: PHONE }))).toEqual({ state: 'refused' });
    // The phone window's code, derived as an invite's: refused by both.
    const offer = h.phoneWindow.open();
    const code = JSON.parse(offer.payload) as { ps: string };
    const crossed = presentationOf(code.ps, makeMac('share-shaped'), { infos: SHARE });
    expect(h.phoneWindow.present(crossed)).toEqual({ state: 'refused' });
    expect(h.invites.present(crossed)).toEqual({ state: 'refused' });
    // An honest phone in that window is still pending, as before.
    expect(h.phoneWindow.present(presentationOf(code.ps, makeMac('phone'), { infos: PHONE }))).toEqual({ state: 'pending' });
    // An invite presentation carrying an alert address, either half: refused whole, and the invite stays open.
    for (const extra of [{ apt: 'ab'.repeat(32), ape: 'development' }, { apt: 'ab'.repeat(32) }, { ape: 'production' }]) {
      expect(h.invites.present(presentationOf(ps, makeMac('alerts'), { extra }))).toEqual({ state: 'refused' });
    }
    // A seal whose signing key is not the one the proof was checked under, or with no client key.
    const mac = makeMac('Studio');
    const other = makeMac('other');
    expect(h.invites.present(presentationOf(ps, mac, { without: 'ck' }))).toEqual({ state: 'refused' });
    expect(h.invites.present({ ...presentationOf(ps, mac), ek: makeMac().signPublic })).toEqual({ state: 'refused' });
    expect(h.invites.present(presentationOf(ps, mac, { signer: other.sign, outerEk: other.signPublic }))).toEqual({
      state: 'refused'
    });
    expect(h.invites.present(presentationOf(ps, mac, { extra: { xk: other.signPublic } }))).toEqual({ state: 'refused' });
    expect(h.invites.alive().map((i) => i.id)).toEqual([made.invite]);
    expect(h.store().phones).toEqual([]);
    // And the honest Mac still joins.
    expect(h.invites.present(presentationOf(ps, mac)).state).toBe('allowed');
  });

  it('A16: a joining Mac’s label is held to the session-name rule and cut to 64', () => {
    const cases: [string, string][] = [
      ['  Studio  ', 'Studio'],
      ['bad‮label', 'A Mac'],
      ['', 'A Mac'],
      ['x\ny', 'A Mac'],
      ['m'.repeat(100), 'm'.repeat(64)],
      [`${'m'.repeat(63)}😀`, 'm'.repeat(63)]
    ];
    for (const [label, want] of cases) {
      const h = host();
      const made = share(h);
      const mac = { ...makeMac(), label };
      expect(h.invites.present(presentationOf(secretOfLink(made.link), mac)).state).toBe('allowed');
      expect(h.store().phones[0]?.label, JSON.stringify(label)).toBe(want);
    }
  });
});

// ---------------------------------------------------------------------------
// A17 — the pin cap counts invites
// ---------------------------------------------------------------------------

describe('A17', () => {
  it('A17: allow() refuses a 64th row with 63 phones and 1 invite; Share is refused at 8 invites and at 64 in all', () => {
    const phones = Array.from({ length: DOOR_PINS_MAX - 1 }, (_, i) => phoneRow(makeMac(`P${String(i)}`)));
    const h = host({ phones });
    share(h);
    // A 64th phone through the phone window: refused for the cap, nothing written.
    const offer = h.phoneWindow.open();
    const code = JSON.parse(offer.payload) as { ps: string };
    expect(h.phoneWindow.present(presentationOf(code.ps, makeMac('64th'), { infos: PHONE }))).toEqual({ state: 'pending' });
    const view = h.phoneWindow.view();
    const outcome = h.phoneWindow.allow({
      acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT,
      linesRead: view.lines,
      hashRead: view.hash ?? ''
    });
    expect(outcome.allowed).toBe(false);
    // THE FIX ROUND (a lens 2 nit): the sentence names the open link holding a place, never "64 phones" of 63.
    expect(outcome.refusal).toContain('phones, Macs and open links');
    expect(outcome.refusal).toContain('cancel a link');
    expect(h.store().phones.length).toBe(DOOR_PINS_MAX - 1);
    // Share again with 63 phones and 1 invite: 64 in all, refused.
    const full = h.invites.draft(P2, 'p2');
    expect('refusal' in full ? full.refusal : null).toBe(invitesMod.SHARE_DOOR_FULL);
    // Eight invites: the ninth refused.
    const g = host();
    for (let i = 0; i < 8; i += 1) share(g, `/Users/someone/p${String(i)}`, `p${String(i)}`);
    const ninth = g.invites.draft(P2, 'p2');
    expect('refusal' in ninth ? ninth.refusal : null).toBe(invitesMod.SHARE_TOO_MANY_OPEN);
    expect(g.invites.alive().length).toBe(8);
  });

  it('A17: Share is refused with nothing minted when the door is not confirmed or not published', () => {
    const h = host({ confirm: false });
    const unconfirmed = h.invites.draft(P1, 'p1');
    expect('refusal' in unconfirmed ? unconfirmed.refusal : null).toBe(invitesMod.SHARE_NEEDS_DOOR);
    const k = host();
    k.pin.value = null;
    const unpublished = k.invites.draft(P1, 'p1');
    expect('refusal' in unpublished ? unpublished.refusal : null).toBe(invitesMod.SHARE_NEEDS_DOOR);
    // A draft made, then the door's lines moved under the press: refused, the record and the store unmoved.
    const m = host();
    const drafted = m.invites.draft(P1, 'p1');
    if ('refusal' in drafted) throw new Error(drafted.refusal);
    const shown = describePocketDoor(fieldsWithInvite(m.fields(), drafted.invite));
    const file = recordFile();
    const stale = m.invites.confirm({ draft: drafted.draft, linesRead: shown.lines, hashRead: 'f'.repeat(64) });
    expect(stale).toEqual({ refusal: invitesMod.SHARE_MOVED });
    expect(m.invites.confirm({ draft: 'not-the-draft', linesRead: shown.lines, hashRead: shown.hash })).toEqual({
      refusal: invitesMod.SHARE_MOVED
    });
    // Ten minutes unused: the draft is gone.
    m.clock.now = NOW + invitesMod.POCKET_DRAFT_MS;
    expect(m.invites.confirm({ draft: drafted.draft, linesRead: shown.lines, hashRead: shown.hash })).toEqual({
      refusal: invitesMod.SHARE_MOVED
    });
    expect(recordFile()).toBe(file);
    expect(m.store().invites ?? []).toEqual([]);
    // A store that refuses the press: the record the press replaced goes back.
    m.clock.now = NOW;
    const again = m.invites.draft(P1, 'p1');
    if ('refusal' in again) throw new Error(again.refusal);
    const lines = describePocketDoor(fieldsWithInvite(m.fields(), again.invite));
    m.failWrites.on = true;
    expect(m.invites.confirm({ draft: again.draft, linesRead: lines.lines, hashRead: lines.hash })).toEqual({
      refusal: invitesMod.SHARE_NOT_SAVED
    });
    expect(recordFile()).toBe(file);
    expect(pocketConfirmStatus(m.rawFields()).state).toBe('confirmed');
  });
});

// ---------------------------------------------------------------------------
// A18 — door-crypto.ts writes the parent's bytes
// ---------------------------------------------------------------------------

/**
 * Recorded at the parent `aef94984` (`wt-p378-parent`, its own pairing.ts's
 * `signAsPhone`, `sealPresentationAsPhone`, `pairingChallengeOf`,
 * `canonicalRequestText` and `presentationProofText`), with `randomBytes(12)`
 * answered by {@link A18_IV} and every key derived from a fixed seed, by the
 * invite builder's scratch recorder, sb.sh, exit 0, 2026-12-02.
 */
const A18_IV = Buffer.from('a0a1a2a3a4a5a6a7a8a9aaab', 'hex');
const A18 = {
  secret: 'H0jwOyXftY6ImnyztfJrYw',
  signingKey: 'MCowBQYDK2VwAyEACW1PpgtvAE-oxU0bSVDveZTP0x_GEBGwBiDwyqdOjdw',
  exchangeKey: 'MCowBQYDK2VuAyEAt_LZf3juvyiqOwmVL39NMlDGGxtJMP15W_oVAUVu5yc',
  clientKey:
    'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAETlyQluhPI6AJ1F0tlCtc6jvVL4kWD-dSwyLrFNERgtpaVU_R13d4jThK2UXnDzalOZ3buShLkhfXkONVObZP5Q',
  facts: {
    method: 'get',
    target: '/v1/sessions?show=all&group=project&sort=recent',
    bodySha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    timestamp: '1800000000000',
    nonce: 'abcdef0123456789abcdef01',
    binding: '08eefd8e5341750de13825058348ff4042184aaf14f7fcb2a04cb63912479506'
  },
  canonical:
    'tortie-pocket-req-v1\nGET\n/v1/sessions?show=all&group=project&sort=recent\ne3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\n1800000000000\nabcdef0123456789abcdef01\n08eefd8e5341750de13825058348ff4042184aaf14f7fcb2a04cb63912479506',
  signature: 'bXjhYeAUQ7a_kQ9hiXkDSgg98YZQRxZTwMaJyYGv4_DIT30k9cHwU-7T7XQdHXe1QCeG-e4k6IV8-sEP_2TyDw',
  /** The parent's `pairingBinding` of a door from seeds `door-sign`/`door-xchg` with this phone. */
  binding: '3e884f6f42d56a2eeec112247b12e2dbdb03519f519e1b6b8929b4a35586ed9c',
  challenge: 'qvajQuV_hhHGIhSjolvKSgzl7pZ1gyNWeyG71shd1YY',
  sealed:
    '{"ct":"-FB2lTbzvD-gA_CNIlZgGs6LM9hTK9nExKTD6yQ8SeJ_fUNhBSB9Pa3GwID-flzAEHPgLWotdrOBFPdSSN9ftRUZX2NgCBjX1WocTtneaEkwMdL8b0gxZ-ZfzwIJvbe5n-CX5JvxnRl-VnKtaX5f324vov-BMQoXIfn7cz-97f-MKFYV3zTAeP7nyz9RhlSiVAKrcMGIDaCMI9GghvNMFpgOjsLTCzqX3KERXLX3NWxjb7SQZatLjIJTSd5UNXaGiK2NYKK5E5OeSoTtdM3lhp0tS0V8-Jno6EgSufxVVdjHQgedBxFyaU5tOfBF0QYY-nubZV3gLVSG1YhY2P48Q2s1deyD91w851TV9Hvp8mRsBvIfz3t0qeBaLnAk","ek":"MCowBQYDK2VwAyEACW1PpgtvAE-oxU0bSVDveZTP0x_GEBGwBiDwyqdOjdw","iv":"oKGio6Slpqeoqaqr","sig":"5_l2pVYJWOfriRwIn54mecClQPwpzXMYFc-JVeT2KVnLLxnUUKR8dfot7I1CgBCRXRxt4C2vY8c8FJJKR2CJAg","tag":"Z00HS0pivpHpunLrOjXnYQ"}',
  sealedPush:
    '{"ct":"-FB0jnHrpFCWGuisIGxcOM6_WI4beurxt8eowSkHYvl3LGVBNiJbDajm57XwZm_NB3rSBT4NXuOlReFfacpe4h0Oa042Ai3ymm8tWMLzeG4cFeL6eVkyUNFh_xEW--C46bL-m4jChBhzblapXBd00Fd3rdW4Dhs3Ae3kRjfX-YuMaT5m3R6nFrDT2TxTrFWyJgjTF_D5AImOFOWnvPV9LtoknKuRFzzQx741Xo3XPV9HL62Zd7Fb-sZ1FPB3JEzQkp-HU_r0XbClG4P0BZ-LrMRzM15b2aHCqD5g9MZVQ9jvakrQZw1oQnIdPtxA43EP-WWuenqQEBCg3IZd4cgUOEh-GZKsyE4_1kn76maJuw58HN8O-WxLmKJaPDYWybZXv6bqORPBAGx29OxvYD1b_FrdFEMT7SrOeNoQpNM4oG5wwdd_KNbFd_ntdK4ZMIqjzyLoq6Brrjdl-5Gl7lt-mdkeZLYnHN-33aN195ZOSGz68imdTs5dP8k","ek":"MCowBQYDK2VwAyEACW1PpgtvAE-oxU0bSVDveZTP0x_GEBGwBiDwyqdOjdw","iv":"oKGio6Slpqeoqaqr","sig":"ASPZhFEvccwpx-yDuV_e0m1Ibl002uUyAsW1Xx4fH5MWqP1mU5s72q4G5ZKReJVlrqGyqoHMgdd8UHzeC0-dBA","tag":"LEa0Kajel0JK3AWfq4Vi5w"}'
} as const;

/** A key pair as the recorder made one: Ed25519 and X25519 from sha256(`p378-a18-<tag>`). */
function a18Identity(sign: string, xchg: string): PocketIdentity {
  const seed = (tag: string): string => createHash('sha256').update(`p378-a18-${tag}`).digest('hex');
  return pairing.openIdentity({
    signPrivate: b64u(Buffer.from(`302e020100300506032b657004220420${seed(sign)}`, 'hex')),
    exchangePrivate: b64u(Buffer.from(`302e020100300506032b656e04220420${seed(xchg)}`, 'hex'))
  });
}

/** The recorder's fixed phone signing key: Ed25519 from sha256('p378-a18-phone-sign'). */
function a18SigningKey(): KeyObject {
  return a18Identity('phone-sign', 'phone-xchg').signPrivate;
}

describe('A18', () => {
  it('A18: door-crypto.ts, and pairing.ts’s re-exports, sign and seal byte for byte as the parent did', () => {
    const key = a18SigningKey();
    const presented = { label: 'A18 phone', signingKey: A18.signingKey, exchangeKey: A18.exchangeKey, clientKey: A18.clientKey };
    const secret = Buffer.from(A18.secret, 'base64url');
    expect(crypto.canonicalRequestText(A18.facts)).toBe(A18.canonical);
    expect(pairing.canonicalRequestText(A18.facts)).toBe(A18.canonical);
    expect(crypto.signRequest(key, A18.facts)).toBe(A18.signature);
    expect(pairing.signAsPhone(key, A18.facts)).toBe(A18.signature);
    expect(crypto.pairingChallengeOf(secret, crypto.PHONE_PAIRING_INFOS)).toBe(A18.challenge);
    expect(pairing.pairingChallengeOf(secret)).toBe(A18.challenge);
    expect(crypto.presentationProofText('c', 'i', 'x', 't')).toBe('tortie-pocket-present-v1\nc\ni\nx\nt');
    expect(pairing.presentationProofText('c', 'i', 'x', 't')).toBe('tortie-pocket-present-v1\nc\ni\nx\nt');
    // The binding: the door's side as the parent derived it, and the device's side to the same bytes.
    const door = a18Identity('door-sign', 'door-xchg');
    const phone = a18Identity('phone-sign', 'phone-xchg');
    expect(phone.exchangePublic).toBe(A18.exchangeKey);
    const row = { id: 'x', label: 'x', signingKey: A18.signingKey, exchangeKey: A18.exchangeKey, clientKey: A18.clientKey, pushToken: '', pushEnvironment: '' as const };
    expect(pairing.pairingBinding(door, row)).toBe(A18.binding);
    expect(crypto.pairingBindingOf(phone.exchangePrivate, door.exchangePublic, door.exchangePublic, phone.exchangePublic)).toBe(
      A18.binding
    );
    fixedIv = A18_IV;
    const offer = JSON.stringify({ ps: A18.secret });
    expect(pairing.sealPresentationAsPhone(offer, presented, key).toString('utf8')).toBe(A18.sealed);
    expect(crypto.sealPresentationWith(secret, crypto.PHONE_PAIRING_INFOS, presented, key).toString('utf8')).toBe(A18.sealed);
    const push = { ...presented, pushToken: 'ab'.repeat(32), pushEnvironment: 'production' as const };
    expect(pairing.sealPresentationAsPhone(offer, push, key).toString('utf8')).toBe(A18.sealedPush);
    expect(crypto.sealPresentationWith(secret, crypto.PHONE_PAIRING_INFOS, push, key).toString('utf8')).toBe(A18.sealedPush);
    // The share infos seal under another key and challenge: the same keys, other bytes.
    const shared = crypto.sealPresentationWith(secret, crypto.SHARE_PAIRING_INFOS, presented, key).toString('utf8');
    expect(shared).not.toBe(A18.sealed);
    fixedIv = null;
    // What door-crypto seals, door-crypto opens, under the same infos alone.
    const body = JSON.parse(A18.sealed) as PocketSealedPresentation;
    expect(crypto.openPresentationWith(secret, crypto.PHONE_PAIRING_INFOS, body)).toEqual({
      ck: A18.clientKey,
      ek: A18.signingKey,
      label: 'A18 phone',
      xk: A18.exchangeKey
    });
    expect(crypto.openPresentationWith(secret, crypto.SHARE_PAIRING_INFOS, body)).toBeNull();
    expect(crypto.presentationProofHolds(A18.challenge, body)).toBe(true);
    expect(crypto.presentationProofHolds(crypto.pairingChallengeOf(secret, crypto.SHARE_PAIRING_INFOS), body)).toBe(false);
    // An invite's id, spelled here.
    expect(crypto.inviteIdOf(secret)).toBe(
      createHash('sha256').update(`tortie-share-id-v1\n${A18.secret}`).digest('hex').slice(0, 32)
    );
    // The four infos, four distinct strings.
    expect(
      new Set([
        crypto.PHONE_PAIRING_INFOS.seal,
        crypto.PHONE_PAIRING_INFOS.challenge,
        crypto.SHARE_PAIRING_INFOS.seal,
        crypto.SHARE_PAIRING_INFOS.challenge
      ]).size
    ).toBe(4);
  });
});

// ---------------------------------------------------------------------------
// The link, the secret and the store
// ---------------------------------------------------------------------------

describe('the link and the secret', () => {
  it('D18: the link is tortie://join? with exactly v, h, p, fp, dk, dx, ps, n and e, in that order', () => {
    const h = host();
    const made = share(h);
    const url = new URL(made.link);
    expect(made.link.startsWith('tortie://join?')).toBe(true);
    expect([...url.searchParams.keys()]).toEqual(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e']);
    const stored = h.store().invites?.[0] as PocketStoredInvite;
    expect(url.searchParams.get('v')).toBe('3');
    expect(Buffer.from(url.searchParams.get('h') ?? '', 'base64url').toString('utf8')).toBe(NAME);
    expect(url.searchParams.get('p')).toBe('8443');
    expect(url.searchParams.get('fp')).toBe(PIN);
    expect(url.searchParams.get('dk')).toBe(h.identity.signPublic);
    expect(url.searchParams.get('dx')).toBe(h.identity.exchangePublic);
    expect(url.searchParams.get('ps')).toBe(stored.secret);
    expect(Buffer.from(url.searchParams.get('n') ?? '', 'base64url').toString('utf8')).toBe('p1');
    expect(url.searchParams.get('e')).toBe(String(stored.end));
    expect(url.searchParams.get('e')).toMatch(/^\d{13}$/);
    expect(made.link.length).toBeLessThanOrEqual(1024);
    expect(made.link).toBe(joinLinkOf(stored, h.rawFields(), h.identity, PIN));
    // Copy link later composes the same link, and nothing for a door not answering.
    expect(h.invites.copyLink(made.invite)).toBe(made.link);
    h.pin.value = null;
    expect(h.invites.copyLink(made.invite)).toBeNull();
    // The id is the one its secret derives, and the secret is 16 bytes.
    expect(Buffer.from(stored.secret, 'base64url').length).toBe(16);
    expect(stored.id).toBe(createHash('sha256').update(`tortie-share-id-v1\n${stored.secret}`).digest('hex').slice(0, 32));
  });

  it('D7: the secret is in the store, never in the record, a line or a log; it leaves the store at the join', () => {
    const h = host();
    const made = share(h);
    const ps = secretOfLink(made.link);
    const hex = Buffer.from(ps, 'base64url').toString('hex');
    const record = recordFile();
    expect(record).not.toContain(ps);
    expect(record).not.toContain(hex);
    expect(storePlaintexts[storePlaintexts.length - 1]).toContain(ps);
    expect(JSON.stringify(logCalls)).not.toContain(ps);
    expect(h.invites.present(presentationOf(ps, makeMac('Studio'))).state).toBe('allowed');
    expect(storePlaintexts[storePlaintexts.length - 1]).not.toContain(ps);
    expect(recordFile()).not.toContain(ps);
    expect(JSON.stringify(logCalls)).not.toContain(ps);
    // And once used, the link no longer works for anybody.
    expect(h.invites.present(presentationOf(ps, makeMac('late')))).toEqual({ state: 'refused' });
    expect(h.invites.cancel(made.invite)).toBe('joined');
  });

  it('D9, D14: a join records the device at Read in the folder, hears it once, and its record holds the lines after', () => {
    const h = host();
    const made = share(h);
    const heard: PocketPhoneFields[] = [];
    const off = h.invites.onJoined((d) => heard.push(d));
    const mac = makeMac('Studio');
    expect(h.invites.present(presentationOf(secretOfLink(made.link), mac)).state).toBe('allowed');
    off();
    expect(heard.length).toBe(1);
    const device = h.store().phones[0] as PocketPhoneFields;
    expect(heard[0]).toEqual(device);
    expect(device.id).toBe(phoneIdOf(mac.signPublic));
    // PHASE 380 (D4; moved on purpose): a Sessions draft is every agent's, and the join copies it.
    // PHASE 380.1 (build/p3801/SPEC.md D4; moved on purpose): every agent's and the folder's shells'.
    expect(device.scope).toEqual({ project: P1, level: 'read', agent: '*+shell', routes: READ_SORTED, invite: made.invite });
    expect(device.pushToken).toBe('');
    const recorded = JSON.parse(recordFile()) as { confirmations: Record<string, { lines: string[]; at: number }> };
    expect(recorded.confirmations['pocket:door']?.lines).toEqual(describePocketDoor(h.rawFields()).lines);
    expect(recorded.confirmations['pocket:door']?.at).toBe(NOW);
    expect(describePocketDoor(h.rawFields()).lines).toContain(
      `Allows "Studio", key ${pairing.pairFingerprint(mac.signPublic, mac.exchangePublic, mac.clientPublic)}, to read the agent and shell sessions in ${P1}`
    );
    expect(h.store().joins).toEqual([
      { device: device.id, at: NOW, challenge: challengeOf(secretOfLink(made.link), SHARE.challenge), cert: certOf(mac.clientPublic), until: NOW + POCKET_RESERVE_MS }
    ]);
  });

  it('restorePocketRecord writes back only a record naming the door as it stands, over the record it expects', () => {
    const h = host();
    const fields = h.rawFields();
    const kept = JSON.parse(recordFile()).confirmations['pocket:door'];
    const file = recordFile();
    const made = share(h);
    const after = h.rawFields();
    const onFile = pocketExecutionHash(after);
    // A record that does not name the fields handed: refused.
    expect(restorePocketRecord(after, kept, onFile)).toBe(false);
    // The wrong record expected on file: refused.
    expect(restorePocketRecord(fields, kept, 'f'.repeat(64))).toBe(false);
    expect(recordFile()).not.toBe(file);
    expect(h.invites.cancel(made.invite)).toBe('cancelled');
    expect(recordFile()).toBe(file);
  });
});

// ---------------------------------------------------------------------------
// N2b — Phase 382.1 (build/p3821/SPEC.md D1, §0.1 R): a volume root's honest link
// ---------------------------------------------------------------------------

describe('N2b', () => {
  it('N2b: a project at the volume root is shared as `/`, and the shipping parser still reads that link', async () => {
    const { parseJoinLink } = await import('../../sharing/link');
    const { projectNameForPath } = await import('../../projects/name');
    const h = host();
    const name = projectNameForPath('/');
    expect(name).toBe('/');
    const made = share(h, '/', name);
    expect(Buffer.from(new URL(made.link).searchParams.get('n') ?? '', 'base64url').toString('utf8')).toBe('/');
    const read = parseJoinLink(made.link);
    expect(read.ok).toBe(true);
    if (read.ok) expect(read.link.name).toBe('/');
  });
});
