/**
 * A HELD DEVICE'S WRITES (Phase 377, build/p377/SPEC.md D10, D11, D15): the
 * phone's own verbs, handed the id nobody has in place of a session the
 * device does not see.
 *
 * A device held to one project and one level (`./device-scope.ts`) writes
 * through the one write path (`./writes.ts`) as a phone does: the same parse,
 * ledger, claims, last check and log line. What differs is the writes it
 * reaches, which are these, built over the phone's own:
 *
 *  - Every member that names a session asks `sees` ONCE, at entry, and hands
 *    the phone's verb the session when it holds and {@link POCKET_NO_SESSION}
 *    otherwise. No row and no manifest record carries `''` (every session id is
 *    a `randomUUID()`, and `./writes.ts`'s `isSessionId` refuses `''`, so no
 *    device can ask for it), so the verb answers through its OWN unknown-id
 *    path, in its own order: a body rule first (a message with no text, a key
 *    item with none), then `gone` `Session not found.`. It is never
 *    `LIFECYCLE_SESSION_CHANGED`, which the verbs answer for an id the manifest
 *    holds and the list no longer shows, and which would tell a held device
 *    that a session outside its scope exists (D10). Nothing here composes a
 *    refusal of its own, because only the verb's code gives the verb's order.
 *  - Every `still` handed on is wrapped as `still() && sees(<the id asked>)`,
 *    so a session that leaves the scope while a verb reads is seen at the
 *    verb's own final synchronous check, before anything is typed (D15,
 *    Phase 318 D5).
 *  - `start` names no session, and no level serves it (D7): it answers
 *    `failed` with `START_FAILED` and reaches nothing.
 *
 * Each input is copied field by field with `sessionId` replaced, never a
 * spread of an object a phone shaped. This module reads no scope, sets no
 * status, logs nothing and starts nothing; it implements no verb
 * (`conformance:pocket` X5): the one implementation stays in
 * `src/main/sessions/pocket-writes.ts`.
 */

import { START_FAILED } from '@shared/start-copy';
import type { PocketStillAllowed, PocketWrites } from './routes';

/**
 * The id no session has (D10): `./writes.ts`'s `isSessionId` refuses it, so no
 * phone can ask for it, and no row carries it.
 */
export const POCKET_NO_SESSION = '';

/**
 * D10, D15: a scoped device's writes. Every member hands the phone's own verb
 * the session when `sees` holds and {@link POCKET_NO_SESSION} otherwise, so the
 * verb answers an id nobody has in its own order; `still` is wrapped as
 * `() => still() && sees(id)`; `start` answers `{ outcome: 'failed', sentence:
 * START_FAILED }` and reaches nothing.
 */
export function scopedPocketWrites(writes: PocketWrites, sees: (sessionId: string) => boolean): PocketWrites {
  /** The id the verb is handed: the session when the device sees it, else the id nobody has. */
  const handed = (sessionId: string): string => (sees(sessionId) ? sessionId : POCKET_NO_SESSION);
  /** The verb's `still`, true only while the device still sees the session it asked about. */
  const held = (still: PocketStillAllowed, sessionId: string): PocketStillAllowed => () => still() && sees(sessionId);
  return {
    end: (input) => writes.end({ sessionId: handed(input.sessionId), batch: input.batch }),
    choose: (input, still) =>
      writes.choose(
        { sessionId: handed(input.sessionId), question: input.question, mark: input.mark, marker: input.marker },
        held(still, input.sessionId)
      ),
    say: (input, still) => writes.say({ sessionId: handed(input.sessionId), text: input.text }, held(still, input.sessionId)),
    keys: (input, still) =>
      writes.keys(
        { sessionId: handed(input.sessionId), keys: input.keys, turn: input.turn, dialog: input.dialog },
        held(still, input.sessionId)
      ),
    start: () => Promise.resolve({ outcome: 'failed', sentence: START_FAILED }),
    remove: (input) => writes.remove({ sessionId: handed(input.sessionId) }),
    paste: (input, still) =>
      writes.paste(
        { sessionId: handed(input.sessionId), text: input.text, turn: input.turn, dialog: input.dialog },
        held(still, input.sessionId)
      ),
    rename: (input) => writes.rename({ sessionId: handed(input.sessionId), name: input.name })
  };
}
