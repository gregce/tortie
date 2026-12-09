# Phase 383 — "Would it be possible to have tortie look for any folder on their computer that shares the same git remote? As well as presenting an option of using a folder that is already had?" then "yes i do want you to queue that" — Shared Projects, Orchestrator: join with a copy of the code you already have — SPEC

Written by the spec step on 2026-12-08 in `/private/var/tmp/tortie-wt/wt-p383`, a detached worktree at origin/main
`220d6ef3` (382 and 382.1 landed unreleased, this phase queued). **`git diff 220d6ef3` in the worktree must be exactly Phase
383's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p383-parent` (`220d6ef3`), named to the probe
as `P383_PARENT_CHECKOUT`. probe:p379's four recorded parents stay as they are: `wt-p383-p379parent` (`3e87955d`,
`P379_PARENT_CHECKOUT`), `wt-p383-startparent` (`3a493fcf`, `P379_START_PARENT_CHECKOUT`), `wt-p383-openparent`
(`cec8c95e`, `P379_OPEN_PARENT_CHECKOUT`) and `wt-p383-rejoinparent` (`3fed991f`, `P379_REJOIN_PARENT_CHECKOUT`), all under
`/private/var/tmp/tortie-wt/`. The main session built the five; each `scratch/p383/main/build-<wt-name>.log` ended `exit 0`
when this step read them. Nobody edits or installs anything in any parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 383" whole: HIS RULING of
2026-12-08 (A, "Use a folder I already have…", and B, the copies among the projects Tortie already has open, are in; C, a
search of the disk, is out), the charter, the four mechanism items, the proof and "What is NOT in this phase". Then
`build/p379/SPEC.md` D2 (the disk door), `build/p3792/SPEC.md` D6 to D12 (the one folder rule, Into), `build/p3796/SPEC.md`
(D1 `sharedFolderAdmits`, D7 "after Start nothing chooses again") and `build/p382/SPEC.md` D8, D9 and its driver findings
(git with nothing to run, `src/main/sharing/files-git.ts`), each moved only where this phase's charter moves it. His
standing rulings bind: **no regression against today**; **a phone is answered as before** (no phone byte, route, hash line
or frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus only; nothing
released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(sharing): joining as an orchestrator can use a copy of the code you already have` (the entry's) |
| First body line | `Phase 383: an Orchestrator join offers the copies of the share's remote Tortie knows, and a folder the person picks` (the entry's) |
| Semver | **Minor. One Added item under `## Unreleased`**, appended to the existing `### Added` list after 382's item (§11.4). No link in the phase commit; the follow-up adds it |
| Lane | Build: Spec → Build (THREE builders, disjoint files: `main`, `renderer`, `probe`) → Integrate → Verify (Tier 3) → [Fix once → Reverify] → Commit |
| Tier | **3** (the entry's): it chooses which of the second person's folders an agent is started in and where Tortie writes `.tortie-shared/`, and it runs git in folders Tortie did not make. Budget: the gates; ONE app run (probe:p379 with the new arms beside the four recorded parents and this phase's parent, §8); real data (the per-row matrix of §8 over real copies: clean, dirty, another branch, a worktree, another remote, another share's, a link); and **TWO independent methods**: **(1) the attack** (§10.2: a candidate whose `.git/config` names an fsmonitor, a hook, filter drivers (one empty-named), an alternate-refs command and a FIFO excludes file, each writing a canary; a planted `.git` file aiming at another repository; `core.worktree` aimed elsewhere; a folder swapped for a link between the offer and Start; another share's marker written since the offer), and **(2) the parent measured**: this step's harness (§0.1, §2) re-run by the verifier at the parent and at HEAD with its own copy walker, and the parent's second clone beside an open copy reproduced LIVE (probe CP) |
| Menus | **None moves, and none is added.** File → Join a Shared Project…, Settings' Shared Projects rows (Set up, Open, Leave) reach what they reached. The Into row and the Code row each gain a press that opens a NATIVE menu through `ui:popupMenu`, and its last item opens macOS's own folder panel from main (`dialog.showOpenDialog`, folders only). No application-menu row moves (CLAUDE.md's menu rule met by naming that) |
| Contract | **Moves, on purpose, by two invoke channels.** `docs/audits/contract-baseline.txt` records invoke channel NAMES (`[ipc.invoke.channels] count=287`), the schema, `gmux.*` keys, `GMUX_*` names, smoke modes and bundle refusals. This phase adds `sharing:copies` and `sharing:chooseCopy` (count 289; the baseline sorts names, so `sharing:chooseCopy` lands after `sharing:choose` and `sharing:copies` after `sharing:confirmShare`), and APPENDS optional fields to `SharedSetup` (`copies`) and nothing to `SharedArrival`; no schema, key, env name or smoke mode. The integrator regenerates the baseline with `node build/contract-inventory.mjs --out docs/audits/contract-baseline.txt` in the phase commit and the body names the three moved lines (the count and the two channels) and why. `ablation:p313`'s anchors on `SharedArrival` (`  handle: string;\n  project: string;`) and `'sharing:copyInviteLink'` stay byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (201, `build/assert-electron-teardown.mjs:777`).** probe:p379 is extended (two copies and nine arms); no probe file is added; this step's harness is scratch and never committed |
| Phone | **Nothing moves.** No file under `src/main/pocket/`, `ios/`, `src/shared/ipc/pocket.ts` or the frozen sets is touched; `gate:onlyadd` and `conformance:pocket`'s phone rules read the tree they read at the parent |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole and are not repeated in full here: no commit, stage or stash anywhere; his checkout and
`/Users/gdc/runstory` read only; no `npm install` or `npm ci`; every command that starts no Electron and needs no `/bin/ps`
under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`); the
rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
`TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`; never Electron, a smoke or a probe under `sandbox-exec`; every
Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs` under a lock slot (`lock.sh try p383-<role>`);
`uptime` before each heavy command (wait while the 1-minute load is above 150); `df -h /System/Volumes/Data` before a build
or a probe (stop under 8 GB); `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run; no real agent,
key, network, Tailscale, ssh or `gh`; a link is an `open-url` event emitted in main; **the folder panel is never opened on
his screen: every app run answers `dialog.showOpenDialog` through main's inspector (§8), and a harness launch whose
`dialog.showOpenDialog` is still Electron's own answers a press as a cancel (D13)**; every process started is ended by pid in
a `finally`. The repository is public: "he" and "the second person", no names, no host name of his machines.

**One more rule this step found (§0.1 item 7), binding every test and the probe:** a scratch repository with many objects
committed WITHOUT `-c gc.auto=0 -c maintenance.auto=false` starts a detached `git gc --auto` that outlives the commit, runs
the repository's own configured programs after the fixture names them, and is a process the fixture started and did not
end. Every commit a test or probe makes in a fixture repository carries both settings.

## 0.1 What the parent does, run rather than read (each binds)

The harness: `scratch/p383/spec/pc/src/main/sharing/__tests__/p383-spec-parent.test.ts` (sha256 `0cbe8e99…9903f31d`), run by
the parent's own vitest 4.1.10 from inside an APFS copy of the parent's `src/`, configs and `node_modules` (`cp -Rc`; the five
key files byte for byte the parent's: `setup.ts` `5771a8e2…7642b8`, `folder.ts` `b215299f…914447`, `store.ts`
`d690aac3…2cfb6`, `clone-url.ts` `ca141ea5…a867a5`, `git/exec.ts` `028a96bb…46fdb`). REAL: `setup.ts`, `folder.ts`,
`disk.ts`, `store.ts`, `files-git.ts`, `state-files.ts`, `git/exec.ts` (wrapped only to record every folder git ran in);
`electron` mocked; the clone engine and the session core 379.6's fakes (`bare-repo.ts`) with a core whose `listProjects()`
answers planted projects and counts its asks; git the system's (Apple git 2.50.1) with `GIT_CONFIG_NOSYSTEM=1` and
`GIT_CONFIG_GLOBAL=/dev/null`; every path invented, under `<scratch>/tmp` resolved by `realpathSync`. Readings:
`scratch/p383/spec/parent-run-{1,2,3,4}.json`.

1. **P0a: `~/p1` and `~/code/p1` both clones of the share's remote, `~/other` a clone of another remote, all three open as
   projects.** Into before Join: `{ folder: '~/p1-2', existing: '~/p1' }` (`~/p1 or ~/p1-2`); recorded `~/p1-2`; Code row
   `done ~/p1`; nothing cloned; the core asked to add `~/p1`; **`listProjects()` asked 0 times**; git ran ONCE, in `~/p1`
   (`-c core.hooksPath=/dev/null -c core.fsmonitor=false config --get remote.origin.url`). `~/code/p1` was never asked about.
2. **P0b: no `~/p1`; `~/code/p1` a clone of the share's remote, open in Tortie.** Into `~/p1`; recorded `~/p1`; **Code row
   `done ~/p1` by a SECOND CLONE** (`cloned: ['~/p1']`); `listProjects()` asked 0 times; git asked nowhere; `~/code/p1` untouched
   (no `.tortie-shared`). This is the entry's defect, measured: an orchestrator working beside the person's real copy.
3. **P0c: `~/p1` a clone of another remote; `~/code/p1` open.** Into `~/p1 or ~/p1-2`; Code row `done ~/p1-2`, cloned
   `~/p1-2`; git asked once, in `~/p1`. A second clone again, with the real copy open.
4. **P0d: `~/p1` a WORKTREE (a `.git` FILE, `gitdir: …/main-p1/.git/worktrees/p1`) of a clone of the remote.** `kindAt(.git)`
   `file`, `holdsClone` false; Into `~/p1-2`; Code row `done ~/p1-2`, cloned; git asked nowhere. The parent never adopts a
   worktree.
5. **P1a, the record.** `store.ts`'s `sharedOrchestratorOf` over a block holding an unknown key `choice` answers the block
   WITHOUT it (`{ clone, give, setup, keysGen }`): the parent keeps the join and drops the key. `setup.ts`'s `setupRecordOf`
   over a setup record holding one extra key answers **null**: the parent would start that setup from the join alone,
   forgetting `started`. So anything new must ride in the orchestrator block, never in the setup record (D16).
6. **P2, git in a hostile candidate** (a repository whose `.git/config` names `core.fsmonitor`, `core.hooksPath` with five
   hooks, `filter.evil.{clean,smudge,process}` with `required=true`, the empty-named `filter..clean`,
   `core.alternateRefsCommand` and `core.untrackedCache`, `.gitattributes` `* filter=evil`, one tracked file changed in
   content, 49 changed only in their times, one untracked file; each program touches a canary):
   - **P2a, the control**: plain `git status --porcelain=v1 -z` through `runGit` (which sets `GIT_OPTIONAL_LOCKS=0`): exit
     128, canaries **`fsmonitor` and `process` written**; the index did not move.
   - **P2b, the parent's adoption read** (`config --get remote.origin.url`, hooks and fsmonitor off): exit 0, the remote
     printed, **no canary**.
   - **P2c, `filesGit` (382's composer: `FILES_GIT_HEAD`, every driver emptied, `GIT_NO_LAZY_FETCH=1`)**: `status
     --porcelain=v1 -z --ignore-submodules=all --no-renames --untracked-files=normal` exit 0, 3 records (` M f0.txt`, `??
     .gitattributes`, `?? untracked.txt`), 21 to 22 ms; `symbolic-ref --quiet --short HEAD` `main`; `rev-parse --short HEAD`
     7 characters; **no canary; the index did not move** (sha256 and mtime).
   - **P2d, the same in a 20,000-file repository**: 49, 53, 52 ms and 59, 50, 56 ms over two runs, 3 records, no canary
     (run 3, the fixture's commit made with auto gc off).
   - **P2e, a worktree**: `symbolic-ref` `feature`, status 1 record, the origin read from the worktree answers the common
     config's remote.
   - **P2f, a FIFO as `core.excludesFile`**: git is held until `runGit`'s bound and then killed (`GIT_FAILED … took too long`
     at 2,002 ms under a 2,000 ms bound). Bounded, never hung.
   - **P2g, a submodule whose own config names a filter and whose own `.gitattributes` uses it**: with
     `--ignore-submodules=all`, 0 records and no canary; without it, 1 record and no canary on Apple git 2.50.1 (382's FD8
     records a submodule's filter running on the attack lens's A1 without the flag; it stays required).
   - **P2i, what git says of four shapes** (`rev-parse --show-toplevel --absolute-git-dir --git-common-dir`, then `worktree
     list --porcelain -z`):

     | Shape | toplevel | git dir | listed by `worktree list` |
     | --- | --- | --- | --- |
     | a clone | the folder | `<folder>/.git` | yes |
     | a worktree (`.git` file) | the folder | `<main>/.git/worktrees/wt` | yes |
     | **a planted `.git` FILE** aimed at another clone's `.git` | **the folder** | `<main>/.git` | **no** |
     | **a clone with `core.worktree`** aimed elsewhere | **`<elsewhere>`** | `<folder>/.git` | yes |

     So "toplevel is the folder" alone passes a planted `.git` file, and "listed" alone passes `core.worktree`; both together
     refuse both and pass a clone and a worktree (D6).
7. **The stray (P2h, a control for P2d's run 2, where `fsmonitor` WAS written).** A 20,000-file commit made with auto gc ON,
   then `core.fsmonitor` named, then **no git of ours** for 8 s: the canary `fsmonitor` appeared (3 packs, no `gc.pid`). The
   writer was the fixture's own detached `git gc --auto`, not `filesGit`; with auto gc off (run 3) P2d wrote none. This binds
   every fixture (§0) and the attack's grading (a canary must be told from a fixture's own gc).
8. **What the tree says (read).** The link carries no remote and nothing is sent before Join (379.2 §0.1 item 4; THE CAP):
   before Join no folder can be said to be a copy of the share's remote. An Orchestrator join's setup sheet comes up in the
   joining sheet's place right after Join (`finishJoin` → `openSetupSheet`, `src/renderer/state/sharing-slice.ts:617-647`).
   The setup already reaches the session core's `listProjects()` through its `core()` seam (`SetupCore`), composed in
   `src/main/capabilities.ts:796-806` over `ownProjectsOf(core.listProjects())`, which drops joined tabs but keeps projects
   on other machines; Start's own local test is `p.machineId === undefined || p.machineId === 'local'` (`setup.ts:1768`).
   The coordinator writes `.tortie-shared/` into the record's `clone` whenever `cloneExists` (a real folder holding a `.git`
   of any kind), at the Code row's `cloneReady` and at every pull (`src/main/sharing/orchestrator.ts:1105-1157`), so at the
   parent an ADOPTED `~/<name>` gets `.tortie-shared/` before Start. `gate:sharedfolder` clause 5 lets the sharing domain take
   only `app` and the `IpcMain` type from electron, so the panel cannot be opened from `src/main/sharing/`. `conformance:pocket`
   FD8 holds every `runGit(` of `files-door.ts`, `files-git.ts` and `files.ts` to `filesGit`'s one call and every `status`
   there to `--ignore-submodules=all`. Row K5 pins `arrival.ts`'s imports.

## 1. The answer first

**One rule, one order.** The candidates for the code's folder are, in this order and no other: `~/<name>` (today's), the
folder the join recorded (today's), each LOCAL project Tortie has open (B, at most 32 asked, in the core's list order), and a
folder the person picked (A). Nothing outside that list is ever asked about (C stays out). A candidate is a COPY when its
folder is a real folder, its `.git` a folder or a file, git's toplevel is the folder itself, git's own worktree list names
it, its `.tortie-shared` is absent or this share's, and (once the remote is known) its origin is the share's remote.

**Git in a candidate runs only through one composer.** The origin read stays the parent's exact call (measured to run
nothing, P2b). Everything else (toplevel, the worktree list, the branch, the uncommitted count) goes through 382's
`filesGit`, measured to run none of the repository's programs and to write nothing (P2c, P2d, P2g), bounded by its 10 s.

**The choice is drawn twice and decided after Join.** Before Join the remote cannot be known, so the join sheet's Into row
keeps the parent's words, now naming the first copy Tortie can see by its repository's name (`~/code/p1 or ~/p1`), and
becomes a press opening a native menu: each copy with its branch and count, `A fresh copy in ~/p1-2`, and `Use a folder I
already have…`. After Join, where the remote is known, the setup sheet that comes up in the joining sheet's place draws the
same press on its Code row, over the copies that ARE the share's remote. The default is the first copy in the order, and a
fresh copy when there is none, so no clone starts while a copy exists. A choice the person made is kept in the join record
and never replaced silently.

**Nothing is written into a copy before Start, and only `.tortie-shared/` then.** An adopted copy is HELD: the coordinator
writes nothing into it until Start, so changing the choice costs nothing. Start checks the chosen copy again, by identity
and by every rule above, and refuses with a sentence if anything moved; then it writes the rules, and the orchestrator
starts on the copy's own branch with its own changes. No pull, checkout or stash, ever.

## 2. What the spec step ran

| # | Command (all under `sb.sh` in `scratch/p383/spec`) | Exit | Numbers | Time, load (1-minute) |
| --- | --- | --- | --- | --- |
| 1 | `cp -Rc` of the parent's `src/`, configs and `node_modules` into `pc/`; the five key files' sha256 compared | 0 | equal | 4.4 s, 9.6 |
| 2 | `vitest run …/p383-spec-parent.test.ts` (P0a to P2f) | 0 (11 tests; the suite's `afterAll` `rmSync` threw `ENOTEMPTY` on `p2d/hostile/.git`: the fixture's own detached gc, item 7) | `parent-run-1.json` | 18.9 s, 9.6 → 8.5 |
| 3 | the same with P2g and a retrying cleanup | 0 (12 tests) | `parent-run-2.json`; P2d wrote `fsmonitor` (item 7) | 19.3 s, 8.3 |
| 4 | `-t 'P2d\|P2h'`, the fixture's commit with auto gc off, P2h the control | 0 (2 tests) | `parent-run-3.json`: P2d no canary; P2h `fsmonitor` with no git of ours | 35.5 s, 8.3 |
| 5 | `-t 'P2i'` | 0 (1 test) | `parent-run-4.json` (item 6's table) | 1.4 s, 6.5 |

His history read `742621 1796757368` and `23166 1790702242` before the first run and after every run. No process of these
runs was left (`ps -Ao pid,ppid,command | grep p383` empty after each); the scratch `tmp/p383-spec-*` folders were removed.
No Electron, no lock slot, no build.

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **THE CANDIDATES, ONE ORDER.** `candidateFolders({ bare, recorded, open, picked, exclude })` in a new `src/main/sharing/copies.ts` answers, in order, de-duplicated by REAL path (`placeOf(…).real`) and dropping every path in `exclude`: `bare` (`<home>/<cloneName>`, today's), `recorded` (the join's recorded folder, today's; after Join only), each path of `open` (at most `COPIES_OPEN_ASKED_MAX` = 32, the core's list order), then `picked`. `exclude` is the clone and choice folders every OTHER Orchestrator join on this Mac records (so two joins never offer one copy). At most `COPIES_OFFERED_MAX` = 8 copies are OFFERED (the first eight that pass D6); `picked` is always kept when it passes, the eighth dropped for it. Nothing else is ever handed a path: no parent, sibling, child or search | the entry's mechanism 1; his ruling (C out) | the entry | CC1, CC2; probe CO |
| D2 | **The open projects: the core's own list, local only.** The source is `SetupCore.listProjects()` (the setup's existing seam, composed in `capabilities.ts` over `ownProjectsOf(core.listProjects())`, which already drops joined tabs). `copies.ts` declares `isLocalProject(p)` ONCE (`p.machineId === undefined \|\| p.machineId === 'local'`, Start's test at `setup.ts:1768`, which Start then reads through it) and `localProjectFolders(list)` = the paths of the local ones, in order. A project on another machine or a joined one never reaches `candidateFolders`. Before Join the same list reaches `copies.ts` through a seam `capabilities.ts` hands (`configureCopies({ projects })`, the same composition), because `arrival.ts`'s imports are pinned (row K5) and the sharing domain imports no session core. No new door, no cycle: `copies.ts` imports `disk.ts`, `folder.ts`, `files-git.ts`, `store.ts` and `@shared/clone-url` only, and nothing of `setup.ts`, `sessions.ts` or `arrival.ts` | §0.1 items 1 to 3 (the parent asks the list 0 times) and item 8 | the entry's mechanism 1 | CC3; probe CM (stated, vitest) |
| D3 | **What a candidate must be, read by files and git, in this order, stopping at the first no:** (a) not under `/Volumes/`, not the home itself, not `/`, not under Tortie's `userData`, and no path segment equal to `.git` or `SHARED_FOLDER_NAME` (case-insensitively, as 382's grammar compares) → else `cannot`; (b) `kindAt(folder) === 'folder'` (not a link at its last name; a link ABOVE is the place's own spelling, as `disk.ts` reads every folder) → else `cannot`; (c) `kindAt(<folder>/.git)` is `folder` or `file` (a worktree) → else `notCopy`; (d) the folder's `.tortie-shared` by `sharedFolderShape` (D4): `absent` or `this` → go on; `other` → `otherShare`; `refused` (a link, a file, a FIFO, an unreadable folder or marker) → `cannot`; (e) git (D6): toplevel is the place's real path AND the worktree list names it → else `notCopy`; (f) after Join, the parent's origin read (`isCloneOf`, unchanged) equals the share's remote → else `notCopy`; before Join, the origin's `normalizeCloneUrl(...).suggestedName` equals the clone name → else not drawn as a copy. A no at any step is final for that candidate in that reading and moves no file | the entry's mechanism 1 ("every candidate passes `sharedFolderAdmits` and `isCloneOf` before it is offered") and 2; §0.1 items 4, 6 | the entry; 379.6 D1 | CC4, CC5, CC6; probe CK, CX |
| D4 | **`sharedFolderShape(project, shareId): 'absent' \| 'this' \| 'other' \| 'refused'`** in `folder.ts`, beside `sharedFolderAdmits`, reading EXACTLY as it reads (the place, one `lstat` in a window, `markerOf`), and `sharedFolderAdmits` becomes `shape === 'absent' \|\| shape === 'this'` with its body otherwise unchanged (379.6's AD1 and AD2 over every shape stay green). `other`: a real folder whose marker reads and is not `shareId` (or `shareId` is null). Why a second answer: the panel must tell "held by another shared project" from "not a folder Tortie can use" (the entry's three sentences) | the entry's mechanism 3 | the entry; 379.6 D1 | CC7 (every 379.6 shape: shape and admits agree) |
| D5 | **The words a refusal says, main's, in `copies.ts`:** `COPY_NOT_THIS = 'That folder holds no copy of this project’s code.'`, `COPY_OTHER_SHARE = 'That folder is held by another shared project.'`, `COPY_CANNOT_USE = 'Tortie cannot use that folder.'` and Start's `COPY_CHANGED = 'That folder changed since you chose it. Choose again.'` Each a constant, each drawn as given by the sheets; no path in any of them | the entry's three; just enough words | the entry's mechanism 3 | CC8; probe CK |
| D6 | **Git in a candidate, exactly.** (1) The ORIGIN: the parent's `isCloneOfDefault` call byte for byte (`-c core.hooksPath=/dev/null -c core.fsmonitor=false config --get remote.origin.url`, 10 s, 64 KB), measured to run nothing in the hostile candidate (P2b); its first half becomes "`.git` is a folder or a file" (D3 c). (2) Everything else through ONE new function in `files-git.ts`, `copyStateOf(place)`, every call `filesGit(place, …)` (so FD8 reads it: the head, the emptied drivers, `GIT_NO_LAZY_FETCH`, `--ignore-submodules=all` on its status): `rev-parse --show-toplevel` (the toplevel; required to equal `place.real`), `worktree list --porcelain -z` (required to hold the record `worktree <place.real>`), `symbolic-ref --quiet --short HEAD` (the branch; exit 1 is a detached HEAD, read then by `rev-parse --short HEAD` and drawn as that short id), and `status --porcelain=v1 -z --ignore-submodules=all --no-renames --untracked-files=normal` (the count: its records, untracked files among them). It answers `{ toplevel: boolean, listed: boolean, branch: string \| null, changes: number \| null }`; a call that fails or exceeds its bound answers null for its field, never throws to the caller, and logs nothing (FD13). Measured: P2c, P2d (49 to 59 ms at 20,000 files), P2e, P2g, P2i. **Weighed and refused:** reading `HEAD`, a worktree's `.git` file, `commondir` and packed refs as files (a second reader of git's formats, against "assemble, never reimplement", and it cannot give an honest count without reimplementing the index and stat walk git runs, which `filesGit` was measured to run with nothing of the repository's). **Bounds:** each call `SHARED_FILES_GIT_MS` (10 s, its own); one reading of all candidates at most `COPIES_READ_MS` = 20 s, past which an unread candidate is not offered in that reading. Candidates are read ONE AT A TIME (one git at a time, his machine) | the entry's mechanism 2; §0.1 items 6, 7 | the entry; 382 D9 | CC9 to CC12 (over the hostile fixture: no canary, index unmoved); the attack §10.2 |
| D7 | **The default: the first COPY in the order, else a fresh copy.** After Join (remote known), `chooseFolder` walks D1's order; the first candidate passing D3 (a) to (f) is adopted; else the fresh folder (the recorded folder when free, else the first free, as today). So wherever the parent adopted `~/<name>` HEAD adopts it (it is first), and where the parent cloned while an open project was a copy (P0b, P0c) HEAD adopts that project and clones nothing. **A choice the person made (D9) replaces the default** and is never replaced by it | the entry's mechanism 3 ("the default is the first adoptable copy … a fresh copy when there is none") | the entry | CC13, CC14; probe CO |
| D8 | **Before Join: the copies Tortie can name, by the repository's name.** `copiesBeforeJoin(name, home)` (setup.ts, beside `intoOf`, so the one rule lives in one file) reads D1's candidates with `recorded` and the remote absent, each through D3 with step (f) the NAME test and step (d) asked with no share (379.6 D4: no marker can be this join's before Join). The Into row's resting words stay the parent's composer: `intoEither(<first copy>, <fresh>)` with `intoExistingNote(<first copy>)` as its hover, or `<fresh>` alone when Tortie names no copy. So with no open project that names this repository, and `~/<name>` as the parent saw it, Into is the parent's byte for byte; with `~/code/p1` open it reads `~/code/p1 or ~/p1`, and its hover `~/code/p1 if it is already a clone of this project`. **Weighed and refused:** (a) listing every open repository before Join (noise, and untrue: most are not this project); (b) no copies before Join (a fresh clone would start the moment the remote is known, before the person could pick their copy, which is the waste the entry exists to stop); (c) asking the door for the remote before Join (THE CAP). **Stated (§12):** a copy whose repository is named otherwise than the project is not named before Join; after Join it is a copy by its remote and the setup sheet, in front by then, shows it chosen | §0.1 item 8; 379.2 D7; no regression | the entry's mechanism 3 | CU1, CU2, CC15; probe CO, IN unchanged |
| D9 | **The two presses.** Both sheets draw ONE component, `CopyChoice` (`src/renderer/sharing/CopyChoice.tsx`): a button whose text is the current choice (Into: D8's words; the Code row: the chosen folder) and whose press asks main `sharing:copies` ONCE and opens a NATIVE menu through `ui:popupMenu` at the button's corner: each offered copy (label its folder, `sublabel` `<branch> · <N> uncommitted changes` / `<branch> · no changes` / `<branch>` when the count is unknown), a separator, `A fresh copy in ~/p1-2` (absent when no folder is free), `Use a folder I already have…`. The answer is sent as `sharing:chooseCopy` with `{ copy: <id> }`, `{ fresh: true }` or `{ pick: true }`; dismissed sends nothing. Before Join it names the arrival's `handle`; after Join the `joinId`. **Never from an effect, a timer or a push**: a press alone opens the menu and the panel. **The renderer never sends a path**: a copy is an opaque id main minted for that reading (16 hex), a stale id answers the copies again with no sentence, and a picked folder comes from main's panel. Before Join a choice is held beside the link in main (D10) and carried into the join's record at its first hold; after Join it is the setup's (D11). Escape, Return and the inert window of the join sheet (378 D23) are unchanged; the inert window re-arms when the Into text changes, since that is what Join would mean | native menus only; the entry's mechanism 3 | CLAUDE.md UI rules | CU3 to CU7; probe CK |
| D10 | **The panel, from main, on a press.** `capabilities.ts` hands `copies.ts` one seam, `pickFolder(): Promise<string \| null>`, composed as `dialog.showOpenDialog(<the focused window>, { properties: ['openDirectory'], defaultPath: homedir(), buttonLabel: 'Use', message: 'Choose your copy of <name>.' })` called as a MEMBER at the press (never a held reference, so a probe's replacement through the inspector is what runs); never `createDirectory`, `showHiddenFiles`, `treatPackageAsDirectory` or `multiSelections`. `sharing:chooseCopy` with `{ pick: true }` is the ONE caller. The picked folder is held to EVERY rule of D3 (before Join with the name test, after Join with the remote) and answers the copies with the pick chosen, or with one of D5's sentences and the choice unchanged; a cancel changes nothing and says nothing. The sharing domain still names no `dialog` (`gate:sharedfolder` clause 5) | the entry's mechanism 3; §0.1 item 8 | the entry | CC16, CC17; probe CK |
| D11 | **After Join, until Start, the choice may change; after Start nothing chooses again** (379.6 D7 kept). A press on the Code row's button: a copy → the Code row is done in it at once, nothing cloned, nothing written; fresh → the clone starts (a clone in flight for another choice is cancelled first through the engine, which removes its temporary sibling); pick → D10. A clone Tortie already finished for an earlier fresh choice stays where it is (Tortie's own clone, as a Leave leaves it; §12). After Start `sharing:chooseCopy` for that join answers null and the Code row draws no button | 379.6 D7; the entry's mechanism 3 | the entry | CC18, CC19 |
| D12 | **HELD: nothing is written into an adopted copy before Start.** The orchestrator block gains `hold?: true` (D16), set by the setup when its Code row is done in a folder it ADOPTED and cleared at Start (D14); the coordinator (`orchestrator.ts`'s `ensureMemberFolder` and `materializeMember`) writes and serves nothing for a member whose block holds `hold`, reconciling it like `clone`. So the default adoption, and every change of choice before Start, writes nothing into the person's folder; at the parent `~/<name>` received `.tortie-shared/` at adoption (§0.1 item 8), and at HEAD it receives it at Start, which is less, not more. A fresh clone is not held (Tortie made it; today's timing). A parent reading a HEAD record ignores `hold` (P1a) and writes as it always did | "a passed-over one is never written"; the entry's mechanism 4 | the entry | CC20, CC21; probe CO, CD |
| D13 | **A harness launch never opens a real panel.** The `pickFolder` seam answers null, logging one word, when `isHarnessLaunch(process.env)` and `dialog.showOpenDialog` is still the function `capabilities.ts` captured when it loaded; a probe that replaced it through main's inspector gets its recorder | his rule: never open a native panel on his screen | the brief | CC22; probe RUN (no panel recorded but the recorder's) |
| D14 | **Start checks the chosen copy again, and refuses with a sentence if it moved.** For a held (adopted) folder, before anything is recorded: D3 (a) to (f) again over the share's remote, then the folder's identity (`holdFolder` of its place: device and inode, released in a `finally`) compared with the identity the setup read when it chose it in this process (a relaunch reads it at its first pass); a failure answers `{ ok: false, sentence }` with `COPY_CHANGED` for a folder gone, turned into a link or of another identity, and D5's sentence otherwise; nothing is recorded, written or created, and the Code row stays on that folder with the button, so the person chooses again. **Never another folder chosen silently.** After the re-check's last await, nothing is awaited before `recordRules`, the block's `hold` cleared (`saveJoin`), `writeRules` and `deps.cloneReady`, in that order; then the project add and the create as today | the entry's mechanism 3 ("re-checked at Start and refused with a sentence") | the entry | CC23 to CC26; probe CX |
| D15 | **What Start writes in a copy: only `.tortie-shared/`.** No `pull`, `fetch`, `checkout`, `switch`, `stash`, `reset`, `merge`, `add`, `commit` or `clean` is composed anywhere this phase touches; the session is created with `projectPath` the copy's folder, so the orchestrator starts on the copy's own branch with its own changes. `ensureSharedFolder` writes its `.gitignore` (`*`) inside `.tortie-shared/`, so the copy's status does not move (measured by the probe, CD). The session itself writes what Claude Code (and SpecStory, when the person's capture default is on) write in any project, as at the parent for an adopted `~/<name>` (§12) | the entry's mechanism 4 | the entry | CC27 (the verbs, read with the TypeScript parser over the files this phase touches); probe CD |
| D16 | **The record.** `SharedOrchestratorRecord` (store.ts) gains two OPTIONAL fields, read field by field like the rest and a block with either malformed dropped whole as today: `choice?: { folder: string } \| { fresh: true }` (the person's choice; absent means Tortie's default; `folder` held to `isCloneFolder`) and `hold?: true`. NEVER in the setup record (P1a: the parent would read it as null and forget `started`). `sessions.ts` writes `choice` into the block it makes at the first hold, from the choice held beside the link (D9), and `updateOrchestratorJoin` carries both through every later write. **A join from before this phase** has neither: its Code row, its folder and its `started` read as today (379.6 D7's done-row rule), and its default is D7's. **A downgrade** to the parent keeps the join and drops both keys (P1a), and the parent writes `.tortie-shared/` into the recorded folder as it always did | the entry's mechanism 3 ("kept in the join record"); §0.1 item 5 | the entry | CC28 to CC30; probe CR |
| D17 | **One log line per reading, no path.** `copies.ts` logs at most one line per reading, `the setup read <n> copies` with the count, and the setup keeps 379.6's `passed over` line; no path, no branch, no origin (setup header; `gate:sharedfolder` clause 4) | the setup header | CLAUDE.md | CC31 |
| D18 | **No word is the phone's, and the phone is answered as before.** The words live in `copies.ts` (sentences) and `sharing-copy.ts` (three labels); none says phone; `conformance:pocket` RA3 reads `sharing-copy.ts` and stays green; nothing under `src/main/pocket/` moves | his standing ruling | the brief | the gates |

## 3.1 No regression against today, scenario by scenario (the parent is `220d6ef3`)

| Scenario | Parent | HEAD | Worse? |
| --- | --- | --- | --- |
| Nothing at `~/p1`, no open copy | Into `~/p1`; clone `~/p1`; `.tortie-shared` at the clone | the same, byte for byte (Into, the arrival, the clone) | no |
| `~/p1` a clone of the remote | Into `~/p1 or ~/p1-2`; adopt `~/p1`; `.tortie-shared` at adoption | Into the same; adopt `~/p1`; `.tortie-shared` at Start (D12) | no (less written earlier) |
| `~/p1` another remote's clone, its name `p1` | `~/p1 or ~/p1-2`; clone `~/p1-2` | the same | no |
| `~/p1` another repository named otherwise | `~/p1 or ~/p1-2`; clone `~/p1-2` | `~/p1-2`; clone `~/p1-2` | no (more exact) |
| `~/code/p1` open, a copy (P0b) | Into `~/p1`; a SECOND clone `~/p1` | Into `~/code/p1 or ~/p1`; adopt `~/code/p1`, nothing cloned | no (the fix) |
| `~/code/p1` open, its repository named otherwise | a second clone | Into `~/p1`; after Join the setup sheet shows `~/code/…` chosen, nothing cloned | no; Into less exact than the setup in this one case (§12) |
| A worktree at `~/p1` (P0d) | clone `~/p1-2` | adopt `~/p1` (D3 c, D6) | no |
| A copy not open and not at `~/p1` | a second clone | a second clone by default; `Use a folder I already have…` before or after Join adopts it | no |
| The re-join (379.6) | `~/p1-2`, fresh | the same (`~/p1`'s marker is another share's: D3 d) | no |
| A join made by the parent, relaunched on HEAD | as recorded | as recorded (D16); a not-done Code row walks D7's order, so it may adopt an open copy instead of cloning again | no (nothing written before Start) |

## 4. The design, file by file

### Builder `main`

- **`src/main/sharing/copies.ts` (new).** D1 to D3, D5, D6's caller, D10's seam, D17. Exports: `COPIES_OPEN_ASKED_MAX`,
  `COPIES_OFFERED_MAX`, `COPIES_READ_MS`, the four sentences, `isLocalProject`, `localProjectFolders`, `candidateFolders`,
  `readCandidate(folder, want: { shareId: string | null; remote: string | null; repoName: string | null }, ask: { isCloneOf;
  originName }) → Promise<CopyReading>` (`{ folder, verdict: 'copy' | 'notCopy' | 'otherShare' | 'cannot', identity: { dev,
  ino } | null, branch, changes }`), `configureCopies({ projects, pickFolder, home })`, the pre-Join choice slot keyed by the
  arrival handle (`holdChoiceFor(handle, choice)`, `takeChoiceFor(handle)`, emptied when the slot's link leaves it), and the
  id map of the current reading. It reaches the disk only through `disk.ts` (`placeOf`, `kindAt`, `holdFolder` with
  `release()` in a `finally`) and `folder.ts` (`sharedFolderShape`), git only through `files-git.ts` and the origin read it is
  handed; it imports nothing from electron.
- **`src/main/sharing/files-git.ts`.** D6: `copyStateOf(place)`, its four `filesGit(` calls, its header's second paragraph
  ("and since Phase 383, the second Mac's reading of a copy it may adopt"). `filesGit`, `FILES_GIT_HEAD` and everything
  else unchanged.
- **`src/main/sharing/folder.ts`.** D4: `sharedFolderShape`; `sharedFolderAdmits` reads through it.
- **`src/main/sharing/setup.ts`.** `holdsClone` keeps its name and widens to "a `.git` folder or file" (D3 c) — or a new
  `holdsRepository` beside it with every caller moved, the builder's choice named in the report; `cloneFolderPlan` and
  `chooseFolder` walk D1's order through `copies.ts` (D7); `intoOf` unchanged in its answer (the arrival stays the parent's,
  D8); `copiesBeforeJoin(name, home)` (D8); `copiesFor(joinId)` and `chooseCopy(joinId, press)` (D9, D11); the run gains
  `choice`, `hold` and the chosen folder's identity; `advanceCode` honours the choice and the hold (D11, D12), and its
  379.6 done-row rule stays; `startOnce` gains D14's re-check and order; `SharedSetup.copies` composed in `setupOf` before
  Start once the remote row is done; Start's local test through `isLocalProject`; the header's "## The six rows" item 4 and
  "## What it never does" moved to name the candidates, the one composer and the hold.
- **`src/main/sharing/store.ts`.** D16: the two optional fields, read whole.
- **`src/main/sharing/orchestrator.ts`.** D12: `hold` read from the joins beside `clone`; no write or spool for a held member.
- **`src/main/sharing/sessions.ts`.** D16: the block made at the first hold carries `choice` from the slot through a seam it
  is handed (`deps.takeCopyChoice(handle)`, composed by `capabilities.ts`), never by importing `copies.ts` if a row pins its
  imports (read `p379-integration.test.ts` first and name what you found).
- **`src/main/sharing/ipc.ts`.** The two handlers (D9), each bounding its input (`handle` 32 hex or `joinId` through the
  setup's `idOf`; `choice` exactly one of the three shapes; the id 16 hex) and handing the orchestrator port; the port
  interface gains `copies(input)` and `chooseCopy(input)`.
- **`src/main/capabilities.ts`.** `configureCopies` with the projects composition and D10's `pickFolder` (D13's guard);
  the port's two members; `sessions.ts`'s `takeCopyChoice` seam.
- **`src/shared/ipc/sharing.ts`.** Appended: `SharedCopy { id; folder; branch: string | null; changes: number | null }`,
  `SharedCopies { copies: SharedCopy[]; fresh: string | null; chosen: string | null /* an id, 'fresh', or null for
  Tortie's choice */; sentence: string | null; sure: boolean /* false before Join */ }`, `SharedCopyPress = { copy: string }
  | { fresh: true } | { pick: true }`, `SharedSetup.copies?: SharedCopies` (APPENDED, present only before Start once the
  remote is known), and the two channels in `SharingInvokeChannelMap`: `'sharing:copies': { req: [input: { handle: string }
  | { joinId: string }]; res: SharedCopies | null }` and `'sharing:chooseCopy': { req: [input: ({ handle: string } | {
  joinId: string }) & { choice: SharedCopyPress }]; res: SharedCopies | null }`. Nothing above them edited.

### Builder `renderer`

- **`src/renderer/sharing/CopyChoice.tsx` (new).** D9: the button, the one read of `sharing:copies` at the press, the native
  menu, `sharing:chooseCopy`; its sentence drawn under the rows by the sheet that mounts it (`sharing-sentence`).
- **`src/renderer/sharing/JoinSheet.tsx`.** The Into row's value becomes `CopyChoice` for an Orchestrator link whose Into
  names a folder; its resting text is `joinRowsOf`'s, the first copy and fresh folder taken from the copies once read
  (D8), else the arrival's as today; the inert window keyed on the drawn Into text too.
- **`src/renderer/sharing/SetupSheet.tsx`.** Before Start, the Code row's right-hand words become `CopyChoice` over
  `setup.copies` when present; after Start, plain text as today.
- **`src/renderer/sharing/sharing-copy.ts`.** Three labels (§5) and the sublabel composer.
- **`src/preload/sharing.ts`.** Two members, `copies(input)` and `chooseCopy(input)`, each `invoke('sharing:…', input)`.

## 5. The words

Resting faces gain NO word: Into keeps `intoEither` and `intoExistingNote` (379.2); the Code row keeps its folder. Behind
the press (the native menu): each copy's folder, its sublabel `<branch> · <N> uncommitted changes` (`1 uncommitted
change`), `<branch> · no changes` or `<branch>`; `A fresh copy in <folder>`; `Use a folder I already have…`. The panel:
button `Use`, message `Choose your copy of <name>.` The sentences: D5's four. The Code row of an adopted copy keeps `done
<folder>` and its `sub` reads the same `<branch> · …` composer. No "remote", "clone", "worktree", "repository", "pane",
"window" or "phone" on any face.

## 6. The rows

### Builder `main`: `src/main/sharing/__tests__/p383-copies.test.ts` (new), every title beginning with its id

Every fixture invented, under a `realpathSync` scratch, git with `GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL=/dev/null` and
every commit with `-c gc.auto=0 -c maintenance.auto=false`; the clone engine and the core are 379.6's fakes
(`bare-repo.ts`), the core's `listProjects()` answering planted projects (local, `machineId: 'local'`, a remote machine's
and a `share:` one).

- **CC1** the order: `bare`, `recorded`, open (list order), `picked`; de-duplicated by real path (a link to `~/code/p1` open
  as a second project is one candidate); `exclude` drops another join's folders; at most 32 open asked, 8 offered, `picked`
  kept.
- **CC2** nothing outside the list: the git wrapper (as 379.6's) records every folder git ran in; over a home holding twenty
  clones of the remote, only the candidates appear.
- **CC3** local only: a remote machine's project and a joined one at the same path as a copy are never asked or offered;
  `isLocalProject` declared once (read with the TypeScript parser) and read by Start.
- **CC4 to CC6** D3 per step: `/Volumes/…`, the home, a path through `.git` or `.tortie-shared`, a link at the folder, a
  file, no `.git`, a `.git` link, this share's marker (adopted), another's (`otherShare`), each refused shape (`cannot`), a
  planted `.git` file (`notCopy`), `core.worktree` elsewhere (`notCopy`), another remote (`notCopy`), a worktree (`copy`).
- **CC7** `sharedFolderShape` over every 379.6 shape agrees with `sharedFolderAdmits` and writes nothing.
- **CC8** the four sentences, equal to the constants, drawn as given.
- **CC9 to CC12** `copyStateOf` over §0.1 item 6's hostile fixture: no canary of seven, the index's sha256 and mtime unmoved,
  the branch, a detached HEAD's short id, the count; a FIFO `core.excludesFile` answers `changes: null` within the bound; and
  READ with the TypeScript parser: every git call of `copies.ts` and `copyStateOf` is `filesGit(` or the handed origin read.
- **CC13, CC14** the default: P0b and P0c's worlds adopt `~/code/p1`, nothing cloned; P0a adopts `~/p1`; nothing is a copy →
  fresh, cloned as the parent.
- **CC15** before Join: `copiesBeforeJoin` names `~/code/p1` by its repository's name, not `~/other`, not a remote project;
  with none, the parent's `intoOf` answer unchanged.
- **CC16, CC17** the panel: the seam called exactly once per `{ pick: true }`, with `properties` exactly `['openDirectory']`;
  each D5 answer; a cancel changes nothing.
- **CC18, CC19** changing the choice before Start (copy → fresh cancels nothing written, starts the clone; fresh in flight →
  copy cancels it, its temporary sibling gone); after Start `chooseCopy` answers null.
- **CC20, CC21** the hold: an adopted copy holds no `.tortie-shared` before Start (the coordinator handed the record) and
  holds it after; a fresh clone gets it at `cloneReady`, as today.
- **CC22** the harness guard: under a harness environment with `dialog.showOpenDialog` the captured function, a pick
  answers as a cancel and the seam is not reached; with it replaced, the replacement is called once; read with the
  TypeScript parser, `showOpenDialog` is named under `src/main` for this phase only in `capabilities.ts`'s seam, as a member.
- **CC23 to CC26** Start's re-check: the folder deleted, made a link, replaced by another clone (identity), given another
  share's marker, its origin changed: each refused with its sentence, nothing recorded (no confirm record written), no
  session, the folder byte for byte; nothing awaited between the re-check and `recordRules` (read with the parser).
- **CC27** the verbs: no `pull`, `fetch`, `checkout`, `switch`, `stash`, `reset`, `merge`, `add`, `commit`, `clean` composed in
  `copies.ts`, `files-git.ts` or `setup.ts`.
- **CC28 to CC30** the record: `choice` and `hold` read whole and dropped whole when malformed; a parent-shaped block reads
  as today; a relaunch (the run forgotten, the record read back) keeps a chosen copy and a chosen fresh copy.
- **CC31** the log: at most one `the setup read <n> copies` a reading, no path.

Moved on purpose, named in the report: `p3792-into.test.ts` and `p3796-rejoin.test.ts` rows that read `holdsClone`'s
"folder only" (P0d's worktree is now a candidate), `p379-setup.test.ts`'s adoption rows where the hold moves when
`.tortie-shared` is written, `p379-orchestrator.test.ts` for `hold`, `p379-registrar.test.ts` for two channels.

### Builder `renderer`: `src/renderer/sharing/__tests__/p383-copy-choice.test.tsx` (new)

- **CU1, CU2** `joinRowsOf`: no copies → the parent's rows byte for byte (both 379.2 faces); copies → `~/code/p1 or ~/p1` and
  its hover.
- **CU3** a press reads `sharing:copies` once and opens `ui:popupMenu` once; nothing read before the press; no DOM menu.
- **CU4** the menu's items, in order, with sublabels; no fresh item when `fresh` is null.
- **CU5** each answer sends exactly one `chooseCopy` of the right shape; a dismissal sends nothing; no path is ever sent.
- **CU6** the join sheet's inert window re-arms when the Into text changes; Return and Escape as before.
- **CU7** the setup sheet: the Code row's button before Start, plain text after; the sentence drawn under the rows.

## 7. Gates that read this phase's files

`gate:sharedfolder` (the whole domain: `copies.ts` takes nothing from electron, reaches the disk through `disk.ts`, `holdFolder`
released in a `finally` (5g), git through `runGit` only via `filesGit` and the origin read (1)); `conformance:pocket` (FD8 to
FD13 over `files-git.ts`, RA3 over `sharing-copy.ts`, EA5 over `setup.ts`, PR and WB rules over `ipc.ts`); `gate:contract`
(moves, D-table Contract row); `conformance:containment` (unchanged file, run because the entry names it); `gate:onlyadd`
(must not move); the setup's vitest (`p379-setup`, `p3792-into`, `p3796-rejoin`, `p383-copies`); `conformance:phonecopy` is
NOT required (no word is the phone's, D18). No gate is widened: the new promises are held by CC rows read with the
TypeScript parser, as 379.6's AD8 held its own.

## 8. The probe (builder `probe`): `build/p379/probe-p379.mjs`, `probe:p379`

Two joiner copies more, one launch each, after `rejoinparent`, one at a time while the owner runs, each HOME planted before
its link (every clone made with `-c gc.auto=0 -c maintenance.auto=false`; origin the run's https remote): `copyparent` at
THIS phase's parent (`P383_PARENT_CHECKOUT`, a built `220d6ef3`, or exit 2 when CP is asked) and `copyhead` at HEAD;
profiles `copyparent-profile` and `copyhead-profile`, sockets on two letters no other copy uses (`c` and `d` proposed), each
named as its launch's `tmuxSocket`. A `git` wrapper first on each copy's app PATH logs every call's cwd and argv to the run
folder and execs `/usr/bin/git` (`runGit` spawns git by its bare name, `src/main/git/exec.ts:111`; probe:p371's `build/p371/stand-in.zsh` is the precedent), so "git ran only where and how D6 says" is read from outside the app. The panel is answered
by replacing `dialog.showOpenDialog` in main through the inspector with a recorder that logs its window and options and
answers a scripted folder or a cancel; `ui:popupMenu` is answered by the run's script as probe:p3782 answers it. New arms:

- **CP** (parent): `~/code/p1` a copy, opened as a project before the link; Into `~/p1`; Join; the Code row clones a second
  copy into `~/p1`; `~/code/p1` byte for byte (every entry outside and inside `.git`), git never ran in it.
- **CO** (HEAD, the same HOME shape): Into `~/code/p1 or ~/p1`; Join; the setup sheet's Code row `done ~/code/p1`, sub `main ·
  no changes`; NO `~/p1` made; no `.tortie-shared` in `~/code/p1` before Start (D12); Start makes ONE session whose folder is
  `~/code/p1`; `.tortie-shared` there after.
- **CD** (HEAD): `~/code/p1` on branch `feature` with two changes (one tracked, one untracked): the menu's sublabel `feature ·
  2 uncommitted changes`; Start; every file outside `.tortie-shared/` byte for byte; `.git`'s HEAD, refs, config and
  `git status --porcelain=v1` equal before and after; the git log holds no verb of D15's list.
- **CK** (HEAD, after Leave of CO's join and a fresh link): the panel answered with (1) a clone of another remote →
  `That folder holds no copy of this project’s code.`; (2) a copy holding another share's marker → `That folder is held by
  another shared project.`; (3) a copy whose `.tortie-shared` is a link → `Tortie cannot use that folder.`; (4) a link to a
  copy → `Tortie cannot use that folder.`; (5) a cancel → nothing; (6) `~/work/p1`, a copy not open → chosen, then Join and
  Start in it, nothing cloned; every answer's options exactly `['openDirectory']`.
- **CW** (HEAD): a worktree `~/wt/p1` of `~/code/p1`, the only one open: offered with `feature`, adopted, Start in it.
- **CF** (HEAD): `~/p1` a copy; `A fresh copy in ~/p1-2` chosen before Join → cloned `~/p1-2`, `~/p1` byte for byte.
- **CR** (HEAD): a choice made on the setup sheet, quit, relaunch: the sheet draws the same choice and Start uses it.
- **CX** (HEAD, the attack): a copy whose `.git/config` names §0.1 item 6's programs and a FIFO excludes file, each touching a
  canary in the run folder, chosen and Started: no canary; then, a second join, the chosen copy swapped for a link to
  another copy between the offer and Start: Start answers `That folder changed since you chose it. Choose again.`, no
  session, nothing written in either folder.
- **CM** (stated, not driven): a project on another machine is never offered; the run has no second machine, and CC3 is its
  proof, printed as `notDriven` beside JO's.

The existing arms run unchanged against their four parents: IN, IP and RJ (Into's two faces) must read byte for byte as
recorded, because the joiner homes there open no other copy. PH reads one more point after the two copies. `--grader-self-test`
gains fixtures for every new grader (`build/p379/fixtures/graders.json`), each shown red on its own break; `--preflight`
refuses when `P383_PARENT_CHECKOUT` is asked for and absent or unbuilt. Budget about 4 to 6 minutes more than 379.6's 503 s.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

`main` and `renderer`: `npm run typecheck`, `npm test -- <their files>` then `npm test` once, and for `main`
`npm run gate:sharedfolder`, `npm run conformance:pocket`, `npm run gate:contract` (expected red until the integrator
regenerates; say so). `probe`: `node build/p379/probe-p379.mjs --grader-self-test` and `--list-graders`, `node --check`, and
`npm run gate:checks`. The integrator: the full battery (`npm run typecheck && npm run build && npm test`), the gates of §7,
then `probe:p379` once over every default arm plus CP to CX.

## 10. The proof for the verifier (Tier 3)

1. **The parent measured**: this step's harness re-run at the parent AND at HEAD (copy it into a `cp -Rc` copy of each, as
   §0.1), every P0 row compared, and CP live at the parent beside CO at HEAD, `~/code/p1` re-walked by the verifier's own
   walker (kinds, modes, bytes, mtimes, `.git` whole).
2. **The attack**: CX's canaries and swap, plus the verifier's OWN hostile fixtures, at least: a `.git` file aimed at
   another of the person's clones; `core.worktree`; `include.path` to a FIFO; an alternate-refs command; a hook path in
   `core.hooksPath` written AFTER the offer; another share's marker written between the offer and Start; a folder made
   unreadable. Each graded on a canary or a byte, never on Tortie's own answer.
3. **Real data**: the per-row matrix of §8 over real copies (clean, dirty, another branch, a worktree, another remote,
   another share's, a link, a picked folder).
4. The gates of §7, `gate:onlyadd` among them, and the count of Electrons and scratch tmux servers at the end.

## 11. The three builders' files, and what the integrator reconciles

### 11.1 Builder `main` (src/main/** and src/shared/**, their vitest files)

- `src/main/sharing/copies.ts` (new)
- `src/main/sharing/files-git.ts`
- `src/main/sharing/folder.ts`
- `src/main/sharing/setup.ts`
- `src/main/sharing/store.ts`
- `src/main/sharing/orchestrator.ts`
- `src/main/sharing/sessions.ts`
- `src/main/sharing/ipc.ts`
- `src/main/capabilities.ts`
- `src/shared/ipc/sharing.ts`
- `src/main/sharing/__tests__/p383-copies.test.ts` (new)
- `src/main/sharing/__tests__/{p379-setup,p3792-into,p3796-rejoin,p379-orchestrator,p379-registrar,p379-integration}.test.ts`
  and `bare-repo.ts`, only where §6 moves them, each named in the report

### 11.2 Builder `renderer` (src/renderer/**, its vitest files, the preload member)

- `src/renderer/sharing/CopyChoice.tsx` (new)
- `src/renderer/sharing/JoinSheet.tsx`
- `src/renderer/sharing/SetupSheet.tsx`
- `src/renderer/sharing/sharing-copy.ts`
- `src/renderer/sharing/sharing.css` (only if the button needs a rule; tokens only)
- `src/preload/sharing.ts`
- `src/renderer/sharing/__tests__/p383-copy-choice.test.tsx` (new)
- `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` and `p3792-*.test.tsx` only where Into's element moves, named

### 11.3 Builder `probe` (build/p379/**, its package.json and verification-checks entries, CLAUDE.md's probe:p379 row)

- `build/p379/probe-p379.mjs`
- `build/p379/fixtures/graders.json` (the recorded run untouched; the new arms in `NOT_RECORDED`)
- `package.json` (the `probe:p379` script only if its preflight line moves)
- `build/verification-checks.mjs` (the `probe:p379` entry alone)
- `CLAUDE.md` (the `probe:p379` row alone: the two copies, the nine arms, `P383_PARENT_CHECKOUT`, the measured time)

### 11.4 The integrator reconciles

- **The seam between `main` and `renderer`** is `src/shared/ipc/sharing.ts` (main's) and `src/preload/sharing.ts`
  (renderer's): the preload's two members must name the two channels exactly; fix the side that departs from §4.
- **The seam between `main` and `probe`** is the words (§5, D5) and the folders the probe grades.
- `docs/audits/contract-baseline.txt` regenerated (the count and two channels), named in the commit body.
- `CHANGELOG.md`, under `## Unreleased` → `### Added`, after 382's item:
  `- Joining a project as an orchestrator can now use a copy of its code you already have, one Tortie has open or one you pick, instead of cloning another; nothing in your copy changes but Tortie's own shared folder`
  (no link; the follow-up adds it).
- No CLAUDE.md gate row moves (no gate widened, §7); the probe row is the probe builder's.
- This file's `§As built`, and `build/p3792/SPEC.md` D6's row and `build/p3796/SPEC.md` D2's row each one line: "moved by
  Phase 383 (build/p383/SPEC.md D1, D7): the candidates are D1's order".
- **The menus line for the commit body:** "Menus: none moves and none is added; Into and the Code row each open a native menu
  through `ui:popupMenu`, and its last item the native folder panel."

## 12. Stated, not fixed

- A copy whose repository is named otherwise than the project is not named on the join sheet; after Join the setup sheet
  shows it chosen (D8). Asking the door for the remote before Join is THE CAP's to refuse.
- A copy not open in Tortie and not at `~/<name>` is found only by `Use a folder I already have…` (his ruling: C out).
- A clone Tortie finished for an earlier fresh choice stays where it is when the choice moves to a copy (D11), as a Leave
  leaves one.
- A submodule checkout (a `.git` file aimed at `.git/modules/…`) is not listed by `worktree list` and is not a copy.
- A copy on an external or network volume (`/Volumes/…`) is refused (`Tortie cannot use that folder.`), for a later entry
  that measures it.
- The session Start makes writes what Claude Code and SpecStory write in any project; Tortie's Start writes only
  `.tortie-shared/` (D15).
- `git status` in a very large copy may take seconds; past its 10 s bound the count is not drawn and the branch still is.

## 13. What is NOT in this phase

- A search of the disk or of any folder the list does not name (his ruling: C is out).
- A Sessions join, which has no copy of the code.
- Moving, copying, pulling, switching the branch of, or stashing a person's copy; taking `.tortie-shared/` away from one.
- A copy on another machine, or on a network volume.
- The phone: no route, word, hash line or frozen set.
- A change to what the door sends or asks before Join.

## 15. Open questions for him, with the default the build proceeds on

1. **The join sheet cannot know the share's remote before Join** (§0.1 item 8), so the entry's "the Into row becomes a choice
   … each adoptable copy" is drawn as the copies Tortie can name by their repository's name, and the full choice lives on the
   setup sheet that comes up right after Join. **Default: as specified (D8, D9).** The other way: no copies on the join sheet,
   only `Use a folder I already have…` there.
2. **An adopted copy gets `.tortie-shared/` at Start, not at adoption** (D12), including `~/<name>`, which the parent wrote at
   adoption. **Default: at Start** (less is written, and a change of choice costs nothing).
3. **`N uncommitted changes` counts untracked files** (git's status records). **Default: it does**; the other way counts
   tracked changes alone.
4. **A copy on `/Volumes/…` is refused.** **Default: refused** until a later entry measures external and network volumes.
5. **The default adopts an open copy without asking** (nothing is written before Start, and the setup sheet shows it).
   **Default: it does**; the other way waits for a press whenever there is more than one way.
   Answered by Phase 383.1 (his ruling, press required): build/p3831/SPEC.md D1 to D6.

## §As built

Integrated on 2026-12-08 by the integrator in `/private/var/tmp/tortie-wt/wt-p383` (detached at `220d6ef3`). All three
builders finished (`main`, `renderer`, `probe`); the integrator rebuilt nothing of theirs and changed what is listed below.

### What the builders made (from their reports, each read against the tree)

- **`main`**: `src/main/sharing/copies.ts` (new: the order, D3's reading, the four sentences, `isLocalProject`,
  `localProjectFolders`, `readCandidate`, `readCopies` (at most 8 offered, the pick kept, `COPIES_READ_MS` 20 s), the
  `<branch> · …` line, the ids per reading and the choice held beside the link); `files-git.ts`'s `copyStateOf` (five
  `filesGit(` calls, its status with `--ignore-submodules=all`); `folder.ts`'s `sharedFolderShape` with
  `sharedFolderAdmits` read through it; `setup.ts` (`holdsClone` kept by name and widened to a `.git` folder or file; the
  origin read as `originOf`, the parent's call byte for byte; the default walk, the hold, Start's re-check and order,
  Start's local test through `isLocalProject`; `copiesBeforeJoin`, `chooseCopyBeforeJoin`, `copiesFor`, `chooseCopy`;
  `SharedSetup.copies` before Start; seams `originName` and `copyState`); `store.ts` (optional `choice` and `hold`, each read
  whole); `orchestrator.ts` (nothing written or served for a held member); `sessions.ts` (`takeCopyChoice(handle)` seam);
  `ipc.ts` (the two handlers, each input bounded); `capabilities.ts` (`configureCopies`, `pickFolder` through
  `dialog.showOpenDialog` as a member at the press with D13's guard, the port's two members); `src/shared/ipc/sharing.ts`
  (appended). Tests: `p383-copies.test.ts` (45 rows, CC1 to CC32); moved on purpose: `p3792-into.test.ts` (the worktree
  row, IN2's anchor, `originOf`), `p3796-rejoin.test.ts` (AD8), `p379-registrar.test.ts` (36 → 38 channels),
  `bare-repo.ts` (its commit with gc and maintenance off); outside its list and named: `p378-client.test.ts` C8d (36 → 38)
  and `p3792-open.test.ts` OP2 (a `copyState` fake). Its four decisions, kept: (1) a LINK at `~/<name>` or at the recorded
  folder is read as the parent reads it (379.6 AD4, AD6 adopt it; D3(b) as written would clone a second copy, a regression),
  and at Start an adoption through a link whose target moved is refused `COPY_CHANGED`; open projects and picked folders
  follow D3(a) and (b) exactly; (2) the origin is asked before the toplevel and the worktree list (the same verdict, one
  git instead of five in a repository that is not this project); (3) the panel captured at `installMainCapabilities`, not
  at load, so a probe replaces `dialog.showOpenDialog` after the app is ready; (4) `SetupDeps.copyState`, a seam for test
  worlds. Its 54 one-clause ablations each went red (three needed a row more on the first run: the `/Volumes` alias, the
  two git checks apart, the real path through a retargeted link).
- **`renderer`**: `CopyChoice.tsx` (one button, one read of `sharing:copies` at the click, one `ui:popupMenu` at its
  bottom left, one `sharing:chooseCopy` for the item pressed, a dismissal sending nothing, no path ever sent, no store
  imported); `JoinSheet.tsx` (Into the press, drawn from main's copies once a press read them; main's sentence under the
  rows; Join's inert window re-armed on a change of the Into words); `SetupSheet.tsx` (the Code row the press before
  Start, plain words after); `sharing-copy.ts` (the menu's words and line); `sharing.css` (one rule, tokens only);
  `src/preload/sharing.ts` (`copies`, `chooseCopy`). Tests: `p383-copy-choice.test.tsx` (19, CU1 to CU9); moved on
  purpose: `p379-surfaces.test.tsx` U2 and both IN4 rows. Its 19 one-clause ablations each went red.
- **`probe`**: `build/p379/probe-p379.mjs` (two copies, `copyparent` at `P383_PARENT_CHECKOUT` and `copyhead` at HEAD,
  sockets `c` and `d`; a logging git first on each copy's PATH and its login shell's; `ui:popupMenu`,
  `Menu.prototype.popup` and `dialog.showOpenDialog` replaced through main's inspector before any press; arms CP, CO, CD,
  CK, CW, CF, CR, CX, CM stated), `build/p379/fixtures/graders.json` (appended), `build/verification-checks.mjs` (the
  probe:p379 entry), CLAUDE.md's probe:p379 row.

### What the integrator changed

- **THE SEAM: Into at rest (D8 against D9 and CU3).** D8 and probe CO read the join sheet's RESTING Into as
  `~/code/p1 or ~/p1`; D9, CU3 and the renderer section read "nothing read before the press", and main and the renderer
  both built that: at rest Into keeps the parent's words (the arrival, `intoOf`), and names the open copy once a press
  read the copies. The integrator kept the builders' reading and moved probe CO to it, because the only way to name the
  copy at rest is a git read in the person's open projects when a link ARRIVES, before any press, and a link arrives from
  whoever fires a URL (378 D19): 378's K5 holds that a link reaching the slot reaches no `child_process`, and a remote page
  firing `tortie://join` links would then start git in his projects without a press. The arrival is also handed
  synchronously (`takeJoinArrival`, `pasteJoinLink`) and a sheet already open never takes a second arrival
  (`offerArrival`), so it could not be filled in afterwards either. CO now reads Into at rest (the parent's `~/p1`, its own
  words as the hover), then presses Into and dismisses it (one read, one menu offering `~/code/p1` with `main · no
  changes`), then reads Into again (`~/code/p1 or ~/p1`, hover `~/code/p1 if it is already a clone of this project`); an
  arm whose press could not be made reads UNREADABLE. The default after Join is unchanged by this: the setup sheet that
  comes up in the join sheet's place adopts `~/code/p1` and clones nothing (CO's later clauses). Stated below.
- `build/p379/fixtures/graders.json`: regenerated from the parent's file by the probe builder's own generator
  (`scratch/p383/probe/add-fixtures.mjs`, which first reproduced the committed file byte for byte), its copy in
  `scratch/p383/integrator/` moved for CO: twelve clauses for ten, sixteen broken readings, one pass (the parent's own
  hover), one UNREADABLE (no press); 469 readings.
- **Duplication (CLAUDE.md, 10+ lines).** A scan of every window of ten code lines this phase added, against every
  `.ts`, `.tsx` and `.mjs` under `src/` and `build/p379` (`scratch/p383/integrator/dupes.mjs`), found 25 windows, all in the
  two new test files. `parse` and `all` (13 lines, the TypeScript readers `p3792-into.test.ts` and `p3796-rejoin.test.ts`
  each declare) were about to gain a third copy: they moved into `src/main/sharing/__tests__/ts-nodes.ts`, which
  `p383-copies.test.ts` imports (the two older files keep theirs). The 21 windows left are hoisted `vi.mock('electron')`
  and `vi.mock('../../log')` blocks, a `window` stub and import lists, which vitest needs in each file.
- `docs/audits/contract-baseline.txt` regenerated (`node build/contract-inventory.mjs --out …`, exit 0): exactly three
  lines move, `[ipc.invoke.channels] count=287` to `count=289`, `sharing:chooseCopy` after `sharing:choose` and
  `sharing:copies` after `sharing:confirmShare`: the two invoke channels of D9.
- `CHANGELOG.md`: one item under `## Unreleased` → `### Added`, after 382's, with no link.
- `build/p3792/SPEC.md` D6's row and `build/p3796/SPEC.md` D2's row: one line each, "Moved by Phase 383
  (build/p383/SPEC.md D1, D7): the candidates are D1's order."
- CLAUDE.md's probe:p379 row: CO's words.

- **THE SEAMS THE APP RUN FOUND, all in `build/p379/probe-p379.mjs`; nothing in the product moved for them.** The first
  full run (659 s, load 9.5 rising to 57.9) read 30 arms passing, 3 failing and 5 unreadable:
  - CP, CO, CD and CW UNREADABLE, "the logging git logged no call of the app's": `GIT_BIN` was put first on each copy
    copy's PATH and in its login shell's, and `GIT_LOGGER_TEXT` was never written there, so every git was
    `/usr/bin/git` unlogged. The run's setup now writes `<run>/gitbin/git` (mode 0755). The second run's log held 492
    calls at `copyhead` and 21 at `copyparent`.
  - SO, SH and SE FAIL on the ready face: the `modal` and `sheet` readers listed every `<button>`, and the Code row's
    press (`data-sharing-press="copy"`, the row's own words) made one more than the start parent's. Both readers now
    leave the copy press out of `buttons`; its words are still read in the row and in the word count.
  - RJ UNREADABLE, "the first join's .tortie-shared marker was never read in ~/p1": `adoptDrive` waited 30 s for the
    marker right after the Code row was done, which D12 moves to Start on purpose. The marker is now read after
    `adoptStart`, at HEAD only.
  - CO moved as the first bullet of this section says (Into at rest).
- The probe's header and CLAUDE.md's `probe:p379` row: "not yet measured" replaced by the second run's number.

`HELPER_USER_FLOOR` stays 201. No file under `src/main/pocket/`, `ios/`, `src/shared/ipc/pocket.ts` or the frozen sets moved.

**Menus:** none moves and none is added; Into and the Code row each open a native menu through `ui:popupMenu`, and its
last item the native folder panel.

### The integrator's re-derivation of the run's git (the logging git's own file, read with perl, not the probe's grader)

At `copyhead`, by folder and verb (the first argument after the `-c` pairs), the calls carrying the hardening
(`core.fsmonitor=false`, the setup's and `filesGit`'s) in the copies were `config`, `rev-parse`, `worktree`,
`symbolic-ref` and `status` only, and all 32 hardened `status` calls carried `--ignore-submodules=all`; no call in any
copy had `pull`, `fetch`, `checkout`, `switch`, `stash`, `reset`, `merge`, `add`, `commit` or `clean` as its verb. The
unhardened calls in the copies (`for-each-ref`, `log`, `ls-files`, `remote`, `rev-parse`, `status`, `symbolic-ref`) are
the window's own Source Control and Explorer for a project open in it, which the parent's `copyparent` makes in
`~/code/p1` too (4, 1, 1, 4, 5, 1, 3).

### The gates (in order; times with the 1-minute load)

| Command | Exit | Result | Time | Load |
| --- | --- | --- | --- | --- |
| `npm run typecheck` (history block) | 0 | import boundaries, cycles and shared types OK | 6 s | 8.4 |
| `npm run build` (history block, `TMPDIR` in scratch) | 0 | every build gate; `contract-inventory: OK … byte for byte` | 65 s | 8.0 → 8.4 |
| `npm test` (history block) | 1 | 26,265 passed, 6 failed in 5 files, 40 skipped (1,348 files) | 138 s | 8.0 → 22.7 |
| F16 of `p382-files-door.test.ts` alone, HEAD then the parent | 0, 0 | passed at both (changes 17.8 ms at HEAD, 20.8 ms at the parent; 94.6 ms in the full run) | 3 s each | 20.5 |
| the five environment files outside the history block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`), under a lock slot | 0 | 5 files, 58 tests (`p379-secret-env.native` ran its 12) | 5 s | 17.5 |
| `npm run gate:sharedfolder` | 0 | 6 clauses over 1,525 files; 139 fixtures; 33 of 33 ablations red; 11 of 11 controls | 6 s | 15.1 |
| `npm run conformance:pocket` | 0 | 271 rules, 36,888 checks | 60 s | 14.2 |
| `npm run conformance:containment` | 0 | 52 readings, 10 of 10 ablations red | 1 s | 10.5 |
| `npm run gate:onlyadd` | 0 | 5 frozen sets, 67 routes, 886 requests replayed | 2 s | 10.5 |
| `node build/p379/probe-p379.mjs --grader-self-test` | 0 | 38 graders, 220 clauses, 469 readings | 2 s | 9.9 |
| `--list-graders`, `node --check`, `gate:checks`, `gate:electron` (201 of 201), `gate:background` | 0 each | | 6 s, 9 s | 9.9, 8.0 |
| `probe:p379`, every arm, run 1 | 1 | 30 passed, 3 failed, 5 unreadable (above) | 659 s | 9.5 → 57.9 |
| `probe:p379`, every arm, run 2 | 0 | **38 passed, 0 failed, 0 unreadable**; CM not driven (CC3 its proof) | 633 s | 35 → 12 |

The five `npm test` failures beside F16 are the history block's: `process-table.native` and `ps.native` (2) need
`/bin/ps`, `p269-env-names` "kills a shell", and `preview/protocol.test.ts` wants its temporary folder behind a link;
all passed outside it. F16 is an event-loop timing row in a file this phase did not touch, red at a load of 22 and
green alone at both builds.

Both probe runs were made by their two node commands under ONE lock slot, outside the history block with HOME and
ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset and
`NPM_CONFIG_UPDATE_NOTIFIER=false`, with `P379_PARENT_CHECKOUT`, `P379_START_PARENT_CHECKOUT`,
`P379_OPEN_PARENT_CHECKOUT`, `P379_REJOIN_PARENT_CHECKOUT` and `P383_PARENT_CHECKOUT` (`wt-p383-parent`, `220d6ef3`);
the second with `P379_KEEP=1`, its 489 MB scratch world removed after the re-derivation. His history read
`742621 1796757368` and `23166 1790702242` before and after every run. At the end: 7 Electron, Tortie and crashpad
processes, all his (his Tortie, Chrome, Cursor, Slack), none naming a scratch path; 0 `gmux-p379` servers; 0 lock slots
held; 0 processes of the integrator's.

### Stated, not fixed

- **The join sheet's Into names an open copy only once it is pressed** (above): at rest it is the parent's words
  (`~/p1` where nothing is at `~/p1`), while the setup sheet that comes up after Join adopts the open copy. So in P0b's
  world Into at rest says `~/p1` and the code goes in `~/code/p1`, unless the person presses Into first; nothing is
  written in either folder before Start, and the setup sheet names the folder before Start can be pressed. D8's resting
  words would need a git read in his open projects on a link's arrival, which 378 K5 refuses.
- §3.1's row "`~/p1` another repository named otherwise": HEAD's resting Into is the parent's `~/p1 or ~/p1-2` (CC15
  holds the parent's `intoOf` answer whenever no copy is named), not the more exact `~/p1-2` the row hoped for. Not worse.
- The menu's copy line is composed twice, by main's `copyLineOf` (the Code row's line) and the renderer's
  `copySublabel` (the menu), in the same words; `copies.ts`'s imports are D2's five and `src/shared/` was not widened.
- The probe reads git from outside the app; the window's own Source Control git in an opened copy is the parent's,
  unhardened, and CX prints, never grades, a canary it sets off after Start.
- Everything §12 states stands.

### The fix round

Run once, on 2026-12-08, by the fixer in `/private/var/tmp/tortie-wt/wt-p383`, over the two verdicts (the attack and the
matrix, both `needs_work`). Every major and minor is fixed; every nit is fixed but the last two (below). No scenario of
either verdict read worse than the parent, so no part was dropped. Files: `src/main/sharing/setup.ts`,
`src/renderer/sharing/JoinSheet.tsx` (its header comment alone), `src/main/sharing/__tests__/p383-copies.test.ts`
(nine rows CC33 to CC41, eleven tests, and a `deps` option on its `drive`), and this section. No channel, word, record
field or phone byte moved; `docs/audits/contract-baseline.txt` is unchanged (`npm run build`'s inventory byte for byte).

| Verdict | Finding | The fix (setup.ts unless named) | Row |
| --- | --- | --- | --- |
| attack, major | A Start that cleared the hold and then failed (the rules not written, the line moved, the create refused) left `hold` false, so the next Start skipped D14's re-check and could start in, and write into, another remote's clone at that path | `startOnce` gives the hold back on every refusal after it cleared it (`refusedHeld` → `holdAgain`: the hold set, the record kept, the coordinator told, which then serves and writes nothing more there); the next Start reads the copy again. D14's order is unchanged (nothing awaited between the re-check and `recordRules`, CC23's parser row) | CC33 (materialize fails once, then `~/p1` replaced by another remote's clone: refused, nothing written, no session), CC34 (the create refused once: held again, the next Start makes one session there) |
| attack, minor | The identity Start compares was read when the re-check's reading first held the folder, before its git calls, so a folder swapped while git ran passed | After the re-check's last await, synchronously, `identityOf(run.folder, run.viaLink)` must equal the chosen identity (`sameIdentity`), else `COPY_CHANGED`, nothing recorded | CC35 (the folder renamed away and another clone of the remote renamed in right after the re-check's last git call) |
| attack, minor | No row drove a hostile repository through the setup's own default asks (`e3c`, an unhardened `status` in the default `copyState`, left every gate green) | — | CC36: §0.1 item 6's hostile repository (origin the share's remote) open as a project, adopted by the walk, read by the press, picked through the panel and Started with the default `isCloneOf` and `copyState`: no canary, the index unmoved, and every git in it the origin read or `filesGit`'s head |
| attack, minor | Dropping `otherJoinFolders` from the walk left every row green (`e6`) | — | CC37: `~/code/p1`, a copy open as a project, recorded by another Orchestrator join as its clone, then as its choice: never offered, never adopted, a fresh copy cloned, `~/code/p1` byte for byte |
| attack, nit | `acceptRules` over the channel before Start wrote `.tortie-shared` into a held copy | `acceptRules` answers false unless the join started and holds no copy | CC38 |
| attack, nit | A path the order drops for not being absolute was said as another share's | `pickedRefusal` says `COPY_CANNOT_USE` for a path the order drops with no exclusion, `COPY_OTHER_SHARE` only for another join's folder | CC39 (a relative answer from the panel) |
| matrix, minor (M12b) | With Tortie's own clone `~/p1` finished and `~/work/p1` picked, the menu listed `~/p1` as a copy and offered `A fresh copy in ~/p1-2`, whose press landed in `~/p1` | `freshShownOf` names Tortie's own finished clone (`ownCloneOf`) when one stands, `copiesFor` leaves it out of the copies, and a panel pick of that clone is the fresh choice | CC39 (the menu `[~/work/p1]`, fresh `~/p1`, the press lands in `~/p1`, one clone made, no `~/p1-2`) |
| matrix, minor (M18) | A copy of another owner named alike, chosen on the join sheet, failed the Code row after Join with `COPY_NOT_THIS` and Start did nothing until the person chose again, so Into's `~/code/p1 or ~/p1` was untrue | A folder choice carried from before Join (named by its repository's name alone, D8) that is not this share's copy once the remote is known goes the default's way, its sentence said under the rows and the choice dropped from the record, so the `or` holds. A choice read against the remote (pressed after Join in this process, `Run.choiceSure`, or already the code's folder) is never replaced and is said, as before (D7, D14) | CC40 (another owner's `p1` chosen before Join: cloned into `~/p1`, `COPY_NOT_THIS` said, `choice` gone, Start makes one session there, the copy byte for byte); its control (a copy chosen after Join given another share's marker before a relaunch: the row failed with `COPY_OTHER_SHARE`, nothing cloned, the choice kept) |
| matrix, minor | Into at rest names the parent's folder while the code goes into an open copy | Not fixed: his ruling (§15 question 1); 378 K5 refuses a git read on a link's arrival | stated below, unchanged |
| matrix, nit (M19) | The default walk had no overall bound | The walk stops before a candidate once `COPIES_READ_MS` (20 s) has passed, then the fresh folder is used, as at the parent; a candidate is never cut mid-read | CC41 (a reading that took 25 s: the walk stops, `~/p1` cloned, the copy never asked; 5 s: the copy adopted) |
| matrix, nit | `JoinSheet.tsx`'s header said main names the copy at rest | Corrected: nothing is read before a press; the `or` is now true after Join | — |
| matrix, nit | A hostile folder picked becomes an open project, and the window's own unhardened Source Control git runs in it after Start | Not fixed: the parent's behaviour for any folder he opens; stated above | — |

**Every new row was shown red** on a one-clause ablation of `setup.ts` in an APFS clone (`cp -Rc`, no `.git`), each
restored by sha256 (`scratch/p383/fixer/ablate.py`, under the history block, 20 s, load 21 to 24): a1 no hold given back
(CC33, CC34 red), a2 no synchronous identity (CC35), a3 the attack's `e3c` (an unhardened `status` in the default
`copyState`: CC36, with the canaries), a4 the attack's `e6` (no other join excluded: CC37), a5 `acceptRules` unguarded
(CC38), a6 the own clone listed (CC39), a7 the fresh item not the own clone (CC39), a8 a relative pick said as another
share's (CC39 relative), a9 no fallback (CC40), a10 a fallback for every choice (CC40's control), a11 the walk unbounded
(CC41): 11 of 11 red, the file restored.

**The gates, in order (times with the 1-minute load):**

| Command | Exit | Result | Time | Load |
| --- | --- | --- | --- | --- |
| `vitest run p383-copies.test.ts` (history block) | 0 | 54 of 54 (CC1 to CC40), then CC41 alone 1 of 1 | 25 s, 2 s | 4.9 → 9.3, 13.5 |
| `npm run typecheck` | 0 | boundaries, cycles, shared types OK | 7 s | 23.3 |
| `vitest run src/main/sharing src/renderer/sharing` | 1 | 868 passed, 1 failed: `p378-client.test.ts` C4 (a timing row; the load went 22 → 70 during the run) | 69 s | 22 → 70 |
| `p378-client.test.ts` alone | 0 | 22 of 22, C4 green | 12 s | 64 → 56 |
| `npm run gate:sharedfolder` | 0 | 6 clauses over 1,525 files, 139 fixtures, 33 of 33 ablations red, 11 of 11 controls | 5 s | 54 |
| `npm run conformance:pocket` | 0 | 271 rules, 36,917 checks | 61 s | 48.7 |
| `npm run gate:onlyadd` | 0 | 5 frozen sets, 67 routes, 886 requests replayed; EQUALS build-14 | 2 s | 34.6 |
| `npm run build` (`TMPDIR` in scratch) | 0 | every build gate; `contract-inventory: OK … byte for byte` | 63 s | 44 → 32 |
| `npm test` (history block) | 1 | 26,277 passed, 5 failed in 4 files, 40 skipped (1,348 files): exactly the integrator's four history-block files (`protocol.test.ts`, `process-table.native`, `ps.native` ×2, `p269-env-names`), which need `/bin/ps` or a real temporary link and reach nothing this round touched; F16 green this time | 142 s | 30.9 → 31.4 |
| `probe:p379`, every arm, at HEAD and its five parents, one lock slot, outside the history block (HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`), preflight then the run by their two node commands | 0, 0 | **38 passed, 0 failed, 0 unreadable**; CM not driven (CC3 its proof) | 624 s | 24.1 → 6.7 |

His history read `742621 1796757368` and `23166 1790702242` before and after every run. At the end: 7 Electron, Tortie
and crashpad processes, all his (his Tortie, Chrome, Cursor, Slack), none naming a scratch path; 0 `gmux-p379` servers or
sockets; 0 lock slots held; 0 processes of the fixer's; the ablation clone removed.

**Stated, not fixed, since the fix round:**

- A Start that clears the hold and dies (the process killed) between the record's write and its session leaves the hold
  cleared in the record, so the next launch's Start does not read that copy again (the crash window D14's order makes;
  every refusal Start answers now gives the hold back).
- A choice made after Join that turned into another project's copy while Tortie was closed, and whose Code row was never
  done in it, reads after a relaunch as a choice carried from before Join: it goes the default's way with its sentence
  said, rather than failing the row (in-process it is never replaced).
- Into at rest is the parent's words (above); his ruling, §15 question 1.
- Into at rest: gone in Phase 383.1 (build/p3831/SPEC.md D6).
