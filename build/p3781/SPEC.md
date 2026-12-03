# Phase 378.1 — "it probably just makes sense to release it if so" — Shared Projects, Sessions: a joining Mac draws no name it cannot trust — SPEC

Written by the spec step on 2026-12-02 in `/private/var/tmp/tortie-wt/wt-p3781`, a detached worktree at origin/main
`f298a887` (its code is `52545d27`'s). **`git diff f298a887` in the worktree must be exactly Phase 378.1's delta**, this
file included. The parent is `/private/var/tmp/tortie-wt/wt-p3781-parent` (`f298a887`, built by the main session:
`scratch/p3781/main/build.log` ends `exit 0`, read by this step); nobody edits or installs anything in it. Phase 379 runs
beside it in `wt-p379` and `wt-p379-parent`: never touched.

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
378.1" whole (the charter: the security review of `52545d27`, MEDIUM, and his words of 2 December 2026, "did u test
everything? it probably just makes sense to release it if so"); then "## Phase 378" and `build/p378/SPEC.md` (D29 to
D41 and §As built), corrected only where a measurement here says otherwise. His standing rulings: **no regression
against today** (a scenario worse than the parent is a defect: fix it or drop the part, and name which); just enough
words; no tmux vocabulary on screen; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(sharing): hold every name from another Mac's door to the name rule` (the entry's) |
| First body line | `Phase 378.1: a joining Mac draws no bidi or control character from the other Mac's names` (the entry's) |
| Semver | **None of its own.** It fixes Phase 378's unreleased item (the entry's) |
| Lane | Build: Spec → Build (ONE builder) → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2, with a hostile fixture and an attack** (the entry's): nothing changes for a person who is not attacked and no state moves. The gates, ONE app run (`probe:p378` beside the parent), and two independent methods: a hostile door of the verifier's own, and an attack on the rule (§8) |
| The cure | On the Mac that JOINS, in main, before anything is stored or handed to the window: every NAME a door sends (the project's label, each row's name, the session page's name) is trimmed, cut to 120 units at a whole character and passes `sessionNameRefusal`, or is not used (the project keeps its name, a row keeps its last good name or reads `A session`); the session page reaches the window as its name and its reply offer alone; the three door SENTENCES the strip draws are written out by the house's own `visibleName`; a stored name is held again when the joins file is read. The renderer, the door and the phone do not change |
| Menus | **None.** No row added, renamed or removed |
| Contract | **Does not move.** `sharing:session`'s answer TYPE narrows in `src/shared/ipc/sharing.ts` (D5); the inventory records channel names only, so `docs/audits/contract-baseline.txt` stays byte for byte (`gate:contract`). No env name, key, schema line or smoke mode |
| `HELPER_USER_FLOOR` | **Unchanged (199).** No probe is added; the spec step's two scratch scripts are not committed |
| CHANGELOG | **None** in this commit: the follow-up adds this commit's link beside `52545d27` on Phase 378's one item |

## 0. The hard rules (the builder, every verifier, the fixer, the reverifier)

The brief's rules bind whole: no commit, stage or stash anywhere; `/Users/gdc/gmux` and `/Users/gdc/runstory` read
only; no `npm install`/`ci`, no dependency moves; every command that starts no Electron and needs no `/bin/ps` under
`zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"`, the rest outside it with HOME and ZDOTDIR in scratch,
`HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, never under `sandbox-exec`; his
histories stat'd (`stat -f '%z %m'`) before and after every run, and a move across a run of yours means start nothing
for three minutes and stat again; no real agent, key, network, ssh, second Mac or `gh`; no LaunchServices, `open` or
Apple Event; `-L gmux` only in `build/electron-run.mjs`'s census; end only pids you started, re-read by
`ps -p <pid> -o command=` before the signal; never stop his Tortie (a bare `Tortie`, pid 802 tonight); his live
profile, keychain, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, conversation stores and crash reports never opened;
every Electron through `build/electron-run.mjs` inside `build/harness-socket.mjs` under a lock slot
(`zsh /private/var/tmp/tortie-ops/lock.sh try p3781-<role>`, released in a trap); `uptime` before each heavy command and
wait while the 1-minute load is above 150; `df -h /` before a build (under 8 GB, stop); the Electron count once at the end
with CLAUDE.md's command. Scratch is `/private/var/tmp/tortie-wt/scratch/p3781/<role>/`. THE REPOSITORY IS PUBLIC:
"he", "the second person", no names, no host name of his machines; every fixture name and path is invented.

## 0.1 What the parent does, run rather than read (each binds)

1. **The shipping joining client, driven through a hostile door of this step's own, at the parent** (`plant-at.mts`,
   §2): every planted name is accepted, stored or merged RAW. `sessionsAnswerHolds` held the whole planted answer
   (`true`); `sharedSessions()` merged **35 of 35 rows, every name byte for byte as planted** — `deploy-\u202Edorp`, the
   five embeddings, overrides and pops, the four isolates, NUL, TAB, LF, CR, ESC with an SGR, DEL, NEL, U+009B, U+2028,
   U+2029, a lone high and a lone low half, a 1,000-unit name, an EMPTY name and a blank one. Every planted group label
   was written into the sealed joins file and became the tab's name and the Joined row's name: 10 sealed writes over 13
   label reads (the join's own write is the 11th), a label holding RLO, an isolate, LF, NUL, a lone half and a leading
   U+2028 each stored raw; a 300-unit label was cut to 256 by `slice` and then **rewrote `shared.json` on every read** (1
   write per read, twice), because the raw label never equals the stored cut (`sessions.ts:375-377`); an empty label
   kept the name before it (a blank one, by the same line, would be stored: its length is not 0). The session page
   reached the window with **8 raw keys** (`name`, `question`, `statusTitle`, `catchUp`, `lastAnswer`, `endConfirm`,
   `reply` with its `command`, `sessionId`), each holding its planted RLO, isolate, U+2028 or BEL (`ipc.ts:182-187`).
   The screen's and the page's `sentence` reached the window raw (`client.ts:756`, `:787` cap them at 1,000 units and
   look at nothing else), and a write's `sentence` reached it raw at **100,007 units** (`writeAnswerOf`, `client.ts:671`,
   checks only that it is a string). Two strings did NOT reach the window: a row's `question` (the merged session's keys
   are `agent, createdAt, cwd, id, machine, name, projectPath, recordAbsence, status, tmuxName`) and a row's
   `statusTitle` (`Failed (exit 1)\u202E` merged as `exited` with no exit code: `sharedStatusOf` reads it only as a key).
2. **What the renderer draws for those strings** (`draw/`, §2: Electron 45.3.4, Chromium 156, the parent's own
   download, a hidden window laying each string out as a text node, per UTF-16 unit, under `white-space: nowrap` as a
   tab's and a row's name are and under `normal`). RLO reverses: `deploy-\u202Edorp` draws **`deploy-prod`**,
   `p1-\u202Etceles` draws **`p1-select`**. RLM moves a neutral: `prod\u200F-21` draws `prod21-`. LF, CR and TAB draw as
   a space on ONE line (`claude-1\nclaude-2` reads `claude-1 claude-2`, one name that is two). U+2028 and U+2029 draw with
   a width and break no line in a text node. NUL, DEL, the bidi controls and U+FEFF draw with no width; ESC, U+0085,
   U+009B and a lone half draw with a width. **The native window title** (`document.title = "<project> · <session>"`,
   `src/renderer/app/App.tsx:146-167`) came back from main as the raw string byte for byte (`getTitle() === TITLE`), so
   macOS draws it in the title bar, the Window menu, Mission Control and the app switcher. At the parent the same raw
   name is the tab's `.ptab-name` text, its `aria-label` and its native menu row (`Titlebar.tsx:277`, `:292`, `:389`),
   the tab's tooltip (`:166`), the say line's label (`SharedPane.tsx:704`), and what every surface that draws a project's
   or a session's name from main's lists draws; the three sentences are the strip's whole text (`SharedStrip.tsx:104-105`,
   one `nowrap` line, `shared-pane.css:67-73`).
3. **An honest name can pass 120 units on the Mac that shares.** The New Session sheet's Name field has no `maxLength`
   (`CreateSessionModal.tsx:1381-1391`; only the inline rename has `maxLength={120}`, `InlinePanel.tsx:336`), a typed
   name that collides gets `-2` (`dedupedName`, `sessions-slice.ts:1181`), a group label is a tab's or a folder's own
   name, and the honest door cuts every name and label past 200 units only (`clipSessionText`, `routes.ts:999`,
   `POCKET_SESSIONS_CLIP_CHARS`). So a REFUSAL of a long name would draw a fallback where the parent drew the name (D2).
4. **The house already has a rule for untrusted text inside a sentence**: `visibleName` (`src/shared/visible-name.ts`,
   Phase 274.3) writes every character with no glyph of its own as `<U+XXXX>`. Run at the parent over the planted
   sentences (`sentence-check.mts`, §2) it leaves **0** units the name rule refuses, but for a lone half of a pair, which
   it passes (2 of 2 left); over the 21 string exports of `src/shared/screen-copy.ts` and `src/shared/reply-copy.ts`
   (the sentences an honest door sends the strip) it moves **0 of 21**.
5. **`conformance:pocket` RN9 names every caller of the rule** (`RN9_CALLERS`, `build/conformance-pocket.mjs:19560`):
   `pocket-writes.ts`, `invites.ts`, `pairing.ts`, `client.ts` (`sessionNameRefusal` only) and `link.ts`. A new caller
   anywhere else reads RN9 red; its five ablations (`RN9a` to `RN9e`, `build/ablation-p313.mjs:8696` to `:8745`) anchor on
   `src/shared/session-names.ts` and `core.ts`, which this phase does not touch.

## 1. The answer first

Three strings from a door are names: the sessions answer's first group label (the project's name), every row's name,
and the session page's name. Each passes ONE holder in `src/main/sharing/held-text.ts` before it is stored or handed to
the window: trimmed, cut to `SESSION_NAME_MAX_UNITS` at a whole character, trimmed again, and `sessionNameRefusal` must
answer null (D1, D2). A refused label leaves the project's name as it was, the link's name at first (D3); a refused row
name reads as the last good name this run held for that session, else `A session`, and every row stays listed (D4).
The session page reaches the window as `{ session: { sessionId, name, reply }, at }` and nothing else (D5). The three
door sentences the strip draws (the screen's, a page's, a write's) are written out by `visibleName`, a half pair made
U+FFFD first, and cut to 1,000 units (D6). A row's status title and question never reach the window, as at the parent
(D7). A name read back from the joins file is held again (D8). All of it in main, in `src/main/sharing/` (D9); the door,
the phone and the renderer do not change (D10).

## 2. What the spec step ran

Every command but the one Electron ran under the history block. Scripts and records are in
`/private/var/tmp/tortie-wt/scratch/p3781/spec/`: `plant-at.mts` (sha256 `aac695be…6e76`), `draw/app/main.cjs`
(`e0d3bcb9…92d6`) with `draw/run-draw.mjs` (`b87401c5…2b45`), `sentence-check.mts` (`30a4b1ea…0146`). The plant's
door is a node https server on 127.0.0.1 (TLS 1.3, an identity from the tree's own `tls.ensureDoorIdentity`, a client
certificate from its own `issueClientCertificate` over the key the presentation names, opened by its own
`openPresentationWith` under `SHARE_PAIRING_INFOS`) that verifies nothing and answers what the script says; the joining
side is the tree's `arrival`, `sessions`, `client` and `store`, unedited (a link pasted into the slot, `joinShared`,
then forced reads through `openSharedProject`), `electron` stubbed with a scratch userData and a reversible seal that
records every plaintext the joins file was sealed from, the client dialling loopback by the harness dial handed in as
the service's own environment (D33 of 378), a fixed label so his host name is never read.

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `df -h /` (21:50) | 0 | histories `740683 1796266062`, `23166 1790702242`; 84 GB free | load 5.1 |
| 2 | reads: `git log`, `git status`, `grep`, `sed`, `wc` over the files of §0.1 | 0 | the worktree clean at `f298a887`; the parent clean, built | — |
| 3 | `plant-at.mts` at the parent, first | 1 | the electron stub lacked `ipcMain.on` for `electron-log`; stub widened | 0.5 s, load 3.6 |
| 4 | `plant-at.mts` at the parent | 0 | §0.1 item 1 (record sha256 `a7d359c5…`, the tree's path in it) | 1.8 s, load 5.7 |
| 5 | the drawing measure: `lock.sh try p3781-spec` → `electron.lock`; `node build/harness-socket.mjs --fresh gmux-p3781d 'node …/draw/run-draw.mjs'` from the parent, outside the block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `env -i`); released by a trap | 0 | §0.1 item 2 (`draw-parent.json`, sha256 `29b92b2e…2228`); socket `gmux-p3781d-wt-p3781-par-56492`, no tmux started | 3 s, load 9.7 then 8.2 |
| 6 | the Electron count with CLAUDE.md's command | 0 | his Tortie (pid 802) and other apps' crash handlers only | — |
| 7 | `plant-at.mts` at the parent twice and at this worktree once, the record path-free | 0 ×3 | record sha256 `8e02f690…03f4`, 7,337 bytes, identical all three (file `plant-wt-p3781-parent.json`, `6c864399…ae41`) | about 2 s each, load 8.7 |
| 8 | `sentence-check.mts` at the parent | 0 | §0.1 item 4 (`sentence-check.json`, `40f3a86a…5f69`) | under 1 s |
| 9 | `escape-spec.cjs` over this file | 0 | 35 raw bidi controls, bidi marks, line marks and a combining acute written as `\uXXXX` text; 0 left. This file holds none of the characters it names; keep it so | under 1 s |

**His histories.** `~/.bash_history` read `23166 1790702242` throughout. `~/.zsh_history` moved three times during this
step, at 21:54:04 (+122 bytes), 22:04:10 (+124) and 22:04:16 (+93), each while only history-blocked commands of mine ran
or none (the block refuses any write to that file, so a write that succeeded was not one of them); it did **not** move
across any run of mine, the Electron run included (`741022 1796267056` before and after rows 5, 7 and 8). His.

## 3. The decisions

| # | Decision | Why | From |
| --- | --- | --- | --- |
| D1 | **Three strings from a door are names**: `groups[0].label` of the sessions answer (the one `readList` reads, `sessions.ts:369`), every row's `name` (`:497`), and the session page's `session.name`. Each passes `sharedNameOf` (D2) in main BEFORE it is stored (the sealed joins file, the in-memory list) or handed to the window. Nothing else a door sends is a name (a group's `folder` and `machine`, the answer's `agents` and `machines` choices: none is read) | the review's two lines; §0.1 items 1 and 2 | the entry, mechanism 1 |
| D2 | **The rule, and the cut before it.** `sharedNameOf(raw)`: not a string → null; `trimmedSessionName`; cut to `SESSION_NAME_MAX_UNITS` (120) UTF-16 units, one unit fewer when the last kept is a high half; `trimmedSessionName` again; `sessionNameRefusal(cut) === null` → `cut`, else null. **The name stored and drawn is that trimmed cut**, never the raw text that passed (`\u2028claude-9` holds as `claude-9`: ECMAScript's trim takes a leading U+2028, so the rule passes the raw text and storing it would keep the separator). A name refused only past unit 120 is cut, not refused | "passes `sessionNameRefusal` and its cap": the stored name never passes 120 units. The cut comes BEFORE the judge for no regression (§0.1 item 3): refusing a long honest name would draw `A session` where the parent drew the name; the precedent is `inviteNameOf` (`invites.ts:250-256`: cut by `cutUnits`, `:225-231`, then judge). No surface draws 120 units of a name (each truncates with an ellipsis) | the entry; no-regression ruling |
| D3 | **A refused label: the project keeps its name.** The stored name starts as the link's `n`, else its From (`sessions.ts:765`; both held at the link, `link.ts:313-329`). A read whose held label is null, or equal to the stored name, writes nothing; a held label that differs is written ONCE (`withJoin`), so a long or padded honest label writes once and never on every read (the parent: once per read, §0.1 item 1). `Listed.label` holds the held label | mechanism 2; the measured rewrite | the entry |
| D4 | **A refused row name: its last good name, else `A session`.** Main keeps, per shared session id, the last name `sharedNameOf` accepted for it this run (pruned with the row, as `firstSeen` is; a relaunch starts empty); a refused name reads as that name, or as `SHARE_SESSION_NAME_FALLBACK = 'A session'` when there is none. Every row the door lists stays listed with its status, and **a name is never the reason an answer is refused**: `sessionsAnswerHolds` stops judging a row's `name` and a group's `label` (their type and their 1,000-unit bound, `client.ts:808`, `:813`) and `sessionAnswerHolds` the page's `name` (`:825`), because a refused answer keeps the last list and hides every session the door adds; each is the holder's (D2), a non-string reading as refused, and the answer stays bounded by `DOOR_ANSWER_MAX_BYTES` (`client.ts:449`). The other shape checks do not move. `A session` follows `A Mac` (`SHARE_LABEL_FALLBACK`, `client.ts:150`; `POCKET_JOIN_LABEL_FALLBACK`): two words, true of every row it stands for. A door that sends `A session` itself gains nothing it could not send directly | mechanism 2 ("never an empty list, never a hidden session") | the entry; 378 D14's fallback |
| D5 | **The session page reaches the window as its name and its offer, nothing else.** `sharing:session` answers `SharedSessionPage = { session: { sessionId, name, reply? }, at }`: `sessionId` the window's own id; `name` = `sharedNameOf(page name)`, else the list's held name for that id (D4), else `A session`; `reply`, when the door sent one, a NEW object of exactly `question`, `mark`, `pressable` (copied, as `sessionAnswerHolds` held them, because `choose` echoes them byte for byte) and `canSay`, with `command: null`; `at` the door's when a finite number, else 0. Every other field of the door's page (`question`, `statusTitle`, `catchUp`, `lastAnswer`, `endConfirm`, `removeConfirm`, `handoff`, `activity`, `choices`, …) is dropped in main | the pane reads `answer?.session.reply` alone (`SharedPane.tsx:259-260`) and nothing reads `command` (grep); 8 raw keys reached the window at the parent; "before anything reaches the window, so a reload or a second window cannot see the raw string" | the entry, mechanism 1; the brief |
| D6 | **The sentences the joining Mac draws in its own chrome**, found by tracing every answer to the window: the screen answer's `sentence` (`SharedPane.tsx:318`), a scrollback page's (`grid-stream.ts:366` → `SharedPane.tsx:392`) and a write answer's (`key-map.ts:553`, `:688`, `:691`), each the strip's whole text. **The rule: `heldSentence`** = every half of a surrogate pair made U+FFFD (what the window draws for one anyway, §0.1 item 2), then `visibleName`, then cut to `SHARE_SENTENCE_MAX_UNITS` = 1,000 units at a whole character; null stays null. Applied in `client.ts`, the client's own reading of each answer (`writeAnswerOf`; `screen()` and `scrollback()` after their holds), so the window never receives the raw text. The strip is one `nowrap` line, so its drawing allows no line mark, and `visibleName` writes out LF, CR, TAB, U+2028 and U+2029 with every bidi control and C0 and C1 control | the house's rule for untrusted text in a sentence (Phase 274.3) and its helper, grepped before writing one; it drops nothing a door sent and moves 0 of the 21 honest sentences (§0.1 item 4), where refusing the answer would say "not answering" of a Mac that answered. The 1,000 is the screen's and the page's own cap, given to the write, which had none (100,007 units at the parent) | mechanism 3 |
| D7 | **Strings never drawn need no drawing rule; they are not handed over.** A row's `statusTitle` is read only as a key into main's own table (`sharedStatusOf`, `sessions.ts:161-187`), whose every output is a status word or a number (`exitCode` digits, `exitSignal` `[a-z0-9]`); a row's `question` is on no merged session. The held row keeps exactly `sessionId`, the held `name`, `statusDot`, `statusTitle` and `waiting`, and `drawnOf` reads it (so a question that moves with nothing else re-broadcasts no identical list). A write's `verb`, `write` and `reason` are never drawn (`reason` is compared with `'changed'`, `key-map.ts:686`) and stay as read. The screen's and a page's run text is the session's content, drawn cell by cell by the terminal (no reordering across cells) with every C0, DEL and C1 but TAB already refused (`rowHolds`, `client.ts:736-746`): not chrome, not this phase | the entry named "a row's status title, a waiting question" as drawn strings; the parent shows neither is (§0.1 item 1), so the spec says so and pins it (row G1) | mechanism 3, corrected by measurement |
| D8 | **A stored name is held again when the joins file is read.** `sharedJoinOf` (`store.ts:151`) reads `name` as `sharedNameOf(name)`; refused → the link's name recovered from the folder token (`<name> on <From>`, fixed at Join from the link's held name, `sessions.ts:776`): the token less ` on <From>` when it ends so, held by `sharedNameOf`; else the From. The row is never dropped for its name (its keys are the join). Nothing is written back | a joins file a `52545d27` build wrote holds raw labels (§0.1 item 1); his diagnostic build or a probe profile may hold one, and the tab draws `name` before any read | the brief ("before the store and before anything reaches the window") |
| D9 | **Where: main, `src/main/sharing/`, and nowhere else.** One new pure module, `held-text.ts`, holds `sharedNameOf`, `heldSentence` and the two constants; `sessions.ts` (D1, D3, D4, D5's composer), `store.ts` (D8), `client.ts` (D6) and `ipc.ts` (D5) call it. `src/shared/session-names.ts` (the phone's rule, its vectors and `NameRule` held to it) and `src/shared/visible-name.ts` do not change. No file under `src/renderer/` or `src/preload/` changes: the window only ever receives held text | the review's fix belongs where the strings arrive; one holder means one place to attack | the entry; the brief |
| D10 | **Nothing changes on the Mac that shares, and no phone byte moves.** No file under `src/main/pocket/`, `src/main/screen/`, `src/main/reply/` or `ios/`; the client sends exactly the requests it sent. `build/p378/phone-at.mts` at HEAD reproduces `build/p378/fixtures/parent-phone.json` byte for byte (sha256 `8fbea9fd…5888`, 3,168 bytes); `build/p377/answers-at.mts` reproduces `build/p377/fixtures/parent-answers.json` (`5ac53723…d445`); `gate:onlyadd` green with no freeze | mechanism 4 | the entry |
| D11 | **RN9's table gains the new caller.** `RN9_CALLERS` gains `src/main/sharing/held-text.ts` with `sessionNameRefusal` and `trimmedSessionName`; its comment and RN9's row text (`build/conformance-pocket.mjs:682`) and failure sentence name "the names a joining Mac takes from a door" beside Phase 378's four. No other rule moves; `RN9a` to `RN9e` still anchor | §0.1 item 5: without it RN9 reads red on the first call | `conformance:pocket` RN9 |
| D12 | **Stated, not fixed.** LRM, RLM and ALM (U+200E, U+200F, U+061C) and the zero-width characters pass the name rule, as they pass the phone's rename since Phase 349: RLM moves a neutral (`prod\u200F-21` draws `prod21-`) and reverses no run; widening the rule moves the phone's shared vectors and is not this phase. Look-alike letters and duplicate names pass, as on the Mac. An honest name holding a refused unit (a pasted tab or bidi mark, an externally renamed session, a folder so named) reads as its last good name or `A session` where the parent drew it raw: the rule cannot tell it from a hostile one, which is the phase. A sentence's visible words are the owner's, as 378 designed. A later honest sentence carrying a no-break space would draw it written out | each is a choice, said so a later round decides it on purpose | — |

## 4. The design, file by file

- **`src/main/sharing/held-text.ts`** (new, pure: imports `@shared/session-names` and `@shared/visible-name` only, no
  log call): `SHARE_SESSION_NAME_FALLBACK = 'A session'`, `SHARE_SENTENCE_MAX_UNITS = 1_000`, `sharedNameOf(raw:
  unknown): string | null` (D2), `heldSentence(raw: string | null): string | null` (D6). Its header states D2's cut and
  why, D6's rule and why, and D12.
- **`src/main/sharing/sessions.ts`**: `Listed.rows` becomes `readonly SharedRow[]` (`{ sessionId, name, statusDot,
  statusTitle, waiting }`, the name held by D4) and `Listed.label` the held label; `readList` builds both from the
  answer, reading a row's `name` and the label as `unknown` (the client no longer judges either, D4), then writes the
  store only when the held label is non-null and differs from the stored name (D3; the
  `slice(0, 256)` goes); a map of last good names beside `firstSeen`, pruned and reset with it; `sharedSessions()`
  reads `row.name` from the held row; new `sharedPageOf(sessionId, answer): SharedSessionPage` (D5). Header: a "Names
  (Phase 378.1)" paragraph.
- **`src/main/sharing/store.ts`**: `sharedJoinOf` holds `name` (D8). Header: one sentence.
- **`src/main/sharing/client.ts`**: `writeAnswerOf` answers `sentence: heldSentence(sentence)`; `screen()` and
  `scrollback()` map the held answer to `{ ...answer, sentence: heldSentence(answer.sentence) }` (inside the poll, so a
  shared poll is held once). `sessionsAnswerHolds` judges a row's `name` and a group's `label` no more, nor
  `sessionAnswerHolds` the page's `name` (D4: a name is held in `sessions.ts`, never by refusing the answer); every
  other check in both stays. Header's "held before the window sees it" section: the sentences and the names.
- **`src/main/sharing/ipc.ts`**: `sharing:session` answers `sharedPageOf(sessionId, answer)` (null as today).
- **`src/shared/ipc/sharing.ts`**: `SharedSessionPage` (exported), the `sharing:session` channel's `res`
  (`SharedSessionPage | null`) and `GmuxSharingExtras`'s `session(…)` (`Promise<SharedSessionPage | null>`); the
  preload (`src/preload/sharing.ts`) and the pane (`answer?.session.reply`) compile unchanged; the header's paragraph that says the door's answers "are
  carried through as the owner's door composed them" corrected (names held, the page narrowed, sentences written out).
  `SharedArrival`'s lines and `copyInviteLink`'s line do not move (ablation arms `SP3b`, `SP3c` anchor on them); no new
  member is named `link`, `url`, `ps`, `dk`, `dx`, `fp` or `secret` (SP3).

## 5. The hostile fixture (the builder writes it into the test; the verifier writes their own)

| Key | Planted | Class | Parent (measured) | HEAD as a row name | HEAD as the label |
| --- | --- | --- | --- | --- | --- |
| `rlo` | `deploy-\u202Edorp` | override | merged raw; draws `deploy-prod` | last good, else `A session` | kept |
| `lro` `rle` `lre` `pdf` | `a\u202Db`, `a\u202Bb`, `a\u202Ab`, `a\u202Cb` | override, embeddings, pop | raw | refused | kept |
| `lri` `rli` `fsi` `pdi` | `a\u2066b\u2069`, `a\u2067b\u2069`, `a\u2068b\u2069`, `a\u2069b` | isolates | raw | refused | kept |
| `nul` `tab` `lf` `cr` `esc` | `a\u0000b`, `a\tb`, `claude-1\nclaude-2`, `a\rb`, `a\u001b[31mb` | C0 | raw; LF draws one line | refused | kept |
| `del` `nel` `csi8` | `a\u007fb`, `a\u0085b`, `a\u009bb` | DEL, C1 | raw | refused | kept |
| `ls` `ps` | `claude-1\u2028claude-2`, `a\u2029b` | line marks | raw | refused | kept |
| `high` `low` | `a\ud800b`, `a\udc00b` | half pairs | raw | refused | kept |
| `empty` `blank` | the empty string, three spaces | nothing left | an empty row name, a blank one | refused | kept (the parent kept an empty one) |
| `lead-ls` `lead-tab` | `\u2028claude-9`, `\tclaude-8` | trimmed away | stored raw | `claude-9`, `claude-8` | the trimmed text |
| `spaces` | `  spaced  ` | padded | stored raw | `spaced` | `spaced`, written once |
| `long130` `long1000` | 130 × `y`, 1,000 × `x` | long, honest-shaped | raw; a 300-unit label rewrote the store every read | its first 120 units | its first 120 units, written once |
| `pair-at-cut` | 119 × `a` + `🐈` | a pair across unit 120 | — | 119 × `a` | the same |
| `honest` `cjk` `emoji` | `claude-1`, `漢字のセッション`, `🐈 cat` | honest | raw | as planted | as planted |
| `rlm` | `prod\u200F-21` | passes (D12) | draws `prod21-` | as planted | as planted |
| question | `Allow \u202Eelif\u2028eteled?` on a waiting row | not drawn | on no merged session | on no merged session | — |
| status title | `Failed (exit 1)\u202E` | not drawn | merged `exited`, no code | the same | — |
| page | name `page-\u202Eeman`, and RLO, an isolate, U+2028, BEL, NEL in `question`, `statusTitle`, `catchUp`, `lastAnswer`, `endConfirm`, `reply.command`, plus an unknown key in `reply` | | 8 raw keys to the window | `{ session: { sessionId, name, reply }, at }`, name the list's | — |
| sentences | screen `Tortie cannot\u202E reach\u2028this\u0007 session.`; page `Busy \u2067reading\u2069\u0085now`; write `Typed\u202E\u2028` + 100,000 × `z` | | raw; 100,007 units | written out, ≤ 1,000 units | — |

## 6. The rows: `src/main/sharing/__tests__/p3781-held-names.test.ts` (new)

Every title BEGINS with its row id; each is shown red under its own ablation (the builder's own, the file restored by
sha256 after each). The door rows run the shipping client through a hostile door of the test's own, built as §2's plant
(node https on 127.0.0.1, TLS 1.3, the tree's `ensureDoorIdentity`, `issueClientCertificate` and `openPresentationWith`;
`electron`, `../../typed-ipc`, `../../typed-events` and `../../log` mocked as `p378-client.test.ts` mocks them, the
seal recording every plaintext of the joins file), a link pasted into the slot, `joinShared`, forced reads by
`openSharedProject`. A "refused unit" is checked by asking the name rule of each code unit (as `sentence-check.mts`
does), never by a second spelling of its table. Every planted string is written in the source as `\u` escapes, never
as the raw character, so the test file holds no bidi control or line mark of its own.

| Row | Holds | Red without it |
| --- | --- | --- |
| N1 | `sharedNameOf` over §5: each refused class null; each honest one as §5 says; a non-string null | the holder answering the raw string |
| N2 | The cut: 200 honest units → the first 120; 1,000 → 120; `pair-at-cut` → 119 × `a` | (a) a name over 120 refused (null); (b) no cut (200 units back); (c) the cut without the pair step (null for `pair-at-cut`) |
| N3 | The trimmed cut is what comes back: `lead-ls` → `claude-9`, `lead-tab` → `claude-8`, `spaces` → `spaced` | the raw text answered once the rule passes |
| S1 | `heldSentence`: §5's three sentences written out (`<U+202E>`, `<U+2028>`, `<U+0007>`, `<U+2067>`, `<U+0085>`), no refused unit left, a half pair U+FFFD, at most 1,000 units; null stays null | (a) identity; (b) no half-pair step (the half case red); (c) no cut |
| S2 | Every honest sentence unchanged byte for byte: each string export of `src/shared/screen-copy.ts` and `src/shared/reply-copy.ts`, `SHARE_WRITE_NOT_SENT`, `SHARE_WRITE_NO_ANSWER` and `SHARE_WRITE_NOT_TAKEN` over `mac`, `JOIN_LINK_SENTENCES` | a holder that escapes every unit past ASCII (`’` moves) |
| R1 | Door: every planted row listed (count equal to the door's rows), each name held or `A session`, each status the parent's | no hold in `readList` (row names raw) |
| R2 | Door: a row named `claude-7` then a refused name keeps `claude-7`; a row refused from its first read reads `A session`; named `claude-8` later reads `claude-8` | no last-good map (the fallback replaces `claude-7`) |
| R3 | Door: an answer holding a row named by 5,000 units, a row whose `name` is the number `42`, and a group label of 5,000 units is held: every row listed (the first cut to 120 units, the second `A session`), the label cut to 120 and written once; a page whose `name` is 5,000 units still answers its offer | the parent's bounds in `sessionsAnswerHolds` and `sessionAnswerHolds` (the answer refused, the new rows hidden, the offer not read) |
| L1 | Door: a refused label keeps `p1` (the link's `n`) with 0 sealed writes; `Project Two` → 1 write; refused again → `Project Two`, 0 writes; no sealed plaintext ever holds a refused unit | no label hold |
| L2 | Door: a 300-unit label read three times → 1 write in all (its first 120 units); `  spaced  ` read twice → 1 write (`spaced`) | the parent's comparison of the raw label (a write every read) |
| L3 | Door: a link with no `n` keeps the From under a refused label | no label hold |
| P1 | The registrar's `sharing:session` handler over the hostile page: the answer's keys are exactly `session.{sessionId,name,reply}` and `at`; the name is the list's held name for that id (`A session` when it holds none); `reply` holds the door's `question`, `mark`, `pressable` byte for byte, `canSay`, `command: null` and not the unknown key; no refused unit anywhere in it | the handler passing the page through (the parent's spread) |
| W1 | Door: `client.screen`, `client.scrollback` and `client.keys` answer the held sentence (written out, ≤ 1,000 units), the write's `outcome` and `reason` as the door sent them | `heldSentence` dropped at each of the three sites: three ablations, each red alone |
| K1 | `sharedJoinOf` over sealed rows: a hostile `name` reads as the token's link name (`p1` from `p1 on mac`); with a token that does not end in ` on <From>`, as the From; a 256-unit stored name as its first 120 units; an honest name unchanged; the row kept | no read hold |
| G1 | Door, the whole hostile world (rows, labels, page, the three sentences): every string main hands the window (`sharedProjects()`, `sharedSessions()`, `sharedJoins()`, every `sharing:joins` broadcast, P1's answer, W1's three answers) holds no refused unit and no text of the planted question or status title | `sharedSessions()` spreading the door's row into the session (`...row`), the shape a later round reaches for |
| H1 | Door, honest: names `name-s-claude-p1`, `Fix-Tests`, `cafe\u0301` (decomposed), `漢字のセッション` and `🐈 cat`, the label `p1` then `Project Two`, an honest screen, page and write: every name and the label as the door sent them, one write (for `Project Two`), the page's offer as sent, `sentence: null` | a holder that normalises (`.normalize('NFC')`: `cafe\u0301` moves) or lowercases (`Fix-Tests` moves) |

## 7. The gates the builder runs (each with exit code, time and load; one heavy command at a time)

1. `npm run typecheck`.
2. `node node_modules/vitest/vitest.mjs run src/main/sharing src/renderer/sharing src/main/pocket` (every `p378-*` row
   stays green, `p378-client.test.ts` C1 to C9 among them).
3. `npm run conformance:pocket` (RN9 with the new caller; SP3 over the narrowed type), `npm run
   conformance:pocket:hostile`, `npm run conformance:terminal`.
4. `node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.node.json build/p378/phone-at.mts $PWD <out>` and `cmp
   <out> build/p378/fixtures/parent-phone.json`; `build/p377/answers-at.mts` the same against
   `build/p377/fixtures/parent-answers.json`.
5. `P313_ONLY=RN9a,RN9b,RN9c,RN9d,RN9e npm run ablation:p313` (`P313_SCRATCH` in scratch): 5 of 5 red on RN9.
6. `npm run build` (`gate:contract` byte for byte, `gate:onlyadd` with no freeze, `gate:electron` 199 against 199).
7. `npm test` (the four `/bin/ps` and symlinked-`TMPDIR` files outside the block, named, as 378's integrator ran them).
8. Each row of §6 shown red under its ablation; `git diff --stat f298a887`; the Electron count; the histories.

## 8. The proof for the verifier (Tier 2)

- **The gates once**, to catch a red one: §7 items 1 to 4 and 6, 7.
- **The one app run**: `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3781-parent npm run probe:p378` under the
  lock, outside the block (scratch HOME and ZDOTDIR): every arm passes, as at the parent (§As built of 378: 15 of 15).
  It drives the honest owner and joiner: the no-regression run.
- **Independent method 1, a hostile door of the verifier's own** (not §6's, not §2's): through the SHIPPING client at
  HEAD, and at the parent for the measurement (the spec step's `plant-at.mts` is one parent recorder it may also run):
  nothing it sends reaches the sealed joins file, the merged lists, a broadcast or any answer the window receives with a
  unit the name rule refuses, and an honest name and an honest sentence come back as the parent's.
- **Independent method 2, an attack on the rule**: look for a door string that reaches the window or the store unheld
  (a second group, a row field the merge reads, `at`, a reply key, a stored field, a reload over a joins file a parent
  build wrote, a fallback a door can make read as another row), and for a unit or a cut the holder misses (the pair at
  unit 120, a refused unit past it, combining marks across the cut, a name that is all trimmed space). Optional: the
  drawing measure of §0.1 item 2 over the HEAD window's own strings.

## 9. The one builder's files

| Files | What |
| --- | --- |
| `src/main/sharing/held-text.ts` (new) | D2, D6, the constants |
| `src/main/sharing/sessions.ts` | D1, D3, D4, D5's composer, D7's held row |
| `src/main/sharing/store.ts` | D8 |
| `src/main/sharing/client.ts` | D6's three sites |
| `src/main/sharing/ipc.ts` | D5 |
| `src/shared/ipc/sharing.ts` | `SharedSessionPage`, the two types, the header |
| `src/main/sharing/__tests__/p3781-held-names.test.ts` (new) | §6 |
| `build/conformance-pocket.mjs` | D11 |
| `CLAUDE.md` | the `conformance:pocket` row: `src/main/sharing/held-text.ts` among its Touching paths, and one clause, "since Phase 378.1 RN9 names `src/main/sharing/held-text.ts`, where a joining Mac holds every name a door sends" |
| this file | §As built, appended by the builder |

An existing `p378-*` row whose expectation moves is edited only to the new truth and named in the report. **Never
touched**: `src/shared/session-names.ts`, `src/shared/visible-name.ts`, anything under `src/main/pocket/`,
`src/main/screen/`, `src/main/reply/`, `src/renderer/`, `src/preload/`, `ios/`, `build/p378/`, `build/ablation-p313.mjs`,
`docs/audits/contract-baseline.txt`, `package.json`, `CHANGELOG.md`, `docs/BACKLOG.md`.

## 10. What is NOT in this phase

- The items carried into Phase 379: the session manager's End, Remove and Rename on a shared session, a write mark lost
  on reload, `targetOfRootKey`'s colon.
- Any change to the Mac that shares, a door's answer or a phone's bytes; any change to the renderer.
- A wider name rule (LRM, RLM, ALM, zero-width characters, look-alike letters): the phone's rule, D12.
- The screen's and a page's run text (the session's content), and a write answer's `verb`, `write` and `reason`
  shapes (never drawn).
- A page field no surface draws today (D5 drops it; a later phase that draws one adds its hold).
- A probe or a probe arm; the release (it follows on his word once this lands).

## §As built

Written by the builder on 2026-12-02, 22:27 to 23:10, in `/private/var/tmp/tortie-wt/wt-p3781` at `f298a887` plus
this phase's delta. Nothing was staged, committed or stashed; nothing was installed; the parent read clean at the end.
Every command but the four test files that need `/bin/ps` or a `TMPDIR` reached through a symlink, and the app run, ran
under the history block (`sb.sh`, `NPM_CONFIG_UPDATE_NOTIFIER=false`). Load is the 1-minute average. Scratch:
`/private/var/tmp/tortie-wt/scratch/p3781/builder/`.

### The files

`git diff --stat f298a887`: 7 tracked files, 244 lines in and 43 out, and 3 new (this file among them).

| File | What moved |
| --- | --- |
| `src/main/sharing/held-text.ts` (new, 145 lines) | `sharedNameOf` (D2), `heldSentence` (D6), `SHARE_SESSION_NAME_FALLBACK = 'A session'`, `SHARE_SENTENCE_MAX_UNITS = 1_000`. Pure; imports `@shared/session-names` and `@shared/visible-name` alone; no log call. Its header states D2's cut and why, D6's rule and why, the read bound (below) and D12 |
| `src/main/sharing/sessions.ts` | The held row (`SharedRow`, five fields, private) and `heldRowsOf` (D4, D7); the held label and the write only when it differs (D3, the `slice(0, 256)` gone); `lastGoodNames`, pruned where `firstSeen` is and cleared by the tests' reset; `drawnOf` reads no question; `sharedPageOf` (D5). Header: a "Names (Phase 378.1)" section |
| `src/main/sharing/store.ts` | `heldJoinNameOf` (D8); the row no longer dropped for its name. Header: one paragraph |
| `src/main/sharing/client.ts` | `heldSentence` at `writeAnswerOf`, inside `screen()`'s poll and in `scrollback()` (D6); `sessionsAnswerHolds` judges no row name and no group label and `sessionAnswerHolds` no page name (D4); every other shape check as it was. Header: one paragraph |
| `src/main/sharing/ipc.ts` | `sharing:session` answers `sharedPageOf(sessionId, answer)` (D5). Header: two sentences |
| `src/shared/ipc/sharing.ts` | `SharedReplyOffer` (`Omit<PocketReplyOffer, 'command'> & { command: null }`) and `SharedSessionPage`; the channel's `res` and the bridge's `session` narrowed; the header's paragraph corrected |
| `src/main/sharing/__tests__/p3781-held-names.test.ts` (new, 830 lines) | §6's rows and one more, S3 (below) |
| `build/conformance-pocket.mjs` | D11: `RN9_CALLERS` names `src/main/sharing/held-text.ts` with both functions; RN9's row text, its comment and its failure sentence name it; one header paragraph |
| `CLAUDE.md` | the `conformance:pocket` row: `src/main/sharing/held-text.ts` among its Touching paths, and the clause §9 gives |

No file §9 says is never touched moved (`git status`). No renderer, preload, door, phone or menu file; no contract line
(`gate:contract` byte for byte); no `package.json`, CHANGELOG or backlog line; `HELPER_USER_FLOOR` 199 against 199.

### What the builder decided beyond the spec, and why

1. **The sentence is read to its first 1,002 units, then written out** (`SENTENCE_READ_UNITS`, private). A write's
   sentence can be as long as the door's answer cap, 2 MiB, and `visibleName` over it held main's thread: 0.2 ms at
   1,000 units, 3.2 ms at 100,007 and 82.9 ms at 2,000,000 (`vn-cost.mts`, load 49.8). The bound never moves the
   answer: a character is written as itself or longer, so the first 1,000 units written come only from characters
   starting inside the first 1,000, and only a joiner looks past itself, one character, at most two units. Row S3
   holds it against an independent reference (`toWellFormed`, then `visibleName` over the whole, then the cut) over 59
   strings across the cut; the bound at 1,001 reddens S3 alone.
2. **The last good names are pruned where `firstSeen` is, in `sharedSessions()`**, as D4 says. A first draft also
   pruned per join in `readList`; no row could tell the two prunes apart, so it went. R2's last clause holds the prune
   (a session the door stopped listing that comes back refused reads `A session`).
3. **`SharedReplyOffer`'s `command` is typed `null`**, so the window's own type says the command never reaches it;
   the pane and the preload compile unchanged.
4. **D8 removes the parent's `isText(name, 256)` from the row's drop**: the row is never dropped for its name (K1b).
5. **The tools turn a `\u` escape of a character that is not a control into the raw character** (the Write and Edit
   tools and a Bash command line alike; a C0 or C1 control, DEL and a lone half stay as text). Every file this phase
   wrote was rewritten and then scanned by `escape-fix.cjs` (C0, DEL, C1, combining marks, U+061C, U+200B to U+200F,
   U+202A to U+202E, U+2066 to U+2069, U+2028, U+2029, U+00A0, U+FEFF, U+FFFD): 0 raw characters in each of them.
   `build/conformance-pocket.mjs` keeps the parent's own 2, at lines 17485 and 20757, which no line of this phase
   holds. A verifier writing a fixture through these tools meets the same thing.

### The rows, each shown red under its own ablation

`ablate.mjs` breaks one rule in a scratch copy (`abl/`: `src/`, `build/` and `ios/` cloned with `cp -Rc`, the configs,
`node_modules` linked), runs the new file there, and writes the file back checked by sha256; the worktree is never
written. Over the final tree: the control 17 of 17 green, **27 ablations, 27 red on the row that owns them**, 17 of 17
green after (42.4 s, load 18 to 22; the same red sets as the first run at 22:51).

| Ablation | Row | Red | Its red line |
| --- | --- | --- | --- |
| the holder answering the raw string | N1 | N1, N2, N3, K1, R1, R2, R3, L1, L2, L3, P1, G1 | rlo: expected `deploy-<U+202E>dorp` to be null |
| the rule asked before the cut (a name over 120 refused) | N2 | N1, N2, N3, K1, R1, R3, L2 | expected null to be `nnn…` |
| no cut | N2 | N1, N2, N3, K1, R1, R3, L2 | expected null to be `nnn…` |
| the cut without the pair step | N2 | N1, N2, S3, R1 | expected null to be `aaa…` |
| the raw text answered once the rule passes | N3 | N1, N2, N3, K1, R1, R3, L2, G1 | expected `<U+2028>claude-9` to be `claude-9` |
| `heldSentence` the identity | S1 | S1, S3, W1, G1 | the screen's sentence raw where `<U+202E>` was due |
| no half-pair step | S1 | S1, S3 | a lone half kept where U+FFFD was due |
| no cut of a sentence | S1 | S1, S3, W1 | the write's sentence longer than 1,000 units |
| every character past ASCII written out | S2 | S1, S2, S3, W1, G1, H1 | `session<U+2019>s` where `session’s` was due |
| the read bound one unit short | S3 | S3 | the cut answer differs from the whole one's |
| no read hold of a stored name | K1 | K1 | expected `p1-<U+202E>tceles` to be `p1` |
| the parent's drop of a row for its name | K1 | K1 | expected undefined to be `p1` |
| no hold of a row name in `readList` | R1 | R1, R2, R3, P1, G1 | rlo: expected `deploy-<U+202E>dorp` to be `A session` |
| no last good name | R2 | R2 | expected `A session` to be `claude-7` |
| a last good name never pruned with its row | R2 | R2 | expected `claude-7` to be `A session` |
| the parent's bound on a group label | R3 | R3 | the list kept at `[claude-1]` |
| the parent's bound on a row name | R3 | R2, R3 | the list kept at `[claude-1]` |
| the parent's bound on the page's name | R3 | R3 | the offer undefined |
| no hold of the label | L1 | R3, L1, L2, L3, G1 | expected `p1-<U+202E>tceles` to be `p1` |
| the parent's comparison of the raw label | L2 | R3, L2 | expected 3 writes to be 1 |
| the handler passing the page through | P1 | R3, P1, G1, H1 | the page's keys `catchUp`, `endConfirm` and six more |
| the write's sentence not held | W1 | W1, G1 | `Typed<U+202E><U+2028>…` raw |
| the screen's sentence not held | W1 | W1, G1 | the screen's sentence raw |
| a page's sentence not held | W1 | W1, G1 | `Busy <U+2067>reading…` raw |
| `sharedSessions()` spreading the door's row | G1 | G1 | the planted status title, a refused unit at index 15 |
| a holder that normalises (NFC) | H1 | H1 | the names differ (`cafe` and U+0301 composed) |
| a holder that lowercases | H1 | K1, R3, L1, H1 | the names differ (`Fix-Tests`) |

D11 beside them: `conformance:pocket` in the scratch copy with `held-text.ts` taken out of `RN9_CALLERS` read RN9 alone
red (3 lines naming `held-text.ts:118` and `:119`), the unedited copy green (211 rules, `P313_NO_SELF_TEST=1`, 12 s
each, load 20 to 28).

### The commands

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `df -h /` (22:27) | 0 | histories `741022 1796267056`, `23166 1790702242`; 83 GB free | load 14.2 |
| 2 | `vn-cost.mts` | 0 | item 1 above | load 49.8 |
| 3 | `npm run typecheck`, after the first draft and over the final tree | 0, 0 | 0 errors; import boundaries 0 violations over 1,494 files; no runtime cycles over 1,491 | 23.9 s at 5.9 to 21; 7.3 s at 45 |
| 4 | vitest of the new file, after each edit | 0 ×3 | 17 of 17 | 1.3 s at 36 and 18 |
| 5 | `vitest run src/main/sharing src/main/pocket src/renderer/sharing` | 0 | 53 files, 1,967 tests | 14.2 s at 33 |
| 6 | `npm run conformance:pocket`, before the build and after it | 0, 0 | 211 rules; 27,317 checks with no `out/` (U5 skipped), 27,324 with it; the parent 27,319: RN9 327 to 331, SP4 22 to 23 (the new file), U5 8 with `out/` | 21.7 s at 15 to 25; 21.9 s at 11 |
| 7 | `npm run conformance:pocket:hostile` | 0 | 399 arms | 17.9 s at 20.8 |
| 8 | `npm run conformance:terminal` | 0 | 9 rules, 90 ablations red, 33 controls green | 1.5 s at 19.9 |
| 9 | `build/p378/phone-at.mts` at HEAD and over the parent tree (HEAD's file), `cmp` with `build/p378/fixtures/parent-phone.json`; `build/p377/answers-at.mts` the same against `build/p377/fixtures/parent-answers.json` | 0 ×4 | both stable forms sha256 `8fbea9fd…5888`, 3,168 bytes, equal; both answers `5ac53723…d445`, 8,570 bytes, equal | under 1 s each at 16 and 42 |
| 10 | `ablate.mjs`, twice | 0, 0 | the table above | 42.6 s at 20; 42.4 s at 18 to 22 |
| 11 | `npm run build` | 0 | `gate:electron` 199 against 199; `gate:checks` 304 scripts, 1,286 test files reach no home; `gate:onlyadd` 4 frozen sets, 646 requests replayed, today's wire EQUALS build-13, no freeze; `conformance:ios` 55 rules; `gate:urlscheme` 8 clauses, 54 attacks red; contract inventory byte for byte; eager set 1,763,888 raw and 454,379 gzip, the parent's own figures | 62.3 s at 17 to 20 |
| 12 | `P313_ONLY=RN9a,…,RN9e npm run ablation:p313` (`P313_SCRATCH` in scratch) | 0 | base 15 checks green; 5 of 5 red on RN9 (RN9a also RN5, RN9b also `hostile`); the clone gone | 172.2 s at 24 to 30 |
| 13 | the RN9 table ablation and its control (D11 above) | 1, 0 | RN9 alone red; 211 rules green | 12 s each at 20 to 28 |
| 14 | `npm test` | 1 | 1,286 files: 4 failed, 1,278 passed, 4 skipped; 24,628 tests: 5 failed, 24,599 passed, 24 skipped. The 5 are the environment's: `ps.native` (2), `process-table.native`, `p269-env-names`'s "kills a shell" (the sandbox refuses `/bin/ps`) and `preview/protocol.test.ts` (a `TMPDIR` through a symlink) | 79 s at 13 to 22 |
| 14 | those 4 files OUTSIDE the block (`env -i`, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var`) | 0 | 46 of 46 | 2.1 s at 11 |
| 15 | `probe-p378.mjs --preflight`, `--grader-self-test` | 0, 0 | preflight PASS beside the built parent; 15 graders, 84 clauses, 78 cases | 1 s |
| 16 | `probe:p378` beside the parent (below) | 2 | 13 passed, 0 failed, 2 could not be read | 77 s at 7.6 to 13.6 |
| 17 | the Electron count; `git status`; histories; `df -h /` (23:05) | 0 | his Tortie (pid 802) and other apps' crash handlers alone; 7 tracked and 3 new; histories unmoved; 63 GB free | load 18 |

### The app run, `probe:p378`

ONE run (`run-probe.zsh`): outside the block, `env -i` with a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`,
`SHELL=/bin/sh`, `TMPDIR` in scratch, `P378_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3781-parent`,
`P378_KEEP=1`, under the lock slot `electron.lock` (taken and released by its trap). His histories read
`741022 1796267056` and `23166 1790702242` before and after; the helper's census of his server read no change around
both named launches; both scratch sockets gone; nothing left running. Its world is
`scratch/p3781/builder/probe-tmp/gmux-p378-wt-p3781-48853/p378`, its report `scratch/p3781/builder/probe-out/
probe-p378.json`.

- **PASSED, 13**: SH; LK (cold and warm, nothing sent before Join); JN (1 `/pair`, `allowed`; the shared tab with his
  two Claude Code sessions; D9 alone); RD (the recorder's 23 rows, the idle prompt's 9, the question's 24 and the
  alternate screen's 9, each equal to the owner's own `capture-pane`; scrolled back 24 rows, its window at index 114
  of the owner's 138 lines of history); R0; LV (5 `keys` writes done, a bracketed paste, `say` 1 submit with its line
  drawn, `choose` 1 with 0 `keys` and 1 commit, his header 3 words); LW; J2; CX; RM; SEC (4 secrets, 193 files over 4
  roots with 4 controls, 0 hits; `ps -E` of 18 processes, 0 hits); PH; RUN.
- **COULD NOT BE READ, 2: PA and H0, by the probe's own design.** PA refuses a parent launch that draws the sharing
  bridge ("this launch drew the sharing bridge, so it is not the parent"), because Phase 378 measured against
  `aef94984`, which had none; this phase's parent is `52545d27`'s code, which has it, and H0 compares with PA. No
  built `aef94984` is on this machine (`wt-p378-parent` was cleaned up), and the brief named one run beside
  `wt-p3781-parent`, so no second run was made. What H0 holds, the phone's answers, was measured without it: row 9
  above drives the phone's reads through the shipping handler at HEAD AND over the parent tree, both byte for byte the
  fixtures `aef94984` recorded; PH passed (the phone at every point the answers H0 read at HEAD but the clock). The
  verifier meets the same two, unless a built `aef94984` is made for PA.

### What differs from the parent, each named

- **What a hostile door sends** reaches the window held, as §1 says, and the sealed joins file holds no refused unit
  (L1 reads every sealed plaintext).
- **An honest name** comes back byte for byte (H1: a decomposed `cafe` and U+0301, CJK, an emoji, mixed case), but
  three kinds read otherwise, each D2's or D12's: one with white space at either end is trimmed (the parent stored it
  raw); one over 120 units is cut to 120 (the parent cut a label at 256 and a row name nowhere); one holding a
  character the rule refuses reads as its last good name or `A session`.
- **A name never refuses a list or a page**: the parent refused a whole answer whose label or row name passed 1,000
  units or was not a string, keeping the last list and hiding the sessions it added (R3).
- **A write's sentence** is cut to 1,000 units (the parent had no cap), and a sentence with a hidden character draws it
  as its code; 32 honest sentences come back byte for byte (S2: the 21 of the two copy modules, the door's own three
  write sentences, and the client's own eight).
- **The session page** reaches the window as its name and its offer; nothing read the other fields.
- **A question that moves with nothing else** no longer re-broadcasts an identical list (`drawnOf`, D7).
- **A long or padded honest label** is written to the joins file once, where the parent wrote a label over 256 units
  on every read (L2).

### Stated, not fixed

- A reply offer's `question`, `mark` and `pressable` are copied as the client held them (at most 64, 64 and 16 units
  each), never drawn, because a press echoes them byte for byte (D5); a door may put any character in them, and they
  reach the window only to be sent back.
- D12 whole: the three marks and the zero-width characters pass the rule, so a name of zero-width characters alone
  draws as nothing; look-alike letters and duplicate names pass.
- `probe:p378`'s PA and H0 need a parent without the sharing bridge (above).

### What could not run, and why

- PA and H0 (above). smoke, smoke:t1, smoke:t3 and packaging are the main session's; no real agent, key, Tailscale,
  DNS, ssh, second Mac or `gh`; `ablation:p313` ran its five RN9 arms only, the arms this phase's gate change reaches.

### Histories, leftovers

His histories read `741022 1796267056` and `23166 1790702242` at 22:27 and at every reading after, the last at 23:06,
across every run, the app run included. No process of this step is running: the Electron count shows his Tortie
(pid 802) and other apps' crash handlers alone; the lock slots are free. Kept in scratch for the verifier: the
ablation copy and `ablate.mjs`, `escape-fix.cjs`, the probe's world and report (336 MB in all, mostly clones).

### At landing

Written by the main session on 2026-12-03 after the verifier approved (`wf_984b2622-ef1`). Rebased onto `dace173a` (the
skills CLI's tar re-pin) with no conflict. One edit, no code: the `held-text.ts` header's D12 now says what the verifier
measured (a right-to-left mark moves the neutral characters and digits beside it, `x-1<U+200F>2<U+200F>3` drawing
`x-132`, so it can still make one name read as another), where it had said such a mark reverses no run; the joining
Mac's own refusal of the three marks is carried to the next phase. The landing battery (`battery.sh`, outside the
history block's sandbox, unsigned, with the skills CLI freshly installed under the new pin): typecheck 0; build 0;
vitest 1,282 files passed, 4 skipped, 24,604 tests passed, 24 skipped, 0 failed; package 0 (no `CFBundleURLTypes`,
ad hoc signature); `conformance:pocket`, `:pocket:hostile`, `:terminal`, `:manager` and `:machines` 0 each; under the
lock, `smoke:t1`, `smoke` and `smoke:t3` 0. His histories `741022 1796267056` and `23166 1790702242` before and after.
