/**
 * Phase 382's THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line";
 * build/p382/SPEC.md D23, §As built "The third round"): the joining Mac's side
 * of the files line, driven over real loopback TLS against two stand-in doors
 * of this file's own, one that answers the window's ALPN protocol (a door of
 * this version) and one that answers none (a door before it).
 *
 * The first two rounds rationed files reads on the window's three lines, and
 * no rule held every order (the second reverify: a key 188 ms to 8.1 s behind
 * a files read when a second pane opened after it began; his phone's relay
 * 457 to 2,101 ms). His ruling gave files reads a connection of their own.
 *
 *   L1 THE WINDOW'S GATE IS THE PARENT'S: `DoorLines.begin` takes the cut of a
 *      read of his phone and nothing else, counts no files read and no pane,
 *      and its cap is `SHARE_LINES_MAX`; a join's files gate is a gate of ONE.
 *   L2 THE DOOR SAYS IT: a window line's handshake that the door answered with
 *      `SHARE_WINDOW_ALPN` marks the door as holding files lines apart; one it
 *      answered with no protocol marks it as not.
 *   L3 AN EARLIER DOOR IS SENT NOTHING NEW: against a door that answered no
 *      protocol a files read opens no connection and sends nothing (`nodial`);
 *      the door counts the window's one line and no other.
 *   L4 A DOOR OF THIS VERSION: a files read opens ONE more connection, which
 *      names `SHARE_FILES_ALPN`, carries every files read, and never a window
 *      request; the window's line never carries a files read.
 *   L5 A SERVER THAT ANSWERS HTTP/1.1 ALONE (Node's own `https.Server` does, as
 *      Phase 378.1's hostile stand-in door is): the window's line offers
 *      HTTP/1.1 after its own protocol, so it is answered as before, and the
 *      door reads as holding no files line, so nothing new is opened.
 */

import { X509Certificate, createHash, generateKeyPairSync } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer as createTlsServer, type Server, type TLSSocket } from 'node:tls';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('electron', () => ({ app: { getPath: () => tmpdir(), isReady: () => true, isPackaged: false } }));

const { DoorLines, SHARE_LINES_MAX, ShareClient, newShareKeys } = await import('../client');
const { SHARE_FILES_ALPN, SHARE_WINDOW_ALPN } = await import('../../pocket/door/limits');
const { POCKET_TLS_SEAL_PREFIX, ensureDoorIdentity, issueClientCertificate } = await import('../../pocket/tls');

const NAME = 'mac.tail00000.ts.net';
let dir = '';
let doorKey = '';
let doorCert = '';
let fp = '';

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'p382-door-lines-'));
  const seal = {
    available: () => true,
    seal: (text: string) => Buffer.from(`${POCKET_TLS_SEAL_PREFIX}${text}`).toString('base64'),
    open: (blob: unknown) => {
      if (typeof blob !== 'string' || blob.length === 0) return '';
      const text = Buffer.from(blob, 'base64').toString('utf8');
      return text.startsWith(POCKET_TLS_SEAL_PREFIX) ? text.slice(POCKET_TLS_SEAL_PREFIX.length) : '';
    }
  };
  const made = ensureDoorIdentity({ path: join(dir, 'identity.json'), seal, names: { addresses: [], dnsNames: [NAME] } });
  if (made.kind !== 'ready') throw new Error(`no identity: ${made.reason}`);
  doorKey = made.identity.keyPem;
  doorCert = made.identity.certPem;
  fp = createHash('sha256').update(new X509Certificate(doorCert).publicKey.export({ type: 'spki', format: 'der' })).digest('base64url');
});

afterAll(() => {
  rmSync(dir, { recursive: true, force: true });
});

/** A stand-in door: TLS 1.3 with the door's identity, every request answered 404 with no body; what each connection named and asked, kept. */
async function standInDoor(alpn: readonly string[] | null): Promise<{ server: Server; port: number; lines: { alpn: string | false | null; asked: string[] }[] }> {
  const lines: { alpn: string | false | null; asked: string[] }[] = [];
  const server = createTlsServer(
    { key: doorKey, cert: doorCert, minVersion: 'TLSv1.3', requestCert: true, rejectUnauthorized: false, ...(alpn === null ? {} : { ALPNProtocols: [...alpn] }) },
    (socket: TLSSocket) => {
      const line = { alpn: socket.alpnProtocol, asked: [] as string[] };
      lines.push(line);
      let pending = '';
      socket.on('data', (chunk: Buffer) => {
        pending += chunk.toString('latin1');
        for (;;) {
          const end = pending.indexOf('\r\n\r\n');
          if (end === -1) return;
          line.asked.push(pending.slice(0, pending.indexOf(' ', pending.indexOf(' ') + 1)));
          pending = pending.slice(end + 4);
          socket.write('HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\n\r\n');
        }
      });
      socket.on('error', () => undefined);
    }
  );
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  return { server, port: (server.address() as { port: number }).port, lines };
}

/** A joined Mac's client of the stand-in door, dialled over the harness dial (D33). */
function clientOf(port: number): InstanceType<typeof ShareClient> {
  const keys = newShareKeys();
  const cert = issueClientCertificate(doorKey, keys.clientKey, Date.now()).toString('base64url');
  const dx = generateKeyPairSync('x25519').publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');
  const dk = generateKeyPairSync('ed25519').publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');
  return new ShareClient(
    { door: { host: NAME, port: 10000, fp, dk, dx }, device: { ...keys, cert }, from: 'Owner Mac' },
    { env: { GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(port)}` } }
  );
}

describe('p382 third round — the joining Mac’s files line', () => {
  it('L1 the window’s gate is the parent’s: one argument to begin, no files read and no pane counted, its cap the window’s; a files gate is a gate of one', () => {
    const lines = new DoorLines();
    expect(lines.max).toBe(SHARE_LINES_MAX);
    expect(DoorLines.prototype.begin.length).toBe(1);
    expect('roomForFiles' in lines).toBe(false);
    expect('panesBetweenPolls' in lines).toBe(false);
    const ends = [lines.begin(null), lines.begin(null)];
    expect(lines.roomForPhone()).toBe(false);
    for (const end of ends) end();
    expect(lines.roomForPhone()).toBe(true);
    expect(new DoorLines(1).max).toBe(1);
  });

  it('L2 the door says it: a window line answered the window’s protocol marks files lines held apart; one answered none marks them not', () => {
    const lines = new DoorLines();
    expect(lines.filesLine).toBeNull();
    lines.noteDoorAlpn(SHARE_WINDOW_ALPN);
    expect(lines.filesLine).toBe(true);
    lines.noteDoorAlpn(false);
    expect(lines.filesLine).toBe(false);
    lines.noteDoorAlpn(SHARE_FILES_ALPN);
    expect(lines.filesLine).toBe(false);
  });

  it('L3 an earlier door is sent nothing new: a files read opens no connection and sends nothing; the door counts the window’s line alone', async () => {
    const door = await standInDoor(null);
    const client = clientOf(door.port);
    try {
      const before = await client.filesRead('/v1/tree?path=.&depth=1', 5_000);
      expect(before).toEqual({ ok: false, fault: 'nodial', sent: false });
      expect(door.lines.length).toBe(0);
      await client.sessions();
      expect(door.lines.map((l) => l.alpn)).toEqual([false]);
      const after = await client.filesRead('/v1/tree?path=.&depth=1', 5_000);
      expect(after).toEqual({ ok: false, fault: 'nodial', sent: false });
      expect(door.lines.length).toBe(1);
      expect(door.lines[0]!.asked.every((a) => !a.includes('/v1/tree'))).toBe(true);
    } finally {
      client.close();
      await new Promise<void>((resolve) => door.server.close(() => resolve()));
    }
  });

  it('L4 a door of this version: a files read opens ONE more connection naming the files protocol, which carries every files read and no window request', async () => {
    const door = await standInDoor([SHARE_FILES_ALPN, SHARE_WINDOW_ALPN, 'http/1.1']);
    const client = clientOf(door.port);
    try {
      await client.sessions();
      for (const target of ['/v1/tree?path=.&depth=1', '/v1/changes', '/v1/log?skip=0&count=50']) {
        const answer = await client.filesRead(target, 5_000);
        expect(answer.ok && answer.reply.status).toBe(404);
      }
      await client.sessions();
      const window = door.lines.filter((l) => l.alpn === SHARE_WINDOW_ALPN);
      const files = door.lines.filter((l) => l.alpn === SHARE_FILES_ALPN);
      expect(files.length).toBe(1);
      expect(files[0]!.asked).toEqual(['GET /v1/tree?path=.&depth=1', 'GET /v1/changes', 'GET /v1/log?skip=0&count=50']);
      expect(window.length).toBeGreaterThanOrEqual(1);
      expect(window.flatMap((l) => l.asked).every((a) => a.startsWith('GET /v1/sessions'))).toBe(true);
      expect(door.lines.length).toBe(window.length + 1);
    } finally {
      client.close();
      await new Promise<void>((resolve) => door.server.close(() => resolve()));
    }
  });

  it('L5 a server answering HTTP/1.1 alone is read as before: the window reads, and no files line is opened', async () => {
    const door = await standInDoor(['http/1.1']);
    const client = clientOf(door.port);
    try {
      await client.sessions();
      expect(door.lines.map((l) => l.alpn)).toEqual(['http/1.1']);
      expect(door.lines[0]!.asked).toEqual(['GET /v1/sessions?show=all&group=project&sort=recent']);
      expect(await client.filesRead('/v1/tree?path=.&depth=1', 5_000)).toEqual({ ok: false, fault: 'nodial', sent: false });
      expect(door.lines.length).toBe(1);
    } finally {
      client.close();
      await new Promise<void>((resolve) => door.server.close(() => resolve()));
    }
  });
});
