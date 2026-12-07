# Phase 379 — "the more advanced orchestrator mode that pairs the repos, workflow files, git repos, etc." — Shared Projects, Orchestrator: the shared folder and its hub, the team in the list, the second Mac sets itself up, Send keys and the way back — SPEC

Written by the spec step on 2026-12-02 in `/private/var/tmp/tortie-wt/wt-p379`, a detached worktree at origin/main
`68e59e0b` (its code is `52545d27`'s: 0.118.0 plus Phases 377 and 378). **`git diff 68e59e0b` in the worktree must be
exactly Phase 379's delta**, this file included. origin/main moved while this step ran (`f298a887` queued Phase 378.1,
`aaccd049` queued Phase 378.2 and recorded his word to cut 0.119.0 with Sessions); nobody here rebases, pulls or
merges, and the main session moves the tree at landing (§0.1 item 12 says what that means for this phase's files). The
parent is `/private/var/tmp/tortie-wt/wt-p379-parent` (`68e59e0b`, built: `scratch/p379/main/build.log` ends `exit 0`,
read by this step). Nobody edits or installs anything in it.

**Re-verified on 2026-12-03** by a second run of the spec step, in the same worktree: the first run wrote this file on
2026-12-02 and ended before it handed the workflow its answer. The second run read every input again, re-ran the three
recorders at both trees and the key path on tmux 3.7b (§2.7), read Phase 378.1's worktree (§0.1 item 12), and made the
edits §2.7 names.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
1 December 2026 ("we should build this in two flavors, the ability to just connect to other macs and watch / use
sessions + the more advanced orchestrator mode that pairs the repos, workflow files, git repos, etc.", "if a pairing
connection is made, everything can read and write to itself?") and his yes of 2 December 2026 ("yes lets go!") to
research 148's rulings and its fourth default (the way back starts at the join, and the join sheet says "You give").
Then `docs/BACKLOG.md` "## Phase 379" whole, corrected only where the tree or a measurement says otherwise
(`entryCorrections`). Then research 148 (§6, §7, §12, §13.3), research 147 §9 (§9.8 to §9.10 the design), this
phase's three investigations and their attacks (§3), and his brief (READ ONLY, goals G6 to G10, its batches, "His
moments" and the mock screens, never quoted at length or committed). Where the brief and research 147 differ the brief
wins; research 148's rulings and his answers to its five questions win over both. Phase 378 (`52545d27`,
build/p378/SPEC.md with its §As built, fix round and At landing) is the link, the join, the client and the pane this
phase builds on; Phase 377 is the device scope it extends. His standing rulings: no regression against today (a
scenario worse than the parent is a defect: fix it or drop the part, and name which); Tortie never ends a session on its
own; just enough words (the brief's word counts are the ceiling); refusal 1 (nothing runs from the shared folder, and
no git hook or config the folder or a peer supplies ever runs) and refusal 8 (a person accepts each version of the rules
by its hash, and Start is a press); nothing released, tagged, version-bumped, archived or uploaded; his session count is
allowed (`build/electron-run.mjs`'s read-only census).

| | |
| --- | --- |
| Subject | `feat(sharing): run one project's orchestrator from two Macs` (the entry's) |
| First body line | `Phase 379: Shared Projects, Orchestrator: the shared folder and its hub, the team in the list, setup, Send keys and the way back` (the entry's) |
| Semver | **Minor.** Two CHANGELOG items under Added, written under `## Unreleased` by the phase commit, linked by the follow-up (the entry's) |
| Lane | Build: Spec → Build (FIFTEEN builders, disjoint files) → Integrate → Verify (three lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it clones code onto another Mac, starts an agent there on a confirmed setting that turns permission prompts off, seals his builder keys to another Mac, opens a way for his Mac to read and write the second Mac's sessions through one pairing, writes git on his behalf, and a phone must be answered byte for byte as before. Two independent methods at least, one an attack (§12) |
| The cure | On HIS Mac: the share sheet gains Mode; Orchestrator's hashed line names the shared folder, and Make link makes ONE hub per folder (a bare repository under his profile that only Tortie's plumbing touches) and the folder `<project>/.tortie-shared/`, ignored by the project's git. A take is an OP, never git objects: the hub's one queue decides it against its tip (exactly one of two wins), composes the commit itself and moves its ref by compare-and-swap. A door table of its own, four routes (`hold`, `pull`, `propose`, `answer`), serves only a device whose stored scope names them; a phone is never served one. On THE SECOND MAC: Join on an Orchestrator link pairs as Phase 378 does, then ONE held request carries the hub's tip, his released keys, his sessions' list revision and his asks; a setup sheet of six rows brings the folder through the door and clones the code over https; Start accepts the rules and the key names by their hashes and starts one Claude Code session on the person's own sealed launch defaults. Both lists show the other Mac's sessions and who holds each phase. Send keys seals his chosen keys to that Mac's exchange key; the second Mac keeps them in a second family of vault slots and hands them to a Claude Code session as the tmux client's environment, never an argv. His Mac reads, and once the second person allows it writes, the second Mac's sessions: his asks go down the held request and the second Mac answers them with the SHIPPING door composers over its own sessions and Phase 377's limits |
| Menus | **Added**: `Send Keys` in a `Shared with` row's native menu, for a Mac that joined as an orchestrator. **Unchanged**: the File menu, a project tab's menu and the + menu (Share Project… now opens a sheet with Mode). The other Mac's session rows in the dock open the shared session's menu, Phase 378's copy rows alone; the Phases rows have no menu (§10) |
| Contract | **Moves, every line named by the integrator**: `[ipc.invoke.channels]` `count=274` to `287`, the 13 new `sharing:*` channels of §7.1; `[sqlite.identity]` `user_version=21` (`min_compatible_version=13` unmoved); `[sqlite.migrations]` `count=21` and `021-shared-projects`; `[sqlite.schema]` the `shared_projects` table (and its unique index if the inventory lists one). No `GMUX_*` name, no smoke mode, no `gmux.*` key, no phone route and no frozen set moves |
| `HELPER_USER_FLOOR` | **199 → 200** (`build/assert-electron-teardown.mjs:757`): `build/p379/probe-p379.mjs` reaches `build/electron-run.mjs` (obligation 1) |
| CHANGELOG | Two items under Added (§14) |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, EVER.** Start launches an agent with its permission prompts off, so every agent any role starts is a
  stand-in under its bare name on a closed PATH (`build/p318/stand-in.mjs`, `build/p337/key-recorder.mjs`,
  `build/p321/stand-in.mjs` are the shapes), exit 2 unless it resolves there. A probe hides every probed registry row
  (`build/hidden-agents.mjs`) and reads `agents:list` back. Outside the two-Mac lens, no Tailscale, DNS or APNs but
  `build/p330/tailscale-standin.mjs` (behind its preflight and sampler) and `build/p332/dns-standin.mjs` (in the probe's
  own process), as `probe:p378` runs them. The second Mac is a second scratch Tortie or a node client on loopback.
- **NO REAL KEY, EVER.** Send keys is built and proved with made-up names and values (a canary planted, then searched
  for). His keychain, his vault, his launch environment and his `~/.claude`, `~/.codex` and `~/.gemini` are never read.
  **The setup path reads no keychain** (D20): no role runs `security`, and no surface this phase adds asks the logins
  domain for a sign-in.
- **NO REAL REMOTE.** Every repository a role clones, pushes or pulls is one the run made itself: a bare repository in
  scratch, or one served on loopback by a server the run started (https with a certificate the run made, trusted through
  `GIT_SSL_CAINFO` in the scratch Tortie's environment). Never his repositories, his GitHub, his git credentials or his
  own git config (HOME and `GIT_CONFIG_GLOBAL` in scratch, `GIT_CONFIG_NOSYSTEM=1` wherever the run spawns git itself;
  never inside the app's clone, which must read the scratch HOME's config).
- **THE LINK NEVER REACHES LAUNCHSERVICES.** On neither Mac: no `lsregister`, no `open` of an app or a `tortie:` URL, no
  `setAsDefaultProtocolClient`, no Apple Event, no `osascript`. An arrival is `open-url` emitted in main through the
  inspector. His Tortie has the bundle id a packaged build has.
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name, tailnet name, public name or
  address of his machines in any file or report ("his Mac", "his second Mac", "the public address"). Every path and name
  in a committed fixture is invented (`/Users/someone/p1`, `mac.tail00000.ts.net`). The brief's mocks hold a real
  project name and two made-up people's names: none of them is ever written here or in a test.
- NEVER commit, stage or stash in `wt-p379`, `wt-p379-parent` or any checkout of his. `/Users/gdc/gmux` and
  `/Users/gdc/runstory` READ ONLY. Never touch `wt-docs`, `wt-p3781` or `wt-p3781-parent` (Phase 378.1 builds there now), or `wt-rel119` (the
  0.119.0 release).
  No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4 (unpacked), node 22.23.1 at
  `/Users/gdc/.nvm/versions/node/v22.23.1/bin`.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p379/<role>/`, never `/private/tmp`; a probe's `TMPDIR` points there.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. A scratch tmux server is named
  `gmux-p379…` and ended by `build/scratch-tmux.mjs`'s `endScratchServer` in a `finally`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right before
  its signal, in a `finally`; leftovers at the end 0. Never stop his Tortie (a bare `Tortie`, pid 802 on 2026-12-02; read
  it yourself), his tmux server, his other Claude sessions or his tools; his own Tortie's door and Funnel entry (public
  8443) are never touched or dialled. NEVER signal a probe while its own teardown runs.
- Never open, copy, read or stat-for-content his live Tortie profile, his keychain, credentials, `~/.ssh` contents,
  `~/Keys`, `~/.claude`, `~/.codex`, `~/.gemini`, any agent's or conversation store, or a crash report under
  `~/Library/Logs/DiagnosticReports` (a dump a run of yours writes inside its own scratch profile is yours to read).
- **His shell history is never written by us.** What does not launch an Electron, ssh, tailscale or need `/bin/ps` runs
  under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (the four `/bin/ps` native tests cannot pass inside it:
  name them). What needs them runs outside with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`,
  `TERM_SESSION_ID` and `TERM_PROGRAM` unset, and you say so. NEVER Electron, a smoke or a probe under `sandbox-exec`.
  Record only `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after. A move across an unblocked run: start
  nothing for 3 minutes, stat again; moved again while nothing of yours ran is his; still moved: STOP and report.
- **Go easy on his machine** (a kernel panic ended Phase 378's first build). Narrowest command that answers the
  question; no builder runs `npm test`, `npm run build`, a `package` script, or vitest over files that are neither its
  own nor named by its rows: the integrator runs the battery, one command at a time. An ablation runs only its own arms
  (`P313_ONLY` and the like). One heavy command at a time. `uptime` before each: while the 1-minute load is above 150,
  wait (a new command a minute later). `memory_pressure | grep percentage` under 20 percent free with swap growing: stop
  and report. `df -h /` before any build, clone or bundle; under 8 GB free, stop and report. Say the load beside every
  timing.
- The lock has three slots: `zsh /private/var/tmp/tortie-ops/lock.sh try p379-<role>` (prints the slot or exits 1; retry
  a minute later in a NEW command), released with `… lock.sh release <slot>` in a trap. Every probe, scratch tmux run or
  Electron run holds one, no longer than the run.
- `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main session's, but for the two-Mac lens's one copy for his second
  Mac (made with the scheme NOT declared and a scratch bundle id, removed at its end). `conformance:resume:capture` and
  `conformance:resume` start real agents and are NOT run. No Simulator. Never `smoke:remote`, `smoke:machines`, `gh`.
  Never import a `build/` script to inspect it (read it as text).

## 0.1 What the tree and the measurements give (each binds)

1. **The entry's citations, read at `68e59e0b`.** Correct as cited: `src/main/manifest/schema.ts:459-471` (migration
   015) and `:732` (`MANIFEST_SCHEMA_VERSION = 20`); `src/main/git/exec.ts:59` (`runGit`); `src/main/watcher/bus.ts:48`
   (`onRepoChanged`); `src/main/projects/clone.ts:410` (`CloneEngine`) and `:378` (`CloneSink`);
   `src/main/agents/flags.ts:133-160` (Claude Code's presets, `--dangerously-skip-permissions` at `:134`);
   `src/renderer/settings/LaunchDefaultsSection.tsx:686-700` (the danger toggle asks its confirm);
   `src/main/config/confirm-record.ts:43` (`ConfirmRecord`); `src/main/config/confirm.ts:258` (`executionHash`);
   `src/main/credentials/vault.ts:102` (`isSlotName`); `src/shared/launch-env.ts:79` (`envPassthroughFor`);
   `src/main/sessions/launch-plan.ts:355` (`paneEnvFor`); `build/assert-import-boundaries.mjs:290-292` (the pocket
   wall); `src/main/sharing/sessions.ts:375-377` (the label taken with `slice(0, 256)`); `src/main/sharing/client.ts:130`
   and `:132` (`SHARE_LINES_MAX`, `SHARE_POLLS_MAX`), `:803` and `:821` (`sessionsAnswerHolds`, `sessionAnswerHolds`);
   `src/shared/workspace-target.ts:277` (`targetOfRootKey`); `src/shared/session-names.ts:116` (`sessionNameRefusal`);
   `src/main/pocket/door/limits.ts:23` (`PER_SOURCE_MAX = 4`). Off by a few lines: `src/renderer/state/notices-slice.ts:15`
   is the `Toast` interface, its one `action` at `:20`. The substantive corrections are in `entryCorrections` and D-rows.
2. **The phone through the SHIPPING door, at both trees** (§2.2): `build/p378/phone-at.mts` at `wt-p379-parent` and at this
   worktree before any change, stable form **sha256 `8fbea9fd9b84ed5c84f3a23b77bdeb54367a5cb26d7cc03e8277f8bc327b5888`,
   3,168 bytes**, byte-equal to `build/p378/fixtures/parent-phone.json` at both. HEAD must reproduce it (row P1).
   `build/p377/answers-at.mts` the same way: **`5ac53723…d445`, 8,570 bytes**, equal to
   `build/p377/fixtures/parent-answers.json` at both (row P2).
3. **A Phase 378 share through the SHIPPING door, recorded at the parent** (§2.3, `share-at.mts`, written by this step):
   the shipping `PocketInvites` Share, the link through the shipping parser, the shipping `presentToDoor` join and
   `ShareClient`, the sessions list, two session pages, two screens, the four writes at Read (each refused `stopped`
   "mac did not take it. Nothing was done.") and after a raise (each landing, the one outside the scope answering
   `gone` "Session not found."), the door counters (15 forwarded, 0 refused) and the client's counts (2 lines, 1 poll at
   most). Stable form **sha256 `55bbe2a9a81852b36e219217fbda48af9ecbb8092dfef23b6c10d1124512b35c`, 4,565 bytes**, equal at
   the parent (three runs) and at this worktree. HEAD must reproduce it for a share that is not an Orchestrator (row P3).
4. **The door's routes at the parent.** `POCKET_ROUTE_IDS` and `POCKET_ROUTES` hold the 15 phone routes
   (`src/shared/ipc/pocket.ts:124-163`, `src/main/pocket/door/table.ts`). Since Phase 333.12 the door serves
   `servedRoutesOf(allowed, pocketRouteIds())` (`ipc.ts:1161`) and PROPOSES `allowed ∪ table` (`ipc.ts:1282`), so ANY row
   added to `POCKET_ROUTES` is drawn as a waiting route on every person's Phone page after the update and served to every
   phone once allowed. The door process refuses a route outside its posted set before the body
   (`door/listener.ts:558-560`); a route's `DoorRequest` arm is typed by `DoorSignedRoute` or `DoorWriteRoute`
   (`door/wire.ts:146-155`, `:342-343`). `servedForDevice(doorServed, scope)` answers a phone `doorServed` itself and a
   scoped device `doorServed ∩ POCKET_LEVEL_ROUTES[level] ∩ scope.routes` (`device-scope.ts`), and `pocketScopeRoutesOf`
   accepts any route id of 1 to 16 lowercase letters ("written by a later build; never served"). D11 and D12 follow.
5. **The device scope and the hash at the parent.** A scope holds exactly five keys (378 D2); its tuple
   `[project, level, agent, routes, invite]` is hashed; `loweredScopeOf` narrows `routes` to the read list and
   `raisedScopeOf` sets it to the read-and-write list, so either would DROP any other stored route (D12).
6. **The client at the parent.** At most 3 lines to one door and 2 held screen polls (`client.ts:130-132`); an open join's
   list is read every 3 s on the general line (`sessions.ts:83`); answers are held to the phone's shapes but names to no
   rule (`client.ts:803-832`, 378.1's finding). The joins file is sealed and read field by field, an unknown key dropped
   (`sharing/store.ts`), so a newer join record reads in 0.119.0 as a Sessions join, never wider.
7. **The manifest at the parent.** Version 20, minimum compatible 13; migrations 015 to 020 were each additive (a new
   table an older build never reads) and moved no minimum (`schema.ts:740-875`). An older build refuses a file only when
   the FILE's minimum exceeds its own version (`src/main/db/schema-version.ts:264`), so a version 21 file whose minimum
   stays 13 opens in 0.118.0 and 0.119.0, which ignore the new table. The manifest's tests run under vitest in node here
   (`p344-closed-remote-folders.test.ts`: 15 of 15, 1.98 s, load 14 under sb.sh), so migration 021 is proved by a vitest
   row, as Phase 344's M4 was (the hub investigation's "better-sqlite3 is built for Electron's ABI" does not hold for the
   test runner). `conformance:stoppedlist` reads a fixed list of six repository files
   (`build/conformance-stopped-list.mjs:397-403`) and every store member through the latch (`MANIFEST_OPERATIONS`,
   `store.ts:203`).
8. **The git runner and the clone engine.** `runGit(repoPath, args, { stdin?: string })` spawns the system git with
   `process.env` plus `GIT_OPTIONAL_LOCKS=0` and `GIT_TERMINAL_PROMPT=0`, cwd the repository, and has no env option
   (`exec.ts:59-100`). `CloneEngine.start({ cloneId, url, parentDir, name }, sink)` normalizes the URL with
   `normalizeCloneUrl` (`src/shared/clone-url.ts:106`: http and https only, credentials stripped, the scp and ssh forms
   rewritten to https), clones into a dotted temp sibling, renames, then adds the project; `preflightClone` asks
   `ls-remote` first (0.22 s measured by research 35). `cloneGitEnv()` spreads `process.env`, so `GIT_SSL_CAINFO` reaches
   the clone (hub investigation, measured).
9. **The vault and the records.** `sealedVault(dir, seal, legacy)` is one backend; `apns-key.ts` is already a second
   store over it with `NO_LEGACY` and a slot with no provider dot (`credentials/apns-key.ts:48-49`, `:170-201`), which
   `isSlotName` refuses. `config-confirmations.json` holds every gate's records under its own key space, sealed, re-read
   on every call (`confirm-record.ts`); `executionHash` is the agent rows' own hash, not a general one.
10. **Every `-e` pair reaches an argv** (`src/main/tmux/sessions.ts:214-216`, `createSession` spawns the tmux CLI through
    `execTmux`), and **a key handed as the tmux CLIENT's environment does not** — MEASURED by this step (§2.4,
    `keys-env/updenv.mjs` on scratch sockets, vendored tmux 3.7b and Homebrew's 3.6a, the same on both): with the name in
    the server's `update-environment`, a 64-byte and a 4,096-byte value reached the pane (it printed 64 and 4096 bytes);
    a 20,000-byte value was dropped with no error (tmux's 16 KiB message cap); a create held 0.5 s by a SIGSTOPped server
    showed its client in `ps` with no canary on any command line; `show-messages` held 21 lines, 5 of them `new-session`,
    0 holding the value; `-e NAME=x` beat the client's value; a session made with no key in its client read the name
    unset; `set-environment -t <id> -u NAME` left `unknown variable` in the session while the pane kept its copy; and
    `tmux -N new-session` with the server gone answered `no server running` (exit 1) and started none. D27 follows.
11. **The door's own identity key signs nothing at the parent** (`door-crypto.ts:107-117`: "main signs nothing a phone would
    send"), and lives only in the sealed pocket store, which the door process never holds. D31 takes it for the way back.
12. **The queue moved under this worktree.** `f298a887` queued **Phase 378.1**, the security review's names fix, Tier 2,
    "before any Sessions release"; its entry leaves the three other carried items to this phase. `aaccd049` recorded his
    word to cut 0.119.0 with Sessions now and queued **Phase 378.2** after it (a Remote Access group in Settings holding
    Machines and Shared Projects; Share turns the door on in place). So 378.1's lines are not this phase's (D35), and this
    phase's additive rows on `ShareSheet.tsx` and `SharedProjectsSection.tsx` meet 378.2's at landing (§16 Q11). **378.1 is
    building in `wt-p3781` now** (read only by the second run, 2026-12-03): a new pure `src/main/sharing/held-text.ts`
    (`sharedNameOf`: trim, cut to `SESSION_NAME_MAX_UNITS` (120) at a whole character, trim again, then
    `sessionNameRefusal`; `heldSentence`: `visibleName` and a 1,000-unit cut; the fallback word `A session`), and edits
    to `src/main/sharing/{client,sessions,store,ipc}.ts`, `src/shared/ipc/sharing.ts` (a `SharedSessionPage` replaces
    `PocketSessionAnswer` on `sharing:session`) and `build/conformance-pocket.mjs`. Six of those files are in this phase's
    builder lists, so the main session's move of the tree at landing meets them (§13.4).
13. **His histories** read `741022 1796267056` and `23166 1790702242` at this step's start (22:19) and at every reading to
    its end; they did not move. Load averages 6.7 to 33 during this step, most of them other sessions'; disk 83 GB free at
    the start and 64 GB at 23:02 (other sessions' builds).

## 1. The answer first

His press on Share, with Mode set to Orchestrator, is the consent for ONE more thing than a Sessions share: the joined
Mac keeps a copy of the project's shared folder and may take in it. The hashed line says so (D13), and the invite's stored
routes carry four routes of a table of their own (D11, D12) that no phone is ever offered. Make link makes the folder's
hub (D3): a bare repository under his profile that only Tortie's plumbing touches, with no hook, no fetch, no pack from
anyone. A take is an op the hub decides against its tip (D4): exactly one of two takes of a key wins, by one queue and a
compare-and-swap. The folder `<project>/.tortie-shared/` (D2) is ignored by the project's own git; Tortie writes it
(D7) and runs nothing from it; a session runs its one command (D8), which asks Tortie through a request file and holds no
git and no key. The second Mac holds ONE request open (D9, D32): it carries the hub's tip, his released keys, his
sessions' list revision and his asks, so the hub pulls through the door at once, idle costs one line, and the lines never
pass the parent's (D14). The setup sheet (D19) brings the folder, clones the code over https and waits for keys; Start
(D20) accepts the rules and the key names by their hashes and starts one Claude Code session on the person's own sealed
launch defaults. Both lists show the other Mac's sessions and the phases (D15, D16). Send keys (D23 to D28) seals his
chosen keys to that Mac; the second Mac keeps them in a second family of vault slots and hands them to a Claude Code
session as the tmux client's environment, never an argv, measured. The way back (D29 to D33): the second Mac answers his
signed asks with the shipping door composers over its own sessions and Phase 377's limits; his Mac draws them with Phase
378's pane. A phone is answered byte for byte as before (P1, P2), and a Sessions share as at the parent (P3).

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads

`docs/BACKLOG.md` "## Phase 379", "## Phase 378", "## Phase 377", the running log's last 30 lines, and the two newer
entries 378.1 and 378.2 read from `/Users/gdc/gmux` (read only, `git show`); build/p378/SPEC.md whole (its §As built, fix
round and At landing); build/p377/SPEC.md's decisions; research 148 §6, §7, §12, §13; research 147 §9 whole; his brief
§1 to §13 and the ten Orchestrator mock screens and `words.json` (READ ONLY); docs/method HOW-WE-VERIFY-THIS §1 and
HOW-WE-DROVE-THIS; and in the tree: `src/main/sharing/{client,sessions,store}.ts` whole or nearly,
`src/main/pocket/{device-scope,server,allowed-routes,route-ledger,door-crypto}.ts`, `door/{table,wire,listener}.ts` around
the route arms, `ipc.ts` 540-565 and 1150-1225, `invites.ts`'s surface, `pairing.ts`'s identity and verifier,
`src/main/tmux/sessions.ts:150-235`, `src/main/machines/exec-plane.ts:149-200` and `:600-660`,
`src/main/machines/context.ts:267-300`, `src/main/projects/clone.ts:1-520`, `src/shared/clone-url.ts`,
`src/main/credentials/{vault,apns-key}.ts`, `src/main/config/confirm-record.ts`, `src/main/manifest/{schema,store}.ts`,
`src/main/sessions/launch-plan.ts:300-480`, `src/main/logins/ipc.ts:1-110`, `src/renderer/state/{layout,notices-slice}.ts`,
`src/renderer/app/{SessionDock,Toasts}.tsx`, `src/renderer/sharing/{sharing-copy,ShareSheet}.ts(x)`, `src/main/capabilities.ts:430-600`,
`src/shared/workspace-target.ts`, `build/assert-import-boundaries.mjs:270-330`, and the three investigations' and three
attacks' scratch folders.

### 2.2 The phone and Phase 377's answers through the shipping door (sb.sh, both trees, exit 0)

`node <wt>/node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <wt>/build/p378/phone-at.mts <tree> <stable.json>`,
from each tree: 0.46 s and 0.29 s at load 26.8; both stable forms `8fbea9fd…5888`, `cmp` equal to the fixture. Then
`build/p377/answers-at.mts <tree>`: both `5ac53723…d445`, 8,570 bytes, `cmp` equal, at load 33. Outputs at
`scratch/p379/spec/{phone,answers}-wt-p379{,-parent}.*`.

### 2.3 A Phase 378 share through the shipping door (`share-at.mts`, sb.sh, both trees, exit 0)

Script: `/private/var/tmp/tortie-wt/scratch/p379/spec/share-at.mts` (sha256 `42e1986f…74d3a`). It stubs `electron` as
`phone-at.mts` does, starts the shipping door over `inProcessDoor()` with a PROXY v2 forwarder, the shipping
`createPocketHandler`, `PocketRequestVerifier`, `createDeviceRoutes`, `createPocketWriteHandler` over `scopedPocketWrites`
and `PocketInvites`, four owner sessions (`/Users/someone/p1`: a Claude Code, a shell, a Codex; `/Users/someone/p2`: a
Claude Code) at `NOW = 1_800_000_000_000`, fake writes that answer the verbs' own unknown-id bytes for an id they do not
hold, and joins with the shipping `parseJoinLink`, `newShareKeys`, `presentToDoor` and `ShareClient` over the harness dial.
Its first run differed between the trees only in the certificate's length (470 and 471 base64url characters, a DER
signature's own variance) and its fakes answered `done` for the scoped wrapper's `''`; both fixed (the certificate kept as
`<certificate>`, the fakes answering `gone`). Then: parent and worktree **`55bbe2a9…b35c`, 4,565 bytes**, equal, and two
more parent runs equal (load 22 to 31). The probe builder commits it as `build/p379/share-at.mts` (this script, its header
naming the phase) and its output as `build/p379/fixtures/parent-share.json` (a byte copy of
`scratch/p379/spec/parent-share-stable.json`).

### 2.4 The key path through tmux (`keys-env/updenv.mjs`, OUTSIDE the sandbox, one lock slot)

Node with `env -i`, HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh` (it needs `/bin/ps`); a scratch
`TMUX_TMPDIR`, socket `gmux-p379spec-<pid>`, a copy of `resources/gmux-tmux.conf`; the server ended by
`endScratchServer` in a `finally` (ok, nothing left), 0 leftover processes counted after. 3.7b: exit 0, 1.27 s, load 15 to
21; 3.6a: exit 0, load 19.6. Numbers in §0.1 item 10. Script sha256 `036ca52e…615d`.

### 2.5 The manifest under vitest (sb.sh, exit 0)

`node node_modules/vitest/vitest.mjs run src/main/manifest/__tests__/p344-closed-remote-folders.test.ts`: 15 of 15, 1.98 s,
load 14.

### 2.6 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `uptime`, `df -h /`, the two history stats, `git status`, `git log -3`, `git diff --stat 68e59e0b` | 0 | clean, `68e59e0b` |
| `git -C /Users/gdc/gmux show f298a887 aaccd049 -- docs/BACKLOG.md` (read only) | 0 | 378.1 and 378.2 |
| `tail` of `scratch/p379/main/build.log` | 0 | the parent's out/ built, `exit 0` |
| `phone-at.mts` at both trees | 0, 0 | §2.2 |
| `answers-at.mts` at both trees | 0, 0 | §2.2 |
| `share-at.mts` at both trees, twice, then twice more at the parent | 0 ×6 | §2.3 (the first round's difference fixed) |
| vitest over `p344-closed-remote-folders.test.ts` | 0 | §2.5 |
| `lock.sh try p379-spec`; `updenv.mjs` on 3.7b; release; again on 3.6a; release | 0 ×6 | §2.4 |
| `build/vendor/tmux/bin/tmux -V`, `-Z` (usage), `/opt/homebrew/bin/tmux -V` | 0, 1, 0 | `-N` in the usage of 3.7b |

Nothing launched Electron, ssh, tailscale or an agent. Only §2.4 needed `/bin/ps`.

### 2.7 The second run (2026-12-03, 04:01 to its end)

| Command | Exit | Numbers, load |
| --- | --- | --- |
| `uptime`, `df -h /`, the two history stats, `git status`, `git log -3` | 0 | load 2.7; 62 GB free; `741022 1796267056` and `23166 1790702242`; clean but for this file, `68e59e0b` |
| `git -C /Users/gdc/gmux log`, `sed` of its backlog's 378.1 and 378.2 entries, `git -C wt-p3781 status` and `diff --stat f298a887`, `cat held-text.ts` (all read only) | 0 | §0.1 item 12 |
| `phone-at.mts`, `answers-at.mts` and `share-at.mts` at `wt-p379` and `wt-p379-parent` (sb.sh, outputs under `scratch/p379/spec/rerun2/`) | 0 ×6 | `8fbea9fd…5888` (3,168 bytes), `5ac53723…d445` (8,570) and `55bbe2a9…b35c` (4,565) at both trees, equal to the first run and to the fixtures; load 10.4 |
| `lock.sh try p379-spec`; `updenv.mjs` on the vendored 3.7b OUTSIDE the sandbox (`env -i`, HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`); release in a trap | 0 | 1.26 s at load 7.9: the 64- and 4,096-byte values reached the pane, the 20,000-byte one did not (no error), no held client's command line and no message line held the canary (21 lines, 5 of them `new-session`), `-e` won, a client with no key left the name unset, `-N` with no server started none, the server ended with nothing left |
| `grep`, `sed` of every file:line §0.1 item 1 names, and of `device-scope.ts`, `door/listener.ts`, `door/wire.ts`, `conformance-pocket.mjs` (R4, N1), `conformance-shellenv.mjs` (R13, R15), `launch-gate.ts`, `clone-url.ts`, `resolve.ts` (`loginShellEnvFor`), `door-crypto.ts`, `hooks.ts`, `contract-baseline.txt` | 0 | every citation as §0.1 item 1 says |

**What the second run changed in this file, and why.** The peer route that carries a take is `propose`, never `push`:
in this tree "push" names Apple's push, and `conformance:pocket` N1 refuses any route id or path holding the word in the
phone's tables (a separate table passes N1 as written, so the word would have been a trap for the next reader, not a
red gate). D18 now says the second Mac becomes an Orchestrator join only when its own link said so and the door serves
its hold, so a door cannot widen the second person's consent. D19 says how the setup sheet comes back after Hide. D28
gains `Send again` (the brief's G9 part 6, which the first run left out). D34 and D35 take 378.1's fallback word and cut
order, and §13.4 names the files the move at landing will meet. §16 gains Q13 and Q14, §17 two stated costs. Nothing
else in the first run's decisions was found wrong.

---

## 3. The research, ruled

Three investigations ran before this step, each attacked by its own adversary. What this spec took and refused:

**Keys (`research-keys`, `attack-keys`).** STANDS: every `-e` pair rides the tmux client's argv, readable by every local
account through the setuid `/bin/ps` (re-derived through the shipping `createSession`); the session environment keeps a
pair and a new window inherits it, and `set-environment -u` removes it while the pane keeps its copy; an exec error carries
every argument (and, the attack added, so does a create that stalls past the 10 s exec bound, whatever the size); a manifest
row holds the name, never the value; a crash dump of main holds a variable present at launch and no heap string, so a key
is never put in `process.env`; the X25519 seal to the device's exchange key (0.074 ms a seal) and a second family of vault
slots (`conformance:credentials` 78 of 78 with it present); tmux's command limit is 16,380 packed bytes on 3.7b and 3.6a.
FELL, and taken: the attack's three. (a) A key's time on an argv is not 11 to 18 ms but as long as the client lives (10 s
when the server stalls, forever in a server the create started): so NO key is ever on an argv (D27). (b) tmux's message
log keeps every command with its `-e` values after `-u` and after the session ends: a key never travels in a command
(D27); today's envPassthrough values in the log are a finding of their own (§17). (c) A deny list for received names
cannot be complete (30 escapes, three of them ran a planted program): an ALLOW shape (D23). REFUSED: the attack's
control-mode create ("send the create over the control client"): it would be a second create path beside the CLI one that
every create gate reads, and this step MEASURED a narrower path, the client's environment under `-N` with the names in
`update-environment` (§0.1 item 10), which carries no command, no argv and no message line, and cannot start a server.
REFUSED: `message-limit 0` on his server in this phase (it changes his live server's behaviour at boot for a leak this
phase does not use; §17). Taken: the generation design rides the one held request (the attack's last line), and no keyed
digest of a value is kept.

**Hub (`research-hub`, `attack-hub`).** STANDS: the folder's own `.gitignore` of `*` leaves the project's status, refs,
stash, index, `info/exclude`, `config` and worktree list equal, and a nested `.git` does not; the folder's files written
from blobs, kept outside the project, put back with no network after `git clean -fdx`; the hub's compare-and-swap (200 of
200 locally, 200 of 200 through two prototype routes, 50 of 50 through a 150 ms relay; the attack's own 100 rounds of eight
pushers); the routes page; the five places a route touches, plus the attack's sixth and seventh; Start composes only the
person's own sealed flag; the clone engine over https from a loopback server with a run-made CA. FELL, and every one
designed out: the delta bomb (a 903-byte push made git build a 256 MiB blob before any check) — no peer ever sends git
objects, a proposal is an OP (D4); `GIT_INDEX_FILE` set on `process.env` leaked into 51 of 124 project reads — the hub uses
no index (`mktree`) and changes no environment (D3); the command's pager config and a clone-supplied `.shared-git` — the
command runs no git at all (D8); the hub accepted any commit, so a take could be stolen or made in his name — the hub
decides the op itself and the member is the device the door verified (D4); member names neither unique nor tied to a
device — member ids are derived from signing keys and labels come from each Mac's own records (D5, D16); JSON escapes and
C1, U+2028, zero-width characters past the raw-text rule — every string is parsed and held to its grammar or to
`visibleTextRefusal`, and the hub serializes the bytes itself (D5, D34); a case clash at a folder stopped every later
materialize and leaked a temp folder each move — keys are lowercase and flat, rules paths are case-folded at every depth,
and the materializer removes its temp folder in a `finally` (D6, D7); `createFolder` wrote through links a clone carried —
lstat at every component and a marker (D2); a dead carrier stuck the folder — a request is re-run by its write id after a
restart (D8); the held pull made every write wait 1.7 to 9.9 s beside two held polls — one held request carries
everything and the polls drop to one while it is held (D14); steady notes starved the second Mac's takes (2 of 10, 0 of
10) — the hub decides each op against the tip, so an unrelated write never refuses a take (D4); the sixth place
(`POCKET_LEVEL_ROUTES` and the stored scope) — the peer routes are their own table granted through the stored scope (D11,
D12); the prototype's `deviceServes` gave pull and push to any scoped device — granted only to a scope that names them,
and the hub is the scope's folder's (D12). REFUSED: carrying pushes as bundles (the investigation's design) and any git on
the second Mac.

**Way back (`research-wayback`, `attack-wayback`).** STANDS: one ask costs the same both ways while the hold is parked;
the nonce memory (4,096, a 60 s window) bounds 34 to 68 signed requests a second, past which a replay is taken but a
person sees nothing; scope holds on the way back through the shipping handler; a refused name at the parent draws spoofed;
the session manager offers End, Remove, Rename on a shared row; write marks lost on reload; `targetOfRootKey` splits a
shared key at the wrong colon. FELL, and taken: a key typed when the hold is away costs one more leg (echonow: 637 against
334 ms at 150 ms a leg) — the member re-issues the hold before it serves the asks (D32), and the delay is stated and
measured (§12); the line plan of "one line per kind inside three" starved a phone behind the same address — no state of an
Orchestrator join holds more lines than the parent's same state (D14), and the parent's own case is a finding (§17); a
batch had no size bound and an answer is a request body under the door's 15 s clock — batches are capped by bytes and the
answer route by 1 MiB, the way-back page by 64 rows (D30, D31); a project watch planned before the folder existed sees
every write — measured and stated, not re-planned (D16); the team reader followed a linked folder component — Tortie reads
its own tree, never the disk (D16); `sessionNameRefusal` passes 16 invisible shapes — `visibleTextRefusal` for every new
string (D34). Taken: stale write asks answer "Nothing was sent" after 1 s (D31); `/v1/answer` outside the session write
path and its ledger (D11); the raise line says the sessions run without permission prompts (D29); `/pair` and every route
but the eight refused before `doorRequestOf` on the way back (D30).

---

## 4. The decisions

### 4.1 The folder and its hub (G6; builders `hub`, `manifest`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **The record.** Migration `021-shared-projects` adds `shared_projects (id TEXT NOT NULL PRIMARY KEY, role TEXT NOT NULL, folder TEXT NOT NULL, name TEXT NOT NULL, join_id TEXT, key_names TEXT, created_at INTEGER NOT NULL, UNIQUE(role, folder))`. `id` = first 32 hex of sha256(`tortie-share-hub-v1\n` + folder) on his Mac (role `hub`, written at Make link) ~~and of (`tortie-share-member-v1\n` + join id) on the second Mac (role `member`, written when its join is stored)~~ **(the member half STRUCK by the second fix round, the round his ruling of 2026-12-03 ordered; the strike is that round's own choice, for these reasons: nothing reads a member row, the sealed joins file is the second Mac's one record of a join, and a manifest write on the join's path would be the one way a stopped list (Phase 357's latch) could refuse a join that works at the parent; the table and its repository keep the `member` role and its id, sha256(`tortie-share-member-v1\n` + join id), which still names the marker of the clone's shared folder (D2), and no caller writes a member row)**; `folder` this Mac's folder byte for byte; `join_id` the sealed join's 16 hex (on a member row, which nothing writes); `key_names` a JSON array of the names he chose (hub). One repository file, `src/main/manifest/shared-projects-repository.ts`, every member through the store's latch and named in `MANIFEST_OPERATIONS`. `MANIFEST_SCHEMA_VERSION` 21, `MANIFEST_MIN_COMPATIBLE_VERSION` STAYS 13 with its paragraph | the entry's table; additive by research 27 §4.3 as 015, 017, 019 and 020 were: an older build never reads it; nothing secret in it (names, never values) | entry G6; brief G6 part 1; columns new |
| D2 | **The folder** is `<project>/.tortie-shared/`, made by Tortie only when absent: every component from the project root down is reached through no link (since the third fix round by `O_NOFOLLOW_ANY` and the pinned window below; a link at any component refuses), the folder made 0755, then `.tortie` written with `O_CREAT\|O_EXCL\|O_NOFOLLOW_ANY` holding the share id; a folder that exists without Tortie's marker for THIS share is refused with one sentence and never written. Inside: `.gitignore` (`*`), `.tortie`, `.alive` (touched every 5 s while Tortie serves it), `me` (this Mac's member id), `names.json` (member id → this Mac's label for it), `bin/shared` (D8, 0755, rewritten from Tortie's own bytes when they differ), `.spool/`, `.v/<version>/…`, and `state` (a link to `.v/<tip>/state`). `rules` is a real folder on HIS Mac (he edits it) and a link to `.v/<accepted version>/rules` on the second Mac (where, since the second fix round, a real folder or a file put at `rules` is taken away at the next materialize, as a `state` one is; never on his Mac). ~~Since the second fix round a folder Tortie takes away is first renamed aside, in the folder it stood in (`.tortie-shared/`, `.spool/` or `.v/`), as `.trash-<16 hex>`, and removed off main's thread~~ (STRUCK by the third fix round: a project process swapped that folder for a link once its removal had begun, and the removal followed it out of the project, 3 of 3 under sandbox-exec). Nothing is ever written outside `.tortie-shared/`. **D2 WHOLE (the third fix round, his ruling of 2026-12-03): while Tortie works, no call that deletes, moves (the take), writes, creates, or reads bytes that can leave the Mac, in the shared folder, can be sent outside it by a link a project process puts in, at the folder itself or at any folder above it, the project's own folder included. ONE module holds it, `src/main/sharing/disk.ts`, the sharing domain's one door to the disk (`gate:sharedfolder` clause 5, §9.6): a PLACE is a folder known by its real path, resolved once in a run and kept by the path it was asked by and by its real path; EVERY OPEN carries `O_NOFOLLOW_ANY` (0x20000000; a link at any component refuses in the kernel's one lookup, measured on node 22.23.1, alone because with `O_NOFOLLOW` open(2) answers `EINVAL`); EVERY CALL BY NAME runs in a PINNED WINDOW: the folder opened `O_DIRECTORY\|O_NOFOLLOW_ANY` and its device and inode read from that descriptor, the working directory moved there and proved to be that very folder (`statSync('.')`, device and inode) before any call, each call ONE name relative to it, the working directory put back in a `finally`, the descriptor held across. HIS RULING (a): A FOLDER TORTIE REMOVES LEAVES THE PROJECT BY ONE RENAME into `<userData>/gmux/sharing/trash/<16 hex>` (0700, under his profile, on the same volume) BEFORE anything inside it is removed, then is emptied off main's thread by absolute paths under the trash alone (one system call in flight, `REAP_BATCH` 128 names a read, each folder's inode checked before it is read, no link entered, no other volume); a file leaves the same way (one rename, which APFS stalls less than an unlink); an empty folder is removed where it stands; what a quit left in the trash is emptied at the trash's first use. ON ANOTHER VOLUME the rename cannot be made (`EXDEV`): the folder is LEFT where it stands, whole and never entered, said once in the log, and not asked again in that run (§17). His rules, a request, a marker and a version's files are read the same way.** | the project's own repository untouched (hub E1, seven snapshots equal); a clone could carry a `.tortie-shared` link or a planted folder (attack F1 to F3); a process confined to the project deleted files outside it through the second fix round's removal (the second reverify) | brief G6 mech 2; hub research; attack; his ruling (a) of 2026-12-03 |
| D3 | **The hub** is a bare repository at `<userData>/gmux/sharing/hubs/<share id>.git` (its parent narrowed to 0700 on every open), made by `git init --bare --template=<an empty folder Tortie makes>`, and touched by `src/main/sharing/hub.ts` alone, through `runGit`, every call beginning `HUB_GIT_ARGS` = `--no-pager -c core.hooksPath=/dev/null -c core.fsmonitor=false -c gc.auto=0 -c maintenance.auto=false -c core.autocrlf=false -c commit.gpgSign=false -c user.name=Tortie -c user.email=tortie@invalid`. Plumbing only: `init`, `hash-object -w --stdin`, `mktree -z`, `commit-tree`, `update-ref <ref> <new> <old>`, `rev-parse --verify`, `ls-tree -r -z -l`, `cat-file --batch`, `diff-tree -r -z --no-renames`, `merge-base --is-ancestor`. NEVER `fetch`, `clone`, `push`, `bundle`, `index-pack`, `unpack-objects`, `receive-pack`, `upload-pack`, `checkout`, `add`, `commit` or `gc`; no index file; no environment variable set or changed | no pack from a peer means no delta bomb; no index means no `GIT_INDEX_FILE` leak; the hook path and fsmonitor overrides mean neither a global nor a repository setting runs a program (`update-ref` runs `reference-transaction`) | attack (bomb2, indexleak, packhook, c0); hub research A1 |
| D4 | **A proposal is an OP, never git objects.** The closed set: `take {key, stage}`, `stage {key, stage}`, `free {key}`, `note {to, text}`, `done {note}`, `setup {step, percent}`. A device's op arrives by `propose` (D11); his Mac's own by its spool (D8). The hub's ONE queue per hub decides each op against the TIP, by the holder rule: a file is created only when absent, and changed or deleted only by its `member` (the owner's member may also `free` any claim and `done` any note, so the take of a Mac he removed can be cleared); the member is the DEVICE the door verified (`memberIdOf(device.signingKey)`) or his Mac's (`memberIdOf(identity.signPublic)`), never a field of the op. The hub composes the file (D5), the tree (`mktree`) and the commit (`commit-tree -p <tip>`), then `update-ref refs/heads/main <new> <tip>` as the second guard. A take of a held key answers `refused held` with the holder and since; two takes of one key: exactly one `done`. A re-sent op with the same write id answers its first answer with no second commit (a ledger of 120 s per member) | the hub holds the takes; a take can no longer be stolen or made in his name; an unrelated write never refuses a take, so a slow Mac is not starved | attack D1 to D3, starve; hub E5, M5 |
| D5 | **The state half's contract** (`src/main/sharing/state-files.ts`, read by the hub, the materializer and the team reader, and written down here for the command): `state/claims/<key>.json` `{"key","member","since","stage"}`; `state/notes/<to>/<since>-<from>-<4 hex>.json` `{"member","since","text","to"}`; `state/members/<member>.json` `{"member","setup":{"percent","step"}\|null,"since"}`; `state/project.json` `{"branch","member","name","remote"}` (his Mac's alone). `key` `^[a-z0-9][a-z0-9._-]{0,63}$` (lowercase and flat, so no two keys clash by case); the release lock is the claim `release`; `stage` `^[a-z][a-z0-9-]{0,31}$`; `step` one of `folder`, `code`, `keys`, `ready`; `percent` 0 to 100 or null; `text` at most 4,096 UTF-16 units held to `visibleTextRefusal` with lines allowed; `remote` an https URL `normalizeCloneUrl` answers with no credential; member ids 12 lowercase hex = sha256(`tortie-share-member-v1\n` + signing key). Every `since` is the hub's clock at the op. Canonical bytes: keys sorted, compact, one trailing newline. Read strictly: a file that does not parse is dropped WHOLE and named with a reason word. At most 1,024 state files, each at most 16,384 bytes, at most 4 MiB in all; an op past them answers `refused limit` | one contract between Tortie and the command (brief G7 mech 4); every string parsed, never scanned raw | brief G7 mech 4; attack names, E |
| D6 | **The rules half** on HIS Mac: his `rules/` folder is the source, snapshotted into the hub as ONE commit when it differs from the hub's, after it held still for 2 s (polled every 2 s; walked with `lstat`). A version is ALL OR NOTHING: no link, no `.git`, at most 256 files, each at most 262,144 bytes, at most 4 MiB, every component `[A-Za-z0-9._-]{1,128}` and none starting `.`, no two paths equal when case-folded at any depth, every file UTF-8 text with no character `visibleTextRefusal` refuses (tab, LF and CR allowed). One file that fails and no new version is made: the share sheet's and Settings' Shared folder line names the file and the reason, and the last version stays. A version's id is sha256 over `sha256-shared-rules-v1\n` + one line per file `<path>\0<size>\0<sha256>`, sorted by path. A device's op can never name a rules path | a rule is code the second person's agents run, so it must read in a diff as it runs (a bidi override hides code); a half version could break a script | brief G6 mech 1; research 147 §9.8; attack names |
| D7 | **Materializing**, on both Macs, from one tree (his Mac: the hub's tip; the second Mac: its cache, D9): the files written into `.v/<version>.tmp-<8 hex>/` with `O_CREAT\|O_EXCL\|O_NOFOLLOW` (files 0644, folders 0755), renamed to `.v/<version>/`, then `state` (and on the second Mac `rules`, from the ACCEPTED version only, D21) swapped by renaming a fresh link over it (a `state`, and on the second Mac a `rules`, that is not a link taken away first: the first fix round's for `state`, the second's for the member's `rules`); the previous version kept, older ones removed (since the second fix round at most 64 a move; since the third fix round each renamed INTO THE TRASH at once, D2, and emptied off main's thread, one system call in flight); the temp folder removed in a `finally`; a failed write leaves the old version linked and logs one word. A folder deleted underneath (`git clean -fdx`, `git stash --all`) is written again at the next move or start | sessions read a whole version, never half; a stuck materialize cannot grow the disk | hub U1 (28 ms middle), U2 (51 ms); attack casefill |
| D8 | **The local turn and the command.** `bin/shared` is POSIX sh, Tortie's own bytes (a constant in `src/main/sharing/command.ts`), no git, no network, no Tortie key: `status` and `wait [<seconds>]` read files only and work with no Tortie; `take <key> [<stage>]`, `stage <key> <stage>`, `free <key>`, `note <to> <text>` and `done <note>` write `.spool/<epoch ms>-<pid>-<8 hex>.req` (a temp then a rename) and wait at most 15 s for its `.ans`, printing it: exit 0 done, 1 refused, 2 not answered (`.alive` older than 15 s answers at once that Tortie is not running on this Mac). Withdrawal renames `.req` to `.gone`; a lost race means Tortie took it, so it waits for the answer. Tortie polls `.spool/` every 200 ms per Orchestrator folder (never a watcher stream), claims a request by renaming `.req` to `.taken` (`lstat` first, a link or a file over 4,096 bytes refused), parses it with ONE grammar, and runs ONE request at a time per folder, in name order: that is the local turn. The write id is the first 32 hex of sha256 of the request's name, so a `.taken` with no `.ans` found at a start is run again and the hub's ledger answers it once (since the third fix round at most `SPOOL_WAITING_MAX`, 64, of them, oldest name first; the rest are left to the sweep, because a start's honest count is at most one; an honest request asked while they run waits behind them, 396 ms at a 2 ms run and 28.9 s at a propose's 450 ms through Funnel, past the command's 15 s wait, as 64 waiting requests already make it in steady state: the third reverify's measure, stated, not fixed, by his ruling of 2026-12-04, §17). More than 64 waiting requests answer `refused busy`; `.taken`, `.ans` and `.gone` older than 60 s are swept (since the fix round at most 64 refusals a read; since the second fix round at most 64 entries taken away and 1,024 read a sweep, going on where the last stopped, a sweep that stopped at a cap running again at the next read, and what it takes away unlinked off main's thread; since the third fix round what it takes away is RENAMED INTO THE TRASH, D2, in the read's one window, and a sweep also stops once it has held main `SPOOL_SWEEP_BUDGET_MS`, 10 ms, going on at the next read) | several agents on one Mac commit in order, through one queue (hub E5); a dead carrier no longer sticks the folder (attack G); Tortie never runs the command, the agent does | entry G6 ("a local turn … designed in the spec"); brief G6 mech 6 corrected (entryCorrections) |
| D9 | **Sync has no timer of its own.** The second Mac's held request (D32) answers within 12 s at most, always carrying the hub's tip, and at once when it moved: the hold is the timer and "pull now" at once. A tip that differs from the member's cache starts a `pull` of the changed paths (`diff-tree` since the member's tip) or the whole tree (when that tip is not an ancestor of the hub's within 1,000 commits), paged; the pages land in the member's cache (`<userData>/gmux/sharing/folders/<join id>/`, the tree as files plus its tip), then materialize (D7). His Mac materializes on every hub commit. A Mac that missed 50 commits catches up in one pull. A `pull`'s `since` is used only when it is exactly 40 lowercase hex naming a commit the hub holds (`rev-parse --verify <since>^{commit}` after the check), and its `after` only when it is a path D5 or D6 accepts; anything else answers the whole tree from the first page, so no peer string reaches a git argument unchecked (attack-hub) | one held request instead of a poll; a cache in Tortie's data puts the folder back with no network | brief G6 part 5, mech 4; hub E4 (50 behind: one pull, 448 ms) |
| D10 | **The routes' limits, from Phase 376's measure**: a pull page holds at most 1,000,000 bytes of file text (under 2 MiB as JSON with every escape); a propose body at most 4,096 bytes; an answer body at most 1,048,576 bytes (inside the door's 15 s request clock at 0.6 Mbit/s or faster, stated); a hold answers within `PEER_HOLD_MS` 12,000 (under the door's 15 s answer bound); a hold answer's asks at most 1,500,000 bytes, the rest waiting for the next; the nonce memory's 34 to 68 signed requests a second per device is stated, not raised | research 148 §6 and §13.3: no answer over 2 MiB, 4 lines a source, the nonce bound | research 148 §13.3 |

### 4.2 The four routes on the door (G6, G10; builders `door`, `host`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D11 | **A table of its own.** `POCKET_PEER_ROUTES` in `src/main/pocket/door/table.ts`: `hold` `GET /v1/hold`, `pull` `GET /v1/pull`, `propose` `POST /v1/propose`, `answer` `POST /v1/answer` (never `push`, which names Apple's push in this tree and is one of `conformance:pocket` N1's words); each signed and alive outside any window; their ids (`PocketPeerRouteId`) are NOT in `POCKET_ROUTE_IDS`, `POCKET_ROUTES`, the route ledger, an allowed set, a proposal or a confirm line, so no phone's Allow, Phone page, served set or frozen set moves and `gate:onlyadd` needs no freeze. The door process forwards a peer route only while main's posted `peer` set (start and update messages) names it, which main posts non-empty only while a held device or an open invite has a scope naming them; a POST peer route is never answered 404 after it was forwarded (cut, as a write). Main hands a peer request to `createPeerHandler` (`src/main/pocket/peer-server.ts`) and every other request to the shipping `createPocketHandler`, by ONE dispatch on the route id in the host; `server.ts` does not change. `propose` and `answer` never reach `writes.ts` (its write list stays eight) | a route added to the phone's table is proposed to every person and served to every phone once allowed (§0.1 item 4); the session write path's claim and ledger would answer the second Mac's own keys busy (attack) | entry G6 part 4 corrected; attack (sixth and seventh places) |
| D12 | **The scope of an Orchestrator join keeps its five keys.** Its stored `routes` = the level's list ∪ `POCKET_ORCHESTRATOR_ROUTES` (`answer`, `hold`, `propose`, `pull`), sorted (14 at Read and write, inside the 16). `isOrchestratorScope(scope)` is all four present; `peerRoutesForDevice(scope)` = those four ∩ the stored routes for a scope, none for a phone; `servedForDevice` answers every route it answers today exactly as today. `raisedScopeOf` and `loweredScopeOf` KEEP the stored peer routes, so a raise or a lowering never ends Orchestrator, and `isPocketSubtraction`'s shape (b) composes through `loweredScopeOf` as before. A scope still reads in 0.119.0 whole, hashes the same, and is served Read alone there (its peer ids unknown, never served): a downgrade is never wider | a new scope key is dropped whole by 0.119.0's reader (attack routes.mts), which would turn a downgrade into a lost device and an Allow | 378 D2; attack routes.mts |
| D13 | **The Orchestrator invite.** `PocketInvites.draft(folder, name, flavor = 'sessions')`; an Orchestrator invite's `routes` = the read list ∪ the four; its share line (378 D3's form) `Lets the first Mac that opens your link before <Ddd HH:MM> read your Claude Code sessions of <name> (<folder>) and use its shared folder.`; a joined Orchestrator device's line `Allows "<label>", key <fp>, to read the Claude Code sessions in <folder> and use its shared folder` (and `to read and write to …` raised). A Sessions invite, line and device read and hash byte for byte as at the parent (row P3, and 377's fixture hash `ad177978…`). `fulfil()` is unchanged: it compares the routes whole. Make link also makes the hub, the folder and the hub row (D1 to D3), after the record and the store write, and refuses Orchestrator with one sentence when the project has no remote `normalizeCloneUrl` reads as https | his press is the consent for the folder too, read and hashed; the second Mac clones from that remote | research 148 §3.1; brief G6 part 6, G8 mech 1 |
| D14 | **Lines, never more than the parent's.** Every join to one door still never passes `SHARE_LINES_MAX` (3). An Orchestrator join holds ONE hold at a time; while it is held the join's held screen polls are at most `SHARE_POLLS_MAX − 1` (1), a second open pane read unheld once a second; its list is read only when the hold says its revision moved, never every 3 s. Idle with one pane open it holds 2 lines (the parent's Sessions join: 2); typing, 3 (the parent: 3); with two panes, 3 (the parent: 3); with no pane, 1 (the parent: 1). A Sessions join is unchanged (row P3's counts). **HIS RULING (b), the third fix round (2026-12-03): A HELD REQUEST REUSES ITS CONNECTION.** The client's hold goes on the line the last request answered on (its agent takes the line freed last, `lifo`, once a hold has been asked), and a line is opened only when none waits to be reused; 378.3's `retireLine` still closes a line that finished. The way back's QUIET answers (a screen read his pane holds that ends with nothing changed) wait for the next hold answer and go up FIRST on the line it freed, before the hold is asked again, or after `WAYBACK_QUIET_WAIT_MS` (3 s) when no hold answer comes first; anything else goes up at once (D32). So D14's counts hold AT EVERY MOMENT as the door counts lines, a line counted until the door closes it (its client's half-close passed on and the door's side held, as Funnel holds it): with his way-back pane open and idle, 1 (the second reverify read 2 for about 4.5 s of every hold cycle through Funnel), and with one pane on the second Mac, 2 (rows L0 to L4; §As built's third fix round) | a phone behind the same public address keeps every line the parent left it (attack lines.mts: the idle hold beside a list poll took the phone's typing from 34 of 34 to 0 of 42) | attack lines.mts, wayback v4 |

### 4.3 The team in the list (G7; builders `team`, `contract`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D15 | **The other Mac's sessions belong to this Mac's project.** Each is a `share:<16 hex>:<id>` session (on the second Mac, his sessions through Phase 378's listing; on his Mac, the second Mac's through the way back, D31) carrying `machine.shared.team` = this Mac's folder of the project. ONE rule, `sessionInProject(session, target)` (`src/shared/team.ts`): the pair as today, OR a local target whose path equals `machine.shared.team`. It decides which project LISTS a session: the dock and the strip (`app/surfaces.ts:69`), the tab's dot and badge (`app/project-tabs-data.ts:71`), the active session and attention counts (`state/sessions-slice.ts:1067`, `:1757`, `:1792`), the layout (`state/layout.ts:427`) and focus (`app/session-focus.ts:187`, finding the local project by the team folder). It decides nothing about where a verb goes: every verb still asks `isSharedSessionId` and the session's own machine, and `CreateSessionModal`'s name counter keeps the pair. An Orchestrator join has no tab of its own | one tab per project on each Mac, as the mocks draw; a verb can never be aimed at this Mac by mistake | brief G7 part 1; mocks o5, o6, o8 |
| D16 | **The team state** is read by main from the tree it last materialized (it is the folder's only writer), never from a filesystem watch or the disk, parsed by D5's reader, and pushed as `sharing:team` per Orchestrator folder: the members (each label from THIS Mac's own records: a joined device's stored label on his Mac, the join's From on the second Mac; never a file), the claims (key, stage, member, since), the release (the `release` claim or none), the other Mac's setup line (his Mac only), `answering`, `asOf`, and the files dropped (path and reason word). The project's own watch is NOT re-planned when the folder is made: until the next launch plans it, each hub move reaches it as one debounced refresh (measured by the probe, §11 arm WR) | a watch planned before the folder existed sees its writes (attack watch.mts) and a linked component would lead a disk reader outside the folder (attack reader.mts); a hand edit inside the folder is not a take | brief G7 part 2 corrected (entryCorrections); attack |
| D17 | **What the dock draws** (`TeamSection.tsx`, inside `SessionDock.tsx`, for a local project with a team): a section headed by the other Mac's label and its count, its sessions as rows (dots hollow while it does not answer); `Phases` and its count, a row per claim `<key> <stage>` with `MachineBadge` (the quiet `you` form for this Mac's own); the release row `No train`, or `Train <stage>` with its holder's badge, and `, as of HH:MM` added while the other Mac does not answer; on his Mac, during the second Mac's setup, the row `Setting up · <step words> <percent>%`; and `<n> files not read` with the paths and reasons on hover. Nothing in the section writes to the folder. On the second Mac, over a local session's pane in an Orchestrator project: the strip `<his Mac> is not answering. Takes and notes wait.` while the hold has failed twice in a row or none answered for 30 s | the brief's screens o3, o5, o6, e1; no gesture writes from the list | brief G7 mech 1 to 3 |

### 4.4 The second Mac sets itself up (G8; builder `setup`, with `client`, `surfaces`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D18 | **The join sheet for an Orchestrator link.** The link grammar (378 D18) gains ONE optional key, `m`, exactly `o`, after `n` and before `e`; absent means Sessions, and a Sessions link's keys and their order do not move (row P3). The sheet's rows: `Project`, `From`, `You get` `Sessions and its folder`, `You give` `Your sessions, to read`, `Into` `~/<name>` — the clone's folder: `~/<name>`, else the first free `~/<name>-<n>`, else an existing `~/<name>` already cloned from the share's remote (adopted); `<name>` the link's `n` held to the clone engine's name rule. Join stays never the default (378 D23). A 0.119.0 Mac refuses an `m` link as not a Tortie link (stated). **The second Mac acts as an Orchestrator join only when the link said `m=o` AND its first `hold` is served**: a `hold` refused 404 leaves a Sessions join (the joining sheet says `Joined for sessions only.`), and a join whose link had no `m` never asks a `hold` and never starts its way-back door whatever its scope holds, so a door cannot widen what the second person consented to. **Moved by Phase 379.2 (build/p3792/SPEC.md D6 to D9):** Into is the setup's own folder rule read before Join, when the share's remote is not known: the folder the code goes in unless the setup adopts, and, when `~/<name>` already holds a git repository of its own, that folder first, `~/<name> or ~/<name>-<n>`; a name the home refuses names no Into. The re-join after Leave that this adopted wrongly is cured by Phase 379.6 (build/p3796/SPEC.md D3, D4, D7) | the second person consents to the way back before anything is sent (THE CAP); the code's folder is named before Join | research 148 Q4 (his yes); brief §10 |
| D19 | **The setup** (`src/main/sharing/setup.ts`), once the join is stored, keeps six rows in the join record (so they survive a relaunch): `Joined <his Mac>` (done at the join, its time); `Shared folder` (the first pull, D9: running, then `rules <n> · <m> phases held`); `<remote host>` (`preflightClone` of `state/project.json`'s remote, https only: `can read`, or the engine's own sentence); `Code` (`CloneEngine` into D18's folder, its progress as `cloning · <p>%` with a bar and `<x> of <y> MB, into <folder>`, then `<folder>`; an adopted clone is done at once; an interrupted clone leaves nothing, the engine's temp sibling, and starts again); `Keys` (`waiting for <his Mac>`, then `<n> from <his Mac>, sealed`); and Claude Code (its installed version from the agent scan, `not installed` otherwise). Hide closes the sheet and the setup goes on; Settings, Shared Projects reopens it (the join's row draws `Set up` until Start, then `Open`, which opens the clone's project tab). The Claude Code row NEVER reads a sign-in: no keychain is asked on this path. Tortie installs no tool. **Moved by Phase 379.2 (build/p3792/SPEC.md D1 to D5):** Open opens the clone's project in the main window, the orchestrator in front while it is listed, by Start's own `sharing:started`, and brings that window forward; the project alone once the session is gone; main's own sentence when the folder is gone | each row checked against the disk and git at three moments (the brief's proof); reading sign-in presence runs `security` against the login keychain and copies credentials (logins/ipc.ts) | brief G8 parts 1 to 4; entry G8 |
| D20 | **Start.** Enabled when Joined, Shared folder, the remote, Code and Claude Code are done (Keys may still wait). Refused with one sentence and `Open Launch defaults` when Claude Code's `--dangerously-skip-permissions` is not one of the person's SEALED launch defaults (`DangerState.defaults`, `settings/store.ts:244`). Otherwise ONE press: the pending rules version recorded (`shared-rules:<join id>`, algorithm `sha256-shared-rules-v1`, lines the version's file list), the key name set when keys arrived (`shared-keys:<join id>`, `sha256-shared-keys-v1`, lines the names), the rules materialized, and one Claude Code session named `orchestrator` created in the clone's folder through the shipping create, with the person's own launch defaults, launched by bare name. Review shows each rules file whole and the key names; Later closes; the line is `Starts without permission prompts.` (Tortie cannot know how his orchestrator starts, so the brief's "as <his> orchestrator starts" is not drawn). **Moved by Phase 379.1 (build/p3791/SPEC.md D1 to D7):** Start is never refused for the Skip default and the session gets the person's own launch defaults; the line is main's, drawn only when what Start's session would run with holds `--dangerously-skip-permissions` (the launch defaults, or since its fix round a confirmed agents.json row), and the press names the line it showed, asked for again right before the create, so main starts nothing the sheet did not describe | the one choice on the second Mac that can do damage is the person's own sealed setting, read on their Mac; refusal 8 (each version by its hash) | brief G8 parts 5, 6, mech 3, 4; hub start.mts |
| D21 | **A changed rule and new keys.** A pulled rules version that differs from the accepted one leaves the old copy materialized and raises the notice `<his Mac> changed a rule.` with `Review`, which opens the rule sheet: each changed file's path and its difference in Tortie's own diff view, `Not now` and `Accept`. Accept records the new version (the record's lines the changed paths) and materializes it; a one-byte change asks again. A release whose name set is not the accepted one raises `<his Mac> sent <n> new keys.` with `Review` (the names) and Accept; until then the vault keeps the release and no session gets a name not accepted. The same names with new values apply with no ask | a rule is code the second person's sessions run; a name decides what an agent loads (attack design change 2) | brief G8 mech 5, mock o7; attack-keys |
| D22 | **Tortie runs nothing from the folder.** No file under `.tortie-shared/` is executed, sourced, loaded or `require`d by any Tortie process; the setup list a rules folder may hold is the session's own to check | refusal 1, refusal 8 | brief G8 mech 6; CLAUDE.md |

### 4.5 Send keys (G9; builders `keys`, `host`, `surfaces`, `team`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D23 | **Names.** Chosen once per Orchestrator project on his Mac (Settings, Shared Projects, the project's `Builder keys`, `Choose…`, the shell-variable picker in a `builder` scope listing the NAMES his login shell exports), kept in the hub row's `key_names`. A name is offered and received only when `envPassthroughRefusal` answers null AND `receivedKeyNameRefusal` (`src/shared/received-keys.ts`) does: `^[A-Z][A-Z0-9_]{0,63}$`, ending `_API_KEY`, `_TOKEN`, `_SECRET` or `_KEY`, holding none of `_FILE`, `_PATH`, `_DIR`, `_HOME`, `_CONFIG`, `_OPTS`, `_OPTIONS`, `_URL`, `_COMMAND`, `_HELPER`, and not one of Claude Code's own sign-in variables (`ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN`). The second Mac holds a received name to the same two rules, and one name that fails refuses the release WHOLE | a deny list let `PERL5LIB`, `RUBYLIB`, `MAKEFILES` run planted code (attack X2); a sign-in is only that person's (brief §9.9 table) | attack-keys X2; brief G9 part 1; sign-in names new (§16 Q2) |
| D24 | **Values**, read at HIS press on Send keys through `loginShellEnvFor(names)` and checked: printable ASCII `0x21` to `0x7E` with no `"`, `'`, `` ` ``, `\`, no leading `/`, `~` or `.`, at most 4,096 bytes each, 8,192 in all, 16 keys; a value that fails is not sent and is counted in the sentence. Sealed AT ONCE to the device's exchange key: ephemeral X25519, HKDF-SHA256 under `SHARE_KEYS_INFO` = `tortie-share-keys-v1` (declared once, in `door-crypto.ts`, beside the four pairing infos), AES-256-GCM, additional data `tortie-share-keys-seal-v1\n<dx>\n<device id>\n<generation>`. Only the sealed blob is kept on his Mac (`<userData>/gmux/sharing/released/<device id>.json`, `safeStorage`-sealed again, 0600 in 0700, with its generation, one above the last); the plaintext is never written, logged, digested or put in `process.env` | only ciphertext at rest and on the wire; a heap value is not in a crash dump, a launch variable is (research-keys B) | research-keys seal; attack-keys (no salted digest) |
| D25 | **The hand-over** rides the one held request: a device's hold answer carries `keys: { gen, sealed }` when its released generation is above the hold's `keys`; nothing else carries it; a hold carries only the release of the device it was verified for; Remove deletes the release on his Mac. The hand-over is composed in `src/main/sharing/keys.ts`, outside `src/main/pocket/`, which reaches it only as sealed bytes through the `PocketPeerPort` (D11) | the door's code may not name the sealed store (`assert-import-boundaries.mjs:290-292`); no second held line (attack-keys) | entry G9; brief G9 mech 2 to 4 |
| D26 | **The second family of slots.** `src/main/credentials/builder-keys.ts`: `builderKeyStore(dir, seal)` over `sealedVault(dir, seal, NO_LEGACY)`, slot `keys-<16 hex join id>` (no provider dot, so `isSlotName` answers false and every vendor door refuses it), writes through `safeSwap(vaultTarget(…))`, a record `{ v: 1, gen, names, values }` parsed whole or refused, read and forgotten by the same module, no log line; `builderKeyStoreForApp()` named outside `src/main/credentials/` only by `src/main/sharing/`. The second Mac opens the blob with its join's exchange private key, refuses a generation not above the one it holds, holds the names to D23, and keeps the record. Leave forgets it | a second store over the one backend, as `apns-key.ts` is (research-keys family-drive: the gate 78 of 78 with it) | research-keys; brief G9 part 2 |
| D27 | **Into a session, never an argv.** At create and at restore (Restart goes through create), for a Claude Code session whose folder is an Orchestrator clone folder or inside it, with the name set accepted (D21): `builderKeysEnvFor` (`src/main/sharing/keys-env.ts`) answers the accepted keys MINUS every name the pane's own `-e` set holds (the person's own wins, and tmux would let `-e` win anyway, measured). `createSession` takes them as `secretEnv` and hands them to tmux as the CLIENT's ENVIRONMENT (`ExecTmuxOptions.env`, refused for a remote context before anything is composed) under `-N` (`ExecTmuxOptions.noStart`, composed by `tmuxCommand`), each name appended to the server's `update-environment` only when `show-options -gv update-environment`, read just before that create, does not list it (names only; nothing in the parent sets the option, and the names stay listed for the server's life, stated); never `-e`, never an element of `args`. After the spawn, `set-environment -t <$id> -u <NAME>` for each and a check that each was present first: a key that did not reach the session (tmux's 16 KiB message cap) fails the keyed create's check with one sentence. Nothing in the create's error, log or record can hold a value, because no value is in an argument. A keyed create when no server runs answers tmux's `no server running` as one sentence and starts nothing (measured), and the next one, once the supervisor has the server up, goes on | §0.1 item 10, measured on both tmuxes; attack-keys a, b; the attack's control-mode create refused (§3) | entry G9 corrected (entryCorrections) |
| D28 | **The notice and the sentences.** An Orchestrator Mac's join notice `<label> joined <name>.` carries two actions, `Send keys` and `Remove` (`Toast.actions`, beside today's one `action`, which stays); after Send keys, `Sent <n> keys to <label>. Remove cannot take them back.` (and `<k> could not be sent.` when some failed D24); Settings' Mac row has `Send keys`, and the `Shared with` row's menu `Send Keys`; a Remove of a Mac that was sent keys says `<label> keeps the keys it was sent.` After the first send the Mac row's button reads `Send again`: a press reads the values again and seals a new generation; Tortie does not watch his shell for a replaced key (stated, §16 Q13). Since the third fix round a Send keys press that sealed a generation, from any surface (the notice, Settings' Mac row, the `Shared with` menu), pushes the sharing status to every window, so a Settings page already open draws the Remove line at once (rows I6, O11) | the brief's one press, and the entry's sentence that Remove cannot take a key back | brief G9 parts 5, mech 6; entry |

### 4.6 The way back (G10; builders `wayback`, `sync`, `host`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D29 | **The second person's grant.** The join sheet's `You give` row is the consent to Read from the join. The second Mac keeps ONE row for his Mac per Orchestrator join, in the sealed join record: level `read` at the join; `read-write` only by the second person's confirmation over the line `Lets <his Mac> type into your Claude Code sessions of <name>. They start without permission prompts.` (Settings, Shared Projects, the join's `You give`), lowered with no press. Its scope `{ project: <clone folder>, level, agent: 'claude', routes: <the level's list>, invite: <first 32 hex of sha256('tortie-share-peer-v1\n' + join id)> }`. **Moved by Phase 379.1 (build/p3791/SPEC.md D8):** the line is `Lets <his Mac> type into your Claude Code sessions of <name>, and do anything they can.`, true with prompts on or off | research 148 Q4 (his yes); a write to an agent with prompts off can run any command (attack-wayback) | brief G10 parts 3, mech 6 |
| D30 | **The way-back door** (`src/main/sharing/wayback-door.ts`, the second Mac): the SHIPPING `createPocketHandler`, `createDeviceRoutes` and `createPocketWriteHandler`, over a `PocketRequestVerifier` whose ONE row is his Mac (`signingKey` his door's `dk`, `exchangeKey` his `dx`, the join's own keys as the identity, so the binding's salt reads the second Mac's exchange key first: the reverse of the forward binding), this Mac's own facts (`withoutSharedFacts`), this Mac's own writes through `scopedPocketWrites`, `pairingWindowOpen` false and `present` null. Its requests come only from hold answers: an ask whose route is not one of `session`, `screen`, `scrollback`, `keys`, `paste`, `say`, `choose` is dropped before `doorRequestOf` bounds it (channel the row's id); reads run as they arrive, writes one at a time in order; answers go up in `answer` (D11), batched by bytes under the cap, one POST in flight. The row's sessions list is pushed in an answer when its drawn fingerprint moves (asked on this Mac's session changes, at most once a second) and once per hold loop start. The second Mac's own door, if it has one, is untouched; `wrote` (378 D40) marks `<his Mac> wrote HH:MM` in the second Mac's header | the door's own composers and Phase 377's limits held on the second Mac by the same code (brief G10 part 1); `/pair` and the rest refused before the handler (attack) | brief G10 mech 2 to 4; research-wayback |
| D31 | **His side** (`src/main/sharing/wayback-client.ts`): one client per Orchestrator device with `ShareClient`'s eight members (the sessions from the pushed list; `session`, `screen`, `scrollback` (at most 64 rows), `keys`, `paste`, `say`, `choose` as asks). Every ask is a whole request his main signs through the host's `signWayback(device, method, target, body)` (the door's identity key never leaves `src/main/pocket/`) under the reverse binding; queued per device; a write not handed to a hold within 1 s answers `<Mac> is not answering. Nothing was sent.`; an answer not back in 15 s answers as 378's client does. Its sessions are `share:<16 hex of the device>:<id>` with `machine.shared.team` = the device scope's folder, label the device's stored label; `sharedTargetOf` answers this client for them, so Phase 378's pane, strips and writes draw them unchanged. Every name it passes on is held to `visibleTextRefusal` (D34) | a key never lands 11 s late (attack stalekeys); one pane for both directions | brief G10 mech 5; attack-wayback |
| D32 | **The hold's timing.** A device's hold is answered at once (after a 20 ms gather) when an ask is queued for it, when the hub's tip, its keys generation or its list revision differ from its query, or on closing; otherwise at 12 s. The member re-issues the hold as its FIRST act on every answer that carries an ask, before serving the asks; an answer that carries none (the third fix round, his ruling (b)) first lets the join's quiet answers go up on the line it freed (`rideHold`, awaited) and follows the list, then asks again, on that same line (D14). The way-back key echo is the forward echo plus up to one leg when the hold is away. **RESTATED BY THE FIX ROUND with lens C's numbers through Funnel (n = 50): the way-back key to its changed screen 252 ms middle, 383 ms p90, 496 ms worst (best 157 ms), against the forward echo on the same join's 139.5, 243 and 404 ms: about one round trip more at the middle, because the changed screen's answer waits for the keys answer's POST (one POST in flight, row W8). A second lane for read answers was NOT built: with a forward pane open the join already holds three lines (the hold, its held poll, the POST), so a second POST would wait for a line and then dial a new one, slower than today, or take the line a phone behind the same address keeps (D14)**. **MEASURED BY THE THIRD REVERIFY, STATED BY HIS RULING OF 2026-12-04 ("Land with limits stated"): a quiet answer waiting for the next hold answer also holds back the next read, so a change the second Mac's agent makes ON ITS OWN in that wait reaches his way-back pane late: through real Funnel, nothing typed and the far session redrawn at random 3 to 11 s gaps, 416 ms middle, 2,279 ms p90, 2,355 ms worst, 3 of 16 changes over 1.5 s, against 685 ms worst on the forward pane. Sending such a change at once would take a second line for that moment, which his ruling (b) avoided (§17)** | the echonow finding, at one leg instead of two | attack-wayback echonow; lens C |
| D33 | **No listener on the second Mac and no Tailscale there.** The way back rides the second Mac's own client lines; nothing under `src/main/sharing/` calls `listen(`, `createServer(` or `startPocketDoor(`. The proof compares the joiner profile's listening sockets with the parent's: the hook route on 127.0.0.1 (`src/main/activity/hooks.ts:248`) at both, and nothing else | the entry's "No listener opens on the second Mac", corrected for the hook route the parent already holds | brief G10 mech 3; entry corrected |

### 4.7 Names from another Mac (the security review; builder `contract`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D34 | **`visibleTextRefusal`** (`src/shared/visible-text.ts`) refuses C0 controls (tab, LF and CR only where a field allows lines), DEL, C1, U+061C, U+200E, U+200F, U+202A–U+202E, U+2066–U+2069, U+2028, U+2029, every Unicode Cf and Cs code point, U+034F, U+115F, U+1160, U+17B4, U+17B5, U+180B–U+180F, U+3164, U+FE00–U+FE0F, U+FFA0, U+E0100–U+E01EF, and a string with no drawn character. Every NEW string this phase takes from another Mac is held to it before it is stored or drawn: the way-back list's group label and session names and a session page's name (each name first trimmed, cut to 120 UTF-16 units at a whole character and trimmed again, in 378.1's `sharedNameOf` order; a refused session name draws `A session`, 378.1's word, and a refused label keeps the last good one), the hub's text fields, every rules file, and a received key name. A homoglyph passes (stated) | 16 invisible shapes pass `sessionNameRefusal` (attack names.mts) | attack-wayback; review |
| D35 | **Phase 378.1 owns the review's finding on Phase 378's own surfaces** (`sessions.ts:375-377`, `client.ts:803`, `:821`): this phase edits none of those lines. The way back reads names through its own client (D31), so it needs no line of 378.1's; the forward team listing on the second Mac reads Phase 378's merge and gains 378.1's rule when 378.1 lands. 378.1 lands before this phase (its entry: before any Sessions release; this phase releases after). At landing, with 378.1 on main, the way-back client's names go through 378.1's `sharedNameOf` and then `visibleTextRefusal`, replacing this phase's own cut in one named line (§13.4) | two phases on one line would collide at landing | `f298a887`; §16 Q1 |

### 4.8 The carried items (builders `contract`, `host`, `wiring`, `team`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D36 | **The session manager.** `sessionActionGates` answers every lifecycle verb false for a shared session id (`isSharedSessionId`) by an early return before its composition, the line `canEnd: live,` untouched (ablation:p293's anchor); the manager's rows for a shared session offer none of End, Remove, Rename, Restart or Restore | main refuses each with `SESSION_NOT_FOUND` (378 §As built) | 378's stated list |
| D37 | **Write marks survive a reload.** `sharing:writeMarks` answers the host's marks (in memory), read at hydration beside `sharing:status`; the marks still end when Tortie quits (378 Q4) | a reload lost every mark until the next write | 378's stated list |
| D38 | **`targetOfRootKey`** reads `machine:share:<16 lowercase hex>:<path>` as machine `share:<16 hex>`, path `<path>`; every other key as today; `rootKeyOf` then round trips a shared target | it split at the first colon of `share:` | 378's stated list |

### 4.9 What stays narrow, stated

One hub per folder; only his Mac changes rules; only Claude Code sessions are shared and only Claude Code sessions get keys;
a take is one of six ops; nothing runs from the folder; no tool is installed; no project file is moved; the code comes
from the project's remote over https; no third Mac is drawn or counted (an invite still takes one Mac; a second
Orchestrator Mac of the same folder shares the hub and is a member like the first, untested beyond the hostile client).
Takes and notes wait while his Mac sleeps (the command answers "not answering" after 15 s; no queue sends later). A key
sent cannot be taken back. A downgrade of his Mac to 0.119.0 serves an Orchestrator Mac Read alone and its takes wait.

---

## 5. The design, file by file

### 5.1 `contract` (FIRST, exactly §7.1)

`src/shared/ipc/sharing.ts`, `src/shared/shared-projects.ts`, `src/shared/types.ts` (`SessionMachine.shared.team?`),
new `src/shared/team.ts`, `src/shared/visible-text.ts`, `src/shared/received-keys.ts`; `src/shared/workspace-target.ts`
(D38); `src/shared/session-gates.ts` (D36) and the manager's projection only if a row still draws a verb the gates
refuse (`src/renderer/session-manager/projection.ts`, named in the report). Tests:
`src/shared/__tests__/p379-contract.test.ts` (rows N1 to N6, T1 to T3, G1).

### 5.2 `manifest`

`src/main/manifest/schema.ts` (021 and its paragraphs, the version 21, the minimum's paragraph), new
`src/main/manifest/shared-projects-repository.ts` (`listSharedProjects`, `getSharedProject`, `upsertSharedProject`,
`setSharedProjectKeyNames`, `deleteSharedProject`), `src/main/manifest/store.ts` (the members through the latch, named in
`MANIFEST_OPERATIONS`), new `src/main/manifest/__tests__/p379-shared-projects.test.ts` (M1 to M5), and the existing tests
that pin the count or the version (named, the count only).

### 5.3 `hub`

New `src/main/sharing/{hub,state-files,folder,command}.ts` (§7.4) and
`src/main/sharing/__tests__/p379-{hub,folder,command}.test.ts` (H1 to H14, F1 to F9, C1 to C8). The command is driven under
`/bin/sh` and `/bin/dash` by the tests.

### 5.4 `door`

`src/main/pocket/door/{table,wire,limits,listener}.ts`, new `src/main/pocket/peer-server.ts`, `src/main/pocket/{bind,
device-scope,invites,pairing}.ts`, new `src/main/pocket/__tests__/p379-door.test.ts` (R1 to R12) and
`src/main/pocket/door/__tests__/p379-peer-listener.test.ts` (L1 to L4), and the existing tests whose deps move (named).

### 5.5 `host`

`src/main/pocket/ipc.ts`: the peer handler composed and the ONE dispatch (D11); the posted `peer` set; `PocketHostDeps.peer`
(the `PocketPeerPort`); `PocketSharingPort` additions (§7.3: `proposeShare(folder, flavor)`, `signWayback`,
`deviceKeys`, `listRevision`, `writeMarks`, `onDeviceRemoved`); `removePhone` also deletes the device's release through
the peer port; `sharingStatus` carries each Mac's flavor and keys state. New
`src/main/pocket/__tests__/p379-host.test.ts` (O1 to O9).

### 5.6 `client`

`src/main/sharing/{client,store,sessions}.ts`: `ShareClient.hold`, `.pull`, `.propose`, `.answer` (§7.6) and D14's poll
rule; the join record's optional `orchestrator` block (§7.6) read field by field; Orchestrator joins have no tab, their
sessions carry `team`, their list follows the hold; `sharedSessions()` and `sharedTargetOf()` also answer the way-back
client's (D31); `refreshJoinList(joinId)`. Tests `src/main/sharing/__tests__/p379-client.test.ts` (K1 to K9, over the §2.3
world).

### 5.7 `sync`

New `src/main/sharing/{orchestrator,peer-door}.ts` (§7.10, §7.3): the per-share coordinator on both Macs (spool to hub or
`propose`, rules snapshot, materialize, team broadcast, the member's hold loop) and his Mac's `PocketPeerPort`. Tests
`src/main/sharing/__tests__/p379-{orchestrator,peer-door}.test.ts` (Y1 to Y12, the 200-round race and the 50-commit
catch-up among them).

### 5.8 `setup`

New `src/main/sharing/setup.ts` (§7.9) and `src/renderer/sharing/{SetupSheet.tsx,RuleSheet.tsx}`; tests
`src/main/sharing/__tests__/p379-setup.test.ts` (S1 to S9) and `src/renderer/sharing/__tests__/p379-setup-sheets.test.tsx`
(V1 to V5).

### 5.9 `keys`

New `src/main/sharing/{keys,keys-env}.ts`, new `src/main/credentials/builder-keys.ts`, `src/main/credentials/index.ts`
(`builderKeyStoreForApp`), `src/main/tmux/sessions.ts` (`secretEnv`), `src/main/machines/{exec-plane,context}.ts`
(`env`, `noStart`), `src/main/sessions/create-local.ts` and `src/main/restore/restore.ts` (the one call each); tests
`src/main/sharing/__tests__/p379-keys.test.ts` (KY1 to KY12), `src/main/credentials/__tests__/p379-builder-keys.test.ts`
(KV1 to KV6), `src/main/tmux/__tests__/p379-secret-env.native.test.ts` (TE1 to TE6, scratch tmux, outside the sandbox).

### 5.10 `wayback`

New `src/main/sharing/{wayback-door,wayback-client}.ts` (§7.7); tests `src/main/sharing/__tests__/p379-wayback.test.ts`
(W1 to W14, 377's attacks in reverse among them).

### 5.11 `wiring`

`src/main/capabilities.ts` (the peer port into `PocketHost`, `startOrchestrators`, `startWaybackDoors({ facts, writes })`
over the SAME `facts` and `pocketWrites` the door gets, keys, the disposer's stops), `src/main/sharing/ipc.ts` (the new
channels, §7.1), `src/preload/sharing.ts` and its line in `src/preload/index.ts` if one moves; test
`src/main/sharing/__tests__/p379-registrar.test.ts` (I1 to I4).

### 5.12 `team`

`src/renderer/app/{SessionDock.tsx,TeamSection.tsx (new),TerminalRegion.tsx,surfaces.ts,project-tabs-data.ts,
session-focus.ts}`, `src/renderer/state/{sessions-slice.ts,layout.ts,sharing-slice.ts,subscriptions.ts}`; tests
`src/renderer/app/__tests__/p379-team.test.tsx` (D1 to D8 below as TM rows).

### 5.13 `surfaces`

`src/renderer/sharing/{ShareSheet.tsx,JoinSheet.tsx,sharing-copy.ts,sharing.css}`, `src/renderer/state/notices-slice.ts`,
`src/renderer/app/{Toasts.tsx,lazy-modals.tsx,modals.ts}`, `src/renderer/settings/{SharedProjectsSection.tsx,
EnvPickerSheet.tsx}`; tests `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` (U1 to U8). `sharing-copy.ts` is
written FIRST, exactly §6's words.

### 5.14 `rules`

`build/conformance-pocket.mjs` (§9.2), `build/ablation-p313.mjs` (§9.3), `build/conformance-credentials.mjs` (§9.4),
`build/conformance-stopped-list.mjs` (the seventh repository file, §9.5), new `build/assert-shared-folder.mjs` and
`build/shared-folder-fixtures/**` (§9.6), `build/assert-import-boundaries.mjs` (the `main/sharing/` wall, §9.6).

### 5.15 `probe`

New `build/p379/{probe-p379.mjs,share-at.mts}`, `build/p379/fixtures/{parent-share.json,graders.json}`
(`parent-share.json` FIRST, a byte copy of `scratch/p379/spec/parent-share-stable.json`, sha256 `55bbe2a9…b35c`), and
`build/p313/hostile-client.mts` (§9.7).

---

## 6. Words (every word a person reads, counted against the brief's mocks; `sharing-copy.ts` holds each once)

| Surface | Words | Count | Brief |
| --- | --- | --- | --- |
| Share sheet, Sessions, after the press | 378's 34 + `Mode` `Sessions` `Orchestrator` | 37 | 37 (s1) |
| Share sheet, Orchestrator, after the press | `Share <name>` · `Mode` `Sessions` `Orchestrator` · D13's line (24 with a one-word name) · `This Mac can be reached` `<public name>` · `Shared folder` `made` · `Invite link` `Copy` · `Cancel invite` `Done` · `Details` | 45 | 45 (o1) |
| Join sheet, Orchestrator | `Join a Shared Project` · `Invite link` · `Project` `<n>` · `From` `<mac>` · `You get` `Sessions and its folder` · `You give` `Your sessions, to read` · `Into` `~/<n>` · `Claude Code sessions only` · `Cancel` `Join`. **Moved by Phase 379.2 (build/p3792/SPEC.md D7, D10):** `Into` `~/<n> or ~/<n>-<m>` when `~/<n>` already holds a git repository of its own, 32 | 30 | 21 + the two rows the brief says must be built |
| Joining sheet, a door that serves no hold | `Joined for sessions only.` | 4 | — |
| Setup sheet | `Setting up <name>` · `Joined <mac>` `16:02` · `Shared folder` `rules 13 · 1 phase held` · `<host>` `can read` · `Code` `cloning · 62%` `148 of 240 MB, into ~/<n>` · `Keys` `waiting for <mac>` · `Claude Code` `2.4.11` · `Hide` | 33 | 38 (o2) |
| Ready sheet | `<name> is ready` · the six rows done (`<folder>` for Code, `6 from <mac>, sealed`) · `Starts without permission prompts.` · `Review` `Later` `Start`. **Moved by Phase 379.1 (build/p3791/SPEC.md D3, D4):** the line only when what Start's session would run with holds the skip flag, and no line about prompts otherwise, 4 words fewer | 33 | 42 (o4) |
| Rule sheet | `<mac> changed a rule` · the path · the difference (data) · `Not now` `Accept` | 7 + data | 33 (o7, data counted) |
| Notices | `<label> joined <name>.` `Send keys` `Remove` (6); `Sent 6 keys to <label>. Remove cannot take them back.` (10); `<label> keeps the keys it was sent.` (7); `<mac> changed a rule.` `Review` (5); `<mac> sent 2 new keys.` `Review` (6) | ≤ 10 each | 8 (o3 strip) |
| Team section | `<mac>` `1` · session rows (data) · `Phases` `3` · `<key> <stage>` (data) + `you` · `No train` · `Setting up · cloning the code 62%` (his Mac, during setup) · `1 file not read` | ≤ 17 chrome | 16, 17, 20 (o3, o5, o6) |
| Strip, not answering | `<mac> is not answering. Takes and notes wait.`; release row `No train, as of 16:44` | 8; 5 | 9 (e1) |
| Settings, his Mac | `Shared Projects` · `Claude Code sessions only` · `<NAME>` · `Mode` `Orchestrator` · `<label>` `Joined today at 16:02` `Read` `Read and write` `Remove` (`Send keys`, then `Send again`) · `Invite a Mac` · `Builder keys` `6 of 36 · sent to 1 Mac` `Choose…` | ≤ 33 | 36 (e2) |
| Settings, the second Mac | 378's `Joined` row + `Set up` (or `Open`) + `You give` `Read` `Read and write` | +7 | — |
| You give raise | D29's line · `Allow` `Cancel`. **Moved by Phase 379.1 (build/p3791/SPEC.md D8):** D29's line as D8 rewrote it, at the same length | 17 | — |
| Start refused | `Turn on Skip all permissions for Claude Code in Launch defaults first.` `Open Launch defaults`. **Moved by Phase 379.1 (build/p3791/SPEC.md D1, D2):** gone, because Start is never refused for the Skip default | 15 | — |
| Command (agents read it) | `<key> is yours`; `refused. <key> is held by <label> since <HH:MM>Z`; `<key> is at <stage>`; `<key> is free`; `note written`; `not answered: <mac> is not answering. Takes and notes wait.`; `not answered: Tortie is not running on this Mac.` | — | o6 |

The Mode row is a segmented control on the share sheet and a LABEL in Settings (the mode is chosen per invite; §16 Q10).

## 7. The seams (exact text; written FIRST by the builder named, read by the others)

### 7.1 `src/shared/` (builder `contract`; append-only, one writer)

```ts
// src/shared/shared-projects.ts (appended)
export type SharedFlavor = 'sessions' | 'orchestrator';
export const SHARED_FOLDER_NAME = '.tortie-shared';
export const SHARED_KEYS_MAX = 16;
export const SHARED_KEY_VALUE_MAX = 4_096;
export const SHARED_KEYS_TOTAL_MAX = 8_192;
// src/shared/team.ts (new)
export function teamFolderOf(session: { machine?: { shared?: { team?: string } } }): string | null;
export function sessionInProject(
  session: { projectPath: string; machine?: { id: string; shared?: { team?: string } } },
  target: { machineId: string; path: string } | null
): boolean;   // sameTarget(targetOfSession(s), target) || (target local && target.path === teamFolderOf(s))
// src/shared/visible-text.ts (new)
export function visibleTextRefusal(text: string, options?: { lines?: boolean; max?: number }): string | null;
// src/shared/received-keys.ts (new)
export const CLAUDE_SIGN_IN_NAMES: readonly string[];          // D23's three
export function receivedKeyNameRefusal(name: string): string | null;
export function keyValueRefusal(value: string): string | null;
// src/shared/types.ts: SessionMachine.shared gains `team?: string` (append-only)
// src/shared/ipc/sharing.ts (appended; SharedShareDraft, SharedJoinedMac, SharedArrival and SharedJoin gain optional
// fields at their ends; 'sharing:proposeShare' req becomes [folder: string, flavor?: SharedFlavor])
export interface SharedTeamClaim { key: string; stage: string; member: string; label: string; you: boolean; since: number }
export interface SharedTeam {
  folder: string;                 // this Mac's folder of the project
  other: { member: string; label: string; answering: boolean };
  claims: SharedTeamClaim[];      // the release claim excluded
  release: SharedTeamClaim | null;
  setup: { step: 'folder' | 'code' | 'keys' | 'ready'; percent: number | null } | null;   // the other Mac's, his Mac only
  asOf: number;
  dropped: { path: string; reason: string }[];
}
export type SharedSetupState = 'next' | 'running' | 'done' | 'failed';
export interface SharedSetupRow { id: 'joined' | 'folder' | 'remote' | 'code' | 'keys' | 'claude'; state: SharedSetupState; label: string; detail: string; percent: number | null; sub: string | null }
export interface SharedSetup { joinId: string; name: string; from: string; folder: string; rows: SharedSetupRow[]; ready: boolean; started: boolean; refusal: string | null }
export interface SharedRulesReview { joinId: string; from: string; version: string; files: { path: string; before: string | null; after: string | null }[]; keyNames: string[] | null }
export interface SharedKeysState { chosen: string[]; offered: number; sentTo: number }
export interface SharedSendKeysResult { sent: number; failed: number; sentence: string }
export interface SharedStartResult { ok: boolean; sessionId: string | null; sentence: string | null; openLaunchDefaults: boolean }
// new channels (each `req` tuple and `res` as written)
//  'sharing:team':           { req: [folder: string]; res: SharedTeam | null }
//  'sharing:keyNames':       { req: [folder: string]; res: SharedKeysState }
//  'sharing:setKeyNames':    { req: [input: { folder: string; names: string[] }]; res: SharedKeysState }
//  'sharing:sendKeys':       { req: [device: string]; res: SharedSendKeysResult }
//  'sharing:writeMarks':     { req: []; res: SharedWroteMark[] }
//  'sharing:setup':          { req: [joinId: string]; res: SharedSetup | null }
//  'sharing:start':          { req: [input: { joinId: string; versionRead: string; namesRead: string[] }]; res: SharedStartResult }
//  'sharing:review':         { req: [joinId: string]; res: SharedRulesReview | null }
//  'sharing:acceptRules':    { req: [input: { joinId: string; versionRead: string }]; res: SharedSetup | null }
//  'sharing:acceptKeys':     { req: [input: { joinId: string; namesRead: string[] }]; res: SharedSetup | null }
//  'sharing:proposeGive':    { req: [joinId: string]; res: { line: string } | null }
//  'sharing:confirmGive':    { req: [input: { joinId: string; lineRead: string }]; res: SharedJoin[] }
//  'sharing:lowerGive':      { req: [joinId: string]; res: SharedJoin[] }
// new events: EVT_SHARING_TEAM 'sharing:team' [team: SharedTeam]; EVT_SHARING_SETUP 'sharing:setup' [setup: SharedSetup];
//             EVT_SHARING_REVIEW 'sharing:review' [pending: { joinId: string; rules: boolean; keys: number }]
```

`SharedShareDraft` gains `flavor: SharedFlavor` and `folderLine: string | null`; `SharedJoinedMac` gains
`flavor: SharedFlavor` and `keysSent: number | null`; `SharedArrival` gains `flavor: SharedFlavor` and `into: string | null`;
`SharedJoin` gains `flavor: SharedFlavor` and `give: SharedLevel | null` (each optional for the builders who read them).
**Moved by Phase 379.1 (build/p3791/SPEC.md D3, D6):** `SharedSetup.refusal` became `line: string | null`, `sharing:start`'s
request gained `lineRead: string | null`, and `SharedStartResult` lost `openLaunchDefaults`.

### 7.2 The peer table and limits (builder `door`)

```ts
// src/main/pocket/door/table.ts
export const POCKET_PEER_ROUTE_IDS = ['hold', 'pull', 'propose', 'answer'] as const;
export type PocketPeerRouteId = (typeof POCKET_PEER_ROUTE_IDS)[number];
export interface PocketPeerRoute { readonly id: PocketPeerRouteId; readonly method: 'GET' | 'POST'; readonly path: string }
export const POCKET_PEER_ROUTES: readonly PocketPeerRoute[];   // /v1/hold GET, /v1/pull GET, /v1/propose POST, /v1/answer POST
export function matchPocketPeerRoute(method: string, pathname: string): PocketPeerRoute | null;
// src/main/pocket/door/limits.ts
export const POCKET_PEER_BODY_CAPS = Object.freeze({ propose: 4_096, answer: 1_048_576 } as const);
export const PEER_HOLD_MS = 12_000;
export const PEER_PULL_PAGE_BYTES = 1_000_000;
export const PEER_HOLD_ASKS_MAX_BYTES = 1_500_000;
// src/main/pocket/device-scope.ts
export const POCKET_ORCHESTRATOR_ROUTES: readonly string[];    // ['answer', 'hold', 'propose', 'pull']
export function isOrchestratorScope(scope: PocketDeviceScope | undefined): boolean;
export function peerRoutesForDevice(scope: PocketDeviceScope | undefined): readonly PocketPeerRouteId[];
export function scopeRoutesFor(level: PocketDeviceLevel, flavor?: SharedFlavor): readonly PocketRouteId[];
```

### 7.3 `PocketPeerPort` (builder `door` declares it in `peer-server.ts`; `sync` implements it in `peer-door.ts`; `host` composes)

```ts
export interface PeerAsk { ask: string; route: string; method: 'GET' | 'POST'; target: string; body: string; headers: Record<string, string> }
export interface PocketPeerPort {
  hold(device: PocketPhoneFields, query: URLSearchParams, closing: () => boolean): Promise<unknown | null>;
  pull(device: PocketPhoneFields, query: URLSearchParams): Promise<unknown | null>;
  propose(device: PocketPhoneFields, body: Buffer): Promise<unknown | null>;
  answer(device: PocketPhoneFields, body: Buffer): Promise<unknown | null>;
  deviceRemoved(deviceId: string): void;
}
export interface PocketPeerHandlerDeps {
  shuttingDown(): boolean;
  peerServed(id: PocketPeerRouteId): boolean;
  verify: PocketHandlerDeps['verify'];
  device(phoneId: string): PocketPhoneFields | null;
  stillPaired(phoneId: string): boolean;
  peer: PocketPeerPort;
}
export function createPeerHandler(deps: PocketPeerHandlerDeps): DoorRequestHandler;
// PocketSharingPort (src/main/pocket/ipc.ts) gains, written by `host`:
//   proposeShare(folder: string, flavor?: SharedFlavor): SharedShareDraft;
//   signWayback(deviceId: string, method: 'GET' | 'POST', target: string, body: Buffer): Record<string, string> | null;
//   deviceKeys(deviceId: string): { exchangeKey: string; signingKey: string; label: string; scope: PocketDeviceScope } | null;
//   doorExchangeKey(): string | null;                 // this door's dx, for D24's additional data
//   listRevision(deviceId: string): string | null;    // 12 hex over the scoped sessions answer's drawn fields
//   writeMarks(): SharedWroteMark[];
//   onDeviceRemoved(cb: (deviceId: string) => void): () => void;
```

### 7.4 The hub, the state files and the folder (builder `hub`)

```ts
// src/main/sharing/state-files.ts
export type HubOp =
  | { op: 'take'; key: string; stage: string } | { op: 'stage'; key: string; stage: string } | { op: 'free'; key: string }
  | { op: 'note'; to: string; text: string } | { op: 'done'; note: string }
  | { op: 'setup'; step: 'folder' | 'code' | 'keys' | 'ready'; percent: number | null };
export function hubOpOf(raw: unknown): HubOp | null;          // strict keys, every field to its grammar
export function memberIdOf(signingKey: string): string;
export interface TreeFile { path: string; text: string }
export interface StateReading { claims: …; members: …; notes: …; project: …; dropped: { path: string; reason: string }[] }
export function readState(files: readonly TreeFile[]): StateReading;
export function rulesVersionOf(files: readonly TreeFile[]): string;
export function rulesProblem(files: readonly TreeFile[]): { path: string; reason: string } | null;
// src/main/sharing/hub.ts
export interface HubAnswer { op: HubOp['op']; write: string; outcome: 'done' | 'refused'; reason: null | 'held' | 'notyours' | 'unknown' | 'limit' | 'busy'; holder: string | null; since: number | null; tip: string }
export class Hub {
  static open(shareId: string, dir: string, ownerMember: string): Promise<Hub>;
  tip(): string | null;
  propose(op: HubOp, member: string, write: string): Promise<HubAnswer>;
  setRules(files: readonly TreeFile[]): Promise<{ tip: string } | { refusal: string }>;
  setProject(project: { name: string; remote: string | null; branch: string | null }): Promise<{ tip: string }>;
  tree(at?: string): Promise<TreeFile[]>;
  page(since: string | null, after: string | null): Promise<{ tip: string; base: string | null; files: { path: string; text: string | null }[]; next: string | null }>;
  onMoved(cb: (tip: string) => void): () => void;
}
// src/main/sharing/folder.ts
export function ensureSharedFolder(project: string, shareId: string): { ok: true; dir: string } | { ok: false; sentence: string };
export function materialize(dir: string, version: string, files: readonly TreeFile[], half: 'state' | 'rules', role?: 'hub' | 'member'): boolean;   // role (the second fix round): 'hub' the default; 'member' only from setup.ts
export function writeIdentityFiles(dir: string, me: string, names: Record<string, string>): void;
export function serveSpool(dir: string, run: (request: SpoolRequest) => Promise<string>): () => void;   // 200 ms, one at a time
// src/main/sharing/disk.ts (the third fix round, D2 whole: the sharing domain's ONE door to the disk; the four
// signatures above are unchanged and now reach the disk only through it)
export const O_NOFOLLOW_ANY = 0x20000000;
export interface Place { readonly real: string }                    // a folder by its real path, resolved once in a run
export function placeOf(path: string): Place | null;                // kept by the path asked AND by its real path
export class Pinned { /* lstat, list, rename, unlink, mkdir, symlink, readlink, writeNew, replace, read, takeAway: ONE name each */ }
export function inFolder<T>(place: Place, where: readonly string[], body: (at: Pinned) => T): T;   // the pinned window
export function writeNewAt(place: Place, where: readonly string[], name: string, body: string | Buffer, mode: number): void;
export function readAt(place: Place, where: readonly string[], name: string, max: number): { body: Buffer; mode: number } | null;
export function replaceAt(place: Place, where: readonly string[], name: string, body: string | Buffer, mode: number): void;
export function takeAwayAt(place: Place, where: readonly string[], name: string): 'gone' | 'trash' | 'left';   // his ruling (a)
export function trashSettled(): Promise<void>;                     // the off-main removal under the trash, settled
export function ownFolder(dir: string): Place | null;              // Tortie's own folders under the profile (0700)
export function ownRead(path: string, max?: number): string | null;
export function ownWrite(path: string, text: string, mode?: number): boolean;
export function ownRemove(path: string): void;
export function ownList(dir: string): string[];
export function ownTempFolder(dir: string, prefix: string): string;
export function kindAt(path: string): 'none' | 'folder' | 'link' | 'file' | 'other' | 'unknown';
export function realPathOf(path: string): Promise<string>;
```

### 7.5 `client` and `sessions` (builder `client`)

```ts
// src/main/sharing/client.ts: ShareClient gains
hold(query: { hub: string | null; keys: number; list: string | null }): Promise<unknown | null>;   // held, at most one at a time
pull(query: { since: string | null; after: string | null }): Promise<unknown | null>;
propose(op: HubOp, write: string): Promise<unknown | null>;          // never retried
answer(body: { answers: unknown[]; list?: unknown }): Promise<boolean>;
// src/main/sharing/store.ts: SharedJoinRecord gains optional
//   orchestrator?: { clone: string; give: 'read' | 'read-write'; setup: unknown; keysGen: number }
// src/main/sharing/sessions.ts gains
export function clientForJoin(joinId: string): ShareClient | null;
export function refreshJoinList(joinId: string): Promise<void>;
export function setWaybackSessions(source: { sessions(): Session[]; targetOf(id: string): { client: ShareClientLike; ownerId: string } | null }): void;
```

### 7.6 the way back (builder `wayback`)

```ts
// src/main/sharing/wayback-door.ts (the second Mac)
export function startWaybackDoors(deps: { facts: PocketFacts; writes: PocketWrites; now?: () => number }): void;
export function serveAsks(joinId: string, asks: readonly PeerAsk[], post: (body: unknown) => Promise<boolean>): void;
// src/main/sharing/wayback-client.ts (his Mac)
export function waybackSessions(): Session[];
export function waybackTargetOf(sessionId: string): { client: ShareClientLike; ownerId: string } | null;
export function takeAsks(deviceId: string, budgetBytes: number): PeerAsk[];
export function deliver(deviceId: string, body: unknown): boolean;
export function onAsk(cb: (deviceId: string) => void): () => void;
```

### 7.7 keys (builder `keys`)

```ts
// src/main/sharing/keys.ts
export function sendKeys(deviceId: string): Promise<SharedSendKeysResult>;           // his Mac
export function releaseFor(deviceId: string, since: number): { gen: number; sealed: unknown } | null;
export function dropRelease(deviceId: string): void;
export function receiveRelease(joinId: string, release: { gen: number; sealed: unknown }): Promise<'kept' | 'refused' | 'old'>;
export function forgetJoinKeys(joinId: string): Promise<void>;
// src/main/sharing/keys-env.ts
export function builderKeysEnvFor(input: { cwd: string; agent: string; paneEnvNames: readonly string[] }): Promise<Readonly<Record<string, string>>>;
// src/main/tmux/sessions.ts: CreateTmuxSessionInput gains `secretEnv?: Readonly<Record<string, string>>`
// src/main/machines/exec-plane.ts: ExecTmuxOptions gains `env?: Readonly<Record<string, string>>; noStart?: boolean`
```

### 7.8 setup and the coordinator (builders `setup`, `sync`)

```ts
// src/main/sharing/setup.ts
export function setupFor(joinId: string): SharedSetup | null;
export function beginSetup(joinId: string): void;                // called by sessions.ts when an Orchestrator join is stored
export function startOrchestrator(input: { joinId: string; versionRead: string; namesRead: string[] }): Promise<SharedStartResult>;
export function review(joinId: string): SharedRulesReview | null;
export function acceptRules(joinId: string, versionRead: string): boolean;
export function acceptKeys(joinId: string, namesRead: readonly string[]): boolean;
export function onSetup(cb: (s: SharedSetup) => void): () => void;
// src/main/sharing/orchestrator.ts
export function startOrchestrators(deps: { manifest: () => ManifestStore; host: () => PocketSharingPort | null; now?: () => number }): void;
export function stopOrchestrators(): Promise<void>;
export function teamFor(folder: string): SharedTeam | null;
export function onTeam(cb: (team: SharedTeam) => void): () => void;
export function hubFor(folder: string): Hub | null;              // his Mac; peer-door reads it
export function makeHub(folder: string, name: string): Promise<{ ok: true } | { ok: false; sentence: string }>;
```

---

## 8. What moves on purpose

- The manifest: version 21, one table, one repository file, its members in `MANIFEST_OPERATIONS`; the minimum stays 13.
- The door: one more table (`POCKET_PEER_ROUTES`), one more `DoorRequest` arm, a `peer` set on the door process's start
  and update, the host's dispatch; NO phone route, ledger row, allowed set, proposal, confirm line or frozen set.
- The scope: an Orchestrator invite's and device's `routes` hold four more ids; raise and lower keep them.
- The invite: a flavor; an Orchestrator line; a Sessions line, invite and device byte for byte the parent's.
- The client: `hold`, `pull`, `propose`, `answer`; the poll rule while held; a Sessions join unchanged.
- `createSession`: `secretEnv` beside `env`; the exec plane's `env` and `noStart`, local only.
- `sessionActionGates`, `targetOfRootKey`, the write marks' reader.
- Rules: `conformance:pocket` gains PR1 to PR10 and WB1 to WB6 (§9.2), its DS rules re-read over the dispatch and the
  scope's kept routes (named); `conformance:credentials` gains its second-family rule; `conformance:stoppedlist` its
  seventh file; `ablation:p313` new arms; the contract baseline (§13.3 step 7); `HELPER_USER_FLOOR` 200.
- Nothing on the wire for a phone: rows P1 and P2 byte for byte, no route or frozen set, `gate:onlyadd` green with no
  `--freeze`; a Sessions share: row P3 byte for byte.
- **One drawing of a Sessions share, named by the fix round (lens A):** Settings, Shared Projects draws a Mac's
  `Read` / `Read and write` as the bordered segmented box Settings draws elsewhere (`.set-shared-actions >
  .set-segments` in `sharing.css`), a 24 px box at x 540 where Phase 378 drew two bare 20 px words at x 545; the
  words and the presses are the parent's. A deliberate fix of Phase 378's bare control, not worse.
- **The fix round's two events and one argument:** `sharing:started` (Start made a session, so the main window
  opens it) and `sharing:takenBack` (a link main took back because its folder could not be made), and
  `settings:openWindow` taking an optional closed word (`launch-defaults` or `phone`); none is in the contract
  inventory, whose invoke channels did not move.

## 9. The gates

### 9.1 Vitest rows. Every title BEGINS with its row id; each is red under its own ablation (in `ablation:p313`'s new arms or the builder's own proof, named in its report)

**`contract`** (`src/shared/__tests__/p379-contract.test.ts`): N1 `visibleTextRefusal` refuses every code point of D34's
list (each its own case) and passes a control name; N2 lines allowed only when asked; N3 a string of only invisible
characters refused; N4 `receivedKeyNameRefusal` over D23's allow shape, the deny words and the three sign-in names, beside
`GITHUB_TOKEN` and `STRIPE_SECRET_KEY` accepted; N5 `keyValueRefusal` (NUL, space, quotes, backslash, a leading `/`, 4,097
bytes) and a control value; N6 the attack's 30 names (`PERL5LIB`, `RUBYLIB`, `MAKEFILES`, `Npm_config_registry`,
`CLAUDE_ENV_FILE`, …) each refused; T1 `sessionInProject`: a team session in its local project, not in another, not in
a remote tab of the same path; T2 the pair as today for every other session; G1 the gates false for a `share:` id, every
other row as before; T3 `targetOfRootKey` round trips a shared target and every key Phase 99's tests hold.

**`manifest`** (`p379-shared-projects.test.ts`): M1 the parent's shipping store writes a version 20 file with sessions and
projects; M2 HEAD opens it: 021 ran, `user_version 21`, minimum 13, the table present, every parent row byte for byte; M3
the parent opens it again: no refusal, `user_version 20`, the table and the 021 row KEPT; M4 HEAD again: nothing re-run;
M5 the repository's members through the latch (a stopped store refuses each), `UNIQUE(role, folder)` holds.

**`hub`**: H1 a take on an absent key `done`, again `refused held` with holder and since; H2 200 rounds of two proposers
racing one key through the queue: exactly one `done` each round, the history linear (201 commits, 0 merges); H3 a stage
or free by a non-holder `refused notyours`; the owner frees any; H4 the same write id twice: one commit, the same answer;
H5 a note to an unknown member `refused unknown`; `done` by sender or recipient only; H6 the limits (1,025th state file,
16,385 bytes, an op over 4,096) `refused limit`; H7 every git call carries `HUB_GIT_ARGS` (a recording `runGit`); no verb
outside D3's list; H8 a planted global `core.hooksPath` hook, `core.fsmonitor` and a `reference-transaction` hook in the
hub run 0 times (markers); H9 `page` since an ancestor answers only the changed paths; since an unknown tip the whole tree;
pages under `PEER_PULL_PAGE_BYTES`; H10 50 commits behind: one catch-up, every file byte-equal; H11 a rules version with
one bad file (a link, `.git`, a case clash at a folder, U+202E inside a line) makes no commit and names the file; H12 the
canonical bytes; H13 `readState` drops a bad file whole with its reason; H14 no `process.env` write in `hub.ts` (the
module's env read before and after 100 ops equal).
**`folder`**: F1 made with `.gitignore` `*` and the marker; the project's status, refs, stash, index, `info/exclude`,
`config` and worktree list equal after 30 ops; F2 a `.tortie-shared` that is a link, or a folder with no marker, refused
and untouched; F3 a link at a parent component refused; F4 materialize swaps whole versions; a reader never sees half; F5 a
failed write keeps the old version and removes its temp folder; F6 `git clean -fdx` then the next move writes it again;
F7 `serveSpool` runs one request at a time in name order; F8 a request link, an over-cap request, 65 waiting requests each
refused as D8 says; F9 a `.taken` with no answer at start is run again with the same write id.
**`command`**: C1 to C8 under `/bin/sh` and `/bin/dash` with the spool served in-process: each verb's output and exit;
`status` and `wait` with no Tortie; a stale `.alive` answers at once; a withdraw racing a claim answers exactly once; no
`git`, no network call and no `eval` in the command's text.

**`door`**: R1 `POCKET_PEER_ROUTES` holds exactly the four; none in `POCKET_ROUTE_IDS`, the ledger or `pocketRouteIds()`;
R2 a phone's `servedForDevice` is the door's set itself and `peerRoutesForDevice` none; R3 an Orchestrator scope's peer
routes, a Sessions scope's none; R4 raise and lower keep the stored peer routes, and D15 (b) of 378 still a subtraction; R5
an Orchestrator invite's routes and line, and the device's line; a Sessions invite's hash and lines byte for byte (377's
`ad177978…` with no invite; P3's world); R6 `createPeerHandler` refuses a phone, a Sessions device, a device of another
folder, an unpaired id, a stale or replayed signature, each 404 with the word logged once; R7 refusal 7 after `peer`
answers (a Remove mid-hold answers nothing); R8 the door process forwards a peer route only while the posted set names it;
R9 a `propose` over 4,096 bytes and an `answer` over 1 MiB cut; R10 a forwarded peer POST never answered 404 (cut); R11 the
hold answered at 12 s with nothing and at once on closing; R12 a 0.119.0 reader (the parent's `pocketDeviceScopeOf` and
hash, imported from `wt-p379-parent` by absolute path in the test) reads an Orchestrator scope whole and hashes it equal.
**`listener`**: L1 a peer route never served before the start's `peer` set; L2 a peer GET with a query is forwarded with it;
a peer POST with one refused; L3 the body caps; L4 the 15 s request clock on an `answer` body.

**`host`**: O1 the dispatch: a phone's request reaches the shipping handler unchanged (row P1's world), a peer request the
peer handler; O2 the posted peer set non-empty exactly while a held device or an open invite has an Orchestrator scope; O3
`proposeShare(folder, 'orchestrator')` draws D13's line and refuses a folder with no https remote; O4 `confirmShare` makes
the hub, the folder and the hub row after the record and the store; O5 `signWayback` signs under the reverse binding (a
forward binding fails the second Mac's verifier); O6 `deviceKeys` answers no private key; O7 `removePhone` drops the
release; O8 `listRevision` moves for a drawn change and not for an age; O9 `writeMarks` answers what `onWrote` saw.

**`client`**: K1 an Orchestrator join through the §2.3 world: no tab; its sessions carry `team`; K2 the hold loop re-issues
before serving; K3 lines never above 3, polls 1 while held; K4 the list read only on a revision move; K5 a Sessions join
byte for byte P3's; K6 `propose` never retried; K7 the join record's `orchestrator` block read field by field, a bad one
dropped whole; K8 0.119.0's `sharedJoinOf` (parent's file, absolute import) reads the record as a Sessions join; K9
`sharedTargetOf` answers the way-back client for a way-back id; K10 a link with no `m` never asks a `hold` and starts no
way-back door whatever its scope holds, and an `m=o` link whose `hold` answers 404 stays a Sessions join with D18's
sentence.

**`sync`**: Y1 his spool op lands on the hub and in his folder; Y2 the member's spool op through `propose`; Y3 a take on one
Mac refused on the other within one hold; Y4 200 rounds of his command and the member's command racing one key through
the two routes on loopback (the shipping door): exactly one `done` each; Y5 the member offline (its forwarder cut) while
his Mac makes 50 commits, then back: the member's folder byte-equal to the hub's tree; Y6 his rules edit becomes one
version after 2 s quiet; a bad file blocks it; Y7 the team state's members named from this Mac's records, never a file;
Y8 `hold` answers at once for an ask, a tip, a release, a list revision; at 12 s otherwise; Y9 the 20 ms gather; Y10 a
hold carries only its own device's release; Y11 `pull` pages never exceed the bound; Y12 the hub row and the hub made once
for two invites of one folder.

**`setup`**: S1 the six rows from a fresh join (fakes for the clone engine and the scan); S2 each row's state against the
disk and git at three moments; S3 a relaunch keeps the rows; an interrupted clone leaves nothing and starts again; S4
Start refused with the sentence when the danger default is not sealed (a hand-edited settings file with no seal)
(**Moved by Phase 379.1 (build/p3791/SPEC.md SK1, SK2):** Start creates the session, and a hand-edited flag reads as off); S5
Start records the rules and the names, materializes, and creates exactly one session with the person's own defaults; S6
before Accept a new rules version leaves the old files; after it the new; one byte asks again; S7 new names wait for
Accept; the same names with new values apply; S8 no keychain call on the path (a recording `security` is never spawned);
S9 an http remote refused.
**`setup-sheets`**: V1 the setup sheet's and ready sheet's words at or under §6; V2 Start never the default; V3 the rule
sheet draws a diff per changed file; V4 Review lists the key names; V5 the Start refusal's button opens Launch defaults
(**Moved by Phase 379.1 (build/p3791/SPEC.md SQ1, SQ2):** the button is gone with its refusal, and the press names the line it drew).

**`keys`**: KY1 the name chooser offers only names both rules allow; KY2 values checked; a failed one counted; KY3 the seal
opens with the device's private key and fails with another's, another context, an older generation and a flipped byte;
KY4 nothing but ciphertext under his profile (a planted canary searched in every file the module wrote); KY5 the release
rides only its device's hold; KY6 a second device's hold never carries it; KY7 Remove drops it; KY8 the second Mac refuses
a release with one bad name whole; KY9 `builderKeysEnvFor` answers only accepted names, minus the pane's own `-e` names;
KY10 `createSession` puts no `secretEnv` value in `args` (a recording `execTmux`) and passes `noStart`; KY11 no
`process.env` write and no log call naming a value in `keys.ts`, `keys-env.ts`, `builder-keys.ts`; KY12 the exec plane
refuses `env` for a remote context before composing.
**`builder-keys`**: KV1 keep, read, forget over the injected seal, 0600 in 0700; KV2 the slot refused by `isSlotName` and
`vaultPut`; KV3 a record with an extra key refused whole; KV4 an interrupted write leaves old or new; KV5 no log line; KV6
named only by `credentials/index.ts` and `src/main/sharing/`.
**`secret-env`** (native, scratch tmux, OUTSIDE the sandbox, named by the integrator): TE1 to TE6 re-run §0.1 item 10 through
the SHIPPING `createSession` on both tmuxes: the pane holds the value, no `ps -o command` line does, no message line does,
`-e` wins, the session environment is clean after, and `-N` with no server starts none.

**`wayback`**: W1 an ask for each of the seven routes answered by the shipping composers over the row's scope; W2 a `pair`
ask, a `start`, `end`, `remove`, `rename`, `blocked`, `turns` ask dropped before `doorRequestOf`; W3 377's attacks in
reverse at Read: another project's session, a shell, a Codex session, each write refused as the unknown id; W4 at Read and
write the four writes land inside the scope only; W5 a signature under the forward binding refused; W6 a replayed ask
refused; W7 writes served one at a time in order, reads beside them; W8 answers batched under the cap, one POST in flight;
W9 the list pushed on a drawn change and not on an age; W10 his side: a write not handed in 1 s answers "Nothing was
sent"; W11 an answer not back in 15 s; W12 names held to `visibleTextRefusal` with D34's fallbacks; W13 the second Mac's
`wrote` mark names his Mac; W14 no `listen(` or `startPocketDoor(` reachable from `src/main/sharing/`.

**`wiring`**: I1 every new channel registered once and its input bounded; I2 the way-back doors handed the SAME facts and
writes as the door (read from `capabilities.ts`); I3 `stopOrchestrators` in the disposer before the core's dispose; I4
`sharing:writeMarks` hydrates.

**`team`** (TM1 to TM8): TM1 the team section's words and order (the other Mac, Phases, release, setup line); TM2 quiet rows
and `, as of` while not answering; TM3 `you` for this Mac's claims; TM4 the strip over a local pane while the hold fails;
TM5 a team session listed in the local tab and its layout; a verb on it never aimed at this Mac; TM6 the tab's badge counts
it; TM7 `Send Keys` in the `Shared with` row's native menu (through `ui:popupMenu`), only for an Orchestrator Mac; TM8 the
joined notice's two actions.

**`surfaces`** (U1 to U8): U1 the share sheet's Mode, the Orchestrator line and the Shared folder row, word counts; U2 the
join sheet's You give and Into rows; U3 Settings' Mode label, Builder keys row, Send keys, then Send again; U4 the second Mac's You give
level and its confirmation, and Set up reopening the setup sheet; U5 the picker in the builder scope refuses a name with its reason; U6 `Toast.actions` draws two
buttons and `action` alone as before; U7 every word from `sharing-copy.ts`; U8 no colour literal (tokens only).

### 9.2 `conformance:pocket` new rules (builder `rules`; each read with the TypeScript parser, comments blanked, and asked again over an in-memory copy with its rule broken, red on its own id beside an unedited control)

| Rule | Holds |
| --- | --- |
| PR1 | `POCKET_PEER_ROUTES` exactly the four; no peer id in `POCKET_ROUTE_IDS`, `POCKET_ROUTES`, `POCKET_ROUTE_LEDGER`, `allowedRoutesOf`'s accepted ids or the confirm lines |
| PR2 | `servedForDevice` answers `doorServed` itself for no scope; `peerRoutesForDevice` answers none for no scope and only ids of the four for a scope |
| PR3 | `createPeerHandler`: closing, `peerServed`, `verify`, the device's peer routes, then `peer`, then refusal 7 (still paired, still served, still the device's), nothing awaited from the last check to the return; every refusal 404 |
| PR4 | the host hands a request whose route is a peer id to the peer handler and every other to `createPocketHandler`, in ONE dispatch; `createPocketHandler(` and `createPocketWriteHandler(` are still called once each in `ipc.ts` |
| PR5 | the door process: a peer route forwarded only while its `peer` set names it; its body capped by `POCKET_PEER_BODY_CAPS`; a forwarded peer POST never answered 404 |
| PR6 | `raisedScopeOf` and `loweredScopeOf` keep the stored peer routes; `isPocketSubtraction`'s shape (b) composes through `loweredScopeOf` |
| PR7 | an Orchestrator invite's routes are the read list ∪ the four; `canonicalPocketText` and `describePocketDoor` unchanged for a door with no Orchestrator row (377's fixture hash, driven) |
| PR8 | `PEER_HOLD_MS` below `ANSWER_TIMEOUT_MS`; the hold answers at once on closing |
| PR9 | no file under `src/main/pocket/` names `credentials/`, `builder-keys` or `keys-env`; the release reaches the door only as the peer port's answer |
| PR10 | `signWayback` is the one caller of the door identity's `signPrivate` outside `pairing.ts`'s own, and it signs under the reverse binding's salt order |
| WB1 | `wayback-door.ts` calls `createPocketHandler(` once, with `pairingWindowOpen` answering false and `present` answering null, `verify` a `PocketRequestVerifier` over one row, `deviceServes` through `servedForDevice` over that row's scope, `write` a `createPocketWriteHandler(` with `device` the scoped writes |
| WB2 | `wayback-door.ts` drops an ask whose route is not one of the seven before `doorRequestOf` |
| WB3 | nothing under `src/main/sharing/` calls `listen(`, `createServer(`, `startPocketDoor(` or `utilityProcess.fork(` |
| WB4 | `wayback-client.ts` hands no write ask to a hold after `WAYBACK_WRITE_WAIT_MS` (1,000) |
| WB5 | the way-back client holds every name to `visibleTextRefusal` before it leaves |
| WB6 | `startWaybackDoors` is handed the very `facts` and `pocketWrites` objects `PocketHost` is (read from `capabilities.ts`) |
| WB7 | (the fix round, lens B) `wayback-client.ts` imports `heldSentence` from `./held-text`, and `WaybackShareClient`'s `screen` and `scrollback` answer with `sentence: heldSentence(…)` and never the second Mac's answer as it came |

Moved, each named: the DS rules that read the host's `startPocketDoor(` handler argument (re-read over the dispatch); DS2
and DS4 unchanged (the scope keeps five keys and its tuple); any X or Y rule whose reading of `writes.ts` breaks (none
expected: `writes.ts` does not change).

### 9.3 `ablation:p313` (builder `rules`)

At least one arm per PR and WB rule and per §9.1 row the same edit reddens, each red on the rule that owns it alone,
controls green: PR1a a peer id appended to `POCKET_ROUTE_IDS`; PR2a a phone served the peer routes; PR3a an `await` before
the return; PR3b the device check dropped; PR4a peer requests handed to `createPocketHandler`; PR5a a peer route forwarded
with an empty set; PR5b no body cap; PR6a `loweredScopeOf` dropping the peer routes; PR7a an Orchestrator invite with the
read list alone; PR8a a hold of 16 s; PR9a `pocket/` importing the keys module; PR10a the forward binding on the way back;
WB1a `pairingWindowOpen` answering true; WB2a a `pair` ask let through; WB3a a `listen(` in `wayback-door.ts`; WB4a no wait
bound; WB5a a raw name passed on; WB6a fresh facts handed to the way back. The arm count before and after in the report.
The fix round adds two (933 → 935): PR3c an answered peer POST refused by refusal 7; WB7a a raw screen sentence passed on.

### 9.4 `conformance:credentials` (builder `rules`)

Rule 24, the second family: `builder-keys.ts` builds over `sealedVault(…, NO_LEGACY)`, its slot pattern `keys-<16 hex>`
refused by `isSlotName` and `vaultPut` (driven), its writes through `safeSwap`, a record refused whole, no log call, named
outside `src/main/credentials/` only by `src/main/sharing/`; two ablations (the seal dropped, a provider dot in the slot).
The gate's file count moves 15 → 16 (named).

### 9.5 `conformance:stoppedlist` (builder `rules`)

`build/conformance-stopped-list.mjs:397-403` gains `src/main/manifest/shared-projects-repository.ts`; S1's
`MANIFEST_OPERATIONS` check and S3's one catch read it; the six becomes seven (named), its ablations re-run.

### 9.6 New gate `gate:sharedfolder` (builder `rules`; `build/assert-shared-folder.mjs`, inside `npm run build`, spawns nothing)

(1) Nothing under `src/` spawns, execs, forks, sources or `require`s a path under `SHARED_FOLDER_NAME` or the hub folder
(read with the parser over every spawn call's file and arguments). (2) Every `runGit(` call in `hub.ts` begins with
`HUB_GIT_ARGS`, and no verb outside D3's list appears in it. (3) `createSession`'s `secretEnv` identifier never reaches
`args`; `ExecTmuxOptions.env` is refused for a remote context before `tmuxCommand`. (4) No assignment to `process.env` and
no log call naming `value`, `values`, `secret`, `sealed` or `plain` under `src/main/sharing/`, `builder-keys.ts` or
`keys-env.ts`. (5) ~~The folder's writer opens with `O_NOFOLLOW` and `lstat`s before it writes.~~ **Since the third fix round (D2 whole): every file call of the sharing domain goes through `src/main/sharing/disk.ts`, read with the TypeScript parser: (5a) no other file under `src/main/sharing/` imports, requires or dynamically imports `fs`, `fs/promises`, `original-fs`, `graceful-fs` or `fs-extra` in any spelling, names another domain's file call (`readTextNoFollowSync`, `writeNoFollowSync`, `renameNoFollowSync`, `safeSwap`, `vaultTarget`) or `process.binding`; in `disk.ts`, (5b) `O_NOFOLLOW_ANY` is macOS's `0x20000000` and every `openSync` names it; (5c) `process.chdir` only in `inFolder` and `restoreCwd`, `inFolder` opening the folder through no link before it moves, proving `statSync('.')` against the descriptor's `fstatSync` by device AND inode before `body()`, and putting the working directory back in a `finally`; (5d) every call by name in a `Pinned` method over a name `this.check` or `this.lstat` read first, and elsewhere only the named few the door makes over its own places (`placeOrCode`'s real path, the trash's and `ownFolder`'s folders under the profile, `inFolder`'s `statSync('.')`); (5e) `node:fs/promises` only in the removal under the trash (`lstatGone`, `unlinkGone`, `namesIn`, called by `reapOne` alone, which refuses a path outside the trash first) and `realPathOf`; (5f) `takeAway` renames a folder only to a path joined under `trashFolder()`'s answer.** (6) The command's text holds
no `git`, `curl`, `eval`, `source` or `.` builtin call. Fixtures and one-clause ablations each red on its clause, beside
controls. And `build/assert-import-boundaries.mjs` gains a wall: `main/sharing/` may not name `main/logins/`,
`main/push/`, `main/alerts/`, `main/reply/` or `main/screen/` (the way back reaches the verbs only through the injected
`PocketWrites`).

### 9.7 `conformance:pocket:hostile` (builder `probe`)

| Arm | Drive | Must read |
| --- | --- | --- |
| OR1 | A phone asks each peer route, with an Orchestrator Mac held | 404 each; the phone's other answers P1's bytes |
| OR2 | A Sessions-scoped Mac asks each peer route | 404 each |
| OR3 | An Orchestrator Mac of folder P1: hold, pull, propose | P1's hub only; its own release only |
| OR4 | Propose: a take of a held key, a stage and a free by a non-holder, a note to an unknown member, an op with an extra key, an oversized body, a git pack in the body | each refused as D4 and D5 say; no commit |
| OR5 | An answer with an ask id never sent; over 1 MiB; from a Sessions Mac | dropped; cut; 404 |
| OR6 | A hold with nothing queued; then an ask queued | 12 s; at once |
| OR7 | The same propose write id twice | one commit, the same answer |
| OR8 | The way-back door driven in-process by a hostile signer: `pair`, `start`, another project's session, a shell, a Codex session, each write at Read, a widened query | refused as 377's SD arms, in reverse |
| OR9 | A second Orchestrator device's hold | no release of the first |

### 9.8 Path-triggered, run by the integrator

`conformance:pocket`, `conformance:pocket:hostile` (`src/main/pocket/**`, `src/preload/index.ts`); `gate:onlyadd`,
`conformance:ios`, `gate:electron`, `gate:checks`, `gate:contract`, `gate:sharedfolder` (inside the build;
`gate:onlyadd` with no `--freeze`); `conformance:stoppedlist` (`store.ts`, the new repository, the disposer's first lines
in `capabilities.ts`); `conformance:credentials` (`src/main/credentials/`, the disposer); `conformance:agents`
(`createSession` in `tmux/sessions.ts`, the create's floor call in `create-local.ts`); `conformance:createanswer`
(`createLocalSession`); `conformance:shellenv` (the two call sites); `conformance:machines` (`exec-plane.ts`, `context.ts`,
every file under `src/renderer/settings/`); `conformance:manager` (`src/shared/session-gates.ts`) and `ablation:p293`'s
arms anchored there; `conformance:watcher` (the disposer's `afterMs(` neighbourhood in `capabilities.ts`, unchanged lines
read again); `conformance:terminal` only if `TerminalRegion.tsx`'s strip touches a pane file it reads (no). NOT run:
`conformance:resume:capture` and `conformance:resume` (`restore/**`; real agents), named.

## 10. The menus

- **A `Shared with` row's native menu** (his Mac, `SessionDock.tsx` through `ui:popupMenu`): `Send Keys` added after
  `Read and write`, only for a Mac that joined as an orchestrator; `Read`, `Read and write`, `Remove…` as before.
- **The other Mac's session rows** in the team section: the shared session's own menu, Phase 378's copy rows alone.
- **The Phases rows and the release row**: no menu, no gesture (G7 writes nothing).
- **The File menu, a project tab's menu and the + menu**: unchanged; Share Project… opens the sheet with Mode.
- **Settings**: no new section; Shared Projects gains rows (§6).

## 11. The app run: `probe:p379` (builder `probe`)

`build/p379/probe-p379.mjs`, beside the parent (`P379_PARENT_CHECKOUT`, a built `68e59e0b`; the main session's
`wt-p379-parent`; exit 2 without it). `package.json`: `"probe:p379": "node build/p379/probe-p379.mjs --preflight && node
build/harness-socket.mjs --fresh gmux-p379 'node build/p379/probe-p379.mjs'"`. TWO scratch Torties AT ONCE through
`build/electron-run.mjs` (research 148 §7): OWNER and JOINER, profile paths `<run>/owner-profile` and
`<run>/joiner-profile` (neither a prefix of the other), each its own HOME, ZDOTDIR (`HISTFILE=/dev/null`,
`SHELL=/bin/sh`), `TMUX_TMPDIR`, `TMPDIR` and socket (`gmux-p379o…`, `gmux-p379j…`, each named as `tmuxSocket` on its
last launch); the owner's door published through the Tailscale stand-in on public 10000, the DNS stand-in in the probe's
process, the joiner dialling the forwarder through `GMUX_HARNESS_SHARE_DIAL`. A bare repository the run makes, served by
`git http-backend` behind a Node https server on 127.0.0.1 with a certificate the run makes (`GIT_SSL_CAINFO` in the
joiner's environment), every server ended in a `finally`; the owner's project P1 a clone of it whose origin is that URL.
Every probed row hidden but `claude` on both (`agents:list` read back), `claude` the stand-in under its bare name on a
closed PATH (exit 2 otherwise): on the owner, `build/p337/key-recorder.mjs` behind one P1 session; on the joiner, the
`orchestrator` Start makes is `build/p318/stand-in.mjs` wrapped to log its argv, its folder and the NAMES of its
environment, and the probe reads its environment's values with `ps -E` of its own pid. Made-up key names and canary values
(`P379A_API_KEY`, `P379B_TOKEN`, …) live in the OWNER's scratch `.zshrc`. One phone (`build/p316/node-phone.mjs`) paired with
the owner, and one Sessions joiner (a node client of the probe's own, `share-at.mts`'s client).

| Arm | What it does | Graded on |
| --- | --- | --- |
| PA | The PARENT as owner: the door on, the phone paired, a Sessions share and its node joiner; the phone's and the joiner's reads and writes; a manifest with seeded sessions; quit | recorded |
| H0 | HEAD as owner on the same profile: publishes with no press; the manifest at 21 with every parent row; the phone's and the Sessions joiner's reads and writes | equal to PA but the named clock fields; P1's and P3's keys byte for byte |
| OS | Share P1 with Mode Orchestrator through the menu action; the sheet's words; Make link | the record and hash moved by D13's line; the hub and folder made; the project's status, refs, stash, index, `info/exclude`, `config` and worktree list equal to before |
| OJ | The link as `open-url` in the JOINER's main (cold and warm); the join sheet's rows; Join after 600 ms | 0 connections before Join; the setup rows progress to done against the disk and git at three moments; only Join pressed so far |
| KS | Send keys on the owner's notice | the joiner's Keys row `<n> from <mac>, sealed`; the owner's notice sentence |
| ST | Start on the joiner (its danger default planted by the settings store's own write through the inspector) | ONE session; the stand-in's argv holds `--dangerously-skip-permissions`; its environment holds every canary; only Join and Start pressed in all |
| SEC | Every canary searched as bytes and base64 in every file under both profiles and HOMEs, both `app.log`s, the manifests and their WALs, `ps -o command` of every process of the run, every IPC answer recorded through both inspectors, the joiner's `show-environment` and `show-messages`, and a crash dump of the joiner's main made after the keyed create (`process.crash()` through its inspector) | found only inside the two sealed stores (opened through each main's inspector) and the stand-in session's environment |
| TT | The team in both lists | his dock: the joiner's section with `orchestrator` and Phases; the joiner's dock: his section and Phases |
| TK | The joiner's stand-in runs `shared take 555`; then the owner's scratch shell runs it | `555 is yours`; then `refused. 555 is held by <label> since …`; both Phases rows within one hold (time printed) |
| RC | 200 rounds of both commands racing one key | exactly one `done` each round |
| CU | The joiner's forwarder cut while the owner makes 50 commits; restored | the joiner's folder byte-equal to the hub's tree (sha256 per file), time printed |
| RL | A rules edit on the owner; the joiner's session reads the rules file before and after Accept; a one-byte change | the old copy until Accept; the new after; asked again |
| WB | His dock lists the joiner's `orchestrator`; he opens it; 5 screens; then 100 keys at Read; then the second person raises You give and he types | rows equal to the joiner's own `capture-pane -p`; 0 asks at Read with the strip; after the raise the key recorder's log holds the bytes |
| WL | The joiner's listening sockets (`lsof -p` of its main and helpers) beside the parent's joiner equivalent; no tailscale process with the joiner's environment | equal (the hook route alone); none |
| DL | 20 keys from his way-back pane | the time from the write's IPC to the first changed screen, middle and slowest, path loopback (printed, never graded) |
| IL | (the third fix round, his ruling (b)) The idle join's lines AS THE DOOR COUNTS THEM: from here the joiner's relay passes a client's half-close on to the door and holds the door's side until the door closes it, as Funnel's ingress does; every line is cut first; each state held 16 s, then counted 26 s: no pane on either Mac, his way-back pane open, one pane on the joiner | at most D14's at every moment (1, 1, 2), each pane read drawn by its own session id, every line counted one held that way; the lines a phone behind the same address is left, printed |
| WR | Project refreshes per hub move before and after a relaunch | printed (D16's stated cost) |
| RM | Remove the joiner from the owner's Settings | the joiner's hold refused; its strip and `not answered` from the command; his section gone; `<label> keeps the keys it was sent.` |
| PH | The phone throughout | every answer as in H0 |
| RUN | Hygiene | every stand-in, server and forwarder pid ended; both sockets gone; his histories unmoved; his census unchanged; no `tortie:` registration (the probe greps its own spawn log) |

`node build/p379/probe-p379.mjs --grader-self-test` grades `build/p379/fixtures/graders.json` and starts nothing;
`--preflight` and `--list-graders` start nothing (run them with `node`, never through `npm run`); `P379_ARMS`,
`P379_KEEP`, `P379_OUT_DIR`. Verifiers only, under the lock. Not yet measured; budget 25 to 45 minutes.

## 12. The proof (Tier 3): three lenses

- **Lens A, the parent, the phone and the share, re-derived.** `phone-at.mts`, `share-at.mts` and `answers-at.mts` at
  both trees and `cmp` with the fixtures; a recorder of the verifier's own over the frozen phone requests at both builds;
  `gate:onlyadd` green with no freeze; the migration over a profile the PARENT made, read by the verifier's own SQLite
  reader at each of M1 to M4; the downgrade: the parent's code over HEAD's pocket store holding an Orchestrator Mac (read
  whole, hash equal, served Read alone) and over HEAD's joins file (a Sessions join). Independent method: recorders and
  readers the builders did not write, and the parent measured.
- **Lens B, the attack.** A hostile client of the verifier's own against the shipping door on loopback: the peer routes
  from a phone, a Sessions Mac and an Orchestrator Mac of another folder; forged and hostile ops (another member's claim,
  a held key, a pack body, every grammar edge, bidi and zero-width text, 1,025 files); the hold's release for another
  device; the way-back door from a hostile signer with 377's attacks in reverse; the keys: a name outside the allow shape,
  a NUL, an over-cap value, an old generation, a release sealed to another device; the folder: a clone carrying
  `.tortie-shared` as a link and as a planted folder, `git clean -fdx`, `git stash --all`, a request file that is a link,
  10,000 requests; the lines with a phone behind the same address beside each state of D14, against the parent. Independent
  method: a hostile fixture the builders did not write.
- **Lens C, the two-Mac run** (his second Mac is allowed by his word of 2026-12-01 for every phase of Shared Projects, under
  DEVELOPMENT.md "Talking to a real machine"). The OWNER is a HEAD harness launch on his Mac with its door published by
  REAL Tailscale Funnel on public 10000 only (`serve status --json` before and after, his 8443 entry byte-equal; if 10000
  is held the run stops and says so). The JOINER is one unsigned `--dir` package of HEAD made with the scheme NOT declared
  and a scratch bundle id, run on his second Mac from `~/tortie-p379-scratch` with a scratch profile, HOME, `TMUX_TMPDIR`,
  its bundled tmux on a scratch socket and `--use-mock-keychain`, the link handed by `open-url` through its inspector,
  `GMUX_PROBES=1` with `GMUX_HARNESS_SHARE_DIAL=127.0.0.1:<p>` naming a TCP forwarder there that dials one of the PUBLIC
  IPv4 addresses the public DNS answers for his public name (so the TLS SNI and Host stay the public name and every byte
  crosses the Funnel ingress); the project's remote a bare repository copied into that scratch folder and served there on
  127.0.0.1 over https with a run-made certificate; the stand-in `claude` under its bare name on a closed PATH there. It
  measures, each with its path said: join to setup done; the first pull's time and size; a take refused on the other Mac;
  Send keys to `<n> from …, sealed` (made-up canaries, searched for on both Macs as SEC does); **G10's delay**, the time on
  his Mac from his way-back pane's `sharing:keys` call to the first screen answer whose revision moved, 20 keys, middle and
  slowest, through Funnel (the path: his main → his door → Funnel → the second Mac's held request → its way-back door →
  its local pane → its next screen answer → Funnel → his door → his main → his pane), and the same over the tailnet (the
  forwarder pointed at his Mac's tailnet address instead), beside the forward echo (his key on the second Mac's pane to
  its changed screen) through Funnel. Nothing of his on either Mac touched; his far histories stat'd before and after;
  what was left listed and removed (`~/tortie-p379-scratch`, the scratch bundle id's preferences, saved state and cache);
  a search for the scratch bundle id finds 0.

Each lens says what it did that no builder did. A lens that returns nothing is needs_work.

## 13. Builders, disjoint files, and the integrator

### 13.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `contract` (FIRST) | `src/shared/ipc/sharing.ts`, `src/shared/shared-projects.ts`, `src/shared/types.ts` (`SessionMachine.shared.team` only), new `src/shared/{team,visible-text,received-keys}.ts`, `src/shared/workspace-target.ts` (D38 only), `src/shared/session-gates.ts` (D36 only), `src/renderer/session-manager/projection.ts` (only if a shared row still draws a refused verb), new `src/shared/__tests__/p379-contract.test.ts` |
| `manifest` | `src/main/manifest/{schema,store}.ts`, new `src/main/manifest/shared-projects-repository.ts`, new `src/main/manifest/__tests__/p379-shared-projects.test.ts`, and the schema-count tests (counts only, named) |
| `hub` | new `src/main/sharing/{hub,state-files,folder,command}.ts`, new `src/main/sharing/__tests__/p379-{hub,folder,command}.test.ts` |
| `door` | `src/main/pocket/door/{table,wire,limits,listener}.ts`, new `src/main/pocket/peer-server.ts`, `src/main/pocket/{bind,device-scope,invites,pairing}.ts`, new `src/main/pocket/__tests__/p379-door.test.ts`, new `src/main/pocket/door/__tests__/p379-peer-listener.test.ts`, and existing tests whose deps move (named) |
| `host` | `src/main/pocket/ipc.ts`, new `src/main/pocket/__tests__/p379-host.test.ts`, and existing host tests whose deps move (named) |
| `client` | `src/main/sharing/{client,store,sessions}.ts`, new `src/main/sharing/__tests__/p379-client.test.ts` |
| `sync` | new `src/main/sharing/{orchestrator,peer-door}.ts`, new `src/main/sharing/__tests__/p379-{orchestrator,peer-door}.test.ts` |
| `setup` | new `src/main/sharing/setup.ts`, new `src/renderer/sharing/{SetupSheet,RuleSheet}.tsx`, new `src/main/sharing/__tests__/p379-setup.test.ts`, new `src/renderer/sharing/__tests__/p379-setup-sheets.test.tsx` |
| `keys` | new `src/main/sharing/{keys,keys-env}.ts`, new `src/main/credentials/builder-keys.ts`, `src/main/credentials/index.ts`, `src/main/tmux/sessions.ts`, `src/main/machines/{exec-plane,context}.ts`, `src/main/sessions/create-local.ts`, `src/main/restore/restore.ts`, new tests `src/main/sharing/__tests__/p379-keys.test.ts`, `src/main/credentials/__tests__/p379-builder-keys.test.ts`, `src/main/tmux/__tests__/p379-secret-env.native.test.ts` |
| `wayback` | new `src/main/sharing/{wayback-door,wayback-client}.ts`, new `src/main/sharing/__tests__/p379-wayback.test.ts` |
| `wiring` | `src/main/capabilities.ts`, `src/main/sharing/ipc.ts`, `src/preload/sharing.ts`, its line in `src/preload/index.ts` if one moves, new `src/main/sharing/__tests__/p379-registrar.test.ts` |
| `team` | `src/renderer/app/{SessionDock.tsx,TerminalRegion.tsx,surfaces.ts,project-tabs-data.ts,session-focus.ts}`, new `src/renderer/app/TeamSection.tsx`, `src/renderer/state/{sessions-slice,layout,sharing-slice,subscriptions}.ts`, new `src/renderer/app/__tests__/p379-team.test.tsx` |
| `surfaces` | `src/renderer/sharing/{ShareSheet.tsx,JoinSheet.tsx,sharing-copy.ts,sharing.css}` (`sharing-copy.ts` FIRST), `src/renderer/state/notices-slice.ts`, `src/renderer/app/{Toasts.tsx,lazy-modals.tsx,modals.ts}`, `src/renderer/settings/{SharedProjectsSection,EnvPickerSheet}.tsx`, new `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` |
| `rules` | `build/conformance-pocket.mjs`, `build/ablation-p313.mjs`, `build/conformance-credentials.mjs`, `build/conformance-stopped-list.mjs`, new `build/assert-shared-folder.mjs` and `build/shared-folder-fixtures/**`, `build/assert-import-boundaries.mjs` |
| `probe` | new `build/p379/{probe-p379.mjs,share-at.mts}`, `build/p379/fixtures/{parent-share.json,graders.json}` (`parent-share.json` FIRST), `build/p313/hostile-client.mts`, and only if their deps move: `build/assert-door-only-adds.mjs`, `build/p316/vectors.mjs`, `build/p33311/ablation.mjs` (re-anchors) |
| integrator | `package.json` (`probe:p379`; `gate:sharedfolder` inside `build`), `build/verification-checks.mjs` (both classified), `build/assert-electron-teardown.mjs` (`HELPER_USER_FLOOR` 199 → 200), `CLAUDE.md` (the new gate's row; a `probe:p379` row; "Since Phase 379" sentences on the `conformance:pocket`, `conformance:credentials`, `conformance:stoppedlist`, `conformance:agents` and `conformance:machines` rows), `CHANGELOG.md` (§14), `build/background-fixtures.mjs` only if a new shape needs it, `docs/audits/contract-baseline.txt` (regenerated, every moved line named), any existing test in no builder's list whose deps move (named), this SPEC's §As built |

No file is in two lists. The seams are §7: `contract` writes §7.1 first and every builder builds against its text; `door`
writes §7.2 and `PocketPeerPort` (§7.3) first, `sync` implements it and `host` composes it; `host` writes the
`PocketSharingPort` additions first; `hub` writes §7.4's exports first; `client`, `wayback`, `keys`, `setup` and `sync`
write their exports (§7.5 to §7.8) first; `surfaces` writes `sharing-copy.ts` first. Named cross-builder lines: `sharing-slice.ts` (team) gains the sheet kinds `setup` and `rule` with `openSetupSheet(joinId)`
and `openRuleSheet(joinId)`, and `modals.ts` and `lazy-modals.tsx` (surfaces) export and mount `SetupSheet` and
`RuleSheet` (setup) on those kinds, as Phase 378's four sheets are; `SharedProjectsSection.tsx` (surfaces) calls
`openSetupSheet` for the join row's `Set up`;
`sessions.ts` calls `beginSetup` (setup) when an Orchestrator join is stored and reads `waybackSessions`/`waybackTargetOf`
(wayback) through `setWaybackSessions`, which `wiring` calls; `subscriptions.ts` (team) builds the joined notice's two
actions from `sharing-copy.ts`'s words (surfaces) and calls `sharing.sendKeys`; `peer-door.ts` (sync) reads `releaseFor`
(keys), `takeAsks`/`deliver` (wayback) and `Hub.page`/`propose` (hub).

### 13.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §0.1, §1, §4, your part of §5, §6, §7 and your rows of §9; run your
vitest and the gates §9.8 your files trigger, under sb.sh (the native test outside it, named); report every file, decision
(entry, research 147 or 148, the brief, the research of this phase, the spec, or new), command with exit code, load and
history stats. `contract` writes §7.1 exactly before anything else. `door` runs `phone-at.mts` and `share-at.mts` at its
tree before and after. `keys` runs `p379-secret-env.native.test.ts` outside the sandbox under one lock slot with a scratch
`TMUX_TMPDIR`. `rules` and `probe` write against §4 and §7 and run against the integrated tree before they report done;
`rules` proves every new arm red and every control green; `probe` proves its self-test red on each clause and may run its
own app run once, under the lock, and says it is not the verifier's.

### 13.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /`; `uptime`; `memory_pressure | grep percentage`; the two history stats.
2. `zsh /private/var/tmp/tortie-ops/sb.sh /private/var/tmp/tortie-wt/wt-p379 "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing src/main/manifest src/main/credentials src/shared src/renderer/sharing src/renderer/settings src/renderer/app src/renderer/state"`
4. Outside the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, one lock slot):
   `node node_modules/vitest/vitest.mjs run src/main/tmux/__tests__/p379-secret-env.native.test.ts`
5. `… sb.sh … "npm run conformance:pocket"`; then `"npm run conformance:pocket:hostile"`
6. `build/p378/phone-at.mts`, `build/p379/share-at.mts` and `build/p377/answers-at.mts` at HEAD and at `wt-p379-parent`
   (HEAD's files by absolute path), each `cmp` with its fixture
7. `… sb.sh … "node build/contract-inventory.mjs --out docs/audits/contract-baseline.txt"`; `git diff` of it, every line named
8. `… sb.sh … "npm run build"` (`gate:sharedfolder`, `gate:onlyadd`, `conformance:ios`, `gate:electron`, `gate:checks`, `gate:contract` inside)
9. `… sb.sh … "npm test"` (the four `/bin/ps` native files and the secret-env file outside it, named)
10. `… sb.sh … "npm run conformance:credentials"`, `"…:stoppedlist"`, `"…:agents"`, `"…:createanswer"`, `"…:shellenv"`,
    `"…:machines"`, `"…:manager"`, `"…:watcher"`
11. `… sb.sh … "npm run ablation:p293"` (its arms on `session-gates.ts` only, `P293_ONLY`); then `"npm run ablation:p313"`
    with `P313_ONLY` naming the new PR and WB arms and every arm the rules builder lists as re-anchored, ONE process; then
    the whole set in at most three `P313_ONLY` shards, started only while the 1-minute load is under 60 and run one after
    another otherwise (his Mac panicked during Phase 378's first build); say the arm count, the time and the load
12. `node build/p379/probe-p379.mjs --grader-self-test`, `--list-graders` and `--preflight` (sb.sh)
13. Under the lock, OUTSIDE the sandbox: `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p379-parent npm run probe:p379`
14. `git -C /private/var/tmp/tortie-wt/wt-p379 diff --stat 68e59e0b`; the Electron count with CLAUDE.md's command; the
    histories; `df -h /`

### 13.4 At landing: the files Phase 378.1 and Phase 378.2 also change

Nobody here rebases. The main session moves the tree at landing, and these files meet another phase's edits there:
`src/main/sharing/{client,sessions,store,ipc}.ts`, `src/shared/ipc/sharing.ts` and `build/conformance-pocket.mjs`
(378.1, building now), and `src/renderer/sharing/ShareSheet.tsx`, `src/renderer/settings/{SharedProjectsSection,
SettingsApp}.tsx` (378.2, after 0.119.0). The rules for that move: 378.1's `held-text.ts` and its tests stay whole;
`sessionsAnswerHolds`, `sessionAnswerHolds` and the label line keep 378.1's reading and this phase adds nothing there
(D35); the way-back client's names go through `sharedNameOf` then `visibleTextRefusal` (one line); `sharing:session`
answers 378.1's `SharedSessionPage` for a way-back session too, built by the way-back client from the door's page as
378.1's client builds it; CLAUDE.md's `conformance:pocket` row carries both phases' sentences. After the move, rows P1,
P2 and P3, `conformance:pocket`, its hostile client and 378.1's own rows run again before the commit.

## 14. The CHANGELOG items (under `## Unreleased`, Added)

- Share a project as an orchestrator: the Mac that joins brings the project's shared folder, clones its code and starts its own Claude Code orchestrator with one press, each Mac lists the other's sessions and who holds each phase, and a phase one Mac takes is refused on the other. Takes wait while your Mac is asleep
- Send keys gives a Mac that joined as an orchestrator the builder keys you choose, sealed to that Mac, and you can read its Claude Code sessions from your own list and type into them once its owner allows it. A key you sent cannot be taken back

## 15. What is NOT in this phase

- Moving a project's own working files into the shared folder; any tool install; any access to the project's remote but a
  clone over https; a third Mac.
- A real key of his sent anywhere; a key in a link, the folder, a log, the manifest, a crash report or an argv.
- The live byte stream (G11) and the door's 32-connection lockout (its own entry).
- Any change to the iPhone app or its frozen sets; any phone route; any change to `writes.ts` or the phone's eight writes.
- Rules changed by the second person, sent back (only his Mac changes rules); a queue that sends a take later while his Mac
  sleeps; a folder chooser for the clone; a sign-in check on the setup sheet.
- `message-limit 0` on his server, and argv stripped from exec errors (§17, their own entry).
- Phase 378.1's lines (D35) and Phase 378.2's Remote Access group.
- A release: only on his word.

## 16. Questions for him (the build proceeds on the defaults)

1. **Q1.** Phase 378.1 holds Phase 378's door names to `sessionNameRefusal`, which lets zero-width and other invisible
   characters through; this phase holds every new name to `visibleTextRefusal`. Default: 378.1 as queued, and a one-line
   follow-up moves 378's names to the same rule once both land.
2. **Q2.** Received key names follow an allow shape, and Claude Code's own sign-in variables (`ANTHROPIC_API_KEY`,
   `ANTHROPIC_AUTH_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN`) are never sent, because a sign-in is only that person's. Default: yes.
3. **Q3.** An Orchestrator link carries one more key, so a Mac on 0.119.0 reads it as "This is not a Tortie link." until it
   updates. Default: yes.
4. **Q4.** Only his Mac changes the rules; the second person's edits stay on their Mac. Default: yes.
5. **Q5.** The code lands in `~/<project>` (or `~/<project>-2`, or an existing clone of the same remote), with no folder
   chooser this phase. Default: yes.
6. **Q6.** Start needs the second person's own sealed Skip all permissions launch default and says so in one sentence
   otherwise. Default: yes. **Moved by Phase 379.1 (build/p3791/SPEC.md D1 to D7):** his answer of 2026-12-04, "yeah lets
   make it so and then cut 0.120": Start works either way, with the person's own launch defaults.
7. **Q7.** While his Mac sleeps a take answers "not answering" after 15 s; nothing queues it for later. Default: yes.
8. **Q8.** The setup's Claude Code row shows the installed version and never reads a sign-in (that would read the
   keychain). Default: yes.
9. **Q9.** Notes stay until their sender or recipient deletes them; the folder holds 1,024 state files. Default: yes.
10. **Q10.** The mode is chosen per invite on the share sheet; Settings draws it as a label, and a joined Mac is not
    switched between modes. Default: yes.
11. **Q11.** Phase 378.2 (after 0.119.0) moves the Shared Projects page into a Remote Access group and turns the door on
    from Share; this phase adds rows to the same two files, and whichever lands second rebases. Default: yes.
12. **Q12.** The project's watch is not re-planned when the folder is made: until the next launch each hub move costs one
    debounced refresh. Default: yes.
13. **Q13.** After the first Send keys the button reads Send again, which reads the values he has now and sends them;
    Tortie does not notice on its own that he replaced a key. Default: yes.
14. **Q14.** Cancelling the last Orchestrator link or removing the last Orchestrator Mac keeps the hub and the folder with
    their claims and notes; nothing deletes them in this phase. Default: yes.

## 17. Stated, not fixed (each for its own entry)

- **tmux's message log keeps every `-e` value for about 1,000 commands** (attack-keys X4, X5: on 3.7b and 3.6a, after
  `-u` and after the session ends), so today's envPassthrough values sit in his live server's log; `message-limit 0` keeps
  none. Not this phase's: no key of this phase travels in a command (D27).
- **An exec error carries every argument**, including a create that stalls past the 10 s bound (attack-keys T1:
  a 597-byte error holding a 31-byte value), and a failed create can still make the session after the client is killed.
  Today's envPassthrough values reach the renderer, `app.log` and the manifest's restore column that way.
- **Phase 378 as landed: with one pane typing, a phone behind the same public address cannot type** (attack-wayback
  lines.mts: 0 of 42 keys at 0 and 150 ms), because the joining client holds all three lines. This phase holds no more.
- A homoglyph name passes `visibleTextRefusal`; the badge and the Mac's own label beside it are the mitigation.
- `git stash --all` takes the folder into the project's stash, and once Tortie writes it again the person's `git stash
  pop` refuses until the folder is deleted.
- What SpecStory sends while a key is in its environment was never observed (its binary embeds telemetry exporters).
- Takes and notes wait while his Mac sleeps; a Mac he removed keeps its claims until he frees them.
- On an Orchestrator join with two of his panes open, the pane that did not change last is read once a second instead of
  held (D14), where a Sessions join at the parent holds both; the line count is the parent's.
- The hub and `.tortie-shared/` stay after the last Orchestrator link or Mac is gone (Q14).
- **The hub grows with every landed op and nothing packs or prunes it** (D3; lens B measured about 12 KB and 3
  loose files an op with a small state). Since the fix round a member's landed ops are held to a bucket of 600 that
  fills by one a second (`HUB_MEMBER_OPS_BURST`, `HUB_MEMBER_OP_EVERY_MS`), so a looping Mac adds at most about
  **2 GB on disk and about 260,000 files a day per member at a full state** under his profile (RESTATED by the
  second fix round from the reverify's measure: 24,576 bytes allocated and 3 files a landed op with 1,020 claims
  held, 2.14 GB and 261,000 files a day; the fix round's "about 1 GB" took an op's cost with a small state), where
  it could add about 29 GB and 7 million; a refused op costs no commit.
- **The way-back key echo is about one round trip longer than the forward one** (D32 as restated by the fix round:
  252 ms middle through Funnel against 139.5 ms).
- **A project on another volume than his profile** (an external disk, a disk image): a folder Tortie would take away (a
  stale request folder, a planted `state`, an old version) cannot leave the project in one rename (`EXDEV`), so by his
  ruling (a) it is LEFT where it stands, whole and never entered, said once in the log and not asked again in that run
  (row D8); old versions accumulate there until the folder is deleted by hand. A file is still removed, by one unlink
  of its name in the pinned window, which enters nothing (the third fix round).
- **A link a project process puts at the project's own folder BEFORE a run first resolves that project** (while Tortie
  is not running) is that first resolution's spelling, as a project opened through a link is: the shared folder is then
  made where the link points, only where none exists, and nothing there of anybody's is removed, moved or read
  (`disk.ts`'s header). While Tortie runs, such a link refuses every call (rows D10, T8).
- **A folder of Tortie's that a project process MOVES while a window is open in it** is worked in where it then
  stands, still inside the project, because a process confined to the project cannot move it out (`disk.ts`).
- **A file Tortie removes** is renamed into the trash at once and unlinked off main's thread: its name is free at once,
  its bytes stay under his profile until the queue reaches them (about 10,000 files a second).
- **A start that re-runs the unanswered requests it may (at most 64, D8)** makes an honest request asked in that
  moment wait behind them: 396 ms at a 2 ms run, 28.9 s at a propose's 450 ms through Funnel, past the command's 15 s
  wait (the third reverify's driver over the shipping `serveSpool`; his ruling of 2026-12-04), as 64 waiting requests
  already make it in steady state.
- **A quiet way-back answer waits for the next hold answer, at most `WAYBACK_QUIET_WAIT_MS` (3 s)**, and the next
  read waits behind it, so a change the second Mac's agent makes ON ITS OWN in that wait reaches his way-back pane
  late (CORRECTED by the third reverify, which refuted "nothing he sees moves": 416 ms middle, 2,279 ms p90 and 2,355
  ms worst through real Funnel, 3 of 16 changes over 1.5 s, against 685 ms worst on the forward pane; stated, not
  fixed, by his ruling of 2026-12-04, because sending it at once would take the second line his ruling (b) avoided).
  A screen his own keys changed, a list and every write's answer go up at once (his key to its changed screen 259.5 to
  290 ms middle through Funnel). After a hold answer that carried no ask, the next hold is
  asked once those answers' POST has landed, so an ask of his made in that moment waits up to one round trip more
  (his ruling (b)).

---

## §As built

Written by the integrator on 2026-12-03. The phase was specified and built on `68e59e0b`. The integrator's first run
(06:24 to 08:06, its record kept below where it still holds) was stopped by the main session during its
`ablation:p313` shards, which were ended and their scratch removed, and the main session moved the phase onto
origin/main **`3e87955d`** (0.119.0: Phase 378.1 `b7ed8aac`, Phase 378.3 `4733b95f`, the skills CLI's tar re-pin
`dace173a`, the README `25193cc8`, the release `3293d242`). The worktree is detached at `3e87955d` with this phase's
whole delta uncommitted; **`git diff 3e87955d` is the phase's delta**: 82 tracked files changed (9,027 lines in, 568 out)
and 53 new, this file and `build/p379/` among them. The parent is `wt-p379-parent` at `3e87955d`, built by the main session (exit 0);
every comparison with the parent below is beside that build. Nothing was staged, committed or stashed, and nothing was
written in `wt-p379-parent`. Every command but the `/bin/ps` tests and the app run ran under the history block
(`sb.sh`). Load is the 1-minute average. His histories read `741022 1796267056` and `23166 1790702242` at 08:50 and at
every reading to the end; they did not move.

### The move onto `3e87955d`: the seven files that held conflict markers

| File | How it was resolved |
| --- | --- |
| `CHANGELOG.md` | 0.119.0's released item kept whole, with its three links; this phase's two items (§14) under a new `## Unreleased` above `## 0.119.0`, no link |
| `CLAUDE.md` | the `conformance:pocket` row carries both phases: 378.1's trigger (`src/main/sharing/held-text.ts` among them, RN9) and its closing sentence, then this phase's trigger (the way back, the peer door, `startWaybackDoors`) and its "Since Phase 379" sentence |
| `build/conformance-pocket.mjs` | the header holds 378.1's paragraph, then Phase 379's; RN9's caller table keeps `held-text.ts` |
| `src/shared/ipc/sharing.ts` | the header holds 378.1's paragraph (`SharedSessionPage`, held names, written-out sentences), then Phase 379's; `sharing:session` answers 378.1's `SharedSessionPage` |
| `src/main/sharing/store.ts` | both header paragraphs; 378.1's `heldJoinNameOf` (D8) and this phase's block reader (`sharedOrchestratorOf`, `cloneFolderFor`, `pathTaken`) side by side; `sharedJoinOf` reads the name through `heldJoinNameOf` and keeps the `orchestrator` block only when it reads whole |
| `src/main/sharing/sessions.ts` | 378.1's `heldRowsOf` (D4, D7) kept, so an Orchestrator join's list is held by the same rule as a Sessions join's; the last-good-name prune kept, then the way back's sessions appended (`setWaybackSessions`) |
| `src/main/sharing/client.ts` | both header paragraphs and both imports (`heldSentence`, `COMMIT_ID`/`HubOp`). 378.1 wrote a screen's sentence out inside `withPollSlot`; this phase replaced that slot with `screenPoll` (D14), so the sentence is now written out in BOTH of its reads, the held one and the unheld one, inside the poll, so a shared poll is held once (378.1 D6). 378.3's `retireLine` is untouched: `hold` and `pull` are `read`s and `propose` and `answer` are `post`s through the one `exchange`, so every line this phase opens is given back only once the door closed it, with its 250 ms floor and `SHARE_LINE_CLOSE_MS` |

Every line `b7ed8aac` and `4733b95f` added to `client.ts`, `sessions.ts`, `store.ts`, `ipc.ts` and
`src/shared/ipc/sharing.ts` is in the merged files (read line by line); 378.1's `held-text.ts` and its tests stand,
with the one move below.

### What the move asked of this phase

| Item | What was done | Where |
| --- | --- | --- |
| 378.1's three stated direction marks (U+200E, U+200F, U+061C), "this phase's to refuse in names from a door, on the joining Mac's side only" | Refused in 378.1's one holder, `sharedNameOf`, AFTER the name rule passed (`holdsDirectionMark`, one code unit at a time, no pattern): the project's label, every row's name, the session page's name and the joins file's stored name, each of which already read through it. `src/shared/session-names.ts`, the phone's rename and its vectors do not move, and the Mac that shares is asked nothing new. 378.1's own `rlm` plant moved, ON PURPOSE, from `HELD_AS` to `REFUSED_KEYS` in `p3781-held-names.test.ts` (its N1 and its merged-list row), with a comment naming this phase; the held-text header's "Stated, not fixed" paragraph now says the marks are refused here | `src/main/sharing/held-text.ts`, `src/main/sharing/__tests__/p3781-held-names.test.ts`, new row I7 in `p379-integration.test.ts` |
| §13.4's one line: the way back's names through 378.1's holder, then this phase's | `heldNameOf` is `sharedNameOf(raw) ?? ''` then `visibleTextRefusal` (the WB5 anchor line unchanged), its own cut removed; `WAYBACK_NAME_FALLBACK` is 378.1's `SHARE_SESSION_NAME_FALLBACK` | `src/main/sharing/wayback-client.ts`; row I7 |
| 378.1's names item, carried by this phase's entry | Done by 378.1; nothing of this phase replaces `held-text.ts` | — |
| 378.3's line give-back | Every new route rides the one `exchange` (above); `p3783-door-close.test.ts` passes in the merged tree | — |
| The probe's parent | `SNAPSHOT` and the probe's two descriptions name `3e87955d` (its preflight already knew the parent by holding no `orchestrator.ts`) | `build/p379/probe-p379.mjs`, `build/verification-checks.mjs`, CLAUDE.md's `probe:p379` row |

Stated: the link's own `n` keeps Phase 378's rule (`projectNameOf`, `sessionNameRefusal`), so a link whose project name
holds a direction mark is still accepted and its Project and Into rows draw it; once joined, the stored name reads as
the link's folder token or the From (`heldJoinNameOf`), and the door's label replaces it when it passes. Refusing such
a link whole would make a join that works at the parent impossible.

### The seams the integrator reconciled (the first run's, kept on the new base)

Every file outside the integrator's own list is named, with who named the seam. Each still holds after the move (read
again against the merged code, and every row below ran green in the second run's battery).

| File | What moved | Why, and who named it |
| --- | --- | --- |
| `src/main/sharing/link.ts` (in no builder's list) | D18's one optional key `m`, exactly `o`, after `n` and before `e`; `JoinLink.flavor` present on an `m=o` link alone; a reason word `m` | Without it HEAD's own parser refused every Orchestrator link as "This is not a Tortie link." (the door and client builders). A link with no `m` reads with exactly Phase 378's fields (row P3, row I5) |
| `src/main/sharing/arrival.ts` (in no builder's list) | the arrival carries `flavor` and `into` for an `m=o` link the judge passed, `into` asked of a reader handed in (`intoFor`), so the module's four imports row K5 pins do not move and a Sessions link reaches no file | D18's Into row (the client and setup builders). Row I6 |
| `src/main/capabilities.ts` (wiring's) | `setJoinLinkReaders({ ownPublicName, intoFor })`, the folder by the join's own rule (`cloneFolderFor`) drawn `~/<name>`; `memberSeams.onJoinLeft`; the host's `folderLine`; `setRestoreBuilderKeys(builderKeysEnvFor)` | The Into row read a scratch path (the first run's probe run 2, OJ); Leave left the member cache (the sync builder); D6's line; the Phase 23 boundary (below) |
| `src/main/sharing/orchestrator.ts` (sync's) | `memberCloneReady` reads the joins again first; `folderLineFor` composes the Shared folder line from the folder's refusal or the rules problem | Setup's seam 1: an adopted clone (`~/p1` where the join recorded `~/p1-2`) would have had the state half written into the recorded folder until a relaunch. D6 names the line and no file composed it |
| `src/shared/ipc/sharing.ts` (contract's), `src/main/pocket/ipc.ts` (host's) | appended `SharedOpenInvite.flavor?` and `SharedOwnerStatus.folders?` (`SharedFolderLine`); `PocketOrchestratorPort.folderLine?`; `sharingStatus()` fills both only when an Orchestrator invite or Mac names a folder, so a status with no Orchestrator share is the parent's key for key | The surfaces builder: an open Orchestrator link with no Mac yet drew as a Sessions group, and D6's line never reached Settings or the share sheet. The line is read with the status, not pushed (stated) |
| `src/main/restore/restore.ts` (keys'), `src/main/restore/index.ts` (in no builder's list) | the restore's builder keys are asked of a hook capabilities hands in (`setRestoreBuilderKeys`), never imported; the local is named `builderKeysEnvFor` so `gate:sharedfolder` clause 3 still follows its answer to the create's `secretEnv` | `config/__tests__/boundary.test.ts` (Phase 23: the restore path reaches nothing under `src/main/config/`) was red: `restore.ts -> sharing/keys-env.ts -> config/confirm-record.ts`. Until it is handed in a restore hands no keys, which is the parent's restore |
| `src/renderer/state/subscriptions.ts` (team's), `src/renderer/app/__tests__/p379-team.test.tsx` (a row) | the review notice compares the join's id bare: main's event names the bare 16 hex, the window's joins `share:<16 hex>` | The first run's probe runs 2 to 4, RL's "the changed-rule notice was never read" |
| `src/renderer/sharing/SetupSheet.tsx` (setup's), `src/renderer/state/sharing-slice.ts` (team's), `src/renderer/app/lazy-modals.tsx` (surfaces'), `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` (U4's mount text) | after Start the main window opens the session Start made: `openStartedSession` asks the window's sessions again, opens the session's project tab (`addProjectPath`, idempotent) and puts the session in front; the Settings window passes no opener | The first run's probe run 4: main answered the joiner's team, and the joiner's window drew no dock, because main added the clone's project and a window lists projects only when it asks |
| `src/renderer/settings/SettingsApp.tsx` (in no builder's list) | `SharedProjectsSection` handed `onOpenLaunchDefaults={() => setSection('launch-defaults')}` | The surfaces builder's need 3 |
| `src/main/pocket/__tests__/door-listener.test.ts`, `src/main/pocket/door/__tests__/p378-listener.test.ts` | each forwarded request is asserted a phone's (`as DoorRequest`); nothing changes at run time | `DoorForwarded` (D11) failed the typecheck in three places |
| `src/main/sharing/__tests__/p378-client.test.ts` | `counts()` read through `ShareClient`; C8d's channel count 23 → 36 | `ShareClientLike` (D31's eight members) and §7.1's 13 channels |
| `src/renderer/sharing/__tests__/p378-surfaces.test.tsx` | S3: 31 → 34, 34 → 37, 76 → 79 | §6's Mode row, `Mode` `Sessions` `Orchestrator` |
| `src/main/harness/__tests__/p357-manifest-fault.test.ts` | `MANIFEST_OPERATIONS` 48 → 53 | D1's five members |
| `build/assert-hermetic-checks.mjs` (in no builder's list) | the hostile client's measured row 42,917 → 46,479 bytes | Measured green and direct (409 arms; the second run's npm output 46,562 bytes less npm's 83-byte header, the same 46,479). 2,673 bytes under the 49,152 ceiling: the next phase that adds hostile arms ends that gate through `exitWhenWritten` |
| `build/p379/probe-p379.mjs` (probe's) | its own clone of the served code is an awaited child (`gitServed`); before the team is read each copy's sessions move to the right-hand dock through the View menu's radio, clicked in main (`DOCK_RIGHT`); his release is read for SEC before RM; RM counts the Orchestrator Macs; TT counts the section's chrome words beside the whole; TT prints what each window and main hold (`ttDiag`); and (second run) `SNAPSHOT` names `3e87955d` | The first run's probe runs 1 to 5 (its record below) |
| new `src/main/sharing/__tests__/p379-integration.test.ts` | rows I5 (the `m` key), I6 (the arrival's flavor and Into) and, in the second run, I7 (the direction marks and §13.4's line) | The integrator's own seams |

### The integrator's commands, the second run (§13.3's order, on `3e87955d` plus the delta)

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h /`; `uptime`; `memory_pressure`; the histories | 0 | 54 GiB free; 74 % free; `741022 1796267056`, `23166 1790702242` | 08:50, 5.1 |
| — | the seven conflicts resolved (above), then `npm run typecheck` | 0 | 0 errors; import walls 0 violations over 1,514 files and 8,855 imports; no runtime cycle (5,443 edges); shared types OK | 20 s at 3.4 |
| — | the direction marks and §13.4's line (above); the three tests they reach (`p379-integration`, `p3781-held-names`, `p379-wayback`) | 0 | 40 of 40 | 1.8 s at 21 |
| 2 | `npm run typecheck` | 0 | 0 errors | 7 s at 16.3 |
| 3 | vitest over `src/main/pocket`, `src/main/sharing`, `src/main/manifest`, `src/main/credentials`, `src/shared`, `src/renderer/sharing`, `src/renderer/settings`, `src/renderer/app`, `src/renderer/state` | 1 | 331 of 332 files, 7,652 of 7,653 tests; the one failure `process-table.native.test.ts` (`/bin/ps`, refused by the sandbox; green outside, row 9) | 51 s at 14.8 to 15.4 |
| 4 | `p379-secret-env.native.test.ts`, OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or `TERM_PROGRAM`, `TMPDIR` a short scratch folder under `/private/var/tmp`), slot `electron.lock` taken and released | 0 | 12 of 12 (TE1 to TE6 on 3.7b and 3.6a); no socket and no process left | 3.7 s at 12.5 |
| 5 | `conformance:pocket`; `conformance:pocket:hostile` | 0, 0 | 227 rules, 32,834 checks; 409 arms (OR0 to OR9 among them), 46,479 bytes direct (46,562 through npm less its 83-byte header) | 25 s at 10.1; 31 s at 9.2 |
| 6 | `phone-at.mts`, `share-at.mts`, `answers-at.mts` at HEAD and at `wt-p379-parent` (`3e87955d`), HEAD's files by absolute path, `cmp` | 0 ×6 | every output `cmp`-equal to its fixture at both trees: `8fbea9fd…5888` (3,168 B), `55bbe2a9…b35c` (4,565 B), `5ac53723…d445` (8,570 B): the phone, a Sessions share and Phase 377's answers are the new parent's byte for byte, and the new parent's the old one's | about 1 s each at 5.5 |
| 7 | `contract-inventory.mjs --out docs/audits/contract-baseline.txt`; `git diff 3e87955d` of it | 0 | moved, and nothing else: `[ipc.invoke.channels]` 274 → 287 (`sharing:acceptKeys`, `acceptRules`, `confirmGive`, `keyNames`, `lowerGive`, `proposeGive`, `review`, `sendKeys`, `setKeyNames`, `setup`, `start`, `team`, `writeMarks`); `user_version` 20 → 21 (`min_compatible_version=13` unmoved); `[sqlite.migrations]` 20 → 21 + `021-shared-projects`; `[sqlite.schema]` 13 → 14 objects + the `shared_projects` table (no index line) | 1 s |
| 8 | `npm run build` | 0 | `gate:sharedfolder` PASS (6 clauses over 1,514 files, 79 fixtures in 6 files, 14 of 14 ablations, 8 of 8 controls, 1.16 s); `gate:electron` 200 reach the helper against the floor of 200; `gate:checks` 306 scripts classified; `gate:urlscheme` PASS (8 clauses, 54 attacks, 17 controls); `conformance:ios` PASS (55 rules); `gate:onlyadd` PASS (4 frozen sets, 646 requests replayed, today's wire equals build-13, no freeze); `conformance:harnessprobes` PASS; stapler; `gate:contract` byte for byte | 52 s at 4.8 to 5.5 |
| 9 | `npm test` | 1 | 1,308 files: 1,299 passed, 4 failed, 5 skipped; 25,678 tests: 25,637 passed, 5 failed, 36 skipped. The five are the environment's: `process-table.native`, `ps.native` (2), `p269-env-names`'s "kills a shell" (the sandbox refuses `/bin/ps`) and `preview/protocol.test.ts` (a `TMPDIR` through a symlink); the secret-env file skipped itself (no `/bin/ps`) | 93 s at 10 to 11 |
| 9 | those four files and `p379-secret-env.native.test.ts` OUTSIDE the sandbox (as row 4, `TMPDIR` spelled through `/var`), slot `electron.lock` | 0 | 5 files, 58 of 58 | 3.8 s at 8.0 |
| 10 | `conformance:credentials`, `:stoppedlist`, `:agents`, `:createanswer`, `:shellenv`, `:machines`, `:manager`, `:watcher` | 0 ×8 | credentials 16 files, 80 of 80 ablations; stoppedlist 16 rules over 1,511 files, 284 ablations and a control; createanswer 6 rules over 735 files, 81 ablations; manager 72 rules, 2,920 checks; agents, shellenv, machines, watcher PASS | 44 s, 6 s, 6 s, 1 s, 1 s, 24 s, 2 s, 4 s at 7.1 falling to 4.2 |
| 10 | and, for the files the phase moved that their rows name (`create-local.ts`, `restore.ts`, `tmux/sessions.ts`, `pocket/bind.ts`): `conformance:terminal`, `:ownwords`, `:handback`, `:diagnostic`, `:usage` | 0 ×5 | terminal 9 rules, 90 of 90 ablations, 33 controls; ownwords 10 clauses, 97 self-tests; handback PASS; diagnostic 35 clauses, 174 attacks, 47 controls; usage 12 rules, 53 of 53 | 2 s, 2 s, 1 s, 1 s, 21 s at 8.7 to 10.9 |
| 11 | `ablation:p293`, `P293_ONLY=11,12,G2a` (its arms on `session-gates.ts`), `P293_SCRATCH` in scratch | 0 | 3 of 3 red on their own rules (11 on G1, G2; 12 on G1, G2, E1; G2a on G1, G2, P1, P2); clone restored by sha256 and removed | 10.2 s at 4.4 |
| 11 | `ablation:p313`, `P313_ONLY` the 24 new arms (PR1a to PR10a, WB1a to WB6a, DS1m, DS3m, DS6m, DS9m) and the re-anchored `D4e`, ONE process, `P313_SCRATCH` in scratch | 0 | base: 16 checks green; 25 of 25 red on the rule that owns them (15 also on the `orchestrator` check; PR1a also SU5, AF2, NS1, RN1; PR2a also PR3; DS6m also PR4); every clone file restored by sha256; the clone gone | 630.2 s at 5 rising to 106 (his other sessions) and falling to 11 |
| 11 | the whole set, 933 arms read by text (`n: '…'`, the id alone), round robin into three `P313_ONLY` shards of 311, each its own clone under its own `P313_SCRATCH`, started together at 09:19 at load 8.7 | 1, 1, 1 | each base 16 checks green; 929 of 933 red on the rule that owns them and every check they name (310, 310, 309); the four that are not are the four Phases 377 and 378 recorded at their parents: `X1a` (red on NS8, not X1), `R2i` (NS2, not R2), `SU04c` and `SU04k` (SU1, not the `return` check); every clone file restored by sha256 and each clone gone | 5,412.5 s, 5,342.2 s and 5,314.8 s (09:19 to 10:50), load 8.7 at the start, up to about 40 (his other sessions), 4 at the end |
| 11 | those four at the PARENT, its own `ablation-p313.mjs` and tree (`wt-p379-parent`, `3e87955d`), `P313_SCRATCH` in scratch | 1 | each fails there exactly as at HEAD: `X1a` red on NS8, `R2i` on NS2, `SU04c` and `SU04k` on SU1 without `return`: not this phase's; the parent's tree untouched (`git status` clean) and the clone gone | 131.7 s at 3.4 to 3.8 |
| 11b | the integrator's seam ablations (`scratch/p379/integrator/ablate-seams-2.mjs`, an APFS clone removed at the end) | 0 | base green, a comment control green; `m` dropped from the keys red on I5 and I6; any `m` value red on I5; the Into reader asked for every link red on I6; the flavor dropped red on I6; the review compared unnormalized red on D21b; the direction-mark clause dropped red on I7 and 378.1's N1; one mark left out of the set red on I7; the way back's own trim in place of 378.1's holder red on I7; `restore.ts` importing the keys leaf again red on `boundary.test.ts`; after green | 20 s at 9.5 |
| — | every arm of every ablation script read as text by the integrator's own anchor reader (`scratch/p379/integrator/anchors-all.mjs`, the TypeScript parser, never an import), each `from` counted at HEAD and at the parent | 0 | `ablation:p313` 933 arms, 0 missing or newly ambiguous; 31 scripts read; one arm missing at BOTH trees, `ablation:p293`'s 17 (pre-existing) | 1 s |
| — | CLAUDE.md's growth guardrail, "scan for duplicated 10+ line blocks": every window of 10 non-blank, non-comment lines of the phase's 72 changed or new production files under `src/` against every production file under `src/` (`scratch/p379/integrator/dupes.py`), at HEAD and at the parent | 0 | 4 file pairs at HEAD, the same 4 at the parent (`hooks.ts` ~ `bind.ts`, `flags.ts` ~ `types.ts`, `SessionDock.tsx` ~ `SessionStrip.tsx`, `ShortcutsOverlay.tsx` ~ `EnvPickerSheet.tsx`): the phase adds no duplicated block | 1 s |
| 12 | `--grader-self-test`, `--list-graders`, `--preflight` (sb.sh, `node`) | 0, 0, 0 (2 with no parent named) | 19 graders, 95 clauses each red on a broken reading, every arm UNREADABLE on a reading missing what it needs; 114 lines listed; the preflight passes with `P379_PARENT_CHECKOUT=wt-p379-parent` (no `orchestrator.ts` there, `out/` current) and refuses without it | 0 s each |
| 13 | `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p379-parent npm run probe:p379` ONCE, outside the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or `TERM_PROGRAM`, `TMPDIR` in scratch, `NPM_CONFIG_UPDATE_NOTIFIER=false`, `P379_KEEP=1`), slot `electron.lock` taken and released | 1 | 18 passed, 1 failed (WB's last clause), 0 unreadable (below); his census unchanged around both named launches; his histories unmoved | 244 s at 3.4 to 5.7 |
| 14 | `git diff --stat 68e59e0b` (and `3e87955d`); the Electron count; the histories; `df -h /` | 0 | `68e59e0b`: 89 files changed, 12,180 in, 621 out (378.1, 378.3 and the release among them); `3e87955d`: 82 files changed, 9,027 in, 568 out, and 53 new; Electrons: his Tortie (802) and other apps' crash handlers alone, none of this run's; no process, socket or short scratch folder of this run left; histories `741022 1796267056`, `23166 1790702242`; 46 GiB free | 11:00, 21 (his) |

### The app run, `probe:p379`

**The first run's six runs (on `68e59e0b`, kept as the record).** One at a time, each under one lock slot, outside
the sandbox with a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` in scratch and no
`TERM_SESSION_ID` or `TERM_PROGRAM`, his census read before and after the two launches that name a socket (no change
every time), his histories unmoved across each. Runs 3 to 6 had `NPM_CONFIG_UPDATE_NOTIFIER=false` (runs 1 and 2 went
through `npm run` with a fresh HOME, so npm's update notifier wrote its mark there and asked its registry).

| Run | Arms | What it found | What moved before the next |
| --- | --- | --- | --- |
| 1 | stopped at 120 s, 3 unreadable | the run's own `git clone` of its https server never answered | the clone made an awaited child |
| 2 | 12 passed, 4 failed, 3 unreadable, 551 s | OJ: Into read the scratch path; TT, TK: no dock read; RL: no review notice; WB: his keys after the raise did not land; RM: the Sessions Mac counted, no strip; SEC: his release read after Remove | Into drawn `~/`; the review id; the probe's dock, SEC and RM readings |
| 3 | 16, 2, 1; 384 s | OJ, RL, WB, SEC pass; TT, TK, RM's strip still read no team | the probe prints `ttDiag` |
| 4 | 16, 2, 1; 378 s | his dock draws the team; the joiner's window has NO dock while main answers its team | the window opens the session Start made |
| 5 | 18, 1, 0; 225 s | every arm but TT's word clause | TT counts chrome words |
| 6 | 18 passed, 1 failed (WB's last clause), 0 unreadable; 245 s at 3 to 9 | WB: "after the raise his keys land in the stand-in's own log" | — |

Run 6's printed values: DL middle 58 ms, slowest 64 ms (path loopback); TT 6 chrome words of 37 and 6 of 38; RC 200
rounds, exactly one `done` each; CU 50 commits caught up; SEC 3 canaries, 0 hits in 2,131 files, the logs, the
manifests, 21 processes, both mains' answers, tmux's environment and 1,001 message lines and the joiner's crash dump
(1,519,216 bytes), found in his sealed release and the joiner's slot only.

**The second run, on `3e87955d` (the run the verifiers start from).** ONE run, 244 s at load 3.4 rising to 5.7
(10:52 to 10:56): **18 passed, 1 failed, 0 unreadable**, the same verdict as the first run's last. PA, H0, OS, WR, OJ, KS, ST, TT, TK, RC, CU, RL, DL, WL, RM, SEC, PH and RUN passed;
WB failed on its last clause, "after the raise his keys land in the stand-in's own log". Its world is kept for the
verifiers (`P379_KEEP=1`): `scratch/p379/integrator/probe-tmp/gmux-p379-wt-p379-72219/p379` (the stand-ins' logs under
`standin/`), its report `scratch/p379/integrator/probe-out/probe-p379.json`, its log `scratch/p379/integrator/
probe-run.log`.

Printed and read: DL twenty keys, middle 68 ms, slowest 90 ms (path loopback: his main, his door, the relay, the second
Mac's held request, its way-back door, its pane, its next screen answer, back); WR five hub moves, 10 project refreshes
before the relaunch (2 a move) and 0 after (D16's stated cost, its first half); CU the line cut 15.4 s while his Mac made
50 commits, caught up 8.8 s after; RC 200 rounds, exactly one `done` each, 58.1 s; TK `555 is yours`, then refused held
by the joiner's label, both docks within 230 ms; TT his section `orchestrator` with Phases, 6 chrome words of 37, the
joiner's section headed by his Mac with `p379-rec` and `p379-std`, 6 of 38; SEC 3 canaries, 0 hits in 2,136 files, both
logs, both manifests, 21 processes (0 command lines, the stand-in session's environment alone), both mains' answers,
the joiner's tmux environment and 1,001 message lines and its main's crash dump (1,598,432 bytes), each canary found in
his sealed release and the joiner's sealed slot only, opened in their own mains; WL the joiner listened on 127.0.0.1
alone, as the parent's joiner did, and no Tailscale ran for it; RM his Remove refused the joiner's hold, its strip and its
command said his Mac is not answering (`code 2`, 228 ms), his section went and he was told the Mac keeps its keys.

**WB, read closer (the integrator's diagnostic, added to the probe after the first run's flake).** After the raise the
window sent THREE keys writes, each answered `done` by the way back in 26 to 27 ms; the joiner's stand-in read exactly
three bytes, `p`, `9` and `w` (128.6 ms then 51.8 ms apart), and never `3` or `7`. So every write the window sent landed,
and the two digits between were never sent as keys. The pane (Phase 378's `key-map.ts`, unchanged by this phase) routes
a digit typed while its picture says `asking` as a PRESS (`pressedMarker`, or the hold behind a digit whose offer is
being read, dropped with "The question on this session changed…" when the turn moved), and WB's own stand-in drew a
permission question and fired its `PermissionRequest` hook earlier in the arm (then `Stop`). Which of those held the two
digits is not yet read: after this run the probe's WB diagnostic also records the `sharing:choose` and `sharing:paste`
answers, the strip's two sentences for a key not sent, and the row's status (not run again: the brief asks for ONE run;
the self-test still passes, 19 graders, 95 clauses). It is the verifiers' and the fix round's: either a probe that types
digits into a session the second Mac still reads as asking, or a pane that drops digits it should send.

### Stated, not fixed (for the verifiers and the fix round)

- **WB's last clause, red in 3 of 6 full runs** (the first run's 2 and 6, this run's one): his keys after the raise
  land but for two digits the window never sent as keys (above). DL's twenty keys, typed 1.5 s apart, land every time.
- ~~**D1's member row is never written.** No builder writes `shared_projects` with role `member` when a join is stored (the
  joiner's manifest holds no such row in the app run). Nothing reads it this phase; the verifiers rule whether D1's member
  half is owed (the first run's reading, unchanged).~~ **Ruled by the second fix round: D1's member half is STRUCK** (D1,
  and "The second fix round" below): no caller writes a member row, and the spec no longer says one is written.
- **A re-join refused by the old marker.** Re-joining a project whose clone carries a previous join's
  `.tortie-shared/.tortie` is refused by D2 (the share id is per join) until the folder is deleted (the hub builder).
- **`settleSecretEnv`** (`src/main/tmux/sessions.ts`) ends the session it made a moment earlier, by its `$`-id, when a
  key did not reach it, and the create throws: the keys builder's reading is that the session was never shown and the
  create answered no session (Phase 360's rule). It sits beside "Tortie never ends a session on its own" for the verifiers.
- **`SHARE_KEYS_INFO` stays in `src/main/sharing/keys.ts`**, against D24's "declared once, in `door-crypto.ts`": no
  builder owned that file, the door never derives or opens a release (D25), and naming it in `src/main/pocket/` would put
  the one string that opens a builder key in the domain PR9 keeps it out of. The five HKDF infos stay distinct literals.
- **The way back posts its list after every hold answer that carries no ask** (`serve([])` reads as a loop starting):
  about one `POST /v1/answer` each 12 s per idle Orchestrator join.
- **The Shared folder line is read with the status**, not pushed: a rules problem appears at the next status read.
- **Open Launch defaults from the main window** opens Settings at the page it last showed (setup's seam 4, as Phase
  378's Open Phone).
- **The link's own `n`** keeps Phase 378's rule, so a project name holding a direction mark still draws on the join
  sheet's Project and Into rows (above).
- **§6's Settings count**: its word list adds up to 34, over its own ≤ 33 (the surfaces builder); the brief's ceiling, 36,
  holds.
- **The team section lives in the right-hand dock alone**, as Phase 378's Shared with section does; a person whose
  sessions are on top sees neither (TT reads the dock after moving the sessions there).
- **The setup's progress line** says `<git's byte figure>, into <folder>` and never `of <y> MB` (git prints no total;
  research 35 §3.10).
- **Pre-existing, not this phase's**: `ablation:p293`'s arm 17 anchors on a line of `src/renderer/app/session-actions.tsx`
  found neither at HEAD nor at the parent (the integrator's anchor reader, every arm of every ablation script read as
  text); `X1a`, `R2i`, `SU04c` and `SU04k` of `ablation:p313` fail at the parent exactly as at HEAD (Phases 377 and 378
  recorded them).

### The menus, for the commit body

Added: `Send Keys` in a `Shared with` row's native menu (his Mac, `SessionDock.tsx` through `ui:popupMenu`), for a Mac
that joined as an orchestrator, after `Read and write` and before `Remove…`. Unchanged: the File menu, a project tab's
menu and the + menu (Share Project… opens the sheet with Mode). The other Mac's session rows in the team section open
the shared session's own menu, Phase 378's copy rows alone; the Phases and release rows have no menu and no gesture.
Settings gains no section.

### What could not run, and why

`smoke`, `smoke:t1` and `smoke:t3` (the main session's); every `package` script (the main session's at landing; lens
C's one copy is the verifiers'); `conformance:resume:capture` and `conformance:resume` (they start real agents; their
trigger is `src/main/restore/**`, which moved); lens C, the two-Mac run (the verifiers'); `ablation:p33311` (no anchor of
it moved: the integrator's anchor reader found every arm of every ablation script where the parent finds it but
`ablation:p293`'s arm 17, missing at both); the four `/bin/ps` files and `preview/protocol.test.ts` inside the sandbox
(run outside it, green).

### The fix round

Written by the fixer on 2026-12-03 (12:56 to its end), on `3e87955d` plus the delta, the fix run ONCE over the three
lenses' verdicts: lens A (the parent, the phone and the share, re-derived) approved with one nit; lens B (the attack)
and lens C (the two-Mac run) needs_work. Every major and minor is fixed, and every nit; nothing was dropped. Every
command that read or wrote the worktree ran under the history block but the app run (outside it, as it must, under
one lock slot); outside it ran only `uptime`, `df`, `memory_pressure`, the history stats, `ps` for the Electron count,
`lock.sh` and reads and writes of the fixer's own scratch folder. His histories read `741062 1796317348` and `23166
1790702242` at the start (12:56) and at every reading to the end; they did not move. Load is the 1-minute average.

**What each lens found, and what was done.**

| Lens, finding | Severity | The fix | Its row, rule or arm |
| --- | --- | --- | --- |
| B: a way-back screen's or page's SENTENCE reached his strip as the second Mac wrote it (bidi, controls, line marks), where Phase 378.1 writes a forward one out; the one scenario a lens read as WORSE than the parent | major | `WaybackShareClient.screen` and `.scrollback` answer `{ ...raw, sentence: heldSentence(raw.sentence) }`, 378.1's own writer, so a way-back strip says what a forward one does | row W15 (378.1's planted sentences come back as 378.1 writes them; a 1,000-unit one cut back to 1,000; an honest one byte for byte); `conformance:pocket` WB7, its self-test two plants and a control; `ablation:p313` `WB7a`, red on WB7 and the `orchestrator` check |
| B: `bin/shared status` printed another Mac's label with `echo`, which `/bin/sh` and `/bin/dash` expand, so a label holding `\033[31m` printed a real escape into his terminal | major | every line that holds a value is `printf '%s'`; `echo` prints only Tortie's fixed words | row C9 under `/bin/sh` and `/bin/dash` (a label holding `\033`, `\a` and `\c` printed as written in the claim and note lines, no byte below a space but the line ends; no `echo` in the text prints an expansion) |
| B: the probe review's hub reader passed a string `input` beside `encoding: 'buffer'`, which spawnSync refuses, so TK and RC read UNREADABLE on every run | major | the input is a Buffer; the reader is ONE function, `hubClaimsVia`, and `--preflight` drives it over a scratch bare hub of two claims made with git's own plumbing (removed in a `finally`) and refuses the run if it does not read both | `--preflight`; the probe run below (TK, RC) |
| B: a pull of up to 64 pages of 4,096 files was written synchronously on main before D5 or D6 was asked | minor | `pulledTreeProblem`: the tree as it would be kept is held to D5 (1,024 state files and his hub's own two, 16,384 bytes each, 4 MiB and their room) and D6 (`rulesProblem`) before the cache, `tree.json` or the folder is written, refused whole, one log word a join; and a pull that grows past twice a whole tree stops before its next page | row Y14 |
| B: every landed op is a commit, none packed or pruned: about 29 GB a day at the hub's own pace | minor | a bucket of landed ops per member, `HUB_MEMBER_OPS_BURST` 600 filling by one a second (`HUB_MEMBER_OP_EVERY_MS`); past it `refused busy`, never ledgered; a refused op costs nothing. The cost stated in §17: about 1 GB and 260,000 files a day at most per member (restated by the second fix round from the reverify's measure: about 2 GB on disk and 260,000 files a day at a full state) | row H15 |
| B: 10,000 waiting requests were refused in ONE tick, holding main 3.1 s | minor | at most `SPOOL_REFUSALS_PER_TICK` (64) refusals a read; the rest at the next reads, a request apart | row F10 (one read refuses 64 and no more; every request is answered in the end) |
| B: the two checks that keep a door's paths inside the joining Mac's folder could each be removed with every row green | minor | a row for each: `pullPageOf` (its files and its `next`) and `materialize` over a climb, an absolute path, a NUL, a dotted rules part and the other half | rows Y13 and F13; each mutation now red (below) |
| B: SEC's at-create read of tmux's message log found no control line | minor | the window lists the session from its manifest row BEFORE tmux's keyed create runs (its `update-environment` listing goes first), so the log is now read until the create's own `GMUX_SESSION_ID=<id>` line is in it, at most 15 s; the reading is one pure function, `atCreateOf` | the self-test drives `atCreateOf` over three recorded logs; the probe run below (SEC) |
| B: a propose decided, or an answer delivered, while a Remove landed was answered 404 | nit | a peer POST the port answered leaves marked `acted` BEFORE refusal 7, as a phone's write does after its act (D11); refusal 7 stays a read's | row R7 (a propose and an answer answered while the row is removed leave acted; a pull is still refused); `conformance:pocket` PR3's driven case and plant; `ablation:p313` `PR3c`, red on PR3 and the `orchestrator` check |
| B: a `state` replaced by a real folder made every later version fail; a request that is a folder left a `.taken` folder for good | nit | `materialize` takes away a `state` that is not a link before swapping the new link in (NEVER `rules`, his real folder on his Mac: a `rules` that is not a link still refuses the version, and nothing of his is touched); the spool's drop and sweep take folders too, following no link | rows F11 and F12 |
| B: the preflight passed with no tmux on PATH; `printed.ttDiag` named the joiner's label, this Mac's host name | nit | the preflight refuses with no `tmux` on PATH; `ttDiag` prints the label's hash alone | `--preflight`; the probe run below |
| C: from a fresh profile, Start pressed in Settings made the orchestrator and the main window drew it nowhere | major | main tells every window once when Start made a session (`sharing:started`, `onStarted` in `setup.ts`), and the MAIN window opens it (`openStartedSession`: its project's tab, the session in front) whichever window pressed Start; the sheet's own opener prop is gone | rows S5 (told once for three presses), I5 (the event reaches every window and its stop), U4 (the mount and the subscription) |
| C: Open Launch defaults opened Settings on its last page | minor | `settings:openWindow` takes an optional closed word, `launch-defaults` or `phone` (`settingsSectionOf`, compared exactly), and the button names `launch-defaults` | rows V5 and the Phase 362 settings window file's new row |
| C: the way-back key echo was about 112 ms longer than the forward one, past D32's "one leg" | minor | D32 RESTATED with lens C's numbers; a second POST lane was NOT built, because with a forward pane open it would wait for a line and dial a new one, slower than today, or take the line a phone keeps (D14) | D32, §17 |
| C: Make link's sheet said `Shared folder made` before main had made it; a link taken back was said nowhere once the sheet closed | minor | main's status names the folder `making` from his press until its hub is made or refused, so the row is running until then; and `sharing:takenBack` raises `Link to <name> taken back: shared folder not made.` (9 words) in the main window | rows O10 (making until the word; told once, by name, only for a link it took back) and U9 |
| C: an idle Orchestrator join posted its list after every empty 12 s hold, so it held 3 lines with one pane (D14: 2) and 1 to 2 with none (D14: 1) | nit | the hold loop marks its first answer and its first after holds that failed as a loop start (`serveAsks`' fourth argument, `fresh`); an answer that only carries no ask no longer is one | row W9 (three empty holds a hold apart post nothing) |
| A: Settings' `Read` / `Read and write` restyled for a Sessions share, unannounced | nit | KEPT as a deliberate fix of Phase 378's bare control and NAMED: §8, `SharedProjectsSection.tsx`'s header, and the commit body (the menus are unchanged) | §8 |

The two items the integrator stated that this round fixed: "the way back posts its list after every hold answer that
carries no ask" (lens C's nit, above) and "Open Launch defaults from the main window opens Settings at the page it last
showed" (lens C's minor, above).

**Files changed by the fix round** (every one already in the phase's delta but the first six): new
`src/main/sharing/__tests__/p379-fix-round.test.ts` (Y13, Y14); `src/main/settings/{window,ipc}.ts`,
`src/shared/ipc/app.ts`, `src/preload/index.ts` and `src/main/settings/__tests__/p362-settings-quitting.test.ts` (in no
builder's list: the Settings section a press may name); and `src/main/sharing/{wayback-client,wayback-door,command,
folder,hub,orchestrator,setup,ipc}.ts`, `src/main/pocket/{peer-server,ipc}.ts`, `src/main/capabilities.ts`,
`src/shared/ipc/sharing.ts`, `src/preload/sharing.ts`, `src/renderer/sharing/{SetupSheet,ShareSheet}.tsx`,
`src/renderer/sharing/sharing-copy.ts`, `src/renderer/app/lazy-modals.tsx`, `src/renderer/state/subscriptions.ts`,
`src/renderer/settings/SharedProjectsSection.tsx` (its header), the rows' test files
(`p379-{wayback,command,folder,hub,setup,registrar}.test.ts`, `p379-{door,host}.test.ts`,
`p379-{surfaces,setup-sheets}.test.tsx`), `build/conformance-pocket.mjs` (WB7, PR3), `build/ablation-p313.mjs`
(`PR3c`, `WB7a`), `build/p379/probe-p379.mjs`, `build/verification-checks.mjs` (its `probe:p379` comment: the
preflight now starts git), `CLAUDE.md` (the `conformance:pocket` and `probe:p379` rows) and this file (D32, §8, §9.2,
§9.3, §17, this section).

**The fix round's commands** (sb.sh unless said; load the 1-minute average):

| Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- |
| the six first files' vitest (`p379-{wayback,command,folder,hub,fix-round}`, `p379-door`), then `p379-wayback` twice more | 1, 1, 0 | first 93 of 94 (W15 asked a 5,000-unit sentence the shape refuses whole, as it refuses a forward one; the row was wrong, not the code), then a page with no reason the shape refuses (the row again), then 18 of 18 | 24 s at 4.6; under 1 s |
| `npm run typecheck` (three times) | 0, 0, 0 | 0 errors; import walls 0 violations over 1,514 files and 8,856 imports; no runtime cycle | 18 s at 4.9 |
| vitest over `src/main/pocket`, `src/main/sharing`, `src/main/manifest`, `src/main/credentials`, `src/shared`, `src/renderer/sharing`, `src/renderer/settings`, `src/renderer/app`, `src/renderer/state` and `src/main/settings` | 1 | 343 of 345 files, 7,866 of 7,868 tests: `ipc-invoke-closure` (the preload spelled `settings:openWindow` twice in a ternary: made one `invoke`, then that file and `ipc-single-bridge` 14 of 14) and `process-table.native` (`/bin/ps`, refused by the sandbox) | 48 s at 3.9 rising to 6.5 |
| `npm run conformance:pocket`; `npm run conformance:pocket:hostile` | 0, 0 | 228 rules (227 and WB7), 32,904 checks, every PR and WB self-test plant red and every control green; 409 arms, 46,562 bytes through npm (unchanged) | 22 s at 6.0; 30 s at 5.3 |
| the integrator's anchor reader over all 31 ablation scripts (as text, the TypeScript parser) | 0 | `ablation:p313` 935 arms, 0 missing or newly ambiguous; every script as the integrator found it (`ablation:p293`'s arm 17 missing at both trees, pre-existing) | 1 s |
| `P313_ONLY=PR3c,WB7a,PR3a,PR3b,WB5a,WB4a,WB2a,WB1a,WB6a npm run ablation:p313` (`P313_SCRATCH` in scratch), ONE process | 0 | base 16 checks green; 9 of 9 red on the rule that owns them alone, measured as a delta (`PR3c` on PR3 and `orchestrator`, `WB7a` on WB7 and `orchestrator`, and the seven older arms on the files this round edited as before); every clone file restored by sha256, the clone gone | 238.7 s at 3.0 rising to 18 |
| `scratch/p379/fixer/mutate-paths.mjs`: lens B's V2 (materialize's per-file check out) and V4 (`pullPageOf`'s `isTreePath` out) in the worktree, each file put back by sha256 in a `finally` | 0 | V2 red on F13 and V4 red on Y13 (both were green under lens B), a control comment green; both files byte for byte after | 2 s at 21 |
| `npm run build` | 0 | `gate:sharedfolder` PASS (6 clauses over 1,514 files, 79 fixtures, 14 of 14 ablations, 8 of 8 controls); `gate:electron` 200 against the floor of 200; `gate:background` 4 starters, each ended in a `finally`; `gate:checks` 306 scripts, 1,309 test files; `gate:urlscheme`, `conformance:ios` (55 rules), `gate:onlyadd` (4 frozen sets, 646 requests, today's wire equals build-13, no freeze), `conformance:harnessprobes`, stapler; `gate:contract` byte for byte (the two events and `settings:openWindow`'s argument move no inventory line) | 51 s at 21 rising to 32 |
| `npm run conformance:stoppedlist`, `:credentials`, `:watcher`, `:machines` (for `capabilities.ts`, `src/main/settings/window.ts` and `SharedProjectsSection.tsx`) | 0 ×4 | stoppedlist 16 rules over 1,511 files, 284 ablations and a control; credentials 16 files, OK; watcher PASS; machines PASS | 6 s, 45 s, 4 s, 23 s at 29 falling to 13.6 |
| the integrator's duplicate scan (`dupes.py`) over the phase's 76 production files | 0 | the same 4 file pairs the parent has; the round adds no duplicated block | 1 s |
| `node build/p379/probe-p379.mjs --preflight` with `P379_PARENT_CHECKOUT`; again with no tmux on PATH | 0, 2 | PASS, the hub reader reading a scratch hub's two claims (its folder removed); REFUSED, "tmux is not on PATH" | under 1 s |
| `node build/p379/probe-p379.mjs --grader-self-test` | 0 | 19 graders, 98 clauses each red on a broken reading of its own; `atCreateOf` over three recorded logs | under 1 s at 3.2 |
| `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p379-parent npm run probe:p379` ONCE, OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or `TERM_PROGRAM`, `TMPDIR` in scratch, tmux on PATH, `NPM_CONFIG_UPDATE_NOTIFIER=false`, `P379_KEEP=1`), slot `electron.lock` taken and released in a trap | 0 | **19 passed, 0 failed, 0 unreadable**: PA, H0, OS, WR, OJ, KS, ST, TT, TK, RC, CU, RL, WB, DL, WL, RM, SEC, PH and RUN. TK and RC graded on the hub's own refs for the first time: 555 held at the tip by the joiner's member; 200 rounds exactly one `done` each, the hub holding all 200 claims and agreeing with every command's answer (the joiner 15, his Mac 185), 200 commits. SEC's at-create read of tmux's message log with its control line (`read`, `control` true, 68 lines, 0 hits), and 0 hits in 2,136 files, both logs and manifests, 21 processes (0 command lines), both mains' 399 and 265 answers, 1,001 message lines and the joiner's crash dump (1,573,232 bytes): every canary only in the two sealed stores and the stand-in session's environment. ST and TT with the main window opening Start's session from `sharing:started` (the joiner's dock drew the team). `ttDiag` printed each label as `sha256:…` alone. Printed, never graded: DL twenty keys middle 58 ms, slowest 63 ms (loopback); WR 9 refreshes for 5 hub moves before the relaunch and 0 after; CU the line cut 18.2 s, caught up 20.5 s after (the integrator's run: 15.4 s and 8.8 s; where a restore lands in the hold loop's backoff, 1, 2, 4, 8 then 15 s, decides it, and this round moved none of that timing); RC 59.6 s | 246 s at 9.6 falling to 4.3 |
| `npm test` | 1 | 1,309 files: 1,300 passed, 4 failed, 5 skipped; 25,693 tests: 25,652 passed, 5 failed, 36 skipped: exactly the integrator's five environment failures (`process-table.native`, `ps.native` twice and `p269-env-names`' "kills a shell", the sandbox refusing `/bin/ps`; `preview/protocol.test.ts`, a `TMPDIR` through a symlink), none of which this round reaches; the secret-env file skipped itself (no `/bin/ps`) | 99 s at 6.9 rising to 34 |
| the Electron count (CLAUDE.md's command), `lock.sh status`, the histories, `df -h /` | 0 | his Tortie (802) and other apps' crash handlers alone, none of this round's; all three slots free; no process naming the fixer's scratch or a `gmux-p379` socket; `741062 1796317348`, `23166 1790702242`; 36 GiB free | 13:42 |

**What is still worse than the parent, measured: nothing.** The one scenario a lens read as worse, a way-back
strip's sentence drawn as the second Mac wrote it (lens B), now reads as a forward strip's at the parent (W15, WB7,
`WB7a`). Every row lens A and lens C compared with the parent read not worse, and this round moved none of the
paths they compared but these: a Sessions share's Settings control (named in §8, the same words in a bordered box),
`settings:openWindow`'s optional argument (every existing caller sends none and opens Settings where it was, as
before), and a peer POST's answer after a Remove (no parent counterpart). NOT re-measured live by this round, and
the reverify's to read: the idle lines of an Orchestrator join (fixed in code and held by W9, lens C's two-Mac
harness measured 3 and 1 to 2 before), the way-back echo through Funnel (D32 restated, not changed), and Start
pressed in the Settings window of a fresh profile on his second Mac (the probe presses Start in the main window;
S5, I5 and U4 hold the event and the main window's subscription).

**Kept for the reverify** (`P379_KEEP=1`): the probe's world at
`scratch/p379/fixer/probe/tmp/gmux-p379-wt-p379-51171` (75 MB with its report and log), its report
`scratch/p379/fixer/probe/out/probe-p379.json`, and the fixer's scripts (`mutate-paths.mjs`, `run-probe.zsh`).
Nothing else of this round is left. After it, `git diff --stat 3e87955d`: 87 tracked files changed, 9,316 lines in and
577 out, and 55 untracked files; the worktree still detached at `3e87955d`, nothing staged, committed or stashed, and
nothing written in `wt-p379-parent`.

### The second fix round (his ruling of 2026-12-03)

Written by the fixer on 2026-12-03 (16:50 to its end), on `3e87955d` plus the delta, the fix run ONCE on his ruling
("One more fix round first") over the reverify's two minors and three nits (`scratch/p379/main/reverify1-problems.json`).
Each of the five is fixed by its own finding; nothing was dropped. Every command that ran a test, a gate, a build or a
driver ran under the history block, but the five native and symlink test files and the app run, which ran outside it
as they must, each under one lock slot, with a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh` and no
`TERM_SESSION_ID` or `TERM_PROGRAM`; outside it ran only the reads and edits of this round's files and its own scratch,
`uptime`, `df`, `memory_pressure`, the history stats, `ps` and `lock.sh`. His histories read `741062 1796317348` and `23166 1790702242` at the start (16:50)
and at every reading to the end; they did not move. Load is the 1-minute average.

**What each finding was, and what was done.**

| Finding | Severity | The fix | Its rows and proofs |
| --- | --- | --- | --- |
| `removeMade` removed a folder with one recursive `rmSync` on main (a request folder, a stale spool folder, a planted `state`), so main was held for the folder's size: 954 ms at 20,000 files, 3,190 ms at 60,000 | minor | NEVER HOLD MAIN FOR A FOLDER'S SIZE. A folder is RENAMED ASIDE AT ONCE, in the folder it stood in, as `.trash-<16 hex>` (one rename whatever it holds, so its name is free on the spot), and its entries are removed OFF MAIN'S THREAD by one queue that keeps one system call in flight (`fs.promises` `lstat`, `unlink`, `opendir`, `rmdir`; `REAP_BATCH` 128 names read at a time, depth first). A link inside is unlinked and never followed, a folder of another volume is never entered, the folder being emptied must still be the one taken aside (a real folder, its volume, its inode) before each read, and an entry it cannot take away (`EPERM`, `EACCES`) leaves the rest where it lies, logs one word and is not asked again in this process. A `.trash-` folder a quit left is taken up again where the module looks (the folder, `.spool/`, `.v/`) | rows F14, F16, F17; red at the first fix round's code; the mutations below |
| `serveSpool`'s once-a-second sweep had no per-tick bound: 20,000 planted stale entries held main 976 and 1,025 ms in one tick | minor | One sweep reads the age of at most `SPOOL_SWEEP_LOOKS_PER_TICK` (1,024) entries and takes away at most `SWEPT_PER_TICK` (64, as `SPOOL_REFUSALS_PER_TICK` caps the refusals), going on from where the last stopped; a sweep that stopped at a cap runs again at the next read, not a second later; what it takes away is handed to the same off-main queue, and an entry already handed over is passed over with no look. The same cap holds a half's old versions and the folder's cut temps (64 a move or a pass). The start's re-run of an unanswered `.taken` picks the stems BEFORE it sorts them, and the stems are sorted by code unit, which is byte order for an ASCII stem (`SPOOL_STEM`): sorting 20,000 names by `byteOrder` held main 38 ms, this order 2.5 ms | rows F15, F19; red at the first fix round's code and without the cap |
| `materialize`'s rules half on the second Mac: a `rules` replaced by a real folder made every later version fail while the sessions read the planted copy | nit | `materialize` takes a `role`, `hub` (his Mac, the default) or `member`, which only `setup.ts` names: on a member a `rules` that is not a link is taken away as a `state` one is (renamed aside, removed off main); on his Mac never, and his real folder still refuses the version with nothing of his touched. The setup's pass after Start asks the link (`linkedVersion` is the accepted version) instead of mere presence, so a planted folder gets the ACCEPTED version again at the next move, not only at the next version | rows F18 (each Mac's side, and a parser check that no file but `setup.ts` materializes rules, with `member`), S6 (the second fix round: through the setup, over the real materializer) |
| §17 and the `HUB_MEMBER_OPS_BURST` comment said about 1 GB a day, an op's cost with a small state | nit | Both say about 2 GB on disk and about 260,000 files a day per member at a full state (the reverify: 24,576 bytes allocated and 3 files a landed op with 1,020 claims, 2.14 GB and 261,000 files a day) | §17, `hub.ts`, the fix round's table row |
| D1 says a member row is written when a join is stored; no code does, and nothing reads it | nit | D1's member half STRUCK, in D1 and in §As built: nothing reads a member row, the sealed joins file is the second Mac's one record of a join, and a manifest write on the join's path would be the one way a stopped list (Phase 357's latch) could refuse a join that works at the parent, beside needing its own update when a clone is adopted and its own delete at Leave. The table and its repository keep the role and its id (the member's id still names the clone folder's marker, D2); no caller writes one. Every header that said otherwise now says this | D1; the headers of `shared-projects-repository.ts`, migration 021 in `schema.ts`, `store.ts` and `MemberSite.shareId` in `orchestrator.ts` |

**Why the removal is off main, and neither of the two ways the reverify named** (both measured by this round, node
22.23.1 under the history block, 20,000 files, load about 3). `fs.promises.rm`: Node's recursive `rm` reads a folder's
whole listing in one callback and queues one request per entry on libuv's four-thread pool in one synchronous loop. It
held main 36 ms (so its hold still grows with the folder) and a 100-byte `readFile` asked beside it waited 483 ms behind
the queued unlinks, because every other file read, DNS lookup and zlib job in main shares that pool (`rmSync`: 886 ms,
the same read waiting 887 ms). Slices of synchronous unlinks on main, each at most 128 entries and 4 ms, were this
round's FIRST build, measured and NOT kept: APFS stalls a single `unlink` now and then (10 to 41 ms,
each call timed alone; garbage collection under 3 ms in all), so a slice, and above all a sweep's 64 unlinks, still
held main 72.9 and 160.3 ms in the driver and 190.8 ms in row F15 under vitest. One call in flight off main leaves the
pool three of its four threads and main no system call of the removal at all, and it is what shipped.

**The bound stated, and what it measured.** Rows F14 and F15 hold main's worst event-loop delay
(`monitorEventLoopDelay`, 5 ms) under `MAIN_HOLD_BOUND_MS`, **100 ms**, over the whole clean-up. The round's own drivers
(`scratch/p379/fixer-r2/drive/{removal,flood}.mts`: the SHIPPING `serveSpool` and `materialize`, with a 1 ms interval of
their own, a 100-byte `fs.promises.readFile` every 10 ms beside the removal, and every synchronous `fs` call over 10 ms
timed; plain node under the history block, the file swapped for each variant and put back by sha256):

| Scenario | HEAD | The first fix round's code | Without the cap |
| --- | --- | --- | --- |
| Three planted folders of 20,000 files each at once (a request folder, a stale withdrawal folder, a `state` folder) | main's worst gap 17.7 ms (loop delay max 4.8 ms, p99 1.7); `materialize` 13.4 ms; the read beside it waited at worst 25.7 ms (479 reads); every folder gone in 4.78 s | worst gap 1,839.4 ms; `materialize` 892.2 ms; the read waited 2,736.7 ms (5 reads); gone in 2.74 s | — |
| The same, 60,000 files each (180,000 files) | worst gap 31.2 ms (loop max 8.0 ms); `materialize` 27.1 ms; the read waited at worst 58.8 ms (1,787 reads); gone in 18.0 s | worst gap 5,901 ms; `materialize` 2,761.6 ms; the read waited 8,669.7 ms; gone in 8.67 s | — |
| 20,000 stale spool entries planted at once, reads 5 ms apart | loop max 34.3, 74.4, 43.2, 56.8, 41.1 and 23.8 ms over six runs (p99 12.8 to 14.3 ms, mean about 6 ms); swept in 4.4 to 5.7 s; the worst gaps line up with a single APFS stall of main's own `lstat` or `readdir` of the spool (16 to 71 ms) while the queue unlinks beside it; GC 0 to 3 ms in all | 880.8 ms, all 20,000 in one tick (0.95 s) | 87.2 ms, all 20,000 handed over in the first sweep (2.6 s) |

Loads 2.3 to 3. A cap of 256 was measured beside 64 (40, 24.6 and 26.1 ms; swept in 2.1 to 2.4 s) and NOT taken: the
worst cases are the same APFS stalls, and 64 is the refusals' cap the reverify named. In the app, reads 200 ms apart, a
capped sweep clears 20,000 planted entries in about a minute (313 reads), each read of a 20,000-entry spool costing main
about 8 to 15 ms.

**Red at the first fix round's code, and red without the cap.** `scratch/p379/fixer-r2/mutate.mjs` writes one changed
copy of `folder.ts` or `setup.ts` into the worktree, runs vitest over the second fix round's rows alone, and puts the
file back in a `finally` (sha256 equal after every run):

| Variant | Red | Why |
| --- | --- | --- |
| a comment in each file (control) | none | — |
| the first fix round's `folder.ts` | F14, F15, F16, F17, F18, F19, S6 | F14 `expected 710.93 to be less than 100` (866.65 in the second run, after F16's clean-up was mended); F15 0 left where 19,936 must be after one sweep; F16 timed out (its `rmSync` threw on the locked entry and the `.taken` folder stayed); F17 timed out; F18 the member's version refused; F19 2 versions where 38 must stay; S6 timed out (the planted rules never replaced) |
| the sweep with no cap (`SWEPT_PER_TICK` and the looks unbounded) | F15, F19 | F15 16,632 left after one sweep where 19,936 must be: red on its one-sweep clause, while main's worst hold without the cap measured 87.2 ms, under the bound, because since this round the drops ride the off-main queue; F19 2 versions where 38 |
| removals synchronous on main (`rmSync` of the folder aside) | F14 | `expected 756.02 to be less than 100` |
| a refused removal asked again forever | F16 | event-loop use 0.95 where it must stay under 0.5 |
| a `.trash-` folder never taken up | F17 | timed out |
| `rules` taken away on his Mac too | F18 | his folder taken (`expected true to be false`) |
| `rules` never taken away (the first fix round's rule) | F18, S6 | the member's version refused; the planted folder stays |
| the setup naming the `hub` role | F18, S6 | `setup.ts:hub` where `setup.ts:member` must be; the planted folder stays |
| the setup's pass asking presence, not the link | S6 | timed out (the planted folder stays until a new version) |

(A first try of the last variant, `=== null` for `!== accepted`, read green and was a wrong mutation, not a blind row:
`linkedVersion` answers null for a real folder too, so it still wrote. The faithful mutation, presence by `lstatSync`,
reads red.)

**Files changed by the second fix round** (every one already in the phase's delta): `src/main/sharing/folder.ts` (the
removal queue, the caps, the role, the stem order, its header), `src/main/sharing/setup.ts` (the `member` role, the link
check, its header), `src/main/sharing/hub.ts` (the growth comment), `src/main/sharing/orchestrator.ts` (one comment),
`src/main/manifest/{shared-projects-repository,schema,store}.ts` (comments only: D1's member half), the rows'
files `src/main/sharing/__tests__/p379-{folder,setup}.test.ts` (F14 to F19 and the S6 row), and this file (D1, D2, D7,
D8, §7.4, §17, the fix round's growth row, the stated D1 item, this section). No gate, probe, contract line, CLAUDE.md row
or CHANGELOG item moved: `gate:sharedfolder`'s anchor `import { join, resolve } from 'node:path';` in `folder.ts` is kept
on purpose (the parent of a path is taken with `join(path, '..', …)`).

**The second fix round's commands** (sb.sh unless said):

| Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- |
| `uptime`, `df -h /`, `memory_pressure`, the history stats, `ps -p 802` (outside: reads only) | 0 | load 3.0; 46 GiB free; 74 % free; `741062 1796317348`, `23166 1790702242`; his Tortie up | 16:50 |
| `m/costs.mjs`: the raw costs over 20,000 files in scratch | 0 | `readdirSync` 7.7 to 8.2 ms; `lstat` 1.85 µs; `unlink` 34.8 µs; `rename` 60.4 µs; a read of 128 names and their unlinks 6.0 ms middle, 28.6 ms worst | 1.1 s to plant, at 3.0 |
| `m/rmcost.mjs`: `rmSync` and `fs.promises.rm` of 20,000 files, a 100-byte read every 10 ms beside | 0 | `rmSync` 886 ms (the read waited 887 ms); `fs.promises.rm` 542 ms, main held 36.2 ms, the read waited 482.7 ms | at 2.7 |
| `m/sortcost.mjs` | 0 | `byteOrder` 19.2 ms at 10,000 names and 38.1 ms at 20,000; code-unit order 1.1 and 2.5 ms | at 2.5 |
| `npm run typecheck`, four times (after the first edits, the redesign, the tidy, the F16 clean-up) | 0 ×4 | 0 errors; import walls 0 violations over 1,514 files and 8,857 imports; no runtime cycle | 7.7 s at 2.0 |
| vitest `p379-{folder,setup,command}` before the new rows | 0 | 60 of 60 | 25 s at 1.9 |
| vitest `p379-{folder,setup}` with the rows, over the FIRST build (slices of synchronous unlinks) | 1 | 47 of 48: F15 `expected 190.84 to be less than 100` | 23 s at 2.3 |
| `drive/flood.mts` over the first build, four runs, garbage collection observed and every `fs` call over 10 ms timed | 0 ×4 | main's worst 72.9, 160.3, 48.3 and 51.7 ms; GC 1 to 3 ms in all; single `unlink`s of 10 to 41 ms | about 4.5 s each at 2.8 to 3.2 |
| vitest `p379-{folder,setup}` over the design that shipped | 0 | 48 of 48 | 21.8 s at 2.7 |
| `mutate.mjs`: ten variants; the presence variant again, faithful, with the control; the control and the first fix round's code again after F16's clean-up was mended | 0, 0, 0 | the table above; every file put back, sha256 equal after each | 3.5 min at about 3; 26 s; 40 s at 5.8 |
| `measure.mjs`: `removal.mts` at 20,000 and 60,000 files a folder, at HEAD and the first fix round's code; `flood.mts` three times at HEAD, once without the cap, once at the first fix round's code | 0 | the scenario table above; `folder.ts` put back, sha256 equal | about 2 min at 2.3 to 3 |
| `measure.mjs`: `flood.mts` with the cap at 64 and at 256, three each | 0 | 56.8, 41.1, 23.8 ms against 40, 24.6, 26.1 ms | 35 s at 2.3 to 2.9 |
| vitest `p379-folder -t 'F14\|F15'`, five times | 0 ×5 | 2 of 2 each | at 2.8 |
| `node build/assert-shared-folder.mjs` | 0 | PASS: 6 clauses over 1,514 files, 79 fixtures in 6 files, 14 of 14 ablations, 8 of 8 controls | 1.1 s at 2.2 |
| vitest `src/main/sharing src/main/pocket src/main/manifest` | 1 | 105 of 106 files, 2,762 of 2,763 tests; the one failure `process-table.native` (`/bin/ps`, refused by the sandbox; green outside, below) | 49.5 s at 2.5 rising to 6.2 |
| `npm run conformance:pocket` | 0 | 228 rules, 32,975 checks | 22.9 s at 6.0 |
| `npm run conformance:pocket:hostile` | 0 | 409 arms; 46,560 bytes through npm | 30.2 s at 5.8 |
| `npm run build` | 0 | `gate:sharedfolder` PASS (6 clauses, 79 fixtures, 14 of 14 ablations, 8 of 8 controls, 1.15 s); `gate:electron` 200 against the floor of 200; `gate:checks` 306 scripts, 1,309 test files; `gate:urlscheme` PASS (8 clauses, 54 attacks, 17 controls); `conformance:ios` PASS (55 rules); `gate:onlyadd` PASS (4 frozen sets, 646 requests, today's wire equals build-13, no freeze); `conformance:harnessprobes` PASS; stapler; the contract inventory byte for byte | 49.4 s at 4.2 falling to 3.7 |
| `npm run conformance:stoppedlist` (the manifest's comments) | 0 | 16 rules over 1,511 files, 284 ablations and a control | 5.6 s at 3.3 |
| `npm test` | 1 | 1,309 files: 1,300 passed, 4 failed, 5 skipped; 25,700 tests: 25,659 passed, 5 failed, 36 skipped: exactly the five environment failures (`process-table.native`, `ps.native` twice and `p269-env-names`' "kills a shell", the sandbox refusing `/bin/ps`; `preview/protocol.test.ts`, a `TMPDIR` through a symlink); the secret-env file skipped itself (no `/bin/ps`); F14 and F15 green at that load | 96 s at 3.5 rising to 13.4 |
| those four files and `p379-secret-env.native.test.ts` OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`), slot `electron.lock` taken and released in a trap | 0 | 5 files, 58 of 58 | 3.9 s at 9.3 |
| `node build/p379/probe-p379.mjs --grader-self-test`, `--list-graders`, `--preflight` (with `P379_PARENT_CHECKOUT`) | 0, 0, 0 | 19 graders, 98 clauses; the preflight PASS, the hub reader reading a scratch hub's two claims | under 1 s at 6.6 |
| `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p379-parent npm run probe:p379` ONCE, OUTSIDE the sandbox (`scratch/p379/fixer-r2/run-probe.zsh`: scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or `TERM_PROGRAM`, `TMPDIR` in scratch, tmux on PATH, `NPM_CONFIG_UPDATE_NOTIFIER=false`, `P379_KEEP=1`), slot `electron.lock` taken and released in a trap | 0 | **19 passed, 0 failed, 0 unreadable** (below) | 232 s at 7.1 falling to 3.0 |
| the reverify's own `scratch/p379/reverify/spoolflood.mts` at HEAD (its S1 to S4, the spool read 200 ms apart as shipped) | 0 | S1, 10,000 waiting requests: main's worst 48.8 ms, p99 23.9, mean 15.4 (216 run, 9,784 busy, 4.09 s; the reverify read 44.5 and 117.4 ms at the first fix round's code); S2, 20,000 stale entries: worst 34.3 ms, p99 22.8, and 2,076 still left at its 60 s limit, 64 a read (the reverify: 976 and 1,025 ms, all in one tick); S3, a FIFO and a folder request each refused unreadable and the honest one done, 6.6 ms; S4, a linked `.spool` served nothing and touched nothing | 73 s at 3.3 to 4.3 |
| the Electron count (CLAUDE.md's command), `lock.sh status`, the histories, `df -h /`, `git status`, `git stash list`, the parent's `git status` | 0 | his Tortie (802) and other apps' crash handlers alone, none of this round's; all three slots free; no process naming this round's scratch or a `gmux-p379` socket; `741062 1796317348`, `23166 1790702242`; 47 GiB free; nothing staged, committed or stashed (the one stash listed is an old one of his checkout's, `a31999fc`); the parent clean at `3e87955d` | 17:43 |

**The app run.** ONE run, 232 s at load 7.1 falling to 3.0 (17:35 to 17:39): **19 passed, 0 failed, 0
unreadable**, the first fix round's verdict: PA, H0, OS, WR, OJ, KS, ST, TT, TK, RC, CU, RL, WB, DL, WL, RM, SEC, PH and
RUN. CU (50 old versions taken away while the joiner caught up) and RL (the second Mac's rules version written through
the `member` role, then a changed rule accepted) ran the off-main removal and the role in the app itself, Electron 45.3.4
(its Node 24.22.3). Printed and read: DL twenty keys, middle 58.5 ms, slowest 129 ms (path loopback: his main, his door,
the relay, the second Mac's held request, its way-back door, its pane, its next screen answer, back); WR 8 refreshes for 5
hub moves before the relaunch (1.6 a move) and 0 after; CU the line cut 17.6 s while his Mac made 50 commits (7 takes
refused meanwhile), caught up 7.7 s after; RC 200 rounds, exactly one `done` each, the hub holding all 200 and agreeing
with every answer (the joiner 5, his Mac 195), 200 commits, 60.6 s at 4.0; TK `555 is yours`, then refused held by the
joiner, both docks within 236 ms; TT his section `orchestrator`, 6 chrome words of 37, the joiner's headed by his Mac
with `p379-rec` and `p379-std`, 6 of 38; SEC 3 canaries, 0 hits in 2,136 files, both logs and both manifests with their
4 sidecars, 21 processes (0 command lines, the stand-in session's environment alone), both mains' 287 and 254 answers,
1,001 message lines and the at-create read with its control (69 lines), and the joiner's crash dump (1,572,672 bytes):
each canary only in the two sealed stores, opened in their own mains, and the stand-in session's environment. His census
unchanged around both named launches; his histories unmoved.

**What is still worse than the parent, measured.** Nothing a Mac with no Orchestrator share meets, and nothing of a Sessions
share or the phone: the parent has no shared folder, and this round's probe read P1 to P3 as the parent's again (H0,
PH). Against the first fix round's code every row and reading of this round is better and none is worse (the tables
above). What an Orchestrator share's folder costs main when an agent floods it, where the parent has no such folder at
all, as measured: 20,000 stale spool entries hold main up to 74.4 ms at a read (the worst of six runs at reads 5 ms
apart; 34.3 ms at the app's 200 ms in the reverify's own script; p99 about 13 to 23 ms) for about a minute in the app
while the capped sweep clears them (313 reads, each read of the flooded spool 8 to 15 ms of main); three planted folders
of 60,000 files each hold main up to 31.2 ms (the worst gap) while the queue removes them in 18.0 s, where the first fix
round's code took 8.67 s ON main with holds of up to 5.9 s, and a small file read in main beside them waits up to
58.8 ms on the pool; a folder taken aside sits on disk under a `.trash-` name until it is removed (about 10,000 files a
second); and 10,000 waiting requests hold main up to 48.8 ms at a read (mean 15.4 ms), because their 64 refusals a read
stay synchronous, as the fix round left them (this round only made their sort cheaper).

**Found, and not one of the five (for the reverify to rule).** (1) At a start, every unanswered `.taken` younger than 60 s is run
again (D8, row F9) with no cap: an agent that plants many of them gets each one RUN, one a read, past the 64-waiting
refusal a `.req` meets (each a real propose, held by the hub's own bucket of 600). A start's honest count is at most one,
because one request runs at a time per folder, so running at most `SPOOL_WAITING_MAX` again and leaving the rest to the
sweep would be one line; not done, because it is none of the five and this fix runs once. (2) Stated in `folder.ts`'s
header: a process of the same user that swaps a folder being removed for a link, between the removal's check and an
unlink, could aim that unlink elsewhere; such a process can remove the file itself, so it gains nothing.

**Kept for the reverify.** The probe's world at `scratch/p379/fixer-r2/probe/tmp/gmux-p379-wt-p379-1720`
(75 MB with its stand-ins' logs, `P379_KEEP=1`), its report `scratch/p379/fixer-r2/probe/out/probe-p379.json` and its
log `probe/probe.log`; the round's drivers (`drive/{removal,flood}.mts`, `m/{costs,rmcost,sortcost}.mjs`), runners
(`mutate.mjs`, `measure.mjs`, `run-probe.zsh`) and results (`mutate-{1,2,3}.json`, `measure-{1,2}.json`,
`s1/spoolflood-head.json`), and the first fix round's copies of the files this round changed (`r1/`). Nothing else of
this round is left: every planted file (up to 180,000 at once, in scratch folders of the drivers' own and the rows'
own, disk 46 to 47 GiB free throughout) was removed, the drivers' in a `finally` and the rows' at their end; one row
scratch the first fix round's variant left behind (F16's locked folder, which that code never set aside) was removed by
hand, and F16's clean-up now hands back every folder named `locked` under the spool wherever a build left it, read
again green with no scratch left. After it, `git diff --stat 3e87955d`: 87 tracked files changed, 9,320 lines in and
577 out, and 55 untracked files; the worktree still detached at `3e87955d`, nothing staged, committed or stashed, and
nothing written in `wt-p379-parent`.

### The third fix round (his ruling of 2026-12-03)

The second fix round's reverify answered needs_work with one MAJOR and three smaller findings, and his ruling ordered a
third fix round with two rulings written into this spec: **(a)** a folder Tortie removes leaves the project by ONE rename
into a Tortie-private folder under his profile before anything inside it is removed (left where it stands on another
volume, said once), and **(b)** a held request reuses its connection. It ran in the same worktree (`wt-p379`, detached at
`3e87955d`, nothing staged, committed or stashed); every file it changed was copied first into
`scratch/p379/fixer-r3/before/` (`before-sha256.txt`), which is also "the second fix round's code" every red row below
was run against. The fix ran once.

**Item 1, THE MAJOR: D2 whole.** The second round's removal renamed a folder aside IN the folder it stood in and then
walked it by absolute paths, so a process allowed to write only inside the project swapped that folder for a link once
its removal had begun, and Tortie deleted a made-up home's files outside the project (3 of 3 under sandbox-exec, the
second reverify). This round designs D2's promise ONCE, in `src/main/sharing/disk.ts`, the sharing domain's one door to
the disk, and moves every file call of the domain onto it (`folder.ts`, `store.ts`, `keys.ts`, `hub.ts`,
`orchestrator.ts`, `setup.ts`, `keys-env.ts`); no other file under `src/main/sharing/` names `fs` any more
(`gate:sharedfolder` clause 5a). The design, measured before it was written (node 22.23.1, under the history block):
`O_NOFOLLOW_ANY` (0x20000000) reaches open(2) through libuv as given and refuses a link at a middle folder, at the last
name and at `/tmp` with `ELOOP`; a create through a middle link is refused with nothing made outside; a create over a
dangling link answers `EEXIST` with nothing made where it pointed; with `O_NOFOLLOW` beside it open(2) answers `EINVAL`,
so it is carried alone; listing a folder by `/dev/fd/<n>` answers `ENOTDIR`, so a listing needs the pinned window, not a
descriptor path. A PLACE is a folder by its real path, resolved once in a run and kept by the path asked and by its real
path; every call by name runs in a PINNED WINDOW (the folder opened `O_DIRECTORY|O_NOFOLLOW_ANY`, the working directory
moved there and proved by `statSync('.')` against the descriptor's device and inode before any call, one name per call,
the working directory put back in a `finally`; vitest runs a file on the main thread of its fork, so `process.chdir`
works there, and nested windows are refused). By ruling (a), a folder leaves by one rename into
`<userData>/gmux/sharing/trash/<16 hex>` (0700, the profile's volume), is emptied off main's thread by absolute paths
under the trash alone (one system call in flight, `REAP_BATCH` 128), files leave the same way, an empty folder is
removed where it stands, and on another volume (`EXDEV`) a folder is left whole and said once. Two smaller changes came
with it: the spool's sweep stops after 10 ms of main's time (`SPOOL_SWEEP_BUDGET_MS`) as well as at its caps, because
with the trash's renames 64 synchronous calls a tick held main 123 and 165.8 ms in row F15 before the budget (with it, below: 30.8 to 64.8 ms);
and a place is kept under its real path too, because a project opened through a link is asked first by its link and
then, through the shared folder's own path, by its real path, and a second resolution followed a link a confined process
put at the project's own folder in between (row D10; the sandbox lets such a process empty the project, remove the empty
folder and make a link at its path, measured: it cannot rename it away).

**Item 2, THE IDLE LINE: ruling (b).** The second reverify read two lines for about 4.5 s of every hold cycle from an
idle Orchestrator join through Funnel, where D14 says one. The cause: his way-back pane was open, its held screen read
ended unchanged while the join's hold was out, and the answer's POST opened a second line beside the hold (the client's
idle close is 4 s, and the door then closes its side). Now (`client.ts`, `orchestrator.ts`, `wayback-door.ts`,
`capabilities.ts`): the join's client agent takes the line freed last (`lifo`) once a hold has been asked, so the hold
reuses the line the last request answered on, and a line is opened only when none waits (378.3's `retireLine` still
closes a finished line); a QUIET answer waits for the next hold answer and goes up first on the line it freed
(`rideHold`, awaited by the hold loop before it asks again), or after `WAYBACK_QUIET_WAIT_MS` (3 s); anything else goes up
at once and takes the quiet ones with it.

**Item 3, START'S RE-RUNS.** At a start, at most `SPOOL_WAITING_MAX` (64) unanswered `.taken` are run again, oldest name
first; the rest are left to the sweep (row F20: 2,000 planted, 64 run again, an honest request answered within the
command's wait).

**Item 4, THE SETTINGS LINE.** A Send keys press that sealed a generation, from any surface, makes the host push the
sharing status (`PocketHost.sharingMoved()`, called in the sealed send's own branch in `capabilities.ts`), so a Settings
page already open draws D28's Remove line at once (rows I6, O11).

**The rows, and red at the second fix round's code.** `scratch/p379/fixer-r3/mutate.mjs` lays one changed copy of each
named file over the tree, runs the named rows, and puts every file back (sha256 equal after every run, read back):

| Rows | At this round | At the second fix round's code | Run |
| --- | --- | --- | --- |
| D1 to D10 (`p379-disk.test.ts`: separate attacker processes, D5 and D10 confined by sandbox-exec) | 10 of 10 (28 s at 6.8, outside the history block) | D2, D4, D5, D7, D8, D9, D10 red (D5: the confined attacker removed 2 entries of the home through Tortie; D7: 3 canary reads; D10: both of Tortie's calls followed the project's link); D1 (the module alone), D3 (a race that landed green that run) and D6 (links planted at rest, refused since the first round) green | outside, attackers confined |
| T1 to T8 (`p379-disk-timed.test.ts`: the link put in at the exact call, every time) | 8 of 8 | 8 of 8 red; control green | sb.sh |
| D10 and T8 without the place kept under its real path | — | D10 red (1 of 2 calls followed the link), T8 green (its project is a real path) | sb.sh |
| L0 to L4 (`p379-idle-lines.test.ts`, below) | 5 of 5 | L0, L1, L2 red (L0 2 and 3 lines with no pane, L1 3, L2 3); L3, L4 green; with the PARENT's `client.ts` laid over this one, L3 and L4 green: the parent's Sessions join holds 1 and 2 | sb.sh |
| F20 (`p379-folder.test.ts`) | green | red: `expected 2000 to be 64` | sb.sh |
| I6 (three rows, `p379-registrar.test.ts`), O11 (`p379-host.test.ts`) | green | I6 two of three red (the push absent from the sealed send), the broadcast row green at both; O11 red (`sharingMoved is not a function`); control green | sb.sh |

**`gate:sharedfolder` clause 5, rewritten (D2 whole).** Read with the TypeScript parser: (5a) no file of the domain but
`disk.ts` names `fs` in any spelling (`import`, `require`, `import()`; `node:fs`, `fs`, `fs/promises`, `original-fs`,
`graceful-fs`, `fs-extra`), another domain's file call or `process.binding`; (5b) `O_NOFOLLOW_ANY` is `0x20000000` and
every `openSync` names it; (5c) the working directory moves only in `inFolder` and `restoreCwd`, after a link-free open,
proved by device AND inode before `body()`, put back in a `finally`; (5d) every call by name a `Pinned` method's over a
name it checked first, or one of the door's named few over its own places; (5e) `node:fs/promises` only in the removal
under the trash, its helpers called by `reapOne` alone after its trash check; (5f) a folder taken away renamed only into
the trash. 22 fixtures (the domain's files and a door of the shape's own, 6 green and 16 red), 9 one-clause ablations of
the live tree (each red on clause 5 alone) and `disk.ts` among the controls: the gate now reads 6 clauses over 1,515
files, 95 fixtures in 6 files, 21 of 21 ablations, 9 of 9 controls (1.47 to 1.56 s). Clause 1's ablation anchor moved
with `folder.ts`'s import line.

**The lines, measured.** Every count is a line AS THE DOOR COUNTS IT: from its connection until the door closed its side,
with the client's half-close passed on and the door's side held open until the door closes it, as Funnel's ingress holds
it. D14: an idle Orchestrator join with no pane 1, with his way-back pane open 1, with one pane on the second Mac 2; the
parent's Sessions join with no pane 1, with one pane 2. A phone behind the same public address is left the door's four
lines a source less the join's.

| Path | State | The parent's Sessions join | HEAD's Sessions join | HEAD's Orchestrator join | Phone left |
| --- | --- | --- | --- | --- | --- |
| In-process (`p379-idle-lines.test.ts`: the shipping door over TLS, the shipping clients and loops, hold 1.5 s, screen hold 1 s, this file's relay) | no pane | 1 (L3, the parent's `client.ts`) | 1 (L3) | 1 (L0; 2 and 3 at the second round) | 3 |
| | his way-back pane open | — | — | 1 (L1; 3 at the second round) | 3 |
| | one pane | 2 (L4, the parent's `client.ts`) | 2 (L4) | 2 (L2, with his way-back pane open too; 3 at the second round) | 2 |
| Real apps on this Mac through this round's own relay (`scratch/p379/fixer-r3/sc/sc-lines.mjs`, each leg a fresh owner and joiner at one build, the owner published by its own Funnel child on 10000 and the joiner dialing the relay in front of its door; legs parent, HEAD, parent, HEAD; 26 s windows after 16 s) | no pane (a session of the joiner's own in front) | 1, 1 at every moment (run c, both parent legs) | 1, 1 (run c) | — | 3 |
| | one pane (his session drawn, as a join opens it) | 2, 2 at every moment (run a, both parent legs) | 2, 2 (run a) | — | 2 |
| Real apps, probe:p379's arm IL (HEAD's owner and HEAD's joiner after Start, WB and DL; the joiner's relay holding every door side from IL on, every line cut first; 26 s windows after 16 s) | no pane on either Mac | — | — | 1 at every moment | 3 |
| | his way-back pane open and drawn | — | — | 1 at every moment | 3 |
| | one pane on the joiner, drawn | — | — | 2 at every moment | 2 |
| Real Funnel from his second Mac by the public address (`scratch/p379/fixer-r3/two/two.mjs` with `IL_ONLY=1`: HEAD's owner here, its door published by its own Funnel child on public 10000; one unsigned `--dir` package of HEAD there, scratch bundle id, no link scheme, its joins dialing a forwarder that dials a public IPv4 of the public name; the door's own sockets read with `lsof` on this Mac every 250 ms, about 89 readings a window) | no pane on either Mac | — | — | 1 at every reading (the forwarder there: 1) | 3 |
| | his way-back pane open and drawn | — | — | 1 at every reading (the forwarder: 1; the second reverify read 2 for about 4.5 s of every 10.5 s) | 3 |
| | one pane on the second Mac, drawn | — | — | 2 at every reading (the forwarder: 2) | 2 |

How the runs went, said whole. The relay runs (`sc-lines.mjs`, each leg about 94 to 114 s): run a (21:32:09 to 21:38:25,
load 3.1 to 5.2) meant to count no pane right after Join, but a join opens his first session, so both of its windows had
his pane drawn and read 2 at every moment on all four legs: they are its one-pane reading. Run b reused run a's profiles
(the driver named them by leg alone), so its owner found the door already published and the run stopped in its first
leg; it was ended through its harness's own SIGTERM (21:43:43, nothing measured, the lock released) and the driver now names each run's profiles by its tag. Run c (21:44:14 to 21:52:38, load 5.9 to
12.1) put a session of the joiner's own in front first and read 1 at every moment on all four legs; its one-pane step
did not reach his pane, which sits in another project's tab (read by its own session id: 0 drawn), so those four windows
are a second no-pane reading (1 each), not a one-pane one. probe:p379's arm and the two-Mac run open a pane in another
tab by that tab first, and read every pane by its own session id. The two-Mac run's first attempt (tag a, 21:54) measured
nothing: its IL read his session's id from a variable out of its scope, so it stopped before any window and ended
everything it had started; tag b (21:55:18 to 21:57:56) is the reading above, his load 6.6 to 7.6, the second Mac's 3.1
to 3.7. In-process, the second fix round's code read 2 and 3 lines with no pane in two runs of L0: with a hold that took
the line freed FIRST, the lines its start had opened stayed alive in turn under the rows' 1.5 s hold, where a 12 s hold
lets them close; this round's `lifo` keeps one.

**What is still worse than the parent, measured.** Nothing a Mac with no Orchestrator share meets, and nothing of a Sessions
share or the phone: probe:p379 read H0 and PH as the parent's again, and the Sessions join's lines are the parent's in every
reading above (1 with no pane, 2 with one, at the parent and at HEAD, in-process with the parent's own client and in the
real apps). An Orchestrator join's lines are now D14's at every moment, the parent's Sessions join's, so a phone behind
the same address is left what the parent left it (3, 3 and 2). What an Orchestrator share costs, where the parent has no
shared folder at all: 20,000 stale spool entries hold main at most 30.8, 39.4 and 64.8 ms at a read over three runs (p99
21.4 to 24.1 ms, mean about 8 ms, every entry gone in 4.99 to 5.5 s, the worst gaps a single APFS stall of one rename,
46 ms, or one listing, 29 ms; reads 5 ms apart, load 5.5 to 6.9), against 34.3 to 74.4 ms at the second fix round; a
folder on another volume is left whole (§17); a file or folder taken away keeps its bytes under his profile until the
queue reaches them. His way-back pane's unchanged screen reaches it up to 3 s later (nothing he sees moves), and after a
hold answer that carried no ask the next hold waits for the quiet answers' POST, so an ask in that moment waits up to one
round trip more; the way-back key delay probe:p379 printed is 57 ms middle and 59 ms slowest (the second fix round's
run: 58.5 and 129 ms).

**Commands** (sb.sh unless said; loads beside each):

| Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- |
| the history stats and his Tortie's pid, read at the round's start; `df -h /` before any planting | 0 | `741062 1796317348`, `23166 1790702242`; his Tortie (802) up; 41 to 43 GiB free throughout | — |
| `exp/e1-nofollow-any.mjs`, `exp/e2-flags.mjs`: `O_NOFOLLOW_ANY` through libuv | 0 | `ELOOP` at a middle folder, at the last name and at `/tmp`; a create through a middle link made nothing; a create over a dangling link `EEXIST`; with `O_NOFOLLOW` beside it `EINVAL` | under 1 s |
| `sandbox-exec` under the history block | 71 | a second sandbox cannot be applied inside it: D5 skips itself there and runs outside | — |
| outside, `sbroot.mjs` under `sandbox-exec` (write only inside a scratch project) | 0 | `rename` of the project away `EPERM`; `rmdir` of the emptied project and a link at its path both allowed (D10's premise) | under 1 s at 6.8 |
| vitest `p379-idle-lines` | 0 | 5 of 5 (L0 13.0 s, L1 13.8, L2 14.2, L3 13.5, L4 13.2) | 68 s at 10.2 falling to 3 |
| `mutate.mjs` (the table above): `idle-second-round`, `idle-parent-client`, `start-second-round`, `settings-second-round`, `settings-control`, `root-second-round`, `root-no-seed`, `root-control`, `timed-second-round`, `timed-control`; `second-round-folder` outside | 0 each | the rows' readings above; every file put back, sha256 equal after every run | 1 s to 68 s each, at 3 to 6 |
| `node build/assert-shared-folder.mjs` | 0 | PASS: 6 clauses over 1,515 files, 95 fixtures in 6 files, 21 of 21 ablations, 9 of 9 controls | 1.56 s |
| `npm run typecheck` | 0 | 0 errors; import walls 0 violations over 1,515 files and 8,863 imports; no runtime cycle over 1,512 files and 5,451 edges | 6 s at 6.9 |
| vitest `src/main/sharing src/main/pocket src/main/manifest` | 1 | 109 files: 108 passed, 1 failed; 2,791 tests: 2,789 passed, 1 failed, 1 skipped: the failure `process-table.native` (`/bin/ps`, refused by the sandbox; green outside), the skip D5 (no second sandbox inside the history block; green outside) | 69 s at 6.1 rising to 10.1 |
| `npm run conformance:pocket` | 0 | 228 rules, 33,114 checks | 23.9 s at 9.9 |
| `npm run conformance:pocket:hostile` | 0 | 409 arms | 30.1 s at 7.8 |
| `npm run conformance:credentials` (`keys.ts` and the disposer's file) | 0 | OK, 16 files scanned | 46 s at 7.3 |
| `npm run conformance:stoppedlist` (`capabilities.ts`) | 0 | 16 rules over 1,512 files, 284 ablations and a control | 6 s at 5.6 |
| `npm run conformance:watcher` (`capabilities.ts`) | 0 | PASS | 3 s at 5.5 |
| `npm run build` | 0 | `gate:sharedfolder` PASS (above); `gate:electron` 200 against the floor of 200; `gate:checks` 306 check scripts, 1,312 test files; `gate:urlscheme` PASS (8 clauses, 54 attacks, 17 controls); `conformance:ios` PASS (55 rules); `gate:onlyadd` PASS (4 frozen sets, no freeze); `conformance:harnessprobes` PASS; stapler; the contract inventory byte for byte | 53 s at 5.1 |
| `npm test` | 1 | 1,312 files: 1,303 passed, 4 failed, 5 skipped; 25,728 tests: 25,686 passed, 5 failed, 37 skipped: exactly the five environment failures (`process-table.native`, `ps.native` twice and `p269-env-names`' "kills a shell", the sandbox refusing `/bin/ps`; `preview/protocol.test.ts`, a `TMPDIR` through a symlink) | 109 s at 5.3 rising to 17.1 |
| those four files and `p379-secret-env.native.test.ts` OUTSIDE (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`) | 0 | 5 files, 58 of 58 (a first run named the secret-env file at a wrong path and ran four) | 4 s at 6.9 |
| `p379-disk.test.ts` OUTSIDE, D5 and D10 confined (the first run failed D5 and D10 because the profile denied the attacker its own ready file; its folder is allowed since, never the home) | 0 | 10 of 10 | 28 s at 6.8 |
| `sc/run.sh` three times (above; each under a lock slot released in a trap; its Funnel configuration reading was no reading, below) | 0, 1 (stopped), 0 | the readings above; his histories unmoved | 6.3, 4.8 and 8.4 min |
| `two/pkg.sh` (one `--dir` package of HEAD, `-c.mac.identity=null`), then the plist's id and document types changed and the copy signed ad hoc | 0 | 440 MB; no `CFBundleURLTypes`; `codesign --verify --deep` 0 there and on his second Mac | 36 s at 4.5 |
| `rsync` of the far folder | 0, 0 | the first wrote it LOCALLY (below); the second copied 460 MB to `~/tortie-p379r3-fix` | 2 s; 33 s |
| `two/run.sh` twice (one lock slot each; both Macs' histories around it; its Funnel configuration reading was no reading, below) | 0, 0 | tag a measured nothing (above); tag b the readings above | 0.5 and 2.6 min |
| `npm run build` again, to bring `out/` past the files the mutation runs had put back (the probe's preflight refused an older `out/`) | 0 | as above | 55 s at 5.3 |
| `node build/p379/probe-p379.mjs --preflight` (with `P379_PARENT_CHECKOUT`), `--grader-self-test` | 0, 0 | the preflight PASS; 20 graders, 102 clauses (the IL fixtures: one honest, 7 broken, 2 UNREADABLE; the run's own IL reading recorded with a broken copy) | under 1 s |
| `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p379-parent npm run probe:p379` ONCE, OUTSIDE (`scratch/p379/fixer-r3/run-probe.zsh`, one lock slot, `P379_KEEP=1`) | 0 | **20 passed, 0 failed, 0 unreadable**: PA, H0, OS, WR, OJ, KS, ST, TT, TK, RC, CU, RL, WB, DL, IL, WL, RM, SEC, PH and RUN; IL 132 s at 7.5; DL 57 ms middle, 59 slowest; WR 8 refreshes for 5 hub moves before the relaunch, 0 after | 362 s at 6.1 rising to 7.9 |
| `drive/flood3.mts` three times (the SHIPPING `serveSpool` over 20,000 planted stale entries, reads 5 ms apart) | 0 ×3 | main's worst 64.8, 30.8 and 39.4 ms; p99 21.4 to 24.1; all gone in 4.99 to 5.5 s; GC at most 1 ms | about 6 s each at 5.5 to 6.9 |
| his second Mac: `far-list.sh`, `far-remove.sh`, `far-list.sh` again; the master connection closed | 0 | listed, then removed: the folder (487 MB, 1,096 files), the scratch bundle id's preferences, its saved state and cache entries; then nothing of this round there, no process naming it; his far histories `35268 1794954196`, `45 1787091059` before and after | seconds |
| the Electron count (CLAUDE.md's command), `lock.sh status`, the histories, `df -h /`, `git status`, `git stash list`, the parent's `git status` | 0 | his Tortie (802) and other apps' crash handlers alone, none of this round's, and no process naming this round's scratch or a `gmux-p379` socket; all three slots free; `741062 1796317348`, `23166 1790702242`; 43 GiB free; nothing staged, committed or stashed (the one stash listed is his checkout's old `a31999fc`); the worktree still detached at `3e87955d`; the parent clean at `3e87955d` | 22:09, load 3.7 |

**The Funnel configuration, corrected by the third reverify.** The runners' "read before and after, equal" was not a
reading: their environment held no `TAILSCALE_BE_CLI`, `TERM` or `SHLVL`, so `tailscale serve status --json` printed
Tailscale's sentence "The Tailscale GUI failed to start" both times, and its sha256 (`b99f01b33d855260…`) is that
sentence's. The reverifier read it properly (`TAILSCALE_BE_CLI=1`, as `src/main/machines/tailscale.ts` documents, real
JSON, `219c0ba07c07ba85…` before and after each of its five runs): his 8443 entry alone and 10000 free, so nothing of
this round was left in it. A runner reads it with `TAILSCALE_BE_CLI=1` and fails on an answer that is not JSON.

**Files changed by the third fix round** (each copied into `scratch/p379/fixer-r3/before/` first): new,
`src/main/sharing/disk.ts` and the rows' files `src/main/sharing/__tests__/p379-{disk,disk-timed,idle-lines}.test.ts`;
changed, `src/main/sharing/{folder,store,keys,hub,orchestrator,setup,keys-env,wayback-door,client}.ts`,
`src/main/capabilities.ts` (the sealed send's push, the `rideHold` seam), `src/main/pocket/ipc.ts`
(`PocketHost.sharingMoved`), the rows' files `src/main/sharing/__tests__/p379-{folder,registrar}.test.ts` and
`src/main/pocket/__tests__/p379-host.test.ts`, `build/assert-shared-folder.mjs` and
`build/shared-folder-fixtures/clause-5.fixtures` (clause 5), `build/p379/probe-p379.mjs` (the relay's door-side mode and
arm IL), `build/p379/fixtures/{graders,recorded}.json` (IL's readings), `CLAUDE.md` (`gate:sharedfolder`'s row: clause 5,
its counts; `probe:p379`'s row: IL and its time) and this file (D2, D7, D8, D14, D28, D32, §7.4, §9.6, §11's IL, §17 and this section). No contract line,
CHANGELOG item, migration, menu or `HELPER_USER_FLOOR` moved.

**One slip, said whole.** In zsh, `"$H:tortie-p379r3-fix/"` reads `$H:t`, the tail modifier, so the first `rsync` was handed
a LOCAL destination and wrote the 445 MB staging folder as one untracked folder inside the operator's checkout
(`/Users/gdc/gmux`, cwd of the shell) at 21:36. It was found at once, its top level compared with the staging folder's
(the same), and removed by its exact path within the minute; his checkout's `git status --short` read empty after,
nothing else in it was touched, and the second `rsync` names the destination `"${H}:…"`.

**Left behind.** On his second Mac: nothing of this round (listed above), his far histories unmoved. On this Mac:
`scratch/p379/fixer-r3/` (93 MB: the before copies, the drivers and runners, every output and report, and probe:p379's
kept world under `probe/tmp/` with its report `probe/out/probe-p379.json` and log `probe/probe.log`, `P379_KEEP=1`); the
packaging tree, the staging copy, the packaging home and the runs' short folders under `/private/var/tmp` were removed,
and so were the relay runs' and the two-Mac run's own profiles and the second Mac's host-key record, because the
scratch apps' own confirmation store and that record name his machines, which no file of this round keeps. Nothing
staged, committed or stashed; nothing written in `wt-p379-parent`.

### His ruling on the third reverify (2026-12-04): "Land with limits stated"

The third fix round's reverify answered needs_work over two minors and two nits, none worse than 0.119.0, with the
MAJOR confirmed fixed by its chaos attack (every shared-folder call at once on a hub and a member while a confined
attacker made 11,316 folder and 7,010 file swaps at depths 1 to 6 for links into a made-up home, and an unconfined one
455 project-root swaps: the home's 195 entries byte, mode, inode and mtime equal, 0 files read, no canary anywhere).
His ruling, from the two options put to him: land with the limits stated, the gate's gaps closed, and one independent
check of the gate. What the main session did, in this worktree, moved onto origin/main `a8d2dc45` (docs only since
`3e87955d`; the delta carried with no conflict):

- **The way back's quiet wait (minor)**: stated, not fixed, in D32 and §17 with the reverify's numbers (a change the
  second Mac's agent makes on its own reaches his way-back pane up to 2,355 ms late, 3 of 16 over 1.5 s), because
  sending it at once would take the second line his ruling (b) avoided.
- **The Funnel configuration (minor)**: the third fix round's "read before and after, equal" corrected above (it was
  Tailscale's GUI sentence both times); the reverifier's real reading showed nothing left behind.
- **The start's re-run bound (nit)**: stated in D8 and §17 at a real request's speed (28.9 s at 450 ms a run).
- **The gate (nit)**: clause 5a refuses the three spellings the reverify planted (`createRequire`, a computed
  `import()`, `globalThis.process.binding`) and their siblings. An independent verifier then attacked it in a clone
  and found four ORDINARY routes still open: child_process reached by `import(` or `require(` (past clause 1, refusal
  1's guard, an idiom `src/main/scrollback/service.ts` already uses), a re-export of `fs`, `process.getBuiltinModule`,
  and electron's `shell.trashItem` (the codebase's own way to delete). The gate was widened for each: clause 1 reads a
  dynamically loaded child_process or node-pty as imported, its starters by binding and by name; clause 5 reads
  re-exports and `import x = require(…)`, refuses `.getBuiltinModule(`, holds every file of the domain to `app` and the
  `IpcMain` type from electron by a named import, and names three more helpers of other domains. What a text gate
  cannot read is stated in its header (code run from a string by a route it does not name, reflection, an unnamed
  writer, a `.mts`, `.cjs` or `__tests__` file production code imports): the shipping door is proved by its rows and
  the chaos attack, never by the gate. `gate:sharedfolder` now reads 119 fixtures, 27 one-clause ablations and 9
  controls; every new fixture was read red for its own reason, and the live tree stays green. The same verifier's
  second round confirmed all of that refused and found four more routes, each a gap of the gate as the phase first
  built it: `new Worker(<a file under the folder>)` (clause 1 read no `new` expression; the codebase uses `new
  Worker(path)` in `quickopen/coordinator.ts` and `symbols/pool.ts`), electron's `shell.openPath` reached through a
  namespace or `require` (as `config/guide.ts` reaches it), the named helpers reached through a namespace or a
  destructured `import(`, and a starter renamed by a declaration. Each is closed: clause 1 reads `new Worker(` as a
  start and refuses `node:worker_threads` in the domain, reads an opener by its receiver's shape, and follows a
  renamed starter to a fixpoint; clause 5 refuses the helpers by member, destructuring and element access. The gate
  reads 128 fixtures, 28 ablations and 9 controls. The verifier's re-run of its own plants against it: all nine that had
  passed exit 1 on their own clause, and the baseline and every control (a comment, `this.binding`, `app` and the
  `IpcMain` type, a renamed `app` import, child_process outside the domain running a program not under the folder)
  exit 0: approved, with no new round asked of it, because a text gate cannot be complete and its header states the
  classes it does not read.
- The landing battery on `a8d2dc45` plus the delta, before the gate's second widening: typecheck 0 (3 s), build 0
  (56 s, every gate inside it), vitest 1,309 files passed and 3 skipped, 25,711 tests passed and 17 skipped (120 s),
  the unsigned package 0 (50 s), `conformance:pocket`, `:pocket:hostile`, `:credentials`, `:stoppedlist`, `:watcher`,
  `:machines`, `:agents` and `:terminal` 0, `smoke:t1`, `smoke` and `smoke:t3` 0 (59, 56 and 63 s); his histories
  `741062 1796317348` and `23166 1790702242` before and after.
