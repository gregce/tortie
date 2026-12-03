/**
 * Tortie main process entry — the composition root (Phase 42 stage 3).
 *
 * Boot sequence (Phase 2, FINAL-REPORT §2.4): install the main capabilities
 * (src/main/capabilities.ts — the native menu, the protocol handlers, every
 * domain IPC registrar, and the one ordered quit disposer) → dispatch a
 * harness launch if this is one (src/main/harness/ — the GMUX_SMOKE and
 * GMUX_SHOT catalog lives on that dispatch) → boot the durable core (private
 * tmux server on socket -L gmux → SQLite manifest → control-mode event bus →
 * reconcile) → open the single window. The core boots lazily-with-retry via
 * getGmuxCore(), so a missing tmux surfaces as a friendly renderer state
 * instead of a dead app.
 *
 * NOTE: we run the SYSTEM tmux (3.6a at build time) — bundling a pinned tmux
 * inside gmux.app is out of scope today (docs/audits/2026-08-09-prebuild-architecture-assessment.md §5 Stream A1).
 */

import { app, BrowserWindow, dialog, ipcMain, session } from 'electron';
import { join } from 'node:path';
import {
  disposeMainCapabilities,
  installMainCapabilities,
  type MainDisposeOutcome
} from './capabilities';
// Phase 23: the configuration file is read at boot, on an explicit reload and
// on a watcher debounce, and nowhere else. `initAgentOverlay` is the boot read.
import { initAgentOverlay } from './config/store';
import { proveNativeModules } from './diagnostics/native-proof';
// Phase 68: the machines file is read at boot, on an explicit reload and on a
// watcher debounce, and nowhere else. `initMachines` is the boot read, and it
// starts nothing.
import { initMachines } from './machines/store';
// Phase 28: one log line when a helper or renderer process dies. Log only.
import { installProcessGoneLogging } from './diagnostics/process-gone';
// Phase 163: two of the startup milestones land in this file, app ready and
// window shown. Each is one call that records once and then costs nothing.
import { markMilestone, MILESTONES } from './diagnostics/milestones';
import { dispatchHarness } from './harness';
// Phase 202. The harness only usage transport, installed before the first read
// and inert in every launch that is not a harness on a harness profile.
import { installUsageFixture } from './harness/usage-fixture';
// Phase 208: the scratch keychain seam, for a harness launch and nothing else.
import { installHarnessKeychain } from './harness/keychain-harness';
// Phase 304: the vault drive seam, under the same refusals, for probe:p304.
import { installVaultDrive } from './harness/vault-drive';
import { installMachineSeam } from './harness/machine-seam';
import { installPushSeam } from './harness/push-seam';
// Phase 357: the manifest fault seam, for probe:p357 and nothing else.
import { installManifestFault } from './harness/manifest-fault';
// Phase 208: the one observe at boot, after the manifest is open.
import { observeLoginsAtBoot, startLoginsWatch } from './logins/ipc';
// Phase 276: the login-shell env answer, warmed once instead of once per
// session, and watched so a rotated key still takes effect on the next session.
import { startEnvWatch, warmEnvAtBoot } from './env/watch';
// Phase 166: the one cache policy, applied before whenReady below.
import { applyCachePolicy } from './cache/policy';
// Phase 127. What counts as a harness launch, in one place. The three
// predicates are deliberately different and this file reads all three: the
// two below for the lock and the renderer's probes, and since Phase 357 the
// widest, on its own line, for the crash dialog. See the module for why
// merging them would change which launches take the lock.
import { isIsolatedLaunch, probesRequested } from './harness/launch-gate';
// Phase 357: the widest predicate, so no harness launch, a `GMUX_PROBES=0` leg
// included, ever leaves a crash dialog on the operator's screen.
import { isHarnessLaunch } from './harness/launch-gate';
// Phase 35: one structured log file, local crash capture. initLogging and
// startCrashCapture run at module scope below, before whenReady; the boot
// sequence (sentinel, Crashpad diff, boot.env, prune) runs inside whenReady.
import {
  clearLogRunSentinel,
  getLog,
  initLogging,
  logEvent,
  runLogBootSequence
} from './log';
import { startCrashCapture } from './log/crash';
// Phase 364: the diagnostic build's one flag, and its page-cache checker's
// handshake. Reached only through an `if (DIAGNOSTIC_BUILD)` statement, so the
// normal build holds neither (build/p364/SPEC.md D3, D7).
import { DIAGNOSTIC_BUILD } from './diagnostic-build/flag';
import { armChecker } from './diagnostic-build/checker';
// Phase 357: the session list's own refusal, which the crash handler logs and
// never draws, because the notice it posted has already told the person.
// Phase 357.1: and the count of its connections the quit held open, which the
// `will-quit` hard exit below asks.
import { isManifestStopped, manifestConnectionsLeftOpen } from './manifest/store';
// The boot.env collector, imported here rather than by ./log, because it
// probes tmux and the tmux layer logs through ./log. This file is the
// composition root, so it is where the two sides meet.
import { collectBootEnv } from './log/snapshot';
import { postDurabilityNotice } from './notice';
import {
  registerAssetSchemePrivileged
} from './assets';
import { PREVIEW_PRIVILEGED_SCHEME } from './preview';
import { getGmuxCore } from './sessions';
import { migrateUserDataIfNeeded, showRenameNoticeOnce } from './migrate';
// Phase 144 stage 1: the one main owned lifecycle state. The before-quit
// handler below flips it synchronously in its first pass, and the one typed
// invoke wrapper (src/main/typed-ipc.ts) refuses every new renderer invoke
// from that moment.
import { appLifecycleState, markAppQuitting } from './lifecycle';
// Phase 21 fix round: the refusal, and the screen that says it in words.
import { manifestRefusal } from './manifest/refusal';
import { isSchemaRefusal } from './db/schema-version';
import { presentManifestRefusal } from './notice/refusal-screen';
// Phase 359: the startup catch reads the core's quit refusal by its code.
import { isGmuxError } from './errors';
import { reconcileLoginItem } from './restore';
// Phase 42 stage 1: navigation, new-window and IPC sender trust — one policy
// module, applied to every window Tortie creates for its own renderers.
import { applyTrustedWindowPolicy } from './security/trusted-window';
import { installTray } from './tray';
// Phase 19 item 11: the two power handlers. Normal startup only.
import { installPowerHandlers } from './power';
import { broadcastEvent } from './typed-events';
import { EVT_POWER_RESUME } from '@shared/ipc';
import { applyProcessIdentity } from './proc/identity';
import { reapOrphanedTmuxClients } from './proc/orphans';
import { followChromeHue, schemeArgsNow, windowBackgroundNow } from './settings/chrome';
// Phase 51: `tortie .` — a launch may carry ONE folder to open as a project
// tab. The shim, the argv acceptance and the pending slot live in ./shell;
// this file only wires the three entry points (boot argv, second-instance
// argv, the open-file event).
import {
  nudgeRenderer,
  pickShellOpenPath,
  setPendingShellOpen
} from './shell';
// Phase 61: a Finder open may carry a file. The arrival module decides the
// project folder for it, or refuses, and this file only logs and stores.
import { resolveShellArrival } from './shell/arrival';
// Phase 378: a `tortie://join` link. Its listener, its slot and its parser
// live in ./sharing; this file registers the listener and reveals the window.
import { installJoinLinkListener } from './sharing/arrival';
import { isSettingsWindow } from './settings/window';
// Phase 24: self update. The updater engine is one module, the post update
// self check runs once per version change, and updates:state feeds the
// Settings row. All three are wired below on normal startup paths only.
// Phase 357.1: the staged signal the `will-quit` hard exit stands aside for.
import { initUpdater, isUpdateStaged } from './updates/updater';
// Phase 357.1 round A: how that hard exit knows the remembered settings are on disk.
import { storageWritten } from './quit/storage-landing';
import { runPostUpdateSelfCheck } from './updates/self-check';
// Phase 31: the refusal surface. The first launch after a failed install
// says why, once, from the evidence Squirrel left on disk.
import { announceRefusedInstallIfAny } from './updates/ui';

// Phase 13.8: say our name before anything else runs — app.setName feeds the
// menu bar, the About panel and app.getPath('userData'), and process.title is
// what makes a DEV run greppable as gmux (see proc/identity.ts for the honest
// account of what dev mode cannot rename).
applyProcessIdentity(app);

// Phase 35: logging first, crash capture second, both before whenReady.
// initLogging must follow applyProcessIdentity because the file lives under
// userData, which the app name decides. crashReporter.start must run before
// app ready (25 to 33 ms measured, research 42 §6) and runs in EVERY mode,
// so dumps exist even in dev profiles. uploadToServer is false and no code
// path may ever flip it (build/assert-bundle-refusals.mjs pins the fragment).
//
// Phase 357: crash capture then installs the two process handlers, so every
// uncaught exception and unhandled rejection in main is one app.log record at
// scope crash, once per distinct error. An uncaught exception still draws
// Electron's own dialog, once per distinct error, never in a harness launch
// and never for the session list's refusal (build/p357/SPEC.md D16 to D18).
// Everything the handlers write and draw through is handed in from here,
// because ./log imports the crash module and an import back would close a
// runtime cycle. The handlers install in every mode, like the capture.
initLogging();
startCrashCapture({
  log: logEvent,
  showErrorBox: (title, content) => dialog.showErrorBox(title, content),
  harness: isHarnessLaunch(process.env),
  isStopped: isManifestStopped
});
// Phase 364, the diagnostic build only: tell the page-cache checker where
// app.log is (SPEC D7). Above the userData migration below, the first thing
// that opens a SQLite connection, and after the crash capture, which Phase 357
// pins as the statement right after initLogging(), so a fault while the
// checking module loads is still caught. The variable it uses exists only
// inside this one call, so no process ever inherits it, the crash handler the
// capture just started included.
if (DIAGNOSTIC_BUILD) armChecker();
const bootLog = getLog('boot');

// ---------------------------------------------------------------------------
// One Tortie per user data directory (Phase 18.5 item 4)
// ---------------------------------------------------------------------------
//
// Two copies of the app against one manifest (SQLite, WAL) and one tmux server
// is a manifest-corruption hazard and a double-adoption hazard. It is also not
// hypothetical. Every updater ends by relaunching the app, and that relaunch
// races the old process's exit, so the first update to ship would walk straight
// into it (docs/research/27-release-and-updates.md section 2.7).
//
// The lock is taken HERE, above the rename migration, so a second copy can
// never copy a user data directory that the first copy is already reading. The
// app name has to be set first, because that is what Electron derives the
// userData path from, and the lock lives inside it.
//
// A refused copy exits with app.exit rather than app.quit. app.quit lets
// whenReady still run, which would boot a second core against the manifest we
// are protecting. app.exit ends the process where it is called, so nothing
// below this block runs in a second copy.
//
// Measured on Electron 43.3.0 against an isolated profile:
//  - the second launch gets false, and app.exit at module scope ends it before
//    the next statement, exit code 0;
//  - the first launch gets the 'second-instance' event and brings its window
//    forward;
//  - a holder killed with SIGKILL leaves SingletonLock, SingletonSocket and
//    SingletonCookie behind in the profile, and the next launch still takes the
//    lock. A dead holder does not lock the user out. The same held with
//    SingletonLock pointed at a live pid that was not an app.
//
// The harnesses never take the lock. Each already runs under its own
// --user-data-dir, and several of them run at the same time as each other, so a
// lock would make one exit instead of doing its job.
//
// Phase 24: the update rehearsal is DELIBERATELY not on this list, even
// though `activeTmuxSocket` in src/main/tmux/supervisor.ts honours
// GMUX_UPDATE_REHEARSAL as a harness term. A rehearsal launch must still
// take the lock. The lock lives in the isolated profile the rehearsal
// always passes, so it protects the rehearsal without touching the
// operator's instance. A rehearsal launched WITHOUT --user-data-dir is
// refused by the operator's own running copy, and that refusal is the
// protective direction. Both files state this asymmetry on purpose.
//
// GMUX_ALLOW_SECOND_INSTANCE=1 starts a second copy anyway. It is there for the
// case the measurements above did not reach, e.g. a profile on a volume where
// the lock files cannot be created. A forced copy still takes the lock when it
// can get it, so it is itself protected against a third copy.
const harnessLaunch = isIsolatedLaunch(process.env);
// A harness launch never touches the macOS keychain (2026-08-16 incident).
// Chromium stores its safe-storage key in the DEFAULT keychain, and a probe
// that redirects HOME has no keychain there, so macOS pops "A keychain
// cannot be found to store ..." and WAITS. Keychain prompts queue
// system-wide behind one modal, so one unanswered dialog on an unattended
// machine blocks every later process that touches the keychain. That chain
// hung conformance:resume:capture for a whole evening, because it is the
// one gate that spawns real agent CLIs and claude reads its OAuth
// credentials from the keychain at boot. --use-mock-keychain is Chromium's
// own switch for exactly this case: a deterministic in-process key, no
// keychain access, no dialog. Harness profiles are throwaway, so nothing of
// value is ever stored under the mock key. Normal launches are unaffected.
if (harnessLaunch) {
  app.commandLine.appendSwitch('use-mock-keychain');
}
// Phase 166: the Chromium cache ceiling, decided here because the switch is
// read once, when the first browser context is created, and never again. It
// appends one switch in the dev shape and nothing in any other, and it writes
// one log line either way. It deletes nothing. The module header says why.
applyCachePolicy(app, bootLog);
if (!harnessLaunch) {
  if (!app.requestSingleInstanceLock()) {
    const profile = app.getPath('userData');
    if (process.env['GMUX_ALLOW_SECOND_INSTANCE'] === '1') {
      bootLog.warn(
        `Tortie is already running on ${profile}. ` +
          'GMUX_ALLOW_SECOND_INSTANCE=1 is set, so this second copy is starting anyway.',
        { profile }
      );
    } else {
      console.log(
        `[gmux] Tortie is already running on ${profile}. ` +
          'Bringing that window forward and exiting. ' +
          'Set GMUX_ALLOW_SECOND_INSTANCE=1 to start a second copy anyway.'
      );
      app.exit(0);
    }
  }
  // Fires in the copy that HOLDS the lock, once per refused launch. A launch
  // that arrives during our own quit is ignored, because reopening the window
  // there would rebuild everything the quit flow is tearing down.
  //
  // Phase 51: the event delivers the refused copy's full argv, which is how
  // `tortie <folder>` reaches a running Tortie — the shim starts a fresh copy
  // with `open -n`, this copy refuses it, and the folder lands here. The
  // argv goes through the same one-folder acceptance as a boot argv. The
  // nudge is skipped while a recreated window is still loading; the fresh
  // renderer's hydrate pull delivers instead (take-and-clear, never twice).
  app.on('second-instance', (_event, argv) => {
    if (appLifecycleState() === 'quitting') return;
    console.log('[gmux] a second launch was refused; showing this window');
    const opened = noteShellOpenArgs(argv.slice(app.isPackaged ? 1 : 2));
    showAppWindow();
    if (opened) nudgeRenderer();
  });
}

// ---------------------------------------------------------------------------
// `tortie .` from the shell (Phase 51)
// ---------------------------------------------------------------------------
//
// THE CAP: a launch argument or an arriving link can do ONE thing, and
// nothing else. A launch argument can open one folder as a project tab; an
// arriving `tortie://join` link (Phase 378, build/p378/SPEC.md D21) can fill
// one join sheet. Neither may ever select an agent, start a session, or run a
// command — any process on the machine can invoke the shim or fire a link, so
// either one that could start an agent would be a remote control for a
// process the user never confirmed (refusal 8; research 48 §9.3). A link may
// not even be SENT before he presses Join, not so much as a DNS lookup,
// because a lookup would tell the link's author it was opened (research 148
// §4.1); before Join it opens no project and writes nothing. The acceptance
// function drops everything beyond one absolute existing folder and this
// helper logs one line naming what was dropped; the link's own rules live in
// ./sharing/arrival.ts and ./sharing/link.ts.

/** Accept at most one folder from launch arguments; true when one was set. */
function noteShellOpenArgs(rawArgs: string[]): boolean {
  const pick = pickShellOpenPath(rawArgs);
  const shellLog = getLog('shell');
  if (pick.dropped.length > 0) {
    shellLog.info(
      `launch arguments beyond one folder path were ignored: ${pick.dropped.join(', ')}`
    );
  }
  if (pick.path === null) return false;
  shellLog.info(`opening folder from launch: ${pick.path}`);
  setPendingShellOpen(pick.path);
  return true;
}

// Boot argv: parsed once, before any whenReady work. The renderer pulls the
// slot at the end of hydrateAppState, so a shim launch while Tortie is not
// running opens the folder on boot with no nudge needed. Runs in every mode:
// harness argv is all switches, which the acceptance skips silently.
noteShellOpenArgs(process.argv.slice(app.isPackaged ? 1 : 2));

// The Apple open-file event — `open -a Tortie <path>`, a Dock drop, and
// since Phase 61 every Finder "Open With" delivery. Registered inside
// will-finish-launching so a COLD open is caught too (the event fires
// before ready on a cold start; the hydrate pull delivers it, because no
// window exists to nudge yet). A folder opens as a project tab. A file
// opens its project first (the nearest git repository root above it, or
// its parent folder), then opens in a tab. The cap holds: an arriving path
// can never start an agent, select an agent or run a command, and macOS
// sends one event per selected file, so anything beyond one path per event
// does not exist. Each arrival replaces the pending pair whole; the last
// one wins. The argv path (`tortie <file>`) is unchanged and still accepts
// folders only; Finder never uses argv.
app.on('will-finish-launching', () => {
  app.on('open-file', (event, path) => {
    event.preventDefault();
    const shellLog = getLog('shell');
    const arrival = resolveShellArrival(path, app.getPath('home'));
    // One log line per outcome. For a file, the no-viewer line wins over
    // the project lines, because it explains what the tab will show.
    if (arrival.kind === 'refused') {
      shellLog.info(`a Finder open was ignored: ${path} (${arrival.reason})`);
      return;
    }
    if (arrival.kind === 'folder') {
      shellLog.info(`opening folder from Finder: ${arrival.folder}`);
      setPendingShellOpen(arrival.folder, null);
    } else {
      if (!arrival.displayable) {
        shellLog.info(
          `opening file from Finder: ${arrival.file} ` +
            '(Tortie has no viewer for this file type, so its tab will say so)'
        );
      } else if (arrival.repository) {
        shellLog.info(
          `opening file from Finder: ${arrival.file} (project ${arrival.folder})`
        );
      } else {
        shellLog.info(
          `opening file from Finder: ${arrival.file} ` +
            '(no git repository above it, so the project is its parent ' +
            `folder ${arrival.folder})`
        );
      }
      setPendingShellOpen(arrival.folder, arrival.file);
    }
    if (!app.isReady()) return;
    showAppWindow();
    nudgeRenderer();
  });
  // Phase 378 (build/p378/SPEC.md D19 to D22): the `tortie://join` link. Here,
  // beside open-file and for the same reason: a link that LAUNCHED Tortie
  // arrives before ready, so a listener added any later misses it. The
  // handler's first statement is preventDefault and its second checks the
  // scheme, because Electron hands this event every GURL of any scheme; only
  // `join` is acted on, into a slot of its own whose first link stays while
  // its sheet is open. An arrival brings the window forward through
  // revealAppWindow below, never app.focus({ steal: true }), so a page or an
  // agent firing a link while he types cannot take the keyboard by force.
  // THE CAP above holds: a link fills one sheet and does nothing else.
  installJoinLinkListener(app, {
    ready: () => app.isReady(),
    quitting: () => appLifecycleState() === 'quitting',
    reveal: revealAppWindow
  });
});

// Phase 16.5a: the app name we just stated is also what Electron derives
// userData from, so the FIRST launch after a rename points at an empty
// directory — manifest, snapshots, settings and hotkeys all apparently gone,
// every durable session unrestorable. Carry them over before anything can
// read (or create) that directory: synchronous, guarded against every
// harness's --user-data-dir, a no-op while the name is unchanged, and it
// leaves the original in place as the backup. See migrate/userdata.ts.
// Kept, not discarded: the one-time rename notice below is driven from it,
// and it carries the warnings (old app still running, databases verified) a
// support answer needs.
const userDataMigration = migrateUserDataIfNeeded(app);

// `gmux-asset:` (markdown images) and `gmux-preview:` (the Phase 20.5 HTML
// preview frame) must both be declared before the app is ready — Electron
// throws if registerSchemesAsPrivileged runs later. The handlers themselves
// are installed by installMainCapabilities in the whenReady block below.
//
// ONE CALL, BOTH SCHEMES. A second call does not add a scheme, it strips
// `secure`, `supportFetchAPI` and `corsEnabled` from whichever scheme was
// registered first, silently. The measurement is on
// `registerAssetSchemePrivileged` and a test fails on a second call site.
registerAssetSchemePrivileged([PREVIEW_PRIVILEGED_SCHEME]);

// ---------------------------------------------------------------------------
// Window
// ---------------------------------------------------------------------------

let mainWindow: BrowserWindow | null = null;

function createWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    // DESIGN.md §2.1: "Min window 960×600. Default 1440×900."
    minWidth: 960,
    minHeight: 600,
    title: app.name, // "Tortie" — stated once, in proc/identity.ts

    show: false,
    // --bg-canvas: pre-paint fill must match the app so launch/resize never
    // flashes a foreign color (DESIGN.md §0: one material). Since Phase 207
    // the canvas takes the frame's hue, so the fill is composed from the
    // persisted hue by the same shared rotation the renderer uses.
    backgroundColor: windowBackgroundNow(),
    titleBarStyle: 'hiddenInset',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      // Phase 213: the scheme in effect, for the preload to stamp on the
      // root before first paint. See src/main/settings/chrome.ts.
      additionalArguments: schemeArgsNow()
    }
  });

  win.on('ready-to-show', () => {
    // Phase 163: the first window a launch shows is the milestone; a second
    // window (Settings, a harness window) finds the latch closed.
    markMilestone(MILESTONES.windowShown);
    win.show();
  });
  // Phase 207: the fill follows the hue for the life of the window.
  followChromeHue(win);

  // Navigation + new-window restrictions + trusted IPC sender registration —
  // one policy, stated once for every Tortie window (Phase 42 stage 1).
  applyTrustedWindowPolicy(win);

  // electron-vite: dev server URL in dev, bundled file otherwise.
  const devUrl = process.env['ELECTRON_RENDERER_URL'];
  // Phase 127. A launch that asked for the probes, and only such a launch,
  // carries `harness=1` on the renderer's own URL. That query string is the
  // whole gate on src/renderer/app/probe-registry.ts, which holds the fourteen
  // probe modules App.tsx used to load into the entry chunk on every launch. A
  // person's launch appends nothing and so loads none of them. This reads
  // `probesRequested` and NOT `isHarnessLaunch`, because `GMUX_PROBES=0` must
  // stay a harness launch for the tmux socket while loading no probes.
  const search = probesRequested(process.env) ? 'harness=1' : '';
  if (!app.isPackaged && devUrl) {
    void win.loadURL(search === '' ? devUrl : `${devUrl}?${search}`);
  } else {
    void win.loadFile(join(__dirname, '../renderer/index.html'), { search });
  }

  win.on('closed', () => {
    mainWindow = null;
  });
  return win;
}

/**
 * Bring the app window forward — the Dock 'activate' path and the menu-bar
 * status item's "Show Tortie" are the same act, so they share one function.
 * app.focus({steal:true}) is what makes it work from the status item: a
 * status-item click does NOT activate the app on its own.
 */
function showAppWindow(): void {
  const live = mainWindow !== null && !mainWindow.isDestroyed() ? mainWindow : null;
  // PHASE 357.1 ROUND A (W3). Never open a window into a quitting app. After
  // the last window closed, a Dock click, a refused second launch or a Finder
  // open used to make a new window while the disposer ran (and, from round A,
  // while the hard exit waits for the remembered settings), which the quit
  // then closed again. A window that is still up is shown as before.
  if (live === null && appLifecycleState() === 'quitting') return;
  const win = live ?? (mainWindow = createWindow());
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
  app.focus({ steal: true });
}

/**
 * Bring the app window forward for an arriving `tortie://join` link (Phase
 * 378, build/p378/SPEC.md D22; research 148 §4.1). An arrival can be fired by
 * anything (a page, an agent's `open`, another app that claims the scheme)
 * while he types somewhere else, so this NEVER calls app.focus({ steal: true })
 * and never `show()`s an already visible window: a window that is not visible
 * is shown without activating the app, and then focus is asked for, which
 * macOS grants only when the app in front lets it go. The join sheet itself
 * has no default button and Join is inert for a moment after it draws (D23),
 * so a Return he meant for another app that lands on the sheet as it appears
 * presses nothing.
 *
 * It BUILDS NO WINDOW. Before the window exists (a cold launch, or the moments
 * of startup before createWindow) the link waits in its slot and the window
 * pulls it when it loads; during a quit the link is dropped (stated, D20).
 * In a harness launch, whose window the dispatch made, the first window that
 * is not Settings is the app's. showAppWindow above is unchanged for its own
 * callers.
 */
function revealAppWindow(): void {
  const win =
    mainWindow !== null && !mainWindow.isDestroyed()
      ? mainWindow
      : (BrowserWindow.getAllWindows().find((w) => !w.isDestroyed() && !isSettingsWindow(w)) ?? null);
  if (win === null) return;
  if (win.isMinimized()) win.restore();
  if (!win.isVisible()) win.showInactive();
  win.focus();
}

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------

// The one ordered quit disposer (Phase 42 stage 3). installMainCapabilities
// returns it; the fallback direct reference exists because the before-quit
// handler below is registered at module scope, and a quit that arrives
// before whenReady finished installing must still run the same ordered
// teardown, exactly as the pre-move inline handler did.
let disposeCapabilities: () => Promise<MainDisposeOutcome> =
  disposeMainCapabilities;

/** How long after the core is up the Phase 208 boot observe waits. */
const BOOT_OBSERVE_DELAY_MS = 1_000;

app.whenReady().then(async () => {
  // Every app-ready capability — the native menu, the two protocol handlers,
  // and every domain IPC registrar — installs here, in every mode. Handlers
  // are lazy (each awaits getGmuxCore()), so registering them in every mode
  // is free and keeps harness renderers from hitting "No handler registered"
  // noise. The return value is the one ordered disposer invoked at quit.
  disposeCapabilities = installMainCapabilities({ ipcMain });
  // Phase 163: launch to ready, as the diagnostics report states it. The mark
  // is relative to the process time origin, so nothing subtracts anything.
  markMilestone(MILESTONES.appReady);

  // Phase 35: the crash story's whenReady half, before any window exists.
  // It reads the run sentinel, diffs the Crashpad directories, writes
  // boot.unclean_exit, posts the one quiet notice, sweeps the dumps, prunes
  // the logs directory, arms a fresh sentinel, and detaches the boot.env
  // snapshot. It runs before dispatchHarness so a probe profile gets the same
  // records the shipped app gets, and it does nothing at all unless file
  // logging is on (app.isPackaged, or GMUX_LOG_FILE=1). That gate is what
  // stops a harness that ends in app.exit() from leaving a sentinel behind
  // and faking a crash at the next smoke boot.
  runLogBootSequence({ postNotice: postDurabilityNotice, collectBootEnv });

  // PHASE 202. The usage meter answered from a FILE, for a harness launch on a
  // harness profile and for nothing else. It is installed here, before the
  // harness dispatch and before any window, because the service is built on
  // the first read and a probe that armed a meter first would have asked the
  // person's own keychain. It refuses unless the launch is one of the two
  // isolated modes or an armed probe run AND the profile sits inside the
  // directory the runner handed us, so a variable left in a shell profile can
  // never reach a person's real app. In every ordinary launch it does nothing
  // at all and the meter reads the vendor exactly as it always has.
  installUsageFixture();
  // PHASE 208. And the scratch KEYCHAIN seam, under the same three refusals
  // plus one: the keychain file must sit inside the harness directory too. In
  // every ordinary launch it does nothing at all.
  installHarnessKeychain();
  // PHASE 304. And the VAULT DRIVE seam, under the same refusals, after the
  // keychain seam so it wraps whichever vault that installed: probe:p304 keeps
  // a payload through the shipping vault and kills the process at each step
  // of the legacy read-through. In every ordinary launch it does nothing at all.
  installVaultDrive();
  // PHASE 231. And the LIVENESS seam, under the same three refusals: a
  // harness launch on a harness profile takes the two machine facts and a
  // wake from a file, so a verifier can make the link and the feed disagree
  // in every combination and drive a wake, which no harness launch could
  // reach before because the power handlers are installed below this line
  // and only for an ordinary launch. In every ordinary launch it does
  // nothing at all.
  installMachineSeam();
  // PHASE 314. And the PUSH seam, under the same three refusals plus two: the
  // mock keychain must be in force, because it seals a key and a store, and
  // every origin it may aim the push sender at must be 127.0.0.1. probe:p314
  // pairs a phone through the shipping path and drives the wake through it. In
  // every ordinary launch it does nothing at all.
  installPushSeam();
  // PHASE 357. And the MANIFEST FAULT seam, under the same three refusals: the
  // launch is an isolated one or an armed probe run (GMUX_PROBES=1), the
  // runner handed us GMUX_HARNESS_DIR, and the profile sits inside that
  // directory. probe:p357 arms ONE broken-connection error at the next call of
  // one named session list operation, which is the case real page damage
  // cannot make: a connection that stops reading while its file is fine. It
  // writes nothing and opens nothing but its own file. In every ordinary
  // launch it does nothing at all.
  installManifestFault();

  // A harness launch (GMUX_SMOKE / GMUX_SHOT) owns the process from here:
  // every harness ends in app.exit, or, for the quit smoke, the real
  // app.quit. Normal startup never runs behind one.
  if (await dispatchHarness({ createWindow })) return;

  // PHASE 21 FIX ROUND, and it is the FIRST thing normal startup does.
  //
  // A session list a newer Tortie has already upgraded is one this build must
  // not write to, and research 27 §4.4 says what the person sees: a blocking,
  // plain language screen with Quit and Reveal data folder. The check has to
  // be here rather than at the first IPC call because the renderer's first
  // paint asks for the session list, and a window that opens and then
  // apologises has already told the user their sessions are gone. A verifier
  // drove exactly that: the empty home screen offering "New project", with the
  // real reason truncated inside a corner toast.
  //
  // The probe opens the file READ ONLY and returns null for anything it cannot
  // prove, so a missing or damaged manifest carries on to the recovery path
  // below and only a file that says it needs a newer build stops here.
  const refusal = manifestRefusal();
  if (refusal !== null) {
    await presentManifestRefusal(refusal);
    return;
  }

  // PHASE 23: the boot read of `<userData>/gmux/config/agents.json`, and it
  // happens BEFORE the core boots and before the first agent scan, so the
  // merged table is already in memory by the time anything asks for it.
  //
  // It is deliberately not awaited. Everything that matters here is
  // synchronous and has already run by the time this line returns: the
  // directory is created, the guide is seeded, the file is read, validated and
  // merged, and the gate is handed its row source. The only thing behind the
  // await is the file watcher, and a window must not wait on a watcher.
  //
  // A throw here can never stop Tortie starting. A configuration file is an
  // addition to the compiled twelve agents, so the failure direction is
  // "you get the agents the build ships" rather than "the app does not open".
  void initAgentOverlay().catch((err: unknown) => {
    getLog('config').error(
      `the configuration file was not read: ${(err as Error).message}`
    );
  });

  // Phase 68, and the same shape for the same reasons. The read is synchronous
  // and has already happened by the time this line returns; only the watcher is
  // behind the await, and a window must not wait on a watcher.
  //
  // READING THIS FILE STARTS NOTHING. It cannot: a machine that has just
  // appeared in it has no confirmation, so it cannot be connected to, and while
  // the read is in progress no machine reports as confirmed at all. A throw
  // here can never stop Tortie starting, because a machine is an addition to
  // what this Mac can already do.
  void initMachines().catch((err: unknown) => {
    getLog('config').error(
      `the machines file was not read: ${(err as Error).message}`
    );
  });

  // Normal startup. Native-module sanity is logged (not fatal) so a broken
  // rebuild is visible immediately in dev consoles.
  const native = await proveNativeModules();
  if (native.ok) {
    console.log(`[gmux] native modules: ${native.detail}`);
  } else {
    bootLog.error(`NATIVE MODULE FAILURE: ${native.detail}`, {
      detail: native.detail
    });
  }

  // Kick the core boot now so the window opens onto live data; failures are
  // retried per-IPC-call and surfaced as friendly renderer states.
  getGmuxCore().catch((err: unknown) => {
    // …except a refusal, which is not a failure to boot. The probe above
    // already caught the case that exists today. This is the second door: a
    // file that became newer between the probe and the open, and any future
    // caller that reaches the store without passing the probe. Both end at the
    // same screen rather than at a toast in the corner of an empty window.
    if (isSchemaRefusal(err)) {
      void presentManifestRefusal(err);
      return;
    }
    // PHASE 359. A quit pressed before startup asked for the core: getGmuxCore()
    // refuses to boot one in a quitting app, which is the quit, not a failure.
    if (isGmuxError(err, 'SHUTTING_DOWN')) {
      bootLog.info('the session core was not started, because Tortie is quitting');
      return;
    }
    bootLog.error(`core boot failed: ${(err as Error).message}`);
  });

  // PHASE 208. ONE OBSERVE OF THE LOGIN STORES AT BOOT, after the manifest is
  // open and off the critical path. Until this phase observeProvider had one
  // production caller, being the logins list, so Phase 206's stray sweep and
  // staged sweep ran the first time a surface asked for the list and a person
  // who never opened one never got either, and both exist to clear a
  // credential nobody can reach. It waits for the core, which is the manifest
  // being open, then one second more so the first paint and the restore burst
  // are not competing with a run of `security` spawns, and it never delays a
  // window: nothing awaits it. It writes nothing a vendor owns. A harness
  // launch that returned at dispatchHarness above never reaches this line, and
  // a probe launch that does reach it has the harness seams installed, so no
  // keychain of the person's is opened by it.
  void getGmuxCore()
    .then(() => new Promise<void>((r) => setTimeout(r, BOOT_OBSERVE_DELAY_MS)))
    .then(() => observeLoginsAtBoot())
    // PHASE 211. Then watch the stores, so a `/login` typed inside a session is
    // seen at once rather than at the next list a surface happens to ask for.
    // It is fs.watch on named files inside the credentials domain, NOT a
    // subscription through src/main/watcher, so the FSEvents exclusion budget is
    // untouched. It is stopped in the one ordered quit disposer.
    .then(() => startLoginsWatch())
    .catch(() => undefined);

  // PHASE 276. The login-shell env answer, warmed once instead of once per
  // session. TWO STEPS AND ONE CHAIN, and the split is the point.
  //
  // It is a SIBLING of the Phase 208 chain above and not a link in it, so a
  // slow or failing `security` sweep can neither delay nor skip the warm-up,
  // and a slow shell cannot delay the login observe.
  //
  // STEP ONE ARMS, AND IT DOES NOT WAIT. `startEnvWatch()` derives the watch
  // set from $SHELL, opens the fs.watch handles and turns the cache on. It is
  // synchronous, and it is here rather than above `proveNativeModules()`
  // because fs.watch's setup is a kernel call and a home on a stalled mount
  // BLOCKS IN THE KERNEL where a try/catch cannot reach it. That is Phase 274's
  // argument, and it is the same call Phase 211 already makes on the same
  // directory one second later.
  //
  // ARMING EARLY IS WHAT BUYS THE RESTORE BURST. Restore runs right after the
  // core is open, so with the cache armed the FIRST restored session's probe
  // fills the slot and every session after it hits. Waiting the full second to
  // arm would have twenty restored sessions pay twenty login shells, which is
  // what the parent does.
  //
  // STEP TWO PROBES, AND IT WAITS THE SAME SECOND THE LOGIN OBSERVE WAITS, for
  // the same reason its comment gives: the first paint and the restore burst
  // are not made to compete with a shell start. Nothing awaits either step, and
  // `window-shown` is measured at the parent and at HEAD to prove it. A person
  // who has named no shell variable spawns nothing here at all.
  //
  // A harness launch never reaches this line, because dispatchHarness returned
  // above it, which is the same protection the Phase 208 chain has.
  void getGmuxCore()
    .then(() => {
      startEnvWatch();
    })
    .then(() => new Promise<void>((r) => setTimeout(r, BOOT_OBSERVE_DELAY_MS)))
    .then(() => warmEnvAtBoot())
    .catch(() => undefined);

  // Phase 31: the refusal surface. If the last run promised an install and
  // this launch still runs the old version, one dialog names the reason.
  // This call must come BEFORE the self check below. The refusal decision
  // reads lastSeenVersion to tell "no install happened" apart from "some
  // other install happened", and the self check rewrites that field on the
  // same launch. Fire and forget; it never rejects.
  void announceRefusedInstallIfAny();

  // Phase 24: the post update self check. On the first boot after the
  // version changes it verifies the bundled resources resolve on disk and
  // surfaces one quiet failure if any is missing. Fire and forget, catches
  // internally, and must never delay the window.
  void runPostUpdateSelfCheck();

  // Phase 13.8: detach tmux clients that previous runs left attached to the
  // private server (12 of them were found alive on the reporting machine,
  // one per launch that ended abruptly). Clients only — sessions are never
  // touched — and only ones no live gmux owns. See proc/orphans.ts for the
  // four safety conditions. Fire-and-forget: it must never delay the window.
  void reapOrphanedTmuxClients().catch(() => undefined);

  mainWindow = createWindow();

  // Phase 12.85: the menu-bar sentinel. Normal startup only — no harness has
  // any business planting a status item in the user's menu bar.
  installTray({ showWindow: showAppWindow });

  // Phase 16.5, rename hazard 3. SMAppService keys the login item on the
  // BUNDLE ID, so com.specstory.gmux's registration means nothing to
  // com.specstory.tortie: the toggle silently reads back off and sessions
  // stop coming back after a reboot. Re-register from the recorded
  // preference where there is one, then — once, ever — say out loud what
  // macOS is about to re-ask for. Both are deliberately non-fatal.
  const loginReconcile = reconcileLoginItem();
  mainWindow.once('show', () => {
    void showRenameNoticeOnce({
      result: userDataMigration,
      login: loginReconcile
    });
  });

  // Phase 13: the activity poll runs at 1 Hz while gmux has focus and 2 s
  // when it does not — nobody is reading status dots in a background app,
  // and the always-on tier is already only 0.28 % of one core.
  const syncPollCadence = (focused: boolean): void => {
    void getGmuxCore()
      .then((core) => core.setPollFocused(focused))
      .catch(() => undefined);
  };
  app.on('browser-window-focus', () => syncPollCadence(true));
  app.on('browser-window-blur', () => {
    // 'blur' also fires when focus moves BETWEEN gmux windows.
    setTimeout(() => {
      syncPollCadence(BrowserWindow.getAllWindows().some((w) => w.isFocused()));
    }, 0);
  });

  // Phase 19 item 11: sleep and wake. `powerMonitor` appeared nowhere in the
  // app before this, so a lid closing was a durability gap Tortie never saw.
  //
  // Suspend forces the same capture the quit path runs. Sleep is the other
  // moment the app is told in advance that it is about to stop, and without
  // this the newest snapshot on disk could be hours older than the pane when
  // a machine goes down and does not come back. Phase 77 added the second
  // step the quit path already had, which is a manifest generation taken
  // after the capture and inside the same deadline.
  //
  // Resume does two things. It asks every terminal to clear its WebGL glyph
  // atlas, because a texture atlas does not survive the GPU process losing
  // its context across a sleep and the pane comes back drawing wrong or blank
  // glyphs. And it reconciles, because a session can die while the machine is
  // asleep and the 1 Hz status poll would otherwise take until its next tick
  // to notice. Both are the handler VS Code wires from the same event.
  //
  // Normal startup only. No harness has any business reacting to the
  // operator's machine going to sleep.
  installPowerHandlers({
    captureAll: async () => {
      const core = await getGmuxCore();
      // 'system-sleep', not the 'app-quit' default. The reason is recorded in
      // every capsule so Phase 20 can tell a capture taken on the way to sleep
      // from one taken as the app closed, and this is the call site that
      // creates the sleep case.
      await core.snapshotAllSessions('system-sleep');
    },
    // Phase 77. The second half of the same promise. The quit path took a
    // manifest generation and the sleep path did not, so a machine that slept
    // and never woke left the newest generation as old as the five minute
    // floor allowed.
    // Phase 73.1, row 19. Three answers rather than a boolean. A null result is
    // a manifest that had not changed, which is the common case and is not a
    // failure. A result that is not ok is a failure, and the ring has already
    // warned with the reason.
    takeManifestGeneration: async () => {
      const core = await getGmuxCore();
      const result = await core.takeManifestGenerationOnSuspend();
      if (result === null) return 'unchanged';
      return result.ok ? 'taken' : 'failed';
    },
    onResume: () => {
      broadcastEvent(EVT_POWER_RESUME);
      void getGmuxCore()
        .then((core) => core.scheduleRefresh())
        .catch(() => undefined);
    }
  });

  // Phase 24: the self updater. Three refusals live inside it. The first
  // check runs 30 seconds from now and never at launch, a failed background
  // check is one log line and nothing above the surface, and Tortie never
  // calls quitAndInstall on its own initiative. Normal startup only, because
  // every harness mode returned before this line.
  initUpdater();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) showAppWindow();
  });
});

// Phase 28: record helper and renderer process death. Registered at module
// scope because the GPU process can die before whenReady resolves, and
// registering before ready is safe. Log only, no behavior change.
installProcessGoneLogging(app);

// Quit-time teardown kills ONLY gmux-side clients (attach PTYs, control
// client, repo watchers). The tmux server and every session keep running —
// T1 by design. Phase 6: quit is deferred ONCE so scrollback snapshots
// (§2.4 Step 2 app-quit capture point) finish before the process dies;
// shutdownGmuxCore bounds the capture at 8 s so quit can never wedge. The
// ordered teardown itself is disposeMainCapabilities (capabilities.ts),
// Phase 36's order preserved whole.
app.on('before-quit', (event) => {
  if (appLifecycleState() === 'quitting') return; // second pass: let the quit proceed
  // Phase 144 stage 1: quit intent is recorded SYNCHRONOUSLY, in the one main
  // owned lifecycle module, before event.preventDefault and before any await.
  // From this line the typed invoke wrapper (src/main/typed-ipc.ts) refuses
  // every NEW renderer invoke with the typed SHUTTING_DOWN payload, so no
  // request can reach a filesystem, git or machine mutation handler while the
  // teardown below is awaiting and the renderer is still alive. Admission
  // closes here; ownership and joins stay exactly where they were.
  markAppQuitting();
  event.preventDefault();
  void (async () => {
    // PHASE 362 (build/p362/SPEC.md D2). A begun quit always ends on its own.
    // The menu's 3 s fallback no longer quits once a quit has begun
    // (src/main/menu.ts), and it was the one thing that ended a menu quit
    // whose disposer threw, so a throw here is one log line, never a quit left
    // running with its window up. Only the error's name is written.
    let outcome: MainDisposeOutcome = 'proceed';
    try {
      outcome = await disposeCapabilities();
    } catch (err) {
      const name = err instanceof Error ? err.name : typeof err;
      getLog('quit').warn('the ordered teardown threw before it finished; quitting anyway', { name });
    }
    // 'killed' means a wedged watcher close forced SIGKILL to self inside
    // the disposer; nothing after that call runs, and calling app.quit()
    // here would only re-enter the teardown the disposer refused to trust.
    if (outcome === 'killed') return;
    app.quit();
  })();
});

/**
 * The longest the quit's hard exit waits for the windows' remembered settings
 * to reach the disk (Phase 357.1 round A). It is spent only when the storage
 * log cannot be read; a log that stands whole and still ends the wait in about
 * 150 ms (src/main/quit/storage-landing.ts).
 */
const STORAGE_WRITE_WAIT_MS = 1_000;

// PHASE 357.1 (build/p3571/SPEC.md D1, D2, D6, and "### Round A"). THE QUIT
// ENDS HERE, AND NO CLOSE WALKS THE HELD SESSION LIST'S PAGE CACHE. The
// disposer's first lines set the store's quit hold, so the core's dispose left
// the connection open, and Node's environment teardown, which follows this
// event on a normal quit, would close it all the same (better-sqlite3 closes
// every open connection there). A cache damaged in a way no read sees crashes
// exactly that close (research 143 §2.3, his crash's frame). So the process
// ends with SIGKILL to self, which skips teardown, at the one moment it loses
// nothing a person keeps (SPEC §2.4): the windows have closed, so the Settings
// window's bounds are saved, and the run sentinel is cleared, because this is
// a quit and not a crash. Nothing durable is pending on the ordinary quit: the
// quit generation was taken and every watcher drained in the disposer, and
// write ahead logging needs no clean close. Registered at module scope, so it
// runs before the log's own `will-quit`.
//
// THE REMEMBERED SETTINGS (round A). The windows' `localStorage` reaches the
// disk only once Chromium commits it, and `flushStorageData()` only STARTS
// that commit: a SIGKILL sent at once could land first, and on a busy Mac it
// did (2 quits in 22, the drop round's reverify). So the disposer flushed once
// as the quit began (src/main/capabilities.ts, every write made before the
// press), and here, synchronously, the default quit is prevented (so Node's
// teardown never runs), the storage is flushed again (what the closing windows
// wrote), and the exit waits, at most STORAGE_WRITE_WAIT_MS, until the storage
// log on disk stands whole and still. Whatever the flush or the wait does, the
// sentinel is cleared and the signal sent, in the `finally` (the landing
// round's F3). Nothing can open a window while it waits (`showAppWindow`, and
// since Phase 362 `openSettingsWindow` in src/main/settings/window.ts).
//
// WHAT IT COVERS. A held connection: every quit whose disposer reached the
// core's dispose, which holds it, and a store stopped with its file fine
// (Phase 357). Two quits proceed as before: one with an update staged, so
// Squirrel's install on quit is untouched (D6), and one with nothing held (a
// quit before the session list opened, or one whose disposer threw before the
// core's dispose), which ends through Node's teardown. Since Phase 362 the
// menu's 3 s fallback `app.quit()` (src/main/menu.ts) no longer reaches this
// event once a quit has begun, so a long menu quit runs its disposer to the
// core's dispose and ends here like any other (build/p362/SPEC.md D1).
app.on('will-quit', (event) => {
  if (manifestConnectionsLeftOpen() > 0 && !isUpdateStaged()) {
    event.preventDefault();
    void (async () => {
      try {
        session.defaultSession.flushStorageData();
        const wait = await storageWritten(session.defaultSession.getStoragePath(), STORAGE_WRITE_WAIT_MS);
        getLog('quit').info(
          `the remembered settings ${wait.landing === 'settled' ? 'were on disk' : 'could not be read on disk'} after ${String(Math.round(wait.waitedMs))} ms; ending the quit`,
          { landing: wait.landing, waitedMs: Math.round(wait.waitedMs), moved: wait.moved }
        );
      } finally {
        clearLogRunSentinel();
        process.kill(process.pid, 'SIGKILL');
      }
    })();
  }
});

// Single-window app: quitting on last-window-close is correct on macOS too —
// the durable tmux server (not the GUI) is what keeps sessions alive.
app.on('window-all-closed', () => {
  app.quit();
});
