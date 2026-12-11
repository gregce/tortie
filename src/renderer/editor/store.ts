/**
 * gmux editor store (zustand) — tabs, modes, dirty state, save.
 *
 * Owned by the editor stream (src/renderer/editor/**). Subscribes to the
 * canonical open-file bus (src/renderer/state/open-file.ts): SCM rows and
 * tree rows emit OpenFileRequests; this store turns them into tabs.
 *
 * S5 rules implemented here:
 *  - modified files open as DIFF vs HEAD by default (`mode: 'diff'`,
 *    rendered read-only by PierreDiff since Phase 11), untracked/clean open
 *    plain (`mode: 'file'`, Monaco), .md opens rendered (`mode: 'preview'`).
 *    PHASE 382.2: the same rule for a file on another machine or in a shared
 *    project, but for a machine's markdown, which lands in File (D9); such a
 *    tab keeps Diff one press away (`canDiff`)
 *  - single preview tab (italic) reused until the file is edited or the row
 *    is opened for keeps; everything else ACCUMULATES (Phase 12 item 5)
 *  - max 10 tabs, LRU-evicting clean, non-active tabs
 *  - ⌘S saves via fs:writeFile; dirty dot until saved
 *  - §6.12 file-deleted-under-tab state (read-only + banner)
 *  - Phase 14: a request carrying an `OpenFileSelection` is a NAVIGATION —
 *    it forces File mode (the only surface with lines on it), it lands on
 *    RE-open of an already-open tab and not just on first open, and it hands
 *    MonacoHost a `pendingSelection` to reveal + select + flash exactly once
 *
 * TAB IDENTITY (`tab.id`, not `tab.path`). Every action, the Monaco model
 * registry and the view-state registry are keyed by `id`. For a worktree tab
 * `id` is the absolute path; for a HISTORY tab it is `${sha}:${relPath}`, so
 * the same file seen at two commits is two tabs, neither of which shares (or
 * disposes) the live file's buffer. The rule itself is ./tab-identity.
 *
 * THREE KINDS OF TAB (Phase 12 integration, DESIGN-SPEC S5C; the third added
 * by Phase 73):
 *  - worktree (`commit === null`) — LEFT is HEAD (`git:showHead`), RIGHT is
 *    the live buffer; editable, refreshed by the git watcher.
 *  - history  (`commit !== null`) — LEFT and RIGHT both come from
 *    `git:commitFileDiff` (`<sha>^ → <sha>`); IMMUTABLE, so it never reads
 *    the worktree, never saves, and the watcher skips it.
 *  - review   (`remote !== undefined`, Phase 73) — LEFT and RIGHT both come
 *    from `machines:reviewFile`, which reads them on ANOTHER COMPUTER. It is
 *    immutable for the same three reasons as history plus one more: the file
 *    is not on this Mac, so a save could only ever write over a different
 *    file. Its identity carries the machine id, so the same path on two
 *    machines is two tabs. (Phases 101 and 336 made a file inside a project
 *    open on a confirmed machine an edit surface, saved over there; a shared
 *    project's file never is.) PHASE 382.2: it LANDS by the request's mode
 *    and the file's kind, as a worktree tab does, and always offers Diff,
 *    because the one read brought both sides.
 * `origRelPath` is the path the LEFT side lives at, which differs from
 * `relPath` for a rename. Without it a renamed file diffs against nothing at
 * its new path and renders as a whole-file addition (Phase 11 carried
 * finding (a)) — that is why it is a first-class field and not a detail of
 * either loader.
 *
 * WHAT LIVES ELSEWHERE. This file is the state machine over the tab LIST.
 * Loading, saving and watcher refresh are ./tab-io; identity and left-path
 * are ./tab-identity; the strip's chrome is ./EditorTabs. They were one
 * 770-line file until the Phase-12 cohesion pass.
 *
 * PHASE 260 — TABS FOLLOW THE PROJECT (issue 19, research 119). THE INTERFACE,
 * written here so the strip, the panel and the projects slice wire to it
 * without guessing.
 *
 * STATE
 *   projectId            the project whose tabs are on screen, null before a
 *                        project is active. Moved ONLY by `switchProject`.
 *   tabs                 EVERY open tab of EVERY project. Never draw it raw.
 *   activeId, panelOpen  the CURRENT project's, mirrored from the two maps
 *                        below so every existing reader keeps working.
 *   activeIdByProject    per-project memory of the tab on screen
 *   panelOpenByProject   per-project memory of the panel's open state
 *                        (`sidebarViewByProject` in ../state/chrome-slice is
 *                        the pattern; these are in memory only, because tabs
 *                        are, research 119 §1)
 *
 * READ THE VISIBLE SET, never `tabs` (research 119 §4):
 *   visibleTabsOf(tabs, projectId)   pure; the tab menu's counts use it
 *   useVisibleTabs()                 the hook, shallow compared, so a patch to
 *                                    a hidden tab does not redraw the strip
 *   visibleTabs()                    the same off getState()
 *
 * ACTIONS
 *   switchProject(projectId)    swaps activeId and panelOpen from the maps and
 *                               DISPOSES NOTHING. `init()` subscribes it to the
 *                               app store's `activeProjectId`, so a switch by
 *                               any path — a project tab click, ⌘1..9,
 *                               closeProject's fallback — reaches it without
 *                               a caller; calling it again is a no-op.
 *   closeProjectTabs(projectId, onClosed)
 *                               closes that project's tabs through closeMany's
 *                               dirty prompt and calls onClosed once the last
 *                               one is gone, never after a Cancel. The ONE
 *                               place a project's tabs are closed because of
 *                               the project, and it is for a project being
 *                               CLOSED (research 119 §5.2). projects-slice's
 *                               closeProject reaches it through the shell seam
 *                               (state/shell-ops.ts) and removes the project
 *                               from inside onClosed.
 *
 * DEPS, read off the app store this file already imports for the dirty-close
 * confirm: `projects` and `activeProjectId` decide a new tab's `projectId`
 * (§5.1, asked of the FILE's path and never of the request's `repoPath`,
 * which a terminal link fills with the pane's project), and
 * `setActiveProject` is called when a tab of ANOTHER project is opened or
 * activated, so the person sees the file they clicked. A tab's project moves
 * after the open in exactly two cases, neither of which disposes anything:
 * the file's own folder becomes a project and the file is opened from it
 * (`rehome`), and a tab of no project meets the first active project
 * (`switchProject`).
 *
 * THE ONE HARD RULE: hiding is a filter and never a close. No forceCloseTab,
 * no preview-slot reuse and no MAX_TABS eviction ever reaches a hidden
 * project's tab (§2, §3). The preview slot and the cap are per project.
 *
 * AND THE CAP IS ASKED ON THE OPEN PATH ONLY. `rehome` moves a tab onto
 * another project's strip without asking `MAX_TABS`, and `switchProject`
 * hands EVERY tab of no project to the first active one the same way, so a
 * strip can hold more than ten. It was true at Phase 260's parent as well as
 * at its HEAD, and Phase 261 stated it rather than fixing it: the two movers
 * dispose nothing, and evicting somebody's tab as a side effect of a project
 * being ADDED is a worse answer than a strip that is over.
 *
 * PHASE 261 CORRECTED THIS PARAGRAPH TWICE, and the second correction is the
 * reason it is worth reading. The first version said "eleven, until the next
 * open there evicts it back down to ten" and both halves were false. The fix
 * round's replacement kept one of them: it called eleven `rehome`'s CEILING,
 * which is the same mistake in a smaller place, a number that is really an
 * increment stated as a bound. Every number below is measured by driving this
 * store in `__tests__/p261-strip-high-water.test.ts` rather than by reading it:
 *
 *   NEITHER MOVER HAS A CEILING. `rehome` moves one tab and never asks the
 *   cap, so it adds one PER MOVE: a strip at ten reads 11 after one rehome and
 *   12 after a second. `switchProject` adopts the WHOLE null strip in one go,
 *   so what it leaves is whatever the destination held plus whatever that
 *   strip held: five own tabs and eight adopted reads 13, and a second
 *   leave-and-adopt cycle reads 21. What bounds a strip is how many moves land
 *   on it and how big the adopted strip was, and neither is a number this file
 *   can state.
 *
 *   the next open does not bring it down. The eviction below removes EXACTLY
 *   ONE tab for the one it just pushed, so an over-cap strip stays where it is:
 *   measured at 11, 11, 11 across two further opens after a rehome, and at 21,
 *   21, 21, 21 across four after two adopt cycles. The high-water mark is where
 *   the strip lives until a person closes something.
 *
 * A strip that DRAINED would have to evict more than it adds, which is the
 * same "close somebody's tab because a project moved" this paragraph refuses,
 * so the limit is stated at its real size rather than made smaller by a
 * sentence.
 *
 * PHASE 378 (build/p378/SPEC.md D32). A request naming a project another Mac
 * SHARED (`remote.machineId` begins `share:`) opens nothing: that Mac's door
 * lets this one read sessions and never files, so no tab is made and nothing
 * is read for it. `openFromRequest` asks it FIRST, before the request is
 * even remembered.
 */

import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { isImagePath, isSvgPath } from '@shared/image-types';
import { isSharedMachineId } from '@shared/shared-projects';
import { sharedReadsNothing, useSharedPlaces } from '../sharing/place';
import {
  isLocalTarget,
  sameTarget,
  targetOfProject
} from '@shared/workspace-target';
import { useApp } from '../state/store';
import { onOpenFile } from '../state/open-file';
import { onRepoChanged } from '../state/repo-changed';
import type { OpenFileRequest } from '../state/open-file';
import { disposeModels, dropViewState, getWorkingModel } from './monaco-loader';
import { forgetRewindJournal } from './redline-journal';
import type { EditorMode, EditorTab } from './tab-types';
import { NO_BASELINE, nextBaseline } from './baseline';
import {
  ARCH_MAP_TAB_NAME,
  DIAGNOSTICS_TAB_NAME,
  fileInRepo,
  leftPathFor,
  remoteCommitTabId,
  remoteTabId,
  tabIdFor
} from './tab-identity';
import { compareTabName } from './save-sentences';
import { createTabIo } from './tab-io';
// PHASE 268. The auto-save timer, its skip list and its conflict stop. This
// store is where it is BUILT and where every one of its four hooks is called,
// because this store already owns the patch funnel, the dirty edge and every
// dispose site — the three things a timer has to agree with.
import { createAutoSave } from './auto-save';
// PHASE 334. The floor on a return's re-read, and the Redline view's
// remembered place, which goes with the tab at every site a tab is dropped.
import { createRereadFloor, REREAD_FLOOR_MS } from './reread-on-return';
import { forgetRedlineScroll } from './redline-scroll';
// PHASE 347. The window's half of the open file watch (issue 33).
import { startOpenFileWatch } from './open-file-watch';
import { remoteTabWriteFolder, tabIsReadOnly } from './tab-readonly';
import type { AutoSaveStopWhy } from './auto-save';
import { useSettingsStore } from '../settings/settings-store';
// Direct module import, not the ./markdown barrel: the barrel re-exports the
// preview component, whose skeleton comes from MonacoHost, which imports this
// store — a cycle for the sake of one predicate.
import { isMarkdownPath } from './markdown/markdown-path';
// Phase 20.5: the eligibility gate for a rendered page, shared with main's
// `gmux-preview:` handler so the tab and the handler cannot disagree.
import { canPreviewPath } from '@shared/preview-types';
import { baseName } from './paths';
import { gmuxBridge } from '../bridge';
import {
  readDiffBackgrounds,
  readInlineDiffMode,
  writeDiffBackgrounds,
  writeInlineDiffMode
} from '../pierre/diff-view-prefs';
import type { LineDiffTypes } from '@pierre/diffs';

// The tab vocabulary lives in ./tab-types (Phase 42 stage 8) so ./tab-io can
// name an EditorTab without importing this store. Re-exported here because
// this module is the tab surface every other file already imports from.
export type { EditorMode, EditorTab } from './tab-types';

/** The three views a markdown tab toggles between, in control order. */
export const MARKDOWN_MODES: readonly EditorMode[] = ['preview', 'file', 'split'];

/**
 * VS Code's opt-in limit. Its shipped default is unlimited, but this editor
 * is a side panel next to live terminals: past ten the strip is a scroll
 * exercise, and each tab holds a Monaco model. Dirty tabs are never evicted.
 */
const MAX_TABS = 10;

/**
 * Re-opening the same file inside this window counts as a double-click and
 * pins the tab. Emitters that send `preview: false` explicitly (a row's
 * double-click or ↩) do not depend on it; this is what makes a double-click
 * pin even from a plain-click emitter. macOS's own double-click interval is
 * 500 ms at the slider's midpoint.
 */
const DOUBLE_OPEN_MS = 500;

const LS_MINIMAP = 'gmux.minimap';
const LS_MARKDOWN_MODE = 'gmux.markdownMode';
const LS_DIFF_SPLIT = 'gmux.diffSideBySide';

/**
 * PHASE 260. The map key for "no project was active", so a tab opened before
 * any project exists still has a strip to be drawn in and a place to be
 * remembered.
 */
const NO_PROJECT_KEY = '';
const keyOf = (projectId: string | null): string => projectId ?? NO_PROJECT_KEY;

/**
 * PHASE 260. The tabs one project's strip draws: the ones that belong to it.
 * Pure, so the tab menu's counts and a test can ask it without a hook. A tab
 * with no `projectId` at all (a fixture built before this phase) reads as
 * null, which is the "no project active" strip.
 */
export function visibleTabsOf(
  tabs: readonly EditorTab[],
  projectId: string | null
): EditorTab[] {
  return tabs.filter((t) => (t.projectId ?? null) === projectId);
}

interface EditorState {
  tabs: EditorTab[];
  activeId: string | null;
  /** Panel visible (tabs survive a hidden panel; ⌘E/Esc toggle). */
  panelOpen: boolean;
  /**
   * PHASE 260. The project whose tabs are on screen. `activeId` and
   * `panelOpen` above are THIS project's, and are mirrored into the two maps
   * below on every write so a switch away and back finds them.
   */
  projectId: string | null;
  activeIdByProject: Record<string, string | null>;
  panelOpenByProject: Record<string, boolean>;
  /** Last open request — ⌘E reopens it when every tab was closed. */
  lastRequest: OpenFileRequest | null;
  /**
   * PHASE 260, committer's round. The project `lastRequest` LANDED in: the
   * tab's project at the moment the request was handled, a rehome included,
   * and the adopting project once a null-strip tab has joined one. ⌘E asks
   * THIS rather than `projectOf(lastRequest)`, because `projectOf` answers
   * where the request would land NOW, and for a file outside every root its
   * fallback clause is the CURRENT project: at 721b35c6 a global CLAUDE.md
   * opened from alpha, then ⌘E in bravo with no tabs, passed the guard, found
   * the hidden alpha tab and moved the app to alpha under a gesture that only
   * asked for the panel.
   */
  lastRequestProjectId: string | null;
  /** Monaco chunk failed to load (retryable; blocks File mode only —
   *  Diff mode renders via @pierre/diffs without Monaco). */
  monacoError: string | null;
  /** Minimap / preview scroll ruler, app-wide (persisted). */
  minimapEnabled: boolean;
  /**
   * Prefer the two-column diff (persisted, app-wide). The panel still forces
   * one column when it is too narrow for two — this is a preference, not an
   * override of what fits.
   */
  diffSideBySide: boolean;
  /**
   * How much of a changed line is picked out inside the row, and whether the
   * full-width change colour is painted (Phase 185, persisted, app-wide). Both
   * are read back from ../pierre/diff-view-prefs, which owns the keys
   * because the highlight pool needs the mode before this store exists.
   */
  diffInlineMode: LineDiffTypes;
  diffBackgrounds: boolean;

  init(): void;
  openFromRequest(req: OpenFileRequest): void;
  activate(id: string): void;
  /** Close with a Save / Don't Save / Cancel prompt when dirty. */
  closeTab(id: string): void;
  forceCloseTab(id: string): void;
  closeActive(): void;
  closeOthers(id: string): void;
  closeToRight(id: string): void;
  closeSaved(): void;
  closeAll(): void;
  /** Left/right through the strip. */
  cycleTab(delta: 1 | -1): void;
  /** ⌃Tab: through the most-recently-used order WITHOUT restamping it. */
  cycleMru(delta: 1 | -1): void;
  /** Release of the ⌃Tab modifier — the landed tab becomes most recent. */
  commitMru(): void;
  setMode(id: string, mode: EditorMode): void;
  /** Preview → permanent (first edit, double-click, or an explicit open). */
  pin(id: string): void;
  /**
   * PHASE 238. The person accepted, so this tab's shadow baseline becomes
   * `contents` and its generation moves (./baseline nextBaseline). NOTHING IS
   * WRITTEN TO DISK on this path — research 83 B.5 measured the file's md5
   * unchanged across a per-phrase accept — so this is the whole of what an
   * accept costs.
   *
   * IT PINS THE TAB, and that is a correctness step rather than a courtesy.
   * A redline opened the ordinary way, being ONE single click on an Explorer
   * row, is the PREVIEW tab, and the next single click on any other file
   * replaces that tab object and destroys the baseline with it. The Phase 238
   * measure step drove it in the running app both ways in one session: with
   * the tab unpinned an accept of 8 changes survived 0 of them, and the
   * identical click with the tab pinned survived all 8. So an accept pins
   * what it was made on, the way a first edit does.
   */
  acceptBaseline(id: string, contents: string, at: number): void;
  /**
   * THE BYTES A CONFIRMED WRITE PUT ON DISK (2026-09-16). A rewind or an undo
   * wrote this file through the one guarded door and knows exactly what it
   * wrote, so the tab adopts those bytes and redraws in the same tick instead
   * of waiting for the file watcher's next round trip. `was` is what the plan
   * read, and the adoption refuses when the tab has moved since — a keystroke
   * or a save — because then the watcher is the honest reader. ./tab-io's
   * `adoptWritten` holds both refusals.
   *
   * PHASE 290. And a tab the adoption left holding anything but `contents`
   * OWES A READ (`rewindOwesRead`), which this action marks.
   */
  adoptWritten(id: string, contents: string, was: string): void;
  /**
   * PHASE 282.2. READ THIS REPOSITORY'S OPEN TABS AGAIN, NOW. It is the walk
   * the watcher's tick makes (`init` below), asked for by the one caller that
   * knows a tick is owed and will not come: ./RedlineDocument, when a tab goes
   * clean under a landed rewind hold. That rewind's own tick was spent while
   * the tab was dirty, the walk skips a dirty tab by rule, and on a paused
   * agent nothing else in the repository changes, so the hold stood and every
   * ⌥↩ said "still being rewound" while nothing was. It hands over no bytes
   * and takes no tab id: it is ./tab-io's `refreshRepo`, serializer, clean
   * test, rules 22 and 26 and all, and a second call joins the queued walk.
   *
   * PHASE 290. Two more callers, both asking the TAB's mark
   * (`rewindOwesRead`) rather than a mount's holds: `markDirty`'s clean edge
   * below, and a Redline mount over a clean tab that owes the read.
   */
  rereadRepo(repoPath: string): void;
  /**
   * PHASE 334. A person came back to this tab: it came on screen by their
   * choice, or its editor took focus from outside. Read its repository again
   * through `rereadRepo`, at most once per `REREAD_FLOOR_MS` per repository,
   * and never for a tab the walk does not read or for a raster image.
   */
  rereadOnReturn(id: string): void;
  /**
   * MonacoHost calls this after it has revealed, selected and flashed the
   * range — a landing happens once per request, never again on the next
   * re-render or mode toggle.
   */
  clearPendingSelection(id: string): void;
  markDirty(id: string, dirty: boolean): void;
  /**
   * PHASE 268. The editor widget lost focus — the `onFocusChange` mode's one
   * trigger, called from MonacoHost's `onDidBlurEditorWidget`.
   *
   * STATED LIMIT: a dirty tab that never held focus is never saved this way,
   * because it cannot lose focus it never had. That is VS Code's behaviour
   * too, and `afterDelay` is the mode for that case.
   */
  autoSaveOnBlur(id: string): void;
  /**
   * PHASE 268. Has auto save STOPPED for this tab, and why? A reader, and the
   * only way anything outside ./auto-save can see the record. Read by the
   * Phase 268 probe and by nothing in the shipped UI: the stop already said
   * its one sentence, and a second surface saying it again is the toast a
   * second this phase refuses.
   */
  autoSaveStopFor(id: string): AutoSaveStopWhy | undefined;
  /** PHASE 268. Has auto save WRITTEN this tab? The eviction filter's term. */
  autoSaveTouched(id: string): boolean;
  save(): Promise<void>;
  setMinimapEnabled(on: boolean): void;
  setDiffSideBySide(on: boolean): void;
  setDiffInlineMode(mode: LineDiffTypes): void;
  setDiffBackgrounds(on: boolean): void;
  hidePanel(): void;
  /** ⌘E — show if hidden (reopening the last file if none), else hide. */
  togglePanel(): void;
  setMonacoError(message: string | null): void;

  activeTab(): EditorTab | null;
  /** PHASE 260. The current project's tabs — see `visibleTabsOf`. */
  visibleTabs(): EditorTab[];
  /**
   * PHASE 260. Show `projectId`'s tabs: its remembered active tab and panel
   * state come back from the maps, the outgoing project's are remembered, and
   * NOTHING IS DISPOSED. No-op when that project is already on screen.
   */
  switchProject(projectId: string | null): void;
  /**
   * PHASE 260. Close every tab of one project through the dirty prompt, for a
   * project being closed (research 119 §5.2). Works on a hidden project: a
   * hidden tab's close never moves the tab on screen. `onClosed` runs once
   * every tab is gone, at once when there were none, and never after a
   * Cancel or a failed save. The dirty tabs are asked about BEFORE any clean
   * tab is closed, so a Cancel keeps every tab of the project.
   */
  closeProjectTabs(projectId: string | null, onClosed?: () => void): void;
}

function readMinimapPref(): boolean {
  try {
    return localStorage.getItem(LS_MINIMAP) === '1';
  } catch {
    return false;
  }
}

/** Two columns when they fit, unless the user turned that off. */
function readDiffSideBySidePref(): boolean {
  try {
    return localStorage.getItem(LS_DIFF_SPLIT) !== '0';
  } catch {
    return true;
  }
}

/** Default view for a newly opened .md tab: the last one the user picked. */
function readMarkdownMode(): EditorMode {
  try {
    const raw = localStorage.getItem(LS_MARKDOWN_MODE);
    return MARKDOWN_MODES.includes(raw as EditorMode)
      ? (raw as EditorMode)
      : 'preview';
  } catch {
    return 'preview';
  }
}

/**
 * Rule (a) of research 19 §2.6, asked as a question about the SURFACE: can a
 * line number mean anything here?
 *
 * Diff (@pierre/diffs), rendered markdown and the image viewer are all
 * line-less — there is nowhere on any of them to put line 412 — so a request
 * that carries a selection is forced into File mode. `canDiff` is untouched,
 * so the mode chip still offers the diff one click away.
 *
 * The exception is a RASTER image: there is no text under it at all, and
 * forcing File mode would push a binary file through the text reader and
 * replace the picture with "binary file — there is no text diff to show".
 * Those keep the image viewer and ignore the selection. (An SVG is text, so
 * it lands in Source like any other file.)
 */
function landsInText(image: boolean, svg: boolean): boolean {
  return !image || svg;
}

/**
 * Rule (d): a PREVIEW open from the search results list must not steal
 * keyboard focus — the list owns ↑↓ while the user scans, and the editor is
 * previewing behind it. Every other gesture (including a pinned search open,
 * which is the user saying "I'm going there now") does focus the editor.
 */
function shouldFocusFor(req: OpenFileRequest): boolean {
  return req.source !== 'search' || req.preview === false;
}

/**
 * PHASE 334. The tabs the watcher's walk reads (./tab-io `refreshRepo`), one
 * predicate asked by the walk's own filter (`worktreeTabsIn` below) and by
 * `rereadOnReturn`, so a door can never fire for a tab the walk would skip.
 * Moved here from `worktreeTabsIn` unchanged, comments and all.
 */
function walkedByRefresh(t: EditorTab): boolean {
  return (
    t.commit === null &&
    // Phase 73: a REVIEW tab is excluded here for the same reason a history
    // tab is. Its repository is on another computer, this Mac's watcher knows
    // nothing about it, and re-running the worktree refresh over one would
    // replace a file from that machine with whatever this Mac holds at the
    // same path.
    t.remote === undefined &&
    // Phase 160: the map tab is excluded the way a history tab is. Its body
    // is a drawing rather than a file, so there is nothing on disk for the
    // refresh to re-read, and running the worktree refresh over it would mark
    // it deleted because no file exists at its id.
    t.archMap === undefined &&
    t.diagnostics === undefined &&
    // PHASE 240: a compare tab holds two versions handed in at open and
    // neither is what the file says now. Re-reading the file into it
    // would replace one of them with the live bytes and destroy the very
    // comparison the person opened it to read.
    t.compare === undefined
  );
}

let initialized = false;

export const useEditor = create<EditorState>((set, get) => {
  const gmux = gmuxBridge();

  const patchTab = (id: string, patch: Partial<EditorTab>): void => {
    // PHASE 268. The BEFORE reading is taken here because this is the single
    // funnel every tab-state change goes through, so one hook sees every
    // successful write of every kind — the guarded save, its Overwrite, the
    // plain door and the remote door all patch `savedContents` — and auto save
    // needs no new call site in ./tab-io to know a stop is over.
    const before = get().tabs.find((t) => t.id === id);
    set((s) => ({
      tabs: s.tabs.map((t) => (t.id === id ? { ...t, ...patch } : t))
    }));
    const after = get().tabs.find((t) => t.id === id);
    if (after !== undefined) autoSave.notePatched(id, before, after);
  };

  const tabById = (id: string): EditorTab | undefined =>
    get().tabs.find((t) => t.id === id);

  /**
   * PHASE 268. The auto-save controller, declared BEFORE `io` because `io`
   * borrows its `recordStop` and it borrows `io.save`. The circle is closed by
   * the arrow below rather than by a second module: there is exactly one save
   * function in this product and auto save calls it with a reason.
   *
   * `policy` is read LIVE from the settings store, and this comment says WHEN,
   * because the sentence it replaces said "on every arm and every tick" and the
   * tick half was never true: `run` read no policy at all, so a timer armed
   * under After a delay fired and wrote under Off (audit F2, Phase 277).
   *
   * There are two reads and they answer different questions. `arm` reads the
   * MODE and the DELAY when it creates a timer. `run` reads the MODE again in
   * the last synchronous moment it owns, immediately before it hands over to
   * `deps.save`, and asks whether the policy still permits the TRIGGER that
   * armed this particular timer — so a delay that survived a switch to On focus
   * change is refused by the clause that authorises delays, rather than by a
   * general "is auto save on".
   *
   * The subscription below is the third piece, and it is not a second truth.
   * `watchSettings()` (App.tsx:268) is how main's broadcast reaches this
   * window's settings store; this listens to THAT store, downstream of it, and
   * does one thing: re-arm every tab that currently HOLDS a timer, through
   * `arm`, which re-reads both fields. Off and On focus change arm nothing, a
   * new delay is honoured from now, and a tab that went clean arms nothing.
   * Tabs with no timer are left alone on purpose — switching auto save ON does
   * not opt a person's already-dirty files into a timed write. VS Code's
   * EditorAutoSave saves them all; this deliberately does not.
   *
   * THE LIMIT, stated rather than overclaimed. Switching to Off does not
   * interrupt a write already submitted to main: between `run`'s last read and
   * the bridge call there is one sha256 digest of `savedContents` (./tab-io),
   * and that is the whole window. It stops every timer that has not submitted
   * one. That includes a timer that fell due while a save of the same buffer
   * was running: ./tab-io answers it false rather than queueing it, and `run`
   * re-arms it, so it is asked again (the Phase 277 fix round; as first built
   * such a timer was queued and wrote a whole write later under Off).
   *
   * And a change made in the SETTINGS window reaches this window through
   * main's broadcast, so "immediately before submitting" means immediately
   * before, as this window knows the policy; the File menu's checkbox runs in
   * this renderer and has no such gap.
   */
  const autoSave = createAutoSave({
    save: (id) => io.save(id, 'auto'),
    byId: tabById,
    openRoots: () =>
      useApp
        .getState()
        .projects.filter((p) => isLocalTarget(targetOfProject(p)))
        .map((p) => p.path),
    policy: () => useSettingsStore.getState().settings.autoSave,
    blocked: () => useApp.getState().confirm !== null,
    // The save path's own sticky error toast, and no new surface: a person who
    // has met a refused ⌘S meets the same thing here with one clause added.
    toast: (text) => {
      useApp.getState().toast('error', text, { sticky: true });
    },
    setTimer: (fn, ms) => setTimeout(fn, ms),
    clearTimer: (handle) => {
      clearTimeout(handle as ReturnType<typeof setTimeout>);
    }
  });

  /**
   * PHASE 277, audit F2. THE HOOK THAT DID NOT EXIST.
   *
   * Nothing cancelled a pending timer when the policy changed, so a timer armed
   * under After a delay stayed armed under Off for up to a whole delay period.
   * `run`'s own re-read (./auto-save) is what makes that harmless; this is what
   * makes it prompt, and the two are deliberately separate — the re-read
   * survives a round that unwires this line.
   *
   * It asks about the two FIELDS and not about the object, for a measured
   * reason: `SettingsStoreState.update` sets the whole settings object twice
   * for one gesture, optimistically and then again with main's sanitized
   * answer, and every other settings row shares the same object. An unrelated
   * setting moving is not a reason to reschedule somebody's deadline.
   */
  useSettingsStore.subscribe((s, prev) => {
    const now = s.settings.autoSave;
    const was = prev.settings.autoSave;
    if (now.mode !== was.mode || now.delayMs !== was.delayMs) {
      autoSave.notePolicyChanged();
    }
  });

  // Loading, saving and watcher-driven refresh live in ./tab-io — this store
  // is the state machine over the tab LIST; that module is the IO it
  // schedules.
  const io = createTabIo({
    patch: patchTab,
    byId: tabById,
    // PHASE 268. One line, so ./tab-io holds no timer state at all and the
    // "shown once" rule has exactly one owner.
    autoStop: (id, why) => {
      autoSave.recordStop(id, why);
      return false;
    },
    // Which tabs the walk reads: `walkedByRefresh` above, whose clauses carry
    // the reason for each refusal (Phases 73, 160, 163 and 240).
    worktreeTabsIn: (repoPath) =>
      get().tabs.filter((t) => t.repoPath === repoPath && walkedByRefresh(t))
  });

  /**
   * PHASE 334. One look per repository per `REREAD_FLOOR_MS`, shared by every
   * door that means "the person came back to this tab" (`rereadOnReturn`
   * below) and by nothing else: the watcher's bus is the event that says the
   * disk changed and is never floored, and `rereadRepo` is a read somebody is
   * owed. The clock is `performance.now()`, read at each call.
   */
  const returnFloor = createRereadFloor(REREAD_FLOOR_MS, () => performance.now());
  /**
   * PHASE 334. A ⌃Tab run is in progress: `cycleMru` stepped at least once
   * since the last `commitMru`. `commitMru` runs on EVERY Control keyup in the
   * window (EditorPanel.tsx), a ⌃C typed in a terminal included, so only a
   * release that ends a run is a landing, and a landing is the one door.
   */
  let mruRun = false;

  // -- closing ---------------------------------------------------------------

  /**
   * The one dialog in gmux with three answers. A two-button destructive
   * confirm on a dirty buffer can only lose work; VS Code offers the save,
   * and `save()` already exists. Cancel abandons the whole close run.
   */
  const promptDirtyClose = (tab: EditorTab, next: () => void): void => {
    useApp.getState().setConfirm({
      title: `Save changes to '${tab.name}'?`,
      body: "Your changes will be lost if you don't save them.",
      confirmLabel: 'Save',
      onConfirm: () => {
        // PHASE 277 FIX ROUND. The buffer this answer is about, taken at the
        // press, so the close below can tell it from a reopened tab that holds
        // the same id by the time the save answers.
        const buffer = getWorkingModel(tab.id);
        void io.save(tab.id).then((saved) => {
          // A failed write already raised a sticky toast; do not march on
          // through the rest of a Close All and lose the next buffer too.
          if (!saved) return;
          // PHASE 277 FIX ROUND. TRUE MEANS A WRITE LANDED, NOT THAT THE TAB IS
          // CLEAN, so the tab is asked again before it is closed. Typing that
          // arrives while the write is in the air keeps the tab dirty (./tab-io
          // `completeSave`), and this closed it anyway: the button that exists
          // to keep a person's work discarded the newest of it, with no second
          // question. Driven by the attack verifier through the real store:
          // `{"tabStillOpen":false,"modelGone":true,"promptAgain":false}`.
          //
          // A tab that is no longer the buffer the person answered about is not
          // closed at all, and the run stops there: the tab was closed some
          // other way, and a reopened tab under the same id is somebody's new
          // work. A tab still dirty is ASKED AGAIN, with the same question and
          // the same continuation, so a Close All carries on after it.
          const live = tabById(tab.id);
          if (live === undefined || getWorkingModel(tab.id) !== buffer) return;
          if (live.dirty) {
            promptDirtyClose(live, next);
            return;
          }
          get().forceCloseTab(tab.id);
          next();
        });
      },
      altLabel: "Don't Save",
      onAlt: () => {
        get().forceCloseTab(tab.id);
        next();
      }
    });
  };

  /**
   * Close a run of tabs, prompting for each dirty one in turn (VS Code's
   * behavior: Cancel on any prompt stops the run and keeps the rest open).
   *
   * PHASE 260. `done` is called ONCE, when the run has closed its last tab,
   * and NEVER when the run stopped short: a Cancel on any prompt, or a save
   * that failed, leaves it uncalled. `closeProject` removes the project from
   * inside it, so a cancelled close keeps the project and its tabs — every
   * one of them, because `closeProjectTabs` hands the dirty ids in FIRST and
   * no clean tab is force-closed until every prompt has been answered.
   */
  const closeMany = (ids: string[], done?: () => void): void => {
    const rest = [...ids];
    const step = (): void => {
      for (;;) {
        const id = rest.shift();
        if (id === undefined) {
          done?.();
          return;
        }
        const tab = tabById(id);
        if (tab === undefined) continue;
        if (!tab.dirty) {
          get().forceCloseTab(id);
          continue;
        }
        promptDirtyClose(tab, step);
        return;
      }
    };
    step();
  };


  /** Last open gesture, for double-open → pin (see DOUBLE_OPEN_MS). */
  let lastOpen: { id: string; at: number } = { id: '', at: 0 };

  // -- PHASE 260: the project a tab belongs to, and the per-project memory ---

  /**
   * Research 119 §5.1's FIRST clause: the open project whose root holds the
   * file — the DEEPEST one when roots nest — or null when none does. A file
   * on a machine belongs to the project that IS that folder on that machine;
   * `fileInRepo` is never asked about a path on another computer.
   *
   * FIX ROUND. Asked of `req.path` and NEVER of `req.repoPath`. A terminal
   * link is emitted as `openFileAt(path, repoPath = the PANE's project)`
   * (../context/open-detail.ts), so `repoPath` is where the person IS and
   * says nothing about where the file is; admitting the project at
   * `req.repoPath` made the pane's project hold every request, the two roots
   * tied on length, and a file in bravo pressed in alpha's terminal opened
   * under alpha (`probe:p260` arm E, 4 findings at 8e5a5f43). A map or report
   * tab's path IS a root, which the equality covers. Nesting is the only way
   * two roots hold one file and nested roots never tie, so the deepest wins
   * without a tie-break.
   */
  const projectHolding = (req: OpenFileRequest): string | null => {
    const app = useApp.getState();
    const remote = req.remote;
    const holding = app.projects.filter((p) => {
      const target = targetOfProject(p);
      if (remote !== undefined) {
        return sameTarget(target, {
          machineId: remote.machineId,
          path: remote.repoPath
        });
      }
      return (
        isLocalTarget(target) &&
        (p.path === req.path || fileInRepo(p.path, req.path))
      );
    });
    const deepest = holding.sort((a, b) => b.path.length - a.path.length)[0];
    return deepest?.id ?? null;
  };

  /** Research 119 §5.1 whole: the holding project, else the active one. */
  const projectOf = (req: OpenFileRequest): string | null =>
    projectHolding(req) ?? useApp.getState().activeProjectId;

  /** The tab on screen and the panel state FOR one project, current or not. */
  const activeOf = (s: EditorState, projectId: string | null): string | null =>
    projectId === s.projectId
      ? s.activeId
      : (s.activeIdByProject[keyOf(projectId)] ?? null);
  const panelOf = (s: EditorState, projectId: string | null): boolean =>
    projectId === s.projectId
      ? s.panelOpen
      : (s.panelOpenByProject[keyOf(projectId)] ?? false);

  /**
   * EVERY write of a project's active tab and panel state goes through here,
   * so the maps and the mirrors can never disagree: the map entry is written
   * always, the mirror only when the project is the one on screen.
   */
  const focusPatch = (
    s: EditorState,
    projectId: string | null,
    activeId: string | null,
    panelOpen: boolean
  ): Partial<EditorState> => {
    const key = keyOf(projectId);
    const patch: Partial<EditorState> = {
      activeIdByProject: { ...s.activeIdByProject, [key]: activeId },
      panelOpenByProject: { ...s.panelOpenByProject, [key]: panelOpen }
    };
    if (projectId === s.projectId) {
      patch.activeId = activeId;
      patch.panelOpen = panelOpen;
    }
    return patch;
  };

  /**
   * A tab of another project is being opened or raised: the person clicked a
   * file, so they get to see it. The app store moves first, which reaches
   * `switchProject` through init's subscription; the direct call after it is
   * for the unsubscribed case and is a no-op otherwise.
   */
  const revealProject = (projectId: string | null): void => {
    if (projectId === get().projectId) return;
    if (projectId !== null && useApp.getState().activeProjectId !== projectId) {
      useApp.getState().setActiveProject(projectId);
    }
    get().switchProject(projectId);
  };

  /**
   * FIX ROUND (verifier item 3). Move ONE tab to another project's strip,
   * disposing nothing: the model, the view state and the journal are keyed by
   * the tab id, which does not change. If the tab was the project it leaves
   * remembered as its active one, that project remembers its next most recent
   * tab instead, or nothing, and its panel closes when nothing is left — the
   * same answer `forceCloseTab` gives, without the close.
   */
  const rehome = (id: string, to: string | null): void => {
    set((s) => {
      const tab = s.tabs.find((t) => t.id === id);
      if (tab === undefined) return {};
      const from = tab.projectId ?? null;
      if (from === to) return {};
      const tabs = s.tabs.map((t) =>
        t.id === id ? { ...t, projectId: to } : t
      );
      if (activeOf(s, from) !== id) return { tabs };
      const left = visibleTabsOf(tabs, from);
      const next =
        [...left].sort((a, b) => b.lastUsed - a.lastUsed)[0]?.id ?? null;
      return {
        tabs,
        ...focusPatch(s, from, next, left.length > 0 ? panelOf(s, from) : false)
      };
    });
  };

  return {
    tabs: [],
    activeId: null,
    panelOpen: false,
    projectId: null,
    activeIdByProject: {},
    panelOpenByProject: {},
    lastRequest: null,
    lastRequestProjectId: null,
    monacoError: null,
    minimapEnabled: readMinimapPref(),
    diffSideBySide: readDiffSideBySidePref(),
    diffInlineMode: readInlineDiffMode(),
    diffBackgrounds: readDiffBackgrounds(),

    init() {
      if (initialized || !gmux) return;
      initialized = true;
      // PHASE 260. The editor follows the active project from here on. The
      // app store is the one writer of `activeProjectId` and it has several
      // setters, so the editor listens to the VALUE rather than to any of
      // them; `switchProject` is idempotent, so a caller that also calls it
      // costs nothing.
      get().switchProject(useApp.getState().activeProjectId);
      useApp.subscribe((s, prev) => {
        if (s.activeProjectId !== prev.activeProjectId) {
          get().switchProject(s.activeProjectId);
        }
      });
      onOpenFile((req) => get().openFromRequest(req));
      // PHASE 382 (build/p382/SPEC.md D24). The open tabs of a project another
      // Mac shared read again once each time main's live read of the owner's
      // working changes moved (`SharedPlace.revision`), the way a local tab
      // follows a repository change. A commit's tab is a view of the past and
      // is left as it is.
      useSharedPlaces.subscribe((s, prev) => {
        for (const [machineId, place] of Object.entries(s.byId)) {
          const before = prev.byId[machineId];
          if (!place.files || before === undefined || before.revision === place.revision) continue;
          for (const tab of get().tabs) {
            if (tab.remote === undefined || tab.remote.machineId !== machineId) continue;
            if (tab.commit !== null || tab.loading) continue;
            void io.loadRemoteDiff(tab.id, tab.remote);
          }
        }
      });
      // Shared debounce (state/repo-changed.ts): the editor's own 300 ms
      // window made open tabs the LAST surface to agree with the repo.
      onRepoChanged((repoPath) => {
        if (!get().tabs.some((t) => t.repoPath === repoPath)) return;
        void io.refreshRepo(repoPath);
      });
      // PHASE 347, D17: a notice for a file the bus is blind to walks unfloored, as the bus does.
      startOpenFileWatch({
        subscribe: (l) => useEditor.subscribe(l),
        tabs: () => get().tabs,
        walked: walkedByRefresh,
        declare: gmux.git.watchOpenFiles?.bind(gmux.git),
        onChanged: gmux.git.onOpenFileChanged?.bind(gmux.git),
        changed: (repoPath) => {
          if (!get().tabs.some((t) => t.repoPath === repoPath && walkedByRefresh(t))) return;
          get().rereadRepo(repoPath);
        }
      });
    },

    openFromRequest(req) {
      // PHASE 378 (D32). A shared project's files are on the other Mac, and
      // its door serves none of them. PHASE 382 (build/p382/SPEC.md D20,
      // D29): unless its owner shared them, when the file opens as a file on
      // another machine does, read through main, read only.
      if (req.remote !== undefined && sharedReadsNothing(req.remote.machineId)) return;
      set({ lastRequest: req });
      // Phase 73. A review tab's identity carries the MACHINE as well as the
      // path, so the same path on two machines is two tabs and neither
      // collides with a file of that path on this Mac. That last collision is
      // not hypothetical: in the phase's own probes the far side IS this Mac,
      // so `/tmp/scratch/a.ts` names a real file here as well as there.
      //
      // The rule WAS written here rather than in ./tab-identity.ts because that
      // file belonged to no builder in Phase 73 and three builders were writing
      // this tree at once. PHASE 102 MOVED IT, because a rename on a machine is
      // a second caller that has to compose the same string, and a tab rekeyed
      // to a bare absolute path would collide with a local tab at that path.
      //
      // PHASE 90.3 ADDED THE REPOSITORY PATH. The key was
      // `machine:<machineId>:<relPath>`, which is the collision research 55
      // section 9.2 found: two folders on ONE machine that both hold `src/a.ts`
      // opened into one tab, and the second read replaced the first file's
      // bytes under the first file's tab. A folder on a machine is a project
      // tab from this phase, so two such folders on one machine is the ordinary
      // case rather than a corner of it.
      const id =
        req.remote === undefined
          ? tabIdFor(req)
          : req.commit !== undefined
            ? // PHASE 233. One file of one commit on a machine is its own tab,
              // beside the review tab of the same file.
              remoteCommitTabId(
                req.remote.machineId,
                req.remote.repoPath,
                req.commit.sha,
                req.relPath
              )
            : remoteTabId(req.remote.machineId, req.remote.repoPath, req.relPath);
      const now = Date.now();
      const redoubled = lastOpen.id === id && now - lastOpen.at < DOUBLE_OPEN_MS;
      lastOpen = { id, at: now };

      const selection = req.selection ?? null;

      const existing = tabById(id);
      if (existing !== undefined) {
        // FIX ROUND (verifier item 3). A file opened while its folder was not
        // a project belongs to the project it was opened FROM (§5.1's second
        // clause). When that folder later becomes a project and the file is
        // opened from it, the tab moves there rather than dragging the app
        // back to the project it happened to be opened from. Only a ROOT that
        // holds the file moves a tab; the fallback clause never does.
        const home = projectHolding(req);
        const willPin = req.preview === false || redoubled;
        if (home !== null && home !== (existing.projectId ?? null)) {
          // COMMITTER'S ROUND. A strip holds ONE preview slot (the S5 rule at
          // the top of this file), and a preview tab arriving from another
          // strip would make two. The arriving tab is the click, so the
          // destination's own clean preview is closed exactly as a preview
          // open of a new file closes it below — unless the arriving tab is
          // being pinned, which consumes no slot. The ARRIVING tab is never
          // disposed: it is the person's file, journal and all.
          if (existing.preview && !willPin) {
            const slot = visibleTabsOf(get().tabs, home).find(
              (t) => t.preview && !t.dirty && t.id !== id
            );
            if (slot !== undefined) get().forceCloseTab(slot.id);
          }
          rehome(id, home);
        }
        set({ lastRequestProjectId: home ?? existing.projectId ?? null });
        // PHASE 240. Compare is keyed by the file, so a second press lands
        // here. Its sides are the two versions AT THAT MOMENT, so they are
        // replaced rather than left: raising a tab holding a comparison from
        // two saves ago would be the stale answer this phase exists to stop.
        if (req.compare !== undefined) {
          patchTab(id, {
            headContents: req.compare.left,
            savedContents: req.compare.right
          });
        }
        get().activate(id);
        if (willPin) get().pin(id);
        // Rule (b). This path used to only raise the tab, which is exactly
        // right for a tree click and exactly wrong for a search hit: the
        // second match in a file the first match opened would silently do
        // nothing at all. Hand the landing to MonacoHost, and switch a
        // line-less surface (a diff, a rendered .md) back to File first —
        // otherwise the tab shows a view with no line 412 on it and the
        // pending selection has no consumer.
        if (selection !== null && landsInText(existing.image, existing.svg)) {
          patchTab(id, {
            pendingSelection: selection,
            pendingFocus: shouldFocusFor(req),
            ...(existing.mode === 'file' ? {} : { mode: 'file' as EditorMode })
          });
        }
        return;
      }

      // `preview: false` = "open this for keeps" (double-click / ↩), so it
      // must not consume the preview slot the next single click wants.
      const keep = req.preview === false;
      const markdown = isMarkdownPath(req.path);
      const commit = req.commit ?? null;
      // Phase 26 item 1. A file OUTSIDE this project's repository has no HEAD
      // version, so the diff path does not exist for it: it opens plain, no
      // diff is offered, and no git call is ever made for it. Decided HERE,
      // where the tab is created, so no reader downstream has to catch git
      // refusing an absolute path — the operator saw that refusal raw when a
      // context detail tab opened a global skill (`~/.claude/skills/…`).
      // History tabs are untouched: their content comes from this repo's own
      // history, so their paths are repo-relative by construction.
      const wantsDiff = req.mode === 'diff' && fileInRepo(req.repoPath, req.path);
      // An image gets the image viewer — but a RASTER one opened from a
      // commit does not: `fs:readImage` reads the working tree and HEAD, and
      // rendering that pair under a `<sha>` tab would show the user a
      // comparison they did not ask for. Those keep the existing honest
      // state ("binary file — there is no text diff to show") until an
      // arbitrary-revision image read exists.
      const svg = isSvgPath(req.path);
      // Phase 73: a raster image on another machine is excluded for the same
      // reason a raster image in a commit is. `fs:readImage` reads this Mac's
      // working tree and its HEAD, so pointing it at a review tab would draw a
      // comparison of two files nobody asked about.
      const image =
        isImagePath(req.path) &&
        (svg || (commit === null && req.remote === undefined));
      // Phase 20.5. The predicate is shared with main's preview handler, so
      // "this tab offers Preview" and "the handler will serve it" are one
      // answer. An HTML tab still opens in Source: see the flag's comment.
      const html = canPreviewPath(req.path);
      const origRelPath = leftPathFor(req);
      // Rule (a): a navigation lands in File mode, whatever the request or
      // the file extension would otherwise have chosen.
      const navigate = selection !== null && landsInText(image, svg);
      // PHASE 260. Decided here by research 119 §5.1. Moved after only by
      // `rehome` above, when the file's own folder becomes a project, and by
      // `switchProject`, when a tab of no project meets the first project.
      const projectId = projectOf(req);
      const tab: EditorTab = {
        id,
        path: req.path,
        relPath: req.relPath,
        origRelPath,
        repoPath: req.repoPath,
        projectId,
        // Phase 160. The map tab's `path` is a repository root, and the last
        // segment of a repository root is a folder name wearing a file's
        // clothes. The tab says what it is instead.
        name:
          req.archMap !== undefined
            ? ARCH_MAP_TAB_NAME
            : // Phase 163. The report tab's path is a project root too.
              req.diagnostics !== undefined
              ? DIAGNOSTICS_TAB_NAME
              : // PHASE 240. A compare tab sits beside the tab of the file it
                // compares, and two tabs reading `notes.md` would be a puzzle,
                // so it names both sides instead.
                req.compare !== undefined
                ? compareTabName(baseName(req.path))
                : baseName(req.path),
        // A .md file with tracked changes still opens as a diff — that is
        // the P4 gesture, and it is why the file was clicked. Everything
        // else markdown opens rendered. A history open is ALWAYS a diff:
        // clicking a file in a commit means "what did this commit do to it".
        //
        // PHASE 382.2 (build/p3822/SPEC.md D1). A file on another machine or
        // in a shared project lands by THIS rule too, by the request's own
        // mode and the file's kind. It used to land in Diff whatever it asked,
        // so an unchanged file opened from that tree's Explorer drew "No
        // changes" and never its text. `canDiff` below keeps its remote arm,
        // so Diff is one press away and needs no read: both sides came from
        // that machine in the one read.
        mode: navigate
          ? 'file'
          : // PHASE 240. A comparison has exactly one reading and it is the
            // diff, whatever the file's extension would otherwise choose.
            req.compare !== undefined || wantsDiff || commit !== null
            ? 'diff'
            : markdown
              ? // PHASE 382.2's FIX ROUND (build/p3822/SPEC.md D9). A markdown
                // file on another MACHINE lands in its source: its rendered
                // view resolves images against this Mac's disk at that
                // machine's path (build/p3821/SPEC.md D3 keeps it so), which
                // a person should reach by pressing Preview, as before, and
                // not be shown by default. A shared project's document draws
                // no image of this Mac, so it lands by the stored mode.
                req.remote !== undefined && !isSharedMachineId(req.remote.machineId)
                ? 'file'
                : readMarkdownMode()
              : // An SVG opens rendered, like a .md — it is a picture first
                // and markup second. A raster image has no second view.
                svg
                ? 'preview'
                : // A raster image on another machine is not `image` (above),
                  // so it lands in File and its read answers binary, which
                  // draws the same sentence the Diff landing drew.
                  image
                  ? 'image'
                  : 'file',
        canDiff:
          req.compare !== undefined ||
          wantsDiff ||
          commit !== null ||
          req.remote !== undefined,
        markdown,
        image,
        svg,
        html,
        imageData: null,
        imageHead: null,
        imageRevision: 0,
        preview: !keep,
        commit,
        // Phase 73. Present only for a review of a file on another machine.
        // No watcher refresh and no read of a working tree on this Mac; read
        // only unless `tabIsReadOnly` finds it inside a project Tortie writes
        // in over there (Phase 336), and a shared project's file always.
        ...(req.remote !== undefined ? { remote: req.remote } : {}),
        // PHASE 343. Present only when the Explorer opened this file through a
        // link to a folder. Taken HERE, where the tab is created, and nowhere
        // else: a request that lands on an open tab (above) leaves that tab as
        // it is, so a tab a person is typing in is never turned read only.
        ...(req.throughLink === true ? { throughLink: true as const } : {}),
        // Phase 160. Present only for the architecture map tab. Every reader
        // treats it the way it treats `commit`: no save, no dirty state, no
        // watcher refresh, and the panel draws the map instead of a file.
        ...(req.archMap !== undefined ? { archMap: req.archMap } : {}),
        // Phase 163. Present only for the diagnostics report tab, read by every
        // seam the way `archMap` is: no save, no dirty state, no watcher
        // refresh, and the panel draws the report instead of a file.
        ...(req.diagnostics !== undefined
          ? { diagnostics: req.diagnostics }
          : {}),
        // PHASE 240. Present only for a comparison of two strings. Read by
        // every seam the way `commit` is: read-only, never dirty, save
        // refused, no watcher refresh, no HEAD read.
        ...(req.compare !== undefined
          ? { compare: { fileName: baseName(req.path) } }
          : {}),
        pendingSelection: navigate ? selection : null,
        // Only ever false while there is a selection waiting to be consumed,
        // so a tab can never get stuck refusing focus: the landing resets it.
        pendingFocus: navigate ? shouldFocusFor(req) : true,
        dirty: false,
        // PHASE 290. A new tab owes no read: it is about to make its first one.
        rewindOwesRead: false,
        deleted: false,
        truncated: false,
        // Phase 160. The map tab has nothing to load through this store: its
        // model lives in main's fact base and the map body fetches it itself.
        // Every other tab starts loading until its reader lands.
        loading:
          req.archMap === undefined &&
          req.diagnostics === undefined &&
          // PHASE 240: both sides arrived with the request, so nothing loads.
          req.compare === undefined,
        error: null,
        // PHASE 240. A comparison's two sides arrive with the request and are
        // moved by nothing after: LEFT is what the file said on disk, RIGHT is
        // the buffer the refused save would have written.
        savedContents: req.compare?.right ?? '',
        headContents: req.compare?.left ?? null,
        // PHASE 225. Nothing read and nothing heard from git yet; the first
        // successful read seeds it (./tab-io loadContents).
        baseline: NO_BASELINE,
        lastUsed: now,
        contextEntry: req.contextEntry ?? null,
        // PHASE 63. Non-null makes this a DRAFT: no disk read, dirty from the
        // moment it appears, and the model seeded from these bytes rather than
        // from `savedContents`, which stays empty because nothing is saved.
        draft: req.draft ?? null
      };

      // PHASE 260. A file of another project is shown in that project, before
      // the tab lands, so the set below writes the mirrors of the project it
      // belongs to.
      revealProject(projectId);

      set((s) => {
        let tabs = [...s.tabs];
        // PHASE 260. The preview slot is PER PROJECT: a hidden project's
        // preview tab is never the one a click in this project replaces,
        // because replacing it disposes its model, view state and journal —
        // the exact loss hiding exists to prevent (research 119 §2).
        const own = visibleTabsOf(tabs, projectId);
        const slot = keep
          ? undefined
          : own.find((t) => t.preview && !t.dirty);
        if (slot !== undefined) {
          // Reuse the single preview tab (VS Code behavior).
          disposeModels(slot.id);
          dropViewState(slot.id);
          // PHASE 334. The Redline view's remembered place goes with the tab, at every site.
          forgetRedlineScroll(slot.id);
          forgetRewindJournal(slot.id);
          // PHASE 268. The fourth member of the triple, at every site: a timer
          // outliving the tab it was armed for is a write to a file nobody is
          // looking at.
          autoSave.forget(slot.id);
          tabs = tabs.map((t) => (t.id === slot.id ? tab : t));
        } else {
          tabs.push(tab);
          // LRU-evict the stalest clean tab past the cap — never the new
          // one, never the one on screen, never unsaved work.
          //
          // PHASE 260. The cap is PER PROJECT and the candidates are THIS
          // project's tabs only. Research 119 §3: a hidden project's tabs are
          // by construction the stalest, so a global cap would evict exactly
          // the state the person believes is merely hidden, rewind journals
          // and all, the moment this project opened its eleventh file.
          if (own.length + 1 > MAX_TABS) {
            const evict = own
              .filter(
                (t) =>
                  !t.dirty &&
                  // PHASE 268. With auto save on, a tab you were typing in two
                  // seconds ago is CLEAN, and `lastUsed` is stamped on
                  // activation only, never on typing — so it is the STALEST
                  // candidate in this list. Evicting it disposes its Monaco
                  // model, its view state and its rewind journal, which is the
                  // loss Phase 260 exists to prevent arriving by a different
                  // route. A tab auto save has written is work in progress,
                  // which is what `!t.dirty` meant before there was a timer.
                  !autoSave.touched(t.id) &&
                  t.id !== tab.id &&
                  t.id !== activeOf(s, projectId)
              )
              .sort((a, b) => a.lastUsed - b.lastUsed)[0];
            if (evict !== undefined) {
              disposeModels(evict.id);
              dropViewState(evict.id);
              forgetRedlineScroll(evict.id);
              forgetRewindJournal(evict.id);
              autoSave.forget(evict.id);
              tabs = tabs.filter((t) => t.id !== evict.id);
            }
          }
        }
        return {
          tabs,
          lastRequestProjectId: projectId,
          ...focusPatch(s, projectId, tab.id, true)
        };
      });

      if (
        req.archMap !== undefined ||
        req.diagnostics !== undefined ||
        // PHASE 240. NOTHING RUNS for a comparison either. Both sides came
        // with the request; a read here would replace one of them with what
        // the file says now, which is not what the person pressed Compare to
        // see.
        req.compare !== undefined
      ) {
        // Phase 160. NOTHING RUNS. The map tab reads no file, so every loader
        // below would land an error on a tab whose id names no file. The map
        // body asks main for the model itself, over the arch bridge, which is
        // what makes closing the tab free and reopening a redraw.
        // Phase 163. The diagnostics report tab is the same shape: its body
        // asks main for one capture when it mounts, and nothing runs here.
      } else if (req.draft !== undefined) {
        // PHASE 63. A DRAFT reads nothing. There may be no file at this path
        // at all, and asking for one would land an error on a tab whose whole
        // purpose is to hold text that has never been saved. `loading` goes
        // false here because the content already arrived with the request, and
        // `dirty` goes true because it has: closing the tab prompts to save,
        // which is what makes "Tortie wrote nothing" survivable.
        patchTab(id, { loading: false, dirty: true, savedContents: '' });
      } else if (req.remote !== undefined && commit !== null) {
        // PHASE 233. One file of one commit on a machine. One call to main
        // fills BOTH sides out of that machine's object database, never its
        // working tree and never this Mac's git.
        void io.loadRemoteCommitDiff(id, req.remote, commit);
      } else if (req.remote !== undefined) {
        // Phase 73. One call to main fills BOTH sides, from the machine. The
        // worktree loaders are deliberately not run: this file is not on this
        // Mac, and reading a file of the same name here would show a person a
        // diff of the wrong two things.
        void io.loadRemoteDiff(id, req.remote);
      } else if (commit !== null) {
        // One call fills BOTH sides. The worktree loaders are deliberately
        // not run: reading the live file here is exactly the bug item 4 is.
        void io.loadCommitDiff(id, commit);
      } else if (image && !svg) {
        // Never fs:readFile — that reader refuses binary content, which is
        // the whole reason images could not open before Phase 12.10.
        void io.loadImage(id, req.path);
        if (wantsDiff) void io.loadImageHead(id);
      } else {
        void io.loadContents(id, req.path);
        if (wantsDiff) void io.loadHead(id);
      }
    },

    activate(id) {
      const tab = tabById(id);
      if (tab === undefined) return;
      // PHASE 260. Raising a hidden project's tab shows that project first.
      const projectId = tab.projectId ?? null;
      revealProject(projectId);
      patchTab(id, { lastUsed: Date.now() });
      set((s) => focusPatch(s, projectId, id, true));
      // PHASE 334. The person chose this tab (a strip click, ⌘⇧] ⌘⇧[, a
      // re-open of an open file), so read it again: an agent's write in a
      // folder the repository ignores raises no watcher event at all.
      get().rereadOnReturn(id);
    },

    closeTab(id) {
      const tab = tabById(id);
      if (tab === undefined) return;
      if (tab.dirty) {
        promptDirtyClose(tab, () => undefined);
        return;
      }
      get().forceCloseTab(id);
    },

    forceCloseTab(id) {
      disposeModels(id);
      dropViewState(id);
      forgetRedlineScroll(id);
      // PHASE 244, audit finding F1. A tab id is its absolute path, so without
      // this the next opening of the same file inherits this one's undo stack
      // and one press writes its bytes back. The journal's owner is the tab.
      forgetRewindJournal(id);
      // PHASE 268. And the timer, for the same reason: a pending save armed on
      // a tab that is gone would write bytes nobody can see any more.
      autoSave.forget(id);
      set((s) => {
        const closing = s.tabs.find((t) => t.id === id);
        if (closing === undefined) return {};
        // PHASE 260. The next tab, and whether the panel stays, are questions
        // about the closed tab's OWN project's strip, on screen or not: a
        // hidden project's tab closing (closeProjectTabs) moves that project's
        // remembered active tab and never the one the person is looking at.
        const projectId = closing.projectId ?? null;
        const before = visibleTabsOf(s.tabs, projectId);
        const idx = before.findIndex((t) => t.id === id);
        const tabs = s.tabs.filter((t) => t.id !== id);
        const after = visibleTabsOf(tabs, projectId);
        let activeId = activeOf(s, projectId);
        if (activeId === id) {
          const next = after[Math.min(idx, after.length - 1)];
          activeId = next?.id ?? null;
        }
        return {
          tabs,
          ...focusPatch(
            s,
            projectId,
            activeId,
            after.length === 0 ? false : panelOf(s, projectId)
          )
        };
      });
    },

    closeActive() {
      const id = get().activeId;
      if (id !== null) get().closeTab(id);
    },

    // PHASE 260. Every close run and every cycle below reads the VISIBLE set,
    // research 119 §4: Close Others, Close All and ⌃Tab are gestures on the
    // strip the person can see, and a hidden project's tabs are not on it.

    closeOthers(id) {
      closeMany(
        get()
          .visibleTabs()
          .filter((t) => t.id !== id)
          .map((t) => t.id)
      );
    },

    closeToRight(id) {
      const tabs = get().visibleTabs();
      const idx = tabs.findIndex((t) => t.id === id);
      if (idx === -1) return;
      closeMany(tabs.slice(idx + 1).map((t) => t.id));
    },

    closeSaved() {
      closeMany(
        get()
          .visibleTabs()
          .filter((t) => !t.dirty)
          .map((t) => t.id)
      );
    },

    closeAll() {
      closeMany(get().visibleTabs().map((t) => t.id));
    },

    closeProjectTabs(projectId, onClosed) {
      // FIX ROUND (verifier item 2). The DIRTY tabs go first. `closeMany`
      // force-closes each clean tab it meets until it reaches a dirty one, so
      // handed the strip in drawn order it had destroyed every clean tab ahead
      // of the first dirty one — model, view state, journal — before the
      // prompt was on screen, and a Cancel then "kept the project" without
      // them. Asked first, a Cancel at any prompt leaves every clean tab and
      // every unanswered dirty one exactly as they were; only what the person
      // answered Save or Don't Save to is gone.
      const own = visibleTabsOf(get().tabs, projectId);
      closeMany(
        [...own.filter((t) => t.dirty), ...own.filter((t) => !t.dirty)].map(
          (t) => t.id
        ),
        onClosed
      );
    },

    cycleTab(delta) {
      const { activeId } = get();
      const tabs = get().visibleTabs();
      if (tabs.length < 2) return;
      const idx = tabs.findIndex((t) => t.id === activeId);
      const next = tabs[(idx + delta + tabs.length) % tabs.length];
      if (next !== undefined) get().activate(next.id);
    },

    cycleMru(delta) {
      const { activeId } = get();
      const tabs = get().visibleTabs();
      if (tabs.length < 2) return;
      const order = [...tabs].sort((a, b) => b.lastUsed - a.lastUsed);
      const idx = order.findIndex((t) => t.id === activeId);
      const next = order[(idx + delta + order.length) % order.length];
      // No lastUsed stamp: holding ⌃ and tabbing again must keep walking
      // back through history, not ping-pong between two tabs.
      if (next !== undefined) {
        set((s) => focusPatch(s, s.projectId, next.id, true));
        // PHASE 334. A step is not a door (the first step would take the
        // floor and drop the landing); it marks the run the release ends.
        mruRun = true;
      }
    },

    commitMru() {
      const id = get().activeId;
      // PHASE 334. Only a release that ENDS a ⌃Tab run is a landing: this
      // runs on every Control keyup in the window, and a door here without
      // the flag would walk the repository on every ⌃C typed in a terminal.
      const landed = mruRun;
      mruRun = false;
      if (id !== null && tabById(id) !== undefined) {
        patchTab(id, { lastUsed: Date.now() });
        if (landed) get().rereadOnReturn(id);
      }
    },

    setMode(id, mode) {
      const tab = tabById(id);
      if (tab === undefined || tab.mode === mode) return;
      // PHASE 240. A comparison has one reading. There is no file under it to
      // edit, no HEAD version to fetch and no baseline to redline, so every
      // other mode would draw one of the two dead sides as if it were live.
      // The mode chip offers nothing on such a tab; this refuses it anyway,
      // the way the rule below refuses a mode no control offers.
      if (tab.compare !== undefined) return;
      // Phase 26 item 1, second half: the rule decided at creation holds for
      // the tab's whole life. A worktree tab outside the repository can never
      // enter diff mode, whoever asks — such a tab never has `canDiff`, so no
      // control offers this, but the state machine refuses it anyway.
      // Phase 194: the redline reads the same two sides the diff does, so it
      // is refused where the diff is refused and loads HEAD where the diff
      // loads HEAD.
      const wantsHead = mode === 'diff' || mode === 'redline';
      if (
        wantsHead &&
        tab.commit === null &&
        tab.remote === undefined &&
        !fileInRepo(tab.repoPath, tab.path)
      ) {
        return;
      }
      patchTab(id, { mode });
      // A history tab's LEFT side only ever comes from its commit — never
      // fall back to HEAD for it. Phase 73: a review tab's LEFT side only ever
      // comes from the machine, for the stronger version of the same reason.
      // `git.showHead` runs on THIS Mac, so asking it for a path on another
      // computer answers about a different file or refuses.
      if (wantsHead && tab.commit === null && tab.remote === undefined) {
        if (tab.image && !tab.svg) {
          if (tab.imageHead === null) void io.loadImageHead(id);
        } else if (tab.headContents === null) {
          void io.loadHead(id);
        }
      }
      // Only a mode every .md tab can open in is remembered as the default
      // for the next one: `diff` and `redline` need a HEAD version, and
      // `readMarkdownMode` refuses anything outside MARKDOWN_MODES anyway.
      if (tab.markdown && MARKDOWN_MODES.includes(mode)) {
        try {
          localStorage.setItem(LS_MARKDOWN_MODE, mode);
        } catch {
          /* cosmetic preference only */
        }
      }
    },

    pin(id) {
      const tab = tabById(id);
      if (tab !== undefined && tab.preview) patchTab(id, { preview: false });
    },

    acceptBaseline(id, contents, at) {
      const tab = tabById(id);
      if (tab === undefined) return;
      // The pin FIRST, so a tab that is replaced between these two lines is
      // not one this store ever recorded an accept on.
      get().pin(id);
      patchTab(id, {
        baseline: nextBaseline(tab.baseline, { kind: 'accept', contents, at })
      });
      // PHASE 243. An accept is the gesture the durable store exists for: it
      // is the one a person makes deliberately, and Phase 238 measured that
      // what they accepted died with the tab. It is recorded through the same
      // one path every other baseline move takes, and the write is never
      // awaited here — an accept redraws now and the receipt lands when it
      // lands.
      void io.persistBaseline(id);
    },

    adoptWritten(id, contents, was) {
      io.adoptWritten(id, contents, was);
      // PHASE 290. THE TAB OWES THE READ, NOT THE MOUNT. When the adoption
      // refused (a dirty tab, or one whose `savedContents` was not the `was`
      // the write replaced), the bytes are on disk and the tab goes on holding
      // older ones, so the picture can still draw the change the person just
      // rewound. Phase 282 kept that caution in the Redline view's holds, one
      // array per mount, and a tab switch or a look at the File view forgot
      // it: ⌥↩ took the rewound change with nothing said and the next ⌥⌫ wrote
      // the agent's words back (build/p352/SPEC.md §2.6). It lives on the tab
      // now (`rewindOwesRead`), and the two doors and ⌥↩ read it.
      //
      // IT ASKS THE BYTES, NOT WHICH REFUSAL ANSWERED, so ./tab-io's adoption
      // keeps its two refusals exactly as `conformance:save` rule 25 reads
      // them. A tab holding `contents` afterwards owes nothing: the adoption
      // took them, or a walk had already read them in, and a mark there would
      // refuse every ⌥↩ on a true picture with no read left to clear it. The
      // success arm moves no mark; the walk's next clean read does.
      const after = tabById(id);
      if (after !== undefined && after.savedContents !== contents) {
        patchTab(id, { rewindOwesRead: true });
      }
    },

    // PHASE 282.2. The same call `init`'s watcher tick makes, fire and forget
    // for the same reason: the walk patches the tabs itself.
    rereadRepo(repoPath) {
      void io.refreshRepo(repoPath);
    },

    // PHASE 334. Every door that means "the person came back" ends here, and
    // in this order: the walk's own predicate first, so a tab the walk does
    // not read never consumes the floor; then a raster image, because the
    // walk re-fetches a picture by moving its URL and an image has no buffer
    // to protect; then the floor. It takes `rereadRepo`'s road, so the walk,
    // its serializer and its clean test are the bus's own, unchanged.
    rereadOnReturn(id) {
      const tab = tabById(id);
      if (tab === undefined || tab.repoPath === '' || !walkedByRefresh(tab)) return;
      if (tab.image && !tab.svg) return;
      if (!returnFloor.admit(tab.repoPath)) return;
      get().rereadRepo(tab.repoPath);
    },

    clearPendingSelection(id) {
      const tab = tabById(id);
      if (tab === undefined || tab.pendingSelection === null) return;
      // `pendingFocus` returns to its default with it: the flag describes one
      // gesture, and the next tab activation must be free to focus normally.
      patchTab(id, { pendingSelection: null, pendingFocus: true });
    },

    markDirty(id, dirty) {
      const tab = tabById(id);
      if (tab === undefined) return;
      if (tab.dirty === dirty) {
        // PHASE 268. Every content change past the edge re-arms the debounce.
        // This is called from MonacoHost.tsx on EVERY change, and the store
        // hears only the EDGES, so without this arm a burst would save a
        // second after its FIRST keystroke rather than a second after its
        // last.
        autoSave.noteChanged(id);
        return;
      }
      // Monaco is read-only on a history tab, so this should never fire —
      // but a dirty commit tab would prompt to save an old revision over the
      // live file on close, which is not a risk worth leaving open.
      // Phase 73 widened this by one condition. A review tab is immutable for
      // a stronger reason than a history tab: the file it shows is not on this
      // Mac at all, so a save would write over whatever this Mac holds at that
      // path, which is somebody else's file or nothing.
      // Phase 160: the map tab has no text under it at all, so nothing can
      // legitimately mark it dirty, and a dirty map tab would prompt to save
      // a drawing over a repository root on close.
      // Phase 163: the report tab has no text under it either.
      // Phase 240: a compare tab holds two versions of a file and neither is
      // what the file says now, so a dirty one would prompt on close to save a
      // dead version over a live file.
      //
      // PHASE 277 FIX ROUND, AND IT CORRECTS PHASE 101. Phase 101 made a file on
      // a machine an EDIT SURFACE on a machine with a confirmed folder —
      // MonacoHost asks `tabIsReadOnly` with that folder and Monaco takes the
      // keystroke — and this line went on refusing every remote tab. So typing
      // into one never made it dirty, `closeTab` closed it with no question,
      // and a queued ⌘S skipped it as clean. Driven through this store by the
      // attack verifier: `{"dirtyAfterTyping":false,"promptShown":false,
      // "tabStillOpen":false}`, and identical at the parent. The refusal now
      // asks MonacoHost's own question with MonacoHost's own folder, so a tab a
      // person can type into is a tab that can be dirty, and a review tab on a
      // machine with no folder is still refused exactly as before.
      //
      // PHASE 336. The folder is now the open project that holds the file, read
      // through the same `remoteTabWriteFolder` MonacoHost reads.
      //
      // PHASE 343. A file the Explorer opened through a link to a folder is read
      // only on both computers, so it joins the list below. It is a condition in
      // the list and nothing else: Phase 268's order after it (patch, then arm)
      // does not move.
      const remoteReadOnly =
        tab.remote !== undefined &&
        tabIsReadOnly(
          tab,
          remoteTabWriteFolder(
            tab,
            useApp.getState().machineStates,
            useApp.getState().projects
          )
        );
      if (
        tab.commit !== null ||
        remoteReadOnly ||
        tab.archMap !== undefined ||
        tab.diagnostics !== undefined ||
        tab.compare !== undefined ||
        tab.throughLink === true
      ) {
        return;
      }
      const patch: Partial<EditorTab> = { dirty };
      if (dirty && tab.preview) patch.preview = false; // edited → permanent
      patchTab(id, patch);
      // PHASE 268, AND THE ORDER IS THE WHOLE OF IT: after the patch, never
      // before. The controller asks the skip list about the tab as the store
      // holds it, and on this edge the tab is only dirty AFTER `patchTab`
      // lands — so arming first asked about a CLEAN tab, got `clean`, and
      // armed nothing. Measured by `npm run probe:p268` at the first build of
      // this phase: a burst of characters saved (the second keystroke sees a
      // dirty tab in the branch above) and a SINGLE character never did, which
      // is the shape arm C types. `conformance:save` rule 14 holds the order.
      autoSave.noteChanged(id);
      // PHASE 290. THE FIRST DOOR TO THE READ A REWIND LEFT OWING: the way OUT
      // of dirty, while the tab's mark stands. An undo made in the File view
      // reaches the store only here (MonacoHost marks the tab from the buffer),
      // and the Redline view that would have pulled the read is not mounted
      // then, so before this the tab went clean over the agent's bytes and
      // read nothing. After the patch and the arm above, never before them
      // (`conformance:save` rule 14 reads both), and never on the way INTO
      // dirty, where the walk skips the tab and the read would find nothing it
      // may load.
      if (!dirty && tabById(id)?.rewindOwesRead === true) get().rereadRepo(tab.repoPath);
    },

    autoSaveOnBlur(id) {
      autoSave.noteBlur(id);
    },

    autoSaveStopFor(id) {
      return autoSave.stoppedFor(id);
    },

    autoSaveTouched(id) {
      return autoSave.touched(id);
    },

    async save() {
      const id = get().activeId;
      if (id !== null) await io.save(id);
    },

    setMinimapEnabled(on) {
      set({ minimapEnabled: on });
      try {
        localStorage.setItem(LS_MINIMAP, on ? '1' : '0');
      } catch {
        /* cosmetic preference only */
      }
    },

    setDiffSideBySide(on) {
      set({ diffSideBySide: on });
      try {
        localStorage.setItem(LS_DIFF_SPLIT, on ? '1' : '0');
      } catch {
        /* cosmetic preference only */
      }
    },

    setDiffInlineMode(mode) {
      set({ diffInlineMode: mode });
      writeInlineDiffMode(mode);
    },

    setDiffBackgrounds(on) {
      set({ diffBackgrounds: on });
      writeDiffBackgrounds(on);
    },

    hidePanel() {
      set((s) => focusPatch(s, s.projectId, s.activeId, false));
    },

    togglePanel() {
      const s = get();
      if (s.panelOpen) {
        set((cur) => focusPatch(cur, cur.projectId, cur.activeId, false));
        return;
      }
      if (s.visibleTabs().length > 0) {
        set((cur) => focusPatch(cur, cur.projectId, cur.activeId, true));
      } else if (
        s.lastRequest !== null &&
        // PHASE 260. ⌘E in a project with no tabs reopens the last file OF
        // THIS PROJECT, never another project's, which would switch projects
        // under a gesture that only asked for the panel. The question is
        // which project the request LANDED in, recorded when it did; see
        // `lastRequestProjectId` for why the record is asked.
        s.lastRequestProjectId === s.projectId &&
        // AND where it would land NOW. The two disagree when a folder BECAME
        // a project after the open: the record says alpha, `projectOf` says
        // delta, and `openFromRequest` would reveal delta under a gesture that
        // only asked for alpha's panel. The record alone shipped that
        // regression at d15cd0c7; the re-ask alone shipped the CLAUDE.md one
        // at 721b35c6. Both clauses are needed, and the independent
        // re-verifier's RV4 case below pins the second.
        projectOf(s.lastRequest) === s.projectId
      ) {
        s.openFromRequest(s.lastRequest);
      }
    },

    setMonacoError(message) {
      set({ monacoError: message });
    },

    activeTab() {
      const s = get();
      return s.tabs.find((t) => t.id === s.activeId) ?? null;
    },

    visibleTabs() {
      const s = get();
      return visibleTabsOf(s.tabs, s.projectId);
    },

    switchProject(projectId) {
      const s = get();
      if (projectId === s.projectId) return;
      // FIX ROUND (verifier item 4). A tab opened while NO project was active
      // (the diagnostics tab at zero projects) has no strip a person can reach
      // once a project is active: ⌃Tab and the strip read the visible set, and
      // raising it by any other path put the editor on the null strip while
      // the app stayed on the project. So the null strip's tabs JOIN the first
      // project that becomes active, and the null strip is left empty. Nothing
      // is disposed: the tab id, and everything keyed by it, is unchanged.
      const adopt = s.projectId === null && projectId !== null;
      const adopted = adopt
        ? s.tabs.filter((t) => (t.projectId ?? null) === null)
        : [];
      const tabs =
        adopted.length > 0
          ? s.tabs.map((t) =>
              (t.projectId ?? null) === null ? { ...t, projectId } : t
            )
          : s.tabs;
      // The outgoing project's mirrors go into the maps first, so what a
      // switch back finds is what was on screen at the moment of leaving.
      const activeIdByProject = {
        ...s.activeIdByProject,
        [keyOf(s.projectId)]: adopt ? null : s.activeId
      };
      const panelOpenByProject = {
        ...s.panelOpenByProject,
        [keyOf(s.projectId)]: adopt ? false : s.panelOpen
      };
      const visible = visibleTabsOf(tabs, projectId);
      const key = keyOf(projectId);
      // An adopted strip arrives as it was on screen: its tab and its panel
      // state, not the project's remembered ones from before it was left.
      let activeId =
        (adopted.length > 0 ? s.activeId : null) ??
        activeIdByProject[key] ??
        null;
      if (activeId !== null && !visible.some((t) => t.id === activeId)) {
        activeId = null;
      }
      if (activeId === null && visible.length > 0) {
        activeId =
          [...visible].sort((a, b) => b.lastUsed - a.lastUsed)[0]?.id ?? null;
      }
      // Research 119 §5.3: a project with no tabs shows no editor; one with
      // tabs comes back as it was left, and a project never left is open.
      const panelOpen =
        visible.length > 0 &&
        (adopted.length > 0 ? s.panelOpen : (panelOpenByProject[key] ?? true));
      activeIdByProject[key] = activeId;
      panelOpenByProject[key] = panelOpen;
      // NOTHING IS DISPOSED HERE. Not a model, not a view state, not a
      // journal: the hidden project's tabs stay in `tabs` exactly as they are.
      set({
        tabs,
        projectId,
        activeId,
        panelOpen,
        activeIdByProject,
        panelOpenByProject,
        // The null strip's last request joins the project with its tabs.
        ...(adopt && s.lastRequestProjectId === null
          ? { lastRequestProjectId: projectId }
          : {})
      });
      // PHASE 334. Coming back to a project is how Tortie comes back to its
      // tab, and a rendered .md has no focus door of its own, so the tab the
      // project shows is read again when its editor is on screen.
      if (activeId !== null && panelOpen) get().rereadOnReturn(activeId);
    }
  };
});

/**
 * PHASE 260. The strip's own read of the current project's tabs. Shallow
 * compared element by element, so a `patchTab` on a HIDDEN tab (a load
 * landing, a watcher tick) produces the same visible array and redraws
 * nothing on screen, while a patch to a visible tab still does.
 */
export function useVisibleTabs(): EditorTab[] {
  return useEditor(useShallow((s) => visibleTabsOf(s.tabs, s.projectId)));
}
