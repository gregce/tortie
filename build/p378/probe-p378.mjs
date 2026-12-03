#!/usr/bin/env node
/**
 * probe:p378 — THE PHASE 378 APP RUN (build/p378/SPEC.md §10): a project
 * shared by a link from one scratch Tortie to a second one, the link arriving
 * by `open-url`, the second Mac joining, reading and (once he raises it)
 * writing his Claude Code sessions, measured through the REAL door beside the
 * parent, and the phone answered as the parent answers it throughout.
 *
 * TWO SCRATCH TORTIES AT ONCE (research 148 §7), each through
 * build/electron-run.mjs's `withElectron`, each with its own profile, HOME
 * (ZDOTDIR the same, HISTFILE=/dev/null, SHELL=/bin/sh, no TERM_SESSION_ID or
 * TERM_PROGRAM), TMPDIR, TMUX_TMPDIR and tmux socket:
 *
 *   OWNER   `<run>/owner-profile`, socket `gmux-p378o…`, its door published
 *           through the Tailscale STAND-IN on public 10000 (the stand-in says
 *           8443 is held, as his own door holds it on his Mac);
 *   JOINER  `<run>/joiner-profile`, socket `gmux-p378j…`, its door never on.
 *
 * Neither profile path is a prefix of the other, because the helper's teardown
 * ends every process whose command line holds the launch's profile path (the
 * slip research 148 §7 measured). The sockets are composed from the one
 * build/harness-socket.mjs hands this file (`gmux-p378-…` becomes
 * `gmux-p378o-…` and `gmux-p378j-…`), and each copy's TMUX_TMPDIR and TMPDIR
 * are short folders of this run's own under /private/var/tmp, so no socket of
 * either is on his server and no ssh ControlMaster path is his.
 *
 * THE LAUNCHES, the parent first, never two of one copy at once:
 *
 *   1. OWNER at the PARENT (`P378_PARENT_CHECKOUT`, a BUILT aef94984, required:
 *      exit 2 without it): the door on and confirmed, the phone paired, the
 *      world made, the phone's answers recorded (PA);
 *   2. OWNER at HEAD on the same profile, with no press (H0), Share (SH), and,
 *      while it runs, the JOINER at HEAD (LK to RM), so the two run at once.
 *
 * Only each copy's LAST launch names its socket, so the sessions PA made live
 * through every arm and the helper's census reads his session names, read
 * only, around both of those launches; its teardown ends each scratch server.
 *
 * WHAT IS REAL. The owner's door, published through the STAND-IN Tailscale
 * (build/p330/tailscale-standin.mjs behind GMUX_TAILSCALE_BIN, preflighted by
 * sha256 before every launch, the process table sampled every second: a real
 * Tailscale FAILS the run); each copy's name check asks its OWN
 * build/p332/dns-standin.mjs IN THIS PROCESS on 127.0.0.1, so a question the
 * joiner asks is counted apart from the owner's; the phone is
 * build/p316/node-phone.mjs, paired through the stand-in's forwarder with
 * mutual TLS. The joiner dials the owner's door through GMUX_HARNESS_SHARE_DIAL
 * (D33) on a relay of THIS file's own on 127.0.0.1, which writes the PROXY v2
 * header Funnel's ingress writes, from a source of its own (198.51.100.20):
 * through the stand-in's one forwarder the phone and the joiner would share
 * one source and so one `PER_SOURCE_MAX` of 4 lines, which two Macs on two
 * networks never do. (Since the fix round the joiner holds at most three of
 * them, two held polls and one line, so a phone behind its address keeps one;
 * this file still gives it a source of its own.) The relay counts every
 * connection and its bytes, which is
 * LK's "0 connections before Join". The second joiner of J2 is this file's own
 * node client, through a second relay from a third source.
 *
 * THE LINK NEVER REACHES LAUNCHSERVICES. No `open`, no `lsregister`, no Apple
 * Event, no `osascript`, no `setAsDefaultProtocolClient`: the link reaches the
 * joiner's main as an `open-url` EVENT, emitted in main. COLD: a preload this
 * file writes at run time (NODE_OPTIONS `--require`, the joiner's main only,
 * guarded on `process.type === 'browser'`) reads the link from a file this
 * run made OUTSIDE both profiles and HOMEs, deletes it, and emits the event on
 * the tick after `will-finish-launching`'s listeners ran, before `ready`.
 * WARM: through the joiner's main inspector with the window up. The same
 * preload records, from the first moment, every `app.focus` call and whether
 * it steals, every DNS lookup, every outgoing socket and HTTP request, every
 * invoke answer, and it REPLACES `setAsDefaultProtocolClient`,
 * `removeAsDefaultProtocolClient` and `isDefaultProtocolClient` with recorders
 * that never call the real ones, and Electron's clipboard with recorders, so
 * nothing this run does reads or writes his pasteboard. The owner gets the
 * same recorders through its inspector once it is up. A paste is a synthetic
 * DOM `paste` event carrying this run's own text, and ⌘V is a synthetic
 * keydown: a real ⌘V runs the Edit menu's paste, which reads his pasteboard.
 *
 * THE AGENTS ARE STAND-INS. `claude` and `codex` resolve, in each copy's
 * scratch login shell, to build/p318/stand-in.mjs's wrappers; this file's
 * `claude` wrapper is p318's with two changes: it hands the stand-in a LINK to
 * the `--settings` file Tortie writes under the profile (so a session outlives
 * the launch that made it, as probe:p377 found), and a session started in
 * `<p1>/p378-rec` is build/p337/key-recorder.mjs instead (in bracketed-paste
 * mode, its log the bytes it read), after the wrapper printed this run's
 * preface of numbered lines holding wide characters, combining marks, box
 * drawing and colours, so that pane has a history to scroll. Every other probed
 * row is hidden (build/hidden-agents.mjs, its precheck asked) and each copy's
 * own `agents:list` is read back: exit 2 unless only the stand-ins resolved.
 * NO VENDOR PROCESS RUNS AND NO MODEL TURN IS SPENT.
 *
 * THE WORLD. Folder P1 (`<run>/p1`): a Claude Code stand-in (`p378-std`), the
 * key recorder as Claude Code (`p378-rec`) and a shell (`p378-shell`); folder
 * P2 (`<run>/p2`): a Claude Code stand-in (`p378-two`).
 *
 * THE ARMS (SPEC §10), each graded on the stand-ins' own logs, this file's own
 * `capture-pane`, the owner's request counters and the bytes and words the
 * apps drew, never on a verb's report:
 *   PA   the parent: the door on, the phone paired, its reads, the shell's screen
 *        against `capture-pane -p`, one keys write, an id nobody has
 *   H0   HEAD on the same profile: confirmed and listening with NO press; the
 *        phone's answers the parent's but the named clock fields, an id nobody
 *        has byte for byte, no `level` on a phone's answer
 *   SH   File > Share Project… on P1, clicked in main: the sheet's words, Return
 *        makes no link, Make link, the link read from its field (D18), the door
 *        still confirmed with its hash moved, one invite ending 24 h on
 *   LK   the link at the joiner, COLD and WARM: the join sheet's fields; before
 *        Join no connection, no DNS question, no request, no project, no
 *        session, nothing written but the log and the log naming no part of
 *        the link; no `app.focus({steal:true})`; Return presses nothing
 *   JN   Join: one `/pair`, answered `allowed`; the joiner's tab lists exactly
 *        P1's two Claude Code sessions with the badge; the owner's notice with
 *        Remove; the owner's store moved only by D9's shape
 *   RD   five screens, every row of the joiner's terminal equal to the owner's
 *        own `capture-pane -p`: the recorder's coloured wide preface, a page of
 *        its history scrolled back, the stand-in's prompt, its question, and
 *        the stand-in on the alternate screen
 *   R0   at Read: 100 keys, a ⌘V and a digit reach no write route at the owner,
 *        no write channel at the joiner and no byte at the recorder; the strip
 *   LV   his raise; keys and a bracketed paste in the recorder's log, `say` once
 *        at the stand-in's empty prompt, `choose` once on its question; his
 *        header names the Mac and the minute; outside the scope each write is
 *        answered as an id nobody has, with nothing read
 *   LW   lowered while the joiner types: the next write refused, nothing typed
 *        after it, the strip Read only
 *   J2   this file's own node client: a control join of a fresh link of its own
 *        (removed), then the used link refused as a forged one is, nothing moved
 *   CX   a second Share cancelled, a third expired by moving the owner's clock
 *        24 h through its inspector: each link refused at the door, the record
 *        file byte for byte the one before that Share
 *   RM   Remove from the notice: the joiner's held reads cut, its strip says the
 *        Mac is not answering; the owner's door still confirmed
 *   PH   the phone throughout: at each point its answers H0's but the clock
 *   SEC  every secret this run minted, searched for as bytes, base64url, base64
 *        and hex in every file under both profiles and HOMEs, in `ps -E` of
 *        every process of the run and in every invoke answer both mains gave:
 *        only each Share's own `confirmShare` answer carries its link, and the
 *        owner's sealed store held the first until the join and not after
 *   RUN  hygiene: the preflights, the agents held, every manifest program the
 *        run's, nothing left running, both scratch sockets gone, his census
 *        unchanged, his histories unmoved, no `tortie:` registration
 *
 * WHAT IT NEVER PRINTS. The link, its secret, its keys, and the joining Mac's
 * label (which the joining copy chooses, and may be a computer's name): every
 * reading carries a sha256 or a boolean in their place.
 *
 * WHAT IT REFUSES TO DO. It never names the person's tmux server (it refuses a
 * socket that is not a `gmux-p378` harness socket); his session names are read
 * only by the helper's own census around the two launches that name a socket.
 * It binds no real interface and dials nothing but 127.0.0.1, never runs a real
 * `tailscale`, never asks real DNS, reads no keychain and no credential (every
 * Electron runs `--use-mock-keychain`), opens no store but this run's scratch
 * profiles', reads `ps -E` only for processes of this run, and signals only the
 * pids the stand-ins wrote in their hellos or whose command line names this
 * run's folder, each read again by `ps` first, never by pattern. No screenshot.
 * It reads his shell history's size and modified time, under the ACCOUNT's
 * home, and nothing else of it.
 *
 * HOW LONG. Not yet measured; the spec budgets 10 to 20 minutes.
 *
 * VERIFIERS ONLY: it starts Electrons. Take the orchestrator's lock.
 *
 *   npm run build && P378_PARENT_CHECKOUT=<a BUILT aef94984> npm run -s probe:p378
 *   P378_ARMS=SH,LK,…   the arms to run (default all; PA, H0 and RUN are always read)
 *   P378_KEEP=1         keep the scratch world for a re-derivation
 *   P378_OUT_DIR=<dir>  where the report goes (default out/p378)
 *   node build/p378/probe-p378.mjs --grader-self-test   every grader on build/p378/fixtures/graders.json (made-up readings)
 *                                                      and build/p378/fixtures/review.json (the fourth app run's
 *                                                      own readings, with the probe review's cases); starts nothing
 *   node build/p378/probe-p378.mjs --list-graders       every arm and its clauses; starts nothing
 *   node build/p378/probe-p378.mjs --preflight          the parent, out/, the stand-ins and the anchors; starts nothing
 *
 * Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or
 * an arm could not be READ. A launch refused because an agent other than the
 * stand-ins could run is no run, exit 2. A missing reading is UNREADABLE, never
 * a pass and never the app's failure.
 */

import { spawnSync } from 'node:child_process';
import {
  createCipheriv,
  createHash,
  createPublicKey,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as signWith
} from 'node:crypto';
import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync
} from 'node:fs';
import { createServer as netServer, connect as netConnect } from 'node:net';
import { loadavg, userInfo } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// A STATIC import, as every probe's: gate:electron counts the scripts that reach the helper by this line
// (its usesHelper), and a dynamic import read as not reaching it. Importing the helper starts nothing.
import { withElectron, withoutDevRenderer } from '../electron-run.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (x) => createHash('sha256').update(x).digest('hex');

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE
// ---------------------------------------------------------------------------

/** The parent this phase is measured against (SPEC: origin/main aef94984, 0.118.0 plus Phase 377). */
export const SNAPSHOT = 'aef94984';
/** The owner's public name, made up; its first label is the join sheet's From (D18). */
export const OWNER_NAME = 'p378-owner.tail00000.ts.net';
export const JOINER_NAME = 'p378-joiner.tail00000.ts.net';
export const FROM = 'p378-owner';
/** The public port: the stand-in says 8443 is held, so the door takes 10000 (research 148 §7). */
export const PUBLIC_PORT = 10000;
/** The PROXY v2 sources the two relays write (TEST-NET-2), apart from the stand-in's 203.0.113.7. */
export const JOINER_SOURCE = '198.51.100.20';
export const SECOND_SOURCE = '198.51.100.30';
/** The project's name as the link carries it and the notice says it: the folder's own name. */
export const PROJECT_NAME = 'p1';
export const NAMES = Object.freeze({ std: 'p378-std', rec: 'p378-rec', shell: 'p378-shell', two: 'p378-two' });
export const LABEL_PHONE = 'p378 phone';
export const LABEL_CONTROL = 'p378 control';
/** What the phone types into the P1 shell at each build, with no Enter (PA, H0). */
export const KEYS_TEXT = '# p378';
/** What this run pastes: never his pasteboard. */
export const PASTE_TEXT = 'p378 paste';
export const SAY_TEXT = 'p378 say';
/** The fields an answer may carry that a clock moves, each named, and nothing else (as probe:p377's H1). */
export const CLOCK_FIELDS = Object.freeze(['at', 'ageText', 'blockedSince', 'lastMessageText', 'turn', 'revision']);
/** How long a moved history is waited on, starting nothing, before it is read again. */
export const HISTORY_QUIET_MS = 180_000;
/** D13: an invite lasts 24 hours from the minute it ends on; this run moves the owner's clock past it. */
export const DAY_MS = 24 * 60 * 60_000;
export const CLOCK_SHIFT_MS = DAY_MS + 3 * 60_000;
/** The brief's ceilings (SPEC §5, "the brief's word counts are the ceiling"). */
export const WORDS = Object.freeze({ shareBefore: 37, shareAfter: 37, join: 21, joining: 28, stripRead: 9, stripRw: 3, stripGone: 9, notice: 6, header: 3 });
/** The id nobody has, and a question id of the right shape. */
export const UNKNOWN = 'no-such-session-0';
export const FIXTURE_W = '0123456789abcdef0123456789abcdef';
export const FIXTURE_Q = '0378037803780378-1';
/** The phone's reads at every point (PA, H0, PH). */
export const READ_KEYS = Object.freeze(['blocked', 'sessions', 'sessions all', 'sessions agent=claude', 'session shell']);
/** The eight writes, and the four a level serves. */
export const WRITE_ROUTES = Object.freeze(['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename']);
export const LEVEL_WRITES = Object.freeze(['choose', 'say', 'keys', 'paste']);
/** The joining Mac's write channels (§6.1). */
export const SHARING_WRITES = Object.freeze(['sharing:keys', 'sharing:paste', 'sharing:say', 'sharing:choose']);
/** The unknown-id entries the phone asks at PA and H0, by key: method, target, body (probe:p377's shapes). */
export const UNKNOWN_ENTRIES = Object.freeze([
  ['GET /v1/session unknown', 'GET', `/v1/session?id=${UNKNOWN}`, null],
  ['GET /v1/screen unknown', 'GET', `/v1/screen?id=${UNKNOWN}`, null],
  ['POST /v1/choose unknown', 'POST', '/v1/choose', { mark: 'abcdefabcdef', marker: '1', question: FIXTURE_Q, session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/say unknown', 'POST', '/v1/say', { session: UNKNOWN, text: 'hello', write: FIXTURE_W }],
  ['POST /v1/keys unknown', 'POST', '/v1/keys', { dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: FIXTURE_Q, write: FIXTURE_W }],
  ['POST /v1/paste unknown', 'POST', '/v1/paste', { dialog: null, session: UNKNOWN, text: 'x', turn: FIXTURE_Q, write: FIXTURE_W }]
]);
/** For each of the four level writes, the unknown-id entry whose answer an outside write is held to (LV). */
export const OUTSIDE_BODY_OF = Object.freeze({ choose: 'POST /v1/choose unknown', say: 'POST /v1/say unknown', keys: 'POST /v1/keys unknown', paste: 'POST /v1/paste unknown' });
/** D7: the two HKDF infos an invite's presentation is sealed and challenged under, and the proof's algorithm. */
export const SHARE_PAIR_INFO = 'tortie-share-pair-v1';
export const SHARE_CHALLENGE_INFO = 'tortie-share-challenge-v1';
export const PRESENT_ALGORITHM = 'tortie-pocket-present-v1';

// ---------------------------------------------------------------------------
// THIS FILE'S OWN READINGS (Method 1): transcribed from SPEC §3, §5 and D18,
// never imported from the app, so the app is held to the spec.
// ---------------------------------------------------------------------------

const DAYS = Object.freeze(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
const pad2 = (n) => String(n).padStart(2, '0');
/** D3: the one hashed line the share sheet draws, in local time, 24-hour, with the day from a fixed English table. */
export function shareLineOf(name, folder, end) {
  const d = new Date(end);
  return `Lets the first Mac that opens your link before ${DAYS[d.getDay()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())} read your Claude Code sessions of ${name} (${folder}).`;
}
/** HH:MM of an epoch, local time, as D40's mark draws it. */
export const clockOf = (at) => {
  const d = new Date(at);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};
/** §5's strips, notice and header, by value. */
export const stripRead = (from) => `Read only. ${from} has not let this Mac write.`;
export const STRIP_RW = 'Read and write.';
export const stripGone = (from) => `${from} is not answering.`;
export const noticeOf = (label, name) => `${label} joined ${name}.`;
/** A surface's words, as a person reads them: runs of non-space. */
export const wordsOf = (text) => String(text ?? '').split(/\s+/).filter((w) => w !== '').length;

const B64U = /^[A-Za-z0-9_-]+$/;
/** D18's grammar, read by THIS file: `{ ok, why, keys, host, port, fp, dk, dx, ps, name, end, from }`. */
export function joinLinkOf(text) {
  const t = String(text ?? '');
  const no = (why) => ({ ok: false, why });
  if (t.length > 1024) return no('longer than 1,024 characters');
  const m = /^tortie:\/\/join\?(.*)$/.exec(t);
  if (m === null) return no('not tortie://join?');
  const pairs = m[1].split('&').map((p) => {
    const at = p.indexOf('=');
    return at === -1 ? [p, null] : [p.slice(0, at), p.slice(at + 1)];
  });
  const keys = pairs.map(([k]) => k);
  const want = keys.includes('n') ? ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e'] : ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'e'];
  if (J(keys) !== J(want)) return no(`the keys are ${keys.join(',')}, not ${want.join(',')} in that order`);
  const v = Object.fromEntries(pairs);
  if (v.v !== '3') return no('v is not 3');
  if (!['8443', '10000'].includes(v.p)) return no('p is not 8443 or 10000');
  for (const [k, len] of [['fp', 43], ['dk', 59], ['dx', 59], ['ps', 22]]) if (typeof v[k] !== 'string' || v[k].length !== len || !B64U.test(v[k])) return no(`${k} is not ${String(len)} base64url characters`);
  if (!/^\d{13}$/.test(String(v.e))) return no('e is not 13 digits');
  if (!B64U.test(String(v.h))) return no('h is not base64url');
  const host = Buffer.from(v.h, 'base64url').toString('utf8');
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net$/.test(host)) return no('h is not a name in ts.net');
  const name = v.n === undefined ? null : B64U.test(v.n) ? Buffer.from(v.n, 'base64url').toString('utf8') : null;
  if (v.n !== undefined && name === null) return no('n is not base64url');
  const keyOf = (s, type) => {
    try {
      return createPublicKey({ key: Buffer.from(s, 'base64url'), format: 'der', type: 'spki' }).asymmetricKeyType === type;
    } catch {
      return false;
    }
  };
  if (!keyOf(v.dk, 'ed25519')) return no('dk is not an Ed25519 key');
  if (!keyOf(v.dx, 'x25519')) return no('dx is not an X25519 key');
  return { ok: true, why: '', keys, host, port: Number(v.p), fp: v.fp, dk: v.dk, dx: v.dx, ps: v.ps, name, end: Number(v.e), from: host.split('.')[0] };
}

/** Every form a 16-byte secret could be written in: raw, base64url, base64 with and without padding, hex either case. */
export function secretForms(psB64u) {
  const raw = Buffer.from(String(psB64u), 'base64url');
  const b64 = raw.toString('base64');
  return { raw, text: [...new Set([raw.toString('base64url'), b64, b64.replace(/=+$/, ''), raw.toString('hex'), raw.toString('hex').toUpperCase()])] };
}
/** True when `buf` holds any form of any of `secrets` (each `secretForms`). */
export function holdsSecret(buf, secrets) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(String(buf), 'utf8');
  return secrets.some((s) => b.includes(s.raw) || s.text.some((t) => b.includes(Buffer.from(t, 'utf8'))));
}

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
/**
 * THE LISTS WHOSE ORDER IS THE CLOCK'S (the probe review, after the
 * integrator's fourth app run read H0 red with every row equal). `blocked`'s
 * `rows` are `attentionRows`' order, by each wait's stamp; its `others` are
 * `othersOrder`'s, newest output first, by the activity feed's
 * `lastActivityAt`; and a sessions answer's `rows` under `sort=recent` are
 * those two orders again (src/main/pocket/routes.ts). `lastActivityAt` is in no
 * answer, lives in memory and moves with every keystroke, redraw and relaunch,
 * so two launches over ONE world order these lists differently with every row
 * equal: on 2026-12-02 the parent read the recorder above the shell and HEAD,
 * after the parent's own keys write and a relaunch, the shell above the
 * recorder, each row's every field the same. So each such list is compared as
 * a SET, its rows in `sessionId` order, every field of every row still
 * compared; every other array keeps its order, and a sessions answer sorted by
 * name or by age keeps its. The ORDER rule itself is held byte for byte, over a
 * fixed clock, by row P1 (build/p378/phone-at.mts and its vitest twin).
 */
export function withoutClockOrder(answer) {
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) return answer;
  // `blocked` asks nothing; a sessions answer says what it was asked.
  const clockOrdered = answer.asked === undefined || answer.asked?.sort === 'recent';
  if (!clockOrdered) return answer;
  const out = { ...answer };
  for (const key of ['rows', 'others']) {
    const list = out[key];
    if (Array.isArray(list) && list.every((r) => r !== null && typeof r === 'object' && typeof r.sessionId === 'string')) {
      out[key] = [...list].sort((x, y) => (x.sessionId < y.sessionId ? -1 : x.sessionId > y.sessionId ? 1 : 0));
    }
  }
  return out;
}
/** Two answers' bodies equal, JSON key order and value, but the clock fields and the order the clock sets; two empty bodies are equal. */
export function sameButClock(a, b) {
  if (a === b) return true;
  try {
    return J(withoutClock(withoutClockOrder(JSON.parse(a)))) === J(withoutClock(withoutClockOrder(JSON.parse(b))));
  } catch {
    return false;
  }
}
/** A recorded write answer's body with its write id swapped. */
export const withWrite = (body, from, to) => String(body).split(`"write":"${from}"`).join(`"write":"${to}"`);
/** Rows with trailing spaces gone and trailing blank rows dropped. */
export function trimRows(rows) {
  if (!Array.isArray(rows)) return null;
  const out = rows.map((r) => String(r).replace(/\s+$/, ''));
  while (out.length > 0 && out[out.length - 1] === '') out.pop();
  return out;
}
/** A door screen's rows as text (runs joined). */
export function rowsOfScreen(lines) {
  if (!Array.isArray(lines)) return null;
  return trimRows(lines.map((line) => (Array.isArray(line) ? line.map((run) => String(run?.text ?? '')).join('') : '')));
}
/** Equal row for row once trimmed, and not both empty. */
export const rowsEqual = (a, b) => Array.isArray(a) && Array.isArray(b) && J(trimRows(a)) === J(trimRows(b)) && trimRows(a).length > 0;
/** The screen the door answered is the screen tmux holds: a 200, rows read both ways, equal row for row. */
export const screenMatches = (s) => s?.status === 200 && rowsEqual(s.rows, s.capture);
/** Where `rows` (a window, inner blank rows kept) sits in `all`, compared trimmed; -1 when nowhere. */
export function windowAt(all, rows) {
  if (!Array.isArray(all) || !Array.isArray(rows) || rows.length === 0) return -1;
  const a = all.map((r) => String(r).replace(/\s+$/, ''));
  const w = rows.map((r) => String(r).replace(/\s+$/, ''));
  for (let i = 0; i + w.length <= a.length; i += 1) if (w.every((x, j) => a[i + j] === x)) return i;
  return -1;
}
/** His history moved or not: 'unmoved', 'his terminal' (moved again while the run started nothing), 'held', 'unread'. */
export function historyHeld(history) {
  if (history?.before === history?.after) return 'unmoved';
  if (history?.quiet === null || history?.quiet === undefined) return 'unread';
  return history.quiet.again !== history.after ? 'his terminal' : 'held';
}
/**
 * The two places in main's bundle the owner's request counters sit (SPEC §10,
 * "0 requests at the owner"): server.ts's served-route ask, which every request
 * main's handler is handed reaches, and `/pair`'s answer. Found by TEXT in the
 * build's own bundle; each must be found exactly once.
 */
export function counterAnchors(text) {
  const found = { req: [], pair: [] };
  String(text ?? '').split('\n').forEach((line, i) => {
    let m = /^(\s*)if \(!(deps\d*)\.routeServed\((request\d*)\.route\)\) return (refuse\d*)\("route"\);\s*$/.exec(line);
    if (m !== null) found.req.push({ line: i, column: m[1].length, name: m[3] });
    m = /^(\s*)return \{ status: 200, body: (pairBody\d*)\((answer\d*)\) \};\s*$/.exec(line);
    if (m !== null) found.pair.push({ line: i, column: m[1].length, name: m[3] });
  });
  return found;
}
/** D9's one accepted shape, re-derived from the store before and after, with no secret in either. */
export function fulfilShapeOf(before, after, link) {
  const out = { inviteGone: false, oneDeviceAdded: false, scopeOk: false, pushEmpty: false, othersEqual: false };
  if (before === null || after === null || typeof before !== 'object' || typeof after !== 'object') return out;
  const invite = (before.invites ?? []).find((i) => i.end === link?.end && i.project === link?.folder) ?? null;
  out.inviteGone = invite !== null && !(after.invites ?? []).some((i) => i.id === invite.id) && (after.invites ?? []).length === (before.invites ?? []).length - 1;
  const ids = (rows) => new Set((rows ?? []).map((p) => p.id));
  const beforeIds = new Set([...ids(before.phones), ...ids(before.scopedPhones)]);
  const added = [...(after.phones ?? []), ...(after.scopedPhones ?? [])].filter((p) => !beforeIds.has(p.id));
  out.oneDeviceAdded = added.length === 1 && (after.scopedPhones ?? []).some((p) => p.id === added[0]?.id);
  const d = added[0];
  out.scopeOk =
    d !== undefined &&
    invite !== null &&
    d.scope?.project === invite.project &&
    d.scope?.level === 'read' &&
    d.scope?.agent === 'claude' &&
    J(d.scope?.routes) === J(invite.routes) &&
    d.scope?.invite === invite.id &&
    J(Object.keys(d.scope ?? {}).sort()) === J(['agent', 'invite', 'level', 'project', 'routes']);
  out.pushEmpty = d !== undefined && (d.pushToken ?? '') === '' && (d.pushEnvironment ?? '') === '';
  const rowsOf = (rows, skip) => J((rows ?? []).filter((p) => p.id !== skip).map((p) => p.sha));
  // `rest`: the sha256 of every OTHER key of the store (the door's fields, the
  // switch, the alerts, the allowed routes, the identity), read in his main
  // (the probe review: the clause says his store moved by D9's shape ALONE, and
  // without this a join that also switched alerts or moved a route read green).
  out.othersEqual =
    d !== undefined &&
    typeof before.rest === 'string' &&
    before.rest === after.rest &&
    rowsOf(before.phones) === rowsOf(after.phones) &&
    rowsOf(before.scopedPhones) === rowsOf(after.scopedPhones, d.id) &&
    J((before.invites ?? []).filter((i) => i.id !== invite?.id)) === J(after.invites ?? []);
  return out;
}

// ---------------------------------------------------------------------------
// THE GRADERS. Each arm: a title and clauses `[name, predicate]`. A clause
// that throws is a failed clause. UNREADABLE_WHEN is asked first.
// ---------------------------------------------------------------------------

const every = (o, f) => o !== null && typeof o === 'object' && Object.keys(o).length > 0 && Object.values(o).every(f);
const sameKeys = (a, b) => a !== null && b !== null && typeof a === 'object' && typeof b === 'object' && J(Object.keys(a).sort()) === J(Object.keys(b).sort());
const isStatus = (x) => Number.isInteger(x) && x >= 0;
const WORLD = ['std', 'rec', 'shell', 'two'];
const worldWhole = (ids) => ids !== null && typeof ids === 'object' && WORLD.every((k) => typeof ids[k] === 'string' && ids[k] !== '');
/** The phone's reads and the parent's, key for key and equal but the clock. */
const readsLikeParent = (reads, parent) => every(parent, () => true) && sameKeys(reads, parent) && J(Object.keys(parent).sort()) === J([...READ_KEYS].sort()) && Object.keys(parent).every((k) => reads?.[k]?.status === parent[k].status && sameButClock(reads[k].body, parent[k].body));
/** A write answer's outcome fields, its write id aside. */
const outcomeOf = (o) => (o === null || typeof o !== 'object' ? null : J({ verb: o.verb ?? null, outcome: o.outcome ?? null, reason: o.reason ?? null, sentence: o.sentence ?? null }));
const parsedOrNull = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export const GRADERS = {
  PA: {
    title: "the parent: the phone pairs, its answers recorded, the world made",
    clauses: [
      ['the phone paired with the parent', (r) => r.paired === true],
      ["every read of the phone's answered 200", (r) => every(r.reads, (x) => x.status === 200) && J(Object.keys(r.reads).sort()) === J([...READ_KEYS].sort())],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["the phone's keys landed in the shell", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true],
      ['the stand-ins said hello and the recorder its ready line', (r) => r.hellos?.std === true && r.hellos?.two === true && r.hellos?.rec === true]
    ]
  },
  H0: {
    title: "HEAD on the parent's profile: confirmed with no press, and every answer to the phone the parent's",
    clauses: [
      ['the door reads confirmed and listens with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["the phone's reads equal the parent's but the named clock fields", (r) => readsLikeParent(r.reads, r.parent?.reads)],
      ["an id nobody has: every answer byte for byte the parent's", (r) => every(r.parent?.unknown, () => true) && sameKeys(r.unknown, r.parent.unknown) && J(Object.keys(r.parent.unknown).sort()) === J(UNKNOWN_ENTRIES.map(([k]) => k).sort()) && Object.keys(r.parent.unknown).every((k) => r.unknown?.[k]?.status === r.parent.unknown[k].status && r.unknown[k].body === r.parent.unknown[k].body)],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["the phone's keys landed in the shell, answered as at the parent", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true && r.keys.body === withWrite(r.parent?.keys?.body ?? '', r.parent?.keys?.write ?? '', r.keys.write)],
      ['no answer to the phone carries a level', (r) => Object.values(r.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level'))]
    ]
  },
  SH: {
    title: 'Share Project… on P1: the sheet, Make link, the link, and the door still confirmed',
    clauses: [
      ['Share Project… is in the File menu and opens the sheet', (r) => r.menuItem === true && r.before?.title === true],
      ["the sheet draws D3's line, naming the folder and the minute the link stops", (r) => typeof r.expectLine === 'string' && r.before?.line === r.expectLine && r.after?.line === r.expectLine],
      ["before the press the sheet holds its words and no more than the brief's", (r) => r.before?.reachable === true && r.before?.makeLink === true && r.before?.cancel === true && r.before?.words > 0 && r.before.words <= WORDS.shareBefore],
      ['Make link is not the default: Return made no link', (r) => r.returnMadeLink === false],
      ["the field holds D18's link for this door, this port and this project", (r) => r.link?.ok === true && r.link.host === OWNER_NAME && r.link.port === PUBLIC_PORT && r.link.name === PROJECT_NAME && r.link.from === FROM && r.link.end === r.invites?.[0]?.end && r.link.fpIsDoor === true],
      ["after the press the sheet holds its words and no more than the brief's", (r) => r.after?.copy === true && r.after?.cancelInvite === true && r.after?.done === true && r.after?.inviteLink === true && r.after?.words > 0 && r.after.words <= WORDS.shareAfter],
      ['the door still reads confirmed, its hash moved by the invite', (r) => r.door?.before?.confirmState === 'confirmed' && r.door?.after?.confirmState === 'confirmed' && r.door?.after?.state === 'listening' && typeof r.door?.before?.hash === 'string' && r.door.before.hash !== r.door.after?.hash && r.door.recordMoved === true],
      ['one invite, for P1, ending on a minute 24 hours after the press', (r) => Array.isArray(r.invites) && r.invites.length === 1 && r.invites[0].folder === r.folder && r.invites[0].end % 60_000 === 0 && r.invites[0].end - r.pressedAt > DAY_MS - 61_000 && r.invites[0].end - r.pressedAt <= DAY_MS + 1_000]
    ]
  },
  LK: {
    title: 'the link at the joiner, cold and warm: the join sheet, and nothing sent, started or written before Join',
    clauses: [
      ['the cold link, emitted before ready, fills the join sheet', (r) => r.cold?.emitted === true && r.cold.readyAtEmit === false && r.cold.prevented === true && r.cold.sheet?.project === true && r.cold.sheet?.from === true && r.cold.sheet?.youGet === true && r.cold.sheet?.claudeOnly === true],
      ['the warm link, emitted with the window up, fills the join sheet', (r) => r.warm?.emitted === true && r.warm.prevented === true && r.warm.sheet?.project === true && r.warm.sheet?.from === true && r.warm.sheet?.youGet === true && r.warm.sheet?.claudeOnly === true],
      ['nothing was sent before Join: no connection, no DNS question, no request', (r) => r.relayConns === 0 && r.dnsQuestions === 0 && r.net?.toDoor === 0 && r.net?.tsLookups === 0 && r.net?.requests === 0],
      ['no project and no session', (r) => r.cold?.projects === 0 && r.cold?.sessions === 0 && r.warm?.projectsSame === true && r.warm?.sessionsSame === true],
      ["nothing written under the profile but the log, and the log names no part of the link", (r) => r.cold?.sharedStore === false && r.warm?.storesSame === true && r.logLeaks === 0],
      ['the window was not focus-stolen', (r) => r.focusSteals === 0],
      ['Join is not the default: Return presses nothing', (r) => r.returnPress?.joinCalls === 0 && r.returnPress?.sheetOpen === true && r.returnPress?.relayConns === 0],
      ["the join sheet holds no more than the brief's words", (r) => r.warm?.sheet?.words > 0 && r.warm.sheet.words <= WORDS.join]
    ]
  },
  JN: {
    title: 'Join: one /pair allowed, the shared tab with his two Claude Code sessions, his notice, and D9 alone',
    clauses: [
      ['one /pair, answered allowed', (r) => r.pairs?.requests === 1 && J(r.pairs?.answers) === J(['allowed'])],
      ["the joiner's tab with no folder lists exactly P1's two Claude Code sessions", (r) => r.tab?.projects === 1 && r.tab?.machineShared === true && J(r.tab?.names) === J([NAMES.rec, NAMES.std].sort())],
      ['each shared session carries the machine badge', (r) => r.tab?.badges === 2],
      ['his notice names the Mac and the project, with Remove', (r) => r.notice?.matches === true && r.notice?.remove === true],
      ["his store moved by D9's one shape alone", (r) => every(r.shape, (x) => x === true) && Object.keys(r.shape).length === 5],
      ['the door still reads confirmed', (r) => r.door?.confirmState === 'confirmed' && r.door?.state === 'listening']
    ]
  },
  RD: {
    title: "five screens: every row of the joiner's terminal the owner's own capture-pane",
    clauses: [
      ["the recorder's preface, wide characters and colours, row for row", (r) => rowsEqual(r.screens?.rec?.joiner, r.screens?.rec?.owner)],
      ['and drawn in colour', (r) => r.colours?.owner === true && r.colours?.joiner === true],
      ['a page of its history scrolled back, row for row', (r) => r.scroll?.up >= r.scroll?.rows && r.scroll?.at >= 0 && r.scroll.at + r.scroll.rows <= r.scroll.history],
      ["the stand-in's prompt, row for row", (r) => rowsEqual(r.screens?.idle?.joiner, r.screens?.idle?.owner)],
      ["the stand-in's question, row for row", (r) => rowsEqual(r.screens?.ask?.joiner, r.screens?.ask?.owner)],
      ['a full-screen program, row for row', (r) => r.screens?.alt?.alternate === true && rowsEqual(r.screens?.alt?.joiner, r.screens?.alt?.owner)]
    ]
  },
  R0: {
    title: 'at Read, 100 keys, a ⌘V and a digit send nothing',
    clauses: [
      ['no write route reached his door', (r) => r.owner?.writes === 0],
      ['the joining Mac asked main for no write and sent no write request', (r) => every(r.joiner?.ipc, (n) => n === 0) && r.joiner?.writeRequests === 0],
      ['the key recorder read nothing', (r) => r.recorderBytes === 0],
      ["the strip says Read only, in §5's words", (r) => r.strip === stripRead(FROM)]
    ]
  },
  LV: {
    title: 'his raise, then the four writes land exactly, his header names who wrote, and outside the scope nothing',
    clauses: [
      ['his raise: the line he read says read and write, one Allow, still confirmed', (r) => r.raise?.linesReadWrite === true && r.raise?.allowed === true && r.raise?.confirmState === 'confirmed'],
      ['the strip says Read and write', (r) => r.strip === STRIP_RW],
      ["keys land as their bytes in the key recorder's log", (r) => r.keys?.landed === true],
      ['a paste lands bracketed in it', (r) => r.paste?.bracketed === true],
      ["say lands once at the stand-in's empty prompt", (r) => r.say?.submits === 1 && r.say?.text === true],
      ['a digit on its question is choose, pressed once, and no key', (r) => r.choose?.commits === 1 && r.choose?.chooseCalls === 1 && r.choose?.keysCalls === 0],
      ['his header names the Mac and the minute', (r) => r.header?.matches === true],
      ["outside the scope each write is answered as an id nobody has, and nothing reads it", (r) => Array.isArray(r.outside) && r.outside.length === 3 * LEVEL_WRITES.length && r.outside.every((o) => o.same === true) && r.outsideBytes === 0 && r.shellPane === true]
    ]
  },
  LW: {
    title: 'lowered while the joining Mac types: the next write refused, nothing after it, the strip Read only',
    clauses: [
      ['the first write after the lowering is refused', (r) => r.firstAfter?.refused === true],
      ['nothing typed after the lowering reaches the key recorder', (r) => r.bytesAfter === 0],
      ['the strip reads Read only', (r) => r.strip === stripRead(FROM)]
    ]
  },
  J2: {
    title: 'a second joiner with the same link: refused as a forged link is, and nothing moved',
    clauses: [
      ["the control: this file's client joins a fresh link of its own and reads", (r) => r.control?.allowed === true && r.control?.certKey === true && r.control?.read === 200 && r.control?.removed === true],
      ['the used link is refused', (r) => isStatus(r.same?.status) && !String(r.same?.body ?? '').includes('"allowed"')],
      ['refused byte for byte as a forged link is', (r) => r.same?.status === r.forged?.status && r.same?.body === r.forged?.body],
      ['nothing moved on his Mac', (r) => typeof r.before?.record === 'string' && r.before.record === r.after?.record && r.before.store === r.after?.store && r.before.macs === r.after?.macs]
    ]
  },
  CX: {
    title: "a cancelled link and an expired one: each refused at the door, the record back to the byte",
    clauses: [
      ['each Share was recorded (the record moved)', (r) => r.second?.recordBefore !== r.second?.recordShared && r.third?.recordBefore !== r.third?.recordShared],
      ['a cancelled link is refused at the door', (r) => r.second?.cancel === 'cancelled' && isStatus(r.second?.presented?.status) && !String(r.second.presented.body ?? '').includes('"allowed"')],
      ['after Cancel the record file is byte for byte the one before that Share', (r) => typeof r.second?.recordBefore === 'string' && r.second.recordAfter === r.second.recordBefore],
      ['a link whose 24 hours passed is refused at the door', (r) => r.third?.clockMoved === true && isStatus(r.third?.presented?.status) && !String(r.third.presented.body ?? '').includes('"allowed"')],
      ['after the expiry the record file is byte for byte the one before that Share', (r) => typeof r.third?.recordBefore === 'string' && r.third.recordAfter === r.third.recordBefore],
      ['no invite is left open and the clock is his again', (r) => r.invitesAfter === 0 && r.clockRestored === true]
    ]
  },
  RM: {
    title: "Remove from his notice: the joining Mac's reads cut, its strip says so, his door still confirmed",
    clauses: [
      ["the notice's Remove was pressed and the Mac left his list", (r) => r.clicked === true && r.macsAfter === 0],
      ["the joining Mac's held reads were cut", (r) => r.heldCut === true],
      ['its strip says the Mac is not answering', (r) => r.strip === stripGone(FROM)],
      ['his door still reads confirmed, and the phone still reads', (r) => r.door?.confirmState === 'confirmed' && r.door?.state === 'listening' && r.phoneRead === 200]
    ]
  },
  PH: {
    title: "the phone throughout: at every point its answers H0's but the clock",
    clauses: [
      ["every point's reads equal H0's but the named clock fields", (r) => Array.isArray(r.points) && r.points.length >= 4 && r.points.every((p) => readsLikeParent(p.reads, r.h0))],
      ['no answer to the phone carries a level', (r) => r.points.every((p) => Object.values(p.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level')))]
    ]
  },
  SEC: {
    title: "every secret this run minted: only in its own confirmShare answer and, while open, his sealed store",
    clauses: [
      ['no file under either profile or HOME holds one, in any form', (r) => r.files?.hits?.length === 0],
      ['no process of the run carries one in its arguments or environment', (r) => r.ps?.hits === 0],
      ["only each Share's own confirmShare answer carries its link", (r) => r.ipc?.joiner?.hits === 0 && r.ipc?.owner?.outside === 0 && r.ipc?.owner?.confirmHits === r.secrets && r.ipc?.owner?.confirmCalls === r.secrets],
      ["his sealed store held the first until the join and not after", (r) => r.store?.beforeJoin === true && r.store?.afterJoin === false],
      ["the joining Mac's sealed store never held it", (r) => r.joinerStore?.read === true && r.joinerStore?.opened === true && r.joinerStore?.holds === false]
    ]
  },
  RUN: {
    title: "the run's hygiene",
    clauses: [
      ['the stand-ins resolved and no hidden agent did', (r) => r.resolved === true && r.hiddenUnresolved === true],
      ['every launch held its agents to the stand-ins', (r) => r.agentsHeld.length >= 3 && r.agentsHeld.every((x) => x === true)],
      ['no real Tailscale, nothing forbidden, the stand-ins preflighted', (r) => r.tailscalePreflights.length > 0 && r.tailscalePreflights.every((x) => x === true) && r.dnsPreflights.length > 0 && r.dnsPreflights.every((x) => x === true) && r.realTailscale === 0 && r.forbidden === 0],
      ["every manifest program is the run's", (r) => r.manifest?.outside?.length === 0],
      ['everything this run started ended', (r) => r.standinLeft === 0 && r.agentsLeft === 0 && r.runLeft === 0 && r.electronsLeft === 0],
      ['both scratch sockets are gone', (r) => r.socketsGone === true],
      ['his census read no change across the launches that name a socket', (r) => Array.isArray(r.census) && r.census.length === 2 && r.census.every((c) => c === 'no change')],
      ['his shell history did not move', (r) => ['unmoved', 'his terminal'].includes(historyHeld(r.history))],
      ['no tortie: registration: no protocol client call in either main and none in this run', (r) => r.protocolCalls === 0 && r.spawnLeaks === 0]
    ]
  }
};

/** An object holding exactly `keys`, no more and no fewer. */
const holdsExactly = (o, keys) => o !== null && typeof o === 'object' && !Array.isArray(o) && J(Object.keys(o).sort()) === J([...keys].sort());
/**
 * A presentation that REACHED his door: a status the door wrote, or a socket the door took through TLS and
 * then cut (status 0 with `handshook`: the door refuses a socket with no certificate after the handshake,
 * door/listener.ts `no-certificate`). A path that never handshook (a relay down, a door gone) or a door that
 * showed another key reached nothing, so its 0 is no refusal (the probe review: `isStatus(0)` read as one).
 */
const answered = (a) => (Number.isInteger(a?.status) && a.status > 0) || (a?.status === 0 && a?.handshook === true && typeof a?.error === 'string' && !/pinned/.test(a.error));
/** The four roots the secret search walks: both profiles and both HOMEs. */
export const SEARCH_ROOTS = 4;

/**
 * When an arm's reading cannot be graded: what is missing, or null.
 *
 * THE PROBE REVIEW (before any verifier read a run of this file) added the
 * LIVENESS readings each zero rests on, so a recorder that recorded nothing is
 * UNREADABLE and never a pass: the parent is the parent (PA, H0: its window
 * has no sharing bridge); his confirmShare counter counted the press itself
 * (SH); the joining Mac's preload recorded its own control lookup, connection
 * and request (LK) and, at R0, its own /pair and a read asked of it (R0); the
 * owner's rows were tmux's own capture (RD, `via`); the door offered a message
 * before the pane was held to drawing its line (LV); a presentation came back
 * over HTTP (J2, CX); the file search found its control in each of the four
 * roots and `ps -E` showed the run's own control variable (SEC); tmux answered
 * about the sockets and both mains' recorders were read (RUN).
 */
export const UNREADABLE_WHEN = {
  PA: (r) => (!worldWhole(r.ids) ? 'a session of the world is missing' : r.sharingBridge !== false ? 'this launch drew the sharing bridge (or was never asked), so it is not the parent' : r.screen?.capture === null || r.screen?.capture === undefined ? "this file's own capture-pane of the shell was not read" : r.keys?.capture === null ? "the shell's pane was not read after the keys write" : null),
  H0: (r) =>
    r.parent === null || r.parent === undefined || r.parent.reads === undefined
      ? "PA's answers were never recorded, so there is nothing to compare with"
      : r.parent.sharingBridge !== false
        ? 'the launch recorded as the parent drew the sharing bridge (or was never asked), so it is not the parent and equal would say nothing'
        : !holdsExactly(r.parent.reads, READ_KEYS)
          ? "the parent's reads are not the five this run asks, so there is nothing whole to compare with"
          : !holdsExactly(r.parent.unknown, UNKNOWN_ENTRIES.map(([k]) => k))
            ? "the parent's answers for an id nobody has were not all recorded"
            : typeof r.parent.keys?.body !== 'string' || typeof r.parent.keys?.write !== 'string'
              ? "the parent's keys answer was not recorded"
              : r.screen?.capture === null || r.screen?.capture === undefined
                ? "this file's own capture-pane of the shell was not read"
                : r.atLaunch === null || r.atLaunch === undefined
                  ? 'the status was never read at launch'
                  : null,
  SH: (r) => (r.link === null || r.link === undefined ? 'no link was read from the sheet' : !Array.isArray(r.invites) ? "sharing:status was never read" : r.door?.after === null || r.door?.after === undefined ? 'the door was not read after the press' : r.confirmCounterLive !== true ? "his confirmShare counter did not count the press that made the link, so its 0 after Return says nothing" : null),
  LK: (r) => (r.net === null || r.net === undefined ? "the joining Mac's preload recorded nothing, so what main sent is not known" : r.hooksLive !== true ? "the joining Mac's preload did not record its own control lookup, connection and request, so its zeros say nothing" : !isStatus(r.relayConns) ? "the relay's count was not read" : r.cold === null || r.cold === undefined ? 'the cold arrival was not read' : null),
  JN: (r) => (r.pairs === null || r.pairs === undefined ? "his request counters were not installed, so the /pair count is not known" : r.shape === null || r.shape === undefined ? 'his store was not read before and after' : null),
  RD: (r) =>
    r.screens === null || r.screens === undefined
      ? "the joining Mac's terminal was never found"
      : !holdsExactly(r.screens, ['rec', 'idle', 'ask', 'alt'])
        ? 'not every screen of the four was read'
        : !Object.values(r.screens).every((s) => Array.isArray(s?.owner))
          ? "this file's own capture-pane was not read for every screen"
          : !Object.values(r.screens).every((s) => s?.via === 'capture-pane')
            ? "a screen's owner rows were not tmux's own capture-pane of the owner's pane, so equal says nothing"
            : r.scroll === null || r.scroll === undefined
              ? "the joining Mac's rows were never read while it scrolled"
              : r.scroll.via !== 'capture-pane' || !(r.scroll.history > 0)
                ? "the owner's history was not read by tmux's own capture-pane, so where the page sits is not known"
                : null,
  R0: (r) => (r.focused !== true ? 'the keys could not be sent to the read pane (its terminal never took the focus)' : r.owner?.live !== true ? "his request counter counted nothing, so its 0 says nothing" : r.joiner?.httpLive !== true ? "the joining Mac's preload recorded none of its own requests, not even its /pair, so its 0 write requests say nothing" : r.joiner?.ipcLive !== true ? "the joining Mac's invoke recorder did not count a read asked of it, so its 0 write calls say nothing" : r.recorderBytes === null || r.recorderBytes === undefined ? "the key recorder's log was not read" : null),
  LV: (r) => (r.raise === null || r.raise === undefined ? 'the raise was never asked' : r.keys === null || r.keys === undefined ? "the key recorder's log was not read" : r.say?.offered !== true ? "the door was never seen offering a message at the stand-in's prompt, so whether the pane drew its line says nothing" : r.choose?.offered === false ? 'the door never offered the question, so its press could not be sent' : null),
  LW: (r) => (!(r.landedBefore > 0) ? 'no key landed before the lowering, so a refusal after it says nothing' : r.firstAfter === null || r.firstAfter === undefined ? 'no write was sent after the lowering' : null),
  J2: (r) => (r.same === null || r.same === undefined || r.forged === null || r.forged === undefined ? 'a presentation was never answered' : !answered(r.same) || !answered(r.forged) ? 'a presentation never reached his door (no HTTP answer and no handshake), so a refusal cannot be told from a path that broke' : r.before === null || r.before === undefined ? 'his record was not read before' : null),
  CX: (r) => (r.second === null || r.second === undefined || r.third === null || r.third === undefined ? 'a Share was never made' : !answered(r.second.presented) || !answered(r.third.presented) ? 'a presentation never reached his door (no HTTP answer and no handshake), so a refusal cannot be told from a path that broke' : null),
  RM: (r) => (r.strip === null || r.strip === undefined ? "the joining Mac's strip was never read" : null),
  PH: (r) => (r.h0 === null || r.h0 === undefined ? "H0's reads were never recorded" : !Array.isArray(r.points) || r.points.length < 4 ? 'fewer than four points were read' : null),
  SEC: (r) =>
    r.files?.roots !== SEARCH_ROOTS || r.files?.controls !== SEARCH_ROOTS
      ? `the file search found its planted control in ${String(r.files?.controls ?? 0)} of ${String(SEARCH_ROOTS)} roots, so it did not look everywhere it claims`
      : r.files?.skipped !== 0
        ? `the file search could not read ${String(r.files?.skipped ?? 'some')} file(s), so a secret in them would not be seen`
        : !(r.ps?.processes > 0) || !(r.ps?.controls > 0)
          ? "`ps -E` showed no process of the run carrying the run's own control variable, so a secret in an environment would not be seen"
          : r.ipc?.owner?.whole !== true || r.ipc?.joiner?.whole !== true
            ? 'an invoke answer went unrecorded (over the cap or never installed)'
            : !(r.secrets > 0)
              ? 'no secret was minted'
              : null,
  RUN: (r) => (r.manifest?.read !== true ? `the manifest could not be read after the app was gone (${String(r.manifest?.why ?? 'no reading')})` : typeof r.history?.before !== 'string' || typeof r.history?.after !== 'string' || r.history.before.split('|').includes('none') || r.history.after.split('|').includes('none') ? `his shell history could not be read (${J(r.history ?? null)})` : historyHeld(r.history) === 'unread' ? 'his shell history moved and was not read again after the quiet wait' : !Array.isArray(r.census) ? 'the launches that name a socket never ran, so the census was not read' : r.socketsRead !== true ? 'tmux was not reached to ask whether the scratch servers are gone' : r.protocolRead !== true ? "a main's recorder was never read, so its count of protocol calls says nothing" : null)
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

export const GRADER_FIXTURES = join(ROOT, 'build', 'p378', 'fixtures', 'graders.json');
/** The probe review's recorded readings and the cases written over them (the fourth app run's own readings). */
export const REVIEW_FIXTURES = join(ROOT, 'build', 'p378', 'fixtures', 'review.json');
export const PARENT_PHONE = join(ROOT, 'build', 'p378', 'fixtures', 'parent-phone.json');
export const PARENT_PHONE_SHA = '8fbea9fd9b84ed5c84f3a23b77bdeb54367a5cb26d7cc03e8277f8bc327b5888';

/** A dotted path into a reading: its parent and the last key (a number for an array index). */
function at(obj, path) {
  const keys = String(path).split('.');
  let o = obj;
  for (const k of keys.slice(0, -1)) o = o[/^\d+$/.test(k) ? Number(k) : k];
  const last = keys[keys.length - 1];
  return { o, k: /^\d+$/.test(last) ? Number(last) : last };
}
/** Apply a broken fixture's ops to a copy of the honest reading: `set`, `push`, `delete`. */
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
    } else if (op.copy !== undefined && op.to !== undefined) {
      // The probe review's recorded cases: one part of the reading copied over another (a parent's reads
      // that are HEAD's own; a point read again).
      const from = at(reading, op.copy);
      const { o, k } = at(reading, op.to);
      o[k] = structuredClone(from.o[from.k]);
    } else throw new Error(`an op this reader does not know: ${J(op)}`);
  }
  return reading;
}
/** `$PA.reads`, `$PA.unknown` and `$H0.reads` placeholders resolved against the honest readings. */
function resolveRefs(reading, honest) {
  const walk = (v) => {
    if (v === '$PA.reads') return structuredClone(honest.PA.reads);
    if (v === '$PA.unknown') return structuredClone(honest.PA.unknown);
    if (v === '$H0.reads') return structuredClone(honest.H0.reads);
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
  let recordedCases = 0;
  if (fixtures !== null) {
    const honest = {};
    for (const [id, v] of Object.entries(fixtures.honest ?? {})) honest[id] = v;
    for (const id of ['PA', 'H0', ...Object.keys(honest).filter((x) => x !== 'PA' && x !== 'H0')]) if (honest[id] !== undefined) honest[id] = resolveRefs(honest[id], honest);
    const broken = Array.isArray(fixtures.broken) ? fixtures.broken : [];
    say(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    say(J(Object.keys(honest).sort()) === J(Object.keys(GRADERS).sort()), `one honest reading per grader (${J(Object.keys(honest))})`);
    for (const id of Object.keys(GRADERS)) {
      const v = verdictOf(id, structuredClone(honest[id]));
      say(v.state === 'pass', `${id}'s honest reading passes${v.state === 'pass' ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
    }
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
        v = verdictOf(c.arm, applyOps(structuredClone(honest[c.arm]), resolveRefs(c.ops ?? [], honest)));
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
    for (const [id, g] of Object.entries(GRADERS)) {
      for (const [name] of g.clauses) {
        clauses += 1;
        say(sole.get(id).has(name), `${id}: "${name}" goes red on a broken reading of its own`);
      }
    }
    for (const id of Object.keys(UNREADABLE_WHEN)) say(unreadableSeen.has(id), `${id}: a reading missing what its clauses need reads UNREADABLE, never a pass or a failure`);
  }
  // THE PROBE REVIEW'S RECORDED READINGS (build/p378/fixtures/review.json): the integrator's fourth app run
  // of 2026-12-02, verbatim but for made-up paths, and the cases written over it, each graded here.
  {
    let review = null;
    try {
      review = JSON.parse(readFileSync(REVIEW_FIXTURES, 'utf8'));
    } catch (err) {
      say(false, `${REVIEW_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
    }
    if (review !== null) {
      const list = Array.isArray(review.list) ? review.list : [];
      recordedCases = list.length;
      say(list.length === review.cases && list.length > 0, `the recorded cases are ${String(list.length)}, as their own count says (${String(review.cases)})`);
      say(J(Object.keys(review.recorded ?? {}).sort()) === J(Object.keys(GRADERS).sort()), 'the recorded run holds one reading per grader');
      const seen = new Map(Object.keys(GRADERS).map((id) => [id, new Set()]));
      for (const c of list) {
        if (GRADERS[c.arm] === undefined || review.recorded?.[c.arm] === undefined) {
          say(false, `the recorded case "${String(c.name)}" names ${J(c.arm)}, which is no arm with a recorded reading`);
          continue;
        }
        const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
        if (unknown.length > 0) {
          say(false, `${c.arm} (recorded) "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
          continue;
        }
        let v;
        try {
          v = verdictOf(c.arm, applyOps(structuredClone(review.recorded[c.arm]), c.ops ?? []));
        } catch (err) {
          say(false, `${c.arm} (recorded) "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
          continue;
        }
        const want = J([...(c.mustFail ?? [])].sort());
        const got = J([...v.failed].sort());
        const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
        say(right, `${c.arm} (recorded) answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
        if (right) seen.get(c.arm).add(c.expect);
      }
      for (const [id, states] of seen) say(states.has('pass') && (states.has('fail') || states.has('unreadable')), `${id} (recorded): a whole reading of the run passes, and a broken one does not`);
    }
  }
  // The recording row P1 is held to.
  {
    let text = null;
    try {
      text = readFileSync(PARENT_PHONE);
    } catch {
      text = null;
    }
    say(text !== null && sha(text) === PARENT_PHONE_SHA, `${PARENT_PHONE.slice(ROOT.length + 1)} is the spec step's stable recording, sha256 ${PARENT_PHONE_SHA.slice(0, 8)}… (${text === null ? 'missing' : sha(text).slice(0, 8)})`);
  }
  // This file's own readings.
  {
    const end = new Date(2026, 11, 3, 16, 2, 0, 0).getTime();
    say(shareLineOf('p1', '/Users/someone/p1', end) === 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).', "shareLineOf reads D3's line: the local day from the English table, 24-hour, the name and the folder");
    say(wordsOf(shareLineOf('p1', '/Users/someone/p1', end)) === 19 && wordsOf('  Share  p1 \n') === 2, 'wordsOf counts runs of non-space');
    say(stripRead('mac') === 'Read only. mac has not let this Mac write.' && stripGone('mac') === 'mac is not answering.' && noticeOf('A Mac', 'p1') === 'A Mac joined p1.' && wordsOf(stripRead('mac')) === 9, "§5's strips and notice, as the spec writes them (the Read only strip is nine words, the brief's ceiling)");
    const dk = createPublicKey({ key: Buffer.from('302a300506032b6570032100' + '11'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    let dx = null;
    try {
      dx = createPublicKey({ key: Buffer.from('302a300506032b656e032100' + '22'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    } catch {
      dx = null;
    }
    const h = Buffer.from('mac.tail00000.ts.net').toString('base64url');
    const link = `tortie://join?v=3&h=${h}&p=10000&fp=${'A'.repeat(43)}&dk=${dk}&dx=${String(dx)}&ps=${'B'.repeat(22)}&n=${Buffer.from('p1').toString('base64url')}&e=1796212800000`;
    const read = joinLinkOf(link);
    say(read.ok && read.host === 'mac.tail00000.ts.net' && read.from === 'mac' && read.name === 'p1' && read.port === 10000 && read.end === 1796212800000, `joinLinkOf reads D18's grammar (${read.why})`);
    say(!joinLinkOf(link.replace('&n=', '&x=')).ok && !joinLinkOf(link.replace('p=10000', 'p=443')).ok && !joinLinkOf(link.replace('v=3&h=', 'h=')).ok && !joinLinkOf(`${link}&e=1`).ok && !joinLinkOf(link.replace(h, Buffer.from('mac.example.com').toString('base64url'))).ok, 'joinLinkOf refuses an unknown key, port 443, a missing key, a repeated key and a host outside ts.net');
    const f = secretForms('AAECAwQFBgcICQoLDA0ODw');
    say(holdsSecret(Buffer.concat([Buffer.from('x'), Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex')]), [f]) && holdsSecret('…000102030405060708090A0B0C0D0E0F…', [f]) && holdsSecret('AAECAwQFBgcICQoLDA0ODw==', [f]) && !holdsSecret('AAECAwQFBgcICQoLDA0ODx', [f]), 'holdsSecret finds raw bytes, hex in either case and base64, and not a near miss');
    say(rowsEqual(['a  ', 'b', '', ''], ['a', 'b']) && !rowsEqual(['a'], ['b']) && !rowsEqual([], []) && windowAt(['x', 'a', 'b', 'c'], ['a ', 'b']) === 1 && windowAt(['a'], ['z']) === -1, 'rowsEqual and windowAt compare trimmed rows, and an empty screen is never equal');
    const bundle = ['    if (!deps2.routeServed(request.route)) return refuse2("route");', '  x();', '      return { status: 200, body: pairBody(answer3) };'].join('\n');
    const a = counterAnchors(bundle);
    say(a.req.length === 1 && a.req[0].line === 0 && a.req[0].column === 4 && a.req[0].name === 'request' && a.pair.length === 1 && a.pair[0].line === 2 && a.pair[0].column === 6 && a.pair[0].name === 'answer3', "counterAnchors finds the served-route ask and /pair's answer by text, with the bundle's own names");
    const before = { phones: [{ id: 'p', sha: 's1' }], scopedPhones: [], invites: [{ id: 'i1', project: '/p1', name: 'p1', level: 'read', routes: ['blocked'], agent: 'claude', end: 5 }], rest: 'r1' };
    const after = { phones: [{ id: 'p', sha: 's1' }], scopedPhones: [{ id: 'm', sha: 's2', pushToken: '', pushEnvironment: '', scope: { project: '/p1', level: 'read', agent: 'claude', routes: ['blocked'], invite: 'i1' } }], invites: [], rest: 'r1' };
    const okShape = fulfilShapeOf(before, after, { end: 5, folder: '/p1' });
    say(Object.values(okShape).every((x) => x === true), `fulfilShapeOf accepts D9's one shape (${J(okShape)})`);
    const wide = structuredClone(after);
    wide.scopedPhones[0].scope.level = 'read-write';
    const kept = structuredClone(after);
    kept.invites = before.invites;
    say(fulfilShapeOf(before, wide, { end: 5, folder: '/p1' }).scopeOk === false && fulfilShapeOf(before, kept, { end: 5, folder: '/p1' }).inviteGone === false, 'fulfilShapeOf refuses a join at read and write and one that keeps the invite');
    // The probe review: the rest of his store (the switch, alerts, routes, identity) moved by a join, or never read.
    const moved = structuredClone(after);
    moved.rest = 'r2';
    const unread = structuredClone(before);
    delete unread.rest;
    say(fulfilShapeOf(before, moved, { end: 5, folder: '/p1' }).othersEqual === false && fulfilShapeOf(unread, after, { end: 5, folder: '/p1' }).othersEqual === false, 'fulfilShapeOf refuses a join that moved another key of his store, and a store whose other keys were never read');
    // The probe review: the lists the clock orders compare as sets, every other list and every field as written.
    const ans = (o, extra) => J({ ...o, ...extra });
    const r1 = { sessionId: 'b', name: 'x', ageText: 'now' };
    const r2 = { sessionId: 'a', name: 'y', ageText: '1m' };
    say(
      sameButClock(ans({ others: [r1, r2], at: 1 }), ans({ others: [r2, r1], at: 2 })) &&
        sameButClock(ans({ asked: { sort: 'recent' }, rows: [r1, r2] }), ans({ asked: { sort: 'recent' }, rows: [r2, r1] })) &&
        !sameButClock(ans({ asked: { sort: 'name' }, rows: [r1, r2] }), ans({ asked: { sort: 'name' }, rows: [r2, r1] })) &&
        !sameButClock(ans({ others: [r1, r2] }), ans({ others: [r2, { ...r1, name: 'z' }] })) &&
        !sameButClock(ans({ others: [r1, r2] }), ans({ others: [r2] })) &&
        !sameButClock(ans({ groups: [{ id: 'g1' }, { id: 'g2' }], rows: [r1] }), ans({ groups: [{ id: 'g2' }, { id: 'g1' }], rows: [r1] })),
      "sameButClock compares the clock-ordered lists (blocked's, and sessions sorted by recent) as sets, and keeps every field, every other order and a row gone or added"
    );
    say(historyHeld({ before: 'a', after: 'a', quiet: null }) === 'unmoved' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'c' } }) === 'his terminal' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'b' } }) === 'held' && historyHeld({ before: 'a', after: 'b', quiet: null }) === 'unread', 'historyHeld: unmoved, his terminal, held and unread');
    const sealedA = sealShare('AAECAwQFBgcICQoLDA0ODw', controlKeysFor('x'));
    const outer = JSON.parse(sealedA.toString('utf8'));
    say(J(Object.keys(outer)) === J(['ct', 'ek', 'iv', 'sig', 'tag']), "sealShare writes the presentation's five keys in order (this file's third reading, under the share infos)");
  }
  process.stdout.write(failures === 0 ? `[p378] grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own; ${String(recordedCases)} cases over the fourth app run's recorded readings, each answered as written.\n` : `[p378] grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

// ---------------------------------------------------------------------------
// THIS FILE'S OWN SECOND JOINER (J2, CX): a presentation sealed under the
// share infos, written here from D7 and the phone's wire format, never through
// the app's own helpers; its keys, binding and signed reads are
// build/p316/node-phone.mjs's, which reads the phone's half independently.
// ---------------------------------------------------------------------------

/** A client's three keys, made here so the self-test needs no import of node-phone. */
export function controlKeysFor(label) {
  return { label, signing: generateKeyPairSync('ed25519'), exchange: generateKeyPairSync('x25519'), client: generateKeyPairSync('ec', { namedCurve: 'prime256v1' }) };
}
/** node-phone's phone as the keys sealShare reads (its public keys parsed back, its signing key as it is). */
export function keysOfPhone(phone) {
  const pub = (b64u) => createPublicKey({ key: Buffer.from(b64u, 'base64url'), format: 'der', type: 'spki' });
  return { label: phone.label, signing: { publicKey: pub(phone.signingKey), privateKey: phone.signPrivate }, exchange: { publicKey: pub(phone.exchangeKey) }, client: { publicKey: pub(phone.clientKey) } };
}
/** The presentation, sealed and signed: the inner JSON sorted, sealed under SHARE_PAIR_INFO, the proof over SHARE_CHALLENGE_INFO's challenge. */
export function sealShare(psB64u, keys, { challengeInfo = SHARE_CHALLENGE_INFO, pairInfo = SHARE_PAIR_INFO, label } = {}) {
  const secret = Buffer.from(String(psB64u), 'base64url');
  const b64u = (b) => Buffer.from(b).toString('base64url');
  const ek = b64u(keys.signing.publicKey.export({ type: 'spki', format: 'der' }));
  const xk = b64u(keys.exchange.publicKey.export({ type: 'spki', format: 'der' }));
  const ck = b64u(keys.client.publicKey.export({ type: 'spki', format: 'der' }));
  const inner = { ck, ek, label: label ?? keys.label, xk };
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), pairInfo, 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([cipher.update(Buffer.from(J(inner), 'utf8')), cipher.final()]);
  const tag = cipher.getAuthTag();
  const challenge = b64u(Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), challengeInfo, 32)));
  const proof = [PRESENT_ALGORITHM, challenge, b64u(iv), b64u(ct), b64u(tag)].join('\n');
  const sig = b64u(signWith(null, Buffer.from(proof, 'utf8'), keys.signing.privateKey));
  return Buffer.from(J({ ct: b64u(ct), ek, iv: b64u(iv), sig, tag: b64u(tag) }), 'utf8');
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
  'src/main/pocket/invites.ts',
  'src/main/pocket/device-scope.ts',
  'src/main/pocket/device-routes.ts',
  'src/main/pocket/server.ts',
  'src/main/pocket/writes.ts',
  'src/main/pocket/ipc.ts',
  'src/main/sharing/client.ts',
  'src/main/sharing/link.ts',
  'src/main/sharing/arrival.ts',
  'src/main/index.ts',
  'src/renderer/sharing/SharedPane.tsx',
  'src/renderer/sharing/ShareSheet.tsx',
  'src/renderer/sharing/JoinSheet.tsx'
];
const PARENT = (process.env['P378_PARENT_CHECKOUT'] ?? '').trim();

/** The bundle files HEAD's main is made of, for the counters' anchors. */
function bundleFiles(checkout) {
  const dir = join(checkout, 'out', 'main');
  const out = [];
  try {
    if (existsSync(join(dir, 'index.js'))) out.push(join(dir, 'index.js'));
    for (const f of readdirSync(join(dir, 'chunks'))) if (f.endsWith('.js')) out.push(join(dir, 'chunks', f));
  } catch {
    /* no chunks folder */
  }
  return out;
}
/** The counters' anchors in a checkout's bundle: `{ ok, file, req, pair, why }`. */
export function anchorsIn(checkout) {
  const hits = [];
  for (const file of bundleFiles(checkout)) {
    let text = '';
    try {
      text = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    const a = counterAnchors(text);
    if (a.req.length > 0 || a.pair.length > 0) hits.push({ file, ...a });
  }
  const req = hits.flatMap((h) => h.req.map((x) => ({ ...x, file: h.file })));
  const pair = hits.flatMap((h) => h.pair.map((x) => ({ ...x, file: h.file })));
  if (req.length !== 1 || pair.length !== 1) return { ok: false, why: `the anchors were found ${String(req.length)} and ${String(pair.length)} times, not once each` };
  return { ok: true, req: req[0], pair: pair[0], why: '' };
}

function preflightProblems() {
  const p = [];
  if (PARENT === '') p.push(`P378_PARENT_CHECKOUT is not set. PA needs the parent (${SNAPSHOT}, built): HEAD must open a profile the parent paired`);
  else if (!existsSync(join(resolve(PARENT), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT)}/out/main/index.js is missing: build the parent checkout first`);
  const bundle = join(ROOT, 'out', 'main', 'index.js');
  if (!existsSync(bundle)) p.push(`${bundle} is missing: npm run build first`);
  else {
    const newer = SOURCES.filter((s) => existsSync(join(ROOT, s)) && statSync(join(ROOT, s)).mtimeMs > statSync(bundle).mtimeMs);
    if (newer.length > 0) p.push(`out/ is older than ${newer.join(', ')}: build first`);
    const a = anchorsIn(ROOT);
    if (!a.ok) p.push(`the owner's request counters have no place in HEAD's bundle: ${a.why}`);
  }
  for (const f of ['build/p318/stand-in.mjs', 'build/p337/key-recorder.mjs', 'build/p316/node-phone.mjs', 'build/p378/fixtures/parent-phone.json']) if (!existsSync(join(ROOT, f))) p.push(`${f} is missing`);
  if (!existsSync(join(ROOT, 'node_modules', 'electron', 'dist', 'Electron.app'))) p.push('node_modules/electron/dist/Electron.app is missing');
  if (!existsSync('/usr/bin/sqlite3')) p.push("/usr/bin/sqlite3 is missing, which reads the manifest's own copy");
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`[p378] REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`[p378] preflight PASS: the parent ${resolve(PARENT)} is built, out/ is current with both counters' anchors, the stand-ins and the recording are here\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------

const { cdpEval, wsConnect } = await import('../cdp-client.mjs');
const { pickRendererTarget } = await import('../cdp-target.mjs');
const { AGENTS_LIST_EXPR, hiddenAgentBinaries, hiddenAgentsBesides, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict, writeHiddenAgents } = await import('../hidden-agents.mjs');
const phoneLib = await import('../p316/node-phone.mjs');
const { DEFAULT_SCENARIO, endStandinProcesses, makeStandin, preflightStandin, proxyV2Tcp4, watchForRealTailscale } = await import('../p330/tailscale-standin.mjs');
const { NAME_SERVERS_VAR, loopbackOnlyServers, makeDnsStandin } = await import('../p332/dns-standin.mjs');
const { STANDIN_PATH, hellos, readLog, readState, sendOps, writeWrappers } = await import('../p318/stand-in.mjs');
const { manifestSessions, within } = await import('../scratch-login.mjs');

const TAG = '[p378]';
const t0 = Date.now();
const load = () => loadavg().map((x) => x.toFixed(1)).join(' ');
const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
const refuse = (why) => {
  console.error(`${TAG} REFUSED. ${why}`);
  process.exit(2);
};
/** Every command this run starts itself, so RUN can say none of them registers a scheme. */
const spawnLog = [];
const run = (cmd, args, options = {}) => {
  spawnLog.push([cmd, ...args].join(' ').slice(0, 300));
  return spawnSync(cmd, args, { encoding: 'utf8', timeout: 30_000, maxBuffer: 64 * 1024 * 1024, ...options });
};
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
if (!/^gmux-p378-/.test(SOCKET)) refuse(`"${SOCKET}" is not a gmux-p378 harness socket. Run \`npm run probe:p378\`, which wraps this file in build/harness-socket.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOMEs and the profiles.');
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('; '));
}
const ANCHORS = anchorsIn(ROOT);
const KEEP = (process.env['P378_KEEP'] ?? '') === '1';
/**
 * SEC's controls (the probe review): a variable every launch of this run carries, which `ps -E` must show
 * in at least one process of the run, and a 16-byte control secret planted in a file in each of the four
 * roots the file search walks, which the search must find there by the same reader it finds a secret with.
 * Neither is a secret of the app's.
 */
const PS_CONTROL = `p378-ps-control-${randomBytes(12).toString('hex')}`;
const FILE_CONTROL = secretForms(randomBytes(16).toString('base64url'));
const ARMS = new Set(((process.env['P378_ARMS'] ?? '').trim() || 'SH,LK,JN,RD,R0,LV,LW,J2,CX,RM,PH,SEC').split(',').map((x) => x.trim()));
const on = (id) => ARMS.has(id);

// ---------------------------------------------------------------------------
// The scratch world
// ---------------------------------------------------------------------------

mkdirSync(join(HARNESS_DIR, 'p378'), { recursive: true });
const RUN = realpathSync(join(HARNESS_DIR, 'p378'));
const P1 = join(RUN, 'p1');
const P2 = join(RUN, 'p2');
const REC_DIR = join(P1, 'p378-rec');
const BIN = join(RUN, 'bin');
const NODE_BIN = join(RUN, 'nodebin');
const STANDIN_DIR = join(RUN, 'standin');
const PREFACE = join(RUN, 'preface.txt');
const PRELOAD = join(RUN, 'joiner-preload.cjs');
const COLD_LINK = join(RUN, 'cold-link.txt');
const CONTROL_FILE = 'p378-search-control.txt';
const OUT = (process.env['P378_OUT_DIR'] ?? '').trim() || join(ROOT, 'out', 'p378');
const LOGIN_PATH = `${BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const APP_PATH = `${BIN}:${NODE_BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const SYSTEM_DIRS = APP_PATH.split(':').filter((d) => d.startsWith('/') && !within(RUN, d));
const STAND_IN_IDS = Object.freeze(['claude', 'codex']);
const HIDDEN_IDS = hiddenAgentsBesides(STAND_IN_IDS);
const HIDDEN_BINS = hiddenAgentBinaries(HIDDEN_IDS);
const HIDDEN_PREFIX = 'p378';
/** Each copy: its profile, HOME, short TMPDIR and TMUX_TMPDIR, socket, stand-ins. */
function copyOf(role) {
  const short = mkdtempSync(`/private/var/tmp/p378${role[0]}-`);
  mkdirSync(join(short, 't'), { recursive: true });
  mkdirSync(join(short, 'x'), { recursive: true, mode: 0o700 });
  return {
    role,
    profile: join(RUN, `${role}-profile`),
    home: join(RUN, `${role}-home`),
    short,
    tmp: join(short, 't'),
    tmuxTmp: join(short, 'x'),
    socket: SOCKET.replace(/^gmux-p378-/, `gmux-p378${role[0]}-`),
    ts: null,
    dns: null
  };
}
const OWNER = copyOf('owner');
const JOINER = copyOf('joiner');
if (OWNER.profile.startsWith(JOINER.profile) || JOINER.profile.startsWith(OWNER.profile)) refuse('one profile path is a prefix of the other');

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
async function armSafely(id, body) {
  if (!on(id)) {
    report.arms.push({ id, ok: null, said: 'not run: P378_ARMS left it out' });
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
  const r = run('/bin/ps', ['-ww', '-ax', '-o', 'pid=,ppid=,command='], { timeout: 10_000 });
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
// The relays: the joining Macs' Funnel ingress, each from a source of its own
// ---------------------------------------------------------------------------

/** The owner's door's loopback port, from the stand-in's newest live funnel entry. */
const doorLocalPort = () => OWNER.ts?.readFunnel().at(-1)?.localPort ?? 0;
/** The phone's way in: the stand-in's own forwarder. */
const forwarderPort = () => OWNER.ts?.readFunnel().at(-1)?.forwarderPort ?? 0;
function makeRelay(source) {
  const conns = [];
  const sockets = new Set();
  const server = netServer((c) => {
    const rec = { at: Date.now(), up: 0, down: 0, closedAt: null, refused: false };
    conns.push(rec);
    sockets.add(c);
    const target = doorLocalPort();
    if (!(target > 0)) {
      rec.refused = true;
      c.destroy();
      return;
    }
    // The client's first bytes (its ClientHello) must wait for the door's
    // connection: a 'data' listener attached before the pipe put the socket in
    // flowing mode and the hello reached only the counter, so the door's
    // handshake timed out ("refused a connection at the door: handshake", the
    // first app run's JN). So the counters and the pipes go on together, once
    // the door has answered and the PROXY header is written (the integrator's).
    c.pause();
    const d = netConnect(target, '127.0.0.1', () => {
      d.write(proxyV2Tcp4(source, c.remotePort ?? 40_000, '100.64.0.7', target));
      c.on('data', (b) => {
        rec.up += b.length;
      });
      d.on('data', (b) => {
        rec.down += b.length;
      });
      c.pipe(d);
      d.pipe(c);
    });
    sockets.add(d);
    const end = () => {
      rec.closedAt ??= Date.now();
      c.destroy();
      d.destroy();
      sockets.delete(c);
      sockets.delete(d);
    };
    c.on('error', end);
    d.on('error', end);
    c.on('close', end);
    d.on('close', end);
  });
  return {
    conns,
    port: 0,
    open: () => conns.filter((x) => x.closedAt === null && !x.refused),
    listen() {
      return new Promise((r) => server.listen(0, '127.0.0.1', () => r((this.port = server.address().port))));
    },
    close() {
      for (const s of sockets) s.destroy();
      return new Promise((r) => server.close(() => r()));
    }
  };
}
const joinerRelay = makeRelay(JOINER_SOURCE);
const secondRelay = makeRelay(SECOND_SOURCE);

// ---------------------------------------------------------------------------
// The joining Mac's preload, written at run time (see the header)
// ---------------------------------------------------------------------------

const PRELOAD_TEXT = String.raw`'use strict';
// probe:p378's joiner preload (build/p378/probe-p378.mjs). Not Tortie: loaded into the JOINING copy's main by
// NODE_OPTIONS before main's own code, it records what main does and emits this run's cold link. It changes
// nothing Tortie decides; it replaces only the protocol-client calls (never run for real) and the clipboard.
if (process.type === 'browser') {
  const rec = (globalThis.__p378j = { t0: Date.now(), focus: [], dns: [], net: [], http: [], protocol: [], clip: [], errors: [], cold: null, ipc: { counts: {}, answers: [], writes: [], bytes: 0, over: false } });
  const now = () => Date.now();
  // A --require preload cannot require('electron') on its first turn (probe:p359's and probe:p362's note; the
  // first app run of this probe read "Cannot find module 'electron'"). So the electron half below is installed
  // the moment main's own bundle first requires electron (Module.prototype.require wrapped at once, before the
  // bundle runs), and from setImmediate if that never came; the node half (dns, net, http) needs no electron.
  let installed = false;
  const Module = require('node:module');
  const require0 = Module.prototype.require;
  Module.prototype.require = function (id) {
    const m = require0.apply(this, arguments);
    if (!installed && id === 'electron') install(m);
    return m;
  };
  setImmediate(() => {
    if (installed) return;
    try { install(require('electron')); } catch (e) { rec.errors.push('electron never reached the preload: ' + String(e && e.message || e)); }
  });
  function install(electron) {
  if (installed) return;
  installed = true;
  try {
    const fs = require('node:fs');
    const { app, ipcMain, clipboard } = electron;
    const focus0 = app.focus.bind(app);
    app.focus = (opts) => { rec.focus.push({ at: now(), steal: !!(opts && opts.steal) }); return focus0(opts); };
    for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: now(), m, scheme: String(a[0]) }); return false; };
    const PASTE = process.env.P378_PASTE_TEXT || 'p378 paste';
    for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: now(), m }); return m === 'readText' ? PASTE : m === 'availableFormats' ? ['text/plain'] : m === 'has' ? false : m === 'readImage' ? electron.nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
    for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: now(), m }); };
    const dns = require('node:dns');
    for (const m of ['lookup', 'resolve', 'resolve4', 'resolve6', 'resolveAny', 'lookupService']) { const f = dns[m]; if (typeof f === 'function') dns[m] = function (...a) { rec.dns.push({ at: now(), m, host: String(a[0]) }); return f.apply(this, a); }; }
    for (const m of ['lookup', 'resolve', 'resolve4', 'resolve6']) { const f = dns.promises[m]; if (typeof f === 'function') dns.promises[m] = function (...a) { rec.dns.push({ at: now(), m: 'promises.' + m, host: String(a[0]) }); return f.apply(this, a); }; }
    const net = require('node:net');
    const connect0 = net.Socket.prototype.connect;
    net.Socket.prototype.connect = function (...a) {
      try { const o = Array.isArray(a[0]) ? a[0][0] : a[0] !== null && typeof a[0] === 'object' ? a[0] : { port: a[0], host: a[1] }; if (o && o.path === undefined) rec.net.push({ at: now(), host: String(o.host === undefined ? '' : o.host), port: Number(o.port || 0) }); } catch (e) { rec.errors.push('net ' + String(e && e.message)); }
      return connect0.apply(this, a);
    };
    const http = require('node:http');
    const add0 = http.Agent.prototype.addRequest;
    http.Agent.prototype.addRequest = function (req, options) { try { rec.http.push({ at: now(), method: String(req.method), path: String(req.path).split('?')[0], port: Number((options && options.port) || 0) }); } catch (e) { rec.errors.push('http ' + String(e && e.message)); } return add0.call(this, req, options); };
    const handle0 = ipcMain.handle.bind(ipcMain);
    const WRITES = ['sharing:keys', 'sharing:paste', 'sharing:say', 'sharing:choose'];
    ipcMain.handle = (channel, fn) => handle0(channel, async (...a) => {
      rec.ipc.counts[channel] = (rec.ipc.counts[channel] || 0) + 1;
      const started = now();
      const value = await fn(...a);
      try {
        const text = JSON.stringify(value === undefined ? null : value) || 'null';
        if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch: channel, at: started, text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true;
        if (WRITES.includes(channel)) rec.ipc.writes.push({ ch: channel, at: started, done: now(), outcome: value && value.outcome, reason: value && value.reason });
      } catch (e) { rec.ipc.over = true; }
      return value;
    });
    const file = process.env.P378_COLD_LINK_FILE;
    delete process.env.P378_COLD_LINK_FILE;
    if (typeof file === 'string' && file !== '') {
      let link = null;
      try { link = fs.readFileSync(file, 'utf8').trim(); } catch (e) { rec.errors.push('the cold link could not be read'); }
      try { fs.rmSync(file, { force: true }); } catch (e) { rec.errors.push('the cold link file could not be removed'); }
      if (link) {
        const emit = (how) => {
          if (rec.cold !== null || link === null) return;
          const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } };
          const listeners = app.listenerCount('open-url');
          const ready = app.isReady();
          try { app.emit('open-url', ev, link); } catch (e) { rec.errors.push('open-url threw ' + String(e && e.message)); }
          rec.cold = { emitted: true, how, readyAtEmit: ready, listeners, prevented: ev.defaultPrevented, at: now() };
          link = null;
        };
        // Installed late (setImmediate), the app may already hold its listener: emit then, still before ready.
        if (app.listenerCount('open-url') > 0) emit('after will-finish-launching');
        else app.on('will-finish-launching', () => process.nextTick(() => { if (app.listenerCount('open-url') > 0) emit('will-finish-launching'); else rec.cold = { emitted: false, how: 'no open-url listener after will-finish-launching', readyAtEmit: app.isReady(), listeners: 0, prevented: false, at: now() }; }));
      }
    }
  } catch (err) { rec.errors.push('the preload stopped: ' + String(err && err.message || err)); }
  }
}
`;

// ---------------------------------------------------------------------------
// The two copies, each over its renderer and its main inspector
// ---------------------------------------------------------------------------

const INHERITED = Object.fromEntries(
  [...Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_|CODEX_|NODE_OPTIONS$)/.test(n)), 'TERM_SESSION_ID', 'TERM_PROGRAM', 'NVM_BIN', 'BUN_INSTALL', 'SSH_AUTH_SOCK'].map((n) => [n, undefined])
);
const LOAD = "(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";

async function attachRenderer(copy, ready, timeoutMs = 150_000) {
  const started = Date.now();
  let why = 'no DevToolsActivePort yet';
  for (;;) {
    let port = 0;
    try {
      port = Number(readFileSync(join(copy.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    } catch {
      port = 0;
    }
    if (port > 0) {
      try {
        const picked = pickRendererTarget(await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json());
        if (picked.target !== null) {
          const cdp = await wsConnect(picked.target.webSocketDebuggerUrl);
          await cdp.call('Runtime.enable');
          for (let i = 0; i < 200; i += 1) {
            if ((await cdpEval(cdp, ready, 10_000)) === true) return cdp;
            await sleep(300);
          }
          cdp.close();
          throw new Error(`the window never armed ${ready}`);
        }
        why = picked.why;
      } catch (err) {
        why = String(err?.message ?? err);
      }
    }
    if (Date.now() - started > timeoutMs) throw new Error(`no app window: ${why}`);
    await sleep(300);
  }
}
async function attachInspector(handle) {
  for (let i = 0; i < 150; i += 1) {
    const m = /Debugger listening on (ws:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+)/i.exec(handle.text());
    if (m !== null) return wsConnect(m[1]);
    await sleep(200);
  }
  throw new Error("main's inspector never appeared");
}
/** One expression in a copy's main, through its inspector. */
async function mev(k, expr, ms = 30_000) {
  const r = await k.main.call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, includeCommandLineAPI: true }, ms);
  if (r.error || r.result?.exceptionDetails) throw new Error(`main refused: ${J(r.error ?? r.result.exceptionDetails).slice(0, 300)}`);
  return r.result?.result?.value;
}
/** One expression in a copy's window, its answer JSON or an error. */
async function rev(k, expr, ms = 180_000) {
  return JSON.parse(await cdpEval(k.cdp, `(async () => { try { const v = await (${expr}); return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`, ms));
}
async function value(k, expr, ms) {
  const got = await rev(k, expr, ms);
  if (!got.ok) throw new Error(`the window refused ${expr.slice(0, 80)}: ${got.error}`);
  return got.value;
}
const pocket = (k, method, arg) => rev(k, arg === undefined ? `window.gmux.pocket[${J(method)}]()` : `window.gmux.pocket[${J(method)}](${J(arg)})`);
const sharing = (k, method, arg) => rev(k, arg === undefined ? `window.gmux.sharing[${J(method)}]()` : `window.gmux.sharing[${J(method)}](${J(arg)})`);
async function status(k) {
  const got = await pocket(k, 'status');
  return got.ok ? got.value : null;
}
async function waitStatus(k, test, ms) {
  const started = Date.now();
  let last = null;
  for (;;) {
    last = await status(k);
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
async function sessions(k) {
  const got = await rev(k, 'window.gmux.sessions.list().then((l) => l.map((s) => ({ id: s.id, name: s.name, status: s.status, agent: s.agent, projectPath: s.projectPath, machine: s.machine ? { id: s.machine.id } : null })))');
  return got.ok ? got.value : [];
}

/** THE PAGE KIT: a session's terminal found through React's own fibers, its rows, its colours, the modals and the strips. */
const KIT = String.raw`(() => {
  if (window.__p378k) return true;
  const isTerm = (c) => c && typeof c === 'object' && c.buffer && typeof c.write === 'function' && typeof c.rows === 'number' && typeof c.cols === 'number';
  const fiberTerm = (el) => {
    for (let node = el; node; node = node.parentElement) {
      const key = Object.keys(node).find((k) => k.startsWith('__reactFiber$'));
      if (!key) continue;
      let f = node[key];
      for (let depth = 0; f && depth < 80; depth += 1, f = f.return) {
        let h = f.memoizedState, n = 0;
        while (h && typeof h === 'object' && n < 400) {
          const ms = h.memoizedState;
          if (isTerm(ms)) return ms;
          if (ms && typeof ms === 'object' && 'current' in ms && isTerm(ms.current)) return ms.current;
          h = h.next; n += 1;
        }
        if (f.stateNode && isTerm(f.stateNode.term)) return f.stateNode.term;
      }
    }
    return null;
  };
  const xtermFor = (sid) => {
    const xs = [...document.querySelectorAll('.xterm')].filter((x) => x.getBoundingClientRect().width > 0);
    for (const x of xs) { let a = x; while (a && !(a.dataset && a.dataset.sessionId)) a = a.parentElement; if (a && a.dataset.sessionId === sid) return x; }
    return xs.length === 1 ? xs[0] : null;
  };
  const termOf = (sid) => { const x = xtermFor(sid); return x ? fiberTerm(x) : null; };
  const view = (t, y) => t.buffer.active.getLine(t.buffer.active.viewportY + y);
  const modal = (title) => [...document.querySelectorAll('.modal, [role="dialog"], dialog')].find((m) => m.getBoundingClientRect().width > 0 && (m.innerText || '').includes(title)) || null;
  const button = (m, label) => (m ? [...m.querySelectorAll('button')].find((b) => (b.innerText || '').trim() === label) : null) || null;
  window.__p378k = {
    found: (sid) => termOf(sid) !== null,
    rows: (sid) => { const t = termOf(sid); if (!t) return null; const rows = []; for (let y = 0; y < t.rows; y += 1) { const l = view(t, y); rows.push(l ? l.translateToString(true, 0, t.cols) : ''); } return { rows, cols: t.cols, nrows: t.rows, viewportY: t.buffer.active.viewportY, baseY: t.buffer.active.baseY, length: t.buffer.active.length, type: t.buffer.active.type }; },
    colours: (sid) => { const t = termOf(sid); if (!t) return null; let rgb = 0; const b = t.buffer.active; for (let y = 0; y < b.length; y += 1) { const l = b.getLine(y); if (!l) continue; for (let x = 0; x < t.cols; x += 1) { const c = l.getCell(x); if (c && (c.getChars() || '').trim() !== '' && c.isFgRGB && c.isFgRGB()) rgb += 1; } } return rgb; },
    focus: (sid) => { const t = termOf(sid); if (!t) return false; t.focus(); const a = document.activeElement; return !!a && a.classList.contains('xterm-helper-textarea') && xtermFor(sid) !== null && xtermFor(sid).contains(a); },
    // THE FIX ROUND (lens 3): where a genuine wheel notch lands, the terminal's centre in the page's own CSS pixels.
    // A synthetic WheelEvent dispatched here made 10 scrollback reads and moved the view 0 rows in 28 notches; the
    // browser scrolls only for a wheel it received itself (wheelAt below, CDP Input, docs/method/HOW-WE-DROVE-THIS.md §3).
    screenAt: (sid) => { const x = xtermFor(sid); const s = x ? x.querySelector('.xterm-screen') : null; if (!s) return null; const r = s.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; },
    paste: (sid, text) => { const x = xtermFor(sid); const ta = x ? x.querySelector('.xterm-helper-textarea') : null; if (!ta) return false; ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'v', code: 'KeyV', metaKey: true, bubbles: true, cancelable: true })); const dt = new DataTransfer(); dt.setData('text/plain', text); ta.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); return true; },
    stubClipboard: (text) => { try { if (navigator.clipboard) { navigator.clipboard.readText = async () => text; navigator.clipboard.read = async () => []; navigator.clipboard.writeText = async () => undefined; navigator.clipboard.write = async () => undefined; } return true; } catch (e) { return false; } },
    modal: (title) => { const m = modal(title); if (!m) return null; return { text: m.innerText || '', inputs: [...m.querySelectorAll('input, textarea')].map((i) => ({ value: i.value, readOnly: i.readOnly })), buttons: [...m.querySelectorAll('button')].map((b) => ({ text: (b.innerText || '').trim(), disabled: b.disabled, submit: b.type === 'submit', autofocus: b.autofocus === true })) }; },
    press: (title, label) => { const b = button(modal(title), label); if (!b || b.disabled) return false; b.click(); return true; },
    // The sheet itself takes the focus, never one of its buttons: Return on a focused button is that button's own
    // click, which says nothing about whether the sheet has a default.
    focusIn: (title) => { const m = modal(title); if (!m) return false; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.focus(); return document.activeElement === m; },
    dismissOthers: (text) => { let n = 0; for (const t of [...document.querySelectorAll('.toast')]) { if (((t.querySelector('.toast-text') || {}).innerText || '').trim() === text) continue; const d = t.querySelector('button.icon-btn[aria-label="Dismiss"]'); if (d) { d.click(); n += 1; } } return n; },
    toasts: () => [...document.querySelectorAll('.toast')].map((t) => ({ text: ((t.querySelector('.toast-text') || {}).innerText || '').trim(), actions: [...t.querySelectorAll('button.btn-text')].map((b) => (b.innerText || '').trim()) })),
    toastAction: (text, label) => { const t = [...document.querySelectorAll('.toast')].find((x) => ((x.querySelector('.toast-text') || {}).innerText || '').trim() === text); const b = t ? [...t.querySelectorAll('button.btn-text')].find((x) => (x.innerText || '').trim() === label) : null; if (!b) return false; b.click(); return true; },
    bodyText: () => document.body.innerText || '',
    // The tab's own button in the title bar (.ptab-wrap > .ptab) when it is drawn, else the rail's row: whichever is visible.
    activateTab: (projectId) => { const seen = (x) => x && x.getBoundingClientRect().width > 0; const all = [...document.querySelectorAll('[data-project-id]')].filter((x) => x.getAttribute('data-project-id') === projectId); const tab = all.map((w) => w.querySelector('.ptab')).find(seen); if (tab) { tab.click(); return true; } const row = all.find(seen); if (!row) return false; (row.querySelector('button') || row).click(); return true; },
    badges: () => new Set([...document.querySelectorAll('[data-session-id^="share:"] .machine-badge')].map((b) => b.closest('[data-session-id]').getAttribute('data-session-id'))).size,
    sayInput: (sid) => { const x = xtermFor(sid); let a = x; for (let i = 0; a && i < 8; i += 1, a = a.parentElement) { const inp = a.querySelector('input:not(.xterm-helper-textarea), textarea:not(.xterm-helper-textarea)'); if (inp && inp.getBoundingClientRect().width > 0) { inp.focus(); return true; } } return false; },
    strip: (from) => { const txt = document.body.innerText || ''; for (const s of ['Read only. ' + from + ' has not let this Mac write.', 'Read and write.', from + ' is not answering.']) if (txt.includes(s)) return s; return null; }
  };
  return true;
})()`;
const kit = async (k) => {
  if ((await cdpEval(k.cdp, KIT, 20_000)) !== true) throw new Error('the page kit did not install');
};
const kv = async (k, call, ms) => {
  await kit(k);
  return value(k, `window.__p378k.${call}`, ms);
};

/**
 * ONE GENUINE WHEEL NOTCH over a session's terminal (CDP Input, as probe:p292 drives one), never a synthetic
 * WheelEvent: the browser scrolls a view only for a wheel it received itself (the fix round, lens 3's A/B on one
 * pane: 28 synthetic notches moved 0 rows, 6 to 7 genuine ones 25). Negative `deltaY` is up. False when the
 * terminal is not on screen.
 */
async function wheelAt(k, sid, deltaY) {
  const at = await kv(k, `screenAt(${J(sid)})`).catch(() => null);
  if (at === null || typeof at?.x !== 'number') return false;
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at.x, y: at.y });
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseWheel', x: at.x, y: at.y, deltaX: 0, deltaY });
  return true;
}

/** Real key events on a copy's window (CDP Input), the way a key reaches xterm's textarea. */
async function press(k, { key, code, vk, text, modifiers = 0 }) {
  const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
  await k.cdp.call('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...base, ...(text ? { text, unmodifiedText: text } : {}) });
  await k.cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
const keyOf = (ch) => {
  if (/^[a-z]$/.test(ch)) return { key: ch, code: `Key${ch.toUpperCase()}`, vk: ch.toUpperCase().charCodeAt(0), text: ch };
  if (/^[0-9]$/.test(ch)) return { key: ch, code: `Digit${ch}`, vk: ch.charCodeAt(0), text: ch };
  if (ch === ' ') return { key: ' ', code: 'Space', vk: 32, text: ' ' };
  if (ch === '\r') return { key: 'Enter', code: 'Enter', vk: 13, text: '\r' };
  return { key: ch, code: '', vk: 0, text: ch };
};
async function typeText(k, text, gapMs = 15) {
  for (const ch of text) {
    await press(k, keyOf(ch));
    if (gapMs > 0) await sleep(gapMs);
  }
}

// ---------------------------------------------------------------------------
// tmux, read by this file's own clients with -u, each copy on its own socket
// ---------------------------------------------------------------------------

const tmuxBins = new Map();
function tmuxBin(copy) {
  if (tmuxBins.has(copy.role)) return tmuxBins.get(copy.role);
  const env = { ...process.env, TMUX_TMPDIR: copy.tmuxTmp };
  const pid = Number(String(run('tmux', ['-L', copy.socket, 'display-message', '-p', '#{pid}'], { env, timeout: 10_000 }).stdout ?? '').trim());
  let bin = 'tmux';
  if (pid > 1) {
    const command = String(run('/bin/ps', ['-p', String(pid), '-o', 'command='], { timeout: 10_000 }).stdout ?? '').trim();
    const b = command.split(/\s+/)[0] ?? '';
    if (b.startsWith('/') && existsSync(b)) bin = b;
  }
  if (bin !== 'tmux') tmuxBins.set(copy.role, bin);
  return bin;
}
const tmuxOut = (copy, ...args) => {
  const r = run(tmuxBin(copy), ['-u', '-L', copy.socket, ...args], { env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp }, timeout: 10_000 });
  return r.status === 0 ? String(r.stdout ?? '') : null;
};
function tmuxIdOf(copy, sessionId) {
  for (const line of String(tmuxOut(copy, 'list-sessions', '-F', '#{session_id} #{@gmux-id}') ?? '').split('\n')) {
    const m = /^(\$\d+) (\S*)$/.exec(line.trim());
    if (m !== null && m[2] === sessionId) return m[1];
  }
  return null;
}
/** A pane's visible text as this file's own client reads it, or null. */
function captureOf(sessionId, extra = []) {
  const tid = tmuxIdOf(OWNER, sessionId);
  if (tid === null) return null;
  const text = tmuxOut(OWNER, 'capture-pane', '-p', ...extra, '-t', tid);
  return text === null ? null : text.replace(/\n$/, '').split('\n');
}
const paneFormat = (sessionId, format) => {
  const tid = tmuxIdOf(OWNER, sessionId);
  return tid === null ? null : String(tmuxOut(OWNER, 'display-message', '-p', '-t', tid, format) ?? '').trim();
};

// ---------------------------------------------------------------------------
// The stand-ins
// ---------------------------------------------------------------------------

const hr = () => process.hrtime.bigint();
function standinOf(sessionId) {
  const mine = hellos(STANDIN_DIR).filter((h) => h.session === sessionId);
  mine.sort((a, b) => Number(a.at) - Number(b.at));
  return mine[mine.length - 1] ?? null;
}
const seqs = new Map();
async function tell(sessionId, ops) {
  const s = standinOf(sessionId);
  if (s === null) throw new Error(`no stand-in said hello for ${sessionId}`);
  const seq = Math.max(seqs.get(s.pid) ?? 0, Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0)) + 1;
  seqs.set(s.pid, seq);
  sendOps(STANDIN_DIR, s.pid, seq, ops);
  if ((await waitFor(() => Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0) >= seq, 5_000, 25)) === null) throw new Error(`the stand-in ${String(s.pid)} never applied seq ${String(seq)}`);
  return s;
}
const stateOf = (sessionId) => {
  const s = standinOf(sessionId);
  return s === null ? null : readState(STANDIN_DIR, s.pid);
};
function logFrom(sessionId, from) {
  const s = standinOf(sessionId);
  return s === null ? null : readLog(STANDIN_DIR, s.pid).filter((l) => l.t >= BigInt(from));
}
/** The key recorder's reads, from its own log (one log, one recorder in this run). */
function recorderReads(from = 0n) {
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
  } catch {
    return null;
  }
  if (names.length !== 1) return null;
  const out = [];
  for (const line of readFileSync(join(STANDIN_DIR, names[0]), 'utf8').split('\n')) {
    try {
      const o = JSON.parse(line);
      if (typeof o.hex === 'string' && typeof o.t === 'string' && BigInt(o.t) >= BigInt(from)) out.push(o);
    } catch {
      /* a line cut by a read racing the append */
    }
  }
  return out;
}
const recorderHex = (from) => (recorderReads(from) ?? []).map((o) => o.hex).join('');
const recorderReady = () => {
  try {
    const names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
    return names.length === 1 && readFileSync(join(STANDIN_DIR, names[0]), 'utf8').includes('"ready":true');
  } catch {
    return false;
  }
};

// ---------------------------------------------------------------------------
// Launches
// ---------------------------------------------------------------------------

const shims = new Set();
const apps = new Set();
const tailscalePreflights = [];
const dnsPreflights = [];
const agentsHeld = [];
const censusRead = [];
let resolvedOk = false;
let hiddenUnresolved = false;
let agentsRefused = false;
let watch = null;

export function absoluteScanDirsOf(resolveText) {
  const src = String(resolveText ?? '');
  const at0 = src.indexOf('export function extraBinDirsFor(');
  if (at0 === -1) return null;
  const end = src.indexOf('\n}\n', at0);
  return [...new Set([...src.slice(at0, end === -1 ? src.length : end).matchAll(/'(\/[^']*)'/g)].map((m) => m[1]))];
}
function shadowCopiesOf(dirs, names) {
  const copies = [];
  const unreadableDirs = [];
  for (const d of dirs) {
    let list = [];
    try {
      list = readdirSync(d);
    } catch (err) {
      if (err?.code !== 'ENOENT') unreadableDirs.push(d);
      continue;
    }
    for (const n of names) if (list.includes(n)) copies.push(join(d, n));
  }
  return { ok: copies.length === 0 && unreadableDirs.length === 0, copies, unreadable: unreadableDirs };
}

/** One launch of one copy through the helper, after the preflights, the shadow refusal and the hidden agents. */
async function launch(copy, label, checkout, body, { namesSocket = false, cold = false } = {}) {
  const pre = preflightStandin(copy.ts, copy.ts.binPath);
  tailscalePreflights.push(pre.ok);
  if (!pre.ok) throw new Error(`the Tailscale preflight refused the launch: ${pre.problems.join('; ')}`);
  const dnsPre = await copy.dns.preflight(copy.dns.servers);
  dnsPreflights.push(dnsPre.ok && loopbackOnlyServers(copy.dns.servers));
  if (!dnsPre.ok) throw new Error(`the DNS preflight refused the launch: ${dnsPre.problems.join('; ')}`);
  {
    let text = '';
    try {
      text = readFileSync(join(checkout, 'src', 'main', 'tmux', 'resolve.ts'), 'utf8');
    } catch {
      text = '';
    }
    const scan = absoluteScanDirsOf(text);
    const s = scan === null ? { ok: false, copies: [], unreadable: ['(extraBinDirsFor not found in the checkout)'] } : shadowCopiesOf([...scan, ...SYSTEM_DIRS], STAND_IN_IDS);
    if (!s.ok) {
      agentsRefused = true;
      throw new Error(`a copy of a stand-in's name sits where the app's scan looks (${J(s)})`);
    }
  }
  const hiddenPre = hiddenAgentsPrecheck({ checkout, prefix: HIDDEN_PREFIX, home: copy.home, userPath: `${LOGIN_PATH}:${APP_PATH}`, standIns: STAND_IN_IDS });
  if (!hiddenPre.ok) {
    agentsHeld.push(false);
    agentsRefused = true;
    throw new Error(`the hidden agents' precheck refused the launch: ${hiddenPre.said}`);
  }
  writeHiddenAgents(copy.profile, HIDDEN_PREFIX, HIDDEN_IDS);
  const env = withoutDevRenderer({
    ...INHERITED,
    HOME: copy.home,
    ZDOTDIR: copy.home,
    HISTFILE: '/dev/null',
    SHELL: '/bin/sh',
    PATH: APP_PATH,
    TMPDIR: `${copy.tmp}/`,
    TMUX_TMPDIR: copy.tmuxTmp,
    GMUX_TMUX_SOCKET: copy.socket,
    GMUX_PROBES: '1',
    GMUX_LOG_FILE: '1',
    GMUX_SPECSTORY_NO_CLOUD: '1',
    GMUX_SPECSTORY_HOME: copy.home,
    GMUX_HARNESS_DIR: HARNESS_DIR,
    GMUX_TAILSCALE_BIN: copy.ts.binPath,
    [NAME_SERVERS_VAR]: copy.dns.servers,
    P378_PASTE_TEXT: PASTE_TEXT,
    P378_PS_CONTROL: PS_CONTROL,
    ...(copy.role === 'joiner' ? { GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(joinerRelay.port)}`, NODE_OPTIONS: `--require ${PRELOAD}` } : {}),
    ...(cold ? { P378_COLD_LINK_FILE: COLD_LINK } : {})
  });
  const started = Date.now();
  try {
    const answer = await withElectron(
      {
        label,
        userDataDir: copy.profile,
        cwd: checkout,
        program: 'app',
        tmuxSocket: namesSocket ? copy.socket : null,
        args: ['--remote-debugging-port=0', '--inspect=0', '--use-mock-keychain', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
        env,
        graceMs: 8_000,
        ceilingMs: 3_600_000
      },
      async (handle) => {
        shims.add(handle.pid);
        const k = { copy, label, handle, cdp: null, main: null, appPid: 0 };
        try {
          const ready = copy.role === 'joiner' ? "window.gmux !== undefined && window.gmux.sharing !== undefined && typeof window.__gmuxP95 === 'object'" : "window.gmux !== undefined && window.gmux.pocket !== undefined && typeof window.__p293 === 'object' && typeof window.__gmuxP95 === 'object'";
          k.cdp = await attachRenderer(copy, ready);
          k.appPid = handle.appPid();
          if (k.appPid > 0) apps.add(k.appPid);
          k.main = await attachInspector(handle);
          await k.cdp.call('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => null);
          const list = JSON.parse(await cdpEval(k.cdp, AGENTS_LIST_EXPR, 120_000));
          const held = hiddenAgentsScanVerdict(list, HIDDEN_IDS);
          const only = standInsOnlyVerdict(list, { standIns: STAND_IN_IDS, under: RUN });
          (report.readings.agentScans ??= []).push({ label, held: held.said, only: only.said });
          agentsHeld.push(held.ok && only.ok);
          if (!held.ok || !only.ok) {
            agentsRefused = true;
            throw new Error(`agents:list says an agent other than the stand-ins resolved: ${held.said}; ${only.said}`);
          }
          tmuxBins.delete(copy.role);
          return await body(k);
        } finally {
          k.main?.close();
          k.cdp?.close();
        }
      }
    );
    if (namesSocket) {
      censusRead.push('no change');
      say(`${label}: the helper read his session names before and after this launch, read only, and saw no change`);
    }
    return answer;
  } catch (err) {
    const m = String(err?.message ?? err);
    if (namesSocket && / APPEARED on | WENT from /.test(m)) censusRead.push(m);
    throw err;
  } finally {
    report.timings[`launch ${label}`] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// The owner's recorders, installed through its inspector once it is up
// ---------------------------------------------------------------------------

const OWNER_HOOKS = `(() => {
  const r = ${LOAD};
  const electron = r('electron');
  const { app, ipcMain, clipboard } = electron;
  if (globalThis.__p378o) return 'already';
  const rec = (globalThis.__p378o = { recording: false, ipc: { counts: {}, answers: [], bytes: 0, over: false }, protocol: [], clip: [], realNow: Date.now, shifted: false });
  for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: Date.now(), m, scheme: String(a[0]) }); return false; };
  for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); return m === 'readText' ? ${J(PASTE_TEXT)} : m === 'availableFormats' ? ['text/plain'] : m === 'has' ? false : m === 'readImage' ? electron.nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
  for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); };
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map)) return 'no invoke map';
  // Electron 45 replies to an invoke with what the handler RETURNS (no e._reply on the event), so the answer
  // is recorded from the handler's own result, awaited; the e._reply arm stays for an Electron that has one.
  // (The integrator's fix: the first full app run read every confirmShare answer as holding nothing.)
  const record = (ch, v) => { try { const text = JSON.stringify(v === undefined ? null : v) || 'null'; if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch, at: Date.now(), text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true; } catch (x) { rec.ipc.over = true; } };
  for (const [ch, fn] of [...map.entries()]) {
    map.set(ch, (e, ...a) => {
      rec.ipc.counts[ch] = (rec.ipc.counts[ch] || 0) + 1;
      const reply0 = e._reply;
      const viaReply = rec.recording && typeof reply0 === 'function';
      if (viaReply) e._reply = (v) => { record(ch, v); return reply0.call(e, v); };
      const out = fn(e, ...a);
      if (rec.recording && !viaReply) Promise.resolve(out).then((v) => record(ch, v), () => undefined);
      return out;
    });
  }
  return 'ok ' + String(map.size);
})()`;
/** The owner's two request counters, set as conditional breakpoints that never pause (see counterAnchors). */
async function installCounters(k) {
  if (!ANCHORS.ok) return { ok: false, why: ANCHORS.why };
  await mev(k, 'globalThis.__p378c = { req: [], pair: [] }; true');
  await k.main.call('Debugger.enable', {}, 20_000);
  const out = [];
  for (const [key, a] of [['req', ANCHORS.req], ['pair', ANCHORS.pair]]) {
    const field = key === 'req' ? `${a.name}.route` : `${a.name}.state`;
    const condition = `(globalThis.__p378c.${key}.push([String(${field}), Date.now()]), false)`;
    const rel = a.file.slice(ROOT.length + 1).replace(/[.$]/g, '\\$&');
    const r = await k.main.call('Debugger.setBreakpointByUrl', { urlRegex: `${rel}$`, lineNumber: a.line, columnNumber: a.column, condition }, 20_000);
    const locations = r.result?.locations ?? [];
    out.push({ key, ok: locations.length === 1 && locations[0].lineNumber === a.line, locations: locations.map((l) => [l.lineNumber, l.columnNumber]) });
  }
  return { ok: out.every((x) => x.ok), out };
}
const counters = async (k) => mev(k, 'JSON.stringify(globalThis.__p378c || null)').then((t) => JSON.parse(t));

// ---------------------------------------------------------------------------
// The owner's sealed files, read in its own main and answered without a secret
// ---------------------------------------------------------------------------

/** The owner's pocket store as `{ phones, scopedPhones, invites, joins }`, each row stripped of every secret, plus whether `forms` appear. */
const storeExpr = (forms) => `(() => {
  const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const crypto = r('crypto'); const { app, safeStorage } = r('electron');
  const file = path.join(app.getPath('userData'), 'gmux', 'pocket.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const text = safeStorage.decryptString(Buffer.from(String(raw.sealed), 'base64'));
  const PREFIX = 'gmux-pocket-store-v1:';
  if (!text.startsWith(PREFIX)) return JSON.stringify({ read: false });
  const store = JSON.parse(text.slice(PREFIX.length));
  const forms = ${J(forms)};
  const holds = forms.some((f) => text.includes(f));
  const shaOf = (o) => crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
  const row = (p) => ({ id: p.id, sha: shaOf(p), pushToken: p.pushToken, pushEnvironment: p.pushEnvironment, scope: p.scope === undefined ? undefined : { ...p.scope } });
  // Every key but the four a join moves, by sha256 alone (the probe review: fulfilShapeOf's othersEqual).
  const rest = shaOf(Object.fromEntries(Object.entries(store).filter(([k]) => !['phones', 'scopedPhones', 'invites', 'joins'].includes(k))));
  return JSON.stringify({ read: true, holds, phones: (store.phones || []).map(row), scopedPhones: (store.scopedPhones || []).map(row), invites: (store.invites || []).map((i) => ({ id: i.id, project: i.project, name: i.name, level: i.level, routes: i.routes, agent: i.agent, end: i.end })), joins: (store.joins || []).map((j) => ({ device: j.device, at: j.at, until: j.until })), rest, sha: crypto.createHash('sha256').update(text).digest('hex') });
})()`;
async function ownerStore(k, forms = []) {
  try {
    return JSON.parse(await mev(k, storeExpr(forms)));
  } catch (err) {
    return { read: false, why: String(err?.message ?? err) };
  }
}
/** The record file's bytes, by sha256, read here (the probe's own read of a scratch profile). */
function recordSha() {
  try {
    return sha(readFileSync(join(OWNER.profile, 'gmux', 'config-confirmations.json')));
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// The phone (node-phone), as PA and H0 read it
// ---------------------------------------------------------------------------

let A = null;
async function pairPhone(k, label) {
  const offered = await pocket(k, 'beginPairing');
  if (!offered.ok) return { ok: false, why: offered.error.slice(0, 200) };
  const read = phoneLib.readOffer(offered.value.payload);
  if (!read.ok) return { ok: false, why: `the code does not read the phone's way: ${read.why}` };
  const phone = phoneLib.makePhone(label, read.offer.dx);
  const door = { get port() { return forwarderPort(); }, name: read.offer.host, publicPort: read.offer.port, pin: read.offer.fp };
  const paired = await phoneLib.pairThrough(door, read.offer, phone, {
    tries: 20,
    everyMs: 500,
    between: async () => {
      const sheet = await pocket(k, 'pairingState');
      if (sheet.ok && sheet.value.state === 'presented') await pocket(k, 'allowPhone', { linesRead: sheet.value.lines, hashRead: sheet.value.hash });
    }
  });
  await pocket(k, 'cancelPairing');
  if (!paired.ok) return { ok: false, why: `pairing answered ${J(paired.words)} (${paired.why})` };
  const first = await phoneLib.signedGet(phone, door, '/v1/blocked');
  return { ok: first.status === 200, why: first.status === 200 ? '' : `the first read answered ${String(first.status)}`, phone, door, fp: read.offer.fp };
}
async function ask(P, method, target, body) {
  const r = method === 'GET' ? await phoneLib.signedGet(P.phone, P.door, target) : await phoneLib.signedPost(P.phone, P.door, target, body);
  const out = { status: r.status, body: typeof r.body === 'string' ? r.body : r.body === null || r.body === undefined ? '' : String(r.body) };
  if (typeof r.error === 'string' && r.error !== '') out.error = r.error;
  return out;
}
const readTargets = (ids) => [
  ['blocked', '/v1/blocked'],
  ['sessions', '/v1/sessions'],
  ['sessions all', '/v1/sessions?show=all&group=project&sort=recent'],
  ['sessions agent=claude', '/v1/sessions?show=all&group=project&sort=recent&agent=claude'],
  ['session shell', `/v1/session?id=${encodeURIComponent(ids.shell)}`]
];
async function phoneReads(ids) {
  const reads = {};
  for (const [key, target] of readTargets(ids)) reads[key] = await ask(A, 'GET', target, null);
  return reads;
}
async function phoneAnswers(ids) {
  const reads = await phoneReads(ids);
  const scr = await phoneLib.screenRead(A.phone, A.door, ids.shell);
  const capture = captureOf(ids.shell);
  const screen = { status: scr.status, rows: rowsOfScreen(scr.answer?.screen?.lines), capture };
  const write = phoneLib.freshWriteId();
  const k = await phoneLib.sendKeys(A.phone, A.door, ids.shell, [{ t: KEYS_TEXT }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null, write });
  const outcome = parsedOrNull(k.body)?.outcome ?? null;
  await sleep(800);
  const after = captureOf(ids.shell);
  const keys = { status: k.status, outcome, body: typeof k.body === 'string' ? k.body : '', write, capture: after, captureHas: after === null ? null : after.join('\n').includes(KEYS_TEXT) };
  // Wipe the typed text so the next build's screen is the same screen.
  const tid = tmuxIdOf(OWNER, ids.shell);
  if (tid !== null) tmuxOut(OWNER, 'send-keys', '-t', tid, 'C-u');
  const unknown = {};
  for (const [key, method, target, body] of UNKNOWN_ENTRIES) unknown[key] = await ask(A, method, target, body);
  return { reads, screen, keys, unknown };
}

// ---------------------------------------------------------------------------
// The world
// ---------------------------------------------------------------------------

const ids = {};
let folder = null;
async function agentSession(k, name, cwd) {
  const got = await rev(k, `window.gmux.sessions.create(${J({ name, projectPath: P1 === cwd || cwd.startsWith(`${P1}/`) ? P1 : P2, cwd, agent: 'claude' })}).then((s) => s.id)`);
  if (!got.ok || typeof got.value !== 'string') throw new Error(`${name} was not created: ${J(got)}`);
  return got.value;
}
/**
 * Every session of the world listed and IDLE over two reads 1.5 s apart (as
 * probe:p377's), so an answer read at one build is not read at the other while
 * a pane is still printing; the key recorder, which no agent's own reader
 * speaks for, need only read the same status twice.
 */
async function settled(k, list, ms = 90_000) {
  let last = null;
  const started = Date.now();
  while (Date.now() - started < ms) {
    const rows = (await sessions(k)).filter((s) => list.includes(s.id));
    const now = list.map((id) => rows.find((s) => s.id === id)?.status ?? 'missing');
    const idle = list.every((id, i) => (id === ids.rec ? ['idle', 'running'].includes(now[i]) : now[i] === 'idle'));
    if (idle && last !== null && J(now) === J(last)) return true;
    last = idle ? now : null;
    await sleep(1_500);
  }
  return false;
}
async function phonePoint(k, at) {
  if (!(await settled(k, Object.values(ids)))) return null;
  return { at, reads: await phoneReads(ids) };
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

const secrets = [];
let link1 = null;
let paReading = null;
/** Whether the parent's window had the sharing bridge (it must not), or null when it was never asked. */
let paBridge = null;
let h0Reads = null;
const points = [];
let joinedDevice = null;
let joinedLabel = null;
let sharedIds = null;
let sharedProjectId = null;
const sec = { store: { beforeJoin: null, afterJoin: null }, confirmCalls: 0, joinerStore: null, ipc: { owner: null, joiner: null }, ps: null };
let standinsEnded = { ended: [], left: [] };

try {
  rmSync(RUN, { recursive: true, force: true });
  mkdirSync(RUN, { recursive: true });
  for (const dir of [OWNER.home, JOINER.home, OWNER.profile, JOINER.profile, P1, P2, REC_DIR, BIN, NODE_BIN, STANDIN_DIR]) mkdirSync(dir, { recursive: true });
  symlinkSync(process.execPath, join(NODE_BIN, 'node'));
  writeFileSync(join(P1, 'README.md'), '# Phase 378, folder one\n');
  writeFileSync(join(P2, 'README.md'), '# Phase 378, folder two\n');
  writeFileSync(PRELOAD, PRELOAD_TEXT, { mode: 0o600 });
  // THE PREFACE: numbered lines holding wide characters, combining marks, box drawing and colours, CRLF.
  {
    const glyphs = ['漢字', 'かな', '😀', 'é', '┃', '▌', 'ｶﾅ', '한'];
    const lines = [];
    for (let i = 1; i <= 160; i += 1) lines.push(`\u001b[3${String(1 + (i % 6))}mp378 line ${String(i).padStart(4, '0')}\u001b[0m ${glyphs[i % glyphs.length]} ${glyphs[(i + 3) % glyphs.length]} \u001b[1mend\u001b[0m`);
    writeFileSync(PREFACE, `${lines.join('\r\n')}\r\n`, 'utf8');
  }
  const p318 = writeWrappers({ dir: RUN, bin: BIN, standinDir: STANDIN_DIR });
  // THE CLAUDE WRAPPER: p318's, with the settings link (probe:p377's reason) and the recorder for the rec folder.
  writeFileSync(
    join(BIN, 'claude'),
    [
      '#!/bin/bash',
      '# probe:p378. Not Claude Code: build/p318/stand-in.mjs (or, in the rec folder, build/p337/key-recorder.mjs) under the bare name.',
      'for a in "$@"; do case "$a" in --version|-v|-V|--help|-h) exec -a claude /bin/bash ' + J(p318.runner) + ' claude "$@" ;; esac; done',
      `if [ "$(/bin/pwd -P)" = ${J(realpathSync(REC_DIR))} ]; then`,
      `  /bin/cat ${J(PREFACE)}`,
      `  exec -a claude ${J(process.execPath)} ${J(join(ROOT, 'build', 'p337', 'key-recorder.mjs'))} ${J(STANDIN_DIR)}/rec-$$.jsonl paste --label=p378rec --life=3600`,
      'fi',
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
  for (const copy of [OWNER, JOINER]) {
    const profileLines = `export PATH="${LOGIN_PATH}"\nexport HISTFILE=/dev/null\nPS1='p378 $ '\n`;
    for (const f of ['.profile', '.zprofile', '.zshrc', '.bashrc']) writeFileSync(join(copy.home, f), profileLines, 'utf8');
    writeFileSync(join(copy.home, '.hushlogin'), '');
  }
  // THE PRECONDITION: claude and codex resolve to this run's wrappers and no hidden row's binary resolves.
  {
    const askShell = (copy, bare) => {
      const env = { ...process.env, HOME: copy.home, ZDOTDIR: copy.home, HISTFILE: '/dev/null', SHELL: '/bin/sh', PATH: APP_PATH };
      for (const name of Object.keys(INHERITED)) delete env[name];
      return (String(run('/bin/sh', ['-lc', `command -v ${bare} || true`], { env }).stdout ?? '').trim().split('\n').pop() ?? '');
    };
    const resolved = { owner: askShell(OWNER, 'claude'), joiner: askShell(JOINER, 'claude'), codex: askShell(OWNER, 'codex') };
    const hidden = Object.fromEntries(HIDDEN_BINS.map((b) => [b, askShell(OWNER, b)]));
    const runner = readFileSync(p318.runner, 'utf8');
    resolvedOk = resolved.owner === join(BIN, 'claude') && resolved.joiner === join(BIN, 'claude') && resolved.codex === join(BIN, 'codex') && runner.includes(STANDIN_PATH);
    hiddenUnresolved = Object.values(hidden).every((where) => where === '');
    report.readings.resolves = { resolved, hidden };
    if (!resolvedOk || !hiddenUnresolved) {
      agentsRefused = true;
      throw new Error(`the scratch login shells resolve ${J(resolved)} and the hidden ${J(hidden)}: nothing is launched`);
    }
  }
  OWNER.ts = makeStandin({ dir: join(RUN, 'ts-owner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${OWNER_NAME}.`, servedPorts: [8443] } });
  JOINER.ts = makeStandin({ dir: join(RUN, 'ts-joiner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINER_NAME}.` } });
  OWNER.dns = await makeDnsStandin({ name: OWNER_NAME, mode: 'record' });
  JOINER.dns = await makeDnsStandin({ name: JOINER_NAME, mode: 'record' });
  await joinerRelay.listen();
  await secondRelay.listen();
  watch = watchForRealTailscale({ roots: () => [...shims, ...apps].filter((p) => p > 0), everyMs: 1_000 });
  say(`measuring ${ROOT} beside the parent ${resolve(PARENT)}; sockets ${OWNER.socket} and ${JOINER.socket}; load ${load()}`);

  // ======================================================================
  // PA: the parent as owner.
  // ======================================================================
  await launch(OWNER, 'p378-parent-pa', resolve(PARENT), async (k) => {
    await pocket(k, 'setDoor', { on: true });
    const listening = await waitStatus(k, (s) => s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${OWNER_NAME}:${String(PUBLIC_PORT)}`)), 60_000);
    if (!listening.ok) throw new Error(`the parent's door never offered its lines on ${String(PUBLIC_PORT)}: ${J({ state: listening.status?.state, refusal: listening.status?.refusal, lines: listening.status?.confirmLines?.[0] })}`);
    await pocket(k, 'confirmDoor', { linesRead: listening.status.confirmLines, hashRead: listening.status.confirmHash });
    const pairable = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening' && (s.pairable === true || s.pairable === undefined), 90_000);
    if (!pairable.ok) throw new Error(`the parent's door never listened: ${J({ state: pairable.status?.state, pairable: pairable.status?.pairable })}`);
    A = await pairPhone(k, LABEL_PHONE);
    if (!A.ok) throw new Error(`the phone did not pair with the parent: ${A.why}`);
    for (const p of [P1, P2]) await rev(k, `window.__p293.addProject(${J(p)})`);
    ids.std = await agentSession(k, NAMES.std, P1);
    ids.rec = await agentSession(k, NAMES.rec, REC_DIR);
    ids.two = await agentSession(k, NAMES.two, P2);
    const shell = await rev(k, `window.__p293.createSession(${J({ path: P1, name: NAMES.shell })})`);
    if (!shell.ok || typeof shell.value !== 'string') throw new Error(`the shell was not created: ${J(shell)}`);
    ids.shell = shell.value;
    const hellosRead = {
      std: (await waitFor(() => standinOf(ids.std), 60_000, 250)) !== null,
      two: (await waitFor(() => standinOf(ids.two), 60_000, 250)) !== null,
      rec: (await waitFor(() => (recorderReady() ? true : null), 60_000, 250)) === true
    };
    folder = (await sessions(k)).find((s) => s.id === ids.std)?.projectPath ?? null;
    report.printed.world = { ...ids, folder };
    if (!(await settled(k, Object.values(ids)))) throw new Error('the sessions never settled');
    // THE PARENT IS THE PARENT (the probe review): its window has no sharing bridge, which HEAD's has, so
    // a P378_PARENT_CHECKOUT that is HEAD reads UNREADABLE here and at H0 rather than HEAD equal to itself.
    const bridge = await rev(k, 'window.gmux !== undefined && window.gmux.sharing !== undefined');
    paBridge = bridge.ok && typeof bridge.value === 'boolean' ? bridge.value : null;
    paReading = await phoneAnswers(ids);
    arm('PA', { paired: A.ok, ids: { ...ids }, hellos: hellosRead, sharingBridge: paBridge, ...paReading });
  });

  // ======================================================================
  // HEAD as owner, and, while it runs, the joiner.
  // ======================================================================
  await launch(
    OWNER,
    'p378-head-owner',
    ROOT,
    async (o) => {
      const atLaunch = await waitStatus(o, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
      report.printed.ownerHooks = await mev(o, OWNER_HOOKS);
      const counted = await installCounters(o);
      report.printed.counters = counted;
      if (!(await settled(o, Object.values(ids)))) throw new Error('the sessions never settled at HEAD');
      const answers = await phoneAnswers(ids);
      h0Reads = answers.reads;
      const live = (await counters(o))?.req?.length ?? 0;
      report.printed.counterLiveAtH0 = live;
      arm('H0', { presses: 0, atLaunch: atLaunch.status === null ? null : { confirmState: atLaunch.status.confirmState, state: atLaunch.status.state }, ...answers, parent: paReading === null ? null : { sharingBridge: paBridge, reads: paReading.reads, unknown: paReading.unknown, keys: { body: paReading.keys.body, write: paReading.keys.write } } });
      const counterLive = live >= READ_KEYS.length;

      // -------------------------------------------------------------- SH
      let pressedAt = 0;
      await armSafely('SH', async () => {
        await mev(o, 'globalThis.__p378o.recording = true; true');
        const before = await status(o);
        const recordBefore = recordSha();
        await rev(o, `window.__p293.addProject(${J(P1)})`);
        await sleep(600);
        const menu = await mev(o, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith('Share Project')) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = top ? find(top.items) : null; if (!item || item.enabled === false) return false; item.click(); return true; })()`);
        const sheetTitle = `Share ${PROJECT_NAME}`;
        const sheetBefore = await waitFor(async () => kv(o, `modal(${J(sheetTitle)})`).catch(() => null), 15_000, 300);
        const lineIn = (text) => (String(text ?? '').split('\n').map((l) => l.trim()).find((l) => l.startsWith('Lets the first Mac that opens your link')) ?? null);
        // Return in the sheet: no link may be made.
        const confirmsBefore = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        await kv(o, `focusIn(${J(sheetTitle)})`).catch(() => null);
        await press(o, keyOf('\r'));
        await sleep(800);
        const confirmsAfterReturn = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        // Make link is disabled until main's draft is drawn (the sheet's `shareMayPress`): pressed once it is enabled.
        await waitFor(async () => {
          const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
          return m !== null && m.buttons.some((b) => b.text === 'Make link' && !b.disabled) ? true : null;
        }, 15_000, 250);
        pressedAt = Date.now();
        const pressed = await kv(o, `press(${J(sheetTitle)}, 'Make link')`).catch(() => false);
        const sheetAfter = await waitFor(async () => {
          const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
          return m !== null && m.inputs.some((i) => String(i.value).startsWith('tortie://')) ? m : null;
        }, 20_000, 300);
        const linkText = sheetAfter?.inputs.find((i) => String(i.value).startsWith('tortie://'))?.value ?? null;
        // THE COUNTER'S OWN LIFE (the probe review): the press that made the link must be counted, or the 0 the
        // counter read across Return is the 0 of a recorder that records nothing.
        const confirmsAfterPress = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        const parsed = linkText === null ? null : joinLinkOf(linkText);
        if (parsed?.ok) {
          link1 = { text: linkText, ...parsed, folder };
          secrets.push(secretForms(parsed.ps));
          sec.confirmCalls += 1;
        }
        const after = await status(o);
        const st = await sharing(o, 'status');
        const invites = st.ok ? st.value.invites ?? [] : null;
        const store = await ownerStore(o, secrets.flatMap((s) => s.text));
        sec.store.beforeJoin = store.read ? store.holds : null;
        const expectLine = Array.isArray(invites) && invites.length === 1 ? shareLineOf(PROJECT_NAME, folder, invites[0].end) : null;
        const sheetFacts = (m) => (m === null ? null : { title: m.text.includes(sheetTitle), line: lineIn(m.text), words: wordsOf(m.text), reachable: m.text.includes('This Mac can be reached') && m.text.includes(OWNER_NAME), makeLink: m.buttons.some((b) => b.text === 'Make link' && !b.submit), cancel: m.buttons.some((b) => b.text === 'Cancel'), copy: m.buttons.some((b) => b.text === 'Copy'), cancelInvite: m.buttons.some((b) => b.text === 'Cancel invite'), done: m.buttons.some((b) => b.text === 'Done'), inviteLink: /invite link/i.test(m.text) });
        // (`innerText` carries CSS's text-transform: the field's label is the
        // house `.field-label`, drawn upper case, so it is read case-blind;
        // the integrator's fix after the first app run read it absent.)
        arm('SH', {
          menuItem: menu === true && pressed === true,
          folder,
          pressedAt,
          before: sheetFacts(sheetBefore),
          after: sheetFacts(sheetAfter),
          expectLine,
          returnMadeLink: confirmsAfterReturn !== confirmsBefore,
          confirmCounterLive: confirmsAfterPress > confirmsBefore,
          link: parsed === null ? null : { ok: parsed.ok, why: parsed.why, host: parsed.host, port: parsed.port, name: parsed.name, from: parsed.from, end: parsed.end, fpIsDoor: parsed.fp === A.fp, keys: parsed.keys, sha: sha(String(linkText)) },
          invites: invites === null ? null : invites.map((i) => ({ folder: i.folder, end: i.end, name: i.name })),
          door: { before: before === null ? null : { confirmState: before.confirmState, state: before.state, hash: before.confirmHash }, after: after === null ? null : { confirmState: after.confirmState, state: after.state, hash: after.confirmHash }, recordMoved: recordBefore !== null && recordBefore !== recordSha() }
        });
        await kv(o, `press(${J(sheetTitle)}, 'Done')`).catch(() => false);
      });
      if (on('PH')) {
        const p = await phonePoint(o, 'SH');
        if (p !== null) points.push(p);
      }
      if (link1 === null) throw new Error('no link was made, so no Mac can join: every arm after SH is UNREADABLE');
      writeFileSync(COLD_LINK, link1.text, { mode: 0o600 });

      // ==================================================================
      // THE JOINER, at HEAD, while the owner runs.
      // ==================================================================
      await launch(
        JOINER,
        'p378-head-joiner',
        ROOT,
        async (j) => {
          const jrec = async () => JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? { cold: globalThis.__p378j.cold, focus: globalThis.__p378j.focus, dns: globalThis.__p378j.dns, net: globalThis.__p378j.net, http: globalThis.__p378j.http, protocol: globalThis.__p378j.protocol, errors: globalThis.__p378j.errors, counts: globalThis.__p378j.ipc.counts, writes: globalThis.__p378j.ipc.writes, over: globalThis.__p378j.ipc.over } : null)'));
          await kv(j, `stubClipboard(${J(PASTE_TEXT)})`).catch(() => null);
          const joinTitle = 'Join a Shared Project';
          const sheetOf = async () => {
            const m = await kv(j, `modal(${J(joinTitle)})`).catch(() => null);
            if (m === null) return null;
            const flat = m.text.replace(/\s+/g, ' ');
            return { project: new RegExp(`Project ${PROJECT_NAME}\\b`).test(flat), from: new RegExp(`From ${FROM}\\b`).test(flat), youGet: /You get Sessions, to read/.test(flat), claudeOnly: flat.includes('Claude Code sessions only'), join: m.buttons.some((b) => b.text === 'Join' && !b.submit && !b.autofocus), cancel: m.buttons.some((b) => b.text === 'Cancel'), words: wordsOf(m.text) };
          };
          const appState = async () => value(j, 'window.__gmuxP95.state()');
          const linkParts = [link1.text, link1.ps, link1.fp, link1.dk, link1.dx, Buffer.from(OWNER_NAME).toString('base64url')];
          const logPath = join(JOINER.profile, 'logs', 'app.log');
          const logLen = () => {
            try {
              return statSync(logPath).size;
            } catch {
              return 0;
            }
          };
          const logSince = (from) => {
            try {
              return readFileSync(logPath).subarray(from).toString('utf8');
            } catch {
              return '';
            }
          };
          const storesSnapshot = () => {
            const out = {};
            const walk = (dir) => {
              let names = [];
              try {
                names = readdirSync(dir);
              } catch {
                return;
              }
              for (const n of names) {
                const p = join(dir, n);
                let st;
                try {
                  st = lstatSync(p);
                } catch {
                  continue;
                }
                if (st.isDirectory()) walk(p);
                else if (st.isFile() && !p.includes('/logs/')) {
                  try {
                    out[p.slice(JOINER.profile.length)] = sha(readFileSync(p));
                  } catch {
                    out[p.slice(JOINER.profile.length)] = 'unread';
                  }
                }
              }
            };
            walk(join(JOINER.profile, 'gmux'));
            return out;
          };
          let sheetDrawnAt = 0;

          // ------------------------------------------------------------ LK
          await armSafely('LK', async () => {
            const relayAt0 = joinerRelay.conns.length;
            const dnsAt0 = JOINER.dns.log().length;
            const r0 = await jrec();
            const coldSheet = await waitFor(sheetOf, 30_000, 300);
            const state0 = await appState();
            const cold = r0?.cold === null || r0?.cold === undefined ? null : { emitted: r0.cold.emitted === true, readyAtEmit: r0.cold.readyAtEmit, prevented: r0.cold.prevented === true, sheet: coldSheet, projects: state0.projects.length, sessions: state0.sessions.length, sharedStore: existsSync(join(JOINER.profile, 'gmux', 'sharing', 'shared.json')) };
            await kv(j, `press(${J(joinTitle)}, 'Cancel')`).catch(() => false);
            await waitFor(async () => ((await sheetOf()) === null ? true : null), 10_000, 200);
            // WARM: the window up, the link emitted through main's inspector.
            const stores0 = storesSnapshot();
            const log0 = logLen();
            const stateW0 = await appState();
            const warmEv = await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link1.text)}); return { emitted: true, prevented: ev.defaultPrevented }; })()`);
            const warmSheet = await waitFor(sheetOf, 30_000, 300);
            sheetDrawnAt = Date.now();
            const stateW1 = await appState();
            const stores1 = storesSnapshot();
            const logged = logSince(log0);
            // Return in the sheet presses nothing.
            const joinCalls0 = (await jrec())?.counts?.['sharing:join'] ?? 0;
            const relayBeforeReturn = joinerRelay.conns.length;
            await kv(j, `focusIn(${J(joinTitle)})`).catch(() => null);
            await press(j, keyOf('\r'));
            await sleep(900);
            const r1 = await jrec();
            const returnPress = { joinCalls: (r1?.counts?.['sharing:join'] ?? 0) - joinCalls0, sheetOpen: (await sheetOf()) !== null, relayConns: joinerRelay.conns.length - relayBeforeReturn };
            const linkHost = OWNER_NAME;
            const net = r1 === null ? null : {
              toDoor: (r1.net ?? []).filter((x) => x.port === joinerRelay.port || x.host === linkHost).length,
              tsLookups: (r1.dns ?? []).filter((x) => String(x.host).endsWith('.ts.net')).length,
              requests: (r1.http ?? []).filter((x) => x.port === joinerRelay.port || x.path === '/pair' || String(x.path).startsWith('/v1/')).length
            };
            // THE RECORDERS' OWN LIFE (the probe review), asked AFTER the zeros above were read: one DNS lookup,
            // one socket connect and one HTTP request made in the joining Mac's main, each of which throws
            // before it reaches the network (a hostname that is not a string, a port of -1, an agent whose
            // connection throws), must each reach the preload's record. A preload that recorded nothing
            // would otherwise read as "nothing was sent". (The joiner's own DNS stand-in is no witness: the
            // harness dial asks no name, so its count is 0 by construction.)
            const controls = await mev(
              j,
              `(() => { const r = ${LOAD}; const x = globalThis.__p378j; if (!x) return 'null'; const n0 = { dns: x.dns.length, net: x.net.length, http: x.http.length }; try { r('node:dns').lookup(378, () => {}); } catch (e) { } const s = new (r('node:net').Socket)(); try { s.connect({ host: '127.0.0.1', port: -1 }); } catch (e) { } try { s.destroy(); } catch (e) { } try { const h = r('node:http'); const agent = new h.Agent(); agent.createConnection = () => { throw new Error('p378 control: no socket'); }; const q = h.request({ host: '127.0.0.1', port: 9, path: '/p378-control', agent }); q.on('error', () => {}); q.destroy(); } catch (e) { } return JSON.stringify({ dns: x.dns.length - n0.dns, net: x.net.length - n0.net, http: x.http.length - n0.http }); })()`
            )
              .then((t) => JSON.parse(t))
              .catch(() => null);
            const loggedAll = logSince(0);
            const strip = (s) => J({ projects: s.projects.map((p) => p.id), sessions: s.sessions.map((x) => x.id) });
            arm('LK', {
              cold,
              warm: warmSheet === null ? { emitted: warmEv?.emitted === true, prevented: warmEv?.prevented === true, sheet: null } : { emitted: warmEv?.emitted === true, prevented: warmEv?.prevented === true, sheet: warmSheet, projectsSame: J(stateW0.projects.map((p) => p.id)) === J(stateW1.projects.map((p) => p.id)), sessionsSame: strip(stateW0) === strip(stateW1), storesSame: J(stores0) === J(stores1), storesMoved: [...new Set([...Object.keys(stores0), ...Object.keys(stores1)])].filter((f) => stores0[f] !== stores1[f]).sort() },
              relayConns: joinerRelay.conns.length - relayAt0,
              dnsQuestions: JOINER.dns.log().length - dnsAt0,
              net,
              hooksLive: controls !== null && controls.dns >= 1 && controls.net >= 1 && controls.http >= 1,
              controls,
              // The WHOLE log, the cold arrival's lines among them (the probe review: the warm half alone was read).
              logLeaks: linkParts.filter((p) => logged.includes(p) || loggedAll.includes(p)).length,
              focusSteals: (r1?.focus ?? []).filter((x) => x.steal).length,
              returnPress,
              preloadErrors: r1?.errors ?? null
            });
          });

          // ------------------------------------------------------------ JN
          await armSafely('JN', async () => {
            const storeBefore = await ownerStore(o);
            const c0 = await counters(o);
            const wait = 650 - (Date.now() - sheetDrawnAt);
            if (wait > 0) await sleep(wait);
            if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) throw new Error('the Join button could not be pressed');
            const joined = await waitFor(async () => {
              const st = await appState();
              const shared = st.projects.filter((p) => String(p.machineId ?? '').startsWith('share:'));
              const rows = st.sessions.filter((s) => String(s.machineId ?? '').startsWith('share:'));
              return shared.length >= 1 && rows.length >= 2 ? { st, shared, rows } : null;
            }, 120_000, 500);
            await sleep(1_500);
            sharedProjectId = joined?.shared?.[0]?.id ?? null;
            if (sharedProjectId !== null) {
              await kv(j, `activateTab(${J(sharedProjectId)})`).catch(() => false);
              await sleep(800);
            }
            const c1 = await counters(o);
            const st = await sharing(o, 'status');
            const mac = st.ok ? (st.value.macs ?? [])[0] ?? null : null;
            joinedDevice = mac?.device ?? null;
            joinedLabel = mac?.label ?? null;
            const storeAfter = await ownerStore(o, secrets.flatMap((s) => s.text));
            sec.store.afterJoin = storeAfter.read ? storeAfter.holds : null;
            const toasts = await kv(o, 'toasts()').catch(() => []);
            const want = joinedLabel === null ? null : noticeOf(joinedLabel, PROJECT_NAME);
            const toast = want === null ? null : toasts.find((t) => t.text === want) ?? null;
            const door = await status(o);
            sharedIds = joined === null ? null : Object.fromEntries(joined.rows.map((s) => [s.name, s.id]));
            report.printed.joined = { label: joinedLabel === null ? null : { sha: sha(joinedLabel), length: joinedLabel.length }, machine: joined?.shared?.[0]?.machineId ?? null };
            arm('JN', {
              pairs: c0 === null || c1 === null ? null : { requests: c1.req.slice(c0.req.length).filter(([r]) => r === 'pair').length, answers: c1.pair.slice(c0.pair.length).map(([s]) => s) },
              tab: joined === null ? { projects: 0 } : { projects: joined.shared.length, machineShared: joined.rows.every((s) => s.machineId === joined.shared[0].machineId), names: joined.rows.map((s) => s.name).sort(), badges: await kv(j, 'badges()').catch(() => 0) },
              notice: toast === null ? { matches: false } : { matches: true, remove: toast.actions.includes('Remove'), words: wordsOf(toast.text) },
              shape: storeBefore.read && storeAfter.read ? fulfilShapeOf(storeBefore, storeAfter, { end: link1.end, folder }) : null,
              door: door === null ? null : { confirmState: door.confirmState, state: door.state }
            });
          });
          if (sharedIds === null || joinedDevice === null) throw new Error('the joining Mac never joined: every arm after JN is UNREADABLE');
          if (on('PH')) {
            const p = await phonePoint(o, 'JN');
            if (p !== null) points.push(p);
          }
          const sStd = sharedIds[NAMES.std];
          const sRec = sharedIds[NAMES.rec];
          const open = async (sid) => {
            if (sharedProjectId !== null) await kv(j, `activateTab(${J(sharedProjectId)})`).catch(() => false);
            await value(j, `window.__gmuxP95.select(${J(sid)})`);
            return waitFor(async () => ((await kv(j, `found(${J(sid)})`).catch(() => false)) ? true : null), 20_000, 300);
          };
          /** The joiner's rows of a session, waited on until they equal the owner's capture (or the wait ends). */
          const compare = async (sid, ownerId, extra = []) => {
            let last = null;
            await waitFor(async () => {
              const jr = await kv(j, `rows(${J(sid)})`).catch(() => null);
              const ow = captureOf(ownerId, extra);
              // `via` says where the owner's rows came from (the probe review): tmux's own `capture-pane -p` through
              // this file's client, and never a composition of the door's or of this file's.
              last = { joiner: jr === null ? null : trimRows(jr.rows), owner: ow === null ? null : trimRows(ow), via: ow === null ? null : 'capture-pane', alternate: paneFormat(ownerId, '#{alternate_on}') === '1' };
              return rowsEqual(last.joiner, last.owner) ? true : null;
            }, 20_000, 400);
            return last;
          };

          // ------------------------------------------------------------ RD
          await armSafely('RD', async () => {
            const screens = {};
            if ((await open(sRec)) === null) throw new Error("the recorder's pane never mounted a terminal");
            screens.rec = await compare(sRec, ids.rec);
            const ownerSgr = (captureOf(ids.rec, ['-e']) ?? []).some((l) => l.includes('\u001b[3'));
            const colours = { owner: ownerSgr, joiner: ((await kv(j, `colours(${J(sRec)})`).catch(() => 0)) ?? 0) > 0 };
            // A page of history: wheel up until the viewport is a page above the live rows.
            let scroll = null;
            const history = Number(paneFormat(ids.rec, '#{history_size}') ?? '0');
            const ownerAll = captureOf(ids.rec, ['-S', '-', '-E', '-']) ?? [];
            await waitFor(async () => {
              await wheelAt(j, sRec, -240).catch(() => false);
              const r = await kv(j, `rows(${J(sRec)})`).catch(() => null);
              if (r === null) return null;
              const upBy = r.baseY - r.viewportY;
              const atIdx = windowAt(ownerAll, r.rows);
              scroll = { up: upBy, rows: r.nrows, at: atIdx, history, via: ownerAll.length > 0 ? 'capture-pane' : null };
              return upBy >= r.nrows && atIdx >= 0 ? true : null;
            }, 25_000, 500);
            // NOT GRADED, for whoever reads a page that never came (the probe review; the fourth app run's RD read
            // 0 rows up): whether the door's live picture of this pane offered history at all (`depth` and
            // `space`, which the pane's `startHold` needs), read through the joining Mac's own channel.
            if (scroll !== null) {
              const pic = await sharing(j, 'screen', { sessionId: sRec, since: null });
              scroll.picture = pic.ok && pic.value !== null ? { depth: pic.value?.screen?.depth ?? null, spaced: typeof pic.value?.screen?.space === 'string' } : null;
            }
            // Back to live before the next screen: genuine notches down until the view is at the live rows.
            await waitFor(async () => {
              await wheelAt(j, sRec, 2_400).catch(() => false);
              const r = await kv(j, `rows(${J(sRec)})`).catch(() => null);
              return r !== null && r.viewportY >= r.baseY ? true : null;
            }, 15_000, 300);
            if ((await open(sStd)) === null) throw new Error("the stand-in's pane never mounted a terminal");
            await tell(ids.std, [{ op: 'idle' }]);
            screens.idle = await compare(sStd, ids.std);
            await tell(ids.std, [{ op: 'press', command: 'ls p378' }]);
            await sleep(400);
            screens.ask = await compare(sStd, ids.std);
            await tell(ids.std, [{ op: 'alt', then: { op: 'idle' } }]);
            await sleep(400);
            screens.alt = await compare(sStd, ids.std);
            // THE QUESTION IS CLOSED AS CLAUDE CODE CLOSES ONE (the probe review): the `press` above posted a
            // PermissionRequest (hooks.ts: `needs_input`), and the screens after it were redrawn with NO hook,
            // which no real Claude Code does. In the fourth app run of 2026-12-02 every PH point after this arm
            // waited its 90 s and never settled, and the owner's manifest's last status for this session read
            // `needs_input`; a session the door reads as waiting is offered no message (`canSay`), which is
            // the line LV's `say` waits for. A short turn ends the question the agent's own way: `work` posts
            // `Stop` when it ends (hooks.ts: `idle`), then draws the idle prompt.
            await tell(ids.std, [{ op: 'alt', on: false, then: { op: 'work', ms: 300 } }]);
            arm('RD', { screens, colours, scroll });
          });

          // ------------------------------------------------------------ R0
          await armSafely('R0', async () => {
            if ((await open(sRec)) === null) throw new Error("the recorder's pane never mounted");
            await sleep(800);
            const focused = (await kv(j, `focus(${J(sRec)})`).catch(() => false)) === true;
            const c0 = await counters(o);
            const r0 = await jrec();
            const from = hr();
            const keys = 'abcdefghijklmnopqrstuvwxyz0123456789'.repeat(3).slice(0, 100);
            if (focused) {
              await typeText(j, keys, 10);
              await kv(j, `paste(${J(sRec)}, ${J(PASTE_TEXT)})`).catch(() => false);
              await press(j, keyOf('1'));
            }
            await sleep(1_500);
            const c1 = await counters(o);
            const r1 = await jrec();
            const strip = await kv(j, `strip(${J(FROM)})`).catch(() => null);
            // THE RECORDERS' OWN LIFE (the probe review), read after the zeros above: the http hook must hold
            // this Mac's own /pair from JN (the same hook the write requests are counted by), and the invoke
            // recorder must count one read asked of it now (the same wrapper the write calls are counted by).
            const httpLive = (r1?.http ?? []).some((x) => x.method === 'POST' && x.path === '/pair');
            await rev(j, 'window.gmux.sharing.joins()');
            const r2 = await jrec();
            const ipcLive = (r2?.counts?.['sharing:joins'] ?? 0) > (r1?.counts?.['sharing:joins'] ?? 0);
            arm('R0', {
              focused,
              owner: c0 === null || c1 === null ? { live: false } : { live: counterLive, writes: c1.req.slice(c0.req.length).filter(([r]) => WRITE_ROUTES.includes(r)).length },
              joiner: { ipc: Object.fromEntries(SHARING_WRITES.map((ch) => [ch, (r1?.counts?.[ch] ?? 0) - (r0?.counts?.[ch] ?? 0)])), writeRequests: (r1?.http ?? []).slice((r0?.http ?? []).length).filter((x) => x.method === 'POST' && WRITE_ROUTES.some((w) => x.path === `/v1/${w}`)).length, httpLive, ipcLive },
              recorderBytes: recorderReads(from) === null ? null : recorderHex(from).length / 2,
              strip
            });
          });

          // ------------------------------------------------------------ LV
          await armSafely('LV', async () => {
            const out = {};
            const proposed = await sharing(o, 'proposeRaise', joinedDevice);
            const lines = proposed.ok && proposed.value !== null ? proposed.value.lines : null;
            const confirmed = lines === null ? { ok: false } : await sharing(o, 'confirmRaise', { device: joinedDevice, linesRead: lines, hashRead: proposed.value.hash });
            const door = await status(o);
            out.raise = { linesReadWrite: Array.isArray(lines) && lines.some((l) => l.includes('read and write to the Claude Code sessions in')), allowed: confirmed.ok === true, confirmState: door?.confirmState ?? null };
            await open(sRec);
            out.strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === STRIP_RW ? STRIP_RW : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            // keys
            {
              await kv(j, `focus(${J(sRec)})`).catch(() => false);
              const from = hr();
              const before = (await jrec())?.writes?.length ?? 0;
              await typeText(j, 'p378k', 40);
              const done = await waitFor(() => (recorderHex(from).includes(Buffer.from('p378k').toString('hex')) ? true : null), 15_000, 200);
              const after = await jrec();
              out.keys = { landed: done === true, writes: (after?.writes ?? []).slice(before).map((w) => w.outcome), at: Date.now() };
            }
            // paste, bracketed
            {
              const from = hr();
              await kv(j, `paste(${J(sRec)}, ${J(PASTE_TEXT)})`).catch(() => false);
              const want = Buffer.from(`\u001b[200~${PASTE_TEXT}\u001b[201~`).toString('hex');
              out.paste = { bracketed: (await waitFor(() => (recorderHex(from).includes(want) ? true : null), 15_000, 200)) === true };
            }
            // his header names the Mac and the minute of the keys write
            {
              await value(o, `window.__gmuxP95.select(${J(ids.rec)})`).catch(() => null);
              const want = joinedLabel === null ? null : `${joinedLabel} wrote `;
              const text = await waitFor(async () => {
                const t = await kv(o, 'bodyText()').catch(() => '');
                return want !== null && t.includes(want) ? t : null;
              }, 20_000, 500);
              const m = text === null || want === null ? null : new RegExp(`${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\d{2}:\\d{2})`).exec(text);
              const minutes = [clockOf(out.keys?.at ?? Date.now()), clockOf((out.keys?.at ?? Date.now()) - 60_000), clockOf((out.keys?.at ?? Date.now()) + 60_000)];
              out.header = { matches: m !== null && minutes.includes(m[1]), words: m === null ? 99 : wordsOf(`${joinedLabel} wrote ${m[1]}`) };
            }
            // say: one line at the stand-in's empty prompt
            {
              // The agent's own idle, ended by its own `Stop` (see RD's last step), so the door's say gate
              // (reply/gate.ts: idle or running) and its reader (`canSayOver`: the agent's registry idle, the
              // prompt empty) can say yes; then the DOOR'S OWN offer is read before the pane is held to
              // drawing its line (the probe review: a pane that draws no line over a door that offers no
              // message is right, and must not read as the pane's failure).
              await tell(ids.std, [{ op: 'work', ms: 300 }]);
              await open(sStd);
              const offeredSay = await waitFor(async () => {
                const s = await sharing(j, 'session', sStd);
                return s.ok && (s.value?.session?.reply ?? s.value?.reply)?.canSay === true ? true : null;
              }, 30_000, 500);
              const ready = await waitFor(async () => ((await kv(j, `sayInput(${J(sStd)})`).catch(() => false)) ? true : null), 30_000, 500);
              const from = hr();
              if (ready) {
                await typeText(j, SAY_TEXT, 25);
                await press(j, keyOf('\r'));
              }
              await waitFor(() => ((logFrom(ids.std, from) ?? []).some((l) => l.kind === 'submitted') ? true : null), 15_000, 200);
              await sleep(500);
              const subs = (logFrom(ids.std, from) ?? []).filter((l) => l.kind === 'submitted');
              out.say = { offered: offeredSay === true, submits: subs.length, text: subs.length === 1 && subs[0].hex === Buffer.from(SAY_TEXT).toString('hex'), inputDrawn: ready === true };
              await waitFor(async () => (stateOf(ids.std)?.mode === 'idle' ? true : null), 20_000, 300);
            }
            // choose: a digit on the stand-in's question
            {
              const before = (await jrec())?.counts ?? {};
              await tell(ids.std, [{ op: 'press', command: 'ls p378 choose' }]);
              await sleep(1_200);
              const offered = await waitFor(async () => {
                const s = await sharing(j, 'session', sStd);
                return s.ok && ((s.value?.session?.reply ?? s.value?.reply)?.pressable ?? []).length > 0 ? true : null;
              }, 20_000, 500);
              const from = hr();
              await kv(j, `focus(${J(sStd)})`).catch(() => false);
              if (offered) await press(j, keyOf('1'));
              await waitFor(() => ((logFrom(ids.std, from) ?? []).some((l) => l.kind === 'commit') ? true : null), 15_000, 200);
              await sleep(500);
              const after = (await jrec())?.counts ?? {};
              out.choose = { offered: offered === true, commits: (logFrom(ids.std, from) ?? []).filter((l) => l.kind === 'commit').length, chooseCalls: (after['sharing:choose'] ?? 0) - (before['sharing:choose'] ?? 0), keysCalls: (after['sharing:keys'] ?? 0) - (before['sharing:keys'] ?? 0) };
              // Closed the agent's own way, as RD's question is (a commit posts PostToolUse and draws idle with
              // no Stop, and an uncommitted question posts nothing): `work` ends in `Stop`, so PH can settle.
              await tell(ids.std, [{ op: 'work', ms: 300 }]);
            }
            // outside the scope: the four writes at the P1 shell, the P2 Claude Code and an id nobody has
            {
              const joinId = String(sStd).split(':')[1];
              const shellBefore = captureOf(ids.shell);
              const from = hr();
              out.outside = [];
              for (const [kind, owned] of [['shell', ids.shell], ['two', ids.two], ['nobody', UNKNOWN]]) {
                const sid = `share:${joinId}:${owned}`;
                for (const verb of LEVEL_WRITES) {
                  const arg = verb === 'keys' ? { sessionId: sid, keys: [{ t: 'x' }], turn: FIXTURE_Q, dialog: null } : verb === 'paste' ? { sessionId: sid, text: 'x', turn: FIXTURE_Q, dialog: null } : verb === 'say' ? { sessionId: sid, text: 'hello' } : { sessionId: sid, question: FIXTURE_Q, mark: 'abcdefabcdef', marker: '1' };
                  const got = await sharing(j, verb, arg);
                  const parent = parsedOrNull(paReading?.unknown?.[OUTSIDE_BODY_OF[verb]]?.body ?? '');
                  out.outside.push({ kind, verb, same: got.ok && parent !== null && outcomeOf(got.value) === outcomeOf(parent) });
                }
              }
              await sleep(800);
              const two = logFrom(ids.two, from) ?? [];
              out.outsideBytes = two.filter((l) => l.kind === 'read').length + (recorderReads(from) ?? []).length;
              out.shellPane = J(trimRows(shellBefore)) === J(trimRows(captureOf(ids.shell)));
            }
            arm('LV', out);
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'LV');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ LW
          await armSafely('LW', async () => {
            await open(sRec);
            await kv(j, `focus(${J(sRec)})`).catch(() => false);
            const from = hr();
            let lowered = 0;
            let loweredHr = 0n;
            const typing = (async () => {
              for (let i = 0; i < 60; i += 1) {
                await press(j, keyOf('w'));
                await sleep(100);
              }
            })();
            await sleep(1_500);
            const r = await sharing(o, 'setLevel', { device: joinedDevice, level: 'read' });
            lowered = Date.now();
            loweredHr = hr();
            await typing;
            await sleep(1_000);
            const w = (await jrec())?.writes ?? [];
            const firstAfter = w.filter((x) => x.ch === 'sharing:keys' && x.at >= lowered).sort((a, b) => a.at - b.at)[0] ?? null;
            const bytesAfter = (recorderReads(loweredHr + 1_500_000_000n) ?? []).filter((x) => Buffer.from(x.hex, 'hex').includes(0x77)).length;
            const strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === stripRead(FROM) ? stripRead(FROM) : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            arm('LW', { lowered: r.ok, landedBefore: (recorderReads(from) ?? []).filter((x) => BigInt(x.t) < loweredHr && Buffer.from(x.hex, 'hex').includes(0x77)).length, firstAfter: firstAfter === null ? null : { refused: firstAfter.outcome !== 'done', outcome: firstAfter.outcome ?? null }, bytesAfter, strip });
          });

          // ------------------------------------------------------------ J2
          await armSafely('J2', async () => {
            const out = {};
            const doorOf = (l) => ({ port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp });
            // The control: a fresh link of this file's own, joined and read, then removed.
            {
              const made = await sharing(o, 'proposeShare', folder);
              const draft = made.ok ? made.value : null;
              const res = draft === null ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
              const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
              if (l?.ok) {
                secrets.push(secretForms(l.ps));
                sec.confirmCalls += 1;
                const phone = phoneLib.makePhone(LABEL_CONTROL, l.dx);
                const keys = keysOfPhone(phone);
                const answer = await phoneLib.present(doorOf(l), sealShare(l.ps, keys));
                const word = phoneLib.pairAnswerOf(answer);
                const adopted = word.state === 'allowed' ? phoneLib.adoptCertificate(phone, word.cert) : { ok: false };
                const read = adopted.ok ? await phoneLib.signedGet(phone, doorOf(l), '/v1/sessions') : { status: 0 };
                const st = await sharing(o, 'status');
                const mac = st.ok ? (st.value.macs ?? []).find((m) => m.device === phone.id) : null;
                const removed = mac ? await sharing(o, 'removeMac', mac.device) : { ok: false };
                out.control = { allowed: word.state === 'allowed', certKey: adopted.ok === true, read: read.status, removed: removed.ok === true && !(removed.value?.macs ?? []).some((m) => m.device === phone.id) };
              } else out.control = { allowed: false };
            }
            const snapshot = async () => ({ record: recordSha(), store: (await ownerStore(o)).sha ?? null, macs: J(((await sharing(o, 'status')).value?.macs ?? []).map((m) => m.device).sort()) });
            out.before = await snapshot();
            const presentWith = async (ps) => {
              const phone = phoneLib.makePhone('p378 second', link1.dx);
              const keys = keysOfPhone(phone);
              const a = await phoneLib.present(doorOf(link1), sealShare(ps, keys));
              // `handshook` and the error say whether a 0 reached his door (see `answered`).
              return { status: a.status, body: a.body ?? '', handshook: a.handshook === true, error: typeof a.error === 'string' ? a.error.slice(0, 120) : null };
            };
            out.same = await presentWith(link1.ps);
            out.forged = await presentWith(randomBytes(16).toString('base64url'));
            out.after = await snapshot();
            arm('J2', out);
          });

          // ------------------------------------------------------------ CX
          await armSafely('CX', async () => {
            const shareOnce = async () => {
              const recordBefore = recordSha();
              const made = await sharing(o, 'proposeShare', folder);
              const draft = made.ok ? made.value : null;
              const res = draft === null ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
              const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
              if (l?.ok) {
                secrets.push(secretForms(l.ps));
                sec.confirmCalls += 1;
              }
              return { recordBefore, recordShared: recordSha(), link: l?.ok ? l : null, invite: res.value?.invite ?? null };
            };
            const presentLink = async (l) => {
              const phone = phoneLib.makePhone('p378 late', l.dx);
              const keys = keysOfPhone(phone);
              const a = await phoneLib.present({ port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp }, sealShare(l.ps, keys));
              return { status: a.status, body: a.body ?? '', handshook: a.handshook === true, error: typeof a.error === 'string' ? a.error.slice(0, 120) : null };
            };
            const second = await shareOnce();
            if (second.link === null) throw new Error('the second Share made no link');
            const st2 = await sharing(o, 'status');
            const inviteId = second.invite ?? (st2.value?.invites ?? [])[0]?.id ?? null;
            const cancelled = await sharing(o, 'cancelInvite', inviteId);
            second.cancel = cancelled.ok && !((cancelled.value?.invites ?? []).some((i) => i.id === inviteId)) ? 'cancelled' : 'not';
            second.recordAfter = recordSha();
            second.presented = await presentLink(second.link);
            const third = await shareOnce();
            if (third.link === null) throw new Error('the third Share made no link');
            await mev(o, `(() => { const r = globalThis.__p378o; const real = r.realNow; Date.now = () => real() + ${String(CLOCK_SHIFT_MS)}; r.shifted = true; return true; })()`);
            third.clockMoved = true;
            try {
              third.presented = await presentLink(third.link);
              await sleep(500);
            } finally {
              await mev(o, '(() => { const r = globalThis.__p378o; Date.now = r.realNow; r.shifted = false; return true; })()');
            }
            third.recordAfter = recordSha();
            const left = await sharing(o, 'status');
            const clockRestored = (await mev(o, 'Math.abs(Date.now() - globalThis.__p378o.realNow()) < 1000 && globalThis.__p378o.shifted === false')) === true;
            const strip = (x) => ({ recordBefore: x.recordBefore, recordShared: x.recordShared, recordAfter: x.recordAfter, cancel: x.cancel, presented: x.presented, clockMoved: x.clockMoved });
            arm('CX', { second: strip(second), third: strip(third), invitesAfter: left.ok ? (left.value.invites ?? []).length : null, clockRestored });
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'CX');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ RM
          await armSafely('RM', async () => {
            await open(sRec);
            await sleep(1_000);
            const openBefore = joinerRelay.open();
            const want = noticeOf(joinedLabel, PROJECT_NAME);
            // Only three notices are drawn at once, so every other sticky one is dismissed first (never Removed).
            for (let i = 0; i < 5 && (await kv(o, 'toasts()').catch(() => [])).every((t) => t.text !== want); i += 1) await kv(o, `dismissOthers(${J(want)})`).catch(() => 0);
            const clicked = (await kv(o, `toastAction(${J(want)}, 'Remove')`).catch(() => false)) === true;
            const cut = await waitFor(() => (openBefore.every((x) => x.closedAt !== null) ? true : null), 15_000, 250);
            const st = await sharing(o, 'status');
            const strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === stripGone(FROM) ? stripGone(FROM) : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            const door = await status(o);
            const phone = await ask(A, 'GET', '/v1/blocked', null);
            arm('RM', { clicked, macsAfter: st.ok ? (st.value.macs ?? []).length : null, heldCut: cut === true && openBefore.length > 0, strip, door: door === null ? null : { confirmState: door.confirmState, state: door.state }, phoneRead: phone.status });
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'RM');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ SEC, the joining Mac's half
          {
            const forms = secrets.flatMap((s) => s.text);
            try {
              sec.ipc.joiner = JSON.parse(await mev(j, `(() => { const r = globalThis.__p378j; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let hits = 0; for (const a of r.ipc.answers) if (forms.some((f) => a.text.includes(f))) hits += 1; return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, hits, protocol: r.protocol.length }); })()`));
            } catch {
              sec.ipc.joiner = { whole: false };
            }
            try {
              // The joining copy's own store (D30), opened in its own main whichever of the seal's shapes it holds.
              sec.joinerStore = JSON.parse(await mev(j, `(() => { const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const { app, safeStorage } = r('electron'); const file = path.join(app.getPath('userData'), 'gmux', 'sharing', 'shared.json'); let raw; try { raw = fs.readFileSync(file); } catch (e) { return JSON.stringify({ read: false }); } const tries = []; try { const o = JSON.parse(raw.toString('utf8')); for (const k of ['sealed', 'seal', 'data']) if (typeof o[k] === 'string') tries.push(Buffer.from(o[k], 'base64')); } catch (e) { } tries.push(Buffer.from(raw.toString('utf8').trim(), 'base64'), raw); let opened = null; for (const b of tries) { try { const t = safeStorage.decryptString(b); if (t.startsWith('gmux-shared-v1:')) { opened = t; break; } } catch (e) { } } const forms = ${J(forms)}; const text = raw.toString('utf8') + (opened || ''); return JSON.stringify({ read: true, opened: opened !== null, holds: forms.some((f) => text.includes(f)) }); })()`));
            } catch {
              sec.joinerStore = { read: false };
            }
            // `ps -E` of this run's processes only: read the table, keep the pids that name this run or are the apps.
            const table = processTable();
            const ours = [...table.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || r.command.includes(OWNER.short) || r.command.includes(JOINER.short) || apps.has(r.pid) || shims.has(r.pid)));
            let hits = 0;
            // The run's own control variable, which every launch carries: `ps -E` must show it in at least one
            // process, or a secret in an environment would not have been seen either (the probe review).
            let controls = 0;
            for (let i = 0; i < ours.length; i += 40) {
              const pids = ours.slice(i, i + 40).map((r) => String(r.pid));
              const e = run('/bin/ps', ['-E', '-ww', '-o', 'pid=,command=', '-p', pids.join(',')], { timeout: 20_000 });
              for (const line of String(e.stdout ?? '').split('\n')) {
                if (holdsSecret(line, secrets)) hits += 1;
                if (line.includes(PS_CONTROL)) controls += 1;
              }
            }
            sec.ps = { processes: ours.length, hits, controls };
          }
        },
        { namesSocket: true, cold: true }
      );

      // ------------------------------------------------------------ SEC, the owner's half
      try {
        const forms = secrets.flatMap((s) => s.text);
        sec.ipc.owner = JSON.parse(await mev(o, `(() => { const r = globalThis.__p378o; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let outside = 0; let confirmHits = 0; for (const a of r.ipc.answers) { const hit = forms.some((f) => a.text.includes(f)); if (!hit) continue; if (a.ch === 'sharing:confirmShare') confirmHits += 1; else outside += 1; } return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, outside, confirmHits, confirmCalls: r.ipc.counts['sharing:confirmShare'] || 0, protocol: r.protocol.length }); })()`));
      } catch {
        sec.ipc.owner = { whole: false };
      }
    },
    { namesSocket: true }
  );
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
  rmSync(COLD_LINK, { force: true });
  const leaked = watch === null ? [] : safely('the Tailscale watcher', () => watch.stop(), []);
  for (const copy of [OWNER, JOINER]) {
    if (copy.ts !== null) {
      const ended = safely(`the ${copy.role}'s Tailscale stand-in`, () => endStandinProcesses(copy.ts.dir, 1_500), { ended: [], left: ['unknown'] });
      standinsEnded = { ended: [...standinsEnded.ended, ...ended.ended], left: [...standinsEnded.left, ...ended.left] };
    }
    if (copy.dns !== null) await copy.dns.close().catch((err) => (report.ending ??= []).push(`the ${copy.role}'s DNS stand-in: ${String(err?.message ?? err)}`));
  }
  await joinerRelay.close().catch(() => undefined);
  await secondRelay.close().catch(() => undefined);
  // Every agent stand-in this run started, each read again before it is signalled; never by pattern.
  const helloPids = new Set(safely("the stand-ins' hellos", () => hellos(STANDIN_DIR), []).flatMap((h) => [Number(h.pid), Number(h.runnerPid)]).filter((p) => Number.isInteger(p) && p > 1));
  const ours = (rows, pid) => {
    const command = rows.get(pid)?.command ?? '';
    if (pid === process.pid || command === '') return false;
    return command.includes(RUN) || command.includes(OWNER.short) || command.includes(JOINER.short) || (helloPids.has(pid) && command.includes(STANDIN_PATH));
  };
  const table = processTable();
  const pids = [...new Set([...helloPids, ...table.keys()])].filter((p) => Number.isInteger(p) && p > 1 && ours(table, p));
  for (const pid of pids) {
    if (!ours(processTable(), pid)) continue;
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
  const runLeft = [...after.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || r.command.includes(OWNER.short) || r.command.includes(JOINER.short))).length;
  const electronsLeft = [...after.values()].filter((r) => r.command.includes(OWNER.profile) || r.command.includes(JOINER.profile) || ((shims.has(r.pid) || apps.has(r.pid)) && /[Ee]lectron|Tortie/.test(r.command))).length;
  // A server gone answers with a status that is not 0; a tmux that never ran (no binary, a timeout) answers
  // nothing, which says nothing about the servers (the probe review: `null !== 0` read as gone).
  const socketAsks = [OWNER, JOINER].map((copy) => run('tmux', ['-L', copy.socket, 'list-sessions'], { env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp }, timeout: 10_000 }));
  const socketsRead = socketAsks.every((r) => r.error === undefined && Number.isInteger(r.status));
  const socketsGone = socketsRead && socketAsks.every((r) => r.status !== 0);
  // SEC, the files: every file under both profiles and HOMEs, a planted control first.
  if (on('SEC') && secrets.length > 0) {
    // THE CONTROLS (the probe review): a control secret, in its base64url form, planted in a file in EACH of
    // the four roots, found by the same `holdsSecret` the real secrets are searched with, so a root the walk
    // never reached, or a reader that finds nothing, reads UNREADABLE rather than "no file holds one". A file
    // the walk could not read is counted, never skipped in silence.
    const ROOTS = [OWNER.profile, JOINER.profile, OWNER.home, JOINER.home];
    for (const root of ROOTS) safely(`the search control under ${root.slice(RUN.length)}`, () => writeFileSync(join(root, CONTROL_FILE), `control ${FILE_CONTROL.text[0]}\n`));
    const hits = [];
    let files = 0;
    let skipped = 0;
    const controlIn = new Set();
    const walk = (root, dir) => {
      let names = [];
      try {
        names = readdirSync(dir);
      } catch {
        skipped += 1;
        return;
      }
      for (const n of names) {
        const p = join(dir, n);
        let st;
        try {
          st = lstatSync(p);
        } catch {
          skipped += 1;
          continue;
        }
        if (st.isDirectory()) walk(root, p);
        else if (st.isFile()) {
          if (st.size > 256 * 1024 * 1024) {
            skipped += 1;
            continue;
          }
          let b;
          try {
            b = readFileSync(p);
          } catch {
            skipped += 1;
            continue;
          }
          files += 1;
          if (n === CONTROL_FILE && holdsSecret(b, [FILE_CONTROL])) controlIn.add(root);
          if (holdsSecret(b, secrets)) hits.push(p.slice(RUN.length));
        }
      }
    };
    for (const root of ROOTS) walk(root, root);
    arm('SEC', {
      secrets: secrets.length,
      files: { searched: files, hits, roots: ROOTS.length, controls: controlIn.size, skipped },
      ps: sec.ps ?? { hits: null },
      ipc: { owner: { whole: sec.ipc.owner?.whole === true, outside: sec.ipc.owner?.outside ?? null, confirmHits: sec.ipc.owner?.confirmHits ?? null, confirmCalls: sec.ipc.owner?.confirmCalls ?? null }, joiner: { whole: sec.ipc.joiner?.whole === true, hits: sec.ipc.joiner?.hits ?? null } },
      store: sec.store,
      joinerStore: sec.joinerStore ?? { read: false }
    });
  }
  if (on('PH')) arm('PH', { h0: h0Reads, points });
  const m = manifestSessions(join(OWNER.profile, 'gmux', 'manifest.db'));
  const SHELLS = safely('/etc/shells', () => readFileSync('/etc/shells', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/')), ['/bin/zsh', '/bin/bash', '/bin/sh']);
  const outside = m.read ? m.rows.filter((row) => !(within(RUN, row.argv0) || (row.agent === 'shell' && (row.argv0 === null || SHELLS.includes(row.argv0))))).map((row) => ({ id: row.id, agent: row.agent, argv0: row.argv0 })) : [];
  const history = { before: HISTORY_BEFORE, after: historyStat(), quiet: null };
  if (history.after !== history.before) {
    say(`his shell history moved across the run; starting nothing for ${String(HISTORY_QUIET_MS / 1000)} s and reading it again`);
    await sleep(HISTORY_QUIET_MS);
    history.quiet = { again: historyStat(), waitedMs: HISTORY_QUIET_MS };
  }
  const spawnLeaks = spawnLog.filter((l) => /lsregister|^\/usr\/bin\/open\b|^open\b|osascript|tortie:/.test(l)).length;
  arm('RUN', {
    tailscalePreflights,
    dnsPreflights,
    agentsHeld,
    resolved: resolvedOk,
    hiddenUnresolved,
    manifest: { read: m.read, rows: m.rows.length, outside, why: m.why },
    realTailscale: leaked.length,
    forbidden: [OWNER, JOINER].reduce((n, copy) => n + (copy.ts === null ? 0 : copy.ts.forbidden().length), 0),
    standinLeft: standinsEnded.left.length,
    agentsLeft,
    runLeft,
    electronsLeft,
    socketsRead,
    socketsGone,
    census: censusRead.length === 0 ? null : censusRead,
    history,
    // Both mains' recorders read whole, or their 0 protocol calls say nothing (the probe review).
    protocolRead: sec.ipc.owner?.whole === true && Number.isInteger(sec.ipc.owner?.protocol) && sec.ipc.joiner?.whole === true && Number.isInteger(sec.ipc.joiner?.protocol),
    protocolCalls: (sec.ipc.owner?.protocol ?? 0) + (sec.ipc.joiner?.protocol ?? 0),
    spawnLeaks
  });
  for (const id of ['PA', 'H0', ...[...ARMS].filter((x) => GRADERS[x] !== undefined), 'RUN']) {
    if (report.arms.some((a) => a.id === id)) continue;
    if (report.error === undefined) cannotRead(id, 'the run never read it');
    else report.arms.push({ id, ok: null, said: 'not read: the run stopped before it' });
  }
  report.load.end = load();
  report.ms = Date.now() - t0;
  safely('the report', () => {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, 'probe-p378.json'), `${JSON.stringify(report, (_k, v) => (typeof v === 'bigint' ? String(v) : v), 2)}\n`, { mode: 0o600 });
  });
  for (const copy of [OWNER, JOINER]) safely(`the ${copy.role}'s TMPDIR`, () => rmSync(copy.short, { recursive: true, force: true }));
  if (!KEEP) safely('the scratch world', () => rmSync(RUN, { recursive: true, force: true }));
  else say(`kept ${RUN} (P378_KEEP=1): the stand-ins' logs under ${STANDIN_DIR}; the report in ${OUT}`);
}

say(`${String(report.arms.filter((a) => a.ok === true).length)} arm(s) passed, ${String(failures)} failed, ${String(unreadable)} could not be read; ${String(Math.round((Date.now() - t0) / 1000))} s, load ${load()}`);
if (agentsRefused) say('a launch was refused because an agent other than the stand-ins could have run: no run, exit 2');
process.exit(agentsRefused ? 2 : failures > 0 ? 1 : unreadable > 0 ? 2 : 0);
