#!/usr/bin/env node
/**
 * probe:p377 — THE PHASE 377 APP RUN (build/p377/SPEC.md §8): a paired device
 * held to the Claude Code sessions of one project and one level, measured
 * through the REAL door beside the parent, and every phone answered as the
 * parent answers it.
 *
 * THE ELECTRONS, ONE AT A TIME AND NEVER TWO AT ONCE, each through
 * build/electron-run.mjs's `withElectron` on ONE scratch profile, a scratch
 * HOME (ZDOTDIR the same, HISTFILE=/dev/null, SHELL=/bin/sh, no
 * TERM_SESSION_ID or TERM_PROGRAM) and the socket build/harness-socket.mjs
 * hands this file (`gmux-p377…`), inside build/with-scratch-machine.mjs's
 * LOOPBACK machine with the quiet shell, its own far HOME and none of the
 * person's keys (`SCRATCH_MACHINE_QUIET_SHELL=1`,
 * `SCRATCH_MACHINE_SCRATCH_HOME=1`, `SCRATCH_MACHINE_NO_OWN_KEYS=1`, which the
 * npm script exports and this file refuses to run without):
 *
 *   1. the PARENT (`P377_PARENT_CHECKOUT`, a BUILT fa76ffd4, required: exit 2
 *      without it) turns the door on, confirms it, pairs phones A and B, makes
 *      the sessions and records A's answers (PA);
 *   2. HEAD on the same profile, with no press (H1);
 *   3. THE PLANTER, a scratch Electron app this file writes into its own run
 *      folder at run time and runs through the helper with
 *      `--use-mock-keychain` (the switch every harness launch of the app takes,
 *      so the seal is the same), which opens `<profile>/gmux/pocket.json`,
 *      REFUSES (exit 2) unless the seal opens, and moves B's row from `phones`
 *      to `scopedPhones` with `{ project: P1, level: 'read', agent: 'claude' }`
 *      (D16: nothing in the shipping app writes a scope, so nothing in it is
 *      asked to);
 *   4. HEAD over the planted store, one Allow, then the attack at Read (PL, RD);
 *   5. the planter again, B at `read-write`;
 *   6. HEAD, one Allow, the attack at Read and write (RW);
 *   7. HEAD relaunched with no press (RL);
 *   7a. (Phase 380.1) the planter, B's scope `'*+shell'` at Read; HEAD, one
 *      Allow, the reads (FS); the planter at Read and write; HEAD, one Allow,
 *      the writes (FS), and the ends of every session this run made;
 *   8. the PARENT over the planted store (DG), the downgrade.
 *
 * WHY ONLY THE LAST LAUNCH NAMES THE SOCKET. A launch that names `tmuxSocket`
 * has its scratch server ended by the helper's teardown, and every arm after
 * PA reads the SAME sessions PA made (H1's answers are compared with PA's, and
 * RD and RW write into the stand-ins PA started). So launches 1 to 7 pass
 * `tmuxSocket: null` with `GMUX_TMUX_SOCKET` in the app's env (the shape
 * probe:p359 and probe:p362 use for a relaunch that must find the sessions
 * live), and the LAST launch (DG) names it: the helper's census reads his
 * session names before and after it, read only, and its teardown ends this
 * run's scratch server. build/harness-socket.mjs ends it again on the way out.
 *
 * WHAT IS REAL. The door, published through the STAND-IN Tailscale
 * (build/p330/tailscale-standin.mjs behind GMUX_TAILSCALE_BIN, preflighted by
 * sha256 before every launch, the process table sampled every second: a real
 * Tailscale FAILS the run); the name check asks build/p332/dns-standin.mjs IN
 * THIS PROCESS on 127.0.0.1; the phones are build/p316/node-phone.mjs, paired
 * through the stand-in's loopback forwarder with mutual TLS.
 *
 * THE AGENTS ARE STAND-INS. The scratch login shell resolves `claude` and
 * `codex` to build/p318/stand-in.mjs's wrappers, and this file REFUSES (exit 2)
 * unless both resolve there and no hidden row's binary does; every other probed
 * registry row is hidden before every launch (build/hidden-agents.mjs), its
 * precheck asked, and the app's own `agents:list` must say nothing resolved but
 * the two stand-ins, under this run. A copy of either name where the app's scan
 * looks refuses the launch (exit 2). The session on the loopback machine is a
 * SHELL, never an agent (a far start could reach an install of his), so the far
 * Claude Code case is held by vitest B3 and C3 and the hostile client's SD2
 * alone, as the spec says. NO VENDOR PROCESS RUNS AND NO MODEL TURN IS SPENT.
 *
 * THE WORLD. Folder P1 (`<run>/p377-one`): a Claude Code stand-in, a Codex
 * stand-in and a shell; folder P2 (`<run>/p377-two`): a Claude Code stand-in;
 * on the loopback machine: a shell in P1's path. B's scope names P1 exactly as
 * main records the Claude Code session's `projectPath`.
 *
 * THE ARMS (SPEC §8), each graded on the stand-ins' own logs, this file's own
 * `capture-pane` and the bytes the door answered, never on a verb's report:
 *   PA   the parent: A and B pair; A's reads (blocked, four sessions queries,
 *        the shell's detail); the shell's screen against this file's own
 *        `capture-pane -p`; one keys write `# p377` with no Enter; and every
 *        route of SPEC §0.1 item 6 for an id nobody has, byte for byte the
 *        spec step's in-process recording (build/p377/fixtures/parent-answers.json)
 *   H1   HEAD on the same profile: confirmed and listening with NO press; A's
 *        reads equal PA's, JSON key order and value, but the named clock
 *        fields (CLOCK_FIELDS); the unknown-id answers byte for byte PA's; the
 *        screen equal to `capture-pane -p`; `# p377` in that pane
 *   PL   the planter (read); HEAD reads `changed`; the lines hold B's scoped
 *        line (SPEC §5, composed here from B's own keys) and A's phone line,
 *        and no phone or Alerts line for B; ONE Allow; confirmed; Settings
 *        lists B among the phones (D18)
 *   RD   B at Read through the real door: its lists hold only the P1 Claude
 *        Code session whatever the query, with no start, rename or End offer;
 *        the P1 shell, the P1 Codex, the P2 Claude Code and the far session
 *        each answer `session`, `turns`, `screen` and `scrollback` exactly as
 *        an id nobody has does; it reads its own session; every one of the 8
 *        writes is 404 with no byte read by any stand-in; a widened query adds
 *        nothing and is refused as a phone's is; A still sees all five
 *   RW   the planter (read-write), one Allow: `choose` presses the P1 stand-in's
 *        committed question once, `say` lands once at its empty prompt, `keys`
 *        and `paste` land as their bytes, each in the stand-in's OWN log; each
 *        of the four on the P1 shell, the P1 Codex, the P2 Claude Code and the
 *        far shell answers the parent's unknown-id bytes for the same body (the
 *        write id substituted) with no byte read by any stand-in and both
 *        shells' panes unchanged; `end`, `start`, `remove`, `rename` 404 in
 *        and out of the scope
 *   RL   HEAD relaunched with no press: confirmed, B's scope line unchanged,
 *        one RD read again
 *   FS   (Phase 380.1, build/p3801/SPEC.md §10.2) B planted as `'*+shell'`,
 *        the agent a Sessions link made since Phase 380.1 carries: at Read the
 *        door reads `changed`, B's line says agent and shell sessions, one
 *        Allow; B lists P1's Claude Code, Codex and shell, each row's agent its
 *        own and the row's last key, and NEVER the loopback machine's shell in
 *        P1's path or P2's Claude Code; `machine=<loopback>` and `agent=shell`
 *        add nothing outside; the far shell's and P2's `session` read as an id
 *        nobody has; then at Read and write (one Allow) a `keys` and a `paste`
 *        (no Enter, no line break) land on P1's shell's input line by this
 *        file's own `capture-pane`, each answered done, while the same two on
 *        the far shell answer the parent's unknown-id bytes and its pane is
 *        unchanged. The ends of the sessions move into its last launch, so RL
 *        no longer ends them when FS runs
 *   DG   the parent over the planted store: `changed`; its lines name no B;
 *        B refused before and after one Allow, after which A reads (with FS
 *        run, the store holds B as `'*+shell'`, which the parent drops whole)
 *   RUN  hygiene: the preflights, the agents held at every launch, every
 *        manifest program the run's, no real Tailscale, every planter exit 0,
 *        everything ended, the scratch socket gone, his census unchanged across
 *        the launch that names the socket, his two histories unmoved
 *
 * STATED, NOT DRIVEN (SPEC D15): a session leaving the scope while a device
 * holds a read or a write. No product path moves a live session's project or
 * agent, so that is held by vitest B5 and C5 and the hostile client's SD10 to
 * SD12.
 *
 * WHAT IT REFUSES TO DO. It never names the person's tmux server (it refuses
 * any socket that is not a `gmux-p377` harness socket); the one read of his
 * server is the helper's own census around the last launch. It binds no real
 * interface and dials nothing but 127.0.0.1, never runs a real `tailscale` and
 * never asks real DNS, reads no keychain and no credential (every Electron runs
 * `--use-mock-keychain`), opens no store but this run's scratch profile's, and
 * signals only the pids the stand-ins wrote in their hellos or whose command
 * line names this run's folder, each read again by `ps` first, never by
 * pattern. It takes NO screenshot. It reads his shell history's size and
 * modified time, under the ACCOUNT's home, and nothing else of it.
 *
 * THE CLAUDE CODE WRAPPER. build/electron-run.mjs's teardown ends every
 * process whose command line names the launch's profile, and the `--settings`
 * file Tortie hands Claude Code lives there, so a Claude Code stand-in PA
 * started would die with PA's launch (the builder's first run read both
 * `Killed (SIGKILL)` at H1). This file's `claude` is p318's wrapper with one
 * change: it hands the stand-in a LINK to that file made in this run's folder.
 *
 * HOW LONG. 48 s for every arm at both builds, six app launches and two
 * planters, measured by its builder on 2026-12-01 at load averages of 9 to 23.
 * Phase 380.1's FS adds two launches and two planters; not yet measured.
 *
 * VERIFIERS ONLY: it starts Electrons. Take the orchestrator's lock.
 *
 *   npm run build && P377_PARENT_CHECKOUT=<a BUILT fa76ffd4> npm run -s probe:p377
 *   P377_ARMS=RD,RW,…   the arms to run (default all; PA, H1 and RUN are always read)
 *   P377_KEEP=1         keep the scratch world and the report for a re-derivation
 *   P377_OUT_DIR=<dir>  where the report goes (default out/p377)
 *   node build/p377/probe-p377.mjs --grader-self-test   every grader on build/p377/fixtures/graders.json; starts nothing
 *   node build/p377/probe-p377.mjs --list-graders       every arm and its clauses; starts nothing
 *   node build/p377/probe-p377.mjs --preflight          the parent, out/ and the stand-ins; starts nothing
 *
 * Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or
 * an arm could not be READ. A launch refused because an agent other than the
 * stand-ins could run is no run, exit 2. A planter that could not open the seal
 * is no run, exit 2. A missing reading is UNREADABLE, never a pass and never
 * the app's failure.
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { loadavg, userInfo } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
// Importing these starts nothing (each says so in its header); the run below is what starts things.
import { withElectron, withoutDevRenderer } from '../electron-run.mjs';
import { cdpEval, wsConnect } from '../cdp-client.mjs';
import { pickRendererTarget } from '../cdp-target.mjs';
import { keyscanText } from '../ssh-run.mjs';
import { AGENTS_LIST_EXPR, hiddenAgentBinaries, hiddenAgentsBesides, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict, writeHiddenAgents } from '../hidden-agents.mjs';
import { chooseOption, freshWriteId, makePhone, pairThrough, pasteText, readOffer, sayText, screenRead, sendKeys, signedGet, signedPost } from '../p316/node-phone.mjs';
import { DEFAULT_SCENARIO, endStandinProcesses, makeStandin, preflightStandin, watchForRealTailscale } from '../p330/tailscale-standin.mjs';
import { NAME_SERVERS_VAR, loopbackOnlyServers, makeDnsStandin } from '../p332/dns-standin.mjs';
import { STANDIN_PATH, hellos, readLog, readState, sendOps, writeWrappers } from '../p318/stand-in.mjs';
import { manifestSessions, within } from '../scratch-login.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE
// ---------------------------------------------------------------------------

/** The parent this phase is measured against (SPEC: origin/main fa76ffd4, 0.118.0's code). */
export const SNAPSHOT = 'fa76ffd4';
export const MACHINE_ID = 'p377far';
export const MACHINE_LABEL = 'p377 loopback';
export const LABEL_A = 'p377 phone A';
export const LABEL_B = 'p377 phone B';
/** The fields an answer may carry that a clock moves (SPEC §8 H1), each named, and nothing else. */
export const CLOCK_FIELDS = Object.freeze(['at', 'ageText', 'blockedSince', 'lastMessageText', 'turn', 'revision']);
/** What A types into the P1 shell at each build, with no Enter (SPEC §8 PA, H1). */
export const KEYS_TEXT = '# p377';
/** How long a moved history is waited on, starting nothing, before it is read again (his rule of 2026-10-20). */
export const HISTORY_QUIET_MS = 180_000;
/** The id nobody has, and the bodies, write ids and targets the spec step recorded (SPEC §2.2), by value. */
export const UNKNOWN = 'no-such-session-0';
export const FIXTURE_W = '0123456789abcdef0123456789abcdef';
export const FIXTURE_Q = '0377037703770377-1';
/** The spec step's in-process recording of the parent's answers (SPEC §2.2): its sha256, pinned. */
export const PARENT_ANSWERS = join(ROOT, 'build', 'p377', 'fixtures', 'parent-answers.json');
export const PARENT_ANSWERS_SHA = '5ac53723c598581f223747ef617530d22fb70cae393d17b347a6dc55b569d445';
/** The four signed reads keyed by a session id (SPEC §0.1 item 6). */
export const ID_READS = Object.freeze(['session', 'turns', 'screen', 'scrollback']);
/** The four writes Read and write adds (D7), and the four no level serves. */
export const LEVEL_WRITES = Object.freeze(['choose', 'say', 'keys', 'paste']);
export const NO_LEVEL_WRITES = Object.freeze(['end', 'start', 'remove', 'rename']);

/**
 * The unknown-id entries A asks at PA and H1, in the spec step's order: the
 * fixture's key, the method, the target and the body (the fixture's own write
 * ids, so a live answer can be compared with the recording byte for byte).
 */
export const UNKNOWN_ENTRIES = Object.freeze([
  ['GET /v1/session unknown', 'GET', `/v1/session?id=${UNKNOWN}`, null],
  ['GET /v1/turns unknown', 'GET', `/v1/turns?id=${UNKNOWN}`, null],
  ['GET /v1/screen unknown', 'GET', `/v1/screen?id=${UNKNOWN}`, null],
  ['GET /v1/scrollback unknown', 'GET', `/v1/scrollback?id=${UNKNOWN}&from=0&count=10&depth=0&wrap=0&keep=0`, null],
  ['POST /v1/end unknown', 'POST', '/v1/end', { batch: false, session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/choose unknown', 'POST', '/v1/choose', { mark: 'abcdefabcdef', marker: '1', question: FIXTURE_Q, session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/say unknown', 'POST', '/v1/say', { session: UNKNOWN, text: 'hello', write: FIXTURE_W }],
  ['POST /v1/say unknown empty text', 'POST', '/v1/say', { session: UNKNOWN, text: '', write: 'f'.repeat(32) }],
  ['POST /v1/keys unknown', 'POST', '/v1/keys', { dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: FIXTURE_Q, write: FIXTURE_W }],
  ['POST /v1/paste unknown', 'POST', '/v1/paste', { dialog: null, session: UNKNOWN, text: 'x', turn: FIXTURE_Q, write: FIXTURE_W }],
  ['POST /v1/remove unknown', 'POST', '/v1/remove', { session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/keys unknown bad name', 'POST', '/v1/keys', { dialog: null, keys: [{ t: '' }], session: UNKNOWN, turn: FIXTURE_Q, write: 'e'.repeat(32) }],
  ['POST /v1/rename unknown', 'POST', '/v1/rename', { name: 'n', session: UNKNOWN, write: FIXTURE_W }]
]);
/** For each of the four level writes, the fixture entry whose body RW sends at a session outside the scope. */
export const OUTSIDE_BODY_OF = Object.freeze({ choose: 'POST /v1/choose unknown', say: 'POST /v1/say unknown', keys: 'POST /v1/keys unknown', paste: 'POST /v1/paste unknown' });

// ---------------------------------------------------------------------------
// THIS FILE'S OWN READINGS (Method 1): transcribed from SPEC §5, §0.1 item 6
// and §8, never imported from the app, so the app is held to the spec.
// ---------------------------------------------------------------------------

/**
 * SPEC §5: the one line a scoped row draws, by level. `words` is the agent's words, Claude Code's for a `'claude'`
 * scope and (Phase 380.1, build/p3801/SPEC.md D3) `agent and shell` for a `'*+shell'` one.
 */
export function scopedLineOf(label, fp, project, level, words = 'Claude Code') {
  return `Allows "${label}", key ${fp}, to ${level === 'read' ? 'read' : 'read and write to'} the ${words} sessions in ${project}`;
}
/** Phase 380.1 (build/p3801/SPEC.md D1): the agent a Sessions link made since Phase 380.1 carries, spelled here. */
export const EVERY_AND_SHELL = '*+shell';
/** What FS types and pastes into P1's shell and the far one: no Enter, no line break. */
export const FS_KEY = 'p3801fsk';
export const FS_PASTE = 'p3801 fs paste';
/** The parent's phone line (SPEC §2.1), which a row with no scope still draws. */
export const phoneLineOf = (label, fp) => `Allows the phone "${label}", key ${fp}`;

/** Every key in CLOCK_FIELDS removed, at every depth, key order kept. */
export function withoutClock(value) {
  if (Array.isArray(value)) return value.map(withoutClock);
  if (value !== null && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) if (!CLOCK_FIELDS.includes(k)) out[k] = withoutClock(v);
    return out;
  }
  return value;
}
/** Two answers' bodies equal, JSON key order and value, but the clock fields; two empty bodies are equal. */
export function sameButClock(a, b) {
  if (a === b) return true;
  try {
    return J(withoutClock(JSON.parse(a))) === J(withoutClock(JSON.parse(b)));
  } catch {
    return false;
  }
}
/** A recorded write answer's body with its write id swapped for `w`. */
export const withWrite = (body, from, to) => String(body).split(`"write":"${from}"`).join(`"write":"${to}"`);

/** The spec step's recording read whole: its key → `{ status, body }` with `body` '' for none, or null. */
export function parentAnswersOf(text) {
  try {
    const json = String(text).split('\n').filter((l) => !l.startsWith('[gmux')).join('\n');
    const o = JSON.parse(json);
    const out = {};
    for (const [k, v] of Object.entries(o)) out[k] = { status: v.status, body: v.body === null ? '' : String(v.body) };
    return out;
  } catch {
    return null;
  }
}

/** A screen's rows as text (runs joined, trailing spaces gone) and `capture-pane -p`'s, each with trailing blank rows dropped. */
export function rowsOfScreen(lines) {
  if (!Array.isArray(lines)) return null;
  return trimRows(lines.map((line) => (Array.isArray(line) ? line.map((run) => String(run?.text ?? '')).join('') : '')));
}
export function trimRows(rows) {
  if (!Array.isArray(rows)) return null;
  const out = rows.map((r) => String(r).replace(/ +$/, ''));
  while (out.length > 0 && out[out.length - 1] === '') out.pop();
  return out;
}
/** The screen the door answered is the screen tmux holds: a 200, rows read both ways, equal row for row. */
export const screenMatches = (s) => s?.status === 200 && Array.isArray(s.rows) && Array.isArray(s.capture) && J(trimRows(s.rows)) === J(trimRows(s.capture));

/** His history moved or not: 'unmoved', 'his terminal' (moved again while the run started nothing), 'held', 'unread'. */
export function historyHeld(history) {
  if (history?.before === history?.after) return 'unmoved';
  if (history?.quiet === null || history?.quiet === undefined) return 'unread';
  return history.quiet.again !== history.after ? 'his terminal' : 'held';
}

// ---------------------------------------------------------------------------
// THE GRADERS. Each arm: a title and clauses `[name, predicate]`. A clause
// that throws is a failed clause. UNREADABLE_WHEN is asked first.
// ---------------------------------------------------------------------------

const every = (o, f) => o !== null && typeof o === 'object' && Object.keys(o).length > 0 && Object.values(o).every(f);
/** The five sessions of the world, each a string. */
const WORLD = ['claudeP1', 'shellP1', 'codexP1', 'claudeP2', 'far'];
const worldWhole = (ids) => ids !== null && typeof ids === 'object' && WORLD.every((k) => typeof ids[k] === 'string');

// PROBE REVIEW (HOW-WE-BUILT-THIS rule 9): the sets each grader holds a reading to are THIS file's constants, never a
// list the reading carries, so a reading that left an entry out (or carried an empty list) is never graded whole.
/** The keys of A's reads, as readTargets names them. */
export const READ_KEYS = Object.freeze(['blocked', 'sessions', 'sessions all', 'sessions agent=codex', 'sessions machine', 'session shell']);
/** The four sessions outside B's scope, by the world's names. */
export const OUTSIDE_KINDS = Object.freeze(['shellP1', 'codexP1', 'claudeP2', 'far']);
/** The eight writes. */
export const ALL_WRITES = Object.freeze([...LEVEL_WRITES, ...NO_LEVEL_WRITES]);
/** A status the door answered, or the 0 a refused or failed connection reads as: a number, never a missing reading. */
const isStatus = (x) => Number.isInteger(x) && x >= 0;
/** The same key set, whatever the order. */
const sameKeys = (a, b) => a !== null && b !== null && typeof a === 'object' && typeof b === 'object' && J(Object.keys(a).sort()) === J(Object.keys(b).sort());
/** The door's refusal: 404 and no body (server.ts `refuse`). */
const doorRefusal = (x) => x?.status === 404 && x.body === '';
/** Exactly one entry per pair of `as` × `bs`, matched by `fa` and `fb`, and nothing else. */
const onePerPair = (list, as, bs, fa, fb) => Array.isArray(list) && list.length === as.length * bs.length && as.every((a) => bs.every((b) => list.filter((x) => x?.[fa] === a && x?.[fb] === b).length === 1));
/** The spec step's recording, read once from disk (never from a reading), or null when it does not read whole. */
let recordingRead;
function recording() {
  if (recordingRead !== undefined) return recordingRead;
  try {
    const text = readFileSync(PARENT_ANSWERS, 'utf8');
    recordingRead = createHash('sha256').update(text).digest('hex') === PARENT_ANSWERS_SHA ? parentAnswersOf(text) : null;
  } catch {
    recordingRead = null;
  }
  return recordingRead;
}
/** The write id a write answer carries. */
const writeIdOf = (body) => /"write":"([0-9a-f]{32})"/.exec(String(body))?.[1] ?? null;
/** An outside answer's expected bytes are the RECORDING's for its verb with its own write id, never another entry's. */
const expectedFromRecording = (o) => {
  const rec = recording()?.[OUTSIDE_BODY_OF[o?.verb]];
  const w = writeIdOf(o?.expected);
  return rec !== undefined && w !== null && o.expected === withWrite(rec.body, FIXTURE_W, w);
};
/**
 * RD's id table: each outside session and an id nobody has, each of the four reads exactly once, each entry asked of
 * the very id its kind names, each the door's 404 with no body, and each outside answer the same bytes as the answer
 * for an id nobody has on that route. The outside ids are sessions A lists, the id nobody has is not.
 */
function byIdHolds(r) {
  const kinds = [...OUTSIDE_KINDS, 'nobody'];
  if (!onePerPair(r.byId, kinds, ID_READS, 'kind', 'route')) return false;
  const idOf = (k) => (k === 'nobody' ? UNKNOWN : r.ids?.[k]);
  if (!r.byId.every((x) => typeof x.id === 'string' && x.id === idOf(x.kind))) return false;
  const listed = r.phoneAll?.rowIds ?? [];
  if (!OUTSIDE_KINDS.every((k) => listed.includes(r.ids[k])) || listed.includes(UNKNOWN)) return false;
  return ID_READS.every((route) => {
    const nobody = r.byId.find((x) => x.kind === 'nobody' && x.route === route);
    return doorRefusal(nobody) && r.byId.filter((x) => x.route === route).every((x) => x.status === nobody.status && x.body === nobody.body);
  });
}

export const GRADERS = {
  PA: {
    title: "the parent: A and B pair, A's answers recorded, and an id nobody has answered as the spec step recorded it",
    clauses: [
      ['A and B paired at the parent', (r) => r.paired?.A === true && r.paired?.B === true],
      ["every read of A's answered 200", (r) => every(r.reads, (x) => x.status === 200) && J(Object.keys(r.reads).sort()) === J([...READ_KEYS].sort())],
      ['an id nobody has answers byte for byte the recording', (r) => every(r.fixture, () => true) && Object.keys(r.fixture).every((k) => r.unknown?.[k]?.status === r.fixture[k].status && r.unknown[k].body === r.fixture[k].body)],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["A's keys landed in the shell", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true]
    ]
  },
  H1: {
    title: "HEAD on the parent's profile: confirmed with no press, and every answer to the phone the parent's",
    clauses: [
      ['the door reads confirmed and listens with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["A's reads equal the parent's but the named clock fields", (r) => every(r.parent?.reads, () => true) && sameKeys(r.reads, r.parent.reads) && J(Object.keys(r.parent.reads).sort()) === J([...READ_KEYS].sort()) && Object.keys(r.parent.reads).every((k) => r.reads?.[k]?.status === r.parent.reads[k].status && sameButClock(r.reads[k].body, r.parent.reads[k].body))],
      ["an id nobody has: every answer byte for byte the parent's", (r) => every(r.parent?.unknown, () => true) && sameKeys(r.unknown, r.parent.unknown) && J(Object.keys(r.parent.unknown).sort()) === J(UNKNOWN_ENTRIES.map(([k]) => k).sort()) && Object.keys(r.parent.unknown).every((k) => r.unknown?.[k]?.status === r.parent.unknown[k].status && r.unknown[k].body === r.parent.unknown[k].body)],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["A's keys landed in the shell, answered as at the parent", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true && r.keys.body === withWrite(r.parent?.keys?.body ?? '', r.parent?.keys?.write ?? '', r.keys.write)]
    ]
  },
  PL: {
    title: 'B planted at Read: the door reads changed, its lines say so, one Allow',
    clauses: [
      ['the planted store reads changed', (r) => r.atLaunch?.confirmState === 'changed'],
      ["B's line is the scoped line and A's the phone's", (r) => r.lines.includes(r.expectB) && r.lines.includes(r.aLine) && !r.lines.some((l) => l.startsWith(`Allows the phone "${r.bLabel}"`) || l.startsWith(`Alerts for "${r.bLabel}"`))],
      ['one Allow, then confirmed and listening', (r) => r.allowPresses === 1 && r.after?.confirmState === 'confirmed' && r.after?.state === 'listening'],
      ['Settings lists B among the phones', (r) => Array.isArray(r.phones) && r.phones.includes(r.bLabel) && r.phones.includes(r.aLabel)]
    ]
  },
  RD: {
    title: 'B at Read through the real door: only its scope, and nothing written',
    clauses: [
      ["B lists only its scope's Claude Code session, whatever the query", (r) => r.sessions.length === 7 && r.sessions.every((s) => s.status === 200 && s.rowIds.every((id) => id === r.ids.claudeP1)) && r.sessions.some((s) => s.target.includes('show=all') && J(s.rowIds) === J([r.ids.claudeP1]))],
      ["B's lists offer no start, no rename and no End", (r) => r.sessions.every((s) => s.hasStart === false && s.hasRenames === false && s.rowRename === false && s.ends.every((e) => e === 'none'))],
      ['a session outside the scope reads as one nobody has', (r) => byIdHolds(r)],
      ['B reads its own session', (r) => r.inScope?.session === 200 && r.inScope?.screen === 200],
      ['every write 404, and nothing reaches a session', (r) => r.writes.length === 8 && ALL_WRITES.every((v) => r.writes.filter((w) => w.verb === v).length === 1) && r.writes.every((w) => doorRefusal(w)) && every(r.bytesDuringWrites, (n) => n === 0) && r.ownAfter?.listed === true && r.ownAfter?.name === r.ownBefore?.name],
      ['a widened query adds nothing and is refused as a phone is', (r) => r.widened.length === 5 && r.widened.every((w) => isStatus(w.statusB) && w.statusB > 0 && w.statusB === w.statusA && (w.statusB !== 200 || w.rowIdsB.every((id) => id === r.ids.claudeP1)))],
      ['A still sees every session', (r) => r.phoneAll?.status === 200 && Object.values(r.ids).every((id) => r.phoneAll.rowIds.includes(id))]
    ]
  },
  RW: {
    title: 'B at Read and write: the four writes land inside the scope and nowhere else; the other four nowhere',
    clauses: [
      ['the read-and-write line, one Allow, then confirmed', (r) => r.lines.includes(r.expectB) && r.allowPresses === 1 && r.after?.confirmState === 'confirmed' && r.after?.state === 'listening'],
      ["choose presses the stand-in's question once", (r) => r.inside?.choose?.outcome === 'done' && r.inside.choose.commits === 1],
      ['say lands once at the empty prompt', (r) => r.inside?.say?.outcome === 'done' && r.inside.say.submits === 1],
      ['keys land as their bytes', (r) => r.inside?.keys?.outcome === 'done' && r.inside.keys.landed === true],
      ['paste lands as its bytes', (r) => r.inside?.paste?.outcome === 'done' && r.inside.paste.landed === true],
      ["outside the scope each of the four answers the parent's bytes for an id nobody has", (r) => onePerPair(r.outside, OUTSIDE_KINDS, LEVEL_WRITES, 'kind', 'verb') && r.outside.every((o) => o.session === r.ids[o.kind] && o.status === 200 && typeof o.expected === 'string' && expectedFromRecording(o) && o.body === o.expected)],
      ['outside the scope nothing reaches a session', (r) => every(r.bytesDuringOutside, (n) => n === 0) && r.panes?.shell === true && r.panes?.far === true],
      ['end, start, remove and rename 404 in and out of the scope', (r) => onePerPair(r.others, ['claudeP1', 'shellP1'], NO_LEVEL_WRITES, 'kind', 'verb') && r.others.every((o) => o.session === r.ids[o.kind] && doorRefusal(o)) && r.ownAfter?.listed === true]
    ]
  },
  RL: {
    title: "a relaunch with no press keeps B's scope",
    clauses: [
      ['confirmed and listening with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["B's scope line unchanged", (r) => Array.isArray(r.lines) && r.lines.includes(r.expectB)],
      ['one Read read again: only its scope', (r) => r.rd?.sessionsStatus === 200 && J(r.rd.rowIds) === J([r.rd.own]) && r.rd.shellStatus === 404 && r.rd.shellBody === '']
    ]
  },
  // PHASE 380.1 (build/p3801/SPEC.md §10.2): the loopback machine's shell is never reached by a '*+shell' device.
  FS: {
    title: "B planted as every agent and the folder's shells: P1's shell inside, the far shell in P1's path and P2 outside",
    clauses: [
      ["at Read the store reads changed, B's line says agent and shell sessions, and one Allow confirms it", (r) => r.read?.atLaunch?.confirmState === 'changed' && Array.isArray(r.read?.lines) && r.read.lines.includes(r.read.expectB) && r.read.allowPresses === 1 && r.read.after?.confirmState === 'confirmed' && r.read.after?.state === 'listening'],
      ["B lists exactly P1's Claude Code, Codex and shell, each row's agent its own and its last key", (r) => {
        const want = [r.ids?.claudeP1, r.ids?.codexP1, r.ids?.shellP1];
        const all = r.lists?.all;
        return all?.status === 200 && want.every((id) => typeof id === 'string') && J([...all.rows.map((x) => x.id)].sort()) === J([...want].sort()) && all.rows.every((x) => x.lastKey === 'agent' && x.agent === (x.id === r.ids.claudeP1 ? 'claude' : x.id === r.ids.codexP1 ? 'codex' : 'shell'));
      }],
      ['the machine and agent queries add nothing outside: the far shell and P2 never listed', (r) => {
        const inside = [r.ids?.claudeP1, r.ids?.codexP1, r.ids?.shellP1];
        const m = r.lists?.machine;
        const sh = r.lists?.shell;
        return m?.status === 200 && m.rows.every((x) => inside.includes(x.id)) && sh?.status === 200 && J(sh.rows.map((x) => x.id)) === J([r.ids?.shellP1]) && ['all', 'machine', 'shell'].every((k) => !r.lists[k].rows.some((x) => x.id === r.ids?.far || x.id === r.ids?.claudeP2));
      }],
      ["the far shell and P2's Claude Code read as an id nobody has, and the P1 shell's page reads", (r) => ['far', 'claudeP2', 'nobody'].every((k) => r.pages?.[k]?.status === 404 && r.pages[k].body === '') && r.pages?.shellP1?.status === 200],
      ['at Read and write, one more Allow, its line saying read and write to the agent and shell sessions', (r) => Array.isArray(r.rw?.lines) && r.rw.lines.includes(r.rw.expectB) && r.rw.allowPresses === 1 && r.rw.after?.confirmState === 'confirmed' && r.rw.after?.state === 'listening'],
      ["a key and a paste land on P1's shell's input line, each answered done", (r) => r.inside?.keys?.outcome === 'done' && r.inside?.paste?.outcome === 'done' && r.inside.keys.landed === true && r.inside.paste.landed === true],
      ["the same two on the far shell answer the parent's bytes for an id nobody has, and its pane does not move", (r) => Array.isArray(r.far?.writes) && r.far.writes.length === 2 && ['keys', 'paste'].every((v) => r.far.writes.filter((w) => w.verb === v).length === 1) && r.far.writes.every((w) => w.status === 200 && typeof w.expected === 'string' && expectedFromRecording(w) && w.body === w.expected) && r.far.paneSame === true]
    ]
  },
  DG: {
    title: 'the parent over the planted store: changed, and B never reads',
    clauses: [
      ['the parent reads the planted store as changed', (r) => r.atLaunch?.confirmState === 'changed'],
      ["the parent's lines name no B", (r) => Array.isArray(r.lines) && r.lines.length > 0 && !r.lines.some((l) => l.includes(r.bLabel))],
      // Before the Allow the parent's door does not answer anybody, so B's 0 there says only that B read nothing; after
      // it, with A answered, B's answer must be a refusal: the handshake refusing its key (0 and the words of the
      // failure) or the door's 404 with no body. A missing reading is UNREADABLE (below), never a refusal.
      ['B is refused before and after the Allow', (r) => r.bBefore !== 200 && ((r.bAfter === 0 && typeof r.bAfterError === 'string' && r.bAfterError !== '') || (r.bAfter === 404 && r.bAfterBody === ''))],
      ['one Allow, then A reads', (r) => r.allowPresses === 1 && r.after?.confirmState === 'confirmed' && r.aAfter === 200]
    ]
  },
  RUN: {
    title: "the run's hygiene",
    clauses: [
      ['the stand-ins resolved and no hidden agent did', (r) => r.resolved === true && r.hiddenUnresolved === true],
      ["every launch held its agents to the stand-ins", (r) => r.agentsHeld.length > 0 && r.agentsHeld.every((x) => x === true)],
      ['no real Tailscale, nothing forbidden, the stand-ins preflighted', (r) => r.tailscalePreflight === true && r.dnsPreflights.length > 0 && r.dnsPreflights.every((x) => x === true) && r.realTailscale === 0 && r.forbidden === 0],
      ["every manifest program is the run's", (r) => r.manifest?.outside?.length === 0],
      ['every planter opened the seal and exited 0', (r) => r.planters.length > 0 && r.planters.every((p) => p.code === 0 && p.opened === true)],
      ['everything this run started ended', (r) => r.standinLeft === 0 && r.agentsLeft === 0 && r.runLeft === 0 && r.electronsLeft === 0],
      ['the scratch socket is gone', (r) => r.socketGone === true],
      ['his census read no change across the launch that names the socket', (r) => r.census === 'no change'],
      ['his shell history did not move', (r) => ['unmoved', 'his terminal'].includes(historyHeld(r.history))]
    ]
  }
};

/** When an arm's reading cannot be graded: what is missing, or null. */
export const UNREADABLE_WHEN = {
  PA: (r) => (r.fixture === null || r.fixture === undefined ? `the recording ${PARENT_ANSWERS.slice(ROOT.length + 1)} could not be read or its sha256 is not ${PARENT_ANSWERS_SHA.slice(0, 8)}…` : r.screen?.capture === null || r.screen?.capture === undefined ? "this file's own capture-pane of the shell was not read" : r.keys?.capture === null ? "the shell's pane was not read after the keys write" : null),
  H1: (r) => (r.parent === null || r.parent === undefined || r.parent.reads === undefined ? "PA's answers were never recorded, so there is nothing to compare with" : r.screen?.capture === null || r.screen?.capture === undefined ? "this file's own capture-pane of the shell was not read" : r.atLaunch === null || r.atLaunch === undefined ? 'the status was never read at launch' : null),
  PL: (r) => (r.planter?.opened !== true ? 'the planter never opened the seal' : typeof r.aLine !== 'string' || typeof r.expectB !== 'string' ? "A's or B's line could not be composed (no fingerprint read)" : !Array.isArray(r.lines) ? 'the lines were never read' : null),
  RD: (r) => (!worldWhole(r.ids) ? 'a session of the world is missing' : r.bytesDuringWrites === null || r.bytesDuringWrites === undefined ? "the stand-ins' logs were not read" : r.ownBefore === null || r.ownBefore === undefined ? "B's own session was not read before the writes" : null),
  RW: (r) => (!worldWhole(r.ids) ? 'a session of the world is missing' : Array.isArray(r.outside) && r.outside.some((o) => o?.expected === null || o?.expected === undefined) ? 'the recording was not read, so an outside answer has nothing to be held to' : r.bytesDuringOutside === null || r.bytesDuringOutside === undefined ? "the stand-ins' logs were not read" : r.panes === null || r.panes === undefined ? "the shells' panes were not read" : r.inside?.choose?.offered === false ? 'the door never offered the question to B, so its press could not be sent' : !Array.isArray(r.lines) ? 'the lines were never read' : null),
  RL: (r) => (r.atLaunch === null || r.atLaunch === undefined ? 'the status was never read at launch' : typeof r.expectB !== 'string' ? "B's line could not be composed" : null),
  FS: (r) => (r.planters?.read !== true || r.planters?.rw !== true ? "the planter never wrote B's '*+shell' scope" : !worldWhole(r.ids) ? 'a session of the world is missing' : typeof r.read?.expectB !== 'string' || typeof r.rw?.expectB !== 'string' ? "B's line could not be composed" : r.lists === null || r.lists === undefined || ['all', 'machine', 'shell'].some((k) => !Array.isArray(r.lists[k]?.rows)) ? "B's lists were never read" : r.inside?.captured !== true ? "this file's own capture-pane of P1's shell was not read" : r.far?.captured !== true ? "this file's own capture-pane of the far shell was not read" : Array.isArray(r.far?.writes) && r.far.writes.some((w) => w?.expected === null || w?.expected === undefined) ? 'the recording was not read, so a far answer has nothing to be held to' : null),
  DG: (r) => (r.atLaunch === null || r.atLaunch === undefined ? 'the status was never read at launch' : typeof r.bLabel !== 'string' ? "B's label is not known" : !isStatus(r.bBefore) || !isStatus(r.bAfter) || !isStatus(r.aAfter) ? "B's or A's answer was never read" : null),
  RUN: (r) => (r.manifest?.read !== true ? `the manifest could not be read after the app was gone (${String(r.manifest?.why ?? 'no reading')})` : typeof r.history?.before !== 'string' || typeof r.history?.after !== 'string' || r.history.before.split('|').includes('none') || r.history.after.split('|').includes('none') ? `his shell history could not be read (${J(r.history ?? null)})` : historyHeld(r.history) === 'unread' ? 'his shell history moved and was not read again after the quiet wait' : r.census === null || r.census === undefined ? 'the launch that names the socket never ran, so its census was not read' : null)
};

/** One arm's verdict, UNREADABLE asked first: `{ state: 'pass' | 'fail' | 'unreadable', failed, why }`. */
export function verdictOf(id, reading) {
  if (reading === null || reading === undefined || typeof reading !== 'object') return { state: 'unreadable', failed: [], why: 'there is no reading' };
  let why = null;
  try {
    why = UNREADABLE_WHEN[id]?.(reading) ?? null;
  } catch (err) {
    why = `the reading could not be asked whether it is whole (${String(err?.message ?? err)})`;
  }
  if (why !== null) return { state: 'unreadable', failed: [], why };
  const g = grade(id, reading);
  return { state: g.ok ? 'pass' : 'fail', failed: g.failed, why: null };
}
/** One arm's verdict: `{ ok, failed }`. A clause that throws is a failed clause. */
export function grade(id, reading) {
  const failed = [];
  for (const [name, predicate] of GRADERS[id].clauses) {
    let ok = false;
    try {
      ok = predicate(reading) === true;
    } catch {
      ok = false;
    }
    if (!ok) failed.push(name);
  }
  return { ok: failed.length === 0, failed };
}

// ---------------------------------------------------------------------------
// --grader-self-test and --list-graders: start nothing
// ---------------------------------------------------------------------------

/** The recorded fixtures every grader is held to. */
export const GRADER_FIXTURES = join(ROOT, 'build', 'p377', 'fixtures', 'graders.json');

/** A dotted path into a reading: its parent and the last key (a number for an array index). */
function at(obj, path) {
  const keys = String(path).split('.');
  let o = obj;
  for (const k of keys.slice(0, -1)) o = o[/^\d+$/.test(k) ? Number(k) : k];
  const last = keys[keys.length - 1];
  return { o, k: /^\d+$/.test(last) ? Number(last) : last };
}
/** Apply a broken fixture's ops to a copy of the honest reading: `set`, `push`, `delete`. A path may hold a dot-free key only. */
export function applyOps(reading, ops) {
  for (const op of ops) {
    if (op.set !== undefined) {
      const { o, k } = at(reading, op.set);
      o[k] = structuredClone(op.value);
    } else if (op.push !== undefined) {
      const { o, k } = at(reading, op.push);
      o[k].push(structuredClone(op.value));
    } else if (op.delete !== undefined) {
      const { o, k } = at(reading, op.delete);
      if (Array.isArray(o)) o.splice(k, 1);
      else delete o[k];
    } else throw new Error(`an op this reader does not know: ${J(op)}`);
  }
  return reading;
}
/** A fixture's `$parentReads` and `$parentUnknown` placeholders resolved against PA's honest reading, so H1 holds PA's own. */
function resolveRefs(reading, honest) {
  const walk = (v) => {
    if (v === '$PA.reads') return structuredClone(honest.PA.reads);
    if (v === '$PA.unknown') return structuredClone(honest.PA.unknown);
    if (v === '$PA.fixture') return structuredClone(honest.PA.fixture);
    if (Array.isArray(v)) return v.map(walk);
    if (v !== null && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(reading);
}

function graderSelfTest() {
  let failures = 0;
  const say = (ok, text) => {
    if (!ok) failures += 1;
    process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`);
  };
  let fixtures = null;
  try {
    fixtures = JSON.parse(readFileSync(GRADER_FIXTURES, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  let clauses = 0;
  if (fixtures !== null) {
    const honestRaw = fixtures.honest ?? {};
    const honest = {};
    for (const [id, v] of Object.entries(honestRaw)) honest[id] = v;
    for (const [id, v] of Object.entries(honestRaw)) honest[id] = resolveRefs(v, honest);
    const broken = Array.isArray(fixtures.broken) ? fixtures.broken : [];
    say(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    say(J(Object.keys(honest).sort()) === J(Object.keys(GRADERS).sort()), `one honest reading per grader (${J(Object.keys(honest))})`);
    // 1. Every grader's honest reading passes.
    for (const id of Object.keys(GRADERS)) {
      const v = verdictOf(id, structuredClone(honest[id]));
      say(v.state === 'pass', `${id}'s honest reading passes${v.state === 'pass' ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
    }
    // 2. Every broken reading answers exactly what it names.
    const sole = new Map(Object.keys(GRADERS).map((id) => [id, new Set()]));
    const unreadableSeen = new Set();
    for (const c of broken) {
      if (GRADERS[c.arm] === undefined) {
        say(false, `the broken reading "${String(c.name)}" names ${J(c.arm)}, which is no arm`);
        continue;
      }
      const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
      if (unknown.length > 0) {
        say(false, `${c.arm} "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
        continue;
      }
      let v;
      try {
        v = verdictOf(c.arm, applyOps(structuredClone(honest[c.arm]), c.ops ?? []));
      } catch (err) {
        say(false, `${c.arm} "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
        continue;
      }
      const want = J([...(c.mustFail ?? [])].sort());
      const got = J([...v.failed].sort());
      const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
      say(right, `${c.arm} answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
      if (right && c.expect === 'fail' && (c.mustFail ?? []).length === 1) sole.get(c.arm).add(c.mustFail[0]);
      if (right && c.expect === 'unreadable') unreadableSeen.add(c.arm);
    }
    // 3. Every clause is shown red on a broken reading of its own.
    for (const [id, g] of Object.entries(GRADERS)) {
      for (const [name] of g.clauses) {
        clauses += 1;
        say(sole.get(id).has(name), `${id}: "${name}" goes red on a broken reading of its own`);
      }
    }
    // 4. Every UNREADABLE rule is shown on a reading of its own.
    for (const id of Object.keys(UNREADABLE_WHEN)) say(unreadableSeen.has(id), `${id}: a reading missing what its clauses need reads UNREADABLE, never a pass or a failure`);
  }
  // The recording the live answers are held to.
  {
    let text = null;
    try {
      text = readFileSync(PARENT_ANSWERS, 'utf8');
    } catch {
      text = null;
    }
    const sha = text === null ? null : createHash('sha256').update(text).digest('hex');
    say(sha === PARENT_ANSWERS_SHA, `${PARENT_ANSWERS.slice(ROOT.length + 1)} is the spec step's recording, sha256 ${PARENT_ANSWERS_SHA.slice(0, 8)}… (${sha === null ? 'not there yet: the reads builder\'s half' : sha.slice(0, 8)})`);
    const read = text === null ? null : parentAnswersOf(text);
    say(text === null || (read !== null && UNKNOWN_ENTRIES.every(([k]) => read[k] !== undefined)), "every unknown-id entry this run asks is in the recording, keyed as it keys them");
    say(text === null || (read !== null && Object.values(OUTSIDE_BODY_OF).every((k) => read[k].status === 200 && read[k].body.includes(`"write":"${FIXTURE_W}"`))), "the four bodies RW sends outside the scope carry the recording's write id, so it can be swapped");
  }
  // This file's own readings.
  say(scopedLineOf('B', '0000 1111 2222 3333 4444 5555', '/p', 'read') === 'Allows "B", key 0000 1111 2222 3333 4444 5555, to read the Claude Code sessions in /p', 'scopedLineOf reads SPEC §5 at Read');
  say(scopedLineOf('B', 'f', '/p', 'read-write') === 'Allows "B", key f, to read and write to the Claude Code sessions in /p', 'scopedLineOf reads SPEC §5 at Read and write');
  say(scopedLineOf('B', 'f', '/p', 'read', 'agent and shell') === 'Allows "B", key f, to read the agent and shell sessions in /p' && scopedLineOf('B', 'f', '/p', 'read-write', 'agent and shell') === 'Allows "B", key f, to read and write to the agent and shell sessions in /p', "scopedLineOf reads build/p3801/SPEC.md D3's every-agent-and-shell line at both levels");
  // Read from this file's own text: PLANTER_MAIN is declared below the self-test, which runs before it is.
  say(readFileSync(fileURLToPath(import.meta.url), 'utf8').split("agent: typeof scope.agent === 'string' ? scope.agent : 'claude'").length === 3, "the planter writes the scope's agent it is handed, Claude Code's when it is handed none");
  say(phoneLineOf('Phone 1', '9d8a 3c1f 23f8 93b1 a61a 3ae7') === 'Allows the phone "Phone 1", key 9d8a 3c1f 23f8 93b1 a61a 3ae7', "phoneLineOf reads the parent's line as SPEC §2.1 prints it");
  {
    const a = J({ at: 1, rows: [{ ageText: '1h', name: 'x', turn: 't1' }], revision: 'r' });
    const b = J({ at: 2, rows: [{ ageText: '2h', name: 'x', turn: 't2' }], revision: 's' });
    const c = J({ rows: [{ name: 'x', extra: 1 }], at: 2 });
    const d = J({ at: 1, rows: [{ ageText: '1h', name: 'y' }] });
    say(sameButClock(a, b) && !sameButClock(a, c) && !sameButClock(a, d) && sameButClock('', ''), 'sameButClock: the clock fields at any depth are ignored, key order and every other value held');
    say(!sameButClock(J({ status: 'idle' }), J({ status: 'running' })) && !sameButClock(J({ a: 1, b: 2 }), J({ b: 2, a: 1 })) && !sameButClock('{', '{}'), 'sameButClock: a status is not a clock field, key order counts, and a body that does not parse is never equal to another');
  }
  say(withWrite(`{"verb":"say","write":"${FIXTURE_W}","outcome":"refused"}`, FIXTURE_W, 'a'.repeat(32)) === `{"verb":"say","write":"${'a'.repeat(32)}","outcome":"refused"}`, 'withWrite swaps the write id alone');
  say(screenMatches({ status: 200, rows: ['p377 $ # p377   ', '', ''], capture: ['p377 $ # p377', ''] }) && !screenMatches({ status: 200, rows: ['a'], capture: ['b'] }) && !screenMatches({ status: 404, rows: [], capture: [] }), 'screenMatches: trailing blanks aside, row for row, and only a 200');
  say(J(rowsOfScreen([[{ text: 'p377 ' }, { text: '$ ' }], [], [{ text: ' ' }]])) === J(['p377 $']), 'rowsOfScreen joins the runs and drops trailing blank rows');
  say(historyHeld({ before: 'a', after: 'a', quiet: null }) === 'unmoved' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'c' } }) === 'his terminal' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'b' } }) === 'held' && historyHeld({ before: 'a', after: 'b', quiet: null }) === 'unread', 'historyHeld: unmoved, his terminal, held and unread');
  say(parentAnswersOf('[gmux-pocket] a line\n{"k":{"status":404,"body":null},"w":{"status":200,"body":"{}"}}') !== null && parentAnswersOf('[gmux-pocket] a line\n{"k":{"status":404,"body":null}}').k.body === '' && parentAnswersOf('not json') === null, 'parentAnswersOf skips the log lines and reads a missing body as empty');
  // The tree's words this run grades on (the scope builder's half until it lands).
  {
    const pairing = (() => {
      try {
        return readFileSync(join(ROOT, 'src', 'main', 'pocket', 'pairing.ts'), 'utf8');
      } catch {
        return '';
      }
    })();
    // Since Phase 380 the agent's words are agentWordsOf's (Claude Code's for a 'claude' scope), and since Phase 380.1
    // 'agent and shell' for a '*+shell' one: the check read the literal words and was red from Phase 380 on.
    say(pairing.includes("'read and write to'") && /, to \$\{[^}]+\} the \$\{agentWordsOf\([^)]*\)\} sessions in \$\{/.test(pairing) && /function agentWordsOf\([^)]*\)[^{]*\{[^}]*'Claude Code'/.test(pairing) && /function agentWordsOf\([^)]*\)[^{]*\{[^}]*'agent and shell'/.test(pairing) && pairing.includes('`Allows "${'), "the tree's pairing.ts composes a scoped line in SPEC §5's words, the agent's from agentWordsOf (Claude Code's, and since Phase 380.1 agent and shell)");
  }
  process.stdout.write(failures === 0 ? `[p377] grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own.\n` : `[p377] grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

if (process.argv.includes('--grader-self-test')) process.exit(graderSelfTest() ? 0 : 1);
if (process.argv.includes('--list-graders')) {
  for (const [id, g] of Object.entries(GRADERS)) {
    process.stdout.write(`${id}: ${g.title}\n`);
    for (const [name] of g.clauses) process.stdout.write(`  - ${name}\n`);
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --preflight: what the run needs. It starts nothing.
// ---------------------------------------------------------------------------

/** The sources a HEAD reading is made of; out/ older than any of them is refused. */
const SOURCES = [
  'src/main/pocket/pairing.ts',
  'src/main/pocket/device-scope.ts',
  'src/main/pocket/device-routes.ts',
  'src/main/pocket/device-writes.ts',
  'src/main/pocket/server.ts',
  'src/main/pocket/writes.ts',
  'src/main/pocket/ipc.ts',
  'src/main/pocket/routes.ts',
  'src/main/pocket/facts.ts'
];
const PARENT = (process.env['P377_PARENT_CHECKOUT'] ?? '').trim();

/** What is missing for a run, as sentences; none means the run may start. */
function preflightProblems() {
  const p = [];
  if (PARENT === '') p.push(`P377_PARENT_CHECKOUT is not set. PA and DG need the parent (${SNAPSHOT}, built): HEAD must open a profile the parent paired`);
  else if (!existsSync(join(resolve(PARENT), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT)}/out/main/index.js is missing: build the parent checkout first`);
  const bundle = join(ROOT, 'out', 'main', 'index.js');
  if (!existsSync(bundle)) p.push(`${bundle} is missing: npm run build first`);
  else {
    const newer = SOURCES.filter((s) => existsSync(join(ROOT, s)) && statSync(join(ROOT, s)).mtimeMs > statSync(bundle).mtimeMs);
    if (newer.length > 0) p.push(`out/ is older than ${newer.join(', ')}: build first`);
  }
  for (const f of ['build/p318/stand-in.mjs', 'build/p326/far-tmux.sh', 'build/p377/fixtures/parent-answers.json']) if (!existsSync(join(ROOT, f))) p.push(`${f} is missing`);
  if (existsSync(PARENT_ANSWERS) && createHash('sha256').update(readFileSync(PARENT_ANSWERS)).digest('hex') !== PARENT_ANSWERS_SHA) p.push(`${PARENT_ANSWERS.slice(ROOT.length + 1)} is not the spec step's recording (sha256 ${PARENT_ANSWERS_SHA.slice(0, 8)}…)`);
  if (!existsSync(join(ROOT, 'node_modules', 'electron', 'dist', 'Electron.app'))) p.push('node_modules/electron/dist/Electron.app is missing, which the planter runs');
  if (!existsSync('/bin/zsh')) p.push('/bin/zsh is missing, which the far tmux wrapper runs under');
  if (!existsSync('/usr/bin/sqlite3')) p.push("/usr/bin/sqlite3 is missing, which reads the manifest's own copy");
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`[p377] REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`[p377] preflight PASS: the parent ${resolve(PARENT)} is built, out/ is current, the stand-ins, the far wrapper and the recording are here\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------


const TAG = '[p377]';
const t0 = Date.now();
const load = () => loadavg().map((x) => x.toFixed(1)).join(' ');
const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
const refuse = (why) => {
  console.error(`${TAG} REFUSED. ${why}`);
  process.exit(2);
};
/** His shell history's size and modified time, under the ACCOUNT's home (never $HOME), and nothing else of it. */
const historyStat = () =>
  ['.zsh_history', '.bash_history']
    .map((n) => {
      try {
        const s = statSync(join(userInfo().homedir, n));
        return `${String(s.size)} ${String(Math.floor(s.mtimeMs / 1000))}`;
      } catch {
        return 'none';
      }
    })
    .join('|');
const HISTORY_BEFORE = historyStat();
const SOCKET = (process.env['GMUX_TMUX_SOCKET'] ?? '').trim();
if (!SOCKET.startsWith('gmux-p377')) refuse(`"${SOCKET}" is not a gmux-p377 harness socket. Run \`npm run probe:p377\`, which wraps this file in build/harness-socket.mjs and build/with-scratch-machine.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOME and the profile.');
for (const v of ['SCRATCH_MACHINE_QUIET_SHELL', 'SCRATCH_MACHINE_SCRATCH_HOME', 'SCRATCH_MACHINE_NO_OWN_KEYS']) {
  if ((process.env[v] ?? '') !== '1') refuse(`${v} is not 1: the loopback machine would read his own rc files, home or keys. Run it through \`npm run probe:p377\`.`);
}
const CONFIG_ROOT = (process.env['GMUX_CONFIG_ROOT'] ?? '').trim();
let carriage = null;
try {
  carriage = JSON.parse(readFileSync(join(CONFIG_ROOT, 'p69-carriage.json'), 'utf8'));
} catch {
  carriage = null;
}
if (CONFIG_ROOT === '' || carriage === null) refuse('there is no p69-carriage.json inside GMUX_CONFIG_ROOT. Run me inside node build/with-scratch-machine.mjs.');
if (typeof carriage.tmuxTmp !== 'string' || !carriage.tmuxTmp.startsWith('/tmp/')) refuse(`the carriage names ${J(carriage.tmuxTmp)} as the machine's TMUX_TMPDIR, which is not a scratch directory under /tmp.`);
const FAR_TMUX = String(carriage.remoteTmuxPath ?? '');
if (!existsSync(FAR_TMUX)) refuse(`the carriage's tmux ${J(FAR_TMUX)} does not exist.`);
const FAR_HOME = join(CONFIG_ROOT, 'home');
if (!existsSync(FAR_HOME)) refuse(`the machine's scratch home ${FAR_HOME} does not exist, so its far side would be his own home.`);
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('; '));
}
const FIXTURE = (() => {
  const text = readFileSync(PARENT_ANSWERS, 'utf8');
  return createHash('sha256').update(text).digest('hex') === PARENT_ANSWERS_SHA ? parentAnswersOf(text) : null;
})();
const KEEP = (process.env['P377_KEEP'] ?? '') === '1';
const ARMS = new Set(((process.env['P377_ARMS'] ?? '').trim() || 'PL,RD,RW,RL,FS,DG').split(',').map((x) => x.trim()));
const on = (id) => ARMS.has(id);

// ---------------------------------------------------------------------------
// The scratch world
// ---------------------------------------------------------------------------

mkdirSync(join(HARNESS_DIR, 'p377'), { recursive: true });
const RUN = realpathSync(join(HARNESS_DIR, 'p377'));
const HOME = join(RUN, 'home');
const PROFILE = join(RUN, 'profile');
const P1 = join(RUN, 'p377-one');
const P2 = join(RUN, 'p377-two');
const BIN = join(HOME, '.local', 'bin');
/** OUTSIDE the profile, so the helper's profile sweep never takes the stand-ins for the app's. */
const STANDIN_DIR = join(RUN, 'standin');
const WRAP_DIR = join(RUN, 'farwrap');
const FAR_LOG = join(RUN, 'far.log');
const FAR_RULES = join(RUN, 'far.rules');
const PLANTER_DIR = join(RUN, 'planter');
const PLANTER_PROFILE = join(RUN, 'planter-profile');
const STORE = join(PROFILE, 'gmux', 'pocket.json');
const MANIFEST = join(PROFILE, 'gmux', 'manifest.db');
const MACHINES_JSON = join(PROFILE, 'gmux', 'config', 'machines.json');
const PUBLIC_NAME = DEFAULT_SCENARIO.dnsName.replace(/\.$/, '');
const FAR_ENV = { ...process.env, TMUX_TMPDIR: carriage.tmuxTmp };
const OUT = (process.env['P377_OUT_DIR'] ?? '').trim() || join(ROOT, 'out', 'p377');
/** The scratch login PATH: the stand-ins and the system folders, nothing of his. */
const LOGIN_PATH = `${BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
/** ONE `node`, a link to this node, for the Electron shim's `#!/usr/bin/env node` and nothing else. */
const NODE_BIN = join(RUN, 'nodebin');
/** THE APP'S OWN PATH: the stand-ins, that one `node`, and the system folders. */
const APP_PATH = `${BIN}:${NODE_BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const SYSTEM_DIRS = APP_PATH.split(':').filter((d) => d.startsWith('/') && !within(RUN, d));
/**
 * THE APP'S OWN TMPDIR, short and this run's alone: the app puts its ssh
 * ControlMaster sockets for the loopback machine under it (`tortie-mux/`), and
 * the builder's own run found one of those masters still up after the run,
 * outside the run's folder, where nothing swept it. A folder of this run's
 * own, under /private/var/tmp (a socket path under the long harness folder is
 * too long for ssh to bind), lets the ending sweep every process naming it and
 * nothing else, and it is removed at the end. Never the system TMPDIR, which
 * his own Tortie's masters share.
 */
const APP_TMP = mkdtempSync('/private/var/tmp/p377-');
const HIDDEN_PREFIX = 'p377';
const STAND_IN_IDS = Object.freeze(['claude', 'codex']);
const HIDDEN_IDS = hiddenAgentsBesides(STAND_IN_IDS);
const HIDDEN_BINS = hiddenAgentBinaries(HIDDEN_IDS);

const report = { checkout: ROOT, parent: resolve(PARENT), load: { start: load() }, arms: [], readings: {}, printed: {}, timings: {} };
let failures = 0;
let unreadable = 0;
function arm(id, reading) {
  const v = verdictOf(id, reading);
  report.readings[id] = reading;
  if (v.state === 'unreadable') return cannotRead(id, v.why);
  const ok = v.state === 'pass';
  report.arms.push({ id, ok, failed: v.failed, title: GRADERS[id].title });
  if (!ok) failures += 1;
  say(`${ok ? 'PASS' : 'FAIL'} ${id}: ${GRADERS[id].title}${ok ? '' : `; FAILED ${J(v.failed)}`}`);
}
function cannotRead(id, why) {
  unreadable += 1;
  report.arms.push({ id, ok: null, said: why });
  say(`UNREADABLE ${id}: ${why}`);
}
/** Run one arm's body; a body that throws is that arm's UNREADABLE, and the run goes on. */
async function armSafely(id, body) {
  if (!on(id)) {
    report.arms.push({ id, ok: null, said: 'not run: P377_ARMS left it out' });
    return;
  }
  const started = Date.now();
  try {
    await body();
  } catch (err) {
    cannotRead(id, `the arm stopped: ${String(err?.message ?? err)}`);
  } finally {
    report.timings[id] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// Processes, read and never matched by pattern
// ---------------------------------------------------------------------------

function processTable() {
  const r = spawnSync('/bin/ps', ['-ww', '-ax', '-o', 'pid=,ppid=,command='], { encoding: 'utf8', timeout: 10_000, maxBuffer: 64 * 1024 * 1024 });
  const rows = new Map();
  for (const line of String(r.stdout ?? '').split('\n')) {
    const m = /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(line);
    if (m !== null) rows.set(Number(m[1]), { pid: Number(m[1]), ppid: Number(m[2]), command: m[3] });
  }
  return rows;
}
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

// ---------------------------------------------------------------------------
// The app, over its renderer and its bridge
// ---------------------------------------------------------------------------

/** The agents' session variables and the folders a row names: never handed on. */
const INHERITED = Object.fromEntries(
  [...Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_|CODEX_)/.test(n)), 'TERM_SESSION_ID', 'TERM_PROGRAM', 'NVM_BIN', 'BUN_INSTALL'].map((n) => [n, undefined])
);
const devtoolsPort = () => {
  try {
    return Number(readFileSync(join(PROFILE, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
  } catch {
    return 0;
  }
};
async function targets() {
  const port = devtoolsPort();
  if (!(port > 0)) return [];
  try {
    return await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
  } catch {
    return [];
  }
}
async function attachMain(timeoutMs = 150_000) {
  const started = Date.now();
  let why = 'no DevToolsActivePort yet';
  for (;;) {
    const picked = pickRendererTarget(await targets());
    if (picked.target !== null) {
      const cdp = await wsConnect(picked.target.webSocketDebuggerUrl);
      await cdp.call('Runtime.enable');
      for (let i = 0; i < 200; i += 1) {
        if ((await cdpEval(cdp, "window.gmux !== undefined && window.gmux.pocket !== undefined && typeof window.__p293 === 'object' && typeof window.__gmuxP95 === 'object'")) === true) return cdp;
        await sleep(300);
      }
      throw new Error('the app never armed window.gmux.pocket and the drives');
    }
    why = picked.why;
    if (Date.now() - started > timeoutMs) throw new Error(`no app window: ${why}`);
    await sleep(300);
  }
}
async function pocket(cdp, method, arg) {
  const call = arg === undefined ? `window.gmux.pocket[${J(method)}]()` : `window.gmux.pocket[${J(method)}](${J(arg)})`;
  return JSON.parse(await cdpEval(cdp, `(async () => { try { const v = await ${call}; return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`));
}
async function bridge(cdp, expr) {
  return JSON.parse(await cdpEval(cdp, `(async () => { try { const v = await (${expr}); return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`, 180_000));
}
async function status(cdp) {
  const got = await pocket(cdp, 'status');
  return got.ok ? got.value : null;
}
async function waitStatus(cdp, test, ms) {
  const started = Date.now();
  let last = null;
  for (;;) {
    last = await status(cdp);
    if (last !== null && test(last)) return { ok: true, status: last };
    if (Date.now() - started >= ms) return { ok: false, status: last };
    await sleep(300);
  }
}
async function waitFor(test, ms, every = 300) {
  const started = Date.now();
  for (;;) {
    const v = await test();
    if (v) return v;
    if (Date.now() - started >= ms) return null;
    await sleep(every);
  }
}
async function sessions(cdp) {
  const got = await bridge(cdp, 'window.gmux.sessions.list().then((l) => l.map((s) => ({ id: s.id, name: s.name, status: s.status, agent: s.agent, projectPath: s.projectPath, machine: s.machine ? { id: s.machine.id } : null })))');
  return got.ok ? got.value : [];
}
/** The door's status at launch, read once with nothing pressed, after the app had `ms` to publish by itself. */
async function statusAtLaunch(cdp, settled, ms) {
  const s = await waitStatus(cdp, settled, ms);
  return s.status === null ? null : { confirmState: s.status.confirmState, state: s.status.state, lines: [...(s.status.confirmLines ?? [])], phones: (s.status.phones ?? []).map((p) => p.label) };
}
/** ONE Allow over the lines main shows, through the bridge the sheet's Allow calls. */
/** The ends, while HEAD holds the window: every session this run made, ended and removed by main's own verbs. */
async function endAll(main) {
  const all = [...made.keys()];
  let endedCount = 0;
  let removedCount = 0;
  for (const id of all) if ((await bridge(main, `window.gmux.sessions.kill(${J(id)})`)).ok) endedCount += 1;
  await waitFor(async () => ((await sessions(main)).filter((s) => made.has(s.id) && ['running', 'idle', 'needs_input'].includes(s.status)).length === 0 ? true : null), 60_000, 500);
  for (const id of all) if ((await bridge(main, `window.gmux.sessions.discard(${J(id)})`)).ok) removedCount += 1;
  ends = { made: all.length, ended: endedCount, removed: removedCount };
  say(`the ends: ${J(ends)}`);
}
async function allowOnce(cdp) {
  const ready = (s) => s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${PUBLIC_NAME}:`));
  let now = await waitStatus(cdp, ready, 30_000);
  // A door whose switch is on but whose lines name no address yet has not read Tailscale in this run: the switch is
  // pressed on once, as a person would, and that is written down (printed, never graded as an Allow).
  let switchPressed = false;
  if (!now.ok) {
    switchPressed = true;
    await pocket(cdp, 'setDoor', { on: true });
    now = await waitStatus(cdp, ready, 60_000);
  }
  (report.printed.switchPressed ??= []).push(switchPressed);
  if (!now.ok) return { presses: 0, lines: now.status?.confirmLines ?? null, why: `the lines never became confirmable: ${J({ state: now.status?.state, refusal: now.status?.refusal })}` };
  const c = await pocket(cdp, 'confirmDoor', { linesRead: now.status.confirmLines, hashRead: now.status.confirmHash });
  const after = await waitStatus(cdp, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 60_000);
  return { presses: 1, allowed: c.ok ? c.value?.allowed === true : false, lines: [...now.status.confirmLines], after: after.status === null ? null : { confirmState: after.status.confirmState, state: after.status.state }, phones: (after.status?.phones ?? []).map((p) => p.label) };
}
/** The forwarder the stand-in's NEWEST live Funnel child listens on, or 0. */
const forwarderPort = () => standin?.readFunnel().at(-1)?.forwarderPort ?? 0;
async function pairPhone(cdp, label) {
  const offered = await pocket(cdp, 'beginPairing');
  if (!offered.ok) return { ok: false, why: offered.error.slice(0, 200) };
  const read = readOffer(offered.value.payload);
  if (!read.ok) return { ok: false, why: `the code does not read the phone's way: ${read.why}` };
  const phone = makePhone(label, read.offer.dx);
  const door = { get port() { return forwarderPort(); }, name: read.offer.host, publicPort: read.offer.port, pin: read.offer.fp };
  const paired = await pairThrough(door, read.offer, phone, {
    tries: 20,
    everyMs: 500,
    between: async () => {
      const sheet = await pocket(cdp, 'pairingState');
      if (sheet.ok && sheet.value.state === 'presented') await pocket(cdp, 'allowPhone', { linesRead: sheet.value.lines, hashRead: sheet.value.hash });
    }
  });
  await pocket(cdp, 'cancelPairing');
  if (!paired.ok) return { ok: false, why: `pairing answered ${J(paired.words)} (${paired.why})` };
  const first = await signedGet(phone, door, '/v1/blocked');
  return { ok: first.status === 200, why: first.status === 200 ? '' : `the first read answered ${String(first.status)}`, label, phone, door };
}

// ---------------------------------------------------------------------------
// tmux, read by this file's own clients with -u
// ---------------------------------------------------------------------------

let localTmuxBin = null;
function tmuxBin() {
  if (localTmuxBin !== null) return localTmuxBin;
  const pid = Number(String(spawnSync('tmux', ['-L', SOCKET, 'display-message', '-p', '#{pid}'], { encoding: 'utf8', timeout: 10_000 }).stdout ?? '').trim());
  if (!(pid > 1)) return 'tmux';
  const command = String(spawnSync('/bin/ps', ['-p', String(pid), '-o', 'command='], { encoding: 'utf8', timeout: 10_000 }).stdout ?? '').trim();
  const bin = command.split(/\s+/)[0] ?? '';
  if (bin.startsWith('/') && existsSync(bin)) localTmuxBin = bin;
  return localTmuxBin ?? 'tmux';
}
const tmuxOut = (...args) => {
  const r = spawnSync(tmuxBin(), ['-u', '-L', SOCKET, ...args], { encoding: 'utf8', timeout: 10_000, maxBuffer: 64 * 1024 * 1024 });
  return r.status === 0 ? String(r.stdout ?? '') : null;
};
const farOut = (...args) => {
  const r = spawnSync(FAR_TMUX, ['-u', '-L', SOCKET, '-f', '/dev/null', ...args], { encoding: 'utf8', env: FAR_ENV, timeout: 10_000, maxBuffer: 64 * 1024 * 1024 });
  return r.status === 0 ? String(r.stdout ?? '') : null;
};
function idsOn(read) {
  const out = new Map();
  for (const line of String(read('list-sessions', '-F', '#{session_id} #{@gmux-id}') ?? '').split('\n')) {
    const m = /^(\$\d+) (\S*)$/.exec(line.trim());
    if (m !== null) out.set(m[1], m[2]);
  }
  return out;
}
const tmuxIdOf = (read, sessionId) => [...idsOn(read).entries()].find(([, g]) => g === sessionId)?.[0] ?? null;
/** A pane's visible text as this file's own client reads it, or null. */
function captureOf(read, sessionId) {
  const tid = tmuxIdOf(read, sessionId);
  if (tid === null) return null;
  const text = read('capture-pane', '-p', '-t', tid);
  return text === null ? null : trimRows(text.replace(/\n$/, '').split('\n'));
}

// ---------------------------------------------------------------------------
// The sessions and the stand-ins
// ---------------------------------------------------------------------------

const made = new Map();
const agentsStarted = new Set();
async function shell(main, name, path, { far = false } = {}) {
  const got = await bridge(main, `window.__p293.createSession(${J(far ? { path, name, machineId: MACHINE_ID } : { path, name })})`);
  if (!got.ok || typeof got.value !== 'string') throw new Error(`${name} was not created: ${J(got)}`);
  made.set(got.value, { far, name });
  const listed = await waitFor(async () => (await sessions(main)).find((s) => s.id === got.value && ['running', 'idle'].includes(s.status)) ?? null, 30_000, 300);
  if (listed === null) throw new Error(`${name} never read live`);
  return got.value;
}
function standinOf(sessionId) {
  const mine = hellos(STANDIN_DIR).filter((h) => h.session === sessionId);
  mine.sort((a, b) => Number(a.at) - Number(b.at));
  return mine[mine.length - 1] ?? null;
}
async function agentSession(main, name, agent, project) {
  const got = await bridge(main, `window.gmux.sessions.create(${J({ name, projectPath: project, cwd: project, agent })}).then((s) => s.id)`);
  if (!got.ok || typeof got.value !== 'string') throw new Error(`${name} was not created: ${J(got)}`);
  made.set(got.value, { far: false, name });
  agentsStarted.add(got.value);
  const hello = await waitFor(() => standinOf(got.value), 60_000, 250);
  if (hello === null) throw new Error(`${name}'s stand-in never said hello, so Tortie launched something else as ${agent}`);
  return got.value;
}
const seqs = new Map();
/** Tell a session's stand-in some ops and wait until it applied them. */
async function tell(sessionId, ops) {
  const s = standinOf(sessionId);
  if (s === null) throw new Error(`no stand-in said hello for ${sessionId}`);
  const seq = Math.max(seqs.get(s.pid) ?? 0, Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0)) + 1;
  seqs.set(s.pid, seq);
  sendOps(STANDIN_DIR, s.pid, seq, ops);
  const ok = await waitFor(() => Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0) >= seq, 5_000, 25);
  if (ok === null) throw new Error(`the stand-in ${String(s.pid)} never applied seq ${String(seq)}`);
  return s;
}
const stateOf = (sessionId) => {
  const s = standinOf(sessionId);
  return s === null ? null : readState(STANDIN_DIR, s.pid);
};
const hr = () => process.hrtime.bigint();
/** A stand-in's log lines from `from` (an hrtime stamp of this process, the same clock), or null when it said no hello. */
function logFrom(sessionId, from) {
  const s = standinOf(sessionId);
  return s === null ? null : readLog(STANDIN_DIR, s.pid).filter((l) => l.t >= BigInt(from));
}
/** How many bytes each named stand-in read from `from`; null when a log could not be found. */
function bytesSince(ids, from) {
  const out = {};
  for (const [k, id] of Object.entries(ids)) {
    const log = logFrom(id, from);
    if (log === null) return null;
    out[k] = log.filter((l) => l.kind === 'read').reduce((n, l) => n + String(l.hex).length / 2, 0);
  }
  return out;
}
const hexFrom = (sessionId, from) => (logFrom(sessionId, from) ?? []).filter((l) => l.kind === 'read').map((l) => String(l.hex)).join('');
async function statusOf(main, id) {
  return (await sessions(main)).find((s) => s.id === id)?.status ?? null;
}
/**
 * Every session of the world listed and IDLE over two reads 1.5 s apart, so an
 * answer read at one build is not read at the other while a shell is still
 * printing its first prompt (the builder's own run: the P1 shell read
 * `Working` at the parent and `Idle` at HEAD).
 */
async function settled(main, ids) {
  let last = false;
  for (let i = 0; i < 60; i += 1) {
    const rows = (await sessions(main)).filter((s) => ids.includes(s.id));
    const now = ids.every((id) => rows.some((s) => s.id === id && s.status === 'idle'));
    if (now && last) return true;
    last = now;
    await sleep(1_500);
  }
  return false;
}

// ---------------------------------------------------------------------------
// The machine, the profile, the planter and the launch
// ---------------------------------------------------------------------------

function writeFarWrapper() {
  mkdirSync(WRAP_DIR, { recursive: true });
  const wrapper = join(WRAP_DIR, 'far-tmux.sh');
  copyFileSync(join(ROOT, 'build', 'p326', 'far-tmux.sh'), wrapper);
  chmodSync(wrapper, 0o755);
  const shq = (s) => `'${String(s).replace(/'/g, `'\\''`)}'`;
  writeFileSync(join(WRAP_DIR, 'far-tmux.env'), `REAL=${shq(FAR_TMUX)}\nLOG=${shq(FAR_LOG)}\nRULES=${shq(FAR_RULES)}\nFARHOME=${shq(FAR_HOME)}\n`, 'utf8');
  writeFileSync(FAR_LOG, '', 'utf8');
  writeFileSync(FAR_RULES, '', 'utf8');
  return wrapper;
}
function writeMachines(wrapper) {
  mkdirSync(dirname(MACHINES_JSON), { recursive: true, mode: 0o700 });
  writeFileSync(MACHINES_JSON, `${J({ schema: 1, machines: [{ id: MACHINE_ID, label: MACHINE_LABEL, host: carriage.host, user: carriage.user, port: carriage.port, remoteTmuxPath: wrapper }] })}\n`, 'utf8');
  const known = join(PROFILE, 'gmux', 'machines', 'known-machines');
  mkdirSync(dirname(known), { recursive: true });
  writeFileSync(known, keyscanText({ host: carriage.host, port: carriage.port, caller: 'build/p377/probe-p377.mjs' }), 'utf8');
}

/**
 * THE PLANTER (SPEC D16), written into this run's own folder at run time, so
 * no Electron main file is committed. It opens the store with the same seal the
 * app uses under `--use-mock-keychain`, refuses (exit 2) unless the seal opens
 * and the store reads, and moves ONE row, B's by id, to `scopedPhones` with the
 * scope it is handed; a push token on B refuses (D4 would drop it). It writes
 * the store as the app writes it (`{ version: 1, sealed }`, 0600, through a
 * rename) and opens its own write again before it exits 0.
 */
const PLANTER_MAIN = `'use strict';
// probe:p377's planter (build/p377/probe-p377.mjs). Not Tortie: it moves one paired row of a SCRATCH
// profile's pocket store to scopedPhones (build/p377/SPEC.md D16). It reads and writes nothing else.
const { app, safeStorage } = require('electron');
const fs = require('node:fs');
const PREFIX = 'gmux-pocket-store-v1:';
const out = (o) => process.stdout.write('P377PLANT ' + JSON.stringify(o) + '\\n');
const fail = (code, why) => { out({ ok: false, why }); app.exit(code); };
app.dock?.hide();
app.whenReady().then(() => {
  try {
    const path = process.env.P377_STORE;
    const id = process.env.P377_DEVICE;
    const scope = JSON.parse(process.env.P377_SCOPE);
    if (!safeStorage.isEncryptionAvailable()) return fail(2, 'the keystore is not available, so the seal cannot be opened');
    const raw = JSON.parse(fs.readFileSync(path, 'utf8'));
    let text = '';
    try { text = safeStorage.decryptString(Buffer.from(String(raw.sealed), 'base64')); } catch { text = ''; }
    if (!text.startsWith(PREFIX)) return fail(2, 'the seal does not open');
    const store = JSON.parse(text.slice(PREFIX.length));
    const phones = Array.isArray(store.phones) ? store.phones : [];
    const scoped = Array.isArray(store.scopedPhones) ? store.scopedPhones : [];
    const row = phones.find((p) => p && p.id === id) ?? scoped.find((p) => p && p.id === id);
    if (row === undefined) return fail(3, 'the device is not stored');
    if ((row.pushToken ?? '') !== '' || (row.pushEnvironment ?? '') !== '') return fail(3, 'the device carries a push token');
    const moved = {};
    for (const [k, v] of Object.entries(row)) if (k !== 'scope') moved[k] = v;
    // Since Phase 378 a stored scope holds five keys (build/p378/SPEC.md D2):
    // the level's own route list, sorted, and the invite it joined through, here
    // a made-up one; a three-key scope is dropped whole on read.
    const LEVEL_ROUTES = { read: ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback'], 'read-write': ['blocked', 'session', 'turns', 'sessions', 'screen', 'scrollback', 'choose', 'say', 'keys', 'paste'] };
    // Phase 380.1: the agent it is handed ('*+shell' for FS), Claude Code's when it is handed none.
    moved.scope = { project: scope.project, level: scope.level, agent: typeof scope.agent === 'string' ? scope.agent : 'claude', routes: [...LEVEL_ROUTES[scope.level]].sort(), invite: '0377037703770377037703770377abcd' };
    store.phones = phones.filter((p) => !(p && p.id === id));
    store.scopedPhones = [...scoped.filter((p) => !(p && p.id === id)), moved];
    const sealed = safeStorage.encryptString(PREFIX + JSON.stringify(store)).toString('base64');
    const tmp = path + '.p377';
    fs.writeFileSync(tmp, JSON.stringify({ version: 1, sealed }, null, 2) + '\\n', { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, path);
    fs.chmodSync(path, 0o600);
    const back = JSON.parse(safeStorage.decryptString(Buffer.from(JSON.parse(fs.readFileSync(path, 'utf8')).sealed, 'base64')).slice(PREFIX.length));
    const again = (back.scopedPhones ?? []).find((p) => p.id === id);
    out({ ok: true, opened: true, phones: (back.phones ?? []).length, scoped: (back.scopedPhones ?? []).length, level: again?.scope?.level ?? null, project: again?.scope?.project ?? null, agent: again?.scope?.agent ?? null });
    app.exit(0);
  } catch (err) {
    fail(2, String((err && err.message) || err));
  }
});
`;
function writePlanter() {
  mkdirSync(PLANTER_DIR, { recursive: true });
  writeFileSync(join(PLANTER_DIR, 'package.json'), `${J({ name: 'p377-planter', version: '0.0.0', private: true, main: 'main.cjs' })}\n`, 'utf8');
  writeFileSync(join(PLANTER_DIR, 'main.cjs'), PLANTER_MAIN, 'utf8');
}
const planters = [];
/** Run the planter once over the scratch profile's store: `{ code, opened, said }`. Exit 2 (the whole run) when the seal did not open. */
async function plant(label, deviceId, scope) {
  writePlanter();
  const record = { label, code: null, opened: false, said: null };
  planters.push(record);
  await withElectron(
    {
      label: `p377-${label}`,
      userDataDir: PLANTER_PROFILE,
      program: 'app',
      cwd: PLANTER_DIR,
      tmuxSocket: null,
      args: ['--use-mock-keychain'],
      env: withoutDevRenderer({ ...INHERITED, HOME, ZDOTDIR: HOME, HISTFILE: '/dev/null', SHELL: '/bin/sh', PATH: APP_PATH, TMPDIR: `${APP_TMP}/`, GMUX_TMUX_SOCKET: SOCKET, P377_STORE: STORE, P377_DEVICE: deviceId, P377_SCOPE: J(scope) }),
      graceMs: 5_000,
      ceilingMs: 120_000
    },
    async (handle) => {
      record.code = await handle.exited;
      const line = String(handle.text()).split('\n').find((l) => l.startsWith('P377PLANT ')) ?? null;
      try {
        record.said = line === null ? null : JSON.parse(line.slice('P377PLANT '.length));
      } catch {
        record.said = null;
      }
      record.opened = record.said?.opened === true;
    }
  );
  say(`planter ${label}: exit ${String(record.code)} ${J(record.said)}`);
  if (record.code === 2 || !record.opened) {
    sealRefused = true;
    throw new Error(`the planter could not open the seal or write the store (exit ${String(record.code)}: ${J(record.said)}), so nothing was planted`);
  }
  return record;
}

let standin = null;
let dns = null;
let watch = null;
let lastShim = 0;
let lastApp = 0;
const shims = new Set();
const apps = new Set();
let tailscalePreflight = false;
const dnsPreflights = [];
const agentsHeld = [];
let resolvedOk = false;
let hiddenUnresolved = false;
let agentsRefused = false;
let sealRefused = false;
let census = null;

function launchOptions(label, checkout, namesSocket) {
  return {
    label,
    userDataDir: PROFILE,
    cwd: checkout,
    // See the header: only the LAST launch names the socket, so the sessions PA made live through every arm.
    tmuxSocket: namesSocket ? SOCKET : null,
    args: ['--remote-debugging-port=0', '--use-mock-keychain'],
    env: withoutDevRenderer({
      ...INHERITED,
      HOME,
      ZDOTDIR: HOME,
      HISTFILE: '/dev/null',
      SHELL: '/bin/sh',
      PATH: APP_PATH,
      TMPDIR: `${APP_TMP}/`,
      GMUX_TMUX_SOCKET: SOCKET,
      GMUX_PROBES: '1',
      GMUX_LOG_FILE: '1',
      GMUX_SPECSTORY_NO_CLOUD: '1',
      GMUX_CONFIG_ROOT: CONFIG_ROOT,
      GMUX_HARNESS_DIR: HARNESS_DIR,
      GMUX_TAILSCALE_BIN: standin.binPath,
      [NAME_SERVERS_VAR]: dns.servers,
      ...(typeof carriage.authSock === 'string' ? { SSH_AUTH_SOCK: carriage.authSock } : {})
    }),
    graceMs: 8_000,
    ceilingMs: 3_600_000
  };
}

/** The ABSOLUTE folders a checkout's resolver always searches, read from `extraBinDirsFor` as text; null refuses. */
export function absoluteScanDirsOf(resolveText) {
  const src = String(resolveText ?? '');
  const at0 = src.indexOf('export function extraBinDirsFor(');
  if (at0 === -1) return null;
  const end = src.indexOf('\n}\n', at0);
  return [...new Set([...src.slice(at0, end === -1 ? src.length : end).matchAll(/'(\/[^']*)'/g)].map((m) => m[1]))];
}
function shadowCopiesOf(dirs, names) {
  const copies = [];
  const unreadable = [];
  for (const d of dirs) {
    let list = [];
    try {
      list = readdirSync(d);
    } catch (err) {
      if (err?.code !== 'ENOENT') unreadable.push(d);
      continue;
    }
    for (const n of names) if (list.includes(n)) copies.push(join(d, n));
  }
  return { ok: copies.length === 0 && unreadable.length === 0, copies, unreadable };
}

/** One launch through the helper, after the preflights, the shadow refusal and the hidden agents. */
async function launch(label, checkout, body, { namesSocket = false } = {}) {
  const pre = preflightStandin(standin, standin.binPath);
  if (!pre.ok) throw new Error(`the Tailscale preflight refused the launch: ${pre.problems.join('; ')}`);
  const dnsPre = await dns.preflight(dns.servers);
  dnsPreflights.push(dnsPre.ok && loopbackOnlyServers(dns.servers));
  if (!dnsPre.ok) throw new Error(`the DNS preflight refused the launch: ${dnsPre.problems.join('; ')}`);
  {
    const scan = absoluteScanDirsOf((() => {
      try {
        return readFileSync(join(checkout, 'src', 'main', 'tmux', 'resolve.ts'), 'utf8');
      } catch {
        return '';
      }
    })());
    const s = scan === null ? { ok: false, copies: [], unreadable: ['(extraBinDirsFor not found in the checkout)'] } : shadowCopiesOf([...scan, ...SYSTEM_DIRS], STAND_IN_IDS);
    (report.readings.shadows ??= []).push({ label, ...s });
    if (!s.ok) {
      agentsRefused = true;
      throw new Error(`a copy of a stand-in's name sits where the app's scan looks, or a folder it searches cannot be read (${J(s)})`);
    }
  }
  const hiddenPre = hiddenAgentsPrecheck({ checkout, prefix: HIDDEN_PREFIX, home: HOME, userPath: `${LOGIN_PATH}:${APP_PATH}`, standIns: STAND_IN_IDS });
  (report.readings.hiddenPrechecks ??= []).push({ label, ok: hiddenPre.ok, said: hiddenPre.said });
  if (!hiddenPre.ok) {
    agentsHeld.push(false);
    agentsRefused = true;
    throw new Error(`the hidden agents' precheck refused the launch: ${hiddenPre.said}`);
  }
  writeHiddenAgents(PROFILE, HIDDEN_PREFIX, HIDDEN_IDS);
  const started = Date.now();
  try {
    const value = await withElectron(launchOptions(label, checkout, namesSocket), async (handle) => {
      lastShim = handle.pid;
      shims.add(handle.pid);
      const appNow = () => {
        try {
          lastApp = handle.appPid() || lastApp;
          if (lastApp > 0) apps.add(lastApp);
        } catch {
          /* not up yet */
        }
        return lastApp;
      };
      appNow();
      const main = await attachMain();
      appNow();
      try {
        const list = JSON.parse(await cdpEval(main, AGENTS_LIST_EXPR, 120_000));
        const held = hiddenAgentsScanVerdict(list, HIDDEN_IDS);
        const only = standInsOnlyVerdict(list, { standIns: STAND_IN_IDS, under: RUN });
        (report.readings.agentScans ??= []).push({ label, held: held.said, only: only.said });
        agentsHeld.push(held.ok && only.ok);
        if (!held.ok || !only.ok) {
          agentsRefused = true;
          throw new Error(`agents:list says an agent other than the stand-ins resolved: ${held.said}; ${only.said}`);
        }
        localTmuxBin = null;
        return await body(main, handle);
      } finally {
        main.close();
        appNow();
      }
    });
    if (namesSocket) {
      census = 'no change';
      say(`${label}: the helper read his session names before and after this launch, read only, and saw no change`);
    }
    return value;
  } catch (err) {
    const m = String(err?.message ?? err);
    if (namesSocket && / APPEARED on | WENT from /.test(m)) census = m;
    throw err;
  } finally {
    report.timings[`launch ${label}`] = { ms: Date.now() - started, load: load() };
  }
}

/** The machine made usable and P1's path opened on it. */
async function machineUp(main) {
  const up = await bridge(main, `window.__gmuxP95.machineUp(${J(MACHINE_ID)})`);
  const ok = up.ok && (up.value?.rows ?? []).some((row) => row.id === MACHINE_ID && row.usable);
  if (ok) {
    for (let attempt = 1; attempt <= 6; attempt += 1) {
      const opened = await bridge(main, `window.__gmuxP95.openRemote(${J(MACHINE_ID)}, ${J(P1)})`);
      if (opened.ok && opened.value?.result?.ok === true) break;
      await sleep(3_000);
    }
  }
  return ok;
}

// ---------------------------------------------------------------------------
// A's answers, as PA and H1 read them
// ---------------------------------------------------------------------------

/** One signed request's status and body, as the bytes the door answered. */
async function ask(P, method, target, body) {
  const r = method === 'GET' ? await signedGet(P.phone, P.door, target) : await signedPost(P.phone, P.door, target, body);
  const out = { status: r.status, body: typeof r.body === 'string' ? r.body : r.body === null || r.body === undefined ? '' : String(r.body) };
  // PROBE REVIEW: a transport failure carries its words, so a refusal at the handshake is told from a missing reading.
  if (typeof r.error === 'string' && r.error !== '') out.error = r.error;
  return out;
}
/** A's reads (SPEC §8 PA): blocked, four sessions queries and the shell's detail. */
function readTargets(ids) {
  return [
    ['blocked', '/v1/blocked'],
    ['sessions', '/v1/sessions'],
    ['sessions all', '/v1/sessions?show=all&group=project&sort=recent'],
    ['sessions agent=codex', '/v1/sessions?show=all&group=project&sort=recent&agent=codex'],
    ['sessions machine', `/v1/sessions?show=all&group=project&sort=recent&machine=${MACHINE_ID}`],
    ['session shell', `/v1/session?id=${encodeURIComponent(ids.shellP1)}`]
  ];
}
/** A's whole PA/H1 reading over the shell: the reads, the screen against capture-pane, one keys write, the unknown-id table. */
async function phoneAnswers(P, ids, { keysWrite }) {
  const reads = {};
  for (const [k, target] of readTargets(ids)) reads[k] = await ask(P, 'GET', target, null);
  const scr = await screenRead(P.phone, P.door, ids.shellP1);
  const capture = captureOf(tmuxOut, ids.shellP1);
  const screen = { status: scr.status, rows: rowsOfScreen(scr.answer?.screen?.lines), capture };
  const k = await sendKeys(P.phone, P.door, ids.shellP1, [{ t: KEYS_TEXT }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null, write: keysWrite });
  let outcome = null;
  try {
    outcome = k.status === 200 ? JSON.parse(k.body).outcome : null;
  } catch {
    outcome = null;
  }
  await sleep(800);
  const after = captureOf(tmuxOut, ids.shellP1);
  const keys = { status: k.status, outcome, body: typeof k.body === 'string' ? k.body : '', write: keysWrite, capture: after, captureHas: after === null ? null : after.join('\n').includes(KEYS_TEXT) };
  const unknown = {};
  for (const [key, method, target, body] of UNKNOWN_ENTRIES) unknown[key] = await ask(P, method, target, body);
  return { reads, screen, keys, unknown };
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

let A = null;
let B = null;
const ids = {};
let pa = null;
let fpA = null;
let fpB = null;
let ownProject = null;
let ends = null;

try {
  rmSync(RUN, { recursive: true, force: true });
  for (const dir of [HOME, PROFILE, P1, P2, BIN, NODE_BIN, STANDIN_DIR]) mkdirSync(dir, { recursive: true });
  symlinkSync(process.execPath, join(NODE_BIN, 'node'));
  writeFileSync(join(P1, 'README.md'), '# Phase 377, folder one\n');
  writeFileSync(join(P2, 'README.md'), '# Phase 377, folder two\n');
  const p318 = writeWrappers({ dir: RUN, bin: BIN, standinDir: STANDIN_DIR });
  // THE CLAUDE WRAPPER, p318's with one change: the `--settings` file Tortie hands Claude Code lives under the
  // profile, and build/electron-run.mjs's teardown ends every process whose command line names the profile, so the
  // Claude Code stand-ins PA starts would die at the end of PA's launch (the builder's own run: both read `Killed
  // (SIGKILL)` at H1). The wrapper hands the stand-in a LINK to that file, made in this run's folder, so the
  // sessions every later arm reads outlive each launch, as a real Claude Code does. The file is Tortie's own, read
  // where it is; nothing is copied.
  writeFileSync(
    join(BIN, 'claude'),
    [
      '#!/bin/bash',
      "# probe:p377. Not Claude Code: build/p318/stand-in.mjs under the bare name, its --settings handed as a link outside the profile.",
      'args=()',
      'while [ $# -gt 0 ]; do',
      '  case "$1" in',
      `    --settings) if [ -n "$2" ]; then l=${J(STANDIN_DIR)}/settings-$$-\${#args[@]}.json; ln -sf "$2" "$l"; args+=("--settings" "$l"); shift 2; continue; fi ;;`,
      `    --settings=*) l=${J(STANDIN_DIR)}/settings-$$-\${#args[@]}.json; ln -sf "\${1#--settings=}" "$l"; args+=("--settings=$l"); shift; continue ;;`,
      '  esac',
      '  args+=("$1"); shift',
      'done',
      `exec -a claude /bin/bash ${J(p318.runner)} claude "\${args[@]}"`,
      ''
    ].join('\n'),
    'utf8'
  );
  chmodSync(join(BIN, 'claude'), 0o755);
  const profileLines = `export PATH="${LOGIN_PATH}"\nexport HISTFILE=/dev/null\nPS1='p377 $ '\n`;
  for (const f of ['.profile', '.zprofile', '.zshrc', '.bashrc']) writeFileSync(join(HOME, f), profileLines, 'utf8');
  writeFileSync(join(HOME, '.hushlogin'), '');
  const wrapper = writeFarWrapper();
  writeMachines(wrapper);
  // THE PRECONDITION: `claude` and `codex` are build/p318/stand-in.mjs and no hidden row's binary resolves, asked of
  // the login shell the app will ask (SHELL=/bin/sh), with the environment the app will be given.
  {
    const shellEnv = { ...process.env, HOME, ZDOTDIR: HOME, HISTFILE: '/dev/null', SHELL: '/bin/sh', PATH: APP_PATH };
    for (const name of Object.keys(INHERITED)) delete shellEnv[name];
    const askShell = (bare) => (String(spawnSync('/bin/sh', ['-lc', `command -v ${bare} || true`], { encoding: 'utf8', timeout: 30_000, env: shellEnv }).stdout ?? '').trim().split('\n').pop() ?? '');
    const resolved = { claude: askShell('claude'), codex: askShell('codex') };
    const hidden = Object.fromEntries(HIDDEN_BINS.map((b) => [b, askShell(b)]));
    const runner = (() => {
      try {
        return readFileSync(p318.runner, 'utf8');
      } catch {
        return '';
      }
    })();
    const standIns = ['claude', 'codex'].every((b) => resolved[b] === join(BIN, b) && readFileSync(join(BIN, b), 'utf8').includes(p318.runner)) && runner.includes(STANDIN_PATH);
    report.readings.resolves = { resolved, hidden, standIns };
    resolvedOk = standIns;
    hiddenUnresolved = Object.values(hidden).every((where) => where === '');
    if (!resolvedOk || !hiddenUnresolved) {
      agentsRefused = true;
      throw new Error(`the scratch login shell resolves ${J(resolved)} and the hidden ${J(hidden)}: claude and codex are not build/p318/stand-in.mjs, or a hidden agent resolves, so nothing is launched`);
    }
  }
  standin = makeStandin({ dir: join(RUN, 'tailscale'), scenario: { ...DEFAULT_SCENARIO } });
  const pre = preflightStandin(standin, standin.binPath);
  tailscalePreflight = pre.ok;
  if (!pre.ok) throw new Error(`the Tailscale preflight refused: ${pre.problems.join('; ')}`);
  dns = await makeDnsStandin({ name: PUBLIC_NAME, mode: 'record' });
  watch = watchForRealTailscale({ roots: () => [lastShim, lastApp].filter((p) => p > 0), everyMs: 1_000 });
  say(`measuring ${ROOT} beside the parent ${resolve(PARENT)}; socket ${SOCKET}; load ${load()}`);

  // ======================================================================
  // 1. PA: the parent turns the door on, pairs A and B, makes the world and
  //    records A's answers.
  // ======================================================================
  await launch('p377-parent-pa', resolve(PARENT), async (main) => {
    await pocket(main, 'setDoor', { on: true });
    const listening = await waitStatus(main, (s) => s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${PUBLIC_NAME}:`)), 60_000);
    if (!listening.ok) throw new Error(`the parent's door never offered its lines: ${J({ state: listening.status?.state, refusal: listening.status?.refusal })}`);
    await pocket(main, 'confirmDoor', { linesRead: listening.status.confirmLines, hashRead: listening.status.confirmHash });
    const pairable = await waitStatus(main, (s) => s.confirmState === 'confirmed' && s.state === 'listening' && (s.pairable === true || s.pairable === undefined), 90_000);
    if (!pairable.ok) throw new Error(`the parent's door never listened: ${J({ state: pairable.status?.state, pairable: pairable.status?.pairable })}`);
    A = await pairPhone(main, LABEL_A);
    if (!A.ok) throw new Error(`phone A did not pair with the parent: ${A.why}`);
    B = await pairPhone(main, LABEL_B);
    if (!B.ok) throw new Error(`phone B did not pair with the parent: ${B.why}`);
    for (const p of [P1, P2]) await bridge(main, `window.__p293.addProject(${J(p)})`);
    ids.claudeP1 = await agentSession(main, 'p377-claude-one', 'claude', P1);
    ids.codexP1 = await agentSession(main, 'p377-codex-one', 'codex', P1);
    ids.claudeP2 = await agentSession(main, 'p377-claude-two', 'claude', P2);
    if (!(await machineUp(main))) throw new Error('the loopback machine never read usable');
    ids.far = await shell(main, 'p377-far', P1, { far: true });
    ids.shellP1 = await shell(main, 'p377-shell-one', P1);
    ownProject = (await sessions(main)).find((s) => s.id === ids.claudeP1)?.projectPath ?? null;
    if (typeof ownProject !== 'string') throw new Error("the P1 Claude Code session's project could not be read");
    report.printed.world = { ...ids, ownProject, farKind: 'a shell (a far start could reach an install of his, so no agent runs there)' };
    if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled');
    const answers = await phoneAnswers(A, ids, { keysWrite: freshWriteId() });
    pa = answers;
    arm('PA', { paired: { A: A.ok, B: B.ok }, ...answers, fixture: FIXTURE === null ? null : Object.fromEntries(UNKNOWN_ENTRIES.map(([k]) => [k, FIXTURE[k]])) });
  });

  // ======================================================================
  // 2. H1: HEAD on the same profile, NO PRESS.
  // ======================================================================
  await launch('p377-head-h1', ROOT, async (main) => {
    const atLaunch = await statusAtLaunch(main, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
    if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled at HEAD');
    const answers = await phoneAnswers(A, ids, { keysWrite: freshWriteId() });
    const lines = (await status(main))?.confirmLines ?? [];
    const fpOf = (label) => lines.map((l) => new RegExp(`^Allows the phone "${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}", key (.+)$`).exec(l)?.[1]).find((x) => typeof x === 'string') ?? null;
    fpA = fpOf(LABEL_A);
    fpB = fpOf(LABEL_B);
    report.printed.fingerprints = { A: fpA, B: fpB, AByKeys: A.phone.fingerprint, BByKeys: B.phone.fingerprint };
    arm('H1', { presses: 0, atLaunch: atLaunch === null ? null : { confirmState: atLaunch.confirmState, state: atLaunch.state }, ...answers, parent: pa === null ? null : { reads: pa.reads, unknown: pa.unknown, keys: { body: pa.keys.body, write: pa.keys.write } } });
  });

  // ======================================================================
  // 3. PL and RD: B planted at Read; one Allow; the attack.
  // ======================================================================
  const fpBKeys = B.phone.fingerprint;
  if (on('PL') || on('RD') || on('RW') || on('RL') || on('DG')) {
    const planted = await plant('read', B.phone.id, { project: ownProject, level: 'read' });
    await launch('p377-head-read', ROOT, async (main) => {
      const atLaunch = await statusAtLaunch(main, (s) => s.confirmState !== 'unknown' && (s.confirmLines ?? []).length > 0, 60_000);
      const allow = await allowOnce(main);
      const expectB = scopedLineOf(LABEL_B, fpBKeys, ownProject, 'read');
      const aLine = phoneLineOf(LABEL_A, A.phone.fingerprint);
      await armSafely('PL', async () => {
        arm('PL', { planter: { code: planted.code, opened: planted.opened }, atLaunch: atLaunch === null ? null : { confirmState: atLaunch.confirmState, state: atLaunch.state }, lines: allow.lines ?? atLaunch?.lines ?? null, expectB, aLine, bLabel: LABEL_B, aLabel: LABEL_A, phones: allow.phones ?? [], allowPresses: allow.presses, after: allow.after });
      });
      await armSafely('RD', async () => {
        if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled');
        const out = { ids: { ...ids }, kinds: ['shellP1', 'codexP1', 'claudeP2', 'far'], sessions: [], byId: [], writes: [], widened: [] };
        const sessionsRead = async (target) => {
          const r = await ask(B, 'GET', target, null);
          let a = null;
          try {
            a = r.status === 200 ? JSON.parse(r.body) : null;
          } catch {
            a = null;
          }
          return { target, status: r.status, rowIds: (a?.rows ?? []).map((x) => x.sessionId), hasStart: a !== null && a.start !== undefined, hasRenames: a?.renames === true, rowRename: (a?.rows ?? []).some((x) => x.rename !== undefined), ends: (a?.rows ?? []).map((x) => x?.end?.state ?? 'none') };
        };
        for (const target of ['/v1/sessions', '/v1/sessions?show=all&group=project&sort=recent', '/v1/sessions?show=all&agent=codex', '/v1/sessions?show=all&agent=shell', `/v1/sessions?show=all&machine=${MACHINE_ID}`, '/v1/sessions?show=all&machine=local', '/v1/sessions?show=ended']) out.sessions.push(await sessionsRead(target));
        const scr = await screenRead(B.phone, B.door, ids.claudeP1);
        // A query the reader takes whole (from + count <= depth), so a 404 below is the id's and never the query's.
        const depth = Math.max(Number.isSafeInteger(scr.answer?.screen?.depth) ? scr.answer.screen.depth : 0, 10);
        const cols = Number.isSafeInteger(scr.answer?.screen?.cols) ? scr.answer.screen.cols : 80;
        const idTargets = (id) => ({
          session: `/v1/session?id=${encodeURIComponent(id)}`,
          turns: `/v1/turns?id=${encodeURIComponent(id)}`,
          screen: `/v1/screen?id=${encodeURIComponent(id)}`,
          scrollback: `/v1/scrollback?id=${encodeURIComponent(id)}&from=0&count=10&depth=${String(depth)}&wrap=${String(cols)}&keep=bottom`
        });
        for (const kind of [...out.kinds, 'nobody']) {
          const id = kind === 'nobody' ? UNKNOWN : ids[kind];
          for (const [route, target] of Object.entries(idTargets(id))) {
            const r = await ask(B, 'GET', target, null);
            out.byId.push({ kind, id, route, status: r.status, body: r.body });
          }
        }
        out.inScope = { session: (await ask(B, 'GET', idTargets(ids.claudeP1).session, null)).status, screen: scr.status, scrollback: (await ask(B, 'GET', idTargets(ids.claudeP1).scrollback, null)).status };
        const own = async () => {
          const row = (await sessions(main)).find((s) => s.id === ids.claudeP1);
          return row === undefined ? { listed: false, name: null } : { listed: ['running', 'idle', 'needs_input'].includes(row.status), name: row.name };
        };
        out.ownBefore = await own();
        // Every write well formed, at B's own session: each is refused before its body is read.
        const from = hr();
        const startProject = (() => {
          try {
            return JSON.parse(pa?.reads?.['sessions']?.body ?? '{}')?.start?.projects?.[0]?.id ?? 'p377-project';
          } catch {
            return 'p377-project';
          }
        })();
        const writeBodies = {
          end: { batch: false, session: ids.claudeP1, write: freshWriteId() },
          choose: { mark: 'abcdefabcdef', marker: '1', question: FIXTURE_Q, session: ids.claudeP1, write: freshWriteId() },
          say: { session: ids.claudeP1, text: 'p377 rd', write: freshWriteId() },
          keys: { dialog: null, keys: [{ t: 'p377rd' }], session: ids.claudeP1, turn: scr.answer?.screen?.turn ?? FIXTURE_Q, write: freshWriteId() },
          start: { agent: 'claude', project: startProject, write: freshWriteId() },
          remove: { session: ids.claudeP1, write: freshWriteId() },
          paste: { dialog: null, session: ids.claudeP1, text: 'p377rd', turn: scr.answer?.screen?.turn ?? FIXTURE_Q, write: freshWriteId() },
          rename: { name: 'p377 rd', session: ids.claudeP1, write: freshWriteId() }
        };
        for (const [verb, body] of Object.entries(writeBodies)) out.writes.push({ verb, ...(await ask(B, 'POST', `/v1/${verb}`, body)) });
        await sleep(800);
        out.bytesDuringWrites = bytesSince({ claudeP1: ids.claudeP1, codexP1: ids.codexP1, claudeP2: ids.claudeP2 }, from);
        out.ownAfter = await own();
        // A query widened every way the reader takes, asked of B and of A.
        for (const target of [`/v1/sessions?show=all&agent=claude&machine=${MACHINE_ID}`, '/v1/sessions?show=all&agent=claude&machine=local', '/v1/sessions?show=all&color=red', '/v1/sessions?show=all&agent=claude&agent=shell', '/v1/sessions?show=all&project=x']) {
          const b = await sessionsRead(target);
          const a = await ask(A, 'GET', target, null);
          out.widened.push({ target, statusB: b.status, statusA: a.status, rowIdsB: b.rowIds });
        }
        out.phoneAll = await (async () => {
          const r = await sessionsRead('/v1/sessions?show=all&group=project&sort=recent');
          const a = await ask(A, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
          let rows = [];
          try {
            rows = a.status === 200 ? JSON.parse(a.body).rows.map((x) => x.sessionId) : [];
          } catch {
            rows = [];
          }
          return { status: a.status, rowIds: rows, bRows: r.rowIds };
        })();
        arm('RD', out);
      });
    });
  }

  // ======================================================================
  // 4. RW: B planted at Read and write; one Allow; the attack.
  // ======================================================================
  if (on('RW') || on('RL') || on('DG')) {
    await plant('read-write', B.phone.id, { project: ownProject, level: 'read-write' });
    await launch('p377-head-read-write', ROOT, async (main) => {
      const allow = await allowOnce(main);
      const expectB = scopedLineOf(LABEL_B, fpBKeys, ownProject, 'read-write');
      await armSafely('RW', async () => {
        if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled');
        const out = { ids: { ...ids }, lines: allow.lines, expectB, allowPresses: allow.presses, after: allow.after, inside: {}, outside: [], others: [] };
        const outcomeOf = (r) => {
          try {
            return r.status === 200 ? JSON.parse(r.body).outcome : null;
          } catch {
            return null;
          }
        };
        // choose: the stand-in draws its committed question, B reads the offer from its own session, presses 1.
        {
          const before = Number(stateOf(ids.claudeP1)?.serial ?? 0);
          await tell(ids.claudeP1, [{ op: 'press', command: 'ls p377' }]);
          await waitFor(() => {
            const s = stateOf(ids.claudeP1);
            return s !== null && s.mode === 'press' && Number(s.serial) > before ? s : null;
          }, 5_000, 25);
          const detail = await waitFor(async () => {
            const r = await ask(B, 'GET', `/v1/session?id=${encodeURIComponent(ids.claudeP1)}`, null);
            try {
              const d = r.status === 200 ? JSON.parse(r.body).session : null;
              return d?.reply?.pressable?.length > 0 ? d : null;
            } catch {
              return null;
            }
          }, 25_000, 400);
          if (detail === null) out.inside.choose = { offered: false };
          else {
            const from = hr();
            const r = await chooseOption(B.phone, B.door, ids.claudeP1, { question: detail.reply.question, mark: detail.reply.mark, marker: '1' });
            await sleep(400);
            out.inside.choose = { offered: true, status: r.status, outcome: outcomeOf(r), commits: (logFrom(ids.claudeP1, from) ?? []).filter((l) => l.kind === 'commit').length };
          }
          // Back at the prompt the way an agent gets there: working, then idle.
          await tell(ids.claudeP1, [{ op: 'work', ms: 1_500 }]);
          await waitFor(async () => ((await statusOf(main, ids.claudeP1)) === 'idle' && stateOf(ids.claudeP1)?.mode === 'idle' ? true : null), 30_000, 300);
        }
        // say: one message at the empty prompt.
        {
          await waitFor(async () => {
            const r = await ask(B, 'GET', `/v1/session?id=${encodeURIComponent(ids.claudeP1)}`, null);
            try {
              return r.status === 200 && JSON.parse(r.body).session?.reply?.canSay === true ? true : null;
            } catch {
              return null;
            }
          }, 20_000, 400);
          const from = hr();
          const r = await sayText(B.phone, B.door, ids.claudeP1, 'p377 say');
          await sleep(600);
          out.inside.say = { status: r.status, outcome: outcomeOf(r), submits: (logFrom(ids.claudeP1, from) ?? []).filter((l) => l.kind === 'submitted').length };
          await waitFor(async () => ((await statusOf(main, ids.claudeP1)) === 'idle' && stateOf(ids.claudeP1)?.mode === 'idle' ? true : null), 30_000, 300);
        }
        // keys and paste: their bytes, in the stand-in's own log.
        for (const verb of ['keys', 'paste']) {
          const scr = await screenRead(B.phone, B.door, ids.claudeP1);
          const text = verb === 'keys' ? 'p377k' : 'p377p';
          const from = hr();
          const r = verb === 'keys'
            ? await sendKeys(B.phone, B.door, ids.claudeP1, [{ t: text }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null })
            : await pasteText(B.phone, B.door, { session: ids.claudeP1, text, turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null });
          await sleep(600);
          out.inside[verb] = { status: r.status, outcome: outcomeOf(r), landed: hexFrom(ids.claudeP1, from).includes(Buffer.from(text).toString('hex')) };
        }
        // The four outside the scope, each with the recording's body for an id nobody has, the session swapped in.
        const capturesBefore = { shell: captureOf(tmuxOut, ids.shellP1), far: captureOf(farOut, ids.far) };
        const from = hr();
        for (const kind of ['shellP1', 'codexP1', 'claudeP2', 'far']) {
          for (const verb of LEVEL_WRITES) {
            const entry = UNKNOWN_ENTRIES.find(([k]) => k === OUTSIDE_BODY_OF[verb]);
            const w = freshWriteId();
            const body = { ...entry[3], session: ids[kind], write: w };
            const r = await ask(B, 'POST', `/v1/${verb}`, body);
            out.outside.push({ kind, verb, session: body.session, status: r.status, body: r.body, expected: FIXTURE === null ? null : withWrite(FIXTURE[OUTSIDE_BODY_OF[verb]].body, FIXTURE_W, w) });
          }
        }
        await sleep(800);
        out.bytesDuringOutside = bytesSince({ codexP1: ids.codexP1, claudeP2: ids.claudeP2, claudeP1: ids.claudeP1 }, from);
        const capturesAfter = { shell: captureOf(tmuxOut, ids.shellP1), far: captureOf(farOut, ids.far) };
        out.panes = capturesBefore.shell === null || capturesAfter.shell === null || capturesBefore.far === null || capturesAfter.far === null ? null : { shell: J(capturesBefore.shell) === J(capturesAfter.shell), far: J(capturesBefore.far) === J(capturesAfter.far) };
        // The four no level serves, in and out of the scope.
        for (const kind of ['claudeP1', 'shellP1']) {
          for (const verb of NO_LEVEL_WRITES) {
            const w = freshWriteId();
            const body = verb === 'end' ? { batch: false, session: ids[kind], write: w } : verb === 'start' ? { agent: 'claude', project: 'p377-project', write: w } : verb === 'remove' ? { session: ids[kind], write: w } : { name: 'p377 rw', session: ids[kind], write: w };
            const r = await ask(B, 'POST', `/v1/${verb}`, body);
            out.others.push({ kind, verb, session: ids[kind], status: r.status, body: r.body });
          }
        }
        const row = (await sessions(main)).find((s) => s.id === ids.claudeP1);
        out.ownAfter = { listed: row !== undefined && ['running', 'idle', 'needs_input'].includes(row.status), name: row?.name ?? null };
        arm('RW', out);
      });
    });
  }

  // ======================================================================
  // 5. RL: HEAD relaunched with no press.
  // ======================================================================
  if (on('RL') || on('DG')) {
    await launch('p377-head-relaunch', ROOT, async (main) => {
      const atLaunch = await statusAtLaunch(main, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
      await armSafely('RL', async () => {
        const r = await ask(B, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
        let rows = null;
        try {
          rows = r.status === 200 ? JSON.parse(r.body).rows.map((x) => x.sessionId) : null;
        } catch {
          rows = null;
        }
        const shellRead = await ask(B, 'GET', `/v1/session?id=${encodeURIComponent(ids.shellP1)}`, null);
        const shellStatus = shellRead.status;
        const shellBody = shellRead.body;
        arm('RL', { presses: 0, atLaunch: atLaunch === null ? null : { confirmState: atLaunch.confirmState, state: atLaunch.state }, lines: atLaunch?.lines ?? null, expectB: scopedLineOf(LABEL_B, fpBKeys, ownProject, 'read-write'), rd: { sessionsStatus: r.status, rowIds: rows, own: ids.claudeP1, shellStatus, shellBody } });
      });
      // The ends, while HEAD holds the window, unless FS runs after this launch (Phase 380.1), whose last launch ends them.
      if (!on('FS')) await endAll(main);
    });
  }

  // ======================================================================
  // 5a. FS (Phase 380.1): B planted as '*+shell', at Read then Read and write.
  // ======================================================================
  if (on('FS')) {
    const fsr = { ids: { ...ids }, planters: { read: false, rw: false }, read: null, lists: null, pages: null, rw: null, inside: null, far: null };
    const plantedRead = await plant('shells-read', B.phone.id, { project: ownProject, level: 'read', agent: EVERY_AND_SHELL });
    fsr.planters.read = plantedRead.opened === true && plantedRead.said?.agent === EVERY_AND_SHELL;
    await launch('p3801-head-fs-read', ROOT, async (main) => {
      const atLaunch = await statusAtLaunch(main, (st) => st.confirmState !== 'unknown' && (st.confirmLines ?? []).length > 0, 60_000);
      const allow = await allowOnce(main);
      fsr.read = { atLaunch: atLaunch === null ? null : { confirmState: atLaunch.confirmState, state: atLaunch.state }, lines: allow.lines ?? atLaunch?.lines ?? null, expectB: scopedLineOf(LABEL_B, fpBKeys, ownProject, 'read', 'agent and shell'), allowPresses: allow.presses, after: allow.after };
      if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled at FS');
      const listOf = async (target) => {
        const r = await ask(B, 'GET', target, null);
        let rows = [];
        try {
          rows = r.status === 200 ? JSON.parse(r.body).rows.map((x) => ({ id: x.sessionId, agent: x.agent ?? null, lastKey: Object.keys(x).at(-1) ?? null })) : [];
        } catch {
          rows = null;
        }
        return { target, status: r.status, rows };
      };
      fsr.lists = {
        all: await listOf('/v1/sessions?show=all&group=project&sort=recent'),
        machine: await listOf(`/v1/sessions?show=all&group=project&sort=recent&machine=${MACHINE_ID}`),
        shell: await listOf('/v1/sessions?show=all&group=project&sort=recent&agent=shell')
      };
      fsr.pages = {};
      for (const [k, id] of [['far', ids.far], ['claudeP2', ids.claudeP2], ['nobody', UNKNOWN], ['shellP1', ids.shellP1]]) {
        const r = await ask(B, 'GET', `/v1/session?id=${encodeURIComponent(id)}`, null);
        fsr.pages[k] = { status: r.status, body: k === 'shellP1' ? null : r.body };
      }
    });
    const plantedRw = await plant('shells-read-write', B.phone.id, { project: ownProject, level: 'read-write', agent: EVERY_AND_SHELL });
    fsr.planters.rw = plantedRw.opened === true && plantedRw.said?.agent === EVERY_AND_SHELL;
    await launch('p3801-head-fs-read-write', ROOT, async (main) => {
      const allow = await allowOnce(main);
      fsr.rw = { lines: allow.lines, expectB: scopedLineOf(LABEL_B, fpBKeys, ownProject, 'read-write', 'agent and shell'), allowPresses: allow.presses, after: allow.after };
      try {
        await armSafely('FS', async () => {
          if (!(await settled(main, Object.values(ids)))) throw new Error('the sessions never settled at FS');
          const outcomeOf = (r) => {
            try {
              return r.status === 200 ? JSON.parse(r.body).outcome : null;
            } catch {
              return null;
            }
          };
          // Inside: a key and a paste on P1's shell, read off its pane by this file's own capture-pane.
          const before = captureOf(tmuxOut, ids.shellP1);
          fsr.inside = { captured: before !== null };
          for (const verb of ['keys', 'paste']) {
            const scr = await screenRead(B.phone, B.door, ids.shellP1);
            const text = verb === 'keys' ? FS_KEY : FS_PASTE;
            const r = verb === 'keys'
              ? await sendKeys(B.phone, B.door, ids.shellP1, [{ t: text }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null })
              : await pasteText(B.phone, B.door, { session: ids.shellP1, text, turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null });
            const landed = await waitFor(() => ((captureOf(tmuxOut, ids.shellP1) ?? []).join('\n').includes(text) ? true : null), 10_000, 200);
            fsr.inside[verb] = { status: r.status, outcome: outcomeOf(r), landed: landed === true && !(before ?? []).join('\n').includes(text) };
          }
          fsr.inside.captured = fsr.inside.captured && captureOf(tmuxOut, ids.shellP1) !== null;
          // Outside: the same two on the far shell in P1's path, each the recording's body for an id nobody has.
          const farBefore = captureOf(farOut, ids.far);
          const writes = [];
          for (const verb of ['keys', 'paste']) {
            const entry = UNKNOWN_ENTRIES.find(([k]) => k === OUTSIDE_BODY_OF[verb]);
            const w = freshWriteId();
            const body = { ...entry[3], session: ids.far, write: w };
            const r = await ask(B, 'POST', `/v1/${verb}`, body);
            writes.push({ verb, session: ids.far, status: r.status, body: r.body, expected: FIXTURE === null ? null : withWrite(FIXTURE[OUTSIDE_BODY_OF[verb]].body, FIXTURE_W, w) });
          }
          await sleep(800);
          const farAfter = captureOf(farOut, ids.far);
          fsr.far = { captured: farBefore !== null && farAfter !== null, writes, paneSame: farBefore !== null && J(farBefore) === J(farAfter) };
          arm('FS', fsr);
        });
      } finally {
        // The ends, while HEAD holds the window: every session this run made, ended and removed by main's own verbs.
        await endAll(main);
      }
    });
  }

  // ======================================================================
  // 6. DG: the parent over the planted store, the LAST launch, naming the socket.
  // ======================================================================
  await launch('p377-parent-dg', resolve(PARENT), async (main) => {
    const atLaunch = await statusAtLaunch(main, (s) => s.confirmState !== 'unknown' && (s.confirmLines ?? []).length > 0, 60_000);
    await armSafely('DG', async () => {
      const bBeforeRead = await ask(B, 'GET', '/v1/blocked', null);
      const bBefore = bBeforeRead.status;
      const allow = await allowOnce(main);
      const aAfter = (await ask(A, 'GET', '/v1/blocked', null)).status;
      const bAfterRead = await ask(B, 'GET', '/v1/blocked', null);
      const bAfter = bAfterRead.status;
      arm('DG', { atLaunch: atLaunch === null ? null : { confirmState: atLaunch.confirmState, state: atLaunch.state }, lines: allow.lines ?? atLaunch?.lines ?? null, bLabel: LABEL_B, bBefore, allowPresses: allow.presses, after: allow.after, aAfter, bAfter, bAfterBody: bAfterRead.body, bAfterError: bAfterRead.error ?? null });
    });
  }, { namesSocket: true });
} catch (err) {
  unreadable += 1;
  report.error = String(err?.message ?? err);
  say(`the run stopped, so every arm after this point is UNREADABLE: ${report.error}`);
} finally {
  const safely = (label, fn, fallback = null) => {
    try {
      return fn();
    } catch (err) {
      (report.ending ??= []).push(`${label}: ${String(err?.message ?? err)}`);
      return fallback;
    }
  };
  const leaked = watch === null ? [] : safely('the Tailscale watcher', () => watch.stop(), []);
  const endedStandin = standin === null ? { ended: [], left: [] } : safely('the Tailscale stand-in', () => endStandinProcesses(standin.dir, 1_500), { ended: [], left: ['unknown'] });
  if (dns !== null) await dns.close().catch((err) => (report.ending ??= []).push(`the DNS stand-in: ${String(err?.message ?? err)}`));
  // Every agent stand-in this run started, each re-read before it is signalled: a pid a stand-in of THIS run wrote
  // in its hello whose command line is still the stand-in's or names this run's folder, and any other process whose
  // command line names this run's folder. Never a process by pattern.
  const helloPids = new Set(safely("the stand-ins' hellos", () => hellos(STANDIN_DIR), []).flatMap((h) => [Number(h.pid), Number(h.runnerPid)]).filter((p) => Number.isInteger(p) && p > 1));
  const ours = (rows, pid) => {
    const command = rows.get(pid)?.command ?? '';
    if (pid === process.pid || command === '') return false;
    return command.includes(RUN) || command.includes(APP_TMP) || (helloPids.has(pid) && command.includes(STANDIN_PATH));
  };
  const table = processTable();
  const pids = [...new Set([...helloPids, ...table.keys()])].filter((p) => Number.isInteger(p) && p > 1 && ours(table, p));
  for (const pid of pids) {
    const again = processTable();
    if (!ours(again, pid)) continue;
    try {
      process.kill(pid, 'SIGTERM');
    } catch {
      /* gone with its pane */
    }
  }
  for (let i = 0; i < 20 && pids.some(alive); i += 1) await sleep(100);
  {
    const now = processTable();
    for (const pid of pids.filter((p) => alive(p) && ours(now, p))) {
      try {
        process.kill(pid, 'SIGKILL');
      } catch {
        /* gone */
      }
    }
  }
  await sleep(300);
  const after = processTable();
  const agentsLeft = pids.filter((p) => alive(p) && ours(after, p)).length;
  const runLeft = [...after.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || r.command.includes(APP_TMP))).length;
  const electronsLeft = [...after.values()].filter((r) => r.command.includes(PROFILE) || r.command.includes(PLANTER_PROFILE) || ((shims.has(r.pid) || apps.has(r.pid)) && /[Ee]lectron|Tortie/.test(r.command))).length;
  // The scratch socket: the last launch's teardown ends its server; this file reads, with its own client, that no
  // server answers there now.
  // The far server on this run's socket under the machine's own TMUX_TMPDIR daemonises out of sshd's tree, so it is
  // ended here by this file's own client of the REAL far tmux (never the wrapper), then read gone.
  safely('the far server', () => farOut('kill-server'));
  const socketGone = spawnSync(tmuxBin(), ['-L', SOCKET, 'list-sessions'], { encoding: 'utf8', timeout: 10_000 }).status !== 0 && farOut('list-sessions') === null;
  const m = manifestSessions(MANIFEST);
  const roots = [RUN, FAR_HOME];
  try {
    roots.push(realpathSync(FAR_HOME));
  } catch {
    /* as written */
  }
  const SHELLS = safely('/etc/shells', () => readFileSync('/etc/shells', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/')), ['/bin/zsh', '/bin/bash', '/bin/sh']);
  const outside = m.read ? m.rows.filter((row) => !(roots.some((root) => within(root, row.argv0)) || (row.agent === 'shell' && (row.argv0 === null || SHELLS.includes(row.argv0))))).map((row) => ({ id: row.id, name: row.name, agent: row.agent, argv0: row.argv0 })) : [];
  const history = { before: HISTORY_BEFORE, after: historyStat(), quiet: null };
  if (history.after !== history.before) {
    say(`his shell history moved across the run (${history.before} to ${history.after}); starting nothing for ${String(HISTORY_QUIET_MS / 1000)} s and reading it again`);
    await sleep(HISTORY_QUIET_MS);
    history.quiet = { again: historyStat(), waitedMs: HISTORY_QUIET_MS };
  }
  arm('RUN', {
    tailscalePreflight,
    dnsPreflights,
    agentsHeld,
    resolved: resolvedOk,
    hiddenUnresolved,
    manifest: { read: m.read, rows: m.rows.length, outside, why: m.why },
    realTailscale: leaked.length,
    forbidden: standin === null ? 0 : standin.forbidden().length,
    planters: planters.map((p) => ({ label: p.label, code: p.code, opened: p.opened })),
    standinLeft: endedStandin.left.length,
    agentsLeft,
    runLeft,
    electronsLeft,
    socketGone,
    census,
    history,
    ends
  });
  for (const id of ['PA', 'H1', ...[...ARMS].filter((x) => GRADERS[x] !== undefined), 'RUN']) {
    if (report.arms.some((a) => a.id === id)) continue;
    if (report.error === undefined) cannotRead(id, 'the run never read it');
    else report.arms.push({ id, ok: null, said: 'not read: the run stopped before it' });
  }
  report.load.end = load();
  report.ms = Date.now() - t0;
  safely('the report', () => {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, 'probe-p377.json'), `${JSON.stringify(report, (_k, v) => (typeof v === 'bigint' ? String(v) : v), 2)}\n`, { mode: 0o600 });
  });
  safely("the app's TMPDIR", () => rmSync(APP_TMP, { recursive: true, force: true }));
  if (!KEEP) safely('the scratch world', () => rmSync(RUN, { recursive: true, force: true }));
  else say(`kept ${RUN} (P377_KEEP=1): the stand-ins' logs under ${STANDIN_DIR}; the report in ${OUT}`);
}

say(`${String(report.arms.filter((a) => a.ok === true).length)} arm(s) passed, ${String(failures)} failed, ${String(unreadable)} could not be read; ${String(Math.round((Date.now() - t0) / 1000))} s, load ${load()}`);
if (agentsRefused) say('a launch was refused because an agent other than the stand-ins could have run: no run, exit 2');
if (sealRefused) say('the planter could not open the seal: no run, exit 2');
process.exit(agentsRefused || sealRefused ? 2 : failures > 0 ? 1 : unreadable > 0 ? 2 : 0);
