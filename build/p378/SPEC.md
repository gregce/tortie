# Phase 378 — "being able to see the other persons threads for that shared project and to be able to interact with them, just like if you were on a phone" — Shared Projects, Sessions: share a project by a link, join it, read and write its sessions — SPEC

Written by the spec step on 2026-12-02 in `/private/var/tmp/tortie-wt/wt-p378`, a detached worktree at origin/main
`aef94984` (its code is `0e1636ce`'s: 0.118.0 plus Phase 377). **`git diff aef94984` in the worktree must be exactly
Phase 378's delta**, this file included. origin/main may move; nobody here rebases, pulls or merges; the main session
moves the tree at landing. The parent is `/private/var/tmp/tortie-wt/wt-p378-parent` (`aef94984`, built:
`scratch/p378/main/build.log` ends `exit 0`, read by this step). Nobody edits or installs anything in it.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
1 December 2026 ("that person should be able to just join", "the ability to just connect to other macs and watch / use
sessions", "it should be read and write not watch and type", "I think this should only work for claude code sessions")
and his yes of 2 December 2026 ("yes lets go!") to research 148's invite ruling (§3), link ruling (§4) and five
defaults (§12). Then `docs/BACKLOG.md` "## Phase 378" whole, carried here and corrected only where the tree says
otherwise (§0.1, `entryCorrections`). Then research 148 (committed) for the invite and the link; then his brief
(READ ONLY, never quoted at length or committed) for the screens and their word counts; then research 147 §9.8 to
§9.10. Where the brief and research 147 differ the brief wins; research 148's rulings win over both for the invite and
the link. Phase 377 (`0e1636ce`, build/p377/SPEC.md and its "At landing" notes) is the device scope this phase writes
for the first time. His standing rulings: no regression against today (a scenario worse than the parent is a defect:
fix it or drop the part, and name which); Tortie never ends a session on its own; just enough words; refusal 1 and
refusal 8 (a join starts no process); nothing released, tagged, version-bumped, archived or uploaded; his session count
is allowed (`build/electron-run.mjs`'s read-only census).

| | |
| --- | --- |
| Subject | `feat(sharing): share a project's Claude Code sessions with another Mac by a link` (the entry's) |
| First body line | `Phase 378: Shared Projects, share a project by a link and read and write its sessions from another Mac` (the entry's) |
| Semver | **Minor.** One CHANGELOG item under Added, written under `## Unreleased` by the phase commit, linked by the follow-up (the entry's) |
| Lane | Build: Spec → Build (SEVEN builders, disjoint files) → Integrate → Verify (three lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it admits a second Mac to his sessions with no Allow (`fulfil()`, the first writer that widens the door without a press), carries a bearer secret in a link, types into his sessions from another Mac, and a phone must be answered byte for byte as before. Two independent methods at least, one an attack (§11) |
| The cure | On HIS Mac: Share Project… draws one hashed line; his press records it over an INVITE slot in the door's hash and mints a 16-byte secret sealed in `pocket.json`; the first Mac to present that secret through `/pair` is recorded by `fulfil()` (no press) as a Phase 377 scoped device at Read; a notice names it, with Remove; Settings, Shared Projects raises it to Read and write by a confirmation and lowers it by a narrowing. On THE SECOND MAC: a `tortie://join?…` link arriving by `open-url` (or pasted) fills a join sheet that sends nothing before Join; a client in `src/main/sharing/` pairs, keeps one line, lists his Claude Code sessions of that project in a tab with no folder, draws a session's screen by writing the door's grid into Tortie's own terminal component, and sends `keys`, `paste`, `say` and `choose` |
| Menus | **Added**: Share Project… in a project tab's context menu (Titlebar and ProjectRail) and the File menu; Join a Shared Project… in the + menu and the File menu; a Shared Projects page in Settings (after Phone, before Diagnostics). A shared session's own menu offers none of End, Remove, Rename or Restart. Nothing renamed or removed (§9) |
| Contract | **Moves, every line named by the integrator**: the `sharing:*` invoke channels and events (§6.1), the two menu action ids, one `GMUX_*` env name (`GMUX_HARNESS_SHARE_DIAL`, D33), and the optional `level` key on the sessions answer type (D31). No manifest schema line, no smoke mode, no `gmux.*` key |
| `HELPER_USER_FLOOR` | **198 → 199** (`build/assert-electron-teardown.mjs:746`): `build/p378/probe-p378.mjs` reaches `build/electron-run.mjs` (obligation 1) |
| CHANGELOG | One item under Added (§13) |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT.** No agent runs, not even for a version. A probe hides every probed registry row
  (`build/hidden-agents.mjs`) and reads `agents:list` back; a Claude Code session is `build/p318/stand-in.mjs` (or
  `build/p337/key-recorder.mjs` where bytes are graded) under its bare name on a closed PATH, exit 2 unless it resolves
  there. Outside the two-Mac lens, no Tailscale, DNS or APNs but `build/p330/tailscale-standin.mjs` (behind its
  preflight and sampler) and `build/p332/dns-standin.mjs` (in the probe's own process), as `probe:p313` and `probe:p377`
  run them. The joining Mac is a second scratch Tortie or a node client on loopback.
- **THE LINK NEVER REACHES LAUNCHSERVICES.** On neither Mac: no `lsregister`, no `open` of an app or of a `tortie:` URL,
  no `setAsDefaultProtocolClient`, no Apple Event, no `osascript`. An arrival is proved by emitting `open-url` in main
  through the inspector; the scheme by reading a built Info.plist as text. His Tortie has the bundle id a packaged
  build has. `npm run package`, `package:dir`, every probe's and rehearsal's copy declare NO scheme (D24, gate D25).
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name, tailnet name, public name or
  address of his machines in any file or report ("his Mac", "his second Mac", "the public address"). Every path and
  name in a committed fixture is invented (`/Users/someone/p1`, `mac.tail00000.ts.net`).
- NEVER commit, stage or stash in `wt-p378`, `wt-p378-parent` or any checkout of his. `/Users/gdc/gmux` and
  `/Users/gdc/runstory` READ ONLY. Never touch `wt-docs`. No dependency moves; never `npm install` or `npm ci`.
  Electron 45.3.4 (unpacked), node 22.23.1 at `/Users/gdc/.nvm/versions/node/v22.23.1/bin`.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p378/<role>/`, never `/private/tmp`; a probe's `TMPDIR` points there.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right before
  its signal, in a `finally`; leftovers at the end 0. Never stop his Tortie (a bare `Tortie`, pid 784 on 2026-12-02; read
  it yourself), his tmux server, his other Claude sessions or his tools; his own Tortie's door and Funnel entry (public
  8443) are never touched or dialled. NEVER signal a probe while its own teardown runs.
- Never open, copy, read or stat-for-content his live Tortie profile, his keychain, credentials, `~/.ssh` contents,
  `~/Keys`, `~/.claude`, `~/.codex`, `~/.gemini`, any agent's or conversation store, or a crash report under
  `~/Library/Logs/DiagnosticReports`.
- **His shell history is never written by us.** What does not launch an Electron, ssh, tailscale or need `/bin/ps` runs
  under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (the four `/bin/ps` native tests cannot pass inside
  it: name them). What needs them runs outside with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`,
  `TERM_SESSION_ID` and `TERM_PROGRAM` unset, and you say so. NEVER Electron, a smoke or a probe under `sandbox-exec`.
  Record only `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after. A move across an unblocked run: start
  nothing for 3 minutes, stat again; moved again while nothing of yours ran is his; still moved: STOP and report.
- The lock has three slots: `zsh /private/var/tmp/tortie-ops/lock.sh try p378-<role>` (prints the slot or exits 1;
  retry every 60 s in a NEW command), released with `… lock.sh release <slot>` in a trap. Every probe or Electron run
  holds one, no longer than the run. `df -h /` before any build, clone or package; under 8 GB free, stop and report.
  `memory_pressure | grep percentage` under 20 percent free with swap growing: stop starting things and report. Say
  the load beside every timing.
- `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main session's, but for the two-Mac lens's one copy for his
  second Mac (made with the scheme NOT declared and a scratch bundle id, removed at its end). `conformance:resume:capture`
  and `conformance:resume` start real agents and are NOT run. No Simulator. Never `smoke:remote`, `smoke:machines`, `gh`.
  Never import a `build/` script to inspect it (read it as text).

## 0.1 What the tree and the measurements give (each binds)

1. **The entry's citations, read at `aef94984`.** Where they moved, `entryCorrections` names the line. Correct as
   cited: `src/main/index.ts:292-298` (THE CAP's comment), `:333-370` (`will-finish-launching` and `open-file`), `:481`
   (`app.focus({ steal: true })` in `showAppWindow`); `src/main/shell/pending.ts:38-48` (last arrival wins);
   `electron-builder.yml:377` (`extendInfo`); `build/assert-document-types.mjs:71` (reads `CFBundleDocumentTypes` only);
   `src/main/pocket/door/wire.ts:58` (`DOOR_ANSWER_MAX_BYTES`), `:66` (`DOOR_PINS_MAX = 64`);
   `src/main/pocket/door/limits.ts:23` (`PER_SOURCE_MAX = 4`); `src/main/pocket/server.ts:226` area (the write is
   handed `verifiedPhone`, now `:256`); `src/shared/types.ts:545` (`Project.machineId`);
   `src/main/machines/remote-sessions.ts:1362` (`remoteSessions()`), `src/main/sessions/core.ts:3449` (the merge),
   `:4106` (`attachSessionAdmitted`); `src/renderer/state/layout.ts:402-406` (a session listed under the pair);
   `src/shared/ipc/pocket.ts:2150` (`PocketScreen`), `:2260` area (scrollback types); `src/renderer/app/
   TerminalRegion.tsx:249` (`UnreachableBar`); `src/renderer/app/project-menu.ts:45` (`projectMenuItems`);
   `src/renderer/settings/SettingsApp.tsx:67` (`SECTIONS`); `src/main/notice/index.ts:78`; `src/renderer/app/
   Toasts.tsx:135-160` (one action per toast). Moved: see `entryCorrections`.
2. **No shipping path writes a scope, and nothing listens for a link, at the parent** (grep, both trees): no
   `open-url`, `setAsDefaultProtocolClient` or `CFBundleURLTypes` anywhere under `src/`, `build/` or
   `electron-builder.yml`; `scopedPhones` is written only by `writePocketStore` when a caller hands a scoped row, and no
   shipping caller does (377 D16).
3. **The pairing window at the parent, end to end** (read, and driven by §2.2): `PocketHost.beginPairing`
   (`ipc.ts:2475`) refuses unless published and `pairable()`, calls `pairing.open()` (`pairing.ts:1612`: 16-byte
   secret, 3-minute deadline, the 8-key payload at `:1633`), posts `windowOpen: true` to the door process and arms
   `armWindowTimer` (`ipc.ts:2255`), WHICH RETURNS WITHOUT RE-ARMING when the window still reads open (`:2260`).
   `/pair` (`server.ts:220`) asks `pairingWindowOpen()` and hands the presentation to `present` with no await before it
   (main's one thread decides first-presenter order). `present` checks the proof, then answers `pending` (the LAST
   presenter replaces the first), or `allowed` + certificate to the allowed key. `allow()` (`pairing.ts:1844`) counts
   `next.phones.length > DOOR_PINS_MAX` (`:1860`, phones and scoped rows, no invites), issues the certificate, records
   `confirmPocketDoor`, then `savePhones` (`ipc.ts:892`) — which re-saves whatever list it is handed — and keeps the
   window open to its deadline (cert-less admission stays open after Allow). `removePhone` (`ipc.ts:2628`) writes the
   store first, posts pins, narrows when another row is kept, else forgets the door. The door process admits a
   certificate-less socket only while its `windowOpen` flag is true (`door/listener.ts:459`) and lets it reach
   `/pair` alone (the request arm after it); `readCapped` drains an over-cap body until `end` (`:262-281` area).
4. **The scope at the parent (Phase 377).** `PocketDeviceScope = { project, level, agent }` parsed with exactly three
   keys (`device-scope.ts`); a scoped row lives under `scopedPhones`; the hash appends `[project, level, agent]`;
   `servedForDevice(doorServed, scope)` is `doorServed` filtered by the level's list; `isPocketSubtraction` knows one
   phone gone and alerts off only, so a level lowered is NOT a subtraction (377 row A11). The joined device's
   `addedAt` lives in memory only (`ipc.ts:538`, `:844` sets 0 on read).
5. **A phone through the SHIPPING door, recorded at the parent** (§2.2): real TLS 1.3 with mutual certificates through
   the real listener in-process, a PROXY v2 forwarder of this step's own, the shipping pairing, verifier, handler,
   write handler and routes, and `build/p316/node-phone.mjs` unedited: pair (pending, Allow, allowed with the
   certificate adopted, a second presenter after Allow refused), list, read a screen, `keys`, `say`. Stable form
   (the per-run key line and certificate bytes left out) **sha256 `8fbea9fd9b84ed5c84f3a23b77bdeb54367a5cb26d7cc03e8277f8bc327b5888`,
   3,168 bytes**, byte-equal at the parent and at this worktree before any change. HEAD must reproduce it (row P1).
6. **THE GRID MEASURE** (§2.3): 61 screens the SHIPPING composer made (the committed `sample-claude-2.1.287` screen and
   60 seeded synthetic screens of 80 to 200 columns and 24 to 50 rows, holding CJK, half-width kana, emoji, VS16,
   ZWJ families, flags, combining marks, box drawing, Claude's block glyphs, tabs and eighteen SGR forms; 2,200 rows,
   26,528 runs, 12,704 of them wide), each written into the SHIPPING xterm 6.0.0 (unopened, as the p368 tests run it)
   with Tortie's own `registerTmuxWidths(term, '3.7b')`, as ONE stream with each run placed at the column the door
   counted and a tab written as the spaces it covers: **0 rows and 0 runs differ** (text, column and ink); the write
   takes 1.97 ms middle, 3.32 ms at p95, 11.3 ms at worst (load 15 to 22). Written with each ROW placed and runs
   appended (no per-run placement), 896 rows and 1,279 runs differ, every one a tab. So the pane writes the grid into
   the terminal component (D35), with per-run placement and the tab rule.
7. **His histories** read `740269 1796140443` and `23166 1790702242` at this step's start (01:05) and end; they did not
   move. Load averages 9.6 to 22.5 during this step, almost all his; memory 50 percent free; disk 24 then 21 GB free.

## 1. The answer first

His press on Share is the confirmation, given ahead of time for one Mac. The share sheet draws ONE line from main,
naming the folder and the minute the link stops (D3); Make link records the door over that line with the invite as a
slot in the hash (D4, D5), and seals a 16-byte secret in `pocket.json` (D7). The link carries the 8 fields of the
pairing code in research 148's grammar (D18). A door with no invite and no joined Mac hashes byte for byte as it ships.
The first Mac to present that secret through `/pair` is written by `fulfil()`, the join's only writer with no press,
which accepts exactly one shape and refuses 12 widenings (D9): the invite gone, one Phase 377 scoped device added at
Read for Claude Code in that folder, with a stored copy of the Read routes (D2). It is answered `allowed` with its
certificate in the same answer, which is served again for 10 minutes to the same key only (D11); then cert-less
admission closes (D12). A notice names the Mac, with Remove (D14). Settings, Shared Projects raises it to Read and write
by a confirmation and lowers it by a narrowing (D16). The second Mac's link arrives by `open-url` into a slot of its
own, fills a sheet that sends nothing before Join, never steals the focus and never defaults to Join (D19 to D23). The
client (`src/main/sharing/`) pairs through the same `/pair`, keeps its lines within `PER_SOURCE_MAX` (D29), lists his
Claude Code sessions of that project in a tab with no folder carrying the machine badge (D30), draws a session by
writing the door's grid into Tortie's terminal component (D35), and on Read and write sends `keys`, `paste`, `say` and
`choose` (D38). His session header names who wrote and when (D40).

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads (the tree at `aef94984`, and at the parent where it could differ)

Every file of §0.1 item 1 by line; `pairing.ts`, `server.ts`, `device-scope.ts` WHOLE; `ipc.ts` 455 to 1232 and 1825
to 2862; `door/listener.ts` 1 to 560; `routes.ts` 2250 to 2300; `compose.ts` 555 to 628; `node-phone.mjs` 1 to 280 and
750 to 872; `hostile-client.mts` 300 to 520 and 880 to 1000 and 1690 to 1730; `build/p377/answers-at.mts` and
`build/p377/SPEC.md` whole; research 148 whole; research 147 §9.9 and §9.10; his brief §3, G2 to G5, §9, §10 and the
mocks s1, s4, s5, e2 and `words.json` (READ ONLY); the p376 scratch prototype's `run.mts` §11 (the 12 widenings) and
the attack notes.

### 2.2 The phone through the shipping door (`phone-at.mts`, sb.sh, exit 0 at both trees, load 12 to 16)

Script: `/private/var/tmp/tortie-wt/scratch/p378/spec/phone-at.mts` (sha256 `a75e07f4…`), run as
`zsh /private/var/tmp/tortie-ops/sb.sh <tree> "node <wt-p378>/node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <script> \$PWD"`.
It stubs `electron` (a scratch `userData`, a marker seal) as the hostile client does, starts the door with
`bind.startPocketDoor` over `inProcessDoor()` (the real listener, real TLS), a forwarder that writes a PROXY v2 TCP4
header from `203.0.113.7` and pipes, the shipping `PocketPairing`, `PocketRequestVerifier`, `createPocketHandler`,
`createPocketWriteHandler` (with `phoneWriteDevice` when the tree has it) and `createPocketRoutes` (or
`createDeviceRoutes`), over two fixed sessions in `/Users/someone/p1` (a claude and a shell) at `NOW =
1_800_000_000_000`, a fixed screen (`hello 漢字` / `> `) and a recording write set. The phone is
`build/p316/node-phone.mjs`. Recorded: the QR's 8 keys in order; `POST /pair` first `{"state":"pending"}`; the Allow
face's lines (the per-run `Allows the phone …` line left out of the stable form); `allow` `{allowed:true}`; the second
`/pair` `200` with keys `cert,state` and `allowed`; the certificate adopted; a second presenter after Allow
`{"state":"refused"}`; `GET /v1/sessions?show=all…` (1,011 bytes, byte for byte); `GET /v1/screen` (`200`, the answer
and `screenAnswerProblems` `[]`); `POST /v1/keys` and `POST /v1/say` answers byte for byte; the two writes reaching the
recording set; door counters (7 forwarded, 0 refused). Stable form at
`/private/var/tmp/tortie-wt/scratch/p378/spec/parent-phone-stable.json`, sha256 `8fbea9fd…5888`, 3,168 bytes; equal key
for key at the parent and at HEAD-before-change. The probe builder commits the recorder as `build/p378/phone-at.mts`
(this script, unchanged but for its header naming the phase) and the stable output as
`build/p378/fixtures/parent-phone.json`; the integrator runs it at both trees (§12).

### 2.3 The grid measure (`grid-measure.mts`, sb.sh, exit 0, load 9.6 to 22)

Script: `/private/var/tmp/tortie-wt/scratch/p378/spec/grid-measure.mts` (sha256 `fc41fabc…`). Numbers in §0.1 item 6.
Its first run counted only rows, which xterm keeps one written trailing space longer than the door's own
`screenRowText` trims (a written space is content); the comparison trims both. Its second run's seed used an LCG's low
bits and drew no wide character; the third uses the high bits (12,704 wide runs). Its fourth placed rows, not runs, and
read 896 rows wrong, every one a tab; the fifth placed each run and wrote a tab as its spaces: 0 wrong. The pane
builder commits it as the vitest `src/renderer/sharing/__tests__/p378-grid-measure.test.ts` (row G1) and keeps the
committed `screenToStream` the one converter both use.

### 2.4 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `git log`, `git status --short` in the worktree | 0 | `aef94984`, clean before; only this file after |
| `tail` of `scratch/p378/main/build.log` | 0 | the parent's out/ built, `exit 0` |
| `grid-measure.mts` at HEAD, five runs | 0 ×5 | §2.3 |
| `phone-at.mts` at the parent and HEAD, three rounds | 1 (a typo), 0 (screen 404: a revision not 12 hex), 0, 0 | §2.2 |
| `stat -f '%z %m'` both histories, start and end; `uptime`; `memory_pressure`; `df -h /` | 0 | unmoved |

Nothing launched Electron, tmux, ssh, tailscale or an agent; nothing needed `/bin/ps`.

---

## 3. The decisions

### 3.1 The invite, on his Mac (builders `invite` and `door`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **An invite is an owner-side record**: `PocketInvite = { id, secret, project, name, level: 'read', routes, agent: 'claude', end }`. `id` = first 32 hex of sha256(`tortie-share-id-v1\n` + base64url(secret)); `project` the folder exactly as `Session.projectPath` records it (377 D1); `name` the project's display name at the press; `routes` a frozen copy of `POCKET_LEVEL_ROUTES.read`; `end` an epoch minute (ms, divisible by 60,000). Parsed whole or dropped whole (`pocketInviteOf`), one warning word, no value | an invite names the folder, not the tab id, as 377 Q1; the id derived from the secret so nothing chooses it | research 148 §3.2; 377 D1 |
| D2 | **The scope a join writes** extends 377's: `PocketDeviceScope = { project, level, agent, routes, invite }` (exactly five keys; `routes` a sorted array of route ids of at most 16 strings `^[a-z]{1,16}$`, no repeats; `invite` 32 lowercase hex). `servedForDevice(doorServed, scope)` = `doorServed` ∩ `POCKET_LEVEL_ROUTES[scope.level]` ∩ `scope.routes`, in the door's order. The hash appends `[project, level, agent, routes, invite]`. 377's three-key scope no longer parses (dropped whole, word `scope`): no shipping store holds one (377 D16) | a widening of a level's list in a later build waits for a press, a narrowing applies at once (research 148 §3.3, the entry's "its stored copy intersected with today's list for its level") | the entry; research 148 §3.3 |
| D3 | **The share line**, drawn from main and hashed: `Lets the first Mac that opens your link before <Ddd HH:MM> read your Claude Code sessions of <name> (<folder>).` `<Ddd>` from a fixed English table, local time, 24-hour; `<folder>` the absolute folder as stored | names the folder (two projects can share a name, case L1) and the minute shown (case E1) | research 148 §3.1 |
| D4 | **The slot in the hash.** `PocketExecutionFields` gains `invites: readonly PocketInvite[]`. `NORMALIZE.invites` sorts by id and emits `['invite-v1', id, project, name, level, routes, agent, end]` per invite; THE SECRET IS NEVER HASHED. `canonicalPocketText` OMITS the `invites` row when the list is empty, so a door with no invite hashes byte for byte as at `aef94984` (row A1). `describePocketDoor` draws D3's line per invite after the phone lines | no phone's door may read as changed; the mapped type still forces a line for the field | research 148 §3.2 |
| D5 | **The press.** `proposeShare(folder)` mints the secret and the end (`floor((now + 24 h) / 60 s) × 60 s`) into an in-memory DRAFT and answers the line, the Details lines and the hash over `fields() + draft`; `confirmShare({ draftId, linesRead, hashRead })` refuses unless the door is confirmed and published (`listening`) and the draft is the one shown, then `confirmPocketDoor` over `fields() + invite`, then ONE store write adding the invite and `beforeShare` (the record it replaced, D8). A failed store write puts the prior record back (`writeConfirmRecords`) and answers a sentence. A draft is zeroed at Cancel, at a newer `proposeShare` and after 10 minutes unused | the press is on the sheet, recorded by `confirmPocketDoor`'s own checks; the secret exists before the press only in memory | research 148 §3.1, §3.4 |
| D6 | **Share is refused** with a sentence and nothing minted: at 8 open invites; when phones + Macs + open invites would pass `DOOR_PINS_MAX` (64); when the door is not confirmed and published (the sheet then sends him to Settings, Phone, D45); for a folder with no Claude Code session ever recorded is NOT refused (a share may precede the first session) | the pin cap is the door process's; `allow()` must count invites too (D10) | research 148 §3.8 |
| D7 | **The secret**: 16 bytes of `randomBytes`, sealed in `pocket.json` under a new top-level key `invites` (written only when non-empty, so a phone-only store's plaintext stays `JSON.stringify(store)`, row A6); it reaches the renderer ONLY in `confirmShare`'s answer (the link) and in no other IPC answer; `Buffer`s holding it are zeroed after use; never in a log, a record (`ConfirmRecord.lines` hold the share line, which names no secret), the manifest, a crash report or an argv. It leaves the store in the join's one write (D9). Its HKDF infos are its own: `tortie-share-pair-v1` (seal key) and `tortie-share-challenge-v1` (challenge), so a phone presentation over an invite secret, and an invite presentation in the phone window, are each refused by construction | the link and the phone's code carry the same 8 keys; only the derivation and the `join` path tell them apart (case K1) | research 148 §3.4 |
| D8 | **Cancel is a subtraction back to the record byte for byte.** `cancelInvite(id)`: when the record on file is still the one that invite's press wrote (its hash), the store loses the invite and `beforeShare` is written back AS IT WAS (`id`, `hash`, `algorithm`, `at`, `lines`), so the record file is byte-equal to before Share (row A9); otherwise (another press since) `narrowPocketDoor(before, after)` with a new shape (D15). Cancel after a join answers `joined` and offers Remove. Expiry (D13) takes the same path | the entry's "Cancel a subtraction back to the record byte for byte" | research 148 §3.2 |
| D9 | **`fulfil()`, the join's only writer with no press**, in `pairing.ts`, accepts EXACTLY: `after` = `before` with that one invite gone and ONE device added whose `id === phoneIdOf(signingKey)`, `scope` deep-equal `{ project, level: 'read', agent: 'claude', routes: invite.routes, invite: invite.id }`, `pushToken === '' && pushEnvironment === ''`, every other field byte-equal by canonical text; and the record on file equal to `before`'s hash (it re-reads, so it is a compare-and-swap). The 12 refused widenings, each a vitest row (A12): level read-write; another folder; another agent; no scope (a phone); an alert address; two devices; alerts switched; a route added to the door; the invite kept; a chosen id; a wider route list; another invite named. ORDER, `allow()`'s: the certificate, then the record (`lines: describePocketDoor(after).lines`, `at: now`), then ONE store write that adds the device, removes the invite and its secret, and adds the join's observations (D11). A failed store write writes `before`'s record back and leaves the invite open (row A13) | the first writer that widens with no press must be narrower than every press | research 148 §3.2; prototype §11 |
| D10 | **First presenter wins; `allow()` counts invites.** An invite presentation is checked after the phone window's (whose answer is untouched): `PocketPairing.present` answers as today; only when it answers `refused` does the host ask `invites.present(p)`, which tries each live invite in id order (at most 8 proof checks), then each live re-serve. A presentation carrying `apt` or `ape` is refused whole. The first presentation whose proof holds over an invite is fulfilled synchronously (no await from `/pair` to the store write), so a second presenter in the same second is refused (case J1). `allow()`'s cap counts `next.phones.length + invites.length > DOOR_PINS_MAX` | main's `/pair` path has no await before `present`; a 64th phone allowed after Share left the join refused (case B1) | research 148 §3.2, §3.8 |
| D11 | **The join's observations**, a new sealed store key `joins` (never hashed, written only when non-empty): per device `{ device, at, challenge, cert, until }`: `at` the join time (Settings' "Joined today at 16:02", surviving a relaunch, unlike `addedAt`), the invite's CHALLENGE (not the secret), the issued certificate (public) and `until = at + 10 min`. A re-presentation within `until` whose proof holds over that challenge AND whose `ek` is that device's signing key is answered `allowed` with the same certificate; any other is refused. Remove drops its join row | a lost answer gets its certificate again; the shipping window re-serves only because it stays open (J3, G1) | research 148 §3.6 |
| D12 | **Cert-less admission.** The door process's `windowOpen` becomes `windowOpen || anyInviteAlive || anyReserveAlive`, posted with a new `windowUntil` (epoch ms, the latest of the phone deadline, invite ends and re-serve ends) that the door process holds itself: a cert-less socket is refused `no-certificate` once `Date.now() >= windowUntil` whatever main last said. A cert-less socket carries ONE request, then the listener answers with `Connection: close` and destroys it after the answer. An over-cap body on a cert-less socket is CUT at the cap (the socket destroyed, `oversized`), not drained for 15 s; a paired socket's over-cap body keeps today's drain and 404, so no phone answer moves | research 148 §5's ruling; a paired phone's bytes are pinned by the hostile client | research 148 §3.6, §5 |
| D13 | **Life, sweep, clock, relaunch.** An invite is alive while `end − 24 h − 2 min <= now < end`. `sweepInvites()` runs at the top of `fields()`, `present`, `status()`, `pairingWindowOpen()`, on resume (`deps.onResume`), and from the timer; it removes every dead invite by D8's path (one write per sweep). THE TIMER RE-ARMS: `armDoorTimer()` replaces `armWindowTimer`: at fire it sweeps, and while any window, invite or re-serve is alive it arms itself for the next deadline (never returning un-armed, the bug at `ipc.ts:2260`); when none is, it posts `windowOpen: false`. The invite and its end survive a relaunch; `openAtLaunch` posts the window from them. A clock set back stretches an invite: stated, not fixed (setting the clock needs an administrator, case F2) | case F1: 25 h after Share the invite was still in the hash | research 148 §3.5 |
| D14 | **The notice.** On a join main broadcasts `sharing:joined` `{ device, label, project }` once per device (a latch keyed by device id, kept for the run; the join being on disk, a relaunch says nothing again) and logs ONE line naming only the label and the project. The renderer draws a sticky info toast `<label> joined <project>.` with one action, Remove, which calls `sharing:removeMac`. The label is the joiner's own choice, held to `sessionNameRefusal` of `src/shared/session-names.ts` (a refused label is replaced by `A Mac`) and cut to 64 characters, as the phone's | the notice is the check on D4's stated cost | research 148 §3.7 |
| D15 | **Two new subtraction shapes** for `isPocketSubtraction`/`narrowPocketDoor`, each compared by canonical text: (a) one invite gone, everything else equal; (b) one scoped device's `level` `read-write` → `read` with its `routes` → `routes ∩ POCKET_LEVEL_ROUTES.read`, everything else equal. A level raised, an invite added, a device added are never one | Cancel, expiry and lowering need no press; raising does | research 148 §3.2; brief G5 |
| D16 | **The level switch** (Settings, Shared Projects): lowering calls `setDeviceLevel(id, 'read')` → D15 (b), store first then `narrowPocketDoor`, no press, effective at the next request (Phase 377's per-request `deviceServes`). Raising calls `proposeRaise(id)` (the device's line as it would read, and the hash) and `confirmRaise({ id, linesRead, hashRead })` → `confirmPocketDoor` over the raised fields (routes `POCKET_LEVEL_ROUTES['read-write']`), then the store; a failed store write writes the prior record back | a raise widens what a stranger's Mac may do to his agent: a person reads the line | the entry; brief G5 |
| D17 | **`removePhone` forgets the door** only when no phone, no Mac and no open invite remain; a joined Mac's Remove also drops its join row and its write mark (D40). After Cancel of every invite and Remove of every Mac, the hash is the phone door's own again (row A10) | today it forgets the door when no row is left, which would forget a door with an invite open | research 148 §3.7 |

### 3.2 The link, on the second Mac (builder `link`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D18 | **The grammar**, exactly: `tortie://join?v=3&h=<b64u host>&p=<8443\|10000>&fp=<43>&dk=<59>&dx=<59>&ps=<22>[&n=<b64u name>]&e=<13 digits>`. One parser, `parseJoinLink(text)` in `src/main/sharing/link.ts`, pure: at most 1,024 characters; the scheme `tortie:` case-insensitively; `join` as the host, case-insensitively (`tortie:join` and `tortie:///join` read an empty host and are refused); ONE run of trailing `? : ' & - _ * ~ . , ; ! ) ] } " >` after `e`'s 13 digits stripped; every key exactly once, any unknown key refuses the link whole; `h` decodes to a name in the `ts.net` zone by `public-name.ts`'s rule; `fp` 32 bytes; `dk` an Ed25519 SPKI, `dx` an X25519 SPKI; `ps` 16 bytes; `n` at most 64 characters after decoding; `e` an epoch minute. **`n` is the project's name as the link says it**; the From row is the first label of `h`, the Mac's own name for itself; both are drawn as what the link says | the query form links whole in NSDataDetector; a host in clear is fetched by link previews; the grammar has one free label, and the second Mac needs the project's name before Join | research 148 §4.3; `n`'s meaning new |
| D19 | **The listener**: `app.on('open-url', …)` registered inside `will-finish-launching` beside `open-file`, its first statement `event.preventDefault()`, then the scheme checked to be `tortie:` before anything else; only `join` is acted on; any other URL is dropped with one log line giving the reason WORD and the LENGTH, never the URL. A `join` link goes to the slot (D20), then `revealAppWindow()` (D22) and a nudge | Electron hands `open-url` every GURL event of any scheme | research 148 §4.1 |
| D20 | **The slot**, `src/main/sharing/arrival.ts`, typed and beside `shell/pending.ts` (which does not change): holds at most one parsed link with an opaque handle (16 random bytes, hex); the renderer gets the display fields (`project`, `from`, `ends`, a sentence when refused) and the handle, never `ps`, `dk`, `dx` or `fp`. While a join sheet is open a newer link never replaces it: dropped, one log line. A link that arrives during quit is lost (stated). No retry loop of VS Code's: the renderer pulls the slot on load (`sharing:takeArrival`) and on the nudge, as the folder slot is pulled | a page or an agent can fire a link while he types | research 148 §4.2 |
| D21 | **THE CAP widens to "a launch argument or an arriving link"** in `index.ts`'s comment and holds: before Join nothing is sent (not a DNS lookup), no project opens, no session starts, nothing is written to disk | a DNS lookup would tell the link's author it was opened | research 148 §4.1, §4.4 |
| D22 | **No focus steal on an arrival**: a new `revealAppWindow()` in `index.ts` shows and focuses the window and never calls `app.focus({ steal: true })`; `showAppWindow` is unchanged for its existing callers | an arrival can be fired by anything | research 148 §4.1 |
| D23 | **Join is never the default**: the join sheet has no default button (Return does nothing), and Join is inert for 600 ms after the sheet draws or any of its fields change (a press inside that window is dropped) | no key arms Join for a moment after the sheet draws | research 148 §4.1 |
| D24 | **The scheme in the release and diagnostic lanes only.** `electron-builder.yml` declares NO `CFBundleURLTypes`. A new committed `build/url-scheme/release.json` = `{ "extends": "electron-builder.yml", "mac": { "extendInfo": { "CFBundleURLTypes": [{ "CFBundleURLName": "Tortie join link", "CFBundleURLSchemes": ["tortie"], "CFBundleTypeRole": "Editor" }] } } }`; `.github/workflows/release.yml`'s package step adds `--config build/url-scheme/release.json`; `build/diagnostic/package.mjs`'s `builderConfig` extends `build/url-scheme/release.json` instead of `electron-builder.yml` (its `builderConfigProblems` and `conformance:diagnostic`'s release pin move, named; `--print-release-pin` re-pins on purpose). `npm run package` and `package:dir` are unchanged, so every probe, rehearsal and `--dir` copy declares none. FIRST, the builder resolves both configs through electron-builder's own config reader (no packaging) and proves the doc types survive the merge; if they do not, `release.json` carries `CFBundleDocumentTypes` by reference to the yml's (the gate holds them equal) and says so | his fifth answer: several copies sharing `com.itavero.tortie` get a link in an order Apple leaves undefined | research 148 §4.7, §12 Q5 |
| D25 | **`gate:urlscheme`** (new, `build/assert-url-scheme.mjs`, inside `npm run build`, spawns nothing): (1) `electron-builder.yml` names no `CFBundleURLTypes`; (2) `release.json` declares exactly D24's one entry; (3) only `release.yml`'s release job and `build/diagnostic/package.mjs` name `release.json`, and neither `package` nor `package:dir` does; (4) no file under `src/` or `build/` names `setAsDefaultProtocolClient`, `removeAsDefaultProtocolClient`, `isDefaultProtocolClient` or `lsregister`, and none hands `open` a `tortie:` string (`build/background-fixtures.mjs`'s scanner reading spawns); (5) no log call under `src/main/sharing/` or in `src/main/pocket/invites.ts` names `secret`, `ps`, `link`, `url` or `text` (the parser's input); (6) DRIVEN: both configs resolved by electron-builder's reader, the doc types equal in both. Ablations each red on its clause, beside a control | a scheme declared by a probe copy would register with LaunchServices beside his Tortie | research 148 §4.7 |
| D26 | **`assert:doctypes` widened**: with no argument, the `--dir` plist must hold NO `CFBundleURLTypes`; with `--release <plist>`, it must hold exactly D24's entry; `CFBundleDocumentTypes` as today in both | the plist is the proof of the scheme; no test opens a link | research 148 §4.7 |
| D27 | **The paste path**: Join a Shared Project… (the + menu, the File menu) opens the same sheet with an empty field; pasted text goes to main ONCE (`sharing:readLink`) through the same parser and slot, the field is cleared, and the sheet draws what came back. Inside Tortie a `tortie:` link is never clickable (no change to `path-doors.ts`) | pasting works where a chat app does not link the URL | research 148 §4.6 |
| D28 | **A bad link** gets one sentence, is never sent, is logged without the URL: malformed or ending more than 24 h + 60 s ahead, `This is not a Tortie link.`; expired on this Mac (`e + 60 s < now`), `This link has expired.`; this Mac's own door (h equals this Mac's stored public name), `This link is your own.`; a wrong key (the TLS pin), `This link does not match the Mac it names.`; used, cancelled or expired at the door, `This link no longer works.` | §4.5's table, one sentence each | research 148 §4.5 |

### 3.3 The client and the shared tab, on the second Mac (builder `client`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D29 | **The client** (`src/main/sharing/client.ts`): makes its own Ed25519, X25519 and P-256 keys at Join, seals its presentation under the invite infos (D7), presents to `https://<host>:<p>/pair` with SNI and Host the public name and the TLS pin `fp` checked before any HTTP byte, adopts the certificate, then signs every request as a phone does (`tortie-pocket-req-v1`, the binding, the four headers). Its signing and sealing come from ONE module, `src/main/pocket/door-crypto.ts`, which `pairing.ts`'s `signAsPhone` and `sealPresentationAsPhone` move into (re-exported from `pairing.ts`, so the tests' imports do not move) together with the canonical text, the proof text and the HKDF infos; `build/p316/node-phone.mjs` stays an independent third reading by its own header's rule. ONE `https.Agent` with `keepAlive`, `maxSockets: 4` (`PER_SOURCE_MAX`): at most 3 held screen polls at once (a fourth open pane waits its turn and keeps its last picture with its time) and 1 line for the list, the session reads and the writes. No write is retried; a read is asked once more on a new line. A clock more than 60 s off is refused by the door (`stale`) and drawn as not answering | a new connection through Funnel costs about 170 to 205 ms; everything behind one NAT shares 4 lines | research 148 §6, §13.2 |
| D30 | **The shared tab.** A join is a project in main's list with `machineId: 'share:<joinId>'` (`joinId` = first 16 hex of sha256 of the door's `dk` and the folder), `path` the owner's folder, `name` the group label the sessions answer gives (`n` until it answers). It is NOT in the manifest: `src/main/sharing/store.ts` keeps it, sealed (`<userData>/gmux/shared.json`, prefix `gmux-shared-v1:`, 0600 in 0700): the door's host, port, `fp`, `dk`, `dx`, the client's private keys and certificate, the label sent, the project's name and folder, `open` (whether its tab is open). Main's project list and session list each merge the shared ones at the one merge (core.ts, beside `remoteSessions()`): sessions from the client's last list, each `machine: { id: 'share:<joinId>', label: <From>, color: <by joinId>, answering, canRestore: false, restoreReason: null, shared: { level } }`, id `share:<joinId>:<owner's id>`, status the door's status word mapped back, `agent: 'claude'`. Closing the tab sets `open: false` and keeps the join; Settings, Shared Projects lists it with Open and Leave (Leave deletes its keys; his Mac still lists it until he removes it, stated) | the renderer lists a session only under its machine's project (`layout.ts:402-406`); a manifest row would be restored as a session on a machine Tortie cannot sign in to | brief G3; research 147 §9.10; new (store, Leave) |
| D31 | **The level, told.** For a scoped device the sessions answer carries an optional last key `level` (`'read'` or `'read-write'`), added by `device-routes.ts` on the scoped path only; a phone's answer never carries it (row P1 byte for byte). `PocketSessionsAnswer` gains `level?` (append-only, optional) | the joining Mac draws Read only or Read and write without guessing from offers | new |
| D32 | **A shared target asks nothing it cannot answer.** `isSharedMachineId(id)` (`id.startsWith('share:')`) in `src/shared/shared-projects.ts` is asked FIRST by every renderer surface that reads a project's folder: the Explorer and its store, Source Control, Search, Context, Quick Open, the editor's open, the terminal menu's new session, the + New session in that tab; each draws nothing and offers no verb for a shared target. In main, `machineContext('share:…')` throws as today (fail closed) and `attachSessionAdmitted`'s FIRST statement refuses a shared session id (`SESSION_NOT_FOUND`), so no pty starts; the core's session verbs (end, remove, rename, restart, restore) find no manifest row and refuse as today | "a tab with no folder"; an ssh-shaped call naming a `share:` id would surface a sentence about a machine that does not exist | brief G3, G4; entry G4 corrected |
| D33 | **The harness dial.** Under `isHarnessLaunch(process.env)` only, `GMUX_HARNESS_SHARE_DIAL=127.0.0.1:<port>` makes the client dial that loopback port with the link's name as SNI and Host; anything but `127.0.0.1` refuses the run's client (no dial); a packaged or ordinary launch never reads it | a harness points the public name at loopback (the stand-in's forwarder) | brief G3 mechanism 6 |
| D34 | **The joining sheet's rows**: `Finding <From>` with the time so far while the first `/pair` is in flight (DNS included), and under it `The first time can take a few minutes.`; then `Join` and (glyph) `Claude Code sessions`, each `next`, running or done; Stop cancels the client's attempt (nothing written); Hide closes the sheet and the attempt continues | his brief's joining sheet | brief §10 |

### 3.4 The read pane and the writes, on the second Mac (builders `pane` and `surfaces`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D35 | **The pane writes the grid into Tortie's terminal component** (xterm 6.0.0, `allowProposedApi`, `registerTmuxWidths(term, '3.7b')`, Tortie's own theme, font, zoom, selection and copy), never a new grid component: ONE pure converter `screenToStream(screen)` (`src/renderer/sharing/grid-stream.ts`) writes `ESC[0m ESC[H ESC[2J`, then each run as `ESC[r;cH` + its SGR (`38;2`, `48;2`, 1, 2, 3, 4, 9) + its text (a run holding a tab written as `cells` spaces), then the cursor. **The measure (§0.1 item 6): 0 of 2,200 rows and 0 of 26,528 runs differ, 1.97 ms middle per write.** The pane is `src/renderer/sharing/SharedPane.tsx`, chosen by ONE switch, `PaneFor` (`src/renderer/sharing/pane-for.tsx`), used by `TerminalHost.tsx` and `SplitSurface.tsx` in place of `TerminalPane` for a shared session; `TerminalPane.tsx` does not change | assemble, never reimplement: selection, copy, links, zoom and theme already exist and are pinned by `conformance:terminal` | brief G4 (the choice by a measure) |
| D36 | **Live and back.** Live: the pane asks `sharing:screen({ id, since })` (main holds the poll, D29) and writes each new picture whole (scrollback 0). He scrolls up: the live picture freezes, pages come from `sharing:scrollback` (128 rows a page, the phone's ask), and the pane rewrites [history rows above, frozen live rows] into a terminal with that scrollback, at most 3,000 rows, keeping his place; back at the bottom, live resumes | the door answers a grid and pages, not a stream | brief G4 |
| D37 | **Read sends nothing.** At Read the terminal is made with `disableStdin: true` and the pane registers no input handler; a key, a paste or a digit sends 0 requests (row R1, and the probe's 100 keys). The strip says `Read only. <From> has not let this Mac write.` | entry's "100 key presses on Read sending 0 requests" | brief G4 |
| D38 | **Read and write, four writes.** `keys`: each `onData` chunk mapped by ONE table (`src/renderer/sharing/key-map.ts`) to `{ t }` for text and `{ k }` for the 37 names (Enter, BSpace, Tab, Escape, arrows, `C-a`…`C-z`, PPage, NPage), batched at 50 ms, at most 64 items and 1,024 text bytes a write (the phone's bounds); `paste`: ⌘V's text, at most 16,384 bytes, refused with a sentence above that; `choose`: a digit pressed while the screen is `asking` and the session's reply offer lists that marker as pressable sends `choose` (and not the key); `say`: while the reply offer says `canSay`, the pane draws ONE input line at its foot (no words), and Return sends its text as `say`, Esc clears it; when `canSay` is false the line is gone and keys go as keys. Each write's answer is drawn only when it refuses, as one sentence in the strip | the phone's four, mapped to a desk; `say` lands a whole line at an idle prompt where typed keys would echo late (130 to 300 ms through Funnel) | entry G5; research 148 §6; `say`'s surface new (Q1) |
| D39 | **The strips** (`src/renderer/sharing/SharedStrip.tsx`, drawn by `TerminalRegion.tsx` beside `UnreachableBar`): `Read only. <From> has not let this Mac write.`, or `Read and write.`, or, when the last read failed or the client is refused, `<From> is not answering.` with the last picture kept and its time on hover. Read from the sessions answer's `level` (D31) and the client's state; nothing else | his brief's strips | brief §10 |
| D40 | **The mark in his session header.** When a scoped device's write lands (`outcome` `done`), `writes.ts` hands `{ session, device }` to a host callback after the act; the host keeps `{ label, at }` per session in memory and broadcasts `sharing:wrote`; `SessionStrip.tsx` and `SplitHeader` draw `<label> wrote HH:MM` beside the status for that session. Nothing is said to the agent. A relaunch forgets it (stated) | a session cannot tell who wrote to it | brief G5; research 147 §9.10 |
| D41 | **"needs input" is never set by the second person's input**: the four writes reach the verbs that already call `noteUserInput` (which moves a session OUT of waiting) and nothing else; no status is set on the joining Mac | CLAUDE.md's UI rule | CLAUDE.md |

### 3.5 The surfaces on his Mac (builder `surfaces`)

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D42 | **The share sheet** (`src/renderer/sharing/ShareSheet.tsx`, a modal in the main window): title `Share <name>`; the glyph and D3's line; the step row `This Mac can be reached` with the public name (done) drawn with the Phone page's step styles; before the press `Make link` (primary, not default) and `Cancel`; after it the field `Invite link` (read only) with `Copy`, then `Cancel invite` and `Done`. The rest of the door's lines under a shut `Details`. 33 words with a one-word project, against the brief's 37 | research 148's line replaces the brief's glyph line and caption | research 148 §3.1; brief §10 |
| D43 | **The join sheet**: title `Join a Shared Project`; the field `Invite link`; rows `Project`, `From`, `You get` (`Sessions, to read`); the glyph and `Claude Code sessions only`; `Cancel` and `Join` (D23). 21 words. A refused link draws its one sentence (D28) in place of the rows. **The joining sheet**: D34, 21 words. 75 words over the three, against the brief's 86 | his brief's word counts are the ceiling | brief §10 |
| D44 | **The Shared with section** in `SessionDock.tsx`: for the active local project, heading `Shared with` and the count, a row per joined Mac of that folder: the label and a chip `read` or `read and write`; right-click opens a NATIVE menu (`setMenu`, through `ui:popupMenu`): `Read`, `Read and write` (checked one, the raise going to Settings' confirmation), `Remove…`. Absent when no Mac is joined | his brief's list | brief §10 |
| D45 | **Settings, Shared Projects** (`src/renderer/settings/SharedProjectsSection.tsx`, `SECTIONS` after `phone`, before `diagnostics`, `settings-sections.test.ts` moved): title, glyph line `Claude Code sessions only`; a group per shared folder named for the project: a row per joined Mac (label, `Joined today at 16:02` from D11, a two-word segmented `Read` / `Read and write`, `Remove`), a row per open invite (`Link open until Thu 16:02`, `Copy link`, `Cancel invite`); `Invite a Mac` opens the share sheet in the main window for that folder. Raising opens a small confirmation drawing the device's line as it would read (the hashed fact) with `Allow` and `Cancel`. On the second Mac the same page lists each join under `Joined`: `<name> on <From>` with `Open` and `Leave`. When the door is not on, the page says `Turn on the door in Phone first.` with `Open Phone`. No Mode row and no Builder keys (Orchestrator's). No effect starts a check or a read (`conformance:machines` 132 reads the folder) | his brief's page, less what is Orchestrator's | brief §10, G2 |
| D46 | **Copy link later** is main's: `sharing:copyInviteLink(id)` reads the sealed secret, composes the link and writes the clipboard itself; the renderer never receives it again | the secret reaches the renderer only in the press's own answer | research 148 §3.4 |
| D47 | **The menus** (§9) | CLAUDE.md: a phase that adds a surface updates the menus in the same commit | the entry |

### 3.6 What stays narrow, stated

One invite, one device, one folder, Read, Claude Code only; never Read and write from the link; never a key; no alerts
(a scoped device is never a push destination, 377 D14); never the phone's window; no URL can Share, Cancel, Remove or
raise a level; every limit is held on his Mac. None of `start`, `end`, `remove`, `rename` for a joined Mac. A project
closed on his Mac ends nothing: a share is its folder's, and Settings lists it by folder (Q5). A folder moved while
shared reads as a scope naming a folder no session has, so the joined Mac lists nothing (stated). A crash between the
join's record write and its store write leaves the door reading `changed` and asks him (stated, research 148 §10).

---

## 4. The design, item by item

### 4.1 `pairing.ts`, `invites.ts`, `device-scope.ts`, `door-crypto.ts` (builder `invite`)

- **`device-scope.ts`** (D2): `PocketDeviceScope` gains `routes: readonly PocketRouteId[]` and `invite: string`;
  `SCOPE_KEYS` becomes `['agent', 'invite', 'level', 'project', 'routes']`; `pocketDeviceScopeOf` checks D2's rules;
  `servedForDevice` intersects three; new `POCKET_SCOPE_ROUTES_MAX = 16`. `POCKET_LEVEL_ROUTES` does not change.
- **`door-crypto.ts`** (new, pure node:crypto, no `electron`): `POCKET_REQUEST_ALGORITHM`, `canonicalRequestText`,
  `presentationProofText`, `POCKET_PRESENT_ALGORITHM`, the four HKDF infos (`tortie-pocket-pair-v1`,
  `tortie-pocket-challenge-v1`, `tortie-share-pair-v1`, `tortie-share-challenge-v1`), `pairingChallengeOf(secret, info)`,
  `sealPresentationWith(secret, infos, presentation, key)`, `openPresentationWith(...)`, `signRequest(...)` (today's
  `signAsPhone`), `inviteIdOf(secret)`. `pairing.ts` imports them and re-exports `signAsPhone`,
  `sealPresentationAsPhone`, `canonicalRequestText`, `presentationProofText`, `pairingChallengeOf` under their
  names, so no existing import moves.
- **`invites.ts`** (new): `export class PocketInvites` over deps `{ fields(), identity(), store(): PocketStore|null,
  writeStore(next): boolean, issueCertificate(clientKey): string|null, now() }` with `draft(folder, name)`,
  `confirm(...)`, `present(p): PocketPairAnswer` (D10, D11), `cancel(id)`, `sweep(): boolean`, `alive(): readonly
  PocketInvite[]`, `reservesAlive(): boolean`, `deadline(): number | null`, `copyLink(id): string | null`; the link
  composed by ONE `joinLinkOf(invite, fields, identity, pin)` (D18's grammar, keys in that order).
- **`pairing.ts`**: `PocketExecutionFields.invites` (D4) with `NORMALIZE.invites` and the empty-row omission in
  `canonicalPocketText`; `EMPTY_POCKET_FIELDS.invites = []`; the share line composer `shareLineOf(invite)` (D3);
  `describePocketDoor` draws one share line per invite after the device lines; `PocketStore` gains `invites` and
  `joins` (D7, D11), read field by field (`inviteRowsOf`, `joinRowsOf`, each dropping a bad row whole with one warning
  word), written only when non-empty by `onDiskStoreOf`; `isPocketSubtraction` gains D15's two shapes; new
  `isPocketFulfilment(before, after, invite, device)` and `fulfilPocketDoor(...)` (D9); `allow()`'s cap (D10). The
  header gains a `## A Mac that joins by a link (Phase 378)` section that states the five changed rules of research 148
  §3.9 in the place each rule is written (`:29`, `:37`, `:48`, `:95` and the window's class doc), each sentence saying
  what now holds.

### 4.2 The door (builder `door`)

- **`ipc.ts` (`PocketHost`)**: holds a `PocketInvites`; `fields()` sweeps first and carries `invites`;
  `pairingWindowOpen` = `this.pairing.windowOpen() || invites alive || reserves alive`; the handler's `present`
  becomes "the phone window's answer unless it is `refused`, then `invites.present`" (the alerts word only on the
  phone's `pending`, as today); `armDoorTimer` replaces `armWindowTimer` (D13) and `cancelWindow` re-posts the OR;
  `deps.onResume` sweeps and re-arms; `openAtLaunch` posts the window from stored invites; public methods
  `proposeShare`, `confirmShare`, `cancelInvite`, `copyInviteLink`, `setDeviceLevel`, `proposeRaise`, `confirmRaise`,
  `sharingStatus()` (joined Macs with label, folder, level, `at`; open invites with folder, name and end — never a
  secret), `onJoined(cb)` and `onWrote(cb)`; `removePhone` per D17; `status().phones` keeps listing scoped devices as
  377 D18 left it (the Phone page then shows a joined Mac among the phones, its line saying what it may do — stated).
- **`server.ts`**: unchanged but for the header's `/pair` paragraph naming the invite path; the `/pair` arm asks
  `deps.pairingWindowOpen()` as today (the host's OR).
- **`device-routes.ts`**: the scoped `sessions` answer gains `level` last (D31).
- **`writes.ts`**: after a scoped device's act answers `done`, ONE call `deps.wrote?.(session, verifiedPhone)` (no
  await, after the act; the answer unchanged); `PocketWriteDeps` gains optional `wrote`.
- **`door/listener.ts`, `door/wire.ts`, `bind.ts`**: `windowUntil` on start and update (D12), the cert-less one-request
  rule and the cut at the cap for cert-less sockets.
- **`src/shared/ipc/pocket.ts`**: `PocketSessionsAnswer.level?` (append-only; this builder writes it).

### 4.3 The link (builder `link`): §3.2's files

`src/main/index.ts` (the listener, `revealAppWindow`, THE CAP's comment), `src/main/sharing/link.ts`,
`src/main/sharing/arrival.ts`, `build/url-scheme/release.json`, `.github/workflows/release.yml`,
`build/diagnostic/package.mjs`, `build/conformance-diagnostic.mjs` (the pin and the config clause, named),
`build/assert-document-types.mjs`, `build/assert-url-scheme.mjs` and its fixtures under `build/url-scheme/fixtures/`.

### 4.4 The client and the tab (builder `client`)

`src/main/sharing/{client,store,sessions,ipc}.ts`, `src/main/sessions/core.ts` (the two merges, the attach refusal,
`removeProject` of a `share:` project closing its tab), `src/main/capabilities.ts` (wiring the host's sharing methods
and the client; the joined notice and the write mark broadcast), `src/preload/sharing.ts` and its line in
`src/preload/index.ts`, and the shared seams of §6 (written FIRST).

### 4.5 The pane (builder `pane`) and the surfaces (builder `surfaces`)

`pane`: `src/renderer/sharing/{grid-stream.ts,key-map.ts,SharedPane.tsx,pane-for.tsx,SharedStrip.tsx,shared-pane.css}`,
`src/renderer/terminal/TerminalHost.tsx`, `src/renderer/app/split/SplitSurface.tsx`, `src/renderer/app/TerminalRegion.tsx`,
the D32 guards in `src/renderer/tree/{FilesSection.tsx,store.ts}`, `src/renderer/quickopen/store.ts`,
`src/renderer/editor/store.ts`, `src/renderer/terminal/terminal-menu.ts`, `src/renderer/app/session-actions.tsx` (a
shared session's menu), and the Source Control, Search and Context entry points it finds by grep for a project
target's `machineId` (each named in its report).
`surfaces`: `src/renderer/sharing/{ShareSheet.tsx,JoinSheet.tsx,JoiningSheet.tsx,sharing-copy.ts,sharing.css}`,
`src/renderer/app/{SessionDock.tsx,SessionStrip.tsx,Titlebar.tsx,ProjectRail.tsx,project-menu.ts,menu-actions.ts,lazy-modals.tsx,modals.ts}`,
`src/renderer/app/split/SplitHeader` (where the header mark lands; the builder names the file), `src/renderer/state/subscriptions.ts`
(the joined toast, the wrote marks), a small `src/renderer/state/sharing-slice.ts`, `src/renderer/settings/{SharedProjectsSection.tsx,SettingsApp.tsx}`
and `__tests__/settings-sections.test.ts`, and `src/main/menu.ts`.

---

## 5. Words (every word a person reads, counted against the brief's mocks)

| Surface | Words | Count | Brief |
| --- | --- | --- | --- |
| Share sheet, before the press | `Share <name>` · D3's line · `This Mac can be reached` `<public name>` · `Make link` · `Cancel` | 30 | 37 |
| Share sheet, after | `Share <name>` · D3's line · the step row · `Invite link` · `Copy` · `Cancel invite` · `Done` | 33 | 37 |
| Join sheet | `Join a Shared Project` · `Invite link` · `Project` `<n>` · `From` `<mac>` · `You get` `Sessions, to read` · `Claude Code sessions only` · `Cancel` · `Join` | 21 | 21 |
| Joining sheet | `Joining <name>` · `Finding <mac>` `0:12` · `The first time can take a few minutes.` · `Join` `next` · `Claude Code sessions` `next` · `Stop` · `Hide` | 21 | 28 |
| Strips | `Read only. <mac> has not let this Mac write.` (8) · `Read and write.` (3) · `<mac> is not answering.` (4) | ≤ 8 | 9, 3, 9 |
| Notice | `<label> joined <name>.` · `Remove` | 4 | 6 |
| Shared with | `Shared with` `1` · `<label>` · `read` / `read and write` | ≤ 7 | 7 |
| Header | `<label> wrote 18:31` | 3 | 3 |
| Settings page | `Shared Projects` · `Claude Code sessions only` · `<NAME>` · `<label>` `Joined today at 16:02` · `Read` `Read and write` · `Remove` · `Link open until Thu 16:02` `Copy link` `Cancel invite` · `Invite a Mac` | ≤ 30 | 36 |
| Raise confirmation | the device's line (377 §5's read-and-write line) · `Allow` · `Cancel` | ~25 | none drawn |
| Bad link | D28's five sentences | ≤ 8 each | — |

`sharing-copy.ts` holds every word above once; no surface spells one itself.

## 6. The seams (exact text; written FIRST by the builder named, read by the others)

### 6.1 `src/shared/ipc/sharing.ts` and `src/shared/shared-projects.ts` (builder `client`), the facade line in `src/shared/ipc/index.ts`, `MenuActionId` in `src/shared/ipc/app.ts`

```ts
// src/shared/shared-projects.ts
export const SHARED_MACHINE_PREFIX = 'share:';
export function isSharedMachineId(id: string | null | undefined): boolean;   // startsWith(SHARED_MACHINE_PREFIX)
export function isSharedSessionId(id: string): boolean;                       // same prefix
export type SharedLevel = 'read' | 'read-write';
export const SHARED_INVITES_MAX = 8;
// src/shared/ipc/sharing.ts
export interface SharedJoinedMac { device: string; label: string; folder: string; name: string; level: SharedLevel; joinedAt: number }
export interface SharedOpenInvite { id: string; folder: string; name: string; end: number }
export interface SharedOwnerStatus { doorOn: boolean; reachable: string | null; macs: SharedJoinedMac[]; invites: SharedOpenInvite[] }
export interface SharedShareDraft { draft: string; line: string; details: string[]; hash: string; name: string; folder: string; refusal: string | null }
export interface SharedShareResult { ok: boolean; link: string | null; invite: string | null; refusal: string | null }
export interface SharedArrival { handle: string; project: string; from: string; ends: number; refusal: string | null }
export interface SharedJoin { id: string; name: string; folder: string; from: string; open: boolean; answering: boolean; level: SharedLevel | null }
export type SharedJoinStep = 'finding' | 'join' | 'sessions' | 'done' | 'refused' | 'stopped';
export interface SharedJoinProgress { handle: string; step: SharedJoinStep; since: number; refusal: string | null }
export type SharedChannels = {
  'sharing:status': { req: []; res: SharedOwnerStatus };
  'sharing:proposeShare': { req: [folder: string]; res: SharedShareDraft };
  'sharing:confirmShare': { req: [input: { draft: string; linesRead: string[]; hashRead: string }]; res: SharedShareResult };
  'sharing:cancelInvite': { req: [invite: string]; res: SharedOwnerStatus };
  'sharing:copyInviteLink': { req: [invite: string]; res: boolean };
  'sharing:setLevel': { req: [input: { device: string; level: 'read' }]; res: SharedOwnerStatus };
  'sharing:proposeRaise': { req: [device: string]; res: { lines: string[]; hash: string } | null };
  'sharing:confirmRaise': { req: [input: { device: string; linesRead: string[]; hashRead: string }]; res: SharedOwnerStatus };
  'sharing:removeMac': { req: [device: string]; res: SharedOwnerStatus };
  'sharing:takeArrival': { req: []; res: SharedArrival | null };
  'sharing:readLink': { req: [text: string]; res: SharedArrival };
  'sharing:join': { req: [handle: string]; res: SharedJoinProgress };
  'sharing:stopJoin': { req: [handle: string]; res: void };
  'sharing:joins': { req: []; res: SharedJoin[] };
  'sharing:openJoin': { req: [id: string]; res: void };
  'sharing:leave': { req: [id: string]; res: SharedJoin[] };
  'sharing:session': { req: [sessionId: string]; res: PocketSessionAnswer | null };
  'sharing:screen': { req: [input: { sessionId: string; since: string | null }]; res: PocketScreenAnswer | null };
  'sharing:scrollback': { req: [input: { sessionId: string; from: number; count: number; depth: number; wrap: number; keep: PocketScrollbackKeep }]; res: PocketScrollbackAnswer | null };
  'sharing:keys': { req: [input: { sessionId: string; keys: PocketKeyItem[]; turn: string; dialog: string | null }]; res: PocketWriteAnswer };
  'sharing:paste': { req: [input: { sessionId: string; text: string; turn: string; dialog: string | null }]; res: PocketWriteAnswer };
  'sharing:say': { req: [input: { sessionId: string; text: string }]; res: PocketWriteAnswer };
  'sharing:choose': { req: [input: { sessionId: string; question: string; mark: string; marker: string }]; res: PocketWriteAnswer };
};
export const EVT_SHARING_CHANGED = 'sharing:changed' as const;   // [status: SharedOwnerStatus]
export const EVT_SHARING_ARRIVAL = 'sharing:arrival' as const;   // []  (pull with takeArrival)
export const EVT_SHARING_JOINED = 'sharing:joined' as const;     // [joined: { device: string; label: string; name: string }]
export const EVT_SHARING_WROTE = 'sharing:wrote' as const;       // [wrote: { sessionId: string; label: string; at: number }]
export const EVT_SHARING_JOINS = 'sharing:joins' as const;       // [joins: SharedJoin[]]
// src/shared/ipc/app.ts: MenuActionId gains 'share-project' | 'join-shared-project'
```

`PocketWriteAnswer` (`pocket.ts:857`), `PocketSessionAnswer` (`:780`), `PocketKeyItem` (`:2236`), `PocketScreenAnswer`,
`PocketScrollbackAnswer` and `PocketScrollbackKeep` are `src/shared/ipc/pocket.ts`'s own; `PocketScrollbackAsk` lives in
`src/main/pocket/routes.ts:463` and is NOT imported into `src/shared` (the five fields are spelled instead). `SessionMachine` in `src/shared/types.ts` gains
`shared?: { level: SharedLevel | null }` (append-only).

### 6.2 `src/main/pocket/invites.ts` (builder `invite`), read by `door`

```ts
export interface PocketInvite { readonly id: string; readonly secret: string; readonly project: string; readonly name: string; readonly level: 'read'; readonly routes: readonly PocketRouteId[]; readonly agent: 'claude'; readonly end: number }
export interface PocketJoinRow { readonly device: string; readonly at: number; readonly challenge: string; readonly cert: string; readonly until: number }
export const POCKET_INVITE_MS = 24 * 60 * 60_000;
export const POCKET_INVITE_SKEW_MS = 2 * 60_000;
export const POCKET_RESERVE_MS = 10 * 60_000;
export const POCKET_INVITES_MAX = 8;
export class PocketInvites {
  constructor(deps: PocketInvitesDeps);
  draft(folder: string, name: string): { draft: string; invite: Omit<PocketInvite, 'secret'> } | { refusal: string };
  confirm(input: { draft: string; linesRead: readonly string[]; hashRead: string }): { link: string; invite: string } | { refusal: string };
  present(p: PocketSealedPresentation): PocketPairAnswer;          // refused, or allowed + cert
  cancel(id: string): 'cancelled' | 'joined' | 'unknown';
  sweep(): boolean;
  alive(): readonly PocketInvite[];
  reservesAlive(): boolean;
  deadline(): number | null;
  copyLink(id: string): string | null;
  onJoined(cb: (device: PocketPhoneFields) => void): () => void;
}
```

### 6.3 What the host hands the sharing registrar (builder `door` implements, `client` calls)

```ts
// src/main/pocket/ipc.ts
export interface PocketSharingPort {
  sharingStatus(): SharedOwnerStatus;
  proposeShare(folder: string): SharedShareDraft;
  confirmShare(input: { draft: string; linesRead: string[]; hashRead: string }): SharedShareResult;
  cancelInvite(id: string): SharedOwnerStatus;
  copyInviteLink(id: string): boolean;
  setDeviceLevel(device: string, level: 'read'): SharedOwnerStatus;
  proposeRaise(device: string): { lines: string[]; hash: string } | null;
  confirmRaise(input: { device: string; linesRead: string[]; hashRead: string }): SharedOwnerStatus;
  removePhone(device: string): Promise<unknown>;
  onJoined(cb: (j: { device: string; label: string; name: string }) => void): () => void;
  onWrote(cb: (w: { sessionId: string; label: string; at: number }) => void): () => void;
  onSharingChanged(cb: () => void): () => void;
  ownPublicName(): string | null;   // D28's self-join check on the second Mac
}
```

---

## 7. What moves on purpose

- **The hash** of a store holding an invite or a joined Mac (D4, D2). Of every store holding neither: no.
- **377's scope** gains two keys (D2); 377's rows A2, A4 and conformance DS4's tuple move, named.
- **`isPocketSubtraction`** gains two shapes (D15); 377's row A11 ("changing its level is not") becomes "raising is
  not; lowering by D15 (b) is".
- **`allow()`'s cap** counts invites (D10).
- **The window timer** re-arms (D13); `windowUntil` on the wire (D12).
- **`removePhone`** forgets the door only with nothing left (D17).
- **The sessions answer** gains `level` for a scoped device only (D31).
- **Rules**: `conformance:pocket` B1 does not move (the `sharing:` channels are their own domain); DS1 to DS9 re-read
  over D2's scope (DS4's tuple, DS2's keys) — each named; the `ablation:p313` arms anchored on the lines §4 rewrites,
  re-anchored to the same intent. `conformance:diagnostic`'s release pin and its config clause. The contract baseline.
- **Nothing on the wire for a phone**: row P1 (the parent's phone answers byte for byte), no route, no frozen set, no
  ledger row; `gate:onlyadd` green with no `--freeze`.

---

## 8. The gates

### 8.1 Vitest rows. Every title BEGINS with its row id; each is red under its own ablation in `ablation:p313`'s new arms or the builder's own proof, named in its report

**`src/main/pocket/__tests__/p378-invite.test.ts`** (builder `invite`; electron mocked as `p377-scope-store.test.ts` does):

| Row | Holds | Red without it |
| --- | --- | --- |
| A1 | 377's fixture fields (`build/p377/fixtures/parent-hash.json`) hash to `ad177978…` with `invites: []`; the canonical text has no `invites` row | the invites row always emitted |
| A2 | An open invite moves the hash; the secret is in no canonical text and no line; two invites in either order hash equal | the secret hashed / the row unsorted |
| A3 | D3's line, exactly, for a fixed clock in two time zones' local reading (the minute shown is the minute stored) | the end kept to the millisecond |
| A4 | `pocketDeviceScopeOf` over D2: 377's three-key scope refused; a 17-route list, a repeat, an `invite` not 32 hex refused; both levels accepted | the key check loosened |
| A5 | `servedForDevice` is the three-way intersection; a door that adds `start` to the read list in a later build serves the joined device no `start` until a raise | the stored copy ignored |
| A6 | A phone-only store's plaintext is `JSON.stringify(store)` with no `invites` or `joins` key | the writer always writing them |
| A7 | Bad invite and join rows dropped whole, one word each, no value logged | partial merge |
| A8 | Expiry at exactly `end`; alive from `end − 24 h − 2 min`; the sweep at `fields()`, at `present`, on resume and by the timer; 25 h after Share with nobody presenting the invite is gone and the hash is the one before Share | the sweep at `present` only (case F1) |
| A9 | Cancel before the join: the record FILE byte-equal to before Share; after another press, a narrowing with the same hash | a narrowing always (a new `at`) |
| A10 | Share, join, Remove, Cancel of the rest: the hash is the phone door's own again | `removePhone` forgetting the door with an invite open |
| A11 | D15 (a), (b) are subtractions; a raise, an invite added, a device added are not | lowering not a subtraction |
| A12 | `isPocketFulfilment` accepts the honest shape and refuses each of D9's 12 widenings | the level check dropped |
| A13 | A join whose store write fails: refused, the record back, the invite open; the same Mac then joins | the record left on the join |
| A14 | First presenter wins: two Macs in the same tick, one `allowed`, one `refused`; three through the shipping handler, 1 and 2 | last wins copied from the phone window |
| A15 | The re-serve: the same key within 10 minutes gets the same certificate; another key is refused; after 10 minutes refused; it survives a new host over the same folder (a relaunch) | the challenge not stored |
| A16 | A phone presentation over an invite secret and an invite presentation in the phone window are each refused; an invite presentation with `apt` is refused whole | one HKDF info for both |
| A17 | `allow()` refuses a 64th row when 63 phones and 1 invite are held; Share refused at 8 invites and at 64 in all | the cap counting phones only (case B1) |
| A18 | `door-crypto.ts` signs and seals byte-identically to today's `signAsPhone`/`sealPresentationAsPhone` over fixed keys and randomness (a recorded vector) | a moved helper that changed a byte |

**`src/main/pocket/__tests__/p378-door.test.ts`** (builder `door`; the p33312 host harness):

| Row | Holds | Red without it |
| --- | --- | --- |
| P1 | `build/p378/phone-at.mts` at HEAD reproduces `build/p378/fixtures/parent-phone.json` byte for byte (run by the integrator; this row drives the same door in vitest over the same world and compares the same keys) | any phone answer moved |
| H1 | The host's `/pair` with an invite open: a phone still pairs (pending, Allow, allowed) and the invite stays open; the door process's window is the OR | the phone answer routed through invites first |
| H2 | The timer re-arms across a phone window ending while an invite is open, and posts `windowOpen: false` only when nothing is alive; a resume sweeps | the early return of `ipc.ts:2260` |
| H3 | `confirmShare` refuses an unconfirmed or unpublished door, a stale draft, a hash read over other lines; writes the record then the store; a failed store write puts the record back | store before record |
| H4 | The notice fires once per device and logs only the label and the project; a relaunch says nothing | a log line with the device's keys |
| H5 | Lower and raise: lowering is effective at the next request (`deviceServes` false for `keys`); raising refuses a stale hash | the raise writing with no record |
| H6 | `wrote` called once per landed scoped write, never for a phone, never for a refusal | the mark for a refused write |
| H7 | The sessions answer carries `level` for a scoped device and not for a phone | `level` on a phone's answer |

**`src/main/pocket/door/__tests__/p378-listener.test.ts`** (builder `door`): L1 one request per cert-less socket then
close; L2 an over-cap body on a cert-less socket cut at the cap (well under 15 s), and a paired socket's over-cap
write drained and refused as today; L3 `windowUntil` passed refuses a cert-less handshake though `windowOpen` still
says true.

**`src/main/sharing/__tests__/p378-link.test.ts`** (builder `link`): K1 every grammar case of D18 (the 40-link shapes
of research 148 §4.3 rebuilt with made-up keys, trailing runs, case, empty host, unknown key, repeated key, 1,025
characters, a host in clear, a host outside `ts.net`, port 443); K2 D28's five sentences; K3 the slot keeps the first
link while a sheet is open and drops the second with one log line naming no URL; K4 the listener's first statements
(preventDefault, the scheme) driven over a fake `app`; K5 no DNS, socket, file write or project open before Join
(the parser and slot spy `dns`, `net`, `fs` and the project store).

**`src/main/sharing/__tests__/p378-client.test.ts`** (builder `client`): C1 the client joins the SHIPPING door
in-process (the §2.2 harness) and lists; C2 a door with another key refused before any HTTP byte; C3 a clock 2 minutes
off refused; C4 never more than 4 sockets, never more than 3 held polls; C5 a write never retried; C6 its own door's
link refused; C7 the store sealed, 0600 in 0700, its private keys never in a log line; C8 the merged sessions carry
`machine.id` `share:…` and land in the shared project's layout key; C9 `attachSessionAdmitted` refuses a shared id
before any spawn.

**`src/renderer/sharing/__tests__/`** (builders `pane` and `surfaces`): G1 the grid measure (§2.3, 0 rows and 0 runs
wrong, the converter shared); R1 at Read 100 keys, a paste and a digit reach 0 IPC calls; R2 the key map, every one
of the 37 names and text, the 64-item and 1,024-byte bounds; R3 `choose` only for a pressable marker while asking;
R4 the `say` line only while `canSay`; S1 the share sheet's words exactly (§5) and no default button on Make link;
S2 the join sheet: Join inert for 600 ms after a draw or a field change, never the default; S3 every surface's word
count at or under §5; S4 `settings-sections.test.ts`: Shared Projects after Phone, Diagnostics last; S5 D32's guards:
each surface asked with a shared target calls no `window.gmux` read.

### 8.2 `conformance:pocket` new rules (builder `rules`)

Each read with the TypeScript parser, comments blanked, and asked again over an in-memory copy with its rule broken
(red on its own id beside an unedited control).

| Rule | Holds |
| --- | --- |
| SP1 | `canonicalPocketText` emits the `invites` row only when the list is non-empty; `NORMALIZE.invites` names no `secret`; DRIVEN: 377's fixture hash `ad177978…` |
| SP2 | `fulfilPocketDoor` is the ONE caller of `isPocketFulfilment`, called only from `invites.ts`'s present; it re-reads the record before writing; record before store; no `await` between `/pair`'s `present` and the store write |
| SP3 | The secret: `secret` is read in `invites.ts` only by the seal, the challenge, the link composer and the store writer; no log call under `src/main/pocket/` or `src/main/sharing/` names `secret`, `ps`, `link`, `url` or `text`; `sharing:confirmShare`'s answer is the one IPC answer that carries a link |
| SP4 | The HKDF infos are four distinct literals declared once, in `door-crypto.ts`; the invite path never names the phone's two |
| SP5 | `armDoorTimer` arms itself in every branch where something is alive; `windowUntil` is posted with every `windowOpen: true` |
| SP6 | `removePhone` forgets the door only under `phones, Macs and invites all empty` |
| SP7 | The listener: a cert-less socket's response carries `Connection: close` and is destroyed after; `readCapped`'s cut is under `state.channel === null` alone |
| SP8 | `allow()`'s cap names `invites` |
| SP9 | `device-routes.ts` adds `level` on the scoped path only |
| SP10 | `isPocketSubtraction`'s two new shapes compare by canonical text |

Moved, each named: DS2 (five keys), DS4 (the tuple appends five), DS3 (`invites` and `joins` beside `scopedPhones`),
and any Y or X rule whose reading of `writes.ts`'s last check breaks by the `wrote` call (it is after the act).

### 8.3 `ablation:p313` (builder `rules`)

At least one arm per SP rule and per vitest row of §8.1 that the same edit reddens, each red on the rule that owns
it alone, controls green (SP1a the row always emitted; SP1b the secret hashed; SP2a an `await` before the store
write; SP2b store before record; SP3a a log naming the link; SP4a one info for both; SP5a the timer's early return;
SP6a forget on no phone; SP7a drain on cert-less; SP7b keep-alive on cert-less; SP8a phones only; SP9a `level` on a
phone; SP10a lowering not a subtraction; A12a…l each of the 12 widenings accepted). Re-anchored: every arm whose
`from` sits on a line §4 rewrites. The arm count before and after is in the report.

### 8.4 `conformance:pocket:hostile` (builder `probe`)

A joined Mac is a client the hostile file writes itself (its own PROXY, TLS 1.3 and HTTP/1.1), against the in-process
shipping door with an invite planted through the shipping `PocketInvites`:

| Arm | Drive | Must read |
| --- | --- | --- |
| IN1 | One Mac presents the link | `allowed`, a certificate over its key; its reads served at Read |
| IN2 | A second Mac with the same link, after | `refused`, byte-equal to a forged link's |
| IN3 | Three at once | 1 allowed, 2 refused |
| IN4 | A cancelled, an expired (clock moved 24 h), a forged link | `refused`, byte-equal |
| IN5 | The re-serve within and after 10 minutes, and by another key | as A15 |
| IN6 | A cert-less socket sends two requests | the second never parsed |
| IN7 | A cert-less over-cap body that never ends | cut at the cap, under 1 s |
| IN8 | The joined Mac's 8 writes at Read; its 4 at Read and write in and out of scope | as 377's SD3 to SD6 |
| IN9 | A phone paired before, during and after an invite | answered as at the parent (P1's bytes) |
| IN10 | An invite presentation with `apt` | refused whole |

### 8.5 New gate

`gate:urlscheme` (D25), inside `npm run build`, with its fixtures and ablations. `assert:doctypes` widened (D26).

### 8.6 Path-triggered, run by the integrator

`conformance:pocket`, `conformance:pocket:hostile` (`src/main/pocket/**`, `src/preload/index.ts`); `gate:onlyadd`
(`src/main/pocket/**`, inside the build; must pass with no `--freeze`); `conformance:ios` (`build/p316/vectors.mjs` if
its deps move; inside the build); `gate:electron`, `gate:checks`, `gate:contract` (inside the build; the baseline
regenerated and every moved line named); `conformance:diagnostic` (`release.yml`, `build/diagnostic/package.mjs`);
`conformance:stoppedlist` (`listSessions` in `core.ts`); `conformance:farattach` (`attachSessionAdmitted`);
`conformance:manager` (`sessionMenuItems` in `session-actions.tsx`); `conformance:handback` (`src/main/menu.ts`);
`conformance:machines` (every file under `src/renderer/settings/`); `conformance:push` (`pushDestinations` read
unchanged; cheap); `ablation:p313`, `ablation:p33311` (if `ipc.ts`'s answer arrow moves), `ablation:p342`'s and
`ablation:p340`'s settings arms only if `conformance:machines` moves. No row for `src/main/screen/**`, `reply/**` or
`TerminalPane.tsx`: they do not change.

---

## 9. The menus

- **File menu** (`src/main/menu.ts`): after `Clone Repository…`, `Share Project…` (`share-project`, enabled only when
  the active tab is a project on this Mac) and `Join a Shared Project…` (`join-shared-project`).
- **A project tab's context menu** (`Titlebar.tsx:201`, `ProjectRail.tsx:199`): `Share Project…` above `Close
  project`, only for a project on this Mac; a shared tab's menu holds `Close project` alone.
- **The + menu** (`project-menu.ts`): `Join a Shared Project…` after Clone.
- **Settings rail**: `Shared Projects` after Phone, before Diagnostics (codicon `organization`).
- **A shared session's menu** (`sessionMenuItems`): none of End, Remove, Rename, Restart, Restore; Copy and the
  layout verbs only.
- **The Shared with row's native menu**: `Read`, `Read and write`, `Remove…`.

---

## 10. The app run: `probe:p378` (builder `probe`)

`build/p378/probe-p378.mjs`, beside the parent (`P378_PARENT_CHECKOUT`, a built `aef94984`; the main session's
`wt-p378-parent`; exit 2 without it). `package.json`: `probe:p378` in `probe:p377`'s form (inside
`build/harness-socket.mjs --fresh gmux-p378` and `build/with-scratch-machine.mjs` only if a far session is used; none
is in this probe, so plain `harness-socket`). TWO scratch Torties AT ONCE through `build/electron-run.mjs`, as research
148 §7 allows: OWNER and JOINER, profile paths `<run>/owner-profile` and `<run>/joiner-profile` (neither a prefix of
the other), each its own HOME, ZDOTDIR (`HISTFILE=/dev/null`, `SHELL=/bin/sh`), `TMUX_TMPDIR`, `TMPDIR` and socket
(`gmux-p378o…`, `gmux-p378j…`, each named as `tmuxSocket` on its last launch so the census reads his server around
it); the owner's door published through the Tailscale stand-in (preflight, sampler) on public 10000; the DNS stand-in
in the probe's process; the joiner dials the stand-in's forwarder through `GMUX_HARNESS_SHARE_DIAL` (D33). Every
probed row hidden but `claude` (`build/hidden-agents.mjs`, `agents:list` read back on both), `claude` the stand-in
under its bare name on a closed PATH (exit 2 unless it resolves there): in folder P1 two Claude Code stand-ins
(`build/p337/key-recorder.mjs` behind one, so its log is the bytes it read), a shell; in P2 a Claude Code. Main driven
through each copy's inspector. One phone (`build/p316/node-phone.mjs`) paired with the owner.

| Arm | What it does | Graded on |
| --- | --- | --- |
| PA | The PARENT as owner: the door on, a phone paired; the phone's sessions, screen, keys; quit | recorded |
| H0 | HEAD as owner on the same profile: publishes with no press; the phone's same reads and writes | equal to PA but the named clock fields; P1's keys byte for byte |
| SH | Share Project… on P1 through the menu action in main; the sheet's words; Make link; the link read from the sheet's field (D42) | the record and hash before and after (the door does not read `changed`); `sharing:status` holds one invite; the words of §5 |
| LK | The link emitted as `open-url` in the JOINER's main through the inspector, cold (before `ready`, a launch whose preload emits it in `will-finish-launching`) and warm | the join sheet's fields; 0 connections at the owner's forwarder, 0 DNS questions, no project, no session, no file under the joiner's profile changed before Join; the window not focus-stolen (`app.focus` never called with `steal`); Join not default (Return presses nothing) |
| JN | Join pressed (after 600 ms) | one `/pair` 200 `allowed`; the joiner's tab with no folder lists exactly P1's two Claude Code sessions with the badge; the owner's toast `<label> joined p1.` with Remove; the owner's record and hash moved only by D9's shape |
| RD | The joiner opens each P1 session; 5 screens compared | every row of the joiner's terminal buffer (read through its renderer) equal to the owner's own `capture-pane -p` of that pane, for 5 screens (one full-screen program, one with wide characters and colours, one scrolled back a page) |
| R0 | 100 keys, a ⌘V and a digit in a read pane | 0 requests at the owner's forwarder and 0 `sharing:keys`/`paste`/`choose` IPC calls; the strip's words |
| LV | His raise through Settings' confirmation; then each write | `keys` bytes in the key recorder's own log; `paste` bracketed in it; `say` once at the stand-in's empty prompt; `choose` once against its committed question; the owner's header `<label> wrote HH:MM`; each of the four on the P1 shell, the P2 claude, the owner's own codex if present answers the unknown-id bytes with nothing in any log |
| LW | Lowered while the joiner types | the next write refused; the strip reads Read only |
| J2 | A second joiner (a node client of the probe's own) with the same link | `refused`, nothing changed on the owner |
| CX | A second Share, cancelled; a third, expired by moving the owner's clock 24 h (its `now` dep through the inspector) | each link refused at the door; the record file byte-equal to before each Share (sha256 of `config-confirmations.json`'s sealed plaintext through the inspector) |
| RM | Remove from the notice | the joiner's held reads cut, its strip `not answering`; the owner's door still confirmed (a phone remains) |
| PH | The phone throughout | every answer as in H0 |
| SEC | The planted secret (the link's `ps` decoded) searched for, as bytes and base64url, in every file under both profiles and HOMEs, both `app.log`s, `ps -E -o command` of every process of the run, and every IPC answer recorded through both inspectors | found only in the owner's sealed `pocket.json` (as ciphertext it is not found; the plaintext through the inspector holds it until the join and not after) and in `sharing:confirmShare`'s one answer |
| RUN | Hygiene | every stand-in pid ended; both scratch sockets gone; his histories unmoved; his census unchanged; no `tortie:` registration (`lsregister` never run; the probe greps its own spawn log) |

`node build/p378/probe-p378.mjs --grader-self-test` grades `build/p378/fixtures/graders.json` and starts nothing;
`--preflight` and `--list-graders` start nothing (run them with `node`, never through `npm run`); `P378_ARMS`,
`P378_KEEP`, `P378_OUT_DIR`. Verifiers only, under the lock. Not yet measured; budget 10 to 20 minutes.

---

## 11. The proof (Tier 3): three lenses

- **Lens A, the parent and the phone, re-derived.** `phone-at.mts` at both trees and `cmp` with the fixture; a second
  recorder written by the verifier itself over the frozen phone requests at both builds; `gate:onlyadd` green with no
  freeze; the share line's hash re-derived by the verifier's own canonical text (a second method), and a store with an
  invite opened by 0.118.0's reader at the parent (the downgrade: the invite and the joined Mac dropped, never wider).
  Independent method: a recorder and a hash the builder did not write.
- **Lens B, the attack.** A hostile client of the verifier's own against the shipping door on loopback: research 148
  §5's shapes (the window held by refusals with an invite open, one /64, a cert-less socket that never ends its body),
  §3's cases (J1 to J3, B1, C2, C3, E1, F1, F2, K1, L1, PP1 to PP4 rerun through the shipping `savePhones` and Allow),
  and the joiner's side (a hostile link fired at `open-url` 1,000 times while a sheet is open, a link with a host in
  clear, an agent's `open` simulated by the event, a pasted 1 MB text). Independent method: a hostile fixture the
  builder did not write, and the parent measured.
- **Lens C, the two-Mac run** (his second Mac is allowed by his word of 2026-12-01 for every phase of Shared Projects,
  under DEVELOPMENT.md "Talking to a real machine"): the OWNER is a HEAD harness launch here whose door is published by
  REAL Tailscale Funnel on public 10000 only (`serve status --json` read before and after, his 8443 entry byte-equal;
  if 10000 is held, the run stops and says so); the JOINER is (a) a node client running the shipping
  `src/main/sharing/client.ts` under tsx in `~/tortie-p378-scratch` on his second Mac, dialing the PUBLIC IPv4 addresses
  the public DNS answers (SNI and Host the public name), which measures Funnel: pair, list, 20 screen reads (middle and
  slowest), a key to a changed screen (the time from the write's send to the first held poll answering a changed
  revision, middle and slowest of 20), and the four writes landing in the stand-in's log here; and (b) one unsigned
  `--dir` package of HEAD made with the scheme NOT declared and a scratch bundle id, run there from that folder with a
  scratch profile, HOME, `TMUX_TMPDIR` and `--use-mock-keychain`, the link handed by `open-url` through its inspector,
  joining through the public name (which a tailnet member reaches over the tailnet, not Funnel: that path is said
  beside each number). Every number names its path (loopback, tailnet, Funnel). Nothing of his on either Mac touched;
  his far histories stat'd before and after; what was left there listed and removed, and a search for the scratch
  bundle id finds 0.

Each lens says what it did that no builder did. A lens that returns nothing is needs_work.

---

## 12. Builders, disjoint files, and the integrator

### 12.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `invite` | `src/main/pocket/{pairing,invites,device-scope,door-crypto}.ts` (`invites.ts` §6.2 and `door-crypto.ts` FIRST), `src/main/pocket/__tests__/p378-invite.test.ts` (new), and `src/main/pocket/__tests__/{p377-scope-store,pairing}.test.ts` (rows A2, A4, A11 moved, named) |
| `door` | `src/main/pocket/{ipc,server,device-routes,writes,bind}.ts`, `src/main/pocket/door/{listener,wire}.ts`, `src/shared/ipc/pocket.ts` (`level?` only), new `src/main/pocket/__tests__/p378-door.test.ts`, new `src/main/pocket/door/__tests__/p378-listener.test.ts`, and the existing tests whose deps move (`server`, `p33312-*`, `p377-*`, `writes`, `door-listener`; deps only, named) |
| `link` | `src/main/index.ts`, `src/main/sharing/{link,arrival}.ts` (new), `build/url-scheme/{release.json,fixtures/**}` (new), `build/assert-url-scheme.mjs` (new), `build/assert-document-types.mjs`, `.github/workflows/release.yml`, `build/diagnostic/package.mjs`, `build/conformance-diagnostic.mjs` (pin and clause), new `src/main/sharing/__tests__/p378-link.test.ts` |
| `client` | `src/shared/shared-projects.ts`, `src/shared/ipc/sharing.ts`, the line in `src/shared/ipc/index.ts`, `MenuActionId` in `src/shared/ipc/app.ts`, `SessionMachine.shared` in `src/shared/types.ts` (ALL FIRST, exactly §6.1); `src/main/sharing/{client,store,sessions,ipc}.ts`, `src/main/sessions/core.ts`, `src/main/capabilities.ts`, `src/preload/sharing.ts`, the line in `src/preload/index.ts`, new `src/main/sharing/__tests__/p378-client.test.ts` |
| `pane` | `src/renderer/sharing/{grid-stream.ts,key-map.ts,SharedPane.tsx,pane-for.tsx,SharedStrip.tsx,shared-pane.css}`, `src/renderer/terminal/TerminalHost.tsx`, `src/renderer/app/split/SplitSurface.tsx`, `src/renderer/app/TerminalRegion.tsx`, `src/renderer/app/session-actions.tsx`, the D32 guard files (`src/renderer/tree/{FilesSection.tsx,store.ts}`, `src/renderer/quickopen/store.ts`, `src/renderer/editor/store.ts`, `src/renderer/terminal/terminal-menu.ts`, and the SCM, Search and Context entry points it names), new tests G1, R1 to R4, S5 |
| `surfaces` | `src/renderer/sharing/{ShareSheet.tsx,JoinSheet.tsx,JoiningSheet.tsx,sharing-copy.ts,sharing.css}`, `src/renderer/state/{sharing-slice.ts,subscriptions.ts}` (and the slice's line in the app state), `src/renderer/app/{SessionDock.tsx,SessionStrip.tsx,Titlebar.tsx,ProjectRail.tsx,project-menu.ts,menu-actions.ts,lazy-modals.tsx,modals.ts}`, the split header file, `src/renderer/settings/{SharedProjectsSection.tsx,SettingsApp.tsx}`, `src/renderer/settings/__tests__/settings-sections.test.ts`, `src/main/menu.ts`, new tests S1 to S4 |
| `rules` | `build/conformance-pocket.mjs`, `build/ablation-p313.mjs` |
| `probe` | new `build/p378/{probe-p378.mjs,phone-at.mts}`, `build/p378/fixtures/{parent-phone.json,graders.json}` (`parent-phone.json` FIRST, a byte copy of `scratch/p378/spec/parent-phone-stable.json`, sha256 `8fbea9fd…5888`), `build/p313/hostile-client.mts` (§8.4), and only if their deps move: `build/assert-door-only-adds.mjs`, `build/p316/vectors.mjs`, `build/p33311/ablation.mjs` (re-anchors) |
| integrator | `package.json` (`probe:p378`, `gate:urlscheme` inside `build`), `build/verification-checks.mjs` (both classified), `build/assert-electron-teardown.mjs` (`HELPER_USER_FLOOR` 198 → 199), `CLAUDE.md` (the new gate's row; a `probe:p378` row; "Since Phase 378" sentences on the `conformance:pocket` and `conformance:diagnostic` rows), `CHANGELOG.md` (§13), `build/background-fixtures.mjs` only if a new shape needs it, `docs/audits/contract-baseline.txt` (regenerated, every moved line named), this SPEC's §As built |

No file is in two lists. The seams are §6: `client` writes the shared files and the others build against §6.1's
text; `invite` writes `invites.ts`'s exports and `door-crypto.ts` and `door` builds against §6.2; `door` writes
`PocketSharingPort` and `client` builds against §6.3; `pane` writes `grid-stream.ts` and the probe and lens A read it.

### 12.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §1, §3, your part of §4, §5, §6 and your rows of §8; run your
vitest and the gates §8.6 your files trigger under sb.sh; report every file, decision (entry, research 148, spec or
new), command with exit code, load and history stats. `invite` writes A1 GREEN at the unchanged tree first (it pins
the parent). `door` runs `phone-at.mts` at its tree before and after. `link` proves D24's merge with electron-builder's
own config reader before it writes `release.json`. `client` writes §6.1's files first, exactly. `pane` commits the
grid measure as G1 before the pane. `rules` and `probe` write against §4 and §6 and run against the integrated tree
before they report done; `rules` proves every new arm red and every control green; `probe` proves its self-test red on
each clause and may run its own app run once, under the lock, and says it is not the verifier's.

### 12.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /`; `uptime`; `memory_pressure | grep percentage`; the two history stats.
2. `zsh /private/var/tmp/tortie-ops/sb.sh /private/var/tmp/tortie-wt/wt-p378 "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings"`
4. `… sb.sh … "npm run conformance:pocket"`; then `"npm run conformance:pocket:hostile"`
5. `… sb.sh … "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json build/p378/phone-at.mts \$PWD"` at HEAD
   and at `wt-p378-parent` (the HEAD file by absolute path); `cmp` both against `build/p378/fixtures/parent-phone.json`;
   and `build/p377/answers-at.mts` the same way against `build/p377/fixtures/parent-answers.json`
6. `… sb.sh … "node build/contract-inventory.mjs --out docs/audits/contract-baseline.txt"`; `git diff` of it, every line named
7. `… sb.sh … "npm run build"` (`gate:urlscheme`, `gate:onlyadd`, `conformance:ios`, `gate:electron`, `gate:checks`, `gate:contract` inside)
8. `… sb.sh … "npm test"` (the four `/bin/ps` native tests run outside it with HOME and ZDOTDIR in scratch, named)
9. `… sb.sh … "npm run conformance:diagnostic"`, `"npm run conformance:stoppedlist"`, `"npm run conformance:farattach"`,
   `"npm run conformance:manager"`, `"npm run conformance:handback"`, `"npm run conformance:machines"`, `"npm run conformance:push"`
10. `… sb.sh … "npm run ablation:p33311"`; then `"npm run ablation:p313"` in parallel shards as 377 ran it (say the time and load)
11. `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders` and `--preflight` (sb.sh)
12. Under the lock, OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no
    `TERM_SESSION_ID` or `TERM_PROGRAM`): `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p378-parent npm run probe:p378`
13. `git -C /private/var/tmp/tortie-wt/wt-p378 diff --stat aef94984`; the Electron count with CLAUDE.md's command; the histories; `df -h /`

---

## 13. The CHANGELOG item (under `## Unreleased`, Added)

- Share a project's Claude Code sessions with another Mac: Share Project… makes a link good for 24 hours, the first
  Mac to open it and press Join can read those sessions, and once you set that Mac to Read and write in Settings,
  Shared Projects, it can type into them too; the other Mac needs Tortie, and your Mac needs the phone door on.

---

## 14. What is NOT in this phase

- No Orchestrator mode, no shared folder or hub, no Send keys, no key of any kind, no way back from the joined Mac to
  his.
- None of `start`, `end`, `remove` or `rename` for a joined Mac; no shell, Codex or other agent's session; no Read and
  write from the link itself.
- No live byte stream (G11): the pane draws the door's grid.
- No fix to the door's 32-connection lockout with no window open (its own entry).
- No change to the iPhone app or its frozen sets; no new route; no route's body changed but the optional `level` a
  phone never receives.
- No `open tortie://` by any test, no `setAsDefaultProtocolClient`, no scheme in `package` or `package:dir`, no
  release, tag, version bump, archive or upload.
- No change to `src/main/screen/**`, `src/main/reply/**`, `src/main/sessions/pocket-writes.ts` or
  `src/renderer/terminal/TerminalPane.tsx`.

## 15. Questions for him (the build proceeds on the defaults)

1. **Q1.** The second Mac's pane sends `say` from one input line drawn only while his agent waits at an empty prompt;
   everywhere else typing goes key by key. Default: yes.
2. **Q2.** The link's free label is the project's name, and the join sheet's From is the Mac's own name from the
   link; both are what the link says, not proven. Default: yes.
3. **Q3.** Closing a shared tab keeps the join, and Settings, Shared Projects has Open and Leave on the second Mac.
   Default: yes.
4. **Q4.** "<Mac> wrote 18:31" in his header lasts until Tortie quits. Default: yes.
5. **Q5.** A project closed on his Mac keeps its share (a share is the folder's); Remove ends it. Default: yes.
6. **Q6.** Share needs the phone door already on; otherwise the sheet sends him to Settings, Phone. Default: yes.

## §As built

Written by the integrator on 2026-12-02, after the crash restart (every builder ran again from nothing), in
`/private/var/tmp/tortie-wt/wt-p378` at `aef94984` plus this phase's delta: 70 tracked files changed (5,941 lines in,
663 out) and 46 new, this file among them. Nothing was staged, committed or stashed; the parent worktree read clean
at `aef94984` at the end. Every command but the four `/bin/ps` test files and the app runs ran under the
history block (`sb.sh`; `NPM_CONFIG_UPDATE_NOTIFIER=false` from the second build on, and npm's notifier file in the
sandbox's HOME was last written on 2026-12-01, so no run of this step asked the registry). Load is the 1-minute
average.

### The seams the integrator reconciled

Every file outside the integrator's own list is named, with who named the seam.

| File | What moved | Why, and who named it |
| --- | --- | --- |
| `src/main/pocket/__tests__/p377-device-writes.test.ts`, `p377-held-device-attack.test.ts` | the held device's scope gains `routes: scopeRoutesFor(level)` and a made-up 32-hex `invite`; no expectation moved | D2's five-key scope (a three-key scope is dropped whole). In no builder's list; named by the invite, door and rules builders. The door builder made the same edit to `p377-host` and `p377-device-reads` |
| `src/main/pocket/__tests__/ipc.test.ts:1321` | the window update expected is `{ windowOpen: true, windowUntil: offer.expiresAt }` | D12 (the door process holds its own deadline); named by the door builder and the crash restart's note |
| `build/p377/probe-p377.mjs` (its planter's generated main) | the planted scope holds five keys, the level's list sorted and a made-up invite | D2; else `probe:p377`'s planted device is dropped on read at this tree. Its self-test passes (8 graders, 45 clauses) and the generated `main.cjs` parses; `probe:p377` itself was not run (Phase 377's Electron run) |
| `src/renderer/state/layout.ts`, new `src/renderer/state/__tests__/p378-shared-layout-key.test.ts` (L1 to L3) | a joined tab's layout record keys as `share:<16 hex>:<token>`, resolved from the active joined project's token as a bare path is, and split at the colon after the hex | D30's machine id holds a colon and its path is a token, so every layout write for a shared tab was refused with a console error and a split or reorder there never stuck; named by the client builder. L1 and L2 read red over the parent's `layout.ts`, L3 (the pair compared whole) green both ways |
| `build/conformance-terminal.mjs` | T3 admits ONE named exception: the shared pane's terminal handed the imported `DOOR_GRID_WIDTHS`, declared once in `grid-stream.ts` as the literal `clusterCells` defaults to; six ablations (a literal, a local of that name, the declaration drifted, the composer's default drifted, the local pane handed it, a second such terminal) and one control | D35: the door's composer cut the grid with that table and a shared session's row names none. T3 was red on `SharedPane.tsx:204`; named by the pane builder, its option (a). 9 rules, 90 ablations red, 33 controls green |
| `build/conformance-pocket.mjs` (SU9's `judge`) | `text.match(re)` in place of `re.exec(text)`: the same answer for these non-global expressions | `gate:background` read the loop variable's `exec` as a process start once the rules builder's new values reached its argument expansion (`:13688`, `:13693`); named by the link and probe builders |
| `src/renderer/app/Sidebar.tsx`, `src/renderer/search/store.ts`, `src/renderer/context/store.ts`, `src/renderer/terminal/drop/target.ts`, `src/renderer/app/menu-actions.ts`, `src/renderer/app/keyboard.ts`, `src/renderer/sharing/sharing-copy.ts`, new `src/renderer/sharing/__tests__/p378-integrator-guards.test.ts` (I1 to I4) | D32's guards outside the pane builder's list: Source Control, Search, Context and Architecture draw nothing for a shared tab; the search store answers no branch for a shared target; the context store reads no machine for one; a shared pane takes no drop, image paste or delivered reference, and the drop overlay says `Files stay on this Mac` (a new word, `DROP_ON_SHARED` in `sharing-copy.ts`); New Session and ⌘T on a shared tab say `NO_NEW_SESSION_HERE` (read from `projects` and `activeProjectId`, because `p293-doors`' store has no `activeProject()`) | each made a `window.gmux` call aimed at a `share:` id, which main refuses with a sentence about a machine that does not exist; named by the pane builder (⌘T and the menu row by the surfaces builder). Each guard taken out reddens its own row and no other; the unedited control stays green |
| `src/renderer/app/App.tsx` | `<SharingSheetsLazy />` mounted beside the clone sheet, outside the no-project branch | the surfaces builder's seam 1: without it no sharing sheet ever drew |
| `src/main/__tests__/p268-menu-row.test.ts`, `src/renderer/app/__tests__/p127-menu-actions.test.ts` | the File menu's two new rows after Clone; the two action ids, 51 to 53 | §9; the surfaces builder's seams 2 and 3 |
| `src/renderer/sharing/SharedPane.tsx` | a refused write's sentence is taken back when the level falls to Read, and a write's answer that lands after the level fell is not said | D39 (Read says Read only); the probe builder predicted LW red, and the app run's LW passed |
| `src/main/sharing/client.ts` | `shareBindingOf` hands `door-crypto.ts`'s `pairingBindingOf` its arguments instead of spelling the binding again (three unused crypto imports went with it) | D29, one module for signing and sealing; named by the invite builder. C1 (the client against the shipping door) and the app run's JN still pass |
| `src/main/sessions/core.ts` | the shared sessions merged after `compose()`, not inside its return | `compose`'s `return stampRecordLocations(withClosedFolderRecords(…));` reads as it did, so `saved-output-reach.test.ts`'s source marker and `ablation:p344`'s X11 anchor hold; found by `npm test` |
| `src/main/pocket/__tests__/p378-invite.test.ts` (new row A13b), `src/main/pocket/__tests__/p378-door.test.ts` (new D17 row) | A13b: the record moved since the Share, the join refused and NOTHING stored, the invite open. D17: with the record moved, removing the last device while an invite is open forgets nothing | `ablation:p313`'s SP2b and SP6a reddened SP2 and SP6 and left the `shares` check green: record-before-store shows only when the record refuses, and the invite clause of the forget only when the Remove's narrowing is refused. With the rows, both arms redden their rule and `shares` |
| `build/p378/probe-p378.mjs` | four harness defects the first app run found: the relay put the client's ClientHello into its byte counter before the pipe existed (the door logged `refused a connection at the door: handshake` and JN never joined); the joiner's `--require` preload could not `require('electron')` on its first turn (cold LK unreadable: it now installs on main's first `require('electron')`, through `Module.prototype.require`, with a `setImmediate` fallback); SH read `Invite link` with `innerText`, which carries the house `.field-label`'s `text-transform: uppercase` (now case-blind); and the owner's invoke recorder hooked `e._reply`, which Electron 45 no longer uses (SEC read every confirmShare answer as empty; it now records the handler's own result) | none changes what a clause asks; each is named in a comment at its line. `--grader-self-test` still 15 graders, 84 clauses |

The pane builder's T3 option (a) was taken over (b) because the table is a fact of the door's composer, not of a
session row, and (b) would have put a second writer of `cellWidths` on a row outside the core.

### The integrator's commands (§12.3's order)

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h /`, `uptime`, `memory_pressure`, the two history stats (14:59) | 0 | 37 GB free; memory 71 % free; `~/.zsh_history` 740639 1796237888, `~/.bash_history` 23166 1790702242 | load 28.6 |
| 2 | `npm run typecheck` | 2, then 0 | first: three errors, the three-key scope in the two p377 tests nobody owned; then 0 errors, import boundaries 0 violations over 1,492 files, no runtime cycles over 1,489; last run after the integrator's last edits 0 | 3.2 s at 19.4; 5.2 s at 14.7; 12.7 s at 7.8; 16 s at 22.7 |
| 3 | vitest over `src/main/pocket`, `src/main/sharing`, `src/renderer/sharing`, `src/renderer/settings` | 1, then 0 | first: 2,963 of 2,964 (`ipc.test.ts:1321`); then 92 files, 2,968 tests; last, with the layout and integrator rows: 93 files, 2,973 tests | 14.6 s at 14.2; 13.5 s at 7.3; 14 s at 22.7 |
| 4 | `npm run conformance:pocket`; `npm run conformance:pocket:hostile` | 0, 0 | 211 rules, 27,247 checks (27,254 after the two new rows); 397 arms, IN1 to IN11 among them | 21.5 s at 7.6 and 19.8 s at 25; 17.8 s at 8.0 |
| 5 | `build/p378/phone-at.mts` at HEAD and at `wt-p378-parent` (HEAD's file), stable form to a file, `cmp` with `build/p378/fixtures/parent-phone.json`; `build/p377/answers-at.mts` the same against `build/p377/fixtures/parent-answers.json` | 0, 0, 0, 0 | both stable forms sha256 `8fbea9fd…5888`, 3,168 bytes, `cmp` equal; both answer records sha256 `5ac53723…d445`, 8,570 bytes, `cmp` equal | 0.4 s each at 9.3 |
| 6 | `node build/contract-inventory.mjs --out docs/audits/contract-baseline.txt` | 0 | moved: `[ipc.invoke.channels]` 251 to 274, the 23 `sharing:*` channels of §6.1; `[env.names]` 119 to 120, `GMUX_HARNESS_SHARE_DIAL`. Nothing else: the inventory lists no events and no menu action ids, and no schema, migration, smoke mode or `gmux.*` key moved | 1 s |
| 7 | `npm run build`, three times (after the seams, after the last source edit, and for the app run) | 0, 0, 0 | `gate:urlscheme` 8 clauses, 54 attacks red, 17 controls; `gate:onlyadd` 4 frozen sets, 646 requests replayed, today's wire EQUALS build-13, no freeze; `conformance:ios` 55 rules; `gate:electron` 199 scripts against a floor of 199; `gate:checks` 304 scripts classified; `gate:background` 4 of 4; `gate:contract` byte for byte. Eager set 1,763,888 raw and 454,383 gzip, the parent's 1,740,744 and 446,528 (+23,144 and +7,855), under 2,000,000 and 500,000 | 62 s at 10.4; 73 s at 12.8; 54 s at 16.8 |
| 8 | `npm test`, three times | 1, 1, 1 | last: 1,285 files, 24,590 tests: 24,561 passed, 24 skipped, 5 failed in 4 files, the environment's alone: `ps.native` (2), `process-table.native` and `p269-env-names`'s "kills a shell" need `/bin/ps`, which the sandbox refuses, and `preview/protocol.test.ts` needs a `TMPDIR` reached through a symlink. The first run also failed `saved-output-reach` (the core.ts marker, fixed above) and `p293-doors` (`activeProject()`, fixed above) | 104 s at 10 to 57; 127 s at 11 to 56; 95 s at 12 to 22 |
| 8 | those 4 files OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`), twice | 0, 0 | 46 of 46; the protocol test fails identically at the parent under the sandbox (1 of 36) | 1.9 s at 19; 2 s at 21 |
| 9 | `conformance:diagnostic`, `:stoppedlist`, `:farattach`, `:manager`, `:handback`, `:machines`, `:push` | 0 ×7 | 35 clauses, 174 attacks red, 47 controls; 16 rules, 283 ablations; 11 rules; 72 rules, 2,919 checks; PASS; PASS (34 s); 26 rules, 2,494 checks | 0.7 to 34 s at 14.5 to 15.4 |
| 9 | the path-triggered sweep: `conformance:terminal`, `:save`, `:createanswer`, `:remoteclose`, `:ownwords`, `:stoppedlist` again, `:credentials` (the disposer moved), `:watcher`, `gate:background`, `gate:urlscheme`, `gate:checks` | 0 ×11 | terminal 9 rules, 90 ablations, 33 controls; credentials 22 of 22 scanner fixtures | 1 to 57 s at 13 to 25 |
| 10 | `npm run ablation:p33311` (`P33311_SCRATCH` in scratch) | 1 | 108 of 110 red, 15 of 15 controls; `A1` and `P0d` stay green, as at the parent (the probe builder's `--only A1,P0d` there: 0 of 2) and as Phase 377 recorded | 249 s at 17.8 to 21.2 |
| 10 | `ablation:p313` as six parallel `P313_ONLY` shards, round robin over the 909 ids read by text, each its own clone under `P313_SCRATCH` | 1 | 903 of 909 red on their own rule and every check they name; six not (below). The integrator's first launch ran 0 arms: its id list kept the source's `n: '…'` text (BSD sed), and the harness passes a `P313_ONLY` that names no arm (138 s, stated) | 2,863 s wall (shards 2,793 to 2,863 s), load 20 falling to 9 |
| 10 | SP2b and SP6a again, after the two rows above | 0 | both red on their rule and on `shares` | 120 s at 6 to 9 |
| 10 | `X1a`, `R2i`, `SU04c`, `SU04k` at the PARENT (its own file and tree) | 1 | each fails there exactly as at HEAD (NS8, NS2, SU1, SU1): not this phase's, as Phase 377 recorded | 167 s at 9 to 18 |
| 11 | `probe-p378.mjs --grader-self-test`, `--list-graders`, `--preflight` | 0, 0, 0 (2 with no parent named) | 15 graders, 84 clauses each red on a broken reading; 99 lines; preflight PASS with `P378_PARENT_CHECKOUT` and REFUSED without | 1 s |
| 12 | `probe:p378` beside the parent, outside the sandbox, one lock slot each time (below) | 1, 1, 1, 1 | 183 s, 145 s, 135 s, 404 s | load 4 to 26 |
| 13 | `git diff --stat aef94984`; the Electron count; histories; `df -h /` | 0 | 70 tracked files and 46 new; only his Tortie (pid 802) and other apps' crash handlers; histories unmoved; 37 GB free | load 5 to 8 |

### The app run, `probe:p378`

Four runs, each under the lock slot `electron.lock`, released by a trap, his histories read before and after each
(unmoved every time), the helper's census of his server read around the named launches (no change).

1. **183 s.** PA and H0 passed; SH failed on the CSS case of `Invite link`; LK's cold arrival was unreadable (the
   preload's `require('electron')`); JN never joined (0 `/pair` at his door; his door logged one `handshake` refusal),
   and every arm after it was unreadable.
2. **145 s, `P378_ARMS=SH,LK,JN`, `P378_KEEP=1`**, after the preload and case fixes: SH and LK (cold and warm) passed;
   JN still failed. The kept world's owner log and the relay's code showed the relay losing the ClientHello.
3. **135 s**, after the relay fix: 10 passed (PA, SH, LK, JN, R0, LW, J2, CX, RM, RUN), H0, RD, LV, SEC and PH failed.
4. **404 s, the run this phase hands the verifiers**, after the recorder fix (`P378_KEEP=1`; its world is
   `scratch/p378/integrator/probe-tmp/gmux-p378-wt-p378-2342`, its report `scratch/p378/integrator/probe-out-final/
   probe-p378.json`): **11 passed**: PA, SH, LK, JN, R0, LW, J2, CX, RM, SEC, RUN. **3 failed, 1 unreadable**:
   - **H0** (and PH in run 3): the phone's `blocked` and recency-sorted `sessions` reads differ from the parent's in
     ORDER only; every row is equal once sorted by id. The order is driven by `blockedSince` and the session's
     activity, both clock fields, and PA's own keys write to the shell moves the shell to the top before H0 reads. A
     probe grading question (it strips the clock fields and keeps the order they drive); the phone's bytes are held
     byte for byte by `phone-at.mts` (row P1) and the hostile client.
   - **RD**: four of the five screens equal the owner's own `capture-pane` row for row (the recorder's coloured wide
     preface, the stand-in's prompt, its question and the alternate screen), drawn in colour; **the scrolled-back
     page never came**: 25 s of synthetic wheel-up notches over the joiner's terminal left it at the live rows (0 rows
     up, 138 lines of history at the owner). Not diagnosed: the pane enters history from xterm's custom wheel handler
     through `startHold`, which needs the live picture's `depth` and `space`; whether the handler ran, or the picture
     lacked them, is for the fix round.
   - **LV**: his raise (the read-and-write line, Allow, still confirmed), the strip `Read and write.`, five `keys`
     writes landing, a bracketed `paste`, his header `<label> wrote HH:MM` (3 words), and the four verbs outside the
     scope answering the parent's unknown-id bytes with 0 bytes read all held. **`say` never drew its input line and
     sent nothing, and a digit on the stand-in's question went as `keys`, not `choose`.** Both read the session's
     reply offer, which the pane asks only when the screen's `turn` moves (`drew()`) and after a landed write; a
     question appearing (`needs_input` moves no turn) or a prompt emptied again moves nothing, so the offer stays as
     it was read. A candidate defect for the fix round.
   - **PH**: unreadable, fewer than four points read; this run's LW, RM and SEC arms took 90 to 100 s each against
     3 to 10 s in run 3 while the load spiked to 26 at its start.
   - **SEC** now reads: 4 secrets, each only in its own `confirmShare` answer (4 of 4), in none of 190 files under both
     profiles and HOMEs, in none of 18 processes' `ps -E`, in his sealed store until the join and not after, and never
     in the joining Mac's store. **RUN**: the stand-ins held, every manifest row the run's, no real Tailscale, nothing
     left running, both sockets gone, his census unchanged twice, his histories unmoved, no protocol call.

### Stated, not fixed (for the verifiers and the fix round)

- **The session manager** lists a shared session with End, Remove and Rename, which main refuses
  (`SESSION_NOT_FOUND`), as D32 says the core's verbs do. The one gate is `src/shared/session-gates.ts`, which
  `conformance:manager` loads in memory and `ablation:p293` anchors on (`canEnd: live,`), so it was left alone.
- **Write marks** (`<label> wrote HH:MM`) cannot be read back by a reloaded window: §6.3's exact port has no reader,
  so a window reload loses them until the next write (Q4 says until Tortie quits).
- `targetOfRootKey` (`src/shared/workspace-target.ts`) splits `machine:share:<hex>:<token>` at the wrong colon; Quick
  Open skips shared roots, and a stray caller fails closed on the machine `share`.
- `allow()`'s refusal still says "64 phones" when an open invite fills the last place (the invite builder's note).
- D28's fourth sentence is 9 words against §5's 8; D28's exact words were kept (the link builder's note).
- `ablation:p313` passes a `P313_ONLY` that names no arm (0 ablations, PASS), which hid the integrator's first wrong
  launch for 138 s.
- The surfaces builder's deviations, kept: Invite a Mac opens the share sheet over the Settings page; the dock's Read
  and write opens the raise confirmation in the main window; File, Share Project… is always enabled and answers
  `Open a project on this Mac to share it.` otherwise (main does not know the active tab); Open Phone from the main
  window opens Settings where it last was; the share sheet draws 31 words before the press and 34 after (§5 did not
  count `Details`), under the brief's 37.
- The `--dir` diagnostic build declares no scheme (the link builder's reading of D24's last sentence), so only the
  diagnostic DMG and the release lane do.

### The menus, for the commit body

File gains `Share Project…` and `Join a Shared Project…` after `Clone Repository…`; a project tab's menu (the strip
and the rail) gains `Share Project…` above `Close project`, for a project on this Mac only; the + menu gains `Join a
Shared Project…` after Clone; Settings gains `Shared Projects` after Phone (codicon `organization`); a `Shared with`
row's native menu holds `Read`, `Read and write` and `Remove…`; a shared session's own menu holds the copy rows alone.
Nothing renamed or removed.

### What could not run, and why

- The four environment files under the sandbox (above); they pass outside it.
- smoke, smoke:t1, smoke:t3 and packaging are the main session's; no Simulator, no real agent, no ssh, no real
  Tailscale or DNS; `conformance:resume` and `:resume:capture` start real agents and were not run; `probe:p377` was
  not run (its planter was only syntax-checked).
- His histories: `~/.zsh_history` 740639 1796237888 and `~/.bash_history` 23166 1790702242 at 14:59 and at every
  reading after, the last at 17:02; unmoved. Memory 65 to 71 % free throughout; disk 35 to 38 GB free.

### The fix round

Written by the fixer on 2026-12-02 (18:34 to 19:25), in `/private/var/tmp/tortie-wt/wt-p378` at `aef94984`
plus this phase's delta. The fix ran once, over the three lenses' verdicts, each `needs_work`: lens 1 (the
parent and the phone) two minors and three nits, lens 2 (the attack) one major, one minor and two nits, lens 3 (the
two-Mac run) one major, two minors and two nits. Every command but the app runs ran under
the history block (`sb.sh`, `NPM_CONFIG_UPDATE_NOTIFIER=false`); the app runs ran outside it with a scratch HOME and
ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh` and the terminal's session names unset, under the lock slot
`electron.lock`, released by a trap. Nothing was staged, committed or stashed; nothing was installed. Load is the
1-minute average.

#### What each finding became

| Finding | What changed, and where | What holds it now (red without it) | From |
| --- | --- | --- | --- |
| **Lens 2, major (ESC1)**: a Mac joined at Read, presenting its own signing key with a fresh client key in a PHONE window, was replaced by its id with an unscoped phone under an Allow whose lines said only `Allows the phone …`; after his Allow it read a shell's screen | `openPresentation` refuses a presentation whose key a held device signs with (`heldDevice`, beside `phoneIdOf` in `pairing.ts`), as a client key already paired is refused; and the window's `sweep` drops a presentation not yet allowed whose key a held device took SINCE (a phone pending in the window whose holder then joins by a link with the same key), so the face never draws it and Allow finds no phone waiting. A joined Mac changes level only by his raise and leaves only by Remove | `p378-door.test.ts` ESC1 (three rows: refused with the window waiting and the Mac still held at Read; the pending one dropped; the control, a PHONE pairing again with a fresh client key, still replaced through his Allow, as at the parent); the hostile client's **IN12**. Each check taken out reddens its own row (the `openPresentation` line: the first ESC1 row, which reads `pending`, and IN12; the `sweep` lines: the second row) | lens 2's fix, and Phase 377's D17, which handed this phase how a held device re-pairs |
| **Lens 1, minor**: with a link open, a phone presenting after its window shut got `200 {"state":"refused"}` and said "Your Mac did not allow this iPhone", where the parent cut the socket and it said "The code expired" | Outside the phone's OWN window a `/pair` refusal is `/pair` with no window: the host's `presentToInvites` answers `null`, and `server.ts` answers it as refusal 4, `404` with no body, the parent's bytes there. The phone reads a 404 and a line closed before its answer alike (`ios/Tortie/Door/Pairing.swift`: `.refused, .closedBeforeAnswer` → "The code expired. Nothing was paired."). Inside a phone window every refusal is the 200 it always was. A joining Mac reads any non-200 as refused ("This link no longer works") | `p378-door.test.ts` H8; the hostile client's **IN13** and IN2, IN3, IN5, IN10 now read `404:` where the phone window is shut (IN4 and IN11 open one and still read the 200); the app run's J2 and CX read `404` with no body for the used, the forged, the cancelled and the expired link | lens 1's fix (close without an answer); a 404 is the parent's own answer to a window main shut, so no new answer kind crossed the wire |
| **Lens 1, minor**: removing every phone and Mac while a link was open, then cancelling it (or its end), left the door published and confirmed for nobody; the other order forgot it | A Remove of the LAST device while a link is open now OWES the forget it would have made: the same store write sets `PocketStore.forgetWhenEmpty` (sealed, never hashed, written only while owed, read as the literal `true` or not at all, dropped by any write that holds a device again); when a Cancel or a link's end leaves no phone, no Mac and no link, `forgetIfEmptied` (ipc.ts) forgets the door and the close runs, at the Cancel, in the sweep, and at the launch. A door no Remove emptied (Share then Cancel with no device) owes nothing and keeps the record Cancel put back (D8). `removePhone` reads the fields FIRST, so its sweep of a link past its end is never written back by its own store write | `p378-door.test.ts` D17 (moved: the Cancel now reads `never`, with nothing owed after) and D17b (six rows: Cancel first then Remove; a link's END; across a relaunch; a quit between the link's write and the forget, paid at the launch; a device added since cancels the debt; Share then Cancel on a door with no device keeps it). Each site taken out reddens its own row: the owed flag five rows, the Cancel's call D17, the sweep's call the END row, the launch's call the quit row, the write's clearing the device row | lens 1's fix ("forget the door the way removePhone does") |
| **Lens 3, major**: a digit on a pressable question went as `keys`, not `choose` (12 of 15 live): the pane asked the reply offer only when the picture's question id moved, and the hook moves it about 20 ms before the question is drawn | A new pure follower, `src/renderer/sharing/offer-follow.ts`: the offer is read again whenever the picture's MARK moves (its question id, whether it asks, and the window's mark), at most one read in flight and reads a second apart, the phone's own rule (`StatusFollow`, `ios/Tortie/Screens/SessionScreen.swift`) with the window's mark added; a landed write reads again whatever the mark. And `key-map.ts`'s sender HOLDS a digit pressed inside a question whose offer was read at another picture, with whatever he types after it, until one read at its own picture lands (at most two seconds), then decides; if the question moved meanwhile nothing is sent and the strip says why. The app run's first pass found one more case: the owner's Mac lists a question's options when its own reader of that session has read them, which can come after the picture that draws them, so a digit over an offer read at its own picture that lists NOTHING to press asks one more read too, once per picture | `p378-pane-input.test.ts` R3b (three rows: the hook leads the draw, one read in flight and a second apart, a landed write reads again) and R3c (six rows: held then choose, the question moved, the bound, nothing held when the offer is current, the options read after their picture, once a picture). The mark cut back to the question id alone reddens five of them; the hold taken out three; the one-more-read rule two; its once-a-picture bound one. The app run's LV: `choose` 1, `keys` 0, one commit | lens 3's two suggested fixes, both taken; the once-per-picture read is new |
| **Lens 3, minor**: a joined Mac held all four of the door's lines from one public address, so his phone on the same network found none | The client holds at most `SHARE_LINES_MAX` = `PER_SOURCE_MAX − 1` = 3 lines to one door, and at most `SHARE_POLLS_MAX` = 2 held screen polls; a third open pane waits its turn and keeps its last picture. D29 and the entry said 4 lines and 3 polls: this is narrower on purpose. Lens 3 measured a real phone beside three held lines through Funnel, 20 of 20 | `p378-client.test.ts` C4 (moved: three lines, two polls, the list still answers, and a second join to the same door shares the three); `SHARE_LINES_MAX` back at 4 reddens it | lens 3's fix |
| **Lens 3, minor (tooling)**: RD's wheel was a synthetic `WheelEvent`, which made scrollback reads and moved the view 0 rows | The probe's kit answers the terminal's centre (`screenAt`), and `wheelAt` sends a genuine CDP `Input.dispatchMouseEvent` `mouseWheel` there, as `probe:p292` does; back to live by genuine notches down until the view is at the live rows | The app run's RD: up 24 rows (a page), its window at index 114 of the owner's 138 lines of history, read by the owner's own `capture-pane` | lens 3, and docs/method/HOW-WE-DROVE-THIS.md §3 |
| **Lens 2, minor**: his phone's lists would include a session or a project this Mac joined | Not a defect: `src/main/capabilities.ts` already hands the door `withoutSharedFacts(createPocketFacts(…))` and the phone's start `withoutSharedCore(pocketCore)`. Nothing pinned the wiring, so a row now does | `p378-door.test.ts` C8e: the wiring read from `capabilities.ts`, and DRIVEN, the shipping routes over the wrapped facts leaving a joined waiting session out of the sessions, the blocked rows and the projects, beside the control that the unwrapped routes list it | lens 2 (read only), and the client builder's C8b |
| **Lens 2, nit**: with 63 phones and an open link the 64th Allow said "already allows 64 phones" | With a link holding a place, `allow()` says `Tortie’s door already holds 64 phones, Macs and open links, which is all it holds. Remove one or cancel a link, then pair this one. Nothing was changed.`; with none, the sentence is the parent's | `p378-invite.test.ts` A17 | lens 2 |

#### Stated, not fixed

- **Research 148's tuples are not the ones hashed** (lens 1's nit): the spec's D2 and D4 tuples are what the code
  hashes (`['invite-v1', id, project, name, level, routes, agent, end]` per invite, and a scoped row's tuple
  appended with `[project, level, agent, routes, invite]`); research 148 §3.2's wording (an invite slot naming
  folder and name, a joined row tagged `scope-v1`) does not hash. Lens 1's own reader of D2 and D4 matched the record
  on file in 6 of 6 stores; research 148's literal tuples in 0 of 2. Research 148 is not edited (committed).
- **A downgrade after sharing costs one Allow** (lens 1's nit): 0.118.0 reads a store holding an invite or a joined
  Mac as `changed` and publishes nothing until his Allow; after it, its phones read and the joined Mac's requests are
  refused at the handshake; back at HEAD it reads `changed` again and draws the Mac's line, and after his Allow the
  Mac is at Read. 0.118.0 never reads the sealed `invites`, `scopedPhones`, `joins` or `forgetWhenEmpty` keys; lens 1
  saw it keep them in the file through every cycle it ran. Never wider.
- **A clock set back more than two minutes after a Share sweeps the open link as dead** (lens 2's nit): D13's life
  starts at `end − 24 h − 2 min`, so a backward step past it cancels the link, in the safe direction. A link
  stretched by a clock set back after its end stays stated as D13 says.
- **Phase 378's row P1 still wires the pairing and handler by hand** (lens 1's nit): the host's own composition is
  driven by `p378-door.test.ts` (H1, H8, ESC1, D17b) and was driven by lens 1's own driver over the real listener.
- **Funnel's first dials after a door publishes go unanswered for 30 to 60 s** (lens 3's nit), at both builds; the
  joining sheet's line covers it. **`app.quit()` from main's inspector** leaves main up after "ending the quit" at
  both builds (lens 3's nit); verifiers quit through the menu row or let the helper end the launch.
- **No new `conformance:pocket` rule or `ablation:p313` arm** holds the fix round's mechanisms: each is held by the
  vitest rows above, shown red under its own ablation (below), and by IN12 and IN13.
- **While a link is open a socket with no certificate asking anything but `/pair`** is answered 404 and closed, as a
  phone's window has always admitted one, where the parent with no window cut it at the handshake (lens 1's second
  observation). No phone sends one: a phone with a certificate is unaffected, and a phone with none sends `/pair`
  alone.

#### The fix round's commands

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h /`, `uptime`, `memory_pressure`, the two history stats (18:34) | 0 | 26 GB free; memory 67 % free; `~/.zsh_history` 740639 1796237888, `~/.bash_history` 23166 1790702242 | load 11.6 |
| 2 | `npm run typecheck`, after each round of source edits | 0 ×4 | 0 errors; import boundaries 0 violations over 1,493 files; no runtime cycles over 1,490 | 8.0 s at 20.9; about 8 s each after, at 5 to 26 |
| 3 | vitest over `src/main/pocket`, `src/main/sharing`, `src/renderer/sharing`, `src/renderer/settings` | 1, then 0, 0 | first: 2,988 of 2,989, `ipc.test.ts`'s reading of Remove's one store write as `this.writeStore({ ...store, phones: kept })`, which the owed forget's first shape changed (the text was put back and the flag now rides on the store it spreads); then 92 files, 2,989 tests; last, with every fix-round row, 92 files, 2,991 tests | 14.3 s at 22.9; 13.7 s at 25.9; 12.9 s at 5.6 |
| 4 | vitest of the files outside that scope that read the host: `src/main/alerts`, `src/main/push`, `src/main/harness/__tests__/{push-seam,alerts-override}.test.ts` | 0 | 7 files, 228 tests | 3.8 s at 18.4 |
| 5 | `npm run conformance:pocket` | 0, 1, 0 | 211 rules; 27,301 checks; then X9 red: the owed forget first counted the devices left with `store.phones.filter(`, and X9 holds every `.phones.filter(` in `ipc.ts` to `removePhone` (Remove is the one thing that takes a phone out), so `owedForgetOf` now asks only whether the device leaving is the last; then 27,319 checks | 39.9 s at 26.9; 18.8 s at 5.9; 19.8 s at 5.4 |
| 6 | `npm run conformance:pocket:hostile` | 0, 0 | 399 arms: the integrator's 397 and IN12, IN13; IN2, IN3, IN5 and IN10 read the parent's 404 where no phone window is open | 17.8 s at 7.1; 17.2 s at 5.9 |
| 7 | `npm run conformance:terminal` (reads `SharedPane.tsx`) | 0 | 9 rules, 90 ablations red, 33 controls green | 1.0 s at 5.9 |
| 8 | `build/p378/phone-at.mts` at HEAD and at `wt-p378-parent` (HEAD's file), stable form to a file, `cmp` with `build/p378/fixtures/parent-phone.json`; `build/p377/answers-at.mts` at HEAD against `build/p377/fixtures/parent-answers.json` | 0, 0, 0 | both stable forms sha256 `8fbea9fd…5888`, 3,168 bytes, `cmp` equal; the answers `5ac53723…d445`, 8,570 bytes, `cmp` equal | under 1 s each at 10 |
| 9 | `npm run build`, after the fixes, after the follower's last rule, and over the final tree | 0 ×3 | `gate:urlscheme` 8 clauses, 54 attacks red, 17 controls; `gate:onlyadd` 4 frozen sets, 646 requests replayed, today's wire EQUALS build-13, no freeze; `conformance:ios` 55 rules; `gate:electron` 199 against a floor of 199; `gate:checks` 304; `gate:background` 4 of 4; `gate:contract` byte for byte (no contract line moved: the store is not in the inventory); eager set 1,763,888 raw and 454,379 gzip | 55.8 s at 14.1 to 10.8; 50.5 s at 7.8; 50.5 s at 5.0 |
| 10 | `npm test` | 1 | 1,285 files, 24,611 tests: 24,581 passed, 24 skipped, 6 failed in 5 files: the four environment files (the sandbox refuses `/bin/ps`, and `protocol.test.ts` needs a `TMPDIR` through a symlink) and one row of `src/renderer/editor/__tests__/p277-store-close-and-policy.test.ts` ("a buffer that did not move is saved and closed in one press"), which waits a fixed number of turns, failed once under that run's 593 % CPU at load 11.8, touches nothing this fix changed, and passed 6 of 6 run alone | 82.3 s at 4.7 rising to 11.8 |
| 10 | those four environment files OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` through `/var`) | 0 | 46 of 46 | 1.8 s at 8.5 |
| 11 | `ablation:p313`, `P313_ONLY` the twelve arms that name code the fix touched (AR8i, AR10a, AR10b, AR10c, L5c, L5s, N3a, Q1c, SP5a, SP6a, SP6b, X9a), `P313_SCRATCH` in scratch | 0 | base: 15 checks green, the `shares` check holding the fix round's door rows; 12 of 12 red on the rule that owns them (SP5a, SP6a and SP6b on `shares` too); the clone gone. Beside it a reader of this fixer's own, `scratch/p378/fixer/anchors.py`, read every arm on `server.ts`, `pairing.ts`, `ipc.ts` and `hostile-client.mts` as text (205): each finds its anchor; the nine that are not found exactly once (T1, D6a, AR8d and AR8f, and five regular expressions it does not read) anchor on no line this round wrote | 229.9 s at 4.8 to 6.0 |
| 12 | `node build/p378/probe-p378.mjs --grader-self-test`, `--preflight` | 0, 0 | 15 graders, 84 clauses, 78 cases; preflight PASS beside the built parent | 1 s |
| 13 | `probe:p378` beside the parent, outside the sandbox, the lock slot `electron.lock` each time | 1, 0, 0 | run 1: 14 passed, LV FAILED on its choose clause (the door offered the press; `sharing:choose` 0, `sharing:keys` 1, one commit), which found the options read after their picture (the follower's one-more-read rule); run 2: 15 of 15; run 3, over the final build: 15 of 15 (the run this round hands the reverifier: its world `scratch/p378/fixer/probe-tmp/gmux-p378-wt-p378-514`, its report `scratch/p378/fixer/probe-out/probe-p378.json`): RD up 24 rows, its window at index 114 of the owner's 138 lines of history by the owner's own `capture-pane`; LV `choose` 1, `keys` 0, one commit, and `say` one submit of its exact text with its line drawn; J2 the used and the forged link each 404 with no body; CX the cancelled and the expired link each 404; SEC 4 secrets, 0 hits in files; H0 and PH equal to the parent's; his census unchanged around both named launches | 75 s at 10.1 to 12.1; 67 s at 6.7 to 5.6; 69 s at 8.5 to 6.2 |
| 14 | the Electron count with CLAUDE.md's command; the histories; `df -h /` (19:23) | 0 | only his Tortie (pid 802) and other apps' crash handlers; histories unmoved; 47 GB free; memory 69 % free | load 6.2 |

#### Each fix shown red under its own ablation

`scratch/p378/fixer/ablate.py` replaces one anchor in one file, runs the named rows, and writes the file back,
checked by sha256 (every file restored to its sha256 before the next run).

| Ablation | File | Rows red | Others |
| --- | --- | --- | --- |
| the mark cut to the question id alone | `offer-follow.ts` | R3b the hook leads the draw, R3b one read a second apart; R3c held then choose, the question moved, the bound (5) | 22 green |
| the held digit taken out | `key-map.ts` | R3c held then choose, the question moved, the bound (3) | 24 green |
| no read more for an offer listing nothing | `offer-follow.ts` | R3c the options read after their picture, once a picture (2) | 27 green |
| no once-a-picture bound | `offer-follow.ts` | R3c once a picture (1) | 28 green |
| `presentToInvites` answering the invites' refusal outside the phone window | `ipc.ts` | H8 (1) | 35 green |
| `openPresentation`'s held-key refusal taken out | `pairing.ts` | ESC1 refused (1); the hostile client's IN12 alone of 399 (`{"state":"pending"}`) | 35 green; 398 arms green |
| the window's drop of a presentation a held device took since | `pairing.ts` | ESC1 the pending one dropped (1) | 35 green |
| the forget never owed | `ipc.ts` | D17, D17b ENDS, relaunch, quit between the writes, device added (5) | 33 green |
| the Cancel's payment taken out | `ipc.ts` | D17 (1) | 36 green |
| the sweep's payment taken out | `ipc.ts` | D17b ENDS (1) | 36 green |
| the launch's payment taken out | `ipc.ts` | D17b quit between the writes (1) | 36 green |
| a device's write not clearing the debt | `ipc.ts` | D17b device added (1) | 36 green |
| `SHARE_LINES_MAX` back at `PER_SOURCE_MAX` | `client.ts` | C4 (1) | C4b green |

#### What is still different from the parent, or worse, measured

Nothing this round measured is worse than the parent. Measured beside it: the phone's answers through the shipping
handler (row P1, both trees `8fbea9fd…5888`), Phase 377's answers (`5ac53723…d445`), the app run's H0 and PH (every
phone read at every point equal but the named clock fields and the order they drive), the hostile client's IN9 (a
phone pairs before, during and after a link exactly as P1 recorded the parent) and IN13 (a phone presenting after its
window shut, with a link open, reads the parent's own 404 where the first build answered a 200 refusal).

What a person can meet that differs from the parent, each named, none of them a phone's answer:

- With a link open, a socket with no certificate that asks anything but `/pair` is answered 404 and closed, as one
  inside a phone's window always was, where the parent with no window cut it at the handshake. A phone with a
  certificate never sends one with none, and a phone with none sends `/pair` alone.
- A door whose last phone or Mac was removed while a link was open now stops when that link is cancelled or ends,
  which is the parent's own rule for removing the last phone, applied once the link no longer needs the door. A door
  with no device that shares and cancels keeps the record it had (D8).
- After a downgrade with a link open or a Mac joined, 0.118.0 asks one Allow (stated above).

Not measured this round, and why: the phone's sentence for a 404 at `/pair` is read from its source
(`ios/Tortie/Door/DoorClient.swift` `decode`: 404 is `.refused`; `ios/Tortie/Door/Pairing.swift`: `.refused` and
`.closedBeforeAnswer` both fail as `.codeExpired` or `.windowClosed`, which `DoorWords.pairingSentence` says as "The
code expired. Nothing was paired."), not driven, because there is no Simulator. A phone behind the same public
address as a joined Mac was measured by lens 3 through real Funnel at three lines held (paired, 20 of 20 reads); the
joining client now never holds more than three (C4), so the fourth line is always the phone's; no real Funnel or
second Mac was used this round.

#### Histories, leftovers

His histories read `740639 1796237888` and `23166 1790702242` at 18:34 and at every reading after, the last at
19:23, unmoved; every probe run read them before and after itself. The lock slot was taken and released by a trap
for each of the three app runs, and the helper's census of his server read no change around every named launch. No
process of this round is running: the last Electron count shows his Tortie (pid 802) and other apps' crash handlers
alone. The p313 clone removed itself; the two superseded probe worlds were removed and the final one kept for the
reverifier; this round's scratch is `/private/var/tmp/tortie-wt/scratch/p378/fixer` (34 MB). Disk 26 GB free at the
start (others' swings), 47 GB at the end; memory 67 to 69 % free.

Files this round changed: `src/main/pocket/{pairing,ipc,server}.ts`, `src/main/sharing/client.ts`,
`src/renderer/sharing/{SharedPane.tsx,key-map.ts}` and the new `src/renderer/sharing/offer-follow.ts`; the rows in
`src/main/pocket/__tests__/{p378-door,p378-invite}.test.ts`, `src/main/sharing/__tests__/p378-client.test.ts` and
`src/renderer/sharing/__tests__/p378-pane-input.test.ts`; `build/p313/hostile-client.mts`; `build/p378/probe-p378.mjs`;
CLAUDE.md's `conformance:pocket` sentence (IN1 to IN13); and this section. Not run this round, as at the integrator:
smoke, smoke:t1, smoke:t3 and packaging (the main session's), `conformance:resume` and `:resume:capture` (real
agents), the Simulator, real Tailscale, DNS, ssh and his second Mac (lens C's); `conformance:diagnostic`,
`:stoppedlist`, `:farattach`, `:manager`, `:handback`, `:machines` and `:push`, whose paths this round did not touch
(`src/main/index.ts`, `core.ts`, `session-actions.tsx`, `menu.ts`, `src/renderer/settings/**` and `pushDestinations`
are as the integrator left them); the whole `ablation:p313` (its twelve arms on this round's code ran) and
`ablation:p33311` (no anchor of it moved).

### At landing

Written by the main session on 2026-12-02 after the reverify approved (`wf_d61d2bac-d26`, its four independent steps
in the commit body). Two edits, neither code: the comment above `key-map.ts`'s held digit now says what the
reverify's race measured (a press goes as `choose` once the door lists the option, and one that lands before his Mac
has listed the options follows an offer that lists nothing and goes as keys, as D38 says); and the CHANGELOG item is
two sentences, the limit in the second. The landing battery (`battery.sh`, outside the history block's sandbox with
a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, unsigned): typecheck 0 (4 s); build 0 (53 s); vitest 1,281 files
passed, 4 skipped, 24,587 tests passed, 24 skipped, 0 failed (86 s); package 0 (50 s; `release/mac-arm64/Tortie.app`
declares no `CFBundleURLTypes`, ad hoc signature, no team); `conformance:pocket`, `:pocket:hostile`, `:terminal`,
`:manager`, `:stoppedlist`, `:farattach`, `:diagnostic`, `:machines`, `:handback`, `:save`, `:credentials`, `:push`,
`:watcher`, `:createanswer`, `:endtree`, `:remoteclose`, `:samefolder`, `:usage` and `:ownwords` 0 each; under the
lock, `smoke:t1` 0 (67 s), `smoke` 0 (52 s), `smoke:t3` 0 (52 s). Load 4 to 17. His histories `740639 1796237888`
and `23166 1790702242` before and after, unmoved.
