# Phase 379.3 — "I thought the settings page for sharing sessions was going to have more information on it? like there is no information or explanation at all?" — Shared Projects: the page explains itself and starts a share when nothing is shared — SPEC

Written by the spec step on 2026-12-06 in `/private/var/tmp/tortie-wt/wt-p3793`, a detached worktree at origin/main
`73ef6362` (0.120.0 published and this phase queued; its code is `dbafe912`'s, `git diff --stat dbafe912 73ef6362` is
`docs/BACKLOG.md` alone). **`git diff 73ef6362` in the worktree must be exactly Phase 379.3's delta**, this file included.
The parent is `/private/var/tmp/tortie-wt/wt-p3793-parent` (`dbafe912`, 0.120.0's code, built by the main session:
`scratch/p3793/main/build.log` ends `exit 0`, read by this step); nobody edits or installs anything in it.

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
379.3" whole: his question of 6 December 2026 ("I thought the settings page for sharing sessions was going to have more
information on it? like there is no information or explanation at all?"), the face HE CHOSE the same day ("Modes +
start"), its four mechanism items, its proof and its "What is NOT in this phase"; then `build/p378/SPEC.md` (D45, the
page), `build/p379/SPEC.md` (§6, Q10, the Mode words) and `build/p3782/SPEC.md` (D5 to D7, the connection, and §8, the
probe this phase extends) as landed. **His words are not reworded here or by any builder**; §5 says why each one is true
and the one place a word is true only of the builds he runs (D14). His standing rulings bind: **no regression against
today** (a scenario worse than the parent is a defect: fix it or drop the part, and name which); a phone is answered as
before (no phone byte, route, hash line or frozen set moves); just enough words; no tmux vocabulary on screen; native
menus only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `feat(sharing): Shared Projects explains its two modes and starts a share when nothing is shared` (the entry's) |
| First body line | `Phase 379.3: the empty Shared Projects page says what sharing is and opens the share sheet` (the entry's) |
| Semver | **Minor. One Changed item under `## Unreleased`** (§11.4), written by the phase commit with no link; the follow-up docs commit adds its commit link. Not released without his word |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `product` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2** (the entry's): one rendered surface, words, and one press that opens the share sheet that already exists; no new state, route, process or door byte. He reported it, so the parent is measured whatever the tier: the gates, ONE app run beside 0.120.0 (`probe:p3782`, extended, §8), and **one independent method, an attack on when the face draws and on the project list the press reads**, by a harness of the verifier's own over the shipping view and press (§10) |
| The cure | With main's status read, no shared folder group and no join, Settings, Shared Projects draws, under the title and the glyph line (and under the connection when the door is off), his face: the lead line, one card of two rows naming the share sheet's two modes with one line each, `Share a Project…`, and the foot line. The button reads the open projects at the press, offers in a native menu the ones a tab's own menu would offer Share Project… for, and opens the share sheet over the page for the one chosen, through the state Invite a Mac already uses. With a share or a join on the page, the page is 0.120.0's byte for byte |
| Menus | **No app menu row moves, and none is added.** The one new menu is the button's own NATIVE popup through `ui:popupMenu` (the house's Settings pattern, `MachineRow.tsx`'s `pressMachineMore`), listing this Mac's local, unjoined open projects by their tab names; nothing is drawn as a DOM menu. File → Share Project…, a tab's own Share Project… and the + menu's Join a Shared Project… keep their rows and behave as they did; the rule they share is moved into one function both call (D7), which changes none of their answers (`p378-surfaces` S4 stays green unedited) |
| Contract | **Does not move.** Read `docs/audits/contract-baseline.txt` (632 lines; `[ipc.invoke.channels]` 287, `[localStorage.keys]` 40, `[env.names]` 120, `[harness.smoke.modes]` 39): the press calls `projects:list` (line 191) and `ui:popupMenu` (line 280), both already there and both already on the Settings window's preload (the same `preload/index.js`, `src/main/settings/window.ts:91`); the share sheet calls `sharing:proposeShare` (line 245) as Invite a Mac does. No channel, event, storage key, env name or smoke mode is added. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged, 201** (`build/assert-electron-teardown.mjs:777`): no probe is added; `probe:p3782` is extended (§8) |
| CHANGELOG | One Changed item (§11.4), the phase commit's |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole, as `build/p3782/SPEC.md` §0 states them, with this phase's paths: no commit, stage or stash
anywhere; his checkout and his other repositories read only; no `npm install` or `npm ci`, no dependency moves. Every
command that starts no Electron and needs no `/bin/ps` runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir>
"<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`); the rest outside it with HOME and ZDOTDIR in
scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM` unset,
`NPM_CONFIG_UPDATE_NOTIFIER=false`, and never under `sandbox-exec`. His histories are stat'd (`stat -f '%z %m'
/Users/gdc/.zsh_history /Users/gdc/.bash_history`) before and after every run; a move across a run of yours means start
nothing for three minutes, stat again, and report what of yours ran at that minute. No real agent, key, network, ssh,
second Mac or `gh`; the Tailscale and DNS stand-ins only, as `probe:p3782` runs them. No LaunchServices, `lsregister`,
`open` or Apple Event; a `tortie:` link is never clicked. `-L gmux` is named only by `build/electron-run.mjs`'s census,
with `list-sessions`. End only pids you started, re-read by `ps -p <pid> -o command=` right before the signal, in a
`finally`; never `pkill`, `killall`, a `pgrep` pattern or a negative pid; never stop his Tortie (a bare `Tortie`; read
its pid yourself), his tmux server or his other Claude sessions. His live profile, keychain, `~/.ssh`, `~/.claude`,
`~/.codex`, `~/.gemini`, any conversation store and any crash report are never opened. Every Electron goes through
`build/electron-run.mjs` inside `build/harness-socket.mjs` with a scratch profile, HOME and socket, under a lock slot
(`zsh /private/var/tmp/tortie-ops/lock.sh try p3793-<role>`, released in a trap); `uptime` before each heavy command,
waiting while the one-minute load is above 150, the load said beside every timing; `df -h /System/Volumes/Data` before a
build or a probe (under 8 GB free, stop); the Electron count once at the end with CLAUDE.md's command. Scratch is
`/private/var/tmp/tortie-wt/scratch/p3793/<role>/`. **THE REPOSITORY IS PUBLIC**: "he", "the second person", no names,
no host name of his machines; every fixture name and path is invented. smoke, smoke:t1, smoke:t3 and packaging are the
main session's.

## 0.1 What the parent does, run rather than read (each binds)

The parent's `SharedProjectsView` (`src/renderer/settings/SharedProjectsSection.tsx` at `dbafe912`) was RENDERED, not
read, by a scratch vitest harness (§2) that imports the parent's own module through the parent's own `node_modules`
(React 19's `renderToStaticMarkup`, the house's `vi.stubGlobal` window, `localStorage` and `document` of
`p3782-unchanged.test.tsx`), with every handler a no-op, `now: 0`, `busy: false`, `copied: null`, and
`ON = { doorOn: true, reachable: 'mac.tail00000.ts.net', macs: [], invites: [] }`,
`OFF = { doorOn: false, reachable: null, macs: [], invites: [] }`.

| # | Case | What the parent drew (text, the agent mark's `aria-hidden` svg left out) | Bytes | sha256 of the markup | Words |
| --- | --- | --- | --- | --- | --- |
| 1 | status not read (`status: null`), no join | `Shared Projects` · `Claude Code sessions only` | 1,949 | `4aea629f2e0b8eaac5ec4f57a08ddc539efee7fcabb556abd12fdc061df4bb90` | 6 |
| 2 | **door on, nothing shared, nothing joined** (his report) | `Shared Projects` · `Claude Code sessions only`, **and nothing else** | 1,949 | `4aea629f…4bb90` (case 1's, byte for byte) | 6 |
| 3 | door off, nothing shared, nothing joined | case 2, then the connection (Phase 378.2): `Let other Macs reach this Mac` · `Your iPhone uses the same connection.` · `1 Tailscale on this Mac` · `2 Publish this Mac` | 3,092 | `2127a9fdf29faed7941b707e11cbf3dae5489f015b1d5d3fa36f793b32142934` | 25 |
| 4 | door on, a removal note alone (`notes: { '/Users/someone/p1': 'Studio keeps the keys it was sent.' }`) | case 2, then `Studio keeps the keys it was sent.` (`p.set-shared-note.set-shared-note-alone`, `role="status"`) | 2,087 | `5ff73afe0ed4299d17757f90747d6cb5d4a48eb8a4c1d81f8e86a5f1519cdbe7` | 13 |
| 5 | door on, one join alone (`{ id: 'share:0123456789abcdef', name: 'p3', folder: '/Users/someone/p3', from: 'Studio', open: true, answering: true, level: 'read' }`) | case 2, then `JOINED` · `p3 on Studio` · `Open` · `Leave` | 2,382 | `2d046b82bfa9e84f26147e39e5dd18d49e41b3840454fa899b3cc6dbaa3507ba` | 12 |
| 6 | door on, one open invite alone (`{ id: 'i-1', folder: '/Users/someone/p1', name: 'p1', end: 0 }`) | case 2, then the group `p1` · `Link open until <day> <time>` · `Copy link` · `Cancel invite` · `Invite a Mac` | 2,512 | time-zone dependent (`end: 0` read in local time), so not pinned | 19 |

The parent's empty page (case 2) is the markup
`<section data-settings-section="shared-projects"><h1 class="set-title">Shared Projects</h1><p class="sharing-glyph-line
set-shared-glyph"><span class="gmux-icon sharing-glyph" … aria-hidden="true"><svg…/></span><span>Claude Code sessions
only</span></p></section>`: the title, the glyph line, and the section closes. This is exactly what he photographed.

Read beside it (each binds):

1. **Why it draws nothing.** `SharedProjectsView` draws a group per entry of `sharedFolderGroups(status)` (Macs and open
   invites by folder, `:211-225`), the alone notes (`:484-490`) and the Joined list only when `joins.length > 0`
   (`:492-555`). No branch draws anything when all three are empty; no phase designed that page (Phase 378's D45 drew the
   page after a share).
2. **The rule for which projects can be shared is spelled TWICE today**: `projectTabMenuItems` in
   `src/renderer/app/Titlebar.tsx:145` (`isLocalTarget(targetOfProject(project)) && !isSharedProject(project)`) and the
   File menu's `share-project` case in `src/renderer/app/menu-actions.ts:307` (its negation, plus `project === null`).
   `isSharedProject` lives in `src/renderer/state/sharing-slice.ts:672`, a module that imports the main window's store
   (`useApp` from `./store`, `:96`), which the Settings bundle must not pull in (the page's own header, "the main window's
   store … is that window's own module"). A joined project's `machineId` is `share:<id>`, which already fails
   `isLocalTarget`; the second clause is the rule's explicit statement, kept.
3. **What `projects.list()` answers** (`src/main/sessions/core.ts:4516-4530`): the manifest's projects (local and on
   another machine, `ORDER BY name ASC`, rowid order among equal names) then every OPEN joined project, `machineId`
   `share:<joinId>`; while the session list has stopped reading, the last clean copy and the joined ones. It is main's own
   memory: no other computer is asked.
4. **The share sheet's draft hash names the invite**: `draftNow` (`src/main/pocket/invites.ts`) mints a fresh 16-byte
   secret per draft and the invite's `id` from it, and the hash covers every invite field but the secret. **No two drafts
   hash alike**, even two asked a second apart from the same window. The share LINE (`pairing.ts:702`, "Lets the first Mac
   that opens your link before <day> <HH:MM> read your Claude Code sessions of <name> (<folder>).") and the Details lines
   name no id, so two drafts of one folder in one minute read alike. This decides §8's ES grade (D12).
5. **The page's readers.** `p3782-unchanged.test.tsx` U2 holds the door-on page byte for byte against
   `fixtures/p3782-unchanged.json`, its row `nothing` being case 2; `p378-surfaces.test.tsx` S4 "with the door off draws
   the connection, and nothing else, when nothing is shared" (`:653`); `p3782-connection.test.tsx` C2 and C6 (C6's 26
   counts the page up to the connection and cuts everything after it with `/<div data-connection="settings">[\s\S]*$/`);
   `p379-surfaces.test.tsx` U3 slices `SharedProjectsSection.tsx`'s text between `onRemove={(device) => {` and
   `onSendKeys={(device) => {`, and between `onSendKeys={(device) => {` and `onChooseKeys={`; `p378-surfaces` S4 slices it
   from the first `useEffect(() => {` to `/** Run one press` and requires the calls there to be exactly `status`,
   `joins`, `onChanged`, `onJoins`. `conformance:pocket` RA1 to RA3 read the page (no `pocket` member, no
   `data-phone-confirm`, no `phone` word); `conformance:machines` 132 reads every file under `src/renderer/settings/` for
   a STARTER (`startDraftTest`, `prepareMachine`, `addMachine`, … and a bridge `b.test`, `b.add`, …) inside an effect, a
   subscription or a function named `refresh`, `reload`, `init` or `receiveTestEvent`; 134 refuses any `role="menu…"`
   there. `probe:p3782` reads the page's title and glyph line (PAGES) and its door-off and door-on faces (SP).
6. **`probe:p3782` against this parent.** Its recorded parent `9ed740f7` is gone. Pointed at `dbafe912` its three
   parent-shape guards answer UNREADABLE by design ("the parent's rail is not the parent's", RAIL; "the parent's door-off
   sheet was not read as the parent draws it", SH, which looks for `Turn on the door in Phone first.` and `Open Phone`;
   "the parent's Machines row sits in a group", DL), and SP's "published: the page the parent's" would fail once HEAD draws
   the face on the published, empty page. §8 rebases it.

## 1. The answer first

The empty face is drawn by `SharedProjectsView` in the place its folder groups take, only when main's status has been
read, there is no group, this Mac holds no join, and this Mac's joins have been read; in every other case the view is
the parent's byte for byte (D1, D2). It is one `div` holding his lead line, one `set-card` of two `set-row tall` rows
(the share sheet's own `Sessions` and `Orchestrator` labels over one line each), `Share a Project…` in the place and
style Invite a Mac takes, and his foot line, every word declared once in `sharing-copy.ts` and the two mode lines keyed
by `SharedFlavor` beside the Mode words (D3 to D5). The press reads `projects.list()` there and then, keeps the projects
the one shared rule `canShareProject` keeps (local, not joined), and asks for a native menu of them by tab name through
`popupMenu`; the one chosen opens `ShareSheet` over the page through the page's existing `inviting` state, exactly as
Invite a Mac does. A press that finds none turns the button off with the hover `Open a project on this Mac first.` until
the Settings window is next brought to the front (D6 to D10). The rule moves out of `Titlebar.tsx` and `menu-actions.ts`
into `src/renderer/sharing/shareable.ts`, which both call, so the page, the tab menu and the File menu cannot come to
disagree (D7). Nothing in main, the door, the contract or the phone moves (D11). `probe:p3782` is rebased onto 0.120.0
and gains four arms, EF, EM, ES and EP (D12, §8).

## 2. What the spec step ran

Every command ran under the history block; no Electron was launched (none was needed: the parent's face was rendered by
its own module, §0.1). The harness is scratch and never committed: `/private/var/tmp/tortie-wt/scratch/p3793/spec/`
`harness/vitest.config.mjs`, `harness/empty-face.test.mjs`, and its record `parent-empty-face.json` (sha256
`65063094b5cca8c898fa2f8d3ce0a81e486d8e363f7f4d49879a3341e7097cf2`). The config's aliases point every bare import at
the parent's `node_modules` and `src/shared`; its cache is under the scratch folder, so nothing was written into the
parent.

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `stat`, `uptime`, `df -h /System/Volumes/Data`, `git log -1`, `git status`, the parent's `build.log` tail (11:05) | 0 | histories `742165 1796572800`, `23166 1790702242`; 130 GiB free; worktree clean at `73ef6362`; `build.log` ends `exit 0` | load 24.72 |
| 2 | reads: `grep`, `sed`, `awk`, `wc` over §0.1's files, `docs/BACKLOG.md`, `build/p3782/**`, `build/conformance-machines.mjs` (132, 134), `docs/audits/contract-baseline.txt`, `git diff --stat dbafe912 73ef6362` | 0 | the code at both commits is the same | — |
| 3 | the parent harness, first run (`node …/wt-p3793-parent/node_modules/vitest/vitest.mjs run --config harness/vitest.config.mjs`) | 1 | JSX in the parent's file not transformed outside the config's root | 0.15 s, load 18 |
| 4 | second run, `esbuild.jsx: 'automatic'` | 1 | the `react` alias matched `react/jsx-dev-runtime` as a prefix | 0.12 s, load 18 |
| 5 | third run, exact-match aliases | 0 | 1 test, the six cases of §0.1 recorded | 0.37 s, load 18.16 |
| 6 | `node -e` over the record: text, bytes, sha256, words | 0 | §0.1's table | — |

**His histories** read `742165 1796572800` and `23166 1790702242` before the first command and after the last
(§As built records the end reading).

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **When the face draws.** `SharedProjectsView` draws it exactly when `status !== null`, `sharedFolderGroups(status).length === 0`, `joins.length === 0` and `props.joinsRead !== false`. So: status not yet read, or a status read that failed (the section's `api.status()` rejection leaves it `null`) → no face, the parent's page; an open invite alone → a group → the parent's page; a join alone → the parent's page; a removal note alone (D28's line once the folder's last Mac went) → the face, with the note in the parent's place after it (D2); door off → the connection where the parent draws it, then the face. **`joinsRead`** is a new OPTIONAL prop, absent meaning read (every existing caller and test unchanged); the section passes `false` until `api.joins()` answers or `onJoins` pushes, so the second Mac never flashes "Nothing is shared yet." before its Joined list. A joins read that REJECTS leaves it `false`: the face is not drawn and the page is the parent's, because whether this Mac holds a join is not known | His face; mechanism 1 ("only when main's status has been read, it holds no shared folder group and this Mac holds no join"). The two reads are already the page's (§0.1 item 5); nothing new is read | mechanism 1 | E1 to E7 |
| D2 | **Where it draws, and nothing else moves.** In the groups' place: after the title, the glyph line and (door off) `<Connection frame="settings" />`; before the alone notes and the Joined list. The face is the only markup this phase adds to the view; the three new props (`joinsRead`, `shareNone`, `onShareProject`, all optional) are read only inside it. **With a share or a join the markup is the parent's byte for byte**, and with the face present the markup with the `[data-shared-empty]` element taken out is the parent's for the same props byte for byte (§0.1's pins) | no regression; "Once either exists the page is exactly 0.120.0's" | mechanism 1 | E2, E4 to E7; U2 unchanged |
| D3 | **The structure, existing classes and tokens.** Exactly, in order (the hooks are the probe's, §4): `<div data-shared-empty="true">`; `<p class="set-shared-line" data-shared-empty-line="lead">`; `<div class="set-card" data-shared-empty-modes="true">` holding two `<div class="set-row tall" data-shared-empty-mode="sessions|orchestrator">`, each `<div class="set-row-text"><span class="set-row-label">{FLAVOR_LABEL[f]}</span><span class="set-row-caption">{FLAVOR_LINE[f]}</span></div>`; `<div class="set-shared-invite">` holding `<button type="button" class="btn btn-primary" data-shared-share="project">`; `<p class="set-shared-line" data-shared-empty-line="foot">`. **A mode row is drawn as Settings draws a label and its line** (label over caption, as Builder keys, a join's row and the connection's switch row are), where his sketch set the line beside the label: Settings has no two-column label row and the page's rule is its existing classes. **The button sits where Invite a Mac sits** (`.set-shared-invite`, left-aligned, `btn btn-primary`), where his sketch indented it under the lines. Both are layout, not words; if he wants columns or the indent, it is a follow-up | "the page's existing classes and tokens"; the mode rows "in one `set-card`, each a label and one line" | mechanism 2 | E9 |
| D4 | **One new CSS rule, tokens only**, in `src/renderer/sharing/sharing.css` after the Phase 379 `.set-shared-note` rules: `.set-shared-line { margin: 0 0 var(--space-6); font-size: var(--text-sm); line-height: var(--lh-sm); color: var(--text-secondary); }`, the effective values of `.set-shared-note.set-shared-note-alone`. A new class rather than that one, because `set-shared-note` is a press's answer (`role="status"`, read by U3 and `probe:p379` as one) and the lead and foot are not | all colours via tokens; a class a reader counts is not borrowed | UI rules | E9; `p379-surfaces` U8 (tokens) |
| D5 | **The words, his, each declared once in `src/renderer/sharing/sharing-copy.ts`** (§5): `FLAVOR_LINE: Readonly<Record<SharedFlavor, string>>` inserted DIRECTLY AFTER `FLAVOR_LABEL` (the Mode words, Phase 379.2's precedent of a composer beside the word it serves, `intoEither` beside `ROW_INTO`); `SHARED_EMPTY_LEAD`, `BTN_SHARE_A_PROJECT`, `SHARED_EMPTY_FOOT` and `SHARE_OPEN_FIRST` inserted directly after `CLAUDE_ONLY` in the Settings, Shared Projects (D45) block; the file's header gains one `PHASE 379.3` paragraph naming both places. The mode labels are `FLAVOR_LABEL.sessions` and `FLAVOR_LABEL.orchestrator`, reused, never re-spelled. No component spells any of these words; nothing says `phone` (RA3). `SHARE_NEEDS_LOCAL` (`Open a project on this Mac to share it.`, the File menu's toast) is a different sentence for a different surface and is left as it is | mechanism 2; his words; the file's own rule ("a new word … is added here, counted there, and never spelled inside a component") | mechanism 2 | E8, E10 |
| D6 | **The press reads at the press, and nowhere else.** `onShareProject(at)`, from the button's `onClick` with `at = { x: rect.left, y: rect.bottom }` of the button (`MachineRow.tsx:457`'s corner), runs `pressShareProject(gmuxBridge(), at)` (D8). No effect, subscription, push, timer, `refresh`, `reload` or `init` calls `projects.list`; the first effect of the section keeps exactly `status`, `joins`, `onChanged`, `onJoins` (`p378-surfaces` S4), and the new focus effect (D9) is placed after `/** Run one press` and reads nothing. A second press while a menu is being asked for is ignored by a ref (one menu at a time); nothing is drawn for it | mechanism 3 ("at the PRESS … never from an effect"); `conformance:machines` 132 | mechanism 3 | E11; S4 unedited; 132, 134 |
| D7 | **The rule, declared once: `canShareProject(project)`** in a new pure module `src/renderer/sharing/shareable.ts`: `isLocalTarget(targetOfProject(project)) && !isSharedMachineId(project.machineId)`. It imports only `@shared/workspace-target`, `@shared/shared-projects` and types (`@shared/types`, `@shared/ipc`), never the app store, the sharing slice or `../bridge`, so the Settings bundle pulls in no main-window state. `projectTabMenuItems` (`Titlebar.tsx`) and the File menu's `share-project` case (`menu-actions.ts`: `project === null \|\| !canShareProject(project)`) call it in place of their two spellings; `isSharedProject` stays in the slice for the dock and the strip, which ask a different question. Neither caller's answer moves | "a local target, and not a project this Mac joined … declared once and not copied" | mechanism 3 | E12; `p378-surfaces` S4 and `p127-menu-actions` green unedited |
| D8 | **`pressShareProject(host, at)`** in `shareable.ts`, the host handed in (`Pick<InstalledGmuxApi, 'projects' \| 'popupMenu'> \| undefined`), answering one of five outcomes and drawing nothing: (1) `unsupported` when the host, `host.projects.list` or `host.popupMenu` is missing (checked first; nothing is called; the press does nothing, the house's D20 shape); (2) `unread` when `projects.list()` rejects: no menu, the button stays as it was, nothing is drawn (the only reasons are a refusing manifest at boot and a quit; the main window already says the first); (3) `none` when `shareMenuItems(list)` is empty: no menu; (4) `dismissed` when `popupMenu` answers `null` or an id that is not one of the rows it was handed; (5) `picked` with the `Project` from the SAME list the menu was built from, never read again. **`shareMenuItems(projects): PopupMenuItem[]`**, pure, in the same module: the projects `canShareProject` keeps, in the list's order (main's), each `{ id: project.id, label: project.name }`, and `sublabel: project.path` only on rows whose name another kept row also has (two folders named alike would otherwise be two identical rows); no icon, no separator, no hint. The order is main's (`ORDER BY name`), which can differ from the tab row's own order, kept in the main window's store and not read here (stated, D14) | native menus only; "named as their tabs are"; a hostile list (two `p1`s) must not let the wrong folder be chosen | mechanism 3 | E11 |
| D9 | **None offered: off, with the hover.** The section holds `shareNone` (initially `false`). A `none` outcome sets it; the view then draws the button `disabled` and puts `title={SHARE_OPEN_FIRST}` on BOTH the button and its `.set-shared-invite` wrapper (a disabled button may receive no pointer events in Chromium, so the wrapper carries the hover too); with `shareNone` false neither carries a `title`. The button is also disabled while the page is `busy` (as Invite a Mac). **`shareNone` is cleared, with nothing read, by the Settings window's `focus` event** (one `window.addEventListener('focus', …)` effect, removed on unmount): a project is opened in the main window, so coming back to Settings is when the answer may have changed. Re-opening the page also clears it (state is the mounted page's). **Before any press the button is on whatever is open**, because the list is read only at the press (D6); the first press that finds none is when it turns off. Stated (D14) | mechanism 3's "disabled … hover", reconciled with "at the PRESS"; his rule that explanation lives behind hover | mechanism 3 | E10, E13 |
| D10 | **The pick opens the share sheet as Invite a Mac does.** `picked` → `setInviting({ folder: project.path, name: project.name })`, the state Invite a Mac already sets; `ShareSheet` draws over the page and asks `proposeShare(folder)` with ONE argument, as the parent's sheet asks it (Sessions where it opens). Its close re-reads `status()` as today, so a link made turns the page into the parent's group page. A project closed between the press and the sheet is main's to refuse (`isPocketScopeProject`, `SHARE_CANNOT`), drawn as the sheet draws any refusal. Nothing else is called | "Choosing one opens `ShareSheet` over the page through the state Invite a Mac already uses (`inviting`)" | mechanism 3 | E11, ES |
| D11 | **Nothing below the renderer moves.** No file under `src/main/`, `src/preload/`, `src/shared/` or `ios/` changes; no channel, event, storage key or env name (Contract row); no door byte, route, hash line, record or frozen set; no `conformance:pocket` rule changes (RA1 to RA3 read the new code and pass as they stand: the page names no `pocket` member and no `phone` word). The share sheet and the join sheet are not touched | "What is NOT in this phase" | the entry | `gate:contract`; `gate:onlyadd`; RA1 to RA3 |
| D12 | **The app run is `probe:p3782`, rebased onto 0.120.0 and extended (§8)**: `SNAPSHOT` becomes `dbafe912`, `P3782_PARENT_CHECKOUT` names `/private/var/tmp/tortie-wt/wt-p3793-parent`, and the arms that graded Phase 378.2's change (RAIL, SH, DL) now hold HEAD equal to 0.120.0; SP's published page and its door-off word count read outside `[data-shared-empty]`; four arms are new: **EF** (the face at 760 and 1200 px, door on and off, against the parent's empty page), **EM** (the menu: no projects, local projects with two named alike, dismissed), **ES** (a pick draws the share sheet whose LINE and Details equal File → Share Project…'s for that project; the hash is graded present on both and NOT equal, because it names a fresh invite id per draft, §0.1 item 4), **EP** (a share present: the page the parent's). A project on another machine and a joined project are `notDriven` in this world (no ssh, no second Mac), printed, never UNREADABLE (Phase 342's precedent for an arm a world cannot drive), and are held by E11's rows and the verifier's attack | the entry's proof; no probe added; "probe:p3782's recorded parent is gone" | the brief | the probe's `--grader-self-test` |
| D13 | **The words' count, recorded and held.** The face reads **58 words** by `p378-surfaces`'s `wordsOf`: lead 14, Sessions row 14, Orchestrator row 13, button 3, foot 14. The page with the door on and nothing shared reads 64 where the parent read 6; with the door off, the connection's 26 (C6) plus 58. These are above Phase 378's page ceiling of 36 (§5 there counts the page WITH a share, which does not move: S3's 29 and U3's 34 stay). He chose every word (D5); E8 holds the count EXACT, so the face cannot grow by a word without a test going red | just enough words: his face, held exactly | his choice | E8 |
| D14 | **Stated, not fixed.** (a) The foot line ("Click it on this Mac and Tortie opens it.") is true of the builds he runs, the release and diagnostic DMGs that declare the `tortie` scheme (`gate:urlscheme`); a development build or a `--dir` package declares none, so there a click opens nothing (Phase 378's D24, by design). (b) The button is on before its first press whatever is open (D9). (c) The menu lists projects in main's order, not the tab row's (D8). (d) A project on another machine or a joined project is never offered (the tab menu's rule); sharing one is "What is NOT in this phase". (e) The face names neither File → Join a Shared Project… nor the + menu row; the foot line is his. (f) A removal note alone draws the face above the note (D1); the note keeps the parent's place. (g) His sketch's two columns and indented button are drawn in Settings' row and button shapes (D3) | each a choice said so a later round decides it on purpose | — | — |

## 4. The design, file by file (builder `product`)

- **`src/renderer/sharing/shareable.ts`** (new, pure): `canShareProject(project: Pick<Project, 'path' | 'machineId'>):
  boolean` (D7); `shareMenuItems(projects: readonly Project[]): PopupMenuItem[]` (D8); `type ShareProjectOutcome =
  { kind: 'unsupported' } | { kind: 'unread' } | { kind: 'none' } | { kind: 'dismissed' } | { kind: 'picked'; project:
  Project }`; `async function pressShareProject(host, at): Promise<ShareProjectOutcome>` (D8; `popupMenu` handed `{ x:
  Math.round(at.x), y: Math.round(at.y), items }`). A header in the house's shape naming D6 to D10, and that the module
  imports no store.
- **`src/renderer/settings/SharedProjectsSection.tsx`**: the header gains a `PHASE 379.3` paragraph (the face, when it
  draws, the press, the hover, and that the press is the page's only read of the project list) and item 3's "a group per
  shared folder" gains "or, when nothing is shared or joined, the empty face". The view: three optional props appended at
  the END of `SharedProjectsViewProps` (`joinsRead?: boolean`, `shareNone?: boolean`, `onShareProject?(at: { x: number;
  y: number }): void`); the face drawn by a small local component `EmptyFace` (props: `busy`, `shareNone`,
  `onShareProject`) in the groups' place (D2, D3) with the words of §5 from `sharing-copy.ts`. The section: `joinsRead`
  state (set `true` in the `api.joins()` answer and in `onJoins`, D1); `shareNone` state and a `pressing` ref; the
  `onShareProject` handler (D6, D8 to D10), passed as the view's LAST prop after `onLeave` (so U3's two text slices and
  S4's are untouched); the focus effect after `/** Run one press` (D9). No call is added to the first effect.
- **`src/renderer/sharing/sharing-copy.ts`**: D5's five declarations and the header paragraph.
- **`src/renderer/sharing/sharing.css`**: D4's rule.
- **`src/renderer/app/Titlebar.tsx`**: `projectTabMenuItems` calls `canShareProject(project)`; the imports it no longer
  needs (`isLocalTarget`, `targetOfProject`, if unused elsewhere in the file) go; its header's Phase 378 paragraph gains
  one sentence naming `shareable.ts`.
- **`src/renderer/app/menu-actions.ts`**: the `share-project` case reads `project === null || !canShareProject(project)`;
  unused imports go.

**The hooks the probe reads** (the integrator checks them against the built bundles): `[data-shared-empty]`,
`[data-shared-empty-line="lead"]`, `[data-shared-empty-line="foot"]`, `[data-shared-empty-modes]`,
`[data-shared-empty-mode="sessions"]`, `[data-shared-empty-mode="orchestrator"]`, `button[data-shared-share="project"]`
and its wrapper `.set-shared-invite`, all inside `section[data-settings-section="shared-projects"]`.

## 5. The words

Spelled exactly as the entry's charter spells them (ASCII apostrophe in `person's`; `…` is U+2026, as in
`MENU_SHARE_PROJECT`).

| Constant | Words | Count | Why it is true |
| --- | --- | --- | --- |
| `SHARED_EMPTY_LEAD` | `Let another person's Mac work on one of your projects. Nothing is shared yet.` | 14 | Both modes let a joined Mac read or work on one project; drawn only with no group and no join (D1) |
| `FLAVOR_LABEL.sessions` (reused) | `Sessions` | 1 | the share sheet's own segment word |
| `FLAVOR_LINE.sessions` | `They see your Claude Code sessions, and type into them if you allow.` | 13 | A Sessions join reads; Read and write is his raise (Phase 378 D16) |
| `FLAVOR_LABEL.orchestrator` (reused) | `Orchestrator` | 1 | the share sheet's own segment word |
| `FLAVOR_LINE.orchestrator` | `Their Mac clones the project and runs its own orchestrator beside yours.` | 12 | Phase 379: the joined Mac clones from the project's remote and Start makes its own orchestrator |
| `BTN_SHARE_A_PROJECT` | `Share a Project…` | 3 | it opens a menu, then the sheet; the ellipsis says more follows |
| `SHARED_EMPTY_FOOT` | `Got a link from someone? Click it on this Mac and Tortie opens it.` | 14 | true of the release and diagnostic builds (D14 a) |
| `SHARE_OPEN_FIRST` | `Open a project on this Mac first.` | (hover) | drawn only when the press found no local, unjoined open project (D9) |

**The face at rest: 58 words** (`wordsOf`); the page with the door on and nothing shared 64 (the parent's 6); with the
door off 26 above the face (C6, unmoved) plus 58.

## 6. The rows (builder `product`)

Every title BEGINS with its row id; each is shown red under its own ablation (the builder's, the file restored by sha256
after each), named in the report. **First, before any code changes**, the builder writes
`src/renderer/settings/__tests__/p3793-empty-face.test.tsx` with a fixture writer in `p3782-unchanged.test.tsx`'s shape
(`P3793_WRITE_PARENT=<path outside the repository>`, refused inside it, set by no battery), renders §0.1's cases 1 to 6
from the UNTOUCHED worktree with §0.1's exact inputs (case 6's `end` built from LOCAL date parts, `new Date(2026, 11, 3,
17, 30).getTime()`, so it reads alike in every time zone), copies the output in as
`src/renderer/settings/__tests__/fixtures/p3793-parent.json`, and checks that cases 1 to 5 hash to §0.1's sha256 values
(the parent's own, rendered by this step at `dbafe912`). Only then does code change.

| Row | File | Holds | Red without it |
| --- | --- | --- | --- |
| E1 | `settings/__tests__/p3793-empty-face.test.tsx` (new) | status not read: the view is the fixture's case 1 byte for byte; no `data-shared-empty` | the face drawn before main answered |
| E2 | same | door on, nothing: exactly one `[data-shared-empty]`, after the glyph line; the markup with that element removed is the fixture's case 2 | the parent's view (no face); a face drawn twice |
| E3 | same | `joinsRead: false`: no face, the fixture's case 2 | the `joinsRead` clause |
| E4 | same | an open invite alone: no face, the fixture's case 6 | a face beside a group |
| E5 | same | a join alone: no face, the fixture's case 5 | a face beside a join |
| E6 | same | a removal note alone: the face, then the note, each once; with the face removed, the fixture's case 4 | the note moved; the face missing |
| E7 | same | door off, nothing: `data-connection="settings"` before `data-shared-empty`; with the face removed, the fixture's case 3 | the face above the connection |
| E8 | same | the face's text, in order, is exactly §5's words spelled in the test (not read from the copy), **58** by `wordsOf`; `FLAVOR_LINE` keyed by exactly `sessions` and `orchestrator`; no `phone` word | a reworded line; a word added |
| E9 | same | D3's structure: one lead `p.set-shared-line`, one `.set-card` with exactly two `.set-row.tall` each holding one `.set-row-label` and one `.set-row-caption`, the labels `FLAVOR_LABEL`'s, the button `btn btn-primary` inside `.set-shared-invite`, one foot `p.set-shared-line`; `sharing.css` holds `.set-shared-line` with tokens only | a DOM drift; a literal colour |
| E10 | same | `shareNone` true: the button `disabled`, its `title` and its wrapper's `title` `Open a project on this Mac first.`; false: neither carries a `title` and the button is enabled; `busy` disables it with no `title` | the hover missing; a hover drawn at rest |
| E11 | `sharing/__tests__/p3793-shareable.test.ts` (new) | `canShareProject`: local (`machineId` absent, `'local'`) yes; another machine no; `share:…` no. `shareMenuItems`: a hostile list (two local `p1` in different folders, a `p2`, a project on `studio`, a joined `share:…`, an empty name, a 300-character name) keeps the three local ones in order with ids and names as given, `sublabel` the folder on the two `p1` rows only; `[]` → `[]`. `pressShareProject` over a fake host: `unsupported` (no host; no `popupMenu`, `list` never called); `unread` (list rejects, no menu); `none` (only remote and joined, no menu); `dismissed` (`null`; an id not handed); `picked` (the project of the list read at the press, by id); `popupMenu` handed the rounded corner and exactly the rows; `projects.list` called once per press | each outcome's branch |
| E12 | same | `projectTabMenuItems` and the File menu's case call `canShareProject(`, and neither file spells `isLocalTarget(targetOfProject(` (read as text); `shareable.ts` imports nothing from `state/`, `../bridge` or `app/` | a second spelling; a store import |
| E13 | `settings/__tests__/p3793-empty-face.test.tsx` | the section over a fake bridge, in `p3782-connection.test.tsx`'s live-harness shape: at mount `projects.list` is never called; a press with none sets the button off with the hover; a `focus` event on `window` turns it back on with nothing called; a press with two local projects hands `popupMenu` two rows, and answering one draws `ShareSheet` with that project's folder and name; a second press while the first is asking calls nothing | the focus effect; a read in an effect; the guard |

**Existing rows moved to the new truth, each named in the report:** `p3782-unchanged.test.tsx` U2's `nothing` row now
compares the markup with the one `[data-shared-empty]` element removed and asserts that element is drawn once (the
fixture `p3782-unchanged.json` is NOT rewritten: it is the parent's truth); `p378-surfaces.test.tsx` S4 "with the door off
draws the connection, and nothing else, when nothing is shared" is retitled "with the door off draws the connection, then
the empty face, when nothing is shared" and asserts the order (its other expectations stand); `p3782-connection.test.tsx`
C6's title says its 26 counts the page above the empty face (its number does not move). Any other existing row whose
expectation moves is edited only to the new truth and named.

## 7. The gates' rules

**No rule of any gate changes.** `conformance:pocket` RA1 to RA3, `conformance:machines` 132 and 134 and
`conformance:phonecopy` read the new code as they stand and must pass unedited; a builder who finds one red stops and
reports it rather than editing the gate. CLAUDE.md's gate rows are unchanged but for `probe:p3782`'s (§11.2).

## 8. The probe (builder `probe`): `build/p3782/probe-p3782.mjs`, extended

`"probe:p3782"` in `package.json` does not change. VERIFIERS run it, under the lock; the builder runs `node --check`,
`--grader-self-test`, `--preflight` and `--list-graders`, which start nothing (with `node`, never through `npm run`), and
may develop against the app under the lock, saying so. Exit 0, 1, 2 as today; `notDriven` rows are printed and never
counted. The world is §8 of `build/p3782/SPEC.md` with these changes.

**The rebase onto 0.120.0 (D12).** `SNAPSHOT = 'dbafe912'`; the header, the preflight's sentences and
`P3782_PARENT_CHECKOUT`'s description name a built `dbafe912`. `PARENT_ORDER` goes; the parent-shape guards become
"the parent is 0.120.0": RAIL requires the parent's rail in `D1_ORDER` with the one Remote Access group, and every RAIL
clause is graded at both builds, plus "HEAD's rows, groups and rectangles the parent's"; SH requires the parent's
door-off sheet to be the connection face (`[data-connection="sheet"]`, Cancel and Turn on; the parent's door-off step now
waits for that, not for `Turn on the door in Phone first.`) and adds "HEAD's door-off face the parent's"; DL requires the
parent's Machines row in the group. `WORDS.parentNeedsDoor` and `WORDS.openPhone` stay only where HEAD is graded NOT to
draw them. SP: "published: the page the parent's" compares outside `[data-shared-empty]` and requires the face drawn at
HEAD; its door-off ceiling (26) counts the page outside `[data-shared-empty]`. `SOURCES` gains
`src/renderer/sharing/shareable.ts`, `src/renderer/app/Titlebar.tsx` and `src/renderer/app/menu-actions.ts`.

**What it records in main, added.** `projects:list` joins the watched invokes, by window. `ui:popupMenu`'s invoke handler
is REPLACED through main's inspector by a recorder that records `{ from, input }` and answers the probe's scripted answer
(`null`, or a row's `id`), building no `Menu`; `Menu.prototype.popup` is wrapped to count, and must count 0 (nothing native
opens on his screen). Each `sharing:proposeShare` ANSWER's `line`, `details`, `hash`, `name`, `folder` and `refusal` are
recorded beside its call (never a link: `sharing:confirmShare`'s answer is counted, its `link` never kept).

**The new arms** (spelled words and counts in the probe, never read from the tree; `p2` and `dup/p1` are folders the run
makes under its HOME and adds through `window.__p293.addProject`):

| Arm | Launch | Graded on |
| --- | --- | --- |
| EF | pa, ha | **The empty face.** Settings → Shared Projects with nothing shared and nothing joined, at the window's 760 × 560 and at 1200 × 560 (set in main), with the door OFF (before any Allow) and ON (after the Phone path at `pa`, after SH's published and cancelled sheet at `ha`). **Parent**: the section ends at the glyph line (door on) or at the connection (door off): recorded, and if it draws more, UNREADABLE ("the parent is not 0.120.0"). **HEAD**: the title and the glyph line, and the connection when off, at the parent's rectangles; exactly one `[data-shared-empty]`, its top at or below the glyph line's bottom (on) or the connection's bottom (off); its text, in order, §5's words exactly, 58 words; the two rows' labels `Sessions` and `Orchestrator`; every element of the face inside the section's box, no horizontal overflow at either width; the lead and foot `color` equal to the root's resolved `--text-secondary`; the button enabled with no `title` (a project is open) |
| EM | ha (projects), a HEAD launch before any project is added there (none; the builder names which, `hc` or `hd` if neither needs a project before its first step, else a sixth HEAD launch `he`) | **The menu.** **None**: one press → one `projects:list` from the Settings window, 0 `ui:popupMenu`, the button `disabled`, its and its wrapper's `title` `Open a project on this Mac first.`; a synthetic `focus` on the Settings window → enabled, no `title`, 0 more `projects:list`. **Projects** (`p1` with its shell, `p2`, `dup/p1`): 0 `projects:list` from the Settings window between opening Shared Projects and the press, then exactly 1; one `ui:popupMenu` from the Settings window whose rows equal the local entries of that call's answer in its order, ids the projects' ids, labels their names, `sublabel` the folder on the two `p1` rows only; its `x`, `y` within 1 px of the button's left and bottom; dismissed (`null`) → 0 `sharing:proposeShare`, no sheet. **Remote and joined**: `notDriven` (no ssh and no second Mac in this world), printed |
| ES | ha | **The pick.** The scripted answer `p2`'s id → the share sheet over the Settings page, titled `Share p2`, Mode with Sessions pressed; exactly one `sharing:proposeShare` from the Settings window with `[<p2's folder>]` (one argument). Then in the main window, `p2` brought to the front (its tab clicked) and File → Share Project… clicked in main → one `sharing:proposeShare` from the main window with the same one argument. Graded: the two answers' `line` and `details` equal and `refusal` null (asked within one minute: when the line's minute moved between them, both are asked once more, and a second straddle is UNREADABLE); each `hash` a non-empty string and the two NOT equal (§0.1 item 4: each names its own invite); both sheets cancelled; 0 `sharing:confirmShare` |
| EP | pa, ha | **A share present.** With the door on: File → Share Project… on `p1` → Make link pressed ONCE (the link field never read, Copy never pressed, the clipboard recorder empty) → Done; Settings → Shared Projects read at 760 × 560: HEAD's every element, rectangle and word the parent's, `Link open until <day> <HH:MM>` compared with its day and time masked; no `[data-shared-empty]` at either build |

**The refusals it keeps, and the one it lifts.** It still never presses Approve in Tailscale, Get Tailscale, Open Tailscale
or Copy link, never calls `pocket:setupAction` or `pocket:openApproval`, never reads a pairing code, never opens a native
menu. **It now presses Make link once per build, for EP**, in a scratch profile with the stand-ins, and never reads the
link (its header says so, replacing "never presses Make link").

**Its graders**: `build/p3782/fixtures/graders.json` gains recorded readings for EF, EM, ES and EP and the rebased parent
shapes, each case passing and failing as the arm must, every clause red on its own break by `--grader-self-test`; the
self-test's recorder check gains `projects:list`, the `ui:popupMenu` replacement and the `Menu.prototype.popup` count.
Expected cost: about 2 to 3 minutes for every arm at both builds (the integrator measures it).

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

**`product`**: the parent fixture first (§6); `npm run typecheck`; vitest over `src/renderer/settings`,
`src/renderer/sharing` and `src/renderer/app`; `npm run conformance:pocket` (RA1 to RA3 green unedited),
`npm run conformance:machines` (132 and 134), `npm run conformance:phonecopy`; `npm run build` (`gate:contract` byte for
byte, the eager set printed beside the parent's from `scratch/p3793/main/build.log`); each row of §6 shown red under its
ablation; `git diff --stat 73ef6362`; the histories.

**`probe`**: `node --check build/p3782/probe-p3782.mjs`; `node build/p3782/probe-p3782.mjs --grader-self-test`,
`--list-graders`, and `--preflight` with `P3782_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3793-parent`;
`npm run gate:electron` (201 against 201); `node build/assert-hermetic-checks.mjs` (`gate:checks`); `npm run typecheck`.

**The integrator**: the whole battery once both land: `typecheck`, `build`, `npm test` (the `/bin/ps` and
symlinked-`TMPDIR` files outside the block, named), `conformance:pocket`, `conformance:pocket:hostile`,
`conformance:machines`, `conformance:phonecopy`; the probe's self-test; §4's hooks present in the built Settings bundle;
the eager set equal to the parent's; then the app run once under the lock (`P3782_PARENT_CHECKOUT=
/private/var/tmp/tortie-wt/wt-p3793-parent npm run -s probe:p3782`, outside the block) to reconcile the probe's selectors
with the built renderer, its time and load recorded into CLAUDE.md's row; then §As built.

## 10. The proof for the verifier (Tier 2, with an attack)

- **The gates once**, to catch a red one (§9's integrator list).
- **The one app run**: `P3782_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3793-parent npm run -s probe:p3782` under
  the lock, outside the block, every arm passing, EF at 760 and 1200 px, the old arms reading the same as 0.120.0.
- **The independent method, an attack on when the face draws and on the list the press reads**, by a harness of the
  verifier's own (not the builder's rows) over the SHIPPING `SharedProjectsView`, `pressShareProject` and
  `shareMenuItems`: the face against status not yet read, a status read that rejected, the door off, a share whose last
  Mac was removed leaving a note, a join alone, an invite alone, an Orchestrator join alone, joins not yet read, joins
  read empty AFTER a push, and every one of those with the parent's markup compared (the face removed) against the
  verifier's own render of the parent at `/private/var/tmp/tortie-wt/wt-p3793-parent`; hostile project lists (two to five
  local projects named alike, names of 0, 1 and 300 characters, names holding a newline or a right-to-left mark, a
  `machineId` of `'local'`, `''`, `'share:'`, `'SHARE:x'`, `'shares:x'`, undefined; the list answering after the page
  unmounted; `popupMenu` answering an id from an earlier list), each asked whether a remote or joined project can be
  offered or the wrong folder chosen. Optional: a scratch clone of HEAD with each of D1, D6, D7, D9 broken, every one red
  on a row or an arm.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `product`

`src/renderer/settings/SharedProjectsSection.tsx`; `src/renderer/sharing/shareable.ts` (new);
`src/renderer/sharing/sharing-copy.ts`; `src/renderer/sharing/sharing.css`; `src/renderer/app/Titlebar.tsx`;
`src/renderer/app/menu-actions.ts`; `src/renderer/settings/__tests__/p3793-empty-face.test.tsx` (new) and
`src/renderer/settings/__tests__/fixtures/p3793-parent.json` (new); `src/renderer/sharing/__tests__/p3793-shareable.test.ts`
(new); `src/renderer/settings/__tests__/p3782-unchanged.test.tsx` (U2's `nothing` row only);
`src/renderer/sharing/__tests__/p378-surfaces.test.tsx` (S4's door-off row only);
`src/renderer/sharing/__tests__/p3782-connection.test.tsx` (C6's title only). Any other existing test whose expectation
moves, edited only to the new truth and named. Nothing under `build/`, `src/main/`, `src/preload/`, `src/shared/`, `ios/`
or `docs/`.

### 11.2 Builder `probe`

`build/p3782/probe-p3782.mjs`; `build/p3782/fixtures/graders.json` and any recorded fixture beside it;
`build/verification-checks.mjs` (the `probe:p3782` paragraph alone: the rebased parent, the four arms, Make link pressed
once per build); `CLAUDE.md` (the `probe:p3782` row alone: its "when" gains the empty face and the press,
`src/renderer/sharing/shareable.ts`, `projectTabMenuItems` in `Titlebar.tsx` and the `share-project` case in
`menu-actions.ts`; its parent `dbafe912`; its arms EF, EM, ES and EP; its refusals with Make link pressed once per build;
its cost "not yet measured", which the integrator fills). Not `package.json`, not `build/assert-electron-teardown.mjs`.

### 11.3 The integrator reconciles

The hooks of §4 between the view and the probe (the probe's selectors against the built bundles); CLAUDE.md's
`probe:p3782` row against the arms as built, with the measured time and load; `CHANGELOG.md`: `## Unreleased` above
`## 0.120.0`, `### Changed`, §11.4's item; the eager set against the parent's; the full battery; §As built in this file,
from both builders' reports (builders do not edit this file). `docs/audits/contract-baseline.txt` is NOT regenerated
(D11); if `gate:contract` reads a diff, that is a defect to name, not a baseline to rewrite. No other file, unless a seam
both builders named needs one line, which the integrator names.

### 11.4 The CHANGELOG item (the phase commit writes it under `## Unreleased`, `### Changed`)

`- With nothing shared yet, Settings, Shared Projects now says what Sessions and Orchestrator each let another person's
Mac do, and Share a Project… starts a share from there for a project open on this Mac` (one line; the follow-up docs
commit appends its commit link with no full stop before it).

## 12. What is NOT in this phase

- Any change to the share sheet, the join sheet, the setup sheet, the door, its routes, hash, lines or record, a phone's
  bytes, or a frozen set.
- A share from Settings of a project that is not open, or of a project on another machine, or of a joined project.
- Any change to the page once something is shared or joined, or to the connection's face.
- A menu row in the app menus, a new `SettingsOpenSection` word, or a new channel.
- The re-join cure and C4, which still wait on him.
- The tortie.sh page and its screenshots, which change only with a release.
- The release (it follows on his word).

## §As built

Written by the integrator on 2026-12-06 from both builders' reports and its own runs, in
`/private/var/tmp/tortie-wt/wt-p3793` at `73ef6362`; the parent `/private/var/tmp/tortie-wt/wt-p3793-parent` (`dbafe912`),
untouched. Nothing was committed, staged or stashed.

### What was built

- **The face** (D1 to D5), `SharedProjectsView` in `src/renderer/settings/SharedProjectsSection.tsx`: drawn by a local
  `EmptyFace` exactly when `drawsEmptyFace(props)` (exported) holds, `status !== null`, no `sharedFolderGroups`, no join and
  `joinsRead !== false`, in the groups' place, after the connection when the door is off. His words, unreworded, each
  declared once in `src/renderer/sharing/sharing-copy.ts` (`SHARED_EMPTY_LEAD`, `BTN_SHARE_A_PROJECT`, `SHARED_EMPTY_FOOT`,
  `SHARE_OPEN_FIRST` after `CLAUDE_ONLY`; `FLAVOR_LINE` after `FLAVOR_LABEL`). 58 words at rest; 64 on the page with the
  door on and nothing shared (the parent's 6). One CSS rule, `.set-shared-line`, tokens only, in `sharing.css`.
- **The press** (D6 to D10), `pressShareProject(host, at, still?)` in the new pure `src/renderer/sharing/shareable.ts`
  beside `canShareProject` and `shareMenuItems`; the section reads `projects.list()` only inside the button's handler, one
  press at a time (a ref), `none` turns the button off with the hover on it and on its wrapper, the window's `focus`
  turns it back on reading nothing, `picked` sets `inviting` as Invite a Mac does.
- **The rule, declared once** (D7): `projectTabMenuItems` (`Titlebar.tsx`) and the File menu's `share-project` case
  (`menu-actions.ts`) call `canShareProject`; neither spells `isLocalTarget(targetOfProject(` any more.
- **The probe** (§8): `probe:p3782` rebased onto `dbafe912` (`SNAPSHOT`, `PARENT_ORDER` gone, RAIL, SH and DL holding
  HEAD equal to 0.120.0 at both builds), SP and its ceiling read outside `[data-shared-empty]`, four arms EF, EM, ES and
  EP, `projects:list` and `ui:popupMenu` recorded by window, `ui:popupMenu` answered by the run's script with no `Menu`
  built and `Menu.prototype.popup` counted (RUN reads 0), Make link pressed once per build (EP) and the link never read.
  `graders.json`: 13 honest readings, 240 broken ones; 13 graders, 87 clauses.

### Decisions beyond the spec, and corrections to it

1. **`pressShareProject` takes an optional third argument, `still`** (product): asked once the list answers, so a page
   that unmounted meanwhile asks for no menu (`dismissed`). The section passes its mounted ref. A list that is not an
   array reads `unread`; a `popupMenu` that throws reads `dismissed`; the project answered is always taken from the KEPT
   list.
2. **The spec's "`p378-surfaces` S4 stays green unedited" was wrong for one row** (product): "S4: the File rows' arms"
   read `menu-actions.ts` as text and expected the two old spellings, which E12 now forbids; it now expects
   `!canShareProject(project)` and is marked `MOVED BY PHASE 379.3`. Every other row the spec named moved as §6 says
   (U2 `nothing` with the face removed equals the unrewritten fixture; S4 door-off retitled and ordered; C6 title only).
3. **The live hooks seam, extracted** (integrator, CLAUDE.md "scan for duplicated 10+ line blocks and extract"): the new
   test repeated `p3782-connection.test.tsx`'s react hooks seam and live-run driver (about 110 lines, plus `useMemo` and
   `useReducer`). Both now import `src/renderer/settings/__tests__/live-react.ts` (`liveReact`, `liveRun`, `LiveRun`,
   `Live`), each file keeping only a three-line `vi.mock('react', …)` and a one-line `live`; the two files' headers say
   so. `p3331-steps.test.tsx` keeps its own, which records effects and injects state as these do not. This touches one
   test file outside the spec's list (`p3782-connection.test.tsx`, its seam only), named here. 144 tests of the three
   seam files pass after it.
4. **Not extracted, stated**: the 12-line `drawPage` JSX render of `SharedProjectsView` with no-op handlers, which the
   new test shares in shape with `p3782-unchanged`, `p378-surfaces` and `p3782-connection` (pre-existing in three files,
   each with its own defaults). The product code adds no duplicated block.
5. **The probe header's and CLAUDE.md row's time** filled by the integrator with the measured run (below); the probe
   builder had left "not yet measured". Comment and row text only.
6. **`D7`'s `!isSharedMachineId` clause stays green when removed** (product's ablation), as the spec says: a `share:`
   machine id already fails `isLocalTarget`, so the clause states the rule outright.

### The rows, each red under its own ablation (product, files restored by sha256 after each)

| Taken out | Red |
| --- | --- |
| D1's status, no-group, no-join, `joinsRead` clauses | E1, E4, E5, E3 |
| D2 face twice / not drawn / above the connection | E2 / E2, U2 `nothing`, S4 door-off / E7, S4 |
| D5 a word reworded or added | E8 |
| D3 mode row not `tall`, button not primary | E9 |
| D4 a literal colour | E9, `p379-surfaces` U8 |
| D9 hover at rest, wrapper hover gone, `none` leaving it on | E10 |
| D9 focus listener gone | E13 |
| D6 list read at mount, second-press guard gone | E13 |
| D6 the `still` check gone | E11 |
| D10 the pick opening nothing | E13 |
| D7 a remote project kept; D8 sublabel never/always/over all projects; unsupported, refused list, an id not handed, corner unrounded | E11 |
| D7 Titlebar spelling the rule again; `shareable.ts` importing a store | E12 |
| D7 the File menu not asking the rule | S4 File-arms row |
| D7 `!isSharedMachineId` | stays green (item 6 above) |

### The battery (integrator, in order; under the history block unless said)

| Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- |
| `npm run typecheck` | 0 | 1,517 production files, 8,882 imports, 0 boundary violations; 0 runtime cycles | 5 s, 30.0 |
| `npm run build` (`TMPDIR` in scratch) | 0 | `gate:contract` byte for byte (baseline NOT regenerated, D11); `conformance:harnessprobes` PASS; eager set 2 chunks, 1,784,311 raw / 460,287 gzip against the parent's 1,782,301 / 459,554 (the same two chunks, +2,010 raw net: `globals` +3,676 with the new words and `shareable.ts`, `index` -1,666), no probe marker and no lazy surface in it | 51 s, 26.0 falling to 14.2 |
| §4's hooks in the built bundles | — | `data-shared-empty`, `-line`, `-modes`, `-mode`, `data-shared-share`, `set-shared-invite`, `set-shared-line` in `settings-*.js`; the words in `globals-*.js`; the rule in `globals-*.css` | — |
| `npm test` | 1 | 1,322 files, 25,944 tests: 25,900 passed, 39 skipped, 5 failed, all the known environment failures (`process-table.native`, `ps.native` ×2, `p269-env-names` "kills a shell", `preview/protocol` symlink); `p379-secret-env.native` skipped inside the block | 103 s, 11.9 |
| the four, OUTSIDE the block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`) | 0 | 45 of 46, then `preview/protocol.test.ts` alone with a symlinked `TMPDIR` (`/var/tmp/…`): 36 of 36 | 1.9 s and 0.2 s, 10.9 |
| `p379-secret-env.native.test.ts`, OUTSIDE, under a lock slot | 0 on the second run | first run 11:55:56: 11 of 12 and one error, inside the system-wide file table overflow below; second run 12:01:18: **12 of 12** in 3.45 s, the system file count moving 6,446 → 6,505 → 6,447 while it ran | 3.5 s, 2.4 |
| `npm run conformance:pocket` | 0 | 231 rules, 33,305 checks, RA1 (38), RA2 (22), RA3 (21) ok, no rule edited | 26 s, 3.3 |
| `npm run conformance:machines` | 0 | PASS (132 and 134 among its conditions), no rule edited | 25 s, 3.2 |
| `npm run conformance:phonecopy` | 0 | phonecopy OK | 3 s, 2.9 |
| `node build/p3782/probe-p3782.mjs --grader-self-test` | 0 | 13 graders, 87 clauses, each red on a broken reading of its own | under 1 s, 2.9 |
| `npm run conformance:pocket:hostile` (the spec's §9 list) | 0 | 409 arms PASS | 31 s, 2.7 |

### The app run: `probe:p3782` beside 0.120.0 (outside the block, one lock slot)

`P3782_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3793-parent`, run by its npm script's two node commands with
`NPM_CONFIG_UPDATE_NOTIFIER=false`, HOME and ZDOTDIR in scratch: **exit 0, 13 arms passed, 0 failed, 0 unreadable, in
82.5 s at load averages of 2.0 rising to 2.3** (parent launch 38.9 s, HEAD's share launch 21.5 s, phone 7.3 s,
settings 4.8 s, failure 9.3 s). Preflight PASS. RAIL, PAGES, PH, SH, REC, SP, FA and DL read the same as 0.120.0. EF:
at 760 px door off the face sits at y 255 under the connection's bottom 239, 512 × 215, 58 words in order, both lines
`rgb(156, 161, 171)` equal to `--text-secondary`, nothing outside the section, the button on with no hover; at 1200 px
and with the door on likewise. EM: with no project, one `projects:list` (answer `[]`), 0 menus, the button off with
`Open a project on this Mac first.` on it and its wrapper, a look at the window turning it on with 0 more reads; with
`p1`, `dup/p1` and `p2`, 0 reads before the press and exactly 1 at it, one `ui:popupMenu` from the Settings window at
the button's corner (224, 277) with three rows in main's order, the two `p1` rows carrying their folders, `p2` none,
dismissed asking `sharing:proposeShare` nothing; a project on another machine and a joined one `notDriven`. ES: the
pick of `p2` draws `Share p2` with Sessions pressed over the Settings page; File → Share Project… on `p2` asks the same
folder; line and Details equal, refusal null, the two hashes present and different (each draft names its own invite),
0 `sharing:confirmShare`, one attempt. EP: with a link made once per build, the page every element, rectangle and word
the parent's, no face at either build. RUN: 5 launches, every preflight and agent hold true, 0 real Tailscale in 83
samples, 37 UDP samples with 0 leaks, 4 DNS questions, every manifest one shell row, 0 stand-ins, run processes or
Electrons left, the socket gone, the census "no change" ×5, 0 opens, 0 clipboard writes and **0 native menus opened**.

### His machine, stated

- **Two system-wide file table overflows (`ENFILE`) this session.** The first, 11:35:30 to 11:36:16, is the product
  builder's report: WindowServer restarted at 11:36:16, his session logged out (`who` 4 → 1) and back in near 11:51 (his
  Tortie, Dropbox, Finder and the rest have new pids from 11:51), his `.zsh_history` moved `742165 1796572800` →
  `742096 1796574976` at 11:36:16 with nothing of any builder running. The second, about 11:56:08 to 11:58:46, began as
  the integrator's first `p379-secret-env.native` run ended: every tool call failed `ENFILE` for about two and a half
  minutes, the lock slot's release failed and was released by hand at 11:58:50, the run's scratch folder
  (`/private/var/tmp/p379te-…`, no process naming it) was removed, WindowServer did not restart and the histories did
  not move. A bounded sampler of `kern.num_files` (1 s, 274 samples, ended by pid) then ran across every heavy step after
  it, the rerun of that test and the whole app run included: its highest reading was **6,784** of 368,640 (12:02:46,
  during the probe), the test itself adding about 60. So neither this phase's test nor its app run reaches the
  overflow; its cause was not found (nothing of ours held files when it began). Reported, not fixed.
- **Histories**: `742096 1796574976` and `23166 1790702242` at the integrator's first read (11:50) and at its last
  (12:04): unmoved across every run of the integrator.
- **Leftovers**: 0. The sampler ended; no lock slot held; every `chrome_crashpad_handler` and the bare `Tortie` are his
  own Tortie's (pids 719, 36057, 35775), Cursor's and Granola's; no `gmux-p3782` socket left.

### Stated, not fixed

D14 (a) to (g) stand as written. Beside them: the second `ENFILE` reading above; the `drawPage` render block (item 4);
`p3331-steps.test.tsx`'s own copy of the seam.

### The menus line, for the commit body

Menus: no app menu row moves and none is added; Settings, Shared Projects' Share a Project… opens its own native popup
of this Mac's open, unjoined projects by tab name through `ui:popupMenu`; File → Share Project… and a tab's Share
Project… keep their rows and now ask the same rule, `canShareProject`.
