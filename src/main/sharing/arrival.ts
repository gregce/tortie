/**
 * Where a `tortie://join` link waits for the join sheet (Phase 378,
 * build/p378/SPEC.md D19 to D23 and D27; research 148 §4.1 and §4.2).
 *
 * ## The listener (D19)
 *
 * Electron hands `open-url` EVERY GURL event macOS delivers, of any scheme
 * (`electron_application.mm`, research 148 §4.1), and it must be listened for
 * from the app's first moment or a link that LAUNCHED Tortie is lost. So
 * src/main/index.ts calls {@link installJoinLinkListener} inside
 * `will-finish-launching`, beside `open-file`, and this module's handler,
 * {@link receiveJoinLink}, does exactly this, in this order:
 *
 *   1. `event.preventDefault()`, its first statement;
 *   2. the scheme, checked to be `tortie:` before ANYTHING else is asked of the
 *      text or of the app; any other URL is dropped;
 *   3. a link that arrives while the app quits is dropped: the slot is memory
 *      and no window will draw it (stated, research 148 §4.2);
 *   4. only the `join` host is acted on; any other `tortie:` URL is dropped;
 *   5. the link goes to the slot (below), and once the app is ready the window
 *      is brought forward WITHOUT `app.focus({ steal: true })` (D22,
 *      `revealAppWindow` in src/main/index.ts) and the renderer is nudged.
 *
 * A dropped URL is ONE log line giving a reason WORD and the LENGTH. It never
 * names the URL, any part of it, or the link's secret: the URL arrived from
 * whoever fired it and the link is a bearer secret (D7, D19).
 *
 * ## The slot (D20)
 *
 * It is typed and its own, beside `src/main/shell/pending.ts`, which does not
 * change, and it holds AT MOST ONE link with an opaque handle (16 random bytes,
 * hex). The renderer is handed {@link SharedArrival}: the project's name and
 * the From row as the link says them, the minute it ends, one of D28's
 * sentences when it will not be sent, and the handle. NEVER `ps`, `dk`, `dx`
 * or `fp`: those leave the slot only to the client, in main, through
 * {@link claimJoinLink} when Join is pressed.
 *
 * THE FIRST LINK STAYS. A link held in the slot is a sheet that is open (or is
 * about to be: a cold launch's window pulls it on load), and while it is open a
 * NEWER ARRIVAL NEVER REPLACES IT: it is dropped with one log line. A page or an
 * agent can fire a link while he types; the shell slot's "last arrival wins"
 * (`pending.ts:38-48`) would let it swap the sheet he is reading. Only his own
 * paste into the sheet's field replaces the held link ({@link pasteJoinLink},
 * D27), because that IS the sheet's content. The slot empties when the sheet
 * closes ({@link releaseJoinArrival}, the renderer's Cancel through
 * `sharing:stopJoin`) or when Join hands the link to the client
 * ({@link claimJoinLink}).
 *
 * There is no retry loop of VS Code's (eleven tries 500 ms apart, then the URLs
 * dropped, research 148 §4.2): the renderer pulls the slot on load
 * (`sharing:takeArrival`) and on the nudge, as it pulls the folder slot, and a
 * pull never empties it, so a reload draws the same sheet again.
 *
 * ## THE CAP (D21)
 *
 * Before Join, nothing here sends, resolves, opens a project, starts a session
 * or writes to disk: the slot is memory, the parser is pure (./link.ts), and the
 * only side effects are the window brought forward, the nudge and the log line.
 * Row K5 of `__tests__/p378-link.test.ts` spies on `dns`, `net`, `fs` and the
 * project store through every case.
 */

import { randomBytes } from 'node:crypto';

import { EVT_SHARING_ARRIVAL, type SharedArrival } from '@shared/ipc/sharing';
import { getLog } from '../log';
import { broadcastEvent } from '../typed-events';
import {
  hasTortieScheme,
  judgeJoinLink,
  namesJoinHost,
  parseJoinLink,
  type JoinLink,
  type JoinLinkReading
} from './link';

const sharingLog = getLog('sharing');

// ---------------------------------------------------------------------------
// The slot
// ---------------------------------------------------------------------------

interface Held {
  /** 16 random bytes, hex. Opaque: it names this one arrival and nothing else. */
  readonly handle: string;
  /** The grammar's answer, read once when the link arrived or was pasted. */
  readonly reading: JoinLinkReading;
}

let held: Held | null = null;

/** The two things the judge reads that are not the link: the clock and this Mac's own door's public name. */
export interface JoinLinkReaders {
  now(): number;
  /** This Mac's own door's public name, or null when it has none (D28's self-join check). */
  ownPublicName(): string | null;
  /**
   * PHASE 379 (D18), MOVED BY PHASE 379.2 (build/p3792/SPEC.md D6, D7): the
   * Into row, by the setup's own folder rule read before Join, when the
   * share's remote is not known yet (`intoOf` in ./setup.ts, handed in by
   * src/main/capabilities.ts so this module's imports stay the four row K5
   * pins): `folder`, the folder the code goes in unless it adopts, and
   * `existing`, `~/<name>` when that already holds its own `.git` folder, which
   * the setup adopts when it is a clone of the share's remote. Asked only for
   * an `m=o` link the judge passed, so a Sessions link reaches no file, as at
   * the parent. Null: none can be named.
   */
  intoFor(name: string): { folder: string; existing: string | null } | null;
}

let readers: JoinLinkReaders = { now: () => Date.now(), ownPublicName: () => null, intoFor: () => null };

/**
 * Wire the readers (src/main/capabilities.ts hands `ownPublicName` from the
 * door's host, `PocketSharingPort.ownPublicName`). Until it is wired a link to
 * this Mac's own door is caught by the client at Join instead (C6).
 */
export function setJoinLinkReaders(next: Partial<JoinLinkReaders>): void {
  readers = { ...readers, ...next };
}

function newHandle(): string {
  return randomBytes(16).toString('hex');
}

/** What the renderer is handed for the held link, judged now. Never the four keys (D20). */
function arrivalOf(h: Held): SharedArrival {
  const r = h.reading;
  if (!r.ok) return { handle: h.handle, project: '', from: '', ends: 0, refusal: r.sentence };
  const judged = judgeJoinLink(r.link, readers.now(), readers.ownPublicName());
  // Phase 379 (D18): an Orchestrator link says so, and names the clone's folder
  // before Join. A Sessions link's arrival carries exactly Phase 378's fields.
  // Phase 379.2 (D7): `intoExisting` only when the reader names an existing
  // folder, so an arrival with none is the parent's byte for byte.
  const orchestrator = r.link.flavor === 'orchestrator';
  const into = orchestrator && judged === null ? readers.intoFor(r.link.name ?? r.link.from) : null;
  return {
    handle: h.handle,
    project: r.link.name ?? '',
    from: r.link.from,
    ends: r.link.ends,
    refusal: judged === null ? null : judged.sentence,
    ...(orchestrator
      ? {
          flavor: 'orchestrator' as const,
          into: into?.folder ?? null,
          ...(into !== null && into.existing !== null ? { intoExisting: into.existing } : {})
        }
      : {})
  };
}

/** Why a URL was dropped: the one word its log line gives. */
export type JoinLinkDrop = 'scheme' | 'quitting' | 'host' | 'held';

/** The one log line a dropped URL gets: its reason word and its length, never the URL (D19). */
function dropLine(reason: JoinLinkDrop, size: number): 'dropped' {
  sharingLog.info(`a link was dropped (${reason}, ${String(size)} characters)`, { reason, size });
  return 'dropped';
}

/** A string's length, or 0 for anything else. */
function sizeOf(value: unknown): number {
  return typeof value === 'string' ? value.length : 0;
}

/**
 * An ARRIVING link (`open-url`), already known to be a `tortie://join` text.
 * Held when the slot is empty; dropped, with one line, when a sheet already
 * holds a link (D20), without being read at all.
 */
export function arriveJoinLink(text: string): 'held' | 'dropped' {
  if (held !== null) return dropLine('held', sizeOf(text));
  held = { handle: newHandle(), reading: parseJoinLink(text) };
  return 'held';
}

/**
 * A PASTED link (`sharing:readLink`, D27): the sheet's own field, read once
 * through the same parser. It replaces whatever the slot held, because it is
 * the sheet's content, and answers what the sheet draws next. Sends nothing.
 */
export function pasteJoinLink(text: unknown): SharedArrival {
  held = { handle: newHandle(), reading: parseJoinLink(text) };
  return arrivalOf(held);
}

/** The held link as the sheet draws it, or null (`sharing:takeArrival`). A pull never empties the slot. */
export function takeJoinArrival(): SharedArrival | null {
  return held === null ? null : arrivalOf(held);
}

/** The sheet closed with this handle: the slot empties, so the next link can open a sheet. False for any other handle. */
export function releaseJoinArrival(handle: string): boolean {
  if (held === null || held.handle !== handle) return false;
  held = null;
  return true;
}

/** What Join gets: the link, a refusal sentence, or nothing for a handle the slot does not hold. */
export type JoinLinkClaim = { readonly link: JoinLink } | { readonly refusal: string } | null;

/**
 * Join was pressed for this handle (the client, `sharing:join`). The link is
 * judged again NOW (the clock moved since the sheet drew it). A link that may
 * be sent LEAVES THE SLOT and goes to the caller with its keys and secret; a
 * refused one stays, so the sheet still shows why; any other handle answers
 * null. This is the one way the four keys leave the slot.
 */
export function claimJoinLink(handle: string): JoinLinkClaim {
  if (held === null || held.handle !== handle) return null;
  const r = held.reading;
  if (!r.ok) return { refusal: r.sentence };
  const judged = judgeJoinLink(r.link, readers.now(), readers.ownPublicName());
  if (judged !== null) return { refusal: judged.sentence };
  held = null;
  return { link: r.link };
}

/** Tests only: empty the slot and put the readers back. */
export function resetJoinLinkSlotForTests(): void {
  held = null;
  readers = { now: () => Date.now(), ownPublicName: () => null, intoFor: () => null };
}

// ---------------------------------------------------------------------------
// The listener (D19, D22)
// ---------------------------------------------------------------------------

/** The `open-url` event, as far as this module touches it. */
export interface JoinLinkEvent {
  preventDefault(): void;
}

/** What `app` is to the listener: something that emits `open-url`. A fake in K4. */
export interface JoinLinkEventSource {
  on(event: 'open-url', listener: (event: JoinLinkEvent, url: string) => void): unknown;
}

/** What the listener asks of the app. */
export interface JoinLinkListenerDeps {
  /** True once the app is ready. Before that the link waits for the window's own pull on load. */
  ready(): boolean;
  /** True once a quit has begun (`appLifecycleState() === 'quitting'`). */
  quitting(): boolean;
  /** Bring the window forward and focus it, never with `app.focus({ steal: true })` (D22). */
  reveal(): void;
}

/** What one `open-url` came to: dropped, held for the window's own pull, or shown. */
export type JoinLinkReceipt = 'dropped' | 'held' | 'shown';

/**
 * One `open-url` (D19). Its FIRST statement is `event.preventDefault()` and its
 * second asks the scheme; nothing else is asked before them. Exported for row K4.
 */
export function receiveJoinLink(event: JoinLinkEvent, url: unknown, deps: JoinLinkListenerDeps): JoinLinkReceipt {
  event.preventDefault();
  if (!hasTortieScheme(url)) return dropLine('scheme', sizeOf(url));
  if (deps.quitting()) return dropLine('quitting', sizeOf(url));
  if (!namesJoinHost(url)) return dropLine('host', sizeOf(url));
  if (arriveJoinLink(url as string) === 'dropped') return 'dropped';
  if (!deps.ready()) return 'held';
  deps.reveal();
  broadcastEvent(EVT_SHARING_ARRIVAL);
  return 'shown';
}

/**
 * Listen for links. src/main/index.ts calls this ONCE, inside
 * `will-finish-launching`, so a link that launched Tortie cold is caught too.
 */
export function installJoinLinkListener(target: JoinLinkEventSource, deps: JoinLinkListenerDeps): void {
  target.on('open-url', (event, url) => {
    receiveJoinLink(event, url, deps);
  });
}
