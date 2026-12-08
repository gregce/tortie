#!/usr/bin/env node
/**
 * probe:p3782 — THE PHASE 378.2 APP RUN (build/p3782/SPEC.md §8), REBASED ONTO
 * 0.120.0 AND EXTENDED BY PHASE 379.3 (build/p3793/SPEC.md §8): the Settings
 * rail draws Machines and Shared Projects in ONE group, Remote Access, under
 * Phone; with the connection off, Share Project… and Settings, Shared Projects
 * turn it on where they are, through the Phone page's own steps, Allow and
 * calls; the Phone page, every other page and the door's record are the
 * parent's; and (Phase 379.3) Settings, Shared Projects with nothing shared and
 * nothing joined draws his face, the lead line, the two modes, Share a
 * Project… and the foot line, whose press reads the open projects at the press,
 * asks for a native menu of the ones on this Mac, and opens the share sheet for
 * the one chosen. Measured in the real app, beside the parent, launch by launch.
 *
 * PHASE 379.4 MOVED THE RAIL (his answers of 2026-12-06, "move phone under the
 * Remote Access Section of the left sidebar in settings and diganostics out",
 * then "Above Remote Access"): at HEAD the rail is General to Architecture,
 * Diagnostics, then the Remote Access group holding Phone, Machines and Shared
 * Projects, which ends the rail. RAIL grades each build against its own rail
 * (0.120.0's D1 at the parent, still UNREADABLE when the parent is not that),
 * and DL reads Phone's active row inside the group at HEAD. Every page, id and
 * menu is unchanged, so every other arm holds HEAD to 0.120.0 as before.
 *
 * PHASE 380 MOVED SHARED PROJECTS' WORDS (build/p380/SPEC.md D3, D17, D18): a
 * Sessions share made now reaches every agent's sessions. At HEAD the page has
 * no glyph line under its title (a row that reaches Claude Code alone carries
 * the mark instead), the empty face's Sessions line says agent sessions (57
 * words), and the share sheet's line says agent sessions with no mark before
 * it. PAGES, EF, SP, EP and SH hold HEAD to the parent's reading with exactly
 * that taken out (`withoutTopGlyph`, `shiftedWithoutTopGlyph`, `everyAgentLine`):
 * everything that lay below the line moved up by one same amount, read from
 * HEAD and required to be up, and nothing else moved or reworded.
 *
 * PHASE 380.1 MOVED THREE OF THOSE WORDS AND ADDED ONE MARK (build/p3801/SPEC.md
 * D3, D13, §10.3): a Sessions link made now also reaches the folder's shell
 * sessions. The empty face's Sessions line says agent and shell sessions (59
 * words), the share sheet's line says agent and shell sessions with no mark
 * before it, and an open link's row carries the shell mark (hover `Shell
 * sessions too`) after its label. SH, EF and EP hold HEAD to the parent's
 * reading with exactly that put in (`everyAgentLine` swaps in the new words;
 * `withoutShellMark` takes the one mark out of HEAD's page, which EP requires
 * drawn once, on the link's row). Its app run is the verifier's.
 *
 * PHASE 382 MOVED THREE ARMS ON PURPOSE (build/p382/SPEC.md D30, D31, §10.2): a
 * Sessions share sheet draws one box, `Files and history`, ticked by default,
 * under Mode, and main's line names files and history; each draft is asked
 * with the box (`proposeShare(folder, undefined, true)`); and an open link's
 * row whose share holds them carries the files mark (`span.set-shared-files`,
 * hover `Files and history`) after its label. SH holds HEAD's door-on sheet to
 * the parent's with the box and the line's `, files and history` taken out
 * (`withoutFilesBox`, `withoutFilesWords`) and requires the box once, ticked;
 * SH's re-ask and ES's two drafts are asked with the box (`filesDraftArgs`); EP
 * takes the files mark out of HEAD's page (`withoutFilesMark`) and requires it
 * once, on the link's row, the parent none. The readings before it are kept as
 * the fixtures' `moved382`, each of which must no longer pass. EF, PAGES and SP
 * draw neither the box nor the mark and do not move. Its app run is the
 * verifier's; graders only.
 *
 * THE PARENT IS 0.120.0 (`dbafe912`). Phase 378.2's own parent (9ed740f7) is
 * gone, so the arms that graded 378.2's change (RAIL, SH, DL) now hold HEAD
 * equal to 0.120.0, which draws that change already, and their parent guards
 * read "the parent is 0.120.0". Since Phase 379.4 RAIL holds HEAD to its own
 * rail and 0.120.0 only where HEAD did not move.
 *
 * FIVE LAUNCHES, ONE AT A TIME, each through build/electron-run.mjs's
 * `withElectron` on a profile of its own (`pa-`, `ha-`, `hb-`, `hc-`, `hd-`,
 * no path a prefix of another), one scratch HOME and ZDOTDIR
 * (HISTFILE=/dev/null, SHELL=/bin/sh, no TERM_SESSION_ID or TERM_PROGRAM), a
 * short TMPDIR of the run's own, and the harness socket build/harness-socket.mjs
 * hands this file, named as every launch's `tmuxSocket` (his ruling of
 * 2026-11-02), so the helper reads his session names, read only, around each
 * launch and its teardown ends the scratch server:
 *
 *   pa  the PARENT (`P3782_PARENT_CHECKOUT`, a BUILT dbafe912, required: exit 2
 *       without it): the rail, every page with the door off, the empty page
 *       with the door off, the door-off share sheet, then the Phone page's own
 *       switch and Allow, the door-on sheet and page, the empty page with the
 *       door on, one link made (EP), and the links as the parent draws them
 *   ha  HEAD, the share path: the rail and every page, the empty face with the
 *       door off, then File → Share Project… turning the connection on in the
 *       sheet with one Allow, the empty face with the door on, the button's
 *       menu over three projects (two named alike), the pick, and one link made
 *   hb  HEAD, the Phone path: the Phone page at rest, its lines waiting and
 *       published, and the links
 *   hc  HEAD, the Settings path with Tailscale's approval: Settings, Shared
 *       Projects turning the connection on in the page
 *   hd  HEAD with no project open first (EM's none: the press finds nothing,
 *       the button turns off, a look at the window turns it on), then the
 *       folder and its shell, and a failure and the return: Tailscale stopped
 *       under the sheet's Turn on, then running again and the window looked at
 *       once
 *
 * WHAT IS REAL. The app, its windows and its door, published through the
 * Tailscale STAND-IN (build/p330/tailscale-standin.mjs behind
 * GMUX_TAILSCALE_BIN, ONE stand-in folder for every launch because the hashed
 * program path is its wrapper's; preflighted by sha256 before every launch; the
 * process table sampled every second, a real Tailscale fails the run). The name
 * check asks build/p332/dns-standin.mjs IN THIS PROCESS on 127.0.0.1, `record`
 * mode, preflighted before every launch; main's UDP is sampled with lsof and any
 * peer that is not 127.0.0.1 ends the run. Every probed registry row is hidden
 * (build/hidden-agents.mjs, every row, the checkout's own precheck asked) and
 * the app's own `agents:list` read back: nothing resolves, and the run's one
 * session is a shell in the folder `p1`, which makes `p1` the tab in front. NO
 * AGENT RUNS, NO TOKEN IS SPENT, NOTHING LEAVES THE MAC.
 *
 * WHAT IT RECORDS IN MAIN, through main's inspector (`--inspect=0`) once a
 * launch is up: every invoke of `pocket:setDoor`, `pocket:confirmDoor`,
 * `pocket:recheck`, `sharing:proposeShare`, `sharing:confirmShare`,
 * `projects:list` and `ui:popupMenu`, by the window that sent it (main or
 * Settings), with its arguments and time, and the ANSWER of `projects:list`,
 * `ui:popupMenu` and `sharing:proposeShare` (its line, Details, hash, name,
 * folder and refusal; `sharing:confirmShare`'s answer, which carries the link,
 * is never kept); every `utilityProcess.fork` (the door process is the one
 * whose module is `pocket-door.js`); and `shell.openExternal`, `openPath`,
 * `showItemInFolder` and Electron's clipboard REPLACED by recorders, so nothing
 * opens and nothing reads or writes his pasteboard. `ui:popupMenu`'s handler is
 * REPLACED by a recorder that answers the run's scripted pick (dismissed, or
 * the row of one label) and builds no menu, and `Menu.prototype.popup` is
 * replaced by a counter that opens nothing, so no native menu ever opens on his
 * screen (RUN reads it 0). The native rows (File → Share Project…, Tortie →
 * Pair a Phone…) are clicked in main, never through macOS.
 *
 * THE ARMS (build/p3782/SPEC.md §8, build/p3793/SPEC.md §8), each graded on
 * what the app drew, on main's own invoke record, on the stand-in's own log and
 * on the profile's own record file, never on a report:
 *   RAIL   pa, ha: the rail at 760 × 560 and 640 × 480 (set in main): each
 *          build's order and its one group and label (0.120.0's at the
 *          parent; Phase 379.4's at HEAD, Diagnostics above Remote Access,
 *          which holds Phone, Machines and Shared Projects and ends the
 *          rail), every row whole, the gaps, ↑ and ↓ (↓ from Shared
 *          Projects wraps to General at HEAD), HEAD's labels and glyphs the
 *          parent's, and its rows above the group and its rail's box where
 *          0.120.0 drew them
 *   PAGES  pa, ha: every page but Shared Projects with the door off, every
 *          element's rectangle and word the parent's (what moved between two
 *          parent reads a second apart masked and printed); Shared Projects'
 *          title where it was, and (Phase 380) no glyph line under it
 *   PH     pa, hb: the Phone section at rest, with its lines waiting and
 *          published (the code a first setup shows by itself cancelled first),
 *          the parent's at each
 *   SH     pa, ha: the door-off sheet, 0.120.0's; Return; Turn on; the confirm
 *          block in the sheet; one Allow; one Funnel start and one door
 *          process; the re-ask; the parent's door-on face, its line saying
 *          agent and shell sessions with no mark since Phase 380.1;
 *          Cancel
 *   REC    pa, ha, hb: the hash, lines and record file after each Allow, equal
 *          across the parent's Phone path, HEAD's share path and HEAD's Phone path
 *   SP     pa, hc: the page's connection, its switch, its Allow, Tailscale's
 *          approval (Approve in Tailscale drawn, never pressed; the stand-in
 *          approves), published, and the parent's door-on page outside the
 *          empty face but its glyph line (Phase 380), which HEAD draws there
 *   FA     hd: Tailscale stopped under Turn on, then running, one return, the
 *          confirm block in the sheet, Cancel, nothing confirmed
 *   DL     pa, hb: Pair a Phone… lands on Phone, from Shared Projects too,
 *          its active row inside the group at HEAD (Phase 379.4); Launch
 *          defaults; #machines and #shared-projects inside the group;
 *          #remote-access moves nothing
 *   EF     pa, ha: the empty page at 760 and 1200 px, door off and on: the
 *          parent's ends at the glyph line or the connection; HEAD's title
 *          where the parent drew it, no glyph line (Phase 380) and the
 *          connection as the parent drew it but higher, then exactly one face,
 *          his 59 words in order (Phase 380.1), the two modes, inside the section,
 *          its lines in --text-secondary, and the button on with no hover
 *   EM     hd (none) and ha (three projects, two named alike): the list read
 *          once at the press and never before, the menu's rows the local
 *          projects of that read in its order with the folder under the two
 *          alike, at the button's corner; none turns the button off with its
 *          hover, and a look at the window turns it on, reading nothing; a
 *          dismissed menu asks main nothing. A project on another machine or
 *          joined is notDriven in this world (no ssh, no second Mac): printed
 *   ES     ha: the pick (p2) opens the share sheet over the Settings page with
 *          one proposeShare of p2's folder alone; File → Share Project… on p2
 *          asks the same; the two drafts' line and Details equal, each hash its
 *          own (a draft names a fresh invite, build/p3793/SPEC.md §0.1 item 4)
 *   EP     pa, ha: a share present (Make link pressed once, Done): the page
 *          every element, rectangle and word the parent's, the link's minute
 *          masked, but the glyph line, below which everything is one same
 *          amount higher at HEAD (Phase 380), and the shell mark on the link's
 *          row at HEAD alone (Phase 380.1), and no face at either build
 *   RUN    all: the preflights, no real Tailscale, UDP to 127.0.0.1 alone, the
 *          DNS questions, the agents held, every manifest program a shell,
 *          nothing left, the socket gone, the census, his history, the
 *          recorders, and no native menu opened
 *
 * THE WORDS IT GRADES ARE SPELLED HERE, never read from the tree, so a
 * constant that drifts is caught rather than agreed with.
 *
 * WHAT IT REFUSES TO DO. It never names his tmux server (it refuses a socket
 * that is not a `gmux-p3782` harness socket); his session names are read only
 * by the helper's own census around each launch. It never presses Approve in
 * Tailscale, Get Tailscale, Open Tailscale, Copy or Copy link, never calls
 * `pocket:setupAction` or `pocket:openApproval`, never reads the pairing code's
 * QR, never opens a native menu, never runs a real `tailscale`, never asks real
 * DNS, reads no keychain (`--use-mock-keychain`), opens no store but this run's
 * scratch profiles', signals no process of its own (the helper owns the apps,
 * the stand-in's own `endStandinProcesses` its children, each read again by
 * `ps` first), registers nothing with LaunchServices and photographs nothing.
 * PHASE 379.3 LIFTS ONE REFUSAL: it presses Make link ONCE PER BUILD (EP), in a
 * scratch profile behind the stand-ins, and never reads the link: no field's
 * value, no text of the sheet after the press (only whether it is open and its
 * buttons' words), and `sharing:confirmShare`'s answer is never kept. It reads
 * his shell history's size and modified time, under the ACCOUNT's home, and
 * nothing else of it.
 *
 * HOW LONG. About a minute and a half for every arm at both builds: 82.5 s
 * measured by the Phase 379.3 integrator on 2026-12-06 at load averages of 2.0
 * rising to 2.3, the parent's launch 39 s of it and HEAD's share launch 21 s.
 * Before Phase 379.3's arms, 60.9 s by the Phase 378.2 integrator on
 * 2026-12-04 at 4.1 falling to 2.8. Run it by its npm script's
 * two node commands with NPM_CONFIG_UPDATE_NOTIFIER=false: npm's update
 * notifier asks its registry from a fresh HOME.
 *
 * VERIFIERS ONLY: it starts Electrons. Take the orchestrator's lock, keep
 * `tmux` on this file's PATH (the helper's census runs it), and run it outside
 * the history block with HOME and ZDOTDIR in scratch.
 *
 *   npm run build && P3782_PARENT_CHECKOUT=<a BUILT dbafe912> npm run -s probe:p3782
 *   P3782_ARMS=RAIL,SH,…  the arms to run (default every arm; RUN is always read)
 *   P3782_KEEP=1         keep the scratch world for a re-derivation
 *   P3782_OUT_DIR=<dir>  where the report goes (default out/p3782)
 *   node build/p3782/probe-p3782.mjs --grader-self-test   every grader on build/p3782/fixtures/graders.json; starts nothing
 *   node build/p3782/probe-p3782.mjs --list-graders       every arm and its clauses; starts nothing
 *   node build/p3782/probe-p3782.mjs --preflight          the parent, out/, Electron, tmux and the stand-ins; starts nothing
 *
 * Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or
 * an arm could not be READ. A launch refused because an agent could have run is
 * no run, exit 2. A missing reading is UNREADABLE, never a pass and never the
 * app's failure.
 */

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { delimiter, dirname, join, resolve } from 'node:path';
import { loadavg, userInfo } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Script, createContext, runInContext } from 'node:vm';

// A STATIC import, as every probe's: gate:electron counts the scripts that reach the helper by this line
// (its usesHelper), and a dynamic import read as not reaching it. Importing the helper starts nothing.
import { withElectron, withoutDevRenderer } from '../electron-run.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE (SPEC §5, D1, D9 and §0.1)
// ---------------------------------------------------------------------------

/**
 * The parent this run is measured against: 0.120.0's code (build/p3793/SPEC.md D12). Phase 378.2's own
 * parent, 9ed740f7, is gone; 0.120.0 already draws 378.2's change, so RAIL, SH and DL hold HEAD to it.
 */
export const SNAPSHOT = 'dbafe912';
/** The words, spelled here and never read from the tree. */
export const WORDS = Object.freeze({
  group: 'Remote Access',
  connectionLabel: 'Let other Macs reach this Mac',
  same: 'Your iPhone uses the same connection.',
  turnOn: 'Turn on',
  parentNeedsDoor: 'Turn on the door in Phone first.',
  openPhone: 'Open Phone',
  phoneSwitch: 'Let my phone reach this Mac',
  stepTailscale: 'Tailscale on this Mac',
  stepPublish: 'Publish this Mac',
  installed: 'Installed',
  notRunning: 'Not running',
  turnItOnLine: 'Turn it on, then come back.',
  turnItOn: 'Turn it on.',
  readAllow: 'Read, then allow',
  waiting: 'Waiting for Tailscale',
  published: 'Published',
  approval: 'Tailscale needs your OK, once.',
  approve: 'Approve in Tailscale',
  tryAgain: 'Try again',
  allow: 'Allow',
  details: 'Details',
  cancel: 'Cancel',
  makeLink: 'Make link',
  sessions: 'Sessions',
  orchestrator: 'Orchestrator',
  reachable: 'This Mac can be reached',
  lineStart: 'Lets the first Mac that opens your link',
  share: 'Share',
  done: 'Done',
  // Phase 379.3 (build/p3793/SPEC.md §5): his face, spelled here as the charter spells them.
  emptyLead: "Let another person's Mac work on one of your projects. Nothing is shared yet.",
  // PHASE 380.1 (build/p3801/SPEC.md D13): a Sessions share made now reaches every agent's sessions and the folder's shells.
  sessionsLine: 'They see your agent and shell sessions, and type into them if you allow.',
  // PHASE 380 (D17, D18): the parent's words HEAD no longer draws at the top of Shared Projects, and the share line's.
  claudeOnly: 'Claude Code sessions only',
  claudeLineWords: 'read your Claude Code sessions of',
  // PHASE 380.1 (D3): HEAD's Sessions draft reaches shells too, so its line says agent and shell sessions.
  everyLineWords: 'read agent and shell sessions of',
  // PHASE 380.1 (D13): the hover of the mark on a row that reaches shells.
  shellsToo: 'Shell sessions too',
  orchestratorLine: 'Their Mac clones the project and runs its own orchestrator beside yours.',
  shareAProject: 'Share a Project…',
  emptyFoot: 'Got a link from someone? Click it on this Mac and Tortie opens it.',
  openFirst: 'Open a project on this Mac first.'
});
/** The share sheet's title for a project. */
export const shareTitle = (name) => `${WORDS.share} ${name}`;
/** §5's word counts with the door off, the ceiling each face is held to (the page's counted outside the empty face). */
export const WORD_CEILING = Object.freeze({ sheet: 19, page: 26 });
/** build/p3793/SPEC.md §5: the empty face's words, in the order drawn. */
export const FACE_WORDS = Object.freeze(
  [WORDS.emptyLead, WORDS.sessions, WORDS.sessionsLine, WORDS.orchestrator, WORDS.orchestratorLine, WORDS.shareAProject, WORDS.emptyFoot].join(' ').split(/\s+/)
);
/** D13: the face reads exactly this many words; 57 since Phase 380 (build/p380/SPEC.md D17), 59 since Phase 380.1 (build/p3801/SPEC.md D13), whose Sessions line says agent and shell sessions. */
export const FACE_WORD_COUNT = 59;
/** The two mode rows, in order: their hook, label and line. */
export const FACE_MODES = Object.freeze([
  { id: 'sessions', label: WORDS.sessions, line: WORDS.sessionsLine },
  { id: 'orchestrator', label: WORDS.orchestrator, line: WORDS.orchestratorLine }
]);
/** D1 (378.2): 0.120.0's rail, the parent's, in the order it is drawn: Phone above the group, Diagnostics last. */
export const D1_ORDER = Object.freeze(['General', 'Agents', 'Keyboard', 'Launch defaults', 'SpecStory', 'Appearance', 'Catch Me Up', 'Architecture', 'Phone', 'Machines', 'Shared Projects', 'Diagnostics']);
/** 0.120.0's group's rows, in order. */
export const GROUPED = Object.freeze(['Machines', 'Shared Projects']);
/**
 * PHASE 379.4 (his answers of 2026-12-06, "move phone under the Remote Access Section of the left sidebar
 * in settings and diganostics out", then "Above Remote Access"): HEAD's rail. Diagnostics is the last row
 * in no group, directly above the group, and the group, Phone first, ends the rail.
 */
export const HEAD_ORDER = Object.freeze(['General', 'Agents', 'Keyboard', 'Launch defaults', 'SpecStory', 'Appearance', 'Catch Me Up', 'Architecture', 'Diagnostics', 'Phone', 'Machines', 'Shared Projects']);
/** HEAD's group's rows, in order. */
export const HEAD_GROUPED = Object.freeze(['Phone', 'Machines', 'Shared Projects']);
/** The rows above the group's rows that HEAD draws where 0.120.0 drew them: General to Architecture. */
export const ABOVE_MOVE = Object.freeze(HEAD_ORDER.slice(0, HEAD_ORDER.indexOf('Diagnostics')));
/** Where ↓ from Shared Projects lands at HEAD: the rail's arrows wrap (`onNavKeyDown`), and Shared Projects is last. */
export const HEAD_DOWN_FROM_SHARED = HEAD_ORDER[0];
export const GROUP_ID = 'remote-access';
/** The Settings window at its own frame, at its minimum and wide (EF), outside and inside (§0.1 item 1). */
export const SIZES = Object.freeze({ own: { window: [760, 560], inner: [760, 532] }, min: { window: [640, 480], inner: [640, 452] }, wide: { window: [1200, 560], inner: [1200, 532] } });
/** EF's four readings: the door off and on, each at the window's own width and wide. */
export const EF_READS = Object.freeze([
  ['off', 'at760'],
  ['off', 'at1200'],
  ['on', 'at760'],
  ['on', 'at1200']
]);
/** The folders the run adds for EM and ES, under its HOME (build/p3793/SPEC.md §8), and the name each tab takes. */
export const EXTRA_PROJECTS = Object.freeze([
  { key: 'p2', rel: 'p2', name: 'p2' },
  { key: 'dupP1', rel: 'dup/p1', name: 'p1' }
]);
/** What EM cannot drive in this world, printed and never graded (build/p3793/SPEC.md D12). */
export const NOT_DRIVEN = Object.freeze(['a project on another machine (no ssh in this world)', 'a project this Mac joined (no second Mac in this world)']);
/** PAGES: every page but Shared Projects, by hash, and the label its section carries. */
export const PAGE_LABEL = Object.freeze({
  general: 'General',
  agents: 'Agents',
  keyboard: 'Keyboard',
  'launch-defaults': 'Launch defaults',
  specstory: 'SpecStory',
  appearance: 'Appearance',
  machines: 'Machines',
  'project-line': 'Catch Me Up',
  arch: 'Architecture',
  phone: 'Phone',
  diagnostics: 'Diagnostics'
});
export const PAGE_IDS = Object.freeze(Object.keys(PAGE_LABEL));
/** Shared Projects' section carries no aria-label; its data hook names it. */
export const SHARED_SECTION = 'shared-projects';
/** The channels main's invoke recorder counts, by window. */
export const WATCHED = Object.freeze(['pocket:setDoor', 'pocket:confirmDoor', 'pocket:recheck', 'sharing:proposeShare', 'sharing:confirmShare', 'projects:list', 'ui:popupMenu']);
/**
 * The channels whose ANSWER the recorder keeps beside the call (build/p3793/SPEC.md §8). Never
 * `sharing:confirmShare`, whose answer carries the link.
 */
export const ANSWERED = Object.freeze(['projects:list', 'ui:popupMenu', 'sharing:proposeShare']);
/** How an expression evaluated in main reaches `require` (probe:p378's). */
const LOAD = "(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";
/** The door process's module: the one `utilityProcess.fork` the door makes. */
export const DOOR_MODULE = /(?:^|\/)pocket-door\.js$/;
/** The folder the run shares, by its own name; the project's name is the folder's. */
export const PROJECT = 'p1';
export const SHELL_NAME = 'p3782-shell';
/** The REC paths, by name. */
export const PATHS = Object.freeze(['parentPhone', 'headShare', 'headPhone']);
/** The DL steps, in the order they are taken. */
export const DL_STEPS = Object.freeze(['pair1', 'sharedBefore', 'pair2', 'launch', 'machines', 'shared', 'remote']);
/** How long a moved history is waited on, starting nothing, before it is read again. */
export const HISTORY_QUIET_MS = 180_000;
/** The arms, in the order they are read. */
export const ARM_IDS = Object.freeze(['RAIL', 'PAGES', 'PH', 'SH', 'REC', 'SP', 'FA', 'DL', 'EF', 'EM', 'ES', 'EP']);

// ---------------------------------------------------------------------------
// THE READERS' PURE PARTS, injected into the page by their source text so the
// self-test runs the very function the page runs (probe:p3332's way)
// ---------------------------------------------------------------------------

/**
 * One step of an element's key: its tag, its classes sorted, then its hook
 * attributes sorted by name, each with its value (`[name=value]`, or `[name]`
 * for an empty value). Pure. build/p3332/probe-p3332.mjs's, verbatim.
 */
export function stepOf(tag, classes, data) {
  const cls = [...classes]
    .filter((c) => c !== '')
    .sort()
    .map((c) => `.${c}`)
    .join('');
  const attrs = [...data]
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([name, value]) => (value === '' ? `[${name}]` : `[${name}=${value}]`))
    .join('');
  return `${tag}${cls}${attrs}`;
}

/**
 * EVERY FINITE ANIMATION ENDS BEFORE THE READ (build/p3332/probe-p3332.mjs's,
 * verbatim, the 333.1 reverify's fix): a switch's knob slides on a transition,
 * and a reading taken mid-slide reads it where the next reading does not.
 * Answers how many polls it waited and how many it finished.
 */
export async function settleAnimations(getAnimations, sleep, now, budgetMs = 2000) {
  const ending = () =>
    getAnimations().filter((a) => {
      if (a.playState !== 'running' && a.pending !== true) return false;
      const timing = a.effect === null || a.effect === undefined ? null : a.effect.getComputedTiming();
      return timing !== null && Number.isFinite(timing.endTime);
    });
  const by = now() + budgetMs;
  let polls = 0;
  while (ending().length > 0 && now() < by) {
    polls += 1;
    await sleep(25);
  }
  let finished = 0;
  for (const a of ending()) {
    try {
      a.finish();
      finished += 1;
    } catch {
      // One that cannot finish is left as it is and counted nowhere.
    }
  }
  return { polls, finished };
}

/** A key's last step names a clock: the code's countdown or the name check's quiet line (p3332's). */
export function isClockKey(key) {
  const last = String(key).split(' > ').at(-1) ?? '';
  return /\[data-phone-(?:countdown|name-time)(?:=|\])/.test(last);
}

const RECT_KEYS = ['x', 'y', 'w', 'h'];
/** Two rectangles within half a pixel on every side. */
export const sameRect = (a, b) => a !== null && b !== null && a !== undefined && b !== undefined && RECT_KEYS.every((k) => Math.abs(a[k] - b[k]) <= 0.5);
const near = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 0.5;
/** An element's words and state, the parts compared besides its rectangle. */
const stateOf = (e) => J([e?.t ?? null, e?.b ?? null, e?.v ?? null, e?.o ?? null]);

/**
 * Two readings of one root, element by element (p3332's, with an input's value
 * and a disclosure's open state compared beside the words): whether the key sets
 * are identical, how many keys both hold, the keys whose rectangle moved more
 * than 0.5, and the keys whose words or state differ. Pure.
 */
export function compareMaps(p, h) {
  const pk = Object.keys(p?.els ?? {}).sort();
  const hk = Object.keys(h?.els ?? {}).sort();
  const both = hk.filter((k) => p.els[k] !== undefined);
  const moved = both.filter((k) => !sameRect(p.els[k].r, h.els[k].r));
  const reworded = both.filter((k) => stateOf(p.els[k]) !== stateOf(h.els[k]));
  return { keysSame: J(pk) === J(hk), compared: both.length, parentOnly: pk.filter((k) => h.els[k] === undefined), headOnly: hk.filter((k) => p.els[k] === undefined), moved, reworded };
}

/**
 * EACH LAUNCH'S OWN PATHS AS TOKENS (SPEC §8, PAGES): a profile, the HOME, the
 * run, the harness directory, the checkout, each in its /private and its
 * /var spellings, longest first so a profile inside the run is named as the
 * profile. `tokens` is `[[path, token], …]`. Pure.
 */
export function tokenized(value, tokens) {
  if (typeof value !== 'string') return value;
  const pairs = [];
  for (const [path, token] of tokens) {
    if (typeof path !== 'string' || path.length < 2) continue;
    pairs.push([path, token]);
    if (path.startsWith('/private/var/')) pairs.push([path.slice('/private'.length), token]);
    if (path.startsWith('/private/tmp/')) pairs.push([path.slice('/private'.length), token]);
  }
  pairs.sort((a, b) => b[0].length - a[0].length);
  let out = value;
  for (const [path, token] of pairs) out = out.split(path).join(token);
  return out;
}
/** A reading's element map with every key, word and value tokenized. Pure. */
export function tokenizedMap(els, tokens) {
  const out = {};
  for (const [k, e] of Object.entries(els ?? {})) {
    const row = { ...e };
    if (typeof row.t === 'string') row.t = tokenized(row.t, tokens);
    if (typeof row.v === 'string') row.v = tokenized(row.v, tokens);
    out[tokenized(k, tokens)] = row;
  }
  return out;
}

/**
 * THE MASK (SPEC §8, PAGES): every key one of the parent's two reads holds and
 * the other does not, and every key whose rectangle, words or state differ
 * between them. A clock on the page is in it; a page that settled leaves it
 * empty. Pure.
 */
export function maskOf(a, b) {
  const mask = new Set();
  const ak = a?.els ?? {};
  const bk = b?.els ?? {};
  for (const k of Object.keys(ak)) if (bk[k] === undefined || !sameRect(ak[k].r, bk[k].r) || stateOf(ak[k]) !== stateOf(bk[k])) mask.add(k);
  for (const k of Object.keys(bk)) if (ak[k] === undefined) mask.add(k);
  return mask;
}

/**
 * One page at HEAD against the parent's first read, outside the mask the
 * parent's two reads made: whether the key sets agree, which keys moved, which
 * were reworded, and whether the words agree (null when the parent's own two
 * reads disagreed on its words, which a clock does). Pure.
 */
export function comparePage(a, b, h) {
  const mask = maskOf(a, b);
  const keep = (k) => !mask.has(k);
  const pk = Object.keys(a.els).filter(keep).sort();
  const hk = Object.keys(h.els).filter(keep).sort();
  const both = hk.filter((k) => a.els[k] !== undefined);
  return {
    mask: [...mask].sort(),
    sameKeys: J(pk) === J(hk),
    parentOnly: pk.filter((k) => h.els[k] === undefined),
    headOnly: hk.filter((k) => a.els[k] === undefined),
    moved: both.filter((k) => !sameRect(a.els[k].r, h.els[k].r)),
    reworded: both.filter((k) => stateOf(a.els[k]) !== stateOf(h.els[k])),
    wordsSame: J(a.words) === J(b.words) ? J(a.words) === J(h.words) : null
  };
}

/** The four landmarks the Phone section draws with one identity each (p3332's, D37). */
export const LANDMARKS = Object.freeze(['title', 'pairBlock', 'keyRow', 'alertsRow']);
/**
 * Per landmark, the elements inside it with every rectangle measured FROM THE
 * LANDMARK'S CONTENT BOX (p3332's `landmarksOf`). Pure.
 */
export function landmarksOf(reading) {
  const out = {};
  for (const name of LANDMARKS) {
    const key = reading?.landmarkKeys?.[name] ?? null;
    const lm = key === null ? undefined : reading.els[key];
    if (key === null || lm === undefined) {
      out[name] = null;
      continue;
    }
    const pad = reading.pads?.[key] ?? { top: 0, left: 0 };
    const els = {};
    const prefix = `${key} > `;
    for (const [k, e] of Object.entries(reading.els)) {
      if (!k.startsWith(prefix)) continue;
      els[k.slice(prefix.length)] = { ...e, r: { x: e.r.x - lm.r.x - pad.left, y: e.r.y - lm.r.y - pad.top, w: e.r.w, h: e.r.h } };
    }
    out[name] = { key, r: lm.r, els };
  }
  return out;
}
/**
 * THE PHONE SECTION, EQUAL (D12): the whole map's keys, rectangles and words,
 * clocks excepted, and every landmark drawn at both or at neither with every
 * element inside it equal. Nothing in this section may move in this phase, so
 * there is no named set. Pure.
 */
export function sectionsSame(p, h) {
  if (p === null || h === null || p === undefined || h === undefined) return false;
  const c = compareMaps(p, h);
  if (!c.keysSame || c.moved.length > 0 || !c.reworded.every(isClockKey)) return false;
  const P = landmarksOf(p);
  const H = landmarksOf(h);
  return LANDMARKS.every((n) => {
    if (P[n] === null || H[n] === null) return P[n] === null && H[n] === null;
    const inner = compareMaps(P[n], H[n]);
    return inner.keysSame && inner.moved.length === 0 && inner.reworded.every(isClockKey);
  });
}
/** A page or a section equal, key, rectangle and words, with nothing masked. Pure. */
export function mapsSame(p, h) {
  if (p === null || h === null || p === undefined || h === undefined) return false;
  const c = compareMaps(p, h);
  return c.keysSame && c.moved.length === 0 && c.reworded.length === 0 && c.compared > 0;
}

/** The share line's day and minute, which is the one thing a door-on face may change (SPEC §8, SH). Pure. */
export const minuteMasked = (text) => (typeof text === 'string' ? text.replace(/\bbefore (?:Sun|Mon|Tue|Wed|Thu|Fri|Sat) \d{2}:\d{2}\b/g, 'before <day hh:mm>') : text);
const isLineSeg = (seg) => /^p\.sharing-glyph-line(?:\.|\[|#)/.test(seg);
/** Where a key sits against the share line: the line itself, inside it, holding it, or elsewhere. Pure. */
export function linePlace(key) {
  const segs = String(key).split(' > ');
  const at = segs.findIndex(isLineSeg);
  if (at === -1) return 'other';
  return at === segs.length - 1 ? 'line' : 'inside';
}
/**
 * THE DOOR-ON FACE, THE PARENT'S BUT THE LINE'S MINUTE (SPEC §8, SH). Every key
 * the same; every word the same once the share line's day and minute are
 * masked; every rectangle the same, but that a minute's glyphs may wrap the
 * line onto another row: the line keeps its place and width and may change its
 * height by `dh`, what is inside it is not measured, what holds it grows by
 * exactly `dh`, and what lies below it moves down by exactly `dh`. Pure.
 */
export function compareDoorOn(p, h) {
  const why = [];
  const c = compareMaps(p, h);
  if (!c.keysSame) why.push(`the elements differ (${J(c.parentOnly)} parent only, ${J(c.headOnly)} HEAD only)`);
  const lineKey = Object.keys(p?.els ?? {}).find((k) => linePlace(k) === 'line') ?? null;
  if (lineKey === null || h?.els?.[lineKey] === undefined) {
    why.push('no share line was drawn at both builds');
    return { ok: false, why };
  }
  const pl = p.els[lineKey].r;
  const hl = h.els[lineKey].r;
  const dh = hl.h - pl.h;
  const ancestor = (k) => lineKey.startsWith(`${k} > `);
  for (const k of Object.keys(p.els)) {
    const he = h.els[k];
    if (he === undefined) continue;
    const pe = p.els[k];
    if (J([minuteMasked(pe.t ?? null), pe.b ?? null, pe.v ?? null, pe.o ?? null]) !== J([minuteMasked(he.t ?? null), he.b ?? null, he.v ?? null, he.o ?? null])) why.push(`${k} reworded`);
    const place = linePlace(k);
    if (place === 'inside') continue;
    const [a, b] = [pe.r, he.r];
    if (place === 'line') {
      if (!(near(a.x, b.x) && near(a.y, b.y) && near(a.w, b.w))) why.push(`${k} (the line) moved`);
    } else if (ancestor(k)) {
      if (!(near(a.x, b.x) && near(a.y, b.y) && near(a.w, b.w) && near(a.h + dh, b.h))) why.push(`${k} (holding the line) did not grow by exactly the line's ${String(dh)} px`);
    } else if (a.y >= pl.y + pl.h - 0.5) {
      if (!(near(a.x, b.x) && near(a.y + dh, b.y) && near(a.w, b.w) && near(a.h, b.h))) why.push(`${k} (below the line) did not move by exactly the line's ${String(dh)} px`);
    } else if (!sameRect(a, b)) why.push(`${k} moved`);
  }
  return { ok: why.length === 0, why, dh };
}

/** An invoke's arguments with the trailing `undefined`s the preload sends dropped (`proposeShare(folder, flavor)`). Pure. */
export function trimmedArgs(args) {
  const out = Array.isArray(args) ? [...args] : [];
  while (out.length > 0) {
    const last = out[out.length - 1];
    if (last === null || last === undefined || (typeof last === 'object' && J(last) === J({ '<undefined>': true }))) out.pop();
    else break;
  }
  return out;
}
/** A class attribute holds every one of `names`. Pure. */
export const hasClasses = (cls, names) => names.every((n) => String(cls ?? '').split(/\s+/).includes(n));
/** Main's recorded calls of one channel since a moment, from one window or any: `[{ from, at, args }]`. Pure. */
export const callsFrom = (rec, ch, since = 0, from = null) => (rec?.calls ?? []).filter((c) => c.ch === ch && c.at >= since && (from === null || c.from === from)).map((c) => ({ from: c.from, at: c.at, args: c.args }));
/** The same, each with the answer the recorder kept beside it (`projects:list`, `ui:popupMenu`, `sharing:proposeShare`). Pure. */
export const answeredFrom = (rec, ch, since = 0, from = null) => (rec?.calls ?? []).filter((c) => c.ch === ch && c.at >= since && (from === null || c.from === from)).map((c) => ({ from: c.from, at: c.at, args: c.args, answer: c.answer }));
/** The door processes main forked since a moment: `utilityProcess.fork` of `pocket-door.js`. Pure. */
export const doorForksSince = (rec, since) => (rec?.forks ?? []).filter((f) => f.at >= since && DOOR_MODULE.test(f.path)).length;
/** Whitespace folded, as a reader of drawn text folds it. Pure. */
export const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
/** Label → glyph, sorted by label: the rail's twelve rows as a set. Pure. */
export const labelGlyphs = (rows) => (Array.isArray(rows) ? rows.map((x) => [x.text, x.icon]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)) : null);
const texts = (rows) => (Array.isArray(rows) ? rows.map((x) => x.text) : []);
const rowNamed = (rail, name) => (rail?.rows ?? []).find((x) => x.text === name);
const bottomOf = (r) => r.y + r.h;
const stepState = (reading, id) => (reading?.steps ?? []).find((s) => s.id === id)?.state ?? null;
/** His history moved or not: 'unmoved', 'his terminal' (moved again while the run started nothing), 'held', 'unread'. */
export function historyHeld(history) {
  if (history?.before === history?.after) return 'unmoved';
  if (history?.quiet === null || history?.quiet === undefined) return 'unread';
  return history.quiet.again !== history.after ? 'his terminal' : 'held';
}

/**
 * THE RULE, SPELLED HERE (build/p3793/SPEC.md D7): a project the tab's own menu offers Share Project… for
 * is on this Mac (no machine, or `local`) and not one this Mac joined (`share:`). The probe's own
 * spelling, so the press is held to the rule rather than agreed with. Pure.
 */
export function shareableByProbe(project) {
  const m = project?.machineId;
  const local = m === undefined || m === null || m === 'local';
  return local && !(typeof m === 'string' && m.startsWith('share:'));
}
/**
 * D8: the rows a menu built from one `projects:list` answer must hold: the projects the rule keeps, in
 * the answer's order, each by its id and name, with its folder as the second line exactly when another
 * kept row has its name. Pure.
 */
export function expectedMenuRows(answer) {
  const kept = (Array.isArray(answer) ? answer : []).filter(shareableByProbe);
  return kept.map((p) => (kept.filter((q) => q.name === p.name).length > 1 ? { id: p.id, label: p.name, sublabel: p.path } : { id: p.id, label: p.name }));
}
/** An open invite's row with its day and minute masked (`Link open until Thu 16:02`). Pure. */
export const linkMasked = (text) => (typeof text === 'string' ? text.replace(/\bLink open until (?:Sun|Mon|Tue|Wed|Thu|Fri|Sat) \d{1,2}:\d{2}\b/g, 'Link open until <day hh:mm>') : text);
/**
 * Two drafts whose line or Details differ ONLY in the minute the link would end: the two asks straddled
 * a minute (ES asks once more, and a second straddle is UNREADABLE). Pure.
 */
export function straddled(a, b) {
  const raw = J([a?.line ?? null, a?.details ?? null]) === J([b?.line ?? null, b?.details ?? null]);
  const clock = (s) => (typeof s === 'string' ? s.replace(/\b(?:Sun|Mon|Tue|Wed|Thu|Fri|Sat) \d{1,2}:\d{2}\b/g, '<day hh:mm>') : s);
  const masked = (x) => J([clock(x?.line ?? null), (Array.isArray(x?.details) ? x.details : []).map(clock)]);
  return !raw && masked(a) === masked(b);
}
const isLinkRow = (e) => typeof e?.t === 'string' && linkMasked(e.t) !== e.t;
/**
 * EP: the page with a share present, HEAD against the parent: every key the same; every word and state
 * the same once each `Link open until <day> <time>` is masked; every rectangle the same, but that the
 * link row's own label may change its WIDTH with its digits (its place and height may not). Pure.
 */
export function comparePresent(p, h) {
  const why = [];
  const c = compareMaps(p, h);
  if (!c.keysSame) why.push(`the elements differ (${J(c.parentOnly)} parent only, ${J(c.headOnly)} HEAD only)`);
  for (const k of Object.keys(p?.els ?? {})) {
    const he = h?.els?.[k];
    if (he === undefined) continue;
    const pe = p.els[k];
    if (J([linkMasked(pe.t ?? null), pe.b ?? null, pe.v ?? null, pe.o ?? null]) !== J([linkMasked(he.t ?? null), he.b ?? null, he.v ?? null, he.o ?? null])) why.push(`${k} reworded`);
    const [a, b] = [pe.r, he.r];
    const placed = isLinkRow(pe) || isLinkRow(he) ? near(a.x, b.x) && near(a.y, b.y) && near(a.h, b.h) : sameRect(a, b);
    if (!placed) why.push(`${k} moved`);
  }
  if (linkMasked((p?.wordList ?? []).join(' ')) !== linkMasked((h?.wordList ?? []).join(' '))) why.push('the words differ');
  if (c.compared === 0) why.push('nothing was compared');
  return { ok: why.length === 0, why };
}

// ---------------------------------------------------------------------------
// PHASE 380 (build/p380/SPEC.md D17, D18): what moved on purpose, spelled as
// the parent's reading turned into the one HEAD must draw. Shared Projects
// lost the glyph line at the top of its page (a row that reaches Claude Code
// alone carries the mark instead), and a Sessions share's line says agent
// sessions with no mark before it. Every comparison below holds HEAD to the
// parent's reading with exactly that taken out, and to nothing looser.
// ---------------------------------------------------------------------------

// PHASE 382 (build/p382/SPEC.md D30, D31, §10.2): a Sessions share sheet draws the Files and history box, ticked by
// default, under Mode, and main's line names files and history; an open link's row whose share holds them carries
// the files mark after its label. SH, ES and EP hold HEAD to the parent's reading with exactly that taken out.
/** The box's words, the line's words, and the box's own key segment (`div.field.sharing-files`). */
export const FILES_BOX_WORDS = 'Files and history';
export const FILES_LINE_WORDS = ', files and history';
const isFilesBoxSeg = (seg) => /^div(?:\.[^.#[]+)*\.sharing-files(?:\.|\[|#|$)/.test(seg);
/** The key of the box's field, or one inside it. Pure. */
export const isFilesBoxKey = (k) => String(k).split(' > ').some(isFilesBoxSeg);
/** The keys of the box's fields themselves. Pure. */
export const filesBoxesOf = (map) => Object.keys(map?.els ?? {}).filter((k) => isFilesBoxSeg(k.split(' > ').at(-1)));
/**
 * HEAD's sheet with the box taken out (SH): its field and what it holds gone, everything below it moved up by the
 * box's footprint (from its top to the top of the first element below it), what holds it shorter by the same, and its
 * three words gone from the word list. A reading with no box or several is answered as it is. Pure.
 */
export function withoutFilesBox(map) {
  if (map === null || map === undefined || typeof map !== 'object' || map.els === null || typeof map.els !== 'object') return map;
  const boxes = filesBoxesOf(map);
  if (boxes.length !== 1) return map;
  const bk = boxes[0];
  const box = map.els[bk].r;
  const bottom = box.y + box.h;
  const inBox = (k) => k === bk || k.startsWith(`${bk} > `);
  const holds = (k) => bk.startsWith(`${k} > `);
  const below = Object.entries(map.els).filter(([k, e]) => !inBox(k) && !holds(k) && e.r.y >= bottom - 0.5).sort((a, b) => a[1].r.y - b[1].r.y);
  const foot = below.length === 0 ? box.h : below[0][1].r.y - box.y;
  const els = {};
  for (const [k, e] of Object.entries(map.els)) {
    if (inBox(k)) continue;
    if (holds(k)) els[k] = { ...e, r: { ...e.r, h: e.r.h - foot } };
    else if (e.r.y >= bottom - 0.5) els[k] = { ...e, r: { ...e.r, y: e.r.y - foot } };
    else els[k] = e;
  }
  const out = { ...map, els };
  if (Array.isArray(map.wordList)) {
    const w = map.wordList;
    const label = FILES_BOX_WORDS.split(/\s+/);
    const at = w.findIndex((_, i) => label.every((x, j) => w[i + j] === x));
    if (at !== -1) {
      out.wordList = [...w.slice(0, at), ...w.slice(at + label.length)];
      if (typeof map.words === 'number') out.words = map.words - label.length;
    }
  }
  return out;
}
/** HEAD's reading with main's `, files and history` taken out of the line and every word of it (SH). Pure. */
export function withoutFilesWords(map) {
  if (map === null || map === undefined || typeof map !== 'object' || map.els === null || typeof map.els !== 'object') return map;
  const cut = (t) => (typeof t === 'string' ? t.split(FILES_LINE_WORDS).join('') : t);
  const out = { ...map, els: Object.fromEntries(Object.entries(map.els).map(([k, e]) => [k, { ...e, t: cut(e.t) }])) };
  if (typeof map.line === 'string') out.line = cut(map.line);
  if (Array.isArray(map.wordList)) {
    const was = map.wordList.length;
    out.wordList = cut(map.wordList.join(' ')).split(/\s+/).filter((w) => w !== '');
    if (typeof map.words === 'number') out.words = map.words - (was - out.wordList.length);
  }
  return out;
}
const isFilesMarkSeg = (seg) => /^span(?:\.[^.#[]+)*\.set-shared-files(?:\.|\[|#|$)/.test(seg);
/** The key of the files mark on a Settings row (`span.set-shared-files`), or one inside it. Pure. */
export const isFilesMarkKey = (k) => String(k).split(' > ').some(isFilesMarkSeg);
/** The keys of the files marks themselves. Pure. */
export const filesMarksOf = (map) => Object.keys(map?.els ?? {}).filter((k) => isFilesMarkSeg(k.split(' > ').at(-1)));
/** How many words the files marks draw (none: the mark's words are its hover). Pure. */
export const filesMarkWords = (map) => Object.entries(map?.els ?? {}).filter(([k]) => isFilesMarkKey(k)).reduce((n, [, e]) => n + (typeof e?.t === 'string' ? e.t.split(/\s+/).filter((w) => w !== '').length : 0), 0);
/** HEAD's page with every files mark and what it holds taken out (EP). Pure. */
export function withoutFilesMark(map) {
  if (map === null || map === undefined || typeof map !== 'object' || map.els === null || typeof map.els !== 'object') return map;
  return { ...map, els: Object.fromEntries(Object.entries(map.els).filter(([k]) => !isFilesMarkKey(k))) };
}
/** The arguments a ticked box's draft is asked with (D30): the folder, no flavor, and `true`. */
export const filesDraftArgs = (folder) => [folder, { '<undefined>': true }, true];

/** PHASE 380.1 (D13): the key of the shell mark after a row's label (`span.set-shared-shell`), or one inside it. Pure. */
export const isShellMarkKey = (k) => String(k).split(' > ').some((seg) => /^span\.set-shared-shell(?:\.|\[|#|$)/.test(seg));
/** The keys of the shell marks themselves (not what they hold), in a reading. Pure. */
export const shellMarksOf = (map) => Object.keys(map?.els ?? {}).filter((k) => /^span\.set-shared-shell(?:\.|\[|#|$)/.test(k.split(' > ').at(-1)));
/** How many words the shell marks and what they hold draw (none: the mark's words are its hover). Pure. */
export const shellMarkWords = (map) => Object.entries(map?.els ?? {}).filter(([k]) => isShellMarkKey(k)).reduce((n, [, e]) => n + (typeof e?.t === 'string' ? e.t.split(/\s+/).filter((w) => w !== '').length : 0), 0);
/** HEAD's reading with every shell mark and what it holds taken out (EP, Phase 380.1); the words are left, the mark has none. Pure. */
export function withoutShellMark(map) {
  if (map === null || map === undefined || typeof map !== 'object' || map.els === null || typeof map.els !== 'object') return map;
  return { ...map, els: Object.fromEntries(Object.entries(map.els).filter(([k]) => !isShellMarkKey(k))) };
}
/** The key of the parent's glyph line at the top of Shared Projects, or one inside it. Pure. */
export const isTopGlyphKey = (k) => String(k).split(' > ').some((seg) => /^p\.set-shared-glyph(?:\.|\[|#)/.test(seg));
/** The parent's reading with its top glyph line taken out: the line's elements, and its four words. Pure. */
export function withoutTopGlyph(map) {
  if (map === null || map === undefined || typeof map !== 'object' || map.els === null || typeof map.els !== 'object') return map;
  const els = Object.fromEntries(Object.entries(map.els).filter(([k]) => !isTopGlyphKey(k)));
  const out = { ...map, els };
  if (Array.isArray(map.wordList)) {
    const w = map.wordList;
    const line = WORDS.claudeOnly.split(/\s+/);
    const at = w.findIndex((_, i) => line.every((x, j) => w[i + j] === x));
    if (at !== -1) {
      out.wordList = [...w.slice(0, at), ...w.slice(at + line.length)];
      if (typeof map.words === 'number') out.words = map.words - line.length;
    }
  }
  return out;
}
/**
 * The parent's page with a share, as HEAD must draw it (EP): its top glyph line taken out, everything below it
 * moved up by one same amount `dy`, read from HEAD at the first element below the line both draw, and what holds the
 * line shorter by the same amount. `{ ok, why, dy, expected }`; `dy` must be below zero. Pure.
 */
export function shiftedWithoutTopGlyph(p, h) {
  const why = [];
  const lineKey = Object.keys(p?.els ?? {}).find((k) => isTopGlyphKey(k) && /^p\.set-shared-glyph/.test(k.split(' > ').at(-1))) ?? null;
  if (lineKey === null) return { ok: false, why: ['the parent drew no glyph line at the top of the page'], dy: null, expected: null };
  const line = p.els[lineKey].r;
  const lineBottom = line.y + line.h;
  const kept = withoutTopGlyph(p);
  const below = Object.keys(kept.els).filter((k) => kept.els[k].r.y >= lineBottom - 0.5 && h?.els?.[k] !== undefined).sort((a, b) => kept.els[a].r.y - kept.els[b].r.y);
  if (below.length === 0) return { ok: false, why: ['nothing below the line is drawn at both builds'], dy: null, expected: null };
  const dy = h.els[below[0]].r.y - kept.els[below[0]].r.y;
  if (!(dy < -0.5)) why.push(`what lay below the line moved by ${String(dy)} px, not up`);
  const holds = (k) => lineKey.startsWith(`${k} > `);
  const els = {};
  for (const [k, e] of Object.entries(kept.els)) {
    if (e.r.y >= lineBottom - 0.5) els[k] = { ...e, r: { ...e.r, y: e.r.y + dy } };
    else if (holds(k)) els[k] = { ...e, r: { ...e.r, h: e.r.h + dy } };
    else els[k] = e;
  }
  return { ok: why.length === 0, why, dy, expected: { ...kept, els } };
}
/**
 * The parent's door-on share sheet as HEAD must draw a Sessions draft (SH): the mark inside the line taken out, and
 * the line's words `read agent and shell sessions of` (Phase 380.1; `agent sessions` at Phase 380) where the
 * parent's say Claude Code's. Pure.
 */
export function everyAgentLine(p) {
  if (p === null || p === undefined || typeof p !== 'object' || p.els === null || typeof p.els !== 'object') return p;
  const swap = (t) => (typeof t === 'string' ? t.split(WORDS.claudeLineWords).join(WORDS.everyLineWords) : t);
  const els = Object.fromEntries(
    Object.entries(p.els)
      .filter(([k]) => !(linePlace(k) === 'inside' && k.split(' > ').some((seg) => /^span(\.[^#]*)?\.sharing-glyph(\.|#|$)/.test(seg))))
      .map(([k, e]) => [k, { ...e, t: swap(e.t) }])
  );
  const out = { ...p, els };
  if (typeof p.line === 'string') out.line = swap(p.line);
  if (Array.isArray(p.wordList)) out.wordList = swap(p.wordList.join(' ')).split(/\s+/).filter((w) => w !== '');
  return out;
}

// ---------------------------------------------------------------------------
// THE GRADERS. Each arm: a title and clauses `[name, predicate]`. A clause
// that throws is a failed clause. UNREADABLE_WHEN is asked first.
// ---------------------------------------------------------------------------

/** Every RAIL clause is graded at BOTH builds since the rebase (build/p3793/SPEC.md §8), each against its own build's rail since Phase 379.4. */
const railsAll = (r) => [r?.parent?.at760, r?.parent?.at640, r?.head?.at760, r?.head?.at640];
const railKeysAll = (r) => [r?.parent, r?.head];
/** Each build's two rails with what that build must draw: 0.120.0's (D1) at the parent, Phase 379.4's at HEAD. */
const railsByBuild = (r) => [
  { x: r?.parent?.at760, order: D1_ORDER, grouped: GROUPED, above: 'Phone', head: false },
  { x: r?.parent?.at640, order: D1_ORDER, grouped: GROUPED, above: 'Phone', head: false },
  { x: r?.head?.at760, order: HEAD_ORDER, grouped: HEAD_GROUPED, above: 'Diagnostics', head: true },
  { x: r?.head?.at640, order: HEAD_ORDER, grouped: HEAD_GROUPED, above: 'Diagnostics', head: true }
];
/**
 * Phase 379.4: HEAD's rows ABOVE the group's (General to Architecture, by label) where the parent drew
 * them, and the rail's own box the parent's, at one size. Diagnostics, Phone and the group moved on
 * purpose and are held by the order, group and gap clauses instead. Pure.
 */
export function railPlacedAsParent(p, h) {
  if (!p || !h || !Array.isArray(p.rows) || !Array.isArray(h.rows) || h.rows.length !== p.rows.length) return false;
  const rowsPlaced = ABOVE_MOVE.every((name) => {
    const q = p.rows.find((x) => x.text === name);
    const row = h.rows.find((x) => x.text === name);
    return q !== undefined && row !== undefined && sameRect(q.r, row.r) && q.group === row.group;
  });
  return rowsPlaced && near(p.nav?.w, h.nav?.w) && near(p.nav?.h, h.nav?.h) && near(p.nav?.clientHeight, h.nav?.clientHeight);
}
/** The one door-on face, as the parent draws it: Mode on Sessions, the line, the Mac reached, Details, Make link to press. */
export function doorOnFaceDrawn(on, { project, name }) {
  return (
    on?.open === true &&
    on.title === shareTitle(project) &&
    J(on.segments) === J([{ id: 'sessions', text: WORDS.sessions, on: true }, { id: 'orchestrator', text: WORDS.orchestrator, on: false }]) &&
    typeof on.line === 'string' &&
    on.line.startsWith(WORDS.lineStart) &&
    on.reachable?.title === WORDS.reachable &&
    on.reachable?.state === name &&
    on.details === WORDS.details &&
    on.makeLink?.drawn === true &&
    on.makeLink.disabled === false
  );
}
const pageDiff = (r, id) => comparePage(r.parent[id].a, r.parent[id].b, r.head[id]);

export const GRADERS = {
  RAIL: {
    title: "the rail: 0.120.0's at the parent; at HEAD (Phase 379.4) Diagnostics directly above Remote Access, which holds Phone, Machines and Shared Projects and ends the rail; every row whole at both sizes, and HEAD's rows above the group where 0.120.0 drew them",
    clauses: [
      ["the twelve rows in each build's order at both sizes: Phone, Machines, Shared Projects, Diagnostics at 0.120.0; Diagnostics, Phone, Machines, Shared Projects at HEAD", (r) => railsByBuild(r).every(({ x, order }) => J(texts(x.rows)) === J(order))],
      ['exactly one group in the rail, labelled Remote Access by a label inside it', (r) => railsAll(r).every((x) => x.groups.length === 1 && x.roleGroups === 1 && x.groups[0].id === GROUP_ID && x.groups[0].role === 'group' && x.groups[0].label === WORDS.group && x.groups[0].labelInside === true)],
      ["the group holds exactly its build's rows: Machines and Shared Projects at 0.120.0; Phone, Machines and Shared Projects at HEAD, Diagnostics in no group", (r) =>
        railsByBuild(r).every(({ x, grouped }) => J(x.groups[0]?.rows) === J(grouped) && J(x.rows.filter((row) => row.group !== null).map((row) => row.text)) === J(grouped) && x.rows.filter((row) => row.group !== null).every((row) => row.group === GROUP_ID))],
      ['every row 32 px tall inside the rail, and nothing scrolls, at both sizes', (r) => railsAll(r).every((x) => x.rows.length === 12 && x.rows.every((row) => Math.abs(row.r.h - 32) <= 0.5 && row.r.y >= -0.5 && bottomOf(row.r) <= x.nav.h + 0.5) && x.nav.scrollHeight <= x.nav.clientHeight)],
      ["the group's label at least 4 px under the row directly above it: Phone at 0.120.0, Diagnostics at HEAD", (r) =>
        railsByBuild(r).every(({ x, above }) => {
          const g = x.groups[0];
          const row = rowNamed(x, above);
          return g?.labelR !== null && g?.labelR !== undefined && row !== undefined && g.labelR.y - bottomOf(row.r) >= 3.5;
        })],
      ['Diagnostics at least 4 px under the group at 0.120.0; at HEAD the group ends the rail, every row outside it above its label', (r) =>
        railsByBuild(r).every(({ x, head }) => {
          const g = x.groups[0];
          if (g?.r === null || g?.r === undefined || g.labelR === null || g.labelR === undefined) return false;
          if (!head) {
            const diag = rowNamed(x, 'Diagnostics');
            return diag !== undefined && diag.r.y - bottomOf(g.r) >= 3.5;
          }
          const lowest = Math.max(...x.rows.map((row) => bottomOf(row.r)));
          return x.rows.filter((row) => row.group === null).every((row) => bottomOf(row.r) <= g.labelR.y + 0.5) && x.rows.filter((row) => row.group !== null).some((row) => near(bottomOf(row.r), lowest)) && bottomOf(g.r) >= lowest - 0.5;
        })],
      ["the twelve labels and glyphs are the parent's", (r) => J(labelGlyphs(r.head.at760.rows)) === J(labelGlyphs(r.parent.at760.rows)) && J(labelGlyphs(r.head.at640.rows)) === J(labelGlyphs(r.parent.at640.rows))],
      ['↑ from Machines lands on Phone at both builds; ↓ from Shared Projects on Diagnostics at 0.120.0, and on General at HEAD, where the rail wraps', (r) =>
        [
          [r?.parent, 'Diagnostics'],
          [r?.head, HEAD_DOWN_FROM_SHARED]
        ].every(([x, down]) => x?.up?.before === 'Machines' && x?.up?.after === 'Phone' && x?.down?.before === 'Shared Projects' && x?.down?.after === down)],
      ["HEAD's rows above the group (General to Architecture) where 0.120.0 drew them, and the rail's own box the parent's, at both sizes", (r) => railPlacedAsParent(r.parent.at760, r.head.at760) && railPlacedAsParent(r.parent.at640, r.head.at640)]
    ]
  },
  PAGES: {
    title: "every other page with the door off: the parent's elements, rectangles and words; Shared Projects' title where it was, and no glyph line under it since Phase 380",
    clauses: [
      ["every page holds the parent's elements, outside what moved between the parent's two reads", (r) => PAGE_IDS.every((id) => pageDiff(r, id).sameKeys)],
      ['every element where the parent drew it', (r) => PAGE_IDS.every((id) => pageDiff(r, id).moved.length === 0)],
      ["every word and control state the parent's", (r) =>
        PAGE_IDS.every((id) => {
          const d = pageDiff(r, id);
          return d.reworded.length === 0 && d.wordsSame !== false;
        })],
      // PHASE 380 (build/p380/SPEC.md D17): the page-wide glyph line is gone; a row that reaches Claude Code alone carries the mark.
      ['Shared Projects: the title where the parent drew it, and no glyph line at the top of the page', (r) => sameRect(r.shared.parent.title, r.shared.head.title) && r.shared.head.glyph === null]
    ]
  },
  PH: {
    title: "the Phone section at rest, with its lines waiting, and published: the parent's at each",
    clauses: [
      ["at rest: every rectangle and word the parent's", (r) => sectionsSame(r.parent.rest, r.head.rest)],
      ["its lines waiting: every rectangle and word the parent's", (r) => sectionsSame(r.parent.lines, r.head.lines)],
      ["published: every rectangle and word the parent's", (r) => sectionsSame(r.parent.published, r.head.published)],
      ['the code a first setup asks for showed by itself, as at the parent', (r) => r.head.codeShown === true]
    ]
  },
  SH: {
    title: "Share Project… with the door off: the connection in the sheet, one Allow, the door turned on, and the parent's door-on face",
    clauses: [
      ["door off: the sheet titled with the project, the connection's steps 1 and 2, the one sentence, then Cancel and Turn on", (r) => {
        const o = r.off;
        const turn = (o.buttons ?? []).find((b) => b.text === WORDS.turnOn);
        return (
          o.open === true &&
          o.title === shareTitle(r.project) &&
          o.connection === 'sheet' &&
          J(o.door.steps.map((s) => s.id)) === J(['tailscale', 'publish']) &&
          o.door.steps[0].title === WORDS.stepTailscale &&
          o.door.steps[1].title === WORDS.stepPublish &&
          J(o.notes) === J([WORDS.same]) &&
          J(o.buttons.map((b) => b.text)) === J([WORDS.cancel, WORDS.turnOn]) &&
          turn !== undefined &&
          hasClasses(turn.cls, ['btn', 'btn-primary']) &&
          turn.press === 'turn-on'
        );
      }],
      ['door off: no Mode, no Make link, no Open Phone and no word phone', (r) => r.off.mode === false && r.off.makeLink?.drawn === false && r.off.openPhone === false && r.off.phoneWord === false && !String(r.off.text ?? '').includes(WORDS.parentNeedsDoor)],
      ["door off: no more words than the spec's 19", (r) => r.off.words > 0 && r.off.words <= WORD_CEILING.sheet],
      ["door off: HEAD's sheet is 0.120.0's, element, rectangle and word", (r) => mapsSame(r.parentOff, r.off) && Array.isArray(r.off.wordList) && J(r.parentOff.wordList) === J(r.off.wordList)],
      ['Return with the focus in the sheet presses nothing', (r) => r.ret.open === true && r.ret.setDoor === 0 && r.ret.confirmDoor === 0],
      ['Turn on is one setDoor from the main window, asking for on', (r) => r.turnOn.calls.length === 1 && r.turnOn.calls[0].from === 'main' && J(trimmedArgs(r.turnOn.calls[0].args)) === J([{ on: true }])],
      ["the confirm block in the sheet: main's own face and lines, its actions laid out", (r) => {
        const c = r.confirm;
        return c.appeared === true && c.publishState === 'confirm' && c.confirmCount === 1 && Array.isArray(c.face) && c.face.length > 0 && J(c.face) === J(c.statusFace) && J(c.added) === J(c.statusAdded) && Array.isArray(c.lines) && c.lines.length > 0 && J(c.lines) === J(c.statusLines) && c.actionsDisplay === 'flex';
      }],
      ['nothing confirmed before Allow, then one confirmDoor from the main window over the lines and hash main drew', (r) => {
        const a = r.allow;
        const arg = trimmedArgs(a.calls[0]?.args ?? [])[0];
        return r.confirm.confirmBefore === 0 && a.calls.length === 1 && a.calls[0].from === 'main' && arg !== undefined && arg !== null && J(Object.keys(arg).sort()) === J(['hashRead', 'linesRead']) && J(arg.linesRead) === J(a.statusLines) && arg.hashRead === a.statusHash;
      }],
      ['published: one Funnel start and one door process', (r) => r.published.listening === true && r.published.funnelStarts === 1 && r.published.doorForks === 1],
      // PHASE 382 (D30): the box is ticked, so the draft is asked with it.
      ['the sheet asked main for its draft once more, with the folder and the ticked box', (r) => r.reask.calls.length === 1 && r.reask.calls[0].from === 'main' && J(trimmedArgs(r.reask.calls[0].args)) === J(filesDraftArgs(r.folder))],
      // PHASE 380 (D3, D18) and 380.1 (D3, D14): HEAD's Sessions draft reaches every agent and the folder's shells, so its line says agent and shell sessions with no mark before it.
      // PHASE 382 (D30, D4): compared with the box and the line's `, files and history` taken out of HEAD's sheet.
      ["the door-on face is the parent's but the line's minute, the box and its files and history, and the line says agent and shell sessions with no Claude Code mark", (r) => {
        const h = withoutFilesWords(withoutFilesBox(r.on));
        return doorOnFaceDrawn(r.on, r) && typeof h?.line === 'string' && h.line.includes(WORDS.everyLineWords) && compareDoorOn(everyAgentLine(r.parentOn), h).ok;
      }],
      ['Phase 382: the Sessions sheet draws the Files and history box once, ticked, and its line names files and history', (r) => filesBoxesOf(r.on).length === 1 && Object.entries(r.on.els).some(([k, e]) => isFilesBoxKey(k) && e.t === FILES_BOX_WORDS) && Array.isArray(r.on.filesBox) && r.on.filesBox.length === 1 && r.on.filesBox[0].checked === true && typeof r.on.line === 'string' && r.on.line.includes(`${FILES_LINE_WORDS} of `)],
      ['Cancel closed the sheet with no link made', (r) => r.cancel.closed === true && r.cancel.confirmShare === 0],
      ['the Settings window turned nothing on and confirmed nothing', (r) => r.settings.setDoor === 0 && r.settings.confirmDoor === 0]
    ]
  },
  REC: {
    title: "the door's record and hash turned on through the sheet are those of a door turned on through Phone",
    clauses: [
      ['each Allow wrote the record of what main drew', (r) => PATHS.every((p) => {
        const x = r[p];
        return x.status.confirmState === 'confirmed' && x.record.row === true && x.record.hash === x.status.confirmHash && Array.isArray(x.status.confirmLines) && x.status.confirmLines.length > 0 && J(x.record.lines) === J(x.status.confirmLines);
      })],
      ["the share path's hash and lines are the Phone path's", (r) => r.headShare.status.confirmHash === r.headPhone.status.confirmHash && J(r.headShare.status.confirmLines) === J(r.headPhone.status.confirmLines)],
      ["HEAD's hash and lines are the parent's", (r) => r.headPhone.status.confirmHash === r.parentPhone.status.confirmHash && J(r.headPhone.status.confirmLines) === J(r.parentPhone.status.confirmLines)],
      ['the record names one algorithm on all three', (r) => typeof r.parentPhone.record.algorithm === 'string' && r.parentPhone.record.algorithm !== '' && PATHS.every((p) => r[p].record.algorithm === r.parentPhone.record.algorithm)]
    ]
  },
  SP: {
    title: "Settings, Shared Projects with the door off: the connection in the page, Tailscale's approval, and the parent's door-on page",
    clauses: [
      ["door off: the connection's Settings frame, its switch off, the one sentence as its caption, steps 1 and 2", (r) => {
        const o = r.off;
        return o.drawn === true && o.label === WORDS.connectionLabel && o.switch?.label === WORDS.connectionLabel && o.switch.checked === 'false' && o.switch.disabled === false && o.caption === WORDS.same && J(o.notes) === J([WORDS.same]) && J(o.door.steps.map((s) => s.id)) === J(['tailscale', 'publish']);
      }],
      ['door off: no word phone outside the confirm block', (r) => r.off.pagePhoneWord === false],
      ["door off: no more words than the spec's 26 outside the empty face", (r) => r.off.pageWords > 0 && r.off.pageWords <= WORD_CEILING.page],
      ["its switch drew the steps and the page's own Allow", (r) => r.lines.appeared === true && r.lines.publishState === 'confirm' && r.lines.allow === true],
      ['waiting on Tailscale: Waiting for Tailscale, Approve in Tailscale drawn and never pressed', (r) => {
        const a = r.approval;
        return a.appeared === true && a.publishState === 'approval' && a.stateText === WORDS.waiting && String(a.text ?? '').includes(WORDS.approval) && a.open?.text === WORDS.approve && a.opened === 0;
      }],
      // PHASE 380 (D17): the page outside the face is the parent's with its top glyph line taken out.
      ["published: the connection gone, the empty face drawn, and the page outside it the parent's but the glyph line", (r) => r.published.listening === true && r.published.connectionGone === true && r.on?.face === 1 && mapsSame(withoutTopGlyph(r.parentOn), r.on)],
      ['one setDoor and one confirmDoor, from the Settings window alone', (r) => r.calls.settings.setDoor === 1 && r.calls.settings.confirmDoor === 1 && r.calls.main.setDoor === 0 && r.calls.main.confirmDoor === 0]
    ]
  },
  FA: {
    title: 'Tailscale stopped under Turn on, then running and the window looked at once: the confirm block in the sheet, and nothing confirmed',
    clauses: [
      ['Turn on with Tailscale stopped: step 1 Not running, its line and the quiet Try again', (r) => {
        const s = r.notRunning;
        return s.appeared === true && s.state === 'stopped' && s.stateText === WORDS.notRunning && (s.lines.includes(WORDS.turnItOnLine) || s.lines.includes(WORDS.turnItOn)) && s.quietRetry === true;
      }],
      ['no Open Tailscale under an override, and no Make link', (r) => r.notRunning.openTailscale === false && r.notRunning.makeLink === false],
      ['a return to the window is one recheck, from the main window', (r) => r.ret.dispatched === true && r.ret.rechecks.length === 1 && r.ret.rechecks[0].from === 'main'],
      ['after the return: step 1 ready and the confirm block, in the sheet', (r) => r.ready.appeared === true && r.ready.state === 'ready' && r.ready.confirm === true],
      ['Cancel: nothing confirmed and no Funnel start', (r) => r.cancel.closed === true && r.confirmDoor === 0 && r.confirmState === 'never' && r.funnelStarts === 0 && r.doorForks === 0]
    ]
  },
  DL: {
    title: 'the links land where they did: Pair a Phone… on Phone (inside the group since Phase 379.4), Launch defaults, the grouped pages inside the group, #remote-access nowhere',
    clauses: [
      ['Pair a Phone… opens Settings at Phone, its row active', (r) => r.head.pair1.hash === '#phone' && r.head.pair1.section === 'Phone' && r.head.pair1.active === 'Phone' && r.head.pair1.current === 'page'],
      ["Phase 379.4: Phone's active row is inside the group at HEAD, as it was outside it at 0.120.0", (r) => r.head.pair1.group === GROUP_ID && r.head.pair2.group === GROUP_ID && r.parent.pair1.group === null],
      ['from Shared Projects, Pair a Phone… lands on Phone again', (r) => r.head.sharedBefore.section === SHARED_SECTION && r.head.pair2.hash === '#phone' && r.head.pair2.section === 'Phone' && r.head.pair2.active === 'Phone'],
      ["openSettings('launch-defaults') opens Launch defaults", (r) => r.head.launch.hash === '#launch-defaults' && r.head.launch.section === 'Launch defaults' && r.head.launch.active === 'Launch defaults'],
      ['#machines and #shared-projects open their pages, the active row inside the group', (r) => r.head.machines.section === 'Machines' && r.head.machines.active === 'Machines' && r.head.machines.group === GROUP_ID && r.head.shared.section === SHARED_SECTION && r.head.shared.active === 'Shared Projects' && r.head.shared.group === GROUP_ID],
      ['#remote-access moves nothing', (r) => r.head.remote.section === r.head.shared.section && r.head.remote.active === r.head.shared.active],
      ['every link lands where it landed at the parent', (r) => DL_STEPS.every((s) => r.head[s].section === r.parent[s].section && r.head[s].active === r.parent[s].active)]
    ]
  },
  EF: {
    title: "Settings, Shared Projects with nothing shared and nothing joined: 0.120.0's page, then his face, at 760 and 1200 px, door off and on; no glyph line since Phase 380",
    clauses: [
      // PHASE 380 (D17): no glyph line at HEAD, so the connection sits higher by its place, as wide and as tall.
      ['the title where the parent drew it, no glyph line, and the connection as the parent drew it but higher, at both widths', (r) =>
        EF_READS.every(([door, w]) => {
          const p = r.parent[door][w];
          const x = r.head[door][w];
          const conn = door === 'off' ? x.conn !== null && near(p.conn.x, x.conn.x) && near(p.conn.w, x.conn.w) && near(p.conn.h, x.conn.h) && x.conn.y < p.conn.y - 0.5 && x.conn.y >= x.title.y + x.title.h - 0.5 : x.conn === null;
          return sameRect(p.title, x.title) && p.glyph !== null && x.glyph === null && conn;
        })],
      ['exactly one empty face, under the title or the connection, and nothing else after them', (r) => EF_READS.every(([door, w]) => {
        const x = r.head[door][w];
        return x.faces === 1 && x.face !== null && x.face.r.y >= x.anchorBottom - 0.5 && Array.isArray(x.after) && x.after.length === 0;
      })],
      ['the face says his 59 words, in order', (r) => EF_READS.every(([door, w]) => {
        const words = r.head[door][w].face.words;
        return words.length === FACE_WORD_COUNT && J(words) === J(FACE_WORDS);
      })],
      ['the two modes, Sessions then Orchestrator, each its label over its line', (r) => EF_READS.every(([door, w]) => J(r.head[door][w].face.modes) === J(FACE_MODES.map((m) => ({ id: m.id, label: m.label, caption: m.line }))))],
      ['every element of the face inside the section, and nothing overflowing sideways, at both widths', (r) => EF_READS.every(([door, w]) => {
        const x = r.head[door][w];
        return x.face.outsideBox === 0 && x.overflow.main <= 0 && x.overflow.sec <= 0;
      })],
      ["the lead and the foot line in the root's --text-secondary", (r) => EF_READS.every(([door, w]) => {
        const c = r.head[door][w].face.colors;
        return typeof c.secondary === 'string' && c.secondary !== '' && c.lead === c.secondary && c.foot === c.secondary;
      })],
      ['Share a Project… on, with no hover, a project being open', (r) => EF_READS.every(([door, w]) => {
        const b = r.head[door][w].face.button;
        return b.text === WORDS.shareAProject && b.disabled === false && b.title === null && b.wrapTitle === null && b.inWrap === true;
      })]
    ]
  },
  EM: {
    title: "Share a Project…'s menu: the open projects read at the press, the local ones offered natively by name, none turning it off until the window is looked at",
    clauses: [
      ['none: one read of the projects at the press, and no menu', (r) => r.none.lists.length === 1 && r.none.menus === 0 && r.none.native === 0],
      [`none: the button off, its hover and its wrapper's ${WORDS.openFirst}`, (r) => r.none.after.disabled === true && r.none.after.title === WORDS.openFirst && r.none.after.wrapTitle === WORDS.openFirst],
      ['none: a look at the window turns it on with no hover, reading nothing', (r) => r.none.looked === true && r.none.afterLook.disabled === false && r.none.afterLook.title === null && r.none.afterLook.wrapTitle === null && r.none.listsAfterLook === 0],
      ['projects: nothing read until the press, then one read from the Settings window', (r) => r.projects.listsBefore === 0 && r.projects.lists.length === 1],
      ['projects: one menu from the Settings window, its rows the local projects of that read, in its order, by id and name', (r) => {
        const want = expectedMenuRows(r.projects.lists[0]?.answer);
        const rows = r.projects.menus[0]?.input?.items ?? [];
        return r.projects.menus.length === 1 && r.projects.menus[0].from === 'settings' && J(rows.map((x) => [x.id, x.label])) === J(want.map((x) => [x.id, x.label]));
      }],
      ['projects: the folder under the two rows named alike and under no other, and nothing else on a row', (r) => {
        // Each row against the row of its own id, so an order that moved is the clause above's alone.
        const want = expectedMenuRows(r.projects.lists[0]?.answer);
        const rows = r.projects.menus[0]?.input?.items ?? [];
        return (
          rows.length > 0 &&
          rows.every((x) => {
            const w = want.find((y) => y.id === x.id);
            return w !== undefined && J(Object.keys(x).sort()) === J(Object.keys(w).sort()) && x.sublabel === w.sublabel;
          })
        );
      }],
      ["projects: the menu at the button's bottom-left corner", (r) => {
        const input = r.projects.menus[0]?.input;
        return input !== undefined && Math.abs(input.x - r.projects.corner.x) <= 1 && Math.abs(input.y - r.projects.corner.y) <= 1;
      }],
      ['dismissed: nothing asked of main, and no sheet', (r) => r.projects.menus[0]?.answer === null && r.projects.proposeShare === 0 && r.projects.sheetOpen === false]
    ]
  },
  ES: {
    title: 'the pick opens the share sheet over the Settings page, and its draft is the one File → Share Project… asks for that project',
    clauses: [
      ['the pick opens the share sheet over the Settings page, titled Share p2, on Sessions', (r) => {
        const s = r.settings.sheet;
        return s.open === true && s.title === shareTitle('p2') && J(s.segments) === J([{ id: 'sessions', text: WORDS.sessions, on: true }, { id: 'orchestrator', text: WORDS.orchestrator, on: false }]);
      }],
      // PHASE 382 (D30): the box is ticked by default, so each draft is asked with it.
      ["one proposeShare from the Settings window, with p2's folder and the ticked box", (r) => r.settings.calls.length === 1 && r.settings.calls[0].from === 'settings' && J(trimmedArgs(r.settings.calls[0].args)) === J(filesDraftArgs(r.folder))],
      ['File → Share Project… on p2: one proposeShare from the main window, with the same folder and the ticked box', (r) => r.main.sheet.open === true && r.main.sheet.title === shareTitle('p2') && r.main.calls.length === 1 && r.main.calls[0].from === 'main' && J(trimmedArgs(r.main.calls[0].args)) === J(filesDraftArgs(r.folder))],
      ["the two drafts' line and Details equal, and neither refused", (r) => {
        const a = r.settings.calls[0].answer;
        const b = r.main.calls[0].answer;
        return typeof a.line === 'string' && a.line.startsWith(WORDS.lineStart) && a.line === b.line && Array.isArray(a.details) && a.details.length > 0 && J(a.details) === J(b.details) && a.refusal === null && b.refusal === null;
      }],
      ['each draft names its own invite: two hashes, different', (r) => {
        const a = r.settings.calls[0].answer;
        const b = r.main.calls[0].answer;
        return typeof a.hash === 'string' && a.hash !== '' && typeof b.hash === 'string' && b.hash !== '' && a.hash !== b.hash;
      }],
      ['both sheets cancelled, and no link made', (r) => r.cancel.settings === true && r.cancel.main === true && r.confirmShare === 0]
    ]
  },
  EP: {
    title: "a share present: the page every element, rectangle and word the parent's, and no empty face",
    clauses: [
      ['Make link pressed once from the main window, Done closed the sheet, and the pasteboard untouched at both builds', (r) => r.head.made.confirmShare === 1 && r.head.made.from === 'main' && r.head.made.closed === true && r.head.made.clip === 0 && r.parent.made.clip === 0],
      // PHASE 380 (D17): the parent's page with its top glyph line taken out and everything below it moved up by one amount.
      // PHASE 380.1 (D13): HEAD's link reaches shells, so its row carries the shell mark, taken out of HEAD's page here.
      // PHASE 382 (D31): and the files mark, taken out of HEAD's page here.
      ["the page with a share: every element, rectangle and word the parent's but the glyph line, the shell mark and the files mark, the link's minute masked", (r) => {
        const h = withoutFilesMark(withoutShellMark(r.head.page));
        const s = shiftedWithoutTopGlyph(r.parent.page, h);
        return s.ok && comparePresent(s.expected, h).ok;
      }],
      ["Phase 380.1: HEAD draws the shell mark once, on the open link's row, with no words of its own, and the parent none", (r) => shellMarksOf(r.head.page).length === 1 && /\[data-shared-invite=/.test(shellMarksOf(r.head.page)[0]) && shellMarkWords(r.head.page) === 0 && shellMarksOf(r.parent.page).length === 0],
      ["Phase 382: HEAD draws the files mark once, on the open link's row, with no words of its own, and the parent none", (r) => filesMarksOf(r.head.page).length === 1 && /\[data-shared-invite=/.test(filesMarksOf(r.head.page)[0]) && filesMarkWords(r.head.page) === 0 && filesMarksOf(r.parent.page).length === 0],
      ['no empty face with a share present, at either build', (r) => r.parent.page.face === 0 && r.head.page.face === 0]
    ]
  },
  RUN: {
    title: "the run's hygiene",
    clauses: [
      ['no native menu opened in any launch', (r) => r.recorders.every((x) => x.popups === 0)],
      ['the stand-ins were preflighted before every launch', (r) => r.tailscalePreflights.length === r.launches && r.tailscalePreflights.every((x) => x === true) && r.dnsPreflights.length === r.launches && r.dnsPreflights.every((x) => x === true)],
      ['no real Tailscale and nothing forbidden', (r) => r.realTailscale === 0 && r.samples > 0 && r.forbidden === 0],
      ['UDP to 127.0.0.1 alone', (r) => r.udp.samples > 0 && r.udp.leaks === 0],
      ["every DNS question an A, RD 0, for the stand-in's name", (r) => Array.isArray(r.dns.problems) && r.dns.problems.length === 0],
      ['every launch held its agents', (r) => r.precheck.length === r.launches && r.precheck.every((x) => x === true) && r.agentsHeld.length === r.launches && r.agentsHeld.every((x) => x === true)],
      ["every manifest program the run's: a shell", (r) => r.manifests.length === r.launches && r.manifests.every((m) => m.outside.length === 0)],
      ['nothing this run started is left', (r) => r.standinLeft === 0 && r.runLeft === 0 && r.electronsLeft === 0],
      ['the scratch socket is gone', (r) => r.socketGone === true],
      ["his census read no change around every launch", (r) => r.census.length === r.launches && r.census.every((c) => c === 'no change')],
      ['his shell history did not move', (r) => ['unmoved', 'his terminal'].includes(historyHeld(r.history))],
      ['nothing opened and his pasteboard untouched', (r) => r.recorders.length === r.launches && r.recorders.every((x) => x.open === 0 && x.clip === 0)]
    ]
  }
};

const isMap = (x) => x !== null && x !== undefined && typeof x === 'object' && x.els !== null && typeof x.els === 'object';
const hooksWhole = (live) => live?.hooks?.ok === true && WATCHED.every((c) => (live.hooks.watched ?? []).includes(c));
/** A step of the run that threw (the probe's own, never the app's answer): its arm cannot be read. */
const stoppedWhy = (r) => (Array.isArray(r?.stopped) && r.stopped.length > 0 ? `a step of the run stopped before the arm was read: ${r.stopped.join('; ')}` : null);

/**
 * When an arm's reading cannot be graded: what is missing, or null. A step the
 * PROBE could not take (it threw) reads UNREADABLE; what the PARENT must show
 * for a comparison to mean anything reads UNREADABLE when it is missing; what
 * HEAD failed to draw is graded, and fails.
 */
export const UNREADABLE_WHEN = {
  RAIL: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    const all = [r?.parent?.at760, r?.parent?.at640, r?.head?.at760, r?.head?.at640];
    if (all.some((x) => x === null || x === undefined || !Array.isArray(x.rows) || !Array.isArray(x.groups) || x.nav === null || x.nav === undefined)) return 'a rail was not read at one size or at one build';
    if ([r.parent.at760, r.head.at760].some((x) => J(x.inner) !== J(SIZES.own.inner)) || [r.parent.at640, r.head.at640].some((x) => J(x.inner) !== J(SIZES.min.inner))) return `the Settings window was not 760 × 532 and 640 × 452 inside at both builds (${J(all.map((x) => x.inner))})`;
    if ([r.parent.at760, r.parent.at640].some((x) => x.groups.length !== 1 || x.groups[0]?.id !== GROUP_ID || J(texts(x.rows)) !== J(D1_ORDER))) return "the parent's rail is not 0.120.0's (one Remote Access group, Machines under Phone), so equal would say nothing";
    if (railKeysAll(r).some((x) => x?.up?.focused !== true || x?.down?.focused !== true)) return 'a rail row never took the focus at one build, so its arrow keys were not pressed on it';
    return null;
  },
  PAGES: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    for (const id of PAGE_IDS) {
      const reads = [r?.parent?.[id]?.a, r?.parent?.[id]?.b, r?.head?.[id]];
      if (!reads.every(isMap) || !reads.every((p) => Array.isArray(p.words))) return `the ${id} page was not read at both builds (twice at the parent)`;
      if (reads.some((p) => p.section !== PAGE_LABEL[id])) return `a read of the ${id} page showed another page, so its hash did not land`;
      if (reads.some((p) => J(p.inner) !== J(SIZES.own.inner))) return `the ${id} page was not read at 760 × 532 at both builds`;
      const masked = maskOf(reads[0], reads[1]).size;
      if (masked > Math.max(5, Math.ceil(Object.keys(reads[0].els).length * 0.05))) return `the parent's ${id} page moved in ${String(masked)} elements between two reads a second apart, so it never settled`;
    }
    const s = r?.shared;
    if ([s?.parent?.title, s?.parent?.glyph, s?.head?.title].some((x) => x === null || x === undefined) || s?.head?.glyph === undefined) return "Shared Projects' title and glyph line were not read at both builds";
    return null;
  },
  PH: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    for (const face of ['rest', 'lines', 'published']) if (!isMap(r?.parent?.[face])) return `the parent's ${face} face was not read`;
    if (r.parent.lines.confirm !== true || stepState(r.parent.lines, 'publish') !== 'confirm') return "the parent's own switch never drew its lines, so the lines face says nothing";
    if (stepState(r.parent.published, 'publish') !== 'published') return "the parent's door never published, so the published face says nothing";
    if (r.parent.codeShown !== true) return "the parent never showed its code by itself, so its published face is not the face after the section's own Cancel";
    if (r.head === null || r.head === undefined || typeof r.head !== 'object') return 'HEAD was never read';
    for (const face of ['rest', 'lines', 'published']) if (isMap(r.head[face]) && J(r.parent[face].inner) !== J(r.head[face].inner)) return `the ${face} face was read at another size at each build`;
    return null;
  },
  SH: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    if (r?.parentOff?.open !== true || r.parentOff.connection !== 'sheet' || !isMap(r.parentOff) || J((r.parentOff.buttons ?? []).map((b) => b?.text)) !== J([WORDS.cancel, WORDS.turnOn])) return "the parent's door-off sheet was not read as 0.120.0 draws it (the connection, then Cancel and Turn on), so the parent is not 0.120.0";
    if (r?.parentOn?.open !== true || !isMap(r.parentOn) || r.parentOn.makeLink?.drawn !== true || r.parentOn.makeLink.disabled !== false) return "the parent's door-on sheet was not read with Make link to press";
    if (!hooksWhole(r?.live)) return "main's invoke recorder did not take every channel it counts, so its counts say nothing";
    if (r.live.hooks.forkHooked !== true) return "utilityProcess.fork was not counted, so the door's one fork is not known";
    if (!(r.live.proposeAtMount >= 1)) return "the recorder did not count the sheet's own first ask, so its zeros say nothing";
    if (!(r.live.settingsCalls >= 1)) return 'the recorder heard nothing from the Settings window, so its zeros there say nothing';
    if (typeof r.folder !== 'string' || typeof r.name !== 'string' || typeof r.project !== 'string') return 'the run did not record its folder, its project and the stand-in name';
    if (r.off === null || r.off === undefined) return 'the share sheet was never read';
    if (r.off.open === true && r.ret?.focused !== true) return 'the focus never landed on the sheet itself, so Return was not pressed where it must be';
    return null;
  },
  REC: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    const p = r?.parentPhone;
    if (p?.status === null || p?.status === undefined || typeof p.status.confirmHash !== 'string' || p.status.confirmState !== 'confirmed') return "the parent's Phone path was not read confirmed after its Allow, so there is nothing to hold HEAD to";
    if (p.record?.read !== true || p.record.row !== true) return `the parent's record file could not be read (${String(p.record?.why ?? 'no pocket:door row')})`;
    for (const x of ['headShare', 'headPhone']) if (r[x]?.record !== undefined && r[x]?.record !== null && r[x].record.read !== true) return `HEAD's ${x} record file could not be read (${String(r[x].record.why ?? 'no reading')})`;
    return null;
  },
  SP: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    if (!isMap(r?.parentOn) || r.parentOn.section !== SHARED_SECTION || r.parentOn.connection !== false) return "the parent's door-on page was not read";
    if (r.parentOn.face !== 0) return "the parent's door-on page draws an empty face, so the parent is not 0.120.0";
    if (!hooksWhole(r?.live)) return "main's invoke recorder did not take every channel it counts, so its counts say nothing";
    if (r.live.scenarioTook !== true) return "the stand-in's approval scenario did not take, so Tailscale's approval face says nothing";
    if (r.off === null || r.off === undefined) return 'the page was never read with the door off';
    return null;
  },
  FA: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    if (!hooksWhole(r?.live)) return "main's invoke recorder did not take every channel it counts, so its counts say nothing";
    if (r.live.forkHooked !== true) return 'utilityProcess.fork was not counted, so "no door process" is not known';
    if (r.live.scenarioTook !== true) return "the stand-in's stopped scenario did not take";
    if (r.live.rewritten !== true) return "the stand-in's scenario was not written back to running, so the return says nothing";
    if (r.off?.open !== true || r.off.connection !== 'sheet') return 'the share sheet never drew its connection, so Turn on was not pressed';
    return null;
  },
  DL: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    for (const build of ['parent', 'head']) for (const s of DL_STEPS) if (r?.[build]?.[s] === null || r?.[build]?.[s] === undefined) return `the ${s} link was not read at ${build === 'parent' ? 'the parent' : 'HEAD'}`;
    if (r.parent.machines.group !== GROUP_ID) return "the parent's Machines row sits outside Remote Access, so the parent is not 0.120.0";
    if (r.parent.pair1.section !== 'Phone') return "the parent's own Pair a Phone… did not land on Phone, so there is nothing to hold HEAD to";
    return null;
  },
  EF: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    for (const build of ['parent', 'head']) {
      for (const [door, w] of EF_READS) {
        const x = r?.[build]?.[door]?.[w];
        const at = `with the door ${door} at ${w === 'at760' ? '760' : '1200'} px at ${build === 'parent' ? 'the parent' : 'HEAD'}`;
        if (x === null || x === undefined || typeof x !== 'object' || x.title === undefined || x.glyph === undefined) return `the empty page was not read ${at}`;
        if (J(x.inner) !== J(w === 'at760' ? SIZES.own.inner : SIZES.wide.inner)) return `the empty page was not read at its width ${at} (${J(x.inner)})`;
        if (x.connection !== (door === 'off')) return `the door was not ${door} ${at}, so the reading is not the face it names`;
        if (x.groups !== 0 || x.joins !== 0) return `something was shared or joined ${at}, so the page is not the empty page`;
        if (build === 'parent' && (x.faces !== 0 || !Array.isArray(x.after) || x.after.length !== 0)) return `the parent draws more than the title, the glyph line and the connection ${at}, so it is not 0.120.0`;
      }
    }
    return null;
  },
  EM: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    if (!hooksWhole(r?.live)) return "main's invoke recorder did not take every channel it counts, so its counts say nothing";
    if (r.live.menuReplaced !== true) return "ui:popupMenu was not answered by the recorder, so a native menu could have opened and the menu's record says nothing";
    if (r.live.popupHooked !== true) return 'Menu.prototype.popup was not counted, so "no native menu" is not known';
    if (r.none === null || r.none === undefined || r.none.clicked !== true) return 'Share a Project… was not pressed with no project open';
    if (r.none.replaced !== true || r.none.popupHooked !== true) return "ui:popupMenu or Menu.prototype.popup was not the recorder's in the launch with no project, so its zero menus say nothing";
    const noneAnswer = r.none.lists?.[0]?.answer;
    if (Array.isArray(noneAnswer) && noneAnswer.some(shareableByProbe)) return 'a project was open on this Mac where none should be, so the press that finds none says nothing';
    if (r.projects === null || r.projects === undefined || r.projects.clicked !== true) return 'Share a Project… was not pressed with the three projects open';
    const answer = r.projects.lists?.[0]?.answer;
    if (Array.isArray(answer) && J(answer.filter(shareableByProbe).map((p) => p.name).sort()) !== J(['p1', 'p1', 'p2'])) return "the run's three projects (p1, p1 and p2) were not the open ones, so the menu's rows say nothing";
    if (r.projects.corner === null || r.projects.corner === undefined) return "the button's corner was not read before the press";
    return null;
  },
  ES: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    if (!hooksWhole(r?.live)) return "main's invoke recorder did not take every channel it counts, so its counts say nothing";
    if (r.live.menuReplaced !== true) return "ui:popupMenu was not answered by the recorder, so the pick was not the run's";
    if (r.doorOn !== true) return 'the door was not on, so the share sheet drew no draft to compare';
    if (typeof r.folder !== 'string' || r.folder === '') return "the run did not record p2's folder";
    if (r.tab?.selected !== true) return 'p2 never came to the front in the main window, so File → Share Project… asked for another project';
    if (r.settings === null || r.settings === undefined || r.main === null || r.main === undefined) return 'the pick or File → Share Project… was not read';
    if (straddled(r.settings.calls?.[0]?.answer, r.main.calls?.[0]?.answer)) return `the line's minute moved between the two asks ${String(r.attempts)} time(s), so equal could not be asked`;
    return null;
  },
  EP: (r) => {
    if (stoppedWhy(r) !== null) return stoppedWhy(r);
    for (const build of ['parent', 'head']) {
      const x = r?.[build];
      const who = build === 'parent' ? 'the parent' : 'HEAD';
      if (x?.made === null || x?.made === undefined) return `Make link was never pressed at ${who}`;
      if (!isMap(x.page) || !Array.isArray(x.page.wordList)) return `the page with a share was not read at ${who}`;
      if (J(x.page.inner) !== J(SIZES.own.inner)) return `the page with a share was not read at 760 × 532 at ${who}`;
    }
    if (r.parent.made.confirmShare !== 1 || r.parent.made.closed !== true) return "the parent's Make link was not pressed once and closed, so its page is not the page with one share";
    if (r.parent.page.groups !== 1 || r.parent.page.invites !== 1) return "the parent's page was not read with the one share it made";
    return null;
  },
  RUN: (r) => {
    if (!(r?.launches >= 1)) return 'no launch ran';
    if (!Array.isArray(r.recorders) || r.recorders.some((x) => x.read === true && x.popupHooked !== true)) return 'Menu.prototype.popup was not counted in a launch, so "no native menu opened" says nothing';
    if (!Array.isArray(r.manifests) || r.manifests.some((m) => m.read !== true)) return `a manifest could not be read after its app was gone (${J((r.manifests ?? []).filter((m) => m.read !== true).map((m) => m.why))})`;
    if (typeof r.history?.before !== 'string' || typeof r.history?.after !== 'string' || r.history.before.split('|').includes('none') || r.history.after.split('|').includes('none')) return `his shell history could not be read (${J(r.history ?? null)})`;
    if (historyHeld(r.history) === 'unread') return 'his shell history moved and was not read again after the quiet wait';
    if (!Array.isArray(r.census) || r.census.some((c) => String(c).startsWith('not read'))) return 'a launch ended before its census was read';
    if (r.socketRead !== true) return 'tmux was not reached to ask whether the scratch server is gone';
    if (!Array.isArray(r.recorders) || r.recorders.some((x) => x.read !== true)) return "a launch's recorders were never read, so their zeros say nothing";
    if (!(r.dns?.questions > 0)) return 'the name check asked nothing, so no question was graded';
    return null;
  }
};

/** One arm's verdict, UNREADABLE asked first: `{ state: 'pass' | 'fail' | 'unreadable', failed, why }`. */
export function verdictOf(id, reading) {
  if (reading === null || reading === undefined || typeof reading !== 'object') return { state: 'unreadable', failed: [], why: 'there is no reading' };
  let why = null;
  try {
    why = UNREADABLE_WHEN[id]?.(reading) ?? null;
  } catch (err) {
    why = `the reading could not be asked whether it is whole (${String(err?.message ?? err)})`;
  }
  if (why !== null) return { state: 'unreadable', failed: [], why };
  const g = grade(id, reading);
  return { state: g.ok ? 'pass' : 'fail', failed: g.failed, why: null };
}
/** One arm's verdict: `{ ok, failed }`. A clause that throws is a failed clause. */
export function grade(id, reading) {
  const failed = [];
  for (const [name, predicate] of GRADERS[id].clauses) {
    let ok = false;
    try {
      ok = predicate(reading) === true;
    } catch {
      ok = false;
    }
    if (!ok) failed.push(name);
  }
  return { ok: failed.length === 0, failed };
}

// ---------------------------------------------------------------------------
// --grader-self-test and --list-graders: start nothing
// ---------------------------------------------------------------------------

export const GRADER_FIXTURES = join(ROOT, 'build', 'p3782', 'fixtures', 'graders.json');

/** A dotted path into a reading: its parent and the last key (a number for an array index). */
function at(obj, path) {
  const keys = String(path).split('.');
  let o = obj;
  for (const k of keys.slice(0, -1)) o = o[/^\d+$/.test(k) ? Number(k) : k];
  const last = keys[keys.length - 1];
  return { o, k: /^\d+$/.test(last) ? Number(last) : last };
}
/**
 * Apply a broken fixture's ops to a copy of the honest reading. A path may hold
 * a dot inside an element's key, so `set`, `delete` and `nudge` also take a
 * `path` ARRAY. `nudge` adds `by` to one rectangle side.
 */
export function applyOps(reading, ops) {
  const locate = (p) => {
    if (!Array.isArray(p)) return at(reading, p);
    let o = reading;
    for (const k of p.slice(0, -1)) o = o[k];
    return { o, k: p[p.length - 1] };
  };
  for (const op of ops) {
    if (op.set !== undefined) {
      const { o, k } = locate(op.set);
      o[k] = structuredClone(op.value);
    } else if (op.push !== undefined) {
      const { o, k } = locate(op.push);
      o[k].push(structuredClone(op.value));
    } else if (op.delete !== undefined) {
      const { o, k } = locate(op.delete);
      if (Array.isArray(o)) o.splice(k, 1);
      else delete o[k];
    } else if (op.copy !== undefined && op.to !== undefined) {
      const from = locate(op.copy);
      const { o, k } = locate(op.to);
      o[k] = structuredClone(from.o[from.k]);
    } else if (op.nudge !== undefined) {
      const { o, k } = locate(op.nudge);
      o[k][op.side] += op.by;
    } else if (op.swap !== undefined) {
      const { o } = locate([...op.swap, 0]);
      const [i, j] = op.at;
      [o[i], o[j]] = [o[j], o[i]];
    } else throw new Error(`an op this reader does not know: ${J(op)}`);
  }
  return reading;
}

async function graderSelfTest() {
  let failures = 0;
  const say = (ok, text) => {
    if (!ok) failures += 1;
    process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`);
  };
  let fixtures = null;
  try {
    fixtures = JSON.parse(readFileSync(GRADER_FIXTURES, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  let clauses = 0;
  if (fixtures !== null) {
    const honest = fixtures.honest ?? {};
    const broken = Array.isArray(fixtures.broken) ? fixtures.broken : [];
    say(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    say(J(Object.keys(honest).sort()) === J(Object.keys(GRADERS).sort()), `one honest reading per grader (${J(Object.keys(honest))})`);
    for (const id of Object.keys(GRADERS)) {
      const v = verdictOf(id, structuredClone(honest[id]));
      say(v.state === 'pass', `${id}'s honest reading passes${v.state === 'pass' ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
    }
    const sole = new Map(Object.keys(GRADERS).map((id) => [id, new Set()]));
    const unreadableSeen = new Set();
    for (const c of broken) {
      if (GRADERS[c.arm] === undefined) {
        say(false, `the broken reading "${String(c.name)}" names ${J(c.arm)}, which is no arm`);
        continue;
      }
      const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
      if (unknown.length > 0) {
        say(false, `${c.arm} "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
        continue;
      }
      let v;
      try {
        v = verdictOf(c.arm, applyOps(structuredClone(honest[c.arm]), c.ops ?? []));
      } catch (err) {
        say(false, `${c.arm} "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
        continue;
      }
      const want = J([...(c.mustFail ?? [])].sort());
      const got = J([...v.failed].sort());
      const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
      say(right, `${c.arm} answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
      if (right && c.expect === 'fail' && (c.mustFail ?? []).length === 1) sole.get(c.arm).add(c.mustFail[0]);
      if (right && c.expect === 'unreadable') unreadableSeen.add(c.arm);
    }
    for (const [id, g] of Object.entries(GRADERS)) {
      for (const [name] of g.clauses) {
        clauses += 1;
        say(sole.get(id).has(name), `${id}: "${name}" goes red on a broken reading of its own`);
      }
    }
    for (const id of Object.keys(UNREADABLE_WHEN)) say(unreadableSeen.has(id), `${id}: a reading missing what its clauses need reads UNREADABLE, never a pass or a failure`);
    // PHASE 382: the readings before it of the three arms it moved (SH, ES, EP), each of which must no longer pass.
    {
      const moved = fixtures.moved382 ?? null;
      say(moved !== null && typeof moved === 'object' && J(Object.keys(moved).sort()) === J(['EP', 'ES', 'SH']), `the fixtures hold the reading before Phase 382 of each arm it moved (${J(Object.keys(moved ?? {}))})`);
      for (const id of ['SH', 'ES', 'EP']) {
        let v;
        try {
          v = verdictOf(id, structuredClone(moved?.[id] ?? null));
        } catch (err) {
          v = { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
        }
        say(moved?.[id] !== undefined && v.state === 'fail', `${id} (the reading before Phase 382): no longer passes, because Phase 382 moved this arm on purpose (${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`})`);
      }
    }
  }
  // THIS FILE'S OWN READERS, over made-up inputs.
  {
    say(stepOf('div', ['b', 'a', ''], [['data-phone-step', 'publish'], ['data-phone-confirm', '']]) === 'div.a.b[data-phone-confirm][data-phone-step=publish]', 'stepOf keys an element by its tag, its classes sorted and its hook attributes sorted');
    let clock = 0;
    const anims = [
      { playState: 'running', pending: false, effect: { getComputedTiming: () => ({ endTime: 150 }) }, finished: false, finish() { this.finished = true; this.playState = 'finished'; } },
      { playState: 'running', pending: false, effect: { getComputedTiming: () => ({ endTime: Infinity }) }, finished: false, finish() { this.finished = true; } }
    ];
    const settled = await settleAnimations(() => anims, async (ms) => { clock += ms; }, () => clock, 100);
    say(settled.finished === 1 && anims[0].finished === true && anims[1].finished === false && settled.polls > 0, `settleAnimations waits on a finite animation, finishes it at its budget and leaves an endless one alone (${J(settled)})`);
    say(isClockKey('a > p.phone-countdown[data-phone-countdown]#0') && isClockKey('x > span[data-phone-name-time=1]#0') && !isClockKey('a > p.phone-line#0'), 'isClockKey names the countdown and the name check line, and nothing else');
    const tokens = [['/private/var/tmp/run', '<RUN>'], ['/private/var/tmp/run/pa-profile', '<PROFILE>'], ['/private/var/tmp/wt', '<CHECKOUT>']];
    say(tokenized('/private/var/tmp/run/pa-profile/logs and /var/tmp/run/x and /private/var/tmp/wt/build', tokens) === '<PROFILE>/logs and <RUN>/x and <CHECKOUT>/build', 'tokenized names the profile inside the run as the profile, and reads the /var spelling too');
    const tm = tokenizedMap({ 'div[data-shared-folder=/private/var/tmp/run/p1]#0': { r: { x: 0, y: 0, w: 1, h: 1 }, t: '/private/var/tmp/run/p1' } }, tokens);
    say(J(Object.keys(tm)) === J(['div[data-shared-folder=<RUN>/p1]#0']) && tm['div[data-shared-folder=<RUN>/p1]#0'].t === '<RUN>/p1', 'tokenizedMap tokenizes the keys and the words');
    const R = (x, y, w, h) => ({ x, y, w, h });
    const pa = { words: ['a', 'now'], els: { r: { r: R(0, 0, 9, 9), t: null }, c: { r: R(0, 0, 4, 1), t: 'now' }, k: { r: R(0, 2, 4, 1), t: 'kept' } } };
    const pb = { words: ['a', '1s'], els: { r: { r: R(0, 0, 9, 9), t: null }, c: { r: R(0, 0, 4, 1), t: '1s' }, k: { r: R(0, 2, 4, 1), t: 'kept' } } };
    const hOk = { words: ['a', '3s'], els: { r: { r: R(0, 0, 9, 9), t: null }, c: { r: R(0, 0, 4, 1), t: '3s' }, k: { r: R(0, 2, 4, 1), t: 'kept' } } };
    const hBad = { words: ['a', '3s'], els: { r: { r: R(0, 0, 9, 9), t: null }, c: { r: R(0, 0, 4, 1), t: '3s' }, k: { r: R(0, 2, 4, 1), t: 'gone' } } };
    const ok1 = comparePage(pa, pb, hOk);
    const bad1 = comparePage(pa, pb, hBad);
    say(J(ok1.mask) === J(['c']) && ok1.sameKeys && ok1.moved.length === 0 && ok1.reworded.length === 0 && ok1.wordsSame === null && J(bad1.reworded) === J(['k']), 'comparePage masks what moved between the parent\'s two reads, compares the rest, and skips the words when the parent\'s own two disagreed');
    say(minuteMasked('Lets … before Thu 16:02 read …') === 'Lets … before <day hh:mm> read …' && minuteMasked('before Thursday') === 'before Thursday', "minuteMasked masks the share line's day and minute and nothing else");
    const root = 'div.modal.sharing-sheet#0';
    const line = `${root} > p.sharing-glyph-line#0`;
    const face = (lineH, belowY, shift = 0) => ({ els: { [root]: { r: R(0, 0, 480, 200 + lineH), t: null }, [`${root} > h2.modal-title#0`]: { r: R(21, 21, 438, 28), t: 'Share p1' }, [line]: { r: R(21, 80, 438, lineH), t: null }, [`${line} > span#0`]: { r: R(41, 80, 400, lineH), t: `Lets the first Mac before Thu 16:0${String(lineH % 10)} read` }, [`${root} > div.modal-actions#0`]: { r: R(21, belowY + shift, 438, 28), t: null } } });
    const parentFace = face(40, 140);
    say(compareDoorOn(parentFace, face(40, 140)).ok && compareDoorOn(parentFace, face(60, 160)).ok, 'compareDoorOn reads a line wrapped one row taller with everything below it moved by exactly that');
    say(!compareDoorOn(parentFace, face(40, 140, 7)).ok && !compareDoorOn(parentFace, face(60, 163)).ok, 'compareDoorOn refuses an element below the line moved by anything else');
    say(J(trimmedArgs(['/p1', { '<undefined>': true }])) === J(['/p1']) && J(trimmedArgs(['/p1', 'orchestrator'])) === J(['/p1', 'orchestrator']) && J(trimmedArgs([{ on: true }])) === J([{ on: true }]), "trimmedArgs drops the preload's trailing undefined and keeps a real second argument");
    say(historyHeld({ before: 'a', after: 'a', quiet: null }) === 'unmoved' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'c' } }) === 'his terminal' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'b' } }) === 'held' && historyHeld({ before: 'a', after: 'b', quiet: null }) === 'unread', 'historyHeld: unmoved, his terminal, held and unread');
    say(D1_ORDER.length === 12 && new Set(D1_ORDER).size === 12 && D1_ORDER.indexOf('Machines') === D1_ORDER.indexOf('Phone') + 1 && D1_ORDER.indexOf('Shared Projects') === D1_ORDER.indexOf('Machines') + 1 && D1_ORDER.at(-1) === 'Diagnostics', "D1's order: twelve rows, Machines then Shared Projects right after Phone, Diagnostics last");
    say(
      HEAD_ORDER.length === 12 && J([...HEAD_ORDER].sort()) === J([...D1_ORDER].sort()) && J(HEAD_ORDER.slice(-3)) === J(HEAD_GROUPED) && HEAD_ORDER[HEAD_ORDER.length - 4] === 'Diagnostics' && J(ABOVE_MOVE) === J(D1_ORDER.slice(0, 8)) && HEAD_DOWN_FROM_SHARED === 'General',
      "Phase 379.4's order: the same twelve rows, Diagnostics directly above Phone, Machines and Shared Projects, which end the rail; the eight rows above them 0.120.0's; ↓ from the last row wraps to General"
    );
    say(shareTitle(PROJECT) === 'Share p1' && WORDS.same.split(/\s+/).length === 6, "the share title and the one sentence's six words");
    // PHASE 379.3's own readers (build/p3793/SPEC.md §5, D7, D8, §0.1 item 4).
    const counts = [WORDS.emptyLead, `${WORDS.sessions} ${WORDS.sessionsLine}`, `${WORDS.orchestrator} ${WORDS.orchestratorLine}`, WORDS.shareAProject, WORDS.emptyFoot].map((s) => s.split(/\s+/).length);
    // Phase 380 (build/p380/SPEC.md D17): the Sessions mode's line was a word shorter, 13 and 57 in all; Phase 380.1
    // (build/p3801/SPEC.md D13) says agent and shell sessions, two words more: 15 and 59.
    say(FACE_WORDS.length === FACE_WORD_COUNT && FACE_WORD_COUNT === 59 && J(counts) === J([14, 15, 13, 3, 14]) && WORDS.shareAProject.endsWith('…') && WORDS.emptyLead.includes("person's"), `the face's words are §5's as Phase 380.1 moved them: 14, 15, 13, 3 and 14, 59 in all (${J(counts)})`);
    // Phase 380's own readers: the parent's top glyph line taken out, the share line made every agent's.
    {
      const sec = 'section[data-settings-section=shared-projects]#0';
      const p = { els: { [sec]: { r: { x: 24, y: 24, w: 512, h: 120 }, t: null }, [`${sec} > h1.set-title#0`]: { r: { x: 24, y: 24, w: 512, h: 28 }, t: 'Shared Projects' }, [`${sec} > p.set-shared-glyph.sharing-glyph-line#0`]: { r: { x: 24, y: 60, w: 512, h: 20 }, t: null }, [`${sec} > p.set-shared-glyph.sharing-glyph-line#0 > span#0`]: { r: { x: 44, y: 60, w: 200, h: 20 }, t: 'Claude Code sessions only' }, [`${sec} > div.set-card#0`]: { r: { x: 24, y: 96, w: 512, h: 40 }, t: 'x' } }, wordList: ['Shared', 'Projects', 'Claude', 'Code', 'sessions', 'only', 'x'], words: 7 };
      const h = { els: { [sec]: { r: { x: 24, y: 24, w: 512, h: 84 }, t: null }, [`${sec} > h1.set-title#0`]: { r: { x: 24, y: 24, w: 512, h: 28 }, t: 'Shared Projects' }, [`${sec} > div.set-card#0`]: { r: { x: 24, y: 60, w: 512, h: 40 }, t: 'x' } }, wordList: ['Shared', 'Projects', 'x'], words: 3 };
      const w = withoutTopGlyph(p);
      const s = shiftedWithoutTopGlyph(p, h);
      const off = structuredClone(h);
      off.els[`${sec} > div.set-card#0`].r.y = 62;
      say(Object.keys(w.els).length === 3 && J(w.wordList) === J(['Shared', 'Projects', 'x']) && w.words === 3 && s.ok && s.dy === -36 && comparePresent(s.expected, h).ok && !comparePresent(shiftedWithoutTopGlyph(p, off).expected, off).ok && !shiftedWithoutTopGlyph(p, p).ok && withoutTopGlyph(null) === null, 'withoutTopGlyph takes out the top glyph line and its four words; shiftedWithoutTopGlyph moves what lay below it up by one amount, read from HEAD, and refuses an element off it and a page that did not move');
      const sheet = 'div.modal#0';
      const lineK = `${sheet} > p.sharing-glyph-line#0`;
      const pOn = { line: 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/f).', els: { [lineK]: { r: { x: 0, y: 0, w: 400, h: 40 }, t: null }, [`${lineK} > span.gmux-icon.sharing-glyph#0`]: { r: { x: 0, y: 0, w: 14, h: 14 }, t: null }, [`${lineK} > span.gmux-icon.sharing-glyph#0 > svg#0`]: { r: { x: 0, y: 0, w: 14, h: 14 }, t: null }, [`${lineK} > span#0`]: { r: { x: 20, y: 0, w: 380, h: 40 }, t: 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/f).' } } };
      const e = everyAgentLine(pOn);
      say(J(Object.keys(e.els)) === J([lineK, `${lineK} > span#0`]) && e.line.includes(' read agent and shell sessions of ') && e.els[`${lineK} > span#0`].t.includes(' read agent and shell sessions of ') && !e.line.includes('Claude Code') && everyAgentLine(null) === null, "everyAgentLine takes the mark and everything inside it out of the line, and says agent and shell sessions (Phase 380.1) where the parent's line said Claude Code's");
      // PHASE 380.1's own reader: the shell mark on a link's row taken out of HEAD's page, and found where it is.
      const rowK = `${sec} > div.set-card#0 > div.set-row[data-shared-invite=<INVITE>]#0 > div.set-row-text#0 > span.set-row-label#0`;
      const markK = `${rowK} > span.set-shared-shell#0`;
      const withMark = { els: { [rowK]: { r: { x: 0, y: 0, w: 220, h: 18 }, t: 'Link open until Thu 16:02' }, [markK]: { r: { x: 200, y: 2, w: 14, h: 14 }, t: null }, [`${markK} > span.gmux-icon.sharing-glyph#0`]: { r: { x: 200, y: 2, w: 14, h: 14 }, t: null } }, wordList: ['Link', 'open', 'until', 'Thu', '16:02'] };
      const taken = withoutShellMark(withMark);
      say(J(Object.keys(taken.els)) === J([rowK]) && J(shellMarksOf(withMark)) === J([markK]) && shellMarkWords(withMark) === 0 && shellMarksOf({ els: { [`${sec} > span.set-shared-claude#0`]: { r: {}, t: null } } }).length === 0 && shellMarkWords({ els: { [markK]: { r: {}, t: 'Shell sessions too' } } }) === 3 && withoutShellMark(null) === null, 'withoutShellMark takes the shell mark and what it holds out of a page and nothing else; shellMarksOf finds the mark itself and never the Claude Code mark; shellMarkWords counts any word drawn inside it');
      // PHASE 382's own readers: the box taken out of HEAD's sheet with what lies below it moved up by its footprint,
      // the line's files and history taken out, and the files mark taken out of HEAD's page and found where it is.
      const box = `${'S'} > div.field.sharing-files#0`;
      const sheetH = { wordList: ['Mode', 'Files', 'and', 'history', 'Lets', 'sessions,', 'files', 'and', 'history', 'of', 'p1'], words: 11, line: 'Lets sessions, files and history of p1', els: { S: { r: { x: 0, y: 0, w: 400, h: 200 }, t: null }, 'S > div.sharing-mode#0': { r: { x: 0, y: 10, w: 400, h: 28 }, t: null }, [box]: { r: { x: 0, y: 50, w: 400, h: 20 }, t: null }, [`${box} > label.preset-row#0 > span.preset-label#0`]: { r: { x: 20, y: 51, w: 100, h: 18 }, t: 'Files and history' }, 'S > p.sharing-glyph-line#0': { r: { x: 0, y: 82, w: 400, h: 40 }, t: 'Lets sessions, files and history of p1' }, 'S > div.modal-actions#0': { r: { x: 0, y: 150, w: 400, h: 28 }, t: null } } };
      const nb = withoutFilesWords(withoutFilesBox(sheetH));
      say(J(Object.keys(nb.els)) === J(['S', 'S > div.sharing-mode#0', 'S > p.sharing-glyph-line#0', 'S > div.modal-actions#0']) && nb.els.S.r.h === 168 && nb.els['S > div.sharing-mode#0'].r.y === 10 && nb.els['S > p.sharing-glyph-line#0'].r.y === 50 && nb.els['S > div.modal-actions#0'].r.y === 118 && nb.line === 'Lets sessions of p1' && nb.els['S > p.sharing-glyph-line#0'].t === 'Lets sessions of p1' && J(nb.wordList) === J(['Mode', 'Lets', 'sessions', 'of', 'p1']) && nb.words === 5 && J(filesBoxesOf(sheetH)) === J([box]) && withoutFilesBox({ els: { S: { r: {}, t: null } } }).els.S !== undefined, "withoutFilesBox takes the box out and moves what lay below it up by its footprint, what holds it shorter by the same; withoutFilesWords takes the line's files and history out");
      const fmK = `${rowK} > span.set-shared-files#0`;
      const withFiles = { els: { ...withMark.els, [fmK]: { r: { x: 218, y: 2, w: 14, h: 14 }, t: null }, [`${fmK} > span.gmux-icon.sharing-glyph#0`]: { r: { x: 218, y: 2, w: 14, h: 14 }, t: null } } };
      say(J(Object.keys(withoutFilesMark(withFiles).els)) === J(Object.keys(withMark.els)) && J(filesMarksOf(withFiles)) === J([fmK]) && filesMarkWords(withFiles) === 0 && filesMarksOf(withMark).length === 0 && J(trimmedArgs(filesDraftArgs('/p1'))) === J(['/p1', { '<undefined>': true }, true]), "withoutFilesMark takes the files mark and what it holds out of a row and leaves the rest; filesDraftArgs is the ticked box's draft, kept whole by trimmedArgs");
    }
    say(shareableByProbe({ machineId: undefined }) && shareableByProbe({ machineId: 'local' }) && shareableByProbe({}) && !shareableByProbe({ machineId: 'studio' }) && !shareableByProbe({ machineId: 'share:0123' }) && !shareableByProbe({ machineId: 'SHARE:x' }), "shareableByProbe keeps this Mac's projects and refuses another machine's and a joined one");
    const list = [
      { id: 'a', name: 'p1', path: '/r/p1' },
      { id: 'b', name: 'p1', path: '/h/dup/p1', machineId: 'local' },
      { id: 'c', name: 'p1', path: '/far/p1', machineId: 'studio' },
      { id: 'd', name: 'p2', path: '/h/p2' },
      { id: 'e', name: 'p2', path: '/j/p2', machineId: 'share:0123456789abcdef' }
    ];
    say(
      J(expectedMenuRows(list)) === J([{ id: 'a', label: 'p1', sublabel: '/r/p1' }, { id: 'b', label: 'p1', sublabel: '/h/dup/p1' }, { id: 'd', label: 'p2' }]) && J(expectedMenuRows([])) === '[]' && J(expectedMenuRows(null)) === '[]',
      'expectedMenuRows keeps the local rows in order, by id and name, the folder only under the names two kept rows share (a remote or joined p1 or p2 is not counted)'
    );
    say(linkMasked('Link open until Thu 16:02') === 'Link open until <day hh:mm>' && linkMasked('Link open until Thursday') === 'Link open until Thursday', "linkMasked masks an invite row's day and minute and nothing else");
    const draft = (line, hash) => ({ line, details: ['Your project p2 (/h/p2).', 'Until Thu 16:02.'], hash, refusal: null });
    say(
      straddled(draft('Lets … before Thu 16:02 read …', 'x'), { ...draft('Lets … before Thu 16:03 read …', 'y'), details: ['Your project p2 (/h/p2).', 'Until Thu 16:03.'] }) && !straddled(draft('Lets … before Thu 16:02 read …', 'x'), draft('Lets … before Thu 16:02 read …', 'y')) && !straddled(draft('Lets … before Thu 16:02 read … p2', 'x'), draft('Lets … before Thu 16:02 read … p3', 'x')),
      'straddled reads two drafts a minute apart as a straddle, and neither equal drafts nor another folder'
    );
    const pageAt = (label, w) => ({ wordList: ['p1', ...label.split(' ')], els: { s: { r: R(0, 0, 500, 200), t: null }, l: { r: R(20, 60, w, 18), t: label }, b: { r: R(400, 60, 80, 28), t: 'Copy link' } } });
    say(comparePresent(pageAt('Link open until Thu 16:02', 160), pageAt('Link open until Thu 16:11', 157)).ok && !comparePresent(pageAt('Link open until Thu 16:02', 160), { ...pageAt('Link open until Thu 16:11', 157), els: { ...pageAt('x', 1).els, l: { r: R(20, 63, 157, 18), t: 'Link open until Thu 16:11' } } }).ok && !comparePresent(pageAt('Link open until Thu 16:02', 160), pageAt('Link closed until Thu 16:02', 160)).ok, "comparePresent masks the link's minute and lets its label's width move, and nothing else");
  }
  // THE PAGE KIT runs in a window, which this test has none of: here it is compiled, not run. It is
  // made of this file's own constants alone.
  {
    let why = null;
    try {
      new Script(kitSource(), { filename: 'p3782-page-kit.js' });
    } catch (err) {
      why = String(err?.message ?? err);
    }
    say(why === null, `the page kit compiles${why === null ? '' : ` (${why})`}`);
  }
  // MAIN'S RECORDER, run in a vm over a fake electron made inside that vm (so its Map is the vm's own):
  // each watched invoke recorded once by the window that sent it, the preload's trailing undefined kept as
  // a marker, the handler's own answer handed back, a handler registered later wrapped too, the door's fork
  // counted and still made, nothing opened, his pasteboard never read, and a second install no second wrap.
  {
    const ctx = createContext({ Buffer, setImmediate });
    runInContext(
      [
        'var made = { forks: [], opened: [], pasteboard: [], menus: [], popups: [], closed: 0 };',
        'var handlers = new Map();',
        "handlers.set('pocket:setDoor', (e, a) => ({ set: a }));",
        "handlers.set('pocket:confirmDoor', (e, a) => ({ allowed: true, read: a }));",
        "handlers.set('pocket:recheck', () => ({ state: 'off' }));",
        "handlers.set('sharing:proposeShare', (e, folder) => Promise.resolve({ draft: 'tok', line: 'Lets ' + folder, details: ['d'], hash: 'h1', name: 'p1', folder, refusal: null }));",
        "handlers.set('sharing:confirmShare', () => Promise.resolve({ ok: true, link: 'tortie://join/secret-never-kept', invite: 'i', refusal: null }));",
        "handlers.set('pocket:status', () => ({ state: 'off' }));",
        "handlers.set('projects:list', () => Promise.resolve([{ id: 'a', name: 'p1', path: '/p1', extra: 1 }, { id: 'b', name: 'p2', path: '/p2', machineId: 'studio' }]));",
        "handlers.set('ui:popupMenu', (e, input) => { made.menus.push(input); return Promise.resolve('opened'); });",
        'function FakeMenu() {}',
        'FakeMenu.prototype.popup = function () { made.popups.push(1); };',
        'var fake = {',
        '  ipcMain: { _invokeHandlers: handlers, handle(ch, fn) { handlers.set(ch, fn); } },',
        "  utilityProcess: { fork(p) { made.forks.push(p); return { pid: 7 }; } },",
        "  shell: { openExternal(u) { made.opened.push(u); return Promise.resolve('real'); }, openPath(p) { made.opened.push(p); return Promise.resolve('real'); }, showItemInFolder(p) { made.opened.push(p); } },",
        "  clipboard: { readText() { made.pasteboard.push('read'); return 'his words'; }, writeText() { made.pasteboard.push('write'); } },",
        '  nativeImage: { createEmpty() { return {}; } },',
        '  Menu: FakeMenu',
        '};',
        "var require = (id) => (id === 'electron' ? fake : null);"
      ].join('\n'),
      ctx
    );
    let first = null;
    let again = null;
    let why = null;
    try {
      first = JSON.parse(runInContext(hooksSource(), ctx));
      again = JSON.parse(runInContext(hooksSource(), ctx));
      runInContext(
        [
          "var main = { sender: { getURL: () => 'file:///x/out/renderer/index.html' } };",
          "var settings = { sender: { getURL: () => 'file:///x/out/renderer/settings/index.html#shared-projects' } };",
          "var answers = [handlers.get('sharing:proposeShare')(main, '/p1', undefined), handlers.get('pocket:setDoor')(settings, { on: true }), handlers.get('pocket:status')(settings)];",
          "fake.ipcMain.handle('pocket:late', () => 'late');",
          "answers.push(handlers.get('pocket:late')(main));",
          "fake.utilityProcess.fork('/x/out/main/pocket-door.js', [], {});",
          "fake.utilityProcess.fork('/x/out/main/watcher-process.js', [], {});",
          "fake.shell.openExternal('https://example.invalid/');",
          'var pasted = fake.clipboard.readText();'
        ].join('\n'),
        ctx
      );
    } catch (err) {
      why = String(err?.message ?? err);
    }
    const g = why === null ? JSON.parse(runInContext('JSON.stringify({ rec: globalThis.__p3782, answers: answers.map((a) => (a && typeof a.then === "function" ? "<promise>" : a)), made, pasted })', ctx)) : null;
    say(why === null && first?.ok === true && J(first.watched) === J([...WATCHED]) && first.forkHooked === true && first.openHooked === true && first.menuReplaced === true && first.popupHooked === true && again?.again === true && again.menuReplaced === true, `the recorder installs over every watched channel, counts forks, replaces shell, ui:popupMenu and Menu.prototype.popup, and a second install wraps nothing twice (${why ?? J({ first, again })})`);
    const calls = g?.rec?.calls ?? [];
    say(
      J(calls.map((c) => [c.ch, c.from, c.args])) === J([['sharing:proposeShare', 'main', ['/p1', { '<undefined>': true }]], ['pocket:setDoor', 'settings', [{ on: true }]]]) && J(trimmedArgs(calls[0]?.args)) === J(['/p1']),
      `each watched invoke is recorded once, by the window that sent it, the trailing undefined a marker (${J(calls.map((c) => [c.ch, c.from, c.args]))})`
    );
    say(J(g?.answers) === J(['<promise>', { set: { on: true } }, { state: 'off' }, 'late']) && g?.rec?.counts?.['pocket:late'] === 1 && g?.rec?.byFrom?.main === 2 && g?.rec?.byFrom?.settings === 2, `the handlers' own answers come back, a handler registered later is wrapped, and every invoke is counted by window (${J({ answers: g?.answers, byFrom: g?.rec?.byFrom })})`);
    // PHASE 379.3: the answers kept, the menu answered by the script, the native menu counted and never opened.
    let late = null;
    let lateWhy = null;
    try {
      runInContext(
        [
          "var p = handlers.get('projects:list')(settings);",
          "var m1 = handlers.get('ui:popupMenu')(settings, { x: 10.4, y: 20, items: [{ id: 'i1', label: 'p1' }, { id: 'i2', label: 'p2' }] });",
          "globalThis.__p3782.menuAnswer = { label: 'p2' };",
          "var m2 = handlers.get('ui:popupMenu')(settings, { x: 1, y: 2, items: [{ type: 'separator' }, { id: 'i1', label: 'p1' }, { id: 'i2', label: 'p2' }] });",
          "var c = handlers.get('sharing:confirmShare')(main, { draft: 'tok', linesRead: [], hashRead: 'h1' });",
          'new fake.Menu().popup({ callback: function () { made.closed += 1; } });'
        ].join('\n'),
        ctx
      );
      await new Promise((r) => setImmediate(r));
      await new Promise((r) => setImmediate(r));
      late = JSON.parse(runInContext('JSON.stringify({ rec: globalThis.__p3782, made, ours: globalThis.__p3782.menuIsOurs() })', ctx));
    } catch (err) {
      lateWhy = String(err?.message ?? err);
    }
    const lc = late?.rec?.calls ?? [];
    const lists = lc.filter((x) => x.ch === 'projects:list');
    const menus = lc.filter((x) => x.ch === 'ui:popupMenu');
    say(lateWhy === null && lists.length === 1 && lists[0].from === 'settings' && J(lists[0].answer) === J([{ id: 'a', name: 'p1', path: '/p1', machineId: null }, { id: 'b', name: 'p2', path: '/p2', machineId: 'studio' }]), `projects:list's answer is kept beside its call, by id, name, path and machine (${lateWhy ?? J(lists)})`);
    say(lc.find((x) => x.ch === 'sharing:proposeShare')?.answer?.hash === 'h1' && lc.find((x) => x.ch === 'sharing:proposeShare')?.answer?.draft === undefined && J(lc.find((x) => x.ch === 'sharing:proposeShare')?.answer) === J({ line: 'Lets /p1', details: ['d'], hash: 'h1', name: 'p1', folder: '/p1', refusal: null }), "a draft's line, Details, hash, name, folder and refusal are kept, and never its token");
    say(!J(late ?? {}).includes('secret-never-kept') && lc.filter((x) => x.ch === 'sharing:confirmShare').length === 1 && lc.find((x) => x.ch === 'sharing:confirmShare')?.answer === undefined, "sharing:confirmShare is counted and its answer, which carries the link, is never kept");
    say(menus.length === 2 && J(menus.map((x) => x.answer)) === J([null, 'i2']) && J(menus[0].args) === J([{ x: 10.4, y: 20, items: [{ id: 'i1', label: 'p1' }, { id: 'i2', label: 'p2' }] }]) && J(late?.made?.menus) === '[]' && late?.ours === true, `ui:popupMenu is answered by the script (dismissed, then the row labelled p2) with its input kept, and the app's own handler never runs (${J(menus.map((x) => x.answer))})`);
    say(late?.rec?.popups?.length === 1 && J(late?.made?.popups) === '[]' && late?.made?.closed === 1, 'Menu.prototype.popup is counted, opens nothing and closes at once');
    say(J(g?.made?.forks) === J(['/x/out/main/pocket-door.js', '/x/out/main/watcher-process.js']) && doorForksSince(g?.rec, 0) === 1, 'every fork is still made and counted, and the door is the fork of pocket-door.js alone');
    say(J(g?.made?.opened) === '[]' && g?.rec?.open?.length === 1 && g?.pasted === '' && J(g?.made?.pasteboard) === '[]' && g?.rec?.clip?.length === 1, 'nothing reaches the real shell or his pasteboard: each is recorded instead');
    say(callsFrom(g?.rec, 'pocket:setDoor', 0, 'settings').length === 1 && callsFrom(g?.rec, 'pocket:setDoor', 0, 'main').length === 0 && callsFrom(g?.rec, 'sharing:proposeShare', Date.now() + 60_000).length === 0, 'callsFrom filters by channel, window and moment');
  }
  process.stdout.write(failures === 0 ? `[p3782] grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own, every arm's UNREADABLE shown, and this file's own readers.\n` : `[p3782] grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

if (process.argv.includes('--grader-self-test')) process.exit((await graderSelfTest()) ? 0 : 1);
if (process.argv.includes('--list-graders')) {
  for (const [id, g] of Object.entries(GRADERS)) {
    process.stdout.write(`${id}: ${g.title}\n`);
    for (const [name] of g.clauses) process.stdout.write(`  - ${name}\n`);
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --preflight: what the run needs. It starts nothing.
// ---------------------------------------------------------------------------

/** The sources a HEAD reading is made of; out/ older than any of them is refused. */
const SOURCES = Object.freeze([
  'src/renderer/settings/SettingsApp.tsx',
  'src/renderer/settings/settings.css',
  'src/renderer/settings/PhoneSection.tsx',
  'src/renderer/settings/phone/StepsCard.tsx',
  'src/renderer/settings/phone/Connection.tsx',
  'src/renderer/settings/SharedProjectsSection.tsx',
  'src/renderer/sharing/ShareSheet.tsx',
  'src/renderer/sharing/sharing-copy.ts',
  'src/renderer/sharing/sharing.css',
  'src/renderer/sharing/shareable.ts',
  'src/renderer/app/Titlebar.tsx',
  'src/renderer/app/menu-actions.ts',
  'src/renderer/app/lazy-modals.tsx',
  'src/main/pocket/invites.ts',
  'src/main/sharing/ipc.ts'
]);
/** The built files a launch loads, at either checkout. */
const BUILT = Object.freeze(['out/main/index.js', 'out/renderer/index.html', 'out/renderer/settings/index.html']);
const ELECTRON_APP = join('node_modules', 'electron', 'dist', 'Electron.app');
const PARENT = (process.env['P3782_PARENT_CHECKOUT'] ?? '').trim();

/** `tmux` on this process's PATH, as the helper's census will look for it. */
function tmuxOnPath() {
  for (const dir of String(process.env['PATH'] ?? '').split(delimiter)) {
    if (dir === '') continue;
    try {
      if (statSync(join(dir, 'tmux')).isFile()) return join(dir, 'tmux');
    } catch {
      /* not here */
    }
  }
  return null;
}

function preflightProblems() {
  const p = [];
  if (PARENT === '') p.push(`P3782_PARENT_CHECKOUT is not set. The parent (${SNAPSHOT}, 0.120.0's code, built) is the run's reference: every arm compares HEAD with it`);
  else {
    const parent = resolve(PARENT);
    if (parent === ROOT) p.push('P3782_PARENT_CHECKOUT is this checkout, so the parent would be HEAD');
    for (const f of BUILT) if (!existsSync(join(parent, f))) p.push(`${parent}/${f} is missing: build the parent checkout first`);
    if (!existsSync(join(parent, ELECTRON_APP))) p.push(`${parent}/${ELECTRON_APP} is missing`);
  }
  for (const f of BUILT) if (!existsSync(join(ROOT, f))) p.push(`${join(ROOT, f)} is missing: npm run build first`);
  if (BUILT.every((f) => existsSync(join(ROOT, f)))) {
    const oldest = Math.min(...BUILT.map((f) => statSync(join(ROOT, f)).mtimeMs));
    const newer = SOURCES.filter((s) => existsSync(join(ROOT, s)) && statSync(join(ROOT, s)).mtimeMs > oldest);
    if (newer.length > 0) p.push(`out/ is older than ${newer.join(', ')}: build first`);
  }
  if (!existsSync(join(ROOT, ELECTRON_APP))) p.push(`${ELECTRON_APP} is missing in this checkout, and every launch runs this checkout's Electron`);
  if (tmuxOnPath() === null) p.push("no tmux on this process's PATH, and build/electron-run.mjs's census runs it around every launch");
  for (const f of ['build/p330/tailscale-standin.mjs', 'build/p332/dns-standin.mjs', 'build/hidden-agents.mjs', 'build/scratch-login.mjs', 'build/p3782/fixtures/graders.json']) if (!existsSync(join(ROOT, f))) p.push(`${f} is missing`);
  if (!existsSync('/usr/bin/sqlite3')) p.push("/usr/bin/sqlite3 is missing, which reads each manifest's own copy");
  if (!existsSync('/usr/sbin/lsof')) p.push("/usr/sbin/lsof is missing, which samples main's UDP");
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`[p3782] REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`[p3782] preflight PASS: the parent ${resolve(PARENT)} (${SNAPSHOT}, 0.120.0's code) is built, out/ is current, Electron is unpacked in both checkouts, tmux is on PATH, the stand-ins are here\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------

const { cdpEval, wsConnect } = await import('../cdp-client.mjs');
const { pickRendererTarget } = await import('../cdp-target.mjs');
const { AGENTS_LIST_EXPR, hiddenAgentsBesides, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict, writeHiddenAgents } = await import('../hidden-agents.mjs');
const { DEFAULT_SCENARIO, endStandinProcesses, makeStandin, preflightStandin, watchForRealTailscale } = await import('../p330/tailscale-standin.mjs');
const { NAME_SERVERS_VAR, loopbackOnlyServers, makeDnsStandin, nameQuestionProblems } = await import('../p332/dns-standin.mjs');
const { manifestSessions, within } = await import('../scratch-login.mjs');

const TAG = '[p3782]';
const t0 = Date.now();
const load = () => loadavg().map((x) => x.toFixed(1)).join(' ');
const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
const refuse = (why) => {
  console.error(`${TAG} REFUSED. ${why}`);
  process.exit(2);
};
const run = (cmd, args, options = {}) => spawnSync(cmd, args, { encoding: 'utf8', timeout: 30_000, maxBuffer: 64 * 1024 * 1024, ...options });
const historyStat = () =>
  ['.zsh_history', '.bash_history']
    .map((n) => {
      try {
        const s = statSync(join(userInfo().homedir, n));
        return `${String(s.size)} ${String(Math.floor(s.mtimeMs / 1000))}`;
      } catch {
        return 'none';
      }
    })
    .join('|');
const HISTORY_BEFORE = historyStat();
const SOCKET = (process.env['GMUX_TMUX_SOCKET'] ?? '').trim();
if (!/^gmux-p3782-/.test(SOCKET)) refuse(`"${SOCKET}" is not a gmux-p3782 harness socket. Run \`npm run probe:p3782\`, which wraps this file in build/harness-socket.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOME and the profiles.');
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('; '));
}
const PARENT_ROOT = resolve(PARENT);
const KEEP = (process.env['P3782_KEEP'] ?? '') === '1';
const ARMS = new Set(((process.env['P3782_ARMS'] ?? '').trim() || ARM_IDS.join(',')).split(',').map((x) => x.trim()).filter((x) => x !== ''));
for (const a of ARMS) if (!ARM_IDS.includes(a)) refuse(`P3782_ARMS names ${J(a)}, which is no arm (${ARM_IDS.join(', ')})`);
const on = (id) => ARMS.has(id);
const OUT = (process.env['P3782_OUT_DIR'] ?? '').trim() || join(ROOT, 'out', 'p3782');

// ---------------------------------------------------------------------------
// The scratch world
// ---------------------------------------------------------------------------

mkdirSync(join(HARNESS_DIR, 'p3782'), { recursive: true });
const RUN = realpathSync(join(HARNESS_DIR, 'p3782'));
const HOME = join(RUN, 'home');
const P1 = join(RUN, PROJECT);
const NODE_BIN = join(RUN, 'nodebin');
const STANDIN_DIR = join(RUN, 'tailscale');
const APP_PATH = `${NODE_BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const HIDDEN_PREFIX = 'p3782';
const HIDDEN_IDS = hiddenAgentsBesides([]);
const NAME = DEFAULT_SCENARIO.dnsName.replace(/\.$/, '');
/** The five launches, their profiles no prefix of one another. */
const LAUNCH = Object.freeze({
  pa: { label: 'p3782-parent', checkout: PARENT_ROOT, profile: join(RUN, 'pa-profile') },
  ha: { label: 'p3782-head-share', checkout: ROOT, profile: join(RUN, 'ha-profile') },
  hb: { label: 'p3782-head-phone', checkout: ROOT, profile: join(RUN, 'hb-profile') },
  hc: { label: 'p3782-head-settings', checkout: ROOT, profile: join(RUN, 'hc-profile') },
  hd: { label: 'p3782-head-failure', checkout: ROOT, profile: join(RUN, 'hd-profile') }
});
{
  const profiles = Object.values(LAUNCH).map((l) => l.profile);
  if (profiles.some((a) => profiles.some((b) => a !== b && b.startsWith(a)))) refuse('one profile path is a prefix of another');
}
/** The run's own short TMPDIR, made once nothing can refuse any more, and removed in the `finally`. */
const SHORT = mkdtempSync('/private/var/tmp/p3782-');
/** Which launches the arms asked for need. */
const NEEDS = Object.freeze({
  pa: ['RAIL', 'PAGES', 'PH', 'SH', 'REC', 'SP', 'DL', 'EF', 'EP'].some(on),
  ha: ['RAIL', 'PAGES', 'SH', 'REC', 'EF', 'EM', 'ES', 'EP'].some(on),
  hb: ['PH', 'REC', 'DL'].some(on),
  hc: on('SP'),
  hd: on('FA') || on('EM')
});
/** The parent's Phone path is needed for its door-on faces, its record and its published face, and turns the door on for EF and EP. */
const PARENT_PHONE_PATH = ['PH', 'REC', 'SH', 'SP', 'EF', 'EP'].some(on);
/** HEAD's share path turns the door on at ha, which EF's door-on face, ES's drafts and EP's link need. */
const HEAD_SHARE_PATH = ['SH', 'REC', 'EF', 'ES', 'EP'].some(on);
/** Each launch's own paths, as tokens (SPEC §8, PAGES). */
/**
 * The build's own version (the General page draws "Version 0.121.0."; its words
 * are compared one by one, so the number alone is masked), since Phase 380: the parent is 0.120.0 and HEAD a later release, so
 * the line differs by the version alone and says nothing about this phase.
 */
const versionWordOf = (checkout) => {
  try {
    const v = JSON.parse(readFileSync(join(checkout, 'package.json'), 'utf8')).version;
    return typeof v === 'string' && /^\d+\.\d+\.\d+$/.test(v) ? v : null;
  } catch {
    return null;
  }
};
const tokensFor = (L) => [
  [versionWordOf(L.checkout), '<VERSION>'],
  [L.profile, '<PROFILE>'],
  [HOME, '<HOME>'],
  [RUN, '<RUN>'],
  [HARNESS_DIR, '<HARNESS>'],
  [SHORT, '<TMPDIR>'],
  [L.checkout, '<CHECKOUT>']
];

const report = { checkout: ROOT, parent: PARENT_ROOT, socket: SOCKET, load: { start: load() }, arms: [], readings: {}, printed: {}, timings: {} };
let failures = 0;
let unreadable = 0;
function arm(id, reading) {
  const v = verdictOf(id, reading);
  report.readings[id] = reading;
  if (v.state === 'unreadable') return cannotRead(id, v.why);
  const ok = v.state === 'pass';
  report.arms.push({ id, ok, failed: v.failed, title: GRADERS[id].title });
  if (!ok) failures += 1;
  say(`${ok ? 'PASS' : 'FAIL'} ${id}: ${GRADERS[id].title}${ok ? '' : `; FAILED ${J(v.failed)}`}`);
  return undefined;
}
function cannotRead(id, why) {
  unreadable += 1;
  report.arms.push({ id, ok: null, said: why });
  say(`UNREADABLE ${id}: ${why}`);
}
/** A UDP peer that is not 127.0.0.1: the one error no step may catch, because it ends the run. */
class Leak extends Error {}
/** The steps that threw, by name, each with its error: an arm that needed one reads UNREADABLE. */
const stepErrors = new Map();
/** Which steps each arm's reading is made of. */
const STEPS_OF = Object.freeze({
  RAIL: ['pa rail', 'pa rail up', 'pa rail down', 'ha rail', 'ha rail up', 'ha rail down'],
  PAGES: ['pa pages', 'ha pages'],
  PH: ['pa phone path', 'hb phone path'],
  SH: ['pa door-off sheet', 'pa phone path', 'pa door-on sheet', 'ha share path'],
  REC: ['pa phone path', 'ha share path', 'hb phone path'],
  SP: ['pa phone path', 'pa door-on page', 'hc settings path'],
  FA: ['hd world', 'hd failure and return'],
  DL: ['pa links', 'hb links'],
  EF: ['pa empty face off', 'pa phone path', 'pa empty face on', 'ha empty face off', 'ha share path', 'ha empty face on'],
  EM: ['hd no project', 'ha more projects', 'ha share menu'],
  ES: ['ha share path', 'ha more projects', 'ha share pick'],
  EP: ['pa phone path', 'pa share present', 'ha share path', 'ha share present']
});
const stoppedFor = (id) => STEPS_OF[id].filter((n) => stepErrors.has(n)).map((n) => `${n}: ${stepErrors.get(n)}`);
/** One step of a launch, timed; a step that throws leaves its reading null and is named on every arm that needed it. */
async function step(name, body) {
  const started = Date.now();
  try {
    return await body();
  } catch (err) {
    if (err instanceof Leak) throw err;
    stepErrors.set(name, String(err?.message ?? err).slice(0, 400));
    say(`a step stopped: ${name}: ${String(err?.message ?? err)}`);
    return null;
  } finally {
    report.timings[name] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// The world's guards: the Tailscale stand-in, the DNS stand-in, main's UDP
// ---------------------------------------------------------------------------

let TS = null;
let DNS = null;
let watch = null;
const shims = new Set();
const apps = new Set();
let currentApp = 0;
const tailscalePreflights = [];
const dnsPreflights = [];
const precheck = [];
const agentsHeld = [];
const census = [];
const recorders = [];
const launched = [];
let agentsRefused = false;

/** `a:1->b:2` → `b:2`, or null for a socket with no peer (p3332's). */
export function udpPeerOf(name) {
  const i = String(name).indexOf('->');
  return i < 0 ? null : String(name).slice(i + 2);
}
const udp = { samples: 0, leaks: [] };
function sampleUdp() {
  const pid = currentApp;
  if (!(pid > 0)) return;
  udp.samples += 1;
  const r = run('/usr/sbin/lsof', ['-a', '-p', String(pid), '-iUDP', '-n', '-P', '-F', 'n'], { timeout: 10_000 });
  for (const name of String(r.stdout ?? '').split('\n').filter((l) => l.startsWith('n')).map((l) => l.slice(1))) {
    const peer = udpPeerOf(name);
    if (peer !== null && !/^127\.0\.0\.1:\d+$/.test(peer)) udp.leaks.push({ at: Date.now(), name });
  }
}
const udpTimer = setInterval(sampleUdp, 2_000);
udpTimer.unref?.();
function stopIfLeaked() {
  if (udp.leaks.length > 0) throw new Leak(`main sent UDP to something that is not 127.0.0.1: ${J(udp.leaks.slice(0, 3))}. The run stops here and the app is ended.`);
}
async function waitFor(test, ms, every = 250) {
  const started = Date.now();
  for (;;) {
    stopIfLeaked();
    const v = await test();
    if (v) return v;
    if (Date.now() - started >= ms) return null;
    await sleep(every);
  }
}

// ---------------------------------------------------------------------------
// The windows: the main window, its main process and the Settings window
// ---------------------------------------------------------------------------

const INHERITED = Object.fromEntries(
  [...Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_|CODEX_|NODE_OPTIONS$)/.test(n)), 'TERM_SESSION_ID', 'TERM_PROGRAM', 'NVM_BIN', 'BUN_INSTALL', 'SSH_AUTH_SOCK'].map((n) => [n, undefined])
);
const devtoolsPort = (k) => {
  try {
    return Number(readFileSync(join(k.L.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
  } catch {
    return 0;
  }
};
async function targetsOf(k) {
  const port = devtoolsPort(k);
  if (!(port > 0)) return [];
  try {
    return await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
  } catch {
    return [];
  }
}
async function attachMainWindow(k, timeoutMs = 150_000) {
  const started = Date.now();
  let why = 'no DevToolsActivePort yet';
  for (;;) {
    const picked = pickRendererTarget(await targetsOf(k));
    if (picked.target !== null) {
      const cdp = await wsConnect(picked.target.webSocketDebuggerUrl);
      await cdp.call('Runtime.enable');
      for (let i = 0; i < 300; i += 1) {
        if ((await cdpEval(cdp, "window.gmux !== undefined && window.gmux.pocket !== undefined && window.gmux.sharing !== undefined && typeof window.__p293 === 'object'", 10_000)) === true) return cdp;
        await sleep(300);
      }
      cdp.close();
      throw new Error('the main window never armed window.gmux and the probe registry');
    }
    why = picked.why;
    if (Date.now() - started > timeoutMs) throw new Error(`no app window: ${why}`);
    await sleep(300);
  }
}
async function attachInspector(handle) {
  for (let i = 0; i < 150; i += 1) {
    const m = /Debugger listening on (ws:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+)/i.exec(handle.text());
    if (m !== null) return wsConnect(m[1]);
    await sleep(200);
  }
  throw new Error("main's inspector never appeared");
}
/** One expression in main, through its inspector. */
async function mev(k, expr, ms = 30_000) {
  const r = await k.main.call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, includeCommandLineAPI: true }, ms);
  if (r.error || r.result?.exceptionDetails) throw new Error(`main refused: ${J(r.error ?? r.result.exceptionDetails).slice(0, 300)}`);
  return r.result?.result?.value;
}
/** One expression in a window, its answer as JSON or an error. */
async function rev(cdp, expr, ms = 60_000) {
  return JSON.parse(await cdpEval(cdp, `(async () => { try { const v = await (${expr}); return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`, ms));
}
async function pocketStatus(k) {
  const got = await rev(k.cdp, 'window.gmux.pocket.status()');
  return got.ok ? got.value : null;
}
async function waitStatus(k, test, ms) {
  let last = null;
  const ok = await waitFor(async () => {
    last = await pocketStatus(k);
    return last !== null && test(last);
  }, ms, 300);
  return { ok: ok === true, status: last };
}

/** THE PAGE KIT: every reader this run runs in a window, its pure parts by their own source. */
function kitSource() {
  return String.raw`(() => {
  if (window.__p3782k) return true;
  const stepOf = ${stepOf.toString()};
  const settleAnimations = ${settleAnimations.toString()};
  const KEY_DATA = /^data-(?:phone|settings|connection|sharing|shared)(?:-|$)/;
  const OPEN_PHONE = ${J(WORDS.openPhone)};
  const r2 = (n) => Math.round(n * 100) / 100;
  const text = (e) => (e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : null);
  const relTo = (base) => (el) => { const b = el.getBoundingClientRect(); return { x: r2(b.x - base.x), y: r2(b.y - base.y), w: r2(b.width), h: r2(b.height) }; };
  const stepEl = (e) => stepOf(e.tagName.toLowerCase(), (e.getAttribute('class') || '').split(/\s+/), [...e.attributes].filter((a) => KEY_DATA.test(a.name)).map((a) => [a.name, a.value]));
  const frame = () => Promise.race([new Promise((r) => requestAnimationFrame(() => r())), new Promise((r) => setTimeout(r, 50))]);
  const settle = async () => { await frame(); const s = await settleAnimations(() => document.getAnimations(), (ms) => new Promise((r) => setTimeout(r, ms)), () => Date.now()); await frame(); return s; };
  const mapOf = (root, skipSel, dropSel) => {
    const rel = relTo(root.getBoundingClientRect());
    const keys = new Map();
    const keyOf = (e) => {
      if (keys.has(e)) return keys.get(e);
      const step = stepEl(e);
      let n = 0;
      for (let s = e.previousElementSibling; s !== null; s = s.previousElementSibling) if (stepEl(s) === step) n += 1;
      const own = step + '#' + n;
      const key = e === root ? own : keyOf(e.parentElement) + ' > ' + own;
      keys.set(e, key);
      return key;
    };
    const skips = skipSel ? [...root.querySelectorAll(skipSel)] : [];
    const drops = dropSel ? [...root.querySelectorAll(dropSel)] : [];
    const els = {};
    for (const e of [root, ...root.querySelectorAll('*')]) {
      if (skips.some((s) => s !== e && s.contains(e))) continue;
      if (drops.some((s) => s.contains(e))) continue;
      // A leaf, its text read; since Phase 380.1 a label whose only child elements are shell marks (D13, which draw no
      // text of their own) is still read as a leaf, so its words compare with the parent's label, which holds none.
      // Since Phase 382 the files mark is such a mark too (D31).
      const leaf = [...e.children].every((c) => c.classList.contains('set-shared-shell') || c.classList.contains('set-shared-files'));
      const row = { r: rel(e), t: leaf ? (e.textContent || '').trim() : null };
      if (e.tagName === 'BUTTON') row.b = { checked: e.getAttribute('aria-checked'), label: e.getAttribute('aria-label'), disabled: e.disabled };
      if (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA' || e.tagName === 'SELECT') row.v = String(e.value);
      if (e.tagName === 'DETAILS') row.o = e.open;
      els[keyOf(e)] = row;
    }
    return { els, keyOf };
  };
  // §5's count: a disclosure by its summary, nothing aria-hidden (p378-surfaces.test.tsx's wordsOf). A
  // second argument leaves out everything inside what it matches (Phase 379.3: the page outside the face).
  const wordsOf = (root, skipSel) => {
    const out = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n !== null; n = walker.nextNode()) {
      let skip = false;
      if (skipSel && n.parentElement !== null && n.parentElement.closest(skipSel) !== null && root.contains(n.parentElement.closest(skipSel))) continue;
      for (let e = n.parentElement; e !== null; e = e.parentElement) {
        if (e.getAttribute('aria-hidden') === 'true') { skip = true; break; }
        if (e.tagName === 'DETAILS') {
          let inSummary = false;
          for (let f = n.parentElement; f !== null && f !== e; f = f.parentElement) if (f.tagName === 'SUMMARY' && f.parentElement === e) { inSummary = true; break; }
          if (!inSummary) { skip = true; break; }
        }
        if (e === root) break;
      }
      if (!skip) out.push(n.nodeValue);
    }
    return out.join(' ').split(/\s+/).filter((w) => w.length > 0);
  };
  const phoneWordOf = (root) => {
    const parts = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n !== null; n = walker.nextNode()) {
      const p = n.parentElement;
      if (p !== null && p.closest('[data-phone-confirm]') !== null) continue;
      parts.push(n.nodeValue);
    }
    return /\bphone\b/i.test(parts.join(' '));
  };
  const doorFacts = (root) => {
    const steps = [...root.querySelectorAll('[data-phone-step]')].map((s) => ({
      id: s.getAttribute('data-phone-step'),
      state: s.getAttribute('data-phone-step-state'),
      title: text(s.querySelector('.phone-step-title')),
      stateText: text(s.querySelector('.phone-step-state')),
      lines: [...s.querySelectorAll('p.phone-line')].map(text),
      actions: [...s.querySelectorAll('button')].map((b) => ({ text: text(b), action: b.getAttribute('data-phone-action'), cls: b.getAttribute('class') || '', disabled: b.disabled }))
    }));
    const confirm = root.querySelector('[data-phone-confirm]');
    const face = confirm === null ? null : [...confirm.querySelectorAll('[data-phone-face-label]')].map((dt) => { const key = dt.getAttribute('data-phone-face-label'); return [text(dt), text(confirm.querySelector('[data-phone-face-value="' + CSS.escape(key) + '"]'))]; });
    const added = confirm === null ? null : [...confirm.querySelectorAll('[data-phone-face-new] .phone-face-title')].map(text);
    const lines = confirm === null ? null : [...confirm.querySelectorAll('[data-phone-confirm-details] .set-config-lines li')].map(text);
    const actions = confirm === null ? null : confirm.querySelector('.set-config-actions');
    const allow = confirm === null ? null : confirm.querySelector('[data-phone-action="confirm-door"]');
    const approval = root.querySelector('[data-phone-approval]');
    const open = approval === null ? null : approval.querySelector('[data-phone-action="open-approval"]');
    return {
      steps,
      confirm: confirm !== null,
      confirmCount: root.querySelectorAll('[data-phone-confirm]').length,
      face,
      added,
      lines,
      actionsDisplay: actions === null ? null : getComputedStyle(actions).display,
      allow: allow === null ? null : { text: text(allow), disabled: allow.disabled },
      approval: approval === null ? null : { text: text(approval), open: open === null ? null : { text: text(open), disabled: open.disabled } },
      openTailscale: root.querySelector('[data-phone-action="open-tailscale"]') !== null
    };
  };
  const sectionLabel = (m) => { const sec = m === null ? null : m.querySelector(':scope > section'); return sec === null ? null : (sec.getAttribute('aria-label') || sec.getAttribute('data-settings-section')); };
  window.__p3782k = {
    settle,
    rail: async () => {
      await settle();
      const nav = document.querySelector('nav.set-nav');
      if (nav === null) return null;
      const nb = nav.getBoundingClientRect();
      const rel = relTo(nb);
      const rows = [...nav.querySelectorAll('button.set-nav-item')].map((b) => {
        const cod = b.querySelector('.codicon');
        const m = cod === null ? null : /(?:^|\s)codicon-([a-z0-9-]+)/.exec(cod.getAttribute('class') || '');
        const svg = b.querySelector('.gmux-icon');
        const g = b.closest('[data-settings-group]');
        return { text: text(b), icon: m !== null ? m[1] : svg !== null ? 'svg:' + String((svg.innerHTML || '').length) : null, r: rel(b), active: b.classList.contains('active'), current: b.getAttribute('aria-current'), group: g !== null && nav.contains(g) ? g.getAttribute('data-settings-group') : null };
      });
      const groups = [...nav.querySelectorAll('[data-settings-group]')].map((g) => {
        const lb = g.getAttribute('aria-labelledby');
        const label = lb ? document.getElementById(lb) : null;
        return { id: g.getAttribute('data-settings-group'), role: g.getAttribute('role'), labelledBy: lb, label: label === null ? null : (label.textContent || '').trim(), labelInside: label !== null && g.contains(label), labelR: label === null ? null : rel(label), r: rel(g), rows: [...g.querySelectorAll('button.set-nav-item')].map(text) };
      });
      return { inner: [innerWidth, innerHeight], nav: { w: r2(nb.width), h: r2(nb.height), clientHeight: nav.clientHeight, scrollHeight: nav.scrollHeight }, rows, groups, roleGroups: nav.querySelectorAll('[role="group"]').length };
    },
    railRow: (label) => { const b = [...document.querySelectorAll('nav.set-nav button.set-nav-item')].find((x) => text(x) === label); if (!b) return false; b.click(); b.focus(); return document.activeElement === b; },
    activeRow: () => { const b = document.querySelector('nav.set-nav .set-nav-item.active'); return b === null ? null : text(b); },
    settings: () => {
      const m = document.querySelector('main.set-content');
      const act = document.querySelector('nav.set-nav .set-nav-item.active');
      const g = act === null ? null : act.closest('[data-settings-group]');
      return { hash: location.hash, section: sectionLabel(m), active: act === null ? null : text(act), current: act === null ? null : act.getAttribute('aria-current'), group: g === null ? null : g.getAttribute('data-settings-group') };
    },
    page: async () => {
      const m = document.querySelector('main.set-content');
      if (m === null) return null;
      m.scrollTop = 0;
      await settle();
      const { els } = mapOf(m, 'svg.phone-qr');
      return { inner: [innerWidth, innerHeight], section: sectionLabel(m), words: (m.innerText || '').split(/\s+/).filter((w) => w.length > 0), count: Object.keys(els).length, els };
    },
    // The Shared Projects page as drawn. With faceOut, the empty face (Phase 379.3) is left out whole, and
    // the section's own height, which the face adds to, is not measured: SP compares the rest with the
    // parent's. Each open invite's id is answered beside it, for the probe to take out as a token.
    sharedPage: async (faceOut) => {
      const m = document.querySelector('main.set-content');
      const sec = m === null ? null : m.querySelector('[data-settings-section="shared-projects"]');
      if (sec === null) return null;
      m.scrollTop = 0;
      await settle();
      const rel = relTo(m.getBoundingClientRect());
      const t = sec.querySelector('h1.set-title');
      const g = sec.querySelector('p.sharing-glyph-line');
      const FACE = '[data-shared-empty]';
      const { els, keyOf } = mapOf(sec, null, faceOut ? FACE : null);
      if (faceOut) { const k0 = keyOf(sec); els[k0] = { ...els[k0], r: { ...els[k0].r, h: 0 } }; }
      const words = wordsOf(sec, faceOut ? FACE : null);
      return { inner: [innerWidth, innerHeight], section: sectionLabel(m), title: t === null ? null : rel(t), glyph: g === null ? null : rel(g), connection: sec.querySelector('[data-connection]') !== null, face: sec.querySelectorAll(FACE).length, groups: sec.querySelectorAll('[data-shared-folder]').length, inviteIds: [...sec.querySelectorAll('[data-shared-invite]')].map((e) => e.getAttribute('data-shared-invite')), words: words.length, wordList: words, els };
    },
    // EF: the empty page, from the title down: where the title, the glyph line and the connection sit, what
    // the section draws after the last of them, and the face (Phase 379.3) read whole.
    emptyFace: async () => {
      const m = document.querySelector('main.set-content');
      const sec = m === null ? null : m.querySelector('[data-settings-section="shared-projects"]');
      if (sec === null) return null;
      m.scrollTop = 0;
      await settle();
      const rel = relTo(m.getBoundingClientRect());
      const title = sec.querySelector('h1.set-title');
      const glyph = sec.querySelector('p.sharing-glyph-line');
      const conn = sec.querySelector('[data-connection="settings"]');
      // Phase 380: with no glyph line, the title is what the face sits under when the connection is gone.
      const anchor = conn !== null ? conn : glyph !== null ? glyph : title;
      const faces = [...sec.querySelectorAll('[data-shared-empty]')];
      const face = faces.length === 1 ? faces[0] : null;
      const after = anchor === null ? [] : [...sec.querySelectorAll('*')].filter((e) => !anchor.contains(e) && (anchor.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 && !faces.some((f) => f.contains(e))).map(stepEl);
      let read = null;
      if (face !== null) {
        const sr = rel(sec);
        const inside = (r) => (r.w === 0 && r.h === 0) || (r.x >= sr.x - 0.5 && r.x + r.w <= sr.x + sr.w + 0.5 && r.y >= sr.y - 0.5 && r.y + r.h <= sr.y + sr.h + 0.5);
        const btn = face.querySelector('button[data-shared-share="project"]');
        const wrap = btn === null ? null : btn.closest('.set-shared-invite');
        const colorOf = (sel) => { const e = face.querySelector(sel); return e === null ? null : getComputedStyle(e).color; };
        // The root's --text-secondary, resolved the way a colour is: a span coloured by it, read, removed.
        const swatch = document.createElement('span');
        swatch.style.color = 'var(--text-secondary)';
        document.documentElement.appendChild(swatch);
        const secondary = getComputedStyle(swatch).color;
        swatch.remove();
        read = {
          r: rel(face),
          words: wordsOf(face),
          modes: [...face.querySelectorAll('[data-shared-empty-mode]')].map((row) => ({ id: row.getAttribute('data-shared-empty-mode'), label: text(row.querySelector('.set-row-label')), caption: text(row.querySelector('.set-row-caption')) })),
          button: btn === null ? null : { text: text(btn), disabled: btn.disabled, title: btn.getAttribute('title'), wrapTitle: wrap === null ? null : wrap.getAttribute('title'), inWrap: wrap !== null && face.contains(wrap) },
          outsideBox: [face, ...face.querySelectorAll('*')].filter((e) => !inside(rel(e))).length,
          colors: { lead: colorOf('[data-shared-empty-line="lead"]'), foot: colorOf('[data-shared-empty-line="foot"]'), secondary }
        };
      }
      const anchorR = anchor === null ? null : rel(anchor);
      return {
        inner: [innerWidth, innerHeight],
        connection: conn !== null,
        groups: sec.querySelectorAll('[data-shared-folder]').length,
        joins: sec.querySelectorAll('[data-shared-join]').length,
        title: title === null ? null : rel(title),
        glyph: glyph === null ? null : rel(glyph),
        conn: conn === null ? null : rel(conn),
        anchorBottom: anchorR === null ? null : r2(anchorR.y + anchorR.h),
        after,
        faces: faces.length,
        face: read,
        overflow: { main: m.scrollWidth - m.clientWidth, sec: sec.scrollWidth - sec.clientWidth }
      };
    },
    // EM: Share a Project… as it stands, and its bottom-left corner in the window, where the menu must open.
    shareButton: () => {
      const b = document.querySelector('[data-settings-section="shared-projects"] button[data-shared-share="project"]');
      if (b === null) return { found: false };
      const w = b.closest('.set-shared-invite');
      const r = b.getBoundingClientRect();
      return { found: true, text: text(b), disabled: b.disabled, title: b.getAttribute('title'), wrapTitle: w === null ? null : w.getAttribute('title'), corner: { x: r2(r.left), y: r2(r.bottom) } };
    },
    pressShare: () => { const b = document.querySelector('[data-settings-section="shared-projects"] button[data-shared-share="project"]'); if (b === null || b.disabled) return false; b.click(); return true; },
    // Whether the share sheet is open, and NOTHING else: after Make link it holds the link (EP).
    sheetOpen: () => document.querySelector('[data-sharing-sheet="share"]') !== null,
    // The sheet's buttons' words alone: never a field's value and never its text (EP, after Make link).
    sheetButtons: () => { const m = document.querySelector('[data-sharing-sheet="share"]'); return m === null ? null : [...m.querySelectorAll('button')].map(text); },
    // A project's tab in the main window, clicked as a person clicks it, and whether it is the one in front.
    tabTo: (id) => { const w = document.querySelector('.ptab-wrap[data-project-id="' + CSS.escape(id) + '"]'); const b = w === null ? null : w.querySelector('button.ptab'); if (b === null) return false; b.click(); return true; },
    tabSelected: (id) => { const w = document.querySelector('.ptab-wrap[data-project-id="' + CSS.escape(id) + '"]'); return w !== null && w.classList.contains('selected'); },
    section: async () => {
      await settle();
      const s = document.querySelector('section[aria-label="Phone"]');
      if (s === null) return null;
      const { els, keyOf } = mapOf(s, 'svg.phone-qr');
      const titleEl = s.querySelector('h1.set-title');
      const card = s.querySelector('[data-phone-stage]');
      const keyEl = s.querySelector('[data-phone-key]');
      const alertsRow = s.querySelector('[data-phone-alerts]');
      const landmarkKeys = { title: titleEl === null ? null : keyOf(titleEl), pairBlock: card === null ? null : keyOf(card), keyRow: keyEl === null ? null : keyOf(keyEl), alertsRow: alertsRow === null ? null : keyOf(alertsRow) };
      const pads = {};
      for (const e of [titleEl, card, keyEl, alertsRow]) {
        if (e === null) continue;
        const cs = getComputedStyle(e);
        pads[keyOf(e)] = { top: r2(parseFloat(cs.paddingTop) || 0), left: r2(parseFloat(cs.paddingLeft) || 0) };
      }
      const sw = [...s.querySelectorAll('button[role="switch"]')].find((b) => b.getAttribute('aria-label') === ${J(WORDS.phoneSwitch)}) || null;
      const allow = s.querySelector('[data-phone-action="confirm-door"]');
      return { inner: [innerWidth, innerHeight], stage: card === null ? null : card.getAttribute('data-phone-stage'), steps: [...s.querySelectorAll('[data-phone-step]')].map((x) => ({ id: x.getAttribute('data-phone-step'), state: x.getAttribute('data-phone-step-state') })), confirm: s.querySelector('[data-phone-confirm]') !== null, allowReady: allow !== null && !allow.disabled, doorSwitch: sw === null ? null : { checked: sw.getAttribute('aria-checked'), disabled: sw.disabled }, landmarkKeys, pads, els };
    },
    sheet: async () => {
      await settle();
      const m = document.querySelector('[data-sharing-sheet="share"]');
      if (m === null) return { open: false };
      const conn = m.querySelector('[data-connection]');
      const mode = m.querySelector('.sharing-mode');
      const make = m.querySelector('[data-sharing-press="make-link"]');
      const reach = m.querySelector('.sharing-steps .phone-step[data-done="true"]');
      const sum = m.querySelector('details.sharing-details > summary');
      const words = wordsOf(m);
      return {
        open: true,
        title: text(m.querySelector('h2.modal-title')),
        connection: conn === null ? null : conn.getAttribute('data-connection'),
        notes: [...m.querySelectorAll('[data-connection-note]')].map(text),
        buttons: [...m.querySelectorAll('button')].filter((b) => b.closest('.sharing-mode') === null && b.closest('[data-phone-step]') === null).map((b) => ({ text: text(b), cls: b.getAttribute('class') || '', press: b.getAttribute('data-sharing-press'), disabled: b.disabled })),
        mode: mode !== null,
        segments: mode === null ? null : [...mode.querySelectorAll('[data-sharing-mode]')].map((b) => ({ id: b.getAttribute('data-sharing-mode'), text: text(b), on: b.getAttribute('aria-checked') === 'true' })),
        line: text(m.querySelector('.sharing-glyph-line')),
        reachable: reach === null ? null : { title: text(reach.querySelector('.phone-step-title')), state: text(reach.querySelector('.phone-step-state')) },
        details: sum === null ? null : text(sum),
        makeLink: make === null ? { drawn: false, disabled: null } : { drawn: true, disabled: make.disabled },
        openPhone: [...m.querySelectorAll('button')].some((b) => text(b) === OPEN_PHONE),
        phoneWord: phoneWordOf(m),
        words: words.length,
        wordList: words,
        text: m.innerText || '',
        // PHASE 382 (D30): the Files and history box, each as drawn.
        filesBox: [...m.querySelectorAll('input[data-sharing-files]')].map((i) => ({ checked: i.checked === true, disabled: i.disabled === true })),
        door: doorFacts(m),
        els: mapOf(m, null).els
      };
    },
    connection: async (frame) => {
      await settle();
      const page = document.querySelector('main.set-content');
      const sec = page === null ? null : page.querySelector('[data-settings-section="shared-projects"]');
      const root = document.querySelector('[data-connection="' + frame + '"]');
      if (root === null) return { drawn: false, door: { steps: [] } };
      const row = root.querySelector('[data-connection-switch]');
      const sw = root.querySelector('button[role="switch"]');
      return {
        drawn: true,
        label: text(row === null ? null : row.querySelector('.set-row-label')),
        caption: text(row === null ? null : row.querySelector('.set-row-caption')),
        switch: sw === null ? null : { label: sw.getAttribute('aria-label'), checked: sw.getAttribute('aria-checked'), disabled: sw.disabled },
        notes: [...(sec || document).querySelectorAll('[data-connection-note]')].map(text),
        door: doorFacts(root),
        pagePhoneWord: sec === null ? null : phoneWordOf(sec),
        // §5's 26 counts the page outside the empty face, which Phase 379.3 draws under the connection.
        pageWords: sec === null ? null : wordsOf(sec, '[data-shared-empty]').length,
        faceWords: sec === null ? null : sec.querySelectorAll('[data-shared-empty]').length === 0 ? 0 : wordsOf(sec.querySelector('[data-shared-empty]')).length
      };
    },
    click: (sel) => { const b = document.querySelector(sel); if (b === null || b.disabled) return false; b.click(); return true; },
    clickSheetButton: (label) => { const m = document.querySelector('[data-sharing-sheet="share"]'); const b = m === null ? null : [...m.querySelectorAll('button')].filter((x) => x.closest('.sharing-mode') === null && x.closest('[data-phone-step]') === null).find((x) => text(x) === label); if (!b || b.disabled) return false; b.click(); return true; },
    enabled: (sel) => { const b = document.querySelector(sel); return b !== null && !b.disabled; },
    present: (sel) => document.querySelector(sel) !== null,
    // The sheet itself takes the focus, never one of its buttons: Return on a focused button is that button's
    // own click, which says nothing about whether the sheet has a default (probe:p378's focusIn).
    focusIn: (sel) => { const m = document.querySelector(sel); if (m === null) return false; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.focus(); return document.activeElement === m; },
    look: () => { window.dispatchEvent(new FocusEvent('focus')); return true; }
  };
  return true;
})()`;
}
/** Install the kit (idempotent), then run one of its calls. */
async function kit(cdp, call, ms = 60_000) {
  if ((await cdpEval(cdp, kitSource(), 20_000)) !== true) throw new Error('the page kit did not install');
  const got = await rev(cdp, `window.__p3782k.${call}`, ms);
  if (!got.ok) throw new Error(`the page refused ${call.slice(0, 80)}: ${got.error}`);
  return got.value;
}
/** Until `test` holds of a kit call's answer, or `ms` passes: `{ ok, value }`. */
async function waitKit(cdp, call, test, ms, every = 300) {
  let last = null;
  const ok = await waitFor(async () => {
    last = await kit(cdp, call).catch(() => null);
    return last !== null && test(last);
  }, ms, every);
  return { ok: ok === true, value: last };
}
/** Real key events on a window (CDP Input), the way a key reaches the focused element. */
async function press(cdp, { key, code, vk, text, modifiers = 0 }) {
  const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
  await cdp.call('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...base, ...(text ? { text, unmodifiedText: text } : {}) });
  await cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
const KEY = Object.freeze({
  enter: { key: 'Enter', code: 'Enter', vk: 13, text: '\r' },
  up: { key: 'ArrowUp', code: 'ArrowUp', vk: 38 },
  down: { key: 'ArrowDown', code: 'ArrowDown', vk: 40 }
});

/** The Settings window's page, attached (and attached again when the window was replaced). */
async function settingsWindow(k, { open = true, timeoutMs = 30_000 } = {}) {
  if (open) await rev(k.cdp, 'window.gmux.openSettings()');
  const started = Date.now();
  for (;;) {
    const t = (await targetsOf(k)).find((x) => x.type === 'page' && /\/renderer\/settings\/index\.html/.test(String(x.url)) && typeof x.webSocketDebuggerUrl === 'string');
    if (t !== undefined) {
      if (k.settings !== null && k.settingsId === t.id) return k.settings;
      k.settings?.close();
      k.settings = await wsConnect(t.webSocketDebuggerUrl);
      k.settingsId = t.id;
      await k.settings.call('Runtime.enable');
      await k.settings.call('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => null);
      const nav = await waitFor(async () => (await cdpEval(k.settings, "document.querySelector('nav.set-nav') !== null", 10_000).catch(() => false)) === true, 20_000, 200);
      if (nav !== true) throw new Error('Settings opened and never drew its rail');
      return k.settings;
    }
    if (Date.now() - started > timeoutMs) throw new Error('no Settings window');
    await sleep(300);
  }
}
/** Move Settings to a section by its hash, and wait until the page shows it. */
async function toSection(k, id) {
  const s = await settingsWindow(k, { open: false });
  await cdpEval(s, `(() => { location.hash = ${J(id)}; return true; })()`);
  const want = PAGE_LABEL[id] ?? id;
  const got = await waitKit(s, 'settings()', (v) => v.section === want, 15_000, 200);
  if (!got.ok) throw new Error(`Settings never showed ${id} (it shows ${J(got.value)})`);
  return s;
}
/** The Settings window resized in main, and the page read back at the size it should then be. */
async function settingsSize(k, [w, h], inner) {
  await mev(k, `(() => { const { BrowserWindow } = ${LOAD}('electron'); const win = BrowserWindow.getAllWindows().find((x) => String(x.webContents.getURL()).includes('/renderer/settings/')); if (!win) return false; win.setSize(${String(w)}, ${String(h)}); return true; })()`);
  const s = await settingsWindow(k, { open: false });
  return (await waitFor(async () => J(JSON.parse(await cdpEval(s, 'JSON.stringify([innerWidth, innerHeight])'))) === J(inner), 5_000, 100)) === true;
}
async function closeSettings(k) {
  k.settings?.close();
  k.settings = null;
  k.settingsId = null;
  await mev(k, `(() => { const { BrowserWindow } = ${LOAD}('electron'); const win = BrowserWindow.getAllWindows().find((x) => String(x.webContents.getURL()).includes('/renderer/settings/')); if (!win) return false; win.close(); return true; })()`);
  await waitFor(async () => !(await targetsOf(k)).some((x) => x.type === 'page' && /\/renderer\/settings\/index\.html/.test(String(x.url))), 10_000, 200);
}
/** A native menu row, found by its label and clicked in main. */
async function clickMenu(k, label) {
  return mev(k, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith(${J(label)})) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = top ? find(top.items) : null; if (!item) return 'no-item'; if (item.enabled === false) return 'disabled'; item.click(); return 'clicked'; })()`);
}

// ---------------------------------------------------------------------------
// Main's recorders, installed through its inspector once a launch is up
// ---------------------------------------------------------------------------

function hooksSource() {
  return `(() => {
  const r = ${LOAD};
  const electron = r('electron');
  const { ipcMain, clipboard, shell, utilityProcess, nativeImage } = electron;
  if (globalThis.__p3782) { const g = globalThis.__p3782; return JSON.stringify({ ok: true, again: true, watched: g.watched, forkHooked: g.forkHooked, openHooked: g.openHooked, menuReplaced: g.menuIsOurs(), popupHooked: g.popupHooked }); }
  const rec = (globalThis.__p3782 = { calls: [], counts: {}, byFrom: {}, forks: [], open: [], clip: [], errors: [], watched: [], forkHooked: false, openHooked: false, menus: [], menuAnswer: null, menuIsOurs: () => false, popups: [], popupHooked: false });
  const WATCH = ${J(WATCHED)};
  const ANSWER = ${J(ANSWERED)};
  const UNDEF = { '<undefined>': true };
  const kindOf = (e) => { try { const u = String(e && e.sender && e.sender.getURL ? e.sender.getURL() : ''); return u.includes('/renderer/settings/') ? 'settings' : u.includes('/renderer/index.html') ? 'main' : 'other'; } catch (x) { return 'unknown'; } };
  const argsOf = (a) => { try { return JSON.parse(JSON.stringify(a.map((x) => (x === undefined ? UNDEF : x)))); } catch (x) { return [{ '<unserialisable>': true }]; } };
  // An answer kept beside its call: a project list by its four fields, a draft by the six the arms read
  // (never its draft token), a menu's pick as it came. sharing:confirmShare is never in ANSWER: its answer
  // carries the link.
  const summaryOf = (ch, v) => {
    if (ch === 'projects:list') return Array.isArray(v) ? v.map((p) => ({ id: p && p.id, name: p && p.name, path: p && p.path, machineId: p && p.machineId !== undefined ? p.machineId : null })) : null;
    if (ch === 'sharing:proposeShare') return v && typeof v === 'object' ? { line: v.line, details: v.details, hash: v.hash, name: v.name, folder: v.folder, refusal: v.refusal === undefined ? null : v.refusal } : null;
    return v === undefined ? null : v;
  };
  const wrap = (ch, fn) => function (e, ...a) {
    const from = kindOf(e);
    rec.counts[ch] = (rec.counts[ch] || 0) + 1;
    rec.byFrom[from] = (rec.byFrom[from] || 0) + 1;
    const row = WATCH.includes(ch) ? { ch, from, at: Date.now(), args: argsOf(a) } : null;
    if (row !== null) rec.calls.push(row);
    const out = fn.call(this, e, ...a);
    if (row !== null && ANSWER.includes(ch)) {
      const keep = (v) => { try { row.answer = JSON.parse(JSON.stringify(summaryOf(ch, v))); } catch (x) { row.answer = { '<unserialisable>': true }; } };
      if (out !== null && out !== undefined && typeof out.then === 'function') out.then(keep, () => { row.answer = { '<rejected>': true }; });
      else keep(out);
    }
    return out;
  };
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map)) return JSON.stringify({ ok: false, why: 'ipcMain holds no invoke map' });
  for (const [ch, fn] of [...map.entries()]) map.set(ch, wrap(ch, fn));
  const handle0 = ipcMain.handle;
  ipcMain.handle = function (ch, fn) { return handle0.call(this, ch, wrap(ch, fn)); };
  rec.watched = WATCH.filter((c) => map.has(c));
  // ui:popupMenu REPLACED (build/p3793/SPEC.md §8): the run's scripted pick, by a row's label, or
  // dismissed; no Menu is built and the app's own handler never runs, so nothing opens on his screen.
  if (map.has('ui:popupMenu')) {
    const menuW = wrap('ui:popupMenu', (e, input) => {
      const want = rec.menuAnswer;
      const items = input && Array.isArray(input.items) ? input.items : [];
      const hit = want && typeof want.label === 'string' ? items.find((i) => i && i.type !== 'separator' && i.label === want.label) : undefined;
      const id = hit === undefined ? null : hit.id;
      rec.menus.push({ at: Date.now(), answered: id });
      return Promise.resolve(id);
    });
    map.set('ui:popupMenu', menuW);
    rec.menuIsOurs = () => map.get('ui:popupMenu') === menuW;
  }
  // Menu.prototype.popup REPLACED by a counter that opens nothing and closes at once: RUN reads it 0.
  try {
    const M = electron.Menu;
    if (M && M.prototype && typeof M.prototype.popup === 'function') {
      const popW = function (opts) { rec.popups.push({ at: Date.now() }); try { if (opts && typeof opts.callback === 'function') setImmediate(opts.callback); } catch (x) { /* nothing to close */ } };
      M.prototype.popup = popW;
      rec.popupHooked = M.prototype.popup === popW;
    }
  } catch (x) { rec.errors.push('menu: ' + String(x && x.message)); }
  try {
    const fork0 = utilityProcess.fork;
    const forkW = function (modulePath, ...rest) { rec.forks.push({ at: Date.now(), path: String(modulePath) }); return fork0.call(this, modulePath, ...rest); };
    utilityProcess.fork = forkW;
    rec.forkHooked = utilityProcess.fork === forkW;
  } catch (x) { rec.errors.push('fork: ' + String(x && x.message)); }
  try {
    for (const m of ['openExternal', 'openPath', 'showItemInFolder']) {
      if (typeof shell[m] !== 'function') continue;
      const w = (...a) => { rec.open.push({ at: Date.now(), m, arg: String(a[0]).slice(0, 200) }); return m === 'showItemInFolder' ? undefined : m === 'openPath' ? Promise.resolve('') : Promise.resolve(); };
      shell[m] = w;
      if (m === 'openExternal') rec.openHooked = shell[m] === w;
    }
  } catch (x) { rec.errors.push('shell: ' + String(x && x.message)); }
  for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); return m === 'availableFormats' ? [] : m === 'has' ? false : m === 'readImage' ? nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
  for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); };
  return JSON.stringify({ ok: true, handlers: map.size, watched: rec.watched, forkHooked: rec.forkHooked, openHooked: rec.openHooked, menuReplaced: rec.menuIsOurs(), popupHooked: rec.popupHooked, errors: rec.errors });
})()`;
}
/** What main recorded: the watched calls (with the answers kept), the forks, and the recorders' counts. */
async function recorded(k) {
  return JSON.parse(
    await mev(
      k,
      'JSON.stringify(globalThis.__p3782 ? { calls: globalThis.__p3782.calls, forks: globalThis.__p3782.forks, byFrom: globalThis.__p3782.byFrom, open: globalThis.__p3782.open.length, clip: globalThis.__p3782.clip.length, popups: globalThis.__p3782.popups.length, popupHooked: globalThis.__p3782.popupHooked, menuReplaced: globalThis.__p3782.menuIsOurs(), menus: globalThis.__p3782.menus, errors: globalThis.__p3782.errors } : null)'
    )
  );
}
/** The scripted answer the replaced ui:popupMenu gives next: null (dismissed) or `{ label }` (that row's id). */
async function setMenuAnswer(k, answer) {
  return mev(k, `(() => { globalThis.__p3782.menuAnswer = ${J(answer)}; return true; })()`);
}const logMark = () => (TS === null ? 0 : TS.readLog().length);
const funnelStartsSince = (mark) => (TS === null ? 0 : TS.readLog().slice(mark).filter((e) => e.kind === 'funnel' && e.role !== 'decoy').length);

// ---------------------------------------------------------------------------
// Launches
// ---------------------------------------------------------------------------

/** THE WORLD: the folder p1 and one shell in it, which puts p1 in front. Its id is kept for a tab click. */
async function addWorld(k) {
  const added = await rev(k.cdp, `window.__p293.addProject(${J(P1)})`);
  if (!added.ok || typeof added.value !== 'string') throw new Error(`p1 was not added: ${J(added)}`);
  k.ids.p1 = added.value;
  const shell = await rev(k.cdp, `window.__p293.createSession(${J({ path: P1, name: SHELL_NAME })})`);
  if (!shell.ok || typeof shell.value !== 'string') throw new Error(`the shell was not created: ${J(shell)}`);
  await sleep(1_500);
}
/**
 * One launch through the helper, after the preflights and the hidden agents. With `world: false` the
 * body starts with no project open (EM's none) and adds the world itself with `addWorld`.
 */
async function launch(name, body, { world = true } = {}) {
  const L = LAUNCH[name];
  const pre = preflightStandin(TS, TS.binPath);
  tailscalePreflights.push(pre.ok);
  if (!pre.ok) throw new Error(`the Tailscale preflight refused ${name}: ${pre.problems.join('; ')}`);
  const dnsPre = await DNS.preflight(DNS.servers);
  dnsPreflights.push(dnsPre.ok && loopbackOnlyServers(DNS.servers));
  if (!dnsPre.ok) throw new Error(`the DNS preflight refused ${name}: ${dnsPre.problems.join('; ')}`);
  const hp = hiddenAgentsPrecheck({ checkout: L.checkout, prefix: HIDDEN_PREFIX, home: HOME, userPath: APP_PATH, standIns: [] });
  precheck.push(hp.ok);
  if (!hp.ok) {
    agentsRefused = true;
    throw new Error(`the hidden agents' precheck refused ${name}: ${hp.said}`);
  }
  writeHiddenAgents(L.profile, HIDDEN_PREFIX, HIDDEN_IDS);
  const env = withoutDevRenderer({
    ...INHERITED,
    HOME,
    ZDOTDIR: HOME,
    HISTFILE: '/dev/null',
    SHELL: '/bin/sh',
    PATH: APP_PATH,
    TMPDIR: `${SHORT}/`,
    GMUX_TMUX_SOCKET: SOCKET,
    GMUX_PROBES: '1',
    GMUX_LOG_FILE: '1',
    GMUX_SPECSTORY_NO_CLOUD: '1',
    GMUX_SPECSTORY_HOME: HOME,
    GMUX_CONFIG_ROOT: join(L.profile, 'gmux', 'config'),
    GMUX_HARNESS_DIR: HARNESS_DIR,
    GMUX_TAILSCALE_BIN: TS.binPath,
    [NAME_SERVERS_VAR]: DNS.servers
  });
  launched.push(name);
  const started = Date.now();
  const rec = { label: L.label, read: false, open: null, clip: null, popups: null, popupHooked: null };
  recorders.push(rec);
  try {
    const answer = await withElectron(
      {
        label: L.label,
        userDataDir: L.profile,
        cwd: L.checkout,
        program: 'app',
        tmuxSocket: SOCKET,
        args: ['--remote-debugging-port=0', '--inspect=0', '--use-mock-keychain', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
        env,
        graceMs: 8_000,
        ceilingMs: 1_800_000
      },
      async (handle) => {
        shims.add(handle.pid);
        const k = { name, L, handle, cdp: null, main: null, settings: null, settingsId: null, hooks: null, ids: {}, startedAt: Date.now(), logAt: logMark() };
        try {
          k.cdp = await attachMainWindow(k);
          currentApp = handle.appPid();
          if (currentApp > 0) apps.add(currentApp);
          k.main = await attachInspector(handle);
          await k.cdp.call('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => null);
          k.hooks = JSON.parse(await mev(k, hooksSource()));
          (report.printed.hooks ??= {})[name] = k.hooks;
          const list = JSON.parse(await cdpEval(k.cdp, AGENTS_LIST_EXPR, 120_000));
          const held = hiddenAgentsScanVerdict(list, HIDDEN_IDS);
          const only = standInsOnlyVerdict(list, { standIns: [] });
          (report.printed.agentScans ??= []).push({ name, held: held.said, only: only.said });
          agentsHeld.push(held.ok && only.ok);
          if (!held.ok || !only.ok) {
            agentsRefused = true;
            throw new Error(`agents:list says an agent resolved: ${held.said}; ${only.said}`);
          }
          if (world) await addWorld(k);
          return await body(k);
        } finally {
          try {
            const got = await recorded(k);
            if (got !== null) {
              rec.read = true;
              rec.open = got.open;
              rec.clip = got.clip;
              rec.popups = got.popups;
              rec.popupHooked = got.popupHooked;
            }
          } catch {
            /* a main that would not answer: RUN reads UNREADABLE */
          }
          k.settings?.close();
          k.main?.close();
          k.cdp?.close();
          currentApp = 0;
        }
      }
    );
    census.push('no change');
    say(`${L.label}: the helper read his session names before and after this launch, read only, and saw no change`);
    return answer;
  } catch (err) {
    const m = String(err?.message ?? err);
    // A census that saw a change throws its own sentence; any other throw ended the launch before the
    // census could speak for it, which RUN reads as UNREADABLE rather than as no change.
    census.push(/ APPEARED on | WENT from /.test(m) ? m : `not read: ${m.slice(0, 200)}`);
    throw err;
  } finally {
    report.timings[`launch ${name}`] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// The steps each launch takes
// ---------------------------------------------------------------------------

/** RAIL's reading at one build: the rail at the window's own size and at its minimum, set in main. */
async function readRails(k) {
  await settingsWindow(k);
  if (!(await settingsSize(k, SIZES.own.window, SIZES.own.inner))) throw new Error('the Settings window would not take 760 × 560');
  const s = await settingsWindow(k, { open: false });
  const at760 = await kit(s, 'rail()');
  if (!(await settingsSize(k, SIZES.min.window, SIZES.min.inner))) throw new Error('the Settings window would not take 640 × 480');
  const at640 = await kit(s, 'rail()');
  if (!(await settingsSize(k, SIZES.own.window, SIZES.own.inner))) throw new Error('the Settings window would not take 760 × 560 again');
  return { at760, at640 };
}
/** ↑ from one row and ↓ from another, by real key events on the focused row. */
async function railKey(k, from, key) {
  const s = await settingsWindow(k, { open: false });
  const focused = (await kit(s, `railRow(${J(from)})`)) === true;
  await sleep(300);
  const before = await kit(s, 'activeRow()');
  if (focused) await press(s, key);
  await sleep(500);
  return { from, focused, before, after: await kit(s, 'activeRow()') };
}
/** A page read once it stopped changing shape: its keys the same over two reads 400 ms apart. */
async function settledPage(s) {
  let last = await kit(s, 'page()');
  for (let i = 0; i < 12; i += 1) {
    await sleep(400);
    const next = await kit(s, 'page()');
    if (next !== null && last !== null && J(Object.keys(next.els)) === J(Object.keys(last.els))) return next;
    last = next;
  }
  return last;
}
/** PAGES' reading at one build: every page, the parent's twice a second apart, then Shared Projects' top. */
async function readPages(k, { twice }) {
  const tokens = tokensFor(k.L);
  const out = {};
  for (const id of PAGE_IDS) {
    const s = await toSection(k, id);
    const tok = (p) => (p === null ? null : { ...p, words: p.words.map((w) => tokenized(w, tokens)), els: tokenizedMap(p.els, tokens) });
    const a = tok(await settledPage(s));
    if (twice) {
      await sleep(1_000);
      out[id] = { a, b: tok(await kit(s, 'page()')) };
    } else out[id] = a;
  }
  const s = await toSection(k, SHARED_SECTION);
  const top = await kit(s, 'sharedPage()');
  return { pages: out, shared: top === null ? null : { title: top.title, glyph: top.glyph } };
}
/**
 * The Phone section once it holds `test` and then stopped changing shape (its
 * keys and stage the same over two reads 500 ms apart), or whatever it showed
 * when `ms` ran out: `{ ok, value }`, `ok` false when `test` never held.
 */
async function phoneSection(k, test, ms) {
  const s = await settingsWindow(k, { open: false });
  const first = await waitKit(s, 'section()', test, ms, 300);
  if (!first.ok) return first;
  let last = first.value;
  for (let i = 0; i < 20; i += 1) {
    await sleep(500);
    const next = await kit(s, 'section()').catch(() => null);
    if (next !== null && J(Object.keys(next.els)) === J(Object.keys(last.els)) && next.stage === last.stage) return { ok: test(next), value: next };
    if (next !== null) last = next;
  }
  return { ok: test(last), value: last };
}
const PHONE = 'section[aria-label="Phone"]';
/**
 * THE PHONE PATH, at either build: the section at rest, its own switch, its
 * lines, its own Allow and the record, published, the code a first setup shows
 * by itself, the section's own Cancel, and the face after it.
 */
async function phonePath(k) {
  const out = { rest: null, lines: null, published: null, codeShown: false, rec: null };
  await settingsWindow(k);
  await toSection(k, 'phone');
  out.rest = (await phoneSection(k, (v) => v.doorSwitch !== null && v.doorSwitch.disabled === false, 20_000)).value;
  const s = await settingsWindow(k, { open: false });
  const switched = await kit(s, `click(${J(`${PHONE} button[role="switch"][aria-label="${WORDS.phoneSwitch}"]`)})`);
  if (switched !== true) throw new Error("the Phone page's own switch could not be pressed");
  const lines = await phoneSection(k, (v) => v.confirm === true && v.allowReady === true && v.steps.some((x) => x.id === 'publish' && x.state === 'confirm'), 60_000);
  out.lines = lines.value;
  if (!lines.ok) return out;
  const allowed = await kit(s, `click(${J(`${PHONE} [data-phone-action="confirm-door"]`)})`);
  if (allowed !== true) throw new Error("the Phone page's own Allow could not be pressed");
  out.rec = await recordAfterAllow(k);
  const listening = await waitStatus(k, (st) => st.state === 'listening', 90_000);
  if (!listening.ok) return out;
  // The code a first setup asks for shows by itself once the name answers; never read, cancelled at once.
  const showing = await waitKit(s, 'section()', (v) => v.stage === 'showing', 120_000, 300);
  out.codeShown = showing.ok;
  if (showing.ok) {
    await kit(s, `click(${J(`${PHONE} [data-phone-action="cancel-pairing"]`)})`);
    await waitKit(s, 'section()', (v) => v.stage !== 'showing', 20_000, 250);
  }
  out.published = (await phoneSection(k, (v) => v.stage !== 'showing' && v.steps.some((x) => x.id === 'publish' && x.state === 'published'), 30_000)).value;
  return out;
}
/** After an Allow: main's status once it says confirmed, and the profile's own record file. */
async function recordAfterAllow(k) {
  const st = await waitStatus(k, (x) => x.confirmState === 'confirmed', 30_000);
  const status = st.status === null ? null : { confirmState: st.status.confirmState, confirmHash: st.status.confirmHash, confirmLines: [...(st.status.confirmLines ?? [])] };
  let record = recordOf(k.L.profile);
  for (let i = 0; i < 10 && record.read !== true; i += 1) {
    await sleep(300);
    record = recordOf(k.L.profile);
  }
  return { status, record };
}
/** The door's record, read from the profile's own file: `confirmations["pocket:door"]`. */
function recordOf(profile) {
  try {
    const o = JSON.parse(readFileSync(join(profile, 'gmux', 'config-confirmations.json'), 'utf8'));
    const row = o?.confirmations?.['pocket:door'];
    if (row === undefined || row === null) return { read: true, row: false };
    return { read: true, row: true, hash: row.hash, algorithm: row.algorithm, lines: row.lines, at: row.at, sealed: typeof o.seal === 'string' };
  } catch (err) {
    return { read: false, why: String(err?.message ?? err) };
  }
}
/** File → Share Project… clicked in main, and the sheet as drawn once it opened. */
async function openShareSheet(k) {
  const clicked = await clickMenu(k, 'Share Project');
  if (clicked !== 'clicked') throw new Error(`File → Share Project… answered ${J(clicked)}`);
  const sheet = await waitKit(k.cdp, 'sheet()', (v) => v.open === true, 15_000, 300);
  return sheet.value;
}
async function cancelSheet(k) {
  await kit(k.cdp, `clickSheetButton(${J(WORDS.cancel)})`);
  return (await waitKit(k.cdp, 'sheet()', (v) => v.open === false, 10_000, 250)).ok;
}
/**
 * The door-off sheet once its face settled: the sheet draws its status's face
 * only once main's first answer arrives, and HEAD's connection is a lazy chunk,
 * so a read at the sheet's first frame can catch neither. `settledOn` is the
 * build's own door-off face; a face that never settles is read as it is, and
 * the grader answers it.
 */
async function settledSheet(k, opened, settledOn, ms = 15_000) {
  if (opened === null || opened.open !== true) return opened;
  return (await waitKit(k.cdp, 'sheet()', (v) => v.open === true && settledOn(v), ms, 300)).value;
}
/** HEAD's door-off face, settled: the connection drawn with its two steps and Turn on to press. */
const headDoorOffDrawn = (v) => v.connection === 'sheet' && v.door.steps.length >= 2 && v.buttons.some((b) => b.press === 'turn-on' && b.disabled === false);
/**
 * The parent's door-off sheet, read whole once it settled, as HEAD's is read: 0.120.0 already draws the
 * connection there (Phase 378.2), so SH holds HEAD's to it element by element.
 */
async function parentDoorOff(k) {
  const sheet = await settledSheet(k, await openShareSheet(k), headDoorOffDrawn);
  const out = sheet === null || sheet.open !== true ? sheet : tokenizedSheet(sheet, k);
  await cancelSheet(k);
  return out;
}
/** A door-on sheet: opened, read once Make link may be pressed, cancelled. */
async function doorOnSheet(k) {
  await openShareSheet(k);
  const on = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.makeLink?.drawn === true && v.makeLink.disabled === false, 30_000, 300);
  await cancelSheet(k);
  return on.ok ? tokenizedSheet(on.value, k) : null;
}
const tokenizedSheet = (v, k) => (v === null ? null : { ...v, line: tokenized(v.line, tokensFor(k.L)), els: tokenizedMap(v.els, tokensFor(k.L)) });
/** The Shared Projects page with the door on, as drawn, the empty face left out (SP compares the rest). */
async function sharedDoorOn(k) {
  await settingsWindow(k);
  const s = await toSection(k, SHARED_SECTION);
  const page = (await waitKit(s, 'sharedPage(true)', (v) => v.connection === false, 20_000, 300)).value;
  return page === null ? null : { ...page, els: tokenizedMap(page.els, tokensFor(k.L)) };
}
/** One Settings state, after a link moved it. */
async function settingsState(k, want) {
  const s = await settingsWindow(k, { open: false, timeoutMs: 20_000 });
  return (await waitKit(s, 'settings()', (v) => (want === null ? true : v.section === want), 10_000, 200)).value;
}
/** DL at one build: each link, and where Settings landed. */
async function readLinks(k) {
  const out = {};
  await closeSettings(k);
  if ((await clickMenu(k, 'Pair a Phone')) !== 'clicked') throw new Error('Tortie → Pair a Phone… was not clicked');
  out.pair1 = await settingsState(k, 'Phone');
  await toSection(k, SHARED_SECTION);
  out.sharedBefore = await settingsState(k, SHARED_SECTION);
  if ((await clickMenu(k, 'Pair a Phone')) !== 'clicked') throw new Error('Tortie → Pair a Phone… was not clicked again');
  out.pair2 = await settingsState(k, 'Phone');
  await rev(k.cdp, "window.gmux.openSettings('launch-defaults')");
  out.launch = await settingsState(k, 'Launch defaults');
  await toSection(k, 'machines');
  out.machines = await settingsState(k, 'Machines');
  await toSection(k, SHARED_SECTION);
  out.shared = await settingsState(k, SHARED_SECTION);
  const s = await settingsWindow(k, { open: false });
  await cdpEval(s, "(() => { location.hash = 'remote-access'; return true; })()");
  await sleep(800);
  out.remote = await settingsState(k, null);
  return out;
}

// ---------------------------------------------------------------------------
// PHASE 379.3's steps (build/p3793/SPEC.md §8): EF, EM, ES and EP
// ---------------------------------------------------------------------------

/** A reading with every string in it tokenized, however deep. Pure. */
export function tokenizedDeep(value, tokens) {
  if (typeof value === 'string') return tokenized(value, tokens);
  if (Array.isArray(value)) return value.map((x) => tokenizedDeep(x, tokens));
  if (value !== null && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tokenizedDeep(v, tokens)]));
  return value;
}
const buttonFacts = (v) => (v === null || v === undefined || v.found !== true ? null : { disabled: v.disabled, title: v.title, wrapTitle: v.wrapTitle });
const sheetFacts = (v) => (v === null || v === undefined || v.open !== true ? { open: false } : { open: true, title: v.title, mode: v.mode, segments: v.segments });
/**
 * EF at one build with the door as it stands: Settings, Shared Projects at 760 × 560 and at 1200 × 560
 * (set in main), each read once it stopped changing (two reads 400 ms apart alike), then 760 again. At
 * HEAD the face is waited for first, since it draws only once main's status and this Mac's joins are read.
 */
async function readEmptyPage(k, { head }) {
  await settingsWindow(k);
  // Mounted fresh at both builds alike: by way of General, whatever page Settings was showing.
  await toSection(k, 'general');
  const s = await toSection(k, SHARED_SECTION);
  const out = {};
  for (const [w, size] of [['at760', SIZES.own], ['at1200', SIZES.wide]]) {
    if (!(await settingsSize(k, size.window, size.inner))) throw new Error(`the Settings window would not take ${size.window.join(' × ')}`);
    if (head) await waitKit(s, 'emptyFace()', (v) => v.faces >= 1, 15_000, 300);
    else await sleep(1_500);
    let last = await kit(s, 'emptyFace()');
    for (let i = 0; i < 12; i += 1) {
      await sleep(400);
      const next = await kit(s, 'emptyFace()');
      const same = J(next) === J(last);
      last = next;
      if (same) break;
    }
    out[w] = last === null ? null : { ...last, after: last.after.map((x) => tokenized(x, tokensFor(k.L))) };
  }
  if (!(await settingsSize(k, SIZES.own.window, SIZES.own.inner))) throw new Error('the Settings window would not take 760 × 560 again');
  return out;
}
/**
 * EM's none, at hd before any project is added: one press reads the list and finds nothing to offer, the
 * button turns off with its hover, and a look at the Settings window turns it on reading nothing.
 */
async function shareNone(k) {
  await settingsWindow(k);
  const s = await toSection(k, SHARED_SECTION);
  const ready = await waitKit(s, 'shareButton()', (v) => v.found === true && v.disabled === false, 20_000, 300);
  await setMenuAnswer(k, null);
  const before = await recorded(k);
  const pressAt = Date.now();
  const clicked = ready.ok && (await kit(s, 'pressShare()')) === true;
  const off = await waitKit(s, 'shareButton()', (v) => v.found === true && v.disabled === true, 10_000, 200);
  await sleep(800);
  let rec = await recorded(k);
  const tokens = tokensFor(k.L);
  const none = {
    clicked,
    replaced: rec.menuReplaced === true,
    popupHooked: rec.popupHooked === true,
    lists: answeredFrom(rec, 'projects:list', pressAt, 'settings').map((c) => ({ args: c.args, answer: tokenizedDeep(c.answer ?? null, tokens) })),
    menus: answeredFrom(rec, 'ui:popupMenu', pressAt, 'settings').length,
    native: rec.popups - before.popups,
    after: buttonFacts(off.value)
  };
  const lookAt = Date.now();
  none.looked = (await kit(s, 'look()')) === true;
  const back = await waitKit(s, 'shareButton()', (v) => v.found === true && v.disabled === false, 5_000, 200);
  await sleep(600);
  rec = await recorded(k);
  none.afterLook = buttonFacts(back.value);
  none.listsAfterLook = callsFrom(rec, 'projects:list', lookAt, 'settings').length;
  // FA's return is counted from every window: the Settings window is closed before FA opens its sheet.
  await closeSettings(k);
  return none;
}
/** EM and ES's world at ha: p2 and dup/p1 added beside p1 (whose shell put it in front), each id kept. */
async function moreProjects(k) {
  for (const x of EXTRA_PROJECTS) {
    const added = await rev(k.cdp, `window.__p293.addProject(${J(join(HOME, x.rel))})`);
    if (!added.ok || typeof added.value !== 'string') throw new Error(`${x.rel} was not added: ${J(added)}`);
    k.ids[x.key] = added.value;
  }
  return { ...k.ids };
}
/**
 * EM's projects, at ha: Settings opened fresh, nothing read until the press, then one read and one menu
 * from the Settings window, answered dismissed by the run's recorder (no native menu is built).
 */
async function shareMenu(k) {
  const live = { hooks: k.hooks, menuReplaced: false, popupHooked: false };
  await closeSettings(k);
  const openedAt = Date.now();
  await settingsWindow(k);
  const s = await toSection(k, SHARED_SECTION);
  const ready = await waitKit(s, 'shareButton()', (v) => v.found === true && v.disabled === false, 20_000, 300);
  await sleep(1_500);
  let rec = await recorded(k);
  const listsBefore = callsFrom(rec, 'projects:list', openedAt, 'settings').length;
  await setMenuAnswer(k, null);
  const btn = await kit(s, 'shareButton()');
  const nativeBefore = rec.popups;
  const pressAt = Date.now();
  const clicked = ready.ok && (await kit(s, 'pressShare()')) === true;
  await waitFor(async () => answeredFrom(await recorded(k), 'ui:popupMenu', pressAt, 'settings').some((c) => c.answer !== undefined), 10_000, 250);
  await sleep(800);
  rec = await recorded(k);
  live.menuReplaced = rec.menuReplaced === true;
  live.popupHooked = rec.popupHooked === true;
  const tokens = tokensFor(k.L);
  return {
    live,
    projects: {
      clicked,
      listsBefore,
      lists: answeredFrom(rec, 'projects:list', pressAt, 'settings').map((c) => ({ args: c.args, answer: tokenizedDeep(c.answer ?? null, tokens) })),
      menus: answeredFrom(rec, 'ui:popupMenu', pressAt, 'settings').map((c) => ({ from: c.from, input: tokenizedDeep(c.args?.[0] ?? null, tokens), answer: c.answer === undefined ? 'unanswered' : c.answer })),
      corner: btn?.found === true ? btn.corner : null,
      proposeShare: callsFrom(rec, 'sharing:proposeShare', pressAt, 'settings').length,
      native: rec.popups - nativeBefore,
      sheetOpen: (await kit(s, 'sheetOpen()')) === true
    }
  };
}
/** Until every proposeShare a window asked since a moment has its answer kept. */
async function draftsAnswered(k, since, from) {
  await waitFor(async () => {
    const calls = answeredFrom(await recorded(k), 'sharing:proposeShare', since, from);
    return calls.length > 0 && calls.every((c) => c.answer !== undefined);
  }, 15_000, 250);
}
/**
 * ES, at ha with the door on: the menu answers the row labelled p2, the share sheet opens over the
 * Settings page and is cancelled; then p2's tab is clicked in the main window and File → Share Project…
 * asks for its draft, cancelled too. A pair whose two lines straddle a minute is asked once more.
 */
async function sharePick(k) {
  const tokens = tokensFor(k.L);
  const st = await pocketStatus(k);
  const es = { live: { hooks: k.hooks, menuReplaced: false }, folder: tokenized(join(HOME, 'p2'), tokens), doorOn: st?.state === 'listening', attempts: 0, settings: null, main: null, tab: null, cancel: { settings: false, main: false } };
  const since = Date.now();
  const tok = (c) => ({ from: c.from, args: tokenizedDeep(c.args, tokens), answer: tokenizedDeep(c.answer ?? null, tokens) });
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    es.attempts = attempt;
    await settingsWindow(k);
    const s = await toSection(k, SHARED_SECTION);
    await waitKit(s, 'shareButton()', (v) => v.found === true && v.disabled === false, 20_000, 300);
    await setMenuAnswer(k, { label: 'p2' });
    const pressAt = Date.now();
    await kit(s, 'pressShare()');
    const sheet = await waitKit(s, 'sheet()', (v) => v.open === true && v.mode === true, 30_000, 300);
    await draftsAnswered(k, pressAt, 'settings');
    let rec = await recorded(k);
    es.settings = { sheet: sheetFacts(sheet.value), calls: answeredFrom(rec, 'sharing:proposeShare', pressAt, 'settings').map(tok), picked: answeredFrom(rec, 'ui:popupMenu', pressAt, 'settings').map((c) => c.answer ?? null) };
    if (es.settings.sheet.open) await kit(s, `clickSheetButton(${J(WORDS.cancel)})`);
    es.cancel.settings = (await waitKit(s, 'sheetOpen()', (v) => v === false, 10_000, 250)).ok;
    await setMenuAnswer(k, null);
    await kit(k.cdp, `tabTo(${J(k.ids.p2 ?? '')})`);
    es.tab = { selected: (await waitKit(k.cdp, `tabSelected(${J(k.ids.p2 ?? '')})`, (v) => v === true, 10_000, 200)).ok };
    const mainAt = Date.now();
    await openShareSheet(k);
    const mainSheet = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.mode === true, 30_000, 300);
    await draftsAnswered(k, mainAt, 'main');
    rec = await recorded(k);
    es.main = { sheet: sheetFacts(mainSheet.value), calls: answeredFrom(rec, 'sharing:proposeShare', mainAt, 'main').map(tok) };
    es.cancel.main = await cancelSheet(k);
    es.live.menuReplaced = rec.menuReplaced === true;
    if (!straddled(es.settings.calls[0]?.answer, es.main.calls[0]?.answer)) break;
    say(`ES: the two drafts straddled a minute on attempt ${String(attempt)}${attempt === 1 ? '; asking both once more' : ''}`);
  }
  es.confirmShare = callsFrom(await recorded(k), 'sharing:confirmShare', since).length;
  return es;
}
/**
 * EP at one build with the door on: p1 brought to the front, File → Share Project…, Make link pressed ONCE
 * and Done; the link is never read (only whether the sheet is open and its buttons' words). Then Settings,
 * Shared Projects read at 760 × 560, each open invite's id taken out as a token.
 */
async function sharePresent(k) {
  if (typeof k.ids.p1 === 'string') {
    await kit(k.cdp, `tabTo(${J(k.ids.p1)})`);
    await waitKit(k.cdp, `tabSelected(${J(k.ids.p1)})`, (v) => v === true, 10_000, 200);
  }
  const before = await recorded(k);
  const since = Date.now();
  await openShareSheet(k);
  const ready = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.makeLink?.drawn === true && v.makeLink.disabled === false, 30_000, 300);
  if (!ready.ok) throw new Error('the door-on share sheet never offered Make link to press');
  const pressed = (await kit(k.cdp, `click(${J('[data-sharing-sheet="share"] [data-sharing-press="make-link"]')})`)) === true;
  const done = await waitKit(k.cdp, 'sheetButtons()', (v) => Array.isArray(v) && v.includes(WORDS.done), 30_000, 300);
  if (done.ok) await kit(k.cdp, `clickSheetButton(${J(WORDS.done)})`);
  const closed = await waitKit(k.cdp, 'sheetOpen()', (v) => v === false, 10_000, 250);
  const rec = await recorded(k);
  const confirms = callsFrom(rec, 'sharing:confirmShare', since);
  const made = { pressed, confirmShare: confirms.length, from: confirms[0]?.from ?? null, closed: closed.ok, clip: rec.clip - before.clip };
  await settingsWindow(k);
  await toSection(k, 'general');
  const s = await toSection(k, SHARED_SECTION);
  if (!(await settingsSize(k, SIZES.own.window, SIZES.own.inner))) throw new Error('the Settings window would not take 760 × 560');
  const got = await waitKit(s, 'sharedPage(false)', (v) => v.groups === 1 && v.inviteIds.length === 1, 20_000, 300);
  await sleep(600);
  const page = (await kit(s, 'sharedPage(false)')) ?? got.value;
  if (page === null) return { made, page: null };
  const tokens = [...tokensFor(k.L), ...page.inviteIds.filter((id) => typeof id === 'string' && id.length >= 2).map((id) => [id, '<INVITE>'])];
  return { made, page: { inner: page.inner, section: page.section, face: page.face, groups: page.groups, invites: page.inviteIds.length, wordList: page.wordList.map((w) => tokenized(w, tokens)), els: tokenizedMap(page.els, tokens) } };
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

const R = { RAIL: { parent: {}, head: {} }, PAGES: { parent: null, head: null, shared: { parent: null, head: null } }, PH: { parent: {}, head: {} }, SH: {}, REC: {}, SP: {}, FA: {}, DL: { parent: null, head: null }, EF: { parent: {}, head: {} }, EM: { live: null, none: null, projects: null }, ES: {}, EP: { parent: null, head: null } };

try {
  rmSync(RUN, { recursive: true, force: true });
  mkdirSync(RUN, { recursive: true });
  for (const dir of [HOME, P1, NODE_BIN, ...EXTRA_PROJECTS.map((x) => join(HOME, x.rel))]) mkdirSync(dir, { recursive: true });
  symlinkSync(process.execPath, join(NODE_BIN, 'node'));
  writeFileSync(join(P1, 'README.md'), '# Phase 378.2, the folder shared\n');
  for (const x of EXTRA_PROJECTS) writeFileSync(join(HOME, x.rel, 'README.md'), `# Phase 379.3, ${x.rel}\n`);
  for (const f of ['.profile', '.zprofile', '.zshrc', '.bashrc']) writeFileSync(join(HOME, f), `export PATH="${APP_PATH}"\nexport HISTFILE=/dev/null\nPS1='p3782 $ '\n`, 'utf8');
  writeFileSync(join(HOME, '.hushlogin'), '');
  TS = makeStandin({ dir: STANDIN_DIR, scenario: { ...DEFAULT_SCENARIO } });
  DNS = await makeDnsStandin({ name: NAME, mode: 'record' });
  watch = watchForRealTailscale({ roots: () => [...shims, ...apps].filter((p) => p > 0), everyMs: 1_000 });
  say(`measuring ${ROOT} beside the parent ${PARENT_ROOT}; socket ${SOCKET}; arms ${[...ARMS].join(',')}; load ${load()}`);

  // ======================================================================
  // pa: THE PARENT
  // ======================================================================
  if (NEEDS.pa) {
    await launch('pa', async (k) => {
      if (on('RAIL')) {
        const rails = await step('pa rail', () => readRails(k));
        if (rails !== null) {
          R.RAIL.parent = rails;
          // Since the rebase every RAIL clause is graded at both builds, the arrow keys too.
          R.RAIL.parent.up = await step('pa rail up', () => railKey(k, 'Machines', KEY.up));
          R.RAIL.parent.down = await step('pa rail down', () => railKey(k, 'Shared Projects', KEY.down));
        }
      }
      if (on('PAGES')) {
        const pages = await step('pa pages', () => readPages(k, { twice: true }));
        if (pages !== null) {
          R.PAGES.parent = pages.pages;
          R.PAGES.shared.parent = pages.shared;
        }
      }
      if (on('EF')) R.EF.parent.off = await step('pa empty face off', () => readEmptyPage(k, { head: false }));
      if (on('SH')) R.SH.parentOff = await step('pa door-off sheet', () => parentDoorOff(k));
      if (PARENT_PHONE_PATH) {
        const path = await step('pa phone path', () => phonePath(k));
        if (path !== null) {
          R.PH.parent = { rest: path.rest, lines: path.lines, published: path.published, codeShown: path.codeShown };
          R.REC.parentPhone = path.rec;
        }
        if (on('SH')) R.SH.parentOn = await step('pa door-on sheet', () => doorOnSheet(k));
        if (on('SP')) R.SP.parentOn = await step('pa door-on page', () => sharedDoorOn(k));
        if (on('EF')) R.EF.parent.on = await step('pa empty face on', () => readEmptyPage(k, { head: false }));
        // EP makes a link, which ends the empty page: after every read of it.
        if (on('EP')) R.EP.parent = await step('pa share present', () => sharePresent(k));
      }
      if (on('DL')) R.DL.parent = await step('pa links', () => readLinks(k));
    });
  }

  // ======================================================================
  // ha: HEAD, THE SHARE PATH
  // ======================================================================
  if (NEEDS.ha) {
    await launch('ha', async (k) => {
      if (on('RAIL')) {
        const rails = await step('ha rail', () => readRails(k));
        if (rails !== null) {
          R.RAIL.head = rails;
          R.RAIL.head.up = await step('ha rail up', () => railKey(k, 'Machines', KEY.up));
          R.RAIL.head.down = await step('ha rail down', () => railKey(k, 'Shared Projects', KEY.down));
        }
      }
      if (on('PAGES')) {
        const pages = await step('ha pages', () => readPages(k, { twice: false }));
        if (pages !== null) {
          R.PAGES.head = pages.pages;
          R.PAGES.shared.head = pages.shared;
        }
      }
      if (on('EF')) R.EF.head.off = await step('ha empty face off', () => readEmptyPage(k, { head: true }));
      if (HEAD_SHARE_PATH) {
        await step('ha share path', async () => {
          // Settings stays open on Shared Projects, its own connection drawn, while the sheet turns the door
          // on: two surfaces over one door, and only the sheet's press may reach it.
          await settingsWindow(k);
          await toSection(k, SHARED_SECTION);
          const live = { hooks: k.hooks, proposeAtMount: 0, settingsCalls: 0 };
          const mark = logMark();
          const since = Date.now();
          const SHEET = '[data-sharing-sheet="share"]';
          const sh = { project: PROJECT, folder: tokenized(P1, tokensFor(k.L)), name: NAME, parentOff: R.SH.parentOff ?? null, parentOn: R.SH.parentOn ?? null, live };
          R.SH = sh;
          const off = await settledSheet(k, await openShareSheet(k), headDoorOffDrawn);
          // Kept whole since the rebase: SH holds it to 0.120.0's door-off sheet, element by element.
          sh.off = off === null ? { open: false } : off.open === true ? tokenizedSheet(off, k) : off;
          let rec = await recorded(k);
          live.proposeAtMount = callsFrom(rec, 'sharing:proposeShare', since, 'main').length;
          live.settingsCalls = rec?.byFrom?.settings ?? 0;
          // Return with the focus on the sheet itself, never on a button.
          const focused = sh.off.open === true && (await kit(k.cdp, `focusIn(${J(SHEET)})`)) === true;
          const beforeReturn = Date.now();
          if (focused) await press(k.cdp, KEY.enter);
          await sleep(900);
          rec = await recorded(k);
          sh.ret = { focused, open: (await kit(k.cdp, 'sheet()')).open === true, setDoor: callsFrom(rec, 'pocket:setDoor', beforeReturn).length, confirmDoor: callsFrom(rec, 'pocket:confirmDoor', beforeReturn).length };
          // Turn on.
          await waitKit(k.cdp, `enabled(${J(`${SHEET} button[data-sharing-press="turn-on"]`)})`, (v) => v === true, 15_000, 250);
          const turnAt = Date.now();
          const turned = await kit(k.cdp, `click(${J(`${SHEET} button[data-sharing-press="turn-on"]`)})`);
          // The confirm block, in the sheet: main's own face and lines beside it.
          const confirm = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.door.confirm === true && v.door.allow !== null && v.door.allow.disabled === false && v.door.steps.some((x) => x.id === 'publish' && x.state === 'confirm'), 60_000, 300);
          const st = await pocketStatus(k);
          const now = await kit(k.cdp, 'sheet()');
          const drawn = now.door ?? { steps: [], confirmCount: 0, face: null, added: null, lines: null, actionsDisplay: null };
          rec = await recorded(k);
          // Every setDoor from the press up to the block, so a second one the sheet sent by itself is counted too.
          sh.turnOn = { clicked: turned === true, calls: callsFrom(rec, 'pocket:setDoor', turnAt) };
          sh.confirm = {
            appeared: confirm.ok,
            publishState: drawn.steps.find((x) => x.id === 'publish')?.state ?? null,
            confirmCount: drawn.confirmCount,
            face: drawn.face,
            statusFace: st === null ? null : st.confirmFace.rows.map((row) => [norm(row.label), norm(row.value)]),
            added: drawn.added,
            statusAdded: st === null ? null : st.confirmFace.added.map((a) => norm(a.title)),
            lines: drawn.lines,
            statusLines: st === null ? null : st.confirmLines.map(norm),
            actionsDisplay: drawn.actionsDisplay,
            confirmBefore: callsFrom(rec, 'pocket:confirmDoor', since).length
          };
          // The one Allow, from the sheet.
          const allowAt = Date.now();
          const allowed = confirm.ok ? await kit(k.cdp, `click(${J(`${SHEET} [data-phone-action="confirm-door"]`)})`) : false;
          R.REC.headShare = allowed === true ? await recordAfterAllow(k) : null;
          rec = await recorded(k);
          sh.allow = { clicked: allowed === true, calls: callsFrom(rec, 'pocket:confirmDoor', allowAt), statusLines: st === null ? null : [...st.confirmLines], statusHash: st?.confirmHash ?? null };
          // Published, the re-ask, and the parent's door-on face.
          const listening = allowed === true ? await waitStatus(k, (x) => x.state === 'listening', 90_000) : { ok: false };
          const onFace = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.makeLink?.drawn === true && v.makeLink.disabled === false, allowed === true ? 30_000 : 1_000, 300);
          rec = await recorded(k);
          sh.published = { listening: listening.ok, funnelStarts: funnelStartsSince(mark), doorForks: doorForksSince(rec, since) };
          sh.reask = { calls: callsFrom(rec, 'sharing:proposeShare', turnAt).map((c) => ({ ...c, args: c.args.map((x) => tokenized(x, tokensFor(k.L))) })) };
          sh.on = onFace.value === null ? null : tokenizedSheet(onFace.value, k);
          // Cancel, with no link made.
          const closed = await cancelSheet(k);
          rec = await recorded(k);
          sh.cancel = { closed, confirmShare: callsFrom(rec, 'sharing:confirmShare', since).length };
          sh.settings = { setDoor: callsFrom(rec, 'pocket:setDoor', since, 'settings').length, confirmDoor: callsFrom(rec, 'pocket:confirmDoor', since, 'settings').length };
          report.printed.shLine = { parent: R.SH.parentOn?.line ?? null, head: sh.on?.line ?? null };
          return true;
        });
      }
      // PHASE 379.3, with the door on: the face, then the menu over three projects, the pick, and a link.
      if (on('EF')) R.EF.head.on = await step('ha empty face on', () => readEmptyPage(k, { head: true }));
      if (on('EM') || on('ES')) await step('ha more projects', () => moreProjects(k));
      if (on('EM')) {
        const menu = await step('ha share menu', () => shareMenu(k));
        if (menu !== null) {
          R.EM.live = menu.live;
          R.EM.projects = menu.projects;
        }
      }
      if (on('ES')) {
        const pick = await step('ha share pick', () => sharePick(k));
        if (pick !== null) R.ES = pick;
      }
      if (on('EP')) R.EP.head = await step('ha share present', () => sharePresent(k));
    });
  }

  // ======================================================================
  // hb: HEAD, THE PHONE PATH
  // ======================================================================
  if (NEEDS.hb) {
    await launch('hb', async (k) => {
      if (on('PH') || on('REC')) {
        const path = await step('hb phone path', () => phonePath(k));
        if (path !== null) {
          R.PH.head = { rest: path.rest, lines: path.lines, published: path.published, codeShown: path.codeShown };
          R.REC.headPhone = path.rec;
        }
      }
      if (on('DL')) R.DL.head = await step('hb links', () => readLinks(k));
    });
  }

  // ======================================================================
  // hc: HEAD, THE SETTINGS PATH, TAILSCALE ASKING ITS APPROVAL
  // ======================================================================
  if (NEEDS.hc) {
    TS.unapprove();
    TS.setScenario({ ...DEFAULT_SCENARIO, caps: false, approval: 'wait' }, { merge: false });
    const scenario = TS.scenario();
    await launch('hc', async (k) => {
      await step('hc settings path', async () => {
        const live = { hooks: k.hooks, scenarioTook: scenario.caps === false && scenario.approval === 'wait' };
        const sp = { parentOn: R.SP.parentOn ?? null, live };
        R.SP = sp;
        const since = Date.now();
        await settingsWindow(k);
        const s = await toSection(k, SHARED_SECTION);
        sp.off = (await waitKit(s, `connection('settings')`, (v) => v.drawn === true && v.switch !== null && v.switch.disabled === false, 20_000, 300)).value;
        const switched = await kit(s, `click(${J(`[data-connection="settings"] button[role="switch"][aria-label="${WORDS.connectionLabel}"]`)})`);
        const lines = await waitKit(s, `connection('settings')`, (v) => v.door.confirm === true && v.door.allow !== null && v.door.allow.disabled === false, 60_000, 300);
        sp.lines = { switched: switched === true, appeared: lines.ok, publishState: lines.value?.door?.steps?.find((x) => x.id === 'publish')?.state ?? null, allow: lines.value?.door?.allow?.text === WORDS.allow };
        const allowed = lines.ok ? await kit(s, `click(${J('[data-connection="settings"] [data-phone-action="confirm-door"]')})`) : false;
        const approval = await waitKit(s, `connection('settings')`, (v) => v.door.approval !== null && v.door.steps.some((x) => x.id === 'publish' && x.state === 'approval'), 60_000, 300);
        let rec = await recorded(k);
        const step2 = approval.value?.door?.steps?.find((x) => x.id === 'publish') ?? null;
        sp.approval = { allowed: allowed === true, appeared: approval.ok, publishState: step2?.state ?? null, stateText: step2?.stateText ?? null, text: approval.value?.door?.approval?.text ?? null, open: approval.value?.door?.approval?.open ?? null, opened: rec.open };
        // The stand-in approves by itself: Approve in Tailscale is never pressed.
        if (approval.ok) TS.approve();
        live.approved = approval.ok;
        const listening = await waitStatus(k, (x) => x.state === 'listening', 90_000);
        const gone = await waitKit(s, 'sharedPage(true)', (v) => v.connection === false, 30_000, 300);
        sp.published = { listening: listening.ok, connectionGone: gone.ok };
        const page = (await waitKit(s, 'sharedPage(true)', (v) => v.connection === false, 5_000, 300)).value;
        sp.on = page === null ? null : { ...page, els: tokenizedMap(page.els, tokensFor(k.L)) };
        rec = await recorded(k);
        // Approve in Tailscale is never pressed: nothing reached shell from the wait to the end of the path.
        sp.approval.opened = rec.open;
        sp.calls = {
          settings: { setDoor: callsFrom(rec, 'pocket:setDoor', since, 'settings').length, confirmDoor: callsFrom(rec, 'pocket:confirmDoor', since, 'settings').length },
          main: { setDoor: callsFrom(rec, 'pocket:setDoor', since, 'main').length, confirmDoor: callsFrom(rec, 'pocket:confirmDoor', since, 'main').length }
        };
        return true;
      });
    });
    TS.unapprove();
    TS.setScenario({ ...DEFAULT_SCENARIO }, { merge: false });
  }

  // ======================================================================
  // hd: HEAD, A FAILURE AND THE RETURN
  // ======================================================================
  if (NEEDS.hd) {
    TS.setScenario({ ...DEFAULT_SCENARIO, backendState: 'Stopped' }, { merge: false });
    const scenario = TS.scenario();
    await launch('hd', async (k) => {
      // EM's none first, with no project open: the launch adds its world only after it.
      if (on('EM')) R.EM.none = await step('hd no project', () => shareNone(k));
      const world = await step('hd world', async () => {
        await addWorld(k);
        return true;
      });
      if (world === null || !on('FA')) return;
      await step('hd failure and return', async () => {
        const live = { hooks: k.hooks, forkHooked: k.hooks?.forkHooked === true, scenarioTook: scenario.backendState === 'Stopped', rewritten: false };
        const fa = { live };
        R.FA = fa;
        const since = Date.now();
        const mark = logMark();
        const off = await settledSheet(k, await openShareSheet(k), headDoorOffDrawn);
        fa.off = off === null ? null : { open: off.open, connection: off.connection };
        await waitKit(k.cdp, `enabled(${J('[data-sharing-sheet="share"] button[data-sharing-press="turn-on"]')})`, (v) => v === true, 15_000, 250);
        await kit(k.cdp, `click(${J('[data-sharing-sheet="share"] button[data-sharing-press="turn-on"]')})`);
        const stopped = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.door.steps.some((x) => x.id === 'tailscale' && x.state === 'stopped'), 30_000, 300);
        const s1 = stopped.value?.door?.steps?.find((x) => x.id === 'tailscale') ?? null;
        fa.notRunning = {
          appeared: stopped.ok,
          state: s1?.state ?? null,
          stateText: s1?.stateText ?? null,
          lines: s1?.lines ?? [],
          quietRetry: (s1?.actions ?? []).some((a) => a.action === 'retry-door' && hasClasses(a.cls, ['set-inline-btn']) && a.text === WORDS.tryAgain),
          openTailscale: stopped.value?.door?.openTailscale === true,
          makeLink: stopped.value?.makeLink?.drawn === true
        };
        // Tailscale running again, then the window looked at once.
        TS.setScenario({ backendState: 'Running' });
        live.rewritten = TS.scenario().backendState === 'Running';
        await sleep(400);
        const lookAt = Date.now();
        const looked = (await kit(k.cdp, 'look()')) === true;
        const ready = await waitKit(k.cdp, 'sheet()', (v) => v.open === true && v.door.confirm === true && v.door.steps.some((x) => x.id === 'tailscale' && x.state === 'ready'), 30_000, 300);
        await sleep(2_000);
        let rec = await recorded(k);
        fa.ret = { dispatched: looked, rechecks: callsFrom(rec, 'pocket:recheck', lookAt) };
        fa.ready = { appeared: ready.ok, state: ready.value?.door?.steps?.find((x) => x.id === 'tailscale')?.state ?? null, confirm: ready.value?.door?.confirm === true };
        const closed = await cancelSheet(k);
        await sleep(800);
        rec = await recorded(k);
        const st = await pocketStatus(k);
        fa.cancel = { closed };
        fa.confirmDoor = callsFrom(rec, 'pocket:confirmDoor', since).length;
        fa.confirmState = st?.confirmState ?? null;
        fa.funnelStarts = funnelStartsSince(mark);
        fa.doorForks = doorForksSince(rec, since);
        return true;
      });
    }, { world: false });
    TS.setScenario({ ...DEFAULT_SCENARIO }, { merge: false });
  }

  // ======================================================================
  // THE ARMS, graded once every launch they need has run
  // ======================================================================
  if (on('RAIL')) arm('RAIL', { ...R.RAIL, stopped: stoppedFor('RAIL') });
  if (on('PAGES')) arm('PAGES', { parent: R.PAGES.parent, head: R.PAGES.head, shared: R.PAGES.shared, stopped: stoppedFor('PAGES') });
  if (on('PH')) arm('PH', { ...R.PH, stopped: stoppedFor('PH') });
  if (on('SH')) arm('SH', { ...R.SH, parentOff: R.SH.parentOff ?? null, parentOn: R.SH.parentOn ?? null, stopped: stoppedFor('SH') });
  if (on('REC')) arm('REC', { ...R.REC, stopped: stoppedFor('REC') });
  if (on('SP')) arm('SP', { ...R.SP, stopped: stoppedFor('SP') });
  if (on('FA')) arm('FA', { ...R.FA, stopped: stoppedFor('FA') });
  if (on('DL')) arm('DL', { ...R.DL, stopped: stoppedFor('DL') });
  if (on('EF')) arm('EF', { ...R.EF, stopped: stoppedFor('EF') });
  if (on('EM')) {
    // Printed and never graded: what this world cannot drive (build/p3793/SPEC.md D12).
    report.printed.notDriven = { EM: [...NOT_DRIVEN] };
    for (const x of NOT_DRIVEN) say(`notDriven EM: ${x}; E11's rows and the verifier's attack hold it`);
    arm('EM', { ...R.EM, notDriven: [...NOT_DRIVEN], stopped: stoppedFor('EM') });
  }
  if (on('ES')) arm('ES', { ...R.ES, stopped: stoppedFor('ES') });
  if (on('EP')) arm('EP', { ...R.EP, stopped: stoppedFor('EP') });
  if (on('PAGES') && R.PAGES.parent !== null && R.PAGES.head !== null) {
    report.printed.masks = Object.fromEntries(PAGE_IDS.filter((id) => R.PAGES.parent[id]?.a && R.PAGES.parent[id]?.b).map((id) => [id, [...maskOf(R.PAGES.parent[id].a, R.PAGES.parent[id].b)]]));
    for (const [id, keys] of Object.entries(report.printed.masks)) if (keys.length > 0) say(`PAGES masked on ${id}, because it moved between the parent's two reads: ${J(keys)}`);
  }
} catch (err) {
  unreadable += 1;
  report.error = String(err?.message ?? err);
  say(`the run stopped, so every arm after this point is UNREADABLE: ${report.error}`);
} finally {
  const safely = (label, fn, fallback = null) => {
    try {
      return fn();
    } catch (err) {
      (report.ending ??= []).push(`${label}: ${String(err?.message ?? err)}`);
      return fallback;
    }
  };
  clearInterval(udpTimer);
  const leaked = watch === null ? [] : safely('the Tailscale watcher', () => watch.stop(), []);
  const samples = watch === null ? 0 : safely('the Tailscale watcher', () => watch.samples(), 0);
  const ended = TS === null ? { ended: [], left: [] } : safely("the Tailscale stand-in's processes", () => endStandinProcesses(STANDIN_DIR, 1_500), { ended: [], left: ['unknown'] });
  const dnsRows = DNS === null ? [] : safely("the DNS stand-in's log", () => DNS.log(), []);
  if (DNS !== null) await DNS.close().catch((err) => (report.ending ??= []).push(`the DNS stand-in: ${String(err?.message ?? err)}`));
  const table = safely('the process table', () => {
    const r = run('/bin/ps', ['-ww', '-ax', '-o', 'pid=,ppid=,command='], { timeout: 10_000 });
    const rows = [];
    for (const line of String(r.stdout ?? '').split('\n')) {
      const m = /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(line);
      if (m !== null) rows.push({ pid: Number(m[1]), ppid: Number(m[2]), command: m[3] });
    }
    return rows;
  }, []);
  const profiles = Object.values(LAUNCH).map((l) => l.profile);
  const runLeft = table.filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || r.command.includes(SHORT))).length;
  const electronsLeft = table.filter((r) => profiles.some((p) => r.command.includes(p)) || ((shims.has(r.pid) || apps.has(r.pid)) && /[Ee]lectron|Tortie/.test(r.command))).length;
  const socketAsk = run('tmux', ['-L', SOCKET, 'list-sessions'], { timeout: 10_000 });
  const socketRead = socketAsk.error === undefined && Number.isInteger(socketAsk.status);
  const SHELLS = safely('/etc/shells', () => readFileSync('/etc/shells', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/')), ['/bin/zsh', '/bin/bash', '/bin/sh']);
  const manifests = launched
    .map((name) => [name, LAUNCH[name]])
    .map(([name, L]) => {
      const m = manifestSessions(join(L.profile, 'gmux', 'manifest.db'));
      const outside = m.read ? m.rows.filter((row) => !(within(RUN, row.argv0) || (row.agent === 'shell' && (row.argv0 === null || SHELLS.includes(row.argv0))))).map((row) => ({ id: row.id, agent: row.agent, argv0: row.argv0 })) : [];
      return { name, read: m.read, rows: m.rows.length, outside, why: m.why };
    });
  const history = { before: HISTORY_BEFORE, after: historyStat(), quiet: null };
  if (history.after !== history.before) {
    say(`his shell history moved across the run; starting nothing for ${String(HISTORY_QUIET_MS / 1000)} s and reading it again`);
    await sleep(HISTORY_QUIET_MS);
    history.quiet = { again: historyStat(), waitedMs: HISTORY_QUIET_MS };
  }
  arm('RUN', {
    launches: launched.length,
    launched: [...launched],
    tailscalePreflights,
    dnsPreflights,
    precheck,
    agentsHeld,
    realTailscale: leaked.length,
    samples,
    forbidden: TS === null ? 0 : safely("the stand-in's log", () => TS.forbidden().length, 1),
    udp: { samples: udp.samples, leaks: udp.leaks.length },
    dns: { questions: dnsRows.length, problems: nameQuestionProblems(dnsRows, NAME) },
    manifests,
    standinLeft: ended.left.length,
    runLeft,
    electronsLeft,
    socketRead,
    socketGone: socketRead && socketAsk.status !== 0,
    census,
    history,
    recorders: recorders.map((x) => ({ label: x.label, read: x.read, open: x.open, clip: x.clip, popups: x.popups, popupHooked: x.popupHooked }))
  });
  for (const id of [...ARM_IDS.filter(on), 'RUN']) {
    if (report.arms.some((a) => a.id === id)) continue;
    if (report.error === undefined) cannotRead(id, 'the run never read it');
    else report.arms.push({ id, ok: null, said: 'not read: the run stopped before it' });
  }
  report.load.end = load();
  report.ms = Date.now() - t0;
  safely('the report', () => {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, 'probe-p3782.json'), `${JSON.stringify(report, null, 1)}\n`, { mode: 0o600 });
  });
  safely('the short TMPDIR', () => rmSync(SHORT, { recursive: true, force: true }));
  if (!KEEP) safely('the scratch world', () => rmSync(RUN, { recursive: true, force: true }));
  else say(`kept ${RUN} (P3782_KEEP=1): the stand-in's log under ${STANDIN_DIR}; the report in ${OUT}`);
}

say(`${String(report.arms.filter((a) => a.ok === true).length)} arm(s) passed, ${String(failures)} failed, ${String(unreadable)} could not be read; ${String(Math.round((Date.now() - t0) / 1000))} s, load ${load()}`);
if (agentsRefused) say('a launch was refused because an agent could have run: no run, exit 2');
process.exit(agentsRefused ? 2 : failures > 0 ? 1 : unreadable > 0 ? 2 : 0);
