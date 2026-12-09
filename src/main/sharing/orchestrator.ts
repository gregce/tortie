/**
 * THE COORDINATOR OF AN ORCHESTRATOR SHARE, ON BOTH MACS (Phase 379,
 * build/p379/SPEC.md D2 to D9, D14 to D17, D22, D32; §7.8).
 *
 * One shared folder has ONE hub, on his Mac (D3), and a copy of the folder,
 * `<project>/.tortie-shared/`, on each Mac (D2). This module keeps the copies in
 * step with the hub and is the only writer of the copy's state on its own Mac.
 * Every take is an OP decided by the hub's one queue against its tip (D4):
 * nothing here decides a take, and nothing here ever moves a git object
 * between Macs.
 *
 * ## On his Mac (a `hub` row of the manifest)
 *
 *   1. **Made once per folder** ({@link makeHub}, D1 to D3, D13): his press on
 *      Make link, after the record and the store write, makes the folder, the
 *      hub and the row, and a second invite of the same folder finds all three
 *      and makes nothing (row Y12). The project's https remote and branch go
 *      into `state/project.json`; a project with no https remote is refused
 *      with one sentence before anything is made. A `hub` row opens at the
 *      launch and again whenever the door's sharing moves, so a row whose door
 *      had no keys yet at the launch opens once it has them.
 *   2. **His sessions' ops arrive by the spool** (D8): `./folder.ts` claims one
 *      request at a time per folder, in name order (the local turn), and this
 *      module hands each to the hub as HIS member, derived from the door's own
 *      signing key (D4), never a field of the request.
 *   3. **His rules folder is snapshotted** (D6): walked every
 *      {@link RULES_POLL_MS} by `./folder.ts`'s one walker (`lstat` at every
 *      component), and made ONE hub commit once the same reading has held
 *      still for {@link RULES_QUIET_MS} and differs from the hub's. A link, a
 *      `.git`, a name the grammar refuses or a file that is not text stops the
 *      whole version: the last one stays, and the problem is named for the
 *      share sheet's and Settings' Shared folder line ({@link rulesProblemFor}).
 *   4. **Every hub move is materialized** (D7): the state half of the tree at
 *      the new tip is written into the folder as a whole version and swapped in
 *      by one rename. His rules folder is his own and never written here.
 *
 * ## On the second Mac (a join whose record carries its `orchestrator` block)
 *
 *   1. **ONE held request** (D9, D14, D32), through the join's own client
 *      (`./client.ts`'s `ShareClient.hold`, at most one out): every answer
 *      RE-ISSUES the next hold FIRST, before anything the answer carried is
 *      served (but for an answer that carried no ask, whose line first carries
 *      the way back's quiet answers and the list when it moved, and then the
 *      next hold: the third fix round, his ruling (b)), and the next hold names
 *      what the answer SAID (the hub's tip, the
 *      keys generation, the list revision), never what has been applied yet, so
 *      a pull in flight never spins the loop. Serving an answer awaits nothing:
 *      its pull and its release run beside the next hold, so a long pull never
 *      holds up his asks. A hold with no answer waits, doubling from
 *      {@link HOLD_RETRY_FIRST_MS} to {@link HOLD_RETRY_MOST_MS}; one that
 *      answered is never waited on.
 *   2. **A tip that moved is pulled** (D9): pages of the changed paths since the
 *      cache's tip, or the whole tree, into the member cache under Tortie's own
 *      data (`<userData>/gmux/sharing/folders/<join id>/`), then materialized
 *      into the clone's folder once the clone exists, and since Phase 383
 *      (build/p383/SPEC.md D12) not while the join's block holds `hold` (a
 *      copy the setup adopted, before Start): nothing is written or served in
 *      the person's own copy until Start clears it. A Mac that missed fifty
 *      commits catches up in one pull (row Y5). Rules are materialized only from
 *      the version the second person ACCEPTED, which `./setup.ts` does from
 *      {@link memberTreeFor}; a pull never writes `rules`.
 *   3. **The spool's ops go to his hub by `propose`**, never retried (D4, D8):
 *      no answer is `not answered`, exit 2, and the hub's ledger answers a
 *      request run again after a restart with its first answer.
 *   4. **What the hold carries is handed on**: his asks to the way back
 *      (`serveAsks`, on EVERY answer, its fourth argument true on the loop's
 *      first answer and the first after holds that did not answer, which is a
 *      loop starting, D30; the fix round, lens C), a
 *      release to the keys (`receiveRelease`, D25), the list revision to the
 *      join's list (`followList`, D14).
 *   5. **Leave forgets the cache** (`./sessions.ts`'s `onSharedJoinLeft`,
 *      handed in as `onJoinLeft`): the loop and the spool stop and the member
 *      cache under Tortie's own data goes. The clone and its `.tortie-shared/`
 *      are the person's and stay, as the hub and folder stay on his Mac (Q14).
 *
 * ## The team (D16, D17)
 *
 * Read from the tree this module last materialized (it is the folder's only
 * writer), never from a filesystem watch or the disk, and parsed by
 * `./state-files.ts`'s one reader. Every LABEL comes from THIS Mac's own
 * records: a joined device's stored label on his Mac, the join's From on the
 * second Mac, this Mac's own name for itself; never a file of the folder
 * (row Y7). A file that does not parse is dropped whole and named. A team that
 * MOVED is broadcast; one that WENT (the second person's Leave, his last
 * Orchestrator Mac removed) never is: {@link teamFor} answers null, which the
 * window asks for again whenever the joins or the owner's status move
 * (`src/renderer/state/sharing-slice.ts`).
 *
 * ## What it does not do
 *
 * It runs nothing from the folder (D22, refusal 1): no file under
 * `.tortie-shared/` is executed, sourced or loaded, and no git command ever runs
 * in it (the one git it asks, the project's own origin and branch, runs in the
 * project's root through the existing readers). It reads no key and holds
 * none: a release is bytes it hands to the keys module. It changes no
 * environment variable. It logs words and counts, never a path, a label, a key
 * or an answer. It names no other sharing module but the hub's four files,
 * the joins store's types, and the client's types and its name for this Mac
 * (`labelOfThisMac`): the sessions (Leave among
 * them), setup, keys and way-back seams of the second Mac are handed in through
 * {@link startOrchestrators}, so no runtime cycle closes through it and
 * `./setup.ts` and `./peer-door.ts` may read it. The command's words are
 * `./command.ts`'s and the rules walk `./folder.ts`'s: neither is spelled here.
 */

import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { app } from 'electron';

import { normalizeCloneUrl } from '@shared/clone-url';
import type { SharedTeam, SharedTeamClaim } from '@shared/ipc/sharing';
import { readBranch } from '../actions/repo';
import { getLog } from '../log';
import { readOriginUrl } from '../machines/project-counterpart';
import { sharedProjectIdOf, type ManifestStore } from '../manifest/store';
import { isOrchestratorScope } from '../pocket/device-scope';
import type { PocketSharingPort } from '../pocket/ipc';
import type { PeerAsk } from '../pocket/peer-server';
import { labelOfThisMac, type ShareClient, type ShareHoldQuery } from './client';
import { spoolAnswerOf, spoolNotAnswered } from './command';
import { kindAt, ownRead, ownRemove, ownWrite } from './disk';
import { ensureSharedFolder, materialize, readRulesFolder, serveSpool, writeIdentityFiles, type SpoolRequest } from './folder';
import { Hub, type HubAnswer, type HubPage } from './hub';
import {
  COMMIT_ID,
  MEMBER_ID,
  RELEASE_KEY,
  RULES_FILES_MAX,
  RULES_PREFIX,
  RULES_TOTAL_MAX_BYTES,
  STATE_FILES_MAX,
  STATE_FILE_MAX_BYTES,
  STATE_PREFIX,
  STATE_TOTAL_MAX_BYTES,
  WRITE_ID,
  isTreePath,
  memberIdOf,
  readState,
  rulesProblem,
  rulesVersionOf,
  type HubOp,
  type SetupStep,
  type TreeFile
} from './state-files';
import type { SharedJoinRecord, SharedOrchestratorRecord } from './store';

const sharingLog = getLog('sharing');

// ---------------------------------------------------------------------------
// The numbers
// ---------------------------------------------------------------------------

/** How often his rules folder is walked (D6). */
export const RULES_POLL_MS = 2_000;
/** How long it must hold still before a new version is made (D6). */
export const RULES_QUIET_MS = 2_000;
/** His Mac: a joined Mac reads as not answering once no hold of its has been held for this long (D17). */
export const DEVICE_SILENT_MS = 15_000;
/** How many times a pull starts again when the hub moved under it before it waits for the next hold. */
export const PULL_ATTEMPTS = 4;
/** The most pages one pull reads (8 MiB of halves at a 1 MB page, with room). */
export const PULL_PAGES_MAX = 64;
/** A setup step is told to his hub once per step, and a new percent no closer than this to the last. */
export const SETUP_NOTE_MS = 5_000;
/** The first wait after a hold that got no answer, doubling to the most (D17's strip reads the client's count). */
export const HOLD_RETRY_FIRST_MS = 1_000;
export const HOLD_RETRY_MOST_MS = 15_000;
/** How long a hold answer this Mac cannot read keeps the loop from asking again at once. */
export const HOLD_UNREAD_WAIT_MS = 5_000;
/** How long a quit waits for work already in flight before it lets go. */
export const STOP_WAIT_MS = 500;

/** What Make link answers for a project with no remote a clone could read (D13). */
export const ORCHESTRATOR_NO_REMOTE = 'This project has no https remote, so another Mac could not clone it. Nothing was made.';
/** What Make link answers before the door has its own keys (an Orchestrator share needs the door). */
export const ORCHESTRATOR_NO_DOOR = 'Tortie’s door is not set up on this Mac, so nothing was made.';
/** What Make link answers when the hub could not be made. */
export const ORCHESTRATOR_NO_HUB = 'Tortie could not make the shared folder’s hub. Nothing was made.';
/** The label a member this Mac has no record of is drawn with: never a file's. */
export const UNKNOWN_MEMBER_LABEL = 'A Mac';

// ---------------------------------------------------------------------------
// The hold's answer: composed by `./peer-door.ts`, read here
// ---------------------------------------------------------------------------

/**
 * A hold's answer (D9, D25, D32), composed by `./peer-door.ts` on his Mac and
 * read by {@link holdAnswerOf} on the second Mac: the hub's tip, the device's
 * OWN release above what it holds, his sessions' list revision, his asks.
 */
export interface HoldAnswer {
  readonly hub: string | null;
  readonly keys: { readonly gen: number; readonly sealed: unknown } | null;
  readonly list: string | null;
  readonly asks: PeerAsk[];
}

const REVISION = /^[0-9a-f]{12}$/;
/** The most asks one answer is read with; past it the way back answers the rest itself. */
const HOLD_ASKS_READ_MAX = 4_096;

const objectOf = (v: unknown): Record<string, unknown> | null =>
  v !== null && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;

/**
 * A hold's answer, read strictly: exactly its four keys, the tip 40 hex, the
 * revision 12 hex, a release a whole generation above zero. The asks are handed
 * on as they came: the way back reads each against its own grammar and answers
 * a bad one 404, so his Mac learns of it rather than waiting. An answer that is
 * not this shape is no answer.
 */
export function holdAnswerOf(raw: unknown): HoldAnswer | null {
  const a = objectOf(raw);
  if (a === null || Object.keys(a).sort().join(',') !== 'asks,hub,keys,list') return null;
  const hub = a['hub'];
  if (hub !== null && (typeof hub !== 'string' || !COMMIT_ID.test(hub))) return null;
  const list = a['list'];
  if (list !== null && (typeof list !== 'string' || !REVISION.test(list))) return null;
  let release: HoldAnswer['keys'] = null;
  if (a['keys'] !== null) {
    const k = objectOf(a['keys']);
    if (k === null || Object.keys(k).sort().join(',') !== 'gen,sealed') return null;
    const gen = k['gen'];
    if (typeof gen !== 'number' || !Number.isSafeInteger(gen) || gen < 1 || k['sealed'] === undefined) return null;
    release = { gen, sealed: k['sealed'] };
  }
  const asks = a['asks'];
  if (!Array.isArray(asks) || asks.length > HOLD_ASKS_READ_MAX) return null;
  return { hub: hub as string | null, keys: release, list: list as string | null, asks: asks as PeerAsk[] };
}

/** A pull page, read strictly: the tip and base as commits, every path one D5 or D6 accepts. */
export function pullPageOf(raw: unknown): HubPage | null {
  const p = objectOf(raw);
  if (p === null || Object.keys(p).sort().join(',') !== 'base,files,next,tip') return null;
  const { tip, base, files, next } = p;
  if (typeof tip !== 'string' || !COMMIT_ID.test(tip)) return null;
  if (base !== null && (typeof base !== 'string' || !COMMIT_ID.test(base))) return null;
  if (next !== null && !isTreePath(next)) return null;
  if (!Array.isArray(files) || files.length > 4_096) return null;
  const out: { path: string; text: string | null }[] = [];
  for (const f of files as unknown[]) {
    const r = objectOf(f);
    if (r === null || !isTreePath(r['path'])) return null;
    const text = r['text'];
    if (text !== null && typeof text !== 'string') return null;
    out.push({ path: r['path'], text: text as string | null });
  }
  return { tip, base: base as string | null, files: out, next: next as string | null };
}

const HUB_OPS = new Set(['take', 'stage', 'free', 'note', 'done', 'setup']);
const HUB_REASONS = new Set<unknown>([null, 'held', 'notyours', 'unknown', 'limit', 'busy']);

/** A propose's answer, read strictly: `HubAnswer`'s seven fields, each to its grammar, or null. */
export function hubAnswerOf(raw: unknown): HubAnswer | null {
  const a = objectOf(raw);
  if (a === null || Object.keys(a).sort().join(',') !== 'holder,op,outcome,reason,since,tip,write') return null;
  const { op, write, outcome, reason, holder, since, tip } = a;
  if (typeof op !== 'string' || !HUB_OPS.has(op)) return null;
  if (typeof write !== 'string' || !WRITE_ID.test(write)) return null;
  if (outcome !== 'done' && outcome !== 'refused') return null;
  if (!HUB_REASONS.has(reason) || (outcome === 'done') !== (reason === null)) return null;
  if (holder !== null && (typeof holder !== 'string' || !MEMBER_ID.test(holder))) return null;
  if (since !== null && (typeof since !== 'number' || !Number.isSafeInteger(since) || since < 0)) return null;
  if (typeof tip !== 'string' || !COMMIT_ID.test(tip)) return null;
  return {
    op: op as HubOp['op'],
    write,
    outcome,
    reason: reason as HubAnswer['reason'],
    holder: holder as string | null,
    since: since as number | null,
    tip
  };
}

// ---------------------------------------------------------------------------
// The team, composed from a tree and this Mac's records (D16)
// ---------------------------------------------------------------------------

/** What one team is composed from: a tree, and this Mac's own names for its members. */
export interface TeamInput {
  readonly folder: string;
  readonly files: readonly TreeFile[];
  /** This Mac's own member. */
  readonly me: string;
  /** The other Mac's member, its label from THIS Mac's record, and whether it answers. */
  readonly other: { readonly member: string; readonly label: string; readonly answering: boolean };
  /** This Mac's own label for every member it knows: never read from a file. */
  readonly labels: ReadonlyMap<string, string>;
  /** His Mac only: the other Mac's setup line is drawn. */
  readonly drawSetup: boolean;
  readonly asOf: number;
}

/** The files of one half, with the half's own prefix kept (the tree's own paths). */
export function halfOf(files: readonly TreeFile[], half: 'state' | 'rules'): TreeFile[] {
  const prefix = half === 'state' ? STATE_PREFIX : RULES_PREFIX;
  return files.filter((f) => f.path.startsWith(prefix));
}

/**
 * THE TEAM (D16): the claims, the release and the other Mac's setup line, read
 * by `readState` from the tree, every label from `labels` (this Mac's
 * records), never a file. Pure.
 */
export function teamOf(input: TeamInput): SharedTeam {
  const reading = readState(input.files);
  const labelOf = (member: string): string =>
    member === input.other.member ? input.other.label : (input.labels.get(member) ?? UNKNOWN_MEMBER_LABEL);
  const claimOf = (c: { key: string; stage: string; member: string; since: number }): SharedTeamClaim => ({
    key: c.key,
    stage: c.stage,
    member: c.member,
    label: labelOf(c.member),
    you: c.member === input.me,
    since: c.since
  });
  const all = [...reading.claims].sort((a, b) => a.since - b.since || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)).map(claimOf);
  const otherRow = reading.members.find((m) => m.member === input.other.member);
  const setup =
    input.drawSetup && otherRow !== undefined && otherRow.setup !== null && otherRow.setup.step !== 'ready'
      ? { step: otherRow.setup.step, percent: otherRow.setup.percent }
      : null;
  return {
    folder: input.folder,
    other: { member: input.other.member, label: input.other.label, answering: input.other.answering },
    claims: all.filter((c) => c.key !== RELEASE_KEY),
    release: all.find((c) => c.key === RELEASE_KEY) ?? null,
    setup,
    asOf: input.asOf,
    dropped: reading.dropped.map((d) => ({ path: d.path, reason: d.reason }))
  };
}

/** What a team draws, so an unchanged one is not broadcast again. `asOf` matters only while the other Mac is quiet. */
function drawnOfTeam(team: SharedTeam | null): string {
  if (team === null) return 'none';
  return JSON.stringify([team.folder, team.other, team.claims, team.release, team.setup, team.dropped, team.other.answering ? 0 : team.asOf]);
}

// ---------------------------------------------------------------------------
// The seams
// ---------------------------------------------------------------------------

/** The part of a join's client the hold loop and the spool ask (`./client.ts`'s `ShareClient`, §7.5). */
export type MemberClient = Pick<ShareClient, 'hold' | 'pull' | 'propose' | 'answer' | 'holdAnswering' | 'onHoldState'>;

/**
 * THE SECOND MAC'S SEAMS, handed in by `src/main/capabilities.ts`, so this
 * module names none of `./sessions.ts`, `./keys.ts` or `./wayback-door.ts`
 * (each of which may read this one) and no runtime cycle closes.
 */
export interface MemberSeams {
  /** Every Orchestrator join and its block (`./sessions.ts`'s `orchestratorJoins`). */
  joins(): readonly { join: SharedJoinRecord; orchestrator: SharedOrchestratorRecord }[];
  /** The join's one client (`./sessions.ts`'s `clientForJoin`), or null. */
  clientFor(joinId: string): MemberClient | null;
  /** The hold said the list is at this revision (`./sessions.ts`'s `followJoinList`). */
  followList(joinId: string, revision: string | null): Promise<void>;
  /** Told when this Mac's joins move (`./sessions.ts`'s `onSharedJoinsChanged`). */
  onJoinsChanged(cb: () => void): () => void;
  /** A release the hold carried (`./keys.ts`'s `receiveRelease`). */
  receiveRelease(joinId: string, release: { gen: number; sealed: unknown }): Promise<'kept' | 'refused' | 'old'>;
  /** The keys generation the vault holds for a join, or null (`./keys.ts`'s `heldKeyNames`, its `gen`). */
  heldKeysGen?(joinId: string): Promise<number | null>;
  /**
   * His asks the hold carried, on every answer (`./wayback-door.ts`'s `serveAsks`). `fresh` is true on the
   * loop's first answer and on the first after holds that did not answer: a loop starting, when his Mac may
   * hold no list of this Mac's sessions (D30). THE FIX ROUND (lens C): an answer that carries no ask is not one.
   */
  serveAsks(joinId: string, asks: readonly PeerAsk[], post: (body: unknown) => Promise<boolean>, fresh?: boolean): void;
  /**
   * THE THIRD FIX ROUND (his ruling (b)): a hold answer that carried no ask freed its line, and the way back's
   * QUIET answers (a screen read that ended unchanged) go up first on it (`./wayback-door.ts`'s `rideHold`); the
   * loop asks its next hold once this has ended, on that same line. Absent: nothing rides.
   */
  rideHold?(joinId: string): Promise<void>;
  /** Told when a join is LEFT, by its 16 hex (`./sessions.ts`'s `onSharedJoinLeft`): its cache goes. */
  onJoinLeft?(cb: (joinId: string) => void): () => void;
}

/** The host members this module reads on his Mac (`../pocket/ipc.ts`'s `PocketSharingPort`). */
export type OrchestratorHost = Pick<PocketSharingPort, 'sharingStatus' | 'deviceKeys' | 'onDeviceRemoved' | 'onSharingChanged'> & {
  /**
   * This door's own signing key (`dk`), public, or null before it has one: his
   * Mac's member id is derived from it (D4), as the second Mac derives it from
   * the link's `dk`. A member the host adds to `PocketSharingPort` for it.
   */
  doorSigningKey(): string | null;
};

/** The hub as this module asks it (`./hub.ts`'s `Hub`), so a test may hand a fake. */
export type OrchestratorHub = Pick<Hub, 'tip' | 'propose' | 'setRules' | 'setProject' | 'tree' | 'page' | 'onMoved'>;

/** What {@link startOrchestrators} is handed. `manifest`, `host` and `now` are §7.8's; the rest have defaults. */
export interface OrchestratorDeps {
  manifest: () => ManifestStore;
  host: () => OrchestratorHost | null;
  now?: () => number;
  /** The second Mac's seams (above). Absent: no join's hold loop runs, and one line says so. */
  member?: MemberSeams;
  /** `<userData>`; production reads Electron's. */
  userData?: () => string;
  /** The hub's opener; production `Hub.open`. */
  openHub?: (shareId: string, dir: string, owner: string) => Promise<OrchestratorHub>;
  /** This Mac's own label; production `labelOfThisMac()`. */
  ownLabel?: () => string;
  /** The project's raw origin and checked-out branch; production the project's own git configuration. */
  readRemote?: (folder: string) => Promise<string | null>;
  readBranch?: (folder: string) => Promise<string | null>;
  rulesPollMs?: number;
  rulesQuietMs?: number;
  /** How often each spool is read; production `./folder.ts`'s own 200 ms. */
  spoolPollMs?: number;
  /** The hold loop's wait after the n-th hold in a row that got no answer; production {@link holdWaitAfter}. */
  holdWaitAfter?: (failures: number) => number;
}

/** Every seam filled. */
interface Resolved {
  readonly manifest: () => ManifestStore;
  readonly host: () => OrchestratorHost | null;
  readonly now: () => number;
  readonly member: MemberSeams | null;
  readonly userData: () => string;
  readonly openHub: (shareId: string, dir: string, owner: string) => Promise<OrchestratorHub>;
  readonly ownLabel: () => string;
  readonly readRemote: (folder: string) => Promise<string | null>;
  readonly readBranch: (folder: string) => Promise<string | null>;
  readonly rulesPollMs: number;
  readonly rulesQuietMs: number;
  readonly spoolPollMs: number | undefined;
  readonly holdWaitAfter: (failures: number) => number;
}

/** The wait after the n-th hold in a row that got no answer: a second, doubling, to fifteen. */
export function holdWaitAfter(failures: number): number {
  return Math.min(HOLD_RETRY_MOST_MS, HOLD_RETRY_FIRST_MS * 2 ** Math.min(Math.max(failures, 1) - 1, 16));
}

function resolve(deps: OrchestratorDeps): Resolved {
  return {
    manifest: deps.manifest,
    host: deps.host,
    now: deps.now ?? (() => Date.now()),
    member: deps.member ?? null,
    userData: deps.userData ?? (() => app.getPath('userData')),
    openHub: deps.openHub ?? ((shareId, dir, owner) => Hub.open(shareId, dir, owner)),
    ownLabel: deps.ownLabel ?? (() => labelOfThisMac()),
    readRemote: deps.readRemote ?? ((folder) => readOriginUrl(folder)),
    readBranch: deps.readBranch ?? ((folder) => readBranch(folder)),
    rulesPollMs: deps.rulesPollMs ?? RULES_POLL_MS,
    rulesQuietMs: deps.rulesQuietMs ?? RULES_QUIET_MS,
    spoolPollMs: deps.spoolPollMs,
    holdWaitAfter: deps.holdWaitAfter ?? holdWaitAfter
  };
}

// ---------------------------------------------------------------------------
// The state
// ---------------------------------------------------------------------------

/** One shared folder on his Mac. */
interface HubSite {
  readonly shareId: string;
  readonly folder: string;
  readonly hub: OrchestratorHub;
  /** His Mac's member: `memberIdOf(<the door's signing key>)`. */
  readonly owner: string;
  dir: string | null;
  folderRefusal: string | null;
  stopSpool: (() => void) | null;
  offMoved: () => void;
  rulesTimer: ReturnType<typeof setInterval> | null;
  rules: { sig: string | null; changedAt: number; doneSig: string | null; problem: { path: string; reason: string } | null; walking: boolean };
  tree: TreeFile[];
  materializing: boolean;
  materializeAgain: boolean;
  team: SharedTeam | null;
  closed: boolean;
}

/** One Orchestrator join on the second Mac. */
interface MemberSite {
  readonly joinId: string;
  /** The member's derived id (D1's derivation; no row is written for it): the marker of the clone's shared folder (D2). */
  readonly shareId: string;
  from: string;
  label: string;
  readonly hisMember: string;
  readonly ownMember: string;
  clone: string;
  /**
   * Phase 383 (build/p383/SPEC.md D12): the join's block holds `hold`, so the
   * code is in a copy the setup adopted and Start has not run: nothing is
   * written into it, and no spool is served there, until Start clears it.
   */
  hold: boolean;
  readonly cacheDir: string;
  cache: { tip: string | null; files: TreeFile[] };
  /** What the last hold answer SAID: the next hold names it (D32). */
  known: ShareHoldQuery;
  running: boolean;
  offHold: (() => void) | null;
  lastAnswerAt: number;
  pulling: boolean;
  pullAgain: boolean;
  dir: string | null;
  folderRefusal: string | null;
  stopSpool: (() => void) | null;
  materialized: string | null;
  team: SharedTeam | null;
  setupSent: { step: SetupStep; percent: number | null; at: number } | null;
}

let r: Resolved | null = null;
let started = false;
let startedAt = 0;
const hubSites = new Map<string, HubSite>();
const opening = new Map<string, Promise<HubSite | null>>();
const making = new Map<string, Promise<{ ok: true } | { ok: false; sentence: string }>>();
const members = new Map<string, MemberSite>();
const teamListeners = new Set<(team: SharedTeam) => void>();
const movedListeners = new Set<(joinId: string) => void>();
const remotes = new Map<string, string | null>();
const remoteReads = new Map<string, Promise<string | null>>();
/** His Mac: per device, the holds held now and when the last one ended (D17's quiet rows). */
const deviceHolds = new Map<string, { holding: number; lastEnd: number; timer: ReturnType<typeof setTimeout> | null }>();
const unsubscribers: Array<() => void> = [];
const inflight = new Set<Promise<unknown>>();
let reconcileTimer: ReturnType<typeof setTimeout> | null = null;

function now(): number {
  return r?.now() ?? Date.now();
}

/** Run a piece of work the quit may wait for, never letting it throw past here. */
function track(work: Promise<unknown>): void {
  const p = work.catch(() => {
    sharingLog.warn('an orchestrator step failed');
  });
  inflight.add(p);
  void p.finally(() => inflight.delete(p));
}

function sleep(ms: number): Promise<void> {
  return new Promise((done) => {
    const t = setTimeout(done, ms);
    t.unref?.();
  });
}

/** `<userData>`: the seam's when started, Electron's otherwise. The inner `gmux/` is a bound identifier (CLAUDE.md). */
function userDataDir(): string {
  return r !== null ? r.userData() : app.getPath('userData');
}

/** Where every hub of this Mac lives (D3): `<userData>/gmux/sharing/hubs`, which the hub narrows to 0700. */
function hubsDir(): string {
  return join(userDataDir(), 'gmux', 'sharing', 'hubs');
}

/** A join's member cache (D9): `<userData>/gmux/sharing/folders/<join id>`. */
function cacheDirOf(joinId: string): string {
  return join(userDataDir(), 'gmux', 'sharing', 'folders', joinId);
}

/** The spool's own options: production passes none, so `./folder.ts`'s 200 ms poll holds. */
function spoolOptions(): { pollMs?: number } {
  const pollMs = r?.spoolPollMs;
  return pollMs === undefined ? {} : { pollMs };
}

function broadcast(team: SharedTeam): void {
  for (const cb of [...teamListeners]) {
    try {
      cb(team);
    } catch {
      sharingLog.warn('a listener of the team failed');
    }
  }
}

function notifyMoved(joinId: string): void {
  for (const cb of [...movedListeners]) {
    try {
      cb(joinId);
    } catch {
      sharingLog.warn('a listener of a member failed');
    }
  }
}

// ---------------------------------------------------------------------------
// His Mac: the remote, read ahead of the press
// ---------------------------------------------------------------------------

/**
 * Read a project's origin into the cache {@link remoteOf} answers from, and
 * answer it: the raw address its own git configuration holds, or null. One read
 * at a time per folder; the host decides whether a clone may read it (D13).
 */
export function warmRemote(folder: string): Promise<string | null> {
  const known = remoteReads.get(folder);
  if (known !== undefined) return known;
  const read = (r?.readRemote ?? readOriginUrl)(folder)
    .catch(() => null)
    .then((url) => {
      remotes.set(folder, url);
      return url;
    })
    .finally(() => remoteReads.delete(folder));
  remoteReads.set(folder, read);
  return read;
}

/** Read the origins of these folders ahead of a press (the composer passes this Mac's open projects). */
export function warmRemotes(folders: readonly string[]): void {
  for (const folder of folders) if (!remotes.has(folder)) void warmRemote(folder);
}

/**
 * THE HOST'S `remoteOf` (`PocketOrchestratorPort`): what was last read of a
 * folder's origin, asked synchronously. A folder not read yet answers null,
 * which refuses the share (the safe direction), and starts its read so the next
 * ask answers.
 */
export function remoteOf(folder: string): string | null {
  if (!remotes.has(folder)) {
    void warmRemote(folder);
    return null;
  }
  return remotes.get(folder) ?? null;
}

/** The https address a clone reads, normalized with no credential, or null (D5, D13). */
export function httpsRemoteOf(raw: string | null): string | null {
  if (raw === null) return null;
  const normalized = normalizeCloneUrl(raw);
  if (normalized === null || normalized.strippedCredential === true || !normalized.url.startsWith('https://')) return null;
  return normalized.url;
}

// ---------------------------------------------------------------------------
// His Mac: labels, the other Mac, answering
// ---------------------------------------------------------------------------

/** His Mac's own member, from the door's signing key, or null before the door has one. */
function ownerMember(): string | null {
  const key = r?.host()?.doorSigningKey() ?? null;
  return key === null ? null : memberIdOf(key);
}

/** The joined Macs of one folder that are orchestrators: their device id, member and label, from his records. */
function orchestratorsOf(folder: string): Array<{ device: string; member: string; label: string; joinedAt: number }> {
  const host = r?.host() ?? null;
  if (host === null) return [];
  const out: Array<{ device: string; member: string; label: string; joinedAt: number }> = [];
  for (const mac of host.sharingStatus().macs) {
    if (mac.folder !== folder) continue;
    // The STORED scope says what the device is, never a drawn flavor (D12).
    const keys = host.deviceKeys(mac.device);
    if (keys === null || keys.scope.project !== folder || !isOrchestratorScope(keys.scope)) continue;
    out.push({ device: mac.device, member: memberIdOf(keys.signingKey), label: keys.label, joinedAt: mac.joinedAt });
  }
  return out.sort((a, b) => a.joinedAt - b.joinedAt || (a.device < b.device ? -1 : 1));
}

/** Whether a joined Mac answers (D17): a hold held now, or one that ended less than {@link DEVICE_SILENT_MS} ago. */
export function deviceAnswering(deviceId: string): boolean {
  const d = deviceHolds.get(deviceId);
  if (d === undefined) return now() - startedAt < DEVICE_SILENT_MS;
  return d.holding > 0 || now() - d.lastEnd < DEVICE_SILENT_MS;
}

/**
 * Told by `./peer-door.ts` when a joined Mac's hold begins and ends: what makes
 * its rows quiet on his Mac (D17). A change that flips "answering" redraws its
 * team at once; the silence after the last hold redraws it when it falls due.
 */
export function noteDeviceHold(deviceId: string, holding: boolean): void {
  const before = deviceAnswering(deviceId);
  const d = deviceHolds.get(deviceId) ?? { holding: 0, lastEnd: now(), timer: null };
  if (holding) d.holding += 1;
  else {
    d.holding = Math.max(0, d.holding - 1);
    d.lastEnd = now();
  }
  if (d.timer !== null) clearTimeout(d.timer);
  d.timer = null;
  if (d.holding === 0 && started) {
    d.timer = setTimeout(() => {
      d.timer = null;
      redrawHubTeams();
    }, DEVICE_SILENT_MS + 50);
    d.timer.unref?.();
  }
  deviceHolds.set(deviceId, d);
  if (before !== deviceAnswering(deviceId)) redrawHubTeams();
}

/** His Mac's names for the members of one folder: his own, and each joined orchestrator's stored label. */
function hubLabels(site: HubSite): Map<string, string> {
  const labels = new Map<string, string>();
  labels.set(site.owner, r?.ownLabel() ?? UNKNOWN_MEMBER_LABEL);
  for (const o of orchestratorsOf(site.folder)) labels.set(o.member, o.label);
  return labels;
}

function hubTeamOf(site: HubSite): SharedTeam | null {
  const other = orchestratorsOf(site.folder)[0];
  if (other === undefined) return null;
  return teamOf({
    folder: site.folder,
    files: site.tree,
    me: site.owner,
    other: { member: other.member, label: other.label, answering: deviceAnswering(other.device) },
    labels: hubLabels(site),
    drawSetup: true,
    asOf: now()
  });
}

function redrawHubTeam(site: HubSite): void {
  const next = hubTeamOf(site);
  const changed = drawnOfTeam(next) !== drawnOfTeam(site.team);
  site.team = next;
  if (changed && next !== null && started) broadcast(next);
}

function redrawHubTeams(): void {
  for (const site of hubSites.values()) redrawHubTeam(site);
}

// ---------------------------------------------------------------------------
// His Mac: one hub site
// ---------------------------------------------------------------------------

/** Make (when absent) and read the folder's copy on his Mac, writing its names and serving its spool. */
function ensureHubFolder(site: HubSite): string | null {
  const made = ensureSharedFolder(site.folder, site.shareId);
  if (!made.ok) {
    if (site.folderRefusal === null) sharingLog.warn('a shared folder was refused on this Mac');
    site.folderRefusal = made.sentence;
    site.dir = null;
    return null;
  }
  site.folderRefusal = null;
  site.dir = made.dir;
  try {
    writeIdentityFiles(made.dir, site.owner, Object.fromEntries(hubLabels(site)));
  } catch {
    sharingLog.warn('could not write a shared folder’s names');
  }
  if (site.stopSpool === null && started && !site.closed) {
    site.stopSpool = serveSpool(made.dir, (request) => runHubRequest(site, request), spoolOptions());
  }
  return made.dir;
}

/**
 * One spool request on his Mac: the hub decides it as HIS member (D4, D8), and
 * `./command.ts` words the answer with this Mac's own labels. A propose that
 * throws is the spool's `could not` (`./folder.ts` answers a rejected run).
 */
async function runHubRequest(site: HubSite, request: SpoolRequest): Promise<string> {
  const answer = await site.hub.propose(request.op, site.owner, request.write);
  const labels = hubLabels(site);
  return spoolAnswerOf(request, answer, (member) => labels.get(member) ?? UNKNOWN_MEMBER_LABEL);
}

/** Materialize the hub's tip into the folder's state half, one at a time, the newest tip winning (D7). */
async function materializeHub(site: HubSite): Promise<void> {
  if (site.materializing) {
    site.materializeAgain = true;
    return;
  }
  site.materializing = true;
  try {
    do {
      site.materializeAgain = false;
      const tip = site.hub.tip();
      if (tip === null || site.closed) break;
      const files = await site.hub.tree(tip);
      site.tree = files;
      const dir = ensureHubFolder(site);
      if (dir !== null && !materialize(dir, tip, halfOf(files, 'state'), 'state')) sharingLog.warn('a shared folder could not be written');
      redrawHubTeam(site);
    } while (site.materializeAgain && started && !site.closed);
  } finally {
    site.materializing = false;
  }
}

/**
 * One walk of his rules folder (D6), by `./folder.ts`'s one walker (`lstat` at
 * every component, all or nothing). Its content's version, or its problem, is
 * what "held still" compares: the same reading on two polls
 * {@link RULES_QUIET_MS} apart, differing from the hub's rules, is ONE hub
 * commit. A problem is kept for the Shared folder line and makes no version.
 */
async function pollRules(site: HubSite): Promise<void> {
  if (site.rules.walking || site.dir === null || r === null || site.closed) return;
  site.rules.walking = true;
  try {
    const read = readRulesFolder(site.dir);
    const sig = 'problem' in read ? `problem ${read.problem.path} ${read.problem.reason}` : rulesVersionOf(read.files);
    const t = now();
    if (sig !== site.rules.sig) {
      site.rules.sig = sig;
      site.rules.changedAt = t;
      return;
    }
    if (sig === site.rules.doneSig || t - site.rules.changedAt < r.rulesQuietMs) return;
    site.rules.doneSig = sig;
    if ('problem' in read) {
      site.rules.problem = read.problem;
      sharingLog.warn(`a rules version was refused: ${read.problem.reason}`);
      return;
    }
    site.rules.problem = null;
    if (sig === rulesVersionOf(halfOf(site.tree, 'rules'))) return;
    const made = await site.hub.setRules(read.files);
    if ('refusal' in made) {
      // The hub said why in its own words (a file, or busy); the next change asks again.
      site.rules.doneSig = null;
      sharingLog.warn('the hub did not take a rules version');
      return;
    }
    sharingLog.info('a rules version was made');
  } finally {
    site.rules.walking = false;
  }
}

async function openHubSite(shareId: string, folder: string, hub?: OrchestratorHub): Promise<HubSite | null> {
  if (r === null) return null;
  const known = hubSites.get(folder);
  if (known !== undefined) return known;
  const owner = ownerMember();
  if (owner === null) return null;
  const opened = hub ?? (await r.openHub(shareId, hubsDir(), owner));
  if (!started) return null;
  const again = hubSites.get(folder);
  if (again !== undefined) return again;
  const site: HubSite = {
    shareId,
    folder,
    hub: opened,
    owner,
    dir: null,
    folderRefusal: null,
    stopSpool: null,
    offMoved: () => undefined,
    rulesTimer: null,
    rules: { sig: null, changedAt: 0, doneSig: null, problem: null, walking: false },
    tree: [],
    materializing: false,
    materializeAgain: false,
    team: null,
    closed: false
  };
  hubSites.set(folder, site);
  site.offMoved = opened.onMoved(() => track(materializeHub(site)));
  ensureHubFolder(site);
  site.rulesTimer = setInterval(() => track(pollRules(site)), r.rulesPollMs);
  site.rulesTimer.unref?.();
  track(materializeHub(site));
  return site;
}

function openHubSiteOnce(shareId: string, folder: string, hub?: OrchestratorHub): Promise<HubSite | null> {
  const known = opening.get(folder);
  if (known !== undefined) return known;
  const p = openHubSite(shareId, folder, hub).finally(() => opening.delete(folder));
  opening.set(folder, p);
  return p;
}

function closeHubSite(site: HubSite): void {
  site.closed = true;
  site.stopSpool?.();
  site.stopSpool = null;
  site.offMoved();
  if (site.rulesTimer !== null) clearInterval(site.rulesTimer);
  site.rulesTimer = null;
}

/**
 * MAKE LINK'S HUB (D1 to D3, D13; the host's `makeHub`): the folder, the hub
 * and the row of one shared folder, ONCE. Asked after his press's record and
 * store write; a second invite of the same folder finds all three and makes
 * nothing (row Y12). Answers one sentence when it could not, and then the host
 * takes the link back.
 */
export function makeHub(folder: string, name: string): Promise<{ ok: true } | { ok: false; sentence: string }> {
  const known = making.get(folder);
  if (known !== undefined) return known;
  const p = makeHubOnce(folder, name).finally(() => making.delete(folder));
  making.set(folder, p);
  return p;
}

async function makeHubOnce(folder: string, name: string): Promise<{ ok: true } | { ok: false; sentence: string }> {
  if (r === null || !started) return { ok: false, sentence: ORCHESTRATOR_NO_HUB };
  if (hubSites.has(folder)) return { ok: true };
  const owner = ownerMember();
  if (owner === null) return { ok: false, sentence: ORCHESTRATOR_NO_DOOR };
  const remote = httpsRemoteOf(await warmRemote(folder));
  if (remote === null) return { ok: false, sentence: ORCHESTRATOR_NO_REMOTE };
  const shareId = sharedProjectIdOf({ role: 'hub', folder });
  const made = ensureSharedFolder(folder, shareId);
  if (!made.ok) return { ok: false, sentence: made.sentence };
  let hub: OrchestratorHub;
  try {
    hub = await r.openHub(shareId, hubsDir(), owner);
    const branch = await r.readBranch(folder).catch(() => null);
    await hub.setProject({ name, remote, branch });
  } catch {
    sharingLog.warn('a hub could not be made');
    return { ok: false, sentence: ORCHESTRATOR_NO_HUB };
  }
  try {
    const manifest = r.manifest();
    if (manifest.getSharedProject(shareId) === undefined) manifest.upsertSharedProject({ role: 'hub', folder, name }, now());
  } catch {
    sharingLog.warn('a hub row could not be written');
    return { ok: false, sentence: ORCHESTRATOR_NO_HUB };
  }
  const site = await openHubSiteOnce(shareId, folder, hub);
  if (site === null) return { ok: false, sentence: ORCHESTRATOR_NO_HUB };
  sharingLog.info('a shared folder’s hub was made');
  return { ok: true };
}

// ---------------------------------------------------------------------------
// The second Mac: the member cache
// ---------------------------------------------------------------------------

/** The cache file of one join: `{ v: 1, tip, files }`, 0600 in a folder narrowed to 0700. */
function cacheFileOf(cacheDir: string): string {
  return join(cacheDir, 'tree.json');
}

/** Read a join's cache, whole or not at all: a file that is not this shape reads as nothing pulled. */
function readCache(cacheDir: string): { tip: string | null; files: TreeFile[] } {
  const none = { tip: null, files: [] };
  try {
    const text = ownRead(cacheFileOf(cacheDir));
    if (text === null) return none;
    const parsed = objectOf(JSON.parse(text));
    if (parsed === null || parsed['v'] !== 1) return none;
    const tip = parsed['tip'];
    if (typeof tip !== 'string' || !COMMIT_ID.test(tip) || !Array.isArray(parsed['files'])) return none;
    const files: TreeFile[] = [];
    for (const f of parsed['files'] as unknown[]) {
      const o = objectOf(f);
      if (o === null || !isTreePath(o['path']) || typeof o['text'] !== 'string') return none;
      files.push({ path: o['path'], text: o['text'] });
    }
    return { tip, files };
  } catch {
    return none;
  }
}

function writeCache(site: MemberSite): boolean {
  // 0600 in a folder made 0700 and narrowed every time, a temp then a rename,
  // through the domain's one door to the disk (`./disk.ts`, the third fix round).
  if (ownWrite(cacheFileOf(site.cacheDir), JSON.stringify({ v: 1, tip: site.cache.tip, files: site.cache.files }), 0o600)) return true;
  sharingLog.warn('could not write a shared folder’s cache');
  return false;
}

/**
 * The tree the second Mac last pulled for one join, and its tip, or null:
 * what `./setup.ts` reads the pending rules version, the project's remote and
 * the phases from (its `tree` seam). Tortie's own copy, never the folder's disk.
 */
export function memberTreeFor(joinId: string): { tip: string; files: readonly TreeFile[] } | null {
  const site = members.get(joinId);
  if (site === undefined || site.cache.tip === null) return null;
  return { tip: site.cache.tip, files: site.cache.files };
}

/** Told each time a join's cache took a new tip or a release was kept (`./setup.ts`'s `noteSetupMoved`). */
export function onMemberMoved(cb: (joinId: string) => void): () => void {
  movedListeners.add(cb);
  return () => movedListeners.delete(cb);
}

/**
 * The state files his hub writes beside the ones an op is held to D5's count
 * by: his own member file and `state/project.json`, which Make link and his
 * project's remote write with no op (`Hub.setProject`), so an honest hub may
 * hold these two more than {@link STATE_FILES_MAX}.
 */
const HUB_OWN_STATE_FILES = 2;
/** The most a pull may carry while it is read, deletions of the old tree among them: twice a whole tree's files. */
const PULL_CHANGES_MAX = 2 * (STATE_FILES_MAX + HUB_OWN_STATE_FILES + RULES_FILES_MAX);
/** The most text a pull may carry while it is read: twice a whole tree's bytes, with the two files' room. */
const PULL_TEXT_MAX_BYTES = 2 * (STATE_TOTAL_MAX_BYTES + HUB_OWN_STATE_FILES * STATE_FILE_MAX_BYTES + RULES_TOTAL_MAX_BYTES);

/**
 * A PULLED TREE HELD TO D5 AND D6 BEFORE A BYTE OF IT IS WRITTEN (the fix
 * round, lens B). The member's cache, `tree.json` and the folder's `.v/` are
 * written from what his door sent, synchronously on main, so a tree past the
 * hub's own bounds (a page carries up to 4,096 files and a pull 64 pages, 128
 * MiB) would hold this Mac's window and fill its disk at every tip. The state
 * half: at most {@link STATE_FILES_MAX} files and his hub's own two, each at
 * most {@link STATE_FILE_MAX_BYTES}, at most {@link STATE_TOTAL_MAX_BYTES} and
 * their room; the rules half a version `rulesProblem` passes (D6's 256 files,
 * 262,144 bytes each, 4 MiB, every path and character). Null when it holds,
 * else the reason word; the WHOLE pull is then refused and nothing written.
 */
export function pulledTreeProblem(files: readonly TreeFile[]): 'count' | 'size' | 'total' | 'rules' | null {
  let count = 0;
  let total = 0;
  const rules: TreeFile[] = [];
  for (const file of files) {
    if (file.path.startsWith(RULES_PREFIX)) {
      rules.push(file);
      continue;
    }
    const bytes = Buffer.byteLength(file.text, 'utf8');
    if (bytes > STATE_FILE_MAX_BYTES) return 'size';
    count += 1;
    total += bytes;
    if (count > STATE_FILES_MAX + HUB_OWN_STATE_FILES) return 'count';
    if (total > STATE_TOTAL_MAX_BYTES + HUB_OWN_STATE_FILES * STATE_FILE_MAX_BYTES) return 'total';
  }
  return rules.length > 0 && rulesProblem(rules) !== null ? 'rules' : null;
}

/** Apply one pull's pages to a cache: a whole tree replaces it, changed paths patch it. */
function applyPages(cache: readonly TreeFile[], whole: boolean, changes: ReadonlyMap<string, string | null>): TreeFile[] {
  const out = new Map<string, string>();
  if (!whole) for (const f of cache) out.set(f.path, f.text);
  for (const [path, text] of changes) {
    if (text === null) out.delete(path);
    else out.set(path, text);
  }
  return [...out.entries()]
    .sort(([a], [b]) => Buffer.compare(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8')))
    .map(([path, text]) => ({ path, text }));
}

/** One log line per join and reason a pull was refused whole (the fix round): a word, never a path or a byte of it. */
const pullsRefused = new Set<string>();
function refusePull(site: MemberSite, word: string): void {
  const key = `${site.joinId}:${word}`;
  if (pullsRefused.has(key)) return;
  pullsRefused.add(key);
  sharingLog.warn(`a pull of the shared folder was refused whole: ${word}`);
}

/** Pull the hub's tree for one join: pages until `next` is null, from scratch again when the hub moved under it. */
async function pullTree(site: MemberSite, client: MemberClient): Promise<{ tip: string; files: TreeFile[] } | null> {
  let since = site.cache.tip;
  for (let attempt = 0; attempt < PULL_ATTEMPTS; attempt += 1) {
    let after: string | null = null;
    let first: HubPage | null = null;
    const changes = new Map<string, string | null>();
    let changesBytes = 0;
    let again = false;
    for (let n = 0; ; n += 1) {
      if (n >= PULL_PAGES_MAX || !site.running) return null;
      const page = pullPageOf(await client.pull({ since, after }));
      if (page === null || !site.running) return null;
      if (first === null) first = page;
      else if (page.tip !== first.tip || page.base !== first.base) {
        again = true;
        break;
      }
      for (const f of page.files) {
        changes.set(f.path, f.text);
        changesBytes += f.text === null ? 0 : Buffer.byteLength(f.text, 'utf8');
      }
      // THE FIX ROUND (lens B): a pull past twice a whole tree is no tree his hub could hold; it stops here,
      // before the next page is asked, and nothing is written.
      if (changes.size > PULL_CHANGES_MAX || changesBytes > PULL_TEXT_MAX_BYTES) {
        refusePull(site, 'large');
        return null;
      }
      if (page.next === null) break;
      after = page.next;
    }
    if (first === null) return null;
    if (again) continue;
    const whole = first.base === null;
    // Changed paths against another base than the cache holds are read again whole.
    if (!whole && first.base !== site.cache.tip) {
      since = null;
      continue;
    }
    const files = applyPages(site.cache.files, whole, changes);
    // THE FIX ROUND (lens B): the tree as it would be kept, held to D5 and D6 before the cache, `tree.json` or the
    // folder is written; a tree past them is refused whole and the old one stays.
    const problem = pulledTreeProblem(files);
    if (problem !== null) {
      refusePull(site, problem);
      return null;
    }
    return { tip: first.tip, files };
  }
  return null;
}

/**
 * A clone the setup finished: a real folder (never a link) with a `.git` in
 * it. The clone engine renames its temp sibling whole, so a half clone never
 * reads as one.
 */
function cloneExists(clone: string): boolean {
  if (!clone.startsWith('/')) return false;
  const kind = kindAt(join(clone, '.git'));
  return kindAt(clone) === 'folder' && kind !== 'none' && kind !== 'unknown';
}

/** Make (once the clone exists) and read the clone's shared folder, writing its names and serving its spool. */
function ensureMemberFolder(site: MemberSite): string | null {
  // Phase 383 (D12): a HELD copy is the person's own until Start: nothing is made or served in it.
  if (site.hold) return null;
  if (!cloneExists(site.clone)) return null;
  const made = ensureSharedFolder(site.clone, site.shareId);
  if (!made.ok) {
    if (site.folderRefusal === null) sharingLog.warn('a shared folder was refused on this Mac');
    site.folderRefusal = made.sentence;
    site.dir = null;
    return null;
  }
  site.folderRefusal = null;
  site.dir = made.dir;
  try {
    writeIdentityFiles(made.dir, site.ownMember, { [site.hisMember]: site.from, [site.ownMember]: site.label });
  } catch {
    sharingLog.warn('could not write a shared folder’s names');
  }
  if (site.stopSpool === null && site.running && started) {
    site.stopSpool = serveSpool(made.dir, (request) => runMemberRequest(site, request), spoolOptions());
  }
  return made.dir;
}

/** Materialize the cache's state half into the clone's folder, once per tip (D7). */
function materializeMember(site: MemberSite): void {
  if (site.cache.tip === null || !site.running) return;
  if (site.materialized === site.cache.tip && site.dir !== null) return;
  const dir = ensureMemberFolder(site);
  if (dir === null) return;
  if (materialize(dir, site.cache.tip, halfOf(site.cache.files, 'state'), 'state')) site.materialized = site.cache.tip;
  else sharingLog.warn('a shared folder could not be written');
}

/**
 * A join's clone is in place (the setup's Code row is done): its shared folder
 * is made, the state written and its spool served now, not at the next pull.
 */
export function memberCloneReady(joinId: string): void {
  // THE INTEGRATOR (setup's seam): the record can name a folder this site has
  // not read yet (an adopted clone, ~/p1 where the join recorded ~/p1-2), and
  // the joins listeners are told only when what the window draws moves, so the
  // joins are read again first. Otherwise the state half would be written into
  // the folder the join recorded at Join, which may since be another repository.
  reconcileMembers();
  const site = members.get(joinId);
  if (site === undefined) return;
  site.materialized = null;
  materializeMember(site);
  redrawMemberTeam(site);
}

async function pullMember(site: MemberSite): Promise<void> {
  if (site.pulling) {
    site.pullAgain = true;
    return;
  }
  site.pulling = true;
  try {
    do {
      site.pullAgain = false;
      const target = site.known.hub;
      if (target === null || target === site.cache.tip) break;
      const client = r?.member?.clientFor(site.joinId) ?? null;
      if (client === null) break;
      const tree = await pullTree(site, client);
      if (tree === null || !site.running) break;
      site.cache = tree;
      writeCache(site);
      materializeMember(site);
      redrawMemberTeam(site);
      notifyMoved(site.joinId);
    } while (site.pullAgain && site.running);
  } finally {
    site.pulling = false;
  }
}

// ---------------------------------------------------------------------------
// The second Mac: the spool, the team, the hold loop
// ---------------------------------------------------------------------------

/**
 * One spool request on the second Mac: proposed to his hub, NEVER RETRIED (D4,
 * D8). No answer, or one that does not read, is `not answered` (exit 2); the
 * hub's ledger answers the same write id once if this Mac asks it again after a
 * restart.
 */
async function runMemberRequest(site: MemberSite, request: SpoolRequest): Promise<string> {
  const client = r?.member?.clientFor(site.joinId) ?? null;
  if (client === null) return spoolNotAnswered(site.from);
  const answer = hubAnswerOf(await client.propose(request.op, request.write).catch(() => null));
  if (answer === null) return spoolNotAnswered(site.from);
  // A take that landed moved the hub: the next hold answers at once with its tip.
  const labels = memberLabels(site);
  return spoolAnswerOf(request, answer, (member) => labels.get(member) ?? UNKNOWN_MEMBER_LABEL);
}

function memberLabels(site: MemberSite): Map<string, string> {
  return new Map([
    [site.hisMember, site.from],
    [site.ownMember, site.label]
  ]);
}

/** D17, read from the client's own count: his Mac answers until two holds in a row failed or none answered for 30 s. */
function memberAnswering(site: MemberSite): boolean {
  return r?.member?.clientFor(site.joinId)?.holdAnswering() ?? true;
}

function memberTeamOf(site: MemberSite): SharedTeam {
  return teamOf({
    folder: site.clone,
    files: site.cache.files,
    me: site.ownMember,
    other: { member: site.hisMember, label: site.from, answering: memberAnswering(site) },
    labels: memberLabels(site),
    drawSetup: false,
    asOf: site.lastAnswerAt
  });
}

function redrawMemberTeam(site: MemberSite): void {
  if (!site.running) return;
  const next = memberTeamOf(site);
  const changed = drawnOfTeam(next) !== drawnOfTeam(site.team);
  site.team = next;
  if (changed && started) broadcast(next);
}

/**
 * What one hold answer carries, served AFTER the next hold is on its way
 * (D32), awaiting nothing: the asks to the way back on EVERY answer (it tells a
 * loop starting by the gap between them, D30), the list revision to the
 * join's list, a tip that moved to a pull, a release to the keys.
 */
function serveHoldAnswer(site: MemberSite, answer: HoldAnswer, prior: ShareHoldQuery, fresh: boolean): void {
  const seams = r?.member ?? null;
  if (seams === null || !site.running) return;
  const client = seams.clientFor(site.joinId);
  site.lastAnswerAt = now();
  if (client !== null) seams.serveAsks(site.joinId, answer.asks, (body) => client.answer(body as { answers: unknown[]; list?: unknown }), fresh);
  track(seams.followList(site.joinId, answer.list));
  if (answer.hub !== null && answer.hub !== site.cache.tip) track(pullMember(site));
  else materializeMember(site);
  if (answer.keys !== null && answer.keys.gen > prior.keys) {
    track(
      seams.receiveRelease(site.joinId, answer.keys).then((kept) => {
        if (kept === 'kept') notifyMoved(site.joinId);
        else sharingLog.info(`a release was not kept: ${kept}`);
      })
    );
  }
  redrawMemberTeam(site);
}

/**
 * Tell his hub a setup step (D4's `setup` op): once per step, and a new
 * percent no closer than {@link SETUP_NOTE_MS} to the last, because every op is
 * one hub commit. `./setup.ts`'s `report` seam. Never retried.
 */
export function noteMemberSetup(joinId: string, step: SetupStep, percent: number | null): void {
  const site = members.get(joinId);
  const client = site === undefined ? null : (r?.member?.clientFor(joinId) ?? null);
  if (site === undefined || client === null) return;
  const t = now();
  const last = site.setupSent;
  if (last !== null && last.step === step && (last.percent === percent || t - last.at < SETUP_NOTE_MS)) return;
  site.setupSent = { step, percent, at: t };
  const write = createHash('sha256')
    .update(`tortie-share-setup-v1\n${joinId}\n${step}\n${String(percent)}\n${String(t)}`)
    .digest('hex')
    .slice(0, 32);
  track(client.propose({ op: 'setup', step, percent }, write));
}

/** Start one join's coordinator: its cache read back, its folder written, its ONE hold loop. */
function startMember(join: SharedJoinRecord, orchestrator: SharedOrchestratorRecord): void {
  const seams = r?.member ?? null;
  if (seams === null || members.has(join.id)) return;
  const cacheDir = cacheDirOf(join.id);
  const cache = readCache(cacheDir);
  const site: MemberSite = {
    joinId: join.id,
    shareId: sharedProjectIdOf({ role: 'member', joinId: join.id }),
    from: join.from,
    label: join.label,
    hisMember: memberIdOf(join.dk),
    ownMember: memberIdOf(join.device.signingKey),
    clone: orchestrator.clone,
    hold: orchestrator.hold === true,
    cacheDir,
    cache,
    known: { hub: cache.tip, keys: orchestrator.keysGen, list: null },
    running: true,
    offHold: null,
    lastAnswerAt: now(),
    pulling: false,
    pullAgain: false,
    dir: null,
    folderRefusal: null,
    stopSpool: null,
    materialized: null,
    team: null,
    setupSent: null
  };
  members.set(join.id, site);
  materializeMember(site);
  redrawMemberTeam(site);
  track(runMember(site));
}

/** The keys generation to ask from, then the ONE hold loop (D32), on the join's own client. */
async function runMember(site: MemberSite): Promise<void> {
  const seams = r?.member ?? null;
  if (seams === null) return;
  const held = seams.heldKeysGen === undefined ? null : await seams.heldKeysGen(site.joinId).catch(() => null);
  if (held !== null && held > site.known.keys) site.known = { ...site.known, keys: held };
  const client = seams.clientFor(site.joinId);
  if (client === null || !site.running || !started) return;
  site.offHold = client.onHoldState(() => redrawMemberTeam(site));
  await holdLoop(site, client);
}

/** Is this site's loop still wanted? */
function wanted(site: MemberSite): boolean {
  return site.running && started;
}

/**
 * THE HOLD LOOP of one join (D9, D14, D32): ONE hold out at a time, and on
 * every answer the NEXT hold is asked as the FIRST act, before anything that
 * answer carried is served, so an ask of his that arrives while this Mac serves
 * the last answer waits one leg at most, never two (attack-wayback's echonow).
 * The next hold names what the answer SAID, so a pull still in flight never
 * makes the door answer at once again. A hold with no answer is asked again
 * after a wait that doubles; one this Mac cannot read waits
 * {@link HOLD_UNREAD_WAIT_MS}, so a door that answers nonsense is never asked
 * at its own pace.
 */
async function holdLoop(site: MemberSite, client: MemberClient): Promise<void> {
  let failures = 0;
  // The loop's first answer, and the first after holds that did not answer, is a loop starting (D30).
  let fresh = true;
  let pending = client.hold(site.known);
  while (wanted(site)) {
    const raw = await pending.catch(() => null);
    if (!wanted(site)) break;
    const answer = holdAnswerOf(raw);
    if (answer === null) {
      failures += 1;
      fresh = true;
      if (raw !== null) sharingLog.warn('a hold answer did not read');
      redrawMemberTeam(site);
      await sleep(raw === null ? (r?.holdWaitAfter ?? holdWaitAfter)(failures) : HOLD_UNREAD_WAIT_MS);
      if (!wanted(site)) break;
      pending = client.hold(site.known);
      continue;
    }
    failures = 0;
    const prior = site.known;
    site.known = { hub: answer.hub, keys: Math.max(prior.keys, answer.keys?.gen ?? 0), list: answer.list };
    // THE THIRD FIX ROUND (his ruling (b), "a held request reuses its connection"): an answer that carried NO
    // ask frees its line for what waits on that line alone, before the next hold takes it: the way back's quiet
    // answers (a screen read that ended unchanged) and his list when its revision moved. Each goes up first, on
    // the line this answer came on (the join's client takes the line the last request answered on), and the next
    // hold follows on that same line, so an idle join never holds a second line beside its hold. An answer that
    // carried asks is activity, and its next hold is out before anything (D32).
    if (answer.asks.length === 0) {
      const seams = r?.member ?? null;
      if (seams !== null) {
        await (seams.rideHold?.(site.joinId) ?? Promise.resolve()).catch(() => undefined);
        await seams.followList(site.joinId, answer.list).catch(() => undefined);
      }
      if (!wanted(site)) break;
    }
    // RE-ISSUED (D32): the next hold is out before this answer is served.
    pending = client.hold(site.known);
    serveHoldAnswer(site, answer, prior, fresh);
    fresh = false;
  }
}

function stopMember(site: MemberSite): void {
  site.running = false;
  site.offHold?.();
  site.offHold = null;
  site.stopSpool?.();
  site.stopSpool = null;
  members.delete(site.joinId);
}

/** Start a coordinator for every Orchestrator join, and stop the one of every join that is gone. */
function reconcileMembers(): void {
  const seams = r?.member ?? null;
  if (seams === null || !started) return;
  const present = new Set<string>();
  for (const { join, orchestrator } of seams.joins()) {
    present.add(join.id);
    const site = members.get(join.id);
    if (site === undefined) {
      startMember(join, orchestrator);
      continue;
    }
    site.from = join.from;
    site.label = join.label;
    const hold = orchestrator.hold === true;
    if (site.clone !== orchestrator.clone || site.hold !== hold) {
      // Phase 383 (D12): a hold taken or cleared moves where the folder is served as a new clone does.
      site.clone = orchestrator.clone;
      site.hold = hold;
      site.materialized = null;
      site.stopSpool?.();
      site.stopSpool = null;
      site.dir = null;
    }
    materializeMember(site);
    redrawMemberTeam(site);
  }
  for (const site of [...members.values()]) if (!present.has(site.joinId)) stopMember(site);
}

/** The joins move often (each list a join reads): reconcile once for a burst. */
function reconcileSoon(): void {
  if (reconcileTimer !== null) return;
  reconcileTimer = setTimeout(() => {
    reconcileTimer = null;
    reconcileMembers();
  }, 50);
  reconcileTimer.unref?.();
}

// ---------------------------------------------------------------------------
// The lifecycle, and what the window reads
// ---------------------------------------------------------------------------

/**
 * Start every coordinator this Mac has (§7.8): a hub site per `hub` row of the
 * manifest, and a hold loop per Orchestrator join. Called once by
 * `src/main/capabilities.ts`.
 */
export function startOrchestrators(deps: OrchestratorDeps): void {
  r = resolve(deps);
  started = true;
  startedAt = now();
  const host = r.host();
  if (host !== null) {
    unsubscribers.push(
      host.onSharingChanged(() => {
        redrawAllHubs();
        // A hub row whose door had no keys at the launch opens once it has them.
        track(openHubRows());
      })
    );
    unsubscribers.push(
      host.onDeviceRemoved((deviceId) => {
        const d = deviceHolds.get(deviceId);
        if (d?.timer != null) clearTimeout(d.timer);
        deviceHolds.delete(deviceId);
        redrawAllHubs();
      })
    );
  }
  if (r.member === null) sharingLog.info('no member seams were handed: no join’s hold loop runs');
  else {
    unsubscribers.push(r.member.onJoinsChanged(() => reconcileSoon()));
    if (r.member.onJoinLeft !== undefined) unsubscribers.push(r.member.onJoinLeft((joinId) => forgetMember(joinId)));
    reconcileMembers();
  }
  track(openHubRows());
}

/** Rewrite every hub folder's names and redraw its team: a Mac joined, left, or was relabelled. */
function redrawAllHubs(): void {
  for (const site of hubSites.values()) {
    if (site.dir !== null) {
      try {
        writeIdentityFiles(site.dir, site.owner, Object.fromEntries(hubLabels(site)));
      } catch {
        sharingLog.warn('could not write a shared folder’s names');
      }
    }
    redrawHubTeam(site);
  }
}

async function openHubRows(): Promise<void> {
  if (r === null) return;
  let rows;
  try {
    rows = r.manifest().listSharedProjects();
  } catch {
    sharingLog.warn('the shared projects could not be read');
    return;
  }
  for (const row of rows) {
    // A site already open is left alone: this runs again whenever the door's
    // sharing moves, for the rows whose door had no keys yet at the launch.
    if (row.role !== 'hub' || !started || r === null || hubSites.has(row.folder)) continue;
    const site = await openHubSiteOnce(row.id, row.folder).catch(() => null);
    if (site === null) continue;
    // The project's remote and branch, read again in case they moved since Make link.
    const remote = httpsRemoteOf(await warmRemote(row.folder));
    const branch = await r.readBranch(row.folder).catch(() => null);
    if (remote !== null) await site.hub.setProject({ name: row.name, remote, branch }).catch(() => null);
  }
}

/** A join's id as its cache folder is named: 16 lowercase hex, nothing else ever reaches a removal. */
const JOIN_ID = /^[0-9a-f]{16}$/;

/**
 * Leave (`./sessions.ts`'s `onSharedJoinLeft`): the join's loop stops and its
 * member cache under Tortie's own data goes. The clone and its shared folder
 * are the person's and stay (as the hub and folder stay on his Mac, Q14).
 */
function forgetMember(joinId: string): void {
  const site = members.get(joinId);
  if (site !== undefined) stopMember(site);
  if (!JOIN_ID.test(joinId)) return;
  // A folder of Tortie's own: out of the way by one rename into the trash, emptied off main's thread (`./disk.ts`).
  ownRemove(cacheDirOf(joinId));
}

/**
 * The quit's (row I3: in the disposer before the core's dispose): every spool,
 * poll and loop stopped, work in flight given at most {@link STOP_WAIT_MS}. A
 * hold in flight is not waited for: its answer is dropped.
 */
export async function stopOrchestrators(): Promise<void> {
  started = false;
  if (reconcileTimer !== null) clearTimeout(reconcileTimer);
  reconcileTimer = null;
  for (const off of unsubscribers.splice(0)) off();
  for (const site of hubSites.values()) closeHubSite(site);
  for (const site of [...members.values()]) stopMember(site);
  for (const d of deviceHolds.values()) if (d.timer !== null) clearTimeout(d.timer);
  await Promise.race([Promise.allSettled([...inflight]), sleep(STOP_WAIT_MS)]);
  hubSites.clear();
  members.clear();
  deviceHolds.clear();
}

/** Tests only: forget everything, as a fresh process would. */
export async function resetOrchestratorsForTests(): Promise<void> {
  await stopOrchestrators();
  teamListeners.clear();
  movedListeners.clear();
  remotes.clear();
  remoteReads.clear();
  opening.clear();
  making.clear();
  r = null;
}

/** The team of the Orchestrator folder `folder` names on THIS Mac (his: the project; the second Mac: the clone), or null. */
export function teamFor(folder: string): SharedTeam | null {
  const site = hubSites.get(folder);
  if (site !== undefined) return site.team ?? hubTeamOf(site);
  for (const m of members.values()) if (m.clone === folder) return m.team ?? memberTeamOf(m);
  return null;
}

/** Told when a team's drawing moves (`sharing:team`). */
export function onTeam(cb: (team: SharedTeam) => void): () => void {
  teamListeners.add(cb);
  return () => teamListeners.delete(cb);
}

/** His Mac: the hub of one shared folder, or null (`./peer-door.ts` reads it). */
export function hubFor(folder: string): Hub | null {
  return (hubSites.get(folder)?.hub as Hub | undefined) ?? null;
}

/** His Mac: why the last rules version could not be made, or null (the Shared folder line, D6). */
export function rulesProblemFor(folder: string): { path: string; reason: string } | null {
  return hubSites.get(folder)?.rules.problem ?? null;
}

/** Why a folder's copy was refused on this Mac (a planted folder or a link, D2), or null. */
export function folderRefusalFor(folder: string): string | null {
  const site = hubSites.get(folder);
  if (site !== undefined) return site.folderRefusal;
  for (const m of members.values()) if (m.clone === folder) return m.folderRefusal;
  return null;
}

/**
 * Why a rules file stopped a version (D6), as the Shared folder line says it:
 * a few words per reason word of `rulesProblem` (./state-files.ts). THE
 * INTEGRATOR wrote these, because D6 names the line and no copy file of main's
 * held it; the window draws main's sentence and composes none of it.
 */
const RULES_PROBLEM_WORDS: Readonly<Record<string, string>> = Object.freeze({
  place: 'outside rules',
  name: 'a name a rule may not have',
  long: 'too long a path',
  same: 'there twice',
  size: 'over 256 KB',
  text: 'not plain text',
  count: 'one file past 256',
  total: 'past 4 MB of rules',
  case: 'another name but for case',
  clash: 'a file where a folder is'
});

/**
 * The Shared folder line of one Orchestrator folder on his Mac (D6; the
 * integrator): the folder's own refusal (D2), else the rules file that stopped
 * a version, else null while the folder is made and its rules read. Handed to
 * the host as `PocketOrchestratorPort.folderLine` by src/main/capabilities.ts.
 */
export function folderLineFor(folder: string): string | null {
  const refused = folderRefusalFor(folder);
  if (refused !== null) return refused;
  const problem = rulesProblemFor(folder);
  if (problem === null) return null;
  return `${problem.path} is ${RULES_PROBLEM_WORDS[problem.reason] ?? 'not a rule'}, so the rules did not change.`;
}
