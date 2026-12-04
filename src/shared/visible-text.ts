/**
 * A string another Mac sent, held before it is stored or drawn (Phase 379,
 * build/p379/SPEC.md D34, the security review of Phase 378's commit).
 *
 * WHY A RULE OF ITS OWN. `sessionNameRefusal` (./session-names.ts) is the rule
 * a person's own typing meets, and the phone holds a Swift copy of it, so it
 * reads code units with no pattern and refuses only what a person could type
 * by accident. A name ANOTHER MAC sends is not typed by accident: it can be
 * built to read as another name. The attack on this phase's design planted 16
 * invisible shapes that pass the session name rule (a zero-width space inside
 * a name, a joiner, a word joiner, a byte order mark, a soft hyphen, a
 * variation selector, a tag, a bidi mark, a Hangul filler that draws blank), and
 * each made one name read as another or as nothing. So every NEW string this
 * phase takes from another Mac passes here before it is stored or drawn: the
 * way back's group label, its session names and a session page's name (each
 * first trimmed, cut to 120 UTF-16 units at a whole character and trimmed again,
 * in Phase 378.1's `sharedNameOf` order), the hub's text fields, every rules
 * file, and a received key name.
 *
 * WHAT IT REFUSES, wherever it stands, by FIVE CLAUSES, each named by property
 * where Unicode has one, so a character Unicode adds to a class later is
 * refused without another round (Phase 206 measured what a hand-written list
 * misses; src/shared/visible-name.ts made the same choice):
 *   - every `Cc` code point: C0 (tab, LF and CR only where a field allows
 *     lines), DEL and C1;
 *   - every `Cf` code point: the bidi marks, embeddings, overrides and isolates
 *     (U+061C, U+200E, U+200F, U+202A to U+202E, U+2066 to U+2069), the
 *     zero-width space, joiner and non-joiner, the word joiner and the invisible
 *     operators, the byte order mark, the soft hyphen, the tags;
 *   - every `Cs` code point: half of a surrogate pair (a whole pair is one
 *     astral code point and is judged as itself);
 *   - every `Default_Ignorable_Code_Point`: the invisible characters that are
 *     not format characters, which D34 lists (U+034F, U+115F, U+1160, U+17B4,
 *     U+17B5, U+180B to U+180F, U+3164, U+FE00 to U+FE0F, U+FFA0 and U+E0100
 *     to U+E01EF), and the code points Unicode reserves as invisible;
 *   - U+2028 and U+2029, the line and paragraph separators, which are in none
 *     of those classes, even where lines are allowed.
 * MEASURED ON 2026-12-03 (Unicode 17.0, node 22.23.1): every code point D34
 * names is in one of the five; the 267 assigned default-ignorable code points
 * that are not Cf are exactly D34's list, so the property refuses no assigned
 * code point D34 does not name; what it adds is the 3,769 Unicode reserves as
 * default-ignorable (U+2065, U+FFF0 to U+FFF8, the rest of U+E0000 to
 * U+E0FFF). D34's list is not spelled a second time in the pattern, where no
 * test could tell it from the property; src/shared/__tests__/p379-contract.test.ts
 * holds it by hand, one case per code point, against what the pattern refuses.
 * And a string with NO DRAWN CHARACTER: empty, or nothing but white space,
 * combining marks and U+2800 BRAILLE PATTERN BLANK, which draws an empty cell.
 *
 * STATED, NOT FIXED. A homoglyph passes (a Cyrillic small o, U+043E, for a
 * Latin one): the badge and the Mac's own label beside every shared name are
 * the mitigation. An emoji written with a joiner or a variation selector is
 * refused, because both are invisible characters the attack used; the same
 * emoji written as one code point passes.
 *
 * WHAT IT NEVER DOES. It never rewrites a string: it answers a refusal or null,
 * and the caller keeps the string or drops it whole (D34 says what a refused
 * name draws). It never folds case or normalises, and no sentence it answers
 * quotes the string, which may be built to read backwards. Every code point
 * below is written as a braced escape, so this file holds no invisible
 * character of its own.
 *
 * Pure: no platform, no state. It imports nothing.
 */

/** The text holds a character this rule refuses. */
export const VISIBLE_TEXT_CHARACTER = 'It holds a character Tortie does not use.';
/** The text is longer than the field's cap. */
export const VISIBLE_TEXT_LONG = 'It is too long.';
/** The text draws nothing a person could read. */
export const VISIBLE_TEXT_BLANK = 'It draws nothing.';

/** Refused wherever it stands, line breaks included: D34's five clauses. */
const REFUSED = /[\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}\u{2028}\u{2029}]/u;

/** Draws no character of its own: white space, a combining mark, the Braille blank. */
const BLANK = /[\p{White_Space}\p{M}\u{2800}]/u;

/** The three units a field that allows lines lets through: tab, LF and CR. */
const TAB = 0x09;
const LF = 0x0a;
const CR = 0x0d;

/**
 * Why `text` may not be stored or drawn, or null when it may.
 *
 * `lines` lets tab, LF and CR through (a note, a rules file); every other
 * control and both separators stay refused. `max` is the field's cap in UTF-16
 * units; absent means no cap here (a name is cut to its cap BEFORE it is asked).
 */
export function visibleTextRefusal(text: string, options?: { lines?: boolean; max?: number }): string | null {
  if (typeof text !== 'string') return VISIBLE_TEXT_BLANK;
  const max = options?.max;
  if (max !== undefined && text.length > max) return VISIBLE_TEXT_LONG;
  const lines = options?.lines === true;
  let drawn = false;
  // By code point, so a whole surrogate pair is one character and half of one
  // is a lone `Cs` unit.
  for (const point of text) {
    const code = point.codePointAt(0) ?? 0;
    if (lines && (code === TAB || code === LF || code === CR)) continue;
    if (REFUSED.test(point)) return VISIBLE_TEXT_CHARACTER;
    if (!drawn && !BLANK.test(point)) drawn = true;
  }
  return drawn ? null : VISIBLE_TEXT_BLANK;
}
