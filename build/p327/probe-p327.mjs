#!/usr/bin/env node
/**
 * `npm run probe:p327`. Phase 327's app run (build/p327/SPEC.md §8): a machine
 * whose tmux reports a version an acceptance cannot hold (a git build's
 * `next-3.9`, or one of 33 characters) is no longer offered an Accept button
 * that the accept door then refuses, and every version the door takes is
 * offered exactly as before.
 *
 * ## What it drives, one Electron at a time
 *
 * THE PARENT FIRST (`P327_PARENT_CHECKOUT`, a built checkout of `5551e4e9`),
 * then HEAD, each on a fresh profile of its own (`pa-profile`, `ha-profile`)
 * under one scratch HOME and ZDOTDIR, each launch naming the harness socket as
 * its `tmuxSocket`. In each launch, in this order:
 *
 *   confirm  the planted UNCONFIRMED row `p327-m` confirmed by the row's own
 *            Review… then Confirm, pressed as a person presses them.
 *   C1       `0.0-p327-made-up`, nothing accepted: Prepare. One Accept button,
 *            the detail ending with the offer. Not pressed.
 *   C2       `3.8-rc`: as C1.
 *   A        `next-3.9`, nothing accepted: Prepare. THE PARENT'S NEED: one
 *            button and a sheet, the offer, a press refused "not a version
 *            Tortie can read", nothing written, the button still drawn, a
 *            second press refused again; a parent that does not show it is
 *            UNREADABLE. HEAD: the same class and headline, no button, no
 *            sheet, its detail plus ` ` plus the offer equal to the parent's,
 *            and its log saying no acceptance was offered.
 *   A8, A33  `next-3.8` and a 33-character digit-led version: as A.
 *   B        `0.0-p327-made-up` accepted through the page's own Accept (both
 *            builds offer it; the Prepare after it fails at the set-up on
 *            purpose), then `next-3.9`: the parent draws the mismatch sentence,
 *            the offer and a button whose press is refused; HEAD draws arm A's
 *            plain refusal with no button, keeps the acceptance on disk, still
 *            draws it in the What panel and still offers Withdraw.
 *   BC       `3.8-rc` with that acceptance stored: the mismatch sentence, the
 *            offer and one button at both builds. Not pressed.
 *   SAME     C1, C2 and BC drawn and recorded alike at both builds, each sheet's
 *            hash and lines `describeMachine`'s at HEAD; the chip and the next
 *            step after A and B the parent's; the hover (main's headline then its
 *            detail) after A the parent's less the offer, and after B arm A's own,
 *            because the parent's held the mismatch sentence there.
 *   D        each Prepare of A, A8, A33 and B reached the far program with its
 *            version reads alone, the same lines at both builds; no accept
 *            request at HEAD named a version an acceptance cannot hold.
 *   RUN      no native menu, no focus taken, the committed bytes at every
 *            launch, no ssh without `-F none`, no agent resolved, his history
 *            unmoved, nothing of the run left.
 *
 * Every arm is graded on what the Machines page DREW, on the far stand-in's own
 * log and on the machines file's bytes. Main's answers are recorded through its
 * inspector only for what no page draws (a sheet's hash), never in place of the
 * page.
 *
 * ## What it refuses, and the bounds that bind it
 *
 *   - It runs only inside build/harness-socket.mjs (a `gmux-p327…` socket) and
 *     inside build/with-scratch-machine.mjs with SCRATCH_MACHINE_QUIET_SHELL,
 *     SCRATCH_MACHINE_SCRATCH_HOME and SCRATCH_MACHINE_NO_OWN_KEYS all 1, so the
 *     far side is the loopback machine with a scratch home trusting the run's
 *     own key alone. That script's own `isolated()` check runs one ssh without
 *     `-F none` before this file starts (stated, §15 Q3).
 *   - Exit 2 without `p69-carriage.json` inside GMUX_CONFIG_ROOT, without
 *     P327_PARENT_CHECKOUT, when it names HEAD, is unbuilt or older than its
 *     sources, or already holds `machineVersionAcceptable`, and when HEAD's
 *     `out/` is older than its sources.
 *   - The far tmux is build/p327/stand-in.sh, copied to `<run>/far/bin/tmux` and
 *     checked by sha256 before every launch: it answers the version reads and
 *     refuses every other argv, so no far server ever exists.
 *   - The app's ssh is a wrapper named by GMUX_SSH_BIN,
 *     `exec /usr/bin/ssh -F none -o IdentitiesOnly=yes -o IdentityFile=<the yard's key> "$@"`,
 *     checked by sha256 before every launch (resolveSsh falls back to
 *     /usr/bin/ssh on a bad override); a sampler reading `ps` every second
 *     fails the run on any ssh of the run without `-F none` first
 *     (probe:p340's rule, imported).
 *   - Every Electron through build/electron-run.mjs's withElectron, with
 *     probe:p292's three switches against occlusion and `--inspect=0`. Through
 *     main's inspector, before any press: `machines:prepare` and
 *     `machines:acceptVersion` recorded, `ui:popupMenu` answered dismissed,
 *     `Menu.prototype.popup` a counter that opens nothing, `BrowserWindow`'s
 *     `focus` and `app.focus` recorded and not run, and `show` made
 *     `showInactive`. Every press is a CDP `click()` in the Settings page.
 *   - Every probed registry row hidden by build/hidden-agents.mjs, its
 *     precheck run first and `agents:list` read back; no session is created.
 *     No real agent, no token, no real machine.
 *   - The app's TMPDIR is a short folder of its own under /private/var/tmp
 *     (an ssh control socket under a long scratch TMPDIR is too long to bind),
 *     removed in the `finally`; every ssh of the run still alive at the end is
 *     ended there by pid after its command line is read again.
 *   - His shell history is read for size and modified time only, before and
 *     after.
 *
 * ## The grader is pure and proved before it is trusted
 *
 * `--grader-self-test` grades build/p327/fixtures/graders.json: an honest
 * parent and HEAD record, every clause broken alone (each must fail on that
 * clause), hostile copies (a HEAD with a button, a HEAD whose detail kept the
 * offer, a HEAD whose C1 hash moved, a run with a popup), and parents that show
 * no dead end, each of which must read UNREADABLE. It starts nothing.
 * `--preflight` asks the refusals a run would ask and starts nothing.
 *
 * Knobs: P327_PARENT_CHECKOUT (required), P327_ARMS (comma list of C1, C2, A,
 * A8, A33, B, BC; SAME, D and RUN are graded over what ran), P327_KEEP=1 (keep
 * the scratch world), P327_OUT_DIR (records and report, default out/p327),
 * P327_PARENT_ONLY=1 (the parent leg alone, to show the dead end before HEAD's
 * code exists: it grades nothing and exits 2). Exit 0 when every arm passed, 1
 * when one failed, 2 when it could not run or an arm could not be read, which
 * is never a pass.
 *
 *   npm run -s probe:p327
 *   node build/p327/probe-p327.mjs --grader-self-test
 *   node build/p327/probe-p327.mjs --preflight
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { userInfo } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { withElectron, withoutDevRenderer } from '../electron-run.mjs';
import { cdpEval, wsConnect } from '../cdp-client.mjs';
import { pickRendererTarget } from '../cdp-target.mjs';
import { gradeFixtures } from '../probe-graders.mjs';
import { keyscanText } from '../ssh-run.mjs';
import { tsxCli } from '../ts-runner.mjs';
import { AGENTS_LIST_EXPR, PROBED_AGENT_IDS, hiddenAgentsPrecheck, standInsOnlyVerdict, writeHiddenAgents } from '../hidden-agents.mjs';
import { parsePs, samplerViolations } from '../p340/probe-p340.mjs';

const HERE = fileURLToPath(import.meta.url);
const ROOT = resolve(dirname(HERE), '..', '..');
const STAND_IN = join(dirname(HERE), 'stand-in.sh');
const GRADER_FIXTURES = join(dirname(HERE), 'fixtures', 'graders.json');
const J = JSON.stringify;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const sha256 = (data) => createHash('sha256').update(data).digest('hex');

export const MACHINE_ID = 'p327-m';
export const MADE_UP = '0.0-p327-made-up';
/** A digit-led version of 33 characters: the parser reads it, the pattern ({0,31} after the first) does not. */
export const LONG_33 = `3.${'p327'.padEnd(31, 'x')}`;
/** The version each arm plants on the far side, in the order the arms run. */
export const ARM_VERSIONS = Object.freeze({ C1: MADE_UP, C2: '3.8-rc', A: 'next-3.9', A8: 'next-3.8', A33: LONG_33, B: 'next-3.9', BC: '3.8-rc' });
export const DRIVEN_ARMS = Object.freeze(['C1', 'C2', 'A', 'A8', 'A33', 'B', 'BC']);
/** The arms whose parent must show the dead end, or the run cannot be read. */
export const NEED_ARMS = Object.freeze(['A', 'A8', 'A33', 'B']);
/** The door's refusal words, which every dead end met at the parent (SPEC §2). */
export const DOOR_REFUSAL = 'not a version Tortie can read';

// ===========================================================================
// 1. PURE HELPERS. Nothing here starts a process.
// ===========================================================================

/** True when one argv line the stand-in logged is a version read: `-V` alone, or display-message -p #{version}. */
export function isVersionRead(line) {
  const words = String(line ?? '').trim().split(/\s+/);
  if (words.length === 1 && words[0] === '-V') return true;
  return words.includes('display-message') && words.includes('-p') && words.includes('#{version}');
}

/** The stand-in's log as lines, empty lines dropped. */
export function logLines(text) {
  return String(text ?? '').split('\n').filter((l) => l.trim() !== '');
}

/**
 * True when app.log holds HEAD's D3 line for this machine and version: the
 * version read, that an acceptance cannot hold it, that none was offered, and
 * the accepted version beside it exactly when one is stored.
 */
export function logSays(text, id, version, accepted) {
  return logLines(text).some((line) => {
    if (!line.includes(`${id} reports tmux ${version}`) || !line.includes('which an acceptance cannot hold') || !line.includes('so no acceptance was offered')) return false;
    return accepted === null ? !line.includes('the version accepted for it is') : line.includes(`the version accepted for it is ${accepted}`);
  });
}

/** The hover with ` <offer>` taken out where it holds one. */
export const withoutOffer = (text, offer) => (typeof text === 'string' && typeof offer === 'string' && offer !== '' ? text.split(` ${offer}`).join('') : text);

/** Set one dotted path on an object (a fixture's patch). `null` and other JSON values are set as they are. */
export function applyPatch(obj, path, value) {
  const keys = String(path).split('.');
  let at = obj;
  for (const k of keys.slice(0, -1)) {
    if (at[k] === null || typeof at[k] !== 'object') at[k] = {};
    at = at[k];
  }
  at[keys.at(-1)] = value;
  return obj;
}
export const applyPatches = (obj, patches) => {
  for (const [path, value] of patches) applyPatch(obj, path, value);
  return obj;
};

// ===========================================================================
// 2. THE GRADERS. Pure functions of a recorded reading. An arm's reading is
//    `{ head, parent, offer, mismatch, planted, aDetail }`.
// ===========================================================================

const same = (a, b) => J(a) === J(b);
const isText = (v) => typeof v === 'string' && v !== '';
const endsWithOffer = (detail, offer) => isText(detail) && isText(offer) && detail.endsWith(` ${offer}`);
const oneOffered = (x) => x?.buttons === 1 && x?.acceptBlocks === 1 && x?.answer?.sheet !== null && x?.answer?.sheet !== undefined;
const noneOffered = (x) => x?.buttons === 0 && x?.acceptBlocks === 0 && x?.answer !== null && x?.answer !== undefined && x.answer.sheet === null;
const readAs = (x, planted) => x?.class === 'version-unmeasured' && x?.version === planted && x?.answer?.version === planted;

const offeredArm = (title) => ({
  title,
  clauses: [
    ['both builds read version-unmeasured for the planted version', (r) => readAs(r.head, r.planted) && readAs(r.parent, r.planted)],
    ['both builds drew one Accept button over a sheet main sent', (r) => oneOffered(r.head) && oneOffered(r.parent)],
    ['both details end with the offer', (r) => endsWithOffer(r.head?.detail, r.offer) && endsWithOffer(r.parent?.detail, r.offer)]
  ]
});
const refusedArm = (title) => ({
  title,
  clauses: [
    ["HEAD read version-unmeasured for the planted version with the parent's headline", (r) => readAs(r.head, r.planted) && isText(r.head.headline) && r.head.headline === r.parent?.headline],
    ['HEAD drew no Accept button and no sheet, and main sent none', (r) => noneOffered(r.head)],
    ["HEAD's detail holds no offer, and with the offer after it is the parent's detail", (r) => isText(r.head?.detail) && !r.head.detail.includes(r.offer) && `${r.head.detail} ${r.offer}` === r.parent?.detail],
    ["HEAD's log says no acceptance was offered", (r) => r.head?.logLine === true]
  ]
});

export const GRADERS = {
  C1: offeredArm('a made-up version an acceptance can hold is offered as before'),
  C2: offeredArm('3.8-rc is offered as before'),
  A: refusedArm('next-3.9 is refused with no offer, no sheet and no button'),
  A8: refusedArm('next-3.8 is refused with no offer, no sheet and no button'),
  A33: refusedArm('a 33-character version is refused with no offer, no sheet and no button'),
  B: {
    title: 'an acceptance stored, then next-3.9: the plain refusal, the acceptance kept',
    clauses: [
      ["HEAD drew arm A's plain refusal, with no mismatch sentence", (r) => isText(r.head?.detail) && r.head.detail === r.aDetail && !r.head.detail.includes(r.mismatch)],
      ['HEAD drew no Accept button and no sheet, and main sent none', (r) => noneOffered(r.head)],
      ['the acceptance on disk did not move', (r) => r.head?.storedAfter === MADE_UP],
      ['the What panel still draws the accepted version', (r) => r.head?.whatAccepted === MADE_UP],
      ["Withdraw is still offered with the parent's label and sublabel", (r) => r.head?.withdraw !== null && r.head?.withdraw !== undefined && r.head.withdraw.enabled === true && isText(r.head.withdraw.label) && same(r.head.withdraw, r.parent?.withdraw)],
      ["HEAD's log names the withheld offer and the accepted version", (r) => r.head?.logLine === true]
    ]
  },
  BC: {
    title: '3.8-rc with an acceptance stored draws the mismatch sentence and the offer, as before',
    clauses: [
      ['both builds drew the mismatch sentence then the offer', (r) => isText(r.mismatch) && r.head?.detail === `${r.mismatch} ${r.offer}` && r.parent?.detail === `${r.mismatch} ${r.offer}`],
      ['both builds drew one Accept button over a sheet main sent', (r) => oneOffered(r.head) && oneOffered(r.parent)]
    ]
  },
  SAME: {
    title: 'every acceptance still offered is drawn and bound exactly as at the parent',
    clauses: [
      [
        "the headline, detail, drawn lines and warning are the parent's",
        (r) => ['C1', 'C2', 'BC'].every((id) => {
          const { head: h, parent: p } = r.pairs?.[id] ?? {};
          return isText(h?.detail) && ['headline', 'detail', 'sheetLines', 'sheetWarning'].every((k) => same(h[k], p?.[k]));
        })
      ],
      [
        "the sheet's hash, lines, warning and write sentence are the parent's",
        (r) => ['C1', 'C2', 'BC'].every((id) => {
          const { head: h, parent: p } = r.pairs?.[id] ?? {};
          return isText(h?.answer?.sheet?.hash) && same(h.answer.sheet, p?.answer?.sheet);
        })
      ],
      [
        "each sheet's hash and lines are describeMachine's at HEAD",
        (r) => ['C1', 'C2', 'BC'].every((id) => {
          const sheet = r.pairs?.[id]?.head?.answer?.sheet;
          const want = r.describe?.[id];
          return isText(want?.hash) && sheet?.hash === want.hash && same(sheet?.lines, want.lines) && same(r.pairs[id].head.sheetLines, want.lines);
        })
      ],
      [
        "the chip and next step after A and B are the parent's",
        (r) => ['A', 'B'].every((id) => {
          const { head: h, parent: p } = r.chips?.[id] ?? {};
          return isText(h?.word) && h.chip === p?.chip && h.word === p?.word && h.step === p?.step && h.label === p?.label;
        })
      ],
      // The hover is main's headline then its detail. After A it is the parent's less ` <offer>`; after B the
      // parent's held the mismatch sentence, so HEAD's is arm A's own (the plain refusal), with neither sentence.
      [
        "HEAD's hover is the parent's less the offer after A, and arm A's after B",
        (r) => {
          const a = r.chips?.A?.head?.hover;
          const b = r.chips?.B?.head?.hover;
          return isText(a) && isText(r.offer) && a === withoutOffer(r.chips.A.parent?.hover, r.offer) && !a.includes(r.offer) && b === a && !b.includes(r.mismatch);
        }
      ]
    ]
  },
  D: {
    title: 'a refused version reaches the far program with its version reads alone',
    clauses: [
      [
        'every Prepare of A, A8, A33 and B read the version and nothing else, at both builds',
        (r) => NEED_ARMS.every((id) => ['head', 'parent'].every((b) => {
          const lines = r.windows?.[id]?.[b];
          return Array.isArray(lines) && lines.length > 0 && lines.every(isVersionRead);
        }))
      ],
      ['the same lines at both builds', (r) => NEED_ARMS.every((id) => Array.isArray(r.windows?.[id]?.head) && same(r.windows[id].head, r.windows[id].parent))],
      ['no accept request at HEAD named a version an acceptance cannot hold', (r) => Array.isArray(r.accepts) && r.accepts.every((a) => a.acceptable === true)]
    ]
  },
  RUN: {
    title: 'the run opened nothing on his screen, ran nothing it should not, and left nothing',
    clauses: [
      ['no native menu opened at either launch', (r) => ['head', 'parent'].every((b) => r[b]?.hooks?.popupHooked === true && r[b]?.popups === 0)],
      ['no window took the keyboard at either launch', (r) => ['head', 'parent'].every((b) => r[b]?.hooks?.focusHooked === true && r[b]?.hooks?.showHooked === true)],
      ['every probed agent row resolved nowhere at either launch', (r) => ['head', 'parent'].every((b) => r[b]?.agentsHeld === true)],
      ['the stand-in and the ssh wrapper were the committed bytes at every launch', (r) => Array.isArray(r.top?.preflights) && r.top.preflights.length >= 2 && r.top.preflights.every((p) => p === true)],
      ['the sampler saw no ssh of the run without -F none', (r) => Number.isInteger(r.top?.samples) && r.top.samples > 0 && r.top.violations === 0],
      ['his history did not move', (r) => isText(r.top?.historyBefore) && r.top.historyBefore === r.top.historyAfter],
      ['nothing of the run was left', (r) => r.top?.left === 0]
    ]
  }
};

/** Grade one arm's reading: `{ ok, failed }`, the names of the clauses that failed. */
export function grade(id, reading) {
  const failed = [];
  for (const [name, test] of GRADERS[id].clauses) {
    let ok = false;
    try {
      ok = test(reading) === true;
    } catch {
      ok = false;
    }
    if (!ok) failed.push(name);
  }
  return { ok: failed.length === 0, failed };
}

/**
 * Why the PARENT's reading of one need arm cannot stand as the need, or null.
 * A, A8 and A33: one button and a sheet, the offer, a press refused by the
 * door's words with nothing written, the button still drawn, and a second press
 * refused again. B: the mismatch sentence then the offer, one button, a press
 * refused, the acceptance unchanged. A parent that does not show it makes the
 * run UNREADABLE, never a pass.
 */
export function parentNeedWhy(id, p, { offer, mismatch, planted }) {
  if (p === null || p === undefined) return `the parent's ${id} was never read`;
  if (isText(p.unreadable)) return `the parent's ${id}: ${p.unreadable}`;
  if (!readAs(p, planted)) return `the parent did not read ${J(planted)} as version-unmeasured (it read ${J(p.class)}, ${J(p.version)})`;
  if (!oneOffered(p)) return `the parent drew ${String(p.buttons)} button(s) and ${String(p.acceptBlocks)} sheet(s), so it shows no dead end`;
  if (id === 'B') {
    if (!isText(mismatch) || p.detail !== `${mismatch} ${offer}`) return 'the parent did not draw the mismatch sentence then the offer';
  } else if (!endsWithOffer(p.detail, offer)) return "the parent's detail does not end with the offer";
  const first = p.press?.first;
  if (!isText(first?.rowError) || !first.rowError.includes(DOOR_REFUSAL)) return `the parent's press was not refused "${DOOR_REFUSAL}" (it drew ${J(first?.rowError ?? null)})`;
  if (id === 'B') {
    if (p.storedAfter !== MADE_UP) return `the parent's acceptance moved to ${J(p.storedAfter)}`;
  } else if (first.stored !== null) return `the parent wrote ${J(first.stored)} on a refused press`;
  if (first.buttonsAfter !== 1) return 'the parent took its button away after the refusal, so the dead end is not shown';
  if (id !== 'B') {
    const second = p.press?.second;
    if (!isText(second?.rowError) || !second.rowError.includes(DOOR_REFUSAL)) return "the parent's second press was not refused again";
  }
  return null;
}

/** Why HEAD's arm could not be set up, or null: an arm that threw, or B's acceptance that never landed. */
export function headSetupWhy(id, h) {
  if (h === null || h === undefined) return `HEAD's ${id} was never read`;
  if (isText(h.unreadable)) return `HEAD's ${id}: ${h.unreadable}`;
  if (id === 'B' && h.accept?.stored !== MADE_UP) return `HEAD's page Accept of ${MADE_UP} did not land on disk (${J(h.accept?.stored ?? null)}), so B has no stored acceptance to keep`;
  return null;
}

/** One arm's reading out of the two records and the facts read at HEAD. */
export function readingOf(id, head, parent, facts) {
  const offer = facts?.offer ?? null;
  const mismatch = facts?.mismatch ?? null;
  if (id === 'SAME') {
    const pair = (a) => ({ head: head.arms?.[a] ?? null, parent: parent.arms?.[a] ?? null });
    const chipPair = (a) => ({ head: head.arms?.[a]?.chip ?? null, parent: parent.arms?.[a]?.chip ?? null });
    return { pairs: { C1: pair('C1'), C2: pair('C2'), BC: pair('BC') }, describe: facts?.describe ?? null, chips: { A: chipPair('A'), B: chipPair('B') }, offer, mismatch };
  }
  if (id === 'D') {
    const windows = {};
    for (const a of NEED_ARMS) windows[a] = { head: head.arms?.[a]?.argv ?? null, parent: parent.arms?.[a]?.argv ?? null };
    const accepts = Array.isArray(head.run?.accepts) ? head.run.accepts.map((v) => ({ version: v, acceptable: facts?.acceptable?.[v] ?? null })) : null;
    return { windows, accepts };
  }
  if (id === 'RUN') return { head: head.run ?? null, parent: parent.run ?? null, top: facts?.top ?? null };
  return { head: head.arms?.[id] ?? null, parent: parent.arms?.[id] ?? null, offer, mismatch, planted: ARM_VERSIONS[id], aDetail: head.arms?.A?.detail ?? null };
}

// ===========================================================================
// 3. THE SELF-TEST. Starts nothing.
// ===========================================================================

export function graderSelfTest(write = (line) => process.stdout.write(`${line}\n`)) {
  let checks = 0;
  let bad = 0;
  const say = (ok, text) => {
    checks += 1;
    if (!ok) bad += 1;
    write(`${ok ? 'ok  ' : 'FAIL'} ${text}`);
  };
  const fx = JSON.parse(readFileSync(GRADER_FIXTURES, 'utf8'));
  const { head, parent, facts } = fx.honest;
  const clone = (v) => JSON.parse(J(v));

  // Every grader over its honest reading and every clause broken alone.
  const fixtures = {};
  for (const id of Object.keys(GRADERS)) {
    const breaks = {};
    for (const [clause, patches] of Object.entries(fx.breaks?.[id] ?? {})) breaks[clause] = (r) => applyPatches(r, patches);
    const refused = (fx.hostile ?? []).filter((h) => h.arm === id).map((h) => ({ what: h.what, clause: h.clause, edit: (r) => applyPatches(r, h.patches) }));
    fixtures[id] = { pass: readingOf(id, head, parent, facts), breaks, refused };
  }
  const clauses = gradeFixtures({ graders: GRADERS, fixtures, grade, clone, say });

  // The parent's need: honest reads as the need, each hostile parent UNREADABLE.
  for (const id of NEED_ARMS) {
    const why = parentNeedWhy(id, parent.arms[id], { offer: facts.offer, mismatch: facts.mismatch, planted: ARM_VERSIONS[id] });
    say(why === null, `the honest parent shows ${id}'s dead end${why === null ? '' : `, but: ${why}`}`);
  }
  for (const h of fx.needHostile ?? []) {
    const p = applyPatches(clone(parent.arms[h.arm]), h.patches);
    const why = parentNeedWhy(h.arm, p, { offer: facts.offer, mismatch: facts.mismatch, planted: ARM_VERSIONS[h.arm] });
    say(why !== null, `a parent with ${h.what} reads UNREADABLE on ${h.arm}${why === null ? ' (it was read as the need)' : ''}`);
  }
  // HEAD's set-up: honest stands, a B whose acceptance never landed is UNREADABLE.
  for (const id of DRIVEN_ARMS) say(headSetupWhy(id, head.arms[id]) === null, `HEAD's honest ${id} was set up`);
  say(headSetupWhy('B', applyPatches(clone(head.arms.B), [['accept.stored', null]])) !== null, "a HEAD B whose page Accept never landed reads UNREADABLE");
  say(headSetupWhy('A', applyPatches(clone(head.arms.A), [['unreadable', 'the arm threw']])) !== null, 'a HEAD arm that threw reads UNREADABLE');

  // The helpers the graders and the run read through.
  say(isVersionRead('-V') && isVersionRead('-L gmux-p327-1 -f /dev/null display-message -p #{version}'), 'a version read is -V alone or display-message -p #{version}');
  say(!isVersionRead('-L gmux-p327-1 -f /dev/null start-server') && !isVersionRead('-V -L x') && !isVersionRead('display-message -p #{pid}'), 'a set-up verb, -V with more, and another format are not version reads');
  const accepted = `{"msg":"p327-m reports tmux next-3.9, which an acceptance cannot hold (the version accepted for it is ${MADE_UP}), so no acceptance was offered"}`;
  const plain = '{"msg":"p327-m reports tmux next-3.9, which an acceptance cannot hold, so no acceptance was offered"}';
  say(logSays(plain, MACHINE_ID, 'next-3.9', null) && !logSays(plain, MACHINE_ID, 'next-3.9', MADE_UP), "the log line with no acceptance is read for A and not for B");
  say(logSays(accepted, MACHINE_ID, 'next-3.9', MADE_UP) && !logSays(accepted, MACHINE_ID, 'next-3.9', null), "the log line with the accepted version is read for B and not for A");
  say(!logSays('p327-m reports tmux next-3.9 and this release has measured 3.7c, so nothing was started', MACHINE_ID, 'next-3.9', null), "the parent's own line is not D3's");
  say(LONG_33.length === 33 && /^[0-9]/.test(LONG_33) && !new RegExp('^[0-9][A-Za-z0-9.+-]{0,31}$').test(LONG_33), 'A33 plants a 33-character digit-led version the pattern refuses');
  say(withoutOffer('a b OFFER', 'OFFER') === 'a b' && withoutOffer('a b', 'OFFER') === 'a b', 'the hover loses only a trailing offer');
  const standIn = readFileSync(STAND_IN, 'utf8');
  say(standIn.startsWith('#!/bin/sh\n') && standIn.includes("printf 'p327 stand-in: refused\\n' >&2") && standIn.includes('exit 1'), 'the stand-in refuses every argv that is not a version read');

  write(bad === 0 ? `[p327] grader self-test PASS: ${String(clauses)} clauses, ${String(checks)} checks, nothing was started.` : `[p327] grader self-test FAIL on ${String(bad)} of ${String(checks)}`);
  return bad === 0;
}

// ===========================================================================
// 4. THE REFUSALS, asked by --preflight and by the run. Starts nothing.
// ===========================================================================

const SOURCES = [
  'src/shared/machines.ts',
  'src/main/machines/confirm.ts',
  'src/main/machines/prepare.ts',
  'src/main/machines/ipc.ts',
  'src/renderer/settings/MachineRow.tsx',
  'src/renderer/settings/machines-store.ts'
];
const builtAt = (checkout) => {
  try {
    return statSync(join(checkout, 'out', 'main', 'index.js')).mtimeMs;
  } catch {
    return null;
  }
};
const olderThanSources = (checkout) => {
  const at = builtAt(checkout);
  return at === null ? SOURCES : SOURCES.filter((s) => existsSync(join(checkout, s)) && statSync(join(checkout, s)).mtimeMs > at);
};
const holdsPredicate = (checkout) => {
  try {
    return readFileSync(join(checkout, 'src', 'shared', 'machines.ts'), 'utf8').includes('machineVersionAcceptable');
  } catch {
    return false;
  }
};

/** Every reason a run would refuse, as sentences; empty when it would start. */
export function refusalsOf(env, { parentOnly = false } = {}) {
  const out = [];
  const socket = (env['GMUX_TMUX_SOCKET'] ?? '').trim();
  if (socket === '') out.push('no GMUX_TMUX_SOCKET. Run `npm run probe:p327`, which wraps this file in build/harness-socket.mjs.');
  else if (!/^gmux-p327[a-z0-9-]*-\d+$/.test(socket)) out.push(`"${socket}" is not a gmux-p327 harness socket ending in its pid.`);
  if ((env['GMUX_HARNESS_DIR'] ?? '').trim() === '') out.push('no GMUX_HARNESS_DIR, so there is nowhere scratch for the HOME and the profiles.');
  for (const name of ['SCRATCH_MACHINE_QUIET_SHELL', 'SCRATCH_MACHINE_SCRATCH_HOME', 'SCRATCH_MACHINE_NO_OWN_KEYS']) if (env[name] !== '1') out.push(`${name}=1 is required: the far shell, its home and its trusted keys must all be the yard's own.`);
  const root = (env['GMUX_CONFIG_ROOT'] ?? '').trim();
  if (root === '' || !existsSync(join(root, 'p69-carriage.json'))) out.push('there is no p69-carriage.json inside GMUX_CONFIG_ROOT. Run me inside node build/with-scratch-machine.mjs.');
  else if (!existsSync(join(root, 'p71-scratch-userkey'))) out.push(`the yard's key ${join(root, 'p71-scratch-userkey')} is missing, so the ssh wrapper could name no identity.`);
  const parent = (env['P327_PARENT_CHECKOUT'] ?? '').trim();
  if (parent === '') out.push('P327_PARENT_CHECKOUT is not set: the parent is the need, and the run cannot be read without it.');
  else {
    const p = resolve(parent);
    if (p === ROOT) out.push('P327_PARENT_CHECKOUT names HEAD.');
    else if (holdsPredicate(p)) out.push(`P327_PARENT_CHECKOUT ${p} already holds machineVersionAcceptable, so it is not the parent.`);
    const older = olderThanSources(p);
    if (older.length > 0) out.push(`${p}/out/ is ${builtAt(p) === null ? 'missing' : `older than ${older.join(', ')}`}; build that checkout first.`);
  }
  if (!parentOnly) {
    const older = olderThanSources(ROOT);
    if (older.length > 0) out.push(`HEAD's out/ is ${builtAt(ROOT) === null ? 'missing' : `older than ${older.join(', ')}`}; build first.`);
    if (!holdsPredicate(ROOT)) out.push('HEAD holds no machineVersionAcceptable in src/shared/machines.ts, so there is no HEAD to measure.');
  }
  if (!existsSync(STAND_IN)) out.push(`${STAND_IN} is missing.`);
  return out;
}

// ===========================================================================
// 5. THE RUN. Everything below starts processes; builders never reach it.
// ===========================================================================

const LOAD = "(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";

/** Main's recorders, installed through its inspector before any press. */
const HOOKS = `(() => {
  const r = ${LOAD};
  const electron = r('electron');
  const { ipcMain, app, BrowserWindow, Menu } = electron;
  if (globalThis.__p327) return JSON.stringify(globalThis.__p327.flags);
  const rec = (globalThis.__p327 = { prepares: [], accepts: [], menus: 0, popups: 0, focus: 0, appFocus: 0, shows: 0, errors: [], flags: null });
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map)) return JSON.stringify({ ok: false, why: 'ipcMain holds no invoke map' });
  const copy = (v) => { try { return JSON.parse(JSON.stringify(v === undefined ? null : v)); } catch (x) { return { unserialisable: true }; } };
  const sheetOf = (s) => (s === null || s === undefined ? null : { hash: s.hash, lines: copy(s.lines), warning: s.warning, writeHonesty: s.writeHonesty === undefined ? null : s.writeHonesty });
  const wrap = (ch, list, keep) => {
    const fn = map.get(ch);
    if (typeof fn !== 'function') { rec.errors.push('no handler ' + ch); return false; }
    map.set(ch, function (e, ...a) {
      const row = { at: Date.now(), args: copy(a), done: false, ok: null, answer: null, error: null };
      list.push(row);
      let out;
      try { out = fn.call(this, e, ...a); } catch (x) { row.done = true; row.ok = false; row.error = String((x && x.message) || x); throw x; }
      Promise.resolve(out).then((v) => { row.answer = keep(v); row.ok = true; row.done = true; }, (x) => { row.error = String((x && x.message) || x); row.ok = false; row.done = true; });
      return out;
    });
    return true;
  };
  const prepareHooked = wrap('machines:prepare', rec.prepares, (v) => (v === null || v === undefined ? null : { id: v.id, class: v.class, version: v.version === undefined ? null : v.version, headline: v.headline, detail: v.detail, sheet: sheetOf(v.acceptSheet) }));
  const acceptHooked = wrap('machines:acceptVersion', rec.accepts, (v) => (v === null || v === undefined ? null : { id: v.id, acceptedTmuxVersion: v.acceptedTmuxVersion === undefined ? null : v.acceptedTmuxVersion }));
  let menuHooked = false;
  if (map.has('ui:popupMenu')) { map.set('ui:popupMenu', () => { rec.menus += 1; return Promise.resolve(null); }); menuHooked = true; }
  let popupHooked = false;
  try { const popW = function (opts) { rec.popups += 1; if (opts && typeof opts.callback === 'function') setImmediate(opts.callback); }; Menu.prototype.popup = popW; popupHooked = Menu.prototype.popup === popW; } catch (x) { rec.errors.push('popup: ' + String(x && x.message)); }
  let focusHooked = false;
  let showHooked = false;
  try {
    const focusW = function () { rec.focus += 1; };
    BrowserWindow.prototype.focus = focusW;
    app.focus = function () { rec.appFocus += 1; };
    focusHooked = BrowserWindow.prototype.focus === focusW;
    const showW = function () { rec.shows += 1; return this.showInactive(); };
    BrowserWindow.prototype.show = showW;
    showHooked = BrowserWindow.prototype.show === showW;
  } catch (x) { rec.errors.push('focus: ' + String(x && x.message)); }
  rec.flags = { ok: prepareHooked && acceptHooked && popupHooked && focusHooked && showHooked, prepareHooked, acceptHooked, menuHooked, popupHooked, focusHooked, showHooked, errors: rec.errors };
  return JSON.stringify(rec.flags);
})()`;
const RECORDED = 'JSON.stringify(globalThis.__p327 ? { prepares: globalThis.__p327.prepares, accepts: globalThis.__p327.accepts, menus: globalThis.__p327.menus, popups: globalThis.__p327.popups, focus: globalThis.__p327.focus, appFocus: globalThis.__p327.appFocus, shows: globalThis.__p327.shows, errors: globalThis.__p327.errors } : null)';

/** The in-page reader of one machine row, injected as a function's own source. */
function pageLib() {
  if (window.__p327 !== undefined) return true;
  const txt = (el) => (el === null || el === undefined ? null : el.textContent);
  const rowEl = (id) => document.querySelector(`.mach-row[data-machine-id="${id}"]`);
  window.__p327 = {
    row(id) {
      const row = rowEl(id);
      if (row === null) return null;
      const chip = row.querySelector('[data-machine-chip]');
      const next = row.querySelector('.mach-next');
      const res = row.querySelector('[data-machines-panel="prepare"] .mach-prepare-result');
      const acc = row.querySelector('.mach-accept');
      return {
        state: row.getAttribute('data-state'),
        status: row.getAttribute('data-machine-status'),
        chip: chip === null ? null : { chip: chip.getAttribute('data-machine-chip'), word: (txt(chip) ?? '').trim(), hover: chip.getAttribute('title') },
        next: next === null ? null : { action: next.getAttribute('data-machines-action'), step: next.getAttribute('data-machines-next'), label: (txt(next) ?? '').trim(), disabled: next.disabled === true },
        preparing: row.querySelector('[data-machines-panel="preparing"]') !== null,
        panel: row.querySelector('[data-machines-panel="prepare"]') !== null,
        class: res === null ? null : res.getAttribute('data-prepare-class'),
        headline: res === null ? null : txt(res.querySelector('.mach-prepare-headline')),
        detail: res === null ? null : txt(res.querySelector('.mach-prepare-detail')),
        version: res === null ? null : txt(res.querySelector('[data-prepare-version]')),
        buttons: row.querySelectorAll('[data-machines-action="accept-version"]').length,
        buttonDisabled: (row.querySelector('[data-machines-action="accept-version"]') || {}).disabled === true,
        acceptBlocks: row.querySelectorAll('[data-machines-accept]').length,
        sheetLines: acc === null ? null : Array.from(acc.querySelectorAll('.set-config-lines li')).map((li) => li.textContent),
        sheetWarning: acc === null ? null : txt(acc.querySelector('.set-config-warning')),
        rowError: txt(row.querySelector('.set-row-error')),
        acceptedVersion: txt(row.querySelector('[data-machine-accepted-version]'))
      };
    },
    press(id, selector) {
      const row = rowEl(id);
      const el = row === null ? null : row.querySelector(selector);
      if (el === null) return 'missing';
      if (el.disabled === true) return 'disabled';
      el.click();
      return 'pressed';
    },
    domMenus: () => document.querySelectorAll('[role="menu"], [role="menuitem"]').length
  };
  return true;
}
const PAGE_LIB = `(${pageLib.toString()})()`;

/** What the run reads at HEAD (or the parent, for a parent-only run) through the pinned tsx: the words and the composer. */
function readFacts(checkout, home, fieldsOf) {
  const versions = [...new Set(Object.values(ARM_VERSIONS))];
  const script = [
    "import * as errors from './src/main/machines/errors.ts';",
    "import { describeMachine } from './src/main/machines/confirm.ts';",
    "import * as shared from './src/shared/machines.ts';",
    `const fieldsOf = ${J(fieldsOf)};`,
    'const describe = {};',
    `for (const id of ${J(['C1', 'C2', 'BC'])}) { const f = fieldsOf[id]; const s = describeMachine(${J(MACHINE_ID)}, f); describe[id] = { hash: s.hash, lines: [...s.lines] }; }`,
    'const acceptable = {};',
    `for (const v of ${J(versions)}) acceptable[v] = typeof shared.machineVersionAcceptable === 'function' ? shared.machineVersionAcceptable(v) : null;`,
    'process.stdout.write(JSON.stringify({ offer: errors.MACHINE_VERSION_ACCEPT_OFFER, mismatch: errors.MACHINE_VERSION_ACCEPT_MISMATCH, describe, acceptable }));',
    ''
  ].join('\n');
  const r = spawnSync(process.execPath, [tsxCli(), '--tsconfig', 'tsconfig.node.json', '-'], { cwd: checkout, input: script, encoding: 'utf8', timeout: 120_000, env: { ...process.env, HOME: home } });
  try {
    return JSON.parse(r.stdout);
  } catch {
    throw new Error(`the facts read at ${checkout} printed nothing readable (exit ${String(r.status)}): ${String(r.stderr ?? '').slice(0, 400)}`);
  }
}

async function run({ parentOnly }) {
  const TAG = '[p327]';
  const t0 = Date.now();
  const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
  const refuse = (why) => {
    console.error(`${TAG} REFUSED. ${why}`);
    process.exit(2);
  };
  const refusals = refusalsOf(process.env, { parentOnly });
  if (refusals.length > 0) refuse(refusals.join(' '));

  const SOCKET = process.env['GMUX_TMUX_SOCKET'].trim();
  const HARNESS_DIR = process.env['GMUX_HARNESS_DIR'].trim();
  const CONFIG_ROOT = process.env['GMUX_CONFIG_ROOT'].trim();
  const PARENT = resolve(process.env['P327_PARENT_CHECKOUT'].trim());
  const KEEP = process.env['P327_KEEP'] === '1';
  const ASKED = (process.env['P327_ARMS'] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  for (const a of ASKED) if (!DRIVEN_ARMS.includes(a)) refuse(`P327_ARMS names ${J(a)}, which is not one of ${DRIVEN_ARMS.join(', ')}.`);
  const wants = (id) => ASKED.length === 0 || ASKED.includes(id);
  const carriage = JSON.parse(readFileSync(join(CONFIG_ROOT, 'p69-carriage.json'), 'utf8'));
  const USER_KEY = join(CONFIG_ROOT, 'p71-scratch-userkey');
  if (typeof carriage.authSock !== 'string' || carriage.authSock === '') refuse('the carriage names no ssh agent.');

  mkdirSync(join(HARNESS_DIR, 'p327'), { recursive: true });
  const RUN = realpathSync(join(HARNESS_DIR, 'p327'));
  const HOME = join(RUN, 'home');
  const FAR = join(RUN, 'far');
  const FAR_TMUX = join(FAR, 'bin', 'tmux');
  const FAR_VERSION = join(FAR, 'version');
  const FAR_LOG = join(FAR, 'argv.log');
  const BIN = join(RUN, 'bin');
  const SSH_WRAPPER = join(BIN, 'ssh');
  const OUT = resolve(ROOT, (process.env['P327_OUT_DIR'] ?? '').trim() || join('out', 'p327'));
  const APP_TMP = `/private/var/tmp/p327a-${String(process.pid)}`;
  if (/['\s]/.test(FAR_TMUX)) refuse(`${FAR_TMUX} holds a quote or a space.`);
  const REAL_HOME = userInfo().homedir;
  const history = () => ['.zsh_history', '.bash_history'].map((n) => {
    try {
      const st = statSync(join(REAL_HOME, n));
      return `${String(st.size)} ${String(Math.floor(st.mtimeMs / 1000))}`;
    } catch {
      return 'absent';
    }
  }).join(' / ');
  const historyBefore = history();

  const top = { historyBefore, historyAfter: null, preflights: [], samples: 0, violations: 0, violationLines: [], left: null, ended: [], launchErrors: [] };
  const records = { parent: { build: 'parent', checkout: PARENT, arms: {}, run: {} }, head: { build: 'head', checkout: ROOT, arms: {}, run: {} } };
  let unreadable = 0;
  let failures = 0;
  const report = { checkout: ROOT, parent: PARENT, parentOnly, arms: [] };
  const cannotRead = (id, why) => {
    unreadable += 1;
    report.arms.push({ id, ok: null, said: why });
    say(`UNREADABLE ${id}: ${why}`);
  };

  // ---- the far program and the wrapper -------------------------------------
  const standInSha = sha256(readFileSync(STAND_IN));
  mkdirSync(dirname(FAR_TMUX), { recursive: true, mode: 0o700 });
  copyFileSync(STAND_IN, FAR_TMUX);
  chmodSync(FAR_TMUX, 0o755);
  writeFileSync(FAR_LOG, '');
  mkdirSync(BIN, { recursive: true, mode: 0o700 });
  writeFileSync(SSH_WRAPPER, `#!/bin/sh\n# Phase 327 probe: the loopback machine only, -F none first and the yard's key alone.\nexec /usr/bin/ssh -F none -o IdentitiesOnly=yes -o IdentityFile=${USER_KEY} "$@"\n`, { mode: 0o755 });
  chmodSync(SSH_WRAPPER, 0o755);
  const wrapperSha = sha256(readFileSync(SSH_WRAPPER));
  const preflight = () => {
    const problems = [];
    if (sha256(readFileSync(STAND_IN)) !== standInSha) problems.push('the committed stand-in changed during the run');
    if (!existsSync(FAR_TMUX) || sha256(readFileSync(FAR_TMUX)) !== standInSha) problems.push(`${FAR_TMUX} is not the committed stand-in`);
    try {
      const st = statSync(SSH_WRAPPER);
      if (!st.isFile() || (st.mode & 0o111) === 0 || sha256(readFileSync(SSH_WRAPPER)) !== wrapperSha) problems.push(`${SSH_WRAPPER} changed since it was written`);
    } catch {
      problems.push(`${SSH_WRAPPER} is gone`);
    }
    return problems;
  };
  const farLines = () => logLines(existsSync(FAR_LOG) ? readFileSync(FAR_LOG, 'utf8') : '');
  const setVersion = (v) => writeFileSync(FAR_VERSION, `${v}\n`);
  const machinesJsonOf = (profile) => join(profile, 'gmux', 'config', 'machines.json');
  const storedOf = (profile) => {
    try {
      const file = JSON.parse(readFileSync(machinesJsonOf(profile), 'utf8'));
      return (file.machines ?? []).find((m) => m.id === MACHINE_ID)?.acceptedTmuxVersion ?? null;
    } catch {
      return 'unreadable';
    }
  };
  const ROW = { id: MACHINE_ID, label: 'P327 Machine', host: carriage.host, user: carriage.user, port: carriage.port, remoteTmuxPath: FAR_TMUX };
  const fieldsWith = (accepted) => ({ host: carriage.host, user: carriage.user ?? null, port: carriage.port ?? null, remoteTmuxPath: FAR_TMUX, acceptedTmuxVersion: accepted, writeRoot: null });

  // ---- what HEAD says, read once through the pinned tsx ----------------------
  for (const dir of [HOME, OUT, APP_TMP]) mkdirSync(dir, { recursive: true, mode: 0o700 });
  writeFileSync(join(HOME, '.hushlogin'), '');
  let facts = null;
  try {
    facts = readFacts(parentOnly ? PARENT : ROOT, HOME, { C1: fieldsWith(ARM_VERSIONS.C1), C2: fieldsWith(ARM_VERSIONS.C2), BC: fieldsWith(ARM_VERSIONS.BC) });
  } catch (err) {
    refuse(String(err?.message ?? err));
  }
  const hidden = PROBED_AGENT_IDS;
  for (const checkout of parentOnly ? [PARENT] : [PARENT, ROOT]) {
    const pre = hiddenAgentsPrecheck({ checkout, prefix: 'p327', home: HOME, userPath: process.env['PATH'] ?? '', standIns: [] });
    if (!pre.ok) refuse(`the hidden agents' precheck at ${checkout}: ${pre.said}`);
  }

  // ---- the app ----------------------------------------------------------------
  const INHERITED_CLAUDE = Object.fromEntries(Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_)/.test(n)).map((n) => [n, undefined]));
  const devtoolsPort = (profile) => {
    try {
      return Number(readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    } catch {
      return 0;
    }
  };
  const targets = async (profile) => {
    const port = devtoolsPort(profile);
    if (!(port > 0)) return [];
    try {
      return await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
    } catch {
      return [];
    }
  };
  let current = null;
  const guard = () => {
    if (current?.abort) throw new Error(`the sampler stopped the run: ${current.abort}`);
  };
  const until = async (fn, ms, what) => {
    const deadline = Date.now() + ms;
    for (;;) {
      guard();
      let v = null;
      try {
        v = await fn();
      } catch {
        v = null;
      }
      if (v) return v;
      if (Date.now() > deadline) throw new Error(`timed out after ${String(ms)} ms waiting for ${what}`);
      await sleep(250);
    }
  };
  const mainEval = async (cdp, expression, ms = 20_000) => {
    const r = await cdp.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, includeCommandLineAPI: true }, ms);
    if (r.result?.exceptionDetails) throw new Error(`main threw: ${J(r.result.exceptionDetails).slice(0, 300)}`);
    return r.result?.result?.value;
  };
  const startSampler = (launchPid) => {
    const state = { abort: null };
    const timer = setInterval(() => {
      const ps = spawnSync('/bin/ps', ['-Ao', 'pid=,ppid=,args='], { encoding: 'utf8', timeout: 5_000 });
      top.samples += 1;
      const bad = samplerViolations(parsePs(ps.stdout), { launchPid, runDir: RUN });
      if (bad.length > 0) {
        top.violations += bad.length;
        top.violationLines.push(...bad);
        state.abort = `${bad[0].why}: ${bad[0].args}`;
      }
    }, 1_000);
    return { state, stop: () => clearInterval(timer) };
  };

  /** One launch: the plant, the preflight, the sampler, main's recorders, the two windows on Machines, then `body`. */
  const launch = async (build, body) => {
    const checkout = build === 'parent' ? PARENT : ROOT;
    const profile = join(RUN, build === 'parent' ? 'pa-profile' : 'ha-profile');
    rmSync(profile, { recursive: true, force: true });
    mkdirSync(join(profile, 'gmux', 'config'), { recursive: true, mode: 0o700 });
    writeFileSync(machinesJsonOf(profile), `${J({ schema: 1, machines: [ROW] })}\n`, 'utf8');
    const known = join(profile, 'gmux', 'machines', 'known-machines');
    mkdirSync(dirname(known), { recursive: true, mode: 0o700 });
    writeFileSync(known, keyscanText({ host: carriage.host, port: carriage.port, caller: 'build/p327/probe-p327.mjs' }), 'utf8');
    writeHiddenAgents(profile, 'p327', hidden);
    const problems = preflight();
    top.preflights.push(problems.length === 0);
    if (problems.length > 0) throw new Error(`the preflight refused the launch: ${problems.join('; ')}`);
    const rec = records[build];
    const options = {
      label: `p327-${build}`,
      userDataDir: profile,
      cwd: checkout,
      tmuxSocket: SOCKET,
      args: ['--remote-debugging-port=0', '--inspect=0', '--use-mock-keychain', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
      env: withoutDevRenderer({
        ...INHERITED_CLAUDE,
        HOME,
        ZDOTDIR: HOME,
        HISTFILE: '/dev/null',
        SHELL: '/bin/sh',
        TERM_SESSION_ID: undefined,
        TERM_PROGRAM: undefined,
        TMPDIR: `${APP_TMP}/`,
        SSH_AUTH_SOCK: carriage.authSock,
        GMUX_TMUX_SOCKET: SOCKET,
        GMUX_PROBES: '1',
        GMUX_LOG_FILE: '1',
        GMUX_SPECSTORY_NO_CLOUD: '1',
        GMUX_HARNESS_DIR: HARNESS_DIR,
        GMUX_SSH_BIN: SSH_WRAPPER,
        NPM_CONFIG_UPDATE_NOTIFIER: 'false'
      }),
      graceMs: 8_000,
      ceilingMs: 1_200_000
    };
    say(`launch ${build} (${checkout})`);
    try {
      await withElectron(options, async (handle) => {
        const sampler = startSampler(handle.pid);
        current = sampler.state;
        let mainCdp = null;
        let win = null;
        let settings = null;
        try {
          mainCdp = await until(async () => {
            const m = /Debugger listening on (ws:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+)/i.exec(handle.text());
            return m === null ? null : await wsConnect(m[1]);
          }, 90_000, "main's inspector");
          const pickedAt = Date.now();
          for (;;) {
            const picked = pickRendererTarget(await targets(profile));
            if (picked.target !== null) {
              win = await wsConnect(picked.target.webSocketDebuggerUrl);
              await win.call('Runtime.enable');
              break;
            }
            if (Date.now() - pickedAt > 150_000) throw new Error(`no app window: ${picked.why}`);
            guard();
            await sleep(300);
          }
          await until(() => cdpEval(win, "typeof window.gmux === 'object' && typeof window.gmux.machines === 'object'"), 120_000, 'window.gmux.machines');
          rec.run.hooks = JSON.parse(await mainEval(mainCdp, HOOKS));
          if (rec.run.hooks?.ok !== true) throw new Error(`main's recorders were not all installed: ${J(rec.run.hooks)}`);
          const list = JSON.parse(await cdpEval(win, AGENTS_LIST_EXPR, 120_000));
          const held = standInsOnlyVerdict(list, { standIns: [] });
          rec.run.agentsHeld = held.ok;
          if (!held.ok) throw new Error(`agents:list: ${held.said}`);
          await cdpEval(win, 'window.gmux.openSettings()');
          const settingsAt = Date.now();
          for (;;) {
            const one = (await targets(profile)).find((t) => t?.type === 'page' && /\/renderer\/settings\/index\.html(?:[?#]|$)/.test(String(t.url ?? '')) && typeof t.webSocketDebuggerUrl === 'string');
            if (one !== undefined) {
              settings = await wsConnect(one.webSocketDebuggerUrl);
              await settings.call('Runtime.enable');
              break;
            }
            if (Date.now() - settingsAt > 30_000) throw new Error('the Settings window never listed');
            guard();
            await sleep(300);
          }
          await until(() => cdpEval(settings, "document.readyState === 'complete' && typeof window.gmux === 'object'"), 60_000, 'the Settings window');
          await cdpEval(settings, "location.hash = '#machines'");
          await until(() => cdpEval(settings, `${PAGE_LIB} && window.__p327.row(${J(MACHINE_ID)}) !== null`), 30_000, 'the planted row on Settings › Machines');
          await body({ settings, mainCdp, profile, rec });
          const seen = JSON.parse(await mainEval(mainCdp, RECORDED));
          rec.run.popups = seen?.popups ?? null;
          rec.run.menus = seen?.menus ?? null;
          rec.run.focusAttempts = { focus: seen?.focus ?? null, appFocus: seen?.appFocus ?? null, shownInactive: seen?.shows ?? null };
          rec.run.accepts = (seen?.accepts ?? []).map((a) => a.args?.[0]?.version ?? null);
          rec.run.domMenus = await cdpEval(settings, `${PAGE_LIB} && window.__p327.domMenus()`);
        } finally {
          sampler.stop();
          current = null;
          for (const c of [mainCdp, win, settings]) {
            try {
              c?.close();
            } catch {
              /* already closed */
            }
          }
        }
      });
    } catch (err) {
      top.launchErrors.push(`${build}: ${String(err?.message ?? err).slice(0, 400)}`);
      say(`the ${build} launch stopped: ${String(err?.message ?? err).slice(0, 400)}`);
    }
    const log = join(profile, 'logs', 'app.log');
    rec.run.appLog = existsSync(log) ? readFileSync(log, 'utf8') : null;
    return profile;
  };

  // ---- the drives, the same at both builds -------------------------------------
  const rowNow = async (settings) => cdpEval(settings, `${PAGE_LIB} && window.__p327.row(${J(MACHINE_ID)})`);
  const pressRow = async (settings, selector) => {
    const got = await cdpEval(settings, `${PAGE_LIB} && window.__p327.press(${J(MACHINE_ID)}, ${J(selector)})`);
    if (got !== 'pressed') throw new Error(`${selector}: ${String(got)}`);
    await sleep(250);
  };
  const recorded = async (mainCdp) => JSON.parse(await mainEval(mainCdp, RECORDED));

  /** Confirm the planted row by its own Review… then Confirm. */
  const confirmRow = async (settings) => {
    const first = await rowNow(settings);
    if (first?.state === 'confirmed') return;
    if (first?.next?.action !== 'toggle-lines') throw new Error(`the unconfirmed row offers ${J(first?.next)} rather than Review…`);
    await pressRow(settings, '[data-machines-action="toggle-lines"]');
    await until(async () => (await rowNow(settings))?.state !== undefined && (await cdpEval(settings, `document.querySelector('.mach-row[data-machine-id="${MACHINE_ID}"] [data-machines-action="confirm"]') !== null`)), 15_000, 'the row\'s Confirm');
    await pressRow(settings, '[data-machines-action="confirm"]');
    await until(async () => (await rowNow(settings))?.state === 'confirmed', 30_000, 'the row confirmed');
  };

  /** One Prepare by the row's own next step, read when the page drew main's answer. */
  const prepareOnce = async ({ settings, mainCdp }, version) => {
    setVersion(version);
    await sleep(200);
    const before = (await recorded(mainCdp)).prepares.length;
    const argvAt = farLines().length;
    const row = await until(async () => {
      const r = await rowNow(settings);
      return r !== null && r.next !== null && !r.next.disabled && !r.preparing ? r : null;
    }, 30_000, 'an enabled next step');
    if (row.next.action !== 'prepare' && row.next.action !== 'review-version') throw new Error(`the row's next step is ${J(row.next)}, not Prepare or Review…`);
    const pressed = row.next.action;
    await pressRow(settings, '.mach-next');
    const answer = await until(async () => {
      const seen = await recorded(mainCdp);
      const last = seen.prepares.length > before ? seen.prepares.at(-1) : null;
      return last !== null && last.done ? last : null;
    }, 90_000, "main's answer to the Prepare");
    if (answer.ok !== true) throw new Error(`the Prepare threw: ${String(answer.error)}`);
    const drawn = await until(async () => {
      const r = await rowNow(settings);
      if (r === null || r.preparing) return null;
      if (answer.answer.class === 'prepared') return r;
      return r.panel && r.detail === answer.answer.detail ? r : null;
    }, 30_000, "the page drawing main's answer");
    // The row's chip follows the store's refresh after the answer.
    await sleep(1_000);
    const settled = await until(async () => {
      const r = await rowNow(settings);
      return r !== null && r.status !== 'connecting' ? r : null;
    }, 15_000, 'the chip after the Prepare');
    return {
      planted: version,
      pressed,
      class: drawn.class,
      headline: drawn.headline,
      detail: drawn.detail,
      version: drawn.version,
      buttons: drawn.buttons,
      acceptBlocks: drawn.acceptBlocks,
      sheetLines: drawn.sheetLines,
      sheetWarning: drawn.sheetWarning,
      answer: answer.answer,
      argv: farLines().slice(argvAt),
      chip: { chip: settled.chip?.chip ?? null, word: settled.chip?.word ?? null, hover: settled.chip?.hover ?? null, step: settled.next?.step ?? null, label: settled.next?.label ?? null }
    };
  };

  /** Press the drawn Accept once and read what it did: main's answer, the row's error, the disk, the button after. */
  const pressAccept = async ({ settings, mainCdp, profile }) => {
    const seen0 = await recorded(mainCdp);
    const acceptsBefore = seen0.accepts.length;
    const preparesBefore = seen0.prepares.length;
    await pressRow(settings, '[data-machines-action="accept-version"]');
    const answer = await until(async () => {
      const seen = await recorded(mainCdp);
      const last = seen.accepts.length > acceptsBefore ? seen.accepts.at(-1) : null;
      return last !== null && last.done ? last : null;
    }, 30_000, "main's answer to the Accept");
    if (answer.ok === true) {
      // The store prepares straight after an acceptance; wait for that answer too.
      await until(async () => {
        const seen = await recorded(mainCdp);
        return seen.prepares.length > preparesBefore && seen.prepares.at(-1).done;
      }, 90_000, 'the Prepare after the acceptance');
    }
    await until(async () => {
      const r = await rowNow(settings);
      return r !== null && !r.buttonDisabled && !r.preparing && (answer.ok === true || (r.rowError ?? '') !== '');
    }, 30_000, 'the row after the Accept');
    await sleep(500);
    const r = await rowNow(settings);
    return { ok: answer.ok, version: answer.args?.[0]?.version ?? null, error: answer.error, rowError: r?.rowError ?? null, stored: storedOf(profile), buttonsAfter: r?.buttons ?? null };
  };

  const driveBuild = async (build) => {
    const rec = records[build];
    const profile = await launch(build, async (ctx) => {
      const { settings } = ctx;
      await confirmRow(settings);
      const arm = async (id, fn) => {
        if (!wants(id)) return;
        try {
          rec.arms[id] = await fn();
        } catch (err) {
          rec.arms[id] = { ...(rec.arms[id] ?? {}), unreadable: String(err?.message ?? err).slice(0, 400) };
          say(`${build} ${id}: ${rec.arms[id].unreadable}`);
        }
        say(`${build} ${id}: ${J({ class: rec.arms[id].class, buttons: rec.arms[id].buttons, detail: String(rec.arms[id].detail ?? '').slice(0, 90), argv: rec.arms[id].argv?.length }).slice(0, 300)}`);
      };
      for (const id of ['C1', 'C2']) await arm(id, () => prepareOnce(ctx, ARM_VERSIONS[id]));
      for (const id of ['A', 'A8', 'A33']) {
        await arm(id, async () => {
          const got = await prepareOnce(ctx, ARM_VERSIONS[id]);
          if (got.buttons !== 1) return { ...got, press: null };
          const first = await pressAccept(ctx);
          const second = first.buttonsAfter === 1 ? await pressAccept(ctx) : null;
          return { ...got, press: { first, second } };
        });
      }
      await arm('B', async () => {
        const first = await prepareOnce(ctx, MADE_UP);
        if (first.buttons !== 1) throw new Error(`the Prepare of ${MADE_UP} drew ${String(first.buttons)} Accept button(s), so B cannot accept it`);
        const accept = await pressAccept(ctx);
        const got = await prepareOnce(ctx, ARM_VERSIONS.B);
        const press = got.buttons === 1 ? { first: await pressAccept(ctx), second: null } : null;
        const storedAfter = storedOf(ctx.profile);
        await cdpEval(settings, `window.__gmuxP340Menu.run(${J(MACHINE_ID)}, 'what')`);
        const what = await until(async () => {
          const r = await rowNow(settings);
          return r !== null && r.acceptedVersion !== null ? r : null;
        }, 15_000, 'the What panel').catch(() => null);
        const items = await cdpEval(settings, `JSON.stringify(window.__gmuxP340Menu.items(${J(MACHINE_ID)}))`);
        const forget = (JSON.parse(items ?? 'null') ?? []).find((i) => i?.id === 'forget') ?? null;
        return { ...got, accept: { ok: accept.ok, stored: accept.stored }, press, storedAfter, whatAccepted: what?.acceptedVersion ?? null, withdraw: forget === null ? null : { label: forget.label ?? null, sublabel: forget.sublabel ?? null, enabled: forget.enabled !== false } };
      });
      await arm('BC', () => prepareOnce(ctx, ARM_VERSIONS.BC));
    });
    // HEAD's D3 line, read from the launch's own log once it ended.
    const text = rec.run.appLog ?? '';
    for (const id of ['A', 'A8', 'A33', 'B']) {
      if (rec.arms[id] === undefined || isText(rec.arms[id].unreadable)) continue;
      rec.arms[id].logLine = logSays(text, MACHINE_ID, ARM_VERSIONS[id], id === 'B' ? MADE_UP : null);
    }
    delete rec.run.appLog;
    return profile;
  };

  try {
    say(`measuring ${parentOnly ? 'the parent alone' : ROOT} after the parent ${PARENT}; socket ${SOCKET}; far program ${FAR_TMUX}; app TMPDIR ${APP_TMP}`);
    await driveBuild('parent');
    if (!parentOnly) await driveBuild('head');
  } finally {
    // Every process of the run still alive: ended by pid, its command line read again first.
    const mine = () => parsePs(spawnSync('/bin/ps', ['-Ao', 'pid=,ppid=,args='], { encoding: 'utf8', timeout: 5_000 }).stdout).filter((p) => p.pid !== process.pid && (p.args.includes(APP_TMP) || p.args.includes(`${RUN}/`)) && !p.args.includes('probe-p327.mjs'));
    for (const p of mine()) {
      const again = spawnSync('/bin/ps', ['-p', String(p.pid), '-o', 'command='], { encoding: 'utf8' }).stdout.trim();
      if (again === '' || (!again.includes(APP_TMP) && !again.includes(`${RUN}/`))) continue;
      try {
        process.kill(p.pid, 'SIGTERM');
        top.ended.push(again.slice(0, 160));
      } catch {
        /* gone */
      }
    }
    if (top.ended.length > 0) await sleep(2_000);
    top.left = mine().length;
    top.historyAfter = history();
    if (!KEEP) {
      rmSync(APP_TMP, { recursive: true, force: true });
      rmSync(FAR, { recursive: true, force: true });
    }
  }

  // ---- the verdicts ---------------------------------------------------------------
  facts.top = top;
  mkdirSync(OUT, { recursive: true });
  for (const b of ['parent', 'head']) if (!parentOnly || b === 'parent') writeFileSync(join(OUT, `${b}-record.json`), `${J(records[b], null, 2)}\n`);
  writeFileSync(join(OUT, 'facts.json'), `${J(facts, null, 2)}\n`);
  for (const e of top.launchErrors) cannotRead('launch', e);
  const P = records.parent;
  const H = records.head;
  for (const id of NEED_ARMS) {
    if (!wants(id)) continue;
    const why = parentNeedWhy(id, P.arms[id], { offer: facts.offer, mismatch: facts.mismatch, planted: ARM_VERSIONS[id] });
    if (why !== null) cannotRead(id, `the parent does not show the dead end: ${why}`);
    else say(`the parent shows ${id}'s dead end: ${P.arms[id].buttons} button, refused "${DOOR_REFUSAL}", nothing written`);
  }
  if (parentOnly) {
    say('P327_PARENT_ONLY=1: the parent leg alone; HEAD was not run and nothing is graded.');
    say(`his history (size, mtime): ${historyBefore} before, ${top.historyAfter} after${top.historyAfter === historyBefore ? ', unchanged' : ', MOVED'}; left ${String(top.left)}; sampler ${String(top.samples)} samples, ${String(top.violations)} violations; records in ${OUT}`);
    writeFileSync(join(OUT, 'report.json'), `${J(report, null, 2)}\n`);
    process.exit(2);
  }
  const unreadableIds = new Set(report.arms.filter((a) => a.ok === null).map((a) => a.id));
  for (const id of Object.keys(GRADERS)) {
    if (DRIVEN_ARMS.includes(id)) {
      if (!wants(id) || unreadableIds.has(id)) continue;
      const why = headSetupWhy(id, H.arms[id]) ?? (isText(P.arms[id]?.unreadable) ? `the parent's ${id}: ${P.arms[id].unreadable}` : null);
      if (why !== null) {
        cannotRead(id, why);
        continue;
      }
    }
    if (id === 'SAME' && !['C1', 'C2', 'BC', 'A', 'B'].every(wants)) continue;
    if (id === 'D' && !NEED_ARMS.every(wants)) continue;
    const got = grade(id, readingOf(id, H, P, facts));
    report.arms.push({ id, ok: got.ok, failed: got.failed });
    if (!got.ok) failures += 1;
    say(`${got.ok ? 'PASS' : 'FAIL'} ${id} ${GRADERS[id].title}${got.ok ? '' : `: ${got.failed.join('; ')}`}`);
  }
  writeFileSync(join(OUT, 'report.json'), `${J(report, null, 2)}\n`);
  say(`his history (size, mtime): ${historyBefore} before, ${top.historyAfter} after${top.historyAfter === historyBefore ? ', unchanged' : ', MOVED'}; ended ${String(top.ended.length)}, left ${String(top.left)}; records in ${OUT}`);
  const verdict = top.violations > 0 || failures > 0 ? 1 : unreadable > 0 ? 2 : 0;
  say(verdict === 0 ? 'PASS' : `${verdict === 1 ? 'FAIL' : 'UNREADABLE'}: ${String(failures)} arm(s) failed, ${String(unreadable)} could not be read`);
  process.exit(verdict);
}

const isMain = process.argv[1] !== undefined && resolve(process.argv[1]) === HERE;
if (isMain && process.argv.includes('--grader-self-test')) process.exit(graderSelfTest() ? 0 : 1);
if (isMain && process.argv.includes('--preflight')) {
  const parentOnly = process.env['P327_PARENT_ONLY'] === '1';
  const problems = refusalsOf(process.env, { parentOnly });
  for (const p of problems) process.stdout.write(`[p327] a run would refuse: ${p}\n`);
  process.stdout.write(`[p327] preflight: ${problems.length === 0 ? 'a run would start' : `${String(problems.length)} refusal(s)`}; the stand-in's sha256 is ${sha256(readFileSync(STAND_IN))}; nothing was started.\n`);
  process.exit(problems.length === 0 ? 0 : 2);
}
if (isMain) await run({ parentOnly: process.env['P327_PARENT_ONLY'] === '1' });
