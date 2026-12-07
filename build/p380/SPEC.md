# Phase 380 — "for the sessions sharing feature, I would like to queue a phase to allow it to work across any of the supported agents that runstory offers, this is different than the orchestrator. the phone already supports this, so it should, too." — Shared Projects, Sessions: every agent Tortie runs, as the phone reaches them — SPEC

Written by the spec step on 2026-12-06 in `/private/var/tmp/tortie-wt/wt-p380`, a detached worktree at origin/main
`e105317a` (0.121.0 published, 379.5 landed, this phase queued). **`git diff e105317a` in the worktree must be exactly
Phase 380's delta**, this file included. The parent is `/private/var/tmp/tortie-wt/wt-p380-parent` (`0f6df6bc`,
0.121.0 as released, built: `scratch/p380/main/build-wt-p380-parent.log` ends `exit 0`, read by this step).
`probe:p378`'s own recorded parent is `/private/var/tmp/tortie-wt/wt-p380-p378parent` (`aef94984`, built, `exit 0`).
`probe:p377`'s parent (`fa76ffd4`) is NOT on disk: a verifier that runs `probe:p377` builds it under
`/private/var/tmp/tortie-wt/` the way the main session built the other two (`git worktree add --detach`, `cp -Rc`
of `node_modules` and `build/vendor`, `npm run build` under sb.sh) and says so. Nobody edits a parent.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
2026-12-06 (the heading) and `docs/BACKLOG.md` "## Phase 380" whole, corrected only where the tree says otherwise
(§0.1). Then the main session's default, told to him: NO SILENT WIDENING (a share made before this phase keeps Claude
Code alone, only a link made after it, by his press, reaches every agent, a lowering stays a subtraction, a downgrade
to 0.121.0 over a store holding an every-agent scope unpairs that Mac rather than widening it). Then build/p377/SPEC.md
(D1, D2, D5, D12, D16), build/p378/SPEC.md (D2, D3, D9, D30, D31, D43, D45) and build/p379/SPEC.md (D12, D13: what an
Orchestrator scope holds). His standing rulings: no regression against today (a scenario worse than the parent is a
defect: fix it or drop the part, and name which); a phone is answered as before (no phone byte, route, hash line of a
phone or frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus only;
nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(sharing): a Sessions share reaches every agent's sessions, as the phone does` (the entry's) |
| First body line | `Phase 380: Sessions sharing reaches every agent, not Claude Code alone` (the entry's) |
| Semver | **Minor.** One item under `## Unreleased`, **Changed**, written by the phase commit with no link; the follow-up docs commit adds the link (§13). Not released without his word |
| Lane | Build: Spec → Build (FOUR builders, disjoint files) → Integrate → Verify (two lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it widens what another person's Mac reaches through the door on the public internet and moves a stored, hashed scope. The gates, a per-agent matrix through the shipping door over every launchable registry row as stand-ins, and TWO independent methods: (1) **run over real data and re-derive**, the per-agent matrix in the app beside 0.121.0 with every reading taken from the stand-ins' own logs and the probe's own `capture-pane`, and the verifier's own canonical text of the new tuple; (2) **attack**, hostile scopes, invites and joins of the verifier's own against the shipping readers and door, and the downgrade measured at 0.121.0 (§11) |
| Menus | **None move.** File → Share Project…, Join a Shared Project…, the tab and + menus and the Shared with row's native menu are unchanged (§9) |
| Contract | **Does not move.** No channel, event, env name, schema line, `gmux.*` key or smoke mode is added or renamed. Three OPTIONAL type fields are appended (D11, D16): `PocketSessionsRow.agent?`, `SharedJoinedMac.everyAgent?`, `SharedOpenInvite.everyAgent?`; `docs/audits/contract-baseline.txt` holds channels, keys, env names and schema, not field shapes, so `node build/contract-inventory.mjs --check` stays byte-equal. The integrator runs it and says so; if it moves, every moved line is named |
| `HELPER_USER_FLOOR` | **Unchanged at 201** (`build/assert-electron-teardown.mjs:777`): `probe:p378` is EXTENDED (§10), no new script reaches `build/electron-run.mjs`. If the probe builder finds it must add one, it raises the floor in the same commit and names the file |
| CHANGELOG | One item under Changed (§13) |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, NO REAL KEY, NO NETWORK.** Every agent is a stand-in under its bare name on a closed PATH
  (`build/p321/stand-in.mjs`, `build/p318/stand-in.mjs`, `build/p337/key-recorder.mjs`, `build/p346/argv-stand-in.mjs`,
  as the probes already run them), every other probed row hidden (`build/hidden-agents.mjs`) and `agents:list` read
  back; a run that would reach a real install refuses, exit 2. The Tailscale and DNS stand-ins only; never his real
  Tailscale, no ssh to his machines, no second Mac, no `gh`.
- **THE LINK NEVER REACHES LAUNCHSERVICES.** No `lsregister`, no `open`, no Apple Event, no
  `setAsDefaultProtocolClient`: a link is an `open-url` event emitted in main, as `probe:p378` does it.
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name of his machines in any file.
  Every path in a committed fixture is invented (`/Users/someone/p1`).
- NEVER commit, stage or stash in `wt-p380`, either parent or any checkout of his. `/Users/gdc/gmux` and
  `/Users/gdc/runstory` READ ONLY. No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4 (unpacked),
  node 22.23.1 at `/Users/gdc/.nvm/versions/node/v22.23.1/bin`.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p380/<role>/`. Every command that does not launch an Electron or need
  `/bin/ps` runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"` for
  `npm run build`); what needs `/bin/ps` or Electron runs outside it with HOME and ZDOTDIR in scratch,
  `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`.
  Never Electron, a smoke or a probe under `sandbox-exec`. `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and
  after every run.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right before
  its signal, in a `finally`. Never stop his Tortie, his tmux server or his other Claude sessions. Never open his live
  profile, keychain, credentials, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, a conversation store or a crash report.
- Go easy on his machine: one heavy command at a time, `uptime` first and wait while the 1-minute load is above 150;
  `df -h /System/Volumes/Data` before a build or a probe, under 8 GB free stop and report. Every Electron goes through
  `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh
  try p380-<role>`, released in a trap). Count Electrons once at the end with CLAUDE.md's command.

## 0.1 What the tree and the measurements give (each binds; corrections to the entry first)

1. **CORRECTION to the entry's mechanism item 4 ("`/v1/sessions` already carries it for the phone").** RUN at the
   parent (§2.2 step 3): a `/v1/sessions` row carries NO agent. Its keys are exactly `sessionId, name, group, machine,
   statusDot, statusTitle, ageText, waiting, question, end` (plus `rename` where offered). What the answer carries is
   the Agent menu's CHOICES (`agents`, ids and labels, e.g. `claude, codex, gemini, opencode, pi, shell` over the
   phone's list) and the `agent` filter; `/v1/blocked` rows and the `/v1/session` page carry `agent` per session. So the
   joining Mac cannot learn a row's agent from today's list: D11 adds it, on the held path alone, as Phase 378 D31
   added `level`.
2. **A Sessions scope today reaches Claude Code alone (RUN at the parent, §2.2).** `sessionInScope` over a Claude Code
   scope on `/Users/someone/p1`: the Claude Code session there `true`; Codex, a shell, pi, Gemini and OpenCode there,
   Claude Code in `/Users/someone/p2` and Claude Code on another machine, each `false`. Through the shipping
   `createDeviceRoutes`, a held device at Read lists `["s-claude-p1"]` alone (level `read`, its agent choices
   `[claude]`), and each of the seven others' `/v1/session` answers `null` (404, an id nobody has), while a phone over
   the same facts lists all eight.
3. **What the parent's reader does with an agent other than `'claude'` (RUN, §2.2).** `pocketDeviceScopeOf` answers
   `null` for `'*'`, `'codex'`, `'pi'`, `'shell'`, `'Claude'`, `''`, `null`, `['claude']` and the key absent; it accepts
   `'claude'`, also over an Orchestrator's routes. `readPocketStore` over a store holding a phone, a Claude Code held
   row, a `'*'` held row and a `'codex'` held row reads back `phone` and `mac-claude:claude` and drops the other two
   WHOLE with two warnings `a held device row was dropped: scope`. `pocketInviteOf` answers `null` for an invite whose
   agent is `'*'` or `'codex'` (dropped with `an invite was dropped: row`). `isPocketFulfilment` refuses a `'*'` device
   over a `'claude'` invite and a `'*'` device over a `'*'` invite. THE HASH: the parent's hash of what it reads back
   (`4461d9eb…1f26`) equals the hash with no every-agent row and differs from the store's own (`43bc4619…3337`), so a
   record made over a store holding an every-agent Mac reads `changed` at 0.121.0 and publishes nothing until his
   Allow, after which that Mac is not paired. **A downgrade drops the every-agent Mac and asks one Allow; it is never
   wider** (D7). 0.119.0's and 0.120.0's readers are the same code on this point (`agent !== POCKET_DEVICE_AGENT` since
   Phase 377; read at `wt-p380-parent` and stated by build/p378/SPEC.md and build/p379/SPEC.md).
4. **The press and the message reach Claude Code and Codex only, on the owner's Mac** (`src/main/reply/gate.ts`
   `REPLY_AGENTS`, asked by `reader.ts` before an offer and by `writer.ts` before an act). A held device's
   `/v1/session` page carries a reply offer only through that gate, so a Gemini session shared with another Mac gets
   no press and no message there; keys and paste are agent-agnostic on the door. Nothing here moves.
5. **The shared pane draws a grid and knows no agent.** `src/renderer/sharing/{SharedPane.tsx,grid-stream.ts,
   key-map.ts,pane-for.tsx}` name no agent; the joiner's dock, strip and split header draw `AgentIcon` from
   `session.agent`, which `src/main/sharing/sessions.ts:785` stamps `'claude'` on every listed row today.
6. **Orchestrator is Claude Code by construction and stays so.** `src/main/sharing/setup.ts:1736` and
   `wayback-client.ts:599` stamp `'claude'`; `wayback-door.ts:326` builds the way back's reverse scope with
   `POCKET_DEVICE_AGENT`; `keys-env.ts` sends builder keys for Claude Code. None of them moves (§14).
7. **The phone already reaches shells.** The phone's list and its Agent menu include `shell` sessions. Phase 346's start
   (his answer 7, `conformance:pocket` NS3) refuses `shell` and any id an `agents.json` overlay alone could hold; the
   reach this phase gives another person's Mac follows THAT precedent, not the list's (D5).
8. **The words today.** `CLAUDE_ONLY = 'Claude Code sessions only'` is drawn at the top of Settings, Shared Projects and
   under the join sheet's rows, each after Claude Code's mark; `STEP_SESSIONS = 'Claude Code sessions'` with the mark is
   the joining sheet's third row; `FLAVOR_LINE.sessions` says `They see your Claude Code sessions, …` on the 379.3 empty
   face; main's share line (D3 of 378) and the held device's line (D6 of 377) name `Claude Code sessions`. The word
   tests: join sheet 21 words, joining sheet 21, the three Sessions sheets 79 (`p378-surfaces.test.tsx` S3); the empty
   face 58 and the page with nothing 64 (`p3793-empty-face.test.tsx` E8).

---

## 1. The answer first

A Sessions scope and a Sessions invite carry a new agent literal, `'*'` (`POCKET_EVERY_AGENT`), beside `'claude'`, in
the same five-key scope and the same eight-fact invite slot, hashed under the same algorithm. Every Sessions link made
after this phase, by his press on Make link, is an every-agent invite; its join writes an every-agent device; a share
made before keeps `'claude'` byte for byte, so its stored bytes, its hash and his record do not move and no door asks
again. An every-agent scope reaches a session on THIS Mac, in the shared folder, whose agent is one of the compiled
launchable registry rows (the 13 of `LAUNCHABLE_AGENT_IDS`), never a shell and never an overlay-only id; an
Orchestrator scope or invite can never carry `'*'` (its readers refuse it whole). A held device's `/v1/sessions` rows
carry each session's agent id, on the held path alone; the joining Mac draws each row as that agent when its own
registry has the id, as a shell otherwise, and as Claude Code when the owner sent none (an owner on 0.121.0 or older,
whose scope is Claude Code's). The words stop saying Claude Code where it is no longer true and keep it where it is
(an Orchestrator share, a Mac or link shared before this phase). 0.119.0 to 0.121.0 drop an every-agent row and invite
whole, so a downgrade unpairs that Mac and asks one Allow, never wider.

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads (the tree at `e105317a`, and at the parent where it could differ)

`docs/BACKLOG.md` "## Phase 380" whole; `docs/method/HOW-WE-VERIFY-THIS.md` §1; `src/main/pocket/device-scope.ts`,
`device-routes.ts`, `device-writes.ts` whole; `invites.ts` 1 to 520; `pairing.ts` 140 to 300, 460 to 520, 655 to 770,
940 to 1110, 1380 to 1470 (the parent's) and 1680 to 1860; `src/main/sharing/sessions.ts` 1 to 120 and 700 to 860;
`client.ts` 1130 to 1170 (the parent's); `reply/gate.ts` whole; `src/shared/ipc/pocket.ts` 245 to 275 and 600 to 790;
`src/shared/ipc/sharing.ts` 1 to 260; `src/renderer/sharing/sharing-copy.ts` whole, the glyph lines of `ShareSheet.tsx`,
`JoinSheet.tsx`, `JoiningSheet.tsx` and `SharedProjectsSection.tsx`; `src/main/agents/registry.ts`'s ids and
`LAUNCHABLE_AGENT_IDS`; `build/conformance-pocket.mjs` 745 to 790 (DS1 to DS9, SP1 to SP10, PR1 to PR10, WB1 to WB7,
RA1 to RA3); `build/p313/hostile-client.mts`'s SD and IN arms; `build/p377/answers-at.mts`; `build/p378/probe-p378.mjs`
1 to 140; build/p377/SPEC.md D1 to D16 and its landing notes; build/p378/SPEC.md §0 to §3 and §10 to §13 and its
downgrade notes; the word tests named in §0.1 item 8; and every file under `build/` and `src/` naming `Claude Code
sessions`, `POCKET_DEVICE_AGENT`, `STEP_SESSIONS` or `CLAUDE_ONLY` (§12 lists the ones that move).

### 2.2 The parent, run (`parent-scope.test.ts`, sb.sh, exit 0, load 4.5 to 6.2)

Harness: `/private/var/tmp/tortie-wt/scratch/p380/spec/harness/parent-scope.test.ts` (sha256 `afc74add…1f86`) and
`vitest.config.mts` beside it (sha256 `ab37966a…6542`), never committed. It runs the PARENT's own vitest over the
parent's shipping modules with the parent's aliases, `electron` mocked as `p377-scope-store.test.ts` mocks it (a
scratch `userData`, a marker seal) and the log a recorder:

```
zsh /private/var/tmp/tortie-ops/sb.sh /private/var/tmp/tortie-wt/scratch/p380/spec/harness \
  "P380_TREE=/private/var/tmp/tortie-wt/wt-p380-parent node /private/var/tmp/tortie-wt/wt-p380-parent/node_modules/vitest/vitest.mjs run --config vitest.config.mts --root ."
```

1 test, 232 ms. Output (six `P380|` lines) at `/private/var/tmp/tortie-wt/scratch/p380/spec/parent-run.jsonl`, sha256
`80136047…ed52`, 2,268 bytes. Steps: (1) the scope reader over eleven agent spellings; (2) `sessionInScope` over eight
sessions; (3) the shipping `createDeviceRoutes` for a held device at Read and for a phone over one set of facts, the
row keys and each session's page; (4) `writePocketStore` then `readPocketStore` over a phone and three held rows
(`claude`, `*`, `codex`); (5) the hash of the store, of what the parent reads back, and the two devices' lines; (6) the
invite reader over three agents, `isPocketFulfilment` honest and with a `'*'` device, and the share line. The numbers
are §0.1 items 1 to 3.

### 2.3 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `git log -1`, `git status --short`, `grep -n '^## Phase 380'`, `uptime`, `df -h` (sb.sh) | 0 | `e105317a`, clean; 120 GiB free; load 12.8 |
| `tail` of both parent build logs | 0 | both `exit 0` |
| the harness, three runs | 1, 0, 0 | (1) the config could not import `vitest` from scratch; (2) the store step read nothing because the store lacked `identity`; (3) the record above |
| `shasum -a 256` of the harness and the output | 0 | §2.2 |
| `stat -f '%z %m' ~/.zsh_history ~/.bash_history`, start and end | 0 | `742859 1796582628` and `23166 1790702242`, unmoved |

Nothing launched Electron, tmux, ssh, Tailscale or an agent; nothing needed `/bin/ps`.

---

## 3. The decisions

### 3.1 The scope, the invite and the hash, on his Mac (builder `main`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D1 | **The literal.** `device-scope.ts` declares `POCKET_EVERY_AGENT = '*' as const` beside `POCKET_DEVICE_AGENT = 'claude'` (unchanged) and `type PocketDeviceAgent = typeof POCKET_DEVICE_AGENT \| typeof POCKET_EVERY_AGENT`. `PocketDeviceScope.agent` and `PocketInvite.agent` are `PocketDeviceAgent`. The scope stays EXACTLY five keys and the invite nine; `'*'` is the value of the existing `agent` key, never a sixth key and never the key's absence | a literal is read by every reader that reads the key today, so 0.119.0 to 0.121.0 refuse it whole (§0.1 item 3); an absent key is the classic silent widening (a row that lost a key would read wider) and 377's three-key scope already parses as nothing; `'*'` can never be a registry id (they are lowercase letters), so no session's agent can equal it | `p380-every-agent.test.ts` E1: a five-key scope with `'*'` accepted, with the key absent refused, with `'any'`, `'all'`, `'**'`, `' *'`, `'*claude'`, `['*']` refused | the entry item 1; §0.1 item 3 |
| D2 | **The readers.** `pocketDeviceScopeOf` accepts `agent === POCKET_DEVICE_AGENT \|\| agent === POCKET_EVERY_AGENT` (both by `===`), and REFUSES `'*'` when its stored routes hold ANY of `POCKET_ORCHESTRATOR_ROUTES`; `pairing.ts`'s `pocketInviteOf` the same over the invite's routes. Each answers the literal it read, never a re-derived one | an Orchestrator scope or invite claiming every agent is refused whole at every read, so no shipping path and no planted store can make one (the entry's attack) | E2: `'*'` with the four peer routes refused, with one of them refused, a `'claude'` Orchestrator scope still accepted; the same three for an invite | the main session's default; 379 D12 |
| D3 | **The hash and the lines.** NORMALIZE's tuples are UNCHANGED in shape: a held row appends `[project, level, agent, routes, invite]` and an invite is `['invite-v1', id, project, name, level, routes, agent, end]`, so `'*'` is hashed in the agent slot and a `'claude'` row or invite hashes byte for byte as at `0f6df6bc` (a door with none still `ad177978…`). The algorithm label stays `sha256-pocket-exec-v3`. The lines: an every-agent device `Allows "<label>", key <fp>, to read the agent sessions in <folder>` (`read and write to` at Read and write); an every-agent invite `Lets the first Mac that opens your link before <Ddd HH:MM> read your agent sessions of <name> (<folder>).`; a `'claude'` device or invite draws its parent line byte for byte, and an Orchestrator one its 379 line | the line is the hashed fact his press records, so it says what the scope reaches; a pre-380 record's lines must not move, or his door would ask again for nothing | E3: a `'claude'` held twin and invite hash to the parent's values (fixture of §2.2's step 5 recomputed at HEAD, `4461d9eb…`-shaped, recorded by the builder at both trees); a `'*'` twin hashes apart; each line exactly as written here | 377 D5, D6; 378 D3, D4 |
| D4 | **The join.** `invites.ts`'s `draftNow` composes `agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT`: EVERY Sessions draft made from this phase on is an every-agent invite, and only a press on Make link makes one. `joinedDeviceOf` copies `invite.agent` into the scope (it wrote `POCKET_DEVICE_AGENT`). `isPocketFulfilment` accepts an invite whose agent is either literal, never `'*'` beside a peer route, and requires the device's scope agent `===` the invite's agent (`want` built from `invite.agent`). Its refused widenings grow from twelve to FIFTEEN: (13) a `'*'` device over a `'claude'` invite, (14) a `'claude'` device over a `'*'` invite (not the agreed shape), (15) a `'*'` invite carrying the four peer routes | the join is the one writer with no press, so it must write exactly what his press agreed to; an open invite made at 0.121.0 (`'claude'`) still joins as Claude Code alone after the upgrade | `p378-invite.test.ts` A12 rows 13 to 15 (moved, named) and E4: a Sessions draft's agent `'*'`, an Orchestrator draft's `'claude'`; a stored `'claude'` invite joined writes a `'claude'` device | the main session's default; 378 D9 |
| D5 | **The reach.** `sessionInScope(session, scope)`: on this Mac (`machine` and `machineGone` undefined), `projectPath === scope.project`, and the agent: for `'claude'` exactly `session.agent === POCKET_DEVICE_AGENT` as today; for `'*'` `LAUNCHABLE_AGENT_IDS.includes(session.agent)` (imported from `../agents/registry`, a compiled table no configuration reaches), and NEVER `session.agent === scope.agent` (a session whose agent were literally `'*'` would match). A shell (`'shell'`), an overlay-only id, an IDE capture id, another folder, another machine and a gone machine are outside. `projectInScope` is unchanged | his words name "agents"; Phase 346's start (his answer 7) refuses a shell and an overlay-only id for the same door, and refusal 5 forbids configuration widening what a device reaches; a shell is the one session whose screen and keys are his own login shell | E5, DRIVEN over every one of the 13 launchable ids (inside), `shell`, `'*'`, an overlay-only id, `cursoride`, `copilotide`, a decomposed and a trailing-slash folder, another machine and a gone machine (outside); a `'claude'` scope keeps exactly its parent's answers over the same sessions | §0.1 items 2, 7; 346 his answer 7; CLAUDE.md refusal 5 |
| D6 | **No silent widening.** `raisedScopeOf` and `loweredScopeOf` KEEP `scope.agent` (they wrote `POCKET_DEVICE_AGENT`); `devicesWithScope` is unchanged. A level press never moves the agent: a raise of a `'claude'` Mac keeps it Claude Code's, a lowering of a `'*'` Mac keeps it every agent's and is still a subtraction (`isPocketSubtraction` composes through `loweredScopeOf`, so it follows). An agent change is never a subtraction and no shipping path makes one. NO WIDEN IS OFFERED for a Mac or an open link made before this phase: he removes it and shares again (§14) | the main session's default, told to him; a lowering that rewrote the agent to `'claude'` would narrow silently and break the subtraction check for an every-agent Mac | E6: raised and lowered of each literal keep it; `isPocketSubtraction` true for the lowering of a `'*'` Mac, false for a `'*'` → `'claude'` change and for `'claude'` → `'*'` (its own row, not just a raise) | the main session's default; 378 D15, D16 |
| D7 | **The downgrade.** Nothing is written for 0.119.0 to 0.121.0: their readers drop an every-agent held row (`scope`) and an every-agent invite (`row`) whole (§0.1 item 3), the record over the newer store reads `changed`, the door publishes nothing until his Allow, and the every-agent Mac is refused at the handshake. A pre-380 Claude Code Mac is read and served as before once he allows. Back at HEAD the dropped row is read again only if 0.121.0 never wrote the store (378's landing note: its Allow writes no store); either way it is never wider | the main session's default; measured, not assumed | the probe's DG arm (§10) and E7: the parent's reader over a store HEAD wrote with a `'*'` Mac and a `'*'` invite (the §2.2 harness, kept by the probe builder as a fixture recorder, D20) | §0.1 item 3; 378 landing notes |

### 3.2 The door's answers (builder `main`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D8 | **One reach, read and write.** The reads (`scopedPocketFacts`) and the writes (`scopedPocketWrites` through the host's `sees`) already ask `sessionInScope`; nothing else decides reach, so D5 widens both and no second predicate is written. The blocked read, the session page, turns, the screen, scrollback and the four writes reach an every-agent scope's sessions; a session outside is the id nobody has, as today | 377 D10, D15 hold for every agent with no new code path | E8, DRIVEN through `createDeviceRoutes` and `scopedPocketWrites` over a held `'*'` device: a Codex, a pi and a Gemini session in the folder read `ok` and are written; a shell there and a Codex of another folder 404 and are handed `''` | 377 D10 |
| D9 | **The press and the message stay Claude Code's and Codex's.** `src/main/reply/gate.ts` does not move. A held device's page of a Gemini session carries no `reply` (the reader's gate), so the joining Mac draws no answer line and no pressable digit there, and its `choose` and `say` on such a session answer the verb's own refusal (`unpressable`, `unsayable`) | his words name the phone's reach, and the phone's press and message are these two agents' | E9: a held `'*'` device's page of a Gemini session has no `reply`; `choose` and `say` on it are refused by the verb's own words, nothing typed; on a Codex session both are offered | §0.1 item 4; 318 D11, D14 |
| D10 | **No new route, no new level.** `POCKET_LEVEL_ROUTES`, `POCKET_ORCHESTRATOR_ROUTES`, the route table, the ledger and the frozen sets do not move; `servedForDevice` and `peerRoutesForDevice` do not move | the widening is WHICH sessions, never which routes | `conformance:pocket` DS1, PR1, PR2 unchanged and green; `gate:onlyadd` green with no freeze | 377 D7 |
| D11 | **The agent on the held path only.** `device-routes.ts`'s `sessions`, after the phone's path has returned and in the same synchronous turn as `level`, answers a held device each row as `{ ...row, agent }`, `agent` the registry id of the session the row names, read from ONE `deps.facts.sessions()` read in that turn (every held row's session is in it, because the composer read the same list in the same turn); a phone's answer is the composer's own object, untouched. `PocketSessionsRow` gains `agent?: string` appended last, documented "a held device's alone (Phase 380); never on a phone's answer". The answer's last key stays `level` | the joining Mac must learn each row's agent (§0.1 item 1); a phone's bytes must not move; a 0.119.0 to 0.121.0 joiner ignores an unknown row key (`sessionsAnswerHolds` reads named keys only, read at the parent), so an old joiner of a new owner still lists | E10: a held device's rows each carry their session's agent as the row's last key, a `'claude'` device's every row `'claude'`; the phone's answer `===` the composer's object with no `agent` on any row; `build/p378/fixtures/parent-phone.json` and `build/p377/fixtures/parent-answers.json` byte for byte at HEAD | 378 D31 |

### 3.3 The joining Mac (builders `main` and `renderer`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D12 | **One agent rule.** `src/main/sharing/sessions.ts` declares `sharedAgentOf(raw: unknown): string`, ONE function, and nothing else reads a row's `agent`: absent (`undefined`) answers `'claude'` (an owner on 0.121.0 or older, whose scope is Claude Code's alone, so this is true); a string that is one of THIS Mac's `LAUNCHABLE_AGENT_IDS` answers itself; anything else (an unknown id, `'shell'`, `'*'`, a number, an object, a 64 KB string) answers `'shell'`, drawn as a plain shell. `heldRowsOf` keeps it on `SharedRow` beside the held name and the three status fields, and `sharedSessions()` sets `agent` from it where it wrote `'claude'`; the list's change test (`sessions.ts:536`) includes it. `client.ts`'s `sessionsAnswerHolds` does NOT judge it: an agent never refuses an answer, as a name never does (378.1 D4) | the owner's door is whoever wrote the link, so no id it sends is drawn unless this Mac's own compiled registry has it; an owner that sends none is older and Claude Code's | J1 to J4 in `p380-joiner-agents.test.ts`: the eight shapes above; a 0.121.0-shaped answer (no `agent`) lists every row as Claude Code; an answer with one hostile agent still lists every row; a row's agent moving is broadcast | 378 D30; 378.1 D4, D7 |
| D13 | **Orchestrator joins and the way back keep Claude Code.** An Orchestrator join's rows go through the same `sharedAgentOf` (its owner's scope is `'claude'`, so every row says so); `wayback-client.ts`, `wayback-door.ts`, `setup.ts` and `keys-env.ts` do not move | the main session: Orchestrator stays Claude Code only | J5: an Orchestrator join's rows all `'claude'`; `conformance:pocket` WB1 to WB7 unchanged and green | §0.1 item 6 |
| D14 | **A shared session is no agent's on the joining Mac's own paths.** Every main path that keys on a session's agent and takes the core's merged list (the activity monitor, harvest, codex repair, the overview, usage, the door's own facts) already skips a shared session (`isSharedSessionId`, `ownSessionsOf`, `withoutSharedFacts`), because a shared row was a `'claude'` row before. The `main` builder lists each such path in §As built with the guard it asks, and none is changed unless one acts on a shared row | a `'codex'` or `'pi'` shared row must not reach a Codex or pi path that only a `'claude'` row used to skip by accident | J6: the core's merged list with a shared `'codex'` and `'pi'` row through the door's facts (`withoutSharedFacts`) lists neither; the paths found are named | 378 D30, D32 |
| D15 | **The pane for every agent.** `PaneFor` already sends every shared session to `SharedPane`, which draws the door's grid whatever the agent; the dock, the strip, the split header and the tab draw each shared session's own `AgentIcon` from `session.agent` (unknown ids already draw the shell mark). The answer line and a pressable digit are drawn only from the owner's reply offer (D9). No renderer file branches on a shared session's agent | 378 D35, D38 hold for every agent with no new code | R1 in `p380-surfaces.test.tsx`: a shared `'gemini'` session renders through `SharedPane` with Gemini's mark in the dock, a `'shell'` one with the shell mark, and no answer line without a reply offer | §0.1 items 4, 5 |

### 3.4 The words (builder `renderer` for the window's; `main` for the hashed lines of D3)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D16 | **The status says each share's reach.** `SharedJoinedMac` and `SharedOpenInvite` (src/shared/ipc/sharing.ts) each gain `everyAgent?: true`, appended last, set by the host's sharing status (`src/main/pocket/ipc.ts` beside `flavor`) exactly when the scope's or invite's agent is `POCKET_EVERY_AGENT`; absent means Claude Code alone, so a status a build before this one composed reads narrower, never wider. An Orchestrator row never carries it | the renderer draws the mark per row from main's fact, never from a guess | E11: the status over a `'claude'` Mac, a `'*'` Mac, a `'claude'` link, a `'*'` link and an Orchestrator Mac sets the key on the two `'*'` rows alone | 379 D13's `flavor` |
| D17 | **Settings, Shared Projects.** The page's top glyph line (Claude Code's mark and `Claude Code sessions only`) is REMOVED. A joined Mac's row and an open link's row that reach Claude Code alone (no `everyAgent`, Orchestrator or not) draw Claude Code's mark (14 px, `sharing-glyph`) after the row's label, with `title` and `aria-label` `CLAUDE_ONLY`; an every-agent row draws nothing more. `FLAVOR_LINE.sessions` becomes `They see your agent sessions, and type into them if you allow.`; the Orchestrator line does not move. The empty face reads 57 words (was 58) and the page with nothing 59 (was 64: the title's 2 and the face's 57) | the page held both kinds of share once this phase lands, so one line for the whole page would be false of one of them; the mark with its hover says it on the row it is true of, with no word on the resting face | `p3793-empty-face.test.tsx` E8 (moved, named, its spelled list), `p378-surfaces.test.tsx` and R2: no page-level glyph line; the mark on a `'claude'` Mac's and link's row with the hover and none on an every-agent row | his "an icon say so"; just enough words |
| D18 | **The sheets.** The share sheet's glyph line draws Claude Code's mark only for an Orchestrator draft (its line names Claude Code); a Sessions draft draws main's every-agent line with no mark. The join sheet draws its glyph line (`CLAUDE_ONLY`) only for an Orchestrator arrival (`arrivalIsOrchestrator`): a Sessions link cannot say which agents before Join, because the owner may be on 0.121.0 (Claude Code alone) or later (every agent), and `You get: Sessions, to read` is true of both. The joining sheet's third row is `Sessions` (`STEP_SESSIONS = 'Sessions'`) with no mark, for every attempt. Word counts: the join sheet 17 (was 21), the joining sheet 19 (was 21), the three Sessions sheets 72 (was 79; main's line is one word shorter), each under the brief's ceilings | a word drawn before Join must be true whatever the owner's version; the mark follows only a line that names Claude Code | `p378-surfaces.test.tsx` S3 (moved, named) and R3: a Sessions arrival draws no glyph line, an Orchestrator one draws it; the joining sheet's third row has no `AgentIcon` | §0.1 item 8 |
| D19 | **Every word once.** Every new or changed word is declared in `src/renderer/sharing/sharing-copy.ts` (`STEP_SESSIONS`, `FLAVOR_LINE.sessions`; `CLAUDE_ONLY` kept, now the hover and the Orchestrator join line) or, for the hashed lines, in `pairing.ts`'s one composer each (`shareLineOf`, `scopedDeviceLine`), the agent words chosen there by ONE helper (`agentWordsOf(agent)`, `Claude Code` or `agent`). No word says phone (`conformance:pocket` RA3), none names tmux | CLAUDE.md's growth guardrail; RA3 | R4: the spellings are declared once (a grep over `src/renderer`); `conformance:pocket` RA3 green | 378 §5 |

### 3.5 The proof's own pieces

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D20 | **The parent harness is committed as a recorder.** The probe builder commits §2.2's harness as `build/p380/scope-at/{scope-at.test.ts,vitest.config.mts}` (its header naming this phase; the parent path a run-time argument, its log mock built from the tree it is handed) and its parent output as `build/p380/fixtures/parent-scope.jsonl`, with a `build/p380/scope-at/README` line saying how to run it at either tree; the integrator runs it at HEAD and at `wt-p380-parent` and names every line that differs (only D1 to D6's: the reader accepting `'*'`, the `'*'` rows kept, the new lines) | the parent measurement is evidence a verifier must be able to re-run, and a second reading of the store at 0.121.0 is D7's proof | the method's "measure the parent" |

---

## 4. The design, item by item (what each builder writes)

1. **`device-scope.ts`** (main): D1, D2, D5, D6; its header's contract rewritten to say a Sessions scope since Phase 380
   is Claude Code's (`'claude'`, made before) or every launchable agent's (`'*'`), that an Orchestrator scope is always
   `'claude'`, and what 0.119.0 to 0.121.0 do with `'*'`. It imports `LAUNCHABLE_AGENT_IDS` from `../agents/registry`
   (a compiled table) and stays pure.
2. **`pairing.ts`** (main): D2 (`pocketInviteOf`), D3 (`shareLineOf`, `scopedDeviceLine`, through one `agentWordsOf`),
   D4 (`joinedDeviceOf`, `isPocketFulfilment`), the header's two sections ("A device held to one project", "A Mac that
   joins by a link") saying the agent is one of two literals.
3. **`invites.ts`** (main): D4 (`draftNow`), its header ("for the Claude Code sessions of one folder" → the agent the
   invite names).
4. **`device-routes.ts`** (main): D11; its header gains a section "A held device is told each row's agent (Phase 380)".
5. **`ipc.ts`** (main): D16 in the sharing status beside `flavor`.
6. **`src/shared/ipc/pocket.ts`** and **`src/shared/ipc/sharing.ts`** (main, FIRST, exactly §6): the three appended
   optional fields.
7. **`src/main/sharing/sessions.ts`** (main): D12, D13; its header's "## Names" gains "## Agents (Phase 380)".
   `client.ts`'s comment at 1311 ("The Claude Code sessions the owner's door lets this Mac see") and `server.ts:89` and
   `keys-env.ts`'s header item 1 are corrected where they say a Sessions share is Claude Code's; no code there moves.
8. **The renderer** (renderer): D15, D17, D18, D19 in `sharing-copy.ts`, `ShareSheet.tsx`, `JoinSheet.tsx`,
   `JoiningSheet.tsx` and `SharedProjectsSection.tsx`; `sharing.css` only if the row mark needs a rule (tokens only).

---

## 5. Words (every word a person reads that moves)

| Surface | Before (0.121.0) | After |
| --- | --- | --- |
| Settings, Shared Projects, top | Claude Code's mark, `Claude Code sessions only` | nothing |
| A joined Mac's or open link's row reaching Claude Code alone | (the page's line) | Claude Code's mark after the label, hover `Claude Code sessions only` |
| An every-agent row | (the page's line) | nothing more |
| The empty face, Sessions | `They see your Claude Code sessions, and type into them if you allow.` | `They see your agent sessions, and type into them if you allow.` |
| The share sheet, Sessions | Claude Code's mark, `Lets the first Mac … read your Claude Code sessions of p1 (/f).` | no mark, `Lets the first Mac … read your agent sessions of p1 (/f).` |
| The share sheet, Orchestrator | unchanged | unchanged |
| A held device's line (Details, the raise) | `… to read the Claude Code sessions in /f` | `'*'`: `… to read the agent sessions in /f`; `'claude'`: unchanged |
| The join sheet, Sessions link | rows, then Claude Code's mark and `Claude Code sessions only` | rows only |
| The join sheet, Orchestrator link | unchanged | unchanged |
| The joining sheet, third row | Claude Code's mark, `Claude Code sessions` | `Sessions` |

No new sentence; no word says phone; the counts are D17's and D18's.

---

## 6. The seams (exact text; written FIRST by `main`, read by the others)

```ts
// src/main/pocket/device-scope.ts
export const POCKET_DEVICE_AGENT = 'claude' as const;   // unchanged
/** PHASE 380 (build/p380/SPEC.md D1): every launchable agent's sessions. A Sessions scope's or invite's alone. */
export const POCKET_EVERY_AGENT = '*' as const;
export type PocketDeviceAgent = typeof POCKET_DEVICE_AGENT | typeof POCKET_EVERY_AGENT;
// PocketDeviceScope.agent: PocketDeviceAgent

// src/shared/ipc/pocket.ts, PocketSessionsRow, appended last:
  /**
   * PHASE 380 (build/p380/SPEC.md D11): the registry id of the session this row
   * names, on a HELD device's answer alone (device-routes.ts); never on a
   * phone's. A Mac that joined holds it to its own registry (D12).
   */
  agent?: string;

// src/shared/ipc/sharing.ts, SharedJoinedMac and SharedOpenInvite, each appended last:
  /**
   * APPENDED (Phase 380, D16). True when this Mac or link reaches every
   * launchable agent's sessions of the folder; absent means Claude Code's alone,
   * so a status a build before this one composed reads narrower, never wider.
   * Never on an Orchestrator row.
   */
  everyAgent?: true;

// src/main/sharing/sessions.ts
/** PHASE 380 (D12): the agent a shared row is drawn as. The one reader of a row's `agent`. */
export function sharedAgentOf(raw: unknown): string;
```

---

## 7. What moves on purpose

- A Sessions link made from this phase on reaches every launchable agent's sessions of its folder; its line, its
  device's line and its hash say so.
- A held device's `/v1/sessions` rows carry `agent`.
- The joining Mac draws each shared row as its agent.
- The words of §5.
- The gates' rules and arms of §8, each named.

Nothing a phone reads, no route, no level list, no frozen set, no phone build, no menu, no Orchestrator behaviour and
no pre-380 share moves.

---

## 8. The gates

### 8.1 `conformance:pocket` (builder `gates`; `build/conformance-pocket.mjs`)

Moved on purpose, each named in the commit body:

| Rule | Moves to |
| --- | --- |
| DS2 | `POCKET_DEVICE_AGENT` is `'claude'` and `POCKET_EVERY_AGENT` `'*'`, each declared once under `src/`, in `device-scope.ts`; `pocketDeviceScopeOf` compares the agent it read with `===`/`!==` to those two and nothing else; `sessionInScope` reads exactly `machine`, `machineGone`, `agent` and `projectPath`, calling nothing but ONE `LAUNCHABLE_AGENT_IDS.includes(` on the every-agent arm; DRIVEN adds `'*'` accepted, D1's spellings refused, D5's matrix |
| DS4 | DRIVEN adds a `'*'` twin hashing apart from its `'claude'` twin and from its other level, and D3's every-agent line; `ad177978…` and the nine lines unchanged |
| SP1 | DRIVEN adds a `'*'` invite's slot holding `'*'` in its agent place and D3's every-agent share line; a door with none still `ad177978…` |
| SP2 | the honest join of each literal accepted and D4's FIFTEEN widenings refused |
| SP9 | the level AND each row's `agent` on the scoped path only, after the phone's path has returned; DRIVEN, a phone's answer the composer's own object with no `agent` on a row |
| SP10 | DRIVEN adds the lowering of a `'*'` Mac a subtraction and an agent change not |
| PR6 | DRIVEN adds that a raise and a lowering keep the agent |
| PR7 | a Sessions invite's routes the read list and its agent `'*'`, an Orchestrator invite's agent `'claude'`; a `'claude'` Sessions invite's line the parent's, a `'*'` one's D3's, an Orchestrator one's 379's |

New rules (EA1 to EA6, after RA3, so the count reads 237):

| Rule | Holds |
| --- | --- |
| EA1 | THE TWO LITERALS AND THEIR ONE WRITER: no file under `src/` but `device-scope.ts` spells `'*'` as an agent value; `POCKET_EVERY_AGENT` is named under `src/main/` only in `device-scope.ts`, `pairing.ts`, `invites.ts`, `ipc.ts` (D16) and tests; `invites.ts` names it once, inside `draftNow`, under a condition on the flavor; `joinedDeviceOf`'s scope agent is `invite.agent` |
| EA2 | NO ORCHESTRATOR EVERY AGENT: `pocketDeviceScopeOf`, `pocketInviteOf` and `isPocketFulfilment` each refuse `'*'` beside a peer route; DRIVEN over D2's rows and D4's row 15 |
| EA3 | THE REACH: `sessionInScope`'s every-agent arm reads `LAUNCHABLE_AGENT_IDS` imported from the registry and never compares `session.agent` with `scope.agent` there, and names no `'shell'`; DRIVEN over D5's matrix, a session whose agent is `'*'` outside |
| EA4 | NOTHING MOVES THE AGENT: `raisedScopeOf`, `loweredScopeOf` and `devicesWithScope` set no agent but `scope.agent`; no object literal in the domain writes a scope's `agent` but `pocketDeviceScopeOf`'s return, `joinedDeviceOf`'s and those two |
| EA5 | THE JOINER'S ONE RULE: `sharedAgentOf` is declared once, in `src/main/sharing/sessions.ts`, reads `LAUNCHABLE_AGENT_IDS`, answers `'claude'` for `undefined` and `'shell'` otherwise; it is the one reader of a row's `agent` under `src/main/sharing/` and `client.ts` names no `agent` of a sessions row; `wayback-client.ts` and `setup.ts` still stamp `'claude'`; DRIVEN over D12's eight shapes |
| EA6 | THE STATUS: `everyAgent: true` is set in `ipc.ts` only under a test of a scope's or invite's agent `=== POCKET_EVERY_AGENT`, never beside `flavor: 'orchestrator'` |

Each new or moved clause gets an in-memory self-test that turns it red beside a control that stays green, as the file
already does.

### 8.2 `ablation:p313` (builder `gates`; `build/ablation-p313.mjs`)

At least one arm per new clause and per moved DRIVEN clause, each red on the rule or vitest case that owns it, in a new
`agents` check over `p380-every-agent.test.ts` and `p380-joiner-agents.test.ts` (and the moved `p378-invite.test.ts`
rows): among them the reader accepting `'*'` with a peer route, `sessionInScope` comparing `session.agent ===
scope.agent` for `'*'`, a `'shell'` added to the reach, `loweredScopeOf` writing `POCKET_DEVICE_AGENT`, `draftNow`
writing `'*'` for an Orchestrator draft, `joinedDeviceOf` writing `POCKET_DEVICE_AGENT`, the fulfilment dropping the
agent from `want`, `device-routes.ts` adding `agent` on the phone's path, `sharedAgentOf` answering the raw id, and
`everyAgent` set for an Orchestrator row. The builder states the new total (935 before).

### 8.3 `conformance:pocket:hostile` (builder `gates`; `build/p313/hostile-client.mts`)

New arms EV1 to EV10 through the shipping door with a held device planted as SD's are: EV1 a `'*'` device at Read lists
its folder's sessions of every agent the world holds (Claude Code, Codex, pi, Gemini, OpenCode), each row carrying its
agent, and no shell, no other folder, no far session; EV2 the four reads of each, `ok`, and of the shell and the far
ones, the id nobody has with no reader asked; EV3 at Read and write `keys` and `paste` on the pi session act once on
its real id; EV4 `choose` and `say` on the Gemini session are the verb's own refusal and type nothing, on the Codex one
they act; EV5 the same four outside handed `''`; EV6 a `'claude'` device over the same world still lists Claude Code
alone (SD1b's answer); EV7 the phone's `/v1/sessions` over the same world equal to the parent recorder's and with no
`agent` on a row; EV8 a planted `'*'` scope beside the four peer routes is dropped and its signer is never served; EV9
a `'*'` link joined writes a `'*'` device and a `'claude'` link (planted, as 0.121.0 made it) a `'claude'` one; EV10 a
query naming `agent=shell` or `agent=*` adds nothing. SD1 to SD12, IN2 to IN13 and OR0 to OR9 do not move (their
planted scopes are `'claude'`, and an Orchestrator link is `'claude'`); IN1 moves on purpose, named: a link the HEAD
draft makes is an every-agent one, so its device's agent reads `*` (IN1b's answer does not move, its folder holding a
Claude Code session and a shell alone), and EV9 holds a `'claude'` link planted as 0.121.0 made it.

### 8.4 The other gates

`gate:onlyadd` (no freeze, green), `conformance:phonecopy` (green; it reads none of these files), `gate:sharedfolder`
(green; no file call is added under `src/main/sharing/`), `gate:contract` (§ the table), `conformance:agents` (green;
the registry is only read), `npm test`. Nothing else moves; a gate that turns red is a defect, not a re-pin.

### 8.5 The vitest files

`main`: new `src/main/pocket/__tests__/p380-every-agent.test.ts` (E1 to E11) and
`src/main/sharing/__tests__/p380-joiner-agents.test.ts` (J1 to J6); moved, named: `p378-invite.test.ts` (A12 rows 13
to 15, A1 for the Sessions draft's agent), `p377-scope-store.test.ts` (A4's refused agents now exclude `'*'`; a `'*'`
row read back), `p378-door.test.ts` (H7 holds the row `agent` on the held path), `p379-*.test.ts` only where they spell
`POCKET_DEVICE_AGENT` for a Sessions scope, `p378-client.test.ts` (the listed rows' agent). `renderer`: new
`src/renderer/sharing/__tests__/p380-surfaces.test.tsx` (R1 to R4); moved, named: `p378-surfaces.test.tsx` (S3's
counts), `p3793-empty-face.test.tsx` (E8's spelled words and counts), `p3782-unchanged.test.tsx` and
`p3782-connection.test.tsx` and their JSON fixtures where they read the top glyph line, `p379-surfaces.test.tsx` where
it reads a Sessions word. Every new test runs under `TZ=UTC` too before it is reported (his rule for CI).

---

## 9. The menus

None move. File → Share Project… and Join a Shared Project…, a project tab's and the + menu's rows, and the Shared with
row's native menu (Read, Read and write, Remove…) are as at `0f6df6bc`. No widen row is added (D6).

---

## 10. The app run: `probe:p378`, extended (builder `probe`)

`build/p378/probe-p378.mjs` gains a SECOND parent, `P380_PARENT_CHECKOUT` (a built `0f6df6bc`, the main session's
`wt-p380-parent`; exit 2 without it when any arm below is asked), beside `P378_PARENT_CHECKOUT`. Its world gains, in
P1, ONE session of EVERY launchable registry row (the 13 of `LAUNCHABLE_AGENT_IDS`, read from the checkout's own
registry through the pinned tsx, never listed by hand), each `build/p337/key-recorder.mjs` behind an `exec -a <bare
binary name>` wrapper that first prints one line naming its agent (so its screen and the bytes it read are both its
own), Claude Code and Codex still `build/p318/stand-in.mjs` where `say` and `choose` are graded; in P2 a Codex and a
Gemini of the same kind (outside). Every bare name resolves to the run's own wrapper on the closed PATH along the walk
the app's create makes (copy `probe:p346`'s installs fence by import where it exports one), and `agents:list` is read
back: exit 2 unless the 13 resolve there and nothing else. No vendor process runs and no token is spent.

| Arm | What it does | Graded on |
| --- | --- | --- |
| E0 | AFTER PA, the OWNER at `P380_PARENT_CHECKOUT` (0.121.0) on the same profile: Share P1 → link L0; a second joiner profile `<run>/joiner0-profile` (socket `gmux-p378k…`, no path a prefix of another) at 0.121.0 joins L0 | L0's line names `Claude Code sessions`; joiner0's tab lists exactly P1's Claude Code sessions (none of the other 12, no shell); the record and hash after the join |
| E1 | H0 at HEAD (unchanged arm) now also: the owner publishes with NO press over the store holding joiner0 | the record's hash and lines byte for byte E0's last; joiner0 still lists Claude Code's alone and its rows carry `agent: 'claude'` at the owner's door; Settings draws joiner0's row with Claude Code's mark and no top glyph line |
| SH, LK, JN (moved, named) | the HEAD Share is an every-agent link | SH: the line `… read your agent sessions of p1 (…).` with no mark; LK: the join sheet with no glyph line; JN: the joiner's tab lists P1's 13 agent sessions, each drawn with its OWN agent mark (the dock's `AgentIcon` read from the DOM), no shell, nothing of P2 |
| RD (moved) | the joiner opens EACH of the 13 | every row of the joiner's terminal equal to the owner's own `capture-pane -p` of that pane |
| LV (moved) | after his raise, one key and one paste into EACH of the 13 | each byte in that agent's own key-recorder log and in no other; `say` and `choose` only where offered (Claude Code, Codex), and for Gemini no answer line drawn and no request sent for a digit; P2's Codex and the P1 shell answered as an id nobody has with nothing in any log |
| DG | the OWNER's last launch: with an every-agent Mac joined (the HEAD joiner, or J2's node client joining a fresh link), quit and relaunch at `P380_PARENT_CHECKOUT` | the door reads `changed` and publishes nothing until the probe presses Allow through main; after it the every-agent Mac's requests are refused at the handshake and its client strip says not answering; joiner0 (Claude Code alone) reads as before; the parent's `readPocketStore` through its inspector holds no `'*'` row and no `'*'` invite; never wider |
| PH, SEC, RUN (unchanged) | | PH: every phone answer H0's but the clock, no `agent` on a row |

Every other arm reads as it does today, its expectation moved only where a word of §5 moved (named in the commit body).
The new joiner0 launch names its socket on its last launch; each copy's last launch names its own. Not yet measured;
budget 12 to 25 minutes (the 378 run was 135 to 404 s, plus two launches and 13 sessions). `--grader-self-test`,
`--list-graders` and `--preflight` start nothing (run them with `node`). The probe builder also moves the graders of
`probe:p3782` (`build/p3782/probe-p3782.mjs`'s `sessionsLine`, `build/p3782/fixtures/graders.json`'s share line and
glyph line entries) and of `probe:p379` (`build/p379/probe-p379.mjs` and its fixtures where a HEAD Sessions share's line
is graded), each to §5, and runs each's `--grader-self-test`; `probe:p377` does not move (its planted scopes are
`'claude'`), and is run by the verifier unchanged as the proof that a pre-380 scope still reaches Claude Code alone.

---

## 11. The proof (Tier 3): two lenses

- **Lens A, real data and the parent, re-derived.** `probe:p378` extended (§10) beside both parents; `probe:p377`
  unchanged at HEAD beside its own parent (`fa76ffd4`, built by the verifier, said); `build/p380/scope-at` at both
  trees with every differing line named; the verifier's OWN canonical text of an every-agent tuple and invite slot,
  written from D3's words and not from `pairing.ts`, equal to the shipping hash for a `'*'` and a `'claude'` store, and
  the `'claude'` store's hash equal to the parent's. Independent method: a per-agent matrix over every launchable row
  graded on the stand-ins' own logs, and a hash the builder did not write.
- **Lens B, the attack.** A hostile fixture of the verifier's own against the shipping readers and door: an `agent` of
  every other spelling (cased, padded, NUL, a registry id, `'*'` beside one peer route, a JSON array, a 64 KB string, a
  sixth key, the key missing), a Phase 378 scope replayed with `'*'` (its record now `changed`), an invite whose stored
  routes hold a peer route and `'*'`, a join presenting over a `'claude'` invite with a device scope rewritten to
  `'*'`, a session whose agent is `'*'`, `'shell'`, `'SHELL'`, an overlay-only id and an IDE id inside an every-agent
  folder, a hostile owner door sending `agent` of each of those on its rows to a HEAD joiner, and the downgrade
  (0.121.0's reader over HEAD's store, in the app). Independent method: an attack the builder did not write, and the
  parent measured.

Each lens names what it did that no builder did. A lens that returns nothing is needs_work.

---

## 12. Builders, disjoint files, and the integrator

### 12.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `main` | `src/shared/ipc/pocket.ts` and `src/shared/ipc/sharing.ts` (FIRST, exactly §6); `src/main/pocket/{device-scope,pairing,invites,device-routes,ipc,server}.ts`; `src/main/sharing/{sessions,client,keys-env}.ts` (`client.ts`, `server.ts` and `keys-env.ts` comments only); new `src/main/pocket/__tests__/p380-every-agent.test.ts`, new `src/main/sharing/__tests__/p380-joiner-agents.test.ts`; moved, named: `src/main/pocket/__tests__/{p377-scope-store,p378-invite,p378-door}.test.ts`, any `src/main/pocket/__tests__/p379-*.test.ts` and `src/main/sharing/__tests__/{p378-client,p379-*}.test.ts` whose Sessions expectations move |
| `renderer` | `src/renderer/sharing/{sharing-copy.ts,ShareSheet.tsx,JoinSheet.tsx,JoiningSheet.tsx,sharing.css}`, `src/renderer/settings/SharedProjectsSection.tsx`; new `src/renderer/sharing/__tests__/p380-surfaces.test.tsx`; moved, named: `src/renderer/sharing/__tests__/{p378-surfaces,p379-surfaces,p3782-connection}.test.tsx`, `src/renderer/settings/__tests__/{p3793-empty-face,p3782-unchanged}.test.tsx` and `src/renderer/settings/__tests__/fixtures/{p3782-unchanged,p3793-parent}.json` where they read a moved word |
| `gates` | `build/conformance-pocket.mjs`, `build/p313/hostile-client.mts` (and `build/p313/hostile-client.mjs` only if its wrapper must name a new file), `build/ablation-p313.mjs` |
| `probe` | `build/p378/**` (probe, `phone-at.mts` only if it must, fixtures, graders), `build/p380/scope-at/**` and `build/p380/fixtures/**` (new, D20), `build/p3782/{probe-p3782.mjs,fixtures/graders.json}`, `build/p379/{probe-p379.mjs,fixtures/**}` where a Sessions word is graded, `build/p377/**` only if it must move (it should not), `package.json` and `build/verification-checks.mjs` (the `probe:p378` entry's environment and classification only), and in `CLAUDE.md` the rows of `probe:p378` (the two parents, the new arms, the budget) and of `conformance:pocket` and `ablation:p313` ("Since Phase 380" sentences naming the moved and new rules and the arm total) |
| integrator | `CHANGELOG.md` (§13), `docs/audits/contract-baseline.txt` (only if `--check` moves, every line named), this SPEC's `§As built` |

No file is in two lists. The seams are §6: `main` writes the two shared files and `device-scope.ts`'s exports first,
and `renderer`, `gates` and `probe` build against §6's text.

### 12.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §0.1, §1, §3, your part of §4, §5, §6 and your rows of §8; run
your vitest (and under `TZ=UTC`) and the gates your files trigger under sb.sh; report every file, decision (entry, spec
or new), command with exit code, load and history stats. `main` runs `build/p377/answers-at.mts` and
`build/p378/phone-at.mts` at its tree before and after and `cmp`s each with its fixture. `gates` proves every new arm
red and every control green and states the counts. `probe` proves its self-test red on each new clause and may run its
app run once, under the lock, and says it is not the verifier's.

### 12.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /System/Volumes/Data`; `uptime`; the two history stats.
2. `… sb.sh … "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings"`, then the same under `TZ=UTC`
4. `… sb.sh … "npm run conformance:pocket"`; `"npm run conformance:pocket:hostile"`
5. `build/p377/answers-at.mts` and `build/p378/phone-at.mts` at HEAD and at `wt-p380-parent`, `cmp` each with its fixture
6. `build/p380/scope-at` at HEAD and at `wt-p380-parent`; every differing line named
7. `… sb.sh … "node build/contract-inventory.mjs --check"`
8. `SB_ENV="TMPDIR=<scratch>/tmp/" … sb.sh … "npm run build"` (`gate:onlyadd`, `gate:sharedfolder`, `gate:checks`, `gate:contract`, `gate:electron` inside)
9. `… sb.sh … "npm test"` (the `/bin/ps` native tests outside it, named)
10. `… sb.sh … "npm run conformance:phonecopy"`, `"npm run conformance:agents"`
11. `… sb.sh … "npm run ablation:p313"` (sharded as 379 ran it; the time and load)
12. `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders`, `--preflight`; the same three for `p3782` and `p379`
13. Under the lock, OUTSIDE the sandbox: `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p380-p378parent P380_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p380-parent npm run probe:p378`
14. `git -C /private/var/tmp/tortie-wt/wt-p380 diff --stat e105317a`; the Electron count; the histories; `df -h`

---

## 13. The CHANGELOG item (under `## Unreleased`, Changed)

- A shared project's Sessions link now lets the other Mac see every agent's sessions in that project, not just Claude Code's, and type into them once you allow it. A Mac or link shared before this version keeps Claude Code's alone until you share again, and a Mac on an older version that joins a new link marks every session as Claude Code's.

(One item, unwrapped; the follow-up docs commit adds the commit link.)

---

## 14. What is NOT in this phase

- **Orchestrator for any agent but Claude Code.** `src/main/sharing/setup.ts`, `keys-env.ts`, the way back
  (`wayback-client.ts`, `wayback-door.ts`) and an Orchestrator scope or invite stay `'claude'`; a reader refuses one
  that says otherwise (D2).
- **A widen of a share made before this phase.** No press, row or menu turns a Claude Code Mac or open link into an
  every-agent one; he removes it and shares again. Nothing widens with no press (D6).
- **A per-agent choice on the share sheet** (every agent or Claude Code alone, or a list).
- **Shells and overlay-only agents in a share** (D5); the IDE capture rows are never sessions.
- **The press and the message for any agent but Claude Code and Codex** (`reply/gate.ts` does not move, D9).
- **Any change to what a paired phone reaches or reads**, a route, a level list, a frozen set or a phone build.
- **A link key saying "every agent".** A 0.119.0 to 0.121.0 joiner refuses any key it does not know, so a key would
  stop old joiners joining a new owner at all; the link's grammar does not move (D18 says what the join sheet draws).
- **Read and write from the link**: a join is Read, raised only by his press, as in Phase 378.
- **Anything on 0.119.0 to 0.121.0.** Stated: a joiner on one of those builds that joins an every-agent link lists
  every agent's sessions drawn with Claude Code's mark, under its own `Claude Code sessions only` line; its words are
  that build's. A downgrade of his Mac drops an every-agent Mac and asks one Allow (D7).

## 15. Questions for him (the build proceeds on the defaults)

1. Should a Sessions share also reach plain shell sessions in the folder, as the phone does? Default: no (D5).
2. Should a Mac shared before this version be offered a one-press widen in Settings? Default: no (D6).
3. Should an agent added only by an `agents.json` overlay be reachable? Default: no (refusal 5, D5).
4. (The fix round.) A Mac on 0.119.0 to 0.121.0 that joins a new Sessions link lists every agent's sessions drawn as
   Claude Code's, under its own `Claude Code sessions only` line (measured, §As built's fix round). Should his door
   hold such a Mac to Claude Code's sessions? It cannot tell that Mac's version today: it would need the newer joiner
   to say so on each read, which is a change to the held device's request and is not in this phase. Default: no; the
   CHANGELOG item says it in one clause.

## §As built

Written by the integrator on 2026-12-06 in `wt-p380` (detached at `e105317a`, the phase's whole delta uncommitted: 42
tracked files changed, 6,639 lines in and 552 out, and four new paths: this folder, `p380-every-agent.test.ts`,
`p380-joiner-agents.test.ts`, `p380-surfaces.test.tsx`). All four builders returned and built their parts; the
integrator built no part for a builder.

### The integrator's reconciliation (every file it touched)

| File | What, and why |
| --- | --- |
| `build/ablation-p313.mjs` | The `agents` check also runs `src/main/pocket/__tests__/p378-door.test.ts`, where the main builder put E11 (the status's `everyAgent`) and the moved H7; `EA6a` and `EA6b` carry `alsoRed: ['agents']`, measured red there below. Header and comment say so |
| `build/assert-hermetic-checks.mjs` | `PIPED_MEASURED`'s hostile client row re-measured: 48,030 bytes for 419 arms (46,479 for 409 at Phase 379), under the 49,152 ceiling, read from a green direct run below |
| `build/p378/probe-p378.mjs` | (1) the key recorders' one JSONL reader, written twice by the probe builder (`recorderReads`, `agentReads`, 11 lines each), is one `hexLogSince`; (2) LV waits, before it types into a pane (its keys step and each of the matrix's thirteen), until that pane takes keys (`takesKeys`: its terminal's input on and a picture drawn), then `PANE_SETTLE_MS` (1,500). Measured first: three diagnostic runs of a temporary copy (removed) showed a key typed at once after the raise, or at once after a pane opened, dropped by the pane's own gates (once `This session cannot take keys now. Nothing was typed.`, twice silently), in 1 or 2 of 14 panes a run and never the same two, while the same keys typed 4 s later landed every time. Those gates (`src/renderer/sharing/SharedPane.tsx`, `key-map.ts`, the door's screen) are the parent's, untouched by this phase, so this is a probe timing defect in the moved LV arm, not a regression (stated below) |
| `CHANGELOG.md` | §13's item under `## Unreleased`, a new `### Changed` above the `### Fixed` 379.5 wrote, no link |
| `CLAUDE.md` | The counts the builders left unsaid: `conformance:pocket` 237 rules; the hostile client 419 arms, 48,030 bytes; `ablation:p313` 958 arms (23 its own, 7 re-anchored, the `agents` check over four files); `probe:p3782`'s moved graders and EF's 57 words; `probe:p379`'s moved H0; `probe:p378`'s measured 203 s |

The contract does not move: `node build/contract-inventory.mjs --check` byte-equal (exit 0), so the baseline is not
regenerated. No menu moves (§9). `HELPER_USER_FLOOR` unchanged at 201 (`gate:electron` inside the build: 201 against a
floor of 201).

### The commands, in order (sb.sh unless said; load is the 1-minute average)

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h`, `uptime`, history stats | 0 | 114 GiB free; `742859 1796582628` and `23166 1790702242` | load 2.9 |
| 2 | `npm run typecheck` | 0 | boundaries OK (1,517 files, 0 violations), no runtime cycles, shared types OK | 2 s, 2.5 (again at the end: 0) |
| 3 | vitest `src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings`, then under `TZ=UTC` | 0, 0 | 125 files, 3,588 passed, 3 skipped, both | 139 s for both, 2.1 to 5.5 |
| 4 | `npm run conformance:pocket` | 0 | `PASS: 237 rules, 33633 checks, 34.40 s` | 5.6 |
| 4 | `node build/p313/hostile-client.mjs` (direct, as the row is measured) | 0 | PASS, 419 arms, 48,030 bytes of output | 30 s, 6.4 |
| 5 | `build/p377/answers-at.mts` at HEAD and at `wt-p380-parent` | 0, 0 | each `cmp` with `build/p377/fixtures/parent-answers.json` exit 0 | 5.7 |
| 5 | `build/p378/phone-at.mts <tree> <stable.json>` at HEAD and at the parent | 0, 0 | each stable form `8fbea9fd…5888`, 3,168 bytes, `cmp` with `build/p378/fixtures/parent-phone.json` exit 0 (the raw stdout is not the fixture; the stable form is) | 5.7 |
| 6 | `build/p380/scope-at` at HEAD and at the parent, `TZ=UTC` | 0, 0 | the parent's six lines `4de24bce…`, `cmp` with `build/p380/fixtures/parent-scope.jsonl` exit 0; HEAD's `a35e180a…`; the differing fields below | 5.7 |
| 7 | `node build/contract-inventory.mjs --check` | 0 | byte for byte | 4.9 |
| 8 | `npm run build` (`SB_ENV=TMPDIR=…/integ/tmp/`) | 0 | every inside gate green: `gate:sharedfolder` PASS (6 clauses, 28 of 28 ablations), `gate:onlyadd` PASS (4 frozen sets, 646 requests replayed, `EQUALS build-13`), `gate:electron` 201/201, `gate:checks`, `gate:urlscheme`, `conformance:ios`, contract OK | 62 s, 5.5 |
| 9 | `npm test` | 1 | 1,315 files passed, 6 failed tests: the five known sandbox ones (process-table.native, ps.native ×2, p269's "kills a shell", preview/protocol) and `p378-client.test.ts` C4 (`lines.peak` 4, want ≤ 3, the door's count of open lines) | 129 s, 5.3 rising to 11 |
| 9 | C4's file alone, three times | 0 ×3 | 22 of 22 each | load 5.8 |
| 9 | the five known files and `p378-client.test.ts` OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`) | 0 | 5 files, 68 tests passed | 4.8 |
| 9 | `p379-secret-env.native.test.ts` outside, under lock slot 2 | 0 | 12 of 12 | 4.8 |
| 9 | `npm test` again at the end | 1 | the five known sandbox failures alone; C4 passed. C4 is a timing reading under load (no code it reads moved: `client.ts` is comments only) | 4.9 rising to 15.8 |
| 10 | `npm run conformance:phonecopy`, `conformance:agents`, `gate:sharedfolder`, `gate:onlyadd`, `gate:checks` | 0 ×5 | `phonecopy OK` (3.5 s); agents PASS (7.6 s); sharedfolder PASS (4.1 s); onlyadd PASS (1.5 s); checks PASS (1.1 s) | 19 |
| 11 | `ablation:p313` (see below) | 0 | `PASS in 1616.8 s. 81 ablations`, base 17 checks green | 1,617 s, 24 falling to 5 |
| 12 | `probe-p378.mjs --grader-self-test`, `--list-graders`; the same for `p3782` and `p379`; p378's self-test under `TZ=UTC` | 0 ×7 | p378: 18 graders, 108 clauses, 47 recorded cases; p3782: 13 graders, 89 clauses; p379: 29 graders, 156 clauses | |
| 12 | `--preflight`: p378 with both parents; p3782 with `P3782_PARENT_CHECKOUT=wt-p380-parent`; p379 | 0, 0, 2 | p379 refuses by design: its three parents (`3e87955d`, `3a493fcf`, `cec8c95e`) are not on disk, so `probe:p379` and `probe:p3782`'s app runs are the verifiers' | |
| 13 | `probe:p378`, every arm, OUTSIDE the sandbox under lock slot 2 (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`), `P378_PARENT_CHECKOUT=wt-p380-p378parent P380_PARENT_CHECKOUT=wt-p380-parent` | see below | | |

### `ablation:p313`

A full run is 958 arms at about 20 s each, about five hours, so it was run as Phase 379 ran it. First the integrator's own
anchor reader (`scratch/p380/integ/anchors/anchors.mjs`, the table read as text and imported without running the
harness, each arm's `from` counted in its file) at HEAD and at the parent: HEAD 958 arms, 0 missing, 25 with more than
one match; the parent 935, 0 missing, the same 25; none newly ambiguous and no count moved. Then ONE process,
`P313_SCRATCH` in scratch, `P313_ONLY` the 81 arms on what this phase changed: the 23 new, the 7 re-anchored, every arm
on `device-scope.ts`, `device-routes.ts`, `invites.ts`, `sessions.ts`, `src/shared/ipc/sharing.ts` and the hostile
client, and the DS, SP, PR, EA and A12 arms on `pairing.ts` and `ipc.ts`. Base 17 checks green; 81 of 81 red on the
rule that owns them, measured as a delta; `EA6a` and `EA6b` red on EA6 and `agents` (the integrator's join); every
clone file restored by sha256; the clone gone. 1,616.8 s at 24 falling to 5.

### `build/p380/scope-at`, the lines that differ (HEAD against the parent)

Every difference is D1 to D6's and D11's; no `'claude'` field moved (its reach, its row read back, its line and its
hash are byte for byte the parent's):

- line 1, `reader.*`: `null` → `accepted:*` (D1, D2)
- line 2, `every`: refused by the reader → the reach over ten sessions: Claude Code, Codex, pi, Gemini, OpenCode in P1 `true`; the P1 shell, a session whose agent is `'*'`, an overlay-only id, Claude Code in P2 and Claude Code on another machine `false` (D5)
- line 3, `heldRowAgents` `[none]` → `[claude]`, `heldRowLastKey` `end` → `agent` (D11); `everyRows` and `everyPages` the five agents of P1, each `ok agent=<id>`, every other 404 (D8)
- line 4, `readLabels` gains `mac-every:*`, one `scope` warning fewer (the `'codex'` row still dropped)
- line 5, `readsBack` `35efaf20…` → `4c04fa2b…` ("the store with the every-agent row"); `everyLine` says `the agent sessions` (D3)
- line 6, the invite reader takes `'*'`, its join writes `'*'`, `isPocketFulfilment` of `'*'` over `'*'` `true`, the share line says `agent sessions` (D3, D4)

### `probe:p378`, every arm

| Run | Exit | Arms | Time, load |
| --- | --- | --- | --- |
| 1 | 1 | 17 passed, LV failed (`keys land as their bytes in the key recorder's log`; `one key and one paste reach each of the thirteen agents…`: Claude Code's and Gemini's panes) | 226 s, 4.9 |
| 2 (`P378_KEEP=1`) | 1 | the same, LV alone, reproduced; the door's own log and the stand-ins' logs read: the joining Mac sent nothing for those panes, every one of the other eleven landed | 236 s, 5.5 |
| three diagnostic runs of a temporary copy (`SH,LK,JN,RD,R0,LV`) | 1 ×3 | the cause in the table above; no remount of the pane on the raise (a mark set on its terminal before survived it) | 178, 165, 171 s, 4.4 to 5.1 |
| 3, after the fix | 2 | SH UNREADABLE (`no link was read from the sheet`), so every arm after it; PA, E0, H0, E1 passed | 73 s, 4.7 |
| 4 | **0** | **18 of 18 passed: PA, E0, H0, E1, SH, LK, JN, RD, R0, LV, LW, J2, CX, RM, DG, SEC, PH, RUN** | **203 s, 4.5 to 5.6** |

Run 4's LV: `keysReady` true, the keys write's five `done`, every one of the thirteen panes `ready`, keyOwn and pasteOwn
for each, nothing elsewhere; Codex offered a message (`canSay` true), Gemini nothing (D9). DG: 0.121.0 over a store
holding an every-agent Mac and link reads `changed`, publishes nothing until the Allow pressed through main, then that
Mac is refused and 0.121.0's own reading holds neither; the 0.121.0 Mac still lists P1's two Claude Code sessions.
`probe:p377` is not run here: §10 says it does not move, and its parent `fa76ffd4` is the verifier's to build.

### Duplicated 10+ line blocks

Scanned every changed and new file for windows of 10 non-blank, non-comment lines repeated elsewhere among them. Fixed:
the probe's two JSONL readers (above). Kept, stated: `p380-every-agent.test.ts`'s fake facts against
`build/p380/scope-at/scope-at.test.ts`'s (the recorder must run against a parent tree and import nothing of HEAD's); the
`vi.mock('electron')` block every `src/main/pocket/__tests__` file repeats (a hoisted mock, the existing pattern); the
renderer test's parent-moves helper against `p3793-empty-face.test.tsx` (seven lines in a ten-line window); the probe's
`safely` teardown helper, which every probe of this family repeats as a standalone script; and
`conformance-pocket.mjs`'s self-test loop, the file's own pattern.

### Stated, not fixed

1. **A key typed at once into a shared pane can be dropped (pre-existing, not this phase's).** Right after his raise, or
   right after a pane opens, the joining Mac's pane drops a key typed before it has taken keys, once with `This session
   cannot take keys now. Nothing was typed.` and twice with nothing said; typed a moment later it lands. The code that
   decides it (`SharedPane.tsx`, `key-map.ts`, the door's screen) is the parent's, untouched here. The probe now waits;
   the behaviour is a candidate for the backlog, not a fix in this phase.
2. **`probe:p378` left two scratch tmux servers when it stopped early.** Run 3 stopped after SH and its owner's and
   0.121.0 Mac's servers (`gmux-p378o…`, `gmux-p378k…`) outlived the harness folder, socket files gone; the integrator
   ended both by pid (command read again first, SIGTERM, gone). The probe's early-stop path does not end a copy whose
   last launch never ran; the verifier should name it.
3. **SH read UNREADABLE once in five runs** (`no link was read from the sheet`), and passed in the other four.
4. **`p378-client.test.ts` C4 read 4 open lines at the door once under a full `npm test` at load 11**, and passed in
   four other runs. Not this phase's: no line it counts moved.
5. **E11 lives in `p378-door.test.ts`, not `p380-every-agent.test.ts`** (the main builder's choice, for its host
   stand-ins); the integrator joined that file to the `agents` check.
6. **EA2's join check (`isPocketFulfilment`'s own refusal of `'*'` beside a peer route) is held by the gate as text
   alone**: a device that presents is read by the scope reader first, which refuses that shape (main builder's A12,
   gates builder's EA2c).
7. **`probe:p379` and `probe:p3782` app runs were not run**: their parents are not on disk; their self-tests pass.

### Hygiene

His history read `742859 1796582628` and `23166 1790702242` before and after every run, unmoved. The Electron count at
the end (CLAUDE.md's command): his Tortie (pid 45061) and the Chrome, Tortie and Slack crash handlers, none of this run's.
Lock slot 2 taken and released by each run's trap. The kept world of run 2, the manifest copy, six empty harness
folders and the ignored vite cache under `build/p380/scope-at/` removed. Disk 113 GiB free at the end.


### The fix round

Run once by the fixer on 2026-12-06 in `wt-p380`, over the two verdicts: ATTACK `needs_work` (one major, two nits) and
MATRIX `approved` (two minors, two nits). Every item is fixed or stated below; nothing is dropped, because no scenario
the lenses measured reads worse than the parent once EV7 is fixed. Commands under the history block unless said; load is
the 1-minute average.

| Finding | Lens, severity | What was done |
| --- | --- | --- |
| EV7 compared the door's `/v1/sessions` with a composition made a moment later on the live clock, stripping `ageText` alone, so `at` moved by 1 ms and the arm read `DIFFERS` 3 of 4 runs on an unchanged tree | attack, major | FIXED in `build/p313/hostile-client.mts`: the direct composition is made AT THE ANSWER'S OWN `at` (`createPocketRoutes({ ...facts, now: () => answeredAt })`, the composer reads its clock once) and the two are compared WHOLE, byte for byte, with nothing stripped, which is stricter than before. Six direct runs on the fixed tree: exit 0 ×6, 0 FAIL lines, EV7 `ok` ×6, 30 to 31 s each, 48,030, 48,028, 48,030, 48,030, 48,030 and 48,030 bytes, at loads 4.7 falling to 2.3. `PIPED_MEASURED`'s row (48,030) is unchanged, so `build/assert-hermetic-checks.mjs` does not move |
| CHANGELOG item said the other Mac can "see and type into" every agent's sessions | attack, nit | FIXED in `CHANGELOG.md` and §13: it sees them, and types into them once he allows it |
| §As built had no D14 list | attack and matrix, nit | FIXED: the list below |
| E1 wrote the owner's raw confirm lines into the report, one of which carries the joining copy's label (on a Mac, its computer name) | matrix, minor | FIXED in `build/p378/probe-p378.mjs`: E0's and E1's lines are kept as one sha256 each (`linesDigest`), which is all E1's clause compares; the header's "WHAT IT NEVER PRINTS" holds again. The fixer's run below: the computer's name, full and short, 0 times in the report and 0 in the log; E1's `door.lines` eight hashes, equal one for one to E0's |
| A 0.119.0 to 0.121.0 joiner of a new link lists every agent's sessions with Claude Code's mark, under its own `Claude Code sessions only` line; stated in §14, never driven | matrix, minor | MEASURED and STATED, not fixed: the newer owner cannot tell an old joiner today (§15 question 4). The measurement: the 0.121.0 joining code itself (`wt-p380-parent`'s `src/main/sharing/sessions.ts`, through a test placed in a `cp -Rc` copy of that tree in scratch, never in the parent; kept as `scratch/p380/fix/p380-old-joiner.test.ts`, the copy removed) over a HEAD held-device answer of 13 rows, one per launchable agent, each carrying its `agent`: exit 0, 13 sent, 13 listed, every one `agent: 'claude'` (TZ=UTC, load 3.0). The CHANGELOG item now says it in one clause. No app arm was added: the probe's 0.121.0 Mac already joined P1 at E0, and a second join of one project by one Mac is a path neither build is built to take |
| Every scope-at run left `build/p380/scope-at/node_modules/.vite` in the worktree | matrix, nit | FIXED in `build/p380/scope-at/vitest.config.mts`: `cacheDir` is `<tmpdir>/p380-scope-at-vite`. Run at both trees (TZ=UTC): exit 0 and 0, HEAD `a35e180a…` (the integrator's), the parent `4de24bce…`, `cmp` with `build/p380/fixtures/parent-scope.jsonl` equal, the cache under the scratch `TMPDIR` and nothing new in `build/p380/scope-at/` |

| # | Command | Exit | Result | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `node build/p313/hostile-client.mjs`, six times | 0 ×6 | PASS, 419 arms, EV7 `ok` each, at most 48,030 bytes | 30 to 31 s each, 4.7 to 2.3 |
| 2 | `node build/p378/probe-p378.mjs --grader-self-test`, and under `TZ=UTC` | 0, 0 | 18 graders, 108 clauses, 47 recorded cases | 2.5 |
| 3 | the scope-at recorder at HEAD and at the parent | 0, 0 | above | 2.5 |
| 4 | the old-joiner measurement in a scratch copy of the parent | 0 | above | 3.0 |
| 5 | `ablation:p313` with `P313_ONLY` Phase 380's twenty-three (`EA1a` to `EA6b`, `DS2p`, `DS4p`, `SP1p`, `SP2p`, `SP9p`, `SP9q`, `PR7p`), `P313_SCRATCH` in scratch | 0 | base: 17 checks green, 0 rules red; 23 of 23 red on the rule that owns them as a delta, `SP9p` (an agent on the phone's rows, the plant EV7 owns) red on SP9, `hostile` and `agents`; every clone file restored by sha256, the worktree never written, the clone gone | 573 s, 2.4 to 3.2 |
| 6 | `probe:p378`, every arm, OUTSIDE the history block under lock slot 2 (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`), `P378_PARENT_CHECKOUT=wt-p380-p378parent P380_PARENT_CHECKOUT=wt-p380-parent`, `P378_OUT_DIR` in scratch | 0 (preflight 0) | **18 of 18 passed**: PA, E0, H0, E1, SH, LK, JN, RD, R0, LV, LW, J2, CX, RM, DG, SEC, PH, RUN | 228 s, 3.5 rising to 10.4 |
| 7 | `npm run conformance:pocket`; `npm run gate:checks`; `git diff --check` | 0, 0, 0 | `PASS: 237 rules, 33640 checks, 30.83 s` (the integrator read 33,633; the seven more checks were not traced, and every rule passed); checks PASS | 31 s and 1 s, 5.6 |

#### D14, the paths that key on a session's agent, and the guard each asks (the fix round)

Read on 2026-12-06 by the fixer (both lenses' nit: §As built had no list). Every `core.listSessions()` caller under
`src/main` outside tests and harness modes, and every main module that reads a session's `.agent`, was read; none is
changed, because none acts on a shared row:

| Path | Its list | The guard |
| --- | --- | --- |
| The activity monitor and its agent-native status oracles (`src/main/activity/monitor.ts`, `state-machine.ts`) | `core.activitySessions()`, built from `manifest.listSessions()` | a shared row has no manifest row: it never reaches the monitor |
| Harvest, codex repair, inline repair, id harvest (`src/main/manifest/harvest/**`, `src/main/sessions/{codex-repair,inline-repair,id-harvest}.ts`) | the manifest | the same |
| Catch Me Up (`src/main/overview/service.ts`, `activity.ts`) | the manifest and its own store | the same |
| Context's snapshot (`src/main/context/session-ipc.ts`) | `store.getSession(id)` | the same |
| Restart and resume in place (`src/main/restart/restart.ts`, `src/main/sessions/resume-in-place.ts`) | `manifest.getSession(id)` | the same |
| Usage's live sessions (`setLiveSessionsProbe` in `src/main/capabilities.ts`) | the merged list | `ownSessionsOf` |
| The door's facts, the phone's and a held device's (`createPocketFacts` in `src/main/capabilities.ts`) | the merged list | `withoutSharedFacts` |
| The phone's start (`createPocketStart`) and the sharing setup's core (`src/main/capabilities.ts`) | the merged list | `withoutSharedCore`, `ownSessionsOf` |
| The press and the message (`src/main/reply/writer.ts`'s `rowOf`, `gate.ts`) | the merged list, by id | `gate.ts` refuses `session.machine !== undefined` FIRST, and every shared row carries a machine, so a shared `'codex'` row is refused as a shared `'claude'` row was |
| The phone's End, Remove and Rename (`src/main/sessions/pocket-writes.ts`) | the merged list, by id | no agent read; each verdict asks `manifest.getSession`, which a shared id never has, and the door's facts never list one |
| The screen, keys, paste and scrollback (`src/main/screen/{watch,keys,paste,scrollback}.ts`) | the merged list, by id | no agent read |
| The tray's blocked feed (`src/main/tray/blocked-feed.ts`) | the merged list | no agent read (status alone, as before) |
| The attach (`attachSessionAdmitted` in `src/main/sessions/core.ts`) | by id | `isSharedSessionId` refuses it before any spawn |
| Diagnostics' report (`src/main/diagnostics/report.ts`) | the merged list | no branch: it writes each row's agent id as text into the local report, so a shared Codex row now says `codex` where it said `claude` |


Not run by the fixer, and why: `npm run build`, `npm test` and `typecheck` (no file under `src/` moved in this round;
the hostile client and the probe run as written above); the full `ablation:p313` (958 arms, about five hours; the 23
arms this phase owns and the base are above); `probe:p377`, `probe:p379` and `probe:p3782` (no fix touches what they
grade, and their parents are not on disk).

One thing the fixer did and undid: its old-joiner measurement linked the scratch copy's `node_modules` to the parent's,
so vitest's default cache wrote `node_modules/.vite` INTO `wt-p380-parent` (created 18:32:43, by that run alone). It was
removed at once; `git status` in the parent reads clean.

Hygiene. His history read `742859 1796582628` and `23166 1790702242` before and after every run of this round, unmoved.
The Electron count at the end (CLAUDE.md's command): his Tortie (pid 45061) and the Chrome, Tortie and Slack crash
handlers, as before; no `gmux-p378` socket left under `/private/tmp/tmux-501/`. Lock slot 2 taken and released by the
run's trap. The ablation's clone gone. Disk 116 GiB free.
