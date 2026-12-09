/**
 * The shared folder on disk (Phase 379, build/p379/SPEC.md D2, D6, D7, D8):
 * `<project>/.tortie-shared/`, which Tortie writes and RUNS NOTHING FROM
 * (refusal 1, D22). Its writer, its materializer, its rules walker and its
 * spool server. The hub (`./hub.ts`) never touches it; this module never runs
 * git.
 *
 * ## Every call through the one door (the third fix round, D2 whole)
 *
 * NOT ONE CALL HERE TOUCHES THE DISK BY ITSELF: every create, write, rename,
 * removal, listing and read goes through `./disk.ts`, which reaches the
 * project through no link at any folder above its last name, whenever the link
 * was put there (his ruling of 2026-12-03, after the second reverify made
 * Tortie delete a made-up home's `.ssh` through a link a confined process
 * swapped in). The project's REAL path is resolved once and is the place;
 * every folder below it is named, one component at a time. A folder Tortie
 * takes away leaves the project by ONE rename into the profile's trash before
 * anything inside it is removed (his ruling (a)), and stays where it is when
 * that rename cannot be made (another volume). So NOTHING IS WRITTEN OUTSIDE
 * `.tortie-shared/` but into Tortie's own trash, and no byte read here comes
 * from outside it (his rules, a request's body).
 *
 * ## The folder (D2)
 *
 * Made only when absent. From the project's real path down every component is
 * reached through no link, and a link at any of them refuses: a clone could
 * carry `.tortie-shared` as a link, or a `bin` or `.v` inside a planted folder
 * (attack-hub F1 to F3). The folder is made 0755, then its marker `.tortie` is
 * written `O_CREAT|O_EXCL|O_NOFOLLOW_ANY` holding the share id; a
 * `.tortie-shared` that exists without Tortie's marker for THIS share is
 * refused with one sentence and never written. Inside: `.gitignore` (`*`, so
 * the project's status, refs, stash, index, `info/exclude`, config and worktree
 * list do not move), `.tortie`, `.alive`, `me`, `names.json`, `bin/shared`
 * (0755, `./command.ts`'s bytes, rewritten when they differ), `.spool/`,
 * `.v/<version>/…`, `state` (a link to `.v/<tip>/state`) and, on the second
 * Mac, `rules` (a link to `.v/<accepted version>/rules`; on his Mac `rules` is
 * his real folder). Every file is written by a dot temp made through no link
 * and renamed over its name in a window (`./disk.ts`), so a link standing at a
 * name is replaced, never followed, and read through no link at any component,
 * a FIFO put there never holding main on the open.
 *
 * ## The question before an adoption (Phase 379.6, build/p3796/SPEC.md D1)
 *
 * `sharedFolderAdmits(project, shareId)` asks, WRITING NOTHING, what
 * `ensureSharedFolder` would answer for the marker: yes when the project holds
 * no `.tortie-shared`, or a real folder whose marker is `shareId`; no for every
 * other shape and on every error. It reads exactly as `ensureSharedFolder`
 * reads (the project's place, one `lstat` in a window, `markerOf`), so it
 * follows no link and never waits on a FIFO. The second Mac's setup
 * (`./setup.ts`) asks it before it adopts a copy, so a copy another share
 * holds (the first join's, after Leave) is passed over and never written.
 * Since Phase 383 (build/p383/SPEC.md D4) it reads through
 * `sharedFolderShape`, which reads the same way and answers in four words
 * (`absent`, `this`, `other`, `refused`), so the copy a person picks is told
 * "held by another shared project" apart from "not a folder Tortie can use".
 *
 * ## Materializing (D7)
 *
 * A version is written whole into `.v/<version>.tmp-<8 hex>/` (files 0644,
 * folders 0755, every file `O_CREAT|O_EXCL`, so a path twice fails the
 * version), renamed to `.v/<version>/`, then its half's link is swapped by
 * renaming a fresh link over it: a reader that resolved the link reads one whole
 * version, never half. The version before stays; older ones of the same half
 * go, at most `SWEPT_PER_TICK` a move. The temp folder is taken away in a
 * `finally`, so a failed write leaves the old version linked, logs one word and
 * grows nothing. A rules version is materialized only when its files ARE that
 * version (`rulesVersionOf`) and pass `rulesProblem`, so a session reads
 * exactly what the person accepted. A `state` that is not Tortie's link is
 * taken away before the swap, and so is a `rules` on the SECOND Mac (the
 * `member` role, the second fix round), never his real `rules` folder on his
 * Mac. A folder deleted underneath (`git clean -fdx`, `git stash --all`) is
 * made again by the next `ensureSharedFolder` and written by the next
 * materialize.
 *
 * ## Taking a path away
 *
 * A file, a link or a FIFO is unlinked in a window (its last name is the name
 * itself, never its target). An empty folder is removed where it stands. Any
 * other folder leaves the project by ONE rename into `<userData>/gmux/
 * sharing/trash/` and is emptied there off main's thread (`./disk.ts`), so
 * main never waits for a folder's size and nothing a project process does can
 * aim the removal outside the trash. On another volume the folder is left
 * where it stands, logged once, and not asked again in this process. A
 * `.trash-` folder the second fix round's build left in the project is taken
 * away the same way where this module looks.
 *
 * ## His rules folder (D6)
 *
 * `readRulesFolder` walks his real `rules/` folder by names in windows, and
 * reads every file through no link at any component, all or nothing: a link,
 * a FIFO or a socket, a dot entry (`.git` among them), a file over 262,144
 * bytes, the 257th file or one that is not UTF-8 names that file and its
 * reason, and the version `rulesProblem` then reads whole. Finder's own
 * `.DS_Store` is passed over and is never content. A link swapped in at
 * `rules` or below it while it is walked makes a read refuse, so no byte from
 * outside the project is ever proposed to the hub (the third fix round).
 *
 * ## The local turn (D8)
 *
 * `serveSpool` polls `.spool/` every 200 ms (never a watcher stream), claims the
 * first request in name order by renaming `.req` to `.taken` in a window (a
 * link or a file over 4,096 bytes is refused), reads it there, parses it with
 * the command's one grammar, and runs ONE request at a time per folder: that is
 * the local turn. A request waits as `.req` until its turn, so the command can
 * still withdraw it. More than 64 waiting requests answer `refused busy` from
 * the 65th on, at most `SPOOL_REFUSALS_PER_TICK` a read. At the start, at most
 * `SPOOL_WAITING_MAX` `.taken` with no `.ans`, younger than 60 s, are run again
 * under their write ids, so the hub's ledger answers each once; the rest are
 * the sweep's (the third fix round). `.taken`, `.ans`, `.gone` and temps older
 * than 60 s are swept, at most `SWEPT_PER_TICK` taken away,
 * `SPOOL_SWEEP_LOOKS_PER_TICK` read and `SPOOL_SWEEP_BUDGET_MS` of main's time
 * spent a sweep, the rest at the next reads. While
 * it serves, it writes `.alive` every 5 s, and removes it when stopped.
 */

import { randomBytes } from 'node:crypto';
import { basename, dirname, join, resolve } from 'node:path';
import { SHARED_FOLDER_NAME } from '@shared/shared-projects';
import { visibleTextRefusal } from '@shared/visible-text';
import { getLog } from '../log';
import {
  COMMAND_WORDS,
  SHARED_COMMAND_TEXT,
  SPOOL_REQUEST_MAX_BYTES,
  SPOOL_STEM,
  parseSpoolRequest,
  spoolAnswerText,
  type SpoolRequest
} from './command';
import { RefusedPlace, diskWord, inFolder, isName, placeOf, readAt, replaceAt, writeNewAt, type Pinned, type Place } from './disk';
import {
  COMMIT_ID,
  MEMBER_ID,
  RULES_COMPONENT,
  RULES_FILES_MAX,
  RULES_FILE_MAX_BYTES,
  RULES_PREFIX,
  RULES_VERSION_ID,
  rulesProblem,
  rulesRelativeOf,
  rulesVersionOf,
  statePlaceOf,
  type RulesProblem,
  type TreeFile
} from './state-files';

export type { SpoolRequest } from './command';
export { REAP_BATCH } from './disk';

const folderLog = getLog('sharing');

/** The marker that says a `.tortie-shared` is Tortie's, for one share. */
export const SHARED_MARKER = '.tortie';
/** How often the spool is read. */
export const SPOOL_POLL_MS = 200;
/** How often `.alive` is written while the spool is served. */
export const ALIVE_TOUCH_MS = 5_000;
/** The most requests that may wait; the 65th and after answer `refused busy`. The most `.taken` a start runs again. */
export const SPOOL_WAITING_MAX = 64;
/**
 * THE FIX ROUND (lens B): the most of those refusals one read of the spool
 * makes. Each is a rename, a write and an unlink on main; 10,000 waiting held
 * main 3.1 s in one tick when every one was answered at once. The rest are
 * answered at the next reads, a request apart, and a command that waited its
 * 15 s withdraws its own.
 */
export const SPOOL_REFUSALS_PER_TICK = 64;
/** A `.taken`, `.ans`, `.gone` or temp older than this is swept, and a `.taken` older than this is not run again. */
export const SPOOL_STALE_MS = 60_000;
/**
 * THE SECOND FIX ROUND (his ruling of 2026-12-03; the reverify's second
 * finding): the most entries ONE pass of a sweep takes away, as
 * {@link SPOOL_REFUSALS_PER_TICK} caps the refusals; the rest at later passes.
 * It caps all three sweeps: the spool's stale answers, withdrawals, claims and
 * temps; a half's old versions; the folder's cut temps. 20,000 stale spool
 * entries planted at once were swept in ONE tick, holding main 976 to 1,025 ms.
 */
export const SWEPT_PER_TICK = 64;
/**
 * The most spool entries one sweep reads the age of (an `lstat` each); the
 * next sweep goes on from where it stopped. A sweep that stopped at either cap
 * runs again at the next read of the spool, not a second later.
 */
export const SPOOL_SWEEP_LOOKS_PER_TICK = 1_024;
/**
 * THE THIRD FIX ROUND: the most of main's time one sweep spends taking entries
 * away, beyond the one call it is in. Since every entry leaves the project by a
 * call on main (a rename into the trash, in a window), and APFS now and then
 * takes 1 ms or more over one rename into another folder (measured over 20,000
 * stale entries: 64 renames took 37 to 85 ms in the slow ticks), the sweep stops
 * at this budget and goes on at the next read, as it does at its two caps.
 */
export const SPOOL_SWEEP_BUDGET_MS = 10;

/** The sentences a refusal of the folder answers (one each, D2). */
export const FOLDER_NOT_FOUND = 'Tortie could not find this project’s folder.';
export const FOLDER_NOT_THIS_SHARE = 'This project’s .tortie-shared folder is not this share’s.';
export const FOLDER_COULD_NOT = 'Tortie could not make the shared folder.';

const SHARE_ID = /^[0-9a-f]{32}$/;
const GITIGNORE_TEXT = '*\n';
const LABEL_MAX = 256;
const WALK_ENTRIES_MAX = 4_096;

const REQ = /^(.+)\.req$/;
const TAKEN = /^(.+)\.taken$/;
const SWEPT = /^(?:(.+)\.(?:taken|ans|gone)|\..+\.tmp)$/;
/** A folder the second fix round's build took aside in the folder it stood in; taken away whole now. */
const TRASH = /^\.trash-[0-9a-f]{16}$/;
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

/** A shared folder: the project's place (its real path, resolved once) and the folder's name under it. */
interface Site {
  readonly place: Place;
  readonly at: readonly string[];
}

/**
 * The site of a shared folder `dir` (`<project>/.tortie-shared`, as
 * {@link ensureSharedFolder} answers it): the folder it stands in, which is the
 * project, as the place (its real path, resolved once), and the folder's own
 * name below it, reached through no link. Null for a path with no name.
 */
function siteOf(dir: string): Site | null {
  if (typeof dir !== 'string') return null;
  const name = basename(dir);
  if (!isName(name)) return null;
  const place = placeOf(dirname(resolve(dir)));
  return place === null ? null : { place, at: [name] };
}

function siteOrThrow(dir: string): Site {
  const site = siteOf(dir);
  if (site === null) throw new RefusedPlace('name');
  return site;
}

function hex(bytes: number): string {
  return randomBytes(bytes).toString('hex');
}

function byteOrder(a: string, b: string): number {
  return Buffer.compare(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
}

/**
 * The order of two spool stems: a stem is ASCII (`SPOOL_STEM`), so code-unit
 * order IS byte order, with no buffer made per comparison (the second fix
 * round: sorting 20,000 names by {@link byteOrder} held main 38 ms, this
 * order 2.5 ms).
 */
function stemOrder(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** A real folder at `where/name`, made `mode` when absent; a link or a file there refuses. */
function realFolder(site: Site, where: readonly string[], name: string, mode: number): void {
  inFolder(site.place, where, (at) => {
    const st = at.lstat(name);
    if (st === null) at.mkdir(name, mode);
    else if (st.isSymbolicLink() || !st.isDirectory()) throw new RefusedPlace('link');
  });
}

/** `where/name`'s bytes when it is a small regular file reached through no link, else null. */
function readSmall(site: Site, where: readonly string[], name: string, max: number): Buffer | null {
  return readAt(site.place, where, name, max)?.body ?? null;
}

/** Write `where/name` only when its bytes or its mode differ. */
function writeIfDifferent(site: Site, where: readonly string[], name: string, text: string, mode: number): void {
  const now = readAt(site.place, where, name, Buffer.byteLength(text, 'utf8') + 1);
  if (now !== null && now.mode === mode && now.body.toString('utf8') === text) return;
  replaceAt(site.place, where, name, text, mode);
}

/** The paths taken away that could not leave the project (another volume): not asked again in this process. */
const leftHere = new Set<string>();

/** Take one name away from a window's folder, never following a link; a folder that could not leave is remembered. */
function takeAway(at: Pinned, site: Site, where: readonly string[], name: string): boolean {
  const key = join(site.place.real, ...where, name);
  if (leftHere.has(key)) return false;
  const how = at.takeAway(name);
  if (how === 'left') {
    leftHere.add(key);
    return false;
  }
  return true;
}

/** Whether a name was left in place earlier this run (a sweep passes it over). */
function wasLeft(site: Site, where: readonly string[], name: string): boolean {
  return leftHere.has(join(site.place.real, ...where, name));
}

// ---------------------------------------------------------------------------
// The folder
// ---------------------------------------------------------------------------

/** The share id a folder's marker holds, or null when it holds none a reader can trust. */
function markerOf(site: Site): string | null {
  const body = readSmall(site, site.at, SHARED_MARKER, 64);
  if (body === null) return null;
  const text = body.toString('utf8').replace(/\n$/, '');
  return SHARE_ID.test(text) ? text : null;
}

/** A temp or a fresh link this module left when a write was cut short, older than the sweep. */
const LEFT_BEHIND = /^\.(?:.+\.[0-9a-f]{8}\.tmp|(?:state|rules)\.link-[0-9a-f]{8})$/;

/** Everything inside the folder Tortie keeps, made or put right, every component reached through no link. */
function layOut(site: Site): void {
  writeIfDifferent(site, site.at, '.gitignore', GITIGNORE_TEXT, 0o644);
  realFolder(site, site.at, 'bin', 0o755);
  const bin = [...site.at, 'bin'];
  writeIfDifferent(site, bin, 'shared', SHARED_COMMAND_TEXT, 0o755);
  realFolder(site, site.at, '.spool', 0o755);
  realFolder(site, site.at, '.v', 0o755);
  const at0 = Date.now();
  // At most SWEPT_PER_TICK entries taken away a pass (the second fix round); the rest at the next.
  let swept = 0;
  for (const where of [site.at, bin]) {
    if (swept >= SWEPT_PER_TICK) return;
    inFolder(site.place, where, (at) => {
      for (const name of at.list()) {
        if (swept >= SWEPT_PER_TICK) return;
        if (wasLeft(site, where, name)) continue;
        if (where === site.at && TRASH.test(name)) {
          if (takeAway(at, site, where, name)) swept += 1;
          continue;
        }
        if (!LEFT_BEHIND.test(name)) continue;
        const st = at.lstat(name);
        if (st !== null && !st.isDirectory() && at0 - st.mtimeMs > SPOOL_STALE_MS && takeAway(at, site, where, name)) swept += 1;
      }
    });
  }
}

/**
 * The shared folder of `project` for the share `shareId`: made when absent, put
 * right when it is this share's, refused with one sentence otherwise (D2).
 */
export function ensureSharedFolder(project: string, shareId: string): { ok: true; dir: string } | { ok: false; sentence: string } {
  if (typeof shareId !== 'string' || !SHARE_ID.test(shareId)) return { ok: false, sentence: FOLDER_COULD_NOT };
  const place = typeof project === 'string' ? placeOf(resolve(project)) : null;
  if (place === null) return { ok: false, sentence: FOLDER_NOT_FOUND };
  const site: Site = { place, at: [SHARED_FOLDER_NAME] };
  const dir = join(place.real, SHARED_FOLDER_NAME);
  try {
    const made = inFolder(place, [], (at) => {
      const st = at.lstat(SHARED_FOLDER_NAME);
      if (st === null) {
        at.mkdir(SHARED_FOLDER_NAME, 0o755);
        return true;
      }
      if (st.isSymbolicLink() || !st.isDirectory()) throw new RefusedPlace('link');
      return false;
    });
    if (made) writeNewAt(place, site.at, SHARED_MARKER, `${shareId}\n`, 0o644);
    else if (markerOf(site) !== shareId) return { ok: false, sentence: FOLDER_NOT_THIS_SHARE };
    layOut(site);
    return { ok: true, dir };
  } catch (err) {
    folderLog.warn('the shared folder was not made', { word: diskWord(err) });
    const code = (err as NodeJS.ErrnoException)?.code;
    return { ok: false, sentence: err instanceof RefusedPlace || code === 'EEXIST' || code === 'ELOOP' ? FOLDER_NOT_THIS_SHARE : FOLDER_COULD_NOT };
  }
}

/**
 * THE QUESTION THE SETUP ASKS BEFORE IT ADOPTS A COPY (Phase 379.6,
 * build/p3796/SPEC.md D1): whether {@link ensureSharedFolder} would take
 * `project`'s `.tortie-shared` for `shareId`, asked without writing. Yes when
 * nothing is there, or when it is a real folder whose marker is `shareId`; no
 * for a link, a file, a FIFO, a folder with no marker, another share's marker
 * or one nobody can read, and on every error. `shareId` null (the join sheet,
 * before Join, when no marker can be the join's yet) says yes for nothing there
 * alone. It reads through the place, one `lstat` in a window and
 * {@link markerOf}, as `ensureSharedFolder` does; it makes, writes, renames,
 * removes and logs nothing, and never throws.
 */
export function sharedFolderAdmits(project: string, shareId: string | null): boolean {
  const shape = sharedFolderShape(project, shareId);
  return shape === 'absent' || shape === 'this';
}

/**
 * PHASE 383 (build/p383/SPEC.md D4): the same question as {@link
 * sharedFolderAdmits}, read EXACTLY as it reads (the place, one `lstat` in a
 * window, {@link markerOf}), answered in four words, so a copy a person picks
 * can be told "held by another shared project" apart from "not a folder Tortie
 * can use": `absent` (no `.tortie-shared`), `this` (a real folder whose marker
 * is `shareId`), `other` (a real folder whose marker reads and is not
 * `shareId`, or any marker when `shareId` is null), `refused` (a link, a file,
 * a FIFO, a folder with no marker or one nobody can read, a malformed share,
 * a path that names no project folder, and every error). It makes, writes,
 * renames, removes and logs nothing, and never throws.
 */
export function sharedFolderShape(project: string, shareId: string | null): 'absent' | 'this' | 'other' | 'refused' {
  try {
    if (shareId !== null && (typeof shareId !== 'string' || !SHARE_ID.test(shareId))) return 'refused';
    // Only an absolute path: `resolve('')` is the working directory, which is no project a setup asks about.
    const place = typeof project === 'string' && project.startsWith('/') ? placeOf(resolve(project)) : null;
    if (place === null) return 'refused';
    const st = inFolder(place, [], (at) => at.lstat(SHARED_FOLDER_NAME));
    if (st === null) return 'absent';
    if (st.isSymbolicLink() || !st.isDirectory()) return 'refused';
    const marker = markerOf({ place, at: [SHARED_FOLDER_NAME] });
    if (marker === null) return 'refused';
    return shareId !== null && marker === shareId ? 'this' : 'other';
  } catch {
    return 'refused';
  }
}

// ---------------------------------------------------------------------------
// Materializing
// ---------------------------------------------------------------------------

/** The version a half's link names, or null. */
export function linkedVersion(dir: string, half: 'state' | 'rules'): string | null {
  const site = siteOf(dir);
  if (site === null) return null;
  try {
    const target = inFolder(site.place, site.at, (at) => at.readlink(half));
    if (target === null) return null;
    const match = /^\.v\/([0-9a-f]{40}|[0-9a-f]{64})\/(state|rules)$/.exec(target);
    return match !== null && match[2] === half ? (match[1] ?? null) : null;
  } catch {
    return null;
  }
}

/** Write every file under `base`, making each folder on the way; a path twice fails (O_EXCL). */
function writeFiles(site: Site, base: readonly string[], files: readonly TreeFile[]): void {
  const made = new Set<string>();
  for (const file of [...files].sort((a, b) => byteOrder(a.path, b.path))) {
    const parts = file.path.split('/');
    let folder: readonly string[] = base;
    for (const part of parts.slice(0, -1)) {
      const key = [...folder, part].join('/');
      if (!made.has(key)) {
        realFolder(site, folder, part, 0o755);
        made.add(key);
      }
      folder = [...folder, part];
    }
    writeNewAt(site.place, folder, parts[parts.length - 1] ?? '', file.text, 0o644);
  }
}

/** Whether `<version>/<half>` holds exactly `files` and nothing else, read by names and through no link. */
function holdsExactly(site: Site, final: readonly string[], half: string, files: readonly TreeFile[]): boolean {
  const want = new Map(files.map((f) => [f.path, f.text]));
  let found = 0;
  const walk = (where: readonly string[], rel: string): boolean => {
    const entries = inFolder(site.place, where, (at) =>
      at.list().map((name) => {
        const st = at.lstat(name);
        return { name, folder: st !== null && st.isDirectory() && !st.isSymbolicLink(), file: st !== null && st.isFile() };
      })
    );
    for (const entry of entries) {
      const childRel = `${rel}/${entry.name}`;
      if (entry.folder) {
        if (!walk([...where, entry.name], childRel)) return false;
        continue;
      }
      const text = want.get(childRel);
      if (text === undefined || !entry.file) return false;
      const body = readSmall(site, where, entry.name, Buffer.byteLength(text, 'utf8'));
      if (body === null || body.toString('utf8') !== text) return false;
      found += 1;
    }
    return true;
  };
  try {
    return walk([...final, half], half) && found === want.size;
  } catch {
    return false;
  }
}

/**
 * Keep the new version and the one before it; drop the half's older ones and
 * stale temps, at most {@link SWEPT_PER_TICK} a move (the second fix round),
 * the rest at the next move. Each is taken away in ONE window on `.v`: a file
 * unlinked, a folder out of the project by one rename into the trash.
 */
function sweepVersions(site: Site, half: 'state' | 'rules', keep: string, previous: string | null, now: number): void {
  const version = half === 'state' ? COMMIT_ID : RULES_VERSION_ID;
  const v = [...site.at, '.v'];
  let swept = 0;
  try {
    inFolder(site.place, v, (at) => {
      for (const name of at.list()) {
        if (swept >= SWEPT_PER_TICK) return;
        if (wasLeft(site, v, name)) continue;
        try {
          if (TRASH.test(name)) {
            if (takeAway(at, site, v, name)) swept += 1;
          } else if (version.test(name)) {
            if (name !== keep && name !== previous && takeAway(at, site, v, name)) swept += 1;
          } else if (/\.(?:tmp|old)-[0-9a-f]{8}$/.test(name)) {
            const st = at.lstat(name);
            if (st !== null && now - st.mtimeMs > SPOOL_STALE_MS && takeAway(at, site, v, name)) swept += 1;
          }
        } catch {
          // the next move sweeps it
        }
      }
    });
  } catch {
    // the next move sweeps it
  }
}

/**
 * Write one version of one half and link it (D7). `version` is the commit (40
 * hex) for `state` and the rules version (64 hex) for `rules`; every file's path
 * is under that half. `role` is the Mac's: `hub` (his Mac, the default), where
 * `rules` is his real folder and is never taken away, or `member` (the second
 * Mac, which only `./setup.ts` names), where `rules` is Tortie's link like
 * `state`. Answers false, leaving the old version linked, when anything fails.
 */
export function materialize(
  dir: string,
  version: string,
  files: readonly TreeFile[],
  half: 'state' | 'rules',
  role: 'hub' | 'member' = 'hub'
): boolean {
  const pattern = half === 'state' ? COMMIT_ID : RULES_VERSION_ID;
  if (!pattern.test(version)) return false;
  for (const file of files) {
    if (typeof file.path !== 'string' || typeof file.text !== 'string' || !file.path.startsWith(`${half}/`)) return false;
    if (half === 'state' ? statePlaceOf(file.path) === null : rulesRelativeOf(file.path) === null) return false;
    if (!file.path.split('/').every((part) => isName(part))) return false;
  }
  if (half === 'rules' && (rulesProblem(files) !== null || rulesVersionOf(files) !== version)) return false;
  const site = siteOf(dir);
  if (site === null) return false;
  const v = [...site.at, '.v'];
  let temp: string | null = null;
  try {
    realFolder(site, site.at, '.v', 0o755);
    if (!holdsExactly(site, [...v, version], half, files)) {
      const name = `${version}.tmp-${hex(4)}`;
      inFolder(site.place, v, (at) => at.mkdir(name, 0o755));
      temp = name;
      realFolder(site, [...v, name], half, 0o755);
      writeFiles(site, [...v, name], files);
      inFolder(site.place, v, (at) => {
        if (at.lstat(version) !== null) {
          const aside = `${version}.old-${hex(4)}`;
          at.rename(version, aside);
          at.rename(name, version);
          temp = null;
          takeAway(at, site, v, aside);
        } else {
          at.rename(name, version);
          temp = null;
        }
      });
    }
    const previous = linkedVersion(dir, half);
    // THE FIX ROUND (lens B): `state` is Tortie's own link on both Macs. One
    // replaced by a real folder or a file (by a hand or an agent) made every
    // later version fail to link, so the agents read a stale or planted state:
    // it is taken away first, and a link is swapped as before, by a rename
    // over it. THE SECOND FIX ROUND (the reverify): on the SECOND Mac
    // (`member`) `rules` is Tortie's link too (D2), and one replaced by a real
    // folder made every later version fail while the sessions read the planted
    // copy, which nobody accepted (D21, refusal 8): it is taken away the same
    // way. NEVER `rules` on his Mac (`hub`, the default), the real folder he
    // edits: there a `rules` that is not a link still refuses the version, as
    // it did, and nothing of his is taken away. THE THIRD FIX ROUND: taken
    // away in the window that swaps the link, a folder out of the project by
    // one rename into the trash; one that could not leave (another volume)
    // stays, and the swap then refuses the version.
    const ours = half === 'state' || role === 'member';
    inFolder(site.place, site.at, (at) => {
      const current = ours ? at.lstat(half) : null;
      if (current !== null && !current.isSymbolicLink()) takeAway(at, site, site.at, half);
      const link = `.${half}.link-${hex(4)}`;
      at.symlink(`.v/${version}/${half}`, link);
      try {
        at.rename(link, half);
      } catch (err) {
        at.unlink(link);
        throw err;
      }
    });
    sweepVersions(site, half, version, previous === version ? null : previous, Date.now());
    return true;
  } catch (err) {
    folderLog.warn('a version of the shared folder was not written', { word: diskWord(err) });
    return false;
  } finally {
    if (temp !== null) {
      const left = temp;
      try {
        inFolder(site.place, v, (at) => takeAway(at, site, v, left));
      } catch {
        // swept by the next move
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Who is who
// ---------------------------------------------------------------------------

const identities = new Map<string, { me: string; names: ReadonlyMap<string, string> }>();

/**
 * `me` (this Mac's member id) and `names.json` (member id → this Mac's label for
 * it), each written only when it differs. A label that is not visible text is
 * left out. `names.json` holds one member a line, so the command reads it with
 * `sed`.
 */
export function writeIdentityFiles(dir: string, me: string, names: Record<string, string>): void {
  if (!MEMBER_ID.test(me)) throw new TypeError('folder: a member id is 12 lowercase hex');
  const entries = Object.entries(names)
    .filter(([id, label]) => MEMBER_ID.test(id) && typeof label === 'string' && visibleTextRefusal(label, { max: LABEL_MAX }) === null)
    .sort((a, b) => byteOrder(a[0], b[0]));
  identities.set(resolve(dir), { me, names: new Map(entries) });
  const text = entries.length === 0 ? '{}\n' : `{\n${entries.map(([id, label]) => `${JSON.stringify(id)}:${JSON.stringify(label)}`).join(',\n')}\n}\n`;
  try {
    const site = siteOrThrow(dir);
    writeIfDifferent(site, site.at, 'me', `${me}\n`, 0o644);
    writeIfDifferent(site, site.at, 'names.json', text, 0o644);
  } catch (err) {
    folderLog.warn('who is who was not written to the shared folder', { word: diskWord(err) });
  }
}

/** A note's recipient as the command typed it: a member id, or a label exactly one member has. */
function recipientOf(dir: string, typed: string): string | null {
  if (MEMBER_ID.test(typed)) return typed;
  const known = identities.get(resolve(dir));
  if (known === undefined) return null;
  const matches = [...known.names].filter(([, label]) => label === typed);
  return matches.length === 1 ? (matches[0]?.[0] ?? null) : null;
}

// ---------------------------------------------------------------------------
// His rules folder
// ---------------------------------------------------------------------------

/**
 * His `rules/` folder (his Mac's real folder inside `dir`) as one version's
 * files, walked by names in windows and read through no link at any
 * component, all or nothing (D6). No folder is no rules. Finder's own
 * `.DS_Store` is never content and is passed over; every other dot entry,
 * `.git` among them, refuses with `name`. A link swapped in while it is walked
 * makes a read refuse (`kind`), never a read of what it points at.
 */
export function readRulesFolder(dir: string): { files: TreeFile[] } | { problem: RulesProblem } {
  const site = siteOf(dir);
  if (site === null) return { files: [] };
  let files: TreeFile[] = [];
  try {
    let st;
    try {
      st = inFolder(site.place, site.at, (at) => at.lstat('rules'));
    } catch (err) {
      // No shared folder at all is no rules, as no rules folder is.
      if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') return { files: [] };
      throw err;
    }
    if (st === null) return { files: [] };
    if (st.isSymbolicLink()) return { problem: { path: 'rules', reason: 'link' } };
    if (!st.isDirectory()) return { problem: { path: 'rules', reason: 'kind' } };
    let visited = 0;
    const walk = (where: readonly string[], rel: string): RulesProblem | null => {
      const entries = inFolder(site.place, where, (at) =>
        at
          .list()
          .sort(byteOrder)
          .map((name) => ({ name, st: at.lstat(name) }))
      );
      for (const { name, st: child } of entries) {
        visited += 1;
        const childRel = rel === '' ? name : `${rel}/${name}`;
        const path = `${RULES_PREFIX}${childRel}`;
        if (visited > WALK_ENTRIES_MAX) return { path, reason: 'count' };
        if (child === null) return { path, reason: 'read' };
        if (name === '.DS_Store' && child.isFile()) continue;
        if (child.isSymbolicLink()) return { path, reason: 'link' };
        if (!RULES_COMPONENT.test(name) || name.startsWith('.')) return { path, reason: 'name' };
        if (child.isDirectory()) {
          const problem = walk([...where, name], childRel);
          if (problem !== null) return problem;
          continue;
        }
        if (!child.isFile()) return { path, reason: 'kind' };
        if (child.size > RULES_FILE_MAX_BYTES) return { path, reason: 'size' };
        if (files.length >= RULES_FILES_MAX) return { path, reason: 'count' };
        const body = readSmall(site, where, name, RULES_FILE_MAX_BYTES);
        if (body === null) return { path, reason: 'kind' };
        let text: string;
        try {
          text = decoder.decode(body);
        } catch {
          return { path, reason: 'utf8' };
        }
        files.push({ path, text });
      }
      return null;
    };
    const problem = walk([...site.at, 'rules'], '');
    if (problem !== null) return { problem };
  } catch {
    return { problem: { path: 'rules', reason: 'read' } };
  }
  files = files.sort((a, b) => byteOrder(a.path, b.path));
  const problem = rulesProblem(files);
  return problem === null ? { files } : { problem };
}

// ---------------------------------------------------------------------------
// The spool: the local turn
// ---------------------------------------------------------------------------

export interface SpoolOptions {
  /** The clock (ms) `.alive` and the sweep read. */
  now?: () => number;
  pollMs?: number;
  aliveMs?: number;
}

/**
 * Serve the folder's spool: one request at a time, in name order, each run by
 * `run`, whose answer is the `.ans` file's bytes (`./command.ts`'s
 * `spoolAnswerOf` or `spoolNotAnswered`). Answers the stop.
 */
export function serveSpool(dir: string, run: (request: SpoolRequest) => Promise<string>, options: SpoolOptions = {}): () => void {
  const now = options.now ?? Date.now;
  const pollMs = options.pollMs ?? SPOOL_POLL_MS;
  const aliveMs = options.aliveMs ?? ALIVE_TOUCH_MS;
  /** The folder's site, read again until it reads (a project folder that is not there yet is served once it is). */
  let site = siteOf(dir);
  const siteNow = (): Site | null => {
    if (site === null) site = siteOf(dir);
    return site;
  };
  const spool: readonly string[] = [SHARED_FOLDER_NAME, '.spool'];
  let stopped = false;
  let running: string | null = null;
  let timer: NodeJS.Timeout | null = null;
  let lastSweep = 0;
  /** Where in the spool's listing the next sweep starts (the second fix round). */
  let sweepFrom = 0;
  /** The last sweep stopped at a cap: the next runs at the next read of the spool, not a second later. */
  let sweepSoon = false;
  const again: string[] = [];
  /** Words a window met, said after it (no line is written inside a window). */
  const said = new Set<string>();

  const touchAlive = (): void => {
    const site = siteNow();
    if (site === null) return;
    try {
      replaceAt(site.place, site.at, '.alive', `${String(Math.floor(now() / 1000))}\n`, 0o644);
    } catch {
      // the command answers not running, which is true of a folder that cannot be written
    }
  };

  /** One answer, written in its own window (a run's answer arrives after the tick's window closed). */
  const answer = (stem: string, text: string): void => {
    const site = siteNow();
    if (site === null) return;
    try {
      replaceAt(site.place, spool, `${stem}.ans`, text, 0o644);
    } catch (err) {
      folderLog.warn('an answer was not written to the spool', { word: diskWord(err) });
    }
  };

  // THE FIX ROUND (lens B): a folder an agent made in the spool's names
  // (`x.req` as a folder, so `x.taken` a folder) is Tortie's to take away too.
  // THE THIRD FIX ROUND: in a window on the spool, by one name, out of the
  // project by one rename into the trash when it is a folder.
  const drop = (stem: string): void => {
    const site = siteNow();
    if (site === null) return;
    try {
      inFolder(site.place, spool, (at) => takeAway(at, site, spool, `${stem}.taken`));
    } catch {
      // swept later
    }
  };

  const schedule = (ms: number): void => {
    if (stopped || timer !== null) return;
    timer = setTimeout(tick, ms);
    timer.unref?.();
  };

  // THE SECOND FIX ROUND (the reverify's second finding): one sweep reads the
  // age of at most SPOOL_SWEEP_LOOKS_PER_TICK entries and takes away at most
  // SWEPT_PER_TICK, going on from where the last one stopped; one that stopped
  // at a cap runs again at the next read. THE THIRD FIX ROUND: in the tick's
  // own window, by names, each entry out of the project by one rename into the
  // trash, and at most SPOOL_SWEEP_BUDGET_MS of main's time a sweep.
  const sweep = (at: Pinned, site: Site, names: readonly string[]): void => {
    const t = now();
    if (!sweepSoon && t - lastSweep < 1_000) return;
    lastSweep = t;
    if (sweepFrom >= names.length) sweepFrom = 0;
    const began = performance.now();
    let looked = 0;
    let dropped = 0;
    let i = sweepFrom;
    for (; i < names.length && looked < SPOOL_SWEEP_LOOKS_PER_TICK && dropped < SWEPT_PER_TICK && performance.now() - began < SPOOL_SWEEP_BUDGET_MS; i += 1) {
      const name = names[i] as string;
      if (wasLeft(site, spool, name)) continue;
      if (TRASH.test(name)) {
        looked += 1;
        try {
          if (takeAway(at, site, spool, name)) dropped += 1;
        } catch {
          // the next sweep looks again
        }
        continue;
      }
      const match = SWEPT.exec(name);
      if (match === null) continue;
      if (match[1] !== undefined && match[1] === running) continue;
      looked += 1;
      try {
        const st = at.lstat(name);
        if (st !== null && t - st.mtimeMs > SPOOL_STALE_MS && takeAway(at, site, spool, name)) dropped += 1;
      } catch {
        // the next sweep looks again
      }
    }
    sweepSoon = i < names.length;
    // The entries taken away leave the next listing, so the next sweep starts that many earlier.
    sweepFrom = sweepSoon ? Math.max(0, i - dropped) : 0;
  };

  /** Answer a request without running it (claimed first, so it is met once), in the tick's window. */
  const refuseAt = (at: Pinned, site: Site, stem: string, text: string): void => {
    try {
      at.rename(`${stem}.req`, `${stem}.taken`);
    } catch {
      return;
    }
    try {
      at.replace(`${stem}.ans`, spoolAnswerText('refused', text), 0o644);
    } catch (err) {
      said.add(`answer:${diskWord(err)}`);
    }
    try {
      takeAway(at, site, spool, `${stem}.taken`);
    } catch {
      // swept later
    }
  };

  /**
   * Claim one request in the tick's window and read it there: `{ request }`
   * to run once the window has closed, `refused` when it was answered in the
   * window, or `nothing` when it was withdrawn first.
   */
  const claim = (at: Pinned, site: Site, stem: string, from: 'req' | 'taken'): { request: SpoolRequest } | 'refused' | 'nothing' => {
    if (from === 'req') {
      const st = at.lstat(`${stem}.req`);
      if (st === null) return 'nothing';
      if (!st.isFile() || st.size > SPOOL_REQUEST_MAX_BYTES) {
        refuseAt(at, site, stem, COMMAND_WORDS.unreadable);
        return 'refused';
      }
      try {
        at.rename(`${stem}.req`, `${stem}.taken`);
      } catch {
        // withdrawn: the command took it back first
        return 'nothing';
      }
    }
    const body = at.read(`${stem}.taken`, SPOOL_REQUEST_MAX_BYTES)?.body ?? null;
    const parsed = body === null ? { refusal: COMMAND_WORDS.unreadable } : parseSpoolRequest(stem, body, (to) => recipientOf(dir, to));
    if ('refusal' in parsed) {
      try {
        at.replace(`${stem}.ans`, spoolAnswerText('refused', parsed.refusal), 0o644);
      } catch (err) {
        said.add(`answer:${diskWord(err)}`);
      }
      try {
        takeAway(at, site, spool, `${stem}.taken`);
      } catch {
        // swept later
      }
      return 'refused';
    }
    return { request: parsed };
  };

  const runRequest = (request: SpoolRequest): void => {
    const stem = request.name;
    running = stem;
    void Promise.resolve()
      .then(() => run(request))
      .then(
        (text) => {
          answer(stem, typeof text === 'string' ? text : spoolAnswerText('refused', COMMAND_WORDS.couldNot));
        },
        () => {
          answer(stem, spoolAnswerText('refused', COMMAND_WORDS.couldNot));
        }
      )
      .finally(() => {
        drop(stem);
        running = null;
        schedule(0);
      });
  };

  function tick(): void {
    timer = null;
    if (stopped || running !== null) return;
    const site = siteNow();
    if (site === null) {
      schedule(pollMs);
      return;
    }
    let next: { request: SpoolRequest } | 'refused' | 'nothing' | 'idle' = 'idle';
    try {
      next = inFolder(site.place, spool, (at) => {
        const names = at.list();
        sweep(at, site, names);
        const first = again.shift();
        if (first !== undefined) return claim(at, site, first, 'taken');
        const waiting = names
          .map((name) => REQ.exec(name)?.[1])
          .filter((stem): stem is string => stem !== undefined && SPOOL_STEM.test(stem))
          .sort(stemOrder);
        for (const stem of waiting.slice(SPOOL_WAITING_MAX, SPOOL_WAITING_MAX + SPOOL_REFUSALS_PER_TICK)) refuseAt(at, site, stem, COMMAND_WORDS.busy);
        const stem = waiting[0];
        if (stem === undefined) return 'idle' as const;
        return claim(at, site, stem, 'req');
      });
    } catch {
      next = 'idle';
    }
    for (const word of said) folderLog.warn('an answer was not written to the spool', { word: word.slice('answer:'.length) });
    said.clear();
    if (next === 'idle') {
      schedule(pollMs);
      return;
    }
    if (next === 'refused' || next === 'nothing') {
      schedule(0);
      return;
    }
    runRequest(next.request);
  }

  // THE THIRD FIX ROUND (the second reverify's minor): at a start, AT MOST
  // SPOOL_WAITING_MAX `.taken` with no answer, younger than the sweep, run
  // again first, under their write ids (the hub's ledger answers each once);
  // the rest are the sweep's. One request runs at a time, so a start's honest
  // count is one; before, 2,000 planted `.taken` were all run, past the
  // 64-waiting refusal a `.req` meets. (The second fix round: the stems are
  // picked out BEFORE they are sorted, so a spool of 20,000 other entries is
  // not sorted whole at the start.)
  const site0 = siteNow();
  if (site0 !== null) {
    const site = site0;
    try {
      realFolder(site, site.at, '.spool', 0o755);
      const at0 = now();
      inFolder(site.place, spool, (at) => {
        const listed = at.list();
        const known = new Set(listed);
        const unanswered = listed
          .map((name) => TAKEN.exec(name)?.[1])
          .filter((stem): stem is string => stem !== undefined && SPOOL_STEM.test(stem) && !known.has(`${stem}.ans`))
          .sort(stemOrder);
        for (const stem of unanswered) {
          if (again.length >= SPOOL_WAITING_MAX) break;
          const st = at.lstat(`${stem}.taken`);
          if (st !== null && st.isFile() && at0 - st.mtimeMs <= SPOOL_STALE_MS) again.push(stem);
        }
      });
    } catch (err) {
      folderLog.warn('the spool could not be read', { word: diskWord(err) });
    }
  }

  touchAlive();
  const aliveTimer = setInterval(touchAlive, aliveMs);
  aliveTimer.unref?.();
  schedule(0);

  return () => {
    if (stopped) return;
    stopped = true;
    clearInterval(aliveTimer);
    if (timer !== null) clearTimeout(timer);
    timer = null;
    const site = siteNow();
    if (site !== null) {
      try {
        inFolder(site.place, site.at, (at) => at.unlink('.alive'));
      } catch {
        // gone with the folder
      }
    }
  };
}
