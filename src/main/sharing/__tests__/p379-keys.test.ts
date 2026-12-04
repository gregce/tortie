/**
 * Phase 379 (build/p379/SPEC.md D23 to D28, §9.1 rows KY1 to KY12): Send keys.
 * His chosen names, their values read at his press, sealed to ONE device, kept
 * on his Mac only as ciphertext, carried only by that device's hold, kept by
 * the second Mac whole or not at all, and handed to a Claude Code session as
 * the tmux client's environment, never an argument.
 *
 * Every key is MADE UP here: a canary nobody holds, planted, then searched
 * for. No real key, keychain, vault, login shell or launch environment of his
 * is read: the world `keys.ts` reads (his door, the hub rows, the folder the
 * release is kept in, the login shell, the vault, the joins) is handed in
 * through its test seam, and tmux is a recorder. Nothing here starts tmux, a
 * shell or any process.
 *
 * WHICH CLAUSE EACH ROW WOULD FAIL WITHOUT:
 *
 *  - KY1 fails if the chooser stops asking D23's name rule
 *    (`receivedKeyNameRefusal`: the received-key allow shape and the
 *    shell-variable rule), or `setKeyNames` keeps a set with a refused name.
 *  - KY2 fails if `sendKeys` stops holding each value to `keyValueRefusal`, or
 *    stops counting what it did not send.
 *  - KY3 fails if the additional data stops naming the door, the device or the
 *    generation, or the seal stops being one device's key.
 *  - KY4 fails if anything but the sealed blob is written under his profile.
 *  - KY5 to KY7 fail if `releaseFor` answers another device's release, answers
 *    a generation the hold already holds, or Remove leaves it.
 *  - KY8 fails if `receiveRelease` keeps a release with one bad name in it.
 *  - KY9 fails if `builderKeysEnvFor` answers a name the second person did not
 *    accept, a name the pane's own `-e` set holds, or keys for another agent
 *    or another folder.
 *  - KY10 fails if `createSession` puts a key in `args` or drops `noStart`.
 *  - KY11 fails if any of the three modules writes `process.env` or logs.
 *  - KY12 fails if the exec plane composes anything for a remote context
 *    handed `env` or `noStart`.
 */

import { createHash, generateKeyPairSync, type KeyObject } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// ---------------------------------------------------------------------------
// The recorders, hoisted above every import they replace
// ---------------------------------------------------------------------------

/** Every tmux call `createSession` made, with the options it handed the door. */
const tmuxCalls = vi.hoisted(() => [] as Array<{ args: string[]; options: Record<string, unknown> | undefined }>);
/** What `show-options -gv update-environment` answers, and which names `show-environment` finds. */
const tmuxWorld = vi.hoisted(() => ({ listed: [] as string[], present: new Set<string>(), sessionGone: false }));
/** Every argv the exec plane composed. */
const composed = vi.hoisted(() => [] as unknown[]);
/** The sealed confirm records `acceptedKeyNames` reads. */
const confirmRows = vi.hoisted(() => ({ rows: {} as Record<string, unknown>, sealKnown: true }));

vi.mock('../../tmux/supervisor', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../tmux/supervisor')>();
  return {
    ...actual,
    execTmux: (args: string[], options?: Record<string, unknown>) => {
      tmuxCalls.push({ args: [...args], options });
      const verb = args[0];
      if (verb === 'list-sessions') return Promise.resolve('');
      if (verb === 'show-options') return Promise.resolve(tmuxWorld.listed.map((n) => `${n}\n`).join(''));
      if (verb === 'new-session') return Promise.resolve('$7 1700000000 0 1  4242 p379\n');
      if (verb === 'show-environment') {
        if (tmuxWorld.sessionGone) {
          const err = Object.assign(new Error('gone'), {
            payload: { code: 'SESSION_NOT_FOUND', message: 'Session not found.', detail: 'no such session' }
          });
          return Promise.reject(err);
        }
        const name = args[args.length - 1] as string;
        return tmuxWorld.present.has(name)
          ? Promise.resolve(`${name}=the value tmux holds\n`)
          : Promise.reject(
              Object.assign(new Error('unknown variable'), {
                payload: { code: 'UNKNOWN', message: 'unknown variable', detail: `unknown variable: ${name}` }
              })
            );
      }
      return Promise.resolve('');
    }
  };
});

vi.mock('../../machines/context', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../machines/context')>();
  return {
    ...actual,
    tmuxCommand: (...a: Parameters<typeof actual.tmuxCommand>) => {
      composed.push(a[1]);
      return actual.tmuxCommand(...a);
    }
  };
});

vi.mock('../../config/confirm-record', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../config/confirm-record')>()),
  readConfirmRecords: () => ({ rows: confirmRows.rows, sealKnown: confirmRows.sealKnown })
}));

const keys = await import('../keys');
const keysEnv = await import('../keys-env');
const { builderKeyStore } = await import('../../credentials/builder-keys');
const { phoneIdOf } = await import('../../pocket/pairing');
const { scopeRoutesFor } = await import('../../pocket/device-scope');
const { createSession } = await import('../../tmux/sessions');
const { execOn } = await import('../../machines/exec-plane');
const actualContext = await vi.importActual<typeof import('../../machines/context')>('../../machines/context');

import type { SharedJoinRecord } from '../store';
import type { KeysDevice, KeysWorld } from '../keys';
import type { PocketDeviceScope } from '../../pocket/device-scope';

const REPO = resolve(__dirname, '../../../..');

// ---------------------------------------------------------------------------
// A made-up world
// ---------------------------------------------------------------------------

function b64u(buf: Buffer): string {
  return buf.toString('base64url');
}

interface MadeDevice {
  readonly xPub: string;
  readonly xPriv: KeyObject;
  readonly xPrivDer: string;
  readonly sPub: string;
  readonly sPrivDer: string;
  readonly id: string;
}

function madeDevice(): MadeDevice {
  const x = generateKeyPairSync('x25519');
  const s = generateKeyPairSync('ed25519');
  const sPub = b64u(s.publicKey.export({ format: 'der', type: 'spki' }));
  return {
    xPub: b64u(x.publicKey.export({ format: 'der', type: 'spki' })),
    xPriv: x.privateKey,
    xPrivDer: b64u(x.privateKey.export({ format: 'der', type: 'pkcs8' })),
    sPub,
    sPrivDer: b64u(s.privateKey.export({ format: 'der', type: 'pkcs8' })),
    id: phoneIdOf(sPub)
  };
}

const DOOR = generateKeyPairSync('x25519');
const DOOR_DX = b64u(DOOR.publicKey.export({ format: 'der', type: 'spki' }));
const OTHER_DOOR_DX = b64u(generateKeyPairSync('x25519').publicKey.export({ format: 'der', type: 'spki' }));
const A = madeDevice();
const B = madeDevice();
const C = madeDevice();

const FOLDER = '/Users/someone/p1';
const CLONE = '/Users/someone/p1-clone';
const JOIN_A = '0123456789abcdef';
const JOIN_B = 'fedcba9876543210';

/** The made-up keys: names that pass both rules, canary values nobody holds. */
const CANARY = 'p379kyCanaryW8vT2nQx';
const VALUES: Record<string, string> = {
  P379A_API_KEY: `${CANARY}A1`,
  P379B_TOKEN: `${CANARY}B2`,
  P379C_SECRET: `${CANARY}C3`
};

function scopeOf(project: string, flavor: 'sessions' | 'orchestrator'): PocketDeviceScope {
  return {
    project,
    level: 'read',
    agent: 'claude',
    routes: scopeRoutesFor('read', flavor),
    invite: 'a'.repeat(32)
  };
}

function joinOf(id: string, device: MadeDevice, dx = DOOR_DX, orchestrator = true): SharedJoinRecord {
  return {
    id,
    host: 'mac.tail00000.ts.net',
    port: 10000,
    fp: b64u(Buffer.alloc(32, 7)),
    dk: device.sPub,
    dx,
    from: 'mac',
    name: 'p1',
    folder: 'p1 on mac',
    label: 'second',
    open: true,
    joinedAt: 1_800_000_000_000,
    device: {
      signingKey: device.sPub,
      exchangeKey: device.xPub,
      clientKey: device.sPub,
      signPrivate: device.sPrivDer,
      exchangePrivate: device.xPrivDer,
      clientPrivate: device.sPrivDer,
      cert: device.sPub
    },
    ...(orchestrator ? { orchestrator: { clone: CLONE, give: 'read' as const, setup: null, keysGen: 0 } } : {})
  };
}

interface Built {
  world: KeysWorld;
  hub: Map<string, string[]>;
  devices: Map<string, KeysDevice>;
  shellValues: Record<string, string>;
  envAsked: string[][];
  releasedDir: string;
  vaultDir: string;
  joins: SharedJoinRecord[];
}

let root = '';

function build(): Built {
  const hub = new Map<string, string[]>([[FOLDER, ['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET']]]);
  const devices = new Map<string, KeysDevice>([
    [A.id, { exchangeKey: A.xPub, signingKey: A.sPub, label: 'mac-a', scope: scopeOf(FOLDER, 'orchestrator') }],
    [B.id, { exchangeKey: B.xPub, signingKey: B.sPub, label: 'mac-b', scope: scopeOf(FOLDER, 'orchestrator') }],
    [C.id, { exchangeKey: C.xPub, signingKey: C.sPub, label: 'mac-c', scope: scopeOf(FOLDER, 'sessions') }]
  ]);
  const shellValues = { ...VALUES };
  const envAsked: string[][] = [];
  const releasedDir = join(root, 'profile', 'gmux', 'sharing', 'released');
  const vaultDir = join(root, 'second', 'gmux', 'sharing', 'builder-keys');
  const joins = [joinOf(JOIN_A, A), joinOf(JOIN_B, B)];
  const seal = {
    wrap: (text: string) => `p379-released:${Buffer.from(text, 'utf8').toString('base64')}`,
    open: (blob: unknown) =>
      typeof blob === 'string' && blob.startsWith('p379-released:')
        ? Buffer.from(blob.slice('p379-released:'.length), 'base64').toString('utf8')
        : null
  };
  const vaultSeal = {
    wrap: (text: string) => `p379-vault:${Buffer.from(text, 'utf8').toString('base64')}`,
    open: (blob: string) =>
      blob.startsWith('p379-vault:') ? Buffer.from(blob.slice('p379-vault:'.length), 'base64').toString('utf8') : null
  };
  const world: KeysWorld = {
    host: () => ({
      deviceKeys: (id) => devices.get(id) ?? null,
      doorExchangeKey: () => DOOR_DX
    }),
    hubRows: () => ({
      keyNames: (folder) => hub.get(folder) ?? null,
      setKeyNames: (folder, names) => {
        if (!hub.has(folder)) return false;
        hub.set(folder, [...names]);
        return true;
      }
    }),
    releasedDir: () => releasedDir,
    seal,
    env: async (names) => {
      envAsked.push([...names]);
      const values: Record<string, string> = {};
      const missing: string[] = [];
      for (const n of names) {
        const v = shellValues[n];
        if (v === undefined) missing.push(n);
        else values[n] = v;
      }
      return { values, missing: missing.sort(), probeFailed: false };
    },
    shellNames: async () => ({
      names: ['PATH', 'HOME', 'P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET', 'PERL5LIB', 'ANTHROPIC_API_KEY', 'GITHUB_TOKEN'],
      probeFailed: false
    }),
    vault: () => builderKeyStore(vaultDir, vaultSeal),
    joins: () => joins
  };
  return { world, hub, devices, shellValues, envAsked, releasedDir, vaultDir, joins };
}

/** Every file under a folder, as bytes. */
function bytesUnder(at: string): Buffer[] {
  if (!existsSync(at)) return [];
  const out: Buffer[] = [];
  for (const name of readdirSync(at)) {
    const path = join(at, name);
    if (statSync(path).isDirectory()) out.push(...bytesUnder(path));
    else out.push(readFileSync(path));
  }
  return out;
}

/** Every spelling a canary could hide in on disk: bytes, base64, base64url, hex, UTF-16. */
function spellingsOf(text: string): Buffer[] {
  const raw = Buffer.from(text, 'utf8');
  return [
    raw,
    Buffer.from(raw.toString('base64').replace(/=+$/, ''), 'utf8'),
    Buffer.from(raw.toString('base64url'), 'utf8'),
    Buffer.from(raw.toString('hex'), 'utf8'),
    Buffer.from(text, 'utf16le')
  ];
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'p379-keys-'));
  mkdirSync(join(root, 'profile'), { recursive: true });
  tmuxCalls.length = 0;
  composed.length = 0;
  tmuxWorld.listed = [];
  tmuxWorld.present = new Set();
  tmuxWorld.sessionGone = false;
  confirmRows.rows = {};
  confirmRows.sealKnown = true;
});

afterEach(() => {
  keys.setKeysWorldForTests(null);
  keysEnv.setKeysEnvSourcesForTests(null);
  rmSync(root, { recursive: true, force: true });
});

afterAll(() => {
  keys.stopKeys();
});

// ---------------------------------------------------------------------------
// The rows
// ---------------------------------------------------------------------------

describe('Phase 379 Send keys (D23 to D28)', () => {
  it('KY1 the name chooser offers and keeps only names both rules allow', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    const offered = keys.offeredBuilderKeyNames([
      'GITHUB_TOKEN',
      'STRIPE_SECRET_KEY',
      'PATH',
      'PERL5LIB',
      'RUBYLIB',
      'MAKEFILES',
      'ANTHROPIC_API_KEY',
      'CLAUDE_CODE_OAUTH_TOKEN',
      'CLAUDE_ENV_FILE',
      'NODE_OPTIONS',
      'GMUX_SESSION_KEY',
      'DYLD_INSERT_KEY',
      'github_token',
      'GIT_SSH_COMMAND',
      'AWS_CONFIG_FILE_KEY',
      'GITHUB_TOKEN'
    ]);
    expect(offered).toEqual(['GITHUB_TOKEN', 'STRIPE_SECRET_KEY']);
    // The state Settings draws: chosen, how many the shell offers, sent to none yet.
    expect(await keys.keyNamesFor(FOLDER)).toEqual({
      chosen: ['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET'],
      offered: 4,
      sentTo: 0
    });
    // A set with one refused name is refused WHOLE: the stored names do not move.
    const refused = await keys.setKeyNames(FOLDER, ['GITHUB_TOKEN', 'PERL5LIB']);
    expect(refused.chosen).toEqual(['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET']);
    expect(w.hub.get(FOLDER)).toEqual(['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET']);
    // Seventeen is one more than a release carries.
    const many = Array.from({ length: 17 }, (_, i) => `P379N${String(i).padStart(2, '0')}_TOKEN`);
    expect((await keys.setKeyNames(FOLDER, many)).chosen).toHaveLength(3);
    // A set that holds is kept, sorted and unique.
    const kept = await keys.setKeyNames(FOLDER, ['STRIPE_SECRET_KEY', 'GITHUB_TOKEN', 'GITHUB_TOKEN']);
    expect(kept.chosen).toEqual(['GITHUB_TOKEN', 'STRIPE_SECRET_KEY']);
    // A folder with no hub row keeps nothing.
    expect((await keys.setKeyNames('/Users/someone/nowhere', ['GITHUB_TOKEN'])).chosen).toEqual([]);
  });

  it('KY2 values are checked at the press and a value that fails is counted, never sent', async () => {
    const w = build();
    w.shellValues['P379B_TOKEN'] = 'has a space';
    delete w.shellValues['P379C_SECRET'];
    keys.setKeysWorldForTests(w.world);
    const result = await keys.sendKeys(A.id);
    expect(result).toEqual({ sent: 1, failed: 2, sentence: 'Sent 1 key to mac-a. Remove cannot take them back. 2 could not be sent.' });
    // Read at the press, through the login shell door, for exactly the chosen names.
    expect(w.envAsked).toEqual([['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET']]);
    // Every value that fails: nothing sealed.
    w.shellValues['P379A_API_KEY'] = '/a/path';
    keys.setKeysWorldForTests(w.world);
    const none = await keys.sendKeys(B.id);
    expect(none).toEqual({ sent: 0, failed: 3, sentence: '3 could not be sent.' });
    expect(keys.releaseFor(B.id, 0)).toBeNull();
    // A Sessions Mac, an unknown device and no names chosen.
    expect((await keys.sendKeys(C.id)).sentence).toBe(keys.SEND_KEYS_NOT_ORCHESTRATOR);
    expect((await keys.sendKeys('0'.repeat(32))).sentence).toBe(keys.SEND_KEYS_NOT_ORCHESTRATOR);
    expect((await keys.sendKeys('../../etc')).sentence).toBe(keys.SEND_KEYS_NOT_ORCHESTRATOR);
    w.hub.set(FOLDER, []);
    expect((await keys.sendKeys(A.id)).sentence).toBe(keys.SEND_KEYS_NONE_CHOSEN);
    // Two good keys: the sentence D28 writes.
    expect(keys.sentKeysSentence(6, 'mac-a', 0)).toBe('Sent 6 keys to mac-a. Remove cannot take them back.');
  });

  it('KY3 the seal opens with that device’s key, for that door, that device and that generation only', () => {
    const plain = keys.releasePlainOf(VALUES);
    const aad = keys.releaseAadOf(DOOR_DX, A.id, 3);
    const sealed = keys.sealRelease(Buffer.from(plain), A.xPub, aad);
    expect(keys.openRelease(sealed, A.xPriv, A.xPub, aad)?.equals(plain)).toBe(true);
    // Another device's key.
    expect(keys.openRelease(sealed, B.xPriv, B.xPub, aad)).toBeNull();
    expect(keys.openRelease(sealed, B.xPriv, A.xPub, aad)).toBeNull();
    // Another context: another door, another device, an older and a newer generation.
    expect(keys.openRelease(sealed, A.xPriv, A.xPub, keys.releaseAadOf(OTHER_DOOR_DX, A.id, 3))).toBeNull();
    expect(keys.openRelease(sealed, A.xPriv, A.xPub, keys.releaseAadOf(DOOR_DX, B.id, 3))).toBeNull();
    expect(keys.openRelease(sealed, A.xPriv, A.xPub, keys.releaseAadOf(DOOR_DX, A.id, 2))).toBeNull();
    expect(keys.openRelease(sealed, A.xPriv, A.xPub, keys.releaseAadOf(DOOR_DX, A.id, 4))).toBeNull();
    // A flipped byte in the ciphertext, the tag and the ephemeral key.
    const ct = Buffer.from(sealed.ct, 'base64url');
    ct[0] = (ct[0] as number) ^ 1;
    expect(keys.openRelease({ ...sealed, ct: b64u(ct) }, A.xPriv, A.xPub, aad)).toBeNull();
    const tag = Buffer.from(sealed.tag, 'base64url');
    tag[15] = (tag[15] as number) ^ 1;
    expect(keys.openRelease({ ...sealed, tag: b64u(tag) }, A.xPriv, A.xPub, aad)).toBeNull();
    expect(keys.openRelease({ ...sealed, epk: B.xPub }, A.xPriv, A.xPub, aad)).toBeNull();
    // A shape that is not a release, and an extra field.
    expect(keys.sealedReleaseOf({ ...sealed, extra: 1 })).toBeNull();
    expect(keys.sealedReleaseOf({ ...sealed, v: 2 })).toBeNull();
    expect(keys.openRelease('not a release', A.xPriv, A.xPub, aad)).toBeNull();
    plain.fill(0);
  });

  it('KY4 his profile holds nothing but ciphertext: every planted canary is found in no file the module wrote', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    expect((await keys.sendKeys(A.id)).sent).toBe(3);
    expect((await keys.sendKeys(A.id)).sent).toBe(3);
    const files = bytesUnder(join(root, 'profile'));
    expect(files.length).toBeGreaterThan(0);
    for (const value of [...Object.values(VALUES), CANARY]) {
      for (const spelling of spellingsOf(value)) {
        for (const file of files) expect(file.includes(spelling)).toBe(false);
      }
    }
    // 0600 in a folder narrowed to 0700.
    const path = join(w.releasedDir, `${A.id}.json`);
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(statSync(w.releasedDir).mode & 0o777).toBe(0o700);
    // No keyed digest of a value is kept either: no sha256 of a canary anywhere.
    for (const value of Object.values(VALUES)) {
      const digest = createHash('sha256').update(value).digest('hex');
      for (const file of files) expect(file.includes(Buffer.from(digest))).toBe(false);
    }
  });

  it('KY5 the release rides only its own device’s hold, above the generation that hold already holds', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    await keys.sendKeys(A.id);
    const first = keys.releaseFor(A.id, 0);
    expect(first?.gen).toBe(1);
    expect(keys.releaseFor(A.id, 1)).toBeNull();
    expect(keys.releaseFor(A.id, Number.NaN)?.gen).toBe(1);
    await keys.sendKeys(A.id);
    expect(keys.releaseFor(A.id, 1)?.gen).toBe(2);
    expect(keys.releaseFor(A.id, 2)).toBeNull();
    expect(keys.releasedKeyCount(A.id)).toBe(3);
    expect((await keys.keyNamesFor(FOLDER)).sentTo).toBe(1);
    // Read again from disk by a fresh run: the same generation, still ciphertext.
    keys.setKeysWorldForTests(w.world);
    expect(keys.releaseFor(A.id, 0)?.gen).toBe(2);
    // Two presses at once run one after the other: two generations, never one twice.
    const [third, fourth] = await Promise.all([keys.sendKeys(A.id), keys.sendKeys(A.id)]);
    expect([third.sent, fourth.sent]).toEqual([3, 3]);
    expect(keys.releaseFor(A.id, 3)?.gen).toBe(4);
  });

  it('KY6 a second device’s hold never carries the first’s release, and could not open it', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    await keys.sendKeys(A.id);
    expect(keys.releaseFor(B.id, 0)).toBeNull();
    const a = keys.releaseFor(A.id, 0);
    expect(a).not.toBeNull();
    // B's own join cannot keep A's release: its key, its device id.
    expect(await keys.receiveRelease(JOIN_B, a as { gen: number; sealed: unknown })).toBe('refused');
    expect(await keys.heldKeyNames(JOIN_B)).toBeNull();
    // A's join can.
    expect(await keys.receiveRelease(JOIN_A, a as { gen: number; sealed: unknown })).toBe('kept');
    expect(await keys.heldKeyNames(JOIN_A)).toEqual({ gen: 1, names: ['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET'] });
  });

  it('KY7 Remove drops the release his Mac holds for that device', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    await keys.sendKeys(A.id);
    await keys.sendKeys(B.id);
    expect((await keys.keyNamesFor(FOLDER)).sentTo).toBe(2);
    keys.dropRelease(A.id);
    expect(keys.releaseFor(A.id, 0)).toBeNull();
    expect(keys.releasedKeyCount(A.id)).toBeNull();
    expect(existsSync(join(w.releasedDir, `${A.id}.json`))).toBe(false);
    expect(keys.releaseFor(B.id, 0)?.gen).toBe(1);
    expect((await keys.keyNamesFor(FOLDER)).sentTo).toBe(1);
    // A path that is not a device id is refused, never resolved.
    keys.dropRelease('../released');
    expect(existsSync(w.releasedDir)).toBe(true);
  });

  it('KY8 the second Mac refuses a release with one bad name WHOLE, and an older generation', async () => {
    const w = build();
    keys.setKeysWorldForTests(w.world);
    const sealAs = (values: Record<string, string>, gen: number): { gen: number; sealed: unknown } => {
      const plain = keys.releasePlainOf(values);
      const sealed = keys.sealRelease(plain, A.xPub, keys.releaseAadOf(DOOR_DX, A.id, gen));
      plain.fill(0);
      return { gen, sealed };
    };
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379A_API_KEY: `${CANARY}x`, PERL5LIB: `${CANARY}y` }, 1))).toBe('refused');
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379A_API_KEY: `${CANARY}x`, ANTHROPIC_API_KEY: `${CANARY}y` }, 1))).toBe(
      'refused'
    );
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379A_API_KEY: 'a b' }, 1))).toBe('refused');
    expect(await keys.heldKeyNames(JOIN_A)).toBeNull();
    // The opened plaintext is held to the rules on its own, before the vault's
    // own check would refuse it again: one bad pair refuses it all.
    const plainOf = (o: unknown): Buffer => Buffer.from(JSON.stringify(o), 'utf8');
    expect(keys.releaseKeysOf(plainOf({ keys: { P379A_API_KEY: `${CANARY}x`, PERL5LIB: `${CANARY}y` } }))).toBeNull();
    expect(keys.releaseKeysOf(plainOf({ keys: { P379A_API_KEY: `${CANARY}x`, CLAUDE_CODE_OAUTH_TOKEN: `${CANARY}y` } }))).toBeNull();
    expect(keys.releaseKeysOf(plainOf({ keys: { P379A_API_KEY: '~home' } }))).toBeNull();
    expect(keys.releaseKeysOf(plainOf({ keys: { P379A_API_KEY: `${CANARY}x` }, extra: 1 }))).toBeNull();
    expect(keys.releaseKeysOf(plainOf({ keys: {} }))).toBeNull();
    expect(keys.releaseKeysOf(plainOf({ keys: { P379B_TOKEN: `${CANARY}b`, P379A_API_KEY: `${CANARY}a` } }))).toEqual({
      names: ['P379A_API_KEY', 'P379B_TOKEN'],
      values: { P379A_API_KEY: `${CANARY}a`, P379B_TOKEN: `${CANARY}b` }
    });
    // A good release is kept; the same generation again, and an older one, are old.
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379A_API_KEY: `${CANARY}x` }, 2))).toBe('kept');
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379B_TOKEN: `${CANARY}z` }, 2))).toBe('old');
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379B_TOKEN: `${CANARY}z` }, 1))).toBe('old');
    // A newer one with a bad name keeps the one held.
    expect(await keys.receiveRelease(JOIN_A, sealAs({ P379B_TOKEN: `${CANARY}z`, NODE_OPTIONS: `${CANARY}q` }, 3))).toBe('refused');
    expect(await keys.heldKeyNames(JOIN_A)).toEqual({ gen: 2, names: ['P379A_API_KEY'] });
    // A generation the blob was not sealed for is refused by its own additional data.
    const real = sealAs({ P379B_TOKEN: `${CANARY}z` }, 4);
    expect(await keys.receiveRelease(JOIN_A, { gen: 5, sealed: real.sealed })).toBe('refused');
    // A join with no Orchestrator block, and no join at all.
    w.joins.push(joinOf('1111111111111111', A, DOOR_DX, false));
    expect(await keys.receiveRelease('1111111111111111', sealAs({ P379B_TOKEN: `${CANARY}z` }, 9))).toBe('refused');
    expect(await keys.receiveRelease('2222222222222222', sealAs({ P379B_TOKEN: `${CANARY}z` }, 9))).toBe('refused');
    // Leave forgets it.
    await keys.forgetJoinKeys(JOIN_A);
    expect(await keys.heldKeyNames(JOIN_A)).toBeNull();
  });

  it('KY9 builderKeysEnvFor answers only accepted names, minus the pane’s own -e names, for Claude Code in the clone', async () => {
    const record = {
      gen: 1,
      names: ['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET'],
      values: { ...VALUES }
    };
    let accepted: string[] | null = ['P379A_API_KEY', 'P379B_TOKEN'];
    keysEnv.setKeysEnvSourcesForTests({
      joins: () => [{ id: JOIN_A, clone: CLONE }],
      accepted: () => accepted,
      record: async () => record
    });
    const env = await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'claude', paneEnvNames: ['GMUX_SESSION_ID'] });
    expect(env).toEqual({ P379A_API_KEY: VALUES['P379A_API_KEY'], P379B_TOKEN: VALUES['P379B_TOKEN'] });
    // Inside the clone; the person's own -e name wins.
    expect(
      await keysEnv.builderKeysEnvFor({ cwd: `${CLONE}/sub/dir`, agent: 'claude', paneEnvNames: ['P379A_API_KEY'] })
    ).toEqual({ P379B_TOKEN: VALUES['P379B_TOKEN'] });
    // Another agent, another folder, a folder that only begins like the clone.
    expect(await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'codex', paneEnvNames: [] })).toEqual({});
    expect(await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'shell', paneEnvNames: [] })).toEqual({});
    expect(await keysEnv.builderKeysEnvFor({ cwd: FOLDER, agent: 'claude', paneEnvNames: [] })).toEqual({});
    expect(await keysEnv.builderKeysEnvFor({ cwd: `${CLONE}-other`, agent: 'claude', paneEnvNames: [] })).toEqual({});
    // Nothing accepted yet: nothing given, whatever the vault holds.
    accepted = null;
    expect(await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'claude', paneEnvNames: [] })).toEqual({});
    // A source that throws answers no keys and never throws.
    keysEnv.setKeysEnvSourcesForTests({
      joins: () => {
        throw new Error('the joins file could not be read');
      },
      accepted: () => accepted,
      record: async () => record
    });
    expect(await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'claude', paneEnvNames: [] })).toEqual({});
  });

  it('KY9 the accepted set is the sealed confirm record’s, its lines hashed again', () => {
    const names = ['P379B_TOKEN', 'P379A_API_KEY'];
    const record = keysEnv.sharedKeysConfirmRecord(JOIN_A, names, 1_800_000_000_000);
    expect(record.id).toBe(`shared-keys:${JOIN_A}`);
    expect(record.algorithm).toBe('sha256-shared-keys-v1');
    expect(record.lines).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
    confirmRows.rows = { [record.id]: record };
    expect(keysEnv.acceptedKeyNames(JOIN_A)).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
    // Lines edited after the seal: the hash no longer holds.
    confirmRows.rows = { [record.id]: { ...record, lines: [...record.lines, 'P379C_SECRET'] } };
    expect(keysEnv.acceptedKeyNames(JOIN_A)).toBeNull();
    // Another join's acceptance is not this join's.
    confirmRows.rows = { [`shared-keys:${JOIN_B}`]: { ...record, id: `shared-keys:${JOIN_B}` } };
    expect(keysEnv.acceptedKeyNames(JOIN_B)).toBeNull();
    // A seal not known yet accepts nothing.
    confirmRows.rows = { [record.id]: record };
    confirmRows.sealKnown = false;
    expect(keysEnv.acceptedKeyNames(JOIN_A)).toBeNull();
  });

  it('KY10 createSession puts no key in args, lists each name once, creates under -N and leaves the session environment clean', async () => {
    const cwd = mkdtempSync(join(root, 'cwd-'));
    tmuxWorld.listed = ['DISPLAY', 'P379B_TOKEN'];
    tmuxWorld.present = new Set(['P379A_API_KEY', 'P379B_TOKEN']);
    const info = await createSession({
      displayName: 'orchestrator',
      cwd,
      argv: ['claude'],
      env: { GMUX_SESSION_ID: 'p379', P379C_SECRET: 'from-e' },
      secretEnv: { ...VALUES }
    });
    expect(info.sessionId).toBe('$7');
    // No argument of any call holds a value.
    for (const call of tmuxCalls) {
      for (const arg of call.args) {
        for (const value of [VALUES['P379A_API_KEY'], VALUES['P379B_TOKEN'], VALUES['P379C_SECRET']]) {
          expect(arg.includes(value as string)).toBe(false);
        }
      }
    }
    const verbs = tmuxCalls.map((c) => c.args.slice(0, 4).join(' '));
    expect(verbs).toEqual([
      'list-sessions -F #{session_id} #{session_created} #{session_attached} #{session_windows} #{@gmux-id} #{session_name}',
      'show-options -gv update-environment',
      // Listed only where the option did not list it already; the person's own -e name is not a key here.
      'set-option -ga update-environment P379A_API_KEY',
      expect.stringMatching(/^new-session -d -P -F/),
      `show-environment -t $7 P379A_API_KEY`,
      `show-environment -t $7 P379B_TOKEN`,
      `set-environment -t $7 -u`,
      `set-environment -t $7 -u`
    ]);
    const create = tmuxCalls.find((c) => c.args[0] === 'new-session');
    expect(create?.options).toEqual({
      env: { P379A_API_KEY: VALUES['P379A_API_KEY'], P379B_TOKEN: VALUES['P379B_TOKEN'] },
      noStart: true
    });
    expect(create?.args.filter((a) => a === '-e')).toHaveLength(2);
    expect(create?.args).toContain('P379C_SECRET=from-e');
    expect(tmuxCalls.filter((c) => c.args[0] === 'set-environment').map((c) => c.args[4])).toEqual([
      'P379A_API_KEY',
      'P379B_TOKEN'
    ]);
    // Without keys: the one call it always was, with no options.
    tmuxCalls.length = 0;
    await createSession({ displayName: 'plain', cwd, argv: ['claude'], env: { GMUX_SESSION_ID: 'p379' }, secretEnv: {} });
    expect(tmuxCalls.map((c) => c.args[0])).toEqual(['list-sessions', 'new-session']);
    expect(tmuxCalls[1]?.options).toBeUndefined();
  });

  it('KY10 a key that did not reach the session fails the keyed create and ends the session it made; a bad key starts nothing', async () => {
    const cwd = mkdtempSync(join(root, 'cwd-'));
    tmuxWorld.listed = [];
    tmuxWorld.present = new Set(['P379A_API_KEY']);
    await expect(
      createSession({ displayName: 'orchestrator', cwd, argv: ['claude'], secretEnv: { P379A_API_KEY: 'v1', P379B_TOKEN: 'v2' } })
    ).rejects.toMatchObject({
      payload: { code: 'SPAWN_FAILED', message: 'The builder keys did not reach the session. Start it again.' }
    });
    expect(tmuxCalls.map((c) => c.args[0]).slice(-1)).toEqual(['kill-session']);
    expect(tmuxCalls.slice(-1)[0]?.args).toEqual(['kill-session', '-t', '$7']);
    // A session that ended on its own took its environment with it; the create answers as before.
    tmuxCalls.length = 0;
    tmuxWorld.sessionGone = true;
    const gone = await createSession({ displayName: 'quick', cwd, argv: ['claude'], secretEnv: { P379A_API_KEY: 'v1' } });
    expect(gone.sessionId).toBe('$7');
    expect(tmuxCalls.some((c) => c.args[0] === 'kill-session')).toBe(false);
    // A pair tmux could not carry starts nothing at all, and the refusal names no value.
    const refusedPairs: Array<Record<string, string>> = [
      { 'BAD=NAME': 'v' },
      { 'GLOB*_KEY': 'v' },
      { P379A_API_KEY: 'nul\u0000inside' },
      { P379A_API_KEY: 'x'.repeat(8_193) },
      { P379A_API_KEY: '' }
    ];
    for (const secretEnv of refusedPairs) {
      tmuxCalls.length = 0;
      await expect(createSession({ displayName: 'refused', cwd, argv: ['claude'], secretEnv })).rejects.toMatchObject({
        payload: { code: 'INVALID_INPUT', message: 'Tortie will not hand that key to a session. Nothing was started.' }
      });
      expect(tmuxCalls).toEqual([]);
    }
  });

  it('KY11 none of the three modules writes process.env or logs', async () => {
    for (const rel of ['src/main/sharing/keys.ts', 'src/main/sharing/keys-env.ts', 'src/main/credentials/builder-keys.ts']) {
      const code = readFileSync(join(REPO, rel), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');
      expect(/process\.env(?:\.[A-Za-z_]\w*|\[[^\]]*\])\s*=(?!=)/.test(code), rel).toBe(false);
      expect(/Object\.assign\(\s*process\.env|delete\s+process\.env|process\.env\s*=(?!=)/.test(code), rel).toBe(false);
      expect(/\bgetLog\s*\(|\bconsole\s*\.|from\s+'\.\.\/log'/.test(code), rel).toBe(false);
    }
    // And driven: the environment is the same object, unchanged, after a send, a receive and a read.
    const before = JSON.stringify(process.env);
    const w = build();
    keys.setKeysWorldForTests(w.world);
    await keys.sendKeys(A.id);
    const release = keys.releaseFor(A.id, 0);
    expect(await keys.receiveRelease(JOIN_A, release as { gen: number; sealed: unknown })).toBe('kept');
    keysEnv.setKeysEnvSourcesForTests({
      joins: () => [{ id: JOIN_A, clone: CLONE }],
      accepted: () => ['P379A_API_KEY'],
      record: () => w.world.vault().read(JOIN_A)
    });
    expect(await keysEnv.builderKeysEnvFor({ cwd: CLONE, agent: 'claude', paneEnvNames: [] })).toEqual({
      P379A_API_KEY: VALUES['P379A_API_KEY']
    });
    expect(JSON.stringify(process.env)).toBe(before);
    for (const value of Object.values(VALUES)) {
      expect(Object.values(process.env).includes(value)).toBe(false);
    }
  });

  it('KY12 the exec plane refuses a client environment or -N for a remote context before composing anything', async () => {
    const remote = {
      kind: 'remote' as const,
      machineId: 'far',
      sshBin: '/usr/bin/false',
      host: 'far.invalid',
      user: null,
      port: null,
      remoteTmuxPath: '/usr/bin/tmux',
      socket: 'gmux-p379-test',
      controlPath: join(root, 'cm'),
      hostKeys: { tortie: join(root, 'kh1'), user: join(root, 'kh2') }
    } as unknown as Parameters<typeof execOn>[0];
    composed.length = 0;
    await expect(execOn(remote, ['show-options', '-gv', 'x'], { env: { P379A_API_KEY: 'v' } })).rejects.toMatchObject({
      payload: { code: 'INVALID_INPUT', message: 'Tortie hands a key only to a session on this Mac.' }
    });
    await expect(execOn(remote, ['show-options', '-gv', 'x'], { noStart: true })).rejects.toMatchObject({
      payload: { code: 'INVALID_INPUT' }
    });
    expect(composed).toEqual([]);
    // The pure composer refuses -N for a machine too, rather than drop it.
    expect(() => actualContext.tmuxCommand(remote, ['new-session'], [], true)).toThrow();
    // And composes -N for this Mac, after the configuration file, only when asked.
    const local = {
      kind: 'local' as const,
      machineId: 'local' as const,
      bin: '/opt/tmux',
      socket: 'gmux-p379-test',
      confPath: '/conf',
      binSource: 'vendored',
      packaged: false
    } as unknown as Parameters<typeof execOn>[0];
    expect(actualContext.tmuxCommand(local, ['new-session'], [], true).argv).toEqual([
      '-L',
      'gmux-p379-test',
      '-f',
      '/conf',
      '-N',
      'new-session'
    ]);
    expect(actualContext.tmuxCommand(local, ['new-session']).argv).toEqual(['-L', 'gmux-p379-test', '-f', '/conf', 'new-session']);
    // A local pair that Node would quote in its own refusal is refused first, naming no value.
    await expect(execOn(local, ['show-options', '-gv', 'x'], { env: { P379A_API_KEY: 'a\u0000b' } })).rejects.toMatchObject({
      payload: { code: 'INVALID_INPUT', message: 'Tortie will not hand that key to a session.' }
    });
    expect(composed).toEqual([]);
  });
});
