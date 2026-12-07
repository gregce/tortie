# Phase 380.1 — "we might as well also share shells like the phone why not?" — Shared Projects, Sessions: shell sessions too, as the phone reaches them — SPEC

Written by the spec step on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p3801`, a detached worktree at origin/main
`fe612ba3` (0.122.0 tagged at `3fed991f`, this phase queued). **`git diff fe612ba3` in the worktree must be exactly
Phase 380.1's delta**, this file included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p3801-parent` (`3fed991f`,
0.122.0 as tagged; `scratch/p3801/main/build-wt-p3801-parent.log` ends `exit 0`, read by this step).
`probe:p378`'s two recorded parents are `/private/var/tmp/tortie-wt/wt-p3801-p378parent` (`aef94984`, its
`P378_PARENT_CHECKOUT`) and `/private/var/tmp/tortie-wt/wt-p3801-p380parent` (`0f6df6bc`, 0.121.0, its
`P380_PARENT_CHECKOUT`); the main session builds both (their logs end `exit 0` when ready; at this step's last read
both builds were still running, which nothing here needed: the harness reads `src/` and `node_modules`).
`probe:p377`'s parent (`fa76ffd4`) is NOT on disk: whoever runs `probe:p377` builds it under
`/private/var/tmp/tortie-wt/` (`git worktree add --detach`, `cp -Rc` of `node_modules` and `build/vendor`,
`npm run build` under sb.sh) and says so. Nobody edits a parent.

**What binds this spec, in order of authority.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`. Then his words of
2026-12-07 (the heading), which answer build/p380/SPEC.md §15 question 1 ("Should a Sessions share also reach plain
shell sessions in the folder, as the phone does?") yes, and `docs/BACKLOG.md` "## Phase 380.1" whole. Then the main
session's rules, told to him: 0.122.0 SHIPPED `'*'` MEANING "every compiled agent, no shell", so `'*'` KEEPS that
meaning (no silent widening); a NEW scope value, made only by a link made after this phase, means every compiled agent
AND a shell session in the project folder on this Mac; Orchestrator stays Claude Code only; agents named only by
`agents.json` stay out; a downgrade to 0.122.0 over a store holding the new value unpairs that Mac rather than
widening it. Then build/p380/SPEC.md (D1 to D20, §14), build/p378/SPEC.md (D2, D3, D9, D15, D16, D31) and
build/p377/SPEC.md (D1, D5, D10). His standing rulings: no regression against today (a scenario worse than the parent
is a defect: fix it or drop the part, and name which); a phone is answered as before (no phone byte, route, hash line
of a phone or frozen set moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on screen; native menus
only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(sharing): a Sessions share reaches the project's shell sessions too, as the phone does` (the entry's) |
| First body line | `Phase 380.1: Sessions sharing reaches shell sessions, not agents alone` (the entry's) |
| Semver | **Minor.** One item under a new `## Unreleased`, **Changed**, written by the phase commit with no link; the follow-up docs commit adds the link (§13). Not released without his word |
| Lane | Build: Spec → Build (FOUR builders, disjoint files) → Integrate → Verify (two lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it widens what another person's Mac reaches through the door on the public internet, to a shell that runs as him whatever is typed into it once allowed, and it adds a stored, hashed scope value. The gates, the per-agent matrix of Phase 380 with shell rows added, and TWO independent methods: (1) **run over real data and re-derive**, `probe:p378` and `probe:p377` extended, every reading taken from the stand-ins' own logs and the probe's own `capture-pane`, beside 0.122.0, 0.121.0 and 0.119.0's parent, plus the verifier's OWN canonical text of a new-value tuple and invite slot written from D3's words and not from `pairing.ts`; (2) **attack**, hostile scopes, invites, joins and sessions of the verifier's own against the shipping readers and door, and the downgrade to 0.122.0 measured in the app (§11) |
| Menus | **None move.** File → Share Project…, Join a Shared Project…, the tab and + menus and the Shared with row's native menu (Read, Read and write, Remove…) are as at `3fed991f`. No widen row is added (D6) |
| Contract | **Expected not to move.** No channel, event, env name, schema line, `gmux.*` key or smoke mode is added or renamed. Two OPTIONAL type fields are appended (D12): `SharedJoinedMac.shells?` and `SharedOpenInvite.shells?`. Phase 380 appended three such fields and `node build/contract-inventory.mjs --check` stayed byte-equal (build/p380/SPEC.md §As built), because the baseline holds channels, keys, env names and schema, not field shapes. The integrator runs `--check`; if it moves, the baseline is regenerated in the same commit and every moved line is named |
| `HELPER_USER_FLOOR` | **Unchanged at 201** (`build/assert-electron-teardown.mjs:777`): `probe:p378` and `probe:p377` are EXTENDED (§10), no new script reaches `build/electron-run.mjs`. The committed recorder (D16) starts no Electron. A builder that finds it must add a script that launches one raises the floor in the same commit and names the file |
| CHANGELOG | One item under Changed (§13) |

---

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, NO REAL KEY, NO NETWORK.** Every agent is a stand-in under its bare name on a closed PATH
  (`build/p321/stand-in.mjs`, `build/p318/stand-in.mjs`, `build/p337/key-recorder.mjs`, `build/p346/argv-stand-in.mjs`,
  as the probes already run them), every other probed row hidden (`build/hidden-agents.mjs`) and `agents:list` read
  back; a run that would reach a real install refuses, exit 2. A SHELL session is the run's own login shell
  (`SHELL=/bin/sh`, a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`): nothing typed into it is ever followed by an
  Enter, and nothing pasted into it holds a line break (§10). The Tailscale and DNS stand-ins only; never his real
  Tailscale, no ssh to his machines (the loopback machine of `build/with-scratch-machine.mjs` only, with its quiet
  shell, scratch far home and none of his keys), no second Mac, no `gh`.
- **THE LINK NEVER REACHES LAUNCHSERVICES.** No `lsregister`, no `open`, no Apple Event, no
  `setAsDefaultProtocolClient`: a link is an `open-url` event emitted in main, as `probe:p378` does it.
- **THE REPOSITORY IS PUBLIC.** "he" and "the second person", no names; no host name of his machines in any file.
  Every path in a committed fixture is invented (`/Users/someone/p1`).
- NEVER commit, stage or stash in `wt-p3801`, any parent or any checkout of his. `/Users/gdc/gmux` and
  `/Users/gdc/runstory` READ ONLY. No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4 (unpacked),
  node 22.23.1 at `/Users/gdc/.nvm/versions/node/v22.23.1/bin`.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p3801/<role>/`. Every command that does not launch an Electron or
  need `/bin/ps` runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"`
  for `npm run build`); what needs `/bin/ps` or Electron runs outside it with HOME and ZDOTDIR in scratch,
  `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`.
  Never Electron, a smoke or a probe under `sandbox-exec`. `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before
  and after every run.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a
  `pgrep` pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right
  before its signal, in a `finally`. Never stop his Tortie, his tmux server or his other Claude sessions. Never open
  his live profile, keychain, credentials, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, a conversation store or a
  crash report.
- Go easy on his machine: one heavy command at a time, `uptime` first and wait while the 1-minute load is above 150;
  `df -h /System/Volumes/Data` before a build or a probe, under 8 GB free stop and report. Every Electron goes through
  `build/electron-run.mjs` inside `build/harness-socket.mjs`, under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh
  try p3801-<role>`, released in a trap). Count Electrons once at the end with CLAUDE.md's command.
- **A vitest run over a PARENT tree sets `cacheDir` outside it** (Phase 380's fixer wrote `node_modules/.vite` into a
  parent once): the committed recorder's config already does (D16).

## 0.1 What the tree and the measurements give (each binds)

1. **At 0.122.0 a `'*'` Sessions scope reaches every compiled agent in its folder and NO shell (RUN, §2.2 step 2).**
   `sessionInScope` over a `'*'` scope on `/Users/someone/p1`: Claude Code, Codex and Gemini there `true`; a shell
   there (two of them), a shell in `/Users/someone/p2`, a shell on another machine, a shell on a gone machine, an
   overlay-only id, `cursoride` and a session whose agent is the literal `'*+shell'` each `false`. Through the shipping
   `createDeviceRoutes`, the held `'*'` device lists `s-claude-p1:claude`, `s-codex-p1:codex`, `s-gemini-p1:gemini`
   alone (agent choices `[claude, codex, gemini]`) and every shell's `/v1/session` answers `404`, while a phone over the
   same facts lists all eleven, shells included (its agent choices `[claude, codex, cursoride, gemini,
   p3801-overlay-only, shell]`, no `agent` on any row). **A paired phone reaches shells; a shared Mac does not.**
2. **0.122.0's readers drop a value they do not know WHOLE (RUN, steps 1, 4, 6).** `pocketDeviceScopeOf` answers
   `accepted:claude` and `accepted:*`, and `null` for `'*+shell'`, `'shell'`, `'*shell'`, `'shell+*'`, `'* '`,
   `'+shell'` and `'*+shell'` beside the Orchestrator routes (device-scope.ts:265 at 0.122.0:
   `if (agent !== POCKET_DEVICE_AGENT && agent !== POCKET_EVERY_AGENT) return null;`). `readPocketStore` over a phone,
   a `'claude'` row, a `'*'` row and a `'*+shell'` row reads back `phone`, `mac-claude:claude`, `mac-every:*` and drops
   the fourth with one warning, `a held device row was dropped: scope`. `pocketInviteOf` answers `null` for `'*+shell'`
   and `'shell'` (and for `'*+shell'` beside the peer routes). `isPocketFulfilment` refuses `'*+shell'` over a `'*'`
   invite and over a `'*+shell'` invite.
3. **The hash, and why a downgrade is never wider (RUN, step 5).** Over one fixed set of fields (keys from fixed seeds,
   the recorder's): the store with a phone and a `'claude'` Mac hashes `35efaf20…05ef`; with a `'*'` Mac beside it
   `4c04fa2b…84c0`; with a `'*+shell'` Mac beside those `ac82c129…0c61`. What 0.122.0 reads back from the store holding
   all three is `4c04fa2b…84c0`, the store WITHOUT the new row, which differs from the hash a HEAD record over that
   store holds. So 0.122.0 reads `changed`, publishes nothing until his Allow, and after it that Mac is not paired:
   **never wider** (D7). A door with an open `'*'` invite hashes `f962a7af…3969` and with an open `'claude'` one
   `ef445133…06a5`. These four values are the ones HEAD must reproduce (D6).
4. **0.121.0 is the same on the new value (RUN at `wt-p3801-p380parent`, §2.2).** Its reader accepts `'claude'` alone
   (`'*'` and `'*+shell'` both `null`); its store reader keeps `phone` and `mac-claude:claude` and drops the other two
   with two `scope` warnings; every hash above is byte for byte the same value at 0.121.0 (the tuple's shape has not
   moved since Phase 378). 0.119.0's and 0.120.0's readers are the same code on this point (`agent !==
   POCKET_DEVICE_AGENT` since Phase 377, read and stated by build/p380/SPEC.md §0.1 item 3); not run here.
5. **The joining Mac already draws a shell as a shell at 0.122.0 (RUN, step 8).** `sharedAgentOf` answers `shell`
   for `'shell'`, `claude` for `'claude'` and for an absent agent, `codex` for `'codex'`, and `shell` for `'*'`,
   `'*+shell'` and `'SHELL'`. At 0.121.0 `sharedAgentOf` does not exist: that build's joining code stamps every row
   `'claude'` (build/p380/SPEC.md §As built's fix round measured it over 13 agents), so **a 0.121.0 or older joiner of a
   new link would draw a shell with Claude Code's mark** (§14, §15 question 2).
6. **The press and the message never reach a shell (RUN, step 8).** `replyGate` over a shell answers `unpressable`
   for a press and `unsayable` for a message; `REPLY_AGENTS` is `[claude, codex]`. Keys and paste are agent-agnostic on
   the door. Nothing here moves.
7. **The subtraction today (RUN, step 7).** At 0.122.0 the lowering of a `'*'` Mac is a subtraction (`true`); a `'*'`
   to `'claude'` change and a `'claude'` to `'*'` change are not (`false`, `false`), as build/p380/SPEC.md D6 decided.
8. **A shell session's agent is the literal `'shell'`** (`AgentKind`, `src/shared/types.ts:45`); no registry row has
   that id (`src/main/agents/registry.ts`'s `activityProfileFor` special-cases it), and no exported constant names it
   under `src/shared` or `src/main`. `LAUNCHABLE_AGENT_IDS` (registry.ts:2202) is the 13 compiled launchable rows.
9. **The words today.** `agentWordsOf` (pairing.ts:700) answers `agent` for `'*'` and `Claude Code` for `'claude'`;
   the share line reads `… read your agent sessions of p1 (/Users/someone/p1).` and a held device's line `… to read the
   agent sessions in /Users/someone/p1` (RUN, steps 5 and 6). `FLAVOR_LINE.sessions` is `They see your agent sessions,
   and type into them if you allow.` (sharing-copy.ts:309), drawn on the empty Shared Projects face, which reads 57 words
   (`p3793-empty-face.test.tsx` E8). Settings draws Claude Code's mark with the hover `Claude Code sessions only` on a
   row that reaches Claude Code alone (`reachesClaudeAlone`, SharedProjectsSection.tsx:220) and nothing on a `'*'` row.

---

## 1. The answer first

A Sessions scope and invite carry a THIRD agent literal, `'*+shell'` (`POCKET_EVERY_AGENT_AND_SHELL`), beside
`'claude'` and `'*'`, in the same five-key scope and the same nine-key invite, hashed in the same slot under the same
algorithm. From this phase on every Sessions link made by his press on Make link is a `'*+shell'` invite, and its join
writes a `'*+shell'` device; that scope reaches, on THIS Mac and in the shared folder alone, a session whose agent is
one of the 13 compiled launchable rows OR exactly `'shell'`. `'*'` keeps 0.122.0's meaning byte for byte (agents, no
shell) and `'claude'` keeps Claude Code alone, so every share made before this phase, its stored bytes, its hash and
his record do not move and no door asks again. An Orchestrator scope or invite can never carry anything but
`'claude'`. The joining Mac already draws a shell row as a shell; the press and the message never reach one; keys and
paste do, once he raises the Mac to Read and write, and the raise line he presses names shells. The hashed lines say
`agent and shell sessions`, the empty face's Sessions line says the same, and a Settings row that reaches shells
carries the shell mark with `Shell sessions too` as its hover. 0.119.0 to 0.122.0 drop a `'*+shell'` row and invite
whole, so a downgrade reads `changed`, asks one Allow and unpairs that Mac: never wider.

---

## 2. What the spec step ran, how, and the numbers

### 2.1 Reads (the tree at `fe612ba3`)

`docs/BACKLOG.md` "## Phase 380" and "## Phase 380.1" whole; build/p380/SPEC.md whole (D1 to D20, §14, §15, §As built
and its fix round); `docs/method/HOW-WE-VERIFY-THIS.md` §1 (by its CLAUDE.md summary and the 380 spec's use of it);
`src/main/pocket/device-scope.ts` whole; `pairing.ts` 240 to 330, 680 to 760, 960 to 1170, 1775 to 1810, 1870 to 1900;
`invites.ts` 455 to 480; `device-routes.ts` 1 to 80 and its `agent` lines; `ipc.ts` 3050 to 3085;
`src/main/sharing/sessions.ts` 40 to 80 and 555 to 600; `src/main/reply/gate.ts` whole; `src/shared/types.ts` 180 to
192, 410 to 425, 995 to 1040; `registry.ts` 2190 to 2215 and 2545 to 2560; `src/renderer/sharing/sharing-copy.ts` 1 to
80 and 190 to 320; `ShareSheet.tsx` 185 to 215; `SharedProjectsSection.tsx` 100 to 240 and 515 to 565;
`build/p380/scope-at/{scope-at.test.ts,vitest.config.mts,README}`; `build/conformance-pocket.mjs`'s rule table rows
DS2, DS4, SP1, SP2, SP9, SP10, PR6, PR7, EA1 to EA6 and the EA ablations at 25475 to 25504; the EV and IN arms of
`build/p313/hostile-client.mts`; the `PIPED_MEASURED` row of `build/assert-hermetic-checks.mjs:810`; the header and
parents of `build/p378/probe-p378.mjs` and `build/p377/probe-p377.mjs`; `package.json`'s `probe:p377`, `probe:p378`
and `probe:p3782`; every `src/` file branching on `agent === 'shell'` (§3.3 D11 lists the ones a shared row could
reach); every file under `build/` and `src/` spelling `agent sessions` or `POCKET_EVERY_AGENT` (§12 lists those that
move).

### 2.2 The parents, run (scratch harness, sb.sh, exit 0 and 0, load 3.0 to 4.6)

Harness: `/private/var/tmp/tortie-wt/scratch/p3801/spec/harness/shell-at.test.ts` (sha256 `1cc478ea…e0b8`, final) and
`vitest.config.mts` (sha256 `9ea2c268…7f29`), never committed, with `node_modules` a link to the parent's. It is
Phase 380's recorder (`build/p380/scope-at/scope-at.test.ts`) with its mocks and fixed-seed keys, rewritten for
shells: (1) the scope reader over the two literals and seven spellings of the candidate; (2) `sessionInScope` over
eleven sessions (three agents, five shells in four places, an overlay id, `cursoride`, a session whose agent is the
candidate); (3) the shipping `createDeviceRoutes` for a held `'*'` device and a phone; (4) `writePocketStore` then
`readPocketStore` over a phone and `'claude'`, `'*'` and `'*+shell'` rows; (5) the hashes and lines; (6) the invite
reader, two open-invite hashes and the fulfilment; (7) `isPocketSubtraction`; (8) `sharedAgentOf` and `replyGate`
over a shell. Its vite cache is under the spec step's scratch, never in a tree.

```
zsh /private/var/tmp/tortie-ops/sb.sh /private/var/tmp/tortie-wt/scratch/p3801/spec \
  "cd /private/var/tmp/tortie-wt/scratch/p3801/spec/harness && TZ=UTC P3801_TREE=<tree> node /private/var/tmp/tortie-wt/wt-p3801-parent/node_modules/vitest/vitest.mjs run --config vitest.config.mts --root ."
```

| Tree | Exit | Output | Note |
| --- | --- | --- | --- |
| `wt-p3801-parent` (0.122.0) | 0 | 8 `P3801|` lines, `scratch/p3801/spec/wt-p3801-parent.jsonl`, sha256 `c660c594…7f26`, 3,809 bytes | twice, byte-equal; 1 test, 250 ms |
| `wt-p3801-p380parent` (0.121.0) | 0 | 8 lines, `scratch/p3801/spec/wt-p3801-p380parent.jsonl`, sha256 `f230164c…dd46` | the first run threw in the harness (a null scope handed to `servedForDevice`); guarded, run again |

The numbers are §0.1 items 1 to 7. `git status --short` in both parents read clean after every run.

### 2.3 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `git log -3`, `git status --short`, `grep -n '^## Phase 380'`, `wc -l`, `uptime`, `df -h` (sb.sh) | 0 | `fe612ba3`, clean; 104 GiB free; load 4.1 |
| `tail` of the three parent build logs | 1 | 0.122.0's `exit 0`; the other two still building (not needed here) |
| the harness at 0.122.0 (twice) and at 0.121.0 (twice) | 0, 0, 1, 0 | §2.2 |
| `shasum -a 256` of the harness and the outputs | 0 | §2.2 |
| `stat -f '%z %m' ~/.zsh_history ~/.bash_history`, start and end | 0 | `742859 1796582628` and `23166 1790702242` at both |

Nothing launched Electron, tmux, ssh, Tailscale or an agent; nothing needed `/bin/ps`.

---

## 3. The decisions

### 3.1 The scope, the invite and the hash, on his Mac (builder `main`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D1 | **The encoding: a third literal of the existing key.** `device-scope.ts` declares `POCKET_EVERY_AGENT_AND_SHELL = '*+shell' as const` beside `POCKET_DEVICE_AGENT` and `POCKET_EVERY_AGENT` (both unchanged), `type PocketDeviceAgent` the union of the three, and ONE membership test, `isPocketDeviceAgent(value: unknown): value is PocketDeviceAgent` (three `===`, nothing else), which the scope's reader, `pocketInviteOf` and `isPocketFulfilment` ask in place of their two-literal tests. The scope stays EXACTLY five keys and the invite nine. NOT a sixth key (`shells: true`): two facts would encode one reach and could contradict (`'claude'` beside `shells`), every hashed tuple would change shape, and a key a later round forgets to copy reads narrower in one place and wider in another; a literal makes the contradiction unrepresentable and keeps the tuple's shape, so no store written before this phase hashes differently. `'*+shell'` can never be a session's agent: registry ids and `'shell'` are lowercase letters alone | 0.119.0 to 0.122.0 compare the agent with fixed literals and drop the row or invite WHOLE (§0.1 items 2, 4), so the old readers refuse it rather than widen it; the key's absence is still refused | `p3801-shells.test.ts` S1: a five-key scope with each of the three literals accepted and read back as that literal; `'*+SHELL'`, `'* +shell'`, `'*+shell '`, `'shell+*'`, `'*shell'`, `'+shell'`, `'shell'`, `['*+shell']` and the key absent refused | his words; the main session's rule; §0.1 items 2, 4 |
| D2 | **Orchestrator stays Claude Code's, by ONE rule.** The three readers refuse ANY agent other than `POCKET_DEVICE_AGENT` beside ANY peer route (`agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)`), replacing 380's `agent === POCKET_EVERY_AGENT && …`, so a later literal is refused there with no new line. `invites.ts`'s `draftNow` keeps `POCKET_DEVICE_AGENT` for an Orchestrator draft | the entry: an Orchestrator scope or invite can never carry the new value | S2: `'*+shell'` and `'*'` beside the four peer routes, or one of them, refused by the scope reader, the invite reader and the join check; a `'claude'` Orchestrator scope and invite read | 379 D12; 380 D2 |
| D3 | **The hash and the lines.** NORMALIZE's tuples do NOT change shape (a held row appends `[project, level, agent, routes, invite]`, an invite is `['invite-v1', id, project, name, level, routes, agent, end]`); `'*+shell'` is hashed in the agent's slot; the algorithm label stays `sha256-pocket-exec-v3`; a door with neither a held row nor an invite still `ad177978…`. `agentWordsOf` answers `agent and shell` for the new literal (and `agent`, `Claude Code` as before), so: a new-value device `Allows "<label>", key <fp>, to read the agent and shell sessions in <folder>` (`read and write to` at Read and write); a new-value invite `Lets the first Mac that opens your link before <Ddd HH:MM> read agent and shell sessions of <name> (<folder>).` (with no `your` since the fix round: the share sheet after Make link reads his brief's 37 words, where `read your agent and shell sessions` read 38) A `'claude'` or `'*'` device or invite draws its 0.122.0 line byte for byte | the line is the hashed fact his press records, and the raise line is the press that lets the second person type into his shells, so it must name them | S3: a `'*+shell'` twin hashes apart from its `'*'` and `'claude'` twins; each line exactly as written here; S4 (D6) holds the parent's values | 377 D5, D6; 378 D3; 380 D3 |
| D4 | **The join.** `draftNow` composes `agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL`: every Sessions draft made from this phase on reaches shells, and only his press on Make link makes one. `joinedDeviceOf` still copies `invite.agent`, so an open `'*'` link made at 0.122.0 joins as `'*'` after the upgrade and an open `'claude'` link as `'claude'`. `isPocketFulfilment` requires the device's agent `===` the invite's (unchanged), and its refused widenings grow from fifteen to EIGHTEEN, each a row of `p378-invite.test.ts` A12: (16) a `'*+shell'` device over a `'*'` invite (a 0.122.0 link replayed as the new value), (17) a `'*'` device over a `'*+shell'` invite, (18) a `'*+shell'` invite carrying a peer route | the join is the one writer with no press, so it writes exactly the reach his press agreed to | A12 rows 16 to 18 (added, named); S5: a Sessions draft's agent `'*+shell'`, an Orchestrator draft's `'claude'`; a stored `'*'` invite joined writes a `'*'` device | 378 D9; 380 D4 |
| D5 | **The subtraction: the new value lowered to `'*'` is one, never the reverse.** `isPocketSubtraction` gains ONE shape, (c): exactly one held device whose stored agent is `'*+shell'` in `before` and `'*'` in `after`, every other field equal, compared by the hashed text as every other shape is, through ONE composer in `device-scope.ts`, `shellsTakenFrom(scope)` (the same scope with `agent: POCKET_EVERY_AGENT` when it was `'*+shell'`, the scope itself otherwise), composed via `devicesWithScope`. `'*'` to `'*+shell'` is never one, nor is `'claude'` to either; 380's `'*'` to `'claude'` stays NOT a subtraction (its E6 row does not move). No shipping path writes shape (c) in this phase, and no press is offered for it (§14): it is the predicate's statement that taking shells away needs no second press, so a later round that adds such a press does not have to touch the door's consent rule | the task's design: `'*'` is a subtraction of the new value and never the reverse | S6: `isPocketSubtraction` true for `'*+shell'` → `'*'` of one Mac, false for the reverse, for `'*+shell'` → `'claude'`, for two Macs at once, and for the shape with any other field moved; the lowering of a `'*+shell'` Mac (Read and write → Read) still a subtraction | the computed task; 333.12 D11b; 378 D15 |
| D6 | **No silent widening.** `raisedScopeOf`, `loweredScopeOf` and `devicesWithScope` keep `scope.agent` (unchanged code); a level press never moves the agent. A `'claude'` and a `'*'` held row and invite read after the upgrade keep their stored bytes (nothing rewrites the store on read) and hash to the parent's values: `35efaf20…05ef` (phone and `'claude'` Mac), `4c04fa2b…84c0` (with the `'*'` Mac), `f962a7af…3969` (an open `'*'` invite), `ef445133…06a5` (an open `'claude'` invite), over the recorder's fixed fields; their lines are 0.122.0's byte for byte; and neither reaches a shell. NO WIDEN of an existing Mac or open link is offered: he removes it and shares again (§14) | his record over a pre-380.1 store must not move, or his door would ask again for nothing, and nothing may reach a shell without his press on a line that names shells | S4: those four hashes and the lines, recomputed at HEAD over the recorder's fields, equal the constants this spec recorded at 0.122.0 (`build/p3801/fixtures/parent-shell.jsonl`, D16); a `'*'` scope's reach over §0.1 item 1's sessions equal to 0.122.0's | the main session's rule; 380 D6 |
| D7 | **The downgrade.** Nothing is written for 0.119.0 to 0.122.0. Their readers drop a `'*+shell'` held row (`scope`) and invite (`row`) whole (§0.1 items 2, 4); the record over the newer store reads `changed`; the door publishes nothing until his Allow; that Mac is refused at the handshake; a `'*'` Mac (on 0.122.0) and a `'claude'` Mac are served as before once he allows. Back at HEAD, the dropped row is read again, because 0.122.0's Allow writes no store (378's landing note), and HEAD's record (0.122.0's) no longer matches, so HEAD asks one Allow too: never wider without a press | the main session's rule; measured, not assumed | the probe's DS arm (§10) and S7: 0.122.0's reader over a store HEAD wrote with a `'*+shell'` Mac and invite, through the committed recorder at the parent (D16) | §0.1 items 2 to 4 |

### 3.2 The door's answers (builder `main`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D8 | **The reach.** `sessionInScope(session, scope)`: on this Mac (`machine` and `machineGone` undefined), `projectPath === scope.project`, and the agent through ONE private helper, `agentInScope(agent, scopeAgent)`: `'claude'` → `agent === POCKET_DEVICE_AGENT`; `'*'` → `LAUNCHABLE_AGENT_IDS.includes(agent)`, exactly as at 0.122.0; `'*+shell'` → that `|| agent === SHELL_SESSION_AGENT`, where `SHELL_SESSION_AGENT: Extract<AgentKind, 'shell'> = 'shell'` is declared ONCE, in `device-scope.ts`, not exported. ONE `LAUNCHABLE_AGENT_IDS.includes(` call, never `session.agent === scope.agent`, and the `'*'` arm names no shell. An `agents.json`-only id, an IDE capture id, a session whose agent is `'*'` or `'*+shell'`, another folder, another machine and a gone machine are outside. `projectInScope` does not move | his words; the phone reaches shells; refusal 5 (no configuration widens a device's reach); a shell on another machine is a different trust boundary (§14) | S8, DRIVEN over §0.1 item 1's eleven sessions plus each of the 13 launchable ids: under `'*+shell'` the 13 and both P1 shells inside, everything else outside; under `'*'` and `'claude'` exactly 0.122.0's answers | §0.1 items 1, 8; 380 D5; 346 his answer 7 for the overlay |
| D9 | **One reach, read and write; no new code path.** The reads (`scopedPocketFacts`) and the writes (`scopedPocketWrites` through `sees`) already ask `sessionInScope`, so D8 widens both: a `'*+shell'` device lists, pages, reads the screen and scrollback of, and (at Read and write) types `keys` and `paste` into, the folder's shells; a shell outside is the id nobody has. `device-routes.ts` already appends each row's `agent` on the held path, so a shell row carries `agent: 'shell'`; an `agent=shell` query on a `'*+shell'` device lists the folder's shells, on a `'*'` device nothing more. `src/main/reply/gate.ts` does not move: `choose` and `say` on a shell answer the verb's own `unpressable` and `unsayable`, nothing typed, and its page carries no `reply` | 377 D10, D15 and 380 D8 hold for a shell with no new path; the press and the message are measured on two agents' screens (318 D11, D14) | S9, DRIVEN through `createDeviceRoutes` and `scopedPocketWrites` over a held `'*+shell'` device: both P1 shells read `ok` with `agent: 'shell'` last; `keys` and `paste` act once each on the real id; `choose` and `say` refused by the verb's words, nothing typed; the P2 shell, the far shell and the gone-machine shell 404 and are handed `''` | §0.1 item 6; 380 D8, D9 |
| D10 | **No new route, no new level, the phone unchanged.** `POCKET_LEVEL_ROUTES`, `POCKET_ORCHESTRATOR_ROUTES`, the route table, the ledger, the frozen sets, `servedForDevice` and `peerRoutesForDevice` do not move; nothing a phone reads moves | the widening is WHICH sessions, never which routes | `conformance:pocket` DS1, PR1, PR2 unchanged and green; `gate:onlyadd` green with no freeze; `build/p378/fixtures/parent-phone.json` and `build/p377/fixtures/parent-answers.json` byte for byte at HEAD | 377 D7; 380 D10 |

### 3.3 The joining Mac (builders `main` and `renderer`)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D11 | **Nothing new on the joining Mac's side; every path that branches on a shell is audited.** `sharedAgentOf` does not move: an owner's `'shell'` is drawn as a shell (it already was, §0.1 item 5), and the shared pane (`SharedPane.tsx`, `grid-stream.ts`, `key-map.ts`) draws any session's grid and knows no agent. The answer line and a pressable digit are drawn only from the owner's reply offer, which a shell never has. The `main` builder lists, in §As built, every main path under `src/main` that branches on `agent === 'shell'` (§2.1's list: `activity/state-machine.ts:1029`, `pocket/facts.ts:222`, `manifest/**`, `restart/extras.ts`, `sessions/{resume-in-place,record-path,create-local}.ts`, `specstory/capture.ts`, `settings/store.ts`) with the reason a shared row never reaches it (380's D14 table: a shared row has no manifest row, or `isSharedSessionId`, `ownSessionsOf`, `withoutSharedFacts`); the `renderer` builder does the same for `src/renderer` (`app/session-identity.ts:57`, `overview/{ProjectLines,SessionConversation}.tsx`, `terminal/{drop,keys}/*`, `session-manager/copy.ts`, `state/sessions-slice.ts:1318`, `arch/deliver.ts`), naming for each whether a shared shell row reaches it and what it draws. None is changed unless one acts on a shared row in a way a shared `'claude'` row did not | a `'shell'` shared row must not reach a path that only a `'claude'` shared row used to skip by accident | J1 in `p3801-joiner-shells.test.ts`: a held answer of a Claude Code, a Codex and two shell rows lists four, the shells `agent: 'shell'`, and `sharedPageOf` of a shell page carries no reply offer; the two audit tables in §As built | §0.1 items 5, 6; 380 D12 to D15 |

### 3.4 The words (builder `renderer` for the window's; `main` for the hashed lines of D3 and the status of D12)

| # | Decision | Why | Red without it | From |
| --- | --- | --- | --- | --- |
| D12 | **The status says which shares reach shells.** `SharedJoinedMac` and `SharedOpenInvite` (src/shared/ipc/sharing.ts) each gain `shells?: true`, appended last, set by the host's sharing status (`src/main/pocket/ipc.ts`, beside 380's `everyAgent`) exactly when the scope's or invite's agent is `POCKET_EVERY_AGENT_AND_SHELL`. `everyAgent: true` is set when the agent is either wide literal (`'*'` or `'*+shell'`), so `reachesClaudeAlone` keeps reading it. Neither is ever on an Orchestrator row; absent reads narrower, never wider | the renderer draws from main's fact, never a guess | S10: the status over a `'claude'`, a `'*'`, a `'*+shell'` Mac and link and an Orchestrator Mac: `everyAgent` on the four wide rows, `shells` on the two `'*+shell'` rows alone | 380 D16 |
| D13 | **Settings, Shared Projects: a mark on the rows that reach shells.** A joined Mac's row and an open link's row with `shells` draw the shell mark (`AgentIcon agent="shell"`, 14 px, `sharing-glyph`, the terminal glyph) after the label, inside a `role="img"` span whose `title` and `aria-label` are `SHELLS_TOO = 'Shell sessions too'`; a row that reaches Claude Code alone keeps Claude Code's mark and `CLAUDE_ONLY` (unchanged); a `'*'` row draws nothing (unchanged). `FLAVOR_LINE.sessions` becomes `They see your agent and shell sessions, and type into them if you allow.`; the empty face reads 59 words (was 57) and the page with nothing 61 (was 59) | the reach that runs commands as him is the one a person should see at a glance on the row it is true of, with no word on the resting face (his "an icon say so"); the empty face describes what a link made now does | `p3793-empty-face.test.tsx` E8 (moved, named: its spelled list and 59) and R1 in `p3801-surfaces.test.tsx`: the shell mark and its hover on a `shells` Mac and link row, Claude Code's on a Claude-alone row, nothing on a `'*'` row, never both on one row | his "an icon say so"; just enough words; 380 D17 |
| D14 | **The sheets.** The share sheet draws main's Sessions line, now `… read agent and shell sessions of …` (the fix round: no `your`), with no mark (unchanged rule: the mark only before an Orchestrator line). The join sheet and the joining sheet do not move: before Join a joining Mac cannot know the owner's version, and `You get: Sessions, to read` and `Sessions` are true of every owner. Every word test that counts main's Sessions line moves by ONE word since the fix round (`and shell` added, `your` taken out), so the share sheet reads 34 and 37, the brief's 37 (it read two words more, 38, before it) (the `renderer` builder names each: `p378-surfaces.test.tsx` S3's share-sheet counts, `p380-surfaces.test.tsx` where it spells the line) | a word drawn must be true of what the press makes; nothing drawn before Join may claim shells | the moved counts, named; R2: the join sheet and the joining sheet read 380's words exactly | 380 D18 |
| D15 | **Every word once.** `SHELLS_TOO` and the new `FLAVOR_LINE.sessions` are declared in `src/renderer/sharing/sharing-copy.ts` and nowhere else; the hashed words in `pairing.ts`'s `agentWordsOf` alone (one composer for both lines). No word says phone (`conformance:pocket` RA3), none names tmux, none says pane or window | CLAUDE.md's growth guardrail and UI rules | R3: each spelling declared once under `src/renderer` (a grep in the test); `conformance:pocket` RA3 green | 380 D19 |

### 3.5 The proof's own pieces

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D16 | **The parent harness is committed as a recorder.** The `probe` builder commits §2.2's harness as `build/p3801/shell-at/{shell-at.test.ts,vitest.config.mts,README}` (its header naming this phase; the tree a run-time argument `P3801_TREE`; the candidate literal read as `scopeMod.POCKET_EVERY_AGENT_AND_SHELL ?? '*+shell'`, so the same file measures HEAD and a parent; `cacheDir` under the system temporary folder; `node_modules` resolved from THIS checkout, never by a link into a parent) and the two parent outputs as `build/p3801/fixtures/parent-shell.jsonl` (0.122.0) and `parent-shell-0121.jsonl` (0.121.0), each re-recorded by the committed file at its tree under `TZ=UTC` and `cmp`'d (the spec step's scratch outputs are the reference: `c660c594…7f26` and `f230164c…dd46`; a committed file whose step text differs re-records both and names why). It also records, at HEAD, a store holding a `'*+shell'` Mac and invite WRITTEN BY HEAD, which the integrator reads back at 0.122.0 (D7, S7). The integrator runs it at HEAD and both parents and names every line that differs: only D1 to D5's, D8's and D12's may | the parent measurement is evidence a verifier re-runs | the method's "measure the parent"; 380 D20 |

---

## 4. The design, item by item (what each builder writes)

1. **`src/shared/ipc/sharing.ts`** (main, FIRST, exactly §6): the two appended optional fields.
2. **`device-scope.ts`** (main): D1 (`POCKET_EVERY_AGENT_AND_SHELL`, the three-literal union, `isPocketDeviceAgent`),
   D2 (the reader's peer rule), D5 (`shellsTakenFrom`), D8 (`SHELL_SESSION_AGENT`, `agentInScope`); its header's "The
   agent is one of two literals" becomes "one of three", saying what each reaches, that 0.122.0 shipped `'*'` with
   agents alone and keeps it, that only a link made since Phase 380.1 writes `'*+shell'`, what 0.119.0 to 0.122.0 do
   with it, and the four rules a later round must not undo (the reader's peer refusal, the `'*'` arm naming no shell,
   the raise and lowering keeping the agent, the one subtraction and its direction).
3. **`pairing.ts`** (main): D1 (`pocketInviteOf`, `isPocketFulfilment` through `isPocketDeviceAgent`), D2, D3
   (`agentWordsOf`), D4 (rows 16 to 18 in its comment), D5 (shape (c)); the header's "Every agent" section names the
   third literal and its rules.
4. **`invites.ts`** (main): D4 (`draftNow`), its header.
5. **`ipc.ts`** (main): D12.
6. **`src/main/sharing/sessions.ts`** (main): its "## Agents" header gains one paragraph: since Phase 380.1 an owner's
   `'shell'` names a real shell session in a share that reaches shells, drawn as one; no code moves.
7. **`device-routes.ts`, `device-writes.ts`, `reply/gate.ts`, `server.ts`, `wayback-*.ts`, `setup.ts`, `keys-env.ts`**:
   NO change. A builder that finds it must change one stops and names it.
8. **The renderer** (renderer): D13, D14 (comments and counts), D15 in `sharing-copy.ts` (the header's Phase 380
   paragraph gains a Phase 380.1 one), `SharedProjectsSection.tsx` (`reachesShells`, `ShellsTooMark`, its Phase 380
   paragraph), `ShareSheet.tsx` (its header's example line only), `sharing.css` only if the mark needs a rule (tokens
   only).

---

## 5. Words (every word a person reads that moves)

| Surface | Before (0.122.0) | After |
| --- | --- | --- |
| Settings, Shared Projects, a joined Mac's or open link's row that reaches shells | (none existed) | the shell mark after the label, hover `Shell sessions too` |
| A row that reaches Claude Code alone | Claude Code's mark, hover `Claude Code sessions only` | unchanged |
| A `'*'` row (shared at 0.122.0) | nothing more | unchanged |
| The empty face, Sessions | `They see your agent sessions, and type into them if you allow.` | `They see your agent and shell sessions, and type into them if you allow.` |
| The share sheet, Sessions (main's hashed line) | `Lets the first Mac … read your agent sessions of p1 (/f).` | `Lets the first Mac … read agent and shell sessions of p1 (/f).` (no `your`: the fix round) |
| A held device's line (Details, the raise) | `'*'`: `… to read the agent sessions in /f` | `'*+shell'`: `… to read the agent and shell sessions in /f` (`read and write to` at the raise); `'*'` and `'claude'` unchanged |
| The share sheet, Orchestrator; the join sheet; the joining sheet | | unchanged |

No new sentence; no word says phone; the counts are D13's and D14's.

---

## 6. The seams (exact text; written FIRST by `main`, read by the others)

```ts
// src/main/pocket/device-scope.ts
export const POCKET_DEVICE_AGENT = 'claude' as const;   // unchanged
export const POCKET_EVERY_AGENT = '*' as const;         // unchanged: agents, no shell, as 0.122.0 shipped it
/** PHASE 380.1 (build/p3801/SPEC.md D1): every launchable agent's sessions AND the folder's shell sessions. A Sessions scope's or invite's alone. */
export const POCKET_EVERY_AGENT_AND_SHELL = '*+shell' as const;
export type PocketDeviceAgent = typeof POCKET_DEVICE_AGENT | typeof POCKET_EVERY_AGENT | typeof POCKET_EVERY_AGENT_AND_SHELL;
/** D1: one of the three literals, by ===, and nothing else. */
export function isPocketDeviceAgent(value: unknown): value is PocketDeviceAgent;
/** D5: the scope with its shells taken away (`'*+shell'` → `'*'`); any other scope as it is. */
export function shellsTakenFrom(scope: PocketDeviceScope): PocketDeviceScope;

// src/shared/ipc/sharing.ts, SharedJoinedMac and SharedOpenInvite, each appended last (after everyAgent):
  /**
   * APPENDED (Phase 380.1, build/p3801/SPEC.md D12). True when this Mac or link
   * also reaches the folder's shell sessions; absent means it does not, so a
   * status a build before this one composed reads narrower, never wider. Never
   * on an Orchestrator row.
   */
  shells?: true;

// src/renderer/sharing/sharing-copy.ts
export const SHELLS_TOO = 'Shell sessions too';
```

---

## 7. What moves on purpose

- A Sessions link made from this phase on reaches the folder's shell sessions on this Mac beside every launchable
  agent's; its line, its device's lines and its hash say so.
- A held `'*+shell'` device lists, reads and (once raised) types into those shells; the press and the message never.
- The status's `shells`, the Settings mark, the empty face's Sessions line, main's Sessions line and the counts of §5.
- `isPocketSubtraction`'s shape (c).
- The gates' rules and arms of §8, each named.

Nothing a phone reads, no route, no level list, no frozen set, no phone build, no menu, no Orchestrator behaviour and
no share made before this phase moves.

---

## 8. The gates

### 8.1 `conformance:pocket` (builder `gates`; `build/conformance-pocket.mjs`)

Moved on purpose, each named in the commit body:

| Rule | Moves to |
| --- | --- |
| DS2 | the agent compared through `isPocketDeviceAgent` (three `===`); `sessionInScope` still reads exactly `machine`, `machineGone`, `agent` and `projectPath` and calls nothing but `agentInScope`, which makes ONE `LAUNCHABLE_AGENT_IDS.includes(` call; DRIVEN adds D1's spellings and D8's matrix |
| DS4 | DRIVEN adds a `'*+shell'` twin hashing apart from its `'*'` and `'claude'` twins and from its other level, and D3's new line; `ad177978…` and the nine lines unchanged |
| SP1 | DRIVEN adds a `'*+shell'` invite's slot and D3's new share line; a door with none still `ad177978…` |
| SP2 | the honest join of each of the three literals accepted and D4's EIGHTEEN widenings refused |
| SP10 | DRIVEN adds shape (c) a subtraction and its reverse, `'*+shell'` → `'claude'` and two Macs at once not; shape (c) compares `canonicalPocketText(` with `canonicalPocketText(` like every other true return |
| PR6 | DRIVEN adds that a raise and a lowering keep `'*+shell'` |
| PR7 | a Sessions invite's agent `'*+shell'`, an Orchestrator invite's `'claude'`; each literal's line as D3 writes it |
| EA1 | THE LITERALS AND THEIR ONE WRITER: no production file under `src/` spells `'*'` or `'*+shell'` as an agent value but their declarations in `device-scope.ts`; `POCKET_EVERY_AGENT_AND_SHELL` is named under `src/main/` only in `device-scope.ts`, `pairing.ts`, `invites.ts`, `ipc.ts` and tests, and `invites.ts` names it once outside its import, inside `draftNow`, under a test of the flavor; `invites.ts` names `POCKET_EVERY_AGENT` no more (no path writes `'*'` after this phase); `joinedDeviceOf`'s scope agent is exactly `<invite>.agent` |
| EA2 | NO ORCHESTRATOR BEYOND CLAUDE CODE: the three readers each hold `if (<agent> !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(<routes>))` returning null or false; DRIVEN over D2's rows for both wide literals and D4's row 18 |
| EA3 | THE REACH: `agentInScope`'s `'*'` arm asks the compiled list and names no shell; its `'*+shell'` arm is that `||` `SHELL_SESSION_AGENT`, declared once, in `device-scope.ts`, as the literal `'shell'`, not exported; no arm compares the session's agent with the scope's; DRIVEN over D8's matrix under each literal |
| EA4 | NOTHING MOVES THE AGENT BUT ONE NARROWING: `raisedScopeOf`, `loweredScopeOf` and `devicesWithScope` write no agent but `<scope>.agent`; `shellsTakenFrom` writes `POCKET_EVERY_AGENT` only under a test that the scope's agent is `POCKET_EVERY_AGENT_AND_SHELL`; no object literal in `src/main/pocket/` holding agent, invite and level is composed outside those five and `pocketDeviceScopeOf` and `joinedDeviceOf`; DRIVEN, a raise and a lowering keep all three literals |
| EA6 | THE STATUS: `everyAgent: true` set in `ipc.ts` only under a test that the agent is one of the two wide literals, `shells: true` only under a test of `=== POCKET_EVERY_AGENT_AND_SHELL`, neither beside a flavor or under an Orchestrator test |

EA5 (the joiner's one rule) does not move. New rules SL1 to SL3 (after EA6), so the count reads **240**:

| Rule | Holds |
| --- | --- |
| SL1 | THE SUBTRACTION'S DIRECTION: `isPocketSubtraction` composes shape (c) through `devicesWithScope(…, shellsTakenFrom)` and no other composer, its candidate device chosen as one whose `before` agent is `POCKET_EVERY_AGENT_AND_SHELL` and `after` agent `POCKET_EVERY_AGENT`; DRIVEN over S6's rows |
| SL2 | THE UPGRADE HOLDS: DRIVEN over the recorder's fixed fields, the four parent hashes of D6 reproduced exactly (`35efaf20…`, `4c04fa2b…`, `f962a7af…`, `ef445133…`, read from `build/p3801/fixtures/parent-shell.jsonl`, never typed into the gate), the `'claude'` and `'*'` lines 0.122.0's byte for byte, and a `'*'` scope over §0.1 item 1's sessions reaching no shell |
| SL3 | THE WORDS IN ONE PLACE: `agentWordsOf` is the one composer of an agent's words for both hashed lines, answering exactly `Claude Code`, `agent` and `agent and shell` for the three literals, and no file under `src/main/` spells `agent and shell` elsewhere |

Each new or moved clause gets an in-memory self-test that turns it red beside a control that stays green, as the file
already does.

### 8.2 `ablation:p313` (builder `gates`; `build/ablation-p313.mjs`)

Re-anchored, named: every EA arm whose `from` text moves (EA1's three on `draftNow` and `ipc.ts`, EA2's three, EA3's
four, EA4's three, EA6's three) and `DS2p`, `DS4p`, `SP1p`, `SP2p`, `PR7p` where their anchor moves. New arms, at least
one per new clause and per moved DRIVEN clause, each red on the rule or vitest case that owns it, in a new `shells`
check over `p3801-shells.test.ts`, `p3801-joiner-shells.test.ts` and the moved `p378-invite.test.ts` rows, among them:
the reader accepting `'*+shell'` beside a peer route; `agentInScope`'s `'*'` arm adding the shell; the `'*+shell'` arm
dropping it; the shell arm comparing `session.agent === scope.agent`; `SHELL_SESSION_AGENT` exported or spelled a second
time; `draftNow` writing `'*'` for a Sessions draft and `'*+shell'` for an Orchestrator one; `joinedDeviceOf` writing
`POCKET_EVERY_AGENT_AND_SHELL`; the fulfilment's `want` dropping the agent (row 16); `shellsTakenFrom` used for the
reverse direction; shape (c) accepting `'*'` → `'*+shell'`; `agentWordsOf` answering `agent` for the new literal; `shells`
set for a `'*'` row or an Orchestrator row; and the `SHELLS_TOO` mark drawn on a `'*'` row (owned by
`p3801-surfaces.test.tsx`, a renderer vitest the check runs). The builder states the new total (958 before).

### 8.3 `conformance:pocket:hostile` (builder `gates`; `build/p313/hostile-client.mts`)

New arms SX1 to SX7, through the shipping door with a held device planted as SD's and EV's are, over EV's world with a
second P1 shell, a P2 shell, a far shell and a gone-machine shell added: **SX1** a `'*+shell'` device at Read lists its
folder's agent sessions AND its two shells, each row's agent last (`'shell'` on the two), nothing else; **SX2** the four
reads of a P1 shell `ok`, of the P2, far and gone-machine shells the id nobody has with no reader asked; **SX3** at Read
and write `keys` and `paste` on a P1 shell act once on its real id, and `choose` and `say` on it are the verb's own
refusal with nothing typed; **SX4** the four writes on the three outside shells handed `''`; **SX5** a `'*'` device
over the same world lists no shell (EV1's answer with the added shells still outside); **SX6** a Mac presents a `'*'`
link planted as 0.122.0 made it with a device claiming `'*+shell'`: refused as the parent refuses, nothing stored; and a
`'*+shell'` scope planted beside a peer route dropped, its signer never served; **SX7** an `agent=shell` query on the
`'*'` device adds nothing and on the `'*+shell'` device lists the P1 shells alone. Moved on purpose, named: **IN1** (a
link the HEAD draft makes reads `'*+shell'`) and **EV9** (a HEAD link joins as `'*+shell'`, a planted `'*'` link as
0.122.0 made it joins as `'*'`, a planted `'claude'` one as `'claude'`). Every other arm does not move.

**THE PIPE.** The direct run printed 48,030 bytes for 419 arms against `gate:checks`' 49,152 ceiling
(`build/assert-hermetic-checks.mjs:810`, `PIPED_MEASURED`): 1,122 bytes of room. The `gates` builder keeps the new
arms' records terse and re-measures the row from a green direct run; if the run exceeds 49,152 bytes the hostile client
adopts `conformance-pocket.mjs`'s `exitWhenWritten`, copied byte for byte (gate:checks clause 9's other way), and its
`PIPED_MEASURED` row is removed in the same commit, named.

### 8.4 The other gates

`gate:onlyadd` (no freeze, green), `conformance:phonecopy` (green; it reads none of these files),
`gate:sharedfolder` (green; nothing is added under `src/main/sharing/` but one comment), `gate:contract` (§ the table),
`conformance:agents` (green; the registry is only read), `npm test`. Nothing else moves; a gate that turns red is a
defect, not a re-pin.

### 8.5 The vitest files

`main`: new `src/main/pocket/__tests__/p3801-shells.test.ts` (S1 to S10) and
`src/main/sharing/__tests__/p3801-joiner-shells.test.ts` (J1); moved, named: `p378-invite.test.ts` (A12 rows 16 to
18; A1 for the Sessions draft's agent), `p380-every-agent.test.ts` (E4's Sessions draft agent; E11's status `shells`;
nothing else, its `'*'` rows hold as they are), `p378-door.test.ts` (E11's `shells` if the status test lives there).
`renderer`: new `src/renderer/sharing/__tests__/p3801-surfaces.test.tsx` (R1 to R3); moved, named:
`p3793-empty-face.test.tsx` (E8's spelled words, 59), `p378-surfaces.test.tsx` and `p380-surfaces.test.tsx` where they
count or spell main's Sessions line or a `'*'` row's marks, `p3782-unchanged.test.tsx` and its fixtures only if they
read the empty face's line. Every new test runs under `TZ=UTC` too before it is reported (his rule for CI).

---

## 9. The menus

None move (the table). No widen row and no "take shells away" row is added (D5, D6).

---

## 10. The app runs (builder `probe`)

### 10.1 `probe:p378`, extended

A THIRD parent, `P3801_PARENT_CHECKOUT` (a built `3fed991f`, 0.122.0, the main session's `wt-p3801-parent`), beside
`P378_PARENT_CHECKOUT` (`aef94984`) and `P380_PARENT_CHECKOUT` (`0f6df6bc`, 0.121.0); `--preflight` exits 2 without it
when S0, E1 or DS is asked, and refuses a value that names HEAD or either other parent. The integrator runs every arm
with all three named. The world gains a SECOND shell, `p378-shell2`, in P2 (P1's `p378-shell` exists since Phase 378),
both the run's own login shell (`SHELL=/bin/sh`, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`). A FOURTH copy,
JOINER1, joins at 0.122.0 (`<run>/joiner1-profile`, socket `gmux-p378m…`, a relay of its own from a source of its own,
no profile path a prefix of another), named as its `tmuxSocket` on its last launch, so the census reads four. Nothing
typed into a shell is followed by Enter; nothing pasted into one holds a line break; every shell reading is the probe's
own `capture-pane -p` of that pane on the owner's scratch socket.

| Arm | What it does | Graded on |
| --- | --- | --- |
| S0 (new) | AFTER E0, the OWNER at 0.122.0 on the same profile: publishes with NO press (its `'claude'` store hashes as 0.121.0's); Share P1 → link L1 (`'*'`); JOINER1 at 0.122.0 joins L1 | L1's line `… read your agent sessions of p1 (…).`; JOINER1's tab lists exactly P1's 13 agent sessions, each drawn as its own agent, and NO shell (neither `p378-shell` nor `p378-shell2`); the record and hash after the join |
| E1 (moved) | HEAD over the store holding JOINER0 (`'claude'`) and JOINER1 (`'*'`) | publishes with no press, the record's hash and lines byte for byte S0's last (kept as one sha256 each, as 380's fix round made it); JOINER0 lists Claude Code's alone; JOINER1 still lists P1's 13 agents and NO shell after the upgrade, each row's agent its own; Settings draws JOINER0's row with Claude Code's mark, JOINER1's with nothing, no shell mark on either |
| SH, LK, JN (moved) | the HEAD Share is a `'*+shell'` link | SH: the line `… read agent and shell sessions of p1 (…).`, no mark, and after the join the owner's Settings row for the HEAD joiner carries the shell mark with hover `Shell sessions too`; LK: the join sheet as at 380; JN: the joiner's tab lists P1's 13 agent sessions AND `p378-shell`, the shell drawn with the shell mark, never `p378-shell2` or anything of P2 |
| RD (moved) | the joiner opens each of the 14 | every row of the joiner's terminal equal to the owner's own `capture-pane -p` of that pane, the shell's included |
| LV (moved) | after his raise, one key and one paste into each of the 13 agents AND `p378-shell` (no Enter, no line break; after 380's `takesKeys` wait) | each agent's bytes in its own key-recorder log alone; the shell's key and paste text on `p378-shell`'s input line by the owner's `capture-pane`, and on no other pane or log; no answer line and no digit drawn for the shell and no `choose`/`say` sent; `p378-shell2`, P2's Codex and Gemini answered as an id nobody has with nothing in any log or pane |
| DS (new) | BEFORE DG: the OWNER relaunched at 0.122.0 over the store holding the HEAD joiner (`'*+shell'`), JOINER1 (`'*'`) and JOINER0 (`'claude'`) | the door reads `changed` and publishes nothing until the probe presses Allow through main; after it the `'*+shell'` Mac's requests are refused at the handshake and its strip says not answering; JOINER1 lists P1's 13 agents and no shell; JOINER0 as before; 0.122.0's `readPocketStore` through its inspector holds no `'*+shell'` row or invite; never wider |
| DG (unchanged in shape) | 0.121.0 over the same store, last | as at 380, its reading now also dropping the `'*+shell'` row |
| PH, SEC, RUN (unchanged) | | PH: every phone answer H0's but the clock, no `agent` on a row; RUN: the census reads four |

Every other arm reads as it does today, its expectation moved only where a word of §5 moved (named in the commit
body). The recorded 380 run's cases over the arms this phase moves are retired, its passing readings shown no longer
passing (`--grader-self-test`). Not yet measured; budget 6 to 10 minutes (the 380 run was 203 to 236 s at load 4.5 to
10.4, plus three launches and two sessions). `--grader-self-test`, `--list-graders` and `--preflight` start nothing
(run them with `node`).

### 10.2 `probe:p377`, one arm (the loopback machine's shell)

`probe:p378` has no machine; `probe:p377`'s world already holds, in P1, a Claude Code, a Codex and a shell, in P2 a
Claude Code, and on the loopback machine of `build/with-scratch-machine.mjs` a shell in P1's own path, and it plants
scopes through its scratch Electron planter. New arm **FS**, at HEAD, after RL and before DG: the planter writes B's
scope as `'*+shell'` at Read (the door reads `changed`, one Allow pressed through main); B lists P1's Claude Code, Codex
and shell, each row's agent last, and NEVER the loopback machine's shell in P1's path or P2's Claude Code;
`/v1/sessions?machine=<loopback>` and `agent=shell` add nothing outside; the far shell's `/v1/session` is the id nobody
has; then planted at Read and write, B's `keys` and `paste` (no Enter, no line break) land on P1's shell's input line by
the probe's own `capture-pane` and the far shell's capture is unchanged. DG reads as before (its parent drops B's
`'*+shell'` row as it dropped the planted one). Its parent `fa76ffd4` is built by whoever runs it (§ the header). Every
other arm does not move.

### 10.3 `probe:p3782`, graders only

`build/p3782/probe-p3782.mjs`'s `sessionsLine` and `build/p3782/fixtures/graders.json`'s share-line and EF entries
move: the Sessions share line says `agent and shell sessions` with no mark, and EF reads 59 words. Its
`--grader-self-test` runs green; its app run is the verifier's (its parent is not on disk). `probe:p379` does not move
(no file under `build/p379` grades a Sessions word).

---

## 11. The proof (Tier 3): two lenses

- **Lens A, real data and the parents, re-derived.** `probe:p378` extended (§10.1) beside its three parents;
  `probe:p377` with FS beside `fa76ffd4` (built by the verifier, said); `build/p3801/shell-at` at HEAD, 0.122.0 and
  0.121.0 with every differing line named; the verifier's OWN canonical text of a `'*+shell'` tuple and invite slot,
  written from D3's words and not from `pairing.ts`, equal to the shipping hash, and the `'claude'` and `'*'` hashes
  equal to D6's parent values. Independent method: a per-agent matrix with shell rows graded on the stand-ins' own logs
  and the probe's own `capture-pane`, and a hash the builder did not write.
- **Lens B, the attack.** A hostile fixture of the verifier's own against the shipping readers and door: the new
  value in every other spelling (cased, padded, NUL, reordered, a JSON array, a 64 KB string, a sixth key, the key
  missing); the new value beside one peer route on a scope, an invite and a join; a 0.122.0 `'*'` scope or invite
  replayed as the new value (its record now `changed`, its join refused); a session whose agent is `'shell'`, `'SHELL'`,
  `'*'`, `'*+shell'`, an overlay-only id and an IDE id inside a `'*+shell'` folder; a shell in a folder spelled with a
  trailing slash, a decomposed name, on another machine and on a gone machine; a hostile owner door sending `agent:
  'shell'` on rows to a HEAD joiner; a press and a message on a shared shell; and the downgrade (0.122.0's reader over
  HEAD's store, in the app). Independent method: an attack the builder did not write, and the parent measured.

Each lens names what it did that no builder did. A lens that returns nothing is needs_work.

---

## 12. Builders, disjoint files, and the integrator

### 12.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `main` | `src/shared/ipc/sharing.ts` (FIRST, exactly §6); `src/main/pocket/{device-scope,pairing,invites,ipc}.ts`; `src/main/sharing/sessions.ts` (its header comment only); new `src/main/pocket/__tests__/p3801-shells.test.ts`, new `src/main/sharing/__tests__/p3801-joiner-shells.test.ts`; moved, named: `src/main/pocket/__tests__/{p378-invite,p380-every-agent,p378-door}.test.ts` where §8.5 says |
| `renderer` | `src/renderer/sharing/{sharing-copy.ts,ShareSheet.tsx,sharing.css}`, `src/renderer/settings/SharedProjectsSection.tsx`; new `src/renderer/sharing/__tests__/p3801-surfaces.test.tsx`; moved, named: `src/renderer/sharing/__tests__/{p378-surfaces,p380-surfaces}.test.tsx`, `src/renderer/settings/__tests__/{p3793-empty-face,p3782-unchanged}.test.tsx` and `src/renderer/settings/__tests__/fixtures/*.json` where they read a moved word |
| `gates` | `build/conformance-pocket.mjs`, `build/p313/hostile-client.mts` (and `build/p313/hostile-client.mjs` only if its wrapper must name a new file), `build/ablation-p313.mjs`, `build/assert-hermetic-checks.mjs` (the hostile client's `PIPED_MEASURED` row, §8.3) |
| `probe` | `build/p378/**`, `build/p377/**`, `build/p3782/{probe-p3782.mjs,fixtures/graders.json}`, new `build/p3801/shell-at/**` and `build/p3801/fixtures/**` (D16), `package.json` and `build/verification-checks.mjs` (the `probe:p378` and `probe:p377` entries' environment and classification only, if they move), and in `CLAUDE.md` the rows of `probe:p378` (three parents, the new arms, the fourth copy, the budget), `probe:p377` (FS), `probe:p3782` (the moved graders, 59 words), and the "Since Phase 380.1" sentences of `conformance:pocket` (the moved and new rules), `conformance:pocket:hostile` (SX1 to SX7, IN1, EV9) and `ablation:p313`, with the counts left as `<n>` for the integrator |
| integrator | `CHANGELOG.md` (§13), `docs/audits/contract-baseline.txt` (only if `--check` moves, every line named), the counts in `CLAUDE.md`'s rows, this SPEC's `§As built` |

No file is in two lists. The seams are §6: `main` writes `src/shared/ipc/sharing.ts` and `device-scope.ts`'s exports
first, and `renderer`, `gates` and `probe` build against §6's text.

### 12.2 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §0.1, §1, §3, your part of §4, §5, §6 and your rows of §8 and
§10; run your vitest (and under `TZ=UTC`) and the gates your files trigger under sb.sh; report every file, decision
(entry, spec or new), command with exit code, load and history stats. `main` runs `build/p377/answers-at.mts` and
`build/p378/phone-at.mts` at its tree before and after and `cmp`s each with its fixture, and writes the D11 main-side
audit table. `renderer` writes the D11 renderer-side audit table. `gates` proves every new arm red and every control
green, states the counts and the hostile client's bytes. `probe` proves its self-tests red on each new clause, records
D16's fixtures at both parents, and may run its app runs once, under the lock, saying they are not the verifier's.

### 12.3 The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /System/Volumes/Data`; `uptime`; the two history stats.
2. `… sb.sh … "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings"`, then under `TZ=UTC`
4. `… sb.sh … "npm run conformance:pocket"`; `"node build/p313/hostile-client.mjs"` (direct, the byte count)
5. `build/p377/answers-at.mts` and `build/p378/phone-at.mts` at HEAD and at `wt-p3801-parent`, `cmp` each with its fixture
6. `build/p3801/shell-at` at HEAD, `wt-p3801-parent` and `wt-p3801-p380parent`, `TZ=UTC`; every differing line named; the HEAD-written store read back at 0.122.0 (D7)
7. `… sb.sh … "node build/contract-inventory.mjs --check"`
8. `SB_ENV="TMPDIR=<scratch>/tmp/" … sb.sh … "npm run build"` (`gate:onlyadd`, `gate:sharedfolder`, `gate:checks`, `gate:contract`, `gate:electron` inside)
9. `… sb.sh … "npm test"` (the `/bin/ps` native tests outside it, named)
10. `… sb.sh … "npm run conformance:phonecopy"`, `"npm run conformance:agents"`
11. `… sb.sh … "npm run ablation:p313"` with `P313_ONLY` the arms on what this phase changed (as 380 ran it, the full 958+ being about five hours), the anchor reader over every arm at HEAD and the parent first; the time and load
12. `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders`, `--preflight` (all three parents); the same for `p377` and `p3782`
13. Under the lock, OUTSIDE the sandbox: `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3801-p378parent P380_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3801-p380parent P3801_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3801-parent npm run probe:p378`
14. `git -C /private/var/tmp/tortie-wt/wt-p3801 diff --stat fe612ba3`; the Electron count; the histories; `df -h`

`probe:p377` with FS is the verifier's (its parent must be built first); the integrator runs it only if that parent
exists and says which.

---

## 13. The CHANGELOG item (under a new `## Unreleased`, Changed)

- A shared project's Sessions link now also shows the other Mac the project's shell sessions on this Mac, and lets it type into them once you allow it. A Mac or link shared before this version keeps what it had until you share again, and a Mac on 0.121.0 or older shows those shells as Claude Code sessions.

(One item, unwrapped; the follow-up docs commit adds the commit link.)

---

## 14. What is NOT in this phase

- **Orchestrator for anything but Claude Code.** `setup.ts`, `keys-env.ts`, the way back and an Orchestrator scope or
  invite stay `'claude'`; a reader refuses any other agent beside a peer route (D2).
- **Agents named only by `agents.json`**, IDE capture rows, and a session whose agent is a literal of the scope (D8).
- **A shell on another machine or a gone machine**, even in the project's path: a phone reaches those, a shared Mac
  does not, as for every agent since Phase 377 (D8).
- **Widening a share made before this phase**, a `'*'` share among them, without a new link: no press, row or menu turns
  a `'claude'` or `'*'` Mac or open link into a `'*+shell'` one; he removes it and shares again (D6).
- **A press that takes shells away from a Mac.** Shape (c) of the subtraction rule exists so a later round needs no
  second press for it; no surface offers it here (D5).
- **A per-kind choice on the share sheet** (agents alone, or agents and shells).
- **The press and the message on a shell** (`reply/gate.ts` does not move, D9).
- **Any change to what a paired phone reaches or reads**, a route, a level list, a frozen set or a phone build.
- **A link key saying "shells".** A 0.119.0 to 0.122.0 joiner refuses a key it does not know, so a key would stop old
  joiners joining at all; the link's grammar does not move.
- **Holding shells back from a joiner on 0.121.0 or older.** The owner cannot tell a joiner's version (380 §15
  question 4); such a joiner draws a shell with Claude Code's mark under its own words (§0.1 item 5). Stated, in the
  CHANGELOG item (§15 question 2).

## 15. Questions for him (the build proceeds on the defaults)

1. **Which rows carry a mark?** A share that reaches shells draws the shell mark with `Shell sessions too` as its
   hover; a `'*'` share made at 0.122.0 draws nothing, and a Claude Code one its mark. Default: as written (D13). The
   other choice is no mark for shells and a mark on `'*'` rows saying `Agent sessions only`.
2. **A Mac on 0.121.0 or older that joins a new link draws a shell as a Claude Code session.** His door cannot tell its
   version without a change to the joining Mac's request. Should a later phase add that, so such a Mac is held to agent
   sessions? Default: no; the CHANGELOG item says it in one clause.
3. **Taking shells away.** The door already treats `agent and shell` → `agent` as a narrowing (D5) but nothing offers it.
   Should Settings get a row action for it, and should `agent` → `Claude Code` count as a narrowing too (380 decided
   no)? Default: neither in this phase.
4. **Shells on another machine.** Out, as every far session is for a shared Mac (D8). Default: out.

## §As built

Integrated on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p3801` over `fe612ba3`. Four builders (`main`, `renderer`,
`gates`, `probe`) finished; none died. Nothing was committed, staged or stashed; no parent was edited. His histories read
`742859 1796582628` and `23166 1790702242` at the start, around every app run and at the end: unmoved.

### What was built (36 paths: 32 changed, 4 new files beside `build/p3801/`)

- **The scope (main).** `device-scope.ts` declares `POCKET_EVERY_AGENT_AND_SHELL = '*+shell'`, the three-literal union and
  `isPocketDeviceAgent` (three `===`); the reader refuses any agent but `'claude'` beside a peer route (D2); a private
  `agentInScope` makes one `LAUNCHABLE_AGENT_IDS.includes(` call, its `'*'` arm naming no shell and its `'*+shell'` arm
  adding exactly the private `SHELL_SESSION_AGENT` (D8); `shellsTakenFrom` (D5). `pairing.ts`: both readers through the
  membership test, `agentWordsOf` answering `agent and shell`, eighteen refused widenings, shape (c). `invites.ts`'s
  `draftNow` writes `'*+shell'` for Sessions and `'claude'` for Orchestrator (D4). `ipc.ts`: one `withAgentReach` sets
  `everyAgent` for either wide literal and `shells` for `'*+shell'` alone (D12). `src/shared/ipc/sharing.ts`: the two
  optional `shells?: true` fields, §6's text. `src/main/sharing/sessions.ts`: one header paragraph, no code.
  `device-routes.ts`, `device-writes.ts`, `reply/gate.ts`, `server.ts`, the way back, `setup.ts` and `keys-env.ts` did
  not move.
- **The window (renderer).** `SHELLS_TOO` and the new `FLAVOR_LINE.sessions` in `sharing-copy.ts`; `reachesShells`,
  `reachMarkOf` (one mark a row) and `ShellsTooMark` in `SharedProjectsSection.tsx`; `.set-shared-shell` joins the
  tokens-only rule in `sharing.css`; `ShareSheet.tsx` comments only. A `shells` without `everyAgent` reads Claude Code's
  alone (narrower).
- **The gates.** `conformance:pocket` 240 rules (DS2, DS4, SP1, SP2, SP10, PR6, PR7, EA1 to EA4, EA6 moved; SL1 to SL3
  new; 53 Phase 380.1 self-test plants, 38 red and 15 controls; seven older plants re-anchored). Hostile client 427
  arms (SX1 to SX7, SX6b new; IN1, IN1b, IN8c, EV9 moved; IN1b and IN8c were not named by §8.3 and moved because a HEAD
  link now reaches the folder's shell). `ablation:p313` 985 arms (27 new, 11 re-anchored, a `shells` check).
  `PIPED_MEASURED` 48,629 bytes against 49,152, so the client did not adopt `exitWhenWritten`.
- **The proof's pieces (probe).** `build/p3801/shell-at/` and the two parent fixtures (D16); `probe:p378` with the third
  parent, JOINER1, `p378-shell2`, S0 and DS new and seven arms moved; `probe:p377` arm FS; `probe:p3782` graders (59
  words, the shell mark on EP's link row). `probe:p377 --grader-self-test` had been red at `fe612ba3` (its source check
  read the literal words Phase 380 replaced with `agentWordsOf`); fixed.

### The integrator's reconciliations (each a decision, with where it comes from)

1. **Four Phase 378/379 rows outside every builder's list moved on purpose** (`main`'s patch, sha256 `890aaa27…a92b`,
   applied as written): `p379-door.test.ts` R5 and `p379-host.test.ts` O3 (a Sessions draft is `'*+shell'` and its
   lines say `agent and shell sessions`), `p378-client.test.ts` C1 and C8 (the joiner lists Claude Code and the
   folder's shell, the shell's screen answered). Each follows from D4 and D8; each carries a "PHASE 380.1 … moved on
   purpose" comment.
2. **`p379-surfaces.test.tsx` moved on purpose** (not in any list): its fixture line is main's new Sessions line, and U1
   reads 38 words, one over the brief's 37, exactly as `p378-surfaces` S3 holds it. Left alone it would have held a line
   main no longer sends.
3. **THE SHARE SHEET READS 38 WORDS AFTER MAKE LINK, ONE OVER HIS BRIEF'S 37. STATED, NOT FIXED.** D14 moved main's line
   by two words; the line is the hashed fact (D3), so no renderer word can absorb it without moving another surface the
   spec did not touch. The two vitest rows and `probe:p378`'s `WORDS.shareAfter` (now 38, commented) hold the excess
   to exactly one. If he wants 37, the cheapest change is main's words (`read your sessions of …`), a spec change.
4. **`probe:p378`'s first run picked the wrong Mac** (a probe defect): `JN` and `RM` chose "the Mac that is not
   JOINER0", which since this phase is JOINER1 (the 0.122.0 Mac S0 joined), so JN read JOINER1's Settings row (no mark,
   correct for it), LV raised JOINER1 (its line names agent sessions, so `linesReadWrite` false and every key unread),
   LW followed, and RM counted JOINER1 as left. Both picks now leave JOINER0 and JOINER1 out (`build/p378/probe-p378.mjs`,
   two lines). The second run passed every arm.
5. **CLAUDE.md**: the `<n>` counts filled (240 rules; 427 arms and 48,629 bytes; 985 ablation arms, 27 its own, 11
   re-anchored), IN1b and IN8c named, and `probe:p378`'s measured time.
6. **Duplicated 10+ line blocks.** One found by a scan of every added line against the changed files: `p3801SelfTest`'s
   plant runner in `build/conformance-pocket.mjs` repeats the one Phases 348, 377, 378, 380 (and 349, 350, 379, 378.2)
   each wrote (nine copies). NOT EXTRACTED: extracting it means rewriting eight earlier phases' self-tests in a 26,000
   line gate this phase's ablations do not cover; named for a consolidation round. No other duplicate.
7. **CHANGELOG**: §13's item under a new `## Unreleased`, Changed, with no link.
8. **The contract**: `contract-inventory --check` byte-equal; the baseline did not move. `HELPER_USER_FLOOR` 201,
   unchanged.

### Commands, in order (sb.sh unless said; exit, result, time, load)

| # | Command | Exit | Result | Time | Load (1 min) |
| --- | --- | --- | --- | --- | --- |
| 1 | `df -h`, `uptime`, histories | 0 | 104 GiB free; histories as above | | 1.6 |
| 2 | `npm run typecheck` | 0 | 0 violations, 0 cycles | 2 s (incremental) | 1.4 |
| 3 | vitest `src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings`, local then `TZ=UTC` | 0, 0 | 128 files, 3,613 passed, 3 skipped, each | 70 s, 69 s | 3.9, 3.8 |
| 4a | `npm run conformance:pocket` | 0 | PASS: 240 rules, 34,069 checks, 39.5 s | 40 s | 3.7 to 5.2 |
| 4b | `node build/p313/hostile-client.mjs` (direct) | 0 | PASS, 427 arms, 48,629 bytes | 31 s | 3.8 |
| 5 | `build/p377/answers-at.mts` and `build/p378/phone-at.mts` at HEAD and `wt-p3801-parent`, `cmp` with their fixtures | 0 ×8 | all four byte-equal: `5ac53723…d445` and `8fbea9fd…5888` at both trees: no phone byte moved | | 3.4 |
| 6 | `build/p3801/shell-at` at HEAD (`P3801_STORE_OUT`), `wt-p3801-parent` and `wt-p3801-p380parent` (`P3801_STORE_IN`), `TZ=UTC` | 0 ×3 | the parents' first ten lines `cmp`-equal to `parent-shell.jsonl` and `parent-shell-0121.jsonl` (below) | | 3.1 |
| 7 | `node build/contract-inventory.mjs --check` | 0 | byte for byte | | 3.1 |
| 8 | `npm run build` (`SB_ENV` TMPDIR) | 0 | `gate:onlyadd` PASS (4 frozen sets, 52 routes, 646 requests replayed), `gate:sharedfolder` PASS (28 of 28), `gate:urlscheme` PASS, `gate:checks` PASS, electron-teardown 201 of floor 201, contract byte-equal | 52 s | 2.5 |
| 9 | `npm test` | 1 | 1,328 files, 25,962 passed, 5 failed, 39 skipped: exactly the five known sandbox failures (`process-table.native`, `ps.native` ×2, p269-env-names' "kills a shell", `protocol.test.ts`); `p379-secret-env.native` skipped | 110 s | 2.4 to 9.7 |
| 9b | those five files OUTSIDE the sandbox, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, under lock slot `electron.lock2` | 1, then 0 | 4 files passed; `protocol.test.ts` failed only because the scratch `TMPDIR` was spelled through `/private` (its fixture needs a symlinked root), and passed with `TMPDIR` spelled `/var/…`, beside `p379-secret-env.native` 12 of 12 | 4 s, 4 s | 7.9, 6.4 |
| 10 | `conformance:phonecopy`, `conformance:agents`, `conformance:pocket:hostile`, `gate:onlyadd`, `gate:sharedfolder` | 0 ×5 | phonecopy OK; agents PASS; hostile PASS 427 arms; onlyadd PASS; sharedfolder PASS | 3, 6, 30, 1, 3 s | 3.5 to 3.9 |
| 11a | the anchor reader (`scratch/p3801/gates/anchors.mjs`) over every arm at HEAD and the parent | 0, 0 | 985 arms at HEAD, 958 at the parent; 0 anchors missing; the same 25 found more than once at both | | 4 |
| 11b | `npm run ablation:p313`, `P313_ONLY` = the 66 arms on every rule this phase moved or added (DS2, DS4, SP1, SP2, SP9, SP10, PR6, PR7, EA1 to EA6, SL1 to SL3, SH1) | 0 | base green (18 checks, 0 rules red, now that the p379 rows moved); PASS, 66 of 66 each red on the rule that owns it | 1,542 s | 3.3 to 17 |
| 12 | `--grader-self-test` and `--list-graders` for p378, p377, p3782; `--preflight` | 0 ×6; 0, 2, 2 | p378 20 graders 122 clauses 47 cases; p377 9 and 52; p3782 13 and 90; p378 preflight PASS with all three parents; p377 and p3782 refuse (their parents `fa76ffd4` and `dbafe912` are not on disk) | | 2.0 |
| 13 | `probe:p378`, every arm, outside the sandbox, lock slot `electron.lock2`, the three parents named | 1, then 0 | run 1 (1,031 s): 15 PASS, SH, JN and RM FAIL, LV and LW UNREADABLE (item 4 above); run 2 (259 s): **20 of 20 PASS** (PA, E0, S0, H0, E1, SH, LK, JN, RD, R0, LV, LW, J2, CX, RM, DS, DG, SEC, PH, RUN), the census unchanged at every launch | 1,031 s, 259 s | 3.6 to 9.1; 3.1 to 2.2 |
| 14 | `gate:electron`, `gate:background`, `gate:checks` again over the edited probe | 0 ×3 | | | |

The full `ablation:p313` (985 arms, about five hours) was not run; 11b is the spec's narrowing (§12.3 item 11).
`probe:p377` with FS and `probe:p3782`'s app run were not run: their parents are not on disk, and §12.3 gives both to
the verifier.

### The recorder (D16, D7), HEAD against 0.122.0, every differing line

Only D1 to D5's, D8's and D12's lines moved: step 1 (the export list gains `POCKET_EVERY_AGENT_AND_SHELL`; the reader
`accepted:*+shell`), step 2's `shells` (the 13 launchable and both P1 shells inside; P2, far and gone-machine shells
outside), step 3b (the held `'*+shell'` device lists `claude, codex, gemini, shell, shell`, every page `ok agent=…`),
step 4 (the store keeps `mac-shell:*+shell`, no warning), step 5's `readsBack` (`ac82c129…0c61`, the store with the
new row), step 6 (the invite reader accepts the new value; `'*+shell'` over `'*+shell'` joins), step 7b (new → `'*'` a
subtraction). Steps 2's `every`, 3, 7 and 8, the `'claude'` and `'*'` hashes (`35efaf20…05ef`, `4c04fa2b…84c0`), the
open-invite hashes (`f962a7af…3969`, `ef445133…06a5`) and their lines did not move. **The downgrade:** HEAD wrote a
store with a `'*+shell'` Mac and invite (`written` `5567f458…b020`, `withoutNew` `4c04fa2b…84c0`); 0.122.0 reads it
back as `phone`, `mac-claude:claude`, `mac-every:*`, no invite, warnings `scope` and `row`, `readsBack` `4c04fa2b…84c0`
(= `withoutNew`, never `written`); 0.121.0 reads `phone`, `mac-claude:claude`, three warnings, `readsBack`
`35efaf20…05ef`. Never wider.

### D11, the shell branches (the builders' audits)

- **Main.** On his Mac a held device's shells reach only the door's facts (`pocket/facts.ts:222` gives a shell the
  `shell` line, as a phone gets), keys and paste (agent-agnostic), and `reply/gate.ts`'s `unpressable` and `unsayable`
  (`reply/reader.ts`'s `replyOffer` answers the empty offer before any read). On the joining Mac a shared
  `share:<join>:<id>` row has no manifest row, so `manifest/{agents,reconstruct}.ts`, `restore/restore.ts`,
  `sessions/{resume-in-place,record-path,create-local,id-harvest}.ts`, `restart/extras.ts`, `core.ts:3823`,
  `machines/{remote-restore,remote-sessions}.ts` and `overview/{service,fold/scheduler,activity-map}.ts` never see it;
  attach refuses a shared id (`core.ts:4159`); the activity and login probes read `ownSessionsOf`
  (`capabilities.ts:476`, `:789`); `activity/state-machine.ts:1029` and `registry.ts:2555` never run on it. None changed.
- **Renderer.** `app/session-identity.ts` (Copy conversation id refused with "A shell session has no conversation.",
  true; a shared Claude Code row is refused too), `session-manager/copy.ts` (draws "Shell" or "Not applicable" where a
  shared Claude Code row draws "Unavailable"; its one button already off for a shared row), `arch/deliver.ts` (no Aim item
  on a shared row), `terminal/drop/*` (a shared id turned away first), `terminal/keys/multiline.ts` and
  `TerminalPane.tsx:400` (a shared session goes to `SharedPane`), Catch Me Up (skips shared rows in main), `quickCreate`
  (local only). None changed.

### The menus

None moved: File → Share Project…, Join a Shared Project…, the tab and + menus and the Shared with row's native menu
(Read, Read and write, Remove…) are as at `3fed991f`. No widen row and no take-shells-away row.

### Stated, not fixed

- The share sheet's 38 words after Make link, one over his brief (item 3).
- The per-phase self-test runner repeated a ninth time (item 6).
- A 0.121.0 or older Mac that joins a new link draws a shell with Claude Code's mark (§0.1 item 5, §14); the CHANGELOG
  item says so.
- `probe:p377` FS and `probe:p3782`'s app run are the verifier's, each after its parent is built.

### Leftovers

0 processes of this run (CLAUDE.md's count lists only his Tortie, its crash handlers and Chrome's and Slack's); lock
slot released; the ablation clone removed by the harness; scratch under `/private/var/tmp/tortie-wt/scratch/p3801/integrator/`.

### The fix round

Run on 2026-12-07 in `/private/var/tmp/tortie-wt/wt-p3801`, once, against the two verdicts: the attack lens returned
nothing (counted as needs_work; its methods are the matrix lens's own hostile scopes and §11's attack, which that lens
ran and found nothing in), and the matrix lens answered needs_work with one major and one nit. Nothing was committed,
staged or stashed; no parent was edited. His histories read `742859 1796582628` and `23166 1790702242` before, around
both app runs and at the end: unmoved.

**The major, fixed: the share sheet read 38 words after Make link, one over his brief's 37.** The scenario was worse
than the parent (36), so it is fixed rather than stated. Main's Sessions line for `'*+shell'` drops its `your`:
`Lets the first Mac that opens your link before <Ddd HH:MM> read agent and shell sessions of <name> (<folder>).`
(`shareLineOf` in `src/main/pocket/pairing.ts`, one `whose` const; `agentWordsOf` unchanged and still asked once, so SL3
holds). The share sheet reads 34 words before the press and 37 after (the brief's), the three Sessions sheets 73. The
`'claude'` and `'*'` lines keep `your` and are 0.122.0's byte for byte; the held device's line (Details, the raise)
does not move; no hash moves (the line is drawn from the hashed tuple, which did not change). D3, D14, §5 and §10.1 now
say the fix round's words. Item 3 of the integrator's reconciliations and its "Stated, not fixed" bullet are superseded.
The three assertions the integrator re-pinned are put back: `p378-surfaces` S3 `after.length <= BRIEF.share` (34 and
37; the three sheets 73), `p379-surfaces` U1 `<= BRIEF.shareSessions` (37), and `probe:p378`'s `WORDS.shareAfter` 37.

Every spelling of the new line moved with it: `p378-surfaces`, `p379-surfaces`, `p380-surfaces`, `p3801-surfaces`,
`p379-host` (its regex), `p3801-shells` (S3's exact line); `build/p378/probe-p378.mjs` (`shareLineOf`'s `'shell'`
arm, its self-test row reading 19 words, SH's clause), `build/p378/fixtures/graders.json` (five lines),
`build/p3782/probe-p3782.mjs` (`everyLineWords`, its self-test) and `build/p3782/fixtures/graders.json` (two lines);
`build/conformance-pocket.mjs` (`spShareLine`, SP1's comment, and SL3's self-test plant re-anchored on
`` `read ${whose}${agentWordsOf(invite.agent)} sessions of ``); `build/ablation-p313.mjs` arm `SL3t` re-anchored on the
same text; comments in `ShareSheet.tsx` and `sharing-copy.ts` (the counts 34, 37 and 73); and CLAUDE.md's `probe:p378`
row (37 words, the brief's).

**The nit, fixed: RD compared one row of the P1 shell, its prompt.** Before RD opens the P1 shell, `probe:p378` now
writes `SHELL_PRINT`, three rows (red text, a row of wide characters, green text beside a blue ground), to that pane's
own terminal device (`#{pane_tty}`, opened write-only with `O_NOCTTY`, closed in a `finally`) as a program's OUTPUT:
nothing typed, nothing run, no `send-keys`, so the header's "nothing typed into a shell is followed by Enter" holds. RD
gains one clause, the printed rows in the owner's `capture-pane -p` and in the joiner's matching rows, the owner's
`capture-pane -e` holding a colour and the joiner drawing in colour; a reading with nothing printed is UNREADABLE. The
fixtures gain the honest reading's rows and `shellPrint`, four broken readings (three red on the new clause alone, one
UNREADABLE), and the "shell never opened" case now names both clauses it reddens: 263 readings (259 before), 123
clauses (122).

**Not fixed, and why.** None of the matrix lens's `notRun` items is a defect of this tree: probe:p379's app run, the
carried `'*'` Mac's keys in the app, a 0.121.0 or 0.122.0 joiner of a new link, and probe:p3782's app run (its parent
`dbafe912` is not on disk) remain the verifier's. The repeated self-test runner (integrator item 6) is unchanged. No
ablation arm holds the dropped `your` itself; `p378-surfaces` S3 and `p379-surfaces` U1 turn red if it comes back.

| # | Command (sb.sh unless said) | Exit | Result | Time | Load (1 min) |
| --- | --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h`, histories | 0 | 102 GiB free; histories as above | | 3.1 |
| 2 | `node build/p378/probe-p378.mjs --grader-self-test`, `--list-graders` | 1, then 0; 0 | first: the "shell never opened" case reddened both clauses (fixture fixed); then PASS, 20 graders, 123 clauses, 47 recorded cases | | 3.1 |
| 3 | `node build/p3782/probe-p3782.mjs --grader-self-test` | 0 | PASS, 13 graders, 90 clauses | | 3.1 |
| 4 | `npm run typecheck` | 0 | 0 violations, 0 cycles | 11 s | 3.1 |
| 5 | vitest `src/main/pocket src/main/sharing src/renderer/sharing src/renderer/settings` | 0 | 128 files, 3,613 passed, 3 skipped | 69 s | 3.4 |
| 6 | the same, `TZ=UTC`, over `src/renderer/sharing`, `p379-host`, `p3801-shells`, `p3801-joiner-shells` | 0 | 18 files, 332 passed | 1.2 s | 4.5 |
| 7 | `npm run conformance:pocket` | 0 | PASS: 240 rules, 34,094 checks; SL3's self-test plant red and its control green | 43 s | 4.3 |
| 8 | `npm run conformance:pocket:hostile` | 0 | PASS, 427 arms | 31 s | 4.3 |
| 9 | `npm run ablation:p313`, `P313_ONLY=SL3s,SL3t` | 0 | base green; SL3s red on DS4, SP1, PR7, SL3, shells; SL3t red on SL3; restored by sha256 | 154 s | 3.5 |
| 10 | `build/p3801/shell-at` at HEAD and at `wt-p3801-parent`, `TZ=UTC` | 0, 0 | HEAD's ten lines `cmp`-equal to the integrator's `sa-head.jsonl` (no hash moved); the parent's equal to `parent-shell.jsonl` | | 4.2 |
| 11 | `npm run build` (`SB_ENV` TMPDIR), twice (after the source edits, and after a comment) | 0, 0 | `gate:onlyadd`, `gate:sharedfolder`, `gate:urlscheme`, `gate:checks` (`assert-hermetic-checks`), `conformance:ios`, `conformance:harnessprobes` PASS; electron-teardown 201 of floor 201; background-teardown 32 of 32 fixtures | 55 s | 3.9, 3.7 |
| 12 | `probe:p378`, every arm, OUTSIDE the sandbox under lock slot `electron.lock2`, the three parents named, `P378_KEEP=1` | 2 | run 1: PA, E0, S0, H0, E1 PASS, then SH UNREADABLE ("no link was read from the sheet": the sheet drew 8 words and never main's draft; main logged nothing, `proposeShare` is synchronous and the built bundle held the new line), the run stopped | 86 s | 3.2 to 3.3 |
| 12b | the same, refused before any launch | 2 | "out/ is older than src/renderer/sharing/sharing-copy.ts": a comment edited after the build; rebuilt (11) | 0 s | 4.2 |
| 12c | the same | 0 | **20 of 20 PASS**; SH: 34 words before the press and 37 after, the line `… read agent and shell sessions of p1 (…).`; RD: `shellPrint` printed, the owner's and the joiner's P1 shell rows equal (`p378 $` and the three rows), colour on both; LV unmoved by the printed rows; the census unchanged at all four launches | 255 s | 3.1 to 4.5 |

Run 1's SH is a probe-side flake as far as one more run shows: the same build passed SH in 2 s on the next run, and the
integrator's first run also lost arms to a probe defect. It is recorded, not explained.

Leftovers: 0 processes of this round (CLAUDE.md's count lists only his Tortie, its crash handlers and Chrome's and
Slack's); the lock slot released by the run script's trap each of the three times; the two kept scratch worlds this round made under
the system temporary folder removed once no process named them; the ablation clone removed by the harness. Scratch
under `/private/var/tmp/tortie-wt/scratch/p3801/fix/`.

### The attack, run again, and the landing (main session, 2026-12-07)

**The attack lens, run on its own** (`wf_feabfeb4-914`), because the build run's attack lens died on an API overload and the fix round stood in for it with the matrix lens's methods: **approved**. With a harness of its own over the shipping modules at HEAD, 0.122.0 and 0.121.0 it tried 29 hostile spellings of the scope's agent, prototype, getter and duplicate-key scopes, peer-route rows, a 24-row join matrix, subtraction shapes that widen while removing, 32 hostile sessions, hostile rows written straight into the sealed store, four HEAD-written stores read at both parents and a 0.122.0-written store read and rewritten by HEAD. Only the exact `'*+shell'` is accepted, never beside a peer route; a `'*'` or `'claude'` share never becomes it; 0.122.0 and 0.121.0 drop a new-value row or invite whole and never widen; a phone's answers are byte for byte 0.122.0's. Ten hostile plants in an APFS clone each went red in vitest or `conformance:pocket`. Its three nits are stated, not fixed: the hostile client has no door-level arm for three rules that vitest and `conformance:pocket` hold (P5, P7, P8); S10 does not itself assert that a `'*'` row carries no shells (E11, EA1 and EA6 do); and a hostile store holding a `'*+shell'` row before a `'*'` row of the same id keeps the first at HEAD where 0.122.0 keeps the second, the narrower direction, reachable only by someone who can write the sealed store.

**The landing battery** (`battery.sh`): typecheck, build, `vitest run`, package unsigned, `smoke:t1`, `smoke`, `smoke:t3`, each exit 0.

**`probe:p3782`'s app run**, which nobody had run (its parent `dbafe912` was not on disk; built now as `wt-p3801-p3782parent`). First run: 11 PASS, PAGES UNREADABLE (the parent's SpecStory page moved between two reads), EP FAIL. EP's page was right: the glyph line gone and the open link's row carrying the shell mark, as D13 says; the probe's page reader read text only from an element with no child element, so the label holding the mark read no text. The reader now reads a label whose only child elements are shell marks as a leaf (the mark draws no text; the parent has none). Self-test PASS (13 graders, 90 clauses); the second run **13 of 13 PASS** (80 s, load 2.8 to 6.3). His histories unmoved.
