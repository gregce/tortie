/**
 * THE ONE DOOR TO THE DISK OF THE SHARING DOMAIN (Phase 379's third fix
 * round, his ruling of 2026-12-03: build/p379/SPEC.md D2 whole, and his ruling
 * (a)). Every file under `src/main/sharing/` that writes, creates, deletes,
 * moves or reads a file does it through this module and through nothing else;
 * `gate:sharedfolder` clause 5 holds that, read with the TypeScript parser.
 *
 * ## The threat
 *
 * A project's shared folder (`<project>/.tortie-shared/`) sits where every
 * process of the project can write: an agent, a build, a script, each perhaps
 * confined to the project (Codex's workspace-write sandbox, a sandbox-exec
 * profile) and nothing more. Such a process can put a LINK at any folder of the
 * project between Tortie's look and its call, or before Share or Join. A
 * rename, unlink, rmdir, mkdir, symlink, readlink, lstat, readdir or open BY
 * PATH follows a link at every folder above its last name, and Node has no
 * `renameat` or `unlinkat`; so a call by path into the project could be sent
 * out of it. The second fix round's removal followed exactly that: a process
 * allowed to write only inside the project made Tortie delete a made-up home's
 * `.ssh` outside it, 3 of 3 under sandbox-exec (the second reverify).
 *
 * ## The answer: a place, two kinds of call, and one way out
 *
 * 1. A PLACE is a folder known by its REAL path, resolved once ({@link
 *    placeOf}): a link ABOVE it (`/tmp`, `/var`) is the place's own spelling and
 *    never refused; everything below it is reached by NAMES, each one
 *    component (no `/`, never `.` or `..`).
 * 2. EVERY OPEN carries `O_NOFOLLOW_ANY` (0x20000000, `<sys/fcntl.h>`, macOS
 *    11 and later; libuv hands a number's flags to open(2) as they are,
 *    measured on node 22.23.1: a link at a middle folder, at the last name and
 *    at `/tmp` each refused `ELOOP`, a create through a middle link refused
 *    with nothing made outside, a create over a dangling link refused
 *    `EEXIST` with nothing made where it pointed; combined with `O_NOFOLLOW`
 *    open(2) answers `EINVAL`, so it is carried alone). So a file created, read
 *    or opened as a folder is reached through no link at ANY component,
 *    decided by the kernel in the one lookup.
 * 3. EVERY CALL BY NAME runs in THE PINNED WINDOW ({@link inFolder}): the
 *    folder is opened `O_RDONLY|O_DIRECTORY|O_NOFOLLOW_ANY` and its identity
 *    (device, inode) read from that descriptor; the process's working
 *    directory is moved there with `process.chdir`; `statSync('.')` must be
 *    that very identity, or the window refuses; then each call is made with
 *    ONE name relative to it, so it resolves in that folder and nowhere else,
 *    and its last name is never followed (a link there is renamed, unlinked or
 *    read as a link, never its target). The working directory is put back in
 *    a `finally` before the window returns. The descriptor is held across the
 *    window, so the folder cannot be freed and its inode number reused.
 * 4. A FOLDER TAKEN AWAY LEAVES THE PROJECT BY ONE RENAME (his ruling (a)):
 *    from a window, a folder is renamed into `<userData>/gmux/sharing/trash/
 *    <16 hex>` (0700, under the profile, on the same volume) BEFORE anything
 *    inside it is removed, and only then emptied, off main's thread, by
 *    absolute paths under the trash, where no project process can put a link.
 *    An empty folder is removed where it stands (one `rmdir`, nothing to
 *    enter). Where the rename cannot be made (`EXDEV`: the project is on
 *    another volume), the folder is LEFT where it stands, never entered, logged
 *    once per folder, and not asked again in this process.
 *
 * ## Why it holds
 *
 * A call by name in a window resolves exactly one name in a folder whose
 * identity was read from a descriptor opened through no link from the place's
 * real path, and checked against the working directory's own identity after
 * the move. A link put anywhere above that name, before or during the window,
 * either makes the open refuse (`ELOOP`) or makes the working directory land
 * elsewhere, whose identity differs, and the window refuses before any call.
 * A link put AT the name is the name itself: renamed, unlinked or read as a
 * link. An open by path is atomic in the kernel with `O_NOFOLLOW_ANY`. The
 * trash is under the profile, which a process confined to the project cannot
 * write, so the off-main removal's absolute paths cannot be redirected; the
 * removal still enters no link and no other volume and checks each folder's
 * inode before each read, as the second fix round's did. What a process of the
 * same user that is NOT confined can do, it can do without Tortie.
 *
 * THE PROJECT'S OWN FOLDER is a folder above the shared folder too, and a
 * process confined to the project can replace it: measured under sandbox-exec,
 * a process allowed to write only inside the project emptied it, removed the
 * empty folder and made a link at its path (it cannot rename it away). So a
 * place, once resolved in a run, is kept by the path it was asked by AND by its
 * real path ({@link placeOf}): every later window opens that real path with
 * `O_NOFOLLOW_ANY`, and the link refuses (`ELOOP`). Kept by its real path too,
 * because the shared folder's own path is the project's REAL path plus
 * `.tortie-shared`: a project opened through a link was asked by its link and
 * then by its real path, and a second resolution of the real path would follow
 * a link put there in between (row D10).
 *
 * Stated: a folder of Tortie's that a project process MOVES while a window is
 * open in it is worked in where it then stands, which is still inside the
 * project, because a process confined to the project cannot move it out; the
 * same process could move the file Tortie writes there itself. And a link a
 * project process puts at the project's own folder BEFORE a run first resolves
 * that project (while Tortie is not running, say) is that first resolution's
 * spelling: the shared folder is then made where the link points, as a project
 * opened through a link is; what Tortie writes there is its own folder, created
 * only where none exists, and nothing there of anybody's is removed, moved or
 * read but Tortie's own `.tortie-shared`.
 *
 * ## The working directory, and what else in the process could see it move
 *
 * A window is synchronous, on main, and returns before any other JavaScript
 * of main runs; it never awaits, never logs, never calls back out. What could
 * still see the working directory during those microseconds, each ruled out:
 *
 *   - main's own JavaScript: blocked for the window, by construction;
 *   - libuv's thread pool, which runs main's asynchronous file calls: a call
 *     handed a RELATIVE path would resolve in the window's folder. Tortie's
 *     main hands it absolute paths only (its folders come from
 *     `app.getPath`, the project's path and this module's places), and this
 *     module's own off-main removal names absolute paths under the trash;
 *   - the worker threads of main (the ⌘P ranking worker, the symbol pool):
 *     they read absolute paths and start ripgrep with an absolute `cwd`;
 *   - a child started during the window: Node and node-pty start children
 *     from main's thread (blocked), the workers pass an absolute `cwd`, and a
 *     helper Chromium starts from its launcher thread inherits the folder as
 *     its first working directory and resolves its own files from the app
 *     bundle's absolute paths;
 *   - a window inside a window: refused ({@link inFolder} throws).
 *
 * Should the old working directory have gone meanwhile, `/` is the one taken
 * (an app started by Finder runs in `/`), and one line says so.
 *
 * ## A shared project's folder, held (Phase 382)
 *
 * Since Phase 382 (build/p382/SPEC.md D7, D10) the owner's files door reads a
 * folder he shared with another Mac through three more calls, each by a place's
 * real path with `O_NOFOLLOW_ANY` and each descriptor closed in a `finally`:
 * {@link holdFolder} keeps the folder open across a read, {@link sameFolder}
 * proves after it that the real path still names that very folder, and
 * {@link readShownAt} reads one file by descriptor, `O_NONBLOCK`, a regular
 * file alone, at most a cap of bytes. None enters a window or moves the
 * working directory.
 *
 * ## What it does not do
 *
 * It runs nothing, follows no link, enters no other volume and logs only
 * words (never a path, a name or a byte of a file).
 */

import { randomBytes } from 'node:crypto';
import {
  closeSync,
  constants,
  fchmodSync,
  fstatSync,
  mkdirSync,
  openSync,
  readSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmdirSync,
  statSync,
  symlinkSync,
  unlinkSync,
  writeSync,
  lstatSync,
  type BigIntStats,
  type Stats
} from 'node:fs';

/** `fstatSync(fd, { bigint: true })`'s answer, as the hold reads it. */
type BigIntStatsLike = BigIntStats;
import { lstat, opendir, realpath, rmdir, unlink } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { app } from 'electron';
import { getLog } from '../log';

const diskLog = getLog('sharing');

// ---------------------------------------------------------------------------
// The flags
// ---------------------------------------------------------------------------

/**
 * `O_NOFOLLOW_ANY` (`<sys/fcntl.h>`, macOS 11 and later): open(2) refuses with
 * `ELOOP` when ANY component of the path is a link. Node's `fs.constants` does
 * not name it; libuv hands a number's flags to open(2) unchanged.
 */
export const O_NOFOLLOW_ANY = 0x20000000;
// `O_NOFOLLOW_ANY` refuses a link at the LAST component as well (measured: `ELOOP`), and open(2) answers
// `EINVAL` when it is combined with `O_NOFOLLOW` (measured), so the three below carry it alone.
/** A folder opened to read its identity or to set its mode, through no link at any component. */
const O_FOLDER = constants.O_RDONLY | constants.O_DIRECTORY | O_NOFOLLOW_ANY;
/** A file that must not exist, made through no link at any component (`O_EXCL` refuses a link at the name: `EEXIST`). */
const O_NEW = constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | O_NOFOLLOW_ANY;
/** A file read: through no link, and `O_NONBLOCK` so a FIFO put at the name never holds main on the open. */
const O_READ = constants.O_RDONLY | constants.O_NONBLOCK | O_NOFOLLOW_ANY;

/** The most names one read of a folder being emptied holds; the folder is read again for the rest. */
export const REAP_BATCH = 128;
/** What a read of Tortie's own file may hold at most, when its caller names no bound. */
export const OWN_READ_MAX = 64 * 1024 * 1024;

// ---------------------------------------------------------------------------
// Refusals
// ---------------------------------------------------------------------------

/**
 * A place, a name or a folder this module will not use: a link where a real
 * folder must be, a name that is not one component, a folder that changed
 * under a window or a removal, a folder of another volume. Its word is the
 * log's.
 */
export class RefusedPlace extends Error {
  constructor(readonly word: 'link' | 'name' | 'volume' | 'window' = 'link') {
    super(word);
  }
}

function errnoOf(err: unknown): string | undefined {
  const code = (err as NodeJS.ErrnoException)?.code;
  return typeof code === 'string' ? code : undefined;
}

/** The word a failure is logged by: never a path, never a value. */
export function diskWord(err: unknown): string {
  if (err instanceof RefusedPlace) return err.word;
  return errnoOf(err) ?? 'error';
}

/** One component: a name, never `.` or `..`, holding no `/` and no NUL. */
export function isName(name: unknown): name is string {
  return typeof name === 'string' && name.length > 0 && name.length <= 255 && name !== '.' && name !== '..' && !name.includes('/') && !name.includes('\0');
}

function names(where: readonly string[]): readonly string[] {
  for (const n of where) if (!isName(n)) throw new RefusedPlace('name');
  return where;
}

function hex(bytes: number): string {
  return randomBytes(bytes).toString('hex');
}

// ---------------------------------------------------------------------------
// Places
// ---------------------------------------------------------------------------

/** A folder known by its real path, resolved once. Everything below it is reached by names. */
export interface Place {
  readonly real: string;
}

/**
 * Every place resolved in this run, by the path it was asked by AND by its real path: a later question by either
 * answers the first resolution, never a second one. A project process may take its own folder away and put a link
 * in its place (measured: a process sandboxed to write only inside the project removed the emptied project folder
 * and made a link at its path); once a project's place is known, that link is refused at every window, as a link
 * below it is, because a window opens the known real path with `O_NOFOLLOW_ANY`. The real path is kept under its
 * own key too, because the folder's own path is the project's real path plus `.tortie-shared` (the second ask of a
 * project opened through a link is by its real path, and a second resolution of it would follow such a link).
 */
const places = new Map<string, Place>();

/** The place of a folder, or the code its real path could not be read by (`ENOENT` when nothing is there). */
function placeOrCode(path: string): Place | { code: string } {
  if (typeof path !== 'string' || !isAbsolute(path)) return { code: 'EINVAL' };
  const known = places.get(path);
  if (known !== undefined) return known;
  let real: string;
  try {
    real = realpathSync(path);
    if (!statSync(real).isDirectory()) return { code: 'ENOTDIR' };
  } catch (err) {
    return { code: errnoOf(err) ?? 'error' };
  }
  const place: Place = places.get(real) ?? Object.freeze({ real });
  places.set(path, place);
  if (!places.has(real)) places.set(real, place);
  return place;
}

/**
 * The place of a folder: its REAL path, resolved ONCE per spelling for the
 * life of this process, so a link above it (`/tmp`, `/var`) is its spelling
 * and never refused, and a link put later INSIDE it is never followed. Null
 * when it is not a folder now (asked again next time).
 */
export function placeOf(path: string): Place | null {
  const got = placeOrCode(path);
  return 'real' in got ? got : null;
}

function pathOf(place: Place, where: readonly string[], name?: string): string {
  return name === undefined ? join(place.real, ...names(where)) : join(place.real, ...names(where), name);
}

// ---------------------------------------------------------------------------
// THE PINNED WINDOW
// ---------------------------------------------------------------------------

let windowOpen = false;
let cwdLostSaid = false;

/** The working directory put back: the one before the window, or `/` when it has gone (said once). */
function restoreCwd(saved: string): void {
  try {
    process.chdir(saved);
    return;
  } catch {
    // gone meanwhile
  }
  try {
    process.chdir('/');
  } catch {
    // nothing better
  }
  cwdLostSaid = true;
}

/**
 * The calls a window makes, each with ONE name relative to the folder the
 * window proved it is in. A handle is dead once its window returns.
 */
export class Pinned {
  private live = true;
  private readonly trashed: TrashJob[] = [];
  private readonly left: string[] = [];

  /** Ends the handle; answers what it moved into the trash and what it left. */
  close(): { trashed: TrashJob[]; left: string[] } {
    this.live = false;
    return { trashed: this.trashed, left: this.left };
  }

  private check(name: string): void {
    if (!this.live) throw new RefusedPlace('window');
    if (!isName(name)) throw new RefusedPlace('name');
  }

  /** `lstat` of one name here, or null when nothing is there. */
  lstat(name: string): Stats | null {
    this.check(name);
    try {
      return lstatSync(name);
    } catch (err) {
      if (errnoOf(err) === 'ENOENT') return null;
      throw err;
    }
  }

  /** The names in this folder. */
  list(): string[] {
    if (!this.live) throw new RefusedPlace('window');
    return readdirSync('.');
  }

  /** Rename one name here to another name here. A link at either is the name itself. */
  rename(from: string, to: string): void {
    this.check(from);
    this.check(to);
    renameSync(from, to);
  }

  /** Unlink one name here (a file, a link, a FIFO); nothing there is fine. */
  unlink(name: string): void {
    this.check(name);
    try {
      unlinkSync(name);
    } catch (err) {
      if (errnoOf(err) !== 'ENOENT') throw err;
    }
  }

  /** A real folder made here (or found here), its mode set exactly through a descriptor that follows no link. */
  mkdir(name: string, mode: number): void {
    this.check(name);
    try {
      mkdirSync(name, { mode });
    } catch (err) {
      if (errnoOf(err) !== 'EEXIST') throw err;
      const st = lstatSync(name);
      if (st.isSymbolicLink() || !st.isDirectory()) throw new RefusedPlace('link');
      return;
    }
    const fd = openSync(name, O_FOLDER);
    try {
      fchmodSync(fd, mode);
    } finally {
      closeSync(fd);
    }
  }

  /** A link here named `name` pointing at `target` (a string, never resolved here). */
  symlink(target: string, name: string): void {
    this.check(name);
    symlinkSync(target, name);
  }

  /** What a link here points at, or null when it is no link. */
  readlink(name: string): string | null {
    this.check(name);
    try {
      return readlinkSync(name);
    } catch {
      return null;
    }
  }

  /** A new file here that must not exist, written whole, its mode set exactly. */
  writeNew(name: string, body: string | Buffer, mode: number): void {
    this.check(name);
    writeNewFd(openSync(name, O_NEW, mode), body, mode);
  }

  /** `text` put at `name` whole: a dot temp, then a rename over the name (a link there is replaced, never followed). */
  replace(name: string, body: string | Buffer, mode: number): void {
    this.check(name);
    const temp = `.${name.slice(0, 200)}.${hex(4)}.tmp`;
    this.writeNew(temp, body, mode);
    try {
      this.rename(temp, name);
    } catch (err) {
      this.unlink(temp);
      throw err;
    }
  }

  /** A small regular file here, read whole, or null when it is not one (a link, a folder, a FIFO, too big). */
  read(name: string, max: number): { body: Buffer; mode: number } | null {
    this.check(name);
    return readFd(name, max);
  }

  /**
   * TAKE ONE NAME AWAY, never following a link (his ruling (a)): a file, a
   * link, a FIFO or a socket unlinked here; an empty folder removed here; any
   * other folder RENAMED INTO THE TRASH, out of the project, and emptied off
   * main's thread once this window has closed. `left` when the rename cannot
   * be made (another volume, no trash): the folder stays where it stands.
   */
  takeAway(name: string): 'gone' | 'trash' | 'left' {
    const st = this.lstat(name);
    if (st === null) return 'gone';
    if (st.isSymbolicLink() || !st.isDirectory()) {
      // A file, a link, a FIFO or a socket leaves the project by one rename into the trash too, and is unlinked
      // there off main's thread: measured over 20,000 stale spool entries, a rename held main less than an unlink
      // (an APFS unlink stalls 20 to 44 ms now and then, a rename seldom past 10). Where there is no trash, or
      // it is on another volume, the name is unlinked here (its last name is the name itself, never its target).
      const trash = trashFolder();
      if (trash !== null) {
        const aside = join(trash, hex(8));
        try {
          renameSync(name, aside);
          this.trashed.push({ path: aside, dev: st.dev, ino: st.ino });
          return 'gone';
        } catch (err) {
          if (errnoOf(err) === 'ENOENT') return 'gone';
          if (errnoOf(err) !== 'EXDEV') throw err;
        }
      }
      this.unlink(name);
      return 'gone';
    }
    try {
      rmdirSync(name);
      return 'gone';
    } catch (err) {
      const code = errnoOf(err);
      if (code === 'ENOENT') return 'gone';
      if (code !== 'ENOTEMPTY' && code !== 'EEXIST') throw err;
    }
    const trash = trashFolder();
    if (trash === null) {
      this.left.push('notrash');
      return 'left';
    }
    const into = join(trash, hex(8));
    try {
      renameSync(name, into);
    } catch (err) {
      if (errnoOf(err) === 'EXDEV') {
        this.left.push('volume');
        return 'left';
      }
      throw err;
    }
    this.trashed.push({ path: into, dev: st.dev, ino: st.ino });
    return 'trash';
  }
}

/**
 * THE PINNED WINDOW. The folder `where` of `place` is opened through no link
 * at any component and its identity read from the descriptor; the working
 * directory moves there; `statSync('.')` must be that identity; `body` runs
 * with a handle whose every call names ONE name relative to it; the working
 * directory is put back in a `finally`. Synchronous; a window inside a window
 * throws. A folder moved into the trash by the body is queued for its
 * removal once the window has closed.
 */
export function inFolder<T>(place: Place, where: readonly string[], body: (at: Pinned) => T): T {
  if (windowOpen) throw new RefusedPlace('window');
  const abs = pathOf(place, where);
  const fd = openSync(abs, O_FOLDER);
  let at: Pinned | null = null;
  try {
    const id = fstatSync(fd);
    let saved = '/';
    try {
      saved = process.cwd();
    } catch {
      saved = '/';
    }
    windowOpen = true;
    try {
      process.chdir(abs);
      try {
        const here = statSync('.');
        if (here.dev !== id.dev || here.ino !== id.ino) throw new RefusedPlace('link');
        at = new Pinned();
        return body(at);
      } finally {
        restoreCwd(saved);
      }
    } finally {
      windowOpen = false;
    }
  } finally {
    closeSync(fd);
    if (at !== null) afterWindow(at.close());
    if (cwdLostSaid) {
      cwdLostSaid = false;
      diskLog.warn('the working directory before a window had gone; / is the working directory now');
    }
  }
}

// ---------------------------------------------------------------------------
// Opens by path, through no link at any component
// ---------------------------------------------------------------------------

function writeNewFd(fd: number, body: string | Buffer, mode: number): void {
  try {
    const bytes = typeof body === 'string' ? Buffer.from(body, 'utf8') : body;
    let at = 0;
    while (at < bytes.length) at += writeSync(fd, bytes, at, bytes.length - at);
    fchmodSync(fd, mode);
  } finally {
    closeSync(fd);
  }
}

function readFd(path: string, max: number): { body: Buffer; mode: number } | null {
  let fd: number;
  try {
    fd = openSync(path, O_READ);
  } catch {
    return null;
  }
  try {
    const st = fstatSync(fd);
    if (!st.isFile() || st.size > max) return null;
    const body = Buffer.alloc(st.size);
    let at = 0;
    while (at < body.length) {
      const got = readSync(fd, body, at, body.length - at, at);
      if (got === 0) break;
      at += got;
    }
    return at === body.length ? { body, mode: st.mode & 0o777 } : null;
  } finally {
    closeSync(fd);
  }
}

/** A new file at `where/name` of `place`, which must not exist, reached through no link at any component. */
export function writeNewAt(place: Place, where: readonly string[], name: string, body: string | Buffer, mode: number): void {
  if (!isName(name)) throw new RefusedPlace('name');
  writeNewFd(openSync(pathOf(place, where, name), O_NEW, mode), body, mode);
}

/** A small regular file at `where/name` of `place`, read through no link at any component, or null. */
export function readAt(place: Place, where: readonly string[], name: string, max: number): { body: Buffer; mode: number } | null {
  if (!isName(name)) return null;
  let path: string;
  try {
    path = pathOf(place, where, name);
  } catch {
    return null;
  }
  return readFd(path, max);
}

/** `text` put at `where/name` of `place` whole: a temp made through no link, then a rename in a window. */
export function replaceAt(place: Place, where: readonly string[], name: string, body: string | Buffer, mode: number): void {
  inFolder(place, where, (at) => at.replace(name, body, mode));
}

/** One name of a folder taken away (see {@link Pinned.takeAway}). */
export function takeAwayAt(place: Place, where: readonly string[], name: string): 'gone' | 'trash' | 'left' {
  return inFolder(place, where, (at) => at.takeAway(name));
}

// ---------------------------------------------------------------------------
// The trash, and the removal off main's thread
// ---------------------------------------------------------------------------

/** A folder moved into the trash: where it is now, its volume and its inode. */
export interface TrashJob {
  readonly path: string;
  readonly dev: number;
  readonly ino: number;
}

let trashOverride: string | null = null;
let trashReal: string | null | undefined;
let leftSaid = new Set<string>();

/** The folder the trash lives in: `<userData>/gmux/sharing/trash`, or the test's. Null when there is no profile. */
function trashSpelling(): string | null {
  if (trashOverride !== null) return trashOverride;
  try {
    const userData = app?.getPath?.('userData');
    return typeof userData === 'string' && isAbsolute(userData) ? join(userData, 'gmux', 'sharing', 'trash') : null;
  } catch {
    return null;
  }
}

/**
 * The trash's REAL path, made 0700 when absent and narrowed every time it is
 * found; the first time in this process, whatever a quit left in it is taken
 * up again. Null when there is no profile or it cannot be made.
 */
function trashFolder(): string | null {
  if (trashReal !== undefined && trashReal !== null) return trashReal;
  const spelling = trashSpelling();
  if (spelling === null) return null;
  try {
    // Tortie's own profile, never a project: its spelling is app.getPath's.
    mkdirSync(spelling, { recursive: true, mode: 0o700 });
    const real = realpathSync(spelling);
    const fd = openSync(real, O_FOLDER);
    try {
      fchmodSync(fd, 0o700);
    } finally {
      closeSync(fd);
    }
    trashReal = real;
  } catch {
    // The caller says so, after its window (no line is written inside one).
    return null;
  }
  // A quit in the middle of a removal left these: taken up again.
  try {
    for (const name of readdirSync(trashReal)) {
      try {
        const st = lstatSync(join(trashReal, name));
        queueReap({ path: join(trashReal, name), dev: st.dev, ino: st.ino });
      } catch {
        // gone meanwhile
      }
    }
  } catch {
    // read again next run
  }
  return trashReal;
}

/** After a window: what it moved into the trash is queued; what it left is said once per kind. */
function afterWindow(result: { trashed: TrashJob[]; left: string[] }): void {
  for (const job of result.trashed) queueReap(job);
  for (const word of result.left) {
    if (leftSaid.has(word)) continue;
    leftSaid.add(word);
    diskLog.warn('a folder was left where it stands: it could not leave the project in one rename', { word });
  }
}

interface ReapFolder {
  readonly path: string;
  readonly ino: number;
}
interface ReapJob extends TrashJob {
  readonly stack: ReapFolder[];
}

const reapJobs: ReapJob[] = [];
let reaping = false;
let reapDone: Array<() => void> = [];

function queueReap(job: TrashJob): void {
  reapJobs.push({ ...job, stack: [{ path: job.path, ino: job.ino }] });
  if (!reaping) {
    reaping = true;
    void reapAll();
  }
}

async function lstatGone(path: string): Promise<Stats | null> {
  try {
    return await lstat(path);
  } catch (err) {
    if (errnoOf(err) === 'ENOENT') return null;
    throw err;
  }
}

async function unlinkGone(path: string): Promise<void> {
  try {
    await unlink(path);
  } catch (err) {
    if (errnoOf(err) !== 'ENOENT') throw err;
  }
}

async function namesIn(folder: string, max: number): Promise<string[]> {
  const handle = await opendir(folder, { bufferSize: 32 });
  const out: string[] = [];
  try {
    while (out.length < max) {
      const entry = await handle.read();
      if (entry === null) break;
      out.push(entry.name);
    }
  } finally {
    await handle.close();
  }
  return out;
}

/**
 * Empty one folder moved into the trash, one awaited call at a time, by
 * absolute paths UNDER THE TRASH alone: depth first, `REAP_BATCH` names a
 * read, a link unlinked and never followed, a folder of another volume never
 * entered, each folder's inode checked before each read. Answers whether it
 * gave up (and then what is left stays in the trash). Never throws.
 */
async function reapOne(job: ReapJob): Promise<boolean> {
  try {
    if (trashReal === null || trashReal === undefined || !job.path.startsWith(`${trashReal}/`)) throw new RefusedPlace('window');
    const top0 = await lstatGone(job.path);
    if (top0 === null) return false;
    if (top0.isSymbolicLink() || !top0.isDirectory()) {
      await unlinkGone(job.path);
      return false;
    }
    let emptyButFull = 0;
    while (job.stack.length > 0) {
      const top = job.stack[job.stack.length - 1] as ReapFolder;
      const now = await lstatGone(top.path);
      if (now === null) {
        job.stack.pop();
        continue;
      }
      if (now.isSymbolicLink() || !now.isDirectory() || now.ino !== top.ino) throw new RefusedPlace('link');
      if (now.dev !== job.dev) throw new RefusedPlace('volume');
      const batch = await namesIn(top.path, REAP_BATCH);
      if (batch.length === 0) {
        try {
          await rmdir(top.path);
        } catch (err) {
          const code = errnoOf(err);
          if ((code === 'ENOTEMPTY' || code === 'EEXIST') && emptyButFull < 3) {
            emptyButFull += 1;
            continue;
          }
          if (code !== 'ENOENT') throw err;
        }
        emptyButFull = 0;
        job.stack.pop();
        continue;
      }
      emptyButFull = 0;
      for (const name of batch) {
        const child = join(top.path, name);
        const st = await lstatGone(child);
        if (st === null) continue;
        if (st.isDirectory() && !st.isSymbolicLink()) {
          if (st.dev !== job.dev) throw new RefusedPlace('volume');
          job.stack.push({ path: child, ino: st.ino });
          break;
        }
        await unlinkGone(child);
      }
    }
    return false;
  } catch (err) {
    diskLog.warn('a folder in the trash was not removed', { word: diskWord(err) });
    return true;
  }
}

async function reapAll(): Promise<void> {
  for (;;) {
    const job = reapJobs.shift();
    if (job === undefined) {
      reaping = false;
      for (const done of reapDone.splice(0)) done();
      return;
    }
    await reapOne(job);
  }
}

/** Resolves once the removal off main's thread has nothing queued. For the tests and the probe's rows. */
export function trashSettled(): Promise<void> {
  if (!reaping) return Promise.resolve();
  return new Promise((resolve) => reapDone.push(resolve));
}

/** Tests only: the trash in a scratch folder (on the scratch projects' volume), or the profile's again (null). */
export function setTrashFolderForTests(path: string | null): void {
  trashOverride = path;
  trashReal = undefined;
  leftSaid = new Set();
}

// ---------------------------------------------------------------------------
// Tortie's own files (under the profile), and paths of the person's
// ---------------------------------------------------------------------------

/**
 * Tortie's own folder under its profile as a place: made 0700 with its parents
 * when absent, and narrowed to 0700 every time (a folder Tortie made, never a
 * project's). Null when it cannot be.
 */
export function ownFolder(dir: string): Place | null {
  if (typeof dir !== 'string' || !isAbsolute(dir)) return null;
  try {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const place = placeOf(dir);
    if (place === null) return null;
    const fd = openSync(place.real, O_FOLDER);
    try {
      fchmodSync(fd, 0o700);
    } finally {
      closeSync(fd);
    }
    return place;
  } catch {
    return null;
  }
}

/** One of Tortie's own files read whole as UTF-8 (through no link), or null. */
export function ownRead(path: string, max: number = OWN_READ_MAX): string | null {
  const place = placeOf(dirname(path));
  if (place === null) return null;
  const got = readAt(place, [], basename(path), max);
  return got === null ? null : got.body.toString('utf8');
}

/** One of Tortie's own files written whole (its folder made 0700): a temp, then a rename in a window. False when it was not. */
export function ownWrite(path: string, text: string, mode: number = 0o600): boolean {
  const place = ownFolder(dirname(path));
  if (place === null) return false;
  try {
    replaceAt(place, [], basename(path), text, mode);
    return true;
  } catch {
    return false;
  }
}

/** One of Tortie's own paths taken away (a file unlinked, a folder through the trash). Never throws. */
export function ownRemove(path: string): void {
  const place = placeOf(dirname(path));
  if (place === null) return;
  try {
    takeAwayAt(place, [], basename(path));
  } catch (err) {
    diskLog.warn('one of Tortie’s own files was not removed', { word: diskWord(err) });
  }
}

/** The names in one of Tortie's own folders, or none. */
export function ownList(dir: string): string[] {
  const place = placeOf(dir);
  if (place === null) return [];
  try {
    return inFolder(place, [], (at) => at.list());
  } catch {
    return [];
  }
}

/** A new folder of Tortie's own under `dir`, `<prefix><16 hex>`, 0700: its absolute real path. Throws when it cannot be made. */
export function ownTempFolder(dir: string, prefix: string): string {
  const place = ownFolder(dir);
  if (place === null) throw new RefusedPlace('window');
  const name = `${prefix}${hex(8)}`;
  inFolder(place, [], (at) => at.mkdir(name, 0o700));
  return join(place.real, name);
}

/**
 * What is at a path, read by `lstat` in a window on its folder: `none`,
 * `folder`, `link`, `file` or `other`; `unknown` when it cannot be read (a
 * folder that cannot be listed is not free).
 */
export function kindAt(path: string): 'none' | 'folder' | 'link' | 'file' | 'other' | 'unknown' {
  if (typeof path !== 'string' || !isAbsolute(path) || !isName(basename(path))) return 'unknown';
  const place = placeOrCode(dirname(path));
  // No folder there at all is nothing at the path; a folder that cannot be read is not free.
  if (!('real' in place)) return place.code === 'ENOENT' ? 'none' : 'unknown';
  try {
    return inFolder(place, [], (at) => {
      const st = at.lstat(basename(path));
      if (st === null) return 'none';
      if (st.isSymbolicLink()) return 'link';
      if (st.isDirectory()) return 'folder';
      return st.isFile() ? 'file' : 'other';
    });
  } catch {
    return 'unknown';
  }
}

// ---------------------------------------------------------------------------
// PHASE 382: a shared project's folder HELD, and its files read (build/p382/SPEC.md D7, D10)
// ---------------------------------------------------------------------------

/**
 * A folder held open (D7): the identity its descriptor answered, kept until
 * {@link HeldFolder.release}, so the inode cannot be freed and reused while a
 * read of the folder runs. `release` closes it once; a second call does nothing.
 * `ctimeNs` is the held folder's change time as the hold read it: APFS moves a
 * folder's change time when the folder itself is renamed (measured, the
 * builder's own, on node 22.23.1: a rename away and back moved it and left its
 * modified time), so a folder renamed away and back during a read is seen.
 */
export interface HeldFolder {
  readonly dev: number;
  readonly ino: number;
  readonly ctimeNs: bigint;
  /** The change time the HELD descriptor answers now, or null when it cannot say. */
  ctimeNow(): bigint | null;
  release(): void;
}

/**
 * D7: HOLD a place's folder: its real path opened `O_RDONLY|O_DIRECTORY|
 * O_NOFOLLOW_ANY`, through no link at any component, its device and inode read
 * from that descriptor, the descriptor kept open until released. Null when it
 * cannot be opened (gone, a link, not a folder). Synchronous.
 */
export function holdFolder(place: Place): HeldFolder | null {
  let fd: number;
  try {
    fd = openSync(place.real, O_FOLDER);
  } catch {
    return null;
  }
  let st: BigIntStatsLike;
  try {
    st = fstatSync(fd, { bigint: true });
  } catch {
    closeSync(fd);
    return null;
  }
  let open = true;
  return Object.freeze({
    dev: Number(st.dev),
    ino: Number(st.ino),
    ctimeNs: st.ctimeNs,
    ctimeNow: (): bigint | null => {
      if (!open) return null;
      try {
        return fstatSync(fd, { bigint: true }).ctimeNs;
      } catch {
        return null;
      }
    },
    release: (): void => {
      if (!open) return;
      open = false;
      try {
        closeSync(fd);
      } catch {
        // already closed: nothing to give back
      }
    }
  });
}

/**
 * D7: is a place's real path, opened again the same way NOW, the very folder
 * that was held (its device and inode), and has the held folder's change time
 * not moved (no rename of it, away and back, since the hold)? False when it
 * cannot be opened, so a folder renamed with another, renamed away and back,
 * or replaced by a link, reads as moved. A folder whose entries changed during
 * the read reads as moved too (APFS moves the change time for that as well),
 * which is the safe side. The descriptor is closed in a `finally`.
 */
export function sameFolder(place: Place, held: HeldFolder): boolean {
  if (held.ctimeNow() !== held.ctimeNs) return false;
  let fd: number;
  try {
    fd = openSync(place.real, O_FOLDER);
  } catch {
    return false;
  }
  try {
    const st = fstatSync(fd);
    return st.dev === held.dev && st.ino === held.ino;
  } catch {
    return false;
  } finally {
    closeSync(fd);
  }
}

/**
 * D10: one file under a place, read by DESCRIPTOR: `<place.real>/<segments>`
 * opened `O_RDONLY|O_NONBLOCK|O_NOFOLLOW_ANY`, synchronously, so a link at ANY
 * component refuses (`ELOOP`, answered `link`) and a FIFO put there never holds
 * main; `fstat` must say a regular file before a byte is read (else `notfile`:
 * a FIFO, a socket, a device or a folder); then at most `cap` bytes from its
 * start. Answers the bytes read (`head`, at most `cap`), the file's size and its
 * modified time, or null when it is not there or cannot be read. The
 * descriptor is closed in a `finally`. Logs nothing.
 */
export function readShownAt(
  place: Place,
  segments: readonly string[],
  cap: number
): { head: Buffer; size: number; mtimeMs: number } | 'link' | 'notfile' | null {
  if (segments.length === 0 || !segments.every((segment) => isName(segment))) return null;
  let fd: number;
  try {
    fd = openSync(join(place.real, ...segments), O_READ);
  } catch (err) {
    return errnoOf(err) === 'ELOOP' ? 'link' : null;
  }
  try {
    const st = fstatSync(fd);
    if (!st.isFile()) return 'notfile';
    const want = Math.max(0, Math.min(st.size, cap));
    const head = Buffer.alloc(want);
    let at = 0;
    while (at < want) {
      const got = readSync(fd, head, at, want - at, at);
      if (got === 0) break;
      at += got;
    }
    return { head: at === want ? head : head.subarray(0, at), size: st.size, mtimeMs: st.mtimeMs };
  } catch {
    return null;
  } finally {
    closeSync(fd);
  }
}

/** A path's real spelling, or the path itself when it cannot be resolved (a read of names alone). */
export async function realPathOf(path: string): Promise<string> {
  try {
    return await realpath(path);
  } catch {
    return path;
  }
}
