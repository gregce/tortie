/**
 * verification-checks.mjs, every check in package.json, classified (Phase 145
 * stage 5).
 *
 * The plan's rule: every check is one of six types, and each states its
 * environment requirement and its skip rule, so a missing SSH key can block a
 * remote probe without ever making a static gate ambiguous. This file is the
 * record, and `node build/assert-hermetic-checks.mjs` is the gate that keeps
 * it complete in both directions: a check script without an entry here fails
 * the build, and an entry naming a script that no longer exists fails it too.
 *
 * The six types, and what each requires of the host:
 *
 *   pure contract or state test   node and the repository install from
 *                                 package-lock.json. Nothing else. Never
 *                                 skips, never reaches the network for a
 *                                 runner, and a red one always means the tree.
 *   adapter integration test      a real local tool or native primitive is
 *                                 driven: the platform file event stream, the
 *                                 live process table, git, /bin/sh, codesign,
 *                                 the vendored specstory. Still no network
 *                                 and no operator state.
 *   electron harness              starts the built app through
 *                                 build/electron-run.mjs on a scratch profile
 *                                 and a scratch tmux socket, ended in a
 *                                 finally block.
 *   tmux harness                  drives the vendored tmux on a scratch -L
 *                                 socket of its own. The operator's server is
 *                                 read only, always.
 *   remote machine probe          needs a machine on the far side of ssh.
 *                                 Almost all make their own, a loopback sshd
 *                                 with keys they generate; the three marked
 *                                 "real machine" need one the operator names
 *                                 and a loaded SSH key, and refuse with a
 *                                 sentence when either is absent.
 *   Xcode harness                 (Phase 316.2) needs a toolchain that is not
 *                                 in package-lock.json and never will be: the
 *                                 full Xcode with its iOS Simulator runtimes.
 *                                 What sets it apart from an adapter test is
 *                                 not that the tool is real (codesign, git and
 *                                 hdiutil are real too) but that no CI runner
 *                                 has it, and a Simulator writes state under
 *                                 the person's home (build/p316/SPEC.md §2 row
 *                                 18). Every one that runs the app creates and
 *                                 deletes its own Simulator through
 *                                 build/simulator-run.mjs, and REFUSES, exit 2,
 *                                 with a sentence naming what is absent; it
 *                                 never passes quietly and no static gate reads
 *                                 its result. Its Go half (Phase 316.3,
 *                                 `vendor:tailscalekit`) left with TailscaleKit
 *                                 in Phase 330: the phone no longer carries a
 *                                 tailnet node, so nothing under build/ runs Go.
 *
 * `aggregate` is not a seventh type. It marks a script that only runs other
 * classified checks, and its members are named so the gate can follow them.
 *
 * ## The runtime the checks are allowed to run on (Phase 262)
 *
 * Every check in the table below runs on whatever `node` npm found first on
 * PATH, and below a measured floor the TypeScript ones load two copies of
 * every module. `SUPPORTED_NODE` and `assertSupportedRuntime()` below are the
 * refusal that stops them.
 *
 * The split is NOT Node's own behaviour. It is tsx 4.23.12's feature gate:
 * `node_modules/tsx/dist/register-C4vWVmug.mjs` installs ONE synchronous
 * `module.registerHooks()` loader, serving the import path and the require
 * path from a single instance, only when `module.registerHooks` exists and
 * tsx's own `moduleRegisterHooks` table admits the running version. When it
 * does not, tsx falls back to the async `module.register()` ESM hook plus a
 * separate CJS path, which is two loaders, two module instances and two
 * copies of every module-level Map. A registration made through one is then
 * invisible to the other and a check can pass for the wrong reason.
 *
 * `SUPPORTED_NODE` IS TSX'S OWN TABLE, copied from
 * `node_modules/tsx/dist/node-features-JeyyvQz6.mjs`, and `nodeIsSupported()`
 * is tsx's own predicate re-derived: each row is matched on its major, and the
 * LAST row is the catch-all every higher major falls through to. On 2026-09-13
 * the prediction was checked against the registry fixture
 * `build/p262-registry-loader.mts` on five real runtimes and agreed 5 of 5:
 * 20.18.3 and 22.14.0 split the registry, 22.23.1, 24.20.0 and 26.8.2 did not.
 *
 * A TSX UPGRADE CAN MOVE THIS TABLE, AND THIS FILE MUST BE RE-MEASURED WHEN
 * TSX MOVES. `npm run conformance:runtime` is the measurement: it runs the
 * fixture under every Node it finds on the machine and asserts the prediction
 * matches each one's outcome. `npm run gate:checks` clause 6 is what keeps
 * this table, `package.json`'s `engines.node` and `.nvmrc` saying one thing.
 */

import { readFileSync } from 'node:fs';

/**
 * The per-line floors, as a table rather than a semver string, because this
 * file may not gain a dependency and a string would need a parser. It is
 * tsx's own `moduleRegisterHooks` table; see the header. `package.json`'s
 * `engines.node` says the same thing in npm's language, and `gate:checks`
 * clause 6 compares the two so neither can drift.
 */
export const SUPPORTED_NODE = [
  [22, 22, 3],
  [24, 11, 1],
  [25, 1, 0],
  [26, 0, 0]
];

/** `[major, minor, patch]`, or null when the string is not a version. */
function parseVersion(version) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(String(version).trim());
  if (match === null) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** Is `parts` at or above `floor`? */
function atLeast(parts, floor) {
  for (let i = 0; i < 3; i += 1) {
    if (parts[i] !== floor[i]) return parts[i] > floor[i];
  }
  return true;
}

/**
 * Can this Node run the TypeScript checks without splitting every module in
 * two? tsx's own predicate: the first row whose major matches decides, and the
 * last row is the catch-all every higher major falls through to, so 23.x and
 * 25.0.x are refused while 27 and above are admitted.
 */
export function nodeIsSupported(version = process.versions.node) {
  const parts = parseVersion(version);
  if (parts === null) return false;
  for (let i = 0; i < SUPPORTED_NODE.length; i += 1) {
    const floor = SUPPORTED_NODE[i];
    if (i === SUPPORTED_NODE.length - 1 || parts[0] === floor[0]) {
      return atLeast(parts, floor);
    }
  }
  return false;
}

/** The table written in npm's language, e.g. `^22.22.3 || ... || >=26.0.0`. */
export function supportedNodeRange() {
  return SUPPORTED_NODE.map((floor, i) => {
    const prefix = i === SUPPORTED_NODE.length - 1 ? '>=' : '^';
    return `${prefix}${floor[0]}.${floor[1]}.${floor[2]}`;
  }).join(' || ');
}

/** The version `.nvmrc` names, or null when it cannot be read. */
function nvmrcVersion() {
  try {
    const text = readFileSync(new URL('../.nvmrc', import.meta.url), 'utf8');
    const first = text.trim();
    return first === '' ? null : first;
  } catch {
    return null;
  }
}

/**
 * Refuse, before an expensive probe starts, when the runtime npm actually
 * invoked cannot run the TypeScript checks. `build/ts-runner.mjs` calls this
 * as the first statement of its `tsxCli` function, which is the one place every
 * TypeScript check resolves its runner, so one call reaches all of them.
 *
 * The sentence names the version found, the range, and the files that decide
 * it. It never prints a path under the person's home and never prints
 * `process.env`.
 */
export function assertSupportedRuntime(version = process.versions.node) {
  if (nodeIsSupported(version)) return;
  const pinned = nvmrcVersion();
  const lines = [
    `Node ${version} cannot run Tortie's TypeScript checks.`,
    `They need ${supportedNodeRange()}.`,
    'Below those lines the TypeScript runner loads two copies of every ' +
      'module, so a registration made through one is invisible to the other ' +
      'and a check can pass for the wrong reason.',
    pinned === null
      ? '.nvmrc names the version this repository is verified on.'
      : `.nvmrc names ${pinned}, the version this repository is verified on.`,
    "The range is declared in package.json's engines field and in " +
      'build/verification-checks.mjs.'
  ];
  throw new Error(lines.join(' '));
}

/** The sixth type's name, exported so build/assert-hermetic-checks.mjs names it once. */
export const XCODE_HARNESS = 'Xcode harness';

export const CHECK_TYPES = [
  'pure contract or state test',
  'adapter integration test',
  'electron harness',
  'tmux harness',
  'remote machine probe',
  XCODE_HARNESS
];

/** The default statements, so the table below stays readable. */
const NEEDS = {
  pure: 'node and the repository install from package-lock.json; nothing else on the host',
  vitest:
    'node and the repository install; every effect is injected, no native stream is subscribed and no live process table is read',
  native:
    'the platform native primitives behind the injected seams: FSEvents delivery through the installed @parcel/watcher binding, /bin/ps, git',
  electron:
    'the electron dist under node_modules (placed at install time, never fetched during a check), the vendored tmux, a scratch profile and a scratch tmux socket of its own',
  tmux: 'the vendored tmux on a scratch -L socket of its own; the operator server is read only',
  loopback:
    'a loopback sshd scratch machine the harness starts itself with keys it generates; no operator credential is read',
  realMachine:
    'a real second machine the operator names, plus an SSH identity the operator has loaded',
  xcode:
    "the full Xcode (26.3 is the version verified), its xcodebuild and simctl, the iOS 26.3 Simulator runtime and the iPhone 16 Pro device type; no Apple account, no team and no keychain, because a Simulator build signs ad hoc; and a Simulator of the run's own, created, booted, shut down and deleted by build/simulator-run.mjs"
};

/**
 * The one skip rule the sixth type may state, and build/assert-hermetic-checks.mjs
 * clause 7 holds every entry of that type to it: the script behind the entry
 * must call the helper's preflight, `simulatorHarnessMissing(`, and exit 2 with
 * its sentence.
 */
export const XCODE_SKIP =
  'refuses, exit 2, with one sentence naming what is absent (xcodebuild, simctl, a Simulator runtime or the device type) before anything is created; it never passes quietly, it is in no battery, and no build gate reads its result';

const SKIP = {
  never: 'never skips',
  neverFinally:
    'never skips; the Electron and any scratch tmux server are ended in a finally block through build/electron-run.mjs',
  refuse:
    'refuses with a sentence naming the missing machine or key; it never silently passes and no static gate reads its result',
  release:
    'runs only against a packaged release artifact; without one it fails with the reason, it does not skip'
};

const pure = (name, needs = NEEDS.pure, skip = SKIP.never) => ({
  name,
  type: 'pure contract or state test',
  needs,
  skip
});
const adapter = (name, needs, skip = SKIP.never) => ({
  name,
  type: 'adapter integration test',
  needs,
  skip
});
const electron = (name, needs = NEEDS.electron, skip = SKIP.neverFinally) => ({
  name,
  type: 'electron harness',
  needs,
  skip
});
const tmux = (name, needs = NEEDS.tmux, skip = SKIP.never) => ({
  name,
  type: 'tmux harness',
  needs,
  skip
});
const remote = (name, needs = NEEDS.loopback, skip = SKIP.neverFinally) => ({
  name,
  type: 'remote machine probe',
  needs,
  skip
});
const realRemote = (name) => remote(name, NEEDS.realMachine, SKIP.refuse);
const xcode = (name, needs = NEEDS.xcode) => ({
  name,
  type: XCODE_HARNESS,
  needs,
  skip: XCODE_SKIP
});

export const CHECKS = [
  // The vitest suite, in lanes (Phase 145 stage 5).
  {
    name: 'test',
    type: 'aggregate',
    members: ['test:hermetic', 'test:native'],
    needs: 'whatever its members need',
    skip: 'never skips'
  },
  pure('test:hermetic', NEEDS.vitest),
  adapter('test:native', NEEDS.native),

  // Static conformance gates. Every one runs from node and the lockfile
  // install alone, through the pinned tsx runner in build/ts-runner.mjs.
  //
  // Phase 262. The runtime that runner is allowed to run on:
  // build/conformance-runtime.mjs runs the committed registry regression
  // build/p262-registry-loader.mts under the pinned tsx on every Node it
  // finds already installed on the machine, and asserts SUPPORTED_NODE above
  // predicts each one's outcome. It installs nothing, launches no Electron,
  // starts no tmux server and opens no ssh; a Node line this machine does not
  // have is reported and skipped rather than failed.
  pure('conformance:runtime'),
  pure('conformance:agents'),
  // PHASE 335. build/conformance-harnessprobes.mjs reads six clauses out of
  // the source with its comments blanked (build/scan-source.mjs): a harness
  // launch (GMUX_SMOKE or GMUX_SHOT) version-probes no agent its mode did not
  // name, the hold is isIsolatedLaunch asked before every spawn detection
  // makes, the default names nothing, and exactly two modes name agents, the
  // shadow smoke its own droid copies and the resume conformance the agents it
  // was asked for, before the core boots. Its sixteen ablations run in memory
  // on every invocation. Plain node, inside `npm run build`; it spawns nothing,
  // writes nothing and reads nothing outside the tree it is pointed at. Well
  // under a second.
  pure('conformance:harnessprobes'),
  // Phase 242.2. It stays `pure`: condition 88g runs the shipping image-put
  // text under /bin/sh, synchronously, over a scratch directory it removes in
  // a finally, which needs node and the repository install and nothing else on
  // the host. `conformance:redline-write` below is the same shape. PHASE 336:
  // conditions 115 to 117 run the six folder-bound texts and folder-pin under
  // /bin/sh AND /bin/dash, with git and shasum under them, over one scratch
  // tree under /private/tmp removed in a finally and with HOME pointed inside
  // it (build/p336/script-arms.mjs); both shells ship with macOS, and nothing
  // under the person's home is named. PHASE 340: conditions 127, 130, 137 and
  // 138 run build/p340/far-check.mts once in the pinned tsx, being the
  // shipping far check under /bin/sh, /bin/dash and /bin/ksh inside /bin/zsh
  // over thirteen scratch trees, and the shipping test runner over a FAKE ssh
  // (a /bin/sh script, under node-pty) at a host under `.invalid`; those
  // shells ship with macOS, no real ssh starts, and everything is under one
  // mkdtemp in /private/tmp removed in a finally.
  pure('conformance:machines'),
  // Phase 187's guard. It is a vitest file rather than a tsx probe because the
  // exec plane is replaced by a function, which is the seam vitest owns, and it
  // drives the real feed's own state machine over 25 closes per arm.
  pure('conformance:remoteclose', NEEDS.vitest),
  // PHASE 326. build/conformance-farattach.mjs reads eleven rules out of the
  // source with its comments blanked (build/scan-source.mjs): an attach to a
  // session on another machine never lists this Mac's server, waits bounded for
  // its create or one fresh list and spawns nothing for a pane that has gone,
  // and a pass never counts, rescues or writes over a session a create in this
  // process is binding. About a second; it spawns nothing and reads nothing
  // outside the tree it is pointed at.
  pure('conformance:farattach'),
  pure('conformance:installs'),
  pure('conformance:context'),
  pure('conformance:overview'),
  // PHASE 293. The session manager: build/p293/conformance-manager.mjs runs
  // build/p293/manager-conformance-probe.mts under the pinned tsx, which drives
  // the SHIPPING gates predicate, batch loop, projection, view, cells and truth
  // table, and the press and the batch in actions.ts over the REAL renderer
  // store with every lifecycle verb replaced by a recorder, then reads the
  // domain's source with the TypeScript parser for the refusals: no DOM menu,
  // no stacked confirm, no data-session-id, the discard and kill bridges
  // reached only through the store's verbs, every per-row verb below a
  // freshRow(, no name handed to a lifecycle call. One plain node, no
  // Electron, no tmux, no ssh, no agent; its one write is an asset stub under a
  // mkdtemp in the system temporary directory, removed in a finally.
  pure('conformance:manager'),
  pure('conformance:redline'),
  // Phase 226. The guarded write channel: build/conformance-redline-write.mjs
  // drives the SHIPPING src/main/fs/guarded-write.ts under node over a scratch
  // directory the probe makes and removes in a finally, one arm per refusal
  // and per protection, then over ablated copies of the channel one clause
  // each. It launches no Electron and reads nothing under the person's home.
  pure('conformance:redline-write'),
  pure('conformance:save'),
  // Phase 247. Which door a path in a transcript takes:
  // build/conformance-pathdoors.mjs drives the SHIPPING sequence under node
  // over hostile shapes it builds on a real disk, then over ablated copies of
  // it one clause each. It launches no Electron, and `shell.openPath` is
  // never called by anything it runs, because electron is not in the probe's
  // module graph at all.
  pure('conformance:pathdoors'),
  // Phase 368 (issue 44). build/conformance-terminal.mjs reads the tree with
  // the TypeScript parser, comments blanked, and holds nine rules: the attach
  // and the create carry a size, one width provider from the shared tables on
  // all three terminals, Copy bounded by the terminal's columns, the link
  // handler's one route and its refusals, never `allowNonHttpProtocols` or
  // `FORCE_HYPERLINK`, `-T hyperlinks` on the local attach and on another
  // machine only from 3.4, and the frame re-freeze this Mac's alone; each rule
  // asked again over in-memory copies with it broken. It spawns nothing and
  // reads nothing under the person's home.
  pure('conformance:terminal'),
  // Phase 273. The containment gate every fs mutation asks:
  // build/conformance-containment.mjs drives the SHIPPING src/main/fs/paths.ts
  // under node over a fixture the probe builds and removes in a finally — the
  // phase's escape checklist, row by row — then over ten ablated copies of the
  // guard, one clause each, each naming the rows it owns. It launches no
  // Electron and reads nothing under the person's home.
  pure('conformance:containment'),
  // Phase 274. The identity question this phase added: do these two paths name
  // ONE folder. build/p274/conformance-samefolder.mjs drives the SHIPPING
  // src/main/fs/folder-identity.ts under node over a fixture it builds in a
  // mkdtemp under /private/tmp, and AGAIN over a case-sensitive APFS disk image
  // it creates with hdiutil (no sudo) and detaches and deletes in a finally —
  // because a gate that only ever sees the operator's case-insensitive boot
  // disk cannot catch the merge danger. Then it reads the identity door, the
  // answer spelling and the no-case-folding refusal out of the shipping source,
  // and drives nine ablated copies of the module, one clause each. It launches no
  // Electron, spawns no agent and reads nothing under the person's home.
  adapter(
    'conformance:samefolder',
    'macOS hdiutil, to create and attach a case-sensitive APFS disk image with no sudo, detached and deleted in a finally; and a mkdtemp under /private/tmp so the /tmp row has its own twin spelling',
    'never skips; on a host with no hdiutil it says in ONE LINE which column is therefore not covered rather than passing quietly, and P274_REQUIRE_IMAGE=1 turns that degradation into a failure'
  ),
  // Phase 276. The login-shell answer, cached once per launch instead of once
  // per session: build/conformance-shellenv.mjs runs three lanes of
  // build/shellenv-conformance-probe.mts, which drives the SHIPPING cache in
  // src/main/tmux/resolve.ts and the SHIPPING watcher in src/main/env/ over the
  // modules' own seams — a counting fake for the capture, a fake directory
  // watcher the gate fires by hand, a fake clock so the 400 ms debounce and the
  // 5,000 ms floor are read as numbers rather than waited out — then reads the
  // refusals out of the tree. It SPAWNS NO SHELL, which is the point rather than
  // a convenience: the phase exists because `zsh -lic` is about a second on the
  // operator's machine. No Electron, no tmux, no ssh, nothing under the person's
  // home, and nothing written anywhere.
  pure('conformance:shellenv'),
  pure('conformance:filehistory'),
  pure('conformance:historysearch'),
  // Phase 202. The logins domain: it runs build/conformance-logins.mjs, which
  // scans the shipping source for the refusals and runs the shipping store
  // over a scratch root and over four ablated copies of itself.
  pure('conformance:logins'),
  // PHASE 374 (build/p374/SPEC.md §7.2). Where a usage token goes, and what the
  // received row may touch: build/conformance-usage.mjs reads src/main/usage,
  // src/shared/usage.ts, src/shared/settings.ts and the Antigravity splice in
  // src/main/sessions/create-local.ts with the TypeScript parser and its type
  // checker (a module, not a process) and drives the SHIPPING service, table
  // and generated script through build/usage-conformance-probe.mts. Twelve
  // rules, G1 to G12 (G12, since Phase 375, the Antigravity address only where
  // it may go), each asked again over copies with it broken, the Codex
  // fall-through first, every one red on exactly its own rules beside an
  // unedited control. It starts the pinned tsx and, below it, /bin/sh over the
  // generated script in a scratch directory; its copies are dot-named siblings
  // of src/main/usage removed in a `finally`. No Electron, no tmux, no network,
  // no keychain, no agent, nothing under the person's home.
  // `ablation:p374` is the attack beside it.
  pure('conformance:usage'),
  // Phase 204. The credential store Tortie owns: it runs
  // build/conformance-credentials.mjs, which scans the shipping source for the
  // refusals, being the payload never on a command line, -A never passed and
  // the person's own location refused by name, and runs the shipping domain
  // over an injected keychain and over twelve ablated copies of itself. It
  // opens no keychain and reads nothing under the person's home.
  pure('conformance:credentials'),
  pure('conformance:arch'),
  pure('conformance:arch:modules'),
  pure('conformance:reading'),
  // Phase 257. The fact base: build/conformance-facts.mjs runs the shipping
  // reader, extractor and store under the pinned tsx over eight committed
  // fixtures, this checkout's own src/ and a scratch arch.db, then over
  // twenty-two ablated copies of src/main. One plain node for the watcher
  // gate, no git, no Electron, nothing under the person's home.
  pure('conformance:facts'),
  // Phase 258. The computed ladder, the units and the reading surface's
  // numbers: build/conformance-evidence.mjs runs the SHIPPING evidence,
  // skeleton, map and store modules under node over six committed fixture
  // trees and eight planted graphs, then over an ablated copy of src/main
  // once per clause. It launches no Electron, starts no git, and its one
  // write is a scratch arch.db under a directory it removes in a finally.
  pure('conformance:evidence'),
  // Phase 259. The bounded semantic pass: build/conformance-semantic.mjs runs
  // the SHIPPING block composer, validator, citation grader and floor under
  // the pinned tsx over the committed fixtures in build/fixtures/semantic/,
  // measures the seven planted lies against the shipping refusals, then runs
  // the same probe over an ablated copy of src/main once per clause. It
  // spawns NO AGENT, starts no Electron and spends NO TOKEN; its only writes
  // are the ablated copies under a directory it removes in a finally.
  pure('conformance:semantic'),
  // Phase 207. The frame hue: build/conformance-hue.mjs runs the shipping
  // rotation and text rule under node over all 360 degrees and a synthetic
  // ground, then over twelve ablated copies of the code, one clause each.
  pure('conformance:hue'),
  // PHASE 248. The wide block in the markdown preview: it runs
  // build/p248/assert-wide-blocks.mjs, which reads the shipped stylesheet by
  // matching braces, evaluates the shipped width expression in node at every
  // pane the app run drove and compares it with what the browser drew, and
  // re-derives the affordance's contrast on both bases from tokens.css. It
  // then runs the same rules over twelve ablated copies of the stylesheet, one
  // clause each. It launches no Electron, starts no tmux server, spawns
  // nothing at all and reads nothing under the person's home.
  pure('conformance:wideblocks'),
  // PHASE 255. The windowed markdown preview: it runs
  // build/p255/assert-preview-window.mjs, which drives the SHIPPING window
  // scanner, chunk parser, rehype plugin lists and deferral guard under node
  // over this repository's own markdown, the research 116 twins and fixtures
  // it writes itself, compares the drawn page with a re-derived old
  // react-markdown render, and then runs the same probe over 23 ablated copies
  // of the module directory, one clause each, removed in a finally. It
  // launches no Electron, starts no tmux server, spawns only the pinned tsx
  // and reads nothing under the person's home.
  pure('conformance:preview'),
  // PHASES 151, 347 AND 365. build/conformance-watcher.mjs holds the FSEvents
  // exclusion budget, the open file watch and, since Phase 365
  // (build/p365/SPEC.md §7.1), the watcher process, its one queue and the five
  // sites that ask it: rules W365-1 to W365-10 read the shipping source with
  // comments blanked, and build/watcher-conformance-probe.mts DRIVES the queue
  // and main's host over a fake native module, a fake process and a fake clock;
  // every rule is then proved by in-memory plants laid over the tree, each red
  // on its own rule. When out/ is built it also reads which modules the built
  // bundles require at load. It spawns only the pinned tsx, opens no FSEvents
  // stream, loads no native module, launches no Electron, starts no tmux
  // server and reads nothing under the person's home.
  pure('conformance:watcher'),
  // PHASE 215. The shared question every harvest descriptor must answer, the
  // codex sub agent predicate, the chain walk and the boot repair.
  // build/conformance-derived.mjs writes every fixture itself into a scratch
  // directory it removes in a finally block, drives the SHIPPING repair over a
  // fixture manifest and a fixture codex store, and then runs the same probe
  // over fourteen ablated copies of the pure module, one clause each.
  pure('conformance:derived'),
  pure('conformance:handback'),
  // PHASE 311. The phone mock may not invent a word Tortie does not say.
  // build/p311/copy-drift.mjs extracts every user-visible string the screens in
  // docs/design/phone/ draw, splits each at Tortie's own ` · ` separator, and
  // judges every segment against a declared ledger: owned by a named module and
  // compared to it byte for byte, or data with its reason, or owed by a named
  // later phase and printed on every run. A segment no rule covers fails by
  // name. Its --self-test arm re-judges in-memory mutations of the mock — a
  // curly quote straightened, a letter dropped, a status word swapped, an
  // undeclared sentence added, an agent name the registry does not carry — and
  // each must go red. It spawns nothing, writes nothing and reads only the mock
  // and the modules the ledger names. PHASE 316.6 adds the Needs input and
  // Settings tabs, Unpair's question, the conversation drawn as markdown and
  // the link's alert to the twelve screens it judges: every word owned by
  // Copy.swift or the Mac module it quotes, every agent word declared by its
  // exact string, the owned-rule floor at 48 (the fix round dropped the `•`
  // and `more columns` rules with the words) and Copy.swift's floors at 39 Mac
  // words and 7 named controls, with two more mutations (a tab label
  // re-cased, the Mac's Remove renamed). MARKDOWN OFF (his ruling of
  // 2026-10-02): the conversation's answer drawn as markdown and the link's
  // alert are owed to the later phase that switches markdown back on, their
  // words printed as owed on every run, and the owned-rule floor is 47 with
  // `Open` among them.
  pure('conformance:phonecopy'),
  // PHASE 313, the door. Two checks, and they are two because they are two
  // different METHODS against the same domain and neither is the other's
  // proof.
  //
  // `conformance:pocket` READS the source with the TypeScript parser: one
  // `listen`, the address from the allowlist function alone, the string
  // 0.0.0.0 nowhere, the route table closed and every row a read, no write
  // verb and no credential import, no Authorization and no cookie, nothing
  // secret in a path, /pair dead outside its window, Referrer-Policy from one
  // place, the disposer owning the listener, and nothing secret reachable from
  // a log call. It binds nothing and opens nothing.
  //
  // `conformance:pocket:hostile` DRIVES a live door on 127.0.0.1 on a port it
  // found for itself, with a throwaway self-signed identity under a mkdtemp,
  // all of it ended in a `finally`. It is the phase's attack, and its honest
  // arms are in the same table as its refusals so a door that is merely OFF
  // fails it.
  //
  // THERE WAS A THIRD, `conformance:pocket:page`, and it is gone with the thing
  // it judged. `src/main/pocket/page/` was built and could not be reached under
  // this phase's own mechanism 5 — no script, no cookie, no bearer, no URL
  // token — and the operator ruled "lets skip the web app" on 2026-09-22. The
  // page's three rules came out of `conformance:pocket` and five arms out of
  // `ablation:p313` in the same change. The seven screens the page implemented
  // are still at `docs/design/phone/` and are Phase 316's to build in Swift.
  //
  // Neither of the two starts an Electron, a tmux server, an ssh or an agent,
  // spends a token, or reads anything under the person's home. NEITHER BINDS A
  // REAL INTERFACE: `host` and `port` are deps of the server and every check
  // passes 127.0.0.1 and 0, which is what build/p313/SPEC.md §4 exists to make
  // true rather than promised. PHASE 316.5 adds K3, THE PUSH KEY NEVER ENTERS
  // THE DOOR (the alerts' port on the host answers an id, a sentence, whether
  // a key was kept, and nothing else), counts thirteen channels in B1, and
  // gives the hostile client the presentation's alert address to refuse. And
  // research 136's word: N3 lets `pending` alone say `alerts`, only as the
  // literal true, which the hostile client reads both ways (17m to 17o).
  pure('conformance:pocket'),
  pure('conformance:pocket:hostile'),
  // PHASE 314, the push. build/conformance-push.mjs READS src/main/push/, the
  // wake rule and the seam with the TypeScript parser — Apple's two hosts
  // spelled once inside apnsOrigin, allowRemote passed nowhere, the composer
  // reading seven row fields and no others, every word it draws Tortie's,
  // beginShutdown closing admission first, no secret in a log call, the walls
  // by import type, one age function, and the seam's one status word held to
  // statusVisual's — and its driven half, build/p314/push-conformance.mts
  // through the pinned tsx, drives the SHIPPING sender, composer and engine
  // with an injected clock against the APNs stand-in on 127.0.0.1, which it
  // starts and closes in its own `finally`, behind a fence that refuses any
  // socket to anything but loopback BEFORE it is made. The key is a scratch
  // P-256 key generated in memory. No Electron, no tmux, no ssh, no agent, no
  // token, NO NETWORK, and nothing under the person's home. PHASE 316.5 wires
  // the push for a person and holds the wiring here too: H2 reads exactly ONE
  // allowRemote in src/, `!isHarnessLaunch(process.env)` in
  // src/main/alerts/index.ts; P1 is the production composition (the engine
  // and the sender built only there, the push seam and src/main/push/, the
  // engine only after `deps.ready()` and the destinations are read, nothing
  // under src/main/alerts/ naming the core's getter); P2 is the quit order in
  // the ordered disposer; G1 and W1 read src/main/alerts/ as well. Its fix
  // round widened P1 (the origin's own parameter picks Apple's host, and a
  // dead token reaches the door's durable drop) and added P3 (a harness launch
  // never opens the file panel). Twenty-six rules.
  pure('conformance:push'),
  // PHASE 316.2, the iPhone app. `conformance:ios` READS ios/ AS TEXT in plain
  // node with a small Swift lexer of its own, which is why it can run inside
  // npm run build on a machine with no Xcode: the colours are tokens.css's dark
  // base by name, no drawn literal outside Copy.swift, the network in
  // DoorClient.swift alone and https only, both DEBUG seams inside #if DEBUG,
  // exactly one ATS exception and no background mode, no NetworkExtension, no
  // web view, the person's ask through Text(verbatim:) only, screenshots off in
  // the test plan, build/p316/vectors.mjs --check (the one child it spawns,
  // through the pinned tsx), and (k) no trapping arithmetic on a number the
  // door sends. PHASE 316.3 added the tailnet node's rules and PHASE 330
  // retires them with it (build/p330/SPEC.md §6.4): (l) no Tailnet directory,
  // no TailscaleKit and no .xcframework; every Keychain item ThisDeviceOnly;
  // the app's own privacy manifest; no tailnet key and no one-shot secret
  // written anywhere; (t) mutual TLS, TLS 1.3, a pinned verify block and a
  // bounded HTTP/1.1 reader that refuses the hostile door's HTTP arms; (u) no
  // DEBUG in a Release configuration; (v) the phone always draws a sentence.
  // Every scanner is proved on its own fixtures first. No Xcode, no
  // Simulator, no Electron, no socket. 316.3's HARDENING ROUND reads every
  // property list through CoreFoundation's /usr/bin/plutil rather than a
  // reader of its own, which is the one host tool it needs and every Mac has.
  // PHASE 316.4 adds (r), the app icon: the brand master under docs/brand/
  // laid over tokens.css's light --bg-canvas, every pixel checked with the
  // gate's own arithmetic, RGB with no alpha channel, the catalog holding it
  // alone; and (s), his team once in the app's Release configuration with
  // automatic signing, every Debug configuration ad hoc with no team, no
  // profile named, and the bundle id he registered. Both are read in node:
  // the PNG through build/png-read.mjs, nothing new on the host. PHASE 316.5
  // adds (w), the entitlement: `aps-environment` = `development` and nothing
  // else, named by the app's two configurations alone, no background mode and
  // no `remote-notification` anywhere, and the Mac's compiled topic and team
  // equal to the app's; and (x), the alert's refusals: registration with Apple
  // once and only in a Release build, the permission asked once and only of a
  // Mac whose pending answer says it can send (research 136), `userInfo` read
  // by the tap's parser alone, no badge written by the phone, no service
  // extension and no log call anywhere in the app. (d) counts five DEBUG seams
  // with `-TortieDebugPushToken`. PHASE 316.6 widens (a) (the tab bar's badge
  // set in Tokens.swift alone, from its two tokens), (b) (three tabs, the bar
  // never hidden, no tab stored), (k) (one named scope, the markdown renderer,
  // valid only while it names no door type), (n) (who deletes a pairing item,
  // the record before any key, Unpair seeing the store's error) and (x) (the
  // unregister once, in the #else of #if DEBUG, after the record went), holds
  // build 4 in (s), and adds (y), the renderer's bounds, and (z), nothing
  // fetched and one way out: twenty-four rules. Its RULED ROUND (2026-10-01)
  // adds to (y) the agent's own numbers (an ordered item draws the digits it
  // wrote, D17) and the page cost (an answer past MarkdownCaps.pieces, the
  // thirteenth cap, drawn as written, exactly as 28d89295's AnswerText drew it,
  // every link and image address removed): clauses y10 to y16. MARKDOWN OFF
  // (his ruling of 2026-10-02): y2 pins MarkdownCaps.pieces at 0, so every
  // answer is drawn as written; the parser and its clauses stay, held, for a
  // later phase.
  pure(
    'conformance:ios',
    'node and the repository install from package-lock.json, and macOS\'s own /usr/bin/plutil (every Mac has it, with or without Xcode), which reads every property list under ios/ as CoreFoundation does'
  ),
  // Its attack: one plant per clause, at least one per rule (a) to (s), each
  // into a `cp -Rc` clone under /private/tmp (build/vendor/ is linked, never
  // copied, and no arm may plant there), each required to redden THE RULE
  // THAT OWNS IT as a delta against the base, each file restored (or a planted
  // file removed) and proved by sha256, the clone removed in a `finally` and
  // on a signal, and the working tree's bytes asserted unmoved. About a
  // minute and a half (133 arms, 88 s at Phase 316.4; 154 arms since Phase
  // 316.5, whose plants break (d)'s fifth seam, (w) and (x) one clause at a
  // time; 184 since Phase 316.6, whose thirty break (a), (b), (k), (n), (s)
  // and (x) and every clause of (y) and (z); 191 since its ruled round, whose
  // seven break y10 to y16; 192 since markdown went off, whose y2b puts the
  // page cap's 26 back). No Xcode, no Electron, no socket.
  pure(
    'ablation:p316',
    "node and the repository install from package-lock.json, and macOS's own /usr/bin/plutil, which the gate it runs reads every property list with"
  ),
  // The XCTest unit tests, on a Simulator of their own: decoding, the page
  // arithmetic and its refusals, the pin, and every vector the shipping
  // TypeScript wrote. build/p316/test-ios.mjs builds for testing into a scratch
  // derived data path, reads every Mach-O file of both built apps and, since
  // Phase 316.4, of a Release archive for the DEVICE made unsigned with no team
  // (no NetworkExtension link, no TailscaleKit, no code coverage section, no
  // DEBUG seam's argument string since Phase 330, and the archive not
  // signed), then runs TortieTests on
  // an iPhone 16 Pro it creates on iOS 26.3 (P316_RUNTIME=18.3 for the floor),
  // or the device P316_DEVICE names (Phase 333.4), through
  // build/simulator-run.mjs, which shuts it down and deletes it in a
  // `finally` and on SIGINT, SIGTERM and SIGHUP. It opens no socket and starts
  // no Electron. Since Phase 330 it also stands up an in-process door on
  // loopback that asks for a client certificate, for P330TransportTests, and
  // ends it in a `finally`. PHASE 316.5 adds the fifth DEBUG seam,
  // `-TortieDebugPushToken`, to the Release read; a read both ways that the
  // Release app holds `registerForRemoteNotifications` and the Debug app does
  // not, so no Simulator run can ask Apple for an address; the built Debug
  // app's entitlements read exactly `aps-environment` = `development`; and the
  // AlertsTests rows. It never asks Apple for a token. PHASE 316.6 reads
  // `unregisterForRemoteNotifications` both ways too (Release holds it, Debug
  // none, its own problem line, the PASS words unchanged), runs the tabs,
  // Settings, Unpair and markdown rows (UnpairKeychainTests on the real
  // Simulator keychain), and hands P3166_OUTLINE_DIR and P3166_OUTLINE_INPUT
  // to the tests for Method 2, each refused inside the repo or the home.
  xcode('test:ios'),
  // PHASE 333.4's device drive, build/p3334/probe-p3334.mjs: the SAME UI test
  // probe:p316 drives (P316DriveUITests), against the SAME door
  // (build/p316/hostile-door.mjs's honest arm, its own process on loopback,
  // one per paired drive, ended in a `finally`), on Simulators made one at a
  // time by build/simulator-run.mjs's withSimulator, over the matrix of the
  // devices App Review uses: the iPad Air 11-inch (M3), the iPhone SE (3rd
  // generation) with Touch ID, and the iPhone 16 Pro with nothing enrolled and
  // with Face ID (the controls), each on iOS 26.3 and 18.3. Three builds into
  // scratch derived data (Debug and Release for testing, Release as it ships);
  // per row the kind the helper read from the device type, the shipping app
  // installed and read back, a paired drive with End behind Touch ID, Face ID
  // or a typed passcode, the Terminal turned and back, and See a sample. The
  // iOS 27 rows and iPhone Duo print UNMEASURED with their reasons. No
  // Electron, no Tailscale, no DNS, no APNs, no photograph, nothing installed.
  // About 70 to 90 minutes for the eight rows, one lock slot, a verifier's
  // only. `--grader-self-test` grades the readings in build/p3334/fixtures/
  // and starts nothing.
  xcode(
    'probe:p3334',
    `${NEEDS.xcode}, the iOS 18.3 runtime, and the iPad Air 11-inch (M3) and iPhone SE (3rd generation) device types`
  ),
  // PHASE 316.2's app run, re-pointed by Phase 330: ONE Electron through
  // build/electron-run.mjs's withElectron (scratch profile, scratch HOME, the
  // socket gmux-p316-<pid>), its door published through the STAND-IN
  // Tailscale (build/p330/tailscale-standin.mjs behind a scratch wrapper named
  // by GMUX_TAILSCALE_BIN, preflighted by sha256, every pid ended in a
  // `finally`, and a real Tailscale in any process sample failing the run),
  // and Simulators through build/simulator-run.mjs's withSimulator, one at a
  // time: iOS 26.3 for the order, the list, a working session, its
  // conversation paged to the first turn and the Remove; iOS 18.3 for the
  // MANDATORY floor arm; both reaching the door through the stand-in's
  // forwarder with the client identity (the transport arm). The hostile door
  // runs in a child process of its own (pitfall b), on loopback, ended in a
  // `finally`, with the HTTP arms the phone's reader must refuse. No key: every
  // window's one-shot secret is scanned for instead. No screenshot. PHASE 316.5
  // adds the alerts: Phase 314's APNs stand-in IN THE PROBE'S OWN PROCESS on
  // 127.0.0.1, a scratch P-256 key written 0600 in the harness directory and
  // deleted in the `finally`, `GMUX_HARNESS_ALERTS` naming both, preflighted
  // loopback-only; each alert handed to a Simulator only through the helper's
  // `handle.push`; the arms N0 to N11, F1+ and ND, research 136's N11 among
  // them (a phone pairing with a Mac that cannot send is never asked), each
  // graded in two steps so an unread block is UNREADABLE; and a fourth
  // Simulator for the phone that denies. Its fix round taps the gone session's
  // alert from the LIST (N6) and from ANOTHER session's screen (N6b), read
  // from the dump before each tap, because a tap over the very session it
  // names changed nothing and passed over a defect every other tap showed. No model turn, and his key is never
  // read. PHASE 316.6 adds a planted markdown session whose images and refused
  // links point at a loopback listener in the probe's own process that must
  // count no connection (MD3, closed in the `finally`), the relay counting the
  // app's own connections (U1), and the arms T2a to T2d, MD1, MD2, S6, U1 on
  // iOS 18.3 with a second drive, HM on the hostile door's markdown arms, and
  // PR with P316_PARENT_IOS: the parent's own app, built into its own derived
  // data and driven by its own UI test on one more Simulator, its link rule
  // read from its own AnswerText.swift in either spelling (the ruled round
  // reads the typealiased `[Link.self] = nil` the first regex missed); MD1
  // holds table-at-caps, past MarkdownCaps.pieces, to one element drawn as
  // written holding every word of its 51 rows. MARKDOWN OFF (his ruling of
  // 2026-10-02): MD1 holds EVERY planted answer to one element drawn as
  // written, MD2 to no link element at all (the drive taps none), and PR each
  // answer to the parent's, character for character. PHASE 333.1 adds the
  // `setup` group (SE1 to SE8 and SEP, on by default, the floor runtime with
  // it): the resting pairing face launched with no code (the seam left out),
  // no camera before Scan code, every site row a button at least 44 points
  // tall on Pairing and in Settings then About under 1.0.0 (8) (read LAST, the
  // fix round), the Allow line under "could not reach" with the relay SHUT and
  // none under a time-out with it HELD, a v:4 and a v:2 code made from a real
  // window's code, SE1, SE2, SE3, SE5 and SE7 again on 18.3, and with
  // P3331_PARENT_IOS the parent's own app and UI test (SEP). The UI drive
  // presses no link, so Safari never opens and no request leaves the Simulator.
  // `--grader-self-test` grades every arm's fixtures and starts nothing.
  xcode(
    'probe:p316',
    `${NEEDS.xcode}, and the iOS 18.3 runtime for the floor arm; beside it ${NEEDS.electron}`
  ),
  // PHASE 345's app run, build/p345/probe-p345.mjs (build/p345/SPEC.md §5.3):
  // one iPhone, several Macs. TWO Electrons AT ONCE through
  // build/electron-run.mjs's withElectron, the second nested inside the
  // first, each on its own scratch profile, HOME (ZDOTDIR and HISTFILE set)
  // and socket gmux-p345a/b-<pid>, each published through its own STAND-IN
  // Tailscale (preflighted by sha256, a real Tailscale in any process sample
  // failing the run) and named by its own build/p332/dns-standin.mjs, the
  // first with its alerts armed as probe:p316's N arms arm them (Phase 314's
  // APNs stand-in in the probe's own process, a scratch P-256 key under its
  // harness directory, deleted in the `finally`); three node doors of
  // build/p316/hostile-door.mjs (`twin` with --name and --alerts, two honest
  // ones with --name), each its own process on loopback ended in the
  // `finally`; build/p345/sni-relay.mjs in the probe's own process, the ONE
  // loopback port the app dials, reading each ClientHello's server name and
  // counting each Mac's connections; and Simulators through
  // build/simulator-run.mjs's withSimulator, one at a time, iOS 26.3 then the
  // 18.3 floor, HEAD's app and, with P345_PARENT_CHECKOUT, build 10's, each
  // driven by its own P316DriveUITests. No model turn, no vendor agent, no
  // real Tailscale, DNS or APNs, no photograph. `--grader-self-test` grades
  // every arm's fixtures and starts nothing; `--preflight`, which the npm
  // script runs first, refuses by name when Xcode is absent before the
  // harness socket is made.
  xcode(
    'probe:p345',
    `${NEEDS.xcode}, and the iOS 18.3 runtime for the floor device; beside it ${NEEDS.electron}, twice at once`
  ),
  // PHASE 337.5's app run, build/p3375/probe-p3375.mjs (build/p3375/SPEC.md
  // §7.3): selecting text on the phone's Terminal the iPhone way, over See a
  // sample. The phone ALONE: no door, no Mac, no Electron, no tmux, no
  // Tailscale, DNS or APNs, no model turn, no photograph. HEAD's DEBUG app
  // and, with P3375_PARENT_IOS, the parent's ios/ copied into the run
  // directory with HEAD's P3375SelectUITests.swift added, each built for
  // testing by build/simulator-run.mjs's xcodebuildRun into scratch derived
  // data; Simulators through its withSimulator, ONE AT A TIME, iOS 26.3 then
  // the 18.3 floor, HEAD's arms then the parent's on each. One XCTest method
  // per arm (N1 to N7 at HEAD, G1 to G5 at HEAD and the parent), the device's
  // pasteboard read inside each by the helper handle's `pasteboard()` behind a
  // file the UI test waits for, every expected text re-derived from
  // ios/Tortie/Sample/sample.json, never read from the app. His shell history
  // is stat'd before and after. `--grader-self-test` grades readings written
  // in the file and boots nothing; `--preflight` boots nothing either.
  xcode('probe:p3375', `${NEEDS.xcode}, and the iOS 18.3 runtime for the floor device`),
  // PHASE 330's app run: the door published through Tailscale Funnel, with
  // the Funnel driven through the STAND-IN build/p330/tailscale-standin.mjs
  // behind a /bin/sh wrapper in the scratch world, named by GMUX_TAILSCALE_BIN
  // and PREFLIGHTED by sha256 before any launch. ONE Electron for arms 1 to 10
  // on a scratch profile, a scratch HOME and the socket gmux-p330-<pid>, then
  // two more one after the other for the orphan (the app's MAIN pid SIGKILLed,
  // never the shim, and a decoy with the child's argv), each through
  // build/electron-run.mjs's withElectron. The process table is sampled every
  // second and ANY real Tailscale under the app, or run as a command, fails the
  // run; every stand-in pid and the decoy are ended by pid in a `finally`. The
  // phone is build/p316/node-phone.mjs through the stand-in's loopback
  // forwarder with mutual TLS; nothing binds or dials anything but 127.0.0.1,
  // and Open Tailscale is never pressed. `--grader-self-test` grades recorded
  // fixtures and starts nothing. P330_PARENT_CHECKOUT reads arm 1 at a parent build.
  electron('probe:p330'),
  // PHASE 332's app run, and the parent measurement: pairing waits for the
  // Mac's public name. ONE Electron at a time through build/electron-run.mjs's
  // withElectron, on a scratch profile, a scratch HOME and the socket
  // gmux-p332-<pid>, with build/p330/tailscale-standin.mjs for Tailscale behind
  // its preflight and sampler, build/p316/node-phone.mjs for the phone, and
  // build/p332/dns-standin.mjs, IN THE PROBE'S OWN PROCESS on 127.0.0.1, for the
  // ts.net zone, named by GMUX_POCKET_NAME_SERVERS. No question reaches real DNS:
  // main's UDP sockets are sampled with lsof every 2 s and any peer that is not
  // 127.0.0.1 fails the run and ends the app. Before every launch it writes an
  // agents.json that renames the Gemini, Qwen, Antigravity, Grok and Droid
  // binaries and reads agents:list back, so no agent's --version runs.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  // P332_PARENT_CHECKOUT reads H0 and P1 at a parent build.
  electron('probe:p332'),
  // PHASE 332.1's app run, and the parent measurement: the Pair card draws the
  // Mac's name check, four dots, one moving line and one quiet line. ONE
  // Electron per build through build/electron-run.mjs's withElectron, on a
  // scratch profile, a scratch HOME and the socket gmux-p3321-<pid>, with
  // build/p330/tailscale-standin.mjs for Tailscale behind its preflight and
  // sampler and FOUR build/p332/dns-standin.mjs stand-ins, IN THE PROBE'S OWN
  // PROCESS on 127.0.0.1, each answering a script and each preflighted, named
  // together by GMUX_POCKET_NAME_SERVERS. No question reaches real DNS: main's
  // UDP sockets are sampled with lsof every 2 s and any peer that is not
  // 127.0.0.1 fails the run and ends the app. Before the launch it writes an
  // agents.json that renames the Gemini, Qwen, Antigravity, Grok and Droid
  // binaries and reads agents:list back, so no agent's --version runs. No
  // phone, and Pair is never pressed. `--grader-self-test` grades recorded
  // fixtures and starts nothing. P3321_PARENT_CHECKOUT reads P9 and P7 at a
  // parent build.
  electron('probe:p3321'),
  // PHASE 333.2's app run, and the parent measurement: Settings then Phone's
  // scan line names tortie.sh/iphone, in words. ONE Electron per build through
  // build/electron-run.mjs's withElectron, on a scratch profile, a scratch HOME
  // and the socket gmux-p3332-<pid>, with build/p330/tailscale-standin.mjs
  // behind its preflight and sampler, ONE build/p332/dns-standin.mjs and
  // build/p314/apns-stand-in.mjs IN THE PROBE'S OWN PROCESS on 127.0.0.1, a
  // scratch P-256 key under GMUX_HARNESS_ALERTS deleted in the `finally`, and
  // build/hidden-agents.mjs before the launch. It presses the sheet's own Pair,
  // Allow, Cancel, Choose… and Forget and reads every rectangle of the section.
  // No phone, no agent, no token. `--grader-self-test` grades recorded fixtures
  // and starts nothing. P3332_PARENT_CHECKOUT reads the same arms at a parent.
  electron('probe:p3332'),
  // PHASE 333.1's app run, and the parent measurement: a stranger's first run
  // on the Mac, Settings then Phone's three steps and the return that reads
  // Tailscale again by itself. ONE Electron at a time through
  // build/electron-run.mjs's withElectron, the parent's first
  // (P3331_PARENT_CHECKOUT, required) and then HEAD's, each on a scratch
  // profile inside a harness directory, a scratch HOME and ZDOTDIR with
  // HISTFILE=/dev/null and the socket gmux-p3331-<pid>, with
  // build/p330/tailscale-standin.mjs behind its preflight and sampler (its
  // setAbsent, selfUser, account and readDelayMs modes driven here),
  // build/p332/dns-standin.mjs and build/p314/apns-stand-in.mjs IN THE PROBE'S
  // OWN PROCESS on 127.0.0.1, main's UDP sampled with lsof every 2 s, two
  // build/p316/node-phone.mjs phones, and build/hidden-agents.mjs before every
  // launch. It presses the sheet's own switch, Allow, Try again and Pair and
  // dispatches a return as the helper documents it; it NEVER presses Get
  // Tailscale, Open Tailscale, Approve in Tailscale or Copy link and never
  // calls pocket:setupAction. No agent, no token, no request off the Mac.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  electron('probe:p3331'),
  // PHASE 311's app run, and the only reading of what a blocked row SAYS. ONE
  // Electron on a scratch profile with a scratch HOME and the socket
  // gmux-p311-<pid>, over one git project it builds itself. The `claude` on that
  // HOME's PATH is a nine line /bin/sh script printing the COMMITTED dialog
  // fixtures, so the screen half is the tree's own bytes, NO VENDOR PROCESS RUNS
  // AND NO TOKEN IS SPENT; the hook half is real, POSTed to the app's own
  // loopback route with the 128-bit token read out of the settings file the app
  // itself wrote. Ten arms: today's row live, the row after the hook, the
  // rectangle (one line, tail-truncated, and the whole question in the row's own
  // label), the Catch Me Up line and the question under it, the 200 cap, the
  // redaction on the drawn row, the clear when a SECOND committed dialog arrives
  // with no hook, a control shell row byte for byte, and app.log afterwards with
  // no byte of any body in it. P311_CHECKOUT points it at a parent build.
  electron('probe:p311'),
  // PHASE 316.1's app run: the door SWITCHED ON and read by a node phone, which
  // Phase 313 named and never wrote. Three Electrons ONE AT A TIME on one
  // scratch profile under a harness directory, a scratch HOME and the socket
  // gmux-p313-<pid>, each ended by the helper's `finally`. The door binds
  // 127.0.0.1 and is published through the STAND-IN Tailscale (Phase 330,
  // preflighted by sha256, sampled for any real Tailscale, every pid ended in
  // a `finally`), and the phone (build/p316/node-phone.mjs) dials only the
  // stand-in's loopback forwarder, with the code's public name as SNI and Host
  // and its client certificate, so NO REAL INTERFACE is bound or dialled. The
  // `claude` on the scratch PATH is a /bin/sh script printing the committed
  // Phase 312 dialog fixture and planting the committed research 63 transcript
  // under the scratch HOME, so NO VENDOR PROCESS RUNS AND NO TOKEN IS SPENT.
  // Every file under the profile, the HOME and the log is scanned for each
  // window's one-shot secret and for any PEM private key at the end. The order
  // (on, confirm, published, pair, Allow, the certificate), the three reads
  // with `others`, the conversation paged back to its first turn, a turn
  // appended and read back, the relaunch publishing with no press, and the
  // attack arms that need the real host. P313_PARENT_CHECKOUT reads a parent build.
  electron('probe:p313'),
  // PHASE 333.12's app run: an update that adds a door route keeps every paired
  // phone working. ONE profile relaunched across v0.111.1, v0.111.1 with a
  // planted twelfth route, HEAD and HEAD planted, one Electron at a time, with
  // the Tailscale, DNS and APNs stand-ins, so no vendor process runs and no
  // token is spent. Env: P33312_PARENT_CHECKOUT, P33312_PARENT_PLANTED,
  // P33312_HEAD_PLANTED, P33312_KEEP, P33312_ARMS.
  electron('probe:p33312'),
  // PHASE 314's app run: the push driven inside the real app BY REAL AGENTS
  // (the operator's ruling of 2026-09-22). ONE Electron on a scratch profile
  // under a harness directory, a scratch HOME and the socket gmux-p314-<pid>,
  // with GMUX_HARNESS_PUSH arming src/main/harness/push-seam.ts under its six
  // refusals (the mock keychain and loopback-only origins among them), and
  // since Phase 330 the door published for the seam's pairing through the
  // STAND-IN Tailscale (preflighted, sampled, every pid ended). The
  // blocks are a Gemini CLI's first-run trust question under the scratch home
  // (no account, no turn) and a Claude Code under the person's own sign-in whose
  // real permission request arrives through its hook, twice, refused each time:
  // TWO model turns in the whole run. Every arm first reads from MAIN whether
  // the session really blocked, and one that did not reads UNREADABLE (exit 2),
  // never a push failure. The APNs key is a scratch P-256 key generated in the
  // probe and deleted in its `finally`; Apple is the stand-in, two loopback h2c
  // listeners IN THE PROBE'S OWN PROCESS, closed in the same `finally`; every
  // agent process it saw is ended by pid if the teardown left it. Twelve arms,
  // the wake among them. It never runs `npm run build`, refuses with exit 2
  // when the checkout has no build, and P314_PARENT_CHECKOUT points it at a
  // parent build.
  electron('probe:p314'),
  // PHASE 321's app run, in probe:p314's shape: ONE Electron on a scratch
  // profile under a harness directory, a scratch HOME and the socket
  // gmux-p321-<pid>, the push seam under its six refusals, and Apple as the
  // Phase 314 stand-in on loopback in the probe's own process. The sessions are
  // the REAL registry rows cursor, qwen, opencode, antigravity, claude, grok
  // and pi, launched by their bare names, each of which the scratch login shell
  // must resolve to build/p321/stand-in.mjs (asserted before any arm, exit 2
  // otherwise): a stand-in run under the bare name (`exec -a`), which draws
  // only the committed redacted screens, repaints as antigravity does, and
  // gives grok a detached helper and a mid-turn tool, every one ended by pid in
  // a `finally`. Main starts with --inspect=0; the probe takes the window's
  // focus away for real (blur(), then app.hide() if that did not take) and
  // emits browser-window-blur through the app's own handler, so the poll drops
  // to 2 s, and the cadence is MEASURED per arm through a GMUX_TMUX_BIN wrapper
  // around the vendored tmux; an arm whose span did not tick every 2 s reads
  // UNREADABLE. Six arms: each question (amber, the door's blocked rows, a ⌘J
  // row and one push), grok after its turn reading as the parent does, his own
  // words typed into each input row, a pi and a shell control, the ceiling of
  // six with the trade it makes inside a question's probe window and the miss
  // past it, and the reverify's hostile shells (a program in a login shell
  // printing the agent's rows last), never amber at either build. The fix
  // round removed four of the six shapes, so the questions of cursor, opencode
  // and antigravity are graded never amber at either build. Its scratch socket
  // FILE is unlinked in the `finally`. No model turn, no real agent, no
  // credential. P321_PARENT_CHECKOUT points it at a parent build.
  electron('probe:p321'),
  // PHASE 331's app run (build/p331/SPEC.md §2.11): TWO Electrons one after the
  // other, never at once, on ONE scratch profile, HOME and socket
  // gmux-p331b-<pid>, the parent's first (P331_PARENT_CHECKOUT, a BUILT
  // checkout) with NO socket handed to withElectron so its server survives
  // into the HEAD run, which hands it and so ends it; the probe's own `finally`
  // ends it again and unlinks its file. The real installed claude, cursor,
  // codex, deepseek, muse, pi, omp and opencode are created through the preload
  // bridge's sessions:create and read by tmux (the 1049 count in a pipe-pane
  // stream from the first byte, alternate_on, mouse_any_flag, history_size);
  // Codex runs under a scratch CODEX_HOME with a dummy key against a mock
  // Responses provider IN THE PROBE'S OWN PROCESS on 127.0.0.1, and Claude
  // under a scratch HOME and CLAUDE_CONFIG_DIR with a FAKE key, so no model
  // turn is spent and no token is used. Real CDP wheel events over a fresh
  // Codex, an open approval (never pressed, declined with Esc), the Ctrl+T
  // pager, a parent-made --yolo row brought across by the boot pass and
  // restarted, a person's own opt-back, a captured row, a trust question, a
  // Claude resumed over a planted fabricated transcript, three controls (a
  // shell, vim, build/p331/stand-in-sgr.mjs) byte for byte at both builds,
  // a parked reader across a resize and a return, the Settings refusal, and a
  // running Claude that keeps its view. Gemini, Qwen, Antigravity and Grok are
  // never started. Every agent pid it saw is ended by pid in a `finally`.
  // Exit 2 when a precondition or an arm cannot be read, which is never a pass.
  electron('probe:p331'),
  // PHASE 323's app run, in probe:p314's shape (build/p323/SPEC.md §8.1): ONE
  // Electron at a time through build/electron-run.mjs, the parent build first
  // (P323_PARENT_CHECKOUT, which must exist and be built or it exits 2) and
  // then HEAD, each on a scratch profile under a harness directory, a scratch
  // HOME and its own socket gmux-p323-<pid>, with the vendored tmux. It ends
  // sessions through the renderer's own bridge (kill, restart, the session
  // manager's batch End) over REAL agents launched to their first screen with
  // no model turn but one, created, restored and wrapped, under the scratch
  // HOME and, created only, under his; Gemini under the scratch HOME alone,
  // with Phase 314's R8 settings and an npm that refuses every call (only an
  // install verb fails the run; a registry read is named); qwen, agy and grok
  // are never reached and the probe refuses before launch if one would be. The
  // planted modes (a pane that ignores the hang-up, one that ignores both
  // signals, a setsid child, a shared server, an app bundle executable) run
  // under the droid row through build/p323/stand-in.sh. End's round trip is
  // graded in ABBA order within the run: each build is launched once more, in
  // the other order, for that block alone. Every install's path, mtime and
  // size, every global npm package's version and mtime, and his Codex server's
  // pids are read before and after every arm, read only, and a moved install
  // exits 2. Its `finally` ends everything
  // it recorded by pid with the start time, command line and group re-read
  // first, then both of its scratch servers and their socket files.
  electron('probe:p323'),
  // PHASE 323's harness half (build/p323/SPEC.md §8.2): build/harness-socket.mjs's
  // teardown and its reap of a dead run, driven at the parent and at HEAD over
  // a scratch server holding a created Gemini session (scratch HOME, R8) and a
  // planted process that ignores the hang-up. No Electron; every process it
  // starts is ended by pid in a `finally`, and survivors are counted by working
  // directory.
  tmux('probe:p323:harness'),
  // PHASE 336's far half run alone (build/p336/SPEC.md §8.3): the SHIPPING
  // texts of the six folder-bound writes and folder-pin, read through
  // build/p336/far-texts.mts under the pinned tsx, handed to /bin/sh AND
  // /bin/dash with main bypassed over scratch trees under one mkdtemp in
  // /private/tmp, removed in a finally and on a signal: the adversary's 29
  // prelude shapes through all six scripts, a folder swapped for a link or a
  // new folder, folders at links into a scratch home's .ssh, reserved names in
  // the relative path, the far home rules, a link swapped in inside one write,
  // and the 242 family with pin -. Both shells must agree on every row. Every
  // shell's environment is built from nothing (PATH, a scratch HOME, a scratch
  // ZDOTDIR, HISTFILE=/dev/null, no TERM_SESSION_ID). With P336_CASE_VOLUME=1
  // it also makes a 20 MB case-sensitive APFS image with hdiutil (no sudo),
  // detached and deleted in a finally. No Electron, no ssh, no tmux, no agent.
  adapter(
    'probe:p336:script',
    '/bin/sh, /bin/dash, git and shasum on the host, and hdiutil only with P336_CASE_VOLUME=1; node and the repository install'
  ),
  // PHASE 340's far check run alone (build/p340/SPEC.md §9.3): the SHIPPING
  // CHECK_SCRIPT of src/main/machines/check-script.ts, handed to real shells by
  // build/p340/script-arms.mjs inside the pinned tsx (build/p340/far-check.mts)
  // and read back by the SHIPPING parseCheckAnswer and classifyCheckOutput,
  // over the adversary's thirteen fixture trees (one program in an install
  // folder, none, two distinct, a link to the same file, a login-only folder, a
  // ~/ folder, a typed path present and missing, a fake block printed before
  // and after by an rc file, a newline and a glob on the login PATH, a space).
  // Two matrices: the inner interpreter over /bin/sh, /bin/dash, /bin/ksh,
  // zsh --emulate sh and bash --posix inside /bin/zsh, and the outer shell over
  // /bin/sh, bash, zsh, dash, ksh, csh and tcsh around /bin/sh, every fixture's
  // rows agreeing. The far login shell is a stand-in (`/bin/zsh -d`, no global
  // rc files), which the script itself asks with `-lc`; the header says why no
  // far login shell is needed. Every stand-in logs each run, so "not run" is
  // read. Every shell's environment is built from nothing (PATH, a scratch
  // HOME and ZDOTDIR, HISTFILE=/dev/null, no TERM_SESSION_ID), every tree is
  // under one mkdtemp in /private/tmp removed in a finally and on a signal. No
  // Electron, no ssh, no tmux, no agent. About six seconds (5.6 s measured,
  // 143 rows).
  adapter(
    'probe:p340:script',
    '/bin/sh, /bin/bash, /bin/zsh, /bin/dash, /bin/ksh, /bin/csh and /bin/tcsh on the host; node and the repository install'
  ),
  // PHASE 312. The choices the agent drew. build/conformance-choices.mjs reads
  // this repository's own source and asserts twenty clauses over it: the
  // verdict's own loop pinned byte for byte with OPT1, OPT2, HINT and QUEST, the
  // five measured literals and the 24-row window, one spelling of the predicate
  // with one production call site, every carried string redacted BEFORE it is
  // clipped, the three caps and the ink bound each with one definition and one
  // call site and none of them in the renderer, no new SessionStatus member, the
  // channel's fields optional with an option's halves required, ONE composer for
  // the question, ONE draw site used by all three Catch Me Up levels and holding
  // no control, and the four clauses the fix round added from defects a verifier
  // drove. It SPAWNS NOTHING — not even the pinned tsx — starts no Electron and
  // no tmux, and reads nothing under the person's home; the behaviour itself is
  // driven over thirteen committed captures in six vitest files. About
  // 1 s. `ablation:p312` is the attack beside it. PHASE 321 added seven clauses,
  // read with the TypeScript parser (a module, not a process): DIALOG_SHAPES
  // keyed by exactly the two DialogShapeId ids its fix round kept, each defined once; one
  // production call site for detectShapes, in inferredVerdict, over the
  // verdict's own screen and profile.dialogs with an empty fallback; no shape
  // on the choice channel; the numbered verdict's own line kept; and a shape
  // asked only while the session's agent holds the pane's terminal (the
  // operator's ruling of 2026-09-23), decided by the gate's own program-token
  // rule and never by Phase 141's witness rule. Each is asked again over in-memory
  // copies with its rule broken, every one of which must read red. About 1.5 s
  // now.
  pure('conformance:choices'),
  // PHASE 325.1 (build/p3251/SPEC.md §4.6, D3251-12): his own words are known
  // by what he typed, not by when. build/conformance-ownwords.mjs reads the
  // record (src/main/activity/own-words.ts), the `own` line beside the dialog
  // line in state-machine.ts, the monitor's two writers, the attach host's tap,
  // core.ts's and capabilities.ts's wiring, the phone verbs' writers and the
  // restore's replayed rows with the TypeScript parser (a module, not a
  // process) and asserts ten clauses, O1 to O10: the four writers and no other,
  // no clock in the rule, the record never logged and never named outside main,
  // cleared on submit, on Ctrl-C and at its cap, whole lines only, the
  // numbered verdict asked again and never a shape, and every caller of the
  // desk's funnel handing the record or exempt by name. Each is asked again
  // over in-memory copies with its rule broken, every one of which must read
  // red, beside an unedited control. It SPAWNS NOTHING, starts no Electron and
  // no tmux, and reads nothing under the person's home. About 1 s.
  // `ablation:p3251` is the attack beside it.
  pure('conformance:ownwords'),
  // PHASE 323. End ends only what the hang-up was aimed at and outlived it.
  // build/conformance-endtree.mjs reads src/main/proc/session-tree.ts,
  // killSessionAdmitted and its two helpers in core.ts, the mutation ledger,
  // src/main/conformance/scratch.ts, build/harness-socket.mjs and
  // build/session-tree-cli.mts with the TypeScript parser (a module, not a
  // process) and asserts fifteen rules, E1 to E15: the order (the tree read
  // started beside the capture and awaited before the hang-up, then the
  // broadcast, then the continuation, not awaited), the root from liveIds, the
  // shell guard (R2), one pid at a time behind the identity re-read and never a
  // group, a pattern or a name, the selection no wider than the pane process's
  // own group (R1's held half, and since the second fix round never the
  // terminal's foreground group), the importers, nothing on reconcile, reap,
  // boot, quit or a timer, graces long enough for an agent's own orderly exit
  // (10 s and 60 s) and the closing check's wait, a quit that does NOT wait
  // for the ending (the ledger is the parent's), the C locale with one pid per
  // `ps -p` and a bounded pane read, nothing on the remote branch, a failed
  // re-read asked again rather than read as the end, and the pane check before
  // each signal (a window another session still shows was never hung up).
  // Each rule is asked again over in-memory copies with it broken, every one
  // of which must read red. It spawns nothing and reads nothing under his
  // home. About 1 s.
  pure('conformance:endtree'),
  // PHASE 357 (build/p357/SPEC.md §7.1). A session list that goes bad while
  // Tortie runs asks for one restart. build/conformance-stopped-list.mjs reads
  // the manifest store, the six repository files, the classifier in
  // src/main/db/integrity.ts, the backup check's digest in
  // src/main/db/digest.ts, the core's list and its five event catches, the
  // ordered disposer, the will-quit and before-quit handlers in
  // src/main/index.ts, the updater's staged signal, the relaunch handler, the
  // crash handlers, the harness-only fault seam and (Phase 362) the menu's
  // Quit fallback, the Settings window, the run sentinel's mark and the wait's
  // timing with the TypeScript parser and asserts fifteen rules, S1 to S15:
  // every store member passes through the latch in one statement, a broken
  // connection is told by its code and never its words and the digest throws
  // it on (Phase 357.1), a stopped connection whose file is fine is never
  // closed, and since Phase 357.1 no close runs at the quit at all: the
  // disposer sets the store's quit hold on its first lines, close() holds
  // exactly when that is set or the store stopped with its file fine, and the
  // will-quit handler ends the process by SIGKILL to self unless an update is
  // staged; it asks the held count alone, as the handler's first statement
  // with nothing deferring it (357.1's drop round), and since round A it
  // prevents the quit synchronously and then takes ONE bounded wait: the
  // storage is flushed again (the disposer flushed it on its first lines), the
  // wait reads the storage log until it stands whole and still, at most one
  // named bound, and its finally clears the sentinel and sends the signal;
  // since Phase 362 the wait's three timing constants are literals with
  // floors, it reads the session's own storage path, and no will-quit handler
  // or timer the disposer arms exits the process (S12); the menu's 3 s
  // fallback quits only when no quit has begun, so a long quit runs its own
  // bounded disposer to the core's dispose instead of being cut, ⌘Q reaches
  // the main window, before-quit quits whether the disposer resolved or threw,
  // and no window opens into a quitting app (S14); and the log's will-quit
  // listener marks the run sentinel instead of clearing it, the boot reading a
  // marked sentinel with no new dump as a clean quit and one with a new dump
  // as a crash (S15); dispose closes the session list only through the store's
  // own close(); the relaunch answers only after the notice and never in a
  // harness launch, and the fault seam is armed only inside a harness folder. Each rule
  // is asked again over in-memory copies with it broken, every one of which
  // must read red, beside a control that stays green. It spawns one process,
  // the pinned tsx, for S8's driven half, which starts nothing, opens no
  // database and reads nothing under any home. About 1 to 3 s.
  pure('conformance:stoppedlist'),
  // PHASE 364 (build/p364/SPEC.md §7.1). The diagnostic Tortie's two promises
  // as text: the normal app does not change (the build flag named only in
  // src/main/diagnostic-build/flag.ts, read only as the whole test of an
  // else-less `if`, the diagnostic modules called only inside one, menu.ts and
  // build-info.ts untouched, the define true only under TORTIE_DIAGNOSTIC=1 and
  // false under vitest), and the shipped checker cannot plant and cannot fault
  // (build/diagnostic/sqlite-checker.c read by its own lexer and `#if` reader:
  // every plant behind `#ifdef TCHK_PLANT`, one variable read then removed, one
  // file opened to append, every read through a page-cache pointer after a
  // tchkReadable of it), with the build scripts' pins, the release lane's two
  // jobs and, given `--node`, a built module's bytes. Each clause asked again
  // over in-memory copies with it broken, every one red, beside controls that
  // stay green. It starts nothing and writes nothing. About a second.
  pure('conformance:diagnostic'),
  // PHASE 360 (build/p360/SPEC.md §7.1). A create that started a session
  // answers that session. build/conformance-create-answer.mjs reads
  // createLocalSession and its remote branch, remoteCreate,
  // settleUnansweredCreate and remoteCreateAnswer, createdTmuxIdOf, the new
  // sentence in remote-copy.ts and the core's createSession and
  // keepCreatedSession with the TypeScript parser and asserts six rules, CA1 to
  // CA6: after the spawn's answer no statement that can throw sits outside a
  // guard, an answer that is not one session id is read by this create's own
  // id and never by its text, and a session started while the session list was
  // stopped is in the list the windows draw. Each rule is asked again over
  // in-memory copies with it broken, every one of which must read red on that
  // rule alone, beside a control that stays green. It spawns one process, the
  // pinned tsx, for CA4's driven half, which starts nothing, opens no database
  // and reads nothing under any home. About 1 s.
  pure('conformance:createanswer'),
  adapter(
    'conformance:specstory:entitlement',
    'macOS codesign and the vendored specstory binary; it signs scratch copies and runs them'
  ),
  adapter(
    'conformance:watcher:cap',
    'clang from the Xcode command line tools and the macOS CoreServices ' +
      'framework; it compiles build/fsevents-cap.c and opens real FSEvents ' +
      'streams on a scratch directory it removes in a finally block',
    'on any platform other than macOS it prints SKIP and exits 0, because ' +
      'FSEventStreamSetExclusionPaths is what it measures and that API exists ' +
      'nowhere else. On macOS it never skips. It is not in the commit ' +
      'battery: it takes about 25 seconds, and npm run conformance:watcher is ' +
      'the fast gate that holds the code to the number it measures'
  ),
  tmux('conformance:tmux-pair'),
  // PHASE 361. build/scratch-tmux.mjs ends a scratch tmux server and proves it
  // gone: the fault battery's cases and step 6 of build/electron-run.mjs call
  // it. Its self-test plants the held pair (a control client whose parent was
  // SIGKILLed with its reader stalled, which keeps its server up through
  // kill-server), two decoys, a tmux that cannot reach the server, refused
  // names, no server and a live client, reads the battery's and the helper's
  // teardowns with the TypeScript parser, and ablates its own clauses, each
  // red. Since the fix round it also plants raw holders in /usr/bin/perl (one
  // whose command line changes before the signal), a run-shell job and an
  // impostor server pid, and reads every signal it sends as guarded. Since
  // the drop round it also plants a holder whose command line changes after
  // its SIGTERM and runs the module over a ps that cannot answer. It needs
  // /bin/ps and lsof, so it runs outside the history block. It is not in npm
  // run build, because it starts tmux servers.
  tmux(
    'conformance:scratchtmux',
    'the vendored tmux on scratch -L sockets of its own, /bin/ps, lsof and /usr/bin/perl; it plants a held control client, raw holders, a run-shell job, decoys, stand-in tmux copies and a stand-in ps and ends each by pid in a finally'
  ),
  // PHASE 324. The measurement the 3.6 and 3.6b rows of both remote version
  // lists cite. build/p324/probe-p324.mjs runs build/p324/drive-p324.mts
  // through the pinned tsx, which drives the SHIPPING precheck, plan, control
  // client, boot and version read with no copy, over a /bin/sh stand-in for the
  // sign in program that runs only the last argument it is handed and admits
  // three shapes. It starts no Electron and no ssh and reads no server of the
  // operator's. It refuses, exit 2, with one sentence before anything starts
  // when a build is missing (the sentence names node
  // build/build-tmux-version.mjs <v>), so it never passes quietly.
  tmux(
    'probe:p324',
    'the vendored tmux; Homebrew tmux at /opt/homebrew/Cellar/tmux/3.6a/bin/tmux, ' +
      'run read-only as a scratch server; and the probe-only builds 3.6, 3.6b, ' +
      '3.7c and 3.5a, made beforehand by node build/build-tmux-version.mjs <v> ' +
      'into build/vendor/tmux-probe/, which needs pkg-config and the network once ' +
      'per tarball, sha256-checked against build/tmux-probe-versions.json. Each ' +
      'server runs on a scratch -L p324- socket of its own; no ssh, no Electron, ' +
      'and no server of the operator is read',
    SKIP.refuse
  ),
  electron('conformance:resume'),
  electron('conformance:resume:capture'),
  electron('conformance:resume:specstory'),
  // PHASE 156. Not a check: it WRITES src/main/menu-icons.generated.ts, by
  // starting the built renderer and reading back the marks the product's own
  // rasterizer produced. It is classified here because it starts an Electron
  // and this file is the record of everything that does, and it is run by hand
  // when the closed set in src/shared/menu-codicons.ts changes. The gate that
  // proves its output is gate:menu-glyphs, which runs in every build.
  electron(
    'gen:menu-icons',
    NEEDS.electron,
    'never skips, and it is not in any battery: it is a generator run by hand ' +
      'when the menu icon set changes, and build/assert-menu-glyphs.mjs is ' +
      'what holds the committed output to the table'
  ),

  // Build gates and pins.
  pure('gate:electron'),
  // PHASE 316.2. The Simulator half of the same rule: no file under build/ but
  // build/simulator-run.mjs makes, boots, photographs or ends a Simulator, or
  // runs an xcodebuild test (which boots its destination); the helper's
  // teardown is in a `finally` read by matching braces; its net handles exit,
  // SIGINT, SIGTERM and SIGHUP; and the population reaching it has a floor.
  // PHASE 316.5 makes a delivered notification the helper handle's alone:
  // `simctl push` is a verb no other file names, and the handle's `push`
  // names only the udid its own call created, refuses a bundle id that is not
  // dotted and a body that is not a JSON object with an `aps` object of at
  // most 4096 bytes before it writes, writes the body 0600, runs the delivery
  // as an owned child and deletes it in a `finally`. Nineteen fixtures and
  // twenty-two helper ablations prove it. It spawns nothing and needs no
  // Xcode, and it runs inside npm run build.
  pure('gate:simulator'),
  // PHASE 342 (build/p342/SPEC.md §6.2). Only build/docker-run.mjs hands
  // the container program a spawn, every name it composes begins
  // tortie-p342-, it never prunes, builds, logs in, mounts, names the socket or
  // removes by pattern, its teardown is inside a `finally` with the four
  // signal handlers installed before the first pull or run, it never pulls or
  // removes an image his before list holds, and the population of callers has
  // a floor. Bad fixtures, controls and one-clause helper ablations prove it
  // can fail. It spawns nothing and runs inside npm run build.
  pure('gate:docker'),
  // PHASE 206 ITEM 5. The same rule for anything else a script starts, being a
  // shell, a server, a sleeper or a load generator. It scans build/ for an
  // asynchronous spawn that is detached or is a runner that does not stop by
  // itself, and refuses one whose kill is not inside a `finally` read by
  // matching braces. Nineteen fixtures, thirteen of which must make it fail,
  // including the exact shape that leaked on 2026-09-02, and it runs inside
  // npm run build so nothing that builds can skip it.
  pure('gate:background'),
  // PHASE 166. The cache policy imports no file system, names no durable
  // path, and neither it nor any file reading it calls a deletion API; no
  // production file under src/main calls a session cache deletion at all.
  // Four fixtures it writes itself prove the scanner fails when it should.
  pure('gate:cache-policy'),
  // PHASE 193. No file under build/ except build/ssh-run.mjs hands ssh, scp,
  // sftp or ssh-keyscan to a spawn, none hands ssh-keygen a known_hosts flag,
  // and none names one on a shell command line. Every one of the nineteen
  // scripts that runs one still reaches the helper, which emits
  // -o UserKnownHostsFile= from a single place, refuses an empty value, gives
  // knownHosts no default so forgetting it throws, prepends it so nothing
  // later in an argv can win, and puts Tortie's own record file first. The 36
  // shapes in build/known-hosts-fixtures.mjs prove the scanner fails when it
  // should: 32 must be caught and 4 are controls that must not be. It runs
  // inside npm run build, so nothing that builds can skip it.
  pure('gate:knownhosts'),
  // PHASE 189. A project tab is never again drawn as one letter and an
  // ellipsis. The fix is three declarations and one deletion, and every one of
  // them is a single line a later round can undo without noticing: the name's
  // measured 46px floor, the absence of `min-width: 0` on the tab and its
  // wrapper, the scrolling `.ptab-list`, the machine badge's own floor, and no
  // JavaScript pre-truncation of a tab name. Seven fixtures it writes itself
  // prove the scanner fails when it should. It runs inside npm run build, so
  // nothing that builds can skip it.
  pure('gate:tab-floor'),
  pure('gate:checks'),
  // PHASE 171. The contract inventory, byte compared against
  // docs/audits/contract-baseline.txt. It bundles the manifest store with
  // esbuild and runs the real migrations in a scratch directory under plain
  // node, so it needs the lockfile install and nothing on the host. It runs
  // inside npm run build, because a deterministic alarm nobody runs is
  // documentation: the baseline sat 16 channels, 22 env names and one smoke
  // mode behind the tree for thirteen phases while the check sat in no gate.
  pure('gate:contract'),
  // PHASE 333.11. The door's answers only add: the routes, requests, keys,
  // words, bounds and limits the launch phone holds the door to, frozen under
  // ios/TortieTests/Fixtures/frozen/ (read from the phone's own Swift decoders,
  // never from the Mac's composer) and asked again of the shipping TypeScript
  // on every build, a new Mac with an old phone, and of today's Swift, an old
  // Mac with a new phone. It re-runs itself once under the pinned tsx (as
  // build/p316/vectors.mjs does) to import the shipping door, opens no socket,
  // binds nothing and reads nothing under the home. It runs inside npm run
  // build, right after conformance:ios, whose rule j has already held
  // vectors.json to the shipping TypeScript.
  pure('gate:onlyadd'),
  // PHASE 378 (build/p378/SPEC.md D25). The `tortie` URL scheme is declared by
  // the release and diagnostic lanes alone: electron-builder.yml names no
  // CFBundleURLTypes, the release lane's own config declares exactly the one
  // entry, only the release job and the diagnostic packager name it, no
  // file under src/ or build/ names setAsDefaultProtocolClient or lsregister
  // or hands `open` a `tortie:` string, no log call in the sharing domain names
  // the link or its secret, and both configs resolved by electron-builder's
  // own reader keep every document type. It resolves those configs in
  // process, spawns nothing, writes nothing, and runs its ablations on every
  // invocation. It runs inside npm run build.
  pure('gate:urlscheme'),
  // PHASE 379 (build/p379/SPEC.md §9.6). The shared folder and its hub run
  // nothing a peer supplied: no process is handed a path under the folder or
  // the hub, every hub git call carries HUB_GIT_ARGS and a listed verb, a
  // builder key never reaches an argv or process.env and no value is logged,
  // the folder is written with O_NOFOLLOW after lstat, and the folder's one
  // command holds no git, curl, eval or source. It reads source text with the
  // TypeScript parser, spawns nothing, writes nothing, and runs its fixtures
  // and one-clause ablations beside controls on every invocation. It runs
  // inside npm run build.
  pure('gate:sharedfolder'),
  pure('gate:menu-glyphs'),
  pure('gate:menu-accelerators'),
  // PHASE 351. Every Mach-O file in a packaged app holds arm64 code (issue
  // 43): read by its first bytes, never its name, mode or path, every offender
  // named. It plants its own fixture bundles under the system temporary
  // directory and runs its ablations on every invocation. It runs FIRST in
  // build/after-pack.cjs, so every package build in every lane stops on
  // Intel-only code before anything is signed, and alone on any .app named on
  // its command line. It never spawns, never follows a symlink, and never
  // writes inside the bundle it judges.
  pure(
    'gate:arm64',
    'node and the repository install; it writes its planted fixture bundles under the system temporary directory and removes them in a finally, spawns nothing, and reads a packaged .app only when one is named on its command line',
    'never skips; with no bundle named it runs its fixtures and ablations alone, and an argument that names no directory exits 2 with the reason'
  ),
  pure('assert:doctypes'),
  pure('pin:tmux:check'),
  pure(
    'pin:skills:check',
    'network access to the npm registry, because drift against what the registry publishes is its subject',
    'not part of any battery chain; run it when touching the skills pin'
  ),
  // PHASE 356. How the release lane reads Apple's stapler. build/stapler.mjs
  // sorts an answer into ok, a missing ticket, a ticket lookup that did not
  // answer, and failed, by stapler's exit status and its own words, and tries
  // only the lookup again: at most four tries within two minutes, the first
  // run as stapler always ran and each one after it stopped at 120 s. Its
  // self-test reads stapler's answers recorded on this Mac and the CI's, and
  // sequences of them over a fake clock, then runs 28 ablations each red on
  // the clause it breaks. It spawns nothing and sleeps nothing, and it runs
  // inside npm run build.
  pure('gate:stapler'),
  adapter('verify:signed', 'macOS codesign and spctl over the packaged app', SKIP.release),
  // PHASE 364 (build/p364/SPEC.md §4.1). Not in any battery: it compiles the
  // page-cache checker into copies of the pinned better-sqlite3 13.0.3 (the
  // test, diagnostic and plain variants, then one build per rule with that
  // rule's clause compiled out) through build/diagnostic/build-checker.mjs,
  // each into a folder of its own under --out and never under node_modules,
  // then runs research 143 §2.2's rows in plain node children and shows every
  // rule go from caught to missed with its clause gone. It starts no Electron
  // and needs no /bin/ps, so it runs under the history block; its few
  // deliberate faults are each ended by the test variant's own handler with
  // exit 139, and his reports folder is read by name and mtime before and
  // after. About three minutes, most of it one node-gyp build per variant.
  adapter(
    'check:checker',
    'node-gyp from the repository install, Python 3 and the Xcode command line tools (clang, make, nm, strings), and Electron\'s own headers for the installed version already on disk in the --devdir it is handed; it downloads nothing',
    'never skips: with no headers in --devdir, or a better-sqlite3 that is not the pinned 13.0.3, it refuses with exit 2 and the reason; it is in no battery and no build gate reads its result'
  ),
  // PHASE 364 (build/p364/SPEC.md §4.4). Not a check: it PACKAGES the
  // diagnostic Tortie, being TORTIE_DIAGNOSTIC=1 electron-vite build, the
  // package script's read-only checks, then electron-builder with the
  // diagnostic after-pack, a null publish and a -diagnostic- name, unsigned
  // unless the release lane passes --notarize, and reads the result back (the
  // packed module by sha256, no update feed file, the bundle id, the stamp, the
  // session list format beside the newest release's). It is classified here
  // because the release lane's diagnostic job and the phase's verifiers run it;
  // off the runner it runs only in a copy of the checkout with .git removed.
  adapter(
    'package:diagnostic',
    'electron-builder and @electron/asar from the repository install, a diagnostic better_sqlite3.node built by build/diagnostic/build-checker.mjs, Electron\'s zip in the electron cache or a mirror, macOS plutil and nm; codesign and the notary service only with --notarize on the release runner',
    'never skips: in a checkout holding .git off the runner, with a module that is not the diagnostic checker, or with --notarize off the runner it refuses with exit 1 and one sentence; it is in no battery'
  ),

  // Electron smokes on scratch profiles and scratch tmux sockets.
  electron('smoke'),
  electron('smoke:create'),
  electron('smoke:verify'),
  electron('smoke:t1'),
  electron('smoke:t3'),
  electron('smoke:t3:agent'),
  electron('smoke:t3:shadow'),
  // PHASE 357.1's landing round: both quit smokes are launched and read by
  // build/quit-smoke.mjs through build/electron-run.mjs, because every quit whose
  // disposer reached the core's dispose, which holds the session list, now ends
  // by the will-quit SIGKILL to self and an exit code no longer tells a healthy
  // quit from a broken one. `smoke:quit` runs
  // two legs: GMUX_SMOKE=quit, whose pass is that SIGKILL with the store's held
  // line, the run sentinel cleared and no dump or macOS report, and
  // GMUX_SMOKE=quit-teardown, Phase 36's quit with nothing held, which still
  // runs Node's teardown and passes on exit 0 (134 is the abort) with, since
  // Phase 362, the run sentinel left marked by the log's will-quit listener,
  // so a crash in that teardown would be noticed at the next launch.
  // `smoke:quitdoors` keeps its door verdicts and reads its end as the first.
  electron('smoke:quit'),
  electron('smoke:quitdoors'),
  electron('smoke:capture'),
  electron('smoke:migrate'),
  electron('smoke:identity'),
  electron('smoke:reconstruct'),
  electron('smoke:fault'),
  electron('smoke:power'),
  electron('smoke:procid'),
  electron('smoke:refusal'),
  electron('smoke:config'),
  electron('smoke:machines'),
  electron('smoke:restore:bare'),
  electron('smoke:execplane'),

  // Remote shapes over scratch machines the harnesses make themselves.
  remote('smoke:partition'),
  remote('smoke:matrix'),
  remote('smoke:p117'),
  remote('smoke:p118'),
  remote('smoke:p93remote'),
  remote('smoke:capture:remote'),
  remote('smoke:remote'),
  remote('probe:p95'),
  // PHASE 320's app run, extended by PHASE 320.1: the wheel over a program on
  // another machine that asked for the mouse (R1), a remote plain shell that
  // PARKS under the wheel and types nothing (R2), a remote alternate-screen
  // program receiving the bytes the same program on this Mac does (R3 beside
  // its local control R3L), (R5) no read-back control on the band, and since
  // Phase 320.2 no Read Last Lines row, window, bridge member or handler, the
  // local fullscreen control (R6);
  // and 320.1's typing arms: the reverifier's fast-flick ruler (T1), a swipe
  // right after a key (T2), a key over a parked session as the session is left
  // (T3), modes (T4), the carriage dropped while parked (T5, by the far
  // scratch server's detach-client, never a signal to a -C client), the copy
  // read from the machine against a same-named local session (C1, the copy
  // read by patching main's clipboard.write so the person's pasteboard is
  // never touched), $N reuse after a far restart (A1) and an unmeasured
  // version kept at NO_PANE_HERE (A2, alone); and since the second build the
  // wheel over a program that has just asked for the mouse as a wait sweep
  // (R1) and one that lets go (R7), both on this Mac too (R1L, R7L), the
  // bytes a key is over a parked pane (T6), the remote arms FIRST and `not
  // run` for every arm after a stage that threw. ONE Electron through
  // build/electron-run.mjs's withElectron on a scratch profile, a scratch HOME
  // and the socket gmux-p320-<pid>, inside build/with-scratch-machine.mjs's
  // loopback machine, which is why this is `remote` and not `electron`; with
  // P320_FAR=real the far side is the operator's own machine through
  // build/p3201/real-machine.mjs (verifiers only), and the script then leaves
  // the loopback machine out, whose agent holds none of his keys. Its rulers are two
  // stand-ins under build/p320/ typed into the panes, each logging what it
  // received; it reads no drive of its own and uses probe:p95's. It spawns no
  // agent and spends no token. `--compare` grades what spans two builds.
  remote('probe:p320'),
  // PHASE 336's app run (build/p336/SPEC.md §9): saving in a project on
  // another machine the way it is saved on this Mac. ONE Electron at a time
  // through build/electron-run.mjs's withElectron on one scratch profile, a
  // scratch HOME and the socket gmux-p336-<pid>, inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell and
  // its scratch HOME (SCRATCH_MACHINE_SCRATCH_HOME, D23), which is why this is
  // `remote` and not `electron` (probe:p320's rule above): the PARENT first
  // with P336_PARENT_CHECKOUT, then HEAD on the same profile. Every far folder
  // is under the loopback yard. A scratch agents.json renames the Gemini,
  // Qwen, Antigravity, Grok and Droid binaries before every launch. No model
  // turn and no token. With P336_FAR=real the far side is the operator's own
  // machine through build/p3201/real-machine.mjs (verifiers only), every folder
  // under its /tmp/p3201-<pid>/far/, removed in that harness's finally.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p336'),
  // PHASE 327's app run: a machine whose tmux reports a version an acceptance
  // cannot hold (next-3.9, or 33 characters) is offered no Accept button the
  // door then refuses. `remote` and not `electron`: the PARENT first with
  // P327_PARENT_CHECKOUT, then HEAD, one Electron at a time through
  // build/electron-run.mjs, each on its own scratch profile inside the loopback
  // machine with its quiet shell, scratch far home and the run's key alone. The
  // far tmux is build/p327/stand-in.sh, which answers the version reads and
  // refuses everything else; every probed agent row is hidden. No model turn
  // and no token. `--grader-self-test` grades recorded fixtures and starts
  // nothing.
  remote('probe:p327'),
  // PHASE 341's app run: New Folder and New File in a project on another
  // machine, pressed in the Explorer with the box open past a machine state
  // push, beside the same press on this Mac. ONE Electron through
  // build/electron-run.mjs's withElectron on a scratch profile, a scratch HOME
  // and the socket gmux-p341-<pid>, inside build/with-scratch-machine.mjs's
  // loopback machine with the quiet shell and its scratch HOME (D23), which is
  // why this is `remote` and not `electron`. What the renderer asked main is
  // read by logpoints in the shipped chunks, and the far disk by `ls`. Every
  // far folder is under the run's own directory. A scratch agents.json renames
  // the Gemini, Qwen, Antigravity, Grok and Droid binaries. No model turn and
  // no token. `P341_CHECKOUT` launches a built parent; `--grader-self-test`
  // grades hand-written readings and starts nothing.
  remote('probe:p341'),
  // PHASE 340's app run (build/p340/SPEC.md §10): adding a machine by picking
  // it, Tortie checking and preparing it, and the compact row with its native
  // menu, graded at HEAD with the parent's reading printed beside it. ONE
  // Electron at a time through build/electron-run.mjs's withElectron on a
  // scratch profile, a scratch HOME and the socket gmux-p340-<pid>, against its
  // OWN loopback machine (build/scratch-machine.mjs's scratchYard and
  // scratchMachine with the quiet shell and the scratch home; never
  // build/with-scratch-machine.mjs, whose isolated() reads the person's
  // ~/.ssh/config), which is why this is `remote` and not `electron`. It
  // sanitises itself before the yard is built (scratch HOME, ZDOTDIR,
  // HISTFILE=/dev/null, no SSH_AUTH_SOCK, exit 2 if one survives), reaches the
  // machine only through an ssh wrapper named by GMUX_SSH_BIN and the tailnet
  // only through build/p340/tailscale-peers.mjs named by GMUX_TAILSCALE_BIN,
  // both preflighted by sha256 before every launch, samples the process table
  // every second and fails the run on any /usr/bin/ssh without `-F none` first
  // or any real Tailscale, fails on the override warning in app.log, and ends
  // the far tmux server on the harness socket under the machine's TMUX_TMPDIR
  // in its finally. A scratch agents.json renames the Gemini, Qwen,
  // Antigravity, Grok and Droid binaries. No model turn and no token.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p340'),
  // PHASE 343's app run (build/p343/SPEC.md §10): a link to a folder opened in
  // the Explorer on this Mac and on another machine, read only through the
  // link, graded at HEAD with the parent's reading printed beside it. ONE
  // Electron at a time through build/electron-run.mjs's withElectron, the
  // parent's first with P343_PARENT_CHECKOUT, each on its own scratch profile
  // with a scratch HOME and ZDOTDIR and the socket gmux-p343-<pid>, inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell and
  // its scratch HOME, which is why this is `remote` and not `electron`. Rows
  // and marks are read from the tree's shadow DOM, the native menu as main
  // built it over --inspect with nothing raised, and the far side's walks by a
  // find wrapper named only by a .zshenv in the yard's own ZDOTDIR, removed in
  // its finally. Every fixture is under the run's own directory and nothing is
  // emptied into the Trash. A scratch agents.json renames the Gemini, Qwen,
  // Antigravity, Grok and Droid binaries. No model turn and no token.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p343'),
  // PHASE 342's app run (build/p342/SPEC.md §7.5 to §7.7): the Linux matrix
  // in the app. ONE Electron per build through build/electron-run.mjs's
  // withElectron, the parent first when P342_PARENT_CHECKOUT names a built
  // checkout, each on its own scratch profile, HOME and harness socket,
  // reaching THROWAWAY CONTAINERS in his Docker, made and ended only by
  // build/docker-run.mjs (every one removed by exact name in a `finally`, the
  // lists compared with the before lists), through an ssh wrapper whose first
  // two arguments are -F <the run's own config> and the tailnet stand-in, both
  // preflighted by sha256 and sampled. N1 runs on the loopback machine with
  // P342_FAR=loopback, which is why this is `remote`. A scratch agents.json
  // renames the Gemini, Qwen, Antigravity, Grok and Droid binaries; every
  // agent is a /bin/sh stand-in. No model turn and no token.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p342'),
  // PHASE 326's app run (build/p326/SPEC.md §8): the first session in a remote
  // tab draws its screen. TWO Electrons one after the other on one scratch
  // profile through build/electron-run.mjs's withElectron, a scratch HOME and
  // the socket gmux-p326-<pid>, inside build/with-scratch-machine.mjs's
  // loopback machine, which is why this is `remote` and not `electron`. The far
  // side's tmux is build/p326/far-tmux.sh, which logs every far command and can
  // hold the `@gmux-id` stamp or the first list, and exports a scratch HOME so
  // a far shell writes nothing under his. The five self-updating agents are
  // hidden by build/hidden-agents.mjs and read back before any arm. It spawns
  // no agent and spends no token.
  remote('probe:p326'),
  // PHASE 306's app run: a remote project tab a person closed stays closed.
  // TWO Electrons one after the other through build/electron-run.mjs's
  // withElectron on one scratch profile (the relaunch is the reporter's second
  // timing), a scratch HOME and the socket gmux-p306-<pid>, inside
  // build/with-scratch-machine.mjs's loopback machine, which is why this is
  // `remote` and not `electron`. Its feed-only sessions, the pass witness
  // among them, are made on that machine's scratch server and end with it.
  // Every session is a shell, it renames five agents' binaries before each
  // launch, and it spends no token. PHASE 344 runs the loopback machine with
  // its quiet shell, a scratch far home and the run's own key alone, adds the
  // arms B, BH, BX, BO, BG and BC (a folder whose sessions this Mac did not
  // start), and with P306_FAR=real runs those arms on a scratch server on the
  // operator's machine through build/p3201/real-machine.mjs, verifiers only.
  remote('probe:p306'),
  // PHASE 317's app run, the Mac side of End from the phone
  // (build/p317/SPEC.md §7.4). ONE Electron at HEAD through
  // build/electron-run.mjs's withElectron, and with P317_PARENT_CHECKOUT the
  // parent's FIRST on the same profile, one after the other and never at once,
  // on a scratch profile, a scratch HOME and the socket gmux-p317…, inside
  // build/with-scratch-machine.mjs's loopback machine, which is why this is
  // `remote` and not `electron`. Tailscale is build/p330/tailscale-standin.mjs
  // behind its preflight and sampler, the name check asks
  // build/p332/dns-standin.mjs in the probe's own process, the phones are
  // build/p316/node-phone.mjs, and the scratch machine's sshd, found by its own
  // configuration file and recorded, is paused for W6b and resumed in the
  // `finally` and on exit. Every session is a shell or a /bin/sh `claude`
  // stand-in; it renames five agents' binaries before each launch and spends no
  // token. `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p317'),
  // PHASE 320.1's remote half of probe:p292: the SAME seven arms, graded by
  // the SAME graders, on a session on the loopback scratch machine
  // (P292_MACHINE=loopback, which this script sets), or with P292_MACHINE=real
  // on the operator's own machine through build/p3201/real-machine.mjs, arms
  // a, c, d, e and f, run outside the loopback machine for the same reason as
  // probe:p320's real row. One Electron through probe:p292's own withElectron; the
  // loopback machine's sshd, agent and tmux server belong to
  // build/with-scratch-machine.mjs. It spawns no agent and spends no token.
  remote('probe:p292:remote'),
  // PHASE 320.1's SECOND BUILD (build/p3201/SPEC.md §8.3): the two roads to
  // one far pane, measured with NO Electron. Over one ssh ControlMaster, an
  // attach (ssh -t tmux -u attach-session in a node-pty) and a control client
  // (ssh tmux -C) on the same scratch session running build/p320/recorder.mjs
  // with a printing child for load: (a) a key on the attach then a park on the
  // control connection Δ ms later, graded 0 eaten at Δ = 200 at every load, (b)
  // a key on each road at once, printed, (c) cancel then -H on one connection,
  // graded N of N, (d) M4's encoding table, printed. Every key a character
  // unique for the run, attributed by what it is. Inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell,
  // which is why this is `remote`; with P3201_SKEW_FAR=real the operator's own
  // machine through build/p3201/real-machine.mjs (verifiers only), outside the
  // loopback machine, whose agent holds none of his keys. The attach, the
  // control client, the master and the far scratch server are each ended by
  // pid in a `finally`, and his three dotfiles, size and modified time only,
  // must read the same before and after. It spawns no agent and spends no
  // token. `--self-test` drives the whole measurement over a local scratch tmux
  // with no ssh.
  remote('probe:p320:skew'),
  // PHASE 318's app run, the Mac side of a reply from the phone
  // (build/p318/SPEC.md §7.6): a numbered choice pressed and one message sent
  // through the door's two new writes. ONE Electron at HEAD through
  // build/electron-run.mjs's withElectron, and with P318_PARENT_CHECKOUT the
  // parent's SECOND on the same profile, one after the other and never at
  // once, on a scratch profile, a scratch HOME and the socket gmux-p318…,
  // inside build/with-scratch-machine.mjs's loopback machine (its remote shell
  // is arm R8), which is why this is `remote` and not `electron`. Tailscale is
  // build/p330/tailscale-standin.mjs behind its preflight and sampler, the
  // name check asks build/p332/dns-standin.mjs in the probe's own process, the
  // phones are build/p316/node-phone.mjs, and every agent the run answers is
  // build/p318/stand-in.mjs behind a /bin/sh `claude` or `codex` on the
  // scratch HOME's PATH, which the probe refuses to start without. It renames
  // five agents' binaries before each launch, runs no vendor process and
  // spends no token; every stand-in pid is ended by pid in its `finally`.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p318'),
  // PHASE 337's app run, the Mac side of the Screen (build/p337/SPEC.md §7.7):
  // a session's own screen read through /v1/screen and typed into through
  // /v1/keys. ONE Electron at HEAD through build/electron-run.mjs's
  // withElectron, and with P337_PARENT_CHECKOUT the parent's SECOND on the
  // same profile, one after the other and never at once, on a scratch
  // profile, a scratch HOME and the socket gmux-p337…, inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell
  // AND SCRATCH_MACHINE_NO_OWN_KEYS=1 (D37: the far side trusts the run's key
  // alone, so nothing under ~/.ssh is read and his agent is never asked),
  // which is why this is `remote` and not `electron`. Tailscale is
  // build/p330/tailscale-standin.mjs behind its preflight and sampler, the
  // name check asks build/p332/dns-standin.mjs in the probe's own process,
  // the phones are build/p316/node-phone.mjs, and every agent is
  // build/p318/stand-in.mjs, build/p321/stand-in.mjs,
  // build/p337/key-recorder.mjs or /bin/sh. It renames five agents' binaries
  // before each launch, runs no vendor process and spends no token; every
  // stand-in, recorder and sampler pid is ended by pid in its `finally`.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p337'),
  // PHASE 346's app run, the Mac side of a session started from the phone
  // (build/p346/SPEC.md §6.1): the door's new write, POST /v1/start, and the
  // offer on GET /v1/sessions. ONE Electron at HEAD through
  // build/electron-run.mjs's withElectron, and with P346_PARENT_CHECKOUT the
  // parent's FIRST on the same profile, one after the other and never at
  // once, on a scratch profile, a scratch HOME and the socket gmux-p346…,
  // inside build/with-scratch-machine.mjs's loopback machine with the quiet
  // shell, its own far HOME and none of his keys (arm S3 starts sessions
  // there), which is why this is `remote` and not `electron`. Tailscale is
  // build/p330/tailscale-standin.mjs behind its preflight and sampler, the
  // name check asks build/p332/dns-standin.mjs in the probe's own process,
  // the phones are build/p316/node-phone.mjs, and every agent the app may
  // start is build/p318/stand-in.mjs or build/p346/argv-stand-in.mjs behind
  // its bare name on a scratch login PATH holding nothing of his, which the
  // probe refuses to start without; build/hidden-agents.mjs renames five
  // agents' binaries before each launch. It runs no vendor process, spends
  // no token, pauses the scratch sshd by its own pids (resumed in a
  // `finally`) and ends every stand-in pid by pid in its `finally`.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  remote('probe:p346'),
  // PHASE 348's app run, the Mac side of Remove and paste from the phone
  // (build/p348/SPEC.md §8.1): the door's two new writes, POST /v1/remove and
  // POST /v1/paste, waiting for their one Allow, the offer each reads
  // (`removeConfirm` on /v1/session, `paste` on the screen answer) and the
  // marks Copy joins by (`wraps`). ONE Electron at HEAD through
  // build/electron-run.mjs's withElectron, the parent's (P348_PARENT_CHECKOUT,
  // required by its `--preflight`) FIRST on the same profile, one after the
  // other and never at once, on a scratch profile, a scratch HOME and the
  // socket gmux-p348…, inside build/with-scratch-machine.mjs's loopback
  // machine with the quiet shell, its own far HOME and none of his keys (R2,
  // R3, P6 and W read sessions there, behind a far tmux wrapper that logs
  // every command it is sent), which is why this is `remote` and not
  // `electron`. Tailscale is build/p330/tailscale-standin.mjs behind its
  // preflight and sampler, the name check asks build/p332/dns-standin.mjs in
  // the probe's own process, the phones are build/p316/node-phone.mjs, every
  // agent is build/p318/stand-in.mjs behind `claude` and `codex` (refused to
  // start without), and every key a paste lands as is read by
  // build/p337/key-recorder.mjs. build/hidden-agents.mjs renames five agents'
  // binaries before each launch; no vendor process runs and no token is
  // spent; every stand-in, recorder and paused sshd pid is ended or resumed in
  // its `finally`. `--grader-self-test` grades build/p348/fixtures/graders.json
  // and starts nothing.
  remote('probe:p348'),
  // PHASE 349 (build/p349/SPEC.md §8.1): the Mac side of renaming a session
  // from the phone. Two Electrons through build/electron-run.mjs, the parent's
  // (`P349_PARENT_CHECKOUT`, required) FIRST on the same profile, one after the
  // other and never at once, on a scratch profile, HOME and ZDOTDIR with
  // HISTFILE=/dev/null and the socket gmux-p349…, inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell, its
  // own far HOME and none of his keys; the door published through the
  // Tailscale stand-in behind its preflight and sampler, the name check asking
  // build/p332/dns-standin.mjs in the probe's own process, the phones
  // build/p316/node-phone.mjs, every agent build/p318/stand-in.mjs behind
  // `claude` and `codex` (refused to start without), every other probed
  // registry row hidden by build/hidden-agents.mjs before each launch, and a
  // shadow copy of a stand-in's name in a folder the scan always searches
  // refused (exit 2). No vendor process runs, no token is spent and no name
  // holding `#(` is sent; every stand-in pid is ended in its `finally`.
  // `--grader-self-test` grades build/p349/fixtures/graders.json and starts
  // nothing.
  remote('probe:p349'),
  // PHASE 350 (build/p350/SPEC.md §8.2): the Mac side of scrolling back pi
  // and every full-screen agent from the phone. Electrons through
  // build/electron-run.mjs one at a time, the parent's (`P350_PARENT_CHECKOUT`,
  // required) FIRST on the same profile, then HEAD launched once a pi band
  // (1.4.0, 0.99.2, 0.83.0 and one that is no version), on a scratch profile,
  // HOME and ZDOTDIR with HISTFILE=/dev/null and the socket gmux-p350…, each
  // launch naming that socket as its `tmuxSocket`, so the helper reads his
  // session names before and after, read only, and ends the scratch server
  // (his ruling of 2026-11-02), inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell, its
  // own far HOME and none of his keys (the far login PATH is the run's own
  // wrappers, written into the yard's ZDOTDIR), which is why this is `remote`.
  // Tailscale is build/p330/tailscale-standin.mjs behind its preflight and
  // sampler, the name check asks build/p332/dns-standin.mjs in the probe's own
  // process, the phones are build/p316/node-phone.mjs, every agent is
  // build/p350/stand-in.mjs behind the bare names of ten registry rows (refused
  // to start without), the other probed rows hidden by build/hidden-agents.mjs
  // before each launch and a shadow copy of a stand-in's name refused (exit 2).
  // PASS plants manifest rows through the SHIPPING store under the pinned tsx
  // while no app runs. No vendor process runs and no token is spent; every
  // stand-in pid is ended in its `finally`. `--grader-self-test` grades
  // build/p350/fixtures/graders.json and starts nothing.
  remote('probe:p350'),
  // PHASE 353 (build/p353/SPEC.md §8, D-P1): one app run for each builder of
  // the phase that needs one. Each is ONE Electron at a time through
  // build/electron-run.mjs, the parent's (`P353_PARENT_CHECKOUT`, a built
  // checkout of the main commit before this phase) FIRST on the same profile, on a scratch profile and HOME with the
  // socket the harness hands it named as its `tmuxSocket`, every probed registry
  // row but its stand-ins hidden by build/hidden-agents.mjs before every launch
  // and `agents:list` read back, a run whose answer is not ok being
  // UNREADABLE. `probe:p353:records` (gmux-p353r…) ends and removes plain shell
  // sessions through the shipping bridge at every interval of 302's grid, the
  // reap driven by ending the pane's own process, and presses Restart with a
  // Remove inside the create (305), reading both lists and a copy of the
  // scratch manifest with /usr/bin/sqlite3. `probe:p353:status` (gmux-p353s…)
  // reads antigravity at rest, through a turn and a silent terminal tool and
  // under a question, beside a pi and a shell, in the agents
  // build/p321/stand-in.mjs draws behind their bare names (refused, exit 2,
  // unless each resolves to the stand-in), every stand-in, writer and
  // /usr/bin/script tool ended by pid in its `finally`. No vendor process runs
  // and no token is spent. `--grader-self-test` grades recorded fixtures and
  // starts nothing.
  electron('probe:p353:records'),
  electron('probe:p353:status'),
  // PHASE 353's third (build/p353/SPEC.md §8, item 354): a session created and
  // restored in each folder of the measured corpus, on this Mac and inside
  // build/with-scratch-machine.mjs's loopback machine with the quiet shell, its
  // own far HOME and none of his keys, which is why this is `remote`; the
  // parent's Electron (`P353_PARENT_CHECKOUT`, required) first, then HEAD's on
  // the same profile, one after the other, graded by `#{pane_current_path}` on
  // the run's own scratch sockets. Its only agent is a pi stand-in it writes at
  // run time, every other probed row hidden before each launch; a `#(` name's
  // job writes only into the run's scratch. `--preflight` checks the parent,
  // out/ and the tools and starts nothing; `--grader-self-test` grades
  // recorded fixtures and starts nothing.
  remote('probe:p353:starts'),
  // PHASE 325.1 (build/p3251/SPEC.md §8, D3251-16): his own words known by what
  // he typed, inside the real app. Electrons through build/electron-run.mjs ONE
  // AT A TIME, the parent's (`P3251_PARENT_CHECKOUT`, required) FIRST, each
  // build on its own scratch profile and HOME with HISTFILE=/dev/null and the
  // socket gmux-p3251… named as its `tmuxSocket`, two launches a build when its
  // restore arm runs. The sessions are the real registry rows cursor, qwen,
  // opencode, antigravity, claude, grok and pi under their bare names, each
  // resolving to build/p321/stand-in.mjs drawing committed screens (refused,
  // exit 2, unless each does), every other probed row hidden by
  // build/hidden-agents.mjs before every launch and `agents:list` read back.
  // His MADE-UP words go through the pane's own xterm, never `send-keys`; the
  // report holds counts and lengths only. Every stand-in pid is ended in its
  // `finally`. No vendor process runs and no token is spent.
  // `--grader-self-test` grades recorded fixtures and starts nothing.
  electron('probe:p3251'),
  // PHASE 357 (build/p357/SPEC.md §8): a session list that goes bad while
  // Tortie runs, at the parent and at HEAD. Electrons through
  // build/electron-run.mjs ONE AT A TIME and never at once, the parent's
  // (`P357_PARENT_CHECKOUT`, a built 32180e60, 357 as landed, required, one
  // parent for every parent arm) FIRST, each on a
  // scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null and the socket
  // gmux-p357…, every probed registry row hidden by build/hidden-agents.mjs
  // before each launch and `agents:list` read back. The world is his recorded
  // shape through build/p3167/seed-sessions.mts (counts only) and three shells;
  // the damage is real, written over one page of the SCRATCH manifest, and the
  // memory-shaped case is the harness-only fault seam. build/p357/counter.cjs
  // counts uncaught exceptions inside main at both builds. The phone is
  // build/p316/node-phone.mjs through build/p330/tailscale-standin.mjs behind
  // its preflight and sampler and build/p332/dns-standin.mjs in the probe's own
  // process. It never calls app.relaunch() and never holds main's inspector
  // across a quit. No agent runs and no token is spent. Since Phase 357.1
  // (build/p3571/SPEC.md §8) its CS arms plant the crash's own page cache state
  // with research 143's checking better-sqlite3, reused from P3571_BS3 or built
  // with node-gyp under the run's scratch (spawnSync, every cache there) and
  // loaded into main by path through its require hook, never into any
  // node_modules: at the parent (357 as landed) the quit faults in
  // pcache1EnforceMaxPage, at HEAD it ends by the will-quit SIGKILL with the
  // relaunch keeping every session, the localStorage keys and the Settings
  // bounds. Every HEAD quit is read as that SIGKILL. Since Phase 362 the
  // menu's 3 s fallback no longer cuts a quit that has begun, and the long menu
  // quit and the crash-state menu arms are probe:p362's, so no arm here drives
  // them. `--grader-self-test` grades build/p357/fixtures/graders.json and
  // starts nothing.
  electron('probe:p357'),
  // PHASE 360 (build/p360/SPEC.md §8): a create whose later step fails, at the
  // parent and at HEAD. TWO launches per build through build/electron-run.mjs
  // ONE AT A TIME and never at once, the parent's (`P360_PARENT_CHECKOUT`, a
  // built de9ea8f2, required) FIRST, each on a fresh scratch profile, HOME and
  // ZDOTDIR with HISTFILE=/dev/null and the socket gmux-p360…, named as the
  // launch's tmuxSocket, every probed registry row hidden by
  // build/hidden-agents.mjs before each launch and `agents:list` read back. The
  // world is his recorded shape through build/p3167/seed-sessions.mts (counts
  // only) and three shells. The faults are made in scratch: this Mac's tmux is
  // build/p360/local-tmux.sh named by GMUX_TMUX_BIN, which can hold one command
  // (capped at 4,000 ms), Phase 357's harness-only seam armed during a hold, and
  // a real held sqlite3 write lock on the scratch manifest. It builds its OWN
  // loopback machine (build/scratch-machine.mjs's scratchYard and scratchMachine
  // with the quiet shell, the scratch far home and no key of his; never
  // build/with-scratch-machine.mjs, whose isolated() reads ~/.ssh/config),
  // reached through an ssh wrapper with `-F none`, its tmux
  // build/p326/far-tmux.sh, which is why this is `remote` and not `electron`.
  // Every shell, lock holder and scratch server it starts is ended in a
  // finally. No agent runs and no token is spent. `--grader-self-test` grades
  // build/p360/fixtures/graders.json and starts nothing.
  remote('probe:p360'),
  // PHASE 362 (build/p362/SPEC.md §8): his long ⌘Q, at the parent and at HEAD.
  // Electrons through build/electron-run.mjs ONE AT A TIME and never at once,
  // the parent's (`P362_PARENT_CHECKOUT`, a built 795f5a14, 357.1 as landed,
  // required) first in every pair, each arm on its own scratch profile, HOME
  // and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh and the socket
  // gmux-p362…; the arm's app launch passes `tmuxSocket: null` so its scratch
  // server outlives the quit for the relaunch, which names the socket, so its
  // teardown ends the server and the census reads around it. Every probed
  // registry row is hidden by build/hidden-agents.mjs before each launch and
  // `agents:list` read back, so every arm runs shells and no agent runs. The
  // world is his recorded shape through build/p3167/seed-sessions.mts (counts
  // only) plus 64 or 48 live shells of 12,000 lines each, and the quit is the
  // native menu's own Quit row or the status item's, clicked in main, never
  // through macOS. Two scratch preloads it writes, never a file under src/:
  // a quit recorder (every app.quit() and who called it, the windows'
  // visibility read rather than heard, will-quit, quit and the core's
  // dispose) and a tracker of the session list connection through
  // Module._load. M64L's busy loops each end themselves after 15 s and are
  // ended by pid in a `finally`; the Tailscale stand-in and the DNS stand-in
  // are probe:p357's. A teardown crash is an exit 139 with a stand-in dump in
  // the scratch profile, never a signal macOS reports. CM, F1's crash-state
  // arms, is opt-in and reads UNREADABLE without a checking better-sqlite3
  // named by P3571_BS3. `--grader-self-test` grades build/p362/fixtures/ and
  // starts nothing; `--preflight` and `--list-graders` start nothing.
  electron('probe:p362'),
  // PHASE 359 (build/p359/SPEC.md §8): a second session core that boots while
  // Tortie quits, door by door at the parent and at HEAD. Electrons through
  // build/electron-run.mjs ONE AT A TIME and never at once, the parent's
  // (`P359_PARENT_CHECKOUT`, a built 7bd05d4e, 357.1 and 362 as landed,
  // required) first in every pair, each arm on its own scratch profile, HOME
  // and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh and the socket
  // gmux-p359…; an arm whose first launch a relaunch reads again (D2, D2n, NR)
  // passes `tmuxSocket: null` to it and the relaunch names the socket. Every
  // probed registry row is hidden by build/hidden-agents.mjs before each launch
  // and `agents:list` read back, so every arm runs shells and no agent runs.
  // A scratch witness preload it writes, never a file under src/, is loaded
  // into main by NODE_OPTIONS and records each boot's synchronous stack, every
  // open of the session list and every tmux spawn; each door is the app's own
  // event emitted in main (a window's blur, powerMonitor's suspend and resume),
  // Live Diagnostics' top answered by a `/bin/sleep 90` stand-in, a quit pressed
  // at whenReady, or the late drain held by four FIFOs on the uv pool, every
  // stand-in ended by pid and every FIFO removed in a `finally`. The world is
  // three shells, or his recorded shape through build/p3167/seed-sessions.mts
  // (counts only) plus 16 live shells for NR; HC is GMUX_SMOKE=shutdown-refusal
  // through the helper. The Tailscale and DNS stand-ins are probe:p362's.
  // `--grader-self-test` grades build/p359/fixtures/ and starts nothing;
  // `--preflight`, `--list-graders` and `--derive` start nothing.
  electron('probe:p359'),
  // PHASE 365 (build/p365/SPEC.md §8): Tortie's file watches, at the parent
  // and at HEAD. Electrons through build/electron-run.mjs ONE AT A TIME and
  // never at once, the parent's (`P365_PARENT_CHECKOUT`, a clone of ce4c77f6,
  // required) first in every pair, each run on its own scratch profile, HOME
  // and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh and the socket
  // gmux-p365…, the tokens and sockets a crash dump would carry taken out of
  // its environment before anything is launched. The storm arms launch a
  // scratch storm app it writes into its run folder, never a file under src/
  // (`program: 'app'`, no window, the Dock icon hidden, Crashpad's dumps in the
  // run's own profile with ignoreSystemCrashHandler), over each build's OWN
  // five watch sites bundled by that build's esbuild, and grade a crash by the
  // app's exit signal and by those dumps, each read and then deleted. The
  // real-app arms hide every probed registry row but a stand-in `codex` (a
  // /bin/sh script it writes) through build/hidden-agents.mjs and read
  // `agents:list` back, with the Tailscale stand-in
  // (build/p330/tailscale-standin.mjs, behind its preflight and sampler) named
  // to the app and the DNS stand-in (build/p332/dns-standin.mjs) in the probe's
  // own process, so no agent runs, no token is spent and nothing leaves the
  // Mac; every stand-in pid is ended in its `finally`.
  // `--grader-self-test` grades build/p365/fixtures/ and starts nothing;
  // `--preflight` starts nothing.
  electron('probe:p365'),
  // PHASE 368 (build/p368/SPEC.md §8, issue 44): a long agent reply drawn
  // cleanly, a copy that holds what was drawn, and an agent's links. Electrons
  // through build/electron-run.mjs ONE AT A TIME, the parent first
  // (P368_PARENT_CHECKOUT), each launch on its own scratch profile, HOME and
  // login PATH with HISTFILE=/dev/null and the socket gmux-p368…, a second
  // launch per build on Homebrew's 3.6a. Main is driven through its inspector,
  // with shell.openExternal, openPath, showItemInFolder, the clipboard writers
  // and the clipboard:writeRich handler replaced by recorders before anything
  // is clicked or copied, so no browser opens and no pasteboard is touched.
  // Every probed registry row but the claude and codex stand-ins is hidden
  // through build/hidden-agents.mjs and `agents:list` read back; the stand-in
  // (build/p368/stand-in.mjs) replays research 145's redacted recordings of
  // real Claude Code and Codex (build/fixtures/p368/), so no agent runs and no
  // token is spent. `--grader-self-test` grades build/p368/fixtures/graders/
  // and starts nothing.
  electron(
    'probe:p368',
    `${NEEDS.electron}; a built parent checkout (P368_PARENT_CHECKOUT) and Homebrew's tmux 3.6a for arm d's second launch (P368_TMUX_36A); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 370 (build/p370/SPEC.md §8): how many `git check-ignore` children the
  // file tree holds at once, at the parent and at HEAD. Electrons through
  // build/electron-run.mjs ONE AT A TIME and never at once, the parent first
  // (P370_PARENT_CHECKOUT, a built 3aae4f89, required), each launch on its own
  // scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh
  // and the socket gmux-p370…, over scratch repositories it made. The git first
  // on the app's PATH is build/p370/stand-in.zsh, which logs each call from
  // outside the app, sleeps for the hold with no child and no CPU and answers
  // the held cells from the fixture's own rules; /usr/bin/git answers the rest,
  // with HOME in scratch and neither git config file of his read. At 520 held
  // children it ends that launch. No session and no agent is started: every
  // probed registry row is hidden through build/hidden-agents.mjs and
  // `agents:list` read back. `--grader-self-test` grades build/p370/fixtures/
  // and starts nothing; `--preflight` and `--list-graders` start nothing.
  electron(
    'probe:p370',
    `${NEEDS.electron}; a built parent checkout (P370_PARENT_CHECKOUT); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 371 (build/p371/SPEC.md §8): what a saved file asks git, and whether
  // History, Branches, the remotes or a file's history ever show something the
  // parent would have refreshed. Electrons through build/electron-run.mjs ONE AT
  // A TIME and never at once, the parent first in every pair
  // (P371_PARENT_CHECKOUT, a built e424fc64, required), each launch on its own
  // scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh
  // and the socket gmux-p371…, over scratch repositories whose remotes are bare
  // ones on this disk. The git first on the app's PATH is
  // build/p371/stand-in.zsh, which logs each call from outside the app, sleeps
  // for the hold with no child and no CPU and then runs /usr/bin/git with HOME
  // in scratch and neither git config file of his read; at 420 held children the
  // probe ends that launch. No session and no agent is started: every probed
  // registry row is hidden through build/hidden-agents.mjs and `agents:list` read
  // back. `--grader-self-test` grades build/p371/fixtures/ and starts nothing;
  // `--preflight` and `--list-graders` start nothing.
  electron(
    'probe:p371',
    `${NEEDS.electron}; a built parent checkout (P371_PARENT_CHECKOUT); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 372 (build/p372/SPEC.md §8): one Explorer refresh writes the tree
  // once. Electrons through build/electron-run.mjs ONE AT A TIME, in blocks of
  // parent then HEAD (P372_PARENT_CHECKOUT, a built a28c2cf3, required), each
  // launch on its own scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null
  // and SHELL=/bin/sh and the socket gmux-p372… named as its tmuxSocket, over
  // scratch repositories of 10, 100 and 500 open folders and /usr/bin/git on a
  // closed PATH. The counters are six conditional breakpoints that never pause,
  // found by text in each build's own bundle; one folder is held through main's
  // inspector by wrapping node:fs/promises.readdir, and Electron's
  // shell.trashItem is replaced by a move into the run's own folder. No session
  // and no agent is started: every probed registry row is hidden through
  // build/hidden-agents.mjs and `agents:list` read back. `--grader-self-test`
  // grades build/p372/fixtures/ and, with `--preflight`, starts nothing.
  electron(
    'probe:p372',
    `${NEEDS.electron}; a built parent checkout (P372_PARENT_CHECKOUT); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 374 (build/p374/SPEC.md §8): the meter reading the Antigravity plan
  // from its status line. Electrons through build/electron-run.mjs ONE AT A
  // TIME and never at once, the parent first (P374_PARENT_CHECKOUT, a built
  // 6ebc22e6, required), each launch on its own scratch profile, HOME and
  // ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh and the socket gmux-p374…,
  // named as its tmuxSocket but for LIFE's first two, whose server outlives the
  // app. `agy` is build/p374/stand-in.mjs behind a launcher compiled with clang
  // into the run, under its bare name on a closed PATH, replaying the redacted
  // recordings of build/fixtures/p374; SpecStory is a stand-in too. Every other
  // probed registry row is hidden through build/hidden-agents.mjs and
  // `agents:list` read back, the two other meters read GMUX_USAGE_FIXTURE, and
  // the app's sockets are sampled, so no agent runs, no token is spent and
  // nothing leaves the Mac. `--grader-self-test` grades
  // build/p374/fixtures/graders.json; it, `--preflight` and `--list-graders`
  // start nothing.
  electron(
    'probe:p374',
    `${NEEDS.electron}; a built parent checkout (P374_PARENT_CHECKOUT) and clang for the stand-in's launcher; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 375 (build/p375/SPEC.md §8): the Antigravity card naming the account
  // its numbers belong to. Electrons through build/electron-run.mjs ONE AT A
  // TIME and never at once, the parent first (P375_PARENT_CHECKOUT, a built
  // 8d58c391, required), each launch on its own scratch profile, HOME and
  // ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh and the socket gmux-p375…
  // named as its tmuxSocket. `agy` is build/p374/stand-in.mjs behind the
  // launcher its buildAgy compiles with clang, under its bare name on a closed
  // PATH, replaying build/fixtures/p374's recordings with made-up addresses;
  // every other probed registry row is hidden through build/hidden-agents.mjs
  // and `agents:list` read back, the two other meters read GMUX_USAGE_FIXTURE,
  // so no agent runs, no token is spent and nothing leaves the Mac.
  // `--grader-self-test` grades build/p375/fixtures/graders.json; it,
  // `--preflight` and `--list-graders` start nothing.
  electron(
    'probe:p375',
    `${NEEDS.electron}; a built parent checkout (P375_PARENT_CHECKOUT) and clang for the stand-in's launcher; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 377 (build/p377/SPEC.md §8): a paired device held to one project and
  // one level. Electrons through build/electron-run.mjs ONE AT A TIME and never
  // at once, the parent first (P377_PARENT_CHECKOUT, a built fa76ffd4,
  // required), on ONE scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null
  // and SHELL=/bin/sh and the socket gmux-p377…, inside
  // build/with-scratch-machine.mjs's loopback machine (quiet shell, scratch far
  // home, none of his keys). The door is published through the Tailscale
  // stand-in, the DNS stand-in runs in the probe's own process, the phones are
  // build/p316/node-phone.mjs, `claude` and `codex` are build/p318/stand-in.mjs
  // under their bare names, every other probed registry row is hidden through
  // build/hidden-agents.mjs and `agents:list` read back, and the scope is
  // planted by a scratch app the probe writes (--use-mock-keychain), so no
  // agent runs, no token is spent and nothing leaves the Mac.
  // `--grader-self-test` grades build/p377/fixtures/graders.json; it,
  // `--preflight` and `--list-graders` start nothing.
  electron(
    'probe:p377',
    `${NEEDS.electron}; a built parent checkout (P377_PARENT_CHECKOUT) and the loopback scratch machine; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 378 (build/p378/SPEC.md §10): a project shared by a link from one
  // scratch Tortie to a second, the link arriving by an `open-url` EVENT
  // emitted in main (never `open`, `lsregister`, an Apple Event or
  // `setAsDefaultProtocolClient`), the second copy joining, reading and, once
  // raised, writing his Claude Code sessions through the real door. Electrons
  // through build/electron-run.mjs, the parent first (P378_PARENT_CHECKOUT, a
  // built aef94984, required), then TWO copies of HEAD AT ONCE as research 148
  // §7 allows (owner and joiner, profile paths neither a prefix of the other,
  // each its own HOME and ZDOTDIR with HISTFILE=/dev/null and SHELL=/bin/sh,
  // TMPDIR, TMUX_TMPDIR and socket gmux-p378o… or gmux-p378j…). The owner's
  // door is published through the Tailscale stand-in, each copy's name check
  // asks its own DNS stand-in in the probe's process, the joiner dials through
  // a relay of the probe's own on 127.0.0.1 (GMUX_HARNESS_SHARE_DIAL), the
  // phone is build/p316/node-phone.mjs, `claude` and `codex` are
  // build/p318/stand-in.mjs (build/p337/key-recorder.mjs behind one) under
  // their bare names, every other probed registry row hidden through
  // build/hidden-agents.mjs until Phase 380 (below) and `agents:list` read back,
  // so no agent runs, no token is spent and nothing leaves the Mac.
  // `--grader-self-test` grades build/p378/fixtures/graders.json; it, `--preflight` and `--list-graders`
  // start nothing. PHASE 380 (build/p380/SPEC.md §10): a second parent,
  // P380_PARENT_CHECKOUT (a built 0f6df6bc, 0.121.0, required when E0, E1 or DG
  // is asked), a third copy (the 0.121.0 joiner, socket gmux-p378k…), and every
  // launchable registry row a stand-in: Claude Code and Codex under their own
  // names, the other eleven key recorders under p380-<id> through the profile's
  // agents.json, confirmed in the scratch profile, with an installs fence over
  // each checkout's own resolver refusing the run on any copy outside it.
  electron(
    'probe:p378',
    `${NEEDS.electron}; a built parent checkout (P378_PARENT_CHECKOUT) and, for E0, E1 and DG, a built 0.121.0 checkout (P380_PARENT_CHECKOUT); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 379 (build/p379/SPEC.md §11): one project's orchestrator run from two
  // scratch Torties. Electrons through build/electron-run.mjs, the parent first
  // (P379_PARENT_CHECKOUT, a built 3e87955d, required), then TWO copies of HEAD
  // AT ONCE as research 148 §7 allows (owner and joiner, profile paths neither
  // a prefix of the other, each its own HOME and ZDOTDIR with HISTFILE=/dev/null
  // and SHELL=/bin/sh, TMPDIR, TMUX_TMPDIR and socket gmux-p379o… or
  // gmux-p379j…). The owner's door is published through the Tailscale
  // stand-in, each copy's name check asks its own DNS stand-in in the probe's
  // process, the joiner dials through a relay of the probe's own on 127.0.0.1
  // (GMUX_HARNESS_SHARE_DIAL), the project's code is a bare repository the run
  // made, served by `git http-backend` behind a loopback https server with a
  // certificate the run made, `claude` is a stand-in under its bare name on a
  // closed PATH, every other probed registry row is hidden through
  // build/hidden-agents.mjs and `agents:list` read back, and the builder keys
  // are made-up canaries, so no agent runs, no token is spent, no real key is
  // read and nothing leaves the Mac. `--grader-self-test` grades
  // build/p379/fixtures/graders.json; it and `--list-graders` start nothing,
  // and since the fix round `--preflight` starts only git, over a scratch hub
  // it makes and removes, and refuses with no tmux on PATH. Since Phase 379.1
  // (build/p3791/SPEC.md §8) three more joiners, one launch each, one at a time
  // after RM while the owner runs: SP at a second parent
  // (P379_START_PARENT_CHECKOUT, a built 3a493fcf, required when SP or SE is
  // asked), SO and SH at HEAD, and SE holding HEAD's sealed face and argv flags
  // to SP's. Since Phase 379.2 (build/p3792/SPEC.md §8) two more joiners after
  // SH, one at a time, each HOME holding the probe's own clone of the project
  // at ~/p1 before its link: adoptparent at a third parent
  // (P379_OPEN_PARENT_CHECKOUT, a built cec8c95e, required when IP or OQ is
  // asked) and adopthead at HEAD, for Into against the Code row (IN, IP),
  // Settings' Open after Start (OP, OQ) and the second join after Leave (RJ).
  // Since Phase 379.6 (build/p3796/SPEC.md §8) RJ is moved on purpose (after
  // Leave the second join clones ~/p1-2 and Start makes ONE session there,
  // ~/p1 untouched), and one more joiner after adopthead, rejoinparent, is
  // launched at a fourth parent (P379_REJOIN_PARENT_CHECKOUT, a built 3fed991f,
  // required when RU is asked) and then at HEAD over the same profile (RU).
  // Since Phase 383 (build/p383/SPEC.md §8) two more joiners after rejoinparent,
  // each with a logging git first on its PATH: copyparent at a fifth parent
  // and copyhead at HEAD (CO to CX: a copy of the code the second person already
  // has, the native menu and the folder panel answered through main's inspector).
  // Since Phase 383.1 (build/p3831/SPEC.md D11, §8) copyparent runs at that
  // phase's own parent (P3831_PARENT_CHECKOUT, a built 190b90d2, required when
  // CP is asked; a run that sets the retired P383_PARENT_CHECKOUT is refused),
  // CP is the hostile owner's open ~/notes adopted with no press, and copyhead's
  // first arm, CH, is the same attack at HEAD.
  electron(
    'probe:p379',
    `${NEEDS.electron}; a built parent checkout (P379_PARENT_CHECKOUT), when SP or SE is asked a built start parent (P379_START_PARENT_CHECKOUT), when IP or OQ is asked a built open parent (P379_OPEN_PARENT_CHECKOUT), when RU is asked a built rejoin parent (P379_REJOIN_PARENT_CHECKOUT), and when CP is asked a built copy parent (P3831_PARENT_CHECKOUT); an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 378.2 (build/p3782/SPEC.md §8): Settings groups Machines and Shared
  // Projects under Remote Access, and Share Project… and Settings, Shared
  // Projects turn the connection on where they are, through the Phone page's
  // own steps, Allow and calls. PHASE 379.3 (build/p3793/SPEC.md §8) rebases
  // it onto 0.120.0 and extends it: with nothing shared and nothing joined
  // the page draws his face (EF, at 760 and 1200 px, door off and on), its
  // Share a Project… reads the open projects at the press and offers the
  // local ones in a native menu (EM: none, and three with two named alike),
  // the pick opens the share sheet whose draft is File → Share Project…'s
  // (ES), and a share present leaves the page 0.120.0's (EP). FIVE Electrons
  // through build/electron-run.mjs ONE AT A TIME, the parent first
  // (P3782_PARENT_CHECKOUT, a built dbafe912, 0.120.0's code, required; RAIL,
  // SH and DL now hold HEAD equal to it), each on a profile of its own (no
  // path a prefix of another), one scratch HOME and ZDOTDIR with
  // HISTFILE=/dev/null and SHELL=/bin/sh, a short TMPDIR of the run's own and
  // the harness socket gmux-p3782… named as every launch's tmuxSocket. The
  // door is published through ONE Tailscale stand-in for every launch, the
  // name check asks the DNS stand-in in the probe's process, main's UDP is
  // sampled with lsof, every probed registry row is hidden through
  // build/hidden-agents.mjs and `agents:list` read back, and the one session
  // is a shell, so no agent runs, no token is spent and nothing leaves the
  // Mac. Main's invokes (projects:list and ui:popupMenu among them, with the
  // answers of projects:list, ui:popupMenu and sharing:proposeShare kept and
  // sharing:confirmShare's never), utilityProcess.fork, shell and the
  // clipboard are recorded through main's inspector; ui:popupMenu is answered
  // by the run's script and Menu.prototype.popup counted, so no native menu
  // opens and nothing opens. It presses Make link ONCE PER BUILD (EP), behind
  // the stand-ins, and never reads the link. A project on another machine or
  // joined is notDriven (no ssh, no second Mac). `--grader-self-test` grades
  // build/p3782/fixtures/graders.json; it, `--preflight` and `--list-graders`
  // start nothing.
  electron(
    'probe:p3782',
    `${NEEDS.electron}; a built parent checkout (P3782_PARENT_CHECKOUT) and tmux on PATH for the helper's census; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 291 (build/p291/SPEC.md §8): closing the editor while it fills the
  // window, or closing the keyboard shortcuts sheet, gives the keyboard back,
  // and Catch Me Up's shortcut no longer closes the page behind the sheet.
  // TWO Electrons through build/electron-run.mjs ONE AT A TIME, the parent
  // first (P291_PARENT_CHECKOUT, a built 5551e4e9, required, refused when it
  // holds Phase 291's keyboard-return.ts), each on a profile, HOME and ZDOTDIR
  // of its own with HISTFILE=/dev/null and SHELL=/bin/sh and the harness socket
  // gmux-p291… named as its tmuxSocket. Every arm is graded on
  // document.activeElement 500 ms after the closing gesture and on a string
  // typed with real CDP keys, found by the probe's own capture-pane. A main
  // preload makes show showInactive and focus, moveTop and app.focus do
  // nothing, and counts Menu.prototype.popup and opens nothing, so no window
  // takes his keyboard and no native menu opens; every probed registry row is
  // hidden through build/hidden-agents.mjs and `agents:list` read back, and the
  // one session is a shell. P291_BUILDS=parent reads the parent alone.
  // Since Phase 291.1 (build/p2911/SPEC.md D9) P291_ROUND=291.1 reads that
  // phase's doors (Go to File, Go to Symbol, End Session… and New Session
  // declined, the last tab's × and middle click, the fill left behind) against
  // a built 128b8cb9, Phase 291's build, its 291 arms run as controls; round
  // 291 is unchanged. `--grader-self-test` grades both rounds,
  // build/p291/fixtures/graders.json and graders-2911.json; it, `--preflight`
  // and `--list-graders` start nothing.
  electron(
    'probe:p291',
    `${NEEDS.electron}; a built parent checkout (P291_PARENT_CHECKOUT; with P291_ROUND=291.1 a built 128b8cb9) and tmux on PATH for the helper's census; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 364 (build/p364/SPEC.md §8): the diagnostic Tortie he will run as his
  // everyday app, beside the normal app it must leave unchanged. Electrons
  // through build/electron-run.mjs ONE AT A TIME and never at once, each launch
  // on its own scratch profile, HOME and ZDOTDIR with HISTFILE=/dev/null and
  // SHELL=/bin/sh and the socket gmux-p364…, the tokens a crash dump would carry
  // taken out of its environment. The packaged diagnostic app and the normal
  // package are launched by their absolute binary path, never through
  // LaunchServices, each on a loopback update feed it holds and counts. The
  // damage is the checker's own plants, made by its TEST variant loaded into
  // the diagnostic build's main by build/diagnostic/hook-bs3.cjs; at most five
  // deliberate faults, each ended by that variant's own handler (exit 139)
  // before macOS writes a report, and every Crashpad dump under a scratch
  // profile counted and deleted. Every probed registry row but its stand-ins
  // is hidden through build/hidden-agents.mjs and `agents:list` read back; the
  // churn arm runs the development builds over the Tailscale and DNS
  // stand-ins, so no agent runs, no token is spent and nothing leaves the Mac.
  // `--grader-self-test` grades build/p364/fixtures/ and starts nothing;
  // `--preflight`, `--list-graders` and `--instruments` start nothing.
  electron(
    'probe:p364',
    `${NEEDS.electron}; the packaged diagnostic app (build/diagnostic/package.mjs --dir in a copy of the checkout with .git removed), this tree's normal package, and the checker's test variant built by build/diagnostic/build-checker.mjs; an arm whose input is absent reads UNREADABLE`
  ),
  // PHASE 342's measurement (build/p342/SPEC.md §7.4): the re-derivation
  // outside Electron. Through build/docker-run.mjs, one throwaway container per
  // distribution in his Docker, each the distribution's own image with its own
  // tmux installed inside by its own package manager, every one removed by
  // exact name in a `finally` and the lists compared; the SHIPPING composers
  // and readers through the pinned tsx (build/p342/drive-p342.mts), every far
  // string handed to the container's /bin/sh by an ssh stand-in that runs only
  // its last argument there; the far texts on this Mac under /bin/sh and
  // /bin/dash over a scratch tree removed in a `finally`. It writes
  // build/fixtures/p342/ with --write and grades the committed fixtures
  // otherwise; `--self-test` grades recorded fixtures and starts nothing. No
  // Electron, no real ssh, no model, no agent; nothing names -L gmux. His
  // shell history is read, size and time only, before and after.
  remote(
    'measure:p342',
    'Docker Desktop answering, at least 10 GB free, the pinned tsx; throwaway containers named tortie-p342-*, every one removed and proved gone; nothing on this Mac is installed'
  ),
  // PHASE 337's measurement (build/p337/SPEC.md §7.6): the SHIPPING
  // src/main/screen/** (the read, the composer, the watcher and the keys
  // verb), TmuxControlClient and the carriage's key composer under the pinned
  // tsx, against the vendored tmux on a scratch -L socket of its own and
  // Homebrew's 3.6a on a second when it is installed (that row reads
  // UNREADABLE when it is not), each under a copy of resources/gmux-tmux.conf,
  // with build/p337/key-recorder.mjs and committed captures in its panes and a
  // sized client attached in a pty for the size arm. No Electron, no door, no
  // agent, no token, no ssh. Every tmux server, pty and recorder it starts is
  // killed, and its socket unlinked, in a `finally`. `--check` re-measures the
  // committed width and key fixtures and fails on any difference;
  // `--self-test` grades recorded fixtures and starts nothing.
  tmux(
    'measure:p337',
    'the vendored tmux on scratch -L sockets of its own (and Homebrew tmux 3.6a when present, on a second); the pinned tsx; /usr/bin/python3 for the sized client pty; the operator server is never named'
  ),
  // PHASE 318's measurement (build/p318/SPEC.md §7.5): the SHIPPING
  // src/main/reply/writer.ts and reader.ts under the pinned tsx, against the
  // vendored tmux on a scratch -L socket of its own (and Homebrew's 3.6a on a
  // second when it is installed; that row reads UNREADABLE when it is not),
  // each under a copy of resources/gmux-tmux.conf, with build/p318/stand-in.mjs
  // in its panes and the shipping TmuxControlClient on a scratch transport.
  // No Electron, no door, no agent, no token. Every tmux server and stand-in
  // it starts is killed, and its socket unlinked, in a `finally`.
  // `--self-test` grades recorded fixtures and starts nothing.
  tmux(
    'measure:p318',
    'the vendored tmux on scratch -L sockets of its own (and Homebrew tmux 3.6a when present, on a second); the pinned tsx; the operator server is never named'
  ),
  // PHASE 316.7's app run, the Mac side of the phone's Sessions tab
  // (build/p3167/SPEC.md §9.3). Before any launch build/p3167/seed-sessions.mts
  // writes 2,000 sessions into the scratch manifest through the shipping
  // ManifestStore (records only: nothing of theirs runs). ONE Electron at HEAD
  // through build/electron-run.mjs's withElectron, and with
  // P3167_PARENT_CHECKOUT the parent's FIRST on the same profile, one after the
  // other and never at once, on a scratch profile, a scratch HOME and the
  // socket gmux-p3167…, inside build/with-scratch-machine.mjs's loopback
  // machine, which is why this is `remote` and not `electron`. Tailscale is
  // build/p330/tailscale-standin.mjs behind its preflight and sampler, the name
  // check asks build/p332/dns-standin.mjs in the probe's own process, and the
  // phone is build/p316/node-phone.mjs. Every session it makes is a shell or a
  // /bin/sh `claude` stand-in; it renames five agents' binaries before each
  // launch, reads no manifest of his and spends no token. `--grader-self-test`
  // grades recorded fixtures and starts nothing.
  remote('probe:p3167'),
  remote('probe:p131'),
  // PHASE 193. The reproduction behind npm run gate:knownhosts, run rather
  // than read: the mechanism is proved live against this run's own sshd, a
  // caller that forgets the record file is proved to throw before anything is
  // spawned, a scoped run is proved to write only where it was told, and the
  // two file form is proved to write only its FIRST file. The person's own
  // ~/.ssh/known_hosts is read for its size and its sha256 at both ends and
  // nothing else. It is not in any battery: the gate is what runs every time.
  remote('probe:p193'),
  remote('probe:execplane'),
  remote('probe:remoteattach'),
  remote('probe:controldialect'),
  remote('probe:keyinstall'),
  remote('probe:remoteharvest'),
  remote('probe:remoteenv'),
  remote('probe:remoteimage'),
  remote('probe:remotereview'),
  remote('probe:controldeadline'),
  remote('probe:remoteclone'),
  remote('probe:remotearm'),
  remote('probe:p187'),
  // PHASE 293's app run: the session manager, driven with real pointer and key
  // events over the DevTools protocol, ONE Electron through
  // build/electron-run.mjs's withElectron on a scratch profile, a scratch HOME
  // and the socket gmux-p293-<pid>, over three scratch git projects it builds
  // itself, AND the loopback scratch machine from build/scratch-machine.mjs
  // (its own sshd on 127.0.0.1, its own keys and agent, its own TMUX_TMPDIR),
  // reached only through build/ssh-run.mjs and stopped in a `finally` that
  // names it. That sshd is why this is `remote` and not `electron`. Its drive
  // window.__p293 (src/renderer/app/p293-session-manager-drive.ts) supplies only
  // what a probe cannot do for real: the menu door through runMenuAction, the
  // native row menu's items as labels, a captured item run late, a held status
  // painted over a live row (needs_input, and since Phase 303 unknown,
  // restorable and running too, several at once), and Phase 303's prune
  // attack, a filter and a checked set in one store write. P293_ARMS picks
  // the arms so a run fits a budget. Env names
  // are P293_*, never GMUX_*, so the contract's env list does not move. It
  // spawns no agent and spends no token.
  remote('probe:p293'),
  // PHASE 300's app run: what a first read costs the person waiting. ONE
  // Electron through build/electron-run.mjs's withElectron on a scratch profile,
  // a scratch HOME and the socket gmux-p300-<pid>, over one scratch git project
  // it builds itself. It needs NO machine and no ssh, which is why this is
  // `electron` and not `remote`.
  //
  // IT READS NOTHING OF THE PERSON'S. Every codex record it reads it SYNTHESISED
  // from the committed fixture at docs/research/assets/63-fixtures/ through
  // build/p300/generate-codex-records.mjs, at the four sizes the operator's own
  // distribution names (p50 68 KB, p99 5.9 MB, 200 MiB, 960 MiB) plus a second
  // 200 MiB record for the page arm, and every generated byte is deleted in a
  // `finally`. The claude project directories C5 is about are empty directories
  // it creates under the scratch HOME. It spawns no agent and spends no token:
  // every seeded session is a manifest row.
  //
  // Its instrument is a 20 ms ping on the EXISTING `settings:get` channel from
  // inside the renderer, which measures main's unavailability from outside main
  // and adds no channel, no GMUX_* name and no harness smoke mode, so
  // gate:contract does not move. Since the fix round the pinger is DRAINED
  // before its worst is read, because the ping stuck behind a read lands one
  // task after the invoke and the first build graded every reading one label
  // late; a pass is graded on its wall and everything else on that drained
  // ping, against the worst of one or more parent runs. It has two page arms,
  // Catch Me Up's read after the sheet's and Catch Me Up's read first, because
  // the first build made the page read slower while its probe never took a
  // page reading. Env names are P300_*.
  electron('probe:p300'),

  // The three that need a machine the operator names and a loaded key.
  realRemote('probe:realmachine'),
  realRemote('probe:realunknowns'),
  realRemote('probe:remotetree'),
  // PHASE 234. build/probe-p234-arch.mjs: the Architecture face on a tab whose
  // folder is on the operator's Mac Pro, beside the SAME repository opened
  // locally, read off the DOM in one app run and compared row for row. It
  // builds and removes ONE scratch repository under his home, starts a scratch
  // tmux server on a socket named for its own pid and unlinks that socket on
  // both machines in a `finally`, lists his own `-L gmux` server and never
  // touches it, spawns no agent and spends no token. It EXITS NON ZERO on a
  // difference between the two faces, including a word the remote face carries
  // and the local one does not, which is the operator's rule of 2026-09-07 made
  // a check. `P234_PARENT=1` grades the other way round, for a run at the
  // parent commit.
  realRemote('probe:p234'),
  // PHASE 235. build/probe-p235-nits.mjs: the five nits of the remote round,
  // driven once against the operator's Mac Pro and GRADED, being the editor
  // tab strip's two verbs on a remote tab, the sentence for a machine nothing
  // reached, the tab of a machine whose confirm hash moved, and the agent
  // board one connection after the answer it holds. It builds and removes ONE
  // scratch repository under his home, starts a scratch tmux server on a
  // socket named for its own pid and unlinks that socket on both machines in a
  // `finally`, lists his own `-L gmux` server and never touches it, saves and
  // restores the person's own pasteboard, spawns no agent and spends no token.
  // It EXITS NON ZERO when any of the five readings is the parent's.
  // `--self-test` proves the grader on 14 fixtures and launches nothing.
  realRemote('probe:p235'),
  // PHASE 242. build/probe-p242-write-path.mjs: EVERY write verb Tortie has,
  // driven in one run against the machine the operator names, over the real
  // link, with every result read back from that machine by an ssh Tortie did
  // not compose. Four launches on ONE scratch profile, each one a different
  // persisted state: the row confirmed with no folder, every verb refused on
  // that row with both faces read side by side, the folder confirmed through
  // the real sheet, then every verb again with the containment attack and the
  // redline. It builds and removes THREE scratch paths under his home, all
  // carrying its own `tortie-p242-scratch-<pid>` prefix and all removed in a
  // `finally`; it starts a scratch tmux server on a socket named for its own
  // pid and ENDS AND UNLINKS that socket on both machines in the same
  // `finally`; it lists his own `-L gmux` server and never touches it; it
  // never writes his `~/.gitconfig` or either `~/.ssh`; it spawns no agent and
  // spends no token. It EXITS NON ZERO when a verb aimed at a path outside the
  // confirmed folder is not refused, when the far side moved, when a verb on a
  // row with no folder wrote anything, or when the remote face draws a
  // sentence the local face does not that is not a disabled control's own
  // label, which is the operator's rule of 2026-09-07 made a check.
  // `--self-test` proves the grader on 16 fixtures and launches nothing.
  realRemote('probe:p242'),

  // Phase 242.2. The picture put on a machine, driven against the real one.
  // Two Electrons one after the other on one scratch profile and the
  // gmux-p242-2-<pid> socket, no agent, no token, no keychain. It plants a
  // symbolic link and a hard link at the staged name `<name>.part` inside
  // `~/.tortie/images` on the far side and drives `machines.putImage` at each,
  // then reads the victim outside that directory with an `ssh` Tortie did not
  // compose. It fails when any victim holds the picture's bytes, when a landed
  // name is a link rather than a picture, when a hard-linked victim still
  // carries two names, or when a save that used to succeed refuses. Every far
  // side path carries this run's own `tortie-p242-2-scratch-<pid>` prefix or is
  // `~/.tortie`, and the scratch tmux socket is ended AND unlinked on both
  // machines in a `finally`. `--self-test` proves the grader on 8 fixtures and
  // launches nothing.
  realRemote('probe:p2422'),

  // Phase 242.2's FIX ROUND, and it is the round's VERIFIER's probe rather
  // than its builder's, kept because it is the only thing that drove the
  // picture's OWN name. Two Electrons one after the other on one scratch
  // profile and the gmux-p242-2v-<pid> socket, no agent, no token, no
  // keychain. Reading A drives the parent's and HEAD's `image-put` text on the
  // far machine's own shell over six plant shapes each, three of which the
  // builder's own arms never drove; reading B drives `machines.putImage` over
  // four of them, with the far side read by an `ssh` Tortie did not compose.
  // It fails when anything outside `~/.tortie/images` reads differently after
  // a put than before it, which includes a file this run planted as the
  // person's own being replaced and any name appearing out there that was not
  // there before. Every far side path carries this run's own
  // `tortie-p242-2v-scratch-<pid>` prefix or is `~/.tortie`, which it refuses
  // to run at all unless it is absent first, and the scratch tmux socket is
  // ended AND unlinked on both machines in a `finally`. `--self-test` proves
  // the grader on 6 fixtures and launches nothing.
  realRemote('probe:p2422v'),

  // Driver probes: a pinned tsx driver over production modules and real
  // scratch git repositories, no Electron, no tmux, no ssh.
  adapter('probe:p98', 'git and the lockfile ripgrep over scratch repositories'),
  adapter('probe:p99', 'git over scratch repositories'),
  adapter('probe:p101', 'git over scratch repositories'),
  adapter('probe:p102', 'git over scratch repositories'),
  adapter('probe:p103', 'git over scratch repositories'),
  adapter('probe:p104', 'git over scratch repositories'),
  adapter('probe:p105', 'git over scratch repositories'),
  adapter('probe:p106', 'git over scratch repositories'),
  adapter('probe:p107', 'git over scratch repositories'),
  adapter('probe:p108', 'git over scratch repositories'),
  adapter('probe:p120', 'git over scratch repositories'),

  // Electron probes: the real window, driven and read back.
  electron('probe:openwith'),
  electron('probe:shellopen'),
  electron('probe:finderopen'),
  electron('probe:fullscreenmenu'),
  electron('probe:homeupdateline'),
  electron('probe:sessionfocus'),
  electron('probe:workspacetarget'),
  electron('probe:remoteproject'),
  electron('probe:p94hotkey'),
  electron('probe:p93'),
  electron('probe:p96'),
  electron('probe:p97'),
  electron('probe:p119menu'),
  electron('probe:p127'),
  electron('probe:p132'),
  electron('probe:p133'),
  electron('probe:p134about'),
  electron('probe:p137'),
  electron('probe:p1372columns'),
  electron('probe:p1372menu'),
  electron('probe:p138'),
  electron('probe:p143'),
  electron('probe:p149'),
  electron('probe:p150'),
  electron('probe:p156'),
  // PHASE 158. The one path in, driven: the skeleton press over a scratch
  // repository, the pass refused with no agent chosen, and the process count
  // at zero. It spawns no agent: the choice is None on its scratch profile
  // and the gate refuses before any spawn, which is the claim it proves.
  electron('probe:p158'),
  // PHASE 163. The diagnostics capture, driven four times: cold and warm on
  // a zero session profile and on a twenty five session profile, each pair on
  // its own scratch socket, every session a shell running a date loop so no
  // agent is spawned and no token is spent. It writes the four captures and
  // grades the milestones, the split of shell rows from session rows, and
  // what was left running afterwards.
  electron('probe:p163'),
  // PHASE 163, the surface. One app run: the report tab opened through its
  // door over a scratch socket carrying two shell sessions, the two tables
  // read off the DOM, the proof that no figure on the face is the sum of the
  // two totals, and one photograph. The numbers themselves are probe:p163's.
  electron('probe:p163surface'),
  // PHASE 164. What a launch spawns before a person has touched anything, on
  // three profile shapes launched cold and warm through the real app with a
  // spawn recorder in main. It grades zero agent version probes and zero
  // hidden project statuses on a reopen, the boot warm kept on a profile with
  // nothing to show, and, given a baseline directory, that first attach did
  // not regress. Phase 163's milestones are its ruler; it adds no second one.
  electron('probe:p164'),
  // PHASE 165. The bundle diet's window half: the warm paint ruler over five
  // launches of the real app, and the first open of every lazy surface with
  // the page offline, driven by real input events. The byte claim is the
  // probe containment gate's, read off the build; this is the two claims
  // only a window can answer. Given a baseline directory it prints the
  // parent's numbers beside the new ones under Phase 164's regression rule.
  electron('probe:p165'),
  // PHASE 166. What owns the bytes in the Chromium caches, on profiles it
  // makes itself: twenty launches of one build, five simulated version
  // changes, a 49 MB image document opened five times, the image viewer with
  // the recovery strip, the editor, then the dev shape through vite's Node
  // API with hot edits and a 4 MiB ceiling, and the Phase 163 capture in both
  // shapes. It hashes every file under the profile's gmux directory after
  // every launch and fails if one is removed or changed by anything but
  // Tortie's own durable writers. It spawns no agent and spends no token.
  electron('probe:p166'),
  // PHASE 171. The Phase 167 scale scenario as a check, on demand. One app run
  // on a scratch profile drives three of the audit's five profiles in blocks,
  // being project switches, surface open and close, and split, close and
  // reattach over four real shell sessions a cycle, and grades the blocks by
  // the plateau rule Phase 167 adopted: renderer heap, nodes and listeners
  // must stop growing, and main must hold exactly the pty descriptors it
  // started with. It spawns no agent and spends no token. Its grader is
  // proved on eight fixtures by --self-test, which launches nothing.
  electron('probe:p167'),
  // PHASE 175. Architecture behind a flag, driven in the real app. One launch
  // on a scratch profile reads the shipped default off, walks the real
  // `Menu.getApplicationMenu()` from the main process over the node
  // inspector, presses the view chord, and INJECTS the three Architecture
  // menu actions on `ui:menuAction` from main, which is how a stale queued
  // row would arrive and is the one thing a hidden icon does not prove. Then
  // it flips the switch through the shipped settings bridge and reads all of
  // it again on both sides of the flip, twice. It creates no session, spawns
  // no agent and spends no token.
  electron('probe:p175'),
  // PHASE 201. Does the sidebar read? One launch on a scratch profile opens
  // the repository named in P201_PROJECT, a COPY and never the checkout it
  // runs from, flips the Architecture switch in that profile, waits for the
  // cold scan and the tree read, and reads the header icons, the repository
  // line, the model slot, every row's sentence and hover facts, the contract
  // section's place and the map's boxes off the DOM, against the approved
  // mock when the repository is the gmux copy. It spawns no agent, spends no
  // token, and proves the repository was only read by comparing git status
  // before and after.
  electron('probe:p201'),
  // PHASE 181 FIX ROUND. Does the usage meter follow its switch? One launch on
  // a scratch profile flips the Codex switch through the shipped settings
  // bridge three times and counts the meter out of the live DOM after each
  // flip. It reads NO credential and makes NO request: `CODEX_HOME` points at
  // an empty scratch directory, so the read answers missing and the row draws
  // in its signed out state, which is all the switch needs to prove. It never
  // turns the Claude switch on, creates no session and spawns no agent.
  electron('probe:p181'),
  // PHASE 181.1. WHICH SIDE YIELDS in the top strip. One launch on a scratch
  // profile puts six tabs on the strip, walks a ladder of window widths and
  // reads the drawn rectangles back out of the live DOM at each one: the
  // density, the reservation in pixels, whether the meter overlaps the tab
  // list or itself, and how many tabs are still drawn. It reads NO credential
  // and makes NO request, on the same terms as the row above, and it never
  // turns the Claude switch on.
  // PHASE 189. Does the row of project tabs stay readable when there are too
  // many? ONE launch on a scratch profile opens the operator's own twelve
  // project names as tabs and drives the whole journey in that one session:
  // three window widths and three project counts, a live resize sweep, a
  // project opened and closed while narrow, the ⌘ digit chord onto a tab the
  // row has scrolled away from, a pointer reorder that has to auto-scroll to
  // reach its landing gap, a wheel over the row, and the machine badge in a
  // real tab. At every reading it re-derives the readability floor off the DOM
  // with canvas measureText using the label's own computed font, so the drawn
  // label is checked against measured text rather than against the component's
  // belief. It spawns no agent, spends no token, opens no repository of the
  // operator's and makes no request.
  electron('probe:p189'),
  electron('probe:p1811'),
  // PHASE 181.2 FIX ROUND. Does the bar draw the number a person reads, and
  // does the hover card sit on top of the project tabs? One launch on a
  // scratch profile stages INVENTED numbers into the usage store through the
  // probe chunk's own drive, then at both orientations and at each of the three
  // window choices it divides the filled width by the track width and compares
  // that to the number read out of the TEXT beside it. It reads the card's box
  // against the tab strip's, and in a window too short to place the card clear
  // it asserts the computed stacking order, which is the case that can fail on
  // a z-index. It reads NO credential and makes NO request: BOTH usage switches
  // stay off for the whole run, so no keychain item and no credentials file is
  // opened and no vendor is asked anything, and the plan word it draws is the
  // word `probe`. `node build/probe-p1812-bar-and-card.mjs --self-test` proves
  // the graders on twelve fixtures and launches nothing.
  electron('probe:p1812'),
  // PHASE 185. Does the diff view's own control change WHAT IS DRAWN? One
  // launch on a scratch profile opens a real diff, being this repository's own
  // PierreDiff.tsx either side of one commit, clicks each of the four inline
  // segments with the diff open and counts the highlights the app really drew
  // each time, then reads the backgrounds answer as colour off the running
  // app. A second launch on the same profile proves the choice came back with
  // no click. It exists because an option that is passed but not honoured
  // looks exactly like one that works: @pierre/diffs takes `lineDiffType` on
  // the surface's options and the worker pool's copy wins, so nothing in the
  // unit tests fails if a later round deletes the push to the pool. It creates
  // no session, spawns no agent and spends no token, and it touches `-L gmux`
  // in one place only, a read only session count taken before and after.
  // PHASE 202. Does a session run under the login a person chose? Two launches
  // on one scratch profile and the p202 socket drive the whole matrix over a
  // FIXTURE second login per provider: the pane environment read from inside
  // the pane, the login name on the row, the plan the meter reached, the card
  // read off the DOM, restore by name after the server holding the sessions is
  // gone, the fallback with its sentence when the login is removed, and the
  // attacks, being a switch mid launch, a deleted directory, a hand edited
  // store file naming a directory Tortie does not own, and posts from the
  // wrong login. NO VENDOR BINARY RUNS: claude and codex are two stub scripts
  // the probe writes, which record the environment their pane really got. NO
  // CREDENTIAL OF THE PERSON IS OPENED: the transport is a file and the
  // keychain is refused, and the run points CLAUDE_CONFIG_DIR and CODEX_HOME
  // at scratch directories, so the default login of the run is a folder the
  // probe made. It spends no token, runs no sign in, and hashes the person's
  // three credential files before and after. `node
  // build/probe-p202-logins.mjs --self-test` proves the graders on thirteen
  // fixtures and launches nothing.
  electron('probe:p202'),
  // PHASE 206. ONE launch on one scratch profile, reading two of the fourth
  // nits round's five items off the real DOM. Item 1: a login added through
  // the shipped store, the exact stray the Phase 203 verifier found on the
  // operator's disk planted beside it, being a directory whose id no row names
  // with a credential inside, then Remove pressed through the shipped path,
  // and the login list, `logins.json` and the provider root's own listing read
  // back. Item 3: the real Settings window's Custom font family field, one
  // planted invisible character per family of the two Unicode properties,
  // committed by blur the way a person commits it, and the value read back off
  // the input. It creates no session, spawns no agent, makes no request and
  // spends no token; it asks the keychain for ATTRIBUTES only, never `-g` and
  // never `-w`, and hashes the person's credentials before and after. `node
  // build/probe-p206-nits.mjs --self-test` proves the graders on eight
  // fixtures and launches nothing.
  electron('probe:p206'),
  // PHASE 209. The selection is the history, not the screen, driven in ONE app
  // run over one real shell session on a scratch profile and the scratch
  // socket gmux-p209. Six arms: the eight second hold above the top edge with
  // the lines copied counted against the lines travelled, a hold below the
  // bottom from a parked view, a drag that reverses past its anchor, a hold
  // that reaches the top of the history, a streaming pane under a live drag,
  // and byte identity between the history path and xterm's own over the same
  // range. It presses command C for real, so the system pasteboard is saved
  // with every flavour of every item before the run and put back in the same
  // finally, by build/pasteboard-keep.swift compiled into the run directory;
  // the flavours are printed before and after and must agree. It spawns no
  // agent, spends no token, opens no native menu and touches `-L gmux` in one
  // place only, a read only session count taken before and after. `node
  // build/probe-p209-selection.mjs --self-test` proves the six graders on
  // sixteen fixtures and launches nothing. Its needs line names `swiftc`
  // since Phase 316.2 (build/p316/SPEC.md §2 row 18): the pasteboard keeper is
  // compiled by it, which is a toolchain outside package-lock.json.
  electron(
    'probe:p209',
    `${NEEDS.electron}; swiftc from the Xcode command line tools, to compile build/pasteboard-keep.swift into the run directory`
  ),
  // PHASE 208. One app run on a scratch profile over a SCRATCH KEYCHAIN the
  // probe makes with `security create-keychain` under the harness directory,
  // never adds to the search list and deletes in a finally. It plants a
  // credential in the scratch default store, lets the boot observe run, and
  // reads it back out of Tortie's own store, which since Phase 304 is a
  // `safeStorage`-sealed FILE under the profile: the file exists, is 0600, is
  // not the plant by sha256 and holds no window of it, and the scratch
  // keychain holds NO `Tortie-credentials-*` item at all afterwards, because
  // the app writes no such item any more (until Phase 304 the same reading was
  // a scoped item under this profile's digest). The boot line says the
  // migration was refused. It then drives the shipping migration over the
  // real security on the same file, the Phase 208 arms over the sealed vault
  // plus the Phase 304 duplicate sweep, and inventories his own keychain by
  // attributes before and after with NO -g and NO -w against it. `node
  // build/probe-p208-vault.mjs --self-test` proves the graders on its
  // fixtures and launches nothing.
  electron('probe:p208'),
  // PHASE 211. One launch on a scratch profile and a scratch keychain: a codex
  // session opens on the default login, a second account signs into the default
  // store and promotes the first, the promoted login is chosen while the
  // default session runs and the default store is read back holding it (the
  // default lift), and a fresh sign in written from OUTSIDE redraws the menu
  // with no hover and no visit (the watcher). It writes only scratch codex
  // files, opens no keychain of his, spawns no agent and spends no token. The
  // lock is proved by the conformance gate's claudeLock arm, not by an app-run
  // log, because the credentials domain may write no log line.
  //
  // PHASE 287 ADDED THE TOO-LARGE ARM to the same launch, steps 6 to 11: a
  // 4,193 byte codex credential, the size `stat` read of his own store, is
  // written into the default store and into two login stores from outside, and
  // the arm reads what a switch does when one `security` line cannot carry it.
  // Choosing a kept login while a default session runs must leave the default
  // store holding its own bytes (at the parent it is written over and the
  // person's sign in is gone), must say so once with Restart now and must not
  // also say it switched; a login whose store holds a DIFFERENT over-cap
  // account is refused with the sentence; a login whose store grew past the cap
  // under the SAME account is answered rather than refused for ever, with both
  // stores untouched; and the scratch keychain holds no item whose payload is
  // any of the three. Every `tooLarge` and `problem` reading is GRADED rather
  // than waited on, because the parent's drive carries neither field, and each
  // step waits instead on a promotion both builds make.
  //
  // Phase 287 also made a SCRATCH `HOME` the default for every `security` call
  // and for the app: `default-keychain` under it must answer "could not be
  // found" before anything is created and again at the end, `list-keychains`
  // reads that HOME's list, the `dump-keychain` inventory of the search list is
  // not run at all because it names no keychain, his two credential files are
  // compared by `lstat` rather than opened, and the app gets
  // `--use-mock-keychain`. `P211_REAL_HOME=1` restores Phase 211's behaviour
  // for its own reruns, and `P211_PARENT_CHECKOUT` points the same run at a
  // built parent worktree.
  //
  // PHASE 304 RE-SPECIFIED THE TOO-LARGE ARM for a vault that keeps
  // everything: Tortie's own store is a sealed file with no ceiling, so the
  // 4,193 byte credential is KEPT rather than refused, the account it belongs
  // to gets a row that can be chosen, and choosing it puts the bytes back
  // exactly; the scratch keychain holds no `Tortie-credentials-*` item at all,
  // and the only refusal left is the vendor's own keychain entry, which no
  // codex arm meets because a codex store is a file. `node
  // build/probe-p211-switch.mjs --self-test` proves the graders and launches
  // nothing.
  electron('probe:p211'),
  // PHASE 304. Tortie's own vault is a sealed file, and a sign in of any size
  // is kept. FOUR launches on one scratch profile over one scratch keychain
  // and a scratch HOME, ONE AT A TIME and never beside another: three logins
  // whose credentials are planted as the scoped keychain items an older build
  // kept are read through by the boot observe, and the app is ended with
  // SIGKILL at a named step of each read-through through the harness seam
  // `src/main/harness/vault-drive.ts` (before the sealed file is written,
  // before it is read back, before the item is deleted), with a copy proved
  // to exist from outside after every kill; the fourth launch keeps a 4,193
  // byte and a 1 MB payload through the shipping `vaultPut` and `vaultGet`
  // over the REAL `safeStorage` under Chromium's mock keychain, compared by
  // sha256 and never by content, with the sealed files 0600, not the payload,
  // holding no window of it and beginning `v10`; reads a 4,193 byte codex
  // store as kept at boot and puts it back byte exact once the store is
  // emptied and the login chosen; and proves a link planted at each of the
  // slot's two staged names sent nothing to the stand in it pointed at. The
  // one `security` call aimed at his search list is an attributes-only count
  // of `Tortie Safe Storage` by exit code, before and after, which must not
  // move. `P304_PARENT_CHECKOUT` points the same four launches at a built
  // parent worktree, where the seam is absent and the size arm is graded
  // unreadable, the items are read in place and never move, and the 4,193
  // byte store is refused. `node build/probe-p304.mjs --self-test` proves the
  // graders on 38 fixtures and launches nothing.
  electron('probe:p304'),
  // PHASE 203. Two launches on ONE scratch profile over SIX fixture logins,
  // one per shape a login row can take, being the default and an added login
  // each signed in with an address, signed in without one, and not signed in
  // at all. The first launch turns both meters on the way a person does, opens
  // the meter's card with a real pointer event and reads the list, the native
  // menu the shipped composer would be handed, and every card line. The second
  // drives the real Settings window and reads every login row off its DOM. It
  // creates no session, spawns no agent, makes no request, spends no token,
  // and opens NO KEYCHAIN: the usage fixture refuses it for the meter and for
  // the list alike, so every presence answer comes from a file the probe
  // wrote. It hashes the person's three credential files before and after.
  // `node build/probe-p203-account.mjs --self-test` proves the graders on
  // thirteen fixtures and launches nothing.
  electron('probe:p203'),
  // Phase 204. One app run over FIXTURE stores on a scratch profile: it reads
  // the login rows off the real Settings window's DOM, rewrites both default
  // stores while the app is running the way the vendor's own /login does, and
  // reads them again. It opens no keychain, spawns no agent and spends no
  // token, and it hashes his own three credentials at both ends.
  electron('probe:p204'),
  // PHASE 205. The three defects the operator reported on 2026-09-02, driven
  // in ONE app run over one real session on a scratch profile and the scratch
  // socket gmux-p205: the scroll position across a blur and a focus with every
  // byte the pane sent, the glyph on every row of the COMPOSED session menu
  // matched by rasterising the closed set and comparing pixels, and a
  // selection extended by a drag held at the top edge and by a wheel during a
  // live drag. It carries every must-not-change arm too, being a pane already
  // at the live bottom, Enter returning a scrolled pane, a plain scroll with
  // no drag, and a click. It spawns no agent, spends no token and touches the
  // system pasteboard never: the native menu is answered with a label no row
  // carries, so no item ever runs. `node build/probe-p205-terminal.mjs
  // --self-test` proves the three graders on twelve fixtures and launches
  // nothing.
  electron('probe:p205'),
  // Phase 207. build/probe-p207-hue.mjs: one Electron on a scratch profile
  // and the gmux-p207 socket, one shell session, one file in the editor,
  // and five readings of the frame at four hues plus the synthetic ground,
  // every colour read off the DOM. `--self-test` proves the grader on
  // fixtures and launches nothing.
  electron('probe:p207'),
  // Phase 210. build/probe-p210-ramp.mjs: TWO Electrons one after the other
  // on one scratch profile and the gmux-p210 socket, one shell session and
  // one file in the editor, six frames read off six surfaces, then the
  // SETTINGS window read for the resting face. Spawns no agent, spends no
  // token, opens no keychain.
  electron('probe:p210'),
  // PHASE 213. build/probe-p213-scheme.mjs: THREE Electrons one after the
  // other and never at once, on one scratch profile and the gmux-p213 socket,
  // one shell session, a file in Monaco, a Pierre diff, the Redline and the
  // Architecture map. It reads the first frame at boot on each scheme, every
  // surface on both bases, the crossfade frame by frame, the mock by
  // rectangle and by colour, the window fill through main, Match the Mac
  // flipped once and then ten times in a second, and a hand edited settings
  // file that must read as dark. Spawns no agent, spends no token, opens no
  // keychain. `--self-test` proves the graders on 24 fixtures and launches
  // nothing.
  electron('probe:p213'),
  // PHASE 214. build/probe-p214-light-face.mjs: ONE Electron on a scratch
  // profile and the gmux-p214 socket. It reads the Appearance face on both
  // bases and asserts the Shade row is ABSENT on paper and drawn on graphite,
  // drives the round trip through the settings file, and reads the commit
  // graph at SIX LIVE LANES off a repository it builds itself with an octopus
  // merge, measuring every pair on the widest row under a dichromat
  // simulation of its own and photographing it. Spawns no agent, spends no
  // token, opens no keychain, reads nothing under the person's home.
  // `--self-test` proves the graders on 19 fixtures and launches nothing.
  electron('probe:p214'),
  // PHASE 217. build/probe-p217-tmux.mjs: TWO Electrons one after the other
  // and never at once, on one scratch profile and the gmux-p217 socket. Launch
  // A reproduces the operator's 2026-09-06 report exactly, being a scratch
  // server made by an installed Tortie's own tmux at 3.7b against a client
  // forced to the machine's 3.6a, and reads the refusal off the DOM. Launch B
  // drops the override and proves a development build now resolves the copy
  // the checkout carries and boots. It spawns no agent, spends no token, opens
  // no keychain, and never addresses socket gmux. `--self-test` proves the
  // graders on 17 fixtures and launches nothing.
  electron('probe:p217'),
  // PHASE 218. build/probe-p218-dots.mjs: ONE Electron on a scratch profile
  // and the gmux-p218 socket, with HOME inside the scratch directory. It
  // makes one repository of its own and two plain shell sessions on that
  // socket, ends one of them by typing at it, and reads the IDLE disc, the
  // ENDED ring and the unknown ring off REAL SELECTED ROWS at five frames:
  // the shipped one on graphite, the worst frame graphite offers, the same
  // frame with the parent's two declarations planted on the live root, and
  // the shipped and worst frames on paper. The ground under each mark is
  // found by walking up from the dot to the first opaque fill rather than by
  // naming a token, and the ratio is computed with WCAG arithmetic of this
  // file's own, so the reading is not the gate's instrument. Spawns no agent,
  // spends no token, opens no keychain, makes no request, reads nothing under
  // the person's home. `--self-test` proves the graders on 23 fixtures and
  // launches nothing.
  electron('probe:p218'),
  // PHASE 219, ITEM 9. The GEOMETRY reading, which no unit test can take. One
  // app run on a scratch profile creates a real shell session whose name is
  // 137 characters, opens the diagnostics report, and reads the sessions
  // table's own floor four ways in ONE window: at the shipped 22ch cap, with
  // the cap rule switched off in the CSSOM, which is the parent reading taken
  // in the same build rather than another one, and with the cap driven to
  // zero, which is the irreducible width of the other seven columns. Each is
  // read at the natural pane width and at EDITOR_MIN, the narrowest pane the
  // app will give this tab. It spawns no agent, spends no token, opens no
  // keychain, and never addresses socket gmux.
  //
  // PHASE 221 ADDED THE RULING'S OWN READINGS to the same window and made them
  // EXIT NON ZERO, so it is a check and not a printout: the floor with the
  // project column at its own 22ch cap, which this fixture's seven character
  // directory name cannot reach and which is the real worst case; the first
  // column pinned at EDITOR_MIN with the card scrolled to its far end, being
  // the head and the cell both holding the card's left edge, the fill being
  // the card's own and not the canvas behind it, and the rule that keeps the
  // row hover on that cell; and a sample of the PHOTOGRAPH at the header's
  // hairline inside the pinned column and beside it, which is the one question
  // a computed style cannot answer, because border-collapse gives that
  // hairline to the TABLE and paints it before any cell background.
  //
  // THE FIX ROUND ADDED READING 9 AND GAVE READING 8 A FAILING CASE. Reading 9
  // is the REGRESSION the pin introduced: .diag-head has been sticky at
  // z-index 1 since Phase 163, the pin arrived sticky at the same number, and
  // nothing between the pinned cell and the tab makes a stacking context, so
  // the two are siblings and tree order decides — the table is later, so the
  // pinned column painted over the report's own head and took its clicks at
  // EVERY pane width. It walks the ancestors to prove the context claim, then
  // scrolls a row under the head and asks elementFromPoint who is really
  // there. Reading 8 asked whether the sampled pixel merely DIFFERED from the
  // card's fill, which could not fail: with the border taken off every th both
  // samples read a distance of one and it stayed green. It is asked against
  // the resolved --border now, and a sample that lands outside the card is a
  // failure rather than a reading, which is what the static ablation was
  // quietly passing on.
  //
  // AND THE COMMITTER'S ROUND WIDENED READING 9, because as written it could
  // not see the defect the fix for it introduced. Its ancestor walk stopped at
  // .diag and printed "none, so the two sticky layers are siblings" without
  // ever NAMING the context they are siblings in. It was the DOCUMENT ROOT:
  // overflow makes no stacking context and every ancestor up to BODY is static
  // or position: relative with z-index: auto, so raising the head to 2 tied it
  // with the editor pane's own .ed-divider, the 5px drag handle, which is
  // earlier in tree order and therefore lost 2 of its 5 pixels wherever the
  // two overlap. The walk now runs to the document root and names its answer,
  // enumerates every positioned peer sharing that context, and hit tests the
  // rightmost pixel of the handle inside the head's band. Both clauses go red
  // at the parent of `isolation: isolate` on .diag, where the peer list reads
  // .xterm-helpers 5, .xterm-link-layer 2, .ed-divider 2, .sidebar-resizer 2
  // and eight more.
  electron('probe:p219'),
  // PHASE 225, the fix round. The shadow baseline's app run: ONE launch on a
  // scratch profile, a scratch HOME and its own socket over a repository it
  // builds itself, taking the projection property off the live DOM inside the
  // real EditorPanel tree at nineteen readings and the baseline generation at
  // every step. The outside writes are a synchronous /bin/sh. It spawns no
  // agent, spends no token, opens no keychain, and touches `-L gmux` in one
  // place only, a read only session count taken before and after.
  electron('probe:p225'),
  // PHASE 227. The rewind's app run: ONE launch on a scratch profile, a scratch
  // HOME and its own socket over a repository it builds itself, driving the
  // keyboard rewind and undo, a stale-file refusal, and the person's own
  // paragraph, reading the file FROM DISK at each. Outside writes are a
  // synchronous /bin/sh. No agent, no token, no keychain; `-L gmux` touched
  // only by a read-only session count before and after.
  electron('probe:p227'),
  electron('probe:p240'),
  // PHASE 247. A path in a transcript, pressed: ONE launch on a scratch
  // profile, a scratch HOME and its own socket, over a project it builds
  // itself, with a plain shell echoing SEVEN paths into the transcript. It
  // hovers the cell tmux says each path occupies and presses it. NOTHING IS
  // EVER OPENED BY macOS: GMUX_PATH_OPEN_RECORD is set for the whole run, so
  // the external door records the path and starts nothing. No agent, no
  // token, no keychain, no request; `-L gmux` touched only by a read-only
  // session count before and after. THE FIX ROUND gave every arm its own
  // geometry and its own capture, because an open editor tab narrows the pane
  // from 144 columns to 78 and tmux reflows its history underneath: arms C, D
  // and E had been pressing a stale cell and passing by pressing nothing.
  // Arm F is the fix round's own, and reads the cell rule off the running app
  // — 2 findings at the parent and 0 at HEAD.
  electron('probe:p247'),
  // PHASE 260. Editor tabs follow the project: ONE launch on a scratch profile,
  // a scratch HOME and its own socket, over three git projects it builds
  // itself. It types, rewinds a redline change, switches projects and reads
  // the strip empty, opens eleven files for keeps in the second project, comes
  // back and reads the dirty dot, the baseline generation, ⌥⇧⌫ undoing the
  // rewind and ⌘Z undoing the typing, presses a path in the first project's
  // terminal that names a file in the second and reads it open under the
  // second, closes the first project with its dirty tab and reads the prompt,
  // then reads renderer memory at ten tabs in each of three projects against
  // the Phase 167 plateau rule. At the parent the switch shows the first
  // project's tabs under the second and the eleventh open evicts a hidden one.
  electron('probe:p260'),
  // PHASE 268. Auto save, through the guarded door, with a REAL concurrent
  // writer. ONE Electron on a scratch profile with a scratch HOME under its
  // own GMUX_HARNESS_DIR and the socket gmux-p268-<pid>, over one git project
  // it builds itself. Eleven arms: off is off, it saves, it debounces to one
  // write, a /bin/sh writing the file underneath the buffer leaves the tab
  // dirty with the outsider's bytes intact and ONE toast, the stop is per tab,
  // ⌘S's three-answer dialog is the only way forward, Phase 260's promise
  // survives an eleventh open, a file outside every project never moves on a
  // timer, onFocusChange lands at the blur, and the File menu action moves the
  // mode both ways. It spawns no agent and spends no token.
  electron('probe:p268'),
  // PHASE 334. The editor reads a file again when the person comes back to it,
  // and Redline keeps each tab's place, at the parent and at HEAD: TWO
  // Electrons ONE AFTER THE OTHER, the parent first (P334_PARENT_CHECKOUT, a
  // built checkout, or it exits 2), each on a scratch profile with a scratch
  // HOME under its own GMUX_HARNESS_DIR and the socket gmux-p334-<pid>, over a
  // git project it builds itself with an IGNORED folder the watcher never
  // reports. The outside writer is a synchronous /bin/sh. Strip clicks, a
  // focus into the editor and into Redline, a ⌃Tab landing and a project switch
  // each read what the buffer holds; a dirty buffer is never reloaded, typing
  // in the same turn as an activation is kept, and Redline's scrollTop is read
  // per tab. It spawns no agent and spends no token.
  electron('probe:p334'),
  // PHASE 347. Three of John's bugs in the real app, at the parent and at
  // HEAD: TWO Electrons ONE AFTER THE OTHER, the parent first
  // (P347_PARENT_CHECKOUT, a built checkout, or it exits 2), each on a scratch
  // profile with a scratch HOME and ZDOTDIR under its own GMUX_HARNESS_DIR and
  // the socket gmux-p347-<checkout>-<pid>, the hidden agents renamed before each
  // launch. Every session is a plain shell running build/p347/stand-in.sh,
  // which logs every byte it reads: ⌘C with nothing selected sends none, a
  // path broken over rows opens whole, and a file in an ignored folder shows
  // an outside /bin/sh writer's bytes with no look, with main's descriptors
  // read by lsof. It spawns no agent and spends no token.
  electron('probe:p347'),
  // PHASE 268's attack. It breaks conformance:save one clause at a time, the
  // count living in the script rather than here,
  // and proves each reddens the rule that owns it — then restores the tree in
  // a finally block. It launches no Electron and starts no process but node.
  pure('ablation:p268'),
  // PHASE 273's attack on the other half. It breaks conformance:save five
  // ways, one clause each — the moved sentence reworded, that sentence put
  // back on `outside` as well, the parent's one-word containment catch, the
  // causes enumerated in that catch instead of read off the stamp, and the
  // file's bytes in the refusal log line — and proves each reddens the rule
  // that owns it, then restores all three source files in a finally block. It
  // launches no Electron and starts no process but node.
  pure('ablation:p273'),
  // PHASE 274's attack on its own gate. conformance:samefolder ablates
  // src/main/fs/folder-identity.ts by COPYING it; its other rules are read out
  // of the shipping source at its real path, where there is no copy to break.
  // So this script breaks the real file thirteen ways, one clause each — the
  // identity lookup, the order of its two questions, the tombstone it clears,
  // the ON CONFLICT clause, the local-only guard, the volume word in the
  // duplicate line, a write API reaching the identity module, the one
  // canonicalisation door, entry()'s composed path, the absolute fallback in
  // relPath, a line of code in workspace-target.ts, a case-folded path and a
  // normalised one — runs the gate in its source-only mode, asserts the rule
  // that OWNS each edit is the one that went red, and puts all eight files
  // back byte for byte in a finally,
  // checked by sha256 after every ablation and again at the end. It launches no
  // Electron and starts no process but node.
  pure('ablation:p274'),
  // PHASE 324's attack on conformance:machines condition 100: fifteen arms,
  // each a text edit of the SHIPPING control-client.ts, control-plane.ts or
  // version.ts, one clause each, and each must make the gate exit 1 with a
  // failure line beginning with the clause that owns it (100a to 100e); a red
  // on another condition alone is red for the wrong reason. The shape of
  // ablation:p274: every file read once, restored and compared by sha256 after
  // every arm and again in a finally and on a signal, an unedited control green
  // first; and because builders share one worktree, an arm is never written
  // over a file somebody else changed while it ran. Run it in a cp -Rc clone
  // while anybody else is editing. It launches no Electron and starts no
  // process but node.
  pure('ablation:p324'),
  // PHASE 320.2's attack on conformance:machines condition 54, the window's absence: fifteen arms,
  // one piece put back each, red on its own sub-clause, files back by sha256; no process but node.
  pure('ablation:p3202'),
  // PHASE 275's attack on `conformance:agents` section 9, the rules about the
  // SHARED shell-variable list every agent reads, and on the two renderer suites
  // that carry the picker. It breaks THIRTY-ONE clauses one at a time in two
  // lanes — 27 against the gate (the two seal refusals both directions, the
  // isDangerStateEmpty clause a new sealed field is most likely to be forgotten
  // in, the union's order, the module that may import nothing, the cap sentence
  // and the launch paths) and 4 against the picker suites (a row that must
  // exist, a row that must be shown rather than hidden, a state that must be
  // said while ticking, and the element the keyboard model rests on) — and
  // proves each reddens THE RULE THAT OWNS IT, measured as a delta against the
  // base so an inherited failure cannot be mistaken for a caused one. The count
  // is the one the run prints; a lane added without moving this line is the
  // drift it exists to stop. Unlike the two harnesses above it never writes
  // into the working tree: it clones src/ and build/ with `cp -Rc` under
  // /private/tmp, symlinks node_modules, edits the CLONE and removes it in a
  // `finally` and on a signal, because a phase runs three builders in one
  // worktree at once. It launches no Electron, starts no tmux server, spawns no
  // agent and spends no token.
  pure('ablation:p275'),
  // PHASE 273's app run, and the reading the phase exists for. ONE Electron on
  // a scratch profile and a scratch HOME, over a project the probe builds and
  // then opens THROUGH A REAL SYMLINK — belucid's shape, issue 25. Seven arms:
  // the tab really carries the alias spelling, ⌘S writes and the bytes are read
  // back off disk at the REAL path, a second save runs the compare-and-swap
  // through the alias too, the Explorer's New Folder / New File / Rename /
  // Trash all land, an escaping path and a .git path are still refused and now
  // say `outside` and `protected` where the parent said one word for both, the
  // refusal log line carries exactly four fields with the home redacted, and
  // the operator's own tmux server is counted before and after. P273_PARENT_BUILD
  // points it at a build of the parent commit for the before-and-after; the
  // expectations never flip, so the findings ARE the parent reading. It spawns
  // no agent and spends no token.
  electron('probe:p273'),
  // PHASE 274's app run, and the reading the phase exists for. TWO Electrons on
  // one scratch profile with a scratch HOME, ONE AT A TIME AND NEVER AT ONCE,
  // over a project the probe builds at <scratch>/Source/proj and also opens as
  // <scratch>/source/proj — belucid's exact shape, issue 25, a case-insensitive
  // volume rather than a symlink. Seven arms: the volume is proved to fold case
  // before anything launches and the run refuses otherwise; two spellings make
  // ONE tab and ONE row in `projects`, read both through the shipped bridge and
  // by /usr/bin/sqlite3 off a copy of the manifest; a session created under each
  // spelling lands in one strip with one project_path; fs:createFile answers a
  // path under the root the CALLER named; ⌘S writes and the bytes are read back
  // off disk at the REAL path; the 23-step tree battery runs against a control
  // and the three rows Phase 273 declared come back green; a second launch
  // restores every session; and the operator's own tmux server is counted before
  // and after. P274_PARENT_BUILD points it at a build of the parent commit for
  // the before-and-after; the expectations never flip, so the findings ARE the
  // parent reading. It spawns no agent and spends no token.
  electron('probe:p274'),
  // PHASE 275's BEFORE number, and it is a measurement rather than an assertion.
  // ONE Electron on a scratch profile, a scratch HOME whose .zshrc exports a set
  // of INVENTED variable names, and three stand-in agent executables so three
  // cards draw. It counts the gestures it takes to put one variable name on one
  // agent and then the same name on three, dispatching every gesture as a real
  // DOM event on the real shipped control — except the pick from the native
  // <datalist> popup, which Chromium draws outside the document and which is the
  // defect the phase exists to fix, charged at its cheapest possible price so the
  // before number is a floor. No session is created, no agent is launched, no
  // token is spent, and not one name in it is a name the operator's own shell
  // exports.
  electron('probe:p275:gestures'),
  // PHASE 275, THE APP RUN. ONE Electron on a scratch profile with a scratch
  // HOME whose .zshrc exports 52 INVENTED names and its own tmux socket, all
  // ended by build/electron-run.mjs in a finally. It drives the shared card,
  // the picker, the batch confirm, a per-agent narrowing beside it and a real
  // login shell that exports nothing, then starts three sessions whose agents
  // are STAND-IN scripts this probe writes — each reads its OWN environ and
  // records which NAMES it received, never a value. No real agent runs, no
  // token is spent, and the one sentinel value is grepped for afterwards in
  // the profile, the manifest, the logs and settings.json and must be in none
  // of them.
  electron('probe:p275'),
  // PHASE 276, THE APP RUN. ONE Electron at a time on a scratch profile with a
  // scratch HOME whose .zshrc sleeps 900 ms before it exports anything — the
  // calibrated slow home, because on the operator's machine oh-my-zsh, nvm and
  // rbenv init are what make `zsh -lic` 970 to 1160 ms while `zsh -lc` is 10 ms.
  // $SHELL points at a WRAPPER named `zsh` that appends one line per login shell
  // and then execs the real one, so the headline is counted from OUTSIDE the app
  // by a different method from anything the app instruments: six warm creates and
  // a create for a second agent must start ZERO shells, and a settings write that
  // is not a shell variable must start zero too. Then eleven save shapes — append,
  // truncate, rename-over, unlink-and-recreate, a file created for the first time,
  // a write through a symlinked path, an edit to a dotfiles-repo target, a touch,
  // and the one indirection the watcher provably cannot see — each followed by a
  // real session whose stand-in agent reads its OWN environ and writes down which
  // GENERATION of an invented sentinel it received, never a value. The sourced-file
  // row must read STALE and the Re-read shell button must then deliver it.
  // P276_BOOT_ONLY=1 is the boot arm: six launches with the feature on and six with
  // GMUX_NO_ENV_CACHE=1, reading `window-shown` through the shipped diagnostics
  // channel, with `path-ready` as the control that SHOULD move. It spawns no agent
  // and spends no token.
  electron('probe:p276'),
  // PHASE 277. A save may not mark newer typing clean, and a timer may not
  // outlive its policy (audit F1 and F2). ONE Electron on a scratch profile with
  // a scratch HOME under its own GMUX_HARNESS_DIR and the socket gmux-p277-<pid>,
  // over one git project it builds itself. It starts ⌘S's save and types in the
  // same turn, reads the newer typing still dirty and the older text on disk,
  // presses close and reads the question off the DOM, presses the real Cancel,
  // lets the surviving timer write the newer text, then with a 10 s delay types
  // and switches to Off, to On focus change and to Off through File > Auto Save,
  // reading the file's bytes and mtime unchanged past each deadline, with a
  // control that the same delay unchanged does write. It spawns no agent and
  // spends no token.
  electron('probe:p277'),
  // PHASE 284's app run: the work gets the one outline, and the surround goes
  // quiet. ONE Electron at a time on a scratch profile with a scratch HOME under
  // its own GMUX_HARNESS_DIR and the socket gmux-p284-<pid>, over one git project
  // it builds itself and plain shell sessions. Eleven states in one session —
  // sessions right and top, a two-way split with a tab dragged over it, the
  // editor split, overlay and fill, both sidebars away, focus mode in and out,
  // the projects on the left, the light base and one turned hue — and fourteen
  // readings taken off rectangles, computed styles and hit tests, never pixels:
  // the 8px gutters, the line drawn 1px OUTSIDE the work's box, the children's
  // clip, exactly ONE region-sized outline (and Phase 40's focused-split box
  // beside it, named), the nine hairlines at alpha 0 and STILL 1px (the spec's
  // eight and Source Control's own header, read in the Explorer too), the line's
  // contrast against both grounds computed from the computed colours, the four
  // corners hit tested, both resizers under a real pointer and a real Tab, the
  // band in accent while a terminal has the keyboard, the selection fills, the
  // regions summing to the window, the 38px titlebar and the flying copy's
  // corners. P284_PARENT_CHECKOUT names a BUILT parent worktree for a second
  // Electron, one after the other and never at once; the run passes when HEAD
  // has 0 findings and the parent fails R1, R2, R4, R5 and R11. It writes
  // photographs under out/p284. It spawns no agent and spends no token.
  electron('probe:p284'),
  // PHASE 288's app run: the meters keep the foot of an empty session list.
  // ONE Electron on a scratch profile with a scratch HOME under its own
  // GMUX_HARNESS_DIR and the socket gmux-p288-<pid>, over one git project it
  // builds itself, opened with NO session, which is the state the operator
  // photographed. The meters are answered from a GMUX_USAGE_FIXTURE file
  // exactly as probe:p202 launches, keyed by two synthetic bearers under
  // scratch CLAUDE_CONFIG_DIR and CODEX_HOME, and it REFUSES to turn a meter
  // on until main has said the fixture is installed, so no credential of the
  // person is opened. Six arms, each able to run alone, read RECTANGLES and
  // never a photograph: the rail and the expanded list with no session, both
  // providers off, one provider on, one shell session for the populated case
  // every rectangle of which must equal the other build's, and both densities
  // at their width floors; focus mode is stated NOT DRIVEN because the mode
  // refuses with no session. P288_PARENT_CHECKOUT points the same run at a
  // BUILT parent worktree, one Electron and never two, and the parent must
  // read the rail's gap as half the free height and the full meter under the
  // stub. It writes readings under out/p288, spawns no agent and spends no
  // token. `node build/p288/probe-p288.mjs --self-test` proves the graders on
  // 36 fixtures and launches nothing. BUILD FIRST: the script carries no
  // `npm run build &&` on purpose, so a verifier's re-run does not wait for a
  // second build, and it REFUSES (exit 2, "out/ is older than the
  // stylesheets; build first") when any of the five sources the geometry
  // depends on is newer than the newest bundle under out/renderer/assets of
  // the checkout it measures, before anything is launched.
  electron('probe:p288'),
  // PHASE 292's app run: the reader's line stays where they put it (GitHub
  // issue 29 and pull request 30, John Berryman). ONE Electron on a scratch
  // profile with a scratch HOME under its own GMUX_HARNESS_DIR and the socket
  // gmux-p292-<pid>, one plain shell session. The issue's own loop is TYPED
  // with real keys, a line every 50 ms, the pane is scrolled back 100 lines
  // with real mouse-wheel events, and three rulers are read together: the
  // SCREEN (the pane's xterm buffer rows, which is what a person sees, because
  // capture-pane answers the live screen and cannot see a scrolled-back view),
  // tmux's own scroll_position and history_size on the harness socket, and the
  // scrollbar thumb's rectangle. Five arms, each able to run alone: the top
  // line holds for 8 s while at least 100 lines print; the thumb moves UP and
  // sits within 2 px of position + (history - historyAtEntry) over the live
  // history, the entry history read off the probe's own screen ruler; a held
  // thumb drag under real pointer events, where the thumb must not slide DOWN
  // under a still pointer and stays on the same formula, so it goes up as
  // lines print; a window resize while parked, TWICE,
  // the first at least 33 s after the attach, where tmux asks the terminal for
  // its colours again and xterm's OSC 10 and 11 answers must not be sent the
  // way a keystroke is, and the second inside tmux's rate limit, where what is
  // read is tmux's own rows - 1 move and the app's hold; and the way back to
  // live. P292_CHECKOUT points the same run at another BUILT
  // worktree, one Electron and never two: origin/main must fail the hold at
  // about -1.0 lines per line printed, and pull request 30's head before this
  // phase must fail the thumb, the drag's slide and the resize. GMUX_TMUX_BIN
  // is passed through so a run reads the bundled 3.7b or the system 3.6a, and
  // the run prints the version the server reports. It writes readings and two
  // photographs under out/p292, spawns no agent and spends no token. `node
  // build/p292/probe-p292.mjs --self-test` proves the graders on 60 fixtures
  // and launches nothing. BUILD FIRST: the script carries no `npm run build &&`
  // on purpose, because a run against another checkout must not rebuild this
  // one, and it REFUSES (exit 2) an out/ older than the scroll sources.
  electron('probe:p292'),
  // PHASE 320.1's rig for the typing half, with NO Electron: the SHIPPING
  // ScrollSurface, scroll.ts, TmuxControlClient and the carriage door's
  // guardedScrollRunner over build/p3201/relay.mjs (D ms each way plus J of
  // jitter), keys through a real tmux attach in node-pty behind a delay line
  // of their own, on tmux 3.6a and 3.7b, with research 130's unguarded design
  // interleaved as the control. Since the second build every key the door's
  // surface sends goes through the SHIPPING routeKey (scroll-order.ts), which
  // writes it behind a cancel on the carriage when the pane is or may be
  // parked, and S7 (a key, then the session left at once) and S8 (a 16 KB
  // paste over a parked pane, byte exact) are graded. Scratch servers on -L p3201rig inside a
  // TMUX_TMPDIR it makes under /private/tmp; every server (SIGTERM, then
  // SIGKILL), relay, pty and leftover -C client is ended by its pid in a
  // `finally`, anything still running is a finding, and each server holds a
  // watchdog session that SIGKILLs it if the rig itself is killed.
  {
    name: 'probe:p320:rig',
    type: 'tmux harness',
    needs:
      'the vendored tmux (3.7b) and, when present, /opt/homebrew/bin/tmux (3.6a), each on a scratch -L socket of its own inside a scratch TMUX_TMPDIR; node-pty loaded under the pinned node; git, to read the parent commit\'s surface.ts and scroll.ts for the control; the operator server is never named',
    skip: 'refuses, exit 2, with a sentence when node-pty does not load under this node or no tmux is found; it never passes quietly, it is in no battery, and no build gate reads its result'
  },
  // PHASE 281's app run, and the ONE probe in this table whose app reads the
  // person's real login keychain: the Claude meter's shipping reader, at the
  // parent and at HEAD, never at once, with P281_EXPECT naming the answer. A
  // harness launch with no knob gives the credentials domain a FILE store whose
  // security seam refuses every call, HOME is scratch and the Codex switch stays
  // off, so the meter is the only thing that reads his item. It runs only with
  // his approval, after a turn in a default-login claude session.
  electron('probe:p281'),
  // PHASE 276's attack on its own gate. It breaks THIRTY-TWO clauses one at a time —
  // the coverage key weakened to "there is a slot", the projection handing out the
  // slot's own record and iterating the slot's order, a miss that narrows, a cap
  // that truncates, the in-flight pointer assigned behind an await, a join taken
  // without the coverage test, the generation stamp a drop must beat, the
  // probeFailed install guard, `??` changed to `||` for ZDOTDIR, both watch arms,
  // the basename filter, the immediate drop, the five second floor, the settings
  // comparison, the env knob and the late-landing refusal — and proves each reddens
  // THE RULE THAT OWNS IT, measured as a DELTA against the base so an inherited
  // failure cannot be mistaken for a caused one. Like ablation:p275 it never writes
  // into the working tree: it clones src/ and build/ with `cp -Rc` under
  // /private/tmp, symlinks node_modules, edits the CLONE and removes it in a
  // `finally` and on a signal, because a phase runs three builders in one worktree
  // at once. About 44 s. No Electron, no tmux, no shell, no agent, no token.
  pure('ablation:p276'),
  // PHASE 293's attack on its own gate. It breaks FORTY-TWO clauses one at a
  // time — the batch loop's fresh read, lookup by id, the absent id, the
  // failure that must not stop it and the stop it must ask; the freeze at the
  // press in both of its locks, the hidden checked id and the run id a stop is
  // bound to; who a batch may end; canEnd for an unknown and a removed row; the
  // rule of the press for a menu pick and a Retry; the continuation's own
  // panel; Remove's presence and the parity rule; the grouping, the view and
  // the cells; the truth table's row 6; and every source rule — and proves each
  // reddens THE RULE THAT OWNS IT, as a DELTA against the base. Like
  // ablation:p276 it never writes into the working tree: it clones src/ and
  // build/ with `cp -Rc` under /private/tmp, symlinks node_modules, restores
  // each edited clone file and proves it by sha256, and removes the clone in a
  // `finally` and on a signal. About 50 s. No Electron, no tmux, no ssh, no
  // agent, no token.
  pure('ablation:p293'),
  // PHASE 306's attack on its unit proof: twenty-three entries, each breaking
  // ONE clause of the closed-tab reader, the re-home's hold, its count, the
  // create's open-and-clear or (the fix round) the failed create's release and
  // the window's memo of the folders it asked about, and each proved to redden
  // THE TEST THAT OWNS IT as a DELTA against an unedited control, over four
  // vitest files, the renderer's memo test among them. It never writes into
  // the working tree: it clones src/ and build/ with `cp -Rc` under
  // /private/tmp, symlinks node_modules, restores each edited clone file and
  // proves it by sha256, and removes the clone in a `finally` and on a signal.
  // No Electron, no tmux, no ssh, no agent, no token.
  pure('ablation:p306'),
  // PHASE 344's attack on its unit proof (build/p344/SPEC.md §7.4): sixteen
  // entries, each breaking ONE clause of the closed folder's record, being its
  // write inside the close's durable transaction and only for a folder on
  // another machine the stamp agrees on, its clear beside the stamps in an
  // ordinary transaction, the reader's folder half, its key and its shape
  // check, the exact folder, a removed machine keeping the record, the list
  // carrying it on a session with no stamp of its own and the push after a
  // close on a machine, and each proved to redden THE TEST THAT OWNS IT as a
  // DELTA against an unedited control, over five vitest files. It never writes
  // into the working tree: it clones src/ and build/ with `cp -Rc` under
  // /private/tmp, symlinks node_modules, restores each edited clone file and
  // proves it by sha256, and removes the clone in a `finally` and on a signal.
  // P344_ONLY runs named entries; --list runs nothing. No Electron, no tmux,
  // no ssh, no agent, no token.
  pure('ablation:p344', NEEDS.vitest),
  // PHASE 313's attack on the three checks above. A GREEN GATE IS ONLY EVIDENCE
  // IF IT CAN GO RED: this one breaks ONE CLAUSE AT A TIME in the shipping
  // source of src/main/pocket/ and proves each break reddens THE RULE THAT OWNS
  // IT, as a DELTA against the base. It never writes into the working tree —
  // seven builders work in one worktree during a phase — so it clones src/ and
  // build/ with `cp -Rc` under /private/tmp, symlinks node_modules, restores
  // every edited clone file and proves it by sha256, and removes the clone in a
  // `finally` and on a signal. No Electron, no tmux, no ssh, no agent, no
  // token, and no listener but the one the hostile client opens on loopback and
  // closes in its own `finally`. PHASE 316.5 adds seven arms, 143 in all: B1c
  // (the preload drops `choosePushKey`); K3a, K3b and K3c, which hand the door
  // a port member answering the key, an import of the alerts module, and a
  // port from the push seam; K3d, `alertsCanSend` asking the port for more
  // than the key id; and research 136's N3c and N3d, `alerts` riding with a
  // refusal and forwarded rather than said as the literal true. N3b's shape
  // moved with the split pending line.
  pure('ablation:p313'),
  // PHASE 314's attack on conformance:push: thirty-one ablations (forty since
  // Phase 316.5, whose nine break H2's one site, P1's composition, P2's quit
  // order and G1 over src/main/alerts/; forty-four since its fix round, whose
  // four fix Apple's host to production, drop the durable drop, and open the
  // file panel in a harness launch or guard it only after it opened), AT LEAST ONE
  // PER RULE (E7 has eight: the drop, a fall asked as a state rather than an
  // event, and from the fix round the dead connection kept, the request
  // deadline put back to the stream's idle timer, the dead set, the clock fault
  // and the dedupe; A1 and E3 have two: the wake lead and the in-flight fall),
  // each a text edit of a pinned line of build/p314/SPEC.md §9.3 or a
  // line the built source holds once, and each must make THE RULE THAT OWNS IT
  // newly red, as a per-rule DELTA against the base. An arm whose `from` text is
  // absent FAILS by name; it never skips. Like ablation:p313 it never writes
  // into the working tree: it clones src/ and build/ with `cp -Rc` under
  // /private/tmp, symlinks node_modules, restores every edited clone file and
  // proves it by sha256, and removes the clone in a `finally` and on a signal.
  // No Electron, no tmux, no ssh, no agent, no token, and no listener but the
  // two loopback ones the gate opens and closes. P314_ONLY runs named arms.
  pure('ablation:p314'),
  // PHASE 320.1's attack on its own gates (build/p3201/SPEC.md §6.2): every
  // clause of conformance:machines conditions 66 and 101 to 108 broken one at
  // a time in the SHIPPING source (a seventh shape, the -N bound, a % target,
  // any -F, the client map exported, the scroll path reading remoteSessionRow,
  // the epoch ignored or handed constants, a second caller of the runner or of
  // its composer, the write before the check, isCurrent ignored, a fifth file
  // naming send-keys, a third argv or another route for the copy), and the
  // renderer's keystroke rules against the two p3201 vitest suites (the hold
  // without its parking term, the fence a no-op, a delivery on an unreachable
  // answer, the retry and the final call removed, travel not coalesced, a drag
  // sent position by position rather than latest wins, the unreachable value
  // applied), and since the fix round condition 108 and the main-side p3201
  // suites too (a machine read with a tab or read leniently, the read proof
  // skipped, the extent read leniently, the copy-once, the deadline, the
  // generation order, isCurrent's two terms, the refused dialect, the missed
  // greeting, the two epochs, a far failure thrown), each required to redden
  // THE CONDITION OR THE CASE THAT OWNS IT as a delta against the base. Since
  // the second build also conditions 109 to 111 and their vitest owners (a -H
  // byte in capitals, 257 bytes or a key name admitted, typedSequence without
  // its cancel, routeKey writing after an await or logging the key, the hook
  // asked for this Mac's keys, the park's wait a no-op, the read before the
  // park removed or parking anyway, the raced park never undone, a routed key
  // written to the pty too, a remote answer without keysOrderedInMain, answers
  // applied out of write order, a failed typed sequence leaving the pane
  // believed live) and the renderer's D1, D2 and D5 (xterm's mouse mode not
  // asked, the nothing arm removed, a remote surface holding or fencing). It never writes into the
  // working tree: a `cp -Rc` clone of src/, build/ and resources/ under
  // /private/tmp, node_modules symlinked, every edited clone file restored and
  // proved by sha256 in a `finally`, the clone removed in a `finally` and on a
  // signal. No Electron, no tmux, no ssh, no agent, no token. P320_ONLY runs
  // named arms.
  pure('ablation:p320'),
  // PHASE 336's attack on its own gates (build/p336/SPEC.md §8.2): fifty arms,
  // one clause each, over a `cp -Rc` clone of src/, build/ and resources/ under
  // /private/tmp (node_modules symlinked): every clause of conformance:machines
  // conditions 113 to 121 and the p336 vitest cases that own what a plain
  // probe cannot reach (a changed row composing nothing, the pin read once,
  // the swap in the window, the nohome branch, the open over the save cap, the
  // renderer's edit surface). Each must turn THE CONDITION OR CASE THAT OWNS
  // IT newly red, every clone file is restored and proved by sha256 in a
  // `finally`, the clone is removed in a `finally` and on a signal, and the
  // worktree's bytes are asserted unmoved. P336_ONLY runs named arms; --list
  // and --self-test run nothing. No Electron, no tmux, no ssh, no agent.
  pure('ablation:p336', NEEDS.vitest),
  // PHASE 340's attack on its own gate (build/p340/SPEC.md §9.2): one clause
  // at a time broken in the SHIPPING source of a `cp -Rc` clone of src/,
  // build/ and resources/ under /private/tmp (node_modules symlinked), each
  // required to turn THE CONDITION THAT OWNS IT (125 to 139 and condition 10's
  // two classes) newly red in `conformance:machines`, plus one control arm that
  // edits a comment and must leave the gate green. Every clone file is
  // restored and proved by sha256 in a `finally`, the clone is removed in a
  // `finally` and on a signal, and the worktree's bytes are asserted unmoved.
  // The gate it runs starts the shells its conditions 88g, 115 to 117 and 127
  // name over scratch trees it removes, and conditions 130 and 138's fake ssh
  // (a /bin/sh script under node-pty). P340_ONLY runs named arms; --list and
  // --self-test run nothing. No Electron, no tmux, no real ssh, no agent.
  // About twenty minutes for every arm (1,182 s measured, 31 arms).
  pure('ablation:p340'),
  // PHASE 342's attack on its own gate (build/p342/SPEC.md §6.3): one clause
  // at a time broken in the SHIPPING source of a `cp -Rc` clone of src/,
  // build/ and resources/ under /private/tmp (node_modules symlinked), each
  // required to turn THE CONDITION THAT OWNS IT (142 to 149, and 10's, 102's
  // and 109's re-pointed clauses) or the renderer case that owns the chip
  // newly red, plus one control arm that edits a comment and must leave every
  // check where the base left it. Every clone file is restored and proved by
  // sha256 in a `finally`, the clone is removed in a `finally` and on a
  // signal, and the worktree's bytes are asserted unmoved. The gate it runs
  // starts the shells its conditions name over scratch trees it removes,
  // conditions 145, 146 and 149's /bin/sh stand-ins among them. P342_ONLY runs
  // named arms; --list and --self-test run nothing. No Electron, no tmux, no
  // ssh, no Docker, no agent.
  pure('ablation:p342', NEEDS.vitest),
  // PHASE 343's attack on its own rules (build/p343/SPEC.md §9.2): one clause
  // at a time broken in the SHIPPING source of a `cp -Rc` clone of src/,
  // build/ and resources/ under /private/tmp (node_modules symlinked), each
  // required to turn THE CONDITION OR CASE THAT OWNS IT newly red, being
  // condition 51 of `conformance:machines` or a named p343 vitest case (the
  // link stat's lane and wait, the far walk's marks, the tree's two questions,
  // its second doors and kind arithmetic, git's leaf spelling, the far cut and
  // count, the editor's six read-only places and Quick Open's recents), plus
  // one control arm that edits a comment and must leave every check as it
  // found it. Every clone file is restored and proved by sha256 in a
  // `finally`, the clone is removed in a `finally` and on a signal, and the
  // worktree's bytes are asserted unmoved. P343_ONLY runs named arms; --list
  // and --self-test run nothing. No Electron, no tmux, no ssh, no agent, no
  // token.
  pure('ablation:p343', NEEDS.vitest),
  // PHASE 333.11's attack on its own gate (build/p33311/SPEC.md §6.2 and
  // §6.3; widened by Phase 333.11.1, SPEC-1 §5, Phase 333.11.2, SPEC-2 §5,
  // and Phase 333.12, build/p33312/SPEC.md §6.4): one plant per clause (F1 to
  // F4, R1 to R8, A1 to A5, P0 to P3), the request replay (every way the
  // launch phone asks, a Mac-side row resealed lower), the committed history
  // by label (a frozen set renamed, relabelled, doubled, retired or thinned
  // of a frozen request) and the route ledger's (a row edited against a
  // committed copy), the history arms COMMITTED in the clone's own repository
  // and judged, every spelling of a kept line, and the phone reader's own
  // fixture proof, into a `cp -Rc` clone in a scratch directory, each
  // required to turn THE CLAUSE THAT OWNS IT red in `gate:onlyadd --root
  // <clone>`: 109 arms, 15 controls (a Mac that adds, a refusal of only what
  // the launch phone never sends, a retirement done by ruling, an optional
  // line set to nil, and a ledger row appended) that must leave it green, and
  // ten modes that drive --freeze and --replace. Where a
  // plant edits the composer the clone's vectors.json is regenerated by
  // build/p316/vectors.mjs first. The clone's own copy of .git (a worktree's
  // file, or a checkout's directory) is removed before any git command and
  // the clone made a repository of its own; a plain arm's files are restored
  // and proved by sha256, a history arm is reset to the base commit with git
  // status empty, and the clone is removed in a `finally`. No Xcode, no
  // Electron, no socket, no agent.
  pure(
    'ablation:p33311',
    "node and the repository install from package-lock.json, and git: the ablation makes its clone a scratch repository of its own (git init, add and commit), commits its history arms there and resets them, and F1's and R8's arms read that history; with no git the run fails, it never passes"
  ),
  // PHASE 321's attack on its own behaviour (build/p321/SPEC.md §5.3), one
  // clause at a time from the SHIPPING source over a `cp -Rc` clone of src/:
  // each shape's options, focus, hint and tail clauses, the shapes' term in
  // the dialog verdict, the foreground gate clause by clause (the gate itself,
  // what the reading found, tmux's name, the table, the monitor's re-read on a
  // new pid or a new name, which process holds the terminal, the named-process
  // rule, the read itself, and no read for a row with no shape) and each
  // row's shapes, each required to redden THE ROW THAT OWNS IT by name, with
  // every file restored and proved by sha256 in a `finally` and an unedited
  // control green. ablation:p312 stays green unchanged beside it. No Electron,
  // no tmux, no ssh, no agent, no token.
  pure('ablation:p321'),
  // PHASE 328's attack (build/p353/SPEC.md §4.4 step 6): the entry's arms over
  // a `cp -Rc` clone of src/ (its configs copied, node_modules symlinked), with
  // vitest run there (output counted as work again, the masked tick not
  // resetting the dialog count, the dialog arm run on a masked tick,
  // `lastOutputAt` out of `worthProbing`, clause B removed or above the dialog
  // arm, the two fields off antigravity's row, a field on DEFAULT_ACTIVITY),
  // each red on its own row, an unedited control green, every file restored by
  // sha256. No Electron, no tmux, no agent, no token.
  pure('ablation:p328', NEEDS.vitest),
  // PHASE 325.1's attack (build/p3251/SPEC.md §4.7, D3251-13): each clause of
  // the record, the match, the rule and the writers taken out of the SHIPPING
  // source one at a time over a `cp -Rc` clone of src/ under `P3251_SCRATCH`
  // (required, never under /private/tmp; its configs copied, node_modules
  // symlinked), vitest, `conformance:ownwords` and `conformance:phonecopy` run
  // there: a time window put back, time instead of content, the record logged,
  // not cleared on submit, the match loosened to a substring of one row, the
  // counterfactual dropped, the mark loosened, asked while blocked, a shape
  // withheld, the cap removed, and each writer removed or a fifth added. Each
  // red on the row or clause that owns it, an unedited control green first and
  // last, every file restored by sha256. No Electron, no tmux, no agent, no
  // token.
  pure('ablation:p3251', NEEDS.vitest),
  // PHASE 374's attack (build/p374/SPEC.md §7.1, §7.3): each clause of the
  // Antigravity meter taken out of the SHIPPING source one at a time over a
  // `cp -Rc` clone of src/, build/, resources/ and the configs under
  // `P374_SCRATCH` (node_modules a link), vitest run there over the rows that
  // own them, U1 to U10, L1 to L8, S1 to S5, F1 and R1 to R4: the receiver made
  // a Codex fetch, the splice unconditional or before the row, each clause of
  // the floor, the stand-asides and the guard, the script's charsets and exits,
  // the age and range rules and the face. Each red BY NAME on the row that owns
  // it, an unedited control green first and last, every file restored by
  // sha256. No Electron, no tmux, no agent, no token. `P374_ONLY` runs named
  // arms.
  pure('ablation:p374', NEEDS.vitest),
  // PHASE 375's attack on its own rows (build/p375/SPEC.md §7.1, §7.3): a
  // `cp -Rc` clone of src/, build/ and resources/, one clause per arm taken out
  // of the SHIPPING source (the script's address shape, bounds and line join,
  // the reader's check, the row's conditional address, the account channel,
  // the boot rewrite keeping its salt, the card's and Settings' gates and the
  // copy), each red BY ITS ROW ID, an unedited control green first and last,
  // every file restored by sha256. No Electron, no tmux, no agent, no token.
  pure('ablation:p375', NEEDS.vitest),
  // PHASE 331's attack on its own clauses (build/p331/SPEC.md §2.10): seventeen
  // arms over a `cp -Rc` clone of src/, resources/ and build/ (build/vendor
  // symlinked), one clause each broken in the SHIPPING source: the scrollback
  // pair off the codex launch argv and off its resume template, the fixed
  // tokens not set aside, Restart without the pre-phase shape, the remote
  // harvest without the helper, the boot pass not called, a captured row armed
  // bare, a row already carrying the pair rewritten, a remote row's argv[0]
  // rewritten, Claude's variable off launch.env, the env not merged, merged on
  // another machine, a present "0" overwritten, the pass writing twice, pi's
  // screen record removed, the overlay refusal dropped and the conformance
  // harness's switch failure taken out. Each must turn THE ROW THAT OWNS IT
  // red by name, a vitest title or a conformance:agents 11.x line, with every
  // file restored and proved by sha256 and an unedited control green first and
  // last. P331_ONLY runs named arms. No Electron, no tmux, no agent, no token.
  pure('ablation:p331'),
  // PHASE 323's attack on its own clauses (build/p323/SPEC.md §7, its two
  // fix rounds and the tools round, whose six arms hold the conformance
  // closing check to saying when it could not look): forty-three arms,
  // one clause each, over a `cp -Rc` clone of src/ and the build files the gate
  // reads, with node_modules and build/vendor symlinked. Each needle matches the
  // shipping source exactly once, and each arm must turn its owner red, a
  // conformance:endtree rule or a named row of the session-tree and p323
  // vitest files, with every file restored and proved by sha256 and an unedited
  // control green first and last. It never writes the worktree. No Electron, no
  // tmux, no ssh, no agent, no token; every process table the tests read is
  // planted, so no live one is read.
  pure('ablation:p323', NEEDS.vitest),
  // PHASE 326's attack on its own clauses (build/p326/SPEC.md §7 and its fix
  // round): twenty-five arms over a `cp -Rc` clone of src/ (node_modules
  // symlinked, build/assert-bundle-refusals.mjs copied because FA10 reads it),
  // one clause each broken in the SHIPPING source, each required to turn THE
  // RULE THAT OWNS IT red in conformance:farattach and every other rule as the
  // unedited control read it; four behaviour arms (among them A6, which puts
  // back the deferral the fix round removed) also require their p326 vitest
  // file red. Every
  // clone file is restored and proved by sha256, the clone is removed in a
  // `finally` and on SIGINT, SIGTERM and SIGHUP, and the worktree's own bytes
  // are asserted unmoved. P326_ONLY runs named arms. About 12 s. No Electron,
  // no tmux, no ssh, no agent, no token.
  pure('ablation:p326', NEEDS.vitest),
  // PHASE 296's attack on `conformance:handback`'s menu section, and the reason
  // that phase is worth doing: the section had been RED SINCE 25 AUGUST because a
  // needle stopped matching a row nobody moved, and nothing could tell that from
  // a gate that was working. Eleven arms over sibling copies of
  // `src/main/menu.ts`. Seven break one clause each — the End Session row
  // deleted with the :876 comment kept, the action id appearing twice, End
  // Session moved below the resume row, the resume row moved below the hotkeys,
  // the hotkey spread deleted, the resume row reflowed with `accel(` on a line of
  // its own (green before this phase), and the probe's comment blanking removed
  // over the real menu — and each must go red ON THE SENTENCE OF THE CLAUSE IT
  // BREAKS, with the printed `placed after End Session` tick reading NO wherever a
  // row was not found or is out of order. Four must go GREEN: the three shapes
  // that turned the gate red on 25 August, being End Session in its pre-156
  // two-argument shape, End Session reflowed across lines and End Session with an
  // argument added after its mark; and the naive id-only needle, which finds the
  // :876 comment where the deleted row used to be and passes, which is what makes
  // the comment blanking load-bearing rather than decorative. Like ablation:p293
  // it never writes into the working tree: it clones src/ and build/ with `cp -Rc`
  // under /private/tmp, copies docs/audits/contract-baseline.txt because section 1
  // reads it, symlinks node_modules, restores each edited clone file and proves it
  // by sha256, and removes the clone in a `finally` and on a signal. About 10 s.
  // No Electron, no tmux, no ssh, no agent, no token.
  pure('ablation:p296'),
  // PHASE 307's attack on its two narrowings (built in Phase 352): a call read
  // by what it is (build/scan-source.mjs's `receiverOf`, its three regex shapes
  // and the declaration guard, asked by gate:background and its promoted
  // starters, and by gate:knownhosts' regex arm) and a menu row read by the
  // submenu it sits in (conformance:handback's membership and true adjacency).
  // Eleven arms, each taking ONE clause away in a clone and requiring the
  // reading that clause owns to move and only that one, beside four controls
  // that must stay found under every arm. It never writes into the working
  // tree: it clones src/ and build/ under the system temporary directory,
  // edits copies of the three gates, scan-source.mjs and src/main/menu.ts
  // there, restores each by sha256 in a `finally`, removes the clone in a
  // `finally` and on a signal, and asserts the worktree's bytes unmoved. About
  // 40 s. No Electron, no tmux, no ssh, no agent, no token.
  pure(
    'ablation:p307',
    'node and the repository install; it clones src/ and build/ under the system temporary directory, edits copies of the three gates, build/scan-source.mjs and src/main/menu.ts there, restores every file by sha256 in a finally, removes the clone, and spawns only node',
    'never skips; a copy that will not load is a failure of the arm, not a pass'
  ),
  // PHASE 300's attack on this phase's own rules, the five clauses of the
  // resolve cache: keyed without the home, no TTL, covering the direct stat,
  // unbounded, and a provider other than claude. It breaks the SHIPPING source
  // one clause at a time, runs the cache's own vitest file, and restores every
  // file by sha256 in a `finally`, on a throw and on a signal. The four clauses
  // that attacked the reduced counts read went with it in the fix round. About
  // 4 s. No Electron, no tmux, no ssh, no agent, no token.
  pure('ablation:p300'),
  // PHASE 312's attack on its own rules, sixteen arms, one clause each, every one
  // red on the check that owns it. Nine break the SHIPPING source where
  // `conformance:choices` reads it and seven where the p312 vitest files drive it,
  // and the FIRST is the arm the entry names: the verdict made to read the
  // generalised collector, which must go red on the sentence that owns the
  // detector's measured floor. Like ablation:p300 it reads every original once
  // before it writes anything, restores all four files in a `finally`, on a throw
  // and on a signal, and proves the restore by sha256 after every single arm. One
  // needle carries the comment above it on purpose, because `forget` deletes from
  // the same set four hundred lines higher with the same indentation and an
  // ablation that edits the wrong occurrence reads green. About 25 s. No Electron,
  // no tmux, no ssh, no agent, no token.
  pure('ablation:p312'),
  // PHASE 261 item 1. The harness socket refusal, DRIVEN. ONE Electron at a
  // time, never two, on a scratch profile with a scratch HOME under its own
  // GMUX_HARNESS_DIR and the socket gmux-p261-<pid>. Five arms: the real app
  // in the right shape announcing its own socket with a tmux server really
  // there; the same launch with the harness term removed refused before
  // anything is spawned; an app that ANSWERS `gmux` ended in flight, which is
  // driven against a six line stand-in written by the probe rather than
  // against the real app, so the answer `gmux` is proved without ever putting
  // Tortie on the operator's live server; a copy of the helper with the
  // refusal clause removed, so the refusal arm is shown able to read the other
  // answer; and the census over four fixtures. It spawns no agent, spends no
  // token, opens no keychain and makes no request, and `-L gmux` is read twice
  // with list-sessions and never written.
  electron('probe:p261socket'),
  // PHASE 261 item 3. The ⌘T name selection race, measured on PAINTED FRAMES
  // at HEAD and at the parent. ONE Electron on a scratch profile with a
  // scratch HOME and its own socket, over a project it writes itself. It opens
  // and Escapes the sheet only: no session is created, no agent is spawned and
  // no token is spent.
  electron('probe:p261cmdt'),
  // PHASE 248. The block that got the pane: ONE launch on a scratch profile, a
  // scratch HOME and its own socket, over a one-document project it writes
  // itself. It drags the editor's divider to four pane widths and reads the
  // prose column, the table's box, every column's visible fraction, the code
  // fence's box and whether the DOCUMENT scrolls sideways off the live DOM,
  // sweeps the pane to find where the box stops growing, injects two
  // measurement-only ablations removed in a `finally`, and reads the same
  // rectangles on paper. No agent, no token, no keychain, no request; `-L
  // gmux` touched only by a read-only session count before and after.
  electron('probe:p248'),
  // PHASE 252. The box fits its content: ONE launch on a scratch profile, a
  // scratch HOME and its own socket, over a one-document project it writes
  // itself carrying the operator's five screenshot shapes plus the two the
  // width classes need. It reads every block's used width against the clamp
  // (content between the column and the cap) and its centre against the prose
  // column's axis at three panes, on both bases and at zoom stops above and
  // below 1, injects the PARENT'S rule as a measurement-only stylesheet
  // removed in a `finally` to prove the defect comes back and the good tables
  // are unmoved byte for byte, ablates the centring the same way, measures
  // the losing grid candidate, and proves the translated box still scrolls,
  // hit-tests and takes a caret. No agent, no token, no keychain, no request;
  // `-L gmux` touched only by a read-only session count before and after.
  electron('probe:p252'),
  // PHASE 254. The large-file open path's app run: ONE launch on a scratch
  // profile, a scratch HOME and its own socket over a repository it builds
  // from research 116's SYNTHESIZED twins (sizes and line shapes only — no
  // byte of the operator's files). It single-clicks the 2.56 MB untracked
  // twin and reads click-to-first-paint and click-to-interactive off an
  // in-page rAF + longtask recorder (Monaco under the budget, the rendered
  // preview deferred to the chip with its one-clause title), proves a small
  // .md still opens rendered and the 3.26 MB tracked twin still opens as the
  // fast diff, then clicks Preview on the chip and proves the deferred render
  // still happens, publishing its cost. RED AT THE PARENT: the same click
  // there renders the whole document at ~5.5 s with no first paint until the
  // end. No agent, no token, no keychain; `-L gmux` touched only by a
  // read-only session count before and after. --self-test proves the grader
  // and the twin synthesizer and launches nothing.
  electron('probe:p254'),
  // PHASE 255. The preview paints fast: ONE launch on a scratch profile, a
  // scratch HOME and its own socket, over a scratch git repository holding the
  // research 116 twins, this checkout's own docs/BACKLOG.md and two table-first
  // files. It clicks Preview on the mode chip and reads first paint, the worst
  // long task, a PageDown's delay mid-stream and the settled page's element
  // count, heading ids, text digest, scrollHeight, bottom, last heading and a
  // backwards find, graded against the committed parent readings. No agent, no
  // token, no keychain; `-L gmux` only counted before and after. --self-test
  // proves the grader and launches nothing.
  electron('probe:p255'),
  electron('probe:p250'),
  // PHASE 236. The redline chip's app run, written by the VERIFIER: ONE launch
  // on a scratch profile, a scratch HOME and its own socket over a repository
  // it builds itself. It takes the document's height and every change's
  // getClientRects()[0] with no chip and with one, which must be identical to
  // the pixel, and takes them a third time with a real IN-FLOW copy spliced in,
  // which must move, so the ruler is proved able to see the shape research 83
  // refused. It then drives the chip's Rewind and Undo and reads the file FROM
  // DISK, drags the divider to a 380px pane and proves the chip sits on the
  // change's first fragment, copies the document to the real pasteboard and
  // proves no glyph of the chip is in it, and reads the Edit menu out of main.
  // Outside writes are a synchronous /bin/sh. No agent, no token, no keychain;
  // `-L gmux` touched only by a read-only session count before and after, and
  // the person's own pasteboard saved and put back in a finally.
  electron('probe:p236'),
  electron('probe:p185'),
  electron('probe:p194'),
  // PHASE 237. Typing in the redline, driven in the real app with real key
  // events through CDP `Input.dispatchKeyEvent` and `Input.imeSetComposition`,
  // never `execCommand`, which research 83 records fires no `beforeinput` in
  // Chromium. One launch on a scratch profile with a scratch HOME and its own
  // git repository: it types a word and reads it back as an insertion with the
  // baseline projection and the generation unmoved, presses Enter and reads no
  // div and no br, saves and reads the FILE off disk, commits a Japanese
  // composition into the insertion, takes the typing back with ⌘Z, rewinds a
  // change with ⌥⌫ and puts it back with ⌥⇧⌫, and reads the one line that
  // names both undos. It creates no session, spawns no agent, spends no token
  // and opens no keychain, and touches `-L gmux` in one place only, a read
  // only session count taken before and after.
  electron('probe:p237'),
  // THE PRESS THAT MOVES ON, 2026-09-16. PR 28's author's three asks: ⌥↩ on
  // a change should forward to the next one, ⌥⌫ should do the same, and both
  // arrows should loop at the ends instead of stopping. ONE launch on a
  // scratch profile, a scratch HOME and its own socket over a repository it
  // builds itself, with eight changes written by a synchronous /bin/sh. It
  // presses ⌥↓ once, walks both ends to prove the loop, then drives each verb
  // and reads the live DOM after it: the picture loses the change that was
  // pressed, the change that FOLLOWED it becomes current with the keyboard on
  // it, a SECOND ⌥↩ with no ⌥↓ accepts the next one, the arrows still loop
  // after a press, and the file's digest separates the verbs — an accept
  // moves no byte and a rewind writes. Its arms are graded the other way
  // round at the build PR 28's author reported, which is why
  // `ACCEPT_ADVANCE_PARENT=1` must report the defect instead of the feature.
  // PHASE 282 added five arms in the same launch, each over changes it writes
  // itself: O, an outside write above the current change on disk the moment
  // before ⌥⌫, and the move lands on the change that followed; L, ⌥⌫ on the
  // only change keeps the keyboard in the view and ⌥⇧⌫ brings it back; C, ⌥⌫
  // and ⌥↩ back to back draw nothing backwards and a refused accept says the
  // one-press sentence; R, a held ⌥⌫ rewinds one change; T, a word and Enter
  // at 30 ms a key then ⌘S leaves exactly that on disk. They are graded the
  // other way round at PR 28's head (`ACCEPT_ADVANCE_PARENT=282`).
  // No agent, no token, no keychain; the -L gmux sessions of the machine that
  // runs it counted before and after rather than touched.
  // `node build/probe-redline-move-on.mjs --self-test` proves the graders and
  // the arms' own fixture texts on thirty-seven fixtures and launches nothing.
  electron('probe:redlinemoveon'),
  // PHASE 238's MEASURE STEP. It answers one question with a number: how many
  // ordinary acts it takes to lose a baseline that only memory holds, which is
  // the shape research 83 B.3 gives an accept. ONE launch on a scratch profile
  // with a scratch HOME and its own socket, over a repository it builds itself
  // holding an UNTRACKED prose file, whose baseline is seeded at the first read
  // and lives nowhere else. It drives a single Explorer click, the same click
  // with the tab pinned, files opened for keeps past the ten tab cap, a tab
  // close and a window reload, and reads the change count, the sentence on the
  // face and the toasts off the DOM after each; a CONTROL arm under the cap
  // must SURVIVE, so a detector that only ever says "died" cannot read as a
  // finding. Outside writes are a synchronous /bin/sh. It creates no session,
  // spawns no agent, spends no token and opens no keychain, and touches
  // `-L gmux` in one place only, a read only session count before and after.
  electron('probe:p238'),
  // PHASE 238's FIX ROUND. The app run behind the one defect this phase put
  // into a neighbouring feature: after an accept, the undo of a rewind can
  // only refuse, and the face went on promising it. One launch on a scratch
  // profile with a scratch HOME opens a committed prose file in Redline,
  // rewinds a change through the real chord and reads the file FROM DISK,
  // accepts a DIFFERENT change and reads the digest unmoved, reads the undo
  // sentence and the chip's Undo button gone, presses ⌥⇧⌫ anyway and reads
  // the refusal sentence with the file still where the rewind left it — with
  // a CONTROL rewind and undo, no accept between, that must WRITE and come
  // back byte for byte, so a reading that refused whatever happened could not
  // pass. It also measures where the keyboard lands on the first two ⌥↓ and
  // reports it. Outside writes are a synchronous /bin/sh. It creates no
  // session, spawns no agent, spends no token and opens no keychain, and
  // touches `-L gmux` in one place only, a read only session count before and
  // after. `--self-test` proves its grader on ten fixtures and launches
  // nothing.
  electron('probe:p238u'),
  // PHASE 243. THE DURABLE BASELINE, and the only way to show a marking
  // outlives the tab is to end the app and start it again. TWO launches, one
  // after the other and never at once, on ONE scratch profile with a scratch
  // HOME: the first opens a committed prose file in Redline, has a
  // synchronous /bin/sh rewrite it from outside, accepts two changes through
  // the real chords with the file's digest unmoved across both, and reads the
  // store's own record naming the accept. The second reads the same file back
  // through the FOUR ACTS Phase 238's measure step used — the quit, a window
  // reload, the tab closed and opened, and eleven files opened for keeps past
  // MAX_TABS — and then attacks it by COMMITTING the file underneath, which
  // the stored baseline must be refused for rather than offered as a
  // narrowing across the commit. It creates no session, spawns no agent,
  // spends no token and opens no keychain, every byte it writes is under
  // GMUX_HARNESS_DIR, and it touches `-L gmux` in one place only, a read only
  // session count before and after. `--self-test` proves its grader on eleven
  // fixtures and launches nothing.
  // PHASE 251. The room and the wash, read off the running app at three pane
  // widths on BOTH bases (research 114 §8). It is the other half of
  // conformance:redline rules 33 to 36: that gate reads the stylesheet, and a
  // stylesheet reading cannot see a face substitution, so the ONE guard on the
  // long side of the wash — where two vertically adjacent washes would overlap
  // and paint ink over the neighbouring line — is this probe's painted-height
  // row and nothing else. It also counts the positioned boxes the current
  // change draws OVER EVERY CHANGE rather than over whichever one happens to
  // be current, which is the row the design's own first version got wrong. One
  // Electron on a scratch profile with a scratch HOME and its own tmux socket,
  // ended in a finally; it creates no session, spawns no agent, spends no
  // token and opens no keychain, every byte it writes is under
  // GMUX_HARNESS_DIR, and it touches `-L gmux` in one place only, a read only
  // session count before and after. `--self-test` proves its graders on 23
  // fixtures and launches nothing; `--compare` prints the parent commit's
  // readings beside HEAD's and launches nothing either.
  electron('probe:p249'),
  electron('probe:p243'),
  // Phase 257. The corpus run: shallow read-only clones under the harness
  // directory, the reference driver in process, then ONE Electron on a
  // scratch profile whose arch.db is read back and held against it.
  electron('probe:p257'),
  electron('probe:p258'),
  // Phase 259. THE ONE CHECK IN THIS REPOSITORY THAT SPENDS A TOKEN, and only
  // in its live mode, which is the integrator's. It drives the SHIPPED
  // arch:enrich channel through one Electron on a scratch profile with a
  // scratch HOME, over a scratch clone of this checkout, under the operator's
  // narrow lift of 2026-09-12. `--dry-run` is what a builder and a verifier
  // run: it drives the same chain and reads the refusal back, spawning no
  // agent and spending nothing. `--self-test` launches nothing at all.
  electron('measure:semantic'),
  // Phase 274's measurement and its ATTACK, not in the commit battery for the
  // same reason conformance:watcher:cap is not. It creates and attaches a
  // case-sensitive APFS image with hdiutil (no sudo), prints the §8 table's two
  // columns side by side with the per-volume timings, and then attacks this
  // phase's own central ruling from both directions: it tries to make
  // sameFolder answer 'same' for two genuinely different folders and
  // 'different' for one folder reached through a symlink chain, a firmlink,
  // /tmp, an NFD spelling and a '..' climb. It demonstrates that macOS refuses
  // to hard link a DIRECTORY rather than claiming it. The image is detached and
  // the .dmg deleted in a finally. No Electron, no agent, no token.
  adapter(
    'measure:p274-volumes',
    'macOS hdiutil, to create and attach a case-sensitive APFS disk image with no sudo, detached and deleted in a finally',
    'never skips; on a host with no hdiutil it reports the missing column as a finding'
  ),
  // PHASE 300's stage split, DEMOTED in the fix round from the deciding
  // instrument to a measurement. It runs the SHIPPING reader through
  // `conformance:overview --real --stages` over codex records it SYNTHESISES
  // from the committed fixture, times the scan, the decide and the parse, arms
  // `perf_hooks.monitorEventLoopDelay` beside its own wall clock, and deletes
  // every generated byte in a `finally`. It takes those stages UNDER ELECTRON'S
  // OWN NODE — `ELECTRON_RUN_AS_NODE=1` on the electron dist's binary, no
  // window, no renderer, no profile — and prints `process.versions.v8`, because
  // the first build took them under node 22 and the engine main runs answered
  // the same read in the opposite direction; `P300_SPLIT_ENGINE=node` is the
  // comparison. It is an adapter and not `pure` for that one reason. It reads
  // nothing of the person's: every number the entry states about his 11.76 GB
  // store was measured for the entry and is not re-measurable. About 3 s at
  // p50 and p99; P300_SIZES adds the 200 MiB and 960 MiB records.
  adapter(
    'measure:p300-split',
    'node, the repository install, and the electron dist under node_modules run as a node with ELECTRON_RUN_AS_NODE=1 (no app, no window, no profile). It writes up to about 1.2 GB of synthesised records under out/p300-split/ and removes them in a finally',
    'never skips; it decides nothing and fails only on a read that failed or two instruments more than a frame apart'
  ),
  // PHASE 347.1's measurement (build/p3471/SPEC.md §7): THE PER-CELL
  // COMPARISON that proves the governing rule, that a path joined over rows
  // never takes a cell from a link that opens today. Three deterministic
  // corpora (a list corpus from the committed path list under twelve gutters,
  // a prose corpus under three wraps and fourteen widths, and the committed
  // question and reply captures), each pinned by count and sha256 and
  // generated by build/p3471/generate.mts; every row hovered on the SHIPPING
  // PathLinkProvider of the parent and of HEAD, staged by build/p3471/stage.mjs
  // with the bridge and the store stubbed, under the shipping files-only door
  // and an existence door, and xterm 6.0.0's own removal of overlapping links
  // applied. A cell the parent opened and HEAD opens differently or not at
  // all is a regression and must read 0 on every line. His ruled round added
  // seven corpora, the paths printed in another folder and every corpus drawn
  // again with cells past the pane's width, where a join that opens a file
  // only because of cells nobody sees is a wrong-file open and must read 0
  // too. His absolute-only round ("Join absolute paths only") added two
  // corpora broken NARROWER than the pane, prose-margin and listing, a twin
  // regime holding this repository's tree under the project and under the
  // other folder, a count of joins that open a path the screen did not print,
  // and a door-free report of every join that is a piece of a printed path;
  // its fix round a thirteenth, prose-cutters, the breakers the attack lens
  // cut with (Python's and Rust's textwrap, a breaker that breaks before `/`,
  // Ink with an emoji), for thirteen in all (about 6 to 11 minutes at a
  // parent: 643.6 s on 2026-10-15 at load averages of 20 to 260, 1,348 s at
  // 300 to 1,000; the twelve took 361 s at a load average near 5). No Electron, no tmux, no ssh, no agent, nothing
  // read under his home; `--self-test`, `--plant`, `--plant-j9`, `--plant-abs`
  // and `--plant-j11` prove the instrument can fail.
  adapter(
    'measure:p3471',
    'node, the repository install and its pinned tsx, and git read only (git show <rev>:<path> for the two provider files of the parent); a staging directory under the system temporary directory removed in a finally',
    'never skips; with no --parent it refuses with a sentence, exit 2'
  ),
  // PHASE 259 FIX ROUND. The APP RUN the phase shipped without. One Electron
  // on a scratch profile with a scratch HOME, over a repository it builds
  // itself, drives the deterministic pass, the `arch:enrich` channel under a
  // part scope and under the journeys scope, and reads the two new views off
  // the LIVE DOM: the numbered steps, the chips and their grades, the rate
  // beside its floor, the gates worksheet, and a claim made STALE by an edit
  // from outside. It spends NOTHING: GMUX_FOLD_BIN points the fold at a stub
  // that answers out of the prompt it was handed, so the citations are real
  // lines of that repository and the grader really grades them. `--self-test`
  // launches nothing.
  electron('probe:p259'),
  // PHASE 269. The shell variables an agent needs. One Electron on a scratch
  // profile with a scratch HOME and a scratch ZDOTDIR drives four arms — the
  // value reaches a real pane, nothing is written down, a rotated value is
  // picked up by the next session with no restart, and the env-unresolved
  // notice fires — then a SECOND Electron, after the first has fully exited,
  // runs the attack: a passthrough name written straight into settings.json is
  // refused on read while the one Tortie wrote survives. It launches a
  // stand-in executable rather than any agent, so no token is spent, and it
  // touches `-L gmux` in one place only, a read only session count.
  electron('probe:p269'),
  // PHASE 198. The File history section over a REAL repository, a copy of a
  // Tortie checkout named with --project, never the one the probe runs from.
  // One launch on a scratch profile right clicks the fixture's row in the
  // Explorer, has main answer the row's own menu with History, reads the 31
  // rows and the rename boundary off the DOM against git's own --follow walk,
  // clicks the boundary and reads back a two sided diff from the editor store,
  // then walks the journey to the last tab closed. It creates no session,
  // spawns no agent and spends no token, and touches `-L gmux` in one place
  // only, a read only session count taken before and after.
  electron('probe:p198'),
  // Phase 197: the third nits round's one app run over its rendered items.
  electron('probe:p197'),
  // PHASE 199. One launch on a scratch profile over a COPY of a Tortie
  // checkout named in P199_PROJECT, which types into the History section's
  // search field one character at a time, reads each keystroke's walk time
  // off the store, holds every row set against git's own answer composed
  // with the probe's own argv, expands a row, opens a file, loads more,
  // runs the changes button, types a burst and a race, and presses Escape.
  // Spawns no agent and spends no token, and touches `-L gmux` in one place
  // only, a read only session count taken before and after.
  electron('probe:p199'),
  // PHASE 190. Does the inline control say what it can tell apart? One launch
  // on a scratch profile opens five diffs it wrote itself, being the
  // operator's own pure deletion, a replacement in the shape of his prose
  // commit, both in one file, a pure addition, and a hostile hundred pair
  // diff, clicks all four modes on each and reads the spans, a hash of the
  // rendered markup, and the line beside the control, so sameness is a byte
  // claim and the line is read off the DOM rather than the code. It reads the
  // comparison's cost in the running app over the large diff. It creates no
  // session, spawns no agent and spends no token, and touches `-L gmux` in
  // one place only, a read only session count taken before and after.
  electron('probe:p190'),
  // PHASE 182. The status line tap, with the REAL claude in the loop. It
  // writes Tortie's own generated managed script and settings file into a
  // scratch directory, binds a loopback server on an ephemeral port, launches
  // claude in a tmux pane on a scratch socket stamped the way paneEnvFor
  // stamps one, spends ONE short turn, and reads the post that arrives. Then
  // it feeds that body through the real usage service, whose transport and
  // credential reader both THROW, so a number on the meter can only be the
  // tap's. It reads no credential, prints no usage value, touches nothing
  // under ~/.claude and launches no Electron. NOT in the commit battery,
  // because it spends a real turn.
  {
    name: 'probe:p182',
    type: 'tmux harness',
    needs: 'the real claude binary on PATH and a logged in Claude subscription, plus a scratch tmux socket and a scratch directory of its own; it spends ONE real turn and reads no credential',
    skip: 'never skips; the scratch tmux server and the scratch directory are ended in a finally block'
  },
  // PHASE 64. The multi line paste matrix. It is an Electron harness like the
  // rows around it, and two things about it are unlike them and are stated
  // here rather than discovered. It SPAWNS THE REAL AGENT BINARIES on this
  // machine, one session at a time, so it needs whatever those binaries need,
  // which for several of them is a credential the operator has already signed
  // in with. And it NEVER SKIPS A ROW: an agent that is not on PATH produces a
  // row saying so, because a quietly missing row would make the denominator a
  // fiction, which is the charter's own instruction.
  electron(
    'probe:p64',
    NEEDS.electron +
      ', plus the real agent CLIs installed on this machine and whatever ' +
      'credential each already holds; it spawns them, and it never moves, ' +
      'installs or removes one',
    'never skips, and no ROW skips either: an agent that is not installed is ' +
      'a row that says so. The Electron and the scratch tmux server are ended ' +
      'in a finally block, and every session it made is killed in one too'
  ),
  // PHASE 64's FIX ROUND. The app run the phase owed. It opens ONE window,
  // writes a small repository of its own and drives the level 2 module view
  // over it through the real `arch:modules` channel, then presses the real
  // picker chord with the native menu bridge wrapped so the rows it would have
  // drawn are readable. It creates no session and spawns no agent.
  // PHASE 174.1. The Custom font field in Settings then Appearance. One launch
  // on a scratch profile whose settings.json already picks the Custom face,
  // then the operator's own scenario keystroke by keystroke: the field's box is
  // read after every character, and the note's state crosses from quiet to
  // speaking and back, so the jump is a computed verdict rather than an
  // assertion. It also reads the suggestion list off the DOM and cross checks
  // it against `system_profiler SPFontsDataType`, which is Apple's own font
  // registry and a different route from the Chromium API the product uses. It
  // installs, moves and removes no font, creates no session and spawns no
  // agent. `--app <dir>` points it at another built worktree, which is how the
  // parent commit was measured with the same instrument.
  electron('probe:p1741'),
  // PHASE 197. The Architecture view's own drive, Phase 63's proof item, in a
  // script at last: it had been in no npm script and red at every commit
  // since Phase 158 replaced the seeding prompt its one check was written for.
  electron('probe:p63'),
  electron('probe:p64arch'),
  electron('probe:shellpath'),
  electron('probe:p101shot'),
  electron('probe:p102shot'),
  electron('probe:p103shot'),
  electron('probe:p104shot'),
  electron('probe:p120shot')
];
