#!/usr/bin/env node
/**
 * probe:p291 — THE PHASE 291 APP RUN (build/p291/SPEC.md §8): closing the
 * filled editor or the keyboard shortcuts sheet gives the keyboard back, and
 * Catch Me Up's shortcut no longer closes the page behind the sheet. Measured
 * in the real app, the parent first and HEAD after it, one launch per build,
 * never at once.
 *
 * WHAT IT MEASURES, AND WHY TWO READINGS. A close that focuses in the same task
 * as the store write that un-hides the work focuses nothing, because an element
 * that is not drawn refuses the keyboard (Phase 286, Phase 289). The defect is
 * therefore invisible in a report: the code asked for focus and the browser
 * said no. So every arm is graded on what the WINDOW holds and on where real
 * keys go: `document.activeElement` 500 ms after the closing gesture, read by
 * region (inside `.gmux-terminal-mount`, `.ed-panel`, `.overview-layer`,
 * `.modal-shortcuts`, `.session-sheet`, `.qo-panel`, or `body`), AND a
 * distinctive lowercase string typed with real CDP keys and looked for by this
 * file's OWN `capture-pane -p` of every pane on the scratch socket (the
 * checkout's vendored tmux), beside the open file's own text. Never on the
 * app's own report. A capture-phase `focusin` recorder armed before the
 * closing gesture gives the first `focusin` into the final element as an offset
 * from the gesture's own event `timeStamp` (the arm's own moment for a menu row
 * sent from main), held to 100 ms at HEAD on every give-back (Phase 289's
 * bound, half the chrome's fade) and printed at the parent; a sampler reads the
 * keyboard's region every 20 ms, and a window with fewer than 10 samples in the
 * 500 ms is a FINDING printed on its own, never a verdict.
 *
 * THE ARMS (SPEC §8; the door names are §0.1's). The parent must read its
 * column, else the arm is UNREADABLE (the parent did not show what the arm is
 * about, so HEAD's reading proves nothing); a state the arm could not set up at
 * either build is UNREADABLE too, never a pass.
 *   F1 A2t  ⇧⌘B with the keyboard in the terminal, then ⌘E. Parent: body,
 *           typed nowhere. HEAD: the VERY textarea that held it, typed into
 *           the session
 *   F2 A2b  ⇧⌘B from the file, a click on the tab, ⌘E
 *   F3 A2w  ⇧⌘B from the file, ⌘W on the last tab
 *   F4 A2m  ⇧⌘B from the file, View → Editor (sent from main as the row sends it)
 *   F5 A2c  ⇧⌘B from the file, File → Close Editor Tab on the last tab (from main)
 *           F2 to F5: parent body, nowhere; HEAD the terminal, the session
 *   S1 A4   ⇧⌘U, ⌘/, ⇧⌘U, Escape. Parent: the page gone behind the sheet,
 *           then body, nowhere. HEAD: the page AND the sheet still up with the
 *           keyboard in the sheet, then the keyboard on the page (not typed:
 *           letters on the page may be its keys), then a second Escape puts it
 *           in the terminal and the string reaches the session
 *   S2 A4m  the same with View → Catch Me Up sent from main for the second ⇧⌘U
 *   S3 C5   ⌘/ then Escape. S4 C5c ⌘/ twice. S5 C5s ⌘/ then a real click on
 *           the scrim's corner. Parent body, nowhere; HEAD terminal, session
 *   S6 C6   ⇧⌘U, ⌘/, Escape, Escape. Parent body over the page, then the
 *           terminal; HEAD the page, then the terminal
 *   S7 H1   (the fix round) ⌘/ with `cat -v` running in the session, then
 *           Escape HELD: one press and 12 repeats, then the release. Parent:
 *           body, typed nowhere, 0 Escape bytes in the pane. HEAD: the
 *           terminal, typed into the session, and still 0 Escape bytes, read
 *           by this file's own `capture-pane` as `^[` echoed by the tty
 *   S8 H2   (the fix round) the editor filled from its file, ⌘/, then Escape
 *           held. Parent: body, nowhere. HEAD: back in the file, the editor
 *           still filling the window, typed into the file
 *   K1..K9  the controls C1t, C1m, C2, C2w, C3, C4, C7, C8, C12: the parent's
 *           §0.1 reading, and HEAD the same (no worse); C4 stays in the file
 *   N1..N4  the stated doors A2 (⌘E inside the file's text, Monaco's own),
 *           C9 (⌘P, Escape), C10 (⌘⇧O, Escape), C2x (the last tab's ×): the
 *           parent's §0.1 reading, and HEAD that reading or the terminal with
 *           the string in the session alone, graded only as "no worse"
 *   RUN     no native popup, no window focus and no app focus asked through
 *           macOS (main's own record), his history unmoved, no Electron of the
 *           run and no scratch tmux server left
 *
 * Closing the last tab while the editor fills leaves the fill behind (SPEC
 * §0.1 note 3), so every arm that opens a file unfills when it arrives filled,
 * and F3 and F5 run last. A key is held through CDP `autoRepeat`, so the page
 * sees `KeyboardEvent.repeat`, 40 ms apart. A string that lands in the file is saved away with
 * ⌘S before the next arm, so no later ⌘W meets a confirmation.
 *
 * HOW IT LAUNCHES. Through build/electron-run.mjs's `withElectron` alone,
 * `program: 'app'`, the build's checkout as `cwd`, inside
 * build/harness-socket.mjs, whose socket (`gmux-p291-…`) every launch names as
 * its `tmuxSocket` (his ruling of 2026-11-02), so the helper reads his session
 * names, read only, around each launch and its teardown ends the scratch
 * server. Each build gets its own scratch HOME and ZDOTDIR (HISTFILE=/dev/null,
 * SHELL=/bin/sh, no TERM_SESSION_ID or TERM_PROGRAM), profile and git project
 * under GMUX_HARNESS_DIR (`parent/`, `head/`, neither a prefix of the other),
 * `--remote-debugging-port=0 --inspect=0 --use-mock-keychain` and probe:p292's
 * three switches against occlusion. The window is set to 1500 × 950 from main.
 * The world is one git repository with one committed file and ONE shell
 * session, `p291-a`, made through `window.__p293` (GMUX_PROBES=1).
 *
 * WHAT IT REFUSES, exit 2, before anything starts: no `gmux-p291-` harness
 * socket; P291_PARENT_CHECKOUT unset, unbuilt, older than its sources, naming
 * this checkout, or holding Phase 291's `src/renderer/app/keyboard-return.ts`
 * (then it is not the parent); this checkout unbuilt, older than its sources,
 * or holding no `keyboard-return.ts` (then HEAD is not Phase 291), unless
 * P291_BUILDS=parent; Electron not unpacked in a checkout it launches; no
 * `tmux` on this process's PATH (the helper's census runs it); a hidden agent
 * row that resolves (build/hidden-agents.mjs's precheck, then `agents:list`
 * read back: nothing may resolve, so no agent runs and no token is spent).
 *
 * WHAT NEVER HAPPENS ON HIS SCREEN. A main-side preload this file writes into
 * its run folder (loaded by NODE_OPTIONS, patched on the app's own first
 * `require('electron')`, build/p359's witness shape) makes `show()` into
 * `showInactive()`, makes `focus()`, `moveTop()` and `app.focus()` do nothing
 * and counts them, and replaces `Menu.prototype.popup` with a counter that
 * opens nothing. The page's focus is answered by CDP
 * `Emulation.setFocusEmulationEnabled`; every key and click is CDP Input. No
 * window takes his keyboard; `GMUX_SHOT` is never set.
 *
 * EXIT. 0 every arm passes; 1 an arm failed; 2 a refusal, or (with no
 * failure) an arm UNREADABLE. With P291_BUILDS=parent (the parent measurement
 * alone, HEAD not launched) it prints, per arm, whether the parent read its
 * column, and exits 0 when every arm did, 2 otherwise; that is no verdict on
 * HEAD.
 *
 * USAGE.
 *   npm run probe:p291   (P291_PARENT_CHECKOUT=<a built parent>, tmux on PATH)
 *   node build/p291/probe-p291.mjs --grader-self-test   every grader over
 *       build/p291/fixtures/graders.json, every clause red on a broken reading
 *       of its own; starts nothing (run it with node, never through npm run)
 *   node build/p291/probe-p291.mjs --list-graders   starts nothing
 *   node build/p291/probe-p291.mjs --preflight      starts nothing
 * P291_BUILDS (`parent,head`, the default, or `parent`), P291_ARMS (ids, e.g.
 * `F1,S1`), P291_OUT_DIR (the report folder, default out/p291/).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { loadavg, userInfo } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { withElectron } from '../electron-run.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const TAG = '[p291]';

// ---------------------------------------------------------------------------
// THE ARMS AND THEIR GRADERS. Pure: nothing here starts anything.
// ---------------------------------------------------------------------------

export const SESSION = 'p291-a';
/** Where a typed string went: `typed` the sessions whose pane showed it, `inBuffer` the open file's text. */
const TYPED = Object.freeze({
  nowhere: { typed: [], inBuffer: false, words: 'nowhere (no pane, not the file)' },
  session: { typed: [SESSION], inBuffer: false, words: `in ${SESSION} alone` },
  file: { typed: [], inBuffer: true, words: 'in the open file and no pane' }
});
const REGION_WORDS = Object.freeze({
  body: 'body (nothing)',
  terminal: 'the terminal',
  editor: 'the editor panel',
  layer: 'the Catch Me Up page',
  sheet: 'the shortcuts sheet',
  manager: 'the session manager',
  quick: 'a palette',
  other: 'somewhere else'
});
const STEP_WORDS = Object.freeze({
  afterChord: 'the second Catch Me Up under the sheet',
  esc1: 'the first Escape',
  mid: 'the first Escape'
});

/**
 * Each arm: its door (SPEC §0.1), its kind (`fix` graded on HEAD's own column,
 * `control` on the parent's reading kept, `stated` on "no worse"), what the
 * parent must read (the premise; otherwise UNREADABLE), and what HEAD must
 * read. `steps` are readings taken before the final one; `timed` names the
 * readings whose give-back is held to 100 ms at HEAD.
 */
export const ARMS = Object.freeze([
  { id: 'K1', door: 'C1t', kind: 'control', gesture: '⌘E with the keyboard in the terminal, the editor open beside it, no fill', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K2', door: 'C1m', kind: 'control', gesture: 'View → Editor with the keyboard in the file, no fill', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K3', door: 'C2', kind: 'control', gesture: 'Escape from the file, no fill', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K4', door: 'C2w', kind: 'control', gesture: '⌘W on the last tab, no fill', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K5', door: 'C3', kind: 'control', gesture: '⇧⌘B, Escape, Escape', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K6', door: 'C4', kind: 'control', gesture: '⇧⌘B twice (the editor stays)', parent: { final: 'editor', typed: 'file' } },
  { id: 'N1', door: 'A2', kind: 'stated', gesture: '⇧⌘B from the file, then ⌘E with the keyboard in the file (Monaco’s own)', parent: { final: 'editor', typed: 'file' } },
  { id: 'N2', door: 'C9', kind: 'stated', gesture: '⌘P then Escape', parent: { final: 'body', typed: 'nowhere' } },
  { id: 'N3', door: 'C10', kind: 'stated', gesture: '⌘⇧O then Escape', parent: { final: 'body', typed: 'nowhere' } },
  { id: 'N4', door: 'C2x', kind: 'stated', gesture: 'a click on the last tab’s ×, no fill', parent: { final: 'body', typed: 'nowhere' } },
  { id: 'K7', door: 'C7', kind: 'control', gesture: '⇧⌘U then Escape', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K8', door: 'C8', kind: 'control', gesture: 'Manage Sessions… (its action in the page), then Escape', parent: { final: 'terminal', typed: 'session' } },
  { id: 'K9', door: 'C12', kind: 'control', gesture: '⇧⌘↩ twice from the terminal', parent: { final: 'terminal', typed: 'session' } },
  { id: 'S3', door: 'C5', kind: 'fix', gesture: '⌘/ then Escape, no page', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  { id: 'S4', door: 'C5c', kind: 'fix', gesture: '⌘/ twice', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  { id: 'S5', door: 'C5s', kind: 'fix', gesture: '⌘/ then a click on the scrim', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  {
    id: 'S6',
    door: 'C6',
    kind: 'fix',
    gesture: '⇧⌘U, ⌘/, Escape (the sheet), Escape (the page)',
    parent: { steps: { mid: { region: 'body', overview: true } }, final: 'terminal', typed: 'session' },
    head: { steps: { mid: { region: 'layer', overview: true } }, final: 'terminal', typed: 'session', timed: ['mid', 'final'] }
  },
  {
    id: 'S1',
    door: 'A4',
    kind: 'fix',
    gesture: '⇧⌘U, ⌘/, ⇧⌘U, Escape (and a second Escape when the page is still up)',
    parent: { steps: { afterChord: { overview: false, sheet: true }, esc1: { region: 'body' } }, final: 'body', typed: 'nowhere' },
    head: { steps: { afterChord: { overview: true, sheet: true, region: 'sheet' }, esc1: { region: 'layer', overview: true, sheet: false } }, final: 'terminal', typed: 'session', timed: ['esc1', 'final'] }
  },
  {
    id: 'S2',
    door: 'A4m',
    kind: 'fix',
    gesture: '⇧⌘U, ⌘/, View → Catch Me Up (sent from main), Escape (and a second Escape when the page is still up)',
    parent: { steps: { afterChord: { overview: false, sheet: true }, esc1: { region: 'body' } }, final: 'body', typed: 'nowhere' },
    head: { steps: { afterChord: { overview: true, sheet: true, region: 'sheet' }, esc1: { region: 'layer', overview: true, sheet: false } }, final: 'terminal', typed: 'session', timed: ['esc1', 'final'] }
  },
  {
    id: 'S7',
    door: 'H1',
    kind: 'fix',
    gesture: '⌘/ with cat -v running in the session, then Escape held (one press, 12 repeats)',
    parent: { final: 'body', typed: 'nowhere', esc: 0 },
    head: { final: 'terminal', typed: 'session', esc: 0, timed: ['final'] }
  },
  {
    id: 'S8',
    door: 'H2',
    kind: 'fix',
    gesture: '⇧⌘B from the file, ⌘/, then Escape held (one press, 12 repeats)',
    parent: { final: 'body', typed: 'nowhere' },
    head: { final: 'editor', typed: 'file', fill: true, timed: ['final'] }
  },
  { id: 'F1', door: 'A2t', kind: 'fix', gesture: '⇧⌘B with the keyboard in the terminal, then ⌘E', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', tagged: true, timed: ['final'] } },
  { id: 'F2', door: 'A2b', kind: 'fix', gesture: '⇧⌘B from the file, a click on the tab, ⌘E', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  { id: 'F4', door: 'A2m', kind: 'fix', gesture: '⇧⌘B from the file, View → Editor (sent from main)', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  { id: 'F3', door: 'A2w', kind: 'fix', gesture: '⇧⌘B from the file, ⌘W on the last tab', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } },
  { id: 'F5', door: 'A2c', kind: 'fix', gesture: '⇧⌘B from the file, File → Close Editor Tab on the last tab (sent from main)', parent: { final: 'body', typed: 'nowhere' }, head: { final: 'terminal', typed: 'session', timed: ['final'] } }
]);
const ARM = Object.fromEntries(ARMS.map((a) => [a.id, a]));
export const FOCUS_BOUND_MS = 100;
export const MIN_SAMPLES = 10;

const same = (a, b) => J(a) === J(b);
/** What a reading of one build says about where the string went. */
const typedIs = (b, word) => same([...(b?.typed ?? [])].sort(), [...TYPED[word].typed].sort()) && (b?.inBuffer === true) === TYPED[word].inBuffer;

/** Null when one build's reading holds the expectation (`parent` or a `head` column), else what differs. */
export function columnProblem(b, col) {
  if (b === null || b === undefined) return 'the build was not read';
  if (typeof b.unread === 'string' && b.unread !== '') return `it could not be set up: ${b.unread}`;
  if (b.final === null || b.final === undefined) return 'no final reading';
  const wrong = [];
  for (const [step, want] of Object.entries(col.steps ?? {})) {
    const got = b.steps?.[step];
    if (got === undefined || got === null) {
      wrong.push(`no reading after ${STEP_WORDS[step]}`);
      continue;
    }
    for (const [k, v] of Object.entries(want)) if (got[k] !== v) wrong.push(`after ${STEP_WORDS[step]} ${k} read ${J(got[k])}, not ${J(v)}`);
  }
  if (b.final.region !== col.final) wrong.push(`the keyboard read ${J(b.final.region)}, not ${J(col.final)}`);
  if (!typedIs(b, col.typed)) wrong.push(`the string went to ${J(b.typed)}${b.inBuffer ? ' and the file' : ''}, not ${TYPED[col.typed].words}`);
  if (col.esc !== undefined && b.esc !== col.esc) wrong.push(`${J(b.esc)} Escape bytes reached the session, not ${String(col.esc)}`);
  if (col.fill !== undefined && b.final.fill !== col.fill) wrong.push(`the editor ${b.final.fill ? 'filled' : 'did not fill'} the window at the end`);
  return wrong.length === 0 ? null : wrong.join('; ');
}

function armClauses(a) {
  const out = [];
  if (a.kind === 'stated') {
    out.push([
      `HEAD no worse than the parent: its reading (${REGION_WORDS[a.parent.final]}, typed ${TYPED[a.parent.typed].words}), or the terminal with the string ${TYPED.session.words}`,
      (r) => columnProblem(r.head, a.parent) === null || (r.head.final?.region === 'terminal' && typedIs(r.head, 'session'))
    ]);
    return out;
  }
  const col = a.kind === 'control' ? a.parent : a.head;
  for (const [step, want] of Object.entries(col.steps ?? {})) {
    for (const [k, v] of Object.entries(want)) {
      const words = k === 'region' ? `the keyboard in ${REGION_WORDS[v]}` : `${k === 'overview' ? 'the page' : k === 'sheet' ? 'the shortcuts sheet' : k} ${v ? 'drawn' : 'gone'}`;
      out.push([`HEAD after ${STEP_WORDS[step]}: ${words}`, (r) => r.head.steps[step][k] === v]);
    }
  }
  out.push([`HEAD 500 ms after the closing gesture: the keyboard in ${REGION_WORDS[col.final]}`, (r) => r.head.final.region === col.final]);
  if (col.tagged === true) out.push(['HEAD: the very element that held the keyboard when the editor was filled', (r) => r.head.final.tagged === true]);
  out.push([`HEAD: the string typed with real keys arrived ${TYPED[col.typed].words}`, (r) => typedIs(r.head, col.typed)]);
  if (col.esc !== undefined) out.push([`HEAD: ${String(col.esc)} Escape bytes of the held key reached the session (this file's own capture-pane)`, (r) => r.head.esc === col.esc]);
  if (col.fill !== undefined) out.push([`HEAD: the editor ${col.fill ? 'still fills' : 'no longer fills'} the window after the held key`, (r) => r.head.final.fill === col.fill]);
  for (const step of col.timed ?? []) {
    const where = step === 'final' ? REGION_WORDS[col.final] : REGION_WORDS[col.steps[step].region];
    out.push([
      `HEAD: the first focusin into ${where} ${step === 'final' ? 'at the end' : `after ${STEP_WORDS[step]}`} within ${String(FOCUS_BOUND_MS)} ms of the gesture`,
      (r) => {
        const s = step === 'final' ? r.head.final : r.head.steps[step];
        return typeof s.focusMs === 'number' && s.focusMs >= 0 && s.focusMs <= FOCUS_BOUND_MS;
      }
    ]);
  }
  return out;
}

const RUN_CLAUSES = Object.freeze([
  ['no native menu opened in any build (main counted every Menu.prototype.popup and opened none)', (r) => Object.values(r.builds).every((b) => b.popups === 0)],
  ['no window focus, no moveTop and no app.focus asked through macOS in any build (main counted each and did nothing)', (r) => Object.values(r.builds).every((b) => b.focuses === 0 && b.moveTop === 0 && b.appFocus === 0)],
  ['no Electron of the run left after its launch ended (processes naming the build’s profile)', (r) => Object.values(r.builds).every((b) => b.electronsLeft === 0)],
  ['no scratch tmux server left on the harness socket', (r) => r.serversLeft === 0],
  ['his shell history unmoved across the run (size and modified time)', (r) => typeof r.history?.before === 'string' && r.history.before === r.history.after]
]);

export const GRADERS = Object.freeze({
  ...Object.fromEntries(ARMS.map((a) => [a.id, { title: `${a.id} (${a.door}) ${a.gesture}`, clauses: armClauses(a) }])),
  RUN: { title: 'RUN: the run itself', clauses: RUN_CLAUSES }
});

/** Why a reading is not a verdict, or null. Asked before any clause. */
export const UNREADABLE_WHEN = Object.freeze({
  ...Object.fromEntries(
    ARMS.map((a) => [
      a.id,
      (r) => {
        const p = columnProblem(r.parent, a.parent);
        if (p !== null) return `the parent did not read its column (${p})`;
        if (r.head === null || r.head === undefined) return 'HEAD was not read';
        if (typeof r.head.unread === 'string' && r.head.unread !== '') return `HEAD could not be set up: ${r.head.unread}`;
        if (r.head.final === null || r.head.final === undefined) return 'HEAD has no final reading';
        const col = a.kind === 'fix' ? a.head : a.parent;
        for (const step of Object.keys(col.steps ?? {})) if (r.head.steps?.[step] === undefined || r.head.steps[step] === null) return `HEAD has no reading after ${STEP_WORDS[step]}`;
        if (col.esc !== undefined && typeof r.head.esc !== 'number') return 'HEAD has no count of the Escape bytes in the session';
        return null;
      }
    ])
  ),
  RUN: (r) => (r.builds === null || typeof r.builds !== 'object' || Object.keys(r.builds).length === 0 ? 'no build was launched' : null)
});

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
  return { state: failed.length === 0 ? 'pass' : 'fail', failed, why: null };
}

/** A sampling window too thin to trust: printed beside the verdict, never one. */
export function samplesFinding(id, build, step, s) {
  if (s === null || s === undefined || typeof s.samples !== 'number') return null;
  return s.samples < MIN_SAMPLES ? `${id} ${build} ${step}: ${String(s.samples)} samples of the keyboard in the 500 ms (fewer than ${String(MIN_SAMPLES)}); the window may have been throttled` : null;
}

/** The exit code of a run from its verdicts (`states`), or of the parent measurement alone. */
export function exitOf(states, parentOnly) {
  if (parentOnly) return states.every((s) => s === 'shown') ? 0 : 2;
  if (states.includes('fail')) return 1;
  if (states.includes('unreadable')) return 2;
  return 0;
}

// ---------------------------------------------------------------------------
// --grader-self-test and --list-graders: start nothing
// ---------------------------------------------------------------------------

export const GRADER_FIXTURES = join(ROOT, 'build', 'p291', 'fixtures', 'graders.json');

/** Apply a broken fixture's ops (`set` a path array to a value, `delete` it) to a copy of a reading. */
export function applyOps(reading, ops) {
  for (const op of ops) {
    const path = op.set ?? op.delete;
    if (!Array.isArray(path)) throw new Error(`an op this reader does not know: ${J(op)}`);
    let o = reading;
    for (const k of path.slice(0, -1)) o = o[k];
    const last = path[path.length - 1];
    if (op.set !== undefined) o[last] = structuredClone(op.value);
    else delete o[last];
  }
  return reading;
}

function graderSelfTest() {
  let failures = 0;
  const check = (ok, text) => {
    if (!ok) failures += 1;
    process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`);
  };
  let fixtures = null;
  try {
    fixtures = JSON.parse(readFileSync(GRADER_FIXTURES, 'utf8'));
  } catch (err) {
    check(false, `build/p291/fixtures/graders.json does not read: ${String(err?.message ?? err)}`);
  }
  let clauses = 0;
  if (fixtures !== null) {
    const honest = fixtures.honest ?? {};
    const broken = Array.isArray(fixtures.broken) ? fixtures.broken : [];
    check(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    check(same(Object.keys(honest).sort(), Object.keys(GRADERS).sort()), `one honest reading per grader (${String(Object.keys(honest).length)} of ${String(Object.keys(GRADERS).length)})`);
    for (const id of Object.keys(GRADERS)) {
      const v = verdictOf(id, structuredClone(honest[id]));
      check(v.state === 'pass', `${id}'s honest reading passes${v.state === 'pass' ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
    }
    const sole = new Map(Object.keys(GRADERS).map((id) => [id, new Set()]));
    const unreadableSeen = new Set();
    for (const c of broken) {
      if (GRADERS[c.arm] === undefined) {
        check(false, `the broken reading "${String(c.name)}" names ${J(c.arm)}, which is no arm`);
        continue;
      }
      const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
      if (unknown.length > 0) {
        check(false, `${c.arm} "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
        continue;
      }
      let v;
      try {
        v = verdictOf(c.arm, applyOps(structuredClone(honest[c.arm]), c.ops ?? []));
      } catch (err) {
        check(false, `${c.arm} "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
        continue;
      }
      const want = J([...(c.mustFail ?? [])].sort());
      const got = J([...v.failed].sort());
      const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
      check(right, `${c.arm} answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
      if (right && c.expect === 'fail' && (c.mustFail ?? []).length === 1) sole.get(c.arm).add(c.mustFail[0]);
      if (right && c.expect === 'unreadable') unreadableSeen.add(c.arm);
    }
    for (const [id, g] of Object.entries(GRADERS)) {
      for (const [name] of g.clauses) {
        clauses += 1;
        check(sole.get(id).has(name), `${id}: "${name}" goes red on a broken reading of its own`);
      }
    }
    for (const id of Object.keys(UNREADABLE_WHEN)) check(unreadableSeen.has(id), `${id}: a reading missing what its clauses need reads UNREADABLE, never a pass or a failure`);
    // The parent measurement alone: each honest parent half reads its column.
    for (const a of ARMS) check(columnProblem(honest[a.id]?.parent, a.parent) === null, `${a.id}: the honest parent half reads the parent's column (${a.door})`);
  }
  // THIS FILE'S OWN READERS, over made-up inputs.
  check(samplesFinding('F1', 'head', 'final', { samples: 9 }) !== null && samplesFinding('F1', 'head', 'final', { samples: 10 }) === null && samplesFinding('F1', 'head', 'final', null) === null, 'a window of 9 samples is a finding, 10 is not, and no reading is none');
  check(exitOf(['pass', 'pass'], false) === 0 && exitOf(['pass', 'unreadable'], false) === 2 && exitOf(['unreadable', 'fail'], false) === 1, 'the exit: all green 0, an UNREADABLE with no failure 2, a failure 1');
  check(exitOf(['shown', 'shown'], true) === 0 && exitOf(['shown', 'unreadable'], true) === 2, 'the parent measurement alone exits 0 only when every arm read its parent column');
  check(typedIs({ typed: [SESSION], inBuffer: false }, 'session') && !typedIs({ typed: [SESSION, 'p291-b'], inBuffer: false }, 'session') && !typedIs({ typed: [SESSION], inBuffer: true }, 'session') && typedIs({ typed: [], inBuffer: true }, 'file'), 'a string in the session alone is "the session"; one also in another pane or in the file is not');
  check(columnProblem({ unread: 'the editor did not fill', final: null }, ARM.F1.parent)?.includes('could not be set up') === true && columnProblem(null, ARM.F1.parent) === 'the build was not read', 'a build that could not be set up, or was not read, never reads its column');
  check(applyOps({ a: { b: 1 } }, [{ set: ['a', 'b'], value: 2 }]).a.b === 2 && applyOps({ a: { b: 1 } }, [{ delete: ['a', 'b'] }]).a.b === undefined, 'the fixture ops set and delete by a path');
  process.stdout.write(failures === 0 ? `${TAG} grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own, every arm's UNREADABLE shown, and this file's own readers.\n` : `${TAG} grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

if (process.argv.includes('--grader-self-test')) process.exit(graderSelfTest() ? 0 : 1);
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

/** The files a reading is made of (SPEC §11.1); out/ older than any that exists is refused. */
const SOURCES = Object.freeze([
  'src/renderer/app/keyboard-return.ts',
  'src/renderer/app/shortcuts-keyboard.ts',
  'src/renderer/app/keyboard.ts',
  'src/renderer/app/menu-actions.ts',
  'src/renderer/app/ShortcutsOverlay.tsx',
  'src/renderer/overview/overview-flight.ts',
  'src/renderer/overview/open-overview.ts',
  'src/renderer/editor/fill.ts',
  'src/renderer/editor/EditorPanel.tsx'
]);
/** Phase 291's own new module: the parent must not hold it and HEAD must. */
const PHASE_MARK = 'src/renderer/app/keyboard-return.ts';
const BUILT = Object.freeze(['out/main/index.js', 'out/renderer/index.html']);
const ELECTRON_APP = join('node_modules', 'electron', 'dist', 'Electron.app');
const PARENT = (process.env['P291_PARENT_CHECKOUT'] ?? '').trim();
const BUILDS = (process.env['P291_BUILDS'] ?? 'parent,head').split(',').map((s) => s.trim()).filter(Boolean);
const PARENT_ONLY = same(BUILDS, ['parent']);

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

/** Why a checkout cannot be launched as `role`, or []. */
function checkoutProblems(dir, role) {
  const p = [];
  for (const f of BUILT) if (!existsSync(join(dir, f))) p.push(`${join(dir, f)} is missing: build the ${role} first`);
  if (BUILT.every((f) => existsSync(join(dir, f)))) {
    const oldest = Math.min(...BUILT.map((f) => statSync(join(dir, f)).mtimeMs));
    const newer = SOURCES.filter((s) => existsSync(join(dir, s)) && statSync(join(dir, s)).mtimeMs > oldest);
    if (newer.length > 0) p.push(`the ${role}'s out/ is older than ${newer.join(', ')}: build it first`);
  }
  if (!existsSync(join(dir, ELECTRON_APP))) p.push(`${join(dir, ELECTRON_APP)} is missing: Electron is not unpacked in the ${role}`);
  if (!existsSync(join(dir, 'build', 'vendor', 'tmux', 'bin', 'tmux'))) p.push(`the ${role} has no vendored tmux`);
  return p;
}

function preflightProblems() {
  const p = [];
  if (!BUILDS.every((b) => b === 'parent' || b === 'head') || !BUILDS.includes('parent')) p.push(`P291_BUILDS is ${J(BUILDS)}: it is "parent,head" or "parent", and the parent is always read first`);
  if (PARENT === '') p.push('P291_PARENT_CHECKOUT is not set. The parent (5551e4e9, built) is the run’s reference: every arm needs its column read there');
  else {
    const parent = resolve(PARENT);
    if (parent === ROOT) p.push('P291_PARENT_CHECKOUT is this checkout, so the parent would be HEAD');
    if (existsSync(join(parent, PHASE_MARK))) p.push(`${parent} holds ${PHASE_MARK}, Phase 291's own module, so it is not the parent`);
    p.push(...checkoutProblems(parent, 'parent'));
  }
  if (BUILDS.includes('head')) {
    if (!existsSync(join(ROOT, PHASE_MARK))) p.push(`this checkout holds no ${PHASE_MARK}, so HEAD is not Phase 291's build (P291_BUILDS=parent reads the parent alone)`);
    p.push(...checkoutProblems(ROOT, 'HEAD checkout'));
  }
  if (tmuxOnPath() === null) p.push("no tmux on this process's PATH, and build/electron-run.mjs's census runs it around every launch");
  if (!existsSync('/usr/bin/git')) p.push('/usr/bin/git is missing, which makes the scratch project');
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`${TAG} REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`${TAG} preflight PASS: builds ${BUILDS.join(' then ')}, the parent ${resolve(PARENT)} is built and current, tmux is on PATH\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------

const { cdpEval, wsConnect } = await import('../cdp-client.mjs');
const { pickRendererTarget } = await import('../cdp-target.mjs');
const { AGENTS_LIST_EXPR, hiddenAgentsBesides, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict, writeHiddenAgents } = await import('../hidden-agents.mjs');

const t0 = Date.now();
const load = () => loadavg().map((x) => x.toFixed(1)).join(' ');
const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
const refuse = (why) => {
  console.error(`${TAG} REFUSED. ${why}`);
  process.exit(2);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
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
if (!/^gmux-p291-/.test(SOCKET)) refuse(`"${SOCKET}" is not a gmux-p291 harness socket. Run \`npm run probe:p291\`, which wraps this file in build/harness-socket.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOMEs and the profiles.');
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('\n'));
}
const CHOSEN = (process.env['P291_ARMS'] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
for (const id of CHOSEN) if (ARM[id] === undefined) refuse(`P291_ARMS names ${J(id)}, which is no arm (${ARMS.map((a) => a.id).join(', ')})`);
const RUN_ARMS = ARMS.filter((a) => CHOSEN.length === 0 || CHOSEN.includes(a.id));
const OUT_DIR = resolve(process.env['P291_OUT_DIR'] ?? join(ROOT, 'out', 'p291'));
mkdirSync(OUT_DIR, { recursive: true });
const NODE_DIR = dirname(process.execPath);
const APP_PATH = [NODE_DIR, '/usr/bin', '/bin', '/usr/sbin', '/sbin'].join(':');

/** The main-side preload, written into the run folder at run time (SPEC §8). */
const MAIN_PRELOAD = String.raw`'use strict';
// probe:p291's main preload, written by build/p291/probe-p291.mjs into its run
// folder. No window of this launch takes the person's keyboard through macOS:
// show becomes showInactive, focus, moveTop and app.focus do nothing, and each
// is counted; Menu.prototype.popup opens nothing and is counted. Patched on the
// app's own first require('electron'), because a NODE_OPTIONS preload cannot
// require it (build/p359's witness shape).
if (process.type === 'browser') {
  const Module = require('node:module');
  const rec = { shows: 0, focuses: 0, appFocus: 0, moveTop: 0, popups: 0, sent: [], patched: false };
  let electron = null;
  const patch = (e) => {
    if (rec.patched || !e || typeof e.BrowserWindow !== 'function') return;
    rec.patched = true;
    electron = e;
    const { app, BrowserWindow, Menu } = e;
    const showInactive = BrowserWindow.prototype.showInactive;
    BrowserWindow.prototype.show = function show() { rec.shows += 1; return showInactive.call(this); };
    BrowserWindow.prototype.focus = function focus() { rec.focuses += 1; };
    BrowserWindow.prototype.moveTop = function moveTop() { rec.moveTop += 1; };
    app.focus = function focus() { rec.appFocus += 1; };
    Menu.prototype.popup = function popup(opts) { rec.popups += 1; if (opts && typeof opts.callback === 'function') setImmediate(opts.callback); };
  };
  const origLoad = Module._load;
  Module._load = function load(request) {
    const out = origLoad.apply(this, arguments);
    if (request === 'electron' && !rec.patched) patch(out);
    return out;
  };
  const mainWindow = () => {
    if (electron === null) return null;
    return electron.BrowserWindow.getAllWindows().find((w) => !w.isDestroyed() && /\/renderer\/index\.html/.test(w.webContents.getURL())) ?? null;
  };
  globalThis.__p291 = {
    size(w, h) { const win = mainWindow(); if (win === null) return false; win.setSize(w, h); return JSON.stringify(win.getContentBounds()); },
    menuAction(action) { const win = mainWindow(); if (win === null) return false; rec.sent.push(action); win.webContents.send('ui:menuAction', action); return true; },
    closeOthers() {
      if (electron === null) return 0;
      const main = mainWindow();
      let n = 0;
      for (const w of electron.BrowserWindow.getAllWindows()) { if (w.isDestroyed() || w === main) continue; w.close(); n += 1; }
      return n;
    },
    read() { return JSON.stringify(rec); }
  };
}
`;

/** The page kit: readings by region, the focusin recorder and the sampler, and the points to click. */
const KIT = String.raw`(() => {
  if (window.__p291kb) return true;
  const q = (s) => document.querySelector(s);
  const desc = (el) => {
    if (el === null) return 'null';
    if (el === document.body) return 'body';
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    return el.tagName.toLowerCase() + (cls ? '.' + cls : '');
  };
  const region = (el) => {
    if (el === null || el === document.body || el === document.documentElement) return 'body';
    if (el.closest('.modal-shortcuts')) return 'sheet';
    if (el.closest('.overview-layer')) return 'layer';
    if (el.closest('.session-sheet')) return 'manager';
    if (el.closest('.qo-panel')) return 'quick';
    if (el.closest('.gmux-terminal-mount')) return 'terminal';
    if (el.closest('.ed-panel')) return 'editor';
    return 'other';
  };
  const state = () => ({
    overview: q('.overview-layer') !== null && ((q('.shell') || {}).className || '').includes('overview-open'),
    sheet: q('.modal-shortcuts') !== null,
    manager: q('.modal.session-sheet') !== null,
    quick: q('.qo-panel') !== null,
    dialogs: document.querySelectorAll('[role="dialog"]').length,
    fill: q('.ed-panel.ed-fill') !== null,
    monaco: q('.ed-panel .monaco-editor') !== null
  });
  const point = (el, corner) => {
    if (el === null) return null;
    const r = el.getBoundingClientRect();
    return corner ? { x: Math.round(r.left + 6), y: Math.round(r.bottom - 6) } : { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
  };
  const kb = (window.__p291kb = { tagged: null, rec: null });
  const startAt = (e) => { const r = kb.rec; if (r !== null && r.t0 === null) r.t0 = e.timeStamp; };
  window.addEventListener('keydown', startAt, true);
  window.addEventListener('mousedown', startAt, true);
  window.addEventListener('focusin', (e) => { const r = kb.rec; if (r !== null) r.focusins.push({ t: e.timeStamp, el: e.target }); }, true);
  kb.read = () => { const a = document.activeElement; return { region: region(a), active: desc(a), ...state() }; };
  kb.tag = () => { kb.tagged = document.activeElement; return desc(kb.tagged); };
  kb.untag = () => { kb.tagged = null; return true; };
  kb.arm = (mark) => {
    if (kb.rec !== null) clearInterval(kb.rec.timer);
    const rec = { t0: mark ? performance.now() : null, armAt: performance.now(), atArm: document.activeElement, focusins: [], samples: [], timer: null };
    rec.timer = setInterval(() => rec.samples.push({ t: performance.now(), region: region(document.activeElement) }), 20);
    kb.rec = rec;
    return true;
  };
  kb.collect = () => {
    const rec = kb.rec;
    if (rec === null) return null;
    clearInterval(rec.timer);
    kb.rec = null;
    const t0 = rec.t0 === null ? rec.armAt : rec.t0;
    const fin = document.activeElement;
    const first = rec.focusins.find((f) => f.el === fin && f.t >= t0);
    const inWindow = rec.samples.filter((s) => s.t >= t0 && s.t <= t0 + 500);
    return {
      region: region(fin),
      active: desc(fin),
      tagged: kb.tagged === null ? null : fin === kb.tagged,
      focusMs: first === undefined ? null : Math.round((first.t - t0) * 10) / 10,
      held: rec.atArm === fin && rec.focusins.every((f) => f.el === fin),
      keyed: rec.t0 !== null,
      samples: inWindow.length,
      regionsSeen: [...new Set(inWindow.map((s) => s.region))],
      ...state()
    };
  };
  kb.holdTerminal = () => { const t = q('.gmux-terminal-mount textarea'); if (t === null) return false; t.focus(); return document.activeElement === t; };
  kb.monacoPoint = () => { const v = q('.ed-panel .monaco-editor .view-lines'); if (v === null) return null; const r = v.getBoundingClientRect(); return { x: Math.round(r.left + Math.min(120, r.width / 2)), y: Math.round(r.top + 8) }; };
  kb.scrimPoint = () => point(q('.modal-scrim'), true);
  kb.tabPoint = () => point(q('.ed-tab.active .ed-tab-name') || q('.ed-tab.active'), false);
  kb.tabClosePoint = () => point(q('.ed-tab.active .ed-tab-close'), false);
  kb.buffer = () => { const v = q('.ed-panel .monaco-editor .view-lines'); return v === null ? null : v.textContent; };
  return true;
})()`;

const META = 4;
const SHIFT = 8;
const KEYS = Object.freeze({
  e: ['e', 'KeyE', 69, META],
  w: ['w', 'KeyW', 87, META],
  p: ['p', 'KeyP', 80, META],
  slash: ['/', 'Slash', 191, META],
  fill: ['B', 'KeyB', 66, META | SHIFT],
  catch: ['U', 'KeyU', 85, META | SHIFT],
  symbol: ['O', 'KeyO', 79, META | SHIFT],
  escape: ['Escape', 'Escape', 27, 0],
  save: ['s', 'KeyS', 83, META],
  focusmode: ['Enter', 'Enter', 13, META | SHIFT],
  enter: ['Enter', 'Enter', 13, 0]
});

/** One build's launch: every arm, in ARMS' order, read twice. */
async function readBuild(build, checkout) {
  const dir = join(HARNESS_DIR, build);
  const HOME = join(dir, 'home');
  const PROFILE = join(dir, 'profile');
  const PROJECT = join(dir, 'p291proj');
  const PRELOAD = join(dir, 'p291-main-preload.cjs');
  for (const d of [HOME, PROFILE, PROJECT]) mkdirSync(d, { recursive: true });
  writeFileSync(PRELOAD, MAIN_PRELOAD, 'utf8');
  const TMUX = join(checkout, 'build', 'vendor', 'tmux', 'bin', 'tmux');
  const gitEnv = { PATH: APP_PATH, HOME, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' };
  const git = (...a) => {
    const r = spawnSync('/usr/bin/git', a, { cwd: PROJECT, env: gitEnv, encoding: 'utf8', timeout: 30_000 });
    if (r.status !== 0) throw new Error(`git ${a.join(' ')}: ${String(r.stderr)}`);
  };
  writeFileSync(join(PROJECT, 'p291notes.txt'), 'first line\n', 'utf8');
  git('init', '-q');
  git('-c', 'user.name=p', '-c', 'user.email=p@example.invalid', 'add', '.');
  git('-c', 'user.name=p', '-c', 'user.email=p@example.invalid', 'commit', '-q', '-m', 'one');

  const PREFIX = `p291${build}`;
  const IDS = hiddenAgentsBesides([]);
  const pre = hiddenAgentsPrecheck({ checkout, prefix: PREFIX, home: HOME, userPath: APP_PATH, standIns: [] });
  say(`${build}: hidden agents precheck: ${pre.ok ? 'ok' : 'REFUSED'}: ${pre.said}`);
  if (!pre.ok) refuse(`${build}: a hidden agent row would resolve (${pre.said})`);
  writeHiddenAgents(PROFILE, PREFIX, IDS);

  const tmux = (args) => spawnSync(TMUX, ['-L', SOCKET, ...args], { encoding: 'utf8', timeout: 15_000 });
  const panesShowing = (needle) => {
    const out = [];
    for (const line of String(tmux(['list-panes', '-a', '-F', '#{session_name}\t#{pane_id}']).stdout ?? '').split('\n')) {
      const [name, id] = line.trim().split('\t');
      if (!name || !id) continue;
      if (String(tmux(['capture-pane', '-p', '-t', id]).stdout ?? '').includes(needle)) out.push(name);
    }
    return out;
  };
  const clearPanes = () => {
    for (const id of String(tmux(['list-panes', '-a', '-F', '#{pane_id}']).stdout ?? '').split('\n').map((s) => s.trim()).filter(Boolean)) {
      tmux(['send-keys', '-t', id, 'C-u']);
      tmux(['send-keys', '-t', id, 'C-l']);
    }
  };

  const result = { build, checkout, arms: {}, rec: null, notes: [], agents: null, load: [load()] };
  const t = Date.now();
  await withElectron(
    {
      label: `p291 ${build}`,
      userDataDir: PROFILE,
      cwd: checkout,
      program: 'app',
      tmuxSocket: SOCKET,
      args: ['--remote-debugging-port=0', '--inspect=0', '--use-mock-keychain', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
      env: {
        HOME,
        ZDOTDIR: HOME,
        HISTFILE: '/dev/null',
        SHELL: '/bin/sh',
        PATH: APP_PATH,
        TERM_SESSION_ID: undefined,
        TERM_PROGRAM: undefined,
        ELECTRON_RENDERER_URL: undefined,
        GMUX_SHOT: undefined,
        NODE_OPTIONS: `--require=${PRELOAD}`,
        GMUX_TMUX_SOCKET: SOCKET,
        GMUX_PROBES: '1',
        GMUX_SPECSTORY_NO_CLOUD: '1',
        GMUX_SPECSTORY_HOME: HOME,
        GMUX_CONFIG_ROOT: join(PROFILE, 'gmux', 'config')
      },
      graceMs: 8_000,
      ceilingMs: 900_000
    },
    async (handle) => {
      let gone = false;
      handle.child.once('exit', () => {
        gone = true;
      });
      let cdp = null;
      let main = null;
      try {
        const targets = async () => {
          const port = Number(readFileSync(join(PROFILE, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
          return await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
        };
        const since = Date.now();
        while (cdp === null) {
          try {
            const picked = pickRendererTarget(await targets());
            if (picked.target?.webSocketDebuggerUrl) cdp = await wsConnect(picked.target.webSocketDebuggerUrl);
          } catch {
            /* not yet */
          }
          if (cdp === null) {
            if (gone) throw new Error('the app exited before its window appeared');
            if (Date.now() - since > 120_000) throw new Error('no window in 120 s');
            await sleep(300);
          }
        }
        for (let i = 0; ; i += 1) {
          if ((await cdpEval(cdp, "typeof window.__p293 === 'object' && window.gmux !== undefined", 5_000).catch(() => false)) === true) break;
          if (i > 200) throw new Error('the window never armed __p293 (GMUX_PROBES=1)');
          await sleep(300);
        }
        for (let i = 0; main === null; i += 1) {
          const m = /Debugger listening on (ws:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+)/i.exec(handle.text());
          if (m !== null) main = await wsConnect(m[1]);
          else if (i > 200) throw new Error("main's inspector never appeared");
          else await sleep(200);
        }
        const mev = async (expr) => {
          const r = await main.call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, 20_000);
          return r.result?.result?.value ?? r.result?.value ?? null;
        };
        await cdp.call('Runtime.enable').catch(() => null);
        await cdp.call('Emulation.setFocusEmulationEnabled', { enabled: true }, 5_000).catch(() => undefined);
        if ((await mev('typeof globalThis.__p291')) !== 'object') throw new Error("the main preload did not load (no globalThis.__p291 in main)");
        result.size = await mev('globalThis.__p291.size(1500, 950)');
        const list = JSON.parse(await cdpEval(cdp, AGENTS_LIST_EXPR, 120_000));
        const held = hiddenAgentsScanVerdict(list, IDS);
        const only = standInsOnlyVerdict(list, { standIns: [] });
        result.agents = { held: held.said, only: only.said, ok: held.ok && only.ok };
        say(`${build}: agents:list: ${held.said}; ${only.said}`);
        if (!held.ok || !only.ok) throw new Error(`an agent resolved: ${held.said}; ${only.said}`);
        await cdpEval(cdp, `window.__p293.addProject(${J(PROJECT)})`, 30_000);
        await cdpEval(cdp, `window.__p293.createSession(${J({ path: PROJECT, name: SESSION })})`, 30_000);
        await sleep(2500);
        await cdpEval(cdp, KIT, 5_000);

        const read = () => cdpEval(cdp, 'window.__p291kb.read()', 5_000);
        const kb = (expr) => cdpEval(cdp, `window.__p291kb.${expr}`, 5_000);
        const waitFor = async (test, ms = 5_000) => {
          const until = Date.now() + ms;
          let r = await read();
          while (!test(r) && Date.now() < until) {
            await sleep(50);
            r = await read();
          }
          return test(r) ? r : null;
        };
        const press = async (name) => {
          const [key, code, vk, modifiers] = KEYS[name];
          const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
          const down = name === 'enter' ? { type: 'keyDown', text: '\r', unmodifiedText: '\r', ...base } : { type: modifiers ? 'rawKeyDown' : 'keyDown', ...base };
          await cdp.call('Input.dispatchKeyEvent', down, 5_000);
          await cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base }, 5_000);
        };
        /** One press of `name`, `repeats` auto-repeats 40 ms apart (KeyboardEvent.repeat), then the release. */
        const holdKey = async (name, repeats) => {
          const [key, code, vk, modifiers] = KEYS[name];
          const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
          const type = modifiers ? 'rawKeyDown' : 'keyDown';
          await cdp.call('Input.dispatchKeyEvent', { type, ...base }, 5_000);
          for (let i = 0; i < repeats; i += 1) {
            await sleep(40);
            await cdp.call('Input.dispatchKeyEvent', { type, autoRepeat: true, ...base }, 5_000);
          }
          await cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base }, 5_000);
        };
        /** The Escape bytes the session's tty echoed (`^[`), by this file's own capture of its pane. */
        const escapesInSession = () => {
          const r = tmux(['capture-pane', '-p', '-t', `=${SESSION}:`]);
          if (r.status !== 0) return null;
          return String(r.stdout ?? '').split('^[').length - 1;
        };
        const typeText = async (text) => {
          for (const ch of text) {
            const code = /[a-z]/.test(ch) ? `Key${ch.toUpperCase()}` : `Digit${ch}`;
            const vk = ch.toUpperCase().charCodeAt(0);
            const base = { key: ch, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk };
            await cdp.call('Input.dispatchKeyEvent', { type: 'keyDown', text: ch, unmodifiedText: ch, ...base }, 5_000);
            await cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base }, 5_000);
          }
        };
        const clickAt = async (p) => {
          const base = { x: p.x, y: p.y, button: 'left', clickCount: 1 };
          await cdp.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y }, 5_000);
          await cdp.call('Input.dispatchMouseEvent', { type: 'mousePressed', ...base }, 5_000);
          await cdp.call('Input.dispatchMouseEvent', { type: 'mouseReleased', ...base }, 5_000);
        };
        const menu = (id) => mev(`globalThis.__p291.menuAction(${J(id)})`);
        const isPage = (r) => r.overview;

        // A neutral start: no layer, no fill, the keyboard in the terminal, every line cleared.
        const neutral = async () => {
          for (let i = 0; i < 4; i += 1) {
            const r = await read();
            if (!(r.sheet || r.overview || r.manager || r.quick || r.dialogs > 0)) break;
            await press('escape');
            await sleep(400);
          }
          if ((await read()).fill) {
            await press('fill');
            await sleep(400);
          }
          await mev('globalThis.__p291.closeOthers()');
          await kb('untag()');
          await kb('holdTerminal()');
          await sleep(200);
          clearPanes();
          await sleep(300);
        };
        /** Open the file through ⌘P, unfill it when it arrives filled, and put the keyboard in its text. */
        const openFile = async () => {
          await press('p');
          if ((await waitFor((r) => r.quick, 3_000)) === null) return 'Quick Open did not open';
          await typeText('p291notes');
          await sleep(900);
          await press('enter');
          if ((await waitFor((r) => r.monaco && !r.quick, 8_000)) === null) return 'the file did not open';
          await sleep(600);
          if ((await read()).fill) {
            await press('fill');
            if ((await waitFor((r) => !r.fill, 3_000)) === null) return 'the editor arrived filled and would not unfill';
          }
          const pt = await kb('monacoPoint()');
          if (pt === null) return 'no editor text to click';
          await clickAt(pt);
          await sleep(300);
          const r = await read();
          return r.region === 'editor' ? null : `the click left the keyboard in ${r.region}`;
        };
        const fill = async () => {
          await press('fill');
          if ((await waitFor((r) => r.fill, 3_000)) === null) return 'the editor did not fill';
          await sleep(300);
          return null;
        };
        const openPage = async () => {
          await press('catch');
          if ((await waitFor(isPage, 5_000)) === null) return 'the page did not open';
          await sleep(400);
          return null;
        };
        const openSheet = async () => {
          await press('slash');
          if ((await waitFor((r) => r.sheet && r.region === 'sheet', 4_000)) === null) return 'the sheet did not open with the keyboard in it';
          return null;
        };
        /** Arm, run the closing gesture, wait 500 ms, read. */
        const closing = async (gesture, mark = false) => {
          await kb(`arm(${mark ? 'true' : 'false'})`);
          await gesture();
          await sleep(500);
          return await kb('collect()');
        };
        /** Type the arm's string with real keys and look for it in every pane and in the file. */
        const typeAndLook = async (b, id) => {
          b.needle = `p291${build}${id.toLowerCase()}`;
          await typeText(b.needle);
          await sleep(700);
          b.typed = panesShowing(b.needle);
          const buf = await kb('buffer()').catch(() => null);
          b.inBuffer = typeof buf === 'string' && buf.includes(b.needle);
          if (b.inBuffer) {
            await press('escape');
            await sleep(200);
            const pt = await kb('monacoPoint()');
            if (pt !== null) await clickAt(pt);
            await sleep(200);
            await press('save');
            await sleep(900);
          }
        };

        const DRIVE = {
          K1: async (b) => (await openFile()) ?? ((await kb('holdTerminal()')) ? (b.final = await closing(() => press('e')), null) : 'the terminal would not take the keyboard'),
          K2: async (b) => (await openFile()) ?? ((b.final = await closing(() => menu('toggle-editor'), true)), null),
          K3: async (b) => (await openFile()) ?? ((b.final = await closing(() => press('escape'))), null),
          K4: async (b) => (await openFile()) ?? ((b.final = await closing(() => press('w'))), null),
          K5: async (b) => {
            const bad = (await openFile()) ?? (await fill());
            if (bad) return bad;
            await press('escape');
            await sleep(500);
            b.between = await read();
            b.final = await closing(() => press('escape'));
            return null;
          },
          K6: async (b) => (await openFile()) ?? (await fill()) ?? ((b.final = await closing(() => press('fill'))), null),
          N1: async (b) => (await openFile()) ?? (await fill()) ?? ((b.final = await closing(() => press('e'))), null),
          N2: async (b) => {
            await press('p');
            if ((await waitFor((r) => r.quick, 3_000)) === null) return 'Quick Open did not open';
            await sleep(300);
            b.final = await closing(() => press('escape'));
            return null;
          },
          N3: async (b) => {
            await press('symbol');
            await sleep(800);
            b.opened = await read();
            b.final = await closing(() => press('escape'));
            return null;
          },
          N4: async (b) => {
            const bad = await openFile();
            if (bad) return bad;
            const pt = await kb('tabClosePoint()');
            if (pt === null) return 'no close button on the tab';
            b.final = await closing(() => clickAt(pt));
            return null;
          },
          K7: async (b) => (await openPage()) ?? ((b.final = await closing(() => press('escape'))), null),
          K8: async (b) => {
            await cdpEval(cdp, "window.__p293.open('managed')", 20_000);
            if ((await waitFor((r) => r.manager, 4_000)) === null) return 'the session manager did not open';
            await sleep(400);
            b.final = await closing(() => press('escape'));
            return null;
          },
          K9: async (b) => {
            await press('focusmode');
            await sleep(900);
            b.between = await read();
            b.final = await closing(() => press('focusmode'));
            await sleep(400);
            return null;
          },
          S3: async (b) => (await openSheet()) ?? ((b.final = await closing(() => press('escape'))), null),
          S4: async (b) => (await openSheet()) ?? ((b.final = await closing(() => press('slash'))), null),
          S5: async (b) => {
            const bad = await openSheet();
            if (bad) return bad;
            const pt = await kb('scrimPoint()');
            if (pt === null) return 'no scrim to click';
            b.final = await closing(() => clickAt(pt));
            return null;
          },
          S6: async (b) => {
            const bad = (await openPage()) ?? (await kept(b)) ?? (await openSheet());
            if (bad) return bad;
            b.steps.mid = await closing(() => press('escape'));
            b.final = await closing(() => press('escape'));
            return null;
          },
          S7: async (b) => {
            tmux(['send-keys', '-t', `=${SESSION}:`, '-l', 'cat -v']);
            tmux(['send-keys', '-t', `=${SESSION}:`, 'Enter']);
            await sleep(700);
            if (!(await kb('holdTerminal()'))) return 'the terminal would not take the keyboard';
            const bad = await openSheet();
            if (bad) return bad;
            b.final = await closing(() => holdKey('escape', 12));
            b.esc = escapesInSession();
            tmux(['send-keys', '-t', `=${SESSION}:`, 'C-c']);
            await sleep(500);
            return typeof b.esc === 'number' ? null : 'the session could not be read for its Escape bytes';
          },
          S8: async (b) => {
            const bad = (await openFile()) ?? (await fill()) ?? (await openSheet());
            if (bad) return bad;
            b.final = await closing(() => holdKey('escape', 12));
            return null;
          },
          S1: async (b) => sheetOverPage(b, () => press('catch'), false),
          S2: async (b) => sheetOverPage(b, () => menu('show-overview'), true),
          F1: async (b) => {
            const bad = await openFile();
            if (bad) return bad;
            if (!(await kb('holdTerminal()'))) return 'the terminal would not take the keyboard';
            await sleep(200);
            b.heldBefore = await kb('tag()');
            const nofill = await fill();
            if (nofill) return nofill;
            b.filled = await read();
            b.final = await closing(() => press('e'));
            return null;
          },
          F2: async (b) => {
            const bad = (await openFile()) ?? (await fill());
            if (bad) return bad;
            const pt = await kb('tabPoint()');
            if (pt === null) return 'no tab to click';
            await clickAt(pt);
            await sleep(300);
            b.before = await read();
            b.final = await closing(() => press('e'));
            return null;
          },
          F4: async (b) => (await openFile()) ?? (await fill()) ?? ((b.final = await closing(() => menu('toggle-editor'), true)), null),
          F3: async (b) => (await openFile()) ?? (await fill()) ?? ((b.final = await closing(() => press('w'))), null),
          F5: async (b) => (await openFile()) ?? (await fill()) ?? ((b.final = await closing(() => menu('close-editor-tab'), true)), null)
        };
        /** Where the keyboard was on the page when ⌘/ was pressed (the place the sheet's close gives it back to); printed, never graded. */
        async function kept(b) {
          b.beforeSheet = (await read()).region;
          return null;
        }
        /** S1 and S2: the page, the sheet over it, Catch Me Up again, then Escape (twice when the page stayed). */
        async function sheetOverPage(b, second, isMenu) {
          const bad = (await openPage()) ?? (await kept(b)) ?? (await openSheet());
          if (bad) return bad;
          if (isMenu) await menu('show-overview');
          else await second();
          await sleep(600);
          const r = await read();
          b.steps.afterChord = { region: r.region, active: r.active, overview: r.overview, sheet: r.sheet };
          b.steps.esc1 = await closing(() => press('escape'));
          if (b.steps.esc1.overview || b.steps.esc1.region === 'layer') b.final = await closing(() => press('escape'));
          else b.final = b.steps.esc1;
          return null;
        }

        for (const a of RUN_ARMS) {
          const b = { unread: null, steps: {}, final: null, typed: [], inBuffer: false };
          result.arms[a.id] = b;
          try {
            await neutral();
            b.start = await read();
            if (b.start.region !== 'terminal') b.unread = `the arm could not start with the keyboard in the terminal (${b.start.region})`;
            else {
              const why = await DRIVE[a.id](b);
              if (typeof why === 'string') b.unread = why;
              else if (b.final === null) b.unread = 'no final reading was taken';
              else await typeAndLook(b, a.id);
            }
          } catch (err) {
            b.unread = `the drive threw: ${String(err?.message ?? err)}`;
          }
          const f = b.final;
          say(`${build} ${a.id} (${a.door}): ${b.unread !== null ? `UNREADABLE here: ${b.unread}` : `keyboard ${f.region} (${f.active}), first focusin ${f.focusMs === null ? 'none' : `${String(f.focusMs)} ms`}, ${String(f.samples)} samples, typed into ${J(b.typed)}${b.inBuffer ? ' and the file' : ''}${typeof b.esc === 'number' ? `, ${String(b.esc)} Escape bytes in the session` : ''}${f?.fill === true ? ', the editor filling' : ''}${b.beforeSheet !== undefined ? `; on the page before ⌘/ the keyboard was in ${b.beforeSheet}` : ''}${Object.keys(b.steps).length > 0 ? `; steps ${J(Object.fromEntries(Object.entries(b.steps).map(([k, v]) => [k, { region: v.region, overview: v.overview, sheet: v.sheet, focusMs: v.focusMs }])))}` : ''}`}`);
        }
        result.rec = JSON.parse((await mev('globalThis.__p291.read()')) ?? 'null');
        say(`${build}: main counted ${String(result.rec?.shows)} show (each as showInactive), ${String(result.rec?.focuses)} focus, ${String(result.rec?.moveTop)} moveTop, ${String(result.rec?.appFocus)} app.focus (each did nothing), ${String(result.rec?.popups)} native popups (none opened)`);
      } finally {
        try {
          cdp?.close();
        } catch {
          /* gone */
        }
        try {
          main?.close();
        } catch {
          /* gone */
        }
      }
    }
  );
  result.ms = Date.now() - t;
  result.load.push(load());
  const ps = spawnSync('/bin/ps', ['-Ao', 'pid=,command='], { encoding: 'utf8', timeout: 15_000 });
  result.electronsLeft = String(ps.stdout ?? '').split('\n').filter((l) => l.includes(PROFILE)).length;
  say(`${build}: the launch took ${(result.ms / 1000).toFixed(1)} s at load ${result.load.join(' → ')}; ${String(result.electronsLeft)} processes naming its profile left`);
  return result;
}

// THE RUN ITSELF: the parent first, then HEAD, one at a time.
const report = { socket: SOCKET, builds: {}, arms: {}, verdicts: {}, findings: [], historyBefore: HISTORY_BEFORE, load: [load()] };
let code = 2;
try {
  say(`builds ${BUILDS.join(' then ')}, arms ${RUN_ARMS.map((a) => a.id).join(' ')}, load ${load()}, history ${HISTORY_BEFORE}`);
  report.builds.parent = await readBuild('parent', resolve(PARENT));
  if (BUILDS.includes('head')) report.builds.head = await readBuild('head', ROOT);
} catch (err) {
  report.error = String(err?.message ?? err);
  say(`the run threw: ${report.error}`);
} finally {
  const tm = join(resolve(BUILDS.includes('head') ? ROOT : PARENT), 'build', 'vendor', 'tmux', 'bin', 'tmux');
  const ls = spawnSync(tm, ['-L', SOCKET, 'list-sessions'], { encoding: 'utf8', timeout: 15_000 });
  report.serversLeft = ls.status === 0 ? 1 : 0;
  report.historyAfter = historyStat();
  report.load.push(load());
}

// Grade.
const states = [];
for (const a of RUN_ARMS) {
  const reading = { parent: report.builds.parent?.arms?.[a.id] ?? null, head: report.builds.head?.arms?.[a.id] ?? null };
  report.arms[a.id] = reading;
  for (const [build, b] of Object.entries(reading)) {
    if (b === null || b.final === null || b.final === undefined) continue;
    for (const [step, s] of [...Object.entries(b.steps ?? {}), ['final', b.final]]) {
      const f = samplesFinding(a.id, build, step, s);
      if (f !== null) report.findings.push(f);
    }
  }
  if (PARENT_ONLY) {
    const p = columnProblem(reading.parent, a.parent);
    report.verdicts[a.id] = { state: p === null ? 'shown' : 'unreadable', why: p };
    states.push(p === null ? 'shown' : 'unreadable');
    say(`PARENT ${a.id} (${a.door}, ${a.kind}): ${p === null ? `read its column (${REGION_WORDS[a.parent.final]}, typed ${TYPED[a.parent.typed].words})${a.kind === 'fix' ? ': the defect shown at the parent' : ''}` : `UNREADABLE: ${p}`}`);
  } else {
    const v = verdictOf(a.id, reading);
    report.verdicts[a.id] = v;
    states.push(v.state);
    say(`${a.id} (${a.door}): ${v.state.toUpperCase()}${v.state === 'fail' ? ` on ${J(v.failed)}` : v.state === 'unreadable' ? `: ${String(v.why)}` : ''}`);
  }
}
{
  const builds = Object.fromEntries(
    Object.entries(report.builds).map(([k, r]) => [k, { popups: r.rec?.popups ?? -1, focuses: r.rec?.focuses ?? -1, moveTop: r.rec?.moveTop ?? -1, appFocus: r.rec?.appFocus ?? -1, electronsLeft: r.electronsLeft ?? -1 }])
  );
  const run = { builds, serversLeft: report.serversLeft, history: { before: report.historyBefore, after: report.historyAfter } };
  report.arms.RUN = run;
  const v = verdictOf('RUN', run);
  report.verdicts.RUN = v;
  states.push(PARENT_ONLY ? (v.state === 'pass' ? 'shown' : 'unreadable') : v.state);
  say(`RUN: ${v.state.toUpperCase()}${v.state === 'fail' ? ` on ${J(v.failed)}` : v.state === 'unreadable' ? `: ${String(v.why)}` : ''}`);
}
for (const f of report.findings) say(`FINDING (not a verdict): ${f}`);
if (report.error !== undefined) states.push('unreadable');
code = exitOf(states, PARENT_ONLY);
const OUT = join(OUT_DIR, `probe-p291${PARENT_ONLY ? '-parent' : ''}.json`);
writeFileSync(OUT, `${J(report, null, 2)}\n`, 'utf8');
say(`wrote ${OUT}; history ${report.historyBefore} → ${String(report.historyAfter)}; load ${report.load.join(' → ')}; ${PARENT_ONLY ? 'THE PARENT MEASUREMENT ALONE, no verdict on HEAD; ' : ''}exit ${String(code)}`);
process.exit(code);
