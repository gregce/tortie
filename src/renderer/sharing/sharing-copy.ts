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
 * your link before … read your Claude Code sessions of … (…).") and the
 * raise line are MAIN'S: they are the hashed facts his press records, so the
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
 */

import type { SharedLevel } from '@shared/shared-projects';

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
export const BTN_COPY = 'Copy';
export const BTN_CANCEL_INVITE = 'Cancel invite';
export const BTN_DONE = 'Done';
/**
 * The shut disclosure over the door's other lines (D42). The same word the
 * Phone page's confirm block uses for the same thing.
 */
export const DISCLOSE_DETAILS = 'Details';
/** Share and the Settings page when the phone door is not on (D6, D45, Q6). */
export const NEEDS_DOOR = 'Turn on the door in Phone first.';
export const BTN_OPEN_PHONE = 'Open Phone';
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
/** The glyph line (his "an icon say so"): Claude Code's mark stands before it. */
export const CLAUDE_ONLY = 'Claude Code sessions only';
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
/** The second and third rows; the second is the press's own word. */
export const STEP_JOIN = BTN_JOIN;
export const STEP_SESSIONS = 'Claude Code sessions';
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
