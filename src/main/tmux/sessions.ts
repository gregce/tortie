/**
 * Session operations against the private gmux tmux server.
 *
 * Naming discipline (FINAL-REPORT §2.4 Step 0):
 *  - the user-visible DISPLAY name lives in the manifest / UI;
 *  - the tmux-side name is its sanitized form (`.`/`:`/`/` → `-`, because
 *    tmux 3.7+ accepts those verbatim and they break `-t` target syntax);
 *  - immediately after create we resolve the session's immutable `$-id`
 *    (via `new-session -P -F`) and every later command targets that id —
 *    or an `=`-prefixed exact name — never a bare name.
 *
 * All commands flow through supervisor.execTmux(), which classifies
 * failures into structured GmuxErrors.
 *
 * PHASE 379 (build/p379/SPEC.md D27): A KEY IS NEVER AN ARGUMENT. A create
 * handed `secretEnv` gives the pane those variables through the tmux CLIENT's
 * environment under `-N`, never as `-e` and never as any element of an argv;
 * the section "the keyed create" below holds the measurement and the order.
 * Every `-e` pair still rides the argv exactly as it did, which is why the
 * person's own `-e` names are taken out of the keys rather than the other way.
 */

import { existsSync } from 'node:fs';
import { sanitizeTerminalSize, type TerminalSize } from '@shared/terminal-size';
import { tmuxArgument, tmuxFolderArgument } from './argument';
import { isControlSession } from './control-client';
import { gmuxError, isGmuxError } from '../errors';
import {
  dedupeSessionName,
  formatSessionTarget,
  sanitizeSessionName
} from './names';
import { execTmux } from './supervisor';

// ---------------------------------------------------------------------------
// Shapes
// ---------------------------------------------------------------------------

/** What tmux knows about one live session. */
export interface TmuxSessionInfo {
  /** Immutable tmux id, e.g. "$3". Target of choice for every command. */
  sessionId: string;
  /** Current tmux-side (sanitized) name. */
  tmuxName: string;
  /** Session creation time, epoch milliseconds. */
  createdAt: number;
  /** True when at least one client is attached. */
  attached: boolean;
  /** Number of windows (gmux uses exactly one per session). */
  windows: number;
  /**
   * The `@gmux-id` user option gmux stamps on every session it creates or
   * restores — the manifest row id. THE identity (Phase 12.7 / research 21
   * §6): names are mutable and reusable, this is not. Undefined for sessions
   * gmux did not create (or whose stamp failed).
   */
  gmuxId?: string;
  /**
   * `#{pane_pid}` of the session's pane, captured at create only (the create
   * format asks for it; `list-sessions` does not). Recorded in the manifest
   * so a post-mortem can correlate a death against `ps` history.
   */
  panePid?: number;
}

export interface CreateTmuxSessionInput {
  /** User-visible display name; the tmux name is derived from it. */
  displayName: string;
  /** Absolute working directory for the new session. */
  cwd: string;
  /**
   * Command argv, e.g. ["claude", "--session-id", "<uuid>"].
   * Omitted/empty → tmux default shell.
   */
  argv?: string[];
  /** Extra environment variables for the pane (tmux `-e KEY=VALUE`). */
  env?: Record<string, string>;
  /**
   * PHASE 379 (build/p379/SPEC.md D27). Variables the pane gets that must
   * NEVER be an argument: the builder keys a Mac was sent. They go to tmux as
   * the CLIENT's environment under `-N` (`ExecTmuxOptions.env` and `noStart`),
   * each name listed in the server's `update-environment` first, so tmux copies
   * them into the new session from the client and no `ps` line, no message line
   * of the server's and no failed command's text can hold a value; once the
   * session exists each is unset from its environment, the pane keeping its
   * copy. A name `env` also holds is dropped here: the person's own `-e` wins,
   * as tmux would let it anyway. Absent or empty, the create is byte for byte
   * what it was.
   */
  secretEnv?: Readonly<Record<string, string>>;
  /**
   * PHASE 353 (build/p353/SPEC.md D354-3, D354-4). Hand `cwd` to tmux EXACTLY
   * as given, with nothing held back, which is how every create handed it
   * before this phase. Asked only by a restore of a row recorded before this
   * phase whose folder tmux reads (`folderAsRecordedFor` in
   * ../restore/restore.ts): such a pane started where tmux read the folder,
   * and its agent filed its conversation there. Absent, the folder is held
   * back by `tmuxFolderArgument`, so the pane starts in `cwd` itself. The `-e`
   * pairs and the argv are held back either way.
   */
  folderAsRecorded?: true;
  /**
   * PHASE 368 (build/p368/SPEC.md D2, D3). The size of the terminal this
   * session will be shown in. It becomes `-x` and `-y` on the `new-session`
   * line, which sizes the window and the session's `default-size`, so the
   * program in it starts at the size its pane draws at. Absent, or not a whole
   * size inside the attach host's bounds, sends neither, and the session is
   * made at tmux's 80 by 24 as every create was before this phase.
   */
  size?: TerminalSize;
}

// ---------------------------------------------------------------------------
// list-sessions format: name LAST so embedded spaces can't break parsing
// (a session really is called "zen of tortie" on this machine). Every field
// before it is space-free: ids, counts, and `@gmux-id` (a UUID, or EMPTY for
// a session gmux did not create — hence `(\S*)`, which matches the empty run
// between the two spaces tmux emits for an unset option).
//
// CREATE_FORMAT adds `#{pane_pid}`, which only resolves against a single
// unambiguous pane — true for `new-session -P -F`, not for `list-sessions`
// (research 21 §10: the pid is captured at create so a death is correlatable
// against `ps` history long after tmux has forgotten the pane).
// ---------------------------------------------------------------------------

const LIST_FORMAT =
  '#{session_id} #{session_created} #{session_attached} #{session_windows} #{@gmux-id} #{session_name}';

const CREATE_FORMAT =
  '#{session_id} #{session_created} #{session_attached} #{session_windows} #{@gmux-id} #{pane_pid} #{session_name}';

/** Exported for the format tests — every other caller goes through the ops. */
export function parseListLine(
  line: string,
  withPanePid = false
): TmuxSessionInfo | null {
  // <"$id"> <created-epoch-s> <attached> <windows> <@gmux-id> [pid] <name…>
  const re = withPanePid
    ? /^(\$\d+) (\d+) (\d+) (\d+) (\S*) (\d*) (.*)$/
    : /^(\$\d+) (\d+) (\d+) (\d+) (\S*) (.*)$/;
  const m = re.exec(line);
  if (m === null) return null;
  const gmuxId = m[5] as string;
  const info: TmuxSessionInfo = {
    sessionId: m[1] as string,
    createdAt: Number(m[2]) * 1000,
    attached: Number(m[3]) > 0,
    windows: Number(m[4]),
    tmuxName: (withPanePid ? m[7] : m[6]) as string
  };
  if (gmuxId.length > 0) info.gmuxId = gmuxId;
  if (withPanePid) {
    const pid = Number(m[6]);
    if (Number.isFinite(pid) && pid > 0) info.panePid = pid;
  }
  return info;
}

// ---------------------------------------------------------------------------
// Operations
// ---------------------------------------------------------------------------

export interface ListSessionsOptions {
  /** Include the hidden gmux-control session (default false). */
  includeControl?: boolean;
}

/**
 * List live sessions. The pinned `gmux-control` event-bus session is
 * filtered out unless asked for — it must never reach the UI.
 * @throws GmuxError TMUX_UNREACHABLE when the server is not running.
 */
export async function listSessions(
  options: ListSessionsOptions = {}
): Promise<TmuxSessionInfo[]> {
  const stdout = await execTmux(['list-sessions', '-F', LIST_FORMAT]);
  const sessions: TmuxSessionInfo[] = [];
  for (const line of stdout.split('\n')) {
    if (line.length === 0) continue;
    const info = parseListLine(line);
    if (info === null) continue;
    if (!options.includeControl && isControlSession(info.tmuxName)) continue;
    sessions.push(info);
  }
  return sessions;
}

/**
 * Create a detached session running `argv` in `cwd`, named after the
 * sanitized display name (deduped against live sessions — "a.b" and "a:b"
 * both sanitize to "a-b"). Resolves the immutable `$-id` atomically via
 * `new-session -P -F` (verified on tmux 3.6a) — no list round-trip race.
 */
export async function createSession(
  input: CreateTmuxSessionInput
): Promise<TmuxSessionInfo> {
  if (input.displayName.trim().length === 0) {
    throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');
  }
  if (!existsSync(input.cwd)) {
    throw gmuxError(
      'INVALID_INPUT',
      'The working directory for this session does not exist.',
      input.cwd
    );
  }
  // PHASE 379 (D27). The keys, checked before anything is sent: a pair that
  // does not hold refuses the create whole and starts nothing.
  const secret = secretEnvOf(input);

  const taken = new Set(
    (await listSessions({ includeControl: true })).map((s) => s.tmuxName)
  );
  const tmuxName = dedupeSessionName(
    sanitizeSessionName(input.displayName),
    taken
  );

  const args = ['new-session', '-d', '-P', '-F', CREATE_FORMAT, '-s', tmuxName];
  // PHASE 368 (build/p368/SPEC.md D3). A detached session is made at `-x` by
  // `-y` and keeps it as its `default-size` (cmd-new-session.c, 3.7b), so the
  // first attach, spawned at the same size, changes nothing the program sees.
  // Without a size this pushes nothing and the session is made at 80 by 24.
  const size = sanitizeTerminalSize(input.size);
  if (size !== null) {
    args.push('-x', String(size.cols), '-y', String(size.rows));
  }
  // PHASE 353 (build/p353/SPEC.md D354-1, D354-3). tmux reads `-c` as a format
  // and every element as the end of a command when it ends in `;`, so the
  // folder, each pair and each argv element are handed held back
  // (./argument.ts), and the pane starts in `cwd` with exactly the env and argv
  // asked for. The existence check above asks the folder itself.
  args.push(
    '-c',
    input.folderAsRecorded === true ? input.cwd : tmuxFolderArgument(input.cwd)
  );
  for (const [key, value] of Object.entries(input.env ?? {})) {
    args.push('-e', tmuxArgument(`${key}=${value}`));
  }
  const argv = input.argv ?? [];
  if (argv.length > 0) {
    // tmux 3.4+ accepts the command as an argument vector (no shell quoting
    // hazards); verified against 3.6a with multi-word argv.
    args.push('--', ...argv.map(tmuxArgument));
  }

  // PHASE 379 (D27). A keyed create: each name listed in the server's
  // `update-environment` (only when it is not already), then the create with
  // the keys in the CLIENT's environment under `-N`, and nothing of them in
  // `args`. Without keys this is the one `execTmux(args)` it always was.
  if (secret !== null) await listInUpdateEnvironment(Object.keys(secret));
  const stdout =
    secret === null ? await execTmux(args) : await execTmux(args, { env: secret, noStart: true });
  const firstLine = stdout.split('\n')[0] ?? '';
  const info = parseListLine(firstLine, true);
  if (info === null) {
    throw gmuxError(
      'SPAWN_FAILED',
      'tmux created the session but returned an unparseable id.',
      firstLine
    );
  }
  if (secret !== null) await settleSecretEnv(info.sessionId, Object.keys(secret));
  return info;
}

// ---------------------------------------------------------------------------
// PHASE 379: the keyed create (build/p379/SPEC.md D27, §0.1 item 10)
// ---------------------------------------------------------------------------
//
// WHY THE CLIENT'S ENVIRONMENT AND NOT `-e`. Every `-e NAME=value` is an
// element of the tmux client's argv, readable by every local account through
// the setuid `/bin/ps` for as long as the client lives (10 s when the server
// stalls), kept with its value in the server's message log after `-u` and
// after the session ends, and carried whole by a failed command's error text
// (research-keys and its attack, build/p379/SPEC.md §3). A variable in the
// client's ENVIRONMENT is none of those: tmux sends it to the server in the
// client's identify messages and, when the server's `update-environment`
// names it, copies it into the new session. MEASURED on the vendored 3.7b and
// Homebrew's 3.6a: a 64- and a 4,096-byte value reached the pane, no held
// client's command line and no message line held it, `-e` beat it, a client
// with no key left the name unset, and `-N` with no server started none.
//
// WHAT STAYS, STATED. A name appended here stays listed for the server's life,
// so a later session whose client does not carry it gets the name unset in
// its session environment (the measurement's `noKeyClient`), which changes
// nothing while the server's global environment does not hold that name.

/** A key's name: no `=`, nothing a tmux pattern reads as a glob, no NUL. */
const SECRET_ENV_NAME = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/;
/**
 * The most bytes one key's value may hold here. tmux drops a client variable
 * over its 16 KiB message cap with no error (measured with 20,000 bytes), so
 * this stays well under it; a release caps a value at 4,096.
 */
export const SECRET_ENV_VALUE_MAX = 8_192;
/** The most keys one create carries, so the listing and the clean-up stay bounded. */
const SECRET_ENV_NAMES_MAX = 64;

/** A key that is not a name and a value tmux can carry. Names no key and no value. */
export const SECRET_ENV_REFUSED = 'Tortie will not hand that key to a session. Nothing was started.';
/** A key that did not reach the new session (the message cap, or a server that disagreed). */
export const SECRET_ENV_MISSED = 'The builder keys did not reach the session. Start it again.';

/**
 * The keys this create carries, checked, minus every name the pane's own `-e`
 * set holds, or null when there are none. Throws {@link SECRET_ENV_REFUSED}
 * for a pair that does not hold, before anything is sent.
 */
function secretEnvOf(input: CreateTmuxSessionInput): Record<string, string> | null {
  const own = input.env ?? {};
  const out: Record<string, string> = {};
  let count = 0;
  for (const [name, value] of Object.entries(input.secretEnv ?? {})) {
    if (
      !SECRET_ENV_NAME.test(name) ||
      typeof value !== 'string' ||
      value.length === 0 ||
      value.includes('\u0000') ||
      Buffer.byteLength(value, 'utf8') > SECRET_ENV_VALUE_MAX
    ) {
      throw gmuxError('INVALID_INPUT', SECRET_ENV_REFUSED, 'refused a key tmux could not carry');
    }
    // The person's own `-e` wins (measured: tmux lets it anyway), and its pair
    // is kept in the session environment as every `-e` pair always was.
    if (Object.prototype.hasOwnProperty.call(own, name)) continue;
    out[name] = value;
    count += 1;
  }
  if (count > SECRET_ENV_NAMES_MAX) {
    throw gmuxError('INVALID_INPUT', SECRET_ENV_REFUSED, 'refused more keys than one create carries');
  }
  return count === 0 ? null : out;
}

/** One listing at a time, so two keyed creates never append one name twice. */
let updateEnvironmentQueue: Promise<void> = Promise.resolve();

/**
 * List each name in the server's global `update-environment`, ONLY when
 * `show-options -gv update-environment`, read just before this create, does
 * not already list it. Names only, never a value.
 */
function listInUpdateEnvironment(names: readonly string[]): Promise<void> {
  const run = async (): Promise<void> => {
    const out = await execTmux(['show-options', '-gv', 'update-environment']);
    const listed = new Set(
      out
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
    );
    for (const name of names) {
      if (listed.has(name)) continue;
      await execTmux(['set-option', '-ga', 'update-environment', name]);
      listed.add(name);
    }
  };
  const next = updateEnvironmentQueue.then(run, run);
  updateEnvironmentQueue = next.catch(() => undefined);
  return next;
}

/**
 * After the keyed create: is each key in the new session's environment (read
 * by name, its value never kept), then unset each from it, the pane keeping
 * its copy, so the session environment holds no key once this answers.
 *
 * A key that did not arrive fails the keyed create with
 * {@link SECRET_ENV_MISSED}, and the session THIS create made a moment ago is
 * ended first, by the immutable id tmux just answered. That is not Tortie
 * ending a person's session: nothing has shown it, listed it or bound a row
 * to it, and the create's caller removes the row it wrote when this throws, so
 * keeping it would leave an agent running that no list shows. A session that
 * is already gone (its program exited at once) took its environment with it,
 * and the create answers as it always did.
 */
async function settleSecretEnv(sessionId: string, names: readonly string[]): Promise<void> {
  const target = formatSessionTarget(sessionId);
  const missing: string[] = [];
  for (const name of names) {
    let present = false;
    try {
      const out = await execTmux(['show-environment', '-t', target, name]);
      present = (out.split('\n')[0] ?? '').startsWith(`${name}=`);
    } catch (err) {
      if (isGmuxError(err, 'SESSION_NOT_FOUND')) return;
    }
    if (!present) missing.push(name);
  }
  for (const name of names) {
    try {
      await execTmux(['set-environment', '-t', target, '-u', name]);
    } catch (err) {
      if (isGmuxError(err, 'SESSION_NOT_FOUND')) return;
      // An unset that failed on a live session leaves that one pair in its
      // session environment, which is where every `-e` pair has always stayed.
    }
  }
  if (missing.length > 0) {
    try {
      await execTmux(['kill-session', '-t', target]);
    } catch {
      // Already gone, which is the state asked for.
    }
    throw gmuxError('SPAWN_FAILED', SECRET_ENV_MISSED, `${String(missing.length)} key(s) missing after the create`);
  }
}

/**
 * Rename a session (target = `$-id` preferred, or exact tmux name).
 * The new tmux name is the sanitized display name, deduped against every
 * OTHER live session. Returns the tmux name actually applied — the caller
 * (manifest layer) stores both it and the display name; the control
 * client's %session-renamed event confirms the sync loop.
 */
export async function renameSession(
  target: string,
  newDisplayName: string
): Promise<{ sessionId: string; tmuxName: string }> {
  if (newDisplayName.trim().length === 0) {
    throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');
  }
  const resolved = await resolveSession(target);
  const taken = new Set(
    (await listSessions({ includeControl: true }))
      .filter((s) => s.sessionId !== resolved.sessionId)
      .map((s) => s.tmuxName)
  );
  const tmuxName = dedupeSessionName(
    sanitizeSessionName(newDisplayName),
    taken
  );
  if (tmuxName !== resolved.tmuxName) {
    await execTmux(['rename-session', '-t', resolved.sessionId, tmuxName]);
  }
  return { sessionId: resolved.sessionId, tmuxName };
}

/** Kill a session. Idempotent: killing an already-gone session is a no-op. */
export async function killSession(target: string): Promise<void> {
  try {
    await execTmux(['kill-session', '-t', formatSessionTarget(target)]);
  } catch (err) {
    if (isGmuxError(err, 'SESSION_NOT_FOUND')) {
      return; // already gone — the desired state
    }
    throw err;
  }
}

/** True when the target exists on the private server. */
export async function hasSession(target: string): Promise<boolean> {
  try {
    await execTmux(['has-session', '-t', formatSessionTarget(target)]);
    return true;
  } catch {
    return false;
  }
}

/**
 * Resolve a session reference to its immutable `$-id` before a PANE command.
 *
 * VERIFIED on tmux 3.6a: `capture-pane -t '=name'` fails with "can't find
 * pane" — the `=` exact-match prefix is honored in target-SESSION resolution
 * (has-session, kill-session) but NOT in target-PANE resolution. Promoted
 * here from src/main/restore/snapshots.ts (standing guardrail 3: one copy)
 * because terminal capture is the second caller.
 */
export async function resolvePaneTarget(target: string): Promise<string> {
  if (target.startsWith('$')) return target;
  const live = await listSessions({ includeControl: true });
  const found = live.find((s) => s.tmuxName === target);
  if (found === undefined) {
    throw new Error(`no live tmux session named "${target}"`);
  }
  return found.sessionId;
}

export interface CapturePaneOptions {
  /**
   * `-J` joins wrapped lines. Right for snapshot replay (the default, kept
   * for every existing caller); WRONG for a screenshot, which must reproduce
   * the on-screen wrapping — pass `false` there (research 17 §2.1).
   */
  join?: boolean;
}

/**
 * Capture the last `lines` of a session's active pane, ANSI colors intact
 * (`-e`). Feeds reboot snapshots at quit (FINAL-REPORT §2.4 Step 2), the
 * beyond-viewport terminal captures (Phase 12 item 2), and the restore
 * verification poll.
 *
 * It does NOT backfill xterm.js after reattach, whatever this comment said
 * before Phase 13.7: no caller does that, and it could not work if one tried
 * — `attach-session` parks the client in the alternate buffer, which has no
 * scrollback. Reading back through a session goes through tmux copy-mode
 * (src/main/tmux/scroll.ts), not through this.
 *
 * Range: `-S -<lines>` with NO `-E`, so the capture runs to the bottom of the
 * VISIBLE screen. (`-E -1` ends at the last history line and excludes the
 * screen entirely — measured on tmux 3.6a.)
 *
 * `target` must already be a pane-addressable target — a `$-id` or a bare
 * name, never `=name`. Use resolvePaneTarget() above.
 *
 * An EXACT range of history lines is not read here. Since Phase 295 it is
 * `captureHistoryLines` (./history-lines.ts), one invocation in which tmux
 * reads the extent and computes the offsets itself, because the two calls
 * this file used to make (a read of the extent, then a capture whose offsets
 * main computed from it) named lines that many rows newer for every line the
 * pane printed between them.
 */
export async function capturePane(
  target: string,
  lines = 10_000,
  options: CapturePaneOptions = {}
): Promise<string> {
  const { join = true } = options;
  return execTmux(
    [
      'capture-pane',
      '-p',
      '-e',
      ...(join ? ['-J'] : []),
      '-t',
      formatSessionTarget(target),
      '-S',
      `-${Math.max(0, Math.floor(lines))}`
    ],
    // Big captures (50k colored lines) can take a moment.
    { timeoutMs: 30_000 }
  );
}

/** Drop a session's server-side scrollback (the Clear action, Phase 12 #1). */
export async function clearPaneHistory(target: string): Promise<void> {
  await execTmux(['clear-history', '-t', formatSessionTarget(target)]);
}

/**
 * Mirror gmux metadata into tmux user options (`@gmux-agent`, …) so the
 * durable server is self-describing even if the manifest is lost
 * (FINAL-REPORT §2.4 Step 0.2).
 */
export async function setSessionOption(
  target: string,
  name: `@gmux-${string}`,
  value: string
): Promise<void> {
  await execTmux(['set-option', '-t', formatSessionTarget(target), name, value]);
}

/** Read back a user option; null when unset. */
export async function getSessionOption(
  target: string,
  name: `@gmux-${string}`
): Promise<string | null> {
  try {
    const out = await execTmux([
      'show-options',
      '-v',
      '-t',
      formatSessionTarget(target),
      name
    ]);
    const value = out.replace(/\n$/, '');
    return value.length > 0 ? value : null;
  } catch {
    return null;
  }
}

/**
 * Read one variable out of a session's tmux environment — the SECOND
 * identity stamp (Phase 12.7 F3 puts `GMUX_SESSION_ID` in every managed
 * pane's env). Used only to rescue a session whose `@gmux-id` option is
 * missing; a session carrying neither stamp is not ours.
 *
 * `show-environment -t <t> NAME` prints `NAME=value`, `-NAME` when the
 * variable is explicitly unset, and exits non-zero when it is unknown.
 */
export async function getSessionEnv(
  target: string,
  name: string
): Promise<string | null> {
  try {
    const out = await execTmux([
      'show-environment',
      '-t',
      formatSessionTarget(target),
      name
    ]);
    const line = out.split('\n')[0] ?? '';
    if (!line.startsWith(`${name}=`)) return null;
    const value = line.slice(name.length + 1);
    return value.length > 0 ? value : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Resolve a `$-id` or exact name to the live session's current identity. */
async function resolveSession(target: string): Promise<TmuxSessionInfo> {
  const sessions = await listSessions({ includeControl: true });
  const found = target.startsWith('$')
    ? sessions.find((s) => s.sessionId === target)
    : sessions.find((s) => s.tmuxName === target);
  if (found === undefined) {
    throw gmuxError('SESSION_NOT_FOUND', 'Session not found.', target);
  }
  return found;
}
