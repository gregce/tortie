/**
 * THE WAY BACK, ON THE SECOND MAC (Phase 379, build/p379/SPEC.md D29, D30,
 * D32, D33; research 147 §9.10; his brief G10): his Mac reads, and once the
 * second person allows it writes, this Mac's own Claude Code sessions of the
 * project it joined as an orchestrator, THROUGH THE ONE PAIRING THIS MAC
 * ALREADY HOLDS TO HIS DOOR.
 *
 * ## The door keeps its one direction
 *
 * This Mac calls his and his never calls this one: no listener opens here and
 * this Mac needs no Tailscale (D33). The member's hold loop
 * (`./orchestrator.ts`) keeps ONE request open to his door; his Mac answers it
 * with his asks, each a whole signed request (`../pocket/peer-server.ts`'s
 * `PeerAsk`), and the loop hands them to {@link serveAsks} with the way to send
 * an answer back up, a signed `POST /v1/answer` on this Mac's own client lines.
 * Nothing under `src/main/sharing/` calls `listen(`, `createServer(`,
 * `startPocketDoor(` or `utilityProcess.fork(` (`conformance:pocket` WB3, row
 * W14).
 *
 * ## The door's own composers, over this Mac's own limits
 *
 * An ask is answered by the SHIPPING handler a phone is answered by, built
 * here once per join: `createPocketHandler` over a `PocketRequestVerifier`
 * whose ONE row is his Mac, `createDeviceRoutes` for the reads and
 * `createPocketWriteHandler` over `scopedPocketWrites` for the writes, with
 * the pairing window shut (`pairingWindowOpen` false, `present` null), so
 * every refusal Phase 377 makes a held device on his Mac is made of HIS Mac
 * here, by the same code (`conformance:pocket` WB1). His row's scope is this
 * Mac's clone folder, Claude Code alone, at the level the second person gives
 * (D29), and its stored routes are that level's list (`scopeRoutesFor`), so a
 * raise or a lowering moves exactly what Phase 377's levels move. Its facts
 * are the very `PocketFacts` and its writes the very `PocketWrites` the
 * door's host is handed (`src/main/capabilities.ts`, WB6): this Mac's own
 * sessions, never one it joined, which `sessionInScope` would refuse anyway
 * (a joined session carries a `machine`).
 *
 * ## The binding is the forward one, reversed
 *
 * The verifier's identity is THIS JOIN's own keys and its one row is his
 * door's (`dk` to sign, `dx` for the binding), so the binding's salt reads
 * this Mac's exchange key first and his second: the reverse of the binding
 * this Mac's client signs its own requests under. A request his Mac signed for
 * the forward direction, or anybody's request replayed from it, fails the
 * signature here (row W5), and a nonce spent here is spent for good (W6). His
 * main signs every ask under the reverse binding through the host's
 * `signWayback`, so the door's identity key never leaves `src/main/pocket/`.
 *
 * ## Not a level, and not a stored row
 *
 * {@link WAYBACK_ROUTES} is the way-back door's SERVED SET, the role the
 * host's `servedRoutes()` plays for his door: `servedForDevice` narrows it by
 * his row's level and its stored copy exactly as his door's set is narrowed for
 * a held device, so what a level serves stays decided in
 * `../pocket/device-scope.ts` alone (Phase 377 D7, `conformance:pocket` DS1,
 * which must read this list as the door's own set, as it reads
 * `door/wire.ts`'s). His row is composed by {@link waybackRowOf} alone, from
 * this Mac's own sealed join record and the second person's give, never from a
 * store another process writes and never from anything a request carries: the
 * third composer of a scoped row beside `joinedDeviceOf` and
 * `devicesWithScope` (DS3). And it names the device modules
 * (`device-routes`, `device-scope`, `device-writes`) from outside
 * `src/main/pocket/`, because D30 has it answer with them (DS9).
 *
 * ## Seven routes, and nothing before them
 *
 * An ask whose route is not one of {@link WAYBACK_ROUTES} (`session`,
 * `screen`, `scrollback` and the four writes) is answered `404` and DROPPED
 * BEFORE `doorRequestOf` bounds it (WB2, row W2): `/pair`, `start`, `end`,
 * `remove`, `rename`, `blocked`, `turns` and anything unknown never reach the
 * door's own checks, let alone a composer. The sessions list is not asked: it
 * is pushed (below). An ask that passes is bounded by `doorRequestOf` with
 * THE ROW'S ID AS ITS CHANNEL, the connection his Mac's request came over
 * being this Mac's own hold, and a page of history asks at most
 * {@link WAYBACK_PAGE_ROWS} rows.
 *
 * ## Reads beside, writes in order, answers batched
 *
 * Reads run as they arrive, at most {@link WAYBACK_READS_MAX} at once per
 * join; writes run ONE AT A TIME in the order his Mac sent them (row W7), so
 * the write path's claims never answer his own second key `busy`. Every
 * answer goes up in a `POST /v1/answer` body `{ answers, list? }`, at most
 * {@link WAYBACK_BATCH_BYTES} bytes, ONE POST IN FLIGHT per join (row W8):
 * what finishes while a POST is in flight waits for the next. A POST that did
 * not land is never sent again: his Mac's ask answers as Phase 378's client
 * does once its fifteen seconds pass, and a write's answer then says it may
 * not have been done.
 *
 * A QUIET answer waits for a hold's line (the third fix round, his ruling (b)
 * of 2026-12-03: a held request reuses its connection). A screen read that
 * ended at its hold's end with nothing changed carries nothing his pane draws,
 * so it is held until his door's next hold answer frees the hold's line, and
 * goes up FIRST on that line before the hold is asked again ({@link rideHold},
 * which the hold loop awaits), or after {@link WAYBACK_QUIET_WAIT_MS} if no
 * hold answer comes first. Anything else (a write's answer, a changed screen, a
 * list) goes up at once and takes every quiet answer with it. Posted at once,
 * those answers had opened a second line beside the hold for about 4.5 s of
 * every hold cycle while his way-back pane sat open (the second reverify,
 * through Funnel).
 *
 * ## The list is pushed, on a drawn change
 *
 * The sessions his Mac lists are this row's own `/v1/sessions` answer,
 * composed here by the same composer a held device reads, and pushed in an
 * answer when what it DRAWS moves (row W9): asked on this Mac's session
 * changes at most once a second, and once at the start of a hold loop (the
 * loop's call marked `fresh`, its first answer and its first after holds that
 * did not answer; a first call; a gap past {@link WAYBACK_LOOP_GAP_MS}; or a
 * POST that did not land). THE FIX ROUND (lens C): a hold answer that only
 * carries no ask is not a loop starting, so an idle join posts nothing every
 * 12 s and holds the lines D14 says (with one pane 2, with none 1). An age moving is
 * not a change: the fingerprint holds the level, the group labels and each
 * row's id, name, status, question and group, never `ageText` or `at`.
 *
 * ## The second person's grant (D29)
 *
 * The join sheet's `You give` row is the consent to Read, from the join. Read
 * and write is given only by the second person's confirmation over
 * {@link giveLineOf}'s line, drawn from main ({@link proposeGive}) and compared
 * whole when confirmed ({@link confirmGive}), because a Mac that may type into
 * a session can make it do anything it can, prompts on or off. A lowering takes no
 * press ({@link lowerGive}) and holds from the next ask, because every ask
 * reads his row fresh. The level lives in the sealed join record, whose one
 * writer is `./sessions.ts` (`updateOrchestratorJoin`).
 *
 * ## The mark (Phase 378 D40, here)
 *
 * A write of his that lands marks the session's header on THIS Mac
 * `<his Mac> wrote HH:MM` (row W13): {@link onWaybackWrote} and
 * {@link waybackWriteMarks}, in memory, ended by a quit.
 *
 * ## What it does not do
 *
 * It opens no listener, starts no process, sets no status (the verbs that move
 * a session out of waiting are the write path's own, D41) and reads no key
 * but this join's own, which `./store.ts` keeps sealed. It logs words and never
 * a request, a target, a name, a body or a key: one line per reason word per
 * process.
 */

import { createHash, createPrivateKey } from 'node:crypto';

import type { PocketRouteId, PocketSessionsAnswer } from '@shared/ipc/pocket';
import type { SharedWroteMark } from '@shared/ipc/sharing';
import { appLifecycleState } from '../lifecycle';
import { getLog } from '../log';
import type { DoorAdmission, DoorAnswer, DoorRequestHandler } from '../pocket/bind';
import { createDeviceRoutes } from '../pocket/device-routes';
import {
  POCKET_DEVICE_AGENT,
  isPocketScopeProject,
  scopeRoutesFor,
  servedForDevice,
  sessionInScope,
  type PocketDeviceLevel,
  type PocketDeviceScope
} from '../pocket/device-scope';
import { scopedPocketWrites } from '../pocket/device-writes';
import { PEER_HOLD_MS, POCKET_PEER_BODY_CAPS } from '../pocket/door/limits';
import { doorRequestOf, type DoorRequest } from '../pocket/door/wire';
import { PocketRequestVerifier, phoneIdOf, type PocketIdentity, type PocketPhoneFields } from '../pocket/pairing';
import type { PeerAsk } from '../pocket/peer-server';
import type { PocketFacts, PocketWrites } from '../pocket/routes';
import { createPocketHandler } from '../pocket/server';
import { NO_WRITE_DEVICE, createPocketWriteHandler } from '../pocket/writes';
import { onBlockedChange } from '../tray/blocked-feed';
import { SHARE_SESSIONS_TARGET } from './client';
import { joinIdOfMachine, onSharedJoinLeft, orchestratorJoinOf, updateOrchestratorJoin } from './sessions';
import type { SharedDeviceKeys, SharedJoinRecord } from './store';

const sharingLog = getLog('sharing');

// ---------------------------------------------------------------------------
// The numbers
// ---------------------------------------------------------------------------

/**
 * THE SEVEN ROUTES the way back serves (D30), in the route ledger's order: the
 * three reads a pane makes and the four writes Read and write adds. Nothing
 * else reaches `doorRequestOf` (WB2): not `/pair`, not `start`, `end`,
 * `remove` or `rename`, which no level serves, not `blocked` or `turns`, and
 * not `sessions`, whose answer is pushed rather than asked.
 */
export const WAYBACK_ROUTES: readonly PocketRouteId[] = Object.freeze<PocketRouteId[]>([
  'session',
  'screen',
  'scrollback',
  'choose',
  'say',
  'keys',
  'paste'
]);

/**
 * A page of history is at most this many rows on the way back (D30, D31):
 * half the phone's, so a page fits the answer cap. Declared once, here, where
 * it is held; his client (`./wayback-client.ts`) asks no more.
 */
export const WAYBACK_PAGE_ROWS = 64;

/** The most asks one hold answer may hand this Mac; past it each is answered `404`. */
export const WAYBACK_ASKS_MAX = 256;

/** Reads in flight at once per join (a held screen poll is one of them). */
export const WAYBACK_READS_MAX = 8;

/** Reads waiting for one of those places; past it a read is answered `404`. */
export const WAYBACK_READS_WAITING_MAX = 64;

/** Writes waiting their turn per join; past it a write is answered `404` with nothing done. */
export const WAYBACK_WRITES_WAITING_MAX = 64;

/** Answers waiting for a POST per join; past it the oldest is dropped (his Mac's fifteen seconds say what became of it). */
export const WAYBACK_OUTGOING_MAX = 512;

/**
 * The most bytes one answer POST carries: the door's cap on an `answer` body
 * (`POCKET_PEER_BODY_CAPS.answer`, 1 MiB, D10) less a kilobyte for whatever
 * the client wraps around it, so a batch is never cut at his door.
 */
export const WAYBACK_BATCH_BYTES = POCKET_PEER_BODY_CAPS.answer - 1_024;

/** How often, at most, a session change on this Mac asks whether the pushed list moved (D30). */
export const WAYBACK_LIST_EVERY_MS = 1_000;

/**
 * A gap between two hold answers past this is a hold loop starting again (D30,
 * D32): his door answers a hold within `PEER_HOLD_MS`, so a longer silence
 * means holds failed in between, his Mac may have started again without the
 * list, and the list goes up once more.
 */
export const WAYBACK_LOOP_GAP_MS = PEER_HOLD_MS + 3_000;

/**
 * THE THIRD FIX ROUND (his ruling (b) of 2026-12-03): the most a QUIET answer
 * waits for the next hold answer to ride before it goes up on a line of its own.
 * A quiet answer is a screen read that ended at its hold's end with nothing
 * changed (`unchanged`, no `why`): nothing his pane draws moves, so it waits
 * for the line his door's next hold answer frees and goes up first on it,
 * where it would otherwise open a second line beside the hold (the second
 * reverify: an idle join's line counted ~4.5 s of every ~10.5 s). His door
 * answers a hold within `PEER_HOLD_MS` and the screen holds `SCREEN_HOLD_MS`
 * (12 and 10 s), so in the steady cycle a quiet answer waits about 2 s; three
 * keep it inside his client's 15 s with a slow path.
 */
export const WAYBACK_QUIET_WAIT_MS = 3_000;

/** The info his row's invite id is derived under (D29). */
const WAYBACK_PEER_INVITE_INFO = 'tortie-share-peer-v1';

/** The `/v1/sessions` query the pushed list is composed with: the forward client's own (`./client.ts`). */
const WAYBACK_LIST_QUERY = SHARE_SESSIONS_TARGET.slice(SHARE_SESSIONS_TARGET.indexOf('?') + 1);

/** An ask id his Mac minted: 32 lowercase hex, 16 random bytes. */
const ASK_ID_CHARS = 32;

/** A refusal: `404` and no body, the door's one answer to anything it will not serve. */
const REFUSED: DoorAnswer = Object.freeze({ status: 404, body: null });

/** The most bytes one answer may hold as an item; one past it goes up as a `404`, because it alone would not fit a POST. */
const LARGE_ITEM_BYTES = WAYBACK_BATCH_BYTES - 64;

// ---------------------------------------------------------------------------
// The join, as the way back reads it
// ---------------------------------------------------------------------------

/**
 * One Orchestrator join, as the way back reads it: his door's two keys, this
 * Mac's own keys for the join, the clone folder his row is held to and the
 * level the second person gives. Read FRESH on every ask, so a lowering, a
 * Leave or a Remove holds from the next one.
 */
export interface WaybackJoin {
  /** The join's own id, 16 lowercase hex (`./sessions.ts` `joinIdOf`). */
  readonly id: string;
  /** His Mac's own name for itself, as the link said it: his row's label and the header mark's. */
  readonly from: string;
  /** The project's name, for D29's line. */
  readonly name: string;
  /** His door's Ed25519 and X25519 public keys, base64url SPKI: his row's signing and exchange keys. */
  readonly dk: string;
  readonly dx: string;
  /** This Mac's keys for the join, from the sealed store: the verifier's identity. */
  readonly device: SharedDeviceKeys;
  /** The clone folder on this Mac, as its sessions record it: his row's project. */
  readonly clone: string;
  /** What the second person gives his Mac (D29): Read from the join, Read and write by their confirmation. */
  readonly give: PocketDeviceLevel;
}

/**
 * A join record's Orchestrator facts, or null when it is not an Orchestrator
 * join (its link had no `m`, D18) or its block does not hold a folder a scope
 * may name. The block is `./store.ts`'s (`orchestrator: { clone, give, … }`,
 * build/p379/SPEC.md §7.5), read whole by the store's own reader; only `clone`
 * and `give` are read here, each to its own rule again, and a record without
 * the block is no way back at all, never a wider one.
 */
export function waybackJoinOf(record: SharedJoinRecord): WaybackJoin | null {
  const block = record.orchestrator;
  if (block === undefined || !isPocketScopeProject(block.clone)) return null;
  if (block.give !== 'read' && block.give !== 'read-write') return null;
  return { id: record.id, from: record.from, name: record.name, dk: record.dk, dx: record.dx, device: record.device, clone: block.clone, give: block.give };
}

/** The Orchestrator join this id names, from `./sessions.ts`'s own record (in memory), read fresh. */
function joinFromRecord(joinId: string): WaybackJoin | null {
  const found = orchestratorJoinOf(joinId);
  return found === null ? null : waybackJoinOf(found.join);
}

/** A join's give level into its sealed record, through the record's one writer (`./sessions.ts`). */
function giveIntoRecord(joinId: string, give: PocketDeviceLevel): boolean {
  return updateOrchestratorJoin(joinId, (block) => ({ ...block, give }));
}

/** His row's invite id (D29): the first 32 hex of sha256 over the info and the join's id. Nothing chooses it. */
export function peerInviteOf(joinId: string): string {
  return createHash('sha256').update(`${WAYBACK_PEER_INVITE_INFO}\n${joinId}`).digest('hex').slice(0, 32);
}

/** His row's scope (D29): the clone folder, Claude Code alone, the given level and that level's own list. */
export function waybackScopeOf(join: WaybackJoin): PocketDeviceScope {
  return Object.freeze({
    project: join.clone,
    level: join.give,
    agent: POCKET_DEVICE_AGENT,
    routes: scopeRoutesFor(join.give),
    invite: peerInviteOf(join.id)
  });
}

/**
 * His Mac as this Mac's ONE row (D30): its id the id his door's signing key
 * names, its keys his door's, its label his Mac's own name. It has no client
 * key (no TLS handshake carries the way back: the channel is the row's own
 * id) and no alert address, so no phone's field can widen it.
 */
export function waybackRowOf(join: WaybackJoin): PocketPhoneFields {
  return {
    id: phoneIdOf(join.dk),
    label: join.from,
    signingKey: join.dk,
    exchangeKey: join.dx,
    clientKey: '',
    pushToken: '',
    pushEnvironment: '',
    scope: waybackScopeOf(join)
  };
}

/** This join's own keys as the verifier's identity: the binding is derived from them and his `dx`. */
function identityOf(device: SharedDeviceKeys): PocketIdentity {
  const keyOf = (der: string) => createPrivateKey({ key: Buffer.from(der, 'base64url'), format: 'der', type: 'pkcs8' });
  return {
    signPublic: device.signingKey,
    signPrivate: keyOf(device.signPrivate),
    exchangePublic: device.exchangeKey,
    exchangePrivate: keyOf(device.exchangePrivate)
  };
}

/** A join id as Settings may name it: the bare 16 hex, or the project's `share:` id. */
function joinIdIn(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  if (/^[0-9a-f]{16}$/.test(raw)) return raw;
  return joinIdOfMachine(raw);
}

// ---------------------------------------------------------------------------
// D29's line
// ---------------------------------------------------------------------------

/**
 * THE LINE the second person confirms to give his Mac Read and write (D29),
 * composed in main and compared whole: it names his Mac and the project, and
 * says what the grant reaches. Typing into a session answers its questions,
 * changes its mode and runs a command through it, so a Mac that may type can
 * make it do anything it can, whether its permission prompts are on or off
 * (Phase 379.1, build/p3791/SPEC.md D8: an orchestrator starts with prompts
 * unless the person sealed Skip all permissions, so the line no longer says it
 * starts without them).
 */
export function giveLineOf(join: Pick<WaybackJoin, 'from' | 'name'>): string {
  return `Lets ${join.from} type into your Claude Code sessions of ${join.name}, and do anything they can.`;
}

// ---------------------------------------------------------------------------
// The state
// ---------------------------------------------------------------------------

/** What the way-back doors are handed; production hands the first two. */
export interface WaybackDoorDeps {
  /** The VERY facts the door's host is handed (WB6): this Mac's own sessions. */
  readonly facts: PocketFacts;
  /** The VERY writes the door's host is handed (WB6): the phone's own verbs. */
  readonly writes: PocketWrites;
  readonly now?: () => number;
  /**
   * The Orchestrator join this id names, read fresh, or null. Default:
   * `./sessions.ts`'s own record (`orchestratorJoinOf`) through
   * {@link waybackJoinOf}. A test hands its own.
   */
  readonly join?: (joinId: string) => WaybackJoin | null;
  /**
   * Write a join's give level into its sealed record. Default: the record's one
   * writer, `./sessions.ts`'s `updateOrchestratorJoin`. A test hands its own.
   */
  readonly setGive?: (joinId: string, give: PocketDeviceLevel) => boolean;
  /** Told on this Mac's session changes. Default: the blocked feed, which hears every list the core broadcasts. */
  readonly onSessionsChanged?: (cb: () => void) => () => void;
  /** Told the id of a join that was LEFT, so its door closes at once. Default: `./sessions.ts`'s `onSharedJoinLeft`. */
  readonly onJoinLeft?: (cb: (joinId: string) => void) => () => void;
}

/** How an answer goes back up: the member client's `POST /v1/answer`, true when his door took it. */
type AnswerPost = (body: unknown) => Promise<boolean>;

interface DoorState {
  readonly facts: PocketFacts;
  readonly writes: PocketWrites;
  now(): number;
  join(joinId: string): WaybackJoin | null;
  setGive(joinId: string, give: PocketDeviceLevel): boolean;
  stopping: boolean;
  readonly unsubscribe: Array<() => void>;
}

/** One answer waiting for a POST. */
interface Outgoing {
  readonly item: { readonly ask: string; readonly status: 200 | 404; readonly body?: unknown };
  readonly bytes: number;
  /** A screen read that ended unchanged at its hold's end: it may wait for a hold answer's line (the third fix round). */
  readonly quiet: boolean;
  /** When it was ready (`now()`), for {@link WAYBACK_QUIET_WAIT_MS}. */
  readonly at: number;
}

let state: DoorState | null = null;
const doors = new Map<string, WaybackDoor>();
const marks = new Map<string, SharedWroteMark>();
const wroteListeners = new Set<(mark: SharedWroteMark) => void>();
/** One log line per reason word per process. */
const logged = new Set<string>();
/** What the doors did, for the tests: words and counts, never a value. */
const counts = { refused: 0, served: 0, posts: 0, postsFailed: 0, lists: 0 };

function logOnce(word: string): void {
  if (logged.has(word)) return;
  logged.add(word);
  sharingLog.warn(`the way back left something out: ${word}`);
}

/** A mark is one per session; this many at most, the oldest dropped. */
const MARKS_MAX = 256;

function markWrote(mark: SharedWroteMark): void {
  marks.delete(mark.sessionId);
  marks.set(mark.sessionId, mark);
  while (marks.size > MARKS_MAX) {
    const oldest = marks.keys().next().value;
    if (oldest === undefined) break;
    marks.delete(oldest);
  }
  for (const cb of [...wroteListeners]) {
    try {
      cb(mark);
    } catch {
      sharingLog.warn('a listener of the way-back marks failed');
    }
  }
}

/** A string of exactly 32 lowercase hex, or null. */
function askIdOf(raw: unknown): string | null {
  if (raw === null || typeof raw !== 'object') return null;
  const id = (raw as Record<string, unknown>)['ask'];
  if (typeof id !== 'string' || id.length !== ASK_ID_CHARS) return null;
  for (let i = 0; i < id.length; i += 1) {
    const c = id.charCodeAt(i);
    if (!((c >= 48 && c <= 57) || (c >= 97 && c <= 102))) return null;
  }
  return id;
}

/** A history page's `count`, read from a target `doorRequestOf` already bounded: a whole number of at most {@link WAYBACK_PAGE_ROWS}. */
function pageCountHolds(target: string): boolean {
  const at = target.indexOf('?');
  const count = new URLSearchParams(at === -1 ? '' : target.slice(at + 1)).get('count');
  if (count === null || !/^[0-9]{1,3}$/.test(count)) return false;
  const n = Number(count);
  return n >= 1 && n <= WAYBACK_PAGE_ROWS;
}

/**
 * What a pushed list DRAWS on his Mac, so a list whose ages alone moved is not
 * pushed again (row W9): the level, the group labels, and each row's id,
 * name, status, question and group. Never `ageText`, never `at`.
 */
export function waybackListFingerprint(list: PocketSessionsAnswer): string {
  return JSON.stringify([
    list.level ?? null,
    list.groups.map((g) => g.label),
    list.rows.map((r) => [r.sessionId, r.name, r.statusDot, r.statusTitle, r.waiting, r.question, r.group])
  ]);
}

// ---------------------------------------------------------------------------
// One join's way-back door
// ---------------------------------------------------------------------------

class WaybackDoor {
  readonly joinId: string;
  readonly rowId: string;
  /** This Mac's signing key for the join: a record that names another is another join. */
  readonly ownKey: string;
  closed = false;
  private post: AnswerPost | null = null;
  private lastCall: number | null = null;
  /** The list goes up with the next POST whatever its fingerprint: a loop starting, or a POST that did not land. */
  private listOwed = true;
  /** A session change saw the list draw something else. */
  private listDirty = false;
  /** The fingerprint the last landed POST carried. */
  private lastPushed: string | null = null;
  private lastListCheck: number | null = null;
  private listTimer: ReturnType<typeof setTimeout> | null = null;
  private readsInFlight = 0;
  private readonly readWaiting: Array<() => void> = [];
  private writeChain: Promise<void> = Promise.resolve();
  private writesWaiting = 0;
  private readonly outgoing: Outgoing[] = [];
  private posting = false;
  /** The POST in flight's end, for a hold answer that would ride it. */
  private postDone: Promise<void> = Promise.resolve();
  /** Fires when the oldest quiet answer has waited {@link WAYBACK_QUIET_WAIT_MS} with no hold answer to ride. */
  private quietTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly verifier: PocketRequestVerifier;
  private readonly routes: ReturnType<typeof createDeviceRoutes>;
  private readonly handle: DoorRequestHandler;
  private readonly admission: DoorAdmission;

  constructor(
    private readonly s: DoorState,
    join: WaybackJoin,
    identity: PocketIdentity
  ) {
    this.joinId = join.id;
    this.rowId = phoneIdOf(join.dk);
    this.ownKey = join.device.signingKey;
    this.admission = { stopping: () => this.closed || this.s.stopping };
    // THE ONE ROW (D30): his Mac, read fresh from the join on every ask.
    this.verifier = new PocketRequestVerifier({
      identity: () => identity,
      phones: () => {
        const row = this.row();
        return row === null ? [] : [row];
      },
      now: () => this.s.now()
    });
    // The reads, answered over his row's scope by the composers a held device reads through.
    this.routes = createDeviceRoutes({
      facts: s.facts,
      device: (phoneId) => {
        const row = this.row();
        return row !== null && row.id === phoneId ? row : null;
      },
      served: (phoneId) => {
        const row = this.row();
        return row !== null && row.id === phoneId ? servedForDevice(WAYBACK_ROUTES, row.scope) : [];
      }
    });
    // THE SHIPPING HANDLER (WB1), the pairing window shut, every refusal Phase
    // 377 makes a held device made of his Mac here.
    this.handle = createPocketHandler({
      shuttingDown: () => this.shuttingDown(),
      routeServed: (id) => WAYBACK_ROUTES.includes(id),
      deviceServes: (phoneId, id) => {
        const row = this.row();
        return row !== null && row.id === phoneId && servedForDevice(WAYBACK_ROUTES, row.scope).includes(id);
      },
      pairingWindowOpen: () => false,
      present: () => null,
      verify: (input) => {
        const verdict = this.verifier.verify({
          method: input.method,
          target: input.target,
          body: input.body,
          channel: input.channel,
          headers: input.headers
        });
        return verdict.ok ? { ok: true, phoneId: verdict.phone.id } : { ok: false, reason: verdict.reason };
      },
      stillPaired: (phoneId) => this.row()?.id === phoneId,
      write: createPocketWriteHandler({
        shuttingDown: () => this.shuttingDown(),
        stillPaired: (phoneId) => this.row()?.id === phoneId,
        routeServed: (id) => WAYBACK_ROUTES.includes(id),
        // HIS ROW'S WRITES are the scoped writes: a session outside the clone
        // folder's Claude Code sessions is handed the id nobody has, so each
        // refusal is the verb's own bytes (Phase 377 D10).
        device: (phoneId) => {
          const row = this.row();
          const scope = row?.scope;
          if (row === null || row.id !== phoneId || scope === undefined) return NO_WRITE_DEVICE;
          const sees = (sessionId: string): boolean =>
            this.s.facts.sessions().some((session) => session.id === sessionId && sessionInScope(session, scope));
          return {
            writes: scopedPocketWrites(this.s.writes, sees),
            sees,
            serves: (id) => {
              const now = this.row();
              return now !== null && now.id === phoneId && servedForDevice(WAYBACK_ROUTES, now.scope).includes(id);
            }
          };
        },
        now: () => this.s.now(),
        wrote: (session, phoneId) => this.wrote(session, phoneId)
      }),
      answer: async (route, query, closing, phoneId) => {
        // The three reads the way back serves; every other id was dropped
        // before the door, and `routeServed` refuses it first in any case.
        switch (route.id) {
          case 'session': {
            const id = query.get('id');
            return id === null ? null : await this.routes.session(id, phoneId);
          }
          case 'screen':
            return this.routes.screen(query, closing, phoneId);
          case 'scrollback':
            return this.routes.scrollback(query, closing, phoneId);
          default:
            return null;
        }
      }
    });
  }

  /** His row, read fresh: null once the join is left, no longer an Orchestrator join, or names another door. */
  row(): PocketPhoneFields | null {
    const join = this.s.join(this.joinId);
    if (join === null || phoneIdOf(join.dk) !== this.rowId || join.device.signingKey !== this.ownKey) return null;
    return waybackRowOf(join);
  }

  private shuttingDown(): boolean {
    return this.closed || this.s.stopping || appLifecycleState() === 'quitting';
  }

  /** A landed write of his marks the session's header on this Mac (W13). */
  private wrote(session: string, phoneId: string): void {
    const join = this.s.join(this.joinId);
    if (join === null || phoneIdOf(join.dk) !== phoneId) return;
    markWrote({ sessionId: session, label: join.from, at: this.s.now() });
  }

  /** One hold answer's asks. Nothing here awaits: the loop has re-issued its hold first (D32). */
  serve(asks: readonly unknown[], post: AnswerPost, fresh = false): void {
    if (this.closed) return;
    this.post = post;
    const t = this.s.now();
    // A HOLD LOOP STARTING (D30): the loop's first answer, or its first after
    // holds that did not answer (`fresh`), the first call this door has, or one
    // after a silence longer than a hold lasts. His Mac may have started again
    // meanwhile and hold no list. THE FIX ROUND (lens C): an answer that only
    // carries no ask is NOT one, so an idle join no longer posts its list at
    // every 12 s hold (D14's lines: idle with a pane 2, with none 1).
    if (fresh || this.lastCall === null || t - this.lastCall > WAYBACK_LOOP_GAP_MS) this.listOwed = true;
    this.lastCall = t;
    let seen = 0;
    for (const raw of asks) {
      seen += 1;
      if (seen > WAYBACK_ASKS_MAX) {
        const id = askIdOf(raw);
        if (id !== null) this.answer(id, REFUSED);
        logOnce('asks');
        continue;
      }
      this.take(raw);
    }
    this.flush();
  }

  /** One ask: the seven first, then the door's bounds, then a read or a write. */
  private take(raw: unknown): void {
    const id = askIdOf(raw);
    if (id === null) {
      counts.refused += 1;
      logOnce('malformed');
      return;
    }
    const r = raw as Record<string, unknown>;
    const route = r['route'];
    // THE SEVEN, BEFORE doorRequestOf (WB2): any other route never reaches
    // the door's bounds, its verifier or a composer. It is answered 404, which
    // is what his door answers a route this Mac does not have.
    if (typeof route !== 'string' || !(WAYBACK_ROUTES as readonly string[]).includes(route)) {
      counts.refused += 1;
      logOnce('route');
      this.answer(id, REFUSED);
      return;
    }
    const body = r['body'];
    if (typeof body !== 'string') {
      counts.refused += 1;
      logOnce('malformed');
      this.answer(id, REFUSED);
      return;
    }
    // The door's own bounds, with the row's id as the channel: the request
    // came over this Mac's own hold, which is his Mac's connection here.
    const request = doorRequestOf({
      route,
      method: r['method'],
      target: r['target'],
      headers: r['headers'],
      body: Buffer.from(body, 'utf8'),
      channel: this.rowId
    });
    if (request === null || request.route === 'pair') {
      counts.refused += 1;
      logOnce('bounds');
      this.answer(id, REFUSED);
      return;
    }
    if (request.route === 'scrollback' && !pageCountHolds(request.target)) {
      counts.refused += 1;
      logOnce('page');
      this.answer(id, REFUSED);
      return;
    }
    counts.served += 1;
    if (request.method === 'POST') this.queueWrite(id, request);
    else this.queueRead(id, request);
  }

  /** WRITES ONE AT A TIME, IN ORDER (W7): each waits for the one before it to answer. */
  private queueWrite(id: string, request: DoorRequest): void {
    if (this.writesWaiting >= WAYBACK_WRITES_WAITING_MAX) {
      logOnce('writes');
      this.answer(id, REFUSED);
      return;
    }
    this.writesWaiting += 1;
    this.writeChain = this.writeChain.then(async () => {
      try {
        const answer = this.closed ? REFUSED : await this.handle(request, this.admission);
        this.answer(id, answer);
      } catch {
        // The write path wraps every act so it cannot throw past it; a throw
        // before it did nothing, which is what 404 says.
        this.answer(id, REFUSED);
      } finally {
        this.writesWaiting -= 1;
      }
    });
  }

  /** Reads run beside the writes, at most {@link WAYBACK_READS_MAX} at once. */
  private queueRead(id: string, request: DoorRequest): void {
    const run = async (): Promise<void> => {
      this.readsInFlight += 1;
      try {
        const answer = this.closed ? REFUSED : await this.handle(request, this.admission);
        this.answer(id, answer, request.route === 'screen');
      } catch {
        this.answer(id, REFUSED);
      } finally {
        this.readsInFlight -= 1;
        this.readWaiting.shift()?.();
      }
    };
    if (this.readsInFlight < WAYBACK_READS_MAX) {
      void run();
      return;
    }
    if (this.readWaiting.length >= WAYBACK_READS_WAITING_MAX) {
      logOnce('reads');
      this.answer(id, REFUSED);
      return;
    }
    this.readWaiting.push(() => void run());
  }

  /**
   * One answer into the next POST. The handler's own JSON goes up parsed, so it
   * is not escaped twice. A screen read that ended unchanged is QUIET (the
   * third fix round): it may wait for a hold answer's line.
   */
  private answer(id: string, answer: DoorAnswer, screen = false): void {
    if (this.closed) return;
    let item: Outgoing['item'] = { ask: id, status: 404 };
    let quiet = false;
    if (answer.status === 200 && answer.body !== null) {
      try {
        const body = JSON.parse(answer.body) as unknown;
        item = { ask: id, status: 200, body };
        const b = body !== null && typeof body === 'object' ? (body as Record<string, unknown>) : null;
        quiet = screen && b !== null && b['unchanged'] === true && b['why'] === null;
      } catch {
        item = { ask: id, status: 404 };
      }
    }
    let bytes = Buffer.byteLength(JSON.stringify(item), 'utf8');
    if (bytes > LARGE_ITEM_BYTES) {
      logOnce('large');
      item = { ask: id, status: 404 };
      bytes = Buffer.byteLength(JSON.stringify(item), 'utf8');
    }
    if (this.outgoing.length >= WAYBACK_OUTGOING_MAX) {
      this.outgoing.shift();
      logOnce('backlog');
    }
    this.outgoing.push({ item, bytes, quiet, at: this.s.now() });
    this.flush();
  }

  /**
   * A HOLD ANSWER FREED ITS LINE (the third fix round, his ruling (b)): the
   * quiet answers waiting go up now, first on that line, and the hold loop asks
   * its next hold once this has ended, on the same line. Resolves at once when
   * none waits or a POST is already in flight (that one is on its own line).
   */
  ride(): Promise<void> {
    if (this.closed || this.s.stopping || this.posting || this.post === null) return Promise.resolve();
    if (!this.outgoing.some((o) => o.quiet)) return Promise.resolve();
    this.flush(true);
    return this.postDone;
  }

  /** His row's own sessions answer, by the composer a held device reads, or null once the row is gone. */
  private composeList(): PocketSessionsAnswer | null {
    return this.routes.sessions(new URLSearchParams(WAYBACK_LIST_QUERY), this.rowId);
  }

  /**
   * ONE POST IN FLIGHT (W8): the answers waiting, in order, as many as fit
   * {@link WAYBACK_BATCH_BYTES}, and the list when it is owed or drew
   * something else. Called after an answer, after a POST that left answers
   * waiting, and by the three things that make the list due; never from a
   * timer of its own, so a POST that did not land is never sent again.
   */
  private flush(rideNow = false): void {
    if (this.posting || this.closed || this.s.stopping) return;
    const post = this.post;
    if (post === null) return;
    // THE THIRD FIX ROUND (his ruling (b)): answers that are all quiet, with
    // no list due, wait for the next hold answer's line ({@link ride}) or for
    // {@link WAYBACK_QUIET_WAIT_MS}, whichever comes first; anything else goes
    // up now and takes every quiet answer with it.
    if (!rideNow && !this.listOwed && !this.listDirty && this.outgoing.length > 0 && this.outgoing.every((o) => o.quiet)) {
      const oldest = this.outgoing.reduce((m, o) => Math.min(m, o.at), Number.POSITIVE_INFINITY);
      const wait = oldest + WAYBACK_QUIET_WAIT_MS - this.s.now();
      if (wait > 0) {
        if (this.quietTimer === null) {
          this.quietTimer = setTimeout(() => {
            this.quietTimer = null;
            this.flush(true);
          }, wait);
          this.quietTimer.unref?.();
        }
        return;
      }
    }
    if (this.quietTimer !== null) {
      clearTimeout(this.quietTimer);
      this.quietTimer = null;
    }
    let list: PocketSessionsAnswer | null = null;
    let listBytes = 0;
    let print: string | null = null;
    if (this.listOwed || this.listDirty) {
      const composed = this.composeList();
      if (composed !== null) {
        print = waybackListFingerprint(composed);
        if (this.listOwed || print !== this.lastPushed) {
          list = composed;
          listBytes = Buffer.byteLength(JSON.stringify(composed), 'utf8') + ',"list":'.length;
        }
      }
      this.listDirty = false;
      if (composed === null) this.listOwed = false;
    }
    let bytes = '{"answers":[]}'.length + listBytes;
    if (bytes > WAYBACK_BATCH_BYTES) {
      logOnce('list');
      list = null;
      bytes = '{"answers":[]}'.length;
    }
    if (this.outgoing.length === 0 && list === null) return;
    const items: Outgoing['item'][] = [];
    while (this.outgoing.length > 0) {
      const next = this.outgoing[0];
      if (next === undefined) break;
      const add = next.bytes + (items.length > 0 ? 1 : 0);
      if (bytes + add > WAYBACK_BATCH_BYTES) break;
      items.push(next.item);
      bytes += add;
      this.outgoing.shift();
    }
    // Every item fits an empty POST by construction (`LARGE_ITEM_BYTES`), so
    // this is only ever a list-only POST; never an empty one.
    if (items.length === 0 && list === null) return;
    const batch: { answers: Outgoing['item'][]; list?: PocketSessionsAnswer } = list === null ? { answers: items } : { answers: items, list };
    const carried = list === null ? null : print;
    this.posting = true;
    counts.posts += 1;
    if (carried !== null) counts.lists += 1;
    let ended: () => void = () => undefined;
    this.postDone = new Promise<void>((resolve) => (ended = resolve));
    void Promise.resolve()
      .then(() => post(batch))
      .then(
        (ok) => ok === true,
        () => false
      )
      .then((ok) => {
        this.posting = false;
        if (ok) {
          if (carried !== null) {
            this.lastPushed = carried;
            this.listOwed = false;
          }
        } else {
          // His Mac did not take it: the list goes up again with the next
          // POST, and the answers in this one are gone (his fifteen seconds).
          counts.postsFailed += 1;
          this.listOwed = true;
          logOnce('post');
        }
        // Answers that finished meanwhile, or a list a session change found
        // moved meanwhile, go up now. A list owed only because THIS POST did
        // not land waits for the next answer, session change or hold, so a
        // Mac that is down is never asked again and again.
        ended();
        if (this.outgoing.length > 0 || this.listDirty) this.flush();
      });
  }

  /**
   * THIS MAC'S SESSIONS CHANGED (D30): at most once a second, the list is
   * composed and, when what it draws moved since the last landed POST, it
   * goes up at once.
   */
  noteSessions(force = false): void {
    if (this.closed) return;
    // A join left, or no longer an Orchestrator join: this door has nothing to serve.
    if (this.row() === null) {
      closeDoor(this.joinId);
      return;
    }
    const t = this.s.now();
    if (!force && this.lastListCheck !== null && t - this.lastListCheck < WAYBACK_LIST_EVERY_MS) {
      if (this.listTimer === null) {
        this.listTimer = setTimeout(
          () => {
            this.listTimer = null;
            this.noteSessions();
          },
          WAYBACK_LIST_EVERY_MS - (t - this.lastListCheck)
        );
        this.listTimer.unref?.();
      }
      return;
    }
    this.lastListCheck = t;
    const composed = this.composeList();
    if (composed === null || waybackListFingerprint(composed) === this.lastPushed) return;
    this.listDirty = true;
    this.flush();
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    if (this.listTimer !== null) clearTimeout(this.listTimer);
    this.listTimer = null;
    if (this.quietTimer !== null) clearTimeout(this.quietTimer);
    this.quietTimer = null;
    this.outgoing.length = 0;
    this.post = null;
    // Reads waiting their place run and find the door closed: 404, never posted.
    for (const wake of this.readWaiting.splice(0)) wake();
    this.verifier.clear();
  }
}

/** Close one join's door, if it has one: held reads answer at once and nothing more is posted for it. */
function closeDoor(joinId: string): void {
  const known = doors.get(joinId);
  if (known === undefined) return;
  known.close();
  doors.delete(joinId);
}

/** The way-back door of one join, made when its first ask arrives; null when it is no Orchestrator join or the doors are stopped. */
function doorOf(joinId: string): WaybackDoor | null {
  const s = state;
  if (s === null || s.stopping) return null;
  const join = s.join(joinId);
  const known = doors.get(joinId);
  if (join === null) {
    closeDoor(joinId);
    return null;
  }
  if (known !== undefined && !known.closed && known.rowId === phoneIdOf(join.dk) && known.ownKey === join.device.signingKey) return known;
  if (known !== undefined) known.close();
  let identity: PocketIdentity;
  try {
    identity = identityOf(join.device);
  } catch {
    logOnce('keys');
    return null;
  }
  const made = new WaybackDoor(s, join, identity);
  doors.set(joinId, made);
  return made;
}

// ---------------------------------------------------------------------------
// The surface (build/p379/SPEC.md §7.6)
// ---------------------------------------------------------------------------

/**
 * Start the way-back doors, over the very facts and writes the door's host is
 * handed (WB6). A door is made per Orchestrator join when its hold loop first
 * hands it asks; nothing is made, read or sent before that.
 */
export function startWaybackDoors(deps: WaybackDoorDeps): void {
  stopWaybackDoors();
  const s: DoorState = {
    facts: deps.facts,
    writes: deps.writes,
    now: deps.now ?? (() => Date.now()),
    join: deps.join ?? joinFromRecord,
    setGive: deps.setGive ?? giveIntoRecord,
    stopping: false,
    unsubscribe: []
  };
  state = s;
  const onSessions = deps.onSessionsChanged ?? ((cb: () => void) => onBlockedChange(() => cb()));
  s.unsubscribe.push(
    onSessions(() => {
      for (const door of [...doors.values()]) door.noteSessions();
    })
  );
  s.unsubscribe.push((deps.onJoinLeft ?? onSharedJoinLeft)((joinId) => closeDoor(joinId)));
}

/** Stop every way-back door: held reads answer at once, nothing more is posted. The disposer's, and the tests'. */
export function stopWaybackDoors(): void {
  if (state !== null) {
    state.stopping = true;
    for (const off of state.unsubscribe.splice(0)) off();
  }
  for (const door of doors.values()) door.close();
  doors.clear();
}

/**
 * ONE HOLD ANSWER'S ASKS for one join (D30, D32), and the way to send answers
 * back up. Answers the seven routes through the shipping handler over his
 * row; drops everything else before `doorRequestOf`. Returns at once: reads
 * run beside, writes in order, answers go up one POST at a time.
 */
export function serveAsks(joinId: string, asks: readonly PeerAsk[], post: (body: unknown) => Promise<boolean>, fresh = false): void {
  const door = doorOf(joinId);
  if (door === null) return;
  door.serve(Array.isArray(asks) ? (asks as readonly unknown[]) : [], post, fresh === true);
}

/**
 * A HOLD ANSWER OF ONE JOIN FREED ITS LINE (the third fix round, his ruling
 * (b)): the join's quiet answers go up first on it. The hold loop awaits this
 * before it asks its next hold, on that same line. Resolves at once when the
 * join has no door or nothing quiet waits.
 */
export function rideHold(joinId: string): Promise<void> {
  return doors.get(joinId)?.ride() ?? Promise.resolve();
}

/** D29's line for one join, from main, or null when it is no Orchestrator join. */
export function proposeGive(joinId: string): { line: string } | null {
  const id = joinIdIn(joinId);
  const join = id === null || state === null ? null : state.join(id);
  return join === null ? null : { line: giveLineOf(join) };
}

/**
 * The second person's confirmation (D29): Read and write, only over the line
 * as it reads NOW, compared whole, so a line read over another Mac or another
 * project gives nothing. True when his Mac may now write.
 */
export function confirmGive(input: { joinId: string; lineRead: string }): boolean {
  const id = joinIdIn(input.joinId);
  const s = state;
  const join = id === null || s === null ? null : s.join(id);
  if (s === null || join === null || typeof input.lineRead !== 'string') return false;
  if (input.lineRead !== giveLineOf(join)) return false;
  if (join.give === 'read-write') return true;
  if (!s.setGive(join.id, 'read-write')) return false;
  doors.get(join.id)?.noteSessions(true);
  return true;
}

/** Back to Read, with no press (D29): from the next ask, a write of his is refused here. */
export function lowerGive(joinId: string): boolean {
  const id = joinIdIn(joinId);
  const s = state;
  const join = id === null || s === null ? null : s.join(id);
  if (s === null || join === null) return false;
  if (join.give === 'read') return true;
  if (!s.setGive(join.id, 'read')) return false;
  doors.get(join.id)?.noteSessions(true);
  return true;
}

/** The marks his writes left on this Mac's sessions, for a window that loads (D37). Memory only. */
export function waybackWriteMarks(): SharedWroteMark[] {
  return [...marks.values()];
}

/** Told each time a write of his lands on this Mac (W13). */
export function onWaybackWrote(cb: (mark: SharedWroteMark) => void): () => void {
  wroteListeners.add(cb);
  return () => wroteListeners.delete(cb);
}

/** What the doors did, as counts. For the tests. */
export function waybackDoorCountsForTests(): Readonly<typeof counts> {
  return { ...counts };
}

/** Tests only: forget everything, as a fresh process would. */
export function resetWaybackDoorsForTests(): void {
  stopWaybackDoors();
  state = null;
  marks.clear();
  wroteListeners.clear();
  logged.clear();
  counts.refused = 0;
  counts.served = 0;
  counts.posts = 0;
  counts.postsFailed = 0;
  counts.lists = 0;
}
