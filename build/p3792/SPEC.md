# Phase 379.2 — "yeah lets make it so and then cut 0.120" — Shared Projects, Orchestrator: Open brings back an orchestrator's project, and Into names the folder the code goes in — SPEC

Written by the spec step on 2026-12-04 in `/private/var/tmp/tortie-wt/wt-p3792`, a detached worktree at origin/main
`cec8c95e` (Phase 379.1 landed, `6433df41`, and its follow-up). **`git diff cec8c95e` in the worktree must be exactly
Phase 379.2's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p3792-parent` (`cec8c95e`,
built by the main session: `scratch/p3792/main/build.log` ends `exit 0`, read by this step). probe:p379's other two
parents stay as they are, built, and nobody edits or installs anything in any parent:
`/private/var/tmp/tortie-wt/wt-p3791-v119` (`3e87955d`, 0.119.0, `P379_PARENT_CHECKOUT`) and
`/private/var/tmp/tortie-wt/wt-p3791-parent` (`3a493fcf`, Phase 379 as landed, `P379_START_PARENT_CHECKOUT`, which SP
reads).

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
379.2" whole: the tortie.sh docs check for 0.120.0 (`wf_e4a43ee0-bba`), its three mechanism items, its proof and its
"What is NOT in this phase"; then `build/p379/SPEC.md` as landed (D15, D18, D19, D20, §6, and §As built's fix round,
lens C: `onStarted`, `sharing:started`, the main window opening the session Start made) and `build/p3791/SPEC.md` (Start,
the ready line, `lineRead`), moved only where this phase's charter moves them (D18's Into, D19's Open). His standing
rulings bind: **no regression against today** (a scenario worse than the parent is a defect: fix it or drop the part,
and name which); a phone is answered as before (no phone byte, route, hash line or frozen set moves); just enough words;
no tmux vocabulary on screen; native menus only; nothing released, tagged, version-bumped, archived or uploaded (0.120.0
follows on his word once this lands).

| | |
| --- | --- |
| Subject | `fix(sharing): Open brings back an orchestrator's project, and Into names the folder used` (the entry's) |
| First body line | `Phase 379.2: Open opens an orchestrator join's project, and Into says where the code goes` (the entry's) |
| Semver | **No new item.** The commit joins Phase 379's first Added item under `## Unreleased`, whose words stay true as written (D14); the follow-up docs commit adds this commit's link after `6433df41`'s. It ships in 0.120.0 |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `product` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2** (the entry's): one rendered surface (the join sheet's Into row), one main-side open of a project that already exists, and one reading of a folder name; no new state, no route, no process. The gates, ONE app run (probe:p379 with its five new arms beside a third parent, §8), and **one independent method: the attack** of §10.3 on Open and on Into, done by the verifier and by no builder (the entry's "an attack on Open … or the parent measured by a harness of the verifier's own"; the second may be added, it is not required) |
| The cure | **Open**: on an Orchestrator join after Start, Settings' Open asks main through the channel it already calls (`sharing:openJoin`); main tells the main window by Start's own event, `sharing:started`, now carrying the clone's folder, and brings that window forward; the main window opens the clone's project with the orchestrator in front while it is listed, the project alone once it is not, and main's own add sentence when the folder is gone. Before Start the row still reads Set up; a Sessions join's Open is the parent's. **Into**: Into and the setup read ONE folder rule, declared once in `setup.ts` (adopt `~/<name>` when it is a clone of the share's remote, then the folder the join recorded, then the first free). Before Join the share's remote is unknown, so where `~/<name>` already holds a git repository of its own (which may be a clone of the project) the sheet names both folders, that one first (`~/p1 or ~/p1-2`, the hover saying when the first is used), and where the project's own name cannot be a folder in the home it names none; the sheet never names a folder the code does not go in. **The re-join** reproduces at the parent and is stated, not fixed (D12) |
| Menus | **None changes, and none is added.** Open is a button on Settings' Shared Projects page and no menu row; File → Join a Shared Project…, Share Project…, a `Shared with` row's native menu (`Send Keys` among its rows) and Settings' Set up reach what they reached. `src/main/menu.ts` gains one exported helper (`raiseAppWindow`, D2) taken out of `openFolderOnMachine` and adds, renames or removes no row. CLAUDE.md's rule (a phase that adds, renames or removes a user-facing surface updates the menus) is met by naming that no surface is added, renamed or removed |
| Contract | **Does not move.** `docs/audits/contract-baseline.txt` records invoke channels (`[ipc.invoke.channels] count=287`), the schema, `gmux.*` storage keys (40), `GMUX_*` env names (120), smoke modes (39) and the bundle refusal counts; it reads NO event names (`build/contract-inventory.mjs` §1 to §6; Phase 379's fix round added `sharing:started` and `sharing:takenBack` with the baseline unmoved, build/p379/SPEC.md §8), so the brief's "a new event name is a contract change" does not apply here, and this phase adds no event anyway: Open reuses `sharing:started`. What moves are TYPES, which the inventory does not read: `SharedArrival.intoExisting?` and `SharedStarted.folder?`, each appended and optional (`src/shared/ipc/sharing.ts`), and two main-internal seams (`JoinLinkReaders.intoFor`'s answer, `SharedProjectsDeps.openOrchestrator`). The probe's `P379_OPEN_PARENT_CHECKOUT` is read under `build/` alone and is not a `GMUX_*` name. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (201).** probe:p379 is extended and no probe is added; the spec step's harness is scratch and never committed |
| CHANGELOG | **None in the phase commit** (D14) |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout and his other repositories read only; no
`npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps` runs under
`zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`); the rest
outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM`
unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`, and never under `sandbox-exec`. His histories are stat'd (`stat -f '%z %m'
/Users/gdc/.zsh_history /Users/gdc/.bash_history`) before and after every run; a move across a run of yours means start
nothing for three minutes and stat again, and report if it moved again while yours ran. No real agent, key, network,
ssh, second Mac or `gh`; the stand-ins only (probe:p379's `claude` stand-in and made-up canaries,
`build/p330/tailscale-standin.mjs` behind `GMUX_TAILSCALE_BIN`, `build/p332/dns-standin.mjs` behind
`GMUX_POCKET_NAME_SERVERS`). No LaunchServices, `lsregister`, `open` or Apple Event. `-L gmux` is named only by
`build/electron-run.mjs`'s census, with `list-sessions`. End only pids you started, each re-read by `ps -p <pid> -o
command=` right before its signal, in a `finally`; never `pkill`, `killall`, a `pgrep` pattern or a negative pid; never
stop his Tortie (a bare `Tortie`; read its pid yourself), his tmux server or his other Claude sessions. His live profile,
keychain, credentials, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, any conversation store and any crash report are
never opened. Every Electron goes through `build/electron-run.mjs` inside `build/harness-socket.mjs` with a scratch
profile, HOME and socket, under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p3792-<role>`, released with
`lock.sh release <slot>` in a trap or `finally`); `uptime` before each heavy command, waiting while the one-minute load
is above 150; `df -h /System/Volumes/Data` before a build or a probe (under 8 GB free, stop and report; 13 GiB at this
step's start); the Electron count once at the end with CLAUDE.md's command. Scratch is
`/private/var/tmp/tortie-wt/scratch/p3792/<role>/`. **THE REPOSITORY IS PUBLIC**: "he", "the second person", no names,
no host name of his machines; every fixture name and path is invented. smoke, smoke:t1, smoke:t3 and packaging are the
main session's. **ELECTRON IS UNPACKED IN THE WORKTREE** (`node_modules/electron/dist/Electron.app` read by this step),
**BUT ITS `out/` IS NOT BUILT YET**: the probe refuses an `out/` older than its sources, so the integrator builds before
the app run.

## 0.1 What the parent does, run rather than read (each binds)

The spec step drove the parent's SHIPPING modules with a harness of its own (§2): `p3792-spec-parent.test.ts`, inside an
APFS clone of the parent made for it (its key files equal to the parent's by sha256, its `.git` link removed at once), run
by the parent's own vitest 4.1.10; `electron` mocked with a reversible seal over a scratch `userData`; the typed IPC
wrapper and the event broadcaster recorders; the clone engine p379-setup's fake (the system git cloning a bare
repository the harness made); the session core a recorder; and REAL: `../sessions.ts`, `../setup.ts`, `../ipc.ts`'s
registrar, `../arrival.ts`, `../link.ts`, `../store.ts`, `../folder.ts`'s shared folder and materializer, the confirm
records, and the adoption check, which asks git for a folder's origin. Every path and name is invented.

1. **Open does nothing for an Orchestrator join after Start.** A joins store holding three joins (an Orchestrator join
   whose setup record says Start made `local-7` in its clone, an Orchestrator join before Start, and a Sessions join with
   its tab closed), started through `startSharedProjects`, the setup reading the joins through `sessions.ts` as the app
   does, and the shipping registrar's `sharing:openJoin` handler called with each join's `share:<id>` as Settings' Open
   press calls it (`SharedProjectsSection.tsx:762-764`, `api.openJoin(id)`):

   | Join | Settings' row (`joinOpenLabel` over `setup.started`) | Store writes | Joins told | Sessions told | `onStarted` listeners told | Events sent | Answer |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | Orchestrator, after Start | `Open` (started `true`) | 0 | 0 | 0 | 0 | 0 | `undefined` |
   | Orchestrator, before Start | `Set up` (started `false`) | 0 | 0 | 0 | 0 | 0 | `undefined` |
   | Sessions, tab closed | `Open` | 1 (`open: true`) | 2 | 2 | 0 | 0 | `undefined` |

   So the button the parent draws after Start sends a press main drops at once: `openSharedProject`'s
   `if (join === null || isOrchestrator(join)) return;` (`src/main/sharing/sessions.ts:1011`). Nothing tells the main
   window anything, and the window behind Settings moves nowhere.
2. **Into against the Code row, in six folder cases.** Each case a fresh scratch home, the link an Orchestrator link
   (`m=o`) through the shipping slot and judge, Into by `capabilities.ts`'s reader (`:760-765`, copied with only
   `homedir()` handed in), the join's record by `sessions.ts:1185`'s own call (`cloneFolderFor(name, home, taken)`), the
   setup driven to its Code row over a tree whose remote is `https://example.invalid/someone/p1.git`:

   | Case (what `~/p1` is before the link) | Into (the parent) | Recorded | Code row | Cloned | Equal |
   | --- | --- | --- | --- | --- | --- |
   | free (nothing) | `~/p1` | `~/p1` | `~/p1` | `p1` | yes |
   | **adopt** (a clone whose origin is the share's remote, in its `git@` spelling) | `~/p1-2` | `~/p1-2` | **`~/p1`** (adopted, the project added) | nothing | **no** |
   | fork (a clone of `…/someone-else/p1.git`) | `~/p1-2` | `~/p1-2` | `~/p1-2` | `p1-2` | yes |
   | another repository (`git init`, another origin) | `~/p1-2` | `~/p1-2` | `~/p1-2` | `p1-2` | yes |
   | a plain folder | `~/p1-2` | `~/p1-2` | `~/p1-2` | `p1-2` | yes |
   | **a project named `.zsh-hooks`** | **`~/.zsh-hooks`** | `~/.zsh-hooks` | **`~/p1`** (the remote's own name) | `p1` | **no** |

   Two cases are untrue at the parent, not one: the adopt case the charter names, and a project whose name is led by a
   dot, where Into names a dot folder in the home that the setup refuses on purpose (`cloneNameOf`, `setup.ts:677-685`,
   and `chooseFolder`'s recorded-folder test, `:1137`). Into is drawn before Join, from the link's name, by
   `cloneFolderFor` (`store.ts:267-278`); the setup's `chooseFolder` (`setup.ts:1131-1143`) runs after the first pull,
   when the share's remote is known, and adopts `~/<name>` first when it is a clone of that remote.
3. **The second join after Leave reproduces.** Join A clones into `~/p1` and Start A makes `local-1`; the shared folder's
   marker holds A's share id (`memberShareIdOf(A)`). Leave A (the joins file no longer holds it; the setup's Leave
   listener, `forgetSetup`, runs): `~/p1` and `~/p1/.tortie-shared` stay, the marker still A's, A's accepted copy gone.
   Join B, the same project's new link: the join records `~/p1-2` (the parent's Into `~/p1-2`), and the setup ADOPTS
   `~/p1` (Code row done, `~/p1`). B's share id differs from A's (a join's id is the hash of a signing key made at Join,
   `joinIdOf`, `sessions.ts:182-184`, and the member's share id is the hash of the join's id, `sharedProjectIdOf`,
   `manifest/shared-projects-repository.ts:180-183`). The call the coordinator makes once the Code row is done
   (`memberCloneReady` → `ensureMemberFolder` → `ensureSharedFolder(~/p1, <B's share id>)`), made by the harness itself
   over the shipping `folder.ts`, answers `{ ok: false, sentence: 'This project’s .tortie-shared folder is not this
   share’s.' }` (`folder.ts:347`). Start B, pressed twice over the
   review's version and the setup's line, answers both times exactly `{ ok: false, sessionId: null, sentence: 'Tortie could
   not write the rules. Nothing was started.' }` (`SETUP_START_RULES_NOT_WRITTEN`): `recordRules` ran first, so B's rules
   record and accepted copy are written; `writeRules` → `ensureFolder` refused, so `startOnce` returned at `:1623`; no
   session (A's `local-1` the only one), the marker still A's, no `~/p1-2`, `started` false, and NO log line says why
   (`ensureSharedFolder` answers the sentence without logging, `writeRules` answers false). Then the tortie.sh page's
   workaround, run: with `~/p1/.tortie-shared` deleted, Start B makes `local-2`, and the marker holds B's share id. So the
   docs check read it right (D12).
4. **What the tree says (read).** The link carries no remote (its grammar, `src/main/sharing/link.ts:14`, is the door's
   composer's, `joinLinkOf` in `src/main/pocket/invites.ts`), and nothing is sent before Join (THE CAP, 378 D21,
   `arrival.ts:54-60`): before Join, whether `~/<name>` is a clone of the share's remote CANNOT be asked. The main window
   opens the session Start made through `sharing:started` (`EVT_SHARING_STARTED`, `src/shared/ipc/sharing.ts:556`), sent
   by `broadcastSharing` (`src/main/sharing/ipc.ts:539`) from `setup.ts`'s `onStarted` listeners (`:1653-1671`), heard
   only by the main window (`src/renderer/state/subscriptions.ts:1043`, inside `startAppSubscriptions`, which only the main
   window's boot runs), handled by `openStartedSession(sessionId)` (`src/renderer/state/sharing-slice.ts:192-205`): it
   reads the sessions again, opens the session's project (`addProjectPath`, idempotent) and puts the session in front, and
   does nothing when the session is not listed. Main brings no window forward on it. The precedent for a Settings press
   that acts in the main window and raises it is `openFolderOnMachine` (`src/main/menu.ts:211-236`: `menuActionTarget()`,
   restore, show, focus, then its one menu action). `addProjectPath` toasts main's own refusal and answers null
   (`src/renderer/state/projects-slice.ts:248-265`), and main's add of a folder that is gone refuses with `That folder does
   not exist.` (`src/main/sessions/core.ts:4404-4415`). Restoring or restarting a session is a press, never a selection
   (`restoreSession` is reached from buttons and Restore all alone).
5. **What reads the code this phase touches.** Tests: `p379-surfaces.test.tsx` (U2 the join sheet's rows, Into `~/p1`, its
   30 words; U4 the subscription's text, `keep(sharingApi?.onStarted?.((started) => void
   openStartedSession(started.sessionId)));`), `p379-integration.test.ts` (I6, `intoFor` answering a string),
   `p379-team.test.tsx:778` (an arrival fixture with `into`), `p379-setup.test.ts` (S2 the adopt, other-project and dot-name
   cases; S5 `startedTold` equal to `[{ joinId, sessionId: 'local-1' }]`), `p379-registrar.test.ts` (mocks
   `openSharedProject`; I2 and I3 read `capabilities.ts` with the TypeScript parser over lines this phase does not touch),
   `p379-client.test.ts`, `p378-client.test.ts` and `p3781-held-names.test.ts` (`openSharedProject` over Sessions joins),
   `p340-open-folder.test.ts` (`openFolderOnMachine`, a fake electron with windows). Gates: `conformance:machines`
   condition 135 reads `openFolderOnMachine` (it sends exactly `${OPEN_FOLDER_ON_PREFIX}${id}` and starts no process) and
   reads every file under `src/renderer/settings/` (none moves); `src/main/menu.ts` triggers `conformance:handback` and
   `conformance:stoppedlist`; `conformance:pocket` RA1 to RA3 read `sharing-copy.ts`, `SharedProjectsSection.tsx` and
   `lazy-modals.tsx`; `gate:sharedfolder` reads `src/main/sharing/**` (every file call through `./disk.ts`; nothing from
   electron but `app` and the `IpcMain` type); `ablation:p313` anchors SP3c on `  handle: string;\n  project: string;`,
   the first two lines of `SharedArrival`, and SP3b on `'sharing:copyInviteLink'`.
6. **The trees.** The worktree and the parent read clean at `cec8c95e`; the parent's and both other parents' `out/main/
   index.js` and `node_modules/electron/dist/Electron.app` are present; the worktree has Electron and no `out/`. The
   parent's `sessions.ts` holds the early return of item 1 and its `setup.ts` does not hold the start parent's Skip
   sentence (`Turn on Skip all permissions for Claude Code in Launch defaults first.`); the start parent `3a493fcf` holds
   both. Between `3a493fcf` and `cec8c95e`, `sessions.ts`, `store.ts`, `arrival.ts`, `capabilities.ts`, `sharing-slice.ts`,
   `subscriptions.ts` and `JoinSheet.tsx` did not change (`git diff --stat`), so Open and Into read the same at both; only
   `cec8c95e` starts a session without Skip all permissions, which this phase's parent arms need.

## 1. The answer first

**Open** (D1 to D5). Settings' Open is unchanged: it calls `sharing:openJoin`. `openSharedProject` hands an Orchestrator
join to a seam `capabilities.ts` gives it (`openOrchestrator`), as it is already handed the setup's start; the seam asks
the setup to open the join (`openOrchestratorProject`), which, once Start made the session, tells the started listeners
`{ joinId, sessionId, folder }` and answers true, and the seam then raises the main window with `raiseAppWindow`, taken
out of `openFolderOnMachine`. The listeners are Start's own: `broadcastSharing` sends `sharing:started`, the main window's
subscription hands the payload to `openStartedSession`, which opens the session's project with the session in front when
it is listed, opens the clone's project alone when it is not and the event carries a folder, and lets main's own add say
`That folder does not exist.` when the folder is gone. Start's event carries no folder and is handled exactly as at the
parent. Before Start, Settings draws Set up and the press opens nothing; a Sessions join's Open is the parent's.

**Into** (D6 to D9). ONE rule in `setup.ts`, `cloneFolderPlan`: the folder name (the project's own name when the clone
engine takes it as a folder in the home; else the share's remote's name, known only after the first pull), then the adopt
candidate `~/<name>` (when it holds its own `.git` folder, the first half of the adoption test), the recorded folder, and
the first free. The setup walks it as `chooseFolder` does today. The join sheet reads it before Join with no remote and no
record: no folder name known, no Into; otherwise the first free folder, and the adopt candidate first beside it. So Into is
`~/p1` where nothing is there, `~/p1 or ~/p1-2` where `~/p1` holds a git repository of its own (its own `.git` folder;
the hover: `~/p1 if it is already a clone of this project`), `~/p1-2` where `~/p1` is anything else, and absent for a
project whose name the home refuses: in all six
cases of §0.1 item 2, and in the re-join of item 3, the Code row's folder is the one Into names. Into cannot be one folder
in the adopt case, because the share's remote is not known before Join (§0.1 item 4).

**The re-join** (D12) reproduces exactly as the docs check read it, and is stated, not fixed.

## 2. What the spec step ran

Every command ran under the history block (`sb.sh`) but the `uptime` and `stat` read just before and just after harness
run 1, which ran in the tool's own non-interactive shell (the histories did not move across them). Nothing launched an
Electron, so no lock slot was taken. The harness is `scratch/p3792/spec/harness/p3792-spec-parent.test.ts` (sha256
`ff20b7ff…d8d3`), run from inside `scratch/p3792/spec/clone/src/main/sharing/__tests__/`; its readings are
`scratch/p3792/spec/out/parent.json` (`d336902a…0ed3`). To re-derive: `cp -Rc` the parent into a scratch folder, remove
its `.git` file at once, copy the harness into `src/main/sharing/__tests__/`, and run `node_modules/.bin/vitest run
src/main/sharing/__tests__/p3792-spec-parent.test.ts` there under `sb.sh` with `SB_ENV="TMPDIR=<scratch>/tmp/
P3792_OUT=<file>"`. The harness also PROTOTYPES D6's Into over the parent's own pieces (`d6Into`, scratch, never product
code) and reads it against the Code row in every case: true in all seven (§0.1 items 2 and 3).

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `df -h /System/Volumes/Data`, `git log`, `grep` the backlog | 0 | histories `741106 1796406335` and `23166 1790702242`; 13 GiB free | load 4.8 |
| 2 | reads (`sed`, `grep`, `cat`, `wc`) of the backlog entry, `docs/method/`, build/p379, p3791 and p3782 specs, every file of §0.1 items 4 and 5, the docs check's draft (`scratch/site-0120/work/fixer/shared-projects.txt`) | 0 | the parent's `build.log` ends `exit 0` | — |
| 3 | `cp -Rc` the parent into `scratch/p3792/spec/clone`, its `.git` file removed | 0 | 4 s | load 2.9 |
| 4 | sha256 of ten files, parent against clone (`setup.ts`, `sessions.ts`, `store.ts`, `arrival.ts`, `ipc.ts`, `folder.ts`, `link.ts`, `capabilities.ts`, `sharing-slice.ts`, `SharedProjectsSection.tsx`) | 0 | all ten equal | — |
| 5 | the harness, first pass | 0 | 3 tests: §0.1 items 1 to 3 | 2.9 s, load 3.6 |
| 6 | the harness with the D6 prototype (the hash above) | 0 | 3 tests; every reading of the first pass again, and D6 true in every case | 2.9 s, load 28.6 (another program's) |
| 7 | `git diff --stat 3a493fcf cec8c95e -- src`; the four trees' `out/` and Electron; the two markers | 0 | §0.1 item 6 | — |
| 8 | the clone removed (`rm -rf` of this step's own scratch folder); `git status --short` in the worktree and the parent; `df` | 0 | the worktree holds `build/p3792/` alone, the parent is clean; 14 GiB free | 3 s, load 10.4 |
| 9 | CLAUDE.md's Electron count, outside the block with a clean environment (it needs `/bin/ps`); `lock.sh status` | 0 | ten processes: his Tortie (a bare `Tortie`), its crashpad handlers and other apps' crashpad handlers; none of this step's (it started no Electron), no process naming its harness; every lock slot free | — |

**His histories** read `741106 1796406335` and `23166 1790702242` at every reading, before and after each run, from this
step's first command to its last.

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **Open on an Orchestrator join after Start tells the main window by Start's own event.** The chain: Settings' Open (unchanged) → `sharing:openJoin` (unchanged registrar line) → `openSharedProject(id)`: for an Orchestrator join, instead of the parent's bare `return`, it calls `deps.openOrchestrator(joinId)` once, in a `try` that logs one reason word, and returns; it writes nothing and tells no joins or sessions listener (an Orchestrator join has no tab, D15). `SharedProjectsDeps.openOrchestrator(joinId: string): void` is a new seam beside `beginSetup`, default a no-op, handed by `installMainCapabilities`, so `sessions.ts` still never imports `setup.ts`. `capabilities.ts` composes it as `(joinId) => { if (openOrchestratorProject(joinId)) raiseAppWindow(); }`. `setup.ts`'s new `openOrchestratorProject(named: string): boolean` only READS: the join's run when this process has one (`runs.get`), else the join's own record (`deps.join` → `setupRecordOf(join.setup)`), so it MAKES NO RUN and starts no pass (a run made here would be found not fresh by the boot's `beginSetup`, which would then skip its Claude Code read), moves no row, clones nothing and records nothing; exactly when that run or record says `started`, names a `session` and a `folder`, and the module is not disposed, it tells every `onStarted` listener `{ joinId, sessionId: <the session>, folder: <the folder> }` and answers true; otherwise it tells nothing and answers false (a left join and a Sessions join have no Orchestrator record: false). The loop that tells the listeners is ONE function (`tellStarted`), which Start's own tell in `startOnce` (`:1653-1663`) calls too | "by the path Start's fix round already uses to tell the main window (`onStarted`, `sharing:started`)"; §0.1 item 1 | the entry's mechanism 1; the brief's (1) | OP1, OP2, OP3; probe OP |
| D2 | **The main window is brought forward by main, once the setup told it.** `src/main/menu.ts` exports `raiseAppWindow(): boolean`, taken out of `openFolderOnMachine` (`:226-236`): `menuActionTarget()` (the focused window when it is not Settings, else a visible app window), `restore()` when minimized, `show()`, `focus()`, true; false with no app window. `openFolderOnMachine` calls it and keeps its log line and its one send byte for byte (`conformance:machines` 135). No `app.focus({ steal: true })`: the press is made in Tortie's own Settings window, so the app is already in front, as for Open a folder on it…. Main never reads which window sent the press, so the same happens from the Settings window or the main window. With no app window (closed with its close button) nothing is raised and nothing opens, as at the parent (stated, §12) | "and brings that window forward"; one helper raises the app window from a Settings press (CLAUDE.md: grep for an existing helper before writing one) | the entry's mechanism 1 | OP4; probe OP (the recorder) |
| D3 | **What the main window does with the event.** `openStartedSession(started: Pick<SharedStarted, 'sessionId' \| 'folder'>)` (it took the bare id): reads the sessions again; the session listed (any status, an ended one included) → `addProjectPath(session.projectPath)` and `setActiveSession(session.id)`, as at the parent; not listed and the event carries a folder (Open's) → `addProjectPath(folder)`, the clone's project alone; not listed and no folder (Start's) → nothing, as at the parent. A folder that is gone → main's add refuses with its own `That folder does not exist.`, which `addProjectPath` already toasts (sticky, as every failed add), nothing opened, no session started, no throw. An ended session put in front starts nothing: restore is a press. The subscription becomes `keep(sharingApi?.onStarted?.((started) => void openStartedSession(started)));` | "with the orchestrator session in front while it exists … what it does when the session ended, was removed, or the clone folder is gone (one sentence or the project alone, never a crash, never a session started)" | the brief's (1) | OP5, OP6; probe OP (2), OP (3) |
| D4 | **Before Start, a Sessions join, a left join: as at the parent.** Before Start Settings draws Set up (`joinOpenLabel`, unchanged) and a press of Open from a face that has not heard of the start yet opens nothing (`openOrchestratorProject` answers false: no event, no raise). A Sessions join's Open is the parent's byte for byte: its tab, its read at once, no raise (the brief: "a Sessions join's Open is unchanged"). A left join has no row, and a stale press finds no join (`joinOf` null): nothing | the brief's (1) | the brief | OP1, OP2; probe OQ (the parent), §10.3 |
| D5 | **The event is Start's, one field appended.** `SharedStarted` gains `folder?: string` (the clone's folder, present only on Open's event), with its doc comment; Start's event stays exactly `{ joinId, sessionId }` (S5's `startedTold` equality holds), and `EVT_SHARING_STARTED`'s comment and `onStarted`'s doc say Open tells it too. Weighed and refused: a new event (a second road to the same window action, against "by the path Start's fix round already uses"); a new invoke channel (the contract would move, and Settings already calls `sharing:openJoin`); the Settings page opening the project itself (it holds no store of the main window's, build/p379/SPEC.md §As built, and could not bring that window forward) | the entry's mechanism 1; no regression for Start | the entry | OP2 (Start's bytes), S5 unchanged |
| D6 | **ONE folder rule, declared once, read by Into and by the setup.** In `src/main/sharing/setup.ts`, beside `cloneNameOf`: `ownFolderNameOf(name): string \| null` (the project's own name, trimmed, when `validateProjectName` passes, it is not led by a dot and it is visible text; `cloneNameOf(name, remote)` asks it first and keeps every answer it gives today: else the remote's suggested name, else `shared-project`; the plan never asks `cloneNameOf` with no remote, because its `shared-project` there would name a folder the setup does not use once the remote is known); `holdsClone(folder): boolean` (`kindAt(<folder>/.git) === 'folder'`, through `./disk.ts`, the adoption test's first half; `isCloneOfDefault` asks it first and only then git); and `cloneFolderPlan({ name, home, remote, recorded }, { taken, holdsClone })` → `{ adopt, recorded, free } \| null`: null when no folder name is known (`ownFolderNameOf` null and `remote` null) or there is none; `adopt` `<home>/<name>` when it holds its own `.git` folder, else null; `recorded` the recorded folder when it is a folder in its one spelling directly in the home and not led by a dot (`chooseFolder`'s test, `:1137`), else null; `free` `cloneFolderFor(name, home, taken)` (unchanged in `store.ts`). THE SETUP's walk, `chooseFolder`, reads the plan in today's order: the candidate when `isCloneOf(candidate, remote)` (adopt); else the recorded folder when it is free (clone there) or a clone of the remote (adopt); else the first free; else no folder, so every Code row of today is unchanged (S2, S3). THE JOIN SHEET reads it through `intoOf(name, home): { folder: string; existing: string \| null } \| null` (setup.ts; the plan with `remote: null`, `recorded: null`): null when the plan is null or names no free folder; else `folder` the first free and `existing` the candidate, both in the Code row's own spelling (`shownFolder`, `:639-643`). `capabilities.ts` hands `intoFor: (name) => intoOf(name, homedir())` and no longer imports `cloneFolderFor`. The join's record is unchanged (`sessions.ts:1185`, `cloneFolderFor` of the link's name), which for any name the plan names is the plan's `free` **Moved by Phase 383 (build/p383/SPEC.md D1, D7): the candidates are D1's order.** | "ONE folder rule for Into and the setup (adopt, then the recorded folder, then the first free), declared once and read by both"; §0.1 item 2 | the entry's mechanism 2; the brief's (2) | IN1, IN2, IN3; probe IN |
| D7 | **Where `~/<name>` holds a git repository of its own, the sheet names both folders, that one first.** The arrival gains `intoExisting` (present only when non-null), and the Into row reads `~/p1 or ~/p1-2`, its hover (`title`) `~/p1 if it is already a clone of this project`; with no candidate the row is the parent's (`into`, title the folder). WHY NOT ONE FOLDER: the share's remote is not known before Join (§0.1 item 4), so a clone at `~/<name>` of the project cannot be told from a fork or another repository there, and the two lead to different folders. **Weighed and refused:** (a) Into `~/<name>` whenever it holds a clone: false for a fork or another repository there, where the parent's `~/<name>-2` is true, a regression; (b) the setup adopting only the folder Into named: drops the entry's "adopt" step, so a second clone where the parent adopted the person's existing copy; (c) no Into row when it cannot be decided: loses the parent's true `~/p1-2` in the fork case and names no folder before Join (build/p379/SPEC.md D18); (d) the remote in the link: a door change, which the entry refuses; (e) asking the door before Join: THE CAP. The words are +2 on the resting face (`~/p1`, `or`), only in this case, and the condition lives behind hover (the UI rule: explanation behind hover, never on the resting face) | "so the sheet names the folder the code goes in", made true where the code's folder cannot be known yet | the brief's (2); his rules (just enough words; no regression) | IN1 (adopt and fork rows), IN4; probe IN, IP |
| D8 | **A project name the home refuses names no Into.** For a name led by a dot (or not visible text), the folder's name comes from the share's remote, unknown before Join, so `intoOf` answers null and the sheet draws no Into row (as it already does for a null `into`); the parent named `~/.zsh-hooks`, a dot folder in the home the setup never uses (§0.1 item 2). The join's record and flavor are unchanged (the record of such a join is a dot folder the setup's walk never uses, as at the parent; stated) | the sheet never names a folder the code does not go in | the brief's (2) | IN1 (dot-name row) |
| D9 | **No free folder, as at the parent.** With `~/<name>` and `~/<name>-2` to `-99` all taken, `intoOf` answers null (no Into row, as today), and the join stays a Sessions join (`sessions.ts:1185`, unchanged) | no regression | — | IN1 |
| D10 | **The spelling and the drawing.** `sharing-copy.ts` gains two composers, `intoEither(existing, otherwise)` → `` `${existing} or ${otherwise}` `` and `intoExistingNote(existing)` → `` `${existing} if it is already a clone of this project` ``. `joinRowsOf` answers the Into row as `{ label: ROW_INTO, value, title? }`, and `JoinSheetView`'s `<dd>` draws `title={row.title ?? (row.label === ROW_INTO ? row.value : undefined)}`, so the free case's markup is the parent's byte for byte. No new data attribute: the probe finds the row by its `<dt>` | just enough words; the free face unchanged | his rules | IN4, IN5 |
| D11 | **Words** (§5): Open adds none (its one sentence, for a folder that is gone, is main's add refusal, already shipped); Into adds `or` and one hover. No word names a phone (RA3) | just enough words | — | IN5 |
| D12 | **The re-join is stated, not fixed.** Measured at the parent (§0.1 item 3): the second join adopts the first join's copy, whose `.tortie-shared` marker names the first join's share, so the coordinator's folder and Start's rules write are refused, and Start says `Tortie could not write the rules. Nothing was started.`; deleting that copy's `.tortie-shared` lets Start make the session. Since D7 the join sheet names that copy first (`~/p1 or ~/p1-2`), so the sheet is true there too. The sentence for the backlog and the tortie.sh page is §11.6's. **Two cures exist, for a later entry with his ruling:** (i) the adopt step passes over a clone whose `.tortie-shared` marker names another share (a read of the marker, moving no removal path; the code then goes into `~/p1-2`, a second copy), or (ii) the setup takes the old folder away through the hardened removal path (the entry's reason not to do it here). Neither is built. **Cured by Phase 379.6 (build/p3796/SPEC.md D3, D4, D7).** | the entry's mechanism 3: "If it reproduces, it is stated … and not fixed here" | the entry; the brief's (3) | — (no product change); probe RJ reads it live |
| D13 | **The app run** extends probe:p379 (§8): IN, IP, OP, OQ and RJ, two joiner copies (`adopthead` at HEAD, `adoptparent` at a third parent, `P379_OPEN_PARENT_CHECKOUT`, a built `cec8c95e`), PH one point more, RUN over the copies; every other arm reads as before | the entry's proof, run rather than read | the brief's (4) | the graders' self-test; the run itself |
| D14 | **Phase 379's first CHANGELOG item stays true as written** ("…brings the project's shared folder, clones its code and starts its own Claude Code orchestrator with one press…"): it names neither Into nor Open, and this phase changes no claim of it. The phase commit does not touch `CHANGELOG.md`; the follow-up appends this commit's link after `6433df41`'s on that item, in the same shape, with no full stop before it. The re-join is stated where the entry says (the backlog and the tortie.sh page), not in the CHANGELOG | the house's style | CLAUDE.md "Release notes"; the entry | the integrator's read of the item |
| D15 | **build/p379/SPEC.md is marked by the integrator**: D18's row, D19's row and §6's "Join sheet, Orchestrator" row (§11.3) | the record stays true | — | — |

## 3.1 No regression against today, scenario by scenario (the parent is `cec8c95e`)

| Scenario | Today (the parent, §0.1) | This phase | Worse than today |
| --- | --- | --- | --- |
| Orchestrator join after Start, the orchestrator listed, Open from Settings | nothing moves; Settings stays in front | the main window comes forward on the clone's project with the orchestrator in front | no |
| The same, the orchestrator ended and removed | nothing | the clone's project alone | no |
| The same, the clone folder gone | nothing | main's own `That folder does not exist.` toast in the main window; nothing opened or started | no |
| The same, no main window open | nothing | nothing | no (the same) |
| Orchestrator join before Start | Set up; a stale Open press does nothing | the same | no (the same) |
| Sessions join, Open | its tab, its read at once, no raise | the same, byte for byte | no (the same) |
| Start's event | the main window opens the session Start made | the same payload, the same handling | no (the same) |
| Into, nothing at `~/<name>` | `~/p1`, the Code row `~/p1` | the same bytes (the arrival and the row) | no (the same) |
| Into, a clone of the project at `~/<name>` | `~/p1-2` while the code goes into `~/p1`: untrue | `~/p1 or ~/p1-2`, the Code row `~/p1` | no |
| Into, a fork or another repository at `~/<name>` | `~/p1-2`, true | `~/p1 or ~/p1-2`, true, +2 words, the hover saying when `~/p1` is used | no in truth; less exact in this one case, because before Join it cannot be told from the case above (D7, §12 (c)) |
| Into, a plain folder or a file at `~/<name>` | `~/p1-2`, true | the same | no (the same) |
| Into, a project whose name is led by a dot | `~/.zsh-hooks`, untrue, and a dot folder in the home the setup refuses | no Into row; the Code row names the folder after the first pull, as today | no |
| Into, no free folder | no Into; a Sessions join | the same | no (the same) |
| The setup's Code row, every case | adopt, else the recorded folder, else the first free | the same walk over the one plan | no (the same) |
| The second join after Leave | Into `~/p1-2`; Start refuses `Tortie could not write the rules. Nothing was started.` | Into `~/p1 or ~/p1-2`; the same refusal, stated | no |
| A phone, a Sessions share | H0's answers | the same (probe PH) | no (the same) |

## 4. The design, file by file (builder `product`)

- **`src/main/sharing/setup.ts`**: D1, D6. `ownFolderNameOf`, `holdsClone`, `cloneFolderPlan` and `intoOf` exported
  beside `cloneNameOf` (which asks `ownFolderNameOf` first); `isCloneOfDefault` asks `holdsClone` first; `chooseFolder`
  walks the plan, every Code row as at the parent; `holdsClone` may be a `SetupDeps` member with that default, beside
  `taken`, so a test fakes the two together. `tellStarted(started)` the one loop over `startedListeners`, called by
  `startOnce` and by the new `openOrchestratorProject(named)` (D1: the run when one exists, else the record; no run made,
  no pass; the three facts; true or false). The header's "## The seams" names the new export and its caller; `onStarted`'s doc says Open tells it too. Every
  log line stays a reason word.
- **`src/main/sharing/sessions.ts`**: D1. `SharedProjectsDeps.openOrchestrator(joinId: string): void`, default `() =>
  undefined`; `openSharedProject`'s Orchestrator branch calls it in a `try` (one warn word on a throw) and returns before
  any write or notify; the Sessions branch byte for byte. The header's "## An Orchestrator join" paragraph gains one
  sentence (its Open is handed on, as its setup's start is).
- **`src/main/sharing/arrival.ts`**: D6, D7. `JoinLinkReaders.intoFor(name): { folder: string; existing: string | null }
  | null` (its doc: the one folder rule read before Join, `intoOf` in `./setup.ts`, handed in by `capabilities.ts`, so this
  module's imports stay the four K5 pins); the default reader `() => null`; `arrivalOf` writes `into: answer?.folder ??
  null` and `intoExisting` only when `answer.existing` is not null, so a Sessions arrival keeps Phase 378's five keys and
  an Orchestrator arrival with no candidate is the parent's byte for byte.
- **`src/main/sharing/store.ts`**: `cloneFolderFor`'s doc comment only (it is the plan's first-free step; the Into row reads
  the plan in `./setup.ts`).
- **`src/main/sharing/ipc.ts`**: `SharingOrchestratorPort.onStarted`'s doc comment only (Open tells it too). No handler
  moves.
- **`src/main/capabilities.ts`**: `startSharedProjects({ ownPublicName, beginSetup: (joinId) => beginSetup(joinId),
  openOrchestrator: (joinId) => { if (openOrchestratorProject(joinId)) raiseAppWindow(); } })`; `setJoinLinkReaders({
  ownPublicName, intoFor: (name) => intoOf(name, homedir()) })` with its comment; the `cloneFolderFor` import goes, and
  `openOrchestratorProject`, `intoOf` (from `./sharing/setup`) and `raiseAppWindow` (from `./menu`) come. Nothing else in
  the file moves (I2 and I3 read other lines).
- **`src/main/menu.ts`**: D2. `export function raiseAppWindow(): boolean`, its doc naming its two callers;
  `openFolderOnMachine` calls it, its warn line and its one `sendMenuAction` as they are. No menu row moves.
- **`src/shared/ipc/sharing.ts`**: `SharedArrival.intoExisting?: string | null` APPENDED after `into`, its doc (the folder
  the code goes in instead when it is already a clone of the share's remote; present only when `~/<name>` holds its own
  `.git` folder before Join); `into`'s doc (the folder the code goes in unless `intoExisting` is used). `SharedStarted.folder?: string`
  appended, its doc; `EVT_SHARING_STARTED`'s comment. **SP3c's anchor (`  handle: string;\n  project: string;`) and SP3b's
  line stay byte for byte.**
- **`src/renderer/state/sharing-slice.ts`**: D3. `openStartedSession(started)`, its doc rewritten (Start's event and
  Open's).
- **`src/renderer/state/subscriptions.ts`**: D3, the one subscription line; the comment above it gains Open.
- **`src/renderer/sharing/JoinSheet.tsx`**: D7, D10. `joinRowsOf` composes the Into row from `into` and `intoExisting`;
  the `<dd>`'s title as D10 says; the header's PHASE 379 paragraph gains one sentence (Into names both folders when
  `~/<name>` already holds its own `.git` folder; 32 words then).
- **`src/renderer/sharing/sharing-copy.ts`**: D10, the two composers beside `ROW_INTO`. No word with `phone` (RA3).
- **Not edited, named**: `src/preload/sharing.ts` (`openJoin` and `onStarted` pass through; the types follow the bridge's),
  `src/renderer/settings/SharedProjectsSection.tsx` and every file under `src/renderer/settings/` (`conformance:machines`
  132, 134 and `p3782-unchanged` read them; the Open press is unchanged; **the fix round edited
  `SharedProjectsSection.tsx`** so main's setup push reaches its row, §As built, The fix round), `src/renderer/sharing/SetupSheet.tsx`,
  `src/renderer/app/lazy-modals.tsx` (their comments on `sharing:started` stay true), the link grammar, everything under
  `src/main/pocket/` and `src/main/tmux/`, `src/main/sharing/folder.ts` and `disk.ts`.

**The hooks and fields the probe reads** (fixed here, so the two builders agree): `sharing:takeArrival` answers `into` and,
only when `~/<name>` holds its own `.git` folder, `intoExisting`, each `~/…`; the join sheet `[data-sharing-sheet="join"]`, its rows
`dl.sharing-rows > .sharing-row`, Into's found by its `<dt>` text `Into`, its `<dd>` text the drawn value and its `title`
the hover; Settings' joined row `[data-shared-join="share:<id>"]` and its button `[data-shared-join-open]` (`open` or
`setup`, existing); the setup sheet's Code row `[data-setup-row="code"]` (existing); `sharing:started` heard in the main
window through `window.gmux.sharing.onStarted` with `{ joinId, sessionId }` from Start and `{ joinId, sessionId, folder }`
from Open; the main window's active project and session through `window.__gmuxP95.state()` (`activeProjectId`,
`activeSessionId`, `projects`), a project opened in it through `window.__gmuxP189Open(path)` (both harness drives the probe
already reaches); `sessions.kill` and `sessions.discard` through the window's bridge.

## 5. The words

| Word | Where | Count |
| --- | --- | --- |
| `~/p1 or ~/p1-2` | the join sheet's Into row, only when `~/<name>` already holds its own `.git` folder before Join (`intoEither`) | +2 on the resting face: the Orchestrator join sheet reads 32 there, 30 otherwise (§6 of build/p379/SPEC.md counts 30) |
| `~/p1 if it is already a clone of this project` | the same row's hover (`intoExistingNote`) | not on the resting face |
| `That folder does not exist.` | the main window's error toast when Open's clone folder is gone: main's own add refusal, shipped (`core.ts:4412`) | none new |

## 6. The rows (builder `product`)

Every title BEGINS with its row id; each new or moved row is shown red under its own ablation (the builder's, each file
restored by sha256 after), named in the report.

| Row | File | Holds | Red without it |
| --- | --- | --- | --- |
| OP1 | `src/main/sharing/__tests__/p3792-open.test.ts` (new) | over the REAL `../sessions.ts` started with fake store deps (as §2's harness): `openSharedProject('share:<orch>')` calls the handed `openOrchestrator` once with the bare id and writes, tells and schedules nothing; a Sessions join's Open writes `open: true`, schedules its read and tells the joins and sessions listeners, exactly as at the parent, and never calls the seam; an id that names no join, a malformed id and a left join call nothing; a seam that throws leaves the store as it was and logs one warn word | the parent's early return; the branch placed after the write |
| OP2 | same | over the REAL `../setup.ts` reading the joins through `../sessions.ts`: `openOrchestratorProject` over a join whose record says Start made `local-7` in its clone tells each `onStarted` listener exactly `{ joinId, sessionId: 'local-7', folder: <the clone> }` once a call and answers true; before Start, over a record that names no session, over a Sessions join and over a left join it tells nothing and answers false; over a record with no run in this process it makes none (a `setupFor` read after it is still a fresh run, its Claude Code read asked), no row moves and no pass runs (the record's bytes and the fake cloner's starts unchanged); Start's own event stays exactly `{ joinId, sessionId }` (S5's equality kept, and one row here pressing Start reads it) | the tell; a run made or kicked by Open (`runFor` or `ensureRun`); a folder on Start's event |
| OP3 | same | the registrar end to end: the shipping `sharing:openJoin` handler (the typed wrapper a recorder) over the real modules, the seam composed as `capabilities.ts` composes it with a recording raise: one `onStarted` tell with the folder and one raise for the join after Start; none of either before Start or for a Sessions join. And `capabilities.ts`'s own composition is that one, read with the TypeScript parser (the seam's body one `if` on `openOrchestratorProject(joinId)` whose consequent is the one `raiseAppWindow()` call, and no other `raiseAppWindow` call in the file), each asked again over an in-memory copy with it broken (the raise unconditional; the raise beside the `if`; the seam not handed), red beside a copy with a comment added | a raise that does not wait for the setup's answer |
| OP4 | `src/main/__tests__/p3792-raise.test.ts` (new) or `src/main/machines/__tests__/p340-open-folder.test.ts` (extended) | `raiseAppWindow` over the fake electron's windows: the app window restored when minimized, shown and focused, the Settings window never, false and no call with no app window; `openFolderOnMachine` still raises the app window and sends exactly `open-folder-on:<id>` (p340's rows unchanged) | a raise of the Settings window; `openFolderOnMachine` not raising |
| OP5 | `src/renderer/state/__tests__/p3792-open-started.test.ts` (new) | `openStartedSession` over the app store with a fake bridge: Start's event for a listed session opens its project and puts it in front (the parent's); Start's event for a session not listed adds nothing (the parent's); Open's event for a listed session, the same; Open's event for a session not listed (removed) adds the folder's project once and puts no session in front; Open's event for an ended session listed puts it in front and asks no restore; Open's event whose folder main refuses (`That folder does not exist.`) answers with the add's own toast, no session in front, no throw | the folder fallback; the fallback applied to Start's event |
| OP6 | `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` (U4 moved) | the subscription line `keep(sharingApi?.onStarted?.((started) => void openStartedSession(started)));` | — (moved) |
| OP7 (the fix round) | same (in U4; U4's started fixture names the join by main's own id) | Settings keeps main's setup push under the joined row's id, `share:<join id>` (`withPushedSetup` in `SharedProjectsSection.tsx`): a push naming the join's own id, as main's `setupOf` does, turns that row's `Set up` to `Open`, where the parent's keying under main's id leaves `Set up`; a push naming the row's id lands on the same row, another join's push leaves the row as it was; the page's one push arm is `setSetups((s) => withPushedSetup(s, setup));` | the parent's arm (`[setup.joinId]`); the helper keying by main's id; the helper dropping what the page held; an arm that keeps nothing |
| IN1 | `src/main/sharing/__tests__/p3792-into.test.ts` (new) | p379-setup's world (the system git, a bare repository, the fake cloner, the real adoption check), one fresh home per case, §0.1 item 2's six cases and two more: for each, `intoOf` read before the setup runs and the shipping setup driven to its Code row: free → `{ folder: '~/p1', existing: null }`, Code `~/p1`; adopt → `{ '~/p1-2', '~/p1' }`, Code `~/p1`; fork → `{ '~/p1-2', '~/p1' }`, Code `~/p1-2`; another repository → `{ '~/p1-2', '~/p1' }`, Code `~/p1-2`; a plain folder → `{ '~/p1-2', null }`, Code `~/p1-2`; a name led by a dot → null, Code by the remote's name; a `.git` FILE at `~/p1` (a worktree's) → no candidate, Code `~/p1-2`; every folder to `-99` taken → null. In every case the Code row's folder is `existing` or `folder` (`existing` when the setup adopted) | `capabilities.ts`'s old reader; a candidate test other than the adoption's first half |
| IN2 | same | one rule: `chooseFolder` and `intoOf` both reach `cloneFolderPlan`, `isCloneOfDefault` asks `holdsClone` before git, and `capabilities.ts` names `intoOf` in `setJoinLinkReaders` and imports no `cloneFolderFor`, read with the TypeScript parser and each asked again over an in-memory copy with it broken (a reader composing its own folder; `isCloneOfDefault` without `holdsClone`), red beside a control | a second rule |
| IN3 | `src/main/sharing/__tests__/p379-integration.test.ts` (I6 moved) | the arrival carries `into` from the reader's `folder` and `intoExisting` only when the reader names an existing folder; a Sessions arrival carries Phase 378's five keys and asks no folder; a refused link asks none | an arrival that drops `existing`, or writes `intoExisting: null` |
| IN4 | `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` (U2 extended) | with `intoExisting: '~/p1'`, `into: '~/p1-2'`: the Into `<dd>` reads `~/p1 or ~/p1-2` with the title `~/p1 if it is already a clone of this project`, 32 words; with no `intoExisting` the markup of U2's first row is the parent's byte for byte (title `~/p1`), 30 words | the either face missing; the free face moved |
| IN5 | same (the words row, `:815`) | `intoEither` and `intoExistingNote` spelled exactly; no word with `phone` | — |
| — | `src/renderer/app/__tests__/p379-team.test.tsx:778`, `src/main/sharing/__tests__/p379-setup.test.ts` | edited only where a type or a name moved; S2, S3 and S5 read as at the parent | — |

Any other existing row whose expectation moves is edited only to the new truth and named in the report.

## 7. Gates that read this phase's files

No gate rule is added or moved. Must read green: `conformance:machines` (135 over `openFolderOnMachine`; 132 and 134 over
`src/renderer/settings/**`, untouched), `conformance:handback` and `conformance:stoppedlist` (`src/main/menu.ts` triggers
both), `conformance:pocket` (RA1 to RA3 over `sharing-copy.ts`; the WB and DS rules), `conformance:pocket:hostile`, and
`gate:sharedfolder` inside `npm run build` (`holdsClone` reads through `./disk.ts`'s `kindAt`; no new electron import under
`src/main/sharing/`). `ablation:p313` is not run: SP3b's and SP3c's anchors stay byte for byte (§4) and its `orchestrator`
check's files (`p379-wayback`, `p379-registrar`) move no expectation. `conformance:agents` is not triggered.

## 8. The probe (builder `probe`): `build/p379/probe-p379.mjs`, `probe:p379`

`package.json`'s `probe:p379` line does not change. VERIFIERS and the integrator run it, under the lock, outside the history
block; the builder runs `--grader-self-test`, `--preflight` and `--list-graders` (with `node`, never through `npm run`)
and may develop against the open parent's arms under the lock, saying so. Exit 0 when every arm passed, 1 when one
failed, 2 when it could not run or an arm could not be read, which is never a pass.

**Its parents.** `P379_PARENT_CHECKOUT` stays a built `3e87955d` (0.119.0) for PA and WL's parent joiner;
`P379_START_PARENT_CHECKOUT` stays a built `3a493fcf` for SP. **New: `P379_OPEN_PARENT_CHECKOUT`**, a built `cec8c95e`
(`wt-p3792-parent`), for IP and OQ; `OPEN_SNAPSHOT = 'cec8c95e'` beside `START_SNAPSHOT`. It is this phase's parent and
the only one of the three that starts a session without Skip all permissions, which OQ needs. The preflight refuses (exit
2) when IP or OQ is asked and the variable is unset, the checkout lacks `out/main/index.js` or `node_modules/electron/dist`,
its `out/` is older than its sources, its `src/main/sharing/sessions.ts` does not hold `if (join === null ||
isOrchestrator(join)) return;` (a build where Open does nothing), or its `src/main/sharing/setup.ts` holds the Skip
sentence (the start parent, not this phase's).

**Two more copies**, each of role `joiner` (the dial relay, `GIT_SSL_CAINFO` and the preload, the joiner's own Tailscale
and DNS stand-ins, its door never on), each with its own profile, HOME and ZDOTDIR, short TMPDIR and TMUX_TMPDIR, and
socket named as its one launch's `tmuxSocket`: `adoptparent` (`<run>/adoptparent-profile`, socket `gmux-p379b…`) at the
open parent, and `adopthead` (`<run>/adopthead-profile`, `gmux-p379a…`) at HEAD. The prefix refusal holds over all seven
profiles. Before each launch the probe PLANTS in that copy's HOME `p1`, its own clone of the served repository (an awaited
child with `GIT_SSL_CAINFO`, HOME and `GIT_CONFIG_GLOBAL` in scratch, `GIT_CONFIG_NOSYSTEM=1`), so its `origin` is P1's
own https URL and `state/project.json`'s remote, and `elsewhere`, a plain folder; it records the plant's HEAD and `git
status --porcelain`. They run ONE AT A TIME after SH, inside the owner's last launch, `adoptparent` first; the owner makes
a fresh Orchestrator link for each through its own channels (and one more for RJ), each secret added to the run's
searched secrets. Their sessions are stand-ins (no vendor process, no token), and Skip all permissions is never planted on
them (Start runs without it at both builds since 379.1).

| Arm | Copy | Graded on |
| --- | --- | --- |
| IN | the joiner (free) and `adopthead` | (1) FREE, on the joiner's own OJ: the join sheet's Into row reads `~/p1`, no ` or `, the arrival's `into` `~/p1` and no `intoExisting` key, and the Code row's detail once done `~/p1`; (2) ADOPT, on `adopthead`: the arrival's `into` `~/p1-2` and `intoExisting` `~/p1`; the Into row `~/p1 or ~/p1-2` with the title `~/p1 if it is already a clone of this project`; the join sheet's words at most 32; after Join, the only press, the Code row done with detail `~/p1`, equal to `intoExisting`; nothing cloned (no `<home>/p1-2`, no `.tortie-clone-` sibling at any read); the plant's HEAD unchanged and its status unchanged but the ignored `.tortie-shared/` |
| IP | `adoptparent` | the parent's untruth, measured: the arrival's `into` `~/p1-2` and no `intoExisting`, the Into row `~/p1-2`, and after Join the Code row `~/p1`; FAIL when the parent does not show it (the comparison would mean nothing) |
| OP | `adopthead`, after Start (the sheet's own press, no line planted) made ONE session in `<home>/p1` | (1) Settings → Shared Projects (`attachSettings`, `location.hash = 'shared-projects'`): the joined row's button reads `Open`; with the main window moved to `<home>/elsewhere` by `__gmuxP189Open`, Open clicked: within 5 s the main window's active project is the clone's (`<home>/p1`) and its active session the orchestrator; main called `show` and `focus` on the main window and on no Settings window (a recorder through the copy's main inspector over `BrowserWindow.prototype.show`, `focus` and `restore`, installed just before the press and taken off after the read, which records each call with whether its window is the Settings window and never calls the real ones, as the clipboard's recorder never writes his pasteboard, so no window of the run takes his screen's focus); the main window heard exactly one `sharing:started` after the press, carrying `folder` `<home>/p1`; no session made and no stand-in launch; (2) the orchestrator ended and removed (`sessions.kill`, then `sessions.discard`, through the window's bridge), the window moved to `elsewhere` again, Open: within 5 s the clone's project is active and its active session is not the orchestrator; nothing made; (3) after RJ, its session ended and removed and `<home>/p1` taken away by the probe, Open: within 5 s the main window shows `That folder does not exist.` as a toast, the active project stays `elsewhere`, nothing made, and main still answers (`sharing:joins` read after) |
| OQ | `adoptparent`, after its Start made ONE session | the joined row reads `Open`; the window moved to `elsewhere`; Open clicked: for 5 s the active project stays `elsewhere`, no `show` or `focus` recorded on the main window, no `sharing:started` heard; nothing made |
| RJ | `adopthead`, after OP (2) | Leave (Settings' own press); a fresh Orchestrator link; the join sheet's Into `~/p1 or ~/p1-2`; Join; the Code row `~/p1`; Start (the sheet's own press) answers the refusal line `Tortie could not write the rules. Nothing was started.` with no session made and no stand-in launch, `<home>/p1/.tortie-shared/.tortie` still the first join's share id (its sha256 printed, never the id); the probe deletes `<home>/p1/.tortie-shared` (the tortie.sh page's step) and the sheet's Start then makes ONE session in `<home>/p1`. Graded either way it reads, because the backlog and the page will state exactly this: a refusal in other words, a session made over the old folder, or no session after the delete, each FAILS the stated sentence |
| PH | moved | one more point after `adopthead`: the phone's answers H0's but the clock |
| RUN | moved | every pid of the two copies ended, their sockets gone, their plants removed with the run, the census unchanged at each of their launches |

**Its graders**: honest readings for IN, IP, OP, OQ and RJ (model readings), one broken reading per new clause that reddens
that clause alone, one UNREADABLE per new arm, in `build/p379/fixtures/graders.json`; the five arms join `NOT_RECORDED`;
`--grader-self-test` shows each red on its own break. Every word graded is spelled in the probe, never read from the tree:
`~/p1 or ~/p1-2`, `~/p1 if it is already a clone of this project`, `That folder does not exist.`, `Tortie could not write the
rules. Nothing was started.`

**Its header, the checks table and CLAUDE.md.** The header's launches, arms and inputs gain the two copies, the five arms
and `P379_OPEN_PARENT_CHECKOUT`. `build/verification-checks.mjs`'s `probe:p379` entry (its comment and its needs string)
names the third parent. CLAUDE.md's `probe:p379` row gains, at its end: "Since Phase 379.2 (build/p3792/SPEC.md §8) two
more joiners after SH, one at a time, each HOME holding the probe's own clone of the project at `~/p1` before its link:
`adoptparent` at a third parent, `P379_OPEN_PARENT_CHECKOUT` (a built `cec8c95e`, or exit 2 when IP or OQ is asked),
whose Into names `~/p1-2` while its Code row adopts `~/p1` (IP) and whose Settings Open moves nothing after Start (OQ);
and `adopthead` at HEAD, whose Into reads `~/p1 or ~/p1-2` against the Code row `~/p1` beside the joiner's own free case
(IN), whose Open brings the main window forward on the clone's project with the orchestrator in front, then the project
alone once the session is removed, then main's own `That folder does not exist.` once the folder is gone (OP), and which
leaves, joins again, reads Start's `Tortie could not write the rules. Nothing was started.` over the first join's copy
and, with its `.tortie-shared` deleted, makes ONE session (RJ); PH reads one more point after them; profiles
`adoptparent-` and `adopthead-profile`, sockets `gmux-p379b…` and `gmux-p379a…`, each named as its launch's
`tmuxSocket`; not yet measured with them."

Not yet measured: two joins, setups and Starts more (no clone in either: both adopt), one Leave and join more, about 1 to 3
minutes beside the 401 to 430 s of Phase 379.1's runs.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

**`product`**: `npm run typecheck`; vitest over `src/main/sharing`, `src/main/machines/__tests__/p340-open-folder.test.ts`
(or OP4's file), `src/renderer/sharing`, `src/renderer/state` and `src/renderer/app/__tests__/p379-team.test.tsx`; `npm run
conformance:pocket`; `npm run conformance:pocket:hostile`; `npm run conformance:machines`; `npm run conformance:handback`;
`npm run conformance:stoppedlist`; `npm run build` (`gate:contract` byte for byte, `gate:sharedfolder`, the eager set
printed beside the parent's `build.log`); `npm test` (the `/bin/ps` and symlinked-`TMPDIR` files outside the block,
named); each row of §6 shown red under its ablation; `git diff --stat cec8c95e`; the histories.

**`probe`**: `node --check build/p379/probe-p379.mjs`; `--grader-self-test`, `--list-graders`, and `--preflight` with all
three parents named; `npm run gate:electron` (201 against 201, unchanged); `node build/assert-hermetic-checks.mjs`
(`gate:checks`).

**The integrator**, once both land: the whole battery (`typecheck`, `build`, `npm test`, `conformance:pocket`,
`conformance:pocket:hostile`, `conformance:machines`, `conformance:handback`, `conformance:stoppedlist`); the probe's
self-test; the hooks and words of §4 and §5 in the built bundles (`if it is already a clone of this project` and the ` or `
composer in the renderer chunk that holds the join sheet; `raiseAppWindow`'s callers in `out/main/index.js`); the probe
once (§10.2); then §As built.

## 10. The proof for the verifier (Tier 2)

1. **The gates once**, to catch a red one (§9's integrator list).
2. **The one app run**: `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-v119
   P379_START_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-parent
   P379_OPEN_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3792-parent NPM_CONFIG_UPDATE_NOTIFIER=false npm run -s
   probe:p379` under the lock, outside the block, every arm passing: IN (free and adopt), IP, OP (1) to (3), OQ, RJ, and
   every other arm as before, the phone's and the Sessions share's answers byte for byte.
3. **The attack (the independent method)**, by the verifier and by no builder, live where it can be (through a copy's
   main inspector or the window's bridge) and at module level where it cannot: (a) Open over a Sessions join (its tab, no
   raise, no event), before Start, from a stale face after Start in another window, after End with the row kept, after
   Remove, after Leave, twice within 100 ms, from the main window's own bridge, with the main window closed, with the
   clone folder replaced by a link or a file: no session started, no crash, no write to the joins file, at most one open
   per press; (b) Into over hostile homes: `~/p1` a link to a clone of the project, a `.git` file (a worktree's), a `.git`
   link, a clone with no origin, a fork, a bare repository, a project name with spaces, with a leading dot, of 64 units,
   every folder to `-99` taken, and a folder made in the home between the link and the setup: the Code row's folder always
   one Into named, or no Into row at all, and never a dot folder; (c) Start's own event unchanged: one Start, one main
   window open, no raise, the parent's payload; (d) hostile copies in a scratch clone of HEAD, each of which must turn a §6
   row red: the parent's early return put back; the raise made before or without the setup's answer; a run made or kicked
   by Open (`runFor` or `ensureRun`); the folder fallback applied to Start's event; Into composed from `cloneFolderFor` again;
   `isCloneOfDefault` without `holdsClone`; `intoExisting` written as null.
4. **Optional: the parent measured** by a harness of the verifier's own, not this step's: Open and Into at both trees over
   the cases of §0.1, HEAD differing from the parent only where §3 says.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `product`

`src/main/sharing/setup.ts`; `src/main/sharing/sessions.ts`; `src/main/sharing/arrival.ts`; `src/main/sharing/store.ts`
(a comment); `src/main/sharing/ipc.ts` (a comment); `src/main/capabilities.ts`; `src/main/menu.ts`;
`src/shared/ipc/sharing.ts`; `src/renderer/state/sharing-slice.ts`; `src/renderer/state/subscriptions.ts`;
`src/renderer/sharing/JoinSheet.tsx`; `src/renderer/sharing/sharing-copy.ts`; new
`src/main/sharing/__tests__/p3792-open.test.ts`, `src/main/sharing/__tests__/p3792-into.test.ts`,
`src/renderer/state/__tests__/p3792-open-started.test.ts` and OP4's file (`src/main/__tests__/p3792-raise.test.ts`, or
the extended `src/main/machines/__tests__/p340-open-folder.test.ts`); edited `src/main/sharing/__tests__/p379-integration.test.ts`,
`src/renderer/sharing/__tests__/p379-surfaces.test.tsx`, and, only where a type or a name moved,
`src/renderer/app/__tests__/p379-team.test.tsx` and `src/main/sharing/__tests__/p379-setup.test.ts`. Any other existing test
under `src/` whose expectation moves, edited only to the new truth and named. Nothing under `build/`, nothing in
`CLAUDE.md`.

### 11.2 Builder `probe`

`build/p379/probe-p379.mjs`; `build/p379/fixtures/graders.json` and any recorded fixture beside it;
`build/verification-checks.mjs` (the `probe:p379` entry's comment and needs string, nothing else); `CLAUDE.md` (the
`probe:p379` row alone, §8's sentence). Nothing under `src/`.

### 11.3 The integrator reconciles

The hooks and fields of §4 between the product and the probe (the probe's selectors and field names against the built
bundles, and the five words of §8 against `sharing-copy.ts` and main's sentences); `build/p379/SPEC.md`'s marks (D15):
D18's row ends with `**Moved by Phase 379.2 (build/p3792/SPEC.md D6 to D9):**` and one clause (Into is the setup's own
folder rule read before Join, when the share's remote is not known: the folder used unless adopted, and, when `~/<name>`
already holds a git repository of its own, that folder first, `~/<name> or ~/<name>-<n>`; a name the home refuses names no Into), D19's row
with `**Moved by Phase 379.2 (build/p3792/SPEC.md D1 to D5):**` and one clause (Open opens the clone's project in the main
window, the orchestrator in front while it is listed, by Start's own `sharing:started`, and brings that window forward; the
project alone once the session is gone; main's own sentence when the folder is gone), and §6's "Join sheet, Orchestrator"
row with `**Moved by Phase 379.2 (build/p3792/SPEC.md D7, D10):**` (`Into` `~/<n> or ~/<n>-<m>` when `~/<n>` already holds
a git repository of its own, 32); `CHANGELOG.md`, read against the as-built run and left as it is (D14); the full battery; §As built in this
file from both builders' reports (builders do not edit this file). No other file, unless a seam both builders named needs
one line, which the integrator names. The contract baseline does not move; `gate:contract` reads it byte for byte.

### 11.4 The CHANGELOG

Nothing in the phase commit. The follow-up docs commit that writes the running-log line appends this commit's link to
Phase 379's first Added item, after `6433df41`'s, with no full stop before it (D14).

### 11.5 The menus line for the commit body

Menus: none changes and none is added. Open is a button on Settings' Shared Projects page and no menu row; `menu.ts`
gains one helper taken out of Open a folder on it… and moves no row; File → Share Project… and Join a Shared Project…, a
`Shared with` row's native menu and Settings' Set up reach what they reached.

### 11.6 The sentences for the backlog and the tortie.sh page (D12, for the main session)

Cured by Phase 379.6 (build/p3796/SPEC.md D3, D4, D7): the re-join sentence below is retired at the release's site sync.

- **The re-join, stated** (the backlog's limit and the tortie.sh page's, replacing the draft's; its first sentence
  reworded by the fix round, because only `~/<name>` is ever adopted and a copy the first join adopted was not made by
  it): "After Leave, joining the same project again can use the copy at ~/<name> the first join used, which Into names
  first. That copy still holds the first join's .tortie-shared folder, so Start says “Tortie could not write the rules.
  Nothing was started.” Delete that folder, then press Start again."
- **The tortie.sh draft's sentence that this phase makes false**, "A ~/app that is already a clone of the project is used
  as it is, even when Into named ~/app-2.", becomes: "When ~/app already holds a git repository, Into names it first, as ~/app or
  ~/app-2: Tortie uses ~/app when it is a clone of the project, and the setup's Code row names the folder it used."
- **The page's Open**: "After Start it reads Open, which brings that project back in the main window with the orchestrator
  in front." These are the release's (the tortie.sh sync); this phase writes none of them.

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- (a) **The re-join** (D12), with its two cures for a later entry and his ruling.
- (b) **Inputs that move between the sheet and the setup.** A folder made or removed in the home after the link arrived,
  and the project's name following his label (378 D30: the join's `name` follows the owner's group label once it answers,
  and the setup's walk names its folder by that name), can each make the Code row name another folder than Into did; the
  Code row always names the folder used. The second needs his label to differ from the link's name AND a clone of the
  project at `~/<his label>`.
- (c) **The hedge where it is not needed.** A fork or another repository at `~/<name>` draws `~/p1 or ~/p1-2` where the
  parent's `~/p1-2` was exact; both are true, and before Join the two cases cannot be told apart (D7).
- (d) **No main window**, closed with its close button: Open raises nothing and opens nothing, as at the parent; the Dock
  icon brings the window back.
- (e) **A Sessions join's Open does not raise the main window**, as at the parent (the brief keeps it unchanged); an
  Orchestrator join's does.
- (f) **After the orchestrator was removed**, Open brings the project alone and Tortie starts no new orchestrator: Start is
  once per join.
- (g) **A dot-named project's join record** still names the dot folder `cloneFolderFor` gives it (unused by the setup, as
  at the parent); only Into stopped naming it (D8).
- (h) **Start's refusal logs nothing of its own** (§0.1 item 3; restated by the fix round): `writeRules` answers false
  and `ensureSharedFolder` answers its sentence without a log line. The coordinator logs one reason-word warn, `a shared
  folder was refused on this Mac` (`ensureMemberFolder`, `src/main/sharing/orchestrator.ts`), once, when the re-join's
  Code row is done, so `app.log` says the folder was refused and not that its marker names another share. Phase 379's
  code, unchanged.
- (i) **B's rules version is recorded before the refusal** in the re-join (refusal 8 records what the sheet read before
  anything runs), as after any Start that fails later at the parent; the next press records it again.

## 13. What is NOT in this phase

- Any change to the shared folder's marker, removal or materializing, or to what Leave keeps (the entry's), so the
  re-join stays as measured (D12).
- Any change to the door, its routes, hash or lines, a phone's bytes or a frozen set, or to Start (379.1) (the entry's):
  Start's event, line and press are the parent's.
- The link's grammar (no remote in the link) and anything asked of the owner's door before Join (THE CAP).
- A choice of folder for the code, a press that adopts, or a second orchestrator after the first was removed.
- A raise of the main window for a Sessions join's Open.
- The tortie.sh text and screenshots (the screenshots have predated the current Settings rail since 2026-08-27, the
  entry's); §11.6's sentences are the release's.
- The release: 0.120.0 follows on his word once this lands.

## §As built

Appended by the integrator on 2026-12-04, from the two builders' reports and its own runs, in
`/private/var/tmp/tortie-wt/wt-p3792` (detached at `cec8c95e`). Nothing is committed, staged or stashed; `git diff
cec8c95e` is this phase's delta alone. **The battery is green but for the known environment files and one timing test
origin/main has already fixed; the app run read 28 arms passed, 1 failed (OP's third clause), 0 unreadable. The failure is
a defect Phase 379 shipped in Settings, which this phase's Open meets; it is found below and not fixed here.**

### What the two builders built (their reports, read against the tree)

**Builder `product`** (§11.1's files; nothing under `build/`, nothing in `CLAUDE.md`). `src/main/sharing/setup.ts`: the
one folder rule beside `cloneNameOf` (`ownFolderNameOf`, `holdsClone`, `CloneFolderPlan`, `cloneFolderPlan`, `intoOf`),
`cloneNameOf` asking `ownFolderNameOf` first, `isCloneOfDefault` asking `holdsClone` before git, `chooseFolder` walking the
plan; `tellStarted`, the one loop Start's tell and Open's both run, Start's event still exactly `{ joinId, sessionId }`;
`openOrchestratorProject`, which only reads. `sessions.ts`: the seam `SharedProjectsDeps.openOrchestrator` (default a
no-op), called once for an Orchestrator join inside a `try` that logs one reason word; the Sessions branch byte for byte.
`arrival.ts`: `intoFor` answers `{ folder, existing } | null`, `intoExisting` written only when the reader names one, the
four K5 import pins unchanged. `capabilities.ts`: `intoFor: (name) => intoOf(name, homedir())` (the `cloneFolderFor`
import gone) and `openOrchestrator: (joinId) => { if (openOrchestratorProject(joinId)) raiseAppWindow(); }`. `menu.ts`:
`raiseAppWindow()` exported, taken out of `openFolderOnMachine`, which keeps its warn line and its one send; no row moved.
`src/shared/ipc/sharing.ts`: `SharedArrival.intoExisting?` and `SharedStarted.folder?` appended (SP3c's anchor and SP3b's
line once each, byte for byte). `sharing-slice.ts`: `openStartedSession(started)`. `subscriptions.ts`: the one line.
`JoinSheet.tsx` (`JoinRow`, the either face and its hover, the free face's markup the parent's) and `sharing-copy.ts`
(`intoEither`, `intoExistingNote`). `store.ts` and `ipc.ts`: comments. New tests `p3792-open.test.ts` (OP1 to OP3, 13),
`p3792-raise.test.ts` (OP4, 6), `p3792-open-started.test.ts` (OP5, 8), `p3792-into.test.ts` (IN1 and IN2, 14); edited
`p379-integration.test.ts` (I6 moved, IN3) and `p379-surfaces.test.tsx` (U2 for IN4, IN5, U4 for OP6). **22 one-clause
ablations** in an APFS copy, each file restored by sha256, all 22 red on the rows they own (56 s at load 23;
`scratch/p3792/product/ablate.mjs`, `ablations.json`). Its choices beyond the spec: `holdsClone` stays off `SetupDeps`
(the plan takes `{ taken, holdsClone }` as an argument, so a test fakes both there and git is never run in a folder that
is not its own repository); `openOrchestratorProject` reads the join before the run, so a left join with a leftover run
tells nothing; `cloneFolderPlan` answers null with no folder name or none at all; `intoOf` asks the setup's own
`deps.taken`; the either face only when `intoExisting` is non-empty and differs from `into`.

**Builder `probe`** (§11.2's four files; nothing under `src/`): `build/p379/probe-p379.mjs` (the third parent
`P379_OPEN_PARENT_CHECKOUT`, `OPEN_SNAPSHOT = 'cec8c95e'`, the preflight's five refusals when IP or OQ is asked; the
copies `adoptparent` and `adopthead`, each planted with the probe's own clone at `~/p1` and a plain `~/elsewhere`; arms
IN, IP, OP, OQ and RJ; PH's point after `adopthead`; RUN over the copies and their plants), `build/p379/fixtures/
graders.json` (243 readings to 328: honest ones for the five arms and 80 broken ones), `build/verification-checks.mjs`
(the `probe:p379` comment and needs string) and `CLAUDE.md` (the `probe:p379` row, §8's sentence). Its decisions beyond
the spec: the window recorder is on around every Open press and never calls the real `show`, `focus` or `restore`, its
liveness the probe's own marked `focus`; a session is in front only while the window lists it; OQ's silence must rest on
exactly one `sharing:openJoin` in the copy's own recorder, or UNREADABLE; Start's own event must be heard and carry
exactly `joinId` and `sessionId`; RJ's refusal is watched as drawn (a MutationObserver), main's answers printed; the
plant's status is read only once the marker and `.tortie-shared/.gitignore` both exist; OP (3) presses Open on RJ's
second join when RJ is asked.

### What the integrator changed, each named

1. **`build/p379/SPEC.md`, marked (D15, §11.3)**: D18's row ends with `**Moved by Phase 379.2 (build/p3792/SPEC.md D6
   to D9):**` and its clause, D19's with `**Moved by Phase 379.2 (build/p3792/SPEC.md D1 to D5):**` and its clause, §6's
   "Join sheet, Orchestrator" row with `**Moved by Phase 379.2 (build/p3792/SPEC.md D7, D10):**`; every row's history
   kept word for word.
2. **The duplicated test blocks, extracted** (CLAUDE.md). The integrator's own scan (`scratch/p3792/integrator/
   dupscan.mjs`: every window of 10 non-trivial lines holding a line the phase added, against every `.ts`, `.tsx`, `.mjs`
   and `.mts` under `src/` and `build/`, fixtures, vendor and `out/` skipped) found 4 blocks, all in tests, none in
   product code or the probe. **Extracted**: `p3792-raise.test.ts`'s window fake (`FakeWindow` and `fakeWindow`, 45
   lines), a copy of `p340-open-folder.test.ts`'s, now `src/main/__tests__/fake-app-window.ts` (the 379.2 superset: p340's
   behaves as before, nothing there sets `destroyed` or `visible`); and `makeBare` (11 lines), a copy of
   `p379-setup.test.ts`'s, now `src/main/sharing/__tests__/bare-repo.ts`, each test handing in its own git runner (the
   setup test's runs through `realExecFileSync` beside its `node:child_process` recorder, so the helper imports no process
   module). Both helpers live under `__tests__`, which every gate that reads production files skips. Proof: the four files
   ran 74 of 74 before and after; the product's ablations A9, A16 and A22, run again over the helpers in a fresh APFS copy,
   each read red on the rows that now import them (A9: OP4 and two p340 rows; A16: S2 and two IN1 rows; A22: S2 and three
   IN1 rows), every file restored; the scan then reads 2 blocks. **Kept, each with its reason**: the hoisted
   `vi.mock('electron')` each of those two tests carries (vitest lifts the factory above every import, it may reach only
   `vi.hoisted` values, and the two differ in `safeStorage`), and `p3792-open-started.test.ts`'s `window`, `localStorage`
   and `document` stubs (they must exist before the store's dynamic import; the house pattern of 38 renderer tests, kept as
   Phase 379.1's integrator kept it).
3. **IN1's zero-width space written as an escape.** Its comment says "written as an escape" and the source held the
   literal U+200B; it is `'p\u200b1'` now, the same string, so the public tree carries no invisible character of this
   phase's (the integrator's scan of the phase's 28 files reads one other, Phase 379's U+202E in `p379-setup.test.ts`'s
   direction-mark row, on purpose). The file ran 14 of 14 after.
4. **The probe's measured time**, where the builder wrote "not yet measured": CLAUDE.md's `probe:p379` row and the probe's
   HOW LONG note (comments; as Phase 379.1's integrator did), then `node --check`, the self-test, `gate:electron` and
   `gate:background` green again.
5. **Nothing else.** No product file, word, gate rule or fixture moved. `CHANGELOG.md` read and left as it is (D14: the
   first Added item, "…brings the project's shared folder, clones its code and starts its own Claude Code orchestrator
   with one press…", names neither Into nor Open, and stays as true as it was: its "clones its code" was already the
   adopt case's at Phase 379). The contract baseline is not regenerated (`gate:contract` byte for byte).

### The seams, reconciled (§4, §5, §11.3)

- **The words**, spelled in the probe and in the product, equal byte for byte: `~/p1 or ~/p1-2` (`intoEither`, the probe's
  `intoEitherOf`), `~/p1 if it is already a clone of this project` (`intoExistingNote`, `intoExistingNoteOf`), `That folder
  does not exist.` (main's add refusal, `src/main/sessions/core.ts:4412`, `FOLDER_GONE`), `Tortie could not write the
  rules. Nothing was started.` (`SETUP_START_RULES_NOT_WRITTEN`, `setup.ts:198`, `RULES_NOT_WRITTEN`), and what the probe
  presses and finds (`Open`, `Leave`, `Into`, `Set up`: `BTN_OPEN`, `BTN_LEAVE`, `ROW_INTO`, `BTN_SET_UP`).
- **The fields**: `sharing:takeArrival` answers `into` and, only when `~/<name>` holds its own `.git` folder,
  `intoExisting`; `sharing:started` carries `{ joinId, sessionId }` from Start and `{ joinId, sessionId, folder }` from
  Open, sent whole by `broadcastSharing` (`ipc.ts:540`), passed whole by the unedited bridge (`src/preload/sharing.ts:90`)
  and heard by the main window alone (`subscriptions.ts:1045`; `SetupSheet.tsx` and `lazy-modals.tsx` only mention it in
  comments); `window.__gmuxP95.state()` answers `projects`, `activeProjectId`, `activeSessionId`, `sessions` and `toasts`
  (`.toast-text`, which `addProjectPath`'s sticky error toast draws); `window.__gmuxP189Open` is `addProjectPath` itself.
- **The hooks, in the built bundles**: `data-sharing-sheet` and `dl.sharing-rows` in the modals chunk (the join sheet),
  `data-shared-join` and `data-shared-join-open` in the Settings chunk, `data-setup-row`, `data-setup-refusal` and
  `.phone-step-state` in the setup sheet's chunk, `.toast-text` in the main chunk. The window recorder tells the main
  window (`out/renderer/index.html`, `src/main/index.ts:479`) from Settings (`out/renderer/settings/index.html`,
  `src/main/settings/window.ts:134`) by those URLs; `raiseAppWindow` reaches the app window through `menuActionTarget()`,
  which never answers Settings.
- **§9's bundle reads**: the two composers ship in the eager globals chunk straight after `const ROW_INTO="Into"`, where
  `sharing-copy.ts` ships, and the join sheet that reads them in the lazy modals chunk; `out/main/index.js` declares
  `raiseAppWindow` once and calls it twice (`if (!raiseAppWindow()) {` in `openFolderOnMachine`, and `if
  (openOrchestratorProject(joinId)) raiseAppWindow();` in the composed seam) and writes `intoExisting: into.existing` only
  behind its condition. The eager set is 1,782,301 raw and 459,554 gzip against the parent's 1,781,982 and 459,424 (its
  `build.log`): +319 and +130, the index chunk +122 raw and the globals chunk +197.
- **No seam the builders named needed a line of the integrator's.** The one the app run found is below.

### The integrator's commands, in order (each with its exit code, its PASS line, the time and the 1-minute load)

| # | Command | Where | Exit | The PASS line or the numbers | Time | Load |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `stat` of his histories, `uptime`, `df`, `git log` and `status`; reads of the entry, this spec, `docs/method/` §1 and both builders' diffs | history block | 0 | histories `741106 1796406335` and `23166 1790702242`; 28 GiB free | — | 24.6 |
| 2 | the duplicate scan, first pass | history block | 0 | 4 duplicated added blocks over 3,471 files (21 with added lines) | under 2 s | 24.4 |
| 3 | vitest over the four files the extraction touches, before | history block | 0 | 4 files, 74 tests | 12 s | 31.4 |
| 4 | the same four after the extraction; the scan again | history block | 0 | 74 of 74; 2 blocks (both kept) over 3,473 files | 7 s | 14.4 |
| 5 | `npm run typecheck` | history block | 0 | `tsc -b` (tests included), the node project, import boundaries (1,516 production files, 8,877 imports, 0 violations), no runtime cycles (1,513 files, 5,463 edges), shared types | 5 s | 16.5 |
| 6 | `npm run build` | history block, `TMPDIR` in scratch | 0 | every gate inside it green: `gate:electron` 201 against a floor of 201, `gate:checks` (307 check scripts, 1,320 test files), `gate:sharedfolder` (6 clauses over 1,516 files, 128 fixtures, 28 of 28 ablations, 9 of 9 controls, 4.41 s), `gate:urlscheme` (54 of 54 attacks, 17 controls), `gate:simulator`, `gate:docker`, `conformance:ios` (55 rules), `gate:onlyadd` (4 frozen sets, the phone's wire equal to build-13), `conformance:harnessprobes`, the stapler self-test, `contract-inventory: OK, the inventory matches docs/audits/contract-baseline.txt byte for byte`; the eager set above | 77 s | 14.7 to 34.2 |
| 7 | the built bundles read for §4's hooks and §9's words | history block | 0 | as in the seams | — | — |
| 8 | `npm test` | history block | 1 | 1,320 files: 1,310 passed, 5 failed, 5 skipped; 25,917 tests: 25,872 passed, 6 failed, 39 skipped (119.1 s by vitest). The known four that need `/bin/ps` or a symlinked `TMPDIR` (`process-table.native` 1, `ps.native` 2, `p269-env-names`' "kills a shell" 1, `preview/protocol` 1); `p379-secret-env.native` skipped itself (12); and `p379-folder`'s F15, main held 140.8 ms against its 100 ms bound | 120 s | 10.9 to 23.8 |
| 8a | `p379-folder.test.ts` alone | history block | 1 | F15 again, 21 of 22 | 24 s | 18.8 |
| 8b | origin/main's copy of that file (`85600d65` and `222c25e7`, test-only, landed after `cec8c95e`) placed beside it as a scratch file over this tree's code, run, then removed | history block | 0 | 22 of 22, F14 and F15 among them; the scratch file gone (`git status`) | 22 s | 15.5 |
| 8c | the four environment files, OUTSIDE the block (clean environment, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`) | outside | 0 | 4 files, 46 tests | 3 s | 17.1 |
| 8d | `p379-secret-env.native`, OUTSIDE the block, under ONE lock slot (`electron.lock`, released in a trap) | outside | 0 | 1 file, 12 tests; no `p379te-` folder left | 6 s | 18.3 |
| 9 | `npm run conformance:pocket` | history block | 0 | `PASS: 231 rules, 33305 checks, 79.33 s` | 80 s | 28.2 to 123 (not this run's: the top consumers read with `ps` were another repository's go race tests, XProtect and fseventsd) |
| 10 | `npm run conformance:pocket:hostile` | history block | 0 | `PASS in 36.04 s. 409 arms` | 37 s | 119.6 to 93.8 |
| 11 | `npm run conformance:machines` | history block | 0 | `PASS. A machine confirmation is bound to the six fields that decide what runs …` | 31 s | 86.9 to 56.7 |
| 12 | `npm run conformance:handback`, then `npm run conformance:stoppedlist` (§9; `menu.ts` triggers both) | history block | 0, 0 | `PASS. The drop is read from a witness …`; `PASS: 16 rules over 1513 files, 284 ablations and a control` | 1 s, 7 s | 52.9 to 46.3 |
| 13 | `node build/p379/probe-p379.mjs --grader-self-test` | history block | 0 | `grader self-test PASS: 29 graders, 155 clauses …`, 625 ok lines | under 1 s | 43.3 |
| 14 | `npm run -s probe:p379` (below) | outside, ONE lock slot (`electron.lock`, taken 17:25:34, released in the run script's trap at 17:33:23) | 1 | its preflight PASS (all three parents, `out/` current, the hub reader), then **28 arms passed, 1 failed, 0 could not be read** | 469 s | 31.9 at the start, 34.3 at the peak (IL), 13.3 at the end |
| 15 | after the run: IN1's escape (item 3), `p3792-into.test.ts`, `npm run typecheck` | history block | 0, 0 | 14 of 14; typecheck as in 5 | 3 s, 6 s | 17.3 |
| 16 | the product's A9, A16 and A22 again (`ABLATE_ONLY`) in a fresh APFS copy of the tree (its `.git` file removed at once), the copy removed after | history block | 0 | 3 ablations, 3 red, 3 restored | 27 s | 22.4 to 25.7 |
| 17 | after item 4: `node --check` the probe, its self-test, `npm run -s gate:electron`, `node build/assert-background-teardown.mjs` | history block | 0 | the self-test as in 13; 201 against a floor of 201; 32 of 32 fixtures | 8 s | 32.7 |
| 18 | CLAUDE.md's Electron count, `lock.sh status`, the run's folders | outside (it needs `/bin/ps`) | 0 | ten processes: his Tortie (a bare `Tortie`, pid 68795, never signalled), its two crashpad handlers and other apps' crashpad handlers; none of this run's, no process naming the run, every lock slot free, no `/private/var/tmp/p379*` folder | — | — |

### The app run, `probe:p379` (§10.2)

ONE run, outside the block under ONE lock slot, a clean environment (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`,
`SHELL=/bin/sh`, `TMPDIR` in scratch, no `TERM_SESSION_ID` or `TERM_PROGRAM`, `NPM_CONFIG_UPDATE_NOTIFIER=false`, `tmux`
on its PATH), `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-v119` (`3e87955d`),
`P379_START_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-parent` (`3a493fcf`),
`P379_OPEN_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3792-parent` (`cec8c95e`), `P379_KEEP=1`, the report in scratch,
through `npm run -s probe:p379`. **Exit 1: 28 arms passed, 1 failed, 0 could not be read; 469 s.** PA, H0, OS, WR, OJ, KS,
ST, TT, TK, RC, CU, RL, WB, DL, IL, WL, RM, SP, SO, SH, SE, IP, OQ, IN, RJ, SEC, PH and RUN passed; OP failed one clause of
eight. The world is kept for the verifiers: `scratch/p3792/integrator/probe-tmp/gmux-p379-wt-p3792-55240/p379` (the
stand-ins' logs under `standin/`), the report `scratch/p3792/integrator/probe-out/probe-p379.json`, the log
`scratch/p3792/integrator/logs/probe-run.log`.

- **IN** (pass). FREE, the joiner's own OJ: main's arrival `into: ~/p1` with no `intoExisting` key, the Into row `~/p1`
  (title `~/p1`), the Code row done with `~/p1`. ADOPT, `adopthead` over its planted clone: the arrival `into: ~/p1-2`,
  `intoExisting: ~/p1`; the row `~/p1 or ~/p1-2` with the hover `~/p1 if it is already a clone of this project`; 32
  words; after Join, the only press (`join` 1, every other press 0), the Code row done with `~/p1`, equal to
  `intoExisting`; no `~/p1-2` and no `.tortie-clone-` folder at any of 6 reads of the home; the plant's HEAD unchanged,
  its status empty before and, after, only the nine ignored `.tortie-shared/` lines.
- **IP** (pass): the open parent's arrival `into: ~/p1-2` with no `intoExisting`, its row `~/p1-2` (30 words), its Code row
  adopting `~/p1`. The parent's untruth, measured; HEAD's Into names the folder used in both cases.
- **OP** (fail on clause 7 of 8). (1) the joined row read `Open`; the press reached main once; the main window was on the
  clone's project with the orchestrator in front at the first sample, 202 ms after the press; it heard ONE
  `sharing:started` naming the orchestrator and the clone's folder; main called `show` and `focus` on the main window once
  each and nothing on a Settings window (the probe's own control call aside); nothing made. (2) the orchestrator ended and
  removed through the bridge, Open: the clone's project in front at 205 ms, the orchestrator not in front (the window's
  own pick for that project, one of his Mac's sessions listed under it, printed), one event, one raise, nothing made.
  Start's own events, as the main window heard them, carried exactly `joinId` and `sessionId`. **(3) FAILED**: the second
  join's row (RJ's, whose Start had made ONE session) still read `Set up` after the 20 s the probe waits for `Open`, so its
  press opened the setup sheet: `sharing:openJoin` asked 0 times, no event, no raise, no toast in 5.1 s (26 samples), the
  window kept on `elsewhere`, nothing made, main answering. The cause is the finding below, not this phase's Open, whose
  folder-gone answer was therefore not seen live in this run (OP5 holds it at module level: main's refusal through the
  add's own toast, nothing opened, no throw).
- **OQ** (pass): the open parent after Start: the row read `Open`; the press reached main once; for 5,101 ms (26 samples)
  the window stayed on `elsewhere`; no raise; no event; nothing made.
- **RJ** (pass): Leave took the first join and its row away; the second link's sheet read `~/p1 or ~/p1-2` (32 words) and
  its arrival `into: ~/p1-2`, `intoExisting: ~/p1`; after Join the Code row was done with `~/p1`, nothing cloned; the measured
  answer is below.
- **PH**: seven points (OS, the relaunch, OJ, WB, RM, SH, `adopthead`), every answer H0's but the clock. **RUN**: his census
  read no change at all seven launches that name a socket (the owner's last, the joiner's, three start copies, two adopt
  copies); 5 plants made, none outside the run's folder; every scratch socket gone; 0 stand-ins, agents, run processes,
  Electrons, servers or children left; 0 real Tailscale, 0 forbidden argv, 0 protocol-client calls, 0 spawn leaks; every
  manifest row the run's; his histories unmoved. `adoptparent` took 12 s (load 18.7) and `adopthead` 43 s (load 11.3).

### The re-join, measured, and its stated sentence (D12, §11.6)

It reproduces at HEAD exactly as the spec step measured it at the parent. After Leave, the second join adopted the first
join's copy at `~/p1`; Start, the sheet's own press, drew `Tortie could not write the rules. Nothing was started.` and
nothing else (every refusal watched as drawn), main answered `ok: false` with that sentence, and no session was made and
no stand-in launched; the copy's `.tortie-shared/.tortie` still named the first join's share (sha256 `ca09bfc4…`, not the
second's `27a08586…`). With `~/p1/.tortie-shared` deleted, the sheet's Start made ONE `orchestrator` in `~/p1`, and the
marker then named the second join's share. The sentence for the backlog and the tortie.sh page, as §11.6 wrote it:
"After Leave, joining the same project again uses the copy the first join made, which Into names first. That copy still
holds the first join's .tortie-shared folder, so Start says “Tortie could not write the rules. Nothing was started.”
Delete that folder, then press Start again." **The fix round reworded its first sentence** (the verifier's nit): §11.6
holds the words to use.

### The menus, for the commit body

Menus: none changes and none is added. Open is a button on Settings' Shared Projects page and no menu row; `menu.ts`
gains one helper taken out of Open a folder on it… and moves no row; File → Share Project… and Join a Shared Project…, a
`Shared with` row's native menu and Settings' Set up reach what they reached.

### Found by the app run, not fixed here: Settings keeps `Set up` after a Start made while the page is open

**What.** Settings, Shared Projects keys each joined row's setup by the row's id, `share:<join id>`
(`SharedProjectsSection.tsx:482`, `props.setups?.[join.id]`), and fetches it under that key when the set of Orchestrator
joins changes (`:655-661`). Main's setup push carries the BARE join id (`setupOf`, `setup.ts:991`, `joinId: run.joinId`;
`p379-setup.test.ts` S-rows assert `first.joinId === '0123456789abcdef'`), and the page stores each push under it
(`:665-666`, `[setup.joinId]`), so no push ever reaches a row: `Set up` turns to `Open` only when the page fetches again
(a join added or left, or the page mounted afresh). `SetupSheet.tsx:262` compares through `bareJoinId` and is right;
`p379-surfaces.test.tsx:586` fakes `setups` with `joinId: ORCH_JOIN.id` (the `share:` form), which main never sends, so no
test saw it. Phase 379's code (`3efdc7a0`), unchanged by this phase, and the same at the parent.

**What it does to this phase.** Open, this phase's whole point, cannot be reached from a Settings page that stayed open
across Start: in the run, the page was open while the second join was made and started from the main window; by the code,
the same holds for Set up pressed in Settings and Start pressed in that sheet (not driven). The row says `Set up` until the
person leaves the page and comes back. Opening Settings after Start draws `Open`, and Open then works (OP (1) and (2)). It is not
worse than the parent, where Open did nothing whatever the row said.

**Two cures, for the verifier and the fix round to choose between.** (i) The product, one statement and a test row: store
the pushed setup under the row's id (`${SHARED_MACHINE_PREFIX}` and the bare id, as `SetupSheet.tsx` reads it), make
`p379-surfaces`' fixture carry the bare id main sends, and hold that a push with main's bare id turns `Set up` to `Open`.
It moves a file under `src/renderer/settings/`, which this spec named as not edited, so `conformance:machines` (132, 134),
`p3782-unchanged` and `conformance:pocket` RA1 to RA3 must read green over it. (ii) The probe alone: re-open the Shared
Projects page before OP (3), and state the stale row. The integrator recommends (i): the charter's precondition, "After
Start, Settings, Shared Projects draws Open", is false in exactly that flow, and OP (3) then reads as designed. The
integrator changed neither (its brief runs the probe once and reports; the file is outside §11.1). **The verifier named
it major and the fix round took cure (i)**: see The fix round, below.

### Stated, not fixed (for the verifiers and the fix round)

- **§12 (a) to (i) stand as the spec wrote them**; (a) and (h) are measured live by RJ above.
- **A project name holding an invisible character** (the product builder's first question; a zero-width space passes
  the link's name rule). At the parent Into named the join's record, `~/p<U+200B>1`, which reads as `~/p1`, and the setup
  cloned there when it was free. At HEAD Into names no folder (D8 names "not visible text" beside a leading dot), while
  the Code row still names that recorded folder: the setup's walk takes the folder the join recorded (`cloneFolderFor`
  of the raw name, `sessions.ts:1185`, unchanged) before the first free under the remote's name, and the plan's recorded
  test refuses a dot-led folder and nothing invisible. So in this one case the sheet names nothing where the parent named,
  by its bytes, the folder used. The integrator moved nothing (D8 is the spec's decision); whether no Into is worse than a
  lookalike of `~/p1` is the verifier's to judge under "no regression".
- **`~/p1` a link to a clone of the project** (the product builder's second question): Into names `~/p1 or ~/p1-2` and
  the setup adopts `~/p1` through the link, as the parent's setup already did; a `.git` that is itself a link names no
  candidate and the code goes into `~/p1-2`. Both are IN1 rows.
- **After the orchestrator was removed**, Open's window shows that project's own pick of a session in front, in the run
  one of his Mac's sessions listed under it (OP (2), printed): `addProjectPath`'s ordinary activation, as opening that
  project any other way does.
- **F15 of `p379-folder.test.ts`** failed in `npm test` and alone (its measurement counted its own reads); origin/main
  fixed it after this phase's base in two test-only commits, `85600d65` and `222c25e7`, whose copy ran 22 of 22 over this
  tree's code. This phase touches neither that file nor `folder.ts` or `disk.ts`, and origin/main's four commits since
  `cec8c95e` (`db23aee4`, `85600d65`, `222c25e7`, `c02f8eb1`: `docs/BACKLOG.md` and that test) share no file with this
  phase, so the committer's rebase meets no conflict.
- **The two kept duplicate blocks** above.

### His machine, and what could not run

- **His histories** read `741106 1796406335` and `23166 1790702242` at every reading from 17:06 to the end, before and
  after every run of the integrator's, the app run's own reading among them. **His Tortie** is pid 68795; never
  signalled.
- **Disk**: 28 GiB free at the start, 24 GiB after the app run (its kept world is 191 MB in scratch).
- **Not run, by the brief**: smoke, smoke:t1, smoke:t3 and packaging (the main session's); `ablation:p313` (§7: SP3b's and
  SP3c's anchors stand); the builders' own ablations beyond A9, A16 and A22 were read from their reports; the verifier's
  attack (§10.3) is not the integrator's; the probe was run once, so OP (3) after either cure is the verifier's to read.

### The fix round

Run ONCE by the fixer on 2026-12-04, from the verifier's typed verdict (`needs_work`: one major, three nits; its
independent step a harness of its own over both trees: 19 presses through the shipping `sharing:openJoin`, 12 hostile
homes for Into, 8 hostile edits and the probe's own graders over the parent's live readings), in
`/private/var/tmp/tortie-wt/wt-p3792`. Nothing committed, staged or stashed; no parent touched (all three read clean
after). `git diff cec8c95e` is this phase's delta with the fix round's in it: 22 tracked files, +3,307 and -213, and 7
untracked (`build/p3792/` and the six new test files). The fix round's files:
`src/renderer/settings/SharedProjectsSection.tsx` (+26 -10, its whole delta),
`src/renderer/sharing/__tests__/p379-surfaces.test.tsx`, `build/p379/probe-p379.mjs` (one `SOURCES` entry, and the
measured time in its HOW LONG note), `CLAUDE.md` (the measured time in the `probe:p379` row) and this file. Scratch:
`scratch/p3792/fixer/` (the logs under `logs/`, `ablate-fix.mjs` and `ablations.json`, `run-probe.zsh`, the app run's
report under `probe-out/` and its kept world under `probe-tmp/`).

**The major, fixed by cure (i).** Settings kept main's setup push under the bare join id while every joined row reads
`share:<join id>`, so `Set up` turned to `Open` only when the page read again, and Open could not be reached from a page
left open across Start (OP (3) at the integrator's run and at the verifier's). Phase 379's code, the same at the parent.

- `src/renderer/settings/SharedProjectsSection.tsx`: `withPushedSetup(setups, setup)`, exported beside `joinOpenLabel`,
  keeps a push under the row's id, `share:<join id>`, whichever form main named it by; the page's one push arm is
  `setSetups((s) => withPushedSetup(s, setup));` (it was `({ ...s, [setup.joinId]: setup })`). The page's read keeps its
  key, the row's id it asked with. The `setups` prop's doc says it is by the row's id, and the header names the helper.
  `SHARED_MACHINE_PREFIX` comes from `@shared/shared-projects`, which the eager globals chunk already ships, so the built
  Settings chunk grows by the helper alone (221,826 bytes before the fix, the parent's size, to 222,029) and the main
  window's eager set is unchanged (1,782,301 raw, 459,554 gzip). Not `bareJoinId`: it lives in `RuleSheet.tsx`, which this
  page reaches only through the setup sheet's lazy door, and a static import would pull that module and `diff` into the
  Settings chunk.
- **No regression.** A push only ever moves a join's `started` from false to true (`run.started` is set once, in
  `startOnce`, and never back), so a row can only go `Set up` → `Open`, as the page's next read would have shown at the
  parent; a push for a join that left lands on no row; a Sessions join reads no setup and keeps the parent's `Open`. Open
  itself is the build's (D1 to D5), unchanged. The one scenario that moves: a Settings page left open across Start,
  which read `Set up` until it was opened again (the parent, and this build before the round) and now reads `Open` as
  soon as main pushes the started setup, so Open is reached there too (OP (3), below).
- `src/renderer/sharing/__tests__/p379-surfaces.test.tsx`: U4's started fixture names the join by main's own id
  (`MAIN_JOIN_ID`, `0123456789abcdef`, as `setupOf` does), and **OP7**, a new row in U4 (§6): a push naming main's id turns
  the row's `Set up` to `Open`, the parent's keying under main's id leaves `Set up`, a push naming the row's id lands on
  the same row, another join's push leaves the row as it was, and the page's one push arm is read as text. Shown red
  four ways in an APFS copy, each file restored by sha256 (row 5 below).

**The three nits.**

1. **`build/p379/probe-p379.mjs`'s `SOURCES`** gains `src/renderer/settings/SharedProjectsSection.tsx`, so a preflight
   refuses an `out/` older than the page OP presses (the list is read for HEAD and for the start and open parents, whose
   `out/` are newer than their copy of the file: the preflight passed). Shown in the APFS copy, whose `out/` was the
   verifier's 17:48 build and whose page the ablations had just rewritten: with the entry the copy's preflight answered
   `REFUSED. out/ is older than src/renderer/settings/SharedProjectsSection.tsx: build first` (exit 2); with the entry
   taken out, the list the verifier read, it passed (exit 0); the copy's probe restored by sha256.
2. **§12 (h) restated**: Start's refusal logs nothing of its own; the coordinator logs one reason-word warn, `a shared
   folder was refused on this Mac` (`ensureMemberFolder`, `orchestrator.ts:1118`), when the re-join's Code row is done.
   Read again in this round's kept world: `adopthead-profile/logs/app.log` holds 16 lines, `left a shared project` at
   23:44:25.013Z, `a join ended: done` at .722, that warn at .829 and nothing after it about the refusal. §0.1 item 3's "NO
   log line says why" is the spec step's harness reading, which made the coordinator's call itself, so it holds for
   Start's own path and is left as written.
3. **§11.6's first sentence reworded** to "After Leave, joining the same project again can use the copy at ~/<name> the
   first join used, which Into names first." (only `~/<name>` is ever adopted, `cloneFolderPlan`'s `adopt`, and a copy the
   first join adopted was not made by it); the rest of the sentence is as the verifier read it against the code and the
   run. The integrator's quote of the old words under "The re-join, measured" points here.

**Also moved, to keep the record true**: §4's "Not edited, named" says the fix round edited `SharedProjectsSection.tsx`;
§6 gains OP7; "Found by the app run, not fixed here" ends by pointing here.

#### The fix round's commands, in order (each with its exit code, its PASS line or numbers, the time and the 1-minute load)

| # | Command | Where | Exit | The PASS line or the numbers | Time | Load |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `stat` of his histories, `uptime`, `df`, `lock.sh status`; reads of the verdict, this spec, the entry, `docs/method/` §1 and the files the fix reaches | history block | 0 | histories `741106 1796406335` and `23166 1790702242`; 22 GiB free; every slot free | — | 12.9 |
| 2 | `npm run typecheck` | history block | 0 | `tsc -b` (tests included), the node project, import boundaries (1,516 production files, 8,877 imports, 0 violations), no runtime cycles (1,513 files, 5,464 edges, one more than the integrator's: the page's value import), shared types | 7 s | 46.2 |
| 3 | vitest over every test that imports or reads the page: `p379-surfaces`, `p3782-unchanged`, `p3782-connection`, `p378-surfaces`, `p379-setup-sheets` | history block | 0 | 5 files, 226 tests (p379-surfaces 45, OP7 among them; p3782-unchanged 48, its markup fixture byte for byte) | 1 s (961 ms) | 44.3 |
| 4 | `cp -Rc` of the worktree into `scratch/p3792/fixer/copy`, its `.git` file removed at once | history block | 0 | — | 6 s | 36.3 |
| 5 | `node ablate-fix.mjs` (the product builder's shape): F1 the parent's arm (`[setup.joinId]`) put back, F2 the helper keying by main's id, F3 the helper dropping what the page held, F4 an arm that keeps nothing | history block | 0 | 4 ablations, 4 red, 4 restored by sha256; each `1 failed \| 44 passed`, the one failing row OP7 | 4 s | 34.7 to 33.3 |
| 6 | `node --check` the probe; `--grader-self-test` | history block | 0, 0 | `grader self-test PASS: 29 graders, 155 clauses …`, 625 ok lines | under 1 s | 35.4 |
| 7 | `npm run build` | history block, `TMPDIR` in scratch | 0 | every gate inside it green: `gate:electron` 201 against a floor of 201, `gate:checks` (307 check scripts, 1,320 test files), `gate:sharedfolder` (6 clauses over 1,516 files, 128 fixtures, 28 of 28 ablations, 9 of 9 controls), `gate:urlscheme` (54 of 54, 17 controls), `gate:simulator`, `gate:docker`, `conformance:ios` (55 rules), `gate:onlyadd` (4 frozen sets, the phone's wire equal to build-13), `conformance:harnessprobes`, the stapler self-test, `contract-inventory: OK … byte for byte`; the eager set 1,782,301 raw and 459,554 gzip, as at the integrator's; the Settings chunk holds `setSetups(s=>withPushedSetup(s,setup))` where the parent's holds `[setup.joinId]` | 65 s | 60.7 to 40.4 |
| 8 | `npm run conformance:machines` (132 and 134 read every file under `src/renderer/settings/`) | history block | 0 | `PASS. A machine confirmation is bound to the six fields …` | 27 s | 32.4 to 27.4 |
| 9 | `npm run conformance:pocket` (RA1 to RA3 read the page) | history block | 0 | `PASS: 231 rules, 33305 checks, 27.81 s`; RA1 38 checks, RA2 22, RA3 21, each ok | 28 s | 27.4 to 20.3 |
| 10 | `npm run conformance:pocket:hostile` (its trigger row names the page) | history block | 0 | `PASS in 30.23 s. 409 arms` | 30 s | 17.9 to 12.6 |
| 11 | `npm test` | history block, `TMPDIR` in scratch | 1 | 1,320 files: 1,311 passed, 4 failed, 5 skipped; 25,918 tests: 25,874 passed, 5 failed, 39 skipped (107.77 s by vitest). The 5 are the known four files that need `/bin/ps` or a symlinked `TMPDIR` (`process-table.native` 1, `ps.native` 2, `p269-env-names`' "kills a shell" 1, `preview/protocol` 1), as at the integrator's and the verifier's; `p379-folder`'s F15 passed this time; one test more than theirs, OP7 | 109 s | 12.8 to 16.5 |
| 12 | `--preflight` with the three parents, `--list-graders` | history block | 0, 0 | `preflight PASS: …, out/ is current, …` with the new entry; 29 graders, 155 clauses | under 5 s | 11.3 |
| 13 | the copy's `--preflight`, with the entry and with it taken out (nit 1) | history block | 2, 0 | `REFUSED. out/ is older than src/renderer/settings/SharedProjectsSection.tsx: build first`, then `preflight PASS`; the copy's probe restored by sha256 | under 5 s | not read (11.3 a minute before, row 12) |
| 14 | `npm run -s probe:p379` (below), through `run-probe.zsh` under `env -i` | outside, ONE lock slot (`electron.lock`, taken 18:37:10, released in the script's trap at 18:44:43) | 0 | its preflight PASS, then **29 arms passed, 0 failed, 0 could not be read** | 453 s | 7.3 at the start, 42.6 at the highest reading, 14.4 at the end |
| 15 | the integrator's duplicate scan (`dupscan.mjs cec8c95e`), while row 14 ran (it reads files and starts nothing) | history block | 0 | 3,473 files, 2 duplicated added blocks, the two the integrator kept; none of the fix round's | 3 s | 42.6 |
| 16 | the copy removed (`rm -rf` of this round's own scratch folder) | history block | 0 | 20 GiB free after | — | — |
| 17 | after the measured time went into the probe's HOW LONG note: `node --check`, the self-test, `npm run -s gate:electron`, `node build/assert-background-teardown.mjs` | history block | 0, 0, 0, 0 | the self-test as in row 6; 201 against a floor of 201; 32 of 32 fixtures | 8 s | 16.7 to 15.4 |
| 18 | CLAUDE.md's Electron count, `lock.sh status`, the run's folders | outside (it needs `/bin/ps`) | 0 | ten processes: his Tortie (a bare `Tortie`, pid 68795, never signalled), its two crashpad handlers and other apps' crashpad handlers; none of this round's, no process naming the run, every lock slot free, no `/private/var/tmp/p379*` folder | — | 14.2 |

#### The app run, `probe:p379`, after the fix

ONE run, outside the block under ONE lock slot, started under `env -i` (PATH with node 22.23.1 and `/opt/homebrew/bin`'s
`tmux`, HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `LANG`, `USER`, `LOGNAME`,
`NPM_CONFIG_UPDATE_NOTIFIER=false`, no `TERM_SESSION_ID` or `TERM_PROGRAM`), `TMPDIR` in scratch, the three parents as
§10.2 names them, `P379_KEEP=1`. **Exit 0: 29 arms passed, 0 failed, 0 could not be read; 453 s.** PA, H0, OS, WR, OJ,
KS, ST, TT, TK, RC, CU, RL, WB, DL, IL, WL, RM, SP, SO, SH, SE, IP, OQ, IN, OP, RJ, SEC, PH and RUN passed. The world is
kept for the reverifier: `scratch/p3792/fixer/probe-tmp/gmux-p379-wt-p3792-7852/p379` (the stand-ins' logs under
`standin/`), the report `scratch/p3792/fixer/probe-out/probe-p379.json`, the log `scratch/p3792/fixer/logs/probe-run.log`.

- **OP, all eight clauses.** (1) the joined row read `Open`; one `sharing:openJoin`; the main window on the clone's project
  with the orchestrator in front at 203 ms; ONE `sharing:started` naming the orchestrator and the clone's folder; main
  called `show` and `focus` on the main window once each and nothing on a Settings window (the probe's own control call
  aside); nothing made. (2) the orchestrator ended and removed, Open: the clone's project in front at 207 ms, the
  orchestrator not in front (the window's own pick for that project, a shared session of the owner copy's listed under
  it), one event, one raise, nothing made. **(3) now read live**: the Settings page had stayed open across RJ's second join and its
  Start, made from the main window, and the second join's row read `Open` (at the integrator's run and the verifier's it
  read `Set up` after 20 s); the press reached main once; ONE event naming the second orchestrator, by then ended and
  removed, and the clone's folder, which the probe had taken away; one raise of the main window and none of Settings;
  main's own `That folder does not exist.` toast at 206 ms; the window kept on `elsewhere` for all 26 samples; nothing
  made; main answering. Start's own events, as the main window heard them, carried exactly `joinId` and `sessionId`.
- **IN, IP, OQ, RJ** as at the integrator's: IN free `~/p1` (arrival, row and Code row) and adopt `into: ~/p1-2`,
  `intoExisting: ~/p1`, the row `~/p1 or ~/p1-2` with its hover, 32 words, the Code row `~/p1`, only Join pressed, no
  `~/p1-2` and no `.tortie-clone-` folder at 6 reads, the plant's HEAD unchanged and its status only the nine ignored
  `.tortie-shared/` lines; IP the open parent's `~/p1-2` (30 words) against its Code row `~/p1`; OQ the open parent's
  Open moving nothing for 5,057 ms (26 samples), no raise, no event; RJ Leave, the second sheet `~/p1 or ~/p1-2`, the Code
  row `~/p1`, Start drawing and answering only `Tortie could not write the rules. Nothing was started.` with nothing made,
  the marker still the first join's (sha256 `3cbba493…`, the second's `a69ea85d…`), and after the probe deleted
  `~/p1/.tortie-shared` ONE `orchestrator` made in `~/p1` with the marker then the second join's.
- **PH**: seven points (OS, the relaunch, OJ, WB, RM, SH, `adopthead`), every answer H0's but the clock. **RUN**: his
  census read no change at all seven launches that name a socket; 5 plants, none outside the run's folder; every scratch
  socket gone; 0 stand-ins, agents, run processes, Electrons, servers or children left; 0 real Tailscale, 0 forbidden
  argv, 0 protocol-client calls, 0 spawn leaks; the manifest's 4 rows all the run's; his histories unmoved.
  `adoptparent` took 17 s and `adopthead` 27 s by the log's stamps.

#### His machine, and what this round did not run

- **His histories** read `741106 1796406335` and `23166 1790702242` at every reading from 18:24 to 18:46, before, during
  and after the app run (its own reading among them). **His Tortie** is pid 68795; never signalled. **Disk**: 22 GiB free
  at the start, 20 GiB at the end (the kept world 210 MB in scratch).
- **Outside the history block**: the app run and the Electron count (they need Electron or `/bin/ps`), each under `env
  -i` with a scratch HOME. **In the tool's own shell, not `sb.sh`**: two `mkdir -p` of this round's scratch folders and
  one append to a draft of this section in that scratch; the histories did not move across any of them.
- **Not run, and why**: smoke, smoke:t1, smoke:t3 and packaging (the main session's); the four environment files and
  `p379-secret-env.native` outside the block (none reads the page, the probe or this file; row 11's five failures are the
  ones the integrator and the verifier read in the block and then ran green outside); `conformance:handback` and
  `conformance:stoppedlist` (`menu.ts` did not move this round); `ablation:p313` (§7). Not driven live, the
  reverifier's to read if it chooses: Set up pressed in Settings and Start pressed in that sheet (the same push reaches
  the row, OP7 at module level), and Open with the main window closed (§12 (d), the builder's OP4).
