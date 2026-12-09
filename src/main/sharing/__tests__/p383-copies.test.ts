/**
 * Phase 383: an Orchestrator join can use a copy of the code the second Mac
 * already has (build/p383/SPEC.md D1 to D17, §6 rows CC1 to CC31, and CC32 for
 * the two channels' bounds). Every title begins with its row id.
 *
 * THE WORLD, 379.6's: one fresh home per case under a scratch folder read by
 * its REAL path; a bare repository with one commit made with the SYSTEM git
 * (`GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL=/dev/null`, every commit with
 * automatic gc and maintenance off, §0); the clone engine a fake with the
 * engine's contract (`./bare-repo.ts`), and one that HOLDS its clone where a
 * row needs a clone in flight; the session core a recorder whose
 * `listProjects()` answers planted projects (local, `local`, another machine's
 * and a joined one) and counts its asks; and REAL: `../setup.ts`'s walk and
 * presses, `../copies.ts`, `../folder.ts`'s question and its
 * `ensureSharedFolder`, every file call through `../disk.ts`, the origin read
 * and `../files-git.ts`'s `copyStateOf` (git wrapped, so every folder git runs
 * in and every argument it is handed is recorded), and, for CC20, the shipping
 * coordinator `../orchestrator.ts` over a planted member cache.
 *
 * PHASE 383.1 (build/p3831/SPEC.md D1 to D6, §6; his ruling "Press
 * required"): Tortie's default after Join asks only `~/<name>` and the folder
 * the join recorded in Tortie's own spelling, and every other copy waits for a
 * press. CC2, CC13 P0b and P0c, CC21, CC36 and CC41 moved on purpose (each
 * title says what it now expects); CC42 to CC49 are new.
 *
 * Every path, name and remote is invented; nothing reaches past this file's
 * scratch folder; no agent runs; no panel opens (the panel is a fake seam).
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

import type { CloneStartInput } from '@shared/ipc/projects';
import type { SharedCopies, SharedSetupRow } from '@shared/ipc/sharing';
import type { Project } from '@shared/types';
import { FakeCloner, FakeCore, makeBare, waitUntil } from './bare-repo';
import { all, parse } from './ts-nodes';

const hoisted = vi.hoisted(() => ({
  userData: '',
  lines: [] as Array<{ level: string; msg: string; rest: unknown[] }>,
  gitIn: [] as Array<{ cwd: string; args: string[] }>,
  handlers: new Map<string, (...args: unknown[]) => unknown>()
}));

vi.mock('electron', () => ({
  app: { getPath: () => hoisted.userData, isReady: () => true, isPackaged: false },
  safeStorage: { isEncryptionAvailable: () => false, encryptString: () => Buffer.alloc(0), decryptString: () => '' },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const rec =
    (level: string) =>
    (msg: string, ...rest: unknown[]): void => {
      hoisted.lines.push({ level, msg, rest });
    };
  return { ...real, getLog: () => ({ error: rec('error'), warn: rec('warn'), info: rec('info'), debug: rec('debug') }) };
});

// The real git runner, wrapped: every folder git runs in, and every argument it is handed, is recorded.
vi.mock('../../git/exec', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../git/exec')>();
  return {
    ...real,
    runGit: (...args: Parameters<typeof real.runGit>) => {
      hoisted.gitIn.push({ cwd: args[0], args: [...args[1]] });
      return real.runGit(...args);
    }
  };
});

vi.mock('../../typed-ipc', () => ({
  handle: (_ipc: unknown, channel: string, fn: (...args: unknown[]) => unknown) => {
    hoisted.handlers.set(channel, fn);
  }
}));

const SCRATCH = realpathSync(mkdtempSync(join(tmpdir(), 'p383-copies-')));
hoisted.userData = join(SCRATCH, 'userData');
mkdirSync(hoisted.userData, { recursive: true });

process.env['GIT_CONFIG_NOSYSTEM'] = '1';
process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';
const GIT_ENV = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, args: string[]): string =>
  execFileSync('git', args, { cwd, env: GIT_ENV, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
/** A fixture commit: automatic gc and maintenance off (§0), so nothing it starts outlives it. */
const commit = (cwd: string, message: string): string =>
  git(cwd, ['-c', 'gc.auto=0', '-c', 'maintenance.auto=false', '-c', 'user.name=t', '-c', 'user.email=t@invalid', 'commit', '--quiet', '-m', message]);

const setup = await import('../setup');
const copies = await import('../copies');
const folderMod = await import('../folder');
const storeMod = await import('../store');
const filesGit = await import('../files-git');
const disk = await import('../disk');
const stateFiles = await import('../state-files');
const orch = await import('../orchestrator');
const ipcMod = await import('../ipc');

type SetupDeps = import('../setup').SetupDeps;
type TreeFile = import('../state-files').TreeFile;
type SharedCopyChoice = import('../store').SharedCopyChoice;

afterEach(() => {
  setup.resetSetupForTests();
  copies.resetCopiesForTests();
  hoisted.handlers.clear();
});

const locked: string[] = [];
afterAll(() => {
  for (const p of locked) {
    try {
      chmodSync(p, 0o755);
    } catch {
      // gone
    }
  }
  rmSync(SCRATCH, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const JOIN_ID = '0123456789abcdef';
const OTHER_JOIN = 'aaaaaaaaaaaaaaaa';
const SHARE = setup.memberShareIdOf(JOIN_ID);
const SHARE_A = setup.memberShareIdOf(OTHER_JOIN);
const REMOTE = 'https://example.invalid/someone/p1.git';
const ELSEWHERE = 'https://example.invalid/someone-else/q.git';
const HIS_MEMBER = stateFiles.memberIdOf('his-door-signing-key');
const HANDLE = 'c'.repeat(32);

function treeOf(name: string): { tip: string; files: TreeFile[] } {
  return {
    tip: 'a'.repeat(40),
    files: [
      { path: 'state/project.json', text: stateFiles.projectText({ branch: 'main', member: HIS_MEMBER, name, remote: REMOTE }) },
      { path: 'rules/a.md', text: 'one\n' }
    ]
  };
}

let worlds = 0;
/** One fresh home and bare repository per case. */
function world(): { root: string; home: string; bare: string } {
  worlds += 1;
  const root = join(SCRATCH, `w${String(worlds)}`);
  const home = join(root, 'home');
  mkdirSync(home, { recursive: true });
  return { root, home, bare: makeBare(root, git) };
}

/** A clone of the bare repository at `at`, its origin `origin`. */
function cloneTo(bare: string, at: string, origin = REMOTE): string {
  mkdirSync(join(at, '..'), { recursive: true });
  git(join(at, '..'), ['clone', '--quiet', bare, at]);
  git(at, ['remote', 'set-url', 'origin', origin]);
  return at;
}

/** Every entry under a folder, `.git` included: kind, mode, mtime, bytes' sha256, a link's target. */
function snapshot(dir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const entry = (p: string, r: string): void => {
    const st = lstatSync(p);
    const base = `${(st.mode & 0o7777).toString(8)}:${String(st.mtimeMs)}`;
    if (st.isSymbolicLink()) out[r] = `link:${base}:${readlinkSync(p)}`;
    else if (st.isDirectory()) {
      out[r] = `dir:${base}`;
      for (const name of readdirSync(p).sort()) entry(join(p, name), `${r}/${name}`);
    } else if (st.isFile()) {
      let sum = 'unreadable';
      try {
        sum = createHash('sha256').update(readFileSync(p)).digest('hex');
      } catch {
        // mode 000
      }
      out[r] = `file:${base}:${sum}`;
    } else out[r] = `other:${base}`;
  };
  entry(dir, '.');
  return out;
}

const until = (test: () => boolean, ms = 20_000): Promise<void> => waitUntil(test, ms);

/** Every folder git ran in since `from`, by its real path. */
function gitFoldersSince(from: number): string[] {
  return [...new Set(hoisted.gitIn.slice(from).map((g) => realpathSync(g.cwd)))].sort();
}

/** The session core, its `listProjects()` answering planted projects and counting its asks. */
class Core extends FakeCore {
  projects: Project[] = [];
  listed = 0;
  override listProjects(): Project[] {
    this.listed += 1;
    return [...this.projects];
  }
}

const local = (path: string, machineId?: string): Project => ({ id: `p-${path}`, path, name: 'p', ...(machineId === undefined ? {} : { machineId }) }) as Project;

/** A clone engine that never finishes: a clone in flight, and the ids it was asked to cancel. */
class HeldCloner {
  readonly starts: CloneStartInput[] = [];
  readonly cancelled: string[] = [];
  async start(input: CloneStartInput): Promise<string> {
    this.starts.push(input);
    return input.cloneId;
  }
  cancel(cloneId: string): void {
    this.cancelled.push(cloneId);
  }
  async dispose(): Promise<void> {}
  async preflight(input: { raw: string }): Promise<{ url: string; host: string }> {
    return { url: input.raw, host: 'example.invalid' };
  }
}

interface Rec {
  setup: unknown;
  clone: string;
  choice: SharedCopyChoice | null;
  hold: boolean;
}

interface Drive {
  cloner: FakeCloner | HeldCloner;
  core: Core;
  record: Rec;
  recordWrites: number;
  cloneReady: number;
}

function depsFor(w: { root: string; home: string }, name: string, d: Drive, others: Record<string, { clone: string; choice: SharedCopyChoice | null }> = {}): Partial<SetupDeps> {
  return {
    now: () => Date.now(),
    home: () => w.home,
    join: (id) => {
      if (id === JOIN_ID) return { id, from: 'mac', name, joinedAt: 1_800_000_000_000, clone: d.record.clone, setup: d.record.setup, choice: d.record.choice, hold: d.record.hold };
      const o = others[id];
      return o === undefined ? null : { id, from: 'mac', name: 'q', joinedAt: 1, clone: o.clone, setup: null, choice: o.choice, hold: false };
    },
    joinIds: () => [JOIN_ID, ...Object.keys(others)],
    // Through the store's own reader, as `./sessions.ts`'s writer holds the block.
    saveJoin: (_id, change) => {
      const choice = change.choice === undefined ? d.record.choice : change.choice;
      const hold = change.hold === undefined ? d.record.hold : change.hold;
      const block = storeMod.sharedOrchestratorOf({
        clone: change.clone ?? d.record.clone,
        give: 'read',
        setup: change.setup,
        keysGen: 0,
        ...(choice === null ? {} : { choice }),
        ...(hold ? { hold: true } : {})
      });
      if (block === null) return false;
      d.record = { setup: block.setup, clone: block.clone, choice: block.choice ?? null, hold: block.hold === true };
      return true;
    },
    tree: () => treeOf(name),
    keyNames: async () => null,
    claudeVersion: async () => ({ installed: true, version: '2.1.226 (Claude Code)' }),
    launchArgs: () => [],
    claudeRowArgs: () => [],
    capture: () => false,
    cloner: () => d.cloner,
    core: () => d.core,
    records: {
      read: () => ({ rows: {}, sealKnown: true }),
      write: () => {
        d.recordWrites += 1;
        return true;
      }
    },
    acceptedPath: (id) => join(w.root, 'accepted', `${id}.json`),
    report: () => undefined,
    cloneReady: () => {
      d.cloneReady += 1;
    },
    onPulled: () => () => undefined,
    onLeft: () => () => undefined,
    onSettings: () => () => undefined
  };
}

function codeRow(): SharedSetupRow | undefined {
  return setup.setupFor(JOIN_ID)?.rows.find((r) => r.id === 'code');
}

/** Begin (or, over a saved record, relaunch) the setup and wait for its Code row to settle. */
async function drive(
  w: { root: string; home: string; bare: string },
  opts: {
    name?: string;
    core?: Core;
    record?: Rec;
    cloner?: FakeCloner | HeldCloner;
    others?: Record<string, { clone: string; choice: SharedCopyChoice | null }>;
    deps?: Partial<SetupDeps>;
  } = {}
): Promise<Drive> {
  const name = opts.name ?? 'p1';
  const d: Drive = {
    cloner: opts.cloner ?? new FakeCloner(w.bare, git),
    core: opts.core ?? new Core(),
    record: opts.record ?? { setup: null, clone: storeMod.cloneFolderFor(name, w.home) ?? join(w.home, 'unnamed'), choice: null, hold: false },
    recordWrites: 0,
    cloneReady: 0
  };
  copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => d.core.listProjects() });
  setup.configureSetup({ ...depsFor(w, name, d, opts.others), ...opts.deps });
  setup.beginSetup(JOIN_ID);
  if (d.cloner instanceof HeldCloner) {
    await until(() => codeRow()?.state === 'running' || codeRow()?.state === 'done' || codeRow()?.state === 'failed');
  } else {
    await until(() => (codeRow()?.state === 'done' && setup.setupFor(JOIN_ID)?.ready === true) || codeRow()?.state === 'failed');
  }
  return d;
}

async function start(): Promise<unknown> {
  const review = setup.review(JOIN_ID);
  return setup.startOrchestrator({ joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: [], lineRead: null });
}

/** A test's own reading of the asks the setup hands `readCandidate`: the origin read and `copyStateOf`. */
function testAsk(): import('../copies').CopyAsk {
  const origin = async (folder: string): Promise<string | null> => {
    try {
      return git(folder, ['config', '--get', 'remote.origin.url']);
    } catch {
      return null;
    }
  };
  return {
    isCloneOf: async (folder, remote) => (await origin(folder)) === remote,
    originName: async (folder) => (await origin(folder))?.split('/').pop()?.replace(/\.git$/, '') ?? null,
    copyState: (place) => filesGit.copyStateOf(place)
  };
}


function calleeOf(c: ts.CallExpression): string | null {
  if (ts.isIdentifier(c.expression)) return c.expression.text;
  if (ts.isPropertyAccessExpression(c.expression)) return c.expression.name.text;
  return null;
}

const SRC = join(__dirname, '..', '..', '..');
const read = (rel: string): string => readFileSync(join(SRC, rel), 'utf8');

// ---------------------------------------------------------------------------
// CC1, CC2: the candidates, one order, and nothing else
// ---------------------------------------------------------------------------

describe('CC1: the candidates, one order', () => {
  it('CC1 bare, recorded, open in the list order (at most 32 asked), then picked; one per real path; another join’s folders dropped', () => {
    const root = join(SCRATCH, 'cc1');
    const mk = (rel: string): string => {
      const p = join(root, rel);
      mkdirSync(p, { recursive: true });
      return p;
    };
    const bare = mk('home/p1');
    const rec = mk('home/p1-2');
    const open = Array.from({ length: 40 }, (_, i) => mk(`open/o${String(i)}`));
    const link = join(root, 'open', 'link-o0');
    symlinkSync(open[0] as string, link);
    const picked = mk('picked/p1');
    const other = mk('home/other-join');
    // The list: o0, a link to o0, bare again, o1 to o28, the other join's folder: 32 asked; o29 on past the cap.
    const list = [open[0] as string, link, bare, ...open.slice(1, 29), other, ...open.slice(29)];
    const got = copies.candidateFolders({ bare, recorded: rec, open: list, picked, exclude: [other, open[5] as string] });
    const want = [bare, rec, open[0], ...open.slice(1, 29).filter((p) => p !== open[5]), picked];
    expect(got).toEqual(want);
    expect(got).not.toContain(link);
    expect(got).not.toContain(open[29]);
  });

  it('CC1 one reading offers at most 8 copies, the picked folder kept and the eighth dropped for it, and nothing past 20 s is read', async () => {
    const root = join(SCRATCH, 'cc1b');
    const folders = Array.from({ length: 10 }, (_, i) => {
      const p = join(root, `c${String(i)}`);
      mkdirSync(join(p, '.git'), { recursive: true });
      return p;
    });
    const picked = join(root, 'picked');
    mkdirSync(join(picked, '.git'), { recursive: true });
    const asked: string[] = [];
    const yes: import('../copies').CopyAsk = {
      isCloneOf: async (f) => {
        asked.push(f);
        return true;
      },
      originName: async () => 'p1',
      copyState: async () => ({ toplevel: true, listed: true, branch: 'main', changes: 0 })
    };
    copies.configureCopies({ home: () => join(root, 'home') });
    const one = await copies.readCopies([...folders, picked], picked, { shareId: SHARE, remote: REMOTE, repoName: null }, yes);
    expect(one.copies.map((c) => c.folder)).toEqual([...folders.slice(0, 7), picked]);
    // The clock: 25 s pass with the first read, so the rest are not read; the picked folder still is.
    let t = 0;
    copies.configureCopies({ home: () => join(root, 'home'), now: () => t });
    asked.length = 0;
    const timed = await copies.readCopies([...folders, picked], picked, { shareId: SHARE, remote: REMOTE, repoName: null }, {
      ...yes,
      isCloneOf: async (f) => {
        asked.push(f);
        t += 25_000;
        return true;
      }
    });
    expect(asked).toEqual([folders[0], picked]);
    expect(timed.copies.map((c) => c.folder)).toEqual([folders[0], picked]);
  });
});

describe('CC2: nothing outside the list is ever asked about', () => {
  it('CC2 a home holding twenty clones of the remote (Phase 383.1): the default asks git nowhere and lists no project, cloning ~/p1; the press asks ~/code/p1 alone and offers it', async () => {
    const w = world();
    for (let i = 0; i < 20; i += 1) cloneTo(w.bare, join(w.home, `x${String(i)}`));
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const from = hoisted.gitIn.length;
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(gitFoldersSince(from)).toEqual([]);
    expect(core.listed).toBe(0);
    const pressFrom = hoisted.gitIn.length;
    const answer = await setup.copiesFor(JOIN_ID);
    expect(answer?.copies.map((c) => c.folder)).toEqual(['~/code/p1']);
    expect(gitFoldersSince(pressFrom)).toEqual([realpathSync(code)]);
    expect(core.listed).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// CC3: local only
// ---------------------------------------------------------------------------

describe('CC3: a project on another machine or a joined one is never asked or offered', () => {
  it('CC3 copies of the remote open as another machine’s project and as a joined one: neither asked, a fresh copy cloned', async () => {
    const w = world();
    const far = cloneTo(w.bare, join(w.home, 'far', 'p1'));
    const joined = cloneTo(w.bare, join(w.home, 'joined', 'p1'));
    const core = new Core();
    core.projects = [local(far, 'mac-pro-row'), local(joined, `share:${OTHER_JOIN}`)];
    const from = hoisted.gitIn.length;
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    const asked = gitFoldersSince(from);
    expect(asked).not.toContain(realpathSync(far));
    expect(asked).not.toContain(realpathSync(joined));
    expect(copies.localProjectFolders([local('/a'), local('/b', 'local'), local('/c', 'far'), local('/d', 'share:x')])).toEqual(['/a', '/b']);
  });

  it('CC3 isLocalProject is declared once under src/main, in copies.ts, and Start reads it', () => {
    const decls: string[] = [];
    const walk = (dir: string): void => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (name === '__tests__' || name === 'node_modules') continue;
        if (statSync(p).isDirectory()) walk(p);
        else if (p.endsWith('.ts')) {
          const sf = parse(name, readFileSync(p, 'utf8'));
          for (const f of all(sf, ts.isFunctionDeclaration)) if (f.name?.text === 'isLocalProject') decls.push(p.slice(SRC.length + 1));
        }
      }
    };
    walk(join(SRC, 'main'));
    expect(decls).toEqual(['main/sharing/copies.ts']);
    const sf = parse('setup.ts', read('main/sharing/setup.ts'));
    const startOnce = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'startOnce');
    expect(startOnce === undefined ? [] : all(startOnce, ts.isCallExpression).map(calleeOf)).toContain('isLocalProject');
    expect(read('main/sharing/setup.ts')).not.toContain("p.machineId === 'local'");
  });
});

// ---------------------------------------------------------------------------
// CC4 to CC6: D3, step by step
// ---------------------------------------------------------------------------

describe('CC4 to CC6: what a candidate must be, read in order', () => {
  it('CC4 the place: another volume, the home, a .git or .tortie-shared segment, Tortie’s own data, a link at its name, a file', async () => {
    const w = world();
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData });
    const want = { shareId: SHARE, remote: REMOTE, repoName: null };
    const real = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const link = join(w.home, 'linked');
    symlinkSync(real, link);
    const file = join(w.home, 'a-file');
    writeFileSync(file, 'x\n');
    const inData = cloneTo(w.bare, join(hoisted.userData, 'p1'));
    const before = snapshot(real);
    const cases: Array<[string, string]> = [
      ['/Volumes/example-drive/p1', 'cannot'],
      [w.home, 'cannot'],
      [join(real, '.git', 'objects'), 'cannot'],
      [join(real, '.Tortie-Shared'), 'cannot'],
      [inData, 'cannot'],
      [link, 'cannot'],
      [file, 'cannot'],
      ['relative/p1', 'cannot']
    ];
    for (const [folder, verdict] of cases) {
      expect((await copies.readCandidate(folder, want, testAsk())).verdict, folder).toBe(verdict);
    }
    // A real copy spelled under /Volumes (the boot volume's own alias there, when this Mac has one): refused by its
    // spelling, though its real path is not on another volume.
    const alias = readdirSync('/Volumes')
      .map((n) => join('/Volumes', n))
      .find((p) => {
        try {
          return lstatSync(p).isSymbolicLink() && realpathSync(p) === '/';
        } catch {
          return false;
        }
      });
    if (alias !== undefined) {
      expect((await copies.readCandidate(`${alias}${real}`, want, testAsk())).verdict).toBe('cannot');
      expect((await copies.readCandidate(real, want, testAsk())).verdict).toBe('copy');
    }
    // The parent's own candidates (~/<name>, the recorded folder) read a link at their name as the parent does.
    expect((await copies.readCandidate(link, want, testAsk(), true)).verdict).toBe('copy');
    expect((await copies.readCandidate(link, want, testAsk(), true)).viaLink).toBe(true);
    expect(snapshot(real)).toEqual(before);
  });

  it('CC5 the repository: no .git, a .git link, a planted .git file, core.worktree elsewhere, another remote; a worktree and a clone are copies', async () => {
    const w = world();
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData });
    const want = { shareId: SHARE, remote: REMOTE, repoName: null };
    const clone = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const plain = join(w.home, 'plain');
    mkdirSync(plain);
    const gitLink = join(w.home, 'gitlink');
    mkdirSync(gitLink);
    symlinkSync(join(clone, '.git'), join(gitLink, '.git'));
    const planted = join(w.home, 'planted');
    mkdirSync(planted);
    writeFileSync(join(planted, '.git'), `gitdir: ${join(clone, '.git')}\n`);
    const moved = cloneTo(w.bare, join(w.home, 'moved'));
    const away = join(w.root, 'away');
    mkdirSync(away);
    git(moved, ['config', 'core.worktree', away]);
    const fork = cloneTo(w.bare, join(w.home, 'fork'), ELSEWHERE);
    git(clone, ['branch', 'feature']);
    const tree = join(w.home, 'wt', 'p1');
    mkdirSync(join(w.home, 'wt'));
    git(clone, ['worktree', 'add', '--quiet', tree, 'feature']);
    const cases: Array<[string, string]> = [
      [plain, 'notCopy'],
      [gitLink, 'notCopy'],
      [planted, 'notCopy'],
      [moved, 'notCopy'],
      [fork, 'notCopy'],
      [clone, 'copy'],
      [tree, 'copy']
    ];
    for (const [folder, verdict] of cases) {
      expect((await copies.readCandidate(folder, want, testAsk())).verdict, folder).toBe(verdict);
    }
    const reading = await copies.readCandidate(tree, want, testAsk());
    expect(reading).toMatchObject({ verdict: 'copy', branch: 'feature', changes: 0 });
    expect(reading.identity).toEqual({ dev: statSync(tree).dev, ino: statSync(tree).ino });
    // Each of git's two words is asked on its own: a reading that answers one and not the other is no copy.
    for (const state of [
      { toplevel: false, listed: true },
      { toplevel: true, listed: false }
    ]) {
      const ask = { ...testAsk(), copyState: async () => ({ ...state, branch: 'main', changes: 0 }) };
      expect((await copies.readCandidate(clone, want, ask)).verdict, JSON.stringify(state)).toBe('notCopy');
    }
  });

  it('CC6 the shared folder: absent and this share’s are copies; another share’s is otherShare; a link, a file or no marker cannot; before Join any marker is another share’s and the name is asked', async () => {
    const w = world();
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData });
    const after = { shareId: SHARE, remote: REMOTE, repoName: null };
    const before = { shareId: null, remote: null, repoName: 'p1' };
    const mk = (at: string): string => cloneTo(w.bare, join(w.home, at));
    const mine = mk('mine');
    expect(folderMod.ensureSharedFolder(mine, SHARE).ok).toBe(true);
    const theirs = mk('theirs');
    expect(folderMod.ensureSharedFolder(theirs, SHARE_A).ok).toBe(true);
    const asLink = mk('aslink');
    symlinkSync(join(w.root), join(asLink, '.tortie-shared'));
    const asFile = mk('asfile');
    writeFileSync(join(asFile, '.tortie-shared'), 'x\n');
    const noMarker = mk('nomarker');
    mkdirSync(join(noMarker, '.tortie-shared'));
    const fresh = mk('fresh');
    for (const [folder, verdict] of [
      [mine, 'copy'],
      [theirs, 'otherShare'],
      [asLink, 'cannot'],
      [asFile, 'cannot'],
      [noMarker, 'cannot'],
      [fresh, 'copy']
    ] as const) {
      expect((await copies.readCandidate(folder, after, testAsk())).verdict, folder).toBe(verdict);
    }
    expect((await copies.readCandidate(mine, before, testAsk())).verdict).toBe('otherShare');
    expect((await copies.readCandidate(fresh, before, testAsk())).verdict).toBe('copy');
    expect((await copies.readCandidate(fresh, { ...before, repoName: 'q' }, testAsk())).verdict).toBe('notCopy');
    // A no moves no file; a refused shape is never written, nor what its link names.
    expect(readdirSync(w.root).filter((n) => n === '.tortie')).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// CC7, CC8: the question's four words, and the sentences
// ---------------------------------------------------------------------------

describe('CC7: sharedFolderShape and sharedFolderAdmits agree on every shape, writing nothing', () => {
  it('CC7 every shape, with this share and with none', () => {
    const root = join(SCRATCH, 'cc7');
    mkdirSync(root);
    const mk = (name: string, plant: (p: string) => void): string => {
      const p = join(root, name);
      mkdirSync(p);
      plant(join(p, '.tortie-shared'));
      return p;
    };
    const marker = (text: string) => (s: string): void => {
      mkdirSync(s);
      writeFileSync(join(s, '.tortie'), text);
    };
    const shapes: Array<[string, string, string, string]> = [
      // name, plant, shape with SHARE, shape with null
      [mk('absent', () => undefined), 'absent', 'absent', ''],
      [mk('this', marker(`${SHARE}\n`)), 'this', 'other', ''],
      [mk('other', marker(`${SHARE_A}\n`)), 'other', 'other', ''],
      [mk('link', (s) => symlinkSync(root, s)), 'refused', 'refused', ''],
      [mk('file', (s) => writeFileSync(s, 'x')), 'refused', 'refused', ''],
      [mk('fifo', (s) => execFileSync('mkfifo', [s])), 'refused', 'refused', ''],
      [mk('nomarker', (s) => mkdirSync(s)), 'refused', 'refused', ''],
      [mk('badmarker', marker('not-a-share\n')), 'refused', 'refused', '']
    ];
    const unreadable = mk('unreadable', marker(`${SHARE}\n`));
    chmodSync(join(unreadable, '.tortie-shared', '.tortie'), 0o000);
    locked.push(join(unreadable, '.tortie-shared', '.tortie'));
    shapes.push([unreadable, 'refused', 'refused', '']);
    const before = snapshot(root);
    for (const [p, withShare, withNull] of shapes) {
      expect(folderMod.sharedFolderShape(p, SHARE), p).toBe(withShare);
      expect(folderMod.sharedFolderShape(p, null), p).toBe(withNull);
      expect(folderMod.sharedFolderAdmits(p, SHARE), p).toBe(withShare === 'absent' || withShare === 'this');
      expect(folderMod.sharedFolderAdmits(p, null), p).toBe(withNull === 'absent');
    }
    expect(folderMod.sharedFolderShape('relative', SHARE)).toBe('refused');
    expect(folderMod.sharedFolderShape(join(root, 'absent'), 'not-hex')).toBe('refused');
    expect(snapshot(root)).toEqual(before);
  });
});

describe('CC8: the four sentences', () => {
  it('CC8 each sentence is the constant, and each verdict is said with its own', () => {
    expect(copies.COPY_NOT_THIS).toBe('That folder holds no copy of this project’s code.');
    expect(copies.COPY_OTHER_SHARE).toBe('That folder is held by another shared project.');
    expect(copies.COPY_CANNOT_USE).toBe('Tortie cannot use that folder.');
    expect(copies.COPY_CHANGED).toBe('That folder changed since you chose it. Choose again.');
    expect(copies.copySentenceOf('copy')).toBeNull();
    expect(copies.copySentenceOf('notCopy')).toBe(copies.COPY_NOT_THIS);
    expect(copies.copySentenceOf('otherShare')).toBe(copies.COPY_OTHER_SHARE);
    expect(copies.copySentenceOf('cannot')).toBe(copies.COPY_CANNOT_USE);
    expect(copies.copyLineOf('main', 0)).toBe('main · no changes');
    expect(copies.copyLineOf('feature', 1)).toBe('feature · 1 uncommitted change');
    expect(copies.copyLineOf('feature', 2)).toBe('feature · 2 uncommitted changes');
    expect(copies.copyLineOf('main', null)).toBe('main');
    expect(copies.copyLineOf(null, null)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// CC9 to CC12: git in a candidate runs nothing the repository names
// ---------------------------------------------------------------------------

/** §0.1 item 6's hostile repository: every program git can be told to run writes a canary. */
function hostile(root: string): { repo: string; canaries: string; index: string } {
  const repo = join(root, 'hostile');
  const canaries = join(root, 'canaries');
  mkdirSync(repo, { recursive: true });
  mkdirSync(canaries, { recursive: true });
  git(repo, ['init', '--quiet', '-b', 'main']);
  for (let i = 0; i < 50; i += 1) writeFileSync(join(repo, `f${String(i)}.txt`), `${String(i)}\n`);
  git(repo, ['add', '-A']);
  commit(repo, 'one');
  const script = (name: string): string => {
    const p = join(root, `${name}.sh`);
    writeFileSync(p, `#!/bin/sh\ntouch '${join(canaries, name)}'\ncat\n`, { mode: 0o755 });
    return p;
  };
  const hooks = join(root, 'hooks');
  mkdirSync(hooks);
  for (const hook of ['pre-commit', 'post-checkout', 'post-index-change', 'reference-transaction', 'fsmonitor-watchman']) {
    writeFileSync(join(hooks, hook), `#!/bin/sh\ntouch '${join(canaries, `hook-${hook}`)}'\n`, { mode: 0o755 });
  }
  git(repo, ['config', 'core.fsmonitor', script('fsmonitor')]);
  git(repo, ['config', 'core.hooksPath', hooks]);
  git(repo, ['config', 'filter.evil.clean', script('clean')]);
  git(repo, ['config', 'filter.evil.smudge', script('smudge')]);
  git(repo, ['config', 'filter.evil.process', script('process')]);
  git(repo, ['config', 'filter.evil.required', 'true']);
  git(repo, ['config', 'filter..clean', script('emptyname')]);
  git(repo, ['config', 'core.alternateRefsCommand', script('alternate')]);
  git(repo, ['config', 'core.untrackedCache', 'true']);
  writeFileSync(join(repo, '.gitattributes'), '* filter=evil\n');
  writeFileSync(join(repo, 'f0.txt'), 'changed\n');
  for (let i = 1; i < 50; i += 1) utimesSync(join(repo, `f${String(i)}.txt`), new Date(1_900_000_000_000), new Date(1_900_000_000_000));
  writeFileSync(join(repo, 'untracked.txt'), 'u\n');
  return { repo, canaries, index: join(repo, '.git', 'index') };
}

describe('CC9 to CC12: copyStateOf, through filesGit alone', () => {
  it('CC9 a hostile repository: no canary of seven, the index unmoved, its branch and its three changes read', async () => {
    const root = join(SCRATCH, 'cc9');
    const h = hostile(root);
    const indexBefore = { sum: createHash('sha256').update(readFileSync(h.index)).digest('hex'), mtime: statSync(h.index).mtimeMs };
    const place = disk.placeOf(h.repo);
    if (place === null) throw new Error('no place');
    const from = hoisted.gitIn.length;
    const state = await filesGit.copyStateOf(place);
    expect(state).toEqual({ toplevel: true, listed: true, branch: 'main', changes: 3 });
    expect(readdirSync(h.canaries)).toEqual([]);
    expect({ sum: createHash('sha256').update(readFileSync(h.index)).digest('hex'), mtime: statSync(h.index).mtimeMs }).toEqual(indexBefore);
    // Every call carried the frozen head and the emptied drivers, the empty-named one among them.
    for (const call of hoisted.gitIn.slice(from)) {
      expect(call.args.slice(0, filesGit.FILES_GIT_HEAD.length)).toEqual([...filesGit.FILES_GIT_HEAD]);
    }
    const verbs = hoisted.gitIn.slice(from).filter((c) => !c.args.includes('--list'));
    for (const call of verbs) {
      expect(call.args).toContain('filter.evil.process=');
      expect(call.args).toContain('filter..clean=');
    }
    expect(verbs.find((c) => c.args.includes('status'))?.args).toContain('--ignore-submodules=all');
  });

  it('CC10 a detached HEAD reads as its short id', async () => {
    const root = join(SCRATCH, 'cc10');
    const repo = cloneTo(makeBare(root, git), join(root, 'detached'));
    git(repo, ['checkout', '--quiet', '--detach']);
    const place = disk.placeOf(repo);
    if (place === null) throw new Error('no place');
    const state = await filesGit.copyStateOf(place);
    expect(state).toEqual({ toplevel: true, listed: true, branch: git(repo, ['rev-parse', '--short', 'HEAD']), changes: 0 });
  });

  it('CC11 a FIFO excludes file: the count is unknown within the bound, the branch still read', async () => {
    const root = join(SCRATCH, 'cc11');
    const repo = cloneTo(makeBare(root, git), join(root, 'fifo-p1'));
    const fifo = join(root, 'excludes.fifo');
    execFileSync('mkfifo', [fifo]);
    git(repo, ['config', 'core.excludesFile', fifo]);
    writeFileSync(join(repo, 'untracked.txt'), 'u\n');
    const place = disk.placeOf(repo);
    if (place === null) throw new Error('no place');
    const t0 = Date.now();
    const state = await filesGit.copyStateOf(place);
    expect(state).toMatchObject({ toplevel: true, listed: true, branch: 'main', changes: null });
    expect(Date.now() - t0).toBeLessThan(filesGit.SHARED_FILES_GIT_MS * 2);
  }, 40_000);

  it('CC12 read with the TypeScript parser: copies.ts runs no git, and every git call of copyStateOf is filesGit(', () => {
    const cf = parse('copies.ts', read('main/sharing/copies.ts'));
    const names = all(cf, ts.isCallExpression).map(calleeOf);
    for (const banned of ['runGit', 'filesGit', 'execFile', 'execFileSync', 'spawn', 'spawnSync', 'exec']) expect(names, banned).not.toContain(banned);
    const imports = all(cf, ts.isImportDeclaration).map((d) => (d.moduleSpecifier as ts.StringLiteral).text);
    expect(imports.filter((m) => m.startsWith('node:') && m !== 'node:crypto' && m !== 'node:os' && m !== 'node:path')).toEqual([]);
    expect(imports).not.toContain('electron');
    const readFn = all(cf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'readCandidate');
    const gitAsks = readFn === undefined ? [] : all(readFn, ts.isCallExpression).filter((c) => ts.isPropertyAccessExpression(c.expression) && c.expression.expression.getText(cf) === 'ask');
    expect(gitAsks.map(calleeOf).sort()).toEqual(['copyState', 'isCloneOf', 'originName']);
    const gf = parse('files-git.ts', read('main/sharing/files-git.ts'));
    const copyState = all(gf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'copyStateOf');
    const calls = copyState === undefined ? [] : all(copyState, ts.isCallExpression).map(calleeOf);
    expect(calls.filter((c) => c === 'filesGit')).toHaveLength(5);
    expect(calls).not.toContain('runGit');
  });
});

// ---------------------------------------------------------------------------
// CC13 to CC15: the default, and the copies before Join
// ---------------------------------------------------------------------------

describe('CC13, CC14: the default is ~/<name> or the recorded folder when a copy, else a fresh copy (Phase 383.1)', () => {
  it('CC13 P0b (Phase 383.1): no ~/p1 and ~/code/p1 open, a copy: a fresh clone ~/p1, ~/code/p1 byte for byte and never asked, no choice', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const before = snapshot(code);
    const core = new Core();
    core.projects = [local(code)];
    const from = hoisted.gitIn.length;
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(readdirSync(w.home).sort()).toEqual(['code', 'p1']);
    expect(snapshot(code)).toEqual(before);
    expect(gitFoldersSince(from)).not.toContain(realpathSync(code));
    expect(core.listed).toBe(0);
    expect(got.record).toMatchObject({ clone: join(w.home, 'p1'), hold: false, choice: null });
  });

  it('CC13 P0c (Phase 383.1): ~/p1 another remote’s clone and ~/code/p1 open: a fresh clone ~/p1-2, ~/code/p1 never asked', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'), ELSEWHERE);
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const from = hoisted.gitIn.length;
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    expect(gitFoldersSince(from)).not.toContain(realpathSync(code));
    expect(core.listed).toBe(0);
  });

  it('CC13 P0a: ~/p1 and ~/code/p1 both copies, ~/other another remote’s, all open: ~/p1 adopted (it is first), git in ~/p1 alone', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const other = cloneTo(w.bare, join(w.home, 'other'), ELSEWHERE);
    const core = new Core();
    core.projects = [local(p1), local(code), local(other)];
    const from = hoisted.gitIn.length;
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts).toEqual([]);
    expect(got.core.added).toEqual([p1]);
    expect(gitFoldersSince(from)).toEqual([realpathSync(p1)]);
  });

  it('CC13 P0d: ~/p1 a worktree of a clone of the remote: adopted on its own branch', async () => {
    const w = world();
    const main = cloneTo(w.bare, join(w.root, 'main-p1'));
    git(main, ['branch', 'feature']);
    git(main, ['worktree', 'add', '--quiet', join(w.home, 'p1'), 'feature']);
    const got = await drive(w);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1', sub: 'feature · no changes' });
    expect(got.cloner.starts).toEqual([]);
  });

  it('CC14 nothing a copy: a fresh copy, cloned into ~/p1 as at the parent, not held', async () => {
    const w = world();
    const got = await drive(w);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(got.record.hold).toBe(false);
    expect(got.cloneReady).toBeGreaterThan(0);
  });
});

describe('CC15: before Join, the copies Tortie can name by their repository’s name', () => {
  it('CC15 ~/code/p1 named, not ~/other, not a project on another machine; with none, Into’s own folder alone', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const other = cloneTo(w.bare, join(w.home, 'other'), ELSEWHERE);
    const far = cloneTo(w.bare, join(w.home, 'far', 'p1'));
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [local(code), local(other), local(far, 'mac-row')] });
    setup.configureSetup({ home: () => w.home, joinIds: () => [], join: () => null });
    const answer = await setup.copiesBeforeJoin('p1', w.home, HANDLE);
    expect(answer).toMatchObject({ fresh: '~/p1', chosen: null, sentence: null, sure: false });
    expect(answer?.copies.map((c) => [c.folder, c.branch, c.changes])).toEqual([['~/code/p1', 'main', 0]]);
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [] });
    const none = await setup.copiesBeforeJoin('p1', w.home, HANDLE);
    expect(none?.copies).toEqual([]);
    expect(none?.fresh).toBe(setup.intoOf('p1', w.home)?.folder);
    expect(setup.intoOf('p1', w.home)).toEqual({ folder: '~/p1', existing: null });
  });

  it('CC15 a press before Join is held beside the link and taken once, by the join’s first hold', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [local(code)] });
    setup.configureSetup({ home: () => w.home, joinIds: () => [], join: () => null });
    const answer = await setup.copiesBeforeJoin('p1', w.home, HANDLE);
    const id = answer?.copies[0]?.id ?? '';
    const chosen = await setup.chooseCopyBeforeJoin(HANDLE, 'p1', w.home, { copy: id });
    expect(chosen?.chosen).toBe(id);
    expect(copies.takeChoiceFor('d'.repeat(32))).toBeNull();
    expect(copies.takeChoiceFor(HANDLE)).toEqual({ folder: code });
    expect(copies.takeChoiceFor(HANDLE)).toBeNull();
    // A stale id answers the copies again with no sentence, and holds nothing.
    const stale = await setup.chooseCopyBeforeJoin(HANDLE, 'p1', w.home, { copy: '0'.repeat(16) });
    expect(stale?.sentence).toBeNull();
    expect(copies.takeChoiceFor(HANDLE)).toBeNull();
  });
});

describe('CC15: the press before Join reaches the join’s record', () => {
  it('CC15 read with the TypeScript parser: the first hold’s block carries the choice taken for the claimed link, through the seam capabilities.ts composes', () => {
    const sf = parse('sessions.ts', read('main/sharing/sessions.ts'));
    const run = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'runAttempt');
    if (run === undefined) throw new Error('no runAttempt');
    const take = all(run, ts.isCallExpression).filter((c) => calleeOf(c) === 'takeCopyChoice');
    expect(take.map((c) => c.getText(sf))).toEqual(['deps.takeCopyChoice(a.handle)']);
    const block = all(run, ts.isVariableDeclaration).find((v) => v.name.getText(sf) === 'block');
    expect(block?.initializer?.getText(sf)).toContain('...(choice === null ? {} : { choice })');
    const cf = parse('capabilities.ts', read('main/capabilities.ts'));
    const seam = all(cf, ts.isPropertyAssignment).find((p) => p.name.getText(cf) === 'takeCopyChoice');
    expect(seam?.initializer.getText(cf)).toBe('(handle) => takeChoiceFor(handle)');
    // Before Join a press names the link the slot holds now, an Orchestrator link the judge passed, by its handle.
    const name = all(cf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'orchestratorArrivalName');
    const guard = name === undefined ? '' : (all(name, ts.isIfStatement)[0]?.expression.getText(cf) ?? '');
    for (const clause of ['arrival === null', 'arrival.handle !== handle', 'arrival.refusal !== null', "arrival.flavor !== 'orchestrator'"]) {
      expect(guard, clause).toContain(clause);
    }
  });
});

// ---------------------------------------------------------------------------
// CC16, CC17: the panel
// ---------------------------------------------------------------------------

describe('CC16, CC17: Use a folder I already have…', () => {
  it('CC16 each answer of the panel: three sentences, a cancel that changes nothing, and a copy chosen; one panel per press', async () => {
    const w = world();
    const theirs = cloneTo(w.bare, join(w.root, 'theirs', 'p1'));
    expect(folderMod.ensureSharedFolder(theirs, SHARE_A).ok).toBe(true);
    const linked = cloneTo(w.bare, join(w.root, 'linked', 'p1'));
    symlinkSync(w.root, join(linked, '.tortie-shared'));
    const target = cloneTo(w.bare, join(w.root, 'target', 'p1'));
    const linkToCopy = join(w.root, 'link-to-copy');
    symlinkSync(target, linkToCopy);
    const fork = cloneTo(w.bare, join(w.root, 'fork', 'p1'), ELSEWHERE);
    const work = cloneTo(w.bare, join(w.home, 'work', 'p1'));
    const workBefore = snapshot(work);
    await drive(w);
    const answers: Array<string | null> = [fork, theirs, linked, linkToCopy, null, work];
    let panels = 0;
    copies.configureCopies({
      home: () => w.home,
      userData: () => hoisted.userData,
      projects: () => [],
      pickFolder: async (name) => {
        panels += 1;
        expect(name).toBe('p1');
        return answers.shift() ?? null;
      }
    });
    const pick = (): Promise<SharedCopies | null> => setup.chooseCopy(JOIN_ID, { pick: true });
    expect((await pick())?.sentence).toBe(copies.COPY_NOT_THIS);
    expect((await pick())?.sentence).toBe(copies.COPY_OTHER_SHARE);
    expect((await pick())?.sentence).toBe(copies.COPY_CANNOT_USE);
    expect((await pick())?.sentence).toBe(copies.COPY_CANNOT_USE);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    const cancelled = await pick();
    expect(cancelled?.sentence).toBeNull();
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    const chosen = await pick();
    expect(chosen?.sentence).toBeNull();
    expect(chosen?.copies.find((c) => c.id === chosen.chosen)?.folder).toBe('~/work/p1');
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/work/p1' });
    expect(panels).toBe(6);
    expect(snapshot(work)).toEqual(workBefore);
  });

  it('CC17 the panel in capabilities.ts: folders only, a member call at the press, and nothing that makes or shows more', () => {
    const text = read('main/capabilities.ts');
    const sf = parse('capabilities.ts', text);
    const fn = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'pickCopyFolder');
    expect(fn).toBeDefined();
    const props = fn === undefined ? [] : all(fn, ts.isPropertyAssignment).filter((p) => p.name.getText(sf) === 'properties');
    expect(props.map((p) => p.initializer.getText(sf))).toEqual(["['openDirectory']"]);
    for (const banned of ['createDirectory', 'showHiddenFiles', 'treatPackageAsDirectory', 'multiSelections']) expect(text).not.toContain(banned);
    const panelCalls = all(sf, ts.isCallExpression).filter((c) => calleeOf(c) === 'showOpenDialog');
    expect(panelCalls.length).toBeGreaterThan(0);
    for (const c of panelCalls) expect(c.expression.getText(sf)).toBe('dialog.showOpenDialog');
    expect(panelCalls.every((c) => all(fn as ts.Node, ts.isCallExpression).includes(c))).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// CC18, CC19: the choice changes before Start, never after
// ---------------------------------------------------------------------------

describe('CC18, CC19: changing the choice before Start', () => {
  it('CC18 an adopted copy, then a fresh copy: the clone starts into ~/p1-2, the copy byte for byte, the choice kept', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const before = snapshot(p1);
    const got = await drive(w);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    const answer = await setup.chooseCopy(JOIN_ID, { fresh: true });
    expect(answer?.chosen).toBe('fresh');
    await until(() => codeRow()?.state === 'done' && codeRow()?.detail === '~/p1-2');
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    expect(snapshot(p1)).toEqual(before);
    expect(got.record).toMatchObject({ choice: { fresh: true }, hold: false });
  });

  it('CC18 a fresh clone in flight, then a copy: the clone is cancelled through the engine and the copy is used', async () => {
    const w = world();
    const cloner = new HeldCloner();
    const core = new Core();
    const got = await drive(w, { cloner, core });
    expect(codeRow()?.state).toBe('running');
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    core.projects = [local(code)];
    const answer = await setup.copiesFor(JOIN_ID);
    const id = answer?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '';
    await setup.chooseCopy(JOIN_ID, { copy: id });
    expect(cloner.cancelled).toEqual([cloner.starts[0]?.cloneId]);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1' });
    expect(got.record).toMatchObject({ choice: { folder: code }, hold: true });
  });

  it('CC19 after Start nothing chooses again: both channels answer null', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'));
    await drive(w);
    expect(await start()).toMatchObject({ ok: true });
    expect(await setup.copiesFor(JOIN_ID)).toBeNull();
    expect(await setup.chooseCopy(JOIN_ID, { fresh: true })).toBeNull();
    expect(setup.setupFor(JOIN_ID)?.copies).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// CC20, CC21: HELD until Start
// ---------------------------------------------------------------------------

describe('CC20, CC21: nothing is written into an adopted copy before Start', () => {
  it('CC20 the shipping coordinator writes nothing into a held copy, and writes its folder once the hold is cleared', async () => {
    const w = world();
    const copy = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const cacheDir = join(hoisted.userData, 'gmux', 'sharing', 'folders', JOIN_ID);
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(join(cacheDir, 'tree.json'), JSON.stringify({ v: 1, ...treeOf('p1') }));
    let block: import('../store').SharedOrchestratorRecord = { clone: copy, give: 'read', setup: null, keysGen: 0, hold: true };
    const keys = { signingKey: 'a', exchangeKey: 'b', clientKey: 'c', signPrivate: 'd', exchangePrivate: 'e', clientPrivate: 'f', cert: 'g' };
    const joinRecord = {
      id: JOIN_ID,
      host: 'owner.example-tailnet.ts.net',
      port: 8443,
      fp: 'x',
      dk: 'his-door-signing-key',
      dx: 'y',
      from: 'Owner Mac',
      name: 'p1',
      folder: 'p1 on Owner Mac',
      label: 'Second Mac',
      open: false,
      joinedAt: 1,
      device: keys
    } as import('../store').SharedJoinRecord;
    try {
      orch.startOrchestrators({
        manifest: () => ({ listSharedProjects: () => [] }) as never,
        host: () => null,
        userData: () => hoisted.userData,
        member: {
          joins: () => [{ join: joinRecord, orchestrator: block }],
          clientFor: () => null,
          followList: async () => undefined,
          onJoinsChanged: () => () => undefined,
          receiveRelease: async () => 'old',
          serveAsks: () => undefined
        } as never
      });
      orch.memberCloneReady(JOIN_ID);
      expect(existsSync(join(copy, '.tortie-shared'))).toBe(false);
      block = { clone: copy, give: 'read', setup: null, keysGen: 0 };
      orch.memberCloneReady(JOIN_ID);
      expect(readFileSync(join(copy, '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE}\n`);
    } finally {
      await orch.stopOrchestrators();
    }
  });

  it('CC21 through the setup (Phase 383.1: ~/p1 by the default, ~/code/p1 by its press): no .tortie-shared before Start, this share’s after it; a fresh clone handed to the coordinator at once, as today', async () => {
    const w0 = world();
    const p1 = cloneTo(w0.bare, join(w0.home, 'p1'));
    const byDefault = await drive(w0);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(byDefault.record.hold).toBe(true);
    expect(existsSync(join(p1, '.tortie-shared'))).toBe(false);
    expect(await start()).toMatchObject({ ok: true });
    expect(byDefault.record.hold).toBe(false);
    expect(readFileSync(join(p1, '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE}\n`);
    expect(byDefault.core.created.map((c) => c.projectPath)).toEqual([p1]);
    setup.resetSetupForTests();
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const got = await drive(w, { core });
    const offered = await setup.copiesFor(JOIN_ID);
    await setup.chooseCopy(JOIN_ID, { copy: offered?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '' });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1' });
    expect(got.record.hold).toBe(true);
    expect(existsSync(join(code, '.tortie-shared'))).toBe(false);
    expect(await start()).toMatchObject({ ok: true });
    expect(got.record.hold).toBe(false);
    expect(readFileSync(join(code, '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE}\n`);
    expect(got.core.created.map((c) => c.projectPath)).toEqual([code]);
    setup.resetSetupForTests();
    const w2 = world();
    const fresh = await drive(w2);
    expect(fresh.cloneReady).toBeGreaterThan(0);
    expect(fresh.record.hold).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// CC22: the harness guard
// ---------------------------------------------------------------------------

describe('CC22: a harness launch never opens a real panel', () => {
  it('CC22 the guard is pickCopyFolder’s first statement, comparing the panel with the one install found', () => {
    const sf = parse('capabilities.ts', read('main/capabilities.ts'));
    const fn = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'pickCopyFolder');
    const first = fn?.body?.statements[0];
    expect(first !== undefined && ts.isIfStatement(first)).toBe(true);
    const test = first !== undefined && ts.isIfStatement(first) ? first.expression.getText(sf) : '';
    expect(test.replace(/\s+/g, ' ')).toBe('isHarnessLaunch(process.env) && (shippedShowOpenDialog === undefined || panelNow() === shippedShowOpenDialog)');
    const then = first !== undefined && ts.isIfStatement(first) ? first.thenStatement.getText(sf) : '';
    expect(then).toContain('return null;');
    const install = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'installMainCapabilities');
    expect(install?.body?.statements.slice(0, 3).map((s) => s.getText(sf))).toContain('shippedShowOpenDialog = panelNow();');
    expect(all(sf, ts.isBinaryExpression).filter((b) => b.left.getText(sf) === 'shippedShowOpenDialog' && b.operatorToken.kind === ts.SyntaxKind.EqualsToken)).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// CC23 to CC26: Start checks the chosen copy again
// ---------------------------------------------------------------------------

describe('CC23 to CC26: Start refuses a held copy that moved, with its sentence, nothing recorded or made', () => {
  const cases: Array<{ id: string; what: string; change: (p1: string, w: { root: string; bare: string }) => void; sentence: string }> = [
    { id: 'CC23', what: 'deleted', change: (p1) => rmSync(p1, { recursive: true, force: true }), sentence: 'COPY_CHANGED' },
    {
      id: 'CC23',
      what: 'made a link to itself moved away',
      change: (p1, w) => {
        renameSync(p1, join(w.root, 'moved-p1'));
        symlinkSync(join(w.root, 'moved-p1'), p1);
      },
      sentence: 'COPY_CHANGED'
    },
    {
      id: 'CC24',
      what: 'replaced by another clone',
      change: (p1, w) => {
        rmSync(p1, { recursive: true, force: true });
        cloneTo(w.bare, p1);
      },
      sentence: 'COPY_CHANGED'
    },
    { id: 'CC25', what: 'given another share’s marker', change: (p1) => void folderMod.ensureSharedFolder(p1, SHARE_A), sentence: 'COPY_OTHER_SHARE' },
    { id: 'CC26', what: 'its origin changed', change: (p1) => void git(p1, ['remote', 'set-url', 'origin', ELSEWHERE]), sentence: 'COPY_NOT_THIS' }
  ];
  for (const c of cases) {
    it(`${c.id} ${c.what}: refused, no record, no session, the folder as it was left`, async () => {
      const w = world();
      const p1 = cloneTo(w.bare, join(w.home, 'p1'));
      const got = await drive(w);
      expect(got.record.hold).toBe(true);
      c.change(p1, w);
      const left = existsSync(p1) ? snapshot(p1) : null;
      const answer = await start();
      expect(answer).toEqual({ ok: false, sessionId: null, sentence: copies[c.sentence as 'COPY_CHANGED'] });
      expect(got.recordWrites).toBe(0);
      expect(got.core.created).toEqual([]);
      expect(existsSync(p1) ? snapshot(p1) : null).toEqual(left);
      expect(setup.setupFor(JOIN_ID)?.copies?.sentence).toBe(copies[c.sentence as 'COPY_CHANGED']);
    });
  }

  it('CC23 ~/p1 a link to a copy, adopted as the parent adopts it, then aimed at another copy: refused, nothing written in either', async () => {
    const w = world();
    const first = cloneTo(w.bare, join(w.root, 'first', 'p1'));
    const second = cloneTo(w.bare, join(w.root, 'second', 'p1'));
    const p1 = join(w.home, 'p1');
    symlinkSync(first, p1);
    const got = await drive(w);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.record.hold).toBe(true);
    rmSync(p1);
    symlinkSync(second, p1);
    const before = [snapshot(first), snapshot(second)];
    expect(await start()).toEqual({ ok: false, sessionId: null, sentence: copies.COPY_CHANGED });
    expect(got.core.created).toEqual([]);
    expect([snapshot(first), snapshot(second)]).toEqual(before);
  });

  it('CC23 the control: nothing moved, Start makes one session in the copy', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const got = await drive(w);
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(got.core.created.map((c) => c.projectPath)).toEqual([p1]);
  });

  it('CC23 read with the TypeScript parser: nothing is awaited between the re-check and the record', () => {
    const sf = parse('setup.ts', read('main/sharing/setup.ts'));
    const startOnce = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'startOnce');
    if (startOnce === undefined) throw new Error('no startOnce');
    const recheck = all(startOnce, ts.isCallExpression).find((c) => calleeOf(c) === 'heldCopyMoved');
    const record = all(startOnce, ts.isCallExpression).find((c) => calleeOf(c) === 'recordRules');
    const cloneReady = all(startOnce, ts.isCallExpression).find((c) => calleeOf(c) === 'cloneReady');
    const writeRules = all(startOnce, ts.isCallExpression).find((c) => calleeOf(c) === 'writeRules');
    expect(recheck !== undefined && record !== undefined && writeRules !== undefined && cloneReady !== undefined).toBe(true);
    const between = all(startOnce, ts.isAwaitExpression).filter((a) => a.getStart(sf) > (recheck?.getEnd() ?? 0) && a.getStart(sf) < (cloneReady?.getStart(sf) ?? 0));
    expect(between).toEqual([]);
    expect((recheck?.getStart(sf) ?? 0) < (record?.getStart(sf) ?? 0) && (record?.getStart(sf) ?? 0) < (writeRules?.getStart(sf) ?? 0) && (writeRules?.getStart(sf) ?? 0) < (cloneReady?.getStart(sf) ?? 0)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// CC27: only `.tortie-shared/` is written in a copy
// ---------------------------------------------------------------------------

describe('CC27: no verb that moves a copy is composed', () => {
  it('CC27 no pull, fetch, checkout, switch, stash, reset, merge, add, commit or clean in copies.ts, files-git.ts or setup.ts', () => {
    const verbs = new Set(['pull', 'fetch', 'checkout', 'switch', 'stash', 'reset', 'merge', 'add', 'commit', 'clean']);
    for (const rel of ['main/sharing/copies.ts', 'main/sharing/files-git.ts', 'main/sharing/setup.ts']) {
      const sf = parse(rel, read(rel));
      const found = all(sf, ts.isStringLiteralLike).filter((s) => verbs.has(s.text));
      expect(found.map((s) => s.text), rel).toEqual([]);
    }
  });
});

// ---------------------------------------------------------------------------
// CC28 to CC30: the record
// ---------------------------------------------------------------------------

describe('CC28 to CC30: the choice and the hold in the join record', () => {
  it('CC28 read whole, and the block dropped whole when either is malformed; a parent-shaped block reads as it did', () => {
    const base = { clone: '/Users/someone/p1', give: 'read', setup: null, keysGen: 0 };
    expect(storeMod.sharedOrchestratorOf(base)).toEqual(base);
    expect(Object.keys(storeMod.sharedOrchestratorOf(base) ?? {}).sort()).toEqual(['clone', 'give', 'keysGen', 'setup']);
    expect(storeMod.sharedOrchestratorOf({ ...base, choice: { folder: '/Users/someone/code/p1' }, hold: true })).toEqual({
      ...base,
      choice: { folder: '/Users/someone/code/p1' },
      hold: true
    });
    expect(storeMod.sharedOrchestratorOf({ ...base, choice: { fresh: true } })).toEqual({ ...base, choice: { fresh: true } });
    for (const bad of [
      { choice: { folder: 'relative/p1' } },
      { choice: { folder: '/a/../b' } },
      { choice: { fresh: false } },
      { choice: { fresh: true, folder: '/a' } },
      { choice: null },
      { choice: 'fresh' },
      { hold: false },
      { hold: 'true' }
    ]) {
      expect(storeMod.sharedOrchestratorOf({ ...base, ...bad }), JSON.stringify(bad)).toBeNull();
    }
  });

  it('CC29 a relaunch keeps a chosen copy: the record read back, the Code row on it, nothing cloned, held still', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'));
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const got = await drive(w, { core });
    expect(codeRow()?.detail).toBe('~/p1');
    const answer = await setup.copiesFor(JOIN_ID);
    await setup.chooseCopy(JOIN_ID, { copy: answer?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '' });
    expect(codeRow()?.detail).toBe('~/code/p1');
    const record = got.record;
    setup.resetSetupForTests();
    const again = await drive(w, { core, record });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1' });
    expect(again.cloner.starts).toEqual([]);
    expect(again.record).toMatchObject({ choice: { folder: code }, hold: true });
    expect(setup.setupFor(JOIN_ID)?.copies?.chosen).not.toBeNull();
  });

  it('CC30 a relaunch keeps a chosen fresh copy: the clone Tortie made, nothing cloned again', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'));
    const got = await drive(w);
    await setup.chooseCopy(JOIN_ID, { fresh: true });
    await until(() => codeRow()?.detail === '~/p1-2' && codeRow()?.state === 'done');
    const record = got.record;
    setup.resetSetupForTests();
    const again = await drive(w, { record });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(again.cloner.starts).toEqual([]);
    expect(setup.setupFor(JOIN_ID)?.copies?.chosen).toBe('fresh');
  });
});

// ---------------------------------------------------------------------------
// CC31: the log
// ---------------------------------------------------------------------------

describe('CC31: one line a reading, a count and no path', () => {
  it('CC31 a press reads once and says it once; no line names a folder', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    await drive(w, { core });
    const from = hoisted.lines.length;
    await setup.copiesFor(JOIN_ID);
    const said = hoisted.lines.slice(from).filter((l) => l.msg.startsWith('the setup read'));
    expect(said).toEqual([{ level: 'info', msg: 'the setup read 1 copies', rest: [] }]);
    expect(JSON.stringify(hoisted.lines)).not.toContain(w.home);
  });
});

// ---------------------------------------------------------------------------
// CC32: the two channels bound what the window hands
// ---------------------------------------------------------------------------

describe('CC32: sharing:copies and sharing:chooseCopy are handed only bounded values', () => {
  it('CC32 an honest read and press reach the port exactly; anything else reaches nothing', async () => {
    const calls: unknown[] = [];
    const port = {
      copies: async (input: unknown) => {
        calls.push(['copies', input]);
        return null;
      },
      chooseCopy: async (input: unknown) => {
        calls.push(['chooseCopy', input]);
        return null;
      }
    } as unknown as import('../ipc').SharingOrchestratorPort;
    ipcMod.registerSharingIpc({} as never, { owner: () => null, orchestrator: port });
    const call = async (channel: string, ...args: unknown[]): Promise<unknown> => hoisted.handlers.get(channel)?.({}, ...args);
    const honest: Array<[string, unknown, unknown]> = [
      ['sharing:copies', { handle: HANDLE }, ['copies', { handle: HANDLE }]],
      ['sharing:copies', { joinId: JOIN_ID }, ['copies', { joinId: JOIN_ID }]],
      ['sharing:copies', { joinId: `share:${JOIN_ID}` }, ['copies', { joinId: JOIN_ID }]],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { copy: 'b'.repeat(16) } }, ['chooseCopy', { joinId: JOIN_ID, choice: { copy: 'b'.repeat(16) } }]],
      ['sharing:chooseCopy', { handle: HANDLE, choice: { fresh: true } }, ['chooseCopy', { handle: HANDLE, choice: { fresh: true } }]],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { pick: true } }, ['chooseCopy', { joinId: JOIN_ID, choice: { pick: true } }]]
    ];
    for (const [channel, input, want] of honest) {
      calls.length = 0;
      await call(channel, input);
      expect(calls, JSON.stringify(input)).toEqual([want]);
    }
    const hostile: Array<[string, unknown]> = [
      ['sharing:copies', { handle: 'c'.repeat(31) }],
      ['sharing:copies', { handle: 'C'.repeat(32) }],
      ['sharing:copies', { handle: HANDLE, joinId: JOIN_ID }],
      ['sharing:copies', { joinId: 'not-a-join' }],
      ['sharing:copies', { handle: HANDLE, folder: '/Users/someone/p1' }],
      ['sharing:copies', HANDLE],
      ['sharing:copies', null],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { copy: 'b'.repeat(15) } }],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { fresh: 'true' } }],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { pick: 1 } }],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { folder: '/Users/someone/p1' } }],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { fresh: true, pick: true } }],
      ['sharing:chooseCopy', { joinId: JOIN_ID, choice: { fresh: true }, folder: '/x' }],
      ['sharing:chooseCopy', { joinId: JOIN_ID }],
      ['sharing:chooseCopy', { choice: { fresh: true } }]
    ];
    for (const [channel, input] of hostile) {
      calls.length = 0;
      expect(await call(channel, input), JSON.stringify(input)).toBeNull();
      expect(calls, JSON.stringify(input)).toEqual([]);
    }
    // A port with neither member answers null, as before.
    hoisted.handlers.clear();
    ipcMod.registerSharingIpc({} as never, { owner: () => null, orchestrator: {} as never });
    expect(await call('sharing:copies', { joinId: JOIN_ID })).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// CC33 to CC40: the fix round (build/p383/SPEC.md §As built, "The fix round")
// ---------------------------------------------------------------------------

/** The same world's deps again, with some replaced: what a row needs to plant a fault after the drive. */
function redeps(w: { root: string; home: string }, d: Drive, extra: Partial<SetupDeps>): void {
  setup.configureSetup({ ...depsFor(w, 'p1', d), ...extra });
}

describe('CC33, CC34: a Start that fails after the hold is cleared holds the copy again', () => {
  it('CC33 the rules not written: the hold kept in the record, and the next Start refuses ~/p1 replaced by another remote’s clone', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const got = await drive(w);
    expect(got.record.hold).toBe(true);
    let fail = true;
    redeps(w, got, {
      materialize: (dir, version, files, half, role) => {
        if (fail) {
          fail = false;
          return false;
        }
        return folderMod.materialize(dir, version, files, half, role);
      }
    });
    expect(await start()).toEqual({ ok: false, sessionId: null, sentence: setup.SETUP_START_RULES_NOT_WRITTEN });
    expect(got.record.hold).toBe(true);
    expect(got.core.created).toEqual([]);
    // Another remote's clone where the copy was, while Tortie still runs.
    rmSync(p1, { recursive: true, force: true });
    cloneTo(w.bare, p1, ELSEWHERE);
    const before = snapshot(p1);
    const second = (await start()) as { ok: boolean; sentence: string | null };
    expect(second.ok).toBe(false);
    expect([copies.COPY_CHANGED, copies.COPY_NOT_THIS]).toContain(second.sentence);
    expect(got.core.created).toEqual([]);
    expect(snapshot(p1)).toEqual(before);
    expect(existsSync(join(p1, '.tortie-shared'))).toBe(false);
  });

  it('CC34 the create refused: the hold kept, and the next Start over the same copy makes one session there', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    class Refusing extends Core {
      refuse = true;
      override async createSession(input: Parameters<Core['createSession']>[0]): ReturnType<Core['createSession']> {
        if (this.refuse) {
          this.refuse = false;
          throw new Error('no');
        }
        return super.createSession(input);
      }
    }
    const core = new Refusing();
    const got = await drive(w, { core });
    expect(got.record.hold).toBe(true);
    expect((await start()) as { ok: boolean }).toMatchObject({ ok: false });
    expect(got.record.hold).toBe(true);
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(got.record.hold).toBe(false);
    expect(got.core.created.map((c) => c.projectPath)).toEqual([p1]);
  });
});

describe('CC35: a copy swapped while Start’s re-check runs git is refused', () => {
  it('CC35 ~/p1 replaced by another clone of the remote after the re-check’s last git call: COPY_CHANGED, nothing written in either', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const other = cloneTo(w.bare, join(w.root, 'other', 'p1'));
    const got = await drive(w);
    expect(got.record.hold).toBe(true);
    let armed = true;
    redeps(w, got, {
      copyState: async (place) => {
        const state = await filesGit.copyStateOf(place);
        if (armed) {
          armed = false;
          renameSync(p1, join(w.root, 'moved-p1'));
          renameSync(other, p1);
        }
        return state;
      }
    });
    const before = snapshot(other);
    const was = snapshot(p1);
    expect(await start()).toEqual({ ok: false, sessionId: null, sentence: copies.COPY_CHANGED });
    expect(armed).toBe(false);
    expect(snapshot(join(w.root, 'moved-p1'))).toEqual(was);
    expect(got.recordWrites).toBe(0);
    expect(got.core.created).toEqual([]);
    expect(snapshot(p1)).toEqual(before);
    expect(existsSync(join(w.root, 'moved-p1', '.tortie-shared'))).toBe(false);
  });
});

describe('CC36: a hostile copy through the setup’s own reading, its default asks unreplaced', () => {
  it('CC36 (Phase 383.1) not adopted by the walk and asked nothing by it; read by the press, picked through the panel and Started: no canary, the index unmoved', async () => {
    const w = world();
    const h = hostile(join(w.root, 'cc36'));
    git(h.repo, ['remote', 'add', 'origin', REMOTE]);
    const indexBefore = { sum: createHash('sha256').update(readFileSync(h.index)).digest('hex'), mtime: statSync(h.index).mtimeMs };
    const core = new Core();
    core.projects = [local(h.repo)];
    const from = hoisted.gitIn.length;
    await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(gitFoldersSince(from)).not.toContain(realpathSync(h.repo));
    expect(readdirSync(h.canaries)).toEqual([]);
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => core.listProjects(), pickFolder: async () => h.repo });
    const read = await setup.copiesFor(JOIN_ID);
    expect(read?.copies.map((c) => c.branch)).toEqual(['main']);
    expect((await setup.chooseCopy(JOIN_ID, { pick: true }))?.sentence).toBeNull();
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(readdirSync(h.canaries)).toEqual([]);
    expect({ sum: createHash('sha256').update(readFileSync(h.index)).digest('hex'), mtime: statSync(h.index).mtimeMs }).toEqual(indexBefore);
    // Every git in the copy was the origin read's hardening or filesGit's frozen head.
    for (const call of hoisted.gitIn.slice(from).filter((c) => realpathSync(c.cwd) === realpathSync(h.repo))) {
      const filesHead = call.args.slice(0, filesGit.FILES_GIT_HEAD.length).join('\0') === filesGit.FILES_GIT_HEAD.join('\0');
      const originRead = call.args.join(' ') === '-c core.hooksPath=/dev/null -c core.fsmonitor=false config --get remote.origin.url';
      expect(filesHead || originRead, call.args.join(' ')).toBe(true);
    }
  }, 60_000);
});

/** A folder as the rows show it. */
function shownOf(folder: string, home: string): string {
  return setup.shownFolder(folder, home);
}

describe('CC37: a copy another join of this Mac records is never offered or adopted', () => {
  it('CC37 ~/code/p1, a copy open as a project, is the other join’s clone, then its choice: a fresh copy cloned, nothing offered', async () => {
    for (const as of ['clone', 'choice'] as const) {
      setup.resetSetupForTests();
      const w = world();
      const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
      const before = snapshot(code);
      const core = new Core();
      core.projects = [local(code)];
      const others = { [OTHER_JOIN]: as === 'clone' ? { clone: code, choice: null } : { clone: join(w.home, 'q'), choice: { folder: code } } };
      const got = await drive(w, { core, others });
      expect(codeRow(), as).toMatchObject({ state: 'done', detail: '~/p1' });
      expect(got.cloner.starts.map((s) => s.name), as).toEqual(['p1']);
      expect((await setup.copiesFor(JOIN_ID))?.copies.map((c) => c.folder), as).toEqual([]);
      expect(snapshot(code), as).toEqual(before);
    }
  });
});

describe('CC38: a review accepted before Start accepts nothing', () => {
  it('CC38 acceptRules over a held copy before Start: false, no record, no .tortie-shared', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const got = await drive(w);
    const version = setup.review(JOIN_ID)?.version ?? '';
    expect(version).not.toBe('');
    expect(setup.acceptRules(JOIN_ID, version)).toBe(false);
    expect(got.recordWrites).toBe(0);
    expect(existsSync(join(p1, '.tortie-shared'))).toBe(false);
  });
});

describe('CC39: Tortie’s own finished clone is the fresh item, never a copy', () => {
  it('CC39 ~/p1 cloned, ~/work/p1 picked: the menu offers the copy and A fresh copy in ~/p1, and the fresh press lands there', async () => {
    const w = world();
    const work = cloneTo(w.bare, join(w.home, 'work', 'p1'));
    const got = await drive(w);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [], pickFolder: async () => work });
    const picked = await setup.chooseCopy(JOIN_ID, { pick: true });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/work/p1' });
    expect(picked?.copies.map((c) => c.folder)).toEqual(['~/work/p1']);
    expect(picked?.fresh).toBe('~/p1');
    const back = await setup.chooseCopy(JOIN_ID, { fresh: true });
    expect(back?.chosen).toBe('fresh');
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(existsSync(join(w.home, 'p1-2'))).toBe(false);
  });

  it('CC39 a relative path from the panel cannot be used, said as such', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'));
    await drive(w);
    copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [], pickFolder: async () => 'relative/p1' });
    expect((await setup.chooseCopy(JOIN_ID, { pick: true }))?.sentence).toBe(copies.COPY_CANNOT_USE);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
  });
});

describe('CC40: a copy chosen before Join that is not this project’s code goes the fresh folder’s way', () => {
  const NAMED_ALIKE = 'https://example.invalid/someone-else/p1.git';
  it('CC40 another owner’s p1 chosen before Join: cloned into ~/p1 as Into said, its sentence under the rows, the choice gone, Start makes one session', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'), NAMED_ALIKE);
    const before = snapshot(code);
    const record: Rec = { setup: null, clone: join(w.home, 'p1'), choice: { folder: code }, hold: false };
    const got = await drive(w, { record });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(setup.setupFor(JOIN_ID)?.copies?.sentence).toBe(copies.COPY_NOT_THIS);
    expect(got.record.choice).toBeNull();
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(got.core.created.map((c) => c.projectPath)).toEqual([join(w.home, 'p1')]);
    expect(snapshot(code)).toEqual(before);
  });

  it('CC40 the control: a copy chosen after Join and kept in the record, given another share’s marker before a relaunch, is said and never replaced', async () => {
    const w = world();
    cloneTo(w.bare, join(w.home, 'p1'));
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const got = await drive(w, { core });
    const answer = await setup.copiesFor(JOIN_ID);
    await setup.chooseCopy(JOIN_ID, { copy: answer?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '' });
    expect(codeRow()?.detail).toBe('~/code/p1');
    const record = got.record;
    setup.resetSetupForTests();
    expect(folderMod.ensureSharedFolder(code, SHARE_A).ok).toBe(true);
    const again = await drive(w, { core, record });
    expect(codeRow()).toMatchObject({ state: 'failed', detail: '~/code/p1' });
    expect(setup.setupFor(JOIN_ID)?.copies?.sentence).toBe(copies.COPY_OTHER_SHARE);
    expect(again.cloner.starts).toEqual([]);
    expect(again.record.choice).toEqual({ folder: code });
  });
});

describe('CC41: the default walk has the reading’s own bound', () => {
  it('CC41 (Phase 383.1, over the default’s two folders) ~/p1 another remote’s, its reading past 20 s, the recorded ~/p1-2 a copy: the walk stops and ~/p1-3 is cloned; within the bound ~/p1-2 is adopted', async () => {
    for (const slow of [25_000, 5_000]) {
      setup.resetSetupForTests();
      const w = world();
      const first = cloneTo(w.bare, join(w.home, 'p1'), ELSEWHERE);
      const code = cloneTo(w.bare, join(w.home, 'p1-2'));
      const record: Rec = { setup: null, clone: code, choice: null, hold: false };
      let t = 1_800_000_000_000;
      const asked: string[] = [];
      const got = await drive(w, {
        record,
        deps: {
          now: () => t,
          isCloneOf: async (folder, remote) => {
            asked.push(folder);
            if (folder === first) t += slow;
            return (await testAsk().isCloneOf(folder, remote)) as boolean;
          }
        }
      });
      if (slow > 20_000) {
        expect(codeRow(), String(slow)).toMatchObject({ state: 'done', detail: '~/p1-3' });
        expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-3']);
        expect(asked).not.toContain(code);
      } else {
        expect(codeRow(), String(slow)).toMatchObject({ state: 'done', detail: '~/p1-2' });
        expect(got.cloner.starts).toEqual([]);
        expect(got.record).toMatchObject({ clone: code, hold: true, choice: null });
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Phase 383.1 (build/p3831/SPEC.md D1 to D6, his ruling "Press required"):
// the default adopts only ~/<name> and the folder the join recorded; every
// other copy waits for a press.
// ---------------------------------------------------------------------------

/** The function declaration, by name, that holds a node, or null. */
function enclosingFunctionName(node: ts.Node): string | null {
  for (let n: ts.Node | undefined = node.parent; n !== undefined; n = n.parent) {
    if (ts.isFunctionDeclaration(n)) return n.name?.text ?? null;
  }
  return null;
}

describe('CC42: a hostile owner who names the remote of a repository the joiner has open', () => {
  it('CC42 ~/notes (and ~/work/notes) open, its origin the share’s remote, no press: ONE fresh clone, ~/notes never asked and byte for byte, Start makes the session in the clone and none in ~/notes', async () => {
    for (const shape of ['no ~/p1', '~/p1 another remote’s'] as const) {
      setup.resetSetupForTests();
      const w = world();
      if (shape !== 'no ~/p1') cloneTo(w.bare, join(w.home, 'p1'), ELSEWHERE);
      const notes = cloneTo(w.bare, shape === 'no ~/p1' ? join(w.home, 'notes') : join(w.home, 'work', 'notes'));
      const before = snapshot(notes);
      const core = new Core();
      core.projects = [local(notes)];
      const from = hoisted.gitIn.length;
      const got = await drive(w, { core });
      const into = shape === 'no ~/p1' ? 'p1' : 'p1-2';
      expect(codeRow(), shape).toMatchObject({ state: 'done', detail: `~/${into}` });
      expect(got.cloner.starts.map((s) => s.name), shape).toEqual([into]);
      expect(gitFoldersSince(from), shape).not.toContain(realpathSync(notes));
      expect(core.listed, shape).toBe(0);
      expect(got.core.added, shape).not.toContain(notes);
      expect(got.record, shape).toMatchObject({ clone: join(w.home, into), hold: false, choice: null });
      expect(await start(), shape).toMatchObject({ ok: true });
      expect(got.core.created.map((c) => c.projectPath), shape).toEqual([join(w.home, into)]);
      expect(existsSync(join(notes, '.tortie-shared')), shape).toBe(false);
      expect(snapshot(notes), shape).toEqual(before);
    }
  });
});

describe('CC43: the default lists no project, read with the TypeScript parser', () => {
  it('CC43 chooseFolder walks defaultCandidatesAfterJoin alone; candidatesAfterJoin is the press’s; openFolders and localProjectFolders where they were; open: [] and picked: null literally', () => {
    const sf = parse('setup.ts', read('main/sharing/setup.ts'));
    const fns = all(sf, ts.isFunctionDeclaration);
    const choose = fns.find((f) => f.name?.text === 'chooseFolder');
    if (choose === undefined) throw new Error('no chooseFolder');
    const chooseCalls = all(choose, ts.isCallExpression).map(calleeOf);
    for (const banned of ['candidatesAfterJoin', 'openFolders', 'localProjectFolders']) expect(chooseCalls, banned).not.toContain(banned);
    const branch = all(choose, ts.isIfStatement).find((i) => i.expression.getText(sf) === 'run.choice === null');
    if (branch === undefined) throw new Error('no default branch');
    const walk = all(branch.thenStatement, ts.isVariableDeclaration).find((v) => v.name.getText(sf) === 'walk');
    expect(walk?.initializer?.getText(sf)).toBe('defaultCandidatesAfterJoin(run, remote, plan)');
    expect(all(branch.thenStatement, ts.isForOfStatement).map((f) => f.expression.getText(sf))).toEqual(['walk.folders']);
    const callersOf = (name: string): string[] =>
      [...new Set(all(sf, ts.isCallExpression).filter((c) => calleeOf(c) === name).map((c) => enclosingFunctionName(c) ?? '<top>'))].sort();
    expect(callersOf('candidatesAfterJoin')).toEqual(['copiesFor']);
    expect(callersOf('openFolders')).toEqual(['candidatesAfterJoin']);
    expect(callersOf('localProjectFolders')).toEqual(['copiesBeforeJoin', 'openFolders']);
    expect(callersOf('defaultCandidatesAfterJoin')).toEqual(['chooseFolder']);
    const dflt = fns.find((f) => f.name?.text === 'defaultCandidatesAfterJoin');
    if (dflt === undefined) throw new Error('no defaultCandidatesAfterJoin');
    const lists = all(dflt, ts.isCallExpression).filter((c) => calleeOf(c) === 'candidateFolders');
    expect(lists).toHaveLength(1);
    const arg = lists[0]?.arguments[0];
    if (arg === undefined || !ts.isObjectLiteralExpression(arg)) throw new Error('not an object literal');
    const prop = (name: string): string | undefined =>
      arg.properties.find((p): p is ts.PropertyAssignment => ts.isPropertyAssignment(p) && p.name.getText(sf) === name)?.initializer.getText(sf);
    expect(prop('open')).toBe('[]');
    expect(prop('picked')).toBe('null');
    expect(prop('exclude')).toBe('otherJoinFolders(run.joinId)');
  });
});

describe('CC44: an open copy is adopted only on its press after Join', () => {
  it('CC44 the default clones ~/p1; the press offers ~/code/p1 and A fresh copy in ~/p1; its press: done there, held, its line, Start makes ONE session there, ~/p1 as Tortie made it', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const got = await drive(w, { core });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1' });
    const answer = await setup.copiesFor(JOIN_ID);
    expect(answer?.copies.map((c) => [c.folder, c.branch, c.changes])).toEqual([['~/code/p1', 'main', 0]]);
    expect(answer?.fresh).toBe('~/p1');
    const p1 = join(w.home, 'p1');
    const p1Before = snapshot(p1);
    await setup.chooseCopy(JOIN_ID, { copy: answer?.copies[0]?.id ?? '' });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1', sub: 'main · no changes' });
    expect(got.record).toMatchObject({ clone: code, hold: true, choice: { folder: code } });
    expect(existsSync(join(code, '.tortie-shared'))).toBe(false);
    expect(await start()).toMatchObject({ ok: true });
    expect(got.core.created.map((c) => c.projectPath)).toEqual([code]);
    expect(readFileSync(join(code, '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE}\n`);
    expect(snapshot(p1)).toEqual(p1Before);
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
  });

  it('CC44 the in-flight case: an open copy listed from the start, the default’s clone runs, and the press cancels it and uses the copy', async () => {
    const w = world();
    const cloner = new HeldCloner();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const core = new Core();
    core.projects = [local(code)];
    const got = await drive(w, { cloner, core });
    expect(codeRow()?.state).toBe('running');
    expect(cloner.starts.map((s) => s.name)).toEqual(['p1']);
    const answer = await setup.copiesFor(JOIN_ID);
    await setup.chooseCopy(JOIN_ID, { copy: answer?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '' });
    expect(cloner.cancelled).toEqual([cloner.starts[0]?.cloneId]);
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1' });
    expect(got.record).toMatchObject({ choice: { folder: code }, hold: true });
  });
});

/** The pre-Join press of CC45: ~/code/p1 chosen on Into's menu and taken as the join's first hold takes it. */
async function pressedBeforeJoin(w: { home: string }, code: string): Promise<SharedCopyChoice | null> {
  copies.configureCopies({ home: () => w.home, userData: () => hoisted.userData, projects: () => [local(code)] });
  setup.configureSetup({ home: () => w.home, joinIds: () => [], join: () => null });
  const answer = await setup.copiesBeforeJoin('p1', w.home, HANDLE);
  expect(answer?.chosen).toBeNull();
  const chosen = await setup.chooseCopyBeforeJoin(HANDLE, 'p1', w.home, { copy: answer?.copies[0]?.id ?? '' });
  expect(chosen?.copies.find((c) => c.id === chosen.chosen)?.folder).toBe('~/code/p1');
  return copies.takeChoiceFor(HANDLE);
}

describe('CC45: an open copy pressed on Into before Join', () => {
  it('CC45 the press held beside the link reaches the record at the first hold, and the setup adopts ~/code/p1: nothing cloned, held', async () => {
    const w = world();
    const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
    const before = snapshot(code);
    const choice = await pressedBeforeJoin(w, code);
    expect(choice).toEqual({ folder: code });
    const core = new Core();
    core.projects = [local(code)];
    const record: Rec = { setup: null, clone: join(w.home, 'p1'), choice, hold: false };
    const got = await drive(w, { core, record });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/code/p1', sub: 'main · no changes' });
    expect(got.cloner.starts).toEqual([]);
    expect(got.record).toMatchObject({ clone: code, hold: true, choice: { folder: code } });
    expect(snapshot(code)).toEqual(before);
  });
});

describe('CC46: a relaunch keeps a press', () => {
  it('CC46 the Code row’s press and Into’s press before Join, each read back after a relaunch: on ~/code/p1, nothing cloned, held, the choice kept', async () => {
    for (const how of ['Code row', 'Into'] as const) {
      setup.resetSetupForTests();
      copies.resetCopiesForTests();
      const w = world();
      const code = cloneTo(w.bare, join(w.home, 'code', 'p1'));
      const core = new Core();
      core.projects = [local(code)];
      let got: Drive;
      if (how === 'Code row') {
        got = await drive(w, { core });
        expect(codeRow(), how).toMatchObject({ state: 'done', detail: '~/p1' });
        const answer = await setup.copiesFor(JOIN_ID);
        await setup.chooseCopy(JOIN_ID, { copy: answer?.copies.find((c) => c.folder === '~/code/p1')?.id ?? '' });
      } else {
        const choice = await pressedBeforeJoin(w, code);
        got = await drive(w, { core, record: { setup: null, clone: join(w.home, 'p1'), choice, hold: false } });
      }
      expect(codeRow(), how).toMatchObject({ state: 'done', detail: '~/code/p1' });
      const record = got.record;
      setup.resetSetupForTests();
      const again = await drive(w, { core, record });
      expect(codeRow(), how).toMatchObject({ state: 'done', detail: '~/code/p1' });
      expect(again.cloner.starts, how).toEqual([]);
      expect(again.record, how).toMatchObject({ clone: code, choice: { folder: code }, hold: true });
    }
  });
});

describe('CC47: ~/<name> and the recorded folder are adopted as 0.125.0 adopts them, an open copy beside them never asked', () => {
  it('CC47 ~/notes open: ~/p1 a copy adopted with git in ~/p1 alone; ~/p1 another remote’s and the recorded ~/p1-2 a copy adopted; no project listed in either', async () => {
    for (const shape of ['~/p1', 'recorded ~/p1-2'] as const) {
      setup.resetSetupForTests();
      const w = world();
      const notes = cloneTo(w.bare, join(w.home, 'notes'));
      const p1 = cloneTo(w.bare, join(w.home, 'p1'), shape === '~/p1' ? REMOTE : ELSEWHERE);
      const p12 = shape === '~/p1' ? null : cloneTo(w.bare, join(w.home, 'p1-2'));
      const core = new Core();
      core.projects = [local(notes)];
      const record: Rec = { setup: null, clone: p12 ?? join(w.home, 'p1-2'), choice: null, hold: false };
      const from = hoisted.gitIn.length;
      const got = await drive(w, { core, record });
      const want = p12 ?? p1;
      expect(codeRow(), shape).toMatchObject({ state: 'done', detail: shownOf(want, w.home) });
      expect(got.cloner.starts, shape).toEqual([]);
      expect(got.record, shape).toMatchObject({ clone: want, hold: true, choice: null });
      expect(gitFoldersSince(from), shape).toEqual(p12 === null ? [realpathSync(p1)] : [realpathSync(p1), realpathSync(p12)].sort());
      expect(core.listed, shape).toBe(0);
    }
  });
});

describe('CC48: Tortie’s own spelling, and a record the parent’s default wrote', () => {
  it('CC48 defaultFolderShape: ~/p1, ~/p1-2 and ~/p1-99 yes; ~/p1-100, ~/p1-02, ~/p1-x, ~/P1, ~/code/p1 and ~/notes no', () => {
    const home = '/h/someone';
    const cases: Array<[string, boolean]> = [
      ['p1', true],
      ['p1-2', true],
      ['p1-99', true],
      ['p1-100', false],
      ['p1-02', false],
      ['p1-x', false],
      ['P1', false],
      ['code/p1', false],
      ['notes', false],
      ['p1-1', false],
      ['p1-', false]
    ];
    for (const [rel, yes] of cases) expect(setup.defaultFolderShape(join(home, rel), home, ['p1']), rel).toBe(yes);
    expect(setup.defaultFolderShape(join(home, 'q-3'), home, ['p1', 'q'])).toBe(true);
    expect(setup.defaultFolderShape(join(home, 'p1'), home, [null])).toBe(false);
  });

  it('CC48 a held record with no choice on ~/notes or ~/code/p1, relaunched: chosen again (a fresh ~/p1, or ~/p1 adopted when a copy), the open project byte for byte; ~/p1 and ~/p1-2 held are kept', async () => {
    const cases: Array<{ held: 'notes' | 'code/p1' | 'p1' | 'p1-2'; p1Copy: boolean; want: string; cloned: string[] }> = [
      { held: 'notes', p1Copy: false, want: 'p1', cloned: ['p1'] },
      { held: 'notes', p1Copy: true, want: 'p1', cloned: [] },
      { held: 'code/p1', p1Copy: false, want: 'p1', cloned: ['p1'] },
      { held: 'p1', p1Copy: true, want: 'p1', cloned: [] },
      { held: 'p1-2', p1Copy: false, want: 'p1-2', cloned: [] }
    ];
    for (const c of cases) {
      const label = `${c.held}${c.p1Copy ? ' with ~/p1 a copy' : ''}`;
      setup.resetSetupForTests();
      const w = world();
      // A setup block whose Code row is done in a held copy, as a pass of this build writes it.
      const seed = cloneTo(w.bare, join(w.home, 'p1'));
      const seeded = await drive(w);
      expect(codeRow(), label).toMatchObject({ state: 'done', detail: '~/p1' });
      setup.resetSetupForTests();
      if (!c.p1Copy) rmSync(seed, { recursive: true, force: true });
      const heldAt = c.held === 'p1' ? seed : cloneTo(w.bare, join(w.home, c.held));
      const before = snapshot(heldAt);
      const core = new Core();
      core.projects = [local(heldAt)];
      // The saved Code row is drawn with a word no pass composes, so the row read below is the relaunch's own pass.
      // The block's folder is the held copy's, as the parent's default writes it.
      const block = JSON.parse(JSON.stringify(seeded.record.setup)) as { folder: string; rows: Array<{ id: string; detail: string }> };
      expect(block.folder, label).toBe(seed);
      block.folder = heldAt;
      const saved = block.rows.find((r) => r.id === 'code');
      if (saved === undefined) throw new Error('no saved Code row');
      saved.detail = 'seeded';
      const record: Rec = { setup: block, clone: heldAt, choice: null, hold: true };
      const from = hoisted.gitIn.length;
      const again = await drive(w, { core, record });
      await until(() => codeRow()?.state === 'done' && codeRow()?.detail !== 'seeded');
      expect(codeRow(), label).toMatchObject({ state: 'done', detail: `~/${c.want}` });
      expect(again.cloner.starts.map((s) => s.name), label).toEqual(c.cloned);
      if (c.want !== c.held) {
        expect(snapshot(heldAt), label).toEqual(before);
        expect(gitFoldersSince(from), label).not.toContain(realpathSync(heldAt));
        expect(again.record.clone, label).toBe(join(w.home, c.want));
      } else {
        expect(again.record, label).toMatchObject({ clone: heldAt, hold: true, choice: null });
      }
      expect(core.listed, label).toBe(0);
    }
  });
});

describe('CC49: the default leaves out a folder another join of this Mac records', () => {
  it('CC49 ~/p1 a copy another Orchestrator join records as its clone: not adopted, a fresh copy ~/p1-2, ~/p1 byte for byte', async () => {
    const w = world();
    const p1 = cloneTo(w.bare, join(w.home, 'p1'));
    const before = snapshot(p1);
    const got = await drive(w, { others: { [OTHER_JOIN]: { clone: p1, choice: null } } });
    expect(codeRow()).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    expect(got.record).toMatchObject({ hold: false, choice: null });
    expect(snapshot(p1)).toEqual(before);
  });
});
