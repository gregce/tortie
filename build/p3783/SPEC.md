# Phase 378.3 — "i think you should cut 119 with sessions" — Shared Projects, Sessions: a joining Mac never holds a fourth line at the door, even while one closes — SPEC

Written by the builder on 2026-12-03 in `/private/var/tmp/tortie-wt/wt-p3783`, a detached worktree at `3293d242` (the
0.119.0 release commit, never published). **`git diff 3293d242` in the worktree is exactly Phase 378.3's delta**, this
file included. The parent is `/private/var/tmp/tortie-wt/wt-p3783-parent` (`3293d242`, built by the main session:
`scratch/p3783/main/build.log` ends `exit 0`); nobody edited or installed anything in it. Phase 379 runs beside it in
`wt-p379` and `wt-p379-parent`: never touched.

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
378.3" whole (the charter: the 0.119.0 release run 47078697099 stopped in `npm test`, `p378-client.test.ts` row C4
reading `expected 4 to be less than or equal to 3` at line 570, and his word of 2 December 2026, "cut 119 with
sessions"); then `build/p378/SPEC.md` (D29, "The fix round", lens 3's minor: three lines, two polls). His standing
rulings: **no regression against today** (a scenario worse than the parent is a defect: fix it or drop the part, and
name which); a fix is never its own proof; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(sharing): give a line back only once the door has closed it` (the entry's) |
| First body line | `Phase 378.3: a joining Mac never holds a fourth line at the door, even while one closes` (the entry's) |
| Semver | **None of its own.** It fixes Phase 378's unreleased item: its commit link joins `52545d27` and `b7ed8aac` on that one CHANGELOG item, and the `v0.119.0` tag moves to the release commit after it (the entry's) |
| Lane | Build: Spec → Build (ONE builder) → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2, with a measurement under load and an attack** (the entry's): invisible until a phone and a joined Mac behind one public address dial at the same moment; no state moves |
| The cure | On the Mac that JOINS, in `src/main/sharing/client.ts` alone: a line this Mac is done with is never destroyed while the door can count it. Every way it closes one goes through ONE function, `retireLine`, which half-closes it (TLS close_notify, then a FIN, no request byte) and keeps reading; the line's place in `DoorLines` is given back by the line's own close, which for a half-closed line is the door's close (its close_notify, its FIN or a reset) or `SHARE_LINE_CLOSE_MS` (5 s) and a cut, never by a timer alone, and never sooner than the parent's `SHARE_LINE_GRACE_MS` (250 ms) after the close began. A closing line is never handed to a request, pooled or destroyed by Node |
| Menus | **None.** No row added, renamed or removed |
| Contract | **Does not move.** No channel, env name, key, schema line or smoke mode; `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (199).** No probe is added; the builder's scratch scripts are not committed |
| CHANGELOG | **None** in this commit (the follow-up adds this commit's link to Phase 378's one item) |

## 0. The hard rules (the builder, every verifier, the fixer, the reverifier)

The brief's rules bind whole: no commit, stage or stash anywhere; `/Users/gdc/gmux` read only; no `npm install`/`ci`,
no dependency moves; every command that starts no Electron and needs no `/bin/ps` under `zsh
/private/var/tmp/tortie-ops/sb.sh <dir> "<command>"`, the rest outside it with HOME and ZDOTDIR in scratch,
`HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, never under `sandbox-exec`; his
histories stat'd before and after every run; no real agent, network, ssh, second Mac or `gh`; `-L gmux` only in
`build/electron-run.mjs`'s census; end only pids you started, read again first; never stop his Tortie (a bare `Tortie`,
pid 802 today); every Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs` under a lock slot.
**A load of your own is bounded and in the test process** (an event-loop hold you inject and measure); never more than
one load generator at once, and wait while the 1-minute load average is above 150. The repository is public.

## 0.1 What the parent does, run rather than read (each binds)

Driven by a scratch copy of the shipping `p378-client.test.ts` world (`scratch/p3783/builder/tools/make-repro.py`
writes it into a `cp -Rc` copy of the parent with no `.git`): the shipping door in-process, the CI's own forwarder
(`createServer` and pipes, counting the client's lines as C4 does), the shipping join, then C3's two clients closed and
C4's two parts, looped; the forwarder's two sides, the door's own per-source limiter (a hook in the copy's `limits.ts`
alone), the client's sockets and every give of its gate timed. The load is this file's own: the event loop held by a
bounded busy wait, measured by `monitorEventLoopDelay`.

1. **The C4 failure reproduces, and only when the loop is held at one moment.** Held 300 ms right after each of the
   client's line closes had run its listeners (where the parent arms its 250 ms timer, and before the forwarder has
   read the close): the forwarder counted a FOURTH line in 5 of 10 iterations and 9 of 20 in a second run; its sockets
   toward the door passed 3 in 10 of 10 and 20 of 20 (peaks 4 and 5). Held 240 ms: 4 of 20 (consecutive closes add
   their holds); 260 ms: 10 of 20. Held at random times (300 ms every 700 ms, 20 iterations), on the next check or
   timers phase, or where the forwarder reads the close: 0 fourth lines (the forwarder had read the close first; its
   door side still passed 3 in 3 of 10 for the check phase and for the forwarder's own read). **The window is one turn of the loop wide**, which is why the release
   run met it once. The in-process door's own limiter never passed 3 in any run at either build: in one process the
   door reads a new line's PROXY header two turns after the forwarder accepts it.
2. **Which line, and who closed it.** In the six parent timelines read, every line was closed by THIS Mac's own `socket.destroy()`: the
   `'free'` handover (`client.ts:376`, another join's poll waiting), `dropOneIdle` (`:397`, a take waiting) and
   `PinnedAgent.close` (`:410`, C3's clients). None was closed by the door first. The parent's fourth line, timed
   (iteration 1, C4's second part): 1,264.8 and 1,265.0 ms this Mac destroys the target client's two poll lines for
   the second client's waiting poll; 1,265.1 and 1,565.2 their `close` events, each followed by the 300 ms hold;
   1,865.3 and 1,865.8 the two gives, 250 ms after each close; 1,866.2 the forwarder reads both closes; 1,866.3 it
   accepts the waiting poll's new line **counting four**; 1,866.5 it lets the old two go; 1,866.8 the door releases
   both, then admits the new two (its own count 3 at most); its sockets toward the door peaked at 5.
3. **A longer grace alone loses the same way.** The parent's client with `SHARE_LINE_GRACE_MS` at 1,000 (scratch only),
   held 1,050 ms after each close: the forwarder counted a fourth line in **10 of 10** iterations, its door side 10 of
   10. Any timer is beaten by a longer hold, and a longer timer is paid by every request that waits for a line.

## 1. The answer first

A line is given back once the door has closed it (D1). This Mac never destroys a line the door can count: the idle
close, the handover to another join, `dropOneIdle`, the idle lines a read asked once more closes, a client's close, a
request it abandons (its answer too large or too late), the pin's refusal, and an answer that said `Connection:
close` all go through `retireLine`, which half-closes the line and keeps reading. The line's `close` gives its place
back; for a half-closed line that comes only from the door (its TLS close_notify, its FIN, a reset, or bytes Node will
not keep on an idle line) or from `SHARE_LINE_CLOSE_MS` and a cut (D3). The parent's 250 ms stays as a floor from the
moment the close began (D2), so no line goes back sooner than it did. A closing line leaves the agent's idle lines and
never comes back to it (D4), and the handover closes only an idle line (D5). The door, its limit and a phone's bytes
do not change (D7).

## 2. The decisions

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **The door's own close gives a line back, never a timer alone.** `retireLine(socket, agent)` takes the line out of `agent.freeSockets`, sets `since`, and calls `socket.end()` (a line that never made its TCP connection is destroyed at once, since the door never counted it). `connectPinned`'s one `close` listener gives the place back. Every site that destroyed a line now retires it: the idle timeout (our own `timeout` listener, which runs before the agent's), the `'free'` handover, `dropOneIdle`, `dropIdle`, `PinnedAgent.close` (idle lines and lines in use), `exchange`'s abandon (an answer past `DOOR_ANSWER_MAX_BYTES`, or `SHARE_REQUEST_MS` passed), `fail('pin')` and a handshake that timed out, and `socket.destroySoon` (an answer saying `Connection: close`) | §0.1 item 1: the parent's give raced the door's reading of the close; with the close the door's own, the give is after the forwarder's and the door's close by the loop's own order (measured: 0 fourth lines in 30 iterations at 300 ms, 0 in 10 at 1,050 ms, §As built row 6) | the entry's mechanism; "every destroy of a line that still holds its slot made an end that waits" (the brief) |
| D2 | **The parent's 250 ms stays, as a floor.** The place goes back at `max(the close, since + SHARE_LINE_GRACE_MS)`, `since` being when this Mac began to close the line, or the close itself when the door closed first | A relay that closes the client's side itself (the stand-in does; Funnel's ingress may) answers the close before the door has seen it, and then the floor is the only cover, as at the parent; with the floor nothing goes back sooner than it did (§3: no read, key or poll slower in any measured shape but one, named) | no-regression ruling |
| D3 | **The bound: `SHARE_LINE_CLOSE_MS` = `KEEP_ALIVE_TIMEOUT_MS` (5,000 ms).** A line whose close nothing answers is destroyed at the bound, then given back | The door ends an idle line by itself after its keep-alive (5 s), so a door that has not answered a close by then is not answering; a path that is down holds lines no longer than that, and on a path that comes back a retiring line ends within a round trip (the door's FIN, or a reset for a connection it forgot). Row L4 | the brief ("with a bound") |
| D4 | **A closing line never comes back to its agent.** It leaves `freeSockets` before its FIN, so no request is handed a half-closed line (row L5: the write after it lands once, on another line); and `PinnedAgent.emit` does not pass on `'free'` for a closing line, so when an answer on a line closing in use still ends, Node neither pools it nor, the line being half-closed, destroys it (row L6) | Node's `addRequest` skips only `destroyed` idle sockets, and its `'free'` handler destroys one that is not writable; either would give the place back before the door closed the line, or write into an ended line | measured (rows L5, L6 and their ablations A4, A5) |
| D5 | **The handover closes only an idle line.** `'free'` retires a line only when Node put it among the idle lines; a line Node handed to this join's next queued request stays with it | The parent destroyed it, cutting this join's own next request for another join's wait: row L7 reads `failed` against the parent's client (a write answered "it may not have been done" that was never sent). Retiring it would write into an ended line | measured (row L7, ablation A7) |
| D6 | **Not a longer grace.** | §0.1 item 3: 1,000 ms is beaten by a 1,050 ms hold 10 of 10; and a longer grace makes every request that waits for a line wait that much longer (+750 ms for 1,000 ms), where D1 to D3 cost nothing unless the door's close comes back later than 250 ms (§3) | measured |
| D7 | **Nothing changes on the Mac that shares, and no phone byte moves.** No file outside `src/main/sharing/client.ts` and the new test file changes in code; the door, its `PER_SOURCE_MAX` and `KEEP_ALIVE_TIMEOUT_MS` (read, not moved), the requests and their bytes are the parent's | the entry's "What is NOT in this phase" | the entry |

## 3. The cost, measured (parent's client, then HEAD's, in one rig otherwise the same)

`scratch/p3783/builder/tools/make-bench.py`: the p3783 world (§4's), a joined client through a DIRECT relay (nothing
late) and through a SLOW_DOOR relay (every byte and the close from the client reach the door 400 ms late), medians in
ms of 30 sequential reads, keys writes and answered polls, and of 10 contended reads (a second join's read waiting
for one of the door's three while the first join's idle line closes for it) and 10 reads asked once more (the line
breaks under it, the idle ones close, it is answered on a new line).

| Shape | Quiet: parent / HEAD | Loaded (a 50 ms hold every 100 ms in the process, loop p99 51 ms): parent / HEAD |
| --- | --- | --- |
| DIRECT reads, keys, polls | 0.5 / 0.5, 0.4 / 0.4, 0.4 / 0.4 | 2.6 / 0.5, 8.3 / 0.4, 3.4 / 0.4 (the load's alignment, not the build) |
| DIRECT contended, asked once more | 252.8 / 252.8, 252.6 / 252.6 | 306.4 / 300.4, 297.9 / 297.8 |
| SLOW_DOOR reads, keys, polls | 401.2 / 401.3, 401.1 / 401.4, 401.4 / 401.1 | 416.4 / 401.1, 401.6 / 401.2, 403.0 / 401.1 |
| SLOW_DOOR contended | **1,053.1 / 1,203.9** | **1,102.4 / 1,204.1** |
| SLOW_DOOR asked once more | 1,053.5 / 1,053.6 | 1,100.1 / 1,100.9 |

**The one scenario slower than the parent, named:** a request that waits for one of the door's lines while another
closes waits for the door's own close instead of 250 ms after the close began, so it is slower by however much later
than 250 ms the door's close comes back (150 ms here, with a door 400 ms away), at most `SHARE_LINE_CLOSE_MS`. That is
the wait the parent should have had: those 150 ms are the window in which it counted a line the door still held. No
read, key, poll or retried read is slower in any other shape.

## 4. The rows: `src/main/sharing/__tests__/p3783-door-close.test.ts` (new)

The world is `p378-client.test.ts`'s (the shipping door in-process, invites, routes, writes, one join through
`presentToDoor`, raised to Read and write for the writes). Each row makes its own clients over that device and a RELAY
of its own in Funnel's place, from a source of its own, shaped by how late it passes bytes and the close each way, in
order: PROMPT (everything at once, the client's side closed by the relay itself, C4's forwarder's shape), DIRECT
(everything at once, nothing closed by itself), SLOW_DOOR (the client's bytes and close reach the door 400 ms late),
SILENT (after the client's close, nothing reaches the door and nothing comes back). Most rows read one invariant at
every give of the row's gate (spied for the row, restored): **no line is given back while the relay still counts it**,
on its client side or its door side (the door side let go at the door's FIN).

| Row | What it holds | Red against the parent's client because |
| --- | --- | --- |
| L1 | C4 (with C3's two clients first) through PROMPT, the loop held 300 ms right after each client close: never a fourth line at the relay, none given back while it counts it (client side, as C4 reads it), at least 3 holds, the loop's measured max at least 250 ms | each give came 250 ms after a close the relay had not yet read |
| L2a | the idle close (`SHARE_IDLE_LINE_MS`) through SLOW_DOOR | Node's idle destroy, given back before the door saw the close |
| L2b | a read asked once more: the line cut under it, its idle lines closed, through SLOW_DOOR | `dropIdle` destroyed them, given back early |
| L2c | an answer past `DOOR_ANSWER_MAX_BYTES` from a door of the row's own, through SLOW_DOOR: no line given back early, and a FIN the relay read | `req.destroy()` reset the line (the relay read no close) |
| L2d | the pin's refusal (a TLS server of the row's own with another key), through SLOW_DOOR, with no application byte | destroyed, given back early |
| L2e | `Connection: close` from a door of the row's own that closes 400 ms after its answer, through DIRECT | Node's `destroySoon` closed the line before the door did |
| L3 | the floor: through PROMPT, a line goes back no sooner than `SHARE_LINE_GRACE_MS` after its close began | green: the floor was the parent's rule (a no-regression row) |
| L4 | the bound: through SILENT, back at `SHARE_LINE_CLOSE_MS` and not before, and the bound is the door's keep-alive | given back at 250 ms |
| L5 | a closing idle line (another join's read waiting) is never handed to a request: the write right after lands once, on another line; nothing given back early | the parent's destroyed lines went back early |
| L6 | a line closing in use whose answer still comes: given back once the door closed it, the answer's bytes seen | destroyed at once, given back early |
| L7 | a line Node hands to this join's next write is never closed for another join's wait: both writes `done`, two reach the door | the second write answered `failed` |

**Each rule taken out turns its row red** (`scratch/p3783/builder/tools/ablate.py`: one anchor of a copy of HEAD's
`client.ts` in the rig replaced, the eleven rows run, the copy put back and checked by sha256; the worktree never
written): A1 the closing line destroyed instead of half-closed → L1, L2a to L2e, L4, L5, L6; A2 no floor → L3; A3 no
bound → L4; A4 a closing idle line left among the idle → L2a, L2b, L4, L5; A5 `'free'` passed on for a closing line →
L6; A6 the idle close left to Node → L2a; A7 the handover closing a line in use → L5, L7; A8 the handover destroying →
L1, L5; A9 `dropOneIdle` destroying → L5; A10 `dropIdle` destroying → L2b; A11 `close()` destroying → L2e, L4, L6; A12
an abandoned request destroying its line → L2c; A13 the pin's refusal destroying → L2d; A14 `Connection: close` left to
Node → L2e. The existing C4 (`p378-client.test.ts`) does not move.

## 5. The proof for the verifier (Tier 2)

The gates (`typecheck`, vitest over `src/main/sharing` and `src/main/pocket`, `conformance:pocket`,
`conformance:pocket:hostile`, `build`, `npm test`); ONE `probe:p378` beside the parent (PA and H0 are UNREADABLE by
that probe's design with a parent that shares, as Phase 378.1 found); and at least one independent method: a load of
your own on C4 or on the rows (a hold placed elsewhere, a loop of your own, a relay of your own that reorders or
delays differently), measured beside the parent's client; and an attack on D1 to D5 (a door or relay that answers a
close with bytes, with a reset, half way, or never; a client closed with requests queued in its agent; two joins to
one door under the held loop).

## 6. Stated, not fixed

- **What real Funnel does with a FIN is not measured here** (no network). Through a relay that passes the door's close
  back in order, the client's close is the door's own and D1 holds whatever the door's lag; through a relay that closes
  the client's side by itself (the stand-in's forwarder does, and Funnel's ingress may), the client sees the relay's
  close and only the floor (D2) covers the door's lag, exactly as at the parent. Row L1 reads the client side for that
  reason: measured in a scratch copy of L1 at HEAD, five runs, 5 or 6 of its 6 gives came while the PROMPT relay's
  door side still counted the line (the relay had answered the close itself and the hold outlasted the floor), with
  that side's peak 3 every time.
- A line Node destroys on its own after an error (a reset, a parse error from a hostile door) is given back 250 ms
  after its close, as at the parent: the far side broke it.
- A request abandoned before it had a line (`SHARE_REQUEST_MS` passed while it waited) is destroyed as before; a line
  that comes for it later goes back to the agent.

## 7. What is NOT in this phase

- Any change to the door, its per-source limit or a phone's bytes; the three direction marks (Phase 379); 378.2's
  Settings work; the release, which follows once this lands (the tag moved by the main session).
- A probe or a probe arm; a `conformance:pocket` rule or an `ablation:p313` arm (the rows and their ablations above
  hold every rule, as Phase 378's fix round's did).

## §As built

Written by the builder on 2026-12-03, 05:02 to 06:40, in `/private/var/tmp/tortie-wt/wt-p3783` at `3293d242` plus this
phase's delta. ONE builder, so the spec above was written beside the build from what was run. Nothing was staged,
committed or stashed; nothing was installed; the parent read clean at `3293d242` at the end. Every command but the
four test files that need `/bin/ps` or a `TMPDIR` through a symlink, and the app run, ran under the history block
(`sb.sh`, `NPM_CONFIG_UPDATE_NOTIFIER=false`). Load is the 1-minute average. Scratch:
`/private/var/tmp/tortie-wt/scratch/p3783/builder/` (`rig`, a `cp -Rc` of the parent with no `.git`, its `limits.ts`
alone carrying a count hook; `rig-head`, the same with HEAD's `client.ts`; `rig-grace1000`, the parent's client with a
1,000 ms grace; the tools `make-repro.py` `ddd78ef0…402c`, `make-bench.py` `b6e3b159…0b15`, `ablate.py`
`b3d9d0b7…9c7d`, `trace-rows.py` `29aa9b18…6a37`, `run-probe.zsh` `7370eef3…fae5`).

### The files

| File | What changed |
| --- | --- |
| `src/main/sharing/client.ts` (sha256 `377e5a69…bc94`) | D1 to D5: `SHARE_LINE_CLOSE_MS`, `LineClose`, `isClosing`, `retireLine`; `connectPinned`'s one `close` listener (the floor from `since`), `connect` noted, `destroySoon` retired, `fail` retired; `PinnedAgent`'s `'free'` handover (idle lines alone), `emit` (no `'free'` for a closing line), its own `timeout` listener, `isIdle`, `dropOneIdle`, `dropIdle` and `close` retiring; `exchange`'s `abandon`. The header's "Few lines, kept open" and the new "A line is given back once the door has closed it", the pin's sentence, `DoorLines`' and `read()`'s comments made true |
| `src/main/sharing/__tests__/p3783-door-close.test.ts` (new, 919 lines, `eead48a8…4ef4`) | rows L1 to L7 (eleven), §4 |
| `build/p3783/SPEC.md` (new) | this file |

### What the builder decided beyond the brief, and why

- **The relay in the rows passes bytes and the close in order, each way, with one delay.** The first relay delayed the
  TCP FIN and passed TLS's close_notify (a data record) at once, so a door's close reached the client early and the
  rows read a "violation" no real path makes; every path delays a stream in order.
- **The door side is let go at the door's FIN** (or the socket's close, whichever first): the relay's own socket
  toward the door emits `close` a turn after the door, which sent that FIN as it closed its socket, has let the line
  go; counting to the relay's `close` read a give as early by one turn that the door had already answered.
- **L1 reads the client side**, as C4 does: a PROMPT relay closes the client's side itself, so under a held loop its
  door side can pass the client's count for a turn (§6). L3 and L4 count from just before the client's close, so a
  relay that reads the close late cannot shorten them; L6 releases the door's answer in the same turn as the close.
- **No closed-client check was added to `read()`**: an answer that still comes on a line closing in use reaches only a
  caller that already left (`readList` checks the join is open; a pane that closed reads nothing), as at the parent a
  closed client's reads failed and were ignored the same way.

### The commands

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `ls` of the worktrees and the main session's scratch (05:02) | 0 | histories `741022 1796267056`, `23166 1790702242`; both trees clean at `3293d242`; the parent's `build.log` ends `exit 0` | load 19.7 |
| 2 | `cp -Rc` of the parent into `rig`, `.git` removed | 0 | 5.3 s | load 21 |
| 3 | `p378-client.test.ts` in `rig` (the parent) | 0 | 22 of 22; C4 1,025 ms | 12.3 s, load 21.6 |
| 4 | Node 22.23.1's `http.Agent` sources read by `toString()`, and three experiments of its free-socket handling (`exp/agent-count.mjs`, `agent-end.mjs`, `agent-delay2.mjs`, `guard.mjs`) | 0 ×5 | an idle socket taken out of `freeSockets` and ended stays open until the far side's own FIN (303 ms against a far side ending at 300 ms; open past 300 ms against one that never ends), Node's free-socket guard destroys it on that FIN, and the agent's count returns to 0 at its close | under 1 s each |
| 5 | the reproduction (`make-repro.py`, C3 then C4 looped) in `rig`, each mode | 0 ×9 | §0.1: quiet N=5 all peaks 3, loop max 5 to 12 ms (load 54); the hold on the next check phase N=10: forwarder 0, door side 3 (load 51); on the next timers phase N=10: 0, 0 (load 20); after the close listeners N=10: forwarder **5**, door side **10**, door's limiter 0 (load 11); where the forwarder reads the close N=10: 0, 3 (load 9); at random, 300 every 700 ms, N=20: 0, 0 (load 21); after the close listeners N=20 at 240 / 260 / 300 ms: forwarder **4 / 10 / 9**, door side 20 / 20 / 20, limiter 0 (load 60 to 13) | 8 s to 55 s each |
| 6 | the same in `rig-head` (HEAD's client) | 0 ×5 | after the close listeners, 300 ms: N=10 and N=20: **0, 0, 0**; 1,050 ms N=10: **0, 0, 0** (load 36, 13, 32); where the forwarder reads the close N=10: 0, 0; at random N=20: 0, 0 | 23 s to 55 s |
| 7 | the same in `rig-grace1000` (the parent's client, a 1,000 ms grace), 1,050 ms after the close listeners, N=10 | 0 | forwarder **10**, door side 10, limiter 0 | about 50 s, load 10 |
| 8 | `npm run typecheck` (after the first edits at 05:33, and with the test file at 06:18) | 0, 0 | 0 errors; import boundaries 0 violations over 1,494 files; no runtime cycles over 1,491 | load 60; 5 s at load 6 |
| 9 | vitest over `src/main/sharing` (the first build) | 0 | 3 files, 64 tests, C4 1,126 ms | 13 s, load 52 |
| 10 | the new rows, first drafts | 1 ×3 | the relay corrections above: 8 rows red at HEAD, then 4 (and 5 when the same draft ran again at load 68, L2a too), then 0 | 21 s each, load 17 to 68 |
| 11 | the new rows at HEAD, final | 0 | **11 of 11**; then five runs in a row, 11 of 11 each | 21.6 s; five runs at load 9 to 38 |
| 12 | the new rows against the parent's client (`rig`) | 1 | **10 red, L3 green** (the floor was the parent's rule): L1 two gives while the relay counted 3 and the client 2; L2a, L2b, L2d, L2e, L6 each a give while the door's side still counted the line; L2c no FIN (a reset); L4 given back at 252 ms; L5 three gives early; L7 the second write `failed` | 15.7 s, load 20 |
| 13 | `ablate.py`, fourteen ablations, twice (the first over the rows before L3, L4 and L6 were made order-robust, the second over the final rows and the final `client.ts`) | 0 ×2 | each red on its owner, as §4 lists, the same both times; the copy restored to `377e5a69…` | 5 min each, load 5 to 31 |
| 14 | `make-bench.py` in `rig` and `rig-head`, quiet and loaded | 0 ×4 | §3 (30 reads, keys and polls and 10 contended and 10 retried reads a shape quiet; 20 and 8 loaded; loop p99 1.5 to 1.6 ms quiet, 51 ms loaded) | 100 s and 104 s quiet (load 17 to 20); 85 s and 84 s loaded (load 38 to 12) |
| 15 | vitest over `src/main/sharing` and `src/main/pocket` | 0, 0 | 47 files, 1,865 tests, both times (the second over the final rows) | 23 s each, load 6 to 28 and 35 to 33 |
| 16 | `npm run conformance:pocket` | 0 | PASS: 211 rules, 27,317 checks | 18.62 s, load 24 to 18 |
| 17 | `npm run conformance:pocket:hostile` | 0 | PASS: 399 arms | 18.21 s, load 17 to 13 |
| 18 | `npm run build` | 0 | `gate:electron` 199 reaching the helper against a floor of 199; `gate:onlyadd` 4 frozen sets, today's wire EQUALS build-13, no freeze; `gate:contract` byte for byte; eager set 1,763,888 raw, 454,379 gzip | 62 s, load 12 to 31 |
| 19 | `npm test` (before L3, L4 and L6's time references moved; the final rows ran in rows 11 and 15) | 1 | 1,287 files: 1,279 passed, 4 failed, 4 skipped; 24,639 tests: 24,610 passed, 5 failed, 24 skipped. The five are the four environment files' (`process-table.native`, `ps.native` ×2, `protocol` (a `TMPDIR` through a symlink), `p269-env-names`), which the block cannot run | 78 s, load 27 to 21 |
| 20 | those four files OUTSIDE the block (`env -i`, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` through `/var`) | 0 | 4 files, 46 of 46 | 2 s, load 19 |
| 21 | `probe:p378` beside the parent (`run-probe.zsh`: outside the block, `env -i`, scratch HOME, ZDOTDIR and TMPDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3783-parent`, `P378_KEEP=1`; the slot `electron.lock` taken and released by its trap) | 2 | preflight PASS; **13 passed, 0 failed**: SH, LK, JN (one `/pair`, `allowed`), RD, R0, LV, LW, J2, CX, RM (the joining Mac's reads cut, its strip "not answering"), SEC, PH, RUN (no Electron, stand-in, agent or socket left; his census "no change" around both named launches; his histories unmoved); **2 UNREADABLE, PA and H0, by the probe's design** (the parent draws the sharing bridge, as Phase 378.1 found). Its world kept at `scratch/p3783/builder/probe-tmp/gmux-p378-wt-p3783-36923/p378`, its report `scratch/p3783/builder/probe-out/probe-p378.json` | 77 s, load 10 to 38 |
| 22 | the Electron count with CLAUDE.md's command; the lock status | 0 | his Tortie (pid 802) and other apps' crash handlers only; every slot free | load 11 |
| 23 | `npm run typecheck` and vitest over `src/main/sharing`, over the final tree | 0, 0 | as row 8; 4 files, 75 tests | 29 s, load 14 to 11 |
| 24 | L1 at HEAD in `rig-head` with its door side printed (a scratch copy; the committed row reads the client side), five runs | 0 ×5 | 6 gives a run; on the client side 0 every run; on either side 6, 5, 6, 5, 6; the door side's peak 3 every run (§6) | about 4 s each, load 24 |

`out/` was built (row 18) before the last edit to `client.ts`, a header comment (the pin's sentence); `probe:p378`'s
preflight refuses an `out/` older than its sources, so `npm run build` comes before the next app run.

### What differs from the parent, each named

- A request that waits for a line while another closes waits for the door's own close when that comes back later than
  250 ms after the close began (§3: +150 ms quiet, +102 ms loaded, through a door 400 ms away); at most
  `SHARE_LINE_CLOSE_MS`. Every other measured read, write, poll and retried read is the parent's.
- A line Node handed to this join's next request is no longer cut for another join's wait (D5, row L7): the parent
  answered that request `failed` ("it may not have been done") though nothing was sent; the other join now waits for
  an idle line.
- A closing client lets an answer already on its way come back on a line closing in use (row L6) where the parent cut
  it; its callers had left, so nothing reads it.
- An answer too large ends its line with a FIN and a wait (row L2c) where the parent reset it.

### What could not run, and why

- Real Funnel, a real second Mac and a phone behind the same address: no network (the brief); §6 states what is not
  measured. `smoke`, `smoke:t1`, `smoke:t3` and packaging are the main session's. `ablation:p313` and the other
  path-triggered conformances: this phase touches none of their paths (`src/main/sharing/client.ts` is read by
  `conformance:pocket` RN9 alone, which passed).

### Histories, leftovers

His histories read `741022 1796267056` and `23166 1790702242` at 05:02 and at every reading after (06:18, before and
after the outside run, before and after the app run, 06:27), unmoved. The lock slot was taken and released by a trap;
the census read no change around both named launches. No process of this round is running.

### At landing

Written by the main session on 2026-12-03 after the verifier approved (`wf_19593cc0-8b6`). Rebased onto `0a0c6c9f` with no
conflict; no edit at landing. The landing battery (`battery.sh`, outside the history block's sandbox, unsigned): typecheck
0; build 0; vitest 1,283 files passed, 4 skipped, 24,615 tests passed, 24 skipped, 0 failed; package 0;
`conformance:pocket` and `:pocket:hostile` 0; under the lock, `smoke:t1`, `smoke` and `smoke:t3` 0. His histories
`741022 1796267056` and `23166 1790702242` before and after. The `v0.119.0` tag moves to the follow-up commit after this
one, and the release runs again there.
