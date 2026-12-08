/**
 * Phase 382's THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line";
 * build/p382/SPEC.md D23): a joined Mac's FILES LINE, counted apart from its
 * source's four, at the door.
 *
 *   LM1 THE COUNT AS THE PARENT KEPT IT: four places per source, the fifth
 *       refused, released once; a ticket is still its own release.
 *   LM2 THE SPARE: one connection past the four, at most one at once, which
 *       takes a place only while one is free, gives none back until it has
 *       one, and is woken when a line of its source still in its handshake
 *       proves a files line and gives its place back.
 *   FL1 A SOURCE HOLDING FOUR: a joined Mac whose pin says files opens its
 *       files line as the fifth and is answered on it; a fifth ordinary line
 *       from the same source is still refused `source-cap` before a byte of
 *       HTTP, and the files line takes no place of the four.
 *   FL2 NOTHING ELSE IS COUNTED APART: the files protocol named by a phone
 *       whose pin says nothing of files, by a key nobody paired, with no
 *       certificate, and by the joined Mac a second time while its line is
 *       open: each refused before a byte of HTTP.
 *   FL3 NOTHING ELSE RIDES IT: on a files line every other route is refused
 *       `route` (404) with main asked nothing; on any other line a files route
 *       is refused the same way.
 *   FL4 IT GOES WHEN ITS GRANT GOES: a pin update that no longer says files cuts
 *       the files line at once.
 *   FL5 THE PHONE KEEPS ITS LINE: three lines held, the files line in its
 *       handshake and holding the fourth place, a phone behind the same
 *       address finishes its handshake first: it waits, and takes the place the
 *       files line gives back.
 *
 * THIS FILE IS MAIN, as `./p379-peer-listener.test.ts` is: the SHIPPING
 * `createDoorListener` over real loopback TLS. The client is written here, its
 * PROXY v2 header and its ALPN its own. Every listener is stopped and killed,
 * and every client socket destroyed, in `afterEach`.
 */

import { createHash, generateKeyPairSync, type KeyObject } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { connect as netConnect, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Duplex } from 'node:stream';
import { connect as tlsConnect, type TLSSocket } from 'node:tls';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { POCKET_ROUTE_IDS } from '@shared/ipc/pocket';

import { createDoorListener, type DoorListenerHandle } from '../listener';
import { PER_SOURCE_MAX, SHARE_FILES_ALPN, SHARE_WINDOW_ALPN, createSourceLimiter } from '../limits';
import { readProxyV2 } from '../proxy-v2';
import { POCKET_FILES_ROUTE_IDS, POCKET_PEER_ROUTE_IDS, type PocketPeerRouteId } from '../table';
import type { DoorForwarded, DoorPin, FromDoor, ToDoor } from '../wire';
import { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity, issueClientCertificate, type IdentitySealPort } from '../../tls';

const NAME = 'mac.tail00000.ts.net';
const PUBLIC_PORT = 10000;
const HOST = `${NAME}:${String(PUBLIC_PORT)}`;
const PEERS: PocketPeerRouteId[] = [...POCKET_PEER_ROUTE_IDS, ...POCKET_FILES_ROUTE_IDS];

let dir = '';
let doorKey = '';
let doorCert = '';

const seal: IdentitySealPort = {
  available: () => true,
  seal: (text) => Buffer.from(`${POCKET_TLS_SEAL_PREFIX}${text}`).toString('base64'),
  open: (blob) => {
    if (typeof blob !== 'string' || blob.length === 0) return '';
    const text = Buffer.from(blob, 'base64').toString('utf8');
    return text.startsWith(POCKET_TLS_SEAL_PREFIX) ? text.slice(POCKET_TLS_SEAL_PREFIX.length) : '';
  }
};

interface Device {
  readonly id: string;
  readonly key: string;
  readonly cert: string;
  readonly pin: string;
}

function pem(der: Buffer, label: string): string {
  return `-----BEGIN ${label}-----\n${der.toString('base64').replace(/.{1,64}/g, '$&\n')}-----END ${label}-----\n`;
}

function makeDevice(id: string): Device {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  return {
    id,
    key: (privateKey as KeyObject).export({ type: 'pkcs8', format: 'pem' }).toString(),
    cert: pem(issueClientCertificate(doorKey, spki.toString('base64url'), Date.now()), 'CERTIFICATE'),
    pin: createHash('sha256').update(spki).digest('base64url')
  };
}

/** The joined Mac granted files, his phone, and a key nobody paired. */
let mac: Device;
let phone: Device;
let stranger: Device;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'p382-files-line-'));
  const made = ensureDoorIdentity({ path: join(dir, 'identity.json'), seal, names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error(`no identity: ${made.reason}`);
  doorKey = made.identity.keyPem;
  doorCert = made.identity.certPem;
  mac = makeDevice('a'.repeat(32));
  phone = makeDevice('b'.repeat(32));
  stranger = makeDevice('c'.repeat(32));
});

afterAll(() => {
  rmSync(dir, { recursive: true, force: true });
});

interface Main {
  readonly door: DoorListenerHandle;
  readonly port: number;
  readonly requests: DoorForwarded[];
  words(): string[];
}

const doors: DoorListenerHandle[] = [];
const sockets: (Socket | TLSSocket | Duplex)[] = [];

afterEach(async () => {
  for (const s of sockets.splice(0)) s.destroy();
  for (const door of doors.splice(0)) {
    door.receive({ kind: 'stop' });
    await new Promise((resolve) => setTimeout(resolve, 20));
    door.kill();
  }
});

async function until(ready: () => boolean, ms = 3_000): Promise<void> {
  const deadline = Date.now() + ms;
  while (!ready()) {
    if (Date.now() > deadline) throw new Error('timed out waiting');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

const pins = (files: boolean): DoorPin[] => [
  files ? { phoneId: mac.id, spkiSha256: mac.pin, files: true } : { phoneId: mac.id, spkiSha256: mac.pin },
  { phoneId: phone.id, spkiSha256: phone.pin }
];

async function startDoor(options: { windowOpen?: boolean; files?: boolean } = {}): Promise<Main> {
  const messages: FromDoor[] = [];
  const requests: DoorForwarded[] = [];
  let door: DoorListenerHandle | null = null;
  door = createDoorListener((message) => {
    messages.push(message);
    if (message.kind !== 'request') return;
    requests.push(message.request);
    setTimeout(() => door?.receive({ kind: 'answer', id: message.id, status: 200, body: '{"ok":true}' }), 0);
  });
  doors.push(door);
  const start: ToDoor = {
    kind: 'start',
    generation: 3,
    tls: { key: doorKey, cert: doorCert },
    pins: pins(options.files ?? true),
    host: { name: NAME, port: PUBLIC_PORT },
    windowOpen: options.windowOpen ?? false,
    routes: [...POCKET_ROUTE_IDS],
    peer: PEERS
  };
  door.receive(start);
  await until(() => messages.some((m) => m.kind === 'listening'));
  const listening = messages.find((m) => m.kind === 'listening');
  if (listening?.kind !== 'listening') throw new Error('did not listen');
  return { door, port: listening.localPort, requests, words: () => messages.flatMap((m) => (m.kind === 'refusal' ? [m.word] : [])) };
}

/** A PROXY v2 TCP4 header from 198.51.100.<octet>, spelled here. */
function proxyHeader(octet: number): Buffer {
  const addresses = Buffer.from([198, 51, 100, octet, 127, 0, 0, 1, 0xc3, 0x50, 0x27, 0x10]);
  return Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12]), addresses]);
}

interface Dialled {
  readonly tls: () => TLSSocket;
  readonly received: () => Buffer;
  readonly isClosed: () => boolean;
  /** Begin the TLS handshake now (a dial made with `hold` waits for this). */
  readonly handshake: () => Promise<boolean>;
}

/**
 * A TCP connection from `octet`'s address and its PROXY header; then, unless
 * `hold`, TLS 1.3 naming `alpn` with `device`'s certificate.
 */
async function dial(port: number, octet: number, device: Device | null, alpn: string[] | null, hold = false): Promise<Dialled> {
  const raw = netConnect(port, '127.0.0.1');
  sockets.push(raw);
  raw.on('error', () => undefined);
  await new Promise<void>((resolve, reject) => {
    raw.once('connect', () => resolve());
    raw.once('error', reject);
  });
  raw.write(proxyHeader(octet));
  let gone = false;
  raw.once('close', () => {
    gone = true;
  });
  await new Promise((resolve) => setTimeout(resolve, 15));
  const chunks: Buffer[] = [];
  let tls: TLSSocket | null = null;
  const start = (): Promise<boolean> => {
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
    const t = tlsConnect({
      socket: shim,
      servername: NAME,
      minVersion: 'TLSv1.3',
      rejectUnauthorized: false,
      ...(device === null ? {} : { key: device.key, cert: device.cert }),
      ...(alpn === null ? {} : { ALPNProtocols: alpn })
    });
    tls = t;
    sockets.push(t);
    t.on('data', (d: Buffer) => chunks.push(d));
    t.on('error', () => undefined);
    return new Promise<boolean>((resolve) => {
      t.once('secureConnect', () => resolve(true));
      t.once('close', () => resolve(false));
      raw.once('close', () => resolve(false));
    });
  };
  if (!hold) await start();
  return {
    tls: () => {
      if (tls === null) throw new Error('no handshake yet');
      return tls;
    },
    received: () => Buffer.concat(chunks),
    isClosed: () => gone,
    handshake: start
  };
}

function statusesOf(bytes: Buffer): number[] {
  return [...bytes.toString('latin1').matchAll(/HTTP\/1\.1 (\d{3})/g)].map((m) => Number(m[1]));
}

function get(target: string, as: Device): string {
  return (
    `GET ${target} HTTP/1.1\r\nHost: ${HOST}\r\nx-tortie-phone: ${as.id}\r\nx-tortie-timestamp: ${String(Date.now())}\r\n` +
    `x-tortie-nonce: 0123456789abcdef0123\r\nx-tortie-signature: ${'c'.repeat(86)}\r\n\r\n`
  );
}

/** One request on an open line; answers its status, or 0 when the line closed with none. */
async function askOn(d: Dialled, request: string): Promise<number> {
  const before = statusesOf(d.received()).length;
  d.tls().write(request);
  await until(() => statusesOf(d.received()).length > before || d.isClosed(), 5_000);
  return statusesOf(d.received())[before] ?? 0;
}

/** Was this line refused before the parser was handed it: closed, no answer, the word counted, the parser unmoved. */
async function refusedBeforeParser(main: Main, d: Dialled, word: string, parserBefore: number): Promise<boolean> {
  await until(() => d.isClosed() || main.words().includes(word), 3_000).catch(() => undefined);
  await until(() => d.isClosed(), 3_000).catch(() => undefined);
  return d.isClosed() && main.words().includes(word) && main.door.stats().parserSockets === parserBefore && statusesOf(d.received()).length === 0;
}

const header = (octet: number) => {
  const read = readProxyV2(proxyHeader(octet));
  if (read.kind !== 'ok') throw new Error('bad header');
  return read.header;
};

describe('p382 third round — a joined Mac’s files line, counted apart', () => {
  it('LM1 the count as the parent kept it: four places, the fifth refused, a ticket its own release', () => {
    const limiter = createSourceLimiter();
    const held = Array.from({ length: PER_SOURCE_MAX }, () => limiter.admit(header(9)));
    expect(held.every((t) => t !== null && !t.spare)).toBe(true);
    expect(limiter.admit(header(9))).toBeNull();
    held[0]?.();
    held[0]?.();
    expect(limiter.admit(header(9))).not.toBeNull();
    expect(limiter.admit(header(9))).toBeNull();
  });

  it('LM2 the spare: one past the four, a place only while one is free, woken when a line still in its handshake proves a files line', () => {
    const limiter = createSourceLimiter();
    const held = Array.from({ length: PER_SOURCE_MAX }, () => limiter.admit(header(9))!);
    const spare = limiter.admit(header(9), true);
    expect(spare).not.toBeNull();
    expect(spare!.spare).toBe(true);
    expect(limiter.admit(header(9), true)).toBeNull();
    // Three of the four end their handshake as ordinary lines; one is still in its handshake.
    for (const t of held.slice(0, 3)) expect(t.settle()).toBe(true);
    expect(spare!.settle()).toBe(false);
    expect(spare!.othersUnsure()).toBe(1);
    let woken = 0;
    const stop = spare!.onChange(() => {
      woken += 1;
    });
    // The fourth proves a files line: its place is given back, and the spare takes it.
    held[3]!.toFiles();
    expect(woken).toBe(1);
    stop();
    expect(spare!.settle()).toBe(true);
    expect(spare!.spare).toBe(false);
    expect(spare!.othersUnsure()).toBe(0);
    // Four places held again; another spare may wait its handshake, and one more is refused.
    expect(limiter.admit(header(9))).toBeNull();
    const second = limiter.admit(header(9), true);
    expect(second).not.toBeNull();
    expect(second!.settle()).toBe(false);
    expect(second!.othersUnsure()).toBe(0);
    // A files line's release frees nothing it did not hold.
    held[3]!();
    expect(limiter.admit(header(9))).toBeNull();
  });

  it('FL1 a source holding four: the joined Mac’s files line is admitted as the fifth and answered; a fifth ordinary line is refused before HTTP', async () => {
    const main = await startDoor();
    const four = [
      await dial(main.port, 7, mac, [SHARE_WINDOW_ALPN]),
      await dial(main.port, 7, mac, [SHARE_WINDOW_ALPN]),
      await dial(main.port, 7, mac, [SHARE_WINDOW_ALPN]),
      await dial(main.port, 7, phone, null)
    ];
    await until(() => main.door.stats().open === 4);
    expect(four.map((d) => d.tls().alpnProtocol)).toEqual([SHARE_WINDOW_ALPN, SHARE_WINDOW_ALPN, SHARE_WINDOW_ALPN, false]);
    const files = await dial(main.port, 7, mac, [SHARE_FILES_ALPN]);
    expect(files.tls().alpnProtocol).toBe(SHARE_FILES_ALPN);
    expect(await askOn(files, get('/v1/tree?path=.&depth=1', mac))).toBe(200);
    expect(main.door.stats().filesLines).toBe(1);
    expect(main.requests.map((r) => r.route)).toEqual(['tree']);
    // A fifth ordinary line from the same source: refused before a byte of HTTP.
    const parser = main.door.stats().parserSockets;
    const fifth = await dial(main.port, 7, phone, null);
    expect(await refusedBeforeParser(main, fifth, 'source-cap', parser)).toBe(true);
    // The files line still answers, and the four still read.
    expect(await askOn(files, get('/v1/file?path=README.md', mac))).toBe(200);
    expect(await askOn(four[3]!, get('/v1/blocked', phone))).toBe(200);
  });

  it('FL2 nothing else is counted apart: a phone, a stranger, no certificate and a second files line of the same Mac, each refused before HTTP', async () => {
    const main = await startDoor({ windowOpen: true });
    for (let i = 0; i < PER_SOURCE_MAX; i += 1) await dial(main.port, 8, phone, null);
    await until(() => main.door.stats().open === 4);
    const parser = main.door.stats().parserSockets;
    expect(await refusedBeforeParser(main, await dial(main.port, 8, phone, [SHARE_FILES_ALPN]), 'source-cap', parser)).toBe(true);
    expect(await refusedBeforeParser(main, await dial(main.port, 8, stranger, [SHARE_FILES_ALPN]), 'unknown-key', parser)).toBe(true);
    expect(await refusedBeforeParser(main, await dial(main.port, 8, null, [SHARE_FILES_ALPN]), 'source-cap', parser)).toBe(true);
    // The joined Mac's first files line, then a second while it is open.
    const first = await dial(main.port, 9, mac, [SHARE_FILES_ALPN]);
    expect(await askOn(first, get('/v1/changes', mac))).toBe(200);
    const parser2 = main.door.stats().parserSockets;
    const before = main.door.stats().refused['source-cap'];
    const second = await dial(main.port, 9, mac, [SHARE_FILES_ALPN]);
    await until(() => second.isClosed(), 3_000);
    expect(main.door.stats().refused['source-cap']).toBe(before + 1);
    expect(main.door.stats().parserSockets).toBe(parser2);
    expect(main.door.stats().filesLines).toBe(1);
    // A door whose pin for that Mac says nothing of files gives it no files line.
    const plain = await startDoor({ files: false });
    const parser3 = plain.door.stats().parserSockets;
    expect(await refusedBeforeParser(plain, await dial(plain.port, 10, mac, [SHARE_FILES_ALPN]), 'source-cap', parser3)).toBe(true);
    expect(plain.door.stats().filesLines).toBe(0);
  });

  it('FL3 nothing else rides it: another route on a files line, and a files route on any other line, refused route with main asked nothing', async () => {
    const main = await startDoor();
    const files = await dial(main.port, 11, mac, [SHARE_FILES_ALPN]);
    const window = await dial(main.port, 11, mac, [SHARE_WINDOW_ALPN]);
    for (const target of ['/v1/sessions?show=all', '/v1/blocked', '/v1/screen?session=x', '/v1/hold']) expect(await askOn(files, get(target, mac))).toBe(404);
    for (const id of POCKET_FILES_ROUTE_IDS) expect(await askOn(window, get(`/v1/${id}`, mac))).toBe(404);
    const plain = await dial(main.port, 12, phone, null);
    expect(await askOn(plain, get('/v1/tree?path=.&depth=1', phone))).toBe(404);
    expect(main.requests).toEqual([]);
    // And each rides its own: the window reads, the files line reads.
    expect(await askOn(window, get('/v1/blocked', mac))).toBe(200);
    expect(await askOn(files, get('/v1/log', mac))).toBe(200);
    expect(main.requests.map((r) => r.route)).toEqual(['blocked', 'log']);
  });

  it('FL4 it goes when its grant goes: a pin update without files cuts the files line at once, and leaves the window line', async () => {
    const main = await startDoor();
    const files = await dial(main.port, 13, mac, [SHARE_FILES_ALPN]);
    const window = await dial(main.port, 13, mac, [SHARE_WINDOW_ALPN]);
    expect(await askOn(files, get('/v1/tree?path=.', mac))).toBe(200);
    main.door.receive({ kind: 'update', pins: pins(false) });
    await until(() => files.isClosed(), 3_000);
    expect(main.door.stats().filesLines).toBe(0);
    expect(window.isClosed()).toBe(false);
    expect(await askOn(window, get('/v1/blocked', mac))).toBe(200);
  });

  it('FL5 the phone keeps its line: with the files line in its handshake holding the fourth place, a phone that finishes first waits and takes the place given back', async () => {
    const main = await startDoor();
    for (let i = 0; i < 3; i += 1) await dial(main.port, 14, mac, [SHARE_WINDOW_ALPN]);
    await until(() => main.door.stats().open === 3);
    // The files line connects (the fourth place), and holds its handshake.
    const files = await dial(main.port, 14, mac, [SHARE_FILES_ALPN], true);
    // His phone behind the same address: the spare, past the four.
    const phoneLine = dial(main.port, 14, phone, null);
    const p = await phoneLine;
    await new Promise((resolve) => setTimeout(resolve, 100));
    // Its handshake ended; the door holds it until the files line decides.
    expect(p.isClosed()).toBe(false);
    expect(main.door.stats().open).toBe(3);
    expect(await files.handshake()).toBe(true);
    await until(() => main.door.stats().open === 5, 3_000);
    expect(main.door.stats().filesLines).toBe(1);
    expect(await askOn(p, get('/v1/blocked', phone))).toBe(200);
    expect(await askOn(files, get('/v1/changes', mac))).toBe(200);
  });
});
