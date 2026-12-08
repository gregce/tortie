/**
 * THE JOINING MAC'S READER of a shared project's files and git history
 * (Phase 382, build/p382/SPEC.md D19 to D25, §6.1).
 *
 * A Mac that joined a Sessions share whose owner made the link with the box
 * ticked (Files and history) draws the project's tab with the face a project
 * on another machine already has: Explorer, a read-only editor, and Source
 * Control's changes and history. The window reads that face through seven
 * `machines:*` channels; for a `share:` machine id `../machines/ipc.ts` hands
 * each, as its FIRST statement, to the reader of the same name here, which asks
 * the OWNER'S DOOR (`./files-door.ts` on his Mac) through the join's own client
 * and answers the face's own shapes.
 *
 * ## The grant is the owner's (D19)
 *
 * There is no link key and no stored field: when a Sessions join's tab is open
 * and its list answers, ONE `GET /v1/tree?path=.&depth=1` is asked, again each
 * time the tab opens or the join turns answering. A 200 (whose status is not
 * `notrepo`) sets the join's in-memory `files`; anything else clears it
 * (`./sessions.ts`'s `setJoinFiles`, the one setter; nothing is written to the
 * joins store). An Orchestrator join is never asked: it has its own copy.
 *
 * ## Paths (D21)
 *
 * A shared tab's root is its folder token (`<name> on <From>`). A tree's root is
 * the token or `<token>/<relative>`; a review's `repoPath` and every `cwd` is the
 * token exactly; any other path is refused with nothing asked. Every answer is
 * the face's shape, `machineLabel` the join's From, every tree path
 * `<token>/<relative>`, `readAt` this Mac's clock, the owner's words mapped to
 * the face's own.
 *
 * ## Nothing the owner sends is trusted (D22)
 *
 * Every answer is checked before it is used: its status one of the words, every
 * path relative and held to the one grammar (`./files-git.ts`) and to
 * `visibleTextRefusal`, counts inside their caps, base64 that decodes to at most
 * `REMOTE_FILE_MAX_BYTES`, shas of a repository's length. An item that fails is
 * dropped and counted, never drawn; an answer that fails whole is `unreachable`.
 *
 * ## On a line of its own (D23, D24)
 *
 * Every read goes through `ShareClient.filesRead`, and since the third round
 * (his ruling of 2026-12-08, "Redesign: own line") that is the join's OWN files
 * line, which the window's lines and his phone's relay never ride, so no files
 * read here can hold, delay or be queued ahead of anything the window or his
 * phone asks. It is opened only while the owner's door said, on a window line's
 * handshake, that it holds files lines apart; against an earlier owner nothing
 * new is opened and the probe moves nothing. At most ONE files read is in
 * flight per join, the next no sooner than {@link SHARED_FILES_GAP_MS} after the
 * last began, and each ends within `PHONE_SHARE_READ_MS` of its ask, its turn
 * in the join's lane included. While a join
 * with files has its tab open, the main window is focused and a files read was
 * asked in the last `SHARE_LIST_QUIET_MS`, `changes` is read every
 * `SHARE_LIST_EVERY_MS`; a moved revision moves the join's `filesRevision`, and
 * a `changes` answer under `SHARE_LIST_EVERY_MS` old serves `reviewFiles` with
 * no second read.
 *
 * ## Nothing of the owner's on this Mac's disk (D25)
 *
 * It imports no `fs` and writes nothing: answers are held in memory for one tick
 * at most and handed to the window. It logs no path, name, sha, message or byte.
 */

import type {
  MachineBranchInput,
  MachineBranchResult,
  MachineCommitFile,
  MachineCommitFileInput,
  MachineCommitFilePair,
  MachineCommitFilesInput,
  MachineCommitFilesResult,
  MachineHistoryInput,
  MachineHistoryResult,
  MachineReviewFile,
  MachineReviewFileInput,
  MachineReviewInput,
  MachineReviewList,
  MachineReviewPair,
  RemoteTreeEntry,
  RemoteTreeListInput,
  RemoteTreeListing
} from '@shared/ipc';
import { REMOTE_FILE_MAX_BYTES, REMOTE_HISTORY_MAX_COMMITS, REMOTE_HISTORY_PAGE, REMOTE_TREE_MAX_ENTRIES } from '@shared/ipc/machines';
import {
  SHARED_FILES_STATUSES,
  type SharedChangesAnswer,
  type SharedFilesStatus
} from '@shared/ipc/shared-files';
import type { GitCommitFileState, GitFileState, GitGraphLogEntry } from '@shared/types';
import { visibleTextRefusal } from '@shared/visible-text';
import { gmuxError } from '../errors';
import { REVIEW_NOT_A_REPOSITORY, REVIEW_NOTHING_CHANGED, machineNotConnected } from '../machines/remote-copy';
import { answerWithout } from '../machines/remote-history';
import type { DoorExchange } from './client';
import { sharedPathSegments } from './files-git';
import { PHONE_SHARE_READ_MS } from './phone-shares';
import {
  SHARE_LIST_EVERY_MS,
  SHARE_LIST_QUIET_MS,
  joinIdOfMachine,
  onSharedJoinsChanged,
  sessionsJoinForFiles,
  setJoinFiles
} from './sessions';

/**
 * D20: the seven reads the remote face makes that a shared id is handed here
 * for, frozen. `../machines/ipc.ts` asks `isSharedMachineId` first in exactly
 * these and refuses a shared id first in every other.
 */
export const SHARED_FILES_CHANNELS = Object.freeze([
  'machines:listTree',
  'machines:reviewFiles',
  'machines:reviewFile',
  'machines:readHistory',
  'machines:readCommitFiles',
  'machines:readCommitFile',
  'machines:readBranch'
] as const);

/** D23: the least time between two files reads' starts on one join (four a second at most). */
export const SHARED_FILES_GAP_MS = 250;

/** The face's statuses a share never answers (`notConnected` is a machine's; a share's door either answers or not). */
const SHA_40 = /^[0-9a-f]{40}$/;
const SHA_64 = /^[0-9a-f]{64}$/;
const BASE64 = /^[A-Za-z0-9+/]*={0,2}$/;
const STATE_LETTERS: ReadonlySet<string> = new Set(['M', 'A', 'D', 'R', 'C', 'U', '?', '!', '.', 'T', 'm']);
const COMMIT_LETTERS: ReadonlySet<string> = new Set(['A', 'M', 'D', 'R', 'C', 'T', 'U', 'X']);

// ---------------------------------------------------------------------------
// The state of this side (memory only)
// ---------------------------------------------------------------------------

/** Each join's files reads, one at a time (D23), and how many are asked and not yet answered. */
const lanes = new Map<string, { tail: Promise<void>; lastBegan: number; waiting: number }>();
/** When the window last asked a files read of each join (D24's quiet rule). */
const askedAt = new Map<string, number>();
/** The last `changes` answer of each join, for D24's reuse and D24's moved revision. */
const lastChanges = new Map<string, { at: number; answer: SharedChangesAnswer }>();
/** Whether each join's tab was open and answering when last seen, so the probe is asked once per episode (D19). */
const probedOpen = new Map<string, boolean>();
/** Items dropped from an owner's answer, counted (D22). For the tests. */
let dropped = 0;
let started = false;
let focused: () => boolean = () => false;
let tick: ReturnType<typeof setInterval> | null = null;
let joinsOff: (() => void) | null = null;

/** How many items D22 dropped, this run. For the tests. */
export function sharedFilesDropped(): number {
  return dropped;
}

// ---------------------------------------------------------------------------
// One read of the owner's door, on the files rule (D23)
// ---------------------------------------------------------------------------

/** One query value, percent-encoded. */
function q(value: string): string {
  return encodeURIComponent(value);
}

/**
 * ONE files read of one join's owner, on the join's own files line, one at a
 * time per join and {@link SHARED_FILES_GAP_MS} apart. Answers the parsed JSON
 * of a 200, `404` for a 404, or null for any fault. Bounded by
 * `PHONE_SHARE_READ_MS` from the ASK, its turn in the lane included, so reads
 * asked together each end within it rather than one after another.
 */
async function ownerRead(joinId: string, target: string, fromWindow: boolean): Promise<Record<string, unknown> | 404 | null> {
  const join = sessionsJoinForFiles(joinId);
  if (join === null) return null;
  const until = Date.now() + PHONE_SHARE_READ_MS;
  if (fromWindow) askedAt.set(joinId, Date.now());
  let lane = lanes.get(joinId);
  if (lane === undefined) {
    lane = { tail: Promise.resolve(), lastBegan: Number.NEGATIVE_INFINITY, waiting: 0 };
    lanes.set(joinId, lane);
  }
  const mine = lane;
  let release: () => void = () => undefined;
  const prior = mine.tail;
  mine.tail = new Promise<void>((resolve) => {
    release = resolve;
  });
  mine.waiting += 1;
  try {
    await prior;
    const wait = mine.lastBegan + SHARED_FILES_GAP_MS - Date.now();
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    mine.lastBegan = Date.now();
    const exchanged: DoorExchange = await join.client.filesRead(target, until - Date.now());
    if (!exchanged.ok) return null;
    if (exchanged.reply.status === 404) return 404;
    if (exchanged.reply.status !== 200) return null;
    const parsed: unknown = JSON.parse(exchanged.reply.body.toString('utf8'));
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  } finally {
    mine.waiting -= 1;
    release();
  }
}

// ---------------------------------------------------------------------------
// D22: what an owner's answer may hold
// ---------------------------------------------------------------------------

/** A relative path the owner sent, held to the one grammar and to the visible-text rule, or null. */
function heldPathOf(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  if (sharedPathSegments(raw) === null) return null;
  return visibleTextRefusal(raw) === null ? raw : null;
}

/** A status word the owner sent, or null. */
function statusOf(answer: Record<string, unknown>): SharedFilesStatus | null {
  const status = answer['status'];
  return typeof status === 'string' && (SHARED_FILES_STATUSES as readonly string[]).includes(status) ? (status as SharedFilesStatus) : null;
}

/** A count the owner sent, inside `[0, max]`, or null. */
function countOf(raw: unknown, max: number): number | null {
  return typeof raw === 'number' && Number.isInteger(raw) && raw >= 0 && raw <= max ? raw : null;
}

/** A sha of a repository's length, or null. */
function shaOf(raw: unknown): string | null {
  return typeof raw === 'string' && (SHA_40.test(raw) || SHA_64.test(raw)) ? raw : null;
}

/** One side of a file, decoded, or null when it does not hold together (D22). */
function sideOf(raw: unknown): { bytes: Buffer; size: number; truncated: boolean; binary: boolean } | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const b64 = r['b64'];
  const size = countOf(r['bytes'], Number.MAX_SAFE_INTEGER);
  if (typeof b64 !== 'string' || size === null || typeof r['truncated'] !== 'boolean' || typeof r['binary'] !== 'boolean') return null;
  if (b64.length > Math.ceil(REMOTE_FILE_MAX_BYTES / 3) * 4 || !BASE64.test(b64) || b64.length % 4 !== 0) return null;
  const bytes = Buffer.from(b64, 'base64');
  if (bytes.length > REMOTE_FILE_MAX_BYTES) return null;
  return { bytes, size, truncated: r['truncated'], binary: r['binary'] };
}

/** A whole answer that fails is `unreachable` (D22). */
const UNREACHABLE = 'unreachable' as const;

// ---------------------------------------------------------------------------
// D21: the token
// ---------------------------------------------------------------------------

/** The join a shared machine id names, with what this side reads of it, or null. */
function joinOfInput(machineId: string): { joinId: string; folder: string; from: string } | null {
  const joinId = joinIdOfMachine(machineId);
  if (joinId === null) return null;
  const join = sessionsJoinForFiles(joinId);
  if (join === null || !join.files) return null;
  return { joinId, folder: join.folder, from: join.from };
}

/** `<token>` itself (the root, `.`), or `<token>/<relative>` (its relative path), or null for any other path. */
function relativeOf(token: string, path: string): string | null {
  if (path === token) return '.';
  if (!path.startsWith(`${token}/`)) return null;
  const rel = path.slice(token.length + 1);
  return sharedPathSegments(rel) === null ? null : rel;
}

/** A refusal the face draws: its one sentence, thrown as main's own readers throw theirs. */
function refused(from: string): Error {
  return gmuxError('INVALID_INPUT', machineNotConnected(from), 'a shared project read that was refused or not answered');
}

/**
 * THE FIX ROUND (the matrix lens): the owner's door ANSWERED, so "not
 * connected, did not ask" would be false. A file it does not show (deleted
 * since it was listed, say) and a read it could not make each say so.
 */
export function sharedFileNotShown(from: string): string {
  return `That file is not in what ${from} shares now. Nothing was changed.`;
}
export function sharedReadFailed(from: string): string {
  return `${from} could not read that just now. Nothing was changed.`;
}

/** A path that is not one the share shows: the owner answered so, or the one grammar refused it here, asking nothing. */
function notShownError(from: string): Error {
  return gmuxError('INVALID_INPUT', sharedFileNotShown(from), 'a shared project path that is not shown');
}

/** The refusal for an answer the owner's door gave: its status's sentence, or {@link refused}'s for no answer. */
function answeredRefusal(from: string, answer: Record<string, unknown> | 404 | null): Error {
  if (answer === null || answer === 404) return refused(from);
  const status = statusOf(answer);
  if (status === 'notshown' || status === 'notfile' || status === 'link') return notShownError(from);
  if (status === null) return refused(from);
  return gmuxError('INVALID_INPUT', sharedReadFailed(from), 'a shared project read the owner could not make');
}

// ---------------------------------------------------------------------------
// The seven readers (D20, D21)
// ---------------------------------------------------------------------------

/** `machines:listTree` for a share. */
export async function sharedListTree(input: RemoteTreeListInput): Promise<RemoteTreeListing> {
  const root = typeof input.root === 'string' ? input.root : '';
  const join = joinOfInput(input.machineId);
  if (join === null) return { status: UNREACHABLE, root };
  const rel = relativeOf(join.folder, root);
  if (rel === null) return { status: 'missing', root };
  const depth = typeof input.depth === 'number' && Number.isInteger(input.depth) ? Math.min(3, Math.max(1, input.depth)) : 3;
  const answer = await ownerRead(join.joinId, `/v1/tree?path=${q(rel)}&depth=${String(depth)}`, true);
  if (answer === null || answer === 404) return { status: UNREACHABLE, root };
  const status = statusOf(answer);
  if (status === null) return { status: UNREACHABLE, root };
  if (status === 'toolarge') return { status: 'ok', root, entries: [], total: 0, truncated: true, readAt: Date.now() };
  if (status === 'notshown' || status === 'notfile' || status === 'link') return { status: 'missing', root };
  if (status !== 'ok') return { status: UNREACHABLE, root };
  const raw = answer['entries'];
  const total = countOf(answer['total'], Number.MAX_SAFE_INTEGER);
  if (!Array.isArray(raw) || raw.length > REMOTE_TREE_MAX_ENTRIES || total === null || typeof answer['truncated'] !== 'boolean') return { status: UNREACHABLE, root };
  const prefix = rel === '.' ? '' : `${rel}/`;
  const entries: RemoteTreeEntry[] = [];
  for (const item of raw as unknown[]) {
    const e = item !== null && typeof item === 'object' && !Array.isArray(item) ? (item as Record<string, unknown>) : null;
    const path = e === null ? null : heldPathOf(e['path']);
    const kind = e?.['kind'];
    if (e === null || path === null || (kind !== 'dir' && kind !== 'file') || !path.startsWith(prefix) || (e['link'] !== undefined && e['link'] !== 'leaf') || (e['nested'] !== undefined && e['nested'] !== true)) {
      dropped += 1;
      continue;
    }
    entries.push({ path: `${join.folder}/${path}`, kind, ...(e['link'] === 'leaf' ? { link: 'leaf' as const } : {}) });
  }
  return { status: 'ok', root, entries, total: Math.max(total, entries.length), truncated: answer['truncated'] === true, readAt: Date.now() };
}

/** The owner's `changes`, from the last answer when it is under one tick old (D24), else read now. */
async function changesFor(joinId: string, fromWindow: boolean): Promise<SharedChangesAnswer | null> {
  const kept = lastChanges.get(joinId);
  if (kept !== undefined && Date.now() - kept.at < SHARE_LIST_EVERY_MS) {
    if (fromWindow) askedAt.set(joinId, Date.now());
    return kept.answer;
  }
  const answer = await ownerRead(joinId, '/v1/changes', fromWindow);
  if (answer === null || answer === 404) return null;
  const held = heldChangesOf(answer);
  if (held !== null && held.status === 'ok') {
    const before = lastChanges.get(joinId);
    lastChanges.set(joinId, { at: Date.now(), answer: held });
    if (before !== undefined && before.answer.revision !== held.revision) setJoinFiles(joinId, { moved: true });
  }
  return held;
}

/** A `changes` answer, held (D22), or null when it fails whole. */
function heldChangesOf(answer: Record<string, unknown>): SharedChangesAnswer | null {
  const status = statusOf(answer);
  if (status === null) return null;
  if (status !== 'ok') return { status, revision: '', head: null, branch: null, files: [], untracked: [], total: 0, hidden: 0 };
  const revision = answer['revision'];
  const files = answer['files'];
  const untracked = answer['untracked'];
  const total = countOf(answer['total'], Number.MAX_SAFE_INTEGER);
  const hidden = countOf(answer['hidden'], Number.MAX_SAFE_INTEGER);
  if (typeof revision !== 'string' || !/^[0-9a-f]{16}$/.test(revision) || !Array.isArray(files) || !Array.isArray(untracked) || total === null || hidden === null) return null;
  if (files.length > REMOTE_TREE_MAX_ENTRIES || untracked.length > REMOTE_TREE_MAX_ENTRIES) return null;
  const branchRaw = answer['branch'];
  const branch = typeof branchRaw === 'string' && visibleTextRefusal(branchRaw, { max: 255 }) === null ? branchRaw : null;
  const kept: SharedChangesAnswer['files'][number][] = [];
  for (const item of files as unknown[]) {
    const e = item !== null && typeof item === 'object' && !Array.isArray(item) ? (item as Record<string, unknown>) : null;
    const path = e === null ? null : heldPathOf(e['path']);
    const origRaw = e?.['orig'];
    const orig = origRaw === null ? null : heldPathOf(origRaw);
    const index = e?.['index'];
    const work = e?.['work'];
    if (e === null || path === null || (origRaw !== null && orig === null) || typeof index !== 'string' || typeof work !== 'string' || !STATE_LETTERS.has(index) || !STATE_LETTERS.has(work)) {
      dropped += 1;
      continue;
    }
    kept.push({ path, orig, index, work });
  }
  const keptUntracked: string[] = [];
  for (const item of untracked as unknown[]) {
    const path = heldPathOf(item);
    if (path === null) {
      dropped += 1;
      continue;
    }
    keptUntracked.push(path);
  }
  return { status, revision, head: shaOf(answer['head']), branch, files: kept, untracked: keptUntracked, total, hidden };
}

/** One porcelain letter as the face's state (the parser's own fold: anything unknown is `M`). */
function stateOf(letter: string): GitFileState {
  return (['M', 'A', 'D', 'R', 'C', 'U', '?', '!', '.'].includes(letter) ? letter : 'M') as GitFileState;
}

/** The face's one letter for a change (`../machines/remote-review.ts`'s fold, the worktree half first). */
function letterOf(index: string, work: string): GitCommitFileState {
  const pick = work !== '.' ? work : index;
  if (pick === 'A' || pick === 'D' || pick === 'R' || pick === 'C' || pick === 'U') return pick;
  return 'M';
}

/** `machines:reviewFiles` for a share. */
export async function sharedReviewFiles(input: MachineReviewInput): Promise<MachineReviewList> {
  const join = joinOfInput(input.machineId);
  if (join === null) throw refused('that Mac');
  if (input.cwd !== join.folder) throw refused(join.from);
  const changes = await changesFor(join.joinId, true);
  if (changes === null) throw refused(join.from);
  if (changes.status === 'moved' || changes.status === 'failed' || changes.status === 'toolarge') {
    throw gmuxError('INVALID_INPUT', sharedReadFailed(join.from), 'a shared project read the owner could not make');
  }
  const base = { machineId: input.machineId, machineLabel: join.from };
  if (changes.status !== 'ok') {
    return { ...base, repoPath: '', headSha: '', files: [], total: 0, untracked: [], untrackedTotal: 0, note: REVIEW_NOT_A_REPOSITORY };
  }
  const files: MachineReviewFile[] = changes.files.map((f) => ({
    path: f.path,
    origPath: f.orig,
    status: letterOf(f.index, f.work),
    indexState: stateOf(f.index),
    worktreeState: stateOf(f.work)
  }));
  const untracked: MachineReviewFile[] = changes.untracked.map((path) => ({ path, origPath: null, status: 'A', indexState: '?', worktreeState: '?' }));
  return {
    ...base,
    repoPath: join.folder,
    headSha: changes.head ?? '',
    files,
    total: files.length,
    untracked,
    untrackedTotal: untracked.length,
    note: files.length + untracked.length === 0 ? REVIEW_NOTHING_CHANGED : null
  };
}

/** `machines:reviewFile` for a share: one file's two sides, the Explorer's open and a change's diff alike (D12). */
export async function sharedReviewFile(input: MachineReviewFileInput): Promise<MachineReviewPair> {
  const join = joinOfInput(input.machineId);
  if (join === null) throw refused('that Mac');
  if (input.repoPath !== join.folder) throw refused(join.from);
  if (heldPathOf(input.path) === null) throw notShownError(join.from);
  const read = async (path: string): Promise<{ work: ReturnType<typeof sideOf>; head: ReturnType<typeof sideOf> | 'same' }> => {
    const answer = await ownerRead(join.joinId, `/v1/file?path=${q(path)}`, true);
    if (answer === null || answer === 404 || statusOf(answer) !== 'ok') throw answeredRefusal(join.from, answer);
    if (answer['path'] !== path) throw refused(join.from);
    const workRaw = answer['work'];
    const headRaw = answer['head'];
    const work = workRaw === null ? null : sideOf(workRaw);
    const head = headRaw === 'same' ? 'same' : headRaw === null ? null : sideOf(headRaw);
    if ((workRaw !== null && work === null) || (headRaw !== null && headRaw !== 'same' && head === null)) throw refused(join.from);
    return { work, head };
  };
  const now = await read(input.path);
  const origPath = input.origPath;
  if (origPath !== null && origPath !== input.path && heldPathOf(origPath) === null) throw notShownError(join.from);
  // A rename's old path is no longer one git shows once the rename is staged,
  // so its old side is HEAD's copy of the old path, read through the history
  // rule as a commit's file is (the fix round; D15): `commit` at HEAD, whose
  // new side is `HEAD:<orig>`. A path that rule hides, or no HEAD, draws an
  // empty side, as a file added, and never another file's.
  const renamedFromHead = async (orig: string): Promise<ReturnType<typeof sideOf>> => {
    const head = (await changesFor(join.joinId, true))?.head ?? null;
    if (head === null) return null;
    const answer = await ownerRead(join.joinId, `/v1/commit?sha=${q(head)}&path=${q(orig)}`, true);
    if (answer === null || answer === 404 || statusOf(answer) !== 'ok' || answer['sha'] !== head || answer['path'] !== orig) return null;
    return answer['new'] === null ? null : sideOf(answer['new']);
  };
  const before =
    origPath === null || origPath === input.path
      ? now
      : await read(origPath).catch(async () => ({ work: null, head: await renamedFromHead(origPath).catch(() => null) }));
  const newSide = now.work;
  const oldSide = before.head === 'same' ? before.work : before.head;
  const binary = (newSide?.binary ?? false) || (oldSide?.binary ?? false);
  const truncated = (newSide?.truncated ?? false) || (oldSide?.truncated ?? false);
  return {
    oldContents: binary || oldSide === null ? '' : oldSide.bytes.toString('utf8'),
    newContents: binary || newSide === null ? '' : newSide.bytes.toString('utf8'),
    binary,
    truncated,
    note: null,
    bytes: newSide?.size ?? 0
  };
}

/** One page of the owner's log, held (D22), or null. */
function heldLogOf(answer: Record<string, unknown>): { entries: GitGraphLogEntry[]; hasMore: boolean; head: string | null } | null {
  if (statusOf(answer) !== 'ok' || !Array.isArray(answer['entries']) || typeof answer['hasMore'] !== 'boolean') return null;
  const raw = answer['entries'] as unknown[];
  if (raw.length > REMOTE_HISTORY_PAGE) return null;
  const entries: GitGraphLogEntry[] = [];
  for (const item of raw) {
    const e = item !== null && typeof item === 'object' && !Array.isArray(item) ? (item as Record<string, unknown>) : null;
    const hash = shaOf(e?.['hash']);
    const parents = e?.['parents'];
    const subject = e?.['subject'];
    const authorName = e?.['authorName'];
    const authorEmail = e?.['authorEmail'];
    const authorDate = e?.['authorDate'];
    const shortSha = e?.['shortSha'];
    if (
      e === null ||
      hash === null ||
      !Array.isArray(parents) ||
      !parents.every((p) => shaOf(p) !== null) ||
      typeof subject !== 'string' ||
      typeof authorName !== 'string' ||
      typeof authorEmail !== 'string' ||
      typeof shortSha !== 'string' ||
      !/^[0-9a-f]{4,64}$/.test(shortSha) ||
      typeof authorDate !== 'number' ||
      !Number.isFinite(authorDate)
    ) {
      dropped += 1;
      continue;
    }
    const refsRaw = e['refs'];
    const refs =
      Array.isArray(refsRaw) && refsRaw.length === 1
        ? (() => {
            const r = refsRaw[0] as Record<string, unknown> | null;
            const name = r?.['name'];
            return typeof name === 'string' && visibleTextRefusal(name, { max: 255 }) === null
              ? [{ kind: 'localBranch' as const, name, fullName: `refs/heads/${name}`, current: true as const }]
              : [];
          })()
        : [];
    entries.push({
      hash,
      parents: parents as string[],
      authorName: visibleTextRefusal(authorName, { max: 512 }) === null ? authorName : '',
      authorEmail: visibleTextRefusal(authorEmail, { max: 512 }) === null ? authorEmail : '',
      authorDate,
      subject: visibleTextRefusal(subject, { max: 4_096 }) === null ? subject : '',
      sha: hash,
      shortSha,
      author: visibleTextRefusal(authorName, { max: 512 }) === null ? authorName : '',
      dateISO: new Date(authorDate).toISOString(),
      refs
    });
  }
  return { entries, hasMore: answer['hasMore'] === true, head: shaOf(answer['head']) };
}

/** `machines:readHistory` for a share: HEAD's ancestry, re-walked from the top in pages of the owner's (D14). */
export async function sharedReadHistory(input: MachineHistoryInput): Promise<MachineHistoryResult> {
  const started = Date.now();
  const asked = typeof input.maxCount === 'number' && Number.isFinite(input.maxCount) ? input.maxCount : REMOTE_HISTORY_PAGE;
  const maxCount = Math.min(REMOTE_HISTORY_MAX_COMMITS, Math.max(1, Math.floor(asked)));
  const join = joinOfInput(input.machineId);
  const empty = (mode: MachineHistoryResult['mode'], label: string): MachineHistoryResult =>
    answerWithout(input, mode, maxCount, started, label);
  if (join === null) return empty(UNREACHABLE, 'that Mac');
  if (input.cwd !== join.folder) return empty(UNREACHABLE, join.from);
  const entries: GitGraphLogEntry[] = [];
  let hasMore = false;
  let head: string | null = null;
  for (let skip = 0; skip < maxCount; skip += REMOTE_HISTORY_PAGE) {
    const count = Math.min(REMOTE_HISTORY_PAGE, maxCount - skip);
    const answer = await ownerRead(join.joinId, `/v1/log?skip=${String(skip)}&count=${String(count)}`, true);
    if (answer === null || answer === 404) return empty(UNREACHABLE, join.from);
    const status = statusOf(answer);
    if (status === 'notrepo') return empty('notRepo', join.from);
    const page = heldLogOf(answer);
    if (page === null) return empty(UNREACHABLE, join.from);
    head = page.head;
    entries.push(...page.entries);
    hasMore = page.hasMore;
    if (!page.hasMore) break;
  }
  if (entries.length === 0) return { ...empty('noCommits', join.from), headSha: head };
  return {
    ...empty('ok', join.from),
    entries,
    hasMore,
    atCeiling: hasMore && maxCount >= REMOTE_HISTORY_MAX_COMMITS,
    headSha: head,
    readAt: Date.now(),
    elapsedMs: Date.now() - started
  };
}

/** `machines:readCommitFiles` for a share: one commit's files, the hidden ones left out (D15). */
export async function sharedReadCommitFiles(input: MachineCommitFilesInput): Promise<MachineCommitFilesResult> {
  const started = Date.now();
  const join = joinOfInput(input.machineId);
  const base = { machineId: input.machineId, machineLabel: join?.from ?? 'that Mac', cwd: input.cwd, sha: input.sha };
  const unreachable = (): MachineCommitFilesResult => ({ ...base, mode: UNREACHABLE, files: [], answerBytes: 0, elapsedMs: Date.now() - started });
  if (join === null || input.cwd !== join.folder || shaOf(input.sha) === null) return unreachable();
  const answer = await ownerRead(join.joinId, `/v1/commit?sha=${q(input.sha)}`, true);
  if (answer === null || answer === 404 || statusOf(answer) !== 'ok' || answer['sha'] !== input.sha || !Array.isArray(answer['files'])) return unreachable();
  const files: MachineCommitFile[] = [];
  for (const item of answer['files'] as unknown[]) {
    const e = item !== null && typeof item === 'object' && !Array.isArray(item) ? (item as Record<string, unknown>) : null;
    const path = e === null ? null : heldPathOf(e['path']);
    const orig = e?.['orig'] === undefined ? undefined : heldPathOf(e['orig']);
    const status = e?.['status'];
    if (e === null || path === null || orig === null || typeof status !== 'string' || !COMMIT_LETTERS.has(status)) {
      dropped += 1;
      continue;
    }
    files.push(orig === undefined ? { path, status: status as GitCommitFileState } : { path, origPath: orig, status: status as GitCommitFileState });
  }
  return { ...base, mode: 'ok', files, answerBytes: 0, elapsedMs: Date.now() - started };
}

/** `machines:readCommitFile` for a share: one file of one commit, both sides (D15). */
export async function sharedReadCommitFile(input: MachineCommitFileInput): Promise<MachineCommitFilePair> {
  const join = joinOfInput(input.machineId);
  if (join === null) throw refused('that Mac');
  const path = heldPathOf(input.path);
  const orig = input.origPath === null || input.origPath === undefined || input.origPath === input.path ? null : heldPathOf(input.origPath);
  if (input.cwd !== join.folder || shaOf(input.sha) === null) throw refused(join.from);
  if (path === null || (input.origPath !== null && input.origPath !== undefined && input.origPath !== input.path && orig === null)) throw notShownError(join.from);
  const target = `/v1/commit?sha=${q(input.sha)}&path=${q(path)}${orig === null ? '' : `&orig=${q(orig)}`}`;
  const answer = await ownerRead(join.joinId, target, true);
  if (answer === null || answer === 404 || statusOf(answer) !== 'ok') throw answeredRefusal(join.from, answer);
  if (answer['sha'] !== input.sha || answer['path'] !== path) throw refused(join.from);
  const oldRaw = answer['old'];
  const newRaw = answer['new'];
  const oldSide: { bytes: Buffer; size: number; binary: boolean } | null = oldRaw === null ? null : sideOf(oldRaw);
  const newSide: { bytes: Buffer; size: number; binary: boolean } | null = newRaw === null ? null : sideOf(newRaw);
  if ((oldRaw !== null && oldSide === null) || (newRaw !== null && newSide === null)) throw refused(join.from);
  const binary = (oldSide?.binary ?? false) || (newSide?.binary ?? false);
  return {
    oldContents: binary || oldSide === null ? '' : oldSide.bytes.toString('utf8'),
    newContents: binary || newSide === null ? '' : newSide.bytes.toString('utf8'),
    binary,
    oldBytes: oldSide?.size ?? 0,
    newBytes: newSide?.size ?? 0
  };
}

/** `machines:readBranch` for a share: the checked-out branch's name and HEAD alone (D14). */
export async function sharedReadBranch(input: MachineBranchInput): Promise<MachineBranchResult> {
  const started = Date.now();
  const join = joinOfInput(input.machineId);
  const base = {
    machineId: input.machineId,
    machineLabel: join?.from ?? 'that Mac',
    cwd: input.cwd,
    branch: null,
    sha: null,
    shortSha: null,
    upstream: null,
    upstreamGone: false,
    ahead: 0,
    behind: 0,
    trackUnreadable: false,
    identity: 'unknown' as const
  };
  const without = (mode: MachineBranchResult['mode']): MachineBranchResult => ({ ...base, mode, readAt: Date.now(), elapsedMs: Date.now() - started });
  if (join === null || input.cwd !== join.folder) return without(UNREACHABLE);
  const changes = await changesFor(join.joinId, true);
  if (changes === null || (changes.status !== 'ok' && changes.status !== 'notrepo')) return without(UNREACHABLE);
  if (changes.status === 'notrepo') return without('notRepo');
  if (changes.branch === null || changes.head === null) return { ...without('noBranch'), sha: changes.head, shortSha: changes.head?.slice(0, 7) ?? null };
  return { ...without('ok'), branch: changes.branch, sha: changes.head, shortSha: changes.head.slice(0, 7) };
}

// ---------------------------------------------------------------------------
// The probe and the live tick (D19, D24)
// ---------------------------------------------------------------------------

/**
 * D19: ask the owner whether this join carries files: ONE `/v1/tree?path=.&depth=1`.
 * A 200 whose status is not `notrepo` sets `files`; anything else clears it.
 */
async function probe(joinId: string): Promise<void> {
  const answer = await ownerRead(joinId, '/v1/tree?path=.&depth=1', false);
  // A probe the owner never answered (an earlier owner whose door holds no
  // files line, so nothing was opened, or a fault) says nothing about files and
  // moves nothing.
  if (answer === null) return;
  const files = answer !== 404 && statusOf(answer) !== null && statusOf(answer) !== 'notrepo';
  setJoinFiles(joinId, { files });
}

/** D19: a join whose tab is now open and answering, that was not when last seen, is probed once. */
function onJoins(joins: readonly { id: string; open: boolean; answering: boolean; flavor?: string }[]): void {
  if (!started) return;
  const seen = new Set<string>();
  for (const view of joins) {
    const joinId = joinIdOfMachine(view.id);
    if (joinId === null || view.flavor === 'orchestrator') continue;
    seen.add(joinId);
    const now = view.open && view.answering;
    const before = probedOpen.get(joinId) ?? false;
    probedOpen.set(joinId, now);
    if (now && !before) void probe(joinId);
    if (!view.open) {
      lastChanges.delete(joinId);
      askedAt.delete(joinId);
    }
  }
  for (const id of [...probedOpen.keys()]) if (!seen.has(id)) probedOpen.delete(id);
}

/**
 * D24: one tick: each join with files, its tab open, the window focused and
 * asked lately, reads `changes` on its files line. A tick starts nothing for a
 * join whose files read is still out or waiting, so ticks never queue; the
 * next tick asks again.
 */
function onTick(): void {
  if (!started || !focused()) return;
  for (const [joinId, at] of askedAt) {
    if (Date.now() - at > SHARE_LIST_QUIET_MS) continue;
    const join = sessionsJoinForFiles(joinId);
    if (join === null || !join.files || !join.answering) continue;
    if ((lanes.get(joinId)?.waiting ?? 0) > 0) continue;
    void changesFor(joinId, false);
  }
}

/**
 * Start the probe and the live tick, once, from `installMainCapabilities`
 * (`../capabilities.ts`), handed whether the main window is focused.
 */
export function startSharedFiles(deps: { focused(): boolean }): void {
  if (started) return;
  started = true;
  focused = deps.focused;
  joinsOff = onSharedJoinsChanged((joins) => onJoins(joins));
  tick = setInterval(onTick, SHARE_LIST_EVERY_MS);
  tick.unref?.();
}

/** Stop both and forget everything this side held. The quit's, and the tests'. */
export function disposeSharedFiles(): void {
  started = false;
  focused = () => false;
  joinsOff?.();
  joinsOff = null;
  if (tick !== null) clearInterval(tick);
  tick = null;
  lanes.clear();
  askedAt.clear();
  lastChanges.clear();
  probedOpen.clear();
  dropped = 0;
}
