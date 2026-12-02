# Phase 377 — "the ability to just connect to other macs and watch / use sessions" — Shared Projects, a device has its own limits — SPEC

Written by the spec step on 2026-12-01 in `/private/var/tmp/tortie-wt/wt-p377`, a detached worktree at origin/main
`fa76ffd4` (its code is 0.118.0's; `c97649d9`, where the entry read the tree, differs from it in `docs/BACKLOG.md` alone).
**`git diff fa76ffd4` in the worktree must be exactly Phase 377's delta**, this file included. origin/main may move;
nobody here rebases, pulls or merges; the main session moves the tree at landing. The charter is `docs/BACKLOG.md`
"## Phase 377" (`:45781`), bound as written except where §0.1 says the tree or a measurement wins. Research 147 §9.10
(untracked, READ ONLY, never copied or committed) is the design; the operator's brief for this build (§3.3, §3.4, §5, G1;
READ ONLY, never quoted at length or committed) wins over it where they differ; CLAUDE.md, `docs/BACKLOG.md` and
`docs/method/` win over both. His words of 2026-12-01: "we should build this in two flavors, the ability to just connect
to other macs and watch / use sessions + the more advanced orchestrator mode…", "it should be read and write not watch
and type", "I think this should only work for claude code sessions", "yeah leave those out... re: the other options for
sessions". His standing rulings bind: **no regression against today** (a scenario worse than the parent is a defect: fix
it or drop the part, and name which); Tortie never ends a session on its own; just enough words; no tmux vocabulary in
anything a person reads; nothing released, tagged, version-bumped, archived or uploaded; refusal 1; his session count is
allowed (`build/electron-run.mjs`'s read-only census around a launch that names `tmuxSocket`).

| | |
| --- | --- |
| Subject | `feat(pocket): hold a device to one project and one level` (the entry's) |
| First body line | `Phase 377: a paired device can be held to the Claude Code sessions of one project` (the entry's) |
| Semver | **None visible.** Nothing changes on screen; no CHANGELOG item. It rides the Sessions phase's minor (the entry's) |
| Lane | Build: Spec → Build (SIX builders, disjoint files) → Integrate → Verify (two lenses) → [Fix once → Reverify] → Commit |
| Tier | **3**: it changes who may read and write through the door, every later Shared Projects phase is unsafe without it, and a phone must be answered byte for byte as before. Two independent methods at least, one an attack (§10) |
| The cure | A stored device may carry a SCOPE `{ project, level, agent: 'claude' }`, kept on the Mac in the sealed store under a key an older Tortie never reads (`scopedPhones`), hashed only when present. After the signature holds, main knows the device: the read path is handed the verified id as a fourth argument and answers through `createDeviceRoutes`, which gives a phone today's one `createPocketRoutes(facts)` and a scoped device a composer over facts that list only its sessions; the write path is handed the device's own writes, which name a session outside the scope to the phone's verbs as the id nobody has. Routes per level are ONE declared list each; served routes are asked per device after the signature, in refusal 7, in the write path's last check and in `still`. Nothing writes a scope outside tests |
| Menus | **No row added, renamed or removed.** No surface moves |
| Contract | **Does not move.** No IPC channel, `GMUX_*` name, smoke mode, `gmux.*` key, schema line or notice kind; the scope lives in `src/main/pocket/` alone. `docs/audits/contract-baseline.txt` is byte for byte the parent's (`gate:contract` inside `npm run build`) |
| `HELPER_USER_FLOOR` | **197 → 198** (`build/assert-electron-teardown.mjs:739`): `build/p377/probe-p377.mjs` reaches `build/electron-run.mjs` (obligation 1). The planter app the probe runs is written into its scratch at run time (as `probe:p365` writes its storm app), so no committed Electron main file is added |
| CHANGELOG | **None** (the entry's Semver) |

## 0. The hard rules, stated once (every builder, the integrator, every verifier, the fixer, the reverifier)

- **NO REAL AGENT, NO NETWORK.** No agent runs, not even for a version. A probe hides every probed registry row
  (`build/hidden-agents.mjs`) and reads `agents:list` back; a Claude Code or Codex session is `build/p318/stand-in.mjs`
  under its bare name on a closed PATH (exit 2 unless each resolves there). No Tailscale, DNS or APNs but their
  stand-ins (`build/p330/tailscale-standin.mjs` behind its preflight and sampler, `build/p332/dns-standin.mjs` in the
  probe's own process), as `probe:p313` runs them. The phone is `build/p316/node-phone.mjs` on loopback. His second Mac
  is NOT used by this phase. Only the loopback scratch machine (`build/with-scratch-machine.mjs`, quiet shell, scratch
  far home, none of his keys) may be reached by ssh.
- **THE REPOSITORY IS PUBLIC.** Write "he" and "the second person", no names; no host name of his machines in any file;
  every path in a committed fixture is invented (`/Users/someone/p1`).
- NEVER commit, stage or stash here, in `/private/var/tmp/tortie-wt/wt-p377-parent` or in any checkout of his.
  `/Users/gdc/gmux` READ ONLY. Never touch `wt-p376` or `wt-docs`. The parent is `wt-p377-parent` (`fa76ffd4`, built:
  `/private/var/tmp/tortie-wt/scratch/p377/main/build.log` ends `exit 0`, read by this step); nobody edits or installs
  anything in it. No dependency moves; never `npm install` or `npm ci`. Electron 45.3.4, node 22.23.1 at
  `/Users/gdc/.nvm/versions/node/v22.23.1/bin`.
- Scratch is `/private/var/tmp/tortie-wt/scratch/p377/<role>/`, never `/private/tmp`; a probe's `TMPDIR` points there.
- `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. Never `pkill`, `killall`, a `pgrep`
  pattern or a negative pid; end only pids you started, each read again by `ps -p <pid> -o command=` right before its
  signal, in a `finally`; leftovers at the end 0. Do not stop his Tortie (a bare `Tortie`; read its pid yourself), his
  tmux server, his other Claude sessions or his tools. Never an Apple Event, `osascript` or `open`: his Tortie has the
  bundle id a packaged build has. A quit is pressed through the harness.
- Never open, copy, read or stat-for-content his live Tortie profile, his keychain, credentials, `~/.ssh`, `~/Keys`,
  `~/.claude`, `~/.codex`, any agent's or conversation store, or a crash report under `~/Library/Logs/DiagnosticReports`.
- **His shell history is never written by us.** What does not launch an Electron or need `/bin/ps` runs under
  `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (the four `/bin/ps` native tests cannot pass inside it: name
  them). What needs `/bin/ps`, `lsof` or Electron runs outside with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`,
  `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, and you say so. NEVER Electron, a smoke or a probe under
  `sandbox-exec`. Record only `stat -f '%z %m' ~/.zsh_history ~/.bash_history` before and after. A move across an
  unblocked run: start nothing for 3 minutes, stat again; moved again while nothing of yours ran is his; still moved:
  STOP and report.
- The lock: `zsh /private/var/tmp/tortie-ops/lock.sh try p377-<role>` (prints the slot or exits 1; retry every 60 s in a
  NEW command), released with `zsh /private/var/tmp/tortie-ops/lock.sh release <slot>` in a trap. Every probe or Electron
  run holds one, no longer than the run. `df -h /` before any build or clone; under 8 GB free, wait and report.
- `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main session's. `conformance:resume:capture` and
  `conformance:resume` start real agents and are NOT run. No Simulator. Never import a `build/` script to inspect it
  (read it as text). NEVER signal a probe while its own teardown runs.
- His machine is busy with his own work. Say the load beside every timing. `memory_pressure | grep percentage` under 20
  percent free with swap growing: stop starting things and report.

## 0.1 What the tree and the measurements give (each binds)

1. **Every file:line the entry cites is where it says** at `fa76ffd4` (read by this step): `pairing.ts:191`
   (`PocketPhoneFields`), `door/wire.ts:66` (`DOOR_PINS_MAX = 64`), `pairing.ts:270` (`phones` in
   `PocketExecutionFields`), `server.ts:226` (`deps.write(route, …, verifiedPhone, door)`), `server.ts:235`
   (`deps.answer(route, queryOf(request.target), closing)`), `server.ts:191` (`deps.routeServed(request.route)`),
   `allowed-routes.ts:56` (`allowedRoutesFor`), `route-ledger.ts:65-70` and `:71-78`, `routes.ts:2080-2081` (the agent
   and machine filters), `routes.ts:2258` (`screen`), `reply/gate.ts:27`, `:41`, `agents/registry.ts:622`, `:777`.
   **Two corrections** (`entryCorrections`): (a) `pairing.ts:485-501` is `describePocketDoor`'s phone LINES; the HASH's
   per-phone tuple is `NORMALIZE.phones`, `pairing.ts:306-318` (`NORMALIZE` opens at `:295`). (b) "`keys` and `paste` take any session" is half true:
   `keys` takes any session, a shell and a session on another machine included; `paste` takes any session ON THIS MAC
   and refuses one on another machine `refused machine` (`screen/paste.ts:221`, Phase 348 D22).
2. **How a request reaches each read and write, and what each knows of the device, at the parent.** The door process
   (`door/listener.ts`) admits a TLS connection only when its client key pins to a stored row (`DoorPin { phoneId }`),
   refuses a route outside the door-wide served set before the body, and forwards a typed `DoorRequest` carrying
   `channel` (that row's id). Main (`server.ts`): refusal 1, `deps.routeServed(request.route)` (door-wide, before
   `verify`, so a waiting route spends no nonce), the pair arm, then `deps.verify` (`PocketRequestVerifier`,
   `pairing.ts:1949`) which finds the row by the `x-tortie-phone` header and requires `channel === phone.id`. From there
   main holds `verifiedPhone`. A WRITE is handed it (`deps.write(route, body, verifiedPhone, door)`); `writes.ts` keys
   its ledger and its per-phone claim on it and asks `deps.stillPaired(verifiedPhone)` and `deps.routeServed(verb)` (door
   wide) at its last check and in `still`; the verbs it reaches (`sessions/pocket-writes.ts`'s `end`, `remove`, `rename`;
   `reply/writer.ts`'s `choose`, `say`; `screen/keys.ts`'s `keys`; `screen/paste.ts`'s `paste`; `sessions/pocket-start.ts`'s
   `start`) receive `{ sessionId, … }` and `still` and **know nothing of the device**. A READ is handed nothing of the
   device: `deps.answer(route, query, closing)` → `ipc.ts`'s `answer:` arrow switches on `route.id` over ONE
   `routes = createPocketRoutes(deps.facts)` built in `PocketHost`'s constructor; every member reads `facts.sessions()`
   (the core's whole list) and looks a session up by id there. Refusal 7 asks `stillPaired(verifiedPhone)` and
   `routeServed(route.id)` again with nothing awaited before the return.
3. **How the hash covers phones** (`pairing.ts`). `PocketExecutionFields.phones` holds every stored row;
   `NORMALIZE.phones` (`:306-318`) sorts by id and emits each row as the 7-tuple `[id, label, signingKey, exchangeKey,
   clientKey, pushToken, pushEnvironment]`; `canonicalPocketText` prefixes `sha256-pocket-exec-v3`;
   `describePocketDoor` (`:458`, its phone loop `:485-501`) draws one `Allows the phone "<label>", key <fp>` line per row (and an `Alerts for`
   line per token). `confirmPocketDoor` (`:630`) is the one writer over lines a person read; `narrowPocketDoor` (`:705`)
   writes with no press only for `isPocketSubtraction` (one phone gone, or alerts off). The store reader
   (`readPocketStore`, `:906`) rebuilds the store FIELD BY FIELD and reads phone rows from `parsed.phones` through
   `phoneRowOf` (`:1038`), which copies the seven known fields and DROPS ANY OTHER KEY. `writePocketStore` (`:1134`)
   seals `JSON.stringify(store)`.
4. **What an older Tortie does with a stored phone row carrying a field it does not know** (read, and proved by the
   probe's DG arm at the parent's own build): `phoneRowOf` keeps the row and drops the field, so **a scope written onto a
   row in `phones` would be read by 0.118.0 as a full phone** (wider); the hash it computes over 7-tuples differs from
   the 8-tuple record, so its door reads `changed` and serves nothing until a person allows lines that say "Allows the
   phone …", which is the widening a person would be asked to agree to without being told. An unknown TOP-LEVEL key
   (`scopedPhones`) is never read and is dropped at that build's next store write. D3 follows.
5. **The parent's hash, measured** (`hash-at.mts`, under sb.sh, run at `wt-p377-parent` and at this worktree before any
   change, both exit 0, outputs byte-identical): over the fixture fields of §2.1 (two phones, one with a token) the hash
   is **`ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca`**, with no phone
   `82727952298e2f78ed5d4ee87120a996754d5a666f5cc9dd05894b7892100f2d`, the 599-character canonical text and the nine
   lines printed in §2.1. These are the fixture HEAD must equal (D5, row A1).
6. **The parent's phone answers, measured** (`answers-at.mts`, under sb.sh, run at `wt-p377-parent` and at this worktree
   before any change, both exit 0, outputs byte-identical, sha256
   `5ac53723c598581f223747ef617530d22fb70cae393d17b347a6dc55b569d445`, 8,218 bytes): the SHIPPING `createPocketHandler`,
   `createPocketRoutes`, `createPocketWriteHandler`, `createPocketWrites` and the shipping reply, keys and paste verbs, over
   five fixed sessions and a fixed clock, every answer byte for byte. **The answer an id nobody has gets, per route**:

   | Route | The answer to an id nobody has (parent, byte for byte) |
   | --- | --- |
   | `GET /v1/session`, `/v1/turns`, `/v1/screen`, `/v1/scrollback` | `404`, no body |
   | `GET /v1/sessions`, `/v1/blocked` | not keyed by id: they list (a scoped device's list keeps only its scope, D9) |
   | `POST /v1/end`, `/v1/choose`, `/v1/say`, `/v1/keys`, `/v1/paste`, `/v1/remove` | `200 {"verb":"<v>","write":"<w>","outcome":"refused","reason":"gone","sentence":"Session not found."}` |
   | `POST /v1/rename` | the same with `,"name":null` last |
   | `POST /v1/start` | names no session; never offered to a scoped device (`404`, D7) |

   **A body rule comes BEFORE the session**: `say` with empty text answers `refused` `empty` ("There is no message to
   send.") for an id nobody has; `keys` with an empty text item answers `malformed`. So "the answer an id nobody has gets"
   depends on the body, and only the verb's own code path gives it in the verb's own order (D10). And **an id the
   manifest holds that the list no longer shows answers `LIFECYCLE_SESSION_CHANGED`** in `reply/writer.ts:190`,
   `screen/keys.ts:406`, `screen/paste.ts:200` and `pocket-writes.ts:175`, which a scoped device must never see for a
   session outside its scope (D10).
7. **What `gate:onlyadd` pins that this phase touches** (`build/assert-door-only-adds.mjs`, frozen sets under
   `ios/TortieTests/Fixtures/frozen/`: `launch`, `build-11`, `build-12`, `build-13`). No route, method, body, key, word,
   bound or limit moves, so no frozen set moves. R5 cuts `ipc.ts`'s `answer:` arrow out by the parser (the
   `PropertyAssignment` named `answer` whose arrow holds `switch (route.id)`), makes it callable over a `routes` it hands
   in, drives every frozen read through the SHIPPING `createPocketHandler` with `answer: (route, query, closing) =>
   answer(route, query, closing)`, and requires each request to reach `routes.<id>` once and leave as `200` with that
   answer. So (a) the arrow may name only `routes` and its own parameters (`this` or any other free name throws when
   driven); (b) a REQUIRED dep added to `createPocketHandler` must be handed by the gate's `throughDoor` or every drive
   throws: the harness gains it (§4.5). R7 (a 0.111.x-shaped store keeps the eleven's hash) is untouched: no scope.
8. **What `conformance:pocket` reads that this phase moves** (`build/conformance-pocket.mjs`): Z13 (`deps.answer(` once
   with exactly 3 arguments) → 4; X9 (`PocketWriteDeps` is exactly `now, routeServed, shuttingDown, stillPaired, writes`)
   → `device, now, routeServed, shuttingDown, stillPaired`; Y2 (`still` and the last check ask exactly
   `deps.shuttingDown`, `door.stopping`, `deps.stillPaired`, `deps.routeServed`) → plus `device.serves`; X4 (a claim per
   phone and per session, never beside a short circuit) → the session claim under `seen` alone; NS8 (the start's last
   check) → plus `device.serves`; X5 (PocketWrites implemented once, in `sessions/pocket-writes.ts`) → plus the one
   wrapper `scopedPocketWrites`; X1 only if its reading of the last check moves. AR5 and AR6 keep holding (`routeServed`
   stays where it is; `deviceServes` is new beside it). R2, R4 (the membership pin), the Y and Z rules on the verbs, the
   AR, RN and NS rules on offers and routes do not move: no route, verb, offer composer or ledger row changes. The
   `ablation:p313` arms anchored on lines this phase rewrites (§7.3) are re-anchored to the same intent, and the
   `ablation:p33311` arms anchored on `ipc.ts`'s read arms (`SESSION`, R5b, R5c, R5d, V1 to V8, C6) likewise.
9. **His histories** read `740269 1796140443` and `23166 1790702242` at this step's start (20:28) and at its end; they
   did not move. Load averages 13 to 27 during this step, almost all his; memory 46 to 49 percent free; disk 17 then 44
   GB free.

## 1. The answer first

A paired device row may carry a scope: the folder of one project on this Mac, a level (`read` or `read-write`) and the
agent, always `claude`. A row with no scope is a phone, hashed, drawn, served and answered exactly as today. A scoped row
is stored under its own key, `scopedPhones`, which 0.118.0 never reads, so a downgrade drops the device rather than
widening it; it is hashed by appending the scope to its tuple, so a store with no scoped row hashes to the parent's hash
byte for byte. After the signature holds, the door asks whether the route serves THIS device: a phone gets the door's
served set, a scoped device that set narrowed by its level's one declared list. A read is handed the verified id and goes
through `createDeviceRoutes`: a phone to the one `createPocketRoutes(facts)` it reaches today, a scoped device to the same
composers over facts that list only its scope's sessions and offer only what its level serves, so a session outside is
an id nobody has, after every await too. A write is handed the device's own writes: for a scoped device a wrapper that
names a session outside its scope to the phone's own verbs as `''`, the id nobody has, so every refusal, body rules
first, is the verb's own bytes; its session claim is made only for a session the device sees, so a phone's write in
flight never leaks as `busy`. Nothing in the shipping app writes a scope; tests plant one through the shipping store
writer, the hostile client in memory, and the probe through a scratch app over the scratch profile's mock keychain.

### 1.1 The decisions, each with its reason and where it comes from

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **The scope's shape**: `{ project: string; level: 'read' \| 'read-write'; agent: 'claude' }`. `project` is the project's folder on THIS Mac exactly as `Session.projectPath` records it (absolute, compared by `===`, never folded or normalized: `conformance:samefolder` rule 23's principle). `agent` is the literal `'claude'` (`POCKET_DEVICE_AGENT`, registry id `agents/registry.ts:777`), never configurable | Sessions carry `projectPath` and no project id, so one comparison decides with no second lookup that could race; a project tab closed and reopened gets a new UUID (`manifest/projects-repository.ts:100` `randomUUID()`), so naming the id would end a share silently on a reopen; the path is what a person recognises in the confirm lines | entry item 1; brief §3.3, §3.4; path chosen here (Q1) |
| D2 | **Parsed whole or dropped whole**: `pocketDeviceScopeOf(raw)` answers a scope only for an object with exactly the keys `agent`, `level`, `project`; `agent === 'claude'`; `level` one of the two words; `project` a string of 1 to 4,096 UTF-16 units starting with `/` and holding no NUL. Anything else is null and its row is dropped whole. No query, header or body from the device is ever read into a scope | CLAUDE.md's mechanical rule (an invalid row dropped whole, never partially merged); entry item 2 | entry item 2 |
| D3 | **Where it is stored**: in memory, ONE list (`PocketStore.phones`, each row `PocketPhoneFields` with an optional `scope`), so pins, `verify`, `stillPaired`, Remove and the pairing Allow need no second list. ON DISK, `writePocketStore` writes the rows with no scope under `phones` and the rows with one under a new top-level key `scopedPhones`, the key omitted when there are none, so a phone-only store's sealed plaintext is `JSON.stringify(store)` exactly as the parent writes it. `readPocketStore` merges `phones` then `scopedPhones` | §0.1 item 4: a scope on a `phones` row reads as a full phone in 0.118.0; an unknown top-level key is never read there and is dropped at its next write, so a downgrade loses the device and never widens it | new (§0.1 item 4) |
| D4 | **The row rules**: a row under `phones` that carries a `scope` key is dropped whole (never read as a phone); a row under `scopedPhones` is dropped whole when its scope does not parse (D2), when it carries a push token or environment other than `''`, or when its id or client key repeats one read before it. `droppedPhones` counts `phones` drops alone (its sentence is about Phase 316 rows); a scoped drop logs ONE warning naming the reason WORD (`scope`, `push`, `repeat`) and no value | never wider; the push rule makes D14 hold by construction; a repeated id would make one device two | new |
| D5 | **The hash**: `NORMALIZE.phones` emits the parent's 7-tuple for a row with no scope and that tuple with `[project, level, agent]` appended for a row with one; the algorithm label stays `sha256-pocket-exec-v3`. A store with no scoped row hashes byte for byte as at `fa76ffd4` (§0.1 item 5's `ad177978…` is the fixture). A scoped row moves the hash, so planting or changing one reads `changed` until a person allows lines that say it, and a later phase's invite writes one through exactly that confirmation | entry item 7; a label change would move every stored phone's hash and ask every person again | entry items 7, 8 |
| D6 | **The lines**: a row with no scope draws the parent's two lines exactly. A scoped row draws ONE line, `Allows "<label>", key <fp>, to read the Claude Code sessions in <project>` or `… to read and write to the Claude Code sessions in <project>`, in the same sorted place, and no Alerts line (D4) | "the lines are exactly the hashed facts"; just enough words; his level names | new (words, §5) |
| D7 | **The levels are ONE declared list each**, `POCKET_LEVEL_ROUTES` in `src/main/pocket/device-scope.ts`, frozen literals: `read` = `blocked, session, turns, sessions, screen, scrollback`; `read-write` = those six then `choose, say, keys, paste`. `start`, `end`, `remove`, `rename` and `pair` are in neither. `servedForDevice(doorServed, scope)` answers `doorServed` itself for no scope and `doorServed` filtered by the level's list otherwise | entry item 5, brief §3.3 ("Keep the routes of each level in 1 list"), his "leave those out" | entry item 5 |
| D8 | **Served routes are asked per device** (entry item 6): `server.ts` keeps its door-wide `deps.routeServed(request.route)` before the pair arm and `verify`, and gains a REQUIRED `deps.deviceServes(phoneId, id)` asked (a) right after `verifiedPhone` is set, before the write branch, refusing `route`, and (b) in refusal 7 right after the `routeServed` line. `writes.ts` asks the device's `serves(verb)` in its last check and in `still`, after `deps.routeServed(verb)`. For a phone `deviceServes` is `routeServed` exactly, so no phone answer moves | a level is the device's, and a later lowering (the Sessions phase's narrowing) must be seen at the last check | entry item 6 |
| D9 | **A read learns which device asked** (entry item 3): `deps.answer(route, query, closing, verifiedPhone)`; `ipc.ts`'s `answer:` arrow takes `(route, query, closing, phoneId)` and every arm hands `phoneId` LAST to its route (`routes.blocked(phoneId)`, `routes.session(id, phoneId)`, …), over `routes = createDeviceRoutes({…})`. `createDeviceRoutes` answers through ONE `createPocketRoutes(facts)` made once for a phone (today's object, so a phone's bytes cannot move), through `createPocketRoutes(scopedPocketFacts(facts, scope, served))` made per call for a scoped device, and `null` (404) for an undefined or unknown id: fail closed. `routes.ts` does not change | the gate's R5 drives the arrow with three arguments over a recording `routes`, so the arrow may name only its parameters and `routes` (§0.1 item 7); a fourth PARAMETER is a name it owns. The frozen requests do not change. An explicit argument beats a context slot or `AsyncLocalStorage`, which a later arm could outrun unseen | entry item 3 |
| D10 | **The missing-session answer is the parent's own, per route**. Reads: `scopedPocketFacts` lists only the scope's sessions, so every composer's lookup by id, and its look-up AGAIN after every await (`routes.ts` already does it after `refresh`, the screen hold and the page read), answers 404 for a session outside, as for an id nobody has. Writes: the scoped wrapper hands the phone's own verbs `''` (`POCKET_NO_SESSION`) in place of a session the device does not see; no row and no manifest record has `''` (`writes.ts`'s `isSessionId` refuses it, and ids are `randomUUID()`), so each verb answers through its own unknown-id path in its own order: body rules first, then `gone` `Session not found.`, never `LIFECYCLE_SESSION_CHANGED` | §0.1 item 6: the answer depends on the body, and only the verb's own code gives its order; a wrapper that composed the gone answer itself would differ for `say` with empty text. No verb, core view or capabilities change is needed | entry item 4 |
| D11 | **A write is handed the device's own writes**: `PocketWriteDeps.writes?` is replaced by a REQUIRED `device(phoneId): PocketWriteDevice` (`{ writes; sees(sessionId); serves(id) }`). A phone's is `phoneWriteDevice(writes)` (`sees` and `serves` always true: `routeServed` gates it as today); an unknown id's is `NO_WRITE_DEVICE` (no writes: `404 route` before anything, as a host with no writes answers today); a scoped device's is `{ writes: scopedPocketWrites(writes, sees), sees, serves: (id) => deviceServes(phoneId, id) }`, where `sees(id)` is `facts.sessions()` holding that id inside the scope, read fresh | one way to pick the writes, required so a host that forgot it does not compile | new |
| D12 | **The session claim only for a session the device sees**: `const seen = device.sees(session)` is asked once, right after the parse; step 3 refuses `busy` for `phonesInFlight.has(verifiedPhone) \|\| (seen && sessionsInFlight.has(session))` and claims and releases the session only when `seen`. For a phone `seen` is always true, so nothing moves | without it a phone's write in flight on a session outside the scope answers the scoped device `busy`, which tells it the session exists (a measured leak shape, §7.4 SD9); a write on a session the device does not see never acts (D10), so no claim is needed for it | new |
| D13 | **The offers follow the device's served list** (`scopedPocketFacts`, member by member): `endOffer` only if `end` is served, `replyOffer` only if both `choose` and `say` are, `start` only if `start` is, `removeConfirmOf` only if `remove` is, `pasteAllowed` is `served.includes('paste') && facts.pasteAllowed?.() === true`, `renameOffer` and `renames` only if `rename` is; absent otherwise (the composers' own defaults: `{ state: 'none' }`, no reply, no `start`, no `removeConfirm`, no `paste`, no `rename`, no `renames`). `typable` and `pages` on a screen are left as the session's facts (Q4) | an offer a device cannot use is a lie on the wire; a later change to a level's list moves its offers with it | new |
| D14 | **A scoped device is never a push destination**: D4 drops any scoped row with a token, and `pushDestinations()` skips a row with a scope as its loop's first statement | his session names go to Apple only for a phone he paired | new |
| D15 | **A session leaving the scope while a device holds a read or a write**: reads, by D10's look-up after every await over `scopedPocketFacts`, whose `sessions()` reads `facts.sessions()` fresh on every call (never a snapshot); writes, by the wrapper's `still`, `() => still() && sees(id)`, which every verb that reads before it types asks in its final synchronous check (Phase 318 D5), so nothing is typed; a session that left between the claim and a verb that does not read (`end`, `remove`, `rename`) cannot occur, since no level serves them. No product path changes a live session's `projectPath` or `agent`, so this is held by vitest and the hostile client, and the probe states it does not drive it | entry's "a session whose project or agent changed while the device held a read" | the task |
| D16 | **No shipping path writes a scope** (entry item 8). `writePocketStore` writes whatever store it is handed, and no shipping caller hands it a scoped row: `savePhones`, `identityNow`, `removePhone`, `setPushAlerts` and the pairing Allow keep rows as read, and every phone the pairing makes has none. Tests plant a scoped row through `writePocketStore` under a mocked seal (vitest), in memory (the hostile client), and the probe through a scratch Electron app it writes into its own scratch at run time, run by `build/electron-run.mjs` on the scratch profile with `--use-mock-keychain` (the switch `src/main/index.ts:243-245` (`appendSwitch` at `:244`) appends for every harness launch, so the seal is the same), which moves one row from `phones` to `scopedPhones`. No harness seam, env name or smoke mode is added | a harness seam compiled into the shipping app would be a shipping path that writes one | entry item 8; the task |
| D17 | **The pairing Allow may replace a scoped row**: a scoped device that presents again in a phone window with a NEW client key and the same signing key is replaced by an unscoped phone with the same id (`pairing.ts:1665`), only through his Allow over lines that say "Allows the phone …". The same client key is refused already (`:1583`). Stated, not changed | a person's Allow is the consent; the invite of the Sessions phase owns how a scoped device re-pairs | stated |
| D18 | **No surface moves**: a planted scoped device appears among the phones on Settings then Phone (`status().phones`) and on the confirm face's Phones row (`pocketConfirmFace`), and its own line in Details. Nothing ships that plants one | entry's NOT list ("no screen or Settings row") | stated |
| D19 | **The door process does not change**: its served set stays door-wide; main's per-device answer holds. A scoped device's write body is read to its route's cap before main refuses it, as a phone's is | the door process holds no credential and knows no device's level; adding one would widen `door/wire.ts` for no gain | stated |
| D20 | **The contract does not move**: the scope, the levels and the device routes live in `src/main/pocket/` alone; nothing in `src/shared/` or the renderer names them | brief's "Files: src/main/pocket/ and src/shared/ipc/pocket.ts" read as an upper bound; nothing outside main needs them in this phase | new |

## 2. What the spec step ran, how, and the numbers

### 2.1 The parent's hash (`hash-at.mts`, sb.sh, exit 0 at both trees, outputs byte-identical; load 26)

Script: `/private/var/tmp/tortie-wt/scratch/p377/spec/hash-at.mts`, run as
`zsh /private/var/tmp/tortie-ops/sb.sh <tree> "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json <script> <tree>"`.
Output: `…/scratch/p377/spec/wt-p377-parent-hash.json` (sha256 `ae26a87c…`). The fixture fields: `funnelProgram`
`/Applications/Tailscale.app/Contents/MacOS/Tailscale`, `tailnet` `example.ts.net`, `publicName` `mac.example.ts.net`,
`publicPort` 8443, `bindAtLaunch` true, `routes` the eleven legacy ids sorted, `pushAlerts` true, two phones: `id`
`p377phone<n>` padded with `0` to 32, `label` `Phone <n>`, keys `sign<n>`, `xchg<n>`, `client<n>`, phone 2 with token
`ab`×32 and `development`. Hash `ad177978dc497e48032b185957788339f2cf6be9dab6bbd82633adb83c0ed6ca`; with no phones
`82727952298e2f78ed5d4ee87120a996754d5a666f5cc9dd05894b7892100f2d`; text 599 characters; lines:

```
Answers on the internet at https://mac.example.ts.net:8443, through Tailscale Funnel on example.ts.net
Publishes it with /Applications/Tailscale.app/Contents/MacOS/Tailscale
Starts answering when Tortie starts
Answers these and nothing else: blocked, choose, end, keys, pair, say, screen, scrollback, session, sessions, turns
Lets an allowed phone end a session, answer a numbered question, send a session one message and type into any session as you would at this Mac
Tells your phone through Apple when a session starts waiting on you, never what it asks, and nothing while this Mac sleeps
Allows the phone "Phone 1", key 9d8a 3c1f 23f8 93b1 a61a 3ae7
Allows the phone "Phone 2", key e086 d455 10b1 937a b4f3 8b78
Alerts for "Phone 2" go through Apple (development), device 271a413b
```

### 2.2 The parent's answers (`answers-at.mts`, sb.sh, exit 0 at both trees, outputs byte-identical; load 13 to 20)

Script: `/private/var/tmp/tortie-wt/scratch/p377/spec/answers-at.mts` (its first two runs exited 1: a question-id prefix
must be 16 lowercase hex, and the first `choose`, `keys` and `paste` bodies were malformed for want of a well-formed
question id; both corrected before the recorded run). Output `…/spec/wt-p377-parent-answers.json`, 8,218 bytes, sha256
`5ac53723c598581f223747ef617530d22fb70cae393d17b347a6dc55b569d445`. Its world: sessions `s-claude-p1` (claude,
`/Users/someone/p1`), `s-shell-p1`, `s-codex-p1`, `s-claude-p2` (claude, `/Users/someone/p2`, `needs_input`, blocked at
`NOW - 60000`), `s-claude-far` (claude, p1's path, `machine { id: 'm1', label: 'far' }`); clock `NOW = 1_800_000_000_000`;
seventeen entries: `blocked`; `sessions` with `show=all&group=project&sort=recent` alone, with `agent=codex`, with
`machine=m1`; `session`, `turns`, `screen`, `scrollback` of `no-such-session-0`; and `end`, `choose`, `say` (twice: text
`hello`, and empty), `keys` (twice: `[{"t":"x"}]`, and `[{"t":""}]`), `paste`, `remove`, `rename` of that id. §0.1 item 6
holds their reading.

### 2.3 Commands, in order

| Command | Exit | Note |
| --- | --- | --- |
| `git log --oneline -1`, `git status --short` in the worktree | 0 | `fa76ffd4`, clean before and after this step but for this file |
| `tail` of `scratch/p377/main/build.log` | 0 | the parent's out/ built, `exit 0` |
| `hash-at.mts` at parent, at HEAD | 0, 0 | first attempt without `--tsconfig` failed to resolve `@shared` (exit 1) |
| `answers-at.mts` at parent, at HEAD (three rounds) | 1, 1; 0, 0 (wrong bodies); 0, 0 | §2.2 |
| `stat -f '%z %m'` both histories, start and end | 0 | unmoved |

Nothing launched Electron, tmux, ssh or an agent; nothing needed `/bin/ps`.

## 3. The files, at this head

| File | Who | What |
| --- | --- | --- |
| `src/main/pocket/device-scope.ts` | `scope` (new) | D1, D2, D7, the predicates |
| `src/main/pocket/pairing.ts` | `scope` | D3, D4, D5, D6 |
| `src/main/pocket/device-routes.ts` | `reads` (new) | `scopedPocketFacts`, `createDeviceRoutes` (D9, D10, D13, D15) |
| `src/main/pocket/server.ts` | `reads` | D8 (a), (b); D9's fourth argument |
| `src/main/pocket/ipc.ts` | `reads` | the arrow, `deviceOf`, `deviceRoutes`, `deviceServes`, `writeDevice`, `pushDestinations` (D8, D9, D11, D14) |
| `src/main/pocket/writes.ts` | `writes` | `PocketWriteDevice`, `device`, `seen`, `serves` (D8, D11, D12) |
| `src/main/pocket/device-writes.ts` | `writes` (new) | `scopedPocketWrites`, `POCKET_NO_SESSION` (D10, D15) |
| `build/conformance-pocket.mjs`, `build/ablation-p313.mjs` | `rules` | §7.2, §7.3 |
| `build/p313/hostile-client.mts` (and `.mjs` only if its arm count is spelled there), `build/assert-door-only-adds.mjs`, `build/p33311/ablation.mjs`, `build/p316/vectors.mjs` | `harness` | §4.5, §7.4 |
| `build/p377/probe-p377.mjs`, `build/p377/answers-at.mts`, `build/p377/fixtures/graders.json` | `probe` (new) | §8 |

`routes.ts`, `door/**`, `door-process.ts`, `bind.ts`, `allowed-routes.ts`, `route-ledger.ts`, `facts.ts`, `src/shared/**`,
`src/renderer/**`, `ios/**`, `src/main/capabilities.ts`, `src/main/sessions/**`, `src/main/reply/**` and
`src/main/screen/**` do NOT change. A builder that finds it must edit one stops and names it.

## 4. The design, item by item

### 4.1 The scope (builder `scope`): `src/main/pocket/device-scope.ts`, PURE (no `fs`, no `electron`, no clock)

```ts
import type { PocketRouteId } from '@shared/ipc/pocket';
import type { Session } from '@shared/types';
import { LOCAL_MACHINE_ID } from '@shared/workspace-target';

/** The one agent a scoped device reaches (D1): Claude Code's registry id. Never configurable. */
export const POCKET_DEVICE_AGENT = 'claude' as const;
export type PocketDeviceLevel = 'read' | 'read-write';
export interface PocketDeviceScope {
  readonly project: string;            // the folder on THIS Mac, as Session.projectPath records it
  readonly level: PocketDeviceLevel;
  readonly agent: typeof POCKET_DEVICE_AGENT;
}
/** The longest project path a scope holds (D2). */
export const POCKET_SCOPE_PROJECT_MAX = 4096;
/** D7: ONE declared list per level. Frozen literals, in the route ledger's order. */
export const POCKET_LEVEL_ROUTES: Readonly<Record<PocketDeviceLevel, readonly PocketRouteId[]>>;
/** D2: the scope, whole, or null. */
export function pocketDeviceScopeOf(raw: unknown): PocketDeviceScope | null;
/** D7: the door's served set for a phone (no scope), narrowed by the level's list otherwise. Never wider than doorServed. */
export function servedForDevice(doorServed: readonly PocketRouteId[], scope: PocketDeviceScope | undefined): readonly PocketRouteId[];
/** D1: a listed session inside the scope: on this Mac (no `machine`, no `machineGone`), agent and project equal by `===`. */
export function sessionInScope(session: Session, scope: PocketDeviceScope): boolean;
/** A project row inside the scope: path `===` and machine absent or LOCAL_MACHINE_ID (blocked's project names, D9). */
export function projectInScope(project: { path: string; machineId?: string }, scope: PocketDeviceScope): boolean;
```

`servedForDevice` returns the SAME array it is handed for `undefined` (a phone), so a test can hold identity, and a fresh
frozen array filtered in `doorServed`'s order otherwise.

**`pairing.ts`** (D3 to D6), every change marked `PHASE 377`:

- `PocketPhoneFields` gains `readonly scope?: PocketDeviceScope` (doc: D1, D3, D16; absent is a phone).
- `phoneRowOf` drops a row whose object has OWN key `scope` (D4), before anything else is read of it, and still builds
  its row with no `scope` property at all (so `JSON.stringify` and the tuple are the parent's).
- A new `scopedPhoneRowOf(row)`: `phoneRowOf`'s seven-field checks on the row WITHOUT its `scope` key, then
  `pocketDeviceScopeOf(row.scope)`, then the push rule (`pushToken` and `pushEnvironment` absent or both `''`), and
  answers the row with `scope` set, or null. `readPocketStore` reads `parsed.scopedPhones` (an array, else nothing)
  through it after `phones`, dropping a row whose `id` or `clientKey` repeats any row read before it; the store's
  `phones` is the merged list, phones first; `droppedPhones` stays `rows.length - phones.length` over `parsed.phones`
  alone; one `pocketLog.warn('a held device row was dropped: <word>')` per dropped scoped row, `<word>` one of `scope`,
  `push`, `repeat`.
- `writePocketStore(store)` seals `JSON.stringify(onDisk)` where `onDisk` is `store` with `phones` replaced by its rows
  with no scope and, ONLY when there is at least one scoped row, `scopedPhones` (the scoped rows) as the key straight
  after `phones`. With none, `onDisk` is `store` itself, so the plaintext is the parent's (row A6).
- `NORMALIZE.phones` (D5): `p.scope === undefined ? [7 fields] : [7 fields, [p.scope.project, p.scope.level, p.scope.agent]]`.
  `POCKET_EXECUTION_HASH_ALGORITHM` unchanged.
- `describePocketDoor` (D6): in its sorted phone loop, a row with a scope pushes `scopedDeviceLine(phone)` (§5) and
  `continue`s, so it draws no Alerts line; a row with none is the parent's two lines, untouched.
- `isPocketSubtraction`, `narrowPocketDoor`, `confirmPocketDoor`, the verifier and the pairing window are unchanged: a
  scoped row's removal is one row gone and reads as a subtraction by the canonical text (row A11).

### 4.2 Reads (builder `reads`)

**`src/main/pocket/device-routes.ts`** (new; imports `./routes`, `./device-scope`, types only from `@shared`):

```ts
export interface PocketReader { readonly scope: PocketDeviceScope | undefined }
export interface DeviceRoutesDeps {
  readonly facts: PocketFacts;
  /** The stored row this verified id names, read fresh; null when removed, unknown or unreadable. */
  device(phoneId: string): PocketReader | null;
  /** That row's served routes now: servedForDevice(door's served set, its scope). */
  served(phoneId: string): readonly PocketRouteId[];
}
/** D13, D15: PocketFacts for one scope, member by member (never a spread). */
export function scopedPocketFacts(facts: PocketFacts, scope: PocketDeviceScope, served: readonly PocketRouteId[]): PocketFacts;
export function createDeviceRoutes(deps: DeviceRoutesDeps): {
  blocked(phoneId?: string): PocketBlockedAnswer | null;
  session(sessionId: string, phoneId?: string): Promise<PocketSessionAnswer | null>;
  turns(sessionId: string, query: { limit?: string | null; from?: string | null; to?: string | null }, phoneId?: string): Promise<PocketTurnsAnswer | null>;
  sessions(query: URLSearchParams, phoneId?: string): PocketSessionsAnswer | null;
  screen(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScreenAnswer | null>;
  scrollback(query: URLSearchParams, closing: () => boolean, phoneId?: string): Promise<PocketScrollbackAnswer | null>;
};
```

`scopedPocketFacts` lists EVERY member of `PocketFacts` by name in one object literal (a `satisfies`-checked mapped
type over `keyof PocketFacts`, so a member added to `PocketFacts` later without a decision here is a compile error, the
way `NORMALIZE` is): `sessions: () => facts.sessions().filter((s) => sessionInScope(s, scope))` (fresh on every call,
D15); `projects: () => facts.projects().filter((p) => projectInScope(p, scope))`; the offers of D13 each behind
`served.includes(<its route>)`, absent otherwise (an optional member set to `undefined` is the composer's own default);
every other member passed through as `facts.<member>` bound to `facts`. `createDeviceRoutes` makes the phone's
`createPocketRoutes(deps.facts)` ONCE, in its own body, and for each member reads `deps.device(phoneId)` synchronously at
entry: `phoneId === undefined` or `null` device → `null` (404; fail closed); `scope === undefined` → the phone object's
member with exactly the arguments today's arm hands it; a scope → the member of
`createPocketRoutes(scopedPocketFacts(deps.facts, scope, deps.served(phoneId)))`, made per call.

**`server.ts`** (D8, D9): `PocketHandlerDeps` gains

```ts
  /**
   * PHASE 377 (build/p377/SPEC.md D8): does this route serve THIS device: the door's served set for a phone, narrowed
   * by its level for a scoped device, false for an id no longer stored? REQUIRED.
   */
  deviceServes(phoneId: string, id: PocketRouteId): boolean;
```

and `answer`'s type gains a fourth parameter `phoneId: string` (doc: the verified id, D9). In the handler, exactly:
after `const verifiedPhone = verdict.phoneId;` the next statement is
`if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');`; the read is
`const body = await deps.answer(route, queryOf(request.target), closing, verifiedPhone);`; refusal 7 is the parent's
lines with `if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');` inserted straight after
`if (!deps.routeServed(route.id)) return refuse('route');`. The header gains a `## A device's own limits (Phase 377)`
paragraph. Nothing else moves.

**`ipc.ts`** (`PocketHost`):

- `const routes = createDeviceRoutes({ facts: deps.facts, device: (phoneId) => this.deviceOf(phoneId), served: (phoneId) => this.deviceRoutes(phoneId) });`
  in place of `createPocketRoutes(deps.facts)`.
- The `answer:` arrow becomes `async (route: PocketRoute, query, closing, phoneId) => { … }`, its switch and arms
  textually the parent's but for `phoneId` added as the LAST argument of each `routes.<id>(` call (`blocked(phoneId)`,
  `session(id, phoneId)`, `turns(id, { … }, phoneId)`, `sessions(query, phoneId)`, `screen(query, closing, phoneId)`,
  `scrollback(query, closing, phoneId)`); it names nothing but its parameters and `routes` (R5).
- Private methods, each reading the store fresh through `readStore()`: `deviceOf(phoneId): PocketPhoneFields | null`;
  `deviceRoutes(phoneId): readonly PocketRouteId[]` (`[]` for no row, else `servedForDevice(this.servedRoutes(), row.scope)`);
  `deviceServes(phoneId, id): boolean` (`this.deviceRoutes(phoneId).includes(id)`); `writeDevice(phoneId): PocketWriteDevice`
  (D11 exactly: `NO_WRITE_DEVICE`, `phoneWriteDevice(this.deps.writes)`, or the scoped device over
  `scopedPocketWrites(this.deps.writes, sees)` with `writes: undefined` when `this.deps.writes` is).
  `routeServed` and `servedRoutes` are untouched (AR6).
- `createPocketHandler({ …, deviceServes: (phoneId, id) => this.deviceServes(phoneId, id), … })`;
  `createPocketWriteHandler({ …, device: (phoneId) => this.writeDevice(phoneId), … })` in place of `writes`.
- `pushDestinations()`: `if (phone.scope !== undefined) continue;` as its loop's first statement (D14).

### 4.3 Writes (builder `writes`)

**`writes.ts`**:

```ts
/** PHASE 377 (D11): the writes one verified device reaches, what it sees, and what its level serves. */
export interface PocketWriteDevice {
  readonly writes: PocketWrites | undefined;
  sees(sessionId: string): boolean;
  serves(id: PocketWriteRouteId): boolean;
}
/** A phone's: today's writes, every session seen, every served route served (routeServed gates it). */
export function phoneWriteDevice(writes: PocketWrites | undefined): PocketWriteDevice;
/** An id no longer stored: no writes, so every write is `404 route` before anything is read. */
export const NO_WRITE_DEVICE: PocketWriteDevice;
```

`PocketWriteDeps` loses `writes?` and gains REQUIRED `device(phoneId: string): PocketWriteDevice` (doc: D11). In the
handler: `const device = deps.device(verifiedPhone); const writes = device.writes;` are its first two statements, then
the parent's `if (writes === undefined || route.reads || !isWriteRoute(route.id)) return { status: 404, body: null };`.
After `const session = parsed.session;` comes `const seen = device.sees(session);`. Step 3's lines become exactly
`if (phonesInFlight.has(verifiedPhone) || (seen && sessionsInFlight.has(session))) {`, `if (seen) sessionsInFlight.add(session);`
and, in the `finally`, `if (seen) sessionsInFlight.delete(session);`. `still` becomes
`(): boolean => !deps.shuttingDown() && !door.stopping() && deps.stillPaired(verifiedPhone) && deps.routeServed(verb) && device.serves(verb)`
and the last check `if (deps.shuttingDown() || door.stopping() || !deps.stillPaired(verifiedPhone) || !deps.routeServed(verb) || !device.serves(verb)) return { status: 404, body: null };`.
`writeStart` takes the `device` instead of `writes` and asks `device.serves('start')` the same way in both places. The
header's §"The order" gains one sentence per change. Nothing else moves: the ledger, its key, the per-phone claim, the
answers and the log line are the parent's.

**`src/main/pocket/device-writes.ts`** (new; imports `./routes` types, `./writes` nothing, `@shared/start-copy`):

```ts
/** The id no session has (D10): writes.ts's isSessionId refuses it, so no phone can ask for it, and no row carries it. */
export const POCKET_NO_SESSION = '';
/**
 * D10, D15: a scoped device's writes. Every member hands the phone's own verb the session when `sees` holds and
 * POCKET_NO_SESSION otherwise, so the verb answers an id nobody has in its own order; `still` is wrapped as
 * `() => still() && sees(id)`; `start` answers `{ outcome: 'failed', sentence: START_FAILED }` and reaches nothing.
 */
export function scopedPocketWrites(writes: PocketWrites, sees: (sessionId: string) => boolean): PocketWrites;
```

Each member copies the input field by field with `sessionId` replaced (never a spread of an unknown object). `sees` is
asked ONCE per call, at entry, and again only inside the wrapped `still`.

### 4.4 What the integrator reconciles

The seams of §9.2 are the only shared names. `reads` needs `device-scope.ts` (from `scope`) and `writes.ts`'s three
exports and `device-writes.ts` (from `writes`); each builds against §9.2's text and waits for the file rather than
writing it. The integrator runs §11.

### 4.5 The harnesses (builder `harness`): deps only, and the attack

- `build/assert-door-only-adds.mjs`: `throughDoor`'s base deps gain `deviceServes: (_phone, id) => launch.served.includes(id)`;
  any `createPocketWriteHandler(` it makes gains `device: () => phoneWriteDevice(<its writes>)` (imported from the
  shipping `writes.ts`) in place of `writes`. No clause, frozen set, floor or message moves.
- `build/p316/vectors.mjs`: the same two changes at `:1180` and `:1524` (and `:1559`'s factory if it builds one), so
  `conformance:ios`'s `vectors.mjs --check` stays green inside `npm run build`.
- `build/p33311/ablation.mjs`: `SESSION`, R5b, R5c, R5d, V1 to V8 and C6 re-anchored to the arms' new text (`, phoneId`
  added), each `to` keeping its intent, each still red (or, for the controls, green) on the clause it owns.
- `build/p313/hostile-client.mts`: both `createPocketHandler(` sites hand `deviceServes` (the verifier's phones and the
  shipping `servedForDevice`), the write path `device` (the shipping `phoneWriteDevice` over its recording fake for a
  phone, and the shipping `scopedPocketWrites` over the same fake for a scoped device), its `answer` takes and passes
  the fourth argument to the shipping `createDeviceRoutes`; then §7.4's arms.

## 5. Words

Two lines, hashed facts, drawn only in the confirm sheet's Details (no surface draws them in this phase; D18):

- `Allows "<label>", key <fp>, to read the Claude Code sessions in <project>`
- `Allows "<label>", key <fp>, to read and write to the Claude Code sessions in <project>`

`<fp>` is `pairFingerprint(signingKey, exchangeKey, clientKey)`, `<project>` the scope's path as stored. No other word
is added anywhere; no word a person reads today moves (rows A1, A3).

## 6. What moves on purpose

- **The hash of a store holding a scoped row** (D5). The hash of every store that holds none: no.
- **`server.ts`**: one statement after `verifiedPhone`, one in refusal 7, a fourth argument to `deps.answer`.
- **`writes.ts`**: `writes?` → `device`; `seen`; `device.serves` in the last check and `still`.
- **`ipc.ts`**: the arrow's fourth parameter and arms, `createDeviceRoutes`, four private methods, two deps, one line in
  `pushDestinations`.
- **Rules**: Z13, X9, Y2, X4, NS8, X5 (and X1 only if its reading moves), each re-worded to the new shape with this
  phase named; the `ablation:p313` and `ablation:p33311` arms of §0.1 item 8 re-anchored. Every move named in the
  commit body.
- **Nothing on the wire for a phone**, no frozen set, no contract line, no route, no ledger row, no clause.

## 7. The gates

### 7.1 Rows (vitest). Every title BEGINS with its row id (`A1: …`); each is red under its own ablation in `ablation:p313`'s new arms (§7.3) or in the builder's own proof, named in its report

**`src/main/pocket/__tests__/p377-scope-store.test.ts`** (builder `scope`; electron mocked as `p33312-allowed-routes.test.ts` does):

| Row | Holds | Red without it |
| --- | --- | --- |
| A1 | `pocketExecutionHash`, `canonicalPocketText` and `describePocketDoor(...).lines` of `build/p377/fixtures/parent-hash.json`'s fields equal its recorded hash `ad177978…`, text and nine lines; with no phones `82727952…` | the normalizer appending a scope element to every row (`null` for none) |
| A2 | A scoped twin of phone 1 hashes differently from the phone, and from each twin with the level, the project (`/Users/someone/p1` vs `/Users/someone/p1/`, vs `/users/someone/p1`) or the order of fields changed; two stores equal but for row order hash equal | the normalizer leaving the scope out |
| A3 | The scoped lines of §5 exactly, for both levels, in the sorted place, with no Alerts line | a scoped row drawn with the phone line |
| A4 | `pocketDeviceScopeOf` refuses: not an object, an array, a missing key, an extra key, agent `codex`, `Claude`, `'claude '`, level `write`, `read_write`, `''`, a relative path, an empty path, a NUL, 4,097 units; accepts both levels at 1 and 4,096 units | the agent check dropped |
| A5 | `writePocketStore` of phone A and scoped B (seal mocked, plaintext captured) writes A under `phones` and B only under `scopedPhones`; `readPocketStore` reads both back with B's scope; a second fresh read (the relaunch) equal | the writer putting B under `phones` |
| A6 | A phone-only store's plaintext is byte for byte `JSON.stringify(store)` and holds no `scopedPhones` | the writer always writing `scopedPhones: []` |
| A7 | Dropped whole: a `phones` row with a `scope` key (and `droppedPhones` counts it), a scoped row with a bad scope, with a token, with an id or a client key repeated from `phones`; the warning words, and no value in any log call | `phoneRowOf` keeping a row that carries `scope` |
| A8 | `POCKET_LEVEL_ROUTES` is exactly D7's two frozen lists; every signed read of `POCKET_ROUTES` is in `read` and no write but the four is in `read-write`, so a route added to the table turns this red until a person decides its level | `end` added to `read-write` |
| A9 | `servedForDevice`: the same array for no scope; `read` and `read-write` filtered in the door's order; a door that does not serve `paste` (the eleven) gives `read-write` no `paste` | the filter returning the level's list rather than the intersection |
| A10 | `sessionInScope` table: claude p1 local in; shell, codex, claude p2, claude p1 with `machine`, with `machineGone`, with `p1/` and with a case variant out; `projectInScope` with `machineId` absent, `local`, `m1` | the `machine` test dropped |
| A11 | Removing a scoped row from a confirmed door is a subtraction (`isPocketSubtraction` true, `narrowPocketDoor` writes); changing its level is not | — (holds an existing rule over the new row) |

**`src/main/pocket/__tests__/p377-device-reads.test.ts`** and **`p377-host.test.ts`** (builder `reads`):

| Row | Holds | Red without it |
| --- | --- | --- |
| B1 | The in-process door of `answers-at.mts` composed at HEAD (shipping `createPocketHandler`, `createDeviceRoutes`, `createPocketWriteHandler` with `phoneWriteDevice`, the shipping verbs) answers a PHONE every entry of `build/p377/fixtures/parent-answers.json` byte for byte | the phone's set made through `scopedPocketFacts` with a claude-only scope |
| B2 | A `read` device's `sessions`, with the default query, with `agent=codex`, `agent=shell`, `machine=m1`, `machine=local`, `show=ended`: rows only `s-claude-p1`; `total`, `groups`, `agents`, `machines` from the scope alone; no `start`, no `renames`, every row's `end` `{"state":"none"}` and no `rename` | `scopedPocketFacts.sessions` unfiltered |
| B3 | Out of scope by id (`s-shell-p1`, `s-codex-p1`, `s-claude-p2`, `s-claude-far`, a `machineGone` claude in p1): `session`, `turns`, `screen`, `scrollback` each `404` no body, identical to the fixture's unknown-id answer | `createDeviceRoutes` answering a scoped device through the phone's set |
| B4 | `blocked` for a `read` device: `rows` and `others` within the scope only (`s-claude-p2` waiting is never in it) | `projects` and `sessions` passed through |
| B5 | A session whose `projectPath` (then, in a second case, `agent`) moves while its screen is held: the answer is `404`; the same for a page | `scopedPocketFacts` snapshotting the list when it is built |
| B6 | Offers: `read` device's session detail `reply` is the no-reply offer, `endConfirm` null, no `removeConfirm`, screen `paste` absent with a door that serves `paste`; `read-write`'s reply offered and `paste` present | `pasteAllowed` passed through |
| B7 | `server.ts`: a `read` device's `POST /v1/keys` is `404` with the write path never called; `GET /v1/screen` served; refusal 7 refuses when the device's level is lowered during the composition | the statement after `verifiedPhone` removed |
| B8 | `createDeviceRoutes` with an undefined or unknown id answers `null` for all six | undefined read as a phone |
| B9 | `PocketHost` (the p33312 harness, store planted with `writePocketStore`): the verifier admits A and B; `deviceServes` per level; `status().lines` hold B's line; `pushDestinations()` never names B (a row planted with a token is dropped by D4, and the loop's own skip holds for a row built in memory); a new host over the same folder (the relaunch) keeps B's scope and reads `confirmed` after one confirm | `deviceServes` answering the door's set for a scoped device |

**`src/main/pocket/__tests__/p377-device-writes.test.ts`** (builder `writes`):

| Row | Holds | Red without it |
| --- | --- | --- |
| C1 | A `read` device: each of the 8 writes `404`, the recording writes never called | `keys` in the `read` list |
| C2 | A `read-write` device: `choose`, `say`, `keys`, `paste` on `s-claude-p1` reach the SCOPED set once with the real id (the phone's recording set never); `end`, `start`, `remove`, `rename` `404` | `writeDevice` handing a scoped device the phone's writes |
| C3 | A `read-write` device, the shipping verbs over a fake core (the `answers-at.mts` world): `choose`, `say` (`hello` and `''`), `keys` (`x` and `''`), `paste` on `s-shell-p1`, `s-codex-p1`, `s-claude-p2`, `s-claude-far`, and on a claude in p1 the manifest holds but the list does not, each answered byte for byte as the fixture's unknown-id answer for the same body (the write id substituted), never `LIFECYCLE_SESSION_CHANGED` | the wrapper handing the verb the real id |
| C4 | A phone's write on `s-claude-p2` held in flight; a `read-write` device's `keys` on `s-claude-p2` answers the unknown-id bytes, not `busy`; the phone's own claim still refuses a second phone write `busy`; a scoped write on its own session while the phone holds it is `busy` | the claim made regardless of `seen` |
| C5 | `device.serves` asked in the last check and in `still`: the level lowered between claim and act is `404`; lowered while the verb reads is `refused` `stopped`, nothing typed (recording verb asks `still` last) | `device.serves` dropped from `still` |
| C6 | `scopedPocketWrites`: `start` reaches nothing; each member passes `''` for an unseen id and asks `sees` once at entry; the wrapped `still` false once `sees` turns false | `still` passed through unwrapped |

The existing tests the factories' signatures move (`server.test.ts`, `p33312-served.test.ts` for `reads`; `writes.test.ts`,
`p346-start-write.test.ts`, `p348-paste-write.test.ts`, `p348-remove-write.test.ts`, `p349-rename-write.test.ts`,
`p350-pages-wire.test.ts` for `writes`) change only by handing `deviceServes` (the same as their `routeServed`) and
`device: () => phoneWriteDevice(<their writes>)`; no expectation moves (named in each report).

### 7.2 `conformance:pocket`: new rules DS1 to DS9, and the moved rules (builder `rules`)

Each reads the code with the TypeScript parser, comments blanked, and each is asked again over an in-memory copy with
its rule broken (the file's own self-test), red on its own id beside an unedited control.

| Rule | Holds |
| --- | --- |
| DS1 | `POCKET_LEVEL_ROUTES` declared once, in `device-scope.ts`, an `Object.freeze` of two keys `read` and `read-write`, each an `Object.freeze`d array literal of string literals equal to D7's lists; no other file under `src/` declares a level list or names `'read-write'` but `device-scope.ts` and its tests; `servedForDevice` returns its first parameter when the scope is undefined and otherwise filters it by `POCKET_LEVEL_ROUTES[scope.level]` and nothing else |
| DS2 | `pocketDeviceScopeOf` compares `agent` to `POCKET_DEVICE_AGENT` with `===`, which is the literal `'claude'`; `sessionInScope` reads exactly `machine`, `machineGone`, `agent`, `projectPath` by `===`/`undefined` and calls no `normalize`, `toLowerCase`, `realpath` or `resolve` |
| DS3 | The store: `phoneRowOf` refuses an own `scope` key first; `scopedPhones` is named under `src/` only in `pairing.ts`'s reader and writer; the reader reads it only through `scopedPhoneRowOf`; the writer writes scoped rows only under it and the key only when non-empty; outside `__tests__`, no object literal under `src/` holds a property named `scope` that reaches a `PocketPhoneFields` but `scopedPhoneRowOf`'s (D16) |
| DS4 | The hash: `NORMALIZE.phones` appends the scope only under `scope === undefined ?` (or its negation) and appends exactly `[project, level, agent]`; `POCKET_EXECUTION_HASH_ALGORITHM` is `'sha256-pocket-exec-v3'`; `describePocketDoor` draws a scoped row through the one line composer and `continue`s, and draws an unscoped row with the parent's statements; DRIVEN: the fixture fields hash to `ad177978…` |
| DS5 | `server.ts`: `deps.deviceServes(` asked exactly twice, once as the statement after `const verifiedPhone`, refusing `'route'`, and once in refusal 7 as the statement after `routeServed`'s, with nothing awaited between it and the return; `PocketHandlerDeps.deviceServes` is required; `deps.answer(` handed `verifiedPhone` as its fourth argument |
| DS6 | `ipc.ts`: the `answer:` arrow has four parameters and every `routes.<id>(` call in its switch hands the fourth LAST; `routes` is declared once, as `createDeviceRoutes(`; `createDeviceRoutes` calls `createPocketRoutes(` exactly twice, once at its body's top level over `deps.facts` and once over `scopedPocketFacts(`, and every returned member answers `null` before either when its device is undefined or null; `deviceServes`, `deviceRoutes`, `deviceOf`, `writeDevice` declared once each; `deviceRoutes` reads `this.servedRoutes()` through `servedForDevice(`; both factories are handed `deviceServes` and `device` delegating to them |
| DS7 | `scopedPocketFacts`: an object literal whose property names equal `PocketFacts`'s member names exactly; `sessions` and `projects` filter through `sessionInScope(` and `projectInScope(` over a fresh `facts.sessions()`/`facts.projects()` call inside the arrow; `endOffer`, `replyOffer`, `start`, `removeConfirmOf`, `pasteAllowed`, `renameOffer`, `renames` each behind `served.includes(` naming its own route(s); no other member altered |
| DS8 | `writes.ts`: `PocketWriteDeps` has no `writes`; the handler's first statement is `const device = deps.device(verifiedPhone)`; `const seen = device.sees(session)` once, before step 3; the session claim's `has`, `add` and `delete` each under `seen`; `device.serves(` in `still` and the last check of both branches, after `deps.routeServed(`; `device-writes.ts`'s `scopedPocketWrites` replaces the id only with `POCKET_NO_SESSION`, which is `''`, wraps every `still` it hands as `still() && sees(`, and its `start` names no `writes.start` |
| DS9 | No push to a scoped device: `pushDestinations`' loop's first statement is `if (phone.scope !== undefined) continue;`; and nothing under `src/` names `device-scope`, `device-routes` or `device-writes` outside `src/main/pocket/` |

**Moved, each named**: Z13 (four arguments, the fourth `verifiedPhone`), X9 (`device, now, routeServed, shuttingDown,
stillPaired`), Y2 (five asks, `device.serves` the fifth, in both), X4 (the session claim under `seen` alone, the one
short circuit allowed), NS8 (`device.serves('start')` after `routeServed('start')`), X5 (`scopedPocketWrites` the one
wrapper, which implements no verb), X1 only if its parse of the last check breaks. The rule table's text for each says
`since Phase 377`.

### 7.3 `ablation:p313` (builder `rules`)

At least one arm per DS rule, each red on the rule that owns it alone (DS1a `end` added to `read-write`; DS1b
`servedForDevice` returning the level's list; DS2a `agent` compared with `startsWith`; DS2b `toLowerCase` on the
project; DS3a `phoneRowOf` keeping a scoped row; DS3b `scopedPhones: []` always; DS3c a `scope:` written in `savePhones`;
DS4a the scope element always appended; DS4b the algorithm label `v4`; DS5a the post-verify `deviceServes` removed;
DS5b refusal 7's removed; DS5c `deps.answer` handed three arguments; DS6a one arm not handing `phoneId`; DS6b an
undefined device answered through the phone's set; DS7a `sessions` unfiltered; DS7b `pasteAllowed` passed through;
DS8a the claim regardless of `seen`; DS8b `device.serves` dropped from `still`; DS8c the real id handed through;
DS9 the push skip removed), and the vitest rows of §7.1 each also red in the clone where its arm is the same edit.
Re-anchored: every arm whose `from` sits on a line §4.2 or §4.3 rewrites (at least `:2391`, `:2982`, `:3993`, `:6096`,
`:6107`, `:6863`, `:7877`, `:8739` at the parent), same intent, still red on the rule that owned it. Controls green.
The arm count before and after is in the report.

### 7.4 `conformance:pocket:hostile`: the scoped arms (builder `harness`)

A scoped device is a SECOND paired client in the same in-process door, planted in the verifier's in-memory phones with a
scope (D16), each arm asserted on its reason or bytes AND on the recording fake's count of acts:

| Arm | Drive | Must read |
| --- | --- | --- |
| SD1 | `read`: `/v1/sessions` with every Show, Group and Sort word and `agent`/`machine` each other id | only its scope's rows; the phone over the same door sees all |
| SD2 | `read`: `session`, `turns`, `screen`, `scrollback` of a shell in its project, a codex there, a claude in another project, a far claude, and an id nobody has | five identical `404`s |
| SD3 | `read`: each of the 8 writes, well-formed | `404 route`, zero acts |
| SD4 | `read-write`: `choose`, `say`, `keys`, `paste` in scope | one act each, on the real id, through the scoped set |
| SD5 | `read-write`: the same four outside | the fake handed `''`, never the real id; zero acts on any real id |
| SD6 | `read-write`: `end`, `start`, `remove`, `rename` in and out of scope | `404 route`, zero acts |
| SD7 | A query widened every way the parser takes (`agent=claude&machine=…`, an unknown name, `show=all`) | nothing added; refusals as for a phone |
| SD8 | The scoped device signs as the phone over its own connection, and the phone as the scoped device | `channel`, as today |
| SD9 | The phone holds a write on a far session; the scoped device writes it | not `busy` |
| SD10 | The scoped row removed while its held screen read waits | `unpaired` |
| SD11 | The level lowered (`read-write` → `read`) while a `keys` write reads | `refused stopped`, zero keystrokes |
| SD12 | A session's project moved while a scoped screen poll is held | `404` |

### 7.5 Path-triggered, run by the integrator

The files trigger `conformance:pocket` and `conformance:pocket:hostile` (`src/main/pocket/**`), `gate:onlyadd`
(`src/main/pocket/**`; inside `npm run build`), `conformance:ios` (`build/p316/vectors.mjs`; inside `npm run build`),
`gate:electron` (a new script reaching the helper; inside the build), `gate:checks` (new `*.test.ts`; inside the build),
`gate:contract` (inside the build; must read unchanged), `ablation:p313` and `ablation:p33311` (their files move). No
other row of CLAUDE.md's table is triggered: `sessions/`, `reply/`, `screen/`, `capabilities.ts`, `routes.ts`, the
door process and `src/shared/` do not change.

## 8. The app run: `probe:p377` (builder `probe`)

`build/p377/probe-p377.mjs`, beside the parent (`P377_PARENT_CHECKOUT`, a built `fa76ffd4`; the main session's
`wt-p377-parent`; exit 2 without it). `package.json`: `"probe:p377": "node build/p377/probe-p377.mjs --preflight && node
build/harness-socket.mjs --fresh gmux-p377 'node build/p377/probe-p377.mjs'"`. Every Electron through
`build/electron-run.mjs` ONE AT A TIME on ONE scratch profile, a scratch HOME and ZDOTDIR with `HISTFILE=/dev/null`,
`SHELL=/bin/sh` and the socket `gmux-p377…` named as `tmuxSocket` (the census around each launch), inside
`build/with-scratch-machine.mjs`'s loopback machine (quiet shell, scratch far home); the door published through the
Tailscale stand-in behind its preflight and sampler, the DNS stand-in in the probe's own process; `claude` and `codex`
`build/p318/stand-in.mjs` under their bare names (exit 2 unless both resolve there), every other probed row hidden
(`build/hidden-agents.mjs`) and `agents:list` read back; no vendor process, no token. Sessions: in folder P1
(`<scratch>/p377-one`) a claude, a shell and a codex; in P2 (`<scratch>/p377-two`) a claude; on the loopback machine a
session in P1's path (a claude stand-in when it resolves on the far PATH, else a shell, the report saying which, the far
claude case then held by B3, C3 and SD2 alone). Two node phones, A and B.

| Arm | What it does | Graded on |
| --- | --- | --- |
| PA | The parent: turn the door on, Allow, pair A and B, read A's `sessions` (four queries), `session`/`screen` of the P1 shell, one `keys` write into it (`# p377` with no Enter), and every route of §0.1 item 6 for an id nobody has; quit | recorded |
| H1 | HEAD on the same profile: the door publishes with no press and reads `confirmed`; A's same reads and writes | each answer equal to PA's, JSON key order and value, but the named clock fields (`at`, `ageText`, `blockedSince`, `lastMessageText`, `turn`, `revision`), each named in the grader; the unknown-id answers byte for byte; the shell's screen text equal to the probe's own `capture-pane -p`; `# p377` in that pane |
| PL | Quit; the planter (a scratch app the probe writes, `--use-mock-keychain`, the profile's `userData`) opens `pocket.json`, refuses (exit 2) unless the seal opens, moves B's row to `scopedPhones` with `{ project: P1, level: 'read', agent: 'claude' }`, writes it 0600; HEAD relaunched | the door reads `changed`; `status().lines` hold B's §5 line and A's parent line; one Allow through the sheet; `confirmed` |
| RD | B at `read` | §7.4 SD1 to SD3 and SD7 over the real door: the far session and the P1 shell and codex each `404`; every write `404`; A still sees everything |
| RW | Plant `read-write` the same way, relaunch, Allow | `keys` and `paste` into the P1 claude stand-in land as their bytes (the stand-in's own log), `say` at its empty prompt lands once, `choose` against its committed question presses once; each of the four on the P1 shell, the P1 codex, the P2 claude and the far session answers the PA unknown-id bytes with nothing in any stand-in's log; `end`, `start`, `remove`, `rename` `404` |
| RL | Relaunch with no press | `confirmed`, B's scope unchanged, one RD read again |
| DG | The PARENT on the planted profile | its door reads `changed`; B is refused `unpaired`; after one Allow A reads and B never does |
| RUN | Hygiene | every stand-in pid ended; the scratch socket gone; his two histories unmoved; his census unchanged; nothing named under the profile but the run's |

`node build/p377/probe-p377.mjs --grader-self-test` grades `build/p377/fixtures/graders.json` and starts nothing;
`--preflight` and `--list-graders` start nothing (run them with `node`, never through `npm run`); `P377_ARMS`,
`P377_KEEP`, `P377_OUT_DIR`. `build/p377/answers-at.mts` is §2.2's recorder made to hand the superset of deps
(`deviceServes`, `device`, the fourth argument, each ignored by the parent), so it runs at both trees and its parent
output reproduces `5ac53723…`; the integrator runs it at both (§11). Verifiers only, under the lock.

## 9. Builders, disjoint files

### 9.1 The table (a builder that must edit a file not in its list stops and names it)

| Builder | Files |
| --- | --- |
| `scope` | `src/main/pocket/device-scope.ts` (new, FIRST, exactly §9.2), `src/main/pocket/pairing.ts`, new `src/main/pocket/__tests__/p377-scope-store.test.ts`, new `build/p377/fixtures/parent-hash.json` (from `/private/var/tmp/tortie-wt/scratch/p377/spec/wt-p377-parent-hash.json`'s fields, hash, text and lines) |
| `reads` | new `src/main/pocket/device-routes.ts`, `src/main/pocket/server.ts`, `src/main/pocket/ipc.ts`, new `src/main/pocket/__tests__/{p377-device-reads,p377-host}.test.ts`, `src/main/pocket/__tests__/{server,p33312-served}.test.ts` (deps only), new `build/p377/fixtures/parent-answers.json` (a byte-for-byte copy of `…/scratch/p377/spec/wt-p377-parent-answers.json`, sha256 `5ac53723…`, written FIRST) |
| `writes` | `src/main/pocket/writes.ts` (its three exports FIRST, exactly §9.2), new `src/main/pocket/device-writes.ts`, new `src/main/pocket/__tests__/p377-device-writes.test.ts`, `src/main/pocket/__tests__/{writes,p346-start-write,p348-paste-write,p348-remove-write,p349-rename-write,p350-pages-wire}.test.ts` (deps only) |
| `rules` | `build/conformance-pocket.mjs`, `build/ablation-p313.mjs` |
| `harness` | `build/p313/hostile-client.mts`, `build/p313/hostile-client.mjs` (only if it spells an arm count), `build/assert-door-only-adds.mjs` (deps only), `build/p33311/ablation.mjs` (re-anchors only), `build/p316/vectors.mjs` (deps only) |
| `probe` | new `build/p377/probe-p377.mjs`, `build/p377/answers-at.mts`, `build/p377/fixtures/graders.json` |
| integrator | `package.json` (`probe:p377`, §8), `build/verification-checks.mjs` (`probe:p377` classified as `probe:p375` is), `build/assert-electron-teardown.mjs` (`HELPER_USER_FLOOR` 197 → 198), `CLAUDE.md` (the `conformance:pocket` row's "Since Phase 377" sentence and a `probe:p377` row), `build/background-fixtures.mjs` only if a new shape needs it, this SPEC's §As built. `docs/audits/contract-baseline.txt` does NOT move (D20); a diff there is a defect |

No file is in two lists. The files two builders would both need are the seams: `device-scope.ts` (`scope` writes;
`reads` and `writes` read), `writes.ts`'s three exports and `device-writes.ts` (`writes` writes; `reads` and `harness`
read), `parent-answers.json` (`reads` writes; `writes` and `probe` read).

### 9.2 The seams, exactly

```ts
// src/main/pocket/device-scope.ts  (scope)
export const POCKET_DEVICE_AGENT: 'claude';
export type PocketDeviceLevel = 'read' | 'read-write';
export interface PocketDeviceScope { readonly project: string; readonly level: PocketDeviceLevel; readonly agent: 'claude' }
export const POCKET_SCOPE_PROJECT_MAX: 4096;
export const POCKET_LEVEL_ROUTES: Readonly<Record<PocketDeviceLevel, readonly PocketRouteId[]>>;
export function pocketDeviceScopeOf(raw: unknown): PocketDeviceScope | null;
export function servedForDevice(doorServed: readonly PocketRouteId[], scope: PocketDeviceScope | undefined): readonly PocketRouteId[];
export function sessionInScope(session: Session, scope: PocketDeviceScope): boolean;
export function projectInScope(project: { path: string; machineId?: string }, scope: PocketDeviceScope): boolean;
// src/main/pocket/pairing.ts  (scope)
interface PocketPhoneFields { /* … */ readonly scope?: PocketDeviceScope }
// src/main/pocket/writes.ts  (writes)
export interface PocketWriteDevice { readonly writes: PocketWrites | undefined; sees(sessionId: string): boolean; serves(id: PocketWriteRouteId): boolean }
export function phoneWriteDevice(writes: PocketWrites | undefined): PocketWriteDevice;
export const NO_WRITE_DEVICE: PocketWriteDevice;
interface PocketWriteDeps { shuttingDown(): boolean; stillPaired(phoneId: string): boolean; routeServed(id: PocketWriteRouteId): boolean; device(phoneId: string): PocketWriteDevice; now?(): number }
// src/main/pocket/device-writes.ts  (writes)
export const POCKET_NO_SESSION: '';
export function scopedPocketWrites(writes: PocketWrites, sees: (sessionId: string) => boolean): PocketWrites;
// src/main/pocket/server.ts  (reads)
interface PocketHandlerDeps { /* … */ deviceServes(phoneId: string, id: PocketRouteId): boolean; answer(route: PocketRoute, query: URLSearchParams, closing: () => boolean, phoneId: string): Promise<unknown | null> }
// src/main/pocket/device-routes.ts  (reads): §4.2's block
```

### 9.3 Briefs

Each: THIS IS A BUILD, write code and tests; read §0, §1.1, your section of §4 and your rows of §7; run your vitest and
the gates of §7.5 your files trigger under sb.sh; report every file, decision (entry, spec or new), command with exit
code, load and history stats. `scope` writes `device-scope.ts` first, then A1 GREEN at the unchanged tree (it pins the
parent), then the store, then the rest. `reads` copies `parent-answers.json` first and writes B1 green against the
unchanged server before changing it. `writes` writes its three exports first. `reads` and `writes` build against §9.2's
text and wait for a seam's file rather than writing it. `rules` and `harness` write against §4 and §9.2 and run against
the integrated tree before they report done; `rules` proves every new arm red and every control green and lists the
re-anchored arms by id; `harness` runs `npm run conformance:pocket:hostile`, `npm run gate:onlyadd` and
`npm run ablation:p33311`. `probe` reads `build/p375/probe-p375.mjs`, `build/probe-p313.mjs` and `build/p365/probe-p365.mjs`
(the scratch app) as text for their shapes, writes the graders' fixtures first and proves the self-test red on each
clause; it may run its own app run once, under the lock, and says it is not the verifier's.

## 10. The proof (Tier 3)

- **Lens A, the parent and the phone, re-derived.** Run `answers-at.mts` at both trees and compare (`cmp`); open a
  scratch profile paired at the parent at HEAD (`probe:p377` PA, H1); and, of the verifier's own, a node phone script
  that reads every frozen phone request's route at both builds and byte-compares; `gate:onlyadd` green. Independent
  method: a second recorder written by the verifier, not the builder's.
- **Lens B, the attack.** A hostile client of the verifier's own against the shipping door on loopback (in-process, as
  `conformance:pocket:hostile` runs, or through the app): §7.4's shapes and any the verifier invents (timing of `404`s,
  a `turns` page past the end, a `sessions` with every closed word, a write id reused across devices, a scoped row
  planted with a token or a bad scope, a downgrade at the parent). Independent method: a hostile fixture the builder did
  not write, and the parent measured (DG).
- Each lens says what it did that no builder did (CLAUDE.md's governing rule). A lens that returns nothing is needs_work.

## 11. The integrator's commands (in order; each with exit code, the PASS line, the time and the load)

1. `df -h /`; `uptime`; `memory_pressure | grep percentage`; the two history stats.
2. `zsh /private/var/tmp/tortie-ops/sb.sh /private/var/tmp/tortie-wt/wt-p377 "npm run typecheck"`
3. `… sb.sh … "node node_modules/vitest/vitest.mjs run src/main/pocket"` (the four `/bin/ps` native tests are not in this folder)
4. `… sb.sh … "npm run conformance:pocket"`; then `"npm run conformance:pocket:hostile"`
5. `… sb.sh … "node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json build/p377/answers-at.mts $PWD > <scratch>/head-answers.json"` and the same at `wt-p377-parent` (reading the HEAD worktree's `answers-at.mts` by absolute path); `cmp` both against `build/p377/fixtures/parent-answers.json` (all three equal)
6. `… sb.sh … "npm run build"` (gate:onlyadd, conformance:ios, gate:electron, gate:checks, gate:contract inside; `gate:contract` must read the baseline unchanged)
7. `… sb.sh … "npm test"` (name the four `/bin/ps` native tests that cannot pass in the sandbox, and run those four outside it with HOME and ZDOTDIR in scratch)
8. `… sb.sh … "npm run ablation:p33311"`; then `"npm run ablation:p313"` (long: say its time and load)
9. `node build/p377/probe-p377.mjs --grader-self-test` and `--preflight` (sb.sh)
10. Under the lock, OUTSIDE the sandbox (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or `TERM_PROGRAM`): `P377_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p377-parent npm run probe:p377`
11. `git -C /private/var/tmp/tortie-wt/wt-p377 diff --stat fa76ffd4`; the Electron count with CLAUDE.md's command; the histories; `df -h /`

## 12. What is NOT in this phase

- No invite, no link, no client on the Mac, no screen or Settings row, no change to the phone app or the confirm face's
  words (D18).
- No new route, no change to any route's body, no frozen set, no contract line.
- No device written with a scope outside tests (D16); no harness seam, env name or smoke mode.
- No narrowing of a level with no press (the Sessions phase's); no change to `isPocketSubtraction`.
- No change to `routes.ts`, the door process, the verbs (`sessions/`, `reply/`, `screen/`) or `capabilities.ts`.
- No release, tag, version bump, archive or upload.

## 13. For the main session at landing

The commit body names: D3's key and why (§0.1 item 4), D5's pinned hash, the per-route missing-session table, every
moved rule and re-anchored arm by id, `HELPER_USER_FLOOR` 197 → 198, the contract unchanged. The running log line names
`probe:p377`'s time and the two lenses' independent methods. No CHANGELOG item.

## 14. Questions for him (the build proceeds on the defaults)

1. **Q1.** A share names the project's FOLDER, so closing and reopening its tab keeps the share; naming the tab's id
   would end it on a close. Default: the folder.
2. **Q4.** A device at Read still sees a screen marked "takes keys" (`typable`) and the page offer (`pages`), because
   they describe the session; its writes are refused. Default: leave them; the Sessions phase's client reads its level.
3. **Q6.** A device at Read lists the ENDED Claude Code sessions of the project too (Show ended, the conversation by
   `turns`). Default: yes, as a phone does.

## §As built

Integrated on 2026-12-01 in `wt-p377` at `fa76ffd4`. Every command below ran under the history block (`sb.sh`) unless it says otherwise. His two history files read `740269 1796140443` and `23166 1790702242` before the first command and after the last.

### The integrator's files

- `package.json`: `probe:p377` in `probe:p349`'s form, not §8's. The probe refuses to run outside the loopback scratch machine, so the script exports the machine's three variables and `GMUX_CONFIG_ROOT` and runs the probe inside `build/with-scratch-machine.mjs`.
- `build/verification-checks.mjs`: `probe:p377` classified as an Electron check, as `probe:p375` is.
- `build/assert-electron-teardown.mjs`: `HELPER_USER_FLOOR` 197 to 198, with the house paragraph naming the probe. `gate:electron` counts 198 scripts against 198.
- `CLAUDE.md`: the "Since Phase 377" sentence at the end of the `conformance:pocket` row, and a `probe:p377` row after `probe:p375`'s.
- `build/background-fixtures.mjs`: unchanged. `gate:background` passed inside the build with no new shape.
- `docs/audits/contract-baseline.txt`: unchanged. `gate:contract` reads it byte for byte (D20).

No seam in the product needed reconciling: every builder built against §9.2's text, and the integrated tree typechecked at the first try. Outside their lists the integrator changed `build/ablation-p313.mjs` (`M2c` re-anchored, `AR5c` narrowed, `AR5e` added) and `build/conformance-pocket.mjs` (`M2` reads every row tuple), both the `rules` builder's files, for the reasons in the fix round below.

### What the builders decided beyond the spec

- `scope`: a fourth warning word, `row`, for a scoped entry that is not an object or whose seven phone fields fail `phoneRowOf`. The scoped line is composed by `scopedDeviceLine(phone, phone.scope)`. The level's words never spell `'read-write'` in `pairing.ts`, so DS1 holds that word to `device-scope.ts`. The repeat check also covers two scoped rows.
- `reads`: `scopedPocketFacts` is typed `{ readonly [K in keyof Required<PocketFacts>]: PocketFacts[K] }`, because §4.2's `-?` form strips `undefined` from optional members. Dropping the `projects` filter ALONE changes no answer, because the routes read projects only to name sessions the filtered list already holds; DS7 holds that line as text.
- `writes`: `writeStart(device, writes, body, verifiedPhone, door)` takes both, so the start branch needs no second "no writes" check.
- `integrator`: `ablation:p313` ran as six parallel shards of `P313_ONLY` (the operator asked for parallel work), each with its own clone and base, rather than as one sequential run.
- `rules`: DS6 also holds `writeDevice`'s three arms (D11). `DS8a` asks the claim regardless of `seen`, red on DS8, `devices` (C4) and `hostile` (SD9); §7.3's edit is kept as `DS8e`, red on DS8 alone. Twelve arms were re-anchored, four more than §7.3 named: `A4b`, `X4a`, `X9a`, `X9b`, `Y2a`, `Z13a`, `Y2d`, `Y2e`, `NS8a`, `X1j`, `X4w`, `X4r`. X1 did not move.
- `harness`: SD3 and SD6 grade a per-device refusal on main having asked, the signature verified and the write path handed nothing, because `server.ts` logs a refusal word once per handler.
- `probe`: only the last launch (DG) names `tmuxSocket`, so the sessions PA made outlive launches 1 to 7. The `claude` wrapper hands the stand-in a link to its `--settings` file, because the helper's teardown ends every process naming the profile. The far session is a shell.

### Commands, with exit codes, numbers and load

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `df -h /`; `uptime`; `memory_pressure`; history stats | 0 | 41 GB free, 50 percent memory free, histories `740269 1796140443` and `23166 1790702242` | load 36.7 |
| 2 | `npm run typecheck` | 0 | import boundaries, no runtime cycles, shared types all OK | 3 s, load 22 to 18 (in parallel with 3 to 5) |
| 3 | `vitest run src/main/pocket` | 0 | 39 files, 1,704 tests | 7.9 s, load 22 to 18 |
| 4 | `npm run conformance:pocket` | 0 | 201 rules, 27,098 checks | 16.1 s, load 22 to 18 |
| 4 | `npm run conformance:pocket:hostile` | 0 | 381 arms, SD1 to SD12 among them | 17.8 s, load 22 to 18 |
| 5 | `answers-at.mts` at HEAD and at `wt-p377-parent` (the HEAD file by absolute path) | 0, 0 | both outputs and `build/p377/fixtures/parent-answers.json` are sha256 `5ac53723c598581f223747ef617530d22fb70cae393d17b347a6dc55b569d445`, `cmp` equal (8,570 bytes; §2.2's "8,218" is a miscount) | 1 s each |
| 6 | `npm run build` | 0 | `gate:electron` 198 scripts against a floor of 198; `conformance:ios` 55 rules; `gate:onlyadd` 4 frozen sets, 646 requests replayed, P4 today's wire equals build-13; `gate:checks` 302 scripts classified; `gate:contract` the baseline byte for byte | 49 s, load 15 to 10 |
| 7 | `npm test` | 1 | 1,271 files, 24,360 tests: 24,331 passed, 24 skipped, 5 failed in 4 files, the environment's (below) | 129 s, load 7 to 23 |
| 7 | those 4 files OUTSIDE the sandbox (HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`) | 0 | 46 of 46 | 1.9 s, load 21 |
| 8 | `npm run ablation:p33311` (`P33311_SCRATCH` in scratch) | 1 | 108 of 110 red, 15 of 15 controls green; `A1` and `P0d` stay green, and stay green at the parent too (`--only A1,P0d` at `wt-p377-parent`: MISS, MISS, 19 s) | 263 s, load 7 to 23 |
| 8 | `npm run ablation:p313`, run as SIX parallel shards over the 873 ids (`P313_ONLY`, each its own clone under `P313_SCRATCH`) | 1 | 867 of 873 red on their own rule; 6 not (below) | 2,397 s wall (the longest shard), shards 2,147 to 2,397 s, load 7 rising to 56 |
| 8 | the six at the PARENT (`wt-p377-parent`, its own file) | 1 | `X1a`, `R2i`, `SU04c`, `SU04k` fail there exactly as at HEAD; `M2c` and `AR5c` pass there | 156 s, load 12 to 10 |
| 8 | after the integrator's fix: `M2c`, `AR5c`, `AR5e`, then every M2 arm (`M2a`, `M2b`, `M2c`) | 0, 0 | PASS: each red on its own rule | 123 s and 104 s, load 15 to 12 |
| 8 | `npm run conformance:pocket` after the fix | 0 | 201 rules, 27,107 checks (M2 now 11) | 15.4 s, load 20 |
| 8 | `npm run gate:checks` after the fix | 0 | | load 15 |
| — | `npm run conformance:push` (the push skip in `pushDestinations`, not a triggered row, run because it is cheap) | 0 | 26 rules, 2,455 checks | 7.1 s, load 30 |
| 9 | `probe-p377.mjs --grader-self-test`, `--list-graders`, `--preflight` | 0, 0, 2 then 0 | 8 graders, 45 clauses each shown red; the preflight refuses (exit 2) with no `P377_PARENT_CHECKOUT`, as §8 says, and passes with it | 1 s |
| 10 | `P377_PARENT_CHECKOUT=…/wt-p377-parent npm run probe:p377`, OUTSIDE the sandbox under lock slot `electron.lock`, released by a trap | 0 | 8 of 8 arms PASS: PA, H1, PL, RD, RW, RL, DG, RUN; launches PA 18.6 s, H1 7.9 s, read 8.3 s, read-write 10.7 s, relaunch 2.8 s, DG 2.5 s; 5 stand-ins made and ended; the helper's census saw no change around DG | 54 s, load 16.9 to 16.1 |
| 11 | `git diff --stat fa76ffd4`; the Electron count; histories; `df -h /` | 0 | 22 files changed (2,901 insertions, 161 deletions) and 8 new; nothing of the run left, only his own Tortie (pid 784) and other apps' crash handlers; histories unmoved; 39 GB free | load 18 |

### The integrator's fix round on the ablation

Two of the six arms that did not redden their own rule were this phase's; the other four fail at the parent the same way and are not touched.

- `M2c` ("a phone's client key leaves the hash") reddened DS4 alone. Its anchor, the multi-line `p.clientKey,`, is now the HELD row's tuple only, and `M2`'s text check passed because that tuple still names the key. Two changes: `M2c` is re-anchored on the phone's own inline tuple, and `M2` in `build/conformance-pocket.mjs` now requires EVERY row tuple of the phones line (an array literal starting `<row>.id`) to emit `<row>.clientKey`. With the re-anchor alone `M2` stayed green, so the rule needed the second change: a hole in the gate, not only in the arm.
- `AR5c` ("refusal 7 stops asking the served set") reddened AR5, DS5 and `served` but not `hostile`. Refusal 7 now asks `deviceServes` right after the door's set, and for a phone that is the door's set again, so the hostile client's PR6 drive cannot see the one ask removed. That is the design (D8 (b)), not a weakening. `hostile` left `AR5c`'s list, and a new arm, `AR5e`, takes both asks out; it reddens AR5, DS5, `hostile` and `served`. `ablation:p313` has 874 arms.
- Pre-existing at the parent, not this phase's: `X1a` reddens NS8 rather than X1, `R2i` NS2 rather than R2, and `SU04c` and `SU04k` SU1 but not the `return` vitest.


### What could not run, and why

- The five failures under the sandbox, in four files, are the environment's, not this phase's: `process-table.native.test.ts`, `ps.native.test.ts` (two cases) and `p269-env-names.test.ts` need `/bin/ps`, and `preview/__tests__/protocol.test.ts` needs a `TMPDIR` reached through a symlink, which the sandbox's `/private/var/tmp` is not. All four files pass outside it (46 of 46).
- `ablation:p33311` reads 108 of 110: `A1` and `P0d` stay green. Both stay green at the parent too (`--only A1,P0d` at `wt-p377-parent`, MISS and MISS, 19 s), so this phase did not cause them.
- npm's update notifier asked its registry once, on the integrator's first rerun of `conformance:pocket` through `npm run` (it printed "New major version of npm available"). Every later npm call set `NPM_CONFIG_UPDATE_NOTIFIER=false`, as the probe run already did. Nothing else left the Mac.
- smoke, smoke:t1 and smoke:t3 are the main session's. No real agent, no network, no Simulator, no packaging.

### At landing (the main session, 2026-12-01)

- **The downgrade, corrected.** This SPEC says an older Tortie drops `scopedPhones` at its next store write, so a downgrade loses the device. Lens A measured otherwise: 0.118.0's Allow writes no store, so the key survives a downgrade and an Allow there, and after a re-upgrade the held device is back, still held, and the door reads changed until a second Allow. It is never wider than it was. No shipping path writes a scope yet (D16), so nobody meets this before the Sessions phase.
- **Two gate holes closed.** Lens B's ablations V-M1 (the host's `sees` a snapshot taken when the write began) and V-M3 (the write device's level read once when the write began) left every phase gate green. Its own test is adopted as `src/main/pocket/__tests__/p377-held-device-attack.test.ts`; row V7 goes red under each, shown at landing.
- **Stated, not fixed.** A route a held device's level does not list answers the same bytes as a route the door does not serve, but after the signature check (about 80 µs against 1 µs) and with its nonce spent, so a held device can tell which extra routes the door serves to phones; no session data leaks. A session that leaves the scope during a held write is refused `stopped` with the phone's sentence, which reads oddly for this case; nothing is typed. `probe:p377`'s RUN arm fails a run that names no planter arm.
