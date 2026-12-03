/**
 * gmux session orchestration — the Phase 2 durable session core.
 *
 * Composes the three modules built by the parallel streams:
 *   - src/main/tmux/      private-server supervisor + control-mode event bus
 *   - src/main/manifest/  SQLite durability record (rows written BEFORE spawn)
 *   - src/main/attach/    per-visible-pane `tmux attach` PTY streaming
 *
 * Boot sequence (FINAL-REPORT §2.4): ensureServer → open manifest → start
 * control client → reconcile manifest against live tmux sessions → register
 * every sessions:* / projects:* IPC handler → broadcast sessions:changed on
 * every control-client event and mutation.
 *
 * Phase 16 moved this class out of `src/main/ipc.ts` VERBATIM — that file is
 * the IPC registrar it is named for, and this is the domain it was hiding.
 * The only edits are the import paths and this paragraph.
 *
 * PHASE 378 (build/p378/SPEC.md D30, D32). The projects this Mac JOINED by a
 * link, and their sessions, are merged into `listProjects` and `listSessions`
 * after everything else, from `../sharing/sessions.ts`'s memory: never a
 * manifest row, never stamped, never attached (`attachSessionAdmitted` refuses
 * a `share:` id right after its ticket), and a joined project's tab closes
 * without stamping or deleting anything here.
 */

import type { WebContents } from 'electron';
import { randomUUID } from 'node:crypto';
import { readdir, rm } from 'node:fs/promises';
import { join, resolve as resolvePath } from 'node:path';
// PHASE 359 (build/p359/SPEC.md D1). The app's one-way quit flag, which
// getGmuxCore() reads before it boots a core. A leaf: it imports nothing.
import { appLifecycleState } from '../lifecycle';
import type {
  AddRemoteProjectInput,
  AddRemoteProjectResult,
  CaptureChoice,
  TerminalScrollByInput,
  TerminalScrollPollInput,
  TerminalScrollState,
  TerminalScrollToInput
} from '@shared/ipc';
import {
  EVT_ACTIVITY_CHANGED,
  EVT_CAPTURE_NOTICE,
  EVT_SCROLLBACK_NOTICE,
  EVT_SESSIONS_CHANGED,
  EVT_STATUS_CHANGED
} from '@shared/ipc';
import { restoreShortfall } from '@shared/restore-status';
import type {
  ScrollbackStats,
  SessionScrollbackFacts
} from '@shared/scrollback';
import type {
  CreateSessionInput,
  Project,
  RenameSessionInput,
  ResizeInput,
  Session,
  SessionRestore,
  SessionStatus
} from '@shared/types';
import {
  claudeHookDir,
  claudeHookSettingsPath,
  claudeTapStampDir,
  ensureClaudeHookSettings,
  GmuxHookServer,
  hooksEnabled,
  questionFromHookBody,
  readPreferredHookPort,
  readProcSnapshot,
  SessionActivityMonitor,
  sweepableHookName,
  sweepableStampName,
  writePreferredHookPort,
  type ActivityMonitorDeps,
  type ActivitySession
} from '../activity';
import { AttachHost } from '../attach';
import {
  // PHASE 350 (D18, D19). When this process's agent scan first answers, the
  // floor pi's inline token is composed behind (read for each row's own
  // binary since the fix round), a row's own resume composition, and the warm
  // a local pi row asks for at the first terminal bytes.
  firstScanAnswered,
  piInlineFloorFor,
  piOwnResumeArgv,
  warmDetectionAtBoot,
  warmDetectionForLocalPi
} from '../agents';
import { noteActivityNow, type ActivityNow } from './activity-now';
import { markMilestone, MILESTONES } from '../diagnostics/milestones';
// The durable writer's own failure type and its own out-of-space test
// (Phase 19 item 2). Do not write a second copy of either.
import { DurableWriteError, isOutOfSpace } from '../durable';
// Named crash points for the fault harness. A no-op on every launch that is
// not a harness launch — see fault/inject.ts.
import { faultPoint } from '../fault/inject';
import { unwatchGitRepo } from '../git';
// Phase 182. One call, and it is what a usage tap post does.
import { applyUsageTap } from '../usage';
// PHASE 374. The Antigravity plan meter's three lifetimes: the boot sweep, a
// removed session's file, and a start that failed. Leaves; none of the three
// throws, starts anything or sets a status.
import { bootAntigravityUsage, forgetAntigravitySession } from '../usage/antigravity/folder';
import { noteAntigravityDeath } from '../usage/antigravity/launch';
import {
  claimConversationId,
  closeCodexState,
  conversationClaimant,
  ManifestStore,
  onConversationReclaimed,
  releaseConversationClaims,
  defaultManifestDbPath,
  prepareManifestForBoot,
  startManifestRing,
  toSession,
  type LiveTmuxSession,
  type ManifestRingSchedule,
  type ManifestSessionRecord,
  type RestoreAttemptRecord,
  type RingTakeResult,
  type SessionIdWatch
} from '../manifest';
// PHASE 357 (build/p357/SPEC.md D19, D20). The one question this file asks of a
// store refusal: did the session list stop reading correctly? Direct rather
// than through the barrel, as ../restart does for the record type, so the
// barrel's export list stays the store builder's.
import { isManifestStopped, manifestStoppedError } from '../manifest/store';
// The one channel main uses to say a durability layer is degraded, and the
// owner of the once-per-run latch (Phase 19 item 9). Never broadcast a
// DurabilityNotice directly — the latch is the point of the module.
import { postDurabilityNotice } from '../notice';
// Phase 22 (research 29 §8.2). ADVISORY, and the import is one function that
// returns void so that nothing on either launch path can await it, fail on it
// or branch on it. See the module header for the four rules.
import { recordLaunchContext } from '../context/snapshot';
// LEAF restore modules only — ../restore/ipc imports this file (no cycles).
import { restoreRecordOf, restoreSessionInTmux } from '../restore/restore';
// PHASE 318. The phone's question id (one process-wide counter) and the pure
// read of whether a Bash hook says its command whole. Both are leaves.
import { hookBashOf } from '../reply/hook-says';
import { replyTurns } from '../reply/question-id';
import {
  resolveRestoreJournal,
  type LiveIdentity
} from '../restore/journal';
import {
  captureSessionSnapshot,
  deleteSnapshot,
  savedOutputAt,
  snapshotsDir,
  type SnapshotReason
} from '../restore/snapshots';
import {
  buildScrollbackReport,
  readScrollbackStats,
  readSessionScrollback,
  ScrollbackWatch,
  type ScrollbackServiceDeps
} from '../scrollback';
// DIRECT, not through ../settings — that barrel re-exports ../settings/ipc,
// which imports ../menu, and the registrar that owns this core already does.
import { getSettings, onSettingsUpdated } from '../settings/store';
import {
  FoldScheduler,
  foldSchedulerDepsFor,
  setLiveFoldScheduler
} from './fold-wiring';
// PHASE 152. Where the agent keeps this conversation's record, derived by the
// one resolver that answers that question. See ./record-path.ts.
import { stampRecordLocations } from './record-path';
import {
  SYNC_QUIT_TIMEOUT_MS,
  SyncQueue,
  cloudDisabledByEnv,
  unwrapArgv,
  type SyncRequest
} from '../specstory';
import * as tmux from '../tmux';
// Phase 69: the five options this boot re-asserts, selected by field from the one
// list the remote boot reads too, so the two cannot drift.
import { localReassertOptions } from '../tmux/server-options';
// PHASE 368 (build/p368/SPEC.md D1, D7). The size a pane fitted, read through
// its one validator, and the width table of this Mac's own server, which a row
// on this Mac carries so the pane draws every code point as that server does.
import { sanitizeTerminalSize, type TerminalSize } from '@shared/terminal-size';
import { localCellWidths } from '../tmux/version';
// PHASE 70. Sessions that live on another machine. This class ROUTES to them and
// owns none of their state: every remote row lives in src/main/machines, in that
// machine's own tmux server, and never in the manifest. The verbs below branch on
// which of the two a session id names, and nothing else in this file changed
// shape.
//
// The three imports are direct rather than through `../machines`, so this file's
// graph gains the exec plane and not the visible connection test, which is the
// one module there that spawns a pty.
import { isMachineConfirmed } from '../machines/confirm';
import { prepareMachine } from '../machines/prepare';
// PHASE 232. A row that did not prepare at launch is asked again, on a backoff
// and when its link answers, never on a file change; the module header says
// why that is not refusal 8's line.
import { armSignInRetry } from '../machines/sign-in-retry';
import {
  currentMachines,
  machineFieldsOf,
  machineHostKeysPath,
  machineLabelOf,
  machineRow
} from '../machines/store';
import {
  forgetRemoteRow,
  isRemoteSessionId,
  markMachineQuiet,
  onRemoteSessionsChanged,
  projectRemoteRecord,
  readyRemoteContext,
  refuseRemoteRestore,
  remoteKill,
  remoteRename,
  // PHASE 293. The badge AND the restore verdict for one row, which
  // `listRemovedSessions` stamps on a removed session whose machine is still
  // registered. It is the function `projectRemoteRecord` stamps a managed row
  // with, so a removed row and a managed one cannot carry two opinions.
  remoteSessionMachine,
  remoteSessionRow,
  remoteSessions,
  // PHASE 320.1. Where a session on another machine may be scrolled: a LIVE row
  // listed on that machine's CURRENT connection, and never a gone row. The one
  // reader is `remoteScroll` below.
  remoteScrollAddress,
  setRemotePollFocused,
  stopRemotePolls
} from '../machines/remote-sessions';
// PHASE 320.1. The one door a scroll takes to another machine: a runner that
// checks every command against a closed table before it writes. This file is
// its one scroll caller, in `remoteScroll`.
import { remoteScrollRunner } from '../machines/control-plane';
// PHASE 342 (D4b). The pair the last Prepare read, asked before a remote attach.
import { assertFarPairUsable } from '../machines/far-tmux';
// PHASE 320.1, THE SECOND BUILD (build/p3201/SPEC.md D3, D6 to D9). The two
// roads to a far pane, the attach and the control connection, kept apart: which
// one each keystroke takes (`routeKey`, handed to the attach host below), the
// wait a park makes for the attach to be quiet, and the read before a park that
// never parks a pane whose program has the screen or the mouse.
import {
  awaitRoadQuiet,
  awaitsReopen,
  forgetSession as forgetScrollRoads,
  keysSoFar,
  leaveForProgram,
  noteAnswer,
  noteParkedByUs,
  noteSettled,
  noteUnreadableConnection,
  noteWithdrawn,
  noteWritten,
  readBeforePark,
  roadFacts,
  routeKey,
  stampedRunner,
  undoRacedPark
} from '../machines/scroll-order';
// PHASE 72. The manifest handle the machine layer writes remote rows through,
// and the verb behind the restore gate. Both are direct rather than through
// `../machines`, for the same reason the three imports above are.
import {
  isRemoteRecord,
  remoteRecordOf,
  setRemoteManifest
} from '../machines/remote-record';
// PHASE 84, item 2. The end confirm for a session on a machine now promises a
// copy of the screen, and this is the function that keeps the promise. It is a
// direct import for the same reason the machines imports above are.
import { captureRemoteSessionNow } from '../machines/remote-capsule';
// PHASE 90.3. A session on another machine belongs to a folder ON THAT MACHINE.
// One pure rule decides which folder that is, and one pass puts every live
// session in the right tab. Direct imports, for the same reason the machines
// imports above are.
import {
  rehomeRemoteSessions,
  remoteProjectPathFor,
  withClosedFolderRecords
} from '../machines/remote-rehome';
// PHASE 90.3. The one check a folder on another machine gets before it becomes
// a tab. It reads that folder once and writes nothing.
import { listRemoteDir } from '../machines/dir-list';
import { pinOpenedFolder } from '../machines/write-folder';
import {
  restoreRemoteSession,
  type RemoteRestoreOutcome
} from '../machines/remote-restore';
import type { RemoteMachineContext } from '../machines/context';
// PHASE 340.1. Whether a confirm of changed details retired a machine's route
// while its launch sign-in was running, read around that one call.
import { machineRouteEpoch } from '../machines/context';
import { gmuxError, gmuxErrorPayloadOf, isGmuxError } from '../errors';
import { broadcastEvent } from '../typed-events';
import { getLog } from '../log';
// LEAF import: the ../projects barrel re-exports the clone spawner and the
// folder creator, and addProject below needs one pure name rule.
import { projectNameForPath } from '../projects/name';
// PHASE 274. The one module that answers whether two paths name ONE folder, by
// asking the filesystem for dev+ino rather than comparing two strings.
// `addProject` is its caller, and the reason is in that method's header: one
// folder spelled two ways used to mint two project rows and divide a person's
// sessions between them. LEAF — it imports node:fs and node:path and nothing
// else, and it writes nothing.
import {
  duplicateFolderGroupsAsync,
  sameFolder,
  volumeFoldsCase
} from '../fs/folder-identity';
// PHASE 274. Rule 6's guard: `sameFolder` stats a path on THIS Mac, so a row on
// another machine must never reach it. These are the same two helpers every
// other main-side reader of a project row uses.
import { isLocalTarget, targetOfProject } from '@shared/workspace-target';
// PHASE 378 (build/p378/SPEC.md D30, D32). The projects this Mac JOINED by a
// link and their sessions, which live on another Mac and reach this one through
// that Mac's door: merged into the two lists below beside the sessions of the
// machines this Mac signs in to, never in the manifest, never attached here.
import { isSharedMachineId, isSharedSessionId } from '@shared/shared-projects';
import {
  closeSharedProject,
  onSharedSessionsChanged,
  sharedProjects,
  sharedSessions
} from '../sharing/sessions';

/**
 * Scope "sessions" (Phase 35). Every error and warning from this
 * directory is one record in `<userData>/logs/app.log`. The console
 * line is unchanged for dev terminals; what is new is that a packaged
 * build keeps it.
 */
const sessionsLog = getLog('sessions');

/**
 * The manifest reads {@link projectNamingFolder} and
 * {@link logDuplicateProjectFolders} need, and nothing else.
 *
 * THEY ARE FREE FUNCTIONS AND NOT METHODS, ON PURPOSE. `addProject`'s body is
 * BORROWED off `GmuxCore.prototype` and called against a small host object in
 * `./__tests__/p93-remove-project.test.ts`, which is deliberate — booting a core
 * there would need a tmux server, an attach host and a control client, and would
 * prove the mocks rather than the method. A second method on `this` is invisible
 * to that host and breaks it at run time with a TypeError, which is exactly what
 * happened while Phase 274 was being built. Taking the two reads as a parameter
 * keeps the borrowed body honest and keeps the host object small.
 *
 * The members are written as PROPERTIES rather than as methods because
 * `./__tests__/p125-core-split.test.ts` reads this file as TEXT and treats any
 * two-space-indented `name(` as a new public method of `GmuxCore`. A method
 * signature here would be read as one, and the list that test pins is a
 * deliberate record of what `../ipc.ts` and `../capabilities.ts` call by name.
 */
interface ProjectRowReader {
  readonly getProjectByPath: (path: string) => Project | undefined;
  readonly listProjects: () => Project[];
}

/**
 * The local project row that already names this folder, or undefined.
 *
 * TWO QUESTIONS IN ORDER, AND THE ORDER IS THE COST MODEL. The byte-exact
 * `SELECT` first, because a folder spelled the way it was first opened is the
 * overwhelmingly common add and it must not pay for a walk. Only a miss asks
 * the disk.
 *
 * REMOTE ROWS ARE NEVER ASKED. `sameFolder` stats a path on THIS Mac, and a
 * remote row's path is on another machine: ../manifest/codecs.ts:163-165
 * already states the rule that no local `existsSync` may run against a far
 * path. `remote_projects` keeps `UNIQUE(machine_id, path)` byte-exact and
 * nothing in Phase 274 touches it. That is the conservative answer rather
 * than the lazy one — a far side may be Linux, and Linux is always
 * case-sensitive, so byte-exact never merges two folders that might genuinely
 * be different. A person who opens the same far folder under two spellings
 * still gets two tabs, which is today's behaviour, so nobody regresses.
 *
 * WHEN MORE THAN ONE ROW ANSWERS `'same'` — which is what a person who
 * already has a split manifest has — the FIRST in `listProjects()` order
 * wins, DETERMINISTICALLY, and the fix round narrowed what that sentence is
 * allowed to claim. That order is `ORDER BY name ASC`
 * (../manifest/projects-repository.ts:153-157) with SQLite's default BINARY
 * collation, so it is an ALPHABET and not an age:
 *
 *   - the reporter's shape, where the case difference is ABOVE the leaf
 *     (`~/source/proj` against `~/Source/proj`): both rows are named `proj`,
 *     the name comparison is a tie, and SQLite returns them in rowid order,
 *     which is insertion order, which is the older row. Driven: two rows
 *     sharing the basename `proj` came back oldest first.
 *   - the case difference IN the leaf (`<b>/split` against `<b>/Split`): the
 *     names are `split` and `Split`, which do not tie, and `'S'` is 0x53 while
 *     `'s'` is 0x73, so the CAPITALISED spelling sorts first whatever the ages
 *     are. Driven through the shipped repository: the row inserted SECOND came
 *     back first.
 *
 * An earlier version of this comment said "which is the older row" without the
 * second bullet, and the CHANGELOG promised a person "the one you opened
 * first". Both were true for the shape the phase was written about and false
 * one folder over, so both now say what actually happens. NOTHING TURNS ON IT:
 * every row in the group names the SAME folder, so whichever one wins, the
 * person lands on one tab, the same tab every time, and no second row is
 * minted. Which of two tabs they already had is the winner is the only thing
 * the order decides.
 *
 * It does NOT heal the split: their two tabs stay two tabs and their sessions
 * stay divided. See the log line in {@link logDuplicateProjectFolders}.
 *
 * `'unknown'` is not acted on. A row whose folder could not be stat'd — an
 * unmounted volume, an unreadable one — takes the same branch `'different'`
 * takes, which is exactly the behaviour before this phase, so an unreadable
 * row cannot regress anybody.
 */
function projectNamingFolder(
  manifest: ProjectRowReader,
  abs: string
): Project | undefined {
  const exact = manifest.getProjectByPath(abs);
  if (exact !== undefined) return exact;
  for (const row of manifest.listProjects()) {
    if (!isLocalTarget(targetOfProject(row))) continue;
    if (sameFolder(row.path, abs) === 'same') return row;
  }
  return undefined;
}

/**
 * One log line per folder that already has more than one project row, written
 * once, at manifest open, and NOTHING AT ALL when there are none.
 *
 * WHY A LOG LINE AND NOT A SURFACE. Phase 274 stops a second row being minted
 * and deliberately ships no heal: a merge has to move four manifest columns
 * and nine localStorage record sets together, main cannot reach localStorage,
 * and a half-applied merge leaves a person whose manifest says `Source` and
 * whose split layout, tree expansion, editor width, recents, history scope,
 * Context agent choice and eight SCM collapse keys all still say `source` —
 * every one of them silently defaulting. The measured population is zero: read
 * from a COPY of the operator's live manifest and never from his own, nine local
 * project rows, ZERO folders holding more than one row, every stored spelling
 * already equal to its canonical one, every one of the nine on a case-folding
 * volume, and zero of the 34 distinct `sessions.project_path` spellings
 * resolving to an open project under a different spelling. The defect is LATENT
 * on that manifest rather than active. Shipping an irreversible durable write
 * over a person's manifest, at app open, without asking, for a population of
 * zero, is the shape this repository's rules exist to prevent. A new
 * user-visible surface would earn a native-menu obligation and a design pass,
 * which a durability phase does not pay for on a population of zero.
 *
 * THE VOLUME'S ANSWER IS PART OF THE LINE because "these two strings are one
 * folder" is otherwise an unfalsifiable claim in a log, and because it is what
 * tells a reader whether they are looking at a case-folding volume or at a
 * symlink.
 *
 * It can throw nothing a boot would notice: every syscall inside
 * `duplicateFolderGroups` and `volumeFoldsCase` is already wrapped, and the
 * whole call sits in a catch at the one place it is made.
 */
async function logDuplicateProjectFolders(
  manifest: ProjectRowReader
): Promise<void> {
  const paths = manifest
    .listProjects()
    .filter((row) => isLocalTarget(targetOfProject(row)))
    .map((row) => row.path);
  const groups = await duplicateFolderGroupsAsync(paths);
  for (const group of groups) {
    const folder = group[0] as string;
    sessionsLog.warn(
      `one folder has ${String(group.length)} project rows ` +
        // `volumeFoldsCase` is synchronous and that is deliberate here: it is
        // reached ONLY when a group exists, which is the anomaly this line is
        // about, and only for a path the walk above has just proved reachable.
        // The per-row cost, which is the part that had to come off the main
        // thread, is the grouping.
        `(volume case: ${volumeFoldsCase(folder)}): ${group.join(' | ')}`
    );
  }
}

/**
 * PHASE 90.3. One session on another machine, drawn against the folder it is
 * really in ON THAT MACHINE. PURE.
 *
 * Every row an earlier build wrote carries this Mac's project folder in
 * `projectPath`, and the window groups sessions into tabs by comparing that
 * field with a project's path. Left alone, one of those rows appears under a tab
 * whose sidebars are showing a folder on a different computer.
 *
 * The rule is `remoteProjectPathFor` in `../machines/remote-rehome.ts`, which is
 * the same rule the manifest correction uses, so what a person sees and what the
 * manifest records cannot disagree. A row that already names a folder on that
 * machine is returned unchanged, object identity included.
 */
function atHomeOnItsMachine(session: Session): Session {
  if (session.machine === undefined) return session;
  const home = remoteProjectPathFor(session.projectPath, session.cwd);
  return home === session.projectPath ? session : { ...session, projectPath: home };
}

/**
 * PHASE 293, finding F1. One REMOVED session, as the session manager's Past tab
 * reads it. It reads the machines file's memory and the feed's maps and writes
 * nothing durable. Asking the restore gate about a machine this run has not
 * polled yet seeds that machine's empty feed state in memory, which is what
 * `listSessions` below already does for every managed row on it.
 *
 * `toSession` never sets `Session.machine`, and until this phase that did not
 * show: the old Past Sessions modal drew one flat list. The sheet groups by
 * folder AND machine, and `targetOfSession` composes a target from `machine`
 * and nothing else. So a removed session on a machine that is STILL registered
 * carried neither `machine` nor `machineGone`, read as a session on this Mac,
 * grouped under this Mac, and a restore from it would have asked to open a
 * LOCAL folder with another machine's path. That is the Phase 90.3 defect
 * arriving by a second door.
 *
 * The three cases, and each keeps what it had:
 *
 *   a row on this Mac                 toSession, unchanged
 *   a row whose machine was removed   toSession, unchanged: it carries
 *                                     `machineGone`, and a machine id here would
 *                                     be an id a renderer looks up and finds
 *                                     nothing behind (../manifest/codecs.ts)
 *   a row on a registered machine     toSession, plus the machine, re-homed
 *
 * NOT THROUGH `projectRemoteRecord`, on purpose. That function replaces the
 * status with what the machine says now, and a removed row reading
 * `restorable` or `unknown` is no longer a Past row. It also builds a session
 * from eight named fields, which would drop the conversation id, `removedAt`
 * and the closed tab the list orders and draws by.
 *
 * `remoteSessionMachine(id, sessionId)` carries the restore verdict main's own
 * restore asks (`refuseRemoteRestore` reads the same `remoteRestoreVerdictFor`),
 * so the button the sheet draws and the verb behind it cannot disagree.
 */
function removedSessionOf(rec: ManifestSessionRecord): Session {
  const session = toSession(rec);
  const machineId = rec.machineId;
  if (machineId === undefined || machineId === LOCAL_MACHINE) return session;
  if (rec.machineTombstone !== undefined) return session;
  return atHomeOnItsMachine({
    ...session,
    machine: remoteSessionMachine(machineId, rec.id)
  });
}

// The pure launch and reconcile decisions (Phase 42 stage 5). This class is
// the orchestrator: it runs the execs and the writes, and asks these two
// modules what the launch or the judgement should be.
// PHASE 48. The last words of a dead pane, as one pure function beside this
// file. The reaper is its only caller.
import { exitDetailFrom } from './exit-detail';
// PHASE 293. The two refusals main makes for itself, as one pure leaf beside
// this file: an End on a removed row and a Remove on a live local one. This
// class owns the throw and the error code; the leaf owns whether and what.
import { endRefusal, removeRefusal } from './lifecycle-gate';
// PHASE 323. What End ends after the hang-up: the session's tree, read while
// its panes are alive, and the processes in the groups the hang-up was aimed at
// that outlived it, each proved the same process before it is signalled. Pure
// plus injected; `endTreeDeps` below is the one real reader and signal.
import {
  defaultEndDeps,
  endHangupSurvivors,
  livePanesVia,
  parsePaneRoots,
  readSessionTree,
  sessionPanesArgv,
  TREE_READ_TIMEOUT_MS,
  type EndDeps,
  type SessionTree
} from '../proc/session-tree';
// PHASE 125. The fail closed durability gate, as its own leaf. It imports
// nothing from this file: it learns whether the core is disposed and how to
// build the refusal through the object the constructor hands it.
import {
  MUTATION_JOIN_DEADLINE_MS,
  MutationLedger
} from './mutation-ledger';
// PHASE 125. The local create, 520 lines, behind the same gate it always had.
// `isDirectory` lives there because the create path is two of its three
// readers; addProject below is the third.
import {
  createLocalSession,
  isDirectory,
  type CreateLocalDeps
} from './create-local';
// PHASE 125. The conversation id feed: the create-time harvest, the boot
// rescue and the Phase 32 reclaim correction. It imports nothing from this
// file and takes the three maps it shares with this class by reference.
import {
  cachedAgentVersion,
  handleConversationReclaim,
  resumeIdHarvests,
  startIdCapture,
  type IdHarvestDeps
} from './id-harvest';
// PHASE 350. The pi arm of Phase 331's inline switch pass. It cannot run at the
// first refresh, where Phase 331's runs, because no version has been read then;
// boot() runs it once, when the agent scan first answers.
import { repairPiInlineOnce } from './inline-repair';
// PHASE 125. The snapshot pass and the manifest generation the quit and sleep
// paths take. The ORDER shutdownGmuxCore runs them in stays in this file.
import {
  snapshotAllSessions,
  takeManifestGenerationOnQuit,
  takeManifestGenerationOnSuspend,
  type QuitGenerationDeps
} from './quit-generation';
// PHASE 141. The verb for a session whose agent left its shell running, the
// guard that runs at the moment of the press, and the one function that may
// bind a conversation to a row on that path. It imports nothing from this
// file: it reads the core through the harvest feed's own dependency object,
// which this class already builds.
import {
  ResumeInPlaceService,
  type ResumeInPlaceResult
} from './resume-in-place';
// PHASE 326. An attach to a session on another machine waits for that machine
// to list it, bounded, and never looks for it on this Mac's server. The policy
// and its injected dependencies are in ./far-attach.ts, which imports nothing
// from `../tmux`.
import {
  AttachTickets,
  awaitFarBinding,
  defaultFarAttachDeps,
  farBindingRefusal,
  REMOTE_ATTACH_BIND_WAIT_MS,
  type FarAttachDeps,
  type RemoteSessionRow
} from './far-attach';
// PHASE 360, HIS SECOND RULED ROUND (2026-11-16). The one rule that says which
// machine a create runs on, asked by `createSession` below so its stopped check
// covers exactly the creates the local create runs on this Mac.
import { createMachineIdFor, snapshotRecipeOf } from './launch-plan';
import {
  claimStrengthOf,
  identityProbeNeeded,
  identityProbeVerdict,
  listAttemptOutcome,
  LOCAL_MACHINE,
  restoredStatus,
  retainedBindings,
  staleCreateIds,
  statusFlipActions,
  unreachableFlips,
  type MachineId
} from './reconcile-plan';

// ---------------------------------------------------------------------------
// Broadcast helper — every event goes to every window (single-window app,
// but reloads/devtools can briefly hold more than one).
// ---------------------------------------------------------------------------

// Phase 16 (G1, event half): this was the fourth hand-written copy of the
// "send to every live window" loop. It is now the one in ../typed-events —
// same channels, same payloads, same isDestroyed() guard.
const broadcast = broadcastEvent;

// ---------------------------------------------------------------------------
// GmuxCore — owns manifest + control client + attach host + id maps
// ---------------------------------------------------------------------------

const REFRESH_DEBOUNCE_MS = 150;

/**
 * Retry cadence while the local server is unreachable (Phase 67). Each retry
 * IS a fresh probe: the first one that completes flips the rows out of
 * 'unknown' through the ordinary reconcile, so recovery needs no extra path.
 * A fast-failing socket therefore probes at 0.5 Hz, and a hung one
 * serializes behind the 10 s exec timeout.
 */
const UNREACHABLE_RETRY_MS = 2_000;

/**
 * Cadence of the all-sessions activity poll. 1 Hz while a window has focus —
 * measured at 2.75 ms CPU for 16 panes, i.e. 0.28 % of one core — and half
 * that when nothing is focused, because nobody is looking at the dots.
 */
const STATUS_POLL_MS = 1_000;
const STATUS_POLL_IDLE_MS = 2_000;

/** How long a create may claim to still be in flight — see createsInFlight. */
const CREATE_IN_FLIGHT_MAX_MS = 60_000;

/**
 * How many machines the launch sign-in talks to at once (Phase 232).
 *
 * Four is CLAUDE.md's own ceiling for probes running side by side, and it is
 * more than any fleet the operator has. It is a headroom number rather than a
 * safety number: the safety is that every row still passes the confirm gate
 * inside `prepareMachine` before anything is composed.
 */
export const LAUNCH_SIGN_IN_CONCURRENCY = 4;

/**
 * The answer for a session with no pane Tortie can scroll (Phase 95).
 *
 * It is a fact rather than a failure, so it is a value rather than a throw.
 * Every number is 0 and every flag is false, which is what the scrollbar
 * already draws nothing for.
 *
 * Since Phase 320.1 a session on another machine is NOT an ordinary case of it:
 * it scrolls over that machine's live connection (see `remoteScroll`). It
 * answers this only when its machine will have no connection in this run, or
 * when the session has ended there, which is a session on this Mac that is not
 * running by another name.
 */
const NO_PANE_HERE: TerminalScrollState = {
  hasPane: false,
  position: 0,
  history: 0,
  rows: 0,
  cols: 0,
  frameHistory: null,
  inMode: false,
  innerAlt: false,
  innerMouse: false
};

/**
 * The answer for a session on another machine whose live connection is not up
 * right now (Phase 320.1, D3): opening, reconnecting, dropped, a pass on the new
 * connection not yet complete, or a command that failed or took over 5 s.
 *
 * A VALUE, NEVER A THROW. A throw here is Phase 95's defect back: Electron
 * printed a handler stack trace once a second for every mounted pane, and
 * `probe:p95` step 4 counts exactly those lines. It is `NO_PANE_HERE`'s shape
 * with one flag, so a reader that does not know the flag still draws nothing,
 * and the surface, which does, asks again instead of stopping.
 */
const PANE_NOT_REACHABLE_NOW: TerminalScrollState = {
  ...NO_PANE_HERE,
  unreachable: true,
  // Phase 320.1's second build, D5: main orders this session's keystrokes, so
  // the renderer sends every one straight, whatever this answer says.
  keysOrderedInMain: true
};

/**
 * What a scroll of a session on another machine can do to its pane (Phase
 * 320.1's second build, D3 and D6), which decides how it is ordered against
 * that session's keystrokes in `remoteScroll`:
 *
 *  - `read`: a read and nothing else (the poll, and a relative scroll of 0).
 *  - `park`: may put a live pane into copy mode (a scroll up, a move to a
 *    position above live).
 *  - `unpark`: can only move a parked pane or return it to live (a scroll
 *    down, a move to live, the explicit return).
 */
type RemoteScrollKind = 'read' | 'park' | 'unpark';

/**
 * The connection generation, per machine, whose first failed scroll has been
 * logged (Phase 320.1, D10): one line per machine per connection, so a pane
 * polled once a second over a connection that stopped answering does not write
 * one a second. Module level rather than a field of the core because it is a
 * log's memory, and the scroll methods are also driven off the prototype.
 */
const remoteScrollFailureLogged = new Map<string, number>();

/**
 * Say once per connection that a scroll on a machine failed. The line carries
 * the machine id and the error's code word and NOTHING ELSE: no argv, and no
 * byte the far side answered, because a far answer is that machine's text.
 */
function noteRemoteScrollFailed(
  machineId: string,
  generation: number,
  err: unknown
): void {
  if (remoteScrollFailureLogged.get(machineId) === generation) return;
  remoteScrollFailureLogged.set(machineId, generation);
  const code = gmuxErrorPayloadOf(err)?.code ?? 'no code';
  sessionsLog.info(
    `a scroll of a session on ${machineId} got no answer over its live ` +
      `connection (${code}), so that pane reads as not reachable until one ` +
      `does. Said once per connection.`
  );
}

/**
 * Server options resources/gmux-tmux.conf sets that gmux cannot afford to
 * have wrong — a tmux server left running from an OLDER conf never re-reads
 * the file, so every boot re-asserts them on the private socket.
 *
 *  - remain-on-exit failed (§6.6): keeps a failed pane alive long enough for
 *    the reaper to read #{pane_dead_status} and record the real exit code.
 *  - mouse off: tmux must not own the mouse. `on` turns xterm mouse reporting
 *    on, which hands every click to the tmux server — a right-click then
 *    opens tmux's pane menu on top of gmux's native one, and a plain drag
 *    becomes a tmux copy-mode selection instead of an xterm one.
 *  - copy-mode-position-format '' and a neutral mode-style (Phase 12.3):
 *    gmux scrolls a session by driving copy-mode, and tmux would otherwise
 *    paint its own amber "[38/261]" box over the transcript's top-right
 *    corner — tmux chrome and tmux vocabulary, in a UI that shows neither.
 *  - exit-empty off: the private server must outlive its last session. tmux's
 *    own default is `on`, so a server that came up without our conf ends the
 *    moment the user closes their last session, and with it the socket every
 *    later launch expects to find. This was measured and then left unhandled
 *    until the Phase 19 fix round: a server started without the conf runs
 *    `exit-empty on`, and setting `history-limit` on it afterwards left
 *    `exit-empty` on. It is re-asserted here, warm server or cold, because
 *    unlike history-limit it is never a user preference and there is no value
 *    other than `off` that Tortie can work with.
 *  - history-limit (Phase 13.7) is the one entry sourced from SETTINGS rather
 *    than a literal, and it is the one where drift is invisible: the conf's
 *    number wins on a server that outlived a settings change, and the user
 *    would see their new depth ignored for days with nothing to look at.
 *
 * PHASE 69 moved the list itself to ../tmux/server-options.ts, where the remote
 * boot reads the same rows. `localReassertOptions()` returns these five, in this
 * order, selected by field rather than copied, so the two lists cannot drift. The
 * names, the values, the order and the `-g` flag below are what they were at
 * `ab94847`, and the local sequence is byte for byte unchanged.
 */

/**
 * Push the configured scrollback depth onto the private server.
 *
 * `set-option -g` is the ONLY lever that works. Measured on 3.6a:
 *   - it takes effect immediately for panes created afterwards, with no
 *     server restart and no reattach — including every session brought back
 *     by Restore, because `restoreSession` runs `tmux new-session -d`;
 *   - `set -p history-limit` on a live pane exits 0 AND echoes back from
 *     `show -p`, and is completely inert. The boundary is PANE CREATION, so
 *     nothing here can deepen or shrink a session that is already running.
 */
async function applyHistoryLimit(lines: number): Promise<void> {
  await tmux
    .execTmux(['set-option', '-g', 'history-limit', String(lines)])
    .catch((err: unknown) => {
      sessionsLog.warn(
        `could not set history-limit: ${(err as Error).message}`
      );
    });
}

async function assertServerOptions(): Promise<void> {
  for (const row of localReassertOptions()) {
    await tmux
      .execTmux(['set-option', '-g', row.name, row.value])
      .catch((err: unknown) => {
        sessionsLog.warn(
          `could not set ${row.name}: ${(err as Error).message}`
        );
      });
  }
  await applyHistoryLimit(getSettings().scrollbackLines);
}

// ---------------------------------------------------------------------------
// The pure decisions (Phase 42 stage 5) — moved, not changed
//
// The launch and reconcile judgements this class used to hold inline live in
// ./launch-plan.ts and ./reconcile-plan.ts, where each has a direct unit
// test. The three that were already public API (Phases 19 and 29) are
// re-exported here so every existing import path keeps working.
// ---------------------------------------------------------------------------

export {
  claimStrengthOf,
  restoredStatus,
  snapshotFailureNotice,
  type UnwrittenSnapshot
} from './reconcile-plan';

export class GmuxCore {
  readonly manifest: ManifestStore;
  readonly control: tmux.TmuxControlClient;
  readonly attachHost: AttachHost;

  /** manifest session id → live tmux `$-id` (rebuilt on every reconcile). */
  private readonly liveIds = new Map<string, string>();
  /**
   * PHASE 316. What the activity feed last said about each session — the
   * question, the choice and the last output — written BESIDE the broadcast
   * from the same updates, so main can answer the phone what the renderer is
   * drawing. It is not a status and nothing derives one from it. See
   * ./activity-now.ts.
   */
  private readonly activityNow = new Map<string, ActivityNow>();
  /** live tmux `$-id` → manifest session id. */
  private readonly byTmuxId = new Map<string, string>();
  /** Pending session-id harvests (Phase 13.5), cancelled on kill/shutdown. */
  private readonly idCaptureWatches = new Map<string, SessionIdWatch>();
  /**
   * PHASE 323. The process table reader, the identity re-read, the signal and
   * the clock End's ending of what the hang-up left running is given. The unit
   * test's fake core replaces it; nothing else does.
   *
   * THE SECOND FIX ROUND's pane check asks THIS app's server, the one that
   * answered the tree read, for the panes it still shows, within a read's
   * bound, before any signal: a session whose window another session still
   * shows was never hung up (research in build/p323/SPEC.md §As built). Only
   * "no server running" confirms the server is gone (Phase 67's verdict), and
   * any other failure signals nothing on that poll.
   */
  private readonly endTreeDeps: EndDeps = defaultEndDeps(
    livePanesVia(
      (argv) => tmux.execTmux(argv, { timeoutMs: TREE_READ_TIMEOUT_MS }),
      (err) => tmux.serverProbeVerdict(err) === 'no-server'
    )
  );
  /** Session ids with a restore in flight ("Restore all" double-clicks). */
  private readonly restoresInFlight = new Set<string>();
  /**
   * Whether the restore journal has been resolved this launch (item 7). Once,
   * on the first refresh: after that the journal only holds attempts this
   * process made, and this process closes its own.
   */
  private journalResolved = false;
  /**
   * Session id → the instant its create started, for creates whose manifest
   * row exists but whose tmux session does not yet (§2.4 Step 0 writes the
   * row FIRST). A reconcile running in that window finds no live session for
   * the row and would mark it 'restorable' — the just-created session then
   * refuses to attach. Timestamped rather than a bare set so a create that
   * dies between the row and the spawn cannot exempt its row FOREVER; see
   * pruneStaleCreates().
   */
  private readonly createsInFlight = new Map<string, number>();
  /**
   * The manifest backup ring's timer (Phase 20 item 2), or null when boot has
   * not reached it yet.
   *
   * The core owns it because the core owns the two things it needs: the open
   * manifest connection the change test reads, and the knowledge of whether a
   * create or a restore is in flight. Its poll is unref'd, so it can never hold
   * the process open.
   */
  private ringSchedule: ManifestRingSchedule | null = null;
  /** Live tmux `$-id`s proven NOT to be ours — see identify(). */
  private readonly foreignTmuxIds = new Set<string>();
  /** Last cols×rows pushed per session — see resizeSession (Phase 12.11). */
  private readonly lastGeometry = new Map<string, string>();
  /**
   * PHASE 368 (build/p368/SPEC.md D2). The last size a pane was fitted at, in
   * any window and for any session: every `resizeSession` sets it, and so does
   * every attach that carried a size. It is what an attach, a create or a
   * restore that names no size of its own is made at, because a create with no
   * size used to be made at tmux's 80 by 24 and then fitted a moment later, a
   * size change the session's program saw while it drew.
   *
   * NULL UNTIL A PANE HAS FITTED, and then a create keeps today's 80 by 24.
   * Read as `?? null` everywhere, because the seam tests borrow these methods
   * onto a plain object on which no field initializer ran.
   */
  private lastFittedSize: TerminalSize | null = null;

  /** Phase 13: per-agent activity detection (src/main/activity). */
  readonly activity: SessionActivityMonitor;
  /**
   * Phase 141. The one verb for a session whose agent left its shell running.
   *
   * It holds a FACT per session and never a status, so it has no path to
   * `applyDetectedStatus` and none to a dot. The activity poll hands it the
   * two edges and it decides everything after them.
   */
  readonly resumeInPlace: ResumeInPlaceService;
  /**
   * Phase 138. Turns a turn boundary into at most one fold per session per
   * minute. It holds no timer of its own beyond a settle timer armed by a
   * boundary, so a fleet that is idle costs nothing.
   */
  readonly fold: FoldScheduler;
  /** Loopback channel for injected agent hooks (claude only, §3). */
  readonly hookServer: GmuxHookServer;
  /**
   * PHASE 200. The hook server's shutdown, started by `dispose()` and awaited
   * by `shutdownGmuxCore()`. Null until a dispose has run.
   */
  private hookShutdown: Promise<unknown> | null = null;

  /** Depth last pushed to the server — see the settings subscription. */
  private appliedScrollbackLines = getSettings().scrollbackLines;
  private unwatchSettings: (() => void) | null = null;
  /**
   * Phase 32. Unsubscribes the reclaim handler registered in the
   * constructor; called in dispose() so a settle landing after teardown
   * cannot touch a closed manifest.
   */
  private unsubscribeReclaims: (() => void) | null = null;

  /**
   * Phase 13.7. Latches the one notice scrollback is allowed to volunteer:
   * a session has started DISCARDING output. Fed by the 1 Hz poll it already
   * runs — no timer, no extra tmux call.
   */
  private readonly scrollbackWatch = new ScrollbackWatch({
    nameOf: (sessionId) =>
      this.manifest.getSession(sessionId)?.name ?? null,
    emit: (notice) => broadcast(EVT_SCROLLBACK_NOTICE, notice)
  });

  /**
   * Phase 15. The session-end SpecStory flush (research 13 §1.2), queued so a
   * quit with a dozen captured sessions runs two CLIs at a time instead of
   * twelve, and so the quit path has ONE thing to wait on.
   *
   * Only failures speak. A successful sync is the normal case and produces
   * nothing at all — no toast, no log line, no badge.
   */
  private readonly syncQueue = new SyncQueue((outcome, req) => {
    const sessionId = this.syncOwners.get(req) ?? null;
    this.syncOwners.delete(req);
    if (outcome.ok) return;
    const rec = sessionId !== null ? this.manifest.getSession(sessionId) : undefined;
    sessionsLog.warn(
      `specstory sync failed for ${rec?.name ?? sessionId ?? req.cwd}: ` +
        `${outcome.message ?? 'no reason given'} (${outcome.argv.join(' ')})`
    );
    if (rec === undefined || outcome.message === null) return;
    broadcast(EVT_CAPTURE_NOTICE, {
      kind: 'sync-failed',
      sessionId: rec.id,
      sessionName: rec.name,
      message: outcome.message
    });
  });
  /** Which session each queued sync belongs to (the queue stays generic). */
  private readonly syncOwners = new Map<SyncRequest, string>();

  /**
   * Phase 70. Unsubscribes the remote-row listener registered in the
   * constructor, so a poll landing after teardown cannot broadcast.
   */
  private unsubscribeRemote: (() => void) | null = null;

  /**
   * PHASE 378. Unsubscribes the shared-sessions listener registered in the
   * constructor, so a joined project's list landing after teardown cannot
   * broadcast.
   */
  private unsubscribeShared: (() => void) | null = null;

  private refreshTimer: NodeJS.Timeout | null = null;
  /**
   * True while the local machine is unreachable (Phase 67). It exists for the
   * LOG only, so that a retry running every 2 s writes one line when the link
   * drops and one when it comes back, instead of a line every 2 s for as long
   * as the outage lasts. No status is ever read from it.
   */
  private localUnreachable = false;
  private statusTimer: NodeJS.Timeout | null = null;
  private sessionsBroadcastTimer: NodeJS.Timeout | null = null;
  private statusPollMs = STATUS_POLL_MS;
  private statusPollBusy = false;
  private disposed = false;
  /**
   * PHASE 350 (build/p350/SPEC.md D18). Set by the first terminal chunk with
   * bytes, so the pi warm on that edge is asked once per process. Its own flag,
   * and never the diagnostics milestone, which is a measurement and not a
   * switch.
   */
  private piWarmAsked = false;

  /**
   * Phase 116, refusal site B, moved to ./mutation-ledger.ts by Phase 125.
   *
   * The ledger holds the shutdown flag and the set of admitted mutations.
   * Every mutator still reads and writes through this class, and the three
   * verbs below delegate in one line each.
   */
  private ledgerSlot: MutationLedger | null = null;

  /**
   * The ledger, built on first use rather than in a field initializer.
   *
   * It is lazy on purpose. Several seam tests in this tree borrow the real
   * methods off `GmuxCore.prototype` and run them against a plain object made
   * with `Object.create`, which runs no field initializer at all. A getter is
   * reached the same way on both, so the refusal proof in
   * `__tests__/core-singleton.test.ts` drives the real gate rather than a
   * stand-in. `this.disposed` is undefined on such an object, which reads as
   * false, exactly as it did when the guard was written inline.
   */
  private get ledger(): MutationLedger {
    this.ledgerSlot ??= new MutationLedger({
      isDisposed: () => this.disposed === true,
      refusalFor: (entry) => shutdownRefusal(entry)
    });
    return this.ledgerSlot;
  }

  /**
   * True from the moment `shutdownGmuxCore()` has settled the boot. Main
   * process code that already holds a core reference, e.g. the tray or a
   * timer, reaches the mutators without passing `getGmuxCore()`, so the
   * instance carries its own answer rather than trusting the module gate
   * alone. The four synchronous mutators read it inline, as they always did.
   */
  private get shuttingDown(): boolean {
    return this.ledger.shuttingDown;
  }

  /**
   * PHASE 326. Which attach to each session is the one still wanted, and the
   * one signal a quit aborts every far attach's wait with.
   */
  private attachTicketsSlot: AttachTickets | null = null;

  /**
   * The tickets, built on first use rather than in a field initializer, for
   * the reason the ledger is: seam tests borrow the real methods off
   * `GmuxCore.prototype` onto a plain `Object.create` object, which runs no
   * field initializer, and `beginShutdown` and `detachSession` reach this on
   * such an object.
   */
  private get attachTickets(): AttachTickets {
    this.attachTicketsSlot ??= new AttachTickets();
    return this.attachTicketsSlot;
  }

  /** PHASE 326. What a far attach's wait reads the machine layer through. */
  private farAttachDepsSlot: FarAttachDeps | null = null;

  /**
   * The far attach's dependencies, built on first use for the ledger's reason
   * above, which is also what lets a seam test hand in its own.
   */
  private get farAttachDeps(): FarAttachDeps {
    this.farAttachDepsSlot ??= defaultFarAttachDeps();
    return this.farAttachDepsSlot;
  }

  /**
   * PHASE 125. What ./id-harvest.ts reads this class through. Built once in
   * the constructor, because two of its five members are assigned there.
   */
  private readonly harvestDeps: IdHarvestDeps;

  /**
   * PHASE 125. What ./create-local.ts reads this class through. Built once in
   * the constructor, because three of its eight members are assigned there.
   */
  private readonly createDeps: CreateLocalDeps;

  /**
   * PHASE 125. What ./quit-generation.ts reads this class through. Built once
   * in the constructor. `ringSchedule` is a getter because the field is null
   * until boot reaches it.
   */
  private readonly quitDeps: QuitGenerationDeps;

  /**
   * Diagnostic tap: called with (sessionId, byteLength) for every term:data
   * flush the attach host sends. Used by the smoke harness to assert bytes
   * really flow through main; never wired in production.
   */
  onTermData: ((sessionId: string, byteLength: number) => void) | null = null;

  /**
   * Tap for the ONE surface outside the renderer that needs session truth:
   * the menu-bar status item (Phase 12.85, src/main/tray). It sees exactly
   * what sessions:changed carries, because broadcastSessions() is the single
   * choke point every mutation and every activity flip funnels through.
   */
  onSessionsBroadcast: ((sessions: Session[]) => void) | null = null;

  /**
   * PHASE 357 (build/p357/SPEC.md D19). The last list {@link listSessions}
   * composed and returned, read only once the store has refused with
   * `MANIFEST_STOPPED`: the window, the tray and the phone then keep the list
   * that read cleanly instead of a throw from a timer. Null until a compose
   * returns. A seam test's plain or `Object.create` host runs no field
   * initializer and reads it as undefined, which `?? []` treats the same.
   */
  private lastCleanList: Session[] | null = null;
  /** PHASE 357. The same, for {@link listProjects}. */
  private lastCleanProjects: Project[] | null = null;

  /**
   * PHASE 316. What the activity feed last said about one session: the
   * question it is asking, the choice it drew and when tmux last saw output.
   * A READ of the map written beside the `activity:changed` broadcast; it
   * answers undefined for a session the feed has said nothing about. The
   * phone's door reads it (src/main/pocket/facts.ts) and nothing else does.
   */
  activityOf(sessionId: string): ActivityNow | undefined {
    return this.activityNow.get(sessionId);
  }

  /**
   * PHASE 318. The live tmux `$-id` of a session on this Mac, or null when it
   * has none (not running, or on another machine). A READ of the map every
   * reconcile rebuilds; the phone's reply reads it before its reading and
   * again in its final check, so a session replaced underneath a press is
   * never typed into (build/p318/SPEC.md §5.6, §Revision R12).
   */
  tmuxIdOf(sessionId: string): string | null {
    return this.liveIds.get(sessionId) ?? null;
  }

  /**
   * PHASE 357 (build/p357/SPEC.md D22). Whether the store has stopped because
   * the session list stopped reading correctly. A READ of the store's latch
   * itself, which touches no SQLite, so it is true whichever path latched it:
   * a timer, an IPC call, a remote pass or the ring's fingerprint. The phone's
   * door asks it before any other read (../pocket/facts.ts).
   */
  manifestStopped(): boolean {
    return this.manifest.stoppedReading();
  }

  private constructor(manifest: ManifestStore) {
    this.manifest = manifest;
    // PHASE 125. The maps are handed over BY REFERENCE, so the feed and this
    // class read and write the same entries. Copying them here would change
    // the behaviour, which is the one thing this move must not do.
    this.harvestDeps = {
      manifest,
      liveIds: this.liveIds,
      idCaptureWatches: this.idCaptureWatches,
      isDisposed: () => this.disposed,
      broadcastSessions: () => {
        this.broadcastSessions();
      }
    };
    // PHASE 72. The machine layer writes remote session rows through this one
    // handle rather than opening a second connection to a database this process
    // already holds open for writing. It is taken away again in dispose(), so a
    // poll landing after teardown cannot write to a closed manifest.
    setRemoteManifest(manifest);
    this.attachHost = new AttachHost({
      tmuxBin: tmux.getTmuxContext().bin,
      confPath: tmux.resolveConfPath(),
      // The socket the supervisor RESOLVED, not the constant. They are the
      // same string for every launch a user makes, and the fault harness moves
      // it on purpose so it can crash the app against a server that holds none
      // of the user's work. An attach client left on the constant would then be
      // talking to a different tmux server than the rest of the app.
      socketName: tmux.getTmuxContext().socket,
      onData: (sessionId, byteLength) => {
        // Phase 163: first bytes, the last startup milestone. One Set lookup
        // per chunk after it lands, and nothing else on this edge.
        if (byteLength > 0) markMilestone(MILESTONES.firstBytes);
        // PHASE 350 (D18). Once per process, at the first chunk with bytes:
        // the one memoised agent scan starts here when the manifest holds a pi
        // row on this Mac a person would see, so pi's floor is read for the
        // pass and the next restore, and never at boot, where Phase 164
        // measured the probes slowing the first attach. The chunk has already
        // been sent to its window. A failure is one log line and changes
        // nothing about the terminal.
        if (byteLength > 0 && !this.piWarmAsked) {
          this.piWarmAsked = true;
          try {
            warmDetectionForLocalPi(this.manifest.listSessions());
          } catch (err) {
            sessionsLog.warn(
              `the pi version read at the first terminal bytes did not start: ${(err as Error).message}`
            );
          }
        }
        this.onTermData?.(sessionId, byteLength);
      },
      onExit: (sessionId, _exitCode, expected) => {
        if (!expected) void this.handleUnexpectedAttachExit(sessionId);
      },
      // PHASE 320.1, THE SECOND BUILD (build/p3201/SPEC.md §6.4, D6 to D8).
      // Asked for every keystroke to a session on ANOTHER machine, before the
      // host would write it to the attach, and never for one on this Mac. True
      // means the key has already been written to that machine's control
      // connection, behind a cancel, because the pane is or may be scrolled back
      // or a scroll is on its way, or that it is kept for that connection to
      // come back (the fix round, F4); the host then writes nothing.
      routeRemoteInput: (sessionId, data) => routeKey(sessionId, data) !== 'attach',
      // PHASE 318 (D23). The person typed at the Mac, into a session on this
      // Mac, and it was not a report the pane sent about itself: the phone's
      // question id moves, so a press it was shown before this types nothing.
      // PHASE 325.1 (build/p3251/SPEC.md D3251-7, seam S1). The same chunk then
      // goes to main's record of what he typed and nowhere else, so a numbered
      // list his own words draw is never read as the agent asking. Never logged.
      onInput: (sessionId, data) => {
        replyTurns.bump(sessionId, 'desk');
        this.activity.noteOwnWords(sessionId, data);
      }
    });
    this.control = new tmux.TmuxControlClient();
    // PHASE 141. Built before the monitor, because the monitor's own
    // dependency object hands it the drop and return edges.
    this.resumeInPlace = new ResumeInPlaceService({
      harvest: this.harvestDeps,
      exec: (args) => tmux.execTmux(args),
      // The fact rides the activity facts event beside the excerpt and the
      // age, which is the channel that already exists for things that are NOT
      // a status. Nothing here touches the manifest projection, so there is no
      // code path from this value to a session's dot.
      publish: (updates) => {
        broadcast(EVT_ACTIVITY_CHANGED, [...updates]);
      },
      // PHASE 141, wired at integration. The poll holds a handback state of its
      // own and it has to be told when a return has been decided, or a session
      // it watched come back stays `returning` in the poll for the rest of the
      // run while the window was told the answer seconds after it happened.
      onResolved: (sessionId, outcome) => {
        this.activity.noteHandbackResolved(sessionId, outcome);
      }
    });
    this.hookServer = new GmuxHookServer({
      onEvent: (sessionId, state, _event, body) => {
        // PHASE 311. The question the agent is asking, composed HERE because
        // this is the one place the hook body arrives, and only for the event
        // that means the agent is waiting: `PermissionRequest` is the single
        // event mapping to `needs_input`, and composing on the others would
        // parse a body on every tool call of every turn for a word no row
        // draws. The composed words reach the renderer on the activity channel
        // that already carries screen text and nowhere else — never a log.
        const asked =
          state === 'needs_input' && body !== undefined
            ? questionFromHookBody(body)
            : null;
        // PHASE 318 (§5.3 item 1). Every hook moves the phone's question id,
        // and a `PermissionRequest`'s question is kept beside it with whether
        // its Bash command is said whole. Composed ONCE, above, for both.
        replyTurns.hook(
          sessionId,
          asked,
          asked !== null && body !== undefined ? hookBashOf(body, asked) : null
        );
        this.activity.noteHookEvent(sessionId, state, asked);
      },
      // PHASE 182. The usage tap: one form encoded post from this session's
      // managed status line, carrying the `rate_limits` block claude already
      // handed it and nothing else. What it MEANS is decided in the usage
      // domain, which owns the ingest rules and the snapshot; this line only
      // says which of Tortie's own sessions the token belonged to.
      onTap: (sessionId, body) => {
        applyUsageTap(sessionId, body);
      },
      onSessionEnd: (sessionId) => {
        // PHASE 318. The agent's own last hook moves the phone's question id.
        replyTurns.hook(sessionId, null, null);
        // PHASE 141. THE FREE ACCELERATOR, and it runs BEFORE the state that
        // holds the witness is dropped. Claude's own hook reaches this line the
        // instant a claude session ends, which removes the poll wait for the
        // agent the operator uses most. It is never a dependency: every other
        // agent, and claude with no hook installed, takes the ordinary tick.
        //
        // TWO READINGS, WIRED AT INTEGRATION, and they answer different
        // questions. `checkWitness` asks the poll whether the process it
        // watched being the agent is still there, which is the phase's own rule
        // and costs one process read. `noteAgentEnded` asks the session itself
        // whether anything is running in it, which is what answers for a claude
        // session the poll never managed to take a witness for. Whichever
        // decides first wins and the second is a no operation, because a record
        // that already says the agent left is never written twice.
        //
        // FORGETTING WAITS FOR THE FIRST OF THEM, because forgetting drops the
        // witness along with everything else, and a check that ran afterwards
        // could never see anything.
        this.resumeInPlace.noteAgentEnded(sessionId);
        void this.activity.checkWitness(sessionId).finally(() => {
          // KEEP THE DROP. This session is still there and the person may type
          // their resume into it at any moment, which only the poll can see.
          // Forgetting it whole meant the monitor began the next tick knowing
          // nothing, so the return was never noticed and the row went on
          // offering the verb with the agent already back.
          this.activity.forget(sessionId, true);
        });
      }
    });
    // PHASE 141 named this literal rather than passing it inline, so the one
    // new callback below reads beside the others rather than at the end of a
    // constructor argument. Nothing else about it changed.
    const activityDeps: ActivityMonitorDeps = {
      sessions: () => this.activitySessions(),
      exec: tmux.execTmux,
      run: this.runScrollCommand,
      onStatus: (sessionId, status) => {
        // PHASE 318 (§Revision R16). A wait that ended moves the phone's
        // question id, so a hook's question never outlives the wait it was
        // asked in. `needs_input` moves nothing: a hook or a choice moving
        // already moved it, and a press must survive its own question being
        // committed. An id and never a status.
        if (status !== 'needs_input') replyTurns.bump(sessionId, 'status');
        this.applyDetectedStatus(sessionId, status);
      },
      onActivity: (updates) => {
        // PHASE 316. The one map main keeps of this stream, written from the
        // same updates the renderer is sent, before they are sent.
        noteActivityNow(this.activityNow, updates);
        broadcast(EVT_ACTIVITY_CHANGED, updates);
      },
      onDead: (sessionId, exitCode, deadSignal) => {
        void this.reapDeadSession(sessionId, exitCode, deadSignal).then(() => {
          this.scheduleSessionsBroadcast();
        });
      },
      onScrollback: (samples) => {
        this.scrollbackWatch.observe(samples);
      },
      // Phase 138. The ONE call site of the fold. It is fired from the
      // monitor's single commit point, it is not awaited, and it cannot set a
      // status: noteTurnBoundary returns void.
      onTurnBoundary: (sessionId) => {
        this.fold.noteTurnBoundary(sessionId);
      },
      // PHASE 141. The drop edge and the return edge, and nothing else. The
      // poll is the only thing that watches processes every second, so it
      // detects the edge; every decision after the edge is made in
      // ./resume-in-place.ts. It may never set a status and it does not.
      onHandback: (sessionId, observation) => {
        this.resumeInPlace.noteHandback(sessionId, observation);
      },
      // PHASE 318 (§5.3 item 3). The choice a tick read appeared, moved or went:
      // the phone's question id moves (D7's one exemption is the counter's).
      onChoiceMoved: (sessionId, kind) => {
        replyTurns.bump(sessionId, `choice-${kind}`);
      },
      // PHASE 141, wired at integration, and it closes the codex hole the
      // builder left open on purpose because it is a cost decision.
      //
      // The witness is free for an agent whose own oracle cannot answer,
      // because such a session is already ambiguous and the tick already holds
      // the process table. It is NOT free for codex: its title oracle answers
      // `idle` whenever the pane title is the working directory's name, so an
      // idle codex session never joins the ambiguous set, the table is never
      // read for it, and it would run its whole life with no witness and never
      // offer the verb. The phase's own coverage table names codex in the row
      // that says the drop is seen, so leaving it out would have made that
      // table untrue.
      //
      // WHAT IT COSTS, and why it is bounded. One process table, at most once
      // every five seconds, and only on a tick where some agent session still
      // has no witness. As soon as every agent session has one, this stops
      // being called at all, so it is a start up cost rather than a running
      // one. The snapshot goes ONLY to the witness recorder and never into a
      // verdict's inputs, so no session's dot moves because of it.
      readProcForWitness: () => readProcSnapshot()
    };
    this.activity = new SessionActivityMonitor(activityDeps);
    this.fold = new FoldScheduler(
      foldSchedulerDepsFor({
        manifest,
        openProjectPaths: () =>
          new Set(this.manifest.listProjects().map((project) => project.path))
      })
    );
    setLiveFoldScheduler(this.fold);
    // PHASE 125. Built here rather than as a field initializer, because
    // `hookServer` is assigned above in this same body. The three maps go over
    // by reference, for the reason the harvest deps give.
    this.createDeps = {
      manifest,
      hookServer: this.hookServer,
      liveIds: this.liveIds,
      byTmuxId: this.byTmuxId,
      createsInFlight: this.createsInFlight,
      broadcastSessions: () => {
        this.broadcastSessions();
      },
      startIdCapture: (id, agent, ctx, extraArgs, options) => {
        startIdCapture(this.harvestDeps, id, agent, ctx, extraArgs, options);
      },
      cachedAgentVersion: (agent) => cachedAgentVersion(agent),
      // PHASE 368 (D2). A create that names no size is made at the last size
      // a pane was fitted at, read when the create runs rather than now.
      lastFittedSize: () => this.lastFittedSize ?? null
    };
    this.quitDeps = {
      manifest,
      liveIds: this.liveIds,
      ringSchedule: () => this.ringSchedule
    };
    this.wireControlEvents();
    // Phase 32. When a session PROVES a conversation another session had
    // only guessed, the loser's row is corrected here: id withdrawn, watch
    // re-armed. Fired synchronously inside the winner's accept, before the
    // winner's own settle resolves, so at no observable moment do two rows
    // carry the same conversation id.
    this.unsubscribeReclaims = onConversationReclaimed((ev) => {
      handleConversationReclaim(this.harvestDeps, ev);
    });
    // Phase 70. A poll of a machine, a remote create, a rename and a kill all
    // change what the list holds, and none of them touches the manifest, so the
    // ordinary reconcile would never notice. One subscription, and the same
    // coalescing broadcast every local flip already uses.
    this.unsubscribeRemote = onRemoteSessionsChanged(() => {
      // PHASE 90.3. Before the broadcast, so the list the window is about to
      // draw already has every session in the right tab. It reads what the poll
      // already fetched and sends nothing to any machine.
      try {
        rehomeRemoteSessions(remoteSessions());
      } catch (err) {
        sessionsLog.warn(
          `could not place a session on its machine's folder: ${
            (err as Error).message
          }`
        );
      }
      this.scheduleSessionsBroadcast();
    });
    // PHASE 378 (build/p378/SPEC.md D30). A joined project's list moves on its
    // own timer and never touches the manifest, exactly as a machine's poll
    // does: one subscription, and the same coalescing broadcast. It sends
    // nothing to any Mac.
    this.unsubscribeShared = onSharedSessionsChanged(() => {
      this.scheduleSessionsBroadcast();
    });
    // Phase 13.7: a depth change has to reach the live server the moment it
    // is made. Without this the user edits the setting and observes nothing
    // until the next app launch — for a value that only affects sessions
    // started from now on, that reads as a broken control.
    this.unwatchSettings = onSettingsUpdated((settings) => {
      if (settings.scrollbackLines === this.appliedScrollbackLines) return;
      this.appliedScrollbackLines = settings.scrollbackLines;
      void applyHistoryLimit(settings.scrollbackLines);
    });
  }

  /**
   * The live sessions the activity monitor evaluates: manifest rows that are
   * neither exited, restorable nor unknown AND currently mapped to a live
   * tmux id. 'unknown' is skipped (Phase 67) because the binding is kept
   * through an unreachable spell on purpose, and polling a server Tortie
   * cannot see would only produce noise.
   */
  private activitySessions(): ActivitySession[] {
    const out: ActivitySession[] = [];
    for (const rec of this.manifest.listSessions()) {
      if (
        rec.status === 'exited' ||
        rec.status === 'restorable' ||
        rec.status === 'unknown'
      ) {
        continue;
      }
      const tmuxId = this.liveIds.get(rec.id);
      if (tmuxId === undefined) continue;
      out.push({ id: rec.id, tmuxId, agent: rec.agent, cwd: rec.cwd });
    }
    return out;
  }

  /**
   * One verdict from the monitor. The manifest is the record of truth, so it
   * is written first and the cheap per-session event follows — and only when
   * something actually changed (the poll runs every second).
   *
   * 'unknown' is in the skip set (Phase 67): only a completed list may move
   * a row out of 'unknown'. An activity verdict computed while the server was
   * unreachable can arrive late, and writing it over 'unknown' would claim a
   * liveness the boundary just said it cannot back.
   */
  private applyDetectedStatus(sessionId: string, status: SessionStatus): void {
    // PHASE 357 (build/p357/SPEC.md D20). A session list that stopped reading
    // correctly writes no flip: the store's refusal is held here and nothing
    // more happens for this verdict, so the tick goes on and the window keeps
    // the last list that read cleanly. Any other error is rethrown unchanged.
    try {
      const rec = this.manifest.getSession(sessionId);
      if (
        !rec ||
        rec.status === 'exited' ||
        rec.status === 'restorable' ||
        rec.status === 'unknown'
      ) {
        return;
      }
      if (rec.status === status) return;
      this.manifest.setStatus(sessionId, status);
      broadcast(EVT_STATUS_CHANGED, sessionId, status);
      this.scheduleSessionsBroadcast();
    } catch (err) {
      if (!isManifestStopped(err)) throw err;
    }
  }

  /**
   * Coalesce full-list broadcasts. A 1 Hz poll can flip several sessions in
   * the same tick and each flip already sent its own cheap status:changed —
   * the list only needs to go out once.
   */
  private scheduleSessionsBroadcast(): void {
    if (this.disposed || this.sessionsBroadcastTimer !== null) return;
    this.sessionsBroadcastTimer = setTimeout(() => {
      this.sessionsBroadcastTimer = null;
      if (!this.disposed) this.broadcastSessions();
    }, 0);
    this.sessionsBroadcastTimer.unref?.();
  }

  /**
   * Take a generation of the manifest because the machine is going to sleep
   * (Phase 20 item 2). The body is in ./quit-generation.ts.
   */
  async takeManifestGenerationOnSuspend(): Promise<RingTakeResult | null> {
    return takeManifestGenerationOnSuspend(this.quitDeps);
  }

  /** The same, on the way out. Stops the poll first. */
  async takeManifestGenerationOnQuit(): Promise<RingTakeResult | null> {
    return takeManifestGenerationOnQuit(this.quitDeps);
  }

  /** Boot the whole durable core. Throws structured GmuxErrors on failure. */
  static async boot(): Promise<GmuxCore> {
    await tmux.ensureServer();
    // Phase 20. Two things happen to the manifest before it is opened: a
    // verified generation is put back when the file is missing or damaged, and
    // a generation of the OLD schema is taken when a migration is pending. Both
    // have to be here rather than inside the store, because writing a file is
    // async and the store's constructor is not. See manifest/boot.ts for the
    // order and for why the ring is asked before `.recover`.
    const dbPath = defaultManifestDbPath();
    await prepareManifestForBoot(dbPath).catch((err: unknown) => {
      // It already swallows its own failures. This catch is for the one thing
      // it cannot answer for, which is a bug in it: a backup step must never be
      // the reason a user cannot open their sessions.
      sessionsLog.warn(
        `preparing the manifest failed: ${(err as Error).message}`
      );
    });
    const core = new GmuxCore(new ManifestStore(dbPath));
    try {
      await core.control.start();
    } catch (err) {
      // Control client reconnects on its own; boot proceeds — the manifest
      // and one-shot tmux commands still work without the event bus.
      sessionsLog.warn(
        `control client failed to start (will retry): ${(err as Error).message}`
      );
    }
    await assertServerOptions();
    // PHASE 274, MOVED AND MADE ASYNCHRONOUS BY THE FIX ROUND. One log line per
    // folder that already has more than one project row, and silence when there
    // are none. It reads the projects table and stats each local row once; it
    // writes nothing, to the manifest or to disk.
    //
    // IT IS NOT AWAITED AND IT IS NOT ON THE CRITICAL PATH, for one reason that
    // was argued rather than assumed. It used to run synchronously, one
    // `statSync` per row, immediately after the manifest opened and BEFORE the
    // control client started. A `statSync` against a disconnected SMB or NFS
    // mount does not throw — it blocks in the kernel until that mount times out
    // — and the `try`/`catch` around it caught a throw and could not catch a
    // block. The population this diagnostic serves was measured at ZERO on a
    // real manifest, so the trade was an unbounded stall at app open for a line
    // nobody's manifest produces. ../recents/store.ts:344-355 is the in-repo
    // precedent and it says the same thing about the same kind of row.
    //
    // The catch stays, for the one thing the async walk cannot answer for,
    // which is a bug in it: a diagnostic must never be the reason a person
    // cannot open their sessions.
    void logDuplicateProjectFolders(core.manifest).catch((err: unknown) => {
      sessionsLog.warn(
        `scanning for duplicate project folders failed: ${(err as Error).message}`
      );
    });
    await core.startHookChannel();
    // Same catch-and-warn every OTHER reconcile caller gets via
    // scheduleRefresh(). Unguarded, a transient manifest lock at launch does
    // not degrade to a stale first paint — it rejects boot(), which rejects
    // getGmuxCore(), and the window that asked for the core comes up empty.
    // A first paint from the last known manifest rows is strictly better, and
    // the next tmux control event (or any caller's scheduleRefresh) reconciles
    // again. refresh() itself already treats an unreachable tmux this way —
    // warn and carry on; this makes a locked manifest match.
    await core.refresh().catch((err: unknown) => {
      sessionsLog.warn(
        `initial refresh failed (showing last known sessions): ${(err as Error).message}`
      );
    });
    // Phase 163: the core has reconciled against tmux once. It is a different
    // fact from the first list a renderer receives, so both are marked.
    markMilestone(MILESTONES.sessionsReconciled);
    core.startStatusWatcher();
    // Phase 20 item 2. The poll starts and the launch generation is taken here,
    // after reconcile, so the copy holds statuses that agree with tmux rather
    // than the ones the last run left behind. It is awaited because 21 ms is
    // invisible beside the tmux work above and a take that has definitely
    // happened is one a harness can assert on. Nothing in it can throw.
    core.ringSchedule = await startManifestRing({
      store: core.manifest,
      busy: () => core.createsInFlight.size > 0 || core.restoresInFlight.size > 0,
      dbPath
    });
    // Phase 21 (A8), rewired in Phase 49, gated in Phase 164. The agent
    // detection scan is fourteen version probes on this machine, and until
    // Phase 164 every boot started them about 90 ms after the PATH landed,
    // before the window was shown, whether or not anything on screen would
    // read the answer. Now a boot that has session rows to show starts none:
    // the scan runs when a surface that needs it asks through `agents:list`,
    // being Create Session, the quick create menu, Settings and the shortcuts
    // overlay, all behind the one memoised scan in agents/detection.ts. A boot
    // with NOTHING to show is the one case kept as it was, because measurement
    // on 2026-08-29 showed the first screen there is the session tiles, which
    // read the scan the moment they mount. Unawaited, and a failure is
    // nothing: the create path reads `peekDetectedAgents()` synchronously and
    // records the version as unknown when no scan has resolved, which the
    // manifest column has always tolerated.
    warmDetectionAtBoot(core.manifest.listSessions());
    // PHASE 350 (build/p350/SPEC.md D19, §4.2 step 2). The pi rows already
    // written take pi's inline token, or lose it below the floor, once THIS
    // process's agent scan first answers, whoever starts it: a surface, a
    // restore, the warm above, or the first terminal bytes' warm in the
    // constructor. Subscribing starts nothing. The pass reads that scan through
    // its two readers, the floor of each row's own binary and the row's own
    // composition (the fix round), runs once with its own latch, and asks
    // first whether this core has been disposed, because its manifest is
    // closed then. A throw is one line; the rows it did not reach keep what
    // they had.
    void firstScanAnswered()
      .then(() => {
        if (core.disposed) return;
        repairPiInlineOnce(core.manifest, { floorFor: piInlineFloorFor, ownResume: piOwnResumeArgv });
      })
      .catch((err: unknown) => {
        sessionsLog.warn(
          `the pi inline token pass did not finish: ${(err as Error).message}. ` +
            'Every row it did not reach keeps its resume command.'
        );
      });
    // Phase 13.7 — one disk check, off the boot path. Boot is the moment
    // "sessions may not be saved when you quit" can still be acted on, and
    // this is deliberately the ONLY unprompted sample: the alternative was an
    // hourly timer, which is a dashboard's heartbeat with no dashboard.
    setTimeout(() => {
      void core.scrollbackStats().catch(() => undefined);
    }, 5_000).unref?.();
    // PHASE 70. The first of the three moments Tortie signs in to a machine,
    // being the app launching. The other two are the Mac waking and a person
    // pressing a control that needs that machine. A file changing is never one
    // of them, which is the line refusal 8 draws, and `machines:reload` starts
    // zero processes.
    //
    // Unawaited, because a machine that is asleep must not hold up the window,
    // and every failure inside it is one log line.
    void core.signInToConfirmedMachines();
    return core;
  }

  /**
   * Sign in to every confirmed machine and start its poll (Phase 70).
   *
   * An unconfirmed row, a row whose execution bearing fields moved since the
   * confirmation and a row whose seal cannot be read all refuse inside
   * `prepareMachine`, before any process exists. A machine running a tmux
   * version nobody measured refuses there too, and nothing is started on it.
   *
   * PHASE 232. Side by side, at most {@link LAUNCH_SIGN_IN_CONCURRENCY} at
   * once, rather than one after another. The sequential shape this replaced
   * was written so that a person with a fleet would not open every connection
   * at once at launch, and it cost the machine that answers the whole deadline
   * of the machine that does not: research 85 section 4.2 measured Source
   * control's first row on the Mac Pro at 19,789 ms with an unreachable row
   * listed first in machines.json, against 510 ms with the Mac Pro alone, and
   * research 91 section 4.1 read 20,043 ms and 20,051 ms against 108 ms and
   * 205 ms at this phase's parent. The two version reads inside
   * `prepareMachine` each hold `REMOTE_VERSION_TIMEOUT_MS`, and the loop held
   * every later row behind them. A pool of four keeps the fleet bound the old
   * comment wanted and lets a machine that has not answered hold nothing but
   * its own slot. The rows are still taken in file order.
   */
  private async signInToConfirmedMachines(): Promise<void> {
    const rows = currentMachines().rows;
    let next = 0;
    const signIn = async (row: (typeof rows)[number]): Promise<void> => {
      const fields = machineFieldsOf(row);
      if (!isMachineConfirmed(row.id, fields)) return;
      // PHASE 340.1. Read before the sign-in, asked after it on both arms.
      const routeEpoch = machineRouteEpoch(row.id);
      try {
        // Phase 109 fix round. The label rides along here the way it does on
        // the ipc door, so a refusal composed after a boot sign-in names the
        // machine the way the person named it, not by its id.
        const result = await prepareMachine({
          machineId: row.id,
          fields,
          tortieHostKeys: machineHostKeysPath(),
          label: machineLabelOf(row)
        });
        // PHASE 340.1. A person confirmed changed details while this sign-in
        // ran, so it stopped (or failed) under the OLD ones. The confirm has
        // already said what the row reads, Not ready with Prepare next: this
        // sign-in marks no machine quiet that nothing under the new details
        // asked, and arms no retry that would sign in under them unasked.
        if (machineRouteEpoch(row.id) !== routeEpoch) {
          sessionsLog.info(
            `${row.id}'s details changed while it was being signed in to at ` +
              `launch, so it waits for Prepare.`
          );
          return;
        }
        if (result.class !== 'prepared') {
          sessionsLog.warn(
            `${row.id} answered ${result.class} at launch: ${result.detail}`
          );
          // PHASE 342 (build/p342/SPEC.md D4b, D21). A machine whose tmux
          // Tortie will not use as it is ANSWERED, and when its program was
          // replaced beside a running server its feed is running and its
          // sessions are listed, so it is not marked as one that did not
          // answer, which would write every row unknown. Its retry is armed
          // all the same, because the retry's Prepare is what learns the
          // machine restarted.
          if (result.class !== 'program-refused') markMachineQuiet(row.id);
          armSignInRetry(row.id);
          return;
        }
        // PHASE 84, item 4. The `await startRemotePoll(row.id)` that used to
        // stand here is gone. `prepareMachine` starts the feed itself now, in
        // its success arm, so that a machine prepared from Settings gets a feed
        // too. Two callers starting it was one caller too many, and the one
        // that was missing it was the button a person presses when a machine
        // is asleep. `startMachineFeed` is a no-op for a machine that already
        // has one, so nothing here depends on which of them ran first.
      } catch (err) {
        sessionsLog.warn(
          `signing in to ${row.id} failed: ${(err as Error).message}`
        );
        // PHASE 340.1. As above: a failure under details since replaced.
        if (machineRouteEpoch(row.id) !== routeEpoch) return;
        markMachineQuiet(row.id);
        armSignInRetry(row.id);
      }
    };
    // One worker per slot, each taking the next row in file order until none
    // is left. A slot whose machine is at its deadline holds only that slot.
    const worker = async (): Promise<void> => {
      for (;;) {
        const row = rows[next];
        next += 1;
        if (row === undefined) return;
        await signIn(row);
      }
    };
    const slots = Math.min(LAUNCH_SIGN_IN_CONCURRENCY, rows.length);
    await Promise.all(Array.from({ length: slots }, () => worker()));
  }

  /**
   * Bring up the loopback hook channel and re-arm every claude session that
   * outlived the last gmux run.
   *
   * The port is persisted and re-bound so a claude started by a PREVIOUS gmux
   * keeps posting to the same place; its token is recovered from the settings
   * file gmux wrote for it. Rewriting those files here is also the durability
   * guarantee — `claude --settings <path>` refuses to start when the file is
   * missing, and that path rides the armed resumeArgv.
   *
   * Every failure here is silent by design: no hook channel simply means
   * claude falls back to its pid file, which is what actually carries the
   * feature (research 18 §3).
   */
  private async startHookChannel(): Promise<void> {
    // PHASE 374. Above the early return, because this folder has nothing to do
    // with the hooks. The ids are asked again at every listing, and a removed
    // row counts as none.
    bootAntigravityUsage(() =>
      this.manifest
        .listSessions()
        .filter((rec) => rec.status !== 'discarded')
        .map((rec) => rec.id)
    );
    if (!hooksEnabled()) return;
    const preferred = readPreferredHookPort();
    const port = await this.hookServer.start(preferred).catch(() => 0);
    if (port === 0) return;
    // Only claim the preference when we actually got it. Falling back to an
    // ephemeral port means something else (a second gmux, a smoke run) owns
    // the persisted one — overwriting it would point every existing session's
    // baked-in hook URL at a port that dies with this process.
    if (preferred === 0 || port === preferred) writePreferredHookPort(port);
    const known = new Set<string>();
    for (const rec of this.manifest.listSessions()) {
      known.add(rec.id);
      // 'discarded' skips too (Phase 29): remove deleted this session's
      // settings file on purpose, and boot must not recreate it. The id stays
      // in `known`, so the sweep below leaves nothing to re-delete either.
      if (
        rec.agent !== 'claude' ||
        rec.status === 'exited' ||
        rec.status === 'discarded'
      ) {
        continue;
      }
      // The cwd is the session's own, so a status line the person named in
      // THAT project's `.claude/settings.json` is seen and Tortie installs
      // none of its own over it.
      ensureClaudeHookSettings(this.hookServer, rec.id, rec.cwd);
    }
    // Sweep settings files whose session row is gone (killed and removed in a
    // previous run). Nothing reads them and nothing can resume them.
    //
    // PHASE 182'S FIX ROUND widened this to the two names the old filter could
    // never reach, and both are bytes rather than faults: a
    // `<id>.json.<pid>.tmp` left by a crash between the atomic write and its
    // rename, which does not end in `.json` and so survived every sweep, and
    // the throttle stamps in `stamps/`, which the `.json` filter correctly left
    // alone and nothing else ever removed. Which names may go is decided in
    // src/main/activity/hooks.ts beside the code that writes them.
    void readdir(claudeHookDir())
      .then((names) =>
        Promise.all(
          names
            .filter((n) => sweepableHookName(n, known))
            .map((n) => rm(join(claudeHookDir(), n), { force: true }))
        )
      )
      .catch(() => undefined);
    void readdir(claudeTapStampDir())
      .then((names) =>
        Promise.all(
          names
            .filter((n) => sweepableStampName(n, known))
            .map((n) => rm(join(claudeTapStampDir(), n), { force: true }))
        )
      )
      .catch(() => undefined);
  }

  // -------------------------------------------------------------------------
  // Control-client event wiring
  // -------------------------------------------------------------------------

  private wireControlEvents(): void {
    this.control.on('sessions-changed', () => this.scheduleRefresh());
    this.control.on('connected', () => this.scheduleRefresh());
    this.control.on('session-renamed', (tmuxId, tmuxName) => {
      this.handleExternalRename(tmuxId, tmuxName);
    });
    this.control.on('server-exit', () => {
      // A plain client detach also produces %exit — only a truly dead server
      // is the T2 path. refresh() classifies: TMUX_UNREACHABLE ⇒ every
      // non-exited row flips to 'restorable'. Snapshot first, best-effort:
      // if the server still lives (clean detach) the captures succeed; if it
      // is truly dead they fail harmlessly (research 09 §B.4 capture point).
      //
      // PHASE 357 (build/p357/SPEC.md D20). A pass the store refused because
      // the session list stopped reading correctly is held here rather than
      // left as an unhandled rejection; the refresh is scheduled either way,
      // and any other rejection propagates exactly as it did.
      void this.snapshotAllSessions('server-exit')
        .catch((err: unknown) => {
          if (!isManifestStopped(err)) throw err;
        })
        .finally(() => this.scheduleRefresh());
    });
    this.control.on('error', (err) => {
      sessionsLog.warn(`control client: ${err.message}`);
    });
  }

  private handleExternalRename(tmuxId: string, tmuxName: string): void {
    if (tmux.isControlSession(tmuxName)) return;
    const sessionId = this.byTmuxId.get(tmuxId);
    if (sessionId === undefined) return;
    // PHASE 357 (build/p357/SPEC.md D20). This runs inside the control
    // client's line loop, so a throw here was an uncaught exception that also
    // dropped the rest of that chunk's lines (measured at the parent, 2 of 2
    // renames). A session list that stopped reading correctly records nothing:
    // the rename has landed in tmux and the window keeps the last list that
    // read cleanly. Any other error is rethrown unchanged.
    try {
      const rec = this.manifest.getSession(sessionId);
      if (!rec || rec.tmuxName === tmuxName) return; // our own rename, synced
      // Renamed outside gmux (or race): tmux-side name is truth for both.
      this.manifest.renameSession(sessionId, tmuxName, tmuxName);
      this.broadcastSessions();
    } catch (err) {
      if (!isManifestStopped(err)) throw err;
    }
  }

  private async handleUnexpectedAttachExit(sessionId: string): Promise<void> {
    // PHASE 70. AN UNEXPECTED EXIT ON A REMOTE CLIENT MEANS THE LINK WENT, NOT
    // THAT THE SESSION ENDED. The keepalive pair on every connection ends the
    // sign in program about 19 s to 20 s after a far side stops answering, which
    // ends the pty. The session on that machine is untouched, its agent is still
    // running, and its output is still being absorbed there. So the row goes to
    // 'unknown' through the machine's own answering flag, and the next poll that
    // completes moves it back. Marking it ended here would offer Restore over an
    // agent that is still working, which is the Phase 67 defect in a new place.
    if (isRemoteSessionId(sessionId)) {
      const row = remoteSessionRow(sessionId);
      if (row !== null) markMachineQuiet(row.machineId);
      return;
    }
    // PHASE 357 (build/p357/SPEC.md D20). The attach host fires this without
    // awaiting it, so a store refusal was an unhandled rejection with nothing
    // to show for it. A session list that stopped reading correctly answers
    // nothing more here; any other error is rethrown unchanged.
    try {
      const rec = this.manifest.getSession(sessionId);
      if (!rec || rec.status === 'exited' || rec.status === 'restorable') return;
      // F1: no live binding ⇒ this session is not ours to ask about. Let the
      // refresh below flip the row to 'restorable'.
      const target = this.liveIds.get(sessionId);
      if (target !== undefined) {
        try {
          if (await tmux.hasSession(target)) return; // hiccup, session lives
        } catch {
          /* unreachable server → refresh sorts out restorable-vs-exited */
        }
      }
      this.scheduleRefresh();
    } catch (err) {
      if (!isManifestStopped(err)) throw err;
    }
  }

  // -------------------------------------------------------------------------
  // Scrollback snapshots + restore (Phase 6 — §2.4 Steps 2–3)
  // -------------------------------------------------------------------------

  /**
   * Snapshot every live manifested session's scrollback (§2.4 Step 2). The
   * pass itself is in ./quit-generation.ts; this is the door the quit path,
   * the sleep path, the %exit handler and the fault harness already call.
   */
  async snapshotAllSessions(reason: SnapshotReason = 'app-quit'): Promise<void> {
    await snapshotAllSessions(this.quitDeps, reason);
  }

  /**
   * One remote row as it currently reads, for a caller that is not going to act
   * (Phase 72 fix round).
   *
   * The answer a second press of Restore gets while the first is still running.
   * It is the same shape the local path returns in the same situation, being
   * the row as it stands, so the surface re-renders and nothing is started.
   */
  private remoteSessionOrRecord(sessionId: string): Session {
    const drawn = this.listSessions().find((one) => one.id === sessionId);
    if (drawn !== undefined) return drawn;
    return toSession(this.mustGetSession(sessionId));
  }

  /**
   * Restore a 'restorable' or 'exited' session (§2.4 Step 3): recreate it in
   * tmux with $SHELL, replay the scrollback snapshot as inert history, and
   * TYPE the recorded resume command without Enter (armed). Idempotent for
   * sessions that are already live again.
   *
   * 'exited' is accepted since Phase 26.3. An ended session's row survives
   * with its resume argv, and both the manual end and the reaper capture a
   * snapshot before anything is killed, so the same machinery that brings a
   * session back after a reboot brings one back after an end. Main does not
   * check that material exists: the restore path is already honest about
   * missing pieces (shell_only / transcript / armed, with recorded
   * failures), and the renderer's material rule is what keeps the OFFERED
   * verb truthful. A failed restore leaves the row exactly the status it
   * had, so an exited row that fails to come back still reads 'exited' and
   * never claims running.
   *
   * 'discarded' is accepted since Phase 29 (Past Sessions). Remove deleted
   * the snapshot generations, so the replay finds no capsule and the outcome
   * records that honestly; the claude hook settings rewrite below recreates
   * the file remove deleted; and the conversation claim remove released is
   * re-acquired above the journal write. A failed restore leaves the row
   * 'discarded', still in the panel.
   *
   * The status it stores is DERIVED from the stage the restore reached, never
   * assigned (Phase 19 item 6). See {@link restoredStatus} for why `running`
   * is not one of the answers.
   */
  restoreSession(
    sessionId: string,
    options: CaptureChoice = {}
  ): Promise<Session> {
    // Phase 116: refused once shutdown starts, joined by the quit path when
    // admitted before it. A restore spawns locally or execs remotely, and
    // neither may begin against a core that is being disposed.
    return this.ledger.admit('restoreSession', () =>
      this.restoreSessionAdmitted(sessionId, options)
    );
  }

  private async restoreSessionAdmitted(
    sessionId: string,
    options: CaptureChoice = {}
  ): Promise<Session> {
    // PHASE 72, and it is the first branch on purpose. A session on another
    // machine takes a different path entirely: a different composer, a
    // different transport, a different set of conditions in front of it, and
    // none of the local machinery below it.
    //
    // Phase 70 refused every remote row on this line. The gate is asked now
    // instead of answering no, so a row it refuses gets its own sentence with
    // nothing composed and nothing sent, and a row it offers goes somewhere.
    // The local path is unchanged and is asked the same question below.
    const remoteRow = this.manifest.getSession(sessionId);
    if (
      isRemoteSessionId(sessionId) ||
      (remoteRow?.machineId !== undefined && remoteRow.machineId !== LOCAL_MACHINE)
    ) {
      // PHASE 72 FIX ROUND. THE DOUBLE PRESS GUARD COMES FIRST, before the gate
      // and before anything is composed.
      //
      // It used to sit below this branch, so two presses on one remote row both
      // passed the gate and both went on to compose a create. The window
      // between them is several seconds wide, because the restore re-asserts
      // the machine's own session server before it creates anything, and the
      // only thing refusing the second create was that machine's own rule about
      // duplicate session names. A rule on the far side is not a decision
      // Tortie made, and a rename between the two presses would have removed it.
      if (this.restoresInFlight.has(sessionId)) {
        return this.remoteSessionOrRecord(sessionId);
      }
      this.restoresInFlight.add(sessionId);
      try {
        refuseRemoteRestore(sessionId);
        // PHASE 368 (D2, D3). Made on that machine at the size it will be
        // shown, as a local restore is below.
        const size = this.sizeForCreate(options.size);
        const outcome = await restoreRemoteSession(sessionId, size);
        this.reportRemoteResume(outcome);
        this.broadcastSessions();
        return outcome.session;
      } finally {
        this.restoresInFlight.delete(sessionId);
      }
    }
    refuseRemoteRestore(sessionId);
    const rec = this.mustGetSession(sessionId);
    // 'discarded' is accepted since Phase 29: a Past Sessions restore is the
    // undo of a Remove, and everything below the gate already works for it.
    if (
      rec.status !== 'restorable' &&
      rec.status !== 'exited' &&
      rec.status !== 'discarded'
    ) {
      return toSession(rec); // already live — nothing to do (Restore-all race)
    }
    if (this.restoresInFlight.has(sessionId)) {
      return toSession(rec); // double-click guard; caller re-renders on event
    }
    this.restoresInFlight.add(sessionId);
    /** The open journal entry, or null once it has been closed (item 7). */
    let attemptId: number | null = null;
    try {
      // The armed resume command may carry `--settings <path>`, and claude
      // refuses to start when that file is gone. Re-write it (recovering the
      // session's existing token) before the command is typed into the pane.
      if (rec.agent === 'claude') {
        ensureClaudeHookSettings(this.hookServer, sessionId, rec.cwd);
      }
      // Phase 29: re-acquire the conversation claim a Remove released. For a
      // row that never lost its claim this is a no-op (the holder asking
      // again is true). The refusal warns and proceeds, exactly as the boot
      // claim loop does: refusing the restore would make a removal
      // permanently blocking, which is a second loss.
      if (
        rec.agentSessionId !== undefined &&
        !claimConversationId(
          rec.agentSessionId,
          rec.id,
          claimStrengthOf(rec),
          rec.cwd
        )
      ) {
        sessionsLog.warn(
          `sessions ${String(conversationClaimant(rec.agentSessionId))} ` +
            `and ${rec.id} both record ${rec.agent} conversation ` +
            `${rec.agentSessionId}. Restoring both resumes the same conversation.`
        );
      }
      // Item 7: the intent is on disk, in a durable commit, before any side
      // effect. `attemptId` is what closes it again on every path out.
      attemptId = this.manifest.beginRestoreAttempt(sessionId);
      const attempt = attemptId;
      // PHASE 368 (build/p368/SPEC.md D2, D3). The size the restored session
      // is made at: the request's, then the last size a pane was fitted at,
      // then none, which keeps tmux's 80 by 24. A restored agent paints its
      // first frame at the size it is shown, so a resumed reply is not drawn
      // at 80 columns and then again at the pane's.
      const size = this.sizeForCreate(options.size);
      const outcome = await restoreSessionInTmux(rec, {
        // The instant new-session returns, and before anything is typed into
        // the pane. This is the window where a crash used to leave Tortie
        // holding a session it had no record of creating.
        onCreated: (created) => {
          this.manifest.noteRestoreTmuxId(attempt, created.sessionId);
        },
        // PHASE 119. Passed through unchanged. Omitted, which is every caller
        // before this phase, the restore composes exactly what it always did.
        ...(options.withoutCapture === true ? { withoutCapture: true } : {}),
        ...(size !== null ? { size } : {})
      });
      const result = restoreRecordOf(outcome);
      if (outcome.kind === 'failed') {
        // No session was created, so the row keeps the status it already has:
        // 'restorable', or 'exited' for an ended session (Phase 26.3), which
        // honestly keeps offering the same verbs it offered before the
        // attempt. Writing a live status here would be this item's own defect
        // pointed the other way. The commit is durable (Phase 20 item 4) and
        // deliberately does not touch `lastSeen`, because nothing was
        // confirmed alive.
        this.manifest.recordRestoreOutcome(sessionId, result);
        this.reportRestoreStages(rec, result);
        this.manifest.finishRestoreAttempt(attempt, result.kind);
        attemptId = null;
        // The original error, not a rebuilt one: the renderer already knows
        // how to show it, and the preflight refusal's wording is the same
        // sentence it has always been.
        throw outcome.error;
      }
      // `info` is unreachable on the failed arm, which is what makes dropping
      // the stage results a compile error rather than a silent regression.
      const { info } = outcome;
      // PHASE 325.1 (build/p3251/SPEC.md D3251-10, seam S2). The restore just
      // printed this session's saved screen into the new pane, so a question
      // that screen showed is Tortie's text, not the agent asking now: its last
      // rows go to main's record before the first tick can read the session,
      // with nothing awaited between here and the live id below.
      if (outcome.kind !== 'shell_only' && outcome.replayedTail !== undefined) this.activity.noteReplayedScreen(rec.id, outcome.replayedTail);

      // PHASE 119. THE DURABLE FLIP, and it is written only here.
      //
      // `captureDeclined` is set by the restore only when a person asked for it
      // AND the bare command was actually armed, so a decline that could not be
      // honoured never turns a person's history saving off. The failed arm
      // threw above this line, so a restore that never happened cannot reach
      // it either.
      //
      // WHY IT IS DURABLE rather than one shot. The harvest re-wraps the resume
      // argv from `rec.specstory` on every id it lands, so a one shot decline
      // would be undone by the next harvest and the person would have to
      // decline again on every restore. That is not insurance.
      //
      // WHY THE RECORD IS KEPT WITH `enabled: false` rather than deleted. It
      // still holds `agentArgv`, which `recoverLaunchExtras` reads to give a
      // later Restart this session's launch flags back, and it keeps the fact
      // that this session was once captured.
      //
      // It is a second write, before the one durable restore commit below. A
      // crash between them leaves the row bare with no restore result, which is
      // the direction the person asked for.
      if (outcome.captureDeclined === true && rec.specstory !== undefined) {
        this.manifest.updateSession(sessionId, {
          specstory: { ...rec.specstory, enabled: false },
          resumeArgv: unwrapArgv(rec.resumeArgv ?? [])
        });
      }
      // DERIVED, never assigned. See restoredStatus: 'running' is not one of
      // the answers, and the record of what came back is stored beside it so
      // the renderer never has to infer it from the presence of resumeArgv.
      const status = restoredStatus(result);
      this.reportRestoreStages(rec, result);

      this.liveIds.set(sessionId, info.sessionId);
      this.byTmuxId.set(info.sessionId, sessionId);
      // ONE DURABLE COMMIT (Phase 20 item 4). The restore record, the status
      // it implies and the two facts tmux only reports once the session
      // exists go to the drive together, between the journal's durable intent
      // row and its durable resolution. 0.056 ms before, 4.87 ms after,
      // against a restore that costs hundreds of milliseconds in tmux.
      const updated = this.manifest.setRestoreResult(sessionId, result, status, {
        tmuxName: info.tmuxName,
        ...(info.panePid !== undefined ? { panePid: info.panePid } : {})
      });
      faultPoint('restore.after-status-write');

      // Re-mirror metadata into tmux user options (best-effort, §2.4 0.2).
      try {
        await tmux.setSessionOption(info.sessionId, '@gmux-id', sessionId);
        await tmux.setSessionOption(info.sessionId, '@gmux-agent', rec.agent);
        if (rec.agentSessionId !== undefined) {
          await tmux.setSessionOption(
            info.sessionId,
            '@gmux-session-id',
            rec.agentSessionId
          );
        }
      } catch (err) {
        sessionsLog.warn(
          `could not mirror metadata after restore: ${(err as Error).message}`
        );
      }

      this.manifest.finishRestoreAttempt(attempt, result.kind);
      attemptId = null;

      // Phase 22 (research 29 §8.2 rule 3): a restore RE-SNAPSHOTS. The
      // session that just came back genuinely re-read its configuration, so
      // carrying the record from its first launch forward would be a lie with
      // a timestamp on it. This overwrites the old record, which is the one
      // case where the snapshot is not write once.
      //
      // Placed after the journal is closed, and not awaited, for the same
      // reason as the create path: everything that decides whether the
      // conversation came back has already been committed above it.
      recordLaunchContext(this.manifest, {
        sessionId,
        reason: 'restore',
        agent: rec.agent,
        cwd: rec.cwd
      });

      broadcast(EVT_STATUS_CHANGED, sessionId, status);
      this.broadcastSessions();
      return toSession(updated);
    } finally {
      this.restoresInFlight.delete(sessionId);
      // An attempt still open here means something threw between the two
      // durable commits. Close it as interrupted rather than leaving a row
      // that makes the next launch believe the app died mid-restore, which
      // would be a second, invented disagreement.
      if (attemptId !== null) {
        try {
          this.manifest.finishRestoreAttempt(attemptId, 'interrupted');
        } catch (err) {
          sessionsLog.warn(
            `could not close the restore journal entry: ${(err as Error).message}`
          );
        }
      }
    }
  }

  /**
   * Tell the user what a restore did not get back, and write the same thing to
   * the log.
   *
   * THE NOTICE IS THE POINT, and the log line is the copy a person debugging
   * can find. Until the Phase 19 fix round this method wrote the log line only,
   * so a restore that came back with neither its scrollback nor its resume
   * command showed a row reading "idle" and then "working", and the loss lived
   * in a database column with no reader. A record the user cannot see is not
   * honesty.
   *
   * `restoreShortfall` decides what counts as a shortfall, because a plain
   * shell with no conversation and a session with no saved snapshot are both
   * COMPLETE restores and must not be reported as losses. That rule lives in
   * one place for main, the notice channel and the renderer.
   *
   * The notice speaks once per app run, which is the right bound here. A
   * restore-all after a reboot can bring back forty three sessions, and forty
   * three toasts saying the same thing is not a notice, it is a dashboard.
   */
  private reportRestoreStages(
    rec: ManifestSessionRecord,
    result: SessionRestore
  ): void {
    const shortfall = restoreShortfall(result);
    if (shortfall === null) return;
    sessionsLog.warn(`restore of "${rec.name}" (${result.kind}): ${shortfall}`);
    // 'failed' and 'interrupted' are not this notice. The first is a restore
    // that did not happen and the caller already reports it, and the second is
    // the journal's own state with its own notice kind.
    if (result.kind === 'failed' || result.kind === 'interrupted') return;
    const lostScrollback = result.replayFailure !== undefined;
    const lostResume = result.armFailure !== undefined;
    postDurabilityNotice({
      kind: 'restore-shortfall',
      sessionName: rec.name,
      stage:
        lostScrollback && lostResume
          ? 'both'
          : lostScrollback
            ? 'scrollback'
            : 'resume'
    });
  }

  /**
   * Say what happened to the resume command on a session that came back on
   * another machine (Phase 89).
   *
   * Phase 89 gave a remote restore the local restore's shape. The session comes
   * back running that machine's own shell, Tortie types the command that
   * continues the conversation into it, and Tortie stops. It never presses
   * Enter. It then reads that session's screen and counts the copies of what it
   * sent, and `resumeLanding` is what that count said.
   *
   * NOTHING IS SAID FOR THE GOOD ANSWER, and that is the rule rather than an
   * omission. A command that landed exactly once is sitting on the screen of
   * that session where the person can read it. Nothing is degraded, so there is
   * nothing to say, which is the same answer the local restore gives.
   *
   * NOTHING IS SAID FOR A ROW THE ARMING GATE REFUSED either. Such a row never
   * had a send, its `resumeLanding` is null, and the refusal already carries its
   * own sentence on the outcome for the surface that asked for the restore.
   *
   * The latch is the ordinary one, being once per kind per app run. A restore
   * of every session on a machine that has gone strange should not put nine
   * toasts on the screen, and the per session detail is in the log line
   * `../machines/remote-restore.ts` writes for every arm.
   */
  private reportRemoteResume(outcome: RemoteRestoreOutcome): void {
    const landing = outcome.resumeLanding;
    if (landing === null || landing === 'armed') return;
    sessionsLog.warn(
      `the resume command for "${outcome.session.name}" on another machine ` +
        `landed as ${landing}`
    );
    postDurabilityNotice({
      kind: 'remote-resume',
      sessionName: outcome.session.name,
      landing
    });
  }

  // -------------------------------------------------------------------------
  // Reconcile
  // -------------------------------------------------------------------------

  /**
   * `delayMs` defaults to the debounce every caller has always had. The one
   * caller that passes anything else is the unreachable boundary, which
   * retries at {@link UNREACHABLE_RETRY_MS}. A refresh already scheduled is
   * left alone whichever delay it carries.
   */
  scheduleRefresh(delayMs: number = REFRESH_DEBOUNCE_MS): void {
    if (this.disposed || this.refreshTimer !== null) return;
    this.refreshTimer = setTimeout(() => {
      this.refreshTimer = null;
      void this.refresh().catch((err: unknown) => {
        sessionsLog.warn(`refresh failed: ${(err as Error).message}`);
      });
    }, delayMs);
  }

  /**
   * Attach an IDENTITY to every live session before reconcile sees it.
   *
   * `@gmux-id` rides along in the one `list-sessions` the refresh already
   * runs (no extra exec). The `GMUX_SESSION_ID` pane-env stamp is the second
   * source, read ONLY for a session that has no option and whose id we would
   * otherwise never learn — one exec each, and only for the handful of
   * sessions gmux does not already recognize.
   *
   * Two stamps because both are best-effort at create; a session carrying
   * NEITHER is not ours, and gmux leaves it strictly alone.
   */
  private async identify(
    liveInfos: readonly tmux.TmuxSessionInfo[]
  ): Promise<LiveTmuxSession[]> {
    const known = new Set(this.manifest.listSessions().map((r) => r.id));
    const out: LiveTmuxSession[] = [];
    for (const info of liveInfos) {
      let gmuxId = info.gmuxId;
      if (identityProbeNeeded(info, known, this.foreignTmuxIds)) {
        const fromEnv = await tmux.getSessionEnv(
          info.sessionId,
          'GMUX_SESSION_ID'
        );
        const verdict = identityProbeVerdict(fromEnv, known);
        if (verdict.kind === 'adopted') {
          gmuxId = verdict.gmuxId;
          // Re-stamp the option so the next refresh needs no extra exec.
          void tmux
            .setSessionOption(info.sessionId, '@gmux-id', verdict.gmuxId)
            .catch(() => undefined);
        } else {
          // A pane's env is fixed at create, and `$-id`s are never reused, so
          // one probe settles this session forever. Without the memo every
          // refresh would re-probe every foreign session on the socket.
          this.foreignTmuxIds.add(info.sessionId);
        }
      }
      out.push({
        tmuxId: info.sessionId,
        tmuxName: info.tmuxName,
        ...(gmuxId !== undefined ? { gmuxId } : {})
      });
    }
    return out;
  }

  /**
   * Reconcile the manifest against live tmux sessions, rebuild the id maps,
   * and broadcast the refreshed list.
   *
   * A failed list is judged by {@link tmux.serverProbeVerdict} (Phase 67,
   * research 51 §4.3). Only a COMPLETED probe that confirmed death, meaning
   * the client itself ran to completion and reported that nothing owns the
   * socket, reconciles against the empty list and flips rows to 'restorable'
   * (the T2 path). Every other failure, e.g. a timeout, a permission error
   * or a missing socket file, proves nothing about the server, so the rows
   * are marked 'unknown' instead and a retry is scheduled. The old behavior
   * read both cases as death, and one hiccup offered Restore on every
   * session while the agents were still running.
   */
  async refresh(): Promise<void> {
    if (this.disposed) return;
    let liveInfos: tmux.TmuxSessionInfo[] = [];
    // Phase 16.5.1: the instant the snapshot below is taken. Everything after
    // this line is asynchronous — the list exec, then one `show-environment`
    // per unrecognized session on the socket (44 of them on the author's
    // machine) — so by the time reconcile runs, the list can be hundreds of
    // milliseconds stale and a session created in between is missing from it
    // for a reason that has nothing to do with being unreachable. reconcile()
    // needs this instant to tell "gone" apart from "not born yet".
    const snapshotAt = Date.now();
    try {
      liveInfos = await tmux.listSessions();
    } catch (err) {
      const outcome = listAttemptOutcome(tmux.serverProbeVerdict(err));
      if (outcome.kind === 'unreachable') {
        this.markMachineUnreachable(LOCAL_MACHINE, snapshotAt, err);
        return;
      }
      liveInfos = []; // a completed probe confirmed death — the T2 path
    }
    // Past the boundary, so this list COMPLETED, whichever answer it gave.
    if (this.localUnreachable) {
      this.localUnreachable = false;
      sessionsLog.warn(
        `${LOCAL_MACHINE} session server reachable again. ` +
          `The reconcile below is what moves the rows out of unknown`
      );
    }

    const before = this.statusSnapshot();
    const identified = await this.identify(liveInfos);
    // Item 7. Once per launch, and before reconcile, so both are judging the
    // same list of live sessions.
    this.resolveRestoreJournalOnce(identified);
    this.pruneStaleCreates();
    const result = this.manifest.reconcile(identified, {
      snapshotAt,
      inFlightIds: new Set([
        ...this.createsInFlight.keys(),
        ...this.restoresInFlight
      ])
    });

    const previousLive = new Map(this.liveIds);
    this.liveIds.clear();
    this.byTmuxId.clear();
    for (const [sessionId, tmuxId] of result.bindings) {
      this.liveIds.set(sessionId, tmuxId);
      this.byTmuxId.set(tmuxId, sessionId);
    }
    // A row reconcile refused to judge keeps the binding createSession /
    // restoreSession already recorded for it: this map is the one thing that
    // answers "which tmux session do I attach to", and dropping it would fail
    // the attach just as surely as the 'restorable' flip did.
    for (const [sessionId, tmuxId] of retainedBindings(
      result.skipped.map(({ record }) => record.id),
      previousLive,
      new Set(this.byTmuxId.keys())
    )) {
      this.liveIds.set(sessionId, tmuxId);
      this.byTmuxId.set(tmuxId, sessionId);
    }

    if (result.unknownTmuxNames.length > 0) {
      console.log(
        `[gmux] live tmux sessions with no manifest row (ignored): ` +
          result.unknownTmuxNames.join(', ')
      );
    }

    // Cheap per-session status events for flips the reconcile produced. The
    // capture-sync backstop rides the same judgement — see statusFlipActions
    // for the Phase 15 rule and why a flip FROM 'exited' is not a death.
    for (const rec of this.manifest.listSessions()) {
      const actions = statusFlipActions(before.get(rec.id), rec.status);
      if (actions.broadcast) {
        broadcast(EVT_STATUS_CHANGED, rec.id, rec.status);
        if (actions.captureSync) this.queueCaptureSync(rec);
      }
    }
    this.broadcastSessions();

    // Phase 6/13.5: harvesting sessions that outlived a gmux restart
    // mid-capture get their watch re-armed (no-op once the id is recorded).
    resumeIdHarvests(this.harvestDeps);
  }

  /**
   * One machine could not be reached and its death was NOT confirmed
   * (Phase 67, research 51 §4.3 and §4.4; the machine argument is Phase 71).
   *
   * PER MACHINE, AND THAT IS THE PHASE 71 CHANGE. It moves the rows whose own
   * `machine_id` names `machine` and no other row at all. A link that dropped to
   * one machine says nothing about the sessions on another, and before this the
   * judgement was taken over every row in the manifest because there was only
   * ever one machine for them to be on. This release still writes only `local`
   * into that column, so today the filter selects everything it used to select.
   * It is here now, with a test, because the rung that starts writing other
   * values must not also be the rung that discovers the boundary was missing.
   *
   * Every row that still CLAIMS liveness is written 'unknown'. That is the
   * one honest answer available, because the sessions may be running and
   * Tortie cannot currently see them. The rules this method holds to, and the
   * reason for each:
   *
   *  - `lastSeen` is not touched. Nothing was seen. `manifest.setStatus`
   *    stamps `lastSeen` with the current time, so this writes the status
   *    through `updateSession` instead. A bumped `lastSeen` would also make
   *    the next reconcile treat the row as newer than its own evidence and
   *    skip judging it.
   *  - `liveIds` and `byTmuxId` are left intact. They answer "which tmux
   *    session do I attach to", and during a lost link that answer is still
   *    correct. The next completed reconcile rebuilds them from identity.
   *  - No capture sync runs. A capture sync is the death backstop, and this
   *    is not a death. The later flip from 'unknown' to 'restorable' happens
   *    on the reconcile path, where `statusFlipActions` fires the backstop
   *    exactly once, at the moment death is confirmed.
   *  - No notice and no notification. The dimmed rows and the condition bar
   *    in the renderer are the whole signal.
   *
   * A retry is scheduled at {@link UNREACHABLE_RETRY_MS}. Each retry IS a
   * fresh probe, so recovery needs no separate path: the first list that
   * completes flips these rows out of 'unknown' through the ordinary
   * reconcile, to 'running' if they are alive and to 'restorable' if the
   * completed probe reports no server.
   *
   * ONE FAILURE SHAPE DOES NOT HEAL ON THIS TIMER, and it is worth naming.
   * MEASURED 2026-08-17 with tmux 3.6a: a socket file that does not exist
   * prints "error connecting to <path> (No such file or directory)", which is
   * byte-identical to what a LIVE server whose socket file was deleted
   * prints, so neither can confirm death and both stay 'unknown' however many
   * times they are retried. The control client heals that one instead. Its
   * reconnect loop (500 ms to 10 s) re-runs `ensureServer`, a new server comes
   * up on the socket, and the next list then COMPLETES with zero sessions,
   * which is a listed empty result rather than a failed probe.
   */
  private markMachineUnreachable(
    machine: MachineId,
    snapshotAt: number,
    err: unknown
  ): void {
    const flips = unreachableFlips(
      this.manifest.listSessions(),
      machine,
      snapshotAt,
      new Set([...this.createsInFlight.keys(), ...this.restoresInFlight])
    );
    for (const id of flips) {
      try {
        this.manifest.updateSession(id, { status: 'unknown' });
      } catch (writeErr) {
        sessionsLog.warn(
          `could not mark ${id} unreachable: ${(writeErr as Error).message}`
        );
        continue;
      }
      broadcast(EVT_STATUS_CHANGED, id, 'unknown');
    }
    // Once when the link drops, and again only if a later retry finds more
    // rows to mark. A retry that changes nothing says nothing.
    if (!this.localUnreachable || flips.length > 0) {
      sessionsLog.warn(
        `${machine} session server unreachable and its death is not ` +
          `confirmed. ${flips.length} sessions marked unknown. ` +
          `The list failed with "${(err as Error).message}"`
      );
    }
    this.localUnreachable = true;
    if (flips.length > 0) this.broadcastSessions();
    this.scheduleRefresh(UNREACHABLE_RETRY_MS);
  }

  /**
   * Close every restore attempt the last run of Tortie never finished
   * (Phase 19 item 7).
   *
   * Runs once per launch, on the first refresh, because that is the first
   * moment there is a list of live tmux sessions to compare the journal
   * against. Comparing the two is the whole point: the journal says what was
   * attempted and tmux says what is actually there, and the three situations
   * that used to be indistinguishable are exactly the ones where those two
   * disagree. `resolveRestoreJournal` holds the policy and is a pure function,
   * so every cell of the matrix is tested without a tmux server.
   *
   * It writes a restore RECORD and never a status. Claiming a live session is
   * reconcile's job, by identity, and a second adoption path would give Tortie
   * two answers to "is this session mine".
   */
  private resolveRestoreJournalOnce(live: readonly LiveTmuxSession[]): void {
    if (this.journalResolved) return;
    this.journalResolved = true;

    let open: RestoreAttemptRecord[];
    try {
      open = this.manifest.listUnfinishedRestoreAttempts();
    } catch (err) {
      sessionsLog.warn(
        `could not read the restore journal: ${(err as Error).message}`
      );
      return;
    }
    if (open.length === 0) return;

    const identities: LiveIdentity[] = [];
    for (const s of live) {
      if (s.gmuxId !== undefined) {
        identities.push({ gmuxId: s.gmuxId, tmuxId: s.tmuxId });
      }
    }

    // What each row already says about its last restore. A crash after the
    // record was written and before the attempt was closed must keep the
    // accurate record, not have "not known" written over it.
    const existing = new Map<string, SessionRestore>();
    for (const rec of this.manifest.listSessions()) {
      if (rec.restore !== undefined) existing.set(rec.id, rec.restore);
    }

    for (const r of resolveRestoreJournal(open, identities, existing)) {
      sessionsLog.warn(r.note);
      try {
        // The row may be gone: a session discarded between the crash and this
        // launch has no row to annotate, and the attempt still has to close.
        const row = this.manifest.getSession(r.sessionId);
        if (r.write && row !== undefined) {
          // Durable (Phase 20 item 4), and it must not touch `lastSeen`: this
          // is annotating a row about a restore that ran in a process which is
          // gone. It was an ordinary commit immediately followed by the
          // durable `finishRestoreAttempt`, so a power loss between the two
          // left the journal closed and the row's record lost.
          this.manifest.recordRestoreOutcome(r.sessionId, r.record);
        }
        this.manifest.finishRestoreAttempt(r.attemptId, r.record.kind);
        // Items 7 and 9. Two of the five outcomes leave the session still not
        // back, and those are the only two a person has to act on. The other
        // three end with a live session or with a row that already reported
        // itself, and the Zen rule is that nothing is said when nothing needs
        // a human.
        //
        // The notice latch speaks once per app run, so with several
        // unfinished attempts the user hears about the first one and reads
        // the rest off the session list, which already shows them as
        // restorable.
        if (
          row !== undefined &&
          (r.kind === 'nothing-came-back' || r.kind === 'session-lost')
        ) {
          postDurabilityNotice({
            kind: 'restore-incomplete',
            sessionName: row.name
          });
        }
      } catch (err) {
        sessionsLog.warn(
          `could not close restore attempt ${r.attemptId}: ${(err as Error).message}`
        );
      }
    }
  }

  /**
   * Forget creates that can no longer be in progress. See staleCreateIds in
   * ./reconcile-plan for the rule and the reason the map is timestamped.
   */
  private pruneStaleCreates(): void {
    const stale = staleCreateIds(
      this.createsInFlight,
      Date.now(),
      CREATE_IN_FLIGHT_MAX_MS
    );
    for (const id of stale) this.createsInFlight.delete(id);
  }

  private statusSnapshot(): Map<string, SessionStatus> {
    const map = new Map<string, SessionStatus>();
    for (const rec of this.manifest.listSessions()) map.set(rec.id, rec.status);
    return map;
  }

  // -------------------------------------------------------------------------
  // All-sessions activity watcher (Phase 13 — research 18)
  // -------------------------------------------------------------------------

  /**
   * Watch EVERY session, attached or not. This file owns the TIMER and the
   * BROADCAST; src/main/activity owns the tiers and the state machine.
   *
   * What changed in Phase 13, and why the old body is gone rather than
   * tuned: the poll used to read `#{window_bell_flag}` as `needs_input` (a
   * BEL is an OSC string terminator in practice — 133/133 captured, and
   * codex fires one ~10 times a second WHILE WORKING) and a flat 15 s
   * output-silence rule as `idle`, and then conceded priority to a renderer
   * byte detector that could only see the VISIBLE pane and never released
   * its verdict. Detection now lives entirely here, reads each agent's own
   * state where one exists, and works identically for hidden sessions.
   */
  startStatusWatcher(): void {
    if (this.statusTimer !== null || this.disposed) return;
    this.activity.start();
    this.armStatusTimer(this.statusPollMs);
  }

  private armStatusTimer(intervalMs: number): void {
    if (this.statusTimer !== null) clearInterval(this.statusTimer);
    this.statusPollMs = intervalMs;
    this.statusTimer = setInterval(() => {
      if (this.statusPollBusy) return;
      this.statusPollBusy = true;
      void this.activity
        .tick()
        .catch(() => undefined) // unreachable server — next tick retries
        .finally(() => {
          this.statusPollBusy = false;
          // PHASE 141, added at integration. The handback publish is otherwise
          // an edge, and an edge is lost on a window that reloaded after it
          // went out. This repeats the whole map at its own slower cadence and
          // returns on its second line while nothing has dropped, which is the
          // ordinary case. It reads no screen and no process table.
          this.resumeInPlace.heartbeat();
        });
    }, intervalMs);
    // Never hold the process open just for the poll (smoke harness exits).
    this.statusTimer.unref?.();
  }

  /**
   * Drop to a 2 s cadence when no window has focus — nobody is watching the
   * status dots, and the floor is already only 0.28 % of one core.
   */
  setPollFocused(focused: boolean): void {
    // Phase 70: the remote cadence moves with the local one, 5 s in front and
    // 30 s behind. Those two numbers are CHOSEN rather than measured, and the
    // create sheet says so, because nobody has measured what they cost over a
    // tailnet with real packet loss.
    setRemotePollFocused(focused);
    if (this.disposed || this.statusTimer === null) return;
    const next = focused ? STATUS_POLL_MS : STATUS_POLL_IDLE_MS;
    if (next !== this.statusPollMs) this.armStatusTimer(next);
  }

  /**
   * A pane died and `remain-on-exit failed` kept it readable: record HOW it
   * died, snapshot the scrollback, kill the husk of the session, and flip the
   * manifest to 'exited' — the renderer names the cause with [Restart][Remove].
   *
   * Both halves of the cause are recorded (F2): `exitCode` for a real exit,
   * `exitSignal` for a death BY a signal, which reports an empty exit status
   * and used to leave the UI saying nothing at all.
   *
   * Phase 48 records a third thing: the last five non-empty lines the pane
   * printed. An agent that starts and then exits says why on its way out, and
   * this method used to destroy that text about one second later and leave
   * the user with a number. The text comes from the snapshot capture below,
   * which already reads it, so nothing new is spawned and the pane is not
   * read twice.
   */
  private async reapDeadSession(
    sessionId: string,
    exitCode: number | undefined,
    deadSignal: string | undefined
  ): Promise<void> {
    // PHASE 357 (build/p357/SPEC.md D20). The activity poll fires this
    // without awaiting it, so a store refusal was an unhandled rejection. A
    // session list that stopped reading correctly records nothing more here:
    // the pane has already died, and the window keeps the last list that
    // read cleanly. Any other error is rethrown unchanged.
    try {
      const rec = this.manifest.getSession(sessionId);
      if (!rec || rec.status === 'exited') return; // gmux's own kill got here first
      // PHASE 374. Before the awaits below, so the time since the start is the
      // time it died in. It reads the reaper's two facts and nothing else.
      noteAntigravityDeath(sessionId, exitCode, deadSignal);
      this.attachHost.detach(sessionId); // expected teardown, not a surprise
      // F1: a session we cannot bind to a live tmux id is not ours. Record the
      // death, kill NOTHING.
      const target = this.liveIds.get(sessionId);
      // A holder rather than a bare `let`, because a value assigned inside a
      // callback is not something the compiler can follow through the await
      // below.
      const captured: { text: string | null } = { text: null };
      if (target !== undefined) {
        await captureSessionSnapshot(target, sessionId, {
          reason: 'session-death',
          session: snapshotRecipeOf(rec),
          // Phase 48. The capture is already holding the pane's text and is
          // about to keep only the parts a replay needs. This sink is where the
          // reaper takes its copy.
          onPaneText: (text) => {
            captured.text = text;
          }
        }).catch(() => undefined);
        await tmux.killSession(target).catch(() => undefined);
        this.byTmuxId.delete(target);
      }
      this.liveIds.delete(sessionId);
      // One write, not two: the detail goes into the same patch that already
      // carries the status and both halves of the cause.
      //
      // THE DETAIL IS ALWAYS STATED, and `null` is how "nothing" is stated
      // (Phase 48 fix round). Omitting the field left the previous death's
      // sentence on a row that reconcile had flipped back to 'running' and that
      // then died a second time in silence, so the user read the first death's
      // words under the second death's exit code.
      const exitDetail =
        captured.text === null ? null : (exitDetailFrom(captured.text) ?? null);
      // PHASE 302. THE ROW AGAIN, IMMEDIATELY BEFORE THE WRITE, and the position
      // is the rule: the guard at the top read the row before two awaits, and
      // the monitor reads its sessions before its own awaits and reports a dead
      // pane after them, so a Remove can land between that read and this line
      // with no await here at all. A row the person removed meanwhile keeps its
      // tombstone: no status written over it and no `exited` sent to any window,
      // because writing one moved the row out of Past Sessions and back under
      // the managed list with its saved output already deleted. Everything else
      // below stands, because the pane did die. The read is inside Phase 357's
      // try on purpose: a list that stopped reading correctly during the awaits
      // refuses here, before the write, and records nothing more, as it does at
      // the write.
      const fresh = this.manifest.getSession(sessionId);
      const removedSinceRead = fresh?.status === 'discarded';
      if (removedSinceRead) {
        sessionsLog.info(`a removed session's pane died: id=${sessionId}; it stays in Past Sessions`);
      } else {
        this.manifest.updateSession(sessionId, {
          status: 'exited',
          lastSeen: Date.now(),
          exitDetail,
          ...(exitCode !== undefined ? { exitCode } : {}),
          ...(deadSignal !== undefined ? { exitSignal: deadSignal } : {})
        });
      }
      // The wrapper's own flush is the one that did NOT happen here (a
      // non-zero exit takes the CLI's os.Exit mirror path), so this is the
      // sync that keeps the last turn of the conversation.
      this.queueCaptureSync(rec);
      // The manifest row is the record of truth but it dies with a discard —
      // this line is the copy that survives in the app log (research 21 §10).
      //
      // Phase 115. For a captured session the wrapper field names the process
      // this death actually describes. tmux execs argv[0], and wrapArgv puts
      // the specstory binary there, so the reaped process was specstory and
      // the agent ran inside it. Without this field a killed capture wrapper
      // reads in the log as a killed agent.
      sessionsLog.warn(
        `session death: id=${sessionId} name="${rec.name}" ` +
          `agent=${rec.agent} tmux=${target ?? '(unbound)'} ` +
          `pane_pid=${rec.panePid ?? '?'} exit=${exitCode ?? ''} ` +
          `signal=${deadSignal ?? ''}` +
          (rec.specstory?.enabled === true
            ? ` wrapper=specstory@${rec.specstory.binVersion ?? '?'}`
            : '')
      );
      this.activity.forget(sessionId);
      // PHASE 141, added at integration. A session that has ended holds no
      // handback, and this is what tells every window to drop the record rather
      // than leaving it for the next sweep.
      this.resumeInPlace.forget(sessionId);
      this.hookServer.revoke(sessionId);
      if (!removedSinceRead) broadcast(EVT_STATUS_CHANGED, sessionId, 'exited');
    } catch (err) {
      if (!isManifestStopped(err)) throw err;
    }
  }

  /**
   * Queue the end-of-session SpecStory flush for a captured session; a no-op
   * for every other session.
   *
   * WHERE THIS IS CALLED FROM IS THE WHOLE DESIGN. `specstory run` flushes on
   * its own way out, but not on the two exits gmux actually produces: a
   * non-zero agent exit takes the CLI's `os.Exit(code)` mirror path, and
   * gmux's own end-session sends SIGHUP via `kill-session`, which `run` does
   * not handle. Both leave the tail of the conversation in the agent's native
   * store and out of the markdown. A cwd-scoped `sync` puts it back.
   *
   * Fire-and-forget by construction: the caller is a UI action or a death
   * report, and neither may wait on a CLI.
   */
  private queueCaptureSync(
    rec: ManifestSessionRecord,
    timeoutMs?: number
  ): void {
    const capture = rec.specstory;
    if (capture?.enabled !== true) return;
    const req: SyncRequest = {
      bin: capture.bin,
      provider: capture.provider,
      cwd: rec.cwd,
      agentSessionId: rec.agentSessionId,
      // The session's RECORDED opt-out, not just this run's environment: a
      // session created under GMUX_SPECSTORY_NO_CLOUD=1 can end in an app run
      // that no longer has the variable (a restore in the user's normal gmux),
      // and re-reading only the ambient env there would upload that scratch
      // conversation to their SpecStory Cloud.
      noCloud: capture.noCloud === true || cloudDisabledByEnv(),
      ...(timeoutMs !== undefined ? { timeoutMs } : {})
    };
    this.syncOwners.set(req, rec.id);
    this.syncQueue.enqueue(req);
  }

  /** Resolves when every queued capture sync has finished (tests, quit). */
  captureSyncsIdle(): Promise<void> {
    return this.syncQueue.idle();
  }

  broadcastSessions(): void {
    const sessions = this.listSessions();
    broadcast(EVT_SESSIONS_CHANGED, sessions);
    this.onSessionsBroadcast?.(sessions);
  }

  // -------------------------------------------------------------------------
  // Scrollback (Phase 12.3) — tmux copy-mode over the session's real history
  // -------------------------------------------------------------------------

  /**
   * Run one tmux command for the scroll controller.
   *
   * Over the CONTROL CLIENT while it is up: a wheel notch then costs ~1 ms
   * round trip, where spawning a `tmux` process costs ~20 ms — the difference
   * between scrolling and dragging a slideshow. One command per call: a
   * `;`-joined sequence emits one %begin/%end block per command and would
   * desync the control client's pending queue (measured on 3.6a).
   */
  private readonly runScrollCommand: tmux.TmuxScrollRunner = Object.assign(
    async (args: readonly string[]): Promise<string> => {
      if (this.control.connected) {
        const lines = await this.control.sendCommand(
          args.map(tmux.quoteTmuxArg).join(' ')
        );
        return lines.join('\n');
      }
      return tmux.execTmux([...args]);
    },
    // Phase 294: this Mac's session runner, the one runner a gesture toward
    // live may re-freeze a parked view through (`refreezes` on
    // TmuxScrollRunner in src/main/tmux/scroll.ts).
    { refreezes: true as const }
  );

  /**
   * Pane-addressable tmux target for a session: its live `$-id`, which is
   * also pane-addressable (`=name` is honored for target-SESSION resolution
   * but NOT for target-PANE resolution — see tmux/sessions.ts).
   *
   * F1: no binding means no target. Driving copy-mode through a name would
   * scroll whatever session happens to hold it.
   *
   * Phase 95: no binding is a fact rather than a failure, so this returns
   * null instead of throwing. The ordinary state with no binding is a session
   * on this Mac that is not running. The throw made the renderer's 1 Hz poll
   * print a stack trace once a second for as long as such a session was on
   * screen.
   *
   * THIS MAC ONLY. A session on another machine never has a binding here and
   * is answered by `remoteScroll` below before this is asked (Phase 320.1).
   */
  private scrollTarget(sessionId: string): string | null {
    return this.liveIds.get(sessionId) ?? null;
  }

  /**
   * Scroll a session on another machine exactly as one here is scrolled
   * (Phase 320.1, build/p3201/SPEC.md §3.5), or answer null when the session is
   * this Mac's and today's path applies byte for byte.
   *
   * The decision is synchronous and in this order:
   *
   *   `liveIds` holds the id                   null: this Mac's path, unchanged
   *   ended on its machine                     NO_PANE_HERE
   *   no connection this run on its machine    NO_PANE_HERE (Phase 320's
   *                                            pass-through, today exactly),
   *                                            except a pane that is or may
   *                                            be scrolled back, or has keys
   *                                            waiting, on a machine a key
   *                                            may ask once more (`awaitsReopen`,
   *                                            the ruled round): not reachable
   *                                            now, so the pane is kept
   *   connection not up, or the row not yet
   *     listed on the connection that is up    the not-reachable-now value
   *   a live row on the current connection,    NO_PANE_HERE, and nothing is
   *     whose first read could not be read     written (`proveRemoteRead`)
   *   a live row on the current connection     the SAME `scroll.ts` operation,
   *                                            through that machine's guarded
   *                                            runner, at the row's `$N`
   *
   * An id no machine holds this run is asked of the manifest: a row recorded on
   * another machine (a restored pane mounted before its machine's first list)
   * reads NO_PANE_HERE when that machine has no connection this run and the
   * not-reachable-now value otherwise; anything else is NO_PANE_HERE, which is
   * what this Mac's path answers for it too.
   *
   * It never throws and never rejects. A failure of the far operation is the
   * not-reachable-now value, logged once per machine per connection.
   *
   * THE SECOND BUILD (build/p3201/SPEC.md §6.5, D3, D5, D6). Every answer for a
   * session on another machine, live or not reachable now, carries
   * `keysOrderedInMain`, and the renderer then holds and fences no keystroke:
   * this method and `routeKey` (../machines/scroll-order.ts), which the attach
   * host asks for every keystroke, keep the two roads to the far pane apart.
   * An operation of `kind` `park` on a pane not known to be parked runs in
   * this order:
   *
   *   awaitRoadQuiet   the attach has carried no key for ROAD_QUIET_MS; nothing
   *                    is written yet, so a key typed now takes the attach, and
   *                    the park is DROPPED (the fix round, F2): the person is
   *                    typing, and the answer is a read and nothing else. Keys
   *                    still held for a connection that was down drop it too
   *   noteWritten      from here every key takes the control connection, behind
   *                    a cancel, in the connection's own order
   *   proveRemoteRead  once per connection, a read that parks nothing; a
   *                    connection it cannot read withdraws the count and
   *                    answers NO_PANE_HERE, and carries no keystroke after
   *                    the ones already on their way
   *   readBeforePark   one read; a program that has the screen or the mouse is
   *                    answered with that read and never parked (D3); a key
   *                    typed since the scroll began drops it the same way (F2);
   *                    otherwise the pane is Tortie's own park (F3)
   *   the operation    the same scroll.ts sequence as this Mac's
   *   undoRacedPark    a park the program raced is cancelled
   *   leaveForProgram  a pane Tortie parked whose program has since taken the
   *                    screen or the mouse goes back to it (F3), on this
   *                    operation's own fresh read, for every counted one
   *   noteAnswer       what the pane is now, in the order the reads were written
   *   noteSettled      the operation is no longer in flight; with nothing else
   *                    in flight the next key takes the attach again (F1)
   *
   * Any other operation that can leave the pane parked (anything on a pane
   * known or feared parked, and every `park` of one known parked) is counted
   * in flight the same way, without the wait or the first read. A poll of a
   * pane not known parked is a read and nothing else, and is not counted: it
   * would otherwise flip a keystroke typed at rest onto the other road.
   */
  private remoteScroll(
    sessionId: string,
    kind: RemoteScrollKind,
    op: (
      run: tmux.TmuxScrollRunner,
      target: string
    ) => Promise<tmux.PaneScrollState>
  ): Promise<TerminalScrollState> | null {
    if (this.liveIds.has(sessionId)) return null;
    const address = remoteScrollAddress(sessionId);
    if (address.kind === 'ended') return Promise.resolve(NO_PANE_HERE);
    let machineId: string;
    if (address.kind === 'unknown') {
      const record = remoteRecordOf(sessionId);
      if (
        record === null ||
        !isRemoteRecord(record) ||
        record.removedAt !== undefined ||
        typeof record.machineId !== 'string'
      ) {
        return Promise.resolve(NO_PANE_HERE);
      }
      machineId = record.machineId;
    } else {
      machineId = address.machineId;
    }
    const carriage = remoteScrollRunner(machineId);
    // Phase 320.1's ruled round: a pane only that machine's connection can
    // return, on a machine a keystroke may ask once more, stays addressable.
    if (carriage.kind === 'none') {
      return Promise.resolve(awaitsReopen(sessionId, machineId) ? PANE_NOT_REACHABLE_NOW : NO_PANE_HERE);
    }
    if (carriage.kind === 'waiting' || address.kind !== 'live') {
      return Promise.resolve(PANE_NOT_REACHABLE_NOW);
    }
    const { run: carriageRun, generation } = carriage;
    const target = address.tmuxId;
    const road = roadFacts(sessionId);
    // D3 and D6: a park of a pane this Mac does not know to be parked.
    const gated = kind === 'park' && !road.parked;
    // F2: the keystrokes routed so far. One more before the park is written
    // drops it, because the person is typing.
    const keysAtStart = keysSoFar(sessionId);
    const ordered = async (): Promise<TerminalScrollState> => {
      // F2 and F4: a park asked while kept keys wait for their connection, or
      // whose quiet wait saw a keystroke, is dropped before anything is written.
      const wanted = !gated || (road.held === 0 && (await awaitRoadQuiet(sessionId)));
      // D6: whatever can leave the pane parked keeps keys on the carriage.
      const counted = (kind === 'park' && wanted) || road.parked || road.mayBeParked;
      if (counted) noteWritten(sessionId);
      // Every read and park this operation writes takes its number in write
      // order, which is the order `noteAnswer` applies answers in.
      const run = stampedRunner(sessionId, carriageRun);
      let settle = counted;
      try {
        const proof = await this.proveRemoteRead(machineId, generation, carriageRun, target);
        if (proof === 'unreadable') {
          // Nothing but that read crossed, and nothing will on this
          // connection: uncounted, so no key is kept off the attach for it.
          if (counted) noteWithdrawn(sessionId);
          settle = false;
          return NO_PANE_HERE;
        }
        let state: tmux.PaneScrollState;
        if (!wanted) {
          // F2: the park the person's typing overtook. A read, nothing else.
          state = await tmux.readPaneScroll(run, target);
        } else if (gated) {
          state = await undoRacedPark(
            run,
            target,
            await readBeforePark(run, target, op, {
              stillWanted: () => keysSoFar(sessionId) === keysAtStart,
              parking: () => noteParkedByUs(sessionId)
            })
          );
        } else {
          state = await op(run, target);
        }
        // F3: a pane Tortie parked, whose program has since taken the screen or
        // the mouse, goes back to it. Only on a counted operation, so every key
        // typed meanwhile is on this same connection, behind it.
        if (counted) state = await leaveForProgram(sessionId, run, target, state);
        noteAnswer(sessionId, state, run.lastStamp());
        return { ...state, hasPane: true, keysOrderedInMain: true };
      } catch (err: unknown) {
        // Only what this operation itself wrote can have moved the pane.
        const stamp = run.lastStamp();
        if (stamp > 0 && tmux.isUnreadableScrollAnswer(err)) {
          noteAnswer(sessionId, 'unreadable', stamp);
        } else if (stamp > 0 && counted) {
          noteAnswer(sessionId, 'failed', stamp);
        }
        noteRemoteScrollFailed(machineId, generation, err);
        return PANE_NOT_REACHABLE_NOW;
      } finally {
        if (settle) noteSettled(sessionId);
      }
    };
    return ordered();
  }

  /**
   * Per machine, the connection whose FIRST scroll read has been read, and
   * what it proved (Phase 320.1's fix round). Lazily made, so the scroll
   * methods still run when they are borrowed off the prototype.
   */
  private remoteReadProofs?: Map<
    string,
    { generation: number; proof: Promise<'readable' | 'unreadable'> }
  >;

  /**
   * NEVER PARK WHAT CANNOT BE READ (Phase 320.1's fix round). Before the first
   * operation on a machine's connection, one READ of the pane, which writes
   * nothing to it; every later operation on the same connection reuses the
   * answer.
   *
   * WHY. A machine's reads are read strictly (`parseRemoteState` in
   * ../tmux/scroll.ts): an answer that is not eight whole numbers is an error,
   * never "live, no history". But a relative scroll is PIPELINED, so by the
   * time its read comes back unreadable, `copy-mode` and the scroll have
   * already reached the far pane, and a pane parked where Tortie cannot read it
   * loses keystrokes. The attack verifier measured exactly that over a control
   * client with no UTF-8 locale, before the read's separator was fixed: the
   * pane sat parked while Tortie read it as live, and 115 of 330 characters
   * typed after a notch were lost. The separator fix is what makes the read
   * work there; this is what makes any read that still does not work fail to
   * TODAY'S behaviour rather than to a parked pane: a connection whose first
   * read cannot be read answers NO_PANE_HERE for every operation, which is
   * Phase 320's pass-through wheel and keys that go straight, and nothing is
   * ever written to that machine's panes over that connection. A new
   * connection is asked again.
   *
   * A read that got no answer proves nothing either way, so it is forgotten
   * and the next operation asks again; its caller answers the
   * not-reachable-now value, as any failure does.
   */
  private proveRemoteRead(
    machineId: string,
    generation: number,
    run: tmux.TmuxScrollRunner,
    target: string
  ): Promise<'readable' | 'unreadable'> {
    const proofs = (this.remoteReadProofs ??= new Map());
    const held = proofs.get(machineId);
    if (held !== undefined && held.generation === generation) return held.proof;
    const proof: Promise<'readable' | 'unreadable'> = tmux
      .readPaneScroll(run, target)
      .then(
        () => 'readable' as const,
        (err: unknown) => {
          if (tmux.isUnreadableScrollAnswer(err)) {
            // Second build, D10: no keystroke takes this connection either.
            noteUnreadableConnection(machineId, generation);
            sessionsLog.info(
              `a session on ${machineId} answered a scroll read in a shape ` +
                `Tortie does not read, so its panes keep today's wheel on this ` +
                `connection and nothing is scrolled there. Said once per ` +
                `connection.`
            );
            return 'unreadable' as const;
          }
          if (proofs.get(machineId)?.proof === proof) proofs.delete(machineId);
          throw err;
        }
      );
    proofs.set(machineId, { generation, proof });
    return proof;
  }

  async scrollState(
    input: TerminalScrollPollInput
  ): Promise<TerminalScrollState> {
    const remote = this.remoteScroll(input.sessionId, 'read', (run, target) =>
      tmux.readPaneScroll(run, target)
    );
    if (remote !== null) return remote;
    const target = this.scrollTarget(input.sessionId);
    if (target === null) return NO_PANE_HERE;
    // A READ AND NOTHING ELSE. Copy-mode holds a parked reader's content by
    // itself as the agent writes; the correcting scroll this used to run here
    // was the thing dragging the reader backwards. `tmux/scroll.ts`'s
    // `scrollPaneTo` carries the measurement and the deletion.
    const state = await tmux.readPaneScroll(this.runScrollCommand, target);
    return { ...state, hasPane: true };
  }

  async scrollBy(input: TerminalScrollByInput): Promise<TerminalScrollState> {
    const lines = Math.trunc(input.lines);
    const remote = this.remoteScroll(
      input.sessionId,
      lines > 0 ? 'park' : lines < 0 ? 'unpark' : 'read',
      (run, target) => tmux.scrollPaneBy(run, target, input.lines)
    );
    if (remote !== null) return remote;
    const target = this.scrollTarget(input.sessionId);
    if (target === null) return NO_PANE_HERE;
    const state = await tmux.scrollPaneBy(
      this.runScrollCommand,
      target,
      input.lines
    );
    return { ...state, hasPane: true };
  }

  async scrollTo(input: TerminalScrollToInput): Promise<TerminalScrollState> {
    const remote = this.remoteScroll(
      input.sessionId,
      Math.trunc(input.position) > 0 ? 'park' : 'unpark',
      (run, target) => tmux.scrollPaneTo(run, target, input.position)
    );
    if (remote !== null) return remote;
    const target = this.scrollTarget(input.sessionId);
    if (target === null) return NO_PANE_HERE;
    const state = await tmux.scrollPaneTo(
      this.runScrollCommand,
      target,
      input.position
    );
    return { ...state, hasPane: true };
  }

  async scrollLive(sessionId: string): Promise<TerminalScrollState> {
    const remote = this.remoteScroll(sessionId, 'unpark', (run, target) =>
      tmux.exitPaneScroll(run, target)
    );
    if (remote !== null) return remote;
    const target = this.scrollTarget(sessionId);
    if (target === null) return NO_PANE_HERE;
    const state = await tmux.exitPaneScroll(this.runScrollCommand, target);
    return { ...state, hasPane: true };
  }

  // -------------------------------------------------------------------------
  // Scrollback facts (Phase 13.7) — pull only, over the control client
  // -------------------------------------------------------------------------

  /**
   * What src/main/scrollback needs to answer a question, and nothing more.
   * `nameOf` doubles as the ownership test: a session on the private socket
   * that the manifest does not know is not the user's scrollback bill.
   */
  private scrollbackDeps(): ScrollbackServiceDeps {
    return {
      run: this.runScrollCommand,
      tmuxIdOf: (sessionId) => this.liveIds.get(sessionId) ?? null,
      nameOf: (tmuxId) => {
        const sessionId = this.byTmuxId.get(tmuxId);
        if (sessionId === undefined) return null;
        return this.manifest.getSession(sessionId)?.name ?? null;
      },
      snapshotsDir,
      settings: getSettings
    };
  }

  async scrollbackStats(): Promise<ScrollbackStats> {
    const stats = await readScrollbackStats(this.scrollbackDeps());
    // The disk thresholds ride the samples Settings just paid for, rather
    // than an hourly timer nobody asked for.
    this.scrollbackWatch.checkDisk(stats.saved.bytes, stats.diskFreeBytes);
    return stats;
  }

  async sessionScrollback(
    sessionId: string
  ): Promise<SessionScrollbackFacts | null> {
    return readSessionScrollback(this.scrollbackDeps(), sessionId);
  }

  async scrollbackReport(): Promise<string> {
    return buildScrollbackReport(this.scrollbackDeps());
  }

  // -------------------------------------------------------------------------
  // Sessions API (used by IPC handlers AND the smoke harness)
  // -------------------------------------------------------------------------

  /**
   * The session list every surface draws from. Tombstones stay out (Phase
   * 29): this one filter covers `sessions:list`, `broadcastSessions`, and
   * therefore the session rail, search over sessions, Context and the
   * project tab rollup. The Past Sessions panel reads
   * {@link listRemovedSessions} instead.
   *
   * PHASE 357. Once the store has stopped because the session list stopped
   * reading correctly, this answers the last list that read cleanly, or an
   * empty list when none ever did, and never throws that refusal.
   */
  listSessions(): Session[] {
    // PHASE 357 (build/p357/SPEC.md D19). The compose is the body this method
    // had, unchanged but for its indentation. It is an arrow rather than a
    // second method so the seam tests that borrow `listSessions` onto a plain
    // host holding `manifest` alone still reach every line of it.
    const compose = (): Session[] => {
      // PHASE 72. ONE ROW PER ID, and this merge is the part of the rung most
      // likely to go wrong, so the rule is written out rather than left in the
      // shape of the code.
      //
      // Before this, a remote session had no manifest row and the two lists could
      // simply be concatenated. Now a session Tortie created on a machine is in
      // BOTH: a manifest row written at create time, and a feed row read from that
      // machine every pass. Concatenating would draw it twice.
      //
      //   a manifest row on this Mac        toSession, unchanged
      //   a manifest row on a machine       projected by that machine's own truth
      //   a feed row with no manifest row   projected as it was in Phase 70
      //
      // The third case is not a leftover to clean up. It is every remote session
      // created by 0.34 or 0.35, which wrote no row, and it is a session the pane
      // environment rescue re-bound after a create lost its answer. Both are real
      // sessions running right now, and dropping them from the list would hide
      // work a person can see on the other machine.
      const out: Session[] = [];
      const covered = new Set<string>();
      // PHASE 368 (build/p368/SPEC.md D7). The width table of THIS Mac's
      // server, read once per list. A row on this Mac carries it, so its pane
      // counts every emoji in the cells that server draws it in. A row on
      // another machine carries none and keeps today's widths, because no
      // other machine's tmux build has been measured.
      const widths = localCellWidths();
      for (const rec of this.manifest.listSessions()) {
        if (rec.status === 'discarded') continue;
        covered.add(rec.id);
        if (rec.machineId === undefined || rec.machineId === LOCAL_MACHINE) {
          out.push(
            widths === null
              ? toSession(rec)
              : { ...toSession(rec), cellWidths: widths }
          );
          continue;
        }
        // PHASE 72, SECOND FIX ROUND. `toSession` stamps the instant of the copy
        // for a local row. `projectRemoteRecord` cannot, because the machines
        // layer is not allowed to reach into the restore layer and its own test
        // holds that rule. So the stamp happens here, which is the one place the
        // two lists are merged, exactly as it does in the feed loop below.
        //
        // Without it the saved output panel was unreachable for every remote
        // session that HAS a manifest row, which is every remote session this
        // build creates. The copies were on disk the whole time. The menu item
        // stayed disabled and the kept-here line never drew, because both read
        // this field.
        const remote = atHomeOnItsMachine(projectRemoteRecord(rec));
        const remoteSavedAt = savedOutputAt(remote.id);
        // PHASE 93, FIX ROUND, and it was found by driving a real machine rather
        // than by reading the code. `projectRemoteRecord` builds a session from
        // eight named fields and the record's tab stamp is not one of them, so a
        // remote row reached the window with no record of the tab a person had
        // closed. `jumpToSession` reads exactly that field to decide whether a
        // tab coming back needs a sentence, so every remote session was told it
        // never had a tab. It is stamped HERE for the same reason
        // `savedOutputAt` is: this is the one place the two lists are merged, and
        // the machines layer is not allowed to reach into the manifest's codecs.
        const withTab =
          rec.projectTombstone === undefined
            ? remote
            : {
                ...remote,
                closedProject: {
                  name: rec.projectTombstone.projectName,
                  path: rec.projectTombstone.path,
                  closedAt: rec.projectTombstone.closedAt
                }
              };
        out.push(
          remoteSavedAt === null
            ? withTab
            : { ...withTab, savedOutputAt: remoteSavedAt }
        );
      }
      for (const session of remoteSessions()) {
        if (covered.has(session.id)) continue;
        // PHASE 90.3. The folder the machine reports, so a feed row lands in the
        // tab for a folder on that machine rather than under a tab on this Mac.
        const shown = atHomeOnItsMachine(session);
        // PHASE 72 FIX ROUND. A feed row has no manifest row, so `toSession` never
        // saw it and nothing stamped the instant of the copy Tortie keeps of its
        // output. The menu item that opens the saved output panel is offered only
        // for a row that carries one, so without this the panel was unreachable
        // for exactly the rows an older Tortie created.
        //
        // It is stamped HERE rather than in the machines layer because that layer
        // is not allowed to reach into the restore layer, which is a rule its own
        // test holds. This is the one place the two lists are merged, so it is the
        // one place a field that comes from a third place belongs.
        const savedAt = savedOutputAt(session.id);
        out.push(savedAt === null ? shown : { ...shown, savedOutputAt: savedAt });
      }
      // PHASE 152. Where the agent keeps this conversation's record, stamped in
      // the one place the two lists are merged, for exactly the reason
      // `savedOutputAt` is stamped here: it is a fact from a third place, it is
      // the same fact for a local row and a remote one, and one surface drawing
      // it from a second reading is how two answers to one question begin.
      //
      // It is derived rather than stored, and ../overview/reader is the one
      // resolver that derives it. The cost per row is one stat for a session
      // whose record is already known, and the whole list is handed over in one
      // call so that the re-asking about rows whose record is NOT known yet has a
      // budget for the pass rather than a cost per row. See ./record-path.ts.
      //
      // PHASE 344. A session on another machine with no stamp of its own carries
      // its folder's record of a close, because since this phase a close is
      // recorded for the folder itself and a session this Mac holds no row for
      // has no stamp. The window's memo re-reads the project list when that
      // record appears or goes, and Go to session reads it. One point read per
      // such session; a session on this Mac is never touched.
      return stampRecordLocations(withClosedFolderRecords(out, (m, p) => this.manifest.closedRemoteFolder(m, p)));
    };
    try {
      // PHASE 378 (build/p378/SPEC.md D30). Then the sessions of the projects
      // this Mac JOINED, as each owner's door last listed them, AFTER both
      // stamps: a joined session's record is on another Mac and its folder is a
      // token, so neither a stat nor a manifest read is ever made for one. Its
      // id (`share:<joinId>:<id>`) cannot meet a manifest row's, so one row per
      // id holds by construction. (Merged here rather than inside `compose`,
      // so compose's own return reads as it did; the integrator's.)
      const list = [...compose(), ...sharedSessions()];
      // A copy is kept, never the answer itself, so a caller that sorts or
      // splices the array it was handed cannot change what a stopped list
      // answers later (the fix round).
      this.lastCleanList = [...list];
      return list;
    } catch (err) {
      // The store refused before SQLite because the session list stopped
      // reading correctly. Answer the last list that read cleanly, as a copy
      // so no caller can edit what the next one is handed, which is what
      // keeps a broadcast from a timer from throwing. Anything else is
      // today's error, unchanged.
      if (!isManifestStopped(err)) throw err;
      return [...(this.lastCleanList ?? [])];
    }
  }

  /**
   * RAW, tombstones included, on purpose: smoke and conformance cleanups use
   * this to see and hard delete leftover rows of any status.
   */
  listSessionRecords(): ManifestSessionRecord[] {
    return this.manifest.listSessions();
  }

  /**
   * Past Sessions data (Phase 29): discarded rows only, newest removal first.
   *
   * PHASE 293. Each row now says which machine it is on, through
   * {@link removedSessionOf} above. The filter and the order are unchanged.
   */
  listRemovedSessions(): Session[] {
    return this.manifest
      .listSessions()
      .filter((rec) => rec.status === 'discarded')
      .map(removedSessionOf)
      // A discarded row with NULL removed_at cannot be produced by this
      // build. If one exists anyway (a hand edited file), it sorts last and
      // is never pruned.
      .sort((a, b) => (b.removedAt ?? 0) - (a.removedAt ?? 0));
  }

  /**
   * ⌘T create. Manifest row is written BEFORE the tmux spawn (§2.4 Step 0);
   * on spawn failure the row is removed and the error surfaces to the UI.
   *
   * Phase 116: the whole body runs inside the ledger. The guard therefore
   * sits above `createMachineIdFor` and above the capture refusal read, which
   * Phase 94 placed first for exactly this reason: a path composed later
   * cannot sit above it. A refused remote create never reaches the exec plane.
   *
   * Phase 125 moved the body to ./create-local.ts. The gate, the entry name
   * and the returned promise are unchanged, and the two load bearing positions
   * above are now the first two statements of that file.
   *
   * PHASE 360, HIS RULING OF 2026-11-14 ("360 a", build/p360/SPEC.md D24). A
   * create during which the session list stopped answers as the parent does:
   * the stopped list's own refusal, `MANIFEST_STOPPED` with its one sentence,
   * so the sheet stays open on it and the window stays on the session in use.
   * It is decided HERE, from the store's own latch once the create has
   * ended, and never from the order in which a window hears the stopped
   * notice: the fix round's reverify measured the create's answer overtaking
   * that notice in a busy window (the session in use printing and a long task
   * as the create ended), and the window then landed on the new session,
   * which main does not open while the list is stopped, drew "Can't connect
   * to this session" and had closed the session in use (7 of 7; the parent
   * stayed, 3 of 3).
   *
   * Nothing is lost, which is why he chose it: the session keeps running
   * (nothing here ends it, and Tortie never ends a session on its own), its
   * row was written before the stop so a relaunch over a fine file reads it,
   * and a second Create is refused before anything starts. Every other create
   * answers the session it started, as the rest of the phase built it. The
   * refusal is the one the parent's create met at its read-back, `getSession`
   * (when the record write was what met the stop the parent named
   * `updateSession` instead; no surface draws a detail). A create that fails
   * passes its error through untouched, and every create entry point reaches
   * this one method: the sheet, quick create, the agent hotkeys, the phone's
   * start and Restart.
   *
   * HIS SECOND RULING (2026-11-16, "360 a"): ON THIS MAC, so a create on
   * another machine answers what the parent answers. The check is decided by
   * the one rule the create itself decides its machine by (`createMachineIdFor`,
   * ./launch-plan). The reverify of the first ruling measured why: with the
   * list stopped after that machine had answered (a stop at the create's tab
   * write), the parent closed the sheet on the running session 7 of 7 and this
   * check made it say "Restart Tortie, then try again" 7 of 7 for a session
   * running over there. The window's reason for the check is where main opens
   * a session while the list is stopped: none on this Mac, and on another
   * machine one that a list of that machine has shown, from memory
   * (`attachSessionAdmitted` → `remoteSessionRow`).
   *
   * SO ON ANOTHER MACHINE IT IS ASKED OF ONE CREATE, the one no list has shown
   * yet (build/p360/SPEC.md D26, his second ruled round's measurement): there
   * the window landed on a session main did not open (typing never reached
   * it, not even when it was chosen again later), while the parent answered a
   * failure and stayed on the session in use. That create answers the
   * parent's refusal; a create on another machine that a list has shown
   * answers its session, as the parent does, and the window then does what
   * the parent's does (from that machine's own tab both builds land on the
   * new session, which some runs draw "Machine unreachable" and which then
   * takes no key he types).
   *
   * HIS THIRD RULING (2026-11-17, "360 a then ship 115.0"; D27): a create on
   * another machine whose list stopped BEFORE that machine's create returned
   * never reaches this check. Its own feed met the stopped store, and
   * `remoteCreate` lets that refusal through, as the parent did, so it
   * answers "Restart Tortie, then try again" and the window stays on the
   * session in use. Answering the session there was worse than the parent:
   * the window landed on it, drawn "Machine unreachable" and taking none of
   * his keys, or, from a tab on this Mac, fell back to that tab's last shell,
   * and the session in use was lost until a restart.
   */
  createSession(input: CreateSessionInput): Promise<Session> {
    return this.ledger.admit('createSession', async () => {
      const session = await createLocalSession(input, this.createDeps);
      if (
        this.manifest.stoppedReading() &&
        (createMachineIdFor(input) === undefined || remoteSessionRow(session.id) === null)
      ) {
        throw manifestStoppedError('getSession');
      }
      return session;
    });
  }

  /**
   * F2 rename: tmux first (when live), manifest always, event loop confirms.
   *
   * Phase 116: admitted, because it writes the manifest and can exec remotely.
   */
  renameSession(input: RenameSessionInput): Promise<Session> {
    return this.ledger.admit('renameSession', () =>
      this.renameSessionAdmitted(input)
    );
  }

  private async renameSessionAdmitted(
    input: RenameSessionInput
  ): Promise<Session> {
    if (input.name.trim().length === 0) {
      throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');
    }
    // Phase 70: a remote row has no manifest record, so the rename lands on the
    // far side and on its `@gmux-name` stamp, which is what makes the new name
    // survive a Tortie quit.
    if (isRemoteSessionId(input.sessionId)) {
      const renamed = await remoteRename(input.sessionId, input.name);
      this.broadcastSessions();
      return renamed;
    }
    const rec = this.mustGetSession(input.sessionId);
    const target = this.liveIds.get(rec.id);
    let updated: ManifestSessionRecord;
    if (target !== undefined) {
      try {
        const applied = await tmux.renameSession(target, input.name);
        updated = this.manifest.renameSession(
          rec.id,
          input.name,
          applied.tmuxName
        );
      } catch (err) {
        if (!isGmuxError(err, 'SESSION_NOT_FOUND')) throw err;
        // Died between reconciles — rename the durable record anyway.
        updated = this.manifest.renameSession(
          rec.id,
          input.name,
          tmux.sanitizeSessionName(input.name)
        );
        this.scheduleRefresh();
      }
    } else {
      // Restorable/exited: manifest-only; the restore path re-dedupes.
      updated = this.manifest.renameSession(
        rec.id,
        input.name,
        tmux.sanitizeSessionName(input.name)
      );
    }
    this.broadcastSessions();
    return toSession(updated);
  }

  /**
   * Kill: attach client, tmux session, then manifest status → 'exited'.
   *
   * THE ORDER IS THE PROMISE (Phase 19 rule, restated for Phase 26.3). The
   * end confirm now tells the user "the scrollback is saved first, so you
   * can restore this session later", and the sentence is true only because
   * the capture below runs — and its durable write RETURNS — before
   * `tmux.killSession` is issued. The row itself is preserved ('exited',
   * never deleted), with its resume argv, so Restore stays possible after a
   * manual end. Nothing here may be reordered to kill first.
   */
  killSession(sessionId: string): Promise<void> {
    // Phase 116: admitted, because it destroys a session and can exec
    // remotely. A kill admitted before shutdown is joined so its capture and
    // its status write land before the final snapshot.
    return this.ledger.admit('killSession', () =>
      this.killSessionAdmitted(sessionId)
    );
  }

  private async killSessionAdmitted(sessionId: string): Promise<void> {
    // PHASE 293. ASKED FIRST, ABOVE THE REMOTE BRANCH, and the position is the
    // rule. This body had no status gate, so an End that landed on a row another
    // window had just removed wrote `exited` over `discarded` below while
    // `removed_at` stayed set and the saved output was already gone: the row
    // left Past Sessions and came back under the managed list with nothing
    // behind it. The session manager's batch End makes a fresh read and then
    // this call with an await between them, which is exactly that window.
    //
    // Above the remote branch because a removed row on another machine is
    // normally out of the feed maps already (`forgetRemoteRow`) and falls to
    // the local path, but a row some map still holds must not reach a machine
    // on the strength of a tombstone. A row only a feed holds has no record,
    // and `endRefusal` passes it. The sentence and the reasons for what is NOT
    // refused are in ./lifecycle-gate.ts.
    const endRefused = endRefusal(this.manifest.getSession(sessionId));
    if (endRefused !== null) {
      throw gmuxError('INVALID_INPUT', endRefused, sessionId);
    }
    // PHASE 84, ITEM 2. THE ORDER HERE IS THE PROMISE, exactly as it is on the
    // local branch below.
    //
    // Phase 70 wrote this branch with no capture in it, and the comment said
    // the release saved no scrollback for a session on another machine. Phase
    // 72 made that false. Copies of a remote screen are taken on a two minute
    // cadence and kept on this Mac. So the newest copy at the moment a person
    // pressed End was up to two minutes old, and the last two minutes of the
    // agent's work, including its final answer, were not in it. The end confirm
    // for a remote session now says a copy is saved first, and this is what
    // makes that word true.
    //
    // A capture that fails NEVER cancels the kill. The person asked for the
    // session to end and it ends. What changes is that the promise is withdrawn
    // in words, through the same notice channel the local branch uses, with
    // `remote: true` so the sentence does not offer a conversation that is not
    // coming back.
    if (isRemoteSessionId(sessionId)) {
      const remoteRow = remoteSessionRow(sessionId);
      const saved = await captureRemoteSessionNow(sessionId);
      if (!saved) {
        sessionsLog.warn(
          `the end-time copy of "${remoteRow?.name ?? sessionId}" on ` +
            `${remoteRow?.machineId ?? 'that machine'} was not written`
        );
        postDurabilityNotice({
          kind: 'snapshot-failed',
          sessions: 1,
          // A remote copy is written to this Mac's disk like any other, so a
          // full disk is possible. It is not distinguished here, because
          // `captureRemoteSessionNow` answers with one boolean and a guess at
          // the cause would be a guess.
          outOfSpace: false,
          ...(remoteRow !== null ? { sessionName: remoteRow.name } : {}),
          atSessionEnd: true,
          remote: true
        });
      }
      this.attachHost.detach(sessionId);
      await remoteKill(sessionId);
      // PHASE 320.1's second build: its roads are forgotten with it.
      forgetScrollRoads(sessionId);
      broadcast(EVT_STATUS_CHANGED, sessionId, 'exited');
      this.broadcastSessions();
      return;
    }
    const rec = this.mustGetSession(sessionId);
    const watch = this.idCaptureWatches.get(sessionId);
    if (watch !== undefined) {
      watch.cancel();
      this.idCaptureWatches.delete(sessionId);
    }
    this.attachHost.detach(sessionId);
    // F1 (research 21 §6): kill the session we can PROVE is this row's — the
    // `?? rec.tmuxName` that used to stand in here aimed kill-session at a
    // mutable, reusable NAME, and was reproduced destroying a live session
    // gmux never created. No live binding ⇒ nothing to kill; the row still
    // ends, because ending it is what the user asked for.
    const target = this.liveIds.get(sessionId);
    // PHASE 323. The session's own processes, read BEFORE the hang-up, and
    // ended after the broadcast if they outlive it. Null for a plain shell (a
    // person's `nohup` there is his to keep, ruling R2), for a row with no live
    // binding, and whenever the read could not prove anything.
    let tree: SessionTree | null = null;
    if (target !== undefined) {
      // PHASE 323, THE FIX ROUND. The tree read STARTS here, beside the
      // capture below, and is awaited after it and before the hang-up. Both
      // are reads, so what the order promises still holds: the scrollback is
      // written before anything is hung up, and nothing is signalled before
      // the hang-up. Taken one after the other they made every End answer the
      // window about 57 ms later on his Mac (the verifier's side by side),
      // which is worse than today.
      const treeRead =
        rec.agent !== 'shell' ? this.readEndTree(target, rec.name) : null;
      // Session-close snapshot (§2.4 Step 2 capture point) — best-effort,
      // BEFORE the pane disappears. Best-effort means a full disk can never
      // block ending a session; it no longer means silent (Phase 26.3). The
      // confirm the user just accepted promised the save, so a capture that
      // could not write is reported through the notice channel: the
      // scrollback was not saved, and Restore will bring back the
      // conversation only. The renderer writes the sentence; `sessionName`
      // and `atSessionEnd` are the facts it needs.
      if (rec.status !== 'exited' && rec.status !== 'restorable') {
        await captureSessionSnapshot(target, sessionId, {
          reason: 'session-close',
          session: snapshotRecipeOf(rec)
        }).catch((err: unknown) => {
          sessionsLog.warn(
            `end-time snapshot failed for "${rec.name}": ` +
              `${(err as Error).message}`
          );
          postDurabilityNotice({
            kind: 'snapshot-failed',
            sessions: 1,
            outOfSpace: err instanceof DurableWriteError && isOutOfSpace(err),
            sessionName: rec.name,
            atSessionEnd: true
          });
        });
      }
      // PHASE 323. THE ORDER IS THE PROMISE: the capture and the tree read
      // above, both finished, then the hang-up. Nothing is signalled before
      // the hang-up.
      tree = treeRead === null ? null : await treeRead;
      await tmux.killSession(target); // idempotent — already-gone is fine
      this.byTmuxId.delete(target);
    }
    this.liveIds.delete(sessionId);
    // PHASE 302. THE GATE ASKED AGAIN, ON A FRESH READ, IMMEDIATELY BEFORE THE
    // WRITE. The one at the top of this method read the row before the capture
    // and the hang-up, and a row that ended on its own or was already ended is
    // one a Remove is accepted on, so the Remove can land inside those awaits.
    // Writing `exited` then moved the removed row out of Past Sessions and back
    // under the managed list with its saved output already deleted. The session
    // was still ended, which is what the person asked for, so the End resolves;
    // what is not written is a status over the removal, and no window is told
    // the session ended, because it is in Past Sessions already.
    const endedRemoved = endRefusal(this.manifest.getSession(sessionId)) !== null;
    if (endedRemoved) {
      sessionsLog.info(`a session was removed while it ended: id=${sessionId}; it stays in Past Sessions`);
    } else {
      this.manifest.setStatus(sessionId, 'exited');
    }
    // kill-session is a SIGHUP, which `specstory run` does not handle at all —
    // without this the debounced tail of the conversation is simply lost.
    this.queueCaptureSync(rec);
    this.activity.forget(sessionId);
    // PHASE 141, added at integration. A session that has ended holds no
    // handback, and this is what tells every window to drop the record rather
    // than leaving it for the next sweep.
    this.resumeInPlace.forget(sessionId);
    this.hookServer.revoke(sessionId);
    if (!endedRemoved) broadcast(EVT_STATUS_CHANGED, sessionId, 'exited');
    this.broadcastSessions();
    // PHASE 323. LAST, and not awaited: the End answers the window before the
    // waits, and a quit does not wait for them either (the fix round).
    if (tree !== null) this.endAfterHangup(tree, rec.name);
  }

  /**
   * PHASE 323. The session's tree, read by the `$-id` `liveIds` holds and
   * never by a name, the manifest's create-time `panePid` or anything else a
   * row remembers. The roots are the session's LIVE panes whose process is the
   * answering server's own child (`../proc/session-tree.ts` says why), and the
   * processes read are those on the panes' terminals, which is every process
   * the hang-up is aimed at, in about 4 ms rather than the whole table's 60.
   *
   * Null means only the hang-up is sent, which is what End did before this
   * phase: no live pane (nothing to log), or a read that failed (one line).
   */
  private async readEndTree(
    target: string,
    name: string
  ): Promise<SessionTree | null> {
    try {
      const roots = parsePaneRoots(
        await tmux.execTmux(sessionPanesArgv(tmux.formatSessionTarget(target)), {
          timeoutMs: TREE_READ_TIMEOUT_MS
        })
      );
      if (roots.length === 0) return null;
      const table = await this.endTreeDeps.readTerminals(
        roots.map((r) => r.tty)
      );
      if (table !== null) return readSessionTree(table, roots, process.pid);
    } catch {
      // Falls through to the one line below.
    }
    sessionsLog.warn(
      `the panes or processes of "${name}" could not be read when it was ` +
        'ended, so only the hang-up was sent'
    );
    return null;
  }

  /**
   * PHASE 323. End what the hang-up was aimed at and did not end, in the
   * background of the End that read it. One line names each process ended by
   * its program's name, pid and the last signal it was sent, and never by its
   * command line.
   *
   * THE FIX ROUND: handed to nothing a quit waits on. Joining it made a quit
   * that followed an End wait out the graces with the window still on screen
   * (4.8 s after a Gemini End, 6.6 s for a process that ignores both signals,
   * against no wait at all today), which is worse than today. So an End
   * followed at once by a quit leaves what it would have ended running, as it
   * always did; an End that the app outlives by the graces ends it.
   */
  private endAfterHangup(tree: SessionTree, name: string): void {
    void endHangupSurvivors(tree, this.endTreeDeps)
      .then((report) => {
        if (report.ended.length > 0) {
          const each = report.ended
            .map((p) => `${p.name} ${p.pid} ${p.signal}`)
            .join(', ');
          sessionsLog.info(
            `ended ${report.ended.length} process(es) of "${name}" that ` +
              `outlived the hang-up: ${each}`
          );
        }
        if (report.readFailed) {
          sessionsLog.warn(
            `the process table could not be read again after "${name}" ` +
              'was ended, so nothing further was signalled'
          );
        }
      })
      .catch((err: unknown) => {
        sessionsLog.warn(
          `ending what outlived "${name}" failed: ${(err as Error).message}`
        );
      });
  }

  /**
   * The HARD delete: the row is gone and nothing brings it back. Since Phase
   * 29 the user's Remove goes through {@link removeSession} instead; the
   * callers that stay here are the ones whose rows must never appear in Past
   * Sessions — restart's old-row cleanup (a tombstoned leftover would carry
   * the same name as its live replacement and hazard two live sessions on
   * one conversation id), and smoke and conformance cleanups, which must
   * remove tombstones too.
   */
  discardSession(sessionId: string): void {
    // Phase 116: a durable delete, refused once shutdown starts.
    if (this.shuttingDown || this.disposed) {
      throw shutdownRefusal('discardSession');
    }
    // The row is going, so its hold on its conversation goes with it. Anything
    // else would keep a discarded session's claim alive for the rest of the
    // run and stop a new session in that folder from recording an id. A row
    // that still exists keeps its claim, including an exited one, because a
    // restore of it resumes that conversation.
    releaseConversationClaims(sessionId);
    this.manifest.deleteSession(sessionId);
    // The row is gone, so its snapshot and its hook settings are unreachable
    // garbage now.
    this.releaseSessionResources(sessionId);
  }

  /**
   * The user's Remove (Phase 29): tombstone, not delete. The row moves to
   * Past Sessions and Restore can bring the conversation back. Disk hygiene
   * is unchanged from the old remove, and that is deliberate: the claim is
   * released so a new session in that folder can record an id, the snapshot
   * generations go because a restore from here returns the conversation and
   * not the screen (the panel says so), and the hook settings file goes
   * because restoreSession rewrites it on the way back.
   */
  removeSession(sessionId: string): void {
    // Phase 116: a durable tombstone write, refused once shutdown starts.
    if (this.shuttingDown || this.disposed) {
      throw shutdownRefusal('removeSession');
    }
    // PHASE 84, ITEM 3. THE DURABLE HALF FIRST, THEN THE MEMORY HALF.
    //
    // The old order returned as soon as `forgetRemoteRow` found the id in
    // memory, which is true for every remote row this run created, saw or
    // ended. `markSessionRemoved` never ran, nothing durable was written, and
    // the next broadcast redrew the row reading "not running". A Remove stuck
    // only after a relaunch, which is not what a person pressing Remove is
    // asking for.
    //
    // A row created by 0.34 or 0.35 has no manifest record at all. It skips the
    // block below and the memory half alone is still the whole of what can be
    // done for it, which is why the two halves are separate rather than one
    // branch.
    //
    // The record is asked whether it names ANOTHER machine rather than merely
    // whether it exists. Every local row is in this manifest too, and a guard
    // that only asked "is there a record" would tombstone a local row here and
    // then tombstone it a second time on the path below.
    const record = remoteRecordOf(sessionId);
    const hasRemoteRecord = record !== null && isRemoteRecord(record);
    if (hasRemoteRecord || isRemoteSessionId(sessionId)) {
      if (hasRemoteRecord) {
        releaseConversationClaims(sessionId);
        this.manifest.markSessionRemoved(sessionId);
        this.releaseSessionResources(sessionId);
      }
      // Phase 70. The memory half. NOTHING IS SENT TO ANY MACHINE. It returns
      // false for a row this run never saw, and that is not a failure. The
      // durable half above is the whole of what such a row needed.
      forgetRemoteRow(sessionId);
      // PHASE 320.1's second build: its roads are forgotten with it.
      forgetScrollRoads(sessionId);
      this.broadcastSessions();
      return;
    }
    // PHASE 293. The LOCAL path only, and directly after the lookup, so a
    // refused Remove has cancelled no watch and deleted no saved output. This
    // method never killed anything and had no status gate, so a Remove that
    // landed on a row that had turned live since its menu was drawn tombstoned
    // it while the process ran on with no row pointing at it, which is issue
    // 27. For a session on this Mac the status column IS what every surface
    // draws, so the record is the truth. The remote branch above is untouched,
    // because a remote record's column is not the truth and that branch sends
    // nothing to any machine (./lifecycle-gate.ts).
    const removeRefused = removeRefusal(this.mustGetSession(sessionId));
    if (removeRefused !== null) {
      throw gmuxError('INVALID_INPUT', removeRefused, sessionId);
    }
    // A live harvest watch must not write a conversation id onto a tombstone.
    const watch = this.idCaptureWatches.get(sessionId);
    if (watch !== undefined) {
      watch.cancel();
      this.idCaptureWatches.delete(sessionId);
    }
    releaseConversationClaims(sessionId);
    this.manifest.markSessionRemoved(sessionId);
    this.releaseSessionResources(sessionId);
  }

  /**
   * The cleanup the hard delete and the tombstone share (extracted at Phase
   * 29 integration): the live-id maps, the activity tracker, the hook token,
   * the snapshot generations and the hook settings file. The two exits
   * differ ONLY in what happens to the manifest row, and one body here keeps
   * the disk hygiene from drifting between them.
   */
  private releaseSessionResources(sessionId: string): void {
    const live = this.liveIds.get(sessionId);
    if (live !== undefined) this.byTmuxId.delete(live);
    this.liveIds.delete(sessionId);
    this.activity.forget(sessionId);
    // PHASE 141, added at integration. A session that has ended holds no
    // handback, and this is what tells every window to drop the record rather
    // than leaving it for the next sweep.
    this.resumeInPlace.forget(sessionId);
    this.hookServer.revoke(sessionId);
    void deleteSnapshot(sessionId).catch(() => undefined);
    forgetAntigravitySession(sessionId); // PHASE 374: its plan numbers go with it
    rm(claudeHookSettingsPath(sessionId), { force: true }).catch(
      () => undefined
    );
  }

  /**
   * Start streaming a session into `sender` (visible pane mount).
   *
   * Phase 116: admitted, because an attach spawns an attach host process.
   * Detach stays unguarded on purpose: the teardown itself detaches.
   *
   * PHASE 368 (build/p368/SPEC.md D1). `size` is the pane's fitted size, as
   * the renderer sent it and therefore unchecked: every branch below spawns
   * its client at `attachSizeFor(size)`, never at tmux's 80 by 24 when a size
   * is known.
   */
  attachSession(
    sessionId: string,
    sender: WebContents,
    size?: unknown
  ): Promise<void> {
    return this.ledger.admit('attachSession', () =>
      this.attachSessionAdmitted(sessionId, sender, size)
    );
  }

  /**
   * PHASE 368 (build/p368/SPEC.md D1, D2). The size an attach client is
   * spawned at: the pane's own when it sent a valid one, then the last size a
   * pane was fitted at, then none, which leaves the attach host's 80 by 24.
   * A valid size the pane sent is also the last fitted size from here on.
   *
   * WHY IT MATTERS. The renderer used to attach, and only then push the size it
   * had fitted. When that push came a few milliseconds late the program in the
   * session was told 80 by 24 and the real size about 250 ms later, and a long
   * reply drawn in between was left duplicated or overprinted in the history
   * (research 145 section 3.2, measured: 1 of 4 returns lost the race with the
   * push held 15 ms, 4 of 4 at 30 ms). Spawned at the fitted size, the client
   * changes nothing.
   *
   * Synchronous, so it adds no await to the branches that must have none
   * between their last check and the spawn.
   */
  private attachSizeFor(size: unknown): TerminalSize | null {
    const given = sanitizeTerminalSize(size);
    if (given !== null) {
      this.lastFittedSize = given;
      return given;
    }
    return this.lastFittedSize ?? null;
  }

  /**
   * PHASE 368 (build/p368/SPEC.md D2). The size a create or a restore is made
   * at: the request's own, then the last size a pane was fitted at, then null,
   * which sends no `-x` or `-y` and keeps tmux's 80 by 24. Unlike an attach, a
   * create's size is a guess about a pane that does not exist yet, so it never
   * becomes the last fitted size.
   */
  private sizeForCreate(size: unknown): TerminalSize | null {
    return sanitizeTerminalSize(size) ?? this.lastFittedSize ?? null;
  }

  private async attachSessionAdmitted(
    sessionId: string,
    sender: WebContents,
    size?: unknown
  ): Promise<void> {
    // PHASE 326. This attach's ticket, taken before anything else and before
    // any await, so a detach or a newer attach for the same session makes a
    // waited attach below spawn nothing.
    const ticket = this.attachTickets.take(sessionId);
    // PHASE 378 (build/p378/SPEC.md D32). A session on a Mac this one JOINED is
    // read and written through that Mac's door by its own pane, never attached:
    // no pty, no sign in, no list of any server is made for it. Refused here,
    // the statement after the ticket (`conformance:farattach` holds the ticket
    // first) and before every await and every spawn below.
    if (isSharedSessionId(sessionId)) {
      throw gmuxError('SESSION_NOT_FOUND', 'This session is on another Mac.', 'shared');
    }
    // PHASE 70. A remote attach is a pty running the sign in program, carrying
    // that machine's own tmux on the far end. The composition is in
    // src/main/attach/attach-plan.ts and the target is the immutable identifier
    // the last completed list from that machine reported, never a name: a name
    // prefix-matches, and a prefix match on another machine would stream a
    // stranger's session into this tab.
    const remote = remoteSessionRow(sessionId);
    if (remote !== null) {
      this.attachListedRemote(sessionId, remote, sender, size);
      return;
    }
    // PHASE 326. A session on another machine is never looked for on this Mac's server.
    const far = remoteRecordOf(sessionId);
    if (far !== null && isRemoteRecord(far)) {
      await this.attachFarUnbound(sessionId, far, sender, ticket, size);
      return;
    }
    const rec = this.mustGetSession(sessionId);
    if (rec.status === 'restorable' || rec.status === 'exited') {
      throw gmuxError(
        'SESSION_NOT_FOUND',
        'This session is not running right now.',
        `status: ${rec.status}`
      );
    }
    let target = this.liveIds.get(sessionId);
    if (target === undefined) {
      // Maps can lag one reconcile behind — resolve directly before failing,
      // BY IDENTITY (F1). Matching on the name here would stream a stranger's
      // session into this tab and let the user type into it.
      const live = await tmux.listSessions();
      const info = live.find((s) => s.gmuxId === sessionId);
      if (info === undefined) {
        this.scheduleRefresh();
        throw gmuxError(
          'SESSION_NOT_FOUND',
          'This session is no longer running.',
          rec.tmuxName
        );
      }
      target = info.sessionId;
      this.liveIds.set(sessionId, target);
      this.byTmuxId.set(target, sessionId);
    }
    // AttachHost prefixes '='; '=$n' strips to the immutable $-id (verified
    // against tmux 3.6a) — rename-proof addressing.
    // PHASE 368 (D1). Spawned at the pane's size, so tmux is never told 80 by
    // 24 for a pane that is not.
    const fitted = this.attachSizeFor(size);
    this.attachHost.attach({
      sessionId,
      tmuxName: target,
      sender,
      cwd: rec.cwd,
      ...(fitted !== null ? { cols: fitted.cols, rows: fitted.rows } : {})
    });
  }

  /**
   * PHASE 70's remote attach, for a row a completed list of that machine
   * reported. PHASE 326 moved these statements here unchanged, so the immediate
   * branch above and the waited one below compose the attach in one place.
   */
  private attachListedRemote(
    sessionId: string,
    remote: RemoteSessionRow,
    sender: WebContents,
    size?: unknown
  ): void {
    if (remote.status === 'exited') {
      throw gmuxError(
        'SESSION_NOT_FOUND',
        'This session is not running right now.',
        `status: ${remote.status}`
      );
    }
    const machine: RemoteMachineContext = readyRemoteContext(remote.machineId);
    // PHASE 342 (build/p342/SPEC.md D4b). A machine whose tmux was replaced
    // while its server kept running, by a program Tortie has not measured with
    // that server, would open a terminal that closes at once (measured: "open
    // terminal failed"), so the attach is refused here with the pair's own
    // first line, before anything spawns. Synchronous, with nothing awaited
    // between it and the spawn below.
    assertFarPairUsable(remote.machineId);
    // PHASE 368 (D1). The far client is spawned at the pane's size too; ssh
    // hands that size to the far side's own terminal.
    const fitted = this.attachSizeFor(size);
    this.attachHost.attach({
      sessionId,
      tmuxName: remote.tmuxId,
      sender,
      machine,
      ...(fitted !== null ? { cols: fitted.cols, rows: fitted.rows } : {})
    });
  }

  /**
   * PHASE 326. An attach to a session whose record names another machine and
   * which no completed list of that machine has reported yet.
   *
   * THE DEFECT. Such an attach used to fall through to the local branch, list
   * THIS Mac's server, not find a session that runs somewhere else, and refuse
   * with "This session is no longer running." over a session that was running.
   * A session created alone in a remote tab is attached before its far stamp
   * lands, which is how 16 of Phase 320's refusals happened.
   *
   * It waits instead (./far-attach.ts), bounded by
   * `REMOTE_ATTACH_BIND_WAIT_MS`, for the create or for one fresh list of that
   * machine, and then attaches through the one remote composition or refuses in
   * the remote side's own words. A wait that comes back to a pane that has gone
   * spawns nothing: the check below and the spawn have no await between them.
   */
  private async attachFarUnbound(
    sessionId: string,
    far: ManifestSessionRecord,
    sender: WebContents,
    ticket: number,
    size?: unknown
  ): Promise<void> {
    const machineId = far.machineId ?? '';
    const verdict = await awaitFarBinding(this.farAttachDeps, {
      sessionId,
      machineId,
      budgetMs: REMOTE_ATTACH_BIND_WAIT_MS,
      live: () => this.attachStillWanted(sessionId, ticket, sender),
      signal: this.attachTickets.signal
    });
    if (verdict.kind === 'stale') return;
    if (verdict.kind !== 'row') {
      throw farBindingRefusal(verdict, { machineId, tmuxName: far.tmuxName });
    }
    if (!this.attachStillWanted(sessionId, ticket, sender)) return;
    this.attachListedRemote(sessionId, verdict.row, sender, size);
  }

  /**
   * PHASE 326. True while the attach holding `ticket` is still the one wanted:
   * no detach or newer attach moved the ticket, the pane's web contents are
   * alive, and the core is neither quitting nor disposed.
   */
  private attachStillWanted(
    sessionId: string,
    ticket: number,
    sender: WebContents
  ): boolean {
    return (
      this.attachTickets.holds(sessionId, ticket) &&
      !sender.isDestroyed() &&
      !this.shuttingDown &&
      this.disposed !== true
    );
  }

  detachSession(sessionId: string): void {
    // PHASE 326. First, so an attach still waiting for its machine spawns nothing.
    this.attachTickets.invalidate(sessionId);
    this.lastGeometry.delete(sessionId);
    this.attachHost.detach(sessionId);
  }

  /**
   * The renderer re-fit a pane. Two things happen: the attach client is
   * resized (tmux follows its client), and — when the geometry ACTUALLY
   * changed — the activity monitor is told, so the repaint that follows is
   * scored as reflow rather than as the agent working (Phase 12.11; the rule
   * and its window live in activity/state-machine.ts).
   *
   * The change test is not an optimization: FitAddon fires on every observed
   * container resize, and a re-fit that lands on the same cols/rows repaints
   * nothing. Spending the grace window on it would blind the detector for no
   * reason.
   */
  resizeSession(input: ResizeInput): void {
    const geometry = `${String(input.cols)}x${String(input.rows)}`;
    const changed = this.lastGeometry.get(input.sessionId) !== geometry;
    this.lastGeometry.set(input.sessionId, geometry);
    // PHASE 368 (D2). Every fit a pane pushes is the size the next attach,
    // create or restore that names none of its own is made at.
    const fitted = sanitizeTerminalSize(input);
    if (fitted !== null) this.lastFittedSize = fitted;
    this.attachHost.resize(input.sessionId, input.cols, input.rows);
    if (changed) this.activity.noteGeometryChange(input.sessionId);
  }

  // -------------------------------------------------------------------------
  // Projects API
  // -------------------------------------------------------------------------

  /**
   * Open a folder on this Mac as a project tab.
   *
   * PHASE 274 — ONE FOLDER IS ONE PROJECT HOWEVER IT IS SPELLED.
   *
   * THE DEFECT. `projects.path` is UNIQUE (../manifest/schema.ts:49) and
   * SQLite's uniqueness is byte-exact, while the line below stores
   * `resolvePath(path)`, which is `node:path.resolve` and never a `realpath`.
   * So whatever spelling reached this method was what got stored and what
   * `ON CONFLICT(path)` compared. On a case-insensitive volume — the APFS
   * DEFAULT, and what the operator's machine and the reporter's both run — one
   * folder opened as `~/source/proj` and again as `~/Source/proj` minted TWO
   * ROWS. Two rows is two tabs with one name, and the two `WHERE project_path`
   * updates at ../manifest/sessions-repository.ts:812 and :847 are byte-exact
   * too, so the person's sessions divided between them. issue 25, belucid.
   *
   * MEASURED, through the SHIPPED `ProjectsRepository` over a scratch database
   * carrying the shipped table shape, with the disk spelling `<s>/Source/proj`
   * and the typed spelling `<s>/source/proj` naming one inode:
   *
   *   before: two `upsertProject` calls -> listProjects() answers 2 rows
   *   after:  two adds through the identity question -> 1 row, and the SAME
   *           row id is returned for both spellings
   *   and a genuinely different folder added afterwards still makes its own row
   *
   * THE REPAIR, and it is a question moved rather than a string rewritten. This
   * method stops asking "is there a row whose `path` column equals this string"
   * and starts asking "is there a row that names this FOLDER", which the
   * filesystem answers by dev+ino in ../fs/folder-identity.ts. If one does, that
   * row is returned unchanged — its uuid, its spelling, its sessions, its
   * layouts, its tab — nothing is written and nothing is re-spelled.
   *
   * WHAT IT DELIBERATELY DOES NOT DO, because Phase 273's commit refused
   * normalising at this call site for reasons that still stand. The stored path
   * is a durable identity in four places: `projects.path` itself, the two
   * `WHERE project_path = ?` joins, `targetKey` in @shared/workspace-target,
   * which writes the bare path as the `gmux.splitLayouts` key, and `sameTarget`
   * beside it. Re-spelling a stored row would strand every one of them, and
   * nine of the record sets involved live in localStorage, which main cannot
   * reach (../recents/store.ts:13-14 is that wall). So the four sites keep
   * comparing a stored spelling against the same stored spelling — a comparison
   * that has always worked — and the only thing that changes is that there is
   * now exactly one stored spelling per folder to compare. It also means the
   * tab spine still shows the folder with the spelling the person opened it
   * with, which is the line this phase is not allowed to cross.
   *
   * THE COST, measured rather than estimated. One `SELECT` and zero syscalls on
   * the fast path, which is every add of a folder spelled the way it was first
   * opened. A miss walks the local rows at two `statSync` each; 100 misses took
   * 835 µs on this machine, so about 8 µs a row, and the operator's live
   * manifest holds nine local project rows. That is under 100 µs, once per
   * project add, on a gesture that already stats the folder on the line above
   * and already has SQLite open.
   */
  addProject(path: string): Project {
    // Phase 116: a durable write, refused once shutdown starts. It completes
    // inside one tick, so it needs refusal but not admission.
    if (this.shuttingDown || this.disposed) throw shutdownRefusal('addProject');
    const abs = resolvePath(path);
    if (!isDirectory(abs)) {
      throw gmuxError(
        'INVALID_INPUT',
        'That folder does not exist.',
        abs
      );
    }
    const existing = projectNamingFolder(this.manifest, abs);
    if (existing !== undefined) {
      // PHASE 93, and the tombstone cleared is the FOUND row's own. Clearing it
      // for `abs` would stamp a spelling no row carries.
      this.manifest.clearProjectTabClosed({ path: existing.path });
      return existing;
    }
    const project = this.manifest.upsertProject({
      id: randomUUID(),
      path: abs,
      // Phase 74: basename is empty for the root of a volume. See
      // ../projects/name for what a nameless folder is called and why.
      name: projectNameForPath(abs)
    });
    // PHASE 93. The folder has a tab again, so the record of the last close is
    // no longer true and is cleared. Leaving it would let a surface tell a
    // person they had closed a tab that is open in front of them.
    this.manifest.clearProjectTabClosed({ path: abs });
    return project;
  }

  /**
   * PHASE 90.3. One folder on one machine, opened as a project tab.
   *
   * IT ANSWERS A REASON WORD AND NEVER A SENTENCE. The renderer draws every
   * sentence a person reads about a machine, which keeps them all in one file
   * and keeps the vocabulary audit reading one file.
   *
   * ONE ROUND TRIP, AND IT IS A READ. `listRemoteDir` asks that machine what is
   * inside the folder, through the frozen `dir-list` script Phase 84 shipped. It
   * writes nothing on either computer. It is asked HERE, once per project add,
   * rather than once per session create, which is where research 56 section 4.5
   * moved it.
   *
   * IT DOES NOT FAIL OPEN. A machine that did not answer refuses the add. That
   * is the opposite of `assertRemoteDirUsable`, which fails open on purpose
   * because a create is about to talk to the same machine anyway. Nothing talks
   * to the machine after this, so a tab made on no answer at all would be a tab
   * whose folder nobody ever checked.
   */
  addRemoteProject(
    input: AddRemoteProjectInput
  ): Promise<AddRemoteProjectResult> {
    // Phase 116: admitted, because it writes a durable project row and reads
    // the folder through the exec plane.
    return this.ledger.admit('addRemoteProject', () =>
      this.addRemoteProjectAdmitted(input)
    );
  }

  private async addRemoteProjectAdmitted(
    input: AddRemoteProjectInput
  ): Promise<AddRemoteProjectResult> {
    const path = input.path.trim();
    if (!path.startsWith('/')) return { ok: false, reason: 'notAbsolute' };
    if (machineRow(input.machineId) === null) {
      return { ok: false, reason: 'noSuchMachine' };
    }
    try {
      readyRemoteContext(input.machineId);
    } catch {
      return { ok: false, reason: 'notConnected' };
    }
    const listing = await listRemoteDir({ machineId: input.machineId, path });
    if (listing.refusal !== null) return { ok: false, reason: listing.refusal };
    // The machine's OWN resolution of the path, not the string that was typed.
    // A person who typed a trailing slash gets the tab the machine named.
    const stored = listing.path.length > 0 ? listing.path : path;
    const alreadyOpen =
      this.manifest.getRemoteProject(input.machineId, stored) !== undefined;
    const project = this.manifest.upsertRemoteProject({
      machineId: input.machineId,
      path: stored,
      name: projectNameForPath(stored)
    });
    // PHASE 93, the same clear the local add runs, matched on this machine so a
    // folder with the same path on this Mac keeps its own record.
    this.manifest.clearProjectTabClosed({
      path: stored,
      machineId: input.machineId
    });
    // PHASE 336. A project open on a confirmed machine is a folder Tortie may
    // write under, so the folder a person just opened BY HAND is pinned here:
    // its device and inode on that machine, read once, which every write then
    // compares in the same call. An already-open row is pinned again, which is
    // how a person re-pins a folder after a write answered that it changed. It
    // never throws and never fails the open; a failed read keeps the old pin.
    await pinOpenedFolder(input.machineId, stored);
    return { ok: true, project, alreadyOpen };
  }

  /**
   * PHASE 357. Once the store has stopped because the session list stopped
   * reading correctly, this answers the last project list that read cleanly,
   * for the reason {@link listSessions} does, and never throws that refusal.
   * It has to: the tray's blocked feed takes `onSessionsBroadcast` and reads
   * this list inside EVERY broadcast (../tray/blocked-feed.ts), so a throw here
   * escaped the very timer the session list stopped throwing from, and a
   * window that reloads asks for both lists before it draws either.
   */
  listProjects(): Project[] {
    try {
      const projects = this.manifest.listProjects();
      // A copy is kept, for the reason listSessions keeps one (the fix round).
      this.lastCleanProjects = [...projects];
      // PHASE 378 (build/p378/SPEC.md D30). Every OPEN joined project, as a tab
      // with no folder (`machineId` `share:<joinId>`), after the manifest's.
      // Kept out of the copy above: it is not the manifest's, and it answers
      // even while the session list has stopped reading.
      return [...projects, ...sharedProjects()];
    } catch (err) {
      if (!isManifestStopped(err)) throw err;
      return [...(this.lastCleanProjects ?? []), ...sharedProjects()];
    }
  }

  removeProject(projectId: string): void {
    // Phase 116: it deletes the project row and stamps sessions, refused once
    // shutdown starts.
    if (this.shuttingDown || this.disposed) {
      throw shutdownRefusal('removeProject');
    }
    // PHASE 378 (build/p378/SPEC.md D30). A joined project's tab is not a
    // manifest row: closing it keeps the join, stops asking its owner's door
    // about it, and stamps and deletes nothing here. Its sessions leave the
    // list with it, so the window is told at once.
    if (isSharedMachineId(projectId)) {
      if (closeSharedProject(projectId)) this.broadcastSessions();
      return;
    }
    // Closing the tab also stops the repo watcher (Phase 4) — best-effort,
    // and BEFORE the row disappears so we still know the path.
    const project = this.manifest
      .listProjects()
      .find((p) => p.id === projectId);
    // PHASE 90.3. The watcher watches a folder on THIS Mac. A tab for a folder
    // on another machine never armed one, and asking to stop watching a path
    // that names nothing here would be a local read done in a machine's name.
    if (project !== undefined && (project.machineId ?? 'local') === 'local') {
      void unwatchGitRepo(project.path).catch(() => undefined);
    }
    // PHASE 93. The sessions this tab leaves behind are stamped with what Tortie
    // knew about the tab, in ONE DURABLE WRITE, BEFORE the project row is
    // deleted.
    //
    // WHY THIS ORDER AND NOT THE OTHER. The project row has never been durable.
    // A crash between these two writes can therefore only lose the tab, which
    // costs a tab and nothing else. Deleting first and stamping second could
    // lose the record of a tab that is already gone, which is the exact state
    // this item exists to remove.
    //
    // NO STATUS MOVES AND NOTHING IS ENDED. Every session in the folder keeps
    // running, keeps its `project_path` and its `machine_id`, and stays in the
    // attention list where it can be reached and cleared.
    let stampedCount = 0;
    // PHASE 344. Whether the tab closed was for a folder on another machine,
    // whose close is recorded for the folder itself whether or not a session
    // row was stamped.
    let closedOnMachine = false;
    if (project !== undefined) {
      const machineId = project.machineId ?? 'local';
      closedOnMachine = machineId !== 'local';
      stampedCount = this.manifest.markProjectTabClosed(
        machineId === 'local'
          ? { path: project.path }
          : { path: project.path, machineId },
        {
          v: 1,
          projectId: project.id,
          projectName: project.name,
          ...(machineId === 'local' ? {} : { machineId }),
          path: project.path,
          closedAt: Date.now()
        }
      );
      if (stampedCount > 0) {
        sessionsLog.info('project tab closed, sessions stamped', {
          projectId: project.id,
          sessions: stampedCount
        });
      }
    }
    this.manifest.deleteProject(projectId); // sessions keep their history
    // PHASE 93, FIX ROUND. The stamp above is a fact about a SESSION, and the
    // window holds its own copy of the session list. Closing a tab pushes the
    // project list and nothing else, so without this the rows in the window
    // still read as sessions whose folder never had a tab.
    //
    // MEASURED on 2026-08-19 in build/probe-p93-attention.mjs: 700 ms after the
    // close was confirmed, the window's row for a session in that folder still
    // carried no record of the tab, and it carried one after a quit and a
    // start. `jumpToSession` reads exactly that field to decide whether a tab
    // coming back needs a sentence, so a person who closed a tab themselves
    // could be told the folder had never had one. It is pushed here, once,
    // rather than waiting for the next poll.
    //
    // PHASE 344. A close of a tab on a machine is pushed even when it stamped
    // no row, because `listSessions` now carries the folder's record on that
    // folder's sessions this Mac did not start. A local close with no session
    // still pushes nothing.
    if (stampedCount > 0 || closedOnMachine) this.broadcastSessions();
  }

  // -------------------------------------------------------------------------
  // Shutdown — attach clients die, tmux sessions all SURVIVE (T1 by design)
  // -------------------------------------------------------------------------

  /**
   * Phase 116. Called once by `shutdownGmuxCore()` as soon as the boot has
   * settled. From this line on, every guarded mutator answers with the typed
   * `SHUTTING_DOWN` refusal instead of running against a core that is about
   * to be disposed.
   */
  beginShutdown(): void {
    this.ledger.beginShutdown();
    // PHASE 326. An attach waiting for its machine ends at once, spawning
    // nothing, so it never holds the quit's join.
    this.attachTickets.shutdown();
  }

  /**
   * Phase 116. Wait for every admitted mutation to settle, bounded.
   *
   * The bound keeps the promise the quit path has always made: a sick call
   * can never wedge quit. The common quit pays nothing here, because the set
   * is empty unless a mutation is actually in flight.
   */
  async joinAdmitted(deadlineMs: number): Promise<void> {
    await this.ledger.join(deadlineMs);
  }

  /**
   * PHASE 141. Put the command that continues this session's conversation back
   * on the person's prompt, and say what the screen showed afterwards.
   *
   * IT NEVER PRESSES ENTER. The person presses Enter, at the end of the line
   * Tortie typed, in the session he is already looking at. That is the only
   * press that starts anything, and it is the same promise the armed restore
   * has made since the first release.
   *
   * A SESSION ON ANOTHER MACHINE IS NOT SERVED AND SAYS SO. There is no local
   * process table over there, so no witness can ever exist for such a row, and
   * `resumeMark` in the renderer already returns nothing for every remote row
   * for the same family of reasons. A remote version of this would be its own
   * phase.
   */
  async resumeSessionInPlace(sessionId: string): Promise<ResumeInPlaceResult> {
    if (isRemoteSessionId(sessionId)) {
      return { landing: null, refusal: 'not-here', before: 0, after: 0 };
    }
    return this.resumeInPlace.resumeInPlace(sessionId);
  }

  /**
   * PHASE 200. Wait for the shutdown `dispose()` started on the hook server.
   * Resolves at once when no dispose has run. Never throws.
   */
  async joinHookShutdown(): Promise<void> {
    await this.hookShutdown;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.refreshTimer !== null) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    if (this.statusTimer !== null) {
      clearInterval(this.statusTimer);
      this.statusTimer = null;
    }
    if (this.sessionsBroadcastTimer !== null) {
      clearTimeout(this.sessionsBroadcastTimer);
      this.sessionsBroadcastTimer = null;
    }
    // Stop the backup poll before the connection it fingerprints is closed.
    this.ringSchedule?.stop();
    for (const watch of this.idCaptureWatches.values()) watch.cancel();
    this.idCaptureWatches.clear();
    // PHASE 215. The read-only connection to codex's own state store, kept
    // per codex home so a harvest does not reopen a 578 MB file per candidate.
    // It can never write, so closing it is tidiness rather than safety, but a
    // file descriptor on somebody else's store is not something to leave open
    // past the thing that opened it.
    closeCodexState();
    this.unsubscribeReclaims?.();
    this.unsubscribeReclaims = null;
    // Phase 70: every machine's poll timer, and the wake hook behind them. The
    // sessions on those machines keep running, which is the whole point of them.
    stopRemotePolls();
    this.unsubscribeRemote?.();
    this.unsubscribeRemote = null;
    // PHASE 378. The joined projects' own reads are stopped by the ordered
    // disposer (`disposeSharedProjects`); this is only the core's listener.
    this.unsubscribeShared?.();
    this.unsubscribeShared = null;
    // Phase 72. BEFORE the manifest is closed below, so nothing in the machine
    // layer holds a handle to a connection that is about to go away.
    setRemoteManifest(null);
    this.unwatchSettings?.();
    this.unwatchSettings = null;
    this.activity.dispose();
    // PHASE 141. Its confirmation timers are unref'd, so this is about a
    // settle landing after teardown rather than about holding the process
    // open: a confirmation that fired later would touch a closed manifest.
    this.resumeInPlace.dispose();
    this.fold.dispose();
    setLiveFoldScheduler(null);
    // PHASE 200. The hook server's shutdown is a JOINED operation now, so
    // `dispose()` starts it and `shutdownGmuxCore()` awaits it below, before
    // the usage service is disposed by the ordered main disposer. Admission
    // closes on the first line of `stop()`, synchronously, so from THIS line
    // no accepted hook or status line post can deliver an event, whatever the
    // join costs.
    this.hookShutdown = this.hookServer.stop().catch(() => null);
    this.attachHost.disposeAll();
    this.control.stop();
    // PHASE 357.1 (build/p3571/SPEC.md D3). At the real quit this close HOLDS
    // the connection open rather than closing it, because the ordered disposer
    // set the store's quit hold on its first lines, and the process then ends
    // at `will-quit` without a close (src/main/index.ts). Before a quit, or
    // without one (a harness's own shutdown), it closes as it always has.
    try {
      this.manifest.close();
    } catch {
      /* double-close on quit is harmless */
    }
  }

  // -------------------------------------------------------------------------

  private mustGetSession(sessionId: string): ManifestSessionRecord {
    const rec = this.manifest.getSession(sessionId);
    if (!rec) {
      throw gmuxError('SESSION_NOT_FOUND', 'Session not found.', sessionId);
    }
    return rec;
  }
}

// ---------------------------------------------------------------------------
// Core lifecycle — boot once, retry on demand after a failed boot
// ---------------------------------------------------------------------------

/**
 * Phase 116. The one refusal sentence, used by every refusal site. It is the
 * phase's only user facing string. A person almost never reads it, because it
 * fires only after they chose to quit, while the windows are closing, and
 * every renderer call site already catches invoke rejections. It exists so
 * that any surface that does render the error, e.g. a log line, shows a true
 * and simple sentence.
 */
const SHUTDOWN_REFUSAL = 'Tortie is quitting, so this action was not started.';

/**
 * Phase 116. The one place the typed refusal is built. The guards read the
 * two instance flags inline, on purpose: several seam tests in this tree
 * borrow the real methods off `GmuxCore.prototype` and run them against a
 * plain object holding only the fields the body touches, and an inline read
 * of a missing flag is simply false, exactly as it is for a live core that
 * is not shutting down.
 */
function shutdownRefusal(entry: string): Error {
  return gmuxError('SHUTTING_DOWN', SHUTDOWN_REFUSAL, entry);
}

/**
 * Phase 116. Where the module singleton is in its life. `shuttingDown` is the
 * state every refusal reads, and it is entered synchronously on the first
 * line of `shutdownGmuxCore()` so the gate closes in the same tick the quit
 * flow starts.
 */
export type CoreLifecycleState = 'empty' | 'booting' | 'ready' | 'shuttingDown';

let lifecycle: CoreLifecycleState = 'empty';

/**
 * Phase 116. Read by the tests and the shutdown-refusal harness. No IPC
 * channel exposes it, on purpose: the renderer has no business steering by
 * the main process's internal lifecycle.
 */
export function coreLifecycleState(): CoreLifecycleState {
  return lifecycle;
}

let corePromise: Promise<GmuxCore> | null = null;

/**
 * The teardown in flight, so a second caller joins it rather than starting a
 * second one (Phase 77).
 *
 * It is cleared once the teardown settles, and that is what keeps a second
 * boot-and-shutdown cycle in the same process real work. A promise that was
 * never reset would make cycle two join a settled promise, return at once, and
 * skip the snapshot pass, the capture drain, the quit generation and dispose.
 * Every durability harness in the tree is built from those cycles.
 */
let shutdownPromise: Promise<void> | null = null;

/**
 * Boot (or return) the singleton core. A failed boot clears the cache so the
 * next call retries — e.g. after the user installs tmux and hits "Try again".
 *
 * Phase 77 made the slot survive the shutdown window, so this used to hand
 * back the core being torn down. Phase 116 replaces that with a typed
 * refusal: during a shutdown the caller gets `SHUTTING_DOWN`, never the
 * dying instance and never a second boot. Every mutating IPC handler
 * acquires through this function, so this one check closes the whole IPC
 * surface, reads included. That is deliberate. Fail closed means the gate
 * does not sort calls into safe and unsafe while the core underneath it is
 * being disposed. The refusal never touches `corePromise`, so the teardown
 * in flight keeps the instance it captured.
 *
 * The boot callbacks are guarded on the `booting` state: a shutdown can
 * start while boot is still in flight, and the boot resolving later must not
 * overwrite `shuttingDown` with `ready`.
 *
 * PHASE 359. Once the quit has begun, nothing BOOTS a core. The quit's one
 * `shutdownGmuxCore()` empties the slot and sets the lifecycle back to
 * `empty`, and the quit runs on after it, so a window's blur, a sleep or a
 * wake, a Live Diagnostics tick and a startup the quit overtook each asked
 * here after that and booted a second core inside the quitting process, one
 * nothing disposes. That core passed the manifest gate, quarantined and put
 * back a damaged session list with nobody told, rewrote the sessions table
 * after the quit generation and spent a backup generation on a copy of it
 * (build/p359/SPEC.md §0.1). So the boot branch, and only the boot branch,
 * gives the same typed `SHUTTING_DOWN` refusal while the app is quitting. A
 * core already in the slot, ready or still booting, is handed back as before,
 * because the disposer's steps before `shutdownGmuxCore()` ask for it, and a
 * refusal touches neither `corePromise` nor `lifecycle`. The check reads the
 * app's one-way quit flag (src/main/lifecycle.ts) and not this module's own
 * lifecycle, for two reasons: a quit pressed before startup asked never
 * enters the shutdown's body, so this module would still read `empty`; and a
 * harness that boots, shuts down and boots again in one process needs `empty`
 * after its shutdown and never marks the app quitting, so its second boot is
 * unchanged.
 */
export function getGmuxCore(): Promise<GmuxCore> {
  if (lifecycle === 'shuttingDown') {
    return Promise.reject(shutdownRefusal('getGmuxCore'));
  }
  if (corePromise === null) {
    if (appLifecycleState() === 'quitting') {
      return Promise.reject(shutdownRefusal('getGmuxCore'));
    }
    lifecycle = 'booting';
    corePromise = GmuxCore.boot();
    corePromise.then(
      () => {
        if (lifecycle === 'booting') lifecycle = 'ready';
      },
      () => {
        if (lifecycle === 'booting') lifecycle = 'empty';
        corePromise = null;
      }
    );
  }
  return corePromise;
}

/**
 * Quit-time teardown. tmux sessions survive — that is the whole point.
 * Phase 6: scrollback snapshots are captured FIRST (app-quit capture point,
 * §2.4 Step 2), bounded so a sick tmux can never wedge quit.
 *
 * Phase 15 adds one more bounded wait: any SpecStory flush already queued —
 * from a session the user closed seconds before quitting — gets a few seconds
 * to finish. RUNNING captured sessions need nothing here: they are still
 * running, inside tmux, with their own `specstory run` alive. The deadline is
 * short on purpose (research 13 §3.3): losing the tail of one conversation is
 * a smaller failure than a Dock icon that will not go away.
 */
export async function shutdownGmuxCore(): Promise<void> {
  if (shutdownPromise !== null) return shutdownPromise;
  if (corePromise === null) return;
  // Phase 116. Set synchronously, before any await, so the acquisition gate
  // closes in the same tick the quit flow starts. The instance flag flips as
  // soon as the boot has settled, below. Between those two moments no
  // mutation can slip through, because every path to a mutator runs either
  // through getGmuxCore(), which is already refusing, or through a reference
  // whose calls land after beginShutdown() in the same awaited sequence.
  lifecycle = 'shuttingDown';
  const pending = corePromise;
  shutdownPromise = (async () => {
    try {
      const core = await pending;
      // Phase 116. Refusals on from here, then the join, BEFORE the snapshot
      // pass, so the final snapshot and the quit manifest generation see the
      // admitted work's result, e.g. the session a create just declared. The
      // join is bounded, so quit cannot wedge on a sick call.
      core.beginShutdown();
      await core.joinAdmitted(MUTATION_JOIN_DEADLINE_MS).catch(() => undefined);
      faultPoint('quit.before-snapshots');
      await Promise.race([
        core.snapshotAllSessions(),
        new Promise<void>((resolve) => setTimeout(resolve, 8_000))
      ]).catch(() => undefined);
      faultPoint('quit.after-snapshots');
      await Promise.race([
        core.captureSyncsIdle(),
        new Promise<void>((resolve) => setTimeout(resolve, SYNC_QUIT_TIMEOUT_MS))
      ]).catch(() => undefined);
      // Phase 20 item 2. Last, and before dispose closes the connection, so the
      // generation holds everything the quit itself wrote. It costs 21 ms, it
      // skips the five minute floor because there is no next tick, and it takes
      // nothing at all when the manifest has not changed.
      await core.takeManifestGenerationOnQuit().catch(() => null);
      core.dispose();
      // PHASE 200. The hook server's join, bounded inside `stop()` itself, so
      // this cannot wedge. It is HERE rather than inside `dispose()` because
      // the ordered main disposer runs `disposeUsageService()` after this
      // function returns, and the whole point is that no accepted hook request
      // is still running when the service it calls is disposed.
      await core.joinHookShutdown();
    } catch {
      /* boot never finished, so there is nothing to tear down */
    } finally {
      // Phase 77. The slot is cleared HERE, after dispose has returned, and not
      // before the snapshot race above. It used to be cleared on the third line
      // of this function, so for the whole 8,000 ms window getGmuxCore() saw an
      // empty slot and called GmuxCore.boot() again. Measured before the fix,
      // with the snapshot pass held open: two boots, and the second core was
      // then left in the slot after the shutdown finished, because this
      // function had already captured the first promise.
      corePromise = null;
      shutdownPromise = null;
      // Phase 116. The circle closes: a later boot in the same process, e.g.
      // the second cycle every durability harness runs, starts from `empty`,
      // unless the app is quitting (Phase 359), when getGmuxCore() refuses it.
      lifecycle = 'empty';
    }
  })();
  return shutdownPromise;
}
