/**
 * The local create — ⌘T, from the name a person typed to the row and the
 * pane.
 *
 * Phase 125 moved this out of `./core.ts` unchanged. It was the single largest
 * method in the codebase at 520 lines, and it touched 8 of the class's 33
 * fields, which is the whole of {@link CreateLocalDeps}. Every comment moved
 * with its code, every `faultPoint` kept its name because `npm run smoke:fault`
 * drives them by name, and the order of the statements is the order it had at
 * `8ce91a0`.
 *
 * TWO POSITIONS IN THIS FILE ARE LOAD BEARING AND A LATER ROUND MUST NOT MOVE
 * THEM. The machine decision is the first statement of the function, so that a
 * create path added later cannot be composed above it. The capture refusal
 * read is the second, above the remote branch, for the same reason. Both are
 * read as text by `__tests__/p94-remote-create-folder.test.ts` and
 * `__tests__/capture-refusal-wiring.test.ts`, which count the call sites, so
 * neither name is written again anywhere in this header.
 *
 * THE ONE RULE THIS FILE KEEPS. It imports nothing from `./core`. The core
 * builds one dependency object in its constructor and passes it in.
 */

import { randomUUID } from 'node:crypto';
import { existsSync, statSync } from 'node:fs';
import { realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { EVT_CAPTURE_NOTICE } from '@shared/ipc';
import { LOGIN_SIGN_IN_ARGV, loginProviderForAgent } from '@shared/logins';
import { sanitizeTerminalSize, type TerminalSize } from '@shared/terminal-size';
import type {
  CreateSessionInput,
  LaunchableAgentId,
  LaunchableAgentKind,
  Session
} from '@shared/types';
import {
  ensureClaudeHookSettings,
  GmuxHookServer,
  withClaudeSettingsFlag
} from '../activity';
import {
  // PHASE 48. The structural preflight. It reads the first line of the file
  // the resolve just found and asks whether the interpreter that line names
  // is on the PATH the pane will get. It spawns nothing.
  checkAgentBinary,
  expandDirs,
  // PHASE 350 (D25), and its fix round. pi's floor for the binary this create
  // runs, read off the last resolved scan.
  piInlineFloorFor
} from '../agents';
// PHASE 374. The one file-bound version reading the plan meter's flag asks,
// and the one row read again after a create met a file the scan had not read.
// Direct, as ../agents/detection is pure Node.
import { probedVersionFor, rereadAgent } from '../agents/detection';
// PHASE 23. One lookup, into the merged agent table, in memory. It is used to
// find a configured agent's binary NAME when the compiled registry has never
// heard of the id. It grants nothing: the confirm gate lives in
// src/main/manifest/agents.ts and is asked on the same create path.
import { agentEntry, launchableAgentEntry } from '../config/store';
import { gmuxError } from '../errors';
// PHASE 202. Which vendor sign in a NEW session runs under. The two reads are
// pure file reads under `<userData>/gmux/logins`; nothing here opens a
// keychain, spawns anything or touches the person's own `~/.claude`.
import { effectiveLogin, loginsRoot, resolveLoginDir } from '../logins';
// Named crash points for the fault harness. A no-op on every launch that is
// not a harness launch — see fault/inject.ts.
import { faultPoint } from '../fault/inject';
import { getLog } from '../log';
import {
  ManifestStore,
  resolveLaunchSpec,
  toSession,
  type HarvestContext,
  type ManifestSessionRecord
} from '../manifest';
// PHASE 90.3 and PHASE 91. The two machine reads this path makes. Direct
// imports rather than through `../machines`, so this file's graph gains the
// exec plane and not the visible connection test.
import { remoteCreate } from '../machines/remote-sessions';
// PHASE 306. The tabs a create on a machine opens and the closed-tab records it
// clears, and the closed folders a create that threw opens again. A LEAF
// import, as `./core.ts` already imports this module.
import {
  openTabsForRemoteCreate,
  releaseFoldersAfterFailedRemoteCreate
} from '../machines/remote-rehome';
// The one channel main uses to say a durability layer is degraded, and the
// owner of the once-per-run latch (Phase 19 item 9).
import { postDurabilityNotice } from '../notice';
// Phase 22 (research 29 §8.2). ADVISORY, and the import is one function that
// returns void so that nothing on either launch path can await it, fail on it
// or branch on it. See the module header for the four rules.
import { recordLaunchContext } from '../context/snapshot';
import {
  captureRefusedOnMachine,
  wrapForCapture,
  wrapWithRecord,
  type SpecstoryCaptureRecord
} from '../specstory';
import * as tmux from '../tmux';
// Phase 16 (G1, event half): the one "send to every live window" loop, in
// ../typed-events. Same channels, same payloads, same isDestroyed() guard.
import { broadcastEvent } from '../typed-events';
// PHASE 374. The Antigravity plan meter's two tokens for a new session, or
// none, and the place one session's numbers go. Leaf imports, not the barrel.
import { antigravityMeterOn, forgetAntigravitySession } from '../usage/antigravity/folder';
import { antigravityMeterArgs } from '../usage/antigravity/launch';
import { antigravityShellLine } from '../usage/antigravity/script';
import type { IdCaptureOptions } from './id-harvest';
import {
  agentNotFoundMessage,
  bareNameFor,
  binaryCandidatesOf,
  createMachineIdFor,
  envPassthroughFor,
  interpreterMissingMessage,
  loginPaneEnv,
  newSessionRecord,
  paneEnvFor,
  remoteCreateFolders,
  spawnArgvFor
} from './launch-plan';
// PHASE 269. The seal-checked read of the person's own settings. It is
// `getSettings` and never `loadFile` or the raw file: a name an agent wrote
// into settings.json has already been dropped by the time this module sees it.
import { getSettings } from '../settings/store';
// PHASE 379 (D27). The builder keys one new session gets: a leaf that reads
// the joins file, the sealed confirm record and the second vault family, and
// writes nothing.
import { builderKeysEnvFor } from '../sharing/keys-env';
import { LOCAL_MACHINE } from './reconcile-plan';

/**
 * Scope "sessions" (Phase 35), the same scope `./core.ts` writes under, so a
 * line this path writes reads exactly as it did before Phase 125 moved it.
 */
const sessionsLog = getLog('sessions');

/** Every event goes to every window. See ../typed-events. */
const broadcast = broadcastEvent;

/**
 * PHASE 360 (build/p360/SPEC.md D1 to D9). ONCE THE SPAWN HAS ANSWERED, THE
 * CREATE ANSWERS THE SESSION IT STARTED.
 *
 * The point of no return is the return of `tmux.createSession` below, and for
 * a create on another machine the return of `remoteCreate`. Before it, a
 * failure is true: nothing runs, and the spawn's own catch removes the row it
 * wrote. After it, a session is running, and every step that follows runs
 * through {@link afterSpawn} or {@link afterSpawnRead}, which log one line in
 * that step's own words and never rethrow.
 *
 * Measured at the parent, `de9ea8f2` (build/p360/SPEC.md §2.1): every one of
 * sixteen faults planted after the spawn, a SQLite error on the record write,
 * on the broadcast's reads or on the read-back, a window that cannot be sent
 * to, a conversation watch that would not start, answered a failure for a
 * session that was running, so the sheet stayed open and a second press of
 * Create started a second session.
 *
 * NO ROLLBACK. Nothing here ends the session a create started so that its
 * error becomes true. Tortie never ends a session on its own.
 *
 * PHASE 379 KEEPS "BEFORE IT, A FAILURE IS TRUE" FOR A KEYED CREATE. A Claude
 * Code session in an Orchestrator clone folder is handed its builder keys as
 * the tmux client's environment (`secretEnv`, build/p379/SPEC.md D27). When a
 * key did not reach the new session, `tmux.createSession` itself ends the
 * session it made a moment ago, by the immutable id tmux answered, and THEN
 * throws, so its throw still means nothing runs and the catch below still
 * removes a row nobody's session holds. Nothing after the return ends anything.
 *
 * The line names the step, the session id and the error's code, and never
 * the error's message, which can hold payload (V8's `JSON.parse` error quotes
 * its input; 357's D16 keeps messages out of its records for that reason).
 */
export const AFTER_SPAWN_WORDS = Object.freeze({
  record: 'the session started, and its tmux name and process id were not recorded',
  'login-notice':
    'the session started, and the notice that it fell back to the default login was not sent',
  'env-notice':
    'the session started, and the notice naming a shell variable it did not get was not sent',
  'id-capture': 'the session started, and its conversation id is not being watched for yet',
  'capture-notice':
    'the session started, and the notice that capture was declined was not sent',
  broadcast: 'the session started, and the windows were not sent the new session list',
  'read-back':
    'the session started, and its row could not be read back, so the create answers the row it wrote'
} as const);

/** One step after the spawn, by the name its log line is written under. */
type AfterSpawnStep = keyof typeof AFTER_SPAWN_WORDS;

/** A word that names a kind of failure and can carry no text of its own. */
const FAILURE_WORD = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;

/**
 * What kind of failure `err` is, in one word: its string `code` (SQLite's
 * `SQLITE_BUSY`, the stopped list's `MANIFEST_STOPPED`, an errno), else its
 * `name`, else `unknown`. NEVER its message. A code or a name that is not one
 * short word is passed over too, because then it is text rather than a code.
 *
 * IT NEVER THROWS, because the guards call it from their catches: reading
 * `code` or `name` runs a getter when the error has one, and a getter that
 * throws there would carry its throw out of the guard and answer a failure
 * for a running session (the attack lens, 2026-11-08). Such an error answers
 * `unreadable`, as `failureWordOf` in ../machines/remote-sessions.ts does.
 */
function failureCodeOf(err: unknown): string {
  try {
    if (typeof err !== 'object' || err === null) return 'unknown';
    const { code, name } = err as { code?: unknown; name?: unknown };
    if (typeof code === 'string' && FAILURE_WORD.test(code)) return code;
    if (typeof name === 'string' && FAILURE_WORD.test(name)) return name;
    return 'unknown';
  } catch {
    return 'unreadable';
  }
}

/**
 * Run one step after the spawn. A failure is logged once and never rethrown.
 * Answers whether the step ran to its end, which only the record write reads
 * (see the launch context below).
 */
function afterSpawn(step: AfterSpawnStep, sessionId: string, run: () => void): boolean {
  try {
    run();
    return true;
  } catch (err) {
    sessionsLog.warn(AFTER_SPAWN_WORDS[step], { sessionId, code: failureCodeOf(err) });
    return false;
  }
}

/**
 * Read one answer after the spawn. A failure is logged once, never rethrown,
 * and answers `fallback`.
 */
function afterSpawnRead<T>(step: AfterSpawnStep, sessionId: string, read: () => T, fallback: T): T {
  try {
    return read();
  } catch (err) {
    sessionsLog.warn(AFTER_SPAWN_WORDS[step], { sessionId, code: failureCodeOf(err) });
    return fallback;
  }
}

/**
 * Does this path name a folder that exists?
 *
 * It lives here because the create path is two of its three readers. The third
 * is `addProject` in `./core.ts`, which imports it from this file rather than
 * keeping a second copy.
 */
export function isDirectory(path: string): boolean {
  try {
    return existsSync(path) && statSync(path).isDirectory();
  } catch {
    return false;
  }
}

/**
 * What the local create needs from the session core.
 *
 * These 8 members are the complete measured set: the body makes 16 `this`
 * references in 520 lines and they resolve to exactly these names. The three
 * maps are the core's own objects, handed over by reference rather than
 * copied, so the core and this path read and write the same entries. Phase
 * 368 added a ninth, `lastFittedSize`, a read of one core field.
 */
export interface CreateLocalDeps {
  readonly manifest: ManifestStore;
  /** Loopback channel for injected agent hooks (claude only). */
  readonly hookServer: GmuxHookServer;
  /** manifest session id → live tmux `$-id`. */
  readonly liveIds: Map<string, string>;
  /** live tmux `$-id` → manifest session id. */
  readonly byTmuxId: Map<string, string>;
  /** Session id → the instant its create started. See core's own field. */
  readonly createsInFlight: Map<string, number>;
  /** Push the full session list to every window. */
  broadcastSessions(): void;
  /** Arm the conversation id watch. See ./id-harvest.ts. */
  startIdCapture(
    id: string,
    agent: LaunchableAgentKind,
    ctx: HarvestContext,
    extraArgs: readonly string[],
    options?: IdCaptureOptions
  ): void;
  /** The installed version of `agent`, or null. See ./id-harvest.ts. */
  cachedAgentVersion(agent: LaunchableAgentKind): string | null;
  /**
   * PHASE 368 (build/p368/SPEC.md D2). The last size a pane was fitted at, or
   * null when none has been. A create that names no size of its own is made at
   * it, which is what a restart, the phone and every harness create get.
   */
  lastFittedSize(): TerminalSize | null;
}

export async function createLocalSession(
  input: CreateSessionInput,
  deps: CreateLocalDeps
): Promise<Session> {
  if (input.name.trim().length === 0) {
    throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');
  }
  // PHASE 94, ITEM 2. WHICH MACHINE THIS CREATE RUNS ON, DECIDED ONCE, HERE.
  //
  // It is the FIRST statement of the method, above the capture refusal read
  // below, for the reason that read gives for its own position: a create path
  // added later must not be composable above it. Every read of the machine
  // inside this method is this value, and `input.machineId` is not read again.
  //
  // The defect it removes is the create the agent board and the per-agent
  // hotkeys use. It sends no machine at all, so a hotkey pressed inside a tab
  // whose files are on another computer started a process on THIS Mac, at a
  // path only that computer has. See createMachineIdFor in ./launch-plan for
  // the rule and for why it can take nothing away.
  const machineId = createMachineIdFor(input);
  // PHASE 91. The one place this product decides that a session on another
  // machine is not captured. It is READ HERE, above the remote branch, so
  // that it covers the branch below AND the wrap further down, and so that a
  // create path added later cannot be composed above it.
  //
  // The operator dropped remote capture on 2026-08-19. His words were that
  // it must flow through, so that a person cannot inadvertently start a
  // remote session under capture from Cmd+T. Four renderer surfaces compose
  // a create and a fifth will be added. A guard living in four of them is a
  // guard the fifth misses, which is how the split leaf Restart defect
  // happened and how Phase 84 fixed it.
  const captureRefused = captureRefusedOnMachine(input.agent, machineId);
  // PHASE 368 (build/p368/SPEC.md D2, D3). The size of the terminal this
  // session will be shown in, decided once for both branches below: the
  // request's own, then the last size a pane was fitted at, then null, which
  // sends no `-x` or `-y` and keeps tmux's 80 by 24. A session made at 80 by
  // 24 and shown wider was one size change for its program before it drew a
  // thing, whatever the attach did.
  const size = sanitizeTerminalSize(input.size) ?? deps.lastFittedSize();
  // PHASE 70. A create on another machine leaves this method here, before any
  // local check runs. Every check below asks about this Mac: whether a folder
  // exists here, which binary is here, what this Mac's login shell PATH holds.
  // None of them can answer for a different computer, and running them anyway
  // is how a create would refuse a folder that is perfectly there.
  if (machineId !== undefined) {
    // PHASE 90.3, AS PHASE 94 LEFT IT. Both folders sent to that machine are
    // folders ON THAT MACHINE, and one function decides them both. The whole
    // rule, every case it answers and the Phase 84 item 5 trace live on
    // `remoteCreateFolders` in ./launch-plan. Two things are worth having in
    // front of a reader of this call.
    //
    // `projectPath` may be the empty string, which records that Tortie sent
    // no folder and leaves the machine's own list to report what its server
    // chose, which is what the re-home reads.
    //
    // THE `cwd` KEY IS ABSENT rather than empty when no folder is to be sent.
    // Phase 84 item 5 is that absence. It is NOT `?? input.projectPath`: that
    // path is this Mac's project folder and it names nothing on the other
    // computer, so an empty Directory field used to start the session in a
    // folder named after a project that is not there. That fallback is not
    // restored here, and `remoteCreateFolders` never reads a path belonging
    // to this Mac.
    const folders = remoteCreateFolders({
      machineId,
      ...(input.projectMachineId !== undefined
        ? { projectMachineId: input.projectMachineId }
        : {}),
      projectPath: input.projectPath,
      ...(input.cwd !== undefined ? { cwd: input.cwd } : {})
    });
    const farProjectPath = folders.projectPath;
    const session = await remoteCreate({
      machineId,
      name: input.name,
      projectPath: farProjectPath,
      ...(folders.cwd !== undefined ? { cwd: folders.cwd } : {}),
      agent: input.agent,
      ...(input.extraArgs !== undefined ? { extraArgs: input.extraArgs } : {}),
      ...(size !== null ? { size } : {})
    }).catch((err: unknown) => {
      // PHASE 306, FIX ROUND. A create that threw can still have started the
      // session over there, with its answer lost, and the open below is then
      // never reached. A folder it named that a person had closed is opened
      // and its record cleared, as a create that worked does it, so that
      // session is not held in no tab. A folder that never had a tab gets none
      // from a failure. The failure is still the person's to read.
      releaseFoldersAfterFailedRemoteCreate(deps.manifest, machineId, farProjectPath, folders.cwd ?? '');
      throw err;
    });
    // PHASE 91. The session exists on that machine and it is not captured.
    // Said now, next to the session it is about, because the alternative is
    // a person finding an empty .specstory/history days later. This is the
    // same notice a local declined capture raises, so the toast, the log and
    // the contract are the ones Phase 15 already shipped.
    //
    // The session is NOT refused. A refused capture has never been fatal in
    // this product and it does not become fatal here. The person gets the
    // session they asked for, without capture, and one sentence saying so.
    //
    // PHASE 360 (D9). The session is running over there by this line, so a
    // notice that cannot be sent is logged and the create still answers it.
    if (input.capture === true && captureRefused !== null) {
      afterSpawn('capture-notice', session.id, () => {
        sessionsLog.warn(`${captureRefused} (session "${input.name}")`);
        broadcast(EVT_CAPTURE_NOTICE, {
          kind: 'declined',
          sessionId: session.id,
          sessionName: input.name,
          message: captureRefused
        });
      });
    }
    // PHASE 90.3. The folder over there becomes a tab, so the session lands
    // somewhere a person can see it and every sidebar in that tab reads the
    // machine the session is on. It is upserted rather than checked: the
    // create just proved the folder is usable on that machine, so asking again
    // would be a second round trip for an answer already in hand.
    //
    // Nothing is sent to the machine by this line.
    //
    // PHASE 306. It also clears the record of a tab a person closed in that
    // folder, because creating a session there is the one legitimate re-open a
    // create can make, and since this phase the re-home leaves a folder whose
    // tab a person closed without one (issue 35). Two folders, once each: the
    // one sent, and the one the re-home's own rule places the new session in.
    // The second is the create with no folder named, where the machine chooses,
    // and the session the machine reports outside the folder it was given. If
    // a person once closed that folder's tab, the folder sent alone would leave
    // the session they just made in no tab, which is the Phase 94 defect. The
    // re-home has already run inside `remoteCreate`, which starts the machine's
    // feed before it returns, and it held the folder while the record stood, so
    // this opens the folder as well as clearing it. Each write is in its own
    // try: a tab that could not be recorded is not a reason to fail a session
    // already running over there, and with the record cleared the next completed
    // list re-homes it.
    openTabsForRemoteCreate(deps.manifest, machineId, farProjectPath, session);
    // PHASE 360 (D9). A list that cannot be sent is not a reason to call a
    // session that is running a failure; the next broadcast sends it.
    afterSpawn('broadcast', session.id, () => {
      deps.broadcastSessions();
    });
    return session;
  }
  // PHASE 81. The one wait a create still has. Every read below and the
  // pane's own execvp must see the same PATH, and this is the line that
  // guarantees they do. It is after the remote branch on purpose: a session
  // on another machine takes that machine's PATH, and this Mac's capture
  // answers nothing about it. See src/main/tmux/user-path.ts.
  //
  // PHASE 350, THE SECOND RULED ROUND. The value is kept: it is the PATH the
  // pane's execvp walks (this process is the tmux client, and tmux hands a
  // pane its client's PATH), which pi's floor asks below.
  const panePath = await tmux.installUserPath();
  if (!isDirectory(input.projectPath)) {
    throw gmuxError(
      'PROJECT_NOT_FOUND',
      'The project folder for this session does not exist.',
      input.projectPath
    );
  }
  const cwd = input.cwd ?? input.projectPath;
  if (!isDirectory(cwd)) {
    throw gmuxError(
      'INVALID_INPUT',
      'The working directory for this session does not exist.',
      cwd
    );
  }

  // Bug A (Phase 9.2): resolve the agent binary to an ABSOLUTE path against
  // the captured login-shell PATH + known install dirs BEFORE anything is
  // written or spawned. Not found → typed error → friendly modal message —
  // never a dead pane. The manifest then stores only absolute paths (argv
  // AND resume_argv), so restores survive PATH drift too.
  let binPath: string | undefined;
  let bareName: string | undefined;
  // PHASE 23 FIX ROUND. Where to LOOK for the binary, which is as load
  // bearing as its name and is on the confirm sheet as "Looks for it in".
  // Declared out here because two readers need it: the resolve below, and
  // the bare-name decision after the health check. (Phase 49 corrected
  // this comment. It used to say the pane env at the spawn also read it;
  // nothing on the spawn path has read it since the Phase 48 rework.)
  let probeDirs: string[] = [];
  if (input.agent !== 'shell') {
    // Phase 10 (settings+hotkeys stream): the binary name comes from the
    // agent REGISTRY, not the agent id — cursor's binary is `cursor-agent`,
    // antigravity's is `agy`. See binaryCandidatesOf in ./launch-plan for
    // the Phase 25.5 whole-list rule and the merged-table sourcing. The
    // confirm gate is still asked below, inside resolveLaunchSpec — a name
    // is not a permission.
    probeDirs = expandDirs(agentEntry(input.agent)?.extraProbeDirs ?? []);
    const candidates = binaryCandidatesOf(
      input.agent,
      launchableAgentEntry(input.agent)
    );
    let abs: string | null = null;
    let bare: string = candidates[0] ?? input.agent;
    for (const candidate of candidates) {
      const hit = await tmux.resolveBinary(candidate, probeDirs);
      if (hit !== null) {
        abs = hit;
        bare = candidate;
        break;
      }
    }
    if (abs === null) {
      throw gmuxError(
        'AGENT_NOT_FOUND',
        agentNotFoundMessage(candidates),
        candidates[0] ?? input.agent
      );
    }
    binPath = abs;
    // PHASE 48. The structural preflight (../agents/health). It opens the
    // resolved file, reads its first line if it has a shebang, and asks
    // whether the interpreter that line names resolves against the same
    // PATH this pane will get. It never spawns anything and it never runs
    // the agent. `interpreter-missing` is the only answer that stops a
    // launch, and `Start it anyway` sends the same argv back with the check
    // skipped, because the check can be wrong about a wrapper that re-execs
    // through something Tortie cannot see.
    if (input.startAnyway !== true) {
      const health = await checkAgentBinary(abs);
      if (health.answer === 'interpreter-missing') {
        sessionsLog.warn(
          `launch refused: ${bare} at ${abs} needs ${health.interpreter}, ` +
            `which is not on the PATH this pane would get ` +
            `(${health.elapsedMs} ms, shebang ${health.shebang})`
        );
        // `detail` is TWO LINES for this code. The first is the absolute
        // path, which is what every other AGENT_* code puts there. The
        // second is the interpreter's name, because the create sheet's two
        // ways forward have to name the program the person is being asked
        // to install or to reveal, and a renderer must never read a fact
        // out of a prose sentence. See readInterpreterDetail in
        // src/renderer/app/CreateSessionModal.tsx.
        throw gmuxError(
          'AGENT_INTERPRETER_MISSING',
          interpreterMissingMessage(health.binPath, health.interpreter),
          `${health.binPath}\n${health.interpreter}`
        );
      }
    }
    // PHASE 23 FIX ROUND, the second half of the `extraProbeDirs` fix, and
    // this is the half a driver run found rather than a reading.
    //
    // The pane is spawned by BARE NAME (F3 above). tmux resolves that name
    // against the PATH of the tmux CLIENT that asked for the session, which
    // is this process, and it ignores the per-pane `-e PATH=` entirely.
    // Phase 48 corrected this comment. It used to name the SERVER
    // environment, and that reading was measured wrong twice,
    // independently, on tmux 3.6a. What WAS measured: the same session
    // created with an absolute argv[0] runs, and created with the bare name
    // plus `-e PATH=<dir>` dies at once with "Pane is dead (status 1)". The
    // client's PATH is set at the one assignment in
    // src/main/tmux/user-path.ts, which `createSession` awaits above
    // (Phase 81 moved the line; it used to sit in supervisor.ts
    // ensureServer). See docs/research/47-agent-installs.md section 2.
    //
    // So an agent whose binary exists ONLY in a directory its own entry names
    // cannot be launched by its bare name at all. Detection found it, the
    // resolve above found it, the manifest recorded the absolute path, and
    // the pane still died. For exactly that case, and nothing else, argv[0]
    // stays absolute.
    //
    // It costs F3 nothing, and the reason is F3's own. F3 protects an agent a
    // user might end with `pkill -f "$(command -v claude)"`, and `command -v`
    // reads the same login-shell PATH the tmux server was given. A binary
    // that PATH cannot find is one that command substitution cannot name
    // either, so there is no pattern for that pkill to match and nothing for
    // the bare name to protect.
    // PHASE 49, research 47 §9 and §11. The decision itself lives in
    // ./launch-plan (bareNameFor): the bare name is used only when it is
    // really a bare name AND the file the pane's PATH would pick is
    // byte-for-byte the file the manifest records. The old code tested
    // `onLoginPath` for null where it must compare it with `abs`, and it
    // passed a path-shaped Phase 23 override to tmux as argv[0], where no
    // tilde is expanded and the pane died. The shortcut below is the same
    // one as before, now refused for a path-shaped candidate so the rule
    // in bareNameFor sees it.
    const onLoginPath =
      probeDirs.length === 0 && !bare.includes('/')
        ? abs
        : await tmux.resolveBinary(bare);
    bareName = bareNameFor(bare, abs, onLoginPath);
  }

  const id = randomUUID();

  // PHASE 202. WHICH VENDOR SIGN IN THIS SESSION RUNS UNDER, decided here,
  // once, before the row is composed.
  //
  // `loginProvider` is null for every agent except claude and codex, and for
  // those two a DEFAULT login answers a null directory, so a session on the
  // default is byte for byte the session that shipped before this phase: no
  // variable is added to its pane and no column is written on its row.
  //
  // Add login is the only caller that names a login, because it has just
  // created a directory nobody has chosen yet. Every other create takes the
  // chosen one. A name that cannot be honoured, because the login was removed
  // or its folder is gone, falls back to the DEFAULT rather than failing the
  // create, and one sentence says so beside the session it is about.
  const loginProvider = loginProviderForAgent(input.agent);
  const login =
    loginProvider === null
      ? null
      : input.login !== undefined
        ? resolveLoginDir(loginsRoot(), loginProvider, input.login)
        : effectiveLogin(loginsRoot(), loginProvider);
  const loginEnv = loginPaneEnv(loginProvider, login?.dir ?? null);

  // PHASE 350 (build/p350/SPEC.md §4.1 item 5, D20). The installed version is
  // read ONCE, here, before the launch is composed, from the same last resolved
  // scan the floor below reads, and it is the version the row records.
  // SYNCHRONOUS since Phase 49: `peekDetectedAgents` never starts a scan and
  // never waits on one, so a create can never stall behind a version probe, and
  // a create that beats the first scan records NULL and composes no token,
  // which is how every pi launched before this phase ran.
  const agentVersion = deps.cachedAgentVersion(input.agent);

  // PHASE 350, HIS RULING OF 2026-11-02, THE SECOND RULED ROUND ("Check the
  // file that runs"). A pane spawned by its BARE NAME runs whatever file that
  // name finds on the pane's PATH, walked from the folder tmux starts it in,
  // and a relative entry ahead of `binPath`'s folder (`node_modules/.bin`, the
  // common `export PATH=./node_modules/.bin:$PATH`) finds a project's own pi,
  // which may be below the floor and stop on the token after its trust
  // question. So pi's floor is asked for `binPath` AS THIS PANE WILL RUN IT,
  // and holds only when that walk finds this very file. A pane spawned by the
  // absolute path runs `binPath` itself and is handed no walk. The phone's
  // start and Restart's replacement both reach this line.
  const spawnedBy = bareName === undefined ? undefined : { name: bareName, path: panePath, folder: cwd };

  // resolveLaunchSpec (not buildLaunchSpec): cursor's id comes from a side
  // command that has to run BEFORE the pane exists.
  const spec = await resolveLaunchSpec(
    input.agent,
    input.extraArgs ?? [],
    binPath,
    // `AgentKind` is the old three-member type a create input still carries;
    // the id it holds at run time is any launchable agent's. THE FIX ROUND:
    // the floor of THIS binary, the one the row records and its restore runs,
    // so a second pi install, or a pi reinstalled since the scan read it,
    // composes no token. Stats and reads, never a spawn.
    (input.agent as LaunchableAgentKind) === 'pi' && piInlineFloorFor(binPath, spawnedBy) === 'holds'
  );

  // PHASE 202, ADD LOGIN. The vendor's own sign in, as one ordinary session.
  //
  // The argv is the binary Tortie already resolved plus the words compiled
  // into `LOGIN_SIGN_IN_ARGV`, and nothing else: no pre-assigned conversation
  // id, no resume to arm, no harvest to start and, below, no status line. A
  // sign in is not a conversation, so a row that armed one would promise a
  // restore that opens an empty session.
  //
  // NOTHING IS READ AND NOTHING IS SIGNED IN BY TORTIE. The person completes
  // the vendor's own flow, in their own terminal, in their own browser, and
  // Tortie learns it happened only because a credential appears in the
  // directory afterwards.
  // PHASE 269. The shell variable NAMES the person set in Settings then
  // Launch defaults, beside the launch flags they are a sibling of, unioned
  // with the ones an agents.json row names. Both routes are honoured and
  // neither shadows the other. `getSettings()` is the SEAL-CHECKED read, so a
  // name an agent appended to settings.json was already refused before this
  // line; nothing under here changes, being one probe, the merge, the notice
  // and the row, and the row goes on carrying NAMES ONLY.
  //
  // PHASE 275 ADDS THE THIRD SOURCE, being the names the person set for EVERY
  // agent. It joins on the end, so the list a person who uses only the first
  // two routes gets is byte for byte the list they got at the parent. It comes
  // through the SAME seal-checked read, under its own seal field, so a shared
  // name an agent wrote into settings.json was refused before this line too.
  const settings = getSettings();
  const chosenPassthrough = envPassthroughFor(
    spec.envPassthrough,
    settings.envPassthrough[input.agent as LaunchableAgentId],
    settings.envPassthroughShared
  );
  if (chosenPassthrough !== undefined) spec.envPassthrough = chosenPassthrough;

  const signIn = input.signIn === true && loginProvider !== null;
  if (signIn) {
    const argv0 = spec.argv[0] ?? binPath ?? input.agent;
    spec.argv = [argv0, ...LOGIN_SIGN_IN_ARGV[loginProvider]];
    delete spec.resumeArgv;
    delete spec.agentSessionId;
    spec.idCapture = 'none';
  }

  // Phase 13: claude's deterministic hook channel. Purely a latency
  // upgrade over its pid file, so a failure to write the settings file
  // just means no flag — never a failed create (and never a `claude
  // --settings <missing>` that would refuse to start).
  //
  // PHASE 202 SKIPS IT FOR A SIGN IN. That session runs one vendor command
  // and exits; there is no turn to watch, and the status line tap would post
  // an account this meter is not on, which the ingest drops anyway.
  if (input.agent === 'claude' && !signIn) {
    // Phase 182 passes the working directory too, and for ONE read: whether
    // the person's own `.claude/settings.json` in this project already names
    // a status line, in which case Tortie installs none of its own.
    const settingsPath = ensureClaudeHookSettings(deps.hookServer, id, cwd);
    if (settingsPath !== null) {
      spec.argv = withClaudeSettingsFlag(spec.argv, settingsPath);
      if (spec.resumeArgv !== undefined) {
        spec.resumeArgv = withClaudeSettingsFlag(spec.resumeArgv, settingsPath);
      }
    }
  }
  // Phase 15 — SpecStory capture. The wrap is applied to BOTH argvs and to
  // nothing else: `spec.argv` becomes `specstory run <provider> … -c "<the
  // same argv>"`, and an already-armed `resumeArgv` gets the identical
  // treatment, so a pre-assigned session (claude/gemini/pi) is armed
  // WRAPPED from the moment the row is written and a restore keeps
  // capturing without anyone having to remember to re-wrap it.
  //
  // A decline is never fatal and never silent: the session launches bare
  // and the sentence reaches the user (toast) and the log.
  let capture: SpecstoryCaptureRecord | undefined;
  let captureDeclined: string | null = null;
  // PHASE 91. The second term is the SAME answer read at the top of this
  // method, above the remote branch. Read here as well, so that an edit
  // which moves or removes that branch still cannot compose a wrap for a
  // session that runs on another machine.
  if (
    input.capture === true &&
    captureRefused === null &&
    input.agent !== 'shell'
  ) {
    const wrapped = await wrapForCapture(input.agent, spec.argv);
    if (wrapped.argv !== null && wrapped.record !== null) {
      capture = wrapped.record;
      spec.argv = wrapped.argv;
      if (spec.resumeArgv !== undefined) {
        const resumeWrapped = wrapWithRecord(wrapped.record, spec.resumeArgv);
        if (resumeWrapped !== null) spec.resumeArgv = resumeWrapped;
      }
    } else {
      captureDeclined = wrapped.declined;
    }
  }

  // PHASE 21 (A8 + G6) — record the contract, not a pointer to the registry.
  //
  // Restore used to ask the LIVE registry whether this agent's resume needs
  // its original directory, and the registry answers for the agent Tortie
  // launches today. For an id it no longer launches the answer was `false`,
  // and for a pi shaped agent `false` means restore opens an empty session
  // that looks resumed. Everything restore reads for correctness is written
  // here instead, while it is still true.
  //
  // Two awaits, neither of which spawns anything: the two realpath calls
  // are one fs lookup each. The version the row records was read above,
  // before the launch was composed (Phase 350), and is not read again here,
  // so a scan that answers during this create's awaits leaves this one row's
  // version NULL, which costs only the restore's version sentence for it. The
  // resolved cwd is recorded because it is the store key for five of the
  // eleven agents, so a moved or re-cloned checkout is the difference between
  // finding the conversation and not.
  const cwdReal = await realpath(cwd).catch(() => cwd);
  const projectReal = await realpath(input.projectPath).catch(
    () => input.projectPath
  );

  const now = Date.now();
  // The whole row is composed in ./launch-plan (Phase 42 stage 5): every
  // field restore depends on is decided there, while it is still true
  // (Phase 21, A8 + G6), and the composition has a direct unit test. The
  // predicted tmuxName is replaced below with the name tmux actually
  // applied (dedupe may append “-2”).
  const record: ManifestSessionRecord = {
    ...newSessionRecord({
      id,
      input,
      cwd,
      spec,
      capture,
      agentVersion,
      binPath,
      cwdReal,
      projectReal,
      now,
      // PHASE 202. The NAME, or null for the vendor's own default location.
      // `login.name` is already the RESOLVED answer, so a row never records a
      // login the launch did not actually get.
      login: login?.name ?? null
    }),
    // PHASE 71, migration 013. Where a session runs is decided once, at
    // create, and stated on the row rather than assumed by every later
    // reader. This method is the local create, so the answer is this Mac. A
    // session on another machine takes a different path entirely and gets no
    // manifest row at all in this release, which is what the refusal in
    // ../manifest/sessions-repository.ts holds true.
    machineId: LOCAL_MACHINE
  };

  // §2.4 Step 0: durability record exists BEFORE the process does — which
  // is exactly the window a concurrent reconcile must not judge (16.5.1).
  // Held until the row is bound to a live tmux id below.
  deps.createsInFlight.set(id, now);
  faultPoint('create.before-declaration');
  deps.manifest.insertSession(record);
  faultPoint('create.after-declaration');

  // F3 (Phase 12.7, research 21 §8) — LAUNCH BY BARE NAME. See
  // spawnArgvFor in ./launch-plan for the whole rule: why the manifest
  // keeps the absolute path while the spawn uses the bare name, and how a
  // captured session gets the same protection one level in.
  const launchArgv = spawnArgvFor(spec.argv, bareName, capture);

  // PHASE 33. The variables this row asks Tortie to read from the login
  // shell. One probe, group killed on the `PATH_CAPTURE_TIMEOUT_MS` deadline
  // in ../tmux/resolve.ts, and nothing is spawned at all when the row names
  // none, which is every compiled agent as shipped.
  //
  // PHASE 275 CORRECTED THIS COMMENT. It claimed three seconds, and the
  // deadline has been `PATH_CAPTURE_TIMEOUT_MS = 10_000` for as long as this
  // call has existed. The constant is NAMED here rather than its value
  // restated, so a later change to it cannot make this line wrong again — and
  // the old number is not written out even as a quotation, because
  // `conformance:agents` rule 34 reads this file with a regular expression and
  // cannot tell a quotation from a claim.
  //
  // WHO PAYS FOR THIS PROBE MOVED IN PHASE 275, and it is a stated cost rather
  // than a defect. A person who set a name for claude alone paid it on claude
  // launches and nowhere else. One name on the SHARED list makes every agent's
  // create pay it. Measured on the operator's own login shell with the
  // product's own recipe: 52 names, median 1,110 ms over five runs. A person
  // who sets a key wants the key; the defence is that the shared list is empty
  // at install and that an empty union spawns nothing at all.
  //
  // The resolved pairs live in this local and in the tmux `-e` set, and
  // nowhere else. They are deliberately NOT put on `spec.env`, because that
  // is written into the manifest row verbatim and replayed at restore, which
  // is how option B in research 41 put provider keys into SQLite in plain
  // text. Restore reads the NAMES off the row and probes again.
  let resolvedEnv: Record<string, string> = {};
  let envProbe: tmux.CaptureEnvResult | null = null;
  if (spec.envPassthrough !== undefined && spec.envPassthrough.length > 0) {
    // PHASE 276. `loginShellEnvFor` and not `captureLoginShellEnv`: while
    // src/main/env/watch.ts is watching the person's shell files, this answer
    // comes out of one process-lifetime slot and the create costs milliseconds
    // instead of the second measured above. It falls back to the probe itself
    // whenever the slot cannot answer — cold, dropped, disarmed, or missing a
    // name this row asks for — so a session never starts without a key the
    // person set in order to save that second.
    envProbe = await tmux.loginShellEnvFor(spec.envPassthrough);
    resolvedEnv = envProbe.values;
  }

  // PHASE 374 (build/p374/SPEC.md D4 to D9). The Antigravity plan meter's
  // `--settings`, or nothing, straight after the program on THE ARGV ABOUT TO
  // START and on nothing else.
  //
  // THE POSITION IS THE RULE. The row was written above and its argv, its armed
  // resume and its env are never touched, so nothing this answers is replayed by
  // a restore, a Restart, a resume in place or an older Tortie. And it is the
  // last thing before the spawn, so what it read of the file, of the folder and
  // of the person's own settings is what stands when agy starts.
  //
  // A PROGRAM WITH NOTHING AFTER IT STAYS ONE ELEMENT. tmux hands a command of
  // one element to the person's shell and starts a command of several itself,
  // so more elements would take agy off the road that reads their `~/.zshenv`
  // (the proxy, the certificate file, the key set there). With flags of their
  // own the argv was several already, and the two tokens go in as elements.
  //
  // For every other agent, and with the switch off, `spawnArgv` IS `launchArgv`.
  // Nothing here awaits, starts anything or throws: any doubt answers `[]` and
  // the session starts exactly as it starts with the switch off.
  const meterOn = (input.agent as LaunchableAgentKind) === 'antigravity' && antigravityMeterOn();
  const probed = meterOn ? probedVersionFor('antigravity', binPath, spawnedBy) : null;
  const meterArgs = meterOn
    ? antigravityMeterArgs({
        sessionId: id,
        probed,
        argv: launchArgv,
        captured: capture !== undefined,
        home: homedir()
      })
    : [];
  const [program, ...programArgs] = launchArgv;
  const spawnArgv =
    program === undefined || meterArgs.length === 0
      ? launchArgv
      : programArgs.length === 0
        ? [antigravityShellLine(program, meterArgs)]
        : [program, ...meterArgs, ...programArgs];

  let info: tmux.TmuxSessionInfo;
  try {
    // PHASE 202. The login layer goes in as its own argument rather than
    // through `spec.env`, because `spec.env` is written into the manifest
    // row verbatim and replayed at restore. The row carries the NAME and
    // this directory is composed again at every launch.
    const paneEnv = paneEnvFor(spec.env, resolvedEnv, id, process.env, loginEnv);
    // PHASE 379 (build/p379/SPEC.md D27). The builder keys a Claude Code
    // session in an Orchestrator clone folder gets, minus every name its own
    // `-e` set holds, or none. NEVER on the row, never in `paneEnv` and never
    // an argument: `createSession` hands them to tmux as the client's
    // environment. Asked here, inside the spawn's try and before the spawn, so
    // the catch below still removes the row if anything before the spawn
    // throws, and it never throws (no keys is its only failure).
    const secretEnv = await builderKeysEnvFor({ cwd, agent: input.agent, paneEnvNames: Object.keys(paneEnv) });
    info = await tmux.createSession({
      displayName: input.name,
      cwd,
      argv: spawnArgv,
      env: paneEnv,
      secretEnv,
      // PHASE 368 (D3). Made at the size it will be shown, decided above.
      ...(size !== null ? { size } : {})
    });
  } catch (err) {
    // Spawn never happened — a lingering row would resurrect a session
    // the user never got.
    deps.createsInFlight.delete(id);
    // PHASE 374. The place made for its numbers goes with it. Never throws.
    if (meterArgs.length > 0) forgetAntigravitySession(id);
    deps.manifest.deleteSession(id);
    throw err;
  }

  // PHASE 360 (D1). THE POINT OF NO RETURN. The spawn answered, so a session
  // is running from here on, and nothing below may answer a failure for it or
  // end it. Every step that can throw runs through `afterSpawn` or
  // `afterSpawnRead` (see the paragraph above AFTER_SPAWN_WORDS).
  faultPoint('create.after-spawn');

  deps.liveIds.set(id, info.sessionId);
  deps.byTmuxId.set(info.sessionId, id);
  deps.createsInFlight.delete(id);
  // tmux may have deduped the name ("foo-2"), and `new-session -P -F`
  // hands back the pane pid — the F2 forensic anchor, recorded once here
  // because tmux forgets it the moment the dead pane is reaped.
  //
  // PHASE 360 (D3). A write that fails (a busy lock, a full disk, the stopped
  // list) leaves the row with the predicted name and no pid, as the parent
  // left it, and is not retried: a busy retry waits out `BUSY_TIMEOUT_MS`
  // (../db/sqlite.ts) a second time and a stopped list refuses every write.
  // The answer below carries the name tmux applied either way.
  let recorded = true;
  if (info.tmuxName !== record.tmuxName || info.panePid !== undefined) {
    recorded = afterSpawn('record', id, () => {
      deps.manifest.updateSession(id, {
        ...(info.tmuxName !== record.tmuxName
          ? { tmuxName: info.tmuxName }
          : {}),
        ...(info.panePid !== undefined ? { panePid: info.panePid } : {})
      });
    });
  }

  faultPoint('create.after-launch-record');

  // PHASE 33. The pane is running and it is bound to its live tmux id, so
  // the notice can name a session that exists. It says one thing: this pane
  // started without a variable its row promises. Nothing else on the machine
  // would ever say so, and the agent inside it fails much later with a
  // message about its provider rather than about the shell.
  // PHASE 202. The pane exists and it is running under the DEFAULT login,
  // because the login it asked for is gone. Said here, beside the session it
  // is about, for the reason the sentence below is said here: nothing else on
  // the machine would say it, and the alternative is a person wondering why
  // their agent is signed in as somebody else.
  //
  // PHASE 360 (D6). A notice goes to every window, and a window that cannot
  // be sent to throws (../typed-events has no guard around the send), so each
  // notice runs through the guard. The conditions read fields only and stay
  // outside it.
  if (login !== null && login.fellBack && login.asked !== null) {
    const asked = login.asked;
    afterSpawn('login-notice', id, () => {
      postDurabilityNotice({
        kind: 'login-fell-back',
        sessionId: id,
        sessionName: input.name,
        login: asked
      });
    });
  }
  if (envProbe !== null && (envProbe.missing.length > 0 || envProbe.probeFailed)) {
    afterSpawn('env-notice', id, () => {
      postDurabilityNotice({
        kind: 'env-unresolved',
        sessionId: id,
        sessionName: input.name,
        names: envProbe.missing,
        probeFailed: envProbe.probeFailed
      });
    });
  }

  // Mirror metadata into tmux user options so the durable server is
  // self-describing even if the manifest is lost (§2.4 Step 0.2).
  // Best-effort: a failed mirror must not fail the create.
  try {
    await tmux.setSessionOption(info.sessionId, '@gmux-id', id);
    faultPoint('create.after-identity-stamp');
    await tmux.setSessionOption(info.sessionId, '@gmux-agent', input.agent);
    if (spec.agentSessionId !== undefined) {
      await tmux.setSessionOption(
        info.sessionId,
        '@gmux-session-id',
        spec.agentSessionId
      );
    }
  } catch (err) {
    // PHASE 360 (fix round). Read with `?.`: a rejection that carries no value
    // made `(err as Error).message` throw here, inside the catch, and that
    // throw answered a failure for the running session (the attack lens's
    // plant, at the parent and at the build alike).
    sessionsLog.warn(
      `could not mirror metadata into tmux options: ${String((err as Error | undefined)?.message)}`
    );
  }

  // Agents with no pre-assignment (codex, muse, qwen, deepseek,
  // antigravity): read the id back out of their store after spawn and
  // record the armed resume argv. The pane pid and tmux session id are the
  // correlation keys — qwen writes a descendant pid, muse writes the pane.
  //
  // PHASE 360 (D7). A watch that could not start does not unmake the
  // session: `refresh()` and the boot rescue arm it again, as they do for a
  // watch that timed out (./id-harvest.ts).
  if (spec.idCapture === 'store-harvest') {
    afterSpawn('id-capture', id, () => {
      deps.startIdCapture(
        id,
        input.agent,
        {
          // `cwdReal`, not `cwd`. The row keeps the folder the user chose and
          // the harvest needs the folder itself: pi and qwen build their
          // store directory from it, and every ownership rule in
          // ./claim-strength.ts compares it as a string. Two panes in one
          // physical folder can spell it two ways, e.g. /tmp and /private/tmp.
          cwd: cwdReal,
          sinceTs: now,
          tmuxSessionId: info.sessionId,
          ...(info.panePid !== undefined ? { panePid: info.panePid } : {})
        },
        input.extraArgs ?? [],
        { atCreate: true }
      );
    });
  }

  // A capture the user asked for and did not get is said NOW, next to the
  // session it is about — the alternative is discovering an empty
  // .specstory/history days later and blaming SpecStory for it.
  //
  // PHASE 360 (D6). Through the guard, for the reason the two notices above
  // are.
  if (captureDeclined !== null) {
    afterSpawn('capture-notice', id, () => {
      sessionsLog.warn(`${captureDeclined} (session "${input.name}")`);
      broadcast(EVT_CAPTURE_NOTICE, {
        kind: 'declined',
        sessionId: id,
        sessionName: input.name,
        message: captureDeclined
      });
    });
  }

  // Phase 22 (research 29 §8.2): record what this agent's configuration was
  // at this moment, so that "why did that agent not use the skill I just
  // wrote" has an answer later. No agent writes this down for itself, and
  // Tortie owns the launch, so this is the only place it can be recorded.
  //
  // NOT AWAITED, AND THAT IS THE DESIGN RATHER THAN AN OMISSION. It returns
  // void so nobody can await it. The scan walks configuration directories,
  // which is about 15 ms warm and was measured at 7.1 s on a cold page cache
  // for the equivalent walk, and a launch must never wait on either. It is
  // last in this method for the same reason: every durability-critical
  // effect above it has already happened, so nothing it does or fails to do
  // can reach them.
  //
  // PHASE 360 (fix round, build/p360/SPEC.md D21). NOT TRIED WHEN THE RECORD
  // WRITE ABOVE COULD NOT BE MADE. The same store has just refused a write, and
  // its own write is synchronous: behind a write lock another process holds it
  // waited out the busy timeout on the main thread before the create could
  // answer, so a create that answered its session took 15.4 s where the
  // parent's false failure took 10.4 s (lens A, measured twice). A stopped list
  // refuses it at once and a full disk refuses it too. The parent never reached
  // this line when that write failed, so the session has no snapshot there
  // either, and the readout says so in its own sentence.
  if (recorded) {
    recordLaunchContext(deps.manifest, {
      sessionId: id,
      reason: 'create',
      agent: input.agent,
      cwd: cwdReal
    });
  }

  // PHASE 374 (D8). No reading stood for the file this session runs, because
  // agy replaced itself since the scan or nothing has been scanned. This session
  // carries no flag and is not touched. The row is read again now, at most once
  // for any one file, so the NEXT session does. Not awaited, and never an answer
  // this create gives.
  if (meterOn && probed === null) {
    try {
      void rereadAgent('antigravity').catch(() => undefined);
    } catch {
      /* a reading is a convenience; this session is already running */
    }
  }

  // PHASE 360 (D4). The broadcast reads the session list and the project list
  // and sends to every window. 357's D19 already answers the last clean list
  // when the list has stopped; any other failure (a busy or I/O error on
  // either read, a window that cannot be sent to) is logged here, and the next
  // broadcast sends the list.
  afterSpawn('broadcast', id, () => {
    deps.broadcastSessions();
  });
  // PHASE 360 (D5). The read-back. When it cannot read (the broadcast's own
  // read stopped the list, or any other error), the create answers the row it
  // wrote. Either way the answer carries the name tmux applied, which is the
  // stored name when the write above landed and the truth when it did not.
  const stored = afterSpawnRead('read-back', id, () => deps.manifest.getSession(id), undefined);
  return toSession({ ...(stored ?? record), tmuxName: info.tmuxName });
}
