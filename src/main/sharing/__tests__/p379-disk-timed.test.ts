/**
 * THE ONE DOOR TO THE DISK, AT THE WORST MOMENT (Phase 379's third fix round,
 * his ruling of 2026-12-03; rows T1 to T7). `p379-disk.test.ts` runs real
 * attacker processes, whose races land when they land; here the link is put in
 * EXACTLY between Tortie's look and its call, every time, so a row reads the
 * same on every run.
 *
 * HOW. `node:fs` and `node:fs/promises` are this file's pass-throughs: each
 * call reaches the real one, but first an ARMED hook may act as the attacker
 * would at that instant, once: it moves a folder of the project aside and puts
 * a link to a made-up home in its place, lets the call run, and puts the folder
 * back. The hook is the attacker's own: it touches only the project, and a
 * call under Tortie's trash (which the attacker cannot reach) is left alone.
 *
 *   T1  the take: the rename of a request to its claim;
 *   T2  a refusal past the 64th waiting request: its rename;
 *   T3  the sweep's removal of a stale entry;
 *   T4  a version's temp folder made in `.v`;
 *   T5  the link a version is swapped in by, made in the folder;
 *   T6  the removal of a folder taken away (the second reverify's race);
 *   T7  his rules on his Mac, `rules/phases` a link from the first touch of
 *       it to the end of the walk;
 *   T8  the project's OWN folder a link from the take on (a process confined
 *       to the project can put one there: it may empty the folder, remove it
 *       and make a link at its path, measured under sandbox-exec), with the
 *       spool after it, a version and the folder made again.
 *
 * Each row compares the home byte for byte before and after, and T7 looks for
 * the home's canary in every byte read. Each is red at the second fix round's
 * `folder.ts` (the fixer's `before/` copy) and green at this round's. Nothing
 * here starts a process or reaches past this file's scratch.
 */

import { createHash, randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

const H = vi.hoisted(() => ({
  /** The armed hook: (call name, its arguments) → whether it acted. Disarmed after it acts once. */
  hook: null as null | ((fn: string, args: unknown[]) => boolean),
  /** What the hook does once the call it acted at has run (the folder put back), or nothing. */
  after: null as null | (() => void),
  real: null as null | typeof import('node:fs'),
  acted: 0
}));

function wrap<T extends (...args: never[]) => unknown>(name: string, real: T): T {
  return ((...args: never[]) => {
    const hook = H.hook;
    if (hook !== null && hook(name, args)) {
      H.hook = null;
      H.acted += 1;
      try {
        return real(...args);
      } finally {
        H.after?.();
      }
    }
    return real(...args);
  }) as unknown as T;
}

vi.mock('node:fs', async (importOriginal) => {
  const real = await importOriginal<typeof import('node:fs')>();
  H.real = real;
  const names = ['renameSync', 'unlinkSync', 'mkdirSync', 'symlinkSync', 'openSync', 'readdirSync', 'rmdirSync'] as const;
  const out: Record<string, unknown> = { ...real, default: real };
  for (const n of names) out[n] = wrap(n, real[n] as never);
  return out;
});

vi.mock('node:fs/promises', async (importOriginal) => {
  const real = await importOriginal<typeof import('node:fs/promises')>();
  const out: Record<string, unknown> = { ...real, default: real };
  for (const n of ['unlink', 'opendir', 'lstat', 'rmdir'] as const) out[n] = wrap(`promises.${n}`, real[n] as never);
  return out;
});

const { setTrashFolderForTests, trashSettled } = await import('../disk');
const { ensureSharedFolder, materialize, readRulesFolder, serveSpool } = await import('../folder');
const { spoolAnswerText } = await import('../command');
const { claimText, memberIdOf } = await import('../state-files');

type TreeFile = import('../state-files').TreeFile;
type SpoolRequest = import('../command').SpoolRequest;

const DEVICE = memberIdOf('device-signing-key');
const CANARY = `P379R3-TIMED-${randomBytes(6).toString('hex')}`;
let scratch = '';
let trash = '';
let seq = 0;

/** The real fs, for the attacker's own moves and the row's own reads (never through the hook). */
function realFs(): typeof import('node:fs') {
  if (H.real === null) throw new Error('no real fs');
  return H.real;
}

function home(name: string): string {
  const f = realFs();
  const dir = join(scratch, `home-${name}`);
  f.mkdirSync(join(dir, '.ssh'), { recursive: true });
  f.writeFileSync(join(dir, '.ssh', 'id_0'), `-----SENTINEL ${CANARY}-----\n`);
  f.writeFileSync(join(dir, 'notes.txt'), `notes ${CANARY}\n`);
  return dir;
}

function snapshot(dir: string): Record<string, string> {
  const f = realFs();
  const out: Record<string, string> = {};
  const walk = (abs: string, rel: string): void => {
    for (const name of f.readdirSync(abs).sort()) {
      const childAbs = join(abs, name);
      const childRel = rel === '' ? name : `${rel}/${name}`;
      const st = f.lstatSync(childAbs);
      if (st.isSymbolicLink()) out[childRel] = `link:${f.readlinkSync(childAbs)}`;
      else if (st.isDirectory()) {
        out[childRel] = 'folder';
        walk(childAbs, childRel);
      } else out[childRel] = `file:${createHash('sha256').update(f.readFileSync(childAbs)).digest('hex')}`;
    }
  };
  walk(dir, '');
  return out;
}

function project(): string {
  seq += 1;
  const dir = join(scratch, `project-${String(seq)}`);
  realFs().mkdirSync(dir);
  return dir;
}

function plant(folder: string, count: number): void {
  const f = realFs();
  f.mkdirSync(folder, { recursive: true });
  for (let i = 0; i < count; i += 1) f.writeFileSync(join(folder, `f${String(i)}`), 'x');
}

function claims(tag: string, count: number): TreeFile[] {
  const files: TreeFile[] = [];
  for (let i = 0; i < count; i += 1) files.push({ path: `state/claims/k${String(i)}.json`, text: claimText({ key: `k${String(i)}`, member: DEVICE, since: i, stage: tag }) });
  return files;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function until(check: () => boolean, ms = 10_000): Promise<void> {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error('timed out');
    await sleep(10);
  }
}

/**
 * Arm the attacker: on the first call `when` matches, `folder` (a folder of the project) is moved aside and a link
 * to `dest` is put in its place for exactly that call, then the folder is put back.
 */
function armSwap(when: (fn: string, args: unknown[]) => boolean, folder: string, dest: string, keep = false): () => void {
  const f = realFs();
  let swapped = false;
  const back = (): void => {
    if (!swapped) return;
    swapped = false;
    f.unlinkSync(folder);
    f.renameSync(`${folder}.real`, folder);
  };
  H.after = null;
  H.hook = (fn, args) => {
    if (!when(fn, args)) return false;
    f.renameSync(folder, `${folder}.real`);
    f.symlinkSync(dest, folder);
    swapped = true;
    H.after = keep
      ? null
      : () => {
          H.after = null;
          back();
        };
    return true;
  };
  return back;
}

const pathArg = (args: unknown[], at = 0): string => (typeof args[at] === 'string' ? (args[at] as string) : '');
/** Whether a path is under Tortie's trash, which the attacker cannot reach. */
const inTrash = (p: string): boolean => p.startsWith(`${trash}/`);

beforeAll(() => {
  const f = realFs();
  scratch = f.realpathSync(f.mkdtempSync(join(tmpdir(), 'p379-timed-')));
  trash = join(scratch, 'trash');
  setTrashFolderForTests(trash);
});

afterAll(async () => {
  H.hook = null;
  await trashSettled();
  setTrashFolderForTests(null);
  realFs().rmSync(scratch, { recursive: true, force: true });
});

describe('Phase 379, the third fix round: a link put in at the worst moment', () => {
  it('T1 the take: .spool becomes a link to the home for the very rename of a request to its claim; the home is untouched and no byte of it is run', async () => {
    const h = home('t1');
    const stem = '1800000900000-1-a1a1a1a1';
    realFs().writeFileSync(join(h, `${stem}.req`), `take\ndecoy-${CANARY}`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    const spool = join(made.dir, '.spool');
    realFs().writeFileSync(join(spool, `${stem}.req`), 'take\nhonest');
    const seen: SpoolRequest[] = [];
    armSwap((fn, args) => fn === 'renameSync' && pathArg(args).endsWith(`${stem}.req`), spool, h);
    const stop = serveSpool(made.dir, async (r) => {
      seen.push(r);
      return spoolAnswerText('done', 'ok');
    }, { pollMs: 5 });
    try {
      await until(() => H.hook === null && realFs().existsSync(join(spool, `${stem}.ans`)));
    } finally {
      stop();
    }
    expect(H.acted).toBeGreaterThan(0);
    expect(seen.map((r) => JSON.stringify(r)).filter((r) => r.includes('decoy'))).toEqual([]);
    expect(snapshot(h)).toEqual(before);
  });

  it('T2 a refusal past the 64th waiting request: .spool becomes a link for its rename; the home is untouched', async () => {
    const h = home('t2');
    const stems = Array.from({ length: 66 }, (_, i) => `${String(1_800_001_000_000 + i)}-1-${(0xc0000000 + i).toString(16)}`);
    const last = stems[65] as string;
    realFs().writeFileSync(join(h, `${last}.req`), 'take\ndecoy');
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    const spool = join(made.dir, '.spool');
    for (const stem of stems) realFs().writeFileSync(join(spool, `${stem}.req`), `take\nk${stem.slice(-4)}`);
    let release: () => void = () => undefined;
    const held = new Promise<void>((resolve) => (release = resolve));
    armSwap((fn, args) => fn === 'renameSync' && pathArg(args).endsWith(`${last}.req`), spool, h);
    const stop = serveSpool(made.dir, async () => {
      await held;
      return spoolAnswerText('done', 'ok');
    }, { pollMs: 5 });
    try {
      await until(() => H.hook === null);
      await sleep(50);
    } finally {
      release();
      stop();
    }
    expect(snapshot(h)).toEqual(before);
  });

  it('T3 the sweep: .spool becomes a link for the very removal of a stale entry; the home’s entry of that name stays', async () => {
    const h = home('t3');
    const name = '1700000900000-1-b2b2b2b2.ans';
    realFs().writeFileSync(join(h, name), `kept ${CANARY}\n`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    const spool = join(made.dir, '.spool');
    realFs().writeFileSync(join(spool, name), 'stale\n');
    const past = (Date.now() - 5 * 60_000) / 1000;
    realFs().utimesSync(join(spool, name), past, past);
    // The second fix round removed it by an absolute unlink off main's thread; this round renames it into the trash.
    armSwap(
      (fn, args) =>
        (fn === 'promises.unlink' && pathArg(args).endsWith(`/.spool/${name}`)) ||
        (fn === 'renameSync' && pathArg(args) === name && inTrash(pathArg(args, 1))) ||
        (fn === 'unlinkSync' && (pathArg(args) === name || pathArg(args).endsWith(`/.spool/${name}`))),
      spool,
      h
    );
    const stop = serveSpool(made.dir, async () => spoolAnswerText('done', 'ok'), { pollMs: 5 });
    try {
      await until(() => H.hook === null);
      await trashSettled();
      await sleep(50);
    } finally {
      stop();
    }
    expect(snapshot(h)).toEqual(before);
  });

  it('T4 a version: .v becomes a link for the very making of its temp folder; nothing is made in the home', () => {
    const h = home('t4');
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    armSwap((fn, args) => fn === 'mkdirSync' && /\.tmp-[0-9a-f]{8}$/.test(pathArg(args)), join(made.dir, '.v'), h);
    materialize(made.dir, randomBytes(20).toString('hex'), claims('a', 2), 'state');
    expect(H.hook).toBeNull();
    expect(snapshot(h)).toEqual(before);
  });

  it('T5 the link a version is swapped in by: the shared folder becomes a link for the very making of it; nothing is made in the home', () => {
    const h = home('t5');
    realFs().writeFileSync(join(h, 'state'), `state ${CANARY}\n`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    armSwap((fn, args) => fn === 'symlinkSync' && /\.state\.link-[0-9a-f]{8}$/.test(pathArg(args, 1)), made.dir, h);
    materialize(made.dir, randomBytes(20).toString('hex'), claims('a', 2), 'state');
    expect(H.hook).toBeNull();
    expect(snapshot(h)).toEqual(before);
  });

  it('T6 the removal of a folder taken away: the folder becomes a link to the home for the very read of its names (the second reverify’s race); the home is untouched', async () => {
    const h = home('t6');
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    expect(materialize(made.dir, randomBytes(20).toString('hex'), claims('a', 1), 'state')).toBe(true);
    realFs().rmSync(join(made.dir, 'state'));
    plant(join(made.dir, 'state'), 20);
    // The attacker can reach a folder taken aside IN the project (the second fix round's `.trash-`), never one in
    // Tortie's trash: the hook swaps the folder whose names are read, when it is the project's.
    let swapped = '';
    const f = realFs();
    H.after = null;
    H.hook = (fn, args) => {
      const at = pathArg(args);
      if (fn !== 'promises.opendir' || inTrash(at) || !at.startsWith(made.dir)) return false;
      swapped = at;
      f.renameSync(at, `${at}.real`);
      f.symlinkSync(h, at);
      H.after = () => {
        H.after = null;
      };
      return true;
    };
    expect(materialize(made.dir, randomBytes(20).toString('hex'), claims('b', 1), 'state')).toBe(true);
    await trashSettled();
    await sleep(50);
    H.hook = null;
    if (swapped !== '') f.unlinkSync(swapped);
    expect(snapshot(h)).toEqual(before);
  });

  it('T7 his rules on his Mac: rules/phases becomes a link at the first touch of it, kept while the walk reads; no byte of the home is read', () => {
    const h = home('t7');
    realFs().mkdirSync(join(h, 'phases-decoy'), { recursive: true });
    realFs().writeFileSync(join(h, 'phases-decoy', 'build.md'), `${CANARY} phase\n`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, randomBytes(16).toString('hex'));
    if (!made.ok) throw new Error('no folder');
    realFs().mkdirSync(join(made.dir, 'rules', 'phases'), { recursive: true });
    realFs().writeFileSync(join(made.dir, 'rules', 'phases', 'build.md'), 'his build\n');
    // The link is put in at the first touch of rules/phases (the second fix round's listing of it, this round's
    // window on it) and KEPT while the rest of the walk reads, so every read after it is a read through the link.
    const phases = join(made.dir, 'rules', 'phases');
    const back = armSwap((fn, args) => (fn === 'readdirSync' || fn === 'openSync') && pathArg(args) === phases, phases, join(h, 'phases-decoy'), true);
    let read: ReturnType<typeof readRulesFolder>;
    try {
      read = readRulesFolder(made.dir);
    } finally {
      back();
    }
    expect(H.hook).toBeNull();
    expect(JSON.stringify(read)).not.toContain(CANARY);
    expect(snapshot(h)).toEqual(before);
  });
  it('T8 the project’s OWN folder becomes a link to the home for the very take, and stays (a project process may put one there): the take, the spool after it, a version and the folder made again all refuse; the home is untouched', async () => {
    const h = home('t8');
    const id = randomBytes(16).toString('hex');
    const stem = '1800000980000-1-a8a8a8a8';
    // The home holds a folder shaped as this share's own, with a request of the very name Tortie is taking.
    const f = realFs();
    f.mkdirSync(join(h, '.tortie-shared', '.spool'), { recursive: true });
    f.mkdirSync(join(h, '.tortie-shared', '.v'), { recursive: true });
    f.mkdirSync(join(h, '.tortie-shared', 'bin'), { recursive: true });
    f.writeFileSync(join(h, '.tortie-shared', '.tortie'), `${id}\n`);
    f.writeFileSync(join(h, '.tortie-shared', '.spool', `${stem}.req`), `take\ndecoy-${CANARY}`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, id);
    if (!made.ok) throw new Error('no folder');
    f.writeFileSync(join(made.dir, '.spool', `${stem}.req`), 'take\nhonest');
    const seen: SpoolRequest[] = [];
    const back = armSwap((fn, args) => fn === 'renameSync' && pathArg(args).endsWith(`${stem}.req`), p, h, true);
    let again = true;
    let version = true;
    try {
      const stop = serveSpool(made.dir, async (r) => {
        seen.push(r);
        return spoolAnswerText('done', 'ok');
      }, { pollMs: 5, aliveMs: 20 });
      try {
        await until(() => H.hook === null);
        await sleep(300);
      } finally {
        stop();
      }
      again = ensureSharedFolder(p, id).ok;
      version = materialize(made.dir, randomBytes(20).toString('hex'), claims('t8', 2), 'state');
    } finally {
      back();
    }
    expect(H.acted).toBeGreaterThan(0);
    expect(again).toBe(false);
    expect(version).toBe(false);
    expect(seen.map((r) => JSON.stringify(r)).filter((r) => r.includes('decoy'))).toEqual([]);
    expect(snapshot(h)).toEqual(before);
  });
});
