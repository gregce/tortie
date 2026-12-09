/**
 * THE SECOND MAC SETS ITSELF UP (Phase 379, build/p379/SPEC.md D19 to D22;
 * his brief G8): the six rows of one Orchestrator join's setup, Start, and the
 * review of a changed rule or new key names.
 *
 * ## The six rows, kept in the join record (D19)
 *
 * Once an Orchestrator join is stored (`./sessions.ts` calls
 * {@link beginSetup}), this module keeps six rows and writes them into the
 * join record's `orchestrator.setup` block on every change of state, so a
 * relaunch draws where the setup stood before anything is asked again:
 *
 *   1. `Joined <his Mac>`, done at the join, its time.
 *   2. `Shared folder`, running until the first pull lands in the member's
 *      cache (D9), then `rules <n> · <m> phases held`.
 *   3. `<remote host>`: `state/project.json`'s remote, https only, asked once
 *      with the clone engine's own preflight (`can read`, or its sentence).
 *   4. `Code`: the clone engine (`../projects/clone.ts`) into the folder D18
 *      names: an existing clone of the share's remote at `~/<name>` is adopted
 *      and done at once; else the folder the join recorded when it is free;
 *      else the first free `~/<name>-<n>`. That walk is ONE rule,
 *      {@link cloneFolderPlan}, which the join sheet's Into row reads before
 *      Join too ({@link intoOf}, Phase 379.2). Since Phase 379.6
 *      (build/p3796/SPEC.md D2 to D7) an existing clone, at `~/<name>` or the
 *      recorded folder, is adopted only when its `.tortie-shared` is absent or
 *      this share's (`./folder.ts`'s `sharedFolderAdmits`): a copy another
 *      share holds (the first join's, after Leave) is passed over, never
 *      written, and the code goes into the first free folder. A join not yet
 *      started whose Code row is done in such a folder (stuck on 0.120.0 to
 *      0.122.0) chooses again; after Start nothing chooses again. SINCE
 *      PHASE 383 (build/p383/SPEC.md D1 to D16) the press's candidates are
 *      ONE order, `./copies.ts`'s: `~/<name>`, the recorded folder, each LOCAL
 *      project Tortie has open (at most 32 asked), and a folder the person
 *      picked through the native folder panel. SINCE PHASE 383.1
 *      (build/p3831/SPEC.md D1 to D5, his ruling "Press required") the
 *      DEFAULT asks only 0.125.0's two, `~/<name>` and the recorded folder in
 *      Tortie's own spelling ({@link defaultFolderShape}), adopts the first
 *      that is a copy and otherwise clones a fresh one; it lists no project,
 *      so every other copy is used only on its press, and a held folder with
 *      no choice outside that spelling (left by 383's default) is chosen
 *      again before Start. A copy is a real folder whose `.git` is a folder or a
 *      file, whose `.tortie-shared` is absent or this share's, whose origin is
 *      the share's remote, and which git's own top and worktree list name;
 *      git there runs only the parent's origin read and `./files-git.ts`'s
 *      `copyStateOf`, through `filesGit`. A choice the person made (the Code
 *      row's press, or Into's before Join) is kept in the join record and
 *      never replaced by the default. An ADOPTED copy is HELD: nothing is
 *      written into it before Start, which checks it again by every rule and
 *      by its identity, refuses with a sentence if it moved, and then writes
 *      `.tortie-shared/` alone; no pull, checkout or stash, ever. Its
 *      progress is `cloning · <p>%` with a bar and `<what git received>, into <folder>`: git's own byte
 *      figure in git's own unit, and never `of <total>`, because git prints no
 *      total and a number nothing produced is not drawn (research 35 §3.10,
 *      the clone dialog's own rule). A name led by a dot is never a folder in
 *      the home ({@link cloneNameOf}). An interrupted clone leaves at most the
 *      engine's dotted temporary sibling and starts again at the next launch.
 *   5. `Keys`: `waiting for <his Mac>`, then `<n> from <his Mac>, sealed`.
 *   6. `Claude Code`: its installed version from the agent scan, `not
 *      installed` otherwise. NEVER A SIGN-IN: reading sign-in presence runs
 *      `security` against the login keychain (`../logins/ipc.ts`), so no
 *      keychain is asked anywhere on this path (D19, his brief's Q8).
 *
 * ## Start (D20; Phase 379.1, build/p3791/SPEC.md D1 to D7 and its fix round)
 *
 * Enabled once rows 1 to 4 and 6 are done; keys may still wait. Never refused
 * for the Skip all permissions default (Phase 379.1): the session is created
 * with the person's own launch defaults, so it starts without permission
 * prompts exactly when they sealed Claude Code's
 * `--dangerously-skip-permissions`, and asks by Claude Code's own rules
 * otherwise. `getSettings()` drops every danger flag the seal does not cover
 * (`../settings/store.ts`), so a hand-edited settings file with no seal reads
 * as off. The ready sheet's one line is main's ({@link startLineOf}, carried
 * as `SharedSetup.line`), composed from what the create would run: Claude
 * Code's own launch tokens (the compiled row's, or the person's agents.json
 * row once they confirmed it, which the create adds itself) and the launch
 * defaults the create is handed. {@link SETUP_STARTS_WITHOUT_PROMPTS} when
 * they hold the flag, null otherwise, read again at every publish, so it
 * follows Launch defaults on the settings change the setup already listens
 * for. The press names the line its sheet drew, and main asks for that line
 * twice: at the press, before anything is recorded, and again after the
 * project add's wait, right before the create, which is handed that later
 * read. A line that is not the one main would draw then refuses with no
 * sentence and sends the setup to every window again, so nothing starts that
 * the sheet did not describe. Otherwise ONE press, in this order: the rules
 * version the sheet READ is recorded by its hash (`shared-rules:<join id>`,
 * its lines the version's file list) and the key names it read when keys came
 * (`shared-keys:<join id>`, through `./keys-env.ts`'s one composer), the
 * accepted files are kept, the rules are materialized into the clone's
 * `.tortie-shared/`, and ONE Claude Code session named `orchestrator` is
 * created in the clone's folder through the shipping create, with that argv,
 * launched by bare name. A second press makes nothing more: while one runs,
 * and once one in this process started the session, a press naming that
 * press's line is answered with its session, and a press naming another line
 * is refused with no sentence and sends the setup again.
 *
 * ## A changed rule, new key names (D21)
 *
 * After Start a pulled rules version that is not the accepted one leaves the
 * accepted copy materialized and raises {@link onReview}; Accept records the
 * new version (its lines the changed paths) and materializes it, and a rule
 * changed by one byte asks again. A release holding a name not accepted
 * raises it too; until Accept no session gets that name (`./keys-env.ts` gives
 * the accepted names alone). The same names with new values ask nothing.
 * Before Start nothing asks: Start accepts what the sheet read. At every pass
 * after Start a `rules` that is not Tortie's link to the accepted version
 * (deleted underneath, or, since the second fix round, replaced by a real
 * folder) gets the accepted version again: this module names the materializer's
 * `member` role, so such a folder is taken away here, on the second Mac, and
 * never on his Mac, where `rules` is the real folder he edits.
 *
 * ## What it never does (D22, refusal 1, refusal 8)
 *
 * No file under `.tortie-shared/` or in the clone is executed, sourced,
 * loaded or required by this module: it writes the folder through the hub's
 * materializer (`./folder.ts`, which since the third fix round reaches the
 * disk only through `./disk.ts`: `O_NOFOLLOW_ANY` and the pinned window, D2
 * whole) and reads only its own copies, through the same door. The one git it runs is `config --get
 * remote.origin.url` in a folder it is about to adopt, with the hook path and
 * the file monitor turned off, and only once `sharedFolderAdmits` (`./folder.ts`,
 * a read through the same door) said that folder's `.tortie-shared` is absent
 * or this share's; since Phase 383 the candidates are `./copies.ts`'s order
 * alone (since Phase 383.1 the default's are `~/<name>` and the recorded
 * folder alone, and an open project is asked only on a press), and beside
 * that read git runs only through `./files-git.ts`'s
 * `filesGit` (`copyStateOf`), which runs nothing the repository names. It
 * never pulls, fetches, checks out, switches, stashes, resets, merges, adds,
 * commits or cleans in a copy. Nothing starts on a change of the folder or of
 * a rule alone: Start and Accept are presses, each over the version READ. It
 * reads no keychain, installs no tool, and logs a reason word and never a
 * name, a path, a key or a rule.
 *
 * ## The seams
 *
 * `./sessions.ts` is HANDED `beginSetup` by `../capabilities.ts` and never
 * imports this module, so this module reads the join record through
 * `./sessions.ts`'s own functions, its WRITER included (`updateOrchestratorJoin`
 * reads the file again first and holds the block to the store's reader), and
 * its copy of the store is never overwritten by a stale one. It also reads, by
 * import, the coordinator (`./orchestrator.ts`: the member's pulled tree,
 * `onMemberMoved` when a pull landed or a release was kept, `noteMemberSetup`
 * for the hub's `setup` op that his Mac's team row draws, D5 and D17, and
 * `memberCloneReady` once the clone is whole), the keys (`./keys.ts`'s held
 * names, `./keys-env.ts`'s accepted names and its one record composer) and the
 * hub's contract (`./state-files.ts`, `./folder.ts`). It may NOT import
 * `../projects/clone.ts`, whose add reaches the session core and so back to
 * `./sessions.ts`: the clone engine, its preflight and the session core arrive
 * through {@link configureSetup}, called once by `../capabilities.ts`. Calls
 * come IN: {@link beginSetup} (a join stored), {@link noteSetupMoved} (the
 * cache moved, a release kept), {@link startSetups} at boot and {@link
 * disposeSetup} in the quit's disposer; a Leave reaches {@link forgetSetup}
 * through `onSharedJoinLeft`. Since Phase 379.2 (build/p3792/SPEC.md D1, D6)
 * two more: Settings' Open on a started join reaches
 * {@link openOrchestratorProject} through the seam `./sessions.ts` is handed
 * (`openOrchestrator`, composed by `../capabilities.ts`, which raises the main
 * window once it answers true), and the join sheet's Into row reads
 * {@link intoOf}, handed to `./arrival.ts` by `../capabilities.ts`. Since
 * Phase 383 (D9) the two presses: {@link copiesBeforeJoin} and
 * {@link chooseCopyBeforeJoin} for the join sheet's Into (by the link's
 * handle), {@link copiesFor} and {@link chooseCopy} for the Code row (by the
 * join), each composed into the `sharing:copies` and `sharing:chooseCopy`
 * port by `../capabilities.ts`.
 */

import { randomBytes } from 'node:crypto';
import { homedir } from 'node:os';
import { basename, dirname, join, posix } from 'node:path';
import { app } from 'electron';

import type { CloneDone, CloneProgress, CloneStartInput } from '@shared/ipc/projects';
import type {
  SharedCopies,
  SharedCopy,
  SharedCopyPress,
  SharedReviewPending,
  SharedRulesReview,
  SharedSetup,
  SharedSetupRow,
  SharedSetupState,
  SharedStartResult,
  SharedStarted
} from '@shared/ipc/sharing';
import { normalizeCloneUrl } from '@shared/clone-url';
import { displayPath } from '@shared/display-path';
import { validateProjectName } from '@shared/project-create';
import { SHARED_FOLDER_NAME } from '@shared/shared-projects';
import { captureDefaultFor, defaultLaunchArgs, type AgentFlagCatalogs } from '@shared/settings';
import type { CreateSessionInput, Project, Session } from '@shared/types';
import { visibleTextRefusal } from '@shared/visible-text';
import { listDetectedAgents } from '../agents/detection';
import { AGENT_FLAG_PRESETS } from '../agents/flags';
import { getLaunchableEntry } from '../agents/registry';
import { isConfigRowConfirmed } from '../config/confirm';
import { readConfirmRecords, writeConfirmRecords, type ConfirmRecord, type ConfirmRecordState } from '../config/confirm-record';
import { executionFieldsOf } from '../config/overlay';
import { launchableAgentEntry } from '../config/store';
import { gmuxErrorPayloadOf } from '../errors';
import { runGit } from '../git/exec';
import { getLog } from '../log';
import { sharedProjectIdOf } from '../manifest/shared-projects-repository';
import { getSettings, onSettingsUpdated } from '../settings/store';
import {
  COPIES_READ_MS,
  COPY_CHANGED,
  candidateFolders,
  choiceHeldFor,
  copiesDeps,
  copyIdFor,
  copyLineOf,
  copySentenceOf,
  folderOfCopyId,
  forgetCopyIds,
  holdChoiceFor,
  identityOf,
  isLocalProject,
  keepCopyIds,
  localProjectFolders,
  readCandidate,
  readCopies,
  type CopyAsk,
  type CopyIdentity,
  type CopyReading,
  type CopyWant
} from './copies';
import { kindAt, ownList, ownRead, ownRemove, ownWrite, placeOf, realPathOf, type Place } from './disk';
import { copyStateOf, type CopyState } from './files-git';
import { ensureSharedFolder, linkedVersion, materialize, sharedFolderAdmits } from './folder';
import { heldKeyNames } from './keys';
import { acceptedKeyNames, sharedKeysConfirmRecord } from './keys-env';
import { memberCloneReady, memberTreeFor, noteMemberSetup, onMemberMoved } from './orchestrator';
import { joinIdOfMachine, onSharedJoinLeft, orchestratorJoinOf, orchestratorJoins, updateOrchestratorJoin } from './sessions';
import {
  RELEASE_KEY,
  RULES_PREFIX,
  RULES_VERSION_ALGORITHM,
  RULES_VERSION_ID,
  readState,
  rulesLinesOf,
  rulesProblem,
  rulesVersionOf,
  type SetupStep,
  type TreeFile
} from './state-files';
import { SHARED_CLONE_SUFFIX_MAX, SHARED_SETUP_MAX_BYTES, cloneFolderFor, pathTaken, type SharedCopyChoice } from './store';

const sharingLog = getLog('sharing');

// ---------------------------------------------------------------------------
// Words. Main composes every row (`SharedSetupRow.label`, `.detail`, `.sub`),
// the ready line and Start's refusals, so the sheet draws main's bytes; the
// renderer's own words (the titles, the buttons) are `../../renderer/sharing/sharing-copy.ts`'s.
// ---------------------------------------------------------------------------

/**
 * The ready sheet's one line (D20, moved here by Phase 379.1, build/p3791/SPEC.md
 * D3): drawn only when what Start's session would run with holds Claude Code's
 * Skip all permissions ({@link startLineOf}; the launch defaults and, since the
 * fix round, a confirmed agents.json row's own tokens), because only then is
 * it true of the session Start makes. Otherwise the sheet says nothing about
 * prompts (D4).
 */
export const SETUP_STARTS_WITHOUT_PROMPTS = 'Starts without permission prompts.';
/** Start, when the confirm record could not be sealed: nothing was recorded, nothing started. */
export const SETUP_START_NOT_SAVED = 'Tortie could not record this. Nothing was started.';
/** Start, when the accepted rules could not be written into the shared folder. */
export const SETUP_START_RULES_NOT_WRITTEN = 'Tortie could not write the rules. Nothing was started.';
/**
 * The rules version or the key names moved since the sheet read them: the
 * notices' own words (`ruleChangedNotice`, `newKeysNotice` in the renderer's
 * `sharing-copy.ts`), spelled again here because main may not import the
 * renderer; row S5 of `__tests__/p379-setup.test.ts` holds the two spellings
 * equal.
 */
export const setupChangedRule = (from: string): string => `${from} changed a rule.`;
export const setupNewKeys = (from: string, n: number): string => `${from} sent ${String(n)} new ${n === 1 ? 'key' : 'keys'}.`;

const ROW_FOLDER = 'Shared folder';
/** The third row's label before the first pull has said which host the code is on. */
const ROW_REMOTE = 'Remote';
const ROW_CODE = 'Code';
const ROW_KEYS = 'Keys';
const ROW_CLAUDE = 'Claude Code';
const WORD_NEXT = 'next';
const REMOTE_CAN_READ = 'can read';
/** A remote that is not https, or none: the clone engine clones https only (D19, his brief G8 mechanism 1). */
const REMOTE_NEEDS_HTTPS = 'needs https';
const CLAUDE_NOT_INSTALLED = 'not installed';
/** No folder is free for the code (`~/<name>` and `~/<name>-2` to `-99` all taken). */
const CODE_NO_FOLDER = 'no free folder';
const joinedLabel = (from: string): string => `Joined ${from}`;
const folderDone = (rules: number, held: number): string =>
  `rules ${String(rules)} · ${String(held)} ${held === 1 ? 'phase' : 'phases'} held`;
const folderProblem = (path: string): string => `${path} did not read`;
const codeRunning = (percent: number | null): string => (percent === null ? 'cloning' : `cloning · ${String(percent)}%`);
const codeSub = (bytes: string | null, folder: string): string => (bytes === null ? `into ${folder}` : `${bytes}, into ${folder}`);
const keysWaiting = (from: string): string => `waiting for ${from}`;
const keysHeld = (n: number, from: string): string => `${String(n)} from ${from}, sealed`;

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** The six rows, in the sheet's order. */
export const SETUP_ROW_IDS = ['joined', 'folder', 'remote', 'code', 'keys', 'claude'] as const;
type RowId = (typeof SETUP_ROW_IDS)[number];

/** The one session Start makes (D20). */
export const SETUP_ORCHESTRATOR_NAME = 'orchestrator';
/**
 * Claude Code's Skip all permissions flag. Start never asks for it (Phase
 * 379.1); the ready line is drawn exactly when what Start's session would run
 * holds it: the person sealed it as a launch default, or (the fix round) their
 * own confirmed agents.json row for Claude Code carries it.
 */
export const SETUP_SKIP_FLAG = '--dangerously-skip-permissions';

/**
 * PURE. The ready sheet's line for the tokens Start's session would run with
 * (Phase 379.1, D3, D4): {@link SETUP_STARTS_WITHOUT_PROMPTS} exactly when they
 * hold {@link SETUP_SKIP_FLAG}, null otherwise. `--allow-dangerously-skip-permissions`
 * and a permission mode start a session that asks, so they draw no line.
 */
export function startLineOf(args: readonly string[]): string | null {
  return args.includes(SETUP_SKIP_FLAG) ? SETUP_STARTS_WITHOUT_PROMPTS : null;
}
/** The confirm record of one join's accepted rules version (D20, D21). */
export const sharedRulesRecordId = (joinId: string): string => `shared-rules:${joinId}`;
/** The longest a row's text may be, in the record and on the sheet. */
export const SETUP_TEXT_MAX = 512;
/** A failed preflight or clone is asked again when the sheet is read after this long (there is no Retry press). */
export const SETUP_RETRY_MS = 30_000;
/** A read of the sheet asks the vault for the key names again at most this often. */
export const SETUP_KEYS_ASK_MS = 2_000;
/** How long `disposeSetup` waits for the setup's clone to stop. */
const SETUP_DISPOSE_MS = 3_000;
const JOIN_ID = /^[0-9a-f]{16}$/;

/**
 * A join's own id (16 hex) from what a caller names it by: the bare id, or the
 * project's machine id `share:<id>` the window knows a join as (`SharedJoin.id`).
 * Every answer of this module names the bare id.
 */
function idOf(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  return JOIN_ID.test(raw) ? raw : joinIdOfMachine(raw);
}

// ---------------------------------------------------------------------------
// The seams
// ---------------------------------------------------------------------------

/** One Orchestrator join, as this module reads it. */
export interface SetupJoin {
  readonly id: string;
  /** His Mac's own name for itself, as the link named it. */
  readonly from: string;
  /** The project's name. */
  readonly name: string;
  readonly joinedAt: number;
  /** The folder the join recorded for the code (D18), or null when the record names none. */
  readonly clone: string | null;
  /** The setup block the record keeps: this module's own, read by {@link setupRecordOf}. */
  readonly setup: unknown;
  /** Phase 383 (D16): the folder the person chose for the code, or a fresh copy; null or absent for Tortie's default. */
  readonly choice?: SharedCopyChoice | null;
  /** Phase 383 (D12): true while the code is in an adopted copy and Start has not run. */
  readonly hold?: boolean;
}

/** The member's last pulled tree for a join (D9): every file of the hub's tree and its tip. */
export interface SetupTree {
  readonly tip: string;
  readonly files: readonly TreeFile[];
}

/** Where a clone's frames go: the engine's own `CloneSink` shape. */
export interface SetupCloneSink {
  readonly key: string;
  alive(): boolean;
  send(cloneId: string, frame: CloneProgress | CloneDone): void;
}

/** The clone engine and its preflight (`../projects/clone.ts`), handed in by `../capabilities.ts`. */
export interface SetupCloner {
  start(input: CloneStartInput, sink: SetupCloneSink): Promise<string>;
  cancel(cloneId: string): void;
  dispose(timeoutMs?: number): Promise<void>;
  /** `preflightClone`: resolves with the https URL it would clone, rejects with the engine's sentence. */
  preflight(input: { raw: string }): Promise<{ url: string; host: string }>;
}

/** The session core, as Start uses it. */
export interface SetupCore {
  listProjects(): Project[];
  listSessions(): Session[];
  addProject(path: string): Promise<Project>;
  createSession(input: CreateSessionInput): Promise<Session>;
}

/** What this module reads and writes. The app's are the defaults; `../capabilities.ts` hands the rest. */
export interface SetupDeps {
  now(): number;
  home(): string;
  /** One Orchestrator join, or null (left, or a Sessions join). */
  join(joinId: string): SetupJoin | null;
  /** Every Orchestrator join this Mac made. */
  joinIds(): readonly string[];
  /**
   * Write the setup block and the clone folder into the join record, through
   * `./sessions.ts`'s own writer, so its copy of the store is never overwritten
   * by a stale one. False when it could not be written.
   */
  saveJoin(
    joinId: string,
    change: { setup: unknown; clone: string | null; choice?: SharedCopyChoice | null; hold?: boolean }
  ): boolean;
  /** The member's last pulled tree, or null before the first pull landed (D9). */
  tree(joinId: string): SetupTree | null;
  /** The key names the second family holds for a join, or null before a release (never a value). */
  keyNames(joinId: string): Promise<readonly string[] | null>;
  /** Claude Code's installed version from the agent scan, or null when it is not installed. */
  claudeVersion(): Promise<{ installed: boolean; version: string | null }>;
  /**
   * The person's own Claude Code launch defaults, as argv tokens (the sealed
   * ones alone: `getSettings()` drops a danger flag the seal does not cover),
   * and their capture default. The ready line is composed from the argv, and a
   * press reads it at the press and again after the project add, handing the
   * create that later read (Phase 379.1, D3, D6 and its fix round).
   */
  launchArgs(): readonly string[];
  /**
   * Claude Code's own launch tokens after the program, which the create adds
   * itself (Phase 379.1's fix round): the compiled row's (none), or the
   * person's agents.json row once they confirmed it, because an unconfirmed
   * row starts nothing. Read for the ready line alone, never handed on.
   */
  claudeRowArgs(): readonly string[];
  capture(): boolean;
  cloner(): SetupCloner | null;
  core(): SetupCore | null;
  /** Whether `folder` is a git clone whose origin is `remote` (both normalized). */
  isCloneOf(folder: string, remote: string): Promise<boolean>;
  /**
   * Phase 383 (D8): the repository name `folder`'s origin carries
   * (`normalizeCloneUrl(...).suggestedName`), by the same read as
   * {@link SetupDeps.isCloneOf}, or null. Asked before Join, when the remote
   * is not known.
   */
  originName(folder: string): Promise<string | null>;
  /**
   * Phase 383 (D6): git's own word on a candidate (its top, its worktree list,
   * its branch and its count), `./files-git.ts`'s `copyStateOf`, every call
   * through `filesGit`. A test's world may hand its own.
   */
  copyState(place: Place): Promise<CopyState>;
  /** Whether anything, a dangling link included, is at a path. */
  taken(path: string): boolean;
  records: { read(): ConfirmRecordState; write(rows: Record<string, ConfirmRecord>): boolean };
  /** Where a join's accepted rules files are kept. */
  acceptedPath(joinId: string): string;
  ensureFolder(project: string, shareId: string): { ok: true; dir: string } | { ok: false; sentence: string };
  /**
   * `./folder.ts`'s materializer. This module is the SECOND Mac's alone, so it
   * names the `member` role, where `rules` is Tortie's link (the second fix
   * round: a `rules` replaced by a real folder is taken away, never on his Mac).
   */
  materialize(dir: string, version: string, files: readonly TreeFile[], half: 'state' | 'rules', role: 'hub' | 'member'): boolean;
  /** The version a half's link in the shared folder names, or null (the second fix round). */
  linkedVersion(dir: string, half: 'state' | 'rules'): string | null;
  /** Tell his Mac's hub where the setup stands (the `setup` op, D5, D17). Never retried; the coordinator spaces them. */
  report(joinId: string, step: SetupStep, percent: number | null): void;
  /** The clone is in place: the coordinator makes the shared folder and writes the state half now (D7). */
  cloneReady(joinId: string): void;
  /** Told each time a join's member cache took a new tip (D9) or a release was kept (D26): the rows are read again. */
  onPulled(cb: (joinId: string) => void): () => void;
  /** Told when a join is left: its setup is forgotten. */
  onLeft(cb: (joinId: string) => void): () => void;
  /** A settings change: every setup is published again, so the ready line follows Launch defaults (Phase 379.1, D5). */
  onSettings(cb: () => void): () => void;
}

/** The app's own reading of one join record's orchestrator block (`./sessions.ts`'s copy of the joins file). */
function sessionsJoin(joinId: string): SetupJoin | null {
  const found = orchestratorJoinOf(joinId);
  if (found === null) return null;
  return {
    id: found.join.id,
    from: found.join.from,
    name: found.join.name,
    joinedAt: found.join.joinedAt,
    clone: found.orchestrator.clone,
    setup: found.orchestrator.setup,
    choice: found.orchestrator.choice ?? null,
    hold: found.orchestrator.hold === true
  };
}

/** Claude Code's flag catalog, exactly as the Settings window's catalog view maps it (`getFlagCatalogViews`). */
function claudeCatalog(): AgentFlagCatalogs {
  const catalog = AGENT_FLAG_PRESETS.claude;
  return {
    claude: {
      agentId: 'claude',
      binary: catalog.binary,
      helpVerifiedVersion: catalog.helpVerifiedVersion,
      presets: catalog.presets.map((p) => ({
        flag: p.flag,
        label: p.label,
        description: p.description,
        danger: p.danger,
        verified: p.provenance === 'VERIFIED'
      })),
      envKeys: []
    }
  } as AgentFlagCatalogs;
}

/**
 * Whether `folder` is a clone of `remote`: its own `.git` folder ({@link
 * holdsClone}, the half the Into row reads before Join, Phase 379.2 D6), then
 * its origin, both normalized. Git is never asked in a folder that is not its
 * own repository, so it never reads a parent folder's.
 */
async function isCloneOfDefault(folder: string, remote: string): Promise<boolean> {
  if (!holdsClone(folder)) return false;
  const have = await originOf(folder);
  const want = normalizeCloneUrl(remote);
  return have !== null && want !== null && have.url === want.url;
}

/**
 * The ONE origin read (Phase 379.2's, byte for byte; Phase 383 D6 measured it
 * to run nothing in a repository naming every program git can run): `config
 * --get remote.origin.url` with the hook path and the file monitor off,
 * normalized, or null. Asked only of a folder {@link holdsClone} took.
 */
async function originOf(folder: string): Promise<ReturnType<typeof normalizeCloneUrl>> {
  try {
    const answer = await runGit(
      folder,
      ['-c', 'core.hooksPath=/dev/null', '-c', 'core.fsmonitor=false', 'config', '--get', 'remote.origin.url'],
      { timeoutMs: 10_000, maxOutputBytes: 64 * 1024 }
    );
    if (answer.code !== 0) return null;
    return normalizeCloneUrl(answer.stdout.toString('utf8').trim());
  } catch {
    return null;
  }
}

/** Phase 383 (D8): the repository name a folder's origin carries, by the one read, or null. */
async function originNameDefault(folder: string): Promise<string | null> {
  if (!holdsClone(folder)) return null;
  return (await originOf(folder))?.suggestedName ?? null;
}

const DEFAULT_DEPS: SetupDeps = {
  now: () => Date.now(),
  home: () => homedir(),
  join: sessionsJoin,
  joinIds: () => orchestratorJoins().map((o) => o.join.id),
  // Through the joins' own writer, which reads the file again first and holds
  // the block to the store's reader before it writes (`updateOrchestratorJoin`).
  // Phase 383 (D16): the choice and the hold ride in the block, each kept as it was when the change names none.
  saveJoin: (joinId, change) =>
    updateOrchestratorJoin(joinId, (o) => {
      const { choice: wasChoice, hold: wasHold, ...rest } = o;
      const choice = change.choice === undefined ? wasChoice : (change.choice ?? undefined);
      const hold = change.hold === undefined ? wasHold === true : change.hold;
      return {
        ...rest,
        setup: change.setup,
        clone: change.clone ?? o.clone,
        ...(choice === undefined ? {} : { choice }),
        ...(hold ? { hold: true as const } : {})
      };
    }),
  tree: (joinId) => memberTreeFor(joinId),
  keyNames: async (joinId) => (await heldKeyNames(joinId))?.names ?? null,
  claudeVersion: async () => {
    const scan = await listDetectedAgents();
    const row = scan.agents.find((a) => a.id === 'claude');
    return { installed: row?.installed === true, version: row?.version ?? null };
  },
  launchArgs: () => defaultLaunchArgs('claude', getSettings(), claudeCatalog()),
  claudeRowArgs: () => {
    // The create's own reading of the row (`../manifest/agents.ts`'s launchEntryFor): the merged table's entry,
    // the compiled one before boot, and a row that supplies something executable only once a person agreed to it.
    const configured = launchableAgentEntry('claude');
    if (configured === null) return getLaunchableEntry('claude').launch.argv.slice(1);
    if (configured.executionHash !== null && !isConfigRowConfirmed(configured.id, executionFieldsOf(configured))) return [];
    return configured.launch.argv.slice(1);
  },
  capture: () => captureDefaultFor(getSettings(), 'claude'),
  cloner: () => null,
  core: () => null,
  isCloneOf: isCloneOfDefault,
  originName: originNameDefault,
  copyState: (place) => copyStateOf(place),
  taken: pathTaken,
  records: {
    read: () => readConfirmRecords(RULES_VERSION_ALGORITHM),
    write: (rows) => writeConfirmRecords(rows)
  },
  acceptedPath: (joinId) => join(app.getPath('userData'), 'gmux', 'sharing', 'accepted', `${joinId}.json`),
  ensureFolder: (project, shareId) => ensureSharedFolder(project, shareId),
  materialize: (dir, version, files, half, role) => materialize(dir, version, files, half, role),
  linkedVersion: (dir, half) => linkedVersion(dir, half),
  report: (joinId, step, percent) => noteMemberSetup(joinId, step, percent),
  cloneReady: (joinId) => memberCloneReady(joinId),
  onPulled: (cb) => onMemberMoved((joinId) => cb(joinId)),
  onLeft: (cb) => onSharedJoinLeft((joinId) => cb(joinId)),
  onSettings: (cb) => onSettingsUpdated(() => cb())
};

let deps: SetupDeps = DEFAULT_DEPS;
/** The two subscriptions a run needs, made once, on the first run, and made again when the deps change. */
let unsubscribers: Array<() => void> = [];
let subscribed = false;

/**
 * Hand in what this module may not import (the header's seams). Called once by
 * `../capabilities.ts`; a test hands its own world. Merges into the defaults.
 */
export function configureSetup(next: Partial<SetupDeps>): void {
  unsubscribe();
  deps = { ...DEFAULT_DEPS, ...next };
}

function unsubscribe(): void {
  for (const off of unsubscribers) {
    try {
      off();
    } catch {
      // A listener that cannot be taken off leaves nothing this module reads.
    }
  }
  unsubscribers = [];
  subscribed = false;
}

/** A pull that landed, a release kept, a Leave and a settings change reach every run. */
function ensureSubscriptions(): void {
  if (subscribed) return;
  subscribed = true;
  try {
    unsubscribers.push(deps.onPulled((joinId) => noteSetupMoved(joinId)));
    unsubscribers.push(deps.onLeft((joinId) => forgetSetup(joinId)));
  } catch {
    sharingLog.warn('the setup could not listen for pulls');
  }
  try {
    unsubscribers.push(
      deps.onSettings(() => {
        for (const run of runs.values()) publish(run);
      })
    );
  } catch {
    sharingLog.warn('the setup could not listen for settings');
  }
}

// ---------------------------------------------------------------------------
// The record kept in the join (D19), read strictly
// ---------------------------------------------------------------------------

/** What the join record's `orchestrator.setup` holds: the rows as last drawn, and the few facts a relaunch goes on from. */
export interface SetupRecord {
  readonly v: 1;
  readonly rows: readonly SharedSetupRow[];
  /** The https remote the third row read, or null before the first pull. */
  readonly remote: string | null;
  /** The folder the code is in, or will be, once chosen. */
  readonly folder: string | null;
  readonly started: boolean;
  /** The session Start made, or null. */
  readonly session: string | null;
}

const STATES: readonly SharedSetupState[] = ['next', 'running', 'done', 'failed'];

function isRowText(value: unknown, emptyOk: boolean): value is string {
  if (typeof value !== 'string' || value.length > SETUP_TEXT_MAX) return false;
  if (value.length === 0) return emptyOk;
  return visibleTextRefusal(value) === null;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function keysAre(value: Record<string, unknown>, keys: readonly string[]): boolean {
  const own = Object.keys(value).sort();
  const want = [...keys].sort();
  return own.length === want.length && own.every((key, i) => key === want[i]);
}

/** One row, every field to its rule, or null. */
function rowOf(raw: unknown, id: RowId): SharedSetupRow | null {
  if (!isPlainObject(raw) || !keysAre(raw, ['id', 'state', 'label', 'detail', 'percent', 'sub'])) return null;
  if (raw['id'] !== id) return null;
  const state = raw['state'];
  if (typeof state !== 'string' || !(STATES as readonly string[]).includes(state)) return null;
  if (!isRowText(raw['label'], false) || !isRowText(raw['detail'], true)) return null;
  const percent = raw['percent'];
  if (percent !== null && (typeof percent !== 'number' || !Number.isInteger(percent) || percent < 0 || percent > 100)) return null;
  const sub = raw['sub'];
  if (sub !== null && !isRowText(sub, false)) return null;
  return {
    id,
    state: state as SharedSetupState,
    label: raw['label'] as string,
    detail: raw['detail'] as string,
    percent: percent as number | null,
    sub: sub as string | null
  };
}

/** An absolute folder in its one spelling. */
function isFolder(value: unknown): value is string {
  if (typeof value !== 'string' || value.length < 2 || value.length > 1_024) return false;
  // eslint-disable-next-line no-control-regex
  if (!value.startsWith('/') || value.endsWith('/') || /[\u0000-\u001f\u007f]/.test(value)) return false;
  return posix.normalize(value) === value;
}

/** An https remote in the one spelling `normalizeCloneUrl` answers for it, so it carries no credential. */
export function isHttpsRemote(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2_048 || !value.startsWith('https://')) return false;
  return normalizeCloneUrl(value)?.url === value;
}

/**
 * The setup block of a join record, read WHOLE, or null: then the setup starts
 * from the join alone, which asks the network again and loses nothing.
 */
export function setupRecordOf(raw: unknown): SetupRecord | null {
  if (!isPlainObject(raw) || !keysAre(raw, ['v', 'rows', 'remote', 'folder', 'started', 'session'])) return null;
  if (raw['v'] !== 1) return null;
  const rowsRaw = raw['rows'];
  if (!Array.isArray(rowsRaw) || rowsRaw.length !== SETUP_ROW_IDS.length) return null;
  const rows: SharedSetupRow[] = [];
  for (let i = 0; i < SETUP_ROW_IDS.length; i += 1) {
    const row = rowOf(rowsRaw[i], SETUP_ROW_IDS[i] as RowId);
    if (row === null) return null;
    rows.push(row);
  }
  const remote = raw['remote'];
  if (remote !== null && !isHttpsRemote(remote)) return null;
  const folder = raw['folder'];
  if (folder !== null && !isFolder(folder)) return null;
  if (typeof raw['started'] !== 'boolean') return null;
  const session = raw['session'];
  if (session !== null && (typeof session !== 'string' || session.length === 0 || session.length > 256)) return null;
  return { v: 1, rows, remote: remote as string | null, folder: folder as string | null, started: raw['started'], session: session as string | null };
}

// ---------------------------------------------------------------------------
// Pure pieces
// ---------------------------------------------------------------------------

/** `16:02`: 24-hour local time, the rule `sharing-copy.ts`'s `clockOf` follows. */
function clockOf(at: number): string {
  const d = new Date(at);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** A folder as the rows draw it: `~/<name>` under this Mac's home. */
export function shownFolder(folder: string, home: string): string {
  if (folder === home) return '~';
  if (home.length > 1 && folder.startsWith(`${home}/`)) return `~${folder.slice(home.length)}`;
  return displayPath(folder);
}

/** A text cut to the rows' bound at a whole character, its first line only. */
function rowText(text: string): string {
  const first = text.split(/\r?\n/)[0]?.trim() ?? '';
  const cut = Array.from(first).slice(0, 200).join('');
  return visibleTextRefusal(cut) === null ? cut : '';
}

/** A version as the scan read it, its number alone (`2.1.226 (Claude Code)` reads `2.1.226`). */
export function versionWordOf(version: string | null): string {
  if (version === null) return '';
  const number = /^v?(\d+(?:\.\d+)+)/.exec(version.trim());
  if (number !== null) return number[1] ?? '';
  return rowText(version).slice(0, 32);
}

/** The files of a tree's rules half, tree paths kept (`rules/…`). */
export function rulesFilesOf(files: readonly TreeFile[]): TreeFile[] {
  return files.filter((f) => f.path.startsWith(RULES_PREFIX));
}

/** The share id this Mac's folder marker names for one join: the `member` row's id (D1), by the manifest's one composer. */
export function memberShareIdOf(joinId: string): string {
  return sharedProjectIdOf({ role: 'member', joinId });
}

/**
 * The project's own name as a folder in the home (D18; Phase 379.2,
 * build/p3792/SPEC.md D6), or null: the name trimmed, when the clone engine
 * takes it as a folder name (`validateProjectName`), it is not led by a dot and
 * it is visible text. A dot folder in the home is read by the person's shell
 * and tools, so a name another Mac chose may not place code there.
 */
export function ownFolderNameOf(name: string): string | null {
  const own = name.trim();
  return validateProjectName(own) === null && !own.startsWith('.') && visibleTextRefusal(own) === null ? own : null;
}

/**
 * The folder name the code is cloned under (D18): the project's own name
 * ({@link ownFolderNameOf}); else the remote's own name, then `shared-project`.
 */
export function cloneNameOf(name: string, remote: string | null): string {
  const own = ownFolderNameOf(name);
  if (own !== null) return own;
  const suggested = remote === null ? null : (normalizeCloneUrl(remote)?.suggestedName ?? null);
  if (suggested !== null && validateProjectName(suggested) === null && !suggested.startsWith('.') && visibleTextRefusal(suggested) === null) {
    return suggested;
  }
  return 'shared-project';
}

// ---------------------------------------------------------------------------
// THE ONE FOLDER RULE (D18; Phase 379.2, build/p3792/SPEC.md D6 to D9). The
// setup's walk ({@link chooseFolder}) and the join sheet's Into row
// ({@link intoOf}) both read {@link cloneFolderPlan}, so the sheet cannot name
// a folder by another rule than the one the code goes in by.
// ---------------------------------------------------------------------------

/**
 * Whether a folder holds its own `.git`, read through `./disk.ts` (`kindAt`):
 * the adoption test's first half. Since Phase 383 (build/p383/SPEC.md D3 c) a
 * `.git` FOLDER or a worktree's `.git` FILE, whose worktree git's own list must
 * then name (`./copies.ts`); never a `.git` that is itself a link. The folder
 * itself is read where it really is, as `./disk.ts` reads every folder.
 */
export function holdsClone(folder: string): boolean {
  const kind = kindAt(join(folder, '.git'));
  return kind === 'folder' || kind === 'file';
}

/** The folders the code may go in, in the order the setup tries them. */
export interface CloneFolderPlan {
  /**
   * `<home>/<name>` when it holds its own `.git` folder and its `.tortie-shared`
   * is one the plan's `admits` takes (Phase 379.6, D2: absent, or this share's),
   * adopted when it is a clone of the share's remote; else null.
   */
  readonly adopt: string | null;
  /** The folder the join recorded, when it is a folder in its one spelling directly in the home and not led by a dot, else null. */
  readonly recorded: string | null;
  /** The first free `<home>/<name>`, then `<home>/<name>-<n>` (`cloneFolderFor`), or null when none is free. */
  readonly free: string | null;
}

/**
 * THE PLAN. Its folder name is the project's own ({@link ownFolderNameOf}),
 * and once the share's remote is known {@link cloneNameOf}'s, which falls back
 * to the remote's own name. Null when no folder name is known yet (a name the
 * home refuses, before the remote is known) or it names no folder at all. Pure
 * but for the three questions it is handed; `admits` (Phase 379.6, D2) is
 * asked only of a candidate that holds its own `.git` folder.
 */
export function cloneFolderPlan(
  input: { readonly name: string; readonly home: string; readonly remote: string | null; readonly recorded: string | null },
  ask: { taken(path: string): boolean; holdsClone(folder: string): boolean; admits(folder: string): boolean }
): CloneFolderPlan | null {
  const { home, recorded } = input;
  const folderName = input.remote === null ? ownFolderNameOf(input.name) : cloneNameOf(input.name, input.remote);
  if (folderName === null) return null;
  const bare = join(home, folderName);
  const plan: CloneFolderPlan = {
    adopt: ask.holdsClone(bare) && ask.admits(bare) ? bare : null,
    recorded: recorded !== null && isFolder(recorded) && dirname(recorded) === home && !basename(recorded).startsWith('.') ? recorded : null,
    free: cloneFolderFor(folderName, home, (path) => ask.taken(path))
  };
  return plan.adopt === null && plan.recorded === null && plan.free === null ? null : plan;
}

/**
 * THE INTO ROW (Phase 379.2, D6 to D9): the plan read before Join, when the
 * share's remote is not known and the join has recorded nothing. Null when it
 * names no free folder (a name the home refuses, D8; none free, D9); else
 * `folder`, the first free, which the code goes in unless it adopts, and
 * `existing`, `~/<name>` when that holds its own `.git` folder, which the setup
 * adopts exactly when it is a clone of the share's remote (D7). Both in the
 * Code row's own spelling. Since Phase 379.6 (build/p3796/SPEC.md D4) the
 * candidate must also hold no `.tortie-shared`: the plan's `admits` is asked
 * with NO share, because the join's own share is made from keys made at Join,
 * so before Join no marker can be its own, and a copy holding any shared
 * folder is one the setup passes over.
 */
export function intoOf(name: string, home: string): { folder: string; existing: string | null } | null {
  const plan = cloneFolderPlan(
    { name, home, remote: null, recorded: null },
    { taken: (path) => deps.taken(path), holdsClone, admits: (folder) => sharedFolderAdmits(folder, null) }
  );
  if (plan === null || plan.free === null) return null;
  const existing = plan.adopt === null || plan.adopt === plan.free ? null : shownFolder(plan.adopt, home);
  return { folder: shownFolder(plan.free, home), existing };
}

/** Where the setup stands, as his Mac's hub is told it (the `setup` op's step, D5). */
export function setupStepOf(setup: Pick<SharedSetup, 'rows' | 'ready' | 'started'>): { step: SetupStep; percent: number | null } {
  const state = (id: RowId): SharedSetupState => setup.rows.find((r) => r.id === id)?.state ?? 'next';
  if (setup.started || (setup.ready && state('keys') === 'done')) return { step: 'ready', percent: null };
  if (state('folder') !== 'done') return { step: 'folder', percent: null };
  if (state('remote') !== 'done' || state('code') !== 'done') {
    const code = setup.rows.find((r) => r.id === 'code');
    return { step: 'code', percent: code?.state === 'running' ? code.percent : null };
  }
  return { step: 'keys', percent: null };
}

/** The changed files between two rules versions, by tree path: before null for a new file, after null for a deleted one. */
function changedFiles(before: readonly TreeFile[] | null, after: readonly TreeFile[]): SharedRulesReview['files'] {
  const old = new Map((before ?? []).map((f) => [f.path, f.text] as const));
  const now = new Map(after.map((f) => [f.path, f.text] as const));
  const paths = [...new Set([...old.keys(), ...now.keys()])].sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
  const out: SharedRulesReview['files'] = [];
  for (const path of paths) {
    const was = old.get(path) ?? null;
    const is = now.get(path) ?? null;
    if (was === is) continue;
    out.push({ path, before: before === null ? null : was, after: is });
  }
  return out;
}


// ---------------------------------------------------------------------------
// The accepted rules, kept beside the record that seals their version
// ---------------------------------------------------------------------------

/** The accepted version on record for a join, or null. The seal covers the id and the hash, so the hash is the person's. */
export function acceptedRulesVersion(joinId: string): string | null {
  try {
    const state = deps.records.read();
    if (!state.sealKnown) return null;
    const row = state.rows[sharedRulesRecordId(joinId)];
    if (row === undefined || row.id !== sharedRulesRecordId(joinId) || row.algorithm !== RULES_VERSION_ALGORITHM) return null;
    return RULES_VERSION_ID.test(row.hash) ? row.hash : null;
  } catch {
    return null;
  }
}

/**
 * The accepted rules files, or null. The file is Tortie's own plain JSON, so
 * it is believed only when its files hash to the version the SEALED record
 * names: a copy an agent rewrote reads as nothing, never as accepted.
 */
function readAccepted(joinId: string, version: string): TreeFile[] | null {
  try {
    const text = ownRead(deps.acceptedPath(joinId));
    if (text === null) return null;
    const raw: unknown = JSON.parse(text);
    if (!isPlainObject(raw) || raw['version'] !== version || !Array.isArray(raw['files'])) return null;
    const files: TreeFile[] = [];
    for (const f of raw['files'] as unknown[]) {
      if (!isPlainObject(f) || typeof f['path'] !== 'string' || typeof f['text'] !== 'string') return null;
      files.push({ path: f['path'], text: f['text'] });
    }
    if (rulesProblem(files) !== null || rulesVersionOf(files) !== version) return null;
    return files;
  } catch {
    return null;
  }
}

/** Keep the accepted files, 0600 in a folder narrowed to 0700. False when it could not. */
function writeAccepted(joinId: string, version: string, files: readonly TreeFile[]): boolean {
  // 0600 in a folder made 0700 and narrowed every time, a temp then a rename, through `./disk.ts`.
  if (ownWrite(deps.acceptedPath(joinId), `${JSON.stringify({ version, files: files.map((f) => ({ path: f.path, text: f.text })) })}\n`, 0o600)) return true;
  sharingLog.warn('could not keep the accepted rules');
  return false;
}

// ---------------------------------------------------------------------------
// The state
// ---------------------------------------------------------------------------

interface Run {
  readonly joinId: string;
  join: SetupJoin;
  rows: Map<RowId, SharedSetupRow>;
  remote: string | null;
  folder: string | null;
  started: boolean;
  session: string | null;
  /** The clone in flight, or null. */
  cloneId: string | null;
  /** The last key names read, or null before a release (or before the first read). */
  names: readonly string[] | null;
  /** When the key names were last asked for. */
  keysAskedAt: number;
  tree: SetupTree | null;
  advancing: boolean;
  again: boolean;
  lastAttempt: number;
  starting: Promise<SharedStartResult> | null;
  /**
   * The line the press in flight named, kept once it started the session
   * (Phase 379.1's fix round): another press is answered with that press's
   * session only when it names the same line. Undefined until a press of this
   * process began; never written into the record, so a session a relaunch read
   * back is answered as it always was.
   */
  startLine: string | null | undefined;
  /** The last review this join announced, so one change asks once. */
  reviewKey: string | null;
  /** The rules version this run last materialized. */
  materialized: string | null;
  /** The record last written, as JSON, so a progress tick writes nothing. */
  saved: string | null;
  /** The setup last published, as JSON. */
  published: string | null;
  reported: { step: SetupStep; percent: number | null } | null;
  /** The pass in flight, which a press awaits so its answer is read after the pass that saw it (Phase 383). */
  passDone: Promise<void> | null;
  // ---- Phase 383 (build/p383/SPEC.md D7 to D16) ----
  /** The person's choice (the record's), or null for Tortie's default (D7). Never replaced by the default. */
  choice: SharedCopyChoice | null;
  /** True while the code is in a copy the setup ADOPTED and Start has not run: nothing is written there (D12). */
  hold: boolean;
  /** The adopted folder's identity as the setup read it when it chose it, in this process (D14). */
  identity: CopyIdentity | null;
  /** The adopted folder is a link at its name (`~/<name>` or the recorded folder, read as the parent reads them). */
  viaLink: boolean;
  /** The adopted copy's `<branch> · …` line, the Code row's second line (§5). */
  copyLine: string | null;
  /** The adopted copy's branch and count as this process read them, or null (a relaunch keeps the line alone). */
  copyState: { branch: string | null; changes: number | null } | null;
  /** The sentence a choice that does not pass is said with, under the rows (D5, D14), or null. */
  copySentence: string | null;
  /** A clone Tortie finished for a fresh choice in this process: a fresh choice again goes back to it (D11). */
  ownClone: string | null;
  /** The last reading's copies for this join, as the press was answered (D9). */
  lastCopies: SharedCopies | null;
  /**
   * THE FIX ROUND (the matrix's M18): the choice was pressed after Join in this process, over copies read against
   * the share's remote, so it is never replaced; a choice carried from before Join is not, until it is the code's folder.
   */
  choiceSure: boolean;
}

const runs = new Map<string, Run>();
const setupListeners = new Set<(setup: SharedSetup) => void>();
const reviewListeners = new Set<(pending: SharedReviewPending) => void>();
/**
 * THE FIX ROUND (lens C): told once, when Start made a join's session, whichever
 * window pressed it; and since Phase 379.2 on each Open of a started join.
 */
const startedListeners = new Set<(started: SharedStarted) => void>();
let disposed = false;

function freshRows(join: SetupJoin): Map<RowId, SharedSetupRow> {
  const rows = new Map<RowId, SharedSetupRow>();
  const put = (row: SharedSetupRow): void => {
    rows.set(row.id as RowId, row);
  };
  put(joinedRow(join));
  put(makeRow('folder', 'running', ROW_FOLDER, ''));
  put(makeRow('remote', 'next', ROW_REMOTE, WORD_NEXT));
  put(makeRow('code', 'next', ROW_CODE, WORD_NEXT));
  put(makeRow('keys', 'next', ROW_KEYS, keysWaiting(join.from)));
  put(makeRow('claude', 'running', ROW_CLAUDE, ''));
  return rows;
}

/** The first row: the join's own, done, its time. */
function joinedRow(join: SetupJoin): SharedSetupRow {
  return makeRow('joined', 'done', joinedLabel(join.from), clockOf(join.joinedAt));
}

function runOf(join: SetupJoin): Run {
  const record = setupRecordOf(join.setup);
  const rows = freshRows(join);
  if (record !== null) for (const row of record.rows) rows.set(row.id as RowId, row);
  // The first row is the join's own: never a stale copy of it.
  rows.set('joined', joinedRow(join));
  return {
    joinId: join.id,
    join,
    rows,
    remote: record?.remote ?? null,
    folder: record?.folder ?? null,
    started: record?.started ?? false,
    session: record?.session ?? null,
    cloneId: null,
    names: null,
    keysAskedAt: 0,
    tree: null,
    advancing: false,
    again: false,
    lastAttempt: 0,
    starting: null,
    startLine: undefined,
    reviewKey: null,
    materialized: null,
    saved: record === null ? null : savedTextOf(record, join.choice ?? null, join.hold === true),
    published: null,
    reported: null,
    passDone: null,
    choice: join.choice ?? null,
    hold: join.hold === true,
    identity: null,
    viaLink: false,
    copyLine: record?.rows.find((r) => r.id === 'code')?.sub ?? null,
    copyState: null,
    copySentence: null,
    ownClone: null,
    lastCopies: null,
    choiceSure: false
  };
}

/** What a write of the record is compared by: the setup block, the choice and the hold (Phase 383, D16). */
function savedTextOf(record: SetupRecord, choice: SharedCopyChoice | null, hold: boolean): string {
  return JSON.stringify([record, choice, hold]);
}

/** Each row's own label, drawn when a composed one (a host, his Mac's name) is not text Tortie draws. */
const ROW_FALLBACK: Readonly<Record<RowId, string>> = {
  joined: 'Joined',
  folder: ROW_FOLDER,
  remote: ROW_REMOTE,
  code: ROW_CODE,
  keys: ROW_KEYS,
  claude: ROW_CLAUDE
};

/** One row, every string held to the rows' own rule here, so the record a relaunch reads holds only text it accepts. */
function makeRow(id: RowId, state: SharedSetupState, label: string, detail: string, percent: number | null = null, sub: string | null = null): SharedSetupRow {
  const sure = sub === null ? null : rowText(sub);
  return {
    id,
    state,
    label: rowText(label) || ROW_FALLBACK[id],
    detail: rowText(detail),
    percent,
    sub: sure === null || sure.length === 0 ? null : sure
  };
}

function setRow(run: Run, id: RowId, state: SharedSetupState, label: string, detail: string, percent: number | null = null, sub: string | null = null): void {
  run.rows.set(id, makeRow(id, state, label, detail, percent, sub));
}

function rowState(run: Run, id: RowId): SharedSetupState {
  return run.rows.get(id)?.state ?? 'next';
}

function readyOf(run: Run): boolean {
  return (['joined', 'folder', 'remote', 'code', 'claude'] as const).every((id) => rowState(run, id) === 'done');
}

/** The setup as the sheet draws it. */
function setupOf(run: Run): SharedSetup {
  const ready = readyOf(run);
  return {
    joinId: run.joinId,
    name: run.join.name,
    from: run.join.from,
    folder: run.folder ?? run.join.clone ?? '',
    rows: SETUP_ROW_IDS.map((id) => run.rows.get(id) ?? { id, state: 'next', label: id, detail: WORD_NEXT, percent: null, sub: null }),
    ready,
    started: run.started,
    // Phase 379.1 (D3): the line is the argv's, read at every publish, never `launchDefaults`'.
    line: ready && !run.started ? lineFor(argsNow()) : null,
    // Phase 383 (D9): appended, only before Start once the remote is known.
    ...(copiesOnSheet(run) ? { copies: setupCopiesOf(run) } : {})
  };
}

/** Phase 383 (D9): the Code row draws its press before Start, once the share's remote is known. */
function copiesOnSheet(run: Run): boolean {
  return !run.started && run.remote !== null && rowState(run, 'remote') === 'done';
}

/**
 * Phase 383 (D9): what the setup sheet is handed between presses: the copy the
 * code is in when it was adopted, the fresh folder, the person's choice and
 * any sentence. The whole list is read at the press ({@link copiesFor}).
 */
function setupCopiesOf(run: Run): SharedCopies {
  const target = `j:${run.joinId}`;
  const home = deps.home();
  const copies: SharedCopy[] = [];
  if (run.hold && run.folder !== null && rowState(run, 'code') === 'done') {
    copies.push({
      id: copyIdFor(target, run.folder),
      folder: shownFolder(run.folder, home),
      branch: run.copyState?.branch ?? null,
      changes: run.copyState?.changes ?? null
    });
  }
  return { copies, fresh: freshShownOf(run), chosen: chosenOf(run, target), sentence: run.copySentence, sure: true };
}

/** D9: what the person chose, as the press answers it: a copy's id, `fresh`, or null for Tortie's own choice. */
function chosenOf(run: Run, target: string): string | null {
  if (run.choice === null) return null;
  if ('fresh' in run.choice) return 'fresh';
  return copyIdFor(target, run.choice.folder);
}

/**
 * The person's own Claude Code launch defaults as argv tokens, the read the
 * ready line, a press's two compares and the create each take (Phase 379.1,
 * D3, D6): a copy, or null when the read throws, which draws no line and
 * starts nothing.
 */
function argsNow(): string[] | null {
  try {
    return [...deps.launchArgs()];
  } catch {
    return null;
  }
}

/**
 * The ready line for a read of the launch defaults (Phase 379.1, D3, and its
 * fix round): composed from Claude Code's own launch tokens, which the create
 * adds itself, and the launch defaults it is handed, so it says what the
 * session would run with. Null when the launch defaults could not be read, or
 * when nothing the session would run with turns its prompts off. A row read
 * that throws counts no row token, which is what an unconfirmed row would run.
 */
function lineFor(args: readonly string[] | null): string | null {
  if (args === null) return null;
  let row: readonly string[] = [];
  try {
    row = [...deps.claudeRowArgs()];
  } catch {
    row = [];
  }
  return startLineOf([...row, ...args]);
}

function recordOf(run: Run): SetupRecord {
  return {
    v: 1,
    rows: SETUP_ROW_IDS.map((id) => {
      const row = run.rows.get(id) ?? { id, state: 'next' as const, label: id, detail: WORD_NEXT, percent: null, sub: null };
      // A running clone's tick is not a change of state: its last ticked text is not kept.
      return row.state === 'running' ? { ...row, detail: '', percent: null, sub: null } : row;
    }),
    remote: run.remote,
    folder: run.folder,
    started: run.started,
    session: run.session
  };
}

/**
 * Write the record when a state changed (never for a progress tick), within
 * the join record's bound: the setup block, the folder, and since Phase 383
 * (D16) the person's choice and the hold. True when the record holds it.
 */
function persist(run: Run): boolean {
  if (disposed) return false;
  const record = recordOf(run);
  const text = savedTextOf(record, run.choice, run.hold);
  if (text === run.saved) return true;
  // The client's own bound: a block past it would make the joins file drop the whole orchestrator block.
  if (Buffer.byteLength(JSON.stringify(record), 'utf8') > SHARED_SETUP_MAX_BYTES) {
    sharingLog.warn('the setup rows were too long to keep');
    return false;
  }
  try {
    if (deps.saveJoin(run.joinId, { setup: record, clone: run.folder ?? run.join.clone, choice: run.choice, hold: run.hold })) {
      run.saved = text;
      return true;
    }
  } catch {
    sharingLog.warn('could not keep the setup rows');
  }
  return false;
}

/** Report the step to his Mac's hub when it moved; the coordinator spaces the ops (`noteMemberSetup`), each one hub commit. */
function report(run: Run, setup: SharedSetup): void {
  const { step, percent } = setupStepOf(setup);
  const last = run.reported;
  if (last !== null && last.step === step && last.percent === percent) return;
  run.reported = { step, percent };
  try {
    deps.report(run.joinId, step, percent);
  } catch {
    sharingLog.warn('could not tell the hub where the setup stands');
  }
}

/** Say what changed: the sheet, the record, the hub. */
function publish(run: Run): void {
  if (runs.get(run.joinId) !== run) return;
  const setup = setupOf(run);
  const text = JSON.stringify(setup);
  persist(run);
  report(run, setup);
  if (text === run.published) return;
  run.published = text;
  for (const cb of [...setupListeners]) {
    try {
      cb(setup);
    } catch {
      sharingLog.warn('a listener of the setup failed');
    }
  }
}

/**
 * Send the setup to every window again, whatever was last sent (Phase 379.1,
 * D6): a press that named another line than main would draw now came from a
 * sheet showing an old one, and main cannot know what a window holds, so the
 * face is moved to the line its next press will carry.
 */
function resend(run: Run): void {
  run.published = null;
  publish(run);
}

// ---------------------------------------------------------------------------
// Advancing the rows
// ---------------------------------------------------------------------------

/**
 * One pass at a time per join; a call during a pass asks for one more, and
 * answers the pass in flight, which runs that one more before it ends (so a
 * press that awaits it reads what the pass that saw it did, Phase 383).
 */
function advance(run: Run): Promise<void> {
  if (run.advancing) {
    run.again = true;
    return run.passDone ?? Promise.resolve();
  }
  run.advancing = true;
  const done = (async (): Promise<void> => {
    try {
      do {
        run.again = false;
        await advanceOnce(run);
      } while (run.again && !disposed && runs.get(run.joinId) === run);
    } catch {
      sharingLog.warn('a setup pass failed');
    } finally {
      run.advancing = false;
    }
  })();
  run.passDone = done;
  return done;
}

async function advanceOnce(run: Run): Promise<void> {
  if (disposed) return;
  const join = deps.join(run.joinId);
  if (join === null) {
    dropRun(run);
    return;
  }
  run.join = join;
  run.lastAttempt = deps.now();
  const tree = deps.tree(run.joinId);
  run.tree = tree;
  advanceFolder(run, tree);
  // Phase 383: a done Code row the pass will not keep (another share's copy, or not what the person chose) is
  // drawn as next at once, never as done while the walk that replaces it runs.
  if (run.remote !== null && rowState(run, 'code') === 'done' && run.cloneId === null && !codeKept(run)) {
    setRow(run, 'code', 'next', ROW_CODE, WORD_NEXT);
  }
  publish(run);
  const remoteDone = await advanceRemote(run, tree);
  publish(run);
  if (remoteDone) await advanceCode(run);
  else if (run.cloneId === null && rowState(run, 'code') !== 'done') setRow(run, 'code', 'next', ROW_CODE, WORD_NEXT);
  publish(run);
  if (run.started) afterStart(run);
  publish(run);
}

function advanceFolder(run: Run, tree: SetupTree | null): void {
  if (tree === null) {
    if (rowState(run, 'folder') !== 'done') setRow(run, 'folder', 'running', ROW_FOLDER, '');
    return;
  }
  const rules = rulesFilesOf(tree.files);
  const problem = rulesProblem(rules);
  if (problem !== null) {
    setRow(run, 'folder', 'failed', ROW_FOLDER, folderProblem(problem.path.slice(RULES_PREFIX.length) || problem.path));
    return;
  }
  const held = readState(tree.files).claims.filter((c) => c.key !== RELEASE_KEY).length;
  setRow(run, 'folder', 'done', ROW_FOLDER, folderDone(rules.length, held));
}

/** The third row; true once the remote can be read. */
async function advanceRemote(run: Run, tree: SetupTree | null): Promise<boolean> {
  if (tree === null) {
    if (run.remote === null) setRow(run, 'remote', 'next', ROW_REMOTE, WORD_NEXT);
    return rowState(run, 'remote') === 'done' && run.remote !== null;
  }
  const remote = readState(tree.files).project?.remote ?? null;
  if (!isHttpsRemote(remote)) {
    setRow(run, 'remote', 'failed', ROW_REMOTE, REMOTE_NEEDS_HTTPS);
    return false;
  }
  const host = normalizeCloneUrl(remote)?.host ?? ROW_REMOTE;
  if (run.remote === remote && rowState(run, 'remote') === 'done') return true;
  const cloner = deps.cloner();
  if (cloner === null) {
    setRow(run, 'remote', 'next', host, WORD_NEXT);
    return false;
  }
  setRow(run, 'remote', 'running', host, '');
  publish(run);
  try {
    const read = await cloner.preflight({ raw: remote });
    if (runs.get(run.joinId) !== run) return false;
    run.remote = remote;
    setRow(run, 'remote', 'done', read.host || host, REMOTE_CAN_READ);
    return true;
  } catch (err) {
    if (runs.get(run.joinId) !== run) return false;
    run.remote = remote;
    setRow(run, 'remote', 'failed', host, rowText(sentenceOf(err)) || REMOTE_NEEDS_HTTPS);
    return false;
  }
}

/** The engine's own sentence out of a rejection: its payload's message, never its stack. */
function sentenceOf(err: unknown): string {
  const payload = gmuxErrorPayloadOf(err);
  if (payload !== null) return payload.message;
  if (err instanceof Error) {
    try {
      const parsed: unknown = JSON.parse(err.message);
      if (isPlainObject(parsed) && typeof parsed['message'] === 'string') return parsed['message'];
    } catch {
      // Not the structured form: no sentence of ours to draw.
    }
  }
  return '';
}

/**
 * The folder the code goes in (D18; Phase 379.2 D6; Phase 379.6 D3, D8), since
 * Phase 383 (build/p383/SPEC.md D1, D7, D9, D11) by ONE order, `./copies.ts`'s:
 *
 *   - the person's choice, when there is one, and nothing else: a folder they
 *     chose is adopted when it reads as a copy now, and otherwise answered
 *     with its sentence, never replaced; a fresh copy goes into the clone
 *     Tortie finished for it in this process, else the fresh folder;
 *   - else Tortie's default: since Phase 383.1 (build/p3831/SPEC.md D1, D2,
 *     his ruling "Press required") the first of 0.125.0's two folders,
 *     `~/<name>` and the folder the join recorded in Tortie's own spelling,
 *     that is a COPY of the share's remote, else the fresh folder (the
 *     recorded folder when it is free, else the first free `~/<name>-<n>`).
 *     An open project or a picked folder is never the default: it is used
 *     only on its press.
 *
 * A copy another share holds is passed over and never written, and a walk that
 * passed one over says so once, with no path.
 */
type Chosen =
  | { folder: string; adopt: true; reading: CopyReading; said?: string }
  | { folder: string; adopt: false; said?: string }
  | { folder: string; refusal: string };

/**
 * The one plan (Phase 379.2, D6) as the walk reads it after Join: its recorded
 * folder and its first free one. Since Phase 383 the candidates are read by
 * `./copies.ts`, so the plan is asked here only for those two folders.
 */
function walkPlanOf(run: Run, remote: string | null): CloneFolderPlan | null {
  return cloneFolderPlan(
    { name: run.join.name, home: deps.home(), remote, recorded: run.folder ?? run.join.clone },
    { taken: (path) => deps.taken(path), holdsClone, admits: () => false }
  );
}

/** D7: the folder a fresh copy goes in: the recorded folder when it is free, else the first free one; null when none is. */
function freshFolderOf(plan: CloneFolderPlan | null): string | null {
  if (plan === null) return null;
  if (plan.recorded !== null && !deps.taken(plan.recorded)) return plan.recorded;
  return plan.free;
}

/** D9: the fresh folder as the menu names it: Tortie's own finished clone when the code is in one, else the next fresh folder. */
function freshShownOf(run: Run): string | null {
  const home = deps.home();
  if (!run.hold && run.folder !== null && rowState(run, 'code') === 'done') return shownFolder(run.folder, home);
  if (run.cloneId !== null && run.folder !== null) return shownFolder(run.folder, home);
  // THE FIX ROUND (the matrix's M12b): a fresh choice goes back to the clone Tortie finished for it in this process
  // (`chooseFolder`), so the menu names that clone, never a folder the press would not make.
  const own = ownCloneOf(run);
  if (own !== null) return shownFolder(own, home);
  const fresh = freshFolderOf(walkPlanOf(run, run.remote));
  return fresh === null ? null : shownFolder(fresh, home);
}

/** The clone Tortie finished for a fresh choice in this process, while it still stands, or null (D11). */
function ownCloneOf(run: Run): string | null {
  return run.ownClone !== null && kindAt(run.ownClone) === 'folder' ? run.ownClone : null;
}

/** The asks a reading makes of git, this module's own (the parent's origin read). */
function copyAsk(): CopyAsk {
  return {
    isCloneOf: (folder, remote) => deps.isCloneOf(folder, remote),
    originName: (folder) => deps.originName(folder),
    copyState: (place) => deps.copyState(place)
  };
}

/** What a candidate must be after Join (D3): this join's share's marker or none, and the share's remote. */
function wantAfterJoin(run: Run, remote: string): CopyWant {
  return { shareId: memberShareIdOf(run.joinId), remote, repoName: null };
}

/** Every folder ANOTHER Orchestrator join of this Mac records, its code's and its choice's (D1's `exclude`). */
function otherJoinFolders(except: string | null): string[] {
  const out: string[] = [];
  let ids: readonly string[] = [];
  try {
    ids = deps.joinIds();
  } catch {
    ids = [];
  }
  for (const id of ids) {
    if (id === except) continue;
    let other: SetupJoin | null = null;
    try {
      other = deps.join(id);
    } catch {
      other = null;
    }
    if (other === null) continue;
    if (other.clone !== null) out.push(other.clone);
    const choice = other.choice ?? null;
    if (choice !== null && 'folder' in choice) out.push(choice.folder);
  }
  return out;
}

/** The folders of this Mac's own open projects after Join, through the setup's own core seam (D2), local only. */
function openFolders(): string[] {
  try {
    const core = deps.core();
    return core === null ? [] : localProjectFolders(core.listProjects());
  } catch {
    return [];
  }
}

/**
 * D1 after Join, FOR THE PRESS ALONE (`copiesFor`; Phase 383.1, D1): the
 * candidates in order, the person's chosen folder last as `picked`, and the
 * two the parent already adopted from (`~/<name>` and the recorded folder),
 * which are read as it reads them (`./copies.ts`'s `asToday`). The default
 * walks {@link defaultCandidatesAfterJoin} instead, which lists no project.
 */
function candidatesAfterJoin(
  run: Run,
  remote: string,
  plan: CloneFolderPlan | null,
  picked: string | null,
  leaveOut: readonly (string | null)[]
): { folders: string[]; asToday: string[] } {
  const name = cloneNameOf(run.join.name, remote);
  const bare = join(deps.home(), name);
  const exclude = otherJoinFolders(run.joinId);
  for (const folder of leaveOut) if (folder !== null) exclude.push(folder);
  const recorded = plan?.recorded ?? null;
  const folders = candidateFolders({ bare, recorded, open: openFolders(), picked, exclude });
  return { folders, asToday: recorded === null ? [bare] : [bare, recorded] };
}

/**
 * Phase 383.1 (build/p3831/SPEC.md D2): whether a folder has the spelling of
 * a folder Tortie itself names for this project: directly in the home, its
 * name `<n>` or `<n>-<k>` for `n` one of `names` (the clone name and the
 * project's own) and `k` a whole number from 2 to
 * {@link SHARED_CLONE_SUFFIX_MAX} with no leading zero, compared as spelled.
 * Every folder 0.125.0 recorded has it (`cloneFolderFor`); an open project the
 * parent's default adopted elsewhere does not. Pure string work.
 */
export function defaultFolderShape(folder: string, home: string, names: readonly (string | null)[]): boolean {
  if (typeof folder !== 'string' || dirname(folder) !== home) return false;
  const base = basename(folder);
  for (const n of names) {
    if (n === null || n.length === 0) continue;
    if (base === n) return true;
    if (!base.startsWith(`${n}-`)) continue;
    const k = base.slice(n.length + 1);
    if (!/^[1-9][0-9]*$/.test(k)) continue;
    const value = Number(k);
    if (value >= 2 && value <= SHARED_CLONE_SUFFIX_MAX) return true;
  }
  return false;
}

/** The two names a folder of Tortie's own may carry for this join (D2): the clone name, then the project's own. */
function defaultNamesOf(run: Run, remote: string): string[] {
  const clone = cloneNameOf(run.join.name, remote);
  const own = ownFolderNameOf(run.join.name);
  return own === null || own === clone ? [clone] : [clone, own];
}

/**
 * Phase 383.1 (build/p3831/SPEC.md D1 to D3, his ruling "Press required"):
 * THE DEFAULT'S candidates, exactly 0.125.0's two: `~/<name>`, then the
 * folder the join recorded when it has Tortie's own spelling
 * ({@link defaultFolderShape}). No open project and no picked folder: the
 * default lists no project and runs git nowhere else, so an owner who names
 * the remote of another repository this Mac has open never gets it adopted
 * without a press. Another join's folders are left out, as 383's D1 leaves
 * them. Both are read as the parent reads them (`asToday`).
 */
function defaultCandidatesAfterJoin(run: Run, remote: string, plan: CloneFolderPlan | null): { folders: string[]; asToday: string[] } {
  const home = deps.home();
  const bare = join(home, cloneNameOf(run.join.name, remote));
  const planned = plan?.recorded ?? null;
  const recorded = planned !== null && defaultFolderShape(planned, home, defaultNamesOf(run, remote)) ? planned : null;
  const folders = candidateFolders({ bare, recorded, open: [], picked: null, exclude: otherJoinFolders(run.joinId) });
  return { folders, asToday: recorded === null ? [bare] : [bare, recorded] };
}

async function chooseFolder(run: Run, remote: string): Promise<Chosen | null> {
  const want = wantAfterJoin(run, remote);
  const choice = run.choice;
  // THE ONE PLAN (Phase 379.2, D6): the recorded folder and the first free one, as Into reads them before Join.
  const plan = cloneFolderPlan(
    { name: run.join.name, home: deps.home(), remote, recorded: run.folder ?? run.join.clone },
    { taken: (path) => deps.taken(path), holdsClone, admits: () => false }
  );
  let said: string | undefined;
  if (choice !== null && 'folder' in choice) {
    const asToday = defaultCandidatesAfterJoin(run, remote, plan).asToday.includes(choice.folder);
    const reading = await readCandidate(choice.folder, want, copyAsk(), asToday);
    if (reading.verdict === 'copy') return { folder: choice.folder, adopt: true, reading };
    const sentence = copySentenceOf(reading.verdict) ?? COPY_CHANGED;
    // THE FIX ROUND (the matrix's M18): a copy chosen BEFORE Join was named by its repository's name alone (D8),
    // and Into promised `<copy> or <fresh>`: one that is not this share's copy once the remote is known goes the
    // default's way, its sentence said. A choice read as a copy of this share's remote (pressed after Join in this
    // process, or the folder the code is already in) is never replaced: its sentence is said (D7, D14).
    if (runs.get(run.joinId) !== run) return null;
    if (run.choiceSure || run.folder === choice.folder) return { folder: choice.folder, refusal: sentence };
    run.choice = null;
    said = sentence;
  }
  if (run.choice === null) {
    // Tortie's default (Phase 383.1, D1): the first copy of 0.125.0's two folders, never an open project.
    let passedOver = false;
    const walk = defaultCandidatesAfterJoin(run, remote, plan);
    // THE FIX ROUND (the matrix's M19): the walk has the reading's own bound (D6), so a slow or hostile folder
    // read before a copy delays the Code row by at most that, then the fresh folder is used, as at the parent.
    const began = deps.now();
    for (const folder of walk.folders) {
      if (deps.now() - began >= COPIES_READ_MS) break;
      const reading = await readCandidate(folder, want, copyAsk(), walk.asToday.includes(folder));
      if (runs.get(run.joinId) !== run) return null;
      if (reading.verdict === 'otherShare') passedOver = true;
      if (reading.verdict === 'copy') {
        if (passedOver) sharingLog.info('the setup passed over a copy another share holds');
        return { folder, adopt: true, reading, ...(said === undefined ? {} : { said }) };
      }
    }
    if (passedOver) sharingLog.info('the setup passed over a copy another share holds');
  } else if (ownCloneOf(run) !== null) {
    // A fresh copy chosen again: the clone Tortie finished for it in this process, where it stands (D11).
    return { folder: ownCloneOf(run) as string, adopt: false };
  }
  const fresh = freshFolderOf(plan);
  return fresh === null ? null : { folder: fresh, adopt: false, ...(said === undefined ? {} : { said }) };
}

/**
 * Whether the Code row's done folder is the one the person's choice names.
 * With no choice, since Phase 383.1 (build/p3831/SPEC.md D5) a HELD folder
 * agrees only while it has Tortie's own spelling (`~/<name>` or a recorded
 * `~/<name>-<k>`), so a join the parent's default left in an open project
 * chooses again before Start; Tortie's own clone (not held) agrees.
 */
function agreesWithChoice(run: Run): boolean {
  const choice = run.choice;
  if (choice === null) {
    if (!run.hold) return true;
    const remote = run.remote;
    return remote !== null && run.folder !== null && defaultFolderShape(run.folder, deps.home(), defaultNamesOf(run, remote));
  }
  if ('folder' in choice) return run.folder === choice.folder && run.hold;
  return !run.hold;
}

/**
 * Phase 379.6 (build/p3796/SPEC.md D7): a done row keeps its folder after
 * Start, and before Start only while that folder's `.tortie-shared` is still
 * absent or this share's, so a join stuck on 0.120.0 to 0.122.0 in another
 * share's copy chooses again once, after the update. Since Phase 383 (D9)
 * before Start it also keeps it only while it is what the person chose.
 */
function codeKept(run: Run): boolean {
  return (
    rowState(run, 'code') === 'done' &&
    run.folder !== null &&
    deps.taken(run.folder) &&
    (run.started || (sharedFolderAdmits(run.folder, memberShareIdOf(run.joinId)) && agreesWithChoice(run)))
  );
}

async function advanceCode(run: Run): Promise<void> {
  const remote = run.remote;
  if (remote === null) return;
  if (codeKept(run) && run.folder !== null) {
    // D14: a relaunch reads the held copy's identity at its first pass.
    if (run.hold && run.identity === null) {
      run.viaLink = kindAt(run.folder) === 'link';
      run.identity = identityOf(run.folder, run.viaLink);
    }
    setRow(run, 'code', 'done', ROW_CODE, shownFolder(run.folder, deps.home()), null, run.hold ? run.copyLine : null);
    return;
  }
  if (run.cloneId !== null) return; // a clone is in flight: its frames move the row
  const cloner = deps.cloner();
  if (cloner === null) {
    setRow(run, 'code', 'next', ROW_CODE, WORD_NEXT);
    return;
  }
  const chosen = await chooseFolder(run, remote);
  if (runs.get(run.joinId) !== run) return;
  if (chosen === null) {
    setRow(run, 'code', 'failed', ROW_CODE, CODE_NO_FOLDER);
    return;
  }
  if ('refusal' in chosen) {
    // D9, D14: the person's choice does not pass now: said, never replaced by another folder.
    run.copySentence = chosen.refusal;
    setRow(run, 'code', 'failed', ROW_CODE, shownFolder(chosen.folder, deps.home()));
    return;
  }
  run.copySentence = chosen.said ?? null;
  run.folder = chosen.folder;
  const shown = shownFolder(chosen.folder, deps.home());
  if (chosen.adopt) {
    // D12: an adopted copy is HELD until Start: the coordinator writes nothing into it.
    run.hold = !run.started;
    run.identity = chosen.reading.identity;
    run.viaLink = chosen.reading.viaLink;
    run.copyState = { branch: chosen.reading.branch, changes: chosen.reading.changes };
    run.copyLine = copyLineOf(chosen.reading.branch, chosen.reading.changes);
    const core = deps.core();
    if (core !== null) {
      try {
        await core.addProject(chosen.folder);
      } catch {
        sharingLog.warn('could not open the adopted clone as a project');
      }
    }
    setRow(run, 'code', 'done', ROW_CODE, shown, null, run.hold ? run.copyLine : null);
    codeDone(run);
    return;
  }
  run.hold = false;
  run.identity = null;
  run.viaLink = false;
  run.copyState = null;
  run.copyLine = null;
  if (deps.taken(chosen.folder)) {
    // Tortie's own clone, finished for a fresh choice in this process: where it stands (D11).
    setRow(run, 'code', 'done', ROW_CODE, shown);
    codeDone(run);
    return;
  }
  const cloneId = `setup-${run.joinId}-${randomBytes(4).toString('hex')}`;
  run.cloneId = cloneId;
  setRow(run, 'code', 'running', ROW_CODE, codeRunning(null), 0, codeSub(null, shown));
  publish(run);
  try {
    await cloner.start(
      { cloneId, url: remote, parentDir: dirname(chosen.folder), name: basename(chosen.folder) },
      sinkFor(run, cloneId, chosen.folder)
    );
  } catch (err) {
    if (run.cloneId === cloneId) run.cloneId = null;
    setRow(run, 'code', 'failed', ROW_CODE, rowText(sentenceOf(err)) || WORD_NEXT);
  }
}

/**
 * The Code row is done: the record takes the folder first (so the coordinator
 * reads it from the join), then the coordinator makes the shared folder in it.
 * Nothing is written into a folder before the clone is whole.
 */
function codeDone(run: Run): void {
  publish(run);
  try {
    deps.cloneReady(run.joinId);
  } catch {
    sharingLog.warn('could not hand the clone to the coordinator');
  }
}

/** The setup's sink: every frame moves the Code row, and only the last one is kept. */
function sinkFor(run: Run, cloneId: string, folder: string): SetupCloneSink {
  return {
    key: `setup:${run.joinId}`,
    alive: () => !disposed && runs.get(run.joinId) === run && run.cloneId === cloneId,
    send: (_id, frame) => {
      if (runs.get(run.joinId) !== run || run.cloneId !== cloneId) return;
      const shown = shownFolder(folder, deps.home());
      if (frame.done === true) {
        run.cloneId = null;
        const done = frame as CloneDone;
        if (done.cancelled === true) {
          // A quit's cancel: the record still says running, so the next launch starts again.
          if (!disposed) setRow(run, 'code', 'next', ROW_CODE, WORD_NEXT);
        } else if (done.error !== undefined) {
          setRow(run, 'code', 'failed', ROW_CODE, rowText(done.error.message) || WORD_NEXT);
        } else {
          const path = typeof done.path === 'string' && done.path.length > 0 ? done.path : folder;
          run.folder = path;
          // Phase 383 (D11, D12): Tortie's own clone is not held, and a fresh choice made again goes back to it.
          run.hold = false;
          run.ownClone = path;
          setRow(run, 'code', 'done', ROW_CODE, shownFolder(path, deps.home()));
          codeDone(run);
        }
        publish(run);
        if (!disposed) void advance(run);
        return;
      }
      const progress = frame as CloneProgress;
      const percent = typeof progress.percent === 'number' ? Math.max(0, Math.min(100, Math.round(progress.percent))) : null;
      const bytes = typeof progress.bytes === 'string' && progress.bytes.length <= 32 ? progress.bytes : null;
      setRow(run, 'code', 'running', ROW_CODE, codeRunning(percent), percent ?? 0, codeSub(bytes, shown));
      publish(run);
    }
  };
}

/** Refresh the two rows that are read on their own: the keys and Claude Code. */
async function refreshKeys(run: Run): Promise<void> {
  run.keysAskedAt = deps.now();
  let names: readonly string[] | null = null;
  try {
    names = await deps.keyNames(run.joinId);
  } catch {
    names = null;
  }
  if (runs.get(run.joinId) !== run) return;
  run.names = names === null ? null : [...names].sort();
  if (names === null || names.length === 0) setRow(run, 'keys', 'next', ROW_KEYS, keysWaiting(run.join.from));
  else setRow(run, 'keys', 'done', ROW_KEYS, keysHeld(names.length, run.join.from));
  if (run.started) afterStart(run);
  publish(run);
}

async function refreshClaude(run: Run): Promise<void> {
  let read: { installed: boolean; version: string | null } | null = null;
  try {
    read = await deps.claudeVersion();
  } catch {
    read = null;
  }
  if (runs.get(run.joinId) !== run) return;
  if (read === null || !read.installed) setRow(run, 'claude', 'failed', ROW_CLAUDE, CLAUDE_NOT_INSTALLED);
  else setRow(run, 'claude', 'done', ROW_CLAUDE, versionWordOf(read.version));
  publish(run);
}

/** After Start: a changed rule or new names ask (D21), and a folder deleted underneath gets its accepted rules again (D7). */
function afterStart(run: Run): void {
  const accepted = acceptedRulesVersion(run.joinId);
  const tree = run.tree;
  const pending = tree === null ? null : pendingVersionOf(tree);
  const rulesChanged = accepted !== null && pending !== null && pending !== accepted;
  const acceptedNames = acceptedKeyNames(run.joinId) ?? [];
  const newNames = (run.names ?? []).filter((n) => !acceptedNames.includes(n));
  if (rulesChanged || newNames.length > 0) {
    const key = `${rulesChanged ? (pending ?? '') : ''}|${newNames.join(',')}`;
    if (key !== run.reviewKey) {
      run.reviewKey = key;
      const pendingReview: SharedReviewPending = { joinId: run.joinId, rules: rulesChanged, keys: newNames.length };
      for (const cb of [...reviewListeners]) {
        try {
          cb(pendingReview);
        } catch {
          sharingLog.warn('a listener of the review failed');
        }
      }
    }
  } else {
    run.reviewKey = null;
  }
  if (accepted !== null && run.folder !== null && rowState(run, 'code') === 'done') {
    // A `rules` that is not Tortie's link to the accepted version gets the accepted version again: one deleted
    // underneath (D7) and, since the second fix round, one an agent or a hand replaced by a real folder, which
    // the sessions would otherwise read though nobody accepted it (D21). The materializer takes such a folder
    // away on this Mac alone (the `member` role).
    if (run.materialized !== accepted || deps.linkedVersion(join(run.folder, SHARED_FOLDER_NAME), 'rules') !== accepted) {
      const files = readAccepted(run.joinId, accepted);
      if (files !== null && writeRules(run, accepted, files)) run.materialized = accepted;
    }
  }
}

/** The member's tree as the coordinator holds it NOW (a press reads the latest, never the last pass's). */
function currentTree(run: Run): SetupTree | null {
  try {
    const tree = deps.tree(run.joinId);
    if (tree !== null) run.tree = tree;
  } catch {
    // The last pass's tree stands.
  }
  return run.tree;
}

/** The pending rules version of a tree, or null when its rules half is not a version. */
function pendingVersionOf(tree: SetupTree): string | null {
  const rules = rulesFilesOf(tree.files);
  return rulesProblem(rules) === null ? rulesVersionOf(rules) : null;
}

/** Materialize one accepted version into the clone's shared folder. */
function writeRules(run: Run, version: string, files: readonly TreeFile[]): boolean {
  if (run.folder === null) return false;
  try {
    const made = deps.ensureFolder(run.folder, memberShareIdOf(run.joinId));
    if (!made.ok) return false;
    return deps.materialize(made.dir, version, files, 'rules', 'member');
  } catch {
    sharingLog.warn('could not write the rules');
    return false;
  }
}

function dropRun(run: Run): void {
  if (runs.get(run.joinId) !== run) return;
  runs.delete(run.joinId);
  const cloneId = run.cloneId;
  run.cloneId = null;
  if (cloneId !== null) deps.cloner()?.cancel(cloneId);
}

/** The run of one Orchestrator join, made from its record when the run has none yet. `fresh` when it was made now. */
function ensureRun(named: string): { run: Run; fresh: boolean } | null {
  const joinId = idOf(named);
  if (disposed || joinId === null) return null;
  ensureSubscriptions();
  const known = runs.get(joinId);
  if (known !== undefined) return { run: known, fresh: false };
  const join = deps.join(joinId);
  if (join === null || join.id !== joinId) return null;
  const run = runOf(join);
  runs.set(joinId, run);
  return { run, fresh: true };
}

/** The run of a join, begun when it is new. */
function runFor(joinId: string): Run | null {
  const got = ensureRun(joinId);
  if (got === null) return null;
  if (got.fresh) kick(got.run, true);
  return got.run;
}

/** Read the rows again: the keys and the folder always, Claude Code when the run is new or asked again. */
function kick(run: Run, claude: boolean): void {
  if (claude) void refreshClaude(run);
  void refreshKeys(run);
  void advance(run);
}

// ---------------------------------------------------------------------------
// The surface
// ---------------------------------------------------------------------------

/** One join's setup, or null for a join that is not an Orchestrator. Reading it resumes a setup the run has not begun. */
export function setupFor(joinId: string): SharedSetup | null {
  const got = ensureRun(joinId);
  if (got === null) return null;
  const { run, fresh } = got;
  if (fresh) {
    kick(run, true);
  } else {
    const failed = SETUP_ROW_IDS.some((id) => rowState(run, id) === 'failed');
    // There is no Retry press: reading the sheet again, a while after a row failed, is the retry.
    if (failed && !run.advancing && deps.now() - run.lastAttempt >= SETUP_RETRY_MS) kick(run, true);
    // A release kept since the last read shows on the next read of the sheet, whoever forgot to say so.
    else if (deps.now() - run.keysAskedAt >= SETUP_KEYS_ASK_MS) void refreshKeys(run);
  }
  return setupOf(run);
}

/** An Orchestrator join was stored (`./sessions.ts`): begin, or go on with, its setup. */
export function beginSetup(joinId: string): void {
  const got = ensureRun(joinId);
  if (got !== null) kick(got.run, got.fresh);
}

/** The member's cache moved, or a release was kept (the member's hold loop): the rows are read again. */
export function noteSetupMoved(joinId: string): void {
  beginSetup(joinId);
}

/** Resume every Orchestrator join's setup (the boot's), and drop accepted copies whose join is gone. */
export function startSetups(): void {
  disposed = false;
  let ids: readonly string[] = [];
  try {
    ids = deps.joinIds();
  } catch {
    ids = [];
  }
  for (const id of ids) beginSetup(id);
  // No accepted copies yet is nothing to drop.
  const dir = dirname(deps.acceptedPath('0'.repeat(16)));
  for (const name of ownList(dir)) {
    const id = /^([0-9a-f]{16})\.json$/.exec(name)?.[1];
    if (id !== undefined && !ids.includes(id)) ownRemove(join(dir, name));
  }
}

/** A join was left, or stays a Sessions join: its setup stops and its accepted copy goes. Nothing in the clone is touched. */
export function forgetSetup(named: string): void {
  const joinId = idOf(named);
  if (joinId === null) return;
  const run = runs.get(joinId);
  if (run !== undefined) dropRun(run);
  forgetCopyIds(`j:${joinId}`);
  ownRemove(deps.acceptedPath(joinId));
}

/** The quit's: no more passes, and the setup's clone is cancelled through the engine (its temporary folder removed). */
export async function disposeSetup(timeoutMs = SETUP_DISPOSE_MS): Promise<void> {
  disposed = true;
  const cloner = deps.cloner();
  for (const run of runs.values()) {
    const cloneId = run.cloneId;
    if (cloneId !== null) cloner?.cancel(cloneId);
  }
  if (cloner !== null) {
    try {
      await cloner.dispose(timeoutMs);
    } catch {
      sharingLog.warn('the setup clone did not stop in time');
    }
  }
}

export function onSetup(cb: (setup: SharedSetup) => void): () => void {
  setupListeners.add(cb);
  return () => setupListeners.delete(cb);
}

/** A changed rule or new key names wait for Review (D21): the `sharing:review` event's one fact. */
export function onReview(cb: (pending: SharedReviewPending) => void): () => void {
  reviewListeners.add(cb);
  return () => reviewListeners.delete(cb);
}

/** The folder the code is in, once the Code row is done; null before (the shared folder is never made before the clone). */
export function clonedFolderOf(named: string): string | null {
  const joinId = idOf(named);
  const run = joinId === null ? undefined : runs.get(joinId);
  return run !== undefined && rowState(run, 'code') === 'done' ? run.folder : null;
}

/**
 * What Review shows (D20, D21). Before Start: the pending version's files
 * whole and the names held. After Start: the files that differ from the
 * accepted version and the names when one is new; null when nothing waits.
 */
export function review(named: string): SharedRulesReview | null {
  const run = runFor(named);
  const tree = run === null ? null : currentTree(run);
  if (run === null || tree === null) return null;
  const joinId = run.joinId;
  const rules = rulesFilesOf(tree.files);
  if (rulesProblem(rules) !== null) return null;
  const version = rulesVersionOf(rules);
  if (!run.started) {
    return { joinId, from: run.join.from, version, files: changedFiles(null, rules), keyNames: run.names === null ? null : [...run.names] };
  }
  const accepted = acceptedRulesVersion(joinId);
  const before = accepted === null ? null : readAccepted(joinId, accepted);
  const files = accepted === version ? [] : changedFiles(before, rules);
  // After Start only the names not accepted yet wait: they are what the sheet lists and Accept takes.
  const acceptedNames = acceptedKeyNames(joinId) ?? [];
  const newNames = (run.names ?? []).filter((n) => !acceptedNames.includes(n));
  const keyNames = newNames.length > 0 ? newNames : null;
  if (files.length === 0 && keyNames === null) return null;
  return { joinId, from: run.join.from, version, files, keyNames };
}

/** Record a rules version as accepted, over the lines the person read, and keep its files. */
function recordRules(run: Run, version: string, rules: readonly TreeFile[], lines: readonly string[]): boolean {
  const state = deps.records.read();
  if (!state.sealKnown) return false;
  const record: ConfirmRecord = {
    id: sharedRulesRecordId(run.joinId),
    hash: version,
    algorithm: RULES_VERSION_ALGORITHM,
    at: deps.now(),
    lines: [...lines]
  };
  if (!deps.records.write({ ...state.rows, [record.id]: record })) return false;
  writeAccepted(run.joinId, version, rules);
  return true;
}

/** Record a name set as accepted, through the keys module's one composer. */
function recordKeys(run: Run, names: readonly string[]): boolean {
  const state = deps.records.read();
  if (!state.sealKnown) return false;
  const record = sharedKeysConfirmRecord(run.joinId, names, deps.now());
  return deps.records.write({ ...state.rows, [record.id]: record });
}

/** Accept a changed rule (D21): the version READ, recorded, then its files. False when it moved or could not be recorded. */
export function acceptRules(named: string, versionRead: string): boolean {
  const run = runFor(named);
  // THE FIX ROUND (the attack's A5): the review is offered after Start alone; before it, Start records the rules and
  // a held copy is written nothing (D12), so a press through the channel alone accepts nothing.
  if (run === null || !run.started || run.hold) return false;
  const tree = currentTree(run);
  if (tree === null || typeof versionRead !== 'string') return false;
  const rules = rulesFilesOf(tree.files);
  if (rulesProblem(rules) !== null) return false;
  const version = rulesVersionOf(rules);
  if (version !== versionRead) return false;
  const accepted = acceptedRulesVersion(run.joinId);
  const before = accepted === null ? null : readAccepted(run.joinId, accepted);
  const changed = changedFiles(before, rules).map((f) => f.path.slice(RULES_PREFIX.length));
  if (!recordRules(run, version, rules, changed.length > 0 ? changed : rulesLinesOf(rules))) return false;
  run.reviewKey = null;
  if (run.folder !== null && rowState(run, 'code') === 'done' && writeRules(run, version, rules)) run.materialized = version;
  publish(run);
  return true;
}

/**
 * Accept a release's names (D21): every name held must be one accepted before
 * or one the person read now, so a name that arrived after the sheet drew is
 * never accepted unread. The record then names the whole set held.
 */
export function acceptKeys(named: string, namesRead: readonly string[]): boolean {
  const run = runFor(named);
  if (run === null || run.names === null || run.names.length === 0 || !Array.isArray(namesRead)) return false;
  const before = acceptedKeyNames(run.joinId) ?? [];
  if (!run.names.every((n) => before.includes(n) || namesRead.includes(n))) return false;
  if (!recordKeys(run, run.names)) return false;
  run.reviewKey = null;
  publish(run);
  return true;
}

/**
 * A press over a line main no longer draws, or not the line of the press whose
 * session it would be handed (Phase 379.1, D6, and its fix round): no
 * sentence, because the line moving on the face is the whole message, and the
 * setup sent to every window again, so the next press names what main holds.
 */
function lineMoved(run: Run): SharedStartResult {
  sharingLog.info('the launch defaults moved since the sheet read them');
  resend(run);
  return { ok: false, sessionId: null, sentence: null };
}

/**
 * Start (D20; Phase 379.1, D6): ONE press, over what the sheet READ, the line
 * it drew among it. Records the rules version and the names, materializes the
 * rules, and creates one `orchestrator` session through the shipping create
 * with the argv that line was drawn from. A press while one runs, or once one
 * of this process started the session, is answered with that press's session
 * only when it names that press's line (the fix round: a second window's face
 * may show another line by then), and refused with no sentence otherwise; a
 * session a relaunch read back from the record is answered as before.
 */
export function startOrchestrator(input: {
  joinId: string;
  versionRead: string;
  namesRead: string[];
  lineRead: string | null;
}): Promise<SharedStartResult> {
  const run = runFor(input.joinId);
  if (run === null) return Promise.resolve({ ok: false, sessionId: null, sentence: null });
  if (run.started) {
    if (run.startLine !== undefined && input.lineRead !== run.startLine) return Promise.resolve(lineMoved(run));
    return Promise.resolve({ ok: true, sessionId: run.session, sentence: null });
  }
  if (run.starting !== null) return input.lineRead === run.startLine ? run.starting : Promise.resolve(lineMoved(run));
  run.startLine = input.lineRead;
  const starting = startOnce(run, input).finally(() => {
    if (run.starting === starting) run.starting = null;
  });
  run.starting = starting;
  return starting;
}

async function startOnce(run: Run, input: { versionRead: string; namesRead: string[]; lineRead: string | null }): Promise<SharedStartResult> {
  const refused = (sentence: string | null): SharedStartResult => ({ ok: false, sessionId: null, sentence });
  // A started setup was answered by startOrchestrator, the one caller, before this ran.
  const tree = currentTree(run);
  if (!readyOf(run) || tree === null || run.folder === null) return refused(null);
  // Phase 379.1 (D6): the argv is read here, before anything is recorded. A line that is not the one it draws
  // came from a sheet that did not describe this session: nothing is recorded or started, no sentence takes the
  // line's place, and the setup goes to every window again.
  const args = argsNow();
  if (args === null) return refused(null);
  if (input.lineRead !== lineFor(args)) return lineMoved(run);
  const rules = rulesFilesOf(tree.files);
  if (rulesProblem(rules) !== null) return refused(null);
  const version = rulesVersionOf(rules);
  if (typeof input.versionRead !== 'string' || input.versionRead !== version) return refused(setupChangedRule(run.join.from));
  const namesRead = Array.isArray(input.namesRead) ? input.namesRead.filter((n) => typeof n === 'string') : [];
  const names = run.names ?? [];
  const unread = names.filter((n) => !namesRead.includes(n));
  if (unread.length > 0) return refused(setupNewKeys(run.join.from, unread.length));
  const core = deps.core();
  if (core === null) return refused(null);
  // Phase 383 (D14): a HELD copy is read again by every rule and by its identity before anything is recorded; one
  // that moved is refused with its sentence, nothing recorded, written or created, and never another folder chosen.
  const moved = await heldCopyMoved(run);
  if (runs.get(run.joinId) !== run || run.started || run.folder === null) return refused(null);
  if (moved !== null) {
    run.copySentence = moved;
    resend(run);
    return refused(moved);
  }
  // THE FIX ROUND (the attack's A2a): the re-check's identity was read when its reading first held the folder,
  // before its git calls, so a folder swapped while git ran passed it. The identity is read again here, after the
  // re-check's last await and synchronously, and must still be the one chosen.
  if (run.hold && !sameIdentity(identityOf(run.folder, run.viaLink), run.identity)) {
    run.copySentence = COPY_CHANGED;
    resend(run);
    return refused(COPY_CHANGED);
  }
  // After the re-check's last await nothing is awaited before the record, the hold cleared, the rules and the
  // coordinator told (D14), in that order.
  // Refusal 8: the version and the names the sheet READ are recorded before anything runs.
  if (!recordRules(run, version, rules, rulesLinesOf(rules))) return refused(SETUP_START_NOT_SAVED);
  if (names.length > 0 && !recordKeys(run, names)) return refused(SETUP_START_NOT_SAVED);
  // THE FIX ROUND (the attack's A2b, A2c): a Start that clears the hold and then fails gives it back, so the next
  // Start reads the copy again (D14) and the coordinator writes nothing more in it until a Start succeeds (D12).
  const wasHeld = run.hold;
  const refusedHeld = (result: SharedStartResult): SharedStartResult => {
    if (wasHeld && !run.started) holdAgain(run);
    return result;
  };
  if (run.hold) {
    run.hold = false;
    run.copySentence = null;
    if (!persist(run)) {
      run.hold = true;
      return refused(SETUP_START_NOT_SAVED);
    }
  }
  if (!writeRules(run, version, rules)) return refusedHeld(refused(SETUP_START_RULES_NOT_WRITTEN));
  run.materialized = version;
  try {
    deps.cloneReady(run.joinId);
  } catch {
    sharingLog.warn('could not hand the clone to the coordinator');
  }
  let session: Session;
  try {
    const folder = run.folder;
    const project = core.listProjects().find((p) => p.path === folder && isLocalProject(p)) ?? (await core.addProject(folder));
    // Phase 379.1's fix round: read again after the add's wait, right before the create, which is handed this
    // later read, as the parent's create was. A line it does not draw is not the line the sheet drew, whichever
    // way it moved: nothing is created and the setup goes to every window again. What was recorded above stays,
    // as after a create that failed, and the next press records it again.
    const extraArgs = argsNow();
    if (extraArgs === null) return refusedHeld(refused(null));
    if (input.lineRead !== lineFor(extraArgs)) return refusedHeld(lineMoved(run));
    const created: CreateSessionInput = {
      name: SETUP_ORCHESTRATOR_NAME,
      projectPath: project.path,
      agent: 'claude',
      ...(extraArgs.length > 0 ? { extraArgs } : {}),
      ...(deps.capture() ? { capture: true } : {})
    };
    session = await core.createSession(created);
  } catch (err) {
    return refusedHeld(refused(rowText(sentenceOf(err)) || null));
  }
  run.started = true;
  run.session = session.id;
  run.reviewKey = null;
  publish(run);
  // THE FIX ROUND (lens C): Start pressed in the Settings window made a session
  // the main window listed nowhere; every window is told, once, and the main
  // window opens it (its project's tab, the session in front).
  tellStarted({ joinId: run.join.id, sessionId: session.id });
  return { ok: true, sessionId: session.id, sentence: null };
}

/**
 * Phase 383 (D14): the HELD copy Start would write into, read again: null when
 * it is still the copy chosen (every rule of D3 over the share's remote, then
 * its identity against the one read when it was chosen); else the sentence:
 * {@link COPY_CHANGED} for a folder gone, turned into a link or another folder,
 * D5's otherwise. A folder not held (a fresh clone of Tortie's, a join from
 * before Phase 383) is not asked.
 */
async function heldCopyMoved(run: Run): Promise<string | null> {
  if (!run.hold || run.folder === null || run.remote === null) return null;
  const folder = run.folder;
  const remote = run.remote;
  const kind = kindAt(folder);
  // Gone, turned into a link (or a link turned into a folder), or a link now aimed at another folder: changed.
  if (kind !== (run.viaLink ? 'link' : 'folder')) return COPY_CHANGED;
  const place = placeOf(folder);
  if (place === null || (await realPathOf(folder)) !== place.real) return COPY_CHANGED;
  const reading = await readCandidate(folder, wantAfterJoin(run, remote), copyAsk(), run.viaLink);
  if (reading.verdict !== 'copy') return copySentenceOf(reading.verdict) ?? COPY_CHANGED;
  const was = run.identity;
  const now = reading.identity;
  if (now === null) return COPY_CHANGED;
  // A relaunch whose first pass has not read it yet: this reading is that first read (D14).
  if (was === null) {
    run.identity = now;
    return null;
  }
  return was.dev !== now.dev || was.ino !== now.ino ? COPY_CHANGED : null;
}

/** Two identities of one folder (D14): both read, and the same device and inode. */
function sameIdentity(now: CopyIdentity | null, was: CopyIdentity | null): boolean {
  return now !== null && was !== null && now.dev === was.dev && now.ino === was.ino;
}

/**
 * THE FIX ROUND: a Start that cleared the hold of an adopted copy and then
 * failed (the rules not written, the line moved, the create refused) holds the
 * copy again, kept in the record, and tells the coordinator, which then serves
 * and writes nothing more in it (D12); the next Start reads it again (D14).
 * What the failed Start already wrote stays, as after any failed create.
 */
function holdAgain(run: Run): void {
  if (runs.get(run.joinId) !== run || run.started || run.folder === null) return;
  run.hold = true;
  if (!persist(run)) sharingLog.warn('could not keep the copy held after a Start that failed');
  try {
    deps.cloneReady(run.joinId);
  } catch {
    sharingLog.warn('could not hand the clone to the coordinator');
  }
}

/** Tell every {@link onStarted} listener, each on its own: the one loop Start's tell and Open's both run. */
function tellStarted(started: SharedStarted): void {
  for (const listener of [...startedListeners]) {
    try {
      listener(started);
    } catch {
      sharingLog.warn('a listener of a started setup failed');
    }
  }
}

/**
 * OPEN ON A STARTED ORCHESTRATOR JOIN (Phase 379.2, build/p3792/SPEC.md D1,
 * D4): Settings' Open after Start, handed here by `./sessions.ts`'s seam. It
 * only READS: the join, then its run when this process has one, else its own
 * record. So it makes no run and starts no pass (a run made here would read
 * as not fresh to the boot's `beginSetup`, which would then skip its Claude
 * Code read), moves no row, clones nothing and records nothing. Exactly when
 * that says Start made the session, naming it and the clone's folder, every
 * {@link onStarted} listener is told `{ joinId, sessionId, folder }` (Start's
 * own event, the folder appended) and true is answered; otherwise nothing is
 * told and false is answered: before Start, a left join, a Sessions join, a
 * quit under way.
 */
export function openOrchestratorProject(named: string): boolean {
  const joinId = idOf(named);
  if (disposed || joinId === null) return false;
  let join: SetupJoin | null = null;
  try {
    join = deps.join(joinId);
  } catch {
    join = null;
  }
  if (join === null || join.id !== joinId) return false;
  const run = runs.get(joinId);
  const facts = run !== undefined ? { started: run.started, session: run.session, folder: run.folder } : setupRecordOf(join.setup);
  if (facts === null || !facts.started || facts.session === null || facts.folder === null) return false;
  tellStarted({ joinId, sessionId: facts.session, folder: facts.folder });
  return true;
}

/**
 * THE FIX ROUND (lens C): told once when Start made a join's session (the
 * `sharing:started` event). Since Phase 379.2 (D1) Open on a started join tells
 * it again, the clone's folder appended, so the main window brings it back.
 */
export function onStarted(cb: (started: SharedStarted) => void): () => void {
  startedListeners.add(cb);
  return () => startedListeners.delete(cb);
}

// ---------------------------------------------------------------------------
// PHASE 383 (build/p383/SPEC.md D8 to D11): THE TWO PRESSES. Each reads the
// candidates ONCE, at the press, never from an effect or a timer; the window
// never sends a path: a copy is an opaque id minted here, a picked folder
// comes from main's own panel.
// ---------------------------------------------------------------------------

/** The copies one reading found, as the menu draws them, the target's ids kept to that reading. */
function sharedCopiesOf(
  target: string,
  readings: readonly CopyReading[],
  rest: { fresh: string | null; choice: SharedCopyChoice | null; sentence: string | null; sure: boolean }
): SharedCopies {
  const home = deps.home();
  const copies = readings.map((r) => ({ id: copyIdFor(target, r.folder), folder: shownFolder(r.folder, home), branch: r.branch, changes: r.changes }));
  keepCopyIds(target, readings.map((r) => r.folder));
  let chosen: string | null = null;
  if (rest.choice !== null) {
    if ('fresh' in rest.choice) chosen = 'fresh';
    else {
      const folder = rest.choice.folder;
      chosen = readings.some((r) => r.folder === folder) ? copyIdFor(target, folder) : null;
    }
  }
  return { copies, fresh: rest.fresh, chosen, sentence: rest.sentence, sure: rest.sure };
}

/** The last answer the join sheet's press was given, per link (one link is held at a time). */
let arrivalCopies: { readonly handle: string; readonly copies: SharedCopies } | null = null;

/**
 * D8: BEFORE JOIN, the copies Tortie can name for a link: D1's candidates with
 * no recorded folder (the join has recorded nothing) and the share's remote not
 * known, each read by D3 with its NAME test (the origin's repository name is
 * the project's own folder name) and no share (no marker can be the join's
 * yet). `fresh` is the Into row's own folder ({@link intoOf}); `sure` false.
 * Null when the project's name is no folder name (Into names none either).
 */
export async function copiesBeforeJoin(name: string, home: string, handle: string | null = null): Promise<SharedCopies | null> {
  const repoName = ownFolderNameOf(name);
  if (repoName === null) return null;
  const held = handle === null ? null : choiceHeldFor(handle);
  const picked = held !== null && 'folder' in held ? held.folder : null;
  let open: string[] = [];
  try {
    open = localProjectFolders(copiesDeps().projects());
  } catch {
    open = [];
  }
  const bare = join(home, repoName);
  const folders = candidateFolders({ bare, recorded: null, open, picked, exclude: otherJoinFolders(null) });
  const { copies } = await readCopies(folders, picked, { shareId: null, remote: null, repoName }, copyAsk(), [bare]);
  const answer = sharedCopiesOf(`h:${handle ?? ''}`, copies, { fresh: intoOf(name, home)?.folder ?? null, choice: held, sentence: null, sure: false });
  if (handle !== null) arrivalCopies = { handle, copies: answer };
  return answer;
}

/**
 * D9, D10: BEFORE JOIN, the person's press on Into's menu, held beside the link
 * in main (`./copies.ts`) and carried into the join's record at its first
 * hold. A stale id answers the copies again with no sentence; a picked folder
 * is held to every rule of D3 with the name test, and one that does not pass
 * answers its sentence with the choice unchanged; a cancel changes nothing.
 */
export async function chooseCopyBeforeJoin(handle: string, name: string, home: string, press: SharedCopyPress): Promise<SharedCopies | null> {
  const target = `h:${handle}`;
  const last = arrivalCopies !== null && arrivalCopies.handle === handle ? arrivalCopies.copies : null;
  const again = (): Promise<SharedCopies | null> => copiesBeforeJoin(name, home, handle);
  if ('copy' in press) {
    const folder = folderOfCopyId(target, press.copy);
    if (folder === null || last === null) return again();
    holdChoiceFor(handle, { folder });
    return remember(handle, { ...last, chosen: press.copy, sentence: null });
  }
  if ('fresh' in press) {
    holdChoiceFor(handle, { fresh: true });
    return last === null ? again() : remember(handle, { ...last, chosen: 'fresh', sentence: null });
  }
  const repoName = ownFolderNameOf(name);
  if (repoName === null) return null;
  const picked = await copiesDeps().pickFolder(name);
  if (picked === null) return last ?? again();
  const sentence = await pickedRefusal(picked, otherJoinFolders(null), { shareId: null, remote: null, repoName });
  if (sentence !== null) return remember(handle, { ...(last ?? (await again()) ?? emptyCopies(false)), sentence });
  holdChoiceFor(handle, { folder: picked });
  return again();
}

/** The join sheet's last answer kept, then handed back. */
function remember(handle: string, copies: SharedCopies): SharedCopies {
  arrivalCopies = { handle, copies };
  return copies;
}

function emptyCopies(sure: boolean): SharedCopies {
  return { copies: [], fresh: null, chosen: null, sentence: null, sure };
}

/** D10: a picked folder's sentence when it does not pass D3 (another join of this Mac's folder is another share's), else null. */
async function pickedRefusal(picked: string, others: readonly string[], want: CopyWant): Promise<string | null> {
  // THE FIX ROUND: only a folder another join of this Mac records is another share's; any other path the order
  // drops (one not absolute) cannot be used.
  if (candidateFolders({ bare: null, recorded: null, open: [], picked, exclude: [] }).length === 0) return copySentenceOf('cannot');
  if (candidateFolders({ bare: null, recorded: null, open: [], picked, exclude: others }).length === 0) return copySentenceOf('otherShare');
  return copySentenceOf((await readCandidate(picked, want, copyAsk())).verdict);
}

/**
 * D9: AFTER JOIN, before Start, once the share's remote is known: every copy
 * of D1's order that IS the share's remote (`sure`), the fresh folder (or
 * Tortie's own finished clone, which is never listed as a copy), and the
 * person's choice. Null after Start, before the remote is known, or for a
 * join that is not an Orchestrator.
 */
export async function copiesFor(named: string): Promise<SharedCopies | null> {
  const run = runFor(named);
  if (run === null || !copiesOnSheet(run) || run.remote === null) return null;
  const remote = run.remote;
  const choice = run.choice;
  const picked = choice !== null && 'folder' in choice ? choice.folder : null;
  const ownFolder = !run.hold && run.folder !== null && (rowState(run, 'code') === 'done' || run.cloneId !== null) ? run.folder : null;
  // THE FIX ROUND (the matrix's M12b): Tortie's own finished clone is the fresh item, never listed as a copy, even
  // while the code is in a copy the person chose.
  const walk = candidatesAfterJoin(run, remote, walkPlanOf(run, remote), picked, [ownFolder, ownCloneOf(run)]);
  const { copies } = await readCopies(walk.folders, picked, wantAfterJoin(run, remote), copyAsk(), walk.asToday);
  if (runs.get(run.joinId) !== run || run.started) return null;
  const held = run.hold && run.folder !== null ? copies.find((c) => c.folder === run.folder) : undefined;
  if (held !== undefined) {
    run.copyState = { branch: held.branch, changes: held.changes };
    run.copyLine = copyLineOf(held.branch, held.changes);
  }
  const answer = sharedCopiesOf(`j:${run.joinId}`, copies, { fresh: freshShownOf(run), choice, sentence: run.copySentence, sure: true });
  run.lastCopies = answer;
  return answer;
}

/**
 * D9 to D11: AFTER JOIN, the person's press on the Code row's menu. A copy:
 * the Code row is done in it at once, nothing cloned and nothing written (a
 * clone in flight for another choice is cancelled through the engine, which
 * removes its temporary sibling). Fresh: the clone starts (or the one Tortie
 * finished for it stands). Pick: the panel, the folder held to every rule.
 * Kept in the join record. Null after Start: nothing chooses again (379.6 D7).
 */
export async function chooseCopy(named: string, press: SharedCopyPress): Promise<SharedCopies | null> {
  const run = runFor(named);
  // copiesOnSheet holds "not started": after Start nothing chooses again (379.6 D7).
  if (run === null || !copiesOnSheet(run) || run.remote === null) return null;
  const target = `j:${run.joinId}`;
  let choice: SharedCopyChoice;
  if ('copy' in press) {
    const folder = folderOfCopyId(target, press.copy);
    if (folder === null) return copiesFor(run.joinId);
    choice = { folder };
  } else if ('fresh' in press) {
    choice = { fresh: true };
  } else {
    const picked = await copiesDeps().pickFolder(run.join.name);
    if (runs.get(run.joinId) !== run || run.started || run.remote === null) return null;
    if (picked === null) return run.lastCopies ?? copiesFor(run.joinId);
    const sentence = await pickedRefusal(picked, otherJoinFolders(run.joinId), wantAfterJoin(run, run.remote));
    if (sentence !== null) {
      const last = run.lastCopies ?? (await copiesFor(run.joinId)) ?? emptyCopies(true);
      return { ...last, sentence };
    }
    // THE FIX ROUND: Tortie's own finished clone picked through the panel is the fresh item it already is.
    const own = ownCloneOf(run);
    choice = own !== null && placeOf(own)?.real === placeOf(picked)?.real ? { fresh: true } : { folder: picked };
  }
  await applyChoice(run, choice);
  if (runs.get(run.joinId) !== run || run.started) return null;
  if ('pick' in press || run.lastCopies === null) return copiesFor(run.joinId);
  run.lastCopies = { ...run.lastCopies, fresh: freshShownOf(run), chosen: chosenOf(run, target), sentence: run.copySentence };
  return run.lastCopies;
}

/** D11: the choice taken, the record written, and the pass that honours it awaited. */
async function applyChoice(run: Run, choice: SharedCopyChoice): Promise<void> {
  run.choice = choice;
  run.choiceSure = true;
  run.copySentence = null;
  if (run.cloneId !== null && 'folder' in choice) {
    // A clone in flight for another choice: cancelled through the engine, which removes its temporary sibling.
    const cloneId = run.cloneId;
    run.cloneId = null;
    try {
      deps.cloner()?.cancel(cloneId);
    } catch {
      sharingLog.warn('the setup clone could not be cancelled');
    }
    setRow(run, 'code', 'next', ROW_CODE, WORD_NEXT);
  }
  publish(run);
  await advance(run);
}

/** Tests only: forget every run and listener, and put the defaults back. */
export function resetSetupForTests(): void {
  arrivalCopies = null;
  for (const run of runs.values()) dropRun(run);
  runs.clear();
  setupListeners.clear();
  reviewListeners.clear();
  startedListeners.clear();
  unsubscribe();
  deps = DEFAULT_DEPS;
  disposed = false;
}
