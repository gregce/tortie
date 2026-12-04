/**
 * Phase 379 (build/p379/SPEC.md D10, D11), rows L1 to L4: what the door process
 * does with a request of its PEER table, the four routes a Mac that joined as
 * an orchestrator speaks to it with (`../table.ts`'s `POCKET_PEER_ROUTES`).
 *
 *   L1  NEVER SERVED BEFORE THE START'S PEER SET. A start with no `peer`
 *       forwards none of the four; one that names them forwards them; an
 *       update replaces the peer set whole and keeps it when it moves only the
 *       served set; a socket with no certificate reaches none; and the wire
 *       carries the peer set apart from the served set, each refusing the
 *       other's ids.
 *   L2  A peer `GET` with a query is forwarded WITH it; a peer `POST` with one,
 *       or with a bare `?`, is refused `route` and forwarded nothing; a peer
 *       `POST` is forwarded with its path alone as its target, in its own arm.
 *   L3  THE BODY CAPS: `propose` at 4,096 bytes and `answer` at 1,048,576 are
 *       forwarded, one byte more of either is dropped whole (404 `oversized`)
 *       and forwarded nothing, and a peer `GET` past the signed read cap the
 *       same; `doorPeerRequestOf` holds the same bounds on main's side.
 *   L4  THE 15 s REQUEST CLOCK on an `answer` body: a body that has not
 *       arrived whole by the request's bound is cut with nothing forwarded,
 *       and one that arrives inside it is forwarded.
 *
 * THIS FILE IS MAIN, as `./p378-listener.test.ts` is: it runs the SHIPPING
 * `createDoorListener` in this process over real loopback TLS, sends it main's
 * messages and answers what it forwards. The client is written here: its PROXY
 * v2 header is this file's own spelling, and its certificate is issued by the
 * Mac's own issuer (`../../tls.ts`). Every listener is stopped and killed, and
 * every client socket destroyed, in `afterEach`.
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
import { POCKET_PEER_BODY_CAPS, type DoorTimings } from '../limits';
import { POCKET_PEER_ROUTE_IDS, type PocketPeerRouteId } from '../table';
import type { DoorForwarded, DoorPin, FromDoor, ToDoor } from '../wire';
import { POCKET_READ_BODY_CAP_BYTES, doorPeerRequestOf, doorRequestOf, fromDoorOf, isDoorPeerRequest, toDoorOf } from '../wire';
import { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity, issueClientCertificate, type IdentitySealPort } from '../../tls';

const NAME = 'mac.tail00000.ts.net';
const PUBLIC_PORT = 10000;
const HOST = `${NAME}:${String(PUBLIC_PORT)}`;
const PEERS: PocketPeerRouteId[] = [...POCKET_PEER_ROUTE_IDS];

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

let mac: Device;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'p379-peer-listener-'));
  const made = ensureDoorIdentity({ path: join(dir, 'identity.json'), seal, names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error(`no identity: ${made.reason}`);
  doorKey = made.identity.keyPem;
  doorCert = made.identity.certPem;
  mac = makeDevice('a'.repeat(32));
});

afterAll(() => {
  rmSync(dir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Main, played by this file
// ---------------------------------------------------------------------------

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

async function startDoor(
  options: {
    peer?: PocketPeerRouteId[];
    windowOpen?: boolean;
    pins?: DoorPin[];
    timings?: Partial<DoorTimings>;
  } = {}
): Promise<Main> {
  const messages: FromDoor[] = [];
  const requests: DoorForwarded[] = [];
  let door: DoorListenerHandle | null = null;
  door = createDoorListener((message) => {
    messages.push(message);
    if (message.kind !== 'request') return;
    requests.push(message.request);
    const body = message.request.route === 'pair' ? '{"state":"refused"}' : '{"ok":true}';
    setTimeout(() => door?.receive({ kind: 'answer', id: message.id, status: 200, body }), 0);
  }, { timings: options.timings ?? {} });
  doors.push(door);
  const start: ToDoor = {
    kind: 'start',
    generation: 3,
    tls: { key: doorKey, cert: doorCert },
    pins: options.pins ?? [{ phoneId: mac.id, spkiSha256: mac.pin }],
    host: { name: NAME, port: PUBLIC_PORT },
    windowOpen: options.windowOpen ?? false,
    routes: [...POCKET_ROUTE_IDS],
    ...(options.peer === undefined ? {} : { peer: options.peer })
  };
  door.receive(start);
  await until(() => messages.some((m) => m.kind === 'listening'));
  const listening = messages.find((m) => m.kind === 'listening');
  if (listening?.kind !== 'listening') throw new Error('did not listen');
  return {
    door,
    port: listening.localPort,
    requests,
    words: () => messages.flatMap((m) => (m.kind === 'refusal' ? [m.word] : []))
  };
}

/**
 * A PROXY v2 TCP4 header, spelled here and not by `../proxy-v2.ts`, from a
 * source of its own per connection, so the door's four connections per source
 * never refuse a later dial of one row.
 */
let sourceOctet = 0;
function proxyHeader(): Buffer {
  sourceOctet = (sourceOctet % 250) + 1;
  const addresses = Buffer.from([198, 51, 100, sourceOctet, 127, 0, 0, 1, 0xc3, 0x50, 0x27, 0x10]);
  return Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12]), addresses]);
}

interface Dialled {
  readonly tls: TLSSocket;
  readonly raw: Socket;
  readonly received: () => Buffer;
  readonly closed: Promise<void>;
  readonly isClosed: () => boolean;
  readonly secured: Promise<boolean>;
}

/** A TCP connection, the PROXY header, then TLS 1.3 with SNI and, for a device, its certificate. */
async function dial(port: number, device: Device | null): Promise<Dialled> {
  const raw = netConnect(port, '127.0.0.1');
  sockets.push(raw);
  raw.on('error', () => undefined);
  await new Promise<void>((resolve, reject) => {
    raw.once('connect', () => resolve());
    raw.once('error', reject);
  });
  raw.write(proxyHeader());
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
  const tls = tlsConnect({
    socket: shim,
    servername: NAME,
    minVersion: 'TLSv1.3',
    rejectUnauthorized: false,
    ...(device === null ? {} : { key: device.key, cert: device.cert })
  });
  sockets.push(tls);
  const chunks: Buffer[] = [];
  tls.on('data', (d: Buffer) => chunks.push(d));
  tls.on('error', () => undefined);
  const closed = new Promise<void>((resolve) => {
    if (raw.destroyed) resolve();
    raw.once('close', () => resolve());
    tls.once('close', () => resolve());
  });
  let gone = false;
  void closed.then(() => {
    gone = true;
  });
  const secured = new Promise<boolean>((resolve) => {
    tls.once('secureConnect', () => resolve(true));
    void closed.then(() => resolve(false));
  });
  return { tls, raw, received: () => Buffer.concat(chunks), closed, isClosed: () => gone, secured };
}

/** The responses in `bytes`, each its status, its headers and its body by `Content-Length`. */
function responsesOf(bytes: Buffer): { status: number; headers: Record<string, string>; body: string }[] {
  const out: { status: number; headers: Record<string, string>; body: string }[] = [];
  let text = bytes.toString('latin1');
  for (;;) {
    const end = text.indexOf('\r\n\r\n');
    if (end === -1) return out;
    const [statusLine, ...lines] = text.slice(0, end).split('\r\n');
    const headers: Record<string, string> = {};
    for (const line of lines) {
      const at = line.indexOf(':');
      headers[line.slice(0, at).trim().toLowerCase()] = line.slice(at + 1).trim();
    }
    const length = Number(headers['content-length'] ?? '0');
    out.push({ status: Number(/^HTTP\/1\.1 (\d{3})/.exec(statusLine ?? '')?.[1] ?? 0), headers, body: text.slice(end + 4, end + 4 + length) });
    text = text.slice(end + 4 + length);
  }
}

/** The four signature headers, made up: the door process checks their bounds, never the signature. */
function signedHeaders(): string {
  return (
    `x-tortie-phone: ${mac.id}\r\nx-tortie-timestamp: ${String(Date.now())}\r\n` +
    `x-tortie-nonce: 0123456789abcdef0123\r\nx-tortie-signature: ${'c'.repeat(86)}\r\n`
  );
}

function get(target: string, body = ''): string {
  const length = body.length === 0 ? '' : `Content-Length: ${String(Buffer.byteLength(body))}\r\n`;
  return `GET ${target} HTTP/1.1\r\nHost: ${HOST}\r\n${signedHeaders()}${length}\r\n${body}`;
}

function post(target: string, body: string | Buffer): string | Buffer {
  const head = `POST ${target} HTTP/1.1\r\nHost: ${HOST}\r\n${signedHeaders()}Content-Type: application/json\r\nContent-Length: ${String(Buffer.byteLength(body))}\r\n\r\n`;
  return typeof body === 'string' ? head + body : Buffer.concat([Buffer.from(head, 'latin1'), body]);
}

const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** One request on a fresh paired line, its answer awaited; answers its status (0: none came). */
async function ask(main: Main, request: string | Buffer, device: Device | null = mac): Promise<number> {
  const d = await dial(main.port, device);
  if (!(await d.secured)) return 0;
  d.tls.write(request);
  await until(() => responsesOf(d.received()).length === 1 || d.isClosed(), 5_000);
  const [answer] = responsesOf(d.received());
  d.tls.destroy();
  return answer?.status ?? 0;
}

// ---------------------------------------------------------------------------
// L1
// ---------------------------------------------------------------------------

describe('L1: a peer route is never served before the start’s peer set', () => {
  it('L1: a start with no peer set forwards none of the four, each refused route before its body', async () => {
    const main = await startDoor();
    expect(await ask(main, get('/v1/hold?hub=&keys=0'))).toBe(404);
    expect(await ask(main, get('/v1/pull'))).toBe(404);
    expect(await ask(main, post('/v1/propose', '{}'))).toBe(404);
    expect(await ask(main, post('/v1/answer', '{}'))).toBe(404);
    expect(main.requests).toEqual([]);
    expect(main.words()).toEqual(['route']);
    expect(main.door.stats().refused.route).toBe(4);
    // A phone's route on the same door still reads.
    expect(await ask(main, get('/v1/blocked'))).toBe(200);
    expect(main.requests.map((r) => r.route)).toEqual(['blocked']);
  });

  it('L1: a start that names the peer set forwards them, each in its own arm', async () => {
    const main = await startDoor({ peer: PEERS });
    expect(await ask(main, get('/v1/hold'))).toBe(200);
    expect(await ask(main, get('/v1/pull'))).toBe(200);
    expect(await ask(main, post('/v1/propose', '{"op":"take"}'))).toBe(200);
    expect(await ask(main, post('/v1/answer', '{"answers":[]}'))).toBe(200);
    expect(main.requests.map((r) => [r.route, 'method' in r ? r.method : '', isDoorPeerRequest(r)])).toEqual([
      ['hold', 'GET', true],
      ['pull', 'GET', true],
      ['propose', 'POST', true],
      ['answer', 'POST', true]
    ]);
    // Each crosses the wire main reads as a peer request, and never as a phone's.
    for (const request of main.requests) {
      expect(fromDoorOf({ kind: 'request', id: 1, generation: 3, request })).toMatchObject({ kind: 'request' });
      expect(doorRequestOf(request)).toBeNull();
      expect(doorPeerRequestOf(request)).toEqual(request);
    }
  });

  it('L1: an update replaces the peer set whole, keeps it when it moves only the served set, and an empty set serves none', async () => {
    const main = await startDoor();
    expect(await ask(main, get('/v1/hold'))).toBe(404);
    main.door.receive({ kind: 'update', peer: ['hold'] });
    await pause(10);
    expect(await ask(main, get('/v1/hold'))).toBe(200);
    // Only the routes the set names: pull is not in it.
    expect(await ask(main, get('/v1/pull'))).toBe(404);
    // A new served set leaves the peer set as it was.
    main.door.receive({ kind: 'update', routes: [...POCKET_ROUTE_IDS].filter((id) => id !== 'turns') });
    await pause(10);
    expect(await ask(main, get('/v1/hold'))).toBe(200);
    expect(await ask(main, get('/v1/turns'))).toBe(404);
    // A new peer set leaves the served set as it was.
    main.door.receive({ kind: 'update', peer: PEERS });
    await pause(10);
    expect(await ask(main, get('/v1/pull'))).toBe(200);
    expect(await ask(main, get('/v1/turns'))).toBe(404);
    expect(await ask(main, get('/v1/blocked'))).toBe(200);
    // An empty set serves none of the four again.
    main.door.receive({ kind: 'update', peer: [] });
    await pause(10);
    expect(await ask(main, get('/v1/hold'))).toBe(404);
    expect(main.requests.map((r) => r.route)).toEqual(['hold', 'hold', 'pull', 'blocked']);
  });

  it('L1: a socket with no certificate reaches no peer route, inside an open window', async () => {
    const main = await startDoor({ peer: PEERS, windowOpen: true });
    for (const request of [get('/v1/hold'), post('/v1/propose', '{}')]) {
      const d = await dial(main.port, null);
      expect(await d.secured).toBe(true);
      d.tls.write(request);
      await Promise.race([d.closed, pause(3_000)]);
      expect(responsesOf(d.received())[0]?.status).toBe(404);
    }
    expect(main.requests).toEqual([]);
    expect(main.words()).toContain('route');
  });

  it('L1: the wire carries the peer set apart from the served set, and each refuses the other’s ids', () => {
    const start = (extra: Record<string, unknown>): unknown => ({
      kind: 'start',
      generation: 1,
      tls: { key: 'k', cert: 'c' },
      pins: [],
      host: { name: NAME, port: PUBLIC_PORT },
      windowOpen: false,
      routes: [...POCKET_ROUTE_IDS],
      ...extra
    });
    expect(toDoorOf(start({ peer: PEERS }))).toMatchObject({ peer: PEERS });
    // Absent is none: the start is kept, with no peer set.
    expect(toDoorOf(start({}))).not.toHaveProperty('peer');
    expect(toDoorOf(start({ peer: [] }))).toMatchObject({ peer: [] });
    // Dropped whole: a phone id in the peer set, a peer id in the served set,
    // a repeat, a non-string, too many, not a list.
    expect(toDoorOf(start({ peer: ['blocked'] }))).toBeNull();
    expect(toDoorOf(start({ routes: [...POCKET_ROUTE_IDS, 'hold'] }))).toBeNull();
    expect(toDoorOf(start({ peer: ['hold', 'hold'] }))).toBeNull();
    expect(toDoorOf(start({ peer: ['hold', 7] }))).toBeNull();
    expect(toDoorOf(start({ peer: [...PEERS, 'hold'] }))).toBeNull();
    expect(toDoorOf(start({ peer: 'hold' }))).toBeNull();
    expect(toDoorOf(start({ peer: ['push'] }))).toBeNull();
    expect(toDoorOf({ kind: 'update', peer: ['pull'] })).toEqual({ kind: 'update', peer: ['pull'] });
    expect(toDoorOf({ kind: 'update', peer: ['session'] })).toBeNull();
    expect(toDoorOf({ kind: 'update', routes: ['hold'] })).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// L2
// ---------------------------------------------------------------------------

describe('L2: a peer GET carries its query, a peer POST carries none', () => {
  it('L2: a peer GET with a query is forwarded with it, byte for byte', async () => {
    const main = await startDoor({ peer: PEERS });
    const target = '/v1/hold?hub=0123456789abcdef0123456789abcdef01234567&keys=2&list=abcdef012345';
    expect(await ask(main, get(target))).toBe(200);
    expect(await ask(main, get('/v1/pull?since=&after=state%2Fclaims%2F555.json'))).toBe(200);
    expect(main.requests.map((r) => ('target' in r ? r.target : ''))).toEqual([
      target,
      '/v1/pull?since=&after=state%2Fclaims%2F555.json'
    ]);
  });

  it('L2: a peer POST with a query, or a bare ?, is refused route and forwarded nothing', async () => {
    const main = await startDoor({ peer: PEERS });
    expect(await ask(main, post('/v1/propose?op=take', '{}'))).toBe(404);
    expect(await ask(main, post('/v1/answer?', '{}'))).toBe(404);
    expect(main.requests).toEqual([]);
    expect(main.words()).toEqual(['route']);
  });

  it('L2: a peer POST is forwarded with its path alone and its body as bytes; another method on a peer path is no route', async () => {
    const main = await startDoor({ peer: PEERS });
    const body = '{"op":"take","key":"555","stage":"build","write":"0123456789abcdef0123456789abcdef"}';
    expect(await ask(main, post('/v1/propose', body))).toBe(200);
    const [forwarded] = main.requests;
    expect(forwarded).toMatchObject({ route: 'propose', method: 'POST', target: '/v1/propose', channel: mac.id });
    expect(forwarded !== undefined && 'body' in forwarded ? Buffer.from(forwarded.body).toString('utf8') : '').toBe(body);
    // The method is the row's exactly: a GET of a POST path, and a POST of a GET path, name no route.
    expect(await ask(main, get('/v1/propose'))).toBe(404);
    expect(await ask(main, post('/v1/hold', '{}'))).toBe(404);
    expect(await ask(main, get('/v1/hold/'))).toBe(404);
    expect(await ask(main, get('/V1/HOLD'))).toBe(404);
    expect(main.requests).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// L3
// ---------------------------------------------------------------------------

describe('L3: each peer route’s body is bounded by its own cap', () => {
  it('L3: propose at 4,096 bytes is forwarded and one byte more is dropped whole, 404 oversized', async () => {
    expect(POCKET_PEER_BODY_CAPS.propose).toBe(4_096);
    const main = await startDoor({ peer: PEERS });
    expect(await ask(main, post('/v1/propose', 'x'.repeat(4_096)))).toBe(200);
    expect(await ask(main, post('/v1/propose', 'x'.repeat(4_097)))).toBe(404);
    expect(main.requests.map((r) => r.route)).toEqual(['propose']);
    expect(main.door.stats().refused.oversized).toBe(1);
  });

  it('L3: answer at 1,048,576 bytes is forwarded and one byte more is dropped whole, 404 oversized', async () => {
    expect(POCKET_PEER_BODY_CAPS.answer).toBe(1_048_576);
    const main = await startDoor({ peer: PEERS });
    expect(await ask(main, post('/v1/answer', Buffer.alloc(1_048_576, 0x61)))).toBe(200);
    expect(await ask(main, post('/v1/answer', Buffer.alloc(1_048_577, 0x61)))).toBe(404);
    expect(main.requests.map((r) => r.route)).toEqual(['answer']);
    expect(main.door.stats().refused.oversized).toBe(1);
  });

  it('L3: a peer GET’s body is the signed read cap’s, and doorPeerRequestOf holds the same bounds on main’s side', async () => {
    const main = await startDoor({ peer: PEERS });
    expect(await ask(main, get('/v1/hold', 'y'.repeat(POCKET_READ_BODY_CAP_BYTES)))).toBe(200);
    expect(await ask(main, get('/v1/hold', 'y'.repeat(POCKET_READ_BODY_CAP_BYTES + 1)))).toBe(404);
    expect(main.requests).toHaveLength(1);
    const headers = {
      'x-tortie-phone': mac.id,
      'x-tortie-timestamp': '1800000000000',
      'x-tortie-nonce': '0123456789abcdef0123',
      'x-tortie-signature': 'c'.repeat(86)
    };
    const of = (route: string, method: string, target: string, size: number): unknown =>
      doorPeerRequestOf({ route, method, target, headers, body: new Uint8Array(size), channel: mac.id });
    expect(of('propose', 'POST', '/v1/propose', 4_096)).not.toBeNull();
    expect(of('propose', 'POST', '/v1/propose', 4_097)).toBeNull();
    expect(of('answer', 'POST', '/v1/answer', 1_048_576)).not.toBeNull();
    expect(of('answer', 'POST', '/v1/answer', 1_048_577)).toBeNull();
    expect(of('hold', 'GET', '/v1/hold?keys=1', POCKET_READ_BODY_CAP_BYTES)).not.toBeNull();
    expect(of('hold', 'GET', '/v1/hold', POCKET_READ_BODY_CAP_BYTES + 1)).toBeNull();
    // The target is the row's path, a GET's query alone after it; the method the row's.
    expect(of('propose', 'POST', '/v1/propose?x=1', 10)).toBeNull();
    expect(of('hold', 'GET', '/v1/holdx', 0)).toBeNull();
    expect(of('hold', 'GET', '/v1/pull', 0)).toBeNull();
    expect(of('hold', 'POST', '/v1/hold', 0)).toBeNull();
    expect(of('push', 'POST', '/v1/push', 0)).toBeNull();
    expect(of('blocked', 'GET', '/v1/blocked', 0)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// L4
// ---------------------------------------------------------------------------

describe('L4: an answer body is held to the request’s own clock', () => {
  it('L4: an answer body that has not arrived whole by the request’s bound is cut, with nothing forwarded', async () => {
    const main = await startDoor({ peer: PEERS, timings: { requestMs: 400 } });
    const d = await dial(main.port, mac);
    expect(await d.secured).toBe(true);
    const began = Date.now();
    // Promises 1,000 bytes and sends 10, then nothing.
    d.tls.write(
      `POST /v1/answer HTTP/1.1\r\nHost: ${HOST}\r\n${signedHeaders()}Content-Type: application/json\r\nContent-Length: 1000\r\n\r\n${'z'.repeat(10)}`
    );
    await Promise.race([d.closed, pause(3_000)]);
    const took = Date.now() - began;
    expect(d.isClosed()).toBe(true);
    expect(took).toBeGreaterThanOrEqual(350);
    expect(took).toBeLessThan(2_500);
    expect(main.requests).toEqual([]);
    expect(responsesOf(d.received())).toEqual([]);
  });

  it('L4: one that arrives in pieces inside the bound is forwarded whole', async () => {
    const main = await startDoor({ peer: PEERS, timings: { requestMs: 1_500 } });
    const d = await dial(main.port, mac);
    expect(await d.secured).toBe(true);
    const body = '{"answers":[]}'.padEnd(600, ' ');
    const whole = post('/v1/answer', body) as string;
    const half = Math.floor(whole.length / 2);
    d.tls.write(whole.slice(0, half));
    await pause(200);
    d.tls.write(whole.slice(half));
    await until(() => responsesOf(d.received()).length === 1);
    expect(responsesOf(d.received())[0]?.status).toBe(200);
    expect(main.requests.map((r) => r.route)).toEqual(['answer']);
  });
});
