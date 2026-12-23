/**
 * The keyboard map (DESIGN.md §4), lifted out of App.tsx in Phase 127.
 *
 * One capture-phase listener on `window`. Command chords and F2 always reach
 * the app, even while the terminal owns the keyboard.
 *
 * The native macOS menu (src/main/menu.ts) registers the Command-chord
 * accelerators and forwards them to `./menu-actions.ts`. MEASURED ORDER
 * (Electron 43): this keydown map runs FIRST and the accelerator arrives about
 * 5 ms later, so a branch that calls preventDefault() suppresses its menu item
 * and is the only path that runs. A chord handled in both places must not do
 * its work twice. Chords the menu does not register at all, being Cmd+1 to
 * Cmd+9, Cmd+Shift+] and Cmd+Shift+[, and Cmd+Return, live here alone.
 *
 * The four shell reads this file shares with the menu controller are in
 * `./shell-actions.ts`, so neither controller imports the other.
 */

import { useEffect } from 'react';
import { keyDisplay } from '@shared/keymap';
import { isSharedMachineId } from '@shared/shared-projects';
import { NO_NEW_SESSION_HERE } from '../sharing/sharing-copy';
import { useApp } from '../state/store';
import { useLayout } from '../state/layout';
import type { NavDir } from '../state/layout';
// PHASE 165. From the leaf, so asking the question loads no sheet.
import { shortcutSearchTookEscape } from './shortcuts-escape';
// Phase 291's fix round. A leaf that imports nothing: the repeats of a key
// held through a close that gave the keyboard straight back.
import { heldKeyRepeat } from './keyboard-return';
// Phase 90.2. The one state in the create sheet that refuses Escape. The sheet
// cannot enforce it on its own, because this file's ladder is capture-phase on
// `window` and stops the event before the sheet's own handler runs.
import { escapeMayCloseCreateSheet } from './create-copy-running';
// Phase 12.12 item 3: Cmd+1 to Cmd+8 by position, Cmd+9 = last. One module,
// shared with the tabs' Command-held hints so the two can never disagree.
import { digitToIndex } from './project-shortcuts';
// Shared with the Cmd+J overlay: "land the user in this session" exists once.
import { focusTerminal } from './session-focus';
// Phase 80.1, the Shift+Cmd+Return chord. The 200 ms flight, the refusals and
// the swap. A DIFFERENT module from ./session-focus above, which is much older
// and means "land the user in a session" for Cmd+J and the menu-bar sentinel.
import { toggleSessionFocus } from './focus-flight';
// Phase 129. Shift+Cmd+Return now answers from an open file as well as from a
// session, and the region the keyboard is in is what decides which one runs.
// The Escape branch below still calls toggleSessionFocus directly, because
// Escape is only ever the way out of session focus.
import { runFillChord } from './fill-chord';
// Phase 137. The Catch Me Up page. The chord toggles it and Escape steps
// back out of it, one rung above the session focus rung. Phase 137.1 moved
// the chord to ⇧⌘U, and overviewChordYields is how a recorded per-agent
// ⇧⌘U keeps winning over the built-in.
import {
  backOrLeaveOverview,
  overviewChordYields,
  toggleOverview
} from '../overview/open-overview';
// Phase 137.2. The ask rail's share of Escape, asked at the overview rung.
import { askRailTookEscape } from '../overview/session-keys';
// Phase 143. The story panel's share of the same rung, asked FIRST, so
// Escape steps out of the story before it steps out of the page.
import { storyTookEscape } from '../overview/story';
import { useQuickOpen } from '../quickopen/store';
// Phase 64: the aiming verb's picker, reached by ⌃⇧P. It opens a native menu
// over the session the person is in and opens no view.
import { openAimPicker } from '../arch/picker';
// PHASE 165. Leaves, not the barrel: the barrel is the Search subject's door
// and this map runs on every launch, whether or not the subject is shown.
import { focusInsideSearch } from '../search/focus';
import { focusResultsList } from '../search/results-focus';
import { useSearch } from '../search/store';
import { useSymbols } from '../search/symbols-store';
// Phase 293. The session manager's two EAGER leaves. They import the store
// and nothing drawn, so naming them here loads no sheet: the sheet itself is
// behind ../session-manager/lazy.tsx and is fetched on the first open.
import {
  closeSessionManager,
  leaveSessionManagerFor,
  otherLayerOpen,
  reclaimSessionSheetFocus,
  renameFocusedManageRow,
  sheetIsTopLayer
} from '../session-manager/open';
import { sessionSheetTookEscape } from '../session-manager/escape';
import {
  focusedSessionRowId,
  modalLayerOpen,
  showSearchAction,
  showViewAction
} from './shell-actions';

/**
 * Phase 80.1. ⇧⌘↩ is swallowed while any layer is up, exactly as ⌘B is.
 *
 * Growing a session to fill the window behind an open sheet would put the
 * sheet on top of a layout the person never asked for, and the way back is a
 * chord they cannot see. Silence is the right answer here. It is the only one
 * of the mode's three refusals that says nothing, because the other two can
 * be reached from a menu click and so must speak (./focus-flight.ts).
 */
export function focusChordSwallowed(): boolean {
  return (
    modalLayerOpen() ||
    useQuickOpen.getState().open ||
    useSymbols.getState().open
  );
}

export function useKeyboardMap(): void {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      // Phase 291's fix round. A key held through a close that gave the
      // keyboard straight back (the shortcuts sheet) repeats into whatever
      // took it; held Escape reached the session. One press closes one
      // layer, so its repeats are swallowed here, first, until a fresh press.
      if (heldKeyRepeat(e)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      const s = useApp.getState();
      const meta = e.metaKey && !e.ctrlKey && !e.altKey;
      const inTerminal =
        e.target instanceof HTMLElement &&
        e.target.closest('.gmux-terminal-mount') !== null;

      // Detector hint: answering a prompt clears needs-input immediately.
      if (inTerminal && !e.metaKey && !e.ctrlKey && e.key.length === 1) {
        s.noteTerminalInput();
      }
      if (inTerminal && e.key === 'Enter' && !e.metaKey) {
        s.noteTerminalInput();
      }

      // Phase 293. Tab, while the session manager is the top layer and the
      // keyboard is OUTSIDE it. The sheet's own trap is bound to the sheet, so
      // it never sees a Tab pressed from `body`, which is where focus falls
      // when the node that held it unmounts. From there Tab, Enter, Enter
      // reaches a session's × BEHIND the scrim and then a confirmation whose
      // focus is on its destructive button. Only this ladder can stop that,
      // because it is capture phase on `window`. Inside the sheet the leaf
      // answers false and the sheet's trap does the wrap.
      if (
        e.key === 'Tab' &&
        s.sessionSheet !== null &&
        reclaimSessionSheetFocus()
      ) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      // Esc — close the topmost layer only (overlay → modals). Native
      // context menus swallow their own Esc before the renderer sees it.
      if (e.key === 'Escape') {
        // ⌘P sits on top of the ladder: it is the only layer that can be
        // opened from inside another one (you can ⌘P while a modal is up).
        if (useSymbols.getState().open) {
          e.preventDefault();
          e.stopPropagation();
          useSymbols.getState().close();
        } else if (useQuickOpen.getState().open) {
          e.preventDefault();
          e.stopPropagation();
          useQuickOpen.getState().close();
        } else if (s.attentionOpen) {
          e.preventDefault();
          e.stopPropagation();
          s.setAttentionOpen(false);
        } else if (s.confirm) {
          e.preventDefault();
          e.stopPropagation();
          s.setConfirm(null);
        } else if (s.createOpen && s.sessionSheet === null) {
          // Phase 293, the fix round (W3). The session manager may open OVER
          // the New Session sheet, as Past Sessions did, and nothing opens the
          // create sheet while the manager is up, so when both are open the
          // manager is the one on top and this rung yields to its rung below.
          e.preventDefault();
          e.stopPropagation();
          // PHASE 90.2. Escape does nothing at all while a copy is running on
          // another machine. Closing the sheet then would throw away the answer
          // to a write that is happening on somebody else's computer, and the
          // counterpart block has one sentence on screen saying so. The key is
          // still swallowed, so it reaches neither the sheet nor a session.
          if (escapeMayCloseCreateSheet()) s.setCreateOpen(false);
        } else if (s.newProjectOpen) {
          e.preventDefault();
          e.stopPropagation();
          s.setNewProjectOpen(false);
        } else if (s.remoteProjectOpen) {
          // PHASE 90.3. The folder panel inside this sheet stops its own
          // Escape, so this only ever closes the sheet itself.
          e.preventDefault();
          e.stopPropagation();
          s.setRemoteProjectOpen(false);
        } else if (s.shortcutsOpen) {
          e.preventDefault();
          e.stopPropagation();
          // Phase 86: the overlay's search field owns the first Escape while
          // it holds text. Losing the whole sheet because you wanted to undo
          // a query is the wrong trade, and this ladder is the only place
          // that can make the call, because it is capture-phase on window and
          // runs before anything inside the overlay.
          if (!shortcutSearchTookEscape()) s.setShortcutsOpen(false);
        } else if (s.sessionSheet !== null) {
          // Phase 293. ONE rung for the session manager, and where it sits is
          // the rule. It is ABOVE `s.overview` and ABOVE `s.sessionFocus`:
          // under an open sheet the focus rung below would take this key and
          // leave focus mode behind the scrim without closing anything, which
          // is a defect the old Past Sessions modal had. The rungs above this
          // one are layers whose doors are refused while the sheet is open,
          // and the two palettes, which open over any layer and own their
          // Escape by design. One that is up anyway is drawn OVER the sheet,
          // so it is rightly asked first.
          //
          // The sheet is asked first, through the leaf it registers a closure
          // on while mounted, the way the shortcuts rung asks its search
          // field: a non-empty search, a running batch, a batch panel and an
          // open expansion each take one Escape before the sheet closes. A
          // held key closes ONE layer, so a repeat is swallowed and ignored.
          e.preventDefault();
          e.stopPropagation();
          if (e.repeat) return;
          if (!sessionSheetTookEscape()) closeSessionManager();
        } else if (s.overview !== null) {
          // Phase 137. Escape steps out of the Catch Me Up page. A
          // conversation opened from the project view goes back to the
          // project view, and anything else leaves. The rung sits above
          // session focus because the page draws over the whole work area,
          // so while it is open Escape can only mean the page.
          //
          // Phase 137.2. The ask rail is asked first. While the keyboard is
          // in the rail, Escape returns the keyboard to the conversation and
          // must not also step the page back, and only this ladder can make
          // that call because it is capture phase on window and runs before
          // any handler on the page.
          //
          // Phase 143, moved in Phase 147. The story panel is asked before
          // the rail. It opens under a session's row on the project view,
          // and while it is open Escape closes it and does nothing else.
          e.preventDefault();
          e.stopPropagation();
          if (storyTookEscape()) return;
          if (askRailTookEscape()) return;
          void backOrLeaveOverview();
        } else if (s.sessionFocus && !inTerminal) {
          // Phase 80.1. Escape leaves session focus, but ONLY when the
          // keyboard is not in a session. Escape inside a terminal belongs to
          // the agent. It is the key a person presses to interrupt Claude
          // Code, and taking it while they are typing into the very session
          // the mode exists to serve would be a worse bug than the one the
          // affordance fixes. This is a deliberate deviation from the Phase
          // 80.1 charter sentence "The same chord, Escape, or a View menu item
          // puts every region back". The way out stays discoverable through
          // the one-time tip the mode shows the first time it is entered.
          e.preventDefault();
          e.stopPropagation();
          void toggleSessionFocus();
        } else if (focusInsideSearch()) {
          // The Search view extends the same ladder INSIDE itself: clear the
          // query if there is one, else hand the keyboard to the results, else
          // give it back to the session. Three Escs from the box get you all
          // the way out, and none of them closes the view — losing your
          // results to a stray Esc is the thing this ordering prevents.
          e.preventDefault();
          e.stopPropagation();
          const search = useSearch.getState();
          const inBox =
            document.activeElement instanceof HTMLInputElement &&
            document.activeElement.dataset['slot'] === 'search-input';
          if (inBox && search.query.length > 0) search.clear();
          else if (inBox && focusResultsList()) {
            /* focus moved into the list */
          } else focusTerminal();
        }
        // else: Esc belongs to the terminal / focused control.
        return;
      }

      // F2 — rename the focused sidebar row when focus is inside the
      // sessions list (§4 "rename focused item"); anywhere else (terminal,
      // editor) it renames the active session.
      if (e.key === 'F2') {
        if (s.sessionSheet !== null) {
          // Phase 293. THIS branch is the one that matters, not the menu arm.
          // No row in the session manager stamps `data-session-id`, so the
          // line below would resolve to the ACTIVE session, and this ladder
          // runs before the native accelerator: a person with focus on sheet
          // row X who pressed F2, typed and pressed Enter renamed the session
          // BEHIND the scrim, through an input whose autoFocus had just pulled
          // the keyboard out of the sheet. Under the sheet F2 opens the focused
          // row's own rename, when the sheet is the top layer, and otherwise
          // does nothing. It is swallowed either way so `rename-session` never
          // arrives a few milliseconds later.
          e.preventDefault();
          e.stopPropagation();
          if (!e.repeat && sheetIsTopLayer()) renameFocusedManageRow();
          return;
        }
        const renameId = focusedSessionRowId() ?? s.activeSession()?.id ?? null;
        if (renameId !== null && s.renamingSessionId === null) {
          e.preventDefault();
          e.stopPropagation();
          s.setRenaming(renameId);
        }
        return;
      }

      // F4 / ⇧F4 — walk the search results from ANYWHERE, previewing each.
      // Only claimed when there is a result set to walk, so the key stays
      // available to whatever else might want it in an empty app.
      if (e.key === 'F4' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (useSearch.getState().stepResult(e.shiftKey ? -1 : 1)) {
          e.preventDefault();
          e.stopPropagation();
        }
        return;
      }

      // ⌥⌘C / ⌥⌘W / ⌥⌘R — the three search modifiers, ONLY while the keyboard
      // is inside the Search view. Scoped deliberately: they are ⌥⌘ chords
      // that would otherwise fire while someone is typing into a session.
      if (e.metaKey && e.altKey && !e.ctrlKey && focusInsideSearch()) {
        const search = useSearch.getState();
        const key = e.key.toLowerCase();
        // ⌥ rewrites e.key on letters (⌥C is 'ç'), so match on the physical
        // key as well — the same reason the split-navigation handler below is
        // a separate branch.
        const code = e.code;
        if (key === 'c' || code === 'KeyC') {
          e.preventDefault();
          search.toggleCaseSensitive();
          return;
        }
        if (key === 'w' || code === 'KeyW') {
          e.preventDefault();
          search.toggleWholeWord();
          return;
        }
        if (key === 'r' || code === 'KeyR') {
          e.preventDefault();
          search.toggleRegex();
          return;
        }
      }

      // ⌃Tab / ⌃⇧Tab — next / previous project tab.
      if (e.ctrlKey && !e.metaKey && e.key === 'Tab') {
        e.preventDefault();
        s.cycleProject(e.shiftKey ? -1 : 1);
        return;
      }

      // ⌃⇧G — Source Control view. This branch is what actually runs (the
      // renderer precedes the accelerator); the menu item mirrors it as
      // 'show-scm' so the shortcut is discoverable.
      if (
        e.ctrlKey &&
        e.shiftKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'g'
      ) {
        e.preventDefault();
        showViewAction('scm');
        return;
      }

      // ⌃⇧C — Context view (Phase 22). Registered beside ⌃⇧G because it is the
      // same gesture on the same rail. ⇧⌘C is deliberately NOT used: DESIGN.md
      // §4 uses it as the worked example of a per-agent hotkey the user records
      // for themselves, and taking it would make the documented example
      // un-recordable.
      if (
        e.ctrlKey &&
        e.shiftKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'c'
      ) {
        e.preventDefault();
        showViewAction('context');
        return;
      }

      // ⌃⇧A — Architecture view (Phase 63). Registered beside its two siblings
      // for the reason recorded at src/renderer/terminal/keys/index.ts:10-15: a
      // page-side preventDefault suppresses an application-menu accelerator, so
      // a view chord that exists only as an accelerator is the one this ladder
      // reaches first and swallows. The menu item in ./menu-actions.ts runs the
      // same body, so the row and the chord cannot drift.
      if (
        e.ctrlKey &&
        e.shiftKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'a'
      ) {
        e.preventDefault();
        showViewAction('arch');
        return;
      }

      // ⌃⇧P — Aim at a Promise (Phase 64). Registered here beside the three
      // view chords for the same reason they are: a page-side preventDefault
      // suppresses an application-menu accelerator, so a chord that existed
      // only as an accelerator would be the one this ladder reaches first and
      // swallows. The Session menu row in ./menu-actions.ts runs the same
      // body, so the row and the chord cannot drift.
      //
      // It opens NO VIEW. The picker raises a native menu over the session the
      // person is already in and puts what they pick into that session's
      // prompt, and nothing is sent until they press Return.
      //
      // IT IS THE ONE CHORD IN THIS FAMILY THAT IS GUARDED, and the integrator
      // added the guard. The three above it toggle a sidebar view, which is
      // harmless behind a sheet. This one types into a session, and behind a
      // modal the person cannot see the session it would type into. The Session
      // menu row refuses in exactly that state, and two paths that the comments
      // in both files call the same body have to actually be the same.
      //
      // `focusChordSwallowed()` rather than `modalLayerOpen()`, which is what
      // the menu row asks: it is the same answer plus Quick Open and Go to
      // Symbol, and both of those own the keyboard while they are open. The
      // menu row cannot be clicked while either holds the keyboard, so the
      // stricter answer is the one that makes the two paths agree rather than a
      // second rule.
      if (
        e.ctrlKey &&
        e.shiftKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'p'
      ) {
        e.preventDefault();
        if (focusChordSwallowed()) return;
        void openAimPicker();
        return;
      }

      if (!meta) return;

      // ⇧⌘U — Catch Me Up (Phase 137.1). Phase 137 put the page on ⌃⇧U
      // because cursor's defaultHotkeyHint was 'u'; this phase moved that
      // hint to 's' and gave the page the chord the operator asked for.
      //
      // THE PERSON'S OWN CHORD WINS. ⇧⌘U was recordable as a per-agent
      // hotkey before this phase reserved it, so a recorded ⇧⌘U may exist.
      // This ladder runs before the native accelerators, and preventDefault
      // here would suppress them, so when a recorded hotkey owns the chord
      // this branch does nothing at all: the event runs on to the menu,
      // where the Session menu's recorded item precedes the View menu's
      // Catch Me Up item and takes the accelerator. Without a recorded
      // owner this branch is the one that runs, and the View menu row
      // mirrors it as 'show-overview' for discoverability.
      if (e.shiftKey && e.key.toLowerCase() === 'u') {
        // Phase 293. Under the session manager the chord does nothing, and it
        // is swallowed so neither menu row that carries it fires: the page
        // would open UNDER the sheet. It is asked before the yield below, so a
        // recorded per-agent ⇧⌘U starts no session behind the scrim either.
        // This asks about the sheet and not about `modalLayerOpen()`, which
        // counts the page itself, because the chord must still CLOSE a page.
        //
        // Phase 291. The same under every other sheet or palette over the
        // work (`otherLayerOpen()` and New Session): the page closed behind
        // the shortcuts sheet, and the sheet's close then had nothing drawn
        // to give the keyboard to.
        if (s.sessionSheet !== null || s.createOpen || otherLayerOpen()) {
          e.preventDefault();
          return;
        }
        if (overviewChordYields()) return;
        e.preventDefault();
        void toggleOverview('chord');
        return;
      }

      // ⇧⌘↩, session focus (Phase 80.1). Registered above the shift chords
      // below because it is matched on e.key === 'Enter' rather than on a
      // letter, and Shift does not rewrite it.
      //
      // ⇧⌘C is NOT this chord, and the reason is the same one written against
      // ⌃⇧C above. DESIGN.md §4 uses ⇧⌘C as the worked example of a per-agent
      // hotkey, and Claude Code's defaultHotkeyHint is 'c'. ⇧⌘↩ is free in
      // KEYMAP, macOS reserves no Enter chord, and macOS never delivers a
      // Command chord to a pty, so no agent CLI can want it either.
      //
      // preventDefault runs even when the chord is swallowed. The native View
      // row carries the same accelerator and arrives about 5 ms later, so
      // letting it through would play the flight behind the open sheet that
      // the swallow exists to protect.
      if (e.shiftKey && e.key === 'Enter') {
        e.preventDefault();
        if (!focusChordSwallowed()) void runFillChord();
        return;
      }

      // ⌘⇧F — Search view. Registered HERE, above the inEditable guard,
      // for the reason the guard exists: the search box IS a text field, and
      // ⌘⇧F pressed inside it must still work (it selects what is there so
      // you can retype). Same placement as ⌘⇧E, same reason.
      if (e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        showSearchAction();
        return;
      }

      // ⌘⇧O — go to symbol. `@` when a file is open, `#` otherwise.
      if (e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        useSymbols.getState().openPalette();
        return;
      }

      // ⌘⇧E — Explorer view (mirrored by the menu's 'show-explorer').
      if (e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        showViewAction('explorer');
        return;
      }

      // Never act on ⌘-chords while a text field is being edited, except
      // the layer togglers that make sense anywhere.
      const inEditable =
        e.target instanceof HTMLElement &&
        (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') &&
        !inTerminal;

      switch (e.key) {
        case 't':
          e.preventDefault();
          // Phase 293. Under the session manager ⌘T returns before it acts:
          // today it opens the New Session sheet BEHIND Past Sessions with the
          // keyboard in a field nobody can see. Prevented first, so the menu
          // row never fires. ⌘J and ⌘/ below are different, and say why.
          if (s.sessionSheet !== null) return;
          if (s.projects.length === 0) {
            s.toast('info', `Open a project first (${keyDisplay('project.open')})`);
          } else if (isSharedMachineId(s.projects.find((p) => p.id === s.activeProjectId)?.machineId)) {
            // PHASE 378 (build/p378/SPEC.md D32), as the menu row says it:
            // a joined project's sessions start on the Mac that shared it.
            s.toast('info', NO_NEW_SESSION_HERE);
          } else if (s.bootBlock === null) {
            s.setCreateOpen(true);
          }
          return;
        case 'o':
          e.preventDefault();
          void s.openProject();
          return;
        case 'j':
          e.preventDefault();
          // Phase 293, the fix round (W6). Today ⌘J draws its list ABOVE Past
          // Sessions and a person uses it there. Under the manager it closes
          // the manager first and then opens, so the person gets the list and
          // nothing is stacked on the sheet: the list's rows act with no sheet
          // host, and over the sheet they reached a session behind it.
          if (s.sessionSheet !== null) {
            leaveSessionManagerFor(() => useApp.getState().setAttentionOpen(true));
            return;
          }
          s.setAttentionOpen(!s.attentionOpen);
          return;
        case 'p':
          // ⌘P — quick open. Registered ABOVE the `inEditable` guard's users
          // on purpose: the palette's own input is a text field, and pressing
          // ⌘P again inside it must widen the scope rather than do nothing.
          // (The palette handles the in-field case itself; this branch is the
          // one that opens it from anywhere else, terminal included.)
          if (e.shiftKey) return;
          e.preventDefault();
          useQuickOpen.getState().toggleOrOpen();
          return;
        case '/':
          e.preventDefault();
          // Phase 293, the fix round (W6): the same as ⌘J, for the same reason.
          if (s.sessionSheet !== null) {
            leaveSessionManagerFor(() => useApp.getState().setShortcutsOpen(true));
            return;
          }
          s.setShortcutsOpen(!s.shortcutsOpen);
          return;
        case 'b':
          if (inEditable) return;
          e.preventDefault();
          s.toggleSidebar();
          return;
        case 'w':
          // ⌘W closes editor tabs only — NEVER a session or project.
          // Swallowed here; the editor panel's bubble-phase listener (or
          // the native menu's Close Editor Tab) performs the close.
          e.preventDefault();
          return;
        default:
          break;
      }

      // ⌘1…⌘9 — project tabs, in the visual tab order. ⌘1-⌘8 are positions
      // and ⌘9 is the LAST tab however many are open (Phase 12.12 item 3):
      // "the ninth" left every project past nine unreachable, which is the
      // reason browsers settled on this convention. digitToIndex is the same
      // module the tabs' ⌘-held hints read, so the hint cannot promise a jump
      // this handler would not make.
      if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        const index = digitToIndex(
          parseInt(e.key, 10),
          s.orderedProjects().length
        );
        if (index !== null) s.setActiveProjectByIndex(index);
        return;
      }
    };

    // ⌘⌥ arrows — split focus navigation (S4A): geometric nearest split in
    // that direction; at the surface's top/bottom edge ↓/↑ continue to the
    // next/previous surface, so unsplit surfaces cycle sessions exactly as
    // before. ←/→ at an edge: no-op. (Separate handler branch since altKey
    // changes e.key on letters but not on arrows.)
    //
    // THE FOCUSED SURFACE OWNS ITS ARROWS. Phase 12 gave the editor ⌘⌥←/→
    // for its tab strip; this handler is capture-phase, so without the
    // guard below one ⌘⌥→ would move split focus AND cycle a tab. While the
    // keyboard is inside the editor panel the chord is the editor's; ⌘⇧[/]
    // still cycles tabs from anywhere.
    const NAV_KEYS: Record<string, NavDir> = {
      ArrowDown: 'down',
      ArrowUp: 'up',
      ArrowLeft: 'left',
      ArrowRight: 'right'
    };
    const onKeyDownArrows = (e: KeyboardEvent): void => {
      if (!(e.metaKey && e.altKey && !e.ctrlKey)) return;
      const dir = NAV_KEYS[e.key];
      if (dir === undefined) return;
      // Phase 293, the fix round (the press attack's P1). Under the session
      // manager the chord moves nothing. It selected another session BEHIND
      // the sheet and its terminal took the keyboard, so the next characters
      // reached an agent nobody could see. Prevented, so the Session menu's
      // Next and Previous Session rows, which share the chord, never fire.
      if (useApp.getState().sessionSheet !== null) {
        e.preventDefault();
        return;
      }
      const el = document.activeElement;
      if (el instanceof Element && el.closest('.ed-panel') !== null) return;
      e.preventDefault();
      useLayout.getState().navigate(dir);
    };

    window.addEventListener('keydown', onKeyDown, { capture: true });
    window.addEventListener('keydown', onKeyDownArrows, { capture: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('keydown', onKeyDownArrows, {
        capture: true
      });
    };
  }, []);
}
