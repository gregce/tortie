/**
 * The `tortie://join` link, read once (Phase 378, build/p378/SPEC.md D18, D21 and
 * D28; research 148 §4.3 to §4.5).
 *
 * A link is how a second Mac joins one of his shared projects. Its author is
 * whoever sent it, and anything on this Mac may fire one at Tortie: a web page,
 * an agent's `open`, another app that claims the scheme. So this module only
 * READS: it takes text and answers what the link says, or one sentence saying
 * why it will not be sent. It is the one parser, and the paste path
 * (`sharing:readLink`) and the `open-url` arrival (`./arrival.ts`) both use it.
 *
 * ## The grammar, exactly (D18)
 *
 *   tortie://join?v=3&h=<b64u host>&p=<8443|10000>&fp=<43>&dk=<59>&dx=<59>&ps=<22>[&n=<b64u name>][&m=o]&e=<13 digits>
 *
 *   - At most {@link JOIN_LINK_MAX_CHARS} characters as handed, then trimmed of
 *     white space (a pasted link carries a newline).
 *   - The scheme `tortie:` and the host `join`, each without regard to case,
 *     because WHATWG's parser keeps the host's case (research 148 §4.3).
 *     `tortie:join` and `tortie:///join` read an EMPTY host and are refused, and
 *     so is anything between `join` and the `?` (a path, a fragment).
 *   - ONE run of trailing characters from {@link JOIN_LINK_TRAILING} is
 *     stripped, because chat text absorbs some of them into a link
 *     (NSDataDetector took a following `?`, `:`, `'`, `&`, `-`, `_`, `*` and
 *     `~`). That is safe only because `e`, thirteen digits, is the LAST key: the
 *     run can only be what follows its digits.
 *   - Every key exactly once, in exactly the grammar's order, `n` and `m` optional. A
 *     key the grammar does not name, a key twice or a key out of order refuses
 *     the link whole: the one composer (`joinLinkOf` in
 *     src/main/pocket/invites.ts) writes this order, so no honest link has
 *     another, and an order that moved `e` off the end would let the trailing
 *     run eat a base64url value's `-` or `_`.
 *   - `h` is the door's public name in base64url (a name in clear is turned
 *     into an `http://` address by link previews), decoded to the ONE spelling
 *     of a name in the `ts.net` zone: {@link isJoinLinkHost}.
 *   - `p` is 8443 or 10000 ({@link POCKET_PUBLIC_PORTS}).
 *   - `fp` 32 bytes, `dk` an Ed25519 SubjectPublicKeyInfo, `dx` an X25519 one,
 *     `ps` 16 bytes: each base64url in its one spelling (a string that decodes
 *     to the right bytes but is not their encoding is refused), each key in its
 *     one DER.
 *   - `n`, when present, is the PROJECT'S NAME AS THE LINK SAYS IT: UTF-8 in
 *     base64url, at most {@link JOIN_LINK_NAME_MAX_UNITS} UTF-16 units once
 *     decoded, already trimmed and held to the session name rule
 *     (`src/shared/session-names.ts`: no control, line or bidi mark, no half
 *     surrogate), because the join sheet draws it beside the From row and a
 *     bidi override could reorder the two. That is exactly the name the
 *     composer will put in a link (`isInviteName`, src/main/pocket/pairing.ts).
 *     Since Phase 382.1 (build/p3821/SPEC.md D1) a name holding `/` is refused
 *     too, but for `/` itself, the name a volume root is shared under.
 *   - `m`, when present, is exactly `o`: the link is an ORCHESTRATOR invite's
 *     (Phase 379, build/p379/SPEC.md D18), and {@link JoinLink.flavor} says
 *     so. Absent, the link is a Sessions invite's and its keys, their order and
 *     the reading are Phase 378's byte for byte (row P3). A 0.119.0 Mac refuses
 *     an `m` link as an unknown key (stated, his Q3 default). The flavor is what
 *     the LINK says: the second Mac acts on it only once the door also serves
 *     its first `hold` (D18, `./sessions.ts`).
 *   - `e` is the minute the link ends, epoch milliseconds, thirteen digits,
 *     divisible by 60,000.
 *
 * The From row is the first label of `h`: the Mac's own name for itself. Both
 * it and `n` are what the LINK says, unauthenticated (his Q2 default): the
 * link's author chooses both.
 *
 * ## The clock and this Mac's own door are handed in
 *
 * {@link parseJoinLink} reads the grammar and nothing else, so its answer for a
 * text never changes. {@link judgeJoinLink} asks the three things that depend on
 * the moment and on this Mac: an end more than {@link JOIN_LINK_AHEAD_MS} ahead
 * (no honest link claims one), an end more than {@link JOIN_LINK_LATE_MS} gone,
 * and a link to this Mac's own door, which a self-join would spend. Both
 * functions are pure: the caller reads the clock and the stored public name.
 *
 * ## THE CAP (D21): reading a link causes nothing
 *
 * Nothing here sends, resolves, opens, starts, writes or logs. There is no
 * import that could: `node:crypto` reads the two keys' DER and nothing else.
 * A DNS lookup before Join would tell the link's author it was opened, so the
 * name is never looked up here; the client (`./client.ts`) dials it only after
 * Join. `src/main/sharing/__tests__/p378-link.test.ts` row K5 spies on `dns`,
 * `net`, `fs` and the project store while every case below is read.
 *
 * ## The five sentences (D28)
 *
 * One per way a link is refused, each said once, here, and drawn by the join
 * sheet as main hands it (no surface spells one itself): a malformed link or
 * one claiming an end too far ahead; a link this Mac reads as expired; this
 * Mac's own door; a door whose key is not the pin (the client, at the TLS
 * handshake, before any HTTP byte); and a link the door no longer takes (used,
 * cancelled or expired there: one sentence for all three, research 148 §3.9).
 */

import { createPublicKey } from 'node:crypto';

import { POCKET_PUBLIC_PORTS } from '@shared/ipc/pocket';
import { sessionNameRefusal, trimmedSessionName } from '@shared/session-names';

// ---------------------------------------------------------------------------
// The five sentences (D28), each said once
// ---------------------------------------------------------------------------

/** Malformed, or claiming an end more than a day and a minute ahead. */
export const JOIN_LINK_NOT_TORTIE = 'This is not a Tortie link.';
/** Its end, plus a minute for the two clocks, is gone on this Mac. */
export const JOIN_LINK_EXPIRED = 'This link has expired.';
/** It names this Mac's own door: a self-join would spend the invite. */
export const JOIN_LINK_OWN = 'This link is your own.';
/** The door's key is not the link's pin (the client's TLS check, before any HTTP byte). */
export const JOIN_LINK_WRONG_KEY = 'This link does not match the Mac it names.';
/** The door refused it: used, cancelled or expired there, which the door does not tell apart. */
export const JOIN_LINK_SPENT = 'This link no longer works.';

/** The five, in D28's order. */
export const JOIN_LINK_SENTENCES: readonly string[] = Object.freeze([
  JOIN_LINK_NOT_TORTIE,
  JOIN_LINK_EXPIRED,
  JOIN_LINK_OWN,
  JOIN_LINK_WRONG_KEY,
  JOIN_LINK_SPENT
]);

// ---------------------------------------------------------------------------
// The grammar's bounds
// ---------------------------------------------------------------------------

/** The scheme, lowercase. Compared without regard to case. */
export const JOIN_LINK_SCHEME = 'tortie:';
/** The one host a link may name. Compared without regard to case. */
export const JOIN_LINK_HOST = 'join';
/** The most characters a link may hold as handed (about 280 typical, 668 at most). */
export const JOIN_LINK_MAX_CHARS = 1_024;
/** The one run of trailing characters stripped after `e`'s digits (research 148 §4.3). */
export const JOIN_LINK_TRAILING = '?:\'&-_*~.,;!)]}">';
/** The most UTF-16 units `n` may hold once decoded (a phone's label is cut to the same). */
export const JOIN_LINK_NAME_MAX_UNITS = 64;
/** An end further ahead than this is no invite's: a day and a minute (D28). */
export const JOIN_LINK_AHEAD_MS = 24 * 60 * 60_000 + 60_000;
/** An end this far gone is expired on this Mac: a minute for the two clocks (D28). */
export const JOIN_LINK_LATE_MS = 60_000;
/** The keys, in the grammar's order. `n` and (Phase 379, D18) `m` are the optional keys. */
export const JOIN_LINK_KEYS: readonly string[] = Object.freeze(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'm', 'e']);
/** The one value `m` may hold (Phase 379, D18): an Orchestrator invite's link. */
const ORCHESTRATOR_MARK = 'o';

const VERSION = '3';
const MINUTE_MS = 60_000;
const B64U = /^[A-Za-z0-9_-]+$/;
const DIGITS_13 = /^[0-9]{13}$/;
/** The zone the door's public name is in (src/main/pocket/public-name.ts NAME_SEARCH_ZONE). */
const ZONE: readonly string[] = Object.freeze(['ts', 'net']);
const LABEL = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
const NAME_TEXT = /^[a-z0-9.-]+$/;
/** base64url of at most 64 UTF-16 units of UTF-8 (three bytes a unit at most). */
const NAME_B64U_MAX = 256;

// ---------------------------------------------------------------------------
// What a link says
// ---------------------------------------------------------------------------

/** A link that read whole. Main only: `ps` is the invite's secret, and none of the four keys reaches the renderer (D20). */
export interface JoinLink {
  /** The door's public name, decoded from `h`, in its one lowercase spelling. */
  readonly host: string;
  /** The door's public port, 8443 or 10000. */
  readonly port: number;
  /** The pin: sha256 of the door's public key, base64url, 32 bytes. */
  readonly fp: string;
  /** The door's Ed25519 SubjectPublicKeyInfo, base64url. */
  readonly dk: string;
  /** The door's X25519 SubjectPublicKeyInfo, base64url. */
  readonly dx: string;
  /** THE SECRET: 16 bytes, base64url. Spent at the first join; never logged, drawn or written. */
  readonly ps: string;
  /** The project's name as the link says it, or null when it says none. */
  readonly name: string | null;
  /** The first label of `host`: the Mac's own name for itself, as the link says it. */
  readonly from: string;
  /** The minute the link ends, epoch ms. */
  readonly ends: number;
  /**
   * PHASE 379 (D18): present, and `orchestrator`, only on a link that carried
   * `m=o`. ABSENT on every other link, so a Sessions link reads with exactly
   * Phase 378's fields (row P3).
   */
  readonly flavor?: 'orchestrator';
}

/**
 * Why a link was refused, one word, the only thing a log line may say of it
 * beside its length. A key's name stands for a value that key's rule refused.
 */
export type JoinLinkReason =
  | 'length'
  | 'scheme'
  | 'host'
  | 'query'
  | 'unknown'
  | 'repeat'
  | 'order'
  | 'v'
  | 'h'
  | 'p'
  | 'fp'
  | 'dk'
  | 'dx'
  | 'ps'
  | 'n'
  | 'm'
  | 'e'
  | 'ahead'
  | 'expired'
  | 'own';

/** A refusal: its word, and the one sentence a person reads (D28). */
export interface JoinLinkRefusal {
  readonly reason: JoinLinkReason;
  readonly sentence: string;
}

/** What {@link parseJoinLink} answers. */
export type JoinLinkReading = { readonly ok: true; readonly link: JoinLink } | ({ readonly ok: false } & JoinLinkRefusal);

function refused(reason: JoinLinkReason, sentence: string = JOIN_LINK_NOT_TORTIE): { ok: false } & JoinLinkRefusal {
  return { ok: false, reason, sentence };
}

// ---------------------------------------------------------------------------
// The pieces, each a pure question
// ---------------------------------------------------------------------------

/** Does this text begin with the `tortie:` scheme, in any case? The listener asks this FIRST (D19). */
export function hasTortieScheme(text: unknown): boolean {
  return typeof text === 'string' && text.slice(0, JOIN_LINK_SCHEME.length).toLowerCase() === JOIN_LINK_SCHEME;
}

/**
 * The host a `tortie:` text names, or null when it names none: the text after
 * `tortie://` up to the first `/`, `?` or `#`. `tortie:join` (no `//`) and
 * `tortie:///join` (an empty host) both read null.
 */
function hostOf(text: string): { host: string; rest: string } | null {
  const after = text.slice(JOIN_LINK_SCHEME.length);
  if (!after.startsWith('//')) return null;
  const tail = after.slice(2);
  let end = tail.length;
  for (let i = 0; i < tail.length; i += 1) {
    const c = tail[i];
    if (c === '/' || c === '?' || c === '#') {
      end = i;
      break;
    }
  }
  const host = tail.slice(0, end);
  return host.length === 0 ? null : { host, rest: tail.slice(end) };
}

/** Does this `tortie:` text name the `join` host, in any case? Only `join` is acted on (D19). */
export function namesJoinHost(text: unknown): boolean {
  if (!hasTortieScheme(text)) return false;
  const h = hostOf(text as string);
  return h !== null && h.host.toLowerCase() === JOIN_LINK_HOST;
}

/**
 * Is this the one spelling of a door's public name? public-name.ts's §4.2
 * zone rule (at least three labels, ending `ts.net`, each label 1 to 63 of
 * `[a-z0-9-]` neither starting nor ending with `-`, at most 253 characters,
 * which is 255 bytes on the wire), with the name required in the lowercase,
 * dotless-at-the-end form a door is published under rather than normalised to
 * it. On every such name it agrees with the phone's own rule
 * (`isPublicNameShape` in src/main/pocket/funnel.ts), which row K1 asks over
 * every host case.
 */
export function isJoinLinkHost(name: string): boolean {
  if (typeof name !== 'string' || name.length === 0 || name.length > 253) return false;
  if (!NAME_TEXT.test(name)) return false;
  const labels = name.split('.');
  if (labels.length <= ZONE.length) return false;
  for (let i = 0; i < ZONE.length; i += 1) {
    if (labels[labels.length - ZONE.length + i] !== ZONE[i]) return false;
  }
  return labels.every((label) => label.length >= 1 && label.length <= 63 && LABEL.test(label));
}

/** base64url in its one spelling, decoded, or null. `size` asks for an exact byte count. */
function bytesOf(text: string | undefined, size: number | null, maxChars: number): Buffer | null {
  if (text === undefined || text.length === 0 || text.length > maxChars || !B64U.test(text)) return null;
  const bytes = Buffer.from(text, 'base64url');
  if (bytes.toString('base64url') !== text || (size !== null && bytes.length !== size)) {
    bytes.fill(0);
    return null;
  }
  return bytes;
}

/** A SubjectPublicKeyInfo of the one kind, in its one DER, base64url; or null. */
function keyOf(text: string | undefined, kind: 'ed25519' | 'x25519'): string | null {
  const der = bytesOf(text, 44, 59);
  if (der === null) return null;
  try {
    const key = createPublicKey({ key: der, format: 'der', type: 'spki' });
    if (key.asymmetricKeyType !== kind) return null;
    const again = key.export({ format: 'der', type: 'spki' });
    return Buffer.compare(again, der) === 0 ? (text as string) : null;
  } catch {
    return null;
  }
}

/** The 16 bytes of the secret, as the link spells them, or null. The decoded copy is zeroed. */
function secretOf(text: string | undefined): string | null {
  const bytes = bytesOf(text, 16, 22);
  if (bytes === null) return null;
  bytes.fill(0);
  return text as string;
}

/** The public name `h` spells, or null. */
function hostNameOf(text: string | undefined): string | null {
  const bytes = bytesOf(text, null, 340);
  if (bytes === null) return null;
  const name = bytes.toString('latin1');
  return isJoinLinkHost(name) ? name : null;
}

/** The port `p` spells, or null. */
function portOf(text: string | undefined): number | null {
  const port = POCKET_PUBLIC_PORTS.find((p) => String(p) === text);
  return port === undefined ? null : port;
}

/** The project's name `n` spells, or null. */
function projectNameOf(text: string | undefined): string | null {
  const bytes = bytesOf(text, null, NAME_B64U_MAX);
  if (bytes === null) return null;
  let name: string;
  try {
    name = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    return null;
  }
  // One spelling of the UTF-8 too: the name must encode back to these bytes.
  if (Buffer.compare(Buffer.from(name, 'utf8'), bytes) !== 0) return null;
  if (name.length === 0 || name.length > JOIN_LINK_NAME_MAX_UNITS) return null;
  // As the one composer writes it: already trimmed, and passing the session name rule.
  if (trimmedSessionName(name) !== name) return null;
  if (sessionNameRefusal(name) !== null) return null;
  // PHASE 382.1 (D1). No `/` in a name, but for `/` itself (a volume root's).
  if (name !== '/' && name.includes('/')) return null;
  return name;
}

/** The minute `e` spells, or null. */
function minuteOf(text: string | undefined): number | null {
  if (text === undefined || !DIGITS_13.test(text)) return null;
  const ms = Number(text);
  return Number.isSafeInteger(ms) && ms % MINUTE_MS === 0 ? ms : null;
}

// ---------------------------------------------------------------------------
// The parser and the judge
// ---------------------------------------------------------------------------

/**
 * Read a link's grammar (D18). Pure, and the same text always answers the same:
 * no clock, no stored name, no I/O. A refusal carries its word and
 * {@link JOIN_LINK_NOT_TORTIE}; nothing in it repeats the text.
 */
export function parseJoinLink(text: unknown): JoinLinkReading {
  if (typeof text !== 'string' || text.length === 0 || text.length > JOIN_LINK_MAX_CHARS) return refused('length');
  const whole = text.trim();
  if (!hasTortieScheme(whole)) return refused('scheme');
  const named = hostOf(whole);
  if (named === null || named.host.toLowerCase() !== JOIN_LINK_HOST) return refused('host');
  if (!named.rest.startsWith('?')) return refused('query');
  let query = named.rest.slice(1);
  let end = query.length;
  while (end > 0 && JOIN_LINK_TRAILING.includes(query.charAt(end - 1))) end -= 1;
  query = query.slice(0, end);

  const values = new Map<string, string>();
  const order: string[] = [];
  for (const part of query.split('&')) {
    const eq = part.indexOf('=');
    if (eq <= 0) return refused('query');
    const key = part.slice(0, eq);
    if (!JOIN_LINK_KEYS.includes(key)) return refused('unknown');
    if (values.has(key)) return refused('repeat');
    values.set(key, part.slice(eq + 1));
    order.push(key);
  }
  const expected = JOIN_LINK_KEYS.filter((k) => (k !== 'n' || values.has('n')) && (k !== 'm' || values.has('m')));
  if (order.length !== expected.length || order.some((k, i) => k !== expected[i])) return refused('order');

  if (values.get('v') !== VERSION) return refused('v');
  const host = hostNameOf(values.get('h'));
  if (host === null) return refused('h');
  const port = portOf(values.get('p'));
  if (port === null) return refused('p');
  const fpBytes = bytesOf(values.get('fp'), 32, 43);
  if (fpBytes === null) return refused('fp');
  const dk = keyOf(values.get('dk'), 'ed25519');
  if (dk === null) return refused('dk');
  const dx = keyOf(values.get('dx'), 'x25519');
  if (dx === null) return refused('dx');
  const ps = secretOf(values.get('ps'));
  if (ps === null) return refused('ps');
  let name: string | null = null;
  if (values.has('n')) {
    name = projectNameOf(values.get('n'));
    if (name === null) return refused('n');
  }
  if (values.has('m') && values.get('m') !== ORCHESTRATOR_MARK) return refused('m');
  const ends = minuteOf(values.get('e'));
  if (ends === null) return refused('e');

  return {
    ok: true,
    link: {
      host,
      port,
      fp: values.get('fp') as string,
      dk,
      dx,
      ps,
      name,
      from: host.split('.')[0] as string,
      ends,
      ...(values.has('m') ? { flavor: 'orchestrator' as const } : {})
    }
  };
}

/**
 * The three refusals that depend on the moment and on this Mac (D28), or null
 * when the link may be sent. `ownPublicName` is this Mac's own door's public
 * name, or null when it has none. Pure: the caller reads both.
 */
export function judgeJoinLink(link: JoinLink, now: number, ownPublicName: string | null): JoinLinkRefusal | null {
  if (link.ends - now > JOIN_LINK_AHEAD_MS) return { reason: 'ahead', sentence: JOIN_LINK_NOT_TORTIE };
  if (link.ends + JOIN_LINK_LATE_MS < now) return { reason: 'expired', sentence: JOIN_LINK_EXPIRED };
  if (ownPublicName !== null && ownPublicName.toLowerCase() === link.host) return { reason: 'own', sentence: JOIN_LINK_OWN };
  return null;
}

/** Both questions in order: the grammar, then the moment and this Mac. */
export function readJoinLink(text: unknown, now: number, ownPublicName: string | null): JoinLinkReading {
  const read = parseJoinLink(text);
  if (!read.ok) return read;
  const judged = judgeJoinLink(read.link, now, ownPublicName);
  return judged === null ? read : { ok: false, ...judged };
}
