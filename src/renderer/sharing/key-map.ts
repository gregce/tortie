/**
 * WHAT THE SHARED PANE SENDS, AND WHEN (Phase 378, build/p378/SPEC.md D37,
 * D38 and D41).
 *
 * A session the other Mac shared is drawn from the door's grid (./grid-stream.ts)
 * and typed into through the door's four writes, exactly as the phone types
 * into it: `keys`, `paste`, `choose` and `say` (src/shared/ipc/pocket.ts, and
 * the phone's own sender, ios/Tortie/Screens/ScreenKeys.swift, whose rules are
 * ported here and named where they land). Everything here is pure or holds
 * only memory, so the rows that prove it (R1 to R4) drive it with no window.
 *
 * READ SENDS NOTHING (D37). At Read the pane's terminal is made with
 * `disableStdin` ({@link stdinDisabled}), so xterm hands its input to nobody,
 * and the pane subscribes nothing to it. {@link SharedInput} asks the level
 * again at EVERY key, paste, press and message (`canWrite`, read when asked
 * and never captured), so a level lowered while he types stops the next key
 * without a remount: nothing is sent, nothing is queued, and nothing is said.
 *
 * THE KEY MAP (D38). One table, {@link KEY_SEQUENCES} and the control bytes
 * beside it, turns what the terminal hands `onData` into the door's items: a
 * `{ k }` for each of the contract's 37 names (`POCKET_SCREEN_KEY_NAMES`), a
 * `{ t }` for typed text with every control taken out, and NOTHING for any
 * other sequence (Delete, Home, a function key, a modified arrow, a mouse or
 * focus report), which is never guessed at. Ctrl-I and Ctrl-M are Tab's and
 * Enter's own bytes, so they go as Tab and Enter, which the Mac types as the
 * same bytes (src/main/screen/keys.ts `NAMED_KEY_BYTES`).
 *
 * THE SENDER, the phone's (D30 of Phase 337, D38 here). One write in flight
 * at a time, and at most one started every {@link KEYS_GAP_MS}, the Mac's own
 * gap per session; at most {@link POCKET_KEYS_MAX_ITEMS} items and
 * {@link POCKET_KEYS_MAX_TEXT_BYTES} bytes of text a write; a named key other
 * than Backspace ALONE in its write, because a program reads one write as one
 * input and Escape followed by anything in the same read is Meta. Outside a
 * question, keys typed while a write is in flight wait in memory for the next.
 * INSIDE A QUESTION (the picture is `asking`), one batch per picture: after a
 * batch answered `done` the next goes only against a picture whose question id
 * moved, after `changed` only against a picture whose revision moved, and a
 * key typed while that holds is NOT SENT, ever, and the strip says the Mac's
 * own sentence for it, because a key held and sent later is the late Return
 * that lands in the next question. Nothing is retried, and nothing persists.
 *
 * A PASTE (D38) is one write of its own, `paste`, stamped with the picture he
 * pasted against and never merged with keys or split; over
 * {@link POCKET_PASTE_MAX_TEXT_BYTES} it is refused here, with a sentence, and
 * nothing is sent. EVERY ROAD A PASTE TAKES ENDS THERE: ⌘V and the menu's Paste
 * reach the pane's own paste listener with the clipboard's text, and anything
 * that pastes INTO the terminal (`term.paste`, which a drop and Architecture's
 * deliver use) arrives on `onData` bracketed, because the pane turns xterm's
 * bracketed paste on ({@link BRACKETED_PASTE_ON}); a bracketed chunk is one
 * paste, its line breaks put back, and never a run of keys whose every line
 * break would be an Enter. A DIGIT while the picture asks and the session's reply
 * offer lists it as pressable is `choose`, never the key; since Phase 378's fix
 * round a digit pressed inside a question whose offer was read at another
 * picture is HELD, with whatever he types after it, until the offer at its own
 * picture lands (./offer-follow.ts, at most two seconds), and let go only if
 * the question has not moved meanwhile. A MESSAGE is `say`,
 * from the one line the pane draws while the offer says `canSay`
 * ({@link sayLineShown}), and that line is gone while it does not.
 *
 * "NEEDS INPUT" IS NEVER SET BY ANY OF THIS (D41, CLAUDE.md). The four writes
 * reach the Mac's own verbs, which only ever move a session OUT of waiting;
 * nothing on this Mac sets a status.
 */

import type { SharedLevel } from '@shared/shared-projects';
import {
  POCKET_KEYS_MAX_ITEMS,
  POCKET_KEYS_MAX_TEXT_BYTES,
  POCKET_PASTE_MAX_TEXT_BYTES,
  POCKET_SCREEN_KEY_NAMES,
  type PocketKeyItem,
  type PocketReplyOffer,
  type PocketScreen,
  type PocketScreenKeyName,
  type PocketWriteAnswer
} from '@shared/ipc';
import { SCREEN_NOT_TYPABLE, SCREEN_QUESTION_MOVED } from '@shared/screen-copy';
import { PASTE_TOO_LONG } from './sharing-copy';

/**
 * The least time between two writes this pane starts: the Mac's own gap per
 * session (`SCREEN_KEYS_GAP_MS`, src/main/screen/keys.ts), which it waits out
 * itself anyway, so starting sooner only queues a write there.
 */
export const KEYS_GAP_MS = 50;

/** Whether the pane's terminal takes no input at this level (D37): everything but Read and write. */
export function stdinDisabled(level: SharedLevel | null | undefined): boolean {
  return level !== 'read-write';
}

/** What the pane writes into its terminal once, so a paste into it arrives bracketed (DECSET 2004). */
export const BRACKETED_PASTE_ON = '\u001b[?2004h';
const PASTE_START = '\u001b[200~';
const PASTE_END = '\u001b[201~';

/**
 * The text of a chunk xterm bracketed as a paste, or null for any other chunk.
 * xterm turned each of the text's line breaks into a carriage return before it
 * bracketed it, so they are line feeds again here: the Mac refuses a carriage
 * return in a paste, and pastes a line feed as the line break it was.
 */
export function pastedText(chunk: string): string | null {
  if (!chunk.startsWith(PASTE_START)) return null;
  const end = chunk.lastIndexOf(PASTE_END);
  const inner = chunk.slice(PASTE_START.length, end < PASTE_START.length ? undefined : end);
  return inner.replace(/\r\n?/g, '\n');
}

// ---------------------------------------------------------------------------
// The one table (D38)
// ---------------------------------------------------------------------------

/**
 * The escape sequences xterm hands `onData` for the named keys, longest first
 * so a match is never a prefix of a longer one. The arrows in both of xterm's
 * cursor modes; the pane never sets application mode, but a sequence the
 * terminal can make is named rather than dropped.
 */
export const KEY_SEQUENCES: ReadonlyArray<readonly [string, PocketScreenKeyName]> = Object.freeze([
  ['\u001b[5~', 'PPage'],
  ['\u001b[6~', 'NPage'],
  ['\u001b[A', 'Up'],
  ['\u001b[B', 'Down'],
  ['\u001b[C', 'Right'],
  ['\u001b[D', 'Left'],
  ['\u001bOA', 'Up'],
  ['\u001bOB', 'Down'],
  ['\u001bOC', 'Right'],
  ['\u001bOD', 'Left'],
  ['\u001b[Z', 'BTab']
] as const);

/**
 * The single control bytes that are named keys: Escape, Tab, Enter and
 * Backspace by their own names, and every other Ctrl and a letter by its
 * `C-` name. 0x09 is Tab (never `C-i`) and 0x0d Enter (never `C-m`): the same
 * bytes, one name each.
 */
const CONTROL_KEYS: ReadonlyMap<number, PocketScreenKeyName> = (() => {
  const map = new Map<number, PocketScreenKeyName>();
  for (let code = 0x01; code <= 0x1a; code += 1) {
    map.set(code, `C-${String.fromCharCode(0x60 + code)}` as PocketScreenKeyName);
  }
  map.set(0x09, 'Tab');
  map.set(0x0d, 'Enter');
  map.set(0x1b, 'Escape');
  map.set(0x7f, 'BSpace');
  return map;
})();

/** Every name the table can produce, which is every one of the contract's 37. */
export function namesProduced(): ReadonlySet<PocketScreenKeyName> {
  const names = new Set<PocketScreenKeyName>(CONTROL_KEYS.values());
  for (const [, name] of KEY_SEQUENCES) names.add(name);
  // Ctrl-I and Ctrl-M are Tab's and Enter's bytes: produced as those names.
  names.add('C-i');
  names.add('C-m');
  return names;
}

/** C0 controls, DEL and C1 controls: never inside a text item, which the Mac refuses whole. */
function isControl(code: number): boolean {
  return code <= 0x1f || (code >= 0x7f && code <= 0x9f);
}

/** The length of an escape sequence the table does not name, read so it is dropped whole. */
function unknownEscapeLength(data: string, at: number): number {
  const next = data[at + 1];
  if (next === undefined) return 1;
  if (next === '[') {
    // CSI: parameters and intermediates, then one final byte.
    let i = at + 2;
    while (i < data.length) {
      const code = data.charCodeAt(i);
      if (code >= 0x40 && code <= 0x7e) return i - at + 1;
      i += 1;
    }
    return data.length - at;
  }
  if (next === 'O' || next === ']' || next === 'P') {
    // SS3 takes one more byte; an OSC or DCS runs to its terminator or the end.
    if (next === 'O') return Math.min(3, data.length - at);
    const stop = data.indexOf('\u0007', at + 2);
    const st = data.indexOf('\u001b\\', at + 2);
    const end = [stop === -1 ? Infinity : stop + 1, st === -1 ? Infinity : st + 2].reduce((a, b) => Math.min(a, b));
    return end === Infinity ? data.length - at : end - at;
  }
  // ESC and one character: a Meta key the door has no name for.
  const point = data.codePointAt(at + 1) ?? 0;
  return Math.min(1 + (point > 0xffff ? 2 : 1), data.length - at);
}

/**
 * ONE CHUNK OF `onData`, AS THE DOOR'S ITEMS (D38). Named sequences and
 * control bytes become `{ k }`; a run of printable characters becomes one
 * `{ t }`; anything else is dropped whole. Text never holds a control.
 */
export function itemsOfData(data: string): PocketKeyItem[] {
  const items: PocketKeyItem[] = [];
  let text = '';
  const flush = (): void => {
    if (text.length > 0) items.push({ t: text });
    text = '';
  };
  let i = 0;
  while (i < data.length) {
    const code = data.charCodeAt(i);
    if (code === 0x1b) {
      const named = KEY_SEQUENCES.find(([seq]) => data.startsWith(seq, i));
      if (named !== undefined) {
        flush();
        items.push({ k: named[1] });
        i += named[0].length;
        continue;
      }
      if (i === data.length - 1) {
        flush();
        items.push({ k: 'Escape' });
        i += 1;
        continue;
      }
      flush();
      i += Math.max(1, unknownEscapeLength(data, i));
      continue;
    }
    const control = CONTROL_KEYS.get(code);
    if (control !== undefined) {
      flush();
      items.push({ k: control });
      i += 1;
      continue;
    }
    const point = data.codePointAt(i) ?? code;
    const width = point > 0xffff ? 2 : 1;
    // A lone half of a surrogate pair, a C1 control or another C0 byte: dropped.
    const lone = point >= 0xd800 && point <= 0xdfff;
    if (!isControl(point) && !lone) text += data.slice(i, i + width);
    i += width;
  }
  flush();
  return items;
}

/** The UTF-8 bytes of a text item; zero for a key. */
export function textBytes(item: PocketKeyItem): number {
  return 't' in item ? new TextEncoder().encode(item.t).length : 0;
}

/** Whether a named key must be the only item of its write: every one but Backspace. */
export function standsAlone(item: PocketKeyItem): boolean {
  return 'k' in item && item.k !== 'BSpace';
}

/**
 * A text item over the write's byte cap, cut at code points into items under
 * it; a single code point over it (never, in UTF-8) is dropped. Any other
 * item as it is.
 */
export function withinCap(item: PocketKeyItem): PocketKeyItem[] {
  if (!('t' in item) || textBytes(item) <= POCKET_KEYS_MAX_TEXT_BYTES) return [item];
  const out: PocketKeyItem[] = [];
  let piece = '';
  let bytes = 0;
  const encoder = new TextEncoder();
  for (const ch of item.t) {
    const size = encoder.encode(ch).length;
    if (size > POCKET_KEYS_MAX_TEXT_BYTES) continue;
    if (bytes + size > POCKET_KEYS_MAX_TEXT_BYTES) {
      if (piece.length > 0) out.push({ t: piece });
      piece = '';
      bytes = 0;
    }
    piece += ch;
    bytes += size;
  }
  if (piece.length > 0) out.push({ t: piece });
  return out;
}

/**
 * THE NEXT WRITE'S ITEMS (D38), taken from the front of `pending`: a named key
 * other than Backspace alone; otherwise the leading text and Backspace items,
 * at most {@link POCKET_KEYS_MAX_ITEMS} of them and
 * {@link POCKET_KEYS_MAX_TEXT_BYTES} bytes of text, two texts in a row joined
 * into one item. Answers the batch and what is left, in order.
 */
export function takeBatch(pending: readonly PocketKeyItem[]): { batch: PocketKeyItem[]; rest: PocketKeyItem[] } {
  const first = pending[0];
  if (first === undefined) return { batch: [], rest: [] };
  if (standsAlone(first)) return { batch: [first], rest: pending.slice(1) };
  const batch: PocketKeyItem[] = [];
  let bytes = 0;
  let i = 0;
  while (i < pending.length) {
    const next = pending[i];
    if (next === undefined || standsAlone(next)) break;
    const size = textBytes(next);
    if (bytes + size > POCKET_KEYS_MAX_TEXT_BYTES) break;
    const last = batch[batch.length - 1];
    if ('t' in next && last !== undefined && 't' in last) {
      batch[batch.length - 1] = { t: last.t + next.t };
    } else {
      if (batch.length >= POCKET_KEYS_MAX_ITEMS) break;
      batch.push(next);
    }
    bytes += size;
    i += 1;
  }
  return { batch, rest: pending.slice(i) };
}

// ---------------------------------------------------------------------------
// The question's press, and the message line (D38)
// ---------------------------------------------------------------------------

/**
 * The marker a chunk presses, or null: ONE digit, while the picture drawn asks
 * and the session's reply offer lists that digit among its pressable markers
 * with a question and a mark to echo. Anything else is a key.
 */
export function pressedMarker(
  data: string,
  screen: Pick<PocketScreen, 'asking'> | null,
  offer: PocketReplyOffer | null
): string | null {
  if (!/^[0-9]$/.test(data)) return null;
  if (screen === null || screen.asking !== true) return null;
  if (offer === null || offer.question === null || offer.mark === null) return null;
  return offer.pressable.includes(data) ? data : null;
}

/** Whether the pane draws its one message line (D38, R4): Read and write, and the offer says a message may go now. */
export function sayLineShown(level: SharedLevel | null | undefined, offer: PocketReplyOffer | null): boolean {
  return level === 'read-write' && offer !== null && offer.canSay === true;
}

/** Why a paste is refused before anything is sent, or null (D38): only its size, the one rule the spec gives this Mac. */
export function pasteRefusal(text: string): string | null {
  if (text.length === 0) return null;
  return new TextEncoder().encode(text).length > POCKET_PASTE_MAX_TEXT_BYTES ? PASTE_TOO_LONG : null;
}

// ---------------------------------------------------------------------------
// The sender (D38): one write in flight, the gap, the question's lock
// ---------------------------------------------------------------------------

/** The four writes, as the bridge's `sharing` member spells them. */
export interface SharedWriter {
  keys(input: { sessionId: string; keys: PocketKeyItem[]; turn: string; dialog: string | null }): Promise<PocketWriteAnswer>;
  paste(input: { sessionId: string; text: string; turn: string; dialog: string | null }): Promise<PocketWriteAnswer>;
  choose(input: { sessionId: string; question: string; mark: string; marker: string }): Promise<PocketWriteAnswer>;
  say(input: { sessionId: string; text: string }): Promise<PocketWriteAnswer>;
}

/** The picture drawn now: the door's screen and the revision it came with. */
export interface SharedPicture {
  readonly screen: PocketScreen;
  readonly revision: string;
}

/** What the sender reads and tells. Every reader is asked when it is needed and never captured. */
export interface SharedInputDeps {
  readonly sessionId: string;
  /** The bridge's writes, or null on a build without them. */
  writer(): SharedWriter | null;
  /** True only at Read and write (D37), asked at every key. */
  canWrite(): boolean;
  /** The picture drawn now, or null before the first. */
  picture(): SharedPicture | null;
  /** The session's last reply offer, or null. */
  offer(): PocketReplyOffer | null;
  /** The one sentence the strip draws for a refusal, or null to clear it. */
  onLine(line: string | null): void;
  /** A key or a paste is about to go: the pane returns to the live picture first. */
  onSend(): void;
  /** A write landed: the pane asks the session's reply offer again. */
  onLanded(): void;
  /**
   * PHASE 378'S FIX ROUND (lens 3): a digit inside a question asks the offer
   * at the picture it was pressed against. Null when the offer held was read
   * there already (and, once a picture, lists something to press); otherwise a
   * promise that resolves when a read there lands, the picture moves, or the
   * follower's bound passes (./offer-follow.ts). Absent: the offer held is
   * decided over as it is, the rule before.
   */
  offerAt?(screen: PocketScreen): Promise<void> | null;
  now(): number;
  setTimer(run: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
}

type Queued = { kind: 'key'; item: PocketKeyItem } | { kind: 'paste'; text: string; turn: string; dialog: string | null; revision: string };

/** What waits behind a held digit: a chunk the terminal handed `onData`, or a paste. */
type Held = { kind: 'data'; chunk: string } | { kind: 'paste'; text: string };

/**
 * THE PANE'S ONE SENDER (D38): keys, a paste and a press, in the order he made
 * them, through one write in flight; a message beside them. Memory only.
 */
export class SharedInput {
  private pending: Queued[] = [];
  private inFlight = false;
  private gap: unknown = null;
  private lastStarted: number | null = null;
  private lastTurn: string | null = null;
  private lastRevision: string | null = null;
  private lastOutcome: 'done' | 'changed' | 'other' | null = null;
  private stopped = false;
  /**
   * A digit pressed inside a question, held while the offer is read at the
   * picture it was pressed against, and what he typed after it, in order
   * (Phase 378's fix round). Null while nothing is held.
   */
  private holding: { readonly typed: SharedPicture; readonly after: Held[] } | null = null;

  constructor(private readonly deps: SharedInputDeps) {}

  /** One chunk the terminal handed `onData`: a paste, a press, or keys. */
  data(chunk: string): void {
    if (this.stopped || !this.deps.canWrite()) return;
    if (this.holding !== null) {
      this.holding.after.push({ kind: 'data', chunk });
      return;
    }
    const drawn = this.deps.picture();
    // PHASE 378'S FIX ROUND (lens 3): a digit inside a question whose offer
    // was read at another picture waits, at most the follower's bound, for
    // the offer at its own, so a press never goes as keys against an offer
    // read before the question. It goes as `choose` once the door lists the
    // option; a press that lands before his Mac has listed the options
    // follows an offer that lists nothing and goes as keys, as D38 says (the
    // reverify's race: 18 of 56 presses, all within 1 s of the question).
    // Everything typed meanwhile waits behind it.
    if (/^[0-9]$/.test(chunk) && drawn !== null && drawn.screen.asking === true) {
      const waiting = this.deps.offerAt?.(drawn.screen) ?? null;
      if (waiting !== null) {
        const held = { typed: drawn, after: [{ kind: 'data', chunk } as Held] };
        this.holding = held;
        void waiting.then(() => this.release(held));
        return;
      }
    }
    this.dataNow(chunk);
  }

  /** What was held behind a digit, let go in order once its offer is read; nothing of it when the question moved. */
  private release(held: { readonly typed: SharedPicture; readonly after: Held[] }): void {
    if (this.holding !== held) return;
    this.holding = null;
    if (this.stopped || !this.deps.canWrite()) return;
    const now = this.deps.picture();
    if (now === null || now.screen.turn !== held.typed.screen.turn || now.screen.dialog !== held.typed.screen.dialog) {
      // The question moved while its offer was read: what he typed against the
      // old one is never sent (a key held and sent later is the late Return).
      this.deps.onLine(SCREEN_QUESTION_MOVED);
      return;
    }
    for (const one of held.after) {
      if (one.kind === 'data') this.dataNow(one.chunk);
      else this.pasteNow(one.text);
    }
  }

  /** One chunk decided over the offer held now: a paste, a press, or keys. */
  private dataNow(chunk: string): void {
    if (this.stopped || !this.deps.canWrite()) return;
    const pasted = pastedText(chunk);
    if (pasted !== null) {
      this.pasteNow(pasted);
      return;
    }
    const drawn = this.deps.picture();
    const marker = pressedMarker(chunk, drawn?.screen ?? null, this.deps.offer());
    if (marker !== null) {
      this.press(marker);
      return;
    }
    const items = itemsOfData(chunk).flatMap(withinCap);
    if (items.length === 0) return;
    if (drawn === null || drawn.screen.typable !== true) {
      this.pending = [];
      this.deps.onLine(SCREEN_NOT_TYPABLE);
      return;
    }
    if (drawn.screen.asking && this.spent(drawn)) {
      // One batch per picture inside a question: never sent, ever.
      this.deps.onLine(SCREEN_QUESTION_MOVED);
      return;
    }
    this.deps.onSend();
    for (const item of items) this.pending.push({ kind: 'key', item });
    this.flush();
  }

  /** ⌘V's text, or the menu's Paste: alone in its write, stamped with the picture drawn now. */
  paste(text: string): void {
    if (this.stopped || !this.deps.canWrite()) return;
    if (this.holding !== null) {
      // Behind a digit whose offer is being read: in the order he made them.
      if (text.length > 0) this.holding.after.push({ kind: 'paste', text });
      return;
    }
    this.pasteNow(text);
  }

  /** The paste itself, decided over the picture drawn now. */
  private pasteNow(text: string): void {
    if (this.stopped || !this.deps.canWrite()) return;
    if (text.length === 0) return;
    const refused = pasteRefusal(text);
    if (refused !== null) {
      this.deps.onLine(refused);
      return;
    }
    const drawn = this.deps.picture();
    if (drawn === null || drawn.screen.typable !== true) {
      this.pending = [];
      this.deps.onLine(SCREEN_NOT_TYPABLE);
      return;
    }
    if (drawn.screen.asking && this.spent(drawn)) {
      this.deps.onLine(SCREEN_QUESTION_MOVED);
      return;
    }
    this.deps.onSend();
    this.pending.push({ kind: 'paste', text, turn: drawn.screen.turn, dialog: drawn.screen.dialog, revision: drawn.revision });
    this.flush();
  }

  /**
   * ONE MESSAGE from the line (D38): sent at once, never queued behind keys and
   * never retried. Answers true when it landed, so the line can clear itself;
   * a refusal keeps his words and the strip says why.
   */
  async say(text: string): Promise<boolean> {
    if (this.stopped || !this.deps.canWrite() || text.length === 0) return false;
    const writer = this.deps.writer();
    if (writer === null) return false;
    let answer: PocketWriteAnswer;
    try {
      answer = await writer.say({ sessionId: this.deps.sessionId, text });
    } catch {
      return false;
    }
    if (this.stopped) return false;
    if (answer.outcome === 'done') {
      this.deps.onLine(null);
      this.deps.onLanded();
      return true;
    }
    this.deps.onLine(answer.sentence);
    return false;
  }

  /** A new picture was drawn: the question's lock may be released, and what waits may go. */
  pictureChanged(): void {
    if (this.stopped) return;
    const drawn = this.deps.picture();
    if (drawn === null) return;
    if (drawn.screen.typable !== true && this.pending.length > 0) {
      this.pending = [];
      this.deps.onLine(SCREEN_NOT_TYPABLE);
    }
    this.flush();
  }

  /** The pane went away, or its level fell: everything waiting is dropped and nothing more is started. */
  stop(): void {
    this.stopped = true;
    this.pending = [];
    this.holding = null;
    if (this.gap !== null) this.deps.clearTimer(this.gap);
    this.gap = null;
  }

  /** The lock (the phone's D29), read off the question id and the revision, never off which answer came first. */
  lockHolds(drawn: SharedPicture): boolean {
    switch (this.lastOutcome) {
      case 'done':
        return drawn.screen.turn === this.lastTurn;
      case 'changed':
        return drawn.revision === this.lastRevision;
      default:
        return false;
    }
  }

  /** Whether the picture is spent inside a question: a write is in flight, or the lock holds. */
  private spent(drawn: SharedPicture): boolean {
    return this.inFlight || this.lockHolds(drawn);
  }

  /** A press of one option of the question drawn: one write, through the one slot. */
  private press(marker: string): void {
    const drawn = this.deps.picture();
    const offer = this.deps.offer();
    if (drawn === null || offer === null || offer.question === null || offer.mark === null) return;
    if (this.spent(drawn)) {
      this.deps.onLine(SCREEN_QUESTION_MOVED);
      return;
    }
    const writer = this.deps.writer();
    if (writer === null) return;
    const { question, mark } = offer;
    this.start(drawn.screen.turn, drawn.revision, () =>
      writer.choose({ sessionId: this.deps.sessionId, question, mark, marker })
    );
  }

  /** Start the next write when one may start. */
  private flush(): void {
    if (this.stopped || this.inFlight || this.gap !== null || this.pending.length === 0) return;
    if (!this.deps.canWrite()) {
      this.pending = [];
      return;
    }
    const drawn = this.deps.picture();
    if (drawn === null) return;
    if (drawn.screen.typable !== true) {
      this.pending = [];
      this.deps.onLine(SCREEN_NOT_TYPABLE);
      return;
    }
    if (drawn.screen.asking && this.lockHolds(drawn)) {
      this.pending = [];
      this.deps.onLine(SCREEN_QUESTION_MOVED);
      return;
    }
    const now = this.deps.now();
    if (this.lastStarted !== null && now - this.lastStarted < KEYS_GAP_MS) {
      this.gap = this.deps.setTimer(() => {
        this.gap = null;
        this.flush();
      }, KEYS_GAP_MS - (now - this.lastStarted));
      return;
    }
    const writer = this.deps.writer();
    if (writer === null) {
      this.pending = [];
      return;
    }
    const head = this.pending[0];
    if (head?.kind === 'paste') {
      // ALONE in its write, with the stamp of his press, never the picture drawn now.
      this.pending.shift();
      this.start(head.turn, head.revision, () =>
        writer.paste({ sessionId: this.deps.sessionId, text: head.text, turn: head.turn, dialog: head.dialog })
      );
      return;
    }
    const keys: PocketKeyItem[] = [];
    while (this.pending[0]?.kind === 'key') {
      const next = this.pending[0];
      keys.push(next.item);
      this.pending.shift();
    }
    const { batch, rest } = takeBatch(keys);
    this.pending = [...rest.map((item): Queued => ({ kind: 'key', item })), ...this.pending];
    if (batch.length === 0) return;
    const { turn, dialog } = drawn.screen;
    this.start(turn, drawn.revision, () => writer.keys({ sessionId: this.deps.sessionId, keys: batch, turn, dialog }));
  }

  /** One write: stamped, in flight, answered once, never retried. */
  private start(turn: string, revision: string, send: () => Promise<PocketWriteAnswer>): void {
    this.inFlight = true;
    this.lastStarted = this.deps.now();
    this.lastTurn = turn;
    this.lastRevision = revision;
    this.lastOutcome = null;
    void send().then(
      (answer) => this.answered(answer),
      () => this.answered(null)
    );
  }

  private answered(answer: PocketWriteAnswer | null): void {
    this.inFlight = false;
    if (this.stopped) return;
    if (answer !== null && answer.outcome === 'done') {
      this.lastOutcome = 'done';
      this.deps.onLine(null);
      this.deps.onLanded();
    } else if (answer !== null && answer.reason === 'changed') {
      this.lastOutcome = 'changed';
      this.deps.onLine(answer.sentence);
    } else {
      this.lastOutcome = 'other';
      this.deps.onLine(answer?.sentence ?? null);
    }
    this.flush();
  }
}

/** The contract's 37 names, re-exported so a reader of this table sees the set it must cover. */
export const CONTRACT_KEY_NAMES: readonly PocketScreenKeyName[] = POCKET_SCREEN_KEY_NAMES;
