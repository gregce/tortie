# 149. Shared Projects on the phone: what a joining Mac may show its own phone

Research 149, for Phase 381. Written 7 December 2026 against the worktree `wt-p381` at `7134f358` (origin/main, 0.123.0
plus docs), with Electron 45.3.4 and node 22.23.1. The parent is `ada77a9a`, 0.123.0 as tagged, whose `ios/` is phone
build 13. This is the research lane's write step: two investigators (the Mac side, the phone side), one adversary each,
then this document, which binds what stood and refuses what fell. `build/p381/SPEC.md` is built on it. `CLAUDE.md`,
`docs/BACKLOG.md` "## Phase 381" and `docs/method/` win over it; research 148 (the invite and the link) and Phases 377
to 380.1 (the device scope, the joins, every agent, shells) bound what a joining Mac may do at all.

**Who worked on it.** A Mac investigator, who drove the shipping owner door and the shipping joining Mac in a vitest
harness on loopback and prototyped a relay beside it; its adversary, who ran four attack arms against that prototype. A
phone investigator, who read the iPhone app and the gates that hold it and ran 14 of the app's test suites on a Simulator;
its adversary, who drove the parent's shipping door with the hostile client and the parent's sharing modules with scripts
of its own. Then the spec step, which recorded the parent's joining door answering its phone, byte for byte (section 6).

**The evidence boundary.** No role opened his keychain, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, a credential, a
conversation store, his live Tortie profile or a crash report. No role touched his own Tortie, his tmux server or his
Tailscale; nothing named `-L gmux`. No role launched Electron. Every door was a shipping door in a test process on
127.0.0.1, behind a PROXY v2 forwarder of the role's own. The one Simulator was made and ended by
`build/simulator-run.mjs`. His histories read `743164 1796668116` and `23166 1790702242` before and after every run.

**How a claim is marked.**

- **RAN**: measured on 7 December 2026, with the run's numbers and the load beside them.
- **SOURCE**: read in the tree at `7134f358` (the same code as `ada77a9a` for every file cited).
- **INFERRED**: reasoned from the above, not run.

Each claim says whether its attack left it **STANDING** or made it **FALL**. What fell is refused here and in the spec.

## 1. What he asked

On 7 December 2026, after 0.123.0: "when i join a shard project from another person, I should be able to see on my
phone ... see projects shared w/ me that i've joined if I connect to tortie on my phone and then build that so I can get
a new build to test flight". So: the phone paired with HIS Mac lists the sessions of the projects HIS Mac joined, and
he can open, read and (where the owner allowed it) type into them, through HIS Mac, with a phone build for TestFlight.

## 2. The answer first

The joining Mac's door answers its phone with the joins it lists, only when the phone asks with one new word, `with=shared`,
on `/v1/sessions` and `/v1/blocked`. A phone that does not send the word, every build up to 13 and every frozen request,
is answered byte for byte as at 0.123.0 (section 6, 230 answers). A shared row's reads and writes are relayed by the
joining Mac through the client it already holds for that join, so the owner's door keeps deciding the scope and the
level; the joining Mac narrows at Read and never widens. The relay never takes one of the window's two held screen
polls (that starved the window, 4 of 9 changes 7.5 to 10.0 s late), reads unheld at most once a second, answers inside
the door's 15 s, and resolves an id only through an open join's current list, never through the way back. End, Remove,
Rename and Start are never offered on a shared row and a write of one is answered as an id nobody has. Phone build 14
sends the word, asks once more without it when a 0.123.0 Mac refuses it, marks a shared row with the owner's level, and
never selects one for End these.

## 3. The Mac side

### 3.1 What the parent does

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| M1 | At 0.123.0 the joining Mac's door hides its joins from its phone on every read: `/v1/sessions` lists its own rows only, `/v1/blocked` holds its own only, and `session`, `turns`, `screen` and `scrollback` answer a `share:` id 404. | RAN (research harness R1, 2 runs, load 62 and 121; spec step section 6, 3 runs, load 5) | STANDING |
| M2 | The WRITE path is not filtered: a write naming a `share:` id reaches the joining Mac's own verbs and gets each verb's own refusal (keys `unreachable`, paste `machine`, say `unsayable`, choose `unpressable`, end `ended`, remove and rename `changed`), not the unknown id's answer. Nothing reached the owner and nothing spawned. A way-back id and a made-up id under a real join's hex reach the verbs the same way. | RAN (R1; the adversary's A2: keys `200 refused unreachable`; spec step section 6: every one of 4 shared, way-back and made-up ids reached the verbs, 0 reached the owner) | STANDING. It is an oracle: the answer tells a phone which ids exist. Phase 381 hands every such write the unknown id. |
| M3 | The parent's exclusion is by id prefix (`isSharedSessionId`), so an Orchestrator join's rows and the way back's are dropped alike; a shared machine id (`share:<16 hex>`) fails the phone's machine word (`isSessionsId`), so `machine=share:…` is 404. | RAN (R1) and SOURCE (`src/main/sharing/sessions.ts:880-887`, `src/main/pocket/routes.ts:914`) | STANDING |
| M4 | A Sessions join lists only while its tab is open on the joining Mac (`listsNow` = `open`); closing the tab closes its client and its list is empty. An Orchestrator join always lists. | RAN (the phone adversary, a tsx run over the parent's `sessions.ts`) and SOURCE (`sessions.ts:497`) | STANDING; it moved the design (section 5). |
| M5 | The joined rows carry `machine.label` = the owner's From (the first label of his door's public name, his choice), `machine.shared.level`, and the agent `sharedAgentOf` held; at 0.123.0 a default share reaches Claude Code, Codex and the shell (the spec step's world listed all three). | RAN (spec step section 6) and SOURCE (`sessions.ts:800-858`) | STANDING |

### 3.2 A word asks for the joins

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| M6 | A door that answers joined rows only to a request carrying a new word leaves every request without it identical to the parent's: 6 sessions shapes and blocked compared equal, `at` zeroed. | RAN (R2) | STANDING; widened by the spec step to 230 answers (section 6). |
| M7 | With the word, the joined rows group under the project's name with the owner's From as the machine label, End none, no Rename; a waiting shared row is in `/v1/blocked` with no question and an age from when the joining Mac first saw it. | RAN (R2) | STANDING (A4 reproduced the group). |
| M8 | Rows must come from the joins alone: `sharedSessions()` appends the way back's rows, and `sharedTargetOf` falls back to the way back for any `share:` id whose hex is not a join. | RAN (A2: a way-back id the phone was never shown took `keys 200 done` and relayed; with the way back listing, the word listed it) and SOURCE (`sessions.ts:940-950`) | The investigator's "relay through `sharedTargetOf`" FELL. |
| M9 | `sharedTargetOf` resolves an owner id that was never listed (`a:b:c` included) to a client, so every made-up id would become a request at the owner's door. | RAN (the phone adversary) | FELL as a resolver for the phone; the relay resolves only an id in the join's current list. |
| M10 | A Mac held to his door (a scoped device) asking for the relay facts gets no shared row and no relay: `sessionInScope` requires `machine === undefined`. | RAN (A3: rows `[]`, screen 404, 0 relays) | STANDING, only while shared rows reach the composers through a path the scope filters. The spec keeps the relay on the phone's path alone. |
| M11 | A shared id fits the phone's id grammar only when its owner id does: `share:<16 hex>:` is 23 characters, real owner ids are UUIDs (59 in all), but the client accepts owner ids up to 128, so a shared id can reach 151, past the phone's and the writes' 128. | RAN (the investigator measured 33 to 35 over fixture ids; the adversary built 151 at the parent) and SOURCE (`client.ts:1040`, `writes.ts:208`, `Contract.swift:441`) | STANDING; a row whose id does not hold is not listed. |
| M12 | A group drawn `{label p1, machine mac}` for a join reads exactly like the joining Mac's own `p1` on a machine of its own labelled `mac`, and From is the owner's own choice. | RAN (A4) | STANDING; a shared row and group carry the level as a mark. |

### 3.3 The relay

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| M13 | Reads relay through the join's client with the owner's door deciding scope: screen, scrollback and the session page answer for an in-scope row; an out-of-scope row is not listed. | RAN (R3) | STANDING |
| M14 | The owner's screen answer says `typable: true` at Read: `typable` and `pages` describe the session, not the device (Phase 377 SPEC §14 Q4). A relay that passes them through raises the phone's keyboard on a Read share; it must narrow `typable`, `paste` and `pages` at Read, as `SharedPane.tsx:202,229` does. | RAN (R3) and SOURCE (`device-routes.ts` header) | STANDING |
| M15 | At Read a relayed write is refused by the owner (404, "<From> did not take it. Nothing was done."); at Read and write keys, paste, say and choose each reached the owner's verb once; a phone replay of the same write id answered from the joining Mac's ledger byte for byte with no second send. | RAN (R4, R5, 5 of 5) | STANDING |
| M16 | A press survives the relay only when the relayed page carries the owner's choices, because `replyOf` keeps only markers of the choices the answer draws. Fed the owner's question and choices, the page offered 1 and 2 and `canSay`; with none, nothing. | RAN (R3, R5) and SOURCE (`routes.ts:702`) | STANDING |
| M17 | The relay adds under 1 ms: loopback p50 screen 0.4 direct and 0.5 relayed, keys 0.4 and 0.5, page 0.4 and 0.5 ms; at 150 ms each way, 303.6 and 304.1, 303.5 and 303.7, 304.2 and 303.7 ms; a held change reached the phone 152.5 ms p50 after the owner's screen moved. | RAN (R7, n = 20 a cell, load 72 to 121) | STANDING for the phone; the window's cost is M18. |
| M18 | **THE WINDOW STARVES.** A relayed held poll takes one of the client's two held slots (`SHARE_POLLS_MAX` 2), so a window pane's next held poll queues behind a quiet hold of up to 10 s. Window pane change latency: today 1.4, 0.7, 0.9, 1.1 ms; with the phone's Terminal open 0.9, 7488, 1.3, 9966, 6.6, 9972, 4.3, 9968, 3.8 ms, 4 of 9 past 7 s. A second measure: a second pane's first picture 31 ms today, 9,980 ms with one relayed poll held on another session. | RAN (A1, shipping client and door, load 17 to 14, 61.9 s; the phone adversary over the parent's client, load 180) | The investigator's "relay the held poll" FELL: a regression against today. |
| M19 | A bound on the relay (12 s) answers the phone but cannot cancel `ShareClient.screen`, which has no cancel path, so the orphan poll keeps its slot: after the phone stopped, the next window change took 9,466 ms. | RAN (A1) and SOURCE (`client.ts:1332-1360`) | The bound as the fix FELL. The relay reads UNHELD and takes no slot. |
| M20 | Unbounded, a relayed held poll of a third session waited 19,701 ms behind the window's two holds, past the door's `ANSWER_TIMEOUT_MS` (15,000), which the door answers 404 and the phone reads as gone; bounded at 12 s it answered at 12,000 ms. An unheld read waited 9,701 ms behind the window's holds. `SHARE_REQUEST_MS` is 20,000. | RAN (R6b, R6) and SOURCE (`door/limits.ts:35`, `client.ts:222`) | STANDING; every relay answers well inside 15 s. |
| M21 | Phone and window asking the same session at the same revision share one owner poll; lines to the owner stayed at 3 at most. | RAN (R6, A1: lines peak 3, polls peak 2) | STANDING |
| M22 | A join that goes away: owner door off, rows stay listed with their last words and stay in blocked, screen `unreachable`, keys "<From> is not answering. Nothing was sent."; owner Remove, the same list and keys "failed … It may not have been done." though nothing was delivered; Leave, rows gone, screen 404, keys "Session not found.". | RAN (R8) | STANDING |
| M23 | Nonce budget: "phone 24 a second plus the window, 2,880 nonces in 60 s, under 4,096". | INFERRED | FELL: the verifier keeps a request's nonce for the 120 s a skewed clock allows (`pairing.ts:2750-2757`), so 4,096 holds about 34 requests a second for one device, and phone plus an equal window is past it. The relay is capped instead (section 5). |
| M24 | The client has no `/v1/turns` read, so Catch Me Up's conversation for a shared row has no source; the window shows none either. | SOURCE (`client.ts`, no turns method) | STANDING; the conversation stays on the owner's Mac. |

## 4. The phone side

| # | Claim | Mark | Attack |
| --- | --- | --- | --- |
| P1 | Every action on a session is drawn from the Mac's offers: End from `end`, Rename from `rename`, Remove from `removeConfirm`, press and message from `reply`, the Terminal from `screen`, typing from `typable`, paste from `paste`, pages from `pages`, Start from `start`. A shared row with none of them shows none, on build 13 and 14 alike. | SOURCE (`Contract.swift:168-211, 961-1022, 1936-2001`; `SessionScreen.swift:447-532`; `ListScreen.swift:628`; `ScreenKeys.swift:155-210`) | STANDING |
| P2 | A 0.123.0 Mac refuses any sixth `/v1/sessions` parameter: `readSessionsQuery` answers `parameter`, the route null, the phone gets 404 and builds 13 and 14 route it to the older-Mac face. | SOURCE (`routes.ts:899, 969-977`; `SessionsScreen.swift:446-467`) and RAN (the adversary through the parent's shipping listener and the hostile client, 427 of the client's own arms passing: `?with=shared`, `?show=all&with=shared` and `?with=` each 404 with 0 bytes, load 60) | STANDING: build 14 must ask once more without the word. |
| P3 | A 0.123.0 Mac answers `/v1/blocked?<anything>` as `/v1/blocked`: the route is matched by its path and `blocked(phoneId)` never reads the query. | SOURCE (`door/table.ts:174-176`, `door/listener.ts:644`, `ipc.ts:1155-1156`) and RAN (the adversary: `?with=shared`, `?with=` and `?with=shared&with=shared` each 200, 1,595 bytes, the bodies' hash equal to plain `/v1/blocked` once the clock is taken out) | STANDING |
| P4 | `/v1/blocked?` with a bare `?` answers 404 at 0.123.0: the signed target keeps the `?` and the door forwards `pathname + search` without it. A build 14 target never ends in a bare `?`. | RAN (the adversary) | STANDING |
| P5 | Asking once more without the word and then "stop sending it for that model's life" strands him: a Mac updated to 0.124.0 while the app is open is never asked with the word again until the app is killed, which is the recovery `probe:p316`'s `sessions-older-mac-recovers` arm exists to prove. | SOURCE (`SessionsScreen.swift:446-467`) | The latch FELL; the word is asked on every fresh load and pull. |
| P6 | End these lets a person select any row, and a selected row whose `end` is `none` is named "already ended" in the skip line, so a live shared row would be called ended. | SOURCE (`EndBatch.swift:65-69, 153-157, 251`; `ListScreen.swift:643-648`) | STANDING: a shared row is never selectable. |
| P7 | No Sessions row draws an agent mark for any session; `AgentMark` is drawn by `StartSheet.swift:257` alone, and the agent reaches a row as text (`agentLabel` on Needs input rows and the session header). | SOURCE (grep) | STANDING: no row gains a mark in this phase. |
| P8 | A session elsewhere is drawn with its machine label in `MachineBadge` on the group header and the row, so a shared group is drawn under the owner's From with no new view. | SOURCE (`Pieces.swift:278-294`, `SessionsScreen.swift:1073-1076`, `ListScreen.swift:604-607`, `SessionScreen.swift:396, 846`) | STANDING, with M12: a level mark beside it. |
| P9 | At Read the phone, told `typable: false`, says `Keys cannot reach this session now.` (`Copy.screenCannotType`), which reads as if it were temporary. | SOURCE (`Screen.swift:522-538`, `Copy.swift:671`) | STANDING: at Read it says the Mac's own read-only line. |
| P10 | `gate:onlyadd`'s Swift reader takes an optional closed word appended as `if let x = query.y { target += "&n=\(queryValue(x.rawValue))" }`, and refuses a static target that holds a query and an appended piece that does not begin with `&`. | SOURCE (`build/p33311/swift-wire.mjs:1700-1730, 1755-1790`) | STANDING: `/v1/blocked?with=shared` needs the reader to take one more shape. |
| P11 | The build 13 pins: `PHONE_BUILD` `'13'` and its not-uploaded fixtures at 14; six `CURRENT_PROJECT_VERSION = 13` lines in `project.pbxproj`; `SettingsTests`' `1.0.0 (13)`; `FROZEN_SETS_FLOOR` 4. | SOURCE | It FELL as a complete list: `build/p316/ablation-ios.mjs:1510, 1860, 3735` each replace `CURRENT_PROJECT_VERSION = 13;`. |
| P12 | These move on purpose with the word: `conformance:ios` (aa4) `SESSIONS_QUERY_ORDER` gains a sixth name; `ablation:p316`'s aa arms built over `sessionsTarget`; `SampleBook` keys its answers by the query and `build/p3333/sample.mjs --check` spells queries as `sessionsTarget` does. | INFERRED (from `build/conformance-ios.mjs:7358, 7695-7737`, `SampleBook.swift:98-145`, `sample.mjs:248-266`) | STANDING, not run over a draft. |
| P13 | The `asked` echo must stay byte-identical for a request without the word: no `"with": null`. | INFERRED (build 13's decoder and every frozen answer) | STANDING |
| P14 | Shared ids percent-encode as the phone encodes every id; only `Alerts.isSessionId` refuses `:`, and no alert names a shared session. | SOURCE (`DoorClient.swift:496-514`, `Alerts.swift:178-185`) | STANDING |
| P15 | 14 of the app's suites at `7134f358` (Sessions, DoorContract, End, ScreensModel, TerminalRoute, TerminalMenu, Rename, Remove, SampleReader, Copy, DoorFrozen, DoorClient, Macs, ScreenDecode): 327 tests, 324 passed; the one failure (`MacsTests.testAFifthMacIsRefusedAsTheCodeIsRead`, keychain -34018) is the unsigned build's, not a defect. | RAN (`build-for-testing` 29 s at load 49 to 40; `test-without-building` on one iPhone 16 Pro, iOS 26.3.1, from `withSimulator`, 52 s, load 128 to 199) | STANDING as a baseline only: `test:ios` as a whole was not run (it archives). |

## 5. What the attacks changed, bound

1. **The relay reads UNHELD.** A phone's relayed screen read never takes, waits for or shares a held poll slot of the
   client (M18, M19). It is one read with no `since`, at most once a second per session; the joining Mac holds the
   phone's poll itself (up to 10 s) by reading the owner again, and answers `unchanged` when nothing moved. Proved by
   A1's own measure: window pane change latency with the phone's Terminal open equals today's within one relay read.
2. **Every relayed answer leaves inside the door's 15 s** (M20): reads by 10 s, writes by 12 s. A write past its bound
   is answered `failed`, "it may not have been done", and never sent again.
3. **One resolver, joins only, ids listed now** (M8, M9, M10): an id is relayed only when it names an open join (or an
   Orchestrator join) whose CURRENT list holds that owner id, asked again after every await; never `sharedTargetOf`'s
   way-back arm; rows from the joins alone, never `sharedSessions()`. Only a phone, never a held device or a peer.
4. **The word is asked on every load and pull** (P5), and once more without it only when a read with it was refused.
5. **Closed tabs** (M4): the phone shows what the Mac lists, so a Sessions join whose tab is closed lists nothing.
   His to change (spec §15 Q1).
6. **No conversation** (M24): a shared row's Catch Me Up says the conversation is on another machine, as the window.
7. **The echo only when asked** (P13), and a target never ends in a bare `?` (P4).
8. **A shared mark** (M12, P8): every shared row and group carries the owner's level, drawn with the Mac's own chip
   words beside the From badge.
9. **No row past 128** (M11), and **a cap on the relay** (M23): one relayed read in flight per join, at least 250 ms
   apart, so at most 4 a second from a phone, about 480 in the verifier's 120 s.
10. **`ablation-ios.mjs`'s three pbxproj arms move to 14** (P11).

## 6. The parent, recorded by the spec step

`build/p381/joiner-phone-at.mts` (the spec step's recorder) composes the joining Mac's door as `capabilities.ts` and
`ipc.ts` compose it at a tree, over a shipping owner door and a real join, and hands it: every request of the four
frozen sets (194), and a build 13 phone's reads with a join present (27 Show x Group x Sort, agent and machine filters,
`/v1/blocked` with and without parameters the parent ignores, the joiner's own reads and a write, a made-up id). 230
answers, the SAME bucket, sha256 `7f242f3e8eab94b0512a1728325a2535effcf606bcbab72be735056c25696054`, equal over three
runs at `ada77a9a` and at `7134f358` before any change (load 5). The 68 requests Phase 381 moves on purpose are kept
beside them, the MOVES bucket: at the parent the word on `/v1/sessions` answers 404, every shared, way-back and
made-up id's read answers 404, and every one of their writes reached the joining Mac's own verbs and none the owner.

## 7. What is not known

- No Electron run of 0.123.0 with a phone paired to the joining Mac: `probe:p378` has no phone there. The parent claims
  rest on the shipping modules composed as `capabilities.ts` composes them.
- An Orchestrator join was not driven live; its rows were shown filtered by prefix only.
- Whether `gate:onlyadd`, `conformance:pocket` and `conformance:ios` take the word: not run over a draft.
- A relayed write whose owner answer comes after 15 s: not measured.
- Real Funnel between two Macs: only loopback and a 150 ms each-way relay were measured.
- The nonce cap is arithmetic; the device's real rate under the relay is the probe's to measure.

## 8. Questions for him, with defaults (carried into the spec's §15)

1. A Sessions join shows on the phone while its tab is open on the Mac. Default: yes, the phone sees what the Mac lists.
2. The way back (his Mac reading a second Mac's sessions back) is not a join and is not listed. Default: yes.
3. No agent mark on a row (none has one today); the agent's name where the phone already draws it. Default: yes.
4. The phone's Terminal on a shared session updates at most once a second. Default: yes.
5. No Allow on his door for the word: the phone reaches only what his Mac already shows. Default: yes.

## 9. Evidence

- The Mac investigator: a `cp -Rc` copy of the tree at `scratch/p381/research-mac/tree` with one vitest file, two runs,
  exit 0 (93.4 s at load 62.5; 126.3 s at load 72 rising to 121), readings in `r381.jsonl`.
- Its adversary: `scratch/p381/attack-mac/`, the same preamble with arms A1 to A4, exit 0, 61.9 s at load 17.5 to 13.9.
- The phone investigator: `build-for-testing` Debug, `CODE_SIGNING_ALLOWED=NO`, exit 0 in 29 s; `test-without-building`
  on one iPhone 16 Pro, iOS 26.3.1, from `withSimulator`; 0 `p316-` devices after; the lock released.
- Its adversary: `scratch/p381/attack-phone/`: a copy of `build/p313/hostile-client.mts` pointed at the parent (exit 0,
  31 s, load 60), two tsx scripts over the parent's `sessions.ts` and `client.ts` (exit 0; one at load 157 to 180).
- The spec step: `scratch/p381/spec/joiner-phone-at.mts`, three runs (two at `ada77a9a`, one at `7134f358`), exit 0,
  under a second each, load 5.
