/**
 * Every word Shared Projects draws (Phase 378, build/p378/SPEC.md §5), said
 * ONCE, here, and read by every surface that draws it.
 *
 * JUST ENOUGH WORDS (CLAUDE.md's UI rule, his brief's §10). The brief counted
 * the words on each mock screen and those counts are the ceiling: 86 on the
 * three setup sheets of Sessions. `__tests__/p378-surfaces.test.tsx` (row S3)
 * counts what each surface draws at rest, from these constants, and fails a
 * surface that draws more. A new word for any of them is added here, counted
 * there, and never spelled inside a component.
 *
 * WHAT IS NOT HERE, on purpose. The share line ("Lets the first Mac that opens
 * your link before … read agent and shell sessions of … (…).", agent
 * sessions for a link made under Phase 380, Claude Code's for one made before
 * it or an Orchestrator one) and the raise line are
 * MAIN'S: they are the hashed facts his press records, so the
 * renderer draws main's bytes and composes neither (D3, D16). The five
 * sentences a bad link gets are main's too (D28), carried on the arrival's
 * `refusal`. A write's own refusal is main's `PocketWriteAnswer` sentence.
 *
 * THE CLOCK WORDS. A day is one of seven fixed English words and a time is
 * 24-hour local `HH:MM`, the same rule main's share line follows (D3), so the
 * Settings page's `Link open until Thu 16:02` and the line he read at Share
 * name the same minute the same way. Nothing here asks `Intl` or the locale.
 *
 * The file names no platform and imports nothing that runs: it is strings and
 * small pure composers, read by the main window, the Settings window and the
 * tests alike.
 *
 * PHASE 379 APPENDS ORCHESTRATOR'S WORDS (build/p379/SPEC.md §6), at the end
 * of this file, and moves none of Phase 378's: a Sessions share reads as it did
 * but for the share sheet's Mode row. His brief counted 146 words on the four
 * Orchestrator sheets, and §6 counts each surface against it;
 * `__tests__/p379-surfaces.test.tsx` (rows U1 to U7) counts what each surface
 * draws from these constants. MAIN OWNS what main composes, as it did in Phase
 * 378, and none of it is spelled here: D13's share line and D29's You give
 * line (hashed facts his and the second person's presses record), the setup
 * sheet's six rows (`src/main/sharing/setup.ts`, carried on `SharedSetupRow`),
 * the ready line (`SharedSetup.line`, main's since Phase 379.1, drawn only when
 * it is true of the session Start makes), Start's refusals
 * (`SharedStartResult.sentence`), Send keys' sentence
 * (`SharedSendKeysResult.sentence`, `src/main/sharing/keys.ts`), and the
 * folder command's answers, which agents read (`src/main/sharing/command.ts`).
 * The surfaces test reads main's spellings of those against §6 as text.
 * PHASE 379.2 adds Into's two composers beside `ROW_INTO` (build/p3792/SPEC.md
 * D10), for a home that already holds a git repository at `~/<name>`.
 *
 * PHASE 378.2 APPENDS THE CONNECTION'S THREE WORDS (build/p3782/SPEC.md D9),
 * at the end, and takes away Phase 378's two for a door that was off, which
 * sent a person to Settings, Phone: the share surfaces now turn the connection
 * on where they are. No word of the share surfaces' own names the phone page
 * (`conformance:pocket` RA3); the one sentence says the iPhone shares it.
 *
 * PHASE 379.3 ADDS THE EMPTY PAGE'S WORDS (build/p3793/SPEC.md D5), his, the
 * face he chose: `FLAVOR_LINE` directly after `FLAVOR_LABEL`, one line per mode
 * beside the share sheet's own Mode words, and the lead line, `Share a
 * Project…`, the foot line and the button's hover directly after `CLAUDE_ONLY`
 * in the Settings, Shared Projects block. `__tests__/p3793-empty-face.test.tsx`
 * (row E8) holds the face to 57 words exactly since Phase 380. `SHARE_NEEDS_LOCAL`
 * is the File menu's toast, a different sentence for a different surface.
 *
 * PHASE 380 (build/p380/SPEC.md D15 to D19): a Sessions share made from that
 * phase on reaches every launchable agent's sessions of the folder, not Claude
 * Code's alone, so the words stop saying Claude Code where it is no longer
 * true and keep it where it is. `CLAUDE_ONLY` is no longer a line at the top
 * of Settings, Shared Projects: it is the hover of Claude Code's mark on a row
 * that still reaches Claude Code alone (a Mac or link shared before Phase 380,
 * or an Orchestrator one), and the join sheet's line for an Orchestrator link.
 * `STEP_SESSIONS` is `Sessions`, with no mark, and `FLAVOR_LINE.sessions` says
 * agent sessions. The counts move with them: the join sheet 17 words, the
 * joining sheet 19, the three Sessions sheets 72, the empty face 57.
 *
 * PHASE 380.1 (build/p3801/SPEC.md D13 to D15, his "we might as well also
 * share shells like the phone"): a Sessions link made from that phase on also
 * reaches the folder's shell sessions on this Mac, so `FLAVOR_LINE.sessions`
 * says agent and shell sessions (the empty face reads 59 words, the page with
 * nothing on it 61), and `SHELLS_TOO` is the hover and accessible name of the
 * shell mark on a Settings row that reaches shells, beside `CLAUDE_ONLY`. A
 * Mac or link shared before that phase keeps its reach and its row's mark
 * (Claude Code's, or none). The share line saying `agent and shell sessions`
 * is still MAIN'S, as above; the join sheet and the joining sheet do not move,
 * because before Join this Mac cannot know what the owner's build reaches.
 * Main's line drops its `your` for that reach (its fix round), so the share
 * sheet reads 34 words before the press and 37 after it, his brief's 37, and
 * the three Sessions sheets 73.
 *
 * PHASE 383 APPENDS THE COPY CHOICE'S WORDS (build/p383/SPEC.md D9, §5), at the
 * end: the native menu's fresh copy and folder items and a copy's line under
 * its folder. They are drawn behind a press alone, so no resting face gains a
 * word and every count above stands. The sentences a choice answers with are
 * main's (`src/main/sharing/copies.ts`, D5), drawn as given.
 */

import type { SharedFlavor, SharedLevel } from '@shared/shared-projects';

// ---------------------------------------------------------------------------
// The clock (D3's rule, read by every surface below)
// ---------------------------------------------------------------------------

/** The seven day words, Sunday first, as `Date.getDay()` counts. */
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** Twelve month words, for a join older than a week. */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

const two = (n: number): string => String(n).padStart(2, '0');

/** `16:02`: 24-hour local time of an epoch ms. */
export function clockOf(at: number): string {
  const d = new Date(at);
  return `${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** `Thu 16:02`: the fixed day word and the 24-hour local time (D3). */
export function dayClockOf(at: number): string {
  const d = new Date(at);
  return `${DAYS[d.getDay()] ?? ''} ${clockOf(at)}`;
}

/** The local calendar day of an epoch ms, as a whole-day count. */
function dayNumber(at: number): number {
  const d = new Date(at);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}

/** `0:12`, `1:20`, `12:05`: how long a step has run (D34). Never negative. */
export function elapsedOf(ms: number): string {
  const whole = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(whole / 60))}:${two(whole % 60)}`;
}

// ---------------------------------------------------------------------------
// The share sheet, on his Mac (D42)
// ---------------------------------------------------------------------------

/** The sheet's title. */
export const shareTitle = (name: string): string => `Share ${name}`;
/** The one step row, drawn done, with the public name on its right. */
export const SHARE_REACHABLE = 'This Mac can be reached';
/** His press: primary, never the default button (D42). */
export const BTN_MAKE_LINK = 'Make link';
export const BTN_CANCEL = 'Cancel';
/** The read-only field that holds the link once he pressed Make link. */
export const LABEL_INVITE_LINK = 'Invite link';
/**
 * The join sheet's link field once main has read a link (Phase 379.5, his
 * report of 2026-12-06: "when i click on the link from the receiving mac, it
 * opens the dialog but doesn't paste into the URL section", and his choice,
 * "Masked link"). The link's secret never reaches this window (Phase 378 D20),
 * so the field says a link is in hand and hides the rest.
 */
export const JOIN_LINK_RECEIVED = 'tortie://join · secret hidden';
export const BTN_COPY = 'Copy';
export const BTN_CANCEL_INVITE = 'Cancel invite';
export const BTN_DONE = 'Done';
/**
 * The shut disclosure over the door's other lines (D42). The same word the
 * Phone page's confirm block uses for the same thing.
 */
export const DISCLOSE_DETAILS = 'Details';
// Phase 378's two words for a door that is off, `Turn on the door in Phone
// first.` and `Open Phone`, are gone: since Phase 378.2 the share surfaces
// turn the connection on where they are (the block at the end of this file).
/**
 * File then Share Project… with no project on this Mac in front of him. The
 * row cannot know the active tab (main builds it), so it answers rather than
 * doing nothing, as Edit's Format rows do.
 */
export const SHARE_NEEDS_LOCAL = 'Open a project on this Mac to share it.';

/**
 * The two menu rows (§9), as the renderer's menus spell them: a tab's own menu
 * and the + menu. The File menu is built in MAIN, which may not import the
 * renderer, so src/main/menu.ts spells the same two labels and the surfaces
 * test (S4) holds the two spellings equal.
 */
export const MENU_SHARE_PROJECT = 'Share Project…';
export const MENU_JOIN_SHARED_PROJECT = 'Join a Shared Project…';
/** File then Join a Shared Project… on a preload with no sharing member. */
export const JOIN_UNSUPPORTED = 'This build cannot join a shared project.';

// ---------------------------------------------------------------------------
// The notice, the Shared with section and the header mark, on his Mac
// ---------------------------------------------------------------------------

/** The join notice (D14): the Mac's own label and the project's name. */
export const joinedNotice = (label: string, name: string): string => `${label} joined ${name}.`;
/** The notice's one action, and the Settings row's button. */
export const BTN_REMOVE = 'Remove';

/** The Shared with section's heading (D44); the count is drawn beside it. */
export const SHARED_WITH = 'Shared with';
/** The chip on a Shared with row, by level. */
export const LEVEL_CHIP: Readonly<Record<SharedLevel, string>> = {
  read: 'read',
  'read-write': 'read and write'
};
/** The two levels, as the segmented control and the native menu name them. */
export const LEVEL_LABEL: Readonly<Record<SharedLevel, string>> = {
  read: 'Read',
  'read-write': 'Read and write'
};
/** The row's native menu: Remove asks first, so it carries the ellipsis. */
export const MENU_REMOVE = 'Remove…';
/** The confirmation the dock's Remove… raises. */
export const removeTitle = (label: string): string => `Remove ${label}?`;
export const removeBody = (name: string): string => `It stops reading ${name} at once.`;

/** The mark in his session's header (D40): who wrote, and when. */
export const wroteMark = (label: string, at: number): string => `${label} wrote ${clockOf(at)}`;

// ---------------------------------------------------------------------------
// Settings, Shared Projects (D45)
// ---------------------------------------------------------------------------

export const SHARED_PROJECTS_TITLE = 'Shared Projects';
/**
 * His "an icon say so". Since Phase 380 (D17, D18) the hover and accessible
 * name of Claude Code's mark on a Settings row that reaches Claude Code's
 * sessions alone, and the join sheet's line, after the mark, for an
 * Orchestrator link; never a line at the top of the page.
 */
export const CLAUDE_ONLY = 'Claude Code sessions only';
/**
 * Phase 380.1 (build/p3801/SPEC.md D13): the hover and accessible name of the
 * shell mark on a Settings row that also reaches the folder's shell sessions
 * (a Sessions share made since that phase); never a line on the resting face.
 */
export const SHELLS_TOO = 'Shell sessions too';
/**
 * Phase 379.3 (build/p3793/SPEC.md D5): the page with nothing shared and
 * nothing joined. His words, the face he chose; the two modes' lines sit
 * beside `FLAVOR_LABEL` below.
 */
export const SHARED_EMPTY_LEAD = "Let another person's Mac work on one of your projects. Nothing is shared yet.";
/** The press that lists this Mac's open projects in a native menu, then opens the share sheet. */
export const BTN_SHARE_A_PROJECT = 'Share a Project…';
export const SHARED_EMPTY_FOOT = 'Got a link from someone? Click it on this Mac and Tortie opens it.';
/** The button's hover once a press found no project open on this Mac that can be shared. */
export const SHARE_OPEN_FIRST = 'Open a project on this Mac first.';
/**
 * `Joined today at 16:02`, from the join time main keeps on disk (D11).
 * Yesterday and the six days before name their day; older joins their date.
 */
export function joinedAtLine(at: number, now: number): string {
  const days = dayNumber(now) - dayNumber(at);
  if (days <= 0) return `Joined today at ${clockOf(at)}`;
  if (days === 1) return `Joined yesterday at ${clockOf(at)}`;
  if (days < 7) return `Joined ${DAYS[new Date(at).getDay()] ?? ''} at ${clockOf(at)}`;
  const d = new Date(at);
  return `Joined ${String(d.getDate())} ${MONTHS[d.getMonth()] ?? ''} ${String(d.getFullYear())}`;
}
/** An open invite's row: the minute the link stops, as the share line said it. */
export const linkOpenUntil = (end: number): string => `Link open until ${dayClockOf(end)}`;
export const BTN_COPY_LINK = 'Copy link';
export const BTN_INVITE_MAC = 'Invite a Mac';
/** The raise confirmation's press (D16): the Phone page's own word. */
export const BTN_ALLOW = 'Allow';

/** On the Mac that joined: the group, each join's row and its two buttons. */
export const JOINED_GROUP = 'Joined';
export const joinedRow = (name: string, from: string): string => `${name} on ${from}`;
export const BTN_OPEN = 'Open';
export const BTN_LEAVE = 'Leave';

// ---------------------------------------------------------------------------
// The join sheet and the joining sheet, on the second Mac (D43, D34)
// ---------------------------------------------------------------------------

export const JOIN_TITLE = 'Join a Shared Project';
export const ROW_PROJECT = 'Project';
export const ROW_FROM = 'From';
export const ROW_YOU_GET = 'You get';
/** What a link gives, always: it never gives Read and write (D3, §3.6). */
export const YOU_GET_READ = 'Sessions, to read';
/** The press that sends: never the default, inert for a moment (D23). */
export const BTN_JOIN = 'Join';

export const joiningTitle = (name: string): string => `Joining ${name}`;
export const findingRow = (from: string): string => `Finding ${from}`;
/** Under the first row while it runs: the public name can take minutes. */
export const FIRST_TIME_NOTE = 'The first time can take a few minutes.';
/**
 * The second and third rows; the second is the press's own word. The third
 * names no agent and draws no mark since Phase 380 (D18): before the owner
 * answers, this Mac cannot know which agents the link reaches.
 */
export const STEP_JOIN = BTN_JOIN;
export const STEP_SESSIONS = 'Sessions';
/** A row not reached yet. A row running shows its time, a row done its mark. */
export const STATE_NEXT = 'next';
export const BTN_STOP = 'Stop';
export const BTN_HIDE = 'Hide';

// ---------------------------------------------------------------------------
// The strips over a shared session's pane, on the second Mac (D37, D39).
// Drawn by src/renderer/sharing/SharedStrip.tsx; said here.
// ---------------------------------------------------------------------------

export const stripReadOnly = (from: string): string => `Read only. ${from} has not let this Mac write.`;
export const STRIP_READ_WRITE = 'Read and write.';
export const stripNotAnswering = (from: string): string => `${from} is not answering.`;
/** A paste over the phone's 16,384-byte cap is refused here, before anything is sent (D38). */
export const PASTE_TOO_LONG = 'That paste is too long to send.';
/** A tab on a shared project offers no new session: they start on his Mac (D32). */
export const NO_NEW_SESSION_HERE = 'New sessions start on the Mac that shared this project.';
/** A file dragged over a shared session's pane: its paths name this Mac, so nothing is sent (D32, the integrator's). */
export const DROP_ON_SHARED = 'Files stay on this Mac';

// ===========================================================================
// PHASE 379 — Orchestrator (build/p379/SPEC.md §6). Appended; nothing above
// moves. Each block names the surface that draws it and the decision it
// comes from.
// ===========================================================================

// ---------------------------------------------------------------------------
// The share sheet's Mode and its second step row, on his Mac (D13, §6, Q10)
// ---------------------------------------------------------------------------

/**
 * The share sheet's segmented control, and Settings' label for the same fact.
 * The mode is chosen per invite on the sheet; Settings only names it (Q10).
 */
export const ROW_MODE = 'Mode';
/** The two modes, as the segments and Settings' label name them. */
export const FLAVOR_LABEL: Readonly<Record<SharedFlavor, string>> = {
  sessions: 'Sessions',
  orchestrator: 'Orchestrator'
};
/**
 * Phase 379.3 (build/p3793/SPEC.md D5): what each mode lets another person's
 * Mac do, one line each, under its label on the empty Shared Projects page.
 */
export const FLAVOR_LINE: Readonly<Record<SharedFlavor, string>> = {
  // Phase 380 (D17): a Sessions share made now reaches every agent's sessions;
  // Phase 380.1 (D13): and the folder's shell sessions on this Mac.
  sessions: 'They see your agent and shell sessions, and type into them if you allow.',
  orchestrator: 'Their Mac clones the project and runs its own orchestrator beside yours.'
};
/** The Orchestrator sheet's second step row: the project's shared folder (D2, D13). */
export const STEP_SHARED_FOLDER = 'Shared folder';
/** Its state once main made the hub and the folder at his press (D13). */
export const FOLDER_MADE = 'made';
/**
 * Its state when the link his press made was taken back because the folder
 * could not be made, and main named no reason yet (D13: main takes the link
 * back the way Cancel does). Main's own sentence, when it names one, is drawn
 * in its place.
 */
export const FOLDER_NOT_MADE = 'not made';

// ---------------------------------------------------------------------------
// The join sheet for an Orchestrator link, on the second Mac (D18, D29)
// ---------------------------------------------------------------------------

/** What an Orchestrator link gives: its sessions to read, and the shared folder. */
export const YOU_GET_ORCHESTRATOR = 'Sessions and its folder';
/**
 * The way back, said before anything is sent (THE CAP; research 148 Q4, his
 * yes): joining gives his Mac this Mac's sessions of the project, to read.
 */
export const ROW_YOU_GIVE = 'You give';
export const YOU_GIVE_READ = 'Your sessions, to read';
/** The folder the code is cloned into, named before Join (D18). */
export const ROW_INTO = 'Into';
/**
 * Phase 379.2 (build/p3792/SPEC.md D7, D10): Into when `~/<name>` already
 * holds a git repository of its own before Join, when the share's remote is
 * not known yet: that folder first, then the folder used otherwise. Two words
 * more on the resting face, in this case alone.
 */
export const intoEither = (existing: string, otherwise: string): string => `${existing} or ${otherwise}`;
/** Its hover: when the first of the two is the one used. */
export const intoExistingNote = (existing: string): string => `${existing} if it is already a clone of this project`;
/**
 * The joining sheet's word when the door served no hold to an Orchestrator
 * link: the join stands as a Sessions join, never wider (D18).
 */
export const JOINED_SESSIONS_ONLY = 'Joined for sessions only.';

// ---------------------------------------------------------------------------
// The setup, ready and rule sheets, on the second Mac (D19 to D21). Drawn by
// src/renderer/sharing/{SetupSheet,RuleSheet}.tsx; their rows are main's.
// ---------------------------------------------------------------------------

/** The setup sheet's title while a row still runs. */
export const setupTitle = (name: string): string => `Setting up ${name}`;
/** The same sheet's title once every row Start needs is done. */
export const readyTitle = (name: string): string => `${name} is ready`;
// The ready sheet's one line about the session Start makes is MAIN'S since
// Phase 379.1 (`SharedSetup.line`, src/main/sharing/setup.ts): it is drawn only
// when the person's own launch defaults make it true, so the renderer never
// spells it. Start is never refused for the Skip all permissions default, so
// the button that sent a person to Launch defaults is gone with its refusal.
export const BTN_REVIEW = 'Review';
export const BTN_LATER = 'Later';
/** The press that starts the orchestrator: never the default (D20, V2). */
export const BTN_START = 'Start';
/** The rule sheet's title (D21). The difference under it is data. */
export const ruleTitle = (mac: string): string => `${mac} changed a rule`;
export const BTN_NOT_NOW = 'Not now';
/** Records the version read by its hash, then the files (D21, refusal 8). */
export const BTN_ACCEPT = 'Accept';

// ---------------------------------------------------------------------------
// The notices (D21, D28). The joined notice is Phase 378's `joinedNotice`
// with a second action for an Orchestrator Mac; Send keys' own sentence is
// main's (`SharedSendKeysResult.sentence`).
// ---------------------------------------------------------------------------

/** The joined notice's first action for an Orchestrator Mac, and Settings' Mac row button before the first send. */
export const BTN_SEND_KEYS = 'Send keys';
/** After the first send the Mac row's button reads this; a press reads the values again (D28, Q13). */
export const BTN_SEND_AGAIN = 'Send again';
/** The `Shared with` row's native menu row for an Orchestrator Mac (§10). Title case, as a menu row is. */
export const MENU_SEND_KEYS = 'Send Keys';
/** A Remove of a Mac that was sent keys says this: Remove cannot take a key back (D28). */
export const keepsKeysNotice = (label: string): string => `${label} keeps the keys it was sent.`;
/** A pulled rules version the second person has not accepted (D21), with Review. */
export const ruleChangedNotice = (mac: string): string => `${mac} changed a rule.`;
/** A release whose name set is new (D21), with Review. */
export const newKeysNotice = (mac: string, n: number): string =>
  `${mac} sent ${String(n)} new ${n === 1 ? 'key' : 'keys'}.`;
/**
 * THE FIX ROUND (lens C): main could not make a folder's hub after his press
 * and took the link back; said whether or not the share sheet is open. Why is
 * the sheet's Shared folder line when he shares the folder again. Nine words
 * with a one-word name (§6's notices, ten at most).
 */
export const linkTakenBackNotice = (name: string): string => `Link to ${name} taken back: shared folder not made.`;

// ---------------------------------------------------------------------------
// The team section in the dock (D16, D17). Drawn by
// src/renderer/app/TeamSection.tsx; the names in it are each Mac's own records.
// ---------------------------------------------------------------------------

/** The heading over the claims, with their count beside it. */
export const TEAM_PHASES = 'Phases';
/** The release row when no Mac holds the `release` claim. */
export const NO_TRAIN = 'No train';
/** The release row when one does, with its holder's badge beside it. */
export const trainRow = (stage: string): string => `Train ${stage}`;
/** Added to the release row while the other Mac does not answer: `No train, as of 16:44`. */
export const asOfTail = (at: number): string => `, as of ${clockOf(at)}`;
/** The quiet form of the badge for this Mac's own claims. */
export const TEAM_YOU = 'you';
/** What each of the other Mac's setup steps reads as, in the team's setup row (his Mac only). */
export const SETUP_STEP_WORDS: Readonly<Record<'folder' | 'code' | 'keys' | 'ready', string>> = {
  folder: 'bringing the folder',
  code: 'cloning the code',
  keys: 'waiting for keys',
  ready: 'ready to start'
};
/** `Setting up · cloning the code 62%`: the other Mac's setup, on his Mac (D17). */
export function teamSetupLine(step: 'folder' | 'code' | 'keys' | 'ready', percent: number | null): string {
  const words = SETUP_STEP_WORDS[step];
  return percent === null ? `Setting up · ${words}` : `Setting up · ${words} ${String(percent)}%`;
}
/** State files dropped whole (D5, D16); each path and reason is on its hover. */
export const filesNotRead = (n: number): string => (n === 1 ? '1 file not read' : `${String(n)} files not read`);
/**
 * The strip over a local session's pane in an Orchestrator project on the
 * second Mac, while the hold fails (D17): takes and notes wait, and nothing
 * queues them for later (Q7).
 */
export const takesWaitStrip = (mac: string): string => `${mac} is not answering. Takes and notes wait.`;

// ---------------------------------------------------------------------------
// Settings, Shared Projects: Orchestrator's rows (D23, D28, D29, §6)
// ---------------------------------------------------------------------------

/** The builder keys row of one Orchestrator project, on his Mac. */
export const ROW_BUILDER_KEYS = 'Builder keys';
/**
 * `6 of 36 · sent to 1 Mac`: the names he chose, of the names his login shell
 * offers that both rules allow, and to how many Macs they were sealed. Before
 * any send the second half is not drawn.
 */
export function builderKeysLine(chosen: number, offered: number, sentTo: number): string {
  const head = `${String(chosen)} of ${String(offered)}`;
  if (sentTo <= 0) return head;
  return `${head} · sent to ${String(sentTo)} ${sentTo === 1 ? 'Mac' : 'Macs'}`;
}
/** Opens the shell-variable picker in its builder scope. */
export const BTN_CHOOSE = 'Choose…';
/** On the second Mac, an Orchestrator join's row before Start; `Open` after it (D19). */
export const BTN_SET_UP = 'Set up';

// ---------------------------------------------------------------------------
// The shell-variable picker in its builder scope (D23). The picker's own
// words for its field, its note and its count are env-copy.ts's.
// ---------------------------------------------------------------------------

/** The picker's title in the builder scope. */
export const builderKeysTitle = (name: string): string => `Builder keys for ${name}`;
/**
 * The cap, said on the rows that cannot be ticked once sixteen are (D24): the
 * picker's own count is said while he ticks, never first at the press.
 */
export const BUILDER_KEYS_CAP = 'Sixteen keys is the most Tortie sends.';
/** The picker's commit in the builder scope: it keeps the names ticked, so unticking one removes it. */
export const BTN_SAVE = 'Save';

// ===========================================================================
// PHASE 378.2 — the connection, turned on where you are (build/p3782/SPEC.md
// D5, D9). Appended; nothing above moves. Drawn by
// src/renderer/settings/phone/Connection.tsx alone, on the share sheet and on
// Settings, Shared Projects, while the door is off. The steps under them are
// the Phone page's own (their words are phone/steps.ts's and main's), and so
// is the confirm block, whose words stay main's because its Allow records them.
// ===========================================================================

/** Settings' row over the steps, and its switch's accessible name. */
export const CONNECTION_LABEL = 'Let other Macs reach this Mac';
/**
 * THE ONE SENTENCE (his "I want to keep Phone", mechanism 4): sharing and the
 * iPhone ride one connection, so turning it off in Phone stops sharing too.
 * Declared here once and drawn at one place in Connection.tsx, once per face.
 */
export const CONNECTION_SAME = 'Your iPhone uses the same connection.';
/** The share sheet's press while the connection is off: the Phone switch's own on press. */
export const BTN_TURN_ON = 'Turn on';

// ===========================================================================
// PHASE 382 — a Sessions share's files and history (build/p382/SPEC.md §5,
// §6.2, D26, D30, D31). Appended; nothing above moves. The share line's
// `, files and history` is MAIN'S (`filesWordsOf`, src/main/pocket/pairing.ts):
// it is the hashed fact his press records, and the sheet draws main's bytes.
// ===========================================================================

/**
 * His ruling 1: the share sheet's one checkbox, on by default, drawn under
 * Mode in Sessions mode alone, and the hover and accessible name of the mark
 * on a Settings row whose share includes the files (`span.set-shared-files`).
 */
export const FILES_AND_HISTORY = 'Files and history';
/**
 * The one band over a file of a joined project, and what ⌘S on it says (D26):
 * the files are the other Mac's, and nothing here changes them.
 */
export const sharedFilesReadOnly = (from: string): string => `Read only. These files are on ${from}.`;
/** PHASE 382's FIX ROUND: beside the band, a shared file past the cap says how much of it is drawn. */
export const sharedFileCut = (shown: number, size: number): string => `Showing the first ${shown.toLocaleString('en-US')} of ${size.toLocaleString('en-US')} bytes.`;

// ---------------------------------------------------------------------------
// Phase 383: the copy of the code an Orchestrator join uses (build/p383/SPEC.md
// D9, §5). Behind the Into row's and the Code row's press, in the NATIVE menu
// alone: no resting face gains a word. The four sentences a choice can answer
// with are main's (`src/main/sharing/copies.ts`, D5) and are drawn as given.
// ---------------------------------------------------------------------------

/** The menu's item for a new copy, after the copies Tortie found, when a folder is free. */
export const freshCopyIn = (folder: string): string => `A fresh copy in ${folder}`;
/** The menu's last item, which opens the folder panel from main. */
export const USE_A_FOLDER_I_HAVE = 'Use a folder I already have…';
/** A copy's line under its folder when nothing in it is changed. */
export const NO_CHANGES = 'no changes';
/** A copy's changes, as git's status counts them (untracked files among them, §15 question 3). */
export const uncommittedChanges = (n: number): string => (n === 1 ? '1 uncommitted change' : `${String(n)} uncommitted changes`);
/**
 * A copy's line under its folder in the menu: its branch and its changes, each
 * left out when main could not read it (D6 answers null for a call that failed
 * or ran past its bound). Null when neither was read.
 */
export function copySublabel(branch: string | null, changes: number | null): string | null {
  const parts: string[] = [];
  if (branch !== null && branch !== '') parts.push(branch);
  if (changes !== null && Number.isInteger(changes) && changes >= 0) parts.push(changes === 0 ? NO_CHANGES : uncommittedChanges(changes));
  return parts.length === 0 ? null : parts.join(' · ');
}
