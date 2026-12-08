/**
 * THE WIRE BETWEEN TWO MACS for a shared project's files and git history
 * (Phase 382, build/p382/SPEC.md D11 to D18, §6.1).
 *
 * A Mac that joined a Sessions share whose link was made with the box ticked
 * (Files and history) reads the owner's folder through five signed reads of
 * the owner's door's PEER table (`src/main/pocket/door/table.ts`'s
 * `POCKET_FILES_ROUTE_IDS`): `tree`, `file`, `changes`, `log` and `commit`.
 * These are the answers those reads send, as JSON, and nothing else.
 *
 * ## What the owner sends, and never
 *
 * Only what git shows (his ruling 2 of 2026-12-07): tracked files and untracked
 * files git does not ignore. An ignored file, `.git` itself, the shared folder
 * `.tortie-shared` and anything outside the shared folder are never named in
 * an answer, and a path that is any of them answers `notshown`, which is also
 * what a path that does not exist answers, so no answer tells an ignored file
 * from an absent one. Bytes cross as base64, at most
 * `REMOTE_FILE_MAX_BYTES` (90,000) of one side.
 *
 * ## The joining Mac trusts none of it
 *
 * Every answer is checked in that Mac's main before it is used
 * (`src/main/sharing/files.ts`, D22): a path that is not relative, a name a
 * person could be fooled by, a count past its cap or an unknown status word is
 * dropped and counted, never drawn. The renderer is handed the remote face's
 * own shapes (`./machines/{filesystem,scm}.ts`), never these.
 *
 * Types and one table of the query keys each route takes; nothing here runs.
 */

import type { GitCommitFileState, GitGraphLogEntry } from '../types';

/**
 * Every answer's word (D18). `ok` carries what was asked; every other word
 * carries nothing of the folder's:
 *
 *   - `notshown`: the path is not one git shows (ignored, under `.git`, under
 *     the shared folder, outside the folder, absent, or a commit not in HEAD's
 *     ancestry).
 *   - `notfile`: shown, and not a regular file (a FIFO, a socket, a device).
 *   - `link`: shown, and a symbolic link, whose target is never read.
 *   - `notrepo`: the shared folder is not the top of a git repository.
 *   - `toolarge`: a listing past its byte cap.
 *   - `moved`: the folder was not the same folder after the read.
 *   - `failed`: git or the disk failed, or the read ran out of time.
 */
export type SharedFilesStatus = 'ok' | 'notshown' | 'notfile' | 'link' | 'notrepo' | 'toolarge' | 'moved' | 'failed';

/** Every status word, in one frozen list: the joining Mac checks an answer's word against it (D22). */
export const SHARED_FILES_STATUSES: readonly SharedFilesStatus[] = Object.freeze([
  'ok',
  'notshown',
  'notfile',
  'link',
  'notrepo',
  'toolarge',
  'moved',
  'failed'
]);

/**
 * One side of a file (D10, D12): at most 90,000 bytes as base64. `bytes` is the
 * side's real size; `truncated` when only its first 90,000 bytes were sent;
 * `binary` when those bytes held a NUL, and then `b64` is empty.
 */
export interface SharedFilesSide {
  readonly b64: string;
  readonly bytes: number;
  readonly truncated: boolean;
  readonly binary: boolean;
}

/**
 * One row of a folder's listing (D11). `path` is relative to the shared folder,
 * `/`-joined. `link: 'leaf'` is a symbolic link, never read and never entered;
 * `nested: true` a nested repository or submodule, a folder with nothing under
 * it.
 */
export interface SharedTreeEntry {
  readonly path: string;
  readonly kind: 'dir' | 'file';
  readonly link?: 'leaf';
  readonly nested?: true;
}

/** `GET /v1/tree?path=<p>&depth=<1..3>` (D11). */
export interface SharedTreeAnswer {
  readonly status: SharedFilesStatus;
  readonly path: string;
  readonly depth: number;
  readonly entries: readonly SharedTreeEntry[];
  readonly total: number;
  readonly truncated: boolean;
  /** Names left out because they were not valid UTF-8 or held a control character. */
  readonly hidden: number;
}

/** `GET /v1/file?path=<p>` (D12): the working bytes, and HEAD's side when HEAD holds it. */
export interface SharedFileAnswer {
  readonly status: SharedFilesStatus;
  readonly path: string;
  readonly work: SharedFilesSide | null;
  /** HEAD's side, `'same'` when it equals the working bytes sent, null when HEAD does not hold it. */
  readonly head: SharedFilesSide | 'same' | null;
}

/** One working change (D13): porcelain v2's two letters, the path and, for a rename, its original path. */
export interface SharedChangeEntry {
  readonly path: string;
  readonly orig: string | null;
  readonly index: string;
  readonly work: string;
}

/** `GET /v1/changes` (D13). */
export interface SharedChangesAnswer {
  readonly status: SharedFilesStatus;
  /** 16 lowercase hex: moves exactly when the working changes or HEAD moved. */
  readonly revision: string;
  readonly head: string | null;
  readonly branch: string | null;
  readonly files: readonly SharedChangeEntry[];
  readonly untracked: readonly string[];
  readonly total: number;
  readonly hidden: number;
}

/** `GET /v1/log?skip=<n>&count=<n>` (D14): HEAD's ancestry alone. */
export interface SharedLogAnswer {
  readonly status: SharedFilesStatus;
  readonly head: string | null;
  readonly branch: string | null;
  readonly entries: readonly GitGraphLogEntry[];
  readonly skip: number;
  readonly hasMore: boolean;
}

/** `GET /v1/commit?sha=<sha>` (D15): the files one commit changed, the hidden ones counted. */
export interface SharedCommitAnswer {
  readonly status: SharedFilesStatus;
  readonly sha: string;
  readonly files: readonly { path: string; orig?: string; status: GitCommitFileState }[];
  readonly hidden: number;
}

/** `GET /v1/commit?sha=<sha>&path=<p>[&orig=<p>]` (D15): one file's two sides. */
export interface SharedCommitFileAnswer {
  readonly status: SharedFilesStatus;
  readonly sha: string;
  readonly path: string;
  readonly old: SharedFilesSide | null;
  readonly new: SharedFilesSide | null;
}

/**
 * D16: the query keys each route takes, sorted, and no other. A key twice, an
 * unknown key, or a value outside its bound answers 404 with nothing read.
 */
export const SHARED_FILES_QUERY_KEYS: Readonly<Record<'tree' | 'file' | 'changes' | 'log' | 'commit', readonly string[]>> =
  Object.freeze({
    tree: Object.freeze(['depth', 'path']),
    file: Object.freeze(['path']),
    changes: Object.freeze([]),
    log: Object.freeze(['count', 'skip']),
    commit: Object.freeze(['orig', 'path', 'sha'])
  });
