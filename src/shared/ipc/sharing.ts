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
 * reads and writes his sessions of that one folder (Claude Code's, or since
 * Phase 380 every agent's) through the door's own routes, at the level his Mac
 * allows. Those channels (`takeArrival`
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
 *
 * PHASE 379 APPENDS ORCHESTRATOR (build/p379/SPEC.md §7.1), and moves nothing a
 * Sessions share reads: `sharing:proposeShare` gains an optional flavor, four
 * answers gain optional fields at their ends (absent means `sessions`), and
 * thirteen channels and three events are added after Phase 378's. On his Mac:
 * the team, the builder key names and Send keys, the write marks. On the second
 * Mac: the setup, Start, Review and its two Accepts, and You give. The same two
 * refusals bind them: no answer carries a link, a key's value, a secret or a
 * sealed blob, and a press that records names what the person READ (the rules
 * version, the key names, the give line), so the record is over what the sheet
 * showed (refusal 8).
 */

import type { SharedFlavor, SharedLevel } from '../shared-projects';
import type {
  PocketKeyItem,
  PocketReplyOffer,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketScrollbackKeep,
  PocketWriteAnswer
} from './pocket';

export type { SharedFlavor, SharedLevel } from '../shared-projects';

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
  /**
   * APPENDED (Phase 379, D13). What the invite it joined by shared; absent
   * means `sessions`, so a Mac a build before this one listed reads as a
   * Sessions join and never wider.
   */
  flavor?: SharedFlavor;
  /**
   * APPENDED (Phase 379, D28). How many builder keys were last sealed to it,
   * null before the first Send keys, absent for a Sessions Mac. A count, never
   * a name or a value.
   */
  keysSent?: number | null;
  /**
   * APPENDED (Phase 380, D16). True when this Mac or link reaches every
   * launchable agent's sessions of the folder; absent means Claude Code's alone,
   * so a status a build before this one composed reads narrower, never wider.
   * Never on an Orchestrator row.
   */
  everyAgent?: true;
  /**
   * APPENDED (Phase 380.1, build/p3801/SPEC.md D12). True when this Mac or link
   * also reaches the folder's shell sessions; absent means it does not, so a
   * status a build before this one composed reads narrower, never wider. Never
   * on an Orchestrator row.
   */
  shells?: true;
  /**
   * APPENDED (Phase 382, build/p382/SPEC.md D31). True when this Mac or link
   * also reads the folder's files and git history (its stored routes hold the
   * five files routes); absent means it does not, so a status a build before
   * this one composed reads narrower, never wider. Never on an Orchestrator row.
   */
  files?: true;
}

/** An invite he made and nobody has used yet. Never its secret (D7). */
export interface SharedOpenInvite {
  id: string;
  folder: string;
  name: string;
  /** The epoch minute the link stops working (ms). */
  end: number;
  /**
   * APPENDED (Phase 379, D13; the integrator). `orchestrator` on an
   * Orchestrator invite's link, read from its stored routes; absent on a
   * Sessions invite, whose row is the parent's key for key.
   */
  flavor?: SharedFlavor;
  /**
   * APPENDED (Phase 380, D16). True when this Mac or link reaches every
   * launchable agent's sessions of the folder; absent means Claude Code's alone,
   * so a status a build before this one composed reads narrower, never wider.
   * Never on an Orchestrator row.
   */
  everyAgent?: true;
  /**
   * APPENDED (Phase 380.1, build/p3801/SPEC.md D12). True when this Mac or link
   * also reaches the folder's shell sessions; absent means it does not, so a
   * status a build before this one composed reads narrower, never wider. Never
   * on an Orchestrator row.
   */
  shells?: true;
  /**
   * APPENDED (Phase 382, build/p382/SPEC.md D31). True when this Mac or link
   * also reads the folder's files and git history (its stored routes hold the
   * five files routes); absent means it does not, so a status a build before
   * this one composed reads narrower, never wider. Never on an Orchestrator row.
   */
  files?: true;
}

/**
 * APPENDED (Phase 379, D6; the integrator). One Orchestrator folder's Shared
 * folder line: null while its folder is made and its rules read, else ONE
 * sentence from main (the folder refused on this Mac, or the rules file that
 * stopped a version, by its path and reason).
 */
export interface SharedFolderLine {
  folder: string;
  line: string | null;
  /**
   * APPENDED (Phase 379's fix round, lens C): present, and true, while main is
   * still making this folder's hub and folder after his press, so the share
   * sheet draws the Shared folder row running until it is made, never `made`
   * before. Absent once made or refused.
   */
  making?: true;
}

/** What Settings, Shared Projects and the Shared with section draw on his Mac. */
export interface SharedOwnerStatus {
  /** Whether the phone door is confirmed and published: Share needs it (Q6). */
  doorOn: boolean;
  /** The public name the door answers on, or null when it is off. */
  reachable: string | null;
  macs: SharedJoinedMac[];
  invites: SharedOpenInvite[];
  /**
   * APPENDED (Phase 379, D6; the integrator). One line per folder an
   * Orchestrator invite or Mac names; absent while there is none, so a status
   * with no Orchestrator share is the parent's key for key.
   */
  folders?: SharedFolderLine[];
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
  /** APPENDED (Phase 379, D13). The flavor the line was composed for; absent means `sessions`. */
  flavor?: SharedFlavor;
  /**
   * APPENDED (Phase 379, D6, D13). The sheet's Shared folder line, an
   * Orchestrator draft's alone (`made`, or the file the rules could not take
   * and why); null or absent for a Sessions draft.
   */
  folderLine?: string | null;
  /**
   * APPENDED (Phase 382, build/p382/SPEC.md D30). True when this draft's line
   * and hash were composed with the files and history routes (the box ticked);
   * absent means sessions alone, as every draft before this phase.
   */
  files?: true;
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
  /**
   * APPENDED (Phase 379, D18). `orchestrator` exactly when the link carried
   * `m=o`; absent means `sessions`. The join sheet draws You get, You give and
   * Into for an Orchestrator link alone.
   */
  flavor?: SharedFlavor;
  /**
   * APPENDED (Phase 379, D18). The folder the code will be cloned into
   * (`~/<name>`, or the first free `~/<name>-<n>`), as the Into row draws it,
   * unless `intoExisting` is the one used (Phase 379.2); null or absent for a
   * Sessions link, and null when no folder can be named before Join.
   */
  into?: string | null;
  /**
   * APPENDED (Phase 379.2, build/p3792/SPEC.md D7). Present only when, before
   * Join, `~/<name>` already holds its own `.git` folder: that folder, which
   * the code goes in instead when it is a clone of the share's remote (whose
   * address is not known before Join), so the Into row names it first.
   */
  intoExisting?: string | null;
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
  /**
   * APPENDED (Phase 379, D18). `orchestrator` only when the link said `m=o`
   * AND the owner's door served this Mac's first hold; absent means `sessions`.
   */
  flavor?: SharedFlavor;
  /**
   * APPENDED (Phase 379, D29). What THIS Mac gives his Mac back through the way
   * back: `read` from the join, `read-write` only after the second person's
   * confirmation; null or absent for a Sessions join, which gives nothing.
   */
  give?: SharedLevel | null;
  /**
   * APPENDED (Phase 382, build/p382/SPEC.md D19). True when the owner's door
   * answered this Mac's files probe (`GET /v1/tree`) with 200, asked when the
   * join's tab opens; absent means sessions alone. Held in memory only: never
   * written to the joins store, so a build before this one reads nothing new.
   */
  files?: true;
  /**
   * APPENDED (Phase 382, D24). Moves by one each time the owner's working
   * changes moved while the tab is open, so a looked-at view reads again once.
   * In memory only; absent before the first move.
   */
  filesRevision?: number;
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

// ---------------------------------------------------------------------------
// PHASE 379 — Orchestrator (build/p379/SPEC.md §7.1). Appended; nothing above
// moves but the optional fields at the ends of four answers.
//
// WHAT NEVER CROSSES THIS BRIDGE, STILL. A builder key's VALUE never reaches
// the renderer, in either direction: the renderer chooses NAMES
// (`setKeyNames`), main reads the values from his login shell at his press on
// Send keys, seals them and answers counts and one sentence (D24). No answer
// below carries a link, a key, a secret or a sealed blob, so Phase 378's rule
// that exactly one answer carries a link (`conformance:pocket` SP3) still
// reads `sharing:confirmShare` alone.
// ---------------------------------------------------------------------------

/**
 * One phase a Mac holds, as the team section draws it (D16, D17). `member` is
 * 12 hex derived from the holder's signing key; `label` is THIS Mac's own name
 * for that member (a joined device's stored label on his Mac, the join's From
 * on the second Mac), never a file's; `you` is true for this Mac's own claim,
 * which the badge draws in its quiet form. `since` is the hub's clock at the
 * take (epoch ms).
 */
export interface SharedTeamClaim {
  key: string;
  stage: string;
  member: string;
  label: string;
  you: boolean;
  since: number;
}

/**
 * The team of one Orchestrator folder (D16), read by main from the tree it
 * last materialized and pushed per folder. It writes nothing: no surface that
 * draws it can take, free or note.
 */
export interface SharedTeam {
  /** This Mac's folder of the project. */
  folder: string;
  other: { member: string; label: string; answering: boolean };
  /** The release claim excluded. */
  claims: SharedTeamClaim[];
  release: SharedTeamClaim | null;
  /** The other Mac's, his Mac only. */
  setup: { step: 'folder' | 'code' | 'keys' | 'ready'; percent: number | null } | null;
  /** Epoch ms the state was last known current: the `, as of HH:MM` the release row adds while the other Mac does not answer (D17). */
  asOf: number;
  /** State files that did not parse, each dropped whole, with a reason word. */
  dropped: { path: string; reason: string }[];
}

/** Where one row of the setup sheet stands (D19). */
export type SharedSetupState = 'next' | 'running' | 'done' | 'failed';

/**
 * One of the setup sheet's six rows (D19), kept in the join record so it
 * survives a relaunch. `detail` is the row's right-hand words, `percent` the
 * bar's (null for no bar), `sub` the line under it (null for none).
 */
export interface SharedSetupRow {
  id: 'joined' | 'folder' | 'remote' | 'code' | 'keys' | 'claude';
  state: SharedSetupState;
  label: string;
  detail: string;
  percent: number | null;
  sub: string | null;
}

/**
 * The second Mac's setup of one Orchestrator join (D19, D20). `ready` is
 * Start's enablement; `started` is true once Start made the orchestrator.
 */
export interface SharedSetup {
  joinId: string;
  name: string;
  from: string;
  folder: string;
  rows: SharedSetupRow[];
  ready: boolean;
  started: boolean;
  /**
   * The ready sheet's one line about the session Start would make (Phase
   * 379.1, build/p3791/SPEC.md D3): `Starts without permission prompts.` when
   * what that session would run with turns Claude Code's prompts off (the
   * person's own launch defaults, or their confirmed agents.json row for
   * Claude Code), null otherwise, and null while the setup runs and once it
   * started. Main composes it; the sheet draws it as given and names it back
   * when Start is pressed.
   */
  line: string | null;
  /**
   * APPENDED (Phase 383, build/p383/SPEC.md D9): present only before Start,
   * once the share's remote is known, so the Code row draws its press. The
   * full list is read at the press (`sharing:copies`).
   */
  copies?: SharedCopies;
}

/**
 * PHASE 383 (build/p383/SPEC.md D9): one copy of a share's code this Mac
 * already has, as the press's native menu draws it. `id` is opaque, minted by
 * main for this reading; the window never sends a path back.
 */
export interface SharedCopy {
  id: string;
  /** The folder as the rows draw it (`~/code/p1`). */
  folder: string;
  /** Its branch, or a detached HEAD's short id; null when git could not say. */
  branch: string | null;
  /** How many changes it holds (untracked files among them); null when git could not say in its bound. */
  changes: number | null;
}

/** PHASE 383 (D9): what one press reads: the copies in D1's order, the fresh folder, the choice and any sentence. */
export interface SharedCopies {
  copies: SharedCopy[];
  /** The folder a fresh copy goes in, as the rows draw it; null when no folder is free. */
  fresh: string | null;
  /** The person's choice: a copy's id, `fresh`, or null for Tortie's own choice (the first copy, else fresh). */
  chosen: string | null;
  /** One of main's sentences about the last choice (a picked folder that does not pass), or null. */
  sentence: string | null;
  /** False before Join, when a copy is named by its repository's name; true once the share's remote is known. */
  sure: boolean;
}

/** PHASE 383 (D9): a press on the menu: a copy by its id, a fresh copy, or the folder panel. */
export type SharedCopyPress = { copy: string } | { fresh: true } | { pick: true };

/**
 * What Review shows before Accept (D20, D21): the pending rules version and
 * each file it changes, whole (`before` null for a new file, `after` null for a
 * deleted one), and the key names when a release's name set is new, null when
 * no names wait.
 */
export interface SharedRulesReview {
  joinId: string;
  from: string;
  version: string;
  files: { path: string; before: string | null; after: string | null }[];
  keyNames: string[] | null;
}

/**
 * Builder keys of one Orchestrator project on his Mac (D23, D28): the NAMES he
 * chose, how many names his login shell offers that both rules allow, and to
 * how many Macs the keys were sent. Never a value.
 */
export interface SharedKeysState {
  chosen: string[];
  offered: number;
  sentTo: number;
}

/** His press on Send keys (D24, D28): counts and the notice's one sentence. Never a name or a value. */
export interface SharedSendKeysResult {
  sent: number;
  failed: number;
  sentence: string;
}

/**
 * The second person's press on Start (D20). `sentence` is the refusal when
 * there is one to say, null when there is nothing to say (Phase 379.1: a press
 * over a line main no longer draws is refused with none, and the setup is sent
 * again, whose line is the message).
 */
export interface SharedStartResult {
  ok: boolean;
  sessionId: string | null;
  sentence: string | null;
}

/** What waits for Review on the second Mac (D21): a changed rule, and how many new key names. */
export interface SharedReviewPending {
  joinId: string;
  rules: boolean;
  keys: number;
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
  /**
   * The share sheet's line for a folder. Mints a secret into memory only; nothing is written (D5).
   * Phase 379 (D13): `flavor` is the sheet's Mode; absent means `sessions`, whose line is byte for byte the parent's.
   */
  'sharing:proposeShare': { req: [folder: string, flavor?: SharedFlavor, files?: boolean]; res: SharedShareDraft };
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

  // ---- Phase 379, Orchestrator (build/p379/SPEC.md §7.1). Appended. ----
  /** The team of the Orchestrator folder `folder` names on this Mac (D16), or null when it has none. Reads only. */
  'sharing:team': { req: [folder: string]; res: SharedTeam | null };
  /** His Mac: the builder key NAMES chosen for a folder, and what his login shell offers (D23). Never a value. */
  'sharing:keyNames': { req: [folder: string]; res: SharedKeysState };
  /** His Mac: replace the chosen names. Each held to `envPassthroughRefusal` and `receivedKeyNameRefusal` in main (D23). */
  'sharing:setKeyNames': { req: [input: { folder: string; names: string[] }]; res: SharedKeysState };
  /** His press on Send keys for one joined Mac: read, seal and keep a new generation (D24, D28). */
  'sharing:sendKeys': { req: [device: string]; res: SharedSendKeysResult };
  /** The write marks main holds in memory, read at hydration beside `sharing:status` (D37). */
  'sharing:writeMarks': { req: []; res: SharedWroteMark[] };
  /** The second Mac: one join's setup, its six rows (D19), or null for a join that is not an Orchestrator. */
  'sharing:setup': { req: [joinId: string]; res: SharedSetup | null };
  /**
   * The second person's press on Start (D20): the rules version and the key names they READ are named, so
   * the record is over what was on the sheet (refusal 8). Creates at most one session.
   * Phase 379.1 (D6): `lineRead` is the setup's `line` the sheet drew; a press over another starts nothing.
   */
  'sharing:start': {
    req: [input: { joinId: string; versionRead: string; namesRead: string[]; lineRead: string | null }];
    res: SharedStartResult;
  };
  /** What Review shows (D20, D21): the pending rules files whole and any new key names; null when nothing waits. */
  'sharing:review': { req: [joinId: string]; res: SharedRulesReview | null };
  /** Accept a changed rule: the record over the version READ, then the files (D21). */
  'sharing:acceptRules': { req: [input: { joinId: string; versionRead: string }]; res: SharedSetup | null };
  /** Accept a release's new key names: the record over the names READ (D21). */
  'sharing:acceptKeys': { req: [input: { joinId: string; namesRead: string[] }]; res: SharedSetup | null };
  /** The second Mac: the line You give's raise would record (D29), or null for a join with no way back. */
  'sharing:proposeGive': { req: [joinId: string]; res: { line: string } | null };
  /** The second person's Allow on that line: the record over the line READ, then the join's level (D29). */
  'sharing:confirmGive': { req: [input: { joinId: string; lineRead: string }]; res: SharedJoin[] };
  /** Lower You give to Read: a narrowing, no press beyond this one (D29). */
  'sharing:lowerGive': { req: [joinId: string]; res: SharedJoin[] };
  /**
   * PHASE 383 (build/p383/SPEC.md D9), appended: the copies of the code this Mac already has, read ONCE at a press,
   * before Join by the link's `handle`, after Join by the `joinId`. Null when there is nothing to choose.
   */
  'sharing:copies': { req: [input: { handle: string } | { joinId: string }]; res: SharedCopies | null };
  /** PHASE 383 (D9 to D11), appended: the person's press on that menu; null after Start, when nothing chooses again. */
  'sharing:chooseCopy': { req: [input: ({ handle: string } | { joinId: string }) & { choice: SharedCopyPress }]; res: SharedCopies | null };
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
// Phase 379 (build/p379/SPEC.md §7.1). Each shares its name with an invoke
// channel, as `sharing:joins` already does: an invoke and an event are two
// namespaces to Electron, and the event says that what the channel reads moved
// (the team and the setup whole; for Review, what waits, which the channel then
// reads whole).
export const EVT_SHARING_TEAM = 'sharing:team' as const; // [team: SharedTeam]
export const EVT_SHARING_SETUP = 'sharing:setup' as const; // [setup: SharedSetup]
export const EVT_SHARING_REVIEW = 'sharing:review' as const; // [pending: SharedReviewPending]
// Phase 379's fix round (lens C), appended. `started`: Start made a session,
// in whichever window it was pressed, so the main window opens it; since
// Phase 379.2, Open on that join says it again, with the clone's folder.
// `takenBack`: a shared folder could not be made, so its link was taken back,
// which the main window says as a notice whether or not the sheet is open.
export const EVT_SHARING_STARTED = 'sharing:started' as const; // [started: SharedStarted]
export const EVT_SHARING_TAKEN_BACK = 'sharing:takenBack' as const; // [takenBack: SharedTakenBack]

/**
 * Start made the orchestrator session of a join (the fix round): the main
 * window opens it. Since Phase 379.2 Open on that join tells it too.
 */
export interface SharedStarted {
  joinId: string;
  sessionId: string;
  /**
   * APPENDED (Phase 379.2, build/p3792/SPEC.md D1, D5). The clone's folder,
   * present only on Open's event, so the main window opens the project alone
   * once the session is no longer listed. Start's event carries none.
   */
  folder?: string;
}

/**
 * A link main took back because its shared folder could not be made (the fix
 * round): the notice's facts. Why it was not made is the share sheet's Shared
 * folder line the next time he shares the folder.
 */
export interface SharedTakenBack {
  name: string;
  folder: string;
}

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
  // Phase 379, appended.
  'sharing:team': [team: SharedTeam];
  'sharing:setup': [setup: SharedSetup];
  'sharing:review': [pending: SharedReviewPending];
  // Phase 379's fix round, appended.
  'sharing:started': [started: SharedStarted];
  'sharing:takenBack': [takenBack: SharedTakenBack];
}

/**
 * The `sharing` member of the installed bridge: one method per channel above,
 * named for what follows `sharing:`, and one subscription per event.
 */
export interface GmuxSharingExtras {
  sharing: {
    status(): Promise<SharedOwnerStatus>;
    /** Phase 382 (D30): `files` exactly `true` asks for the files and history routes; anything else is the draft before it. */
    proposeShare(folder: string, flavor?: SharedFlavor, files?: boolean): Promise<SharedShareDraft>;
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
    // Phase 379, Orchestrator (build/p379/SPEC.md §7.1), appended.
    team(folder: string): Promise<SharedTeam | null>;
    keyNames(folder: string): Promise<SharedKeysState>;
    setKeyNames(input: { folder: string; names: string[] }): Promise<SharedKeysState>;
    sendKeys(device: string): Promise<SharedSendKeysResult>;
    writeMarks(): Promise<SharedWroteMark[]>;
    setup(joinId: string): Promise<SharedSetup | null>;
    /** Phase 379.1 (D6): `lineRead` is the setup's `line` the sheet drew. */
    start(input: { joinId: string; versionRead: string; namesRead: string[]; lineRead: string | null }): Promise<SharedStartResult>;
    review(joinId: string): Promise<SharedRulesReview | null>;
    acceptRules(input: { joinId: string; versionRead: string }): Promise<SharedSetup | null>;
    acceptKeys(input: { joinId: string; namesRead: string[] }): Promise<SharedSetup | null>;
    proposeGive(joinId: string): Promise<{ line: string } | null>;
    confirmGive(input: { joinId: string; lineRead: string }): Promise<SharedJoin[]>;
    lowerGive(joinId: string): Promise<SharedJoin[]>;
    onTeam(cb: (team: SharedTeam) => void): () => void;
    onSetup(cb: (setup: SharedSetup) => void): () => void;
    onReview(cb: (pending: SharedReviewPending) => void): () => void;
    // Phase 379's fix round (lens C), appended.
    onStarted(cb: (started: SharedStarted) => void): () => void;
    onTakenBack(cb: (takenBack: SharedTakenBack) => void): () => void;
    // Phase 383 (build/p383/SPEC.md D9), appended.
    copies(input: { handle: string } | { joinId: string }): Promise<SharedCopies | null>;
    chooseCopy(input: ({ handle: string } | { joinId: string }) & { choice: SharedCopyPress }): Promise<SharedCopies | null>;
  };
}
