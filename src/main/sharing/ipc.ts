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
import { isSharedSessionId } from '@shared/shared-projects';
import type { PocketSharingPort } from '../pocket/ipc';
import { broadcastEvent } from '../typed-events';
import { handle } from '../typed-ipc';
import { pasteJoinLink, takeJoinArrival } from './arrival';
import {
  SHARE_SESSION_GONE,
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
const NO_DOOR = 'Turn on the door in Phone first.';

export interface SharingIpcDeps {
  /** The door's host, as `PocketSharingPort`, or null before it is built. */
  owner(): PocketSharingPort | null;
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

export function registerSharingIpc(ipcMain: IpcMain, deps: SharingIpcDeps): void {
  const owner = deps.owner;

  // ---- On the Mac that owns the sessions: handed to the door's host ----
  handle(ipcMain, 'sharing:status', () => owner()?.sharingStatus() ?? NO_DOOR_STATUS);
  handle(ipcMain, 'sharing:proposeShare', (_e, folder): SharedShareDraft => {
    const port = owner();
    if (port === null || !isText(folder, 4_096)) {
      return { draft: '', line: '', details: [], hash: '', name: '', folder: typeof folder === 'string' ? folder : '', refusal: NO_DOOR };
    }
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
}

/**
 * Broadcast what moved, to every window: the owner's status when his door's
 * sharing changed, a Mac that joined (the notice, once per device, D14), a
 * write a joined Mac landed (the header's mark, D40), and this Mac's own joins.
 * Answers the unsubscribe the disposer calls.
 */
export function broadcastSharing(deps: SharingIpcDeps): () => void {
  const port = deps.owner();
  const offs: Array<() => void> = [];
  if (port !== null) {
    offs.push(port.onSharingChanged(() => broadcastEvent(EVT_SHARING_CHANGED, port.sharingStatus())));
    offs.push(port.onJoined((joined) => broadcastEvent(EVT_SHARING_JOINED, joined)));
    offs.push(port.onWrote((wrote) => broadcastEvent(EVT_SHARING_WROTE, wrote)));
  }
  offs.push(onSharedJoinsChanged((joins) => broadcastEvent(EVT_SHARING_JOINS, joins)));
  return () => {
    for (const off of offs.splice(0)) off();
  };
}
