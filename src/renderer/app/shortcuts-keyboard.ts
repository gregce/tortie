/**
 * The shortcuts sheet's keyboard record, as a leaf (Phase 291).
 *
 * The sheet's search field takes the keyboard when it opens, and the field
 * leaves the document when it closes, so the keyboard fell to `body` by every
 * door that closes it (Escape, ⌘/ again, Help's row, a click on the scrim)
 * and what the person typed next arrived in no session. So the sheet records
 * what held the keyboard when it opened and gives it back there on close,
 * else to the terminal, the rule every give-back keeps
 * (./keyboard-return.ts). The sheet hides nothing, so nothing waits; and
 * because the keyboard is back at once, a key held through the close has
 * its repeats swallowed until a fresh press (`holdKeyRepeats`).
 *
 * It sits beside ./shortcuts-escape.ts for the same reason that leaf exists:
 * the sheet's share of a rule, held where a test can reach it without the
 * sheet.
 */

import {
  giveKeyboardBack,
  holdKeyRepeats,
  keyboardIsUnclaimed
} from './keyboard-return';
import { focusTerminal } from './session-focus';

const SHEET_SELECTOR = '.modal-shortcuts';

let sheetOrigin: HTMLElement | null = null;
/** True from the sheet's open until its close has paid what it owed. */
let owed = false;

/** Called as the sheet opens, before its field takes the keyboard. */
export function rememberKeyboardForTheSheet(): void {
  const active = document.activeElement as HTMLElement | null;
  owed = true;
  sheetOrigin =
    active !== null &&
    active !== document.body &&
    active.closest(SHEET_SELECTOR) === null
      ? active
      : null;
}

/**
 * Called as the sheet closes, once per open. A keyboard the person has put
 * somewhere outside the sheet is theirs and is left alone; otherwise it goes
 * back where it was, or to the terminal when that place is gone or nothing
 * was recorded.
 */
export function giveKeyboardBackFromTheSheet(): void {
  if (!owed) return;
  owed = false;
  const origin = sheetOrigin;
  sheetOrigin = null;
  if (!keyboardIsUnclaimed(SHEET_SELECTOR)) return;
  // The fix round: the key that closed the sheet may still be down, and its
  // repeats would act on what takes the keyboard now. One press, one layer.
  holdKeyRepeats();
  giveKeyboardBack(origin, focusTerminal);
}
