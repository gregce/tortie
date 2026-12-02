# 148. Shared Projects: how a Mac joins by a link

Research 148, for Phase 376. Written 1 December 2026 against the worktree `wt-p376` at `fa76ffd4` (origin/main, 0.118.0
plus docs), with Electron 45.3.4 and node 22.23.1. This is research only. No file under `src/` changed. He read its two
rulings, the invite (section 3) and the join link (section 4), and said yes to both on 2 December 2026 (section 12), which
let batch 2 of Shared Projects, the phases that share and join, start.

It builds on research 147, `docs/research/147-several-orchestrators-on-one-codebase.md`, sections 9.8 to 9.10 and 13.
Research 147 was committed beside this document on his word of 2 December 2026. His
own brief for this build ("Shared Projects in Tortie, the build in 12 goals", 1 December 2026) wins where it and research
147 differ. `CLAUDE.md`, `docs/BACKLOG.md` and `docs/method/` win over both.

**Who worked on it.** Five investigators on separate questions: the invite's consent, the join link, the pair route over
24 hours, Funnel's delay and limits, and two copies of Tortie. Five adversaries, one each, told to refute with runs and
sources of their own. Then a judge, who settled four disagreements by reading source or a binary itself. The writer made
this document from the judge's ruling. The writer launched nothing, dialled nothing and used neither Mac's network. It
read the roles' reports and notes, read the tree again at the lines it cites, and checked one made-up link's length.

**The evidence boundary.** No role opened, listed or copied his keychain, `~/.ssh`, `~/.claude`, `~/.codex`,
`~/.gemini`, a credential or a conversation store. No role touched his own Tortie (pid 784 on this Mac, the same at the
start and the end), its door, its profile or its sessions, and none named `-L gmux` outside the census in
`build/electron-run.mjs`. No role registered a URL scheme or an app with LaunchServices, ran `open` on a link or an app,
or sent an Apple Event. Every Funnel number came through a door or an echo server of the role's own, behind a foreground
`tailscale funnel --tcp=10000 --proxy-protocol=2` child on public port 10000. His own door holds public 8443 and was
never dialled. His second Mac was used on his word of 1 December 2026, through plain ssh as DEVELOPMENT.md "Talking to a
real machine" says. No host name, tailnet name, public name or address of his machines appears below.

**How a claim is marked.**

- **RAN**: measured by a role on 1 December 2026, with the run's numbers.
- **SOURCE**: read in source or a binary at a named version. Tortie's lines are at `fa76ffd4`.
- **VENDOR**: the vendor's own page or document, with the date it shows.
- **THIRD PARTY**: another project's source, a standard, or a forum.
- **INFERRED**: reasoned from the above, not run.

Every page was read on 1 December 2026. "Not known" means not known, and never a guess.

**Slips, disclosed.**

- The two-copies investigator found that `build/electron-run.mjs` ends every process whose command line holds the
  launch's profile path. Its third run started a second launch on the same profile, which ended the first copy's shim
  and helpers and left that copy's main process running with parent pid 1. The investigator found it by its children's
  `--user-data-dir`, ended it by pid, and ended its scratch tmux server.
- The same investigator removed `com.github.Electron.savedState` from the user temporary folder. It was absent before
  its third run, and no development Electron was running when it was removed.
- The packaged copy on his second Mac wrote 3 files outside its scratch folder, each keyed by its scratch bundle id
  (section 7). All 3 were removed, and a search then found 0.
- The Funnel investigator's own client failed its pin check on every kept keys write in its first two rounds, though
  each answered 200. Those samples were dropped and the round was run again with the check fixed.
- The two-copies adversary's helper census threw "tmux could not be run" because its own PATH held no tmux. That was
  its setup, and it changed no reading.

---

## 1. What he asked

On 30 November 2026 he asked for a way to let 2 or more people run his kind of orchestrator on 1 codebase from different
Macs. Research 147 is that design. On 1 December 2026 he saw mock screens and said, among other things:

- of the invite, "say 24 hrs or until canceled since it depends on another person";
- "i don't want the person sending the link to confirm the code the other receipient has, after its sent, that person
  should be able to just join.";
- "it should be a link you open in tortie i think OR opens tortie directly. look at how the vscode scheme does this in
  its source, it should not go through tortie.sh";
- of keys, "press the button yeah", so no key goes with the link.

Phase 376 (`docs/BACKLOG.md`, "## Phase 376") turned those into 8 things to settle: the invite's consent, the join link
and THE CAP, the pair route over 24 hours, the delay through Funnel, Funnel's limits against a first clone, which chat
apps make the link clickable, two copies of Tortie, and the new principle. It asked for an attack before any writing:
a second Mac uses the link after the first, 2 Macs present in the same second, a web page fires the link, a person in a
group chat opens a link meant for another, the Mac relaunches with an invite open, he cancels while a Mac presents, and
the clock moves across the 24 hours.

---

## 2. The answer first

**The invite can be built so that a join needs no second press and no phone's door reads as changed.** With nothing
shared, the door hashes byte for byte as it ships today (RAN, two ways). His press on Share is the confirmation, over a
slot in the hash that names the project, its folder, the level Read, Claude Code and the end time. A narrow new writer,
`fulfil()`, records the join with no press because the join adds nothing his press did not name. Cancel puts the record
back byte for byte. Section 3 is the ruling.

**It costs five rules the pairing code states today.** The biggest is "there is no bearer token"
(`src/main/pocket/pairing.ts:37`). The link is a one-use bearer. Whoever presents it first joins: the wrong person in a
group chat, another app on the second Mac that claims the `tortie` scheme, or an agent of his reading the copied link
from the pasteboard. The notice shows only a name the joining Mac chose itself, so a thief looks like the friend. This
is his D4 and its stated cost (question 1, section 12).

**A `tortie://join` link passes THE CAP only as an arrival that shows a sheet.** Before Join it sends nothing, not even
a DNS lookup, opens no project, starts nothing and writes nothing. It does not steal the focus, and Join is never the
default button. Section 4 is the ruling, with the grammar.

**The pair route holds its own bounds for a day.** Memory, descriptors, timers and logs stayed flat under a 38-minute
flood of 14.9 million wrong presentations and a 25-minute soak over about 73,000 sources (RAN). The weak point is the
door's cap of 32 connections, spent at TCP accept. Eight addresses keep new dials out today, with no window open at all.
An open window makes that cheaper. It does not create it. Section 5.

**Through Funnel, a kept request costs about 60 to 72 ms and a new connection about 170 to 205 ms** (RAN, from his
second Mac at the public address, both Macs on one network). A screen read of 14 KB on a kept line took 118 to 125 ms in
the middle. One stream moved 7 to 13 Mbit/s, and 4 to 8 streams about 21 to 22 Mbit/s in total. Tailscale publishes no
figure. A key to a changed screen is inferred at about 130 to 300 ms, the "echoes late" range of research 139. Section 6.

**Two copies of Tortie run side by side on this Mac, and a copy runs on his second Mac** (RAN). Each needs its own
profile, HOME, tmux socket, `TMUX_TMPDIR` and `TMPDIR`, and a harness term. Section 7 says what later proofs may rest on.

**Which chat apps make the link clickable is mostly not known.** NSDataDetector, which Messages and Mail likely use,
links the query form whole (RAN). Signal links only http and https (SOURCE). The rest is his by hand (section 11).

---

## 3. THE INVITE RULING

This is the ruling he is asked to say yes to. The invite investigator built a prototype over copies of the shipping
`PocketPairing` and `createPocketHandler` and ran 55 checks, all passing (RAN). The adversary re-derived its hash a second
way, inside a copy of the shipping normalizer, and broke what this ruling now fixes (RAN). The judge read the gates at
source.

### 3.1 What he reads at Share

The share sheet draws one line from main, and that line is hashed:

> Lets the first Mac that opens your link before <day, hh:mm> read your Claude Code sessions of <project> (<folder>).

- It names the folder, because two projects can share a name. The adversary drew two projects named alike with the same
  line, though the hash bound different folders (RAN, case L1).
- The end is stored as the minute he read. The prototype showed "16:02" and let a join in at 16:02:15, because the line
  cut the minute and the check used the millisecond (RAN, case E1). Storing the shown minute means nothing is let in
  after the time he read.
- The rest of the door's lines stay under the shut Details, as today.
- The press is on the sheet, never on a menu item. It is recorded by `confirmPocketDoor`'s own checks
  (`pairing.ts:630`) over every line drawn.
- Share needs a door he has already confirmed. On an unconfirmed door, Share turns into the whole-door confirm.

### 3.2 What the hash covers

| When | What the hash covers | Source |
| --- | --- | --- |
| Before Share | Unchanged. A door with no invite and no joined Mac hashes byte for byte as it ships, so no phone's door reads as changed. | RAN by the investigator over 4 phone-only doors, and re-derived by the adversary inside a patched copy of the shipping normalizer over 6 shapes, 6 of 6 equal |
| An invite open | Each open invite is one slot: `['invite-v1', <an id derived from the secret>, project, folder, project name, 'read', <a copy of the Read routes>, 'claude', end]`. The secret itself is never hashed. | RAN |
| After a join | The slot is gone. The Mac is a row: `['scope-v1', project, folder, name, level, routes, 'claude', <invite id>]`. | RAN |
| After Cancel | A subtraction. The record is byte-equal to the record before Share. Cancel after a join answers "joined" and offers Remove. | RAN |

**The join, written with no press.** A new writer, `fulfil()`, records the join. It accepts exactly one shape:

- one invite gone, and one device added whose scope equals that invite's;
- at Read, for Claude Code, with the device's id derived from its own key;
- no alert address, and nothing else moved;
- the record on file equal to the record before.

The prototype refused 12 near-widenings of that shape (RAN). The order is `allow()`'s: the certificate, then the record,
then one store write that adds the Mac and removes the invite and its secret. A failure at the store write closes
rather than widens: the record goes back and the invite stays open (RAN).

**The first Mac to present wins.** The phone window's "last wins" is not copied. Main's `/pair` path has no `await`
before `present` (`src/main/pocket/server.ts:183-200`, SOURCE), so main's single thread takes one presentation at a
time. Two Macs presenting in the same second gave 1 join, and three at once through the shipping handler gave 1 allowed
and 2 refused (RAN). Cancel on that same thread lands in one of two states: before the join, or after it.

### 3.3 Where a joined Mac lives

A joined Mac lives under its own store key. It is never a phone row, and it is never in a list handed to `savePhones`
(`src/main/pocket/ipc.ts:846`).

The reason was run. A phone row that carries a scope field is read back by today's reader as an unscoped phone (RAN). And
`savePhones` re-saves whatever list it is handed (SOURCE). With the obvious wiring, the adversary watched the Allow face
draw the joined Mac as "Allows the phone …", leave the open invite out, and then hold the Mac as an unscoped phone. One
ordinary Allow after that gives that Mac every route (RAN, cases PP1 to PP4).

So:

- `pairing.ts` keeps one normalizer and one describe, and both know scopes and invites. A phone's Allow face then neither
  draws a Mac as a phone nor hides an open invite.
- The routes a Mac is served are its stored copy intersected with today's list for its level. A widening waits for a
  press, and a narrowing takes effect at once. A stored copy alone could never narrow, which would break Phase 377's
  mechanism 5.

### 3.4 The secret

- 16 bytes, minted in main when the sheet opens.
- Sealed in `pocket.json` while the invite is open. It reaches the renderer only inside the link, after the press, and
  is zeroed from the Buffers.
- Never in a log, the record, the manifest or an argv. It leaves the store in the join's one write (RAN: found in no
  file as plaintext while open, in no log line and no record line, and gone from the store after the join).
- Its HKDF info is its own. The link and the phone's code carry the same 8 keys (RAN, case K1), so only the derivation
  tells them apart, and the `join` path of the link grammar supplies the rest. A phone presentation over an invite
  secret, and an invite presentation in the phone window, are each refused (RAN).
- An invite presentation that carries an alert address is refused whole (RAN).

### 3.5 Relaunch, expiry and the clock

- The invite and its stored end survive a relaunch. The door's `windowOpen` is set from them at start (RAN: the end time
  unmoved, the door still confirmed).
- An invite is alive only while `end - 24 h - 2 min <= now < end`. That is checked wherever `/pair` or the hash is read,
  on wake, and by a timer that re-arms.
- Today's window timer returns without re-arming when the window still reads open (`ipc.ts:2161`, SOURCE). The ruling
  fixes that for the invite.
- Nothing swept an invite that expired while the app ran: 25 hours after Share, with nobody presenting, it was still in
  the hash and `/pair` was still open (RAN, case F1). The sweep is now part of the check above.
- Expiry is a subtraction. A clock set back can stretch it: setting the clock back 5 times kept one answering after 115
  hours of real time (RAN, case F2). Setting the clock needs an administrator. This document states it and does not fix
  it.
- libuv's clock counts sleep. Node 22.23.1's and Electron 45.3.4's `uv__hrtime` call `mach_continuous_time` (SOURCE,
  disassembled by the judge and by the adversary). So a timer does not stall while the Mac sleeps.

### 3.6 A lost answer

A joined Mac whose answer was lost gets the same certificate again, for its own signing key only, for 10 minutes after
the join. That holds across a relaunch, because the certificate is public and is stored.

So the `/pair` gate stays open for that window. The investigator's 10-minute re-serve could not be reached as built:
the gate asks `pairingWindowOpen()` (`server.ts:195`, SOURCE), and the invite had already left the store at the join, so
the gate was shut (RAN, case J3). The shipping window re-serves only because it stays open after Allow
(`pairing.ts:1536-1538`, SOURCE).

After those 10 minutes, cert-less admission closes once no invite is open. Allow does not close it today (the window
runs to its deadline after a pairing completes, `allowPhone`, `ipc.ts:2417-2432`, SOURCE). The join must close it.

### 3.7 Remove and the notice

- Remove is today's removal, which cuts the Mac's sockets at once. One shipping clause changes. `removePhone`
  (`ipc.ts:2529`) forgets the whole door when no phone is left (SOURCE). It must forget the door only when no phone, no
  Mac and no open invite remain.
- After Cancel of every invite and Remove of every Mac, the hash is the phone door's own again (RAN).
- The notice "<Mac> joined <project>." with Remove has its own latch per device. Today a notice latches once per kind
  and logs its fields (`src/main/notice/index.ts:78-86`, SOURCE). The join's notice logs only the label and the project.
- The label is the joiner's own choice, held to the refusals of `src/shared/session-names.ts`.

### 3.8 Caps

- Share is refused at 8 open invites, or when phones plus Macs plus open invites reach 64 (`DOOR_PINS_MAX`,
  `src/main/pocket/door/wire.ts:66`).
- `allow()` must count Macs and open invites too. Today it counts only `next.phones` (`pairing.ts:1697`, SOURCE). With
  63 phones, Share was accepted, a 64th phone was then allowed, and the join was refused for the cap (RAN, case B1).

### 3.9 What it costs

Five stated rules of the pairing code change.

| The rule today | Where | What changes |
| --- | --- | --- |
| "there is no bearer token" | `pairing.ts:37` | The link is a one-use bearer held off the wire. Only a sealed, signed presentation crosses the wire. |
| "THE MAC ASKS THE PERSON LAST" | `pairing.ts:29` | He is asked first, over a slot. |
| "the Mac trusts no key a person did not see" | `pairing.ts:95` | The joined Mac's 3 keys are trusted unseen, at Read, and removable. |
| "Nothing writes it to disk", which makes "a photographed screen useless" later | `pairing.ts:1396-1398`, `:48` | The secret is sealed on disk for up to 24 hours. |
| `ConfirmRecord.lines` is "The exact lines the person read" | `src/main/config/confirm-record.ts:51` | The join's record carries the lines after the join, as narrowing already does. |

Refusal 8 holds in its start clause, because a join starts no process. But `fulfil()` is the first writer that widens
the door with no press.

The first holder of the link joins. The notice cannot tell a thief from the friend: a stranger who joins first draws the
same line the friend would (RAN, case C2). The friend learns only from a refused link, and the refusal is byte-equal to
a forged, cancelled or expired one (RAN, case C3).

### 3.10 What stays narrow

One slot, one device, one project, Read, Claude Code only. Never Read and write. Never a key. No alerts. Never the
phone's window. No URL can Share, Cancel, Remove or raise a level. Every limit is held on his Mac.

---

## 4. THE LINK RULING

This is the second ruling he is asked to say yes to. The link investigator read VS Code at `e3d4468e`, Electron at
v45.3.4, Signal Desktop's main branch and Chromium's main branch, and ran NSDataDetector and linkify-it over made-up
links. The adversary did the same with 40 links of real Ed25519 and X25519 key shapes, and fetched the same sources
itself.

### 4.1 THE CAP

THE CAP today: "a launch argument can open one folder as a project tab, and it can do nothing else"
(`src/main/index.ts:292-298`). A link passes it only as an arrival that shows the join sheet. Before Join the link:

- sends nothing, not even a DNS lookup, which would tell the link's author it was opened;
- opens no project, starts no session and picks no agent;
- writes nothing.

THE CAP's comment widens to "a launch argument or an arriving link".

**The listener.** It sits in `will-finish-launching`, beside `open-file`. It checks that the scheme is `tortie:` before
anything else, because Electron hands `open-url` every GURL event, of any scheme (SOURCE,
`shell/browser/mac/electron_application.mm:204-219` at v45.3.4). Only `join` is acted on. Any other `tortie:` URL is
dropped with a log line giving the reason and the length, never the URL.

**A page or an agent can fire a link while he types.** Chromium lets a page fire an unknown scheme on first launch with
no gesture, and with none at all under an enterprise policy or a remembered origin (SOURCE,
`external_protocol_handler.cc`, Chromium main). An agent in one of his own sessions can run `open tortie://join…`. And
`showAppWindow` calls `app.focus({ steal: true })` (`index.ts:481`, SOURCE). So:

- the arrival does not use `app.focus({steal:true})`;
- Join is never the default button;
- no key arms Join for a moment after the sheet draws or its fields change.

### 4.2 The slot

Main holds the link in a typed slot of its own.

- The renderer gets the display fields and an opaque handle, never `ps`.
- While a join sheet is open, a newer link never replaces it. It is dropped with a log line. Today's folder slot lets
  the last arrival win and drops the one it replaces (`src/main/shell/pending.ts:38-48`, SOURCE).
- A link that arrives during quit is lost, because `showAppWindow` refuses then and the slot is in memory. This is
  stated, not fixed.
- Take VS Code's plumbing (`src/vs/platform/url/electron-main/electronUrlListener.ts`) but not its 11 tries 500 ms apart,
  after which it drops the URLs (SOURCE, `retryCount++ > 10`).
- There is no "do not ask again". VS Code's dialog has an "Allow … without asking" box
  (`src/vs/code/electron-main/app.ts:1007-1016`, SOURCE). Tortie's does not. Nothing stores a link.

### 4.3 The grammar

```
tortie://join?v=3&h=<base64url host>&p=<8443|10000>&fp=<43>&dk=<59>&dx=<59>&ps=<22>[&n=<base64url label>]&e=<13 digits>
```

- About 280 characters typical, 668 at most. The parser's cap is 1,024.
- **The host is base64url.** linkify-it 5.0.2 turns a `.ts.net` name written in clear into an `http://` address that a
  link preview could fetch (RAN).
- **Query form, never a path blob.** NSDataDetector cut the brief's path form of 405 characters to `tortie://join`, 13
  characters (RAN, by both roles with real key shapes). All 40 query-form links of 281 and 300 characters linked whole
  (RAN).
- **`join` is compared without regard to case.** WHATWG's parser keeps the host's case (RAN). `tortie:join` and
  `tortie:///join` read with an empty host and are refused.
- **One run of trailing characters is stripped.** After `e`'s 13 digits, one run from `? : ' & - _ * ~ . , ; ! ) ] } "
  >` is stripped, because chat text absorbs some of them. NSDataDetector took a following `?`, `:`, `'`, `&`, `-`, `_`,
  `*` and `~` into the link (RAN).
- Every key appears exactly once. Any unknown key refuses the link whole.
- `h` must be in the `ts.net` zone by `src/main/pocket/public-name.ts`'s rule, and `p` must be 8443 or 10000.
- `n` is unauthenticated, and the sheet shows it as what the link says. The public name is weak identity too, because
  the link's author picks the machine label.

### 4.4 What a link may cause, and may not

It may cause one thing: Tortie launches cold, or comes forward, with a filled sheet.

It may not cause a send, a process, a project, a session, a write or a log line naming the link before Join.

### 4.5 A bad link

A bad link gets one sentence, is never sent, and is logged without the URL.

| Case | When it is refused |
| --- | --- |
| Malformed, or claiming an end more than 24 h + 60 s ahead | At once |
| Expired on this Mac | When `e` + 60 s < now |
| Wrong key | At the TLS pin, before any HTTP byte |
| Used, cancelled or expired at the door | One word: "This link no longer works." |
| His own door's link | The client refuses it, because a self-join would spend the invite |

### 4.6 The paste path

"Join a Shared Project" in the plus menu and the File menu opens the same sheet with an empty field. Pasted text goes to
main once and through the same parser, and the field is cleared. Pasting always works where a chat app does not link the
URL.

Inside Tortie a `tortie:` link is never clickable. Every `openExternal` is http, https or a fixed page, and the Mac door
for a path allows `.pdf` alone (`src/shared/path-doors.ts:247`, SOURCE). So an agent's printed link must be pasted.

### 4.7 Packaging and tests

- `CFBundleURLTypes` goes in `electron-builder.yml`'s `extendInfo` (`:377`) with role Editor. `assert:doctypes` reads
  only `CFBundleDocumentTypes` today (`build/assert-document-types.mjs:71`, SOURCE) and is widened to hold the scheme.
- `setAsDefaultProtocolClient` and `removeAsDefaultProtocolClient` are never called, and a gate pins that. Electron's
  `setAsDefaultProtocolClient` calls `LSSetDefaultHandlerForURLScheme` with no check of the app's own plist (SOURCE,
  `shell/browser/browser_mac.mm:206-220`).
- No test ever runs `open tortie://` on either Mac. A test emits `open-url` in main through the inspector, and proves
  the scheme by reading Info.plist.
- Copies made for probes, rehearsal and `package:dir` do not declare the scheme.

### 4.8 What it costs

- The link is a bearer secret that lives in the chat service, in browser history and in clipboard tools. It may also be
  in macOS's log; that is not known.
- Any app on either Mac that declares `tortie` may receive it first. RFC 8252 section 8.1 says "multiple apps can
  typically register the same scheme, which makes it indeterminate as to which app will receive" the secret (THIRD
  PARTY). Several copies that share `com.itavero.tortie` get it in an order Apple leaves undefined.
- Signal Desktop does not make it clickable (SOURCE, `Linkify.dom.tsx:325` and `:377`, http and https only). Teams and
  Discord likely do not (THIRD PARTY, forum and user reports).
- On Orchestrator, pressing Join on a hostile link lets its author read the joiner's sessions, so that sheet shows
  "You give" (question 4).

---

## 5. The pair route over 24 hours

The investigator drove the shipping door listener in-process on loopback with a hostile client of its own. The adversary
did the same with a client that writes its own PROXY v2 (v4 and v6), TLS 1.3 and HTTP/1.1. All numbers are on 127.0.0.1
on this Mac, node 22.23.1.

**What holds** (RAN):

- the 4,096-byte body cap (`src/main/pocket/route-ledger.ts:64`);
- the 10 s handshake, 15 s body and 5 s keep-alive timers;
- memory, descriptors, the nonce and ledger memories, and one log line per reason.

A 38-minute flood of 14.9 million wrong presentations was flat. So was a 25-minute soak that toggled the window 50
times over about 73,000 sources (door heap 14.3 to 14.7 MB by phase, at most 21.1 MB; descriptors at most 44; the
pinned phone read 1,491 of 1,491). A Mac's presentation fits under the cap with about 2.6 KB to spare.

**The weak point is the door's cap of 32 connections, spent at TCP accept** (`server.maxConnections`, before PROXY and
TLS, so the door cannot tell a phone from an attacker when it spends a slot).

| Run | Window | What the attacker did | Fresh pinned dials that got in | A line opened before |
| --- | --- | --- | --- | --- |
| No window | Closed | 8 IPv4 addresses, 4 each, PROXY then a stalled TLS handshake | 4 of 42 | 42 of 42 |
| Hold by refusals | Open | 8 IPv4 addresses, 4 each, a refused request every 4.5 s, 0 forwards to main | 0 of 87 | 87 of 87 |
| One /64 | Open | 8 IPv6 sources in one /64, 4 each | 1 of 42 | not run |

So:

- **The lockout of new dials exists today, with no window open.** That is a separate existing defect, for an entry of
  its own.
- **An open window makes it cheaper.** One handshake per slot, held by ANY request the door refuses with a 404 and a
  kept line (`listener.ts`'s `refuseRequest`), with 0 forwards to main and about 1 % of a core.
- **A phone line already open keeps reading** (87 of 87).
- **A forward rate limit does not touch the hold**, and no rule after the handshake can reserve a slot.
- **One IPv6 /64 holds as well as 8 IPv4 addresses**, if Funnel carries IPv6. That is not known.

**Two smaller findings** (RAN):

- An over-cap body that never ends is drained for 15 s, not dropped at once. `readCapped` drops bytes past the cap and
  resolves only on `end` (`listener.ts:262-281`, SOURCE).
- A wrong presentation costs main 9.9 to 48.6 µs, the attacker's choice. With a window open main saw up to 11,512 a
  second without a phone failing.

**The ruling, for the invite:**

- One request per cert-less socket, then close.
- Cert-less admission closes when no invite is open and when the join's 10-minute re-serve ends.
- The door process holds its own deadline.
- The window timer re-arms, fixing `ipc.ts:2161`.
- First presenter wins.
- An over-cap body is cut at the cap.
- IPv6 sources are counted by /64 if Funnel proves to carry them.

A forward rate limit is optional. The 32-slot lockout with no window open is its own entry.

There was no real-time 24-hour run. The soaks were 38 and 25 minutes, and 24 hours was crossed only by moving the clock.

---

## 6. Funnel numbers, with their paths

All numbers were taken on 1 December 2026 against the shipping door at `fa76ffd4`, run in-process with fakes behind it
(no tmux, no watcher). It was published by a foreground `tailscale funnel --tcp=10000 --proxy-protocol=2` child. Each
child read `tailscale serve status --json` first and after, and every one left it byte-equal (RAN). His Mac ran
Tailscale 1.102.4 and his second Mac 1.102.2.

**The paths.**

| Path | Route |
| --- | --- |
| Loopback | His Mac to 127.0.0.1, through a PROXY v2 forwarder, to the door |
| Tailnet | His second Mac to his Mac's tailnet address on port 10000, through tailscaled's serve forwarder. No Funnel ingress. |
| Funnel | His second Mac to each of the 2 public IPv4 addresses the public DNS answers for his Mac's public name, port 10000, with the public name as SNI and Host. This passes the Funnel ingress. |

Both Macs sit on one LAN. The leg from the ingress to his Mac ran over DERP nyc, confirmed by 185 samples. The two
public addresses went through two different ingress peers (RAN).

**Delay, in ms, middle and slowest** (RAN; Funnel shows both public addresses):

| Measure | Loopback | Tailnet | Funnel |
| --- | --- | --- | --- |
| Signed keys write, kept line (n=30 each remote, 90 loopback) | 1.4, 9.4 | 11.4, 99 | 69.9 and 72.5; 262 and 160 |
| Signed screen read, 13,978 bytes, kept line (n=90) | 1.5, 4.2 | 21.3, 113 | 124.7 and 118.4; 231 and 279 |
| New connection: TCP, then mutual TLS 1.3 (n=120) | 1.9 in all | 23.2 in all | TCP 23.6, then TLS 157 to 162, slowest 652 |
| A request on a new connection (n=60) | 2.2 to 3.5 | 35 to 44 | 278 to 333, up to 832 |

**A raw echo with no door** (RAN by the adversary, n=20 to 50, 4 runs, through Funnel): 1 byte on a kept line 57 to 72 ms
middle, slowest 116 to 161 ms. 14 KB 80 to 126 ms warm and 105 to 156 ms after 1.2 s idle. A TLS handshake 148 to 181
ms. So a 14 KB read costs about 1.4 trips on a warm line and about 2 after idle.

**A key to a changed screen through Funnel: inferred, not run.** After a key, the next read starts `SCREEN_NUDGE_MS`, 30
ms, later (`src/main/screen/watch.ts:93`), and a held poll is answered at the end of the settle. That gives about 130 to
180 ms plus the agent's own redraw, up to 300 ms. The investigator's 200 to 300 ms is a ceiling. This is the "typed words
echo late" range of research 139 (`docs/research/139-a-live-session-on-the-phone.md:451-452`).

**Throughput, Mbit/s** (RAN):

| | One stream | 2 streams in total | 4 in total | 8 in total |
| --- | --- | --- | --- | --- |
| Funnel, down from his Mac | 7.1 to 12.7 | 14.3 | 21.2 | 21.8 |
| Funnel, up to his Mac | 10.6 to 16.4 | 14.8 | not run | not run |
| Tailnet | 70 to 197 | | | |
| Loopback | over 15,000 | | | |

- 300 MB took 221 s down and 176 s up through Funnel. Every transfer finished byte for byte.
- The rate is per connection and moved by a factor of about 1.8 within 21 minutes on one stream.

**Tailscale's words.** `tailscale.com/kb/1223/funnel` ("Last validated Jan 20, 2026") and `kb/1311/tailscale-funnel`
("Last validated Jan 26, 2026") say Funnel traffic is "subject to non-configurable bandwidth limits", that it listens
on 443, 8443 and 10000 only, and that it is in beta (VENDOR). They give no figure.

**A first clone through the door.** 50 MB takes about 20 to 60 s, by the number of connections and the hour (INFERRED
from the rates above). No route can carry it in one answer:

- an answer is bounded at 2 MiB (`DOOR_ANSWER_MAX_BYTES`, `wire.ts:58`) and by `ANSWER_TIMEOUT_MS`. `REQUEST_TIMEOUT_MS`,
  15 s, bounds only the request body (`listener.ts:516-518`);
- `PER_SOURCE_MAX` is 4 connections per source address (`src/main/pocket/door/limits.ts:23`);
- the nonce memory of 4,096 per phone bounds about 34 to 68 signed requests a second.

So the Orchestrator routes must page.

**Owed:** the IPv6 path (his second Mac has no IPv6 route, and both AAAA addresses gave `EHOSTUNREACH`), a stranger's
first leg, Funnel's own per-client limits, a day's variance, and a real end-to-end time from a key to a changed screen.

---

## 7. Two copies of Tortie

Yes on both counts (RAN).

**On this Mac.** Two development copies ran side by side as harness launches through `build/electron-run.mjs`, inside
`build/harness-socket.mjs`. Each had its own profile, HOME, socket and stand-in Tailscale. Each listed only its own
session and ran its own tmux server. Each published a loopback door. A client paired with one copy and never with the
other was cut by the other's door before any HTTP byte. The single-instance lock belongs to the profile, so it does not
stop two profiles.

**On his second Mac.** An unsigned `--dir` package ran from `~/tortie-p376-scratch` on that Mac with:

- a scratch bundle id, profile and HOME;
- a scratch `TMUX_TMPDIR`, and its bundled tmux 3.7b on a scratch socket;
- `--use-mock-keychain`.

It drew its window and started a shell. It found 0 of 15 agents. It wrote 3 files outside its folder, each named by its
scratch bundle id (a preferences plist, a savedState folder and a cache folder). They were removed. With the shipping
bundle id they would have been written into his own Tortie's domain. It also logged that it had no macOS login session
number, because a copy started over ssh is outside his GUI login. Whether its agents could reach his login keychain is
not known.

A node client there reached this Mac's door only through an `ssh -R` carriage: 632 ms to pair, reads at 58 ms middle
and 129 ms slowest. That is a rig, not Funnel. A direct dial to this Mac's tailnet address at the door's ports was
refused 4 of 4 times, because the door listens on loopback only.

**Later two-Mac proofs may rest on:**

- an owner copy here as a harness launch with its own profile, socket, `TMUX_TMPDIR` and `TMPDIR`. A shared `TMPDIR`
  shares the ssh ControlMaster path, `tortie-mux/m-<hash>`, with his own Tortie (`src/main/machines/ssh.ts:162-167`);
- profile paths where none is the prefix of another. The helper's teardown matches by substring, and it ended a sibling
  profile's decoy and an observer of the launch's log (RAN);
- real Funnel on public 10000 only, because his own door holds 8443 right now under serve status's `Foreground` key;
- a packaged scratch copy on the second Mac with its own bundle id;
- a client that dials the public address. `build/p316/node-phone.mjs` dials 127.0.0.1 only (`:769`).

**They may NOT rest on:**

- two copies on one tmux server. They do not see each other's sessions, but each boot sets the server-global `PATH` and
  `LANG` (`src/main/tmux/supervisor.ts:549`, `:577`), so they overwrite each other's;
- a copy with no harness term and no `TMUX_TMPDIR`, which lands on his live server. `TMUX_TMPDIR` alone moves even a
  copy that is not a harness launch off it;
- a packaged copy with the stand-in Tailscale, which a packaged build ignores (`src/main/machines/tailscale.ts:156-171`);
- a dial from the second Mac by name or tailnet address. Once published, the door is reached through tailscaled's serve
  forwarder as well, and that is not Funnel (RAN: a loopback-only listener got a tailnet source in its PROXY header);
- the GUI keychain from a copy started over ssh (not known);
- more than 2 doors on one real Tailscale;
- `GMUX_ALLOW_SECOND_INSTANCE=1`, which runs a second copy on a held profile and wrote 3 lines into the first copy's
  log (RAN); smoke and shot launches skip the lock too;
- any `open` of a link or an app.

---

## 8. The principle

In two sentences, for him to accept or change:

> A project he marks as shared may have a second person, and a paired device may belong to a person who is not this
> Mac's owner; such a device holds a scope this Mac keeps and enforces, which is the Claude Code sessions of that one
> project, at Read unless he raises it. His press on Share agrees ahead of time to one such device he has not yet seen,
> for 24 hours or until he cancels, and the first Mac that proves it holds the link fills that one place with no second
> press, because it adds nothing his press did not name.

It lifts research 49's single operator for a project he marks as shared, and for nothing else.

---

## 9. What fell, and to whom

The judge let these claims stand: invite 1, 2, 4, 6 to 8, 10, 11, 15 to 18, 22, 25, 29, 32 and 33; link 2, 4, 5, 8, 10
to 13, 16, 17, 19, 20 and 23 to 28; pair24 2, 3, 5, 8 to 10, 12 to 14, 16, 19 to 22 and 25; funnel 1 to 3, 6, 8, 10, 12
and 14 to 16; twocopies 1, 5, 6, 9 to 11, 13, 14, 17, 20 and 21. The sections above use only those, and the fallen
claims below as they now read.

**Refuted.**

| Claim | What it said | Why it fell | Felled by |
| --- | --- | --- | --- |
| invite-21 | A joined Mac can be served its certificate again for 10 minutes | The `/pair` gate asks `pairingWindowOpen()` (`server.ts:195`) and the invite had left the store at the join, so the gate was shut | The adversary's run (J3); the judge at source. The fix is in section 3.6. |
| invite-27 | Share never fails a join for the cap | `allow()` counts only phones (`pairing.ts:1697`). A 64th phone was allowed after Share and the join refused | The adversary's run (B1); the judge at source |
| pair24-15 | A Node timer stalls while the Mac sleeps | libuv calls `mach_continuous_time`, which counts sleep, in node 22.23.1 and Electron 45.3.4 | The adversary and the judge, each by disassembly |

**Weakened, and what stands now.**

| Claim | What stands now | Felled by |
| --- | --- | --- |
| invite-3 | The Share line must name the folder, and its end must be the minute shown | Adversary (L1, E1) |
| invite-5 | `savePhones` (`ipc.ts:846`) is a second road to an unscoped Mac | Adversary (PP1 to PP4); judge at source |
| invite-9, 20 | Nothing swept an invite that expired while the app ran; the clock set back kept one alive 115 h | Adversary (F1, F2) |
| invite-12 | Link and code carry the same 8 keys; only the derivation and the `join` path tell them apart | Adversary (K1) |
| invite-13 | A stored copy of the routes can never narrow, which conflicts with Phase 377 mechanism 5 | Adversary |
| invite-19 | The joiner chooses its own label, and the label is all the notice shows | Adversary (C2, C3) |
| invite-23, 24 | The list of changed rules missed "Nothing writes it to disk", "a photographed screen useless later", and the existing Allow as a road to widening | Adversary |
| invite-30 | 4 of the 8 ablations went red by crashing, not on the check that owns them | Adversary |
| link-1, 6 | `showAppWindow` steals focus (`index.ts:481`); Electron hands `open-url` every GURL event of any scheme | Adversary; judge at source |
| link-3 | NSDataDetector absorbs `? : ' & - _ * ~` after the link; WHATWG keeps the host's case; `tortie:join` reads with an empty host | Adversary's runs |
| link-7 | The public name is weak identity, because the link's author picks the machine label | Adversary |
| link-9 | The slot drops a link on a newer arrival and during quit | Adversary; judge read `pending.ts:38-48` |
| link-14, 15 | Any app that declares `tortie` may receive the link first, not only another Tortie; whether launching a copy by path registers it is not known | Adversary (RFC 8252 section 8.1) |
| link-18 | One refusal word for a used link hides interception | Adversary |
| link-29 | NVD does not name `vscode:mcp/install` for CVE-2026-41613 | Adversary (NVD) |
| pair24-1, 23, 24 | The lockout exists today with no window (4 of 42); any refused request holds a line; an open phone line survives; no rule after the handshake reserves a slot | Adversary's runs |
| pair24-17 | A body over the cap that never ends is drained for 15 s | Adversary (C_caps) |
| funnel-4 | A 14 KB read costs about 1.4 trips warm and about 2 after idle | Adversary's raw echo |
| funnel-5, 9 | The rate is per connection, 7 to 13 Mbit/s on one stream; 4 to 8 streams reach 21 to 22 in total | Adversary's parallel runs |
| funnel-7 | DERP nyc confirmed; "one ingress peer" fell: two addresses, two peers | Adversary's 185 samples |
| funnel-11 | The 15 s timer bounds the request body only; an answer is bounded by 2 MiB and `ANSWER_TIMEOUT_MS`; `PER_SOURCE_MAX` caps parallel paging | Adversary; judge at source |
| funnel-13 | Key to screen re-derived at about 130 to 180 ms plus the redraw, from the 30 ms nudge; not run end to end | Adversary; judge at source |
| twocopies-2 | `TMUX_TMPDIR` alone moves even a copy that is not a harness launch off his server | Adversary's run |
| twocopies-3 | `GMUX_ALLOW_SECOND_INSTANCE=1` runs a second copy on a held profile; smoke and shot launches skip the lock | Adversary's run |
| twocopies-4 | Every boot sets the server-global `PATH` and `LANG` | Adversary at source |
| twocopies-7 | A copy launched from his shell shares `TMPDIR`, and so the ssh ControlMaster path, with his Tortie | Adversary at source |
| twocopies-12 | Once published, the door is also reached through tailscaled's serve forwarder | Adversary's run |
| twocopies-15 | His own door IS published on public 8443 right now, so only 10000 is free | The Funnel role and the adversary, each from serve status |
| twocopies-18 | Later proofs need a scratch `TMUX_TMPDIR` and `TMPDIR`, profile paths that are not prefixes, and port 10000 alone | Adversary |

---

## 10. What is not known

- Whether Funnel accepts IPv6 clients and writes their real source into PROXY v2. This decides whether one /64 gives an
  attacker as many sources as it likes. His second Mac has no IPv6 route.
- Whether Funnel limits connections or rate per client.
- Whether the ceiling of about 21 to 22 Mbit/s in total is Funnel's, DERP's or his home uplink. Both Macs share one LAN,
  so the first leg a stranger meets was never measured.
- The real time from a key to a changed screen through Funnel with a real pane. Only the parts were measured; 130 to 300
  ms is inferred.
- Which copy LaunchServices gives a `tortie://` link when several copies share one bundle id, and whether starting a
  copy by its binary path registers it.
- Whether macOS's unified log records an opened custom-scheme URL in clear.
- Slack, WhatsApp Desktop, Gmail on the web, Outlook, Messages and Apple Mail: whether each makes the link clickable.
  Messages and Mail are inferred from NSDataDetector. Teams and Discord rest on forum and user reports.
- Safari's and Firefox's prompts for a page that fires an unknown scheme.
- Whether an agent started by a copy launched over ssh on his second Mac can reach his login keychain.
- Whether Electron can mark a copied link as concealed or transient on the pasteboard.
- How fast he would see a join notice.
- A repair for a crash between the join's record write and its store write. Today the door closes and asks him.
- A project closed or removed, or a folder moved, while an invite is open or a Mac is joined. Not designed.
- A real-time 24-hour run of the `/pair` route. The soaks were 38 and 25 minutes.
- Electron 45.3.4's Node, 24.22.3, against the Node 22.23.1 that every loopback number used.

---

## 11. What only he can check by hand

No agent can press a link in his chat apps or stand outside his Tailscale network.

1. **Send himself this made-up link of 289 characters.** It is harmless, because nothing declares the `tortie` scheme
   today. Its host decodes to `example-mac.tail000000.ts.net`, and every key is zeros.

   ```
   tortie://join?v=3&h=ZXhhbXBsZS1tYWMudGFpbDAwMDAwMC50cy5uZXQ&p=8443&fp=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&dk=MCowBQYDK2VwAyEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&dx=MCowBQYDK2VuAyEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&ps=AAAAAAAAAAAAAAAAAAAAAA&e=1796212800000
   ```

   Open it in Messages, Slack, WhatsApp, Signal, Discord, Teams, Apple Mail and Gmail, and note four things in each:
   (1) is it drawn as a link; (2) is it underlined whole, to the final digits; (3) does a click hand it to macOS (a "no
   application" alert proves it); (4) is a preview card drawn. In Slack, also check whether it works as `<link|Join>`.
2. **Repeat checks 1 and 2** with a full stop, a question mark, and single quotes around the link, because NSDataDetector
   takes some of those characters into it.
3. **Make one join from a Mac outside his Tailscale network**, as a second person would. This is the only way to measure
   the stranger's first leg through Funnel and the IPv6 path.
4. **Say yes, or change, the invite ruling and the link ruling** before batch 2 starts.
5. **Before the read-a-session goal (G4) is queued**, try typing into the read grid at the measured 130 to 300 ms and say
   whether the live screen (G11) is needed.

---

## 12. Questions for him, with defaults

1. **D4 costs more than the brief says.** Whoever presents the link first joins with no Allow. That can be the wrong
   person in a group chat, another app on the second Mac that claims the `tortie` scheme (RFC 8252 section 8.1), or an
   agent of his reading the copied link from the pasteboard. The notice shows only a name the joining Mac chose for
   itself, so a thief looks like the friend, and the friend learns only from "This link no longer works." Does he accept
   this as the stated cost? **Default: yes.** D4 stands, this document states the cost, and the notice with Remove is
   the check.
2. **D3 names the scheme `tortie://`.** RFC 8252 section 7.1 asks for a reverse-domain scheme such as
   `com.itavero.tortie://` to make a clash with another app less likely. It does not stop a deliberate claim, and the
   link is longer and less clean. Keep `tortie`? **Default: yes, as D3 says.**
3. **D3's 24 hours keeps `/pair` open to strangers for a day.** That makes a lockout that exists today cheaper: 8
   addresses already keep new phone dials out with no window open, though a phone line that is already open keeps
   reading. The ruling closes cert-less admission at the join and allows one request per socket. **Default: keep 24 hours
   with those changes, and give the existing 32-connection lockout an entry of its own.**
4. **Q2 of his brief says Read works both ways from the moment a Mac joins on Orchestrator.** So a second person who
   presses Join on a hostile link gives the link's author read of their own Claude Code sessions. The ruling makes the
   join sheet say "You give". Should the way back start only at the second person's Start press instead of at Join?
   **Default: as the brief says, both ways from the join, with "You give" on the sheet.**
5. **Every packaged build shares the bundle id `com.itavero.tortie`.** If the release and diagnostic builds (he runs the
   diagnostic one every day) both declare the scheme on one Mac, macOS hands a link to whichever copy it picks, and Apple
   leaves that undefined. **Default: release and diagnostic builds declare the scheme; probe, rehearsal and `package:dir`
   copies do not; he keeps one copy installed per Mac.**

**His answer, 2 December 2026: "yes lets go!"** He said yes to the invite ruling, the link ruling and the five defaults above, after the user experience was explained to him. Research 147 and this document were committed on his word.

---

## 13. What each later phase must take from it

### 13.1 Phase 377, a device has its own limits

- **Store a scoped device under its own key, never as a phone row.** A scope field on `PocketPhoneFields` is read by
  today's reader, and by any older build, as an unscoped phone (RAN). Phase 377's mechanism 1 says "a scope on a stored
  device"; its spec must say where, and this is where.
- **Serve a device its stored routes intersected with today's list for its level.** That keeps mechanism 5 true: a
  widening of the list waits for a press, and a narrowing applies at once.
- **One normalizer and one describe in `pairing.ts` know scopes.** `savePhones` is never handed a scoped device.
- **A door with no scoped device hashes byte for byte as it ships.** This ran two ways and is the proof of mechanism 7.

### 13.2 Shared Projects, Sessions (G2 to G5)

- The invite ruling (section 3) and the link ruling (section 4) whole, once he says yes.
- `fulfil()`, its one accepted shape and its 12 refused widenings, as the join's only writer with no press.
- The window timer that re-arms (`ipc.ts:2161`), the sweep on read and on wake, and cert-less admission closed at the
  join plus its 10-minute re-serve.
- `allow()` counting Macs and open invites; Share refused at 8 invites or 64 in all.
- `removePhone` forgetting the door only when no phone, Mac or invite is left.
- The notice's latch per device, and the label held to `session-names.ts`.
- **G3's stated proof must change.** The entry says "`open tortie://join/...` opens the sheet cold and warm". No test may
  run `open tortie://` on either Mac. The proof emits `open-url` in main through the inspector and reads Info.plist.
- The client keeps its connection open: a new connection through Funnel costs about 170 to 205 ms.
- `PER_SOURCE_MAX` is 4 per public address, so everything of the second person's behind one NAT shares 4 lines. With held
  screen polls of up to 10 s on HTTP/1.1, a Mac client can watch about 3 sessions live and keep 1 line for keys
  (INFERRED from `limits.ts:23` and the door's HTTP/1.1).
- The proofs follow section 7: harness launches, scratch `TMUX_TMPDIR` and `TMPDIR`, non-prefix profile paths, Funnel on
  public 10000 only, and a client that dials the public address.

### 13.3 Shared Projects, Orchestrator (G6 to G10)

- The pull and push routes must page. No answer can exceed 2 MiB, a source has 4 connections, and the nonce memory bounds
  about 34 to 68 signed requests a second.
- A first clone of a 50 MB folder takes about 20 to 60 s through Funnel. The code itself comes from the project's remote
  over https, not through the door.
- The join sheet shows "You give" (question 4).
- G10's delay from his key to the changed screen across his 2 Macs is still owed, with its path said.

### 13.4 Shared Projects, a live screen (G11)

- The inferred 130 to 300 ms is the "echoes late" range of research 139. Build it only if his own try (section 11, item
  5) or the Sessions phase's use says the grid is too slow to type into.
- The real end-to-end time through Funnel with a real pane is the measure that decides it, and it is owed.

### 13.5 An entry of its own

- The door's 32-connection lockout with no window open (section 5). It exists at `fa76ffd4` and is not Shared Projects'
  to fix.

---

## 14. Evidence

### 14.1 What was read, and at which versions

| Thing | Version | How |
| --- | --- | --- |
| Tortie | `fa76ffd4`, 0.118.0 plus docs | read; the pocket door run in-process with fakes on loopback and behind Funnel; two development copies run; one unsigned package run on his second Mac |
| Electron | 45.3.4 | source of `browser_mac.mm`, `electron_application.mm`, `browser.cc`, `docs/api/app.md`; framework disassembled for `uv__hrtime` |
| Node | 22.23.1 | every loopback number; disassembled for `uv__hrtime` |
| VS Code | `microsoft/vscode` at `e3d4468e` | `electronUrlListener.ts`, `app.ts`, `mainImpl.ts`, `build/lib/electron.ts` |
| Signal Desktop | main, 1 December 2026 | `Linkify.dom.tsx` |
| Chromium | main, 1 December 2026 | `external_protocol_handler.cc` |
| linkify-it | 5.0.2 | run |
| NSDataDetector | macOS on his Mac | run over made-up links |
| Tailscale | 1.102.4 here, 1.102.2 on his second Mac | foreground Funnel children; status read |

### 14.2 The tree at `fa76ffd4`

`src/main/pocket/pairing.ts:29`, `:37`, `:48`, `:95`, `:630`, `:1263`, `:1396-1398`, `:1496`, `:1536-1538`, `:1697`.
`src/main/pocket/server.ts:183-200`, `:195`. `src/main/pocket/ipc.ts:846`, `:2161`, `:2529`.
`src/main/pocket/door/listener.ts:262-281`, `:516-518`. `src/main/pocket/door/limits.ts:23`, `:31`.
`src/main/pocket/door/wire.ts:58`, `:66`. `src/main/pocket/route-ledger.ts:64`. `src/main/screen/watch.ts:93`.
`src/main/index.ts:292-298`, `:481`. `src/main/shell/pending.ts:38-48`. `src/main/config/confirm-record.ts:51`.
`src/main/tmux/supervisor.ts:549`, `:577`. `src/main/machines/ssh.ts:162-167`. `src/main/machines/tailscale.ts:156-171`.
`src/shared/path-doors.ts:247`. `electron-builder.yml:377`. `build/assert-document-types.mjs:71`.
`build/p316/node-phone.mjs:769`. `docs/research/139-a-live-session-on-the-phone.md:451-452`.

### 14.3 The scratch folder, `/private/var/tmp/tortie-wt/scratch/p376/`

`invite/` (the prototype, `results.txt`, `ablations.txt`), `attack-invite/` (its second prototype and notes), `link/`
and `attack-link/` (the saved sources and the NSDataDetector and linkify-it runs), `pair24/` and `attack-pair24/` (the
hostile clients and their runs), `funnel/` and `attack-funnel/` (the door, the echo and their numbers),
`twocopies/` and `attack-twocopies/` (the probe and the far scripts). None holds an address of his machines. The folder
is the phase's scratch and goes when the phase lands. What a later round needs is in this document.

### 14.4 The pages, all read on 1 December 2026

`tailscale.com/kb/1223/funnel` ("Last validated Jan 20, 2026"), `tailscale.com/kb/1311/tailscale-funnel` ("Last validated
Jan 26, 2026"). RFC 8252 sections 7.1 and 8.1. NVD, CVE-2026-41613 (published 2026-05-12) and CVE-2020-17148.

### 14.5 What was left, and his shell history

**His second Mac.** Nothing is left.

- The invite, link and pair24 roles and their adversaries never used it.
- The Funnel investigator made `~/tortie-p376-scratch/funnel` with a node copy and 3 client scripts, listed it, removed
  it, and removed the parent once it was empty.
- The two-copies investigator made `~/tortie-p376-scratch/twocopies`, 916 files and 470,784 KB with the app copy, listed
  and removed it, and removed the copy's 3 files outside it. A search for the scratch bundle id then found 0, and 0
  processes or p376 sockets were left.
- The Funnel adversary made `~/tortie-p376-scratch/attack-funnel` with a node copy and its client, listed and removed
  it, removed the parent, and ended its ControlMaster.
- The two-copies adversary made nothing there and ran only reads and one node dial.
- His far `~/.zsh_history` read `35268 1794954196` and his far `~/.bash_history` `45 1787091059`, before and after, in
  every report. His far Tortie, its tmux, his sign-ins and his files were only read.

**This Mac.** No Funnel child and no p376 process of the roles is left. His Tortie is still pid 784. At the Funnel adversary's end, serve
status held 8443 only, his own door's entry, as at its start. His `~/.zsh_history` and `~/.bash_history` read `740269 1796140443` and `23166 1790702242`
at the judge's start and end and at the writer's start and end. No `src/` byte changed, and nothing was committed.
