/**
 * GIT WITH NOTHING TO RUN, for a shared project's files door (Phase 382,
 * build/p382/SPEC.md D8, D9, D15; research 150 O3, O8 to O11, O16, O17).
 *
 * The OWNER's Mac answers another Mac's asks of his folder through
 * `./files-door.ts`, and every git call that door makes goes through ONE
 * composer here, {@link filesGit}. It exists because git, run in a folder a
 * person shared, will run programs the repository names: a clean or smudge
 * filter and a long-running `filter.process` (run by `status`), an fsmonitor
 * hook, a signature program, an external diff or a text conversion, and a
 * partial clone's lazy fetch, which writes packs (all measured in research 150).
 * So every call carries:
 *
 *   - {@link FILES_GIT_HEAD}, frozen literals: `core.fsmonitor=false`,
 *     `log.showSignature=false`, `core.hooksPath=/dev/null`, `diff.external=`
 *     and `protocol.allow=never`;
 *   - for EVERY filter driver the repository's config names (asked once a read,
 *     under the same head, by `git config -z --name-only --list`, every key
 *     beginning `filter.` read from it here), its `clean`, `smudge` and
 *     `process` emptied and `required` false, so an attribute that names it
 *     runs nothing. Since the second fix round a driver whose name is not exact
 *     UTF-8 refuses the read (`failed`) with git never run for it: the regexp
 *     listing (`--get-regexp '^filter\.'`) silently left such a key out in a
 *     UTF-8 locale (macOS's regexec matches no string holding an invalid byte),
 *     and a lossy decode would have spelled another driver, so a driver named
 *     `0xFF` ran on another Mac's ask (the reverify's R1). Since the third round
 *     a driver whose name is EMPTY (`[filter ""]`, `filter..clean`, named by
 *     the attribute `filter=`) is emptied too, as `-c filter..clean=`, which
 *     Apple git 2.50.1 reads as that driver's key (measured: the empty-named
 *     driver ran on a `changes` read before, and runs nothing with it emptied);
 *     a name with `=` cannot be spelled and refuses the read, and git itself
 *     refuses a key holding a newline before it runs anything;
 *   - `GIT_NO_LAZY_FETCH=1` in the environment, through `runGit`'s one `env`
 *     (which can never unset `GIT_OPTIONAL_LOCKS=0`, so nothing on the owner's
 *     side, the index included, is written).
 *
 * Callers add `--no-ext-diff --no-textconv` to every verb that takes them and
 * `--end-of-options` before every revision, and never run a worktree `git
 * diff`, `diff-files`, `show -p`, `%G` or `hash-object`.
 *
 * ## What git shows (his ruling 2 of 2026-12-07)
 *
 * {@link sharedPathSegments} is THE ONE GRAMMAR every path is held to before
 * git is asked about it (D8): 1 to 4,096 UTF-16 units of `/`-joined segments,
 * none empty, `.` or `..`, no NUL, C0, DEL or C1 control, and NO segment equal
 * to `.git` or the shared folder's name compared case-insensitively (APFS
 * folds case). Then {@link shownExactly} asks git's own literal listing and
 * requires the answer to be the asked path byte for byte, so no respelling, case,
 * NFD form or `./` passes. An ignored file, a file under `.git`, a nested
 * repository's file and anything outside the folder are not shown, and neither
 * is a path that does not exist: no answer tells an ignored file from an absent
 * one. Nothing here reads through `../fs/paths.ts`.
 *
 * ## The history rule (D15)
 *
 * {@link historyShows} is the ONE function a commit's paths, both sides of a
 * rename or copy, are held to: shown when the index tracks it today, or when
 * `git check-ignore --no-index` does not match it. A secret committed, renamed
 * and then ignored is hidden on both sides.
 *
 * ## A copy the second Mac may adopt (Phase 383)
 *
 * And since Phase 383 (build/p383/SPEC.md D6), the second Mac's reading of a
 * copy it may adopt: {@link copyStateOf} asks git, through {@link filesGit}
 * alone, whether a folder is its repository's own top (`rev-parse
 * --show-toplevel`) and named by its own worktree list (`worktree list
 * --porcelain -z`), then its branch (`symbolic-ref --quiet --short HEAD`, or a
 * detached HEAD's short id) and how many changes it holds (`status
 * --porcelain=v1 -z --ignore-submodules=all --no-renames
 * --untracked-files=normal`, its records counted, untracked files among them).
 * A call that fails or passes its bound answers null for its field; nothing
 * throws to the caller. Measured over a repository naming an fsmonitor, hooks
 * and filter drivers: none ran and the index did not move (§0.1 item 6).
 *
 * It starts nothing but git, and logs nothing.
 */

import { SHARED_FOLDER_NAME } from '@shared/shared-projects';
import { runGit, type GitResult } from '../git/exec';
import type { Place } from './disk';

/** D17: one git call of the files door is bounded by this. */
export const SHARED_FILES_GIT_MS = 10_000;

/** D11: one listing of a folder's names may hold at most this (8 MiB, the prototype's measured cap). */
export const SHARED_TREE_LIST_MAX_BYTES = 8 * 1024 * 1024;

/** The most UTF-16 units a shared path may hold (D8). */
export const SHARED_PATH_MAX_UNITS = 4_096;

/** What one small git answer (a sha, a type, a name list of one) may hold. */
const SMALL_ANSWER_BYTES = 64 * 1024;

/** What the listing of every config key may hold (the second fix round): a key past it refuses the read. */
const CONFIG_KEYS_BYTES = 1024 * 1024;

/** A filter driver's key, as git prints every key: the section in lower case, then the driver's name as its bytes. */
const FILTER_KEY = Buffer.from('filter.', 'utf8');

/** How many paths one `ls-files` call names at most, so no argv grows past what the system takes. */
const PATHS_PER_CALL = 256;

/**
 * D9: the frozen literals every git call of the files door carries first. A
 * repository's own config cannot undo a `-c` given on the command line.
 */
export const FILES_GIT_HEAD: readonly string[] = Object.freeze([
  '-c',
  'core.fsmonitor=false',
  '-c',
  'log.showSignature=false',
  '-c',
  'core.hooksPath=/dev/null',
  '-c',
  'diff.external=',
  '-c',
  'protocol.allow=never'
]);

/** D9: the environment every git call of the files door is handed, and nothing else. */
const FILES_GIT_ENV: Readonly<Record<string, string>> = Object.freeze({ GIT_NO_LAZY_FETCH: '1' });

/** The one decoder of what git answers here that must be read exactly: invalid UTF-8 throws, never U+FFFD. */
const STRICT_UTF8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

/**
 * The second fix round (the reverify's R1): bytes as text ONLY when they are
 * valid UTF-8 that encodes back to the very same bytes, else null. A lossy
 * decode turned a driver named `0xFF` into U+FFFD, so `-c filter.<U+FFFD>.clean=`
 * emptied another driver and the real one ran on another Mac's ask.
 */
export function exactText(bytes: Buffer): string | null {
  let text: string;
  try {
    text = STRICT_UTF8.decode(bytes);
  } catch {
    return null;
  }
  return Buffer.from(text, 'utf8').equals(bytes) ? text : null;
}

/**
 * Every filter driver's name in a listing of every config key (`-z
 * --name-only --list`): a key `filter.<name>.<key>`, the name the part
 * between, which may be EMPTY (`filter..clean`, the third round: a key with
 * no name at all, `filter.clean`, names no driver). Null when a `filter.` key
 * is not exact UTF-8 ({@link exactText}), so the read is refused (`failed`)
 * with git never run for it, never run with a driver left as it is. A key of
 * another section is never decoded.
 */
function driverNamesOf(listing: Buffer): string[] | null {
  const names = new Set<string>();
  let from = 0;
  while (from < listing.length) {
    let to = listing.indexOf(0, from);
    if (to < 0) to = listing.length;
    const raw = listing.subarray(from, to);
    from = to + 1;
    if (!raw.subarray(0, FILTER_KEY.length).equals(FILTER_KEY)) continue;
    const key = exactText(raw);
    if (key === null) return null;
    const last = key.lastIndexOf('.');
    // THE THIRD ROUND: `filter..clean` (last === 7) is the EMPTY-named driver, which git runs; only a key with no
    // second dot (`filter.clean`, last === 6) names no driver.
    if (last < 'filter.'.length) continue;
    // A name that would break the `-c` spelling is emptied by nothing and so
    // refuses the read (the caller sees `failed`): never run with it unread.
    names.add(key.slice('filter.'.length, last));
  }
  return [...names];
}

/**
 * Can this driver name be spelled as a `-c filter.<name>.<key>=` argument? No
 * `=`, no NUL, and exact UTF-8. The EMPTY name is spelled (`filter..clean=`,
 * the third round).
 */
function spellable(name: string): boolean {
  return !name.includes('=') && !name.includes('\0') && exactText(Buffer.from(name, 'utf8')) === name;
}

/**
 * THE THIRD ROUND, DRIVEN by `conformance:pocket` FD8 and row F4c: every
 * driver a listing of every config key names, each as the `-c` arguments that
 * empty it, or null when one cannot be spelled or is not exact UTF-8 (the read
 * is then refused, git never run for it).
 */
export function emptiedDriverArgsOf(listing: Buffer): string[] | null {
  return emptiedArgsOf(driverNamesOf(listing));
}

/** A filter driver git would run, emptied: `clean`, `smudge`, `process` empty and `required` false (D9). */
function emptiedArgsOf(names: readonly string[] | null): string[] | null {
  if (names === null) return null;
  const out: string[] = [];
  for (const name of names) {
    if (!spellable(name)) return null;
    out.push('-c', `filter.${name}.clean=`, '-c', `filter.${name}.smudge=`, '-c', `filter.${name}.process=`, '-c', `filter.${name}.required=false`);
  }
  return out;
}

/**
 * D9: ONE git call of the files door, with nothing the repository names to
 * run, and the ONE `runGit(` of the files domain. The filter drivers are asked
 * first under the same head and every one of them emptied; a driver name that
 * cannot be spelled refuses the call (throws), so git is never run with a
 * driver left as it is. Rejects as `runGit` rejects; a non-zero exit is the
 * caller's to read. `keepFirst` (the fix round) answers the first `cap` bytes
 * of a blob it already knows is larger, for its first 90,000 bytes (D12).
 */
export async function filesGit(place: Place, args: readonly string[], cap: number, stdin?: string, keepFirst = false): Promise<GitResult> {
  const run = (argv: readonly string[], max: number, input?: string, first = false): Promise<GitResult> =>
    runGit(place.real, [...FILES_GIT_HEAD, ...argv], {
      timeoutMs: SHARED_FILES_GIT_MS,
      maxOutputBytes: max,
      env: FILES_GIT_ENV,
      ...(input === undefined ? {} : { stdin: input }),
      ...(first ? { keepFirst: true } : {})
    });
  // Every key, never a regexp: a regexp matches no key holding a byte that is not UTF-8 in a UTF-8 locale.
  const drivers = await run(['config', '-z', '--name-only', '--list'], CONFIG_KEYS_BYTES);
  // `git config --list` exits 0 with nothing to list; 1 is kept as nothing listed, as before.
  if (drivers.code !== 0 && drivers.code !== 1) throw new Error('config');
  const emptied = drivers.code === 0 ? emptiedDriverArgsOf(drivers.stdout) : [];
  if (emptied === null) throw new Error('driver');
  return run([...emptied, ...args], cap, stdin, keepFirst);
}

/** Is this code unit a control character D8 refuses: C0, DEL or C1? */
function isControlUnit(unit: number): boolean {
  return unit < 0x20 || (unit >= 0x7f && unit <= 0x9f);
}

/** Is this segment one D8 refuses outright: `.git` or the shared folder's name, in any case? */
function isRefusedSegment(segment: string): boolean {
  const folded = segment.toLowerCase();
  return folded === '.git' || folded === SHARED_FOLDER_NAME.toLowerCase();
}

/**
 * D8: THE ONE GRAMMAR. The segments of a shared path, or null: 1 to 4,096 UTF-16
 * units of `/`-joined segments, each non-empty, not `.` or `..`, holding no NUL
 * and no C0, DEL or C1 control, and none `.git` or the shared folder's name in
 * any case. The root is the one value `.`, answered `[]` only when `root` is
 * allowed. Asked before every git call that names a path.
 */
export function sharedPathSegments(path: unknown, root = false): readonly string[] | null {
  if (typeof path !== 'string') return null;
  if (path === '.') return root ? [] : null;
  if (path.length === 0 || path.length > SHARED_PATH_MAX_UNITS) return null;
  for (let i = 0; i < path.length; i += 1) if (isControlUnit(path.charCodeAt(i))) return null;
  const segments = path.split('/');
  for (const segment of segments) {
    if (segment.length === 0 || segment === '.' || segment === '..') return null;
    if (isRefusedSegment(segment)) return null;
  }
  return segments;
}

/** A path as a literal pathspec: git reads none of its characters as a pattern. */
export function literalPathspec(path: string): string {
  return `:(literal)${path}`;
}

/**
 * The records of a NUL-separated answer, the empty last one dropped. Since the
 * second fix round a record that is not exact UTF-8 ({@link exactText}) is
 * dropped, never read as U+FFFD: a name decoded lossily could stand for
 * another (`historyShows` reads two sets of these).
 */
export function recordsOf(output: Buffer): string[] {
  const records: string[] = [];
  let from = 0;
  while (from < output.length) {
    let to = output.indexOf(0, from);
    if (to < 0) to = output.length;
    const text = exactText(output.subarray(from, to));
    if (text !== null) records.push(text);
    from = to + 1;
  }
  return records;
}

/**
 * D8: does git show this exact path as a file? One `git ls-files -z --cached
 * --others --exclude-standard -- ':(literal)<path>'`, its answer required to be
 * the asked path byte for byte (once, or repeated, which an unmerged entry's
 * stages print). False for an ignored, absent or folder path, and for a path
 * the grammar refuses, with git never run.
 */
export async function shownExactly(place: Place, path: string): Promise<boolean> {
  if (sharedPathSegments(path) === null) return false;
  const answer = await filesGit(place, ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', literalPathspec(path)], SMALL_ANSWER_BYTES);
  if (answer.code !== 0) return false;
  const want = Buffer.from(`${path}\0`, 'utf8');
  if (answer.stdout.length === 0 || answer.stdout.length % want.length !== 0) return false;
  for (let at = 0; at < answer.stdout.length; at += want.length) {
    if (!answer.stdout.subarray(at, at + want.length).equals(want)) return false;
  }
  return true;
}

/**
 * D15: THE HISTORY RULE, ONE FUNCTION. For each path, in order: shown when the
 * grammar passes it AND (the index tracks it today, or `git check-ignore -z
 * --stdin --no-index` does not match it). A path the grammar refuses is never
 * shown. A check git could not answer shows nothing.
 */
export async function historyShows(place: Place, paths: readonly string[]): Promise<readonly boolean[]> {
  const shaped = paths.map((path) => sharedPathSegments(path) !== null);
  const asked = paths.filter((_, i) => shaped[i] === true);
  if (asked.length === 0) return paths.map(() => false);
  const tracked = new Set<string>();
  for (let from = 0; from < asked.length; from += PATHS_PER_CALL) {
    const chunk = asked.slice(from, from + PATHS_PER_CALL);
    const listed = await filesGit(place, ['ls-files', '-z', '--cached', '--', ...chunk.map(literalPathspec)], SHARED_TREE_LIST_MAX_BYTES);
    if (listed.code !== 0) return paths.map(() => false);
    for (const record of recordsOf(listed.stdout)) tracked.add(record);
  }
  const ignored = new Set<string>();
  const checked = await filesGit(place, ['check-ignore', '-z', '--stdin', '--no-index'], SHARED_TREE_LIST_MAX_BYTES, `${asked.join('\0')}\0`);
  // 0: one or more matched; 1: none matched; anything else: git could not say.
  if (checked.code !== 0 && checked.code !== 1) return paths.map(() => false);
  for (const record of recordsOf(checked.stdout)) ignored.add(record);
  return paths.map((path, i) => shaped[i] === true && (tracked.has(path) || !ignored.has(path)));
}

// ---------------------------------------------------------------------------
// PHASE 383 (build/p383/SPEC.md D6): a copy the second Mac may adopt
// ---------------------------------------------------------------------------

/** What the second Mac reads of a copy it may adopt: each field null when git could not say. */
export interface CopyState {
  /** git's own top of the repository is the place's real path itself. */
  readonly toplevel: boolean;
  /** git's own worktree list names the place's real path. */
  readonly listed: boolean;
  /** The branch, or a detached HEAD's short id; null when git could not say. */
  readonly branch: string | null;
  /** How many records `git status` gives (untracked files among them); null when git could not say in its bound. */
  readonly changes: number | null;
}

/** The most a worktree list or a status may hold here before it is read as unknown. */
const COPY_ANSWER_BYTES = 4 * 1024 * 1024;

/** One git call of a copy's reading, settled: null when it failed or passed its bound, never a throw. */
async function settled(call: Promise<GitResult>): Promise<GitResult | null> {
  try {
    return await call;
  } catch {
    return null;
  }
}

/** The first line of an answer, trimmed, when it is exact text; else null. */
function firstLineOf(output: Buffer): string | null {
  const text = exactText(output);
  if (text === null) return null;
  const line = text.split('\n')[0]?.trim() ?? '';
  return line.length === 0 ? null : line;
}

/**
 * PHASE 383, D6: what a copy is, by git alone, every call through
 * {@link filesGit} (so FD8 reads it: the head, the emptied drivers,
 * `GIT_NO_LAZY_FETCH`, `--ignore-submodules=all` on its status). The branch and
 * the count are asked only once the folder is its repository's own top AND is
 * named by its worktree list (a planted `.git` file passes the first and fails
 * the second; `core.worktree` aimed elsewhere fails the first, §0.1 item 6).
 * Never throws; logs nothing.
 */
export async function copyStateOf(place: Place): Promise<CopyState> {
  const top = await settled(filesGit(place, ['rev-parse', '--show-toplevel'], SMALL_ANSWER_BYTES));
  const toplevel = top !== null && top.code === 0 && firstLineOf(top.stdout) === place.real;
  if (!toplevel) return { toplevel: false, listed: false, branch: null, changes: null };
  const list = await settled(filesGit(place, ['worktree', 'list', '--porcelain', '-z'], COPY_ANSWER_BYTES));
  const listed = list !== null && list.code === 0 && recordsOf(list.stdout).includes(`worktree ${place.real}`);
  if (!listed) return { toplevel: true, listed: false, branch: null, changes: null };
  let branch: string | null = null;
  const named = await settled(filesGit(place, ['symbolic-ref', '--quiet', '--short', 'HEAD'], SMALL_ANSWER_BYTES));
  if (named !== null && named.code === 0) branch = firstLineOf(named.stdout);
  else if (named !== null && named.code === 1) {
    // Exit 1 is a detached HEAD: drawn as its short id.
    const id = await settled(filesGit(place, ['rev-parse', '--short', 'HEAD'], SMALL_ANSWER_BYTES));
    if (id !== null && id.code === 0) branch = firstLineOf(id.stdout);
  }
  const status = await settled(
    filesGit(place, ['status', '--porcelain=v1', '-z', '--ignore-submodules=all', '--no-renames', '--untracked-files=normal'], COPY_ANSWER_BYTES)
  );
  const changes = status !== null && status.code === 0 ? status.stdout.toString('latin1').split('\0').filter((r) => r.length > 0).length : null;
  return { toplevel: true, listed: true, branch, changes };
}
