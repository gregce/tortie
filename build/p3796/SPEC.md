# Phase 379.6 — "1. i" — Shared Projects, Orchestrator: a second join after Leave clones a fresh copy rather than adopt one another share holds — SPEC

Written by the spec step on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p3796`, a detached worktree at origin/main
`ae8f60e0` (0.122.0 published, Phase 380.1 landed, this phase queued). **`git diff ae8f60e0` in the worktree must be
exactly Phase 379.6's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p3796-parent` (`3fed991f`,
0.122.0 as published). probe:p379's three recorded parents stay as they are: `/private/var/tmp/tortie-wt/wt-p3796-p379parent`
(`3e87955d`, `P379_PARENT_CHECKOUT`), `/private/var/tmp/tortie-wt/wt-p3796-startparent` (`3a493fcf`,
`P379_START_PARENT_CHECKOUT`) and `/private/var/tmp/tortie-wt/wt-p3796-openparent` (`cec8c95e`, `P379_OPEN_PARENT_CHECKOUT`).
The main session builds the four; each `scratch/p3796/main/build-wt-p3796-<name>.log` ends `exit 0` when ready (all four
did by the end of this step). Nobody edits or installs anything in any parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 379.6" whole (what 379.2
measured, the two cures, HIS RULING of 2026-12-07, "1. i 2. reelease and include it": cure (i), released with 380.1; the
four mechanism items; the proof; "What is NOT in this phase"). Then `build/p3792/SPEC.md` (D6 to D9, D12, §8's IN, IP and
RJ) and `build/p379/SPEC.md` D2 with its third fix round (the disk door, `src/main/sharing/disk.ts`), each moved only where
this phase's charter moves it. His standing rulings bind: **no regression against today** (a scenario worse than the parent
is a defect: fix it or drop the part, and name which); a phone is answered as before (no phone byte, route, hash line or
frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus only; nothing
released, tagged, version-bumped, archived or uploaded (0.123.0 follows on his word, with 380.1).

| | |
| --- | --- |
| Subject | `fix(sharing): a second join after Leave clones a fresh copy rather than adopt the first join's` (the entry's) |
| First body line | `Phase 379.6: the setup passes over a clone whose shared folder names another share` (the entry's) |
| Semver | **Patch. One Fixed item under `## Unreleased`** (the entry's "one Fixed item"; CHANGELOG.md's own rule, "Each commit appears once under Added, Changed or Fixed"), under a new `### Fixed` heading placed after the existing `### Changed`, as 0.122.0's entry orders them. No link in the phase commit; the follow-up adds it. The brief's "one Changed item" contradicts the entry and the integrator line beside it ("the Unreleased Fixed item"); the entry wins (§15 Q1) |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `main` and `probe`) → Integrate → Verify (Tier 3) → [Fix once → Reverify] → Commit |
| Tier | **3** (the brief's; the entry wrote Tier 2 with an attack, raised here for two reasons, §15 Q2): the claim is about the person's work (the first copy stays byte for byte, and a folder a person keeps is never adopted wrongly), and D7 makes the setup start a clone (a git process) the parent would not have started. Budget: the gates, ONE app run (probe:p379 with RJ moved and RU new beside the four parents, §8), real data (the per-shape matrix of §6 AD1 over the shipping reader), and **TWO independent methods**: **(1) the attack** of §10.3 (hostile `.tortie-shared` shapes against the shipping question, a link swapped between the question and the coordinator, a FIFO, the question written past `disk.ts`, the heal pushed), and **(2) the parent measured**: the re-join at 0.122.0 LIVE (probe RU's first half) and this step's harness (§0.1) re-run by the verifier at the parent and at HEAD, with the first copy's bytes re-derived by the verifier's own walker, never the probe's snapshot |
| The cure | ONE pure question in `folder.ts`, `sharedFolderAdmits(project, shareId)`, read through the door the folder already uses (`markerOf`, `readSmall`, `disk.ts`): yes exactly when the project's `.tortie-shared` is absent, or a real folder whose marker is this share's, i.e. exactly when `ensureSharedFolder` would not refuse it for its marker (§0.1 B). The folder plan asks it of the adopt candidate, the setup's walk asks it of the recorded folder before git, Into asks it with no share (none exists before Join), and a not-started join whose Code row is done in a folder it may not use chooses again. Nothing in a passed-over copy is written, renamed or removed |
| Menus | **None changes, and none is added.** File → Join a Shared Project…, Share Project…, Settings' Shared Projects rows (Set up, Open, Leave) reach what they reached. No surface is added, renamed or removed (CLAUDE.md's menu rule met by naming that) |
| Contract | **Does not move.** `docs/audits/contract-baseline.txt` (640 lines) records invoke channels, the schema, `gmux.*` storage keys, `GMUX_*` env names, smoke modes and bundle refusal counts. This phase adds one main-internal export (`sharedFolderAdmits`, `src/main/sharing/folder.ts`) and changes the shape of one main-internal parameter (`cloneFolderPlan`'s `ask`); no shared type (`SharedArrival` keeps its fields: `intoExisting` is simply absent in one more case), no channel, no event, no key, no env name. The probe's new `P379_REJOIN_PARENT_CHECKOUT` is read under `build/` alone and is not a `GMUX_*` name. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (201, `build/assert-electron-teardown.mjs:777`).** probe:p379 is extended (one copy and one arm more, RJ moved); no probe is added; this step's harness is scratch and never committed |
| CHANGELOG | One Fixed item (§11.4), written by the integrator |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout (`/Users/gdc/gmux`) and `/Users/gdc/runstory`
read only; no `npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps`
runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`);
the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
`TERM_PROGRAM` unset and `NPM_CONFIG_UPDATE_NOTIFIER=false`. Never Electron, a smoke or a probe under `sandbox-exec`. Every
Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a lock slot (`zsh
/private/var/tmp/tortie-ops/lock.sh try p3796-<role>`, released in a trap or `finally`). `uptime` before each heavy command,
waiting while the 1-minute load is above 150; `df -h /System/Volumes/Data` before a build or a probe, stopping under 8 GB.
`stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run. No real agent, key, network, Tailscale, ssh,
`gh`, `open`, `lsregister` or Apple Event; a link is an `open-url` event emitted in main. `-L gmux` only in
`build/electron-run.mjs`'s census. Every process started is ended by pid in a `finally`, its command line read again by
`ps -p <pid> -o command=` right before the signal. The repository is public: "he" and "the second person", no names, no host
name of his machines. smoke, smoke:t1, smoke:t3 and packaging are the main session's.

## 0.1 What the parent does, run rather than read (each binds)

The four files this phase reads and moves are byte for byte the same at the parent and at HEAD (`setup.ts` `591b58ec6e9d…`,
`folder.ts` `cd093ef2c187…`, `disk.ts` `26845f36ba6d…`, `store.ts` `d690aac3b6ea…`, sha256 of the parent, of this step's
copy of it and of the worktree), so everything below is HEAD's behaviour too, and `git diff 3fed991f ae8f60e0 --
src/main/sharing/setup.ts folder.ts disk.ts store.ts arrival.ts` is empty (380.1 moved `sessions.ts` and
`src/shared/ipc/sharing.ts` alone).

The harness: `scratch/p3796/spec/harness/p3796-spec-parent.test.ts` (sha256 `26850564…2eade1`), run from inside a `cp -Rc`
copy of the parent with its `.git` file removed, over the parent's OWN `setup.ts`, `folder.ts`, `disk.ts` and `store.ts`
(only `electron` and the logger mocked, git the system's with no config of his or of the system); the world is
`p3792-into.test.ts`'s (a bare repository with one commit; a fake clone engine that clones it; a recording session core);
share A is `memberShareIdOf('aaaaaaaaaaaaaaaa')` (the first join), share B `memberShareIdOf('0123456789abcdef')` (the
second). Readings: `scratch/p3796/spec/out/parent.json` (sha256 `d266bba1…eaf2f5`).

1. **The re-join, A1 to A3.** `<home>/p1` a clone of the share's remote whose `.tortie-shared` the first join's coordinator
   made (`ensureSharedFolder(p1, A)`, 55 entries with `.git`). **Into before Join reads `{ folder: '~/p1-2', existing:
   '~/p1' }`**: the sheet names `~/p1` first. The join records `~/p1-2` (`cloneFolderFor` of the link's name, `sessions.ts`).
   **The setup of share B adopts `~/p1`**: Code row `done ~/p1`, nothing cloned, the core asked to add `~/p1`. The setup
   reads ready, and **Start answers `{ ok: false, sessionId: null, sentence: 'Tortie could not write the rules. Nothing was
   started.' }`** with no session created; `ensureSharedFolder(p1, B)` answers `This project’s .tortie-shared folder is not
   this share’s.`; every entry of `~/p1` (kinds, modes, bytes) and its marker are as planted; the home holds `p1` alone.
2. **A4, the recorded branch.** No `~/p1`; the join's recorded folder `~/p1-2` is a clone of the remote holding share A's
   marker: the setup adopts it too (Code row `done ~/p1-2`, nothing cloned), every entry unchanged. So BOTH adopt branches of
   `chooseFolder` adopt another share's copy.
3. **A5, the stuck join relaunched.** The run forgotten and the record read back (a relaunch): the record says `folder
   ~/p1`, Code done, and the setup keeps `~/p1` (the done row's early return, `setup.ts:1243`), nothing cloned. So a person
   whose join is stuck at 0.120.0 to 0.122.0 stays stuck after an update unless the done row asks the question too (D7).
4. **B, every shape of `.tortie-shared` against the parent's `ensureSharedFolder(project, B)`**, each on a fresh folder, an
   `outside` folder beside it compared before and after:

   | Shape at `<project>/.tortie-shared` | Parent's answer | ms |
   | --- | --- | --- |
   | absent | **made** (ok) | 1.2 |
   | a folder, marker `B\n` | **ok** | 0.9 |
   | a folder, marker `B` (no newline) | **ok** | 0.7 |
   | a folder, marker `A\n` (another share) | refused, `…not this share’s.` | 0.1 |
   | marker empty | refused | 0.1 |
   | marker mode 000 | refused | 0.1 |
   | marker over 64 bytes (`B\n` then 40 bytes) | refused | 0.1 |
   | marker `B\n\n` | refused | 0.1 |
   | marker `B \n` | refused | 0.1 |
   | marker `B` in capitals | refused | 0.1 |
   | marker a link to a file outside holding `B\n` | refused | 0.1 |
   | marker a folder | refused | 0.1 |
   | marker a FIFO (no writer) | refused, no wait | 0.1 |
   | a folder with no marker | refused | 0.1 |
   | `.tortie-shared` a link to a folder outside holding `B\n` | refused | 0.1 |
   | `.tortie-shared` a file | refused | 0.1 |
   | `.tortie-shared` a FIFO | refused | 0.1 |
   | `.tortie-shared` a folder of mode 000 holding `B\n` | refused | 0.1 |
   | marker a well-formed id that is no member's (`f` × 32, as a hub's would be) | refused | 0.1 |

   The outside folder unchanged in every row. **So the parent's own acceptance is exactly {absent, `B\n`, `B`}**; the
   question of D1 must answer yes for exactly those three and no for every other row, which AD1 holds by driving both.
5. **Before Join no marker can name the join's share.** `memberShareIdOf(joinId)` is `sha256('tortie-share-member-v1\n' +
   joinId)` (`shared-projects-repository.ts`), and `joinId` is `joinIdOf(door.dk, keys.signingKey)` (`sessions.ts:208`,
   `:1245`) over a signing key `newShareKeys()` makes at Join and nowhere else (`client.ts:730`). The join sheet's arrival
   carries `handle`, `project`, `from`, `ends`, `refusal`, `flavor`, `into`, `intoExisting` and no share id, and the
   invite's share (the owner's hub id) is never a member clone's marker. So Into, asked before Join, can ask the question
   with NO share, and that is exact, not an approximation (D4).

## 1. The answer first

`src/main/sharing/folder.ts` gains ONE pure question beside `ensureSharedFolder`, `sharedFolderAdmits(project, shareId)`:
the project's `.tortie-shared`, read in a window on the project's place exactly as `ensureSharedFolder` reads it (`lstat`,
then `markerOf`, which reads through `readSmall` and `disk.ts`'s `readAt`, no link at any component, at most 64 bytes, a FIFO
never waited on), answers yes when nothing is there, or when it is a real folder whose marker is `shareId`; no for every
other shape and on every error; it writes, makes, renames and removes nothing and never throws. With `shareId` null (Into,
before Join) only the absent case is yes.

`src/main/sharing/setup.ts`: the folder plan's adopt candidate `~/<name>` is the candidate only when it holds its own `.git`
folder AND the question says yes (the plan's `ask` gains `admits`); `chooseFolder` hands the plan this join's share
(`memberShareIdOf(run.joinId)`) and asks the same question of the recorded folder before it asks git; and the Code row's
done early return, before Start only, keeps its folder only while the question still says yes of it, so a join already
stuck on 0.120.0 to 0.122.0 chooses again once, after the update. Into asks with no share. So after Leave a second join's
sheet names `~/p1-2` alone, its Code row is `~/p1-2`, the clone engine clones there, the coordinator makes that copy's
`.tortie-shared` with the second share's marker, and Start makes ONE session; the first copy, its `.git` and its
`.tortie-shared` are untouched. No word is added.

## 2. What the spec step ran

Every command ran under the history block (`sb.sh`) except the first `uptime`/`df`/`stat` read, which ran in the tool's own
non-interactive shell. Nothing launched an Electron, so no lock slot was taken.

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h /System/Volumes/Data`, `stat` of both histories, `git log -1`, `grep` of the backlog | 0 | histories `742825 1796659162` and `23166 1790702242`; 87 GiB free; `ae8f60e0` | load 4.95 |
| 2 | reads (`sed`, `grep`, `wc`) of the entry, `setup.ts` whole, `folder.ts`, `disk.ts`, `arrival.ts`, `sessions.ts`, `client.ts`, `orchestrator.ts`, `p3792-into.test.ts`, `build/p3792/SPEC.md`, `build/p379/probe-p379.mjs`, `build/assert-shared-folder.mjs`, `build/conformance-pocket.mjs`, `build/verification-checks.mjs`, CHANGELOG.md, README.md, `docs/method/HOW-WE-VERIFY-THIS.md` §1 | 0 | the parent's, `p379parent`'s and `startparent`'s build logs end `exit 0` | — |
| 3 | `cp -Rc wt-p3796-parent scratch/p3796/spec/clone`, its `.git` file removed; sha256 of `setup.ts`, `folder.ts`, `disk.ts`, `store.ts` in the parent, the copy and the worktree | 0 | all four equal three ways | load 4.49 |
| 4 | `node_modules/.bin/vitest run src/main/sharing/__tests__/p3796-spec-parent.test.ts` in the copy, `SB_ENV="TMPDIR=… P3796_OUT=…"` | 0 | 3 tests passed; readings of §0.1 | 2.25 s, load 3.83 |
| 5 | `git diff --stat cec8c95e 3fed991f -- src/main/sharing/…` and `3fed991f ae8f60e0 -- src/main/sharing/ src/shared build/p379` in the parent | 0 | 379.2 moved `setup.ts` (as landed in 0.120.0); 380.1 moved `sessions.ts`, `src/shared/ipc/sharing.ts` and two tests only | — |
| 6 | the copy removed (`rm -rf` of this step's own scratch folder); `git status --short` in the worktree and the parent; `df` | 0 | the worktree holds `build/p3796/` alone, the parent is clean; 87 GiB free | load 3.62 |

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **THE ONE QUESTION, in `folder.ts`, beside `ensureSharedFolder`:** `export function sharedFolderAdmits(project: string, shareId: string \| null): boolean`. Body, in order: (a) `shareId` not null and not `SHARE_ID` (32 lowercase hex) → false; (b) `place = typeof project === 'string' ? placeOf(resolve(project)) : null`, null → false; (c) in ONE `inFolder(place, [], (at) => at.lstat(SHARED_FOLDER_NAME))`: null (nothing there) → true; a link or anything but a folder → false; (d) a folder: `shareId !== null && markerOf({ place, at: [SHARED_FOLDER_NAME] }) === shareId`; (e) the whole body in a `try` whose catch answers false and logs nothing. It reaches the disk only through `placeOf`, `inFolder`'s `lstat` and `markerOf` (whose `readSmall` is `readAt`: `O_NOFOLLOW_ANY \| O_NONBLOCK`, `fstat` a regular file, at most 64 bytes), so it follows no link at any component, never waits on a FIFO and writes, makes, renames, removes and logs nothing. **`ensureSharedFolder` is not edited** (Phase 379's MAJOR lives on that path); agreement with it is held by driving both over every shape (AD1), not by sharing a helper | the entry's mechanism 2: "read through `disk.ts` and `folder.ts`'s own reader … exported as one pure question"; §0.1 B is its truth table | the entry; Phase 379 D2 whole | AD1, AD2; the attack (§10.3 a to e) |
| D2 | **The plan asks it of the adopt candidate.** `cloneFolderPlan(input, ask)`'s `ask` becomes `{ taken(path): boolean; holdsClone(folder): boolean; admits(folder): boolean }`, and `adopt` is `ask.holdsClone(bare) && ask.admits(bare) ? bare : null`, in that order (the `.git` read first, then the shared folder; both file reads, no git). `recorded` and `free` are unchanged. So the plan stays the ONE rule both readers walk (379.2 D6), and a candidate another share holds is not a candidate for either **Moved by Phase 383 (build/p383/SPEC.md D1, D7): the candidates are D1's order.** | "ONE folder rule, declared once, read by both" (379.2 D6) | 379.2 D6; the brief's (2) | AD3; IN2 moved |
| D3 | **`chooseFolder` hands this join's share and asks it of the recorded folder before git.** `const admits = (folder: string): boolean => sharedFolderAdmits(folder, memberShareIdOf(run.joinId));` handed to the plan; the walk becomes: the candidate when `isCloneOf(candidate, remote)` (adopt; `admits` already asked by the plan); else the recorded folder when it is free (clone there), or when `admits(recorded) && await deps.isCloneOf(recorded, remote)` (adopt); else the first free; else none. Git (`isCloneOfDefault`'s `config --get`) is never run in a folder another share holds. A recorded folder holding another share's marker is passed over like `~/<name>` and the code goes into the first free (§0.1 A4 at the parent adopted it) | both adopt branches adopt another share's copy at the parent (§0.1 items 1, 2); the setup header: "the one git it runs is … in a folder it is about to adopt" | the entry's mechanism 1 ("both adopt branches") | AD4, AD5 |
| D4 | **Into asks with no share, and so says the folder the code goes in.** `intoOf` hands the plan `admits: (folder) => sharedFolderAdmits(folder, null)`: before Join no marker can be this join's (§0.1 item 5), so the only shape the setup would adopt that Into could see is "no `.tortie-shared`", and that is exactly what null admits. Where `~/p1` holds any `.tortie-shared` (another share's, or any shape the setup passes over, readable or not), `existing` is null and Into reads `~/p1-2` alone, the arrival carrying `into: '~/p1-2'` and no `intoExisting` key, which is the parent's face for "a plain folder at `~/p1`" byte for byte. Where `~/p1` is a clone with no `.tortie-shared`, Into is 379.2's `~/p1 or ~/p1-2`, unchanged. "When it cannot tell" (an unreadable shared folder or marker): pass over, the same answer the setup gives, so the sheet still names the folder used. The renderer is not touched. The one Into-versus-Code-row case this cannot match is a `~/p1` already marked with the not-yet-made join's own share, which cannot exist (§0.1 item 5); AD6 names it | the sheet never names a folder the code does not go in (379.2 D6, D7); the brief's (3) | the entry's mechanism 3 | AD3, AD6; probe RJ |
| D5 | **This share's own marker is adopted** (a relaunch of a join whose setup record was lost, or a person who deleted nothing): `~/p1` a clone of the remote whose marker is this join's share is adopted, nothing cloned, exactly as the parent. **No `.tortie-shared` is adopted** (a person's own clone; a copy whose `.tortie-shared` the person deleted, the 0.120.0 sentence's step): as the parent | no regression | the entry ("absent: adopt as today; this share's: adopt") | AD4 (rows `absent`, `thisShare`), IN1 unchanged |
| D6 | **Nothing in a passed-over copy moves.** No call writes, makes, renames or removes anything under a folder the question said no of: the question only reads; the plan and the walk then go to another folder; the coordinator is only ever handed the folder chosen. Cure (ii) (taking the old `.tortie-shared` away) is refused, as he ruled | his ruling "1. i"; the entry's "What is NOT" | the entry | AD4's snapshot (every entry, `.git` included, kinds, modes, bytes, mtimes); probe RJ, RU; attack §10.3 (f) |
| D7 | **A not-started join whose Code row is done in a folder it may not use chooses again, once.** `advanceCode`'s early return (`setup.ts:1243`) becomes `if (rowState(run, 'code') === 'done' && run.folder !== null && deps.taken(run.folder) && (run.started \|\| sharedFolderAdmits(run.folder, memberShareIdOf(run.joinId))))` keep; otherwise it falls through to the walk (D3), which passes over that folder too and clones into the first free. **Why:** a person whose second join is stuck on 0.120.0 to 0.122.0 (Code `~/p1`, Start refusing, §0.1 A5) updates; without this the stuck join keeps refusing and the tortie.sh sentence that told them what to do is retired (the entry's mechanism 4). **Bounded:** after Start nothing re-chooses (the session lives in that folder; a marker defaced after Start is the materializer's business, 379's D21, untouched); before Start, the fresh copy's own `.tortie-shared` is absent until the coordinator writes this share's marker into it, so the question says yes of it at every later pass and the choice is stable; a project process that defaces the fresh copy's `.tortie-shared` before Start makes the next pass clone once more (at most to `~/<name>-99`, then `no free folder`), where the parent refused Start forever. Stated (§12) | his ruling covers the re-join; the update path is the same defect reached by an earlier version, and the retired sentence leaves no way out without it | the entry's mechanism 4; no regression | AD7; probe RU |
| D8 | **One log line, no path.** `chooseFolder` logs `sharingLog.info('the setup passed over a copy another share holds')` once per walk in which the candidate or the recorded folder was a folder the question said no of; no path, no name, no id (CLAUDE.md, the setup header: "logs a reason word and never a name, a path, a key or a rule"; `gate:sharedfolder` clause 4) | a support reading of why a second copy appeared, with nothing private in it | the setup header | AD4 (the line, once, no path); the attack reads `app.log` |
| D9 | **No word moves.** The Code row already names the folder (`~/p1-2`) and the join sheet's Into names it before Join; no row, sentence, hover or toast is added or changed, and `FOLDER_NOT_THIS_SHARE` and `SETUP_START_RULES_NOT_WRITTEN` keep their bytes (they are still said when a copy is defaced between the question and Start, §12). Telling the person a second copy was made beyond the Code row is the entry's "What is NOT" | just enough words | his rule; the entry | probe RJ reads the words |
| D10 | **The gates read the new call as they are.** `gate:sharedfolder` clause 5 already holds every file call of `src/main/sharing/` to `disk.ts` and every by-name call to a window; the question is in `folder.ts` and calls `placeOf`, `inFolder` and `markerOf` alone, so the gate reads it green with no clause or fixture added (its 128 fixtures and 28 ablations run as they are). `conformance:pocket` reads `setup.ts` only for EA5 (`agent: 'claude'` stamped), which does not move; it is run because the phase touches `src/main/sharing/**`. No gate's file set or floor moves | the gates exist; nothing to widen | CLAUDE.md's gate rows | §9; the attack's plant on clause 5 (§10.3 g) |
| D11 | **The app run** moves probe:p379's RJ on purpose and adds RU and one copy (§8); IN and IP read as before; the whole default arm list runs beside the three recorded parents and the fourth, `P379_REJOIN_PARENT_CHECKOUT` (a built `3fed991f`). **The parent's refusal at 0.122.0 is read LIVE, not taken from 379.2's record**: RU's first half drives a joiner copy at 0.122.0 through the re-join to Start's refusal, and its second half relaunches that same profile at HEAD (the update), which is D7's proof as well | the brief's (6); method 2 | the entry's proof | §8 graders' self-test; the run |
| D12 | **The tortie.sh sentence and the stated lines are retired by the main session**, not by this phase's commit: the site's limit ("After Leave, joining the same project again can use the copy … Delete that folder, then press Start again.") rides the release's site sync on his word. README.md holds no such line (grepped: line 186 describes Orchestrator and names no re-join), so README does not move. The integrator marks `build/p3792/SPEC.md` D12's row and §11.6 "cured by Phase 379.6 (build/p3796/SPEC.md)" and `build/p379/SPEC.md` D18's row likewise | the entry's mechanism 4 | the entry | the integrator's read |

## 3.1 No regression against today, scenario by scenario (the parent is `3fed991f`, 0.122.0)

| Scenario | Today (§0.1) | This phase | Worse than today |
| --- | --- | --- | --- |
| Nothing at `~/<name>` | Into `~/p1`, Code `~/p1` | the same bytes | no (the same) |
| A person's own clone of the project at `~/p1`, no `.tortie-shared` | Into `~/p1 or ~/p1-2`, adopted | the same | no (the same) |
| A fork or another repository at `~/p1` | Into `~/p1 or ~/p1-2`, Code `~/p1-2` | the same | no (the same) |
| **The re-join after Leave**: `~/p1` holds the first join's `.tortie-shared` | Into `~/p1 or ~/p1-2`, Code `~/p1`, Start refuses on every press until the person deletes that folder | Into `~/p1-2`, Code `~/p1-2` (a fresh clone), Start makes ONE session; `~/p1` untouched | no; a second copy on disk, which his ruling chose |
| The same, after the person deleted `~/p1/.tortie-shared` (the 0.120.0 sentence's step) | adopted, Start works | the same | no (the same) |
| `~/p1` a project this Mac SHARES (its own hub marker) and also a clone of the remote | adopted, Start refuses | a fresh clone, Start works | no |
| `~/p1` a clone whose `.tortie-shared` is a link, a file, a FIFO, unreadable, or holds a marker nobody can read | adopted, Start refuses (§0.1 B) | a fresh clone, Start works | no |
| A relaunch of this join with its setup record lost, `~/p1` holding this join's own marker | adopted | adopted | no (the same) |
| The recorded folder another share holds (§0.1 A4) | adopted, Start refuses | passed over, the first free | no |
| A join stuck on 0.120.0 to 0.122.0, then updated (§0.1 A5) | stays stuck | chooses once more, a fresh clone, Start works | no |
| A started join, any shape of its folder's `.tortie-shared` | its folder kept | the same (D7 never runs after Start) | no (the same) |
| A not-started join whose fresh copy's `.tortie-shared` a project process defaces | Start refuses forever | one more clone, at most to `-99` (§12) | no in outcome; one more clone where the parent made none |
| `~/p1` another share's and `~/p1-2` to `-99` all taken | adopted, Start refuses | Code row `no free folder` (an existing word) | no: both make no session; the words differ |
| A Sessions join, his Mac's own share, a phone | as today | not touched | no (the same) |

## 4. The design, file by file (builder `main`)

**`src/main/sharing/folder.ts`.** After `ensureSharedFolder` (`:330-355`), `sharedFolderAdmits` per D1, with a doc comment
stating: the question `ensureSharedFolder` would answer for the marker, asked without writing; null share before Join; every
error no. It uses the module's own `SHARE_ID`, `Site`, `markerOf`, `SHARED_FOLDER_NAME` and `disk.ts`'s `placeOf`,
`inFolder`; no new import from `node:fs` or anywhere else. The module header's list of exports gains one line.
`ensureSharedFolder`, `markerOf` and `readSmall` keep their bytes.

**`src/main/sharing/setup.ts`.**
- The import from `./folder` (`:159`) adds `sharedFolderAdmits`.
- `CloneFolderPlan.adopt`'s doc and `cloneFolderPlan` (`:725-756`): the `ask` type gains `admits(folder: string): boolean`;
  `adopt: ask.holdsClone(bare) && ask.admits(bare) ? bare : null`.
- `intoOf` (`:767-772`): hands `{ taken: (path) => deps.taken(path), holdsClone, admits: (folder) => sharedFolderAdmits(folder,
  null) }`; its doc says why null (D4).
- `chooseFolder` (`:1226-1238`): per D3 and D8.
- `advanceCode` (`:1243`): per D7.
- The header's §4 ("Code") gains one clause: an existing clone is adopted only when its `.tortie-shared` is absent or this
  share's; a copy another share holds is passed over and never written; and the D7 sentence. The "What it never does"
  paragraph is unchanged but for naming the question beside the one git.

No other product file moves. `src/shared/**`, the renderer, `capabilities.ts`, `arrival.ts`, `sessions.ts`, `store.ts`,
`orchestrator.ts` and `disk.ts` are untouched.

## 5. The words

None added, changed or removed (D9). The words the probe grades are spelled in the probe: `~/p1-2`, `~/p1 or ~/p1-2`,
`Tortie could not write the rules. Nothing was started.`, `orchestrator`.

## 6. The rows (builder `main`): `src/main/sharing/__tests__/p3796-rejoin.test.ts`, every title beginning with its id

The world is `p3792-into.test.ts`'s (copy its fake cloner, core and `codeRowOf` shape, or import shared pieces from
`./bare-repo` only; a helper of 10+ lines used by both files moves into `bare-repo.ts` or a sibling `__tests__` helper, per
CLAUDE.md's duplication rule). Shares A and B as in §0.1. Every snapshot is every entry under the folder, `.git` included:
kind, mode, bytes' sha256, a link's target and `mtimeMs`.

- **AD1 the question over every shape, against `ensureSharedFolder`.** The nineteen shapes of §0.1 B, plus a marker
  `B\r\n`, a marker of exactly 64 bytes, a marker with a UTF-8 BOM before `B`, and the project itself a link to a clone whose `.tortie-shared` holds `B\n` (both read it where it really is,
  both accept): for each, on a fresh folder, `sharedFolderAdmits(project, B)` is
  asked, then `ensureSharedFolder` is driven on a SECOND fresh folder of the same shape, and the two must agree (yes ⇔ ok)
  in every row; the truth table is the parent's (§0.1 B: yes for absent, `B\n`, `B`, no for every other). Before and after
  the question, the project and the outside folder's snapshots are equal (mtimes included). Each FIFO row answers in under
  1 s with no writer. With `shareId` null: yes for absent alone. With `shareId` `'x'`, `B.toUpperCase()`, 31 and 33 hex: no
  for every shape, absent included. Red if the question reads with its own `fs` call, follows a link, accepts any shape the
  parent refuses, or writes.
- **AD2 it never throws.** `project` `''`, `'relative/p1'`, a missing path, a file, a link loop, a path holding NUL, a
  number cast to string: false, no throw, nothing logged.
- **AD3 the plan and Into.** `cloneFolderPlan` asked directly (IN1's shape) with `admits` false for `~/p1`: `adopt` null,
  `recorded` and `free` as before; `admits` asked only after `holdsClone` answered true (a spy records the order). `intoOf`
  over a world whose `~/p1` is a clone of the remote with share A's `.tortie-shared`: `{ folder: '~/p1-2', existing: null
  }`; with no `.tortie-shared`: `{ folder: '~/p1-2', existing: '~/p1' }` (379.2's); with each hostile shape of AD1:
  `existing` null.
- **AD4 the re-join, driven.** §0.1's world 1 with HEAD's modules and records faked as in the harness (`read: { rows: {},
  sealKnown: true }`, `write: true`): Into `{ folder: '~/p1-2', existing: null }`; the Code row `done ~/p1-2`; the clone
  engine started once, for `p1-2`; `deps.isCloneOf` never asked of `~/p1` (a spy wrapping the default); Start answers `{ ok:
  true, sessionId: 'local-1', sentence: null }` with ONE `createSession` whose `projectPath` is `<home>/p1-2`;
  `<home>/p1-2/.tortie-shared/.tortie` is `B\n`; `~/p1`'s snapshot equal before Join and after Start; the D8 line logged
  once and naming no path (the logger mocked to record). Then the shapes of AD1 at `~/p1` (a clone of the remote): `absent`,
  `B\n` and `B` adopt `~/p1` with no clone; every other clones `~/p1-2` and leaves `~/p1`'s snapshot equal.
- **AD5 the recorded branch.** §0.1's world 2 (no `~/p1`; the recorded `~/p1-2` share A's): the Code row `done ~/p1`, one
  clone for `p1`, `~/p1-2` unchanged, `isCloneOf` never asked of `~/p1-2`. The recorded `~/p1-2` with `B\n`: adopted.
- **AD6 Into and the Code row agree.** IN1's governing question over AD1's shapes at `~/p1` (a clone of the remote): the
  Code row's folder is the one Into named (`existing` exactly when adopted), for every shape reachable before Join; the
  `B\n` and `B` rows, which cannot exist before Join (§0.1 item 5), are asked of the setup alone and named in the row's text.
- **AD7 the stuck join heals once.** §0.1's A5: a record `{ folder: ~/p1, Code done, started: false }` over `~/p1` holding
  share A's marker; the setup reads it back: the Code row goes `running` then `done ~/p1-2`, ONE clone; five passes more
  (`noteSetupMoved`) and a second relaunch over the saved record clone nothing; Start makes one session in `~/p1-2`; `~/p1`
  unchanged. The same record with `started: true`: Code stays `~/p1`, no clone, Start answers the session it has. Red if
  the `run.started ||` clause or the question is taken out of the early return.
- **AD8 the one rule, read with the TypeScript parser** (IN2's style, over in-memory copies, each red beside a comment-only
  copy that stays green): `sharedFolderAdmits(` is called in `setup.ts` at exactly three places, `intoOf` (second argument
  the literal `null`), `chooseFolder` and `advanceCode` (second argument `memberShareIdOf(run.joinId)`); in
  `cloneFolderPlan`, `adopt` is a conditional whose test is `holdsClone(bare) && admits(bare)` in that order; in
  `chooseFolder` every `deps.isCloneOf(` on the recorded folder is the right operand of an `&&` whose left asks `admits(`;
  in `folder.ts` the question calls `markerOf(` and none of `readAt(`, `readSmall(`, `replaceAt(`, `writeNewAt(`,
  `takeAwayAt(`, `mkdir`, `takeAway`. Ablations: the plan without `admits`; the recorded branch asking git first; Into handed
  a share; the early return without the question; the early return without `run.started ||`; the question reading the
  marker with `readAt` directly.

**Moved on purpose, named in the builder's report:** `p3792-into.test.ts` IN1 "the plan, asked directly" (its `ask` objects
gain `admits: () => true`, every expectation unchanged) and IN2's anchors `INTO_PLAN` and `WALK_PLAN` (the new spellings;
every ablation of IN2 still red). Any `p379-setup.test.ts` row that builds the plan's `ask` likewise. No expectation of any
other existing row moves; if one must, the builder stops and names it.

## 7. Gates that read this phase's files

`gate:sharedfolder` (inside `npm run build`; `src/main/sharing/**`), `conformance:pocket` (`src/main/sharing/**`),
`gate:contract`, `gate:checks` (a new `*.test.ts` under `src/`), and `npm test` (the p379, p3792, p380 and p3801 sharing
files among it). `conformance:pocket:hostile` and `gate:onlyadd` are run once by the integrator to show the phone unmoved.
Run the new vitest file under `TZ=UTC` too (the memory rule: CI runs UTC).

## 8. The probe (builder `probe`): `build/p379/probe-p379.mjs`, `probe:p379`

`package.json`'s `probe:p379` line does not change. Verifiers and the integrator run it, under the lock, outside the history
block, with `NPM_CONFIG_UPDATE_NOTIFIER=false`; the builder runs `--grader-self-test`, `--preflight` and `--list-graders`
with `node` (never through `npm run`), and may develop against single arms under the lock, saying so. Exit 0 when every arm
passed, 1 when one failed, 2 when it could not run or an arm could not be read.

**The fourth parent.** `P379_REJOIN_PARENT_CHECKOUT`, a built `3fed991f` (`wt-p3796-parent`); `REJOIN_SNAPSHOT =
'3fed991f'` beside `OPEN_SNAPSHOT`. The preflight refuses (exit 2) when RU is asked and the variable is unset, the checkout
lacks `out/main/index.js` or `node_modules/electron/dist`, its `out/` is older than its sources, its
`src/main/sharing/folder.ts` declares `sharedFolderAdmits` (that is HEAD, not the parent), or its `src/main/sharing/setup.ts`
lacks `SETUP_START_RULES_NOT_WRITTEN`'s sentence. The default arm list gains `RU` after `RJ`.

**RJ, moved on purpose** (`adopthead`, after OP (2), as now): Leave (Settings' own press) taken effect; then TWO snapshots
of `<home>/p1`, at least 6 s apart (longer than `ALIVE_TOUCH_MS`): every entry outside `.git` (kind, mode, bytes' sha256,
link target, `mtimeMs`) and, for `.git`, `HEAD`, `config`, every ref's bytes and `git status --porcelain --ignored`
(the probe's own git, no config of his); the two must be equal, else RJ reads UNREADABLE ("something of the first join
still writes into its copy after Leave", printed). His fresh Orchestrator link; the join sheet's Into reads exactly
`~/p1-2` (no ` or `), the arrival's `into` `~/p1-2` and no `intoExisting` key; Join, the only press; the Code row done with
detail `~/p1-2`; `<home>/p1-2` a clone whose origin is P1's https URL; no `.tortie-clone-` sibling left; Start (the sheet's
own press) draws no refusal and makes ONE session named `orchestrator` whose project is `<home>/p1-2`, its stand-in
launched once; `<home>/p1-2/.tortie-shared/.tortie`'s sha256 is the second join's share's (`memberIdOf(jid2)`, never the id
printed) and differs from the first's; and `<home>/p1`'s snapshot, taken again after Start, equals the first. 379.2's delete
step and the press after it are removed. **OP (3) moves with it**: it ends and removes the second join's session and takes
away `<home>/p1-2` (the folder of the started join it presses), not `<home>/p1`.

**RU, new** (copy `rejoinparent`, `<run>/rejoinparent-profile`, socket `gmux-p379r…`, role `joiner`, its HOME holding the
probe's own clone of the project at `~/p1` as `adopthead`'s does; after `adopthead`, one at a time, inside the owner's last
launch). LAUNCH 1 at the fourth parent (`tmuxSocket: null`, so the scratch server it starts outlives the quit and the
relaunch reads it): a fresh Orchestrator link, Join, the Code row `done ~/p1`, the coordinator's `~/p1/.tortie-shared` made
(waited for as `adoptDrive` waits); Leave; a fresh link; Into `~/p1 or ~/p1-2`; Join; Code `done ~/p1`; Start (the sheet's
press) draws exactly `Tortie could not write the rules. Nothing was started.`, makes nothing and launches no stand-in. FAIL
(not UNREADABLE) when the parent does not show this: the comparison would mean nothing. `<home>/p1`'s two snapshots as in
RJ. The native Quit row clicked in main. LAUNCH 2 at HEAD over the SAME profile, naming the socket: within 60 s the second
join's setup reads Code `done ~/p1-2` with one clone made (the Code row seen `running` at least once, printed), Start (the
sheet's press) makes ONE `orchestrator` in `<home>/p1-2`, its marker the second join's share's, and `<home>/p1`'s snapshot
equal to launch 1's. Its readings print the Code row's states in order.

**IN and IP read exactly as now** (their plants hold no `.tortie-shared`). **PH** reads one more point after
`rejoinparent`. **RUN** covers the new copy: every pid ended, its socket gone, its plant removed with the run, the census
unchanged at both its launches.

**Graders** (`build/p379/fixtures/graders.json`): RJ's honest reading rewritten, one broken reading per new or moved clause
(each red on that clause alone: an ` or ` in Into, an `intoExisting` present, Code `~/p1`, a `.tortie-clone-` left, a
refusal drawn, two sessions, a session in `~/p1`, a marker equal to the first's, a `~/p1` entry moved, the two pre-snapshots
unequal reading UNREADABLE); RU's honest reading and one broken per clause (the parent not refusing, HEAD keeping `~/p1`, two
clones, `~/p1` moved), one UNREADABLE each. `RU` joins `NOT_RECORDED`; RJ stays there. `--grader-self-test` shows each red on
its own break. Every word graded is spelled in the probe.

**Header, checks table, CLAUDE.md.** The header's launches, arms and inputs gain `rejoinparent`, RU and
`P379_REJOIN_PARENT_CHECKOUT`, and RJ's line is rewritten. `build/verification-checks.mjs`'s `probe:p379` entry (`:2117`,
its comment and its needs string) names the fourth parent ("and when RU is asked a built rejoin parent
(P379_REJOIN_PARENT_CHECKOUT)"). CLAUDE.md's `probe:p379` row gains, at its end: "Since Phase 379.6 (build/p3796/SPEC.md §8)
RJ is moved on purpose: after Leave a fresh Orchestrator link's Into reads `~/p1-2` alone, the Code row `~/p1-2`, a fresh
clone, and Start makes ONE session there, `<home>/p1` (outside `.git` byte for byte with its mtimes, its `.git` by HEAD,
config, refs and status) as it was after Leave; and one more joiner after `adopthead`, `rejoinparent`, launched at a fourth
parent, `P379_REJOIN_PARENT_CHECKOUT` (a built `3fed991f`, 0.122.0, or exit 2 when RU is asked), which joins, leaves, joins
again and reads Start's `Tortie could not write the rules. Nothing was started.`, then again at HEAD over the same profile,
where that join clones `~/p1-2` and Start makes ONE session (RU); profile `rejoinparent-profile`, socket `gmux-p379r…`; not
yet measured with them." Not yet measured: one clone and two launches more, about 2 to 4 minutes beside the 453 to 469 s of
379.2's runs.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

- `main`: `npm run typecheck`; `node_modules/.bin/vitest run src/main/sharing` (and the new file again with `TZ=UTC`); `npm
  test`; `npm run build` (which runs `gate:sharedfolder`, `gate:checks` and `gate:contract`); `npm run conformance:pocket`.
  Its report shows each AD ablation red and the parent harness's three readings flipped at HEAD (§0.1 A1, A2, A4 and A5 now
  clone or pass over; B unchanged).
- `probe`: `node build/p379/probe-p379.mjs --grader-self-test`, `--list-graders`, `--preflight` (with the four parent
  variables set); `npm run gate:checks`; optional development runs of RJ and RU alone under the lock, saying so.
- The integrator: the full battery (`npm test`, `npm run build`, `smoke`, `smoke:t3` and `package` are the main session's
  per the brief; the integrator runs what the brief allows it and names the rest), `conformance:pocket`,
  `conformance:pocket:hostile`, `gate:onlyadd`, then ONE run of `probe:p379` with all four parents.

## 10. The proof for the verifier (Tier 3)

**10.1 The gates**, re-run once: `npm run typecheck`, `npm test`, `npm run build`, `conformance:pocket`,
`conformance:pocket:hostile`, `gate:onlyadd`.

**10.2 ONE app run**: `probe:p379` with `P379_PARENT_CHECKOUT`, `P379_START_PARENT_CHECKOUT`, `P379_OPEN_PARENT_CHECKOUT` and
`P379_REJOIN_PARENT_CHECKOUT`, every default arm, exit 0, under the lock, with the load beside its time.

**10.3 Method 1, the attack** (the verifier's own harness over HEAD's shipping modules, in a scratch copy, never committed):
(a) every AD1 shape and any the verifier adds (a marker of 33 bytes with a NUL, `B` in a decomposed spelling, a
`.Tortie-Shared` folder on the case-insensitive disk holding `B\n`, a marker on another volume is not reachable and is
skipped); (b) `.tortie-shared` a link to a folder outside holding `B\n`: passed over and the outside folder's snapshot
equal; (c) a FIFO at `.tortie-shared` and at its `.tortie`, no writer: the question answers in under 1 s; (d) a link swapped
in under `.tortie-shared` BETWEEN the question (absent: yes) and the coordinator's `ensureSharedFolder`: the coordinator
refuses as at the parent and nothing outside the project is written (stated, §12); (e) `~/p1` itself replaced by a link
between Into and Join; (f) `~/p1`'s bytes re-derived by the verifier's OWN walker before Join and after Start in AD4's world
and in the app run; (g) the question rewritten in `setup.ts` with `existsSync(join(folder, '.tortie-shared'))`:
`gate:sharedfolder` clause 5 red (and restored by sha256); (h) the heal pushed: a not-started join whose fresh copy's
`.tortie-shared` the verifier defaces five times: at most five clones more, each in the next free folder, no folder
written into but the fresh one, and a started join defaced: no clone; (i) `app.log` after the app run: the D8 line at most
once per walk and no path, no share id.

**10.4 Method 2, the parent measured**: RU's first half live at 0.122.0 (the app run); and this step's harness (§0.1,
`scratch/p3796/spec/harness/p3796-spec-parent.test.ts`) run by the verifier in a copy of the parent and in a copy of HEAD:
at the parent its readings are §0.1's; at HEAD A1 reads Into `~/p1-2` alone, A2 and A3 a clone into `~/p1-2` and Start ok,
A4 a clone into `~/p1`, A5 the heal, and B unchanged (the parent's `ensureSharedFolder` is HEAD's).

**10.5 Verdicts** are typed (`verdict`, `evidence`, `problems`), name the independent steps taken, and give the history
stats and the Electron count.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `main`

- `src/main/sharing/folder.ts` (D1)
- `src/main/sharing/setup.ts` (D2, D3, D4, D7, D8; its header)
- `src/main/sharing/__tests__/p3796-rejoin.test.ts` (new, §6)
- `src/main/sharing/__tests__/p3792-into.test.ts` (IN1's plan row and IN2's anchors, moved on purpose)
- `src/main/sharing/__tests__/p379-setup.test.ts` and `src/main/sharing/__tests__/bare-repo.ts` only if §6's moves or a
  shared helper need them, named in the report

No renderer file and no `src/shared/**` file: the Into decision (D4) needs none.

### 11.2 Builder `probe`

- `build/p379/probe-p379.mjs` (RJ moved, OP (3) moved, RU and `rejoinparent` new, PH, RUN, the preflight, the header)
- `build/p379/fixtures/graders.json` (and `recorded.json` untouched; RU and RJ in `NOT_RECORDED`)
- `build/verification-checks.mjs` (the `probe:p379` entry alone)
- `CLAUDE.md` (the `probe:p379` row alone, §8's text)

`package.json` does not change.

### 11.3 The integrator reconciles

- `CHANGELOG.md` (§11.4).
- `build/p3792/SPEC.md` D12's row and §11.6, and `build/p379/SPEC.md` D18's row: one line each, "cured by Phase 379.6
  (build/p3796/SPEC.md D3, D4, D7)".
- This file's `§As built`.
- `docs/audits/contract-baseline.txt` only if `gate:contract` says it moved, which it should not (the Contract row); a move is
  a defect to name, not to regenerate.
- The seam between the two builders is the words and folders the probe grades (§5, §8) against what `main` builds; the
  integrator runs the probe once and reconciles any difference by fixing the side that departs from this spec.

### 11.4 The CHANGELOG

Under `## Unreleased`, a new `### Fixed` after the existing `### Changed`:

`- Joining a shared project again after leaving it no longer stops at Start: the code now goes into a fresh copy beside the one the first join used, and that old copy is left as it was until you remove it`

(no link; the follow-up adds ` ([`<hash>`](https://github.com/gregce/tortie/commit/<hash>))`).

### 11.5 The menus line for the commit body

"Menus: none changes and none is added; no user-facing surface is added, renamed or removed."

### 11.6 For the backlog and the tortie.sh page (the main session)

The running-log line, and the site's limit sentence retired at the release's sync on his word. Nothing replaces it: the
behaviour no longer needs a step.

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- **A second copy stays on disk.** The first join's copy (`~/p1`) is never cleaned up or named; the person removes it if they
  want (the entry's "What is NOT").
- **The question and the coordinator are two reads.** A project process that puts a `.tortie-shared` (another share's, or a
  link) into a fresh or adopted copy between the setup's question and the coordinator's `ensureSharedFolder` makes the
  coordinator refuse and Start say `Tortie could not write the rules. Nothing was started.`, as the parent does for every
  such copy; nothing outside the project is written (the disk door). D7 then chooses again before Start (§3.1).
- **D7's bound.** Before Start, each deface of the chosen copy's `.tortie-shared` by a project process costs one more clone,
  up to `~/<name>-99`, then `no free folder`. After Start, nothing re-chooses.
- **Into's one unmatched case** is a `~/p1` already carrying the not-yet-made join's own marker, which cannot exist (§0.1
  item 5).
- **A case-only spelling** (`.Tortie-Shared`) on a case-insensitive volume is the same folder to both `lstat` and
  `ensureSharedFolder`, so both read it alike; on a case-sensitive volume it is another name, ignored by both alike.

## 13. What is NOT in this phase

- Cure (ii): removing, renaming or rewriting anything in the first copy, its `.tortie-shared` included.
- Cleaning up old copies, or telling the person a second copy was made beyond the Code row's and Into's folder.
- Any change to a Sessions join, to his Mac's side (the hub, the door, the invite), to a phone, or to `ensureSharedFolder`,
  `markerOf`, `readSmall` or `disk.ts`.
- Any new word, row, hover, toast, menu row, channel, event, type or setting.
- The tortie.sh and backlog edits (the main session's, §11.6).

## 15. Open questions for him, with the default the build proceeds on

| # | Question | Default |
| --- | --- | --- |
| Q1 | The entry says one **Fixed** item; the brief's table line says one Changed item. Which heading? | **Fixed** (the entry, CHANGELOG.md's own rule for a fix, and the brief's own integrator line), under a new `### Fixed` after `### Changed` |
| Q2 | The entry tiers this Tier 2 with an attack; the brief asks Tier 3. D7 adds a clone the parent would not make. | **Tier 3** with the attack and the parent measured |
| Q3 | D7, the heal: should a join already stuck on 0.120.0 to 0.122.0 clone a fresh copy by itself after the update (before Start only), or stay stuck until the person leaves and joins again? | **Heal** (D7): the retired site sentence leaves no other way out short of Leave and join again |
| Q4 | D8's one info line in `app.log` when a copy is passed over (no path, no id). Keep it? | **Keep** |

## §As built

Integrated on 2026-12-07 by the integrator in `/private/var/tmp/tortie-wt/wt-p3796` (detached at `ae8f60e0`). Both
builders finished; the integrator rebuilt nothing of theirs and changed what is listed below.

### What the integrator changed

- `CHANGELOG.md`: a new `### Fixed` after `### Changed` under `## Unreleased`, holding §11.4's item word for word, with no link.
- `build/p3792/SPEC.md` (D12's row and §11.6) and `build/p379/SPEC.md` (D18's row): one line each, "cured by Phase 379.6
  (build/p3796/SPEC.md D3, D4, D7)" (D12).
- **Duplication (CLAUDE.md, 10+ lines).** The scan of the changed files found two blocks. (1) `makeWorld`, its counter
  and `until` were written out in both `p3792-into.test.ts` and `p3796-rejoin.test.ts`. They moved into `bare-repo.ts`
  as `worldMaker(scratch, git)` and `waitUntil(test, ms)`, and each file keeps its own default wait as a one-line `until`.
  (2) AD4's and AD6's plant of a shape at `~/p1` (16 lines, the same in both) became one helper in
  `p3796-rejoin.test.ts`, `worldWithShapeAtP1(shape)`. No expectation moved. A rescan found 0 windows.
- **The seam the app run found: `build/p379/probe-p379.mjs`'s `quitByMenu`.** In the first full run RU read UNREADABLE
  ("launch 1 did not end by the native Quit row"), and RUN failed because RU's scratch server, kept on purpose for
  launch 2, was left. A development run of `P379_ARMS=OS,OJ,RU` reproduced it with diagnostics:
  - 0.122.0's quit ran to its last line ("ending the quit");
  - the app then printed `Waiting for the debugger to disconnect...`;
  - its pid was alive 60 s after the click.

  The probe held main's inspector across the quit, which CLAUDE.md's probe:p357 row already forbids. The fix lets go of
  the inspector right after the click is scheduled and before the exit is awaited. The probe header and CLAUDE.md's row
  say so. Nothing in the product moved.
- The probe's header and CLAUDE.md's `probe:p379` row: "not yet measured" replaced by the numbers below.

The contract does not move: `gate:contract` matched byte for byte and the baseline was not regenerated.
`HELPER_USER_FLOOR` stays at 201.

### The gates (in order; times with the 1-minute load)

| Command | Where | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| `npm run typecheck` | block | 2, then 0 | first run: TS6133, an unused `outside` the integrator's own extraction left in AD6; fixed, then clean | 6 s, 17 |
| vitest `p3796-rejoin`, `p3792-into`, `p379-setup` | block | 0 | 3 files, 137 passed | 14 s, 16.6 |
| `npm run build` (`SB_ENV=TMPDIR=…`) | block | 0 | `gate:sharedfolder` PASS (6 clauses, 1,517 files, 128 fixtures, 28 of 28 ablations, 9 of 9 controls); `gate:onlyadd` PASS (4 frozen sets, 52 routes, 646 requests); contract byte for byte; every other gate inside PASS | 64 s, 15.7 falling to 10.9 |
| `npm test` | block | 1 | 26,043 passed, 39 skipped, 5 failed in 4 files: `process-table.native`, `ps.native` (×2), `p269-env-names` "kills a shell" and `preview/protocol`, the known environment failures; F15 did not fail | 135 s, 10.7 rising to 32.6 |
| those 4 files and `p379-secret-env.native.test.ts` | outside, under lock slot `electron.lock`, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh` | 0 | 5 files, 58 passed | 5 s, 32.9 |
| `TZ=UTC` vitest `p3796-rejoin`, `p3792-into` | block | 0 | 95 passed | 13 s, 31 |
| `npm run gate:sharedfolder` | block | 0 | PASS, as inside the build | 3 s, 27 |
| `npm run gate:onlyadd` | block | 0 | PASS, 4 frozen sets | 2 s, 26 |
| `npm run gate:contract`, `gate:checks` | block | 0, 0 | byte for byte; 307 check scripts | 1 s each |
| `npm run conformance:pocket` | block | 0 | 240 rules, 34,117 checks | 65 s, 24.4 |
| `npm run conformance:pocket:hostile` | block | 0 | 427 arms | 37 s, 21.7 |
| `probe-p379.mjs --grader-self-test` | block | 0 | 30 graders, 166 clauses (run again after the quit fix: the same) | under 1 s |
| `--list-graders`, `--preflight` (four parents) | block | 0, 0 | preflight PASS naming the rejoin parent with no `sharedFolderAdmits` | — |
| `gate:electron`, `gate:background`, `gate:checks` after the probe fix | block | 0, 0, 0 | floor 201 held; 32 of 32 fixtures | — |

### The app run: `probe:p379`, every default arm, the four parents

Run by its node commands outside the block, with `NPM_CONFIG_UPDATE_NOTIFIER=false`, under lock slot `electron.lock`,
with:
- `P379_PARENT_CHECKOUT=wt-p3796-p379parent`
- `P379_START_PARENT_CHECKOUT=wt-p3796-startparent`
- `P379_OPEN_PARENT_CHECKOUT=wt-p3796-openparent`
- `P379_REJOIN_PARENT_CHECKOUT=wt-p3796-parent` (`3fed991f`)

| Run | Exit | Arms | Time, load |
| --- | --- | --- | --- |
| 1, before the quit fix | 1 | 28 passed; RU UNREADABLE (the held inspector); RUN FAIL ("every scratch socket of the run is gone": RU's kept server, which RUN then ended) | 564 s, 17.2 falling to 3.9 |
| development `P379_ARMS=RU` | 2 | stopped after H0, because RU needs OS's link | 30 s |
| development `P379_ARMS=OS,RU` | 2 | stopped after OS, because RU needs OJ | 37 s |
| development `P379_ARMS=OS,OJ,RU`, with diagnostics | 1 | reproduced: quit `exited: false`, pid alive, `Waiting for the debugger to disconnect...` | 124 s, about 4 |
| development `P379_ARMS=OS,OJ,RU`, with the fix | 0 | PA, H0, OS, OJ, RU and RUN passed | 76 s, 3.4 |
| 3, every arm | 1 | 29 passed; RUN FAIL on one clause alone, "his shell history did not move" (below) | 685 s, 3.3 rising to 31.3 |
| **4, every arm** | **0** | **30 of 30 passed, 0 failed, 0 unreadable** | **503 s, 43.6 falling to 20.1** |

**What run 4 read (run 3's RJ readings, which run 4 reproduced)**

- **RJ.** After Leave, `~/p1` was read twice, 6,559 ms apart. Both reads were equal: 569 entries, `.git` by HEAD,
  config, refs and status. A third read after Start was equal too. On the fresh link:
  - the sheet's Into reads `~/p1-2`, with no ` or `;
  - the arrival carries `into: '~/p1-2'` and no `existing`;
  - Join was the only press;
  - the Code row reads `done ~/p1-2`;
  - `~/p1-2` is a clone of P1's https URL and the only copy made, with no `.tortie-clone-` folder left;
  - Start drew no refusal and made ONE `orchestrator` there, with its stand-in launched once there;
  - the second join's marker is its own share's and differs from the first's.
- **RU, launch 1, at 0.122.0 (the parent, measured LIVE).** The second join's Into read `~/p1 or ~/p1-2` and its Code
  row `done ~/p1`. Start answered `{ ok: false, sentence: 'Tortie could not write the rules. Nothing was started.' }`,
  with 0 sessions and 0 launches. `~/p1` was unmoved after Leave. The native Quit ended the app (exit read as 1, the
  quit's SIGKILL to self). The launch took 17.3 s.
- **RU, launch 2, at HEAD over the same profile.** The Code row went `running`, then `done ~/p1-2`, 4,414 ms after the
  launch. No setup sheet was drawn in the main window, so Settings' Set up was pressed and Start was pressed in the
  Settings window. Start made ONE session in `~/p1-2`, its marker the second join's share's. `~/p1` was unmoved since
  Leave. The launch took 14.6 s.
- **IN and IP read as before**: IN's Into reads `~/p1 or ~/p1-2` over a plant with no `.tortie-shared`, and the Code
  row adopts `~/p1`.
- **PH**: the phone's answers are H0's but the clock, at every point. **RUN** passed: every pid ended, every socket gone,
  the census unchanged, his history unmoved across the run.

**Run 3's history move.** His `~/.zsh_history` went from `742825 1796659162` to `743042 1796663737`:
- it moved at 12:15:37, about 426 s into run 3, between SE (413 s) and IP (430 s), as the open parent's adopt launch
  began;
- the probe's 180 s quiet wait saw no further move, and neither did a read at 12:20:08;
- it did not move during run 4;
- every process of the run had a scratch HOME and `HISTFILE=/dev/null`;
- 217 bytes, at one moment, is what one or two of his own commands write.

It was not read further; only `stat` is allowed.

### Machine, history, leftovers

- **History.** `742825 1796659162` and `23166 1790702242` at the start and through run 1, the development runs and the
  gates. `~/.zsh_history` moved once, during run 3 (above). From then on, to the end, it read `743042 1796663737` and
  `23166 1790702242`.
- **Disk.** 83 to 85 GiB free.
- **Electrons at the end.** The count is the set that was there before the run: his Tortie (pid 39892), its two crashpad
  handlers, and Chrome's, Cursor's and Slack's handlers. No process naming the run, no socket and no lock slot is left.
- **Rule slips.** Several reads (`sed`, `tail`, `ls`, `find`, `uptime`, `stat`) and the heredoc that wrote this
  section ran in the tool's own shell outside the history block. The history did not move across any of them.

### Menus

None changes and none is added; no user-facing surface is added, renamed or removed.

### Stated, not fixed

§12 stands as written. Two more points:
- a first launch at 0.122.0 whose join is never started keeps its setup sheet up; RU closes it with the sheet's own
  Later;
- at HEAD after the update, the stuck join's setup sheet is not drawn by itself in the main window, so Start is reached
  through Settings' Set up, the probe's own fallback. This phase does not move when the sheet is drawn; it is
  printed, not graded.

### The verify round, and the main session's own checks (2026-12-07)

The first verify round's two lenses and its fixer were refused by a usage limit; the run was resumed once the limit lifted, serving the spec, both builders and the integrator from cache. **Both lenses approved** with nits only. The app lens walked every entry of both kept joiners' `~/p1` and `~/p1-2`, `.git` internals included, by sha256, mode and mtime, re-derived the probe's digest from disk and bounded every mtime in `~/p1` against Leave and the HEAD launch. The attack lens drove 27 rows of its own over the shipping `setup.ts`, `folder.ts` and `disk.ts` at HEAD and at 0.122.0, with 21 shapes of `.tortie-shared` the builders did not plant and a link swapped in between the question and the clone. Its nits, stated not fixed: with the marker read by a plain fs call the AD1 FIFO rows hang rather than go red, and it is `gate:sharedfolder` clause 5 that catches that plant; a stray harness of an earlier refused agent sat in its scratch copy and never in the worktree.

While the lenses were refused, the main session ran checks of its own: 24 hostile shapes through `sharedFolderAdmits` in a scratch copy, each answering as specified, nothing on disk moved, and agreeing with `ensureSharedFolder` (Start works exactly where the question says yes); six hostile edits (the question always yes, the marker compared by prefix, the recorded branch unguarded, no heal, Into ignoring the marker, a heal after Start), each red in the three sharing test files (46, 2, 4, 3, 25 and 3 tests); a plain `node:fs` read of the marker red in `gate:sharedfolder` clause 5; and `probe:p379` with every arm beside the four parents, kept, **30 of 30 PASS** (504 s), its kept world read by hand: the first copy's marker the first join's, the second copy's its own, both at one commit. His histories unmoved across it.
