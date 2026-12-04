# Phase 378.2 — "I want to keep Phone but we should use Remote Access for Shared Projects and Machines to bucket them" — Shared Projects: a Remote Access group for Machines and Shared Projects, and sharing turns its own connection on — SPEC

Written by the spec step on 2026-12-04 in `/private/var/tmp/tortie-wt/wt-p3782`, a detached worktree at origin/main
`9ed740f7` (Phase 379's follow-up; its code is `3efdc7a0`'s). **`git diff 9ed740f7` in the worktree must be exactly Phase
378.2's delta**, this file included. The parent is `/private/var/tmp/tortie-wt/wt-p3782-parent` (`9ed740f7`, built by the
main session: `scratch/p3782/main/build.log` ends `exit 0`, read by this step); nobody edits or installs anything in it.

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
378.2" whole: his two questions of 2 December 2026 ("is there a reason while doing this relies on having the phone door
open? … its a bit of a confusing conflation?" and "why isn't there a separate settings page for sharing projects?"), his
answers the same evening ("Release now, fix next" and "I want to keep Phone but we should use Remote Access for Shared
Projects and Machines to bucket them"), its four mechanism items, its proof and its "What is NOT in this phase"; then
research 148 §13.2 (the door is Tortie's one way in from the internet and a joined Mac is a device on it), and
`build/p378/SPEC.md` (D6, D42, D45, Q6) and `build/p379/SPEC.md` (§6, D13, D23 to D29) as landed. **This phase replaces
the second half of 378's Q6** ("otherwise the sheet sends him to Settings, Phone"): the share surfaces now turn the door
on where they are. His standing rulings bind: **no regression against today** (a scenario worse than the parent is a
defect: fix it or drop the part, and name which); a phone is answered as before (no phone byte, route, hash line or
frozen set moves); just enough words; no tmux vocabulary on screen; native menus only; nothing released, tagged,
version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(settings): Remote Access holds Machines and Shared Projects, and sharing turns its connection on` (the entry's) |
| First body line | `Phase 378.2: a Remote Access group in Settings, and Share turns the connection on in place` (the entry's) |
| Semver | **A Changed item under `## Unreleased`**, written by the phase commit in the words §11.4 gives; the follow-up docs commit adds its commit link. It ships in the release after 0.119.0 |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `surfaces` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2, with an attack on the confirm path** (the entry's): it moves where two surfaces sit and where a press starts the door, and no state, hash, route or phone byte moves. The gates, ONE app run (`probe:p3782`, beside the parent), and the attack of §10: no second confirm writer, no second start of the door process, no press that confirms without the Allow face |
| The cure | The Settings rail draws Machines and Shared Projects in ONE labelled group, Remote Access, directly under Phone, which keeps its own row and page; Diagnostics stays last. With the door off, Share Project… and Settings, Shared Projects draw the Phone page's own first two steps where they drew `Turn on the door in Phone first.` and `Open Phone`: the Phone switch's own on press, the same steps, the same confirm block and its one Allow over the same lines and hash, through the same `pocket:*` channels and main methods. Once the door is on, each surface is the parent's door-on face byte for byte. One six-word sentence beside the steps says the iPhone uses the same connection; nothing the share surfaces say of their own names Phone. The door, its hash, routes and record, the phone, and main's start and confirm paths do not change |
| Menus | **None changes, and none is added.** Tortie → Settings… still opens Settings where it was; Tortie → Pair a Phone… still opens it at `#phone` (`conformance:pocket` MENU1); File → Share Project… and Join a Shared Project…, a tab's own Share Project… and the status item's rows are untouched. The rail is not a native menu, the group adds no section and no section id, and the one thing removed, Open Phone, is a DOM button on two sheets, not a menu row. CLAUDE.md's rule (a phase that adds, renames or removes a user-facing surface updates the menus) is met by naming that no surface is added, renamed or removed: two rows move inside Settings and two existing surfaces draw the Phone page's existing steps |
| Contract | **Does not move.** Read `docs/audits/contract-baseline.txt` (`[ipc.invoke.channels]` 287, `[localStorage.keys]` 40, `[env.names]` 120, `[harness.smoke.modes]` 39, `[bundle.refusals]`): this phase adds no channel (the share surfaces call `pocket:*` channels every Tortie window may already call), no `gmux.*` storage key (the group is no state), no `GMUX_*` name, no smoke mode. The probe's `P3782_*` names are read under `build/` alone and are not inventoried. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **200 → 201** (`build/assert-electron-teardown.mjs:767`): `build/p3782/probe-p3782.mjs` reaches `build/electron-run.mjs` (obligation 1) |
| CHANGELOG | One Changed item (§11.4), the phase commit's |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout and his other repositories read only; no
`npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps` runs under
`zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"`; the rest outside it with HOME and ZDOTDIR in scratch,
`HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset, and never under `sandbox-exec`. His
histories are stat'd (`stat -f '%z %m'`) before and after every run; a move across a run of yours means start nothing for
three minutes and stat again, and report if it moved again while yours ran. No real agent, key, network, ssh, second Mac
or `gh`; the Tailscale and DNS stand-ins only (`build/p330/tailscale-standin.mjs` behind `GMUX_TAILSCALE_BIN`,
`build/p332/dns-standin.mjs` behind `GMUX_POCKET_NAME_SERVERS`). No LaunchServices, `lsregister`, `open` or Apple Event.
`-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. End only pids you started, re-read by
`ps -p <pid> -o command=` right before the signal, in a `finally`; never `pkill`, `killall`, a `pgrep` pattern or a negative
pid; never stop his Tortie (a bare `Tortie`, pid 802 tonight; read it again yourself), his tmux server or his other
Claude sessions. His live profile, keychain, `~/.ssh`, `~/.claude`, `~/.codex`, `~/.gemini`, any conversation store and
any crash report are never opened. Every Electron goes through `build/electron-run.mjs` inside `build/harness-socket.mjs`
with a scratch profile, HOME and socket, under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p3782-<role>`,
released in a trap); `uptime` before each heavy command, waiting while the one-minute load is above 150; `df -h /` before a
build (under 8 GB free, stop); the Electron count once at the end with CLAUDE.md's command. Scratch is
`/private/var/tmp/tortie-wt/scratch/p3782/<role>/`. **THE REPOSITORY IS PUBLIC**: "he", "the second person", no names, no
host name of his machines; every fixture name and path is invented. smoke, smoke:t1, smoke:t3 and packaging are the main
session's.

**ELECTRON IS NOT UNPACKED IN THE WORKTREE** (§0.1 item 11). Before any Electron runs from the worktree (the probe at HEAD,
an integrator's or verifier's app run), the main session unpacks it there as it did for the parent (the parent's
`node_modules/electron/dist` and `path.txt`); no builder runs `npm install`, `npm ci` or the electron install script.

## 0.1 What the parent does, run rather than read (each binds)

Three launches of the parent under the lock (§2), each a fresh scratch profile with the door off, the Tailscale stand-in
named and stat'd, the DNS stand-in in the reading script's process, every probed registry row hidden and `agents:list`
read back (nothing resolved), the app's PATH closed. Electron 45.3.4, the parent's own unpack.

1. **The rail.** The Settings window at its own 760 × 560 frame is 760 × 532 inside; set to its 640 × 480 minimum through
   main it is 640 × 452 inside (the title bar is 28 px). At both sizes the rail draws 12 rows, each 32 px tall and 183 px
   wide at x 8, 34 px apart (32 and the 2 px gap): General at y 12, Machines (the 7th) at y 216, Phone at y 318, Shared
   Projects at y 352, Diagnostics at y 386. The rail's content is 430 px (12 + 12 of padding, 12 rows, 11 gaps): **102 px to
   spare at the window's own size and 22 px at its minimum.** `.set-nav` is `overflow-y: visible` and its rows are flex
   items free to shrink, so a rail taller than the window would squeeze every row below 32 px rather than scroll; at the
   parent it never is taller.
2. **Every page with the door off** (words and elements in `main.set-content`, whose box is x 200, 560 wide): General
   279 / 77, Agents 1,206 / 324, Keyboard 2,439 / 693, Launch defaults 133 / 137, SpecStory 162 / 31, Appearance 219 /
   144, Machines 15 / 5, Catch Me Up 236 / 34, Architecture 17 / 15, Phone 54 / 42, Shared Projects 15 / 12, Diagnostics
   81 / 23.
3. **Phone** reads, top to bottom: `Phone` · `Let my phone reach this Mac` · `Your iPhone needs only the Tortie app. This
   Mac needs Tailscale (free).` · `1 Tailscale on this Mac Installed What’s this?` · `2 Publish this Mac` · `3 Pair your
   phone` · `PHONES No phone yet.` · `ALERTS Apple push key Not chosen. Only Tortie’s publisher can send alerts for now.
   Choose…`; its switch, labelled `Let my phone reach this Mac`, unchecked; the pair card's stage `start`; no confirm block.
4. **Machines** (none added) reads `Machines` · `Tortie can keep your work running on another machine you own.` · `Add a
   machine`.
5. **Shared Projects** (nothing shared) reads `Shared Projects` · `Claude Code sessions only` · `Turn on the door in Phone
   first.` · `Open Phone`: the title at (224, 24) 512 × 28, the glyph line at (224, 60) 512 × 20, and one card at (224, 96)
   512 × 42 holding the sentence and the button.
6. **The Share sheet** (a project `p1` added and a shell made in it, File → Share Project… clicked in main) reads
   `Share` · `Turn on the door in Phone first.` · `Open Phone` · `Cancel`, a 480 × 154 sheet, **with no project name in its
   title**, at its first read and two seconds later. Main's refused draft carries `name: ''` (`proposeShare`'s refusal
   branch, `src/main/pocket/ipc.ts:3108-3118`; the no-host branch, `src/main/sharing/ipc.ts:297`), and `shareTitle(draft?.name
   ?? props.name)` (`src/renderer/sharing/ShareSheet.tsx:391`) keeps the empty string, which is not nullish. A refused
   draft with the door on (eight invites open, a full door) has the same title. Phase 378's own row S1 draws its refused
   draft with `name: 'p1'`, so it never saw this. No Mode row and no Make link with the door off.
7. **The main window styles the share sheet's own stylesheets and not Settings'.** `phone-section.css` (imported by
   `ShareSheet.tsx`) styles `.phone-step`, `.phone-block` and `.phone-confirm-head` there, and `sharing.css` styles
   `.sharing-steps`; `settings.css` is not loaded, so `.set-card`, `.set-row`, `.set-config-actions`, `.set-disclosure`,
   `.set-config-lines`, `.set-config-warning`, `.set-inline-btn` and `.set-switch` read `display: block` with no margin,
   padding or border on a bare node in the main window. The step bodies and the confirm block use five of them (D11).
8. **Main at a fresh launch**: pocket `state: off`, `confirmState: never`, `tailscale: installed` (the stand-in's stat),
   `confirmable: false`, `setupActions: []`, and a refusal sentence no face draws while the door is off; sharing `doorOn:
   false`, no Mac, no invite. The Tailscale stand-in logged 0 commands and the DNS stand-in answered 0 questions: a door
   that is off runs and asks nothing. No real Tailscale in any sample.
9. **The renderer's one way to the door today** (read): `pocket.confirmDoor` once (`src/renderer/settings/PhoneSection.tsx:
   1313-1323`, inside the section's `confirmDoor` helper), `pocket.setDoor` once (`:1325-1330`), `pocket.recheck` twice in
   ONE effect (`:1181-1188`), and ONE element carrying `data-phone-confirm` (the step body's confirm case, `:830-889`), all
   in `PhoneSection.tsx`; the main window calls no `pocket:*` channel. The channels are registered by the one typed
   registrar, which refuses only a sender Tortie did not create (`src/main/pocket/ipc.ts:4194-4219`), and `pocket:changed`
   goes to every window (`src/main/typed-events.ts:50-60`), so the main window may call and hear them as Settings does.
10. **What reads the code this phase touches.** `conformance:pocket`'s SU2, SU6, SU9, D6 and D10 read "the sheet's
    surface", `PhoneSection.tsx` and every file under `src/renderer/settings/phone/` (`phoneSurfaceFiles`,
    `build/conformance-pocket.mjs:2765`); SU7 and AR8(c) read `PhoneSection.tsx` alone (`:13617`, `:14701`). Vitest pins the
    return effect's text and its two `recheck(` in `PhoneSection.tsx` (`p3331-steps.test.tsx:1354`) and the confirm
    helper's two `confirmDoor(` there (`p316-phone-section.test.tsx:966`), and p3331's live harness reads the element the
    Phone steps card's body returns as the section's whole props (`sectionProps`, `p3331-steps.test.tsx:1273-1278`:
    `onSetDoor`, `onRetryDoor`, `wished` among them). The phone quotes `BTN_TRY_AGAIN`, `BTN_ALLOW`, `BTN_PAIR`, `BTN_CANCEL`, `BTN_REMOVE`,
    `CODE_EXPIRED`, `ALERTS_GROUP` and `PHONE_TITLE` by their declarations in `PhoneSection.tsx`
    (`ios/Tortie/Style/Copy.swift`'s `/// Mac:` and `/// Names:` lines), so those declarations do not move.
    `ablation:p313` has 24 arms on `PhoneSection.tsx`: SU07 and SU08 anchor on the return effect's
    `    if (document.hasFocus()) …` line (`build/ablation-p313.mjs:5288`, `:5298`) and SU21 on
    `        linesRead: current.confirmLines,` (`:5434`).
11. **The worktree's `node_modules/electron` has no `dist/` and no `path.txt`**; the parent's has Electron 45.3.4. A launch
    from the worktree's helpers ended at once with `…/Electron.app/Contents/MacOS/Electron is not there`, so this step ran
    its launches from the parent's helpers (Phase 378.1's spec step did the same). The census inside
    `build/electron-run.mjs` runs `tmux`, so a probe needs `tmux` on its own PATH: launch 1's census read `ENOENT` and that
    run ended 1 after every reading but the sheet had been taken.
12. **The parent's build** (`scratch/p3782/main/build.log`, read): the eager set is 2 chunks, **1,782,152 raw and 459,510
    gzip**; 200 scripts under `build/` reach `build/electron-run.mjs` against a floor of 200; 306 check scripts classified.

## 1. The answer first

The rail keeps its twelve sections and moves one: Machines leaves its place after Appearance and joins Shared Projects in
a group labelled Remote Access, drawn directly under Phone and set 6 px off the rows around it, with Diagnostics last
(D1). The group is data on the existing section list, drawn by one pure function, with no state; the rail measures 448 px
against the minimum window's 452, so no row shrinks and nothing scrolls (D2). With the door off, Share Project… and
Settings, Shared Projects draw `phone/Connection.tsx`: the Phone page's steps 1 and 2 from the same composer, frame and
step bodies, its confirm block among them, with the Phone switch's own press, through the same channels and main methods
(D3 to D6). `PhoneSection.tsx` exports, with their bodies moved verbatim, the one return effect, the one confirm call, the
one switch call and the step pieces, so the renderer still has exactly one place that confirms, starts or re-reads the
door and exactly one confirm block, and every rule and test that reads `PhoneSection.tsx` keeps reading it there (D4).
Once the door is on, the page hides the connection and the sheet asks main for its draft once more, as the parent asks,
and draws the parent's door-on face (D7). The sheet's title names the project when main's draft names none (D8). Three
new words and one sentence, `Your iPhone uses the same connection.`, drawn once beside the steps; main's two door
sentences lose "Phone" (D9). The confirm block keeps main's words, phones included, because its Allow records them (D10).
The main window gets the five Settings rules the step bodies use, restated with their own specificity (D11). The Phone
page, the Machines page and every other page are the parent's, held by markup recorded from the untouched tree and by the
app run (D12); links and menus land where they did (D13).

## 2. What the spec step ran

Every command but the launches ran under the history block. The script and records are in
`/private/var/tmp/tortie-wt/scratch/p3782/spec/`: `read-parent.mjs` (sha256 `d03b5122…ab926`), the reports
`parent-reading.json` (launch 3, `999d3517…c9dafc`), `parent-reading-run1.json`, `parent-reading-run2.json` and their logs.
The script is scratch and never committed; it opens File → Share Project… as `probe:p378` does (a project added through
`window.__p293.addProject`, a shell made in it so it is the tab in front, the native row clicked in main) and resizes the
Settings window through main's inspector.

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `df -h /`, the parent's build log (01:49) | 0 | histories `741062 1796317348`, `23166 1790702242`; 40 GiB free; `build.log` ends `exit 0` | load 4.0 |
| 2 | reads: `git log`, `git status`, `grep`, `sed`, `wc` over §0.1's files | 0 | the worktree clean at `9ed740f7` | — |
| 3 | `node --check read-parent.mjs` | 0 | | — |
| 4 | `lock.sh try p3782-spec` → `electron.lock`; `harness-socket.mjs --fresh gmux-p3782s` from the worktree | 0 (the script 1) | §0.1 item 11: no Electron in the worktree, nothing launched | 1 s, load 21.1 |
| 5 | launch 1, from the parent (outside the block, `env -i`, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` in scratch), released by its trap | 1 | every reading of §0.1 but item 6; the census could not run `tmux` | 37 s, load 15.6 → 11.3 |
| 6 | launch 2, `tmux` on the reading script's PATH, a shell in `p1` | 0 | the sheet missed by a reader that looked for `Share p1` (item 6's defect) | 35 s, load 9.5 → 6.7 |
| 7 | launch 3, the sheet read by its own `data-sharing-sheet` | 0 | §0.1 item 6 | 21 s, load 2.8 → 2.7 |
| 8 | the Electron count with CLAUDE.md's command; `ps` for the run's names; the scratch socket folder; `lock.sh status` | 0 | his Tortie (pid 802) and other apps' crash handlers alone; no process or socket of the run left; every slot free | — |
| 9 | the three run folders removed (34 MB) | 0 | the reports kept | — |

**His histories** read `741062 1796317348` and `23166 1790702242` at every reading, before and after each launch.

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **The rail's order.** General, Agents, Keyboard, Launch defaults, SpecStory, Appearance, Catch Me Up, Architecture, Phone, then the group **Remote Access** holding **Machines then Shared Projects**, then Diagnostics. Machines is the one row that moves; every other keeps its order. Phone keeps its own row, directly above the group and outside it | His "bucket them". Shared Projects already sits after Phone, so the group sits there and only Machines moves. A group at Machines' old place would put Catch Me Up, Architecture and Phone directly under it, where they read as its members; here only Diagnostics follows, set off by the group's own margin. Diagnostics last is Phase 87's | his answer; mechanisms 1 and 2 | R1, R3, R4 |
| D2 | **A group with no new state.** `SECTIONS` rows gain an optional `group: 'remote-access'` (Machines and Shared Projects); `RAIL_GROUPS = { 'remote-access': 'Remote Access' }`; a pure exported `railRuns(sections)` answers the runs in order; an exported pure `SettingsRail` draws a run that has a group as `<div className="set-nav-group" role="group" aria-labelledby="set-nav-group-remote-access" data-settings-group="remote-access">` holding `<div id="set-nav-group-remote-access" className="set-nav-group-label">Remote Access</div>` and the run's buttons, which are unchanged. No React state, no stored key, no collapse; ↑↓ walks `SECTIONS`, which is the drawn order; ids and hashes unchanged. CSS, tokens only: `.set-nav` padding `var(--space-4)` all round (was `var(--space-5) var(--space-4)`), `overflow-y: auto`, `.set-nav > * { flex-shrink: 0; }`; `.set-nav-group` a flex column, gap `var(--space-1)`, margin `var(--space-2) 0`; `.set-nav-group-label` height and line height `var(--lh-xs)`, padding `0 var(--space-5)`, `var(--text-xs)`, `var(--weight-semibold)`, `var(--track-caps)`, uppercase, `var(--text-muted)`. The rail is then 8 + 9 × 32 + (4 + 16 + 2 + 32 + 2 + 32 + 4) + 32 + 10 × 2 + 8 = **448 px** against 452 at the minimum and 532 at the window's own size: every row whole at 32 px and nothing scrolls at either; the label sits 6 px under Phone and Diagnostics 6 px under the group, against 2 px between rows; the label lines up with the rows' icons | §0.1 item 1 measured the room (22 px at the minimum with today's padding, less than a label and two separations need); S13's rows; the house's 11/600 uppercase group label. `overflow-y: auto` and no shrinking are the net for a later row: it scrolls, never squeezes | mechanism 2; DESIGN-SPEC S13 | R2, R5; probe RAIL |
| D3 | **One connection, the same main-side calls.** The share surfaces turn the door on through exactly the channels and methods the Phone page uses: `pocket:status` and `pocket:changed`; `pocket:setDoor` → `PocketHost.setDoor` (the switch's on press and Try again; its queued read, `ipc.ts:3581`); `pocket:confirmDoor` → `PocketHost.confirmDoor` (`:3846`) → `confirmPocketDoor`, the ONE writer of the door's record and allowed set (AR4, AR8) → `queueStart()` → `start()`, one start in flight (Q2, `:1943`, `:1968`); `pocket:recheck` → `PocketHost.recheck` (`:1997`, the return); `pocket:openApproval`; `pocket:setupAction`. The sharing side reads `sharing:status` and `sharing:changed` (`doorOn`, `:3032`) and, once on, asks `sharing:proposeShare` as the parent does. No channel, main method, bridge member or event is added; under `src/main/` only two sentences change (D9) | research 148 §13.2: one way in; a second door doubles the tested surface | the entry's charter | RA1; C3; probe SH counters |
| D4 | **One way in from the renderer, kept in `PhoneSection.tsx`.** It exports, bodies moved verbatim from the connected section: `useDoorReturn(api, adopt)` (the one return effect: `recheck(` twice, `onWindowLooked` once, parameters named `api` and `adopt` so the effect's text does not change), `confirmDoorRead(api, current)` (the one `api.confirmDoor({ linesRead: current.confirmLines, hashRead: current.confirmHash })`), `setDoorTo(api, on)` (the one `api.setDoor({ on })`), and `DoorStepPieces`, the step bodies' loop and piece drawers (confirm block, approval block, setup presses, Try again, lines, disclosures) over a NARROW props type: `status`, `busy`, `onConfirmDoor`, `onRetryDoor`, `onOpenApproval`, `onSetupAction` and an optional `pairCard(pair)`. `StepBody` keeps its props and its place in PhoneView's steps card (`body={(face) => <StepBody {...props} stage={stage} face={face} />}` byte for byte, because p3331's harness reads that element as the section's props) and renders `DoorStepPieces` with the pair card bound. The section's own `confirmDoor` and `setDoor` helpers call `confirmDoorRead` and `setDoorTo`; its return is `useDoorReturn(api, adopt)` where the effect was. The piece drawers keep their own names and their local `status`, so SU6's and AF3's textual reads (`status.confirmLines`, `status.confirmFace`, `status.routesOffered`, `funnel.asksApproval`) find the block as they find it today. Nothing else in the renderer names `.confirmDoor(`, `.setDoor(` or `.recheck(` or carries `data-phone-confirm` | One call site per press is the attack's proof: no second confirm writer and no turn-on outside a press. Keeping them in `PhoneSection.tsx` keeps SU2, SU6, SU7, AR8, both vitest pins and the phone-quoted words where they are read, and makes no import cycle (`Connection.tsx` imports `PhoneSection.tsx`, never back) | the attack; §0.1 items 9, 10 | RA1, RA2; SU2, SU6, AR8 and vitest `p3331-steps:1354`, `p316-phone-section:966` stay green; `ablation:p313` SU21 re-pointed (D15) |
| D5 | **The connection view, `src/renderer/settings/phone/Connection.tsx`.** `connectionFaces(status)` is `checklistOf(status, 'start', false)` cut to its first two faces (Tailscale on this Mac, Publish this Mac) with step 1's `whats-this` disclosure dropped; its step 3 never draws. Drawn by `StepsCard` with every body by `DoorStepPieces` and no pair card. Two frames. **`settings`**: a card holding one row (`CONNECTION_LABEL`, `CONNECTION_SAME` as its caption, and the house `Switch`, checked while main's state is not `off`, its press `setDoorTo(api, on)`), then the steps in `set-card phone-steps`. **`sheet`**: the steps in `sharing-steps phone-steps` (StepsCard gains an optional class, its default today's), then `CONNECTION_SAME` as one line, then the sheet's actions row, `Cancel` (the sheet's cancel ref, focused at open as today) and `Turn on` (`btn btn-primary`, `data-sharing-press="turn-on"`, never focused, Return does not press it; drawn while main's state is `off` or not yet read, disabled while busy or unread; its press `setDoorTo(api, true)`). Try again is `setDoorTo(api, true)`, as on Phone. Main's refusal of a press is one line above the steps (`set-row-error phone-error` with `role="alert"` in Settings, `modal-error` in the sheet). It pairs nothing: no wish, no code, no pair card, no `beginPairing` | "the SAME steps, the SAME Allow"; What's this? is dropped because its sentence (`POCKET_REACH_HONESTY`) says "Your phone reaches this Mac … Only a phone you pair gets an answer", which a joined Mac makes false; `CONNECTION_SAME` is the one explanation | mechanism 3 | C5, RA2 |
| D6 | **What each surface shows** (main's status decides; the faces are Phone's steps 1 and 2): **off**: step 1 `Installed` (or `Not installed` with Get Tailscale when main lists it), step 2 empty; Settings draws the switch off, the sheet draws Turn on. **reading**: step 1 `Checking…`. **lines to allow**: step 1 the account and tailnet, step 2 `Read, then allow` with the confirm block (main's face, Allow, Details shut). **changed**: step 2 `Changed since you allowed it` with the block. **starting**: step 2 `Starting Tailscale Funnel…`. **waiting on Tailscale's approval**: step 2 `Waiting for Tailscale` with `Tailscale needs your OK, once.`, Approve in Tailscale and What this allows (or the elsewhere sentence and the address as selectable text). **restarting**: step 2 `Tailscale stopped publishing the door. Tortie is trying again.` **refused by Tailscale**: step 1 `Not running`, `Signed out` or `Not installed`, its line, Open Tailscale or Get Tailscale only when main lists it, the quiet Try again. **refused at the start** (not approved, shields up, ports): step 2's line, Copy link only when listed, Try again. **a press main refused**: main's sentence, one line. **on** (`doorOn`): Settings hides the connection; the sheet draws the parent's door-on face (D7). The sheet's Turn on and Settings' switch are the only presses outside the steps | the brief's (2): starting, the approval wait and failure, on both surfaces | the brief | C5 over each; probe SH, SP, FA |
| D7 | **Back to the parent's faces once the door is on.** Shared Projects draws `<Connection frame="settings" />` only while `status !== null && !status.doorOn`, the parent's condition for its card, so with the door on the page is the parent's byte for byte. The share sheet follows `sharing:changed` from its mount while no link has been made; when `doorOn` turns from false to true it asks main for the Sessions draft once more exactly as the parent asks (`proposeShare(folder)`, one argument) and draws the parent's door-on face byte for byte (Mode, the share line, This Mac can be reached, Details, Make link); after Make link its status is frozen as the parent's is (the made face does not follow) | the press lands on the face the parent draws, and nothing about a door-on share changes | mechanism 3 | C4; U2, U3; probe SH, SP |
| D8 | **The sheet's title names the project when main's draft names none**: `shareTitle(draft !== null && draft.name.length > 0 ? draft.name : props.name)` | §0.1 item 6: the parent titles the door-off and the refused sheet `Share` alone. The door-off face is this phase's; the refused face gains the name, a fix and no regression | measured | C1 |
| D9 | **The words** (§5): `CONNECTION_LABEL = 'Let other Macs reach this Mac'`, `CONNECTION_SAME = 'Your iPhone uses the same connection.'`, `BTN_TURN_ON = 'Turn on'`, appended to `sharing-copy.ts`; `NEEDS_DOOR` and `BTN_OPEN_PHONE` deleted; the group label `Remote Access` in `SettingsApp.tsx` beside the section labels. Nothing the share surfaces say of their own names Phone (word-bounded, any case; `iPhone` is not that word), in any face. `CONNECTION_SAME` is declared once and drawn by one JSX site, `ConnectionView`, once per face: it is beside the steps on both surfaces because the confirm face on both names phones (D10). Main's two door sentences, `SHARE_NEEDS_DOOR` (`src/main/pocket/invites.ts:201`) and `NO_DOOR` (`src/main/sharing/ipc.ts:118`), both `Turn on the door in Phone first.` today, become `Turn on the connection first.` (the sheet can still draw them, as a refused draft or a refused Make link, when the door turns off between a draft and a press) | mechanism 4; "just enough words": 6 words for the one sentence; the share sheet reads 19 words with the door off where the parent read 11 (`Share`, 7, 2 and 1) and does the work in place; the page reads 26 where it read 15, under the brief's page ceiling of 36 | mechanisms 3, 4 | RA3; C6; `p378-door.test.ts:802`, `:819` and `p379-registrar.test.ts:93` moved |
| D10 | **The confirm block keeps main's words on the share surfaces**: its face (`Reachable at`, `Your phone can`, `Phones`, `Alerts`), Details' hashed lines (a paired phone's line among them), `POCKET_CONFIRM_WARNING`, the honesty sentence and the Funnel right, all as Phone draws them, byte for byte | its Allow records exactly those lines under that hash (refusal 8); other words would be a second face agreeing to less than the hash covers, and AF1 to AF3 hold one composer and one drawing. `CONNECTION_SAME`, beside it, is why phones appear | refusal 8; build/p333121/SPEC.md | C5 (the block's markup equal to Phone's for the same status) |
| D11 | **The main window's styles for the step bodies.** `sharing.css` restates, under `:where(.modal.sharing-sheet)`, settings.css's rules for `.set-config-actions`, `.set-disclosure` (with its `> summary`, `> summary:focus-visible`, `[open] > summary`, `> .set-section-caption` and `> .set-section-caption + .set-section-caption`), `.set-config-lines` (and `li`), `.set-config-warning`, `.set-section-caption` and `.set-inline-btn` (with `:hover:not(:disabled)`, `:disabled`, `:focus-visible`), each declaration block byte for byte settings.css's. `:where()` gives each the specificity it has in settings.css, so `phone-section.css`'s two-class overrides inside a step decide in the sheet exactly as on the Phone page, and in the Settings window the two equal rules change nothing. `settings.css` itself is never loaded in the main window | §0.1 item 7; Phase 379 restated the segments in `sharing.css` for the same reason. Loading `settings.css` there would also restyle the session manager's `.set-row-caption` | precedent, measured | C7; probe SH (inside the sheet `.set-config-actions` reads `display: flex`) |
| D12 | **The Phone page, the Machines page and every other page are the parent's.** Markup recorded from the untouched tree (§6 U1 to U3) holds PhoneView, the door-on Shared Projects page and the door-on share sheet byte for byte; the app run compares every page but Shared Projects, and the Phone page at rest, with its lines waiting and published, with the parent's rectangles and words. `probe:p3331` and `probe:p3332` read the Phone section and `probe:p378` the door-on sheet by hooks this phase leaves as they are, so each still applies | no regression; mechanism 1; "any change to the Phone page's content or the Machines page's content" is not this phase | the entry | U1 to U3; probe PAGES, PH |
| D13 | **Links and menus land where they did.** `sectionFromHash` reads the same twelve ids (`#phone`, `#machines`, `#shared-projects` among them; no id for the group); `settingsSectionOf` keeps exactly `phone` and `launch-defaults` (`src/main/settings/window.ts:47`, its test `p362-settings-quitting.test.ts:151`); Pair a Phone… opens `#phone` (MENU1). The main window's Open Phone handler (`lazy-modals.tsx:134-137`, `openSettings()` with no section) and Settings' (`SettingsApp.tsx:284`, `SharedProjectsSection.tsx:800-803`) go with the button | mechanism item "a menu deep link to `#phone` still lands on Phone" | the entry's proof | R6; MENU1; probe DL |
| D14 | **Stated, not fixed.** Turning the connection off is the Phone page's switch, `Let my phone reach this Mac`, unchanged. The confirm block on the share surfaces names phones (D10). Main's `no-name` refusal says "nothing for a phone to reach" and rides the shared steps when Tailscale gives the Mac no name. A published door with a route waiting for its Allow reads `doorOn` true, so that Allow stays on Phone. A joining Mac's page draws the connection when its own door is off, as the parent drew `Turn on the door in Phone first.` there, though a join needs no door of its own. The rail has 4 px to spare at the minimum window; a thirteenth row will scroll it. The 0.119.0 changelog line ("turn that on in Settings, Phone first") is released and is not edited | each a choice said so a later round decides it on purpose | — | — |
| D15 | **The gates move with the code.** `conformance:pocket` gains RA1 to RA3 with in-gate self-tests (§7). `ablation:p313`'s SU21 is re-pointed to `confirmDoorRead`'s text (its anchor's indent changes from 8 to 4 spaces); SU07 and SU08 keep their anchor, because the return effect's text and indent do not move inside `useDoorReturn`. CLAUDE.md's `conformance:pocket` row names the new files and rules (§11.2) | a rule that reads moved code must read it where it went | CLAUDE.md, the gates' own rule | RA self-tests; `P313_ONLY=SU07,SU08,SU21 npm run ablation:p313` red on SU2, SU2, SU6 |
| D16 | **The bundles.** The main window's modals chunk, which is lazy, gains `Connection.tsx`, `PhoneSection.tsx` and its imports once `ShareSheet.tsx` imports the connection; the builder may load it behind `lazyDoor` (as `SharedProjectsSection.tsx` loads the setup sheet), and the eager set must not move | the eager budget is the launch's | `build/assert-probe-containment.mjs` | the build's eager-set line equal to the parent's 1,782,152 raw and 459,510 gzip (§0.1 item 12) |
| D17 | **The app run** is a new probe, `build/p3782/probe-p3782.mjs` (`probe:p3782`), §8 | the entry's proof, run rather than read | the brief's (5) | its graders' self-test |

## 4. The design, file by file (builder `surfaces`)

- **`src/renderer/settings/SettingsApp.tsx`**: `RailGroupId = 'remote-access'`, `RAIL_GROUPS`, `SECTIONS` rows with an
  optional `group` (Machines moved after Phone; both grouped), `railRuns`, `SettingsRail` (pure: the nav, its runs, the
  active row's `aria-current`, the ↑↓ handler handed in), and `SettingsApp` drawing `SettingsRail`. `<SharedProjectsSection
  onOpenLaunchDefaults=… />` (no `onOpenPhone`). Phase 378's comment ("its page sends a person there when the door is off")
  and Machines' comment rewritten for the group; `export function SettingsApp` and its `ensureScan()` effect stay
  (`p164-scan-on-demand.test.ts:194` reads them).
- **`src/renderer/settings/settings.css`**: D2's rules.
- **`src/renderer/settings/PhoneSection.tsx`**: D4's four exports; one header paragraph ("Phase 378.2: four exports, and
  why they live here"). The drawn page byte for byte (U1).
- **`src/renderer/settings/phone/StepsCard.tsx`**: an optional `className`, default `'set-card phone-steps'`; its imports
  stay `react`, `../../icons`, `./steps` (`p3331-steps.test.tsx:1690` holds them).
- **`src/renderer/settings/phone/Connection.tsx`** (new): `connectionFaces`, `ConnectionView` (pure, both frames, all
  words from `sharing-copy.ts`), `Connection` (connected: `pocket.status()` and `pocket.onChanged`, `useDoorReturn(api,
  adopt)`, a local `run` for busy and error, a local `confirmDoor` helper calling `confirmDoorRead(api, current)` once and
  called once inside the live `onConfirmDoor` it hands the view, a local `setDoor` helper calling `setDoorTo(api, on)` once
  and called only inside the live `onSetDoor`, `onTurnOn` and `onRetryDoor` it hands the view, `api.openApproval()` and
  `api.setupAction(action)` on their presses). It names no `nameCheck`, `nameProgress`,
  `pairable`, `beginPairing`, `allowPhone`, `confirmLines`, `confirmHash`, `confirmFace` or `routesWaiting`. Being under
  `phone/`, it is read by every `conformance:pocket` rule that reads the sheet's surface (SU2, SU6, SU9, D6) and by p3331's
  surface rows; being under `src/renderer/settings/`, by `conformance:machines` 132 (it calls none of 132's starters from an
  effect or a push) and 134 (it draws no menu).
- **`src/renderer/settings/SharedProjectsSection.tsx`**: the door-off card becomes `<Connection frame="settings" />`;
  `onOpenPhone` leaves the view's props, the section's props and its ShareSheet; header item 2 rewritten.
- **`src/renderer/sharing/ShareSheet.tsx`**: with the door off and no link made, the title and `<Connection frame="sheet"
  onCancel={…} cancelRef={…} />` and nothing else; D7's follow and re-ask; D8's title; `onOpenPhone` leaves both props
  types; the header's paragraph on Phase 378.2.
- **`src/renderer/sharing/sharing-copy.ts`**: D9 (a Phase 378.2 block appended at the end, as 379 appended its words).
- **`src/renderer/sharing/sharing.css`**: D11's block.
- **`src/renderer/app/lazy-modals.tsx`**: the share sheet handed no `onOpenPhone`; its header's Open Phone sentence gone.
- **`src/main/pocket/invites.ts`**, **`src/main/sharing/ipc.ts`**: D9's sentence, nothing else.
- **`docs/DESIGN-SPEC.md`**: S13's nav rail line names the one group (its label, its rows, the 6 px separations).

**The DOM hooks the probe reads** (fixed here, so the two builders agree): the rail group `[data-settings-group=
"remote-access"]` with the label `#set-nav-group-remote-access.set-nav-group-label`; the connection's root
`[data-connection="settings"]` or `[data-connection="sheet"]`; the Settings frame's row `[data-connection-switch]` and its
switch `button[role="switch"][aria-label="Let other Macs reach this Mac"]`; the sentence `[data-connection-note]` in both
frames; the sheet's press `button[data-sharing-press="turn-on"]`; inside the steps, Phone's own hooks
(`[data-phone-step]`, `[data-phone-step-state]`, `[data-phone-confirm]`, `[data-phone-action="confirm-door"]`,
`[data-phone-confirm-details]`, `[data-phone-approval]`, `[data-phone-action="retry-door"]`).

## 5. The words

| Word | Where | Count |
| --- | --- | --- |
| `Remote Access` | the rail's group label (drawn upper case by CSS) | 2 |
| `Let other Macs reach this Mac` | Settings frame: the switch row's label and the switch's `aria-label` | 6 |
| `Your iPhone uses the same connection.` | both frames, once (the one sentence) | 6 |
| `Turn on` | the sheet's press | 2 |
| `Turn on the connection first.` | main's `SHARE_NEEDS_DOOR` and `NO_DOOR`, equal | 5 |
| deleted | `Turn on the door in Phone first.` (renderer and main), `Open Phone` | — |

**Each face at rest** (counted as `p378-surfaces.test.tsx`'s `wordsOf` counts: shut details by their summary, nothing
`aria-hidden`): the share sheet with the door off and Tailscale installed, **19** (`Share p1`, `Tailscale on this Mac`,
`Installed`, `Publish this Mac`, the sentence, `Cancel`, `Turn on`; the parent's 11); Settings, Shared Projects with the
door off and nothing shared, **26** (the title, the glyph line, the label, the sentence, the two steps; the parent's 15).
The door-on faces are the parent's: the sheet's 34 and 37 (S3) and the page's 29 (S3) do not move.

## 6. The rows (builder `surfaces`)

Every title BEGINS with its row id; each is shown red under its own ablation (the builder's, the file restored by sha256
after each), named in the report. **First, before any code changes**, the builder writes U1 to U3 and generates their
fixture from the untouched worktree (which is the parent's code), records the sha256 of the fixture and of each source
file it was rendered from, and runs them green; only then does code change. The fixture is written only when
`P3782_WRITE_UNCHANGED=<path>` names a path outside the repository, never in a battery. The test is written as HEAD will
need it (no `onOpenPhone` prop): vitest does not type-check, so it renders the untouched views all the same, and the
door-on markup does not depend on that prop.

| Row | File | Holds | Red without it |
| --- | --- | --- | --- |
| R1 | `settings/__tests__/settings-sections.test.ts` | the twelve ids in D1's order; Diagnostics once and last; no `usage` | the parent's order |
| R2 | same | `railRuns(SECTIONS)` is three runs: nine ungrouped, `remote-access` holding `machines` then `shared-projects`, `diagnostics`; `RAIL_GROUPS['remote-access'] === 'Remote Access'` | a flat rail |
| R3 | same | Phone has no group and is the row directly before the group's first | Phone inside the group |
| R4 | same | Diagnostics has no group (the group does not run to the end) | Diagnostics grouped |
| R5 | same | `SettingsRail`'s markup: exactly one `role="group"`, `aria-labelledby` naming an element whose text is `Remote Access`, holding exactly the Machines and Shared Projects buttons in that order; every other button outside it; the active row `aria-current="page"` | a second group, an unlabelled group, a button outside it |
| R6 | same | every id lands from its hash, the grouped two among them; `#remote-access` and `#Remote-Access` land nowhere | a group id added to `SectionId` |
| U1 | `settings/__tests__/p3782-unchanged.test.tsx` (new) | `PhoneView`'s markup, byte for byte the fixture, over at least: off, Tailscale missing, reading, stopped (a return re-checks and not), signed out, lines to allow (whole face), changed, routes waiting on a published door (the new face), starting, approval opens, approval elsewhere, restarting, not approved with Copy link, shields up, ports taken, published naming with progress, ready unreadable, a code showing (a fixed payload), a phone presenting | D4's move altering a drawn byte |
| U2 | same | `SharedProjectsView` with the door on, byte for byte the fixture: nothing shared; one Mac and one link; an Orchestrator group with keys; Joined with an Orchestrator join | the connection drawn with the door on |
| U3 | same | `ShareSheetView` with the door on, byte for byte the fixture: before the press, after it, a refused draft named `p1`, an Orchestrator draft and its folder faces | any door-on change |
| C1 | `sharing/__tests__/p3782-connection.test.tsx` (new) | `ShareSheetView` door off with main's real refused draft (`name: ''`): title `Share p1`; `[data-connection="sheet"]`; steps `tailscale` and `publish`, no `pair`; the sentence once; `Cancel` and `Turn on` (`btn btn-primary`, `data-sharing-press="turn-on"`); no Mode row, no Make link, no `Open Phone`, no word phone | (a) the parent's door-off branch; (b) the parent's title expression |
| C2 | same | `SharedProjectsView` door off: `[data-connection="settings"]` above the groups (its switch row labelled `CONNECTION_LABEL`, unchecked, the sentence as its caption, two steps); door on: no `data-connection` | (a) the parent's card; (b) the connection drawn whatever `doorOn` says |
| C3 | same | `Connection` over a fake pocket bridge, in p3331's harness shape (React's effects collected, the steps card's props read): at mount `status()` and, with focus, one `recheck()`, and no `setDoor` or `confirmDoor`; Turn on and the switch's on press each one `setDoor({ on: true })`; the switch's off press `setDoor({ on: false })`; Try again `setDoor({ on: true })`; Allow one `confirmDoor` handed the status's own `confirmLines` and `confirmHash`; a status push confirms nothing | (a) Turn on that also confirms; (b) an effect that confirms; (c) Allow that does not call `confirmDoor` |
| C4 | same | `ShareSheet` over a fake sharing bridge: a push with `doorOn` false asks nothing; the push that turns it true asks `proposeShare` once more with exactly one argument and draws the door-on face; after a made link a push changes nothing | (a) the parent's one-time read; (b) a re-ask carrying a second argument |
| C5 | same | for every status of U1's list but the pairing faces, `ConnectionView`'s steps markup equals `PhoneView`'s steps 1 and 2 markup for the same status, step 1's `[data-phone-whats-this]` alone absent (the confirm block and the approval block among them, byte for byte) | (a) step 3 drawn; (b) What's this? kept; (c) a body composed by the connection itself |
| C6 | same | no `/\bphone\b/i` in any face's text outside `[data-phone-confirm]`; the sentence exactly once per face; the counts of §5 (19, 26); `NEEDS_DOOR` and `BTN_OPEN_PHONE` not exported | (a) `NEEDS_DOOR` back; (b) the sentence drawn twice |
| C7 | same | each selector D11 restates: `sharing.css`'s declaration block under `:where(.modal.sharing-sheet)` equals `settings.css`'s for that selector, and no restated rule is written without the `:where()` | (a) a drifted value; (b) the scope written without `:where()` |
| M1 | `src/main/pocket/__tests__/p378-door.test.ts`, `src/main/sharing/__tests__/p379-registrar.test.ts` | the two rows that spelled the old sentence now spell `Turn on the connection first.` | — (moved to the new truth) |

`p378-surfaces.test.tsx` and `p379-surfaces.test.tsx` drop `onOpenPhone`; 378's S1 row "a door that is off sends him to
Phone" and S4 row "says the door is off with Open Phone" are rewritten to C1's and C2's truth and named in the report. Any
other existing row whose expectation moves is edited only to the new truth and named.

## 7. `conformance:pocket` (builder `surfaces`)

Three rules in `build/conformance-pocket.mjs`, each in the RULES table with its source, in Phase 379's shape: a rule
function per id, a `P3782_RULE_RUNS` list, and `P3782_SELF_TESTS` planted through the gate's `OVERLAY`, each plant red on
its own id beside an unedited control that stays green, a plant whose text is not in its file exactly once red, skipped
under `P313_NO_SELF_TEST=1`. Comments are blanked before any rule reads text.

- **RA1, ONE WAY IN FROM THE RENDERER** (D3, D4): across every production file under `src/renderer`, `.confirmDoor(` is
  called exactly once, in `PhoneSection.tsx`'s `confirmDoorRead`; `.setDoor(` exactly once, in its `setDoorTo`; `.recheck(`
  only in `PhoneSection.tsx` (SU2 counts its two); `confirmDoorRead(` exactly twice, once in each of `PhoneSection.tsx` and
  `phone/Connection.tsx`, each inside a local helper named `confirmDoor` whose one bare call is inside that file's live
  `onConfirmDoor` JSX handler (AR8(c)'s shape, asked of both files); `setDoorTo(` exactly twice, once in each file, each
  inside a local helper named `setDoor` that is called only inside live JSX press handlers (`onSetDoor`, `onRetryDoor`,
  `onPair` in `PhoneSection.tsx`; `onSetDoor`, `onTurnOn`, `onRetryDoor` in `Connection.tsx`) and never inside a
  `useEffect` or `useLayoutEffect` callback, a timer's callback or a subscription's; `useDoorReturn(` exactly twice, at the
  top level of `PhoneSection` and of `Connection`. Plants: a `.confirmDoor({ linesRead: …, hashRead: … })` in `ShareSheet.tsx`; `setDoorTo(api, true)` in an
  effect of `Connection.tsx`; a second `useDoorReturn(api, adopt)` in `ShareSheet.tsx`. Control: a comment in `Connection.tsx`.
- **RA2, ONE CONFIRM BLOCK, PHONE'S STEPS** (D4, D5): exactly one element under `src/renderer` carries `data-phone-confirm`
  and exactly one string literal there is `confirm-door`, both in `PhoneSection.tsx`; `Connection.tsx` calls `checklistOf(`
  once, cuts it to two faces, drops `whats-this`, draws through `StepsCard` and `DoorStepPieces`, and names none of D5's
  list; `ShareSheet.tsx`, `SharedProjectsSection.tsx` and `lazy-modals.tsx` name no bridge `pocket` member,
  `confirmDoor`, `setDoor`, `recheck`, `confirmDoorRead`, `setDoorTo`, `useDoorReturn`, `confirmLines`, `confirmHash`,
  `confirmFace` or `data-phone-confirm`, and the first two render `Connection`. Plants: a `<div data-phone-confirm>` in
  `SharedProjectsSection.tsx`; `Connection.tsx` drawing all three faces; `Connection.tsx` reading `status.confirmLines`.
  Control: a comment in `SharedProjectsSection.tsx`.
- **RA3, THE WORDS** (D9): no string literal, template text or JSX text in `sharing-copy.ts`, `ShareSheet.tsx`,
  `SharedProjectsSection.tsx` or `phone/Connection.tsx` says `phone` (word-bounded, any case); `NEEDS_DOOR` and
  `BTN_OPEN_PHONE` are declared nowhere under `src/`; `CONNECTION_SAME` is declared once, in `sharing-copy.ts`, names
  `iPhone` once and is drawn at exactly one JSX site, in `Connection.tsx`; `SHARE_NEEDS_DOOR` and `NO_DOOR` are string
  literals equal to each other with no `phone` word. Plants: `NEEDS_DOOR` restored; JSX text `Open Phone` in
  `ShareSheet.tsx`; the sentence drawn again in `SharedProjectsSection.tsx`; `NO_DOOR` differing from `SHARE_NEEDS_DOOR`.
  Control: a comment in `sharing-copy.ts`.

**`build/ablation-p313.mjs`**: SU21 re-pointed (D15). The builder runs `P313_ONLY=SU07,SU08,SU21 npm run ablation:p313`
(`P313_SCRATCH` in scratch) and reports each red.

## 8. The probe (builder `probe`): `build/p3782/probe-p3782.mjs`, `probe:p3782`

`"probe:p3782": "node build/p3782/probe-p3782.mjs --preflight && node build/harness-socket.mjs --fresh gmux-p3782 'node
build/p3782/probe-p3782.mjs'"`. VERIFIERS run it, under the lock; the builder runs `--grader-self-test`, `--preflight` and
`--list-graders`, which start nothing (run them with `node`, never through `npm run`, which hands the flag to the
harness wrapper), and may develop against the app under the lock once Electron is unpacked in the worktree, saying so.
Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or an arm could not be read, which is never a
pass. Not yet measured; one parent and four HEAD launches, about 6 to 10 minutes expected.

**Its inputs and refusals.** `P3782_PARENT_CHECKOUT` (a built `9ed740f7`; exit 2 without it, or when either checkout lacks
`out/main/index.js` or `node_modules/electron/dist`); `tmux` on its own PATH (the helper's census); `P3782_ARMS`,
`P3782_KEEP`, `P3782_OUT_DIR`. It imports no other probe (they run at module top level); it copies what it needs from
`build/p378/probe-p378.mjs` (`attachRenderer`, `attachInspector`, `mev`, `rev`, `pocket`, `sharing`, `waitStatus`,
`waitFor`, `INHERITED`, `LOAD`, the invoke recorder of `OWNER_HOOKS`), from `build/p3332/probe-p3332.mjs` (`stepOf`,
`settleAnimations`, the section reader, `compareMaps`, `isClockKey`), and from this step's scratch reader (the File →
Share Project… opener; the Settings window resized in main). Every word it grades is spelled in the probe, never read
from the tree.

**Its world.** Under `GMUX_HARNESS_DIR`: one scratch HOME and ZDOTDIR (`HISTFILE=/dev/null`, `SHELL=/bin/sh`), a short
TMPDIR of the run's own, a folder with one `node` link, ONE Tailscale stand-in folder for every launch (the hashed program
path is the wrapper's, so it must be one), the folder `p1`, and five profiles whose paths are no prefix of one another
(`pa-` the parent, `ha-`, `hb-`, `hc-`, `hd-` HEAD), launched one at a time through `withElectron`, each naming the
harness socket as its `tmuxSocket`. The app's PATH is the node folder and the system folders; the inherited agent and
terminal variables are removed; `GMUX_PROBES=1`, `GMUX_LOG_FILE=1`, `GMUX_SPECSTORY_NO_CLOUD=1`, `GMUX_CONFIG_ROOT`,
`GMUX_HARNESS_DIR`, `GMUX_TAILSCALE_BIN` (preflighted by sha256 before every launch; a real Tailscale in the per-second
sample fails the run), `GMUX_POCKET_NAME_SERVERS` (the DNS stand-in in the probe's process, `record` mode, preflighted;
main's UDP sampled with `lsof`, any peer not 127.0.0.1 ends the run). Every probed registry row is hidden
(`hiddenAgentsBesides([])`, the precheck asked over each checkout) and `agents:list` read back (`standInsOnlyVerdict` with
no stand-in): nothing resolves, and the one session is a shell in `p1`, which makes `p1` the tab in front. Args
`--remote-debugging-port=0 --inspect=0 --use-mock-keychain` and the three occlusion switches. Through main's inspector,
once a launch is up: the invoke recorder counting `pocket:setDoor`, `pocket:confirmDoor`, `pocket:recheck`,
`sharing:proposeShare` and `sharing:confirmShare` by sending window, with each call's arguments and time;
`utilityProcess.fork` counted; `shell.openExternal` and the clipboard replaced by recorders (nothing opens, nothing reads
or writes his pasteboard). The native rows (File → Share Project…, Tortie → Pair a Phone…) are clicked in main.

**The arms** (launches: `pa` parent; `ha` the share path; `hb` the Phone path; `hc` the Settings path with Tailscale's
approval; `hd` a failure and the return):

| Arm | Launch | Graded on |
| --- | --- | --- |
| RAIL | pa, ha | the rail at 760 × 560 and at 640 × 480 (set in main): every row's text, codicon and rectangle, every group. HEAD: D1's order; exactly one group, its label's text `Remote Access`, holding exactly Machines then Shared Projects; Phone directly above and outside; Diagnostics last and outside; every row 32 px tall at both sizes, every row inside the nav's box and the nav's `scrollHeight` at most its `clientHeight` (nothing scrolls, nothing squeezed); the label at least 4 px under Phone and Diagnostics at least 4 px under the group; the twelve labels and codicons the parent's; ↑ from Machines lands on Phone and ↓ from Shared Projects on Diagnostics |
| PAGES | pa, ha | every page but Shared Projects with the door off: the words and every element's rectangle relative to `main.set-content` (scrolled to the top), keyed as p3332 keys them, each launch's own paths written as tokens; a value that differs between two parent reads a second apart is masked and printed; HEAD equal to the parent. Shared Projects: the title and glyph line's rectangles alone |
| PH | pa, hb | the Phone section at rest, with its lines waiting (its own switch pressed) and published (its own Allow pressed; the code a first setup shows by itself cancelled first with the section's own Cancel, its QR never read), each read by p3332's landmark reader with clock keys masked: HEAD equal to the parent at each |
| SH | pa, ha | **parent**: the door-off sheet recorded (`Share`, the sentence, `Open Phone`, `Cancel`). **HEAD**: File → Share Project… on `p1`: the door-off face (C1's words and hooks, the sheet's text holding no word phone, no `Open Phone`); Return with the focus inside the sheet and on no button presses nothing (0 `pocket:setDoor`, 0 `pocket:confirmDoor`); Turn on → one `pocket:setDoor` from the main window; the confirm block inside the sheet (`[data-phone-step="publish"][data-phone-step-state="confirm"]`), its face equal to `pocket:status`'s `confirmFace` and its Details lines to `confirmLines`, and inside the sheet `.set-config-actions` reads `display: flex`; 0 `pocket:confirmDoor` until the Allow click, then exactly 1 from the main window, handed `confirmLines` and `confirmHash` as the status had them; then published: one Funnel start in the stand-in's log and one door fork; one more `sharing:proposeShare` with one argument; the parent's door-on face (Mode, the line, This Mac can be reached with the stand-in's name, Details, Make link enabled), equal to the parent's door-on sheet (read in `pa` after its Phone path) but the line's minute. Make link is not pressed; Cancel closes. No `pocket:setDoor` or `pocket:confirmDoor` from the Settings window (its reads are its own) |
| REC | pa, ha, hb | after each Allow: `pocket:status`'s `confirmHash` and `confirmLines`, and the profile's `gmux/config-confirmations.json` read as JSON, `confirmations["pocket:door"]`'s `hash`, `algorithm` and `lines`, **equal across the parent's Phone path, HEAD's share path and HEAD's Phone path**; the record's `at` and the file's seal named and not compared |
| SP | pa, hc | **parent**: Shared Projects with the door on (read in `pa` after its Phone path). **HEAD**, the stand-in asking Tailscale's approval: Settings → Shared Projects with the door off draws C2's settings frame with no word phone outside the confirm block; its switch → the steps → the page's Allow → `Waiting for Tailscale` with the approval block (Approve in Tailscale drawn, never pressed; the stand-in approves by itself) → published → the connection gone and the page equal to the parent's door-on page; one `pocket:setDoor` and one `pocket:confirmDoor`, from the Settings window |
| FA | hd | the stand-in's Tailscale stopped: the sheet's Turn on → step 1 `Not running` with its line and the quiet Try again, no Open Tailscale (main lists none under an override), no Make link; the stand-in's scenario rewritten to running; a synthetic `focus` on the main window → one `pocket:recheck` → step 1 ready and the confirm block (the return, from the sheet); Cancel; nothing confirmed and no Funnel start |
| DL | pa, hb | Tortie → Pair a Phone… → the Settings window at `#phone` with `section[aria-label="Phone"]` drawn and the rail's active row Phone; from `#shared-projects`, Pair a Phone… again → Phone; `openSettings('launch-defaults')` → Launch defaults; the hash `machines` and `shared-projects` → those pages, the active row inside the group at HEAD; the hash `remote-access` changes nothing |
| RUN | all | the preflights; no real Tailscale; UDP to 127.0.0.1 alone; DNS questions an `A` for the stand-in's name alone; the agents held; every manifest program the run's (a shell); nothing left running; the scratch socket gone; the helper's census unchanged; his histories unmoved; the `openExternal` and clipboard recorders empty |

**Its graders**: `build/p3782/fixtures/graders.json`, recorded readings (model readings at first, the parent's shapes of
§0.1 among them, and a verifier's run once there is one) with the cases each arm must pass and fail, every clause shown red
on its own break by `--grader-self-test`.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

**`surfaces`**: U1 to U3 green on the untouched tree first (§6); `npm run typecheck`; vitest over `src/renderer/settings`,
`src/renderer/sharing`, `src/main/pocket`, `src/main/sharing` and `src/main/settings`; `npm run conformance:pocket` (RA1 to
RA3 and their self-tests; SU2, SU6, SU7, AR8, D6, D10 green), `npm run conformance:pocket:hostile`, `npm run
conformance:phonecopy`, `npm run conformance:machines` (conditions 132 and 134 read every file under
`src/renderer/settings/`); `P313_ONLY=SU07,SU08,SU21 npm run ablation:p313`; `npm run build` (`gate:contract` byte for byte,
the eager set printed beside the parent's); `npm test` (the four `/bin/ps` and symlinked-`TMPDIR` files outside the block,
named); each row of §6 shown red under its ablation; `git diff --stat 9ed740f7`; the Electron count; the histories.

**`probe`**: `node --check`; `node build/p3782/probe-p3782.mjs --grader-self-test`, `--preflight`, `--list-graders`;
`npm run gate:electron` (201 against 201); `node build/assert-hermetic-checks.mjs` (`gate:checks`: the new script
classified); `npm run typecheck`.

**The integrator**: the whole battery once both builders land: `typecheck`, `build`, `npm test`, `conformance:pocket`,
`conformance:pocket:hostile`, `conformance:phonecopy`, `conformance:machines`; the probe's self-test; the DOM hooks of §4
present in the built renderer bundles; the eager set equal to the parent's; then §As built.

## 10. The proof for the verifier (Tier 2, with an attack)

- **The gates once**, to catch a red one (§9's integrator list).
- **The one app run**: `P3782_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3782-parent npm run probe:p3782` under the
  lock, outside the block, every arm passing.
- **The independent method, an attack on the confirm path**, done by the verifier and not by a builder: (1) hostile copies
  in a scratch clone of HEAD, each of which must turn a rule or a row red: an effect in `Connection.tsx` that calls
  `confirmDoorRead` at mount; a Turn on that also confirms; a second `data-phone-confirm` block in
  `SharedProjectsSection.tsx`; `setDoorTo` in a timer; the connection drawing step 3 and calling `beginPairing`; the share
  sheet calling `pocket.confirmDoor` itself. (2) Live, through the real app: Turn on twice at once, Allow twice at once,
  Allow pressed while the door is opening, Return on the sheet, and the sheet and Settings, Shared Projects both open over
  one door: one Funnel start, one door fork, one record write per Allow main accepted, and the record and hash equal to
  the Phone path's. Optional: re-derive U1's fixture from the parent in a scratch clone and compare byte for byte.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `surfaces`

`src/renderer/settings/SettingsApp.tsx`; `src/renderer/settings/settings.css`;
`src/renderer/settings/__tests__/settings-sections.test.ts`; `src/renderer/settings/PhoneSection.tsx`;
`src/renderer/settings/phone/StepsCard.tsx`; `src/renderer/settings/phone/Connection.tsx` (new);
`src/renderer/settings/SharedProjectsSection.tsx`; `src/renderer/settings/__tests__/p3782-unchanged.test.tsx` (new) and
`src/renderer/settings/__tests__/fixtures/p3782-unchanged.json` (new); `src/renderer/sharing/ShareSheet.tsx`;
`src/renderer/sharing/sharing-copy.ts`; `src/renderer/sharing/sharing.css`;
`src/renderer/sharing/__tests__/p3782-connection.test.tsx` (new); `src/renderer/sharing/__tests__/p378-surfaces.test.tsx`;
`src/renderer/sharing/__tests__/p379-surfaces.test.tsx`; `src/renderer/app/lazy-modals.tsx`; `src/main/pocket/invites.ts`;
`src/main/sharing/ipc.ts`; `src/main/pocket/__tests__/p378-door.test.ts`; `src/main/sharing/__tests__/p379-registrar.test.ts`;
`build/conformance-pocket.mjs`; `build/ablation-p313.mjs`; `docs/DESIGN-SPEC.md` (S13's nav rail line). Any other existing
test whose expectation moves, edited only to the new truth and named in the report.

### 11.2 Builder `probe`

`build/p3782/probe-p3782.mjs` (new); `build/p3782/fixtures/graders.json` (new) and any recorded fixture beside it;
`package.json` (the `probe:p3782` line alone); `build/verification-checks.mjs` (one `electron('probe:p3782', …)` entry with
its paragraph, Phase 378's shape); `build/assert-electron-teardown.mjs` (`HELPER_USER_FLOOR` 200 → 201 and its paragraph);
`CLAUDE.md`: (a) a `probe:p3782` row in "Probes and app runs", in the house's shape (when: the rail in `SettingsApp.tsx`,
`phone/Connection.tsx`, the exports `PhoneSection.tsx` hands it, the door-off faces of `ShareSheet.tsx` and
`SharedProjectsSection.tsx`, or `build/p3782/**`; its cost; its world; its arms); (b) the `conformance:pocket` row's
Touching paths gain `src/renderer/settings/SharedProjectsSection.tsx`, `src/renderer/sharing/ShareSheet.tsx`,
`src/renderer/sharing/sharing-copy.ts` and `src/renderer/app/lazy-modals.tsx`, and its text gains, after Phase 378.1's
sentence: "Since Phase 378.2 (build/p3782/SPEC.md D3 to D9) the door is set up from the renderer by ONE way in:
`RA1` holds `.confirmDoor(`, `.setDoor(` and `.recheck(` to their one call sites in `PhoneSection.tsx`
(`confirmDoorRead`, `setDoorTo`, `useDoorReturn`), each Allow inside a live `onConfirmDoor` there and in
`phone/Connection.tsx`, and no turn-on from an effect, a timer or a push; `RA2` one `data-phone-confirm` element in the
whole renderer, the connection drawing Phone's steps 1 and 2 through `checklistOf` and `DoorStepPieces` and pairing
nothing, and the share surfaces reaching the door only through `Connection`; `RA3` no `phone` word of the share surfaces'
own, the confirm block excepted, the one iPhone sentence declared once and drawn once, and main's two door sentences
equal; each asked again over in-memory copies with it broken, red on its own id beside a control."

### 11.3 The integrator reconciles

The DOM hooks of §4 between the surfaces and the probe (the probe's selectors against the built bundles); CLAUDE.md's
clause against RA1 to RA3 as built; the eager set against the parent's; the full battery; §As built in this file, from
both builders' reports (builders do not edit this file). No other file, unless a seam both builders named needs one line,
which the integrator names.

### 11.4 The CHANGELOG item (the phase commit writes it under `## Unreleased`, `### Changed`)

`- When the connection is off, Share Project… and Settings, Shared Projects now let you turn it on where you are, with the
same Allow as Phone, and Settings groups Machines and Shared Projects under Remote Access. It is the connection your iPhone
uses, so turning it off in Phone stops sharing too` (one line; the follow-up docs commit appends its commit link with no
full stop before it).

## 12. What is NOT in this phase

- A second door, listener or Funnel port; any change to the door's hash, lines, routes or record, a phone's bytes, or a
  frozen set.
- Any change to the Phone page's content (its switch keeps `Let my phone reach this Mac`, and turning the connection off
  stays there) or the Machines page's content.
- A Settings page of its own for the connection; an off switch, or any row, on the share surfaces while the door is on.
- Rewording main's confirm face, its Details lines or its warnings.
- Orchestrator's surfaces (Phase 379), beyond the `onOpenPhone` props this phase removes.
- A menu row for Remote Access or Shared Projects, or a new `SettingsOpenSection` word.
- The release (it follows on his word).

## §As built

Appended by the integrator on 2026-12-04 from the two builders' reports and its own runs. Every command but the app
runs and four test files ran under the history block; his histories read `741062 1796317348` and `23166 1790702242`
before and after every run of every role, and at the end.

### What was built, as the builders built it

**`surfaces`** built §4 on its own file list. The rail is data (`group` on `SECTIONS`, `RAIL_GROUPS`) drawn by the pure
`railRuns` and `SettingsRail`. `phone/Connection.tsx` draws Phone's steps 1 and 2 through `checklistOf(…).slice(0, 2)`
with step 1's What's this? filtered out, every body by `DoorStepPieces` with no pair card. `PhoneSection.tsx` exports
`useDoorReturn`, `confirmDoorRead`, `setDoorTo` and `DoorStepPieces`, their bodies moved verbatim (two `confirmDoor(`,
eight `adopt(`, one `setStatus(`, two `recheck(` still read where they were; SU21's line at four spaces). Its choices:
the sheet's connection sits behind a `lazyDoor` of its own (D16), so the modals chunk the ⌘T sheet loads stays 71,561
bytes as at the parent and the connection is its own 56,184-byte chunk; D7's follow starts once the opening's read
says the door is off and reads main's sharing status once as it starts, so a sheet opened with the door on makes
exactly the parent's calls; RA3 reads no module name and no `className` value; R7 computes the rail's 448 px from
`settings.css` and the tokens; RA1 gained a fourth plant (Turn on that also confirms) and RA2 a fourth (What's this?
kept). U1 to U3 were written and their fixture generated from the untouched tree first, 48 of 48 green, then green
again after the code moved; fixture sha256 `395d6c73…3caa`, 150,879 bytes, its sources' hashes kept in
`scratch/p3782/surfaces/u-fixture-provenance.txt`. 31 single-rule breaks, each in a clonefile copy restored by
sha256, each red on its own rows (R1 to R7 nine breaks, U1 to U3 four, C1 to C7 seventeen, M1a and M1b two). Moved
existing rows, named: `p378-surfaces` S1 ("a door that is off draws the connection and offers no Make link") and S4
("with the door off draws the connection"), `p378-door` H3's two sentences, `p379-registrar`'s `NO_DOOR`, and
`onOpenPhone` dropped from `p378-surfaces` and `p379-surfaces`.

**`probe`** built `build/p3782/probe-p3782.mjs` (2,413 lines as handed over), `fixtures/graders.json` (sha256
`e9abd21d…9495`, 165 readings: nine honest model readings and 156 cases), the `probe:p3782` script line, its
`verification-checks.mjs` entry, `HELPER_USER_FLOOR` 200 → 201 and the CLAUDE.md rows. Its choices: a step that
throws makes its arm UNREADABLE and so does anything missing from the parent's readings, while anything HEAD fails to
draw is graded and fails; a UDP leak ends the run; the Phone section is compared whole with clock keys masked and no
named exception; PAGES keys elements by tag, classes and this phase's hooks with each launch's paths as tokens, and
masks what moved between two parent reads; the door-on sheet is the parent's but the share line's minute; the
preload's trailing `undefined` flavor is dropped before "one argument" is read; 19 and 26 are ceilings. Two parent-only
development runs from a scratch copy read every parent step.

### What the integrator changed, each named

1. **The duplicated test statuses, extracted** (CLAUDE.md: scan for duplicated 10+ line blocks and extract). The two
   new test files each carried U1's statuses (`st`, `refused`, the twenty-three named statuses and their constants)
   and `PhoneView`'s prop list, about 115 lines twice. They now live once in
   `src/renderer/settings/__tests__/p3782-statuses.ts` (a helper under `__tests__`, which every gate that reads
   production files skips), imported by `p3782-unchanged.test.tsx` (437 → 298 lines) and `p3782-connection.test.tsx`,
   so C5 reads U1's very statuses. Proof: the two files ran 112 of 112 before and after; one status changed in the
   helper reddened U1's own row (`stopped-no-recheck`, byte for byte), restored by sha256 `48b37a00…3b1b`.
2. **The door-on face never draws the door-off sentence** (`ShareSheet.tsx`, one statement and its comment in D7's
   follow). At the builders' tree, between the push that turns the door on and main's answer to the re-ask, the sheet
   held the opening's refused draft and drew `Turn on the connection first.` under the Mode row with no Make link, a
   sentence false at that moment. `heard` now drops the old draft before it asks again, as a mode switch does, so
   the sheet draws the parent's own waiting face (Mode, Cancel, Make link disabled) until main answers. A new C4 row,
   "while the draft is asked again, the door-off sentence is not drawn on the door-on face", holds main's answer back:
   red at the builders' tree (`expected { … refusal: 'Turn on the connection first.' } to be null`), green with the
   statement. The probe's SH waits for Make link enabled, so it reads the same face either way.
3. **CLAUDE.md's `conformance:pocket` clause** matched to RA1 as built (a promise's continuation among the callbacks no
   turn-on comes from; the return called once at the top level of each page) and the count (231 rules, three more than
   Phase 379's 228). **The `probe:p3782` row and the probe's header** carry the measured time below and the note to
   run its two node commands with `NPM_CONFIG_UPDATE_NOTIFIER=false`.

### The seams, reconciled

- **The probe's hooks against the markup**: every selector the probe reads (`[data-settings-group]`,
  `#set-nav-group-remote-access`, `[data-connection="settings"|"sheet"]`, `[data-connection-switch]`, the switch's
  `aria-label`, `[data-connection-note]`, `[data-sharing-press="turn-on"]`, `[data-settings-section="shared-projects"]`
  and Phone's own hooks) is in the source and in the built bundles: the rail's in `settings-*.js`, the connection's
  and Phone's step pieces in the shared `Connection-*.js`; `Turn on the door in Phone first.` and `Open Phone` are in
  no bundle, and `Turn on the connection first.` is in `out/main/index.js` alone.
- **The words against `conformance:phonecopy`'s ledger**: OK; 113 owned rules (floor 113), `Copy.swift` 95 judged
  against the Mac (floor 95), 9 controls (floor 9). The three new words are the share surfaces' and no phone screen's,
  and the declarations the phone quotes from `PhoneSection.tsx` did not move.
- **The files `conformance:machines` reads** (conditions 132 and 134, every file under `src/renderer/settings/`,
  `phone/Connection.tsx` among them): PASS.
- **The eager set** (D16): 1,782,162 raw and 459,504 gzip against the parent's 1,782,152 and 459,510, +10 raw and
  −6 gzip (stated below).

### The battery (integrator, in order)

| Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- |
| `npm run typecheck` | 0 | import boundaries 1,516 files, 0 violations; no runtime cycles | 5 s, 5.6 |
| `npm run build` | 0 | `gate:contract` byte for byte; eager set as above; 201 scripts reach the helper against 201; 307 check scripts classified | 51 s, 8.2 → 9.0 |
| `npm test` (history block) | 1 | 1,314 files: 1,304 passed, 5 failed, 5 skipped; 25,843 tests: 25,799 passed, 6 failed, 38 skipped. The six: the four environment rows below and K8 | 103 s, 7.3 → 16.2 |
| the four environment files OUTSIDE the block (`process-table.native`, `ps.native`, `preview/protocol`, `p269-env-names`; scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, a `TMPDIR` behind `/var`) | 0 | 4 files, 46 tests | 2 s, 13.5 |
| `npm run conformance:pocket` | 0 | 231 rules, 33,263 checks; RA1 38, RA2 22, RA3 21 checks; 12 RA plants red, 3 controls green | 27.6 s, 11.8 → 8.4 |
| `npm run conformance:pocket:hostile` | 0 | 409 arms | 30 s, 7.9 → 5.7 |
| `npm run conformance:phonecopy` | 0 | as above | 3 s, 5.3 |
| `npm run conformance:machines` | 0 | PASS | 24 s, 4.7 → 4.8 |
| `node build/p3782/probe-p3782.mjs --grader-self-test` | 0 | 9 graders, 60 clauses, 256 ok lines (again after the header edit) | under 1 s, 6.9 |
| `--list-graders`; `--preflight` with the parent | 0; 0 | 69 lines; the parent built, out/ current, Electron in both, tmux 3.6a on PATH | — |

### The app runs (outside the block, ONE lock slot, `electron.lock`, released by its `always`)

**`probe:p3782` beside the parent**: exit 0, **9 arms passed, 0 failed, 0 unread**, 60.9 s at load 4.1 falling to
2.8 (the parent's launch 26.1 s, HEAD's four 14.2, 7.4, 4.8 and 7.4 s). RAIL: at 640 × 452 and 760 × 532 the nav's
`scrollHeight` equals its `clientHeight` (452, 532), every row 32 px tall at x 8, Phone at y 280, the group at y 318
(84 px: its 16 px label, Machines at 336, Shared Projects at 370), Diagnostics at 408, so 448 px in all; ↑ from
Machines lands on Phone and ↓ from Shared Projects on Diagnostics. PAGES: all eleven other pages the parent's
element for element and word for word (General 280 words and 78 elements, Agents 1,206 and 325, Keyboard 2,439 and
694, Launch defaults 133 and 138, SpecStory 162 and 32, Appearance 219 and 145, Machines 15 and 6, Catch Me Up 236 and
35, Architecture 17 and 16, Phone 54 and 43, Diagnostics 81 and 24), no mask needed; Shared Projects' title and glyph
line at (24, 24) and (24, 60) at both. PH: the Phone section the parent's at rest (42 elements), with its lines
waiting (69) and published (45), the code a first setup shows cancelled at both. SH: the door-off sheet `Share p1`,
the one sentence, Cancel and Turn on, 19 words, no word phone and no Open Phone (the parent's: `Share`, Open Phone,
Cancel); Return in the sheet 0 `setDoor` and 0 `confirmDoor`; Turn on one `setDoor({ on: true })` from the main
window; Allow one `confirmDoor` from the main window handed the status's lines and hash; one Funnel start and one door
fork; one re-ask; the parent's door-on face; Cancel closed it with 0 `confirmShare`; the Settings window sent nothing.
REC: `confirmHash` `6f4d96d7…ff6e`, `sha256-pocket-exec-v3`, seven lines, equal across the parent's Phone path, HEAD's
share path and HEAD's Phone path. SP: the page's switch row `Let other Macs reach this Mac`, unchecked, the sentence its
caption, 26 words, no word phone; one `setDoor` and one `confirmDoor`, both from the Settings window; `Waiting for
Tailscale` with Approve in Tailscale drawn and pressed 0 times; published, the connection gone, the parent's page. FA:
`Not running` with `Turn it on, then come back.` and the quiet Try again, no Open Tailscale, no Make link; one
`recheck` on the return; step 1 ready and the confirm block; nothing confirmed, 0 Funnel starts, 0 forks. DL: `#phone`
twice (from Shared Projects too), `#launch-defaults`, `#machines` and `#shared-projects` inside the group, and
`#remote-access` moved nothing. RUN: 5 launches, 62 Tailscale samples and none real, 26 UDP samples and 0 leaks, 4 DNS
questions, nothing left, the socket gone, the census unchanged at all five, both recorders empty.

**`probe:p3332` beside the parent** (the parent reading, then HEAD, nothing built between): the parent exit 1 in 4 s,
HEAD exit 1 in 3 s, load 2.8 to 3.0. **Every arm, read**: at the parent R PASS, S FAIL ("the side column's lines, in
order"), K PASS, RUN PASS; at HEAD R PASS, S PASS, K PASS, RUN PASS, CMP FAIL ("the parent reading is the parent's",
"the publisher's caption in the key row at HEAD alone"). The three reds are Phase 333.2's own clauses: its graders hold
"the parent" to 333.2's parent, whose scan line was `Scan it with Tortie on your iPhone, from tortie.sh/iphone.` and
which drew no publisher's caption, and today's parent draws 333.2's lines and caption as HEAD does. What it was run
for, the same script at both builds side by side: **every rectangle equal**, 50 of 50 at 640, 760 and 1200 and with
the 243 px code, 42 of 42 at rest, and 45, 52 and 45 of the same in the three key readings. The Phone page did not move.

Afterwards the Electron count with CLAUDE.md's command read his Tortie (pid 802) and other apps' crash handlers alone;
every lock slot free.

### Stated, not fixed

- **K8 fails on every tree**, this one and the parent: `src/main/sharing/__tests__/p379-client.test.ts` imports
  `/private/var/tmp/tortie-wt/wt-p379-parent/src/main/sharing/store.ts`, a scratch checkout removed once 379 landed.
  `gates.yml` and `release.yml` run `npm test`, so that lane is red since `3efdc7a0` and a release lane would stop
  there. It is not this phase's file and this phase does not touch it; the main session decides (the parent named by
  a variable and the row skipped with its reason when absent, or 0.119.0's `sharedJoinOf` frozen as a fixture). The main
  session fixed it in a commit of its own before this phase's (below, The verify).
- **D16's eager line moved**: +10 raw and −6 gzip, because `sharing-copy.ts` is in the eager `globals` chunk at the
  parent too and the three new words replace the two old ones there (`globals` +84 raw, `index` −74 raw where the Open
  Phone handler left `lazy-modals.tsx`). Holding it to zero would declare the words outside `sharing-copy.ts`, which
  D9 and RA3 forbid. No piece of the connection or the Phone page is eager: the modals chunk is 71,561 bytes at both,
  the ShareSheet chunk 15,340 against 13,990, and the Connection chunk 56,184 is lazy in the main window. The eager CSS
  grew 3,347 bytes (`globals` CSS 188,607 → 191,954), where `sharing.css` lives and nothing is minified; D16 measures
  JavaScript.
- **Duplicates kept, each with its reason**: in the two new tests, the global stubs (19 lines) and the
  `ShareSheetView` and `SharedProjectsView` prop lists (10 and 13 lines), which `p378-surfaces` and `p379-surfaces`
  carry the same way; in `conformance:pocket`, `p3782SelfTest`'s loop, the seventh per-phase copy (348, 349, 350, 377,
  378, 379, 378.2), whose extraction is a refactor of the gate for a round of its own; in the probe, the helpers
  copied from `probe:p378` and `probe:p3332`, which start their runs at module top level (§8).
- D14 stands as written: off is the Phone page's switch; the confirm block names phones; a waiting route's Allow
  stays on Phone; a joining Mac's page draws the connection when its own door is off; the rail has 4 px to spare at
  the minimum window.

### The menus line for the commit body

Menus: none changes and none is added. Tortie → Settings… opens Settings where it was and Tortie → Pair a Phone… at
`#phone` (MENU1; the app run landed it on Phone from Shared Projects too); File → Share Project… and Join a Shared
Project…, a tab's Share Project… and the status item's rows are untouched. Open Phone, the one thing removed, was a
button on two sheets and no menu row, and the Remote Access group is no section, hash or state.

### The verify (Tier 2, approved), and what the main session did with it

The verifier drove its own CDP instrument over eight launches at both builds (the Share sheet, Phone and both surfaces at
once: the same record, hash and seven lines, one fork and one Funnel start a launch; double presses in one task and Return
moving nothing the parent's Phone page does not), planted thirteen hostile edits beside a control, and re-derived U1 to
U3's fixture from the parent's code. Approved, with one minor and four nits:

- **K8 (minor, Phase 379's, outside this phase's files).** `p379-client.test.ts` K8 imported 0.119.0's store from the
  deleted `wt-p379-parent`, so `npm test` was red at the parent and HEAD and the gates lane red since `3efdc7a0`. Fixed in
  its own commit before this phase's: K8's live half runs when `P379_PARENT_CHECKOUT` names 0.119.0's tree and is
  skipped otherwise, and K8r holds that tree's answer (its keys and the sha256 of its sorted JSON), recorded from
  `3e87955d`'s `src` exported from git, red on a planted change to the join record.
- **RA1 and RA2 read calls by their spelling (nit).** An alias of a helper (plants A3, A6) is caught only by C3; a bridge
  member reached by a computed name in a share surface (A7) by no commit gate. Stated in the gate's header and
  CLAUDE.md's row, not widened.
- **C3 presses the connection's prop, never the drawn switch (nit).** A switch wired to the opposite word (A10) passed
  every commit gate; only this phase's probe arm SP reads it. Stated, not fixed.
- **The door-on sheet stops following the door (nit).** Turned off in Phone, the sheet keeps its door-on face and Make
  link answers "Turn on the connection first."; the parent does the same with its own sentence (D7, D9). Stated.
- **D16's eager set (nit).** +10 bytes raw, −6 gzip, and 3,347 bytes more eager CSS, as the integrator recorded. Stated.

