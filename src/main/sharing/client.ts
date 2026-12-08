/**
 * THE SECOND MAC'S CLIENT for another Mac's door (Phase 378, build/p378/SPEC.md
 * D29, D33; research 148 §6 and §13.2).
 *
 * A Mac that pressed Join on a `tortie://join` link talks to the owner's door
 * exactly as a phone does: the same `/pair`, the same signed requests, the
 * same routes, the same answers. Nothing here is a new route and nothing here
 * asks the owner's Mac for more than his press named: every limit is held on
 * HIS Mac, by the scope his door stored for this one device (Phase 377). This
 * module only makes the requests well, and makes them few.
 *
 * ## Join: one presentation, sealed under the invite's own infos
 *
 * At Join this Mac makes three keys of its own (Ed25519 to sign, X25519 for the
 * pairing's binding, P-256 for every TLS handshake), seals its presentation
 * under the link's one-shot secret with `SHARE_PAIRING_INFOS` (`../pocket/
 * door-crypto.ts`, the ONE module its sealing and signing come from, which the
 * door's own pairing reads too), and presents it to `POST /pair` with no client
 * certificate. The answer is `allowed` with the certificate the door issued
 * over this Mac's client key, or `refused`, which is the same bytes for a used,
 * a cancelled, an expired and a forged link (research 148 §3.9). A lost answer
 * is asked again with the SAME keys, because the door serves the same
 * certificate again to the same key for ten minutes (D11). The secret's bytes
 * are zeroed once the seal holds them.
 *
 * ## The pin before any HTTP byte
 *
 * Every connection is made HERE, by {@link PinnedAgent}'s own
 * `createConnection`, and handed to the HTTP client only after the TLS
 * handshake completed and the door's key hashed to the link's `fp`. A door with
 * another key is closed with not one byte of a request written to it (rows C2
 * and L2d hold it: the wrong door counts no application data). TLS 1.3 only, the
 * public name as SNI and as `Host` (`<name>:<port>`), as the phone sends them.
 *
 * ## Few lines, kept open
 *
 * A new connection through Funnel costs about 170 to 205 ms (research 148 §6),
 * so the lines are KEPT: one `https.Agent` per join with keep-alive. And the
 * owner's door admits at most `PER_SOURCE_MAX` (4) connections from one public
 * address, which every device behind one NAT shares, his own phone among them
 * when this Mac sits on his network, so (Phase 378's fix round, lens 3):
 *
 *   - every line to one door, from every join on this Mac, is counted by ONE
 *     {@link DoorLines} gate and never passes {@link SHARE_LINES_MAX} (3), one
 *     fewer than the door admits, so a phone behind the same address always
 *     finds a line; a fourth waits, and asks an idle line to close for it;
 *   - at most {@link SHARE_POLLS_MAX} (2) held screen polls at once; a third
 *     open pane waits its turn and keeps its last picture (the pane's own), so
 *     the list, a session read and a write always have a line;
 *   - an idle line is closed by this Mac after {@link SHARE_IDLE_LINE_MS}, a
 *     second before the door would close it, so a write is never written into a
 *     line the door is closing;
 *   - a line is given back only once the door has closed it (Phase 378.3,
 *     build/p3783/SPEC.md), because the door counts it until then.
 *
 * Since Phase 381 (build/p381/SPEC.md D11) HIS PHONE's screen of a joined
 * session is read through {@link ShareClient.screenNow}: UNHELD, on the general
 * read path, taking no held-poll slot and moving none of the window's pacing,
 * so the window's panes never wait behind a phone; `./phone-shares.ts` reads
 * it at most once a second per session and one relayed read at a time per
 * join. Since its fix round every relayed read goes by the phone's read path
 * (`phoneRead`): it begins only while a line stays free for the window, and a
 * window request that would wait for a line cuts it ({@link DoorLines.begin}),
 * because a slow answer to his phone had held the last line and made the
 * window's keys wait 7.6 s.
 *
 * Since Phase 382 (build/p382/SPEC.md D23) the shared project's FILES are read
 * through {@link ShareClient.filesRead}, and since its third round (his ruling
 * of 2026-12-08, "Redesign: own line") ON A CONNECTION OF THEIR OWN: one files
 * line per join, its own {@link DoorLines} gate of one, named to the door by the
 * ALPN protocol `SHARE_FILES_ALPN` (`../pocket/door/limits.ts`), which an owner's
 * door of this version counts apart from this address's four. No files read
 * ever rides the window's lines, and no window request or read of his phone
 * ever rides the files line, so a files read cannot hold, delay or be queued
 * ahead of a key, a list read, a pane's poll or his phone's read. The window's
 * lines name `SHARE_WINDOW_ALPN`; an owner's door that answers it holds files
 * lines apart ({@link DoorLines.filesLine}), and the files line is opened only
 * then, so an earlier owner is never sent one.
 *
 * ## A line is given back once the door has closed it
 *
 * The door counts a line from its connection until it has seen it close, and
 * a busy Mac can see a close later than any guess (the 0.119.0 release run:
 * a line given back 250 ms after this Mac closed it was still counted, so the
 * door counted four). So this Mac never destroys a line the door can count:
 * every way it closes one, the idle close, a line handed over to a request
 * that waits, a client closed, an answer abandoned, the pin's refusal and an
 * answer that said `Connection: close`, goes through {@link retireLine}, which
 * half-closes it (TLS's close_notify, then a FIN; no request byte) and keeps
 * reading until the door's own close comes back. Only the line's close gives
 * its place back, and a half-closed line closes only when the door closed it
 * or {@link SHARE_LINE_CLOSE_MS} passed. Never sooner than
 * {@link SHARE_LINE_GRACE_MS} after it began to close, as before this phase;
 * and a line that is closing is never handed to a request, nor pooled or
 * destroyed by Node when an answer on it ends.
 *
 * ## Never retried, asked once more
 *
 * NO WRITE IS EVER RETRIED (D29): a write whose answer did not come is
 * answered `failed`, "it may not have been done", because sending it again
 * could type it twice, and a write that found no line is answered "nothing was
 * sent". A READ whose line broke, or whose line could not be made, is asked once
 * more, on a new line, {@link SHARE_READ_AGAIN_MS} later. Nothing else repeats.
 *
 * ## What the owner's door answers is held before the window sees it
 *
 * A link names whatever door its author chose, so every answer is held to the
 * shapes the phone refuses outside of, and a run of a screen or a page may hold
 * no control character but the tab: an answer that does not hold is no answer
 * ({@link screenAnswerHolds} and its three siblings).
 *
 * THE WORDS IT CARRIES ARE HELD TOO (Phase 378.1, build/p3781/SPEC.md D4, D6).
 * The three sentences the strip draws whole, the screen's, a page's and a
 * write's, are written out by `heldSentence` (`./held-text.ts`) where this
 * client reads each answer, inside the poll, so the window never receives the
 * door's own spelling: every character with no glyph of its own drawn as its
 * code, a half of a pair made U+FFFD, and 1,000 units at most. And a NAME is
 * never a reason to refuse an answer: the row names, the group labels and the
 * page's name are read as `unknown` and held by the one name rule in
 * `./sessions.ts`, because a refused answer keeps the last list and hides
 * every session the door adds. Every other shape check stands.
 *
 * ## An Orchestrator join's four more routes (Phase 379, build/p379/SPEC.md D9 to D14, D18, D30, D32)
 *
 * A join whose link said `m=o` asks the owner's door four routes of a table of
 * its own, which his door serves only to a device whose stored scope names them
 * and never to a phone (D11, D12):
 *
 *   - `hold` (`GET /v1/hold?hub=&keys=&list=`): ONE held request, at most one in
 *     flight per client ({@link ShareClient.hold}). It carries the hub's tip,
 *     his released keys, his sessions' list revision and his asks, and his door
 *     answers it at once when one of them moved from the query, else at 12 s
 *     (D32). The member's loop (`./orchestrator.ts`) re-issues it as its FIRST
 *     act on every answer, before it serves that answer, and finds no hold out
 *     when it does: the one in flight is cleared before its answer is handed
 *     back. It is a read, so a broken line is asked once more, as every read is.
 *   - `pull` (`GET /v1/pull?since=&after=`): one page of the hub's tree, a read.
 *   - `propose` (`POST /v1/propose`, `{"op":…,"write":…}`): one take, stage,
 *     free, note, done or setup step, the op the hub decides (D4). NEVER
 *     RETRIED, as no write is: an answer that did not come is `null`, and the
 *     hub's ledger answers the same write id once if the caller sends it again.
 *   - `answer` (`POST /v1/answer`, `{"answers":[…],"list":…}`): the way back's
 *     answers to his asks (D30), one POST in flight, never retried, a body over
 *     the door's cap never sent.
 *
 * ## While held, one held screen poll (D14)
 *
 * The hold holds a line, so while a hold is out (or waits for its line, or
 * ended less than {@link SHARE_HOLD_GAP_MS} ago, the gap a loop that re-issues
 * at once leaves) the join's held screen polls are at most
 * `SHARE_POLLS_MAX − 1`, ONE: a second open pane is read UNHELD (no `since`,
 * so the door answers at once) at most once each {@link SHARE_UNHELD_EVERY_MS},
 * and the held one is the pane whose screen changed LAST, so a pane that went
 * quiet yields its slot to one that moved while it was read unheld (§17's
 * stated cost). A hold goes out only while at most one held poll is out. So an
 * Orchestrator join never holds more lines than the parent's Sessions join in
 * the same state: idle with one pane 2, typing 3, two panes 3, no pane 1. A
 * Sessions join never asks a hold, so none of this ever touches it (row P3).
 *
 * ## A held request reuses its connection (the third fix round)
 *
 * His ruling of 2026-12-03 (b): once an Orchestrator join asks its first hold,
 * its next request goes on the line the last one answered on (Node's `lifo`),
 * a line is opened only when none is idle, and a line no request takes is
 * given back through {@link retireLine} as before. With the hold loop's order
 * (`./orchestrator.ts`: an answer that carried no ask first carries the way
 * back's quiet answers, then the next hold, on the line it freed), an idle join
 * holds the hold's line alone: no answer POST opens a second line beside it.
 *
 * ## A hold that does not answer
 *
 * Twice in a row, or no answer for {@link SHARE_HOLD_QUIET_MS}, and the join
 * reads as not answering ({@link ShareClient.holdAnswering}, D17); one answer
 * and it reads as answering again.
 *
 * ## The harness dial (D33)
 *
 * Only under `isHarnessLaunch(process.env)`, `GMUX_HARNESS_SHARE_DIAL=
 * 127.0.0.1:<port>` dials that loopback port with the link's name still as SNI
 * and `Host` (a probe points the public name at the stand-in's forwarder).
 * Anything but `127.0.0.1` refuses to dial at all. An ordinary launch never
 * reads the variable.
 *
 * ## What it does not do
 *
 * It starts no process, writes no file and sets no status: the store is
 * `./store.ts`'s, the sessions are `./sessions.ts`'s. It logs nothing of a
 * request, an answer, a key or the link: no log call here at all.
 */

import {
  X509Certificate,
  createHash,
  createPrivateKey,
  generateKeyPairSync,
  randomBytes,
  type KeyObject
} from 'node:crypto';
import { hostname } from 'node:os';
import { Agent as HttpsAgent, request as httpsRequest } from 'node:https';
import type { RequestOptions } from 'node:https';
import type { Socket } from 'node:net';
import type { Duplex } from 'node:stream';
import { connect as tlsConnect, type TLSSocket } from 'node:tls';

import type {
  PocketKeyItem,
  PocketScreenAnswer,
  PocketScrollbackAnswer,
  PocketScrollbackKeep,
  PocketSessionAnswer,
  PocketSessionWriteId,
  PocketSessionsAnswer,
  PocketWriteAnswer,
  PocketWriteOutcome
} from '@shared/ipc/pocket';
import { sessionNameRefusal } from '@shared/session-names';
import { isHarnessLaunch } from '../harness/launch-gate';
import { SHARE_PAIRING_INFOS, pairingBindingOf, sealPresentationWith, signRequest } from '../pocket/door-crypto';
import { KEEP_ALIVE_TIMEOUT_MS, PER_SOURCE_MAX, POCKET_PEER_BODY_CAPS, SHARE_FILES_ALPN, SHARE_WINDOW_ALPN } from '../pocket/door/limits';
import { DOOR_ANSWER_MAX_BYTES, type DoorSignatureHeaders } from '../pocket/door/wire';
import { phoneIdOf } from '../pocket/pairing';
import { heldSentence } from './held-text';
import { COMMIT_ID, type HubOp } from './state-files';
import type { SharedDeviceKeys } from './store';

// ---------------------------------------------------------------------------
// The numbers
// ---------------------------------------------------------------------------

/**
 * The most lines this Mac opens to one door (Phase 378's fix round, lens 3):
 * one fewer than the door admits from one public address, so a phone behind
 * the same address, his own at home beside this Mac, is never left without a
 * line (measured through Funnel: a phone beside three held lines paired and
 * read 20 of 20).
 */
export const SHARE_LINES_MAX = PER_SOURCE_MAX - 1;
/** Held screen polls at once: one line fewer than this Mac opens, so the last is the list's and the writes'. */
export const SHARE_POLLS_MAX = SHARE_LINES_MAX - 1;
/** An idle kept line is closed by this Mac a second before the door's own keep-alive would close it. */
export const SHARE_IDLE_LINE_MS = KEEP_ALIVE_TIMEOUT_MS - 1_000;
/** The TCP connect and the TLS handshake together (the door gives a handshake 10 s). */
export const SHARE_CONNECT_MS = 10_000;
/** One request, answer included: the door answers within 15 s or refuses. */
export const SHARE_REQUEST_MS = 20_000;
/** How long a read waits before it is asked once more on a new line. */
export const SHARE_READ_AGAIN_MS = 150;
/**
 * PHASE 381's FIX ROUND: a read of his phone's, cut so a window request had
 * its line, is asked again no sooner than this (the relay's own gap between
 * two reads' starts, so a phone still adds at most four requests a second).
 */
export const SHARE_PHONE_AGAIN_MS = 250;
/** How finely a read of his phone's waiting for room asks whether its poll was closed. */
export const SHARE_PHONE_ROOM_SLICE_MS = 50;
/**
 * The least a closing line still counts against the door's four, from the
 * moment this Mac began to close it (or saw it closed, when the door closed it
 * first): before Phase 378.3 the whole rule, now a floor beside the door's own
 * close, so no line is given back sooner than it was.
 */
export const SHARE_LINE_GRACE_MS = 250;
/**
 * The most a line this Mac closes waits for the door's own close before it is
 * cut and given back (Phase 378.3): the door lets an idle line live this long,
 * so a door that has not answered a close by then is not answering.
 */
export const SHARE_LINE_CLOSE_MS = KEEP_ALIVE_TIMEOUT_MS;
/** The `/v1/sessions` target this client reads: every session the scope holds (Claude Code's, or since Phase 380 every agent's), the phone's spelling. */
export const SHARE_SESSIONS_TARGET = '/v1/sessions?show=all&group=project&sort=recent';
/** The variable a harness launch dials loopback with (D33). Never read outside a harness launch. */
export const SHARE_DIAL_ENV = 'GMUX_HARNESS_SHARE_DIAL';
/** The most a label this Mac sends may hold (the door cuts a phone's to the same). */
export const SHARE_LABEL_MAX_UNITS = 64;
/** What this Mac calls itself when its own name will not do. */
export const SHARE_LABEL_FALLBACK = 'A Mac';

/** The four peer routes an Orchestrator join asks (Phase 379, D11): the door's own paths. */
export const SHARE_HOLD_PATH = '/v1/hold';
export const SHARE_PULL_PATH = '/v1/pull';
export const SHARE_PROPOSE_PATH = '/v1/propose';
export const SHARE_ANSWER_PATH = '/v1/answer';
/**
 * How long after a hold ends the join still counts as held (D14): the gap a
 * loop that re-issues the hold at once leaves, so no second held screen poll
 * slips in between two holds.
 */
export const SHARE_HOLD_GAP_MS = 1_000;
/** While held, a second open pane is read unheld at most once in this long (D14). */
export const SHARE_UNHELD_EVERY_MS = 1_000;
/** A hold that failed this many times in a row reads as not answering (D17). */
export const SHARE_HOLD_FAILS = 2;
/** No hold answered for this long, and the join reads as not answering (D17). */
export const SHARE_HOLD_QUIET_MS = 30_000;

// ---------------------------------------------------------------------------
// What a door is, and where it is dialled
// ---------------------------------------------------------------------------

/** The door a join names: what the link carried, and what the store keeps. */
export interface ShareDoor {
  /** The door's public name, a `.ts.net` name. */
  readonly host: string;
  /** 8443 or 10000. */
  readonly port: number;
  /** sha256 of the door's SubjectPublicKeyInfo, base64url. */
  readonly fp: string;
  /** The door's Ed25519 and X25519 public keys, base64url SPKI. */
  readonly dk: string;
  readonly dx: string;
}

/** Where a connection goes, and the name it says. */
export interface ShareDial {
  /** The address dialled: the public name, or `127.0.0.1` under a harness launch (D33). */
  readonly host: string;
  readonly port: number;
  /** SNI: always the door's public name. */
  readonly servername: string;
  /** `Host`: always `<public name>:<public port>`. */
  readonly hostHeader: string;
}

/**
 * Where to dial this door, or null when this run may not dial at all (D33): a
 * harness launch whose `GMUX_HARNESS_SHARE_DIAL` is anything but
 * `127.0.0.1:<port>`. An ordinary launch never reads the variable.
 */
export function shareDialFor(door: Pick<ShareDoor, 'host' | 'port'>, env: NodeJS.ProcessEnv = process.env): ShareDial | null {
  const named = { servername: door.host, hostHeader: `${door.host}:${String(door.port)}` };
  if (!isHarnessLaunch(env)) return { host: door.host, port: door.port, ...named };
  const asked = env[SHARE_DIAL_ENV];
  if (asked === undefined || asked === '') return { host: door.host, port: door.port, ...named };
  const m = /^127\.0\.0\.1:([0-9]{1,5})$/.exec(asked);
  const port = m === null ? Number.NaN : Number(m[1]);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) return null;
  return { host: '127.0.0.1', port, ...named };
}

/** The pin of the key the peer completed this handshake with, base64url sha256 of its SPKI, or null. */
export function pinOfPeer(socket: TLSSocket): string | null {
  try {
    const cert = socket.getPeerX509Certificate();
    if (cert === undefined) return null;
    return createHash('sha256').update(cert.publicKey.export({ type: 'spki', format: 'der' })).digest('base64url');
  } catch {
    return null;
  }
}

/** Why a connection gave no answer. A word, never a value. */
export type ShareFault =
  /** The door's key was not the link's pin: nothing was written to it. */
  | 'pin'
  /** No line could be made: a name that does not answer, a refused or timed-out connect. */
  | 'dial'
  /** This run may not dial (D33). */
  | 'nodial'
  /** The line broke, or the answer did not come in time, after the request had a line. */
  | 'lost'
  /** The answer was larger than any answer the door composes. */
  | 'large'
  /** The client was closed. */
  | 'closed'
  /**
   * PHASE 381's FIX ROUND: a read of HIS PHONE's was cut so the window's
   * request had its line, or found no line it could take before its bound.
   * Never a window request's, never a write's.
   */
  | 'yielded';

class ShareDialError extends Error {
  constructor(readonly fault: ShareFault) {
    super(fault);
  }
}

// ---------------------------------------------------------------------------
// One gate per door: never more than SHARE_LINES_MAX lines
// ---------------------------------------------------------------------------

/**
 * The lines open to ONE door from this whole Mac, across every join to it. A
 * line is taken before a connection is made and given back once it has closed
 * the way the door can see ({@link retireLine}). One past
 * {@link SHARE_LINES_MAX} waits, and asks an idle kept line of any join to that
 * door to close.
 */
export class DoorLines {
  private open = 0;
  private peak = 0;
  private readonly waiting: Array<() => void> = [];
  readonly agents = new Set<PinnedAgent>();
  /**
   * PHASE 382's THIRD ROUND: whether this door holds a files line apart, as its
   * window lines' handshakes last said (it answered `SHARE_WINDOW_ALPN`), or
   * null before any said. A files line is opened only while it is true.
   */
  filesLine: boolean | null = null;

  /**
   * The most lines this gate lets open at once: the window's {@link SHARE_LINES_MAX}
   * for one door, or (Phase 382's third round) ONE for a join's files line.
   */
  constructor(readonly max: number = SHARE_LINES_MAX) {}

  async take(): Promise<() => void> {
    while (this.open >= this.max) {
      for (const agent of this.agents) if (agent.dropOneIdle()) break;
      await new Promise<void>((resolve) => this.waiting.push(resolve));
    }
    this.open += 1;
    this.peak = Math.max(this.peak, this.open);
    let given = false;
    return () => {
      if (given) return;
      given = true;
      this.open -= 1;
      this.waiting.shift()?.();
    };
  }

  /** Whether a request waits for a line: a line a join no longer uses is closed for it. */
  hasWaiting(): boolean {
    return this.waiting.length > 0;
  }

  /** PHASE 382's THIRD ROUND: what a window line's handshake said of the door's files lines. */
  noteDoorAlpn(alpn: string | false | null): void {
    this.filesLine = alpn === SHARE_WINDOW_ALPN;
  }

  /** Open now, and the most ever open at once. For the tests (C4). */
  counts(): { open: number; peak: number } {
    return { open: this.open, peak: this.peak };
  }

  // -------------------------------------------------------------------------
  // PHASE 381's FIX ROUND: HIS PHONE NEVER HOLDS THE LINE THE WINDOW NEEDS
  // -------------------------------------------------------------------------

  /** Requests in flight on this door, the window's and his phone's, one line each. */
  private flying = 0;
  /** How each read of his phone in flight is cut, for a window request that would wait. */
  private readonly phoneFlights = new Set<() => void>();
  private readonly roomWaiters = new Set<() => void>();

  /**
   * One request begins on this door (`exchange`). A WINDOW request (`cut`
   * null) that would wait for a line, because every line is in use, cuts a
   * read of his phone in flight, so the window never waits behind his phone
   * for longer than that line's close. A read of his PHONE hands the way it is
   * cut. The answer ends the request, once.
   */
  begin(cut: (() => void) | null): () => void {
    this.flying += 1;
    if (cut !== null) this.phoneFlights.add(cut);
    else if (this.flying > SHARE_LINES_MAX) {
      for (const phone of this.phoneFlights) {
        phone();
        break;
      }
    }
    let ended = false;
    return () => {
      if (ended) return;
      ended = true;
      this.flying -= 1;
      if (cut !== null) this.phoneFlights.delete(cut);
      for (const wake of [...this.roomWaiters]) wake();
    };
  }

  /**
   * May a read of his phone begin now? Only while, once it holds its line, one
   * more stays free: the last line is the window's list's and writes' (the
   * rule {@link SHARE_POLLS_MAX} keeps for the window's own held polls).
   */
  roomForPhone(): boolean {
    return this.flying <= SHARE_LINES_MAX - 2;
  }

  /** Wait until a request on this door ends, or `ms`. */
  roomChanged(ms: number): Promise<void> {
    return new Promise((resolve) => {
      const wake = (): void => {
        clearTimeout(timer);
        this.roomWaiters.delete(wake);
        resolve();
      };
      const timer = setTimeout(wake, Math.max(0, ms));
      this.roomWaiters.add(wake);
    });
  }

  /** Requests in flight now. For the tests (J17). */
  inFlight(): number {
    return this.flying;
  }
}

const doorLines = new Map<string, DoorLines>();

/** The one gate of the door a dial reaches. */
export function doorLinesFor(dial: ShareDial): DoorLines {
  const key = `${dial.servername}:${String(dial.port)}`;
  let lines = doorLines.get(key);
  if (lines === undefined) {
    lines = new DoorLines();
    doorLines.set(key, lines);
  }
  return lines;
}

/** The identity a paired connection completes its handshake with. */
interface ClientIdentity {
  readonly certPem: string;
  readonly keyPem: string;
}

interface PinnedTarget {
  readonly dial: ShareDial;
  readonly pin: string;
  /** Null for `/pair`: a device that is not paired yet has no certificate. */
  readonly identity: ClientIdentity | null;
  readonly lines: DoorLines;
  /**
   * PHASE 382's THIRD ROUND: the ALPN protocol every line of this target names:
   * `SHARE_WINDOW_ALPN` for the window's lines and `/pair`, `SHARE_FILES_ALPN`
   * for a join's files line.
   */
  readonly alpn: string;
}

// ---------------------------------------------------------------------------
// A line closes the way the door can see (Phase 378.3)
// ---------------------------------------------------------------------------

/** One line's close: whether the door can count it, when it began to close, and the bound. */
interface LineClose {
  /** The TCP connection was made, so the door can have counted the line. */
  connected: boolean;
  /** When this Mac half-closed the line; null until it did. */
  since: number | null;
  /** Cuts the line when the door has not closed it within {@link SHARE_LINE_CLOSE_MS}. */
  bound: ReturnType<typeof setTimeout> | null;
}

/** Every line {@link connectPinned} made, by its socket. */
const lineCloses = new WeakMap<object, LineClose>();

/** Is this one of this module's lines, half-closed and waiting for the door? */
function isClosing(socket: unknown): boolean {
  if (typeof socket !== 'object' || socket === null) return false;
  return (lineCloses.get(socket)?.since ?? null) !== null;
}

/**
 * THE ONE WAY THIS MAC CLOSES A LINE IT IS DONE WITH (Phase 378.3,
 * build/p3783/SPEC.md D1). The line is taken out of its agent's idle lines
 * first, so no request is handed a line that is closing (D4), then
 * half-closed: TLS's close_notify and a FIN, and no request byte, while the
 * line is still read. Its place is given back by its close alone
 * ({@link connectPinned}), and a half-closed line closes when the door has
 * closed it (its FIN or a reset, or bytes Node will not keep on an idle line),
 * or when {@link SHARE_LINE_CLOSE_MS} has passed and the line is cut (D3). A
 * line that never connected is destroyed at once, since the door never counted
 * it; anything that is not this module's line is destroyed, as before.
 */
function retireLine(socket: Duplex, agent: HttpsAgent | null): void {
  if (agent !== null) {
    for (const list of Object.values(agent.freeSockets)) {
      const at = list?.indexOf(socket as Socket) ?? -1;
      if (at !== -1) list?.splice(at, 1);
    }
  }
  const line = lineCloses.get(socket);
  if (line === undefined) {
    socket.destroy();
    return;
  }
  if (line.since !== null || socket.destroyed) return;
  line.since = Date.now();
  if (!line.connected) {
    socket.destroy();
    return;
  }
  line.bound = setTimeout(() => socket.destroy(), SHARE_LINE_CLOSE_MS);
  line.bound.unref();
  socket.end();
}

/**
 * PHASE 382's THIRD ROUND: the ALPN protocols a line offers. A files line offers
 * its own alone, so a door that does not hold files lines apart never takes it
 * for anything else; every other line offers the window's and then HTTP/1.1, so
 * a server that answers HTTP/1.1 alone (Node's own `https.Server` does) is
 * answered as before rather than refusing the handshake.
 */
function alpnOfferOf(alpn: string): string[] {
  return alpn === SHARE_FILES_ALPN ? [alpn] : [alpn, 'http/1.1'];
}

/** One pinned TLS 1.3 connection, handed over only once the pin held. */
function connectPinned(target: PinnedTarget): Promise<TLSSocket> {
  return target.lines.take().then(
    (give) =>
      new Promise<TLSSocket>((resolve, reject) => {
        let settled = false;
        const socket = tlsConnect({
          host: target.dial.host,
          port: target.dial.port,
          servername: target.dial.servername,
          minVersion: 'TLSv1.3',
          maxVersion: 'TLSv1.3',
          // The door's certificate is its own; the PIN is the check, below.
          rejectUnauthorized: false,
          ...(target.identity === null ? {} : { cert: target.identity.certPem, key: target.identity.keyPem }),
          // PHASE 382's THIRD ROUND: the window's lines and a files line each say which they are.
          ALPNProtocols: alpnOfferOf(target.alpn)
        });
        const line: LineClose = { connected: false, since: null, bound: null };
        lineCloses.set(socket, line);
        socket.once('connect', () => {
          line.connected = true;
        });
        // An answer that said `Connection: close` ends its line the way the
        // door can see, not by Node's own end-then-destroy (D1).
        socket.destroySoon = (): void => retireLine(socket, null);
        // THE LINE'S PLACE IS GIVEN BACK BY ITS CLOSE ALONE (D1, D2): for a
        // line this Mac half-closed, that is the door's own close or the bound,
        // and never sooner than SHARE_LINE_GRACE_MS after the close began, as
        // before this phase; for one the door closed first, that long after.
        socket.once('close', () => {
          if (line.bound !== null) clearTimeout(line.bound);
          const wait = (line.since ?? Date.now()) + SHARE_LINE_GRACE_MS - Date.now();
          if (wait > 0) setTimeout(give, wait).unref();
          else give();
        });
        const fail = (fault: ShareFault): void => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          // The pin's refusal (a handshake the door completed and counted) and a
          // handshake that never finished close the way the door can see too.
          retireLine(socket, null);
          reject(new ShareDialError(fault));
        };
        const timer = setTimeout(() => fail('dial'), SHARE_CONNECT_MS);
        socket.once('secureConnect', () => {
          if (settled) return;
          // THE PIN, before the socket is handed to anything that writes.
          if (pinOfPeer(socket) !== target.pin) {
            fail('pin');
            return;
          }
          // PHASE 382's THIRD ROUND: a window line's handshake says whether the
          // door holds a files line apart; a files line the door did not answer
          // as one is closed before a byte of a request is written to it.
          if (target.alpn === SHARE_WINDOW_ALPN) target.lines.noteDoorAlpn(socket.alpnProtocol);
          else if (socket.alpnProtocol !== SHARE_FILES_ALPN) {
            fail('dial');
            return;
          }
          settled = true;
          clearTimeout(timer);
          resolve(socket);
        });
        socket.on('error', () => fail('dial'));
      })
  );
}

/**
 * The agent every request of one join goes through: keep-alive, at most
 * SHARE_LINES_MAX lines, and every line made by {@link connectPinned}, so no
 * request is written to a socket whose pin was not checked.
 */
class PinnedAgent extends HttpsAgent {
  constructor(private readonly target: PinnedTarget, keepAlive: boolean) {
    super({
      keepAlive,
      maxSockets: target.lines.max,
      maxTotalSockets: target.lines.max,
      maxFreeSockets: target.lines.max,
      timeout: SHARE_IDLE_LINE_MS,
      scheduling: 'fifo'
    });
    target.lines.agents.add(this);
    // A line this join just finished with is closed at once while another
    // join's request waits for one of the door's four, so the wait is one
    // answer long rather than an idle timeout long. Only a line Node put among
    // the idle ones: one it handed to this join's next request is in use.
    this.on('free', (socket: Duplex) => {
      if (target.lines.hasWaiting() && this.isIdle(socket)) retireLine(socket, this);
    });
  }

  /**
   * A line that is closing never comes back to this agent (D4): when an answer
   * on it ends, Node would pool it, or destroy it since it is half-closed,
   * which hides the door's close. Its close gives its place back.
   */
  override emit(event: string | symbol, ...args: unknown[]): boolean {
    if (event === 'free' && isClosing(args[0])) return false;
    return super.emit(event, ...args);
  }

  override createConnection(
    _options: RequestOptions,
    callback?: (err: Error | null, stream: Duplex) => void
  ): Duplex | null | undefined {
    if (callback === undefined) return null;
    connectPinned(this.target).then(
      (socket) => {
        // An idle kept line is closed the way the door can see (D1): this
        // listener runs before the agent's own, which would destroy it.
        socket.on('timeout', () => {
          if (this.isIdle(socket)) retireLine(socket, this);
        });
        callback(null, socket);
      },
      (err: unknown) => callback(err instanceof Error ? err : new ShareDialError('dial'), undefined as unknown as Duplex)
    );
    return undefined;
  }

  /** Is this line among this agent's idle kept lines? */
  private isIdle(socket: Duplex): boolean {
    return Object.values(this.freeSockets).some((list) => list?.includes(socket as Socket) === true);
  }

  /** The door's one gate, which every request through this agent begins and ends on (Phase 381's fix round). */
  get doorLines(): DoorLines {
    return this.target.lines;
  }

  /** Close one idle kept line, for a request waiting on the door's gate. */
  dropOneIdle(): boolean {
    for (const list of Object.values(this.freeSockets)) {
      const socket = list?.[0];
      if (socket !== undefined) {
        retireLine(socket, this);
        return true;
      }
    }
    return false;
  }

  /**
   * THE THIRD FIX ROUND (his ruling (b) of 2026-12-03, "a held request reuses
   * its connection"): from now on the next request goes on the line the last
   * one answered on (Node's `lifo`), never an older idle line, and a line is
   * opened only when none is idle; an idle line no request takes closes at
   * {@link SHARE_IDLE_LINE_MS} through {@link retireLine}, as before. Asked by
   * an Orchestrator join's first hold; a Sessions join never asks one and keeps
   * Phase 378's `fifo` (row P3).
   */
  preferLastLine(): void {
    (this as unknown as { scheduling: 'fifo' | 'lifo' }).scheduling = 'lifo';
  }

  /** Close every idle kept line, so the next request has a new one. */
  dropIdle(): void {
    for (const list of Object.values(this.freeSockets)) for (const socket of [...(list ?? [])]) retireLine(socket, this);
  }

  /** Close every line, idle or in use, each the way the door can see. */
  close(): void {
    for (const set of [this.freeSockets, this.sockets]) {
      for (const list of Object.values(set)) for (const socket of [...(list ?? [])]) retireLine(socket, this);
    }
    this.target.lines.agents.delete(this);
  }
}

// ---------------------------------------------------------------------------
// One exchange
// ---------------------------------------------------------------------------

/** What a door answered. */
export interface DoorReply {
  readonly status: number;
  readonly body: Buffer;
}

/** One request's end: an answer, or a fault and whether the request had a line. */
export type DoorExchange = { readonly ok: true; readonly reply: DoorReply } | { readonly ok: false; readonly fault: ShareFault; readonly sent: boolean };

function exchange(
  agent: PinnedAgent,
  dial: ShareDial,
  method: 'GET' | 'POST',
  target: string,
  headers: Record<string, string>,
  body: Buffer | null,
  timeoutMs: number,
  /** PHASE 381's fix round: a read of HIS PHONE's, which a window request that would wait cuts. */
  phone = false
): Promise<DoorExchange> {
  return new Promise((done) => {
    let settled = false;
    let sent = false;
    let abandoned = false;
    let end: () => void = () => undefined;
    const finish = (value: DoorExchange): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      end();
      done(value);
    };
    /** This request is given up: a line it holds closes the way the door can see (D1). */
    const abandon = (): void => {
      if (abandoned) return;
      abandoned = true;
      if (req.socket === null) req.destroy();
      else retireLine(req.socket, agent);
    };
    const req = httpsRequest(
      {
        agent,
        host: dial.host,
        port: dial.port,
        servername: dial.servername,
        method,
        path: target,
        headers: { ...headers, host: dial.hostHeader }
      },
      (res) => {
        const chunks: Buffer[] = [];
        let bytes = 0;
        res.on('data', (chunk: Buffer) => {
          if (abandoned) return;
          bytes += chunk.length;
          if (bytes > DOOR_ANSWER_MAX_BYTES) {
            abandon();
            finish({ ok: false, fault: 'large', sent: true });
            return;
          }
          chunks.push(chunk);
        });
        res.on('end', () => finish({ ok: true, reply: { status: res.statusCode ?? 0, body: Buffer.concat(chunks) } }));
        res.on('error', () => finish({ ok: false, fault: 'lost', sent: true }));
      }
    );
    // A request has a line once the agent hands it a socket, and only a socket
    // whose pin held is ever handed over.
    req.on('socket', () => {
      sent = true;
    });
    req.on('error', (err: unknown) => {
      if (err instanceof ShareDialError) finish({ ok: false, fault: err.fault, sent: false });
      else finish({ ok: false, fault: sent ? 'lost' : 'dial', sent });
    });
    const timer = setTimeout(() => {
      abandon();
      finish({ ok: false, fault: sent ? 'lost' : 'dial', sent });
    }, timeoutMs);
    // PHASE 381's FIX ROUND: every request is counted on the door's one gate;
    // a window request that would wait cuts a read of his phone's, whose line
    // closes the way the door can see and is given back to the window.
    end = agent.doorLines.begin(
      phone
        ? () => {
            abandon();
            finish({ ok: false, fault: 'yielded', sent });
          }
        : null
    );
    if (body !== null) req.write(body);
    req.end();
  });
}

// ---------------------------------------------------------------------------
// Keys
// ---------------------------------------------------------------------------

const b64u = (buf: Buffer): string => buf.toString('base64url');
const sha256Hex = (data: Buffer): string => createHash('sha256').update(data).digest('hex');

/** The PEM a DER certificate is presented as. */
function certPemOf(derB64u: string): string {
  const base64 = Buffer.from(derB64u, 'base64url').toString('base64');
  return `-----BEGIN CERTIFICATE-----\n${(base64.match(/.{1,64}/g) ?? []).join('\n')}\n-----END CERTIFICATE-----\n`;
}

function privateKeyOf(derB64u: string): KeyObject {
  return createPrivateKey({ key: Buffer.from(derB64u, 'base64url'), format: 'der', type: 'pkcs8' });
}

/** Three new keys for one join, made at Join and never anywhere else. */
export function newShareKeys(): Omit<SharedDeviceKeys, 'cert'> {
  const signing = generateKeyPairSync('ed25519');
  const exchangeKeys = generateKeyPairSync('x25519');
  const client = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  return {
    signingKey: b64u(signing.publicKey.export({ type: 'spki', format: 'der' })),
    exchangeKey: b64u(exchangeKeys.publicKey.export({ type: 'spki', format: 'der' })),
    clientKey: b64u(client.publicKey.export({ type: 'spki', format: 'der' })),
    signPrivate: b64u(signing.privateKey.export({ type: 'pkcs8', format: 'der' })),
    exchangePrivate: b64u(exchangeKeys.privateKey.export({ type: 'pkcs8', format: 'der' })),
    clientPrivate: b64u(client.privateKey.export({ type: 'pkcs8', format: 'der' }))
  };
}

/** Does this certificate name exactly this client key? A certificate over any other key fails every handshake. */
export function certificateNames(certB64u: string, clientKey: string): boolean {
  try {
    const x509 = new X509Certificate(Buffer.from(certB64u, 'base64url'));
    return b64u(x509.publicKey.export({ type: 'spki', format: 'der' })) === clientKey;
  } catch {
    return false;
  }
}

/**
 * The pairing's binding from THIS side: X25519 of this Mac's exchange key and
 * the door's `dx`, then HKDF under the door's own binding info and salt
 * (`pairingBinding` in `../pocket/pairing.ts` is the door's side of the same
 * bytes). It is in every signature and never crosses the wire. Spelled ONCE,
 * by `pairingBindingOf` in `../pocket/door-crypto.ts`, which both sides read
 * (D29; the integrator folded this file's own copy into it).
 */
export function shareBindingOf(exchangePrivate: KeyObject, exchangeKey: string, doorDx: string): string {
  return pairingBindingOf(exchangePrivate, doorDx, doorDx, exchangeKey);
}

/**
 * The label this Mac sends: its own host name less `.local`, held to the
 * session name rule and cut to 64 units, or `A Mac`. The owner's door holds
 * it to the same rule again (D14); it is what his notice draws.
 */
export function labelOfThisMac(name: string = hostname()): string {
  const bare = name.replace(/\.local\.?$/i, '').slice(0, SHARE_LABEL_MAX_UNITS).trim();
  return bare.length > 0 && sessionNameRefusal(bare) === null ? bare : SHARE_LABEL_FALLBACK;
}

// ---------------------------------------------------------------------------
// Join: the one presentation
// ---------------------------------------------------------------------------

/** What `/pair` came to for one presentation. */
export type PresentOutcome =
  | { readonly state: 'allowed'; readonly cert: string }
  | { readonly state: 'refused' }
  | { readonly state: 'fault'; readonly fault: ShareFault };

/** Read `/pair`'s answer: `allowed` with a certificate, or `refused` for anything else the door said. */
export function pairAnswerOf(reply: DoorReply): PresentOutcome {
  if (reply.status !== 200) return { state: 'refused' };
  try {
    const parsed = JSON.parse(reply.body.toString('utf8')) as Record<string, unknown>;
    if (parsed !== null && typeof parsed === 'object' && parsed['state'] === 'allowed' && typeof parsed['cert'] === 'string') {
      return { state: 'allowed', cert: parsed['cert'] };
    }
  } catch {
    // Not an answer: read as a refusal, which sends nothing more.
  }
  return { state: 'refused' };
}

/**
 * Present ONE sealed presentation to a door's `/pair`, with no certificate,
 * through the pin. The secret is read from `ps` and its bytes are zeroed once
 * the seal holds them; the caller holds the keys, so a second presentation
 * after a lost answer is made with the SAME keys and is served the same
 * certificate (D11).
 */
export async function presentToDoor(input: {
  readonly door: ShareDoor;
  readonly dial: ShareDial;
  /** The link's one-shot secret, base64url, 16 bytes. */
  readonly ps: string;
  readonly label: string;
  readonly keys: Omit<SharedDeviceKeys, 'cert'>;
  /** Closes the request at once when the person presses Stop. */
  readonly stopped: () => boolean;
}): Promise<PresentOutcome> {
  const secret = Buffer.from(input.ps, 'base64url');
  let body: Buffer;
  try {
    body = sealPresentationWith(
      secret,
      SHARE_PAIRING_INFOS,
      {
        label: input.label,
        signingKey: input.keys.signingKey,
        exchangeKey: input.keys.exchangeKey,
        clientKey: input.keys.clientKey
      },
      privateKeyOf(input.keys.signPrivate)
    );
  } finally {
    secret.fill(0);
  }
  if (input.stopped()) return { state: 'fault', fault: 'closed' };
  const agent = new PinnedAgent({ dial: input.dial, pin: input.door.fp, identity: null, lines: doorLinesFor(input.dial), alpn: SHARE_WINDOW_ALPN }, false);
  try {
    const answer = await exchange(
      agent,
      input.dial,
      'POST',
      '/pair',
      { 'content-type': 'application/json', 'content-length': String(body.length) },
      body,
      SHARE_REQUEST_MS
    );
    if (!answer.ok) return { state: 'fault', fault: answer.fault };
    return pairAnswerOf(answer.reply);
  } finally {
    agent.close();
  }
}

// ---------------------------------------------------------------------------
// A paired device's requests
// ---------------------------------------------------------------------------

/** A phone's query value: the RFC 3986 unreserved bytes kept, every other UTF-8 byte `%XX` uppercase. */
export function queryValue(value: string): string {
  let out = '';
  for (const byte of Buffer.from(value, 'utf8')) {
    const c = String.fromCharCode(byte);
    out += /[A-Za-z0-9\-._~]/.test(c) ? c : `%${byte.toString(16).toUpperCase().padStart(2, '0')}`;
  }
  return out;
}

/** A body the phone's way: JSON with its keys sorted, as `JSONEncoder` with `.sortedKeys` writes it. */
export function sortedBodyOf(fields: Record<string, unknown>): Buffer {
  const sorted = Object.fromEntries(Object.keys(fields).sort().map((k) => [k, fields[k]]));
  return Buffer.from(JSON.stringify(sorted), 'utf8');
}

/** A write id the phone's way: 16 random bytes, 32 lowercase hex. */
export function freshWriteId(): string {
  return randomBytes(16).toString('hex');
}

// ---------------------------------------------------------------------------
// An Orchestrator join's four routes (Phase 379, D9 to D11, D30, D32)
// ---------------------------------------------------------------------------

/**
 * What a hold tells the owner's door this Mac already holds (D32): the hub's
 * tip its cache is at (null before its first pull), the keys generation it
 * holds (0 before any), and his sessions' list revision it last read (null
 * before one). His door answers at once when any of them moved.
 */
export interface ShareHoldQuery {
  readonly hub: string | null;
  readonly keys: number;
  readonly list: string | null;
}

/** One page of the hub's tree (D9): the changed paths since a tip, or the whole tree from a path on. */
export interface SharePullQuery {
  readonly since: string | null;
  readonly after: string | null;
}

/** The way back's answers to his asks, and the pushed sessions list when it moved (D30). */
export interface ShareAnswerBody {
  readonly answers: readonly unknown[];
  readonly list?: unknown;
}

/** His sessions' list revision (§7.3 `listRevision`): 12 lowercase hex. */
const LIST_REVISION = /^[0-9a-f]{12}$/;
/** A write id (D8): 32 lowercase hex. */
const WRITE_ID = /^[0-9a-f]{32}$/;
/** The longest `after` path a pull names. */
const PULL_AFTER_MAX = 1_024;

/**
 * The hold's target, `/v1/hold?hub=<tip>&keys=<n>&list=<revision>`, `hub` and
 * `list` left out while null; null for a query no honest member makes (then
 * nothing is sent).
 */
export function holdTargetOf(query: ShareHoldQuery): string | null {
  if (query.hub !== null && (typeof query.hub !== 'string' || !COMMIT_ID.test(query.hub))) return null;
  if (typeof query.keys !== 'number' || !Number.isSafeInteger(query.keys) || query.keys < 0) return null;
  if (query.list !== null && (typeof query.list !== 'string' || !LIST_REVISION.test(query.list))) return null;
  const parts: string[] = [];
  if (query.hub !== null) parts.push(`hub=${queryValue(query.hub)}`);
  parts.push(`keys=${queryValue(String(query.keys))}`);
  if (query.list !== null) parts.push(`list=${queryValue(query.list)}`);
  return `${SHARE_HOLD_PATH}?${parts.join('&')}`;
}

/** The pull's target, `/v1/pull?since=<tip>&after=<path>`, either left out while null; null for a query no member makes. */
export function pullTargetOf(query: SharePullQuery): string | null {
  if (query.since !== null && (typeof query.since !== 'string' || !COMMIT_ID.test(query.since))) return null;
  if (query.after !== null) {
    // eslint-disable-next-line no-control-regex
    if (typeof query.after !== 'string' || query.after.length === 0 || query.after.length > PULL_AFTER_MAX || /[\u0000-\u001f\u007f]/.test(query.after)) return null;
  }
  const parts: string[] = [];
  if (query.since !== null) parts.push(`since=${queryValue(query.since)}`);
  if (query.after !== null) parts.push(`after=${queryValue(query.after)}`);
  return parts.length === 0 ? SHARE_PULL_PATH : `${SHARE_PULL_PATH}?${parts.join('&')}`;
}

/**
 * A propose body (D4, D11): `{"op":<the op, its keys sorted>,"write":<id>}`,
 * keys sorted at both levels as the phone writes a body; null for an op that
 * is not one object or a write id that is not 32 lowercase hex.
 */
export function proposeBodyOf(op: HubOp, write: string): Buffer | null {
  if (op === null || typeof op !== 'object' || Array.isArray(op) || typeof write !== 'string' || !WRITE_ID.test(write)) return null;
  const fields = op as unknown as Record<string, unknown>;
  const sorted = Object.fromEntries(Object.keys(fields).sort().map((k) => [k, fields[k]]));
  return sortedBodyOf({ op: sorted, write });
}

/** The scrollback page this Mac asks for, the phone's five fields. */
export interface ShareScrollbackAsk {
  readonly from: number;
  readonly count: number;
  readonly depth: number;
  readonly wrap: number;
  readonly keep: PocketScrollbackKeep;
}

/** The sentences a write this Mac could not finish is answered with. */
export const SHARE_WRITE_NOT_SENT = (from: string): string => `${from} is not answering. Nothing was sent.`;
export const SHARE_WRITE_NO_ANSWER = (from: string): string => `${from} did not answer. It may not have been done.`;
export const SHARE_WRITE_NOT_TAKEN = (from: string): string => `${from} did not take it. Nothing was done.`;

const OUTCOMES: readonly PocketWriteOutcome[] = ['done', 'refused', 'failed', 'busy'];

/** A write's answer as the door composed it: exactly the five fields, or null. */
export function writeAnswerOf(reply: DoorReply): PocketWriteAnswer | null {
  if (reply.status !== 200) return null;
  try {
    const body = JSON.parse(reply.body.toString('utf8')) as Record<string, unknown>;
    if (body === null || typeof body !== 'object' || Array.isArray(body)) return null;
    if (JSON.stringify(Object.keys(body)) !== JSON.stringify(['verb', 'write', 'outcome', 'reason', 'sentence'])) return null;
    const { verb, write, outcome, reason, sentence } = body;
    if (typeof verb !== 'string' || typeof write !== 'string') return null;
    if (typeof outcome !== 'string' || !OUTCOMES.includes(outcome as PocketWriteOutcome)) return null;
    if (reason !== null && typeof reason !== 'string') return null;
    if (sentence !== null && typeof sentence !== 'string') return null;
    // The paste answers its own verb (Phase 348); the pane reads the outcome
    // and the sentence, which every write answer carries alike. The sentence
    // is the strip's whole text, so it is written out and cut (D6).
    return {
      verb: verb as PocketSessionWriteId,
      write,
      outcome: outcome as PocketWriteOutcome,
      reason: reason as PocketWriteAnswer['reason'],
      sentence: heldSentence(sentence)
    };
  } catch {
    return null;
  }
}

function jsonOf<T>(exchanged: DoorExchange, holds: (value: unknown) => value is T): T | null {
  if (!exchanged.ok || exchanged.reply.status !== 200) return null;
  try {
    const parsed = JSON.parse(exchanged.reply.body.toString('utf8')) as unknown;
    return holds(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * A 200's body when it is ONE JSON object, else null: what the four peer
 * routes answer (Phase 379). Their grammar is read by the code that asked
 * (`./orchestrator.ts`, `./setup.ts`, `./keys.ts`, `./wayback-door.ts`), each
 * field to its own rule; nothing here is drawn.
 */
function objectAnswerOf(exchanged: DoorExchange): Record<string, unknown> | null {
  if (!exchanged.ok || exchanged.reply.status !== 200) return null;
  try {
    const parsed = JSON.parse(exchanged.reply.body.toString('utf8')) as unknown;
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// An answer is held to the phone's own refusals before the window sees it
// ---------------------------------------------------------------------------
//
// THE DOOR A LINK NAMES IS WHOEVER WROTE THE LINK. A link is a bearer secret
// anybody can make for a door of their own, so what comes back is held here,
// in main, to the shapes the phone refuses outside of (build/p316/node-phone.mjs
// `screenAnswerProblems`, `scrollbackAnswerProblems`, re-derived), and an
// answer that does not hold is no answer: the pane keeps its last picture and
// says the Mac is not answering. One rule is added for the desk: a run's text
// is written into a terminal, so it may hold no control character but the tab,
// the run of cells a tab covers (D35). An escape sequence in a run is refused
// whole, never written.

const HEX12 = /^[0-9a-f]{12}$/;
const COLOUR = /^#[0-9a-f]{6}$/;
const TURN = /^[0-9a-f]{16}-(?:0|[1-9][0-9]{0,15})$/;
const SESSION_ID = /^[A-Za-z0-9._:-]{1,128}$/;
/** Every C0 control but the tab, DEL, and every C1 control: what a terminal would act on. */
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000a-\u001f\u007f-\u009f]/;
const SCREEN_COLS_MAX = 512;
const SCREEN_ROWS_MAX = 200;
const STYLES_MAX = 1_024;
const PAGE_ROWS_MAX = 128;
const INDEX_MAX = 100_000;
const TEXT_MAX = 8_192;

const objectOf = (v: unknown): Record<string, unknown> | null =>
  v !== null && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
const isWhole = (n: unknown, min: number, max: number): n is number =>
  typeof n === 'number' && Number.isSafeInteger(n) && n >= min && n <= max;
const isTextOrNull = (s: unknown, max: number = TEXT_MAX): boolean => s === null || (typeof s === 'string' && s.length <= max);
const isOptionalBool = (b: unknown): boolean => b === undefined || b === null || typeof b === 'boolean';

function stylesHold(raw: unknown): raw is unknown[] {
  if (!Array.isArray(raw) || raw.length > STYLES_MAX) return false;
  return raw.every((st) => {
    const s = objectOf(st);
    if (s === null || typeof s['fg'] !== 'string' || !COLOUR.test(s['fg'])) return false;
    if (s['bg'] !== null && (typeof s['bg'] !== 'string' || !COLOUR.test(s['bg']))) return false;
    return ['bold', 'dim', 'italic', 'underline', 'strike'].every((k) => typeof s[k] === 'boolean');
  });
}

/** One drawn row: runs of plain text, each naming a style and covering at least one cell, within `width`. */
function rowHolds(raw: unknown, styles: number, width: number): boolean {
  if (!Array.isArray(raw)) return false;
  let used = 0;
  for (const run of raw) {
    const r = objectOf(run);
    if (r === null || typeof r['text'] !== 'string' || r['text'].length > TEXT_MAX || CONTROL.test(r['text'])) return false;
    if (!isWhole(r['style'], 0, styles - 1) || !isWhole(r['cells'], 1, width)) return false;
    used += r['cells'];
  }
  return used <= width;
}

/** A `/v1/screen` answer the phone would draw (§5.8.2 of build/p337/SPEC.md), with no control in a run. */
export function screenAnswerHolds(raw: unknown): raw is PocketScreenAnswer {
  const a = objectOf(raw);
  if (a === null || typeof a['sessionId'] !== 'string' || !SESSION_ID.test(a['sessionId'])) return false;
  if (typeof a['revision'] !== 'string' || !HEX12.test(a['revision'])) return false;
  if (typeof a['at'] !== 'number' || !Number.isFinite(a['at']) || typeof a['unchanged'] !== 'boolean') return false;
  const why = a['why'];
  if (why !== null && why !== 'ended' && why !== 'unreachable' && why !== 'large') return false;
  if ((why === null) !== (a['sentence'] === null) || !isTextOrNull(a['sentence'], 1_000)) return false;
  if (a['unchanged'] === true || why !== null) return a['screen'] === null;
  const s = objectOf(a['screen']);
  if (s === null || !isWhole(s['cols'], 1, SCREEN_COLS_MAX) || !isWhole(s['rows'], 1, SCREEN_ROWS_MAX)) return false;
  const cols = s['cols'];
  const rows = s['rows'];
  const c = objectOf(s['cursor']);
  if (c === null || !isWhole(c['x'], 0, cols) || !isWhole(c['y'], 0, rows - 1) || typeof c['visible'] !== 'boolean') return false;
  if (!['alternate', 'asking', 'typable'].every((k) => typeof s[k] === 'boolean')) return false;
  if (!['ground', 'ink', 'caret'].every((k) => typeof s[k] === 'string' && COLOUR.test(s[k] as string))) return false;
  if (s['dialog'] !== null && (typeof s['dialog'] !== 'string' || !HEX12.test(s['dialog']))) return false;
  if (typeof s['turn'] !== 'string' || !TURN.test(s['turn'])) return false;
  const depthNone = s['depth'] === null || s['depth'] === undefined;
  const spaceNone = s['space'] === null || s['space'] === undefined;
  if (depthNone !== spaceNone) return false;
  if (!depthNone && (!isWhole(s['depth'], 0, INDEX_MAX) || typeof s['space'] !== 'string' || !HEX12.test(s['space']))) return false;
  if (!isOptionalBool(s['paste']) || !isOptionalBool(s['pages'])) return false;
  if (!stylesHold(s['styles'])) return false;
  const lines = s['lines'];
  if (!Array.isArray(lines) || lines.length !== rows) return false;
  const styles = (s['styles'] as unknown[]).length;
  return lines.every((line) => rowHolds(line, styles, cols));
}

/** A `/v1/scrollback` page the phone would join (§5.5.2 of build/p3371/SPEC.md), with no control in a run. */
export function scrollbackAnswerHolds(raw: unknown): raw is PocketScrollbackAnswer {
  const a = objectOf(raw);
  if (a === null || typeof a['sessionId'] !== 'string' || !SESSION_ID.test(a['sessionId'])) return false;
  if (typeof a['at'] !== 'number' || !Number.isFinite(a['at'])) return false;
  const why = a['why'];
  if (why !== null && why !== 'ended' && why !== 'unreachable' && why !== 'moved' && why !== 'busy') return false;
  if ((why === null) !== (a['sentence'] === null) || !isTextOrNull(a['sentence'], 1_000)) return false;
  const rows = a['rows'];
  if (!Array.isArray(rows) || !Array.isArray(a['styles'])) return false;
  if (why !== null) {
    return ['from', 'depth', 'wrap', 'space'].every((k) => a[k] === null) && rows.length === 0 && a['styles'].length === 0;
  }
  if (!isWhole(a['from'], 0, INDEX_MAX) || !isWhole(a['depth'], 0, INDEX_MAX) || !isWhole(a['wrap'], 1, SCREEN_COLS_MAX)) return false;
  if (typeof a['space'] !== 'string' || !HEX12.test(a['space'])) return false;
  if (rows.length < 1 || rows.length > PAGE_ROWS_MAX || a['from'] + rows.length > a['depth']) return false;
  if (!stylesHold(a['styles'])) return false;
  const styles = (a['styles'] as unknown[]).length;
  const wrap = a['wrap'];
  return rows.every((row) => rowHolds(row, styles, wrap));
}

/**
 * A `/v1/sessions` answer whose rows this Mac can list: ids and groups of the
 * shapes the door composes. A row's name and a group's label are NOT judged
 * here (Phase 378.1, D4): each is held by the one name rule in `./sessions.ts`,
 * so a name never refuses the answer and hides the sessions it lists.
 */
export function sessionsAnswerHolds(raw: unknown): raw is PocketSessionsAnswer {
  const a = objectOf(raw);
  if (a === null || !Array.isArray(a['rows']) || !Array.isArray(a['groups'])) return false;
  const groups = a['groups'];
  if (groups.length > 2_000 || a['rows'].length > 2_000) return false;
  if (!groups.every((g) => objectOf(g) !== null)) return false;
  if (a['level'] !== undefined && a['level'] !== 'read' && a['level'] !== 'read-write') return false;
  return a['rows'].every((row) => {
    const r = objectOf(row);
    if (r === null || typeof r['sessionId'] !== 'string' || !SESSION_ID.test(r['sessionId'])) return false;
    if (typeof r['statusDot'] !== 'string' || typeof r['statusTitle'] !== 'string' || r['statusTitle'].length > 200) return false;
    if (typeof r['waiting'] !== 'boolean' || !isTextOrNull(r['question'])) return false;
    return isWhole(r['group'], 0, groups.length - 1);
  });
}

/**
 * A `/v1/session` page: the session it names, and a reply offer of the shape
 * the door composes when it carries one. Its name is NOT judged here (Phase
 * 378.1, D4): `sharedPageOf` in `./sessions.ts` holds it by the one name rule.
 */
export function sessionAnswerHolds(raw: unknown): raw is PocketSessionAnswer {
  const a = objectOf(raw);
  const s = a === null ? null : objectOf(a['session']);
  if (s === null || typeof s['sessionId'] !== 'string' || !SESSION_ID.test(s['sessionId'])) return false;
  if (!isTextOrNull(s['question'])) return false;
  if (s['reply'] === undefined) return true;
  const r = objectOf(s['reply']);
  if (r === null || typeof r['canSay'] !== 'boolean' || !isTextOrNull(r['command'])) return false;
  if (!isTextOrNull(r['question'], 64) || !isTextOrNull(r['mark'], 64)) return false;
  const pressable = r['pressable'];
  return Array.isArray(pressable) && pressable.length <= 64 && pressable.every((m) => typeof m === 'string' && m.length <= 16);
}

/** The facts of one join this client is made over. */
export interface ShareClientJoin {
  readonly door: ShareDoor;
  readonly device: SharedDeviceKeys;
  /** The Mac's own name, as the link said it: the sentences name it. */
  readonly from: string;
}

/** One paired device's line to one door: every read and write a joined Mac makes. */
export class ShareClient {
  readonly deviceId: string;
  private readonly agent: PinnedAgent | null;
  /** PHASE 382's THIRD ROUND: this join's ONE files line, behind a gate of its own, never the window's. */
  private readonly filesAgent: PinnedAgent | null;
  private readonly dial: ShareDial | null;
  private readonly lines: DoorLines | null;
  private readonly signKey: KeyObject;
  private readonly binding: string;
  private readonly from: string;
  private polls = 0;
  private pollsPeak = 0;
  private readonly pollQueue: Array<() => void> = [];
  private readonly heldPolls = new Map<string, Promise<PocketScreenAnswer | null>>();
  private closed = false;

  // Phase 379, an Orchestrator join's hold (D14, D17, D18, D32). A Sessions
  // join never asks one, so every field below keeps its first value there.
  /** The one hold in flight, shared by every caller while it is out. */
  private holdFlight: Promise<HoldRun> | null = null;
  /** True while a hold waits for the held polls to fall to one before it goes out. */
  private holdWaiting = false;
  /** When the last hold ended (Date.now()), for D14's gap. */
  private holdEndedAt = Number.NEGATIVE_INFINITY;
  private readonly holdQueue: Array<() => void> = [];
  /** D18's flavor check's answer, handed to the loop's first `hold` so nothing in it is lost. */
  private handed: Record<string, unknown> | undefined = undefined;
  private holdAsked = false;
  private holdFails = 0;
  /** When a hold last answered, or when the first was asked if none has. */
  private holdHeardAt = 0;
  private holdsMade = 0;
  private holdQuiet: ReturnType<typeof setTimeout> | null = null;
  private holdState: boolean | null = null;
  private readonly holdWatchers = new Set<() => void>();
  /** When each session was last read unheld (D14), by the owner's id. */
  private readonly unheldAt = new Map<string, number>();
  private unheldReads = 0;
  /** Which session's screen changed most lately: a tick per change, by the owner's id. */
  private readonly changedAt = new Map<string, number>();
  private changeTick = 0;
  private readonly sleepers = new Set<() => void>();
  /** The way back's answers, one POST in flight (D30). */
  private answers: Promise<void> = Promise.resolve();

  constructor(join: ShareClientJoin, private readonly deps: { now?: () => number; env?: NodeJS.ProcessEnv } = {}) {
    this.deviceId = phoneIdOf(join.device.signingKey);
    this.from = join.from;
    this.signKey = privateKeyOf(join.device.signPrivate);
    const exchangePrivate = privateKeyOf(join.device.exchangePrivate);
    this.binding = shareBindingOf(exchangePrivate, join.device.exchangeKey, join.door.dx);
    this.dial = shareDialFor(join.door, deps.env ?? process.env);
    this.lines = this.dial === null ? null : doorLinesFor(this.dial);
    this.agent =
      this.dial === null || this.lines === null
        ? null
        : new PinnedAgent(
            {
              dial: this.dial,
              pin: join.door.fp,
              identity: {
                certPem: certPemOf(join.device.cert),
                keyPem: privateKeyOf(join.device.clientPrivate).export({ type: 'pkcs8', format: 'pem' }).toString()
              },
              lines: this.lines,
              alpn: SHARE_WINDOW_ALPN
            },
            true
          );
    this.filesAgent =
      this.dial === null
        ? null
        : new PinnedAgent(
            {
              dial: this.dial,
              pin: join.door.fp,
              identity: {
                certPem: certPemOf(join.device.cert),
                keyPem: privateKeyOf(join.device.clientPrivate).export({ type: 'pkcs8', format: 'pem' }).toString()
              },
              lines: new DoorLines(1),
              alpn: SHARE_FILES_ALPN
            },
            true
          );
  }

  private now(): number {
    return this.deps.now?.() ?? Date.now();
  }

  /** The four headers a signed request carries, over exactly these bytes. */
  private signed(method: 'GET' | 'POST', target: string, body: Buffer): DoorSignatureHeaders {
    const timestamp = String(this.now());
    const nonce = randomBytes(16).toString('hex');
    const signature = signRequest(this.signKey, {
      method,
      target,
      bodySha256: sha256Hex(body),
      timestamp,
      nonce,
      binding: this.binding
    });
    return {
      'x-tortie-phone': this.deviceId,
      'x-tortie-timestamp': timestamp,
      'x-tortie-nonce': nonce,
      'x-tortie-signature': signature
    };
  }

  /**
   * One signed GET. A read whose line broke, or whose line could not be made,
   * is asked once more on a NEW line a moment later, the idle lines closed
   * first, since a line that broke is seldom the only one; each of them, and
   * the broken one, gives its place back once the door has closed it.
   */
  private async read(target: string): Promise<DoorExchange> {
    if (this.closed || this.agent === null || this.dial === null) return { ok: false, fault: this.closed ? 'closed' : 'nodial', sent: false };
    const once = (): Promise<DoorExchange> =>
      this.agent === null || this.dial === null
        ? Promise.resolve<DoorExchange>({ ok: false, fault: 'nodial', sent: false })
        : exchange(this.agent, this.dial, 'GET', target, { ...this.signed('GET', target, Buffer.alloc(0)) }, null, SHARE_REQUEST_MS);
    const first = await once();
    if (first.ok || (first.fault !== 'lost' && first.fault !== 'dial') || this.closed) return first;
    this.agent.dropIdle();
    await new Promise((resolve) => setTimeout(resolve, SHARE_READ_AGAIN_MS));
    return once();
  }

  /**
   * PHASE 381's FIX ROUND: one signed GET for HIS PHONE's relay. It begins only
   * while one line stays free for the window once it holds its own
   * ({@link DoorLines.roomForPhone}), and it is cut the moment a window request
   * would wait for a line; a read cut so is asked again once there is room,
   * {@link SHARE_PHONE_AGAIN_MS} later at the soonest. It ends by the relay's
   * bound, its line included, so a read the relay gave up holds no line after.
   * Never on the window's read path: a broken line is the relay's to report.
   */
  private async phoneRead(target: string, relay: ShareRelay): Promise<DoorExchange> {
    const until = Date.now() + relay.ms;
    for (;;) {
      const lines = this.lines;
      if (this.closed || this.agent === null || this.dial === null || lines === null) return { ok: false, fault: this.closed ? 'closed' : 'nodial', sent: false };
      if (relay.stop()) return { ok: false, fault: 'closed', sent: false };
      const left = until - Date.now();
      if (left <= 0) return { ok: false, fault: 'yielded', sent: false };
      if (!lines.roomForPhone()) {
        await lines.roomChanged(Math.min(left, SHARE_PHONE_ROOM_SLICE_MS));
        continue;
      }
      const answer = await exchange(this.agent, this.dial, 'GET', target, { ...this.signed('GET', target, Buffer.alloc(0)) }, null, Math.min(SHARE_REQUEST_MS, left), true);
      if (answer.ok || answer.fault !== 'yielded') return answer;
      await new Promise((resolve) => setTimeout(resolve, SHARE_PHONE_AGAIN_MS));
    }
  }

  /**
   * PHASE 382 (build/p382/SPEC.md D23): one signed GET of the shared project's
   * FILES (`/v1/tree`, `/v1/file`, `/v1/changes`, `/v1/log`, `/v1/commit`).
   * THE THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"): ON THIS
   * JOIN'S OWN FILES LINE, never a window line, so it never holds, delays or is
   * queued ahead of a key, a list read, a pane's poll or his phone's read. It
   * is asked only while the door's window lines said it holds files lines
   * apart ({@link DoorLines.filesLine}); otherwise nothing is opened and the
   * answer is `nodial` with nothing sent, so an earlier owner is never sent
   * one. It ends by `ms`, its line included; a broken line is not asked again
   * here, the window asks again on its own next read.
   */
  async filesRead(target: string, ms: number): Promise<DoorExchange> {
    if (this.closed || this.filesAgent === null || this.dial === null || this.lines === null) return { ok: false, fault: this.closed ? 'closed' : 'nodial', sent: false };
    if (this.lines.filesLine !== true || ms <= 0) return { ok: false, fault: 'nodial', sent: false };
    return exchange(this.filesAgent, this.dial, 'GET', target, { ...this.signed('GET', target, Buffer.alloc(0)) }, null, Math.min(SHARE_REQUEST_MS, ms));
  }

  /** One signed POST. NEVER retried, whatever became of it (D29). */
  private async write(target: string, fields: Record<string, unknown>): Promise<DoorExchange> {
    return this.post(target, sortedBodyOf(fields));
  }

  /** One signed POST of these exact bytes. NEVER retried, whatever became of it (D29; Phase 379's `propose` and `answer` too). */
  private async post(target: string, body: Buffer): Promise<DoorExchange> {
    if (this.closed || this.agent === null || this.dial === null) return { ok: false, fault: this.closed ? 'closed' : 'nodial', sent: false };
    const headers = {
      ...this.signed('POST', target, body),
      'content-type': 'application/json',
      'content-length': String(body.length)
    };
    return exchange(this.agent, this.dial, 'POST', target, headers, body, SHARE_REQUEST_MS);
  }

  /**
   * The sessions the owner's door lets this Mac see (Claude Code's, or since
   * Phase 380 every agent's), with the level it holds this Mac to. A row's
   * `agent` is not judged here: `./sessions.ts`'s `sharedAgentOf` holds it.
   */
  async sessions(): Promise<PocketSessionsAnswer | null> {
    return jsonOf(await this.read(SHARE_SESSIONS_TARGET), sessionsAnswerHolds);
  }

  /** One session's page, as the door answers it; for HIS PHONE's relay when handed a relay (Phase 381's fix round). */
  async session(ownerId: string, relay?: ShareRelay): Promise<PocketSessionAnswer | null> {
    const target = `/v1/session?id=${queryValue(ownerId)}`;
    return jsonOf(await (relay === undefined ? this.read(target) : this.phoneRead(target, relay)), sessionAnswerHolds);
  }

  /**
   * A HELD screen poll, at most {@link SHARE_POLLS_MAX} at once: a third waits
   * its turn. Two panes asking the same session the same revision share one
   * poll. While the join is held (Phase 379, D14), at most ONE held poll, and a
   * second pane is read unheld once a second ({@link ShareClient.screenPoll}).
   */
  screen(ownerId: string, since: string | null): Promise<PocketScreenAnswer | null> {
    const target = `/v1/screen?id=${queryValue(ownerId)}${since === null ? '' : `&since=${queryValue(since)}`}`;
    const held = this.heldPolls.get(target);
    if (held !== undefined) return held;
    // The sentence is written out inside the poll, held or not, so a shared poll is held once (378.1 D6).
    const poll = this.screenPoll(ownerId, since, target).finally(() => {
      this.heldPolls.delete(target);
    });
    this.heldPolls.set(target, poll);
    return poll;
  }

  /**
   * One screen read in a poll slot, as Phase 378 makes it. While the join is
   * HELD (D14) it takes the one slot only when that slot is free and no other
   * session, read unheld this past moment, changed more lately than this one;
   * otherwise it is read unheld, at once from the door, at most once a second.
   */
  private async screenPoll(ownerId: string, since: string | null, target: string): Promise<PocketScreenAnswer | null> {
    for (;;) {
      if (this.isHeld() && (this.polls >= SHARE_POLLS_MAX - 1 || this.yieldsTo(ownerId))) return this.unheldScreen(ownerId, since);
      if (this.polls < this.pollsMax()) break;
      await new Promise<void>((resolve) => this.pollQueue.push(resolve));
    }
    this.polls += 1;
    this.pollsPeak = Math.max(this.pollsPeak, this.polls);
    try {
      const answer = jsonOf(await this.read(target), screenAnswerHolds);
      this.noteScreen(ownerId, since, answer);
      return answer === null ? null : { ...answer, sentence: heldSentence(answer.sentence) };
    } finally {
      this.polls -= 1;
      this.pollQueue.shift()?.();
      this.holdQueue.shift()?.();
    }
  }

  /** D14: a pane read with no `since`, so the door answers at once; at most once a second per session. */
  private async unheldScreen(ownerId: string, since: string | null): Promise<PocketScreenAnswer | null> {
    const last = this.unheldAt.get(ownerId);
    const wait = last === undefined ? 0 : last + SHARE_UNHELD_EVERY_MS - Date.now();
    if (wait > 0) await this.pause(wait);
    if (this.closed) return null;
    this.unheldAt.set(ownerId, Date.now());
    this.unheldReads += 1;
    const answer = jsonOf(await this.read(`/v1/screen?id=${queryValue(ownerId)}`), screenAnswerHolds);
    this.noteScreen(ownerId, since, answer);
    return answer === null ? null : { ...answer, sentence: heldSentence(answer.sentence) };
  }

  /**
   * A screen that moved from the revision its pane had: the session changed
   * (D14's "changed last"). A pane's first picture is no change, so opening a
   * pane takes no held poll from one that holds it.
   */
  private noteScreen(ownerId: string, since: string | null, answer: PocketScreenAnswer | null): void {
    if (answer === null || answer.unchanged || since === null || answer.revision === since) return;
    this.changeTick += 1;
    this.changedAt.set(ownerId, this.changeTick);
  }

  /** Whether another session read unheld this past moment changed more lately than this one (§17: the pane that changed last is held). */
  private yieldsTo(ownerId: string): boolean {
    const mine = this.changedAt.get(ownerId) ?? 0;
    const now = Date.now();
    for (const [other, at] of this.unheldAt) {
      if (now - at > 2 * SHARE_UNHELD_EVERY_MS) {
        if (now - at > 10 * SHARE_UNHELD_EVERY_MS) this.unheldAt.delete(other);
        continue;
      }
      if (other !== ownerId && (this.changedAt.get(other) ?? 0) > mine) return true;
    }
    return false;
  }

  /** Whether the join is held (D14): a hold out, a hold waiting for its line, or the gap just after one. */
  private isHeld(): boolean {
    return this.holdFlight !== null || this.holdWaiting || Date.now() - this.holdEndedAt < SHARE_HOLD_GAP_MS;
  }

  /** The held screen polls this join may have out now: one fewer while held (D14). */
  private pollsMax(): number {
    return this.isHeld() ? SHARE_POLLS_MAX - 1 : SHARE_POLLS_MAX;
  }

  /** Wait `ms`, or less when the client closes. */
  private pause(ms: number): Promise<void> {
    return new Promise<void>((resolve) => {
      const done = (): void => {
        clearTimeout(timer);
        this.sleepers.delete(done);
        resolve();
      };
      const timer = setTimeout(done, ms);
      timer.unref?.();
      this.sleepers.add(done);
    });
  }

  /**
   * PHASE 381 (build/p381/SPEC.md D11): one screen read for HIS PHONE, UNHELD:
   * `GET /v1/screen?id=<owner id>` with no `since`, so the owner's door answers
   * at once, through this client's general reads and so its lines. It takes no
   * poll slot, queues behind none, and moves none of the window's own pacing
   * (the held polls, their queue, the hold's queue, the unheld clock or the
   * change ticks), so the window's panes never wait behind a phone. The relay
   * in `./phone-shares.ts` paces it, at most once a second per session. Since
   * the fix round it goes by {@link ShareClient.phoneRead}, so it never holds
   * the line the window's list and writes need.
   */
  async screenNow(ownerId: string, relay: ShareRelay): Promise<PocketScreenAnswer | null> {
    const answer = jsonOf(await this.phoneRead(`/v1/screen?id=${queryValue(ownerId)}`, relay), screenAnswerHolds);
    return answer === null ? null : { ...answer, sentence: heldSentence(answer.sentence) };
  }

  /** One page of history, the phone's ask (his phone's relay's when handed a relay, Phase 381's fix round). Never held. */
  async scrollback(ownerId: string, ask: ShareScrollbackAsk, relay?: ShareRelay): Promise<PocketScrollbackAnswer | null> {
    const target =
      `/v1/scrollback?id=${queryValue(ownerId)}&from=${queryValue(String(ask.from))}&count=${queryValue(String(ask.count))}` +
      `&depth=${queryValue(String(ask.depth))}&wrap=${queryValue(String(ask.wrap))}&keep=${queryValue(ask.keep)}`;
    const answer = jsonOf(await (relay === undefined ? this.read(target) : this.phoneRead(target, relay)), scrollbackAnswerHolds);
    // A page refused says the door's sentence in the strip, written out (D6).
    return answer === null ? null : { ...answer, sentence: heldSentence(answer.sentence) };
  }

  /**
   * A write's answer, or this Mac's own when none came: never retried. `paste`
   * answers its own verb on the wire (Phase 348's `PocketPasteAnswer`), which
   * the shared contract carries as a write answer; the pane reads its outcome
   * and its sentence, which every write answer carries alike.
   */
  private answered(verb: PocketSessionWriteId | 'paste', write: string, exchanged: DoorExchange): PocketWriteAnswer {
    const named = verb as PocketSessionWriteId;
    if (exchanged.ok) {
      const answer = writeAnswerOf(exchanged.reply);
      if (answer !== null) return answer;
      return { verb: named, write, outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(this.from) };
    }
    if (!exchanged.sent) return { verb: named, write, outcome: 'refused', reason: 'unreachable', sentence: SHARE_WRITE_NOT_SENT(this.from) };
    return { verb: named, write, outcome: 'failed', reason: null, sentence: SHARE_WRITE_NO_ANSWER(this.from) };
  }

  async keys(ownerId: string, input: { keys: readonly PocketKeyItem[]; turn: string; dialog: string | null }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const exchanged = await this.write('/v1/keys', { dialog: input.dialog, keys: input.keys, session: ownerId, turn: input.turn, write });
    return this.answered('keys', write, exchanged);
  }

  async paste(ownerId: string, input: { text: string; turn: string; dialog: string | null }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const exchanged = await this.write('/v1/paste', { dialog: input.dialog, session: ownerId, text: input.text, turn: input.turn, write });
    return this.answered('paste', write, exchanged);
  }

  async say(ownerId: string, text: string): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const exchanged = await this.write('/v1/say', { session: ownerId, text, write });
    return this.answered('say', write, exchanged);
  }

  async choose(ownerId: string, input: { question: string; mark: string; marker: string }): Promise<PocketWriteAnswer> {
    const write = freshWriteId();
    const exchanged = await this.write('/v1/choose', { mark: input.mark, marker: input.marker, question: input.question, session: ownerId, write });
    return this.answered('choose', write, exchanged);
  }

  // -------------------------------------------------------------------------
  // Phase 379: an Orchestrator join's four routes (D9 to D11, D14, D18, D30, D32)
  // -------------------------------------------------------------------------

  /**
   * The ONE hold (D32): a signed `GET /v1/hold` the owner's door answers at
   * once when the hub's tip, the keys generation or the list revision moved
   * from `query`, when an ask of his waits, or when it closes, else at 12 s.
   * At most one is out: a call while one is out shares it. It goes out only
   * while at most one held screen poll is out (D14). Its answer is one JSON
   * object, the grammar the coordinator reads, or null (a refusal, a fault,
   * anything but a 200 object). The flavor check's answer (D18) is handed to
   * the first call after it, so nothing in it is lost.
   */
  async hold(query: ShareHoldQuery): Promise<unknown | null> {
    const handed = this.handed;
    if (handed !== undefined) {
      this.handed = undefined;
      return handed;
    }
    if (this.closed) return null;
    return (await this.holdRun(query)).answer;
  }

  /**
   * D18's flavor check: the join's FIRST hold, asked with nothing held.
   * `served` when the door answered it (its answer kept for the next
   * {@link ShareClient.hold}), `refused` when the door answered anything else
   * (a door that serves no hold answers 404), `fault` when no answer came.
   */
  async firstHold(): Promise<'served' | 'refused' | 'fault'> {
    if (this.closed) return 'fault';
    const run = await this.holdRun({ hub: null, keys: 0, list: null });
    if (run.answer !== null) {
      this.handed = run.answer;
      return 'served';
    }
    return run.exchanged.ok ? 'refused' : 'fault';
  }

  private holdRun(query: ShareHoldQuery): Promise<HoldRun> {
    if (this.holdFlight !== null) return this.holdFlight;
    const flight = (async (): Promise<HoldRun> => {
      if (!this.holdAsked) {
        this.holdAsked = true;
        this.holdHeardAt = Date.now();
        this.armHoldQuiet();
        // THE THIRD FIX ROUND (his ruling (b)): the hold, and what rides the line its answer frees, go on the
        // line the last request answered on.
        this.agent?.preferLastLine();
      }
      // D14: the hold takes its line only while at most one held poll is out,
      // and no new held poll past one starts while it waits (isHeld()).
      this.holdWaiting = true;
      try {
        while (this.polls > SHARE_POLLS_MAX - 1 && !this.closed) {
          await new Promise<void>((resolve) => this.holdQueue.push(resolve));
        }
      } finally {
        this.holdWaiting = false;
      }
      const target = holdTargetOf(query);
      const exchanged: DoorExchange = target === null ? { ok: false, fault: 'nodial', sent: false } : await this.read(target);
      this.holdsMade += 1;
      const answer = objectAnswerOf(exchanged);
      this.noteHold(answer !== null);
      return { exchanged, answer };
    })().finally(() => {
      // Cleared before the caller sees the answer, so a loop that re-issues
      // as its first act finds no hold out.
      this.holdFlight = null;
      this.holdEndedAt = Date.now();
    });
    this.holdFlight = flight;
    return flight;
  }

  /** One page of the hub's tree (D9), a read: asked once more on a broken line. One JSON object, or null. */
  async pull(query: SharePullQuery): Promise<unknown | null> {
    const target = pullTargetOf(query);
    if (target === null) return null;
    return objectAnswerOf(await this.read(target));
  }

  /**
   * One op for the hub to decide (D4), signed and sent ONCE: NEVER RETRIED,
   * whatever became of it. The hub's answer, one JSON object, or null when
   * none came (the hub's ledger answers the same write id once if its caller
   * sends it again, D4). A body over the door's cap is never sent.
   */
  async propose(op: HubOp, write: string): Promise<unknown | null> {
    const body = proposeBodyOf(op, write);
    if (body === null || body.length > POCKET_PEER_BODY_CAPS.propose) return null;
    return objectAnswerOf(await this.post(SHARE_PROPOSE_PATH, body));
  }

  /**
   * The way back's answers to his asks (D30): ONE POST in flight, a second
   * waiting for the first; never retried. True when his door took it (200). A
   * body over the door's cap is never sent and answers false.
   */
  answer(body: ShareAnswerBody): Promise<boolean> {
    const send = async (): Promise<boolean> => {
      if (this.closed) return false;
      const fields: Record<string, unknown> = { answers: body.answers };
      if (body.list !== undefined) fields['list'] = body.list;
      const bytes = sortedBodyOf(fields);
      if (bytes.length > POCKET_PEER_BODY_CAPS.answer) return false;
      const exchanged = await this.post(SHARE_ANSWER_PATH, bytes);
      return exchanged.ok && exchanged.reply.status === 200;
    };
    const sent = this.answers.then(send, send);
    this.answers = sent.then(
      () => undefined,
      () => undefined
    );
    return sent;
  }

  /**
   * Whether the owner's door answers this join's holds (D17): null before one
   * was asked; false once {@link SHARE_HOLD_FAILS} failed in a row or none
   * answered for {@link SHARE_HOLD_QUIET_MS}; true otherwise.
   */
  holdAnswering(now: number = Date.now()): boolean | null {
    if (!this.holdAsked) return null;
    return this.holdFails < SHARE_HOLD_FAILS && now - this.holdHeardAt <= SHARE_HOLD_QUIET_MS;
  }

  /** Told when {@link ShareClient.holdAnswering} moves. */
  onHoldState(cb: () => void): () => void {
    this.holdWatchers.add(cb);
    return () => this.holdWatchers.delete(cb);
  }

  private noteHold(answered: boolean): void {
    if (answered) {
      this.holdFails = 0;
      this.holdHeardAt = Date.now();
    } else {
      this.holdFails += 1;
    }
    this.armHoldQuiet();
    this.emitHoldState();
  }

  /** One timer, so a hold that never ends reads as not answering at 30 s, not at its request's own end. */
  private armHoldQuiet(): void {
    if (this.holdQuiet !== null) clearTimeout(this.holdQuiet);
    const due = this.holdHeardAt + SHARE_HOLD_QUIET_MS + 1 - Date.now();
    this.holdQuiet = setTimeout(
      () => {
        this.holdQuiet = null;
        this.emitHoldState();
      },
      Math.max(0, due)
    );
    this.holdQuiet.unref?.();
  }

  private emitHoldState(): void {
    if (this.closed) return;
    const now = this.holdAnswering();
    if (now === this.holdState) return;
    this.holdState = now;
    for (const cb of [...this.holdWatchers]) {
      try {
        cb();
      } catch {
        // A watcher's fault is its own; the others are still told.
      }
    }
  }

  /** The hold now, and the screen reads made while held. For the tests (K2, K3). */
  heldCounts(): { holding: boolean; holdsMade: number; unheldReads: number } {
    return { holding: this.holdFlight !== null, holdsMade: this.holdsMade, unheldReads: this.unheldReads };
  }

  /** Lines open to this door now and at most, and held polls now and at most. For the tests (C4). */
  counts(): { lines: number; linesPeak: number; polls: number; pollsPeak: number } {
    const lines = this.lines?.counts() ?? { open: 0, peak: 0 };
    return { lines: lines.open, linesPeak: lines.peak, polls: this.polls, pollsPeak: this.pollsPeak };
  }

  /** Close every line; every request still waiting answers `closed`. */
  close(): void {
    this.closed = true;
    this.agent?.close();
    this.filesAgent?.close();
    for (const wake of this.pollQueue.splice(0)) wake();
    for (const wake of this.holdQueue.splice(0)) wake();
    for (const wake of [...this.sleepers]) wake();
    if (this.holdQuiet !== null) clearTimeout(this.holdQuiet);
    this.holdQuiet = null;
    this.holdWatchers.clear();
    this.handed = undefined;
  }
}

/** One hold's end: the exchange, and its answer when it was a 200 object. */
interface HoldRun {
  readonly exchanged: DoorExchange;
  readonly answer: Record<string, unknown> | null;
}

/**
 * The eight members a shared session's pane, strips and writes are drawn
 * through (D31): a join's {@link ShareClient}, or, on his Mac, the way back's
 * client for a device (`./wayback-client.ts`), so Phase 378's pane draws both
 * unchanged.
 */
export type ShareClientLike = Pick<ShareClient, 'sessions' | 'session' | 'screen' | 'scrollback' | 'keys' | 'paste' | 'say' | 'choose'>;

/**
 * PHASE 381 (build/p381/SPEC.md §6.1): the members HIS PHONE's relay reaches
 * a join through (`./phone-shares.ts`): the page, the UNHELD screen, a page of
 * history and the four writes. Never `screen`, the window's held poll, and
 * never the way back's client, which is not a join.
 */
export interface PhoneShareClient extends Pick<ShareClient, 'keys' | 'paste' | 'say' | 'choose'> {
  /** The fix round: every read the relay makes is handed its relay, so it goes by the phone's read path. */
  session(ownerId: string, relay: ShareRelay): Promise<PocketSessionAnswer | null>;
  screenNow(ownerId: string, relay: ShareRelay): Promise<PocketScreenAnswer | null>;
  scrollback(ownerId: string, ask: ShareScrollbackAsk, relay: ShareRelay): Promise<PocketScrollbackAnswer | null>;
}

/**
 * PHASE 381's FIX ROUND: what a read of HIS PHONE's relay carries to the
 * client: how long it may take, line included, and whether the phone's poll
 * was closed. A read handed one goes by the phone's read path, which never
 * holds the line the window needs and is cut for a window request that would
 * wait.
 */
export interface ShareRelay {
  /** The relay's bound for this read, from when it is handed: the read and its line end by then. */
  readonly ms: number;
  readonly stop: () => boolean;
}
