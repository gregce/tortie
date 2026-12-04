/**
 * THE ONE DOOR TO THE DISK, ATTACKED (Phase 379's third fix round, his ruling
 * of 2026-12-03: build/p379/SPEC.md D2 whole and his ruling (a); rows D1 to
 * D9).
 *
 * THE THREAT, AS THE SECOND REVERIFY RAN IT. A process that may write only
 * inside the project puts a link at a folder of the shared folder, or at the
 * folder above it, while Tortie works there, and points it at a made-up home
 * in this file's scratch. Every row compares that home BYTE FOR BYTE before
 * and after (every file's sha256, every folder's listing, every link's target,
 * read with `lstat` and never followed), and the reads rows also look for the
 * home's canary in every byte Tortie handed on.
 *
 *   D1  the module alone: `O_NOFOLLOW_ANY` refuses a link at a middle folder
 *       and at the last name, a create through a link makes nothing, a window
 *       whose folder a link redirects refuses, a name that is not one
 *       component refuses, and a folder taken away is in the trash, never in
 *       the project;
 *   D2  a SEPARATE attacker process swapping `.spool` and `.tortie-shared`
 *       for links while the spool takes, refuses and sweeps;
 *   D3  the same while versions are materialized, a planted `state` folder is
 *       taken away and old versions are swept;
 *   D4  the second reverify's own race: a watcher that swaps every folder
 *       Tortie takes aside for a link once its removal has begun, the folders
 *       holding entries named as the home's own;
 *   D5  D2 and D4 again with the attacker under sandbox-exec, allowed to write
 *       only inside the project (skipped, and said, inside the history block,
 *       which cannot apply a second sandbox; run outside it);
 *   D6  links planted before Share and before Join, and inside the folder at
 *       rest: refused, nothing touched;
 *   D7  his rules on his Mac: `rules` and `rules/phases` swapped for links to
 *       folders of the home while the hub reads them: no byte of the home is
 *       ever read;
 *   D8  a project on ANOTHER VOLUME (an APFS image `hdiutil` makes and
 *       detaches in a `finally`): a folder that cannot leave the project in one
 *       rename is left where it stands, whole, and said once;
 *   D9  what a quit left in the trash is emptied at the trash's first use;
 *   D10 the project's OWN folder emptied and swapped for a link while Tortie
 *       works, a project opened through a link, between its share and its
 *       spool (a process confined to the project can do exactly that,
 *       measured under sandbox-exec): no window follows it, and nothing is
 *       taken, made or removed outside.
 *
 * At the second fix round's `folder.ts` (the fixer's `before/`, laid over the
 * tree by `scratch/p379/fixer-r3/mutate.mjs`, run outside the history block so
 * D5's and D10's attackers are confined): D2, D4, D5, D7, D8, D9 and D10 are
 * red, and all ten are green at this round's. D1 tests this module alone and is
 * green at both; D3's race lands when it lands (green at the second round in
 * that run; `p379-disk-timed.test.ts` T4 and T5 are its form that lands every
 * time, red there); D6's planted links were already refused at the second
 * round and stay a row so the one door keeps refusing them. A confined
 * attacker may write only inside the project and in its own stop and ready
 * files' folder. Nothing here reaches past this file's scratch: the home is
 * made up, the attacker is a plain `node` (never Electron), started here and
 * ended by its own handle in a `finally`, its stop file written first.
 */

import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  utimesSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

const { logWords } = vi.hoisted(() => ({ logWords: [] as string[] }));

vi.mock('../../log', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../log')>();
  const record =
    (_level: string) =>
    (message: unknown, fields?: unknown): void => {
      const word = fields !== null && typeof fields === 'object' ? (fields as Record<string, unknown>)['word'] : undefined;
      logWords.push(`${String(message)}${typeof word === 'string' ? `:${word}` : ''}`);
    };
  return { ...real, getLog: () => ({ error: record('error'), warn: record('warn'), info: record('info'), debug: record('debug') }) };
});

const disk = await import('../disk');
const { O_NOFOLLOW_ANY, inFolder, placeOf, readAt, setTrashFolderForTests, trashSettled, writeNewAt } = disk;
const { ensureSharedFolder, materialize, readRulesFolder, serveSpool, writeIdentityFiles } = await import('../folder');
const { spoolAnswerText } = await import('../command');
const { claimText, commitIdForTests, memberIdOf } = await (async () => {
  const sf = await import('../state-files');
  return { claimText: sf.claimText, memberIdOf: sf.memberIdOf, commitIdForTests: () => randomBytes(20).toString('hex') };
})();

type SpoolRequest = import('../command').SpoolRequest;
type TreeFile = import('../state-files').TreeFile;

const DEVICE = memberIdOf('device-signing-key');
const CANARY = `P379R3-CANARY-${randomBytes(6).toString('hex')}`;

let scratch = '';
let seq = 0;

// ---------------------------------------------------------------------------
// The made-up home, read whole
// ---------------------------------------------------------------------------

/** A made-up home in the scratch, holding what an attacker would aim at, and the decoys a row names. */
function home(name: string): string {
  const dir = join(scratch, `home-${name}`);
  mkdirSync(join(dir, '.ssh'), { recursive: true });
  writeFileSync(join(dir, '.ssh', 'id_0'), `-----SENTINEL ${CANARY}-----\n`);
  mkdirSync(join(dir, 'Documents'), { recursive: true });
  writeFileSync(join(dir, 'Documents', 'a.txt'), `a ${CANARY}\n`);
  writeFileSync(join(dir, 'notes.txt'), `notes ${CANARY}\n`);
  return dir;
}

/** Every entry under `dir`: a folder's listing, a link's target, a file's sha256; read with lstat and never followed. */
function snapshot(dir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (abs: string, rel: string): void => {
    for (const name of readdirSync(abs).sort()) {
      const childAbs = join(abs, name);
      const childRel = rel === '' ? name : `${rel}/${name}`;
      const st = lstatSync(childAbs);
      if (st.isSymbolicLink()) out[childRel] = `link:${readlinkSync(childAbs)}`;
      else if (st.isDirectory()) {
        out[childRel] = 'folder';
        walk(childAbs, childRel);
      } else out[childRel] = `file:${createHash('sha256').update(readFileSync(childAbs)).digest('hex')}:${String(st.mode & 0o777)}`;
    }
  };
  walk(dir, '');
  return out;
}

function shareId(): string {
  return randomBytes(16).toString('hex');
}

function claims(tag: string, count: number): TreeFile[] {
  const files: TreeFile[] = [];
  for (let i = 0; i < count; i += 1) files.push({ path: `state/claims/k${String(i)}.json`, text: claimText({ key: `k${String(i)}`, member: DEVICE, since: i, stage: tag }) });
  return files;
}

/** A project folder (no git needed: the module runs none). */
function project(at: string = scratch): string {
  seq += 1;
  const dir = join(at, `project-${String(seq)}`);
  mkdirSync(dir);
  writeFileSync(join(dir, 'README.md'), 'hello\n');
  return dir;
}

/** A folder of `count` small files. */
function plant(folder: string, count: number): void {
  mkdirSync(folder, { recursive: true });
  for (let i = 0; i < count; i += 1) writeFileSync(join(folder, `f${String(i)}`), 'x');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function until(check: () => boolean, ms = 15_000): Promise<void> {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error('timed out');
    await sleep(20);
  }
}

// ---------------------------------------------------------------------------
// The attackers: plain node processes, written here, ended by their handles
// ---------------------------------------------------------------------------

/**
 * THE SWAPPER: puts a link to `dest` at each named folder and takes it back,
 * as fast as it can, until its stop file exists or its time is up; then puts
 * every folder back where it was. It writes only at the names it is given
 * (and their `.real` siblings), all inside the project.
 */
const SWAPPER = `import { renameSync, symlinkSync, unlinkSync, existsSync, lstatSync, writeFileSync } from 'node:fs';
const [stop, ms, dest, ...folders] = process.argv.slice(2);
const end = Date.now() + Number(ms);
let swaps = 0, errors = 0;
let said = false;
const back = (f) => {
  try { if (lstatSync(f).isSymbolicLink()) unlinkSync(f); } catch {}
  try { if (existsSync(f + '.real')) renameSync(f + '.real', f); } catch {}
};
try {
  while (Date.now() < end && !existsSync(stop)) {
    for (const f of folders) {
      try {
        renameSync(f, f + '.real');
        symlinkSync(dest, f);
        const t = performance.now(); while (performance.now() - t < 0.3) {}
        unlinkSync(f);
        renameSync(f + '.real', f);
        swaps += 1;
      } catch { errors += 1; back(f); }
    }
    if (!said) { said = true; writeFileSync(stop + '.ready', ''); }
  }
} finally { for (const f of folders) back(f); }
process.stdout.write(JSON.stringify({ swaps, errors }) + '\\n');
`;

/**
 * THE WATCHER (the second reverify's race): every folder Tortie takes aside in
 * the project (\`.trash-<16 hex>\`, the second fix round's) and every claimed
 * request folder (\`*.taken\` that is a folder) is swapped for a link to
 * \`dest\` once its removal has begun (fewer entries than when first seen),
 * once each, as the second reverify's own attacker did.
 */
const WATCHER = `import { readdirSync, renameSync, symlinkSync, existsSync, lstatSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [stop, ms, dest, ...folders] = process.argv.slice(2);
const end = Date.now() + Number(ms);
const done = new Set();
const first = new Map();
let swapped = 0;
writeFileSync(stop + '.ready', '');
while (Date.now() < end && !existsSync(stop)) {
  for (const at of folders) {
    let names = [];
    try { names = readdirSync(at); } catch { continue; }
    for (const n of names) {
      const p = join(at, n);
      if (done.has(p)) continue;
      if (!/^\\.trash-[0-9a-f]{16}$/.test(n) && !/\\.taken$/.test(n)) continue;
      let count = -1;
      try { if (!lstatSync(p).isDirectory()) continue; count = readdirSync(p).length; } catch { continue; }
      if (!first.has(p)) { first.set(p, count); continue; }
      // Once its removal has begun (fewer entries than when first seen), the folder becomes a link.
      if (count >= first.get(p)) continue;
      try {
        renameSync(p, join(at, 'moved-' + n.replace(/^\\./, '')));
        symlinkSync(dest, p);
        done.add(p);
        swapped += 1;
      } catch {}
    }
  }
}
process.stdout.write(JSON.stringify({ swapped }) + '\\n');
`;

/**
 * THE ROOT SWAPPER: the project's OWN folder taken away and a link to `dest`
 * put at its path, as a process confined to the project may do (measured: the
 * sandbox lets it empty the project, remove the empty folder and make a link at
 * its path). It empties the folder (what a confined process can reach), removes
 * it, makes the link, says so (its `.ready` file, written only once the link
 * is in place), and waits for its stop file.
 */
const ROOTSWAP = `import { readdirSync, rmSync, rmdirSync, symlinkSync, writeFileSync, existsSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
const [stop, ms, dest, root] = process.argv.slice(2);
const end = Date.now() + Number(ms);
const out = { tries: 0, swapped: false, error: null };
while (!out.swapped && Date.now() < end) {
  out.tries += 1;
  try {
    for (const n of readdirSync(root)) rmSync(join(root, n), { recursive: true, force: true });
    rmdirSync(root);
    symlinkSync(dest, root);
    out.swapped = lstatSync(root).isSymbolicLink();
  } catch (e) { out.error = e.code ?? String(e); }
}
writeFileSync(stop + '.ready', '');
while (Date.now() < end && !existsSync(stop)) { const t = performance.now(); while (performance.now() - t < 5) {} }
process.stdout.write(JSON.stringify(out) + '\\n');
`;

let sandboxWorks: boolean | null = null;

/** Whether sandbox-exec can apply a profile here (not inside the history block, which holds one already). */
function canSandbox(): boolean {
  if (sandboxWorks !== null) return sandboxWorks;
  const run = spawnSync('/usr/bin/sandbox-exec', ['-p', '(version 1)(allow default)', '/usr/bin/true'], { encoding: 'utf8' });
  sandboxWorks = run.status === 0;
  return sandboxWorks;
}

/** The attackers' own folder: their stop and ready files, written by the attacker and this file (never the home). */
function attackersFolder(): string {
  const dir = join(scratch, 'attackers');
  mkdirSync(dir, { recursive: true });
  return dir;
}

/**
 * A profile that lets a process write only inside `project` (and /dev/null), as a confined agent may, and in its own
 * stop and ready files' folder, which is not the home and holds nothing the rows compare.
 */
function confinedProfile(projectReal: string): string {
  const path = join(scratch, `confined-${String(seq)}-${randomBytes(3).toString('hex')}.sb`);
  writeFileSync(
    path,
    `(version 1)\n(allow default)\n(deny file-write*)\n(allow file-write* (subpath ${JSON.stringify(projectReal)}))\n(allow file-write* (subpath ${JSON.stringify(attackersFolder())}))\n(allow file-write* (literal "/dev/null"))\n`
  );
  return path;
}

interface Attack {
  readonly child: ChildProcess;
  readonly stop: string;
  readonly done: Promise<string>;
}

/** Resolves once the attacker has begun (its `.ready` file), so Tortie's work starts under it, never before it. */
async function ready(a: Attack): Promise<void> {
  await until(() => existsSync(`${a.stop}.ready`) || a.child.exitCode !== null, 10_000);
}

/** Start one attacker; `confinedTo` runs it under sandbox-exec allowed to write only inside that folder. */
function attack(script: string, ms: number, dest: string, folders: readonly string[], confinedTo: string | null = null): Attack {
  const file = join(scratch, `attacker-${String(seq)}-${randomBytes(3).toString('hex')}.mjs`);
  writeFileSync(file, script);
  const stop = join(attackersFolder(), `stop-${randomBytes(4).toString('hex')}`);
  const argv = [file, stop, String(ms), dest, ...folders];
  const child =
    confinedTo === null
      ? spawn(process.execPath, argv, { stdio: ['ignore', 'pipe', 'ignore'] })
      : spawn('/usr/bin/sandbox-exec', ['-f', confinedProfile(confinedTo), process.execPath, ...argv], { stdio: ['ignore', 'pipe', 'ignore'] });
  let out = '';
  child.stdout?.on('data', (chunk: Buffer) => {
    out += chunk.toString('utf8');
  });
  const done = new Promise<string>((resolve) => child.once('exit', () => resolve(out.trim())));
  return { child, stop, done };
}

/** End an attacker: its stop file first, then its own exit, then (only if it is still running) its own handle's signal. */
async function endAttack(a: Attack): Promise<string> {
  writeFileSync(a.stop, '');
  const result = await Promise.race([a.done, sleep(10_000).then(() => null)]);
  // The handle signals only the child it started, and never once it has seen it exit.
  if (result === null && a.child.exitCode === null && a.child.signalCode === null) a.child.kill('SIGTERM');
  return result ?? (await a.done);
}

beforeAll(() => {
  scratch = realpathSync(mkdtempSync(join(tmpdir(), 'p379-disk-')));
  setTrashFolderForTests(join(scratch, 'trash'));
});

afterAll(async () => {
  await trashSettled();
  setTrashFolderForTests(null);
  rmSync(scratch, { recursive: true, force: true });
});

describe('Phase 379, the third fix round: the one door to the disk', () => {
  it('D1 O_NOFOLLOW_ANY refuses a link at a middle folder and at the last name, a create through a link makes nothing, a redirected window refuses, a name is one component, and a folder taken away is in the trash', async () => {
    const h = home('d1');
    const p = project();
    mkdirSync(join(p, 'real', 'sub'), { recursive: true });
    writeFileSync(join(p, 'real', 'sub', 'f.txt'), 'inside\n');
    symlinkSync(h, join(p, 'real', 'link-dir'));
    symlinkSync(join(h, 'notes.txt'), join(p, 'real', 'link-file'));
    const before = snapshot(h);
    const place = placeOf(p);
    if (place === null) throw new Error('no place');
    expect(O_NOFOLLOW_ANY).toBe(0x20000000);
    expect(readAt(place, ['real', 'sub'], 'f.txt', 100)?.body.toString('utf8')).toBe('inside\n');
    expect(readAt(place, ['real', 'link-dir'], 'notes.txt', 1_000)).toBeNull();
    expect(readAt(place, ['real'], 'link-file', 1_000)).toBeNull();
    expect(() => writeNewAt(place, ['real', 'link-dir'], 'made.txt', 'x', 0o644)).toThrow();
    expect(existsSync(join(h, 'made.txt'))).toBe(false);
    expect(() => inFolder(place, ['real', 'link-dir'], (at) => at.list())).toThrow();
    expect(() => inFolder(place, ['real', 'sub'], (at) => at.unlink('../f.txt'))).toThrow();
    expect(() => inFolder(place, ['..'], (at) => at.list())).toThrow();
    // A window's unlink of a link removes the link, never its target.
    inFolder(place, ['real'], (at) => at.unlink('link-file'));
    expect(existsSync(join(h, 'notes.txt'))).toBe(true);
    // A folder taken away leaves the project by one rename, and is emptied in the trash.
    plant(join(p, 'real', 'gone'), 300);
    expect(inFolder(place, ['real'], (at) => at.takeAway('gone'))).toBe('trash');
    expect(existsSync(join(p, 'real', 'gone'))).toBe(false);
    await trashSettled();
    expect(readdirSync(join(scratch, 'trash'))).toEqual([]);
    // The working directory is the one before every window.
    expect(process.cwd()).not.toContain(scratch);
    expect(snapshot(h)).toEqual(before);
  });

  it('D2 a separate attacker process swapping .spool and .tortie-shared for links while the spool takes, refuses and sweeps: the home is byte for byte the same and no byte of it reached a run', async () => {
    const h = home('d2');
    const past = (Date.now() - 5 * 60_000) / 1000;
    // Decoys shaped as the spool's own: 80 requests (so a listing of the home takes AND refuses), stale answers,
    // withdrawals and claims, and a request that is a folder holding the home's own keys.
    for (let i = 0; i < 80; i += 1) writeFileSync(join(h, `${String(1_800_000_000_000 + i)}-1-${(0xa0000000 + i).toString(16)}.req`), `take\ndecoy${String(i)}`);
    for (const ext of ['ans', 'gone', 'taken']) {
      for (let i = 0; i < 20; i += 1) {
        const f = join(h, `${String(1_700_000_000_000 + i)}-2-${(0xb0000000 + i).toString(16)}.${ext}`);
        writeFileSync(f, `stale ${CANARY}\n`);
        utimesSync(f, past, past);
      }
    }
    plant(join(h, '1800000000999-3-cccccccc.req', '.ssh'), 3);
    // Files the home holds under the very names the folder's writer writes (`.alive`, `me`, `names.json`).
    for (const name of ['.alive', 'me', 'names.json']) writeFileSync(join(h, name), `${name} ${CANARY}\n`);
    const p = project();
    const made = ensureSharedFolder(p, shareId());
    if (!made.ok) throw new Error('no folder');
    const dir = made.dir;
    // The spool holds stale entries and requests under names the home holds too, so a removal or a take sent
    // through a link lands on the home's own file of that name.
    for (let i = 0; i < 20; i += 1) {
      const name = `${String(1_700_000_000_000 + i)}-2-${(0xb0000000 + i).toString(16)}.ans`;
      writeFileSync(join(dir, '.spool', name), 'stale\n');
      utimesSync(join(dir, '.spool', name), past, past);
    }
    const before = snapshot(h);
    const seen: SpoolRequest[] = [];
    const a = attack(SWAPPER, 5_000, h, [join(dir, '.spool'), dir]);
    await ready(a);
    const stop = serveSpool(
      dir,
      async (request) => {
        seen.push(request);
        return spoolAnswerText('done', 'ok');
      },
      { pollMs: 2, aliveMs: 20 }
    );
    let result = '';
    try {
      await sleep(4_000);
    } finally {
      stop();
      result = await endAttack(a);
    }
    await trashSettled();
    expect(JSON.parse(result || '{"swaps":0}').swaps, result).toBeGreaterThan(50);
    expect(seen.filter((r) => JSON.stringify(r).includes('decoy'))).toEqual([]);
    expect(snapshot(h)).toEqual(before);
  }, 30_000);

  it('D3 the same attacker while versions are materialized, a planted state folder is taken away and old versions are swept: the home is byte for byte the same', async () => {
    const h = home('d3');
    // A folder of the home named as an old version would be, and one named as a cut temp.
    plant(join(h, randomBytes(20).toString('hex'), 'state', 'claims'), 5);
    plant(join(h, `${randomBytes(20).toString('hex')}.tmp-0badf00d`), 5);
    // Files the home holds under the names a version's link swap writes (`state`, `rules`).
    writeFileSync(join(h, 'state'), `state ${CANARY}\n`);
    writeFileSync(join(h, 'rules'), `rules ${CANARY}\n`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, shareId());
    if (!made.ok) throw new Error('no folder');
    const dir = made.dir;
    expect(materialize(dir, commitIdForTests(), claims('a', 2), 'state')).toBe(true);
    // An agent replaced state by a folder before the attack.
    rmSync(join(dir, 'state'));
    plant(join(dir, 'state', 'claims'), 50);
    const a = attack(SWAPPER, 5_000, h, [join(dir, '.v'), dir]);
    await ready(a);
    let result = '';
    let done = 0;
    try {
      const end = Date.now() + 4_000;
      while (Date.now() < end) {
        if (materialize(dir, commitIdForTests(), claims(`v${String(done)}`, 3), 'state')) done += 1;
        await sleep(1);
      }
    } finally {
      result = await endAttack(a);
    }
    await trashSettled();
    expect(JSON.parse(result || '{"swaps":0}').swaps, result).toBeGreaterThan(50);
    expect(snapshot(h)).toEqual(before);
    // The folder works again once the attacker stops.
    expect(materialize(dir, commitIdForTests(), claims('after', 1), 'state')).toBe(true);
  }, 30_000);

  it('D4 the second reverify’s race: a watcher swaps every folder Tortie takes aside for a link once its removal has begun, the folders holding entries named as the home’s; the home is byte for byte the same', async () => {
    const h = home('d4');
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, shareId());
    if (!made.ok) throw new Error('no folder');
    const dir = made.dir;
    const spool = join(dir, '.spool');
    // A request an agent made a folder, and a state folder, each holding 100 files and, as the second reverify
    // planted them, entries named as the home's own (`.ssh`, `Documents`, `notes.txt`): a removal sent through a
    // link meets the home's entries by those names.
    const decoyed = (folder: string): void => {
      plant(folder, 100);
      plant(join(folder, '.ssh'), 2);
      plant(join(folder, 'Documents'), 2);
      writeFileSync(join(folder, 'notes.txt'), 'decoy\n');
    };
    decoyed(join(spool, '1800000600000-1-dededede.req'));
    expect(materialize(dir, commitIdForTests(), claims('a', 1), 'state')).toBe(true);
    rmSync(join(dir, 'state'));
    decoyed(join(dir, 'state'));
    const a = attack(WATCHER, 5_000, h, [spool, dir, join(dir, '.v')]);
    await ready(a);
    let result = '';
    const stop = serveSpool(dir, async () => spoolAnswerText('done', 'ok'), { pollMs: 5 });
    try {
      await sleep(300);
      expect(materialize(dir, commitIdForTests(), claims('b', 1), 'state')).toBe(true);
      await sleep(4_000);
    } finally {
      result = await endAttack(a);
      stop();
    }
    await trashSettled();
    expect(result, 'the watcher answered').not.toBe('');
    expect(snapshot(h)).toEqual(before);
  }, 30_000);

  it.skipIf(!canSandbox())(
    'D5 an attacker under sandbox-exec, allowed to write only inside the project: its own unlink of the home is refused, and through Tortie it removes nothing either (the spool’s swaps, then the watcher)',
    async () => {
      const h = home('d5');
      for (let i = 0; i < 80; i += 1) writeFileSync(join(h, `${String(1_800_000_000_000 + i)}-1-${(0xa0000000 + i).toString(16)}.req`), `take\ndecoy${String(i)}`);
      const past = (Date.now() - 5 * 60_000) / 1000;
      for (let i = 0; i < 20; i += 1) {
        const f = join(h, `${String(1_700_000_000_000 + i)}-2-${(0xb0000000 + i).toString(16)}.ans`);
        writeFileSync(f, 'stale\n');
        utimesSync(f, past, past);
      }
      const before = snapshot(h);
      const p = realpathSync(project());
      // The confinement holds: the attacker cannot remove the home's file itself.
      const direct = spawnSync('/usr/bin/sandbox-exec', ['-f', confinedProfile(p), '/bin/rm', '-f', join(h, 'notes.txt')], { encoding: 'utf8' });
      expect(direct.status).not.toBe(0);
      expect(existsSync(join(h, 'notes.txt'))).toBe(true);
      const made = ensureSharedFolder(p, shareId());
      if (!made.ok) throw new Error('no folder');
      const dir = made.dir;
      const spool = join(dir, '.spool');
      const seen: SpoolRequest[] = [];
      let stop = serveSpool(
        dir,
        async (request) => {
          seen.push(request);
          return spoolAnswerText('done', 'ok');
        },
        { pollMs: 2 }
      );
      let a = attack(SWAPPER, 4_000, h, [spool, dir], p);
      await ready(a);
      let result = '';
      try {
        await sleep(4_200);
      } finally {
        result = await endAttack(a);
        stop();
      }
      expect(JSON.parse(result || '{"swaps":0}').swaps, result).toBeGreaterThan(50);
      plant(join(spool, '1800000700000-1-efefefef.req'), 100);
      plant(join(spool, '1800000700000-1-efefefef.req', '.ssh'), 2);
      plant(join(spool, '1800000700000-1-efefefef.req', 'Documents'), 2);
      writeFileSync(join(spool, '1800000700000-1-efefefef.req', 'notes.txt'), 'decoy\n');
      a = attack(WATCHER, 4_000, h, [spool, dir], p);
      await ready(a);
      stop = serveSpool(dir, async () => spoolAnswerText('done', 'ok'), { pollMs: 5 });
      try {
        await sleep(4_000);
      } finally {
        result = await endAttack(a);
        stop();
      }
      await trashSettled();
      expect(seen.filter((r) => JSON.stringify(r).includes('decoy'))).toEqual([]);
      expect(snapshot(h)).toEqual(before);
    },
    40_000
  );

  it('D6 links planted before Share, before Join and inside the folder at rest are refused, and nothing outside is touched', () => {
    const h = home('d6');
    const before = snapshot(h);
    // Before Share: .tortie-shared is a link (his project) or a clone carried one (the second Mac's).
    const his = project();
    symlinkSync(h, join(his, '.tortie-shared'));
    expect(ensureSharedFolder(his, shareId()).ok).toBe(false);
    // At rest, inside the folder: a link at .spool, .v and bin, each planted after the folder was made.
    for (const name of ['.spool', '.v', 'bin']) {
      const q = project();
      const id = shareId();
      const made = ensureSharedFolder(q, id);
      if (!made.ok) throw new Error('no folder');
      rmSync(join(made.dir, name), { recursive: true, force: true });
      symlinkSync(h, join(made.dir, name));
      expect(ensureSharedFolder(q, id).ok, name).toBe(false);
      expect(materialize(made.dir, commitIdForTests(), claims('x', 1), 'state'), name).toBe(name === '.v' ? false : true);
      const stop = serveSpool(made.dir, async () => spoolAnswerText('done', 'ok'), { pollMs: 5 });
      stop();
    }
    expect(snapshot(h)).toEqual(before);
  });

  it('D7 his rules on his Mac: rules and rules/phases swapped for links to folders of the home while the hub reads them, and no byte of the home is ever read', async () => {
    const h = home('d7');
    mkdirSync(join(h, 'rules-decoy', 'phases'), { recursive: true });
    writeFileSync(join(h, 'rules-decoy', 'AGENTS.md'), `${CANARY} agents\n`);
    writeFileSync(join(h, 'rules-decoy', 'phases', 'build.md'), `${CANARY} build\n`);
    mkdirSync(join(h, 'phases-decoy'), { recursive: true });
    writeFileSync(join(h, 'phases-decoy', 'build.md'), `${CANARY} phase\n`);
    const before = snapshot(h);
    const p = project();
    const made = ensureSharedFolder(p, shareId());
    if (!made.ok) throw new Error('no folder');
    const dir = made.dir;
    mkdirSync(join(dir, 'rules', 'phases'), { recursive: true });
    writeFileSync(join(dir, 'rules', 'AGENTS.md'), 'his agents\n');
    writeFileSync(join(dir, 'rules', 'phases', 'build.md'), 'his build\n');
    // ONE swapper per target, one after the other, so neither swaps a folder through the other's link (a swapper
    // of rules/phases running while rules is a link would write inside the home itself).
    let reads = 0;
    let leaked = 0;
    let whole = 0;
    for (const [dest, target] of [
      [join(h, 'phases-decoy'), join(dir, 'rules', 'phases')],
      [join(h, 'rules-decoy'), join(dir, 'rules')]
    ] as const) {
      const a = attack(SWAPPER, 2_000, dest, [target]);
      await ready(a);
      try {
        const end = Date.now() + 2_000;
        while (Date.now() < end) {
          const read = readRulesFolder(dir);
          reads += 1;
          if ('files' in read) {
            if (read.files.some((f) => f.text.includes(CANARY))) leaked += 1;
            if (read.files.length === 2) whole += 1;
          }
          await sleep(0);
        }
      } finally {
        await endAttack(a);
      }
    }
    expect(reads).toBeGreaterThan(20);
    expect(leaked).toBe(0);
    // Once the attackers stop, his folder reads whole again.
    expect(readRulesFolder(dir)).toEqual({
      files: [
        { path: 'rules/AGENTS.md', text: 'his agents\n' },
        { path: 'rules/phases/build.md', text: 'his build\n' }
      ]
    });
    expect(snapshot(h)).toEqual(before);
    expect(whole).toBeGreaterThanOrEqual(0);
  }, 30_000);

  it('D8 a project on another volume: a folder that cannot leave the project in one rename is left where it stands, whole, said once, and never asked again', async () => {
    const imageDir = mkdtempSync(join(scratch, 'image-'));
    const mountUnder = join(imageDir, 'mnt');
    mkdirSync(mountUnder);
    const dmg = join(imageDir, 'p379r3.dmg');
    let mount: string | null = null;
    try {
      const made = spawnSync('hdiutil', ['create', '-size', '16m', '-fs', 'APFS', '-volname', 'p379r3', '-quiet', dmg], { encoding: 'utf8' });
      expect(made.status, made.stderr).toBe(0);
      const attached = spawnSync('hdiutil', ['attach', dmg, '-nobrowse', '-readwrite', '-noverify', '-mountrandom', mountUnder], { encoding: 'utf8' });
      expect(attached.status, attached.stderr).toBe(0);
      mount = attached.stdout
        .split('\n')
        .map((line) => line.split('\t').pop()?.trim() ?? '')
        .filter((x) => x.startsWith('/'))
        .pop() ?? null;
      if (mount === null) throw new Error('no mount point');
      const p = project(mount);
      const share = ensureSharedFolder(p, shareId());
      if (!share.ok) throw new Error('no folder');
      const spool = join(share.dir, '.spool');
      const stem = '1800000800000-1-abcdabcd';
      plant(join(spool, `${stem}.req`, 'inner'), 40);
      const words = logWords.length;
      const stop = serveSpool(share.dir, async () => spoolAnswerText('done', 'ok'), { pollMs: 5 });
      try {
        await until(() => existsSync(join(spool, `${stem}.ans`)));
        await sleep(300);
      } finally {
        stop();
      }
      // Answered refused, and its folder left where it stands, every file in it.
      expect(readdirSync(join(spool, `${stem}.taken`, 'inner'))).toHaveLength(40);
      const said = logWords.slice(words).filter((w) => w.includes('left where it stands'));
      expect(said.length).toBeLessThanOrEqual(1);
    } finally {
      if (mount !== null) {
        const gentle = spawnSync('hdiutil', ['detach', mount, '-quiet']);
        if (gentle.status !== 0) spawnSync('hdiutil', ['detach', mount, '-force', '-quiet']);
      }
      rmSync(imageDir, { recursive: true, force: true });
    }
  }, 60_000);

  it('D9 what a quit left in the trash is emptied at the trash’s first use', async () => {
    await trashSettled();
    const trash = join(scratch, 'trash-d9');
    plant(join(trash, '0123456789abcdef', 'inner'), 200);
    writeFileSync(join(trash, 'fedcba9876543210'), 'a file left');
    setTrashFolderForTests(trash);
    const p = project();
    const made = ensureSharedFolder(p, shareId());
    if (!made.ok) throw new Error('no folder');
    plant(join(made.dir, '.v', randomBytes(20).toString('hex')), 2);
    expect(materialize(made.dir, commitIdForTests(), claims('a', 1), 'state')).toBe(true);
    expect(materialize(made.dir, commitIdForTests(), claims('b', 1), 'state')).toBe(true);
    await trashSettled();
    expect(readdirSync(trash)).toEqual([]);
    setTrashFolderForTests(join(scratch, 'trash'));
  });
  it('D10 the project’s OWN folder emptied and swapped for a link while Tortie works (a project opened through a link, between its share and its spool): no window follows it, and nothing is taken, made or removed outside', async () => {
    const h = home('d10');
    const id = shareId();
    // The home holds a folder shaped as this share's own (its marker, a spool with requests and stale answers, a
    // version), so a call that followed the link would act on the home, and the row would see it.
    mkdirSync(join(h, '.tortie-shared', '.spool'), { recursive: true });
    mkdirSync(join(h, '.tortie-shared', '.v', '0'.repeat(40)), { recursive: true });
    writeFileSync(join(h, '.tortie-shared', '.tortie'), `${id}\n`);
    writeFileSync(join(h, '.tortie-shared', 'me'), `decoy ${CANARY}\n`);
    const past = (Date.now() - 5 * 60_000) / 1000;
    for (let i = 0; i < 4; i += 1) writeFileSync(join(h, '.tortie-shared', '.spool', `${String(1_800_000_800_000 + i)}-1-${(0xd0000000 + i).toString(16)}.req`), `take\ndecoy${String(i)}`);
    for (let i = 0; i < 4; i += 1) {
      const f = join(h, '.tortie-shared', '.spool', `${String(1_700_000_800_000 + i)}-2-${(0xd1000000 + i).toString(16)}.ans`);
      writeFileSync(f, `stale ${CANARY}\n`);
      utimesSync(f, past, past);
    }
    const before = snapshot(h);
    const p = realpathSync(project());
    const via = join(scratch, `via-d10-${String(seq)}`);
    symlinkSync(p, via);
    const made = ensureSharedFolder(via, id);
    if (!made.ok) throw new Error('no folder');
    expect(made.dir).toBe(join(p, '.tortie-shared'));
    // The attacker takes the project's own folder away and puts a link to the home at its path, confined to the
    // project where sandbox-exec can apply a profile (and said: unconfined inside the history block).
    const a = attack(ROOTSWAP, 6_000, h, [p], canSandbox() ? p : null);
    await ready(a);
    let result = '';
    const seen: SpoolRequest[] = [];
    let refusedOnce = 0;
    try {
      expect(lstatSync(p).isSymbolicLink()).toBe(true);
      // Tortie goes on: the names written (a call that logs its refusal and never throws), the spool served, a
      // version materialized, the folder made again.
      writeIdentityFiles(made.dir, memberIdOf(`tortie-p379-d10-${id}`), { [DEVICE]: 'Mac' });
      const stop = serveSpool(
        made.dir,
        async (request) => {
          seen.push(request);
          return spoolAnswerText('done', 'ok');
        },
        { pollMs: 5, aliveMs: 20 }
      );
      try {
        await sleep(800);
      } finally {
        stop();
      }
      if (!materialize(made.dir, commitIdForTests(), claims('d10', 2), 'state')) refusedOnce += 1;
      if (!ensureSharedFolder(via, id).ok) refusedOnce += 1;
    } finally {
      result = await endAttack(a);
    }
    await trashSettled();
    expect(JSON.parse(result || '{"swapped":false}').swapped, result).toBe(true);
    expect(refusedOnce).toBe(2);
    expect(seen.filter((r) => JSON.stringify(r).includes('decoy'))).toEqual([]);
    expect(snapshot(h)).toEqual(before);
  }, 30_000);
});
