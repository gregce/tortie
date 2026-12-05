/**
 * Phase 379.2: Into names the folder the code goes in (build/p3792/SPEC.md D6
 * to D9, §6 rows IN1 and IN2). Every title begins with its row id.
 *
 * THE WORLD, p379-setup's: one fresh home per case; a bare repository with one
 * commit made with the SYSTEM git (no config of his or of the system read);
 * the clone engine a fake with the engine's contract (a dotted temporary
 * sibling, one rename, frames) that clones that bare repository; the session
 * core a recorder; and REAL: `../setup.ts`'s walk, the one folder rule, the
 * folder questions through `./disk.ts`, and the adoption check, which asks git
 * for a folder's origin. The share's remote is
 * `https://example.invalid/someone/p1.git`.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - IN1 for each folder case, Into is read before the setup runs (`intoOf`,
 *   what the join sheet draws), then the shipping setup is driven to its Code
 *   row: the Code row's folder is always the one Into named, `existing` exactly
 *   when the setup adopted, or Into names none at all.
 * - IN2 ONE rule: the setup's walk and the Into reader both reach
 *   `cloneFolderPlan`, the adoption check asks `holdsClone` before git, and
 *   `../../capabilities.ts` hands the link slot `intoOf` and composes no folder
 *   of its own, read with the TypeScript parser, each asked again over an
 *   in-memory copy with it broken, red beside a copy with a comment added.
 *
 * Every path and name is invented; nothing reaches past this file's scratch
 * folder; no agent runs.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import ts from 'typescript';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

import type { CloneStartInput } from '@shared/ipc/projects';
import type { SharedSetupRow } from '@shared/ipc/sharing';
import type { CreateSessionInput, Project, Session } from '@shared/types';

// p379-setup's world: its bare repository, made here with this file's own git.
import { makeBare } from './bare-repo';

const hoisted = vi.hoisted(() => ({ userData: '' }));

vi.mock('electron', () => ({
  app: { getPath: () => hoisted.userData, isReady: () => true, isPackaged: false },
  safeStorage: { isEncryptionAvailable: () => false, encryptString: () => Buffer.alloc(0), decryptString: () => '' },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const quiet = (): void => undefined;
  return { ...real, getLog: () => ({ error: quiet, warn: quiet, info: quiet, debug: quiet }) };
});

const SCRATCH = mkdtempSync(join(tmpdir(), 'p3792-into-'));
hoisted.userData = join(SCRATCH, 'userData');
mkdirSync(hoisted.userData, { recursive: true });

// The SYSTEM git, with no config of his or of the system read, for every
// spawn of this file AND of the code under test (the adoption check).
process.env['GIT_CONFIG_NOSYSTEM'] = '1';
process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';
const GIT_ENV = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, args: string[]): string =>
  execFileSync('git', args, { cwd, env: GIT_ENV, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

const setup = await import('../setup');
const stateFiles = await import('../state-files');
const storeMod = await import('../store');

type SetupDeps = import('../setup').SetupDeps;
type SetupCloneSink = import('../setup').SetupCloneSink;
type TreeFile = import('../state-files').TreeFile;

afterEach(() => {
  setup.resetSetupForTests();
});

afterAll(() => {
  rmSync(SCRATCH, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const JOIN_ID = '0123456789abcdef';
const REMOTE = 'https://example.invalid/someone/p1.git';
const JOINED_AT = 1_800_000_000_000;
const HIS_MEMBER = stateFiles.memberIdOf('his-door-signing-key');

/** The member's tree: `state/project.json` naming the share's remote, and one rule. */
function treeOf(name: string): { tip: string; files: TreeFile[] } {
  return {
    tip: 'a'.repeat(40),
    files: [
      { path: 'state/project.json', text: stateFiles.projectText({ branch: 'main', member: HIS_MEMBER, name, remote: REMOTE }) },
      { path: 'rules/a.md', text: 'one\n' }
    ]
  };
}

/** The engine's contract, faked: a dotted temporary sibling, frames, one rename. */
class FakeCloner {
  readonly starts: CloneStartInput[] = [];
  constructor(private readonly bare: string) {}
  async start(input: CloneStartInput, sink: SetupCloneSink): Promise<string> {
    this.starts.push(input);
    void this.run(input, sink);
    return input.cloneId;
  }
  private async run(input: CloneStartInput, sink: SetupCloneSink): Promise<void> {
    const temp = mkdtempSync(join(input.parentDir, '.tortie-clone-'));
    rmSync(temp, { recursive: true, force: true });
    git(input.parentDir, ['clone', '--quiet', this.bare, temp]);
    git(temp, ['remote', 'set-url', 'origin', input.url]);
    const final = join(input.parentDir, input.name);
    renameSync(temp, final);
    if (sink.alive()) sink.send(input.cloneId, { cloneId: input.cloneId, done: true, path: final, project: { id: `p-${input.name}`, path: final, name: input.name } });
  }
  cancel(): void {}
  async dispose(): Promise<void> {}
  async preflight(input: { raw: string }): Promise<{ url: string; host: string }> {
    return { url: input.raw, host: 'example.invalid' };
  }
}

/** The session core, recording the projects the setup adds. */
class FakeCore {
  readonly added: string[] = [];
  listProjects(): Project[] {
    return [];
  }
  listSessions(): Session[] {
    return [];
  }
  async addProject(path: string): Promise<Project> {
    this.added.push(path);
    return { id: `p-${String(this.added.length)}`, path, name: basename(path) };
  }
  async createSession(input: CreateSessionInput): Promise<Session> {
    return { id: 'local-1', name: input.name, projectPath: input.projectPath } as unknown as Session;
  }
}

let worlds = 0;

/** A fresh home and bare repository for one case. */
function makeWorld(): { root: string; home: string; bare: string } {
  worlds += 1;
  const root = join(SCRATCH, `w${String(worlds)}`);
  const home = join(root, 'home');
  mkdirSync(home, { recursive: true });
  return { root, home, bare: makeBare(root, git) };
}

async function until(test: () => boolean, ms = 10_000): Promise<void> {
  const end = Date.now() + ms;
  while (!test()) {
    if (Date.now() > end) throw new Error('timed out waiting');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

/**
 * Drive the shipping setup over a world to its Code row: the join records the
 * folder the client's own rule names (`../sessions.ts`'s `cloneFolderFor` of
 * the link's name), the first pull lands with the share's remote, the scan
 * answers, and the row is read once it is done or failed.
 */
async function codeRowOf(w: { root: string; home: string; bare: string }, name: string): Promise<{ code: SharedSetupRow; cloned: string[]; added: string[] }> {
  const cloner = new FakeCloner(w.bare);
  const core = new FakeCore();
  let record: { setup: unknown; clone: string } = { setup: null, clone: storeMod.cloneFolderFor(name, w.home) ?? join(w.home, 'unnamed') };
  const deps: Partial<SetupDeps> = {
    now: () => Date.now(),
    home: () => w.home,
    join: (id) => (id === JOIN_ID ? { id, from: 'mac', name, joinedAt: JOINED_AT, clone: record.clone, setup: record.setup } : null),
    joinIds: () => [JOIN_ID],
    saveJoin: (_id, change) => {
      const block = storeMod.sharedOrchestratorOf({ clone: change.clone ?? record.clone, give: 'read', setup: change.setup, keysGen: 0 });
      if (block === null) return false;
      record = { setup: block.setup, clone: block.clone };
      return true;
    },
    tree: () => treeOf(name),
    keyNames: async () => null,
    claudeVersion: async () => ({ installed: true, version: '2.1.226 (Claude Code)' }),
    launchArgs: () => [],
    claudeRowArgs: () => [],
    capture: () => false,
    cloner: () => cloner,
    core: () => core,
    acceptedPath: (id) => join(w.root, 'accepted', `${id}.json`),
    report: () => undefined,
    cloneReady: () => undefined,
    onPulled: () => () => undefined,
    onLeft: () => () => undefined,
    onSettings: () => () => undefined
  };
  setup.configureSetup(deps);
  setup.beginSetup(JOIN_ID);
  const state = (): string | undefined => setup.setupFor(JOIN_ID)?.rows.find((r) => r.id === 'code')?.state;
  await until(() => state() === 'done' || state() === 'failed');
  const code = setup.setupFor(JOIN_ID)?.rows.find((r) => r.id === 'code');
  if (code === undefined) throw new Error('no Code row');
  return { code, cloned: cloner.starts.map((s) => s.name), added: core.added.map((p) => setup.shownFolder(p, w.home)) };
}

type Case = 'free' | 'adopt' | 'fork' | 'otherRepository' | 'plainFolder' | 'dotName' | 'worktreeFile' | 'linkToClone' | 'gitLink';

/** Plant what `~/p1` is before the link arrived. */
function plant(kind: Case, w: { home: string; bare: string }): void {
  const p1 = join(w.home, 'p1');
  if (kind === 'adopt' || kind === 'fork') {
    git(w.home, ['clone', '--quiet', w.bare, p1]);
    // The share's remote in its `git@` spelling, which the adoption check reads as the same remote; or a fork.
    git(p1, ['remote', 'set-url', 'origin', kind === 'adopt' ? 'git@example.invalid:someone/p1.git' : 'https://example.invalid/someone-else/p1.git']);
  } else if (kind === 'otherRepository') {
    mkdirSync(p1);
    git(p1, ['init', '--quiet', '-b', 'main']);
    git(p1, ['remote', 'add', 'origin', 'https://example.invalid/someone-else/q.git']);
  } else if (kind === 'plainFolder') {
    mkdirSync(p1);
    writeFileSync(join(p1, 'notes.txt'), 'mine\n');
  } else if (kind === 'worktreeFile') {
    // A linked worktree's `.git` is a FILE naming its repository: not a clone of its own.
    mkdirSync(p1);
    writeFileSync(join(p1, '.git'), `gitdir: ${join(w.home, 'elsewhere', '.git', 'worktrees', 'p1')}\n`);
  } else if (kind === 'linkToClone') {
    // `~/p1` a link to a clone of the project kept elsewhere: read where it really is, by Into and the setup alike.
    const target = join(w.home, '..', 'kept-p1');
    git(join(w.home, '..'), ['clone', '--quiet', w.bare, target]);
    git(target, ['remote', 'set-url', 'origin', REMOTE]);
    symlinkSync(target, p1);
  } else if (kind === 'gitLink') {
    // A folder whose `.git` is itself a link to a repository elsewhere: not a clone of its own.
    const real = join(w.home, '..', 'real-p1');
    git(join(w.home, '..'), ['clone', '--quiet', w.bare, real]);
    mkdirSync(p1);
    symlinkSync(join(real, '.git'), join(p1, '.git'));
  }
}

// ---------------------------------------------------------------------------
// IN1: Into against the Code row, case by case
// ---------------------------------------------------------------------------

describe('IN1: the Code row’s folder is always the one Into named', () => {
  const cases: { kind: Case; name: string; into: { folder: string; existing: string | null } | null; code: string; cloned: string[]; adopted: boolean }[] = [
    { kind: 'free', name: 'p1', into: { folder: '~/p1', existing: null }, code: '~/p1', cloned: ['p1'], adopted: false },
    { kind: 'adopt', name: 'p1', into: { folder: '~/p1-2', existing: '~/p1' }, code: '~/p1', cloned: [], adopted: true },
    { kind: 'fork', name: 'p1', into: { folder: '~/p1-2', existing: '~/p1' }, code: '~/p1-2', cloned: ['p1-2'], adopted: false },
    { kind: 'otherRepository', name: 'p1', into: { folder: '~/p1-2', existing: '~/p1' }, code: '~/p1-2', cloned: ['p1-2'], adopted: false },
    { kind: 'plainFolder', name: 'p1', into: { folder: '~/p1-2', existing: null }, code: '~/p1-2', cloned: ['p1-2'], adopted: false },
    { kind: 'dotName', name: '.zsh-hooks', into: null, code: '~/p1', cloned: ['p1'], adopted: false },
    { kind: 'worktreeFile', name: 'p1', into: { folder: '~/p1-2', existing: null }, code: '~/p1-2', cloned: ['p1-2'], adopted: false },
    { kind: 'linkToClone', name: 'p1', into: { folder: '~/p1-2', existing: '~/p1' }, code: '~/p1', cloned: [], adopted: true },
    { kind: 'gitLink', name: 'p1', into: { folder: '~/p1-2', existing: null }, code: '~/p1-2', cloned: ['p1-2'], adopted: false }
  ];

  for (const c of cases) {
    it(`IN1 ${c.kind}: Into ${c.into === null ? 'none' : JSON.stringify(c.into)} before the setup, the Code row ${c.code} after it`, async () => {
      const w = makeWorld();
      plant(c.kind, w);
      // The join sheet, before Join: the one rule with no remote and no record.
      const into = setup.intoOf(c.name, w.home);
      expect(into).toEqual(c.into);
      const got = await codeRowOf(w, c.name);
      expect(got.code).toMatchObject({ state: 'done', detail: c.code });
      expect(got.cloned).toEqual(c.cloned);
      expect(got.added).toEqual(c.adopted ? [c.code] : []);
      // The governing question: the folder used is one Into named (the existing one exactly when adopted), or Into named none.
      if (into !== null) {
        expect(c.adopted ? into.existing : into.folder).toBe(got.code.detail);
        expect([into.folder, into.existing]).toContain(got.code.detail);
      }
      // No dot folder is ever named or made in the home.
      expect(JSON.stringify(into)).not.toMatch(/~\/\./);
      expect(readdirSync(w.home).filter((n) => n.startsWith('.') && !n.startsWith('.tortie-clone-'))).toEqual([]);
    });
  }

  it('IN1 every folder to -99 taken: no Into, and the join records none, so it stays a Sessions join', () => {
    const w = makeWorld();
    mkdirSync(join(w.home, 'p1'));
    for (let n = 2; n <= 99; n += 1) mkdirSync(join(w.home, `p1-${String(n)}`));
    expect(setup.intoOf('p1', w.home)).toBeNull();
    expect(storeMod.cloneFolderFor('p1', w.home)).toBeNull();
  });

  it('IN1 a name the home refuses names none, and a name with spaces names its own folder', () => {
    const w = makeWorld();
    expect(setup.intoOf('.git', w.home)).toBeNull();
    expect(setup.intoOf('a/b', w.home)).toBeNull();
    expect(setup.intoOf('', w.home)).toBeNull();
    // A name holding a character the visible text rule refuses (a zero-width space, written as an escape).
    expect(setup.intoOf('p\u200b1', w.home)).toBeNull();
    expect(setup.intoOf('my project', w.home)).toEqual({ folder: '~/my project', existing: null });
    expect(setup.intoOf('p1', 'relative/home')).toBeNull();
  });

  it('IN1 the plan, asked directly: the order the setup walks and the questions it is handed', () => {
    const home = '/Users/someone';
    const none = { taken: () => false, holdsClone: () => false };
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: null }, none)).toEqual({ adopt: null, recorded: null, free: `${home}/p1` });
    const clone = { taken: (p: string) => p === `${home}/p1`, holdsClone: (p: string) => p === `${home}/p1` };
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: `${home}/p1-2` }, clone)).toEqual({
      adopt: `${home}/p1`,
      recorded: `${home}/p1-2`,
      free: `${home}/p1-2`
    });
    // A recorded folder that is not directly in the home, or is led by a dot, is never the recorded folder.
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: `${home}/a/p1` }, none)?.recorded).toBeNull();
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: `${home}/.p1` }, none)?.recorded).toBeNull();
    // A name led by a dot: none before the remote is known; the remote's own name once it is.
    expect(setup.cloneFolderPlan({ name: '.zsh-hooks', home, remote: null, recorded: null }, none)).toBeNull();
    expect(setup.cloneFolderPlan({ name: '.zsh-hooks', home, remote: REMOTE, recorded: null }, none)?.free).toBe(`${home}/p1`);
    // Nothing at all to name: none.
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: null }, { taken: () => true, holdsClone: () => false })).toBeNull();
    expect(setup.ownFolderNameOf('  p1  ')).toBe('p1');
    expect(setup.cloneNameOf('.zsh-hooks', REMOTE)).toBe('p1');
    expect(setup.cloneNameOf('.zsh-hooks', null)).toBe('shared-project');
  });
});

// ---------------------------------------------------------------------------
// IN2: one rule, read with the TypeScript parser
// ---------------------------------------------------------------------------

const SETUP = join(__dirname, '..', 'setup.ts');
const CAPABILITIES = join(__dirname, '..', '..', 'capabilities.ts');

function parse(name: string, text: string): ts.SourceFile {
  return ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
}

function all<T extends ts.Node>(root: ts.Node, test: (n: ts.Node) => n is T): T[] {
  const out: T[] = [];
  const visit = (n: ts.Node): void => {
    if (test(n)) out.push(n);
    ts.forEachChild(n, visit);
  };
  visit(root);
  return out;
}

/** The name a call is made by: a plain identifier, or the member a property access names. */
function calleeOf(c: ts.CallExpression): string | null {
  if (ts.isIdentifier(c.expression)) return c.expression.text;
  if (ts.isPropertyAccessExpression(c.expression)) return c.expression.name.text;
  return null;
}

function functionNamed(sf: ts.SourceFile, name: string): ts.FunctionDeclaration[] {
  return all(sf, ts.isFunctionDeclaration).filter((f) => f.name?.text === name);
}

/**
 * IN2's rule, as problems. In setup.ts: `chooseFolder` and `intoOf` each call
 * `cloneFolderPlan` and neither calls `cloneFolderFor`, which is called only
 * inside `cloneFolderPlan`; `isCloneOfDefault` calls `holdsClone` before
 * `runGit`, as the test of an `if` that returns false. In capabilities.ts:
 * `setJoinLinkReaders(` is called once, its `intoFor` an arrow whose body is a
 * call to `intoOf`, and the file neither imports nor calls `cloneFolderFor`.
 */
function oneRuleProblems(setupText: string, capabilitiesText: string): string[] {
  const problems: string[] = [];
  const sf = parse('setup.ts', setupText);
  for (const name of ['chooseFolder', 'intoOf']) {
    const fns = functionNamed(sf, name);
    if (fns.length !== 1) {
      problems.push(`setup.ts declares ${name} ${String(fns.length)} times, not once`);
      continue;
    }
    const callees = all(fns[0] as ts.Node, ts.isCallExpression).map(calleeOf);
    if (!callees.includes('cloneFolderPlan')) problems.push(`${name} does not reach cloneFolderPlan`);
    if (callees.includes('cloneFolderFor')) problems.push(`${name} composes a folder of its own with cloneFolderFor`);
  }
  const plan = functionNamed(sf, 'cloneFolderPlan')[0];
  for (const c of all(sf, ts.isCallExpression).filter((c) => calleeOf(c) === 'cloneFolderFor')) {
    if (plan === undefined || c.getStart(sf) < plan.getStart(sf) || c.getEnd() > plan.getEnd()) problems.push('setup.ts calls cloneFolderFor outside cloneFolderPlan');
  }
  const isClone = functionNamed(sf, 'isCloneOfDefault')[0];
  if (isClone === undefined) {
    problems.push('setup.ts declares no isCloneOfDefault');
  } else {
    const calls = all(isClone, ts.isCallExpression);
    const holds = calls.find((c) => calleeOf(c) === 'holdsClone');
    const gitCall = calls.find((c) => calleeOf(c) === 'runGit');
    if (holds === undefined) problems.push('isCloneOfDefault does not ask holdsClone');
    else if (gitCall === undefined || holds.getStart(sf) > gitCall.getStart(sf)) problems.push('isCloneOfDefault asks git before holdsClone');
    else {
      let at: ts.Node = holds;
      while (at.parent !== undefined && !ts.isIfStatement(at.parent) && at.parent !== isClone) at = at.parent;
      const guard = at.parent;
      const returnsFalse =
        guard !== undefined &&
        ts.isIfStatement(guard) &&
        guard.expression === at &&
        ts.isReturnStatement(guard.thenStatement) &&
        guard.thenStatement.expression?.kind === ts.SyntaxKind.FalseKeyword;
      if (!returnsFalse) problems.push('holdsClone is not the test of an if that returns false before git');
    }
  }
  const cf = parse('capabilities.ts', capabilitiesText);
  const readers = all(cf, ts.isCallExpression).filter((c) => calleeOf(c) === 'setJoinLinkReaders');
  if (readers.length !== 1) problems.push(`setJoinLinkReaders( is called ${String(readers.length)} times, not once`);
  const arg = readers[0]?.arguments[0];
  const intoFor =
    arg !== undefined && ts.isObjectLiteralExpression(arg)
      ? arg.properties.find((p) => p.name !== undefined && ts.isIdentifier(p.name) && p.name.text === 'intoFor')
      : undefined;
  if (intoFor === undefined || !ts.isPropertyAssignment(intoFor) || !ts.isArrowFunction(intoFor.initializer)) {
    problems.push('the link slot is handed no intoFor arrow');
  } else {
    const body = intoFor.initializer.body;
    if (!ts.isCallExpression(body) || calleeOf(body) !== 'intoOf') problems.push('intoFor is not one call to intoOf');
  }
  const imported = all(cf, ts.isImportSpecifier).some((s) => s.name.text === 'cloneFolderFor' || s.propertyName?.text === 'cloneFolderFor');
  if (imported) problems.push('capabilities.ts imports cloneFolderFor');
  if (all(cf, ts.isCallExpression).some((c) => calleeOf(c) === 'cloneFolderFor')) problems.push('capabilities.ts calls cloneFolderFor');
  return problems;
}

function edit(text: string, from: string, to: string): string {
  const at = text.indexOf(from);
  if (at === -1) throw new Error(`the edit's anchor is not in the file: ${from.slice(0, 80)}`);
  return text.slice(0, at) + to + text.slice(at + from.length);
}

describe('IN2: Into and the setup read ONE folder rule (read with the TypeScript parser)', () => {
  const setupText = readFileSync(SETUP, 'utf8');
  const capabilitiesText = readFileSync(CAPABILITIES, 'utf8');
  const READER = '    intoFor: (name) => intoOf(name, homedir())';
  const GUARD = '  if (!holdsClone(folder)) return false;';
  const INTO_PLAN = '  const plan = cloneFolderPlan({ name, home, remote: null, recorded: null }, { taken: (path) => deps.taken(path), holdsClone });';
  const WALK_PLAN = `  const plan = cloneFolderPlan(
    { name: run.join.name, home: deps.home(), remote, recorded: run.folder ?? run.join.clone },
    { taken: (path) => deps.taken(path), holdsClone }
  );`;

  it('IN2 the shipping files: one rule, read by both, the adoption check asking its first half first', () => {
    expect(capabilitiesText).toContain(READER);
    expect(setupText).toContain(GUARD);
    expect(oneRuleProblems(setupText, capabilitiesText)).toEqual([]);
  });

  it('IN2 a reader composing its own folder, a walk or a reader around the plan, or git asked first reads red; a comment reads green', () => {
    const parentReader = `    intoFor: (name) => {
      const home = homedir();
      const folder = cloneFolderFor(name, home);
      if (folder === null) return null;
      return { folder: folder.startsWith(\`\${home}/\`) ? \`~/\${folder.slice(home.length + 1)}\` : folder, existing: null };
    }`;
    const broken: Record<string, [string, string]> = {
      readerOwnFolder: [setupText, `import { cloneFolderFor } from './sharing/store';\n${edit(capabilitiesText, READER, parentReader)}`],
      readerHandedNothing: [setupText, edit(capabilitiesText, `,\n${READER}`, '')],
      isCloneWithoutHoldsClone: [edit(setupText, GUARD, "  if (kindAt(join(folder, '.git')) !== 'folder') return false;"), capabilitiesText],
      isCloneGitFirst: [edit(setupText, GUARD, '  void 0;'), capabilitiesText],
      intoOfOwnFolder: [
        edit(
          setupText,
          INTO_PLAN,
          "  const free = cloneFolderFor(name, home, (path) => deps.taken(path));\n  const plan = free === null ? null : { adopt: null, recorded: null, free };"
        ),
        capabilitiesText
      ],
      walkOwnFolder: [
        edit(
          setupText,
          WALK_PLAN,
          '  const free = cloneFolderFor(run.join.name, deps.home(), (path) => deps.taken(path));\n  const plan = free === null ? null : { adopt: null, recorded: null, free };'
        ),
        capabilitiesText
      ]
    };
    for (const [name, [s, c]] of Object.entries(broken)) {
      expect(oneRuleProblems(s, c).length, name).toBeGreaterThan(0);
    }
    const commentedSetup = edit(setupText, GUARD, `  // A comment beside the guard changes nothing.\n${GUARD}`);
    const commentedCapabilities = edit(capabilitiesText, READER, `    // A comment beside the reader changes nothing.\n${READER}`);
    expect(oneRuleProblems(commentedSetup, commentedCapabilities)).toEqual([]);
  });
});
