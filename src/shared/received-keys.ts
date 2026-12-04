/**
 * Which builder key NAMES may be sent to another Mac and received from one, and
 * which VALUES (Phase 379, build/p379/SPEC.md D23, D24).
 *
 * AN ALLOW SHAPE, NEVER A DENY LIST. A received name is a variable another
 * Mac sets in a session that may run with its permission prompts off. The attack
 * on this phase's keys design ran 36 names past the deny list it proposed, and
 * 30 of them moved what a program loads, runs or talks to (`PERL5LIB`,
 * `RUBYLIB`, `NODE_PATH`, `MAKEFILES`, `RUSTC_WRAPPER`, `GOFLAGS`, a mixed-case
 * `npm_config_` name, `CLAUDE_ENV_FILE`, …); three of them ran a planted program.
 * No list of what is dangerous can be complete, so a name is accepted only when
 * it has the shape of a key:
 *
 *   - `^[A-Z][A-Z0-9_]{0,63}$`: capital letters, digits and underscores, a
 *     letter first, at most 64;
 *   - ending `_API_KEY`, `_TOKEN`, `_SECRET` or `_KEY`;
 *   - holding none of `_FILE`, `_PATH`, `_DIR`, `_HOME`, `_CONFIG`, `_OPTS`,
 *     `_OPTIONS`, `_URL`, `_COMMAND` or `_HELPER` anywhere, each a word that
 *     points a program at a place or a command rather than naming a secret;
 *   - not one of Claude Code's own sign-in variables
 *     ({@link CLAUDE_SIGN_IN_NAMES}): a sign-in is only that person's, so his
 *     is never sent and the second person's is never replaced;
 *   - and refused by nothing `envPassthroughRefusal` refuses
 *     (./agent-overlay.ts), so a `GMUX_`, `TORTIE_`, `DYLD_` or `LD_` name that
 *     has a key's shape is still refused. D23 names both rules; this function
 *     asks the second itself, so the one call the second Mac makes on a release
 *     holds a name to both.
 *
 * His Mac offers a name only when it passes; the second Mac holds every name of
 * a release to the same function, and one name that fails refuses the release
 * WHOLE (D23). The sentences are for the picker: a name already passed the
 * shape before a sentence quotes it, so no sentence holds a character the shape
 * refuses.
 *
 * A VALUE (D24) is printable ASCII, `0x21` to `0x7E`, with no `"`, `'`, `` ` ``
 * or `\`, not leading with `/`, `~` or `.` (a key, never a path), and at most
 * {@link SHARED_KEY_VALUE_MAX} bytes. A value that fails is not sent and is
 * counted. NO SENTENCE HERE QUOTES A VALUE, OR ANY PART OF ONE: a refusal can
 * reach a log or a renderer, and a value never may. The release's own caps (16
 * keys, 8,192 bytes in all) are the sender's to count, over the constants in
 * ./shared-projects.ts.
 *
 * Pure: no platform, no state.
 */

import { envPassthroughRefusal } from './agent-overlay';
import { SHARED_KEY_VALUE_MAX } from './shared-projects';

/** Claude Code's own sign-in variables (D23, his question Q2): never sent, never received. */
export const CLAUDE_SIGN_IN_NAMES: readonly string[] = Object.freeze([
  'ANTHROPIC_API_KEY',
  'ANTHROPIC_AUTH_TOKEN',
  'CLAUDE_CODE_OAUTH_TOKEN'
]);

/** The shape of a key's name. */
const KEY_NAME = /^[A-Z][A-Z0-9_]{0,63}$/;

/**
 * A key's name ends in one of these. D23 names four; `_API_KEY`, the fourth,
 * ends in `_KEY`, so it is not spelled a second time where no test could tell
 * it from `_KEY`.
 */
const KEY_ENDINGS: readonly string[] = ['_TOKEN', '_SECRET', '_KEY'];

/** A key's name holds none of these, anywhere. */
const KEY_DENIED_WORDS: readonly string[] = [
  '_FILE',
  '_PATH',
  '_DIR',
  '_HOME',
  '_CONFIG',
  '_OPTS',
  '_OPTIONS',
  '_URL',
  '_COMMAND',
  '_HELPER'
];

/** A name that is not a key's shape. Quotes nothing: the name may hold anything. */
export const RECEIVED_KEY_NAME_SHAPE =
  'A key name is up to 64 capital letters, digits and underscores, starting with a letter.';

/** A name with a key's characters and not a key's ending. */
export const RECEIVED_KEY_NAME_ENDING = 'A key name ends in _API_KEY, _TOKEN, _SECRET or _KEY.';

/** A name holding a word that points a program at a place or a command. */
export const receivedKeyNameDenied = (word: string): string =>
  `A name holding ${word} is never sent: it can point a program at a file or a command.`;

/** One of Claude Code's own sign-in variables. */
export const receivedKeyNameSignIn = (name: string): string =>
  `${name} signs in to Claude Code, and each person signs in on their own Mac.`;

/** A value with nothing in it. */
export const KEY_VALUE_EMPTY = 'The key has no value.';
/** A value over {@link SHARED_KEY_VALUE_MAX} bytes. */
export const KEY_VALUE_LONG = 'The key is longer than 4,096 characters.';
/** A value that begins as a path does. */
export const KEY_VALUE_PATH = 'The key starts like a path, so it is not sent.';
/** A value holding a space, a quote, a backslash or a character outside printable ASCII. */
export const KEY_VALUE_CHARACTER = 'The key holds a space, a quote, a backslash or a character outside plain ASCII.';

/**
 * Why a builder key NAME may not be sent or received, or null when it may
 * (D23). The shape, the ending, the denied words, the sign-in names, then
 * `envPassthroughRefusal`, in that order.
 */
export function receivedKeyNameRefusal(name: string): string | null {
  if (typeof name !== 'string' || !KEY_NAME.test(name)) return RECEIVED_KEY_NAME_SHAPE;
  if (!KEY_ENDINGS.some((ending) => name.endsWith(ending))) return RECEIVED_KEY_NAME_ENDING;
  const word = KEY_DENIED_WORDS.find((denied) => name.includes(denied));
  if (word !== undefined) return receivedKeyNameDenied(word);
  if (CLAUDE_SIGN_IN_NAMES.includes(name)) return receivedKeyNameSignIn(name);
  return envPassthroughRefusal(name);
}

/** `/`, `~` and `.`: a value that begins with one reads as a path. */
const SLASH = 0x2f;
const TILDE = 0x7e;
const DOT = 0x2e;
/** The units inside `0x21` to `0x7E` that a value may not hold: `"`, `'`, `` ` `` and `\`. */
const QUOTE = 0x22;
const APOSTROPHE = 0x27;
const BACKTICK = 0x60;
const BACKSLASH = 0x5c;

/**
 * Why a builder key VALUE may not be sent, or null when it may (D24). Never
 * quotes the value. Read one code unit at a time: every unit a value may hold
 * is one byte, so the unit count is the byte count.
 */
export function keyValueRefusal(value: string): string | null {
  if (typeof value !== 'string' || value.length === 0) return KEY_VALUE_EMPTY;
  if (value.length > SHARED_KEY_VALUE_MAX) return KEY_VALUE_LONG;
  for (let i = 0; i < value.length; i += 1) {
    const unit = value.charCodeAt(i);
    if (unit < 0x21 || unit > 0x7e || unit === QUOTE || unit === APOSTROPHE || unit === BACKTICK || unit === BACKSLASH) {
      return KEY_VALUE_CHARACTER;
    }
  }
  const first = value.charCodeAt(0);
  if (first === SLASH || first === TILDE || first === DOT) return KEY_VALUE_PATH;
  return null;
}
