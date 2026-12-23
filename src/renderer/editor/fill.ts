/**
 * Fill mode's one toggle (Phase 18, moved here in Phase 165).
 *
 * This function used to live in `./EditorPanel.tsx`, and two eager modules
 * reached it there, being `src/renderer/app/menu-actions.ts` for the View
 * menu item and `src/renderer/app/fill-chord.ts` for the chord. Phase 165
 * made the panel lazy, and a leaf that imports the panel's own module for one
 * function drags the whole panel, the diff surface, the Monaco host and the
 * shiki family back into the entry chunk. So the function lives in a file of
 * its own that reaches only the two stores and the geometry, and the panel
 * imports it from here for its own button.
 *
 * Nothing about what it does moved. With no file open it is a no-op: there is
 * nothing to fill the window with, and a layout change with no visible
 * subject reads as a bug. Same in overlay mode, where the editor already
 * covers the terminal area. The button, the chord and the menu item all call
 * this one function, so the three cannot drift.
 *
 * THE KEYBOARD SINCE PHASE 291. While the editor fills the window,
 * ./editor.css holds the terminal region at `display: none`, and an element
 * that is not drawn refuses the keyboard. Every close of the editor is a
 * store write, so a close that gave the keyboard to the terminal in its own
 * task left it on `body`, and what the person typed next arrived in no
 * session (measured at the parent by ⌘E, ⌘W, View → Editor and Close Editor
 * Tab after ⇧⌘B). So the toggle records what held the keyboard when the
 * editor was filled, and `afterTheEditorFill` waits for the filled panel to
 * leave the work row and gives the keyboard back there, else to the
 * terminal. The wait is ../app/keyboard-return.ts's one observer, the same
 * one Catch Me Up's leave asks. With nothing filled the close acts in its own
 * task, exactly as it always did.
 */

import { editorIsOverlay } from '../state/chrome-geometry';
import { liveChromeGeometry, useApp } from '../state/store';
import { useEditor } from './store';
import {
  giveKeyboardBack,
  keyboardIsUnclaimed,
  whenGone
} from '../app/keyboard-return';

/** The panel's class while it fills the work row (./EditorPanel.tsx). */
const FILLED_PANEL = '.ed-panel.ed-fill';
const PANEL = '.ed-panel';

/**
 * What held the keyboard when the editor was filled, and null when nothing
 * did. Spent by the close that gives it back.
 */
let fillOrigin: HTMLElement | null = null;
/** The cancel of a close's wait that has not been answered yet. */
let fillReturn: (() => void) | null = null;

function dropFillReturn(): void {
  fillReturn?.();
  fillReturn = null;
}

function filledPanel(): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  return document.querySelector<HTMLElement>(FILLED_PANEL);
}

/** `document.activeElement` unless it is nothing, which reads as `body`. */
function keyboardHolder(): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const active = document.activeElement as HTMLElement | null;
  return active === null || active === document.body ? null : active;
}

export function toggleEditorFill(): void {
  const app = useApp.getState();
  if (app.editorFill !== null) {
    app.exitEditorFill();
    return;
  }
  const ed = useEditor.getState();
  // PHASE 260: the strip on screen is the active project's.
  if (!ed.panelOpen || ed.visibleTabs().length === 0) return;
  const { windowWidth, workArea } = liveChromeGeometry();
  if (editorIsOverlay(windowWidth, workArea)) return;
  // PHASE 291: the editor filled again before a close's wait was answered,
  // so that close no longer owes anybody the keyboard.
  dropFillReturn();
  fillOrigin = keyboardHolder();
  app.enterEditorFill();
}

/**
 * Run a close's keyboard return once the editor no longer fills the work row
 * (Phase 291).
 *
 * With no filled panel in the document `then` runs in this task, which is
 * the path every close took before this phase. Otherwise it waits for the
 * panel to leave the row or lose its fill class. Then, only when the keyboard
 * is still on nothing (the person did not put it somewhere in between), it
 * goes back to what held it when the editor was filled, and to `then` when
 * that place cannot take it. A place inside the editor panel has gone with
 * the panel, so the file's own text sends the keyboard to the terminal, which
 * is what the same close gives when the editor does not fill.
 */
export function afterTheEditorFill(then: () => void): void {
  dropFillReturn();
  const origin = fillOrigin;
  const panel = filledPanel();
  const row = panel?.parentElement ?? null;
  if (panel !== null && row !== null) {
    fillReturn = whenGone(
      () => filledPanel() !== null,
      [
        [row, { childList: true }],
        [panel, { attributes: true, attributeFilter: ['class'] }]
      ],
      () => {
        fillReturn = null;
        fillOrigin = null;
        if (!keyboardIsUnclaimed()) return;
        const place =
          origin !== null && origin.closest(PANEL) === null ? origin : null;
        giveKeyboardBack(place, then);
      }
    );
    if (fillReturn !== null) return;
  }
  fillOrigin = null;
  then();
}
