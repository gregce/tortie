/**
 * THE COPIES OF A SHARE'S CODE THIS MAC ALREADY HAS (Phase 383,
 * build/p383/SPEC.md D1 to D6, D10, D13, D17): which folder an Orchestrator
 * join's code may go in, other than a fresh clone.
 *
 * ## One rule, one order (D1)
 *
 * The candidates are, in this order and no other: `~/<name>` (Phase 379's),
 * the folder the join recorded (Phase 379's; after Join only), each LOCAL
 * project Tortie has open (at most {@link COPIES_OPEN_ASKED_MAX} asked, in the
 * session core's own list order), and a folder the person picked through the
 * native folder panel. De-duplicated by real path, and never a folder another
 * Orchestrator join of this Mac records, so two joins never offer one copy.
 * NOTHING ELSE IS EVER HANDED A PATH: no parent, sibling, child or search of
 * the disk (his ruling of 2026-12-08: C is out). This order is THE PRESS'S
 * (Into's menu before Join, the Code row's after it). Since Phase 383.1
 * (build/p3831/SPEC.md D1, his ruling "Press required") Tortie's default after
 * Join asks only the first two, `~/<name>` and the recorded folder in
 * Tortie's own spelling (`./setup.ts`'s `defaultCandidatesAfterJoin`), so an
 * open project or a picked folder is used only on its press.
 *
 * ## What a copy is (D3), read in this order, stopping at the first no
 *
 *   (a) not under `/Volumes/`, not the home, not `/`, not under Tortie's own
 *       data, and no segment `.git` or `.tortie-shared` in any case: else
 *       `cannot`;
 *   (b) a real folder at its last name (a link above it is the place's own
 *       spelling, as `./disk.ts` reads every folder): else `cannot`. For the
 *       two candidates the parent already adopted from, `~/<name>` and the
 *       recorded folder, a link at the name is read as the parent reads it
 *       (no regression against today), and only the spelled path is held to
 *       (a); an open project or a picked folder is held to (a) and (b) whole;
 *   (c) its `.git` a folder or a file (a worktree): else `notCopy`;
 *   (d) its `.tortie-shared` absent or this share's (`./folder.ts`'s
 *       `sharedFolderShape`): another share's is `otherShare`, any other shape
 *       `cannot`;
 *   (e) the origin, by the setup's own read (the parent's call byte for byte,
 *       measured to run nothing): after Join it is the share's remote, before
 *       Join its repository's name is the project's; else `notCopy`. Asked
 *       before (f) because it is ONE git that runs nothing, and most open
 *       projects are other repositories; a no at either is the same `notCopy`;
 *   (f) git's own top is the folder itself AND git's own worktree list names
 *       it (`./files-git.ts`'s `copyStateOf`, every call through `filesGit`,
 *       so nothing the repository names runs): else `notCopy`.
 *
 * A no moves no file. Candidates are read ONE AT A TIME (one git at a time on
 * his machine), at most {@link COPIES_READ_MS} a reading, past which a
 * candidate not read is not offered in that reading; at most
 * {@link COPIES_OFFERED_MAX} are offered, and a picked folder that passes is
 * always kept, the eighth dropped for it.
 *
 * ## The panel (D10, D13)
 *
 * The folder panel is opened from `../capabilities.ts` (this domain may take
 * only `app` from electron), handed in through {@link configureCopies} as
 * `pickFolder`, and asked only by a press of `Use a folder I already have…`.
 *
 * ## What it never does
 *
 * It reaches the disk through `./disk.ts` alone (`placeOf`, `kindAt`, and
 * `holdFolder` released in a `finally`) and `./folder.ts`'s question, git only
 * through the two reads the setup hands it: the origin read (the parent's call)
 * and `./files-git.ts`'s `copyStateOf`, every call of which is `filesGit`. It writes nothing,
 * runs nothing but git, imports nothing from electron, and logs at most one
 * line a reading, a count and never a path, a branch or an origin (D17).
 */

import { randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import { isAbsolute, join, posix } from 'node:path';

import { SHARED_FOLDER_NAME } from '@shared/shared-projects';
import { getLog } from '../log';
import { holdFolder, kindAt, placeOf, type Place } from './disk';
import type { CopyState } from './files-git';
import { sharedFolderShape } from './folder';
import type { SharedCopyChoice } from './store';

const copiesLog = getLog('sharing');

/** D1: at most this many of the open projects are asked about, in the core's own list order. */
export const COPIES_OPEN_ASKED_MAX = 32;
/** D1: at most this many copies are offered in one reading. */
export const COPIES_OFFERED_MAX = 8;
/** D6: one reading of every candidate takes at most this long; a candidate not read by then is not offered. */
export const COPIES_READ_MS = 20_000;

/** D5: the folder picked holds no copy of the share's code (another repository, or none). */
export const COPY_NOT_THIS = 'That folder holds no copy of this project’s code.';
/** D5: the folder picked holds another share's `.tortie-shared`, or another join of this Mac records it. */
export const COPY_OTHER_SHARE = 'That folder is held by another shared project.';
/** D5: the folder picked is one Tortie will not use (a link, a volume, Tortie's own data, an unreadable shared folder). */
export const COPY_CANNOT_USE = 'Tortie cannot use that folder.';
/** D14: Start found the chosen folder gone, turned into a link or another folder since it was chosen. */
export const COPY_CHANGED = 'That folder changed since you chose it. Choose again.';

/** What one candidate read as (D3). */
export type CopyVerdict = 'copy' | 'notCopy' | 'otherShare' | 'cannot';

/** A folder's identity as its descriptor answered it (`./disk.ts`'s `holdFolder`). */
export interface CopyIdentity {
  readonly dev: number;
  readonly ino: number;
}

/** One candidate, read. `identity`, `branch` and `changes` only for a copy. */
export interface CopyReading {
  readonly folder: string;
  readonly verdict: CopyVerdict;
  readonly identity: CopyIdentity | null;
  readonly branch: string | null;
  readonly changes: number | null;
  /** The folder is a link at its name, read as the parent reads `~/<name>` and the recorded folder. */
  readonly viaLink: boolean;
}

/** What a reading asks a candidate to be: this share's marker or none, and the remote after Join or the name before it. */
export interface CopyWant {
  /** The join's own share id (after Join), or null (before Join: no marker can be the join's yet). */
  readonly shareId: string | null;
  /** The share's https remote, after Join; null before. */
  readonly remote: string | null;
  /** Before Join: the repository name the origin must carry (the project's own folder name). */
  readonly repoName: string | null;
}

/** The git reads the setup hands in: the origin (the parent's call, byte for byte, D6) and git's own word on the folder. */
export interface CopyAsk {
  isCloneOf(folder: string, remote: string): Promise<boolean>;
  /** The origin's own repository name (`normalizeCloneUrl(...).suggestedName`), or null. */
  originName(folder: string): Promise<string | null>;
  /** `./files-git.ts`'s `copyStateOf` in the app; a test's world may hand its own. */
  copyState(place: Place): Promise<CopyState>;
}

/** A project as the session core lists it, as far as this module reads one. */
export interface CopyProject {
  readonly path: string;
  readonly machineId?: string | null;
}

/** What `../capabilities.ts` hands this module (D2, D10). */
export interface CopiesDeps {
  /** This Mac's own projects, the session core's list with joined tabs dropped (`ownProjectsOf`). */
  projects(): readonly CopyProject[];
  /** The native folder panel, folders only, or null for a cancel (D10); a harness launch answers null (D13). */
  pickFolder(name: string): Promise<string | null>;
  home(): string;
  /** Tortie's own data folder, never a candidate; null when not known. */
  userData(): string | null;
  now(): number;
}

const DEFAULT_DEPS: CopiesDeps = {
  projects: () => [],
  pickFolder: async () => null,
  home: () => homedir(),
  userData: () => null,
  now: () => Date.now()
};

let deps: CopiesDeps = DEFAULT_DEPS;

/** Hand in what this module may not import (called once by `../capabilities.ts`; a test hands its own). */
export function configureCopies(next: Partial<CopiesDeps>): void {
  deps = { ...DEFAULT_DEPS, ...next };
}

/** The deps as handed (the setup reads `projects`, `pickFolder` and `now` through them). */
export function copiesDeps(): CopiesDeps {
  return deps;
}

// ---------------------------------------------------------------------------
// D2: the open projects, local only
// ---------------------------------------------------------------------------

/** D2, THE ONE LOCAL TEST: a project on this Mac (no machine, or `local`). Start reads it too. */
export function isLocalProject(p: { readonly machineId?: string | null }): boolean {
  return p.machineId === undefined || p.machineId === 'local';
}

/** D2: the folders of this Mac's own open projects, in the list's order, a project on another machine or joined left out. */
export function localProjectFolders(list: readonly CopyProject[]): string[] {
  return list.filter((p) => isLocalProject(p) && typeof p.path === 'string').map((p) => p.path);
}

// ---------------------------------------------------------------------------
// D1: the candidates
// ---------------------------------------------------------------------------

/** A path's real spelling when it names a folder now (`./disk.ts`'s place), else the path itself. */
function realOf(path: string): string {
  if (typeof path !== 'string' || !isAbsolute(path)) return path;
  return placeOf(path)?.real ?? path;
}

/**
 * D1: THE CANDIDATES, ONE ORDER: `bare`, `recorded`, the first
 * {@link COPIES_OPEN_ASKED_MAX} of `open`, then `picked`; de-duplicated by real
 * path (the first spelling kept), every path whose real path `exclude` names
 * dropped. Pure but for reading real paths.
 */
export function candidateFolders(input: {
  readonly bare: string | null;
  readonly recorded: string | null;
  readonly open: readonly string[];
  readonly picked: string | null;
  readonly exclude: readonly string[];
}): string[] {
  const excluded = new Set(input.exclude.filter((p) => typeof p === 'string' && p.length > 0).map(realOf));
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (path: string | null): void => {
    if (typeof path !== 'string' || !isAbsolute(path)) return;
    const real = realOf(path);
    if (excluded.has(real) || excluded.has(path) || seen.has(real)) return;
    seen.add(real);
    out.push(path);
  };
  add(input.bare);
  add(input.recorded);
  for (const path of input.open.slice(0, COPIES_OPEN_ASKED_MAX)) add(path);
  add(input.picked);
  return out;
}

/** Whether `path` is `root` or under it. */
function within(path: string, root: string): boolean {
  return path === root || path.startsWith(root.endsWith('/') ? root : `${root}/`);
}

/** D3 (a): a place no copy is taken from, by its path alone. */
function placeRefused(path: string): boolean {
  if (typeof path !== 'string' || !isAbsolute(path) || posix.normalize(path) !== path || path === '/' || path.endsWith('/')) return true;
  if (within(path, '/Volumes')) return true;
  const home = deps.home();
  if (path === home) return true;
  const userData = deps.userData();
  if (userData !== null && userData.length > 1 && within(path, userData)) return true;
  const shared = SHARED_FOLDER_NAME.toLowerCase();
  return path.split('/').some((segment) => {
    const folded = segment.toLowerCase();
    return folded === '.git' || folded === shared;
  });
}

/**
 * The identity of a folder now, the descriptor released in a `finally`; null
 * when it cannot be held. A link at its last name answers null unless
 * `linkAtName` (the parent's own candidates, {@link readCandidate}).
 */
export function identityOf(folder: string, linkAtName = false): CopyIdentity | null {
  const kind = kindAt(folder);
  if (kind !== 'folder' && !(linkAtName && kind === 'link')) return null;
  const place = placeOf(folder);
  if (place === null) return null;
  const held = holdFolder(place);
  if (held === null) return null;
  try {
    return { dev: held.dev, ino: held.ino };
  } finally {
    held.release();
  }
}

/**
 * D3: read one candidate, stopping at the first no. Its folder is held open
 * for the reading (released in a `finally`), so its identity is the folder
 * read. Never throws; writes nothing; logs nothing.
 *
 * NO REGRESSION AGAINST TODAY (the builder's ruling, named in the phase's
 * report): `asToday` is set for the two candidates the parent already
 * adopted from, `~/<name>` and the recorded folder, and reads them as the
 * parent does: a link at the name is that folder's own spelling (379.6's AD1
 * admits a project reached through a link) and only the spelled path is held
 * to (a). Every other candidate (an open project, a picked folder) is held to
 * D3 (a) and (b) as written: a link at its name, or a real path on another
 * volume, under the home itself or under Tortie's data, cannot be used.
 */
export async function readCandidate(folder: string, want: CopyWant, ask: CopyAsk, asToday = false): Promise<CopyReading> {
  const no = (verdict: CopyVerdict): CopyReading => ({ folder, verdict, identity: null, branch: null, changes: null, viaLink: false });
  try {
    // (a), (b): the place, then a real folder at its last name, then its real path held to (a) again.
    if (placeRefused(folder)) return no('cannot');
    const kind = kindAt(folder);
    if (kind !== 'folder' && !(asToday && kind === 'link')) return no('cannot');
    const place = placeOf(folder);
    if (place === null || (!asToday && placeRefused(place.real))) return no('cannot');
    const held = holdFolder(place);
    if (held === null) return no('cannot');
    try {
      // (c) a `.git` folder, or a worktree's `.git` file.
      const dotGit = kindAt(join(folder, '.git'));
      if (dotGit !== 'folder' && dotGit !== 'file') return no('notCopy');
      // (d) its `.tortie-shared`.
      const shape = sharedFolderShape(folder, want.shareId);
      if (shape === 'other') return no('otherShare');
      if (shape === 'refused') return no('cannot');
      // (e) the origin: the share's remote after Join, its name before.
      if (want.remote !== null) {
        if (!(await ask.isCloneOf(folder, want.remote))) return no('notCopy');
      } else {
        const name = await ask.originName(folder);
        if (want.repoName === null || name === null || name !== want.repoName) return no('notCopy');
      }
      // (f) git's own top, and git's own worktree list.
      const state = await ask.copyState(place);
      if (!state.toplevel || !state.listed) return no('notCopy');
      return {
        folder,
        verdict: 'copy',
        identity: { dev: held.dev, ino: held.ino },
        branch: state.branch,
        changes: state.changes,
        viaLink: kind === 'link'
      };
    } finally {
      held.release();
    }
  } catch {
    return no('cannot');
  }
}

/** D5: the sentence a candidate's no is said with. */
export function copySentenceOf(verdict: CopyVerdict): string | null {
  if (verdict === 'copy') return null;
  if (verdict === 'otherShare') return COPY_OTHER_SHARE;
  if (verdict === 'notCopy') return COPY_NOT_THIS;
  return COPY_CANNOT_USE;
}

/**
 * D1, D6, D17: ONE READING of the candidates, one at a time: the copies in
 * order, at most {@link COPIES_OFFERED_MAX}, within {@link COPIES_READ_MS};
 * `picked` (the last candidate when present) is read whatever the time and
 * kept when it passes, the eighth dropped for it. `passedOver` says a
 * candidate was another share's. One log line, a count.
 */
export async function readCopies(
  folders: readonly string[],
  picked: string | null,
  want: CopyWant,
  ask: CopyAsk,
  asToday: readonly string[] = []
): Promise<{ copies: CopyReading[]; picked: CopyReading | null; passedOver: boolean }> {
  const started = deps.now();
  const copies: CopyReading[] = [];
  let passedOver = false;
  let pickedReading: CopyReading | null = null;
  for (const folder of folders) {
    if (folder === picked) continue;
    if (copies.length >= COPIES_OFFERED_MAX || deps.now() - started >= COPIES_READ_MS) break;
    const reading = await readCandidate(folder, want, ask, asToday.includes(folder));
    if (reading.verdict === 'otherShare') passedOver = true;
    if (reading.verdict === 'copy') copies.push(reading);
  }
  if (picked !== null && folders.includes(picked)) {
    pickedReading = await readCandidate(picked, want, ask);
    if (pickedReading.verdict === 'copy') {
      if (copies.length >= COPIES_OFFERED_MAX) copies.pop();
      copies.push(pickedReading);
    }
  }
  copiesLog.info(`the setup read ${String(copies.length)} copies`);
  return { copies, picked: pickedReading, passedOver };
}

// ---------------------------------------------------------------------------
// D9: the ids of one reading, and the choice held beside a link before Join
// ---------------------------------------------------------------------------

/** Per target (`h:<handle>` before Join, `j:<joinId>` after), each copy's opaque id by folder. */
const idsByTarget = new Map<string, Map<string, string>>();

/** The id of `folder` for `target`, kept across readings while the folder is offered, else minted (16 hex). */
export function copyIdFor(target: string, folder: string): string {
  let ids = idsByTarget.get(target);
  if (ids === undefined) {
    ids = new Map();
    idsByTarget.set(target, ids);
  }
  const known = ids.get(folder);
  if (known !== undefined) return known;
  const id = randomBytes(8).toString('hex');
  ids.set(folder, id);
  return id;
}

/** A reading's folders are the target's only ids now: an id of a folder no longer offered is stale. */
export function keepCopyIds(target: string, folders: readonly string[]): void {
  const ids = idsByTarget.get(target);
  if (ids === undefined) return;
  for (const folder of [...ids.keys()]) if (!folders.includes(folder)) ids.delete(folder);
}

/** The folder an id names for `target`, or null for a stale or unknown id. */
export function folderOfCopyId(target: string, id: string): string | null {
  const ids = idsByTarget.get(target);
  if (ids === undefined) return null;
  for (const [folder, known] of ids) if (known === id) return folder;
  return null;
}

/** Forget a target's ids (a join left, a link gone). */
export function forgetCopyIds(target: string): void {
  idsByTarget.delete(target);
}

/** The ONE choice held beside the link in the slot, before Join (D9): carried into the join's record at its first hold. */
let heldChoice: { readonly handle: string; readonly choice: SharedCopyChoice } | null = null;

/** Hold a choice for the link `handle` names; a choice for another link is dropped (the slot holds one link). */
export function holdChoiceFor(handle: string, choice: SharedCopyChoice): void {
  if (heldChoice !== null && heldChoice.handle !== handle) forgetCopyIds(`h:${heldChoice.handle}`);
  heldChoice = { handle, choice };
}

/** The choice held for `handle`, or null; it stays held. */
export function choiceHeldFor(handle: string): SharedCopyChoice | null {
  return heldChoice !== null && heldChoice.handle === handle ? heldChoice.choice : null;
}

/** The choice held for `handle`, taken out (the join's first hold carries it into the record), or null. */
export function takeChoiceFor(handle: string): SharedCopyChoice | null {
  if (heldChoice === null || heldChoice.handle !== handle) return null;
  const { choice } = heldChoice;
  heldChoice = null;
  forgetCopyIds(`h:${handle}`);
  return choice;
}

/** Tests only: forget every id and the held choice, and put the defaults back. */
export function resetCopiesForTests(): void {
  idsByTarget.clear();
  heldChoice = null;
  deps = DEFAULT_DEPS;
}

/**
 * §5: a copy's branch and how many changes it holds, as the Code row's second
 * line draws it: `<branch> · <N> uncommitted changes` (`1 uncommitted change`),
 * `<branch> · no changes`, or `<branch>` when the count is not known; null when
 * neither is known. The renderer's menu says the same words.
 */
export function copyLineOf(branch: string | null, changes: number | null): string | null {
  const count = changes === null ? null : changes === 0 ? 'no changes' : `${String(changes)} uncommitted ${changes === 1 ? 'change' : 'changes'}`;
  if (branch === null) return count;
  return count === null ? branch : `${branch} · ${count}`;
}
