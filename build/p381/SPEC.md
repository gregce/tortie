# Phase 381 — "when i join a shard project from another person, I should be able to see on my phone ... see projects shared w/ me that i've joined if I connect to tortie on my phone and then build that so I can get a new build to test flight" — Shared Projects on the phone: a joined project's sessions on the joining Mac's paired phone — SPEC

Written by the spec step on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p381`, a detached worktree at origin/main
`7134f358` (0.123.0 tagged, this phase queued). **`git diff 7134f358` in the worktree must be exactly Phase 381's
delta**, this file and research 149 included. Nobody rebases, pulls or merges; the main session moves the tree at
landing. THE PARENT is `/private/var/tmp/tortie-wt/wt-p381-parent` at `ada77a9a` (0.123.0 as tagged, its `ios/` phone
build 13), built (`scratch/p381/main/build-wt-p381-parent.log` ends `exit 0`, read by this step). The recorded parents
of `probe:p378` are built too (`wt-p381-p378parent` `aef94984`, `wt-p381-p380parent` `0f6df6bc`, `wt-p381-p3801parent`
`3fed991f`, each log `exit 0`). Nobody edits or installs anything in a parent.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
7 December 2026 (the heading above). Then `docs/BACKLOG.md` "## Phase 381" whole: its mechanism, its four defaults, its
proof and its "What is NOT in this phase", carried here. Then research 149 (written with this spec; what its attacks
left standing binds, what fell is refused), then research 148 and Phases 377 to 380.1 (build/p377, p378, p380, p3801
SPECs: the device scope, the joins, every agent, shells), which bound what a joining Mac may do at all. His standing
rulings: no regression against today (a scenario worse than the parent is a defect: fix it or drop the part, and name
which); A PHONE IS ANSWERED AS BEFORE (no phone byte, route, hash line of a phone or frozen set moves; `gate:onlyadd`
green); just enough words; no tmux vocabulary on screen; native menus only; nothing released, tagged, version-bumped,
archived or uploaded. Phone build 14 is archived by the main session and uploaded by him, never by an agent.

| | |
| --- | --- |
| Subject | `feat(phone): a project shared with your Mac shows on your phone, as your Mac sees it` (the entry's) |
| First body line | `Phase 381: the joining Mac's door lists and relays the sessions of the projects it joined` (the entry's) |
| Semver | **Minor.** One item under `## Unreleased`, Added (the entry's word, and the integrator's brief's; the spec step's brief said "Changed" once and "Added" once, and the entry wins), written by the phase commit with no link; the follow-up adds it (§13). Plus phone build 14 for TestFlight |
| Lane | Build: Spec → Build (FOUR builders, disjoint files: `main`, `ios`, `gates`, `probe`) → Integrate → Verify (three lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it carries another person's sessions to a device of the joining person's through a new path, changes what a paired phone reaches, types into another Mac's sessions from a phone, and ships a phone build. Two independent methods at least, one an attack (§11): Lens A re-derives the parent (a recorder and a hash the builders did not write); Lens B attacks (a hostile client of the verifier's own and research 149 A1's window measure, live); Lens C runs real data, a per-row matrix in the app and the Simulator |
| Menus | **None move** on the Mac (the entry's). On the phone no menu gains or loses an item for a session of this Mac; a shared row's ⋯ holds Catch Me Up alone, because it carries no End, Rename or Remove offer (§9) |
| Contract | **Does not move** (read: `[ipc.invoke.channels]`, `[sqlite.*]`, `[localStorage.keys]`, `[env.names]`, `[harness.smoke.modes]`, `[bundle.refusals]`; this phase adds no channel, schema, key, env name or smoke mode; the shared TYPES it widens are not inventoried). The integrator runs `gate:contract` inside the build and regenerates and names every line only if it moves |
| `HELPER_USER_FLOOR` | **201, unchanged**: no new script reaches `build/electron-run.mjs`; `probe:p378` and `probe:p316` are EXTENDED, and `build/p381/joiner-phone-at.mts` starts no Electron |
| `FROZEN_SETS_FLOOR` | **4 → 5**: phone build 14 reads something new, so it freezes its own set, `build-14`, beside `launch`, `build-11`, `build-12` and `build-13` (obligation 5); no existing set moves |
| CHANGELOG | One item under Added (§13) |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, NO REAL KEY, NO NETWORK.** Every agent is a stand-in under its bare name on a closed PATH
  (`build/p318/stand-in.mjs`, `build/p337/key-recorder.mjs`, `build/p321/stand-in.mjs`, `build/p346/argv-stand-in.mjs`,
  as `probe:p378` and `probe:p316` already run them), every other probed row hidden (`build/hidden-agents.mjs`,
  `agents:list` read back), and a run that would reach a real install exits 2. The Tailscale and DNS stand-ins only;
  never his real Tailscale, no ssh to his machines, no second Mac, no `gh`.
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name of his machines in any file; every
  path and name in a committed fixture is invented (`/Users/someone/p1`, `mac.tail00000.ts.net`).
- NEVER commit, stage or stash in `wt-p381`, a parent or any checkout of his. `/Users/gdc/gmux` and `/Users/gdc/runstory`
  READ ONLY. No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4 unpacked, node 22.23.1.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p381/<role>/`, never `/private/tmp`.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right
  before its signal, in a `finally`; leftovers 0. Never stop his Tortie (a bare `Tortie`; read its pid yourself), his
  tmux server or his other Claude sessions. Never open, copy or read his live profile, keychain, credentials, `~/.ssh`
  contents, `~/.claude`, `~/.codex`, `~/.gemini`, any conversation store, or a crash report under
  `~/Library/Logs/DiagnosticReports`.
- **His shell history is never written by us.** What needs neither Electron nor `/bin/ps` runs under
  `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"` for a build); what does
  runs OUTSIDE it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and
  `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`. NEVER Electron, a smoke or a probe under `sandbox-exec`. Only
  `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after every run; a move: start nothing for 3 minutes,
  stat again, report.
- **A Simulator is made and ended only by `build/simulator-run.mjs`**; Simulator.app is never started; no screenshot or
  recording; `xcrun simctl list devices | grep -c p316-` reads 0 at your end. Xcode work holds
  `zsh /private/var/tmp/tortie-ops/lock.sh try p381-<role> phone`. Never archive, export, sign with his team or upload.
- Every Electron goes through `build/electron-run.mjs` inside `build/harness-socket.mjs` with a scratch profile, HOME
  and socket, under a lock slot (`… lock.sh try p381-<role>`, released in a trap). Count Electrons once at the end with
  CLAUDE.md's command. `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main session's.
- Before each heavy command read `uptime` and wait while the 1-minute load is above 150; `df -h /System/Volumes/Data`
  before a build or a probe, under 8 GB free stop and report. Say the load beside every timing.
- No URL scheme or app registered with LaunchServices: no `lsregister`, no `open`, no Apple Event; a link is an
  `open-url` event emitted in main, as `probe:p378` does it.

## 0.1 What the tree and the measurements give (each binds)

1. **The joining Mac's door at the parent** (`src/main/capabilities.ts:627-656`): the door's facts are
   `withoutSharedFacts(createPocketFacts(…))`, so its routes list this Mac's own sessions alone. The SAME `facts` and
   the same `pocketWrites` are handed to the alerts (`createPocketRoutes(facts)`, `:661`) and to the way back's doors
   (`startWaybackDoors({ facts, writes: pocketWrites })`). So the phone's joins may NEVER be added to that object: an
   alert or a way-back answer would then name another person's session (research 149 §3, the investigator's design).
2. **The reads are per device** (`src/main/pocket/device-routes.ts`): a phone (no scope) goes through ONE
   `createPocketRoutes(facts)` made once; a held device through composers over its scope's facts; the read switch in
   `src/main/pocket/ipc.ts:1150-1208` hands each read the verified id last and names nothing but its parameters and
   `routes` (`gate:onlyadd` R5 drives it cut out of the file). `blocked` is handed no query (`:1155-1156`).
3. **The joins** (`src/main/sharing/sessions.ts`): `sharedSessions()` is every listed join's rows AND the way back's
   (`:800-858`); `sharedTargetOf` resolves a join's id or else the way back's (`:940-950`); a Sessions join lists only
   while its tab is open (`listsNow`, `:497`); an Orchestrator join always, each row carrying `machine.shared.team`.
   Each row is `share:<16 hex>:<owner id>`, `machine.label` the owner's From, `machine.shared.level` the owner's word,
   the agent `sharedAgentOf` held, the name held by the one name rule (Phase 378.1).
4. **The client** (`src/main/sharing/client.ts`): one `DoorLines` gate of 3 lines per door, at most 2 HELD screen polls
   (`SHARE_POLLS_MAX`), `screen()` dedupes by target and has no cancel; `SHARE_REQUEST_MS` 20,000; no `/v1/turns` read.
   The door process cuts any answer at `ANSWER_TIMEOUT_MS` 15,000 (`door/limits.ts:35`) with a 404.
5. **The phone** (`ios/Tortie/**`, build 13): every action is drawn from an offer the Mac sent (research 149 P1); a
   sixth `/v1/sessions` parameter is 404 at 0.123.0 and the phone draws the older-Mac face for it (P2); `/v1/blocked`
   ignores any query (P3); End these selects any row and calls one with `end: none` "already ended" (P6).
6. **THE PARENT, RECORDED** (§2.2): the joining Mac's door, as the parent composes it, answering every frozen request
   and a build 13 phone's reads with a join present: **230 answers, the SAME bucket, sha256
   `7f242f3e8eab94b0512a1728325a2535effcf606bcbab72be735056c25696054`**, equal over three runs at `ada77a9a` and at
   `7134f358` before any change. HEAD must reproduce it (row J0).
7. **His histories** read `743164 1796668116` and `23166 1790702242` at this step's start (14:26) and end; unmoved.
   Load averages 4.9 to 60 during this step, almost all of it others'; 69 to 71 GB free.

## 1. The answer first

His phone asks his Mac for the joins with ONE new word, `with=shared`, on `/v1/sessions` and `/v1/blocked` (D1). A
request without it is answered by the very object that answers it today, so every build up to 13 and every frozen
request reads the parent's bytes (D2, row J0). With the word, a phone (never a held device, never a peer) is answered
over a second set of facts, made once from the door's own and the joins this Mac lists now (D4): each joined session a
row under the owner's project name and From, marked with the owner's level, offering no End, Rename, Remove or Start
(D5 to D9). A read or a write on such a row is RELAYED through the client this Mac already holds for that join, so the
owner's door keeps deciding the scope and the level and this Mac narrows at Read (D10 to D17): the screen is read
UNHELD at most once a second and never takes a slot the window's panes use (D11), every relay answers inside the door's
15 s (D13), an id is relayed only when an open join's current list holds it (D10), and a write of a shared id this Mac
may not relay is answered as an id nobody has, which also closes the parent's write oracle (D16). Phone build 14 sends
the word, asks once more without it when an older Mac refuses it (never latched), draws the level beside the From
badge, says the Mac's read-only line at Read, and never selects a shared row for End these (D20 to D27).

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads (the tree at `7134f358`, and the parent where it could differ)

`docs/BACKLOG.md` "## Phase 381" whole; `docs/method/HOW-WE-VERIFY-THIS.md` §1; `build/p378/SPEC.md` (§0 to §15) and
the shapes of p377, p380, p3801; research 148's header and outline; `src/main/pocket/device-routes.ts` whole;
`routes.ts` 276-460, 681-1000, 1701-2310; `ipc.ts` 1040-1210 and 1440-1500; `server.ts` 100-317; `facts.ts` 300-360;
`writes.ts` 180-215; `capabilities.ts` 590-830; `src/main/sharing/sessions.ts` 1-1037; `client.ts` 30-212 and
1310-1495; `src/shared/shared-projects.ts`, `session-gates.ts` 270-320, `session-list.ts`'s groups; `door/table.ts`;
`limits.ts:35`; `ios/Tortie/Door/DoorClient.swift` 245-520, `Contract.swift` 1120-1300 and 434-450,
`Screens/SessionsChoices.swift` 40-70, `SessionsScreen.swift` 400-475, `Screen.swift` 515-545, `EndBatch.swift`
55-75, `Pieces.swift` 278-294, `Style/Copy.swift`'s function words; `build/assert-door-only-adds.mjs` 245-258 and
2240-2262; `build/conformance-ios.mjs` around `PHONE_BUILD` and (aa4); `build/p316/ablation-ios.mjs` 1510, 1860,
3735; `package.json`'s script lines; the four research reports and their two attacks (research 149 §9).

### 2.2 The parent, recorded (`joiner-phone-at.mts`, sb.sh, exit 0 three times, under a second each, load 5)

Script: `/private/var/tmp/tortie-wt/scratch/p381/spec/joiner-phone-at.mts` (sha256 `537cd467…ba59`), run from the tree
as `zsh /private/var/tmp/tortie-ops/sb.sh <tree> "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <script> \$PWD <out.json>"`.
It stubs `electron` (a scratch `userData`, a marker seal) as `build/p378/phone-at.mts` does. THE OWNER is the shipping
door listener in-process (real TLS 1.3, mutual certificates, PROXY v2 through a forwarder of its own), with the shipping
`PocketInvites`, verifier, write handler and device routes, four sessions in `/Users/someone/p1` and `p2` (a waiting
Claude Code with a question and two choices, a shell, a Codex; a Claude Code in P2). P1 is shared at the default (a
Sessions share at Read) through the share sheet's own draft and confirm. THE JOINING MAC is the shipping `sessions.ts`
and `client.ts`, joined through the shipping slot (`pasteJoinLink`, `joinShared`) over the forwarder by D33's harness
dial; its own world is four sessions under `/Users/joiner/own` whose ids include both ids the frozen sets name, plus a
WAY-BACK row handed in through `setWaybackSessions` with a recording client. Its door is composed as
`capabilities.ts` and `ipc.ts` compose it at that tree (`withoutSharedFacts`, `createDeviceRoutes`,
`createPocketWriteHandler` with `phoneWriteDevice`, `createPocketHandler`, the read switch), its verbs and its screen
recorders; requests are handed to the handler with the signature taken as verified. At a tree holding
`src/main/sharing/phone-shares.ts` it composes §6.1's seam instead (`createPhoneShares`, `phoneShared`, `blocked(query,
phoneId)`), which is how the integrator runs it at HEAD.

Recorded, in `{ same, moves, world }`:

- **SAME, 230 answers HEAD must match byte for byte**: all 194 requests of the four frozen sets in file order (`/pair`
  404 ×4, every read and write of the two frozen ids), 27 `/v1/sessions` Show × Group × Sort, three agent filters,
  `machine=local`, `/v1/blocked`, `/v1/blocked?with=shared&with=shared` and `?with=all` (200, the plain list: the parent
  ignores a blocked query), `/v1/sessions…&with=` and `&with=all` (404), the joiner's own session, screen and scrollback
  reads, a keys write on its own shell, a made-up id's screen and keys. Every `at`, `createdAt` and `blockedSince`
  number 0. sha256 of the bucket `7f242f3e8eab94b0512a1728325a2535effcf606bcbab72be735056c25696054`.
- **MOVES, 68 answers Phase 381 changes on purpose**, kept for the diff and never compared: the word on `/v1/sessions`
  (parent 404) and on `/v1/blocked` (parent: the plain list); for each of the three shared ids, the way-back id, a
  made-up id under the real join's hex and one under a hex nobody has: session, turns, screen and scrollback (each 404
  at the parent) and keys, paste, say, choose, end, remove, rename (each REACHED THE JOINING MAC'S OWN VERB at the
  parent: research 149 M2's oracle; the stub verbs answered `done`, the shipping verbs answer their own refusals).
- **WORLD**: one join (`sessions`, `read`, open, answering, `p1` from `mac`), its rows `claude` waiting, `codex`,
  `shell` (the 0.123.0 default share reaches all three); 0 owner verbs reached; 0 way-back verbs reached.

The full stable form (101,535 bytes, sha256 `293601e6…91e3`) is at
`/private/var/tmp/tortie-wt/scratch/p381/spec/parent-joiner-phone.json`. The `probe` builder commits the script as
`build/p381/joiner-phone-at.mts` (its header naming the phase, nothing else moved) and the stable form as
`build/p381/fixtures/parent-joiner-phone.json` (a byte copy, sha256 `293601e6…91e3`). Row J0 is: run at HEAD, the
record's `same` deep-equal to the fixture's `same`, and the recorder's stderr `same:` line reading `7f242f3e…6054`.

### 2.3 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `uptime`, `df -h`, the two history stats | 0 | load 9.6, 71 GB, unmoved |
| `git log`, `git status --short` in the worktree | 0 | `7134f358`, clean before; this file and research 149 after |
| `tail` of the four parent build logs | 0 | each `exit 0` |
| `joiner-phone-at.mts` at the parent, first | 1 | the joining Mac signed with the recorder's fixed clock and the owner refused `stale`; the clock was left the shipping one |
| the same at the parent, twice, and at `wt-p381`, once | 0 ×3 | §2.2, equal three times |

Nothing launched Electron, tmux, ssh, tailscale, a Simulator or an agent; nothing needed `/bin/ps`.

---

## 3. The decisions

### 3.1 How the phone asks, and what an older phone sees (builders `main`, `ios`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **One word, `with=shared`**, on `GET /v1/sessions` (a sixth parameter, after `machine`) and on `GET /v1/blocked` (its only parameter). No new route, no new Allow, no hash line, no ledger row: the word asks for what this Mac already shows, through routes the person already allowed. The word's value is a closed set of one, `POCKET_SESSIONS_WITH = ['shared']` in `src/shared/ipc/pocket.ts` | a new route waits for an Allow and moves the door's hash; a word on an existing route moves nothing a phone holds | research 149 M6, P2, P3; §15 Q5 |
| D2 | **Without the word, the parent's object answers.** `createDeviceRoutes` keeps its one `phone = createPocketRoutes(facts)`; a phone's `sessions` without a `with` parameter, `blocked` with any query that is not EXACTLY one `with=shared`, and every by-id read whose id does not begin `share:` go through it with the arguments they go through today. `routes.ts`'s composer and `readSessionsQuery` do not change (five names) | every build up to 13 and every frozen request reads the parent's bytes; the parent ignores a blocked query, so HEAD does too | §0.1 item 6 (row J0) |
| D3 | **The word, read once, in `device-routes.ts`.** `sessions`: a `with` parameter present exactly once with exactly the value `shared` (compared by equality with the contract's word) is the word; `with` present any other way (empty, another value, twice, cased) answers `null` (404), as the parent answers any unknown parameter; the word removed, the remaining query goes to the shared composer, and the answer's `asked` gains `with: 'shared'` as its last key. `blocked`: the query exactly one `with=shared` is the word; anything else is the parent's plain list. A HELD DEVICE (any scope) never reaches the word: its query goes to its scoped composer unchanged, which refuses `with` as an unknown parameter (404 on sessions) and ignores it on blocked | an echo only when asked, never `"with": null` (P13); a held device never re-shares | research 149 M10, P13; the attack's design change 4 |
| D4 | **The phone's shared facts, made ONCE, never handed to anything but a phone.** `createPhoneShares({ facts, writes })` (`src/main/sharing/phone-shares.ts`, §6.1) answers `{ facts, writes, levelOf }`: `facts` is the door's own facts (`withoutSharedFacts`'s) plus the joins (D5); `writes` the door's own writes plus the relay (D14 to D16). `capabilities.ts` hands them to `PocketHost` as `deps.phone` and to NOTHING else: the alerts, the way back's doors, the phone's start and a held device keep the parent's `facts` and `pocketWrites` | the alerts and the way back read the door's facts object (§0.1 item 1) | research 149 §5.3 |

### 3.2 The rows (builder `main`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D5 | **Rows from the joins alone.** Two new exports of `sessions.ts`: `joinSessionsForPhone()`, the rows of every join this Mac lists NOW (an open Sessions join's, an Orchestrator join's), exactly the first loop of `sharedSessions()` and never its way-back tail; `joinProjectsForPhone()`, one project row per such join, `{ id, path: join.folder, name: join.name, machineId: 'share:<joinId>' }` for an Orchestrator join too (which has no tab, so its rows group under its own name rather than the folder token). Nothing in `src/main/pocket/` or `phone-shares.ts` names `sharedSessions(` or `sharedTargetOf(` | the way back is not a join (§15 Q2); an Orchestrator row's group would otherwise read the folder token | research 149 M8, M4; the entry's "every join kind" |
| D6 | **A row the phone can name.** A joined row is listed only when its shared id is 1 to 128 of `[A-Za-z0-9._:-]`, the writes' and the phone's id grammar (a UUID owner id makes 59); a longer or other one is left out, counted nowhere | a listed row must open and take a write | research 149 M11 |
| D7 | **Grouped as the Mac's own merge groups it**: the composer's one rule (`collectSessionGroups` over `targetOfSession`), so a join is one group keyed by `share:<joinId>` and its folder token, labelled by D5's project row (the owner's project name, held), its `machine` the owner's From, never merged with this Mac's own project of the same name. The Machine menu offers no choice for it (`share:` fails `isSessionsId`), `machine=local` and a remote machine's filter leave it out, and All lists it | no new composer; a filter keeps its meaning | research 149 M3, M7 |
| D8 | **The mark.** On the word path `device-routes.ts` appends `shared: <level>` as the LAST key of every row and group whose session is shared (`/v1/sessions` rows and groups, `/v1/blocked` rows and others, and `/v1/session`'s `session`), `levelOf(id)` reading the join's last level, `read` when the owner sent none (narrower). No row or group without the word ever carries it | a shared group otherwise reads exactly like a machine of the same label (A4); From is the owner's own choice | research 149 M12, P8 |
| D9 | **What a shared row offers: nothing this Mac's window cannot do.** `end: { state: 'none' }`, no `rename`, no `removeConfirm`, `endConfirm: null`, no `start` project (the phone's start keeps `withoutSharedCore`), `handoff: null`; the reply offer per D12; `screen` as the composer decides (`screenLive`, true for a live shared row since `sessionActionGates` keeps `live` for a `share:` id). Catch Me Up's conversation is the owner's and is not carried: `catchUp` null, `lastTurn` `{ null, 0 }`, `turns` empty, so `/v1/turns` answers the composer's `OUTCOME_REMOTE` note (`This session runs on another machine. Its record is there`), as for a session on another machine. `activity(id)` answers a shared id's question and choices only from a relayed page under 15 s old (D12), so a row's `question` is drawn only on a waiting row, as the composer already decides | the entry's "no End, Remove, Rename or Start"; research 149 M24 |

### 3.3 The relay (builder `main`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D10 | **ONE resolver, joins only, the id listed now.** `joinTargetForPhone(sessionId)` (sessions.ts): parse the id, find the join by its hex, require `listsNow(join)` and the owner id to be IN that join's CURRENT list, answer `{ client, ownerId, level, from }` or null; never the way back. `phone-shares.ts` asks it as each relay begins and AGAIN as the statement right before every client call, after every await; null at either is the unknown id (reads 404, writes D16) | a made-up id became a request at the owner's door; the way back took a write the phone was never shown | research 149 M8, M9 |
| D11 | **The screen is read UNHELD.** A new `ShareClient.screenNow(ownerId)`: one `GET /v1/screen?id=<owner id>` with no `since`, through the client's `read()` and so its lines, and touching none of `heldPolls`, `polls`, `pollQueue`, `holdQueue`, `unheldAt` or `changedAt`. The phone's facts `screen(session, since, closing)` for a shared id holds the PHONE's poll itself: read the owner at once; when `since` is null or the owner's revision differs from `since`, answer it; otherwise read again no sooner than `PHONE_SHARE_SCREEN_EVERY_MS` (1,000) after the last, until a different revision, `closing()`, or `PHONE_SHARE_HOLD_MS` (10,000) from the poll's arrival, then answer `unchanged` with the phone's own revision. The owner's revision passes through, so the phone's `since` is the owner's | a relayed HELD poll took one of the window's two slots and 4 of 9 window changes took 7.5 to 10.0 s (a regression); a bound could not free an orphan poll | research 149 M18, M19, §5 item 1 |
| D12 | **At Read the relay narrows.** A shared screen answer at Read carries `typable: false`, `paste: false`, `pages: false` whatever the owner's door said; the session page offers `POCKET_NO_REPLY`; a write sends nothing (D15). At Read and write the screen keeps the owner's `typable` and `pages`, `paste` only where the owner's and this door's `pasteAllowed()` both say so, and the page's reply is the owner's (`question`, `mark`, `pressable`, `canSay`; `command` null, as `sharedPageOf` drops it). `refresh(id)` for a shared id relays the owner's page into a cache keyed by the shared id (dropped after 30 s), holding the question and each choice's text through `heldSentence` (`held-text.ts`); `activity` and `replyOffer` read that cache; the composer's `replyOf` then keeps only markers of choices this answer draws | `typable`, `pages` describe the session, not the device; a press survives only with its choices drawn | research 149 M14, M16 |
| D13 | **Bounds, below the door's 15 s.** `PHONE_SHARE_HOLD_MS` 10,000 for the screen's own hold; `PHONE_SHARE_READ_MS` 10,000 for any other relayed read (the page, a scrollback page); `PHONE_SHARE_WRITE_MS` 12,000 for a write; each declared once in `phone-shares.ts` and each held below `ANSWER_TIMEOUT_MS` (imported, never re-spelled) by a conformance rule. A read past its bound answers as unreachable (the screen and the page with the composer's own unreachable shape; the screen with `unchanged` when the phone held a revision and the time ran out); a write past its bound answers `failed`, `SHARE_WRITE_NO_ANSWER(from)` ("… did not answer. It may not have been done."), and is never sent again | the door answers 404 at 15 s, which the phone reads as gone | research 149 M20 |
| D14 | **A cap on what a phone sends through a join.** At most ONE relayed READ in flight per join, the next starting no sooner than `PHONE_SHARE_GAP_MS` (250) after the last began, a waiting read giving up at its own bound; writes are not queued behind reads (one write in flight per session is `writes.ts`'s already). So a phone adds at most 4 signed requests a second to the joining Mac's device at the owner, about 480 in the verifier's 120 s nonce memory of 4,096 | the nonce arithmetic over 60 s fell; the window's own rate is the rest of the budget (inferred: two held polls answered at the owner's 100 ms tick are about 20 a second, so 2,400 plus 480 in 120 s) | research 149 M23 |
| D15 | **Four writes relayed, once.** `keys`, `paste`, `say`, `choose` on a shared id: resolve (D10); at Read answer `refused`, reason `stopped`, `SHARE_WRITE_NOT_TAKEN(from)` ("… did not take it. Nothing was done.", the words the owner's own refusal reaches the window with) and send NOTHING; at Read and write call `still()` as the statement right before the client's verb, with nothing awaited between, and hand the client the phone's `keys`/`text`/`turn`/`dialog`/`question`/`mark`/`marker` unchanged; the client's answer mapped by ONE function `relayedOutcomeOf(verb, answer)` to the verb's outcome (`done`; `refused` keeping the owner's reason where it is one of that verb's reasons in `src/main/pocket/routes.ts`'s outcome types, else `stopped`; `failed` with its sentence); never retried. A replay of the same write id is the joining Mac's ledger's (`writes.ts`), byte for byte, with no second send | a write lands once or not at all | research 149 M15 |
| D16 | **Everything else on a `share:` id is the id nobody has.** `end`, `remove`, `rename` on any `share:` id, and every verb on a `share:` id D10 does not resolve (a way-back id, a made-up id, a closed tab's), are handed to the door's own verb as `POCKET_NO_SESSION`, so they answer the bytes an unknown id answers. `start` passes through unchanged. This replaces the parent's answers (each verb's own refusal) on purpose: they told a phone which ids exist | the parent's write oracle (§2.2 MOVES) | research 149 M2 |
| D17 | **Only a phone.** `PocketHost` hands `deps.phone.facts` to `createDeviceRoutes` as `phoneShared` and uses `deps.phone.writes` in `writeDevice` ONLY in the `scope === undefined` arm (`phoneWriteDevice(this.deps.phone?.writes ?? this.deps.writes)`); a held device's `scopedPocketWrites` keeps `this.deps.writes`; the peer handler is untouched. The read switch's `blocked` arm becomes `routes.blocked(query, phoneId)` (the query passed, the id still last) | a Mac held to his door must never re-share another person's sessions | research 149 M10; the attack's design change 4 |
| D18 | **A join that goes away** (owner door off, owner Remove, Leave, a tab closed): the phone sees what this Mac lists. Rows stay listed with this Mac's own words while the join is held and does not answer (a waiting one stays in Needs input, as on the Mac); the Terminal says the owner is not answering (the relayed read's unreachable answer, held through `heldSentence`); a write answers the client's own `SHARE_WRITE_NOT_SENT` or `SHARE_WRITE_NO_ANSWER`; Leave or a closed tab lists nothing and every id answers as nobody's | the default: exactly what the Mac sees | research 149 M22, M4; §15 Q1 |
| D19 | **Nothing is logged of what crosses.** `phone-shares.ts` logs no session name, screen, page, text, key or sentence; at most one line per relayed write naming the verb and the outcome word, as `writes.ts` already logs | CLAUDE.md, Phase 311's rule | conformance:phonecopy's log rule |

### 3.4 The phone app, build 14 (builder `ios`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D20 | **The query carries the word.** `SessionsQuery` gains `with: SessionsWith?` (`enum SessionsWith: String { case shared }`); build 14's tab always asks `.shared`; `DoorClient.sessionsTarget` appends `&with=…` through `queryValue` as an `if let` piece AFTER `machine`, so the target is exactly the build 13 target plus that piece. `PocketSessionsAsked` decodes `with` LENIENTLY absent (`decodeIfPresent`) and STRICTLY present (a word this build does not know refuses the answer), and `answers(_:)` compares it too, so an answer to another question is never drawn as this one | the reader takes the `if let` shape already | research 149 P10, P13 |
| D21 | **Asked again, never latched.** `SessionsTabModel.load` sends the word; when THAT read fails with a refusal (`DoorWords.consequence(of:reading: .list)` answers `.pairAgain` or `.backToList`, i.e. 404) it asks ONCE more, inside the same stored `Task`, with `with = nil`, and draws that answer (the `asked` echo then holds no `with`); a failure of the second read goes to today's `failed` path unchanged (so a door that no longer knows the phone still reaches Pairing, and a Mac older than 316.7 still reads `.olderMac`). No stored property, no `UserDefaults` key and no static remembers that the word was refused: the next load and the next pull ask with it again | a Mac updated while the app is open must show its joins at the next pull | research 149 P2, P5 |
| D22 | **`/v1/blocked?with=shared`, always.** `DoorClient.blockedTarget(_ with: SessionsWith?)`: `"/v1/blocked"`, plus `"?with=" + queryValue(rawValue)` when set; build 14 sends `.shared` from every blocked read (the Needs input tab and the list model in `TortieApp.swift`). No fallback: a 0.123.0 Mac answers it as `/v1/blocked`. The target never ends in a bare `?` | P3, P4 | research 149 P3, P4 |
| D23 | **The mark, decoded.** `enum SharedLevel: String, Codable { case read; case readWrite = "read-write" }`; `PocketSessionsRow`, `PocketSessionsGroup` and `PocketBlockedRow` (so the detail too) gain `shared: SharedLevel?`, decoded `decodeIfPresent` beside the fields they follow: absent is nil, a value that is not one of the two words refuses the whole answer (as `rename` reads), written back only when set | strict, so an unknown level never draws as this Mac's own row | the house rule for an offer (Phase 349) |
| D24 | **Drawn with the Mac's words.** A shared group's header and a shared Needs input row draw, after the From `MachineBadge`, one chip of the level's word: `Copy.sharedRead` = `read`, `Copy.sharedReadWrite` = `read and write` (`/// Mac:` `LEVEL_CHIP` in `src/renderer/sharing/sharing-copy.ts`), in a new `SharedChip` view in `Pieces.swift` styled as the badge with `Tokens` only. At Read the Terminal's one line (`Screen.swift`'s `shownLine`) says `Copy.sharedReadOnly(from)` = `Read only. <From> has not let this Mac write.` (`/// Mac:` `stripReadOnly`) in place of `Copy.screenCannotType`; at Read and write it says what it says today. Three words, each the Mac's byte for byte | P9 reads as temporary; just enough words | research 149 P8, P9; `LEVEL_CHIP`, `stripReadOnly` |
| D25 | **No End these on a shared row.** A row with `shared != nil` is never selectable: its selection control is not drawn under Select, `EndBatch`'s selection set never holds its id, and `BatchConfirm.of` filters it out before `targets` and `skipped` are computed, so it is never called "already ended" | P6 | research 149 P6 |
| D26 | **Nothing else is new on a shared row.** Its ⋯ and its Catch Me Up draw from the offers (End, Rename and Remove absent, D9), its Terminal opens from `screen`, its keys go out only while `typable`; no agent mark is added to any row (none has one, §15 Q3); no alert names it (the Mac sends none, and `Alerts.isSessionId` refuses `:`); the sample draws no shared row | research 149 P1, P7, P14 | the entry's defaults |
| D27 | **Build 14 and its own frozen set.** `CURRENT_PROJECT_VERSION = 14` (the six lines), `PHONE_BUILD = '14'` and its not-uploaded fixtures `15`, `SettingsTests`' `1.0.0 (14)`; `build/p316/vectors.mjs` gains the two requests build 14 sends that build 13 did not (`sessions-with-shared`, `blocked-with-shared`) and a shared row in its answers; then `node build/assert-door-only-adds.mjs --freeze build-14` (no `--replace`) writes `ios/TortieTests/Fixtures/frozen/build-14.{wire,vectors}.json`, and `FROZEN_SETS_FLOOR` is 5. No existing set is touched | obligation 5 | research 149 P11 |

### 3.5 What stays narrow, stated

The phone sees exactly what its Mac lists of a join, at the owner's level, never wider. A closed Sessions tab lists
nothing (Q1). The way back is not listed (Q2). No alert for a shared session. No End, Remove, Rename or Start on one. No
conversation (Catch Me Up says it runs on another machine). The Terminal on a shared session updates at most once a
second (Q4). No Machine filter choice for a join. Sharing or joining from the phone is not possible. Nothing on the
owner's side changes or is told.

---

## 4. The design, item by item

### 4.1 `src/main/sharing/sessions.ts` and `client.ts` (builder `main`)

- `joinSessionsForPhone(): Session[]` and `joinProjectsForPhone(): Project[]` (D5): factor the first loop of
  `sharedSessions()` into one private function both call, so `sharedSessions()`'s answer is byte for byte the same
  (its `firstSeen` and `lastGoodNames` pruning stays in `sharedSessions()` alone, which the core's merge calls).
- `joinTargetForPhone(sessionId): { client: ShareClientLike & Pick<ShareClient,'screenNow'>; ownerId; level: SharedLevel; from: string } | null` (D10).
- `ShareClient.screenNow(ownerId)` (D11), added to `ShareClientLike`'s pick only in a new type
  `PhoneShareClient`; the way back's client is never asked it.

### 4.2 `src/main/sharing/phone-shares.ts` (new, builder `main`)

`createPhoneShares({ facts, writes, now?, target? })` (§6.1): `facts` member by member as an `EveryFact` literal (as
`scopedPocketFacts` is written, so a member added to `PocketFacts` later does not compile without a decision): every
member the door's own but `sessions` (own + D5/D6), `projects` (own + D5), `activity` (D9/D12), `catchUp`, `lastTurn`,
`turns`, `handoff` (D9), `endOffer`, `removeConfirmOf`, `renameOffer` (D9), `replyOffer` (D12), `screen` (D11/D12/D13),
`scrollback` (D13), `refresh` (D12); `writes` member by member (D15, D16); `levelOf` (D8). The relay queue (D14) is one
map keyed by join id. `target` defaults to `joinTargetForPhone` (a test hands its own).

### 4.3 `src/main/pocket/device-routes.ts` and `ipc.ts` (builder `main`)

`DeviceRoutesDeps.phoneShared?: { facts: PocketFacts; levelOf(sessionId: string): SharedLevel | null }`; one
`shared = createPocketRoutes(phoneShared.facts)` made once beside `phone`; `routesOf` unchanged for held devices; D3's
word reader as one function `sharedWordOf(query): 'absent' | 'asked' | 'refused'`, with `blocked(query, phoneId)`
and the D8 marking as one function. `ipc.ts`: `PocketHostDeps.phone?`, D17's two places, the `blocked` arm. The header
comments of both files gain a "## A phone that asks for the joins (Phase 381)" section.

### 4.4 `capabilities.ts` (builder `main`)

`const phoneShares = createPhoneShares({ facts, writes: pocketWrites });` right after `facts`, and
`new PocketHost({ …, phone: phoneShares, … })`. `alertRoutes`, `startWaybackDoors`, `createPocketStart` and the
`facts`/`writes` members of `PocketHost` are unchanged (JS10 reads it).

### 4.5 The phone (builder `ios`)

D20 to D27 in `Door/Contract.swift`, `Door/DoorClient.swift`, `Screens/SessionsChoices.swift`,
`Screens/SessionsScreen.swift`, `Screens/ListScreen.swift`, `Screens/EndBatch.swift`, `Screens/Screen.swift`,
`Screens/Pieces.swift`, `Screens/SessionScreen.swift` (the chip in the header beside its badge), `Screens/DoorWords.swift`
(the protocol's `blocked`), `App/TortieApp.swift`, `Style/Copy.swift`, `Screens/Identifiers.swift`
(`shared-chip`), `Sample/**` (the sample answers the word as a Mac with no join: echoes `with`, no shared row;
`sample.json` regenerated by `build/p3333/sample.mjs`), the project file, the tests and the UI test's steps (§10.2).

---

## 5. Words

| Where | Word | Owner (`/// Mac:`) |
| --- | --- | --- |
| A shared group's header and a shared Needs input row, after the From badge | `read` / `read and write` | `LEVEL_CHIP` (`src/renderer/sharing/sharing-copy.ts`) |
| The Terminal's line at Read | `Read only. <From> has not let this Mac write.` | `stripReadOnly` (same file) |
| Catch Me Up on a shared row | `This session runs on another machine. Its record is there` | `OUTCOME_REMOTE`, already drawn by build 13 for a session on another machine |

No other new word on either side. No word names a share, a link or a level beyond these.

---

## 6. The seams (exact text; written FIRST by the builder named, read by the others)

### 6.1 Main (builder `main` writes these first; `probe`'s recorder and `gates`' rules build against them)

```ts
// src/shared/ipc/pocket.ts — appended, nothing above moves
/** Phase 381 (build/p381/SPEC.md D1): the one word a phone asks for the joins with. */
export const POCKET_SESSIONS_WITH = ['shared'] as const;
export type PocketSessionsWith = (typeof POCKET_SESSIONS_WITH)[number];
// PocketSessionsAsked gains, LAST and optional:   with?: PocketSessionsWith;
// PocketSessionsRow, PocketSessionsGroup and PocketBlockedRow gain, LAST and optional:
//   shared?: 'read' | 'read-write';   (SharedLevel's two words, spelled here: src/shared/ipc may import src/shared/shared-projects)

// src/main/sharing/phone-shares.ts
export const PHONE_SHARE_SCREEN_EVERY_MS = 1_000;
export const PHONE_SHARE_HOLD_MS = 10_000;
export const PHONE_SHARE_READ_MS = 10_000;
export const PHONE_SHARE_WRITE_MS = 12_000;
export const PHONE_SHARE_GAP_MS = 250;
export interface PhoneShareTarget { client: PhoneShareClient; ownerId: string; level: SharedLevel; from: string }
export interface PhoneShares {
  readonly facts: PocketFacts;
  readonly writes: PocketWrites;
  levelOf(sessionId: string): SharedLevel | null;
}
export function createPhoneShares(deps: {
  facts: PocketFacts;            // the door's own (withoutSharedFacts's)
  writes: PocketWrites;          // the door's own
  now?(): number;
  target?(sessionId: string): PhoneShareTarget | null;   // default joinTargetForPhone
}): PhoneShares;

// src/main/sharing/sessions.ts — appended
export function joinSessionsForPhone(): Session[];
export function joinProjectsForPhone(): Project[];
export function joinTargetForPhone(sessionId: string): PhoneShareTarget | null;

// src/main/sharing/client.ts — appended to ShareClient
screenNow(ownerId: string): Promise<PocketScreenAnswer | null>;
export type PhoneShareClient = Pick<ShareClient, 'session' | 'screenNow' | 'scrollback' | 'keys' | 'paste' | 'say' | 'choose'>;

// src/main/pocket/device-routes.ts
export interface DeviceRoutesDeps { …; readonly phoneShared?: Pick<PhoneShares, 'facts' | 'levelOf'> }
// createDeviceRoutes(...).blocked(query: URLSearchParams, phoneId?: string)   (was blocked(phoneId?))

// src/main/pocket/ipc.ts
// PocketHostDeps gains:  readonly phone?: PhoneShares;
```

### 6.2 The phone (builder `ios` writes these first; `gates` and `probe` read them)

```swift
// Screens/SessionsChoices.swift
enum SessionsWith: String, CaseIterable, Sendable, Codable { case shared }
// SessionsQuery gains   var with: SessionsWith?   (LAST); `standard` sets it to .shared
// Door/Contract.swift
enum SharedLevel: String, Sendable, Codable { case read; case readWrite = "read-write" }
// PocketSessionsAsked: let with: SessionsWith?      PocketSessionsRow/Group, PocketBlockedRow: let shared: SharedLevel?
// Door/DoorClient.swift
static func blockedTarget(_ with: SessionsWith?) -> String
// Style/Copy.swift
static let sharedRead = "read"                 /// Mac: LEVEL_CHIP read
static let sharedReadWrite = "read and write"  /// Mac: LEVEL_CHIP read-write
static func sharedReadOnly(_ from: String) -> String   /// Mac: stripReadOnly
// Screens/Identifiers.swift:  static let sharedChip = "shared-chip"
// UI test steps (P316DriveUITests): shared-list, shared-open, shared-menu, shared-select, shared-read-line, shared-keys
```

---

## 7. What moves on purpose

- **Every answer to the word**: new. Every answer without it: the parent's (J0).
- **A write on a `share:` id**: every verb answers the unknown id's bytes (D16), not each verb's own refusal (§2.2
  MOVES); `end`, `remove` and `rename` always, the four others when D10 does not resolve.
- **A by-id read on a listed shared id**: answered (relayed) where the parent answered 404.
- **The read switch's `blocked` arm** passes `query` (`gate:onlyadd` R5's cut-out arrow still names only its
  parameters and `routes`; `ablation:p33311` re-anchors any arm on that line, named).
- **`createDeviceRoutes`' `blocked` signature** and its header; `conformance:pocket` DS6 (the reads per device) re-read
  over it, named.
- **Phone**: build 14, its frozen set, `FROZEN_SETS_FLOOR` 5, `PHONE_BUILD` 14, aa4's order (six names), `ablation:p316`'s
  three pbxproj arms to 14 and its aa arms over the new target, `sample.json`.
- **Nothing else**: no route, no route pin (`R4`), no hash line, no ledger row, no channel, no contract line, no menu,
  no frozen set but the new one.

---

## 8. The gates

### 8.1 Vitest rows. Every title BEGINS with its row id; each is red under its own ablation in `ablation:p313`'s new arms or the builder's own proof, named in its report

**`src/main/sharing/__tests__/p381-phone-shares.test.ts`** (builder `main`; the research harness's preamble: the
shipping owner door on loopback behind a delaying PROXY v2 forwarder, the shipping `sessions.ts` and `client.ts`
joined through the shipping slot):

| Row | Holds | Red without it |
| --- | --- | --- |
| J1 | A Sessions join at Read: the word lists P1's rows under `p1` with machine `mac` and `shared: 'read'`, End none, no rename; `/v1/blocked?with=shared` holds the waiting one with no question | rows not added / not marked |
| J2 | Without the word every answer equals the parent composition's (the 27 shapes and blocked, `at` zeroed) | the shared object answering a plain request |
| J3 | The way back's rows are never listed and a way-back id's read is 404 and every write the unknown id's bytes, with 0 calls on the way-back client | rows from `sharedSessions()` / resolver through `sharedTargetOf` |
| J4 | A made-up owner id under a real join's hex: 404 and the unknown id, 0 requests at the owner | the resolver not requiring the current list |
| J5 | A held device (a scoped row) asking with the word: sessions 404, blocked its scoped list, a shared id 404, a write the unknown id; 0 relays | the word reaching a held device |
| J6 | At Read: screen `typable`, `paste`, `pages` false; the page's reply empty; 20 keys, a paste, a say, a choose send 0 requests and answer `stopped` "… did not take it." | the narrowing dropped |
| J7 | At Read and write: keys, paste, say, choose each reach the owner's verb once; a replay of the write id answers byte for byte with no second send; the page offers `1`, `2` and `canSay` from the owner's choices | a retry / the choices not carried |
| J8 | End, Remove, Rename on a listed shared id answer the unknown id's bytes; 0 owner requests | a relayed End |
| J9 | **THE WINDOW** (research 149 A1's measure): two window panes held on sessions A and C, the phone's relayed Terminal polling B: 20 changes of A and C, each reaching its window poll within today's latency plus 250 ms at worst (today measured in the same test with the phone off); no window held poll ever waits on a relay; `polls` never above 2 | a relayed held poll |
| J10 | The screen relay holds the phone's poll: an unchanged owner answers `unchanged` at 10 s (± one read), a change within 1 s of the owner's move; reads of one session at least 1,000 ms apart; `closing()` answers at once | the hold missing / hot loop |
| J11 | Bounds: an owner that never answers: screen and page answer by 10 s, a write `failed` "… may not have been done." by 12 s; all under 15 s; the write sent once | no bound |
| J12 | The cap: a phone asking 50 reads at once on one join sends at most 4 a second, one in flight | no queue |
| J13 | A row whose shared id passes 128 (an owner id of 128) is not listed; a UUID owner id's is (59) | the grammar check dropped |
| J14 | A join that goes away (R8 of research 149): door off, owner Remove, Leave, a tab closed; each as D18 | — (behaviour pinned) |
| J15 | An Orchestrator join's rows (driven through the shipping `sessions.ts` with an Orchestrator record and a client stand-in that answers its list): listed under the join's name with From, marked, relayed as a Sessions join's | the Orchestrator project row missing |
| J16 | `sharedSessions()`'s answer byte for byte as before the factoring (the core's merge) | the factoring moved the window's list |

**`src/main/pocket/__tests__/p381-door.test.ts`** (builder `main`; the p378 door harness): D1 the word through the
shipping `createPocketHandler` and read switch; D2 `/v1/blocked?with=shared&with=shared`, `?with=`, `?with=all`,
`?WITH=shared` all the plain list and `/v1/sessions…&with=`, `&with=all`, `&with=Shared`, `&with=shared&with=shared`
all 404; D3 a held device's answers byte for byte as at the parent with and without the word in its query (404 for
sessions with it); D4 `PocketHost` hands `deps.phone` to the phone arm only (a scoped device's write reaches
`deps.writes`); D5 the alerts' rows and the way back's facts hold no shared row with a join present.

**`ios/TortieTests/SharedRowsTests.swift`** (builder `ios`): S1 `sessionsTarget` with and without `with` (build 13's
bytes when nil); S2 `blockedTarget(nil)` is `/v1/blocked`, `(.shared)` `/v1/blocked?with=shared`; S3 the retry: a door
answering 404 to the word and 200 without draws the list (not `.olderMac`), and the next load asks with the word again;
S4 a door answering 404 both ways draws today's `.olderMac`/Pairing path; S5 `shared` decoded strictly (absent nil,
`"read-write"`, `"owner"` refuses); S6 `asked.with` compared; S7 `BatchConfirm.of` never holds a shared row and never
says "already ended" for it; S8 the chip's word and the read-only line, by level; S9 the sample answers the word with no
shared row. `DoorVectorTests` reads the two new vector requests.

### 8.2 `conformance:pocket` new rules (builder `gates`)

Each read with the TypeScript parser, comments blanked, asked again over an in-memory copy with its rule broken (red on
its own id beside an unedited control).

| Rule | Holds |
| --- | --- |
| JS1 | The word is read in `device-routes.ts` alone, by equality with `POCKET_SESSIONS_WITH`'s member; `routes.ts`'s `SESSIONS_QUERY_NAMES` is still the five, `readSessionsQuery` names no `with` |
| JS2 | `createDeviceRoutes` makes `phone` and `shared` once each; a phone request without the word reaches `phone` with the parent's arguments; `routesOf`'s scoped arm returns before any `phoneShared` is named |
| JS3 | `asked.with` and `shared` are added only on the word path, as last keys, and never as `null` |
| JS4 | Nothing under `src/main/pocket/` or `phone-shares.ts` names `sharedSessions(` or `sharedTargetOf(`; `joinSessionsForPhone`, `joinProjectsForPhone` and `joinTargetForPhone` are called only by `phone-shares.ts` |
| JS5 | Every client call in `phone-shares.ts` is preceded, as its previous statement and with no `await` between, by a fresh resolver ask (`target(`) and, for a write, `still()` |
| JS6 | `phone-shares.ts` calls `screenNow(` and never a client's `screen(`; `ShareClient.screenNow` names none of `heldPolls`, `polls`, `pollQueue`, `holdQueue`, `unheldAt`, `changedAt` |
| JS7 | The five `PHONE_SHARE_*` constants declared once, the three bounds each below the imported `ANSWER_TIMEOUT_MS` (DRIVEN: read as numbers) |
| JS8 | At Read: `typable`, `paste`, `pages` set false and no client write is called (one conditional before the call, on the target's `level`) |
| JS9 | `end`, `remove`, `rename` in the phone's writes hand `POCKET_NO_SESSION` for every `share:` id; an unresolved id the same for every verb |
| JS10 | `capabilities.ts` hands `createPhoneShares`' answer to `PocketHost` alone; `createPocketRoutes(facts)` for the alerts, `startWaybackDoors`, `createPocketStart` and `PocketHost`'s `facts`/`writes` name the parent's objects |
| JS11 | `ipc.ts` names `deps.phone` only inside the `scope === undefined` arm of `writeDevice` and in `createDeviceRoutes`' `phoneShared` |
| JS12 | A shared row is listed only after the writes' id grammar check (one function imported from `writes.ts` or declared once) |
| JS13 | No log call in `phone-shares.ts` names `name`, `screen`, `text`, `keys`, `sentence`, `question` or `page` |

Moved, each named: DS6 (the reads per device, `blocked`'s signature), any rule reading `ipc.ts`'s `blocked` arm (R5 of
`gate:onlyadd`; `conformance:pocket`'s own reading of the switch if it holds one). R4's route pin, B1's channel count,
the O2 rules on `routes.ts` and X1 to X12 do not move.

### 8.3 `ablation:p313` (builder `gates`)

At least one arm per JS rule and per vitest row of §8.1 that the same edit reddens, each red on the rule that owns it
alone, controls green: JS1a the word read in `routes.ts`; JS2a the word answered by `phone`; JS2b a held device reaching
`shared`; JS3a `with: null` on a plain answer; JS4a `sharedSessions()` as the rows; JS4b `sharedTargetOf` as the
resolver; JS5a an `await` between the resolver and the call; JS6a `screen(` relayed; JS6b `screenNow` taking a slot;
JS7a a bound of 16,000; JS8a `typable` passed at Read; JS8b a write sent at Read; JS9a `end` relayed; JS10a the alerts
over the phone's facts; JS10b the way back over the phone's writes; JS11a `deps.phone` for a scoped device; JS12a the
check dropped; JS13a a log naming `text`. Re-anchored: every arm whose `from` sits on a line §4 rewrites
(`device-routes.ts`, `ipc.ts`'s `blocked` arm). The arm count before and after is in the report (958 before).

### 8.4 `conformance:pocket:hostile` (builder `gates`)

A phone of the client's own (its own TLS, PROXY and signature) against the shipping door with a `phoneShared` over a
recording relay target:

| Arm | Drive | Must read |
| --- | --- | --- |
| JH1 | Every frozen request of the four sets with a join present | the parent's bytes (J0's SAME bucket's statuses and bodies) |
| JH2 | The word: honest, cased, doubled, empty, another value, on both routes | §8.1 D1, D2 |
| JH3 | A held device (scope) with the word | 404 on sessions, its own list on blocked, 0 relays |
| JH4 | A way-back id and a made-up id, every route | 404 / the unknown id's bytes, 0 relays |
| JH5 | A listed shared id at Read: 20 keys, a paste | `stopped`, 0 relays |
| JH6 | At Read and write: each write once, a replay, a removed phone mid-write | one relay each; the ledger's bytes; `unpaired` |
| JH7 | End, Remove, Rename on a listed shared id | the unknown id's bytes |
| JH8 | A relay target that never answers | the screen by 10 s, a write by 12 s, never a door 404 |
| JH9 | `/v1/blocked?` (a bare `?`) and `/v1/blocked?with=shared` | the parent's 404 for the first; the shared list for the second |

### 8.5 `conformance:ios` (builder `gates`), the new rule (bf), and what moves

(bf) THE JOINS ON THE PHONE: bf1 `SessionsWith` holds exactly `shared`; `sessionsTarget` appends `with` as the sixth
`if let` piece through `queryValue` (aa4's `SESSIONS_QUERY_ORDER` gains `with`); bf2 `blockedTarget` is the one
`/v1/blocked` spelling, its query only `?with=` behind an `if let`, never a static target with a query; bf3 the retry:
inside `load`'s one stored `Task`, at most one second read, only after the first threw a refusal, and no stored
property, static, `@AppStorage` or `UserDefaults` key in `Screens/Sessions*.swift` names `with` or `shared`; bf4
`SharedLevel` exactly two words, `shared` decoded by `decodeIfPresent(SharedLevel.self, …)` with no `try?`; bf5 no row
with `shared != nil` reaches `EndBatch`'s selection (`ListScreen`'s select control and `BatchConfirm.of` read it); bf6
the three words in `Copy.swift` with their `/// Mac:` owners and `SharedChip` drawn with `Tokens` alone; bf7
`Alerts.isSessionId` unchanged. (s) the build is 14 (`PHONE_BUILD`), its not-uploaded fixtures 15. `OWNER_CHECK_ABSENT`
and `SCREEN_FILES` lists as they are. `ablation:p316` (builder `gates`): one plant per bf clause, each red on it; the
three `CURRENT_PROJECT_VERSION = 13;` arms (`:1510`, `:1860`, `:3735`) moved to 14; the aa arms over the new
`sessionsTarget` re-anchored, named.

### 8.6 `conformance:phonecopy` (builder `gates`)

`build/p311/copy-drift.mjs` reads `sharedRead`, `sharedReadWrite` and the template `sharedReadOnly` against
`LEVEL_CHIP` and `stripReadOnly`, the template's two literal halves byte for byte around one interpolation (a new
clause if the checker holds no template today, with its own mutation: a letter dropped in either half must read red);
the owned-rule floor and the Mac-word floor raised by three. No mock moves.

### 8.7 `gate:onlyadd` (builders `gates` and `ios`)

`build/p33311/swift-wire.mjs` (builder `gates`) learns D22's one shape (a builder whose static path holds no query and
whose one piece begins `?` behind an `if let`), with a fixture and an ablation; `FROZEN_SETS_FLOOR` 4 → 5 (builder
`gates`, the one line). The `ios` builder runs `node build/assert-door-only-adds.mjs --freeze build-14` once its code is
in (no `--replace`) and commits the two files; the four existing sets and their seals do not move; R2 and R5 drive
every frozen request through HEAD's read switch green.

### 8.8 Path-triggered, run by the integrator

`conformance:pocket`, `conformance:pocket:hostile` (`src/main/pocket/**`, `src/main/sharing/**`); `gate:onlyadd`,
`conformance:ios`, `gate:sharedfolder`, `gate:urlscheme`, `gate:contract`, `gate:checks`, `gate:electron` (inside the
build); `conformance:phonecopy`; `conformance:stoppedlist` (`capabilities.ts` and the files naming `getGmuxCore`, if
touched); `ablation:p313`, `ablation:p316`, `ablation:p33311`; `test:ios` (verifiers, under the lock).

---

## 9. The menus

None move on the Mac. On the phone: a shared row's ⋯ and its long-press menu hold no Rename, End or Remove because
the Mac offers none (build 13 already draws from the offers); End these does not offer a shared row (D25).

---

## 10. The app runs

### 10.1 `probe:p378` extended (builder `probe`): a node phone paired to the JOINING Mac

`build/p378/probe-p378.mjs` keeps every arm and parent it has. New: the JOINER's door is turned on and published
through its own Tailscale stand-in (its own wrapper, preflight and sampler, public 10000 on its own forwarder; the
owner's stays as it is) and `build/p316/node-phone.mjs` (unedited) pairs with it; the parent 0.123.0
(`P381_PARENT_CHECKOUT`, `wt-p381-parent`, or exit 2 when a J arm is asked) is driven first as the JOINER with the same
owner. The world adds, in P1 on the owner, one session of every launchable agent and a shell (380's and 380.1's stand-ins
as they already run), shared at Read; a second share of P2 made with Mode Orchestrator if the probe's owner can set it
up as `probe:p379` does (its hub served by the probe's own `git http-backend`, written here, never imported); when it
cannot, arm JO reads `notDriven` with its reason and J15 is its proof.

| Arm | What it does | Graded on |
| --- | --- | --- |
| JP | The parent as the joiner: the phone's sessions (every Show), blocked, the word on both | no shared row; `with` 404 on sessions; recorded |
| J0 | `build/p381/joiner-phone-at.mts` at HEAD, by the probe's own node | its `same` equal to the fixture's (§2.2) |
| JL | HEAD as the joiner: the phone asks with the word | every joined row under `p1` with the owner's From and `shared: 'read'`, one per agent and the shell; the phone's list of the joiner's own sessions equal to JP's but the clock fields |
| JR | The phone opens each joined row's Terminal | every drawn row of the phone's screen answer equal to the owner's own `capture-pane -p` of that pane; `typable` false; 20 keys sent: 0 requests at the owner's forwarder |
| JW | The owner raises the joiner (Settings' confirmation); the phone's keys, paste, say (Claude Code, Codex), choose (Claude Code's committed question) | each in the right stand-in's own log once and in no other; the shell takes keys and paste and is offered no reply |
| JE | End, Remove, Rename from the phone on a joined row | the unknown id's bytes; nothing in any log; the owner's sessions as they were |
| JN | The joiner's window open on two joined sessions while the phone's Terminal reads a third | the window's two panes take each change of their sessions within today's time plus 250 ms (the parent's run of the same panes is the reference) |
| JO | The Orchestrator join's other-Mac rows on the phone | listed and opened as JL and JR, or `notDriven` |
| J13 | A phone speaking build 13's wire (the node phone with no word) to HEAD's joiner | the parent's bytes on every read (JP's) |
| JX | The owner's door turned off, then the joiner's tab closed, then Leave | D18, each read through the phone |
| RUN | Hygiene | every stand-in pid ended; the sockets gone; his histories unmoved; his census unchanged |

`node build/p378/probe-p378.mjs --grader-self-test` grows the J graders' fixtures and starts nothing; `P378_ARMS` picks
them; their profiles are `joinerphone-profile` beside the others (no prefix of another); the joiner's door socket name
`gmux-p378p…` named as its launch's `tmuxSocket`. Budget: about 10 minutes more than today's 203 s; measured and
written to CLAUDE.md's row.

### 10.2 `probe:p316` extended (builders `probe` and `ios`): the Simulator draws a shared row

`build/p316/hostile-door.mjs` gains the arm `shared-honest` (a list with one shared group at Read, one at Read and write,
a shared waiting row in blocked, their pages and screens: `typable` false and true; it records every keys body) and
`shared-older` (refuses the word with 404 until the probe says, over the door's stdin, that the Mac updated).
`P316_ARMS=shared` (in the default list, the 18.3 floor with it) drives through `P316DriveUITests`' new steps (the `ios`
builder writes them, §6.2):

| Arm | Drive | Must read |
| --- | --- | --- |
| SR1 | Sessions | the shared group under its From badge with the chip `read`; the other with `read and write` |
| SR2 | Open the Read row | its Terminal; the line `Read only. <From> has not let this Mac write.`; a tap raises no keyboard |
| SR3 | Its ⋯ and a long press | Catch Me Up alone; no Rename, End or Remove |
| SR4 | Open the Read and write row, type `ab` | one keys body at the hostile door with `ab` |
| SR5 | Select (End these) | the shared rows not selectable; the confirmation never names them |
| SR6 | Needs input | the shared waiting row with its chip |
| SR7 | `shared-older`, then the door told it updated, then a pull | the list drawn by the retry (never the older-Mac face), then the shared group after the pull with no relaunch |
| SRP | Build 13 (`P381_PARENT_IOS`, `wt-p381-parent`'s `ios/` built under the verifier's scratch) over `shared-honest` | it sends no word and draws no chip; its list is the door's plain answer |

`test:ios` (builder `probe`, `build/p316/test-ios.mjs`): `P381_SUITES` = `SharedRowsTests`, `DoorVectorTests`,
`SessionsTests`, `DoorFrozenTests`, required in xcodebuild's suite lines.

---

## 11. The proof (Tier 3): three lenses

- **Lens A, the parent re-derived.** J0 at both trees by the integrator's command (§12.3) and by the verifier; then a
  SECOND recorder written by the verifier itself (its own composition of the joining door from `capabilities.ts` as
  read, its own request list built from the frozen vectors and the phone's Swift, not from J0's script) at both builds,
  every answer without the word byte-equal. `gate:onlyadd` green with the new set; a build 13 Simulator (SRP) over the
  shared door. Independent: a recorder the builders did not write, and the parent measured.
- **Lens B, the attack.** A hostile phone of the verifier's own against the shipping joining door: research 149's
  refusals (the way back, a made-up id, a held device with the word, a share id past 128, the word's spellings, a bare
  `?`), a relay target that stalls, a Read write, a replay, a Remove mid-relay; and research 149 A1's window measure
  RUN LIVE over the shipping client and owner door: window pane change latency with the phone's Terminal open at
  HEAD equal to the phone-off reference within 250 ms on 20 changes, and the parent's prototype's 4-of-9 shape shown red
  when `screenNow` is replaced by `screen` (the verifier's own ablation). Independent: hostile fixtures and an ablation
  the builders did not write.
- **Lens C, real data and the matrix.** `probe:p378` (§10.1) at HEAD and the parent: every agent and the shell, Read
  and Read and write, the Orchestrator join (or its stated `notDriven`), the window under the phone; `probe:p316` SR1 to
  SR7 on iOS 26.3 and 18.3 and SRP; `test:ios`. Each row of the matrix names its numbers.

Each lens says what it did that no builder did. A lens that returns nothing is needs_work.

---

## 12. Builders, disjoint files, and the integrator

### 12.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `main` | `src/shared/ipc/pocket.ts` (§6.1's appended lines, FIRST), `src/main/sharing/{phone-shares.ts (new), sessions.ts, client.ts}`, `src/main/pocket/{device-routes.ts, ipc.ts}`, `src/main/capabilities.ts`; new `src/main/sharing/__tests__/p381-phone-shares.test.ts` and `src/main/pocket/__tests__/p381-door.test.ts`; existing vitest files whose deps move (`blocked(query, …)`: `p377-*`, `p378-door`, `p33312-*`, `device-routes`-reading tests; deps only, each named) |
| `ios` | everything under `ios/**` (§4.5, §6.2 FIRST; `project.pbxproj`; `ios/TortieTests/**` including `SharedRowsTests.swift`, `SettingsTests.swift`, `DoorVectorTests`; `ios/TortieUITests/P316DriveUITests.swift`'s shared steps; `ios/Tortie/Sample/**`; `ios/TortieTests/Fixtures/frozen/build-14.{wire,vectors}.json` by `--freeze`), `build/p316/vectors.mjs`, `build/p3333/sample.mjs` (if its query spelling moves; else `sample.json` regenerated alone) |
| `gates` | `build/conformance-pocket.mjs`, `build/ablation-p313.mjs`, `build/p313/hostile-client.mts`, `build/conformance-ios.mjs`, `build/p316/ablation-ios.mjs`, `build/p311/copy-drift.mjs`, `build/p33311/{swift-wire.mjs, ablation.mjs}` (the reader's one shape and any re-anchor), `build/assert-door-only-adds.mjs` (`FROZEN_SETS_FLOOR` only) |
| `probe` | `build/p381/{joiner-phone-at.mts, fixtures/parent-joiner-phone.json}` (FIRST: the spec step's script with its header and the byte copy, sha256 `293601e6…91e3`), `build/p378/**`, `build/p316/**` but `vectors.mjs` and `ablation-ios.mjs` (`probe-p316.mjs`, `hostile-door.mjs`, `test-ios.mjs`), their `package.json` lines only if a script line must move, `build/verification-checks.mjs` (classify `build/p381/joiner-phone-at.mts` if `gate:checks` asks), `CLAUDE.md` (the rows of `probe:p378`, `probe:p316`, `test:ios`, `conformance:pocket`, `conformance:pocket:hostile`, `conformance:ios`, `conformance:phonecopy`, `gate:onlyadd`: one "Since Phase 381" sentence each) |
| integrator | `CHANGELOG.md` (§13), `docs/audits/contract-baseline.txt` (only if `gate:contract` reads a move, every line named), this SPEC's §As built, and the seams of §6 if two builders read them differently |

No file is in two lists. The seams are §6: `main` writes §6.1 first and the others build against its text; `ios` writes
§6.2 first and `gates` and `probe` read it; `probe` commits J0's script and fixture first and `main` runs it at its tree
before and after its change.

### 12.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §1, §3, your part of §4, §5, §6 and your rows of §8; run your
tests and the gates §8.8 your files trigger under sb.sh; report every file, decision (entry, research 149, spec or new),
command with exit code, load and history stats. `main` runs J0 (`build/p381/joiner-phone-at.mts`) at its tree before and
after its change and proves J9 red when `screenNow` is replaced by `screen`. `ios` runs its suites on one Simulator from
`withSimulator` under the phone lock (Debug, ad hoc, as `test:ios` builds; never an archive) and freezes `build-14` last.
`gates` proves every new arm red and every control green and states the arm counts. `probe` proves its self-tests red on
each clause and may run its own app runs once each, under the lock, and says they are not the verifier's.

### 12.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /System/Volumes/Data`; `uptime`; `memory_pressure | grep percentage`; the two history stats.
2. `… sb.sh <wt-p381> "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing"`
4. `… sb.sh … "npm run conformance:pocket"`; then `"npm run conformance:pocket:hostile"`; then `"npm run conformance:phonecopy"`
5. J0: `… sb.sh <tree> "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <wt-p381>/build/p381/joiner-phone-at.mts \$PWD <out>"` at HEAD and at `wt-p381-parent`; each `same` deep-equal to the fixture's; `build/p378/phone-at.mts` and `build/p377/answers-at.mts` against their fixtures as 378 ran them
6. `… sb.sh … "npm run build"` (`gate:onlyadd`, `conformance:ios`, `gate:contract`, `gate:checks`, `gate:electron`, `gate:urlscheme`, `gate:sharedfolder` inside); `git diff docs/audits/contract-baseline.txt` empty, or every line named
7. `… sb.sh … "npm test"` (the four `/bin/ps` native tests outside it, named)
8. `… sb.sh … "npm run ablation:p33311"`; `"npm run ablation:p313"` in shards as 380 ran it; `"npm run ablation:p316"` (time and load)
9. `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders`, `--preflight`; `node build/p316/probe-p316.mjs`'s self-test (sb.sh)
10. Under the lock, OUTSIDE the sandbox: `P378_PARENT_CHECKOUT=… P380_PARENT_CHECKOUT=… P381_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p381-parent P378_ARMS=JP,J0,JL,JR,JW,JE,JN,JO,J13,JX,RUN npm run probe:p378`
11. Under the phone lock: `npm run test:ios`; then `P316_ARMS=shared P381_PARENT_IOS=<scratch build of wt-p381-parent's ios/> npm run probe:p316`
12. `git -C /private/var/tmp/tortie-wt/wt-p381 diff --stat 7134f358`; the Electron count with CLAUDE.md's command; `xcrun simctl list devices | grep -c p316-`; the histories; `df -h`

---

## 13. The CHANGELOG item (under `## Unreleased`, Added)

- Your phone shows the projects your Mac joined: their sessions are listed under the Mac that shares them, and you can open, read and, where that Mac lets yours write, type into them; it needs the new phone build, and a project shows while its tab is open on your Mac.

---

## 14. What is NOT in this phase

- Sharing from the phone, or joining from the phone.
- Alerts for shared sessions.
- End, Remove, Rename or Start on a shared session from the phone, and Restart or Restore.
- Any change to what an owner's door allows a joining Mac: no route, no scope, no level, no hash line on the owner's
  side; the owner's door is read exactly as the window reads it.
- A shared session's conversation on the phone (Catch Me Up says it is on another machine).
- The way back's sessions on his phone (Q2), a closed tab's join (Q1), a Machine filter for a join.
- No new route, frozen route, route pin, channel, contract line, menu item on the Mac, smoke mode or env name; no
  change to `src/main/pocket/routes.ts`, `writes.ts`, `server.ts`, `src/main/screen/**`, `src/main/reply/**`, the
  renderer, or any existing frozen set.
- No release, tag, version bump, archive or upload: the main session archives build 14 and he uploads it.

## 15. Questions for him (the build proceeds on the defaults)

1. **Q1.** A project you joined shows on your phone while its tab is open on your Mac; close the tab and it goes from
   the phone too (closing it stops your Mac asking the other Mac). Default: yes.
2. **Q2.** On your own Mac, the sessions a second Mac's Orchestrator runs for you (the way back) are not shown on your
   phone in this phase. Default: yes.
3. **Q3.** No agent icon is added to phone rows (no row has one today); the agent's name shows where it already does.
   Default: yes.
4. **Q4.** On a shared session the phone's terminal updates at most once a second, so your Mac's own panes never wait
   behind it. Default: yes.
5. **Q5.** Showing joined projects on the phone needs no new Allow on your Mac: the phone sees only what your Mac
   already shows. Default: yes.
6. **Q6.** An Orchestrator join's sessions show on the phone under the project's name and the other Mac's name, not
   under your clone's folder as on the Mac. Default: yes.

## §As built

Written by the integrator on 2026-12-07 in `wt-p381` over the four builders' work (`main`, `ios`, `gates`, `probe`; none
died). His histories read `743164 1796668116` and `23166 1790702242` before and after every run of the integrator's;
they never moved. Load averages are the 1-minute figure.

**Menus.** None moved on the Mac. On the phone a shared row's ⋯ holds Catch Me Up alone and its long press offers
nothing (SR3 on 26.3 and 18.3); End these never selects a shared row (SR5).

**Contract.** Did not move: `contract-inventory: OK, the inventory matches docs/audits/contract-baseline.txt byte for
byte` inside the build; the baseline is untouched.

### Seams the integrator reconciled

1. **`gate:onlyadd` R2 reads the word** (`build/assert-door-only-adds.mjs`): §8.7 assumed R2 would pass unchanged, but R2
   handed every frozen `/v1/sessions` query to `readSessionsQuery`, which refuses `with` by design (D2), so
   `--freeze build-14` wrote nothing. The `gates` builder taught R2 to read `with` through the shipping `sharedWordOf`
   first, as `createDeviceRoutes` reads a phone's query; kept. Beyond the spec's one-line `FROZEN_SETS_FLOOR` grant to
   that file, named here.
2. **`build-14` frozen by the integrator**, the `ios` builder's last step, once R2 held: `node
   build/assert-door-only-adds.mjs --freeze build-14` (no `--replace`), exit 0: `froze build-14: phone build 14, Mac
   0.123.0, 15 routes, 42 types, 613 arms, 15 unarmed (1051 ms)`, load 119. No existing set moved.
3. **JH1 replayed the word.** With `build-14` frozen, JH1 ("every frozen request of every set, alike with and without
   a join") replayed build 14's two word-carrying requests and read `DIFFER 2: GET /v1/blocked?with=shared … LEAKED 2`,
   which is D3 doing its job. JH1 now leaves out a frozen request whose target holds `with` (those are JH2's and
   JH9's); the hostile client then PASSED (below). `build/p313/hostile-client.mts`, two lines and a comment.
4. **`probe:p378`'s J graders, after their first live run** (the `probe` builder had run none: HEAD was not built).
   J13 and JL failed on the 0.123.0 joining Mac's OWN shell reading `working` at the parent (read 3 s after its start)
   and `idle` at HEAD (22 s later): the world's moment, not a build's answer. Both builds now read once that row reads
   idle through the phone (`jOwnSettled`, 30 s bound). JNW failed on "the phone's Terminal was read through the relay
   throughout" asking 5 or more answers, where D11 holds every unchanged poll 10 s: the drive read 3 answers in about
   20 s, which is D11 exactly. The clause now asks at least one answer per hold over the drive's measured `ms`
   (`PHONE_HOLD_MS` 10,000 plus 1 s) and at least 2, nothing but 200; the fixture's honest JNW reading is
   `{ reads200: 3, other: 0, ms: 25000 }` and two broken readings were added (one answer; no `ms`), regenerated from the
   `probe` builder's generator (which first reproduced the committed file byte for byte) with those three edits.
5. **The window arm is `JNW`**, because `JN` is Phase 378's Join arm in this probe. §10.1's `JN` and §12.3's
   `P378_ARMS=…JN…` mean `JNW`.
6. **`build/assert-hermetic-checks.mjs`' measured rows**: the hostile client now prints 49,040 bytes with 436 arms
   (was 48,629, 427) and `conformance-ios.mjs --json` 39,502 (was 38,488), both measured green by the integrator;
   both rows moved, each keeping its earlier figure.
7. **CLAUDE.md**: the `probe:p378` row's Phase 381 sentence ran on from Phase 380.1's with no full stop (fixed), and
   says its measured time and the two grader fixes in place of "not yet measured".

### Duplicated blocks (stated, not extracted)

A scan of every 10-line window the phase added against the tree (lines trimmed, blanks and comments out) found none in
production source (`src/**` and `ios/Tortie/**`, 19 changed files against 1,579). In tests it found ONE: the
owner-door harness preamble of `p381-phone-shares.test.ts` (about 40 lines around 213-243 and 478-482) is the same
block four earlier test files already carry (`p378-client`, `p3783-door-close`, `p379-client`, `p379-idle-lines`).
Not extracted: a shared harness would rewrite four other phases' test files and their per-file `vi.mock` hoisting,
which is a test refactor of its own; this phase adds the fifth copy, as 379 and 378.3 added theirs.

### The commands, in order

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h`, `uptime`, `memory_pressure`, histories | 0 | 60 GB free, 50 % free memory | load 58 |
| 2 | `npm run typecheck` (sb.sh) | 0 | boundaries OK, no cycles, shared types OK | 2 s, 54 |
| 3 | `npm run build` (sb.sh) | 0 | `[gate:onlyadd] PASS: 5 frozen sets …, 886 requests replayed`; `[conformance:ios] PASS. 56 rules`; `gate:urlscheme` PASS 54/54; `gate:sharedfolder` PASS 28/28; `assert-hermetic-checks: PASS`; contract OK byte for byte | 63 s, 50 → 22 |
| 4 | `npm test` (sb.sh) | 1 | 1,322 files passed, 4 failed; 26,066 tests passed, 5 failed, 39 skipped: exactly the known environment five (process-table.native, ps.native ×2, p269-env-names "kills a shell", preview/protocol) | 141 s, 20 → 231 |
| 4b | those five files and `p379-secret-env.native.test.ts` OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, a lock slot) | 1, then 0 | 57 of 58; the one, `protocol.test.ts`'s symlink fixture, needs a TMPDIR behind a link and the integrator's was `/private/var/tmp`; run again with `TMPDIR=/var/tmp/…`: 36 of 36 | 5 s, 125 |
| 5 | J0: `joiner-phone-at.mts` at HEAD and at `wt-p381-parent` (sb.sh) | 0, 0 | `same: 230 entries, sha256 7f242f3e…6054` at both; each `same` deep-equal to the fixture's (sha256 `293601e6…91e3`); HEAD's stable form `218cbd29…` (108,911 bytes, the moves differ on purpose) | under 1 s each |
| 5b | `build/p378/phone-at.mts` at HEAD; `build/p377/answers-at.mts` at HEAD | 0, 0 | `cmp` equal to `parent-phone.json`; sha256 `5ac53723…d445`, the parent's recording (its header's byte count, 8,218, is stale: the file is 8,570 bytes and its sha256 is the claim) | under 1 s |
| 6 | `npm run conformance:pocket` | 0 | `PASS: 253 rules, 34749 checks, 60.47 s` | 61 s, 107 → 55 |
| 7 | `npm run conformance:pocket:hostile` | 1, then 0 | first `FAIL JH1 DIFFER 2: GET /v1/blocked?with=shared-LEAKED 2` (seam 3), then `PASS in 42.71 s. 436 arms`, JH1 to JH9 ok, 49,040 bytes | 58 s and 42 s, 64 → 108, 84 → 45 |
| 8 | `npm run conformance:phonecopy` | 0 | `phonecopy OK` | under 5 s, 37 |
| 9 | `npm run ablation:p33311` (whole) | 1 | `111/113 red, 15/15 controls green (190 s)`; the phase's X15, X16, R2j, R5c, P0b red and C6 green; MISSED `A1` and `P0d`. **Both stay green at the parent too**: `--only A1,P0d` over `wt-p381-parent` (its own clone, the parent unwritten), `0/2 red`, the same two lines. Not this phase's; stated, not fixed | 190 s, 35 → 275; the parent's 18 s at 322 (started without waiting: a breach of the load rule, named) |
| 10 | `P313_ONLY=JS1a,…,JS13a,JS9b,DS9p,EA5p,DS6a npm run ablation:p313` | 0 | `PASS in 1120.5 s. 22 ablations`, each red on the rule that owns it, run after seam 3 | 1,121 s, 106 → 7 |
| 11 | `P316_ONLY=bf1a,bf1b,bf2a,bf2b,bf3a,bf3b,bf4a,bf5a,bf5b,bf6a,bf6b,bf7a,s8,s11,s12,aa4,aa4b npm run ablation:p316` | 0 | `PASS: 17 of 17 arms red on the rule that owns them` | 192 s, 6 |
| 12 | `probe-p378 --grader-self-test`, `--list-graders`, `--preflight` (all four parents); `probe-p316 --grader-self-test`; `hostile-door --self-test`; `test-ios --self-test` | 0 each | p378: 29 graders, 167 clauses, 47 recorded cases, every J case as written (and again after seam 4); preflight PASS; p316 Phase 381: 56 cases; hostile door 173 arms; test:ios 10 checks | 35 s for the door, load 6 → 154 |
| 13 | `conformance:stoppedlist` (`capabilities.ts` touched) | 0 | `PASS: 16 rules over 1515 files, 284 ablations` | under 10 s, 7 |
| 14 | `npm run test:ios` OUTSIDE, phone lock slot, iOS 26.3 | 0 | Debug 1,173 tests and Release 1,170, 0 failures; `build-14: 816 of 816 rows as sealed; arms 542 refused, 71 accepted, 0 skipped`; every older set as sealed; no DEBUG seam in Release; 0 `p316-` devices | 364 s, 99 → 14 |
| 15 | `probe:p378`, every arm, the four parents, one lock slot, OUTSIDE | 1 | 26 passed, 3 failed (J13, JL, JNW: seam 4), 0 unreadable; RUN passed; the census "no change" on every launch | 342 s, 12 → 2.9 |
| 15b | `P378_ARMS=J0,JP,J13,JL,JR,JW,JE,JNW,JX probe:p378` after seam 4 | 2 | the nine J arms, PA and H0 PASSED; RUN UNREADABLE only because this narrowed run launches no 378 joiner, whose main's recorder RUN reads (it passed in run 15) | 95 s, 2.5 → 1.9 |
| 16 | `P316_ARMS=shared P381_PARENT_IOS=<a cp -Rc of wt-p381-parent's ios/ under the integrator's scratch> probe:p316`, phone lock slot, OUTSIDE | 0 | 29 PASS, 0 FAIL, 0 UNREADABLE: SR1 to SR6 on 26.3 and 18.3, SR7 on 26.3, SRP (build 13 sent no word in 5 reads, drew no chip, the plain list's 4 rows), RUN, Q1, N10, K2, no Electron and no `p316-` device left | 484 s, 2.5 → 267 (others') |
| 17 | `gate:electron`, `gate:background`, `gate:checks` and `typecheck` again after the integrator's build-script edits | 0 each | `201 of them reach build/electron-run.mjs` (floor 201) | seconds, 127 |

**The numbers the probes read.** JNW at HEAD: the window's 2 × 10 changes took 67 to 165 ms with the phone reading a
third session through the relay (run 15; the parent's reference 38 to 145 ms), and 260 ms worst against the parent's
252 ms in run 15b; 3 relayed screen answers over 20,056 ms, 0 other; at the parent the phone's 61 reads of the shared id
were 404, as P2 says. JR: 15 joined Terminals each equal to the owner's own `capture-pane -p`, nothing typable, 20 keys
refused `stopped` with 0 write requests at his door. JW: keys, a bracketed paste, say (Claude Code and Codex) and choose
landed once each in the right stand-in. SR4: `ab` reached the hostile door in 2 keys bodies on the Read and write row and
none elsewhere.

### Not run, and why

- `test:ios` on the 18.3 floor: the `ios` builder ran the unit suites there on a scratch copy; the integrator ran
  `test:ios` once, on 26.3, and the 18.3 SR arms through `probe:p316`.
- The whole `ablation:p313` and `ablation:p316`: narrowed to this phase's arms, as the brief asks.
- JO (the Orchestrator join on the phone): `notDriven` by design (§10.1), J15 its proof.
- `smoke`, `smoke:t1`, `smoke:t3`, packaging and the archive: the main session's.

### Stated, not fixed

- `ablation:p33311`'s `A1` and `P0d` stay green at the parent and at HEAD (step 9): a gate's own blind spot this phase
  did not make.
- `build/p377/answers-at.mts`' header gives 8,218 bytes for the recording whose sha256 it pins; the bytes are 8,570.
- The fifth copy of the owner-door test harness (above).

### The fix round

Run once, on 2026-12-07, by the fixer over the two verdicts (attack: needs_work, one major, one minor, two nits;
matrix: approved, three nits). His histories read `743164 1796668116` and `23166 1790702242` before and after every
run of the fixer's; they never moved. Load is the 1-minute figure.

**The major, FIXED: a slow answer to his phone held the window's last line** (the attack lens's A9: two panes held on a
join, the phone reading a third session's page that the owner answered in 8 s, and the window's keys waited 7,613 ms
against 18 with the phone off). A read of his phone now goes by its own path in `src/main/sharing/client.ts`, and the
window keeps the line `SHARE_POLLS_MAX` already reserved for its list and writes:

- `DoorLines` counts every request in flight on the door (`begin`, called by `exchange` for every request, window and
  phone alike). `roomForPhone()` is `this.flying <= SHARE_LINES_MAX - 2`: a read of his phone begins only while one line
  stays free once it holds its own. A WINDOW request that makes the count pass `SHARE_LINES_MAX` (it would wait for a
  line) cuts one read of his phone in flight; the cut line closes the way the door can see (`retireLine`, Phase 378.3)
  and comes back to the window after its grace.
- `ShareClient.phoneRead` (new, private): waits for room (event driven, `SHARE_PHONE_ROOM_SLICE_MS` 50 for the poll's
  close), makes ONE `exchange` handed `phone = true`, bounded by the relay's own bound so neither the read nor its line
  outlives the relay (the attack's "the line can stay held up to the client's 20 s"), and asks again a read that was
  cut, `SHARE_PHONE_AGAIN_MS` (250) later at the soonest, once there is room. It never retries a broken line: that is
  the relay's to report.
- `screenNow(ownerId, relay)` always goes by it; `session` and `scrollback` go by it when handed a relay (the window's
  calls hand none and are unchanged). `PhoneShareClient` is now an interface that REQUIRES the relay on those three, and
  `phone-shares.ts`' `relayRead` hands each read `{ ms: <the rest of its bound>, stop }`.
- `ShareFault` gains `yielded`, which no window request and no write ever sees.
- A relayed WRITE of his phone is not cut and not held back: a write cannot be asked twice, and it is one short request
  like the window's own. Stated.

Measured (row J17, new, `p381-phone-shares.test.ts`, the shipping owner door and client over loopback, owner page held
4 s, five window keys a phase, load 2.5 to 3.3): phone off 1 to 19 ms; phone asking AFTER the window holds both panes 1 to
7 ms with 0 page requests reaching the owner while the panes were held; phone's slow page IN FLIGHT first, then the
window opens both panes and types: 3 to 7 ms in the whole-file runs (a window request had already cut it) and, run alone,
409 ms for the first key and 3 to 7 for the other four (the one cut: the line's close, its 250 ms grace and a new pinned
line), never the 4 s answer. J17 holds: no page request while held; the "after" keys within the phone-off worst plus
250 ms; the "first" keys within the phone-off worst plus 1,000 ms for the first and plus 250 for the rest; every key
under the owner's 4 s. In the real app (`probe:p378` JNW, below) the window's 2 × 10 changes took 50 to 146 ms against
the parent's 41 to 251 ms, and the phone still read 3 relayed screen answers in 20,061 ms, all 200: the phone reads a
joined session beside two window panes, at the turns of their held polls.

What this costs, stated: while the window holds two panes on one join (both its held polls) and is quiet, his phone's
read of a third session of that join waits for a turn of a poll; a first open of the Terminal that finds no turn inside
10 s says the owner cannot be reached, and the next poll asks again. Today his phone shows no joined session at all, so
no scenario is worse than the parent; the window, which today is the only reader, is never worse than one line's turn.

**The minor, FIXED: no gate held the resolver to an exact match** (the attack lens's plant P3, a prefix match, passed
every shipping gate, and `share:<hex>:s-claude` typed into `s-claude-p1`). The resolver was already exact; now:

- J4 asks eleven near misses of a listed id (two prefixes, an extension, a trailing dot, its case, the hex upper-cased,
  a doubled colon, another hex, a session outside the share, this Mac's own id, an empty owner id), each `session`,
  `screen` and `turns` 404, `keys` the unknown id's bytes, `levelOf` null, and 0 requests at the owner;
- the hostile client's JH4 asks two near misses (a prefix and an extension) beside the way back's and a made-up id. Its
  resolver is a recording stand-in, so JH4 proves the door's and the relay's handling of such an id; the shipping
  resolver's proof is J4 and the arm below;
- `ablation:p313` arm `J4p` plants the prefix match in `joinTargetForPhone` and is red on `joins` (J4).

**The nits.**

- By-id `/v1/session` on a shared id carries `shared: <level>` without the word (attack A7): STATED, not changed. Only a
  phone that was answered a list with the word can name a listed shared id (any other is 404), a held device is answered
  404, build 14 reads the detail's level for the Terminal's Read line and the header chip, and a decoder that ignores an
  unknown key reads it as before.
- The screen says `typable` until the joining Mac's next list after the owner lowers it (attack A4): STATED. The owner's
  own door never narrows `typable` by a device's level (`device-routes.ts`, SPEC §14 Q4 of Phase 377), so the joining
  Mac's window has the same moment's lag; a write in it is refused by the owner, 0 verbs run.
- A waiting shared row's question shows only from a relayed page under 15 s old (matrix): STATED, as D9 and D12 say.
- `say` and `choose` relayed where the owner's own offer said no (matrix): no change; the owner's door decides (D15) and
  the phone draws neither.
- JW drives one renamed agent and the shell in the real app (matrix): not widened; the in-process matrix covers all 14.

**Gates moved, each named.** `conformance:pocket`: `JS6` now asks `screenNow` for ONE `this.phoneRead(` (was
`this.read(`), its two plants re-anchored and a third added (`screenNow` on the window's read path); `JS14` NEW (the
window's last line: `roomForPhone`'s exact rule, `begin`'s cut, `exchange` beginning every request with the phone's cut,
`phoneRead` asking room before its one exchange handed `true` and never `this.read(`, the three reads reaching it,
`PhoneShareClient` requiring the relay, and `phone-shares.ts` handing the relay to every `session(`, `screenNow(` and
`scrollback(`), three plants and a control; 254 rules. `ablation:p313`: `JS6a` and `JS6b` re-anchored; `JS14a`, `JS14b`,
`JS14c` and `J4p` added, 1,010 entries. `assert-hermetic-checks.mjs`: the hostile client's measured row 49,040 → 49,123
bytes (measured green by the fixer; JH4 adds no line, the rest is the run's own figures), 29 bytes under the 49,152
ceiling: the next arm that adds a line to the hostile client should give it `exitWhenWritten` first. `CLAUDE.md`'s
`conformance:pocket` row gained one sentence. `probe:p316`, `test:ios`, the phone, every frozen set and `gate:onlyadd`
are untouched by this round (nothing it changed is on the phone or in the hostile door).

**The commands, in order.**

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df`, histories | 0 | 59 GB free | load 8 |
| 2 | `npm run typecheck` (sb.sh), twice | 0, 0 | boundaries OK, no cycles, shared types OK | seconds, 2 and 118 |
| 3 | `vitest run p381-phone-shares.test.ts` (sb.sh) | 1, then 0 ×4 | first red on J15's `toHaveBeenCalledWith('o-1')` (screenNow now handed its relay; the assertion now names it); then 19 of 19, J17 as above | 21 s each, 2.5 to 3.3 |
| 4 | `npm run conformance:pocket` | 1, then 0 | first red on JS14's own count of `exchange(`'s arguments (the rule said 9, the call has 8; the rule's error, fixed); then `PASS: 254 rules, 34803 checks, 44.42 s`, JS6's and JS14's plants red and controls green | 44 s, 2.6 |
| 5 | `npm run conformance:pocket:hostile` | 0 | `PASS in 43.07 s. 436 arms`, JH4 `nobody`, 49,123 bytes | 43 s, 3.9 |
| 6 | `vitest run src/main/pocket src/main/sharing` (sb.sh) | 1 | 73 of 74 files, 2,313 passed; `p378-client` C4 read a fourth line at the owner's door once, at a load of 118 others caused; alone 22 of 22 three times at 80 to 139, and green in step 10 | 69 s, 118 |
| 7 | J0: `joiner-phone-at.mts` at HEAD (sb.sh), twice | 0, 0 | `same: 230 entries, sha256 7f242f3e…6054`, deep-equal to the fixture's; the stable form's sha256 differs run to run in its MOVES (write ids), as it did before | under 1 s, 47 |
| 8 | `P313_SCRATCH=<fixer scratch> P313_ONLY=JS6a,JS6b,JS14a,JS14b,JS14c,J4p node build/ablation-p313.mjs` (sb.sh) | 0 | `PASS in 418.9 s. 6 ablations`: JS6a red on JS5, JS6, JS8, JS14, joins; JS6b on JS6; JS14a, JS14b, JS14c on JS14 and joins; J4p on joins | 419 s, 38 → 5.6 |
| 9 | `npm run build` (sb.sh, TMPDIR in scratch) | 0 | `[gate:onlyadd] PASS: 5 frozen sets …, 886 requests replayed … EQUALS build-14`; `[conformance:ios] PASS. 56 rules`; `assert-hermetic-checks: PASS`; contract OK byte for byte | 57 s, 6 to 7 |
| 10 | `npm test` (sb.sh) | 1 | 1,322 files passed, 4 failed; 26,067 tests passed, 5 failed: exactly the known environment five (process-table.native, ps.native ×2, p269-env-names "kills a shell", preview/protocol) | 114 s, 7 → 18 |
| 11 | `P378_ARMS=J0,JP,J13,JL,JR,JW,JE,JNW,JX npm run probe:p378`, the four parents, one lock slot, OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`) | 2 | J0, PA, H0, JP, J13, JL, JR, JNW, JE, JW, JX PASSED; RUN UNREADABLE only because this narrowed run launches no 378 joiner, as in the integrator's run 15b | 104 s, 6.7 → 8 |
| 12 | Electron count (CLAUDE.md's command), `simctl … grep -c p316-`, histories, `df` | 0 | the same 6 lines as before, all his (his Tortie and three other apps' crash handlers), none of the fixer's; 0 devices; histories unmoved; 62 GB free | |

**Not run, and why.** `probe:p316`, `test:ios`, `ablation:p316` and `ablation:p33311`: nothing this round changed is on
the phone, in the hostile door, in a frozen set or in `ipc.ts`' read switch. The whole `ablation:p313`: narrowed to the
round's six arms, as the phase ran it. The parent's own `p378-client` C4 under a load of 118: not reproduced, so the
flake in step 6 is stated rather than measured at the parent. `smoke`, packaging and the archive: the main session's.
