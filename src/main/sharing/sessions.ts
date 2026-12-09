/**
 * The projects this Mac JOINED, and their sessions (Phase 378, build/p378/SPEC.md
 * D30, D34; brief G3).
 *
 * ## A tab with no folder
 *
 * A join is a project in main's list whose `machineId` is `share:<joinId>`, and
 * each of its sessions is `share:<joinId>:<the owner's own id>`, carrying
 * `machine: { id: 'share:<joinId>', label: <From>, …, shared: { level } }`
 * because the window lists a session only under its machine's project
 * (`src/renderer/state/layout.ts:402-406`). Neither is in the manifest: the
 * joins are `./store.ts`'s, sealed, and the sessions are the LAST LIST the
 * owner's door answered, held here in memory and merged into main's lists at
 * the one merge (`src/main/sessions/core.ts`, beside `remoteSessions()`).
 *
 * The owner's door never tells a device his folder, so the tab's `path` is a
 * TOKEN, `<name> on <From>` as it read at Join, fixed for the join's life: it
 * names no folder on this Mac, it is not an absolute path (so no recents row,
 * no file read, no watcher is ever made of it), and every surface that would
 * read a project's folder asks `isSharedMachineId` first and draws nothing
 * (D32).
 *
 * ## What is asked of the owner's door, and how often
 *
 * While a join's tab is open its session list is read every
 * {@link SHARE_LIST_EVERY_MS}, one read at a time, on the client's one general
 * line (`./client.ts`). A read that does not answer keeps the last list, marks
 * every session of that join not answering (the strip says so, D39) and asks
 * again later and later, up to {@link SHARE_LIST_QUIET_MS}. A closed tab asks
 * nothing: its client is closed. The level the owner holds this Mac to is read
 * from the answer's `level` (D31) and from nothing else.
 *
 * ## Names (Phase 378.1, build/p3781/SPEC.md D1 to D5, D7)
 *
 * The owner's door is whoever wrote the link, so no name it sends is kept or
 * drawn as it sent it. The project's name (the answer's first group label),
 * every row's name and the session page's name pass `sharedNameOf`
 * (`./held-text.ts`, the one name rule after the cut) BEFORE anything here
 * keeps them, and a name that does not pass never empties a list or hides a
 * session:
 *
 *   - a label that does not pass leaves the project's name as it was (the
 *     link's name at first), and a held label is written to the joins file
 *     only when it differs from the name stored, so a long or padded label is
 *     written once, never on every read (D3);
 *   - a row whose name does not pass reads as the last name this run held for
 *     it, else `A session`, and stays listed with its status (D4); the client
 *     no longer refuses a whole answer for a name, which would keep the last
 *     list and hide every session the door adds;
 *   - a row is kept as its id, its held name and the three status fields
 *     `sharedStatusOf` reads as keys, and nothing else: a row's question and
 *     its status title never reach the window (D7);
 *   - the session page reaches the window as its held name and its reply
 *     offer alone, the command dropped, through {@link sharedPageOf} (D5).
 *
 * ## Agents (Phase 380, build/p380/SPEC.md D11 to D15)
 *
 * Since Phase 380 a Sessions share may reach every agent's sessions, and the
 * owner's door tells a held device each row's agent (`agent`, the row's last
 * key). The door is whoever wrote the link, so the id is held to THIS Mac's
 * own compiled registry by ONE function, {@link sharedAgentOf}, and nothing
 * else here reads a row's `agent`: absent is Claude Code (an owner on 0.121.0
 * or older, whose scope is Claude Code's alone, so that is true); an id this
 * Mac can launch is that agent; anything else is drawn as a plain shell. An
 * agent never refuses an answer, as a name never does. An Orchestrator join's
 * rows pass the same rule (its owner's scope is Claude Code's, so every row
 * says so), and the way back still stamps Claude Code (`./wayback-client.ts`).
 * A shared session is no agent's on this Mac's own paths: every path that keys
 * on a session's agent skips a shared id (`isSharedSessionId`), as it skipped
 * a shared Claude Code row before.
 *
 * Since Phase 380.1 (build/p3801/SPEC.md D11) an owner's `'shell'` names a real
 * shell session, in a share made by a link that reaches the folder's shells,
 * and it is drawn as one: `'shell'` is no launchable id, so {@link
 * sharedAgentOf} already answered `shell` for it, and no code here moved. A
 * shell is offered keys and paste once he raises this Mac, and never a press or
 * a message: the owner's door sends no reply offer for one.
 *
 * ## Join (D21, D34): the one place anything is sent
 *
 * `sharing:join` claims the link from the slot (`./arrival.ts`, the one way its
 * keys leave it), makes three keys, and presents them to the owner's `/pair`,
 * again and again while the name is not yet found (a door's public name can
 * take minutes to answer the first time) and until the link's end, Stop, or an
 * answer. `allowed` is stored, sealed, with the certificate; anything the door
 * refused is the same one sentence, "This link no longer works." Nothing is
 * written before the door answered `allowed`, and Stop writes nothing.
 *
 * ## An Orchestrator join (Phase 379, build/p379/SPEC.md D14, D15, D18, D31)
 *
 * A link that said `m=o` becomes an ORCHESTRATOR join only when its first hold
 * is served (D18): the join is stored at once, its tab closed, and the attempt
 * asks the owner's door one hold with nothing held; a 200 writes the record's
 * `orchestrator` block (the clone's folder, `give: read`, no setup yet, keys
 * generation 0, and since Phase 383 the folder the person chose on the join
 * sheet, taken from beside the link through the `takeCopyChoice` seam) and
 * hands the setup its start, while a 404 (a door that serves
 * no hold, a 0.119.0 Mac among them) opens it as a Sessions join, which the
 * joining sheet says as `Joined for sessions only.` once it reads the joins
 * (the arrival said Orchestrator, the join says Sessions). A link with no `m`
 * never asks a hold at all, and only a join with the block has a client
 * {@link clientForJoin} answers, so nothing can hold, pull, propose or answer
 * for it, nor start a way back, whatever scope the owner's door stored.
 *
 * An Orchestrator join has NO TAB: its sessions belong to this Mac's own
 * project, the clone, because each carries `machine.shared.team` = the clone's
 * folder (D15), which the window's one rule (`sessionInProject`) lists under
 * the local tab of that folder. Its list is read only when the hold says its
 * revision moved ({@link refreshJoinList}, which the coordinator's hold loop in
 * `./orchestrator.ts` asks), never every 3 s (D14); a read that did not answer
 * asks again later and later until one does, then waits for the hold again. It
 * reads as answering while its last list answered AND its holds answer (D17).
 *
 * On HIS Mac the way back's sessions (`./wayback-client.ts`, D31) join the same
 * merge: {@link setWaybackSessions} is handed their source once, and
 * {@link sharedSessions} and {@link sharedTargetOf} answer them beside this
 * Mac's joins, so Phase 378's pane draws both directions with one client shape
 * (`ShareClientLike`). The setup's start, and what a Leave must forget (the
 * keys sent to the join), are handed in rather than imported, so this module
 * and theirs make no import cycle. So is an Orchestrator join's Open (Phase
 * 379.2, build/p3792/SPEC.md D1): handed on to the setup, which tells the main
 * window by Start's own event once Start made the session.
 *
 * ## His phone (Phase 381, build/p381/SPEC.md D5, D10)
 *
 * The phone paired with THIS Mac is shown what the window lists of the joins,
 * and nothing more: {@link joinSessionsForPhone} and
 * {@link joinProjectsForPhone} read the same loop as the merge, never the way
 * back's tail, and {@link joinTargetForPhone} resolves a phone's relay to a
 * join's client only while that join lists now and its current list holds the
 * owner's id. Only `./phone-shares.ts` reads the three; the door's own facts
 * (`withoutSharedFacts`) still name no joined session, so an alert or the way
 * back never does.
 *
 * ## Files and history (Phase 382, build/p382/SPEC.md D19, D24)
 *
 * Whether an open Sessions join's owner lets this Mac read the folder's files
 * and history is held IN MEMORY ONLY ({@link setJoinFiles}, which `./files.ts`
 * alone asks after the owner's door answered its probe) and handed to the
 * window as {@link sharedJoins}' `files` and `filesRevision`; nothing of it is
 * written to the joins store, so a build before this phase reads nothing new.
 * {@link sessionsJoinForFiles} is what `./files.ts` reads of a join.
 *
 * ## What it does not do
 *
 * It starts no process and sets no status: a shared session's status is the
 * owner's own word, mapped back, and nothing this Mac types reaches it but
 * through the owner's door, whose verbs alone move a session out of waiting
 * (D41). It logs no key, no link, no name and no answer: a log line here says
 * what happened in words and counts.
 */

import { createHash } from 'node:crypto';
import { homedir } from 'node:os';

import type { PocketSessionAnswer, PocketSessionsRow } from '@shared/ipc/pocket';
import type { SharedJoin, SharedJoinProgress, SharedJoinStep, SharedReplyOffer, SharedSessionPage } from '@shared/ipc/sharing';
import { MACHINE_COLORS, type MachineColor } from '@shared/machines';
import {
  SHARED_MACHINE_PREFIX,
  isSharedMachineId,
  isSharedSessionId,
  type SharedFlavor,
  type SharedLevel
} from '@shared/shared-projects';
import type { AgentKind, CreateSessionInput, LaunchableAgentId, Project, Session, SessionStatus } from '@shared/types';
import { LAUNCHABLE_AGENT_IDS } from '../agents/registry';
import { getLog } from '../log';
import { claimJoinLink, releaseJoinArrival } from './arrival';
import {
  ShareClient,
  certificateNames,
  labelOfThisMac,
  newShareKeys,
  presentToDoor,
  shareDialFor,
  type ShareClientJoin,
  type ShareClientLike,
  type ShareDoor
} from './client';
import { SHARE_SESSION_NAME_FALLBACK, sharedNameOf } from './held-text';
import type { PhoneShareTarget } from './phone-shares';
import { JOIN_LINK_EXPIRED, JOIN_LINK_LATE_MS, JOIN_LINK_OWN, JOIN_LINK_SPENT, JOIN_LINK_WRONG_KEY, type JoinLink } from './link';
import {
  EMPTY_SHARED_STORE,
  cloneFolderFor,
  pathTaken,
  readSharedStore,
  sharedOrchestratorOf,
  writeSharedStore,
  type SharedCopyChoice,
  type SharedJoinRecord,
  type SharedOrchestratorRecord,
  type SharedStore
} from './store';

const sharingLog = getLog('sharing');

/** How often an open join's session list is read. */
export const SHARE_LIST_EVERY_MS = 3_000;
/** The longest wait between reads while the owner's door does not answer. */
export const SHARE_LIST_QUIET_MS = 30_000;
/** The first wait, and the longest, between two presentations while the name is not found yet. */
export const SHARE_FIND_FIRST_MS = 2_000;
export const SHARE_FIND_MOST_MS = 15_000;
/** How long an ended Join is remembered, so the joining sheet can ask where it ended. */
export const SHARE_ATTEMPT_KEEP_MS = 10 * 60_000;
/** How many presentations the door may take and close with no answer before the link reads as spent. */
export const SHARE_LOST_TRIES = 3;
/** When the joins file could not be written after the door allowed this Mac. */
export const SHARE_NOT_SAVED = 'Tortie could not save this join. Nothing was kept.';
/** A write to a session this Mac no longer holds a join for. */
export const SHARE_SESSION_GONE = 'This session is no longer shared with this Mac.';
/**
 * How many times D18's flavor check asks the first hold of a door that gave
 * no answer at all (a 404 is an answer: the door serves no hold). Past it the
 * join is opened as a Sessions join, the narrower of the two (stated).
 */
export const SHARE_HOLD_CHECK_TRIES = 3;

// ---------------------------------------------------------------------------
// Ids
// ---------------------------------------------------------------------------

const HEX16 = /^[0-9a-f]{16}$/;

/**
 * A join's own id: 16 hex of sha256 over the door's `dk` and the signing key
 * this Mac made at Join. The owner's door never tells a device his folder, so
 * the id is the pair of keys that IS this join, and nothing chooses it.
 */
export function joinIdOf(dk: string, signingKey: string): string {
  return createHash('sha256').update(`tortie-share-join-v1\n${dk}\n${signingKey}`).digest('hex').slice(0, 16);
}

/** The project's machine id, and its own id, for a join. */
export function sharedMachineIdOf(joinId: string): string {
  return `${SHARED_MACHINE_PREFIX}${joinId}`;
}

/** A shared session's id: the owner's own id, behind the join's. */
export function sharedSessionIdOf(joinId: string, ownerId: string): string {
  return `${SHARED_MACHINE_PREFIX}${joinId}:${ownerId}`;
}

/** The join a `share:` machine id names, or null. */
export function joinIdOfMachine(machineId: string | null | undefined): string | null {
  if (typeof machineId !== 'string' || !machineId.startsWith(SHARED_MACHINE_PREFIX)) return null;
  const joinId = machineId.slice(SHARED_MACHINE_PREFIX.length);
  return HEX16.test(joinId) ? joinId : null;
}

/** The join and the owner's own id a shared session id names, or null. */
export function sharedSessionPartsOf(sessionId: string): { joinId: string; ownerId: string } | null {
  if (typeof sessionId !== 'string' || !sessionId.startsWith(SHARED_MACHINE_PREFIX)) return null;
  const rest = sessionId.slice(SHARED_MACHINE_PREFIX.length);
  const joinId = rest.slice(0, 16);
  if (!HEX16.test(joinId) || rest.charAt(16) !== ':') return null;
  const ownerId = rest.slice(17);
  return ownerId.length === 0 ? null : { joinId, ownerId };
}

/** The tab's folder token for a join: `<name> on <From>`, never a path. */
export function folderTokenOf(name: string, from: string): string {
  return `${name} on ${from}`;
}

/** A join's badge colour, chosen from its id so it never moves. */
export function sharedColorOf(joinId: string): MachineColor {
  const n = Number.parseInt(joinId.slice(0, 8), 16);
  return MACHINE_COLORS[Number.isFinite(n) ? n % MACHINE_COLORS.length : 0] ?? 'blue';
}

// ---------------------------------------------------------------------------
// The owner's word, mapped back
// ---------------------------------------------------------------------------

/**
 * A row's status as main's own: the dot and the word the owner's door drew
 * (`statusVisual` in `src/shared/status-words.ts`, read backwards). A waiting
 * row is waiting whatever else it says; a word this table does not know reads
 * as `unknown`, which draws "unreachable" rather than a guess.
 */
export function sharedStatusOf(row: Pick<PocketSessionsRow, 'statusDot' | 'statusTitle' | 'waiting'>): {
  status: SessionStatus;
  exitCode?: number;
  exitSignal?: string;
} {
  if (row.waiting) return { status: 'needs_input' };
  const title = row.statusTitle;
  switch (row.statusDot) {
    case 'working':
      return { status: 'running' };
    case 'attention':
      return { status: 'needs_input' };
    case 'idle':
      return title === 'Idle' ? { status: 'idle' } : { status: 'restorable' };
    case 'ended':
      return title === 'Ended' ? { status: 'exited' } : { status: 'unknown' };
    case 'failed': {
      const exit = /^Failed \(exit (-?[0-9]{1,4})\)$/.exec(title);
      if (exit !== null) return { status: 'exited', exitCode: Number(exit[1]) };
      const signal = /killed \(SIG([A-Z0-9]{1,16})\)$/i.exec(title);
      if (signal !== null) return { status: 'exited', exitSignal: (signal[1] ?? '').toLowerCase() };
      return { status: 'exited' };
    }
    default:
      return { status: 'unknown' };
  }
}

// ---------------------------------------------------------------------------
// The state
// ---------------------------------------------------------------------------

/**
 * One row of an open join's list, as kept (D4, D7): the owner's own id, the
 * name held by the one name rule (else its last good name, else `A session`),
 * and the three fields `sharedStatusOf` reads as keys into main's own table.
 * Nothing else of the door's row is kept: its question and its status title
 * reach no window.
 */
interface SharedRow {
  readonly sessionId: string;
  readonly name: string;
  readonly statusDot: string;
  readonly statusTitle: string;
  readonly waiting: boolean;
  /** PHASE 380 (D12): the agent the row is drawn as, {@link sharedAgentOf}'s answer. */
  readonly agent: string;
}

/** What one open join's last list said. */
interface Listed {
  readonly rows: readonly SharedRow[];
  /** The answer's first group label held by the one name rule, or null when it did not pass (D3). */
  readonly label: string | null;
  readonly level: SharedLevel | null;
  readonly answering: boolean;
  /** How long the next read waits. */
  readonly wait: number;
}

interface Attempt {
  readonly handle: string;
  step: SharedJoinStep;
  since: number;
  refusal: string | null;
  stopped: boolean;
  endedAt: number | null;
  readonly done: Promise<SharedJoinProgress>;
}

/** What the service is handed; production passes the defaults. */
export interface SharedProjectsDeps {
  now(): number;
  /** The environment the harness dial is read from (D33). */
  env(): NodeJS.ProcessEnv;
  /** This Mac's own door's public name, or null (D28's self-join refusal). */
  ownPublicName(): string | null;
  /** The label this Mac sends. */
  label(): string;
  /** The joins file. */
  readStore(): { store: SharedStore; sealKnown: boolean };
  writeStore(store: SharedStore): boolean;
  /** A client for one join. */
  clientOf(join: ShareClientJoin): ShareClient;
  /** Join's one presentation. */
  present: typeof presentToDoor;
  /**
   * Phase 379: the setup's start for an Orchestrator join just stored
   * (`./setup.ts` `beginSetup`, handed in by `installMainCapabilities`, never
   * imported here, so the two modules make no cycle). Called once, after the
   * record holds the block.
   */
  beginSetup(joinId: string): void;
  /**
   * Phase 379.2 (build/p3792/SPEC.md D1): Open on an Orchestrator join, with
   * its own id, handed on as its setup's start is (`./setup.ts`
   * `openOrchestratorProject`, then the main window raised, composed by
   * `installMainCapabilities`, never imported here). This module writes
   * nothing and tells no listener for it: an Orchestrator join has no tab.
   */
  openOrchestrator(joinId: string): void;
  /** Phase 379: this Mac's home, under which an Orchestrator join's clone is named (D18). */
  home(): string;
  /** Phase 379: whether anything, a link included, is at a path (D18's free folder). */
  taken(path: string): boolean;
  /**
   * Phase 383 (build/p383/SPEC.md D9, D16): the folder (or fresh copy) the
   * person chose on the join sheet for the link a Join claimed, taken out of
   * where it was held beside the link (`./copies.ts`, composed by
   * `installMainCapabilities`, never imported here), or null. Asked once, as
   * the join's first hold writes the block, which then carries it.
   */
  takeCopyChoice(handle: string): SharedCopyChoice | null;
}

const DEFAULT_DEPS: SharedProjectsDeps = {
  now: () => Date.now(),
  env: () => process.env,
  ownPublicName: () => null,
  label: () => labelOfThisMac(),
  readStore: () => readSharedStore(),
  writeStore: (next) => writeSharedStore(next),
  // The client dials as the service's own environment says (D33) and signs
  // with its clock, so a harness that hands either in hands it to both.
  clientOf: (join) => new ShareClient(join, { env: deps.env(), now: () => deps.now() }),
  present: presentToDoor,
  beginSetup: () => undefined,
  openOrchestrator: () => undefined,
  home: () => homedir(),
  taken: (path) => pathTaken(path),
  takeCopyChoice: () => null
};

let deps: SharedProjectsDeps = DEFAULT_DEPS;
let store: SharedStore = EMPTY_SHARED_STORE;
/** Whether the joins file has been read with the keystore answering. Until then it is read again on demand. */
let storeKnown = false;
let started = false;
const clients = new Map<string, ShareClient>();
const listed = new Map<string, Listed>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
const reading = new Set<string>();
const firstSeen = new Map<string, number>();
/**
 * The last name the one name rule passed for each shared session this run, by
 * its shared id (D4): what a row reads as when the door's next name for it
 * does not pass. Pruned with the row, as `firstSeen` is; a relaunch starts
 * with none.
 */
const lastGoodNames = new Map<string, string>();
const attempts = new Map<string, Attempt>();
const changeListeners = new Set<() => void>();
const joinsListeners = new Set<(joins: SharedJoin[]) => void>();
// Phase 379.
/** Each client's hold watch, so a join's dots go hollow when its holds stop answering (D17). */
const holdOffs = new Map<string, () => void>();
/** The list read in flight per join, so a refresh asked while one runs reads once more after it. */
const readsInFlight = new Map<string, Promise<void>>();
const leftListeners = new Set<(joinId: string) => void>();
/**
 * PHASE 382 (build/p382/SPEC.md D19, D24): what each Sessions join's owner
 * said of its files, IN MEMORY ONLY, never written to the joins store: `files`
 * once the owner's door answered the files probe, and `revision`, which moves
 * by one each time the owner's working changes moved while the tab was open.
 * Set only through {@link setJoinFiles}, by `./files.ts`; forgotten with the
 * join's lines.
 */
const filesOf = new Map<string, { files: boolean; revision: number }>();

/** The way back's sessions on his Mac (D31), handed in once by `installMainCapabilities`. */
export interface WaybackSessionsSource {
  /** Every way-back session, `share:<16 hex of the device>:<id>`, as the way back's client lists them. */
  sessions(): Session[];
  /** The client and the second Mac's own id a way-back session is read and written through, or null. */
  targetOf(id: string): { client: ShareClientLike; ownerId: string } | null;
  /** Optional: told when its list moves, so the core broadcasts it. */
  onChanged?(cb: () => void): () => void;
}

let wayback: WaybackSessionsSource | null = null;
let waybackOff: (() => void) | null = null;

function notifySessions(): void {
  for (const cb of [...changeListeners]) {
    try {
      cb();
    } catch {
      sharingLog.warn('a listener of the shared sessions failed');
    }
  }
}

function notifyJoins(): void {
  const joins = sharedJoins();
  for (const cb of [...joinsListeners]) {
    try {
      cb(joins);
    } catch {
      sharingLog.warn('a listener of the joins failed');
    }
  }
}

/** Main's list moves when a shared session appears, goes, or changes: the core broadcasts on this. */
export function onSharedSessionsChanged(cb: () => void): () => void {
  changeListeners.add(cb);
  return () => changeListeners.delete(cb);
}

/** This Mac's joins moved: a join made, opened, closed or left, or its name, level or answering changed. */
export function onSharedJoinsChanged(cb: (joins: SharedJoin[]) => void): () => void {
  joinsListeners.add(cb);
  return () => joinsListeners.delete(cb);
}

/**
 * Phase 379: a join was LEFT (its keys deleted). What else a Leave must forget
 * is told here, by its join id (16 hex): the builder keys his Mac sent to it
 * (D26, `./keys.ts` `forgetJoinKeys`), its setup, its coordinator.
 */
export function onSharedJoinLeft(cb: (joinId: string) => void): () => void {
  leftListeners.add(cb);
  return () => leftListeners.delete(cb);
}

/** Phase 379: tell the core a shared session moved that no join's read saw (the way back's list, D31). */
export function notifySharedSessionsChanged(): void {
  notifySessions();
}

function joinOf(joinId: string): SharedJoinRecord | null {
  return store.joins.find((j) => j.id === joinId) ?? null;
}

/** Phase 379: an Orchestrator join is one whose record holds the block (D18). */
function isOrchestrator(j: SharedJoinRecord): j is SharedJoinRecord & { orchestrator: SharedOrchestratorRecord } {
  return j.orchestrator !== undefined;
}

/** Whether a join's list is read and its sessions listed: an open tab, or an Orchestrator join, which has none (D15). */
function listsNow(j: SharedJoinRecord): boolean {
  return j.open || isOrchestrator(j);
}

/** A join's own id from either spelling a caller holds: 16 hex, or the project's `share:<16 hex>`. */
function joinIdOfAny(id: string): string | null {
  return typeof id === 'string' && HEX16.test(id) ? id : joinIdOfMachine(id);
}

/** Replace the store; false when it could not be written, and then nothing moved. */
function commit(next: SharedStore): boolean {
  if (!deps.writeStore(next)) return false;
  store = next;
  return true;
}

function withJoin(joinId: string, change: (j: SharedJoinRecord) => SharedJoinRecord | null): boolean {
  // Phase 379: the file is read again first, so a row another module wrote
  // since through the store's own writer is never undone by this copy.
  const latest = deps.readStore();
  if (latest.sealKnown) store = latest.store;
  const joins: SharedJoinRecord[] = [];
  let found = false;
  for (const j of store.joins) {
    if (j.id !== joinId) {
      joins.push(j);
      continue;
    }
    found = true;
    const changed = change(j);
    if (changed !== null) joins.push(changed);
  }
  return found && commit({ joins });
}

// ---------------------------------------------------------------------------
// Reading an open join's list
// ---------------------------------------------------------------------------

function clientFor(join: SharedJoinRecord): ShareClient {
  let client = clients.get(join.id);
  if (client === undefined) {
    client = deps.clientOf({
      door: { host: join.host, port: join.port, fp: join.fp, dk: join.dk, dx: join.dx },
      device: join.device,
      from: join.from
    });
    clients.set(join.id, client);
    // Phase 379 (D17): an Orchestrator join's dots follow its holds. A
    // Sessions join's client never asks one, so it never says anything here.
    const id = join.id;
    if (typeof client.onHoldState === 'function') {
      holdOffs.set(
        id,
        client.onHoldState(() => {
          const now = joinOf(id);
          if (now === null || !isOrchestrator(now)) return;
          notifySessions();
          notifyJoins();
        })
      );
    }
  }
  return client;
}

/** Phase 379 (D17): whether an Orchestrator join's holds answer; null for a Sessions join or before any hold. */
function holdAnswersFor(join: SharedJoinRecord): boolean | null {
  if (!isOrchestrator(join)) return null;
  const client = clients.get(join.id);
  return typeof client?.holdAnswering === 'function' ? client.holdAnswering() : null;
}

/** A fingerprint of what a list draws, so an unchanged read broadcasts nothing. */
function drawnOf(l: Listed | undefined): string {
  if (l === undefined) return '';
  return JSON.stringify([
    l.answering,
    l.level,
    l.label,
    l.rows.map((r) => [r.sessionId, r.name, r.statusDot, r.statusTitle, r.waiting, r.agent])
  ]);
}

/**
 * PHASE 380 (build/p380/SPEC.md D12): the agent a shared row is drawn as. The
 * one reader of a row's `agent`. Absent (`undefined`) is Claude Code's, which an
 * owner on 0.121.0 or older sends, whose scope is Claude Code's alone; a string
 * that is one of THIS Mac's compiled launchable ids is itself; anything else (an
 * unknown id, `shell`, `*`, a number, an object, a long string) is `shell`, a
 * plain shell. Never the door's raw value.
 */
export function sharedAgentOf(raw: unknown): string {
  if (raw === undefined) return 'claude';
  return typeof raw === 'string' && LAUNCHABLE_AGENT_IDS.includes(raw as LaunchableAgentId) ? raw : 'shell';
}

/**
 * THE ROWS OF ONE ANSWER, AS KEPT (D4, D7). Each name is read as `unknown`,
 * because the client no longer judges it, and held by the one name rule; one
 * that does not pass reads as the last name held for that session this run,
 * else `A session`. Every row the door listed stays listed.
 */
function heldRowsOf(joinId: string, rows: readonly PocketSessionsRow[]): SharedRow[] {
  return rows.map((row): SharedRow => {
    const id = sharedSessionIdOf(joinId, row.sessionId);
    const name = sharedNameOf(row.name as unknown);
    if (name !== null) lastGoodNames.set(id, name);
    return {
      sessionId: row.sessionId,
      name: name ?? lastGoodNames.get(id) ?? SHARE_SESSION_NAME_FALLBACK,
      statusDot: row.statusDot,
      statusTitle: row.statusTitle,
      waiting: row.waiting,
      // PHASE 380 (D12): read as `unknown`, held to this Mac's own registry.
      agent: sharedAgentOf(row.agent as unknown)
    };
  });
}

/** Read one open join's list once (or an Orchestrator join's, which has no tab), keep what it says, and say so if anything moved. */
async function readList(joinId: string): Promise<void> {
  const join = joinOf(joinId);
  if (join === null || !listsNow(join) || reading.has(joinId)) return;
  reading.add(joinId);
  try {
    const answer = await clientFor(join).sessions();
    // The tab may have closed, or the join been left, while the read waited.
    const still = joinOf(joinId);
    if (still === null || !listsNow(still)) return;
    const before = listed.get(joinId);
    const next: Listed =
      answer === null
        ? {
            rows: before?.rows ?? [],
            label: before?.label ?? null,
            level: before?.level ?? null,
            answering: false,
            wait: Math.min(SHARE_LIST_QUIET_MS, (before?.wait ?? SHARE_LIST_EVERY_MS) * 2)
          }
        : {
            rows: heldRowsOf(joinId, answer.rows),
            label: sharedNameOf(answer.groups[0]?.label as unknown),
            level: answer.level ?? null,
            answering: true,
            wait: SHARE_LIST_EVERY_MS
          };
    listed.set(joinId, next);
    // The project's name follows the owner's own label once it answers (D30),
    // held by the one name rule: a label that does not pass leaves the name it
    // had, and the joins file is written only when the held label differs
    // from the name stored, so it is written once and never on every read (D3).
    const label = next.label;
    if (label !== null && label !== still.name) withJoin(joinId, (j) => ({ ...j, name: label }));
    if (drawnOf(before) !== drawnOf(next)) {
      notifySessions();
      notifyJoins();
    }
  } finally {
    reading.delete(joinId);
  }
}

/** One read of a join's list, shared by every caller while it runs (Phase 379: a refresh joins the read in flight). */
function readListOnce(joinId: string): Promise<void> {
  const prior = readsInFlight.get(joinId);
  if (prior !== undefined) return prior;
  const run = readList(joinId).finally(() => {
    readsInFlight.delete(joinId);
  });
  readsInFlight.set(joinId, run);
  return run;
}

/**
 * When a join's list is read next, or null for never by a timer. An open
 * Sessions join's every {@link SHARE_LIST_EVERY_MS} (later while it does not
 * answer), as Phase 378 reads it; an Orchestrator join's only after a read
 * that did not answer, later and later, because otherwise its hold says when
 * (D14); a closed tab's never.
 */
function nextReadOf(join: SharedJoinRecord): number | null {
  const l = listed.get(join.id);
  if (isOrchestrator(join)) return l !== undefined && !l.answering ? l.wait : null;
  return join.open ? (l?.wait ?? SHARE_LIST_EVERY_MS) : null;
}

function schedule(joinId: string, ms: number): void {
  const prior = timers.get(joinId);
  if (prior !== undefined) clearTimeout(prior);
  const timer = setTimeout(() => {
    timers.delete(joinId);
    void readListOnce(joinId).finally(() => {
      const join = joinOf(joinId);
      const next = join === null ? null : nextReadOf(join);
      if (started && next !== null) schedule(joinId, next);
    });
  }, ms);
  timer.unref?.();
  timers.set(joinId, timer);
}

/** Stop asking about one join and close its lines. */
function quiet(joinId: string): void {
  const timer = timers.get(joinId);
  if (timer !== undefined) clearTimeout(timer);
  timers.delete(joinId);
  holdOffs.get(joinId)?.();
  holdOffs.delete(joinId);
  clients.get(joinId)?.close();
  clients.delete(joinId);
  listed.delete(joinId);
  filesOf.delete(joinId);
}

/**
 * Read one join's list NOW (Phase 379, §7.5): what an Orchestrator join's
 * hold asks for when it says the list revision moved (D14). A read already
 * in flight began before that move, so it is read once more after it; two
 * refreshes asked meanwhile share that one read. An Orchestrator join whose
 * read did not answer asks again later and later until one does; one that
 * answered waits for its hold again. Resolves once the read ended.
 */
export async function refreshJoinList(joinId: string): Promise<void> {
  ensureStore();
  const id = joinIdOfAny(joinId);
  if (id === null || joinOf(id) === null) return;
  const prior = readsInFlight.get(id);
  if (prior !== undefined) await prior;
  await readListOnce(id);
  const join = joinOf(id);
  if (join === null || !isOrchestrator(join)) return;
  const next = nextReadOf(join);
  if (next === null) {
    const timer = timers.get(id);
    if (timer !== undefined) clearTimeout(timer);
    timers.delete(id);
  } else if (started && !timers.has(id)) {
    schedule(id, next);
  }
}

// ---------------------------------------------------------------------------
// The lifecycle
// ---------------------------------------------------------------------------

/**
 * Read the joins file and start asking about every open join. Called once from
 * `installMainCapabilities`; a read the keystore could not answer yet is asked
 * again on the next call that needs it, never remembered as "no joins".
 */
export function startSharedProjects(next: Partial<SharedProjectsDeps> = {}): void {
  deps = { ...DEFAULT_DEPS, ...next };
  started = true;
  ensureStore();
}

/**
 * Read the joins file when it has not been read with the keystore answering.
 * Once it has, this costs one boolean; until then a keystore that cannot be
 * asked yet answers "nothing known" and the next caller asks again, so a join
 * is never forgotten for the whole run because the first read came too early.
 */
function ensureStore(): void {
  if (storeKnown || !started) return;
  const read = deps.readStore();
  if (!read.sealKnown) return;
  store = read.store;
  storeKnown = true;
  // An Orchestrator join's list waits for its hold to say it moved (D14).
  for (const join of store.joins) if (join.open && !isOrchestrator(join)) schedule(join.id, 0);
  if (store.joins.length > 0) {
    notifySessions();
    notifyJoins();
  }
}

/** Stop every read, every Join and every line. The quit's, and the tests'. */
export function disposeSharedProjects(): void {
  started = false;
  for (const id of [...timers.keys()]) quiet(id);
  for (const id of [...clients.keys()]) quiet(id);
  for (const a of attempts.values()) a.stopped = true;
}

/** Tests only: forget everything, as a fresh process would. */
export function resetSharedProjectsForTests(): void {
  disposeSharedProjects();
  attempts.clear();
  firstSeen.clear();
  lastGoodNames.clear();
  changeListeners.clear();
  joinsListeners.clear();
  leftListeners.clear();
  readsInFlight.clear();
  setWaybackSessions(null);
  store = EMPTY_SHARED_STORE;
  storeKnown = false;
  deps = DEFAULT_DEPS;
}

// ---------------------------------------------------------------------------
// What main's lists merge
// ---------------------------------------------------------------------------

/** Every open join as a project tab with no folder (D30). An Orchestrator join has no tab (Phase 379, D15). */
export function sharedProjects(): Project[] {
  ensureStore();
  return store.joins
    .filter((j) => j.open && !isOrchestrator(j))
    .map((j) => ({ id: sharedMachineIdOf(j.id), path: j.folder, name: j.name, machineId: sharedMachineIdOf(j.id) }));
}

/**
 * Every session of every open join, as its owner's door last listed it (D30);
 * an Orchestrator join's always, each carrying `machine.shared.team`, this
 * Mac's folder of the project (Phase 379, D15); and on his Mac the way back's
 * (D31), as its client lists them.
 */
export function sharedSessions(): Session[] {
  const kept = new Set<string>();
  const out = joinRowsOf(kept);
  for (const id of [...firstSeen.keys()]) if (!kept.has(id)) firstSeen.delete(id);
  for (const id of [...lastGoodNames.keys()]) if (!kept.has(id)) lastGoodNames.delete(id);
  return [...out, ...waybackSessions()];
}

/**
 * The rows of every join this Mac lists NOW, as main's merge draws them (the
 * first half of {@link sharedSessions}, factored in Phase 381 so the phone and
 * the window read one loop). Each id it lists is added to `kept`. It prunes
 * nothing: {@link sharedSessions}, which the core's merge calls, alone does.
 */
function joinRowsOf(kept: Set<string>): Session[] {
  const out: Session[] = [];
  for (const join of store.joins) {
    if (!listsNow(join)) continue;
    const l = listed.get(join.id);
    if (l === undefined) continue;
    const machineId = sharedMachineIdOf(join.id);
    // D17: an Orchestrator join answers while its list AND its holds answer.
    const answering = l.answering && holdAnswersFor(join) !== false;
    const shared = isOrchestrator(join) ? { level: l.level, team: join.orchestrator.clone } : { level: l.level };
    for (const row of l.rows) {
      const id = sharedSessionIdOf(join.id, row.sessionId);
      kept.add(id);
      let seen = firstSeen.get(id);
      if (seen === undefined) {
        seen = deps.now();
        firstSeen.set(id, seen);
      }
      out.push({
        id,
        // Held when the list was read (D4): never the door's own spelling.
        name: row.name,
        tmuxName: '',
        projectPath: join.folder,
        cwd: join.folder,
        // PHASE 380 (D12): the row's held agent, `claude` from an older owner.
        agent: row.agent as AgentKind,
        ...sharedStatusOf(row),
        createdAt: seen,
        machine: {
          id: machineId,
          label: join.from,
          color: sharedColorOf(join.id),
          answering,
          canRestore: false,
          restoreReason: null,
          shared
        },
        // Its record is on the owner's Mac, never looked for here.
        recordAbsence: 'remote'
      });
    }
  }
  return out;
}

/** The way back's sessions (D31), or none: a source that throws lists nothing rather than stopping main's list. */
function waybackSessions(): Session[] {
  if (wayback === null) return [];
  try {
    return wayback.sessions();
  } catch {
    sharingLog.warn('the way back could not list its sessions');
    return [];
  }
}

/**
 * Phase 379 (D31, §7.5): hand the way back's sessions to the merge, once, from
 * `installMainCapabilities` (null takes them out). Its sessions join
 * {@link sharedSessions} and its targets {@link sharedTargetOf}, after this
 * Mac's joins; its `onChanged`, when it has one, makes the core broadcast.
 */
export function setWaybackSessions(source: WaybackSessionsSource | null): void {
  waybackOff?.();
  waybackOff = null;
  wayback = source;
  if (source !== null && typeof source.onChanged === 'function') waybackOff = source.onChanged(() => notifySessions());
  notifySessions();
}

/**
 * THIS MAC'S OWN SESSIONS, without the ones it joined (D30). A session of a
 * project this Mac joined is in the core's list for the window and nowhere a
 * door, a login or a phone reads: it runs on its owner's Mac, under his sign
 * in, and his door allowed THIS Mac to read it, not this Mac's phone.
 */
export function ownSessionsOf<T extends Pick<Session, 'id'>>(list: readonly T[]): T[] {
  return list.filter((s) => !isSharedSessionId(s.id));
}

/** This Mac's own projects, without the tabs of the projects it joined. */
export function ownProjectsOf<T extends Pick<Project, 'machineId'>>(list: readonly T[]): T[] {
  return list.filter((p) => !isSharedMachineId(p.machineId));
}

/**
 * The door's facts over this Mac's own sessions and projects alone, every
 * other member its own: so neither a route, an alert nor the phone's start
 * ever names a session or a project this Mac joined.
 */
export function withoutSharedFacts<F extends { sessions(): readonly Session[]; projects(): readonly Project[] }>(facts: F): F {
  return {
    ...facts,
    sessions: () => ownSessionsOf(facts.sessions()),
    projects: () => ownProjectsOf(facts.projects())
  };
}

/** The same, for a core the phone's start reads: its lists this Mac's own, its create passed through. */
export function withoutSharedCore<C extends { listSessions(): Session[]; listProjects(): Project[]; createSession(input: CreateSessionInput): Promise<Session> }>(
  core: C | null
): { listProjects(): Project[]; listSessions(): Session[]; createSession(input: CreateSessionInput): Promise<Session> } | null {
  if (core === null) return null;
  return {
    listProjects: () => ownProjectsOf(core.listProjects()),
    listSessions: () => ownSessionsOf(core.listSessions()),
    createSession: (input) => core.createSession(input)
  };
}

/** This Mac's joins, as Settings and the tab draw them. Phase 379: each says its flavor, and an Orchestrator join what it gives (D29). */
export function sharedJoins(): SharedJoin[] {
  ensureStore();
  return store.joins.map((j) => {
    const l = listed.get(j.id);
    const flavor: SharedFlavor = isOrchestrator(j) ? 'orchestrator' : 'sessions';
    return {
      id: sharedMachineIdOf(j.id),
      name: j.name,
      folder: j.folder,
      from: j.from,
      open: j.open,
      answering: (l?.answering ?? false) && holdAnswersFor(j) !== false,
      level: l?.level ?? null,
      flavor,
      give: isOrchestrator(j) ? j.orchestrator.give : null,
      // PHASE 382 (D19, D24): in memory only, and only once the owner said so.
      ...filesFieldsOf(j)
    };
  });
}

/** PHASE 382 (D19): a Sessions join's in-memory files fields, or none: never an Orchestrator join's. */
function filesFieldsOf(j: SharedJoinRecord): { files?: true; filesRevision?: number } {
  const known = filesOf.get(j.id);
  if (known === undefined || !known.files || isOrchestrator(j)) return {};
  return known.revision > 0 ? { files: true, filesRevision: known.revision } : { files: true };
}

/**
 * PHASE 382 (build/p382/SPEC.md D19, D24): THE ONE SETTER of a Sessions join's
 * files fields, asked by `./files.ts` alone. `files` sets whether the owner's
 * door answered the files probe; `moved` adds one to the revision. Nothing is
 * written to the joins store; the joins are pushed only when a field moved.
 * Answers false for a join that is not an open Sessions join.
 */
export function setJoinFiles(joinId: string, change: { files?: boolean; moved?: true }): boolean {
  const join = joinOf(joinId);
  if (join === null || isOrchestrator(join)) return false;
  const before = filesOf.get(joinId) ?? { files: false, revision: 0 };
  const files = change.files ?? before.files;
  const revision = change.moved === true && files ? before.revision + 1 : before.revision;
  if (files === before.files && revision === before.revision) return true;
  filesOf.set(joinId, { files, revision });
  notifyJoins();
  return true;
}

/**
 * PHASE 382 (D19 to D24): what `./files.ts` reads of ONE Sessions join, or
 * null for any other: its folder token (the tab's root), the owner's Mac as
 * the link named it, whether its tab is open and its list answers, whether the
 * owner said it carries files, and its client, the join's own line to the
 * owner's door. Never an Orchestrator join (it has its own copy).
 */
export function sessionsJoinForFiles(joinId: string): {
  readonly folder: string;
  readonly from: string;
  readonly open: boolean;
  readonly answering: boolean;
  readonly files: boolean;
  readonly client: ShareClient;
} | null {
  ensureStore();
  const join = joinOf(joinId);
  if (join === null || isOrchestrator(join) || !join.open) return null;
  return {
    folder: join.folder,
    from: join.from,
    open: join.open,
    answering: listed.get(joinId)?.answering ?? false,
    files: filesOf.get(joinId)?.files ?? false,
    client: clientFor(join)
  };
}

/**
 * The client and the owner's own id a shared session is read and written
 * through, or null: a session of this Mac's joins (an open tab's, or an
 * Orchestrator join's, which has none), else, on his Mac, the way back's
 * (Phase 379, D31), so one pane draws both directions.
 */
export function sharedTargetOf(sessionId: string): { client: ShareClientLike; ownerId: string } | null {
  const parts = sharedSessionPartsOf(sessionId);
  if (parts === null) return null;
  const join = joinOf(parts.joinId);
  if (join !== null) return listsNow(join) ? { client: clientFor(join), ownerId: parts.ownerId } : null;
  if (wayback === null) return null;
  try {
    return wayback.targetOf(sessionId);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Phase 381: what this Mac's PHONE is shown of its joins (build/p381/SPEC.md D5, D10)
// ---------------------------------------------------------------------------

/**
 * PHASE 381 (D5): the rows of every join this Mac lists NOW (an open Sessions
 * join's, an Orchestrator join's), exactly the window's, and NEVER the way
 * back's: the way back is not a join, and his phone is not shown it (§15 Q2).
 * Read by `./phone-shares.ts` alone. Prunes nothing.
 */
export function joinSessionsForPhone(): Session[] {
  ensureStore();
  return joinRowsOf(new Set<string>());
}

/**
 * PHASE 381 (D5): one project row per join this Mac lists now, its machine
 * the join's own `share:<16 hex>`, its path the join's folder token and its
 * name the owner's project name as held. An Orchestrator join has no tab, so
 * its rows group under this row's name rather than the folder token (§15 Q6).
 * Read by `./phone-shares.ts` alone.
 */
export function joinProjectsForPhone(): Project[] {
  ensureStore();
  return store.joins
    .filter((j) => listsNow(j))
    .map((j) => ({ id: sharedMachineIdOf(j.id), path: j.folder, name: j.name, machineId: sharedMachineIdOf(j.id) }));
}

/**
 * PHASE 381 (D10): THE ONE RESOLVER a phone's relay asks, joins only. The id
 * parsed, its join found by its hex, the join listing now, and the owner's id
 * IN THAT JOIN'S CURRENT LIST; else null, which the relay answers as an id
 * nobody has. Never the way back. The level is the one the owner's last list
 * said, `read` when it said none (the narrower). Asked as each relay begins and
 * again right before every client call.
 */
export function joinTargetForPhone(sessionId: string): PhoneShareTarget | null {
  const parts = sharedSessionPartsOf(sessionId);
  if (parts === null) return null;
  const join = joinOf(parts.joinId);
  if (join === null || !listsNow(join)) return null;
  const l = listed.get(join.id);
  if (l === undefined || !l.rows.some((r) => r.sessionId === parts.ownerId)) return null;
  return { client: clientFor(join), ownerId: parts.ownerId, level: l.level ?? 'read', from: join.from };
}

// ---------------------------------------------------------------------------
// Phase 379: an Orchestrator join's record and client (§7.5)
// ---------------------------------------------------------------------------

/**
 * The client of an ORCHESTRATOR join (16 hex, or its `share:` project id), the
 * one the coordinator holds, pulls, proposes and answers through; null for
 * any other join. A Sessions join, and a join whose link had no `m`, has none
 * here, so nothing can ever ask a hold for it (D18, row K10).
 */
export function clientForJoin(joinId: string): ShareClient | null {
  ensureStore();
  const id = joinIdOfAny(joinId);
  const join = id === null ? null : joinOf(id);
  return join !== null && isOrchestrator(join) ? clientFor(join) : null;
}

/** One Orchestrator join and its block, or null. */
export function orchestratorJoinOf(joinId: string): { join: SharedJoinRecord; orchestrator: SharedOrchestratorRecord } | null {
  ensureStore();
  const id = joinIdOfAny(joinId);
  const join = id === null ? null : joinOf(id);
  return join !== null && isOrchestrator(join) ? { join, orchestrator: join.orchestrator } : null;
}

/** Every Orchestrator join and its block: what the coordinator, the setup and the way back start from. */
export function orchestratorJoins(): { join: SharedJoinRecord; orchestrator: SharedOrchestratorRecord }[] {
  ensureStore();
  return store.joins.filter(isOrchestrator).map((join) => ({ join, orchestrator: join.orchestrator }));
}

/**
 * Change one Orchestrator join's block (its setup rows, its clone once the
 * setup adopted one, what it gives, the keys generation it holds) through the
 * sealed store, the file read again first. The block the change answers is
 * held to the store's own reader before anything is written: one that would
 * not read back whole is never written, and false is answered. A join without
 * the block is never given one here: only the join's first hold does that.
 */
export function updateOrchestratorJoin(joinId: string, change: (o: SharedOrchestratorRecord) => SharedOrchestratorRecord): boolean {
  ensureStore();
  const id = joinIdOfAny(joinId);
  if (id === null) return false;
  const latest = deps.readStore();
  if (latest.sealKnown) store = latest.store;
  const join = joinOf(id);
  if (join === null || !isOrchestrator(join)) return false;
  const next = sharedOrchestratorOf(change(join.orchestrator));
  if (next === null) return false;
  const drawn = JSON.stringify(sharedJoins());
  if (!withJoin(id, (j) => (isOrchestrator(j) ? { ...j, orchestrator: next } : j))) return false;
  if (JSON.stringify(sharedJoins()) !== drawn) notifyJoins();
  // Its sessions' `team` moves only with the clone (D15).
  if (next.clone !== join.orchestrator.clone) notifySessions();
  return true;
}

/** The name the list holds for a shared session (D4), or null when the list lists none. */
function listedNameOf(sessionId: string): string | null {
  const parts = sharedSessionPartsOf(sessionId);
  if (parts === null) return null;
  return listed.get(parts.joinId)?.rows.find((r) => r.sessionId === parts.ownerId)?.name ?? null;
}

/**
 * THE SESSION PAGE AS THE WINDOW IS HANDED IT (D5): the window's own id, the
 * page's name held by the one name rule (else the list's held name for that
 * session, else `A session`), the door's `at` when it is a finite number (else
 * 0), and, when the door sent one, a NEW reply offer of exactly its question,
 * mark and pressable markers (the shapes the client held, copied, because a
 * press echoes them byte for byte), whether a message may go, and no command.
 * Every other field of the door's page is dropped here, in main, so a reload
 * or a second window never sees it: the pane reads the offer alone.
 */
export function sharedPageOf(sessionId: string, answer: PocketSessionAnswer): SharedSessionPage {
  const page = answer.session;
  const name = sharedNameOf(page.name as unknown) ?? listedNameOf(sessionId) ?? SHARE_SESSION_NAME_FALLBACK;
  const offered = page.reply;
  const reply: SharedReplyOffer | undefined =
    offered === undefined
      ? undefined
      : { question: offered.question, mark: offered.mark, pressable: [...offered.pressable], command: null, canSay: offered.canSay };
  const at = typeof answer.at === 'number' && Number.isFinite(answer.at) ? answer.at : 0;
  return { session: reply === undefined ? { sessionId, name } : { sessionId, name, reply }, at };
}

// ---------------------------------------------------------------------------
// Open, close, leave
// ---------------------------------------------------------------------------

/**
 * Close a joined project's tab (the core's `removeProject`): the join is kept and nothing is asked of it.
 * An Orchestrator join has no tab to close, so nothing moves for it (Phase 379, D15).
 */
export function closeSharedProject(id: string): boolean {
  const joinId = joinIdOfMachine(id);
  const join = joinId === null ? null : joinOf(joinId);
  if (joinId === null || join === null || isOrchestrator(join)) return false;
  quiet(joinId);
  withJoin(joinId, (j) => ({ ...j, open: false }));
  notifySessions();
  notifyJoins();
  return true;
}

/**
 * Open a joined project's tab again. It asks the owner's door for the list at once. An Orchestrator join has no tab
 * (Phase 379): since Phase 379.2 (build/p3792/SPEC.md D1) its Open is handed to the seam it was given, once, and
 * nothing is written, scheduled or told here for it.
 */
export function openSharedProject(id: string): void {
  ensureStore();
  const joinId = joinIdOfMachine(id);
  if (joinId === null) return;
  const join = joinOf(joinId);
  if (join === null) return;
  if (isOrchestrator(join)) {
    try {
      deps.openOrchestrator(joinId);
    } catch {
      sharingLog.warn('an orchestrator project did not open');
    }
    return;
  }
  if (!join.open && !withJoin(joinId, (j) => ({ ...j, open: true }))) return;
  if (started) schedule(joinId, 0);
  notifySessions();
  notifyJoins();
}

/**
 * Leave: this Mac's keys for the join are deleted. His Mac lists it until he removes it (stated, D30).
 * Phase 379: what else a Leave forgets (the keys his Mac sent to it, D26) is told through {@link onSharedJoinLeft}.
 */
export function leaveSharedProject(id: string): SharedJoin[] {
  const joinId = joinIdOfMachine(id);
  if (joinId !== null && joinOf(joinId) !== null) {
    quiet(joinId);
    if (withJoin(joinId, () => null)) {
      sharingLog.info('left a shared project');
      for (const cb of [...leftListeners]) {
        try {
          cb(joinId);
        } catch {
          sharingLog.warn('a listener of a left join failed');
        }
      }
    }
    notifySessions();
    notifyJoins();
  }
  return sharedJoins();
}

// ---------------------------------------------------------------------------
// Join
// ---------------------------------------------------------------------------

function progressOf(a: Attempt): SharedJoinProgress {
  return { handle: a.handle, step: a.step, since: a.since, refusal: a.refusal };
}

function ended(step: SharedJoinStep): boolean {
  return step === 'done' || step === 'refused' || step === 'stopped';
}

function pruneAttempts(): void {
  const now = deps.now();
  for (const [handle, a] of attempts) {
    if (a.endedAt !== null && now - a.endedAt > SHARE_ATTEMPT_KEEP_MS) attempts.delete(handle);
  }
}

/** Wait `ms`, or less when the attempt is stopped. */
function pause(ms: number, a: { stopped: boolean }): Promise<void> {
  return new Promise((resolve) => {
    const started_ = Date.now();
    const tick = (): void => {
      if (a.stopped || Date.now() - started_ >= ms) {
        resolve();
        return;
      }
      setTimeout(tick, Math.min(250, ms));
    };
    tick();
  });
}

/**
 * Join (D21, D34). The first call for a handle claims the link from the slot,
 * starts the attempt and answers when it ends; a call while it runs answers
 * where it stands at once; a call after it ended answers the end again.
 */
export function joinShared(handle: string): Promise<SharedJoinProgress> {
  ensureStore();
  pruneAttempts();
  const known = attempts.get(handle);
  if (known !== undefined) return ended(known.step) ? known.done : Promise.resolve(progressOf(known));
  const claim = claimJoinLink(handle);
  const now = deps.now();
  if (claim === null) return Promise.resolve({ handle, step: 'refused', since: now, refusal: JOIN_LINK_SPENT });
  if ('refusal' in claim) return Promise.resolve({ handle, step: 'refused', since: now, refusal: claim.refusal });
  let settle: (p: SharedJoinProgress) => void = () => undefined;
  const attempt: Attempt = {
    handle,
    step: 'finding',
    since: now,
    refusal: null,
    stopped: false,
    endedAt: null,
    done: new Promise<SharedJoinProgress>((resolve) => {
      settle = resolve;
    })
  };
  attempts.set(handle, attempt);
  void runAttempt(attempt, claim.link).then(
    () => settle(progressOf(attempt)),
    () => {
      endAttempt(attempt, 'refused', JOIN_LINK_SPENT);
      settle(progressOf(attempt));
    }
  );
  return attempt.done;
}

/** Stop a running Join; before Join, close the sheet's hold on the link. Nothing is written. */
export function stopJoinShared(handle: string): void {
  const a = attempts.get(handle);
  if (a !== undefined) {
    if (!ended(a.step)) a.stopped = true;
    return;
  }
  releaseJoinArrival(handle);
}

function stepTo(a: Attempt, step: SharedJoinStep): void {
  a.step = step;
  a.since = deps.now();
}

function endAttempt(a: Attempt, step: 'done' | 'refused' | 'stopped', refusal: string | null = null): void {
  if (ended(a.step)) return;
  a.step = step;
  a.since = deps.now();
  a.refusal = refusal;
  a.endedAt = a.since;
  sharingLog.info(`a join ended: ${step}`);
}

async function runAttempt(a: Attempt, link: JoinLink): Promise<void> {
  const door: ShareDoor = { host: link.host, port: link.port, fp: link.fp, dk: link.dk, dx: link.dx };
  const own = deps.ownPublicName();
  // C6: this Mac's own door's link would spend the invite on itself.
  if (own !== null && own.toLowerCase() === link.host) return endAttempt(a, 'refused', JOIN_LINK_OWN);
  const dial = shareDialFor(door, deps.env());
  if (dial === null) return endAttempt(a, 'refused', JOIN_LINK_SPENT);
  const keys = newShareKeys();
  const label = deps.label();
  let wait = SHARE_FIND_FIRST_MS;
  let cert: string | null = null;
  let reached = 0;
  while (cert === null) {
    if (a.stopped) return endAttempt(a, 'stopped');
    if (link.ends + JOIN_LINK_LATE_MS < deps.now()) return endAttempt(a, 'refused', JOIN_LINK_EXPIRED);
    const outcome = await deps.present({ door, dial, ps: link.ps, label, keys, stopped: () => a.stopped });
    if (a.stopped) return endAttempt(a, 'stopped');
    if (outcome.state === 'allowed') {
      cert = outcome.cert;
      break;
    }
    if (outcome.state === 'refused') return endAttempt(a, 'refused', JOIN_LINK_SPENT);
    if (outcome.fault === 'pin') return endAttempt(a, 'refused', JOIN_LINK_WRONG_KEY);
    if (outcome.fault === 'closed') return endAttempt(a, 'stopped');
    if (outcome.fault === 'nodial' || outcome.fault === 'large') return endAttempt(a, 'refused', JOIN_LINK_SPENT);
    if (outcome.fault === 'lost') {
      // THE DOOR WAS REACHED: its key held the pin and it took the bytes, then
      // closed with no answer. A lost answer is served again to the same keys
      // (D11), so it is asked again; a door that closes every time has closed
      // its window to presentations (the link used, cancelled or expired, D12),
      // which it does not tell apart, and that is one sentence.
      if (a.step === 'finding') stepTo(a, 'join');
      reached += 1;
      if (reached >= SHARE_LOST_TRIES) return endAttempt(a, 'refused', JOIN_LINK_SPENT);
    }
    // Not found yet, or the answer was lost: present again, with the SAME keys,
    // which the door serves the same certificate to for ten minutes (D11).
    await pause(wait, a);
    wait = Math.min(SHARE_FIND_MOST_MS, wait * 2);
  }
  if (!certificateNames(cert, keys.clientKey)) return endAttempt(a, 'refused', JOIN_LINK_WRONG_KEY);
  if (a.step === 'finding') stepTo(a, 'join');
  const name = link.name ?? link.from;
  const joinId = joinIdOf(door.dk, keys.signingKey);
  // Phase 379 (D18): a link that said `m=o`, whose clone's folder can be
  // named, is a CANDIDATE Orchestrator join: stored at once with its tab
  // closed (a quit before its first hold answers leaves a narrower Sessions
  // join), then asked one hold. Every other link is stored as Phase 378 does.
  const clone = linkFlavorOf(link) === 'orchestrator' ? cloneFolderFor(name, deps.home(), (path) => deps.taken(path)) : null;
  const record: SharedJoinRecord = {
    id: joinId,
    host: door.host,
    port: door.port,
    fp: door.fp,
    dk: door.dk,
    dx: door.dx,
    from: link.from,
    name,
    folder: folderTokenOf(name, link.from),
    label,
    open: clone === null,
    joinedAt: deps.now(),
    device: { ...keys, cert }
  };
  // The joins file is read again first: another window's Leave or close since start.
  const latest = deps.readStore();
  const base = latest.sealKnown ? latest.store : store;
  if (!commit({ joins: [...base.joins.filter((j) => j.id !== joinId), record] })) return endAttempt(a, 'refused', SHARE_NOT_SAVED);
  stepTo(a, 'sessions');
  notifyJoins();
  if (clone !== null) {
    const served = await firstHoldServed(record, a);
    if (a.stopped) {
      // Stop while the first hold was asked: the join stays as it was
      // stored, a Sessions join with its tab closed that Settings lists, and
      // nothing more is asked of it.
      quiet(joinId);
      notifyJoins();
      return endAttempt(a, 'stopped');
    }
    // Phase 383 (D16): the person's choice on the join sheet, when they made one, rides in the block from its first write.
    let choice: SharedCopyChoice | null = null;
    try {
      choice = deps.takeCopyChoice(a.handle);
    } catch {
      choice = null;
    }
    const block: SharedOrchestratorRecord = { clone, give: 'read', setup: null, keysGen: 0, ...(choice === null ? {} : { choice }) };
    if (served && withJoin(joinId, (j) => ({ ...j, open: true, orchestrator: block }))) {
      notifyJoins();
      try {
        deps.beginSetup(joinId);
      } catch {
        sharingLog.warn('the setup of a join did not start');
      }
      // The first hold always says a list revision this join has not read.
      await refreshJoinList(joinId);
      endAttempt(a, 'done');
      notifyJoins();
      return;
    }
    // A door that serves no hold (or never answered one): a Sessions join,
    // which the joining sheet says as such (D18).
    if (!withJoin(joinId, (j) => ({ ...j, open: true }))) sharingLog.warn('could not open a joined project');
  }
  await readListOnce(joinId);
  if (started) schedule(joinId, listed.get(joinId)?.wait ?? SHARE_LIST_EVERY_MS);
  endAttempt(a, 'done');
  notifyJoins();
}

/**
 * What a link said of its flavor (D18): `orchestrator` only when it carried
 * `m=o`, which `./link.ts` hands as the link's optional `flavor`, present on
 * such a link alone; any other link, one of 0.119.0's grammar among them, is a
 * Sessions link.
 */
function linkFlavorOf(link: JoinLink): SharedFlavor {
  return (link as JoinLink & { readonly flavor?: unknown }).flavor === 'orchestrator' ? 'orchestrator' : 'sessions';
}

/**
 * D18's flavor check: the join's first hold, asked until the owner's door
 * answers it either way (`served`, or anything else a door answers, its 404
 * for a route it does not serve), Stop, or {@link SHARE_HOLD_CHECK_TRIES} asks
 * that got no answer at all.
 */
async function firstHoldServed(join: SharedJoinRecord, a: Attempt): Promise<boolean> {
  const client = clientFor(join);
  if (typeof client.firstHold !== 'function') return false;
  let wait = SHARE_FIND_FIRST_MS;
  for (let tried = 1; !a.stopped; tried += 1) {
    const outcome = await client.firstHold();
    if (outcome === 'served') return true;
    if (outcome === 'refused' || tried >= SHARE_HOLD_CHECK_TRIES || a.stopped) return false;
    await pause(wait, a);
    wait = Math.min(SHARE_FIND_MOST_MS, wait * 2);
  }
  return false;
}
