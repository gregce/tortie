/**
 * Main-process capability installation and ordered disposal (Phase 42 stage 3).
 *
 * `installMainCapabilities` is the one place the app-ready registrations
 * live: the native menu, the two protocol handlers, and every domain IPC
 * registrar, in the order src/main/index.ts installed them before the move.
 * It returns `disposeMainCapabilities`, the one ordered disposer the
 * composition root awaits inside before-quit.
 *
 * The disposal ORDER is Phase 36's and it is load bearing. Every watcher
 * close the quit path issues is awaited before app.quit, because an
 * unsubscribe completion still queued at FreeEnvironment is answered by
 * napi_fatal_error, and all 5 real quits on 2026-08-14 died that way. The
 * drain bounds (2 s inside a 3 s race, then a 15 s second drain) and the
 * classified log lines are contract for Phase 35; do not reorder, unbound,
 * or silence them.
 *
 * PHASE 379 (Shared Projects, Orchestrator; build/p379/SPEC.md §5.11) adds
 * three rules here, each read by `src/main/sharing/__tests__/
 * p379-registrar.test.ts`. The way back's doors are handed THE VERY `facts`
 * and `pocketWrites` this Mac's door is handed, never a copy or a second
 * composition, so his Mac is held on the second Mac to Phase 377's limits by
 * the same objects a phone is (row I2, `conformance:pocket` WB6). The
 * coordinator, the keys and the setup's resume start once the session core is
 * up and never boot it: they join the boot normal startup kicked, and a smoke
 * or a shot never asks. And the quit stops them in its order: the peer holds,
 * the way back's two halves and the wiring's subscriptions on the first
 * synchronous lines, the coordinator joined after the door's join and before
 * the core's dispose, the setup's clone beside the window's (row I3).
 *
 * PHASE 383 (build/p383/SPEC.md D2, D10, D13) composes the copies of a share's
 * code the second Mac already has over this Mac's own open projects, and opens
 * the native folder panel for `Use a folder I already have…` HERE, because the
 * sharing domain takes only `app` from electron: folders only, on that press
 * alone, called as a member, and never in a harness launch whose panel is still
 * Electron's own.
 */

import { app, BrowserWindow, dialog, powerMonitor, session, type IpcMain, type OpenDialogOptions } from 'electron';
import { writeSync } from 'node:fs';
import { homedir } from 'node:os';
import { disposeActionsIpc, registerActionsIpc } from './actions';
import { registerAgentsIpc } from './agents';
import { disposeArchIpc, registerArchIpc } from './arch/ipc';
import { registerAssetProtocol } from './assets';
import { registerCaptureIpc } from './capture';
import { registerConfigIpc } from './config/ipc';
// Phase 23: the configuration file is read at boot, on an explicit reload and
// on a watcher debounce, and nowhere else. `stopAgentOverlayWatch` is the
// teardown that matches the boot read.
import { stopAgentOverlayWatch } from './config/store';
import { registerContextIpc } from './context/ipc';
import { registerDiagnosticsIpc } from './diagnostics/ipc';
import {
  disposeOverviewIpc,
  overviewStore,
  registerOverviewIpc
} from './overview/ipc';
// Phase 181: the subscription usage meter. Two read channels and the held
// snapshot they answer from, dropped in the ordered disposer below.
import { disposeUsageService, registerUsageIpc } from './usage/ipc';
import { registerLoginsIpc, stopLoginsWatch } from './logins/ipc';
// Phase 276: the shell-config watch that keeps the login-shell env answer
// fresh. It holds fs.watch handles and a timer, so it stops beside the
// credential watcher below.
import { stopEnvWatch } from './env/watch';
import {
  beginCredentialShutdown,
  joinCredentialShutdown,
  setLiveSessionsProbe,
  type LiveSession
} from './credentials';
import { stopLiveSampling } from './diagnostics/live';
import { loginProviderForAgent } from '@shared/logins';
import { foldChosenNow, foldSuspension } from './sessions/fold-wiring';
import { installLaunchContextResolver } from './context/launch-resolver';
import {
  beginBaselineShutdown,
  joinBaselineShutdown,
  registerBaselinesIpc,
  startBaselineStorePruning
} from './baselines';
import { registerDropIpc, startDropStorePruning } from './drop';
import { registerFsIpc, registerImageIpc } from './fs';
import { disposeGitIpc, registerGitIpc } from './git';
import { registerIpcHandlers } from './ipc';
// Phase 35: the five log channels, and the sentinel clear the SIGKILL escape
// below owes the next boot.
import { clearLogRunSentinel, getLog, logEvent } from './log';
import { registerLogIpc } from './log/ipc';
// PHASE 357 (build/p357/SPEC.md D13, D16). The crash log's repeat counts,
// said once on the disposer's first synchronous lines; the notice latch the
// Restart asks first; and the one harness predicate it asks second. PHASE
// 357.1 (build/p3571/SPEC.md D1, D2): the session list's quit hold, set on
// those same first lines, so the core's dispose holds its connection open and
// the process ends at `will-quit` (src/main/index.ts) without closing it.
import { flushCrashRepeats } from './log/crash';
import { holdManifestClosesAtQuit, type ManifestStore } from './manifest/store';
import { hasSaidNotice } from './notice';
import { isHarnessLaunch, isIsolatedLaunch } from './harness/launch-gate';
// Phase 68: the machines domain. The watcher teardown and the live test
// cancellation are both in the ordered disposer below.
import { cancelLiveMachineTest } from './machines/connection-test';
// Phase 118: the ledger that owns every long running ssh child. Its three lines
// are in the ordered disposer below, beside the three feed stops.
import {
  beginRemoteExecutionShutdown,
  cancelRemoteExecutions,
  joinRemoteExecutions
} from './machines/execution-ledger';
import { registerMachinesIpc } from './machines/ipc';
// Phase 72: the saved output capture for sessions on another machine. Its
// cadence is armed here and stopped in the ordered disposer below.
import {
  startRemoteCaptures,
  stopRemoteCaptures
} from './machines/remote-capsule';
// Phase 73: the two connected-time cadences of M6. The first reads an agent's
// own store on a machine Tortie is connected to. The second copies the record
// it found home. Both are armed here and both are stopped in the ordered
// disposer below.
import {
  startRemoteHarvest,
  stopRemoteHarvest
} from './machines/remote-harvest';
import {
  startRemoteStoreSync,
  stopRemoteStoreSync
} from './machines/remote-store-sync';
import { stopMachinesWatch } from './machines/store';
// PHASE 232. The launch sign-in's retry timers, stopped first at quit.
import { stopSignInRetries } from './machines/sign-in-retry';
import { installAppMenu, installDiagnosticsDoor, raiseAppWindow } from './menu';
import { registerNoticeIpc } from './notice/ipc';
import {
  registerPreviewIpc,
  registerPreviewProtocol,
  rewriteExternalAnchors
} from './preview';
import { reapGuardedChildren } from './proc/guarded';
import {
  CloneEngine,
  disposeProjectCloneIpc,
  preflightClone,
  registerProjectCloneIpc,
  registerProjectCreateIpc
} from './projects';
// PHASE 313: the door on the tailnet. Two lines in the ordered disposer below.
// PHASE 316 switches it on: the `pocket:*` registrar and the launch step are
// installed below, and the door opens at launch only on fields a person
// confirmed.
import { beginPocketShutdown, joinPocketDoor } from './pocket/bind';
import { createPocketFacts } from './pocket/facts';
import { createPocketRoutes } from './pocket/routes';
// PHASE 316.5: the phone alerts, Phase 314's engine composed for a person. Inert
// until the door answers a push destination; two lines in the ordered disposer.
import { beginPhoneAlertsShutdown, createPhoneAlerts, joinPhoneAlerts } from './alerts';
// PHASE 330: the Funnel child that publishes the door. Two lines in the
// ordered disposer below, beside the door's own.
import { beginFunnelShutdown, joinFunnel } from './pocket/funnel';
import { PocketHost, registerPocketIpc, type PocketSharingPort } from './pocket/ipc';
// PHASE 378: Shared Projects. The ONE `sharing:*` registrar, the link slot's
// one reader of this Mac's own public name, the joined projects' reads
// (started here and stopped in the ordered disposer below), and the filters
// that keep a joined project's sessions out of everything this Mac's own door,
// alerts, start and logins read (build/p378/SPEC.md D30).
import { setJoinLinkReaders, takeJoinArrival } from './sharing/arrival';
import { broadcastSharing, registerSharingIpc, type SharingOrchestratorPort } from './sharing/ipc';
import {
  clientForJoin,
  disposeSharedProjects,
  onSharedJoinLeft,
  onSharedJoinsChanged,
  orchestratorJoins,
  ownProjectsOf,
  ownSessionsOf,
  refreshJoinList,
  setWaybackSessions,
  startSharedProjects,
  withoutSharedCore,
  withoutSharedFacts
} from './sharing/sessions';
// PHASE 379 (build/p379/SPEC.md §5.11, §7.3 to §7.8): Orchestrator. His Mac's
// peer port (what the four peer routes answer), the coordinator of each shared
// folder on both Macs, Send keys, the second Mac's setup, and the way back's
// two halves: each started here and stopped in the ordered disposer below.
import { createPeerDoor, type PeerDoor } from './sharing/peer-door';
// PHASE 382 (build/p382/SPEC.md D5, D6, D24): the owner's files port, and the
// joining Mac's probe and live tick for a shared project's files.
import { createFilesPort } from './sharing/files-door';
import { isSettingsWindow } from './settings/window';
import { disposeSharedFiles, startSharedFiles } from './sharing/files';
import { createPhoneShares } from './sharing/phone-shares';
import {
  folderLineFor,
  makeHub,
  onTeam,
  remoteOf,
  startOrchestrators,
  stopOrchestrators,
  teamFor,
  warmRemote,
  type MemberSeams
} from './sharing/orchestrator';
import {
  forgetJoinKeys,
  heldKeyNames,
  keyNamesFor,
  receiveRelease,
  releasedKeyCount,
  sendKeys as sendBuilderKeys,
  setKeyNames as setBuilderKeyNames,
  startKeys,
  stopKeys
} from './sharing/keys';
import { builderKeysEnvFor } from './sharing/keys-env';
// PHASE 383 (build/p383/SPEC.md D2, D9, D10, D13): the copies of a share's code this Mac already has, read over
// this Mac's own open projects, and the native folder panel, opened here because the sharing domain takes only
// `app` from electron.
import { configureCopies, takeChoiceFor } from './sharing/copies';
import {
  acceptKeys as acceptSharedKeys,
  acceptRules as acceptSharedRules,
  beginSetup,
  chooseCopy as chooseSharedCopy,
  chooseCopyBeforeJoin,
  configureSetup,
  copiesBeforeJoin,
  copiesFor as sharedCopiesFor,
  disposeSetup,
  intoOf,
  onReview as onSharedReview,
  onSetup as onSharedSetup,
  onStarted as onSharedStarted,
  openOrchestratorProject,
  review as reviewSharedRules,
  setupFor,
  startOrchestrator,
  startSetups
} from './sharing/setup';
import {
  confirmGive,
  lowerGive,
  onWaybackWrote,
  proposeGive,
  rideHold,
  serveAsks,
  startWaybackDoors,
  stopWaybackDoors,
  waybackWriteMarks
} from './sharing/wayback-door';
import {
  dropWaybackDevice,
  onWaybackSessionsChanged,
  startWaybackClients,
  stopWaybackClients,
  waybackSessions,
  waybackTargetOf
} from './sharing/wayback-client';
import { onBlockedChange } from './tray/blocked-feed';
// PHASE 317: the phone's End, implemented once outside the door's domain and
// handed to it, beside the facts the rows carry its offer from.
import { createPocketWrites } from './sessions/pocket-writes';
// PHASE 346: the phone's start (the offer the Sessions answer carries and the
// start itself), built once here and handed to the door's facts and writes;
// the door's domain names neither.
import { createPocketStart } from './sessions/pocket-start';
// PHASE 318: the reply's verbs (a press and a message) and the one process-wide
// question id, built once here and handed to the door's writes and facts; the
// door's domain imports neither.
import { replyTurns } from './reply/question-id';
import { createReplyVerbs } from './reply/writer';
// PHASE 337: the Screen (a session's own screen, composed here, and the keys a
// phone types into it), built once here beside the reply's verbs and handed to
// the door's facts and writes; the door's domain imports neither.
import { createScreenMarksRoads, createScreenWatch } from './screen/watch';
import { createScreenKeys, createScreenLastActs } from './screen/keys';
// PHASE 348: the paste (one text pasted into a session's terminal as at the
// desk), built once here beside the keys verb over the same last-act store and
// handed to the door's writes; the door's domain imports neither.
import { createScreenPaste } from './screen/paste';
// PHASE 337.1: the page reader of the Screen's history, built once beside the
// watcher and handed to the door's facts; the door's domain imports neither.
import { createScreenScrollback } from './screen/scrollback';
// PHASE 348 (build/p348/SPEC.md D44): the wrap marks' owner reads this Mac's
// server version through the app's own runner, named here alone, so no script
// or test that builds a watcher or a page reader of its own reaches the app's
// tmux server by default.
import { execTmux, readServerVersion } from './tmux';
import { typePhoneKeys } from './machines/scroll-order';
// Phase 314's wake record, composed here in Phase 316 over Electron's own
// powerMonitor so the door can say which waits were first seen at a wake.
import { WakeMark } from './power/wake-mark';
import { disposeQuickOpenIpc, registerQuickOpenIpc } from './quickopen';
import { registerRecentsIpc } from './recents';
import { registerRestartIpc } from './restart';
import { registerRestoreIpc, setRestoreBuilderKeys } from './restore';
import { disposeSearchIpc, registerSearchIpc } from './search';
import { getGmuxCore, shutdownGmuxCore, type GmuxCore } from './sessions';
import { registerSettingsIpc } from './settings';
import { registerShellIpc } from './shell';
import { disposeSymbolsIpc, registerSymbolsIpc } from './symbols';
import { disposeTray } from './tray';
import { handle } from './typed-ipc';
import { registerUpdatesIpc } from './updates/ipc';
// Phase 36: the quit-time watcher-close drain. See watcher/teardown.ts for
// why a fire-and-forget unsubscribe near quit is a SIGABRT and not a quit.
import {
  drainWatcherCloses,
  pendingWatcherCloseCount
} from './watcher/teardown';

/**
 * The statuses that mean a session is no longer holding its login (Phase 204).
 *
 * A session in any of these has stopped running the agent, so the store it
 * launched under is free to be written. Everything else counts as live, which
 * is the conservative half: a refusal a person can undo by closing a session is
 * better than a write underneath a running agent.
 */
const FINISHED_SESSION_STATES: ReadonlySet<string> = new Set([
  'exited',
  'restorable',
  'discarded'
]);

/**
 * The door's owner (Phase 316), held so the disposer can shred an open pairing
 * window — its one-shot secret, the code's only secret since Phase 330 — at
 * quit. Null until `installMainCapabilities` has run.
 */
let pocketHost: PocketHost | null = null;

/** The wake record the door's rows read (Phase 314's `WakeMark`), disposed at quit. */
let pocketWakes: WakeMark | null = null;

/** PHASE 378. The sharing broadcasts' unsubscribe, called on the disposer's synchronous lines. */
let stopSharingBroadcasts: (() => void) | null = null;

/**
 * PHASE 379. His Mac's peer port (`./sharing/peer-door.ts`), held so the
 * disposer answers every parked hold as closing on its first synchronous
 * lines. Null until `installMainCapabilities` has run.
 */
let pocketPeerDoor: PeerDoor | null = null;

/** PHASE 379. The Orchestrator wiring's own subscriptions, dropped on the disposer's first lines. */
const orchestratorWiring: Array<() => void> = [];

/**
 * PHASE 379. Whether the coordinator, the keys and the setup's resume began:
 * once, after the session core is up, and never once the quit has begun.
 */
let orchestratorsLife: 'idle' | 'started' | 'stopped' = 'idle';

/** PHASE 379. One synchronous quit step of Shared Projects: a throw stops neither the quit nor the next step. */
function quitStep(step: () => void): void {
  try {
    step();
  } catch {
    getLog('quit').warn('a shared project step at quit threw; the quit went on');
  }
}

/** Resolves once any window exists: at once when one already does. */
function firstWindow(): Promise<void> {
  if (BrowserWindow.getAllWindows().length > 0) return Promise.resolve();
  return new Promise((resolve) => {
    app.once('browser-window-created', () => resolve());
  });
}

export interface MainCapabilityDeps {
  /** The IPC main the registrars bind their handlers to. */
  ipcMain: IpcMain;
}

/**
 * What the disposer decided: 'proceed' means the teardown settled and the
 * caller may let the quit continue; 'killed' means a wedged watcher close
 * forced SIGKILL to self and nothing after the call will run.
 */
export type MainDisposeOutcome = 'proceed' | 'killed';

/**
 * PHASE 383 (build/p383/SPEC.md D13): Electron's own `dialog.showOpenDialog`,
 * as {@link installMainCapabilities} found it, which runs once at app ready
 * (read there and not at load, so a test's electron with no `dialog` loads
 * this module as before). Never called through this reference: it is
 * compared, so a harness launch whose panel is still Electron's opens none, a
 * harness launch that never installed opens none, and a probe that replaced the
 * member through main's inspector after the app was ready gets its recorder.
 */
let shippedShowOpenDialog: unknown;

/** Electron's own panel as it is now, or undefined when this process's electron has no `dialog`. */
function panelNow(): unknown {
  try {
    return dialog.showOpenDialog;
  } catch {
    return undefined;
  }
}

/**
 * PHASE 383 (D10, D13): the native folder panel, folders only, opened on the
 * press of `Use a folder I already have…` alone (the copies' `pickFolder`
 * seam). Called as a MEMBER at the press, never a held reference. Null for a
 * cancel; and in a harness launch whose panel is still Electron's own, null
 * with one line and no panel at all, so no run opens one on his screen.
 */
async function pickCopyFolder(name: string): Promise<string | null> {
  if (isHarnessLaunch(process.env) && (shippedShowOpenDialog === undefined || panelNow() === shippedShowOpenDialog)) {
    getLog('sharing').info('the folder panel was not opened: a harness launch');
    return null;
  }
  const options: OpenDialogOptions = {
    properties: ['openDirectory'],
    defaultPath: homedir(),
    buttonLabel: 'Use',
    message: `Choose your copy of ${name}.`
  };
  const win = BrowserWindow.getFocusedWindow();
  const answer = win !== null && !win.isDestroyed() ? await dialog.showOpenDialog(win, options) : await dialog.showOpenDialog(options);
  if (answer.canceled) return null;
  const folder = answer.filePaths[0];
  return typeof folder === 'string' && folder.length > 0 ? folder : null;
}

/**
 * PHASE 383 (D9): the project's name of the Orchestrator link the slot holds
 * under `handle`, as the Into row reads it (the link's name, else its Mac's),
 * or null when the slot holds no such link, or a link the judge refused.
 */
function orchestratorArrivalName(handle: string): string | null {
  const arrival = takeJoinArrival();
  if (arrival === null || arrival.handle !== handle || arrival.refusal !== null || arrival.flavor !== 'orchestrator') return null;
  return arrival.project.length > 0 ? arrival.project : arrival.from;
}

/**
 * Install every app-ready capability, in the pre-move order, and hand back
 * the one ordered disposer. Handlers are lazy (each awaits getGmuxCore()),
 * so installing them in every mode is free and keeps harness renderers from
 * hitting "No handler registered" noise.
 */
export function installMainCapabilities(
  deps: MainCapabilityDeps
): () => Promise<MainDisposeOutcome> {
  const { ipcMain } = deps;
  // PHASE 383 (D13): Electron's own panel, as installed, before anything could ask for it.
  shippedShowOpenDialog = panelNow();

  // Native menu bar (About / Edit roles for terminal copy-paste / every
  // DESIGN.md §4 shortcut mirrored; ⌘W = close editor tab, never the
  // window). Installed in every mode — harness windows are unaffected.
  installAppMenu();
  // Phase 163. The Settings window's one door to the diagnostics report tab,
  // answered by a forward of the Help menu's own action (src/main/menu.ts).
  installDiagnosticsDoor(ipcMain);

  // `gmux-asset:` handler — images referenced by rendered markdown (item 6).
  registerAssetProtocol();
  // `gmux-preview:` handler (Phase 20.5) — the bytes behind the HTML preview
  // frame. It is read-only, it serves paths below ONE project root, and every
  // response it builds carries `default-src 'none'`.
  //
  // The anchor rewrite is passed in rather than imported by the handler, and
  // the field is required, so a document cannot be served with its external
  // links left pointing at addresses the application policy refuses. Refusing
  // them is what turns the frame blank, which is why the rewrite exists.
  registerPreviewProtocol({ rewriteHtml: rewriteExternalAnchors });

  registerIpcHandlers();
  // Phase 4: git sidebar (git:* + repo watchers) and file tree (fs:readDir/
  // fs:reveal). Both are self-contained registries, lazy per repo.
  registerGitIpc(ipcMain);
  registerFsIpc(ipcMain);
  // Phase 12.10 item 1: the IMAGE path (fs:readImage). Registered apart from
  // registerFsIpc on purpose — that registrar owns the text surface, and the
  // point of the image channel is that images never share a door with text.
  registerImageIpc(ipcMain);
  // Phase 20.5: preview:url — the one question the renderer may ask about a
  // preview. Nothing inside a previewed page can reach it, because that frame
  // has no preload and no parent access. See src/main/preview/ipc.ts.
  registerPreviewIpc(ipcMain);
  // Phase 22: the ONE `context:*` registrar (research 29 §12). Six channels —
  // the configuration scan, the launch snapshot, the pin re-check, and the
  // three that drive the bundled skills CLI. Only `context:skillsRun` spawns
  // anything, and only after a person has confirmed the command line it is
  // about to run. It takes a getter because the manifest is opened during boot
  // and the registrars are installed before that finishes.
  registerContextIpc(ipcMain, async () => {
    const core = await getGmuxCore();
    return core.manifest;
  });
  // Phase 137: the ONE `overview:*` registrar. Two channels, and both read.
  // They list the project's manifest rows read only, open the agent logs
  // through the keep map, keep a redacted copy in Tortie's own overview
  // store, and answer from that store. Neither channel spawns a process,
  // writes the manifest or sets a session's status. It takes the same
  // manifest getter the context registrar takes, for the same boot reason.
  // The overview store opens on the first call and the ordered disposer
  // below closes it.
  // Phase 138 adds the third channel, being what Settings offers for the
  // fold. The suspension sentence comes from the session core's own fold
  // scheduler, so the registrar reads it rather than owning it.
  registerOverviewIpc(
    ipcMain,
    async () => {
      const core = await getGmuxCore();
      return core.manifest;
    },
    () => foldSuspension(),
    // Phase 138. The project channel draws a model's sentence only while this
    // says a person picked an agent. Picking None brings the built line back.
    () => foldChosenNow()
  );
  // Phase 63: the ONE `arch:*` registrar. Three channels, and none of them
  // writes a file, starts an agent or sets a session's status. Two read, and
  // the third drafts bytes for unsaved editor buffers. Registering it opens no
  // database, arms no watcher and spawns no git: the store opens on the first
  // call and the re-checks ride the repo-changed fan out that already exists,
  // so a person who never opens the arch view pays three handle calls.
  registerArchIpc(ipcMain);
  // Phase 181: the ONE `usage:*` registrar. Two channels, and both read. They
  // are the only outbound requests Tortie makes, they go to the two vendor
  // hosts compiled into src/main/usage/endpoints.ts and to nowhere else, and
  // they run only for a provider a person has switched on in Settings, which
  // both default to off. Registering opens nothing: the service is built on
  // the first call, and while the switches are off that call opens no
  // keychain, reads no credentials file and makes no request.
  registerUsageIpc(ipcMain);
  // Phase 202: the ONE `logins:*` registrar. Four channels, and none of them
  // signs anybody in. The list reads one JSON file, the add creates one empty
  // directory, the choose writes one name and the remove deletes one directory
  // Tortie made. Nothing here opens a keychain, spawns a process, reaches a
  // network, touches tmux or writes the manifest. Refusal 8 holds through the
  // add: creating a directory starts nothing, and the sign in that fills it is
  // one ordinary session the person starts through the create path every other
  // session uses.
  registerLoginsIpc(ipcMain);
  // Phase 204: tell the credentials domain which logins have a session running
  // under them. It is the ONE thing that domain cannot read for itself without
  // importing the sessions domain, which already reaches it through the launch
  // plan, and it is asked at exactly one moment: an activation refuses to write
  // a store a session is using, because that is the one write that could sign a
  // running agent out mid turn. Nothing here starts the core: the probe is a
  // function, and it is called only when a person chooses a login.
  setLiveSessionsProbe(async () => {
    const core = await getGmuxCore();
    const out: LiveSession[] = [];
    // PHASE 378. A session of a project this Mac joined runs on its owner's Mac
    // under his sign in, never under one of this Mac's logins.
    for (const session of ownSessionsOf(core.listSessions())) {
      if (FINISHED_SESSION_STATES.has(session.status)) continue;
      const provider = loginProviderForAgent(session.agent);
      if (provider === null) continue;
      out.push({ provider, login: session.login ?? null });
    }
    return out;
  });
  // Phase 22: turn the launch snapshot on. Without this call every session gets
  // a NULL snapshot and the readout shows its unrecorded sentence, which is
  // correct behaviour and not a stub, so the feature simply does nothing. The
  // resolver cannot fail a launch: `recordLaunchContext` is detached, deadlined
  // and wrapped, and a throw inside it becomes a missing record.
  installLaunchContextResolver();
  // Phase 23: the ONE `config:*` registrar. Three channels, and none of them
  // spawns: the list reads, the confirm writes one record, and the withdrawal
  // deletes one. A configured agent starts through the ordinary session create
  // path, which asks the gate first. Until the overlay loader is wired in, the
  // default source reports no rows, which is what a machine with no
  // configuration file has.
  registerConfigIpc(ipcMain);
  // Phase 68: the ONE `machines:*` registrar. Ten channels, and what is not
  // here is the point. There is no channel that opens a session on a machine,
  // no channel that connects on a file change, and no channel that sets a
  // session's status. Two of the ten start a process, being the tailnet picker
  // and the one visible connection test, and both are a button a person
  // presses in Settings. The other eight read memory, write one row, or write
  // one record.
  registerMachinesIpc(ipcMain);
  // PHASE 316: the ONE `pocket:*` registrar, and the door's launch step.
  // Thirteen channels since Phase 316.5 (the Apple push key's two), all
  // Settings then Phone, and none of them reachable by a phone: the door's own
  // route table is read only and holds none of them.
  // The launch step reads one sealed file and does nothing else unless the
  // person switched the door on AND the fields as they stand now hash to the
  // agreement on record (CLAUDE.md refusal 8): a store edited by hand moves
  // that hash, and the door stays shut and says why. Only when it will open
  // does it wait for the session core the routes read, so a person who never
  // turned it on pays one read of a file that is not there.
  //
  // The facts read the core SYNCHRONOUSLY, so they are handed the instance the
  // door's own `beforeOpen` resolved, and nothing here boots a core a harness
  // did not ask for: until the door opens, the facts answer empty. The
  // overview deps are `registerOverviewIpc`'s own spelling — the same manifest
  // getter, the same one store open and the same fold choice.
  let pocketCore: GmuxCore | null = null;
  const wakes = new WakeMark(powerMonitor);
  pocketWakes = wakes;
  // THE DOOR IS NEVER WHAT BOOTS THE CORE, AND NEITHER ARE THE ALERTS. This
  // runs at `whenReady`, before `src/main/index.ts` has asked the manifest
  // whether a newer Tortie owns it (the Phase 21 refusal, "the FIRST thing
  // normal startup does") and before the agent overlay is read, which must
  // happen "BEFORE the core boots". So both wait for the first window, which
  // normal startup opens only after it has kicked the boot itself, and then
  // join that boot: the push seam's own rule (`./harness/push-seam.ts`, "Why
  // the composition waits for a window"). A refusal screen is a dialog and
  // opens no window, so on that path neither asks for the core at all. ONE
  // function, shared (Phase 316.5), so the door's facts and the alerts' rows
  // read the one core it resolved.
  const coreReady = async (): Promise<void> => {
    await firstWindow();
    pocketCore = await getGmuxCore();
  };
  // PHASE 318: the reply's verbs, built ONCE over the same core and the one
  // process-wide question id. Their `choose` and `say` go to the door's writes
  // below (the one `PocketWrites`), and their `offer` to the facts as
  // `replyOffer`, which `/v1/session` alone asks. Each handed as an arrow, so
  // neither side is handed more of the verbs than its member.
  const reply = createReplyVerbs({ core: () => pocketCore, turns: replyTurns });
  // PHASE 337 (build/p337/SPEC.md §5.3, §5.4): the Screen's one watcher and
  // its keys verb, built ONCE over the same core and the same question id the
  // reply reads. The watcher's `answer` goes to the facts as `screen`, which
  // `/v1/screen` alone asks; the keys verb's `keys` to the door's writes. The
  // keys verb is handed the watcher's fresh read and its nudge, which takes
  // the act's window mark (`nudge(id, before)`, D4), the desk's own status
  // funnel (`noteUserInput`, D23) and the carriage's one phone writer for a
  // session on another machine (`typePhoneKeys`, D20). Each handed as an arrow.
  // PHASE 348 (build/p348/SPEC.md D44): ONE owner of which captures carry the
  // wrap marks on each server, so this Mac's version is read once (and again
  // at each reconnect) for the watcher and the page reader alike.
  const screenMarks = createScreenMarksRoads({ readVersion: () => readServerVersion(execTmux) });
  const screenWatch = createScreenWatch({ core: () => pocketCore, turns: replyTurns, marks: screenMarks });
  // PHASE 337.1 (build/p3371/SPEC.md §5.3.5): the Screen's page reader, built
  // ONCE over the same core, beside the watcher and sharing none of its poll,
  // slot or floor. Its `page` goes to the facts as `scrollback`, which
  // `/v1/scrollback` alone asks; it reads, writes nothing and types nothing.
  const screenScrollback = createScreenScrollback({ core: () => pocketCore, marks: screenMarks });
  // PHASE 348 (build/p348/SPEC.md D57): ONE last-act store for the keys and
  // the paste, so two acts on one session, whichever verb came first, are at
  // least SCREEN_KEYS_GAP_MS apart.
  const screenLastActs = createScreenLastActs();
  const screenKeys = createScreenKeys({
    core: () => pocketCore,
    turns: replyTurns,
    watch: {
      readFresh: (session) => screenWatch.readFresh(session),
      nudge: (sessionId, before) => screenWatch.nudge(sessionId, before)
    },
    noteUserInput: (sessionId) => pocketCore?.activity.noteUserInput(sessionId),
    // PHASE 325.1 (build/p3251/SPEC.md D3251-8, seam S3): what the keys typed
    // goes to main's record of his words, as the desk's keys do. Never logged.
    noteOwnWords: (sessionId, data) => pocketCore?.activity.noteOwnWords(sessionId, data),
    // PHASE 350 (build/p350/SPEC.md D9, D23): the reflow grace's clock, which
    // the verb stamps after a write of exactly one page key, so the program's
    // redraw of its own page is not read as work.
    noteRepaint: (sessionId) => pocketCore?.activity.noteGeometryChange(sessionId),
    typeRemote: (sessionId, keys) => typePhoneKeys(sessionId, keys),
    lastActs: screenLastActs
  });
  // PHASE 348 (build/p348/SPEC.md §4.6 step 10, D50): the paste, built ONCE
  // over the same core, question id, watcher and last-act store as the keys
  // verb. Its `paste` goes to the door's writes below. It pastes into sessions
  // on this Mac alone (D22), so it is handed no machine writer.
  const screenPaste = createScreenPaste({
    core: () => pocketCore,
    turns: replyTurns,
    watch: {
      readFresh: (session) => screenWatch.readFresh(session),
      nudge: (sessionId, before) => screenWatch.nudge(sessionId, before)
    },
    noteUserInput: (sessionId) => pocketCore?.activity.noteUserInput(sessionId),
    // PHASE 325.1 (D3251-8, seam S3): what the paste typed, the same way.
    noteOwnWords: (sessionId, data) => pocketCore?.activity.noteOwnWords(sessionId, data),
    lastActs: screenLastActs
  });
  // PHASE 346 (build/p346/SPEC.md §4.13): the phone's start, built ONCE over
  // the same core. Its `start` goes to the door's writes below, and its
  // `sessionsKey` to the facts as `start`, asked with whether a person allowed
  // the route, so the Sessions answer says `waiting` until the Allow that names
  // it. Each handed as an arrow.
  // PHASE 378 (D30): over this Mac's own projects and sessions only, so a
  // phone is never offered a project this Mac joined.
  const pocketStart = createPocketStart({ core: () => withoutSharedCore(pocketCore) });
  // PHASE 317: the phone's End. ONE implementation, over the same core the
  // facts read, asking both gates the Mac's End asks; it reaches the verb only
  // through the `PocketWrites` the door is handed, and the rows carry its offer
  // through the facts. Its machine question is the store's own `machineRow`.
  const pocketWrites = createPocketWrites({
    core: () => pocketCore,
    reply: {
      choose: (input, still) => reply.choose(input, still),
      say: (input, still) => reply.say(input, still)
    },
    keys: { keys: (input, still) => screenKeys.keys(input, still) },
    start: { start: (input, still) => pocketStart.start(input, still) },
    // PHASE 348: the paste, passed through; Remove is the one implementation's
    // own, and so (Phase 349) is Rename, over the core's own renameSession.
    paste: { paste: (input, still) => screenPaste.paste(input, still) }
  });
  // PHASE 378 (D30): THIS MAC'S DOOR NEVER ANSWERS WITH ANOTHER MAC'S
  // SESSIONS. The facts list this Mac's own sessions and projects alone
  // (`withoutSharedFacts`), so neither a route nor an alert (the alerts' rows
  // are the door's own `/v1/blocked`) names a session of a project this Mac
  // joined: his door allowed THIS Mac to read it, not this Mac's phone.
  const facts = withoutSharedFacts(createPocketFacts({
    core: () => pocketCore,
    overview: {
      manifest: async () => (await getGmuxCore()).manifest,
      store: overviewStore,
      foldChosen: () => foldChosenNow()
    },
    wakes: () => wakes.wakes(),
    endOffer: (session) => pocketWrites.endOffer(session),
    replyOffer: (session, drawn) => reply.offer(session, drawn),
    screen: (session, since, closing) => screenWatch.answer(session, since, closing),
    scrollback: (session, ask, closing) => screenScrollback.page(session, ask, closing),
    // The host is assigned below, before the door can answer anything.
    start: () => pocketStart.sessionsKey(pocketHost?.startAllowed() === true),
    // PHASE 348 (build/p348/SPEC.md §4.2 step 5, D49): the Remove words for one
    // session, asked of the one implementation ONLY while a person allowed
    // `remove`, so a Mac whose Allow waits offers no Remove.
    removeConfirmOf: (session) => (pocketHost?.removeAllowed() === true ? pocketWrites.removeOffer(session) : null),
    // PHASE 348 (D30): whether the screen answer's `paste` flag may leave.
    pasteAllowed: () => pocketHost?.pasteAllowed() === true,
    // PHASE 349 (build/p349/SPEC.md §4.2 step 6, D14): Rename on a row, asked
    // of the one implementation ONLY while a person allowed `rename`, and
    // whether New session may take a name, so a Mac whose Allow waits offers
    // neither.
    renameOffer: (session) => pocketHost?.renameAllowed() === true && pocketWrites.renameOffer(session),
    renames: () => pocketHost?.renameAllowed() === true
  }));
  // PHASE 381 (build/p381/SPEC.md D4, D17): HIS PHONE, SHOWN THE PROJECTS THIS
  // MAC JOINED, over the door's own facts and writes, made once and handed to
  // the host as `phone` ALONE. The alerts below, the way back's doors and the
  // phone's start keep `facts` and `pocketWrites`, so none of them names a
  // session of another person's Mac.
  const phoneShares = createPhoneShares({ facts, writes: pocketWrites });
  // PHASE 316.5: the phone alerts. The engine's rows are the door's own
  // `/v1/blocked` rows from the same stateless composer over the same facts,
  // so an alert and the phone's list cannot disagree. NOTHING IS COMPOSED
  // until the door answers a push destination, which needs the alerts switch
  // on, the door's fields confirmed and a paired phone with a live token.
  const alertRoutes = createPocketRoutes(facts);
  const alerts = createPhoneAlerts({
    host: () => pocketHost,
    ready: coreReady,
    rows: () => alertRoutes.blocked().rows,
    wake: wakes
  });
  // PHASE 379 (build/p379/SPEC.md D9 to D11, D25, D31, D32; §7.3): HIS MAC'S
  // PEER PORT, ONE, handed to the host as `peer`. The host reaches it only
  // through `createPeerHandler`, for a Mac whose STORED scope names the four
  // peer routes, and it answers a hub's page or decision, that Mac's own
  // sealed release and his queued asks: never a key, never a field of the
  // request naming the folder or the member. The host is read lazily, because
  // it is made with this port in hand.
  const peerDoor = createPeerDoor({ host: () => pocketHost });
  pocketPeerDoor = peerDoor;
  pocketHost = new PocketHost({
    facts,
    writes: pocketWrites,
    // PHASE 381 (D17): a phone that asks for the joins, and nothing else.
    phone: phoneShares,
    beforeOpen: coreReady,
    // The Apple push key's row and the alert sentence reach the sheet through
    // this port; the door names neither the key nor the sender.
    alerts: alerts.port,
    // PHASE 330: on a wake, while the door is published, one check that
    // Tailscale still publishes it. It spawns only when the door is on.
    onResume: (cb) => wakes.onResume(() => cb()),
    // PHASE 379: the peer port above, and what an Orchestrator share asks
    // outside the door (D13, D28): the folder's origin as it was last read,
    // the hub made after his press's record and store write, and how many
    // builder keys a Mac was sent. The door's domain names none of them.
    peer: peerDoor,
    // PHASE 382 (D5, D6): the five files routes' port. It reads the folder of
    // the verified device's stored scope alone, through git with nothing to run.
    files: createFilesPort({}),
    orchestrator: {
      remoteOf: (folder) => remoteOf(folder),
      makeHub: (folder, name) => makeHub(folder, name),
      keysSent: (deviceId) => releasedKeyCount(deviceId),
      // D6 (the integrator): the Shared folder line Settings and the share sheet draw.
      folderLine: (folder) => folderLineFor(folder)
    }
  });
  registerPocketIpc(ipcMain, pocketHost);
  void pocketHost.openAtLaunch();
  // Asked once here, and again on every change the door broadcasts.
  alerts.rearm();
  // PHASE 378 (build/p378/SPEC.md §6.1, §6.3): Shared Projects, ONE registrar
  // for both halves. On the Mac that owns the sessions, his presses are handed
  // to the door's host as `PocketSharingPort` and to nothing else; on the Mac
  // that joins, the link slot, the join and the shared sessions are
  // `./sharing/`'s. The joined projects are read from their sealed file and
  // each OPEN one asks its owner's door for its list (one read at a time, a
  // few seconds apart), which starts no process: a join is a press, and
  // nothing here dials before one was made. This Mac's own public name is the
  // one thing both the slot and the join read of the door, so a link to this
  // Mac's own door is refused rather than spent on itself (D28).
  const sharingOwner = (): PocketSharingPort | null => pocketHost;
  const ownPublicName = (): string | null => pocketHost?.ownPublicName() ?? null;
  // PHASE 379 (build/p379/SPEC.md §7.1, §7.7, §7.8): THE ORCHESTRATOR PORT the
  // thirteen new channels are handed, member for member over the modules that
  // do the work, so the registrar bounds what the window sent and names none
  // of them. Send keys pokes the Mac's parked hold once a new generation is
  // sealed, so the release rides an answer now rather than at that hold's next
  // look a second later (D25, D32), and (the third fix round) pushes the
  // sharing status, so an open Settings page knows the Mac was sent keys (D28).
  const sharingOrchestrator: SharingOrchestratorPort = {
    warmRemote: (folder) => warmRemote(folder),
    team: (folder) => teamFor(folder),
    keyNames: (folder) => keyNamesFor(folder),
    setKeyNames: (folder, names) => setBuilderKeyNames(folder, names),
    sendKeys: async (device) => {
      const sent = await sendBuilderKeys(device);
      if (sent.sent > 0) {
        peerDoor.poke(device);
        // THE THIRD FIX ROUND: a new generation moved the Mac's keys count, whichever surface pressed it (the
        // main window's notice, the dock's menu, Settings), so the status is pushed to every window (D28's line).
        pocketHost?.sharingMoved();
      }
      return sent;
    },
    setup: (joinId) => setupFor(joinId),
    start: (input) => startOrchestrator(input),
    review: (joinId) => reviewSharedRules(joinId),
    acceptRules: (joinId, versionRead) => acceptSharedRules(joinId, versionRead),
    acceptKeys: (joinId, namesRead) => acceptSharedKeys(joinId, namesRead),
    proposeGive: (joinId) => proposeGive(joinId),
    confirmGive: (input) => confirmGive(input),
    lowerGive: (joinId) => lowerGive(joinId),
    writeMarks: () => waybackWriteMarks(),
    onTeam: (cb) => onTeam(cb),
    onSetup: (cb) => onSharedSetup(cb),
    onReview: (cb) => onSharedReview(cb),
    onWrote: (cb) => onWaybackWrote(cb),
    // THE FIX ROUND (lens C): Start made a session; the main window opens it.
    onStarted: (cb) => onSharedStarted(cb),
    // PHASE 383 (D9): the copies the press reads and the press. Before Join by the link the slot holds now (an
    // Orchestrator link the judge passed, by its handle), after Join by the join.
    copies: async (input) => {
      if ('joinId' in input) return sharedCopiesFor(input.joinId);
      const name = orchestratorArrivalName(input.handle);
      return name === null ? null : copiesBeforeJoin(name, homedir(), input.handle);
    },
    chooseCopy: async (input) => {
      if ('joinId' in input) return chooseSharedCopy(input.joinId, input.choice);
      const name = orchestratorArrivalName(input.handle);
      return name === null ? null : chooseCopyBeforeJoin(input.handle, name, homedir(), input.choice);
    }
  };
  registerSharingIpc(ipcMain, { owner: sharingOwner, orchestrator: sharingOrchestrator });
  stopSharingBroadcasts = broadcastSharing({ owner: sharingOwner, orchestrator: sharingOrchestrator });
  // Phase 379 (D18), moved by Phase 379.2 (build/p3792/SPEC.md D6): the Into
  // row reads the setup's own folder rule before Join, as the Code row draws
  // it (`~/<name>` under this Mac's home), and names `~/<name>` first when it
  // already holds its own `.git` folder, which the setup adopts when it is a
  // clone of the share's remote.
  setJoinLinkReaders({
    ownPublicName,
    intoFor: (name) => intoOf(name, homedir())
  });
  // Phase 379 (D27): a restored session asks the create's own builder keys leaf,
  // handed in so the restore path imports nothing under src/main/config/ (Phase 23).
  setRestoreBuilderKeys(builderKeysEnvFor);
  // PHASE 379 (D19, D20): THE SECOND MAC'S SETUP is handed what it may not
  // import, before any join is read: its own clone engine (the code comes over
  // https from the project's remote, never through the door, and a quit
  // cancels it as a window's clone is cancelled) with the engine's own
  // preflight, and the session core Start creates through, over this Mac's own
  // projects and sessions alone. A join stored by its first hold begins its
  // setup through the one seam the joins hand on.
  const setupClones = new CloneEngine();
  // PHASE 383 (D2, D10, D13): the copies' candidates read this Mac's own open projects (joined tabs dropped, a
  // project on another machine left out by the copies' one local test), and the panel is the one below.
  configureCopies({
    projects: () => {
      const core = pocketCore;
      return core === null ? [] : ownProjectsOf(core.listProjects());
    },
    pickFolder: (name) => pickCopyFolder(name),
    home: () => homedir(),
    userData: () => app.getPath('userData')
  });
  configureSetup({
    cloner: () => ({
      start: (input, sink) => setupClones.start(input, sink),
      cancel: (cloneId) => setupClones.cancel(cloneId),
      dispose: (timeoutMs) => setupClones.dispose(timeoutMs),
      preflight: (input) => preflightClone(input)
    }),
    core: () => {
      const core = pocketCore;
      if (core === null) return null;
      return {
        listProjects: () => ownProjectsOf(core.listProjects()),
        listSessions: () => ownSessionsOf(core.listSessions()),
        addProject: async (path) => core.addProject(path),
        createSession: (input) => core.createSession(input)
      };
    }
  });
  // Phase 379.2 (build/p3792/SPEC.md D1, D2): Open on an Orchestrator join
  // tells the main window by Start's own event, and only once the setup has
  // told it is that window brought forward; before Start nothing moves.
  startSharedProjects({
    ownPublicName,
    beginSetup: (joinId) => beginSetup(joinId),
    // PHASE 383 (D9, D16): the choice the join sheet's press held beside the link, carried into the join's record.
    takeCopyChoice: (handle) => takeChoiceFor(handle),
    openOrchestrator: (joinId) => {
      if (openOrchestratorProject(joinId)) raiseAppWindow();
    }
  });
  // PHASE 382 (D19, D24): a joined project's files probe, and its live read
  // while its tab is open and a window of this app is focused.
  startSharedFiles({
    focused: () => {
      const win = BrowserWindow.getFocusedWindow();
      return win !== null && !win.isDestroyed() && !isSettingsWindow(win);
    }
  });
  // PHASE 379 (D30, D31; build/p379/SPEC.md WB6): THE WAY BACK. On the second
  // Mac its doors answer his asks over THE VERY `facts` AND `pocketWrites`
  // THIS MAC'S DOOR IS HANDED above, so Phase 377's limits hold there by the
  // same code and the same objects; nothing is made, read or sent before a
  // join's hold hands it an ask. On his Mac its client queues his asks for an
  // Orchestrator Mac's hold and signs each through the host when it is handed.
  // Its sessions join main's one merge beside this Mac's joins.
  startWaybackDoors({ facts, writes: pocketWrites });
  startWaybackClients({ host: sharingOwner });
  setWaybackSessions({
    sessions: () => waybackSessions(),
    targetOf: (sessionId) => waybackTargetOf(sessionId),
    onChanged: (cb) => onWaybackSessionsChanged(cb)
  });
  // The list revision each Orchestrator join last followed: its list is read
  // when its hold says the revision MOVED, never on every answer (D14).
  const followedLists = new Map<string, string | null>();
  const memberSeams: MemberSeams = {
    joins: () => orchestratorJoins(),
    clientFor: (joinId) => clientForJoin(joinId),
    followList: (joinId, revision) => {
      if (followedLists.has(joinId) && followedLists.get(joinId) === revision) return Promise.resolve();
      followedLists.set(joinId, revision);
      return refreshJoinList(joinId);
    },
    onJoinsChanged: (cb) => onSharedJoinsChanged(() => cb()),
    receiveRelease: (joinId, release) => receiveRelease(joinId, release),
    heldKeysGen: async (joinId) => (await heldKeyNames(joinId))?.gen ?? null,
    serveAsks: (joinId, asks, post, fresh) => serveAsks(joinId, asks, post, fresh === true),
    // THE THIRD FIX ROUND (his ruling (b)): the way back's quiet answers ride the line a hold answer frees.
    rideHold: (joinId) => rideHold(joinId),
    // A join left: its member cache goes with it (the clone and its folder stay, as on his Mac, Q14).
    onJoinLeft: (cb) => onSharedJoinLeft(cb)
  };
  orchestratorWiring.push(
    // A Mac he removed: its way-back sessions leave his list and every ask still waiting for it answers now.
    pocketHost.onDeviceRemoved((deviceId) => dropWaybackDevice(deviceId)),
    // His sessions moved: a parked hold whose Mac's list revision moved answers now, not at its next look (D32).
    onBlockedChange(() => peerDoor.poke()),
    // A join left on the second Mac: the keys his Mac sent it are forgotten (D26), and its followed revision.
    onSharedJoinLeft((joinId) => {
      followedLists.delete(joinId);
      void forgetJoinKeys(joinId).catch(() => undefined);
    })
  );
  // PHASE 379: THE CORE'S HALF STARTS ONCE THE CORE IS UP, AND NEVER BOOTS IT.
  // The coordinator reads the manifest's shared projects, the keys read his
  // chosen names there, and the setup resumes each join's rows, so the three
  // start from `coreReady`, which joins the boot normal startup kicked before
  // its first window. A smoke or a shot (`isIsolatedLaunch`) never asks: its
  // window must not boot a core its mode did not, and `smoke:quit`'s second
  // leg holds that nothing is open at its quit. A quit that began first
  // starts nothing.
  const startOrchestratorsOnce = (): void => {
    const core = pocketCore;
    if (core === null || orchestratorsLife !== 'idle') return;
    orchestratorsLife = 'started';
    const manifest = (): ManifestStore => core.manifest;
    startKeys({ manifest, host: sharingOwner });
    startOrchestrators({ manifest, host: sharingOwner, member: memberSeams });
    startSetups();
  };
  if (!isIsolatedLaunch(process.env)) {
    void coreReady()
      .then(startOrchestratorsOnce)
      .catch(() => undefined);
  }
  // Phase 72: start keeping a copy of what sessions on other machines print.
  // It arms one timer and one subscription, and it reads nothing until a
  // machine has a live connection and rows on it, so a person with no machines
  // pays one timer that never fires a command. It is stopped in the disposer.
  startRemoteCaptures();
  // Phase 73: start reading conversation ids off machines Tortie is connected
  // to. It arms one timer and one subscription, and it reads nothing until a
  // machine has a live connection and rows on it whose conversation id is still
  // empty, so a person with no machines pays one timer that never sends a
  // command. Once a machine's rows are armed a pass costs nothing at all,
  // because a row that has an id is never asked about again.
  startRemoteHarvest();
  // Phase 73: start copying those conversations home while connected. It reads
  // the copies already on disk once, here, so a relaunch does not report that
  // Tortie has no copy of a conversation that is sitting in userData.
  startRemoteStoreSync();
  // Phase 12.9 item 1: projects:create — the only project channel that
  // writes to disk (mkdir + optional `git init`, then the usual add).
  registerProjectCreateIpc(ipcMain);
  // Phase 18.6 item 5: cloning (projects:clonePreflight/clone/cancelClone).
  // The second project channel that writes to disk, and the only one that
  // writes for as long as a download takes.
  registerProjectCloneIpc(ipcMain);
  // Phase 18.6 item 2: recent projects (recents:list/missing/remove), read
  // from <userData>/recents.json. Written by the two projects handlers in
  // ./ipc.ts, one on open and one on close.
  registerRecentsIpc(ipcMain);
  // Phase 6: restore extension channels (sessions:restore, sessions:discard,
  // app:get/setLoginItem).
  registerRestoreIpc(ipcMain);
  // Phase 19 item 8: sessions:restart. The replacement is created before the
  // original is removed, which is why it is one main-side call and not the
  // renderer's old discard-then-create pair.
  registerRestartIpc(ipcMain);
  // Phase 19 item 9: notice:pending. The degraded-state notices themselves ride
  // the existing scrollback:notice event; this hands over the ones posted
  // before a window existed to hear them, which is when the manifest is opened.
  registerNoticeIpc(ipcMain);
  // Phase 8: agent CLI availability probe (agents:availability).
  registerAgentsIpc(ipcMain);
  // Phase 10 (S13): settings store + Settings window + flag-preset catalogs
  // (settings:get/set, settings:openWindow, agents:flagPresets).
  registerSettingsIpc(ipcMain);
  // Phase 24: updates:state, the one updates channel, read by the Settings
  // row. Registering in every mode is the existing convention here and it
  // costs one closure.
  registerUpdatesIpc(ipcMain);
  // Phase 51: the four shell:* channels — the Settings shim row and the
  // pending-open pull. None takes an argument, none spawns anything, and
  // there is nothing to dispose: no watcher, no timer, no child process.
  registerShellIpc(ipcMain);
  // Phase 12 item 8: file/image drop (drop:strategies/prepare/persist) and
  // the userData drop store's prune-at-ready + daily timer.
  registerDropIpc(ipcMain);
  startDropStorePruning();
  // PHASE 243: the durable baseline (baselines:load/store) and its store's
  // sweep-at-ready + daily timer. The redline's shadow baseline outlives the
  // tab; the store holds a PREVIOUS state of a file whose current state is on
  // disk, so losing it loses the narrowing and nothing else.
  registerBaselinesIpc(ipcMain);
  startBaselineStorePruning();
  // Phase 12 items 1 + 2: terminal capture + rich clipboard + Clear
  // (capture:*, clipboard:writeRich, terminal:clearHistory).
  registerCaptureIpc(ipcMain);
  // Phase 14: project-wide content search (search:start/cancel/context). The
  // vendored ripgrep is spawned per query and streamed; nothing is indexed,
  // nothing runs in the background, so registering it costs one closure.
  registerSearchIpc(ipcMain);
  // Phase 14: quick open (quickopen:warm/query). The resident ranking worker
  // is created on the FIRST ⌘P, never at boot — registering it costs one
  // closure, and a user who never opens the palette never pays for it.
  registerQuickOpenIpc(ipcMain);
  // Phase 14: go to symbol (symbols:query/ensure/release). The tree-sitter
  // worker pool, the six wasm grammars and the symbol database are ALL created
  // on the first ⌘⇧O for a project and never at boot — "never on project
  // open" is the lifecycle rule this registration exists to keep enforceable.
  registerSymbolsIpc(ipcMain);
  // Phase 46: the SCM view's Runs section (actions:runs/jobs/observe/release).
  // Every channel is a read, and each one spawns the gh CLI with an argv the
  // allowlist in src/main/actions/argv.ts has already checked. Nothing here
  // runs until the user expands the section for a repository, so registering
  // it costs four closures.
  registerActionsIpc(ipcMain);
  // Phase 35: the five log channels. log:append is the renderer error
  // capture path (window.onerror, unhandledrejection, the error boundary),
  // bounded main-side so an error loop cannot eat the log budget. The other
  // four back Settings → Diagnostics. None of them spawns anything and none
  // of them can send a byte anywhere: Copy diagnostics returns text to the
  // clipboard and Open logs folder reveals a directory.
  registerLogIpc(ipcMain);
  // Phase 163: the on demand diagnostics report. Two channels open and close
  // one capture window and a third writes a heap snapshot to a path a person
  // chose in a dialog. Nothing here runs on a timer, and a capture reads ps,
  // footprint and du once each through the guarded runner.
  registerDiagnosticsIpc(ipcMain);
  // Phase 8.2: renderer-confirmed quit (first-quit toast flow — the Quit
  // menu item forwards to the renderer, which invokes this after showing
  // the one-time §4 toast; see src/main/menu.ts for the fallback timer).
  handle(ipcMain, 'app:quit', () => {
    app.quit();
  });
  // PHASE 357: the Restart on the notice that says the session list stopped
  // reading correctly, beside the quit it ends in.
  registerRelaunchIpc(ipcMain);

  return disposeMainCapabilities;
}

/**
 * PHASE 357 (build/p357/SPEC.md D13, D14). The Restart on the one notice that
 * says Tortie's session list stopped reading correctly, and the one place main
 * relaunches the app. Registered once, beside `app:quit`, by
 * {@link installMainCapabilities}; exported so its three answers can be driven
 * with electron mocked.
 *
 *   1. It does nothing unless this run posted the `manifest-stopped` notice,
 *      so no other surface can become a restart, and nothing relaunches the
 *      app on its own: the person presses Restart.
 *   2. A harness launch quits and is never relaunched. A relaunch outlives the
 *      process that asked for it, reparents to launchd and renames itself, so
 *      it escapes every harness teardown (measured, SPEC §2.4); a probe that
 *      wants the next launch makes it itself.
 *   3. Otherwise it relaunches and then quits through the ordered disposer. The
 *      relaunch survives the disposer's hard exit too (SPEC §2.4, 81 ms after).
 */
export function registerRelaunchIpc(ipcMain: IpcMain): void {
  handle(ipcMain, 'app:relaunch', () => {
    if (!hasSaidNotice('manifest-stopped')) {
      getLog('quit').warn(
        'restart refused: the session list has not stopped reading in this run'
      );
      return;
    }
    if (isHarnessLaunch(process.env)) {
      getLog('quit').info('restart asked: a harness launch is not relaunched');
      app.quit();
      return;
    }
    getLog('quit').info('restart asked: relaunching');
    app.relaunch();
    app.quit();
  });
}

/**
 * A promise that resolves after `ms`, with a way to clear its timer.
 *
 * `Promise.race` settles on its first arm and leaves the other one running, so
 * the plain `setTimeout` shape below left one armed timer per race for the rest
 * of the process. Nothing measurable was lost, because Electron does not wait
 * for the event loop to drain at quit. It is cleared because a timer nobody
 * will ever read is one more thing the next reader has to work out.
 *
 * Phase 73.1, rows 20 and 37. The rows name the 2,000 ms race. The 3,000 ms one
 * above it has the same shape and this one helper covers both.
 */
function afterMs(ms: number): { wait: Promise<void>; cancel: () => void } {
  let timer: NodeJS.Timeout | undefined;
  const wait = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, ms);
  });
  return {
    wait,
    cancel: () => {
      if (timer !== undefined) clearTimeout(timer);
    }
  };
}

/**
 * Quit-time teardown, in Phase 36's order. It kills ONLY gmux-side clients
 * (attach PTYs, control client, repo watchers). The tmux server and every
 * session keep running — T1 by design.
 *
 * Exported by name as well as returned from installMainCapabilities: the
 * composition root's before-quit handler is registered at module scope, and
 * a quit that arrives before whenReady finished installing must still run
 * the same ordered teardown, exactly as the pre-move handler did.
 */
export async function disposeMainCapabilities(): Promise<MainDisposeOutcome> {
  // PHASE 220. ADMISSION FOR THE CREDENTIALS DOMAIN CLOSES ON THE FIRST LINE,
  // synchronously, before any await in this function. From here a list, a
  // choose, the boot observe, a late watch start, the vault migration and a
  // `security` child all begin nothing, which is what makes the join below a
  // bounded thing rather than a race against work still being admitted.
  beginCredentialShutdown();
  // PHASE 357.1 (build/p3571/SPEC.md D1). On the same synchronous lines, long
  // before `shutdownGmuxCore()` below runs the core's dispose: from here every
  // session list close holds its connection open instead of closing it,
  // because a page cache damaged in a way no read saw crashes the close that
  // walks it (research 143 §2.3). The process then ends at `will-quit`, after
  // the windows have closed, without closing it (src/main/index.ts; a quit
  // with an update staged proceeds as before). Cannot throw.
  holdManifestClosesAtQuit();
  // PHASE 357.1 ROUND A (W1). And on the same lines, start committing the
  // windows' remembered settings (their `localStorage`: zoom, the open tabs,
  // the first-quit tip's flag), so every write made before the press is on
  // disk long before the hard exit at `will-quit`, which flushes once more and
  // waits for the disk (src/main/index.ts). The flush only starts Chromium's
  // commit and returns. Before the app is ready there is no session to reach,
  // and the catch keeps that from stopping the quit; the will-quit flush is
  // the second chance.
  try {
    session.defaultSession.flushStorageData();
  } catch {
    /* no session yet: nothing has been written to flush */
  }
  // PHASE 265. Close the baseline domain's admission on the same synchronous
  // line, before any await, so a `baselines:store` arriving after quit begins
  // is refused rather than begun. The bounded join is awaited below, after the
  // credentials join. It cannot throw and calling it twice is calling it once.
  beginBaselineShutdown();
  // PHASE 313. Close the door's admission on the same synchronous line, before
  // any await. From here no socket from the tailnet is admitted and no
  // accepted request may reach a route, which is what makes the bounded join
  // below a thing that ends rather than a race against work still arriving.
  // It opens nothing, ends nothing and cannot throw; calling it twice is
  // calling it once.
  beginPocketShutdown();
  // PHASE 378. And Shared Projects', on the same synchronous line: every read
  // of a joined project's owner door stops, every line to one is closed and a
  // Join in flight is told to stop, before anything is awaited. Nothing is
  // written and nothing is sent to any Mac. Cannot throw; calling it twice is
  // calling it once.
  stopSharingBroadcasts?.();
  stopSharingBroadcasts = null;
  disposeSharedProjects();
  // PHASE 382: and the joined project's files probe and tick, on the same line.
  disposeSharedFiles();
  // PHASE 379. And the Orchestrator's synchronous halves, on the same lines:
  // every hold a Mac that joined as an orchestrator parked at his door is
  // answered now as closing, so the door's join below waits for none; the way
  // back's doors on the second Mac answer their held reads and post nothing
  // more; his Mac's way-back client answers every ask still waiting as
  // unanswered; and the wiring's own subscriptions go. Nothing is written and
  // nothing is sent to any Mac. The coordinator is joined further down, before
  // the core's dispose. Each step is guarded, so none can stop the quit.
  orchestratorsLife = 'stopped';
  quitStep(() => pocketPeerDoor?.close());
  quitStep(() => stopWaybackDoors());
  quitStep(() => stopWaybackClients());
  for (const off of orchestratorWiring.splice(0)) quitStep(off);
  // PHASE 330. And the Funnel child's, on the same synchronous line: no new
  // child starts, every restart timer is cleared, and a start waiting on
  // Tailscale's approval stops waiting. It ends nothing; `joinFunnel()` below
  // does. Cannot throw; calling it twice is calling it once.
  beginFunnelShutdown();
  // PHASE 316.5. And the phone alerts', on the same synchronous line: no arming
  // step starts, the blocked feed is unsubscribed and the engine's timers and
  // wake listeners are gone before anything is awaited. It ends nothing;
  // `joinPhoneAlerts()` below does. Cannot throw; calling it twice is calling
  // it once.
  beginPhoneAlertsShutdown();
  // PHASE 357 (build/p357/SPEC.md D16). Then the crash log's one record of the
  // uncaught errors this run saw more than once, counts and hashed keys only,
  // on these same synchronous lines so it is written long before any exit,
  // the hard one at `will-quit` included. Never throws.
  flushCrashRepeats();
  // PHASE 211. Stop the credential watcher first: it holds fs.watch handles and
  // a slow interval, and both must be released whatever the rest of teardown
  // does. It is synchronous and cannot throw.
  stopLoginsWatch();
  // PHASE 276. Then the shell-config watch, for the same reason and in the same
  // breath: it holds fs.watch handles and a debounce timer. Disarming it also
  // drops the cached login-shell answer, so no value outlives the thing that
  // was watching for it to change, and it refuses every later start, which is
  // what stops a quit landing inside the boot chain from installing handles
  // after this disposer has finished with the domain. Synchronous, cannot
  // throw, and calling it twice is calling it once.
  stopEnvWatch();
  // PHASE 232. Then stop the launch sign-in's retries: every timer cleared, the
  // link subscription released and any new arm refused, synchronously and
  // before the first await below, so no retry can start a process once the
  // quit has begun. An attempt already inside prepareMachine runs to its
  // answer and schedules nothing; its ssh children are the execution ledger's
  // to end, further down this function.
  stopSignInRetries();
  // PHASE 220. Then join what was already accepted: the observation in flight
  // and the one a change replaced, an activation, the migration, and this
  // domain's own `security` children, which are ended by the handle that
  // spawned them and never by name. It is HERE, before `shutdownGmuxCore()`
  // below, because an observe reaches the manifest through the live sessions
  // seam and a write must settle before the owner it asks is closed. A quit
  // with nothing in flight walks two empty sets and resolves in this same
  // tick, so the ordinary quit pays nothing and starts no process.
  const credentials = await joinCredentialShutdown();
  if (credentials.tracked > 0 || credentials.children > 0) {
    getLog('quit').info(
      `settled credential work: ${credentials.tracked} operation(s) and ` +
        `${credentials.children} keychain child(ren), ` +
        `${credentials.joined ? 'joined' : 'NOT joined'} after ${credentials.waitedMs} ms`,
      {
        tracked: credentials.tracked,
        children: credentials.children,
        joined: credentials.joined,
        waitedMs: credentials.waitedMs
      }
    );
  }
  // PHASE 265. Join the baseline write already in flight, bounded. It is HERE,
  // after the credentials join and before `shutdownGmuxCore()` below, and so
  // far ABOVE the watcher drain (with the core shutdown and the remote joins
  // between it and the drain): a baseline write is filesystem work on the same
  // four-thread uv pool as the drain, so it must settle before the drain rather
  // than race it. What is lost if it does not settle inside the bound is the
  // NARROWING and nothing on disk. A quit with nothing in flight walks an empty
  // set and resolves in this same tick, so the ordinary quit pays nothing. The
  // one sentence it logs carries counts and a boolean only, never a path.
  const baselines = await joinBaselineShutdown();
  if (baselines.tracked > 0) {
    getLog('quit').info(
      `settled baseline work: ${baselines.tracked} write(s), ` +
        `${baselines.joined ? 'joined' : 'NOT joined'} after ${baselines.waitedMs} ms`,
      {
        tracked: baselines.tracked,
        joined: baselines.joined,
        waitedMs: baselines.waitedMs
      }
    );
  }
  // PHASE 313. Then close the door itself and join what it had accepted,
  // bounded. Its POSITION is the whole of its correctness: it is ABOVE
  // `shutdownGmuxCore()` and far above `disposeOverviewIpc()` in the race
  // below, because every route the door answers reads session truth through
  // the core and a session's turns through the overview store, and a request
  // still running when either of those closes is a read against an owner that
  // has gone. The listener is closed, idle sockets are cut, accepted requests
  // are joined and anything still holding a socket after the bound is
  // destroyed, so a phone that stopped talking mid request cannot hold a quit
  // open. A quit with the door switched off walks a null and resolves in this
  // same tick. The one line it logs carries counts and a boolean only: never
  // an address, never a fingerprint, never a byte of what was being answered.
  //
  // PHASE 330: UNPUBLISHING COMES FIRST. The Funnel child is ended — SIGINT,
  // then SIGTERM, then SIGKILL, bounded at three seconds — and its record is
  // deleted, BEFORE the listener it forwards to is closed, so nothing on the
  // internet is still pointed at a door that is going. A quit with the door
  // off walks an empty set and resolves in this same tick. Its line carries
  // counts only.
  const funnel = await joinFunnel();
  if (funnel.children > 0) {
    getLog('quit').info(
      `ended the Funnel child: ${funnel.ended} of ${funnel.children} after ${funnel.waitedMs} ms`,
      {
        children: funnel.children,
        ended: funnel.ended,
        waitedMs: funnel.waitedMs
      }
    );
  }
  const pocket = await joinPocketDoor();
  if (pocket.accepted > 0) {
    getLog('quit').info(
      `settled door work: ${pocket.accepted} request(s), ` +
        `${pocket.joined ? 'joined' : 'NOT joined'} after ${pocket.waitedMs} ms`,
      {
        accepted: pocket.accepted,
        joined: pocket.joined,
        waitedMs: pocket.waitedMs
      }
    );
  }
  // PHASE 316.5. Then the phone alerts, bounded: a flush in flight reads its
  // rows through the core, so it settles HERE, before `shutdownGmuxCore()`
  // below. At most about five seconds, and only with alerts armed and a send
  // hung at Apple: the engine's join waits three for the send and the
  // sender's close two more (measured 5,003 ms by the 316.5 fix round's
  // verifier; the chain's own three-second bound is never added to it, see
  // `joinPhoneAlerts`). With nothing composed it resolves in this same tick.
  // Its one line, when anything was in flight, is counts.
  await joinPhoneAlerts();
  // PHASE 316: and the pairing window, if one is open, is shredded — its
  // one-shot secret is zeroed now rather than left for the process's end.
  // Synchronous, cannot throw.
  pocketHost?.pairing.cancel();
  pocketWakes?.dispose();
  // PHASE 379 (row I3). The coordinator of every shared folder, joined HERE:
  // after the door's own join above, so a peer request the door accepted is
  // answered by a hub still open, and BEFORE the core's dispose below, because
  // a hub's row is written through the manifest the core closes. Its spools,
  // rules polls and hold loops stop, and the work in flight is given at most
  // half a second; it ends no session and sends nothing. The keys then forget
  // the door and the manifest.
  try {
    await stopOrchestrators();
  } catch {
    /* never block quit */
  }
  stopKeys();
  // Phase 18.6: a clone in flight is cancelled the same way pressing
  // Cancel cancels it, with SIGTERM and never SIGKILL, because a hard kill
  // leaves a repository mid write. Awaited first and bounded inside, so
  // git gets its moment to remove its own destination and quit still
  // cannot wedge on a network.
  try {
    await disposeProjectCloneIpc();
  } catch {
    /* never block quit */
  }
  // PHASE 379. The second Mac's setup clone, the same way: cancelled through
  // its own engine, its temporary folder removed and its project add joined,
  // bounded inside, before the core's dispose below.
  try {
    await disposeSetup();
  } catch {
    /* never block quit */
  }
  try {
    await shutdownGmuxCore(); // snapshots first, then dispose
  } catch {
    /* never block quit */
  }
  // Phase 36: every watcher close the quit path issues is AWAITED before
  // app.quit(). These two lines used to be `void disposeGitIpc()` and
  // `void stopAgentOverlayWatch()`, and that void was the crash: an
  // unsubscribe completion still queued at FreeEnvironment is answered by
  // napi_fatal_error, and all 5 real quits on 2026-08-14 died that way.
  // The drain must run AFTER shutdownGmuxCore above, because core.dispose()
  // is what issues the harvest-watch unsubscribes, and it picks up the
  // repo-watcher and agents.json closes started on this line. The manifest
  // quit generation already finished inside shutdownGmuxCore, so nothing
  // here can delay or cut it short. The outer 3 s race is a wedge guard
  // only; a measured unsubscribe completes in single-digit milliseconds
  // when the uv threadpool has a free thread.
  // Phase 68: a connection test still running at quit is killed first, and only
  // the pid this app started is killed. It is done before the watcher drain
  // because it is synchronous and because a pty nobody is watching is a process
  // nobody can answer.
  cancelLiveMachineTest();
  // Phase 72: stop reading screens on other machines. Synchronous, and before
  // the drain for the same reason the line above it is: it cancels work that
  // would otherwise still be waiting on a machine nobody is listening to. A
  // pass already in flight stops between reads and writes nothing more.
  stopRemoteCaptures();
  // Phase 73: stop reading stores and stop copying conversations. Synchronous,
  // and here for the same reason the line above it is: it cancels work that
  // would otherwise still be waiting on a machine nobody is listening to. A
  // pass already in flight stops between reads and writes nothing more.
  stopRemoteHarvest();
  stopRemoteStoreSync();
  // PHASE 118. The three lines that own the long running ssh children, and
  // their POSITION is deliberate.
  //
  // They are AFTER `await shutdownGmuxCore()` above, so the quit time snapshot
  // pass, which is the last thing that may legitimately read a machine, is not
  // refused. They are at the same point as the three feed stops above, which is
  // where the audit's own target order puts "cancel and bounded-await remote
  // child processes", after "stop timers and feeds".
  //
  // No await moves, none is added ahead of an existing one, and no existing line
  // changes. The common quit pays nothing here: `cancelRemoteExecutions` returns
  // 0 and `joinRemoteExecutions` returns at once, because the set is empty.
  beginRemoteExecutionShutdown();
  const cutOffChildren = cancelRemoteExecutions();
  const remoteJoin = await joinRemoteExecutions();
  if (cutOffChildren > 0) {
    getLog('quit').info(
      `ended ${cutOffChildren} remote child process(es); ` +
        `${remoteJoin.joined} settled and ${remoteJoin.unjoined} did not, ` +
        `after ${remoteJoin.waitedMs} ms`,
      {
        cancelled: cutOffChildren,
        joined: remoteJoin.joined,
        unjoined: remoteJoin.unjoined,
        waitedMs: remoteJoin.waitedMs
      }
    );
  }
  // Phase 73.1, rows 20 and 37. The wedge guard's timer is cleared once the
  // race has settled. The cancel runs after the catch, so it runs whichever arm
  // won and whether or not the other one rejected. Nothing about the ORDER of
  // this path moves: no await is added, none is removed, and neither arm waits
  // for anything different.
  const wedgeGuard = afterMs(3_000);
  await Promise.race([
    Promise.allSettled([
      disposeGitIpc(),
      // Phase 137: close the overview store, so its write ahead log settles
      // before the process ends. The call never throws, and it costs nothing
      // when the page was never opened, because the store opens on the first
      // read.
      disposeOverviewIpc(),
      // Phase 63: drop every arch watch, end the shared tree-sitter workers and
      // close the arch database, so its write ahead log settles before the
      // process ends. The call never throws, and it costs nothing when the view
      // was never opened, because the store opens on the first read.
      disposeArchIpc(),
      // Phase 181, rewritten by PHASE 200. Close the usage domain as one
      // joined operation: refuse every read and tap from its first line,
      // cancel the https request and the keychain child a held read is waiting
      // on, and await what was cancelled, bounded at one second. The sentence
      // that used to be here, being "there is no file, no socket and no timer
      // behind it", was not true after Phase 181 shipped the endpoint and
      // Phase 182 shipped the tap. It never throws, and a quit with nothing in
      // flight resolves it in the same tick.
      //
      // It is AFTER `await shutdownGmuxCore()` above, which is what joins the
      // hook server's own shutdown, so no accepted status line post is still
      // running when the service it would call is closed.
      disposeUsageService(),
      // PHASE 200. Live Diagnostics joins the ordered disposer. Its timer, its
      // destroyed window watcher and its streaming `top` child used to be
      // ended only by the renderer's own `diagnostics:liveStop`, by the
      // subscribing window being destroyed, or by a replacement start. On a
      // quit with a VISIBLE live tab, none of those three is guaranteed to
      // happen before main tears down, so main ends it itself. The call is
      // idempotent and costs nothing when no tab was ever live, which is why
      // it can sit unconditionally beside the others.
      Promise.resolve().then(() => {
        stopLiveSampling();
      }),
      stopAgentOverlayWatch(),
      // Phase 68: the machines.json watcher, closed through the same tracked
      // path the agents.json one uses, for the same Phase 36 reason.
      stopMachinesWatch()
    ]).then(() => drainWatcherCloses(2_000)),
    wedgeGuard.wait
  ]).catch(() => undefined);
  wedgeGuard.cancel();
  disposeSearchIpc(); // SIGKILL any in-flight ripgrep
  disposeActionsIpc(); // stop every Runs watch timer; the watch is not durable
  // Phase 77. These two were `void`, and that is the shape Phase 36 measured
  // as fatal three lines above. A napi completion still queued when
  // node::FreeEnvironment runs is answered with napi_fatal_error, and all 5
  // real quits on 2026-08-14 died that way. Both of these terminate a live
  // worker_threads Worker, the ⌘P ranking worker and the tree-sitter pool,
  // which is the same class of pending completion. The bound is a wedge guard
  // only. Measured on this build with neither surface ever opened, the pair
  // resolves in 0.036 ms, 0.044 ms and 0.037 ms across three quit harness
  // runs, because the coordinator and the service are still null.
  // Phase 73.1, rows 20 and 37. This is the timer the rows name. It lost the
  // race on every measured quit, because the pair resolves in under 0.05 ms,
  // and it stayed armed until the process exited.
  const workerGuard = afterMs(2_000);
  await Promise.race([
    Promise.allSettled([disposeQuickOpenIpc(), disposeSymbolsIpc()]),
    workerGuard.wait
  ]).catch(() => undefined);
  workerGuard.cancel();
  // Phase 13.8: any question-asking child still in flight (login-shell PATH
  // probe, an agent `--version`, cursor's create-chat) dies WITH the app.
  // This is the hole the 19-hour `zsh -lic` orphans came through: their
  // deadline was pending and the timer died with the process that set it.
  const reaped = reapGuardedChildren();
  if (reaped > 0) {
    getLog('quit').info(`reaped ${reaped} in-flight probe(s)`, { reaped });
  }
  disposeTray();
  // Phase 36 fix round: the drain can expire. The pool can still be backed
  // up here, because shutdownGmuxCore bounds its snapshot work at 8 s and
  // abandons whatever is still queued, and external CPU load stretches
  // every queued job. An unsubscribe completion still pending past this
  // point makes ANY environment teardown a guaranteed abort:
  // node::FreeEnvironment runs RunCleanup, napi refuses the late call, and
  // @parcel/watcher answers with napi_fatal_error. Worse, the NEXT launch
  // then wedges on the macOS reopen-windows prompt. Every graceful exit
  // was measured on 2026-08-14, dev Electron 43.3.0 under a 65 load
  // average, with a pending unsubscribe queued behind a saturated pool:
  //   app.quit()      aborts (SIGABRT, the production stack)
  //   app.exit(0)     ALSO aborts. The stack still shows FreeEnvironment
  //                   -> RunCleanup, so it is not the escape it looks like
  //   process.exit(0) wedges the process for minutes
  // The only exits that cannot abort are (a) waiting until the close has
  // actually settled, then quitting cleanly, and (b) SIGKILL to self,
  // which skips all teardown. So the degraded path does (a) with a second,
  // much longer drain, and (b) only if even that expires, which needs a
  // wedged FSEvents, not just a busy pool. The window is hidden first so
  // the late quit is invisible; nothing durable is pending by this line
  // (the manifest quit generation finished inside shutdownGmuxCore).
  // Each step writes one line so Phase 35 can classify the quit.
  // writeSync, because stdout to a pipe is asynchronous and a hard exit
  // right after console.log can drop the line.
  //
  // PHASE 35 classified these lines, and it did NOT move them. The writeSync
  // calls are load bearing exactly as Phase 36 left them, and the drain
  // bounds either side of them are untouched. What Phase 35 added is a
  // MIRROR into app.log for the two lines whose write cannot race the hard
  // exit, so a packaged quit leaves a durable record of a late teardown. The
  // line immediately before SIGKILL is deliberately NOT mirrored: the file
  // transport buffers, the signal does not wait, and a record that may or
  // may not be on disk is worse than none.
  const logQuit = (line: string): void => {
    try {
      writeSync(1, `${line}\n`);
    } catch {
      /* stdout may already be closed in a packaged run */
    }
  };
  /** The file mirror. `console: false` because logQuit already said it. */
  const recordQuit = (
    event: string,
    msg: string,
    fields: Record<string, unknown>
  ): void => {
    logEvent('quit', 'warn', event, msg, fields, { console: false });
  };
  let leftover = pendingWatcherCloseCount();
  if (leftover > 0) {
    logQuit(
      `[gmux] quit: ${leftover} watcher close(s) still pending after the drain; waiting up to 15 s more so quit is not a crash`
    );
    recordQuit(
      'quit.late_drain',
      'watcher closes are still pending after the drain. Waiting up to 15 s more, so this quit is not a crash.',
      { pending: leftover, waitMs: 15_000 }
    );
    try {
      for (const w of BrowserWindow.getAllWindows()) w.hide();
    } catch {
      /* hiding is cosmetic; never let it block the quit */
    }
    const lateStart = Date.now();
    leftover = await drainWatcherCloses(15_000);
    if (leftover > 0) {
      logQuit(
        `[gmux] quit: ${leftover} watcher close(s) still pending after 15 s more; ending the process hard because environment teardown would abort`
      );
      // PHASE 35, and this is the whole interlock. This line is a LATE QUIT,
      // never a crash, and the next boot must not tell the operator their app
      // crashed because of it. Nothing durable is pending here (Phase 36
      // proved it: the manifest quit generation finished inside
      // shutdownGmuxCore), so removing the sentinel is truthful. It is one
      // synchronous unlink immediately before the signal, and it cannot
      // reorder, unbound or silence anything above it.
      clearLogRunSentinel();
      process.kill(process.pid, 'SIGKILL');
      return 'killed';
    }
    const lateMs = Date.now() - lateStart;
    logQuit(
      `[gmux] quit: the late watcher close(s) settled after ${lateMs} ms; quitting cleanly`
    );
    recordQuit(
      'quit.late_settled',
      'the late watcher closes settled. Quitting cleanly.',
      { settledMs: lateMs }
    );
  }
  // PHASE 357.1 (build/p3571/SPEC.md D2). Phase 357 ended the process here when
  // the session list's connection was left open. That was during `before-quit`,
  // before the windows close, so the Settings window's bounds were not yet
  // saved (measured, SPEC §2.4). The hard exit for a connection left open is
  // now the `will-quit` handler in src/main/index.ts, after the windows have
  // closed, after their storage is flushed here on the first lines and again
  // at will-quit, and after a capped wait for it to reach the disk. The only
  // hard exit left in this function is Phase 36's above, because a wedged
  // FSEvents can keep the windows from ever closing.
  return 'proceed';
}
