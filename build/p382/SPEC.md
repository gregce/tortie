# Phase 382 — "if a project is shared (not orchestrator mode), would it be possible to virtualize and show the file system and git history for it (which is currently blank and empty as the joiner?)" — Shared Projects, Sessions: the shared project's files and git history, read only and live, on the joining Mac — SPEC

Written by the spec step on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p382`, a detached worktree at origin/main
`feec9c0e` (Phase 381 landed, this phase queued, unreleased since 0.123.0). **`git diff feec9c0e` in the worktree must
be exactly Phase 382's delta**, this file and research 150 included. Nobody rebases, pulls or merges; the main session
moves the tree at landing. THE PARENT is `/private/var/tmp/tortie-wt/wt-p382-parent` at `feec9c0e`, built
(`scratch/p382/main/build-wt-p382-parent.log` ends `exit 0`, read by this step). The recorded parents of `probe:p378`
are built too: `wt-p382-p378parent` (`aef94984`, `P378_PARENT_CHECKOUT`), `wt-p382-p380parent` (`0f6df6bc`,
`P380_PARENT_CHECKOUT`), `wt-p382-p3801parent` (`3fed991f`, `P3801_PARENT_CHECKOUT`), `wt-p382-p381parent` (`ada77a9a`,
0.123.0, `P381_PARENT_CHECKOUT`). This phase names its own parent `P382_PARENT_CHECKOUT`, `wt-p382-parent` (§10.1).
Nobody edits or installs anything in a parent.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
7 December 2026 (the heading above) and HIS TWO RULINGS of that day: (1) the owner opts in on the share sheet with ONE
checkbox, **Files and history**, ON BY DEFAULT, named in the link's line, and a link or a joined Mac from before this
phase keeps sessions alone until shared again; (2) the joining Mac sees **what git shows**: tracked files and untracked
files git does not ignore (`git ls-files` and `--others --exclude-standard`); an ignored file, `.git` itself, and
anything outside the shared folder are NEVER served. Then `docs/BACKLOG.md` "## Phase 382" whole: its mechanism, its
proof and its "What is NOT in this phase", carried here, with its mechanism item 1's "held by `src/main/fs/paths.ts`'s
containment" REPLACED on the research's evidence (D8, research 150 O5). Then research 150 (written with this spec; what
its attacks left standing binds, what fell is refused), then research 148 and 149 and Phases 377 to 381 (build/p377,
p378, p379, p380, p3801, p381 SPECs), which bound what a joining Mac may do at all. His standing rulings: no regression
against today (a scenario worse than the parent is a defect: fix it or drop the part, and name which); A PHONE IS
ANSWERED AS BEFORE (no phone route, byte, hash line of a phone or frozen set moves; `gate:onlyadd` green); no silent
widening of a share made before this phase; just enough words; no tmux vocabulary on screen; native menus only;
nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(sharing): a Sessions share can show the project's files and git history, read only` (the entry's) |
| First body line | `Phase 382: the joining Mac reads the shared project's files and git through the owner's door` (the entry's) |
| Semver | **Minor.** One item under `## Unreleased`, Added (§13), written by the phase commit with no link; the follow-up adds it |
| Lane | Build: Spec → Build (FOUR builders, disjoint files: `main`, `renderer`, `gates`, `probe`) → Integrate → Verify (three lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it widens what another person's Mac reads of the owner's disk, through the door on the public internet, and it starts git in the owner's project on another Mac's ask. Two independent methods at least, one an attack (§11): Lens A re-derives (a second recorder of the verifier's own, and every shown answer compared with the owner's own `git` and bytes by a reader the builders did not write); Lens B attacks (a hostile Mac of the verifier's own over research 150's every fallen shape, live, and its own ablations); Lens C runs the app, the per-row matrix of §10.1 at HEAD and the parent |
| Menus | **The app's menus do not move.** In a joined tab with files, the Explorer row's native menu (`ui:popupMenu`) holds only the read items the remote row menu has, and the History row's native menu only its read items (§9) |
| Contract | **Does not move** (read: `[ipc.invoke.channels]` count 287, `[sqlite.*]`, `[localStorage.keys]` count 40, `[env.names]` count 120 holds no `GIT_*` name, `[harness.smoke.modes]`, `[bundle.refusals]`; no channel, schema, key, env name or smoke mode is added; `sharing:proposeShare` gains an optional THIRD argument, and channel argument types are not inventoried). The integrator runs `gate:contract` inside the build and regenerates and names every line only if it moves |
| `HELPER_USER_FLOOR` | **201, unchanged**: no new script reaches `build/electron-run.mjs`; `probe:p378` is EXTENDED, and `build/p382/files-at.mts` starts no Electron |
| `FROZEN_SETS_FLOOR` | **5, unchanged**: no phone build, no frozen set |
| CHANGELOG | One item under Added (§13), after Phase 381's |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, NO REAL KEY, NO NETWORK.** Every agent is a stand-in under its bare name on a closed PATH
  (`build/p318/stand-in.mjs`, `build/p337/key-recorder.mjs`, as `probe:p378` already runs them), every other probed row
  hidden (`build/hidden-agents.mjs`, `agents:list` read back), and a run that would reach a real install exits 2. The
  Tailscale and DNS stand-ins only; never his real Tailscale, no ssh to his machines, no second Mac, no `gh`. No
  Simulator and no Xcode in this phase.
- **EVERY REPOSITORY A TEST SERVES IS A SCRATCH REPOSITORY THE RUN MADE**, under the run's own folder, with `HOME` in
  scratch, `GIT_CONFIG_NOSYSTEM=1` and `GIT_CONFIG_GLOBAL=/dev/null`; never one of his, never his checkout.
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name of his machines in any file; every
  path and name in a committed fixture is invented (`/Users/someone/p1`, `mac.tail00000.ts.net`, `<T>`).
- NEVER commit, stage or stash in `wt-p382`, a parent or any checkout of his. `/Users/gdc/gmux` and `/Users/gdc/runstory`
  READ ONLY. No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4 unpacked, node 22.23.1.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p382/<role>/`, never `/private/tmp`.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right
  before its signal, in a `finally`; leftovers 0. Never stop his Tortie (a bare `Tortie`; read its pid yourself), his
  tmux server or his other Claude sessions. Never open, copy or read his live profile, keychain, credentials, `~/.ssh`
  contents, `~/.claude`, `~/.codex`, `~/.gemini`, any conversation store, or a crash report under
  `~/Library/Logs/DiagnosticReports`.
- **His shell history is never written by us.** What needs neither Electron nor `/bin/ps` runs under
  `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"` for a build); what does
  runs OUTSIDE it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
  `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`. NEVER Electron, a smoke or a probe under `sandbox-exec`.
  Only `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run; a move: start nothing for 3
  minutes, stat again, report what of yours ran at that minute.
- Every Electron goes through `build/electron-run.mjs` inside `build/harness-socket.mjs` with a scratch profile, HOME
  and socket, under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p382-<role>`, released in a trap). Count
  Electrons once at the end with CLAUDE.md's command. `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main
  session's.
- Before each heavy command read `uptime` and wait while the 1-minute load is above 150; `df -h /System/Volumes/Data`
  before a build or a probe, under 8 GB free stop and report. Say the load beside every timing.
- No URL scheme or app registered with LaunchServices: no `lsregister`, no `open`, no Apple Event; a link is an
  `open-url` event emitted in main, as `probe:p378` does it.

## 0.1 What the tree and the measurements give (each binds)

1. **The owner's door at the parent answers every file and git ask 404 with no body**, refused by the door process
   itself (word `route`) before main is told: 56 asks by a joined Mac through the shipping client (§2.2), 54 by a joined
   Mac, a phone and an Orchestrator Mac through the hostile client (research 150 O1).
2. **The peer table** (`src/main/pocket/door/table.ts:190-235`): four rows, `POCKET_PEER_ROUTE_IDS` the Orchestrator's
   four; the door process forwards a peer route only while main's posted set names it (`listener.ts:430-433`,
   `wire.ts:353-370`); main posts the four while an Orchestrator device or invite exists AND a peer port was composed
   (`ipc.ts:1571-1577`); the peer handler (`peer-server.ts`) asks, in order, the quit, the posted set, the signature,
   the device's own stored routes (`peerRoutesForDevice`), then the port, then refusal 7.
3. **The scope** (`device-scope.ts`): five keys, `routes` a sorted stored copy of at most 16 ids of 1 to 16 lowercase
   letters, intersected with the door's set (`servedForDevice`) so an id the door does not serve is never served; an
   Orchestrator scope's four peer ids live inside `routes`, kept by `raisedScopeOf` and `loweredScopeOf`, and 0.119.0's
   reader read such a scope whole and hashed it equal (Phase 379 D12). Read is 6 ids, Read and write 10.
4. **The joining Mac**: a Sessions join's tab is a TOKEN project (`'<name> on <From>'`, `folderTokenOf`) on machine
   `share:<joinId>`; every folder surface asks `isSharedMachineId` first and draws nothing (`Sidebar.tsx:329,429`,
   `FilesSection.tsx:162,173`, `tree/store.ts:144`, `editor/store.ts:924`, `quickopen/store.ts`, `search/store.ts`,
   `context/store.ts`); the client holds 3 lines per door, 2 held polls, and Phase 381's yielding phone reads
   (`client.ts:377-470`).
5. **The remote face** reads through seven `machines:*` channels (`src/main/machines/ipc.ts:1182-1199,1308-1317,
   1602-1713`) whose answers the renderer's remote stores hold in memory; its file cap is `REMOTE_FILE_MAX_BYTES`
   90,000 (`src/shared/ipc/machines/filesystem.ts:343`), its tree depth `REMOTE_TREE_DEPTH` 3 and its entry cap
   `REMOTE_TREE_MAX_ENTRIES` 4,000, its history page `REMOTE_HISTORY_PAGE` 50 and ceiling `REMOTE_HISTORY_MAX_COMMITS`
   500 (`scm.ts`).
6. **`src/main/sharing/disk.ts`** is the sharing domain's one door to the disk (`gate:sharedfolder` clause 5): a place
   is a real path resolved once (`placeOf`), every open carries `O_NOFOLLOW_ANY`, `readAt` reads a regular file
   synchronously with `O_NONBLOCK`.
7. **The hostile client's output is 49,123 bytes** against `build/assert-hermetic-checks.mjs` rule 9's ceiling of
   49,152 (`assert-hermetic-checks.mjs:810`): 29 bytes of room. Any new arm needs `exitWhenWritten` (§8.4).
8. **THE PARENT, RECORDED** (§2.2): a SAME bucket of **263 answers, sha256
   `e16a7d09a2454a328cf9e28b0acc824df30e79d63063db903ea9eb01edccf3fd`**, equal over three runs at `feec9c0e` in
   `wt-p382-parent` and `wt-p382`. HEAD must reproduce it (row F0). The phone's earlier recorders hold at both trees:
   `build/p378/phone-at.mts` (cmp equal to its fixture), `build/p381/joiner-phone-at.mts` (`same` `7f242f3e…6054`),
   `build/p377/answers-at.mts` (`5ac53723…d445`); `gate:onlyadd` PASS, five frozen sets, 886 requests replayed.
9. **His histories** read `743164 1796668116` and `23166 1790702242` at this step's start (19:06) and end; unmoved.
   Load averages 3.1 to 24 during this step, almost all of it others'; 59 to 60 GB free.

## 1. The answer first

The owner's door gains five signed reads in its PEER table, `tree`, `file`, `changes`, `log` and `commit` (D1), reached
only by a device whose stored scope holds all five (D5), which ONLY a Sessions link made with the box writes (D2, D3):
a phone, an Orchestrator Mac, a link without the box and every Mac joined before this phase reach none of them, answered
the parent's 404 byte for byte (F0), and 0.123.0's own reader of such a scope reads it whole and serves it its sessions
alone, never wider (D2, research 150 O24). Every read is held to the shared folder by a descriptor on its real path,
proved by device and inode before git and after the read (D7), and to what git shows by git's own literal listing,
compared byte for byte, on every read (D8); git runs with every program the repository could name switched off and no
lazy fetch (D9), files are read by descriptor through no link, regular files only, capped at the remote face's own
90,000 bytes (D10). The joining Mac reuses the project-on-another-machine face through ONE seam in main (D20): the
seven `machines:*` reads ask the shared id first and go to the owner's door on a CONNECTION OF THEIR OWN, one files line
per join that the owner's door counts apart from the joining Mac's address's four (D23, D32; the third round, his ruling
of 2026-12-08), refreshed while the tab is open by one `changes` read on the list's 3 s tick (D24), every write
refused first (D26), nothing of the owner's written to its disk (D25). The share sheet gains one checkbox, Files and
history, on by default, named in main's line (D30); Settings marks the rows that include it (D31). The phone is
answered byte for byte as before.

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads (the tree at `feec9c0e`)

`docs/BACKLOG.md` "## Phase 382" whole; `docs/method/HOW-WE-VERIFY-THIS.md` §1; `build/p381/SPEC.md` (§0 to §15 and
§As built); research 149's shape; `src/main/pocket/device-scope.ts` whole; `door/table.ts`; `peer-server.ts` whole;
`door/listener.ts` 195-345, 420-435; `door/wire.ts` 200-230, 350-370; `ipc.ts` 530-545, 700-760, 1220-1260,
1560-1610, 3140-3200; `pairing.ts` 690-830, 1188-1201, 1866, 1978; `invites.ts` 440-530; `bind.ts` 149-180;
`src/main/sharing/disk.ts` 1-300, 470-575 and its exports; `client.ts` 195-480, 720-760, 1290-1520; `sessions.ts`
exports; `sharing/ipc.ts` 290-320; `src/main/git/exec.ts` whole; `src/main/machines/ipc.ts` 1170-1210, 1300-1320,
1595-1720; `src/shared/shared-projects.ts`; `src/shared/ipc/sharing.ts`; `src/shared/ipc/machines/{filesystem,scm}.ts`'s
shapes; `src/renderer/sharing/ShareSheet.tsx` 30-80, 365-520, 605-770; `sharing-copy.ts`'s words;
`settings/SharedProjectsSection.tsx`'s marks; `app/Sidebar.tsx` 315-445; `tree/FilesSection.tsx` 150-185;
`tree/store.ts` 130-150; `editor/store.ts` 915-930; `editor/tab-io.ts` 555-600; `machines/editor.ts` 60-130;
`machines/use-remote-reread.ts` 1-60; `state/layout.ts` 210-225; `app/menu-actions.ts` 196-214; the contract baseline's
sections; `build/assert-hermetic-checks.mjs` rule 9; `build/assert-shared-folder.mjs`'s clause index; the four research
reports and their two attacks (research 150 §9).

### 2.2 The parent, recorded (`files-at.mts`, sb.sh, exit 0 three times, under 1.3 s each, load 3.4 to 6)

Script: `/private/var/tmp/tortie-wt/scratch/p382/spec/files-at.mts` (sha256 `12f35346…3d6f`), run from the tree as
`zsh /private/var/tmp/tortie-ops/sb.sh <tree> "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <script> <tree> <out.json>"`.
It stubs `electron` as `build/p381/joiner-phone-at.mts` does. THE OWNER is the shipping door listener in process (real
TLS 1.3, mutual certificates, PROXY v2 through a forwarder of its own), with the shipping `PocketInvites`, verifier,
write handler, device routes and `createPeerHandler` behind ONE dispatch (`isDoorPeerRequest`), as `ipc.ts:1238-1250`
composes it; the posted peer set is the tree's `postedPeerRoutesOf(fields)` when `device-scope.ts` exports it (§6.1),
else the parent's rule; the files port is the tree's `createFilesPort` when `src/main/sharing/files-door.ts` exists
(§6.1). Its sessions: P1 (a plain folder) a waiting Claude Code and a shell, P2 (a deterministic scratch repository:
three commits at fixed dates, a secret committed then renamed then ignored, a changed README, an untracked file, an
ignored `.env`, `build/`, `key.secret`, `sub/x.log`, a 90,001-byte file, a link out of the project to a canary, a link
to a folder outside, a FIFO) a Claude Code and a Codex. THE JOINING Mac is the shipping `sessions.ts` and `client.ts`,
joined TWICE through the shipping slot over the forwarder by D33's harness dial: share A of P1 drafted as the parent's
sheet drafts it, share B of P2 drafted with the box (`draft(folder, name, 'sessions', true)`, which the parent's draft
ignores). The joined Mac's asks go through ITS OWN CLIENT's signed GET and POST (`read`, `post`), so the door process's
table answers first, exactly as in production; the phone's requests are handed to the composed handler with the
signature taken as verified.

Recorded, in `{ same, moves, world }`:

- **SAME, 263 answers HEAD must match byte for byte**: all 194 requests of the four frozen sets in file order and nine
  reads of a phone (six `/v1/sessions` shapes, `/v1/blocked`, a session and a screen of P2's two sessions); both
  joined Macs' `/v1/sessions`; and share A's Mac's 56 file and git asks (`/v1/tree` in ten shapes, `/v1/file` in
  twenty-four, `/v1/changes` two, `/v1/log` three, `/v1/commit` five, six paths of no route, an upper-case path, a
  dot-dot path, three POSTs), every one `404`, no body. Every `at`, `createdAt`, `blockedSince` and `readAt` number 0;
  each group's id (a digest of the run's folder) written `G<n>` in order of appearance; the scratch folder `<T>`; the
  join ids `J`x16 and `K`x16. sha256 of the bucket `e16a7d09a2454a328cf9e28b0acc824df30e79d63063db903ea9eb01edccf3fd`.
- **MOVES, 56 answers Phase 382 changes on purpose**, recorded for the diff and never compared: share B's Mac's same 56
  asks, each `404` with no body at the parent (sha256 `647892d1…a97a`).
- **WORLD**: the two lines (the end minute written `<END>`), both scopes (`read`, `*+shell`, the six read routes), the
  posted peer set (`[]`), both joins (`sessions`, `read`, open, answering, `p1` and `p2` from `mac`), the three commit
  shas (deterministic), and the owner verbs the phone's frozen writes reached.

The stable form (72,584 bytes, sha256 `3c09dcf844c39ab31fb6e635a8b4826e6fc7726894a0fabea23fff405f1ea899`) is at
`/private/var/tmp/tortie-wt/scratch/p382/spec/parent-files.json`. The `probe` builder commits the script as
`build/p382/files-at.mts` (its header naming the phase, nothing else moved but the two places §6.1 names) and the stable
form as `build/p382/fixtures/parent-files.json` (a byte copy, sha256 `3c09dcf8…a899`). Row F0 is: run at HEAD, the
record's `same` deep-equal to the fixture's `same`, and the recorder's stderr `same:` line reading `e16a7d09…f3fd`.

### 2.3 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `uptime`, `df -h`, the two history stats | 0 | load 24, 60 GB, unmoved |
| `git log`, `git status --short` in the worktree; `tail` of the parent's build log | 0 | `feec9c0e`, clean; `exit 0` |
| `files-at.mts` at `wt-p382-parent`, first | 0 | `same` differed from a second run: groups' ids are digests of the run's folder; the recorder now writes them `G<n>` |
| the same, twice at `wt-p382-parent` and once at `wt-p382` | 0 ×3 | §2.2, `same` `e16a7d09…f3fd` three times, stable form equal three times |
| the same at `wt-p382-parent`, the end minute written `<END>` | 0 | the stable form `3c09dcf8…a899` |
| `build/p378/phone-at.mts` at both trees | 0 ×2 | `cmp` equal to `build/p378/fixtures/parent-phone.json` |
| `build/p381/joiner-phone-at.mts` at both trees | 0 ×2 | `same` deep-equal, `7f242f3e…6054` |
| `build/p377/answers-at.mts` at both trees | 0 ×2 | `5ac53723…d445`, `cmp` equal to its fixture |
| `node build/assert-door-only-adds.mjs` at `wt-p382` | 0 | PASS, five frozen sets, 886 requests, 1,032 ms, load 3.1 |

Nothing launched Electron, tmux, ssh, tailscale or an agent; nothing needed `/bin/ps`. The recorder spawned
`/usr/bin/git` and `/usr/bin/mkfifo` with `spawnSync`, each waited for, in its own `mkdtemp` it removed.

---

## 3. The decisions

### 3.1 The grant: routes, scope, invite, line (builder `main`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **Five signed GETs in the PEER table**, appended after the four: `tree` `/v1/tree`, `file` `/v1/file`, `changes` `/v1/changes`, `log` `/v1/log`, `commit` `/v1/commit`; each signed, never window-only, `reads` (a GET), body cap the signed read cap. A list of their own, `POCKET_FILES_ROUTE_IDS = ['tree', 'file', 'changes', 'log', 'commit']`; `POCKET_PEER_ROUTE_IDS` STAYS the Orchestrator's four; `PocketPeerRouteId` becomes the union of both lists' members. No row in `POCKET_ROUTES`, the contract's `POCKET_ROUTE_IDS`, the route ledger, an allowed set or a frozen set: a phone route, byte or pin never moves | the entry's "added only, in the peer or share table, never a phone route"; OR0 went red when the five joined the four | research 150 O18, O22 |
| D2 | **The grant is the five ids in the scope's and the invite's stored `routes`**, beside the level's list, sorted: Read 11, Read and write 15, inside the 16. `pocketDeviceScopeOf` and the invite's reader drop a row WHOLE that holds ANY of the five but not all five, or any of the five beside any Orchestrator route; any of the three agent literals may hold them. `raisedScopeOf` and `loweredScopeOf` KEEP them (as they keep the peer routes); a lowering keeping them is still a subtraction (`isPocketSubtraction`). `holdsAnyOrchestratorRoute` reads the four alone. A Sessions scope with no files composes, raises, lowers and hashes byte for byte as today | 0.123.0's reader reads such a scope whole, hashes it equal, serves it its sessions alone (narrower, the Mac stays joined); a sixth key would unpair it there. The adversary's "never route ids" rested on SEVEN ids (17, over the cap): five fit | research 150 O24; Phase 379 D12 |
| D3 | **Written only by a link made with the box, never by anything else.** `PocketInvites.draft(folder, name, flavor = 'sessions', files = false)`: `files` true and flavor `sessions` composes `scopeRoutesFor('read', 'sessions', true)`; an Orchestrator draft never holds them. `PocketHost.proposeShare(folder, flavor?, files?)` and `sharing:proposeShare` (main's handler) pass files ONLY when the renderer sent exactly `true`; anything else is the parent's draft. A join copies the invite's routes into its scope as it copies them today (`isPocketFulfilment`, whose widenings learn the five). NO press, raise, lowering, boot pass or migration adds the five to a stored device or open invite: a Mac or link from before this phase keeps sessions alone until he shares again (his ruling 1) | no silent widening | his ruling 1; research 150 O19 |
| D4 | **Hashed and named.** The scope's tuple already carries `routes`, so the five are inside the confirm hash with no new line or key. The share line names them: `…read agent and shell sessions, files and history of <name> (<folder>).` for a `'*+shell'` invite holding the five (and `…read your agent sessions, files and history of…`, `…read your Claude Code sessions, files and history of…` for the other two literals, which no press writes with the box but a store may hold); a scoped device's line appends `, and read its files and history` before its end. ONE helper, `filesWordsOf(routes)`, answers `''` or the words, asked by both lines. A line without the five is byte for byte today's | his ruling 1, "named in the link's line" | §5 |
| D5 | **What a device reaches, and what the door forwards.** `peerRoutesForDevice(scope)` answers (the four ∩ stored) ∪ (the five ∩ stored) in the peer table's order, none for a phone; ONE pure `postedPeerRoutesOf(fields, ports)` (device-scope.ts) answers the posted set: the four while an Orchestrator device or invite exists and a peer port was composed, the five while a device or an open invite holds them and a files port was composed, in the table's order; `ipc.ts`'s `peerRoutes()` returns it and nothing else. A door with neither posts what it posts today (nothing) | O22; OR0 stays green | research 150 O22 |
| D6 | **The peer handler's one order, unchanged**: the quit, the posted set, the signature, the device's own routes (`peerRoutesForDevice`), then the port, then refusal 7 with nothing awaited. A files route reaches `deps.files.read(device, route, query, closing)` (a GET, never `acted`); `deps.files` absent answers 404. A device removed calls `files.deviceRemoved(id)` beside the peer port's | PR3's order | Phase 379 D11 |
| D32 | **The door's count, and its one exception (the third round, his ruling of 2026-12-08).** `PER_SOURCE_MAX` (4) is unchanged and is still read before TLS from the PROXY source alone. Past it a source may hold ONE connection more in its handshake (`PER_SOURCE_SPARE`, 1), whose place is decided at `secureConnection`. The door's TLS server answers `DOOR_ALPN_PROTOCOLS` (`tortie-files/1`, `tortie-share/1`, `http/1.1`; a client that names none, every phone today, is answered none). A connection that named `tortie-files/1` is a FILES LINE only when it presents a key whose pin says `files: true` (main's `doorPinsOf`, `src/main/pocket/pairing.ts`: the device's stored scope holds all five files routes, which only a Sessions link made with the box writes) and its device holds no files line yet; it then gives its place in the source's count back (`ticket.toFiles()`). Any other connection that named the files protocol is refused `source-cap` before a byte of HTTP, and every other connection must take one of the four places (`ticket.settle()`), waiting, bounded by the handshake's 10 s, only while another line of the same source is still in its handshake (it may yet prove a files line and give its place back), else refused `source-cap` before HTTP as a fifth connection always was. On a files line every route but the five is refused `route`, the 404 of an id nobody has, and on any other line a files route is refused the same way, before main is asked. A pin update whose key no longer says files cuts that device's files line at once. So a phone, a stranger, a Mac joined without the box, an Orchestrator Mac and a Mac joined before this phase hold exactly the four the parent let them hold, a phone behind the same address keeps every line it kept beside the parent's join, and a joining Mac with the box holds the parent's three and its one files line | a fifth connection must still be refused (`conformance:pocket:hostile` P3) for everyone but a proved files line, and the line must be told by something the joining Mac sends at the handshake: the PROXY header is Funnel's, the SNI must be the public name for Funnel to route it, and ALPN rides the ClientHello in the clear | his ruling of 2026-12-08 |

### 3.2 The owner's reads (builder `main`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D7 | **The folder HELD, not pinned.** The folder is the device's `scope.project`; its place is `placeOf(scope.project)` (the real path, resolved once). Each read first HOLDS it: `holdFolder(place)` opens the real path `O_RDONLY\|O_DIRECTORY\|O_NOFOLLOW_ANY`, reads `(dev, ino)` with `fstat`, and keeps the descriptor open until the read answers (an inode held open is never reused); then `git rev-parse --show-toplevel` must equal the place's real path, or every route answers `notrepo`; after the git calls and the bytes, `sameFolder(place, held)` opens the real path again the same way and must read the held `(dev, ino)`, or the answer is `moved` and carries nothing. The descriptor is closed in a `finally` | a folder renamed with another after a pin served the other folder's README 2 of 400 | research 150 O4 (its fall), O6, O14 |
| D8 | **What git shows, asked on every read, never cached.** Before git: the path is 1 to 4,096 UTF-16 units of `/`-joined segments, each non-empty, not `.` or `..`, no NUL, no C0, DEL or C1 control; the root is the one value `.`; NO segment equals `.git` or the shared folder's name (`SHARED_FOLDER_NAME`) compared case-insensitively (APFS folds case); anything else is `notshown` with git never run. Then ONE `git ls-files -z --cached --others --exclude-standard -- ':(literal)<path>'`: a file is shown exactly when the answer is `<path>\0` byte for byte (no respelling, case, NFD or `./` passes). An ignored file, a file under `.git`, a nested repository's file and anything outside the folder are `notshown`, which also answers a path that does not exist, so no answer tells an ignored file from an absent one. NOTHING here reads through `src/main/fs/paths.ts`, whose leaf is never resolved | his ruling 2; an empty pathspec lists everything | research 150 O3, O5 (its fall) |
| D9 | **Git with nothing to run.** Every git call of the files door goes through ONE composer, `filesGit(place, args, cap)` in `src/main/sharing/files-git.ts`, which calls `runGit(place.real, [...FILES_GIT_HEAD, ...emptied, ...args], { timeoutMs: SHARED_FILES_GIT_MS, maxOutputBytes: cap, env: { GIT_NO_LAZY_FETCH: '1' } })`. `FILES_GIT_HEAD` is a frozen array of literals: `-c core.fsmonitor=false -c log.showSignature=false -c core.hooksPath=/dev/null -c diff.external= -c protocol.allow=never`; `emptied` is, for every filter driver `git config -z --name-only --get-regexp '^filter\.'` (asked once a read, under the head) names, `-c filter.<name>.clean= -c filter.<name>.smudge= -c filter.<name>.process= -c filter.<name>.required=false`; every verb that takes them carries `--no-ext-diff --no-textconv`; `--end-of-options` stands before every revision. NEVER a worktree `git diff`, `diff-files`, `show -p`, `%G` or `hash-object`. `runGit` gains one optional `env`, merged after `process.env` and before its own two **Moved by the second fix round**: the drivers are read from `git config -z --name-only --list` (every key; in a UTF-8 locale the regexp listing matched no key holding a byte that is not UTF-8, so a driver named `0xFF` was never emptied and ran), every `filter.` key decoded by one fatal decoder (`exactText`) and the read refused (`failed`) with git never run for it when one is not exact UTF-8 | `status` ran the clean filter and `filter.process`; a partial clone fetched and wrote packs; `show --output` wrote a file | research 150 O8 to O11 |
| D10 | **Reads by descriptor, regular files only, the face's cap.** `readShownAt(place, segments, cap)` (disk.ts): opens `place.real/segments` with `O_RDONLY\|O_NONBLOCK\|O_NOFOLLOW_ANY` synchronously (a link at ANY component: `ELOOP`, answered `link`), `fstat` a regular file (else `notfile`: a FIFO, socket or device never blocks), reads at most `cap` bytes, answers `{ head, size }`. `cap` is `REMOTE_FILE_MAX_BYTES` (90,000, imported): a larger file sends its first 90,000 bytes, its size and `truncated: true`; a NUL in the bytes sent sends no bytes and `binary: true`. Bytes cross as base64. A tracked link is listed `link: 'leaf'` and never read, its target never read. A hard link is served as the file git lists (stated, O7) | a plain path read raced; an async open of a FIFO filled the pool | research 150 O4, O6, O7, O12, J12 |
| D11 | **`tree`: one folder, to a depth of at most three.** Query `path` (required; `.` the root) and `depth` (1, 2 or 3; default 3). ONE `ls-files -z -s --cached` and ONE `ls-files -z --others --exclude-standard` under `':(literal)<path>'` (the root: no pathspec, the folder being the top), each capped at `SHARED_TREE_LIST_MAX_BYTES` (8 MiB, the prototype's measured cap); entries are derived from the listed paths (a folder is a folder holding a shown file), to `depth`, at most `REMOTE_TREE_MAX_ENTRIES` (4,000) with `total` and `truncated`, sorted by path, and cut further so the encoded answer stays inside `DOOR_ANSWER_MAX_BYTES`. A tracked mode `120000` is `link: 'leaf'`; `160000` (a submodule) and an untracked `name/` (a nested repository) are a folder with `nested: true` and nothing under it, never entered; an untracked link is told by `kindAt`. A name that is not valid UTF-8 (a fatal decoder) or holds a control character is left out and counted in `hidden`. A listing past its cap is `toolarge`, by name | 120,000 index entries made 13 MB and threw at 8 MiB; 60,000 answered in 48 ms | research 150 O20 (its fall), J12 |
| D12 | **`file`: one shown file, both sides.** Query `path` (required). Membership (D8), then the working bytes (D10), then HEAD's side when the index tracks it and HEAD holds it: `git cat-file -s` and `git cat-file blob --end-of-options HEAD:<path>` (capped at 90,000 bytes + 1; a larger blob sends its size only), `head: 'same'` when its bytes equal the working bytes sent (never when either side was cut at 90,000 bytes: the second fix round). One answer serves the Explorer's open and a working change's two sides | the face opens a file through `reviewFile`'s two sides | research 150 O8 (`cat-file` runs nothing) |
| D13 | **`changes`: the working changes, live.** No query. `git status --porcelain=v2 -z --untracked-files=all` under D9; every entry's path AND its original path held to "what git shows" (a deleted tracked path is shown: the index holds it), the rest counted in `hidden`. Answers `revision` (the first 16 hex of sha256 over HEAD's sha, the porcelain bytes and each listed path's `lstat` size and mtime), `head`, `branch` (the checked-out branch's name, `null` when detached), `files`, `untracked`, `total`, `hidden`. ONE status per folder per `SHARE_LIST_EVERY_MS` (3,000, imported): a `changes` read within that of the last answer for the same real path, from any Mac, is handed that answer | the live tick (D24) must not cost the owner a status per Mac | research 150 O21 |
| D14 | **`log`: HEAD's history, paged.** Query `skip` (0 to `REMOTE_HISTORY_MAX_COMMITS` − 1) and `count` (1 to `REMOTE_HISTORY_PAGE`, default 50). `git log -z --format=<the local graph's format with no %D and no %G> --end-of-options HEAD --`, HEAD's ancestry alone; each row parsed by `src/main/git/graph-parse.ts` into the `GitGraphLogEntry` the remote face draws; refs: only the checked-out branch's name, on HEAD's own row; no other branch, tag or remote ref is named | branch names elsewhere may say more than he shared (§15 Q4) | research 150 §7 |
| D15 | **`commit`: one commit, and one file in it.** Query `sha` (required: 40 lowercase hex, or 64 in a SHA-256 repository by `rev-parse --show-object-format`), `path` and `orig` (optional, together held to D8's grammar). `cat-file -t` must be `commit` and `merge-base --is-ancestor --end-of-options <sha> HEAD` must hold, else `notshown`. Without `path`: `git diff-tree -r -z --no-commit-id --name-status -M --root --no-ext-diff --no-textconv --end-of-options <sha>` (against its FIRST parent for a merge), every entry's new AND old side held to THE HISTORY RULE, the rest counted in `hidden`. With `path`: the same rule on `path` and `orig`, then the two sides by `cat-file blob` (`<sha>:<path>`, `<first parent>:<orig ?? path>`), each capped as D12. THE HISTORY RULE, `historyShows(paths)`, ONE function: a path is shown when the index tracks it today, or `git check-ignore -z --stdin --no-index` does not match it | a tree's or blob's sha passed a hex rule; the half rule served a renamed secret's old side | research 150 O16, O17 (its fall); §15 Q3 |
| D16 | **Strict queries.** Each route's keys are exactly its set (`tree`: `depth`, `path`; `file`: `path`; `changes`: none; `log`: `count`, `skip`; `commit`: `orig`, `path`, `sha`), each at most once, a number decimal with no sign or leading zero inside its bound; anything else answers null (404), with nothing read | a key twice was read by its first value | research 150 O23 |
| D17 | **Bounded, caught, quiet.** The files port runs at most ONE read per device at a time, FIFO, at most 4 waiting (a fifth answered null); a read is bounded by `SHARED_FILES_READ_MS` (10,000, below the imported `ANSWER_TIMEOUT_MS`), `SHARED_FILES_GIT_MS` 10,000 each git call; EVERY git rejection and disk error is caught into a status word (`failed`), never thrown into the handler; `closing()` ends a read's wait. Nothing in `files-door.ts`, `files-git.ts` or `files.ts` logs a path, a name, a sha, a message or a byte: at most one line per status word per process | a FIFO at `.gitignore` hung status; a thrown rejection 64 of 400 | research 150 O12 |
| D18 | **The answers** are §6.1's shapes, each with `status` ∈ `ok`, `notshown`, `notfile`, `link`, `notrepo`, `toolarge`, `moved`, `failed`; a device without the grant never reaches them (the peer handler's 404). Every answer is checked against `DOOR_ANSWER_MAX_BYTES` as encoded before it leaves | the door's 2 MiB | research 150 J12 |

### 3.3 The joining Mac (builders `main` for main, `renderer` for the window)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D19 | **No link key, no stored field: the owner's door holds the grant.** `src/main/sharing/files.ts` asks the owner one `GET /v1/tree?path=.&depth=1` (since the third round on the join's files line, opened only once a window line's handshake said the door holds one, D23; a probe the owner never answered moves nothing) when a Sessions join's tab is open and the join answers, again each time the tab opens or the join turns answering, never otherwise on its own; `200` sets the join's in-memory `files: true`, `404` false; nothing is written to the sealed joins store; `SharedJoin` (the renderer's view) gains `files?: true` and `filesRevision?: number`, set only in memory. An Orchestrator join is never asked (it has its own copy) | a link key breaks every default link at 0.123.0; a stored field is erased by a 0.123.0 write | research 150 J3, J11 (its fall) |
| D20 | **ONE seam in main.** In `src/main/machines/ipc.ts` the seven reads (`listTree`, `reviewFiles`, `reviewFile`, `readHistory`, `readCommitFiles`, `readCommitFile`, `readBranch`) ask `isSharedMachineId(input.machineId)` as their FIRST statement and hand a shared input to `files.ts`'s reader of the same name; EVERY OTHER `machines:*` handler that takes a machine id (the writes `putFile`, `makeDir`, `renameEntry`, `trash`, `stage`, `unstage`, `commit`; the reads `readRuns`, `readContext`, the arch reads, `listFiles`, the dir picker, search) refuses a shared id as its first statement, in its own answer's "not connected" shape or with the throw it already throws for a machine with no context, and composes nothing. The list of seven is ONE frozen array in `files.ts`. No new channel; no renderer transport besides `window.gmux.machines` | the write channels refused only by absence | research 150 J4, J5 |
| D21 | **Paths.** A shared tab's root is its token; `files.ts` strips exactly `<token>/` (the join's own `folderTokenOf(name, from)`) and refuses any other path with nothing asked; it answers the SAME shapes the remote face's reads answer, with `machineLabel` the join's From, every path `<token>/<relative>`, `readAt` this Mac's clock, and the owner's status words mapped to the face's own (`notshown`, `notfile`, `link` → the tree's `missing` or the pair's refusal; `notrepo` → `notRepo`; `toolarge` → `truncated`; `moved`, `failed`, a fault or a 404 → `unreachable`) | the face draws every sentence from its own words | research 150 J1, J2 |
| D22 | **Every owner answer checked before it is used**: `status` one of D18's words; every path relative, its segments as D8, its name held to `../sharing/held-text.ts`'s `visibleTextRefusal` (bidi marks and controls refused); counts inside D11's and D14's caps; base64 that decodes to at most 90,000 bytes; shas of the repository's length; anything that fails is DROPPED and counted, never drawn; an answer that fails whole is `unreachable` | hostile names; a joined Mac's renderer draws another person's bytes | research 150 J12 |
| D23 | **A line of its own (REWRITTEN by the third round, his ruling of 2026-12-08, "Redesign: own line").** Each join holds ONE FILES LINE: `ShareClient.filesRead(target, ms)` hands its exchange `this.filesAgent`, a `PinnedAgent` behind a gate of its own (`new DoorLines(1)`) whose every connection offers the ALPN protocol `SHARE_FILES_ALPN` (`tortie-files/1`, `src/main/pocket/door/limits.ts`) alone; every window line, `/pair` included, offers `SHARE_WINDOW_ALPN` (`tortie-share/1`) and then `http/1.1`. No files read rides a window line and no window request or read of his phone rides the files line, so a files read cannot hold, delay or be queued ahead of a key, a list read, a pane's poll or his phone's read, in any order: the window's gate (`DoorLines`) is the parent's, counting the window's requests and his phone's reads alone. THE DOOR SAYS IT: a window line's handshake that the owner's door answered with `SHARE_WINDOW_ALPN` sets `DoorLines.filesLine` true, one answered with no protocol or `http/1.1` false; `filesRead` opens nothing while it is not true (`nodial`, nothing sent), so against an owner at 0.124.0 or earlier nothing new is opened and every answer is the parent's, and a files line the door did not answer as one is closed before a byte of a request. Reads on the line are queued one at a time per join, the next no sooner than 250 ms after the last began (`SHARED_FILES_GAP_MS`, at most four a second), each bounded by `PHONE_SHARE_READ_MS` (10 s) from its ASK, its turn in the lane included; the line is kept alive and idle-closed after `SHARE_IDLE_LINE_MS` as a window line is, through `retireLine`, and opened again on the next read. A read whose line broke is not asked again here. Everything the first two rounds added to ration files reads on the window's lines is gone (`roomForFiles`, `filesRoom`, `SHARE_PANE_GAP_MS`, `panesBetweenPolls`, `filesFlying`, a held poll naming its pane, `begin`'s files and pane arguments) | the two rounds' rationing held no rule in every order: the second reverify measured a key 188 ms to 8.1 s behind a files read that began before a second pane opened, his phone's relay 457 to 2,101 ms behind one, and a key 130 to 385 ms behind a files read and the list read together | his ruling of 2026-12-08; the second reverify |
| D24 | **Live, within the lines.** While a join with `files` has its tab open, the main window focused (`startSharedFiles({ focused })`, wired from `capabilities.ts`) and a files read was asked in the last `SHARE_LIST_QUIET_MS` (30,000, imported), `files.ts` reads `changes` every `SHARE_LIST_EVERY_MS` (3,000) on the join's files line (D23), and a tick starts nothing while that join's files read is out or waiting; a moved `revision` increments the join's `filesRevision` and pushes the joins; a `changes` answer under 3,000 ms old serves `reviewFiles` with no second read. The renderer's reread hook gains a FIFTH moment, `moved`, for a share target alone: a view that is looked at reads again once (the 150 ms coalescing window), being the tree's expanded folders, Changes, History's first page and the open tabs of that share | his "live"; one status per tick at the owner (D13) | the entry; research 150 §7 |
| D25 | **Nothing of the owner's on the joining Mac's disk.** No byte of a file, no file or folder name under the share, no commit message, sha or diff is written: `gmux.treeOpen.<key>` and `gmux.quickopen.recents` are never written for a share target; no Architecture mirror (`remote-arch.ts` is never reached for a share), symbol index, search index or Context read; main logs none of them. Collapsed-section and scope flags keyed by the target key (no file name in them) are written as for any target. Proved by a canary search of the joining Mac's profile and HOME (§10.1 FD) | "with nothing copied to its disk" | research 150 J6, J7 |
| D26 | **Every write refused, first, with one sentence.** Main: D20. Window: in a shared tab no write control is drawn: the Explorer's menu has no New File, New Folder, Rename, Duplicate, Move to Trash, Reveal in Finder, Open in Terminal or Copy Path (Copy Relative Path stays), a drop answers `DROP_ON_SHARED`; Source Control draws no commit box, no stage or unstage, no Runs, no branch switch; the editor is read only with ONE band, `sharedFilesReadOnly(from)` = `Read only. These files are on <From>.`, its words in `src/renderer/sharing/sharing-copy.ts`; ⌘S on such a tab says the same band. No sentence of the remote face's write words is drawn for a share | the entry's "every write surface absent or refused with its sentence"; `conformance:machines` reads the face's own write sentences, which do not move | research 150 J5, J6 |
| D27 | **Hostile bytes inert.** In a shared tab the markdown preview loads NO image (every image is drawn as the preview's blocked placeholder) and a link opens only a path inside the share (through the share, read only); any other link is drawn and does nothing; an SVG stays a `data:` URL in an `<img>`; a shared pane's terminal draws no path link (unchanged). A machine tab's preview does not change. Since Phase 382.1 the tab decides (build/p3821/SPEC.md D3, D4), never the root's spelling | the resolver reached the joining Mac's own files | research 150 J8, J9 |
| D28 | **The face's words for a share.** `machineLabelFor` answers the join's From for a `share:` id, `machineAnswering` the join's `answering`, `remoteWriteFolderIn` `never` (so no sentence about confirming a machine is drawn); read from the sharing slice by ONE helper in `src/renderer/sharing/place.ts` | the raw `share:<hex>` would be drawn | research 150 J6 |
| D29 | **What a shared tab with files draws.** The Explorer and Source Control views only; Search, Context and Architecture stay the empty view they are today; ⌘P lists nothing for it (unchanged). A tab whose join has no `files` draws exactly today's tab | the entry's "What is NOT"; research 150 J7 | §15 Q7 |

### 3.4 The share sheet and Settings (builder `renderer`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D30 | **One checkbox, `Files and history`, on by default**, drawn under Mode in Sessions mode alone (an Orchestrator share has its own copy). Each value has its own draft: a change of the box asks main again (`proposeShare(folder, undefined, true)` when ticked, the parent's `proposeShare(folder)` when not) and draws nothing of the old draft meanwhile; Make link is pressed only over a draft whose `files` equals the box (`shareMayPress`), so a line is never recorded under the other value's face; after the press the box is off (the invite's). `SharedShareDraft` gains `files?: true`. The line is main's (D4). The sheet's words grow by three in the box and three in the line | his ruling 1; Phase 379's Mode pattern | §5 |
| D31 | **Settings says which shares include it.** An open invite row and a joined Mac row whose stored routes hold the five draw ONE mark, `span.set-shared-files`, `role="img"`, its hover and label `FILES_AND_HISTORY` (`Files and history`), beside the shell mark (`span.set-shared-shell`), with tokens only; `SharedJoinedMac` and `SharedOpenInvite` gain `files?: true`, set by `ipc.ts`'s status composer beside `everyAgent` and `shells`. Nothing else on the page moves | "Settings' rows say which shares include it" | the entry |

### 3.5 What stays narrow, stated

Files and history are read only at both levels: Read and write lets a joined Mac type into sessions, never write a
file. A joining Mac with the box holds one connection to the owner's door more than the parent's three, its files line,
and nothing else rides it. A share from before this phase, a link made without the box, an Orchestrator join, a phone and the way back read
nothing new. A folder that is not the top of its repository shows sessions only (`notrepo`). History is HEAD's alone,
naming no other ref. A folder whose shown names pass 8 MiB in one listing (about 70,000 files under it, research 150
O20) says so rather than listing. A file past 90,000 bytes shows its first 90,000 bytes and its size. No search, ⌘P, Context or
Architecture for a shared tab. The joining Mac learns a link includes files when its tab opens. Nothing on the owner's
side is written: no index refresh (`GIT_OPTIONAL_LOCKS=0`, research 150 O13), no fetch, no program of the repository's.

---

## 4. The design, item by item

### 4.1 The door: `door/table.ts`, `door/wire.ts`, `device-scope.ts`, `peer-server.ts` (builder `main`)

- `table.ts`: D1's five rows appended to `POCKET_PEER_ROUTES` (a GET each), `POCKET_FILES_ROUTE_IDS`, the union type;
  `matchPocketPeerRoute` unchanged. `wire.ts`: `isDoorPeerRequest` asks the union (the four ∪ the five); `peerRoutesOf`
  keeps its length cap (now nine). `listener.ts` moves only if its body-cap cast names the four (it reads `reads`).
- `device-scope.ts`: `POCKET_FILES_ROUTES` (the five, sorted: `changes`, `commit`, `file`, `log`, `tree`),
  `holdsFilesRoutes`, `holdsAnyFilesRoute`, `scopeRoutesFor(level, flavor?, files?)`, the reader's two refusals (D2),
  `withKeptPeerRoutes` keeping both lists, `peerRoutesForDevice` (D5), `postedPeerRoutesOf` (D5), `filesWordsOf` lives in
  `pairing.ts` beside `agentWordsOf`. The header gains a "## A Sessions scope may carry files (Phase 382)" section.
- `peer-server.ts`: `PocketPeerHandlerDeps.files?: PocketFilesPort` (§6.1) and the dispatch of D6.

### 4.2 The owner's reads: `files-door.ts`, `files-git.ts`, `disk.ts`, `git/exec.ts` (builder `main`)

- `src/main/sharing/files-git.ts` (new): `FILES_GIT_HEAD`, `filesGit` (D9), `shownExactly(place, path)` (D8),
  `historyShows(place, paths)` (D15). It imports `runGit` from `../git/exec` and nothing that starts a process.
- `src/main/sharing/files-door.ts` (new): `createFilesPort(deps)` (§6.1): the per-device queue, the five composers
  (D11 to D15), the hold (D7), the status cache of D13, the strict queries (D16), the caps (D10, D11, D18).
- `disk.ts`: `holdFolder(place)`, `sameFolder(place, held)` and `readShownAt(place, segments, cap)` (§6.1), each
  opening with `O_NOFOLLOW_ANY`, by the place's real path, synchronous, `O_NONBLOCK` for a file, closed in a `finally`.
- `src/main/git/exec.ts`: `RunGitOptions.env?: Readonly<Record<string, string>>`, merged after `process.env` and before
  `GIT_OPTIONAL_LOCKS` and `GIT_TERMINAL_PROMPT`, so a caller cannot unset either. No other caller passes it.

### 4.3 `invites.ts`, `pairing.ts`, `ipc.ts`, `capabilities.ts` (builder `main`)

- `invites.ts`: D3's fourth argument. `pairing.ts`: the invite reader and `isPocketFulfilment` learn D2's two
  refusals; `filesWordsOf` and the two lines (D4). `ipc.ts`: `PocketHostDeps.files?: PocketFilesPort`, an absent port
  answering null; `peerRoutes()` → `postedPeerRoutesOf`; `proposeShare(folder, flavor?, files?)`; the status marks
  (D31); `deviceRemoved` on both ports. `capabilities.ts`: `files: createFilesPort({})` handed to `PocketHost` beside
  `peer`, and `startSharedFiles({ focused: () => <the main window is focused> })` beside `startSharedProjects`.
- `src/main/sharing/ipc.ts`: `sharing:proposeShare`'s handler passes `files` only when the third argument `=== true`.
  `src/preload/sharing.ts`: `proposeShare(folder, flavor?, files?)`. `src/shared/ipc/sharing.ts`: the req type and the
  optional fields of D19, D30, D31.

### 4.4 The joining Mac's main: `files.ts`, `client.ts`, `sessions.ts`, `machines/ipc.ts` (builder `main`)

- `src/main/sharing/files.ts` (new, §6.1): D19 to D24's reader; it reaches the owner only through `ShareClient.filesRead`
  of the join's own client; it imports no `fs` (`gate:sharedfolder` clause 5) and logs nothing of what crosses.
- `client.ts`: `filesRead(target, ms)` on the join's own files line (`filesAgent`, `new DoorLines(1)`), the window's lines naming `SHARE_WINDOW_ALPN` and `DoorLines.filesLine` (D23; the third round).
- The door (the third round, D32): `src/main/pocket/door/limits.ts` (`SHARE_FILES_ALPN`, `SHARE_WINDOW_ALPN`, `DOOR_ALPN_PROTOCOLS`, `PER_SOURCE_SPARE`, the source ticket), `door/listener.ts` (the ALPN answer, the place decided at `secureConnection`, the files routes held to the files line), `door/wire.ts` (a pin's `files`), `pairing.ts`'s `doorPinsOf` and `ipc.ts`'s `pins()`.
- `sessions.ts`: the in-memory `files` and `filesRevision` on a join's view, set only by `files.ts` through one
  exported setter; nothing written to the store.
- `machines/ipc.ts`: D20.

### 4.5 The window (builder `renderer`)

- `app/Sidebar.tsx`: a shared tab whose join has `files` draws the Explorer and Source Control views; every other view
  stays empty (D29).
- `tree/FilesSection.tsx`, `tree/store.ts` (`readsNothing` true only for a share without files), `tree/use-tree-model.ts`
  (no `gmux.treeOpen` write for a share), `tree/tree-menu.ts` and `use-tree-menu.ts` (D26's items), the drop path
  (D26).
- `editor/store.ts` (`openFromRequest` admits a share with files), `editor/tab-io.ts` (no `putFile` for a share; the
  band), `editor/tab-readonly.ts` (the share's reason), the markdown preview's resolvers (D27).
- `scm/ScmSection.tsx`, `RemoteHistorySection.tsx`, `RemoteBranchSection.tsx` (the branch's name only),
  `RemoteRunsSection.tsx` (not drawn for a share), `remote-changes.ts`, `remote-history.ts`, `remote-branch.ts`.
- `state/machines-slice.ts` (D28 through `sharing/place.ts`), `machines/use-remote-reread.ts` (the fifth moment),
  `state/sharing-slice.ts` (`files`, `filesRevision`), `quickopen/recents.ts` (no share target).
- `sharing/ShareSheet.tsx`, `sharing/sharing-copy.ts` (§5), `sharing/place.ts` (new), `settings/SharedProjectsSection.tsx`
  (D31).

---

## 5. Words

| Where | Word | Owner |
| --- | --- | --- |
| The share sheet's checkbox, Sessions mode | `Files and history` | `FILES_AND_HISTORY`, `src/renderer/sharing/sharing-copy.ts` |
| Main's share line, box ticked (the `'*+shell'` invite a press writes) | `Lets the first Mac that opens your link before <Ddd HH:MM> read agent and shell sessions, files and history of <name> (<folder>).` | `shareLineOf` + `filesWordsOf`, `src/main/pocket/pairing.ts` |
| A scoped device's line, files held | `…sessions in <folder>, and read its files and history` | `scopedDeviceLine` + `filesWordsOf` |
| Settings' mark's hover and label | `Files and history` | `FILES_AND_HISTORY` |
| A shared file's band; ⌘S on it | `Read only. These files are on <From>.` | `sharedFilesReadOnly(from)`, `sharing-copy.ts` |

Every other sentence a shared files view draws is the remote face's own (`src/renderer/machines/{explorer,editor,scm,
history,branch}.ts`) with the join's From as its label. No new word names a route, a scope, a link key or git.

---

## 6. The seams (exact text; written FIRST by the builder named, read by the others)

### 6.1 Main (builder `main` writes these first; `renderer`, `gates` and `probe` build against them)

```ts
// src/main/pocket/door/table.ts — appended; the four rows above do not move
export const POCKET_FILES_ROUTE_IDS = ['tree', 'file', 'changes', 'log', 'commit'] as const;
export type PocketFilesRouteId = (typeof POCKET_FILES_ROUTE_IDS)[number];
// PocketPeerRouteId becomes:  (typeof POCKET_PEER_ROUTE_IDS)[number] | PocketFilesRouteId
// POCKET_PEER_ROUTES gains, after `answer`:
//   { id: 'tree', method: 'GET', path: '/v1/tree' }, { id: 'file', method: 'GET', path: '/v1/file' },
//   { id: 'changes', method: 'GET', path: '/v1/changes' }, { id: 'log', method: 'GET', path: '/v1/log' },
//   { id: 'commit', method: 'GET', path: '/v1/commit' }

// src/main/pocket/device-scope.ts — appended
export const POCKET_FILES_ROUTES: readonly string[];            // ['changes','commit','file','log','tree']
export function holdsFilesRoutes(routes: readonly string[]): boolean;     // EVERY one of the five
export function holdsAnyFilesRoute(routes: readonly string[]): boolean;   // ANY one
// scopeRoutesFor(level, flavor?, files?: boolean)  (files only with flavor absent or 'sessions')
export function postedPeerRoutesOf(
  fields: { phones: readonly { scope?: PocketDeviceScope }[]; invites?: readonly { routes: readonly string[] }[] },
  ports: { peer: boolean; files: boolean }
): readonly PocketPeerRouteId[];

// src/main/pocket/peer-server.ts — appended
export interface PocketFilesPort {
  read(device: PocketPhoneFields, route: PocketFilesRouteId, query: URLSearchParams, closing: () => boolean): Promise<unknown | null>;
  deviceRemoved(deviceId: string): void;
}
// PocketPeerHandlerDeps gains:  readonly files?: PocketFilesPort;

// src/main/pocket/invites.ts
//   draft(folder: string, name: string, flavor: SharedFlavor = 'sessions', files = false)
// src/main/pocket/pairing.ts — appended
export function filesWordsOf(routes: readonly string[]): string;   // '' or the words D4 names

// src/main/git/exec.ts
//   RunGitOptions gains:  env?: Readonly<Record<string, string>>;

// src/main/sharing/disk.ts — appended
export interface HeldFolder { readonly dev: number; readonly ino: number; release(): void }
export function holdFolder(place: Place): HeldFolder | null;
export function sameFolder(place: Place, held: HeldFolder): boolean;
export function readShownAt(place: Place, segments: readonly string[], cap: number):
  { head: Buffer; size: number } | 'link' | 'notfile' | null;

// src/main/sharing/files-git.ts (new)
export const SHARED_FILES_GIT_MS = 10_000;
export const SHARED_TREE_LIST_MAX_BYTES = 8 * 1024 * 1024;
export const FILES_GIT_HEAD: readonly string[];
export function filesGit(place: Place, args: readonly string[], cap: number): Promise<GitResult>;
export function shownExactly(place: Place, path: string): Promise<boolean>;
export function historyShows(place: Place, paths: readonly string[]): Promise<readonly boolean[]>;

// src/main/sharing/files-door.ts (new, the OWNER's port)
export const SHARED_FILES_READ_MS = 10_000;
export const SHARED_FILES_WAITING_MAX = 4;
export function createFilesPort(deps: { now?(): number; place?(folder: string): Place | null }): PocketFilesPort;

// src/shared/ipc/shared-files.ts (new): the wire between the two Macs
export type SharedFilesStatus = 'ok' | 'notshown' | 'notfile' | 'link' | 'notrepo' | 'toolarge' | 'moved' | 'failed';
export interface SharedFilesSide { readonly b64: string; readonly bytes: number; readonly truncated: boolean; readonly binary: boolean }
export interface SharedTreeEntry { readonly path: string; readonly kind: 'dir' | 'file'; readonly link?: 'leaf'; readonly nested?: true }
export interface SharedTreeAnswer { readonly status: SharedFilesStatus; readonly path: string; readonly depth: number;
  readonly entries: readonly SharedTreeEntry[]; readonly total: number; readonly truncated: boolean; readonly hidden: number }
export interface SharedFileAnswer { readonly status: SharedFilesStatus; readonly path: string;
  readonly work: SharedFilesSide | null; readonly head: SharedFilesSide | 'same' | null }
export interface SharedChangeEntry { readonly path: string; readonly orig: string | null; readonly index: string; readonly work: string }
export interface SharedChangesAnswer { readonly status: SharedFilesStatus; readonly revision: string; readonly head: string | null;
  readonly branch: string | null; readonly files: readonly SharedChangeEntry[]; readonly untracked: readonly string[];
  readonly total: number; readonly hidden: number }
export interface SharedLogAnswer { readonly status: SharedFilesStatus; readonly head: string | null; readonly branch: string | null;
  readonly entries: readonly GitGraphLogEntry[]; readonly skip: number; readonly hasMore: boolean }
export interface SharedCommitAnswer { readonly status: SharedFilesStatus; readonly sha: string;
  readonly files: readonly { path: string; orig?: string; status: GitCommitFileState }[]; readonly hidden: number }
export interface SharedCommitFileAnswer { readonly status: SharedFilesStatus; readonly sha: string; readonly path: string;
  readonly old: SharedFilesSide | null; readonly new: SharedFilesSide | null }
export const SHARED_FILES_QUERY_KEYS: Readonly<Record<'tree' | 'file' | 'changes' | 'log' | 'commit', readonly string[]>>;
//   { tree: ['depth','path'], file: ['path'], changes: [], log: ['count','skip'], commit: ['orig','path','sha'] }

// src/main/sharing/files.ts (new, the JOINING Mac's reader)
export const SHARED_FILES_CHANNELS = ['machines:listTree', 'machines:reviewFiles', 'machines:reviewFile',
  'machines:readHistory', 'machines:readCommitFiles', 'machines:readCommitFile', 'machines:readBranch'] as const;
export function sharedListTree(input: RemoteTreeListInput): Promise<RemoteTreeListing>;
export function sharedReviewFiles(input: MachineReviewInput): Promise<MachineReviewList>;
export function sharedReviewFile(input: MachineReviewFileInput): Promise<MachineReviewPair>;
export function sharedReadHistory(input: MachineHistoryInput): Promise<MachineHistoryResult>;
export function sharedReadCommitFiles(input: MachineCommitFilesInput): Promise<MachineCommitFilesResult>;
export function sharedReadCommitFile(input: MachineCommitFileInput): Promise<MachineCommitFilePair>;
export function sharedReadBranch(input: MachineBranchInput): Promise<MachineBranchResult>;
export function startSharedFiles(deps: { focused(): boolean }): void;
export function disposeSharedFiles(): void;

// src/main/sharing/client.ts — appended
//   ShareClient.filesRead(target: string): Promise<DoorExchange>;   DoorLines.roomForFiles(): boolean

// src/shared/ipc/sharing.ts
//   SharedJoin gains (optional, LAST):        files?: true; filesRevision?: number;
//   SharedJoinedMac, SharedOpenInvite gain:   files?: true;
//   SharedShareDraft gains:                   files?: true;
//   'sharing:proposeShare': { req: [folder: string, flavor?: SharedFlavor, files?: boolean]; res: SharedShareDraft }
```

The recorder's two places (`build/p382/files-at.mts`, §2.2): it reads `scopeMod.postedPeerRoutesOf(fields())` when it
is a function (the `probe` builder passes `{ peer: false, files: true }` as its second argument at HEAD, the one edit) and
`createFilesPort({})` when `files-door.ts` exists; it shares B with `invites.draft(P2, 'p2', 'sessions', true)`.

### 6.2 The window (builder `renderer` writes these first; `gates` and `probe` read them)

```ts
// src/renderer/sharing/sharing-copy.ts — appended
export const FILES_AND_HISTORY = 'Files and history';
export const sharedFilesReadOnly = (from: string): string => `Read only. These files are on ${from}.`;
// src/renderer/sharing/place.ts (new)
export function sharedPlaceOf(machineId: string): { label: string; answering: boolean; files: boolean; revision: number } | null;
// selectors the probe reads: input[data-sharing-files] (the checkbox), span.set-shared-files (Settings' mark),
// [data-shared-files-band] (the editor's band)
```

---

## 7. What moves on purpose

- **A Mac joined with the box**: its five file and git asks are answered (§2.2 MOVES) where the parent answered 404.
- **The peer table** holds nine rows; `isDoorPeerRequest` asks nine ids; `PocketPeerRouteId` is the union;
  `peerRoutes()` is `postedPeerRoutesOf`'s.
- **A Sessions invite made with the box**: its stored routes (11), its line, the scope it writes (11; 15 raised).
- **`scopeRoutesFor`, `withKeptPeerRoutes`, the two scope and invite readers, `isPocketFulfilment`'s widenings** learn
  the five.
- **The share sheet**: a checkbox and, ticked, a longer line; its words; `probe:p3782`'s graders that hold HEAD's sheet
  and Settings page to the parent's (§10.2).
- **Settings**: one mark on rows that hold the five.
- **`sharing:proposeShare`** takes an optional third argument; the preload passes it.
- **`runGit`** takes an optional `env`.
- **Nothing else**: no phone route, route pin (`R4`), ledger row, allowed set, frozen set, phone hash line, channel,
  contract line, localStorage key, env name, smoke mode or app menu item. A share made WITHOUT the box, every device and
  invite stored before this phase, a phone and an Orchestrator Mac read the parent's bytes (F0).

---

## 8. The gates

### 8.1 Vitest rows. Every title BEGINS with its row id; each is red under its own ablation in `ablation:p313`'s new arms or the builder's own proof, named in its report

**`src/main/sharing/__tests__/p382-files-door.test.ts`** (builder `main`; a scratch repository made in the test, as §2.2
makes P2, and one OUTSIDE canary folder; the shipping `createFilesPort` driven directly with a device row):

| Row | Holds | Red without it |
| --- | --- | --- |
| F1 | Honest reads: `tree` of `.` at depth 1 and 3, `src`; `file` of a tracked, a changed, an untracked file (both sides, `head: 'same'` for an unchanged one); `changes`; `log` pages; `commit` list and a file's two sides; each equal to the test's own `git` and bytes | — |
| F2 | HIS RULING 2: `.env`, `.ENV`, `build/out.txt`, `key.secret`, `sub/x.log`, `.git/config`, `.GIT/config`, `.tortie-shared/x`, `../outside/secret.txt`, `src/../.env`, `./README.md`, `README.MD`, the NFD spelling of an NFC name, an empty path, `link-out`, `linkdir-out/secret.txt`, a nested repository's file: each `notshown` (or `link`), with no canary in any answer and `git` never run for the first eight | the D8 grammar / the byte-equal compare / `.git` folded |
| F3 | THE RACE: a worker swapping a folder of the project for a link out while reads run, 2,000 reads: 0 canaries; and the FOLDER renamed with another (research 150's a4) while reads run, 400 reads: 0 answers of the other folder's bytes, every such read `moved` or the folder's own | `O_NOFOLLOW_ANY` dropped / the after-proof dropped (D7) |
| F4 | GIT RUNS NOTHING: a repository whose config names `core.fsmonitor`, `gpg.program` (with `log.showSignature=true` and a signed-looking commit object), a textconv, an ext-diff, a clean, smudge and `process` filter (in `.gitattributes` AND `.git/info/attributes`), each a marker script; every route read: 0 markers. A blobless partial clone of a scratch bare remote: a `commit` + `path` read answers `failed` or the blob it holds, 0 fetches, its pack count unchanged | each element of `FILES_GIT_HEAD`, the emptied drivers, the env |
| F5 | THE HISTORY RULE, BOTH SIDES: a secret committed, renamed, then ignored: `commit` lists neither side's name, `hidden` 1; the two sides by `path`+`orig` are `notshown`; a tracked forced-add stays shown | the half rule |
| F6 | SHAS: `HEAD`, `HEAD:.env`, a tree's sha, a blob's sha, the stash commit, a commit on another branch only, a 39-hex, upper-case hex: each `notshown`, nothing read | `^{commit}` / ancestry |
| F7 | `notrepo`: a subfolder of a repository and a folder inside a home repository answer `notrepo` on all five routes | the toplevel check |
| F8 | CAPS: a 90,001-byte file sends 90,000 bytes, `truncated`, its size; a file with a NUL `binary` with no bytes; a FIFO `notfile` answered at once (the event loop never blocked over 50 ms); a listing of 120,000 index entries `toolarge` within the git bound; every encoded answer ≤ `DOOR_ANSWER_MAX_BYTES` | D10, D11, D18 |
| F9 | STRICT QUERIES: each route with a key twice, an unknown key, `count=0`, `count=51`, `skip=-1`, `depth=4`, `depth=01`: null, nothing read | D16 |
| F10 | BOUNDED: a FIFO at `.gitignore` (status hangs): `changes` answers `failed` within `SHARED_FILES_READ_MS`, the port answers the next read, nothing thrown; one read per device at a time, a fifth waiting answered null | D17 |
| F11 | THE STATUS CACHE: two devices of one folder ask `changes` 10 times each within 3 s: ONE `status` run; after 3 s, one more | D13 |
| F12 | QUIET: no log line names a path, a name, a sha or a canary across F1 to F11 (the log captured) | D17 |
| F13 | Hostile names: a name holding `\n`, an `ESC` sequence, invalid UTF-8: left out of `tree`, counted in `hidden`; a name with a bidi mark is sent (the owner holds the byte rule, the joiner the drawing rule, J7) | D11 |

**`src/main/pocket/__tests__/p382-door.test.ts`** (builder `main`; the p378/p381 door harness, the shipping listener and
peer handler):

| Row | Holds | Red without it |
| --- | --- | --- |
| P1 | A Mac joined with the box reaches the five; a Mac joined without it, a phone, an Orchestrator Mac and a device whose scope holds four of the five: 404, the port asked 0 times | `peerRoutesForDevice` |
| P2 | The posted set: none with no files device or invite; the five with one; the four and the five with both; the four alone with an Orchestrator share and no files port | `postedPeerRoutesOf`; OR0's shape |
| P3 | The scope reader: five ids with `'*+shell'` read whole (Read 11, Read and write 15); four of five, the five beside an Orchestrator id: dropped whole; a Sessions scope with none byte for byte as before | D2 |
| P4 | `raisedScopeOf` and `loweredScopeOf` keep the five; a lowering is still a subtraction; no press composes the five into a scope that lacked them | D2, D3 |
| P5 | The hash and the lines: a box share's line and its device's line (§5); a share without the box, every line and the hash byte for byte the parent's | D4 |
| P6 | THE PARENT'S READER over HEAD's store (driven through `wt-p382-parent`'s `device-scope.ts` and `pairing.ts`, read by path as `build/p3801/shell-at` does): a five-id scope and invite read whole, hash equal, served the six reads, peer routes none | research 150 O24 |
| P7 | `proposeShare(folder)`, `(folder, undefined, false)`, `(folder, undefined, 'yes')`: the parent's draft; `(folder, undefined, true)`: the box's; `(folder, 'orchestrator', true)`: the Orchestrator draft with no files | D3 |

**`src/main/sharing/__tests__/p382-files-joiner.test.ts`** (builder `main`; the p381 preamble: the shipping owner door on
loopback behind a delaying PROXY v2 forwarder and the shipping `sessions.ts` and `client.ts` joined through the slot):

| Row | Holds | Red without it |
| --- | --- | --- |
| J1 | The probe: a join with the box reads `files: true` once its tab is open; without it `false`; an Orchestrator join is never asked; nothing is written to the joins store (its bytes equal before and after) | D19 |
| J2 | The seven reads answer the face's shapes with the join's From, `<token>/` paths, each equal to the owner's own `git` and bytes | D20, D21 |
| J3 | A path outside the token, `<token>/../x`, another join's token: refused with 0 owner requests | D21 |
| J4 | Hostile owner answers (a stand-in door): `../x`, `a/./b`, a NUL, a bidi mark, 4,001 entries, base64 of 90,001 bytes, a 39-hex sha, an unknown status: each dropped and counted or `unreachable`, never handed on | D22 |
| J5 | THE OWN LINE (the third round): two held polls, every files read held 3 s at the owner: the files reads reach the owner and answer; the list read and a key are within today's latency plus 100 ms; the window's gate never past 3, the files gate one | D23 |
| J6 | The Explorer is not starved: with two held polls, 20 tree reads all answer (the third round: on the files line) | D23 |
| J7 | The rate: 100 reads asked at once on one join: at most 4 begin a second, one in flight | D23 |
| J8 | Live: the owner changes a file; within two ticks (≤ 6 s plus the relay) `filesRevision` moves once and pushes; with the window unfocused, or no files read for 30 s, no `changes` read is made (counted at the owner) | D24 |
| J9 | Writes refused first: `putFile`, `makeDir`, `renameEntry`, `trash`, `stage`, `unstage`, `commit`, `readRuns`, `readContext` and `listFiles` with a `share:` id through `machines/ipc.ts`'s handlers: each refused, 0 owner requests, 0 spawns | D20 |
| J10 | Quiet: `files.ts` logs no path, name, sha or byte | D17's rule on this side |

**The third round's rows** (his ruling of 2026-12-08): `src/main/sharing/__tests__/p382-door-lines.test.ts` (rewritten) L1 the window's gate is the parent's and a files gate a gate of one; L2 the door says it, by the window line's ALPN; L3 an earlier door (no ALPN) is sent nothing new; L4 a door of this version: one more connection naming `tortie-files/1` carries every files read and no window request; L5 a server answering `http/1.1` alone is read as before. `src/main/pocket/door/__tests__/p382-files-line.test.ts` (new, the shipping listener over real TLS) LM1 the parent's four; LM2 the spare; FL1 a source holding four, the files line admitted as the fifth and answered, a fifth ordinary line refused before HTTP; FL2 nothing else counted apart; FL3 nothing else rides it; FL4 it goes when its grant goes; FL5 the phone keeps its line. `p382-files-door.test.ts` F4c: the EMPTY-named driver and every place a driver can be named (`.git/info/attributes`, a nested `.gitattributes`, an include, a conditional include, the owner's global config, `GIT_CONFIG_*` in his environment), a dotted name and a control byte each emptied, a name holding `=` and one holding a newline refused, each control run first.

**Renderer** (builder `renderer`): `src/renderer/sharing/__tests__/p382-share-files.test.tsx` (the box on by default;
each value its own draft; Make link refused over a draft of the other value; the box hidden in Orchestrator mode and off
after the press; the words), `src/renderer/settings/__tests__/p382-files-mark.test.tsx` (the mark on rows with `files`,
none without), `src/renderer/tree/__tests__/p382-shared-tree.test.ts` (a share with files lists through the bridge; a
share without lists nothing; no `gmux.treeOpen` write for a share; the row menu's items), `src/renderer/editor/__tests__/
p382-shared-editor.test.ts` (read only, the band, no `putFile`, no recents; the markdown preview's images blocked and
links held to the share), `src/renderer/scm/__tests__/p382-shared-scm.test.tsx` (no commit box, no stage, no Runs; History
and Changes drawn), `src/renderer/machines/__tests__/p382-reread-moved.test.ts` (the fifth moment fires once per
revision, only for a looked-at view of a share). Phase 378's `p378-shared-guards` S5 rows keep holding for a share
WITHOUT files, and gain the with-files twin.

### 8.2 `conformance:pocket` new rules (builder `gates`)

Each read with the TypeScript parser, comments blanked, asked again over an in-memory copy with its rule broken (red on
its own id beside an unedited control).

| Rule | Holds |
| --- | --- |
| FD1 | The five rows exactly (id, GET, path), after the four, frozen; `POCKET_FILES_ROUTE_IDS` exactly the five; `POCKET_PEER_ROUTE_IDS` still the four; no files id in `POCKET_ROUTES`, `POCKET_ROUTE_IDS`, the route ledger, `pocketRouteIds()`, an allowed set or a confirm line's route list (DRIVEN) |
| FD2 | `peerRoutesForDevice` the four ∩ stored ∪ the five ∩ stored, none for a phone (DRIVEN over eight scopes); `holdsAnyOrchestratorRoute` names the four alone |
| FD3 | `postedPeerRoutesOf` is ONE function, `peerRoutes()`'s whole body asks it (DRIVEN over the four cases of P2) |
| FD4 | The readers: ANY files id without all five, or beside any peer id, null (DRIVEN); `raisedScopeOf`/`loweredScopeOf` keep the five (DRIVEN) |
| FD5 | Written only by a draft whose `files` is exactly `true` with flavor `sessions`; `proposeShare`'s handler passes `files` only under `=== true`; nothing else composes a scope or invite with the five (every `scopeRoutesFor(` call site read) |
| FD6 | `filesWordsOf` is the one composer of the words and both lines ask it; a line without the five is the parent's (DRIVEN over six invites and six devices) |
| FD7 | The peer handler's order: files routes after the device's own routes and before refusal 7, nothing awaited from refusal 7 to the return, a files answer never `acted` |
| FD8 | `files-git.ts`: every `runGit(` of the files domain is `filesGit`'s one call; `FILES_GIT_HEAD` the frozen literals of D9; the emptied drivers composed from `--get-regexp '^filter\.'`; `env` exactly `{ GIT_NO_LAZY_FETCH: '1' }`; no verb `diff` with no revision, `diff-files`, `show`, `hash-object`, no `%G`, no `-p`; `--end-of-options` before every revision argument |
| FD9 | `files-door.ts`: every read holds the folder (`holdFolder(`) before its first git call and asks `sameFolder(` after its last read and before its answer; the toplevel compare; `shownExactly(` before every `readShownAt(` of a working file; no `fs` import; no `paths.ts` |
| FD10 | D8's grammar is ONE function, asked before every git call that names a path; `.git` and `SHARED_FOLDER_NAME` compared case-insensitively; the root the one value `.` |
| FD11 | `historyShows(` asked of BOTH sides of every rename and copy before any is listed or read |
| FD12 | The caps imported (`REMOTE_FILE_MAX_BYTES`, `REMOTE_TREE_MAX_ENTRIES`, `REMOTE_HISTORY_PAGE`, `REMOTE_HISTORY_MAX_COMMITS`, `DOOR_ANSWER_MAX_BYTES`, `SHARE_LIST_EVERY_MS`, `ANSWER_TIMEOUT_MS`), never re-spelled; `SHARED_FILES_READ_MS` below `ANSWER_TIMEOUT_MS` (DRIVEN as numbers) |
| FD13 | No log call in `files-door.ts`, `files-git.ts` or `files.ts` names `path`, `name`, `sha`, `body`, `b64`, `entries`, `message` or `text` |
| FD14 | `machines/ipc.ts`: the seven ask `isSharedMachineId(` as their first statement and hand to `files.ts`; every other handler taking a `machineId` refuses a shared one as its first statement; `SHARED_FILES_CHANNELS` the seven, frozen |
| FD15 | (REWRITTEN by the third round) A LINE OF ITS OWN: `filesRead` hands `exchange(` `this.filesAgent` alone, asks `this.lines.filesLine !== true` first, names no window or phone path; the files agent made once with `new DoorLines(1)` and `SHARE_FILES_ALPN`, the window's and `/pair`'s naming `SHARE_WINDOW_ALPN`; `connectPinned` offers `alpnOfferOf(target.alpn)`, notes the door's answer on a window line and refuses a files line not answered as one; none of the two rounds' rationing left; `files.ts` reaches the owner through `filesRead(` alone |
| FD16 | Nothing under `src/main/sharing/files*.ts` writes the joins store; `files` and `filesRevision` are set only through `sessions.ts`'s one setter |
| FD17 | (NEW, the third round) THE FILES LINE AT THE DOOR: the protocols, `DOOR_ALPN_PROTOCOLS` and `PER_SOURCE_SPARE` (DRIVEN); the source limiter's four and one spare (DRIVEN); the TLS server answering the protocols; `onSecureConnection`'s files branch (a key in `filesKeys`, no files line yet, `ticket.toFiles()`) before every other connection's `ticket.settle()`; `handleRequest`'s `isFilesRow(route) !== state.files` after the served check; `applyPins` rebuilding `filesKeys` and cutting a files line no longer granted; the wire's pin `files` (DRIVEN); `doorPinsOf` (DRIVEN) and `pins()` exactly it |

Moved, each named: PR1 (the peer table: nine rows; the four ids' list unchanged; its "no peer id in a confirm line"
holds), PR2 (`peerRoutesForDevice`'s union), PR5 (the door forwards a files route only while the posted set names it),
PR6 (a raise and a lowering keep the five as they keep the four), PR7 (a Sessions invite with the box is the read list ∪
the five; a door with none hashes as before), DS2 and DS4 (the readers), SP1, SP2 (the fulfilment's widenings learn the
five) and SP10 (the subtractions); EA1 and SL1 if they read `scopeRoutesFor`'s argument list. `R4`'s route pin, B1's
channel count, the O2 rules, X1 to X12, Z and NS rules do not move.

### 8.3 `ablation:p313` (builder `gates`)

At least one arm per FD rule and per vitest row of §8.1 that the same edit reddens, each red on the rule that owns it
alone, controls green: FD1a a files id in `POCKET_ROUTES`; FD1b the five appended to `POCKET_PEER_ROUTE_IDS`; FD2a a phone
reaching the five; FD3a `peerRoutes()` composing its own set; FD4a four of five read whole; FD4b the five beside `hold`
read whole; FD4c a raise dropping the five; FD5a a draft with `files: 'yes'`; FD6a the words composed twice; FD7a the
files port asked before the device's own routes; FD8a `core.fsmonitor=false` dropped; FD8b the emptied drivers dropped;
FD8c `GIT_NO_LAZY_FETCH` dropped; FD8d `--end-of-options` dropped; FD9a the after-proof dropped; FD9b the read before
the membership; FD10a `.git` compared case-sensitively; FD11a the old side unasked; FD12a a cap re-spelled; FD13a a log
naming `path`; FD14a `putFile` without the shared refusal; FD15a `filesRead` on the window path; FD16a `files` written to
the store. Re-anchored: every arm whose `from` sits on a line §4 rewrites (`table.ts`, `device-scope.ts`'s
`scopeRoutesFor`, `withKeptPeerRoutes`, `peerRoutesForDevice`, `ipc.ts`'s `peerRoutes`, `invites.ts`'s draft,
`pairing.ts`'s two lines). The arm count before and after is in the report.

### 8.4 `conformance:pocket:hostile` (builder `gates`)

FIRST, because the client's output is 49,123 bytes against a ceiling of 49,152 (§0.1 item 7): it adopts
`exitWhenWritten`, copied byte for byte from `build/conformance-pocket.mjs`, and its row in
`build/assert-hermetic-checks.mjs` rule 9 moves from `PIPED_MEASURED` to the finishing list (named in the report);
`gate:checks` green. Then arms of the client's own (its own TLS, PROXY v2 and signature) against the shipping door with
a files port over a scratch repository:

| Arm | Drive | Must read |
| --- | --- | --- |
| FH0 | OR0 as it reads today, with a files share also open | green (the posted set's union) |
| FH1 | A Mac joined with the box: every route, honest | 200, the shapes of §6.1, no canary |
| FH2 | The same Mac: research 150's every hostile row (F2's list, shas of F6, queries of F9) | `notshown` or 404 as D8, D15, D16 say; no canary; the door's parser counter unmoved for each pre-HTTP refusal |
| FH3 | A Mac joined without the box, a phone, an Orchestrator Mac, a five-id scope missing one: every files route | 404, the port asked 0 |
| FH4 | A replay of a signed files GET; a files GET signed for another device's connection | the nonce refusal; `channel` |
| FH5 | A removed Mac mid-read | `unpaired`, nothing answered after |
| FH6 | 50 files GETs at once from one Mac | at most one read in the port, a fifth waiting answered 404, every answer inside 15 s |
| FH7 | A POST to each files path | 404 `route` at the door process |
| FH3b | (the third round) the four of FH3 naming the files protocol | refused at the handshake, the parser untouched, the port asked 0 |
| FL0 | (the third round) the files line's and the window's protocols, spelled in the client and shipped | equal |
| FL1 | (the third round) a source holding four: the box Mac's files line as the fifth; then a fifth ordinary line | answered (tree ok); `source-cap` before the parser (P3 kept) |
| FL2 | (the third round) at the cap, the files protocol named by a phone, a Mac without the box, an Orchestrator Mac, a stranger, no certificate, and the box Mac a second time | each refused before the parser |
| FL3 | (the third round) a window route on the box Mac's files line | 404 `route`, main asked nothing |

The arm count and the output bytes go in the report.

### 8.5 `gate:sharedfolder` (builder `gates`)

Clause 5 widens on purpose for `disk.ts`'s three new exports: each opens with `O_NOFOLLOW_ANY` by a place's real path,
`readShownAt` with `O_NONBLOCK` and a regular-file `fstat` before any read, each descriptor closed in a `finally`; a
fixture of each shape broken, red on clause 5. Clause 1 holds `files-git.ts`'s `runGit(` (the project's folder, never the
shared folder; its first argument read as a place's `real`); if its `kindOfExpr` reads it as `folder`, the gate learns
`place.real` of a `placeOf(scope.project)` with a fixture, named. Clause 5's "no other file names `fs`" holds for the
three new files (none imports `fs`). The fixture count and ablation count go in the report.

### 8.6 Path-triggered, run by the integrator

`conformance:pocket`, `conformance:pocket:hostile` (`src/main/pocket/**`, `src/main/sharing/**`); `conformance:machines`
(`src/main/machines/ipc.ts`; its rules are expected not to move, and any that does is named); `conformance:historysearch`
(`src/main/git/exec.ts`; expected not to move); `gate:sharedfolder`, `gate:onlyadd`, `gate:contract`, `gate:checks`,
`gate:urlscheme`, `gate:electron` (inside the build); `conformance:stoppedlist` (`capabilities.ts`, if a file naming
`getGmuxCore` is touched); `conformance:terminal` only if `SharedPane.tsx` is touched (it is not planned);
`ablation:p313`, `ablation:p33311` (any arm re-anchored on `wire.ts` or `ipc.ts` lines, named). `conformance:containment`
does NOT run: `src/main/fs/paths.ts` is not touched (D8). `conformance:filehistory` does not run unless `service.ts`,
`parse.ts` or `graph-parse.ts` is edited (the files door IMPORTS `graph-parse.ts`, it does not edit it).

---

## 9. The menus

The app's native menus do not move (File, Edit, View, Session, Project, the tab's menu: Share Project… opens the same
sheet, which now holds the box). In a joined tab with files: the Explorer row's native menu (`ui:popupMenu`) holds Open,
Open to the Side where the remote row menu has it, and Copy Relative Path, and nothing that writes or names a path on
this Mac (D26); the History row's native menu holds its read items (Copy Commit ID, Copy Message) and no checkout,
cherry-pick or revert (the remote face has none). A joined tab without files draws no Explorer row and no History.

---

## 10. The app runs

### 10.1 `probe:p378` extended (builder `probe`): a joiner browsing a shared project's files

`build/p378/probe-p378.mjs` keeps every arm and parent it has. New: `P382_PARENT_CHECKOUT` (`wt-p382-parent`,
`feec9c0e`, built; exit 2 when an F arm is asked without it, and refused when it names HEAD or another parent). The
owner's P1 becomes a deterministic scratch repository of the run's own (as §2.2's P2: three commits, the renamed then
ignored secret, a changed tracked file, an untracked file, `.env`, `build/`, `key.secret`, `sub/x.log`, a 90,001-byte
file, a 50 MB file, a FIFO, a link out of the project, a symlinked folder out, a nested repository, a name holding a
bidi mark), each canary a string of the run's own; HOME in scratch, his git config files never read. The joiners are the
probe's existing HEAD joiner (`joiner-profile`) and a new one, `joinerfiles-profile` (socket `gmux-p378g…`, a relay of its
own from 198.51.100.60), each named as its `tmuxSocket` on its last launch. Every read of the joiner's window is through
main's inspector (`machines:*` invoked from the window's own bridge, and the drawn rows by selector); every truth is the
probe's own `git` and bytes in the owner's repository.

| Arm | What it does | Graded on |
| --- | --- | --- |
| F0 | `build/p382/files-at.mts` at HEAD, by the probe's own node | `same` deep-equal to `build/p382/fixtures/parent-files.json`'s, stderr `same:` `e16a7d09…f3fd` |
| FP | THE PARENT (`P382_PARENT_CHECKOUT`) as owner AND joiner: share P1, join, open the tab | the tab draws sessions alone, no Explorer rows, no History; the window's `listTree` of the share answers nothing; recorded |
| FS | HEAD: Share Project… on P1: the box is drawn ticked; its line; Make link | `input[data-sharing-files]` checked; main's line holds `files and history`; the stored invite's routes are 11, holding the five |
| FT | The joiner opens the tab: the Explorer at the root and three folders opened | every drawn row equal to the probe's own derivation from `git ls-files --cached --others --exclude-standard` (to depth 3), no ignored name, no `.git`, the nested repository a folder with nothing under it, the link out a leaf |
| FF | Open `README.md`, an untracked file, `src/a.txt`, the 90,001-byte file, a binary file | each tab's model text equal to the file's bytes (the first 90,000 and the size for the large one; the face's binary note for the binary); the band `Read only. These files are on <From>.` |
| FW | Source Control: Changes | the list equal to `git status --porcelain=v2` of the shown paths; the changed file's two sides equal to `git cat-file blob HEAD:<p>` and the working bytes |
| FH | Source Control: History, Load more, a commit expanded, a file of it opened | rows equal to `git log HEAD` (sha, subject, author, date); the commit's files equal to `diff-tree` less the hidden secret (both sides), the two sides equal to `cat-file` |
| FL | LIVE: the owner's stand-in writes a file and commits | within two ticks the joiner's Changes, the open tab and History show it, with no press |
| FR | HIS RULING 2, through the joiner's own `machines:*` bridge with crafted inputs: `.env`, `.ENV`, `build/out.txt`, `key.secret`, `.git/config`, `link-out`, `linkdir-out/x`, `../`, the FIFO, the 50 MB file, a nested repository's file, a sha of a blob | each refused as D21 maps it; no canary in any answer, in the window's DOM, or in the owner's door log |
| FN | NO BOX: a second share of P1 made with the box unticked, joined by `joinerfiles-profile` | the tab draws sessions alone; the owner's door counts the files GET answered 404; never an Explorer row |
| FO | A PRE-382 JOIN: the parent owner shares and the parent joiner joins; then HEAD is launched over BOTH profiles | the record reads confirmed with no press (the hash unchanged), that Mac's tab draws sessions alone, its probe answered 404 by HEAD's door |
| FD | THE JOINING MAC'S DISK: after FT to FL | no canary byte, no file name under the share (the bidi name and a distinctive name included), no commit subject in any file of the joiner's profile or HOME (a byte search of every file), and none in its `app.log` |
| FX | WRITES: from the joiner's window, `putFile`, `makeDir`, `renameEntry`, `trash`, `stage`, `commit` with the share's id; the row menu through the `ui:popupMenu` recorder; ⌘S in the open tab | each refused, 0 owner requests; the menu's items as §9; the band said |
| FK | NO REGRESSION, THE WINDOW (moved by the third round): twenty keys with one pane open while 20 folders are browsed; then twenty with two panes held while 20 more are asked | each key within the parent's slowest (FP) plus 250 ms; the 20 folders asked with two panes all answer, the reads reaching his door on the files line; the joining Mac's relay never more than 4 connections open at once (the parent's three and the files line) |
| FQ | (the third round) A SLOW OWNER: the relay holds every answer on the files line 400 ms, then 2 s; ten times, a files read out first, then a session switch, then a key | each key within the parent's slowest (FP) plus 250 ms, the held reads seen at his door |
| FM | HOSTILE MARKDOWN: a README with an image `../../../Users/<joiner>/x.png`, an `<img>` to `https://example.invalid`, an SVG, a link to `/etc/hosts` and one to `src/a.txt` | no image loaded (the request recorder counts 0 `gmux-asset` and 0 network loads), the outside link inert, the inside link opens `src/a.txt` read only through the share |
| RUN | Hygiene | every stand-in pid ended; the sockets gone; his histories unmoved; his census unchanged |

`node build/p378/probe-p378.mjs --grader-self-test` grows the F graders' fixtures
(`build/p378/fixtures/graders-p382.json`) and starts nothing; `P378_ARMS` picks them. Budget: about 8 minutes more than
today's; measured and written to CLAUDE.md's row.

### 10.2 `probe:p3782` moved on purpose (builder `probe`, graders only)

The share sheet gains the box and, ticked, the line's three words; Settings rows with files gain one mark. EF, SH, EP and
PAGES compare HEAD with the parent's page with `input[data-sharing-files]` and its label taken out of HEAD's sheet and
the line's `, files and history` taken out of HEAD's Sessions line, and require the box ticked once on every Sessions
sheet; EP takes `span.set-shared-files` out of HEAD's Settings page and requires it once on the open link's row (the
parent none). Its word counts move by exactly those words. Its app run is the verifier's.

---

## 11. The proof (Tier 3): three lenses

- **Lens A, re-derived.** F0 at both trees by the integrator's command (§12.3) and by the verifier; then a SECOND
  recorder written by the verifier (its own composition of the owner's door from `ipc.ts` as read, its own request list
  from §6.1 and research 150's rows, not from F0's script) at both builds: every answer to a phone and to a Mac without
  the box byte-equal; and every shown answer at HEAD compared with the verifier's OWN reader of the scratch repository
  (`git` and bytes read by its own code). Independent: a recorder and a truth reader the builders did not write.
- **Lens B, the attack.** A hostile Mac of the verifier's own against the shipping door: research 150's every fallen
  shape run LIVE (a4's folder swap during reads, the clean filter and `filter.process`, a partial clone's lazy fetch,
  `show --output`, the renamed secret's old side, a tree's and a blob's sha, a FIFO at `.gitignore`, 120,000 index
  entries, a key twice) plus fixtures of its own; and its own ablations (`sameFolder` removed: a4's swap must leak; the
  emptied drivers removed: a marker must run; `roomForFiles` replaced by the window path: J5's key must wait; since the third round: the files read put on the window's agent, `ablation:p313` FD15a). Independent:
  hostile fixtures and ablations the builders did not write.
- **Lens C, the app and the matrix.** `probe:p378` (§10.1) at HEAD and the parent, every row; `probe:p3782` at HEAD
  and its parent; the per-row matrix (each route × honest, each ruling-2 refusal, no box, pre-382, phone, Orchestrator)
  with its numbers; the joiner's disk search.

Each lens says what it did that no builder did. A lens that returns nothing is needs_work.

---

## 12. Builders, disjoint files, and the integrator

### 12.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `main` | §6.1's seams FIRST: `src/shared/ipc/shared-files.ts` (new), `src/shared/ipc/sharing.ts`; then `src/main/pocket/{door/table.ts, door/wire.ts, door/listener.ts (only if its cast moves), device-scope.ts, peer-server.ts, invites.ts, pairing.ts, ipc.ts}`, `src/main/sharing/{files-door.ts (new), files-git.ts (new), files.ts (new), disk.ts, client.ts, sessions.ts, ipc.ts}`, `src/main/git/exec.ts`, `src/main/machines/ipc.ts`, `src/main/capabilities.ts`, `src/preload/sharing.ts`; new `src/main/sharing/__tests__/{p382-files-door,p382-files-joiner}.test.ts`, `src/main/pocket/__tests__/p382-door.test.ts`; existing vitest files under `src/main/**` whose pins the five move (the peer table's length, `scopeRoutesFor`'s arguments, `PocketPeerRouteId`; deps and pins only, each named) |
| `renderer` | §6.2's seams FIRST: `src/renderer/sharing/{sharing-copy.ts, place.ts (new)}`; then `src/renderer/sharing/ShareSheet.tsx`, `src/renderer/settings/SharedProjectsSection.tsx`, `src/renderer/app/Sidebar.tsx`, `src/renderer/tree/{FilesSection.tsx, store.ts, use-tree-model.ts, tree-menu.ts, use-tree-menu.ts, use-tree-drag.ts}`, `src/renderer/editor/{store.ts, tab-io.ts, tab-readonly.ts}` and the markdown preview's resolvers (`src/renderer/editor/markdown/asset-url.ts`, which holds `resolveAssetSrc` and `resolveLinkPath`, and the one caller that hands it the tab's place), `src/renderer/scm/{ScmSection.tsx, RemoteHistorySection.tsx, RemoteBranchSection.tsx, RemoteRunsSection.tsx, remote-changes.ts, remote-history.ts, remote-branch.ts}`, `src/renderer/state/{machines-slice.ts, sharing-slice.ts}`, `src/renderer/machines/use-remote-reread.ts`, `src/renderer/quickopen/recents.ts`, their CSS (tokens only); the renderer tests of §8.1 and existing renderer tests whose pins move (Phase 378's shared guards, the share sheet's words), each named. It edits no file `conformance:machines` reads as a write sentence (`src/renderer/machines/{editor,explorer,scm,project-tab}.ts`) |
| `gates` | `build/conformance-pocket.mjs`, `build/ablation-p313.mjs`, `build/p313/hostile-client.mts` (and its `.mjs` launcher if it names the arms), `build/assert-hermetic-checks.mjs` (rule 9's row of the hostile client, the one move), `build/assert-shared-folder.mjs` and `build/shared-folder-fixtures/**`, `build/conformance-machines.mjs` and its ablation only if a rule reads a line §4 moves (named) |
| `probe` | `build/p382/{files-at.mts, fixtures/parent-files.json}` (FIRST: the spec step's script with its header and the two places of §6.1, and the byte copy, sha256 `3c09dcf8…a899`), `build/p378/**` (`probe-p378.mjs`, `fixtures/graders-p382.json`, the scratch-repository maker), `build/p3782/**` (graders, §10.2), their `package.json` lines only if a script line must move, `build/verification-checks.mjs` (classify `build/p382/files-at.mts` if `gate:checks` asks), `CLAUDE.md` (the rows of `probe:p378`, `probe:p3782`, `conformance:pocket`, `conformance:pocket:hostile`, `gate:sharedfolder`, `gate:checks` if its row moves: one "Since Phase 382" sentence each) |
| integrator | `CHANGELOG.md` (§13), `docs/audits/contract-baseline.txt` (only if `gate:contract` reads a move, every line named), this SPEC's §As built, the seams of §6 if two builders read them differently |

No file is in two lists. The seams are §6: `main` writes §6.1 first and the others build against its text; `renderer`
writes §6.2 first and `gates` and `probe` read it; `probe` commits F0's script and fixture first and `main` runs it at its
tree before and after its change.

### 12.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §1, §3, your part of §4, §5, §6 and your rows of §8; run your
tests and the gates §8.6 your files trigger under sb.sh; report every file, decision (entry, his rulings, research 150,
spec or new), command with exit code, load and history stats. `main` runs F0 (`build/p382/files-at.mts`) at its tree
before and after its change, `build/p378/phone-at.mts`, `build/p381/joiner-phone-at.mts` and `build/p377/answers-at.mts`
after it (each equal to its fixture), and proves F3 red with `sameFolder` removed and J5 red with `roomForFiles`
replaced by the window path. `renderer` proves each of its rows red on its own ablation. `gates` adopts `exitWhenWritten`
first, then proves every new arm red and every control green and states the arm counts and the hostile client's bytes.
`probe` proves its self-tests red on each clause and may run its own app runs once each, under the lock, and says they
are not the verifier's.

### 12.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /System/Volumes/Data`; `uptime`; `memory_pressure | grep percentage`; the two history stats.
2. `… sb.sh <wt-p382> "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing src/main/git src/main/machines src/renderer/sharing src/renderer/tree src/renderer/editor src/renderer/scm src/renderer/settings src/renderer/machines"`
4. `… sb.sh … "npm run conformance:pocket"`; `"npm run conformance:pocket:hostile"`; `"npm run conformance:machines"`; `"npm run conformance:historysearch"`
5. F0: `… sb.sh <tree> "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <wt-p382>/build/p382/files-at.mts <tree> <out>"` at HEAD and at `wt-p382-parent`; each `same` deep-equal to the fixture's; `build/p378/phone-at.mts`, `build/p381/joiner-phone-at.mts` and `build/p377/answers-at.mts` at HEAD against their fixtures
6. `… sb.sh … "npm run build"` (`gate:onlyadd`, `gate:contract`, `gate:checks`, `gate:electron`, `gate:urlscheme`, `gate:sharedfolder`, `conformance:ios` inside); `git diff docs/audits/contract-baseline.txt` empty, or every line named
7. `… sb.sh … "npm test"` (the `/bin/ps` native tests outside it, named)
8. `… sb.sh … "npm run ablation:p313"` in shards as 380 ran it (the new arms and the re-anchored ones at least), `"npm run ablation:p33311"` if an arm moved (time and load)
9. `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders`, `--preflight`; `node build/p3782/probe-p3782.mjs --grader-self-test` (sb.sh)
10. Under the lock, OUTSIDE the sandbox: `P378_PARENT_CHECKOUT=… P380_PARENT_CHECKOUT=… P3801_PARENT_CHECKOUT=… P381_PARENT_CHECKOUT=… P382_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p382-parent P378_ARMS=F0,FP,FS,FT,FF,FW,FH,FL,FR,FN,FO,FD,FX,FK,FM,RUN npm run probe:p378`; then the default arms once
11. Under the lock: `P3782_PARENT_CHECKOUT=… node build/p3782/probe-p3782.mjs` by its two node commands
12. `git -C /private/var/tmp/tortie-wt/wt-p382 diff --stat feec9c0e`; the Electron count with CLAUDE.md's command; the histories; `df -h`

---

## 13. The CHANGELOG item (under `## Unreleased`, Added, after Phase 381's)

- A project you share for its sessions can now include its files and git history, which the other Mac browses read only in its Explorer and Source Control, kept up to date while its tab is open and with nothing copied to it. It is on by default on the share sheet, a project shared before needs sharing again, and ignored files such as `.env` are never shown.

---

## 14. What is NOT in this phase

- Any write from the joining Mac: save, stage, commit, new file or folder, rename, delete, move, drop, discard.
- Search across the shared project, ⌘P across its files, Context, the Architecture pane.
- Files for an Orchestrator join (it has its own copy); files on the way back; files on the phone.
- Ignored files, `.git` internals, the shared folder `.tortie-shared`, anything outside the shared folder, a folder
  that is not the top of its repository (`notrepo`), another branch's or tag's history.
- A file past 90,000 bytes in full, paging a file, a raw file download.
- Turning files on for a Mac or link made before this phase (he shares again); adding or removing files on a joined
  Mac by a press (he removes it and shares again).
- Any change to a phone route, its bytes, a frozen set, a phone hash line, `gate:onlyadd`, the route ledger, the allowed
  set, `src/main/pocket/routes.ts`, `writes.ts`, `server.ts`'s phone path, `src/main/screen/**`, `src/main/reply/**`,
  `src/main/fs/paths.ts`, the remote face's write sentences, an app menu, a channel, a contract line, a smoke mode or an
  env name.
- No release, tag, version bump, archive or upload.

## 15. Questions for him (the build proceeds on the defaults)

1. **Q1.** Files and history are read only on the joining Mac at both levels: Read and write lets that Mac type into
   sessions, never change a file. Default: yes.
2. **Q2.** A shared folder that is not the top of its git repository (a folder inside a bigger repository) shows
   sessions only: git would show history from outside it. Default: yes.
3. **Q3.** History hides a file today's ignore rules match (a `.env` committed once and ignored later, say), on both
   sides of a rename, unless git tracks it today; a count says how many were hidden. Default: yes.
4. **Q4.** History is the checked-out branch's alone and names no other branch, tag or remote. Default: yes.
5. **Q5.** A file is shown up to 90,000 bytes, the size Tortie shows another machine's files at; past that its first
   90,000 bytes and its real size. Default: yes.
6. **Q6.** The other Mac learns the link includes files when it opens the joined tab; its join sheet still says
   `Sessions, to read`, because a mark in the link would make 0.123.0 refuse the whole link. Default: yes.
7. **Q7.** Search, ⌘P, Context and Architecture stay empty for a joined tab. Default: yes.
8. **Q8.** The share sheet grows by six words with the box ticked (`Files and history`, and `, files and history` in
   the line). Default: yes.
9. **Q9.** The other Mac's view refreshes about every 3 seconds while its tab is open and its window is in front, and
   your Mac runs at most one `git status` of the folder per 3 seconds for every Mac together. Default: yes.
10. **Q10 (added by the fix round, from the matrix lens).** What is shown follows the ignore rules of the branch that is
    checked out NOW (his ruling 2 read literally): when he switches to a branch whose `.gitignore` lacks a rule, a file
    such as `.env` that the old branch ignored is listed to the joined Mac until he switches back. The alternative is to
    keep the ignore rules of the branch the link was made on. Default: as built (the checked-out branch's rules).

---

## §As built

Written by the integrator on 2026-12-07 in `wt-p382` over the four builders' work (`main`, `renderer`, `gates`, `probe`;
none died). Load averages are the 1-minute figure. His histories read `743191 1796692040` and `23166 1790702242` at the
integrator's start (20:36) and after every run of the integrator's; they never moved while the integrator ran. They had
moved once before it began, from `743164 1796668116` to `743191 1796692040` at 20:07:20, which the `main` and `gates`
builders each recorded: at that minute both were running vitest and ablations under `sb.sh`, which refuses a write to
either file; it did not move again in the 29 minutes before the integrator started or at any point after.

**Menus.** None moved. In a joined tab with files the Explorer row's native menu holds Open, Open in New Tab, Copy
Relative Path and the band's sentence as a disabled item (read by `probe:p378` FX through the `ui:popupMenu`
recorder: `Open · Open in New Tab · — · Copy Relative Path · — · Read only. These files are on p378-owner. [off]`); the
History row draws the remote face's read items and no write. A joined tab without files draws no Explorer row and no
History (FP, FO, FN).

**Contract.** Did not move: `contract-inventory: OK, the inventory matches docs/audits/contract-baseline.txt byte for
byte` inside the build; the baseline is untouched. `sharing:proposeShare` gains an optional third argument, which the
inventory does not hold.

### Seams the integrator reconciled

1. **Phase 370's one door to `git check-ignore`** (`src/main/git/__tests__/p370-one-door.test.ts`, rule O2) was red on
   D15's history rule, `git check-ignore --no-index` in `src/main/sharing/files-git.ts`, which no builder's list held.
   `GitService.checkIgnore` cannot serve it (it reads git's exit 128 as "nothing ignored", which would show an ignored
   file, and it is this Mac's own tree's line). O2 now names ONE exception, `HISTORY`: that file may hold exactly one
   `'check-ignore'` argv, the first element of the array handed to `filesGit(` beside `--no-index`, and must still hold
   it; four plants read red on O2 (a second argv there, the argv without `--no-index`, the argv handed to `runGit`
   straight, the file emptied). 29 rows, green.
2. **The editor's band** (`src/renderer/editor/EditorPanel.tsx`, in no builder's list): the `renderer` builder's patch
   applied, `[data-shared-files-band]` drawing `Read only. These files are on <From>.` ahead of the remote bands. The
   patch had widened `remoteFolder`'s first condition, a line Phase 233's `p233-remote-commit-tab.test.ts` pins by
   text; it was reshaped as a nested ternary so the pinned text stands and the share still asks no write folder.
3. **`probe:p378`'s F arms, after their first live run** (the `probe` builder had run none at HEAD). Run 1 read FF,
   FL, FO, FK and SEC FAIL and FH, FM and FX UNREADABLE. Each was the drive, never the product or a grader's bar:
   History is collapsed by default on a target (the remote face's own persisted default), so no History row was ever
   drawn: the page kit gained `openHistory()`, asked in FH, FX, FL and `tabFacts`; a file of a share opens in Diff, as
   any file on another machine does, so FM now presses the editor's own Preview radio (`mode('Preview')`); the shared
   preview draws its inert link as text in a span, so FM reads both links' words and clicks the inert one where it is
   drawn; FF read the 90,001-byte file's tab before its read landed (length 0) and now waits for its text (90,000
   characters, equal to the file's first 90,000 bytes); FO counted the joining Mac's files asks from a clock taken
   after the join had already asked (`started`), and now counts from the launch; SEC compared the owner process's
   `confirmShare` answers with every link the run minted, FN's included, which another owner process minted, and now
   compares with the links minted before that read (`ipcSecrets`). FK read the first key at 258.3 ms against the
   parent's slowest 7.9 ms plus 250 (see "Stated, not fixed"). Run 3 (the F arms alone) and run 4 (every arm) passed.
4. **CLAUDE.md**: the counts the `gates` builder measured written into the `conformance:pocket` and `gate:sharedfolder`
   sentences the `probe` builder wrote, and `probe:p378`'s measured time in place of "not yet measured".

### Duplicated blocks

A scan of every 10-line window the phase added (lines trimmed, blanks, comments and lone braces out) against the tree:

- **Extracted.** `sharedReadHistory`'s empty answer in `src/main/sharing/files.ts` was 18 lines of the shape
  `answerWithout` in `src/main/machines/remote-history.ts` builds; `answerWithout` is exported with an optional `label`
  (a share is no machine row) and `files.ts` asks it. And `build/p378/probe-p378.mjs`'s FD disk search and LK's store
  snapshot each carried the same recursive `lstat` walk; one `eachFileUnder(dir, visit)` serves both.
- **Kept, by design.** `exitWhenWritten` in `build/p313/hostile-client.mjs` is `build/conformance-pocket.mjs`'s copied
  byte for byte, which `gate:checks` rule 9 requires.
- **Stated, not extracted.** `build/conformance-pocket.mjs`'s new FD self-test runner is the fifth copy of the per-section
  runner four earlier phases' sections carry; and the joiner test's door preamble
  (`src/main/sharing/__tests__/p382-files-joiner.test.ts`) is the block `p378-client`, `p3783-door-close`,
  `p379-idle-lines` and `p381-phone-shares` already carry. A shared runner or harness would rewrite four earlier
  phases' gates or tests and their `vi.mock` hoisting, a refactor of its own; this phase adds one copy of each, as
  381 did.

### The commands, in order

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h`, `uptime`, `memory_pressure`, histories | 0 | 51 to 52 GB free, 56 % free memory | load 11.8 |
| 2 | `npm run typecheck` (sb.sh), after seams 1 and 2 and the two extractions | 0 | `import boundaries OK … 0 violations`; `no runtime cycles … 0 strongly connected components`; `[shared-types] OK` | 6.8 s, 4.8 |
| 3 | vitest over `src/main/{pocket,sharing,git,machines}` and `src/renderer/{sharing,tree,editor,scm,settings,machines}` (sb.sh) | 1, then 0 | 428 of 429 files, 9,478 tests passed, 1 failed: Phase 233's pin on `EditorPanel.tsx` (seam 2); reshaped, then that file, `src/renderer/sharing` and `p382-shared-editor` 20 files, 347 tests, green, and the whole suite green below | 69.5 s, 4.6 |
| 4 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | `contract-inventory: OK … byte for byte`; `[gate:onlyadd] PASS: 5 frozen sets … 886 requests replayed`; `[gate:sharedfolder] PASS: 6 clauses … 139 fixtures … 33 of 33 ablations … 11 of 11 controls`; `[gate:urlscheme] PASS … 54 of 54 attacks`; `[conformance:ios] PASS. 56 rules`; `gate:electron` 201 of 201; `assert-hermetic-checks: PASS. 307 check scripts`; `gate:simulator`, `gate:docker`, `conformance:harnessprobes` PASS | 61.5 s, 15.6 |
| 5 | `npm test` (sb.sh) | 1 | 1,333 files passed, 4 failed; 26,163 tests passed, 5 failed, 39 skipped: exactly the known environment five (process-table.native, ps.native ×2, p269-env-names "kills a shell", preview/protocol "sits behind a symlink") | 121.6 s, 10.7 |
| 5b | those files and `p379-secret-env.native.test.ts` OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, a lock slot) | 1, then 0 | 57 of 58, the one `protocol.test.ts`'s symlink row, because the run's `TMPDIR` was a real path; run again with the system's own `TMPDIR` (behind `/var`, a link): 36 of 36 | under 10 s, 15.9 |
| 6 | `npm run conformance:pocket` (sb.sh) | 0 | `PASS: 270 rules, 36221 checks, 53.53 s` | 54 s, 12.9 → 8.5 |
| 7 | `npm run conformance:pocket:hostile` | 0 | `PASS in 45.17 s. 444 arms`, 50,810 bytes (it finishes its writes through `exitWhenWritten` since this phase) | 45 s, 7.1 |
| 8 | `npm run gate:onlyadd` | 0 | `PASS: 5 frozen sets …; 67 routes served, 886 requests replayed` | 2 s, 7.1 |
| 9 | `npm run conformance:containment` (not required by §8.6; `paths.ts` untouched) | 0 | `OK: 52 readings, 10 of 10 ablations red, every rule passed` | 2 s, 7.1 |
| 10 | `npm run conformance:filehistory` (not required; `service.ts`, `parse.ts`, `graph-parse.ts` untouched) | 0 | `every rule passed` | 2 s, 7.1 |
| 11 | `npm run conformance:historysearch` (`git/exec.ts` moved) | 0 | `every rule passed` | 3 s, 7.1 |
| 12 | `npm run conformance:machines` (`machines/ipc.ts`, `remote-history.ts` moved) | 0 | `PASS`; no condition moved | 27 s, 8.7 |
| 13 | `npm run conformance:stoppedlist` (`capabilities.ts` moved) | 0 | `PASS: 16 rules over 1520 files, 284 ablations and a control` | 7 s, 8.4 |
| 14 | `probe-p378 --grader-self-test`, `--list-graders`, `--preflight` (the five parents); `probe-p3782 --grader-self-test` (sb.sh) | 0 each | p378: `PASS: 44 graders, 223 clauses, each shown red on a broken reading of its own; 47 cases`, again after seam 3; preflight PASS over `aef94984`, `0f6df6bc`, `3fed991f`, `ada77a9a` and `feec9c0e`; p3782: `PASS: 13 graders, 92 clauses` | under 2 s each, 7.3 |
| 15 | `probe:p378`, every arm, the five parents, one lock slot, OUTSIDE (run 1) | 1 | 34 passed; FF, FL, FO, FK, SEC FAIL and FH, FM, FX UNREADABLE: seam 3; census "no change" | 636 s, 16.6 → 5.4 |
| 15b | `P378_ARMS=FT,…,SEC` after seam 3 (run 2) | 2 | JN UNREADABLE: a narrowed run must name LK, whose cold link JN stands on | 151 s, 3.9 |
| 15c | `P378_ARMS=LK,JN,FT,FF,FW,FH,FR,FM,FX,FL,FK,FD,FO,FN,SEC` (run 3) | 2 | every asked arm passed but FM (the inert link drawn as text, seam 3); exit 2 only for the arms a narrowed run leaves unread | 167 s, 4.6 |
| 15d | `probe:p378`, every arm, the five parents, one lock slot, OUTSIDE (run 4) | **0** | **44 of 44 passed** (JO not driven, as before); RUN: 20 Tailscale and DNS preflights, every probed row hidden, no real Tailscale, nothing forbidden, no stand-in, agent, run process or Electron left, every socket gone, his census "no change" 6 of 6, histories unmoved; FK the parent's slowest 15.9 ms and HEAD's 10.5 ms (medians 5.6 and 5.6); FL tab 3.0 s, Changes 2.5 s, History 0.5 s after the commit | 478 s, 4.4 → 13.3 |
| 16 | `gate:electron`, `gate:background`, `gate:checks` again after seam 3 (sb.sh) | 0 each | 201 of 201 reach the helper, floor 201; 4 starters each ended in a `finally`; PASS | under 10 s, 13 |
| 17 | `P313_ONLY=<76 arms> npm run ablation:p313` (sb.sh, `P313_SCRATCH` in scratch): the 25 FD arms and every arm on PR1, PR2, PR5, PR6, PR7, PR9, DS2, DS4, SP1, SP2, SP10, EA1, EA6, SL1, SL3 and JS14 | 0 | `PASS in 2051.2 s. 76 ablations, one clause each, and every one reddened THE RULE THAT OWNS IT`; base 19 checks green | 2,051 s, 7.5 → 63 (others' load) |
| 18 | `npm run ablation:p33311` (whole) | 1 | `111/113 red, 15/15 controls green (200 s)`; MISSED `A1` and `P0d`, as Phase 381 recorded; `--only A1,P0d` over `wt-p382-parent` (its own scratch, the parent unwritten): `0/2 red`, the same two lines. Not this phase's | 200 s, 44 → 14; the parent's 18 s at 11 |
| 19 | `git diff --stat feec9c0e`; the Electron count; histories; `df -h` | 0 | 60 tracked files changed (8,156 insertions, 336 deletions) and 23 new, all this phase's; 6 processes on CLAUDE.md's count, all his (his Tortie and the crash handlers of Tortie, Chrome, Cursor and Slack), none the run's; histories `743191 1796692040` and `23166 1790702242`; 61 GB free |

### Stated, not fixed

- **A key typed the moment a files read holds the last line pays that line's close** (D23 as written): the cut line is
  given back no sooner than `SHARE_LINE_GRACE_MS` (250, Phase 378.3's floor, which keeps the door's per-source count
  honest) after its close began, plus a new line. Run 1's FK read its first key at 258.3 ms and its second at 206.7 ms
  against the parent's slowest 7.9 ms plus FK's 250 ms slack, a FAIL by 0.4 ms; run 3 and run 4 read no key slower than
  10.5 ms (run 4: the parent's slowest 15.9, HEAD's 10.5, both medians 5.6). `SHARE_FILES_AFTER_CUT_MS` (1 s, the
  `main` builder's) holds files reads off for a second after a cut, so at most one key a second pays it while the
  Explorer browses. It is a scenario that can be worse than the parent by about a quarter second on one key, at the
  spec's own bar; the integrator did not change the line rule, which D23 and research 150 J10 decided.
- The `main` builder's own: a staged rename whose old path git no longer shows reads its old side empty, as a file
  added; a read during which the folder's top-level entries change answers `moved` (the change-time check, beyond D7).
- The `renderer` builder's two calls: a markdown link beginning `/` in a shared document is inert (D27 left it
  ambiguous), and the Explorer header's disabled New File and New Folder hover on a share without files says the
  band's sentence where the parent said the remote face's write sentence with the raw `share:` id.
- Not run by the integrator: `probe:p3782`'s app run (its graders moved, the self-test passes; §10.2 makes the run the
  verifier's) and `conformance:hue`; smoke, `smoke:t1`, `smoke:t3` and packaging are the main session's.

### The fix round

Written by the fixer on 2026-12-07 (22:22 to 23:13) in `wt-p382`, the fix run ONCE over the two verdicts (the attack
lens and the matrix lens, both `needs_work`). Load averages are the 1-minute figure. His histories read
`743191 1796692040` and `23166 1790702242` before and after every run of the fixer's, and never moved.

**What each finding became.**

| # | Lens, severity | Finding | Became |
| --- | --- | --- | --- |
| 1 | attack, major | A SUBMODULE's own clean filter ran on the owner's Mac on a joined Mac's `changes` read (A1): `git status` recurses into a submodule, whose own config names drivers this Mac never emptied | FIXED. `changes`'s one `status` carries `--ignore-submodules=all` (`src/main/sharing/files-door.ts`), so git never enters a submodule; a submodule stays a folder with nothing under it (D11). Row F15 (the submodule's own filter and fsmonitor, its own attributes, every route read, the control run in the submodule first and seen to fire: no marker); `FD8` holds every `status` of the domain to the switch; ablation `FD8e` |
| 2 | both, major | NO REGRESSION, THE WINDOW: a key typed into a shared pane waited 257 to 369 ms while the Explorer browsed (parent 8 to 13 ms): a files read holding the last line was cut and the key waited for the cut line's close (`SHARE_LINE_GRACE_MS`, 250) and a new line | FIXED, by two moves of the files line rule in `src/main/sharing/client.ts` (D23 widened, nothing removed). (a) A files read takes the LAST line only when no window WRITE (`ShareClient.post`: a key, a paste, a message, a press) was made on that door in the last `SHARE_FILES_TYPING_QUIET_MS` (3,000); with one more line free beside it, it may still go, so one open pane never starves the Explorer and two panes starve it only while he types. (b) A window request that would wait for a line a FILES read holds no longer cuts it at once: it lets the read finish until `SHARE_FILES_YIELD_MS` (100) after the read BEGAN (at once for a read already that slow), because a read that answers hands its kept line straight to the waiting request, where a cut line is given back only after its close; a read of his phone is still cut at once, as Phase 381 left it. Rows L1 to L3 (`p382-door-lines.test.ts`, fake clocks over `DoorLines`); `FD15` widened; ablations `FD15c` to `FD15e`. Measured below (FK) |
| 3 | matrix, major | A file past 90,000 bytes read wrong: HEAD's side of a larger blob was sent as its size alone and drawn EMPTY, so an unchanged 220 KB file diffed as wholly added and a large file in a commit drew both sides empty; and the cut and the size were never drawn, the share's band outranking the truncated band | FIXED. `headSideOf` sends a larger blob's FIRST 90,000 bytes and its size (`truncated: true`), read through `runGit`'s one new option, `keepFirst` (`src/main/git/exec.ts`: the first `maxOutputBytes` kept and the child ended there, answered with code 0; only the files door's blob read passes it, behind its own `cat-file -s`), so both sides of an unchanged large file are its first 90,000 bytes and `head` reads `same` when the sides as sent are equal (D12 moved on purpose: "a larger blob sends its size only" is now its first 90,000 bytes and its size, which is what §3.5 and Q5 already promised). The window draws the cut beside the band: a shared tab past the cap carries `sharedSize` (`src/renderer/editor/tab-types.ts`, set in `tab-io.ts`) and the band reads `Read only. These files are on <From>. Showing the first 90,000 of <size> bytes.` (`sharedFileCut`, `src/renderer/sharing/sharing-copy.ts`). Rows F14 (an unchanged, a changed and a committed 220,000-byte numbered file) and SE3 (the size on the tab, none on a machine's); `probe:p378` FF now requires the size said (`sizeSaid`, a fixture case of its own); ablation `FD8g` |
| 4 | attack, minor | The owner's main thread stalled 159 to 174 ms on a root `tree` of 60,000 index entries and 57 to 71 ms on `changes` over 4,000 changes (A5) | FIXED. The listing's records are read lazily (`rawRecordsOf` and `stagedEntriesOf` are generators over `indexOf`), every long loop hands main back between slices (`RECORDS_PER_SLICE` 2,048 records, `DISK_READS_PER_SLICE` 256 where an entry asks the disk), the sort is done a slice at a time and merged only as far as the 4,000 entries sent (`firstByPath`, the same order as one sort), and the revision's per-path size and time are read in slices with the folder proved ONCE after the last (`sizesAt`), never once per path. Re-measured with the attack lens's own A5 fixture over the shipping port: `tree` 2 to 5 ms (was 159 to 174), `tree` of the deep folder 1 to 2 ms, `changes` 10 to 35 ms (was 57 to 71; the rest is the porcelain parse and the collector, not the disk), load 5 to 46. Row F16 (both under 60 ms past an idle control read just before it: 8.5 and 13.4 ms at load 37, 10.7 and 17.8 ms against a 1.4 ms control at load 10); ablation `FD8h` |
| 5 | attack, minor | In a shared document an `https` link still opened the system browser (D27: any link other than a path inside the share is drawn and does nothing) | FIXED. The preview's anchor renderer (`src/renderer/editor/markdown/markdown-impl.tsx`) asks `isSharedDocRoot` before its web branch: in a shared document a link naming any scheme is a `<span>`; a document on this Mac keeps its web link. Row SE5 (four schemes drawn as text, the control's `<a>`, nothing opened). `probe:p378`'s FM is NOT extended with a web link: a click there would reach main's window-open handler, which the probe does not replace, and could open his browser |
| 6 | matrix, minor | A read the owner's door ANSWERED (a file listed then deleted, a read it could not make) was thrown as "Tortie is not connected to <From> right now, so it did not ask it for anything", which is false | FIXED. `src/main/sharing/files.ts` keeps that sentence for no answer (a fault or a 404) and says `That file is not in what <From> shares now. Nothing was changed.` (`sharedFileNotShown`) for `notshown`, `notfile` and `link`, and `<From> could not read that just now. Nothing was changed.` (`sharedReadFailed`) for `failed`, `moved` and `toolarge`. Row J12 |
| 7 | matrix, minor | A staged rename's old side was empty, so a pure rename read as a new file | FIXED. When the old path is not shown (the rename is staged), its side is HEAD's copy read through the history rule: `commit` at the `changes` answer's HEAD with `path` the old path, whose new side is `HEAD:<orig>`; no new route, key or query. Row J11 |
| 8 | attack, nit | Dropping `--exclude-standard` from `shownExactly` left `conformance:pocket` green | FIXED. `FD8` pins `shownExactly`'s listing element for element and holds every `ls-files --others` of the domain to `--exclude-standard`; ablation `FD8f`, self-test plants on both listings |
| 9 | matrix, nit | What is shown follows the CHECKED-OUT branch's ignore rules: after a switch to a branch without the rule, `.env` was listed | STATED and asked: §15 Q10. It is his ruling 2 read literally; the alternative is a ruling of his |
| 10 | matrix, nit | On a share WITHOUT files the disabled New File and New Folder hover reads the share's band where the parent read the remote face's write sentence | RULED A DELIBERATE MOVE (D29 amended here): it is the one thing a tab without files draws differently, its hover, because the parent's sentence named the raw `share:<hex>` id; nothing else on that tab moves (FN, FO) |

**The files the fix touched.** `src/main/git/exec.ts` (`keepFirst`); `src/main/sharing/{files-door,files-git,files,client}.ts`;
`src/renderer/editor/{EditorPanel.tsx,tab-io.ts,tab-types.ts}`, `src/renderer/editor/markdown/markdown-impl.tsx`,
`src/renderer/sharing/sharing-copy.ts` (`sharedFileCut`); the tests `src/main/sharing/__tests__/p382-door-lines.test.ts`
(new), `p382-files-door.test.ts`, `p382-files-joiner.test.ts`, `src/renderer/editor/__tests__/p382-shared-editor.test.ts`;
the gates `build/conformance-pocket.mjs`, `build/ablation-p313.mjs`; `build/p378/p382-files.mjs` and
`build/p378/fixtures/graders-p382.json`; `CLAUDE.md` (the `conformance:pocket` and `probe:p378` rows); this SPEC (§15 Q10,
this section). The first "Stated, not fixed" item above (a key paying a cut line's close) is superseded by finding 2.

**Where a scenario is still worse than the parent, stated.** ONE key in a typing burst can still wait on a files read: the first key typed after three quiet seconds, while a
files read holds the last line, waits for that read to answer (the read is cut only when it is slower than 100 ms from
its own start). FK measured it three times over twenty keys typed while twenty folders are browsed: the first key 70.0,
68.3 and 63.6 ms, every other key 4.2 to 5.4 ms (medians 4.7, 4.9 and 5.4 ms), against the parent's slowest 7.1, 5.8 and
14.3 ms in the same runs (medians 4.0, 4.0 and 7.7); before this round 3 to 7 keys of 20 waited past 150 ms and the
slowest read 257 to 369 ms. FK's bar (the parent's slowest plus 250 ms) holds with about 190 ms to spare, but that first
key is still about 60 ms slower than the parent's, and only while the Explorer is being read at that moment. A files
read slower than 100 ms (a folder of tens of thousands of files) is still cut, and a key arriving then can wait up to
about 100 ms more than the integrator's build did before the cut line's close. Not fixed further, and why: while two
shared panes hold their polls the one line left is the line both a key and a files read need; taking files reads off it
entirely starves the Explorer whenever two panes are open (research 150 J10, the fall D23 answered). Which of the two he
prefers is his ruling.

**The gates and ablations the fix moved, named.** `conformance:pocket` FD8 (the submodule switch, the `--others` rule,
`shownExactly` pinned) and FD15 (the typing clause, the exchange's ninth argument, the yield in `begin`, the write's
note), each with self-test plants (seven new, three re-anchored: the emptied drivers, a git call that proves nothing, a
files read never cut) and its rule text; 270 rules. `ablation:p313`: seven new arms (`FD8e` to `FD8h`, `FD15c` to
`FD15e`), three re-anchored (`FD8b`, `FD9c`, `FD15a`), and a `files` check over `p382-files-door.test.ts` and
`p382-door-lines.test.ts`; 1,042 arms. `probe:p378`'s FF grader requires the size said, its fixtures 113 readings.
`HELPER_USER_FLOOR`, `FROZEN_SETS_FLOOR`, the contract baseline, every phone route and frozen set: unmoved.

**The commands, in order.**

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h`, histories | 0 | 62 GB free; `743191 1796692040`, `23166 1790702242` | load 68 at 22:22, 5 by 22:30 |
| 2 | the attack lens's own `zz-attack-382.test.ts`, copied in for the run and removed (sb.sh), over the fix | 0 | 6 of 6 passed; A1 `portCleanRan: false` (was true), control `true`; A5 `tree` 2 to 5 ms, deep `tree` 1 to 2 ms, `changes` 10 to 35 ms over three rounds (was 159 to 174, and 57 to 71) | 70 s, then 15 s per rerun, load 5 to 46 |
| 3 | `npm run typecheck` (sb.sh), twice | 0, 0 | import boundaries OK, 0 runtime cycles, `[shared-types] OK` | 12 s and 8 s, load 5.6 and 4.9 |
| 4 | vitest `p382-files-door.test.ts` (sb.sh) | 0 | 16 of 16, F14 to F16 new; `[F16] worst block: tree 8.5 ms, changes 13.4 ms` | 27 s, load 38 |
| 5 | vitest `p382-door-lines.test.ts` and `p382-files-joiner.test.ts` (sb.sh) | 0 | 3 of 3 and 11 of 11 (J11, J12 new); J5 `list ms with files off [263,3,5,4,2], with a slow files read [258,2,4,4,4]` | 45 s, load 6 |
| 6 | vitest `p382-shared-editor.test.ts` (sb.sh) | 0 | 12 of 12 (SE3's size, SE5's scheme links new) | 0.2 s, load 4 |
| 7 | `node build/conformance-pocket.mjs` (sb.sh) | 0 | `PASS: 270 rules, 36292 checks, 54.12 s`; every new FD8 and FD15 plant red, each control green | 54 s, load 2.4 |
| 8 | `npm run conformance:pocket:hostile` and `node build/assert-shared-folder.mjs` (sb.sh) | 0, 0 | `PASS in 44.44 s. 444 arms`, 50,810 bytes; `[gate:sharedfolder] PASS: 6 clauses over 1523 files; 139 fixtures …; 33 of 33 ablations …; 11 of 11 controls` | 50 s, load 6.7 |
| 9 | `npm run conformance:historysearch` (sb.sh; `git/exec.ts` moved) | 0 | `every rule passed` | 3 s, load 4.6 |
| 10 | `npm run conformance:preview` (sb.sh; `markdown-impl.tsx` moved) | 1 | `FAILED in 206.6 s`: rule 2, `build/p318/SPEC.md` UNCLASSIFIED and `docs/research/142-…` url-trailing-punctuation. THE PARENT FAILS THE SAME TWO LINES: the gate in a copy-on-write clone of `wt-p382-parent` (the parent itself never written), `FAILED in 219.3 s`, the same two, so it is not this phase's; the gate reads the hast pipeline, which the anchor renderer is not part of | 207 s, load 4.6; 219 s at the parent |
| 11 | `npm run conformance:save`, `npm run conformance:phonecopy`, `npm run gate:checks` (sb.sh) | 0, 0, 0 | `OK: every rule passed`; `phonecopy OK`; `assert-hermetic-checks: PASS. 307 check scripts` | under 5 s each, load 4.6 |
| 12 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | `contract-inventory: OK … byte for byte` (baseline untouched); `[gate:onlyadd] PASS: 5 frozen sets`; `[gate:sharedfolder] PASS`; `[gate:urlscheme] PASS`; `[conformance:ios] PASS. 56 rules`; `assert-hermetic-checks: PASS` | 63 s, load 2.9 |
| 13 | `node build/p378/probe-p378.mjs --grader-self-test` (sb.sh) | 0 | `PASS: 44 graders, 224 clauses` (223 before: FF's size clause), 47 cases | 2 s, load 4.6 |
| 14 | `P313_ONLY=FD8b,FD8e,FD8f,FD8g,FD8h,FD9c,FD15a,FD15c,FD15d,FD15e node build/ablation-p313.mjs` (sb.sh, `P313_SCRATCH` in scratch) | 0 | base 20 checks green; `PASS in 559.7 s. 10 ablations … every one reddened THE RULE THAT OWNS IT`; restored by sha256, the worktree never written, the clone gone. (Its first start read a red base: the clone had copied `conformance-pocket.mjs` while a rule text held an unescaped `'`, a syntax error the fixer had just written; fixed, `node --check` clean, the run started again from nothing) | 560 s, load 4.4 to 10 |
| 15 | `probe:p378`, `P378_ARMS=LK,JN,FK` (FP added by the probe), the five parents, one lock slot, OUTSIDE the sandbox, scratch HOME, twice | 0, 0 | every asked arm PASS; FK below | 77 s and 71 s, load 6.2 to 8.7 |
| 16 | `probe:p378`, every arm, the five parents, one lock slot, OUTSIDE the sandbox, `P378_KEEP=1` | **0** | **44 of 44 passed** (JO not driven, as before): F0 the parent's same bucket; FF the large file's 90,000 bytes and `sizeSaid: true`; FW, FH, FL, FR, FM, FX, FD, FN, FO and FP pass; FK below; RUN: no stand-in, agent or Electron left, every socket gone, his census unchanged, histories unmoved | 483 s, load 4.7 to 10.9 |
| 17 | the matrix lens's own `matrix.mts`, copied into the fixer's scratch and run unedited over HEAD and `wt-p382-parent` (sb.sh) | 0 | 233 rows: 215 pass, 0 fail, 18 n/a (the lens read 212, 3 and 18): the unchanged 220 KB file `new 90000ch … old 90000ch`, its commit's side `new 90000ch/220000B`, the staged rename `old "staged rename\n"`; on the box join ten refusals now say `That file is not in what … shares now.` | 43 s, load 5 |
| 18 | the integrator's vitest set (§12.3 step 3; sb.sh) | 1 | 428 of 430 files; F16 read a 116.6 ms block with the battery running files side by side (543 % CPU) and C4 (`p378-client`, a Phase 378 row whose door-side line count reached 4 once). F16 was given an idle control read just before, the bar 60 ms past it (`tree 10.7 ms, changes 17.8 ms, idle 1.4 ms` alone), and `FD8h` was run again against it (row 20); C4 passed 3 of 3 run alone, and the fix touches none of the line accounting it counts (`take`, `retireLine`, the close's grace) | 69 s, load 4.6 |
| 19 | `node build/conformance-pocket.mjs` again (sb.sh), after the rule text's quote | 0 | `PASS: 270 rules, 36295 checks, 53.45 s` | 54 s, load 9 |
| 20 | `P313_ONLY=FD8h node build/ablation-p313.mjs` (sb.sh) | 0 | base 20 green; `FD8h` red on `files` (F16 with its control); restored; `PASS in 286.8 s` | 287 s, load 7 to 9 |
| 21 | `npm test` (sb.sh, `TMPDIR` in scratch) | 1 | 1,334 files passed, 4 failed; 26,172 tests passed (26,163 at the integrator's, the nine new rows), 5 failed, 39 skipped: exactly the known environment five (process-table.native, ps.native ×2, p269-env-names "kills a shell", preview/protocol "sits behind a symlink"), which need `/bin/ps` or a real path outside the sandbox; not run again outside it, as nothing the fix touched reaches them | 126 s, load 7 |
| 22 | the Electron count (CLAUDE.md's command), the lock slots, histories, `df -h`, the fixer's scratch | 0 | 6 lines, all his (his `Tortie` and the crash handlers of Tortie ×2, Chrome, Cursor and Slack), none the fixer's; the three slots free; histories unmoved; 61 GB free; every kept probe world, ablation clone and scratch build removed, 5.7 MB left |

### The second fix round (his ruling of 2026-12-08)

Written by the second fixer on 2026-12-08 (00:40 to 01:55) in `wt-p382`, the fix run ONCE over the reverify's four
problems, on his ruling "Second fix round" with the cure he chose for each major. Load averages are the 1-minute
figure. His histories read `743191 1796692040` and `23166 1790702242` before and after every run of the fixer's and
never moved. Every file this round changed was copied first to `scratch/p382/fixer-r2/before/`, and the first round's
tree was kept as a copy-on-write clone (`fixer-r2/wt-r1`) so each new row could be read red there and green here.

**What each finding became.**

| # | Severity | Finding | Became |
| --- | --- | --- | --- |
| 1 | major | A key into a shared pane waited about 330 ms behind any files read slower than 100 ms (the first round's 100 ms yield, 3 s typing clock and 1 s after-cut clock); 73 to 87 ms behind a fast one | FIXED by his cure, in `src/main/sharing/client.ts`'s `DoorLines` and `files.ts`'s tick. A files read begins only while (a) it is the door's ONE files read and (b) once it holds its own line, one line stays free beside every line in flight (the window's, his phone's) and every OPEN PANE's line, a pane between two of its held polls counted for `SHARE_PANE_GAP_MS` (2,500; the pane asks again within `POLL_FLOOR_MS` 100 or `RETRY_MS` 2,000): `roomForFiles()` is exactly `this.filesFlying === 0 && this.flying + this.panesBetweenPolls() + 2 <= SHARE_LINES_MAX`. A held poll names its pane (`screenPoll` → `read(target, pane)` → `exchange(…, pane)` → `begin(null, false, pane)`). NOTHING CUTS A FILES READ: `begin` keeps no cut for one, so no window request ever waits on a files read's line closing. So two panes leave a files read no line and it waits; one pane leaves it one, with the key's line free. This is his named alternative, "its own per-join budget that can never reach the window's last line", not the literal "two lines free": with three lines and one pane held, two free beside a files read is never true, so the literal rule reads nothing in the Explorer whenever a shared session is on screen (the window draws one session, `TerminalHost`), which is more than "slower". The 100 ms yield (`SHARE_FILES_YIELD_MS`), the 3 s typing clock (`SHARE_FILES_TYPING_QUIET_MS`, `noteWrite`) and the 1 s after-cut clock (`SHARE_FILES_AFTER_CUT_MS`) are REMOVED: no files read is cut, and none takes the key's line, so none carries weight. `files.ts`: the wait for a line is bounded by `PHONE_SHARE_READ_MS` (10 s) from the ASK, its turn in the join's lane included (a read that begins keeps its own bound), so reads asked while two panes hold the lines each give up within 10 s rather than one after another; the live tick starts nothing for a join whose files read is out or waiting or whose door has no room (`ShareClient.filesRoom()`), so ticks never queue; a probe the owner never answered moves nothing (it had cleared `files`). Rows L1 to L3 rewritten (`p382-door-lines.test.ts`), J5 and J6 moved on purpose (two panes: no files read reaches the owner and the list is never behind one; one pane: twenty tree reads all answer). JS14 and every Phase 381 row green |
| 2 | major | A filter driver whose name is not UTF-8 (0xFF, C0 AF) ran its clean program on the owner's Mac on a joined Mac's `changes` | FIXED, and the cause was not only the lossy decode the reverify named: `git config --get-regexp '^filter\.'` in a UTF-8 locale MATCHES NO KEY holding a byte that is not UTF-8 (measured, Apple git 2.50.1: `^filter\.`, `filter\.` and `^filter.` exit 1 under `en_US.UTF-8` and list the key under `C`; `^filter` alone lists it), so the driver was never listed and never emptied. `files-git.ts` now reads every key (`git config -z --name-only --list`, cap 1 MiB) and keeps those whose bytes begin `filter.`; each is decoded by ONE strict reader, `exactText` (a `TextDecoder('utf-8', { fatal: true, ignoreBOM: true })`, then re-encoded and compared byte for byte), and one that is not exact UTF-8 refuses the read (`failed`) with git never run for it; `spellable` asks `exactText` too. The other lossy decodes, each held or shown harmless: `recordsOf` (the `ls-files` and `check-ignore` records `historyShows` reads) now drops a record that is not exact UTF-8; `lineOf` (`rev-parse --show-toplevel`, HEAD, the branch, the object format, `cat-file -t`, `rev-list --parents`) answers null for one; the porcelain status parser and `diff-tree --name-status` (both sides of a rename) already left out and counted any name holding U+FFFD, which every lossy decode makes; the tree listing already used a fatal decoder; the log's subjects are text drawn and handed to no git call. None of these runs a program: their names reach only `ls-files`, `check-ignore`, `cat-file` and a pathspec. Row F4b (0xFF, C0 AF, a lone surrogate's ED A0 80, a valid name beside an invalid one: every route `failed`, no git call past the config listing, no marker; a valid name still emptied and `ok`); the reverify's own R1, run unedited over this code: `portRan: false` for 0xFF and C0 AF, `failed` on all four routes, the control ran |
| 3 | minor | The fix round's app runs used an `out/` older than its last source edit | `npm run build` at 01:39:27 to 01:40:23 (`out/main/index.js` written 01:39:29), no file under `src/` or `build/` (vendor aside) newer than it, then the final `probe:p378` at 01:42:34 to 01:50:33 on that build |
| 4 | nit | A file changed only past byte 90,000 at the same size read `same` | FIXED: `fileOf` never answers `same` when either side was cut (`!head.truncated && !workSide.truncated`). Row F17 (220,000 bytes, one byte changed at 150,000: Changes lists it, HEAD's side is sent, never `same`; a small unchanged file is still `same`); F14 moved on purpose (an unchanged 220,000-byte file now sends both cut sides, never `same`) |

**THE BAR, measured (his: a key in a shared pane, the owner's files read held 0 to 400 ms, two held polls, 3.5 s quiet
before each key, five tries each, within the parent's range plus 5 ms).** The fixer's own harness
(`fixer-r2/zz-fixer2-keys.test.ts`, the reverify's preamble and K1 widened, one join so no idle line of another join is
dropped), the shipping door, client and `files.ts` on loopback, key milliseconds:

| Files read held at the owner | First round (`wt-r1`), load 3.5 to 3.9 | This round, load 3.8 to 4.5 |
| --- | --- | --- |
| none | 1.9 to 4.7 | 0.9 to 5.0 |
| 0 ms | 70.1 to 351.1 | 1.2 to 4.0 |
| 30 ms | 61.4 to 341.9 | 1.1 to 3.1 |
| 60 ms | 331.1 to 342.7 | 1.0 to 2.7 |
| 90 ms | 25.7 to 339.1 | 1.1 to 5.1 |
| 150 ms | 330.7 to 335.8 | 0.9 to 5.1 |
| 400 ms | 328.2 to 339.5 | 2.8 to 5.7 |

Every key of this round at most 5.7 ms, inside the parent's 1 to 10 ms plus 5. With two polls held no files read
reached the owner in any of the 30 tries (each asked, waited its 10 s and gave up). `probe:p378` FK on the fresh
build, at the five parents: the parent's twenty keys 3.8 to 12.3 ms (median 6.8); HEAD with two panes holding their
lines for 6,663 ms of the keys 4.2 to 11.0 ms (median 6.3; the FIRST key 4.2 ms, against the reverify's 86.4), no files
read asked of his door in that window, twenty folders asked; HEAD with one pane while twenty folders were browsed 4.1 to
11.1 ms (median 5.7), all twenty folders answered.

**Commands, in order.**

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h`, histories; every file to change copied to `before/`; `cp -Rc wt-p382 fixer-r2/wt-r1` | 0 | 59 to 60 GB free | load 2.5 |
| 2 | the harness K1 to K3 over `wt-r1` (sb.sh) | 0 | the table's first column; K2 (one pane, a list read beside a files read) 1.6 to 278.8 ms; K3 one pane ten tree reads 91 to 519 ms | 293 s, 3.5 to 3.9 |
| 3 | `git config` listings over a scratch repository holding a driver named 0xFF, four regexps under `en_US.UTF-8` and `C` (sb.sh) | 0 | the regexp's silent miss, finding 2 | under 1 s |
| 4 | vitest `p382-door-lines` and `p382-files-door` (sb.sh) | 0 | 3 of 3 and 18 of 18 (F4b, F17 new; F14 moved) | 30 s, 3.0 |
| 5 | vitest `p382-files-joiner` (sb.sh) | 0 | 11 of 11; `[J5] files reads reached while two panes held: 0; the waiting reads answered 2887 ms after a pane closed; 20 tree reads with one pane in 5058 ms` | 46 s, 5.1 |
| 6 | the new door-lines, files-door and joiner files over `wt-r1` (sb.sh) | 1 | RED on the first round: L1, L2, L3, F4b, F14, F17, J5 (J7 read 31 of 30, one read J5 left behind when it failed); every other row green | 75 s, 3.5 |
| 7 | the harness K1 to K3 over a clone of this tree (sb.sh) | 0 | the table's second column; K2 2.5 to 7.1 ms against 2.4 to 6.6 with no files read; K3 one pane ten tree reads 100 to 266 ms, all `ok`; two panes one tree read `unreachable` after 10,002 ms | 512 s, 3.8 to 4.5 |
| 8 | `npm run typecheck` (sb.sh) | 0 | import boundaries OK, 0 runtime cycles, `[shared-types] OK` | 7 s, 3.6 |
| 9 | vitest `src/main/{pocket,sharing,git,machines}` and `src/renderer/{sharing,tree,editor,scm,settings,machines}` (sb.sh) | 0 | 430 files, 9,490 tests passed, 3 skipped | 69 s, 3.9 to 12.9 |
| 10 | `node build/conformance-pocket.mjs` (sb.sh) | 0 | `PASS: 270 rules, 36315 checks, 49.19 s`; FD8's three new plants and FD15's seven red, each control green | 50 s, 3.5 |
| 11 | `npm run conformance:pocket:hostile`; `node build/assert-shared-folder.mjs`; `npm run gate:onlyadd` (sb.sh) | 0, 0, 0 | `PASS in 45.71 s. 444 arms`, 50,810 bytes; `PASS: 6 clauses … 139 fixtures … 33 of 33 ablations … 11 of 11 controls`; `PASS: 5 frozen sets … 67 routes served, 886 requests replayed` | 53 s, 10.9 to 6.6 |
| 12 | `P313_ONLY=FD8i,FD8j,FD8k,FD8l,FD15a,FD15b,FD15c,FD15d,FD15e,JS14a,JS14b,JS6b,FD8a,FD8b,FD8c,FD8f,FD10a,FD8d,FD9a,FD9b,FD9c,FD11a,FD12a,FD13a,FD8e,FD8g,FD8h node build/ablation-p313.mjs` (sb.sh, `P313_SCRATCH` in scratch) | 0 | base 20 checks green; `PASS in 1060.3 s. 27 ablations … every one reddened THE RULE THAT OWNS IT`; 1,046 arms in the file (1,042 before) | 1,060 s, 3.5 to 9.3 |
| 13 | the reverify's own `zz-reverify-owner.test.ts`, unedited, over a clone of this tree (sb.sh) | 1 | R1 PASS (0xFF and C0 AF `failed`, `portRan: false`; the valid driver `ok`, emptied); R2 PASS; R3 red ONLY on its `head` `'same'` expectation for the unchanged 220,000-byte file, which finding 4 moved on purpose | 20 s, 7.1 |
| 14 | `node build/p378/probe-p378.mjs --grader-self-test` (sb.sh) | 0 | `PASS: 44 graders, 226 clauses` (224 before: FK's two new clauses), 47 cases; FK's pane gap read against `client.ts`'s `SHARE_PANE_GAP_MS` and its two-pane window driven | 2 s, 4 |
| 15 | the harness K4 over this tree and over `wt-r1` (sb.sh) | 0, 0 | the residue below | 88 s and 96 s, 2.1 to 3.0 |
| 16 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | 01:39:27 to 01:40:23; `contract-inventory: OK … byte for byte`; `gate:onlyadd`, `gate:sharedfolder`, `gate:urlscheme`, `conformance:ios`, `assert-hermetic-checks` PASS | 56 s, 2.3 to 3.6 |
| 17 | `npm test` (sb.sh) | 1 | 1,334 files passed, 4 failed; 26,174 tests passed, 5 failed, 39 skipped: exactly the known environment five (process-table.native, ps.native ×2, p269-env-names "kills a shell", preview/protocol "sits behind a symlink") | 121 s, 3.4 to 12.4 |
| 18 | `probe:p378`, every arm, the five parents (`P378_`, `P380_`, `P3801_`, `P381_` and `P382_PARENT_CHECKOUT`), one lock slot, OUTSIDE the sandbox, on build 16 | **0** | **44 of 44 passed** (JO not driven, as before); FK above; FF the large file's 90,000 characters and its size said; RUN: every stand-in, agent and Electron of the run gone, every socket gone, his census "no change", histories unmoved | 479 s (01:42:34 to 01:50:33), load 11.6 falling to 2.0 |
| 19 | the Electron count (CLAUDE.md's command), lock slots, histories, `df -h` | 0 | 6 lines, all his (his `Tortie` and the crash handlers of Tortie ×2, Chrome, Cursor and Slack); the three slots free; histories unmoved; 58 GB free |

**The gates and ablations this round moved, named.** `conformance:pocket` FD8 (the drivers from `--list` and never a
regexp; one fatal decoder, `exactText`, in `driverNamesOf` and `spellable`; no `toString('utf8')` in `files-git.ts`),
three new self-test plants; FD15 rewritten (the exact room rule, `panesBetweenPolls` and its gap, `begin` keeping no cut
of a files read and counting a poll by its pane, `filesRead`'s exchange handed `false, true`, `screenPoll`'s read naming
its pane, `onTick` asking `filesRoom()` before `changesFor(`, and none of the three clocks left), seven plants and a
control; 270 rules. `ablation:p313`: `FD8i` to `FD8l` new, `FD15a` and `FD15b` re-anchored, `FD15c` to `FD15e`
re-purposed on the second round's clauses; 1,046 arms. `probe:p378`: FK moved on purpose (twenty keys with ONE pane
while twenty folders are browsed, each answered; then twenty with TWO panes holding their lines, the second Gemini's
pane left while its held poll is out, no files read asked of his door in that window, read from the joiner preload's
new record of held polls and the files tap's `began`), its fixtures 119 readings; its self-test 226 clauses.
`CLAUDE.md`'s `conformance:pocket` and `probe:p378` sentences. `HELPER_USER_FLOOR`, `FROZEN_SETS_FLOOR`, the contract
baseline, every phone route and frozen set: unmoved.

**Where a scenario is still worse than the parent, stated, never more narrowly than measured.**

- **One shared pane open, a key typed while BOTH a files read and the window's own list read are in flight**: the
  pane's poll, the files read and the list hold the three lines, so the key waits for the first of them to end, which
  is the list. Measured with the owner holding the list answer (K4, five keys each, one pane, the files read held 1 s):
  list held 150 ms, the key 133.3 to 137.6 ms at this round and 132.2 to 141.2 at the first, against 1.2 to 9.2 with no
  files read; list held 400 ms, the key 311.7 to 384.4 ms here and 311.0 to 316.4 at the first, against 1.3 to 3.6.
  On loopback the list answers in a few milliseconds (K2: 2.5 to 7.1 ms against 2.4 to 6.6); over Funnel a list read
  takes about a round trip, so a key that lands in that moment can wait about that long. Not measured over a real
  network, and how often a key meets both reads at once is not measured. Not fixed: the only rules that close it keep
  files reads off whenever any shared session is on screen (his literal "two lines free"), which reads nothing in the
  Explorer in the case it is most used, or make the list wait behind a files read, which moves session statuses later.
  Which he prefers is his ruling.
- **Two panes holding their lines** (two polls in flight, in the app a session just left whose held poll is still out
  beside the one shown): the Explorer, a file's open, Changes, History and the live tick read nothing; each read waits
  up to 10 s from its ask and answers as the face's unreachable (K3: 10,002 ms, `unreachable`), and the tick asks
  nothing. The parent shows no files at all, so this is no scenario the parent did better; it is slower than the first
  round there, by his cure.
- A file over 90,000 bytes that is unchanged now draws both cut sides rather than `same`; the Diff shows no change in
  what is drawn, as before.

### The third round, the own line (his ruling of 2026-12-08)

Written by the third fixer on 2026-12-08 (10:40 to 14:00) in `wt-p382`, the fix run ONCE on his ruling "Redesign: own
line" over the second reverify's four problems. Load averages are the 1-minute figure. His histories read
`743191 1796692040` and `23166 1790702242` before and after every run of the fixer's and never moved. Every file this
round changed was copied first to `scratch/p382/fixer-r3/before/`, and the second round's tree was kept as a
copy-on-write clone (`fixer-r3/wt-r2`) so each new row could be read red there and green here.

**The design (D23 rewritten, D32 new).** Files reads get a connection of their own. Each join holds ONE files line: a
`PinnedAgent` behind a gate of its own (`new DoorLines(1)`) whose connections offer the ALPN protocol `tortie-files/1`
alone (`SHARE_FILES_ALPN`, `src/main/pocket/door/limits.ts`); every window line, `/pair` included, offers
`tortie-share/1` and then `http/1.1` (`alpnOfferOf`). `filesRead` rides that line alone, and nothing else rides it. The
owner's door at this version answers `DOOR_ALPN_PROTOCOLS`; a window line's handshake answered `tortie-share/1` sets
`DoorLines.filesLine`, and a files line is opened only then, so against an owner at 0.124.0 nothing new is opened and
every answer is the parent's. At the door (`door/listener.ts`, `door/limits.ts`) the PROXY source's four places stand;
past them a source may hold ONE connection more in its handshake (`PER_SOURCE_SPARE`), decided at `secureConnection`: a
connection naming `tortie-files/1` is a files line only for a key whose pin says `files: true` (main's `doorPinsOf`,
`src/main/pocket/pairing.ts`: all five files routes stored) with no files line open, and gives its place back
(`ticket.toFiles()`); any other connection naming that protocol is refused `source-cap` before a byte of HTTP; every
other connection takes one of the four (`ticket.settle()`), waiting only while a line of the same source is still in its
handshake (it may prove a files line and give its place back), else `source-cap` as a fifth connection always was. A
files line carries the five files routes alone and a files route rides nothing else (`route`, the 404 of an id nobody
has, before main). A pin update without files cuts the files line. So a phone, a stranger, a Mac without the box, an
Orchestrator Mac and a Mac joined before this phase hold the four they held, a phone behind the same address keeps every
line it kept, and a joining Mac with the box holds the parent's three and its one files line.

**Removed** (his item e): `roomForFiles`, `filesRoom`, `SHARE_PANE_GAP_MS`, `panesBetweenPolls`, `filesFlying`, the
held poll's pane name, `begin`'s and `exchange`'s files and pane arguments, and the second round's FD15 and its five
arms. `DoorLines` is the parent's again, with a cap of its own (`max`) and the door's word (`filesLine`). Nothing of the
two rounds' rationing is kept: the files line needs none of it. `files.ts` keeps its lane (one read at a time per join,
250 ms apart, at most four a second) and its bound from the ask (`PHONE_SHARE_READ_MS`), and its tick no longer asks for
room.

**What each finding became.**

| # | Severity | Finding | Became |
| --- | --- | --- | --- |
| 1 | major | A files read out before a second pane opened held the key's line: 188 ms to 8.1 s, his phone's relay 457 to 2,101 ms | GONE BY DESIGN: the files read is on its own line. Measured below (B, D, G) |
| 2 | major | An EMPTY-named filter driver (`[filter ""]`, `filter=`) ran on the owner's Mac | FIXED in `files-git.ts`: `driverNamesOf` takes `filter..clean` (the empty name; only `filter.clean`, with no second dot, names no driver) and `spellable` spells it, so it is emptied as `-c filter..clean=` etc., which Apple git 2.50.1 reads as that driver's key (measured: `git -c filter..clean= config --get filter..clean` answers the empty value; `status` with the four emptied made no marker where the control made one). Looked again for every driver the listing could miss: a name with a newline cannot exist (git refuses a config file holding one, `bad config line`, and a `-c` or `GIT_CONFIG_*` key holding one, `invalid key (newline)`, exit 128 before anything runs, so the listing's exit refuses the read); a dot and a control byte are listed and spelled as they are; an include, a conditional include, the owner's global config and `GIT_CONFIG_*` in his environment are listed by the same `git config --list` the read runs under the same environment; a name holding `=` cannot be spelled and refuses the read. `emptiedDriverArgsOf` is exported and DRIVEN by FD8; row F4c holds every case with its control run first |
| 3 | major | One pane, a files read and a list read in flight: a key waited for the list | GONE BY DESIGN: the files read holds no window line. The residue measured below is the parent's own (C) |
| 4 | minor | The two-pane wait said "not connected" | GONE: no files read waits for a window line |


**The bar, measured: every row at HEAD and at the parent the same way** (the fixer's harness,
`scratch/p382/fixer-r3/zz-r3.test.ts`, built on the second reverify's `zz-rv2.test.ts`: the shipping door, peer handler,
files port, client and `files.ts` in one process on loopback, the owner's files read held D ms, his pins now
`doorPinsOf`'s; run in copy-on-write clones of each tree, removed after). Milliseconds; ONE JOIN, four runs pooled
(tags 1, one3, c16, g16), load 5 to 47 (others' Spotlight, Chrome and go tests); TWO JOINS to one door, three runs (2, c3,
trace), load 5 to 25:

| Order | Parent | HEAD |
| --- | --- | --- |
| A one pane, a key | 1.2 to 3.7 (n 24) | 1.1 to 3.5 (n 24) |
| B a files read out FIRST (held 0, 30, 150, 400 ms, 2 s, 12 s), then a session switch, then a key | 0.9 to 20.1 (n 64) | 0.8 to 8.8 (n 64); every read reached his door and answered, the 12 s one `unreachable` at its 10 s bound |
| C one pane, the list held 150 or 400 ms, a files read held 0 ms to 2 s, a key | 0.9 to 381.2 (n 56) | 0.8 to 381.1 (n 280) |
| D his phone's relay read, one pane, a files read held 30 ms to 12 s | 1 to 14 (n 72) | 1 to 4 (n 72) |
| G no pane, a files read out FIRST, then a pane opens, a key / his phone | 0.8 to 3.6 / 0 to 2 (n 112) | 0.9 to 11.0 / 0 to 7 (n 112) |
| H the most connections this Mac held to his door at once | 3 | 4 (the parent's three and the files line) |
| E two joins, a files read on one, a key on the other | 0.9 to 12 (n 20) | 0.6 to 1.8 (n 20) |
| B two joins | 0.9 to 321.4 (n 57) | 0.9 to 488.2 (n 57) |
| C two joins | 0.9 to 635.8 (n 50) | 0.8 to 637.2 (n 250) |

C's slow keys are the parent's own: traced (`RV2_TRACE`), a key at 131.5 and 381.2 ms at the parent and 132.5 and 381.1
at HEAD each started with three requests on the window's three lines, the pane's poll and TWO list reads (the harness's
and the join's own 3 s poll), and waited for a list; no line was taken for it. With two joins both builds' keys sit in two
clusters, about 1 ms and about 253 ms (an idle line of the other join closed for the key, the 250 ms grace), and both
reach about 636 ms (a key waiting for a held list, then a grace).

**probe:p378**, OUTSIDE the sandbox under one lock slot, the five parents, on the build of 12:22:59 to 12:24:27 (no
source edited after it; the grader module and its fixtures moved after the first run, and they are not built):

| Run | Exit | Result | Time, load |
| --- | --- | --- | --- |
| every arm, 13:17:33 | 1 | 43 passed; FK FAILED on one clause, the two panes held their lines together for 1,786 ms of the keys against the second round's 3,000 ms floor (8 files reads asked inside that window reached his door, all 20 folders answered, keys 4.3 to 8.3 ms against the parent's 4.0 to 10.9); LW UNREADABLE (no key landed in its 1.5 s) | 728 s, 17.4 falling to 4.7 |
| `SH,LK,JN,LV,LW` at the SECOND ROUND's tree (`wt-r2`, built 13:41) | 2 | LW UNREADABLE the same way, so LW's reading is not this round's | 156 s, 5.2 |
| `LK,JN,LV,LW,FK,FQ` at HEAD, after FK's clause moved | 1 | FK and FQ PASS; LW UNREADABLE again; RUN FAILED on "his shell history did not move" (it moved at 13:34:33, see below) | 531 s, 5.4 to 10.7 |
| every arm again, 13:44:45 | **0** | **45 of 45 passed** (FQ new), LW among them (15 keys before the lowering); FK: keys with two panes 4.4 to 13.2 ms, one pane 4.4 to 7.3, parent 3.8 to 8.4; two panes together for 6,607 ms with 20 files reads asked inside, 20 of 20 folders answered, the relay never more than 4 connections; FQ: 400 ms held, ten keys 4.3 to 71.0 ms (one key 71.0, the rest 4.3 to 8.5), 2 s held 4.3 to 8.5, every read held at his door (10 of 10 each); FO and FN: the files line refused before HTTP, sessions alone | 743 s, 4.8 rising to 24 |

FK's two-pane clause MOVED after the first run, on purpose and named here: the second round's clause said no files read
got through with two panes held and needed a window of 3 s to say it; the third round's says files reads DO get through,
which one read asked inside the window and answered shows however short the window (the clause now asks a window over 0
ms, at least one files read asked inside it, and 20 of 20 folders answered; its fixture reading "held together for 1 s"
became "never held together"). FO's and FN's "its ask answered 404" became "its files line refused before HTTP: no files
read answered, 200 or 404", because a Mac without the grant no longer reaches HTTP on a files line.

**The commands, in order.**

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h`, histories; every file to change copied to `before/` | 0 | 32 GB free (later 78 to 88); histories `743191 1796692040`, `23166 1790702242` | load 21 |
| 2 | Node 22's ALPN behaviour measured (`t/alpn.mjs`, a server with a callback and a list, clients with and without) | 0 | a client naming none is answered none; a mismatch is fatal (`ERR_SSL_NO_APPLICATION_PROTOCOL`), so the door answers `http/1.1` too and the window offers it second | under 1 s |
| 3 | git 2.50.1 on the empty name and odd names (`t/emptydrv.sh`, `t/emptydrv2.sh`, scratch repositories) | 0 | the control ran the empty-named driver (`marker.process`); with `filter..clean=` and its three siblings, no marker; a newline in a file is `bad config line` and in `-c` or `GIT_CONFIG_*` `invalid key (newline)`, exit 128 | under 2 s each |
| 4 | vitest of the door tests (`door-listener`, `door-proxy`, `door-wire`, `door/__tests__`) | 0 | 105, then with `p382-files-line` 64 of 64 | 7 s, 7 |
| 5 | vitest `p382-files-line` (new, 7 rows), `p382-door-lines` (rewritten, 5 rows), `p382-files-joiner` (11), `p382-files-door -t F4` | 0 each | all green; J5 `list ms off [254.7,1.2,2,1.1,1.1] beside held files reads [1,1.1,1.1,1,1.5]; key ms off [1.1,1,1.2,0.9,1] beside [1,1.1,1.1,1.1,0.9]` | 50 s, 8 |
| 6 | `node build/p313/hostile-client.mjs` (sb.sh), twice | 0, 0 | `PASS in 50.34 s. 449 arms`, 51,861 bytes; FH3b, FL0 to FL3 new, P3 kept | 51 s, 8 |
| 7 | `node build/conformance-pocket.mjs` (sb.sh), three times | 1, 0, 0 | the first red on X10 (`applyPins` destroyed a files line without asking `writes === 0`, fixed) and FD17's driven limiter read too late; then `PASS: 271 rules, 36578 checks, 60.14 s` | 60 s each, 7 to 11 |
| 8 | `build/p382/files-at.mts` at HEAD (F0) | 0 | `same: 263 entries, sha256 e16a7d09…f3fd`, deep-equal to the fixture | 2 s, 21 |
| 9 | `npm run typecheck` | 1, 2, 0 | two type errors of this round's own (fixed); then import boundaries OK, 0 cycles, shared types OK | 12 s, 20 |
| 10 | the integrator's vitest set (§12.3 step 3) | 1 | 430 of 431 files: `p3781-held-names` red, 10 rows: its stand-in door is Node's `https.Server`, which answers `http/1.1` alone, and a window line naming `tortie-share/1` alone was refused at the handshake. FIXED (`alpnOfferOf`: the window offers `tortie-share/1` then `http/1.1`; a files line its own alone) and row L5 added | 4 min, 21 |
| 11 | the key harness, six runs at each build (the bar above) | 0 each | the table above | 2 to 7 min each, 5 to 47 |
| 12 | the third round's rows at the SECOND ROUND's code (`wt-r2`, sb.sh) | 1 | RED: L1 to L5, LM2, FL1 to FL5, F4c, J5; green LM1 (the parent's four, the control) and every other row | 2 min, 23 |
| 13 | `gate:sharedfolder`; `gate:onlyadd` | 0, 0 | 33 of 33 ablations, 11 controls; 5 frozen sets, 67 routes, 886 requests | 6 s, 2 s, 27 |
| 14 | `phone-at.mts`, `joiner-phone-at.mts`, `answers-at.mts` at HEAD | 0 ×3 | `cmp` equal; `same:` `7f242f3e…6054`; `5ac53723…`, `cmp` equal | under 10 s |
| 15 | `npm run build` (sb.sh, `TMPDIR` in scratch) | 0 | 12:22:59 to 12:24:27; `contract-inventory: OK … byte for byte`; `gate:onlyadd`, `gate:sharedfolder`, `gate:urlscheme`, `conformance:ios`, `assert-hermetic-checks` PASS | 88 s, 18 to 21 |
| 16 | `npm test` (sb.sh) | 1 | 1,333 files passed, 6 failed; 26,182 tests passed, 7 failed: the known environment five, and `p379-folder` F15 and `p382-files-door` F16, two main-thread timing rows read at a load of 76; both run again alone, 41 of 41 green (F16 `tree 8.0 ms, changes 25.7 ms`) | 174 s, 25 rising to 76 |
| 17 | `P313_ONLY=<81 arms> node build/ablation-p313.mjs` (sb.sh, `P313_SCRATCH` in scratch): every arm on `listener.ts`, `limits.ts`, `wire.ts`, `client.ts` and `files-git.ts`, `T1` on the hostile client, `FD6a` and `FD17h` | 0 | base 20 checks green; `PASS in 2851.9 s. 81 ablations, one clause each, and every one reddened THE RULE THAT OWNS IT`; 1,056 arms in the file | 2,852 s, 5 to 42 |
| 18 | the integrator's vitest set again | 0 | 431 files, 9,500 tests, 3 skipped | 69 s, 15 to 21 |
| 19 | `probe:p378` (the table above), four launches | 1, 2, 1, **0** | 45 of 45 at the last | 728, 156, 531, 743 s |
| 20 | the Electron count (CLAUDE.md's command), lock slots, histories, `df -h` | 0 | 6 lines, all his (his `Tortie` and the crash handlers of Tortie ×2, Chrome, Cursor and Slack); three slots free; 78 GB free |

**Not run, and why.** The 149 ablation arms on `ipc.ts` and the 69 on `pairing.ts`, beyond `FD17h` and `FD6a`: this round
changed in them one method's body (`pins()` is `doorPinsOf(...)`), one import and one new exported function, and the anchor
check (`t/anchors.mjs`) reads every arm of both files exactly as the second round did; about three hours at a minute an
arm. `smoke`, `smoke:t1`, `smoke:t3` and packaging, the main session's. `probe:p3782`: no page moved. FQ at the parent (it
has no files line; its reference is FK's typed-in-place keys, not the same session-switch drive). Anything over a real
network or Funnel.

**His histories.** `~/.zsh_history` moved twice while a run of mine ran: at 13:14:02 (743191 → 743310 bytes), during the
ablation run, which ran under `sb.sh`'s sandbox that refuses a write to that file, and at 13:34:33 (→ 743472), during a
narrowed `probe:p378` run whose shells had `HISTFILE=/dev/null` and a scratch HOME; I started nothing more for three
minutes after I saw the second move and it had not moved again (13:40:18), nor across the two probe runs after it. I read
both as his own typing in his terminals. `~/.bash_history` never moved.

**A slip, named.** At 13:40 a chained command in the history block ran `npx tsc` from the scratch folder, where no
`node_modules` is, after an earlier step of the chain failed; npm fetched a package called `tsc` from its registry into the
sandbox HOME's cache (`/private/var/tmp/tortie-ops/sb-home/.npm/_npx/1d6e82a4126006c4`). Nothing ran from it beyond its
banner; I removed that `_npx` folder; five `_cacache` entries of that fetch remain in the sandbox HOME's npm cache. Nothing
of his was touched.

**Where a scenario is still worse than the parent, stated, never more narrowly than measured.**

- **G, a files read out before a pane opens, then a key** (one join): HEAD 0.9 to 11.0 ms over 112 keys against the
  parent's 0.8 to 3.6; two keys (10.7 and 11.0 ms, with the owner's read held 0 and 150 ms) above the parent's slowest
  plus 5. With the owner's answers composed once and handed back (`RV2_CANNED`, so no git ran in the harness's one process
  while keys were typed) the 0 and 150 ms rows read at most 4.0 ms, but the 2 s row read 19 ms once at a load of 25, so
  it is not shown to be the owner's git sharing the harness's event loop; it is stated as measured.
- **FQ** (the app, a session switch before each key while the files line's answers are held): one key in 20 at 71.0 ms in
  the last run, against the parent's slowest 8.4 ms in FK (typed in place, with no switch: FQ was not driven at the
  parent); every other FQ key 4.3 to 8.5 ms, and 4.1 to 6.7 ms in the first run.
- **FK, two panes**: HEAD's slowest key 13.2 ms against the parent's slowest 8.4 (+5 = 13.4), inside the bar by 0.2 ms.
- **The door's count** for a joining Mac with the box is the parent's three and one files line (4); a stranger, a phone or
  any source that has not proved a files line may now hold ONE connection more through its TLS handshake (the spare)
  before it is refused `source-cap`, where the parent refused that fifth connection before TLS; nothing of HTTP is reached
  either way (P3, FL1, FL2).
- **A client that names only ALPN protocols outside `tortie-files/1`, `tortie-share/1` and `http/1.1`** is now refused
  at the door's handshake, where the parent's door ignored ALPN; no phone build names any, and Node's `https` clients name
  `http/1.1`.

### The third reverify (approved, 2026-12-08)

Independent of the fixer: a key and phone harness of its own over the shipping door, client and `files.ts` at HEAD and
the parent (a write beside a held files read, session switches while the Explorer streams reads, a list and a files read
and a write together, the phone beside two panes, two joins, the files line dropped and left half-open mid-read, the
owner's door restarting); a door-count matrix of its own with a stalled handshake; sixteen hostile git configs F4c does
not hold (every one made no marker); two hostile edits (the door waiting rather than refusing, red on FL1 and FD17; the
files line read from any ALPN, red on L2, L3 and L5); `probe:p378` LK, JN, FK, FQ, FO and FN with the five parents, every
arm PASS. No scenario of its eight rows was worse than the parent.

**Stated, not fixed** (its two minors and its nit):

- The app shows one slow key a run that the in-process harness never does (FK one pane 45.6 ms, FQ 71.0 ms, against the
  parent's slowest 9.5); neither is shown to come from this phase, and FK's and FQ's graders allow the parent's slowest
  plus 250 ms, so they cannot see a regression of tens of milliseconds.
- A files read can answer unreachable while the line works: a files line whose door side was left half-open blocks the
  next one for about 7 s, a stalled handshake from the same address holds the spare and blocks it for about 10 s, and a
  burst past the 10 s lane bound answers unreachable. Sessions and keys are not touched.
- A connection's place in the count is found through Node's undocumented `TLSSocket._parent`; if an upgrade moves it,
  every connection is refused `source-cap`, safe but an outage. An Electron or Node upgrade reads this first.

**At landing.** The main session's battery read F4c red on its CONTROL alone: its conditional include named the
repository under `/var/folders`, a link git does not follow when it matches `gitdir:`, so the control's driver never
loaded; the fixer's and the reverify's runs had a scratch `TMPDIR` with no link. The test now names `realpathSync(repo)`;
the shipping code did not move.
