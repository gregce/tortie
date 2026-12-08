/**
 * THE OWNER'S FILES DOOR (Phase 382, build/p382/SPEC.md D7 to D18, §6.1): what
 * the five files routes of his door's peer table answer a Mac that joined a
 * Sessions share made with the box ticked (Files and history). A read-only view
 * of the shared folder: its listing, one file's two sides, the working changes,
 * a page of HEAD's history, and one commit's files or one file of it.
 *
 * ## Which folder, and only what git shows
 *
 * The folder is the VERIFIED device's stored scope's `project`, never a field
 * of the request (`../pocket/peer-server.ts` hands the port the device's
 * stored fields after its asks). Every path is held to his ruling 2 of
 * 2026-12-07, what git shows (`./files-git.ts`'s one grammar and its literal
 * listing, compared byte for byte), and a folder that is not the top of its
 * repository answers `notrepo` on every route.
 *
 * ## The folder is HELD, not pinned (D7; research 150 O4)
 *
 * Each read first holds the folder open by its real path through no link
 * (`./disk.ts`'s `holdFolder`), so its inode cannot be reused; checks that git's
 * `rev-parse --show-toplevel` is that real path; runs its git calls and reads
 * its bytes, proving after EVERY git call and every file read, and once more
 * before it answers, that the real path STILL names the held folder
 * (`sameFolder`), or answers `moved` and carries nothing. A folder renamed with
 * another between a pin and a read served the other folder's bytes (research
 * 150 a4); this is what refuses that. The held folder's own change time is
 * compared too, which APFS moves on any rename of the folder, so a folder
 * renamed away and back within one git call is seen as well; so is a change of
 * its top-level entries during the read, which is read once more before it
 * answers `moved`.
 *
 * ## Files by descriptor, git with nothing to run
 *
 * A working file is read only after git showed it, by descriptor, a regular
 * file alone, at most `REMOTE_FILE_MAX_BYTES` (`./disk.ts`'s `readShownAt`); a
 * link is never read. Every git call is `./files-git.ts`'s `filesGit`.
 *
 * ## Bounded, caught, quiet (D16, D17)
 *
 * A query is read strictly or answered null (404) with nothing read. ONE read
 * per device at a time, FIFO, at most {@link SHARED_FILES_WAITING_MAX} waiting
 * (one more is answered null); a read is bounded by {@link SHARED_FILES_READ_MS}
 * and every failure is caught into `failed`, never thrown into the handler.
 * `changes` runs at most ONE `git status` per folder per `SHARE_LIST_EVERY_MS`
 * from every Mac together (D13). Nothing here logs a path, a name, a sha, a
 * message or a byte: one line per status word per process.
 *
 * It imports no `fs`: every disk call is `./disk.ts`'s.
 */

import { createHash } from 'node:crypto';
import { join } from 'node:path';

import {
  SHARED_FILES_QUERY_KEYS,
  type SharedChangeEntry,
  type SharedChangesAnswer,
  type SharedCommitAnswer,
  type SharedCommitFileAnswer,
  type SharedFileAnswer,
  type SharedFilesSide,
  type SharedFilesStatus,
  type SharedLogAnswer,
  type SharedTreeAnswer,
  type SharedTreeEntry
} from '@shared/ipc/shared-files';
import { REMOTE_FILE_MAX_BYTES, REMOTE_HISTORY_MAX_COMMITS, REMOTE_HISTORY_PAGE, REMOTE_TREE_MAX_ENTRIES } from '@shared/ipc/machines';
import type { GitCommitFileState, GitGraphLogEntry } from '@shared/types';
import { gmuxErrorPayloadOf } from '../errors';
import { parseGraphLog, parseNameStatusZ, parsePorcelainV2Status } from '../git/parsers';
import { getLog } from '../log';
import { ANSWER_TIMEOUT_MS } from '../pocket/door/limits';
import type { PocketFilesRouteId } from '../pocket/door/table';
import { DOOR_ANSWER_MAX_BYTES } from '../pocket/door/wire';
import type { PocketPhoneFields } from '../pocket/pairing';
import type { PocketFilesPort } from '../pocket/peer-server';
import { holdFolder, kindAt, placeOf, readShownAt, sameFolder, type HeldFolder, type Place } from './disk';
import {
  SHARED_TREE_LIST_MAX_BYTES,
  exactText,
  filesGit,
  historyShows,
  literalPathspec,
  sharedPathSegments,
  shownExactly
} from './files-git';
import { SHARE_LIST_EVERY_MS } from './sessions';

const filesLog = getLog('sharing');

/** D17: one read of the files door is answered within this, below the door's own answer clock. */
export const SHARED_FILES_READ_MS = 10_000;

/** D17: at most this many reads of one device wait behind the one in flight; one more is answered null. */
export const SHARED_FILES_WAITING_MAX = 4;

/** D11: the depths a `tree` read may ask; absent is the deepest. */
const TREE_DEPTH_MAX = 3;

/** How often a waiting read asks whether the door is closing. */
const CLOSING_POLL_MS = 100;

/** What one small git answer (a sha, a type, a name) may hold. */
const SMALL_ANSWER_BYTES = 64 * 1024;

/** One blob read: the face's cap and one byte past it. */
const BLOB_READ_BYTES = REMOTE_FILE_MAX_BYTES + 1;

/**
 * The graph walk's format with no decoration and no signature field (D14): the
 * local graph's eight fields, `%D` left empty so `parseGraphLog` reads it as no
 * refs, and never `%G`.
 */
const SHARED_LOG_FORMAT = '%H%x1f%h%x1f%P%x1f%an%x1f%ae%x1f%at%x1f%x1f%s';

/** What the port is handed; production passes none. */
export interface FilesPortDeps {
  now?(): number;
  /** A folder's place: `./disk.ts`'s `placeOf` unless a test hands another. */
  place?(folder: string): Place | null;
}

// ---------------------------------------------------------------------------
// Strict queries (D16)
// ---------------------------------------------------------------------------

/**
 * D16: the query, read strictly, or null: each key one of the route's own
 * ({@link SHARED_FILES_QUERY_KEYS}), each at most once. Nothing is read from a
 * query that is not whole.
 */
function strictQueryOf(route: PocketFilesRouteId, query: URLSearchParams): Map<string, string> | null {
  const allowed = SHARED_FILES_QUERY_KEYS[route];
  const out = new Map<string, string>();
  for (const [key, value] of query) {
    if (!allowed.includes(key) || out.has(key)) return null;
    out.set(key, value);
  }
  // Each route's required keys, and every number inside its bound, before anything is read.
  switch (route) {
    case 'tree':
      if (!out.has('path') || (out.has('depth') && boundedNumberOf(out.get('depth'), 1, TREE_DEPTH_MAX) === null)) return null;
      break;
    case 'file':
      if (!out.has('path')) return null;
      break;
    case 'log':
      if (out.has('skip') && boundedNumberOf(out.get('skip'), 0, REMOTE_HISTORY_MAX_COMMITS - 1) === null) return null;
      if (out.has('count') && boundedNumberOf(out.get('count'), 1, REMOTE_HISTORY_PAGE) === null) return null;
      break;
    case 'commit':
      if (!out.has('sha') || (out.has('orig') && !out.has('path'))) return null;
      break;
    case 'changes':
      break;
  }
  return out;
}

/** A decimal with no sign and no leading zero, inside `[min, max]`, or null (D16). */
function boundedNumberOf(text: string | undefined, min: number, max: number): number | null {
  if (text === undefined || !/^(0|[1-9][0-9]{0,8})$/.test(text)) return null;
  const n = Number(text);
  return n >= min && n <= max ? n : null;
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

/** A NUL-separated listing's records as BYTES, so a name that is not UTF-8 can be told and left out. */
function* rawRecordsOf(output: Buffer): Generator<Buffer> {
  // A generator (the fix round): a composer reading a long listing in slices
  // splits nothing ahead of the slice it is in.
  let from = 0;
  for (let at = output.indexOf(0, from); at !== -1; at = output.indexOf(0, from)) {
    yield output.subarray(from, at);
    from = at + 1;
  }
  if (from < output.length) yield output.subarray(from);
}

/**
 * THE FIX ROUND (the attack lens's A5): how many records a composer handles
 * before it hands the owner's main thread back. A root listing of 60,000 index
 * entries held main 159 to 174 ms in one block, and every key of his own
 * sessions passes through main; in slices of this many each block is a few ms.
 */
const RECORDS_PER_SLICE = 2_048;

/** The same for a file's size and time, each an open and a `fstat`: a smaller slice. */
const DISK_READS_PER_SLICE = 256;

/** Hand main's thread back for one turn, between two slices of a long listing. */
function nextTurn(): Promise<void> {
  return new Promise((resolve) => setImmediate(resolve));
}

const FATAL_UTF8 = new TextDecoder('utf-8', { fatal: true });

/** A record as text, or null when it is not valid UTF-8 (D11, F13). */
function textOf(record: Buffer): string | null {
  try {
    return FATAL_UTF8.decode(record);
  } catch {
    return null;
  }
}

/** One side of a file (D10): its bytes as base64, its size, cut and binary flags. */
function sideOf(head: Buffer, size: number): SharedFilesSide {
  const sent = head.subarray(0, REMOTE_FILE_MAX_BYTES);
  const binary = sent.includes(0);
  return { b64: binary ? '' : sent.toString('base64'), bytes: size, truncated: size > REMOTE_FILE_MAX_BYTES, binary };
}

/** Is a lowercase hex sha of the repository's length (D15)? */
function isShaOf(text: string | undefined, length: number): text is string {
  return typeof text === 'string' && text.length === length && /^[0-9a-f]+$/.test(text);
}

/** The one line a git answer carries, its newline taken off, or null for a failed call or (the second fix round) bytes that are not exact UTF-8. */
function lineOf(result: { code: number; stdout: Buffer }): string | null {
  if (result.code !== 0) return null;
  const text = exactText(result.stdout);
  if (text === null) return null;
  return text.endsWith('\n') ? text.slice(0, -1) : text;
}

/** Was a git call refused because its answer passed its cap (`runGit`'s own words)? */
function overCap(err: unknown): boolean {
  return gmuxErrorPayloadOf(err)?.message === 'A git command produced too much output.';
}

/** Is an answer, as JSON, inside the door's answer cap (D18)? */
function fits(answer: unknown): boolean {
  return Buffer.byteLength(JSON.stringify(answer), 'utf8') <= DOOR_ANSWER_MAX_BYTES;
}

// ---------------------------------------------------------------------------
// A read of a held folder (D7)
// ---------------------------------------------------------------------------

/** The folder was not the held folder when last asked: the read answers `moved` and carries nothing. */
class FolderMoved extends Error {
  constructor() {
    super('moved');
  }
}

/**
 * One read of a HELD folder: its place, and `still()`, which throws
 * {@link FolderMoved} unless the place's real path still names the held folder
 * (`./disk.ts`'s `sameFolder`). Asked after EVERY git call and every file read
 * of a composer, and once more before the answer leaves, so a folder renamed
 * with another during the read is refused as soon as it is seen.
 */
interface Reading {
  readonly place: Place;
  still(): void;
}

/** One git call of a reading, the folder proved still the held one after it. */
async function git(r: Reading, args: readonly string[], cap: number, keepFirst = false): Promise<Awaited<ReturnType<typeof filesGit>>> {
  const out = await filesGit(r.place, args, cap, undefined, keepFirst);
  r.still();
  return out;
}

/** {@link shownExactly} of a reading, the folder proved after it. */
async function shown(r: Reading, path: string): Promise<boolean> {
  const out = await shownExactly(r.place, path);
  r.still();
  return out;
}

/** {@link historyShows} of a reading, the folder proved after it. */
async function history(r: Reading, paths: readonly string[]): Promise<readonly boolean[]> {
  const out = await historyShows(r.place, paths);
  r.still();
  return out;
}

/** {@link readShownAt} of a reading, the folder proved right after it, in the same turn. */
function readAt(r: Reading, segments: readonly string[], cap: number): ReturnType<typeof readShownAt> {
  const out = readShownAt(r.place, segments, cap);
  r.still();
  return out;
}

/**
 * THE FIX ROUND (the attack lens's A5): each listed path's size and time, for
 * the `changes` revision alone (no byte is read, `cap` is 0), in slices that
 * hand main's thread back, and the folder proved ONCE after the last, where
 * one proof per path had held main 57 to 71 ms over 4,000 changes. The marks
 * only decide whether the joining Mac reads again; every byte it is sent is
 * read and proved by its own route.
 */
async function sizesAt(r: Reading, paths: readonly string[], cap: number): Promise<string[]> {
  const marks: string[] = [];
  for (const [at, listedPath] of paths.entries()) {
    if (at > 0 && at % DISK_READS_PER_SLICE === 0) await nextTurn();
    const segments = sharedPathSegments(listedPath);
    const read = segments === null ? null : readShownAt(r.place, segments, cap);
    marks.push(`\0${listedPath}\0${read === null ? '-' : typeof read === 'string' ? read : `${String(read.size)}:${String(read.mtimeMs)}`}`);
  }
  r.still();
  return marks;
}

// ---------------------------------------------------------------------------
// The five composers (D11 to D15)
// ---------------------------------------------------------------------------

/** The empty answers each route carries for a word that carries nothing. */
function emptyAnswerOf(route: PocketFilesRouteId, status: SharedFilesStatus, q: Map<string, string>): unknown {
  switch (route) {
    case 'tree':
      return { status, path: q.get('path') ?? '', depth: 0, entries: [], total: 0, truncated: false, hidden: 0 } satisfies SharedTreeAnswer;
    case 'file':
      return { status, path: q.get('path') ?? '', work: null, head: null } satisfies SharedFileAnswer;
    case 'changes':
      return { status, revision: '', head: null, branch: null, files: [], untracked: [], total: 0, hidden: 0 } satisfies SharedChangesAnswer;
    case 'log':
      return { status, head: null, branch: null, entries: [], skip: 0, hasMore: false } satisfies SharedLogAnswer;
    case 'commit':
      return q.has('path')
        ? ({ status, sha: q.get('sha') ?? '', path: q.get('path') ?? '', old: null, new: null } satisfies SharedCommitFileAnswer)
        : ({ status, sha: q.get('sha') ?? '', files: [], hidden: 0 } satisfies SharedCommitAnswer);
  }
}

/** The tracked entries of a listing: mode and path, from `ls-files -z -s --cached`. */
function* stagedEntriesOf(output: Buffer): Generator<{ mode: string; raw: Buffer }> {
  for (const record of rawRecordsOf(output)) {
    const tab = record.indexOf(0x09);
    if (tab < 0) continue;
    const space = record.indexOf(0x20);
    yield { mode: record.subarray(0, space < 0 || space > tab ? tab : space).toString('latin1'), raw: record.subarray(tab + 1) };
  }
}

/**
 * D11: one folder's listing to a depth of at most three, derived from git's
 * own listed paths. A folder is a folder holding a shown file; a tracked link
 * (mode 120000) a leaf never read; a submodule (160000) and an untracked nested
 * repository (`name/`) a folder with nothing under it; an untracked link told
 * by `kindAt`. A name that is not UTF-8 or holds a control character is left
 * out and counted.
 */
async function treeOf(r: Reading, q: Map<string, string>): Promise<SharedTreeAnswer | null> {
  const path = q.get('path');
  const depthText = q.get('depth');
  const depth = depthText === undefined ? TREE_DEPTH_MAX : boundedNumberOf(depthText, 1, TREE_DEPTH_MAX);
  if (path === undefined || depth === null) return null;
  const asked = sharedPathSegments(path, true);
  const base = { path, depth, entries: [], total: 0, truncated: false, hidden: 0 };
  if (asked === null) return { ...base, status: 'notshown' };
  const spec = asked.length === 0 ? [] : ['--', literalPathspec(path)];
  let staged: Buffer;
  let others: Buffer;
  try {
    const a = await git(r, ['ls-files', '-z', '-s', '--cached', ...spec], SHARED_TREE_LIST_MAX_BYTES);
    const b = await git(r, ['ls-files', '-z', '--others', '--exclude-standard', ...spec], SHARED_TREE_LIST_MAX_BYTES);
    if (a.code !== 0 || b.code !== 0) return { ...base, status: 'failed' };
    staged = a.stdout;
    others = b.stdout;
  } catch (err) {
    return { ...base, status: overCap(err) ? 'toolarge' : 'failed' };
  }
  const prefix = asked.length === 0 ? '' : `${path}/`;
  /** Every listed path under the asked folder, with what it is. */
  const listed: { rel: string; link: boolean; nested: boolean; untracked: boolean }[] = [];
  let hidden = 0;
  let nestedSelf = false;
  const take = (raw: Buffer, link: boolean, nested: boolean, untracked: boolean): void => {
    const text = textOf(raw);
    if (text === null) {
      hidden += 1;
      return;
    }
    let full = text;
    let isNested = nested;
    if (untracked && full.endsWith('/')) {
      // An untracked nested repository: git lists the folder and never enters it.
      full = full.slice(0, -1);
      isNested = true;
    }
    // The asked path itself: a nested repository is a folder with nothing
    // under it (answered empty); a file is not a folder git shows.
    if (prefix !== '' && full === path) {
      if (isNested) nestedSelf = true;
      return;
    }
    if (!full.startsWith(prefix)) return;
    if (sharedPathSegments(full) === null) {
      // A control character, or a segment never served: left out. Counted only for a name a person cannot read.
      if (/[\u0000-\u001f\u007f-\u009f]/.test(full)) hidden += 1;
      return;
    }
    listed.push({ rel: full.slice(prefix.length), link, nested: isNested, untracked });
  };
  // THE FIX ROUND (A5): main's thread handed back between slices of a long listing.
  let handled = 0;
  for (const entry of stagedEntriesOf(staged)) {
    take(entry.raw, entry.mode === '120000', entry.mode === '160000', false);
    if (++handled % RECORDS_PER_SLICE === 0) await nextTurn();
  }
  for (const raw of rawRecordsOf(others)) {
    take(raw, false, false, true);
    if (++handled % RECORDS_PER_SLICE === 0) await nextTurn();
  }
  // A folder git shows nothing under (an ignored or absent folder, or a file) is not shown.
  if (prefix !== '' && listed.length === 0) return { ...base, status: nestedSelf ? 'ok' : 'notshown', hidden };
  // Entries to the depth asked, folders derived from the paths under them.
  const byPath = new Map<string, SharedTreeEntry>();
  for (const [at, item] of listed.entries()) {
    // An untracked entry asks the disk what it is (`kindAt`), so the smaller slice.
    if (at > 0 && at % DISK_READS_PER_SLICE === 0) await nextTurn();
    const segments = item.rel.split('/');
    const reach = Math.min(depth, segments.length);
    for (let d = 1; d <= reach; d += 1) {
      const rel = segments.slice(0, d).join('/');
      const full = `${prefix}${rel}`;
      if (d < segments.length) {
        if (!byPath.has(full)) byPath.set(full, { path: full, kind: 'dir' });
        continue;
      }
      if (item.nested) {
        byPath.set(full, { path: full, kind: 'dir', nested: true });
      } else if (item.link || (item.untracked && kindAt(join(r.place.real, full)) === 'link')) {
        byPath.set(full, { path: full, kind: 'file', link: 'leaf' });
      } else if (!byPath.has(full)) {
        byPath.set(full, { path: full, kind: 'file' });
      }
    }
  }
  const total = byPath.size;
  let entries = await firstByPath([...byPath.values()], REMOTE_TREE_MAX_ENTRIES);
  let answer: SharedTreeAnswer = { status: 'ok', path, depth, entries, total, truncated: total > entries.length, hidden };
  // Cut further so the encoded answer stays inside the door's answer cap (D11, D18).
  while (!fits(answer) && entries.length > 0) {
    entries = entries.slice(0, Math.floor(entries.length / 2));
    answer = { ...answer, entries, truncated: true };
  }
  return answer;
}

/** The order a listing's entries are sent in: by path, as UTF-16 units compare. */
function byEntryPath(a: SharedTreeEntry, b: SharedTreeEntry): number {
  return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
}

/**
 * THE FIX ROUND (A5): the first `keep` entries by path, as one sort of them all
 * would give them, sorted a slice at a time with main's thread handed back
 * between slices and the slices then merged only as far as `keep`.
 */
async function firstByPath(items: readonly SharedTreeEntry[], keep: number): Promise<SharedTreeEntry[]> {
  const runs: SharedTreeEntry[][] = [];
  for (let from = 0; from < items.length; from += RECORDS_PER_SLICE) {
    await nextTurn();
    runs.push(items.slice(from, from + RECORDS_PER_SLICE).sort(byEntryPath));
  }
  const at = runs.map(() => 0);
  const out: SharedTreeEntry[] = [];
  while (out.length < keep) {
    let best = -1;
    for (let i = 0; i < runs.length; i += 1) {
      const head = runs[i]?.[at[i] ?? 0];
      if (head === undefined) continue;
      const bestHead = best === -1 ? undefined : runs[best]?.[at[best] ?? 0];
      if (bestHead === undefined || head.path < bestHead.path) best = i;
    }
    if (best === -1) break;
    const run = runs[best] as SharedTreeEntry[];
    out.push(run[at[best] ?? 0] as SharedTreeEntry);
    at[best] = (at[best] ?? 0) + 1;
  }
  return out;
}

/** HEAD's copy of one tracked path, capped as D12 says, or null when HEAD does not hold it. */
async function headSideOf(r: Reading, rev: string): Promise<SharedFilesSide | null> {
  const sized = await git(r, ['cat-file', '-s', '--end-of-options', rev], SMALL_ANSWER_BYTES);
  const sizeText = lineOf(sized);
  if (sizeText === null || !/^[0-9]{1,15}$/.test(sizeText)) return null;
  const size = Number(sizeText);
  // THE FIX ROUND (the matrix lens): a blob past the face's cap sends its
  // FIRST 90,000 bytes and its size, as the working side does, so an
  // unchanged large file draws two equal sides rather than one wholly added.
  const over = size > REMOTE_FILE_MAX_BYTES;
  const blob = await git(r, ['cat-file', 'blob', '--end-of-options', rev], over ? REMOTE_FILE_MAX_BYTES : BLOB_READ_BYTES, over);
  if (blob.code !== 0) return null;
  return sideOf(blob.stdout, size);
}

/** The index's mode for one exact path, or null when the index does not track it. */
async function indexModeOf(r: Reading, path: string): Promise<string | null> {
  const listed = await git(r, ['ls-files', '-z', '-s', '--cached', '--', literalPathspec(path)], SMALL_ANSWER_BYTES);
  if (listed.code !== 0) return null;
  for (const entry of stagedEntriesOf(listed.stdout)) if (textOf(entry.raw) === path) return entry.mode;
  return null;
}

/**
 * D12: one shown file, both sides. Membership first (what git shows), then the
 * working bytes by descriptor, then HEAD's side when the index tracks it and
 * HEAD holds it, `'same'` when it equals the working bytes sent.
 */
async function fileOf(r: Reading, q: Map<string, string>): Promise<SharedFileAnswer | null> {
  const path = q.get('path');
  if (path === undefined) return null;
  const segments = sharedPathSegments(path);
  if (segments === null || !(await shown(r, path))) return { status: 'notshown', path, work: null, head: null };
  const mode = await indexModeOf(r, path);
  if (mode === '120000') return { status: 'link', path, work: null, head: null };
  const work = readAt(r, segments, REMOTE_FILE_MAX_BYTES);
  if (work === 'link' || work === 'notfile') return { status: work, path, work: null, head: null };
  const workSide = work === null ? null : sideOf(work.head, work.size);
  const head = mode === null ? null : await headSideOf(r, `HEAD:${path}`);
  // `'same'` when HEAD's side is the working side as SENT: its size and the
  // bytes sent equal. Never when either side was cut at 90,000 bytes (the
  // second fix round, the reverify's R3): a change past the cut at the same
  // size would read `same` while Changes lists the file.
  const same =
    head !== null &&
    workSide !== null &&
    work !== null &&
    !head.truncated &&
    !workSide.truncated &&
    head.truncated === workSide.truncated &&
    head.bytes === workSide.bytes &&
    head.b64 === workSide.b64 &&
    head.binary === workSide.binary;
  return { status: 'ok', path, work: workSide, head: same ? 'same' : head };
}

/** What `changes` composes, cached per folder for {@link SHARE_LIST_EVERY_MS} (D13). */
async function changesOf(r: Reading): Promise<SharedChangesAnswer> {
  const empty: SharedChangesAnswer = { status: 'failed', revision: '', head: null, branch: null, files: [], untracked: [], total: 0, hidden: 0 };
  let raw: Buffer;
  try {
    // THE FIX ROUND (the attack lens's A1): `status` recurses into a
    // submodule, whose own config names filter drivers this Mac never
    // emptied; `--ignore-submodules=all` keeps git out of every submodule, so
    // nothing a submodule names runs on another Mac's ask (D9). A submodule is
    // a folder with nothing under it here, as the listing draws it (D11).
    const status = await git(r, ['status', '--porcelain=v2', '-z', '--branch', '--untracked-files=all', '--ignore-submodules=all'], SHARED_TREE_LIST_MAX_BYTES);
    if (status.code !== 0) return empty;
    raw = status.stdout;
  } catch (err) {
    return { ...empty, status: overCap(err) ? 'toolarge' : 'failed' };
  }
  const parsed = parsePorcelainV2Status(raw.toString('utf8'));
  const files: SharedChangeEntry[] = [];
  const untracked: string[] = [];
  let hidden = 0;
  const origs = parsed.files.filter((f) => f.origPath !== undefined).map((f) => f.origPath as string);
  const origShown = new Map<string, boolean>();
  if (origs.length > 0) {
    const shown = await history(r, origs);
    origs.forEach((orig, i) => origShown.set(orig, shown[i] === true));
  }
  for (const file of parsed.files) {
    if (file.indexState === '!') continue;
    // A name with a control character, or (decoded with U+FFFD) one that was not UTF-8, is left out and counted.
    if (sharedPathSegments(file.path) === null || file.path.includes('\uFFFD') || (file.origPath ?? '').includes('\uFFFD')) {
      hidden += 1;
      continue;
    }
    if (file.indexState === '?') {
      untracked.push(file.path);
      continue;
    }
    const orig = file.origPath ?? null;
    if (orig !== null && origShown.get(orig) !== true) {
      hidden += 1;
      continue;
    }
    files.push({ path: file.path, orig, index: file.indexState, work: file.worktreeState });
  }
  const head = parsed.oid ?? null;
  // The revision moves when HEAD, the porcelain or any listed file's size or time moves.
  const digest = createHash('sha256');
  digest.update(`${head ?? ''}\0`);
  digest.update(raw);
  for (const mark of await sizesAt(r, [...files.map((f) => f.path), ...untracked].slice(0, REMOTE_TREE_MAX_ENTRIES), 0)) digest.update(mark);
  return {
    status: 'ok',
    revision: digest.digest('hex').slice(0, 16),
    head,
    branch: parsed.branch ?? null,
    files: files.slice(0, REMOTE_TREE_MAX_ENTRIES),
    untracked: untracked.slice(0, REMOTE_TREE_MAX_ENTRIES),
    total: files.length + untracked.length,
    hidden
  };
}

/** HEAD's commit and the checked-out branch's name, or nulls. */
async function headAndBranchOf(r: Reading): Promise<{ head: string | null; branch: string | null }> {
  const head = lineOf(await git(r, ['rev-parse', '--verify', '-q', '--end-of-options', 'HEAD^{commit}'], SMALL_ANSWER_BYTES));
  const branch = lineOf(await git(r, ['symbolic-ref', '-q', '--short', 'HEAD'], SMALL_ANSWER_BYTES));
  return { head: head !== null && head.length > 0 ? head : null, branch: branch !== null && branch.length > 0 ? branch : null };
}

/** D14: a page of HEAD's ancestry, refs only the checked-out branch's name on HEAD's own row. */
async function logOf(r: Reading, q: Map<string, string>): Promise<SharedLogAnswer | null> {
  const skip = q.has('skip') ? boundedNumberOf(q.get('skip'), 0, REMOTE_HISTORY_MAX_COMMITS - 1) : 0;
  const count = q.has('count') ? boundedNumberOf(q.get('count'), 1, REMOTE_HISTORY_PAGE) : REMOTE_HISTORY_PAGE;
  if (skip === null || count === null) return null;
  const { head, branch } = await headAndBranchOf(r);
  if (head === null) return { status: 'ok', head: null, branch, entries: [], skip, hasMore: false };
  const walked = await git(
    r,
    [
      'log',
      '-z',
      '--topo-order',
      '--no-ext-diff',
      '--no-textconv',
      `--format=${SHARED_LOG_FORMAT}`,
      `--skip=${String(skip)}`,
      `--max-count=${String(count + 1)}`,
      '--end-of-options',
      'HEAD',
      '--'
    ],
    SHARED_TREE_LIST_MAX_BYTES
  );
  if (walked.code !== 0) return { status: 'failed', head, branch, entries: [], skip, hasMore: false };
  const parsed = parseGraphLog(walked.stdout.toString('utf8'));
  const entries: GitGraphLogEntry[] = parsed.slice(0, count).map((entry) => ({
    ...entry,
    refs:
      entry.hash === head && branch !== null
        ? [{ kind: 'localBranch', name: branch, fullName: `refs/heads/${branch}`, current: true }]
        : []
  }));
  return { status: 'ok', head, branch, entries, skip, hasMore: parsed.length > count };
}

/** The repository's object name length: 40, or 64 in a SHA-256 repository. */
async function shaLengthOf(r: Reading): Promise<number> {
  const format = lineOf(await git(r, ['rev-parse', '--show-object-format'], SMALL_ANSWER_BYTES));
  return format === 'sha256' ? 64 : 40;
}

/**
 * D15: one commit in HEAD's ancestry, its files (each side held to THE HISTORY
 * RULE, the rest counted), or one file's two sides. A sha that is not a commit
 * in HEAD's ancestry is `notshown`, with nothing read.
 */
async function commitOf(r: Reading, q: Map<string, string>): Promise<SharedCommitAnswer | SharedCommitFileAnswer | null> {
  const sha = q.get('sha');
  const path = q.get('path');
  const orig = q.get('orig');
  if (sha === undefined || (orig !== undefined && path === undefined)) return null;
  const noList: SharedCommitAnswer = { status: 'notshown', sha, files: [], hidden: 0 };
  const noPair = (status: SharedFilesStatus): SharedCommitFileAnswer => ({ status, sha, path: path ?? '', old: null, new: null });
  const refused = path === undefined ? noList : noPair('notshown');
  if (!isShaOf(sha, await shaLengthOf(r))) return refused;
  if (path !== undefined && (sharedPathSegments(path) === null || (orig !== undefined && sharedPathSegments(orig) === null))) return refused;
  const type = lineOf(await git(r, ['cat-file', '-t', '--end-of-options', sha], SMALL_ANSWER_BYTES));
  if (type !== 'commit') return refused;
  const ancestor = await git(r, ['merge-base', '--is-ancestor', '--end-of-options', sha, 'HEAD'], SMALL_ANSWER_BYTES);
  if (ancestor.code !== 0) return refused;
  const parents = (lineOf(await git(r, ['rev-list', '--parents', '--max-count=1', '--end-of-options', sha], SMALL_ANSWER_BYTES)) ?? '')
    .split(' ')
    .slice(1)
    .filter((p) => p.length > 0);
  const first = parents[0] ?? null;
  if (path === undefined) {
    const diffArgs = ['diff-tree', '-r', '-z', '--no-commit-id', '--name-status', '-M', '--root', '--no-ext-diff', '--no-textconv', '--end-of-options'];
    let listed: Buffer;
    try {
      const diff = await git(r, first !== null && parents.length > 1 ? [...diffArgs, first, sha] : [...diffArgs, sha], SHARED_TREE_LIST_MAX_BYTES);
      if (diff.code !== 0) return { ...noList, status: 'failed' };
      listed = diff.stdout;
    } catch (err) {
      return { ...noList, status: overCap(err) ? 'toolarge' : 'failed' };
    }
    const entries = parseNameStatusZ(listed.toString('utf8'));
    // THE HISTORY RULE on BOTH sides of every entry, asked before any is listed.
    const sides = entries.flatMap((e) => (e.origPath === undefined ? [e.path] : [e.path, e.origPath]));
    const shown = await history(r, sides);
    const files: { path: string; orig?: string; status: GitCommitFileState }[] = [];
    let hidden = 0;
    let at = 0;
    for (const entry of entries) {
      const pathShown = shown[at] === true;
      const origShown = entry.origPath === undefined ? true : shown[at + 1] === true;
      at += entry.origPath === undefined ? 1 : 2;
      // A name that was not UTF-8 (decoded with U+FFFD) is left out and counted, as a listing's is.
      const unreadable = entry.path.includes('\uFFFD') || (entry.origPath ?? '').includes('\uFFFD');
      if (!pathShown || !origShown || unreadable) {
        hidden += 1;
        continue;
      }
      files.push(entry.origPath === undefined ? { path: entry.path, status: entry.status } : { path: entry.path, orig: entry.origPath, status: entry.status });
    }
    const answer: SharedCommitAnswer = { status: 'ok', sha, files, hidden };
    return fits(answer) ? answer : { ...noList, status: 'toolarge' };
  }
  const sides = orig === undefined ? [path] : [path, orig];
  const shown = await history(r, sides);
  if (!shown.every((s) => s)) return noPair('notshown');
  const newSide = await headSideOf(r, `${sha}:${path}`);
  const oldSide = first === null ? null : await headSideOf(r, `${first}:${orig ?? path}`);
  return { status: 'ok', sha, path, old: oldSide, new: newSide };
}

// ---------------------------------------------------------------------------
// The port
// ---------------------------------------------------------------------------

/** One device's queue: one read in flight, FIFO behind it (D17). */
interface DeviceQueue {
  running: boolean;
  readonly waiting: Array<(go: boolean) => void>;
}

/**
 * THE OWNER'S FILES PORT (D6, D17): what `../pocket/ipc.ts` hands the peer
 * handler as `files`. Every read is the verified device's, on its stored
 * scope's folder.
 */
export function createFilesPort(deps: FilesPortDeps = {}): PocketFilesPort {
  const now = (): number => deps.now?.() ?? Date.now();
  const placeFor = (folder: string): Place | null => (deps.place === undefined ? placeOf(folder) : deps.place(folder));
  const queues = new Map<string, DeviceQueue>();
  /** D13: the last `changes` answer per real path, and the one in flight. */
  const statusCache = new Map<string, { at: number; answer: SharedChangesAnswer }>();
  const statusFlights = new Map<string, Promise<SharedChangesAnswer>>();
  /** D17: one line per status word per process, never a value. */
  const said = new Set<string>();
  const say = (word: string): void => {
    if (said.has(word)) return;
    said.add(word);
    filesLog.warn(`a shared files read answered ${word}`);
  };

  /** Wait for this device's turn, or answer false when too many wait (D17). */
  const turn = (id: string): Promise<boolean> => {
    let queue = queues.get(id);
    if (queue === undefined) {
      queue = { running: false, waiting: [] };
      queues.set(id, queue);
    }
    if (!queue.running) {
      queue.running = true;
      return Promise.resolve(true);
    }
    if (queue.waiting.length >= SHARED_FILES_WAITING_MAX) return Promise.resolve(false);
    const q = queue;
    return new Promise((resolve) => q.waiting.push(resolve));
  };
  const done = (id: string): void => {
    const queue = queues.get(id);
    if (queue === undefined) return;
    const next = queue.waiting.shift();
    if (next !== undefined) next(true);
    else queues.delete(id);
  };

  /** D13: one `changes` per real path per {@link SHARE_LIST_EVERY_MS}, from every Mac together. */
  const cachedChanges = (r: Reading): Promise<SharedChangesAnswer> => {
    const place = r.place;
    const cached = statusCache.get(place.real);
    if (cached !== undefined && now() - cached.at < SHARE_LIST_EVERY_MS) return Promise.resolve(cached.answer);
    const flying = statusFlights.get(place.real);
    if (flying !== undefined) return flying;
    const run = changesOf(r)
      .then((answer) => {
        if (answer.status === 'ok') statusCache.set(place.real, { at: now(), answer });
        return answer;
      })
      .finally(() => statusFlights.delete(place.real));
    statusFlights.set(place.real, run);
    return run;
  };

  /**
   * One read, start to answer: the folder HELD, its toplevel checked, the
   * route's composer, then the folder proved the same (D7). Every failure is
   * `failed`; nothing is thrown.
   */
  const compose = async (folder: string, route: PocketFilesRouteId, q: Map<string, string>): Promise<unknown | null> => {
    const place = placeFor(folder);
    if (place === null) return emptyAnswerOf(route, 'failed', q);
    let held: HeldFolder | null = null;
    try {
      held = holdFolder(place);
      if (held === null) return emptyAnswerOf(route, 'failed', q);
      const hold = held;
      const r: Reading = {
        place,
        still: () => {
          if (!sameFolder(place, hold)) throw new FolderMoved();
        }
      };
      const top = lineOf(await git(r, ['rev-parse', '--show-toplevel'], SMALL_ANSWER_BYTES));
      if (top !== place.real) return emptyAnswerOf(route, 'notrepo', q);
      let answer: unknown | null;
      switch (route) {
        case 'tree':
          answer = await treeOf(r, q);
          break;
        case 'file':
          answer = await fileOf(r, q);
          break;
        case 'changes':
          answer = await cachedChanges(r);
          break;
        case 'log':
          answer = await logOf(r, q);
          break;
        case 'commit':
          answer = await commitOf(r, q);
          break;
      }
      if (answer === null) return null;
      // THE AFTER-PROOF (D7): the real path still names the held folder.
      if (!sameFolder(place, held)) return emptyAnswerOf(route, 'moved', q);
      return fits(answer) ? answer : emptyAnswerOf(route, 'toolarge', q);
    } catch (err) {
      return emptyAnswerOf(route, err instanceof FolderMoved ? 'moved' : 'failed', q);
    } finally {
      held?.release();
    }
  };

  const composeAgain = async (folder: string, route: PocketFilesRouteId, q: Map<string, string>): Promise<unknown | null> => {
    // A read the folder moved under is read once more, from a fresh hold: a
    // folder whose top-level entries changed during the read reads as moved
    // too, and one honest change should not cost an answer. Twice is `moved`.
    const first = await compose(folder, route, q);
    if (first === null || typeof first !== 'object' || (first as { status?: unknown }).status !== 'moved') return first;
    return compose(folder, route, q);
  };

  return {
    async read(device: PocketPhoneFields, route: PocketFilesRouteId, query: URLSearchParams, closing: () => boolean): Promise<unknown | null> {
      const scope = device.scope;
      if (scope === undefined) return null;
      // D16: strict, before anything is read or queued.
      const q = strictQueryOf(route, query);
      if (q === null) return null;
      if (!(await turn(device.id))) return null;
      let timer: ReturnType<typeof setTimeout> | undefined;
      let poll: ReturnType<typeof setInterval> | undefined;
      try {
        if (closing()) return null;
        const bound = new Promise<'late' | 'closing'>((resolve) => {
          // Never past the door's own answer clock, whatever this bound reads.
          timer = setTimeout(() => resolve('late'), Math.min(SHARED_FILES_READ_MS, ANSWER_TIMEOUT_MS));
          poll = setInterval(() => {
            if (closing()) resolve('closing');
          }, CLOSING_POLL_MS);
          timer.unref?.();
          poll.unref?.();
        });
        const work = composeAgain(scope.project, route, q);
        const won = await Promise.race([work, bound]);
        if (won === 'closing') return null;
        const answer = won === 'late' ? emptyAnswerOf(route, 'failed', q) : won;
        if (answer !== null && typeof answer === 'object' && 'status' in answer) {
          const status = (answer as { status: unknown }).status;
          if (status === 'failed' || status === 'moved') say(String(status));
        }
        return answer;
      } finally {
        if (timer !== undefined) clearTimeout(timer);
        if (poll !== undefined) clearInterval(poll);
        done(device.id);
      }
    },
    deviceRemoved(deviceId: string): void {
      const queue = queues.get(deviceId);
      if (queue === undefined) return;
      for (const wake of queue.waiting.splice(0)) wake(false);
    }
  };
}
