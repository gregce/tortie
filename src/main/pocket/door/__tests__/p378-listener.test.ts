/**
 * Phase 378 (build/p378/SPEC.md D12; research 148 §5), rows L1 to L3: what the
 * door process does with a connection that presented NO certificate, now that
 * an invite can keep `/pair` open for a day rather than three minutes.
 *
 *   L1  ONE REQUEST, THEN CLOSE. Its answer says `Connection: close` and the
 *       socket ends with it; a second request written after the answer is never
 *       parsed, and one pipelined behind the first is never forwarded or
 *       answered, and cuts the socket. A paired phone's line still keeps alive.
 *   L2  AN OVER-CAP BODY IS CUT AT THE CAP on a certificate-less socket, well
 *       under the request's 15 s bound; a paired phone's over-cap write is
 *       drained and refused 404 as before.
 *   L3  THE DOOR HOLDS THE DEADLINE ITSELF: past `windowUntil` a
 *       certificate-less handshake is refused `no-certificate` though
 *       `windowOpen` still says true, and an admitted socket's `/pair` is
 *       refused `window`; a window with no deadline is main's word alone.
 *
 * THIS FILE IS MAIN, as `../../__tests__/door-listener.test.ts` is: it runs the
 * SHIPPING `createDoorListener` in this process over real loopback TLS, sends it
 * main's messages and answers what it forwards. The client is written here: its
 * PROXY v2 header is this file's own spelling, and its certificates are the
 * ones the Mac issues (`../../tls.ts`). Every listener is stopped and killed,
 * and every client socket destroyed, in `afterEach`.
 */

import { createHash, generateKeyPairSync, type KeyObject } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { connect as netConnect, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Duplex } from 'node:stream';
import { connect as tlsConnect, type TLSSocket } from 'node:tls';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { POCKET_ROUTE_IDS } from '@shared/ipc/pocket';

import { inProcessDoor } from '../in-process';
import { createDoorListener, type DoorListenerHandle } from '../listener';
import { POCKET_PAIR_BODY_CAP_BYTES, type DoorTimings } from '../limits';
import type { DoorPin, DoorRequest, FromDoor, ToDoor } from '../wire';
import { toDoorOf } from '../wire';
import { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity, issueClientCertificate, type IdentitySealPort } from '../../tls';

// `../../bind`'s log, quiet: the bind row below starts a real door in this process.
vi.mock('../../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

const bind = await import('../../bind');

const NAME = 'mac.tail00000.ts.net';
const PUBLIC_PORT = 10000;
const HOST = `${NAME}:${String(PUBLIC_PORT)}`;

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

interface Phone {
  readonly id: string;
  readonly key: string;
  readonly cert: string;
  readonly pin: string;
}

function pem(der: Buffer, label: string): string {
  return `-----BEGIN ${label}-----\n${der.toString('base64').replace(/.{1,64}/g, '$&\n')}-----END ${label}-----\n`;
}

function makePhone(id: string): Phone {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  return {
    id,
    key: (privateKey as KeyObject).export({ type: 'pkcs8', format: 'pem' }).toString(),
    cert: pem(issueClientCertificate(doorKey, spki.toString('base64url'), Date.now()), 'CERTIFICATE'),
    pin: createHash('sha256').update(spki).digest('base64url')
  };
}

let paired: Phone;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'p378-listener-'));
  const made = ensureDoorIdentity({ path: join(dir, 'identity.json'), seal, names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error(`no identity: ${made.reason}`);
  doorKey = made.identity.keyPem;
  doorCert = made.identity.certPem;
  paired = makePhone('phone-a');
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
  readonly requests: DoorRequest[];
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
    windowOpen?: boolean;
    windowUntil?: number;
    pins?: DoorPin[];
    timings?: Partial<DoorTimings>;
    /** Main answers after this long; null: main never answers. */
    answerAfterMs?: number | null;
  } = {}
): Promise<Main> {
  const messages: FromDoor[] = [];
  const requests: DoorRequest[] = [];
  let door: DoorListenerHandle | null = null;
  door = createDoorListener((message) => {
    messages.push(message);
    if (message.kind !== 'request') return;
    // Phase 379: a door started with no peer set forwards no peer request (D11,
    // row L1), so each one here is a phone's; the assertion changes nothing at run time.
    const request = message.request as DoorRequest;
    requests.push(request);
    if (options.answerAfterMs === null) return;
    const body = request.route === 'pair' ? '{"state":"refused"}' : '{"ok":true}';
    setTimeout(() => door?.receive({ kind: 'answer', id: message.id, status: 200, body }), options.answerAfterMs ?? 0);
  }, { timings: options.timings ?? {} });
  doors.push(door);
  const start: ToDoor = {
    kind: 'start',
    generation: 3,
    tls: { key: doorKey, cert: doorCert },
    pins: options.pins ?? [{ phoneId: paired.id, spkiSha256: paired.pin }],
    host: { name: NAME, port: PUBLIC_PORT },
    windowOpen: options.windowOpen ?? true,
    windowUntil: options.windowUntil,
    routes: [...POCKET_ROUTE_IDS]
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

/** A PROXY v2 TCP4 header from a fixed source, spelled here and not by `../proxy-v2.ts`. */
function proxyHeader(): Buffer {
  const addresses = Buffer.from([198, 51, 100, 9, 127, 0, 0, 1, 0xc3, 0x50, 0x27, 0x10]);
  return Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12]), addresses]);
}

interface Dialled {
  readonly tls: TLSSocket;
  readonly received: () => Buffer;
  readonly closed: Promise<void>;
  readonly isClosed: () => boolean;
  readonly secured: Promise<boolean>;
}

/** A TCP connection, the PROXY header, then TLS 1.3 with SNI and, for a phone, its certificate. */
async function dial(port: number, phone: Phone | null): Promise<Dialled> {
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
    ...(phone === null ? {} : { key: phone.key, cert: phone.cert })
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
  return { tls, received: () => Buffer.concat(chunks), closed, isClosed: () => gone, secured };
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

const PRESENTATION = JSON.stringify({ iv: 'A'.repeat(16), ct: 'B'.repeat(100), tag: 'C'.repeat(22), ek: 'D'.repeat(59), sig: 'E'.repeat(86) });

/** `POST /pair` with NO `Connection` header: an HTTP/1.1 client asking to keep the line. */
function pair(body = PRESENTATION): string {
  return `POST /pair HTTP/1.1\r\nHost: ${HOST}\r\nContent-Type: application/json\r\nContent-Length: ${String(Buffer.byteLength(body))}\r\n\r\n${body}`;
}

function signedGet(target: string): string {
  return (
    `GET ${target} HTTP/1.1\r\nHost: ${HOST}\r\nx-tortie-phone: ${paired.id}\r\nx-tortie-timestamp: ${String(Date.now())}\r\n` +
    `x-tortie-nonce: 0123456789abcdef0123\r\nx-tortie-signature: ${'c'.repeat(86)}\r\n\r\n`
  );
}

const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

// ---------------------------------------------------------------------------
// L1
// ---------------------------------------------------------------------------

describe('L1: a socket with no certificate carries one request, then closes', () => {
  it('L1: its answer says Connection: close and the socket ends with it; a second request written after is never parsed', async () => {
    const main = await startDoor();
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    d.tls.write(pair());
    await Promise.race([d.closed, pause(3_000)]);
    // The door ended the socket with its one answer, though the client asked to keep it.
    expect(d.isClosed()).toBe(true);
    const [answer, ...more] = responsesOf(d.received());
    expect(answer?.status).toBe(200);
    expect(answer?.headers['connection']).toBe('close');
    expect(answer?.body).toBe('{"state":"refused"}');
    expect(more).toEqual([]);
    // A second request after the answer reaches nothing: the socket is gone.
    if (!d.tls.destroyed) d.tls.write(pair());
    await pause(150);
    const stats = main.door.stats();
    expect(stats.parserRequests).toBe(1);
    expect(stats.forwarded).toBe(1);
    expect(main.requests.map((r) => r.route)).toEqual(['pair']);
    expect(stats.open).toBe(0);
  });

  it('L1: a refusal is one answer too: Connection: close, then the socket ends', async () => {
    const main = await startDoor();
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    // A signed read from a socket with no certificate is refused `route`.
    d.tls.write(signedGet('/v1/blocked'));
    await Promise.race([d.closed, pause(3_000)]);
    expect(d.isClosed()).toBe(true);
    const [answer] = responsesOf(d.received());
    expect(answer?.status).toBe(404);
    expect(answer?.headers['connection']).toBe('close');
    expect(main.words()).toContain('route');
    expect(main.requests).toEqual([]);
  });

  it('L1: a second request PIPELINED behind the first is never forwarded or answered, and cuts the socket', async () => {
    // Main is slow, so the second request is parsed while the first is in flight.
    const main = await startDoor({ answerAfterMs: 300 });
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    d.tls.write(pair() + pair());
    await Promise.race([d.closed, pause(3_000)]);
    expect(d.isClosed()).toBe(true);
    await pause(400);
    const stats = main.door.stats();
    expect(stats.secondRequestsCut).toBe(1);
    expect(stats.forwarded).toBe(1);
    expect(main.requests).toHaveLength(1);
    // Nothing answered the second; the first's answer died with the cut.
    expect(responsesOf(d.received())).toEqual([]);
  });

  it('L1: a paired phone’s line still keeps alive: two requests, two answers, no Connection: close', async () => {
    const main = await startDoor();
    const d = await dial(main.port, paired);
    expect(await d.secured).toBe(true);
    d.tls.write(signedGet('/v1/blocked'));
    await until(() => responsesOf(d.received()).length === 1);
    d.tls.write(signedGet('/v1/sessions'));
    await until(() => responsesOf(d.received()).length === 2);
    const answers = responsesOf(d.received());
    expect(answers.map((a) => a.status)).toEqual([200, 200]);
    expect(answers.map((a) => a.headers['connection'])).toEqual(['keep-alive', 'keep-alive']);
    expect(d.isClosed()).toBe(false);
    expect(main.door.stats().secondRequestsCut).toBe(0);
    expect(main.requests.map((r) => r.route)).toEqual(['blocked', 'sessions']);
  });
});

// ---------------------------------------------------------------------------
// L2
// ---------------------------------------------------------------------------

describe('L2: an over-cap body on a socket with no certificate is cut at the cap', () => {
  it('L2: a body that never ends is cut the moment it passes the cap, well under the request’s bound, and nothing is forwarded', async () => {
    const main = await startDoor({ timings: { requestMs: 2_000 } });
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    const began = Date.now();
    d.tls.write(
      `POST /pair HTTP/1.1\r\nHost: ${HOST}\r\nContent-Type: application/json\r\nContent-Length: 100000\r\n\r\n${'x'.repeat(POCKET_PAIR_BODY_CAP_BYTES + 1)}`
    );
    await Promise.race([d.closed, pause(3_000)]);
    const took = Date.now() - began;
    expect(d.isClosed()).toBe(true);
    expect(took).toBeLessThan(1_000);
    expect(main.words()).toContain('oversized');
    expect(main.door.stats().refused.oversized).toBe(1);
    expect(main.requests).toEqual([]);
    // Cut, not answered: no bytes of a 404 came back.
    expect(responsesOf(d.received())).toEqual([]);
  });

  it('L2: at the cap exactly, the body is read and forwarded', async () => {
    const main = await startDoor();
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    const body = JSON.stringify({ iv: 'A'.repeat(16), ct: 'B'.repeat(10), tag: 'C'.repeat(22), ek: 'D'.repeat(59), sig: 'E'.repeat(86) });
    const padded = body.slice(0, -1) + ' '.repeat(POCKET_PAIR_BODY_CAP_BYTES - body.length) + '}';
    expect(Buffer.byteLength(padded)).toBe(POCKET_PAIR_BODY_CAP_BYTES);
    d.tls.write(pair(padded));
    await Promise.race([d.closed, pause(3_000)]);
    expect(main.requests.map((r) => r.route)).toEqual(['pair']);
  });

  it('L2: a paired phone’s over-cap write is drained and refused 404, as before; one that never ends is NOT cut at the cap', async () => {
    const main = await startDoor({ timings: { requestMs: 1_500 } });
    // An over-cap body that ends: drained, then 404 `oversized`.
    const ended = await dial(main.port, paired);
    expect(await ended.secured).toBe(true);
    const over = 'x'.repeat(513);
    ended.tls.write(
      `POST /v1/end HTTP/1.1\r\nHost: ${HOST}\r\nx-tortie-phone: ${paired.id}\r\nx-tortie-timestamp: 1\r\nx-tortie-nonce: 0123456789abcdef\r\n` +
        `x-tortie-signature: s\r\nContent-Length: ${String(over.length)}\r\nConnection: close\r\n\r\n${over}`
    );
    await Promise.race([ended.closed, pause(3_000)]);
    expect(responsesOf(ended.received())[0]?.status).toBe(404);
    expect(main.door.stats().refused.oversized).toBe(1);
    // An over-cap body that never ends: still open well past the moment a
    // certificate-less one would have been cut, so the phone's drain is today's.
    const held = await dial(main.port, paired);
    expect(await held.secured).toBe(true);
    held.tls.write(
      `POST /v1/end HTTP/1.1\r\nHost: ${HOST}\r\nx-tortie-phone: ${paired.id}\r\nx-tortie-timestamp: 1\r\nx-tortie-nonce: 0123456789abcdef\r\n` +
        `x-tortie-signature: s\r\nContent-Length: 100000\r\n\r\n${'x'.repeat(600)}`
    );
    await pause(500);
    expect(held.isClosed()).toBe(false);
    // Still draining: no answer has left before the body ends, as before this phase.
    expect(responsesOf(held.received())).toEqual([]);
    expect(main.requests).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// L3
// ---------------------------------------------------------------------------

describe('L3: the door holds the window’s deadline itself', () => {
  it('L3: past windowUntil a certificate-less handshake is refused no-certificate though windowOpen says true', async () => {
    const main = await startDoor({ windowOpen: true, windowUntil: Date.now() - 1 });
    const d = await dial(main.port, null);
    await Promise.race([d.closed, pause(3_000)]);
    expect(d.isClosed()).toBe(true);
    expect(main.words()).toContain('no-certificate');
    expect(main.door.stats().parserSockets).toBe(0);
    expect(main.requests).toEqual([]);
    // A paired phone is not a window's: it reads as before.
    const phone = await dial(main.port, paired);
    expect(await phone.secured).toBe(true);
    phone.tls.write(signedGet('/v1/blocked'));
    await until(() => responsesOf(phone.received()).length === 1);
    expect(responsesOf(phone.received())[0]?.status).toBe(200);
  });

  it('L3: before windowUntil it is let in; an update that moves the deadline past shuts it, and one with none is main’s word alone', async () => {
    const main = await startDoor({ windowOpen: true, windowUntil: Date.now() + 60_000 });
    const first = await dial(main.port, null);
    expect(await first.secured).toBe(true);
    first.tls.write(pair());
    await Promise.race([first.closed, pause(3_000)]);
    expect(main.requests).toHaveLength(1);
    // Main says the window is still open, with a deadline already past.
    main.door.receive({ kind: 'update', windowOpen: true, windowUntil: Date.now() - 1 });
    await pause(20);
    const refused = await dial(main.port, null);
    await Promise.race([refused.closed, pause(3_000)]);
    expect(refused.isClosed()).toBe(true);
    expect(main.door.stats().refused['no-certificate']).toBe(1);
    // A window with no deadline of its own (a main before this phase, a test)
    // is main's word alone, as it was.
    main.door.receive({ kind: 'update', windowOpen: true });
    await pause(20);
    const again = await dial(main.port, null);
    expect(await again.secured).toBe(true);
    again.tls.write(pair());
    await Promise.race([again.closed, pause(3_000)]);
    expect(main.requests).toHaveLength(2);
  });

  it('L3: an update whose deadline has already passed cuts every socket let in with no certificate, as a shut window does', async () => {
    const main = await startDoor({ windowOpen: true, windowUntil: Date.now() + 60_000 });
    const held = await dial(main.port, null);
    expect(await held.secured).toBe(true);
    const phone = await dial(main.port, paired);
    expect(await phone.secured).toBe(true);
    await until(() => main.door.stats().open === 2);
    // Main still says open, with a deadline already past: the held socket goes now.
    main.door.receive({ kind: 'update', windowOpen: true, windowUntil: Date.now() - 1 });
    await Promise.race([held.closed, pause(3_000)]);
    expect(held.isClosed()).toBe(true);
    // A paired phone's connection is not a window's: it stays, and reads.
    phone.tls.write(signedGet('/v1/blocked'));
    await until(() => responsesOf(phone.received()).length === 1);
    expect(responsesOf(phone.received())[0]?.status).toBe(200);
  });

  it('L3: a socket let in before its deadline has its /pair refused window once the deadline passes', async () => {
    const main = await startDoor({ windowOpen: true, windowUntil: Date.now() + 400 });
    const d = await dial(main.port, null);
    expect(await d.secured).toBe(true);
    await pause(500);
    d.tls.write(pair());
    await Promise.race([d.closed, pause(3_000)]);
    expect(responsesOf(d.received())[0]?.status).toBe(404);
    expect(main.words()).toContain('window');
    expect(main.requests).toEqual([]);
  });

  it('L3: the wire carries the deadline beside the window and only beside it', () => {
    const start = (extra: Record<string, unknown>): unknown => ({
      kind: 'start',
      generation: 1,
      tls: { key: 'k', cert: 'c' },
      pins: [],
      host: { name: NAME, port: PUBLIC_PORT },
      windowOpen: true,
      routes: [],
      ...extra
    });
    expect(toDoorOf(start({ windowUntil: 1_800_000_000_000 }))).toMatchObject({ windowUntil: 1_800_000_000_000 });
    expect(toDoorOf(start({}))).not.toBeNull();
    expect(toDoorOf(start({ windowUntil: -1 }))).toBeNull();
    expect(toDoorOf(start({ windowUntil: '1' }))).toBeNull();
    expect(toDoorOf(start({ windowUntil: 1.5 }))).toBeNull();
    expect(toDoorOf({ kind: 'update', windowOpen: true, windowUntil: 5 })).toEqual({ kind: 'update', windowOpen: true, windowUntil: 5 });
    expect(toDoorOf({ kind: 'update', windowOpen: false, windowUntil: 5 })).toEqual({ kind: 'update', windowOpen: false, windowUntil: 5 });
    // A deadline with no window beside it is dropped whole.
    expect(toDoorOf({ kind: 'update', windowUntil: 5 })).toBeNull();
    expect(toDoorOf({ kind: 'update', windowOpen: true, windowUntil: 'soon' })).toBeNull();
    expect(toDoorOf({ kind: 'update', windowOpen: true })).toEqual({ kind: 'update', windowOpen: true });
  });

  it('L3: main’s start and update carry the deadline through `../../bind.ts` to the door process, which holds it', async () => {
    bind.resetPocketDoorForTests();
    const spawn = inProcessDoor();
    const started = await bind.startPocketDoor({
      handle: async () => ({ status: 200, body: '{"state":"refused"}' }),
      publicHost: { name: NAME, port: PUBLIC_PORT },
      pins: [],
      windowOpen: true,
      windowUntil: Date.now() - 1,
      routes: [...POCKET_ROUTE_IDS],
      identity: (options) => ensureDoorIdentity({ ...options, seal }),
      identityPath: join(dir, 'bind-identity.json'),
      spawn
    });
    try {
      expect(started.ok).toBe(true);
      if (!started.ok) return;
      // The start's deadline, already past: refused though the window is open.
      const refused = await dial(started.localPort, null);
      await Promise.race([refused.closed, pause(3_000)]);
      expect(refused.isClosed()).toBe(true);
      expect(spawn.doors[0]?.stats().refused['no-certificate']).toBe(1);
      // An update with a deadline ahead lets the next one in.
      bind.updatePocketDoor({ windowOpen: true, windowUntil: Date.now() + 60_000 });
      await pause(30);
      const admitted = await dial(started.localPort, null);
      expect(await admitted.secured).toBe(true);
      await until(() => spawn.doors[0]?.stats().open === 1);
      expect(spawn.doors[0]?.stats().refused['no-certificate']).toBe(1);
      // And one whose deadline has passed shuts it again, though it says open.
      bind.updatePocketDoor({ windowOpen: true, windowUntil: Date.now() - 1 });
      await pause(30);
      const shut = await dial(started.localPort, null);
      await Promise.race([shut.closed, pause(3_000)]);
      expect(shut.isClosed()).toBe(true);
      expect(spawn.doors[0]?.stats().refused['no-certificate']).toBe(2);
    } finally {
      await bind.stopPocketDoor();
      bind.resetPocketDoorForTests();
    }
  });
});
