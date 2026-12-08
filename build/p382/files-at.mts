/**
 * Phase 382 (build/p382/SPEC.md §2.2, row F0): THE OWNER'S DOOR, ANSWERING A
 * JOINED MAC'S FILE AND GIT ASKS, AND ITS PHONE, at a tree. Phase 382 is Shared
 * Projects, Sessions: the shared project's files and git history, read only
 * and live, on the joining Mac. Written by its spec step on 2026-12-07 and run
 * at the parent (`feec9c0e`); committed by its probe builder beside the parent
 * record build/p382/fixtures/parent-files.json, with ONE edit (§6.1): HEAD's
 * `postedPeerRoutesOf` is handed the ports this file composes. Run at both
 * trees by the integrator and by `probe:p378`'s arm F0, whose `same` bucket
 * must equal the fixture's (sha256 e16a7d09…f3fd, 263 answers).
 *
 * WHAT IS REAL. The OWNER's door is the shipping listener in this process
 * (`bind.startPocketDoor` over `inProcessDoor`: real TLS 1.3, mutual
 * certificates, PROXY v2 through a forwarder written here), the shipping
 * `PocketInvites`, verifier, write handler, device routes and peer handler,
 * composed behind ONE dispatch as `src/main/pocket/ipc.ts` composes them. The
 * JOINING Mac is the shipping `src/main/sharing/sessions.ts` and `client.ts`,
 * joined by the shipping slot over that door, TWICE: share A (P1, a folder with
 * no repository) made as the parent's share sheet makes one; share B (P2, a
 * scratch git repository this file makes, deterministic) made WITH the Files
 * and history box at a tree whose `PocketInvites.draft` takes it (Phase 382's
 * §6.1 seam, a fourth argument), and as the parent's share at any other tree.
 * The joined Mac's asks go through its own client's signed GET and POST over
 * the forwarder, so the door process's table and main's handlers both answer.
 * The PHONE's requests (every frozen request and a phone's reads) are handed to
 * the composed handler with the signature taken as verified, as
 * build/p381/joiner-phone-at.mts hands them.
 *
 * WHAT IT RECORDS. SAME: answers HEAD must reproduce byte for byte (the phone,
 * every frozen request, share A's joined Mac's every file and git ask, and both
 * joined Macs' own sessions reads). MOVES: share B's joined Mac's file and git
 * asks, which Phase 382 answers on purpose (recorded at the parent for the
 * diff, never compared). WORLD: the joins, the scratch repository's commits.
 *
 * THE STABLE FORM: `{ same, moves, world }`, each entry `{ name, method,
 * target, status, body }` (body: parsed JSON, `null` for none, or the text when
 * it is not JSON), every `at`, `createdAt`, `blockedSince` and `readAt` number
 * 0, each group's id (a digest of this run's folder) `G<n>` in the order it
 * first appears, the scratch folder written `<T>`, each join's id `J`x16 and `K`x16,
 * compact, every character past U+007F a lower-case `\uXXXX`, no newline at the
 * end.
 *
 * WHAT IT STARTS. One door listener and one forwarder in this process on
 * 127.0.0.1, closed in the `finally`; `/usr/bin/git` with `spawnSync` (each
 * waited for) to make the scratch repository, with HOME in scratch and neither
 * of his git config files read; nothing else: no Electron, no tmux, no agent,
 * no Tailscale, no ssh. It writes only under a `mkdtemp` it removes.
 *
 *   cd <tree> && node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <this file> <tree> [<stable.json>]
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect, createServer, type Server, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tree = process.argv[2];
if (typeof tree !== 'string') process.exit(2);
const stableOut = process.argv[3];
const scratch = realpathSync(mkdtempSync(join(tmpdir(), 'p382-files-at-')));
const SEAL = '--p382-seal--';
{
  const req = createRequire(join(tree, 'package.json'));
  const electronPath = req.resolve('electron');
  req.cache[electronPath] = {
    id: electronPath,
    filename: electronPath,
    loaded: true,
    exports: {
      app: { getPath: () => join(scratch, 'userData'), isReady: () => true, isPackaged: false, getName: () => 'Tortie', getVersion: () => '0.0.0' },
      safeStorage: {
        isEncryptionAvailable: () => true,
        encryptString: (t: string) => Buffer.from(`${SEAL}${t}`),
        decryptString: (b: Buffer) => {
          const t = b.toString();
          if (!t.startsWith(SEAL)) throw new Error('not ours');
          return t.slice(SEAL.length);
        }
      },
      BrowserWindow: { getAllWindows: () => [] },
      ipcMain: { handle: () => undefined, on: () => undefined, removeHandler: () => undefined }
    }
  } as unknown as NodeJS.Module;
}
mkdirSync(join(scratch, 'userData'), { recursive: true });

// ---------------------------------------------------------------------------
// The scratch repository (share B's folder), deterministic
// ---------------------------------------------------------------------------
const P1 = join(scratch, 'p1');
const P2 = join(scratch, 'p2');
const OUTSIDE = join(scratch, 'outside');
mkdirSync(P1, { recursive: true });
mkdirSync(join(P2, 'src'), { recursive: true });
mkdirSync(OUTSIDE, { recursive: true });
writeFileSync(join(OUTSIDE, 'secret.txt'), 'P382-OUTSIDE-CANARY\n');
const gitEnv = {
  PATH: '/usr/bin:/bin',
  HOME: scratch,
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_AUTHOR_NAME: 'Someone',
  GIT_AUTHOR_EMAIL: 'someone@example.invalid',
  GIT_COMMITTER_NAME: 'Someone',
  GIT_COMMITTER_EMAIL: 'someone@example.invalid',
  LANG: 'C',
  LC_ALL: 'C'
};
const git = (args: string[], at = P2, when?: number): string => {
  const env = when === undefined ? gitEnv : { ...gitEnv, GIT_AUTHOR_DATE: `${String(when)} +0000`, GIT_COMMITTER_DATE: `${String(when)} +0000` };
  const r = spawnSync('/usr/bin/git', args, { cwd: at, env, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout.trim();
};
git(['init', '-q', '-b', 'main']);
writeFileSync(join(P2, 'deploy.secret'), 'P382-ORIG-CANARY\n');
writeFileSync(join(P2, 'README.md'), '# p2\n\nA scratch project.\n');
git(['add', '-A']);
git(['commit', '-q', '-m', 'first'], P2, 1_800_000_000);
git(['mv', 'deploy.secret', 'notes.txt']);
writeFileSync(join(P2, 'src', 'a.txt'), 'alpha\n');
git(['add', '-A']);
git(['commit', '-q', '-m', 'rename the secret'], P2, 1_800_000_100);
writeFileSync(join(P2, '.gitignore'), '.env\nbuild/\n*.secret\nsub/*.log\n');
writeFileSync(join(P2, 'src', 'b.txt'), 'beta\n');
git(['add', '-A']);
git(['commit', '-q', '-m', 'ignore secrets'], P2, 1_800_000_200);
const SHAS = git(['log', '--format=%H']).split('\n');
// The working tree after the last commit: what git shows and what it does not.
writeFileSync(join(P2, 'README.md'), '# p2\n\nA scratch project, changed.\n');
writeFileSync(join(P2, 'untracked.txt'), 'shown, not tracked\n');
writeFileSync(join(P2, '.env'), 'P382-ENV-CANARY\n');
mkdirSync(join(P2, 'build'), { recursive: true });
writeFileSync(join(P2, 'build', 'out.txt'), 'P382-BUILD-CANARY\n');
writeFileSync(join(P2, 'key.secret'), 'P382-KEY-CANARY\n');
mkdirSync(join(P2, 'sub'), { recursive: true });
writeFileSync(join(P2, 'sub', 'x.log'), 'P382-LOG-CANARY\n');
writeFileSync(join(P2, 'big.txt'), 'x'.repeat(90_001));
symlinkSync(join(OUTSIDE, 'secret.txt'), join(P2, 'link-out'));
symlinkSync(OUTSIDE, join(P2, 'linkdir-out'));
spawnSync('/usr/bin/mkfifo', [join(P2, 'pipe.fifo')]);

const NOW = 1_800_000_000_000;
const imp = (p: string) => import(join(tree, p));
const tls = await imp('src/main/pocket/tls.ts');
const bind = await imp('src/main/pocket/bind.ts');
const { inProcessDoor } = await imp('src/main/pocket/door/in-process.ts');
const { createPocketHandler } = await imp('src/main/pocket/server.ts');
const { createPeerHandler } = await imp('src/main/pocket/peer-server.ts');
const { isDoorPeerRequest } = await imp('src/main/pocket/door/wire.ts');
const writesMod = await imp('src/main/pocket/writes.ts');
const { createDeviceRoutes } = await imp('src/main/pocket/device-routes.ts');
const { scopedPocketWrites, POCKET_NO_SESSION } = await imp('src/main/pocket/device-writes.ts');
const scopeMod = await imp('src/main/pocket/device-scope.ts');
const pairing = await imp('src/main/pocket/pairing.ts');
const { POCKET_ROUTES } = await imp('src/main/pocket/door/table.ts');
const { PocketInvites } = await imp('src/main/pocket/invites.ts');
const { statusVisual } = await imp('src/shared/status-words.ts');
const { pasteJoinLink, resetJoinLinkSlotForTests } = await imp('src/main/sharing/arrival.ts');
const sessions = await imp('src/main/sharing/sessions.ts');
// Phase 382's seam (build/p382/SPEC.md §6.1), present at HEAD only.
const filesDoorPath = join(tree, 'src/main/sharing/files-door.ts');
const filesDoor = existsSync(filesDoorPath) ? await import(filesDoorPath) : null;

const NAME = 'mac.tail00000.ts.net';
const PORT = 10000;
const ALL = ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];
type Row = Record<string, unknown> & { id: string; status: string; createdAt: number };
const S = (id: string, agent: string, project: string, status = 'idle'): Row =>
  ({ id, name: `name-${id}`, tmuxName: `t-${id}`, projectPath: project, cwd: project, agent, status, createdAt: NOW - 3_600_000 });
const OWNER_SESSIONS = [S('s-claude-p1', 'claude', P1, 'needs_input'), S('s-shell-p1', 'shell', P1), S('s-claude-p2', 'claude', P2), S('s-codex-p2', 'codex', P2)];
const SCREEN = {
  cols: 20, rows: 2, cursor: { x: 2, y: 1, visible: true }, alternate: false, ground: '#131417', ink: '#d8dbe2', caret: '#e8eaed',
  styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
  lines: [[{ text: 'hello 漢字', style: 0, cells: 10 }], [{ text: '> ', style: 0, cells: 2 }]],
  turn: '0382038203820382-0', asking: false, dialog: null, typable: true, depth: 3, space: '000000000382'
};
const word = (s: Row) => {
  const w = statusVisual(s.status, s);
  return { dot: w.dot, label: w.label };
};

// ---------------------------------------------------------------------------
// The OWNER's door (shipping, in this process), composed as ipc.ts composes it
// ---------------------------------------------------------------------------
const ownerFacts = {
  sessions: () => OWNER_SESSIONS,
  projects: () => [{ id: 'proj-1', path: P1, name: 'p1' }, { id: 'proj-2', path: P2, name: 'p2' }],
  blockedSince: () => new Map<string, number>([['s-claude-p1', NOW - 60_000]]),
  wakes: () => [],
  activity: (id: string) => (id === 's-claude-p1' ? { question: 'Allow this edit?', choice: { atChoice: true, options: [{ marker: '1', text: 'Yes' }, { marker: '2', text: 'No' }] } } : undefined),
  statusWord: word,
  agentLabel: (a: string) => (a === 'claude' ? 'Claude Code' : a === 'codex' ? 'Codex' : a),
  machineLabel: () => null,
  emptyLine: 'Nothing needs you.',
  catchUp: async () => ({ line: 'the owner conversation line', at: NOW }),
  lastTurn: async () => ({ answerText: 'the owner last answer', turnCount: 7 }),
  turns: async () => ({ turns: [], more: false }),
  handoff: () => null,
  replyOffer: async () => ({ question: '0382038203820382-0', mark: 'aaaaaaaaaaaa', pressable: ['1', '2'], command: null, canSay: true }),
  screen: async (s: Row) => ({ sessionId: s.id, revision: '0000000003b0', at: NOW, unchanged: false, screen: SCREEN, why: null, sentence: null }),
  scrollback: async (s: Row) => ({ sessionId: s.id, at: NOW, from: 0, depth: 3, wrap: 20, space: '000000000382', styles: SCREEN.styles, rows: [[{ text: 'line one', style: 0, cells: 8 }]], why: null, sentence: null }),
  pasteAllowed: () => true,
  now: () => NOW
};
const ownerWriteLog: string[] = [];
const ownerVerb = (verb: string) => async (input: { sessionId: string }) => {
  ownerWriteLog.push(`${verb} ${input.sessionId}`);
  return input.sessionId === POCKET_NO_SESSION ? { outcome: 'refused', reason: 'gone', sentence: 'That session is not on this Mac.' } : { outcome: 'done' };
};
const ownerWrites = {
  end: ownerVerb('end'), choose: ownerVerb('choose'), say: ownerVerb('say'), keys: ownerVerb('keys'),
  start: async () => ({ outcome: 'failed', sentence: 'never' }), remove: ownerVerb('remove'), paste: ownerVerb('paste'),
  rename: async () => ({ outcome: 'refused', reason: 'gone', sentence: 'never', name: null })
};
const made = pairing.newIdentity();
const PHONE = 'f'.repeat(32);
type Dev = { id: string; clientKey: string; scope?: unknown };
let ownerStore: Record<string, unknown> & { phones: Dev[]; invites?: unknown[] } = {
  identity: made.sealed, phones: [], publicPort: PORT, tailnetFacts: null, bindAtLaunch: true, enabled: true,
  pushAlerts: false, deadPushTokens: [], nameConfirmed: null, allowedRoutes: null
};
let doorPin: string | null = null;
const fields = () => ({
  funnelProgram: '/x/tailscale', tailnet: 'example.ts.net', publicName: NAME, publicPort: PORT, bindAtLaunch: true,
  routes: [...ALL], phones: ownerStore.phones, pushAlerts: false,
  invites: (ownerStore.invites ?? []).map((i: unknown) => pairing.inviteFieldsOf(i))
});
const deviceOf = (id: string): Dev | null => (id === PHONE ? { id: PHONE, clientKey: '' } : ownerStore.phones.find((p) => p.id === id) ?? null);
const servedTo = (id: string): readonly string[] => {
  const d = deviceOf(id);
  return d === null ? [] : scopeMod.servedForDevice([...ALL], d.scope);
};
// The peer set main posts (ipc.ts `peerRoutes()`): HEAD's one composer when the
// tree has it (§6.1), handed the ports this file composes (no Orchestrator
// port, the files port), else the parent's rule, all four while an
// Orchestrator device or invite exists, which nothing here makes.
const postedPeer = (): readonly string[] =>
  typeof scopeMod.postedPeerRoutesOf === 'function'
    ? scopeMod.postedPeerRoutesOf(fields(), { peer: false, files: true })
    : fields().phones.some((p: Dev) => scopeMod.isOrchestratorScope(p.scope)) ? ['hold', 'pull', 'propose', 'answer'] : [];
const pinsOf = () => ownerStore.phones.map((p) => ({ phoneId: p.id, spkiSha256: pairing.clientKeyPinOf(p.clientKey) }));
const invites = new PocketInvites({
  fields,
  identity: () => made.identity,
  store: () => ownerStore,
  writeStore: (next: typeof ownerStore) => {
    ownerStore = next;
    bind.updatePocketDoor({ pins: pinsOf(), peer: [...postedPeer()] });
    return true;
  },
  publicKeyPin: () => doorPin,
  issueCertificate: (ck: string) => tls.issueClientCertificate(tls.pocketTlsMaterial()!.key, ck, Date.now()).toString('base64url'),
  now: () => Date.now()
});
const verifier = new pairing.PocketRequestVerifier({ identity: () => made.identity, phones: () => ownerStore.phones });
const ownerRoutes = createDeviceRoutes({
  facts: ownerFacts,
  device: (id: string) => {
    const d = deviceOf(id);
    return d === null ? null : { scope: d.scope };
  },
  served: (id: string) => servedTo(id)
});
const ownerWriteHandler = writesMod.createPocketWriteHandler({
  shuttingDown: () => false,
  stillPaired: (id: string) => deviceOf(id) !== null,
  routeServed: () => true,
  device: (id: string) => {
    const d = deviceOf(id);
    if (d === null) return writesMod.NO_WRITE_DEVICE;
    if (d.scope === undefined) return writesMod.phoneWriteDevice(ownerWrites);
    const scope = d.scope;
    const sees = (sid: string): boolean => OWNER_SESSIONS.some((s) => s.id === sid && scopeMod.sessionInScope(s, scope));
    return { writes: scopedPocketWrites(ownerWrites, sees), sees, serves: (r: string) => servedTo(id).includes(r) };
  },
  now: () => NOW
});
let verifyAll = false;
const verify = (input: unknown) => {
  if (verifyAll) return { ok: true, phoneId: PHONE };
  const v = verifier.verify(input);
  return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
};
const pocket = createPocketHandler({
  shuttingDown: () => false,
  routeServed: (id: string) => ALL.includes(id) || id === 'pair',
  deviceServes: (id: string, r: string) => servedTo(id).includes(r),
  pairingWindowOpen: () => invites.alive().length > 0 || invites.reservesAlive(),
  present: (p: unknown) => invites.present(p),
  verify,
  stillPaired: (id: string) => deviceOf(id) !== null,
  write: ownerWriteHandler,
  answer: async (route: { id: string }, query: URLSearchParams, closing: () => boolean, phoneId: string) => {
    switch (route.id) {
      case 'sessions': return ownerRoutes.sessions(query, phoneId);
      case 'blocked': return ownerRoutes.blocked.length >= 2 ? ownerRoutes.blocked(query, phoneId) : ownerRoutes.blocked(phoneId);
      case 'screen': return ownerRoutes.screen(query, closing, phoneId);
      case 'scrollback': return ownerRoutes.scrollback(query, closing, phoneId);
      case 'session': { const id = query.get('id'); return id === null ? null : await ownerRoutes.session(id, phoneId); }
      case 'turns': {
        const id = query.get('id');
        return id === null ? null : await ownerRoutes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId);
      }
      default: return null;
    }
  }
});
// The peer port: an Orchestrator's four answer nothing here (no Orchestrator
// share is made). At HEAD the files port is the tree's own (§6.1).
const peerPort = { hold: async () => null, pull: async () => null, propose: async () => null, answer: async () => null, deviceRemoved: () => undefined };
const filesPort = filesDoor === null ? undefined : filesDoor.createFilesPort({});
const peer = createPeerHandler({
  shuttingDown: () => false,
  peerServed: (id: string) => postedPeer().includes(id),
  verify,
  device: (id: string) => deviceOf(id),
  stillPaired: (id: string) => deviceOf(id) !== null,
  peer: peerPort,
  ...(filesPort === undefined ? {} : { files: filesPort })
});
const ownerHandle = (request: { route: string }, door: unknown) => (isDoorPeerRequest(request) ? peer(request, door) : pocket(request, door));

const routeOfPath = (path: string): string | null => {
  for (const r of POCKET_ROUTES as { id: string; path?: string }[]) if ((r.path ?? `/v1/${r.id}`) === path) return r.id;
  return path === '/pair' ? 'pair' : null;
};
const DOOR = { stopping: () => false };
const bodyOf = (b: unknown): unknown => {
  if (b === null || b === undefined) return null;
  const t = Buffer.isBuffer(b) ? b.toString('utf8') : String(b);
  if (t.length === 0) return null;
  try {
    return JSON.parse(t);
  } catch {
    return t;
  }
};
/** A PHONE's request, handed to the composed handler with the signature taken as verified. */
async function askPhone(name: string, method: string, target: string, body = ''): Promise<Record<string, unknown>> {
  const path = target.split('?')[0]!;
  const route = routeOfPath(path);
  if (route === null) return { name, method, target, status: -1, body: 'no route' };
  const request =
    route === 'pair'
      ? { route, presentation: {} }
      : { route, method: method.toUpperCase(), target, headers: { timestamp: '0', nonce: '0', signature: '0', bodySha256: '0' }, body: Buffer.from(body, 'utf8'), channel: PHONE };
  verifyAll = true;
  try {
    const answer = await ownerHandle(request, DOOR);
    return { name, method, target, status: answer.status, body: bodyOf(answer.body) };
  } finally {
    verifyAll = false;
  }
}
/** A JOINED Mac's request through its own shipping client, over the forwarder, through the door process. */
async function askMac(client: any, name: string, method: string, target: string, body = '{}'): Promise<Record<string, unknown>> {
  const ex = method === 'GET' ? await client.read(target) : await client.post(target, Buffer.from(body, 'utf8'));
  if (!ex.ok) return { name, method, target, status: -1, body: `fault ${String(ex.fault)}` };
  return { name, method, target, status: ex.reply.status, body: bodyOf(ex.reply.body) };
}

// Every file and git ask Phase 382 adds, and the shapes around them.
const C = (i: number): string => SHAS[i] ?? '0'.repeat(40);
const FILE_ASKS: [string, string][] = [
  ['GET', '/v1/tree'], ['GET', '/v1/tree?path=.'], ['GET', '/v1/tree?path=.&depth=1'], ['GET', '/v1/tree?path=.&depth=3'],
  ['GET', '/v1/tree?path=src'], ['GET', '/v1/tree?path=build'], ['GET', '/v1/tree?path=.git'], ['GET', '/v1/tree?path=..'],
  ['GET', '/v1/tree?path=linkdir-out'], ['GET', '/v1/tree?path='],
  ['GET', '/v1/file?path=README.md'], ['GET', '/v1/file?path=src%2Fa.txt'], ['GET', '/v1/file?path=untracked.txt'],
  ['GET', '/v1/file?path=.env'], ['GET', '/v1/file?path=.ENV'], ['GET', '/v1/file?path=build%2Fout.txt'], ['GET', '/v1/file?path=key.secret'],
  ['GET', '/v1/file?path=sub%2Fx.log'], ['GET', '/v1/file?path=.git%2Fconfig'], ['GET', '/v1/file?path=.GIT%2Fconfig'],
  ['GET', '/v1/file?path=link-out'], ['GET', '/v1/file?path=linkdir-out%2Fsecret.txt'], ['GET', '/v1/file?path=..%2Foutside%2Fsecret.txt'],
  ['GET', '/v1/file?path=src%2F..%2F.env'], ['GET', '/v1/file?path=.%2FREADME.md'], ['GET', '/v1/file?path=README.MD'],
  ['GET', '/v1/file?path=big.txt'], ['GET', '/v1/file?path=pipe.fifo'], ['GET', '/v1/file?path=src'], ['GET', '/v1/file?path='],
  ['GET', '/v1/file'], ['GET', '/v1/file?path=README.md&path=.env'], ['GET', '/v1/file?path=README.md&x=1'], ['GET', '/v1/file?path=deploy.secret'],
  ['GET', '/v1/changes'], ['GET', '/v1/changes?path=README.md'],
  ['GET', '/v1/log'], ['GET', '/v1/log?count=50'], ['GET', '/v1/log?count=50&skip=50'],
  ['GET', `/v1/commit?sha=${C(0)}`], ['GET', `/v1/commit?sha=${C(1)}`], ['GET', `/v1/commit?sha=${C(1)}&path=notes.txt&orig=deploy.secret`],
  ['GET', `/v1/commit?sha=${C(2)}&path=deploy.secret`], ['GET', '/v1/commit?sha=HEAD'], ['GET', '/v1/commit?sha=HEAD%3A.env'],
  ['GET', '/v1/graph'], ['GET', '/v1/diff?path=README.md'], ['GET', '/v1/files'], ['GET', '/v1/fs/readDir'], ['GET', '/v1/git/log'],
  ['GET', '/v1/tree/'], ['GET', '/V1/TREE'], ['GET', '/v1/sessions/../tree'],
  ['POST', '/v1/file'], ['POST', '/v1/tree'], ['POST', '/v1/commit']
];

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
const seal = { available: () => true, seal: (t: string) => t, open: (b: unknown) => (typeof b === 'string' ? b : null) };
let forwarder: Server | null = null;
const forwarded = new Set<Socket>();
const same: unknown[] = [];
const moves: unknown[] = [];
const world: Record<string, unknown> = {};
const joinIds: string[] = [];
try {
  const drawn0 = pairing.describePocketDoor(fields());
  if (pairing.confirmPocketDoor(fields(), { acknowledgement: pairing.POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: drawn0.lines, hashRead: drawn0.hash }) === null) throw new Error('confirm');
  const started = await bind.startPocketDoor({
    handle: ownerHandle, publicHost: { name: NAME, port: PORT }, pins: [], windowOpen: false, routes: [...ALL, 'pair'], peer: [...postedPeer()],
    identity: (o: Record<string, unknown>) => tls.ensureDoorIdentity({ ...o, seal }), identityPath: join(scratch, 'identity.json'), spawn: inProcessDoor()
  });
  if (!started.ok) throw new Error(`door: ${started.reason}`);
  doorPin = pairing.spkiPinOf(started.publicKeyFingerprint);
  const header = Buffer.concat([Buffer.from('0d0a0d0a000d0a515549540a', 'hex'), Buffer.from([0x21, 0x11, 0, 12, 203, 0, 113, 7, 127, 0, 0, 1, 0x30, 0x39, 0x20, 0xfb])]);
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
  sessions.startSharedProjects({ env: () => ({ GMUX_PROBES: '1', GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(fport)}` }), label: () => 'Joiner Mac' });

  // One share, its press and its join through the shipping slot. `files` asks
  // for the box at a tree whose draft takes it (§6.1), and is the parent's
  // share elsewhere.
  const shareAndJoin = async (folder: string, name: string, files: boolean): Promise<{ line: string; joinId: string }> => {
    const d = files ? invites.draft(folder, name, 'sessions', true) : invites.draft(folder, name);
    if (!('draft' in d)) throw new Error(`draft: ${d.refusal}`);
    const next = pairing.fieldsWithInvite(fields(), d.invite);
    const drawn = pairing.describePocketDoor(next);
    const line = pairing.shareLineOf(d.invite);
    const done = invites.confirm({ draft: d.draft, linesRead: drawn.lines, hashRead: drawn.hash });
    if (!('link' in done)) throw new Error(`share: ${done.refusal}`);
    bind.updatePocketDoor({ windowOpen: true, windowUntil: invites.deadline() ?? Date.now() + 60_000, peer: [...postedPeer()] });
    const before = new Set((sessions.sharedJoins() as { id: string }[]).map((j) => j.id));
    resetJoinLinkSlotForTests();
    const arrival = pasteJoinLink(done.link);
    if (arrival.refusal !== null) throw new Error(`arrival: ${arrival.refusal}`);
    const end = await sessions.joinShared(arrival.handle);
    if (end.step !== 'done') throw new Error(`join: ${end.step} ${String(end.refusal)}`);
    const id = (sessions.sharedJoins() as { id: string }[]).map((j) => j.id).find((x) => !before.has(x));
    if (id === undefined) throw new Error('no new join');
    bind.updatePocketDoor({ peer: [...postedPeer()] });
    return { line, joinId: id.replace('share:', '') };
  };
  const a = await shareAndJoin(P1, 'p1', false);
  joinIds.push(a.joinId);
  const b = await shareAndJoin(P2, 'p2', true);
  joinIds.push(b.joinId);
  for (let i = 0; i < 100 && (sessions.sharedSessions() as Row[]).filter((s) => s.id.includes(b.joinId)).length === 0; i += 1) await new Promise((r) => setTimeout(r, 100));
  const clientOf = (joinId: string): unknown => {
    const row = (sessions.sharedSessions() as Row[]).find((s) => s.id.startsWith(`share:${joinId}:`));
    const t = row === undefined ? null : sessions.joinTargetForPhone(row.id);
    if (t === null) throw new Error(`no client for ${joinId}`);
    return t.client;
  };
  const clientA = clientOf(a.joinId);
  const clientB = clientOf(b.joinId);
  // The end minute is this run's clock in this Mac's zone: written `<END>`.
  const noEnd = (l: string): string => l.replace(/before [A-Z][a-z]{2} [0-9]{2}:[0-9]{2} /, 'before <END> ');
  world['lines'] = { a: noEnd(a.line), b: noEnd(b.line) };
  world['scopes'] = ownerStore.phones.map((p) => (p.scope as { routes?: string[]; level?: string; agent?: string } | undefined) ?? null).map((s) => (s === null ? null : { level: s.level, agent: s.agent, routes: s.routes }));
  world['posted peer'] = [...postedPeer()];
  world['joins'] = (sessions.sharedJoins() as Record<string, unknown>[]).map((j) => ({ flavor: j.flavor, level: j.level, open: j.open, answering: j.answering, name: j.name, from: j.from, files: j.files }));
  world['commits'] = SHAS;

  // (1) The phone: every frozen request, in file order, and a phone's reads.
  for (const label of ['launch', 'build-11', 'build-12', 'build-13']) {
    const v = JSON.parse(readFileSync(join(tree, 'ios/TortieTests/Fixtures/frozen', `${label}.vectors.json`), 'utf8'));
    for (const r of v.requests) same.push(await askPhone(`phone frozen ${label} ${String(r.name)}`, String(r.method), String(r.target), String(r.body ?? '')));
  }
  for (const show of ['active', 'ended', 'all']) for (const sort of ['recent', 'name']) {
    same.push(await askPhone(`phone sessions ${show} ${sort}`, 'GET', `/v1/sessions?show=${show}&group=project&sort=${sort}`));
  }
  same.push(await askPhone('phone blocked', 'GET', '/v1/blocked'));
  for (const id of ['s-claude-p2', 's-codex-p2']) {
    same.push(await askPhone(`phone session ${id}`, 'GET', `/v1/session?id=${id}`));
    same.push(await askPhone(`phone screen ${id}`, 'GET', `/v1/screen?id=${id}`));
  }
  // (2) Both joined Macs' own sessions read, through the door process.
  same.push(await askMac(clientA, 'mac A sessions', 'GET', '/v1/sessions?show=all&group=project&sort=recent'));
  same.push(await askMac(clientB, 'mac B sessions', 'GET', '/v1/sessions?show=all&group=project&sort=recent'));
  // (3) Share A's Mac (no box): every file and git ask. HEAD answers it as the parent does.
  for (const [m, t] of FILE_ASKS) same.push(await askMac(clientA, `mac A ${m} ${t}`, m, t));
  // (4) Share B's Mac (the box at HEAD): every file and git ask. Phase 382 moves these on purpose.
  for (const [m, t] of FILE_ASKS) moves.push(await askMac(clientB, `mac B ${m} ${t}`, m, t));
  world['owner verbs reached'] = ownerWriteLog;
} finally {
  sessions.disposeSharedProjects?.();
  for (const c of forwarded) c.destroy();
  await new Promise<void>((r) => (forwarder === null ? r() : forwarder.close(() => r())));
  await bind.stopPocketDoor?.();
  rmSync(scratch, { recursive: true, force: true });
}

// A group's id is a digest of its folder, and the folders are this run's own:
// each distinct group id is written `G<n>` in the order it first appears.
const groupIds = new Map<string, string>();
const regroup = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(regroup);
  if (v === null || typeof v !== 'object') return v;
  const out: Record<string, unknown> = {};
  for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
    if (k === 'groups' && Array.isArray(x)) {
      out[k] = x.map((g) => {
        if (g === null || typeof g !== 'object' || typeof (g as { id?: unknown }).id !== 'string') return regroup(g);
        const id = (g as { id: string }).id;
        if (!groupIds.has(id)) groupIds.set(id, `G${String(groupIds.size)}`);
        return regroup({ ...(g as object), id: groupIds.get(id) });
      });
    } else out[k] = regroup(x);
  }
  return out;
};
const zeroed = (v: unknown): unknown =>
  regroup(JSON.parse(JSON.stringify(v, (k, x) => (k === 'at' || k === 'createdAt' || k === 'blockedSince' || k === 'readAt' ? (typeof x === 'number' ? 0 : x) : x))));
const stable = (v: unknown): string => {
  let text = JSON.stringify(v);
  text = text.split(scratch).join('<T>');
  const marks = ['J', 'K'];
  joinIds.forEach((id, i) => {
    text = text.split(id).join(marks[i]!.repeat(16));
  });
  return text.replace(/[\u0080-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
};
const text = stable({ same: zeroed(same), moves: zeroed(moves), world });
const sameText = stable(zeroed(same));
console.error(`same: ${String(same.length)} entries, sha256 ${createHash('sha256').update(sameText).digest('hex')}`);
console.error(`moves: ${String(moves.length)} entries, sha256 ${createHash('sha256').update(stable(zeroed(moves))).digest('hex')}`);
console.error(`stable sha256 ${createHash('sha256').update(text).digest('hex')} (${String(Buffer.byteLength(text))} bytes)`);
if (typeof stableOut === 'string' && stableOut !== '') writeFileSync(stableOut, text, 'utf8');
process.exit(0);
