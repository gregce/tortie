/**
 * Phase 382.1 (build/p3821/SPEC.md D1, D2, §6): a join link's project name
 * cannot make a joined tab's root look like a folder on this Mac.
 *
 *   N1  every name holding `/`, but `/` itself, reads refused `n` with
 *       `This is not a Tortie link.`
 *   N2  `/` itself (a volume root's, the one honest name holding it) is read,
 *       and its token is `/ on mac`
 *   N3  a join stored before this phase with such a name is read back whole,
 *       its name and token exactly as stored (no rename)
 *   N4  every honest name reads as the parent read it: spaces, dots, accents,
 *       a backslash and the two look-alikes of `/` among them
 *
 * The link is built here by hand, as `./p378-link.test.ts` builds it; every
 * key, name and folder is made up (`mac.tail00000.ts.net`).
 */

import { createHash, createPrivateKey, createPublicKey } from 'node:crypto';
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

const where = vi.hoisted(() => ({ userData: '' }));

vi.mock('electron', () => ({
  app: { getPath: () => where.userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(text, 'utf8'),
    decryptString: (buf: Buffer) => buf.toString('utf8')
  },
  BrowserWindow: { getAllWindows: () => [] }
}));
vi.mock('../../typed-ipc', () => ({ handle: () => undefined }));
vi.mock('../../typed-events', () => ({ broadcastEvent: () => undefined, sendEvent: () => undefined }));
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

where.userData = realpathSync(mkdtempSync(join(tmpdir(), 'p3821-link-')));
afterAll(() => rmSync(where.userData, { recursive: true, force: true }));

const { parseJoinLink, JOIN_LINK_NOT_TORTIE } = await import('../link');
const { folderTokenOf } = await import('../sessions');
const { sharedJoinOf } = await import('../store');

const b64u = (b: Buffer | string): string => Buffer.from(b).toString('base64url');

/** A real key of its kind from a fixed seed, as `./p378-link.test.ts` makes one. */
function spkiFromSeed(kind: 'ed25519' | 'x25519', seed: number): string {
  const prefix = kind === 'ed25519' ? '302e020100300506032b657004220420' : '302e020100300506032b656e04220420';
  const pkcs8 = Buffer.concat([Buffer.from(prefix, 'hex'), Buffer.alloc(32, seed)]);
  return b64u(createPublicKey(createPrivateKey({ key: pkcs8, format: 'der', type: 'pkcs8' })).export({ format: 'der', type: 'spki' }));
}

const HOST = 'mac.tail00000.ts.net';
const FROM = 'mac';
const ENDS = 1_800_000_000_000;

/** A link naming its project `name`, every other key honest. */
function linkNamed(name: string): string {
  const fields: [string, string][] = [
    ['v', '3'],
    ['h', b64u(HOST)],
    ['p', '8443'],
    ['fp', b64u(createHash('sha256').update('a made-up door key').digest())],
    ['dk', spkiFromSeed('ed25519', 7)],
    ['dx', spkiFromSeed('x25519', 9)],
    ['ps', b64u(Buffer.alloc(16, 0x5a))],
    ['n', b64u(name)],
    ['e', String(ENDS)]
  ];
  return `tortie://join?${fields.map(([k, v]) => `${k}=${v}`).join('&')}`;
}

describe('N1: a name holding `/` is refused', () => {
  it('N1: every name holding `/`, but `/` itself, reads refused `n`', () => {
    const names = ['/x', 'a/b', './x', '../x', '/..', 'x/', '//', '/x/../y', `${'a'.repeat(63)}/`, 'a / b'];
    for (const name of names) {
      const read = parseJoinLink(linkNamed(name));
      expect(read.ok, name).toBe(false);
      if (!read.ok) {
        expect(read.reason, name).toBe('n');
        expect(read.sentence, name).toBe(JOIN_LINK_NOT_TORTIE);
      }
    }
  });
});

describe('N2: the volume root', () => {
  it('N2: `/` itself is read, and its token is `/ on mac`', () => {
    const read = parseJoinLink(linkNamed('/'));
    expect(read.ok).toBe(true);
    if (!read.ok) return;
    expect(read.link.name).toBe('/');
    expect(read.link.from).toBe(FROM);
    expect(folderTokenOf(read.link.name ?? read.link.from, read.link.from)).toBe('/ on mac');
  });
});

describe('N3: a join stored before this phase', () => {
  it('N3: a stored record named `/x` is read back whole, name and token as stored', () => {
    const device = {
      signingKey: b64u('signing'),
      exchangeKey: b64u('exchange'),
      clientKey: b64u('client'),
      signPrivate: b64u('sign-private'),
      exchangePrivate: b64u('exchange-private'),
      clientPrivate: b64u('client-private'),
      cert: b64u('cert')
    };
    const raw = {
      id: '0123456789abcdef',
      host: HOST,
      port: 8443,
      fp: b64u(Buffer.alloc(32, 7)),
      dk: b64u('dk'),
      dx: b64u('dx'),
      from: FROM,
      name: '/x',
      folder: '/x on mac',
      label: 'Test Mac',
      open: true,
      joinedAt: 1_800_000_000_000,
      device
    };
    const read = sharedJoinOf(raw);
    expect(read).not.toBeNull();
    expect(read?.name).toBe('/x');
    expect(read?.folder).toBe('/x on mac');
  });
});

describe('N4: every honest name reads as before', () => {
  it('N4: each honest name is read with the same name; ` / ` is still refused', () => {
    const names = ['p1', 'my app', 'v1.2.3', 'café über', 'プロジェクト', 'p1 · the app', 'app 🐈', 'a\\b', '\\', 'a∕b', '∕x', 'a／b', '／x', '.', '..'];
    for (const name of names) {
      const read = parseJoinLink(linkNamed(name));
      expect(read.ok, name).toBe(true);
      if (read.ok) {
        expect(read.link.name, name).toBe(name);
        expect(folderTokenOf(name, read.link.from), name).toBe(`${name} on mac`);
      }
    }
    const spaced = parseJoinLink(linkNamed(' / '));
    expect(spaced.ok ? 'ok' : spaced.reason).toBe('n');
  });
});
