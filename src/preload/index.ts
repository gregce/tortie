/**
 * gmux preload — the ONLY bridge between renderer and main.
 * Exposes the typed `window.gmux` API (contract: src/shared/ipc).
 * contextIsolation is ON; nothing else reaches the renderer.
 *
 * STANDING GUARDRAIL 1 (BACKLOG): one typed invoke bridge. The historical
 * base/full/complete/depth wrapper generations were collapsed by the Phase-10
 * settings+hotkeys stream into the single `invoke` in ./bridge, typed over
 * GmuxInvokeChannelMap — the one superset map in src/shared/ipc. Phase 42
 * stage 2 then split the implementation by domain: ./bridge owns the raw IPC
 * primitives, the domain files beside it own their surfaces, and this file is
 * the ONE assembly and the ONE `contextBridge.exposeInMainWorld` call.
 *
 * The `api` const is annotated `InstalledGmuxApi`, the same type
 * src/renderer/env.d.ts declares for `Window.gmux` — the declared surface and
 * the installed one can no longer drift.
 */

import { contextBridge } from 'electron';
import type { InstalledGmuxApi } from '../shared/ipc';
import {
  EVT_ACTIVITY_CHANGED,
  EVT_CAPTURE_NOTICE,
  EVT_MENU_ACTION,
  EVT_POWER_RESUME,
  EVT_QUIT_REQUESTED,
  EVT_SETTINGS_CHANGED,
  EVT_UPDATES_CHANGED
} from '../shared/ipc';
import { actions } from './actions';
import { arch } from './arch';
// Phase 243. The durable baseline: one read at open, one write when it moves.
import { baselines } from './baselines';
import { invoke, on } from './bridge';
import { config, context, contextSnapshot } from './context';
import { diagnostics } from './diagnostics';
import { fs, preview } from './files';
import { git } from './git';
import { log } from './log';
import { machines } from './machines';
import { overview } from './overview';
// Phase 313's door, installed in Phase 316 in the SAME commit that calls
// `registerPocketIpc` from `installMainCapabilities`. A member whose every
// invoke rejects with "No handler registered" is a bridge advertising a surface
// that throws, so the two halves move together; `build/conformance-pocket.mjs`
// rule B1 holds them together in both directions.
import { pocket } from './pocket';
// Phase 378. Shared Projects, installed in the SAME commit that calls
// `registerSharingIpc` from `installMainCapabilities`.
import { sharing } from './sharing';
// Phase 181. The subscription usage meter's two reads.
import { usage } from './usage';
// Phase 202. Which vendor sign in a new session runs under. Names, never paths.
import { logins } from './logins';
import { projects, recents } from './projects';
import { notice, sessions } from './sessions';
import { quickOpen, search, symbols } from './search';
import { shell } from './shell';
import {
  capture,
  drop,
  pathForFile,
  scroll,
  scrollback,
  term
} from './terminal';

/**
 * specstory surface (Phase 15) — the Settings section's status pull and the
 * two auth actions. Four calls, no event channel: signing in or out is a thing
 * the user does about twice a year, so there is nothing here to subscribe to.
 */
const specstory: InstalledGmuxApi['specstory'] = {
  status: (refresh) => invoke('specstory:status', refresh),
  beginLogin: () => invoke('specstory:beginLogin'),
  cancelLogin: () => invoke('specstory:cancelLogin'),
  submitCode: (code) => invoke('specstory:submitCode', code),
  signOut: () => invoke('specstory:signOut'),
  // The capture stream's one push: a session-end sync that failed, or a
  // capture that was requested at create and declined. Nothing is emitted
  // when capture is working.
  onNotice: (cb) => on(EVT_CAPTURE_NOTICE, cb)
};

const api: InstalledGmuxApi = {
  sessions,
  projects,
  recents,
  specstory,
  git,
  fs,
  term,
  drop,
  capture,
  scroll,
  search,
  context,
  config,
  symbols,
  quickOpen,
  scrollback,
  // Phase 68 optional extra: the Machines section in Settings. Ten calls and
  // one subscription. Two of them start a process, and both are a button a
  // person presses. Nothing here opens a session on a machine.
  machines,
  notice,
  preview,
  // Phase 137 extra: the Catch Me Up page's two reads. Both read agent logs
  // through main and write only Tortie's own overview store. The page
  // feature-detects the object, so a build without it says one sentence.
  overview,
  // Phase 181. Two reads and nothing else. The renderer receives numbers,
  // timestamps and a state word; no credential and no identifier crosses.
  usage,
  logins,
  // Phase 243. Two calls into Tortie's own data directory, and the bytes that
  // cross are a PREVIOUS state of a file the person still has on disk.
  baselines,
  // Phase 316. Settings then Phone: the door's switch, the pairing window and
  // the phones. A person pressing a button in Tortie on this Mac; nothing a
  // phone sends ever arrives through it.
  pocket,
  // Phase 378. Shared Projects: Share and its Mac on the Mac that owns the
  // sessions; the link, the join and the shared sessions on the Mac that
  // joins. The link's keys and secret never cross it (build/p378/SPEC.md D20).
  sharing,
  // Phase 63 optional extra, widened by Phase 158: the arch view's reads plus
  // the seed, enrich and accept asks. Main owns every write under docs/arch,
  // and enrich is the one method that can start an agent, refused in main
  // unless the person confirmed that agent in Settings. The view
  // feature-detects the object, so a build without it says one sentence
  // instead of breaking.
  arch,
  // Phase 163 extra: the on demand diagnostics report. Two invokes open and
  // close one capture window, one reads this renderer's own memory in the
  // preload, and one writes a heap snapshot to a path a person chose.
  diagnostics,
  // Phase 46 optional extra: the SCM view's Runs section. Read only, and the
  // renderer feature-detects it, so a build without it simply has no section.
  actions,
  // Phase 35 optional extra: the log surface. Renderer error capture writes
  // over `append`, and the Settings Diagnostics section owns the other four.
  // Both renderers feature-detect it.
  log,
  // Phase 24 optional extra: the Settings row's one read. The update engine
  // and every dialog live in main. Phase 58 added the ring's four members on
  // the same object and the same typed bridge: the two failed-menu actions,
  // the one install action, and the push that animates the ring.
  updates: {
    state: () => invoke('updates:state'),
    restartNow: () => invoke('updates:restartNow'),
    whyFailed: () => invoke('updates:whyFailed'),
    repair: () => invoke('updates:repair'),
    onChanged: (cb) => on(EVT_UPDATES_CHANGED, cb)
  },
  pathForFile,
  meta: {
    platform: process.platform,
    versions: {
      electron: process.versions.electron ?? 'unknown',
      chrome: process.versions.chrome ?? 'unknown',
      node: process.versions.node ?? 'unknown'
    }
  },
  // Phase 8 optional extra (top-level, feature-detected): agent CLI probe.
  agentAvailability: () => invoke('agents:availability'),
  // Phase 10 optional extras: full-registry detection scan (Settings Agents
  // section; cached in main, re-scan drops the cache).
  agentsList: () => invoke('agents:list'),
  agentsRescan: () => invoke('agents:rescan'),
  // Phase 12.5 optional extra: the per-agent Shift+Enter table off the
  // registry. The terminal primes it at mount because the lookup happens
  // inside a keystroke handler and cannot await.
  agentMultilineKeys: () => invoke('agents:multilineKeys'),
  // Phase 8.2 optional extra: native context menus (DESIGN.md §3 — the
  // renderer's store prefers this over the DOM fallback).
  popupMenu: (input) => invoke('ui:popupMenu', input),
  // Phase 12.12 optional extra: the store tells main where the session
  // surface just moved, so the View-menu radios cannot go stale when the
  // header's inline toggle (not the menu) is what moved it.
  setSessionsPosition: (position) => invoke('ui:sessionsPosition', position),
  // Phase 129 required extra, the sibling of the line above: the store tells
  // main where the project tabs just moved, so the View-menu radios cannot go
  // stale when the titlebar's own button (not the menu) is what moved them.
  setProjectsPosition: (position) => invoke('ui:projectsPosition', position),
  // Phase 236 required extra, the third of the same family: the Redline view
  // tells main it is mounted, so the Edit menu's four redline rows are enabled
  // only while there is a view for them to reach.
  setRedlineMounted: (mounted) => invoke('ui:redlineMounted', mounted),
  // Phase 163 required extra: the Settings window's door to the diagnostics
  // report tab. Main forwards the Help menu's own action to the app window,
  // so the row in Settings and the menu row end in one place.
  showDiagnostics: () => invoke('ui:showDiagnostics'),
  // Phase 8.2 optional extras: first-quit toast flow (DESIGN.md §4 ⌘Q).
  onQuitRequested: (cb) => on(EVT_QUIT_REQUESTED, cb),
  quit: () => invoke('app:quit'),
  // Phase 357: the Restart on the notice that says the session list stopped
  // reading correctly. Main does nothing unless it posted that notice.
  relaunch: () => invoke('app:relaunch'),
  // Phase 6 optional extras (top-level, feature-detected): login item.
  getLoginItem: () => invoke('app:getLoginItem'),
  setLoginItem: (openAtLogin) => invoke('app:setLoginItem', openAtLogin),
  // Native app-menu actions (top-level, feature-detected by the shell).
  onMenuAction: (cb) => on(EVT_MENU_ACTION, cb),
  // Phase 13 optional extras: per-session activity facts that are not the
  // status (⌘J excerpt, last-output time) now that detection lives in main,
  // plus the self-inflicted-input notice that clears needs_input.
  onActivityChanged: (cb) => on(EVT_ACTIVITY_CHANGED, cb),
  noteTerminalInput: (sessionId) => invoke('activity:noteInput', sessionId),
  // Phase 10 (S13) optional extras: persisted settings + Settings window +
  // per-agent launch-flag catalogs, feature-detected by both renderers.
  settingsGet: () => invoke('settings:get'),
  settingsSet: (patch) => invoke('settings:set', patch),
  openSettings: (section) => invoke('settings:openWindow', section),
  agentFlagPresets: () => invoke('agents:flagPresets'),
  // Phase 269: the login shell's exported variable NAMES, for the Settings
  // window's shell-variable picker, scoped in Phase 275 because the shared list
  // has no agent. Names only — no value crosses this bridge, in either
  // direction, on either channel.
  envCandidateNames: (scope) => invoke('settings:envCandidates', scope),
  // Phase 275: what the last settings read dropped from those lists, so the
  // window can say it. Read only; it starts nothing and carries no value.
  envRejections: () => invoke('settings:envRejections'),
  // Phase 276: ask the login shell again, now. No argument, and the answer is
  // nothing at all — not a name, not a count, and certainly not a value. It
  // exists for the class the shell-config watch provably cannot see, being a
  // key a rc file SOURCES, one a vault hands over at shell start, or one a
  // plugin loads from a .env.
  envRefresh: () => invoke('settings:envRefresh'),
  onSettingsChanged: (cb) => on(EVT_SETTINGS_CHANGED, cb),
  // Phase 19 item 11 optional extra: the machine woke up. The terminal clears
  // its WebGL glyph atlas on this, because a texture atlas does not survive
  // the GPU process losing its context across a sleep. Nothing else
  // subscribes, and nothing is sent at any other time.
  onPowerResume: (cb) => on(EVT_POWER_RESUME, cb),
  // Phase 22 optional extra: the launch context snapshot read (see
  // ./context for why the comparison happens in the renderer).
  contextSnapshot,
  // Phase 51 optional extras: the `tortie` shim row in Settings and the
  // pending-open pull. Four invokes, no arguments, no event channel.
  ...shell
};

contextBridge.exposeInMainWorld('gmux', api);

// ---------------------------------------------------------------------------
// The scheme, before first paint (Phase 213).
//
// Main resolves the scheme in effect before it makes a window and hands it
// here as one argv switch (src/main/settings/chrome.ts, `schemeArgsNow`). The
// stamp below is what index.html's pre-paint rule and tokens.css's light
// block key on, so a light launch's first frame is the paper and not the
// graphite the inline literal used to paint. The dark scheme stamps NOTHING,
// which is what keeps a dark launch byte identical: no attribute, no rule.
//
// Measured in research 80 section 5: the preload runs with the document
// still loading and `document.documentElement` absent, so the stamp waits
// for readystatechange and still lands before the compositor's first paint,
// because the document is tiny. No inline script is needed, so the CSP is
// untouched.
// ---------------------------------------------------------------------------

function schemeFromArgv(argv: readonly string[]): 'light' | null {
  for (const arg of argv) {
    if (arg === '--gmux-scheme=light') return 'light';
  }
  return null;
}

/**
 * The two document members the stamp touches, named here because the
 * preload is compiled without the DOM library: it is a Node style script
 * that happens to run beside a document, and nothing else in it reads one.
 */
interface StampableDocument {
  documentElement: { setAttribute(name: string, value: string): void } | null;
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
}

function stampScheme(): void {
  const scheme = schemeFromArgv(process.argv);
  if (scheme === null) return;
  const doc = (globalThis as { document?: StampableDocument }).document;
  if (doc === undefined) return;
  const stamp = (): boolean => {
    const root = doc.documentElement;
    if (root === null) return false;
    root.setAttribute('data-scheme', scheme);
    return true;
  };
  if (stamp()) return;
  const onReady = (): void => {
    if (stamp()) doc.removeEventListener('readystatechange', onReady);
  };
  doc.addEventListener('readystatechange', onReady);
}

stampScheme();
