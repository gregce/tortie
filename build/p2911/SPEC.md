# Phase 291.1 — the keyboard: every close that returns to the work gives the keyboard back — SPEC

Written by the spec step on 2026-12-23 in `/private/var/tmp/tortie-wt/wt-p2911`, a detached worktree at origin/main
`128b8cb9` (0.126.0 published; 291 and 327 landed unreleased; this phase queued and started). **`git diff 128b8cb9` in
the worktree must be exactly Phase 291.1's delta**, this file included. THE PARENT is
`/private/var/tmp/tortie-wt/wt-p2911-parent` (`128b8cb9`, the same code as the base), built by the main session
(`scratch/p2911/main/build-wt-p2911-parent.log` ended `exit 0` before this step launched anything). Nobody edits or
installs anything in the parent.

**What binds this spec, in order.** CLAUDE.md, `docs/method/` and `docs/BACKLOG.md` "## Phase 291.1" whole (his word of
2026-12-23, "ok fix 291 and then cut a release"). Then `build/p291/SPEC.md` whole (its §12, §15 Q1 and Q3, §As built and
its fix round), and "## Phase 289" and "## Phase 286" for the rule every door here breaks: **an element that is not drawn,
or that has left the document, holds no keyboard; record where the keyboard was at the opening gesture, give it back
there once the surface has gone, and to `focusTerminal()` only when nothing was recorded or the place has gone; one wait
helper, no timer with a number, no frame.** Phase 291 shipped that helper, `src/renderer/app/keyboard-return.ts`
(`whenGone`, `giveKeyboardBack`, `keyboardIsUnclaimed`, `holdKeyRepeats`, `heldKeyRepeat`), and its sheet leaf
`src/renderer/app/shortcuts-keyboard.ts`. This phase uses them and writes no second observer. His standing rulings bind:
**no regression against today** (a scenario worse than the parent is a defect: fix it or drop the part, and name which);
a phone is answered as before (no phone byte moves; `gate:onlyadd` green); just enough words; no tmux vocabulary on
screen; native menus only; nothing released, tagged, version-bumped, archived or uploaded.

| | |
| --- | --- |
| Subject | `fix(keyboard): every close that returns to the work gives the keyboard back` (the entry's) |
| First body line | `Phase 291.1: the doors 291 stated, closed` (the entry's) |
| Semver | **Patch. One Fixed item under the existing `## Unreleased` → `### Fixed`**, appended after Phase 291's item (§11.4), in his words, no link in the phase commit; the follow-up adds it |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `code` and `probe`) → Integrate → Verify (Tier 2) → [Fix once → Reverify] → Commit |
| Tier | **2**, the parent measurement mandatory (the entry's). Rendered surfaces, no new state, no channel, no process, a proof that fits one app run per build. Budget: the gates; ONE `probe:p291` run in its 291.1 round, the parent first, then HEAD; and the independent methods of §10: **(1) the parent measured** (§0.1 is this step's own run; the verifier re-runs it); **(2) an attack on the doors the builders did not drive** (§10.2), by the verifier's own harness |
| The cure | Five closes that today drop the keyboard on `body` record where it was when their surface opened and give it back there on a DECLINE (Escape, Cancel, a click outside), else to the terminal, through one record factory beside 291's helper: Go to File (⌘P), Go to Symbol (⌘⇧O), any confirmation (End Session's among them), New Session; a key held through such a close repeats into nothing (291's hold). The editor tab's × never takes the keyboard, and closing the strip's last tab by the × or a middle click gives the keyboard to the terminal as ⌘W already does. Closing the last tab while the editor fills the window puts the window's layout back |
| Menus | **None changes, and none is added.** Go to File…, Go to Symbol…, New Session…, End Session…, Close Editor Tab and every row keep their labels, places and accelerators; the rows that open these surfaces behave as before, and only where the keyboard lands after a decline moves. No surface is added, renamed or removed |
| Contract | **Does not move.** No invoke channel, event, `gmux.*` key, `GMUX_*` name, smoke mode or bundle refusal moves; the menu action ids the probe sends (`end-session`, plus 291's) already ride `ui:menuAction`. `gate:contract` byte for byte; a moved line is a finding, not a regeneration |
| `HELPER_USER_FLOOR` | **Unchanged at 203** (`build/assert-electron-teardown.mjs:785`). `probe:p291` is EXTENDED with a round (D9); no script that reaches `build/electron-run.mjs` is added and no npm script is added. This step's harness is scratch and never committed |
| CHANGELOG | One Fixed item (§11.4), written by builder `code` |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole and are not restated at length: no commit, stage or stash anywhere; his checkout and
`/Users/gdc/runstory` read only; no `npm install`/`npm ci`, no dependency moves; every command that starts no Electron and
needs no `/bin/ps` runs under `zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (`SB_ENV="TMPDIR=<scratch>/tmp/"`
for `npm run build`); the rest outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`,
`TERM_SESSION_ID` and `TERM_PROGRAM` unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`, never under `sandbox-exec`. Every Electron
through `build/electron-run.mjs` inside `build/harness-socket.mjs`, scratch profile, HOME and socket (named as its
`tmuxSocket`), under a lock slot (`zsh /private/var/tmp/tortie-ops/lock.sh try p2911-<role>`, released in a trap or
`finally`; if `/private/tmp/tortie-ops` has gone, `mkdir -p` it). `uptime` before each heavy command (wait above 150);
`df -h /System/Volumes/Data` before a build or a probe (stop under 8 GB). `stat -f '%z %m' ~/.zsh_history
~/.bash_history` before and after every run. No real agent and no token: every session is a shell, every probed row
hidden with `build/hidden-agents.mjs` and `agents:list` read back. **No window takes his keyboard**: no `GMUX_SHOT`; the
main preload `probe:p291` writes turns `show()` into `showInactive()`, makes `focus()`, `moveTop()` and `app.focus()` do
nothing, and counts `Menu.prototype.popup` and opens nothing; the page's focus is CDP `Emulation.setFocusEmulationEnabled`,
every key and click CDP Input. `-L gmux` is named only by `build/electron-run.mjs`'s census; keep a `tmux` on the probe's
PATH for it. The repository is public: "he", no names, no host name.

## 0.1 What the parent does, run rather than read (each reading binds)

**The harness.** `/private/var/tmp/tortie-wt/scratch/p2911/spec/harness/p2911-spec.mjs` (sha256 `7a0b265da78908c2…`), a
copy of `build/p291/probe-p291.mjs` with its imports pointed at the worktree's `build/`, its socket test
`/^gmux-p2911spec-/`, the "parent must not hold `keyboard-return.ts`" refusal removed (this parent is 291's build), and 26
arms added (ids `X…`): the kit's regions gained `.symbol-palette` (a palette), `[role="alertdialog"]` (the confirmation),
`.modal[aria-label="New session"]`, `[data-slot="sidebar"]`, and its state the same plus a tab count. Launched once,
outside the history block, under lock slot `electron.lock`:
`env -i HOME=<spec>/home ZDOTDIR=<spec>/home HISTFILE=/dev/null SHELL=/bin/sh PATH=<spec>/bin:<node 22.23.1>:/usr/bin:/bin:/usr/sbin:/sbin TMPDIR=<spec>/tmp/ NPM_CONFIG_UPDATE_NOTIFIER=false P291_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p2911-parent P291_BUILDS=parent node build/harness-socket.mjs --fresh gmux-p2911spec "node <harness>"`
(`<spec>/bin` holds one link to the parent's vendored tmux, for the helper's census). One Electron of the parent, the
world of probe:p291 (one git project holding `p291notes.txt`, ONE shell session `p291-a`, 1500 × 950). Each arm starts
neutral (no layer, no fill, the keyboard in the terminal, every line cleared), does its gesture with real CDP keys and
clicks, reads `document.activeElement` 500 ms after the closing gesture, then types a distinctive string with real keys
and reads every pane with the vendored tmux's own `capture-pane -p` and the open file's text. Held-key arms start
`cat -v` in `p291-a`, hold Escape through CDP `autoRepeat` (one press, 12 repeats 40 ms apart, the release) and count
the `^[` the tty echoed. Readings: `scratch/p2911/spec/out/probe-p291-parent.json` (sha256 `f32648eb0ead8746…`), the log
`run1.log` (`de8905b67a7fb833…`).

**The readings at `128b8cb9`** ("typed into" is the tmux session whose pane showed the string; `[]` is none; "origin" is
where the keyboard was when the surface opened):

| Arm | The door | origin | activeElement 500 ms after | typed into | Reading |
| --- | --- | --- | --- | --- | --- |
| XQ1 | ⌘P, Escape | terminal | `body` | `[]` | **DEFECT** |
| XQ1f | ⌘P, Escape | the file | `body` | `[]` | **DEFECT** |
| XQ2 | ⌘P, a click on the backdrop | terminal | `body` | `[]` | **DEFECT** |
| XQ3 | ⌘P with `cat -v` running, Escape held | terminal | `body` | `[]`, 0 `^[` | **DEFECT** (the keys are lost; no repeat reaches the session) |
| XQ4 | ⌘P, the file picked with Enter | terminal | `body` | `[]` | **not this phase's door** (§15 Q2): the opened file does not take the keyboard |
| XS1 | ⌘⇧O, Escape | terminal | `body` | `[]` | **DEFECT** |
| XS1f | ⌘⇧O, Escape | the file | `body` | `[]` | **DEFECT** |
| XS2 | ⌘⇧O, a click on the backdrop | terminal | `body` | `[]` | **DEFECT** |
| XS3 | ⌘⇧O with `cat -v`, Escape held | terminal | `body` | `[]`, 0 `^[` | **DEFECT** |
| XC1 | Session → End Session… (sent from main), Escape | terminal | `body` | `[]` | **DEFECT** (the confirmation had put the keyboard on its End button, `button.btn-destructive`) |
| XC2 | End Session…, a click on Cancel | terminal | `body` | `[]` | **DEFECT** |
| XC3 | End Session…, a click on the scrim | terminal | `body` | `[]` | **DEFECT** |
| XC4 | End Session… with `cat -v`, Escape held | terminal | `body` | `[]`, 0 `^[` | **DEFECT** |
| XC1f | End Session…, Escape | the file | `body` | `[]` | **DEFECT** |
| XN1 | ⌘T (New Session), Escape | terminal | `body` | `[]` | **DEFECT** (the sheet had put the keyboard in its name field, `input.input`) |
| XN2 | ⌘T, a click on Cancel | terminal | `body` | `[]` | **DEFECT** |
| XN3 | ⌘T, a click on the scrim | terminal | `body` | `[]` | **DEFECT** |
| XN4 | ⌘T with `cat -v`, Escape held | terminal | `body` | `[]`, 0 `^[` | **DEFECT** |
| XN1f | ⌘T, Escape | the file | `body` | `[]` | **DEFECT** |
| XT1 | a click on the last tab's ×, no fill | terminal | `body` | `[]` | **DEFECT**: the press itself takes the keyboard off the terminal, onto a button that then leaves the document |
| XT2 | the same (291's N4) | the file | `body` | `[]` | **DEFECT** |
| XT4 | a middle click on the last tab | the file | `body` | `[]` | **DEFECT** (the same close by another pointer) |
| XT3 | the last tab's ×, the editor filled | the file | `body` | `[]` | **DEFECT**, and the window stays filled: `sidebar` absent after the close |
| XT5 | two tabs, a click on the active tab's × | the file | `body` | `[]` | **not this phase's door** (§15 Q3) |
| XL1 | the editor filled, ⌘W on the last tab, then the file opened again | the file | terminal (291's fix) | (the drive re-opened the file) | **DEFECT, the fill left behind**: after the close `sidebar` absent and no panel (`fill` false because nothing draws `.ed-panel.ed-fill`); the next file opened **filled** (`reopened.fill` true) |
| XE1 | a second session `p2911-b` in front, End Session…, End pressed | terminal | `body`, still `body` 1.5 s later | `[]` | **not this phase's door** (§15 Q1): a confirmed End |

**Every Phase 291 arm read at the parent as 291's HEAD column** (the parent IS 291's build), so in this phase each is a
control: F1 to F5 terminal and `p291-a` (first `focusin` 2.7 to 4.4 ms), S1 to S6 the sheet's give-back (0.5 to 3.4 ms;
S1 and S2 with the page and the sheet both still up after the second ⇧⌘U), S7 terminal with 0 `^[`, S8 back in the file
with the editor filling, K1 to K9 as 291 read them (K9's ⇧⌘↩ 216.5 ms, printed), N1 in the file. 291's N2, N3 and N4 are
this phase's XQ1, XS1 and XT2. RUN passed: 1 `show` (as `showInactive`), 0 `focus`, `moveTop`, `app.focus` and native
popups, 0 processes naming the profile left.

Three notes the readings carry:

1. **Every decline lands on `body` because the surface's own control held the keyboard and then left the document**: the
   palette's input, the confirmation's End button (`ConfirmDialog.tsx:15-17` focuses it a frame after the open), New
   Session's name field, the ×'s button. None of these surfaces hides the work (none is `display: none` over it, unlike
   the page and the fill), so the work's terminal and file are drawn the whole time and take the keyboard in the same
   task: **no wait is needed on any of these doors**, only a record and a give-back. The fill-left-behind door is not a
   keyboard door at all.
2. **The held Escape counted 0 `^[` on all four layers at the parent** (XQ3, XS3, XC4, XN4), because the keyboard was on
   `body`. The give-back hands it to the session in the same dispatch as the Escape that closed the layer, which is
   exactly 291's fix-round defect (12 of 12 repeats into the session on the sheet). So **every door that gives the
   keyboard back takes the hold** (D3).
3. **Go to Symbol lives in `src/renderer/search/`** (`symbols-store.ts`, `SymbolPalette.tsx`, mounted by
   `search/lazy.tsx`), not `src/renderer/quickopen/` as the brief had it. Builder `code` owns both (all of
   `src/renderer/**`).

**The run** (exit 2 is the harness's "parent measurement alone": every hypothesis column it could not see is UNREADABLE by
design, here the 291 arms whose parent column the copy still held as 5551e4e9's, XQ4 and XL1's typing): 1 launch,
185.6 s, exit 2, load 5.5 → 5.1 (1-minute), 00:53:06 to 00:56:13. His history before the first command and after the
last: `743797 1797996398` and `23166 1790702242`, unmoved. Left running at the end: none of this step's processes, no
`p2911` socket under `/private/tmp/tmux-501/`; CLAUDE.md's Electron count shows his own apps only (his bare `Tortie`, pid
33001, Cursor, Chrome, Slack and Granola helpers, untouched); the lock slot was released.

## 1. The answer first

Go to File, Go to Symbol, every confirmation and New Session remember where the keyboard was when they opened, and a
decline (Escape, Cancel, a click outside) gives it back there, or to the terminal when that place has gone; a key held
through that close repeats into nothing. Choosing something in them (a file, a symbol, End, Create) is left exactly as it
is today. The editor tab's × no longer takes the keyboard when pressed, and closing the strip's last tab by the × or a
middle click gives the keyboard to the session as ⌘W does. Closing the last tab while the editor fills the window puts
the layout back, so the next file does not open filled. One record factory serves the five surfaces and 291's sheet; no
observer, timer or frame is added. Nothing on screen changes; no word, no menu, no channel.

## 2. What the spec step ran

§0.1 is the run. Nothing else was started. No product file was edited; `git diff 128b8cb9` holds nothing but this file.

## 3. The decisions

**D1. ONE record factory, beside 291's helper, and 291's sheet becomes one of its callers.** (The brief's "USE THEM, write
no second observer"; CLAUDE.md "grep for an existing helper before writing one"; 291's `shortcuts-keyboard.ts` is
exactly the record every door here needs, for one selector.) A new leaf `src/renderer/app/layer-keyboard.ts`, importing
only `./keyboard-return` and `./session-focus` (as `shortcuts-keyboard.ts` does today), exports:

- `layerKeyboard(selector: string): LayerKeyboard`, where `LayerKeyboard` is `{ remember(): void; forget(): void;
  giveBack(): void }`, holding its own `origin` and `owed` in a closure:
  - `remember()`: when `document.activeElement` is inside `selector` and a record is owed, keep the record (the surface
    was asked to open again while open, e.g. ⌘⇧O re-scoping; its own input must never become the place to go back to);
    otherwise `owed = true` and `origin` = `document.activeElement` unless it is null, `body` or inside `selector`.
  - `forget()`: spend the record and give nothing (`owed = false`, `origin = null`). Used where the close is the
    surface's own action (D4).
  - `giveBack()`: when owed, spend it; when `keyboardIsUnclaimed(selector)`, call `holdKeyRepeats()` and then
    `giveKeyboardBack(origin, focusTerminal)`. Exactly `giveKeyboardBackFromTheSheet`'s body today, with the selector a
    parameter.
- Five named instances, one per surface: `sheetKeyboard` (`.modal-shortcuts`), `quickOpenKeyboard` (`.qo-panel`),
  `symbolKeyboard` (`.symbol-palette`), `confirmKeyboard` (`[role="alertdialog"]`), `createKeyboard`
  (`.modal[aria-label="New session"]`). The selectors are read off the shipped DOM (`QuickOpenPalette.tsx:236`,
  `SymbolPalette.tsx:124`, `ConfirmDialog.tsx:42`, `CreateSessionModal.tsx:1214-1218`); none is added or renamed.

`shortcuts-keyboard.ts` keeps its two exports and its header, its bodies become `sheetKeyboard.remember()` and
`sheetKeyboard.giveBack()`; `ShortcutsOverlay.tsx` is untouched. **One existing row moves on purpose**:
`p291-sheet-keyboard.test.ts`'s R26 reads the hold's order in `shortcuts-keyboard.ts`'s text
(`if (!keyboardIsUnclaimed(SHEET_SELECTOR)) return;`, `holdKeyRepeats();`, `giveKeyboardBack(origin, focusTerminal);`);
it moves to read the same order in `layer-keyboard.ts`'s `giveBack` and that the sheet's leaf calls
`sheetKeyboard.giveBack()`. Named in the commit body. Every behaviour row of 291 (R19 to R23, R25 to R25c) stays green
unedited. If `assert-no-runtime-cycles` reports a component through `./session-focus` once the stores import the leaf
(D2), the builder passes `focusTerminal` into `giveBack` from each caller instead and says so; nothing else changes.
*Its test:* §6 rows L1 to L5; red at the parent, where the module does not exist.

**D2. Go to File and Go to Symbol record in the store at the opening gesture, and give it back in their `close()`.**
(§0.1 XQ1, XQ1f, XQ2, XS1, XS1f, XS2; the brief's item 1.) The record cannot be taken in the component: Quick Open's input
has `autoFocus` (`QuickOpenPalette.tsx:244`), which React applies before any effect of the palette's own, and both
palettes are lazy (`quickopen/lazy.tsx`, `search/lazy.tsx`), so the first open mounts a frame or a fetch later. The
store action is the one place every door into each palette passes (⌘P `keyboard.ts:573` and the row `menu-actions.ts:472`
through `toggleOrOpen`; ⌘⇧O `keyboard.ts:512` and the row `menu-actions.ts:574` through `openPalette`):

- `quickopen/store.ts` `openPalette()` (`:408`) calls `quickOpenKeyboard.remember()` as its first statement;
  `symbols-store.ts` `openPalette(mode)` (`:166`) calls `symbolKeyboard.remember()` straight after its
  `if (project === null) return;` (`:169`), so an open that draws nothing records nothing.
- Each `close()` (`quickopen/store.ts:435`, `symbols-store.ts:246`) calls `…Keyboard.giveBack()` after its `set(...)`.
  The palette is still in the document then (the store write has not rendered), its input still holds the keyboard,
  `keyboardIsUnclaimed(selector)` is true, and the origin (a drawn terminal or file) takes the keyboard in that task; the
  palette then leaves with nothing on it. No wait: a palette hides nothing (note 1).
- Each `accept` (`quickopen/store.ts:500`, both its `get().close()` sites `:517` and `:538`; `symbols-store.ts:276`, its
  close `:281`) calls `…Keyboard.forget()` before `get().close()`, so picking a file or a symbol gives nothing and lands
  exactly where today's does (XQ4 `body` at the parent, §15 Q2).
- Each backdrop's `onMouseDown` (`QuickOpenPalette.tsx:234` `.qo-backdrop`, `SymbolPalette.tsx:122`
  `.attention-backdrop`) calls `e.preventDefault()` before it closes, so the press's own focus step does not take the
  keyboard back off the place `close()` just gave it to. 291's D4 ruled the same for the sheet's scrim. Nothing else
  about the press changes.
- The palette's own Escape handlers (`QuickOpenPalette.tsx:200-204`, `SymbolPalette.tsx:153-156`) are untouched: the
  ladder's capture-phase rungs (`keyboard.ts:158-166`) take the key first and call the same `close()`.
*Its test:* §6 rows L6 to L9; red at the parent.

**D3. A key held through a give-back repeats into nothing, on every door.** (§0.1 note 2; the brief's item 3; 291's fix
round, "one press closes one layer".) `giveBack()` arms `holdKeyRepeats()` (D1), and the ladder already asks
`heldKeyRepeat(e)` as its first statement (`keyboard.ts:116-120`) before any rung, Monaco or terminal sees the key. Every
decline by Escape here is taken by a ladder rung (`keyboard.ts:158-186`), so the repeats of that Escape are swallowed
whether the keyboard went back to the session or the file. Nothing new is written for it. *Its test:* §6 row L10, and the
probe's held arms (§8) at HEAD with 0 `^[`, as at the parent.

**D4. Every confirmation gives the keyboard back on a decline, and its confirm and alternative buttons give nothing.**
(§0.1 XC1 to XC4, XC1f; the brief's item 1, "a Cancel goes back where it was".) `ConfirmDialog.tsx` is one component for
every confirmation (End Session's raised by `sessions-slice.ts:1363` `endSession`, and every other `setConfirm(` caller:
the dirty-tab close, Remove, a project's close, SCM's discards, the tree's deletes). A decline is a confirmation that did
nothing, so going back where you were is right for every one of them, and at the parent each lands on `body`
(note 1). In `ConfirmDialog.tsx`:

- ONE `useLayoutEffect` keyed on the boolean `confirm !== null` (never on the spec object, so a confirmation replaced by
  another stays one record): `confirmKeyboard.remember()` when it turns true, `confirmKeyboard.giveBack()` in its
  cleanup. It runs before the End button's focus, which is a frame later (`:15-17`), so the record reads the origin; the
  cleanup runs after React has removed the dialog (a deletion commits before its parent's layout cleanup, the order 291's
  sheet relies on), so the keyboard is on `body` and unclaimed.
- `run()` and `runAlt()` (`:21-31`) call `confirmKeyboard.forget()` before `setConfirm(null)`, so the confirm and
  alternative buttons land exactly where they land today (§15 Q1).
- The scrim's `onMouseDown` (`:36-38`) calls `e.preventDefault()` inside the branch that closes
  (`e.target === e.currentTarget`) and nowhere else, so a press inside the dialog (selecting its text, a button) is
  untouched.
- Every decline door therefore gives the keyboard back: the ladder's Escape (`keyboard.ts:167-170`), Cancel (`:77`), the
  scrim, and any code that clears the confirmation (`setConfirm(null)`), with the ladder's hold behind Escape (D3).

**The confirmed End is left as it is, against the brief's parenthetical, and that is named.** The entry's mechanism says
"A confirm that ENDS the session the keyboard was in falls back to `focusTerminal()`'s own rule"; its NOT list excludes
"the other live split taking the keyboard when the outlined one ends under a layer". XE1 read `body` at the parent, still
`body` 1.5 s later. At the press the ended session's own textarea is still drawn and outlined (the kill is an async
`killCore`), so `focusTerminal()` in that task hands the keyboard to the session being ended, and where it then goes is
the ended-pane question his ruling holds back; waiting for it to leave the DOM waits on a pane that may never leave (the
ended outline stays). Today's `body` sends no key to any session; HEAD keeps it. §15 Q1 asks him, with this default.
*Its test:* §6 rows L11 to L13.

**D5. New Session records in its component, first, and gives back on a decline.** (§0.1 XN1 to XN4, XN1f.) Its doors into
the sheet are six `setCreateOpen(true)` callers; the component is the one place they meet, and its name field takes the
keyboard by a layout effect of the same component (`CreateSessionModal.tsx:782-787`, `el.select()`), not by `autoFocus`.
In `CreateSessionModal.tsx`:

- ONE `useLayoutEffect` keyed on `[open]`, **declared before every other effect of the component** (right after the
  store reads at `:535-540`), so it runs before the field's `select()` in the same commit: `createKeyboard.remember()`
  when `open` turns true, `createKeyboard.giveBack()` in its cleanup. `remember()`'s filter (D1) makes a wrong order fail
  safe: a record that would read the field records nothing and the decline goes to the terminal.
- The created session's close (`:1095`, `if (ok) setOpen(false)`) calls `createKeyboard.forget()` first, so a Create
  lands exactly where it lands today (the new session's own pane, §8's same-as-parent arm).
- The scrim's `onMouseDown` (`:1205-1212`) calls `e.preventDefault()` inside the branch that closes, after the
  `cloneBusy` return.
- The decline doors: the ladder's Escape (`keyboard.ts:174-186`), the sheet's own `modalKeyDown` close (`:1222-1229`,
  reached only when the ladder does not take it), Cancel (`:1663`), the scrim. Nothing about `cloneBusy`'s refusals moves.
*Its test:* §6 rows L14 to L16.

**D6. The editor tab's × never takes the keyboard, and closing the strip's last tab by a pointer gives it to the
session as ⌘W does.** (§0.1 XT1, XT2, XT3, XT4; 291's C2x and A2x; the brief's item 1.) In `EditorTabs.tsx`:

- The ×'s button (`:161-175`) gains `onMouseDown={(e) => e.preventDefault()}`: the press no longer moves the keyboard to
  a button that is `tabIndex={-1}` (it was never a keyboard stop) and leaves the document a moment later. The keyboard
  stays wherever it was: in the terminal (XT1 at HEAD needs nothing more) or in the file.
- `EditorTabStrip` (`:185`) takes one prop, the panel's own `focusTerminal` (`EditorPanel.tsx:189`, the wrapper 291 made
  wait through `afterTheEditorFill`), passed at `EditorPanel.tsx:940` and down to `TabButton`. Both pointer closes, the
  ×'s `onClick` (`:166-169`) and the middle click (`onAuxClick`, `:126-128`), call one local close that, after
  `closeTab(tab.id)`, asks a new export of `fill.ts`, `keyboardAfterPointerClose(focusTerminal)`: when the active
  project's strip is now empty (`useEditor.getState().visibleTabs().length === 0`) and the keyboard is unclaimed in the
  panel (`keyboardIsUnclaimed('.ed-panel')`: on `body`, or in the file or the strip that are leaving), it calls
  `focusTerminal()`; otherwise nothing. A dirty tab's close raises the confirmation instead and empties nothing, so it
  gives nothing here (D4's record serves its Cancel, and the × no longer took the keyboard, so the record is the file).
- Filled (XT3): `focusTerminal()` already waits through `afterTheEditorFill`, so the keyboard goes back to what held it
  when the editor was filled, else the terminal, as F3 does for ⌘W at both builds.
- Not built: the × of a tab that is not the last (XT5). With the press no longer taking the keyboard, a keyboard that
  was in the file stays in the editor, which now shows the next tab; §15 Q3 names that move and §8 grades it "no worse"
  (the parent's `body`, or the active file).
*Its test:* §6 rows T1 to T4.

**D7. Closing the last tab while the editor fills puts the layout back, in the door that outlives the panel.** (§0.1 XL1;
291's note 3 and §15 Q3; the brief's item 2.) The panel's own rule, "Fill mode cannot outlive the thing it was filling
with" (`EditorPanel.tsx:572-582`), runs in the panel, which `EditorPanelLazy` (`editor/lazy.tsx`) stops rendering the
moment no tab is left (`hasTabs`), before the panel's effect can run. Of the two cures the brief names, **"unfill when
nothing is open", in the always-mounted door, moves nothing else**: a new export of `fill.ts`,
`leaveFillWhenNoTabIsLeft(hasTabs: boolean): void`, calls `useApp.getState().exitEditorFill()` when `!hasTabs` and
`editorFill !== null`, and nothing otherwise; `EditorPanelLazy` calls it from one `useEffect` keyed on `[hasTabs]`. With a
tab open it does nothing, so every path the panel already covers is byte for byte today's; at launch no fill is set (the
memento is not persisted, `chrome-slice.ts:353`). The other cure, exiting fill inside the editor store's close
(`store.ts:1366` `forceCloseTab`), would make the editor store write chrome state on every close path, `closeProjectTabs`
included, and is not taken. Order: the panel unmounts, 291's observer answers and gives the keyboard back (F3 at both
builds), then this effect restores the sidebar and the dock, as 291's ⌘E path already restores them after its give-back
(F1 green at both builds). *Its test:* §6 rows T5 to T7.

**D8. Nothing on screen moves.** No word is added or changed (§5), no class, token, rectangle or menu row; the only DOM
additions are two `preventDefault()`s on presses that close and one on the ×'s press. `focusTerminal()` and its rule are
unchanged; no channel (`gate:contract` byte for byte); the phone untouched (`gate:onlyadd` green, no file under
`src/main/pocket/**` or `ios/**` changes).

**D9. The proof is `probe:p291` EXTENDED with a 291.1 round, not a new probe.** (The brief's item 5.) A new probe would
copy 291's world, kit and every one of its 26 arms to run them as controls, ~700 lines duplicated, which the integrator's
duplicate scan forbids; `probe-p291.mjs` cannot be imported for them, because its run is top-level code. So
`build/p291/probe-p291.mjs` gains `P291_ROUND` (`291`, the default, today's run byte for byte; or `291.1`). In round
`291.1`: the parent's mark flips (the parent must hold `src/renderer/app/keyboard-return.ts`, Phase 291's, and must NOT
hold `src/renderer/app/layer-keyboard.ts`, this phase's; HEAD must hold both; `P291_PARENT_CHECKOUT` is a built
`128b8cb9`); every 291 arm runs as a CONTROL whose parent column is its 291 HEAD column (§0.1: all green at this parent);
291's N2, N3 and N4 are dropped (they are this phase's QO1, GS1 and TX2); and §8's arms are added. No npm script is added
(the run is `P291_ROUND=291.1 npm run probe:p291`), no script reaching the helper is added, so `HELPER_USER_FLOOR` stays
203 and `gate:checks` needs no new classification row; the existing `probe:p291` row in `build/verification-checks.mjs`
gains the round in its words.

### 3.1 No regression against today, scenario by scenario (the parent is `128b8cb9`)

| Scenario | Parent | HEAD | Worse? |
| --- | --- | --- | --- |
| ⌘P or ⌘⇧O, then Escape or a click outside | `body`, keys lost | where it was (the terminal, the file, a layer's field) | no |
| ⌘P or ⌘⇧O, a file or symbol picked | as today (XQ4 `body`) | the same: the record is forgotten | no (§15 Q2) |
| Any confirmation declined (Escape, Cancel, the scrim) | `body` | where it was when it opened | no |
| A confirmation's confirm or alternative button (End, Discard, Remove…) | as today (XE1 `body`) | the same | no (§15 Q1) |
| New Session declined | `body` | where it was | no |
| New Session's Create | as today | the same (forgotten) | no |
| Escape held on any of those | 0 bytes reach the session (keys on `body`) | 0 bytes (the hold) | no |
| The last tab's × or a middle click, keyboard in the terminal | `body` (the × took it) | stays in the terminal | no |
| The same, keyboard in the file, filled or not | `body` | the terminal (filled: what held it at the fill, else the terminal), as ⌘W | no |
| The same, keyboard in the sidebar or elsewhere outside the panel | `body` (the × took it) | stays where it was | no |
| The × of a tab that is not the last, keyboard in the file | `body` | `body`, or the editor showing the next tab | no: no session receives the keys; §15 Q3 |
| A dirty tab's ×, then Cancel on its confirmation | `body` | the file | no |
| Closing the last tab while filled | the layout stays filled, the next file opens filled | the layout put back, the next file opens as the person had it | no |
| Every 291 door and control (F1–F5, S1–S8, K1–K9, N1) | as §0.1 | unchanged (the sheet's leaf delegates byte for byte) | no |

## 4. The design, file by file (builder `code`)

- `src/renderer/app/layer-keyboard.ts` (new): D1's factory and five instances; a header saying why a decline is the
  close that owes the keyboard and an action is not, pointing at `keyboard-return.ts`.
- `src/renderer/app/shortcuts-keyboard.ts`: its two bodies delegate to `sheetKeyboard` (D1); its header gains one line.
- `src/renderer/quickopen/store.ts`, `src/renderer/search/symbols-store.ts`: D2's remember, give-back and forget.
- `src/renderer/quickopen/QuickOpenPalette.tsx`, `src/renderer/search/SymbolPalette.tsx`: the backdrop's
  `preventDefault()` (D2).
- `src/renderer/app/ConfirmDialog.tsx`: D4.
- `src/renderer/app/CreateSessionModal.tsx`: D5.
- `src/renderer/editor/EditorTabs.tsx`, `src/renderer/editor/EditorPanel.tsx` (the one prop at `:940`): D6.
- `src/renderer/editor/fill.ts`: `keyboardAfterPointerClose` (D6) and `leaveFillWhenNoTabIsLeft` (D7); its header gains a
  paragraph.
- `src/renderer/editor/lazy.tsx`: D7's effect.
- `CHANGELOG.md`: §11.4.

## 5. The words

None. No string a person reads is added, changed or removed.

## 6. The rows (builder `code`), every title beginning with its id

In the shape of 291's files (node environment, hand-built DOM doubles that model the two browser rules: a `focus()` on an
element that is not drawn or has left the document is refused, and a focused element leaving the document drops the
keyboard to `body`; the stores driven directly, `react` mocked where a component's effect is read). Two new files, each
shown RED at the parent by running it from a `cp -Rc` copy of the parent under the builder's scratch (`.git` removed,
never the parent itself), the failing row names printed in the return, and each rule shown red on its own ablation in a
`cp -Rc` copy of HEAD, files restored by sha256:

`src/renderer/app/__tests__/p2911-layer-keyboard.test.ts`:
- L1 `remember` skips `body` and anything inside the selector; with a record owed and the keyboard inside the surface, a
  second `remember` keeps the first record.
- L2 `giveBack` gives the keyboard to the recorded place (the very element); with nothing recorded, or a place that left
  the document or is not drawn, it asks the fallback once.
- L3 `giveBack` leaves a keyboard the person put outside the surface and off `body`; the record is spent once paid (a
  second `giveBack` gives nothing).
- L4 `giveBack` arms the hold only when it gives (a following repeat answers `heldKeyRepeat` true, a fresh press false);
  `forget` spends the record and arms nothing.
- L5 read as text: the module imports only `./keyboard-return` and `./session-focus` (or none of the latter, D1's
  fallback), names no `new MutationObserver`, `setTimeout`, `setInterval`, `requestAnimationFrame` or frame helper; the
  sheet's leaf calls `sheetKeyboard.remember()` and `sheetKeyboard.giveBack()`; the five selectors are the five §D1 names.
- L6 THE ROW RED AT THE PARENT: Quick Open opened with the keyboard in a terminal double, then `close()`: the terminal
  holds it, the very element. The same opened from a file double: the file holds it.
- L7 Quick Open's `accept` (a hit, and `:412` goto-line) gives nothing: the origin is not focused and the record is spent.
- L8 the same two rows for Go to Symbol (`openPalette`, `close`, `accept`), and a second `openPalette` while open keeps
  the first record.
- L9 read as text: each backdrop's `onMouseDown` calls `e.preventDefault()` before the close.
- L10 after a palette's `close()` gave the keyboard back, the ladder (`useKeyboardMap`'s handler, driven as
  `p291-sheet-keyboard.test.ts` drives it) prevents and stops twelve Escape repeats, and a fresh press goes through.
- L11 read as text: `ConfirmDialog.tsx` has ONE `useLayoutEffect` naming `confirmKeyboard.remember()` and
  `confirmKeyboard.giveBack()`, keyed on a boolean of `confirm !== null` and not on `confirm`; `run` and `runAlt` call
  `confirmKeyboard.forget()` before `setConfirm(null)`; the scrim's `preventDefault()` sits inside the closing branch.
- L12 the confirmation's record driven through its two leaf calls in order (remember at open, the dialog's button taking
  the keyboard, the dialog leaving the document, giveBack): the origin holds the keyboard.
- L13 a confirm press (forget, then the dialog leaving): nothing is given, the keyboard stays on `body`.
- L14 read as text: `CreateSessionModal.tsx`'s record effect is its FIRST `useLayoutEffect`/`useEffect` and is keyed on
  `[open]`; the success close calls `createKeyboard.forget()` before `setOpen(false)`; the scrim's `preventDefault()`
  sits inside the closing branch, after the `cloneBusy` return.
- L15 New Session's record driven as L12, from a terminal double and from a file double.
- L16 New Session's record when the field already holds the keyboard at `remember` (the wrong order) records nothing and
  a decline asks the fallback once.

`src/renderer/editor/__tests__/p2911-tab-close-keyboard.test.ts` (drives `fill.ts` over mocked stores, as
`p291-fill-keyboard.test.ts` does):
- T1 THE ROW RED AT THE PARENT: `keyboardAfterPointerClose(f)` with the strip emptied and the keyboard on `body` or inside
  `.ed-panel` calls `f` once; with tabs left, or the keyboard in the terminal or the sidebar, it calls nothing.
- T2 read as text: the ×'s button has `onMouseDown` calling `e.preventDefault()`; both pointer closes (the ×'s `onClick`
  and `onAuxClick`) run one local close that calls `closeTab(` and then `keyboardAfterPointerClose(`; `EditorPanel.tsx`
  passes its local `focusTerminal` to `EditorTabStrip`.
- T3 THE ROW RED AT THE PARENT: `leaveFillWhenNoTabIsLeft(false)` with a fill set calls `exitEditorFill()` once, and the
  remembered sidebar and dock come back (the chrome slice's real `exitEditorFill` over its memento).
- T4 `leaveFillWhenNoTabIsLeft(true)` with a fill set, and `(false)` with none, call nothing.
- T5 read as text: `EditorPanelLazy` calls `leaveFillWhenNoTabIsLeft(hasTabs)` from one `useEffect` keyed on `[hasTabs]`.
- T6 a dirty last tab's pointer close (the store's `closeTab` raising its confirmation, the strip not emptied) calls
  nothing.
- T7 read as text: neither new `fill.ts` export names `new MutationObserver`, a timer or a frame.

Existing rows that move on purpose, each named in the commit body: `p291-sheet-keyboard.test.ts` R26's text clause on the
sheet's leaf (D1). Any OTHER existing row that turns red is reported with its reason, not edited, and the integrator
rules; in particular `p165-lazy-doors.test.ts` (lazy.tsx gains a `from './fill'` import, which is a leaf and not the
door's room), `p289-focus-terminal.test.ts` (no file here spells the terminal's textarea), `p127-keyboard.test.ts` and
`p293-doors.test.ts`. Run the new files and every new test under `TZ=UTC` too (his note: CI runs UTC).

## 7. Gates that read this phase's files

None of CLAUDE.md's path-triggered gates names a file this phase changes. `src/renderer/session-manager/**` is
`conformance:manager`'s and is not touched; `sessions-slice.ts`'s lifecycle verbs are `conformance:manager`'s and are not
touched (End's confirmation is raised there unchanged). `src/renderer/app/ConfirmDialog.tsx` and
`src/renderer/session-manager/copy.ts` are `conformance:phonecopy`'s only for their WORDS; none moves, and the builder
runs `npm run conformance:phonecopy` once (about 1 s) to show it. The build's own gates run inside `npm run build`
(`gate:electron` with the floor at 203, `gate:background`, `gate:checks` for the new test files, `gate:contract`,
`gate:onlyadd`).

## 8. The probe (builder `probe`): `probe:p291`'s 291.1 round, `build/p291/probe-p291.mjs`

D9's round. In round `291.1` the preflight refuses (exit 2) a `P291_PARENT_CHECKOUT` that is unbuilt, older than its
sources (the SOURCES list gains this phase's files), names this checkout, holds no `keyboard-return.ts` or holds
`layer-keyboard.ts`, and a HEAD that holds no `layer-keyboard.ts`; the report is `probe-p291-2911.json`. The world, the
main preload, the kit, the launch and the grading are 291's. The kit's regions and state gain what §0.1's harness added
(`.symbol-palette` as a palette, `[role="alertdialog"]` as `confirm`, New Session's modal as `create`,
`[data-slot="sidebar"]` as `sidebar`, the tab count), `neutral()` also closes a confirmation and New Session, and the
line clearing sends `C-c` first (a held arm leaves `cat -v` running).

**Every arm is graded on BOTH readings**, as 291's are: `document.activeElement` 500 ms after the closing gesture, by
region, AND a string typed with real keys found by its own `capture-pane -p` in the session expected and no other (or in
the open file); the first `focusin` into the final element held to 100 ms at HEAD on every give-back; a window with fewer
than 10 samples a finding, never a verdict. **The parent must read its column, else the arm is UNREADABLE.** Two kinds
are new: `same` (HEAD reads exactly the parent's region and typed place, whatever they were) and `stated` with an `alt`
(HEAD reads the parent's reading or the named alternative).

| Arm | §0.1 | Gesture | Parent must read | HEAD must read |
| --- | --- | --- | --- | --- |
| QO1 | XQ1 | ⌘P from the terminal, Escape | `body`, nowhere | the VERY textarea, `p291-a` |
| QO2 | XQ1f | ⌘P from the file, Escape | `body`, nowhere | the editor, the file |
| QO3 | XQ2 | ⌘P, a real click on the backdrop | `body`, nowhere | terminal, `p291-a` |
| QO4 | XQ3 | ⌘P with `cat -v`, Escape held | `body`, nowhere, 0 `^[` | terminal, `p291-a`, 0 `^[` |
| QO5 | XQ4 | ⌘P, the file picked with Enter | (`same`) | the parent's reading |
| GS1–GS4 | XS1, XS1f, XS2, XS3 | as QO1–QO4 for ⌘⇧O | as QO1–QO4 | as QO1–QO4 |
| GS5 | — | ⌘⇧O from the file, a symbol picked with Enter (the world gains one source file with one function so a symbol exists; no hit at the parent is UNREADABLE, never a pass) | (`same`) | the parent's reading |
| EC1 | XC1 | End Session… (`end-session` sent from main), Escape | `body`, nowhere | the VERY textarea, `p291-a` |
| EC2 | XC2 | End Session…, a real click on Cancel | `body`, nowhere | terminal, `p291-a` |
| EC3 | XC3 | End Session…, a real click on the scrim | `body`, nowhere | terminal, `p291-a` |
| EC4 | XC4 | End Session… with `cat -v`, Escape held | `body`, nowhere, 0 `^[` | terminal, `p291-a`, 0 `^[` |
| EC5 | XC1f | End Session… from the file, Escape | `body`, nowhere | the editor, the file |
| NS1 | XN1 | ⌘T, Escape | `body`, nowhere | the VERY textarea, `p291-a` |
| NS2 | XN2 | ⌘T, a real click on Cancel | `body`, nowhere | terminal, `p291-a` |
| NS3 | XN3 | ⌘T, a real click on the scrim | `body`, nowhere | terminal, `p291-a` |
| NS4 | XN4 | ⌘T with `cat -v`, Escape held | `body`, nowhere, 0 `^[` | terminal, `p291-a`, 0 `^[` |
| NS5 | XN1f | ⌘T from the file, Escape | `body`, nowhere | the editor, the file |
| TX1 | XT1 | the keyboard in the terminal, a real click on the last tab's × | `body`, nowhere | the VERY textarea, `p291-a` |
| TX2 | XT2 | the keyboard in the file, the last tab's × | `body`, nowhere | terminal, `p291-a` |
| TX3 | XT4 | the keyboard in the file, a real middle click on the last tab | `body`, nowhere | terminal, `p291-a` |
| TX4 | XT5 | two tabs, the keyboard in the file, the active tab's × | `body`, nowhere | (`stated`, alt: the editor, the active file) |
| TX5 | XT3 | the editor filled from the file, the last tab's × | `body`, nowhere | terminal, `p291-a`, and after the close the sidebar drawn |
| FL1 | XL1 | the editor filled, ⌘W on the last tab, typed, then the file opened again from ⌘P without unfilling | terminal, `p291-a`, after the close no sidebar, the reopened file filled | terminal, `p291-a`, after the close the sidebar drawn, the reopened file not filled |
| NS6 | — | ⌘T, Create (Enter) | (`same`) | the parent's reading |
| EC6 | XE1 | a second session `p2911-b` in front, End Session…, End pressed (LAST) | (`same`; §0.1 `body`, nowhere) | the parent's reading |
| 291's | §0.1 | F1–F5, S1–S8, K1–K9, N1, run as controls | their 291 HEAD column | the same |
| RUN | — | — | — | no native popup, `focus`/`moveTop`/`app.focus` 0, his history unmoved, 0 Electrons of the run and 0 scratch servers left |

The arms that close the last tab while filled (291's F3 and F5, TX5, FL1) run after every arm that needs an unfilled
editor, as 291's probe already orders them; a string that lands in the file is saved away with ⌘S; the arms that create a
session (NS6, EC6) run last, EC6 after NS6. `--grader-self-test` gains an honest reading of every new arm in each kind and
a broken reading of each new clause (`build/p291/fixtures/graders.json`), every clause red on its own break. The probe
builder also edits the `probe:p291` row of CLAUDE.md's probes table (the round, its parent, its arms and its measured
cost) and the words of the `probe:p291` classification in `build/verification-checks.mjs`.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

Builder `code`: `npm run typecheck` (it holds the cycle gate D1 names); `npx vitest run` over the two new files, the three
`p291-*` files, `src/renderer/app/__tests__/{p127-keyboard,p127-menu-actions,p165-lazy-doors,p289-focus-terminal,
p293-doors}.test.ts`, `src/renderer/editor/__tests__/p165-fill.test.ts`, and every existing test file under
`src/renderer/quickopen`, `src/renderer/search` and `src/renderer/app` naming `ConfirmDialog` or `CreateSessionModal`,
then `npm test` once (vitest is in `node_modules`); `npm run conformance:phonecopy` once; the two new files at the parent
copy (red) and under `TZ=UTC`; the ablations of §6. Builder `probe`: `node --check`, `--grader-self-test`,
`npm run gate:electron` and `npm run gate:checks`, and ONE run of `P291_ROUND=291.1 P291_BUILDS=parent` (every new arm must
read its parent column; HEAD is not built with the code yet), plus ONE run of round `291` with `P291_BUILDS=parent`
against a parent of 291 only if the main session has one built (otherwise it says so: round `291`'s path must be
unchanged, which the self-test and the diff show). The integrator: the full battery (`npm run typecheck && npm run build
&& npm test`; smoke, smoke:t1, smoke:t3 and packaging are the main session's), then ONE `P291_ROUND=291.1` run with the
parent and HEAD.

## 10. The proof for the verifier (Tier 2)

### 10.1 The app run
ONE `P291_ROUND=291.1 npm run probe:p291` run, parent then HEAD, every door arm red at the parent and green at HEAD on
both readings, every `same`, `stated` and 291 control no worse.

### 10.2 Method 1, the attack (the verifier's own harness, not §8's arms)
Doors the builders did not drive: Cancel on a dirty last tab's confirmation (⌘W and the ×), and its Discard (today's
place); a confirmation raised from the ⌘J list (⌘⌫) and declined (back in the list); ⌘P opened over New Session and
declined (back in its field), and New Session then declined (back where it was before ⌘T); ⌘⇧O pressed twice while open,
then Escape; ⌘P from the sidebar's tree; the tree's Move to Trash confirmation cancelled (CANCELLED only; `shell.trashItem`
writes his real Trash); a split of two panes with the keyboard in the pane that is not outlined, then each decline (where
it was, not the outline); a confirmation declined after its session ended under it; ⌘P with the keyboard on `body`
(the terminal, 291's "nothing recorded" rule); reduced motion (`Emulation.setEmulatedMedia`) for every palette and sheet;
the × with the keyboard in the sidebar (stays there); a middle click on a tab that is not the last. Each graded on
`activeElement` and a typed string.

### 10.3 Method 2, the parent measured
§0.1's scratch harness re-run by the verifier at the parent and at HEAD (`P291_PARENT_CHECKOUT`), its table compared with
§0.1, and the probe's parent column read against it.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `code`
`src/renderer/app/layer-keyboard.ts` (new), `src/renderer/app/shortcuts-keyboard.ts`, `src/renderer/quickopen/store.ts`,
`src/renderer/quickopen/QuickOpenPalette.tsx`, `src/renderer/search/symbols-store.ts`,
`src/renderer/search/SymbolPalette.tsx`, `src/renderer/app/ConfirmDialog.tsx`, `src/renderer/app/CreateSessionModal.tsx`,
`src/renderer/editor/EditorTabs.tsx`, `src/renderer/editor/EditorPanel.tsx` (the one prop), `src/renderer/editor/fill.ts`,
`src/renderer/editor/lazy.tsx`, the two new test files of §6, `src/renderer/app/__tests__/p291-sheet-keyboard.test.ts`
(R26's one clause only), and `CHANGELOG.md` (§11.4). It touches no other test file; one that turns red is reported, not
edited. Nothing under `build/`.

### 11.2 Builder `probe`
`build/p291/probe-p291.mjs`, `build/p291/fixtures/**`, the words of the `probe:p291` classification in
`build/verification-checks.mjs`, and CLAUDE.md's `probe:p291` row only. `HELPER_USER_FLOOR` and `package.json` are NOT
edited (D9). It touches nothing under `src/` and nothing under `build/p2911/` but reads this file.

### 11.3 The integrator reconciles
The probe's readers against the shipped surfaces (`.qo-panel`, `.qo-backdrop`, `.symbol-palette`, `.attention-backdrop`,
`[role="alertdialog"]` and its `.modal-actions .btn-secondary` and `.btn-destructive`, `.modal[aria-label="New session"]`,
`.modal-scrim`, `.ed-tab.active .ed-tab-close`, `[data-slot="sidebar"]`, `.ed-panel.ed-fill`, `.gmux-terminal-mount`,
`window.__p293`), none of which the code builder moves; if one moved, the probe follows. The PHASE mark both sides share
is `src/renderer/app/layer-keyboard.ts`. It runs the battery and the app run, fills §As built, scans the changed files for
duplicated 10+ line blocks, and writes the menus line (§11.5). `gate:contract` byte for byte; `HELPER_USER_FLOOR` reads
203 with `gate:electron` green.

### 11.4 The CHANGELOG
Appended under `## Unreleased` → `### Fixed`, after Phase 291's item, the link left to the follow-up:

`- Escape out of Go to File or Go to Symbol, cancelling End Session, any other confirmation or New Session, and closing the last editor tab with its × now give the keyboard back where it was, so you can type into your session at once instead of clicking first. Closing the last tab while the editor fills the window now puts your layout back instead of opening the next file filled`

### 11.5 The menus line for the commit body
`Menus: none moved. Go to File…, Go to Symbol…, New Session… and End Session… open what they opened; declining what they open now gives the keyboard back.`

## 12. Stated, not fixed (each for a later entry, or kept on purpose)

- A confirmation's confirm and alternative buttons, the confirmed End among them, land where they land today (`body`;
  §15 Q1).
- Picking a file in Go to File leaves the keyboard on `body` at both builds (§0.1 XQ4; §15 Q2).
- The × of a tab that is not the last: no longer takes the keyboard, so a keyboard in the file stays in the editor now
  showing the next tab (§15 Q3).
- The tab's native menu (Close, Close Others, Close All, Close Saved) on the strip's last tab, and Discard on a dirty last
  tab's confirmation, still leave the keyboard on `body`: the menu's own rows and the confirmation's action, outside this
  phase's doors (§15 Q4).
- ⌘E pressed inside the file's text is Monaco's Use Selection for Find, at both builds (the entry).
- The ended outlined pane, and the other live split taking the keyboard when the outlined one ends (his ruling; the
  entry). A decline whose origin was a session that ended while the layer was open goes to `focusTerminal()`'s rule, as
  291's sheet already does.
- Catch Me Up's own leave with a held Escape repeats into the session at both builds (291's §12, left as it was).

## 13. What is NOT in this phase

⌘E inside the file's text (Monaco's own Find). Any change to what a surface does, says or offers, its menus, or
`focusTerminal()`'s own rule. What a surface's own action does with the keyboard (opening a file or symbol, a confirm or
alternative button, Create). The ended outlined pane and the other live split. Any phone, door or contract change:
`gate:onlyadd` and `gate:contract` byte for byte. No release.

## 15. Open questions for him, with the default the build proceeds on

- **Q1. A confirmed End (and every confirmation's confirm button) still leaves the keyboard on nothing.** The entry's
  mechanism says a confirm that ends the keyboard's own session falls back to `focusTerminal()`; at the moment of the
  press that session's own pane is still drawn and outlined, so the keyboard would go into the session being ended, and
  where it moves after that is the ended-pane question you held back. **Default:** unchanged (keys go nowhere, as today).
  Your word could send it to the session in front once the ended one has left the screen, as a later entry.
- **Q2. Picking a file in Go to File (Enter) leaves the keyboard on nothing at both builds**, so the first keys after a
  pick go nowhere until you click into the file. **Default:** not in this phase; a later entry gives the opened file the
  keyboard.
- **Q3. The × no longer takes the keyboard when pressed**, which is what makes "type at once" true after closing the last
  tab. For a tab that is not the last, a keyboard that was in the file now stays in the editor, which shows the next tab,
  so what you type lands in that file where today it went nowhere. **Default:** keep it (no session receives the keys,
  and the file you are looking at is where VS Code keeps the keyboard); the alternative is to stop the press taking the
  keyboard only on the strip's last tab.
- **Q4. The tab's right-click Close rows on the last tab, and Discard on a dirty last tab, still drop the keyboard.**
  **Default:** not in this phase; they join a later entry with Q2.

## §As built (the integrator, 2026-12-23)

**Built as written, with two departures by builder `code`, both kept.** D1 to D4, D6 and D7 as §3 says. (1) D5: the
spec put New Session's record in the component's FIRST `useLayoutEffect`, which turned an existing row red
(`p261-name-selection.test.tsx`, "is inside a useLayoutEffect, not a frame callback", requires the file's first
`useLayoutEffect(` to be the name selection). The row was not edited; the record lives in a child, `SheetKeyboardRecord`,
drawn first inside the scrim, because React runs a child's layout effects before its parent's, so the record is still
taken before the field's `select()`, and its cleanup is the sheet leaving by any door. L14 reads that shape. (2)
`remember()` returns early when `document` has no `activeElement` key, because ten existing rows (`p903-c-roots`,
`p903-c-symbols-elsewhere`) drive the palettes' stores over a document stand-in without one; Chrome always has one, so
the running app does not move. `remember()` also keeps the first record while the surface is open (D1). The one existing
row moved on purpose is `p291-sheet-keyboard.test.ts` R26's text clause (D1), now read in `layer-keyboard.ts`'s
`giveBack` and the sheet's `sheetKeyboard.giveBack()`. Builder `probe` built §8's round; the probe's readers
(`.qo-panel`, `.qo-backdrop`, `.symbol-palette`, `.attention-backdrop`, `[role="alertdialog"]` with its
`.modal-actions .btn-secondary` and `.btn-destructive`, `.modal[aria-label="New session"]`, `.modal-scrim`,
`.ed-tab.active .ed-tab-close`, `[data-slot="sidebar"]`, `.ed-panel.ed-fill`, `.gmux-terminal-mount`, `window.__p293`)
were read against the shipped source and none moved. The probe builder found three things in its parent runs and fixed
them in the probe: tmux is asked with `-u` (under `env -i` there is no UTF-8 locale and tmux wrote the tab of
`#{session_name}\t#{pane_id}` as `_`, so no pane was read; both rounds), ⌘S is pressed while the file still holds the
keyboard, and the tab count is read with the editor brought back.

**§15 Q3 does not hold as written.** With TWO tabs really open (a file opened from Go to File is a preview tab the next
open replaces, so the spec step's XT5 had one), the PARENT already leaves the keyboard in the editor, now showing the
other file, and not on `body`. TX4 is therefore a control, read the same at both builds (the editor and the file). The ×'s
`preventDefault()` on a tab that is not the last moves nothing the parent did not already do.

**Duplicated blocks.** A scan of every changed file for ten identical lines (trimmed, blank and comment-only lines
dropped) against all of `src/` and `build/p291/` found seven windows, none in product code. The two new test files each
carried the same `strip` and `block` reader (about 20 lines): the integrator moved the block reader into the existing
shared test helper `src/shared/__tests__/source-scan.ts` as `braceBlock`, and both files now import it with that file's
`stripComments` (the house's comment blanker), so neither keeps a copy. After the move the 35 ablations of
`scratch/p2911/code/ablate.mjs`, run again over a fresh copy of HEAD, read EVERY ARM RED (22 s, load 6). The five windows
left are `p2911-layer-keyboard.test.ts`'s doubles shared with `p291-sheet-keyboard.test.ts` and
`p291-fill-keyboard.test.ts` (the element double, the store double, the `vi.mock` set, the keydown double): `vi.mock` is
hoisted and resolved per file and the doubles close over each file's own `doc`, which is why 291 copied the same blocks
from `p293-doors.test.ts`; nothing was extracted there.

**The gates** (under the history block unless said; the 1-minute load beside each):

| Command | Exit | Time | Load | Reading |
| --- | --- | --- | --- | --- |
| `npm run typecheck` | 0 | 5.5 s | 6.5 | import boundaries 0 violations over 1,529 files, no runtime cycles over 1,526 |
| `npm run build` | 0 | 69 s | 6.0 → 10.6 | `gate:electron` 203 against a floor of 203; `gate:onlyadd` PASS, today's wire EQUALS build-14; `gate:contract` byte for byte |
| `npm test` | 1 | 160 s | 10.2 → 36.2 | 26,492 passed, 13 failed, 40 skipped, 1,357 files; the 13 are in 7 main-process files, none of this phase's |
| those 7 files and `p379-secret-env.native` outside the block (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, lock slot `electron.lock`) | 1 | about 60 s | 32.5 → 56.1 | `process-table.native`, `ps.native`, `p269-env-names`, `protocol.test.ts` and `p379-secret-env.native` pass; `store-watch.native`, `p365-process.native` and `repo-watcher.native` fail 8 of 10 |
| those three watcher files at the code builder's parent copy, then at HEAD, outside the block | 1, 1 | about 30 s each | 51.2 → 30.9 | 8 of 10 fail at BOTH builds: FSEvents delivers nothing in this environment, and no file of this phase touches the watcher |
| the two new files, R26's, p261's and the three `source-scan` users under `TZ=UTC` | 0 | under 1 s | 26.4 | 76 passed |
| `npm run gate:contract` | 0 | 1.7 s | 30.2 | byte for byte |
| `npm run gate:onlyadd` | 0 | 2.2 s | 30.2 | PASS, 5 frozen sets, today's wire EQUALS build-14 |
| `node build/p291/probe-p291.mjs --grader-self-test` | 0 | 0.05 s | 30 | round 291 27 graders and 86 clauses, round 291.1 52 graders and 192 clauses |

**The app run.** `P291_ROUND=291.1 npm run probe:p291` (parent `128b8cb9` then HEAD), outside the history block under
lock slot `electron.lock`, 01:48:35 to 01:56:50: **exit 0, every arm PASS**, 495 s in all, the parent's launch 239.9 s
at load 26.3 → 54.9 and HEAD's 252.7 s at 54.9 → 54.9. Report `scratch/p2911/integrator/run1/out/probe-p291-2911.json`
(sha256 `958fe9e95e23a0c0…`), log `run1/run.log` (`a2d09c1da9f7d5ee…`).

- Every door arm read its parent column, `body` with the typed string in no session: QO1 to QO4, GS1 to GS4, EC1 to EC5,
  NS1 to NS5, TX1 to TX3, TX5 (the sidebar gone after the close), and FL1 (the keyboard in `p291-a`, the sidebar gone,
  the reopened file FILLED). The four held arms read 0 `^[` at the parent.
- At HEAD each gave the keyboard back: QO1, GS1, EC1, NS1 and TX1 the very textarea with the string in `p291-a` alone;
  QO2, GS2, EC5 and NS5 the editor with the string in the file; QO3, GS3, EC2 to EC4, NS2 to NS4, TX2 and TX3 the
  terminal and `p291-a`; the held arms QO4, GS4, EC4 and NS4 with 0 `^[` in the session. The first `focusin` after the
  closing gesture read 0.5 to 2.4 ms on the palettes, confirmations and New Session, 2.8 and 4.6 ms on TX2 and TX3, none
  on TX1 (the keyboard never left the terminal), and 5.1 to 5.9 ms on the filled closes (F3, F5, TX5, FL1), every one
  under the 100 ms bound. TX5 and FL1 read the sidebar drawn after the close, and FL1's reopened file NOT filled.
- The `same` arms read the parent's region and typed place: QO5 and GS5 the editor and the file (first `focusin` 24.9
  and 2.7 ms at HEAD, 8.3 and 2.7 ms at the parent), NS6 the new session `shell-1`, EC6 (a confirmed End) `body` and
  nowhere. NS6's first `focusin` read 274.4 ms at HEAD against 65.7 ms at the parent, printed and not graded: the change
  on that path is one `forget()` before `setOpen(false)`, and HEAD's launch ran at a 1-minute load of 55 against the
  parent's 26 to 55; the verifier reads it again.
- Every 291 control (K1 to K9, N1, S1 to S8, F1 to F5) read its 291 HEAD column at both builds; K9's ⇧⌘↩ 227.7 ms at
  HEAD, printed. TX4 read the editor and the file at both.
- RUN: main counted 1 `show` (as `showInactive`), 0 `focus`, `moveTop` and `app.focus`, 0 native popups, per build; 0
  processes naming either profile.

**Not run, and why.** `probe:sessionfocus` names `-L gmux` itself and drives the window through `GMUX_SHOT`, and
`probe:p284` launches a window with no switch against occlusion and nothing answering its focus, so it would take his
keyboard; the hard rules forbid both. smoke, smoke:t1, smoke:t3 and packaging are the main session's.

**History and leftovers.** `stat -f '%z %m' ~/.zsh_history ~/.bash_history` read `743797 1797996398` and
`23166 1790702242` before the first command and after the last, and the probe's own reading agrees. At the end CLAUDE.md's
Electron count shows only his own apps (his bare `Tortie`, pid 33001, untouched; Cursor, Chrome, Slack and Granola), no
`p291` or `p2911` socket under `/private/tmp/tmux-501/`, no process naming the integrator's scratch, all three lock slots
free. The ablation copy of HEAD was removed.

**The menus line** is §11.5's, unchanged: `Menus: none moved. Go to File…, Go to Symbol…, New Session… and End Session…
open what they opened; declining what they open now gives the keyboard back.`

**Stated, not fixed:** §12 whole (a confirmation's confirm and alternative buttons, the confirmed End among them; a file
picked in Go to File; the tab's native Close rows and Discard on the last tab; ⌘E inside the file's text; the ended
outlined pane; Catch Me Up's own leave with a held Escape), Q3 restated above (the parent already keeps the keyboard in
the editor when a tab that is not the last closes), and NS6's printed `focusin` time.

**The verifier's correction (2026-12-23), which overrides §0.1 XQ4, §3.1, §12 and §15 Q2.** Picking a file in Go to File
with Enter does NOT leave the keyboard on nothing: at both builds the pick lands in the editor and the typed string
reaches the file (the verifier's QOpick arm, first `focusin` 8.9 ms at the parent and 7.5 ms at HEAD; the integrator's
QO5 read the same). There is no defect there and Q2 is withdrawn. Q3's premise is withdrawn too (above): with two tabs
open the parent already keeps the keyboard in the editor. Q1 (a confirmed End leaves the keyboard on nothing, as today)
and Q4 (the tab menu's Close rows and Discard on a dirty last tab) stand as stated.
