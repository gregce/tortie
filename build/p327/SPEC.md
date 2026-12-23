# Phase 327 — a machine whose tmux reports a git build (`next-3.8`) is offered an acceptance the app then refuses — the machines, offer an acceptance only for a version Tortie can accept — SPEC

Written by the spec step on 2026-12-22 in `/private/var/tmp/tortie-wt/wt-p327`, a detached worktree at origin/main
`5551e4e9` (0.126.0 published). **`git diff 5551e4e9` in the worktree must be exactly Phase 327's delta**, this file
included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p327-parent` (`5551e4e9`, the same code as the base), built by the
main session (`scratch/p327/main/build-wt-p327-parent.log` ended `exit 0` before this step read it). Nobody edits or
installs anything in the parent. Phase 291 (the keyboard) runs beside this phase in its own worktree; nothing here
touches its files.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 327" whole (written
2026-09-23 at `e371324b`; every line number, condition number and floor in it is OLD, and §1 below says where the tree
moved). Research 131 (`docs/research/131-tmux-on-linux.md`) §4.3 (each gate compares the whole version string the server
reports, byte for byte, against measured rows only; the control gate takes no acceptance), §7 (`next-3.8`: "No row is
possible; the acceptance dead end is its own entry") and §9 item 4 (this defect). His standing rulings: **no regression
against today** (a scenario worse than the parent is a defect: fix it or drop the part, and name which); a phone is
answered as before (`gate:onlyadd` green, no phone byte moves); just enough words; no tmux vocabulary on screen; native
menus only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(machines): offer an acceptance only for a version Tortie can accept` (the entry's) |
| First body line | `Phase 327: the version sheet is offered only when the acceptance door will take it` (the entry's) |
| Semver | **Patch. One item under `## Unreleased`** (CHANGELOG.md has no `## Unreleased` at `5551e4e9`: the integrator adds the heading above `## 0.126.0 (2026-12-11)` with a `### Fixed` under it), §11.4. No commit link in the phase commit; the follow-up docs commit adds it |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `code` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2.** Every Tier 3 question answers no (§1.3): it spawns nothing new, holds no credential, sends no word anywhere, and the arm it redirects falls through to a gate that can only refuse. It is visible (a sheet and a button stop being drawn), so Tier 2: the gates, ONE app run per build (`probe:p327`), and **two independent methods**: **(1) a re-derived string table** — the verifier writes its OWN list of strings the parser can return (not §6's, not condition 150's) and asks of each one whether the SHIPPING `prepareMachine` offers a sheet and whether the SHIPPING `machines:acceptVersion` handler takes it, at HEAD and at the parent, through a harness of its own in the shape of §2's; and **(2) the parent measured** — `probe:p327` runs the parent first (`P327_PARENT_CHECKOUT`), which must show the dead end, then HEAD, which must not, every version the door takes offered at both builds with the same words, lines and hash |
| Menus | **None moves, none is added.** No native menu row reaches the acceptance sheet; the row's ⋯ menu (`machine-menu.ts`: Prepare, Test, What it runs, Withdraw, Remove) and its rows' labels and sublabels are untouched. No surface is added, renamed or removed (CLAUDE.md's menu rule met by naming that) |
| Contract | **Does not move.** No channel, event, key, env name or smoke mode is added. `machineVersionAcceptable` is a function in `src/shared/machines.ts`, and `acceptSheetFor` a function in `src/main/machines/confirm.ts`; one comment in `src/shared/ipc/machines/rows.ts` gains a clause. `gate:contract` byte for byte (if the rows.ts comment moved the inventory, the integrator drops that comment edit, D9) |
| `HELPER_USER_FLOOR` | **201 → 202** (`build/assert-electron-teardown.mjs:777`): `build/p327/probe-p327.mjs` reaches `build/electron-run.mjs` |
| conformance:machines | **Condition 150**, the next free number (the last at `5551e4e9` is 149, `build/conformance-machines.mjs:15594`), D6 |
| CHANGELOG | One Fixed item (§11.4), written by the integrator |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout (`/Users/gdc/gmux`) and `/Users/gdc/runstory`
read only; no `npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps`
runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`,
`SB_ENV="TMPDIR=<scratch>/tmp/"`); the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`,
`SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset and `NPM_CONFIG_UPDATE_NOTIFIER=false`. Never Electron, a smoke
or a probe under `sandbox-exec`. Every Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a
lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p327-<role>`, released in a trap or `finally`). `uptime` before
each heavy command, waiting while the 1-minute load is above 150; `df -h /System/Volumes/Data` before a build or a probe,
stopping under 8 GB. `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run. **No real agent, no
token, no real machine**: the far machine is `build/with-scratch-machine.mjs`'s loopback machine with
`SCRATCH_MACHINE_QUIET_SHELL=1`, `SCRATCH_MACHINE_SCRATCH_HOME=1` and `SCRATCH_MACHINE_NO_OWN_KEYS=1`, its tmux the
stand-in of §8.2; never his Mac Pro, never ssh to his machines, never his `~/.ssh`. `-L gmux` only in
`build/electron-run.mjs`'s census. Every process started is ended by pid in a `finally`, its command line read again by
`ps -p <pid> -o command=` right before the signal; scratch tmux servers ended through `build/scratch-tmux.mjs`'s
`endScratchServer` or by pid. No native menu or panel opens on his screen (`Menu.prototype.popup` replaced by a counter
and `ui:popupMenu` answered through main's inspector); no window takes his keyboard. The repository is public: "he", no
names, no host name of his machines. smoke, smoke:t1, smoke:t3 and packaging are the main session's.

## 1. Where the tree moved since the entry was written (read at `5551e4e9`)

1. **The mismatch arm already sits AFTER the gate** (Phase 324's ruled round): it runs only when
   `gate.kind === 'unmeasured' && accepted !== null && decideRemoteVersionGate(accepted).kind !== 'measured'`
   (`src/main/machines/prepare.ts:560-583`). So the entry's "mirror-image defect" (a stale acceptance refused as not
   measured when the machine now reports a MEASURED version) is already fixed and is not this phase's.
2. **The places, re-read.** `readRemoteTmuxVersion` `prepare.ts:264-279` (server's `display-message -p '#{version}'`
   first, then `readRemoteProgramVersion` `:291-354`, the program's `-V` over the login-shell door). `sheetFor`
   `prepare.ts:508-525` (any `reported !== null` gets a sheet). The gate `:527-531`. The mismatch arm `:560-583`
   (detail hard-coded `MISMATCH + ' ' + OFFER`, `acceptSheet: sheetFor(version)`). The plain arm `:586-608`
   (`acceptOffered: sheet !== null`). `ensureRemoteServer` `:657`, the first thing that starts anything.
   `MACHINE_VERSION_PATTERN = '^[0-9][A-Za-z0-9.+-]{0,31}$'` `src/shared/machines.ts:106`, its false comment `:97-105`.
   The door `src/main/machines/ipc.ts:894-939`, its version test `:914`, its refusal `:915-920`. The schema's load rule
   `src/main/machines/schema.ts:75` (`VERSION_RE`) and `versionField` `:199-217` (comment `:199-206` false the same way).
   `parseTmuxVersion` `src/main/tmux/version.ts:612-619`; `decideRemoteVersionGate` `:531-543`.
   `composeUnmeasuredDetail` `src/main/machines/errors.ts:824-852`; `MACHINE_VERSION_ACCEPT_MISMATCH` `:537-540`;
   `MACHINE_VERSION_ACCEPT_OFFER` `:557-565`. The renderer: `AcceptVersionSheet` `src/renderer/settings/MachineRow.tsx:149-178`
   (null when main sends no sheet), drawn in the row's prepare panel `:620-636` and in Add a machine
   (`AddMachine.tsx:363`); the store's `acceptVersion` `src/renderer/settings/machines-store.ts:1290-1319` keeps
   `prepared[id]` on a refusal, so the sheet and the button stay.
3. **There are now FOUR whole-string tests of the pattern, not two.** Beside the door (`ipc.ts:914`) and the schema
   (`schema.ts:75`), Phase 340 added the Add's door `acceptedVersionOfAdd` (`ipc.ts:572-596`, the test at `:581`) and the
   check's reading `checkVersionOf` (`src/main/machines/connection-test.ts:757-770`, the test at `:763`). So **Add a
   machine already agrees with its own door**: a check that reads `next-3.9` answers `versionKind: 'unreadable'`, which
   draws no acceptance and no Add (build/p340/SPEC.md D8). Only Prepare's offer disagrees with its door. Condition 130
   (`build/conformance-machines.mjs:14075`) and `ablation:p340` (`build/p340/ablation.mjs:219`) anchor on the Add's
   literal `new RegExp(MACHINE_VERSION_PATTERN).test(version)` text, which is one reason this phase leaves the Add's two
   sites as they are (D1).
4. **Numbers.** `HELPER_USER_FLOOR` is 201 (`build/assert-electron-teardown.mjs:777`). The last machines condition is 149.
   The measured list is 3.2a, 3.3a, 3.4, 3.5a, 3.6, 3.6a, 3.6b, 3.7b and 3.7c, every one passing the pattern.
5. **The row's chip.** A last sign-in of class `version-unmeasured` draws the chip `New version` with the next step
   `Review…` (`src/renderer/settings/machine-status.ts:179-181`), whose press runs Prepare again (`MachineRow.tsx:433-437`)
   and whose hover is main's headline plus detail (`signInSentence`, `:89-92`). The parent draws exactly that, with no
   sheet, for a machine whose program names no version at all; after this phase a git build draws the same shape (§3.1).

### 1.3 The Tier 3 questions, answered

Can it lose or corrupt his work? No: the edit is confined to Prepare's two refusal arms, which run after the version read
and before `ensureRemoteServer`. The redirected path (a mismatch whose version an acceptance cannot hold) falls through
to the plain arm, which refuses: such a version cannot be `measured` (every measured row passes the pattern, condition
150 (b)) and cannot be `accepted` (a stored acceptance always passes the pattern, because the schema drops a row whose
value does not, `schema.ts:207-215`, so it can never be byte-equal to a version that fails it). Does it claim to work
across every machine? No: the claim is over strings, a table in the gate. Did he report it? No (research 131's
investigator B). Does it spawn, hold credentials or send his words? No. Invisible? No.

## 2. What the spec step ran, at the parent (run, not read)

**The harness.** `/private/var/tmp/tortie-wt/scratch/p327/spec/harness.mts` (sha256 `ca0e1c8ff74961e7…`) with four
stand-ins beside it: `fake-electron.cjs` (`c946a3bad295033e…`, a marker seal and a scratch userData, as
`ipc.test.ts:61-75` mocks Electron), `fake-exec.cjs` (`9fa31f22b2be9071…`, the exec plane: `display-message -p '#{version}'`
and `<path> -V` answer the case, every other call is refused), `fake-pty.cjs` (`a814587c3b10a92e…`, spawns nothing) and
`fake-log.cjs` (`6d94b15374801c83…`, the log in memory). They are swapped in by a `module.registerHooks` resolve hook,
and nothing else is: the confirm gate is the REAL one, satisfied by a real `confirmMachine` over the marker seal; the
store, `describeMachine`, the version gate, the copy, `prepareMachine` and `registerMachinesIpc`'s handler are the
parent's own. Each case writes the row (`remoteTmuxPath: /usr/bin/tmux`, with or without `acceptedTmuxVersion`), loads
it, confirms it, sets the two answers, calls `prepareMachine`, then (a) presses the sheet Prepare drew through the
`machines:acceptVersion` handler exactly as the store does, and (b) asks the door with an honest hash over the version
Prepare read. Command (under the history block, cwd the parent): `node node_modules/tsx/dist/cli.mjs --tsconfig
tsconfig.node.json …/spec/harness.mts`, **exit 0, 0.78 s real (load 24.4)**; a second run read byte-identical output
(`parent.json` and `parent2.json`, sha256 `9227a7684de03bc4…` both). Two earlier runs failed in the harness itself
(electron-log needing the real Electron, then a missing config folder) and were fixed in the harness; their leftover
userData folders are removed at the end of this step.

**Readings** (`scratch/p327/spec/parent.json`):

| Case | Read as | Class | Sheet offered | Offer sentence | Mismatch sentence | Sheet pressed | Door asked | Dead end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| server answers bare `next-3.9`, `-V` answers `tmux next-3.9` | `next-3.9` (program) | version-unmeasured | **yes** | **yes** | no | refused "not a version Tortie can read" | refuses | **YES** |
| no server, `-V` answers `tmux next-3.8` | `next-3.8` | version-unmeasured | **yes** | **yes** | no | refused | refuses | **YES** |
| server answers a 33-character digit-led version | the same 33 | version-unmeasured | **yes** | **yes** | no | refused | refuses | **YES** |
| no server, `-V` answers `tmux` + that 33 | the same 33 | version-unmeasured | **yes** | **yes** | no | refused | refuses | **YES** |
| no server, `-V` answers `tmux` + a 32-character digit-led version | the same 32 | version-unmeasured | yes | yes | no | written | takes | no |
| no server, `-V` answers `tmux 3.8-rc` | `3.8-rc` | version-unmeasured | yes | yes | no | written | takes | no |
| server answers `3.7c` (measured) | `3.7c` | unknown (the stand-in refused the set-up) | no | no | no | — | takes | no (see §12 item 4) |
| `next-3.9`, acceptance `0.0-p327-made-up` stored | `next-3.9` | version-unmeasured | **yes** | **yes** | **yes** | refused | refuses | **YES** |
| the 33, acceptance `0.0-p327-made-up` stored | the 33 | version-unmeasured | **yes** | **yes** | **yes** | refused | refuses | **YES** |
| `3.8-rc`, acceptance `0.0-p327-made-up` stored | `3.8-rc` | version-unmeasured | yes | yes | yes | written | takes | no |
| `3.8-rc`, acceptance `3.8-rc` stored | `3.8-rc` | unknown (gate `accepted`, set-up refused) | no | no | no | — | takes | no |

The refusal every dead end met, byte for byte: `Tortie did not accept that value for p327-m, because it is not a version
Tortie can read. A version looks like 3.7c. Nothing was written and nothing was started.` The parent's `next-3.9`
detail is the plain refusal (`The copy at /usr/bin/tmux on this machine reports version next-3.9. Tortie has measured
3.2a, 3.3a, 3.4, 3.5a, 3.6, 3.6a, 3.6b, 3.7b and 3.7c. … Update the program on that machine to a version Tortie has
measured, then prepare it again.`) followed by ` ` and `MACHINE_VERSION_ACCEPT_OFFER`. The mismatch rows' detail is
`MACHINE_VERSION_ACCEPT_MISMATCH` (ending "Accept the version it runs now, or update the program on that machine.") then
` ` and the offer. What reached the machine on every refusal row: the version reads alone (`display-message -p
#{version}`, then `/usr/bin/tmux -V` where the first did not parse), so the dead end starts nothing at the parent either.

**So there are six dead ends in the table, of both kinds** (a token that is not digit-led, and a digit-led version of 33
characters), in both arms. Every disagreement is a string the parser returns that the pattern refuses.

## 3. The decisions

**D1. One predicate, one home (the brief's (1)).** `src/shared/machines.ts` gains, directly after
`MACHINE_VERSION_PATTERN` (`:106`):

```ts
/** True when an acceptance can hold this version: the whole string matches MACHINE_VERSION_PATTERN. */
export function machineVersionAcceptable(version: string): boolean {
  return new RegExp(MACHINE_VERSION_PATTERN).test(version);
}
```

The body is exactly the door's present expression, so the door takes exactly what it takes today, a non-string a caller
hands it included (`test` coerces, as it does now). The pattern constant does not change. Its comment (`:97-105`) is
corrected: the pattern is NARROWER than what `parseTmuxVersion` returns (its `-V` arm returns any token, such as
`next-3.9`, and its bare arm any length), and the offer and the accept door both ask `machineVersionAcceptable`. **Asked
by**: the offer (`acceptSheetFor`, D2) and the accept door (`ipc.ts:914`, D4). **Not moved**: the schema's
`VERSION_RE` (`schema.ts:75`, the load rule that drops a row whole), the Add's door (`ipc.ts:581`) and the check's
reading (`connection-test.ts:763`) keep their literal `new RegExp(MACHINE_VERSION_PATTERN)`: they already agree with
the predicate (same constant, whole-string test), condition 130 and `ablation:p340` anchor on the Add's text, and the
schema's code is the load path this phase promised not to touch. Condition 150 (b) holds all three to the constant and
to exactly those three places (D6), so a fourth spelling is red. *From:* the entry's mechanism item 1; §1 item 3. *Red
without it:* §6 row P327-1 and condition 150 (b).

**D2. One composer of an acceptance sheet, and it asks the predicate (the brief's (1) and (2)).**
`src/main/machines/confirm.ts` gains, beside `describeMachine` (`:427`):

```ts
export function acceptSheetFor(
  machineId: string,
  fields: MachineExecutionFields,
  reported: string | null
): MachineConfirmSheet | null
```

It returns null when `reported` is null or `machineVersionAcceptable(reported)` is false; otherwise exactly the four
fields `prepare.ts:512-524` composes today (`hash`, `lines` copied, `warning`, `writeHonesty`) from
`describeMachine(machineId, { ...fields, acceptedTmuxVersion: reported })`, so every sheet still offered has today's
hash and lines byte for byte. It lives in `confirm.ts` and not in `prepare.ts` because
`build/machines-conformance-probe.mts` already loads `confirm.ts` (`:62-71`) and can DRIVE it, whereas `prepare.ts`
imports Electron's `app` and the exec plane. `prepare.ts`'s `sheetFor` and its comment (`:496-525`) go; both arms call
`acceptSheetFor(input.machineId, input.fields, version)`, and `prepare.ts` no longer imports `describeMachine`. *From:*
the entry's mechanism items 2 and 3. *Red without it:* P327-2, condition 150 (a) and (c).

**D3. Both arms' faces for a version an acceptance cannot hold (the brief's (2)).**
- **The plain arm** (`prepare.ts:586-608`) is unchanged in shape: `const sheet = acceptSheetFor(…, version)` and
  `acceptOffered: sheet !== null`. For `next-3.9` the sheet is null, so `composeUnmeasuredDetail` returns the refusal
  alone: no offer sentence, no sheet, so no button. The headline is unchanged (`Tortie has not measured the program this
  machine runs.`).
- **The mismatch arm's condition** (`:560-564`) gains a fourth conjunct, `&& machineVersionAcceptable(gate.version)`.
  A version an acceptance cannot hold then falls through to the plain arm, which refuses (§1.3), and draws the plain
  refusal: its sentences say what the machine reports, what Tortie has measured, that nothing was changed, and "Update
  the program on that machine to a version Tortie has measured, then prepare it again." No sentence tells him to accept
  what cannot be accepted, and every word is one that exists (`composeUnmeasuredDetail`'s). The arm still runs, with
  today's words and sheet, for every version an acceptance can hold, and still after the gate
  (`prepare.test.ts:189-208` keeps passing).
- **One log line**, never drawn, where the plain arm withholds an offer from a version it read:
  `` `${input.machineId} reports tmux ${version}, which an acceptance cannot hold, so no acceptance was offered` ``, with
  `` ` (the version accepted for it is ${accepted})` `` before the comma when an acceptance is stored, so his log still
  says what the mismatch arm's line said. Written only when `version !== null && sheet === null`.
- **No copy string moves**: `MACHINE_VERSION_ACCEPT_OFFER`, `MACHINE_VERSION_ACCEPT_MISMATCH`,
  `MACHINE_VERSION_ACCEPTED_HONESTY` and the door's refusal are untouched (the "Accept the version it runs now" clause is
  research 131 §9 item 3's entry, and it is now said only of versions that can be accepted).
*From:* the entry's mechanism item 3; the brief's (2). *Red without it:* P327-3 to P327-6, condition 150 (c), probe arms
A and B.

**D4. The door asks the predicate.** `ipc.ts:914`'s `!new RegExp(MACHINE_VERSION_PATTERN).test(input.version)` becomes
`!machineVersionAcceptable(input.version)`; the refusal sentence (`:915-920`) and the order (row, version, hash, write,
agreement) are kept. `MACHINE_VERSION_PATTERN` stays imported in `ipc.ts` for the Add (`:581`). After this phase only a
call no sheet produced can reach that refusal. *Red without it:* condition 150 (c) (the door names the predicate before
`describeMachine(` and `setMachineAcceptedVersion(`, and holds no `new RegExp(`).

**D5. The renderer (the brief's (3)): no code moves.** A refused accept can no longer leave a dead button for this
reason, because main no longer sends a sheet the door refuses: `AcceptVersionSheet` already returns null when
`acceptSheet` is null (`MachineRow.tsx:159-161`), in the row and in Add a machine. The store keeping `prepared[id]` on a
refusal (`machines-store.ts:1314-1316`) stays, because the one refusal left that a sheet can meet, a stale hash, is
answered by "Read it again and confirm what it says now" and is a different defect (§12 item 1). Two comments are
corrected and nothing else: `MachineRow.tsx:146-147` ("Main sends a sheet only for a machine that named a version Tortie
has not measured" gains "and an acceptance can hold") and `machine-status.ts:47` ("`review-version` runs Prepare so
Phase 83's acceptance sheet is drawn" gains "where one can be"). *Red without it:* probe arm A at HEAD (0 buttons, no
`[data-machines-accept]`), which follows from D2 and D3.

**D6. conformance:machines condition 150, "the offer and the door ask one question" (the brief's (4)).** Facts from
`build/machines-conformance-probe.mts`, the check in `build/conformance-machines.mjs` appended after condition 149, with a
line in the header's appended-conditions note. Every failure message begins `150a:` to `150d:`.
- **150a, driven.** The probe builds a table of RAW outputs, each in both shapes where it has one (the program's `-V` line
  `tmux <v>` and the server's bare `<v>`), and feeds each through the SHIPPING `parseTmuxVersion`. The raws: research
  131's thirteen (written out in the probe, since `scratchpad/p322/B/gate-probe.json` did not survive), `3.6`, the
  measured list, `next-3.7`, `next-3.8`, `next-3.9`, `3.8-rc`, `3.7c`, a 31-, 32-, 33- and 64-character digit-led version,
  `0.0-p327-made-up`, `-3.7c`, `TMUX 3.7c` in capitals, a `-V` line ending in `\r`, `tmux 3.7c; rm -rf /`, `tmux
  $(id)`, `tmux 3.7c\ttab`, and condition 45's hostile values (read from the probe's own table, not copied). For every
  raw whose parse is non-null, `acceptSheetFor('p327', FIELDS, parsed) !== null` must equal
  `machineVersionAcceptable(parsed)`, and `machineVersionAcceptable(parsed)` must equal
  `new RegExp(MACHINE_VERSION_PATTERN).test(parsed)` (the predicate is neither wider nor narrower than the schema's
  test); and every offered sheet's `hash` must equal `describeMachine('p327', { ...FIELDS, acceptedTmuxVersion: parsed }).hash`.
  The table must hold at least one row with no offer (`next-3.9`) and one with an offer (`3.8-rc`), or it is red as
  one-sided. The check's reading agrees too: for each `-V` raw, `checkVersionOf` (Phase 340, already loaded by the probe,
  `:92`) over one candidate answers a non-null version exactly when `machineVersionAcceptable` holds, so Add's offer and
  Prepare's ask the same question.
- **150b, the lists and the other spellings.** Every `TESTED_REMOTE_TMUX_VERSIONS` row passes `machineVersionAcceptable`
  (this is what keeps D3's fall-through away from anything that starts). `schema.ts`'s `VERSION_RE` is still built from
  `MACHINE_VERSION_PATTERN`. Across `src/` outside `__tests__`, the `new RegExp(MACHINE_VERSION_PATTERN)` spellings are
  exactly four: the predicate's body in `src/shared/machines.ts`, `schema.ts`'s `VERSION_RE`, `acceptedVersionOfAdd` in
  `ipc.ts` and `checkVersionOf` in `connection-test.ts`, each found inside the function or const named; a fifth, or one
  of those inside the `machines:acceptVersion` handler, is red.
- **150c, the code does not route around it** (comments blanked, read by matching braces). `acceptSheetFor` calls
  `machineVersionAcceptable(` before `describeMachine(`; the `machines:acceptVersion` handler calls
  `machineVersionAcceptable(` before `describeMachine(` and `setMachineAcceptedVersion(`; the condition of the `if`
  whose body names `MACHINE_VERSION_ACCEPT_MISMATCH` names `machineVersionAcceptable(`; every
  `MACHINE_VERSION_ACCEPT_OFFER` in `prepare.ts` outside its import sits inside that `if`'s body; `prepare.ts` names no `describeMachine(`
  and calls `acceptSheetFor(` in both arms; and the plain arm still passes `acceptOffered: sheet !== null`.
- **150d, its own ablations, in-gate.** Each 150c clause is asked again over an IN-MEMORY copy of the shipping text with
  that clause broken (the predicate call taken out of `acceptSheetFor`; out of the door; the fourth conjunct taken out of
  the mismatch condition; a `describeMachine(` composed back in `prepare.ts`; `acceptOffered: true` in the plain arm;
  a fifth `new RegExp(MACHINE_VERSION_PATTERN)` in the door), each must read red on its own clause, beside the unedited
  text as a control that reads green; a copy whose edit did not apply is itself red ("could not ablate"), the 88g-ii
  shape (`conformance-machines.mjs:9939-10010`). 150a's driven clause cannot be ablated in memory (it drives a module),
  so builder `code` and the verifier each ablate it ONCE by hand in a `cp -Rc` clone (the predicate check taken out of
  `acceptSheetFor`): 150a must go red on the `next-3.9` and 33-character rows; the file is restored and compared by
  sha256 in a `finally`, and nothing of it is committed. Two hand ablations do not earn an `ablation:p327` script.
*From:* the entry's mechanism item 6; the brief's (4). *Red without it:* by construction, 150d.

**D7. The probe, `probe:p327` (the brief's (5)), §8.** One Electron per build on the loopback machine, the parent first.

**D8. Nothing else moves.** No change to `parseTmuxVersion`, either version list, the control gate (`decideRemoteControlGate`,
`control-plane.ts`), `MACHINE_VERSION_PATTERN`'s value, the schema's code, the Add's door or the check, any copy string,
the row's chip, next step or menu, `src/preload/**`, `src/main/pocket/**`, the phone (`gate:onlyadd`), or what the door
takes. A machine running a git build still cannot be used, exactly as today. *From:* the entry's "What is NOT"; the
brief's NOT list.

**D9. The comments, and the contract.** Corrected comments only: `src/shared/machines.ts:97-105` (D1),
`schema.ts:199-206` ("closed to the shape `parseTmuxVersion` reads" becomes: closed to the shape an acceptance can hold,
which is narrower than what `parseTmuxVersion` returns; the code at `:75` and `:207-215` untouched), `rows.ts:416-419`
(the `acceptSheet` comment gains "and an acceptance can hold that version"), `prepare.ts`'s arm comments where they say
the mismatch arm is asked for every unmeasured version, `MachineRow.tsx:146-147` and `machine-status.ts:47` (D5). If
`gate:contract` reads the rows.ts comment and moves, the integrator drops that one comment edit; it does not regenerate
the baseline.

## 3.1 No regression against today, scenario by scenario (the parent is `5551e4e9`)

| Scenario | Parent | HEAD | Worse? |
| --- | --- | --- | --- |
| Unmeasured version an acceptance can hold (`3.8-rc`, a made-up `0.0-…`, 32 characters), no acceptance | refusal + offer, sheet, button; press writes | the same words, lines and hash; press writes | no (probe C1, C2) |
| The same with a different acceptance stored | mismatch + offer, sheet, button; press writes | the same | no (probe B-control) |
| Version an acceptance cannot hold (`next-3.8`, `next-3.9`, 33+ characters), no acceptance | refusal + offer, sheet, button; press refused "not a version Tortie can read"; the button stays and refuses again | the refusal alone; no sheet, no button | better (probe A, A8, A33) |
| The same with an acceptance stored | mismatch ("…Accept the version it runs now…") + offer, sheet, button; press refused; button stays | the plain refusal (the version it reports, what Tortie measured, update it); no sheet, no button; the row still draws "Accepts this version …: <accepted>" and Withdraw still takes it back | better: one TRUE sentence is gone with the false one, "This machine runs a different version of the program from the one you accepted", and the row's own accepted line says that fact (§15 Q1) |
| Measured version; accepted version that matches; no version at all; a machine nothing reached | unchanged arms | unchanged | no |
| The row's chip and next step after such a Prepare | `New version`, `Review…` (runs Prepare again), hover = headline + detail with the offer | the same chip and step; the hover without the offer | no: `Review…` is the way back once the program is updated, as it is today for a program that names no version |
| Add a machine | its check already reads such a version as unreadable and offers no Add | unchanged; a Prepare inside Add meeting one draws no sheet | no |
| His log | one line naming the version and what was measured (or the accepted version) | the same line, plus one naming the withheld offer (with the accepted version when stored) | no |
| What the door takes; what reaches the machine | version reads only on every refusal | the same | no (probe D) |
| A phone | — | no byte moves | no (`gate:onlyadd`) |

## 4. The design, file by file (builder `code`)

- `src/shared/machines.ts`: D1 (one function, one comment).
- `src/main/machines/confirm.ts`: D2 (`acceptSheetFor`, importing `machineVersionAcceptable` and the
  `MachineConfirmSheet` type). Confirm that `build/machines-conformance-probe.mts` still loads it (`npm run
  conformance:machines` green).
- `src/main/machines/prepare.ts`: D2 and D3 (`sheetFor` removed; both arms call `acceptSheetFor`; the fourth conjunct; the
  log line; comments). Every `ablation:p342` anchor in this file (`build/p342/ablation.mjs`, `file: PREPARE`) must still
  occur exactly once at HEAD: read it, do not run the ablation.
- `src/main/machines/ipc.ts`: D4 (one expression and an import).
- `src/main/machines/schema.ts`, `src/shared/ipc/machines/rows.ts`, `src/renderer/settings/MachineRow.tsx`,
  `src/renderer/settings/machine-status.ts`: comments only (D5, D9).
- `build/machines-conformance-probe.mts` and `build/conformance-machines.mjs`: D6.

## 5. The words

None added, none changed. The only new text is one log line (D3), which no surface draws.

## 6. The rows (builder `code`), every title beginning with its id

A new `src/main/machines/__tests__/p327-acceptable-offer.test.ts`, driving `prepareMachine` in
`p324-stale-acceptance.test.ts`'s shape (context, remote-server, remote-sessions and machine-agents replaced; the exec
plane answering the server's `display-message` and the program's `-V` SEPARATELY, so a bare `next-3.9` from the server
falls through to `tmux next-3.9` from the program as a git server does; the gate, `describeMachine`, `acceptSheetFor`,
the copy and the measured list the shipping ones):
- **P327-1** `machineVersionAcceptable` equals `new RegExp(MACHINE_VERSION_PATTERN).test` over the §D6 raw table's
  parses, and refuses `next-3.8`, `next-3.9` and a 33-character digit-led version, takes `3.8-rc`, `3.6`, every measured
  row and a 32-character one.
- **P327-2** `acceptSheetFor` returns null for null, `''`, `next-3.8`, `next-3.9` and the 33; a sheet for `3.8-rc`, `3.6`,
  the 32 and `0.0-p327-made-up`, whose `hash`, `lines`, `warning` and `writeHonesty` equal `describeMachine`'s over the
  same fields plus that version.
- **P327-3** `next-3.9`, nothing accepted: class `version-unmeasured`, `acceptSheet` null, detail equal to
  `composeOutcomeCopy('version-unmeasured', { resolvedPath, version, supportedPhrase, acceptOffered: false }).detail` and
  holding no `MACHINE_VERSION_ACCEPT_OFFER`; nothing booted.
- **P327-4** the same with `0.0-p327-made-up` accepted: the same detail as P327-3 byte for byte, no
  `MACHINE_VERSION_ACCEPT_MISMATCH`, no offer, no sheet, nothing booted.
- **P327-5** the 33, with and without an acceptance: as P327-3 and P327-4.
- **P327-6** the controls: `3.8-rc` with no acceptance draws the refusal plus the offer and a sheet whose hash is
  `describeMachine`'s; `3.8-rc` with `0.0-p327-made-up` accepted draws `MISMATCH + ' ' + OFFER` and that sheet; nothing
  booted in either.

Extended files:
- `prepare.test.ts`: the text row "offers a sheet only for a machine that named a version" (`:222-229`) becomes
  **P327-7**, pinning that both arms call `acceptSheetFor(` and that `prepare.ts` names no `describeMachine(`; **P327-8**
  pins the mismatch condition's `machineVersionAcceptable(`; **P327-9** is a `readRemoteTmuxVersion` case, the server
  answering the bare `next-3.9` and the program `tmux next-3.9`, read as `{ kind: 'version', version: 'next-3.9', from:
  'program' }` (today's behaviour, which D3's reasoning relies on).
- `ipc.test.ts`'s `machines:acceptVersion` block (`:1278`): **P327-10** `next-3.9` and the 33 are refused "not a version
  Tortie can read" with nothing written and nothing spawned; **P327-11** the 32 and `3.8-rc` are written as today.
- `confirm.test.ts` needs no row (P327-2 covers the composer).

Builder `code` ablates the shipping source once per row group in a `cp -Rc` clone (the predicate out of `acceptSheetFor`;
the conjunct out of the mismatch condition; the door back to `true`; `acceptOffered: true`), each red on its rows, files
restored by sha256; the output goes to `scratch/p327/code/ablate.out` and nothing is committed. Run the new tests under
`TZ=UTC` as well (CI runs UTC).

## 7. Gates that read this phase's files

`npm run typecheck`, `npm run build` (which runs `gate:electron` at the raised floor, `gate:background`,
`gate:knownhosts`, `gate:checks` (a test file is added and a script classified), `gate:contract` and `gate:onlyadd`),
`npm test` (the integrator), `conformance:machines` (150 green and 41 to 149 unchanged), `probe:execplane` ONCE (the
recorded proof that a refused version starts nothing, `prepare.ts:23-25`; this phase edits the arm in front of it).
CLAUDE.md's `conformance:machines` row gains `src/shared/machines.ts` as a trigger (D6 reads it).

## 8. The probe (builder `probe`), `build/p327/probe-p327.mjs`

### 8.1 The run

`"probe:p327": "node build/harness-socket.mjs --fresh gmux-p327 'export GMUX_CONFIG_ROOT=\"$GMUX_HARNESS_DIR\"; export
SCRATCH_MACHINE_QUIET_SHELL=1; export SCRATCH_MACHINE_SCRATCH_HOME=1; export SCRATCH_MACHINE_NO_OWN_KEYS=1; node
build/with-scratch-machine.mjs -- node build/p327/probe-p327.mjs'"`, `probe:p336`'s shape with the third switch. The
probe refuses (exit 2) without `p69-carriage.json` inside `GMUX_CONFIG_ROOT`, without `P327_PARENT_CHECKOUT`, when that
names HEAD, is unbuilt or older than its sources, or already holds `machineVersionAcceptable`
(`src/shared/machines.ts`), and when HEAD's `out/` is older than its sources. **Parent first, then HEAD, one Electron at a
time**, each through `withElectron` on a fresh profile of its own (`pa-` and `ha-profile`), one scratch HOME and ZDOTDIR
with `HISTFILE=/dev/null` and `SHELL=/bin/sh`, the socket `gmux-p327…` named as each launch's `tmuxSocket`. Every launch
takes probe:p292's three switches against occlusion and `--inspect=0`. Every probed registry row is hidden with
`build/hidden-agents.mjs` and `agents:list` read back (exit 2 if any resolves); no session is created.

**The app's ssh** is a wrapper the probe writes, named by `GMUX_SSH_BIN`: `exec /usr/bin/ssh -F none "$@"`, preflighted
by sha256 before every launch (because `resolveSsh` falls back to `/usr/bin/ssh` on a bad override), with
`SSH_AUTH_SOCK` the carriage's `authSock`; a sampler fails the run on any `/usr/bin/ssh` of the run without `-F none`
first (probe:p340's rule, `build/p340/probe-p340.mjs:245-258`). `with-scratch-machine.mjs`'s own `isolated()` check runs
one ssh without `-F none` before the probe starts, as every remote probe since Phase 69 does (stated, §15 Q3).

**In main, through the inspector, before any press** (a narrower recorder of the probe's own, not a copy of
probe:p3782's): `machines:prepare` answers recorded (`class`, `version`, `detail`, and the sheet's `hash`, `lines`,
`warning`, `writeHonesty`), `machines:acceptVersion` requests and outcomes recorded, `ui:popupMenu` answered as dismissed
and `Menu.prototype.popup` a counter that opens nothing, `BrowserWindow.prototype.focus` and `app.focus` recorded and
not run and `show` turned into `showInactive`, so no Tortie window takes his keyboard. Nothing is pressed in macOS; every
press is a CDP `click()` in the Settings page.

**The machine.** Before each launch the probe plants, in that profile, `gmux/config/machines.json` with one UNCONFIRMED
row (`id: p327-m`, the carriage's host, port and user, `remoteTmuxPath` the stand-in's path) and Tortie's own
`gmux/machines/known-machines` from `keyscanText` (probe:p336's shape, `build/p336/probe-p336.mjs:1253-1255`). After
launch: `window.gmux.openSettings()`, `#machines`, the row's `Review…` (`toggle-lines`), then its Confirm
(`[data-machines-action="confirm"]`), pressed as a person presses them. Each Prepare is the row's next-step button
(`[data-machines-action="prepare"]` or `review-version`), never `__gmuxP95.machineUp`, which accepts by itself.

### 8.2 The stand-in, `build/p327/stand-in.sh`

A `/bin/sh` script, copied by the probe to `<run>/far/bin/tmux` (sha256 checked against the committed file) and named as
the row's `remoteTmuxPath`. It reads its version from `../version` beside itself and appends every argv, one line per
call, to `../argv.log`. It answers `-V` with `tmux <version>` and exit 0; an argv holding `display-message`, `-p` and
`#{version}` with the bare `<version>` and exit 0 (research 131's model of a git server, `B/gate-probe.mts:73`); every
other argv with one fixed line on stderr, `p327 stand-in: refused`, and exit 1, so no Prepare in the run can start
anything. No tmux server ever exists on the far side.

### 8.3 The arms (each build, in this order, one launch)

- **C1** version `0.0-p327-made-up`, no acceptance: Prepare. 1 `[data-machines-action="accept-version"]`; the detail
  ends with the offer. Not pressed.
- **C2** version `3.8-rc`: as C1.
- **A** version `next-3.9`, no acceptance. **Parent (the need):** class `version-unmeasured`, 1 button, 1
  `[data-machines-accept]`, the detail ending with the offer; pressing it draws the row error holding `not a version
  Tortie can read`, the profile's `machines.json` holds no `acceptedTmuxVersion`, the button is still drawn, a second
  press is refused again; a parent that does not show this makes the run UNREADABLE (exit 2). **HEAD:** the same class
  and headline, 0 buttons, no `[data-machines-accept]`, and HEAD's detail + ` ` + `MACHINE_VERSION_ACCEPT_OFFER` (read from
  HEAD's `errors.ts` through the pinned tsx) equals the parent's detail byte for byte; HEAD's `app.log` holds D3's log
  line for `p327-m` and `next-3.9`.
- **A8** `next-3.8` and **A33** a 33-character digit-led version: as A.
- **B** version `0.0-p327-made-up`, Prepare, the page's own Accept pressed (both builds offer it); the store's Prepare
  after it fails at the set-up on purpose (the stand-in refuses) and `machines.json` holds `acceptedTmuxVersion:
  0.0-p327-made-up`. Then version `next-3.9`, Prepare. **Parent:** the detail is `MISMATCH + ' ' + OFFER`, 1 button; a
  press is refused `not a version Tortie can read` and the acceptance is unchanged on disk. **HEAD:** the detail equals
  arm A's HEAD detail byte for byte, 0 buttons, the acceptance unchanged on disk, the row's What panel (opened through
  `window.__gmuxP340Menu.run('p327-m', 'what')`, the one runner a native pick runs) still draws
  `[data-machine-accepted-version]` = `0.0-p327-made-up`, `window.__gmuxP340Menu.items('p327-m')` still holds Withdraw
  with the parent's label and sublabel; `app.log` holds D3's line with the accepted version.
- **BC** (the control after B) version `3.8-rc` with `0.0-p327-made-up` still accepted: `MISMATCH + ' ' + OFFER` and 1
  button at both builds. Not pressed.
- **SAME (the no-regression row)** over C1, C2 and BC: the headline, detail, the sheet's drawn lines and warning
  (`.mach-accept`), and the recorded sheet `hash`, `lines`, `warning` and `writeHonesty` equal between parent and HEAD,
  and each hash equal to the shipping `describeMachine` over the planted row's fields plus that version, computed
  through the pinned tsx at HEAD. The row's chip word, next-step label and hover after A and B are read at both builds:
  the chip and step equal, HEAD's hover equal to the parent's with ` ` + offer removed.
- **D** the stand-in's `argv.log` for every Prepare of A, A8, A33 and B: only the version reads (`display-message -p
  #{version}`, and `-V` where the first did not parse), the same lines at both builds; and no `machines:acceptVersion`
  request at HEAD names a version `machineVersionAcceptable` refuses.
- **RUN** `Menu.prototype.popup` counted 0; no focus taken; the history files unmoved across the run; at the end 0
  Electrons by CLAUDE.md's count, 0 scratch tmux servers (the harness socket's, ended through `endScratchServer`; the
  stand-in starts none), the helper's census of his server unchanged.

`node build/p327/probe-p327.mjs --grader-self-test` grades `build/p327/fixtures/graders.json` (a recorded honest parent
and HEAD reading per arm, and hostile copies: a HEAD with a button, a HEAD whose detail kept the offer, a HEAD whose
C1 hash moved, a parent with no dead end, a run with a popup) and starts nothing; `--preflight` starts nothing.
`P327_ARMS`, `P327_KEEP`, `P327_OUT_DIR`. Estimated 3 to 6 minutes for both builds, not yet measured. Verifiers only,
under the lock.

### 8.4 CLAUDE.md, `HELPER_USER_FLOOR` and the classification

`HELPER_USER_FLOOR` 201 → 202; `remote('probe:p327')` in `build/verification-checks.mjs` beside `probe:p336` (`:1508`),
with a comment in its neighbours' shape; CLAUDE.md's probe table gains one `probe:p327` row (its triggers: the paths of
§4, `build/p327/**`; its cost and shape from §8.1 to §8.3, "not yet measured"); CLAUDE.md's `conformance:machines` row
gains `src/shared/machines.ts` among its triggers and one appended clause: "Since Phase 327 condition 150 holds that ONE
predicate, `machineVersionAcceptable` in `src/shared/machines.ts`, decides both the acceptance Prepare offers
(`acceptSheetFor` in `src/main/machines/confirm.ts`, the one composer of an acceptance sheet) and what
`machines:acceptVersion` takes, driven over every string the parser returns from a table of raw `-V` and server answers,
with the mismatch arm asked only of a version an acceptance can hold, the measured list and the three other spellings of
the pattern held to it, and its text clauses each red over an in-memory copy with it broken".

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

`code`: `npm run typecheck`; the new and extended vitest files (and under `TZ=UTC`); `npm run conformance:machines`;
`npm run build` under the history block; the hand ablations of §6 and 150a. `probe`: `node build/p327/probe-p327.mjs
--grader-self-test` and `--preflight`; `npm run gate:electron`; `npm run gate:checks`; NO app run of its own beyond one
HEAD-only development run if it needs one (the verifier owns the two-build run). The integrator: the full battery
(`typecheck`, `build`, `test`, `conformance:machines`, `probe:execplane` once) and ONE `probe:p327` with the parent.

## 10. The proof for the verifier (Tier 2)

### 10.1 The app run

ONE `probe:p327` with `P327_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p327-parent`, every arm.

### 10.2 Method 1, the re-derived string table (the verifier's own harness)

The verifier writes its own list of raws generated from the parser's two arms (prefix tokens starting with a letter, a
digit or punctuation; bare strings of 1, 31, 32, 33 and 64 characters; `\r` and `\t` endings; capitals; every measured
row; research 131 §2.5's real strings) and drives, at HEAD and at the parent, the SHIPPING `prepareMachine` (with and
without a stored acceptance) and the SHIPPING `machines:acceptVersion` handler, in the shape of §2 (its own stand-ins,
not this step's files). Any raw that is offered and then refused is a finding; so is any raw the door takes that a
Prepare of an unmeasured, unaccepted version does not offer; so is any offered sheet whose hash or lines differ from the
parent's. The parent must reproduce §2's six dead ends.

### 10.3 Method 2, the parent measured

`probe:p327`'s parent leg (A, A8, A33, B) must show the dead end and HEAD must not; C1, C2, BC and SAME must read equal.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `code`

`src/shared/machines.ts`; `src/main/machines/confirm.ts`; `src/main/machines/prepare.ts`; `src/main/machines/ipc.ts`;
`src/main/machines/schema.ts` (comment); `src/shared/ipc/machines/rows.ts` (comment);
`src/renderer/settings/MachineRow.tsx` (comment); `src/renderer/settings/machine-status.ts` (comment);
`src/main/machines/__tests__/p327-acceptable-offer.test.ts` (new); `src/main/machines/__tests__/prepare.test.ts`;
`src/main/machines/__tests__/ipc.test.ts`; `build/machines-conformance-probe.mts`; `build/conformance-machines.mjs`.

### 11.2 Builder `probe`

`build/p327/probe-p327.mjs` (new); `build/p327/stand-in.sh` (new); `build/p327/fixtures/graders.json` (new);
`package.json` (the `probe:p327` script, one line); `build/assert-electron-teardown.mjs` (`HELPER_USER_FLOOR` only);
`build/verification-checks.mjs` (the classification only); `CLAUDE.md` (the probe row and the `conformance:machines`
row's trigger and one clause, §8.4). Builder `probe` reads `MACHINE_VERSION_ACCEPT_OFFER` and
`machineVersionAcceptable` from the checkout under test through the pinned tsx and copies neither; until builder
`code`'s files exist, its self-test runs over recorded fixtures alone.

### 11.3 The integrator reconciles

Both trees into `/private/var/tmp/tortie-wt/wt-p327` (they are disjoint); `CHANGELOG.md` (§11.4, the integrator's own);
that the probe's HEAD-only clauses read the predicate builder `code` actually shipped (name, file, signature) and the
log line's exact words (D3); that condition 150 is still the next free number (if another phase landed a 150 first,
move to the next and say so); `git diff 5551e4e9` equal to this phase's files and nothing of Phase 291's; the
`§As built` section below.

### 11.4 The CHANGELOG

Under a new `## Unreleased` heading above `## 0.126.0 (2026-12-11)`, a `### Fixed` with one item:

`- Preparing a machine whose tmux was built from its latest source no longer offers an Accept button that is then refused; that machine still needs a released tmux before Tortie will use it.`

No commit link in the phase commit; the follow-up docs commit adds it.

### 11.5 The menus line for the commit body

`Menus: none moves and none is added; no native menu reaches the acceptance sheet.`

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

1. **A stale sheet** (the machine's details changed between Prepare and Accept) is refused "Read it again and confirm
   what it says now", and the store keeps the stale sheet, so the button refuses again until Prepare is pressed. A
   different defect, untouched.
2. **Add a machine calls a git build "It did not say its version."** (Phase 340 D8), which is false: it said one Tortie
   cannot accept. Copy, so research 131 §9 item 3's kind of entry.
3. **The control plane logs "reports no version at all"** for a git server (`control-plane.ts`); research 131 §9.
4. **The door takes a measured version** when asked directly (§2's `3.7c` row), as it does today; no sheet is ever
   offered for one, so nothing a person presses reaches it. Narrowing the door is not this phase's (what the door takes
   is unchanged on purpose).
5. **A git build stays unusable**, and the offer's and mismatch sentence's other promises (research 131 §9 item 3) stay.
6. **What cannot be proven here**: no git build of tmux is built or run (automake is absent and installing it is
   refused); no Linux machine is reached; the first kind's one-sided cases (a digit-led token holding a character
   outside the set, `3.7c$`) are covered by the tables and seen in no build.

## 13. What is NOT in this phase

Widening `MACHINE_VERSION_PATTERN` or the door (refusal 8 and the dropped-whole rule; an acceptance of `next-3.9` would
carry across every rebuild of a development line); a row for `next-3.x`, `3.8-rc` or `3.8` (research 131 §7); an
acceptance on the control gate (§4.2, §4.3); any change to `parseTmuxVersion` or either version list; any copy string;
the Add's door, the check and the schema's code; the renderer's code; §12's items.

## 15. Open questions for him, with the default the build proceeds on

- **Q1.** A machine with an acceptance stored that now reports a version no acceptance can hold loses the sentence
  "This machine runs a different version of the program from the one you accepted" with the false "Accept the version
  it runs now" after it, and reads the plain refusal; the row's own "Accepts this version …" line still says what he
  accepted. Keeping the first sentence alone would mean cutting a pinned copy string. **Default:** the plain refusal.
- **Q2.** Should the Add's door and the check also call `machineVersionAcceptable` rather than spelling the pattern
  (which moves condition 130's text and `ablation:p340`'s anchor)? **Default:** no; condition 150 (b) holds them to the
  constant and to exactly their places.
- **Q3.** `build/with-scratch-machine.mjs`'s `isolated()` check runs one ssh without `-F none`, so the ssh client opens
  the account's own client configuration once per run, as every remote probe since Phase 69 does (build/p337/SPEC.md
  §Attack A18); the app's own ssh in this probe goes through a `-F none` wrapper. **Default:** use the wrapper as
  briefed and state the one check.

## §As built (the integrator, 2026-12-22)

**The two builders' trees** were disjoint as §11 drew them and needed no reconciling. Builder `code` shipped
`machineVersionAcceptable(version: string): boolean` in `src/shared/machines.ts` and `acceptSheetFor(machineId, fields,
reported: string | null)` in `src/main/machines/confirm.ts` exactly as D1 and D2 write them; the probe's HEAD clauses
read that name, that file and D3's log line word for word (`<id> reports tmux <v>, which an acceptance cannot hold[ (the
version accepted for it is <a>)], so no acceptance was offered`). Condition 150 is still the next free number. Two things
beyond the spec, both builder `code`'s: a 150c clause `c-offer-place` (no `MACHINE_VERSION_ACCEPT_OFFER` in `prepare.ts`
outside the mismatch arm and its import) with its own in-memory ablation, so 150d breaks seven clauses; and a
`bodyOfFn` helper in the condition 150 block, because the shared body reader took `checkVersionOf`'s object-literal
return type for its body. One beyond the spec, builder `probe`'s: SAME's hover clause after B requires B's HEAD hover to
equal arm A's HEAD hover (the parent's hover after B holds the mismatch sentence, so "the parent's less the offer" could
never match), and `P327_PARENT_ONLY=1` runs the parent leg alone, grades nothing and exits 2.

**The integrator's own changes.** `CHANGELOG.md`: `## Unreleased` above `## 0.126.0 (2026-12-11)`, `### Fixed`, §11.4's
item verbatim, no link. `build/p327/fixtures/graders.json`: `honest.head` was builder `probe`'s hand application of D3 to
the parent record; it is now the HEAD leg of the integrator's real run below (and `honest.parent` that run's parent
leg), regenerated by the builder's own fixture script pointed at the run's records, paths, socket and account rewritten
and the history made up. Diffed against the hand-made fixture before replacing it: the two differ ONLY in the run's own
port (`Port: 38499` against `37371`), the hashes that port moves, the sampler's count (44 against 33) and the parent's
`shownInactive` count (1 against 2), so the hand derivation was the real HEAD reading. `CLAUDE.md`'s `probe:p327` row
carries the measured time.

**Duplicated blocks.** A 10-line window scan of every new or changed file against `src/` and `build/` (comments and lone
braces dropped; the conformance gate and probe compared by their ADDED lines against their own base text): `confirm.ts`
and `prepare.ts` 0; the conformance additions 0; the new test file shares three windows with
`p324-stale-acceptance.test.ts`, its hoisted `vi.mock` blocks, which vitest cannot share across files; `probe-p327.mjs`
shares ten windows with `probe-p336`, `p340`, `p342` and `p360`, being every probe's own `grade` loop, `devtoolsPort`,
`targets` and `until`, the house shape. Nothing was extracted, because extracting those would edit other phases' probes;
the probe already imports `samplerViolations` and `parsePs` from `probe-p340.mjs` rather than copying them.

**The battery, in order** (the history block unless said; load is the 1-minute average):

| Command | Exit | Result | Time | Load |
| --- | --- | --- | --- | --- |
| `npm run typecheck` | 0 | import boundaries, no runtime cycles, shared types OK | 2 s | 5.6 |
| `npm run build` (`SB_ENV` TMPDIR) | 0 | `gate:electron` 202 against a floor of 202; `gate:onlyadd` "the phone's wire today EQUALS build-14", every clause held; contract byte for byte | 61 s | 5.3 to 4.7 |
| `npm test` | 1 | 1,340 files and 26,412 tests passed, 7 files and 12 tests failed, every one below | 151 s | 4.6 to 15.8 |
| those 8 files outside the block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, a lock slot) | 1 | `process-table.native`, `ps.native`, `p269-env-names` and `p379-secret-env.native` pass; the rest below | 34 s | 13.5 to 10.5 |
| `npm run gate:contract` | 0 | byte for byte | 2 s | 6.2 |
| `npm run gate:onlyadd` | 0 | PASS, 5 frozen sets | 1 s | 6.2 |
| `node build/p327/probe-p327.mjs --grader-self-test` | 0 | 41 clauses, 89 checks (again after the fixture replacement: 0, 41 and 89) | 0 s | 8.1 |
| `npm run conformance:machines` | 0 | PASS; condition 150: 74 raw answers, 7 in-memory ablations each red on its own clause beside a green control | 29 s | 8.1 to 6.8 |
| the four touched test files, `TZ=UTC` | 0 | 161 tests | 1 s | 7.8 |

**Stated, not fixed: the failures `npm test` met, none this phase's.** `preview/protocol.test.ts` fails with any `TMPDIR`
whose spelling is already its real path (the brief's known one) and passes with the user's own temporary folder. Three
FSEvents files, `config/store-watch.native`, `watcher/repo-watcher.native` and `watcher/p365-process.native`, fail
OUTSIDE the block too, with "the barrier write … produced no fire": run outside the block at HEAD and at the parent the
same way, they fail at both (with `TMPDIR` the user's own folder, 8 tests at HEAD and 7 at the parent, the one
difference `p365-process`'s "a folder made again" row, which failed at the parent in the run before, 9 against 8), so the
native stream delivered nothing to processes started from this session that evening. No file this phase changed is a
watcher's.

**The app run.** `probe:p327` with `P327_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p327-parent` and `P327_KEEP=1`,
outside the block under one lock slot: **exit 0, PASS, 38 s for both builds** (load 6.2 falling to 5.3, 67 GB free). The
parent showed all four dead ends (A, A8, A33 and B: one button, refused "not a version Tortie can read", nothing
written); HEAD passed C1, C2, A, A8, A33, B, BC, SAME, D and RUN. His history read `743797 1797996398 / 23166
1790702242` before and after; the probe ended 2 processes (the app's two ssh masters) and left 0; the scratch machine
killed only its own three pids. `P327_KEEP` kept the app's TMPDIR `/private/var/tmp/p327a-<pid>` (an empty `tortie-mux`
folder), which the integrator removed once no process named it.

**Not run.** `probe:execplane`, which §7 and §9 name once: it reads his own server's session count, `history-limit` and
`exit-empty` through `tmux -L gmux show-options`, and the brief allows `-L gmux` only in the helper's census and only
with `list-sessions`. The proof it stood for (a refused version starts nothing) is the probe's D arm, which read only
`display-message -p #{version}` and `-V` at both builds, and P327-3 to P327-6's "nothing booted". smoke, smoke:t1,
smoke:t3 and packaging are the main session's.

**The menus line for the commit body:** `Menus: none moves and none is added; no native menu reaches the acceptance
sheet.`
