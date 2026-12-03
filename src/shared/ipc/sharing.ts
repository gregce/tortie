/**
 * The Shared Projects contract (Phase 378, build/p378/SPEC.md §6.1).
 *
 * TWO MACS USE THIS FILE, AND NEITHER IS THE DOOR. On the Mac that OWNS a
 * project's sessions, Share Project… asks main for one hashed line, his press
 * records it and answers a `tortie://join` link good for 24 hours, and Settings,
 * Shared Projects lists the Mac that joined and lets him raise it to Read and
 * write, lower it, or Remove it. Those owner channels (`status` to `removeMac`)
 * are handed to the door's host, `src/main/pocket/ipc.ts`, through
 * `PocketSharingPort` and to nothing else. On the Mac that JOINS, a link arrives
 * (by `open-url`, or pasted), fills a sheet that sends nothing before Join, and
 * the client in `src/main/sharing/client.ts` pairs with the owner's door and
 * reads and writes his Claude Code sessions of that one folder through the
 * door's own routes, at the level his Mac allows. Those channels (`takeArrival`
 * to `choose`) are `src/main/sharing/`'s.
 *
 * WHAT NEVER CROSSES THIS BRIDGE. The invite's secret reaches the renderer in
 * exactly ONE answer, `sharing:confirmShare`'s link, the moment he pressed Make
 * link (D7); Copy link later is main's own write to the clipboard and answers a
 * boolean (D46). A link's keys and secret (`fp`, `dk`, `dx`, `ps`) stay in main:
 * an arrival hands the renderer the fields it draws and an opaque handle (D20).
 * The client's private keys and certificate stay in its sealed store (D30).
 *
 * The door's own answers (`PocketScreenAnswer`, `PocketScrollbackAnswer`,
 * `PocketWriteAnswer`) are carried through in the shapes the owner's door
 * composed (`src/shared/ipc/pocket.ts`), held first in main, because the door
 * is whoever wrote the link (Phase 378.1, build/p3781/SPEC.md D1 to D6): every
 * name a door sends (the project's, a session's) reaches the window held by the
 * one name rule, the sentence each answer carries is written out by
 * `visibleName` and cut to 1,000 units, and a session's page is
 * {@link SharedSessionPage}, its held name and its reply offer alone. A read or
 * write that could not reach the owner answers `null` (a read) or a refusal (a
 * write), and the client never retries a write (D29).
 */

import type { SharedLevel } from '../shared-projects';
import type {
  PocketKeyItem,
  PocketReplyOffer,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketScrollbackKeep,
  PocketWriteAnswer
} from './pocket';

export type { SharedLevel } from '../shared-projects';

/** A Mac that joined one of his folders by a link (D11, D45). */
export interface SharedJoinedMac {
  /** Phase 377's device id: the joined Mac's signing key, hashed. */
  device: string;
  /** The joined Mac's own label, held to the session name rule (D14). */
  label: string;
  /** The folder it may read, exactly as his sessions record it. */
  folder: string;
  /** The project's display name at the moment he shared it. */
  name: string;
  level: SharedLevel;
  /** Epoch ms of the join, kept on disk (D11). */
  joinedAt: number;
}

/** An invite he made and nobody has used yet. Never its secret (D7). */
export interface SharedOpenInvite {
  id: string;
  folder: string;
  name: string;
  /** The epoch minute the link stops working (ms). */
  end: number;
}

/** What Settings, Shared Projects and the Shared with section draw on his Mac. */
export interface SharedOwnerStatus {
  /** Whether the phone door is confirmed and published: Share needs it (Q6). */
  doorOn: boolean;
  /** The public name the door answers on, or null when it is off. */
  reachable: string | null;
  macs: SharedJoinedMac[];
  invites: SharedOpenInvite[];
}

/**
 * The share sheet before his press (D3, D5): the one hashed line, the door's
 * other lines for Details, the hash the press must name, and a draft handle.
 * `refusal` is one sentence and nothing else is meaningful when it is set (D6).
 */
export interface SharedShareDraft {
  draft: string;
  line: string;
  details: string[];
  hash: string;
  name: string;
  folder: string;
  refusal: string | null;
}

/** His press on Make link (D5). `link` is the ONE answer that carries a secret (D7). */
export interface SharedShareResult {
  ok: boolean;
  link: string | null;
  invite: string | null;
  refusal: string | null;
}

/**
 * A link that arrived on the joining Mac, as the join sheet draws it (D20, D28):
 * the project's name as the link says it, the Mac's own name for itself, the
 * minute it ends, and an opaque handle. `refusal` is one of D28's sentences when
 * the link will not be sent, and then `handle` names nothing Join can use.
 */
export interface SharedArrival {
  handle: string;
  project: string;
  from: string;
  ends: number;
  refusal: string | null;
}

/** A project this Mac joined (D30). */
export interface SharedJoin {
  /** `share:<joinId>`, the project's machine id in main's list. */
  id: string;
  name: string;
  /** The owner's folder, which names nothing on this Mac. */
  folder: string;
  /** The owner's Mac as the link named it. */
  from: string;
  /** Whether its tab is open (D30: closing the tab keeps the join). */
  open: boolean;
  /** False while the owner's door does not answer, or refuses this Mac. */
  answering: boolean;
  /** The level the owner's last sessions answer said, null before one (D31). */
  level: SharedLevel | null;
}

/**
 * A shared session's reply offer as the window is handed it (Phase 378.1, D5):
 * the door's question id, mark and pressable markers, which a press echoes
 * byte for byte, and whether a message may go. Never the door's command: no
 * surface draws it, so main sets it null.
 */
export type SharedReplyOffer = Omit<PocketReplyOffer, 'command'> & { command: null };

/**
 * A shared session's page as the window is handed it (Phase 378.1, D5): the
 * window's own id, the page's name held by the one name rule (else the list's
 * held name, else `A session`), the reply offer when the door sent one, and the
 * door's `at` (0 when it is not a finite number). Every other field of the
 * door's page is dropped in main, so a reload or a second window never sees it.
 */
export interface SharedSessionPage {
  session: {
    sessionId: string;
    name: string;
    reply?: SharedReplyOffer;
  };
  at: number;
}

export type SharedJoinStep = 'finding' | 'join' | 'sessions' | 'done' | 'refused' | 'stopped';

/**
 * Where a Join stands (D34). `since` is the epoch ms the current step began, so
 * the joining sheet draws "Finding <From> 0:12" from it. `refusal` is one
 * sentence when `step` is `refused`.
 */
export interface SharedJoinProgress {
  handle: string;
  step: SharedJoinStep;
  since: number;
  refusal: string | null;
}

/**
 * The `sharing:*` invoke channels, as the INTERFACE the facade joins into
 * `GmuxInvokeChannelMap` (the closure tests in src/shared/__tests__/ read every
 * `*ChannelMap` interface's keys). {@link SharedChannels} is the same map under
 * the name build/p378/SPEC.md §6.1 gives it.
 */
export interface SharingInvokeChannelMap {
  // ---- On the Mac that owns the sessions (delegated to `PocketSharingPort`) ----
  /** Everything Settings, Shared Projects and the Shared with section draw. Reads only. */
  'sharing:status': { req: []; res: SharedOwnerStatus };
  /** The share sheet's line for a folder. Mints a secret into memory only; nothing is written (D5). */
  'sharing:proposeShare': { req: [folder: string]; res: SharedShareDraft };
  /** His press on Make link: the record, then the store; answers the link once (D5, D7). */
  'sharing:confirmShare': {
    req: [input: { draft: string; linesRead: string[]; hashRead: string }];
    res: SharedShareResult;
  };
  /** Cancel an open invite: a subtraction back to the record before it (D8). */
  'sharing:cancelInvite': { req: [invite: string]; res: SharedOwnerStatus };
  /** Main reads the sealed secret, composes the link and writes the clipboard itself (D46). */
  'sharing:copyInviteLink': { req: [invite: string]; res: boolean };
  /** Lower a joined Mac to Read: a narrowing, no press (D16). */
  'sharing:setLevel': { req: [input: { device: string; level: 'read' }]; res: SharedOwnerStatus };
  /** The joined Mac's line as Read and write would read, and its hash (D16). */
  'sharing:proposeRaise': { req: [device: string]; res: { lines: string[]; hash: string } | null };
  /** His Allow on the raise: the record over the raised fields, then the store (D16). */
  'sharing:confirmRaise': {
    req: [input: { device: string; linesRead: string[]; hashRead: string }];
    res: SharedOwnerStatus;
  };
  /** Remove a joined Mac (D17). */
  'sharing:removeMac': { req: [device: string]; res: SharedOwnerStatus };

  // ---- On the Mac that joins (`src/main/sharing/`) ----
  /** The link that arrived, if one waits; the renderer pulls it on load and on the nudge (D20). */
  'sharing:takeArrival': { req: []; res: SharedArrival | null };
  /** A pasted link, read once through the same parser and slot (D27). Sends nothing. */
  'sharing:readLink': { req: [text: string]; res: SharedArrival };
  /**
   * Join: the ONE channel that sends anything to the Mac a link names (D21).
   * The first call for a handle starts the attempt and answers when it ends
   * (`done`, `refused` or `stopped`); a call for a handle whose attempt is
   * running answers where it stands at once (`finding`, `join` or `sessions`),
   * so the joining sheet can draw its rows; a call after the end answers the
   * end again. A handle the slot does not hold answers `refused`.
   */
  'sharing:join': { req: [handle: string]; res: SharedJoinProgress };
  /** Stop a running attempt (D34): nothing is written. */
  'sharing:stopJoin': { req: [handle: string]; res: void };
  /** Every project this Mac joined. Reads its own store only. */
  'sharing:joins': { req: []; res: SharedJoin[] };
  /** Open a joined project's tab again (D30). Sends nothing by itself. */
  'sharing:openJoin': { req: [id: string]; res: void };
  /** Leave: delete this Mac's keys for that join (D30). His Mac still lists it until he removes it. */
  'sharing:leave': { req: [id: string]; res: SharedJoin[] };
  /** One session's page, its held name and its reply offer alone (Phase 378.1, D5); null when it could not reach it. */
  'sharing:session': { req: [sessionId: string]; res: SharedSessionPage | null };
  /** A held screen poll (D29, D36); null when the owner did not answer. */
  'sharing:screen': {
    req: [input: { sessionId: string; since: string | null }];
    res: PocketScreenAnswer | null;
  };
  /** One page of history (D36): the phone's own ask, its five fields spelled. */
  'sharing:scrollback': {
    req: [
      input: {
        sessionId: string;
        from: number;
        count: number;
        depth: number;
        wrap: number;
        keep: PocketScrollbackKeep;
      }
    ];
    res: PocketScrollbackAnswer | null;
  };
  /** The four writes (D38), each sent once and never retried (D29). */
  'sharing:keys': {
    req: [input: { sessionId: string; keys: PocketKeyItem[]; turn: string; dialog: string | null }];
    res: PocketWriteAnswer;
  };
  'sharing:paste': {
    req: [input: { sessionId: string; text: string; turn: string; dialog: string | null }];
    res: PocketWriteAnswer;
  };
  'sharing:say': { req: [input: { sessionId: string; text: string }]; res: PocketWriteAnswer };
  'sharing:choose': {
    req: [input: { sessionId: string; question: string; mark: string; marker: string }];
    res: PocketWriteAnswer;
  };
}

/** The `sharing:*` channels under the spec's own name (build/p378/SPEC.md §6.1). */
export type SharedChannels = SharingInvokeChannelMap;

/**
 * The event channels' names, each spelled once (the rule
 * src/shared/__tests__/ipc-single-bridge.test.ts reads): main broadcasts and
 * the preload subscribes through these constants and never the literal.
 */
export const EVT_SHARING_CHANGED = 'sharing:changed' as const; // [status: SharedOwnerStatus]
export const EVT_SHARING_ARRIVAL = 'sharing:arrival' as const; // []  (pull with takeArrival)
export const EVT_SHARING_JOINED = 'sharing:joined' as const; // [joined: { device: string; label: string; name: string }]
export const EVT_SHARING_WROTE = 'sharing:wrote' as const; // [wrote: { sessionId: string; label: string; at: number }]
export const EVT_SHARING_JOINS = 'sharing:joins' as const; // [joins: SharedJoin[]]

/** A Mac joined one of his folders: the notice's one fact (D14). */
export interface SharedJoinedNotice {
  device: string;
  label: string;
  name: string;
}

/** A joined Mac's write landed in one of his sessions: the header's mark (D40). */
export interface SharedWroteMark {
  sessionId: string;
  label: string;
  at: number;
}

/** What main broadcasts about sharing. Folded into `AllEventPayloadMap`. */
export interface SharingEventPayloadMap {
  'sharing:changed': [status: SharedOwnerStatus];
  'sharing:arrival': [];
  'sharing:joined': [joined: SharedJoinedNotice];
  'sharing:wrote': [wrote: SharedWroteMark];
  'sharing:joins': [joins: SharedJoin[]];
}

/**
 * The `sharing` member of the installed bridge: one method per channel above,
 * named for what follows `sharing:`, and one subscription per event.
 */
export interface GmuxSharingExtras {
  sharing: {
    status(): Promise<SharedOwnerStatus>;
    proposeShare(folder: string): Promise<SharedShareDraft>;
    confirmShare(input: { draft: string; linesRead: string[]; hashRead: string }): Promise<SharedShareResult>;
    cancelInvite(invite: string): Promise<SharedOwnerStatus>;
    copyInviteLink(invite: string): Promise<boolean>;
    setLevel(input: { device: string; level: 'read' }): Promise<SharedOwnerStatus>;
    proposeRaise(device: string): Promise<{ lines: string[]; hash: string } | null>;
    confirmRaise(input: { device: string; linesRead: string[]; hashRead: string }): Promise<SharedOwnerStatus>;
    removeMac(device: string): Promise<SharedOwnerStatus>;
    takeArrival(): Promise<SharedArrival | null>;
    readLink(text: string): Promise<SharedArrival>;
    join(handle: string): Promise<SharedJoinProgress>;
    stopJoin(handle: string): Promise<void>;
    joins(): Promise<SharedJoin[]>;
    openJoin(id: string): Promise<void>;
    leave(id: string): Promise<SharedJoin[]>;
    session(sessionId: string): Promise<SharedSessionPage | null>;
    screen(input: { sessionId: string; since: string | null }): Promise<PocketScreenAnswer | null>;
    scrollback(input: {
      sessionId: string;
      from: number;
      count: number;
      depth: number;
      wrap: number;
      keep: PocketScrollbackKeep;
    }): Promise<PocketScrollbackAnswer | null>;
    keys(input: { sessionId: string; keys: PocketKeyItem[]; turn: string; dialog: string | null }): Promise<PocketWriteAnswer>;
    paste(input: { sessionId: string; text: string; turn: string; dialog: string | null }): Promise<PocketWriteAnswer>;
    say(input: { sessionId: string; text: string }): Promise<PocketWriteAnswer>;
    choose(input: { sessionId: string; question: string; mark: string; marker: string }): Promise<PocketWriteAnswer>;
    onChanged(cb: (status: SharedOwnerStatus) => void): () => void;
    onArrival(cb: () => void): () => void;
    onJoined(cb: (joined: SharedJoinedNotice) => void): () => void;
    onWrote(cb: (wrote: SharedWroteMark) => void): () => void;
    onJoins(cb: (joins: SharedJoin[]) => void): () => void;
  };
}
