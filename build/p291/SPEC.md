# Phase 291 — the keyboard: closing the filled editor or the shortcuts sheet gives the keyboard back — SPEC

Written by the spec step on 2026-12-22 in `/private/var/tmp/tortie-wt/wt-p291`, a detached worktree at origin/main
`5551e4e9` (0.126.0 published). **`git diff 5551e4e9` in the worktree must be exactly Phase 291's delta**, this file
included. THE PARENT is `/private/var/tmp/tortie-wt/wt-p291-parent` (`5551e4e9`, the same code as the base), built by the
main session (`scratch/p291/main/build-wt-p291-parent.log` ended `exit 0` before this step launched anything). Nobody
edits or installs anything in the parent. Phase 327 runs beside this phase in its own worktree; nothing here touches it.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 291" whole (written
2026-09-18; every line number in it is old and was re-read at `5551e4e9`). Then "## Phase 289" and "## Phase 286" for the
rule both defects break and the shape 289 shipped: **an element that is not drawn refuses the keyboard, so a close that
focuses in the same task as the store write that un-hides the work focuses nothing**; the keyboard is recorded at the
opening gesture and given back THERE, and to `focusTerminal()` only when nothing was recorded or the place has gone; the
wait is a one-shot `MutationObserver` on the fact waited for, never a timer with a number and never a frame. His standing
rulings bind: **no regression against today** (a scenario worse than the parent is a defect: fix it or drop the part, and
name which); a phone is answered as before (no phone byte moves; `gate:onlyadd` green); just enough words; no tmux
vocabulary on screen; native menus only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(keyboard): closing the filled editor or the shortcuts sheet gives the keyboard back` (the entry's) |
| First body line | `Phase 291: nothing that closes leaves the keyboard on nothing` (the entry's) |
| Semver | **Patch. One Fixed item under `## Unreleased`** (a new `## Unreleased` above `## 0.126.0`, with `### Fixed`), in his words, no link in the phase commit; the follow-up adds it (§11.4) |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `code` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2**, and the parent measurement is mandatory (the entry's). Two rendered surfaces, no new state, no channel, no process, a proof that fits one app run per build. Budget: the gates; ONE launch per build of `probe:p291` (the parent first, then HEAD); and the independent method(s) of §10: **(1) the parent measured**, this step's own harness (§0.1) and `probe:p291` at `5551e4e9` beside HEAD, every defect arm red at the parent by `body` and a string typed with real keys arriving in no session; **(2) an attack on the doors the builders did not drive** (§10.2), by the verifier's own harness |
| The cure | (a) ONE helper that waits for a named piece of the shell to leave the DOM and hands the keyboard back, which Phase 289's overview leave now asks too; (b) every close of the editor made while it fills the window gives the keyboard back once the editor has left the work row: to what held it when the editor was filled, else the terminal, the rule an unfilled close already keeps; (c) ⇧⌘U and View → Catch Me Up do nothing while a sheet or a palette is drawn over the work, so the page can no longer close behind the shortcuts sheet; (d) the shortcuts sheet's close, by every door, gives the keyboard back where it was when the sheet opened, else the terminal |
| Menus | **None changes, and none is added.** View → Editor, File → Close Editor Tab, View → Catch Me Up and Help's shortcuts row keep their labels, places and accelerators; two of them (View → Editor and Close Editor Tab while filled, Catch Me Up under a sheet) behave as §3 says. No surface is added, renamed or removed |
| Contract | **Does not move.** No invoke channel, event, `gmux.*` key, `GMUX_*` name, smoke mode or bundle refusal moves; the menu action ids the probe sends (`toggle-editor`, `close-editor-tab`, `show-overview`) already ride `ui:menuAction`. `gate:contract` byte for byte; a moved line is a finding, not a regeneration |
| `HELPER_USER_FLOOR` | **Raised 201 → 202** (`build/assert-electron-teardown.mjs:777`) in the same commit, by builder `probe`, because `build/p291/probe-p291.mjs` is a new script that reaches `build/electron-run.mjs`. This step's harness is scratch and never committed |
| CHANGELOG | One Fixed item (§11.4), written by builder `code` |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole and are not restated at length: no commit, stage or stash anywhere; his checkout and
`/Users/gdc/runstory` read only; no `npm install`/`npm ci`, no dependency moves; every command that starts no Electron and
needs no `/bin/ps` runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"`
for `npm run build`); the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`,
`TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`, never under `sandbox-exec`. Every Electron
through `build/electron-run.mjs` inside `build/harness-socket.mjs`, scratch profile, HOME and socket (named as its
`tmuxSocket`), under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p291-<role>`, released in a trap or
`finally`; **the lock folder `/private/tmp/tortie-ops` had been removed by macOS; this step made it again with
`mkdir -p`**, and a later role that finds it gone does the same). `uptime` before each heavy command (wait above 150);
`df -h /System/Volumes/Data` before a build or a probe (stop under 8 GB). `stat -f '%z %m' ~/.zsh_history
~/.bash_history` before and after every run. No real agent and no token: every session is a shell, every probed row
hidden with `build/hidden-agents.mjs` and `agents:list` read back. **No window takes his keyboard**: the probe never uses
`GMUX_SHOT` (whose harness calls `win.focus()` and `setAlwaysOnTop`, `src/main/harness/shot.ts:299-313`); a main-side
preload turns `show()` into `showInactive()` and makes `focus()`, `moveTop()` and `app.focus()` do nothing, the page's
focus is answered by CDP `Emulation.setFocusEmulationEnabled`, and every key and click is CDP Input. No native menu
opens: `Menu.prototype.popup` is replaced by a counter. `-L gmux` is named only by `build/electron-run.mjs`'s census;
keep a `tmux` on the probe's own PATH for it (a scratch `bin/` holding one link to the checkout's vendored tmux). The
repository is public: "he", no names, no host name.

## 0.1 What the parent does, run rather than read (each reading binds)

**The harness.** `/private/var/tmp/tortie-wt/scratch/p291/spec/harness/p291-spec-parent.mjs` (sha256 `997273997f62a7f8…`)
with its main preload `main-preload.cjs` (`5cf2b3805edd51ef…`), launched as
`node build/harness-socket.mjs gmux-p291-spec "node <harness>"` from the worktree with `P291_CHECKOUT=<built checkout>`,
`P291_TAG` and optionally `P291_ARMS` (label prefixes), under a clean `env -i` (scratch HOME and ZDOTDIR,
`HISTFILE=/dev/null`, `SHELL=/bin/sh`, PATH the scratch `bin/`, node 22.23.1 and the system folders). One Electron
(`program: 'app'`, `--remote-debugging-port=0 --inspect=0 --use-mock-keychain` and probe:p292's three switches against
occlusion), `GMUX_PROBES=1` for `window.__p293`'s `addProject` and `createSession` (agent `shell`), a scratch git
repository holding one committed file `p291notes.txt`, ONE shell session `p291-a`, the window set to 1500 × 950 from
main. Each arm starts from a neutral state (no layer, no fill, the keyboard in the terminal, every pane's line cleared
with `C-u`), does its gesture with real CDP keys and clicks, reads `document.activeElement` 500 ms after the closing
key, then types a distinctive lowercase string with real keys and reads every pane on the scratch socket with
`capture-pane -p` (the checkout's vendored tmux). A string that landed in the open file is saved away with ⌘S so the
next arm's ⌘W meets a clean tab. Readings: `scratch/p291/spec/out/parent.json` (the full table, `0153f6acdd96904d…`),
`parent2.json` to `parent5.json` (arms run alone, because one arm's state leaked into the next; see the third note below).

**The readings at `5551e4e9`** ("typed into" is the tmux session whose pane showed the string; `[]` is none):

| Arm | The door | activeElement 500 ms after | typed into | Reading |
| --- | --- | --- | --- | --- |
| A2t | ⇧⌘B with the keyboard in the terminal (the editor fills and the keyboard drops to `body`), then ⌘E | `body` | `[]` | **DEFECT A2** |
| A2b | ⇧⌘B from the file, a click on the tab (`div.ed-tab.active` holds it), ⌘E | `body` | `[]` | **DEFECT A2** |
| A2w | ⇧⌘B from the file, ⌘W on the last tab | `body` | `[]` | **DEFECT A2, a third door, the same helper** |
| A2m | ⇧⌘B from the file, View → Editor (sent from main as the native row sends it) | `body` | `[]` | **DEFECT A2, a fourth door** (`menu-actions.ts:371`) |
| A2c | ⇧⌘B from the file, File → Close Editor Tab on the last tab (sent from main) | `body` | `[]` | **DEFECT A2, a fifth door** (`menu-actions.ts:363`) |
| A4 | ⇧⌘U, ⌘/ (the sheet's search holds the keyboard), ⇧⌘U (the page closes BEHIND the sheet; the keyboard stays in the sheet), Escape | `body` | `[]` | **DEFECT A4** |
| A4m | the same with View → Catch Me Up (sent from main) for the second ⇧⌘U | `body` | `[]` | **DEFECT A4, the row** |
| C5 | ⌘/ then Escape, no page | `body` | `[]` | **the sheet's close itself** (the second half of A4) |
| C5c | ⌘/ twice | `body` | `[]` | the same |
| C5s | ⌘/ then a click on the scrim | `body` | `[]` | the same |
| C6 | ⇧⌘U, ⌘/, Escape (the page still open) | `body` | (not typed) | the same, over the page |
| C6′ | … then Escape (the page leaves) | terminal | `p291-a` | green (Phase 289's leave) |
| C1t | ⌘E with the keyboard in the terminal, the editor open beside it, no fill | terminal | `p291-a` | green |
| C1m | View → Editor with the keyboard in the file, no fill | terminal | `p291-a` | green |
| C2 | Escape from the file, no fill | terminal | `p291-a` | green |
| C2w | ⌘W on the last tab, no fill | terminal | `p291-a` | green |
| C3 | ⇧⌘B, Escape (fill off, keyboard stays in the file), Escape | terminal | `p291-a` | green |
| C4 | ⇧⌘B twice | the file (`div.native-edit-context`) | the file | green: the editor stays and keeps it |
| C7 | ⇧⌘U then Escape | terminal | `p291-a` | green (Phase 289) |
| C8 | Manage Sessions… (its menu action in the page), then Escape | terminal | `p291-a` | green (the manager's frame-later give-back) |
| C11 | Settings opened (`window.gmux.openSettings()`), its window closed from main | terminal | `p291-a` | green, and it says little: the Settings window was shown inactive, so the main window's focus never left; macOS's own refocus is not modelled |
| C12 | ⇧⌘↩ twice from the terminal | terminal | `p291-a` | green |
| A2 | ⇧⌘B from the file, then ⌘E with the keyboard still in the file | the file | the file | **not a door**: ⌘E inside Monaco is Monaco's own Use Selection for Find (its find widget draws), the panel's handler returns on `defaultPrevented` (`EditorPanel.tsx:656`), and nothing closes, filled or not (C1, the same) |
| C9 | ⌘P then Escape | `body` | `[]` | **another door shares the defect, not this helper** (§15 Q1) |
| C10 | ⌘⇧O then Escape | `body` | `[]` | the same (§15 Q1) |
| C2x | a click on the last tab's ×, no fill | `body` | `[]` | the same: the × never gives the keyboard back, filled (A2x) or not (§15 Q1) |

Three notes the readings carry:

1. **The 289 entry's A2 reading ("⇧⌘B then ⌘E: `body`") is true only when the keyboard is not in Monaco.** Pressed in
   the file's text, ⌘E is Monaco's and closes nothing (A2). The doors a person meets are A2t, A2b, A2w, A2m and A2c,
   every one red, every one the same mechanism: `focusTerminal()` asked in the same task as the store write while the
   filled panel still hides `.center` (`editor.css:77-80`, `.work-row:has(> .ed-panel.ed-fill) > .center`).
2. **The sheet's close leaves `body` by EVERY door, page or no page** (C5, C5c, C5s, C6). `ShortcutsOverlay.tsx` has no
   give-back at all; A4 is that close met after the page went behind it. So D4 fixes the sheet's close itself, and D3
   stops the page going.
3. **Closing the LAST tab while filled leaves the fill behind.** After A2c, A2x and A2w the next file opened filled (the
   `before` readings of the arm after each). `EditorPanelLazy` (`editor/lazy.tsx:72-80`) returns null once no tab is left,
   so the panel unmounts before its own effect (`EditorPanel.tsx:571-579`) can call `exitEditorFill()`. It is not a
   keyboard defect and is not this phase's (§12, §15 Q3); the probe opens a file and unfills before each arm because of it.

**Runs** (harness exit codes are `harness-socket.mjs`'s; every launch ended by the helper, which printed `ended 1
process the teardown found still running`, being the app the arm left up; the census printed no change):

| Run | Arms | Exit | Time | Load (1-min) |
| --- | --- | --- | --- | --- |
| 22:43 | — | 1 | — | 28.1 | a syntax error in the harness, nothing launched |
| 22:43 | — | 0 | 2.7 s | 27.6 | the census could not run `tmux` (ENOENT) and the app exited: the preload could not `require('electron')` |
| 22:44 | — | 0 | 0.6 s | 33.2 | the same preload error, read from the app's output; fixed by patching on the app's own first `require('electron')` (`build/p359`'s witness shape) |
| 22:44 | the first 18 | 0 | 65.7 s | 30.4 → 28.5 | superseded: A2w and A4 met a dirty-buffer confirmation from A2's typing |
| 22:47 | all 26 | 0 | 95.7 s | 11.4 → 7.6 | `parent.json` |
| 22:52 | A2t, A2b, A2x, C1t, C2x, C2w | 0 | 30.6 s | 7.0 → 8.5 | `parent2.json` |
| 22:54 | A2c, C1t, C2x, C1m | 0 | 22.2 s | 8.1 → 7.5 | `parent3.json` (C1t met A2c's leftover fill, note 3) |
| 22:57 | C1t alone | 0 | 8.9 s | 9.3 → 9.2 | `parent4.json` |
| 23:01 | C12, A2f | 0 | 12.7 s | 7.9 → 8.3 | `parent5.json` (A2f, ⇧⌘↩ from the file then ⌘W, drew a confirmation and is not read; §12) |

Main's record over the runs: `show` 1 or 2 times (each as `showInactive`), `focus` 0, `app.focus` 0, native popups 0.
His history before the first command and after the last: `743797 1797996398` and `23166 1790702242`, unmoved. Left
running at the end: none of this step's processes, no scratch tmux server, no socket; the Electron count by CLAUDE.md's
command shows his own apps only (his bare `Tortie` among them, untouched), and the lock slot was released.

## 1. The answer first

Every close of the editor made while it fills the window waits for the editor to leave the work row and then gives the
keyboard back to what held it when the editor was filled, or to the terminal when that place has gone, which is where
the same close puts it when the editor does not fill. ⇧⌘U and View → Catch Me Up do nothing while a sheet or a palette is
drawn over the work, so the page cannot close behind the shortcuts sheet. The shortcuts sheet, closed by any door, gives
the keyboard back where it was when it opened, or to the terminal. One helper does the waiting for both and for Phase
289's leave. Nothing on screen changes; no word, no menu, no channel.

## 2. What the spec step ran

§0.1 is the run. Nothing else was started. No product file was edited; `git diff 5551e4e9` held nothing but this file
when the step ended.

## 3. The decisions

**D1. ONE helper waits, and Phase 289's wait becomes one of its callers.** (The brief's item 1; the entry's mechanism
item 1, "the honest shape is one helper that waits for a named class to leave the shell, used by both"; 289's
`afterOverviewLeavesTheDom`, `overview/overview-flight.ts:149-167`, is the only keyboard wait in the renderer: the other
three `new MutationObserver`s are `Toasts.tsx`, `search/shot-probe.ts` and `editor/shot-hook.ts`, none a keyboard
return.) A new leaf `src/renderer/app/keyboard-return.ts`, importing NOTHING, exports exactly:

- `whenGone(stillThere: () => boolean, watch: ReadonlyArray<readonly [Node, MutationObserverInit]>, then: () => void): (() => void) | null`
  — null when `stillThere()` is already false or `MutationObserver` is absent (the caller acts in its own task, as it
  always did); otherwise ONE observer over every pair, which on any delivery returns while `stillThere()`, and otherwise
  disconnects itself once and calls `then()`; the answer is the cancel. No timer, no frame, no clock.
- `giveKeyboardBack(origin: HTMLElement | null, fallback: () => void): void` — `open-overview.ts`'s own
  `giveKeyboardBack` (`:266-272`) moved verbatim with its fallback made a parameter: the origin when it is in the document
  and takes the keyboard (read off `document.activeElement`, `preventScroll`), else `fallback()`.
- `keyboardIsUnclaimed(inside?: string): boolean` — `document.activeElement` is null or `body`, or (when `inside` is
  given) inside that selector: the place a close left it, never a place the person chose.

`afterOverviewLeavesTheDom` keeps its name, signature, comment and early returns and its body becomes
`whenGone(() => shell.classList.contains(OPEN_CLASS), [[shell, { attributes: true, attributeFilter: ['class'] }]], then)`;
`open-overview.ts` imports `giveKeyboardBack` and passes `focusTerminal`. Nothing in the overview's behaviour moves.
`p289-leave-keyboard.test.ts`'s row "never on a timer, and never on a frame" reads `new MutationObserver` in
`afterOverviewLeavesTheDom`'s body; it MOVES ON PURPOSE to read it in `whenGone`'s, with the same three refusals, and gains
the clause that `overview-flight.ts` names no `new MutationObserver` (named in the commit body). The session manager's
frame-later give-back (`session-manager/open.ts:188-196`) is untouched (§12).
*Its test:* §6 rows R1 to R6; red at the parent, where the module does not exist.

**D2. The filled editor's close gives the keyboard back once the editor has left the work row.** (The brief's item 2;
the entry's mechanism items 1 and 3; §0.1 A2t, A2b, A2w, A2m, A2c.) In `src/renderer/editor/fill.ts`, the leaf both
controllers already import (it reaches only the two stores and the geometry, and keeps doing so):

- `toggleEditorFill()`'s ENTERING branch, after its three refusals and immediately before `app.enterEditorFill()`, drops
  any wait still armed (the surface opened again first) and records `fillOrigin`: `document.activeElement` unless it is
  null or `body`, guarded by `typeof document !== 'undefined'` because `p165-fill.test.ts` runs without one. Its leaving
  branch is unchanged and records nothing. Every way into fill (the panel's button, ⇧⌘B, ⇧⌘↩ from a file through
  `fill-chord.ts`, View → Fill Editor) already arrives here.
- A new export `afterTheEditorFill(then: () => void): void`. When no `.ed-panel.ed-fill` is in the document it calls
  `then()` in the same task and clears the record: the unfilled path is byte for byte today's (C1t, C1m, C2, C2w, C3).
  Otherwise it arms `whenGone(() => <a .ed-panel.ed-fill is in the document>, [[workRow, { childList: true }],
  [panel, { attributes: true, attributeFilter: ['class'] }]], …)` (the panel is a direct child of `.work-row`,
  `App.tsx:367-370` and `editor.css:77-78`), keeping the cancel; on the answer it spends the record, and, only when
  `keyboardIsUnclaimed()` (the person did not put the keyboard somewhere in between), calls
  `giveKeyboardBack(origin outside the editor panel, then)`: the place that held the keyboard when the editor was
  filled, when it is still in the document and takes it, else `then()`. An origin inside the panel (the file's text, the
  fill button) has left the document with the panel, so the answer is `then()`, the terminal, which is exactly what the
  same close gives when the editor does not fill (C1m). A2t's origin is the terminal's own textarea, which takes it back.
- `EditorPanel.tsx`'s local `focusTerminal()` (`:188-195`) wraps its body in `afterTheEditorFill(() => { … })`, its one
  `focusSessionTerminal()` call and the terminal-stack fallback after it kept as they are (both pinned by
  `p289-focus-terminal.test.ts:451-467`). That reaches ⌘E (`:655-661`), ⌘W on the last tab (`:663-670`), unfilled Escape
  (`:626-627`) and the overlay scrim (`:565-568`).
- `menu-actions.ts`'s `toggle-editor` (`:371-376`) and `close-editor-tab` (`:363-368`) arms call
  `afterTheEditorFill(focusTerminal)` where they call `focusTerminal()` today.

No change to what ⇧⌘B, ⌘E or either row does to the editor; only where the keyboard lands after it. *Its test:* §6 rows
R7 to R14, red at the parent by the keyboard on `body` after `runMenuAction('toggle-editor')` and `('close-editor-tab')`
with the fill drawn.

**D3. ⇧⌘U and View → Catch Me Up do nothing while a sheet or a palette is drawn over the work.** (The brief's item 3,
"as `focusChordSwallowed` swallows ⇧⌘↩"; §0.1 A4, A4m.) The layers are every one `modalLayerOpen()` names except the page
itself, plus the two palettes, which is exactly `s.sessionSheet !== null || s.createOpen || otherLayerOpen()`
(`session-manager/open.ts:122-133`, `otherLayerOpen` being the confirm, New Project, the remote sheet, the shortcuts
sheet, ⌘J and both palettes). In `keyboard.ts` the ⇧⌘U branch's first test (`:444-456`, `if (s.sessionSheet !== null)` at `:451`)
becomes that expression, still asked BEFORE `overviewChordYields()` and still `preventDefault()`, so neither the page nor
a recorded per-agent ⇧⌘U acts behind a layer, as the session manager already rules (Phase 293's rule: a door whose result
today is hidden BEHIND a layer is refused under it, `session-manager/open.ts:208-217`). In `menu-actions.ts` the
`show-overview` arm's `if (sheetOpen) return;` (`:557`) becomes the same expression. The comment over each says so in a
line. Both controllers already import `otherLayerOpen` or can (they never import each other; `shell-actions.ts`'s four
exports are pinned by `p127-keyboard.test.ts:184-196`, so no fifth is added there). It answers in silence, as ⇧⌘↩ does.
*Its test:* §6 rows R15 to R18, red at the parent where `toggleOverview` is called under the sheet.

**D4. The shortcuts sheet's close gives the keyboard back where it was when it opened, else the terminal.** (The
brief's item 3; §0.1 C5, C5c, C5s, C6.) A new leaf `src/renderer/app/shortcuts-keyboard.ts` holds the sheet's record,
beside `shortcuts-escape.ts` (the leaf the ladder asks): `rememberKeyboardForTheSheet(): void` records
`document.activeElement` unless null, `body` or inside `.modal-shortcuts`; `giveKeyboardBackFromTheSheet(): void` spends
the record and, only when `keyboardIsUnclaimed('.modal-shortcuts')`, calls `giveKeyboardBack(origin, focusTerminal)`. In
`ShortcutsOverlay.tsx` ONE `useLayoutEffect` keyed on `[open]` calls the first when `open` turns true (the sheet's own
input takes the keyboard a frame later, `:120-128`, so the read sees the place) and the second in its cleanup, so every
door that closes the sheet (Escape on the ladder, the sheet's own Escape, ⌘/ again, Help's row, the scrim) and every door
that opens it (⌘/, the row, the session manager's hand-over, the shot hook) is covered by the one store field they all
write. The scrim's `onMouseDown` (`:173-174`) calls `e.preventDefault()` before it closes, so the mouse-down's own focus
step does not take the keyboard back off the place the cleanup gave it to. The sheet hides nothing, so no wait is needed.
*Its test:* §6 rows R19 to R24, red at the parent where the leaf does not exist; the probe's S arms live.

**D5. Over Catch Me Up, the sheet hands the keyboard back to the page, and the page hands it on.** (Follows from D3 and
D4; 289's record is untouched.) With D3 the page cannot leave behind the sheet; D4 gives the keyboard back to
`.overview-layer`, which held it when ⌘/ was pressed; the page's own Escape then leaves by Phase 289's record (the
terminal, C6′). After A4 at HEAD: ⇧⌘U does nothing, Escape puts the keyboard on the page, Escape again puts it in the
session.

**D6. Nothing on screen moves.** No word is added or changed (§5), no class, token, rectangle or menu row; `focusTerminal()`
and its rule are unchanged (the entry: no change to `focusTerminal()`); no channel (`gate:contract` byte for byte); the
phone is untouched (`gate:onlyadd` green, no file under `src/main/pocket/**` or `ios/**` changes).

**D7. The proof is a probe of this phase's own, `probe:p291`, and Phase 289's attack probe is not adopted.** (The brief's
item 5: "Phase 289's attack probe that measured both is gone with the scratch: this phase writes its own".) §8.

**D8. probe:p137, probe:sessionfocus and probe:p284 are not run.** (The entry's gates list names the last two; CLAUDE.md
has no row for any of the three.) Read at `5551e4e9`: each names `-L gmux` itself (`probe-p137-overview.mjs:639`,
`probe-session-focus.mjs:163`, `p284/probe-p284.mjs` beside `:963`) and drives the window through `GMUX_SHOT`, whose
harness raises and pins it (`src/main/harness/shot.ts:299-313`, `:501-504`). Today's rules forbid both. Their keyboard
claims this phase could move are carried by `probe:p291`'s controls instead (C7 for 289's leave, C12 for ⇧⌘↩, C8 for the
session manager). §15 Q2.

**D9. Three doors that also drop the keyboard to `body` at the parent are named for him and not widened into the
phase**, because none is this phase's helper's one line: ⌘P's Escape (`quickopen/store.ts:435-445`, no give-back), ⌘⇧O's
Escape (`search/symbols-store.ts:246-250`, the same), and a tab's × on the last tab, filled or not (`EditorTabs.tsx:163`,
the close calls nothing). §15 Q1.

### 3.1 No regression against today, scenario by scenario (the parent is `5551e4e9`)

| Scenario | Parent | HEAD | Worse? |
| --- | --- | --- | --- |
| ⇧⌘B from the terminal, ⌘E | `body`, keys lost | back in that terminal, keys reach that session | no |
| ⇧⌘B from the file, then ⌘E from the tab, ⌘W on the last tab, View → Editor, Close Editor Tab | `body`, keys lost | the terminal (the outlined pane), as the same close unfilled | no: the place it was (the file) has gone, and 289's rule sends the keyboard to the session, as C1m does unfilled today |
| ⌘E, ⌘W, Escape, View → Editor with no fill | terminal | terminal, same task, same code path | no (`afterTheEditorFill` calls `then()` at once) |
| ⇧⌘B twice, or Escape out of fill | the file | the file (nothing records or waits on that path) | no |
| ⇧⌘U or View → Catch Me Up under ⌘/, ⌘J, ⌘P, ⌘⇧O, a confirm, New Project, the remote sheet, New Session | opens or closes the page BEHIND the layer, invisibly | nothing | no: the result was hidden behind the layer, Phase 293's rule; §15 Q4 asks about ⌘J |
| a recorded per-agent ⇧⌘U under one of those layers | starts its agent behind the layer | nothing, as under the session manager today | no: the same rule; §15 Q4 |
| ⇧⌘U with no layer, or over the page alone | toggles the page | toggles the page | no |
| the ⌘/ sheet closed by Escape, ⌘/, the row, the scrim | `body` | where it was (the terminal, the file, the page) | no |
| ⌘/ opened with the keyboard on `body` (after a palette's Escape), then closed | `body` | the terminal (289's "nothing recorded" rule) | no: the brief's "else the terminal", the rule every give-back already keeps |
| Catch Me Up's own leave, the session manager, ⇧⌘↩, Settings | as §0.1 | unchanged (the overview's only moved line is a delegation) | no |

## 4. The design, file by file (builder `code`)

- `src/renderer/app/keyboard-return.ts` (new): D1's three exports, no import, a header saying why the class going is
  the fact and not a clock (289's account, shortened, pointing at `overview-flight.ts`).
- `src/renderer/overview/overview-flight.ts`: `afterOverviewLeavesTheDom`'s body delegates (D1). Its doc comment keeps
  its account and gains one line naming the helper.
- `src/renderer/overview/open-overview.ts`: its local `giveKeyboardBack` is removed and the import used with
  `focusTerminal` as the fallback; `keyboardIsUnclaimed` stays local (it reads `.overview-layer`) or calls the helper's
  with that selector — the builder's choice, said in the return.
- `src/renderer/editor/fill.ts`: D2's record, cancel and `afterTheEditorFill`; its header gains the paragraph.
- `src/renderer/editor/EditorPanel.tsx`: the local `focusTerminal()` wraps its body; its "STATED AND NOT FIXED HERE"
  paragraph (`:183-187`) is replaced by one saying where the wait lives.
- `src/renderer/app/menu-actions.ts`: the two editor arms (D2) and `show-overview` (D3).
- `src/renderer/app/keyboard.ts`: the ⇧⌘U branch's first test (D3), and `otherLayerOpen` added to its existing import
  from `../session-manager/open`.
- `src/renderer/app/shortcuts-keyboard.ts` (new) and `src/renderer/app/ShortcutsOverlay.tsx`: D4.
- `CHANGELOG.md`: §11.4.

## 5. The words

None. No string a person reads is added, changed or removed.

## 6. The rows (builder `code`), every title beginning with its id

In the shape of `p289-leave-keyboard.test.ts` (node environment, hand-built DOM doubles that model the two browser
rules: a `focus()` on an element under a hidden box is refused, and a focused element leaving the document drops the
keyboard to `body`; `reactCommits()` rewrites the DOM and delivers the mutation). Three new files, each shown RED at the
parent by running it from a `cp -Rc` copy of the parent under the builder's scratch (`.git` removed, never the parent
itself), the failing row names printed in the return:

`src/renderer/app/__tests__/p291-keyboard-return.test.ts`:
- R1 `whenGone` answers null, and arms nothing, when the thing is already gone.
- R2 it calls `then` once, after the delivery that leaves it gone, and disconnects (one shot).
- R3 it keeps waiting through a delivery that leaves it there (the 289 row "a class write that leaves overview-open on").
- R4 the cancel disconnects and `then` never runs.
- R5 `giveKeyboardBack` gives it to the origin when the origin takes it, else calls the fallback once (an origin that
  left the document; one that refuses because it is not drawn; null).
- R6 read as text: the module imports nothing and names no `setTimeout`, `setInterval`, `requestAnimationFrame` or a frame
  helper; `overview-flight.ts`, `fill.ts`, `shortcuts-keyboard.ts` and `ShortcutsOverlay.tsx` name no `new MutationObserver`.

`src/renderer/editor/__tests__/p291-fill-keyboard.test.ts` (drives `runMenuAction` over mocked stores, as
`p127-menu-actions.test.ts` mocks them, and `fill.ts` directly):
- R7 THE ROW RED AT THE PARENT: View → Editor with the fill drawn: the terminal is NOT asked in the menu's task (it would
  be refused) and holds the keyboard once the commit removes the filled panel.
- R8 the same for Close Editor Tab on the last tab.
- R9 the place recorded at the fill (a terminal textarea) gets the keyboard back, the very element, and the fallback is
  not asked.
- R10 a recorded place inside the editor panel (gone with it) sends the keyboard to the fallback.
- R11 a keyboard the person put elsewhere between the close and the commit is left alone.
- R12 filling again before the commit cancels the wait; nothing is focused when the old close's commit lands.
- R13 with no fill drawn, `then` runs in the same task and nothing waits (today's path).
- R14 read as text: `EditorPanel.tsx`'s local `focusTerminal()` runs its body through `afterTheEditorFill(` and still
  holds one `focusSessionTerminal()` before the terminal-stack fallback; `menu-actions.ts`'s two editor arms name
  `afterTheEditorFill(focusTerminal)`; `toggleEditorFill` records before `enterEditorFill()` and never on its leaving
  branch.

`src/renderer/app/__tests__/p291-sheet-keyboard.test.ts` (the keyboard ladder and `runMenuAction` over the harness shape
of `p293-doors.test.ts`, which already mocks `toggleOverview` and `otherLayerOpen`):
- R15 THE ROW RED AT THE PARENT: ⇧⌘U with the page open and the shortcuts sheet open: prevented, `toggleOverview` not called.
- R16 View → Catch Me Up in the same state: `toggleOverview` not called.
- R17 the same two under each other layer `otherLayerOpen` names, under New Session, and under ⌘P and ⌘⇧O; and with no
  layer, ⇧⌘U and the row still toggle the page (the p293 row "it must be able to close it" kept green).
- R18 a recorded per-agent ⇧⌘U under the shortcuts sheet: prevented, and the yield is not reached.
- R19 the sheet's record skips `body` and anything inside `.modal-shortcuts`.
- R20 its close gives the keyboard to the recorded place (a terminal textarea, an editor element, `.overview-layer`).
- R21 its close with nothing recorded, or a place that left the document, asks `focusTerminal()` once.
- R22 its close leaves a keyboard outside the sheet and off `body` where it is.
- R23 the record is spent once paid: a second close with no open between gives nothing.
- R24 read as text: `ShortcutsOverlay.tsx` has ONE `useLayoutEffect` naming both leaf calls, and the scrim's
  `onMouseDown` calls `e.preventDefault()` before `setOpen(false)`.
- (The fix round) R25 THE ROW RED AT THE PARENT AND AT THE VERIFIED BUILD: after the sheet's close gave the keyboard
  back, twelve repeat keydowns of Escape are prevented and stopped by the ladder, and a fresh press goes through; R25b a
  close that left the keyboard where the person put it holds nothing; R25c with no sheet closed a held key repeats as
  it always did; R26 read as text, the ladder's first statement asks `heldKeyRepeat(e)` and the sheet's leaf calls
  `holdKeyRepeats()` after its unclaimed test and before `giveKeyboardBack(`. In `p291-keyboard-return.test.ts`, R5c to
  R5e drive the hold itself.

Existing rows that move on purpose, each named in the commit body: `p289-leave-keyboard.test.ts`'s "never on a timer,
and never on a frame" (D1). Any OTHER existing row that turns red is reported with its reason, not edited, and the
integrator rules. Run the new files and every new test under `TZ=UTC` too (his note: CI runs UTC).

## 7. Gates that read this phase's files

None of CLAUDE.md's path-triggered gates names a file this phase changes (`src/renderer/app/{keyboard,menu-actions,
ShortcutsOverlay}.ts(x)`, `src/renderer/editor/{fill.ts,EditorPanel.tsx}`, `src/renderer/overview/{overview-flight,
open-overview}.ts`, `build/p291/**`). The build's own gates run inside `npm run build` (`gate:electron` with the raised
floor, `gate:background`, `gate:checks` for the new test files and the new check script, `gate:contract`,
`gate:onlyadd`). `conformance:overview` reads `src/main/overview/**` and is not triggered.

## 8. The probe (builder `probe`): `probe:p291`, `build/p291/probe-p291.mjs`

`package.json`: `"probe:p291": "node build/harness-socket.mjs --fresh gmux-p291 'node build/p291/probe-p291.mjs'"`. It is
§0.1's harness made a committed probe, its shape kept: one launch per build through `withElectron` (`program: 'app'`, the
checkout as `cwd`, `tmuxSocket` the harness socket), the parent FIRST from `P291_PARENT_CHECKOUT` (a built `5551e4e9`,
refused with exit 2 when unbuilt, older than its sources, or naming HEAD), then HEAD, never at once. The main preload is
written by the probe into its run folder at run time (the §0 rules: `show` → `showInactive`, `focus`/`moveTop`/
`app.focus` → nothing, `Menu.prototype.popup` counted, a `globalThis.__p291` with `size`, `menuAction(id)` sending
`ui:menuAction` to the main window, `closeOthers`, `read`), patched on the app's own first `require('electron')`.
`hiddenAgentsPrecheck`, `writeHiddenAgents` of every probed row and `agents:list` read back (`standInsOnlyVerdict` with no
stand-ins), exit 2 otherwise. A refusal (no scratch socket, an unbuilt checkout, a hidden row resolved) is exit 2; a
failed grade exit 1; all green exit 0. `--grader-self-test` grades recorded fixtures (`build/p291/fixtures/`) and starts
nothing; run it with `node`, never through `npm run`.

**Every arm is graded on BOTH readings**: `document.activeElement` 500 ms after the closing key (by region: inside
`.gmux-terminal-mount`, inside `.ed-panel`, inside `.overview-layer`, inside `.modal-shortcuts`, or `body`) AND a string
typed with real keys found by the probe's own `capture-pane -p` (the vendored tmux on the harness socket) in the session
expected and no other. A capture-phase `focusin` recorder armed before the key prints the first `focusin` into the final
place as an offset from the key event's own `timeStamp`, held to 100 ms at HEAD (289's bound, half the chrome's fade),
printed at the parent. A window with fewer than 10 samples in the 500 ms is a finding of its own, never a verdict.

| Arm | Gesture (§0.1) | Parent must read (else the arm is UNREADABLE) | HEAD must read |
| --- | --- | --- | --- |
| F1 | A2t | `body`, typed nowhere | the very textarea that held it before ⇧⌘B, typed into `p291-a` |
| F2 | A2b | `body`, nowhere | terminal, `p291-a` |
| F3 | A2w | `body`, nowhere | terminal, `p291-a` |
| F4 | A2m (View → Editor through `menuAction`) | `body`, nowhere | terminal, `p291-a` |
| F5 | A2c (Close Editor Tab through `menuAction`) | `body`, nowhere | terminal, `p291-a` |
| S1 | A4 | after the second ⇧⌘U the page gone and the sheet up; after Escape `body`, nowhere | after the second ⇧⌘U the page AND the sheet still up, the keyboard in the sheet; after Escape the keyboard in `.overview-layer` (not typed, because letters on the page may be its keys); after a second Escape terminal, `p291-a` |
| S2 | A4m (the row through `menuAction`) | as S1 | as S1 |
| S3 | C5 | `body`, nowhere | terminal, `p291-a` |
| S4 | C5c | `body`, nowhere | terminal, `p291-a` |
| S5 | C5s (a real click on the scrim's corner) | `body`, nowhere | terminal, `p291-a` |
| S6 | C6 then C6′ | `body` over the page, then terminal | `.overview-layer` over the page, then terminal, `p291-a` |
| S7 | H1 (the fix round): `cat -v` in the session, ⌘/, Escape HELD (one press, 12 `autoRepeat` presses 40 ms apart, the release) | `body`, nowhere, 0 `^[` in the pane | terminal, `p291-a`, still 0 `^[` |
| S8 | H2 (the fix round): ⇧⌘B from the file, ⌘/, Escape held | `body`, nowhere | the file, the editor still filling, typed into the file |
| K1…K9 | C1t, C1m, C2, C2w, C3, C4, C7, C8, C12 | the §0.1 reading | the same reading (no worse); C4 in the file |
| N1…N4 | A2 (⌘E inside Monaco), C9, C10, C2x | the §0.1 reading | the same reading, printed and graded only as "no worse" (stated doors, §12) |
| RUN | — | — | no native popup, `focus`/`app.focus` 0, his history unmoved, 0 Electrons of the run and 0 scratch servers left |

Because closing the last tab while filled leaves the fill behind (§0.1 note 3), every arm opens its file and unfills
before its gesture when the editor arrives filled, and the arms that close the last tab while filled run after every arm
that needs an unfilled editor. A string that lands in the file is saved away with ⌘S before the next arm. The probe also
writes `HELPER_USER_FLOOR` 202 in `build/assert-electron-teardown.mjs`, a classification row in
`build/verification-checks.mjs` (`electron('probe:p291', …)` in the shape of `probe:p3782`'s, needs a built parent and
`tmux` on PATH), and the `probe:p291` row of CLAUDE.md's probes table (when, cost measured, what it drives and refuses).

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

Builder `code`: `npm run typecheck`; `npx vitest run` over the three new files, `src/renderer/overview`,
`src/renderer/editor/__tests__/p165-fill.test.ts`, `src/renderer/app/__tests__/{p127-keyboard,p127-menu-actions,
p129-fill-chord,p165-lazy-doors,p289-focus-terminal,p293-doors}.test.ts`, then `npm test` once (vitest is in
`node_modules`); the three new files at the parent copy (red) and under `TZ=UTC`. Builder `probe`: `node --check`, the
probe's `--grader-self-test`, `npm run gate:electron` and `npm run gate:checks`, and ONE run of `probe:p291` at the
parent only (it must read every defect arm red; HEAD is not built with the code yet). The integrator: the full battery
(`npm run typecheck && npm run build && npm test`; smoke, smoke:t1, smoke:t3 and packaging are the main session's), then
ONE `probe:p291` run with the parent and HEAD.

## 10. The proof for the verifier (Tier 2)

### 10.1 The app run
ONE `probe:p291` run, parent then HEAD, every defect arm red at the parent and green at HEAD on both readings, every
control and stated door no worse.

### 10.2 Method 1, the attack (the verifier's own harness, not §8's arms)
Doors the builders did not drive: ⇧⌘↩ from the file into fill and then each close; fill entered by its button (the
keyboard on the button) and then ⌘E; a split of two panes with the keyboard in the pane that is not outlined, then ⇧⌘B
and ⌘E (where it was, not the outline); ⇧⌘B then ⌘E pressed twice quickly; ⌘/ over a filled editor and then closed (back
in the file); ⌘/ opened from the session manager's hand-over (⌘/ under the manager); ⇧⌘U under ⌘J, ⌘P, ⌘⇧O and the
confirm of End Session…; reduced motion (`prefers-reduced-motion` by CDP `Emulation.setEmulatedMedia`) for the page and
the sheet; a session ended in the pane the fill was entered from (its textarea gone: the fallback). Each graded on
`activeElement` and a typed string.

### 10.3 Method 2, the parent measured
§0.1's scratch harness re-run by the verifier at the parent and at HEAD (`P291_CHECKOUT`), its table compared with §0.1,
and `probe:p291`'s parent column read against it.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `code`
`src/renderer/app/keyboard-return.ts` (new), `src/renderer/app/shortcuts-keyboard.ts` (new),
`src/renderer/overview/overview-flight.ts`, `src/renderer/overview/open-overview.ts`, `src/renderer/editor/fill.ts`,
`src/renderer/editor/EditorPanel.tsx`, `src/renderer/app/menu-actions.ts`, `src/renderer/app/keyboard.ts`,
`src/renderer/app/ShortcutsOverlay.tsx`, the three new test files of §6,
`src/renderer/overview/__tests__/p289-leave-keyboard.test.ts` (the one row of D1 only), and `CHANGELOG.md` (§11.4). It
touches no other test file; one that turns red is reported, not edited.

### 11.2 Builder `probe`
`build/p291/probe-p291.mjs` (new), `build/p291/fixtures/**` (new), `package.json`'s `probe:p291` script only,
`HELPER_USER_FLOOR` in `build/assert-electron-teardown.mjs` only, the `probe:p291` classification in
`build/verification-checks.mjs` only, and CLAUDE.md's `probe:p291` row only. It touches nothing under `src/`.

### 11.3 The integrator reconciles
The probe's readers against the shipped surfaces (`.ed-panel.ed-fill`, `.ed-tab.active`, `.ed-tab-close`,
`.modal-shortcuts`, `.modal-scrim`, `.overview-layer`, `.qo-panel`, `.gmux-terminal-mount`, `window.__p293`), none of
which the code builder moves; if one moved, the probe follows. It runs the battery and the app run, fills §As built, and
writes the menus line (§11.5). `gate:contract` must be byte for byte; `HELPER_USER_FLOOR` must read 202 with
`gate:electron` green.

### 11.4 The CHANGELOG
A new `## Unreleased` above `## 0.126.0`, with `### Fixed`, one item, the link left to the follow-up:

`- Closing the editor after it filled the window, or closing the keyboard shortcuts list, now gives the keyboard back so you can type into your session at once, where before your keys went nowhere until you clicked. Catch Me Up's shortcut no longer closes the page behind the shortcuts list`

### 11.5 The menus line for the commit body
`Menus: none moved. View → Editor and File → Close Editor Tab now give the keyboard back when the editor filled the window, and View → Catch Me Up does nothing while a sheet or a palette is open.`

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- ⌘E with the keyboard in the file's text is Monaco's Use Selection for Find, filled or not, at both builds (§0.1 A2). A
  person whose keyboard is in the file closes the editor with Escape (twice when filled) or the View row.
- Closing the last tab while the editor fills leaves the fill behind (§0.1 note 3).
- ⇧⌘↩ from the file into fill and then ⌘W drew a confirmation at the parent (`parent5.json` A2f); it was not read
  further. The verifier's attack meets it (§10.2).
- The session manager gives the keyboard back one frame after it closes (`session-manager/open.ts:188`); a window that
  gets no frames would leave it on `body`. Not met by a person with the window in front; unchanged.
- Settings' close is not modelled (the probe shows Settings inactive, so the main window never loses its focus).
- (The fix round.) Two more closes leave the keyboard on `body` at BOTH builds: Escape on the End Session confirmation
  and Escape on New Session. At the parent ⇧⌘U then Escape under either reached the terminal only by accident, because
  the page had opened behind the layer and taken the keyboard there; at HEAD the chord does nothing under them (D3), so
  Escape lands where each layer's own Escape already lands at both builds. They join Q1.
- (The fix round.) When the session that held the keyboard at the sheet's open ends while the sheet is open, the close
  gives it to `focusTerminal()`, whose rule picks the other live split; what is typed next runs there, where the parent
  dropped it on `body`. That is `focusTerminal()`'s own rule and the ended pane, both outside this phase.
- (The fix round.) Catch Me Up's own leave hands the keyboard to the terminal with a held Escape still repeating, so
  the repeats reach the session at both builds (12 of 12, the verifier's reading). The fix round's hold (§As built) could serve it with
  one line; it is left as it is because it is not worse than today.

## 13. What is NOT in this phase

The ended outlined pane (Phase 289's A3, his ruling). Any change to what ⇧⌘B, ⌘E, ⌘W or either menu row does to the
editor, to the sheet's contents, or to `focusTerminal()`'s own rule. ⌘P's, ⌘⇧O's and the tab ×'s give-back (§15 Q1). The
fill left behind by the last tab's close. Any word, menu row, channel, setting or phone byte. No release.

## 15. Open questions for him, with the default the build proceeds on

- **Q1. Five more doors drop the keyboard on nothing today**: Escape out of Quick Open (⌘P), Escape out of Go to Symbol
  (⌘⇧O), closing the last editor tab by its ×, and (found by the verifier) Escape on the End Session confirmation and on
  New Session. Each is its own close with no give-back at all, not this phase's helper; since D3, ⇧⌘U under the last two
  does nothing, so ⇧⌘U then Escape there now lands on `body` as each layer's own Escape does at both builds.
  **Default:** not in this phase; queued as one later entry that gives all five the same "where it was, else the
  session" rule through `keyboard-return.ts`, with the fix round's held-key hold beside each.
- **Q2. probe:p137, probe:sessionfocus and probe:p284 break two of today's rules** (each names `-L gmux` itself and pins
  its window frontmost through `GMUX_SHOT`). **Default:** not run; their keyboard claims are carried by `probe:p291`'s
  controls. Your word could allow them once, or a later round moves them onto the helper's census and an inactive window.
- **Q3. Closing the last tab while the editor fills leaves the window filled** (the next file opens filled, and the
  remembered layout is not put back until then). **Default:** not in this phase; a later entry.
- **Q4. ⇧⌘U under the ⌘J list now does nothing** (today it opens the page behind the list, out of sight), and a ⇧⌘U you
  recorded for an agent does nothing under a sheet or a palette, as it already does under the session manager.
  **Default:** silent, as ⇧⌘↩ is. The alternative is to close the list first and open the page, as ⌘/ does under the
  session manager.

## §As built (the integrator, 2026-12-22)

**Built as written.** D1 to D6 and §4 by builder `code`, §8 by builder `probe`; nothing moved between them. The probe's
readers (`.ed-panel.ed-fill`, `.ed-tab.active`, `.ed-tab-close`, `.modal-shortcuts`, `.modal-scrim`, `.overview-layer`,
`.qo-panel`, `.gmux-terminal-mount`, `window.__p293`) were read against the shipped source and none moved. Builder `code`
chose to call the helper's `keyboardIsUnclaimed(LAYER_SELECTOR)` in `open-overview.ts` rather than keep a local copy
(§4's choice), keeps an `owed` flag in `shortcuts-keyboard.ts` so a second close gives nothing (R23), and added one row
beyond §6, R10b (a recorded place inside a panel that stays drawn is never given the keyboard), because without it the
`.ed-panel` filter could not turn any row red. Its ablation run turned 30 of 30 rules red on their owning rows.

**A second existing row moved on purpose, ruled by the integrator.** `src/shared/__tests__/overview-contract.test.ts`'s
"makes the keydown branch ask the yield before touching the event" admitted exactly Phase 293's guard ahead of
`overviewChordYields()`, so D3's widened guard read red. Its `sheetGuard` now admits the one widened form,
`s.sessionSheet !== null || s.createOpen || otherLayerOpen()`, and still nothing else: one statement, ahead of the yield,
with `preventDefault()` after the yield when no layer is open. It is named in the commit body beside the p289 row.

**Duplicated blocks.** A scan of every changed file for ten identical non-comment lines found three windows: one in
`ShortcutsOverlay.tsx`'s arrow-key handler (unchanged code, the same as `EnvPickerSheet.tsx`'s) and two in the probe's
`say`/`refuse`/`historyStat` preamble, the house shape every probe carries on its own. Nothing was extracted.

**The gates** (under the history block unless said; the 1-minute load beside each):

| Command | Exit | Time | Load | Reading |
| --- | --- | --- | --- | --- |
| `npm run typecheck` | 0 | 5 s | 10.7 | import boundaries 0 violations, no runtime cycles |
| `npm run build` | 0 | 73 s | 12.0 → 13.3 | `gate:electron` 202 against a floor of 202; `gate:onlyadd` PASS, today's wire EQUALS build-14; `gate:contract` byte for byte |
| `npm test` | 1 | 175 s | 15.5 → 29.1 | 26,434 passed, 14 failed, 40 skipped; the overview-contract row green |
| the sandbox's files outside it (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, under one lock slot) | 1 | 38 s | 24.8 | `ps.native`, `process-table.native`, `p269-env-names` and `p379-secret-env.native` pass; `protocol.test.ts` passes with the default temp folder (37 s, load 21.1); `store-watch.native`, `p365-process.native` and `repo-watcher.native` fail 8 rows |
| the same three watcher files at the parent copy | 1 | 38 s | 15.6 | the same 8 rows fail: FSEvents delivers nothing in this environment, and no file of this phase touches the watcher |
| `p382-files-door.test.ts` F16 (red in `npm test` at load 15 to 29), alone at HEAD and at the parent copy | 0, 0 | 3 s each | 14.5, 13.9 | worst block 24.1 ms and 23.2 ms against its 60 ms bound |
| the three new files, the p289 file and the overview contract under `TZ=UTC` | 0 | — | — | 87 passed |
| `npm run gate:contract` | 0 | 1 s | 10.6 | byte for byte |
| `npm run gate:onlyadd` | 0 | 2 s | 10.6 | PASS, 5 frozen sets |
| `node build/p291/probe-p291.mjs --grader-self-test` | 0 | 0 s | 10.7 | 25 graders, 78 clauses |

**The app run.** `probe:p291` with `P291_BUILDS=parent,head`, outside the history block under lock slot
`electron.lock`: exit 0 in 174 s (the parent's launch 85.4 s at load 9.7 → 9.1, HEAD's 87.8 s at 9.1 → 36.5). Every
defect arm read red at the parent by `body` AND a typed string arriving in no session (F1 to F5, S1 to S5; S1 and S2
with the page gone behind the sheet after the second ⇧⌘U), and S6's page step read `body` there. At HEAD every one read
the terminal with the string in `p291-a` alone, its first `focusin` 2.9 to 9.0 ms after the closing key (F) and 0.7 to
4.4 ms (S); S1 and S2 kept the page AND the sheet up after the second ⇧⌘U, and the first Escape put the keyboard on
`.overview-layer` (D5). Every control (K1 to K9) and stated door (N1 to N4) read the same at both builds: K6 and N1 in the
file, N2 to N4 `body` (§12, Q1), K9's ⇧⌘↩ 230.4 ms at the parent and 217.7 ms at HEAD, printed. Main counted 1 `show`
(as `showInactive`), 0 `focus`, `moveTop`, `app.focus` and native popups per build; 0 processes naming either profile.
CLAUDE.md's `probe:p291` row now carries the measured cost.

**Not run, and why.** `probe:sessionfocus` names `-L gmux` itself (`build/probe-session-focus.mjs:163`) and drives the
window through `GMUX_SHOT`, so the hard rules forbid it. `probe:p284` no longer names `-L gmux` (Phase 353) but launches a
window that shows normally, with no switch against occlusion and nothing answering its focus, so it would take his
keyboard. D8 stands: their keyboard claims are carried by K7 (Phase 289's leave), K8 (the session manager) and K9 (⇧⌘↩),
each the same at both builds.

**History and leftovers.** `stat -f '%z %m' ~/.zsh_history ~/.bash_history` read `743797 1797996398` and
`23166 1790702242` before the first command and after the last, and the probe's own reading agrees. At the end CLAUDE.md's
Electron count shows only his own apps (his bare `Tortie`, pid 33001, untouched), no `p291` socket under
`/private/tmp/tmux-501/`, and the lock slot was released.

**The menus line** is §11.5's, unchanged.

**Stated, not fixed:** §12 whole, and Q1's three doors (⌘P's Escape, ⌘⇧O's Escape, the last tab's ×), which still leave
`body` at both builds (N2 to N4).

### The fix round (2026-12-23)

The verdict was needs_work with one major, one minor and one nit. The fix ran once. Every command below ran under the
history block unless said, with the 1-minute load beside it.

**Major, fixed: Escape held on the sheet acted past its close.** The sheet's close gives the keyboard back in the same
task, so the key that closed it was still down when the terminal took the keyboard, and every repeat reached the session
(12 of 12 by the verifier's `cat -v`; over the filled editor the repeats unfilled and closed the editor). At the parent the
repeats fell on `body` and did nothing. The cure, the verifier's own: one press closes one layer, as the session manager's
rung already rules.
- `src/renderer/app/keyboard-return.ts` gains `holdKeyRepeats()` and `heldKeyRepeat(e)`. Still no import, no listener and
  no clock: a repeat only comes while a key is held, so after a hold every `e.repeat` keydown is swallowed and the first
  keydown that is not a repeat ends the hold and goes through. A close made with no key down (the scrim, Help's row) is
  held over nothing, and ends at the next press. The verifier's sketch said "until its keyup"; a keyup needs a second
  listener and (by Chromium's account, not measured here) may not arrive on macOS for a key released while ⌘ is held, and the fresh keydown ends the hold at the
  same moment for every key a person can press next, so the hold ends there instead.
- `src/renderer/app/shortcuts-keyboard.ts` calls `holdKeyRepeats()` after its unclaimed test and before
  `giveKeyboardBack(`, so only a close that hands the keyboard back holds anything.
- `src/renderer/app/keyboard.ts`'s ladder asks `heldKeyRepeat(e)` as its FIRST statement and, when it answers true, calls
  `preventDefault()` and `stopImmediatePropagation()`. It is asked there and not in a listener of its own because the
  ladder is capture phase on `window` and registered at mount, so a listener added at close time would run after it, and
  the ladder itself acts on some repeats (⌘/ toggles the sheet).
- Why no scenario is worse than the parent: after a sheet close at the parent EVERY keydown went nowhere until a click;
  at HEAD the repeats of a held key go nowhere (the same), and a fresh press reaches the place the keyboard was given back
  to (the fix). Not driven live: ⌘/ HELD, which at the parent toggles the sheet on every repeat and at HEAD opens on the
  press, closes on the first repeat and then holds (one press, one layer).
- Catch Me Up's own leave is left as it is (it repeats into the session at both builds, the verifier's 12 and 12); §12.

**Minor, fixed in the words: Q1 and §12 name the End Session confirmation's and New Session's Escape**, which leave `body`
at both builds, and say why ⇧⌘U then Escape under them reached the terminal at the parent only by accident.

**Nit, stated (§12):** the outlined split's session ended under the sheet sends the keyboard to the other live split,
`focusTerminal()`'s own rule and the ended pane, both outside this phase.

**The rows.** `p291-sheet-keyboard.test.ts` gains R25 (the row red at the parent and at the verified build), R25b, R25c and
R26 (§6), and its store double a `noteTerminalInput` (the ladder calls it for a letter typed into a terminal);
`p291-keyboard-return.test.ts` gains R5c to R5e. No other test file was edited.

**The probe.** `build/p291/probe-p291.mjs` gains S7 and S8 (§8): a key held through CDP `Input.dispatchKeyEvent` with
`autoRepeat` (the page sees `KeyboardEvent.repeat`), one press, 12 repeats 40 ms apart and the release; S7 starts `cat -v`
in `p291-a` from tmux, counts the `^[` its tty echoed with the probe's own `capture-pane -t =p291-a:`, then ends it with
C-c. The fixtures gain an honest reading each and 14 broken ones; the self-test reads 27 graders and 86 clauses. CLAUDE.md's
row says so. No new script reaches the helper, so `HELPER_USER_FLOOR` stays 202.

| Command | Exit | Time | Load | Reading |
| --- | --- | --- | --- | --- |
| the three p291 files, `src/renderer/overview`, p165-fill, p127-keyboard, p127-menu-actions, p129-fill-chord, p165-lazy-doors, p289-focus-terminal, p293-doors, p127-quit and the overview contract, `TZ=UTC` | — | 4.4 s | 72.9 → 80.9 | 660 of 662: R25c and R25b red on the store double's missing `noteTerminalInput`, added; then the two new files 38 of 38 |
| the new sheet file at a `cp -Rc` copy of the parent (`.git` removed), `TZ=UTC` | 1 | — | — | 20 of 24 red, R25 and R26 among them; R25b and R25c green (they hold today's behaviour) |
| three ablations in a `cp -Rc` copy of HEAD: the hold not armed, the ladder not asking, the event not stopped | 1, 1, 1 | ~2 s each | 72 | each turns exactly R25 and R26 red; both files restored by sha256 (`1ec86c5e…`, `be6becc3…`) |
| `npm run typecheck` | 0 | 10 s | 23.3 → 21.1 | 0 boundary violations, no runtime cycles |
| `node build/p291/probe-p291.mjs --grader-self-test` | 0 | <1 s | 17.9 | 27 graders, 86 clauses, each red on a broken reading of its own |
| `npm run build` | 0 | 63 s | 17.9 → 10.7 | `gate:electron` 202 against 202; `gate:onlyadd` green; `contract-inventory` byte for byte |
| `probe:p291`, parent then HEAD, under lock slot `electron.lock`, outside the history block | 0 | 190 s | 9.1 → 7.9 → 10.4 | every arm and RUN PASS (§ below) |
| S3, S7 and S8 against an ablated HEAD (the hold not armed; bundle built with `electron-vite build` in the copy) | 1 | 35 s | 10.2 → 8.2 | S7 FAIL on its Escape clause alone (12 Escape bytes in the session, the verifier's reading); S8 FAIL on three clauses (the editor closed, the keyboard in the terminal, not filling); S3 PASS: the arms can fail on what they are for |
| `npm test` | 1 | 167 s | 8.1 → 34.3 | 26,440 passed, 15 failed, 40 skipped, all 15 under `src/main` and none reached by a renderer file |
| `p378-client` and `p3796-rejoin` alone, at HEAD and at the parent copy | 0, 0 | 16 s each | 28.1 → 20.9 | 103 of 103 at each: C4's line peak and the rejoin's hook timeout were the load |
| `resolve.test.ts` and `p269-env-names.test.ts` outside the history block (they need `/bin/ps`) | 0 | — | 19.2 | 47 of 47 |

The other failing files of `npm test` are the integrator's: `ps.native`, `process-table.native`, `store-watch.native`,
`p365-process.native`, `repo-watcher.native` and `protocol.test.ts`, which need `/bin/ps`, FSEvents or the default temp
folder, none touched by this phase.

**The app run** (launch 1 parent 93.0 s at 9.1 → 7.9, launch 2 HEAD 95.1 s at 7.9 → 10.4). S7 at the parent: `body`, 0
Escape bytes, typed nowhere; at HEAD: the terminal's textarea, first `focusin` 0.3 ms after the first keydown, 0 Escape
bytes, typed into `p291-a` alone. S8 at the parent: `body`, the editor no longer filling, typed nowhere; at HEAD:
`div.native-edit-context`, 0.7 ms, the editor still filling, typed into the file. F1 to F5, S1 to S6, K1 to K9 and N1 to
N4 read as the integrator's run did. Main counted 1 `show` (as `showInactive`), 0 `focus`, `moveTop`, `app.focus` and
native popups per build; 0 processes naming either profile.

**History and leftovers.** `743797 1797996398` and `23166 1790702242` before the first command and after the last, and
after every run between. At the end CLAUDE.md's Electron count shows his own apps only (his bare `Tortie`, pid 33001,
untouched), no `p291` socket under `/private/tmp/tmux-501/`, and every lock slot free.
