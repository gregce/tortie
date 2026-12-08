/**
 * THE OWNER'S GRANT OF FILES AND HISTORY (Phase 382, build/p382/SPEC.md §8.1
 * rows P1 to P7): the five files routes reached only by a device whose stored
 * scope holds all five; the posted peer set's one composer; the scope's and
 * the invite's readers; a raise and a lowering keeping the five; the two lines
 * naming them through one composer; 0.123.0's own reader of such a scope
 * (read by path from the parent's tree when it is on this Mac); and
 * `sharing:proposeShare` handing `files` on only when it is exactly `true`.
 *
 * Nothing binds, forks or spawns: the peer handler is the shipping
 * `createPeerHandler` over stand-in ports that count what reaches them.
 */

import { generateKeyPairSync } from 'node:crypto';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';

let userData = '';
const rec = vi.hoisted(() => ({ handlers: new Map<string, (...args: unknown[]) => unknown>() }));
vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false },
  BrowserWindow: { getAllWindows: () => [] },
  ipcMain: { handle: () => undefined }
}));
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});
vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    rec.handlers.set(channel, fn);
  }
}));
vi.mock('../../typed-events', () => ({ broadcastEvent: () => undefined, sendEvent: () => undefined }));

userData = mkdtempSync(join(tmpdir(), 'p382-door-'));
afterAll(() => rmSync(userData, { recursive: true, force: true }));

const scopeMod = await import('../device-scope');
const pairing = await import('../pairing');
const { createPeerHandler } = await import('../peer-server');
const { POCKET_FILES_ROUTE_IDS, POCKET_PEER_ROUTE_IDS } = await import('../door/table');
const { registerSharingIpc } = await import('../../sharing/ipc');

type PocketPhoneFields = import('../pairing').PocketPhoneFields;
type PocketDeviceScope = import('../device-scope').PocketDeviceScope;
type PocketInviteFields = import('../invites').PocketInviteFields;

const P1 = '/Users/someone/p1';
const keyOf = (type: 'ed25519' | 'x25519'): string =>
  (type === 'ed25519' ? generateKeyPairSync('ed25519') : generateKeyPairSync('x25519')).publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');
const p256 = (): string => generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).publicKey.export({ type: 'spki', format: 'der' }).toString('base64url');
const row = (label: string, scope?: PocketDeviceScope): PocketPhoneFields => {
  const signingKey = keyOf('ed25519');
  const fields = { id: pairing.phoneIdOf(signingKey), label, signingKey, exchangeKey: keyOf('x25519'), clientKey: p256(), pushToken: '', pushEnvironment: '' as const };
  return (scope === undefined ? fields : { ...fields, scope }) as PocketPhoneFields;
};
const scopeOf = (routes: readonly string[], agent: '*+shell' | '*' | 'claude' = '*+shell', level: 'read' | 'read-write' = 'read'): PocketDeviceScope =>
  ({ project: P1, level, agent, routes: [...routes].sort(), invite: 'c'.repeat(32) }) as unknown as PocketDeviceScope;
const READ = scopeMod.scopeRoutesFor('read');
const READ_FILES = scopeMod.scopeRoutesFor('read', 'sessions', true);
const RW_FILES = scopeMod.scopeRoutesFor('read-write', 'sessions', true);
const ORCH = scopeMod.scopeRoutesFor('read', 'orchestrator');
const FIVE = ['changes', 'commit', 'file', 'log', 'tree'];
const invite = (routes: readonly string[], agent: '*+shell' | '*' | 'claude' = '*+shell'): PocketInviteFields =>
  ({ id: 'e'.repeat(32), project: P1, name: 'p1', level: 'read', routes: [...routes], agent, end: Date.UTC(2026, 11, 12, 8, 0) }) as unknown as PocketInviteFields;

describe('p382 — files and history on the owner\'s door', () => {
  it('P1 a Mac joined with the box reaches the five; without it, a phone, an Orchestrator Mac and four of the five: 404, the port asked 0 times', async () => {
    const devices = {
      box: row('box', scopeOf(READ_FILES)),
      plain: row('plain', scopeOf(READ)),
      phone: row('phone'),
      orch: row('orch', scopeOf(ORCH, 'claude')),
      four: row('four', scopeOf([...READ, 'changes', 'commit', 'file', 'log']))
    };
    const byId = new Map(Object.values(devices).map((d) => [d.id, d]));
    let asked = 0;
    const handle = createPeerHandler({
      shuttingDown: () => false,
      peerServed: () => true,
      verify: (input) => ({ ok: true, phoneId: input.channel ?? '' }) as never,
      device: (id) => byId.get(id) ?? null,
      stillPaired: (id) => byId.has(id),
      peer: { hold: async () => null, pull: async () => null, propose: async () => null, answer: async () => null, deviceRemoved: () => undefined },
      files: {
        read: async (_d, route) => {
          asked += 1;
          return { status: 'ok', route };
        },
        deviceRemoved: () => undefined
      }
    });
    const ask = async (device: PocketPhoneFields, route: string): Promise<number> => {
      const answer = await handle(
        { route, method: 'GET', target: `/v1/${route}?path=.`, headers: {} as never, body: new Uint8Array(), channel: device.id } as never,
        { stopping: () => false } as never
      );
      return answer.status;
    };
    for (const route of POCKET_FILES_ROUTE_IDS) expect(await ask(devices.box, route), route).toBe(200);
    expect(asked).toBe(5);
    for (const name of ['plain', 'phone', 'orch', 'four'] as const) {
      for (const route of POCKET_FILES_ROUTE_IDS) expect(await ask(devices[name], route), `${name} ${route}`).toBe(404);
    }
    expect(asked).toBe(5);
    expect(scopeMod.peerRoutesForDevice(devices.box.scope)).toEqual([...POCKET_FILES_ROUTE_IDS]);
    expect(scopeMod.peerRoutesForDevice(devices.four.scope)).toEqual([]);
    expect(scopeMod.peerRoutesForDevice(devices.orch.scope)).toEqual([...POCKET_PEER_ROUTE_IDS]);
    expect(scopeMod.peerRoutesForDevice(undefined)).toEqual([]);
  });

  it('P2 the posted set: none with no files device or invite; the five with one; the four and the five with both; the four alone with no files port', () => {
    const files = { phones: [row('box', scopeOf(READ_FILES))], invites: [] };
    const orch = { phones: [row('orch', scopeOf(ORCH, 'claude'))], invites: [] };
    const both = { phones: [...files.phones, ...orch.phones], invites: [] };
    const ports = { peer: true, files: true };
    expect(scopeMod.postedPeerRoutesOf({ phones: [row('phone')], invites: [invite(READ)] }, ports)).toEqual([]);
    expect(scopeMod.postedPeerRoutesOf(files, ports)).toEqual([...POCKET_FILES_ROUTE_IDS]);
    expect(scopeMod.postedPeerRoutesOf({ phones: [], invites: [invite(READ_FILES)] }, ports)).toEqual([...POCKET_FILES_ROUTE_IDS]);
    expect(scopeMod.postedPeerRoutesOf(both, ports)).toEqual([...POCKET_PEER_ROUTE_IDS, ...POCKET_FILES_ROUTE_IDS]);
    expect(scopeMod.postedPeerRoutesOf(both, { peer: true, files: false })).toEqual([...POCKET_PEER_ROUTE_IDS]);
    expect(scopeMod.postedPeerRoutesOf(both, { peer: false, files: false })).toEqual([]);
  });

  it('P3 the readers: the five with any agent read whole (11 and 15); four of five, and the five beside an Orchestrator id, dropped whole; a scope without them as before', () => {
    expect(READ_FILES.length).toBe(11);
    expect(RW_FILES.length).toBe(15);
    expect(scopeMod.scopeRoutesFor('read', 'orchestrator', true)).toEqual(ORCH);
    for (const agent of ['*+shell', '*', 'claude'] as const) {
      expect(scopeMod.pocketDeviceScopeOf({ ...scopeOf(READ_FILES, agent) })).not.toBeNull();
      expect(scopeMod.pocketDeviceScopeOf({ ...scopeOf(RW_FILES, agent, 'read-write') })).not.toBeNull();
    }
    expect(scopeMod.pocketDeviceScopeOf({ ...scopeOf([...READ, 'changes', 'commit', 'file', 'log']) })).toBeNull();
    expect(scopeMod.pocketDeviceScopeOf({ ...scopeOf([...ORCH, ...FIVE], 'claude') })).toBeNull();
    expect(scopeMod.pocketDeviceScopeOf({ ...scopeOf([...READ, 'tree'], 'claude') })).toBeNull();
    const plain = scopeMod.pocketDeviceScopeOf({ ...scopeOf(READ) });
    expect(plain?.routes).toEqual([...READ].sort());
    // The invite's reader and the join's check hold the same rule.
    expect(scopeMod.filesRoutesWhole([...READ, ...FIVE])).toBe(true);
    expect(scopeMod.filesRoutesWhole([...READ, 'tree'])).toBe(false);
    expect(scopeMod.filesRoutesWhole([...ORCH, ...FIVE])).toBe(false);
  });

  it('P4 a raise and a lowering keep the five; a lowering is still a subtraction; nothing composes the five into a scope that lacked them', () => {
    const boxRead = scopeMod.pocketDeviceScopeOf({ ...scopeOf(READ_FILES) })!;
    const raised = scopeMod.raisedScopeOf(boxRead);
    expect(raised.routes).toEqual(RW_FILES);
    const lowered = scopeMod.loweredScopeOf(raised);
    expect(lowered.routes).toEqual(READ_FILES);
    const plain = scopeMod.pocketDeviceScopeOf({ ...scopeOf(READ) })!;
    expect(scopeMod.raisedScopeOf(plain).routes.some((id) => FIVE.includes(id))).toBe(false);
    expect(scopeMod.loweredScopeOf(scopeMod.raisedScopeOf(plain)).routes.some((id) => FIVE.includes(id))).toBe(false);
    const mac = row('mac', raised);
    const before = { ...pairing.EMPTY_POCKET_FIELDS, routes: ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'choose', 'say', 'keys', 'paste'], phones: [mac] };
    const after = { ...before, phones: [{ ...mac, scope: lowered }] };
    expect(pairing.isPocketSubtraction(before as never, after as never)).toBe(true);
  });

  it('P5 the hash and the lines: a box share\'s line and its device\'s line; a share without the box, every line and the hash as before', () => {
    const prev = process.env['TZ'];
    process.env['TZ'] = 'UTC';
    try {
      expect(pairing.filesWordsOf(READ_FILES)).toBe('files and history');
      expect(pairing.filesWordsOf(READ)).toBe('');
      expect(pairing.shareLineOf(invite(READ_FILES))).toBe(
        'Lets the first Mac that opens your link before Sat 08:00 read agent and shell sessions, files and history of p1 (/Users/someone/p1).'
      );
      expect(pairing.shareLineOf(invite(READ_FILES, '*'))).toBe(
        'Lets the first Mac that opens your link before Sat 08:00 read your agent sessions, files and history of p1 (/Users/someone/p1).'
      );
      expect(pairing.shareLineOf(invite(READ))).toBe(
        'Lets the first Mac that opens your link before Sat 08:00 read agent and shell sessions of p1 (/Users/someone/p1).'
      );
      const mac = row('mac', scopeOf(READ_FILES));
      const plainMac = { ...mac, scope: scopeOf(READ) };
      const fp = pairing.pairFingerprint(mac.signingKey, mac.exchangeKey, mac.clientKey);
      const fields = (m: PocketPhoneFields) => ({ ...pairing.EMPTY_POCKET_FIELDS, routes: [...READ], phones: [m] });
      expect(pairing.describePocketDoor(fields(mac) as never).lines).toContain(
        `Allows "mac", key ${fp}, to read the agent and shell sessions in /Users/someone/p1, and read its files and history`
      );
      expect(pairing.describePocketDoor(fields(plainMac) as never).lines).toContain(`Allows "mac", key ${fp}, to read the agent and shell sessions in /Users/someone/p1`);
      expect(pairing.pocketExecutionHash(fields(mac) as never)).not.toBe(pairing.pocketExecutionHash(fields(plainMac) as never));
    } finally {
      if (prev === undefined) delete process.env['TZ'];
      else process.env['TZ'] = prev;
    }
  });

  const PARENT = process.env['P382_PARENT_TREE'] ?? '/private/var/tmp/tortie-wt/wt-p382-parent';
  it.skipIf(!existsSync(join(PARENT, 'src/main/pocket/device-scope.ts')))(
    'P6 THE PARENT\'S READER over a five-id scope and invite: read whole, hash equal, served the six reads, no peer route',
    async () => {
      const parentScope = await import(/* @vite-ignore */ join(PARENT, 'src/main/pocket/device-scope.ts'));
      const parentPairing = await import(/* @vite-ignore */ join(PARENT, 'src/main/pocket/pairing.ts'));
      const raw = scopeOf(READ_FILES);
      const read = parentScope.pocketDeviceScopeOf({ ...raw });
      expect(read).not.toBeNull();
      expect(parentScope.servedForDevice(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'], read)).toEqual(['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback']);
      expect(parentScope.peerRoutesForDevice(read)).toEqual([]);
      const mac = row('mac', raw);
      const fields = { ...pairing.EMPTY_POCKET_FIELDS, routes: [...READ], phones: [mac], invites: [invite(READ_FILES)] };
      expect(parentPairing.pocketExecutionHash(fields)).toBe(pairing.pocketExecutionHash(fields as never));
      expect(parentPairing.pocketInviteOf).toBeTypeOf('function');
    }
  );

  it('P7 proposeShare: no third argument, false and \'yes\' are the parent\'s draft; exactly true is the box\'s; an Orchestrator draft never carries files', async () => {
    const asked: unknown[][] = [];
    const draft = { draft: 'd', line: '', details: [], hash: '', name: 'p1', folder: P1, refusal: null };
    registerSharingIpc({} as never, {
      owner: () =>
        ({
          proposeShare: (...args: unknown[]) => {
            asked.push(args);
            return draft;
          }
        }) as never
    });
    const handler = rec.handlers.get('sharing:proposeShare')!;
    await handler({}, P1);
    await handler({}, P1, undefined, false);
    await handler({}, P1, undefined, 'yes');
    await handler({}, P1, undefined, 1);
    await handler({}, P1, undefined, true);
    await handler({}, P1, 'sessions', true);
    expect(asked).toEqual([[P1], [P1], [P1], [P1], [P1, undefined, true], [P1, undefined, true]]);
    // The host's own rule: files only when exactly true, and never on an Orchestrator draft.
    const routes = (files: unknown, flavor?: 'sessions' | 'orchestrator'): readonly string[] => scopeMod.scopeRoutesFor('read', flavor, files as boolean);
    expect(routes('yes')).toEqual(READ);
    expect(routes(true, 'orchestrator')).toEqual(ORCH);
    expect(routes(true)).toEqual(READ_FILES);
  });
});
