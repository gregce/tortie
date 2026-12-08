/**
 * THE JOINING MAC READS A SHARED PROJECT'S FILES (Phase 382, build/p382/SPEC.md
 * §8.1 rows J1 to J10): the shipping owner door on loopback (`../../pocket/bind`
 * with the in-process door) behind a PROXY v2 forwarder of this file's own, its
 * peer table answering the five files routes through the shipping peer handler
 * and `../files-door.ts` over a scratch repository (`./p382-repo.ts`); and the
 * shipping `../sessions.ts`, `../client.ts` and `../files.ts` joined through the
 * slot by D33's harness dial, as Phase 381's file does.
 *
 * Every truth is the test's own `git` and bytes in the owner's folder. Nothing
 * reaches the network; no config of his is read.
 */

import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import type { Session } from '@shared/types';

let userData = '';
const MARKER = '--tortie-p382-files-joiner--';
const logged: string[] = [];
const rec = vi.hoisted(() => ({ handlers: new Map<string, (...args: unknown[]) => unknown>() }));

vi.mock('electron', () => ({
  app: { getPath: () => userData, isReady: () => true, isPackaged: false, getName: () => 'Tortie', getVersion: () => '0.0.0' },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${MARKER}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(MARKER)) throw new Error('not ours');
      return text.slice(MARKER.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [], getFocusedWindow: () => null },
  Menu: { buildFromTemplate: () => ({ popup: () => undefined }), setApplicationMenu: () => undefined },
  shell: { openExternal: async () => undefined, openPath: async () => '' },
  clipboard: { writeText: () => undefined },
  ipcMain: { handle: () => undefined },
  dialog: {},
  nativeTheme: { shouldUseDarkColors: true, on: () => undefined }
}));
vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const keep = (msg: unknown, ...rest: unknown[]): void => {
    logged.push([msg, ...rest].map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
  };
  return { ...real, getLog: () => ({ error: keep, warn: keep, info: keep, debug: keep }) };
});
vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    rec.handlers.set(channel, fn);
  }
}));
vi.mock('../../typed-events', () => ({ broadcastEvent: () => undefined, sendEvent: () => undefined }));

userData = mkdtempSync(join(tmpdir(), 'p382-files-joiner-'));
process.env['GIT_CONFIG_NOSYSTEM'] = '1';
process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';

const tls = await import('../../pocket/tls');
const bind = await import('../../pocket/bind');
const { inProcessDoor } = await import('../../pocket/door/in-process');
const { createPocketHandler } = await import('../../pocket/server');
const { createPeerHandler } = await import('../../pocket/peer-server');
const { isDoorPeerRequest } = await import('../../pocket/door/wire');
const { createDeviceRoutes } = await import('../../pocket/device-routes');
const scopeMod = await import('../../pocket/device-scope');
const pairing = await import('../../pocket/pairing');
const { PocketInvites } = await import('../../pocket/invites');
const { statusVisual } = await import('@shared/status-words');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await import('../arrival');
const sessions = await import('../sessions');
const files = await import('../files');
const { createFilesPort } = await import('../files-door');
const clientMod = await import('../client');
const { sharedStorePath } = await import('../store');
const { makeP382Repo, gitIn } = await import('./p382-repo');

type PocketFacts = import('../../pocket/routes').PocketFacts;
type PocketStore = import('../../pocket/pairing').PocketStore;
type PocketExecutionFields = import('../../pocket/pairing').PocketExecutionFields;
type PocketPhoneFields = import('../../pocket/pairing').PocketPhoneFields;
type PocketScreenAnswer = import('@shared/ipc/pocket').PocketScreenAnswer;

const CANARY = `p382-joiner-canary-${String(process.pid)}`;
const world = makeP382Repo(join(userData, 'owner'), CANARY);
process.env['HOME'] = world.home;
const P1 = world.repo;
const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const NOW = 1_800_000_000_000;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
const FILES = ['tree', 'file', 'changes', 'log', 'commit'];
const S = (id: string, agent: string, project: string, status = 'idle'): Session =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status, createdAt: NOW - 3_600_000 }) as Session;
const OWNER_SESSIONS = [S('s-claude', 'claude', P1, 'needs_input'), S('s-codex', 'codex', P1), S('s-shell', 'shell', P1)];
const SCREEN = {
  cols: 20,
  rows: 2,
  cursor: { x: 2, y: 1, visible: true },
  alternate: false,
  ground: '#131417',
  ink: '#d8dbe2',
  caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello', style: 0, cells: 5 }]],
  turn: '0382038203820382-0',
  asking: false,
  dialog: null,
  typable: true,
  paste: true,
  pages: true,
  depth: 3,
  space: '000000000382'
};
const revisions = new Map<string, number>(OWNER_SESSIONS.map((s) => [s.id, 1]));
const wakers = new Set<() => void>();
const revOf = (id: string): string => (revisions.get(id) ?? 0).toString(16).padStart(12, '0');
function changeScreen(id: string): void {
  revisions.set(id, (revisions.get(id) ?? 0) + 1);
  for (const wake of [...wakers]) wake();
}
/** Every request the owner's door was handed: `[at, target]`. */
const ownerSeen: [number, string][] = [];
const filesSeen = (): [number, string][] => ownerSeen.filter(([, t]) => FILES.some((r) => t.startsWith(`/v1/${r}`)));
/** How slowly the owner answers a files read (J5). */
const slowFiles = { ms: 0 };

const ownerFacts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }],
  blockedSince: () => new Map<string, number>(),
  wakes: () => [],
  activity: () => undefined,
  statusWord: (s: Session) => {
    const w = statusVisual(s.status, s);
    return { dot: w.dot, label: w.label };
  },
  agentLabel: (a: string) => a,
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => null,
  lastTurn: async () => ({ answerText: null, turnCount: 0 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  replyOffer: async () => ({ question: null, mark: null, pressable: [], command: null, canSay: false }),
  screen: async (s: Session, since: string | null, closing: () => boolean): Promise<PocketScreenAnswer> => {
    const until = Date.now() + 10_000;
    while (since !== null && since === revOf(s.id) && !closing() && Date.now() < until) {
      await new Promise<void>((resolve) => {
        const wake = (): void => {
          clearTimeout(timer);
          wakers.delete(wake);
          resolve();
        };
        const timer = setTimeout(wake, 200);
        wakers.add(wake);
      });
    }
    if (since !== null && since === revOf(s.id)) return { sessionId: s.id, revision: since, at: NOW, unchanged: true, screen: null, why: null, sentence: null };
    return { sessionId: s.id, revision: revOf(s.id), at: NOW, unchanged: false, screen: SCREEN as never, why: null, sentence: null };
  },
  pasteAllowed: () => true,
  now: () => NOW
} as unknown as PocketFacts;

const made = pairing.newIdentity();
let ownerStore: PocketStore = {
  identity: made.sealed,
  phones: [],
  publicPort: PORT,
  tailnetFacts: null,
  bindAtLaunch: true,
  enabled: true,
  pushAlerts: false,
  deadPushTokens: [],
  nameConfirmed: null,
  allowedRoutes: null
} as unknown as PocketStore;
let doorPin: string | null = null;
const fields = (): PocketExecutionFields =>
  ({
    funnelProgram: '/x/tailscale',
    tailnet: 'example.ts.net',
    publicName: NAME,
    publicPort: PORT,
    bindAtLaunch: true,
    routes: [...ALL],
    phones: ownerStore.phones,
    pushAlerts: false,
    invites: (ownerStore.invites ?? []).map((i) => pairing.inviteFieldsOf(i))
  }) as PocketExecutionFields;
const deviceOf = (id: string): PocketPhoneFields | null => ownerStore.phones.find((p) => p.id === id) ?? null;
const servedTo = (id: string): readonly string[] => {
  const d = deviceOf(id);
  return d === null ? [] : scopeMod.servedForDevice([...ALL] as never, d.scope);
};
// PHASE 382's THIRD ROUND: the pins main composes, each saying files when its device holds the five.
const pinsOf = () => pairing.doorPinsOf(ownerStore.phones);
const invites = new PocketInvites({
  fields,
  identity: () => made.identity,
  store: () => ownerStore,
  writeStore: (next: PocketStore) => {
    ownerStore = next;
    bind.updatePocketDoor({ pins: pinsOf() });
    return true;
  },
  publicKeyPin: () => doorPin,
  issueCertificate: (ck: string) => tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, ck, Date.now()).toString('base64url'),
  now: () => Date.now()
});
const verifier = new pairing.PocketRequestVerifier({ identity: () => made.identity, phones: () => ownerStore.phones });
const verify = (input: never) => {
  const v = verifier.verify(input);
  return v.ok ? { ok: true as const, phoneId: v.phone.id } : { ok: false as const, reason: v.reason };
};
const ownerRoutes = createDeviceRoutes({
  facts: ownerFacts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id) as never
});
const ownerHandle = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: never) => invites.present(p),
  verify,
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: (() => null) as never,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions':
        return ownerRoutes.sessions(query, phoneId);
      case 'screen':
        return await ownerRoutes.screen(query, closing, phoneId);
      default:
        return null;
    }
  }
} as never);
const realPort = createFilesPort({});
const filesPort = {
  read: async (...args: Parameters<typeof realPort.read>) => {
    if (slowFiles.ms > 0) await new Promise((r) => setTimeout(r, slowFiles.ms));
    return realPort.read(...args);
  },
  deviceRemoved: (id: string) => realPort.deviceRemoved(id)
};
const peerHandle = createPeerHandler({
  shuttingDown: () => false,
  peerServed: (id) => FILES.includes(id),
  verify,
  device: deviceOf,
  stillPaired: (id) => deviceOf(id) !== null,
  peer: { hold: async () => null, pull: async () => null, propose: async () => null, answer: async () => null, deviceRemoved: () => undefined },
  files: filesPort
});

let forwarder: Server | null = null;
const forwarded = new Set<Socket>();
let boxJoin = '';
let plainJoin = '';
let from = '';
let token = '';
const machineOf = (joinId: string): string => `share:${joinId}`;

async function joinBy(withFiles: boolean): Promise<string> {
  const before = new Set(sessions.sharedJoins().map((j) => j.id));
  const d = withFiles ? invites.draft(P1, 'p1', 'sessions', true) : invites.draft(P1, 'p1');
  if (!('draft' in d)) throw new Error(`draft refused: ${d.refusal}`);
  const drawn = pairing.describePocketDoor(pairing.fieldsWithInvite(fields(), d.invite));
  const done = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
  if (!('link' in done)) throw new Error(`share refused: ${done.refusal}`);
  bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000 });
  resetJoinLinkSlotForTests();
  const arrival = pasteJoinLink(done.link);
  if (arrival.refusal !== null) throw new Error(`arrival: ${arrival.refusal}`);
  const end = await sessions.joinShared(arrival.handle);
  if (end.step !== 'done') throw new Error(`join: ${end.step} ${String(end.refusal)}`);
  const joined = sessions.sharedJoins().find((j) => !before.has(j.id))!;
  return joined.id.slice('share:'.length);
}

const waitFor = async (test: () => boolean, ms: number): Promise<boolean> => {
  const end = Date.now() + ms;
  while (!test()) {
    if (Date.now() > end) return false;
    await new Promise((r) => setTimeout(r, 25));
  }
  return true;
};
const joinView = (joinId: string) => sessions.sharedJoins().find((j) => j.id === machineOf(joinId));
let focused = true;

beforeAll(async () => {
  const drawn0 = pairing.describePocketDoor(fields());
  if (pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash }) === null) {
    throw new Error('the door could not be confirmed');
  }
  const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
  const started = await bind.startPocketDoor({
    handle: (request: { target?: string; route?: string }, door: unknown) => {
      ownerSeen.push([Date.now(), String(request.target ?? request.route)]);
      return isDoorPeerRequest(request as never)
        ? (peerHandle as (r: unknown, d: unknown) => unknown)(request, door)
        : (ownerHandle as (r: unknown, d: unknown) => unknown)(request, door);
    },
    publicHost: { name: NAME, port: PORT },
    pins: [],
    windowOpen: false,
    routes: [...ALL, 'pair'],
    peer: [...FILES],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal } as never),
    identityPath: join(userData, 'identity.json'),
    spawn: inProcessDoor()
  } as never);
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([
    Buffer.from('0d0a0d0a000d0a515549540a', 'hex'),
    Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])
  ]);
  forwarder = createServer((c) => {
    forwarded.add(c);
    c.on('close', () => forwarded.delete(c));
    const d = connect(started.localPort, '127.0.0.1', () => {
      d.write(header);
      c.pipe(d).pipe(c);
    });
    c.on('error', () => d.destroy());
    d.on('error', () => c.destroy());
    c.on('close', () => d.destroy());
    d.on('close', () => c.destroy());
  });
  await new Promise<void>((r) => forwarder!.listen(0, '127.0.0.1', () => r()));
  const fport = (forwarder.address() as { port: number }).port;
  sessions.resetSharedProjectsForTests();
  files.disposeSharedFiles();
  sessions.startSharedProjects({ env: () => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(fport)}` }), label: () => 'Joiner Mac' });
  files.startSharedFiles({ focused: () => focused });
  boxJoin = await joinBy(true);
  plainJoin = await joinBy(false);
  const box = joinView(boxJoin)!;
  from = box.from;
  token = box.folder;
}, 90_000);

afterAll(async () => {
  files.disposeSharedFiles();
  sessions.resetSharedProjectsForTests();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor();
  rmSync(userData, { recursive: true, force: true });
});

const storeBytes = (): string => {
  try {
    return createHash('sha256').update(readFileSync(sharedStorePath())).digest('hex');
  } catch {
    return 'none';
  }
};

describe('p382 — the joining Mac reads the shared project\'s files', () => {
  it('J1 the probe: a join with the box reads files once its tab is open, without it not, and nothing is written to the joins store', async () => {
    const before = storeBytes();
    expect(await waitFor(() => joinView(boxJoin)?.files === true, 20_000)).toBe(true);
    await new Promise((r) => setTimeout(r, 1_000));
    expect(joinView(plainJoin)?.files).toBeUndefined();
    // The box join's probe reached the owner on its files line; the plain join's files line is refused at
    // the handshake (its pin says nothing of files), so its probe reached no one and moved nothing.
    expect(ownerSeen.some(([, t]) => t === '/v1/tree?path=.&depth=1')).toBe(true);
    expect(storeBytes()).toBe(before);
    expect(readFileSync(sharedStorePath(), 'utf8')).not.toContain('"files"');
  }, 60_000);

  it('J2 the seven reads answer the face\'s shapes with the join\'s From and token paths, each equal to the owner\'s own git and bytes', async () => {
    const machineId = machineOf(boxJoin);
    const tree = await files.sharedListTree({ machineId, root: token, depth: 3 });
    expect(tree.status).toBe('ok');
    const paths = tree.status === 'ok' ? tree.entries.map((e) => e.path) : [];
    expect(paths).toEqual(expect.arrayContaining([`${token}/README.md`, `${token}/src/a.txt`, `${token}/untracked.txt`]));
    expect(paths.some((p) => p.includes('.env') || p.includes('.git/') || p.includes('key.secret'))).toBe(false);
    const review = await files.sharedReviewFiles({ machineId, cwd: token });
    expect(review.machineLabel).toBe(from);
    expect(review.repoPath).toBe(token);
    expect(review.files.map((f) => f.path)).toEqual(['README.md']);
    expect(review.headSha).toBe(gitIn(world.home, P1, ['rev-parse', 'HEAD']).trim());
    const pair = await files.sharedReviewFile({ machineId, repoPath: token, path: 'README.md', origPath: null });
    expect(pair.newContents).toBe(readFileSync(join(P1, 'README.md'), 'utf8'));
    expect(pair.oldContents).toBe(gitIn(world.home, P1, ['cat-file', 'blob', 'HEAD:README.md']));
    const history = await files.sharedReadHistory({ machineId, cwd: token, maxCount: 50 });
    expect(history.mode).toBe('ok');
    expect(history.entries.map((e) => e.hash)).toEqual(gitIn(world.home, P1, ['rev-list', 'HEAD']).trim().split('\n'));
    expect(history.entries[0]?.refs.map((r) => r.name)).toEqual(['main']);
    const head = history.entries[0]!.hash;
    const commitFiles = await files.sharedReadCommitFiles({ machineId, cwd: token, sha: head });
    expect(commitFiles.mode).toBe('ok');
    expect(commitFiles.files.map((f) => f.path).sort()).toEqual(['.gitignore', 'notes.txt', 'src/b.txt']);
    const commitPair = await files.sharedReadCommitFile({ machineId, cwd: token, sha: head, path: 'src/b.txt', origPath: null });
    expect(commitPair.newContents).toBe('beta\n');
    const branch = await files.sharedReadBranch({ machineId, cwd: token });
    expect(branch).toMatchObject({ mode: 'ok', branch: 'main', sha: head, machineLabel: from });
    expect(JSON.stringify([tree, review, pair, history, commitFiles, commitPair, branch])).not.toContain(CANARY);
  }, 60_000);

  it('J3 a path outside the token, <token>/../x and another join\'s token: refused with no owner request', async () => {
    const machineId = machineOf(boxJoin);
    const before = filesSeen().length;
    expect((await files.sharedListTree({ machineId, root: '/etc' })).status).toBe('missing');
    expect((await files.sharedListTree({ machineId, root: `${token}/../x` })).status).toBe('missing');
    expect((await files.sharedListTree({ machineId: machineOf(plainJoin), root: token })).status).toBe('unreachable');
    await expect(files.sharedReviewFile({ machineId, repoPath: '/etc', path: 'passwd', origPath: null })).rejects.toThrow();
    await expect(files.sharedReviewFile({ machineId, repoPath: token, path: '../x', origPath: null })).rejects.toThrow();
    await expect(files.sharedReviewFiles({ machineId, cwd: `${token}/src` })).rejects.toThrow();
    expect(filesSeen().length).toBe(before);
  }, 30_000);

  it('J4 hostile owner answers: a parent path, a dot segment, a NUL, a bidi mark, 4,001 entries, base64 past 90,000 bytes, a 39-hex sha, an unknown word: dropped and counted, or unreachable', async () => {
    const machineId = machineOf(boxJoin);
    const client = sessions.sessionsJoinForFiles(boxJoin)!.client;
    const answer = (body: unknown) => ({ ok: true as const, reply: { status: 200, body: Buffer.from(JSON.stringify(body)) } });
    const spy = vi.spyOn(client, 'filesRead');
    // No live tick while this row hands the client its own answers.
    focused = false;
    try {
      const droppedBefore = files.sharedFilesDropped();
      spy.mockResolvedValueOnce(
        answer({
          status: 'ok',
          path: '.',
          depth: 3,
          total: 5,
          truncated: false,
          hidden: 0,
          entries: [
            { path: '../x', kind: 'file' },
            { path: 'a/./b', kind: 'file' },
            { path: 'nul\u0000x', kind: 'file' },
            { path: 'bidi‮x', kind: 'file' },
            { path: 'fine.txt', kind: 'file' }
          ]
        })
      );
      const tree = await files.sharedListTree({ machineId, root: token });
      expect(tree.status === 'ok' ? tree.entries.map((e) => e.path) : null).toEqual([`${token}/fine.txt`]);
      expect(files.sharedFilesDropped() - droppedBefore).toBe(4);
      spy.mockResolvedValueOnce(answer({ status: 'ok', path: '.', depth: 3, total: 4_001, truncated: false, hidden: 0, entries: Array.from({ length: 4_001 }, (_, i) => ({ path: `f${String(i)}`, kind: 'file' })) }));
      expect((await files.sharedListTree({ machineId, root: token })).status).toBe('unreachable');
      spy.mockResolvedValueOnce(answer({ status: 'ok', path: 'README.md', work: { b64: Buffer.alloc(90_001, 0x61).toString('base64'), bytes: 90_001, truncated: false, binary: false }, head: null }));
      await expect(files.sharedReviewFile({ machineId, repoPath: token, path: 'README.md', origPath: null })).rejects.toThrow();
      spy.mockResolvedValueOnce(answer({ status: 'weird', revision: '0', files: [], untracked: [], total: 0, hidden: 0 }));
      await new Promise((r) => setTimeout(r, 3_100));
      await expect(files.sharedReviewFiles({ machineId, cwd: token })).rejects.toThrow();
      spy.mockResolvedValueOnce(answer({ status: 'ok', head: 'a'.repeat(39), branch: 'main', entries: [{ hash: 'a'.repeat(39), parents: [], subject: 's', authorName: 'n', authorEmail: 'e', authorDate: 0, shortSha: 'aaaa', refs: [] }], skip: 0, hasMore: false }));
      const history = await files.sharedReadHistory({ machineId, cwd: token, maxCount: 50 });
      expect(history.entries).toEqual([]);
    } finally {
      spy.mockRestore();
      focused = true;
    }
  }, 60_000);

  it('J5 J6 THE OWN LINE (his ruling of 2026-12-08, "Redesign: own line"): with two held polls and every files read held 3 s at the owner, the files reads reach the owner and answer, the window\'s list read and a key are never behind one, and no files read is ever counted on the window\'s gate', async () => {
    const target = sessions.sharedTargetOf(`share:${boxJoin}:s-claude`) as unknown as { client: InstanceType<typeof clientMod.ShareClient> } | null;
    const client = target?.client ?? sessions.sessionsJoinForFiles(boxJoin)!.client;
    const lines = (client as unknown as { lines: InstanceType<typeof clientMod.DoorLines> }).lines;
    const filesGate = (client as unknown as { filesAgent: { doorLines: InstanceType<typeof clientMod.DoorLines> } }).filesAgent.doorLines;
    const stops = new Map<string, boolean>();
    const pane = async (owner: string): Promise<void> => {
      let since: string | null = revOf(owner);
      stops.set(owner, false);
      while (stops.get(owner) !== true) {
        const a = await client.screen(owner, since);
        if (a !== null) since = a.revision;
      }
    };
    const stopPane = async (owner: string, running: Promise<void>): Promise<void> => {
      stops.set(owner, true);
      changeScreen(owner);
      await running;
    };
    const listTimes = async (): Promise<number[]> => {
      const out: number[] = [];
      for (let i = 0; i < 5; i += 1) {
        const t0 = performance.now();
        expect(await client.sessions()).not.toBeNull();
        out.push(Math.round((performance.now() - t0) * 10) / 10);
        await new Promise((r) => setTimeout(r, 60));
      }
      return out;
    };
    const keyTimes = async (): Promise<number[]> => {
      const out: number[] = [];
      for (let i = 0; i < 5; i += 1) {
        const t0 = performance.now();
        const a = await client.keys('s-claude', { keys: [{ t: 'a' }], turn: '0382038203820382-0', dialog: null });
        expect(typeof a.outcome).toBe('string');
        out.push(Math.round((performance.now() - t0) * 10) / 10);
        await new Promise((r) => setTimeout(r, 60));
      }
      return out;
    };
    const claude = pane('s-claude');
    const codex = pane('s-codex');
    try {
      await new Promise((r) => setTimeout(r, 400));
      const offList = await listTimes();
      const offKeys = await keyTimes();
      const seenBefore = filesSeen().length;
      slowFiles.ms = 3_000;
      const held = Array.from({ length: 3 }, (_, i) => files.sharedListTree({ machineId: machineOf(boxJoin), root: i % 2 === 0 ? token : `${token}/src`, depth: 1 }));
      // The first files read reaches the owner, beside two held polls: it rides its own line.
      expect(await waitFor(() => filesSeen().length > seenBefore, 3_000)).toBe(true);
      const duringList = await listTimes();
      const duringKeys = await keyTimes();
      slowFiles.ms = 0;
      const answered = await Promise.all(held);
      // J6: with two panes still held, twenty tree reads all answer.
      const t2 = Date.now();
      const listings = await Promise.all(Array.from({ length: 20 }, (_, i) => files.sharedListTree({ machineId: machineOf(boxJoin), root: i % 2 === 0 ? token : `${token}/src`, depth: 1 })));
      process.stdout.write(`[J5] list ms off ${JSON.stringify(offList)} beside held files reads ${JSON.stringify(duringList)}; key ms off ${JSON.stringify(offKeys)} beside ${JSON.stringify(duringKeys)}; window gate peak ${String(lines.counts().peak)}, files gate peak ${String(filesGate.counts().peak)}; 20 tree reads with two panes in ${String(Date.now() - t2)} ms\n`);
      const worst = (xs: number[]): number => Math.max(...xs);
      expect(worst(duringList)).toBeLessThanOrEqual(worst(offList) + 100);
      expect(worst(duringKeys)).toBeLessThanOrEqual(worst(offKeys) + 100);
      expect(answered.every((l) => l.status === 'ok')).toBe(true);
      expect(listings.filter((l) => l.status === 'ok').length).toBe(20);
      // The window's gate held the window's lines alone; the files line had a gate of one.
      expect(lines.counts().peak).toBeLessThanOrEqual(clientMod.SHARE_LINES_MAX);
      expect(filesGate.counts().peak).toBe(1);
      expect(lines.filesLine).toBe(true);
    } finally {
      slowFiles.ms = 0;
      await stopPane('s-codex', codex);
      await stopPane('s-claude', claude);
    }
  }, 120_000);

  it('J7 the rate: thirty reads asked at once on one join begin one at a time, at most four a second', async () => {
    const machineId = machineOf(boxJoin);
    const start = Date.now();
    const before = filesSeen().length;
    await Promise.all(Array.from({ length: 30 }, () => files.sharedListTree({ machineId, root: `${token}/src`, depth: 1 })));
    const seen = filesSeen()
      .slice(before)
      .filter(([, t]) => t === '/v1/tree?path=src&depth=1')
      .map(([at]) => at);
    expect(seen.length).toBe(30);
    for (let i = 4; i < seen.length; i += 1) expect(seen[i]! - seen[i - 4]!).toBeGreaterThanOrEqual(1_000 - 50);
    expect(Date.now() - start).toBeGreaterThanOrEqual(29 * 250 - 100);
  }, 60_000);

  it('J8 live: the owner changes a file and filesRevision moves within two ticks; unfocused, no changes read is made', async () => {
    const machineId = machineOf(boxJoin);
    await files.sharedReviewFiles({ machineId, cwd: token });
    const before = joinView(boxJoin)?.filesRevision ?? 0;
    writeFileSync(join(P1, 'src', 'a.txt'), `alpha changed ${String(Date.now())}\n`);
    expect(await waitFor(() => (joinView(boxJoin)?.filesRevision ?? 0) > before, 6_000 + 2_000)).toBe(true);
    focused = false;
    try {
      await new Promise((r) => setTimeout(r, 3_100));
      const quietFrom = filesSeen().length;
      await new Promise((r) => setTimeout(r, 6_500));
      expect(filesSeen().slice(quietFrom).filter(([, t]) => t === '/v1/changes').length).toBe(0);
    } finally {
      focused = true;
    }
  }, 60_000);

  it('J9 every write and every other read with a share id through machines/ipc is refused first, with no owner request', async () => {
    const { registerMachinesIpc, SHARED_PROJECT_READ_ONLY } = await import('../../machines/ipc');
    registerMachinesIpc({} as never);
    const machineId = machineOf(boxJoin);
    const before = ownerSeen.length;
    const asks: [string, unknown][] = [
      ['machines:putFile', { machineId, path: `${token}/README.md`, contents: 'x', expect: '' }],
      ['machines:makeDir', { machineId, path: `${token}/new` }],
      ['machines:renameEntry', { machineId, from: `${token}/README.md`, to: `${token}/R.md` }],
      ['machines:stage', { machineId, cwd: token, paths: ['README.md'] }],
      ['machines:unstage', { machineId, cwd: token, paths: ['README.md'] }],
      ['machines:commit', { machineId, cwd: token, message: 'm', expectHead: '' }],
      ['machines:readRuns', { machineId, cwd: token }],
      ['machines:readContext', { machineId, cwd: token }],
      ['machines:listFiles', { machineId, cwd: token }],
      ['machines:searchContent', { machineId, cwd: token, query: 'x', isRegex: false, isCaseSensitive: false, matchWholeWord: false }],
      ['machines:listDir', { machineId, path: token }],
      ['machines:putImage', { machineId, sessionId: 'x', paths: [] }]
    ];
    for (const [channel, input] of asks) {
      const fn = rec.handlers.get(channel)!;
      await expect(Promise.resolve().then(() => fn({}, input)), channel).rejects.toThrow(SHARED_PROJECT_READ_ONLY);
    }
    expect(ownerSeen.length).toBe(before);
    // And the seven reads reach the owner through the share.
    const listed = (await rec.handlers.get('machines:listTree')!({}, { machineId, root: token, depth: 1 })) as { status: string };
    expect(listed.status).toBe('ok');
  }, 60_000);

  it('J10 quiet: files.ts logs no path, name, sha or byte', () => {
    const text = logged.join('\n');
    expect(text).not.toContain(CANARY);
    for (const word of ['README.md', 'src/a.txt', P1, token]) expect(text).not.toContain(word);
  });
  // ---- THE FIX ROUND (build/p382/SPEC.md §As built, the fix round) ----

  it('J11 a staged rename\'s old side is HEAD\'s copy of the old path, read through the history rule, never an empty side (the matrix lens)', async () => {
    const machineId = machineOf(boxJoin);
    gitIn(world.home, P1, ['mv', 'src/a.txt', 'src/renamed.txt']);
    try {
      await new Promise((r) => setTimeout(r, 3_100));
      const review = await files.sharedReviewFiles({ machineId, cwd: token });
      const renamed = review.files.find((f) => f.path === 'src/renamed.txt');
      expect(renamed?.origPath).toBe('src/a.txt');
      const pair = await files.sharedReviewFile({ machineId, repoPath: token, path: 'src/renamed.txt', origPath: 'src/a.txt' });
      expect(pair.newContents).toBe(readFileSync(join(P1, 'src', 'renamed.txt'), 'utf8'));
      expect(pair.oldContents).toBe(gitIn(world.home, P1, ['cat-file', 'blob', 'HEAD:src/a.txt']));
      expect(pair.oldContents.length).toBeGreaterThan(0);
    } finally {
      gitIn(world.home, P1, ['mv', 'src/renamed.txt', 'src/a.txt']);
      await new Promise((r) => setTimeout(r, 3_100));
    }
  }, 60_000);

  it('J12 a file the owner\'s door answered as not shown, or a path refused here asking nothing, says so, never that Tortie is not connected (the matrix lens)', async () => {
    const machineId = machineOf(boxJoin);
    writeFileSync(join(P1, 'gone-soon.txt'), 'here for a moment\n');
    const listed = await files.sharedListTree({ machineId, root: token, depth: 1 });
    expect(listed.status === 'ok' && listed.entries.some((e) => e.path === `${token}/gone-soon.txt`)).toBe(true);
    unlinkSync(join(P1, 'gone-soon.txt'));
    const before = filesSeen().length;
    const refusal = await files.sharedReviewFile({ machineId, repoPath: token, path: 'gone-soon.txt', origPath: null }).then(
      () => null,
      (err: unknown) => String((err as { message?: unknown }).message ?? err)
    );
    expect(filesSeen().length).toBe(before + 1);
    expect(refusal).toContain(files.sharedFileNotShown(from));
    expect(refusal).not.toContain('did not ask');
    // A path the one grammar refuses here asks nothing and says the same.
    const asked = filesSeen().length;
    const local = await files.sharedReviewFile({ machineId, repoPath: token, path: '.git/config', origPath: null }).then(
      () => null,
      (err: unknown) => String((err as { message?: unknown }).message ?? err)
    );
    expect(local).toContain(files.sharedFileNotShown(from));
    expect(filesSeen().length).toBe(asked);
  }, 60_000);
});
