/**
 * Where the keyboard goes when a layer is declined (Phase 291.1).
 *
 * A layer that takes the keyboard when it opens (a palette's input, a
 * confirmation's button, New Session's name field) drops it on `body` when it
 * leaves the document, and what the person typed next arrived in no session.
 * Phase 291 fixed that for the shortcuts sheet alone (./shortcuts-keyboard.ts).
 * This leaf is that record with the surface's selector as a parameter, so
 * Go to File, Go to Symbol, every confirmation, New Session and the sheet keep
 * one rule and nothing writes a second.
 *
 * THE RULE. Record what held the keyboard when the surface opened (never
 * `body`, never the surface itself). A DECLINE (Escape, Cancel, a click
 * outside) is a close that did nothing, so it owes the keyboard back: to the
 * recorded place, else to the terminal (./keyboard-return.ts). A close that
 * is the surface's own action (a file or symbol picked, a confirm button,
 * Create) is `forget`: it gives nothing, and lands exactly where it did
 * before this phase. None of these surfaces hides the work, so nothing
 * waits; and because the keyboard is back at once, a key held through the
 * close has its repeats swallowed until a fresh press (`holdKeyRepeats`).
 *
 * It imports the helper and the terminal's rule and nothing else, so a store
 * and a component can both ask it without loading a surface.
 */

import {
  giveKeyboardBack,
  holdKeyRepeats,
  keyboardIsUnclaimed
} from './keyboard-return';
import { focusTerminal } from './session-focus';

export interface LayerKeyboard {
  /** Called as the surface opens, before its own control takes the keyboard. */
  remember(): void;
  /** Called by a close that is the surface's own action: gives nothing. */
  forget(): void;
  /**
   * Called by a decline, once per open. A keyboard the person has put
   * somewhere outside the surface is theirs and is left alone; otherwise it
   * goes back where it was, or to the terminal when that place is gone or
   * nothing was recorded.
   */
  giveBack(): void;
}

export function layerKeyboard(selector: string): LayerKeyboard {
  let origin: HTMLElement | null = null;
  /** True from the open until the close has paid or forgotten what it owed. */
  let owed = false;
  return {
    remember() {
      // A store driven with no live document (a test of a palette's rows)
      // has no keyboard to record, and owes nothing back.
      if (typeof document === 'undefined' || !('activeElement' in document)) {
        return;
      }
      const active = document.activeElement as HTMLElement | null;
      const inside = active !== null && active.closest(selector) !== null;
      // Asked to open again while open (⌘⇧O re-scoping): the surface's own
      // control is never the place to go back to, so the first record stands.
      if (owed && inside) return;
      owed = true;
      origin =
        active !== null && active !== document.body && !inside ? active : null;
    },
    forget() {
      owed = false;
      origin = null;
    },
    giveBack() {
      if (!owed) return;
      owed = false;
      const place = origin;
      origin = null;
      if (!keyboardIsUnclaimed(selector)) return;
      // Phase 291's fix round: the key that closed the layer may still be
      // down, and its repeats would act on what takes the keyboard now.
      holdKeyRepeats();
      giveKeyboardBack(place, focusTerminal);
    }
  };
}

/** The shortcuts sheet (Phase 291), through ./shortcuts-keyboard.ts. */
export const sheetKeyboard = layerKeyboard('.modal-shortcuts');
/** Go to File, ⌘P (../quickopen/store.ts). */
export const quickOpenKeyboard = layerKeyboard('.qo-panel');
/** Go to Symbol, ⌘⇧O (../search/symbols-store.ts). */
export const symbolKeyboard = layerKeyboard('.symbol-palette');
/** Every confirmation, End Session's among them (./ConfirmDialog.tsx). */
export const confirmKeyboard = layerKeyboard('[role="alertdialog"]');
/** New Session, ⌘T (./CreateSessionModal.tsx). */
export const createKeyboard = layerKeyboard('.modal[aria-label="New session"]');
