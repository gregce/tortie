/**
 * WHAT A JOINING MAC TAKES FROM ANOTHER MAC'S DOOR, HELD BEFORE IT IS KEPT OR
 * DRAWN (Phase 378.1, build/p3781/SPEC.md D1 to D12; the security review of
 * Phase 378's `52545d27`).
 *
 * A link names whatever door its author chose, so every string that door
 * answers is the author's. Phase 378 held the door's grids and shapes
 * (`./client.ts`), and its names and sentences reached the window as the door
 * spelled them: a right-to-left override drew `deploy-<U+202E>dorp` as
 * `deploy-prod` in the tab and the session rows, a line feed drew two names as
 * one, and the window title carried both to macOS. This module is the one
 * place they are held. It is pure, and the only module under
 * src/main/sharing/ that asks the name rule of a door's string.
 *
 * ## A name: the one name rule, after the cut (D1, D2)
 *
 * Three strings from a door are names: the sessions answer's first group
 * label (the project's name), every row's name, and the session page's name.
 * {@link sharedNameOf} trims one as the Mac trims a name, cuts it to
 * `SESSION_NAME_MAX_UNITS` (120) UTF-16 units, one fewer when the last kept is
 * the first half of a pair, trims again, and answers that cut when
 * `sessionNameRefusal` (src/shared/session-names.ts) passes it, else null. The
 * name kept and drawn is the trimmed cut, never the raw text the rule passed:
 * ECMAScript's trim takes a leading U+2028, so the rule passes
 * `<U+2028>claude-9`, and keeping the raw text would keep the separator.
 *
 * THE CUT COMES BEFORE THE RULE, ON PURPOSE. An honest name can pass 120 units
 * on the Mac that shares: the New Session sheet's Name field has no bound, a
 * folder or a tab is named what it is named, and the door clips a name at 200
 * units only. Refused, such a name would draw the fallback where Phase 378
 * drew the name, so it is cut, as an invite's name is (`inviteNameOf`,
 * src/main/pocket/invites.ts). A character the rule refuses past unit 120 is
 * cut away with the rest. No surface draws 120 units of a name.
 *
 * What a refused name becomes is the caller's: the project keeps the name it
 * had, and a row reads its last good name, else
 * {@link SHARE_SESSION_NAME_FALLBACK} (`./sessions.ts`, D3, D4).
 *
 * ## A sentence: written out (D6)
 *
 * The strip draws three of the door's sentences whole, on one line: the
 * screen's, a page's and a write's. A sentence is not a name, and refusing one
 * would say a Mac that answered is not answering, so {@link heldSentence}
 * writes it out by the house's rule for untrusted text inside a sentence,
 * `visibleName` (src/shared/visible-name.ts, Phase 274.3): every character
 * with no glyph of its own is drawn as its code, `<U+202E>`, line marks,
 * controls and bidi controls among them. A half of a pair that stands alone,
 * which `visibleName` passes, is made U+FFFD first, which is what the window
 * draws for one anyway. Then it is cut to {@link SHARE_SENTENCE_MAX_UNITS},
 * the screen's and a page's own cap, which a write's sentence lacked (100,007
 * units reached the window at the parent). An honest sentence holds none of
 * these characters and comes back byte for byte.
 *
 * Only the first 1,002 units of a sentence are read, and that never moves the
 * answer: a character is written out as itself or longer, so the first 1,000
 * units written come only from characters that start inside the first 1,000,
 * and of those only a joiner looks past itself, one character, at most two
 * units. A write's sentence can be as long as the door's answer cap, two
 * megabytes, and written out whole it held main's thread for 83 ms (measured
 * by this phase's builder at a load average of 50).
 *
 * ## The three direction marks, refused here (Phase 379)
 *
 * The left-to-right, right-to-left and Arabic letter marks (U+200E, U+200F,
 * U+061C) pass the name rule, as they pass the phone's rename since Phase 349,
 * and a right-to-left mark moves the neutral characters and digits beside it
 * (`prod<U+200F>-21` draws `prod21-`, and 378.1's verifier measured
 * `x-1<U+200F>2<U+200F>3` drawing `x-132`), so it could make one name read as
 * another. Phase 378.1 stated it and carried the joining Mac's own refusal to
 * the next phase; Phase 379 (build/p379/SPEC.md §As built) makes it HERE, in
 * {@link sharedNameOf} alone, after the rule passed: a name from a door holding
 * one of the three reads as refused, as an override does. The shared rule
 * (src/shared/session-names.ts) and the phone's vectors do not move, and the
 * Mac that shares is not asked anything new.
 *
 * ## Stated, not fixed (D12)
 *
 * The zero-width characters still pass the name rule here, as they pass the
 * phone's rename since Phase 349 (Phase 379's own new strings are held to
 * `visibleTextRefusal`, which refuses them; moving these names to it is its
 * one-line follow-up, his Q1 default). Look-alike letters
 * and two rows of one name pass, as on the Mac. An honest name holding a
 * refused character (a pasted tab or bidi mark, a session renamed outside
 * Tortie) reads as its last good name or the fallback where Phase 378 drew it
 * raw: the rule cannot tell it from a hostile one, which is the point.
 *
 * Pure: no clock, no state, no log call.
 */

import { SESSION_NAME_MAX_UNITS, sessionNameRefusal, trimmedSessionName } from '@shared/session-names';
import { visibleName } from '@shared/visible-name';

/** What a shared session reads as when no name the door gave it this run passed the rule (D4). Two words, as `A Mac`. */
export const SHARE_SESSION_NAME_FALLBACK = 'A session';

/** The most UTF-16 units a door's sentence is drawn with: the screen's and a page's own cap (D6). */
export const SHARE_SENTENCE_MAX_UNITS = 1_000;

/**
 * How much of a door's sentence is read before it is written out: the cap,
 * and the two units a joiner at its last unit looks ahead. Never moves the
 * answer (this file's header).
 */
const SENTENCE_READ_UNITS = SHARE_SENTENCE_MAX_UNITS + 2;

/** What a half of a pair that stands alone becomes in a sentence: U+FFFD. */
const REPLACEMENT = String.fromCharCode(0xfffd);

function isHighHalf(unit: number): boolean {
  return unit >= 0xd800 && unit <= 0xdbff;
}

function isLowHalf(unit: number): boolean {
  return unit >= 0xdc00 && unit <= 0xdfff;
}

/** `text` cut to `max` UTF-16 units, one fewer when the last kept is the first half of a pair. */
function cutWhole(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return isHighHalf(cut.charCodeAt(cut.length - 1)) ? cut.slice(0, -1) : cut;
}

/**
 * The three direction marks a name from a door may not hold on this Mac
 * (Phase 379; 378.1's D12 stated them): U+200E, U+200F and U+061C. Read one
 * code unit at a time, as the name rule reads, and asked only here.
 */
const DIRECTION_MARKS: ReadonlySet<number> = new Set([0x200e, 0x200f, 0x061c]);

function holdsDirectionMark(name: string): boolean {
  for (let i = 0; i < name.length; i += 1) if (DIRECTION_MARKS.has(name.charCodeAt(i))) return true;
  return false;
}

/**
 * A NAME FROM A DOOR, HELD (D2): trimmed, cut to 120 units at a whole
 * character, trimmed again, and that cut when the one name rule passes it and
 * it holds none of the three direction marks (Phase 379); null for anything
 * else, a value that is not a string among them.
 */
export function sharedNameOf(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const name = trimmedSessionName(cutWhole(trimmedSessionName(raw), SESSION_NAME_MAX_UNITS));
  return sessionNameRefusal(name) === null && !holdsDirectionMark(name) ? name : null;
}

/** Every half of a pair that stands alone made U+FFFD, read one unit at a time. A whole pair stays. */
function wholePairs(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const unit = text.charCodeAt(i);
    if (isHighHalf(unit) && i + 1 < text.length && isLowHalf(text.charCodeAt(i + 1))) {
      out += text.slice(i, i + 2);
      i += 1;
    } else {
      out += isHighHalf(unit) || isLowHalf(unit) ? REPLACEMENT : text.charAt(i);
    }
  }
  return out;
}

/**
 * A SENTENCE FROM A DOOR, HELD (D6): a half that stands alone made U+FFFD,
 * then written out by `visibleName`, then cut to 1,000 units at a whole
 * character. Null stays null.
 */
export function heldSentence(raw: string | null): string | null {
  if (raw === null) return null;
  return cutWhole(visibleName(wholePairs(cutWhole(raw, SENTENCE_READ_UNITS))), SHARE_SENTENCE_MAX_UNITS);
}
