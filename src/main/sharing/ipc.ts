/**
 * The ONE `sharing:*` registrar (Phase 378, build/p378/SPEC.md §6.1, §6.3).
 *
 * Two halves, one per Mac, and neither is the door:
 *
 *   - ON THE MAC THAT OWNS THE SESSIONS, `status` to `removeMac` are his
 *     presses in Share Project…, Settings, Shared Projects and the Shared with
 *     section. Each is HANDED to the door's host through `PocketSharingPort`
 *     (`src/main/pocket/ipc.ts`) and to nothing else: this file decides none of
 *     them, writes no record and holds no secret. The one answer that carries a
 *     link is `confirmShare`'s, the moment he pressed Make link (D7); Copy link
 *     later answers only whether main wrote the clipboard (D46).
 *   - ON THE MAC THAT JOINS, `takeArrival` to `choose` read the link slot
 *     (`./arrival.ts`), make the join (`./sessions.ts`) and read and write the
 *     shared sessions through the client (`./client.ts`). `join` is the one
 *     channel that sends anything to the Mac a link names (D21).
 *
 * A shared session id names a session on another Mac (`share:<joinId>:<id>`);
 * the client is asked with the owner's own id, and every answer is handed back
 * under the id the window knows. A write to a session this Mac holds no open
 * join for answers a refusal and sends nothing; no write is retried (D29).
 * Since Phase 378.1 (build/p3781/SPEC.md D5) the session page is handed back
 * as its held name and its reply offer alone (`sharedPageOf`), and every
 * sentence an answer carries was written out by the client (D6).
 *
 * Every argument the window sends is checked for its type and its bound before
 * anything is asked, and a value that is not one is refused as no session or
 * no input, never passed on. Nothing here logs: not a link, not a key, not a
 * name, not a word a person typed.
 *
 * PHASE 379 ADDS THIRTEEN CHANNELS AND THREE EVENTS (build/p379/SPEC.md §7.1),
 * and they keep the same two rules. Each is HANDED to the Orchestrator port
 * (`SharingOrchestratorPort`) and to nothing else: `../capabilities.ts`
 * composes it over `./orchestrator.ts`, `./keys.ts`, `./setup.ts` and
 * `./wayback-door.ts`, so this file names none of them at run time and decides
 * none of what they do. On his Mac: the team a folder's list draws (D16), the
 * builder key NAMES and his press on Send keys (D23, D24, D28), and the write
 * marks a window reads when it loads (D37). On the second Mac: the setup's six
 * rows, Start, Review and its two Accepts (D19 to D21), and You give (D29).
 * A press that records names what the person READ (the rules version, the key
 * names, the give line, and since Phase 379.1 the ready line Start's sheet
 * drew), and that value is handed on as read, never filled in here, so the
 * record is over what the sheet showed (refusal 8). No answer
 * carries a key's value, a link or a sealed blob: a key travels from his login
 * shell to the seal inside `./keys.ts`, and the window only ever sends names.
 * Every join a second-Mac channel names is ONE spelling, its 16 hex, read from
 * itself or from its `share:` project id; anything else is no join.
 * `sharing:proposeShare` gains the sheet's Mode: an Orchestrator draft reads
 * the project's origin first, so the host's `remoteOf` answers what the folder
 * holds now, and a Sessions draft is handed on exactly as it was (row P3).
 *
 * PHASE 382 (build/p382/SPEC.md D3): `sharing:proposeShare` takes a third,
 * optional argument, the share sheet's Files and history box, handed on ONLY
 * when it is exactly `true`; any other value is the draft before this phase.
 *
 * PHASE 383 (build/p383/SPEC.md D9) ADDS TWO CHANNELS, handed to the same
 * port: `sharing:copies` and `sharing:chooseCopy`, the copies of the code this
 * Mac already has and the person's press on them. Each names EXACTLY a link's
 * handle (32 hex) or a join, and the press EXACTLY one of `{ copy: <16 hex> }`,
 * `{ fresh: true }` or `{ pick: true }`: the window never sends a path.
 */

import type { IpcMain } from 'electron';

import type {
  PocketKeyItem,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketScrollbackKeep,
  PocketSessionWriteId,
  PocketWriteAnswer
} from '@shared/ipc/pocket';
import {
  EVT_SHARING_CHANGED,
  EVT_SHARING_JOINED,
  EVT_SHARING_JOINS,
  EVT_SHARING_WROTE,
  type SharedArrival,
  type SharedOwnerStatus,
  type SharedSessionPage,
  type SharedShareDraft,
  type SharedShareResult
} from '@shared/ipc/sharing';
// PHASE 379 (build/p379/SPEC.md §7.1): the Orchestrator channels' events and
// answers, beside Phase 378's.
import {
  EVT_SHARING_REVIEW,
  EVT_SHARING_SETUP,
  EVT_SHARING_STARTED,
  EVT_SHARING_TAKEN_BACK,
  EVT_SHARING_TEAM,
  type SharedCopies,
  type SharedCopyPress,
  type SharedJoin,
  type SharedKeysState,
  type SharedReviewPending,
  type SharedRulesReview,
  type SharedSendKeysResult,
  type SharedSetup,
  type SharedStartResult,
  type SharedStarted,
  type SharedTeam,
  type SharedWroteMark
} from '@shared/ipc/sharing';
import { SHARED_KEYS_MAX, isSharedSessionId } from '@shared/shared-projects';
import type { PocketSharingPort } from '../pocket/ipc';
import { broadcastEvent } from '../typed-events';
import { handle } from '../typed-ipc';
import { pasteJoinLink, takeJoinArrival } from './arrival';
import {
  SHARE_SESSION_GONE,
  joinIdOfMachine,
  joinShared,
  leaveSharedProject,
  onSharedJoinsChanged,
  openSharedProject,
  sharedJoins,
  sharedPageOf,
  sharedTargetOf,
  stopJoinShared
} from './sessions';

/** The most keys one write may carry, and the text bytes in all (the phone's own bounds, D38). */
export const SHARE_KEYS_MAX_ITEMS = 64;
export const SHARE_KEYS_MAX_TEXT_BYTES = 1_024;
/** The most a paste, a message or a pasted link may hold before main refuses to look at it. */
export const SHARE_TEXT_MAX_CHARS = 131_072;

/** What the owner's half reads when the door's host is not there to hand it. */
const NO_DOOR_STATUS: SharedOwnerStatus = Object.freeze({ doorOn: false, reachable: null, macs: [], invites: [] }) as SharedOwnerStatus;
/** The door's host is not there to answer (Phase 378.2: the same words as the invites' SHARE_NEEDS_DOOR, naming no page). */
const NO_DOOR = 'Turn on the connection first.';

/**
 * PHASE 379: WHAT THE THIRTEEN ORCHESTRATOR CHANNELS ARE HANDED (build/p379/
 * SPEC.md §7.1, §7.7, §7.8). `../capabilities.ts` composes it, member for
 * member, over `./orchestrator.ts`, `./keys.ts`, `./setup.ts` and
 * `./wayback-door.ts`; every value it is handed has been bounded here first.
 * No member answers a key's value, a link or a sealed blob.
 */
export interface SharingOrchestratorPort {
  /** His Mac, before an Orchestrator draft: the project's origin read again, so the host's `remoteOf` answers it (D13). */
  warmRemote(folder: string): Promise<unknown>;
  /** The team of the Orchestrator folder `folder` names on this Mac, or null (D16). */
  team(folder: string): SharedTeam | null;
  /** His Mac: the builder key names chosen for a folder, and what his login shell offers (D23). */
  keyNames(folder: string): Promise<SharedKeysState>;
  /** His Mac: replace the chosen names, kept whole or not at all (D23). */
  setKeyNames(folder: string, names: readonly string[]): Promise<SharedKeysState>;
  /** His press on Send keys for one joined Mac (D24, D28). `''` is no Mac, which the keys module refuses. */
  sendKeys(device: string): Promise<SharedSendKeysResult>;
  /** The second Mac: one join's six rows, or null (D19). */
  setup(joinId: string): SharedSetup | null;
  /** The second person's press on Start, over what the sheet read, the ready line it drew among it (D20; Phase 379.1, D6). */
  start(input: { joinId: string; versionRead: string; namesRead: string[]; lineRead: string | null }): Promise<SharedStartResult>;
  /** What Review shows, or null when nothing waits (D20, D21). */
  review(joinId: string): SharedRulesReview | null;
  /** Accept a changed rule over the version read (D21). */
  acceptRules(joinId: string, versionRead: string): boolean;
  /** Accept a release's names over the names read (D21). */
  acceptKeys(joinId: string, namesRead: readonly string[]): boolean;
  /** D29's line for one join, or null. */
  proposeGive(joinId: string): { line: string } | null;
  /** The second person's Allow on that line, compared whole (D29). */
  confirmGive(input: { joinId: string; lineRead: string }): boolean;
  /** Back to Read, with no press beyond this one (D29). */
  lowerGive(joinId: string): boolean;
  /** The second Mac: the marks his writes left on this Mac's own sessions (D30, D37). Memory only. */
  writeMarks(): SharedWroteMark[];
  onTeam(cb: (team: SharedTeam) => void): () => void;
  onSetup(cb: (setup: SharedSetup) => void): () => void;
  onReview(cb: (pending: SharedReviewPending) => void): () => void;
  /** The second Mac: a write of his landed on one of this Mac's sessions (D30). */
  onWrote(cb: (mark: SharedWroteMark) => void): () => void;
  /**
   * THE FIX ROUND (lens C): Start made a join's session, in whichever window
   * it was pressed, so the main window opens it. Since Phase 379.2
   * (build/p3792/SPEC.md D1) Open on a started join tells it too, the clone's
   * folder appended. Optional: a port with none sends no such event, as before.
   */
  onStarted?(cb: (started: SharedStarted) => void): () => void;
  /**
   * PHASE 383 (build/p383/SPEC.md D9): the copies of the code this Mac already
   * has, read once at a press, before Join by the link's handle, after Join by
   * the join. Optional: a port with none answers null, as before.
   */
  copies?(input: { handle: string } | { joinId: string }): Promise<SharedCopies | null>;
  /** PHASE 383 (D9 to D11): the person's press on that menu, its one of three shapes already bounded here. */
  chooseCopy?(input: ({ handle: string } | { joinId: string }) & { choice: SharedCopyPress }): Promise<SharedCopies | null>;
}

export interface SharingIpcDeps {
  /** The door's host, as `PocketSharingPort`, or null before it is built. */
  owner(): PocketSharingPort | null;
  /**
   * PHASE 379: the Orchestrator port. Absent (a test, or a build that composed
   * none), every Phase 379 channel answers its nothing and no event is sent.
   */
  orchestrator?: SharingOrchestratorPort;
}

const isText = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max;
const isLines = (value: unknown): value is string[] => Array.isArray(value) && value.length <= 256 && value.every((l) => isText(l, 4_096));
const isId = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 256;

/** A keys write's items as the phone sends them: `{ t }` or `{ k }`, within the phone's bounds; else null. */
export function keyItemsOf(raw: unknown): PocketKeyItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > SHARE_KEYS_MAX_ITEMS) return null;
  const out: PocketKeyItem[] = [];
  let bytes = 0;
  for (const item of raw) {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) return null;
    const keys = Object.keys(item);
    if (keys.length !== 1) return null;
    const t = (item as { t?: unknown }).t;
    const k = (item as { k?: unknown }).k;
    if (keys[0] === 't' && typeof t === 'string' && t.length > 0) {
      bytes += Buffer.byteLength(t, 'utf8');
      out.push({ t });
    } else if (keys[0] === 'k' && typeof k === 'string' && k.length > 0 && k.length <= 16) {
      out.push({ k } as PocketKeyItem);
    } else {
      return null;
    }
  }
  return bytes <= SHARE_KEYS_MAX_TEXT_BYTES ? out : null;
}

/** The refusal a write to a session this Mac cannot reach answers, with nothing sent. */
function gone(verb: PocketSessionWriteId | 'paste'): PocketWriteAnswer {
  return { verb: verb as PocketSessionWriteId, write: '', outcome: 'refused', reason: 'gone', sentence: SHARE_SESSION_GONE };
}

/** The same answer under the id the window knows. */
function asShared<T extends { sessionId: string }>(answer: T | null, sessionId: string): T | null {
  return answer === null ? null : { ...answer, sessionId };
}

// ---------------------------------------------------------------------------
// PHASE 379: the bounds the Orchestrator channels hold the window's values to
// ---------------------------------------------------------------------------

/** The longest folder a channel takes, as `sharing:proposeShare` already bounds one. */
export const SHARE_FOLDER_MAX_CHARS = 4_096;
/** The longest builder key name: D23's shape is at most 64 characters. */
export const SHARE_KEY_NAME_MAX_CHARS = 64;
/** The longest rules version a press may name: a version is 64 hex (D6), and nothing longer is one. */
export const SHARE_VERSION_MAX_CHARS = 64;
/** The longest give line a press may name (D29's line, which main drew). */
export const SHARE_GIVE_LINE_MAX_CHARS = 4_096;
/** The longest ready line a Start press may name (Phase 379.1, D6: the line main drew on the ready sheet, or null). */
export const SHARE_START_LINE_MAX_CHARS = 256;

const JOIN_HEX = /^[0-9a-f]{16}$/;

/** A folder: a string of 1 to {@link SHARE_FOLDER_MAX_CHARS} characters. */
const isFolder = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= SHARE_FOLDER_MAX_CHARS;

/** A join's one spelling, its 16 hex, read from itself or from its `share:` project id; null for anything else. */
function joinIdIn(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  return JOIN_HEX.test(raw) ? raw : joinIdOfMachine(raw);
}

/**
 * Builder key names as the window sends them: at most `SHARED_KEYS_MAX`, each
 * a string of 1 to {@link SHARE_KEY_NAME_MAX_CHARS} characters. A copy, or null
 * for anything else. The rules a name must pass are the keys module's (D23);
 * this is only how much the window may hand it.
 */
function keyNamesIn(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > SHARED_KEYS_MAX) return null;
  const out: string[] = [];
  for (const name of raw as unknown[]) {
    if (typeof name !== 'string' || name.length === 0 || name.length > SHARE_KEY_NAME_MAX_CHARS) return null;
    out.push(name);
  }
  return out;
}

/** The builder keys of a folder there is none to ask about: nothing chosen, nothing offered, sent to no Mac. */
const noKeys = (): SharedKeysState => ({ chosen: [], offered: 0, sentTo: 0 });

/** Start, refused before anything: what the setup itself answers for a join it does not know. */
const notStarted = (): SharedStartResult => ({ ok: false, sessionId: null, sentence: null });

/**
 * The write marks a window that loads draws (D37): the ones his Mac's door
 * holds and the ones the way back left on this Mac's own sessions, one per
 * session, the later kept when both name one.
 */
function marksOf(...lists: ReadonlyArray<readonly SharedWroteMark[]>): SharedWroteMark[] {
  const bySession = new Map<string, SharedWroteMark>();
  for (const list of lists) {
    for (const mark of list) {
      const known = bySession.get(mark.sessionId);
      if (known === undefined || mark.at > known.at) bySession.set(mark.sessionId, mark);
    }
  }
  return [...bySession.values()];
}

/** Before an Orchestrator draft, the project's origin read again; a read that fails leaves the host to refuse the share. */
async function warmedRemote(port: SharingOrchestratorPort | undefined, folder: string): Promise<void> {
  if (port === undefined) return;
  try {
    await port.warmRemote(folder);
  } catch {
    // The host's `remoteOf` then answers what it last read, or nothing, and a share with no https remote is refused.
  }
}

export function registerSharingIpc(ipcMain: IpcMain, deps: SharingIpcDeps): void {
  const owner = deps.owner;

  // ---- On the Mac that owns the sessions: handed to the door's host ----
  handle(ipcMain, 'sharing:status', () => owner()?.sharingStatus() ?? NO_DOOR_STATUS);
  handle(ipcMain, 'sharing:proposeShare', async (_e, folder, flavor, files): Promise<SharedShareDraft> => {
    const port = owner();
    if (port === null || !isText(folder, 4_096)) {
      return { draft: '', line: '', details: [], hash: '', name: '', folder: typeof folder === 'string' ? folder : '', refusal: NO_DOOR };
    }
    // PHASE 379 (D13): an Orchestrator draft only when the sheet said exactly
    // that, after the project's origin is read again; anything else is a
    // Sessions draft, handed on with no flavor, as it always was (row P3).
    if (flavor === 'orchestrator') {
      await warmedRemote(deps.orchestrator, folder);
      return port.proposeShare(folder, 'orchestrator');
    }
    // PHASE 382 (build/p382/SPEC.md D3): the files and history routes ONLY when
    // the sheet sent exactly `true`; anything else is the Sessions draft it was.
    if (files === true) return port.proposeShare(folder, undefined, true);
    return port.proposeShare(folder);
  });
  handle(ipcMain, 'sharing:confirmShare', (_e, input): SharedShareResult => {
    const port = owner();
    if (port === null || input === null || typeof input !== 'object' || !isText(input.draft, 256) || !isLines(input.linesRead) || !isText(input.hashRead, 256)) {
      return { ok: false, link: null, invite: null, refusal: NO_DOOR };
    }
    return port.confirmShare({ draft: input.draft, linesRead: input.linesRead, hashRead: input.hashRead });
  });
  handle(ipcMain, 'sharing:cancelInvite', (_e, invite) => {
    const port = owner();
    return port === null || !isId(invite) ? (port?.sharingStatus() ?? NO_DOOR_STATUS) : port.cancelInvite(invite);
  });
  handle(ipcMain, 'sharing:copyInviteLink', (_e, invite) => {
    const port = owner();
    return port !== null && isId(invite) && port.copyInviteLink(invite);
  });
  handle(ipcMain, 'sharing:setLevel', (_e, input) => {
    const port = owner();
    if (port === null) return NO_DOOR_STATUS;
    if (input === null || typeof input !== 'object' || !isId(input.device) || input.level !== 'read') return port.sharingStatus();
    return port.setDeviceLevel(input.device, 'read');
  });
  handle(ipcMain, 'sharing:proposeRaise', (_e, device) => {
    const port = owner();
    return port === null || !isId(device) ? null : port.proposeRaise(device);
  });
  handle(ipcMain, 'sharing:confirmRaise', (_e, input) => {
    const port = owner();
    if (port === null) return NO_DOOR_STATUS;
    if (input === null || typeof input !== 'object' || !isId(input.device) || !isLines(input.linesRead) || !isText(input.hashRead, 256)) {
      return port.sharingStatus();
    }
    return port.confirmRaise({ device: input.device, linesRead: input.linesRead, hashRead: input.hashRead });
  });
  handle(ipcMain, 'sharing:removeMac', async (_e, device) => {
    const port = owner();
    if (port === null) return NO_DOOR_STATUS;
    if (isId(device)) await port.removePhone(device);
    return port.sharingStatus();
  });

  // ---- On the Mac that joins: the link, the join, the shared sessions ----
  handle(ipcMain, 'sharing:takeArrival', (): SharedArrival | null => takeJoinArrival());
  handle(ipcMain, 'sharing:readLink', (_e, text): SharedArrival => pasteJoinLink(isText(text, SHARE_TEXT_MAX_CHARS) ? text : ''));
  handle(ipcMain, 'sharing:join', (_e, joinHandle) => joinShared(isId(joinHandle) ? joinHandle : ''));
  handle(ipcMain, 'sharing:stopJoin', (_e, joinHandle) => {
    if (isId(joinHandle)) stopJoinShared(joinHandle);
  });
  handle(ipcMain, 'sharing:joins', () => sharedJoins());
  handle(ipcMain, 'sharing:openJoin', (_e, id) => {
    if (isId(id)) openSharedProject(id);
  });
  handle(ipcMain, 'sharing:leave', (_e, id) => (isId(id) ? leaveSharedProject(id) : sharedJoins()));
  // The page as the window is handed it: its held name and its reply offer,
  // nothing else of the door's (Phase 378.1, D5; `sharedPageOf`).
  handle(ipcMain, 'sharing:session', async (_e, sessionId): Promise<SharedSessionPage | null> => {
    const target = isId(sessionId) && isSharedSessionId(sessionId) ? sharedTargetOf(sessionId) : null;
    if (target === null) return null;
    const answer = await target.client.session(target.ownerId);
    return answer === null ? null : sharedPageOf(sessionId, answer);
  });
  handle(ipcMain, 'sharing:screen', async (_e, input): Promise<PocketScreenAnswer | null> => {
    const sessionId = input?.sessionId;
    const since = input?.since ?? null;
    if (!isId(sessionId) || !isSharedSessionId(sessionId) || (since !== null && !isText(since, 64))) return null;
    const target = sharedTargetOf(sessionId);
    if (target === null) return null;
    return asShared(await target.client.screen(target.ownerId, since), sessionId);
  });
  handle(ipcMain, 'sharing:scrollback', async (_e, input): Promise<PocketScrollbackAnswer | null> => {
    const sessionId = input?.sessionId;
    if (!isId(sessionId) || !isSharedSessionId(sessionId)) return null;
    const whole = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0 && n <= 100_000;
    const keep: unknown = input.keep;
    if (!whole(input.from) || !whole(input.count) || !whole(input.depth) || !whole(input.wrap) || (keep !== 'top' && keep !== 'bottom')) return null;
    const target = sharedTargetOf(sessionId);
    if (target === null) return null;
    const ask = { from: input.from, count: input.count, depth: input.depth, wrap: input.wrap, keep: keep as PocketScrollbackKeep };
    return asShared(await target.client.scrollback(target.ownerId, ask), sessionId);
  });
  handle(ipcMain, 'sharing:keys', async (_e, input): Promise<PocketWriteAnswer> => {
    const sessionId = input?.sessionId;
    const keys = keyItemsOf(input?.keys);
    const dialog = input?.dialog ?? null;
    if (!isId(sessionId) || keys === null || !isText(input.turn, 64) || (dialog !== null && !isText(dialog, 64))) return gone('keys');
    const target = sharedTargetOf(sessionId);
    if (target === null) return gone('keys');
    return target.client.keys(target.ownerId, { keys, turn: input.turn, dialog });
  });
  handle(ipcMain, 'sharing:paste', async (_e, input): Promise<PocketWriteAnswer> => {
    const sessionId = input?.sessionId;
    const dialog = input?.dialog ?? null;
    if (!isId(sessionId) || !isText(input.text, SHARE_TEXT_MAX_CHARS) || !isText(input.turn, 64) || (dialog !== null && !isText(dialog, 64))) {
      return gone('paste');
    }
    const target = sharedTargetOf(sessionId);
    if (target === null) return gone('paste');
    return target.client.paste(target.ownerId, { text: input.text, turn: input.turn, dialog });
  });
  handle(ipcMain, 'sharing:say', async (_e, input): Promise<PocketWriteAnswer> => {
    const sessionId = input?.sessionId;
    if (!isId(sessionId) || !isText(input.text, SHARE_TEXT_MAX_CHARS)) return gone('say');
    const target = sharedTargetOf(sessionId);
    if (target === null) return gone('say');
    return target.client.say(target.ownerId, input.text);
  });
  handle(ipcMain, 'sharing:choose', async (_e, input): Promise<PocketWriteAnswer> => {
    const sessionId = input?.sessionId;
    if (!isId(sessionId) || !isText(input.question, 64) || !isText(input.mark, 64) || !isText(input.marker, 16)) return gone('choose');
    const target = sharedTargetOf(sessionId);
    if (target === null) return gone('choose');
    return target.client.choose(target.ownerId, { question: input.question, mark: input.mark, marker: input.marker });
  });

  // ---- Phase 379, Orchestrator: each handed to the Orchestrator port, and only bounded ----
  const orchestrator = deps.orchestrator;

  // His Mac: the team a folder's list draws, the builder key names, Send keys, the marks.
  handle(ipcMain, 'sharing:team', (_e, folder): SharedTeam | null =>
    orchestrator !== undefined && isFolder(folder) ? orchestrator.team(folder) : null
  );
  handle(ipcMain, 'sharing:keyNames', async (_e, folder): Promise<SharedKeysState> =>
    orchestrator !== undefined && isFolder(folder) ? orchestrator.keyNames(folder) : noKeys()
  );
  handle(ipcMain, 'sharing:setKeyNames', async (_e, input): Promise<SharedKeysState> => {
    const fields = objectIn(input);
    const folder = fields?.['folder'];
    if (orchestrator === undefined || !isFolder(folder)) return noKeys();
    const names = keyNamesIn(fields?.['names']);
    // Names the window may not hand change nothing: the state as it stands.
    return names === null ? orchestrator.keyNames(folder) : orchestrator.setKeyNames(folder, names);
  });
  handle(ipcMain, 'sharing:sendKeys', async (_e, device): Promise<SharedSendKeysResult> => {
    if (orchestrator === undefined) return { sent: 0, failed: 0, sentence: NO_DOOR };
    // A value that is no Mac's id goes on as no Mac, which the keys module refuses before it reads anything.
    return orchestrator.sendKeys(isId(device) ? device : '');
  });
  handle(ipcMain, 'sharing:writeMarks', (): SharedWroteMark[] => marksOf(owner()?.writeMarks() ?? [], orchestrator?.writeMarks() ?? []));

  // The second Mac: the setup, Start, Review and its two Accepts, You give.
  handle(ipcMain, 'sharing:setup', (_e, joinId): SharedSetup | null => {
    const id = joinIdIn(joinId);
    return orchestrator !== undefined && id !== null ? orchestrator.setup(id) : null;
  });
  handle(ipcMain, 'sharing:start', async (_e, input): Promise<SharedStartResult> => {
    const fields = objectIn(input);
    const id = joinIdIn(fields?.['joinId']);
    const versionRead = fields?.['versionRead'];
    const namesRead = keyNamesIn(fields?.['namesRead']);
    // Phase 379.1 (D6): the ready line the sheet drew, or null when it drew none. Missing, it is no press.
    const lineRead = fields?.['lineRead'];
    if (orchestrator === undefined || id === null || !isText(versionRead, SHARE_VERSION_MAX_CHARS) || namesRead === null) return notStarted();
    if (lineRead !== null && !isText(lineRead, SHARE_START_LINE_MAX_CHARS)) return notStarted();
    return orchestrator.start({ joinId: id, versionRead, namesRead, lineRead });
  });
  handle(ipcMain, 'sharing:review', (_e, joinId): SharedRulesReview | null => {
    const id = joinIdIn(joinId);
    return orchestrator !== undefined && id !== null ? orchestrator.review(id) : null;
  });
  handle(ipcMain, 'sharing:acceptRules', (_e, input): SharedSetup | null => {
    const fields = objectIn(input);
    const id = joinIdIn(fields?.['joinId']);
    if (orchestrator === undefined || id === null) return null;
    const versionRead = fields?.['versionRead'];
    // A version the window may not hand accepts nothing: the setup as it stands.
    if (isText(versionRead, SHARE_VERSION_MAX_CHARS)) orchestrator.acceptRules(id, versionRead);
    return orchestrator.setup(id);
  });
  handle(ipcMain, 'sharing:acceptKeys', (_e, input): SharedSetup | null => {
    const fields = objectIn(input);
    const id = joinIdIn(fields?.['joinId']);
    if (orchestrator === undefined || id === null) return null;
    const namesRead = keyNamesIn(fields?.['namesRead']);
    if (namesRead !== null) orchestrator.acceptKeys(id, namesRead);
    return orchestrator.setup(id);
  });
  handle(ipcMain, 'sharing:proposeGive', (_e, joinId): { line: string } | null => {
    const id = joinIdIn(joinId);
    return orchestrator !== undefined && id !== null ? orchestrator.proposeGive(id) : null;
  });
  handle(ipcMain, 'sharing:confirmGive', (_e, input): SharedJoin[] => {
    const fields = objectIn(input);
    const id = joinIdIn(fields?.['joinId']);
    const lineRead = fields?.['lineRead'];
    if (orchestrator !== undefined && id !== null && isText(lineRead, SHARE_GIVE_LINE_MAX_CHARS)) {
      orchestrator.confirmGive({ joinId: id, lineRead });
    }
    return sharedJoins();
  });
  handle(ipcMain, 'sharing:lowerGive', (_e, joinId): SharedJoin[] => {
    const id = joinIdIn(joinId);
    if (orchestrator !== undefined && id !== null) orchestrator.lowerGive(id);
    return sharedJoins();
  });

  // PHASE 383 (build/p383/SPEC.md D9): the copies the press reads, and the press. Each bounded here and handed on;
  // the window names a link or a join and an opaque id, never a path.
  handle(ipcMain, 'sharing:copies', async (_e, input): Promise<SharedCopies | null> => {
    const target = copiesTargetIn(input, null);
    if (orchestrator?.copies === undefined || target === null) return null;
    return orchestrator.copies(target);
  });
  handle(ipcMain, 'sharing:chooseCopy', async (_e, input): Promise<SharedCopies | null> => {
    const target = copiesTargetIn(input, 'choice');
    const choice = copyPressIn(objectIn(input)?.['choice']);
    if (orchestrator?.chooseCopy === undefined || target === null || choice === null) return null;
    return orchestrator.chooseCopy({ ...target, choice });
  });
}

/** PHASE 383 (D9): a link's handle, as the slot mints it: 32 lowercase hex. */
const HANDLE_HEX = /^[0-9a-f]{32}$/;
/** PHASE 383 (D9): a copy's id, as main mints it for one reading: 16 lowercase hex. */
const COPY_ID_HEX = /^[0-9a-f]{16}$/;

/**
 * PHASE 383 (D9): whom a copies channel names: EXACTLY a link's `handle` (32
 * hex) or a `joinId` (its 16 hex or its `share:` id), never both; null for
 * anything else. `extra` names the one other key the object may carry.
 */
function copiesTargetIn(raw: unknown, extra: string | null): { handle: string } | { joinId: string } | null {
  const fields = objectIn(raw);
  if (fields === null) return null;
  const keys = Object.keys(fields).filter((k) => k !== extra);
  if (keys.length !== 1) return null;
  if (keys[0] === 'handle') return typeof fields['handle'] === 'string' && HANDLE_HEX.test(fields['handle']) ? { handle: fields['handle'] } : null;
  if (keys[0] === 'joinId') {
    const id = joinIdIn(fields['joinId']);
    return id === null ? null : { joinId: id };
  }
  return null;
}

/** PHASE 383 (D9): a press, EXACTLY one of `{ copy: <16 hex> }`, `{ fresh: true }` or `{ pick: true }`; null for anything else. */
function copyPressIn(raw: unknown): SharedCopyPress | null {
  const fields = objectIn(raw);
  if (fields === null) return null;
  const keys = Object.keys(fields);
  if (keys.length !== 1) return null;
  if (keys[0] === 'copy') return typeof fields['copy'] === 'string' && COPY_ID_HEX.test(fields['copy']) ? { copy: fields['copy'] } : null;
  if (keys[0] === 'fresh') return fields['fresh'] === true ? { fresh: true } : null;
  if (keys[0] === 'pick') return fields['pick'] === true ? { pick: true } : null;
  return null;
}

/** An object the window sent, its fields readable one by one; null for anything else. */
function objectIn(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

/**
 * Broadcast what moved, to every window: the owner's status when his door's
 * sharing changed, a Mac that joined (the notice, once per device, D14), a
 * write a joined Mac landed (the header's mark, D40), and this Mac's own joins.
 * Since Phase 379, from the Orchestrator port: a folder's team (D16), a join's
 * setup (D19), what waits for Review (D21), and a write of his the way back
 * landed on this Mac's own session, as the same header's mark (D30).
 * Answers the unsubscribe the disposer calls.
 */
export function broadcastSharing(deps: SharingIpcDeps): () => void {
  const port = deps.owner();
  const offs: Array<() => void> = [];
  if (port !== null) {
    offs.push(port.onSharingChanged(() => broadcastEvent(EVT_SHARING_CHANGED, port.sharingStatus())));
    offs.push(port.onJoined((joined) => broadcastEvent(EVT_SHARING_JOINED, joined)));
    offs.push(port.onWrote((wrote) => broadcastEvent(EVT_SHARING_WROTE, wrote)));
    // THE FIX ROUND (lens C): a link main took back because its folder could not be made.
    if (port.onTakenBack !== undefined) offs.push(port.onTakenBack((takenBack) => broadcastEvent(EVT_SHARING_TAKEN_BACK, takenBack)));
  }
  offs.push(onSharedJoinsChanged((joins) => broadcastEvent(EVT_SHARING_JOINS, joins)));
  const orchestrator = deps.orchestrator;
  if (orchestrator !== undefined) {
    offs.push(orchestrator.onTeam((team) => broadcastEvent(EVT_SHARING_TEAM, team)));
    offs.push(orchestrator.onSetup((setup) => broadcastEvent(EVT_SHARING_SETUP, setup)));
    offs.push(orchestrator.onReview((pending) => broadcastEvent(EVT_SHARING_REVIEW, pending)));
    offs.push(orchestrator.onWrote((wrote) => broadcastEvent(EVT_SHARING_WROTE, wrote)));
    // THE FIX ROUND (lens C): Start made a session; the main window opens it.
    if (orchestrator.onStarted !== undefined) offs.push(orchestrator.onStarted((started) => broadcastEvent(EVT_SHARING_STARTED, started)));
  }
  return () => {
    for (const off of offs.splice(0)) off();
  };
}
