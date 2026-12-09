/**
 * Phase 379.6: a second join after Leave clones a fresh copy rather than adopt
 * one another share holds (build/p3796/SPEC.md D1 to D8, §6 rows AD1 to AD8).
 * Every title begins with its row id.
 *
 * THE WORLD, p3792-into's: one fresh home per case; a bare repository with one
 * commit made with the SYSTEM git (no config of his or of the system read);
 * the clone engine a fake with the engine's contract (`./bare-repo.ts`) that
 * clones it; the session core a recorder; and REAL: `../setup.ts`'s walk, the
 * one folder rule, `../folder.ts`'s question and its `ensureSharedFolder`,
 * every file call through `../disk.ts`, and the adoption check, which asks git
 * for a folder's origin (wrapped, so every folder git runs in is recorded).
 * Share A is the FIRST join's (`memberShareIdOf('aaaaaaaaaaaaaaaa')`), share B
 * this one's (`memberShareIdOf('0123456789abcdef')`). The logger is a recorder.
 *
 * WHAT THESE HOLD, each red if its clause is taken out:
 *
 * - AD1 the question over every shape of `.tortie-shared`, driven beside
 *   `ensureSharedFolder` on a twin folder: they agree on every row, the truth
 *   table is the parent's (yes for absent, `B\n`, `B` and a project reached
 *   through a link), nothing under the project or outside it moves (mtimes
 *   included), a FIFO answers at once, a null share admits only absent, and a
 *   malformed share admits nothing.
 * - AD2 it never throws, answers false and logs nothing for a path that names
 *   no project folder.
 * - AD3 the plan asks `admits` only after `holdsClone`, and Into names `~/p1-2`
 *   alone over a `~/p1` holding any `.tortie-shared`.
 * - AD4 the re-join: Into `~/p1-2`, one clone into `~/p1-2`, git never run in
 *   `~/p1`, Start ONE session there, `~/p1` byte for byte as planted, one log
 *   line with no path; and per shape, adopted or cloned beside it.
 * - AD5 the recorded folder another share holds is passed over too.
 * - AD6 the Code row's folder is always the one Into named.
 * - AD7 a join stuck before this phase chooses again once; a started one never.
 * - AD8 the rule as written, read with the TypeScript parser, each clause
 *   asked again over an in-memory copy with it broken, red beside a comment.
 *   MOVED BY PHASE 383 (build/p383/SPEC.md D1, D3, D4, D7): the shape is asked
 *   in `../copies.ts`'s `readCandidate` before any git, and the done row's
 *   keep is `codeKept`'s.
 *
 * Every path and name is invented; nothing reaches past this file's scratch
 * folder; no agent runs.
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  chmodSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  rmSync,
  rmdirSync,
  symlinkSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';

import type { SharedSetupRow } from '@shared/ipc/sharing';
import { FakeCloner, FakeCore, waitUntil, worldMaker } from './bare-repo';

const hoisted = vi.hoisted(() => ({
  userData: '',
  lines: [] as Array<{ level: string; msg: string; rest: unknown[] }>,
  gitIn: [] as string[]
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

// The real git runner, wrapped: every folder git is run in is recorded (D3: never one another share holds).
vi.mock('../../git/exec', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../git/exec')>();
  return {
    ...real,
    runGit: (...args: Parameters<typeof real.runGit>) => {
      hoisted.gitIn.push(args[0]);
      return real.runGit(...args);
    }
  };
});

const SCRATCH = mkdtempSync(join(tmpdir(), 'p3796-rejoin-'));
hoisted.userData = join(SCRATCH, 'userData');
mkdirSync(hoisted.userData, { recursive: true });

process.env['GIT_CONFIG_NOSYSTEM'] = '1';
process.env['GIT_CONFIG_GLOBAL'] = '/dev/null';
const GIT_ENV = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, args: string[]): string =>
  execFileSync('git', args, { cwd, env: GIT_ENV, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

const setup = await import('../setup');
const folderMod = await import('../folder');
const stateFiles = await import('../state-files');
const storeMod = await import('../store');

type SetupDeps = import('../setup').SetupDeps;
type TreeFile = import('../state-files').TreeFile;

/** Paths this file made unreadable, given back their modes before the scratch folder is removed. */
const locked: string[] = [];

afterEach(() => {
  setup.resetSetupForTests();
});

afterAll(() => {
  for (const p of locked) {
    try {
      chmodSync(p, 0o755);
    } catch {
      // gone, or never made
    }
  }
  rmSync(SCRATCH, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Fixtures: every path and name invented
// ---------------------------------------------------------------------------

const FIRST_JOIN = 'aaaaaaaaaaaaaaaa';
const JOIN_ID = '0123456789abcdef';
const SHARE_A = setup.memberShareIdOf(FIRST_JOIN);
const SHARE_B = setup.memberShareIdOf(JOIN_ID);
const REMOTE = 'https://example.invalid/someone/p1.git';
const HIS_MEMBER = stateFiles.memberIdOf('his-door-signing-key');
const PASSED_OVER = 'the setup passed over a copy another share holds';

function treeOf(name: string): { tip: string; files: TreeFile[] } {
  return {
    tip: 'a'.repeat(40),
    files: [
      { path: 'state/project.json', text: stateFiles.projectText({ branch: 'main', member: HIS_MEMBER, name, remote: REMOTE }) },
      { path: 'rules/a.md', text: 'one\n' }
    ]
  };
}

/** A fresh home and bare repository for one case. */
const makeWorld = worldMaker(SCRATCH, git);

const until = (test: () => boolean, ms = 15_000): Promise<void> => waitUntil(test, ms);

const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Every entry under a folder, the folder itself and `.git` included: its kind,
 * its mode, its mtime, a file's bytes' sha256 and a link's target. A folder or
 * a file this user cannot read is recorded as such, never entered.
 */
function snapshot(dir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const entry = (p: string, r: string): void => {
    const st = lstatSync(p);
    const base = `${(st.mode & 0o7777).toString(8)}:${String(st.mtimeMs)}`;
    if (st.isSymbolicLink()) {
      out[r] = `link:${base}:${readlinkSync(p)}`;
    } else if (st.isDirectory()) {
      out[r] = `dir:${base}`;
      let names: string[];
      try {
        names = readdirSync(p).sort();
      } catch {
        out[r] = `dir:${base}:unreadable`;
        return;
      }
      for (const name of names) entry(join(p, name), `${r}/${name}`);
    } else if (st.isFile()) {
      let sum = 'unreadable';
      try {
        sum = createHash('sha256').update(readFileSync(p)).digest('hex');
      } catch {
        // mode 000
      }
      out[r] = `file:${base}:${sum}`;
    } else {
      out[r] = `other:${base}`;
    }
  };
  entry(dir, '.');
  return out;
}

/** A clone of the share's remote at `<home>/<at>`, its origin the share's https remote. */
function cloneAt(w: { home: string; bare: string }, at: string): string {
  const p = join(w.home, at);
  git(w.home, ['clone', '--quiet', w.bare, p]);
  git(p, ['remote', 'set-url', 'origin', REMOTE]);
  return p;
}

/** `<home>/<at>` a clone of the remote whose shared folder the coordinator of `share` made, as at the parent's Leave. */
function plantCopy(w: { home: string; bare: string }, at: string, share: string): string {
  const p = cloneAt(w, at);
  const made = folderMod.ensureSharedFolder(p, share);
  if (!made.ok) throw new Error(`could not plant: ${made.sentence}`);
  return p;
}

// ---------------------------------------------------------------------------
// The shapes of `.tortie-shared` (§0.1 B, and four more)
// ---------------------------------------------------------------------------

const SHAPES = [
  'absent',
  'thisShare',
  'thisShareNoNewline',
  'otherShare',
  'empty',
  'unreadableMarker',
  'over64',
  'thisShareTwoNewlines',
  'thisShareTrailingSpace',
  'thisShareUpper',
  'markerLink',
  'markerFolder',
  'markerFifo',
  'noMarker',
  'sharedLink',
  'sharedFile',
  'sharedFifo',
  'sharedUnreadable',
  'hubMarker',
  'thisShareCrlf',
  'exactly64',
  'thisShareBom',
  'projectLink'
] as const;
type Shape = (typeof SHAPES)[number];

/** The parent's acceptance (§0.1 B): the shapes `ensureSharedFolder` takes for share B. */
const ADMITTED: readonly Shape[] = ['absent', 'thisShare', 'thisShareNoNewline', 'projectLink'];
/** The shapes that cannot exist before Join (the join's own share's marker, §0.1 item 5). */
const AFTER_JOIN_ONLY: readonly Shape[] = ['thisShare', 'thisShareNoNewline', 'projectLink'];

/**
 * Plant `shape` at `project/.tortie-shared` (or, for `projectLink`, make
 * `project` itself a link to a folder holding this share's marker, `target`
 * being that folder, already made). `outside` is a folder beside it.
 */
/**
 * A fresh world whose `~/p1` is a clone of the remote holding `shape` (for
 * `projectLink`, a link to such a clone outside the home, its marker share B's),
 * with an `outside` folder beside the home: AD4's and AD6's one plant.
 */
function worldWithShapeAtP1(shape: Shape): { w: ReturnType<typeof makeWorld>; outside: string; p1: string } {
  const w = makeWorld();
  const outside = join(w.root, 'outside');
  mkdirSync(outside);
  const p1 = join(w.home, 'p1');
  if (shape === 'projectLink') {
    const kept = join(outside, 'kept-p1');
    git(outside, ['clone', '--quiet', w.bare, kept]);
    git(kept, ['remote', 'set-url', 'origin', REMOTE]);
    mkdirSync(join(kept, '.tortie-shared'));
    writeFileSync(join(kept, '.tortie-shared', '.tortie'), `${SHARE_B}\n`);
    symlinkSync(kept, p1);
  } else {
    cloneAt(w, 'p1');
    plantShape(p1, shape, outside);
  }
  return { w, outside, p1 };
}

function plantShape(project: string, shape: Shape, outside: string): void {
  const s = join(project, '.tortie-shared');
  const m = join(s, '.tortie');
  const dir = (): void => mkdirSync(s);
  switch (shape) {
    case 'absent':
      return;
    case 'thisShare':
      dir();
      writeFileSync(m, `${SHARE_B}\n`);
      return;
    case 'thisShareNoNewline':
      dir();
      writeFileSync(m, SHARE_B);
      return;
    case 'otherShare':
      dir();
      writeFileSync(m, `${SHARE_A}\n`);
      return;
    case 'empty':
      dir();
      writeFileSync(m, '');
      return;
    case 'unreadableMarker':
      dir();
      writeFileSync(m, `${SHARE_B}\n`);
      chmodSync(m, 0o000);
      locked.push(m);
      return;
    case 'over64':
      dir();
      writeFileSync(m, `${SHARE_B}\n${'x'.repeat(40)}`);
      return;
    case 'thisShareTwoNewlines':
      dir();
      writeFileSync(m, `${SHARE_B}\n\n`);
      return;
    case 'thisShareTrailingSpace':
      dir();
      writeFileSync(m, `${SHARE_B} \n`);
      return;
    case 'thisShareUpper':
      dir();
      writeFileSync(m, `${SHARE_B.toUpperCase()}\n`);
      return;
    case 'markerLink':
      dir();
      writeFileSync(join(outside, 'marker'), `${SHARE_B}\n`);
      symlinkSync(join(outside, 'marker'), m);
      return;
    case 'markerFolder':
      dir();
      mkdirSync(m);
      return;
    case 'markerFifo':
      dir();
      execFileSync('/usr/bin/mkfifo', [m]);
      return;
    case 'noMarker':
      dir();
      return;
    case 'sharedLink':
      mkdirSync(join(outside, 'shared'));
      writeFileSync(join(outside, 'shared', '.tortie'), `${SHARE_B}\n`);
      symlinkSync(join(outside, 'shared'), s);
      return;
    case 'sharedFile':
      writeFileSync(s, `${SHARE_B}\n`);
      return;
    case 'sharedFifo':
      execFileSync('/usr/bin/mkfifo', [s]);
      return;
    case 'sharedUnreadable':
      dir();
      writeFileSync(m, `${SHARE_B}\n`);
      chmodSync(s, 0o000);
      locked.push(s);
      return;
    case 'hubMarker':
      // A well-formed id that is no member's, as a hub's marker is.
      dir();
      writeFileSync(m, `${'f'.repeat(32)}\n`);
      return;
    case 'thisShareCrlf':
      dir();
      writeFileSync(m, `${SHARE_B}\r\n`);
      return;
    case 'exactly64':
      dir();
      writeFileSync(m, `${SHARE_B}\n${'x'.repeat(31)}`);
      return;
    case 'thisShareBom':
      dir();
      writeFileSync(m, `﻿${SHARE_B}\n`);
      return;
    case 'projectLink': {
      // The project itself a link to a folder holding this share's marker: both read it where it really is.
      const real = join(outside, 'real-project');
      mkdirSync(join(real, '.tortie-shared'), { recursive: true });
      writeFileSync(join(real, '.tortie-shared', '.tortie'), `${SHARE_B}\n`);
      rmdirSync(project);
      symlinkSync(real, project);
      return;
    }
  }
}

/** Give a planted shape back the modes it was locked with, so a later reader can list it. */
function unlock(project: string): void {
  for (const p of [join(project, '.tortie-shared'), join(project, '.tortie-shared', '.tortie')]) {
    try {
      if ((lstatSync(p).mode & 0o777) === 0) chmodSync(p, 0o755);
    } catch {
      // absent, or not a file
    }
  }
}

let cells = 0;

/** A fresh project and outside folder with `shape` planted. */
function plantedProject(shape: Shape): { project: string; outside: string } {
  cells += 1;
  const root = join(SCRATCH, `s${String(cells)}-${shape}`);
  const project = join(root, 'project');
  const outside = join(root, 'outside');
  mkdirSync(project, { recursive: true });
  mkdirSync(outside);
  plantShape(project, shape, outside);
  return { project, outside };
}

// ---------------------------------------------------------------------------
// AD1, AD2: the question itself
// ---------------------------------------------------------------------------

describe('AD1: the question over every shape agrees with ensureSharedFolder and writes nothing', () => {
  for (const shape of SHAPES) {
    const admitted = ADMITTED.includes(shape);
    it(`AD1 ${shape}: ${admitted ? 'yes' : 'no'} for this share, as ensureSharedFolder ${admitted ? 'takes' : 'refuses'} it`, () => {
      const { project, outside } = plantedProject(shape);
      const projectBefore = snapshot(project);
      const outsideBefore = snapshot(outside);
      const t0 = performance.now();
      const yes = folderMod.sharedFolderAdmits(project, SHARE_B);
      const ms = performance.now() - t0;
      // A null share (Into, before Join) admits nothing there alone; a malformed share admits nothing.
      const none = folderMod.sharedFolderAdmits(project, null);
      const malformed = ['x', SHARE_B.toUpperCase(), SHARE_B.slice(0, 31), `${SHARE_B}a`].map((id) => folderMod.sharedFolderAdmits(project, id));
      expect(snapshot(project)).toEqual(projectBefore);
      expect(snapshot(outside)).toEqual(outsideBefore);
      expect(ms).toBeLessThan(1_000);
      expect(yes).toBe(admitted);
      expect(none).toBe(shape === 'absent');
      expect(malformed).toEqual([false, false, false, false]);
      // The same shape on a twin folder, driven through the coordinator's own call.
      const twin = plantedProject(shape);
      const twinOutside = shape === 'projectLink' ? null : snapshot(twin.outside);
      const made = folderMod.ensureSharedFolder(twin.project, SHARE_B);
      expect(made.ok).toBe(yes);
      if (twinOutside !== null) expect(snapshot(twin.outside)).toEqual(twinOutside);
      unlock(project);
      unlock(twin.project);
    });
  }
});

describe('AD2: the question never throws, and logs nothing', () => {
  it('AD2 a path that names no project folder: false, no throw, nothing logged', () => {
    const root = join(SCRATCH, 'ad2');
    mkdirSync(root);
    const file = join(root, 'a-file');
    writeFileSync(file, 'x\n');
    symlinkSync(join(root, 'loop-b'), join(root, 'loop-a'));
    symlinkSync(join(root, 'loop-a'), join(root, 'loop-b'));
    const before = hoisted.lines.length;
    const asked: unknown[] = ['', 'relative/p1', join(root, 'missing'), file, join(root, 'loop-a'), `${root}/a\u0000b`, 42, String(42), null, undefined];
    for (const project of asked) {
      for (const share of [SHARE_B, null]) {
        expect(() => folderMod.sharedFolderAdmits(project as string, share)).not.toThrow();
        expect(folderMod.sharedFolderAdmits(project as string, share), String(project)).toBe(false);
      }
    }
    // A share that is not a string at all.
    expect(folderMod.sharedFolderAdmits(root, 7 as unknown as string)).toBe(false);
    expect(hoisted.lines.length).toBe(before);
  });

  it('AD2 a project folder the window cannot open: false where ensureSharedFolder refuses, no throw, nothing logged', () => {
    const root = join(SCRATCH, 'ad2-window');
    mkdirSync(root);
    // A project folder of mode 000: its place resolves, its window cannot open.
    const shut = join(root, 'shut');
    mkdirSync(shut);
    chmodSync(shut, 0o000);
    locked.push(shut);
    // A project asked once (its place kept, as `./disk.ts` keeps every place), then swapped for a link to a folder
    // holding this share's marker: the window opens the kept real path through no link and refuses.
    const swapped = join(root, 'swapped');
    mkdirSync(swapped);
    const elsewhere = join(root, 'elsewhere');
    mkdirSync(join(elsewhere, '.tortie-shared'), { recursive: true });
    writeFileSync(join(elsewhere, '.tortie-shared', '.tortie'), `${SHARE_B}\n`);
    const before = hoisted.lines.length;
    expect(folderMod.sharedFolderAdmits(swapped, SHARE_B)).toBe(true);
    rmdirSync(swapped);
    symlinkSync(elsewhere, swapped);
    const elsewhereBefore = snapshot(elsewhere);
    for (const project of [shut, swapped]) {
      expect(() => folderMod.sharedFolderAdmits(project, SHARE_B)).not.toThrow();
      expect(folderMod.sharedFolderAdmits(project, SHARE_B), project).toBe(false);
      expect(folderMod.sharedFolderAdmits(project, null), project).toBe(false);
    }
    expect(snapshot(elsewhere)).toEqual(elsewhereBefore);
    expect(hoisted.lines.length).toBe(before);
    // The coordinator's own call refuses both, as the question says.
    expect(folderMod.ensureSharedFolder(shut, SHARE_B).ok).toBe(false);
    expect(folderMod.ensureSharedFolder(swapped, SHARE_B).ok).toBe(false);
    expect(snapshot(elsewhere)).toEqual(elsewhereBefore);
    chmodSync(shut, 0o755);
  });
});

// ---------------------------------------------------------------------------
// AD3: the plan and Into
// ---------------------------------------------------------------------------

describe('AD3: the plan asks admits after holdsClone, and Into names the fresh folder alone', () => {
  it('AD3 the plan, asked directly: admits false drops the candidate, and is asked only of a folder that holds its own .git', () => {
    const home = '/Users/someone';
    const order: string[] = [];
    const ask = (holds: boolean, admits: boolean) => ({
      taken: (p: string) => p === `${home}/p1`,
      holdsClone: (p: string) => {
        order.push(`holdsClone ${p}`);
        return holds && p === `${home}/p1`;
      },
      admits: (p: string) => {
        order.push(`admits ${p}`);
        return admits;
      }
    });
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: `${home}/p1-2` }, ask(true, false))).toEqual({
      adopt: null,
      recorded: `${home}/p1-2`,
      free: `${home}/p1-2`
    });
    expect(order).toEqual([`holdsClone ${home}/p1`, `admits ${home}/p1`]);
    order.length = 0;
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: `${home}/p1-2` }, ask(true, true))?.adopt).toBe(`${home}/p1`);
    order.length = 0;
    expect(setup.cloneFolderPlan({ name: 'p1', home, remote: null, recorded: null }, ask(false, true))?.adopt).toBeNull();
    expect(order).toEqual([`holdsClone ${home}/p1`]);
  });

  it('AD3 Into over the first join’s copy names ~/p1-2 alone; over a clone with no shared folder, 379.2’s two', () => {
    const w = makeWorld();
    plantCopy(w, 'p1', SHARE_A);
    expect(setup.intoOf('p1', w.home)).toEqual({ folder: '~/p1-2', existing: null });
    const w2 = makeWorld();
    cloneAt(w2, 'p1');
    expect(setup.intoOf('p1', w2.home)).toEqual({ folder: '~/p1-2', existing: '~/p1' });
  });

  it('AD3 Into over every shape at ~/p1 (a clone of the remote): existing only when it holds no shared folder', () => {
    const w = makeWorld();
    for (const shape of SHAPES) {
      const home = join(w.root, `into-${shape}`);
      mkdirSync(home);
      const outside = join(w.root, `into-${shape}-outside`);
      mkdirSync(outside);
      const p1 = join(home, 'p1');
      if (shape === 'projectLink') {
        // ~/p1 a link to a clone of the remote holding this share's marker.
        const kept = join(outside, 'kept-p1');
        git(outside, ['clone', '--quiet', w.bare, kept]);
        mkdirSync(join(kept, '.tortie-shared'));
        writeFileSync(join(kept, '.tortie-shared', '.tortie'), `${SHARE_B}\n`);
        symlinkSync(kept, p1);
      } else {
        git(home, ['clone', '--quiet', w.bare, p1]);
        plantShape(p1, shape, outside);
      }
      expect(setup.intoOf('p1', home), shape).toEqual({ folder: '~/p1-2', existing: shape === 'absent' ? '~/p1' : null });
      unlock(p1);
    }
  });
});

// ---------------------------------------------------------------------------
// Driving the shipping setup
// ---------------------------------------------------------------------------

interface Drive {
  cloner: FakeCloner;
  core: FakeCore;
  record: { setup: unknown; clone: string };
  states: string[];
}

function depsFor(w: { root: string; home: string; bare: string }, name: string, d: Drive): Partial<SetupDeps> {
  return {
    now: () => Date.now(),
    home: () => w.home,
    join: (id) => (id === JOIN_ID ? { id, from: 'mac', name, joinedAt: 1_800_000_000_000, clone: d.record.clone, setup: d.record.setup } : null),
    joinIds: () => [JOIN_ID],
    saveJoin: (_id, change) => {
      const block = storeMod.sharedOrchestratorOf({ clone: change.clone ?? d.record.clone, give: 'read', setup: change.setup, keysGen: 0 });
      if (block === null) return false;
      d.record.setup = block.setup;
      d.record.clone = block.clone;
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
    records: { read: () => ({ rows: {}, sealKnown: true }), write: () => true },
    acceptedPath: (id) => join(w.root, 'accepted', `${id}.json`),
    report: () => undefined,
    cloneReady: () => undefined,
    onPulled: () => () => undefined,
    onLeft: () => () => undefined,
    onSettings: () => () => undefined
  };
}

/** Begin (or, over a saved record, relaunch) the setup and wait for its Code row to settle. */
async function drive(w: { root: string; home: string; bare: string }, name: string, record?: { setup: unknown; clone: string }): Promise<Drive & { code: SharedSetupRow }> {
  const d: Drive = {
    cloner: new FakeCloner(w.bare, git),
    core: new FakeCore(),
    record: record ?? { setup: null, clone: storeMod.cloneFolderFor(name, w.home) ?? join(w.home, 'unnamed') },
    states: []
  };
  setup.configureSetup(depsFor(w, name, d));
  setup.onSetup((s) => {
    const state = s.rows.find((r) => r.id === 'code')?.state;
    if (state !== undefined && d.states[d.states.length - 1] !== state) d.states.push(state);
  });
  setup.beginSetup(JOIN_ID);
  const codeRow = (): SharedSetupRow | undefined => setup.setupFor(JOIN_ID)?.rows.find((r) => r.id === 'code');
  await until(() => {
    const s = codeRow()?.state;
    return s === 'done' || s === 'failed';
  });
  await until(() => setup.setupFor(JOIN_ID)?.ready === true || codeRow()?.state === 'failed');
  const code = codeRow();
  if (code === undefined) throw new Error('no Code row');
  return { ...d, code };
}

async function start(): Promise<unknown> {
  const review = setup.review(JOIN_ID);
  return setup.startOrchestrator({ joinId: JOIN_ID, versionRead: review?.version ?? '', namesRead: [], lineRead: null });
}

function passedOverLines(): Array<{ level: string; msg: string; rest: unknown[] }> {
  return hoisted.lines.filter((l) => l.msg === PASSED_OVER);
}

// ---------------------------------------------------------------------------
// AD4: the re-join, driven
// ---------------------------------------------------------------------------

describe('AD4: a second join after Leave clones a fresh copy and leaves the first as it was', () => {
  it('AD4 the re-join: Into ~/p1-2, one clone there, git never in ~/p1, Start one session there, ~/p1 untouched, one log line', async () => {
    const w = makeWorld();
    const p1 = plantCopy(w, 'p1', SHARE_A);
    const before = snapshot(p1);
    expect(setup.intoOf('p1', w.home)).toEqual({ folder: '~/p1-2', existing: null });
    hoisted.gitIn.length = 0;
    const linesBefore = passedOverLines().length;
    const got = await drive(w, 'p1');
    expect(got.code).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    expect(got.core.added).toEqual([]);
    expect(hoisted.gitIn.filter((f) => f === p1 || f.startsWith(`${p1}/`))).toEqual([]);
    const answer = await start();
    expect(answer).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(got.core.created.map((c) => [c.name, c.projectPath])).toEqual([['orchestrator', join(w.home, 'p1-2')]]);
    expect(readFileSync(join(w.home, 'p1-2', '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE_B}\n`);
    expect(readFileSync(join(p1, '.tortie-shared', '.tortie'), 'utf8')).toBe(`${SHARE_A}\n`);
    expect(snapshot(p1)).toEqual(before);
    const said = passedOverLines().slice(linesBefore);
    expect(said).toHaveLength(1);
    expect(said[0]).toMatchObject({ level: 'info', rest: [] });
    expect(JSON.stringify(hoisted.lines)).not.toContain(w.home);
    expect(readdirSync(w.home).sort()).toEqual(['p1', 'p1-2']);
  });

  for (const shape of SHAPES) {
    const adopts = ADMITTED.includes(shape);
    it(`AD4 ${shape} at ~/p1 (a clone of the remote): ${adopts ? 'adopted, nothing cloned' : 'passed over, ~/p1-2 cloned, ~/p1 untouched'}`, async () => {
      const { w, outside, p1 } = worldWithShapeAtP1(shape);
      const before = snapshot(p1);
      const outsideBefore = snapshot(outside);
      hoisted.gitIn.length = 0;
      const got = await drive(w, 'p1');
      expect(got.code).toMatchObject({ state: 'done', detail: adopts ? '~/p1' : '~/p1-2' });
      expect(got.cloner.starts.map((s) => s.name)).toEqual(adopts ? [] : ['p1-2']);
      if (!adopts) expect(hoisted.gitIn.filter((f) => f === p1 || f.startsWith(`${p1}/`))).toEqual([]);
      expect(snapshot(p1)).toEqual(before);
      expect(snapshot(outside)).toEqual(outsideBefore);
      unlock(p1);
    });
  }
});

// ---------------------------------------------------------------------------
// AD5: the recorded branch
// ---------------------------------------------------------------------------

describe('AD5: the recorded folder another share holds is passed over too', () => {
  it('AD5 no ~/p1, the recorded ~/p1-2 the first join’s: the code goes into ~/p1, ~/p1-2 untouched, git never in it', async () => {
    const w = makeWorld();
    const p12 = plantCopy(w, 'p1-2', SHARE_A);
    const before = snapshot(p12);
    hoisted.gitIn.length = 0;
    const got = await drive(w, 'p1', { setup: null, clone: p12 });
    expect(got.code).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1']);
    expect(hoisted.gitIn.filter((f) => f === p12 || f.startsWith(`${p12}/`))).toEqual([]);
    expect(snapshot(p12)).toEqual(before);
  });

  it('AD5 the recorded ~/p1-2 holding this share’s marker is adopted, as at the parent', async () => {
    const w = makeWorld();
    const p12 = plantCopy(w, 'p1-2', SHARE_B);
    const got = await drive(w, 'p1', { setup: null, clone: p12 });
    expect(got.code).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(got.cloner.starts).toEqual([]);
    expect(got.core.added).toEqual([p12]);
  });
});

// ---------------------------------------------------------------------------
// AD6: Into and the Code row agree
// ---------------------------------------------------------------------------

describe('AD6: the Code row’s folder is always the one Into named', () => {
  for (const shape of SHAPES) {
    const reachable = !AFTER_JOIN_ONLY.includes(shape);
    it(`AD6 ${shape}${reachable ? '' : ' (cannot exist before Join: the setup alone)'}`, async () => {
      const { w, p1 } = worldWithShapeAtP1(shape);
      const into = setup.intoOf('p1', w.home);
      const got = await drive(w, 'p1');
      const adopted = got.cloner.starts.length === 0;
      if (reachable) {
        expect(into).not.toBeNull();
        expect(adopted ? into?.existing : into?.folder).toBe(got.code.detail);
        expect(into?.existing ?? null).toBe(adopted ? '~/p1' : null);
      } else {
        // The join's own marker before Join cannot be: Into names ~/p1-2 alone, and the setup, which knows the share, adopts.
        expect(adopted).toBe(true);
        expect(got.code.detail).toBe('~/p1');
      }
      unlock(p1);
    });
  }
});

// ---------------------------------------------------------------------------
// AD7: the stuck join heals once
// ---------------------------------------------------------------------------

describe('AD7: a join stuck in another share’s copy chooses again once, before Start only', () => {
  /** The record a 0.120.0 to 0.122.0 setup left: Code done in ~/p1, which then holds the first join's marker. */
  async function stuckRecord(w: { root: string; home: string; bare: string }, started: boolean): Promise<{ record: { setup: unknown; clone: string }; p1: string }> {
    const p1 = cloneAt(w, 'p1');
    // The setup adopts ~/p1 while it holds no shared folder: its record says Code done ~/p1.
    const first = await drive(w, 'p1');
    expect(first.code).toMatchObject({ state: 'done', detail: '~/p1' });
    if (started) expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    setup.resetSetupForTests();
    // ~/p1 now holds the FIRST join's shared folder, as it did at 0.120.0 to 0.122.0 when this join adopted it.
    rmSync(join(p1, '.tortie-shared'), { recursive: true, force: true });
    const made = folderMod.ensureSharedFolder(p1, SHARE_A);
    if (!made.ok) throw new Error(made.sentence);
    return { record: first.record, p1 };
  }

  it('AD7 not started: the relaunch clones ~/p1-2 once, five passes and a second relaunch clone nothing, Start makes one session there', async () => {
    const w = makeWorld();
    const { record, p1 } = await stuckRecord(w, false);
    expect((record.setup as { folder: string; started: boolean }).folder).toBe(p1);
    expect((record.setup as { started: boolean }).started).toBe(false);
    const before = snapshot(p1);
    const got = await drive(w, 'p1', record);
    expect(got.code).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(got.states).toContain('running');
    expect(got.states[got.states.length - 1]).toBe('done');
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    for (let i = 0; i < 5; i += 1) {
      setup.noteSetupMoved(JOIN_ID);
      await pause(60);
    }
    expect(got.cloner.starts.map((s) => s.name)).toEqual(['p1-2']);
    setup.resetSetupForTests();
    const again = await drive(w, 'p1', got.record);
    expect(again.code).toMatchObject({ state: 'done', detail: '~/p1-2' });
    expect(again.cloner.starts).toEqual([]);
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(again.core.created.map((c) => c.projectPath)).toEqual([join(w.home, 'p1-2')]);
    expect(snapshot(p1)).toEqual(before);
  });

  it('AD7 started: the Code row keeps ~/p1, nothing is cloned, Start answers the session it has', async () => {
    const w = makeWorld();
    const { record, p1 } = await stuckRecord(w, true);
    expect((record.setup as { started: boolean }).started).toBe(true);
    const before = snapshot(p1);
    const got = await drive(w, 'p1', record);
    expect(got.code).toMatchObject({ state: 'done', detail: '~/p1' });
    expect(got.cloner.starts).toEqual([]);
    expect(await start()).toEqual({ ok: true, sessionId: 'local-1', sentence: null });
    expect(got.core.created).toEqual([]);
    expect(snapshot(p1)).toEqual(before);
  });
});

// ---------------------------------------------------------------------------
// AD8: the one rule, read with the TypeScript parser
// ---------------------------------------------------------------------------

const SETUP = join(__dirname, '..', 'setup.ts');
const FOLDER = join(__dirname, '..', 'folder.ts');
const COPIES = join(__dirname, '..', 'copies.ts');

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

function calleeOf(c: ts.CallExpression): string | null {
  if (ts.isIdentifier(c.expression)) return c.expression.text;
  if (ts.isPropertyAccessExpression(c.expression)) return c.expression.name.text;
  return null;
}

function enclosingFunction(n: ts.Node): string | null {
  for (let at: ts.Node | undefined = n.parent; at !== undefined; at = at.parent) {
    if (ts.isFunctionDeclaration(at)) return at.name?.text ?? null;
  }
  return null;
}

function isCallTo(n: ts.Node, name: string): boolean {
  let at = n;
  while (ts.isParenthesizedExpression(at) || ts.isAwaitExpression(at)) at = at.expression;
  return ts.isCallExpression(at) && calleeOf(at) === name;
}

/**
 * AD8's rule, as problems. MOVED BY PHASE 383 (build/p383/SPEC.md D1, D3, D4,
 * D7): the walk reads its candidates through `../copies.ts`'s `readCandidate`,
 * which asks `../folder.ts`'s `sharedFolderShape` (what `sharedFolderAdmits`
 * now reads through) BEFORE any git, so the recorded folder's ask moved there;
 * the done row's keep moved into `codeKept`, which also asks the person's
 * choice.
 */
function ruleProblems(setupText: string, folderText: string, copiesText: string): string[] {
  const problems: string[] = [];
  const sf = parse('setup.ts', setupText);
  const asks = all(sf, ts.isCallExpression).filter((c) => calleeOf(c) === 'sharedFolderAdmits');
  const where = asks.map((c) => enclosingFunction(c)).sort();
  if (JSON.stringify(where) !== JSON.stringify(['codeKept', 'intoOf'])) problems.push(`sharedFolderAdmits( is asked in ${JSON.stringify(where)}`);
  for (const c of asks) {
    const fn = enclosingFunction(c);
    const second = c.arguments[1];
    if (fn === 'intoOf' && second?.kind !== ts.SyntaxKind.NullKeyword) problems.push('intoOf asks with a share');
    if (fn === 'codeKept' && second?.getText(sf) !== 'memberShareIdOf(run.joinId)') problems.push(`${String(fn)} asks of another share`);
  }
  // After Join every candidate is read with this join's own share (wantAfterJoin).
  const wantFn = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'wantAfterJoin');
  const shareProp = wantFn === undefined ? undefined : all(wantFn, ts.isPropertyAssignment).find((p) => ts.isIdentifier(p.name) && p.name.text === 'shareId');
  if (shareProp === undefined || shareProp.initializer.getText(sf) !== 'memberShareIdOf(run.joinId)') problems.push('the walk reads its candidates with another share');
  // The plan: adopt is `holdsClone(bare) && admits(bare) ? bare : null`, in that order.
  const plan = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'cloneFolderPlan');
  const adopt = plan === undefined ? undefined : all(plan, ts.isPropertyAssignment).find((p) => ts.isIdentifier(p.name) && p.name.text === 'adopt');
  const test = adopt !== undefined && ts.isConditionalExpression(adopt.initializer) ? adopt.initializer.condition : undefined;
  if (
    test === undefined ||
    !ts.isBinaryExpression(test) ||
    test.operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken ||
    !isCallTo(test.left, 'holdsClone') ||
    !isCallTo(test.right, 'admits')
  ) {
    problems.push('the plan’s adopt is not holdsClone(bare) && admits(bare)');
  }
  // copies.ts readCandidate: the shared folder's shape, for the wanted share, is asked before every git ask.
  const cf = parse('copies.ts', copiesText);
  const read = all(cf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'readCandidate');
  const calls = read === undefined ? [] : all(read, ts.isCallExpression);
  const shape = calls.filter((c) => calleeOf(c) === 'sharedFolderShape');
  const gits = calls.filter((c) => ['isCloneOf', 'originName', 'copyState'].includes(calleeOf(c) ?? ''));
  if (shape.length !== 1) problems.push(`readCandidate asks sharedFolderShape ${String(shape.length)} times, not once`);
  else {
    if (shape[0]?.arguments[1]?.getText(cf) !== 'want.shareId') problems.push('readCandidate asks the shape of another share');
    if (gits.length === 0) problems.push('readCandidate asks git nothing');
    for (const g of gits) if ((shape[0]?.getStart(cf) ?? 0) > g.getStart(cf)) problems.push('readCandidate asks git before the shape');
  }
  // codeKept: the done row's keep holds `run.started || (sharedFolderAdmits(…) && …)`.
  const kept = all(sf, ts.isFunctionDeclaration).find((f) => f.name?.text === 'codeKept');
  const ors = kept === undefined ? [] : all(kept, ts.isBinaryExpression).filter((b) => b.operatorToken.kind === ts.SyntaxKind.BarBarToken);
  const leftOfAnd = (n: ts.Node): ts.Node => {
    let at = n;
    while (ts.isParenthesizedExpression(at)) at = at.expression;
    return ts.isBinaryExpression(at) && at.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken ? at.left : at;
  };
  const heal = ors.find((b) => b.left.getText(sf) === 'run.started' && isCallTo(leftOfAnd(b.right), 'sharedFolderAdmits'));
  if (heal === undefined) problems.push('codeKept does not ask run.started || (sharedFolderAdmits( …)');
  // folder.ts: the question reads the marker through markerOf alone, and writes nothing; admits reads through it.
  const ff = parse('folder.ts', folderText);
  const question = all(ff, ts.isFunctionDeclaration).find((f) => f.name?.text === 'sharedFolderShape');
  const admits = all(ff, ts.isFunctionDeclaration).find((f) => f.name?.text === 'sharedFolderAdmits');
  if (question === undefined || admits === undefined) {
    problems.push('folder.ts declares no sharedFolderShape or no sharedFolderAdmits');
  } else {
    const qcalls = all(question, ts.isCallExpression).map(calleeOf);
    if (!qcalls.includes('markerOf')) problems.push('the question does not read the marker through markerOf');
    for (const banned of ['readAt', 'readSmall', 'replaceAt', 'writeNewAt', 'takeAwayAt', 'mkdir', 'takeAway']) {
      if (qcalls.includes(banned)) problems.push(`the question calls ${banned}`);
    }
    if (!all(admits, ts.isCallExpression).map(calleeOf).includes('sharedFolderShape')) problems.push('sharedFolderAdmits does not read through sharedFolderShape');
  }
  return problems;
}

function edit(text: string, from: string, to: string): string {
  const at = text.indexOf(from);
  if (at === -1) throw new Error(`the edit's anchor is not in the file: ${from.slice(0, 80)}`);
  return text.slice(0, at) + to + text.slice(at + from.length);
}

describe('AD8: the rule as written (read with the TypeScript parser)', () => {
  const setupText = readFileSync(SETUP, 'utf8');
  const folderText = readFileSync(FOLDER, 'utf8');
  const copiesText = readFileSync(COPIES, 'utf8');
  const PLAN = 'adopt: ask.holdsClone(bare) && ask.admits(bare) ? bare : null,';
  // Phase 383 moved these anchors on purpose (build/p383/SPEC.md D1, D3, D4, D7).
  const SHAPE = `      const shape = sharedFolderShape(folder, want.shareId);
      if (shape === 'other') return no('otherShare');
      if (shape === 'refused') return no('cannot');
`;
  const INTO = 'admits: (folder) => sharedFolderAdmits(folder, null)';
  const HEAL = '(run.started || (sharedFolderAdmits(run.folder, memberShareIdOf(run.joinId)) && agreesWithChoice(run)))';
  const MARKER = 'const marker = markerOf({ place, at: [SHARED_FOLDER_NAME] });';

  it('AD8 the shipping files hold the rule', () => {
    for (const anchor of [PLAN, INTO, HEAL]) expect(setupText).toContain(anchor);
    expect(copiesText).toContain(SHAPE);
    expect(folderText).toContain(MARKER);
    expect(ruleProblems(setupText, folderText, copiesText)).toEqual([]);
  });

  it('AD8 each clause broken reads red; a comment beside each reads green', () => {
    const afterGit = edit(edit(copiesText, SHAPE, ''), '      // (f) git', `${SHAPE}      // (f) git`);
    const broken: Record<string, [string, string, string]> = {
      planWithoutAdmits: [edit(setupText, PLAN, 'adopt: ask.holdsClone(bare) ? bare : null,'), folderText, copiesText],
      planAdmitsFirst: [edit(setupText, PLAN, 'adopt: ask.admits(bare) && ask.holdsClone(bare) ? bare : null,'), folderText, copiesText],
      shapeAfterGit: [setupText, folderText, afterGit],
      shapeDropped: [setupText, folderText, edit(copiesText, SHAPE, '')],
      shapeOfNoShare: [setupText, folderText, edit(copiesText, 'sharedFolderShape(folder, want.shareId)', 'sharedFolderShape(folder, null)')],
      walkOfNoShare: [edit(setupText, 'return { shareId: memberShareIdOf(run.joinId), remote, repoName: null };', 'return { shareId: null, remote, repoName: null };'), folderText, copiesText],
      intoHandedAShare: [edit(setupText, INTO, "admits: (folder) => sharedFolderAdmits(folder, memberShareIdOf('0'.repeat(16)))"), folderText, copiesText],
      healWithoutTheQuestion: [edit(setupText, HEAL, 'true'), folderText, copiesText],
      healWithoutStarted: [edit(setupText, HEAL, '(sharedFolderAdmits(run.folder, memberShareIdOf(run.joinId)) && agreesWithChoice(run))'), folderText, copiesText],
      questionReadsDirectly: [
        setupText,
        edit(folderText, MARKER, "const marker = readAt(place, [SHARED_FOLDER_NAME], SHARED_MARKER, 64)?.body.toString('utf8').trim() ?? null;"),
        copiesText
      ]
    };
    for (const [name, [s, f, c]] of Object.entries(broken)) {
      expect(ruleProblems(s, f, c).length, name).toBeGreaterThan(0);
    }
    let commented = setupText;
    for (const anchor of [PLAN, HEAL]) commented = edit(commented, anchor, `/* a comment changes nothing */ ${anchor}`);
    const commentedFolder = edit(folderText, MARKER, `// A comment beside the read changes nothing.
    ${MARKER}`);
    const commentedCopies = edit(copiesText, SHAPE, `      // A comment beside the shape changes nothing.
${SHAPE}`);
    expect(ruleProblems(commented, commentedFolder, commentedCopies)).toEqual([]);
  });
});
