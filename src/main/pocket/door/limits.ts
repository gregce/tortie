/**
 * Every number that bounds the door, and THE ONE READER OF THE PROXY SOURCE
 * (Phase 330, build/p330/SPEC.md §4.6 step 2 and §8).
 *
 * ## The source is a rate-limit key, and nothing else
 *
 * Every connection Funnel forwards arrives from `127.0.0.1`, so without the
 * PROXY header no limit per client is possible and about three idle sockets a
 * second keep a phone out (research 132 §7.2). With it, one client holds at
 * most {@link PER_SOURCE_MAX} connections at once. But any process on this Mac
 * can write the header naming any address (§7.3), so the address proves
 * nothing about who is asking, and it is used for EXACTLY ONE THING: the key of
 * the count below. It never reaches a `DoorRequest`, a log line, the confirm
 * hash or the verifier (`conformance:pocket` P1), and this module is the only
 * place its bytes are read.
 */

import type { ProxyHeader } from './proxy-v2';

/** The same cap the hook server carries (`bind.ts:99` before Phase 330). */
export const MAX_CONNECTIONS = 32;
/** One client's open connections, from its header to its close. */
export const PER_SOURCE_MAX = 4;
/** A connection has this long to send its whole PROXY header. */
export const PROXY_HEADER_TIMEOUT_MS = 5_000;
/** The TLS handshake gets this long. */
export const HANDSHAKE_TIMEOUT_MS = 10_000;
/** A connection handed to HTTP has this long to send a request's headers. */
export const HEADERS_TIMEOUT_MS = 10_000;
/** A whole request, headers and body, gets this long. */
export const REQUEST_TIMEOUT_MS = 15_000;
/** An idle keep-alive connection gets this long. */
export const KEEP_ALIVE_TIMEOUT_MS = 5_000;
/** Main has this long to answer a request the door forwarded, or it is refused. */
export const ANSWER_TIMEOUT_MS = 15_000;
/** How long a `stop` waits for the requests it accepted before cutting sockets. */
export const DOOR_STOP_JOIN_MS = 1_000;
/** How long it then waits for the listener's own close. */
export const DOOR_STOP_CLOSE_MS = 1_000;
/** The most bytes `POST /pair` will read before dropping the request whole. */
export const POCKET_PAIR_BODY_CAP_BYTES = 4 * 1024;

/**
 * A write's body, per route (Phase 317, build/p317/SPEC.md §5.3.3; Phase 318,
 * build/p318/SPEC.md §5.1.3, D3; Phase 337, build/p337/SPEC.md §5.1, D17;
 * Phase 346, build/p346/SPEC.md D6; Phase 348, build/p348/SPEC.md D29; Phase
 * 349, build/p349/SPEC.md D6, §2.4). The
 * door process checks the size and drops a body over it whole (404
 * `oversized`); main parses.
 *
 * Computed from the worst legal body, not guessed, and a vitest
 * (`../__tests__/p318-body-caps.test.ts`) encodes each and holds it under its
 * cap:
 *
 *   - `end`: `{"session":"<128 chars>","write":"<32 hex>","batch":false}`, 199
 *     bytes. Cap 512.
 *   - `choose`: `{"mark":"<12 hex>","marker":"9","question":"<16 hex>-
 *     9007199254740991","session":"<128>","write":"<32 hex>"}`, 267 bytes.
 *     Cap 512.
 *   - `say`: the phone decides nothing, so it sends whatever was typed and the
 *     Mac answers the text rules in words. A 4,096-byte text of C0 controls,
 *     which both JSON encoders escape `\u00XX` (six bytes for one), is 24,771
 *     bytes, and must reach main to be answered `refused character` rather than
 *     be dropped here; a text of `"`, `\`, LF or Swift's `\/` is 8,387. Cap
 *     32,768, which holds those and an encoder escaping every astral character
 *     as a surrogate pair. A text past about 5,400 characters may still exceed
 *     it and is the door's 404, which the phone reads as "did not take it".
 *   - `keys` (Phase 337, D17, §14 M15): `{"dialog":<12 hex or null>,"keys":
 *     [...],"session":"<128>","turn":"<16 hex>-<digits>","write":"<32 hex>"}`
 *     with at most 64 items and 1,024 UTF-8 bytes of text in all. The worst
 *     legal-shape body is 1,024 C0 bytes in ONE item, each escaped `\u00XX`:
 *     7,359 bytes (in 64 items, 6,981; 256 astral characters escaped as
 *     surrogate pairs, 4,287; 64 names, 1,221). It must reach main to be
 *     answered `refused character` in words rather than be dropped here, so
 *     the cap is 16,384, more than twice the worst.
 *   - `start` (Phase 346, build/p346/SPEC.md D6): `{"agent":"<id>","project":
 *     "<64 of [A-Za-z0-9-]>","write":"<32 hex>"}`. The longest compiled agent
 *     id is 11 characters (`antigravity`), so the worst legal body is 143
 *     bytes, and no field can hold a character either encoder escapes. Cap
 *     512.
 *   - `remove` (Phase 348, build/p348/SPEC.md D28, D29):
 *     `{"session":"<128 chars>","write":"<32 hex>"}`, 185 bytes, and no field
 *     can hold a character either encoder escapes. Cap 512, as `end`'s.
 *   - `paste` (Phase 348, D29): `{"dialog":"<12 hex>","session":"<128>",
 *     "text":"…","turn":"<16 hex>-<16 digits>","write":"<32 hex>"}` with at
 *     most `POCKET_PASTE_MAX_TEXT_BYTES` (16,384) bytes of UTF-8 text. The
 *     worst legal body is 16,384 C0 bytes, each escaped `\u00XX`: 98,566
 *     bytes, MEASURED by the spec step through Node's HTTP parser under the
 *     door's own options in one TLS 1.3 write (§2.2; 16,384 `"` is 33,030,
 *     4,096 astral characters escaped as surrogate pairs 49,414, plain text
 *     16,646). It must reach main to be answered `refused character` in
 *     words rather than be dropped here, so the cap is 131,072, which held
 *     131,072 bytes and dropped 131,073 whole. Twice the worst is the keys
 *     cap's rule alone (`conformance:pocket` Z2).
 *   - `rename` (Phase 349, build/p349/SPEC.md D6, §2.4):
 *     `{"name":"…","session":"<128>","write":"<32 hex>"}` with a name the
 *     Mac takes of at most `SESSION_NAME_MAX_UNITS` (120) UTF-16 units. The
 *     worst legal body is 120 C0 units, each escaped `\u00XX`: 915 bytes,
 *     re-derived two ways by the spec step (60 astral characters escaped as
 *     surrogate pairs, 915; 120 quotes or Swift slashes, 435; 120 three-byte
 *     characters raw, 555). It must reach main to be answered `refused name`
 *     in words rather than be dropped here, so the cap is 2,048, more than
 *     twice the worst, with room for a longer name later.
 *
 * Keyed by the route id, so the listener reads the cap of the row it matched
 * and a write route with no cap here is a type error.
 */
export const POCKET_WRITE_BODY_CAPS = Object.freeze({ end: 512, choose: 512, say: 32_768, keys: 16_384, start: 512, remove: 512, paste: 131_072, rename: 2_048 } as const);

/**
 * A peer POST's body, per route (Phase 379, build/p379/SPEC.md D10, D11), the
 * peer table's own and never a phone write's cap. The door process checks the
 * size and never parses the body; main parses it, after the signature held.
 * A body over it is dropped whole and never forwarded, as a write's is.
 *
 *   - `propose`: ONE op (D4), at most a note's 4,096 UTF-16 units of text and
 *     the write id; the hub refuses an op over 4,096 bytes as `limit` (D5), so
 *     the door refuses nothing the hub would take. Cap 4,096.
 *   - `answer`: the orchestrator Mac's answers to his asks, batched by bytes
 *     under it (D30), and the door's 15 s request clock bounds its arrival: a
 *     whole MiB at 0.6 Mbit/s or faster, stated rather than measured. Cap
 *     1,048,576, half the 2 MiB a phone's answer may be.
 */
export const POCKET_PEER_BODY_CAPS = Object.freeze({ propose: 4_096, answer: 1_048_576 } as const);

/**
 * How long main holds a `hold` before it answers with nothing new (D9, D32):
 * twelve seconds, under the door process's {@link ANSWER_TIMEOUT_MS} (15 s),
 * so a held request is always answered by main and never 404'd for lateness
 * by the door (`conformance:pocket` PR8). `../peer-server.ts` turns the hold's
 * `closing()` true at this bound, so a hold that only watches `closing()` ends
 * at it.
 */
export const PEER_HOLD_MS = 12_000;

/**
 * The most file text one `pull` page carries (D10): 1,000,000 bytes, so a page
 * is under 2 MiB as JSON with every escape (`DOOR_ANSWER_MAX_BYTES`), research
 * 148 §13.3's "the routes must page".
 */
export const PEER_PULL_PAGE_BYTES = 1_000_000;

/**
 * The most bytes of his asks one `hold` answer carries (D10): the rest wait for
 * the next hold, so a hold answer stays under 2 MiB however many asks queue.
 */
export const PEER_HOLD_ASKS_MAX_BYTES = 1_500_000;

/** The timings a test may shorten. Production passes none of these. */
export interface DoorTimings {
  readonly proxyHeaderMs: number;
  readonly handshakeMs: number;
  readonly headersMs: number;
  readonly requestMs: number;
  readonly keepAliveMs: number;
  readonly answerMs: number;
  readonly stopJoinMs: number;
  readonly stopCloseMs: number;
}

export const DOOR_TIMINGS: DoorTimings = Object.freeze({
  proxyHeaderMs: PROXY_HEADER_TIMEOUT_MS,
  handshakeMs: HANDSHAKE_TIMEOUT_MS,
  headersMs: HEADERS_TIMEOUT_MS,
  requestMs: REQUEST_TIMEOUT_MS,
  keepAliveMs: KEEP_ALIVE_TIMEOUT_MS,
  answerMs: ANSWER_TIMEOUT_MS,
  stopJoinMs: DOOR_STOP_JOIN_MS,
  stopCloseMs: DOOR_STOP_CLOSE_MS
});

/** Counts open connections per source, and refuses the one past the cap. */
export interface SourceLimiter {
  /**
   * Count one connection against its header's source. Answers the release to
   * call at its close, or null when that source already holds the cap.
   */
  admit(header: ProxyHeader): (() => void) | null;
  /** How many sources hold at least one connection. For tests. */
  sources(): number;
}

/**
 * The key of the count: the family and the SOURCE address bytes, and nothing
 * else. The ports are not in it, because a client opens every connection from
 * a new one. It lives in this Map and nowhere else.
 */
function sourceKeyOf(header: ProxyHeader): string {
  const width = header.family === 'tcp4' ? 4 : 16;
  return `${header.family}:${header.addressBlock.subarray(0, width).toString('hex')}`;
}

export function createSourceLimiter(max: number = PER_SOURCE_MAX): SourceLimiter {
  const open = new Map<string, number>();
  return {
    admit(header) {
      const key = sourceKeyOf(header);
      const held = open.get(key) ?? 0;
      if (held >= max) return null;
      open.set(key, held + 1);
      let released = false;
      return () => {
        if (released) return;
        released = true;
        const left = (open.get(key) ?? 1) - 1;
        if (left <= 0) open.delete(key);
        else open.set(key, left);
      };
    },
    sources: () => open.size
  };
}
