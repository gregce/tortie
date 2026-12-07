/**
 * pocket:* — the door a paired phone reads, and the sheet that pairs a phone
 * with it (Phase 313; published through Tailscale Funnel since Phase 330).
 *
 * ## What this contract is for
 *
 * Phase 313 is the first time anything outside this Mac can ask Tortie a
 * question. The door itself speaks https, since Phase 330 at the Mac's own
 * public `*.ts.net` name through Tailscale Funnel, with TLS ending inside
 * Tortie under the key the pairing code pins, and it answers a CLOSED table of
 * four reads and, since Phase 317, narrow writes (End; since Phase 318, a
 * press on a numbered choice and one message), to a phone whose client key
 * completed the handshake. (The fourth read is Phase 316.7's `/v1/sessions`.)
 * This file
 * holds two separate things and it is worth saying which is which, because
 * they are easy to confuse:
 *
 *   - The `pocket:*` INVOKE CHANNELS below are the RENDERER's door, between
 *     Settings then Phone and main. They never leave this Mac.
 *   - {@link PocketBlockedRow}, {@link PocketSessionDetail} and
 *     {@link PocketTurn} are what the door ANSWERS. They are declared
 *     here, in the shared contract, because every client that ever reads this
 *     door reads the same shapes and none may invent a second spelling.
 *
 * ## The phone computes nothing
 *
 * Every field below that a person reads is a string main already drew. The
 * status word and its raised title, the agent's question, the option rows, the
 * Catch Me Up line, the ages and the turns all arrive composed.
 *
 * PHASE 316 CLOSED THE ONE EXCEPTION PHASE 313 NAMED. {@link
 * PocketBlockedRow.blockedSince} is still an epoch, and it stays on the shape
 * because the push alert and the re-derivations read it, but a client no longer
 * draws an age from it: main composes {@link PocketBlockedRow.ageText} with the
 * one age formatter the Mac draws ages with (`src/shared/age.ts`), at the
 * answer's own `at`. A client that wants a fresher age asks again; it does no
 * arithmetic on a clock of its own.
 *
 * ## What is NOT here
 *
 * No bearer token, in any field, on any channel, in any path. There is nothing
 * in a URL to leak. Research 127 section 7 is why: a token in a path leaks
 * through a `Referer` and through a log the first time a person taps an
 * outbound hand-off, and the answer was to remove the thing rather than to
 * guard it. Pairing establishes keys each way and every request is signed.
 *
 * EIGHT WRITE ROUTES, AND WHAT THEY CAN DO IS ALL THEY CAN DO (Phase 317,
 * build/p317/SPEC.md §5.3; Phase 318, build/p318/SPEC.md §5.1; Phase 337,
 * build/p337/SPEC.md §5.1; Phase 346, build/p346/SPEC.md D1, D4; Phase 348,
 * build/p348/SPEC.md §4.2, §4.6, D26 to D30; Phase 349, build/p349/SPEC.md
 * §4.1, D2, D6, D10).
 * {@link POCKET_WRITE_ROUTE_IDS} is exactly `end`, `choose`, `say`, `keys`,
 * `start`, `remove`, `paste` and `rename`:
 *
 *   - `end` asks main to end ONE session by id, through both gates the Mac's
 *     own End asks, and main's verb does the ending;
 *   - `choose` asks main to press ONE option of a numbered question main
 *     itself offered, naming the question id and the mark main minted: main
 *     reads the session afresh and types the option's own digit, never an
 *     Enter, only on a question shape measured and compiled in main;
 *   - `say` asks main to put ONE message into a Claude Code or Codex session
 *     on this Mac that sits idle at its own empty prompt, as a paste at the
 *     Mac would, then Return;
 *   - `keys` (Phase 337) asks main to type keys into ONE running session, on
 *     this Mac or on another machine, as a person types at the desk: text as
 *     its exact bytes and every other key by tmux's own name from
 *     {@link POCKET_SCREEN_KEY_NAMES}, refused with nothing typed when the
 *     numbered question the phone was looking at has moved since;
 *   - `start` (Phase 346) asks main to start ONE session through the Mac's
 *     own one-press create, naming a project main offered and an installed
 *     agent; it carries no path, flag, name or login. It is not a session
 *     write: it names no session, and its answer is {@link PocketStartAnswer};
 *   - `remove` (Phase 348) asks main to remove ONE session that has ENDED,
 *     through both gates the Mac's own Remove asks, by the Mac's own verb: it
 *     moves to Past Sessions on the Mac, where Restore brings its conversation
 *     back. Its answer is {@link PocketRemoveAnswer};
 *   - `paste` (Phase 348) asks main to paste ONE text into a running session
 *     on this Mac as a paste at the desk lands (bracketed where the program
 *     asked, a line feed as a carriage return, no Return added), refused with
 *     nothing typed when the numbered question the phone was looking at has
 *     moved since. Its answer is {@link PocketPasteAnswer};
 *   - `rename` (Phase 349) asks main to rename ONE session, through the gate
 *     the Mac's own Rename asks, by the Mac's own verb; on another machine
 *     only while it runs. A name typed in New session goes after the start as
 *     one rename to the id the start answered (D2). Its answer is
 *     {@link PocketRenameAnswer}.
 *
 * Nothing here can set a status, start a process by itself, or restore,
 * restart or resize a session. A phone may remove a session that has
 * ended, never a live one, and it restores nothing. (A key typed or a text
 * pasted into a shell runs what the same at the desk would run, and that is
 * the write's whole point; his rulings of 2026-10-05, "Every key, including
 * Ctrl-C", and of 2026-10-18, "paste natively".) The
 * route ids in {@link POCKET_ROUTE_IDS} are a confirmed field of the door's
 * own hash, so each phase that added one asked the person again, and a later
 * phase that adds one asks again too. (The fix round removed a fourth write,
 * `unpair`, because the phone waited on it before it could forget a Mac that
 * did not answer: build/p317/SPEC.md "§Fix round".)
 *
 * MAIN: src/main/pocket/ipc.ts, server.ts, routes.ts, pairing.ts.
 */

import type { OverviewSessionActivity } from '../overview';
import type { SessionChoiceOption } from './sessions';
// PHASE 337.1: the deepest index a page of history may name is the Scrollback
// depth setting's own maximum, imported rather than re-spelled.
import { MAX_SCROLLBACK_LINES } from '../settings';

// ---------------------------------------------------------------------------
// The closed route table, named once
// ---------------------------------------------------------------------------

/**
 * Every route the phone's door has, as ids. There is no default and no
 * wildcard: a method and path pair that is not one of these does not exist and
 * is refused before anything about the request is read beyond its line.
 *
 * IT IS A CONFIRMED FIELD. `pocketExecutionHash` in src/main/pocket/pairing.ts
 * hashes this list, so a phase that adds a fourth route moves the hash and the
 * door refuses to bind until a person has read the new list and agreed to it.
 * That is CLAUDE.md refusal 8 applied to the door's own shape rather than to a
 * configuration file.
 */
export const POCKET_ROUTE_IDS = [
  /** `POST /pair` — alive only inside a pairing window a person opened. */
  'pair',
  /** `GET /v1/blocked` — the sessions blocked on a human, newest first. */
  'blocked',
  /** `GET /v1/session` — one session, drawn. */
  'session',
  /** `GET /v1/turns` — that session's conversation, redacted and clipped. */
  'turns',
  /** `POST /v1/end` — end one session, after both gates (Phase 317). */
  'end',
  /** `POST /v1/choose` — press one option of a question main offered (Phase 318). */
  'choose',
  /** `POST /v1/say` — one message into a session idle at its own prompt (Phase 318). */
  'say',
  /**
   * `GET /v1/sessions` — every listed session, shown, grouped and sorted as
   * asked (Phase 316.7).
   */
  'sessions',
  /** `GET /v1/screen` — one session's own screen, composed in main, as a long poll (Phase 337). */
  'screen',
  /** `POST /v1/keys` — keys typed into one running session, as at the desk (Phase 337). */
  'keys',
  /** `GET /v1/scrollback` — one page of what a session's terminal printed before, never held (Phase 337.1). */
  'scrollback',
  /**
   * `POST /v1/start` — start one session in a project open on this Mac or one
   * of its machines, with an agent installed there (Phase 346).
   */
  'start',
  /** `POST /v1/remove` — remove one session that has ended, after both gates (Phase 348). */
  'remove',
  /** `POST /v1/paste` — paste one text into a running session on this Mac, as at the desk (Phase 348). */
  'paste',
  /** `POST /v1/rename` — rename one session, after the gate (Phase 349). */
  'rename'
] as const;

export type PocketRouteId = (typeof POCKET_ROUTE_IDS)[number];

/**
 * The write routes, and there are exactly these EIGHT (Phase 317; Phase 318
 * added `choose` and `say` to the same door, the same write path and the same
 * ledger, and no second gate; Phase 337 added `keys` in the same way; Phase
 * 346 added `start`, build/p346/SPEC.md D4; Phase 348 added `remove` and
 * `paste`, build/p348/SPEC.md D26; Phase 349 added `rename`,
 * build/p349/SPEC.md §4.1). A `reads: false` row of the door's table is one
 * of these, and `conformance:pocket` R2 holds the table and this list to each
 * other. The ORDER is the order the confirm line names them in, so start's,
 * remove's, paste's and rename's clauses are said last, in that order.
 *
 * `start` is a write but NOT A SESSION WRITE: it names no session (a session
 * is what it makes), its body is a project and an agent, and its answer is
 * {@link PocketStartAnswer}, never {@link PocketWriteAnswer}. `remove` and
 * `paste` (Phase 348, D27), and `rename` (Phase 349), each name one session
 * and take the session verbs' path, but each answers with a shape of its own
 * ({@link PocketRemoveAnswer}, {@link PocketPasteAnswer},
 * {@link PocketRenameAnswer}), because the frozen phones read
 * {@link PocketWriteAnswer}'s verb and reasons as closed sets. The four that
 * answer {@link PocketWriteAnswer} are {@link POCKET_SESSION_WRITE_IDS}.
 */
export const POCKET_WRITE_ROUTE_IDS = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const satisfies readonly PocketRouteId[];

export type PocketWriteRouteId = (typeof POCKET_WRITE_ROUTE_IDS)[number];

/**
 * THE FOUR WRITES THAT ANSWER {@link PocketWriteAnswer} (Phase 346,
 * build/p346/SPEC.md D4): exactly the phone's frozen
 * `PocketWriteAnswer.Verb`, which is why {@link PocketWriteAnswer.verb} is
 * typed by it. A word outside it in that field is a word the frozen phone
 * refuses (`gate:onlyadd` A3), and `start` answers with its own shape, as
 * (Phase 348, D27) `remove` and `paste` do, and (Phase 349) `rename`, though
 * each names one session.
 */
export const POCKET_SESSION_WRITE_IDS = ['end', 'choose', 'say', 'keys'] as const satisfies readonly PocketWriteRouteId[];

export type PocketSessionWriteId = (typeof POCKET_SESSION_WRITE_IDS)[number];

/**
 * THE ELEVEN ROUTES EVERY MAC FROM 0.111.0 TO PHASE 333.12 ANSWERED (Phase
 * 333.12, build/p33312/SPEC.md D3), sorted. They are the allowed set of every
 * door store that never recorded one: a store written by a 0.111.x Mac has no
 * `allowedRoutes`, so it reads as these, hashes byte for byte as it did there,
 * and the update that brings this list switches no paired phone off.
 *
 * A LITERAL, AND IT NEVER GROWS. A route a later phase adds is not in it: it
 * waits for the Allow whose lines name it. `gate:onlyadd` R7 and
 * `conformance:pocket` AR3 hold it equal, as a set, to
 * `ios/TortieTests/Fixtures/frozen/launch.wire.json`'s `routes`. It lives here
 * rather than in main because the honesty composer below needs its type.
 */
export const LEGACY_ALLOWED_ROUTES = [
  'blocked',
  'choose',
  'end',
  'keys',
  'pair',
  'say',
  'screen',
  'scrollback',
  'session',
  'sessions',
  'turns'
] as const satisfies readonly PocketRouteId[];

export type LegacyAllowedRouteId = (typeof LEGACY_ALLOWED_ROUTES)[number];

/**
 * The public ports the door may be published on through Tailscale Funnel
 * (Phase 330), in the order they are tried: 8443, then 10000. NEVER 443, which
 * is the port a person's own Serve most often holds. A confirmed port that is
 * later held refuses rather than moving, because a phone was told it.
 */
export const POCKET_PUBLIC_PORTS = [8443, 10000] as const;

// ---------------------------------------------------------------------------
// What the door answers
// ---------------------------------------------------------------------------

/**
 * Where a session runs, drawn. Null means this Mac.
 *
 * A remote row can never be blocked (src/main/machines/remote-sessions.ts), so
 * this is null on every row of the blocked list. It is here for the one session
 * read, which can be asked about any row a person can see.
 */
export type PocketMachineLabel = string | null;

/** One session that is waiting on a human, as a client draws it. */
export interface PocketBlockedRow {
  sessionId: string;
  /** The session's own name. The person's words. */
  name: string;
  /** The project's drawn name, or the folder's basename when no tab holds it. */
  project: string;
  machine: PocketMachineLabel;
  /** The registry id, e.g. `claude`. A client picks its icon from this. */
  agent: string;
  /** The agent's drawn name, e.g. `Claude Code`. */
  agentLabel: string;
  /** `needs input`, `working`, `idle`, … — main's own word, never derived. */
  statusLabel: string;
  /**
   * The same word raised to start a line, e.g. `Needs input`, `Working`,
   * `Failed (exit 1)` (Phase 316). Raised in main by `raisedLabel` in
   * src/shared/status-words.ts, the rule the session manager raises it with,
   * so a client never capitalises a word itself.
   */
  statusTitle: string;
  /** `attention`, `working`, `idle`, `ended`, `failed` — the dot's name. */
  statusDot: string;
  /**
   * What the agent is asking, redacted and clipped in main before it ever
   * reaches this shape. Null when the row carries no question.
   */
  question: string | null;
  /**
   * The numbered options the agent drew, when it drew any (Phase 312). Empty
   * when it drew none. THE MARKER IS THE AGENT'S OWN, never an index.
   */
  choices: SessionChoiceOption[];
  /**
   * Epoch ms of the first tick this session was seen blocked. The one raw fact
   * on this shape, and the file header says why.
   */
  blockedSince: number;
  /**
   * True when {@link blockedSince} fell inside the first seconds after this Mac
   * woke (Phase 314). The poll does not run while the Mac sleeps, so such a
   * wait was first SEEN at the wake and its stamp is the wake's, not the
   * moment it began. Computed in main by `blockedAge` in
   * src/main/tray/attention.ts and nowhere else. ONE SURFACE DRAWS IT, the
   * push alert, which reads it off the same row and leads with `Seen when
   * your Mac woke`; a phone decodes it and draws the age main composed,
   * {@link ageText}, and nothing else (Phase 348 corrected this line, which
   * said a client draws "since your Mac woke": none ever did).
   *
   * PHASE 316: it is true only of a row that IS blocked. A row that is not
   * waiting carries its creation clock in {@link blockedSince} as a fallback,
   * and a session created in the seconds after a wake was never "first seen
   * waiting" then, so it reads false.
   */
  seenAtWake: boolean;
  /**
   * How long ago, drawn by main (Phase 316): `now`, `4m`, `2h`, `3d`, composed
   * at the answer's `at` by `formatAge` in src/shared/age.ts, the formatter
   * ⌘J and the session rail draw ages with.
   *
   * For a blocked row it is the age of {@link blockedSince}, the wait. For a
   * row that is not blocked it is the age of the last output Tortie saw in the
   * session, or of its creation when Tortie has seen none, which is what the
   * session rail draws beside the same row.
   */
  ageText: string;
  /**
   * Whether the phone may offer End on this row, decided in main by BOTH gates
   * the Mac's End asks (Phase 317, build/p317/SPEC.md §5.4). A client draws it
   * and decides nothing: the press asks main again by id, and main's answer is
   * the one that counts.
   *
   * The door's one composer (`rowOf` in src/main/pocket/routes.ts) puts it on
   * EVERY row it answers. It is optional in the type for the reason
   * `PocketFacts.endOffer` is (SPEC §14 finding 8): the push's and the alerts'
   * tests build rows by hand, read no End, and are no builder of this phase's
   * to edit. ABSENT READS `{ state: 'none' }`, here and on the phone, so a row
   * that does not carry it never draws an End.
   */
  end?: PocketEndOffer;
  /**
   * Whether the phone may offer Rename on this row (Phase 349,
   * build/p349/SPEC.md §4.1, D3, D14): PRESENT, and `true`, exactly when this
   * Mac serves `rename` (a person allowed it) and the rename's verdict, the
   * name aside, passes on this session now; ABSENT otherwise, and on a Mac
   * older than this phase, which a phone reads as no Rename. The detail
   * inherits it from its row. A client draws it and decides nothing: a rename
   * asks main again by id.
   */
  rename?: boolean;
  /**
   * PHASE 381 (build/p381/SPEC.md D8): the level the Mac that shares this
   * session holds this Mac to, LAST, on an answer to a phone that asked with
   * the word {@link POCKET_SESSIONS_WITH} alone, and only on a row of a project
   * this Mac joined. Absent everywhere else, so no older phone reads it.
   */
  shared?: 'read' | 'read-write';
}

/**
 * End on one row, as main decided it at the answer's `at` (Phase 317).
 *
 * - `offered`: both gates say yes now. `batch` is false only for the Mac batch's
 *   one narrowing, a session on a machine Tortie holds no row for, which a
 *   single End may clear and a batch never touches (D14).
 * - `unreachable`: Tortie cannot see whether it runs. `title` is the Mac's own
 *   sentence for that, drawn under an End that is off.
 * - `none`: ended, removed, or a row End is not offered on. No End is drawn.
 */
export type PocketEndOffer =
  | { state: 'offered'; batch: boolean }
  | { state: 'unreachable'; title: string }
  | { state: 'none' };

/**
 * The Mac's own End confirmation for one session, word for word (Phase 317):
 * composed in main by `endSessionConfirm` (src/shared/lifecycle-words.ts) over
 * main's own row, so the phone draws the sentence the Mac would draw.
 */
export interface PocketEndConfirm {
  title: string;
  body: string;
  confirmLabel: string;
}

/**
 * What the phone may do with one session's question or prompt, decided in
 * main over ONE fresh reading at the answer's `at` (Phase 318,
 * build/p318/SPEC.md §5.2). A client draws it and decides nothing: a press and
 * a message are asked again, by id, and main's answer is the one that counts.
 *
 * It is served on `GET /v1/session` alone, beside {@link
 * PocketSessionDetail.endConfirm}; `/v1/blocked` and its rows carry none.
 *
 * Its invariants, held by the door's one composer (`src/main/pocket/routes.ts`)
 * and decoded the same way on the phone: {@link question} and {@link mark} are
 * null exactly when {@link pressable} is empty; every marker in it is one of
 * the same answer's `choices` markers, in drawn order.
 */
export interface PocketReplyOffer {
  /** The question id main minted, echoed by a press. Null exactly when `pressable` is empty. */
  question: string | null;
  /** The choice's mark when this was read, echoed by a press. Null exactly when `question` is. */
  mark: string | null;
  /** The markers of the options that may be pressed now, each one of `choices`' own markers, in drawn order. */
  pressable: string[];
  /** The command the agent asks to run, when the question does not say it (Codex's `$` line). Null otherwise. */
  command: string | null;
  /** Whether one message may be sent now. */
  canSay: boolean;
}

/**
 * The offer that offers nothing: no press, no command, no message box. What an
 * absent `reply` reads as, on both sides, and what every session reads when
 * main has no reader to ask (the push seam, the tests). Frozen, and its
 * `pressable` frozen with it, so no composer can push onto the one shared
 * value.
 */
export const POCKET_NO_REPLY: PocketReplyOffer = Object.freeze({
  question: null,
  mark: null,
  pressable: Object.freeze([]) as unknown as string[],
  command: null,
  canSay: false
});

/** The Catch Me Up line, built in main and never written by a model. */
export interface PocketCatchUp {
  /** The person's own ask, clipped to its first clause. Null when none. */
  ask: string | null;
  /** The outcome sentence, one of the built set. */
  outcome: string;
}

/**
 * Where a person carries on with this session by hand.
 *
 * Composed in main. A client opens the url and nothing else happens here.
 *
 * PHASE 316 REMOVED `'ssh'`. The phone's tailnet node is private to the app,
 * so no other app on the phone can dial through it, and the grant a person
 * pastes allows only the door's own port: an `ssh://` link could never have
 * reached anything. And NOTHING COMPOSES `'claude'` YET: the door answers
 * `handoff: null` for every session in Phase 316, because where the Remote
 * Control URL is recorded is unmeasured (research 127) and no module in `src/`
 * has one. The member stays so the later phase that measures it has a shape.
 */
export interface PocketHandoff {
  kind: 'claude';
  url: string;
  /**
   * What the row says about it, composed in main and never here.
   *
   * THE WORDS ARE DELIBERATELY NOT SPELLED IN THIS COMMENT. They are owed by
   * Phase 316 in `build/p311/copy-drift.mjs`'s ledger, and that gate asserts an
   * owed string is absent from every production module under `src/` — an
   * example in a doc comment is text like any other to it, and one here turned
   * it red.
   */
  label: string;
}

/** One session, drawn. The answer to "what is this". */
export interface PocketSessionDetail extends PocketBlockedRow {
  /** The Catch Me Up line for this session, or null when main has none. */
  catchUp: PocketCatchUp | null;
  /** The agent's last answer, already redacted and clipped. Null when none. */
  lastAnswer: string | null;
  /** How many turns are on record. */
  turnCount: number;
  /**
   * Where to carry on by hand, or null when nothing offers one. Null for every
   * session in Phase 316 (see {@link PocketHandoff}).
   */
  handoff: PocketHandoff | null;
  /**
   * The session's counts, exactly the session manager's own answer (Phase 316).
   *
   * It is what `overview:activity` answers for this one id, taken from the
   * SAME call that brought the session's stored conversation up to date before
   * this answer was read, so the counts and the turns on the answer are one
   * reading. Its two invariants are the session manager's: a null count is
   * never a zero, and coverage says why a count is missing. Null only when main
   * could not ask at all.
   */
  activity: OverviewSessionActivity | null;
  /**
   * The age of the last message, drawn by main: `now`, `2m`, `3h`, composed at
   * the answer's `at` by the one age formatter (Phase 316). NULL EXACTLY WHEN
   * {@link activity}'s `lastMessageAt` is null, and a client then draws the
   * dash and the word the session manager draws for a missing time, never a
   * zero.
   */
  lastMessageText: string | null;
  /**
   * The Mac's End confirmation for this session (Phase 317). NON-NULL EXACTLY
   * WHEN {@link PocketBlockedRow.end}'s state is `offered`, so a client never
   * draws an End whose words it would have to make up.
   */
  endConfirm: PocketEndConfirm | null;
  /**
   * What the phone may press or send on this session now (Phase 318,
   * build/p318/SPEC.md §5.2, D18). The door's one composer always sets it, field
   * by field, over one fresh reading in main. OPTIONAL for Phase 317's reason
   * (hand-built literals in files no builder of this phase owns), and ABSENT
   * READS {@link POCKET_NO_REPLY}, here and on the phone.
   */
  reply?: PocketReplyOffer;
  /**
   * Whether this session has a screen the phone may open (Phase 337,
   * build/p337/SPEC.md §5.2, D32): true exactly when this Mac answers
   * `/v1/screen` and the session is running, idle or waiting on a person. The
   * door's one composer always sets it. OPTIONAL for Phase 317's reason
   * (hand-built literals in files no builder of this phase owns), and ABSENT
   * READS FALSE, here and on the phone, so an older Mac draws no Screen row.
   */
  screen?: boolean;
  /**
   * The Mac's own Remove confirmation for this session, word for word (Phase
   * 348, build/p348/SPEC.md D5, D49): `removeSessionConfirm` over main's own
   * row, copied field by field. PRESENT EXACTLY WHEN this Mac serves `remove`
   * (a person allowed it) and both of the Mac's gates offer Remove on this
   * session now, so a phone never draws a Remove whose words it would have to
   * make up. ABSENT on a Mac older than this phase, on one whose Allow waits,
   * and on every session Remove is not offered on; a phone reads absent as no
   * Remove.
   */
  removeConfirm?: PocketEndConfirm;
}

/**
 * One turn of the conversation, the overview store's own turn shape with the
 * git mark left out and one sentence added.
 *
 * It is already redacted and already clipped to 4,000 characters by
 * src/main/overview/turn-view.ts, at one definition with one call site: every
 * turn the door answers passes through `toTurnView` ONCE. A client must not
 * clip it again: a second cap would be a second place the truth about what a
 * person sees lives.
 *
 * The git mark is not on it (Phase 316): the phone draws no mark, and the mark
 * is a judgement about a project the door is not asked about.
 */
export interface PocketTurn {
  index: number;
  askText: string;
  askClipped: boolean;
  askAt: string | null;
  answerText: string | null;
  answerClipped: boolean;
  answerAt: string | null;
  closed: boolean;
  interrupted: boolean;
  notice: string | null;
  /**
   * The honest sentence for a turn with no answer on record (Phase 316), or
   * null when {@link answerText} is not null. Chosen in main by `answerAbsence`
   * in src/shared/overview-copy.ts — the rule the desktop's turn block draws
   * with — from the turn's two flags and the session's status at the moment of
   * the answer, so a client never decides between the three sentences itself.
   */
  absence: string | null;
}

/**
 * The most sessions {@link PocketBlockedAnswer.others} carries (Phase 316).
 *
 * The list is every session Tortie lists that is not waiting, and a person with
 * more than this many is told how many were left out rather than handed an
 * answer of unbounded size. It is the same number as `MAX_TURN_LIMIT` and
 * `OVERVIEW_ACTIVITY_MAX_IDS`, by choice rather than by derivation.
 */
export const POCKET_OTHERS_MAX = 200;

/** The answer to `GET /v1/blocked`. */
export interface PocketBlockedAnswer {
  /** Every session waiting on a human, newest blocked first. */
  rows: PocketBlockedRow[];
  /**
   * EVERY OTHER SESSION TORTIE LISTS (Phase 316, his ruling of 2026-09-22: "Yes
   * it should be able to open anything"). Exactly the listed sessions that are
   * not in {@link rows}, at most {@link POCKET_OTHERS_MAX}: newest output first,
   * then the sessions main has seen no output from (a session on another
   * machine is one) newest created first, the id breaking a tie. Same row
   * shape, so a client draws both lists with one drawing.
   */
  others: PocketBlockedRow[];
  /** How many listed sessions were left out of {@link others} by the cap. */
  othersOmitted: number;
  /** Epoch ms this answer was composed, so a client can say how old it is. */
  at: number;
  /** Drawn when `rows` is empty. One spelling, main's. */
  emptyLine: string;
  /**
   * The age note, {@link POCKET_AGE_HONESTY}: empty since Phase 348 and drawn by no client, Phase 314's
   * one spelling, handed over rather than spelled by a client.
   */
  ageNote: string;
}

// ---------------------------------------------------------------------------
// The Sessions tab's answer (Phase 316.7, build/p3167/SPEC.md §6.1)
// ---------------------------------------------------------------------------

/**
 * Which sessions `GET /v1/sessions` lists: the active ones, the ended ones, or
 * every one Tortie lists. The partition is the session manager's own
 * (`lifecycleKeeps` in src/shared/session-list.ts over `sessionActionGates`),
 * so the phone's Active and the sheet's Active are one set.
 */
export const POCKET_SESSIONS_SHOW = ['active', 'ended', 'all'] as const;
/** How the answer groups its rows: by project (a folder on a machine), or not at all. */
export const POCKET_SESSIONS_GROUP = ['project', 'none'] as const;
/**
 * The order of the rows inside each group: Recent activity (today's list's
 * order, waiting first), Name, or Oldest first. Groups never reorder.
 */
export const POCKET_SESSIONS_SORT = ['recent', 'name', 'oldest'] as const;
export type PocketSessionsShow = (typeof POCKET_SESSIONS_SHOW)[number];
export type PocketSessionsGroupBy = (typeof POCKET_SESSIONS_GROUP)[number];
export type PocketSessionsSortBy = (typeof POCKET_SESSIONS_SORT)[number];
/** What an absent word reads. */
export const POCKET_SESSIONS_DEFAULT = Object.freeze({ show: 'active', group: 'project', sort: 'recent' } as const);
/** The most rows one answer carries (build/p3167/SPEC.md D4). */
export const POCKET_SESSIONS_MAX = 2000;
/** The most bytes the rows and their groups take together (D4). */
export const POCKET_SESSIONS_BUDGET_BYTES = 1_048_576;
/** The one clip for a string main did not already cap (D5). */
export const POCKET_SESSIONS_CLIP_CHARS = 200;
/** The most agents, and the most machines, the menu is offered (D4). */
export const POCKET_SESSIONS_CHOICES_MAX = 64;

/** The words main read, echoed so a client can refuse an answer to another question. */
export interface PocketSessionsAsked {
  show: PocketSessionsShow;
  group: PocketSessionsGroupBy;
  sort: PocketSessionsSortBy;
  /** A registry id, or null for no filter. */
  agent: string | null;
  /** A machine id, `local` for this Mac, or null for no filter. */
  machine: string | null;
  /**
   * PHASE 381 (build/p381/SPEC.md D3): `shared` LAST, only on an answer to a
   * query that carried the word; absent otherwise, never null.
   */
  with?: PocketSessionsWith;
}

/** One session on the Sessions tab, as a client draws it. */
export interface PocketSessionsRow {
  sessionId: string;
  /** The session's own name, clipped at {@link POCKET_SESSIONS_CLIP_CHARS} (D5). */
  name: string;
  /** An index into {@link PocketSessionsAnswer.groups}. */
  group: number;
  /** Clipped; null on this Mac. */
  machine: PocketMachineLabel;
  /** `attention`, `working`, `idle`, `ended`, `failed` — the dot's name. */
  statusDot: string;
  /** Main's own status word, raised to start a line. */
  statusTitle: string;
  /**
   * How long ago, drawn by main, from the clock that placed the row (D11): a
   * waiting row's wait (`4m`), any other row's last output (`2h`), else its
   * creation said as one (`3d old`). Under Oldest first every row draws its
   * creation. NULL WHEN THE ROW HAS NO CLOCK, and a client draws the dash, never
   * a zero and never an age from the epoch.
   */
  ageText: string | null;
  /** The session is waiting on a human: `session.status === 'needs_input'`, `rowOf`'s own predicate. */
  waiting: boolean;
  /** What the agent is asking, only on a waiting row; capped in main already. */
  question: string | null;
  /**
   * Whether the phone may offer End on this row (Phase 317). REQUIRED here,
   * because only the door's one composer builds these rows.
   */
  end: PocketEndOffer;
  /**
   * Whether the phone may offer Rename on this row (Phase 349, D14): present,
   * and `true`, exactly as {@link PocketBlockedRow.rename} is; absent
   * otherwise, which a phone reads as no Rename. Its bytes count inside
   * {@link POCKET_SESSIONS_BUDGET_BYTES}, as End's do.
   */
  rename?: boolean;
  /**
   * PHASE 380 (build/p380/SPEC.md D11): the registry id of the session this row
   * names, on a HELD device's answer alone (device-routes.ts); never on a
   * phone's. A Mac that joined holds it to its own registry (D12).
   */
  agent?: string;
  /**
   * PHASE 381 (build/p381/SPEC.md D8): the level the Mac that shares this
   * session holds this Mac to, LAST, on an answer to a phone that asked with
   * the word {@link POCKET_SESSIONS_WITH} alone, and only on a row of a project
   * this Mac joined. Absent everywhere else, so no older phone reads it.
   */
  shared?: 'read' | 'read-write';
}

/** One project on the Sessions tab: a folder on a machine (D7). */
export interface PocketSessionsGroup {
  /**
   * The first 16 base64url characters of sha256 of the group's key: the same
   * for one folder on one machine across answers and choices, so a client can
   * remember which groups a person opened. It is not the path.
   */
  id: string;
  /** The open tab's name, else the closed tab's, else the folder's own; clipped. */
  label: string;
  /** Clipped; null on this Mac. */
  machine: PocketMachineLabel;
  /**
   * Home-relative on this Mac, as the machine states it elsewhere; clipped.
   * ONLY when another group over the whole list shares the label and the
   * machine label, so a group reads the same under every choice (D7).
   */
  folder: string | null;
  /** The rows the words keep in this group, cut or not. */
  count: number;
  /**
   * Of {@link count}, the rows the caps left out (§15 F4), so
   * `count` = the rows drawn under this group + `omitted`.
   */
  omitted: number;
  /**
   * Some row the words keep in this group is waiting on a human (§15 F3). A
   * client draws the needs-input mark on the header open or closed, so a
   * project a person closed never hides a session that needs him.
   */
  waiting: boolean;
  /** Under All, true when none of this group's rows is active (D8). */
  collapsed: boolean;
  /**
   * PHASE 381 (build/p381/SPEC.md D8): the level the Mac that shares this
   * session holds this Mac to, LAST, on an answer to a phone that asked with
   * the word {@link POCKET_SESSIONS_WITH} alone, and only on a row of a project
   * this Mac joined. Absent everywhere else, so no older phone reads it.
   */
  shared?: 'read' | 'read-write';
}

/** One choice of the Agent or Machine menu. */
export interface PocketSessionsChoice {
  /** The id the query names: a registry id, a machine id, or `local`. */
  id: string;
  /** The drawn name, clipped; null only for machine `local`, which a client words itself. */
  label: string | null;
}

/** The answer to `GET /v1/sessions` (Phase 316.7). */
export interface PocketSessionsAnswer {
  asked: PocketSessionsAsked;
  /**
   * The rows, in the order asked: under Project, group by group in the groups'
   * order, each group's rows sorted inside it; under None, the sort itself.
   * WHICH rows are here when the caps cut is chosen by Recent activity, waiting
   * first, whatever the words (D4).
   */
  rows: PocketSessionsRow[];
  /**
   * Exactly the groups `rows` name, in the order their first row is emitted
   * (the groups' order under Project, the rows' order under None) (§15 F16).
   */
  groups: PocketSessionsGroup[];
  /**
   * The agents among the rows Show keeps, before the filters, ordered by
   * label; only ids the query can name (§15 F8). At most
   * {@link POCKET_SESSIONS_CHOICES_MAX}.
   */
  agents: PocketSessionsChoice[];
  /** The machines the same way, `local` first when this Mac has a row. */
  machines: PocketSessionsChoice[];
  /** Every listed session, before Show and the filters. */
  total: number;
  /**
   * Rows the words keep that the caps left out: the kept count minus
   * `rows.length`. It is the sum of the groups' {@link
   * PocketSessionsGroup.omitted} whenever every group the words keep has a row
   * drawn. A group whose EVERY row the caps left out is named by no row, so it
   * is not in `groups` and its rows are counted here alone.
   */
  omitted: number;
  /** Epoch ms this answer was composed. */
  at: number;
  /** {@link POCKET_AGE_HONESTY}, handed over rather than spelled by a client. */
  ageNote: string;
  /**
   * Whether a phone may rename here (Phase 349, build/p349/SPEC.md §4.1, D2,
   * D12): PRESENT, and `true`, exactly while this Mac serves `rename`, so New
   * session draws its Name. OUTSIDE {@link start} and never inside it, so a
   * fault in it never hides the "+" (NS9; bb5), and composed before `start`,
   * which stays the answer's last key. ABSENT on a Mac older than this phase
   * and on one whose Allow waits; a client decodes it leniently, anything but
   * a Boolean `true` reading as absent.
   */
  renames?: boolean;
  /**
   * WHETHER A PHONE MAY START A SESSION HERE, AND WHAT IT MAY START (Phase 346,
   * build/p346/SPEC.md D1, D9). OPTIONAL, so a phone that never heard of it
   * reads this answer exactly as before (`gate:onlyadd`).
   *
   *   - ABSENT: a Mac older than this phase, or a composer that carries no
   *     start (the push seam, the tests). A client draws no "+".
   *   - `{ state: 'waiting' }`: this Mac has the route and a person has not
   *     allowed it yet (Phase 333.12). A client draws no "+"; the Mac's own
   *     Settings then Phone says `New: start sessions from your phone`.
   *   - an {@link PocketStartOffer}: the route is allowed, and these are the
   *     projects and the installed agents a start may name.
   *
   * The offer is composed STARTING NOTHING: no login shell, no version probe,
   * no ssh and no scan (D8). A client decodes it leniently: a malformed key
   * reads as absent and never fails the rest of this answer (D26).
   */
  start?: PocketSessionsStart;
  /**
   * THE LEVEL A MAC THAT JOINED BY A LINK IS HELD TO (Phase 378,
   * build/p378/SPEC.md D31): `read`, or `read-write` once he raised it on his
   * Mac. PRESENT on the answer to a held device alone, as its last key, so the
   * joined Mac draws Read only or Read and write without guessing from the
   * offers. A PHONE NEVER RECEIVES IT: its answer is byte for byte as before.
   * Main appends it, after `start`, which a held device is never offered.
   */
  level?: 'read' | 'read-write';
}

/** The answer to `GET /v1/session`. */
export interface PocketSessionAnswer {
  session: PocketSessionDetail;
  at: number;
}

/** The answer to `GET /v1/turns`. */
export interface PocketTurnsAnswer {
  sessionId: string;
  /** Ascending by index, newest LAST. */
  turns: PocketTurn[];
  /**
   * True when older turns exist before the first one here. ALWAYS FALSE ON AN
   * EMPTY PAGE, so a client paging back can never be told to go on by a page
   * that added nothing.
   */
  more: boolean;
  at: number;
  /**
   * Why there are no turns to read here, in main's words, or null (Phase 316).
   * A session on another machine answers no turns and this is main's own
   * sentence for it, `OUTCOME_REMOTE` from src/shared/overview-copy.ts: its
   * conversation is on that machine, and that is not an error.
   */
  note: string | null;
}

// ---------------------------------------------------------------------------
// What a write answers (Phase 317, build/p317/SPEC.md §5.3; Phase 318 §5.1.6)
// ---------------------------------------------------------------------------

/**
 * What became of a write. `done`: it happened. `refused`: a gate said no and
 * nothing was done. `failed`: it was asked for and is not known to have
 * happened; the sentence says what is known (since Phase 318 a press can be
 * typed and not known to be taken, and its sentence says exactly that).
 * `busy`: an earlier write from this phone, or on this session, is still being
 * done, so nothing was done for this one.
 */
export type PocketWriteOutcome = 'done' | 'refused' | 'failed' | 'busy';

/**
 * Why a write was refused. A word; the sentence beside it is what a person reads.
 *
 * End's (Phase 317): `removed`, `unreachable`, `ended`, `gone`; the door's own:
 * `malformed`. The reply's (Phase 318, build/p318/SPEC.md D19): `changed` (the
 * question moved under the press, or the session did), `unpressable` (not a
 * question the phone may press), `unsayable` (not ready for a message),
 * `stopped` (the door's last check failed while the verb read), `empty`,
 * `long` and `character` (the message's own three rules). `gone` is shared.
 */
export type PocketWriteReason =
  | 'removed'
  | 'unreachable'
  | 'ended'
  | 'gone'
  | 'malformed'
  | 'changed'
  | 'unpressable'
  | 'unsayable'
  | 'stopped'
  | 'empty'
  | 'long'
  | 'character';

/**
 * The answer to `POST /v1/end`, `/v1/choose`, `/v1/say` and (Phase 337)
 * `/v1/keys`, composed field by field in main, and these five fields are all
 * of it. `POST /v1/start` (Phase 346) is answered by {@link
 * PocketStartAnswer} instead, which is why {@link verb} is a
 * {@link PocketSessionWriteId}: the frozen phone reads exactly those four
 * words here (build/p346/SPEC.md D4).
 *
 * EVERY OUTCOME A WRITE'S VERB DECIDES IS A 200 WITH THIS BODY. A 404 with no
 * body is the door's own refusal and means nothing was done: the quit, the door
 * stopping, the signature, or the last check before the act. After the act
 * nothing replaces this answer.
 */
export interface PocketWriteAnswer {
  verb: PocketSessionWriteId;
  /**
   * The request's write id, echoed: 32 lowercase hex. `""` ONLY when the body
   * yielded no well-formed id, which is the one `refused` `malformed` answer
   * that cannot echo one.
   */
  write: string;
  outcome: PocketWriteOutcome;
  /** Non-null exactly when {@link outcome} is `refused`. */
  reason: PocketWriteReason | null;
  /** The owner's words. Null exactly when {@link outcome} is `done`. */
  sentence: string | null;
}

/**
 * The door's own sentences for a write. Every other sentence a write answers is
 * its gate's or its verb's, spelled where that owner spells it.
 *
 * `stopped` (Phase 318, D5): a press or a message reads the session before it
 * types, and the door's last check (the quit, this door stopping, the phone
 * still paired) is asked AGAIN by the verb immediately before it types. When
 * that answers no, nothing was typed, and this is what the phone reads.
 */
export const POCKET_WRITE_SENTENCES = {
  busy: 'Tortie is still doing the last thing you asked from this phone. Nothing was done.',
  unreadable: 'Your Mac could not read that request. Nothing was done.',
  stopped: 'Your Mac stopped answering this phone. Nothing was done.'
} as const;

// ---------------------------------------------------------------------------
// Starting a session from the phone (Phase 346, build/p346/SPEC.md §3.2)
// ---------------------------------------------------------------------------

/**
 * Why a start was refused. A word; the sentence beside it is what a person
 * reads (D5). `malformed`: the door could not read the body. `project`: the
 * project is not open on this Mac any more, or its folder is gone. `agent`:
 * that agent is not installed where the project is. `machine`: Tortie is not
 * connected to the project's machine. `interpreter`: the agent needs a program
 * the Mac cannot find (Start it anyway stays on the Mac). `often`: this phone
 * started several sessions in the last minute. `stopped`: the door's last
 * check failed while the start read.
 *
 * A PHONE READS THIS AS AN OPEN WORD and draws the sentence, so a later Mac
 * may add a reason without a frozen phone refusing the whole answer.
 */
export type PocketStartReason = 'malformed' | 'project' | 'agent' | 'machine' | 'interpreter' | 'often' | 'stopped';

/** The session a start made: its id and its name, both main's. */
export interface PocketStartSession {
  id: string;
  name: string;
}

/**
 * The answer to `POST /v1/start` (Phase 346, D5), composed field by field in
 * main, and these six fields are all of it. Every outcome the start decides is
 * a 200 with this body; a 404 with no body is the door's own refusal and means
 * nothing was started.
 */
export interface PocketStartAnswer {
  verb: 'start';
  /**
   * The request's write id, echoed: 32 lowercase hex. `""` ONLY on the one
   * `refused` `malformed` answer whose body yielded no well-formed id.
   */
  write: string;
  outcome: PocketWriteOutcome;
  /** Non-null exactly when {@link outcome} is `refused`. */
  reason: PocketStartReason | null;
  /** The Mac's words. Null exactly when {@link outcome} is `done`. */
  sentence: string | null;
  /** The new session. Non-null exactly when {@link outcome} is `done`. */
  session: PocketStartSession | null;
}

/** The most projects one offer names (D7). */
export const POCKET_START_PROJECTS_MAX = 200;
/** The most agents one offer names (D7). */
export const POCKET_START_AGENTS_MAX = 64;

/** One project a start may name, as a client draws it (D7). */
export interface PocketStartProject {
  /** The project's id, sent back verbatim in a start's body. */
  id: string;
  /** The open tab's name, clipped. */
  label: string;
  /** The machine's label, clipped; null on this Mac. */
  machine: PocketMachineLabel;
  /**
   * Home-relative, clipped, ONLY when another listed project shares the label
   * and the machine label; null otherwise.
   */
  folder: string | null;
  /** `local` or the machine's id: an index into the offer's places by id. */
  place: string;
}

/** One place a listed project lives: this Mac, or one machine (D7, D8). */
export interface PocketStartPlace {
  /** `local` or a machine id. */
  id: string;
  /** `local` always; a machine, when its row is confirmed and Tortie is signed in to it now. */
  ready: boolean;
  /** False when Tortie has not read which agents are there yet. */
  read: boolean;
  /** The compiled launchable ids installed there, in registry order. */
  agents: string[];
}

/** One agent a place lists (D7). */
export interface PocketStartAgent {
  /** The registry id. */
  id: string;
  /** The agent's drawn name, e.g. `Claude Code`. */
  name: string;
  /** The mark's key, the registry's `iconKey`. */
  icon: string;
  /**
   * The labels of its sealed safeguard-off launch defaults that would apply,
   * joined by `, ` and clipped; null when none would.
   */
  danger: string | null;
}

/** What a phone may start here (D7, D10, D11). */
export interface PocketStartOffer {
  state: 'offered';
  /** The projects open in Tortie here, this Mac's first, at most {@link POCKET_START_PROJECTS_MAX}. */
  projects: PocketStartProject[];
  /** One per place a listed project names, `local` first, then each machine in first appearance. */
  places: PocketStartPlace[];
  /** Every agent any place lists, once, in registry order, at most {@link POCKET_START_AGENTS_MAX}. */
  agents: PocketStartAgent[];
  /** The project preselected (D10), a listed id, or null with no project. */
  chosen: string | null;
  /** The Mac's default agent (D11), a listed agent's id, or null. */
  defaultAgent: string | null;
}

/** The sessions answer's `start` key (D9): waiting for an Allow, or the offer. */
export type PocketSessionsStart = { state: 'waiting' } | PocketStartOffer;

// ---------------------------------------------------------------------------
// Removing a session and pasting into one (Phase 348, build/p348/SPEC.md §4.2,
// §4.6, D27 to D30)
// ---------------------------------------------------------------------------

/**
 * Why a Remove was refused (Phase 348, D27). A word; the sentence beside it is
 * what a person reads. `malformed`: the door could not read the body. `gone`:
 * nothing by that id is listed any more (never listed, or removed already).
 * `changed`: it is not a session Remove is offered on now (it has not ended,
 * or main's own gate refused it). `unreachable`: Tortie cannot see whether it
 * runs.
 *
 * A PHONE READS THIS AS AN OPEN WORD and draws the sentence, so a later Mac
 * may add a reason without a frozen phone refusing the whole answer.
 */
export type PocketRemoveReason = 'malformed' | 'gone' | 'changed' | 'unreachable';

/**
 * The answer to `POST /v1/remove` (Phase 348, D27), composed field by field in
 * main, and these five fields are all of it, with {@link PocketWriteAnswer}'s
 * invariants: `write` is `""` ONLY on the one `refused` `malformed` answer
 * whose body yielded no well-formed id; `reason` is non-null exactly when
 * `outcome` is `refused`; `sentence` is null exactly when `outcome` is `done`.
 * Every outcome the Remove decides is a 200 with this body; a 404 with no body
 * is the door's own refusal and means nothing was removed.
 */
export interface PocketRemoveAnswer {
  verb: 'remove';
  /** The request's write id, echoed: 32 lowercase hex, or `""` as above. */
  write: string;
  outcome: PocketWriteOutcome;
  /** Non-null exactly when {@link outcome} is `refused`. Read by a phone as an OPEN word. */
  reason: PocketRemoveReason | null;
  /** The Mac's words. Null exactly when {@link outcome} is `done`. */
  sentence: string | null;
}

/**
 * The most bytes of UTF-8 one paste may carry (Phase 348, D29), declared here
 * and nowhere else: refused whole above it, never split. MEASURED by the spec
 * step (build/p348/SPEC.md §2.2): tmux 3.7b and 3.6a each took 16,384 bytes in
 * ONE `load-buffer -` and ONE paste list, exact to the byte.
 */
export const POCKET_PASTE_MAX_TEXT_BYTES = 16_384;

/**
 * Why a paste was refused (Phase 348, D27). A word; the sentence beside it is
 * what a person reads. `malformed`: the door could not read the body. `gone`:
 * nothing by that id is listed. `changed`: the session moved under the paste,
 * or the numbered question the phone was looking at did. `unreachable`: it is
 * not running, Tortie cannot see it, or it takes no keys now. `machine`: it
 * runs on another machine, where this phase pastes nothing (D22). `empty`,
 * `long` and `character`: the text's own three rules (D51). `stopped`: the
 * door's last check failed while the paste read.
 *
 * A PHONE READS THIS AS AN OPEN WORD and draws the sentence, so a later Mac
 * may add a reason without a frozen phone refusing the whole answer.
 */
export type PocketPasteReason = 'malformed' | 'gone' | 'changed' | 'unreachable' | 'machine' | 'empty' | 'long' | 'character' | 'stopped';

/**
 * The answer to `POST /v1/paste` (Phase 348, D27), composed field by field in
 * main, and these five fields are all of it, with {@link PocketRemoveAnswer}'s
 * invariants. Every outcome the paste decides is a 200 with this body; a 404
 * with no body is the door's own refusal and means nothing was typed.
 */
export interface PocketPasteAnswer {
  verb: 'paste';
  /** The request's write id, echoed: 32 lowercase hex, or `""` on the one malformed answer that has none. */
  write: string;
  outcome: PocketWriteOutcome;
  /** Non-null exactly when {@link outcome} is `refused`. Read by a phone as an OPEN word. */
  reason: PocketPasteReason | null;
  /** The Mac's words. Null exactly when {@link outcome} is `done`. */
  sentence: string | null;
}

// ---------------------------------------------------------------------------
// Renaming a session (Phase 349, build/p349/SPEC.md §4.1, D2, D3, D5, D6, D21)
// ---------------------------------------------------------------------------

/**
 * Why a rename was refused (Phase 349). A word; the sentence beside it is what
 * a person reads. `malformed`: the door could not read the body. `gone`:
 * nothing by that id is listed any more. `unreachable`: Tortie cannot see
 * whether it runs. `changed`: it is not a session Rename is offered on now
 * (the Mac's own gate refused it, or it runs on another machine and has
 * ended there, D3). `name`: the name's own rule refused it, its sentence
 * saying which (empty, too long, or a character Tortie does not use, D5).
 *
 * A PHONE READS THIS AS AN OPEN WORD and draws the sentence, so a later Mac
 * may add a reason without a frozen phone refusing the whole answer.
 */
export type PocketRenameReason = 'malformed' | 'gone' | 'unreachable' | 'changed' | 'name';

/**
 * The answer to `POST /v1/rename` (Phase 349), composed field by field in
 * main, and these six fields are all of it: {@link PocketStartAnswer}'s six
 * with `name` in `session`'s place. {@link PocketWriteAnswer}'s invariants
 * hold: `write` is `""` ONLY on the one `refused` `malformed` answer whose
 * body yielded no well-formed id; `reason` is non-null exactly when `outcome`
 * is `refused`; `sentence` is null exactly when `outcome` is `done`. And one
 * more (D21): `name`, the name main STORED (trimmed as the Mac trims), is a
 * non-empty string exactly when `outcome` is `done`, and null otherwise.
 * Every outcome the rename decides is a 200 with this body; a 404 with no body
 * is the door's own refusal and means nothing was renamed. NEVER a
 * {@link PocketWriteAnswer}, whose verb and reasons the frozen phones read as
 * closed sets (348 D27).
 */
export interface PocketRenameAnswer {
  verb: 'rename';
  /** The request's write id, echoed: 32 lowercase hex, or `""` on the one malformed answer that has none. */
  write: string;
  outcome: PocketWriteOutcome;
  /** Non-null exactly when {@link outcome} is `refused`. Read by a phone as an OPEN word. */
  reason: PocketRenameReason | null;
  /** The Mac's words. Null exactly when {@link outcome} is `done`. */
  sentence: string | null;
  /** The name main stored. A non-empty string exactly when {@link outcome} is `done`, else null (D21). */
  name: string | null;
}

// ---------------------------------------------------------------------------
// The sheet in Settings then Phone
// ---------------------------------------------------------------------------

/** What the door is doing right now. */
export type PocketDoorState =
  /** Nobody has turned it on. */
  | 'off'
  /**
   * On, and a start is queued or under way: Tailscale is being read, the door
   * is opening, Funnel is starting or waiting on Tailscale's approval, or
   * Tortie is starting it again after it stopped (Phase 330).
   */
  | 'opening'
  /** On, confirmed, published, and answering. */
  | 'listening'
  /** On, and refused. {@link PocketStatus.refusal} says why in one sentence. */
  | 'refused';

/**
 * What the Funnel child is doing, as the sheet draws it (Phase 330).
 *
 * NONE OF IT IS A SECRET, and none of it is a URL Tortie opens on its own:
 * {@link approvalText} is drawn as selectable text when Tortie will not open
 * it, and `pocket:openApproval` opens only the URL main holds, checked again.
 */
export interface PocketFunnelView {
  state: 'idle' | 'reading' | 'starting' | 'approval' | 'publishing' | 'restarting';
  /**
   * True when the last read found this Mac without Funnel's two capabilities,
   * so the first start will ask Tailscale for its approval. The sheet then
   * draws {@link POCKET_FUNNEL_RIGHT_WARNING} beside the lines.
   */
  asksApproval: boolean;
  /**
   * True only while an approval is waited on AND its URL is an `https:` page
   * on `login.tailscale.com` with no port and no credentials, so the sheet may
   * offer Open Tailscale.
   */
  approvalOpens: boolean;
  /** The approval URL as text, only when Tortie will NOT open it; else null. */
  approvalText: string | null;
  /**
   * The refusal's WORD (Phase 333.1, D5): the last Tailscale read's, else the
   * last start's when it was Tailscale's. Null while the switch is off, while
   * the door listens, and when the sentence is not Tailscale's.
   */
  refused: PocketFunnelRefusal | null;
}

/** Where Tortie stands with Tailscale on this Mac, as step 1 draws it (Phase 333.1, D2). */
export type PocketTailscaleState = 'missing' | 'stopped' | 'signed-out' | 'installed' | 'ready';

/** The setup presses main may act on (Phase 333.1, D11, D12): ONE closed word each, never a URL or a path. */
export const POCKET_SETUP_ACTIONS = ['get-tailscale', 'open-tailscale', 'copy-admin-link'] as const;
/** One of {@link POCKET_SETUP_ACTIONS} (Phase 333.1). */
export type PocketSetupAction = (typeof POCKET_SETUP_ACTIONS)[number];

/**
 * Whether the Mac's public name answers from the internet, as Tortie last read
 * it (Phase 332, build/p332/SPEC.md §4.11). `none`: nothing is being checked
 * and nothing is remembered for the door as it stands. `checking`: the name's
 * own servers are being asked. `confirmed`: they answered it for this tailnet,
 * name and port. `unreadable`: a round could not be read, or the name still
 * answered no after about 15 minutes of asking, so pairing opens anyway, as it
 * did before this phase.
 */
export type PocketNameCheck = 'none' | 'checking' | 'confirmed' | 'unreadable';

/** One kept server's answer in the last round of the Mac's name check, kinds only (Phase 332.1). */
export type PocketNameAnswer = 'record' | 'negative' | 'unreadable';

/**
 * The Mac's name check, as the sheet draws it (Phase 332.1, build/p3321/SPEC.md
 * §5.4). DURATIONS, NOT TIMES: main and the renderer are different processes,
 * and a duration crosses without a wall clock. NO FREE TEXT: no name, server,
 * address or reason word reaches the renderer. IT DECIDES NOTHING: Pair follows
 * {@link PocketStatus.pairable} alone (`conformance:pocket` D10).
 */
export interface PocketNameProgress {
  /** The last answered round, one per server in the order they were asked, at most four. Empty until a round answers. */
  answers: readonly PocketNameAnswer[];
  /** A round is being asked now. */
  asking: boolean;
  /** How long this check has run, on main's monotonic clock (the Mac's sleep included); frozen once it confirmed. */
  elapsedMs: number;
  /** Until the next round; null while a round is out, and once it confirmed. */
  nextInMs: number | null;
}

/** One phone a person allowed. Nothing here is a secret. */
export interface PocketPhoneView {
  id: string;
  /** What the phone called itself when it presented. */
  label: string;
  /**
   * The short fingerprint of the pair, which is what the person matched on
   * both screens when they allowed it. It is a hash of the phone's three
   * public keys (Phase 330: the client key joined the two).
   */
  fingerprint: string;
  /** Epoch ms of the allow. */
  addedAt: number;
  /**
   * Whether this phone can be told through Apple's push service (Phase 314).
   * `none` when it presented no device token; `stopped` when Apple said its
   * token is no longer good and Tortie dropped it, which pairing it again
   * undoes; `on` when it holds a live token. Whether anything is SENT is
   * {@link PocketStatus.pushAlerts}, which is a separate, confirmed switch.
   *
   * The token itself is never on this shape, or on any shape the renderer
   * sees: it decides where a person's words go, so it stays in main.
   */
  alerts: 'none' | 'on' | 'stopped';
}

/** Everything Settings then Phone draws, in one read. */
export interface PocketStatus {
  state: PocketDoorState;
  /**
   * The Mac's public name the door is published at, `<mac>.<tailnet>.ts.net`,
   * or null while Tailscale has not been read and nothing is stored (Phase
   * 330). Reading it takes a press, a confirmed start, or a return while
   * `rechecks` holds (Phase 333.1); opening the sheet with the door off reads
   * nothing.
   */
  publicName: string | null;
  /** The public port a phone is told, 8443 or 10000, or 0 when none is chosen. */
  publicPort: number;
  /** Whether the door comes up with the app. A confirmed field. */
  bindAtLaunch: boolean;
  /**
   * The sha256 of Tortie's own certificate. It is public by construction: it
   * is a hash of the thing the door presents. A paired client does NOT pin it
   * since Phase 316; it pins the public key's hash the QR carries as `fp`,
   * because the certificate is renewed and the key is not.
   */
  certificateFingerprint: string | null;
  /**
   * One sentence saying why the door is not answering. Null when it is. The
   * order when it is not (Phase 330): the last failed Tailscale read's
   * sentence, then the gate's, then the last start's, so Tailscale being off
   * is never drawn as "this door changed".
   */
  refusal: string | null;
  phones: PocketPhoneView[];
  /**
   * How many stored phones were dropped because they paired before Phase 330
   * and have no client key. They must pair again.
   */
  droppedPhones: number;
  /** What the Funnel child is doing. */
  funnel: PocketFunnelView;
  /** The confirm gate's own word for the door's current fields. */
  confirmState: 'confirmed' | 'never' | 'changed' | 'unknown';
  /**
   * The lines a person reads before confirming the door, exactly the hashed
   * facts (Phase 316). The sheet draws them whenever {@link confirmState} is
   * not `confirmed`, or a route waits ({@link routesWaiting}), and hands them
   * back, unedited, with {@link confirmHash} on `pocket:confirmDoor`.
   *
   * THEY ARE THE PROPOSAL'S (Phase 333.12, build/p33312/SPEC.md D5): the door
   * as it stands with every waiting route in it, which are exactly the hashed
   * facts `pocket:confirmDoor` records. With nothing waiting they are the door
   * as it stands, byte for byte.
   */
  confirmLines: readonly string[];
  /** The hash {@link confirmLines} were drawn from. */
  confirmHash: string;
  /**
   * The confirm block's face (Phase 333.12.1, build/p333121/SPEC.md D1): the few facts a person reads before Allow,
   * composed in main by {@link pocketConfirmFace} from the SAME proposal {@link confirmLines} and {@link confirmHash}
   * come from. Its rows are empty while the agreement on record holds every fact but the waiting routes. Every
   * hashed fact is in {@link confirmLines}, which the sheet draws behind Details.
   */
  confirmFace: PocketConfirmFace;
  /**
   * Whether {@link confirmLines} may be agreed to NOW (the Phase 330 fix
   * round): a public name read from Tailscale, a public port Tortie chose, and
   * no Tailscale read or port choice that failed since. When false the lines
   * name no address, or one Tailscale just said it cannot publish, so
   * `pocket:confirmDoor` records nothing and the sheet draws {@link refusal}
   * with Try again instead of the lines and Allow. Main's one predicate: the
   * sheet never spells it again.
   */
  confirmable: boolean;
  /**
   * Whether the Mac's public name answers from the internet, as Tortie last
   * read it (Phase 332). The sheet reads it for one thing only: the line above
   * Pair when it is `unreadable`.
   */
  nameCheck: PocketNameCheck;
  /**
   * MAIN'S ONE PREDICATE (Phase 332): the door listening and the name
   * `confirmed` or `unreadable`. `pocket:beginPairing` refuses without it, and
   * the sheet draws Pair on it and never spells it again, as with
   * {@link confirmable}.
   */
  pairable: boolean;
  /**
   * Where Tortie stands with Tailscale on this Mac (Phase 333.1, D2): from a
   * stat of the program and THIS RUN's last read, never from the stored facts.
   * With the switch off, the stat alone (`missing` or `installed`).
   */
  tailscale: PocketTailscaleState;
  /**
   * The account the last read named (Phase 333.1, D4), only while
   * {@link tailscale} is `ready`; else null. DRAWN ONLY: no hashed field, no
   * store, no door answer and no log line carries it.
   */
  account: string | null;
  /** The tailnet the last read named, only while {@link tailscale} is `ready`; else null (Phase 333.1, D4). */
  tailnet: string | null;
  /**
   * MAIN'S ONE PREDICATE (Phase 333.1, D7): would a return to the window
   * re-check this refusal? The sheet keeps a first setup's wish for the code
   * on it and never works it out again.
   */
  rechecks: boolean;
  /**
   * MAIN'S ONE PREDICATE (Phase 333.1, D11): which setup presses main would
   * act on now, in {@link POCKET_SETUP_ACTIONS} order. The sheet draws a setup
   * button only when it is listed here.
   */
  setupActions: readonly PocketSetupAction[];
  /**
   * The Mac's name check, drawn (Phase 332.1): its last round, whether one is
   * out, how long it has run and when it asks next. Null before a check, for
   * the one round that re-asks a remembered name, and while the door is not
   * published. The sheet draws it and decides nothing from it.
   */
  nameProgress: PocketNameProgress | null;
  /** The routes this build has, so the sheet can say what it answers. */
  routes: readonly PocketRouteId[];
  /** This build's routes a person allowed, in the table's order: what the door answers (Phase 333.12). */
  routesAllowed: readonly PocketRouteId[];
  /** This build's routes a person has not allowed yet, while an agreement is on record; empty otherwise (Phase 333.12). */
  routesWaiting: readonly PocketRouteId[];
  /**
   * This build's routes the confirm block's Allow agrees to answer: the
   * PROPOSAL's ({@link confirmLines}), in the table's order (Phase 333.12's
   * fix round). The honesty sentence beside Allow is composed over these, so
   * it says what that Allow grants and never only what the door answers
   * before it. With an agreement on record and nothing waiting, they are
   * {@link routesAllowed}; with none on record, this build's whole table.
   */
  routesOffered: readonly PocketRouteId[];
  /**
   * Whether Tortie tells the paired phones through Apple when a session starts
   * waiting (Phase 314). A CONFIRMED field of the door's hash, off until a
   * person turns it on and confirms, so turning it on asks again.
   */
  pushAlerts: boolean;
  /**
   * The id of the Apple push key Tortie keeps for the phone app, ten capital
   * letters or digits, or null when none is kept or it has not been read yet
   * (Phase 316.5). PUBLIC: it is the `kid` of every provider token Apple is
   * sent, and the key itself never leaves main. Not a hashed field.
   */
  pushKeyId: string | null;
  /**
   * The push's standing sentence (`@shared/push-copy`), or null while alerts
   * are not armed or nothing went wrong (Phase 316.5). Drawn under the switch.
   */
  pushSentence: string | null;
}

/**
 * What choosing the Apple push key came to (Phase 316.5). A cancelled panel is
 * `{ kept: false, refusal: null }`; a file that could not be kept names why in
 * one sentence and nothing was changed.
 */
export interface PocketPushKeyResult {
  kept: boolean;
  refusal: string | null;
}

/**
 * The switch a person presses (Phase 316): `pocket:setDoor` and
 * `pocket:setPushAlerts` take it. Turning either one ON moves a confirmed
 * field, so the sheet draws the confirm lines and nothing opens or sends until
 * the person confirms them.
 */
export interface PocketSwitchInput {
  on: boolean;
}

/** The QR and the words beside it, handed to the sheet when a window opens. */
export interface PocketPairingOffer {
  /**
   * The bytes the QR encodes, `v: 3` since Phase 330. It carries the door's
   * public name and public port, the fingerprint of the door's PUBLIC KEY
   * (which survives the certificate's renewal), Tortie's two public keys, a
   * one-shot secret that dies with the window, and the deadline. There is no
   * tailnet key and no address: the phone never joins the tailnet.
   *
   * IT IS NOT A BEARER TOKEN FOR THIS DOOR. Nothing in it is accepted on any
   * route but `POST /pair`, nothing in it survives the window, and holding it
   * grants no read: a phone that uses it still has to be allowed by the
   * person, on the Mac, last, after both screens show the same six groups.
   */
  payload: string;
  /** Epoch ms the window shuts. A few minutes. */
  expiresAt: number;
}

/** What the pairing window is doing. */
export type PocketPairingState =
  /** No window is open. */
  | 'idle'
  /** A window is open and no phone has presented yet. */
  | 'waiting'
  /** A phone presented. The person is being asked to match and allow. */
  | 'presented'
  /** The person allowed it. */
  | 'allowed'
  /** The window shut with nothing allowed. */
  | 'expired';

/** The pairing window, as the sheet draws it. */
export interface PocketPairingView {
  state: PocketPairingState;
  expiresAt: number | null;
  /** The phone's own label, when one has presented. */
  label: string | null;
  /** The short fingerprint BOTH screens show, which the person matches. */
  fingerprint: string | null;
  /**
   * The lines the person is being asked to agree to, exactly the hashed facts.
   * Empty until a phone has presented.
   */
  lines: readonly string[];
  /** The hash the sheet was drawn from. Null until a phone has presented. */
  hash: string | null;
  /** The sentence the sheet must carry. */
  warning: string;
}

/** The person's press. The acknowledgement is supplied in main, never here. */
export interface PocketAllowInput {
  /** The lines the person actually read. */
  linesRead: readonly string[];
  /** The hash the sheet was drawn from. */
  hashRead: string;
}

/** What the allow did. */
export interface PocketAllowResult {
  allowed: boolean;
  /** One sentence when it was refused. Null when it was allowed. */
  refusal: string | null;
  status: PocketStatus;
}

// ---------------------------------------------------------------------------
// The sentences the surface must carry
// ---------------------------------------------------------------------------

/**
 * What this door is, said before a person turns it on.
 *
 * It is drawn beside the hashed facts rather than being one of them, exactly as
 * `MACHINE_CONFIRM_WARNING` is, so the words can be corrected without moving
 * any hash and without invalidating any record.
 */
export const POCKET_CONFIRM_WARNING =
  'This lets a phone you allow ask this Mac what your sessions are doing, ' +
  'over the internet. It reads your session names, your project names ' +
  'and what your agents are saying.';

/**
 * What the door can and cannot do, said on its own face (renamed from
 * `POCKET_READ_ONLY_HONESTY` by Phase 317, whose write route made the old
 * name false in code and its sentence false on screen; rewritten by Phase 318,
 * whose two writes made "Nothing on it can type into a session" false).
 *
 * IT NAMES NO FACE ID, TOUCH ID OR PASSCODE, on purpose (build/p317/SPEC.md
 * D13, D19): the Mac cannot verify any of them, and any holder of the phone's
 * keys can sign a write without one, so the Mac's own sheet does not say it.
 * The phone app says it where it is true, on the phone (End alone, his ruling
 * "Only for End"). It names the three writes in the words the confirm line
 * uses (build/p318/SPEC.md D28).
 *
 * REWRITTEN BY PHASE 337 (build/p337/SPEC.md D35): once a phone can type into
 * a shell, "It can change nothing else on this Mac" is false, so the sentence
 * says what the Screen and its keys let a phone do. It says "what any
 * session's screen SHOWS" because the Screen is not redacted (D41): it is the
 * session's own screen, whatever a terminal shows.
 *
 * REWRITTEN BY PHASE 337.1 (build/p3371/SPEC.md D35): the phone names the
 * Screen Terminal now (his ruling, "named Terminal in the app"), and it can
 * scroll back through what a session printed, which his Phase 316 ruling
 * refused until then; so the sentence says the phone sees what a session's
 * terminal shows AND WHAT IT PRINTED BEFORE. No write clause moved.
 */
export const POCKET_DOOR_HONESTY =
  'A phone you allow can see what any session’s terminal shows and what it printed before, ' +
  'type into it as you would at this Mac, answer a numbered question, send a session one message and end a session.';

/**
 * What each route a later phase adds lets a phone do, in the words the
 * honesty sentence says it (Phase 333.12, build/p33312/SPEC.md D13). Keyed by
 * every route that is NOT one of {@link LEGACY_ALLOWED_ROUTES}, so a phase that
 * adds a route cannot compile until it writes its clause here, and the clause
 * is said only once a person has allowed that route.
 *
 * PHASE 346 (build/p346/SPEC.md D3): `start`, in the words its Allow line
 * says it (`WRITE_CLAUSES.start` in src/main/pocket/pairing.ts and the route
 * ledger's row). No word names Face ID: the Mac cannot verify it. PHASE 348
 * (build/p348/SPEC.md D32): `remove` and `paste` the same way, after it.
 * PHASE 349 (build/p349/SPEC.md D10): `rename` the same way, after paste.
 */
const POCKET_HONESTY_ADDED: Readonly<Record<Exclude<PocketRouteId, LegacyAllowedRouteId>, string>> = Object.freeze({
  start: 'start a session in a project open in Tortie, on this Mac or another machine',
  // PHASE 348 (build/p348/SPEC.md D32): Remove and paste, in the words their
  // Allow lines say them. Paste says "on this Mac" because a far paste is
  // refused in this phase (D22), and a clause never widens under its id.
  remove: 'remove a session that has ended',
  paste: 'paste text into a session on this Mac',
  // PHASE 349 (build/p349/SPEC.md D10): Rename, in the words its Allow line
  // says it, after paste.
  rename: 'rename a session'
});

/**
 * The door's honesty sentence over a set of routes (Phase 333.12, D13):
 * {@link POCKET_DOOR_HONESTY} byte for byte for the eleven, and, for a route in
 * the set with a clause above, `It can also <clauses>.` after it, the clauses
 * in the table's key order and joined as the Allow line joins its own (commas,
 * and ` and ` before the last). {@link POCKET_DOOR_HONESTY} stays a literal,
 * because the gates and probes read it as one. Pure.
 *
 * THE SHEET HANDS IT `routesOffered` (Phase 333.12's fix round): the routes
 * the Allow beside the sentence agrees to, which are the routes a person has
 * allowed once that Allow is pressed. Composed over the routes already
 * allowed, the warning beside Allow would leave out the very route that Allow
 * grants, at a first setup and while a route waits.
 */
export function pocketDoorHonesty(allowed: readonly string[]): string {
  const added: Readonly<Record<string, string>> = POCKET_HONESTY_ADDED;
  const clauses: string[] = [];
  for (const id of Object.keys(added)) {
    const clause = added[id];
    if (clause !== undefined && allowed.includes(id)) clauses.push(clause);
  }
  const last = clauses[clauses.length - 1];
  if (last === undefined) return POCKET_DOOR_HONESTY;
  const list = clauses.length === 1 ? last : `${clauses.slice(0, -1).join(', ')} and ${last}`;
  return `${POCKET_DOOR_HONESTY} It can also ${list}.`;
}

/**
 * `pocket:confirmDoor`'s refusal when the agreement was recorded and the
 * routes it allowed could not be saved (Phase 333.12, D9a). The door then
 * reads as changed and closes, so it says so. Never drawn on a happy path.
 */
export const POCKET_ALLOWED_NOT_SAVED = 'Tortie could not save what you allowed, so the door will not answer until you allow it again.';

// ---------------------------------------------------------------------------
// The confirm block's face (Phase 333.12.1)
// ---------------------------------------------------------------------------
//
// His ruling of 2026-10-15 ("ok i like your proposed design, ship it"),
// replacing his ruling 2 of Phase 333.1: the confirm block in Settings then
// Phone says each fact once, in a few labelled rows, and every hashed line is
// behind Details, byte for byte (build/p333121/SPEC.md §1, §3). MAIN composes
// the face from the one proposal the lines and the hash come from (D1), and
// the composer's input names only the five facts the face may say (D2), so the
// tailnet, start-with-Tortie, the route ids, each key and each alert address
// can only ever be read in Details.

/** The face's four rows, in the order they are drawn (D3). */
export type PocketFaceRowKey = 'reach' | 'can' | 'phones' | 'alerts';

/** One labelled row of the face: a label and the one value beside it. */
export interface PocketFaceRow {
  readonly key: PocketFaceRowKey;
  readonly label: string;
  readonly value: string;
}

/** A route that waits for this Allow, as the face names it (D7). */
export interface PocketFaceNew {
  readonly id: PocketRouteId;
  /** `New: <title>`, or `New: <id>` when the route has no row in {@link POCKET_NEW_ROUTE_WORDS}. */
  readonly title: string;
  /** Its one sentence, or null when it has no row. */
  readonly sentence: string | null;
}

/**
 * What the sheet draws above Allow (D1, D6): the four rows for a first setup,
 * a moved field or an unread agreement, none while the agreement on record
 * holds; then every waiting route.
 */
export interface PocketConfirmFace {
  readonly rows: readonly PocketFaceRow[];
  readonly added: readonly PocketFaceNew[];
}

/**
 * THE FIVE FACTS THE FACE MAY SAY, AND NO OTHER (D2). `PocketExecutionFields`
 * is assignable to it, so main hands the proposal itself; a hashed fact this
 * type does not name cannot reach the face and is named in Details alone.
 */
export interface PocketFaceFacts {
  readonly funnelProgram: string;
  readonly publicName: string;
  readonly publicPort: number;
  readonly phones: readonly { readonly id: string; readonly label: string }[];
  readonly pushAlerts: boolean;
}

/** A waiting route's words on the face (D7). */
export interface PocketNewRouteWords {
  readonly title: string;
  readonly sentence: string;
}

/**
 * The waiting routes' words, keyed by the routes that CAN wait: every route
 * that is not one of {@link LEGACY_ALLOWED_ROUTES} (D7).
 */
export type PocketNewRouteTable = Readonly<Partial<Record<Exclude<PocketRouteId, LegacyAllowedRouteId>, PocketNewRouteWords>>>;

/** The first row's label. */
export const POCKET_FACE_REACH = 'Reachable at';
/** The second row's label. */
export const POCKET_FACE_CAN = 'Your phone can';
/** The third row's label. */
export const POCKET_FACE_PHONES = 'Phones';
/** The fourth row's label. */
export const POCKET_FACE_ALERTS = 'Alerts';
/** `Phones` with no phone allowed. */
export const POCKET_FACE_NO_PHONE = 'none yet';
/** `Your phone can` with no clause. Unreachable while the eleven are always allowed. */
export const POCKET_FACE_CAN_NOTHING = 'do nothing';
/** `Alerts` while the push is on: what goes through Apple, and what never does. */
export const POCKET_FACE_ALERTS_ON = 'through Apple, never what an agent asks';
/** `Alerts` while the push is off. */
export const POCKET_FACE_ALERTS_OFF = 'off';
/** The waiting route's lead word: `New: <title or id>`. */
export const POCKET_FACE_NEW = 'New';

/**
 * WHAT EACH ROUTE LETS A PHONE DO, ON THE FACE (D5): the six reads say one
 * clause, each write its own, and `pair` none. Keyed by EVERY route, so a
 * phase that adds a route cannot compile until it writes the face's words, as
 * `POCKET_HONESTY_ADDED` and `WRITE_CLAUSES` already make it write theirs. The
 * composer says each clause once, in this key order, joined by `, `.
 * `WRITE_CLAUSES` (src/main/pocket/pairing.ts) stays main's and Details': an
 * id's clause is its meaning there, and these are shorter.
 */
export const POCKET_FACE_CLAUSES: Readonly<Record<PocketRouteId, string | null>> = Object.freeze({
  blocked: 'see your sessions',
  session: 'see your sessions',
  turns: 'see your sessions',
  sessions: 'see your sessions',
  screen: 'see your sessions',
  scrollback: 'see your sessions',
  keys: 'type into them',
  choose: 'answer questions',
  say: 'send a message',
  end: 'end a session',
  pair: null,
  // PHASE 346 (build/p346/SPEC.md D3): the face's short words for Start.
  start: 'start sessions',
  // PHASE 348 (build/p348/SPEC.md D32): Remove's and paste's.
  remove: 'remove ended sessions',
  paste: 'paste into a session',
  // PHASE 349 (build/p349/SPEC.md D10): Rename's.
  rename: 'rename sessions'
});

/**
 * A WAITING ROUTE'S TITLE AND SENTENCE (D7). ADD-ONLY: a row is never edited
 * or removed, only added, and only for a route that can wait (the type holds
 * it to the routes that are not one of {@link LEGACY_ALLOWED_ROUTES}). A
 * waiting route with no row is drawn `New: <its id>`, never left off.
 *
 * PHASE 346 (build/p346/SPEC.md D3) adds Start's row. 333.12.1 D7 had drafted
 * `Your phone could start Claude Code or Codex in a project here.`; his
 * answers 6 and 8 (any installed agent, remote projects too) made that false,
 * so the sentence says what is true. PHASE 348 (build/p348/SPEC.md D32) adds
 * Remove's and paste's rows; one Allow serves both, because its proposal is
 * the allowed set with this build's routes added. PHASE 349
 * (build/p349/SPEC.md D10, D13) adds Rename's row, which waits for an Allow of
 * its own on every Mac that allowed 348's two.
 */
export const POCKET_NEW_ROUTE_WORDS: PocketNewRouteTable = Object.freeze({
  start: {
    title: 'start sessions from your phone',
    sentence: 'An agent installed where the project is, with your launch defaults.'
  },
  // PHASE 348 (build/p348/SPEC.md D32): Remove's and paste's rows, added.
  remove: {
    title: 'remove sessions from your phone',
    sentence: 'An ended session moves to Past Sessions on this Mac, where you can restore it.'
  },
  paste: {
    title: 'paste into sessions from your phone',
    sentence: 'It lands as a paste at this Mac does, with no Return added.'
  },
  // PHASE 349 (build/p349/SPEC.md D10, D13): Rename's row, added. 0.113.0
  // shipped 348's two routes without it, so it waits for an Allow of its own.
  rename: {
    title: 'rename sessions from your phone',
    sentence: 'Name a session as you start it, or rename one later.'
  }
});

/** The program as the face names it (D4): the app's name under /Applications, else the whole path. */
export function pocketFaceProgram(path: string): string {
  const app = /^\/Applications\/([^/]+)\.app\/Contents\/MacOS\/[^/]+$/.exec(path);
  return app === null ? path : (app[1] ?? path);
}

/**
 * THE FACE (D1 to D8), composed by main in `status()` from the proposal the
 * lines and the hash come from, `routesOffered`, `routesWaiting` and the
 * gate's state. Pure: no clock, no import, nothing localized. `words` is for
 * the tests; main passes four arguments.
 *
 * - The waiting routes are `New: <title>` and their sentence, or `New: <id>`
 *   and no sentence, in the order handed in (D7), on both faces (D8).
 * - `confirmed`: no rows, because every fact but the waiting routes is what
 *   the person already allowed (D6).
 * - Otherwise four rows: where the door is reached and by which program (D4),
 *   what an allowed phone can do over the offered routes less the waiting
 *   ones, each clause once (D5), the phones' labels in id order, and alerts.
 */
export function pocketConfirmFace(
  facts: PocketFaceFacts,
  offered: readonly PocketRouteId[],
  waiting: readonly PocketRouteId[],
  state: PocketStatus['confirmState'],
  words: PocketNewRouteTable = POCKET_NEW_ROUTE_WORDS
): PocketConfirmFace {
  const table: Readonly<Record<string, PocketNewRouteWords | undefined>> = words;
  const added = waiting.map((id) => {
    const row = table[id];
    return { id, title: `${POCKET_FACE_NEW}: ${row?.title ?? id}`, sentence: row?.sentence ?? null };
  });
  if (state === 'confirmed') return { rows: [], added };
  const clauses: Readonly<Record<string, string | null | undefined>> = POCKET_FACE_CLAUSES;
  const can: string[] = [];
  for (const id of Object.keys(clauses)) {
    const clause = clauses[id];
    if (clause === null || clause === undefined || can.includes(clause)) continue;
    if (!offered.some((r) => r === id) || waiting.some((r) => r === id)) continue;
    can.push(clause);
  }
  const program = pocketFaceProgram(facts.funnelProgram);
  const labels = [...facts.phones].sort((a, b) => (a.id < b.id ? -1 : 1)).map((p) => p.label);
  return {
    rows: [
      { key: 'reach', label: POCKET_FACE_REACH, value: `${facts.publicName}:${String(facts.publicPort)}${program === '' ? '' : `, by ${program}`}` },
      { key: 'can', label: POCKET_FACE_CAN, value: can.length === 0 ? POCKET_FACE_CAN_NOTHING : can.join(', ') },
      { key: 'phones', label: POCKET_FACE_PHONES, value: labels.length === 0 ? POCKET_FACE_NO_PHONE : labels.join(', ') },
      { key: 'alerts', label: POCKET_FACE_ALERTS, value: facts.pushAlerts ? POCKET_FACE_ALERTS_ON : POCKET_FACE_ALERTS_OFF }
    ],
    added
  };
}

/**
 * How the phone reaches this Mac (rewritten in Phase 330, research 132 Route
 * 1). Settings then Phone draws it as its caption.
 *
 * The phone never joins the tailnet and needs no Tailscale app: the Mac's own
 * Tailscale publishes the door at its public name through Funnel, raw TCP, so
 * TLS still ends inside Tortie under the key the code pins, and the door
 * admits only a connection whose client key is a paired phone's.
 */
export const POCKET_REACH_HONESTY =
  'Your phone reaches this Mac through Tailscale Funnel. Only a phone you ' +
  'pair gets an answer.';

/**
 * The standing right his approval grants (research 132 §7; his measurement
 * M1). Approving Funnel adds the `funnel` attribute for his tailnet, not for
 * this Mac, and nothing Tortie does can take it back. Drawn beside the lines
 * only when the last read found this Mac without Funnel's capabilities.
 */
export const POCKET_FUNNEL_RIGHT_WARNING =
  'Approving Funnel lets any device signed in to your tailnet publish to the ' +
  'internet, not only this Mac.';

/**
 * Drawn while the Funnel child waits on Tailscale's approval page. ONCE since
 * Phase 333.1 (D14): approving adds the `funnel` attribute for the tailnet
 * (research 132 §7.6), so it is never asked again on this tailnet.
 */
export const POCKET_FUNNEL_APPROVAL = 'Tailscale needs your OK, once.';

/**
 * The switch row's one caption (Phase 333.1, D1, D14). It never changes, so a
 * person reads what each side needs before anything is pressed.
 */
export const POCKET_SETUP_LINE = 'Your iPhone needs only the Tortie app. This Mac needs Tailscale (free).';

/** Step 1 while Tailscale is not running (Phase 333.1, D14): a return checks again by itself. */
export const POCKET_TURN_ON_LINE = 'Turn it on, then come back.';

/** Step 1 while Tailscale is signed out (Phase 333.1, D14). */
export const POCKET_SIGN_IN_LINE = 'Sign in, then come back.';

/**
 * Step 1's two lines where coming back to the window would check nothing
 * (Phase 333.1's fix round): main's `rechecks` is false, most often because a
 * restart is armed and the restart, not a return, publishes the door again.
 * They promise no return; step 2 says Tortie is trying again, and a refusal a
 * return does not check has Try again beside it.
 */
export const POCKET_TURN_ON = 'Turn it on.';
export const POCKET_SIGN_IN = 'Sign in.';

/**
 * Step 2 when a start refused `not-approved` (Phase 333.1, D6, D14): Tailscale
 * did not wait, which is what a person who is not their tailnet's admin meets.
 * Copy link sits beside it only when main holds a link it would open.
 */
export const POCKET_ASK_ADMIN = 'Ask your Tailscale admin to approve Funnel.';

/** Under the name check's progress, drawn for exactly as long as it is (Phase 333.1, D14). */
export const POCKET_NAME_WAIT_NOTE = 'This can take several minutes. You can leave this open or come back later.';

/**
 * Drawn when the approval page is not one Tortie opens (not `https:` on
 * `login.tailscale.com`). The URL follows it as selectable text, never a link.
 */
export const POCKET_FUNNEL_APPROVAL_ELSEWHERE =
  'Tailscale asked for approval at a page Tortie does not open. Approve it ' +
  'there, then try again:';

/** Drawn while Tortie starts the Funnel child again after it stopped. */
export const POCKET_FUNNEL_RESTARTING =
  'Tailscale stopped publishing the door. Tortie is trying again.';

/**
 * Every way publishing the door through Tailscale can be refused (Phase 330,
 * build/p330/SPEC.md §4.2). A WORD, and the sentence below it is what a
 * person reads.
 */
export type PocketFunnelRefusal =
  | 'no-tailscale'
  | 'override-unusable'
  | 'not-running'
  | 'signed-out'
  | 'no-name'
  | 'unreadable'
  | 'ports-taken'
  | 'port-taken'
  | 'not-approved'
  | 'shields-up'
  | 'funnel-ports'
  | 'approval-timeout'
  | 'busy'
  | 'failed';

/**
 * One sentence per refusal. `PORT` in `port-taken` is replaced by
 * {@link pocketFunnelSentence}, the one composer, so no surface spells the
 * sentence twice. Just enough words: each says what is true and the one thing
 * a person can do.
 */
export const POCKET_FUNNEL_SENTENCES: Readonly<Record<PocketFunnelRefusal, string>> = {
  'no-tailscale':
    'Tortie found no Tailscale program on this Mac. Install Tailscale and sign in, then try again.',
  'override-unusable':
    'GMUX_TAILSCALE_BIN does not name a program Tortie can run, so Tortie published nothing.',
  'not-running': 'Tailscale is not running on this Mac. Open Tailscale, then try again.',
  'signed-out': 'Tailscale on this Mac is signed out. Sign in, then try again.',
  'no-name':
    'Tailscale has not given this Mac a name, so there is nothing for a phone to reach. Turn on MagicDNS for your tailnet, then try again.',
  unreadable: 'Tortie could not read what Tailscale answered, so it published nothing.',
  'ports-taken':
    'Tailscale on this Mac already uses ports 8443 and 10000, so Tortie has no port to publish on.',
  'port-taken':
    'Tailscale on this Mac already uses port PORT for something else. Tortie will not take it over.',
  'not-approved': 'Tailscale did not turn Funnel on. An admin of your tailnet must approve it.',
  'shields-up':
    'Tailscale is set to refuse incoming connections on this Mac. Allow incoming connections in Tailscale, then try again.',
  'funnel-ports':
    'Your tailnet’s policy does not allow Funnel on the ports Tortie needs. An admin can allow ports 443, 8443 and 10000.',
  'approval-timeout': 'Tailscale’s approval did not arrive, so Tortie published nothing.',
  busy: 'Tailscale was changing its settings at the same moment. Try again.',
  failed: 'Tailscale did not publish the door. Nothing was published.'
};

/** The one composer of a refusal's sentence. `port` fills `port-taken`'s PORT. */
export function pocketFunnelSentence(reason: PocketFunnelRefusal, port: number): string {
  const sentence = POCKET_FUNNEL_SENTENCES[reason];
  return reason === 'port-taken' ? sentence.replace('PORT', String(port)) : sentence;
}

/**
 * What the sheet says while pairing waits on the Mac's public name (Phase 332,
 * build/p332/SPEC.md §4.11). `checking` is drawn under Pair a phone in place of
 * the button, and is the first half of `pocket:beginPairing`'s refusal;
 * `unreadable` is drawn above Pair when pairing opened without the name
 * answering: a round that could not be read, or a no that lasted.
 */
export const POCKET_NAME_SENTENCES: Readonly<Record<'checking' | 'unreadable', string>> = {
  checking: 'Pair opens once your Mac’s name is on the internet, which can take a few minutes.',
  unreadable: 'Tortie could not confirm your Mac’s name, so a first scan may fail.'
};

/**
 * The round rule, said on the hover of the Pair card's quiet line while the
 * name is checked (Phase 332.1). Main's rule (`roundVerdictOf`,
 * src/main/pocket/public-name.ts): a round confirms when a server answered the
 * record and none said the name is missing.
 */
export const POCKET_NAME_ROUND_RULE = 'Pair opens when a round finds your Mac’s name and no server says it is missing.';

/**
 * THE AGE NOTE, EMPTY SINCE PHASE 348 (build/p348/SPEC.md §4.4, D14; his words
 * of 2026-10-18: "really weird and confusing").
 *
 * Phase 314 wrote here a sentence about how a wait's age can be off: the poll
 * that stamps a wait does not run while this Mac sleeps or while Tortie is not
 * running, so a wait that began then is timed from when it was first seen.
 * That stays true, and ⌘J draws the same ages with no note. The KEY stays on
 * `/v1/blocked` and `/v1/sessions` (`ageNote`) only because the launch phone
 * and build 11 require it (`gate:onlyadd` A3); no client draws it since Phase
 * 348: build 12 decodes it and draws `read <time>` alone, and build 11 and the
 * launch build draw no sentence for the empty one (§2.6 measured what build 11
 * draws). Its name and its single quotes stay, because build/probe-p313.mjs
 * and build/p3333/sample.mjs read it by that spelling.
 */
export const POCKET_AGE_HONESTY = '';

// ---------------------------------------------------------------------------
// The channels
// ---------------------------------------------------------------------------

/**
 * Settings then Phone, and nothing else, reaches these.
 *
 * `pocket:setDoor`, `pocket:setPushAlerts`, `pocket:removePhone`,
 * `pocket:confirmDoor`, `pocket:forgetDoor`, `pocket:choosePushKey` and
 * `pocket:forgetPushKey` DO change
 * state, and `pocket:openApproval` opens one page in the browser; that is not
 * a contradiction of the door's narrow writes: they are the RENDERER's
 * channels, reached by a person pressing a button in Tortie on this Mac. The
 * door's own route table holds none of them, and its one write (Phase 317) is
 * `end` and nothing else.
 *
 * Phase 333.1 adds two. `pocket:recheck` is the window coming back to the
 * front: it reads Tailscale only while `rechecks` holds, counts no press and
 * is never a timer. On fields the person allowed it starts the door exactly as
 * launch does; on fields nobody has allowed, in the run whose press began the
 * setup, it reads them and draws the lines, choosing a port only when none is
 * stored, and starts nothing. `pocket:setupAction` is one setup press, one
 * closed word, acted on only when `setupActions` lists it: Tailscale's
 * download page, the Tailscale app, or the admin's approval link copied.
 * Neither takes a URL or a path from the renderer.
 */
export interface PocketInvokeChannelMap {
  /** Everything the sheet draws. Reads the record; binds nothing. */
  'pocket:status': { req: []; res: PocketStatus };
  /**
   * Turn the door on or off (Phase 316). On writes `enabled` and
   * `bindAtLaunch` together and queues ONE read of Tailscale (Phase 330),
   * which chooses the public port and draws the lines; nothing starts until
   * `pocket:confirmDoor`. It answers once the read is queued, with the door
   * `opening`, and the sheet follows `pocket:changed`. Off counts itself as
   * the last press, ends a start that is waiting on Tailscale's approval, and
   * closes the door: the Funnel child first, then the door process.
   */
  'pocket:setDoor': { req: [input: PocketSwitchInput]; res: PocketStatus };
  /**
   * Turn the alerts through Apple on or off (Phase 314's switch, reached from
   * the sheet in Phase 316). A hashed field: on asks again before anything is
   * sent, off stops at once.
   */
  'pocket:setPushAlerts': { req: [input: PocketSwitchInput]; res: PocketStatus };
  /**
   * Open a pairing window of a few minutes and answer the QR. Refused unless
   * the door is listening AND Tailscale still publishes it (read back before
   * the window opens, Phase 330), and the Mac's name answers (Phase 332), so
   * the QR always carries a key to pin and a name that reaches it. It takes
   * nothing: there is no key to paste.
   */
  'pocket:beginPairing': { req: []; res: PocketPairingOffer };
  /** Shut the window now. Whatever presented is dropped. */
  'pocket:cancelPairing': { req: []; res: PocketPairingView };
  /** What the window is doing, including the fingerprint to match. */
  'pocket:pairingState': { req: []; res: PocketPairingView };
  /** The person's last press. Main supplies the acknowledgement. */
  'pocket:allowPhone': { req: [input: PocketAllowInput]; res: PocketAllowResult };
  /** Drop one phone. The others stand. */
  'pocket:removePhone': { req: [phoneId: string]; res: PocketStatus };
  /**
   * Allow: confirm the door's fields as the sheet drew them, and queue the
   * start. It answers once the agreement is recorded and the start queued,
   * NEVER after Tailscale's approval (Phase 330).
   */
  'pocket:confirmDoor': { req: [input: PocketAllowInput]; res: PocketAllowResult };
  /** Withdraw the agreement. The door stops answering at once. */
  'pocket:forgetDoor': { req: []; res: PocketStatus };
  /**
   * Open Tailscale's approval page in the person's browser (Phase 330). Main
   * opens ONLY the URL it holds for the start waiting on approval, and checks
   * it again first: `https:` on `login.tailscale.com`, no port, no
   * credentials. False when there is nothing it will open.
   */
  'pocket:openApproval': { req: []; res: boolean };
  /**
   * Choose the Apple push key (Phase 316.5): main opens the file panel, reads
   * the `.p8` the person picked, takes the key id from Apple's own file name
   * and keeps it sealed. Nothing of the key comes back: only whether it was
   * kept, or the one sentence saying why not.
   */
  'pocket:choosePushKey': { req: []; res: PocketPushKeyResult };
  /** Forget the kept Apple push key (Phase 316.5). Nothing is sent until one is chosen again. */
  'pocket:forgetPushKey': { req: []; res: PocketStatus };
  /** A return to the window (Phase 333.1, D9): reads only when `rechecks` holds; never a press, never a timer. */
  'pocket:recheck': { req: []; res: PocketStatus };
  /** One setup press (Phase 333.1, D12): acts only when `setupActions` lists it; false under a harness. */
  'pocket:setupAction': { req: [action: PocketSetupAction]; res: boolean };
}

/**
 * The one name of the door's event channel.
 *
 * Main broadcasts it and the preload subscribes to it, both through this
 * constant and never through the literal, which is the rule
 * src/shared/__tests__/ipc-single-bridge.test.ts reads: a channel spelled twice
 * is a channel one end can stop listening to without the other noticing.
 */
export const EVT_POCKET_CHANGED = 'pocket:changed' as const;

/** Main pushes the whole status when anything about the door moves. */
export interface PocketEventPayloadMap {
  'pocket:changed': [status: PocketStatus];
}

/** The `pocket` member of the installed bridge. */
export interface GmuxPocketExtras {
  pocket: {
    status(): Promise<PocketStatus>;
    setDoor(input: PocketSwitchInput): Promise<PocketStatus>;
    setPushAlerts(input: PocketSwitchInput): Promise<PocketStatus>;
    beginPairing(): Promise<PocketPairingOffer>;
    cancelPairing(): Promise<PocketPairingView>;
    pairingState(): Promise<PocketPairingView>;
    allowPhone(input: PocketAllowInput): Promise<PocketAllowResult>;
    removePhone(phoneId: string): Promise<PocketStatus>;
    confirmDoor(input: PocketAllowInput): Promise<PocketAllowResult>;
    forgetDoor(): Promise<PocketStatus>;
    openApproval(): Promise<boolean>;
    choosePushKey(): Promise<PocketPushKeyResult>;
    forgetPushKey(): Promise<PocketStatus>;
    recheck(): Promise<PocketStatus>;
    setupAction(action: PocketSetupAction): Promise<boolean>;
    onChanged(cb: (status: PocketStatus) => void): () => void;
  };
}

// ---------------------------------------------------------------------------
// The Screen (Phase 337, build/p337/SPEC.md §5.2)
// ---------------------------------------------------------------------------

/**
 * The 37 key names the phone may send, by tmux's own name (D17, D18), so tmux
 * encodes each for the program's current mode exactly as it encodes the same
 * key typed at the desk. Phase 337's 35 keep their order and their index, and
 * PHASE 350 (build/p350/SPEC.md D4, D6, D24) appends the two a pull sends,
 * `PPage` and `NPage`, Page Up and Page Down: a phone sends one only where the
 * picture it holds offers {@link PocketScreen.pages}, each the ONLY item of its
 * write, and tmux encodes it for the program as it lands (`ESC[5~` and `ESC[6~`
 * in every mode measured). Still no Home, End, function key, Alt or modified
 * arrow (Phase 337 §12). Read-only, and compared with `===` wherever it is
 * read; the phone's `ScreenKeyName` enum mirrors it (`conformance:ios` rule
 * ai) and the carriage's `type-key` row reads it (`conformance:machines` 103).
 *
 * `BSpace` is the one name that may share a write with text (D17): it is a
 * single `7f`, never the start of an escape sequence, so a CJK composition
 * rewrite stays one write. Every other name is the ONLY item of its write,
 * because a program reads one write as one input and `Escape` followed by
 * anything in the same read is read as Meta (`../../main/pocket/writes.ts`'s
 * `parseKeysBody` holds it).
 */
export const POCKET_SCREEN_KEY_NAMES = [
  'Escape', 'Tab', 'BTab', 'Enter', 'BSpace', 'Up', 'Down', 'Left', 'Right',
  'C-a', 'C-b', 'C-c', 'C-d', 'C-e', 'C-f', 'C-g', 'C-h', 'C-i', 'C-j', 'C-k', 'C-l', 'C-m',
  'C-n', 'C-o', 'C-p', 'C-q', 'C-r', 'C-s', 'C-t', 'C-u', 'C-v', 'C-w', 'C-x', 'C-y', 'C-z',
  'PPage', 'NPage'
] as const;
export type PocketScreenKeyName = (typeof POCKET_SCREEN_KEY_NAMES)[number];

/** The caps of one screen answer (D15). Over any one, the answer is `why: 'large'` and no rows. */
export const POCKET_SCREEN_MAX_COLS = 512;
export const POCKET_SCREEN_MAX_ROWS = 200;
export const POCKET_SCREEN_MAX_STYLES = 1_024;
export const POCKET_SCREEN_MAX_RUNS = 16_384;
export const POCKET_SCREEN_MAX_BYTES = 1_048_576;
/** The caps of one keys write (D17), read by the door's parse and the keys verb. */
export const POCKET_KEYS_MAX_ITEMS = 64;
export const POCKET_KEYS_MAX_TEXT_BYTES = 1_024;

/** One style: colours already resolved on the Mac to `#rrggbb` (D12). */
export interface PocketScreenStyle {
  /** `#rrggbb`. */
  fg: string;
  /** `#rrggbb`, or null for the ground. */
  bg: string | null;
  bold: boolean;
  dim: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
}

/** One run: text of one style, and the columns it covers. */
export interface PocketScreenRun {
  text: string;
  /** An index into {@link PocketScreen.styles}. */
  style: number;
  /** The columns the run covers, by tmux's own widths. */
  cells: number;
}

/** One session's screen as main composed it (D9, D13). */
export interface PocketScreen {
  cols: number;
  rows: number;
  cursor: { x: number; y: number; visible: boolean };
  alternate: boolean;
  /** The Mac's own terminal colours: its ground, its default ink and its cursor. */
  ground: string;
  ink: string;
  caret: string;
  styles: PocketScreenStyle[];
  /** Exactly `rows` rows; a row with nothing on it is []. */
  lines: PocketScreenRun[][];
  /** The question id now, echoed by a keys write. */
  turn: string;
  /** A numbered question is drawn, or the session waits on him. */
  asking: boolean;
  /** The window's mark while asking (12 hex), echoed by a keys write; null otherwise. */
  dialog: string | null;
  /** Keys are taken now: live, not unknown, and on another machine a live connection. */
  typable: boolean;
  /**
   * tmux's history size at this read (Phase 337.1, build/p3371/SPEC.md D3): the
   * index of the live top row in the history's index space, numbered from the
   * oldest line tmux holds (D2). NULL TOGETHER WITH {@link space}: on the
   * alternate screen, when the read's two displays did not agree, or past
   * {@link POCKET_SCROLLBACK_MAX_INDEX}. Null offers no scrollback for this one
   * picture. Required: the one composer always sets it.
   */
  depth: number | null;
  /**
   * WHICH PANE that index space belongs to (D3, §Attack B8): 12 lowercase hex,
   * a hash of the pane, so no tmux id crosses the wire. Null exactly with
   * {@link depth}.
   */
  space: string | null;
  /**
   * Whether this Mac takes a paste into this session now (Phase 348,
   * build/p348/SPEC.md D30): present, and `true`, ONLY while a person allowed
   * `paste`, the session takes keys and it runs on this Mac (a paste reaches
   * sessions on this Mac only, D22). ABSENT otherwise, and absent reads false,
   * so a Mac older than this phase, one whose Allow waits, an ended session
   * and a session on another machine draw Copy alone. The live revision does
   * not hash it: after an Allow, Paste appears at the session's next picture.
   */
  paste?: boolean;
  /**
   * THE PAGE OFFER (Phase 350, build/p350/SPEC.md D6): present, and `true`,
   * only on a picture of the alternate screen that takes keys, here and on
   * another machine, so a phone sends Page Up or Page Down (`PPage`, `NPage`)
   * only to a Mac that takes them and never over an inline picture, whose pull
   * pages the history instead. ABSENT otherwise, and absent reads false, so a
   * Mac older than this phase never receives a page. The revision already
   * moves with it (the display line names the alternate screen, and a composed
   * screen is typable), so no part is added to it.
   */
  pages?: boolean;
  /**
   * THE WRAP MARKS (Phase 348, D43 to D45): the live row indices whose line
   * goes on into the next row, ascending, each `0 <= r < rows - 1`, so Copy
   * joins a long line the terminal wrapped. A row is marked only when tmux
   * marked it wrapped AND its last column holds ink, on the main screen. ABSENT
   * means no marks, which is today's Copy; a client that cannot read it reads
   * no marks and never fails the answer.
   */
  wraps?: number[];
}

/** Why a screen answer carries no screen (D13). */
export type PocketScreenAbsence = 'ended' | 'unreachable' | 'large';

/** The answer to `GET /v1/screen`, composed field by field in main. */
export interface PocketScreenAnswer {
  sessionId: string;
  /** 12 lowercase hex (D14). */
  revision: string;
  at: number;
  /** True: `since` was current; nothing else is carried. */
  unchanged: boolean;
  /** Null exactly when {@link unchanged} or {@link why}. */
  screen: PocketScreen | null;
  why: PocketScreenAbsence | null;
  /** Main's words for {@link why}, null otherwise. */
  sentence: string | null;
}

/** One item of a keys write: text as typed, or one named key (D17). */
export type PocketKeyItem = { t: string } | { k: PocketScreenKeyName };

// ---------------------------------------------------------------------------
// The Screen's history (Phase 337.1, build/p3371/SPEC.md §5.2, D7, D8)
// ---------------------------------------------------------------------------

/** The most rows one page of history may ask for (D7): 100 and the 8 overlap rows fit. */
export const POCKET_SCROLLBACK_MAX_COUNT = 128;

/** The deepest index a page may name: the Scrollback depth setting's maximum (src/shared/settings.ts). */
export const POCKET_SCROLLBACK_MAX_INDEX = MAX_SCROLLBACK_LINES;

/** Which end of a page matters when it cannot all be sent (D11): an older page keeps its bottom, a newer one its top. */
export type PocketScrollbackKeep = 'top' | 'bottom';

/**
 * Why a page carries no rows (D8): the session is not running; it cannot be
 * reached now; the history moved under the phone's index space (a trim, a
 * clear, a rewrap, another width, the alternate screen); or main could not
 * read a steady page just now, or holds too many waiting for this session.
 */
export type PocketScrollbackAbsence = 'ended' | 'unreachable' | 'moved' | 'busy';

/** The answer to `GET /v1/scrollback`, composed field by field in main (D8). Sent whole, never streamed. */
export interface PocketScrollbackAnswer {
  sessionId: string;
  at: number;
  /** The index of rows[0] (0 = the oldest line tmux holds); null exactly with `why`. */
  from: number | null;
  /** tmux's history size and the width it is wrapped at, as this read found them; null exactly with `why`. */
  depth: number | null;
  wrap: number | null;
  /** Which pane this index space is (D3, §Attack B8): 12 lowercase hex, as `PocketScreen.space`; null exactly with `why`. */
  space: string | null;
  /** The page's own style table, colours resolved on the Mac as the live screen's (337 D12). */
  styles: PocketScreenStyle[];
  /** One entry per row, runs exactly as PocketScreen.lines; empty exactly with `why`. */
  rows: PocketScreenRun[][];
  why: PocketScrollbackAbsence | null;
  /** Main's words for {@link why}, null otherwise. */
  sentence: string | null;
  /**
   * THE WRAP MARKS of this page (Phase 348, D43): indices into {@link rows}
   * whose line goes on into the next row, ascending, each
   * `0 <= r < rows.length - 1` (the page's last row is never listed: its next
   * row is another page's). ABSENT means no marks; never present with `why`.
   */
  wraps?: number[];
}

// ---------------------------------------------------------------------------
// Phase 381: a project this Mac joined, on its phone (build/p381/SPEC.md D1)
// ---------------------------------------------------------------------------

/**
 * Phase 381 (build/p381/SPEC.md D1): the one word a phone asks for the joins
 * with, `with=shared` on `/v1/sessions` and `/v1/blocked`. A closed set of one,
 * compared by equality. A query without it is answered as it was before.
 */
export const POCKET_SESSIONS_WITH = ['shared'] as const;
export type PocketSessionsWith = (typeof POCKET_SESSIONS_WITH)[number];
