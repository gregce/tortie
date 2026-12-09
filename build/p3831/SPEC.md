# Phase 383.1 — "Press required" (his answer of 2026-12-08 to the commit security review of `60d3ec02`) — Shared Projects, Orchestrator: an open copy outside `~/<name>` is used only when the person picks it — SPEC

Written by the spec step on 2026-12-08 in `/private/var/tmp/tortie-wt/wt-p3831`, a detached worktree at origin/main
`190b90d2` (0.125.0 published with 382 and 382.1; 383 landed unreleased at `60d3ec02`; this phase queued). **`git diff
190b90d2` in the worktree must be exactly Phase 383.1's delta**, this file included. THE PARENT is
`/private/var/tmp/tortie-wt/wt-p3831-parent` (`190b90d2`, which holds 383 whole), named to the probe as
`P3831_PARENT_CHECKOUT` (D11). probe:p379's four recorded parents stay as they are: `wt-p3831-p379parent` (`3e87955d`,
`P379_PARENT_CHECKOUT`), `wt-p3831-startparent` (`3a493fcf`, `P379_START_PARENT_CHECKOUT`), `wt-p3831-openparent`
(`cec8c95e`, `P379_OPEN_PARENT_CHECKOUT`) and `wt-p3831-rejoinparent` (`3fed991f`, `P379_REJOIN_PARENT_CHECKOUT`), all under
`/private/var/tmp/tortie-wt/`. The main session built the five; each `scratch/p3831/main/build-<wt-name>.log` ended `exit 0`
when this step read them. Nobody edits or installs anything in any parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 383.1" whole: HIS RULING of
2026-12-08, **"Press required"** (383 §15 Q5's "other way"), the four mechanism items, the proof and "What is NOT in this
phase". Then `build/p383/SPEC.md` (D1 to D18, §15 and §As built with its fix round), moved ONLY where the ruling moves it:
the default. `build/p3796/SPEC.md` D1, D2 and D7 and `build/p3792/SPEC.md` D6 to D9 (the one folder rule, Into) are kept
whole. His standing rulings bind: **no regression against today**; **a phone is answered as before** (no phone byte,
route, hash line or frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus
only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(sharing): an orchestrator join uses another open copy only when you pick it` (the entry's) |
| First body line | `Phase 383.1: the default adopts only ~/<name> and Tortie's own clone; every other copy waits for a press` (the entry's) |
| Semver | **No version of its own** (the entry's): 383 is unreleased. Its `## Unreleased` → `### Added` item no longer says what happens (it says an open copy is used without a pick: "A copy that is not open in Tortie or in your home folder is used only when you pick it"), so **this commit rewords it** (D8) and keeps its one link; the follow-up adds this commit as its second link. Not released without his word |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `code` and `probe`) → Integrate → Verify (Tier 3) → [Fix once → Reverify] → Commit |
| Tier | **3** (the entry's): it decides which folder of the second person's an agent is started in. Budget: the gates; ONE app run (probe:p379 with CP moved to this phase's parent, CO, CD and CW moved, CH new, beside the four recorded parents, §8); real data (the per-row matrix of §8 and §6 over real copies: an open copy at another path, `~/<name>`, the recorded folder, a worktree, a dirty copy on another branch, another remote's clone, a picked folder); and **TWO independent methods**: **(1) the attack**: a hostile owner whose share names the remote of a repository the joiner has open under another name, driven with NO press at HEAD and at the parent, graded on the logging git's own lines, the stand-ins' launch lines and the verifier's own walk of the folder, never on Tortie's answer (§10.2); **(2) the parent measured**: this step's harness (§0.1) re-run by the verifier at the parent AND at HEAD with its own copy walker, and CP (the parent adopting the hostile folder with no press) live beside CH (HEAD cloning fresh) |
| Menus | **None moves, and none is added.** File → Join a Shared Project…, Settings' Shared Projects rows (Set up, Open, Leave) reach what they reached; Into's and the Code row's native menus (383) offer the same items in the same order. No application-menu row moves (CLAUDE.md's menu rule met by naming that) |
| Contract | **Does not move.** No channel, event, shared type field, schema, `gmux.*` key, `GMUX_*` name or smoke mode is added, renamed or removed: `sharing:copies` and `sharing:chooseCopy` keep their request and answer shapes, and `SharedCopies.chosen` keeps its meaning (`null` is Tortie's choice). `gate:contract` byte for byte; `docs/audits/contract-baseline.txt` is not regenerated. `P3831_PARENT_CHECKOUT` is read under `build/` alone and is not a `GMUX_*` name |
| `HELPER_USER_FLOOR` | **Unchanged (201, `build/assert-electron-teardown.mjs:777`).** probe:p379 is extended (one arm new, CP's parent moved, three arms moved); no probe file is added; this step's harness is scratch and never committed |
| Phone | **Nothing moves.** No file under `src/main/pocket/`, `ios/`, `src/shared/ipc/pocket.ts` or the frozen sets is touched; `gate:onlyadd` and `conformance:pocket` read the tree they read at the parent |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole and are not repeated in full: no commit, stage or stash anywhere; his checkout and
`/Users/gdc/runstory` read only; no `npm install` or `npm ci`, no dependency moves; every command that starts no Electron and
needs no `/bin/ps` under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`,
`SB_ENV="TMPDIR=<scratch>/tmp/"`); the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`,
`SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`; never Electron, a smoke or
a probe under `sandbox-exec`; every Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs` under a lock
slot (`lock.sh try p3831-<role>`, released in a trap or `finally`); `uptime` before each heavy command (wait while the
1-minute load is above 150); `df -h /System/Volumes/Data` before a build or a probe (stop under 8 GB); `stat -f '%z %m'
~/.zsh_history ~/.bash_history` before and after every run; no real agent, key, network, Tailscale, ssh or `gh`; a link is
an `open-url` event emitted in main; **the folder panel and every native menu are answered through main's inspector in
every app run** (383 D13 and §8 are unchanged); every process started is ended by pid in a `finally`, its command line read
again right before the signal. Every fixture repository is made with `GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL=/dev/null`
and each commit with `-c gc.auto=0 -c maintenance.auto=false` (383 §0), under a folder read by its REAL path
(`realpathSync`). The repository is public: "he" and "the second person", no names, no host name of his machines.

## 0.1 What the parent does, run rather than read (each binds)

The harness: `scratch/p3831/spec/pc/src/main/sharing/__tests__/p3831-spec-parent.test.ts` (sha256 `1f42c575…fcdc6780`), the
parent's own `p383-copies.test.ts` lines 1 to 376 (its world: a bare repository, 379.6's fake clone engine, a session core
whose `listProjects()` answers planted projects, git wrapped to record every folder it ran in) with six rows of this step's
appended, and `…/src/renderer/sharing/__tests__/p3831-spec-into.test.tsx` (sha256 `e3e328df…7c0f82bd`) reading the parent's
`JoinSheet.tsx` over row PE's answer. Both run by the parent's own vitest 4.1.10 inside an APFS copy (`cp -Rc`) of the
parent's `src/`, configs and `node_modules`; the key files byte for byte the parent's (`setup.ts` `eba081e3…`, `copies.ts`
`ba5f8261…`, `folder.ts` `6f9bbc33…`, `files-git.ts` `72da7513…`, `p383-copies.test.ts` `e3db1107…`, `JoinSheet.tsx`
`02ec23b0…`, first 16 hex of each sha256). REAL: `setup.ts`, `copies.ts`, `folder.ts`, `disk.ts`, `store.ts`,
`files-git.ts`, the origin read; git the system's with no config of his or the system's. Readings:
`scratch/p3831/spec/parent-run-2.json` (sha256 `82faca78…6eb6`; run 1 `83dc3c18…c552` read the same but for PA's snapshot
clause, refined in run 2). The share's project is `p1`, its remote `https://example.invalid/someone/p1.git`.

1. **PA, THE HOSTILE OWNER (the review's finding, measured).** `~/notes` is a clone whose origin is the share's remote (the
   remote the owner chose, which he knows the joiner's repository uses), open in Tortie as a project; no `~/p1`; **no press
   of any kind.** The parent's default: Code row `done ~/notes`, its line `main · no changes`; **nothing cloned**; the core
   asked to add `~/notes`; git ran in `~/notes` (the origin read and `copyStateOf`) before any press; no `.tortie-shared`
   before Start (383's hold). Start answers `{ ok: true }` and **creates ONE session named `orchestrator` with `projectPath`
   `~/notes`**, and `~/notes/.tortie-shared` then holds THIS share's marker (the owner's rules). Outside `.tortie-shared`
   nothing moved but the folder's own modified time (the new entry). The home holds `notes` alone.
2. **PB, the same with `~/p1` another remote's clone and the open copy at `~/work/notes`.** Code row `done ~/work/notes`,
   nothing cloned, the record `{ clone: '~/work/notes', hold: true, choice: null }`: no choice of the person's, the
   default's alone.
3. **PC, `~/<name>` a copy and `~/notes` open too.** `~/p1` adopted (it is first), nothing cloned, held, no choice; git ran
   in `~/p1` ALONE: the parent's walk stops at the first copy, so `~/notes` was never asked. This is 0.125.0's adoption and
   stays (his ruling).
4. **PD, the recorded folder.** `~/p1` another remote's clone, so the join recorded `~/p1-2` (`cloneFolderFor`); `~/p1-2` a
   clone of the remote with no Code row done (Tortie's clone, the record lost between); `~/notes` open. `~/p1-2` adopted,
   nothing cloned, held. This is 0.125.0's recorded branch (379.6 A4's shape without the marker) and stays.
5. **PE, Into before Join, `~/code/p1` open, no press.** `intoOf('p1')` = `{ folder: '~/p1', existing: null }`, so Into at
   rest reads `~/p1` (the parent's renderer, read: `intoTextOf(arrival, null)` = `~/p1`, and the value is the press). After
   a press that read the copies and was DISMISSED (no choice: `chosen: null`; one copy `~/code/p1`, `main`, 0 changes;
   `fresh: '~/p1'`; `sure: false`), Into reads **`~/code/p1 or ~/p1`**, hover `~/code/p1 if it is already a clone of this
   project` (`intoFromCopies` names `copies[0]` when nothing is chosen). Under the ruling that sentence becomes untrue: with
   no choice the code goes to `~/p1` (D6).
6. **PF, a Code row press on an open copy, kept across a relaunch (the parent's, kept).** `~/p1` and `~/code/p1` copies,
   `~/code/p1` open: the default adopts `~/p1`; the press's menu offers `~/p1` and `~/code/p1`; `{ copy: <id> }` → Code row
   `done ~/code/p1`, the record `{ clone: '~/code/p1', hold: true, choice: { folder: '~/code/p1' } }`; the run forgotten and
   the record read back (a relaunch): `done ~/code/p1`, nothing cloned.
7. **What the tree says (read).** The default walk is `chooseFolder`'s `run.choice === null` branch over
   `candidatesAfterJoin(run, remote, plan, null, [])` (`setup.ts:1557-1571, 1597-1613`), whose `open` is `openFolders()`, the
   core's own list through `localProjectFolders` (`setup.ts:1542-1549`). The press reads the same list in `copiesFor`
   (`setup.ts:2452-2471`) and before Join in `copiesBeforeJoin` (`setup.ts:2376-2393`); the choice branch also calls
   `candidatesAfterJoin` only to learn whether the chosen folder is `~/<name>` or the recorded one (`asToday`,
   `setup.ts:1583`). 0.125.0's `chooseFolder` (`git show 37b4a58b:src/main/sharing/setup.ts`, lines 1251-1273) asked only
   `~/<name>` (`plan.adopt`, then `isCloneOf`) and the recorded folder (a clone there when free, else adopted when it admits
   and is a clone), and never listed a project. `persist` writes the record's `clone` as `run.folder ?? run.join.clone`
   (`setup.ts:1269`), so after a parent's default adoption the record's `clone` IS the open project: the record alone cannot
   tell the parent's default from a press (D5).

## 1. The answer first

**The default adopts only what 0.125.0 adopted.** After Join, with no choice of the person's, the setup's walk asks exactly
two folders, in 0.125.0's order: `~/<name>` and the folder the join recorded (Tortie's own clone), each read by 383's D3
(the hardened origin read, `filesGit`, the marker, the identity) exactly as 383 reads them. The first that is a copy is
adopted and held; with neither, the code goes in a fresh copy, the recorded folder when it is free, else the first free
`~/<name>-<n>`, as 0.125.0 chooses. **The default lists no project and runs no git in any open project**, as 0.125.0.

**Every other copy waits for a press.** Into's menu before Join and the Code row's menu after it list what 383 lists (every
copy among `~/<name>`, the recorded folder, Tortie's open local projects and a picked folder, with folder, branch and
count), and a copy there is used only on its press (`{ copy: id }`, held as `choiceSure` after Join, carried into the record
before it) or through `Use a folder I already have…`; a press is kept across a relaunch as 383 keeps it.

**Into at rest now says what will happen.** Its words were always the arrival's (`intoOf`, 379.2), which name exactly the
default's two folders; the only Into words that change are those after a press that chose nothing: they stay the arrival's
instead of naming the first copy the press read.

Nothing else of 383 moves: the hardened git, the re-check at Start, the hold, the panel, the channels, the record.

## 2. What the spec step ran

| # | Command (under `sb.sh` in `scratch/p3831/spec`) | Exit | Numbers | Time, load (1-minute) |
| --- | --- | --- | --- | --- |
| 1 | `cp -Rc` of the parent's `src/`, `node_modules`, `package.json`, `vitest.config.ts`, `tsconfig*.json` into `pc/`; six key files' sha256 compared | 0 | equal | 4.3 s, 5.9 |
| 2 | `vitest run …/p3831-spec-parent.test.ts` (PA to PF) | 0 (6 tests) | `parent-run-1.json` | 3.8 s, 6.7 |
| 3 | the same, PA's snapshot clause listing what moved, then `vitest run …/p3831-spec-into.test.tsx` over its PE | 0, 0 (6 tests, 1 test) | `parent-run-2.json`; `P3831-INTO {"atRest":"~/p1","afterDismissed":"~/code/p1 or ~/p1",…}` | 3.0 s and about 3 s, 7.1 |

His history read `742621 1796757368` and `23166 1790702242` before the first run and after every run. No process of these
runs was left (`ps -Ao pid,ppid,command | grep 'p3831-spec\|vitest'` empty after the last). No Electron, no lock slot, no
build. The scratch copy `pc/` and its two harness files are left under `scratch/p3831/spec/` for the verifier's re-run
(Method 2) and are never committed.

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **THE DEFAULT, EXACTLY.** A new `defaultCandidatesAfterJoin(run, remote, plan)` in `setup.ts` answers `candidateFolders({ bare, recorded: <D2's>, open: [], picked: null, exclude: otherJoinFolders(run.joinId) })` with `bare = join(home, cloneNameOf(name, remote))` and `asToday` both folders (a link at either name read as the parent reads it, 383's ruling kept). `chooseFolder`'s `run.choice === null` branch walks THAT list and no other, keeping 383's walk otherwise byte for byte: `readCandidate` one at a time, `wantAfterJoin`, the M19 bound (`COPIES_READ_MS`), the `passed over` line, the first `copy` adopted and held (D12, D14 of 383), else `freshFolderOf(plan)` (the recorded folder when free, else the first free; 379.2 D6). `exclude` stays (383 D1, CC37), so a `~/<name>` another Orchestrator join of this Mac holds (held, no marker yet) is never the default. `candidatesAfterJoin` (with the open projects) is called ONLY by the press, `copiesFor`; the choice branch learns `asToday` from `defaultCandidatesAfterJoin`, the same two folders, so a choice lists no project either. The name `defaultCandidatesAfterJoin` is the probe's cure marker (D11) | his ruling, mechanism 1 | the entry | CC42, CC43, CC47; probe CH |
| D2 | **"The folder the join recorded" is Tortie's own folder, by its spelling.** The default's recorded candidate is `plan.recorded` (0.125.0's reading of `run.folder ?? run.join.clone`, directly in the home, not dot-led) only when `defaultFolderShape(folder, home, names)` holds: its parent is the home and its name is `<n>` or `<n>-<k>` (k an integer 2 to `SHARED_CLONE_SUFFIX_MAX`, no leading zero) for `n` in `{ cloneNameOf(name, remote), ownFolderNameOf(name) }`, compared as spelled (no case fold). Every folder 0.125.0 recorded has that spelling (`cloneFolderFor` at the join, `cloneFolderPlan.free` at the Code row), so 0.125.0's cases are kept: 379.6's A4 (another share's copy there, passed over by its marker), a free recorded folder cloned into, and Tortie's clone finished before its row was done adopted (§0.1 PD). It exists because `persist` writes the code's folder as the record's `clone` (§0.1 item 7), so after the PARENT's default adopted an open project that project reads as "recorded"; without the spelling test HEAD would adopt it again with no press. 383's own-clone rule (`ownCloneOf`, the fresh item and a fresh choice going back to Tortie's finished clone) is kept untouched | his ruling ("the folder the join recorded (Tortie's own clone)"); §0.1 items 4, 7 | the entry; 379.6 D2 | CC47, CC48 |
| D3 | **The default reads no open project.** Through the default (no choice), the session core's `listProjects()` is asked 0 times and git runs in no folder but `~/<name>` and D2's recorded folder, as 0.125.0 (383 §0.1 P0a and P0b measured 0 asks at `220d6ef3`). An open project, a hostile one included, is read only by a press (`copiesFor`, `copiesBeforeJoin`, `chooseCopy`, `chooseCopyBeforeJoin`): nothing of the person's is asked about because an owner named a remote. **Weighed and refused:** reading the open copies after Join to hold the clone until the person chose (it would run git in his projects on the owner's word with no press, which is the read this phase keeps out) | his ruling; no regression against today | the entry | CC42 (`core.listed` 0, git nowhere else), CC43 |
| D4 | **The presses, unchanged.** Into's menu before Join and the Code row's menu after it list what 383 lists, in 383's order (D1's candidates of 383, at most 32 open asked, at most 8 offered, the pick kept), each with folder and `<branch> · …` line, then `A fresh copy in <folder>` and `Use a folder I already have…`. A copy is used only on its press: after Join `{ copy: id }` sets the choice and `choiceSure` (`applyChoice`), a clone in flight for the default is cancelled through the engine (its temporary sibling removed), and a clone Tortie already finished stays where it is (383 D11, §12); before Join the press is held beside the link and carried into the record at the first hold (383 D9, D16); the panel is 383 D10 and D13. A press is kept across a relaunch exactly as 383 keeps it (`choice` in the record; 383's fix round: a choice carried from before Join that is not this share's copy once the remote is known goes the default's way with its sentence, which is now D1's default; a choice pressed after Join, or already the code's folder, is never replaced) | his ruling, mechanism 2 | the entry; 383 D9 to D11, D16 | CC44, CC45, CC46 (CC29 kept); probe CO, CD, CW, CR |
| D5 | **A record the parent's default wrote.** Before Start, a done Code row with NO choice whose folder is HELD (`hold: true`) is kept only while `defaultFolderShape` (D2) holds for it; otherwise the setup chooses again by D1, so a join the parent's default left in an open project (383 is unreleased, so only a build of `60d3ec02` to `190b90d2` writes one) gets a fresh copy (or `~/<name>`) at its first pass after the update, and nothing is written in, renamed in or taken from the open project (it was held: no `.tortie-shared`, 383 D12). The check rides in `agreesWithChoice` (its `choice === null` arm, which answers `true` today), so 379.6 D7's done-row rule and 383's choice arms are unchanged; after Start nothing chooses again (379.6 D7). HEAD's own default never writes such a record (D1, D2), so this reads only parent records | his ruling ("never the default"); §0.1 item 7 | the entry | CC48 |
| D6 | **Into's words: at rest and after a press that chose nothing, the arrival's.** `intoFromCopies` (renderer, `JoinSheet.tsx`) answers `null` when `copies.chosen` is `null` or an id the reading does not hold, so `joinRowsOf` draws the arrival's Into (379.2's `intoOf`: `~/p1`, or `~/p1 or ~/p1-2` with its hover), which names exactly D1's two folders before Join. Unchanged: a chosen copy `X` before Join draws `X or <fresh>` with `X if it is already a clone of this project` as its hover (the remote is not known, and a pre-Join choice that is not this project's code goes the default's way); a chosen fresh copy draws `<fresh>`; after Join (`sure`) a copy alone. So 383's stated limit ("Into at rest names `~/<name>` while the code goes into an open copy") is gone, and so is its sibling at the parent (§0.1 PE: a dismissed press drew `~/code/p1 or ~/p1`). Join's inert window (378 D23, 383 CU6) still re-arms on a change of the Into words, which now changes only on a choice | mechanism 3; just enough words | the entry; 379.2 D7 | CU10; probe CO |
| D7 | **The Code row's words: the composers are unchanged; WHICH folder they name moves.** At rest after Join the row names D1's choice: `~/p1` (adopted, line `<branch> · …`), or `cloning · <p>%` / `<received>, into <folder>` then `<folder>` (a fresh copy, no line), as 0.125.0 and 383 compose them; an open copy is named there only after its press (then `<folder>` with its line, as 383). The setup sheet's press (`CopyChoice`, its text the row's own words) and its menu are 383's | mechanism 3 | the entry; 383 §5 | CC44; probe CO |
| D8 | **The CHANGELOG item, reworded in this commit.** 383's Added item says an open copy is used without a pick. New words (one line, the link kept): `- Joining a project as an orchestrator can now use a copy of its code you already have, one Tortie has open or a folder you pick, instead of cloning another, and nothing in your copy changes but Tortie's own shared folder. Without a pick Tortie uses only the copy in your home folder named for the project, and clones a fresh one otherwise ([`60d3ec02`](https://github.com/gregce/tortie/commit/60d3ec02))`. The follow-up appends `, ([`<this hash>`](https://github.com/gregce/tortie/commit/<this hash>))` | the entry's Semver; CHANGELOG's own rules (one item a commit's change, a limit in one clause, no file names) | the entry | the integrator's count: every `- ` line under `## Unreleased` matches `tortie/commit/` |
| D9 | **Nothing else of 383 moves.** `copies.ts`'s reading (`readCandidate`, `readCopies`, D3 (a) to (f), the sentences, the ids, the held pre-Join choice), `files-git.ts`'s `copyStateOf`, `folder.ts`, `store.ts` (`choice`, `hold`), `orchestrator.ts` (the hold), `sessions.ts`, `ipc.ts`, `capabilities.ts` (the panel, D13's guard), `src/shared/ipc/sharing.ts`, `src/preload/sharing.ts`, `CopyChoice.tsx`'s behaviour and `SetupSheet.tsx` stay byte for byte, but for header PROSE in `copies.ts`, `setup.ts`, `JoinSheet.tsx` and `CopyChoice.tsx` that says the default adopts an open copy (named in the report). Start's re-check (`heldCopyMoved`, the synchronous identity, `holdAgain`) is unchanged and applies to a default-held `~/<name>` or recorded folder and to a pressed copy alike | mechanism 4 | the entry | `git diff --stat` holds exactly §11's files; the gates of §7 |
| D10 | **The gates read unchanged.** `gate:sharedfolder` (no new file call, process or electron name in the domain: `defaultFolderShape` is pure string work over `node:path`), `conformance:pocket` (FD8 to FD13 over `files-git.ts`, RA3 over `sharing-copy.ts`, EA5 over `setup.ts`, PR and WB over `ipc.ts`: no file they read moves but `setup.ts`, which gains no `runGit(` and no word), `gate:contract` (byte for byte), `gate:onlyadd` (no phone file) | his standing rulings; the brief's (5) | the brief | each run green at HEAD |
| D11 | **The probe's parent for this phase.** CP is re-aimed at THIS phase's parent: `copyparent` launches at `P3831_PARENT_CHECKOUT` (a built `190b90d2`, or exit 2 when CP is asked), refused by the preflight when that checkout holds no `src/main/sharing/copies.ts` (not 383) or its `setup.ts` names `defaultCandidatesAfterJoin` (it is HEAD). `P383_PARENT_CHECKOUT` is no longer read: a run that sets it is refused, exit 2, with a sentence naming `P3831_PARENT_CHECKOUT`, so a stale command line never runs another parent in silence. 383's CP reading at `220d6ef3` (a second clone beside an open copy) is what HEAD's CH now shows, by design | the brief ("this phase names its own parent") | the brief | probe preflight; CP, CH |

## 3.1 No regression against today, scenario by scenario

"Today" is 0.125.0 (published); the parent `190b90d2` is 383 (unreleased). A scenario worse than BOTH is a defect.

| Scenario | 0.125.0 (`220d6ef3`'s code, 383 §0.1) | Parent (383) | HEAD | Worse? |
| --- | --- | --- | --- | --- |
| Nothing at `~/p1`, no open copy | Into `~/p1`; clone `~/p1` | the same | the same | no |
| `~/p1` a copy of the remote | Into `~/p1 or ~/p1-2`; adopt `~/p1` | the same, held until Start | the same as the parent | no |
| `~/p1` another remote's clone | Into `~/p1 or ~/p1-2`; clone `~/p1-2` | the same | the same | no |
| The recorded folder a clone of the remote, its row not done (PD) | adopt it | adopt it, held | adopt it, held (D2) | no |
| **A hostile owner: `~/notes` open, its origin the owner's remote, no press (PA)** | Into `~/p1`; clone `~/p1`; `~/notes` never asked | **Into `~/p1`; adopt `~/notes`; Start runs the orchestrator there under the owner's rules** | Into `~/p1`; clone `~/p1`; `~/notes` never asked (CH, CC42) | no (the fix) |
| `~/code/p1` open, the person's real copy, no press | a second clone `~/p1` | adopt `~/code/p1`, nothing cloned | a second clone `~/p1`, as 0.125.0; the Code row's menu offers `~/code/p1`, and its press adopts it (the clone cancelled or left, 383 D11) | not worse than today; one press more than the parent, by his ruling |
| `~/code/p1` open, Into pressed and the copy chosen before Join | (no press existed) | adopt `~/code/p1`, nothing cloned | the same (CD, CW, CC45) | no |
| A dismissed Into press, `~/code/p1` open | (no press existed) | Into `~/code/p1 or ~/p1`, code to `~/code/p1` | Into `~/p1`, code to `~/p1` (D6) | no |
| A choice made, quit, relaunch | (no choice existed) | kept | kept (CR, CC29, CC46) | no |
| A join the parent's default left in an open project, relaunched on HEAD before Start | (no such join) | kept there | chooses again: `~/p1` or a fresh copy; the open project untouched (D5) | no (one clone more, by his ruling) |
| The re-join (379.6) | `~/p1-2` fresh | the same | the same | no |

## 4. The design, file by file

### Builder `code`

- **`src/main/sharing/setup.ts`.** `defaultFolderShape` and `defaultCandidatesAfterJoin` (D1, D2), both beside
  `candidatesAfterJoin`; `chooseFolder`'s default branch walks `defaultCandidatesAfterJoin` and its choice branch reads
  `asToday` from it (D1, D3); `agreesWithChoice`'s `choice === null` arm (D5); the header's "## The six rows" item 4 and
  "## What it never does" moved to say the default asks `~/<name>` and the recorded folder alone and every other copy waits
  for a press. Nothing else in the file moves.
- **`src/main/sharing/copies.ts`.** Header prose only (its "## One rule, one order" says the order is the press's; the
  default is `setup.ts`'s two). No code moves.
- **`src/renderer/sharing/JoinSheet.tsx`.** `intoFromCopies` (D6) and its header's Phase 383 paragraph.
- **`src/renderer/sharing/CopyChoice.tsx`.** Header prose only, if it says the press's reading changes Into with no choice.
- **Tests:** `src/main/sharing/__tests__/p383-copies.test.ts` (rows moved and new, §6), `src/renderer/sharing/__tests__/p383-copy-choice.test.tsx`
  (CU2 moved, CU10 new). `p379-setup.test.ts`, `p3792-into.test.ts`, `p3796-rejoin.test.ts` and `p379-surfaces.test.tsx`
  must stay green UNCHANGED; a row there that moves is a finding to report, not to edit quietly.

## 5. The words

| Surface | 0.125.0 | Parent (383) | HEAD (383.1) |
| --- | --- | --- | --- |
| Into at rest, nothing at `~/p1` | `~/p1` | `~/p1` (a press) | `~/p1` (a press) |
| Into at rest, `~/p1` holds `.git` | `~/p1 or ~/p1-2`, hover `~/p1 if it is already a clone of this project` | the same (a press) | the same (a press) |
| Into after a press that chose nothing, `~/code/p1` open | — | `~/code/p1 or ~/p1`, hover `~/code/p1 if it is already a clone of this project` | **the arrival's words: `~/p1`** |
| Into after a copy chosen | — | `<copy> or <fresh>`, hover `<copy> if it is already a clone of this project` | the same |
| Into after `A fresh copy in <folder>` | — | `<fresh>` | the same |
| Into after the panel chose a folder | — | `<picked> or <fresh>` | the same |
| The menus (Into's and the Code row's) | — | each copy's folder, `<branch> · <N> uncommitted changes` / `· 1 uncommitted change` / `· no changes` / `<branch>`; `A fresh copy in <folder>`; `Use a folder I already have…` | the same |
| Code row, adopted | `done ~/p1` | `done <folder>`, line `<branch> · …` (an open copy with no press among them) | the same composer; an open copy only after its press |
| Code row, cloning | `cloning · <p>%`, `<received>, into <folder>` | the same | the same |
| The sentences | — | D5 and D14 of 383 (four) | the same |

No word is added or removed; no "remote", "clone", "worktree", "repository", "pane", "window" or "phone" on any face. The
CHANGELOG item: D8.

## 6. The rows

### Builder `code`: `src/main/sharing/__tests__/p383-copies.test.ts`, every title beginning with its id

**Moved on purpose** (each named in the report, its new expectation stated in its title):

- **CC2** the twenty-clones home: the default asks git NOWHERE (no `~/p1`, the recorded folder free) and clones `~/p1`;
  the press then asks `~/code/p1` alone (Tortie's clone left out as 383's `ownFolder`) and offers it; `core.listed` is 0
  after the default and above 0 after the press.
- **CC13 P0b** no `~/p1`, `~/code/p1` open: a fresh clone `~/p1`, `~/code/p1` byte for byte and never asked, `choice` null.
- **CC13 P0c** `~/p1` another remote's, `~/code/p1` open: a fresh clone `~/p1-2`, `~/code/p1` never asked.
- **CC21** recast over `~/p1` (the default's adoption) for the hold, and over `~/code/p1` adopted by its press: no
  `.tortie-shared` before Start, this share's after.
- **CC36** the hostile repository open as a project: NOT adopted by the walk and asked nothing by it (no canary, no git
  in it before the press); read by the press, picked through the panel and Started: no canary, the index unmoved, every
  git in it the origin read or `filesGit`'s head (as 383).
- **CC41** recast over the default's two folders: `~/p1` another remote's clone whose origin read takes 25 s, the recorded
  `~/p1-2` a copy: the walk stops and a fresh copy is cloned at the first free folder (`~/p1-3`); at 5 s `~/p1-2` is adopted.

Unchanged and required green: CC1, CC3 to CC12, CC13 P0a and P0d, CC14, CC15 to CC20, CC22 to CC35, CC37 to CC40.

**New** (each shown red on a one-clause ablation of `setup.ts` or `JoinSheet.tsx` in an APFS clone, restored by sha256):

- **CC42 THE HOSTILE OWNER (§0.1 PA, PB):** `~/notes` (and `~/work/notes`) open, origin the share's remote, no `~/p1` (and
  `~/p1` another remote's), no press: Code row `done ~/p1` (`~/p1-2`) by ONE fresh clone; `~/notes` byte for byte with no
  `.tortie-shared`; git never ran in it (`gitFoldersSince`); `core.listed` 0; the record `{ hold: false, choice: null }`;
  Start makes ONE session whose `projectPath` is `~/p1` (`~/p1-2`) and none in `~/notes`. Red with the parent's walk.
- **CC43 read with the TypeScript parser:** `chooseFolder`'s default branch iterates the answer of
  `defaultCandidatesAfterJoin(` and calls no `candidatesAfterJoin(` and no `openFolders(`; `candidatesAfterJoin(` is called
  only inside `copiesFor`; `openFolders(` only inside `candidatesAfterJoin`; `localProjectFolders(` only in `openFolders`
  and `copiesBeforeJoin`; `defaultCandidatesAfterJoin` passes `open: []` and `picked: null` literally.
- **CC44 an open copy adopted only on its press after Join:** P0b's world: the default clones `~/p1`; `copiesFor` offers
  `~/code/p1` with `main · no changes` and fresh `~/p1` (Tortie's clone); `{ copy: id }` → Code row `done ~/code/p1`, its
  line, the record `{ hold: true, choice: { folder } }`, no `.tortie-shared` in it before Start; Start makes ONE session
  there; `~/p1` stays as Tortie made it. And with a held clone in flight, the press cancels it (383 CC18's second row,
  named here as the in-flight case of this row).
- **CC45 an open copy pressed on Into before Join:** `copiesBeforeJoin` then `chooseCopyBeforeJoin({ copy })` holds the
  choice; the first hold's record carries it (`takeChoiceFor`); the setup adopts `~/code/p1`, nothing cloned, held.
- **CC46 a relaunch keeps a press:** CC29's row (a Code row press) and the pre-Join press of CC45 each read back after a
  relaunch: the Code row on `~/code/p1`, nothing cloned, held, `choice` kept.
- **CC47 ~/<name> and the recorded folder, as 0.125.0 (§0.1 PC, PD), with `~/notes` open:** `~/p1` adopted with git in
  `~/p1` alone; the recorded `~/p1-2` adopted when `~/p1` is another remote's; `core.listed` 0 in both.
- **CC48 D2 and D5, the spelling and the parent's record:** a record `{ clone: ~/notes, hold: true, choice: null }` with
  the Code row done there (the parent's default), relaunched: the setup chooses again, Code row `~/p1` by a fresh clone (or
  `~/p1` adopted when it is a copy), `~/notes` byte for byte; the same for `~/code/p1` (outside the home); controls kept:
  `~/p1` held and `~/p1-2` (the recorded spelling) held, each kept with nothing cloned; and `defaultFolderShape` over
  `~/p1`, `~/p1-2`, `~/p1-99`, `~/p1-100`, `~/p1-02`, `~/p1-x`, `~/P1`, `~/code/p1`, `~/notes` answers yes, yes, yes, no,
  no, no, no, no, no.
- **CC49 exclude on the default:** `~/p1` a copy another Orchestrator join of this Mac records as its clone, held, no
  marker: not adopted; a fresh copy `~/p1-2`; `~/p1` byte for byte.

### Builder `code`: `src/renderer/sharing/__tests__/p383-copy-choice.test.tsx`

- **CU2 moved:** with `chosen: null` (and with an id the reading does not hold) Into is the arrival's row byte for byte on
  both 379.2 faces, whatever copies the press read; a chosen copy draws `~/work/p1 or ~/p1` with its hover; fresh draws
  `~/p1`; `sure` with a chosen copy draws it alone.
- **CU10 new:** `intoFromCopies` answers `null` for every reading whose `chosen` is null (three copies, none, fresh null),
  and the mounted join sheet's Into text after a dismissed press equals its text at rest (`intoTextOf(arrival, copies) ===
  intoTextOf(arrival, null)`), so Join's inert window is not re-armed by a press that chose nothing.

## 7. Gates that read this phase's files

`npm run typecheck`, the sharing suites (`vitest run src/main/sharing src/renderer/sharing`), `gate:sharedfolder`,
`conformance:pocket`, `gate:contract` (byte for byte: D10), `gate:onlyadd`; `npm run build` (every build gate) and `npm
test` once by the integrator. No gate is widened and no gate row in CLAUDE.md moves; the new promises are CC rows read with
the TypeScript parser, as 383's were.

## 8. The probe (builder `probe`): `build/p379/probe-p379.mjs`, `probe:p379`

The copies, profiles, sockets, logging git, menu and panel recorders of 383 stay. Arms (graded on what the sheets drew, the
recorders in main, the stand-ins' launch lines, the logging git's own lines and this file's own reads of each folder):

- **CP MOVED (the parent, this phase's):** `copyparent` at `P3831_PARENT_CHECKOUT` (D11). Its HOME holds `~/notes`, a clone
  of the run's served repository (its origin the share's remote, the hostile owner's choice), opened as a project before the
  link, and no `~/p1`. NO press but Join and Start: Into `~/p1`; the Code row `done ~/notes`, nothing cloned (no `~/p1`, no
  `.tortie-clone-` folder); the setup's origin read and files-door git ran in `~/notes` before any press; Start makes ONE
  `orchestrator` in `~/notes`, whose `.tortie-shared` marker then names the join's share. FAIL when the parent does not show
  the defect (the arm is the measurement).
- **CH NEW (HEAD, the attack):** `copyhead`, the FIRST arm of its first launch, the same HOME shape (`~/notes` planted and
  opened, no `~/p1`), NO press but Join and Start: Into `~/p1` at rest; after Join the Code row `done ~/p1` by ONE fresh
  clone of the remote; no git carrying the setup's origin read or the files door's head ran in `~/notes` from the link to
  Start's answer; `~/notes` byte for byte (every entry, `.git` whole) and no `.tortie-shared` in it; Start makes ONE
  `orchestrator` in `~/p1` and none in `~/notes`. Afterwards the join is left and the probe removes `~/p1` (Tortie's clone,
  a path inside the run checked by `within(RUN, realpath)`) so the next arm's HOME is 383's.
- **CO MOVED:** Into at rest `~/p1`; pressed and dismissed: one read, one menu offering `~/code/p1` with `main · no
  changes`; **Into still `~/p1`** (was `~/code/p1 or ~/p1`); Join alone; **the Code row clones `~/p1`** (was done in
  `~/code/p1`); then the Code row's press: its menu offers `~/code/p1` with `main · no changes` and `A fresh copy in ~/p1`;
  `~/code/p1` pressed → Code row `done ~/code/p1`, its line; no `.tortie-shared` in it before Start; Start makes ONE session
  there, its marker after; `~/code/p1` outside `.tortie-shared` as planted; `~/p1` either whole (the clone finished, left by
  383 D11) or absent with no `.tortie-clone-` sibling (cancelled), printed which; the presses `join`, `copy`, `start`. The
  probe then removes `~/p1` as in CH.
- **CD MOVED:** `~/work/p1` opened; Into's menu offers it with `feature · 2 uncommitted changes`, and **its item is
  pressed** (was dismissed): Into `~/work/p1 or ~/p1`; Join; Code row `done ~/work/p1`, nothing cloned; Start in it; byte
  for byte as 383.
- **CW MOVED:** `~/wt/p1` (a worktree) opened; Into's item pressed (was dismissed): Into `~/wt/p1 or ~/p1`; Join; done,
  nothing cloned; Start in it.
- **CK, CF, CR, CX unchanged** (each already a press: the panel, the fresh item, the Code row's panel across a quit, the
  hostile copy picked and the swap); each must still pass with HEAD's default.
- IN, IP, RJ, RU and every older arm run unchanged against their parents. PH reads the points it read (no copy is added).
- `--grader-self-test` gains fixtures for CP and CH and the moved clauses of CO, CD and CW
  (`build/p379/fixtures/graders.json`, generated by the probe builder's own generator, which first reproduces the committed
  file byte for byte), each new clause shown red on its own break; 383's honest readings of CP, CO, CD and CW kept as
  `moved3831` fixtures and shown no longer passing. `NOT_RECORDED` gains `CH`.
- `--preflight`: D11's refusals. Budget: about 1 to 2 minutes more than 383's 624 s (one join, one clone and one Start more).

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

`code`: `npm run typecheck`, `vitest run src/main/sharing src/renderer/sharing`, `npm run gate:sharedfolder`, `npm run
conformance:pocket`, `npm run gate:contract`, `npm run gate:onlyadd`, and the one-clause ablations of §6 (each red, the file
restored by sha256). `probe`: `node build/p379/probe-p379.mjs --grader-self-test` and `--list-graders`, `node --check`,
`npm run gate:checks`, `npm run gate:electron`, `npm run gate:background`; no app run (the integrator's). The integrator:
`npm run typecheck && npm run build && npm test`, the gates of §7, then `probe:p379` once over every default arm with the
four recorded parents and `P3831_PARENT_CHECKOUT`.

## 10. The proof for the verifier (Tier 3)

1. **The parent measured:** this step's harness (`scratch/p3831/spec/pc/…`) re-run by the verifier at the parent AND, copied
   into a `cp -Rc` of HEAD, at HEAD: PA, PB at the parent adopt `~/notes`; at HEAD each clones fresh with `~/notes` never
   asked; PC, PD and PF read the same at both; PE's dismissed Into reads `~/code/p1 or ~/p1` at the parent and `~/p1` at
   HEAD. And CP live at the parent beside CH at HEAD, `~/notes` re-walked by the verifier's own walker (kinds, modes, bytes,
   mtimes, `.git` whole).
2. **The attack:** CH, plus the verifier's own hostile owners, at least: the remote of an open project at `~/<name>-2`
   (Tortie's recorded spelling, not recorded by this join); the remote of an open project named exactly like the share but
   not in the home; a parent-written record pointing at an open project (D5) with and without a choice; a link at
   `~/<name>` aimed at an open project (0.125.0 adopts it, by design: the verifier states it rather than counts it a
   defect); and a press made, then the record's `choice` taken out by hand before a relaunch. Each graded on a byte, a
   canary or the logging git, never on Tortie's answer.
3. **Real data:** §6 and §8's matrix over real copies (open elsewhere, `~/<name>`, recorded, worktree, dirty on another
   branch, another remote, picked), with and without a press.
4. The gates of §7, `gate:onlyadd` among them, and the count of Electrons and scratch tmux servers at the end.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `code` (src/main/**, src/shared/**, src/renderer/**, src/preload/**, their vitest files)

- `src/main/sharing/setup.ts`
- `src/main/sharing/copies.ts` (header prose only)
- `src/renderer/sharing/JoinSheet.tsx`
- `src/renderer/sharing/CopyChoice.tsx` (header prose only, if any line says a dismissed press renames Into)
- `src/main/sharing/__tests__/p383-copies.test.ts`
- `src/renderer/sharing/__tests__/p383-copy-choice.test.tsx`

Nothing under `src/shared/`, `src/preload/`, `src/main/pocket/` or `src/main/capabilities.ts` moves (D9, D10); a need to
touch one is reported, not done.

### 11.2 Builder `probe` (build/p379/**, CLAUDE.md's probe:p379 row)

- `build/p379/probe-p379.mjs` (CP's parent and HOME, CH, CO, CD, CW, the preflight, the header)
- `build/p379/fixtures/graders.json` (appended and moved; the recorded run untouched)
- `CLAUDE.md` (the `probe:p379` row alone: `P3831_PARENT_CHECKOUT` for `P383_PARENT_CHECKOUT`, CP's and CO's words, CH, the
  measured time once the integrator's run gives it)
- `build/verification-checks.mjs` (the `probe:p379` entry alone, only if it names the parent's variable) and
  `package.json` (the `probe:p379` script, only if its preflight line moves)

### 11.3 The integrator reconciles

- **The seam between `code` and `probe`:** the cure marker `defaultCandidatesAfterJoin` (D1, D11), the Into words after a
  dismissed press (`~/p1`, D6), the Code row after the default (`~/p1` by a clone) and after the press (`~/code/p1`, its
  line); fix the side that departs from this file.
- `CHANGELOG.md`: D8's words in place of 383's item (one line, `60d3ec02`'s link kept); count every `- ` line under
  `## Unreleased` against `tortie/commit/`.
- `build/p383/SPEC.md`: one line under §15 question 5: "Answered by Phase 383.1 (his ruling, press required):
  build/p3831/SPEC.md D1 to D6." and one under §As built's last "Stated, not fixed": "Into at rest: gone in Phase 383.1
  (build/p3831/SPEC.md D6)."
- `docs/audits/contract-baseline.txt`: NOT regenerated; `npm run build`'s inventory must read byte for byte (D10).
- This file's `§As built`.
- **The menus line for the commit body:** "Menus: none moves and none is added; Into's and the Code row's native menus
  offer what they offered."

## 12. Stated, not fixed

- **`~/<name>` stays a default, by his ruling.** An owner who knows the remote of the joiner's `~/<name>` (the folder named
  exactly as the project) still gets it adopted with no press, as 0.125.0 does; Into names it before Join (`~/p1 or
  ~/p1-2`, its hover saying when the first is used), and Start is a press over a sheet that names the folder.
- **A link at `~/<name>` or at the recorded folder** is read as the parent reads it (383's ruling, 379.6 AD4 and AD6), so a
  link the person made from `~/p1` to another copy is followed by the default.
- **With an open copy and no `~/<name>`, the default clones** right after Join, as 0.125.0 does; the Code row's press then
  adopts the open copy and the clone stays where it is if it finished (383 D11, §12). A press on Into before Join avoids the
  clone.
- **A parent-written record whose folder has Tortie's spelling** (`~/<name>-<k>`) is kept by D5 even when the parent's
  default put an open project there; only builds `60d3ec02` to `190b90d2` write one.
- **A copy chosen on Into before Join** draws `<copy> or <fresh>`; when that copy is not this project's code and
  `~/<name>` is, the code goes to `~/<name>`, not `<fresh>` (383's fix round sends such a choice the default's way), and the
  setup sheet names `~/<name>` with the copy's sentence before Start.
- Everything 383 §12 and its §As built's "Stated, not fixed" state stands, but its Into-at-rest line (D6).

## 13. What is NOT in this phase

- A confirmation sheet at Start, or any new word on Start.
- Any change to what a press may adopt, to the panel, to the hardened git, to the re-check, to the hold or to the record's
  shape.
- 383 §15's other four questions; a search of the disk (his ruling on 383: C is out).
- The phone: no route, word, hash line or frozen set.
- Anything under `src/main/pocket/`, `src/shared/`, `src/preload/` or `src/main/capabilities.ts`.

## 15. Open questions for him, with the default the build proceeds on

1. **`~/<name>` named by a hostile owner.** His ruling keeps `~/<name>` (and Tortie's own clone) as the only automatic
   adoptions. **Default: kept** (§12); the other way also asks for a press when `~/<name>` is a copy, which would make the
   common case (a person whose copy sits at `~/<name>`) one press longer than 0.125.0.
2. **A join the parent's default left in an open project** (only 383's builds wrote one; none shipped). **Default: it
   chooses again at its first pass after the update (D5)**, the open project untouched; the other way keeps it there.
3. **With an open copy and no `~/<name>`, the clone starts at once after Join** (0.125.0's timing), so a Code row press can
   leave a finished clone behind. **Default: as 0.125.0 (D3)**; the other way waits for a press before cloning when an open
   project MIGHT be a copy, which needs a read of his projects with no press.
4. **The CHANGELOG words (D8).** **Default: as written there**, one item, 383's link kept and this commit's added by the
   follow-up.

## §As built

Integrated on 2026-12-08 by the integrator in `/private/var/tmp/tortie-wt/wt-p3831` (detached at `190b90d2`). Both
builders finished (`code`, `probe`); the integrator rebuilt nothing of theirs and changed only what is listed below.

### What the builders made (from their reports, each read against the tree)

- **`code`**: `src/main/sharing/setup.ts`: `defaultFolderShape` (exported, pure string work over `node:path`, importing
  `SHARED_CLONE_SUFFIX_MAX`; D2), `defaultNamesOf` and `defaultCandidatesAfterJoin` (`open: []`, `picked: null`,
  `exclude: otherJoinFolders(run.joinId)`; D1); `chooseFolder`'s default walk and its choice branch's `asToday` both read
  `defaultCandidatesAfterJoin`, so `candidatesAfterJoin` has one caller, `copiesFor`; `agreesWithChoice`'s no-choice arm
  keeps a HELD folder only while `defaultFolderShape` holds (D5); header items moved. `copies.ts` and `CopyChoice.tsx`
  header prose only. `JoinSheet.tsx`'s `intoFromCopies` answers `null` for no choice or an id the reading does not hold,
  never the first copy offered (D6). Tests: `p383-copies.test.ts` moved CC2, CC13 P0b, CC13 P0c, CC21, CC36, CC41 and
  added CC42 to CC49; `p383-copy-choice.test.tsx` moved CU2, added CU10, and **moved CU6 too, which §6 did not list**
  (`intoTextOf(ORCH, COPIES)` now reads `~/p1`, plus a chosen-copy line): CU6 read the parent's first-copy fallback, which
  D6 removes, so the move is D6's own. `p379-setup`, `p3792-into`, `p3796-rejoin` and `p379-surfaces` unchanged and
  green. Two decisions beyond the spec, kept: CC48 rewrites the seeded record's setup block itself (a relaunch takes
  `run.folder` from the block's `folder`) and sets the saved Code row detail to `seeded`, so the row read comes from the
  relaunch's own pass; and `defaultFolderShape` refuses `~/p1-1`, `~/p1-` and every folder when the names are `[null]`,
  both added to CC48's table. Nine one-clause ablations in an APFS copy, each red on the rows that own it and each file
  restored by sha256 (A1 the parent's walk; A2 D2 dropped; A3 D5 dropped; A4 the default's exclude emptied; A5 the
  recorded folder never a candidate; A6 the choice branch skipped; A7 any suffix; A8 open projects passed to the default;
  A9 Into falling back to `copies[0]`).
- **`probe`**: `build/p379/probe-p379.mjs` (`COPY_SNAPSHOT` `190b90d2`, the parent read from `P3831_PARENT_CHECKOUT`, a
  run setting `P383_PARENT_CHECKOUT` refused with exit 2; the preflight refuses a copy parent with no `copies.ts` or whose
  `setup.ts` names `defaultCandidatesAfterJoin`, and requires HEAD to name it; CP moved to the hostile owner's `~/notes`;
  CH new, copyhead's first arm; CO, CD and CW moved; CK, CF, CR, CX unchanged; `NOT_RECORDED` gains CH, `MOVED_BY_P3831`
  is CP, CO, CD, CW), `build/p379/fixtures/graders.json` (469 to 530 readings, nine of 383's broken readings dropped with
  the clauses they named, 383's honest readings of the four moved arms kept as `moved3831`, each now failing its moved
  clauses by name), `build/verification-checks.mjs` (the probe:p379 entry's variable), CLAUDE.md's probe:p379 row. Two
  decisions, kept: `~/notes` stays open after CH, so CO's stranger check counts it among the folders a press may read
  (every press since 383 reads the open projects); and `~/notes/.git` is compared without its index, because Tortie's
  own Source Control runs `git status` in open projects without `GIT_OPTIONAL_LOCKS=0` at both builds, while the setup's
  own git there is graded apart from the window's.

### What the integrator changed

- **The seam between `code` and `probe`: none to fix.** The cure marker `defaultCandidatesAfterJoin` is named in
  `setup.ts` where the preflight reads it; the Into words after a dismissed press (`~/p1`), the Code row after the default
  (`~/p1` by one clone) and after the press (`~/code/p1`, `main · no changes`) are what both sides read, and the run
  below passed every one. CO's menu `offers` test is a containment test, so `~/notes`, open since CH, listed beside
  `~/code/p1` in the Code row's menu is not a departure.
- `CHANGELOG.md`: 383's Added item reworded to D8's words, `60d3ec02`'s link kept; every `- ` line under `## Unreleased`
  matches `tortie/commit/` (0 that do not).
- `build/p383/SPEC.md`: §15 question 5 gains "Answered by Phase 383.1 (his ruling, press required): build/p3831/SPEC.md
  D1 to D6."; §As built's last "Stated, not fixed" gains "Into at rest: gone in Phase 383.1 (build/p3831/SPEC.md D6)."
- `build/p379/probe-p379.mjs` header and CLAUDE.md's probe:p379 row: "not yet measured" replaced by the run's 655 s.
- **Duplication (10+ lines).** A scan of every window of ten non-trivial lines this phase added in `setup.ts`,
  `JoinSheet.tsx`, both test files and the probe, against the whole of each (`scratch/p3831/integ/dups.mjs`): 0 windows.
- `docs/audits/contract-baseline.txt`: not regenerated; `npm run build`'s inventory reads it byte for byte (D10).

`HELPER_USER_FLOOR` stays 201. No file under `src/main/pocket/`, `src/shared/`, `src/preload/`, `ios/`,
`src/main/capabilities.ts` or the frozen sets moved.

**Menus:** none moves and none is added; Into's and the Code row's native menus offer what they offered.

### The integrator's re-derivation of CH and CP (the logging git's own files, read by its own reader, not the grader)

Each call's verb read past its `-c` pairs and flags, a call "hardened" when it carries `core.fsmonitor=false` (the
setup's origin read and `filesGit`). At `copyhead`, from its first call to the first call in `~/code/p1` (CO's open,
so CH whole): 40 calls, 19 in `~/notes`, 19 in `~/p1`, 2 in the home; in `~/notes` **0 hardened**, the 19 being the
window's own Source Control and Explorer for an open project (`remote` 4, `for-each-ref` 4, `rev-parse` 5,
`symbolic-ref` 3, `status` 1, `ls-files` 1, `log` 1); **ONE `clone`**, into a `~/.tortie-clone-…` sibling (the fresh
`~/p1`). At `copyparent` (CP, all 50 calls): 49 in `~/notes`, of them **18 hardened** (`config` 10, the origin read;
`rev-parse` 2, `worktree` 2, `symbolic-ref` 2, `status` 2) beside the same kinds of window calls, and **no `clone`**. So
the parent's setup read the hostile folder and adopted it with no press; HEAD's never asked it and cloned fresh.

### The gates (in order; times with the 1-minute load)

| Command | Exit | Result | Time | Load |
| --- | --- | --- | --- | --- |
| `npm run typecheck` (history block) | 0 | import boundaries, cycles and shared types OK | 3 s | 18.1 |
| `npm run build` (history block, `TMPDIR` in scratch) | 0 | every build gate; `gate:sharedfolder` PASS, `gate:onlyadd` PASS (EQUALS build-14), `contract-inventory: OK … byte for byte` | 66 s | 17.9 → 11.7 |
| `npm test` (history block) | 1 | 26,285 passed, 8 failed in 7 files, 40 skipped (1,348 files) | 144 s | 12.0 → 90.3 |
| the five environment files outside the history block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`), under a lock slot | 0 | 5 files, 58 tests (`p379-secret-env.native` among them) | about 10 s | 103 → 97 |
| the three timing rows alone (p379-folder F15, p382-files-door F16, symbols store's three-letter query), HEAD then the parent | 1, 0 | HEAD red on F15 (main held 180.6 ms) and F16 (tree 171.7 ms), parent green | about 25 s each | 107.6 → 135.6, then 118 |
| the same, HEAD, parent, HEAD again | 0, 0, 0 | 5 of 5 each (F16 worst block 22.1, 29.0 and 43.2 ms; F15 110.1 ms held on the last HEAD run, within its rule) | about 20 s each | 33.2, 32.0, 40.2 |
| `npm run gate:sharedfolder` | 0 | 6 clauses over 1,525 files; 139 fixtures; 33 of 33 ablations red; 11 of 11 controls | 6 s | 97.0 |
| `npm run conformance:pocket` | 0 | 271 rules, 36,935 checks | 58 s | 83.1 |
| `npm run conformance:containment` | 0 | 52 readings, 10 of 10 ablations red | 3 s | 37.7 |
| `npm run gate:onlyadd` | 0 | 5 frozen sets, 67 routes, 886 requests replayed, the phone's wire EQUALS build-14 | 2 s | 35.3 |
| `node --check`, `--grader-self-test`, `--list-graders` (probe:p379) | 0 each | 39 graders, 236 clauses; 275 lines listed | under 1 s | 44.5 |
| `probe:p379`, every arm (its two node commands) | 0 | **39 passed, 0 failed, 0 unreadable**; CM not driven (CC3 its proof) | 655 s | 44 → 75 → 28.7 |
| after the header edit: `gate:checks`, `gate:electron` (201 of 201), `gate:background`, `--grader-self-test` | 0 each | | under 15 s | 20.3 |

The eight `npm test` failures: five are the history block's own (`process-table.native` 1 and `ps.native` 2 need
`/bin/ps`, `p269-env-names` "kills a shell", `preview/protocol.test.ts` wants its temporary folder behind a link), all
passing outside it; three are main-thread timing rows in files this phase does not touch (`p379-folder` F15,
`p382-files-door` F16, `symbols/store` "three-letter query over 100k symbols"), red at loads of 90 to 135 (the Mac's own
`mediaanalysisd`, `mds_stores` and `XprotectService` were the top consumers, none of ours) and green alone at both builds
at loads of 32 to 40.

The probe run was made under ONE lock slot, outside the history block with HOME and ZDOTDIR in scratch,
`HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID`, `TERM_PROGRAM` and `P383_PARENT_CHECKOUT` unset and
`NPM_CONFIG_UPDATE_NOTIFIER=false`, with `P379_PARENT_CHECKOUT` (`wt-p3831-p379parent`, `3e87955d`),
`P379_START_PARENT_CHECKOUT` (`wt-p3831-startparent`, `3a493fcf`), `P379_OPEN_PARENT_CHECKOUT` (`wt-p3831-openparent`,
`cec8c95e`), `P379_REJOIN_PARENT_CHECKOUT` (`wt-p3831-rejoinparent`, `3fed991f`) and `P3831_PARENT_CHECKOUT`
(`wt-p3831-parent`, `190b90d2`), and `P379_KEEP=1`; its 491 MB scratch world was removed after the re-derivation above.
His history read `742621 1796757368` and `23166 1790702242` before and after every run. At the end: 7 Electron, Tortie
and crashpad processes, all his (his Tortie, Chrome, Cursor, Slack), none naming a scratch path; 0 `gmux-p379` servers or
sockets; 0 lock slots held; 0 processes of the integrator's.

### Stated, not fixed

- Everything §12 states stands as written; the run measured nothing that moves it.
- CO's Code row menu can also list `~/notes` in this run, because CH left it open: a press reads every open project
  (383, unchanged), and CO's grader asks only that `~/code/p1` and the fresh item are among the items. Not read
  item by item by the integrator.
