/**
 * S6 — New session modal (⌘T). w:480, top 20vh, scrim; Enter creates from
 * any field and from the agent board; Esc cancels. Total happy path:
 * ⌘T ↩ = two keys.
 *
 * Phase 10 (create-modal stream): the 3-option segmented control became a
 * grid over EVERY launchable registry agent (agents:list-driven when the
 * bridge has it, static registry mirror otherwise) + Shell last. The selected
 * agent's launch-flag presets render as Options toggles (danger-styled per
 * DESIGN-SPEC S6, pre-seeded from Settings launch defaults) whose tokens ride
 * CreateSessionInput.extraArgs into BOTH argv and resume_argv.
 *
 * Phase 15 replaced the disabled capture placeholder with the real thing: one
 * checkbox that runs the agent under SpecStory, drawn only when this machine
 * can honour it, remembered per agent, and captioned with where the transcript
 * actually goes.
 *
 * Phase 12.12 item 1: the picker itself is no longer written here. It is the
 * SHARED AgentGrid (./AgentGrid.tsx) — the same board §6.2's empty state
 * shows, in select mode. What this sheet keeps is what only it has: the name
 * field, the directory picker, the flag presets, and the one recovery the
 * empty state does not offer — a copyable install command for a missing CLI.
 * Per-agent status ("not installed", "early") is on the tiles now, so the row
 * under the grid stopped being a caption about whichever agent the pointer
 * touched last and became purely that recovery.
 *
 * PHASE 84 adds two things to the machine half of this sheet, and keeps one
 * thing exactly as it was.
 *
 *  - A machine Tortie has not signed in to in this run stays in the list and
 *    is drawn off with the reason in its own text, instead of being offered
 *    and then refused after a person has typed a name.
 *  - A machine gets a folder picker of its own, drawn by Tortie, because the
 *    panel macOS ships walks THIS Mac's disk and a folder chosen in it names
 *    nothing over there.
 *  - The sheet still resets to This Mac on every opening. The operator decided
 *    on 2026-08-18 that the last machine is NOT remembered per project, so one
 *    Cmd-T and one Return can never start a process on another computer.
 *
 * PHASE 90.2 adds one block under the Directory field, in ./CounterpartBlock.tsx.
 * Picking a machine asks that machine once where this project already is,
 * matched on the git remote, and fills the Directory field when exactly one
 * folder over there matches. When nothing over there matches, the block offers
 * to put the project on that machine, behind a confirm.
 *
 * TWO RULES THIS SHEET OWNS FOR THAT BLOCK.
 *
 *  - The fill never overwrites something a person typed. It lands only when
 *    the field is still empty at the moment the answer arrives.
 *  - Escape and the background are REFUSED while a copy is running on another
 *    machine, and that is the one moment in this sheet where closing is
 *    refused. Closing then would throw away the answer to a write that is
 *    happening on somebody's computer. The block draws one sentence saying so.
 *
 * PHASE 291.1. The name field takes the keyboard when the sheet opens and
 * leaves the document with it, so a decline left the keyboard on `body`. A
 * decline now gives it back where it was when the sheet opened
 * (./layer-keyboard.ts); Create gives nothing and lands where it did.
 */

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { AgentGrid } from './AgentGrid';
import type { LaunchableAgentKind } from '@shared/types';
import type { MachineRowView, RemoteProjectFindResult } from '@shared/ipc';
import { CounterpartBlock } from './CounterpartBlock';
import { setCreateSheetCopyRunning } from './create-copy-running';
import {
  captureNotOnMachine,
  CREATE_DIR_HINT,
  CREATE_HONESTY_LINES,
  createDirLabel,
  createDirPlaceholder
} from '../machines/create-sheet';
import { DIR_PICKER_OPEN } from '../machines/dir-picker';
import {
  agentNotOnMachineTitle,
  askMachineAgainLabel
} from '../machines/machine-agents';
import {
  MACHINE_FIELD_LABEL,
  MACHINE_NOT_SIGNED_IN_HINT,
  machineNotSignedInOption,
  THIS_MAC
} from '../machines/machine-choice';
import { addRemoteRefusal, createInRemoteProject } from '../machines/project-tab';
import { RemoteDirPicker } from './RemoteDirPicker';
import {
  sameTarget,
  targetOfProject,
  targetOfSession
} from '@shared/workspace-target';
import {
  captureDefaultFor,
  presetArgvTokens,
  type AgentFlagCatalogView,
  type AgentFlagPresetView,
  type GmuxSettings
} from '@shared/settings';
import {
  agentBlockedReason,
  agentShortLabel,
  buildAgentOptions,
  defaultAgentChoice,
  INSTALL_NOTE_LINE,
  installReadIsStale,
  installSourceSentence,
  noInstallCommandLine,
  resetAgentAvailabilityCache,
  STALE_INSTALL_LINE,
  useAgentAvailability,
  type AgentInstallDisplay,
  type AgentPickerOption
} from '../state/agents';
// PHASE 109. The agent board on a machine tab reads that machine's own
// answer, held in the machines slice, and this Mac's scan stops deciding
// which tiles are selectable there.
import { machineAgentsFor, machineLabelFor } from '../state/machines-slice';
import { useSettingsStore } from '../settings/settings-store';
import { captureAvailableFor, useSpecStoryStatus } from '../state/specstory';
import { errorPayload, errorText, nextOrdinal, useApp } from '../state/store';
import { modalKeyDown } from './focus-trap';
import { createKeyboard } from './layer-keyboard';
import { Codicon } from '../icons';
import './create-session-modal.css';

// ---------------------------------------------------------------------------
// PHASE 84, item 8. A machine that is in the list and cannot hold a session
// ---------------------------------------------------------------------------

/**
 * True when at least one machine in the list cannot hold a session yet.
 *
 * `ready` is main's answer to exactly the condition a remote create tests. It
 * is optional on the row and absent reads as false, which is what a row
 * composed before the field existed knew about itself.
 */
export function anyMachineNotReady(rows: readonly MachineRowView[]): boolean {
  return rows.some((row) => row.ready !== true);
}

/**
 * The machine options, drawn.
 *
 * A machine Tortie has not signed in to in this run stays in the list and is
 * drawn off, with the reason in its own text. It used to be offered like any
 * other, and a person picked it, typed a name, pressed Create and read a
 * refusal that sent them back to the screen they had just come from. Removing
 * the option instead would fix the refusal by teaching nothing, which is the
 * rule the saved output item and the review item already follow.
 *
 * Exported so the option text and the disabled state are read in a test. The
 * environment there is node, so the test reads static markup.
 */
export function MachineOptions({
  rows
}: {
  rows: readonly MachineRowView[];
}): React.JSX.Element {
  return (
    <>
      {rows.map((row) => (
        <option key={row.id} value={row.id} disabled={row.ready !== true}>
          {row.ready === true ? row.label : machineNotSignedInOption(row.label)}
        </option>
      ))}
    </>
  );
}

// ---------------------------------------------------------------------------
// PHASE 91. Capture, on screen even when this create cannot be captured
// ---------------------------------------------------------------------------

/**
 * The Capture row, drawn.
 *
 * Two questions decide what a person sees, and the caller answers both. The
 * row is on screen when this Mac could capture this agent at all. It is usable
 * only when this create may actually be captured, which is the same question
 * plus "no machine was chosen".
 *
 * A row that vanished when a machine was picked taught nothing, which is the
 * defect this phase removes. It is drawn off with its reason instead, which is
 * the rule {@link MachineOptions} above already follows.
 *
 * Exported so a test can read the disabled state and the caption. The
 * environment there is node, so the test reads static markup.
 */
export function CaptureField(props: {
  /** True when the checkbox works and this create may be captured. */
  offered: boolean;
  /** The person's answer. Ignored when `offered` is false. */
  checked: boolean;
  /** One sentence under the row. */
  caption: string;
  onChange?: (on: boolean) => void;
}): React.JSX.Element {
  const { offered, checked, caption, onChange } = props;
  return (
    <div className="field">
      <span className="field-label" id="capture-label">
        Capture
      </span>
      <label className={`preset-row${offered ? '' : ' off'}`}>
        <input
          type="checkbox"
          className="preset-check"
          checked={offered ? checked : false}
          disabled={!offered}
          aria-describedby="capture-caption"
          onChange={() => onChange?.(!checked)}
        />
        <span className="preset-label">
          Save this session&rsquo;s history with SpecStory
        </span>
      </label>
      <p className="field-caption" id="capture-caption">
        {caption}
      </p>
    </div>
  );
}

/**
 * Two DIFFERENT presets sharing the same leading token are alternative
 * values of one value-taking flag (--sandbox workspace-write vs
 * danger-full-access): checking one must uncheck the other, or the argv
 * carries contradictions.
 */
function presetsConflict(
  a: AgentFlagPresetView,
  b: AgentFlagPresetView
): boolean {
  if (a.flag === b.flag) return false;
  return a.flag.split(' ')[0] === b.flag.split(' ')[0];
}

// ---------------------------------------------------------------------------
// PHASE 48 — the two states a create can land in, drawn in full
// ---------------------------------------------------------------------------

/**
 * State A. Nothing named like this agent exists anywhere Tortie looked.
 *
 * `message` is main's own sentence, which names every candidate binary that
 * was tried. It is drawn verbatim; the renderer adds the heading and the one
 * action.
 */
interface AgentAbsent {
  agentId: string;
  message: string;
}

/**
 * State B. The file exists, it is a script, and the interpreter its first
 * line names is not on the PATH the pane would get.
 *
 * WHERE THE TWO FIELDS COME FROM. `AGENT_INTERPRETER_MISSING` carries its
 * `detail` as two lines. The first is the absolute path of the file, which is
 * what every other AGENT_* code puts there. The second is the interpreter's
 * name, and it is there because the two ways forward have to name the program
 * the person is being asked to install or reveal, and a renderer must never
 * read a fact out of a prose sentence.
 */
export interface InterpreterMissing {
  binPath: string;
  interpreter: string;
  message: string;
}

/** Read the two lines described above. Returns null for anything else. */
function readInterpreterDetail(
  detail: string | undefined,
  message: string
): InterpreterMissing | null {
  const [binPath, interpreter] = (detail ?? '').split('\n');
  if (binPath === undefined || binPath.length === 0) return null;
  if (interpreter === undefined || interpreter.length === 0) return null;
  return { binPath, interpreter, message };
}

/** The last segment of an absolute path, e.g. "claude". */
function binName(path: string): string {
  return path.slice(path.lastIndexOf('/') + 1);
}

/**
 * PHASE 49. The source line under a shown install command: where the command
 * was read from and when, with an anchor that opens the provider's page in
 * the browser (trusted-window denies the navigation and hands the https URL
 * to the system). When the read date is more than 180 days old, one more
 * line says so, so the user is never holding a stale string with no way to
 * tell. Exported pure so the unit tests can pin the 179/181 day boundary.
 */
export function InstallSourceLines({
  install,
  nowMs = Date.now()
}: {
  install: AgentInstallDisplay;
  nowMs?: number;
}): React.JSX.Element {
  return (
    <>
      <p className="launch-block-body">
        {installSourceSentence(install.readOn)}{' '}
        <a className="install-page-link" href={install.docUrl}>
          Open that page
        </a>
      </p>
      {installReadIsStale(install.readOn, nowMs) ? (
        <p className="launch-block-body">{STALE_INSTALL_LINE}</p>
      ) : null}
    </>
  );
}

/**
 * PHASE 49. State B's two ways forward. Way 1 branches on what the provider
 * itself recommends: when the canonical route exists and is NOT a package
 * manager, it names that route and hands the command over, because that
 * version does not go through the interpreter that just failed. When the
 * canonical route IS a package manager (gemini), the Phase 48 sentence
 * stays, because recommending the canonical npm route would hand the person
 * the shape that just failed. Exported pure so the branch is unit-testable.
 */
export function BlockedWays({
  blocked,
  label,
  install,
  nowMs,
  onCopy
}: {
  blocked: InterpreterMissing;
  label: string;
  install: AgentInstallDisplay | null;
  nowMs?: number;
  onCopy: (command: string) => void;
}): React.JSX.Element {
  return (
    <ol className="launch-block-ways">
      {install !== null && !install.canonicalIsPackageManager ? (
        <li>
          Install {label} the way its provider recommends. That version does
          not need {blocked.interpreter}.
          <div className="agent-missing">
            <code className="agent-missing-cmd">{install.command}</code>
            <button
              type="button"
              className="icon-btn agent-missing-copy"
              aria-label={`Copy install command for ${label}`}
              title="Copy install command"
              onClick={() => onCopy(install.command)}
            >
              <Codicon name="copy" size="sm" />
            </button>
          </div>
          <InstallSourceLines
            install={install}
            {...(nowMs !== undefined ? { nowMs } : {})}
          />
        </li>
      ) : (
        <li>
          Install {binName(blocked.binPath)} another way, one that does not
          need {blocked.interpreter}.
        </li>
      )}
      <li>
        Make {blocked.interpreter} visible to Tortie. Add its directory to
        your login shell&rsquo;s startup file, then quit Tortie and open it
        again.
      </li>
    </ol>
  );
}

// ---------------------------------------------------------------------------
// PHASE 109 — the create was refused because that MACHINE does not have the
// agent (AGENT_NOT_ON_MACHINE). It used to arrive as a one line generic error,
// because the code was INVALID_INPUT and only "working directory" routed to a
// block. It draws as a launch block now, like the two Phase 48 states above.
// ---------------------------------------------------------------------------

/**
 * The refusal, as `submit` keeps it. The machine id and label are pinned at
 * refusal time, because the sheet's Machine field can move while the block is
 * on screen and the block's button must ask the machine the refusal is about.
 */
interface AgentNotOnMachine {
  agentId: string;
  /** Main's own sentence, which names the label and the folder count. */
  message: string;
  machineId: string;
  machineLabel: string;
}

/**
 * The block's one action. NEVER `Try again`: `tryAgain` above rescans THIS
 * Mac, and this refusal is about another machine. It asks that machine again
 * over the one channel, with `fresh: true`, and then retries the create. The
 * ask is not awaited, because the create path resolves the binary on that
 * machine for itself; the fresh scan only refreshes the tiles.
 *
 * Exported pure so a test can prove the action asks the machine and not this
 * Mac.
 */
export function askMachineAgainAction(
  machineId: string,
  resubmit: () => void
): () => void {
  return () => {
    void window.gmux?.machines?.agents?.(machineId, true)?.catch(() => undefined);
    resubmit();
  };
}

/**
 * The block, drawn. Heading, main's sentence, one action, and deliberately NO
 * install command anywhere: the command Tortie holds was read for this Mac,
 * and offering it as a claim about another machine would be a lie about a
 * disk this sheet cannot see.
 *
 * Exported so the test reads it as static markup, the {@link CaptureField}
 * precedent.
 */
export function AgentNotOnMachineBlock({
  agentLabel,
  refusal,
  busy,
  onAskAgain
}: {
  agentLabel: string;
  refusal: AgentNotOnMachine;
  busy: boolean;
  onAskAgain: () => void;
}): React.JSX.Element {
  return (
    <div className="launch-block" role="alert">
      <h3 className="launch-block-title">
        {agentNotOnMachineTitle(agentLabel, refusal.machineLabel)}
      </h3>
      <p className="launch-block-body">{refusal.message}</p>
      <div className="launch-block-actions">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={busy}
          onClick={onAskAgain}
        >
          {askMachineAgainLabel(refusal.machineLabel)}
        </button>
      </div>
    </div>
  );
}

/**
 * Settings → Launch defaults for one agent, filtered to the presets the
 * modal actually offers (verified). Danger defaults pre-check too — the
 * warning styling still renders (S6).
 */
export function seededFlags(
  agent: string,
  settings: Pick<GmuxSettings, 'launchDefaults'>,
  presets: readonly AgentFlagPresetView[]
): readonly string[] {
  const enabled =
    (settings.launchDefaults as Record<string, string[] | undefined>)[
      agent
    ] ?? [];
  if (enabled.length === 0) return [];
  const offered = new Set(presets.map((p) => p.flag));
  return enabled.filter((f) => offered.has(f));
}

/**
 * The presets that are ON, in preset order.
 *
 * PHASE 86. This is the ONE expression behind both the collapsed Options
 * summary's count and the argv the create actually sends. A flag can never be
 * seeded on, hidden by the collapse and left out of the count, because the
 * count and the argv read the same list. Exported for the unit test.
 */
export function activePresets(
  presets: readonly AgentFlagPresetView[],
  checkedFlags: readonly string[]
): readonly AgentFlagPresetView[] {
  return presets.filter((p) => checkedFlags.includes(p.flag));
}

/**
 * What the collapsed Options summary says. The number is always drawn,
 * including zero, so a summary that reads a number means that number.
 */
export function optionsSummaryText(activeCount: number): string {
  return `Options, ${activeCount} on`;
}

/**
 * Said once, on the summary, when one of the flags that is on widens what the
 * agent may do. The rows themselves keep the warning glyph they already had.
 */
export const OPTIONS_DANGER_SENTENCE =
  'One of the options that is on changes what the agent is allowed to do.';

/**
 * PHASE 261. Whether the prefilled session name should be selected right now.
 *
 * Exported pure so a test can prove the rule without a DOM: this tree's vitest
 * environment is `node`.
 *
 * `domValue === name` is the whole fix. It is not a tidiness check — it IS the
 * question "has React committed the prefilled name yet", asked of the DOM
 * rather than assumed by a frame callback. The open effect sets the name in a
 * passive effect, so the commit that turns `open` true still carries the
 * PREVIOUS value in the DOM; a `requestAnimationFrame` scheduled from that
 * effect could fire on either side of the second commit, which is the race
 * Phase 86 measured (6 of 6 selected unloaded, 1 of 3 losing at load average
 * 13.5, reading 0 of 262 frames selected and settling at caret 8).
 *
 * `touched` is what stops a re-select after the person types. An empty name is
 * refused because there is nothing to select and `select()` on an empty input
 * would still move the caret.
 */
export function shouldSelectName(
  open: boolean,
  touched: boolean,
  domValue: string,
  name: string
): boolean {
  return open && !touched && name !== '' && domValue === name;
}

export function CreateSessionModal(): React.JSX.Element | null {
  const open = useApp((s) => s.createOpen);
  const setOpen = useApp((s) => s.setCreateOpen);
  const projects = useApp((s) => s.projects);
  const activeProjectId = useApp((s) => s.activeProjectId);
  const sessions = useApp((s) => s.sessions);
  const createSession = useApp((s) => s.createSession);

  const project = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  // PHASE 90.3. The PAIR, so the `<agent>-<n>` name this sheet suggests counts
  // the sessions in THIS tab rather than in two tabs that share a folder path
  // on two computers.
  const projectSessions = useMemo(() => {
    if (project === null) return [];
    const target = targetOfProject(project);
    return sessions.filter((x) => sameTarget(targetOfSession(x), target));
  }, [sessions, project]);

  const avail = useAgentAvailability();
  // One settings truth across windows: persisted settings (default agent +
  // launch defaults), flag catalogs, and the agents:list scan all come from
  // the shared store (src/renderer/settings/settings-store.ts).
  const initSettings = useSettingsStore((s) => s.init);
  const ensureScan = useSettingsStore((s) => s.ensureScan);
  const settings = useSettingsStore((s) => s.settings);
  const catalogs = useSettingsStore((s) => s.catalogs);
  const scan = useSettingsStore((s) => s.scan);
  const updateSettings = useSettingsStore((s) => s.update);
  // Phase 48. `Try again` asks main to look again, so the tile that said
  // "not installed" can stop saying it.
  const rescanAgents = useSettingsStore((s) => s.rescan);
  useEffect(() => {
    initSettings();
  }, [initSettings]);
  // Phase 164. This sheet is mounted for the life of the window and opens on
  // ⌘T, so the OPEN is the demand for the scan, not the mount. A no-op once
  // the scan has landed.
  useEffect(() => {
    if (open) ensureScan();
  }, [open, ensureScan]);
  const [agent, setAgent] = useState<LaunchableAgentKind>('claude');
  /**
   * PHASE 70. The machine this session will be created on. `'local'` is this
   * Mac, and it is what every create before this release did.
   */
  const [machineId, setMachineId] = useState('local');
  // PHASE 109. What the SHEET'S chosen machine said about its agents, or null
  // for this Mac. It follows the sheet's own Machine field rather than the
  // tab, because the two can differ on a local tab with the field open.
  const machineAgents = useApp((s) => s.machineAgents);
  const machineStates = useApp((s) => s.machineStates);
  const sheetMachineView = useMemo(
    () => machineAgentsFor(machineAgents, machineId),
    [machineAgents, machineId]
  );
  const options = useMemo(
    () => buildAgentOptions(scan, avail, sheetMachineView),
    [scan, avail, sheetMachineView]
  );
  /**
   * The machines a person may choose, being the confirmed ones and no others.
   *
   * It is read once per opening of the sheet from the channel Settings already
   * uses, so this phase adds no channel of its own. An empty list is the
   * ordinary case, and the choice is then not drawn at all: a control with one
   * option answers no question.
   */
  const [machines, setMachines] = useState<MachineRowView[]>([]);
  const [name, setName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [cwd, setCwd] = useState('');
  const [dirError, setDirError] = useState<string | null>(null);
  /**
   * PHASE 84. Whether the folder picker for the chosen machine is open.
   *
   * It is an inline panel under the Directory field rather than a second
   * dialog, so there is one Escape to press and one focus trap to be inside.
   */
  const [pickerOpen, setPickerOpen] = useState(false);
  /**
   * PHASE 90.2, item 2. What the chosen machine said about this project.
   *
   * Null means Tortie has not asked, which is the state on every opening and
   * for This Mac. It is never remembered across a machine change, because an
   * answer belongs to the machine it came from.
   */
  const [counterpart, setCounterpart] =
    useState<RemoteProjectFindResult | null>(null);
  /** True while that one question is in flight. */
  const [counterpartLooking, setCounterpartLooking] = useState(false);
  /**
   * PHASE 90.2, item 3. True while a copy is running on the chosen machine.
   *
   * It is the one state in this sheet that refuses Escape and the background,
   * and it refuses them because closing would throw away the answer to a write
   * that is happening on somebody's computer. The block says so on screen.
   */
  const [cloneBusy, setCloneBusy] = useState(false);
  /**
   * PHASE 90.2 fix round. Hand the same answer to App.tsx's Escape ladder.
   *
   * The two guards below, on the scrim and on the dialog's own key handler, are
   * not enough on their own. The ladder is a capture-phase listener on `window`
   * and it calls `stopPropagation`, so it sees Escape first and the dialog
   * never sees it at all. The ladder reads
   * `escapeMayCloseCreateSheet` from `./create-copy-running.ts`, and this is
   * what keeps that answer equal to the state on screen. It goes false when the
   * sheet unmounts, so nothing is refused once there is no sheet.
   */
  useEffect(() => {
    setCreateSheetCopyRunning(cloneBusy);
    return () => {
      setCreateSheetCopyRunning(false);
    };
  }, [cloneBusy]);
  const [genericError, setGenericError] = useState<string | null>(null);
  // Agent whose binary create-time resolution POSITIVELY reported missing
  // (AGENT_NOT_FOUND) — pins the caption row, because the boot-time scan can
  // be stale (e.g. CLI uninstalled since). Phase 48 widened it from an id to
  // the id plus main's own sentence, so the sheet can draw the whole state.
  const [absent, setAbsent] = useState<AgentAbsent | null>(null);
  // PHASE 48. The create was refused before the launch because the resolved
  // file is a script whose interpreter is not reachable. Null on every other
  // outcome. PHASE 49 pinned the refused agent's id onto it: the block's
  // provider-route branch reads that agent's install row, and the selection
  // can move after the refusal is on screen.
  const [blocked, setBlocked] = useState<
    (InterpreterMissing & { agentId: string }) | null
  >(null);
  // PHASE 109. The create was refused because the chosen MACHINE does not
  // have the agent. Null on every other outcome, and on every create on this
  // Mac, whose refusal is `absent` above.
  const [notOnMachine, setNotOnMachine] = useState<AgentNotOnMachine | null>(
    null
  );
  // Last disabled chip the user hovered/focused — drives the caption row.
  const [hintAgent, setHintAgent] = useState<string | null>(null);
  // Per-agent checked preset flags for THIS modal opening; agents absent from
  // the map show their Settings launch defaults (per-session, never written
  // back to Settings).
  const [flagSel, setFlagSel] = useState<Record<string, readonly string[]>>(
    {}
  );
  const [creating, setCreating] = useState(false);
  /**
   * PHASE 86. Whether the Options block is expanded, for this opening of the
   * sheet only.
   *
   * It starts closed every time and it remembers nothing across openings,
   * which is the whole point: the sheet is the same height on every ⌘T, and
   * that height no longer depends on how many presets the selected agent
   * happens to have. It never auto expands either, not even when a flag is
   * already on, because auto expanding would put the variable height back.
   * The summary carries the count instead, and the count is drawn even when
   * it is zero.
   */
  const [optionsOpen, setOptionsOpen] = useState(false);
  /**
   * SpecStory capture for THIS session. null = the user has not touched the
   * switch, so the per-agent sticky default answers — which is what makes
   * changing agent mid-sheet pick up that agent's remembered choice instead
   * of carrying the previous agent's over.
   */
  const [captureChoice, setCaptureChoice] = useState<boolean | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  /**
   * True once the person has chosen an agent on the board themselves.
   *
   * A ref rather than state, because nothing renders from it and a render is
   * exactly what it must not cause. It gates the settle hop below.
   */
  const agentPickedByUser = useRef(false);
  /**
   * PHASE 90.2. The machine the newest lookup was started for.
   *
   * A late answer for a machine that is no longer chosen is dropped, which is
   * the same rule Phase 90.1 put on the four sidebar stores. It is a ref
   * rather than state because nothing renders from it.
   */
  const counterpartFor = useRef<string>('local');
  const toast = useApp((s) => s.toast);
  const specstory = useSpecStoryStatus(open);

  // Reset on open; prefill name `<agent>-<n>` and cwd = project root.
  // Default agent: Settings default → claude → first installed → shell.
  useEffect(() => {
    if (!open) return;
    const initial = defaultAgentChoice(options, settings.defaultAgent);
    setAgent(initial);
    // Phase 70. Every opening of the sheet starts on this Mac. A remembered
    // machine would mean a person who created one remote session two days ago
    // presses ⌘T ↩ and starts a process on another computer.
    //
    // PHASE 90.3 GAVE THAT ONE EXCEPTION, and it is not a memory. A tab whose
    // files are on a machine is a tab where every session belongs on that
    // machine, so the sheet opens on the tab's own machine and cannot be moved
    // off it. Nothing is remembered from one opening to the next; the value is
    // read from the tab that is on screen.
    setMachineId(project?.machineId ?? 'local');
    setNameTouched(false);
    setName(`${initial}-${nextOrdinal(projectSessions, initial)}`);
    setCwd(project?.path ?? '');
    setDirError(null);
    setPickerOpen(false);
    setCounterpart(null);
    setCounterpartLooking(false);
    setCloneBusy(false);
    setGenericError(null);
    setAbsent(null);
    setBlocked(null);
    setNotOnMachine(null);
    setHintAgent(null);
    setFlagSel({});
    setOptionsOpen(false);
    setCaptureChoice(null);
    setCreating(false);
    // A new opening of the sheet has no choice behind it yet, so the first
    // settle is allowed to hop again.
    agentPickedByUser.current = false;
    // PHASE 261. The prefilled name is selected by the layout effect below and
    // NOT from here. A `requestAnimationFrame` scheduled from this passive
    // effect races React's commit of the `setName` two lines above it: when the
    // frame wins, `select()` runs against the DOM's previous value and the
    // prefill is never selected. Do not put a frame callback back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /**
   * PHASE 261. Select the prefilled name, in the commit that carries it.
   *
   * A LAYOUT effect, so it runs after React has mutated the DOM and before the
   * browser paints: on the commit that first carries the prefill the guard is
   * true and the selection is in place in the same frame the value appears, so
   * no painted frame can show the prefilled name unselected. On the earlier
   * commit — the one where `open` turned true — the input still holds the
   * previous value, the guard is false, and nothing is selected against the
   * wrong text.
   *
   * There is no `once` ref, deliberately. The guard is about the VALUE, so a
   * reopen that computes the same name finds the stale DOM already equal and
   * selects on the first commit, which is equally correct. The Phase 48 settle
   * hop rewrites the name while it is untouched and re-selects, which is right
   * for the same reason ⌘T selects at all.
   */
  useLayoutEffect(() => {
    const el = nameRef.current;
    if (el === null) return;
    if (!shouldSelectName(open, nameTouched, el.value, name)) return;
    el.select();
  }, [open, nameTouched, name]);

  // If detection settles AFTER open and the selected agent turned out to be
  // missing, hop to the best installed one.
  //
  // THE HOP IS FOR THE FIRST SETTLE AND FOR NOTHING ELSE (Phase 48 fix round).
  // `Try again` asks main to rescan, the rescan republishes the same answer,
  // this effect ran again, and the selection moved to shell while the block
  // above still read "Claude Code is not installed" beside a button still
  // labelled "Try again". The name field became shell-1 and the next click
  // created a shell session. A verifier drove it live and the third click
  // produced a session named shell-1.
  //
  // Two guards, and each one alone would have been enough. A person who picked
  // the agent keeps it, because a sheet must not silently launch something
  // other than what its board shows as selected. And a refusal that is on
  // screen freezes the selection, because that block is about THIS agent and
  // its buttons act on THIS agent.
  useEffect(() => {
    if (!open) return;
    if (agentPickedByUser.current) return;
    // Phase 109 added the third refusal to this freeze: the machine block's
    // button acts on THIS agent, so the selection may not move under it.
    if (absent !== null || blocked !== null || notOnMachine !== null) return;
    const current = options.find((o) => o.id === agent);
    if (current !== undefined && current.installed) return;
    setAgent(defaultAgentChoice(options, settings.defaultAgent));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, options, absent, blocked, notOnMachine]);

  // Re-prefill the name when the agent changes and the user hasn't typed.
  useEffect(() => {
    if (!open || nameTouched) return;
    setName(`${agent}-${nextOrdinal(projectSessions, agent)}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agent]);

  // If the modal opened before projects finished loading, backfill the
  // directory once the project is known.
  //
  // PHASE 70: not while a machine is chosen. The empty field is deliberate
  // there, and this would refill it with a path that exists on this Mac and
  // means nothing on the other machine.
  useEffect(() => {
    // PHASE 90.3. The project's own machine rather than the literal 'local'.
    // In a tab whose files are on a machine, the project's folder IS a folder
    // on that machine, so it is the right default for the field.
    if (
      open &&
      machineId === (project?.machineId ?? 'local') &&
      cwd.length === 0 &&
      project
    ) {
      setCwd(project.path);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, project, machineId]);

  /**
   * PHASE 70. Read the machines once per opening, from the channel Settings
   * already uses. It starts nothing: `machines:rows` reads memory in main and
   * the sealed record, and it spawns no process.
   *
   * Only confirmed rows are offered. An unconfirmed row would refuse in main
   * anyway, and offering a choice that cannot be taken spends the person a
   * name and a click to find that out.
   */
  useEffect(() => {
    if (!open) return undefined;
    const api = window.gmux?.machines;
    if (api === undefined) {
      setMachines([]);
      return undefined;
    }
    let cancelled = false;
    void api.rows().then(
      (result) => {
        if (!cancelled) setMachines(result.rows.filter((row) => row.usable));
      },
      () => {
        // A build with no machines file, or a read that failed. The choice is
        // then not drawn, which is the same sheet as before this release.
        if (!cancelled) setMachines([]);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open || !project) return null;

  // Only VERIFIED presets are offered as toggles (flags seen in the installed
  // CLI's --help — src/main/agents/flags.ts provenance discipline).
  const catalog = (
    catalogs as Record<string, AgentFlagCatalogView | undefined>
  )[agent];
  const presets = catalog?.presets.filter((p) => p.verified) ?? [];
  const checkedFlags = flagSel[agent] ?? seededFlags(agent, settings, presets);
  // PHASE 86. The one list the summary counts and the create sends.
  const active = activePresets(presets, checkedFlags);
  const anyDanger = active.some((p) => p.danger);
  const selectedOption = options.find((o) => o.id === agent);

  // PHASE 70. The machine this create will run on, or null for this Mac. A
  // chosen id that is no longer in the list reads as this Mac, which is the
  // safe direction: it starts nothing anywhere else.
  const machine =
    machineId === 'local'
      ? null
      : (machines.find((row) => row.id === machineId) ?? null);
  const remote = machine !== null;
  // PHASE 109. The label the board's sentences name. `machine` is null when
  // the tab names a machine that is not in the usable list, so the fallback
  // reads the states list and then the id, which is the machineLabelFor rule.
  const sheetMachineLabel =
    machine?.label ?? machineLabelFor(machineStates, machineId);

  // PHASE 90.3. The tab's own machine, and whether this sheet may move off it.
  //
  // A tab is either on this Mac or on one machine, for the whole life of the
  // tab. So in a remote tab the Machine field shows that machine and is off.
  // The Directory field stays editable, because a session may run in a
  // subfolder of the project over there.
  const tabMachineId = project.machineId ?? 'local';
  const tabIsRemote = tabMachineId !== 'local';
  // The tab names a machine that is not in the usable list, which is a machine
  // a person removed or has not signed in to in this run. The create is refused
  // rather than quietly falling back to this Mac, because falling back would
  // start a process HERE in a folder path that names a folder over there.
  const tabMachineUnusable = tabIsRemote && machine === null;

  // PHASE 90.2, item 2. The lookup is offered only for a project whose files
  // are on this Mac. `project.machineId` is undefined or 'local' for every
  // project in every build so far, and a project that is already on another
  // machine has no local git config for Tortie to read.
  const projectIsHere =
    project.machineId === undefined || project.machineId === 'local';
  const counterpartOffered = remote && projectIsHere;

  /**
   * PHASE 90.2, item 2. Fill the Directory field, but never over something a
   * person typed.
   *
   * The sheet clears the field on every machine change, so the ordinary path
   * fills it. A person who typed a path while the question was in flight keeps
   * what they typed, because a field that changes under a cursor is worse than
   * a field a person has to fill twice.
   */
  const fillDirectoryIfEmpty = (path: string): void => {
    setCwd((current) => (current.trim().length === 0 ? path : current));
  };

  /**
   * PHASE 90.2, item 2. Ask one machine where this project already is.
   *
   * It runs on the machine choice changing and on nothing else. It does not
   * run on every keystroke, it does not run when the sheet opens, and it never
   * runs for This Mac. One gesture is one question.
   *
   * A bridge that does not answer at all leaves the block drawing nothing.
   * Main answers every state it knows about as an outcome with its own
   * sentences, including the machine not answering, so there is no sentence
   * written on this side for a bridge that broke, and inventing one here would
   * put a claim on screen that nothing proved.
   */
  const startCounterpartLookup = (nextMachineId: string): void => {
    counterpartFor.current = nextMachineId;
    setCounterpart(null);
    setCounterpartLooking(false);
    if (nextMachineId === 'local' || !projectIsHere) return;
    const api = window.gmux?.machines;
    if (api?.findProject === undefined) return;
    setCounterpartLooking(true);
    void api.findProject({ machineId: nextMachineId, localPath: project.path }).then(
      (answer) => {
        if (counterpartFor.current !== nextMachineId) return;
        setCounterpartLooking(false);
        setCounterpart(answer);
        const only = answer.outcome === 'found' ? answer.matches[0] : undefined;
        if (only !== undefined) fillDirectoryIfEmpty(only.path);
      },
      () => {
        if (counterpartFor.current !== nextMachineId) return;
        setCounterpartLooking(false);
      }
    );
  };

  // SpecStory capture (Phase 15). Offered only where it would actually work:
  // a resolved binary AND a provider for this agent (shells never).
  //
  // PHASE 91. Two questions, and they used to be one.
  //  - `captureSupported` asks whether this Mac could capture this agent at
  //    all. It decides whether the row is on screen.
  //  - `captureOffered` asks whether this create may actually be captured. It
  //    decides whether the checkbox works and whether submit sends the field.
  //
  // Capture runs the agent under the SpecStory program ON THIS MAC and writes
  // the transcript to a folder here, and neither is true of a session on
  // another machine. Before this phase the row simply disappeared for one, and
  // a person could read that as capture they had turned off, as capture that
  // did not apply, or as capture that silently worked. The row now stays and
  // is drawn off, with the reason under it.
  const captureSupported = captureAvailableFor(specstory, agent);
  const captureOffered = captureSupported && !remote;
  const capture =
    captureChoice ?? captureDefaultFor(settings, agent);
  const setCapture = (on: boolean): void => setCaptureChoice(on);
  // Where the transcript goes, in the two states that differ. Signed out says
  // only what IS true — no "sign in to also…" pitch in a create sheet.
  const captureCaption = specstory?.auth.signedIn === true
    ? specstory.auth.email !== null
      ? `Saved under .specstory/history and synced to SpecStory Cloud as ${specstory.auth.email}.`
      : 'Saved under .specstory/history and synced to SpecStory Cloud.'
    : 'Saved in this folder under .specstory/history.';

  const togglePreset = (preset: AgentFlagPresetView): void => {
    const isOn = checkedFlags.includes(preset.flag);
    let next: string[];
    if (isOn) {
      next = checkedFlags.filter((f) => f !== preset.flag);
    } else {
      // Checking one value of a value-taking flag unchecks its rivals
      // (--sandbox workspace-write vs --sandbox danger-full-access).
      next = checkedFlags.filter((f) => {
        const rival = presets.find((p) => p.flag === f);
        return rival === undefined || !presetsConflict(rival, preset);
      });
      next.push(preset.flag);
    }
    setFlagSel({ ...flagSel, [agent]: next });
  };

  const selectAgent = (opt: AgentPickerOption): void => {
    if (!opt.installed) {
      setHintAgent(opt.id);
      return;
    }
    // Phase 23 fix round. A configured agent the gate will refuse cannot be
    // checked, for the same reason a missing one cannot: the create would fail
    // and the person would have spent a name and a click finding out. The
    // reason goes in the caption row under the board, which is where this
    // sheet already puts recovery copy.
    const blocked = agentBlockedReason(opt);
    if (blocked !== null) {
      setHintAgent(opt.id);
      return;
    }
    agentPickedByUser.current = true;
    setAgent(opt.id);
  };

  /**
   * @param startAnyway PHASE 48. Set by `Start it anyway` and by nothing
   *                    else. It sends the same argv the preflight refused,
   *                    because the check reads a shebang and can be wrong
   *                    about a wrapper that re-execs through something Tortie
   *                    cannot see. The person gets the last word.
   */
  const submit = (startAnyway = false): void => {
    if (creating) return;
    // PHASE 90.3. A tab on a machine Tortie is not connected to starts nothing.
    // The caption under the Machine field already says why, and the button is
    // off, so this is the keyboard path saying the same thing.
    if (tabMachineUnusable) return;
    const trimmed = name.trim();
    if (trimmed.length === 0) {
      setGenericError('Give the session a name.');
      nameRef.current?.focus();
      return;
    }
    setCreating(true);
    setDirError(null);
    setGenericError(null);
    setAbsent(null);
    setBlocked(null);
    setNotOnMachine(null);
    const extraArgs = activePresets(presets, checkedFlags).flatMap((p) =>
      presetArgvTokens(p.flag)
    );
    // Remember the capture answer per agent, but only when this sheet could
    // actually ask the question and the user actually answered it — a sheet
    // that never showed the row must not write a default, and a cancelled
    // sheet writes nothing at all (this runs on submit, not on the flip).
    if (captureOffered && captureChoice !== null && agent !== 'shell') {
      const stored = captureDefaultFor(settings, agent);
      if (stored !== captureChoice) {
        void updateSettings({
          captureDefaults: {
            ...settings.captureDefaults,
            [agent]: captureChoice
          }
        });
      }
    }
    void createSession({
      name: trimmed,
      agent,
      // PHASE 70. Sent only when a machine was chosen. Absent is this Mac,
      // which is every create before this release.
      ...(machine !== null ? { machineId: machine.id } : {}),
      ...(cwd.trim().length > 0 ? { cwd: cwd.trim() } : {}),
      ...(extraArgs.length > 0 ? { extraArgs } : {}),
      ...(captureOffered && capture ? { capture: true } : {}),
      ...(startAnyway ? { startAnyway: true } : {})
    })
      .then((ok) => {
        if (ok) {
          // Create is the sheet's own action: it gives the keyboard nothing.
          createKeyboard.forget();
          setOpen(false);
        } else setCreating(false);
      })
      .catch((err: unknown) => {
        setCreating(false);
        const payload = errorPayload(err);
        if (
          payload?.code === 'INVALID_INPUT' &&
          payload.message.toLowerCase().includes('working directory')
        ) {
          setDirError('Directory not found');
        } else if (payload?.code === 'AGENT_NOT_FOUND') {
          // Friendly state, never a dead pane (Bug A): name the problem and
          // draw the whole state under the grid (Phase 48).
          if (agent !== 'shell') {
            setAbsent({ agentId: agent, message: payload.message });
          } else {
            setGenericError(payload.message);
          }
        } else if (payload?.code === 'AGENT_INTERPRETER_MISSING') {
          // PHASE 48. The agent IS installed. Its interpreter is not
          // reachable, so the pane would have opened and closed within a
          // second and Tortie did not start it.
          const read = readInterpreterDetail(payload.detail, payload.message);
          if (read !== null) setBlocked({ ...read, agentId: agent });
          else setGenericError(payload.message);
        } else if (payload?.code === 'AGENT_NOT_ON_MACHINE') {
          // PHASE 109. The chosen MACHINE walked its search list and the
          // agent is not there. Nothing was started, no manifest row was
          // written. The block mirrors the AGENT_NOT_FOUND state above, with
          // one action that asks that machine again rather than this Mac.
          if (agent !== 'shell' && machine !== null) {
            setNotOnMachine({
              agentId: agent,
              message: payload.message,
              machineId: machine.id,
              machineLabel: machine.label
            });
          } else {
            setGenericError(payload.message);
          }
        } else {
          setGenericError(errorText(err));
        }
      });
  };

  /**
   * PHASE 48. State A's one action. It drops the boot probe's cached answer
   * and asks main to scan again, so a tile that says "not installed" stops
   * saying it once the install has happened, then it re-submits the same
   * form. The scan is not awaited: the create path resolves the binary for
   * itself, and the scan only refreshes the tiles.
   */
  const tryAgain = (): void => {
    resetAgentAvailabilityCache();
    void rescanAgents();
    submit();
  };

  const chooseDirectory = (): void => {
    void window.gmux?.projects.pickDirectory().then((dir) => {
      if (dir !== null) {
        setCwd(dir);
        setDirError(null);
      }
    });
  };

  // Install row: a create-time AGENT_NOT_FOUND pins it; otherwise it echoes
  // the last hovered/focused missing tile. It renders ONLY when there is a
  // command to hand over — the tile already said "not installed", so a row
  // that just repeats that in a sentence is noise (Phase 12.12 item 1).
  // PHASE 49: the command comes from the scan row's install map, never from
  // a hand-typed renderer table, so it now renders for every not-installed
  // agent whose provider publishes a command.
  const captionId = absent?.agentId ?? hintAgent;
  const captionOption = options.find((o) => o.id === captionId);
  const captionCmd = captionOption?.install?.command ?? null;
  // Reserve the row's height only when this machine could actually show it,
  // so the sheet never jumps as the pointer sweeps the board — and never
  // carries 24px of dead space on the usual machine, where every agent gmux
  // knows an install command for is already installed.
  const reserveInstallRow = options.some(
    (o) => !o.installed && o.install !== null
  );
  // PHASE 49. The absent agent's install row, for state A's source line. Null
  // for an agent with no published command, which draws the one no-command
  // sentence instead.
  const absentInstall: AgentInstallDisplay | null =
    absent !== null
      ? (options.find((o) => o.id === absent.agentId)?.install ?? null)
      : null;
  // PHASE 49. The refused agent's own picker option, for state B's
  // provider-route branch. The selection can move while the block is on
  // screen, so the block never reads from `selectedOption`.
  const blockedOption =
    blocked !== null
      ? options.find((o) => o.id === blocked.agentId)
      : undefined;
  // Phase 23 fix round. The confirm gate's sentence for whichever configured
  // tile the pointer or the keyboard last reached. It has its own row rather
  // than sharing the install row, because the two say different things and the
  // install row only renders when there is a command to hand over.
  const blockedCaption =
    captionOption !== undefined ? agentBlockedReason(captionOption) : null;

  return (
    <div
      className="modal-scrim"
      onMouseDown={(e) => {
        // PHASE 90.2. The background closes the sheet, except while a copy is
        // running on another machine. Closing then would throw away the answer
        // to a write that is happening on somebody's computer, and the block
        // has one sentence on screen saying so.
        if (cloneBusy) return;
        if (e.target === e.currentTarget) {
          // PHASE 291.1. The press's own focus step would take the keyboard
          // back off the place the close gives it to.
          e.preventDefault();
          setOpen(false);
        }
      }}
    >
      {/* PHASE 291.1. First in the tree, so its record is taken before the
          name field's select() below (./layer-keyboard.ts). */}
      <SheetKeyboardRecord />
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="New session"
        onKeyDown={(e) =>
          modalKeyDown(e, e.currentTarget, {
            // Wrapped, so a key handler can never pass its event in as the
            // `startAnyway` argument.
            submit: () => submit(),
            // PHASE 90.2. The same refusal as the background above, for the
            // same reason. Escape does nothing at all while a copy runs.
            close: () => {
              if (cloneBusy) return;
              setOpen(false);
            }
          })
        }
      >
        <h2 className="modal-title">New session</h2>

        <div className="field">
          <span className="field-label" id="agent-label">
            Agent
          </span>
          <AgentGrid
            mode="select"
            options={options}
            primaryId={agent}
            onActivate={selectAgent}
            onHint={setHintAgent}
            ariaLabelledBy="agent-label"
            {...(machineId !== 'local'
              ? { machineLabel: sheetMachineLabel }
              : {})}
          />
          {/* PHASE 235 TOOK THE LINE THAT SAT HERE OFF, for the reason
              ../machines/machine-agents.ts gives: the greyed tile is the
              answer and its caption says the rest. */}
          {reserveInstallRow ? (
            <>
              <div className="agent-missing" aria-live="polite">
                {captionOption !== undefined && captionCmd !== null ? (
                  <>
                    <span className="agent-missing-text">
                      Install {captionOption.label}:
                    </span>
                    <code className="agent-missing-cmd">{captionCmd}</code>
                    <button
                      type="button"
                      className="icon-btn agent-missing-copy"
                      aria-label={`Copy install command for ${captionOption.label}`}
                      title="Copy install command"
                      onClick={() => {
                        void navigator.clipboard.writeText(captionCmd).then(
                          () => toast('info', 'Install command copied'),
                          () => toast('error', 'Could not copy the command')
                        );
                      }}
                    >
                      <Codicon name="copy" size="sm" />
                    </button>
                  </>
                ) : null}
              </div>
              {/* Phase 48. The command is there to be copied and run in a
                  terminal. Tortie never runs it, and saying so once is
                  cheaper than a person waiting for something to happen. The
                  row's height is reserved on the same terms as the row above
                  it, so a pointer sweeping the board still moves nothing. */}
              <div className="field-caption install-note">
                {captionOption !== undefined && captionCmd !== null
                  ? INSTALL_NOTE_LINE
                  : null}
              </div>
            </>
          ) : null}
          {blockedCaption !== null ? (
            <div className="field-caption warn" aria-live="polite">
              {blockedCaption}
            </div>
          ) : null}
          {selectedOption?.unverified === true ? (
            <div className="field-caption">
              {selectedOption.label} support is early — resume may not work
              yet.
            </div>
          ) : null}
        </div>

        {/* PHASE 70. The machine choice. It is drawn only when there is a
            machine to choose, so a person with none sees the sheet they have
            always seen. This Mac is first and is the value on every opening. */}
        {machines.length > 0 || tabIsRemote ? (
          <div className="field">
            <label className="field-label" htmlFor="session-machine">
              {MACHINE_FIELD_LABEL}
            </label>
            <select
              id="session-machine"
              className="input"
              value={machineId}
              // PHASE 90.3. A tab is either on this Mac or on one machine, for
              // the whole life of the tab. So in a remote tab there is nothing
              // to choose and the field says which machine rather than offering
              // one.
              disabled={tabIsRemote}
              onChange={(e) => {
                const next = e.target.value;
                setMachineId(next);
                setDirError(null);
                // PHASE 84. The folders on screen belong to whichever machine
                // was chosen a moment ago, so the panel shuts rather than
                // showing one machine's folders under another machine's name.
                setPickerOpen(false);
                // The directory belongs to whichever machine is chosen, so it
                // is never carried across. This Mac gets the project root back
                // and another machine starts empty, because Tortie holds no
                // list of home directories on other machines.
                setCwd(next === 'local' ? (project?.path ?? '') : '');
                // PHASE 90.2, item 2. One gesture is one question. The field
                // has just been cleared above, so the answer has somewhere to
                // land, and This Mac asks nothing of anybody.
                startCounterpartLookup(next);
              }}
            >
              {tabIsRemote ? (
                <option value={tabMachineId}>
                  {machine?.label ?? tabMachineId}
                </option>
              ) : (
                <>
                  <option value="local">{THIS_MAC}</option>
                  <MachineOptions rows={machines} />
                </>
              )}
            </select>
            {tabIsRemote ? (
              <p className="field-caption">
                {createInRemoteProject(machine?.label ?? tabMachineId)}
              </p>
            ) : null}
            {tabMachineUnusable ? (
              <p className="field-caption warn" aria-live="polite">
                {addRemoteRefusal('notConnected', '', tabMachineId)}
              </p>
            ) : null}
            {/* Once, not per row. The answer is the same for every machine in
                the list that is off, and three copies of one sentence is three
                times the reading for one fact. */}
            {anyMachineNotReady(machines) ? (
              <p className="field-caption">{MACHINE_NOT_SIGNED_IN_HINT}</p>
            ) : null}
            {remote
              ? CREATE_HONESTY_LINES.map((line) => (
                  <p key={line} className="field-caption">
                    {line}
                  </p>
                ))
              : null}
          </div>
        ) : null}

        <div className="field">
          <label className="field-label" htmlFor="session-name">
            Name
          </label>
          <input
            id="session-name"
            ref={nameRef}
            className="input"
            value={name}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => {
              setName(e.target.value);
              setNameTouched(true);
            }}
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="session-dir">
            {/* PHASE 70. The label names the machine, because the path is read
                there and nowhere else. */}
            {machine !== null ? createDirLabel(machine.label) : 'Directory'}
          </label>
          <div className="field-row">
            <input
              id="session-dir"
              className={`input input-mono${dirError !== null ? ' input-error' : ''}`}
              value={cwd}
              spellCheck={false}
              autoComplete="off"
              {...(machine !== null
                ? { placeholder: createDirPlaceholder(machine.label) }
                : {})}
              onChange={(e) => {
                setCwd(e.target.value);
                setDirError(null);
              }}
            />
            {/* The panel macOS ships walks THIS Mac's disk, so it is offered
                for this Mac only. A folder picked in it would name nothing on
                the other computer.

                PHASE 84. A machine gets a picker of its own instead of
                nothing, drawn by Tortie out of one read of one folder at a
                time. Both buttons say what they open, and neither of them can
                reach the other computer's files. */}
            {machine === null ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={chooseDirectory}
              >
                Choose…
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                aria-expanded={pickerOpen}
                data-create-action="browse-machine"
                onClick={() => setPickerOpen((v) => !v)}
              >
                {DIR_PICKER_OPEN}
              </button>
            )}
          </div>
          {machine !== null && pickerOpen ? (
            <RemoteDirPicker
              machineId={machine.id}
              machineLabel={machine.label}
              initialPath={cwd.trim()}
              onChoose={(path) => {
                setCwd(path);
                setDirError(null);
                setPickerOpen(false);
              }}
              onClose={() => setPickerOpen(false)}
            />
          ) : null}
          {machine !== null ? (
            <p className="field-caption">{CREATE_DIR_HINT}</p>
          ) : null}
          {dirError !== null ? (
            <div className="input-error-text">{dirError}</div>
          ) : null}
        </div>

        {/* PHASE 90.2, items 2 and 3. Where this project already is on the
            chosen machine, and the one button that offers to put it there. It
            is drawn under the Directory field because it fills that field, and
            it is drawn only once Tortie has asked, so a sheet that has asked
            nobody anything looks exactly as it did before this release. */}
        {counterpartOffered &&
        machine !== null &&
        (counterpartLooking || counterpart !== null) ? (
          <CounterpartBlock
            machineId={machine.id}
            machineLabel={machine.label}
            localPath={project.path}
            find={counterpart}
            looking={counterpartLooking}
            onUsePath={(path) => {
              setCwd(path);
              setDirError(null);
            }}
            onBusyChange={setCloneBusy}
          />
        ) : null}

        {/* PHASE 86. The Options block starts collapsed, so the sheet's height
            does not change with the selected agent's preset count. The
            summary always names how many are on, so a flag seeded from
            Settings cannot hide behind the collapse. It is a plain button and
            not a <details>/<summary>, because Enter on a summary element
            would both toggle the block and, under this phase's Enter rule,
            reach the sheet's Create. */}
        {presets.length > 0 ? (
          <div className="field">
            <button
              type="button"
              className="options-summary"
              aria-expanded={optionsOpen}
              aria-controls="options-group"
              onClick={() => setOptionsOpen(!optionsOpen)}
              {...(anyDanger
                ? {
                    title: OPTIONS_DANGER_SENTENCE,
                    'aria-label': `${optionsSummaryText(active.length)}. ${OPTIONS_DANGER_SENTENCE}`
                  }
                : {})}
            >
              <Codicon
                name={optionsOpen ? 'chevron-down' : 'chevron-right'}
                size="sm"
                className="options-chevron"
              />
              <span className="options-summary-text">
                {optionsSummaryText(active.length)}
              </span>
              {anyDanger ? (
                <Codicon
                  name="warning"
                  size="md"
                  className="preset-warning"
                />
              ) : null}
            </button>
            <div
              id="options-group"
              role="group"
              aria-label="Options"
              hidden={!optionsOpen}
            >
              {presets.map((preset) => {
                const on = checkedFlags.includes(preset.flag);
                return (
                  <label
                    key={preset.flag}
                    className={`preset-row${preset.danger ? ' danger' : ''}`}
                    title={preset.description}
                  >
                    <input
                      type="checkbox"
                      className="preset-check"
                      checked={on}
                      onChange={() => togglePreset(preset)}
                    />
                    {preset.danger ? (
                      <Codicon
                        name="warning"
                        size="md"
                        className="preset-warning"
                      />
                    ) : null}
                    <span className="preset-label">{preset.label}</span>
                    <code className="preset-flag">{preset.flag}</code>
                  </label>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Phase 15 — SpecStory capture. The row is on screen only when this
            Mac can actually do it: a resolved SpecStory binary AND a provider
            for the selected agent. An offer that would be declined at spawn is
            worse than no offer.

            PHASE 91. When a machine is chosen the row STAYS and is drawn off,
            with one sentence naming why. Drawing it for an agent this Mac
            cannot capture at all would put a second reason on screen beside
            the first, so that case still draws nothing. */}
        {captureSupported ? (
          <CaptureField
            offered={captureOffered}
            checked={capture}
            caption={
              machine !== null ? captureNotOnMachine(machine.label) : captureCaption
            }
            onChange={setCapture}
          />
        ) : null}

        {/* PHASE 48. The two states a create can be refused in, each drawn in
            full with the one action that can change the outcome. Everything
            else still gets the one-line error row it always had. */}
        {blocked !== null ? (
          <div className="launch-block" role="alert">
            <h3 className="launch-block-title">
              {binName(blocked.binPath)} is installed but cannot start
            </h3>
            <p className="launch-block-body">{blocked.message}</p>
            <p className="launch-block-body">There are two ways forward.</p>
            <BlockedWays
              blocked={blocked}
              label={blockedOption?.label ?? binName(blocked.binPath)}
              install={blockedOption?.install ?? null}
              onCopy={(command) => {
                void navigator.clipboard.writeText(command).then(
                  () => toast('info', 'Install command copied'),
                  () => toast('error', 'Could not copy the command')
                );
              }}
            />
            <div className="launch-block-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={creating}
                onClick={() => submit(true)}
              >
                Start it anyway
              </button>
            </div>
          </div>
        ) : absent !== null ? (
          <div className="launch-block" role="alert">
            <h3 className="launch-block-title">
              {agentShortLabel(absent.agentId)} is not installed
            </h3>
            <p className="launch-block-body">{absent.message}</p>
            {/* PHASE 49. The command block itself is the pinned caption row
                above the board. Under it, name where the command was read
                from and when. An agent with no published command (muse, a
                configured agent) gets the one no-command sentence instead. */}
            {absentInstall !== null ? (
              <InstallSourceLines install={absentInstall} />
            ) : (
              <p className="launch-block-body">
                {noInstallCommandLine(agentShortLabel(absent.agentId))}
              </p>
            )}
            <div className="launch-block-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={creating}
                onClick={tryAgain}
              >
                Try again
              </button>
            </div>
          </div>
        ) : notOnMachine !== null ? (
          /* PHASE 109. That machine walked its search list and the agent is
             not there. One action, and it is not `Try again`, because
             `tryAgain` rescans this Mac and this refusal is about another
             machine. */
          <AgentNotOnMachineBlock
            agentLabel={agentShortLabel(notOnMachine.agentId)}
            refusal={notOnMachine}
            busy={creating}
            onAskAgain={askMachineAgainAction(notOnMachine.machineId, () =>
              submit()
            )}
          />
        ) : genericError !== null ? (
          <div className="modal-error">{genericError}</div>
        ) : null}

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={cloneBusy}
            onClick={() => setOpen(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={
              creating || dirError !== null || cloneBusy || tabMachineUnusable
            }
            onClick={() => submit()}
          >
            {creating ? 'Creating…' : 'Create'}
            {!creating ? <span aria-hidden="true">↩</span> : null}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * PHASE 291.1. Where the keyboard goes when this sheet is declined.
 *
 * Mounted while the sheet is drawn, and nothing else. React runs a child's
 * layout effects before its parent's, so the record is taken before the
 * sheet's own layout effect hands the name field the keyboard, and the
 * selection keeps the component's one `useLayoutEffect`. Its cleanup is the
 * sheet leaving, by any door: a decline (Escape, Cancel, the scrim) gives the
 * keyboard back where it was, and Create has already called `forget`, so it
 * gives nothing. It is declared after the sheet on purpose: the name
 * selection is the file's first layout effect (p261-name-selection.test.tsx
 * reads it so).
 */
function SheetKeyboardRecord(): null {
  useLayoutEffect(() => {
    createKeyboard.remember();
    return () => {
      createKeyboard.giveBack();
    };
  }, []);
  return null;
}
