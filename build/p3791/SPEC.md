# Phase 379.1 — "yeah lets make it so and then cut 0.120" — Shared Projects, Orchestrator: Start without Skip all permissions — SPEC

Written by the spec step on 2026-12-04 in `/private/var/tmp/tortie-wt/wt-p3791`, a detached worktree at origin/main
`3a493fcf` (Phase 379.1's queue entry on top of Phases 379 and 378.2 as landed). **`git diff 3a493fcf` in the worktree
must be exactly Phase 379.1's delta**, this file included. Two parents, both built by the main session, and nobody edits
or installs anything in either: `/private/var/tmp/tortie-wt/wt-p3791-parent` (`3a493fcf`, where Start refuses without the
sealed default; `scratch/p3791/main/build.log` ends `exit 0`, read by this step) and `/private/var/tmp/tortie-wt/wt-p3791-v119`
(`3e87955d`, 0.119.0, no Orchestrator, the build probe:p379's arms were written against; `build-v119.log` ends `exit 0`).

**What binds this spec, in order.** CLAUDE.md, `docs/BACKLOG.md` and `docs/method/`; then `docs/BACKLOG.md` "## Phase
379.1" whole: his answer of 4 December 2026 ("yeah lets make it so and then cut 0.120", given once he was told that a
launch default applies to every Claude Code session Tortie starts on that Mac), its four mechanism items, its proof and
its "What is NOT in this phase"; then `build/p379/SPEC.md` as landed (D18 to D22, D29 to D31, §6, §11, §16 Q6 and §As
built), moved only where this phase's charter moves it (D20, D29, Q6). His standing rulings bind: **no regression against
today** (a scenario worse than the parent is a defect: fix it or drop the part, and name which); **a person with Skip all
permissions sealed sees exactly what the parent shows them**; a phone is answered as before (no phone byte, route, hash
line or frozen set moves); just enough words; no tmux vocabulary on screen; native menus only; nothing released, tagged,
version-bumped, archived or uploaded (0.120.0 follows on his word once this lands).

| | |
| --- | --- |
| Subject | `feat(sharing): start an orchestrator with or without Skip all permissions` (the entry's) |
| First body line | `Phase 379.1: Start no longer requires Skip all permissions` (the entry's) |
| Semver | **No new item.** The commit joins Phase 379's first Added item under `## Unreleased`, whose words stay true as written (D11); the follow-up docs commit adds this commit's link after `3efdc7a0`'s. It ships in 0.120.0 |
| Lane | Build: Spec → Build (TWO builders, disjoint files: `product` and `probe`) → Integrate → Verify (Tier 3) → [Fix once → Reverify] → Commit |
| Tier | **3** (the entry's): Start creates an agent process, this phase lets it create one where the parent refused, and it rewrites the line the second person confirms before his Mac may type into their sessions. The gates, ONE app run (probe:p379 with its start arms at each Skip state, beside both parents), a per-row matrix over the Skip states, and **two independent methods: an attack** on the start's argv and on D29's confirm (§10.3), and **the parent measured** by the verifier's own harness at both trees over the same matrix (§10.4) |
| The cure | Start is never refused for the Skip default: the `orchestrator` session is created exactly as at the parent, with the person's own launch defaults, so it starts without permission prompts when they sealed Skip all permissions and asks by Claude Code's own rules otherwise. Main composes the ready sheet's one line from the very argv the create would be handed and carries it in the setup; the sheet draws it as given, so `Starts without permission prompts.` appears only when it is true and nothing about prompts appears otherwise. The line follows Launch defaults while the sheet is open, and the press names the line it showed, so main starts nothing the sheet did not describe. The refusal, its `Open Launch defaults` button and `SharedStartResult.openLaunchDefaults` go. D29's line becomes `Lets <his Mac> type into your Claude Code sessions of <name>, and do anything they can.`, true with prompts on or off. Nothing about how a session is created, Launch defaults, the danger confirm, its seal, the door, the phone, the hub or the folder moves |
| Menus | **None changes, and none is added.** The one press removed, `Open Launch defaults`, was a DOM button on the setup sheet and no menu row; Start, Review and Later stay where they are; File → Join a Shared Project…, Share Project…, a `Shared with` row's native menu (`Send Keys` among its rows) and Settings' Set up reach what they reached. CLAUDE.md's rule (a phase that adds, renames or removes a user-facing surface updates the menus) is met by naming that no menu reaches the button that goes |
| Contract | **Does not move.** `docs/audits/contract-baseline.txt` records channel names (`[ipc.invoke.channels] count=287`), storage keys (40), env names (120), smoke modes (39), the schema and bundle refusal counts: this phase adds or removes no channel, key, `GMUX_*` name, smoke mode or schema line. What moves are TYPES, which the inventory does not read: `SharedSetup.refusal` becomes `SharedSetup.line`, `sharing:start`'s request gains `lineRead`, and `SharedStartResult` loses `openLaunchDefaults` (all in `src/shared/ipc/sharing.ts`). The probe's `P379_START_PARENT_CHECKOUT` is read under `build/` alone and is not inventoried. `gate:contract` byte for byte |
| `HELPER_USER_FLOOR` | **Unchanged (201).** probe:p379 is extended and no probe is added; the spec step's harness is scratch and never committed |
| CHANGELOG | **None in the phase commit** (D11) |

## 0. The hard rules (every builder, the integrator, every verifier, the fixer, the reverifier)

The brief's rules bind whole. No commit, stage or stash anywhere; his checkout and his other repositories read only; no
`npm install` or `npm ci`, no dependency moves. Every command that starts no Electron and needs no `/bin/ps` runs under
`zsh /private/var/tmp/tortie-ops/sb.sh <dir> "<command>"` (for `npm run build`, `SB_ENV="TMPDIR=<scratch>/tmp/"`); the rest
outside it with HOME and ZDOTDIR in scratch, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TERM_SESSION_ID` and `TERM_PROGRAM`
unset, `NPM_CONFIG_UPDATE_NOTIFIER=false`, and never under `sandbox-exec`. His histories are stat'd (`stat -f '%z %m'
~/.zsh_history ~/.bash_history`) before and after every run; a move across a run of yours means start nothing for three
minutes and stat again, and report if it moved again while yours ran. No real agent, key, network, ssh, second Mac or `gh`;
the stand-ins only (probe:p379's `claude` stand-in and made-up canaries, `build/p330/tailscale-standin.mjs` behind
`GMUX_TAILSCALE_BIN`, `build/p332/dns-standin.mjs` behind `GMUX_POCKET_NAME_SERVERS`). No LaunchServices, `lsregister`,
`open` or Apple Event. `-L gmux` is named only by `build/electron-run.mjs`'s census, with `list-sessions`. End only pids you
started, each re-read by `ps -p <pid> -o command=` right before its signal, in a `finally`; never `pkill`, `killall`, a
`pgrep` pattern or a negative pid; never stop his Tortie (a bare `Tortie`, pid 802; read it again yourself), his tmux
server or his other Claude sessions. His live profile, keychain, credentials, `~/.ssh`, `~/.claude`, `~/.codex`,
`~/.gemini`, any conversation store and any crash report are never opened. Every Electron goes through
`build/electron-run.mjs` inside `build/harness-socket.mjs` with a scratch profile, HOME and socket, under a lock slot
(`zsh /private/var/tmp/tortie-ops/lock.sh try p3791-<role>`, released with `lock.sh release <slot>` in a trap or
`finally`); `uptime` before each heavy command, waiting while the one-minute load is above 150; `df -h
/System/Volumes/Data` before a build or a probe (under 8 GB free, stop and report; 17 GB at this step's start, macOS is
preparing a system update); the Electron count once at the end with CLAUDE.md's command. Scratch is
`/private/var/tmp/tortie-wt/scratch/p3791/<role>/`. **THE REPOSITORY IS PUBLIC**: "he", "the second person", no names, no
host name of his machines; every fixture name and path is invented. smoke, smoke:t1, smoke:t3 and packaging are the main
session's.

## 0.1 What the parent does, run rather than read (each binds)

The spec step drove the parent's SHIPPING setup module and setup sheet with a harness of its own (§2): p379-setup's own
world copied (a bare repository the system git made, a fake clone engine with the engine's contract, a recording session
core, Claude Code `2.1.226 (Claude Code)`, his rules `a.md` and `shapes/build.js`, two key names held), and the tree's REAL
settings store and danger seal (electron mocked with a reversible seal), confirm records, materializer and record reader.
Each state ran in a fresh process over a fresh scratch `userData`.

1. **Skip sealed by the store's own write** (`updateSettings({ launchDefaults: { claude: ['--dangerously-skip-permissions']
   } })`): `getSettings().launchDefaults.claude` answers the flag, the file holds it with a seal. `setupFor` answers
   `ready: true`, `started: false`, `refusal: null`. Start, over the version and the names `review` answered, answers `{ ok:
   true, sessionId: 'local-1', sentence: null, openLaunchDefaults: false }`; the create was handed `{ name: 'orchestrator',
   projectPath: <the clone>, agent: 'claude', extraArgs: ['--dangerously-skip-permissions'] }`; the rules version and the
   names were recorded. The sheet draws `p1 is ready`, the six rows, `Starts without permission prompts.`, then `Review`,
   `Later` and `Start` (enabled; `startMayPress` true), 34 words by this step's count (which counts `·`; §6 of
   build/p379/SPEC.md counts 33); after the press the sheet closes.
2. **A settings file written by hand, the flag and no seal**: `getSettings()` drops it (`launchDefaults.claude`
   undefined) while the file still holds it unsealed, and the store logs one warn line, `ignoring 1 setting(s) that decide
   what runs and were not set in Tortie's Settings window: claude --dangerously-skip-permissions. Set them in Settings if you
   want them.` `setupFor` answers `refusal: 'Turn on Skip all permissions for Claude Code in Launch defaults first.'`; Start
   answers `{ ok: false, sessionId: null, sentence: <that sentence>, openLaunchDefaults: true }`; nothing created, nothing
   recorded. The sheet draws the sentence where the line goes, `Open Launch defaults` where Review goes, `Later`, and
   `Start` disabled (`startMayPress` false), 44 words; after the press, the same face.
3. **Off** (no launch default at all): as 2, with no warn line.
4. **The follow**: with the module's own subscription (the default `deps.onSettings`, which is `onSettingsUpdated`), a
   ready setup with Skip off re-published exactly once when Skip was sealed (`refusal: null`) and once when it was taken off
   (the sentence again); the press after it was refused. So the parent ALREADY re-publishes the setup on every Launch
   defaults change, and the line this phase adds rides the same publish (D5).
5. **The race**: the setup drew the refusal face (Start disabled on the sheet), then Skip was sealed, then a press through
   the module's own call: the parent STARTED a session with the flag (`ok: true`, `extraArgs` holding it, both records
   written). A person could never press there at the parent, because Start is off on that face; at HEAD the off face's
   Start is on, so this race becomes reachable by a click, and D6 closes it.
6. **D29**: the parent's `giveLineOf({ from: 'mac', name: 'p1' })` answers `Lets mac type into your Claude Code sessions of
   p1. They start without permission prompts.`, 15 words.
7. **What the tree says (read).** Start refuses at `src/main/sharing/setup.ts:1476`, before anything is recorded, from
   `safeDangerSealed()` (`:843`), which asks `deps.dangerSealed()` (`:402`, `getSettings().launchDefaults.claude` holding the
   flag), while the create's argv is read separately, from `deps.launchArgs()` (`:403`, `defaultLaunchArgs('claude',
   getSettings(), …)`), and only AFTER `await core.addProject(folder)` (`:1497-1498`): two reads, one of them after an
   await. Launch defaults are cataloged presets only (`defaultLaunchArgs`, `src/shared/settings.ts:1401-1417`: the verified
   presets of the catalog, in catalog order; `sanitizeSettings` drops anything else), and Claude Code's four are
   `--dangerously-skip-permissions` (danger), `--allow-dangerously-skip-permissions` (danger: bypass offered inside the
   session, not on at start), `--permission-mode acceptEdits` and `--permission-mode plan` (`src/main/agents/flags.ts:132-
   162`). Of the four only the first starts a session without permission prompts.
8. **What reads the code this phase touches.** Tests: `p379-setup.test.ts` (S4 the refusal, S5 the sealed start, sixteen
   `startOrchestrator(` presses, the fake world's `dangerSealed`), `p379-setup-sheets.test.tsx` (V1, V2, V5),
   `p379-surfaces.test.tsx` (U4's give line and its 17 words, U7's words and main's Skip sentence), `p379-registrar.test.ts`
   (`SETUP`, `STARTED`, `NOT_STARTED`, the start cases, the give `LINE`), `p379-wayback.test.ts` (W4b's line), and
   `p3782-unchanged.test.tsx` (one setup literal holding `refusal`; Settings draws only `started`, so its fixture does not
   move). probe:p379: ST's plant and line, WB's `giveLineOf`, the self-test's 15 words. **No gate rule names `setup.ts`,
   `SetupSheet.tsx`, `startOrchestrator` or `giveLineOf`'s text** (every script under `build/` searched; only probe:p379
   does), though two read their folders whole, below. `ablation:p313` anchors two arms in `src/shared/ipc/sharing.ts`
   (SP3b on `'sharing:copyInviteLink': { req: [invite: string]; res: boolean };`, SP3c on `  handle: string;\n  project:
   string;`), and its `orchestrator` check runs `p379-wayback.test.ts` and `p379-registrar.test.ts`. `src/renderer/settings/**` is read whole by `conformance:machines`
   (132, 134); `sharing-copy.ts`, `SharedProjectsSection.tsx` and `lazy-modals.tsx` by `conformance:pocket` RA1 to RA3;
   `src/main/sharing/**` by `conformance:pocket` and `gate:sharedfolder`. `conformance:agents`' trigger paths hold none of
   this phase's files.
9. **Both parents' builds** end `exit 0` (read). The worktree and the parent read clean (`git status --short` empty)
   before and after every run of this step.

## 1. The answer first

Start no longer asks for the Skip default: main drops the refusal and hands the create what the parent handed it, the
person's own launch defaults, by bare name, in the clone's folder (D1), and the refusal's sentence, button and flag go
(D2). Main reads the launch argv through one guarded reader and composes the ready line from it, `Starts without
permission prompts.` exactly when that argv holds `--dangerously-skip-permissions`, null otherwise; the setup carries it as
`SharedSetup.line` in place of `refusal`, and the sheet draws it as given (D3) and says nothing about prompts when it is
null (D4). The line follows Launch defaults while the sheet is open on the publish the parent already makes on
`onSettingsUpdated` (D5). The press names the line it showed; main reads the argv ONCE at the press, before anything is
recorded, and when the line it would compose differs from the line the press names it re-sends the setup and answers no
sentence, recording and starting nothing, and otherwise hands the create that same argv (D6). With Skip sealed every face
and press is the parent's, byte for byte (D7). D29's line becomes `Lets <his Mac> type into your Claude Code sessions of
<name>, and do anything they can.`, 15 words, compared whole as now (D8). The CHANGELOG item stays true (D11). The app run
adds four arms to probe:p379 beside a second parent (§8).

## 2. What the spec step ran

Every command ran under the history block; nothing launched an Electron, so no lock slot was taken. The harness is in
`/private/var/tmp/tortie-wt/scratch/p3791/spec/harness/` (scratch, never committed): `state.test.ts` (sha256 `b73b7789…7e62`,
one Skip state per process, named by `P3791_STATE`), `sheet.test.ts` (`65aac543…612b`: the tree's own `SetupSheetView`
over each state's recorded setup and answer, before and after the press, and the tree's own `giveLineOf`), and
`vitest.config.mjs` (`acbd46e6…90de`: root the parent, its cache under this step's scratch, so nothing was written into the
parent), run by the parent's vitest 4.1.10 through a `node_modules` link to the parent's. The readings are in `out/`:
`wt-p3791-parent-{sealed,hand,off,follow,race}.json` (`5c7e0f69…307a`, `92b2dced…f8db4`, `6b29951f…f4ff`,
`6d581db9…dd5b`, `487cfd78…dd78`) and `wt-p3791-parent-sheets.json` (`e558ea07…4d9b`).

| # | Command | Exit | Numbers | Time, load |
| --- | --- | --- | --- | --- |
| 1 | `uptime`, `df -h /System/Volumes/Data`, `stat`, `git log`, `git status` | 0 | histories `741062 1796317348` and `23166 1790702242`; 17 GiB free; the worktree clean at `3a493fcf` | load 4.7 |
| 2 | reads (`sed`, `grep`, `cat`, `wc`) over every file of §0.1 item 8, the backlog entry, `docs/method/`, build/p379, p3781 and p3782 specs, both build logs | 0 | both build logs end `exit 0` | — |
| 3 | the harness, `P3791_STATE=off`, then `hand`, then `sealed` (first pass) | 0, 0, 0 | §0.1 items 1 to 3 | 1.0 s each, load 3.9 to 4.1 |
| 4 | `sheet` (first pass) | 0 | the faces of §0.1 items 1 to 3, item 6 | 0.5 s, load 4.1 |
| 5 | `follow`, `race` | 0, 0 | §0.1 items 4 and 5 | 1.1 s each, load 3.7 |
| 6 | every state and `sheet` again with the final harness (the hashes above) | 0 × 6 | the same readings; the sheet file byte for byte the first pass's | 0.4 to 1.0 s each, load 2.4 |
| 7 | `git status --short` in the parent and the worktree; the parent's `node_modules` for a `.vite` or `.vitest` folder | 0 | both clean; none | — |

**His histories** read `741062 1796317348` and `23166 1790702242` at every reading, before and after each run.

## 3. The decisions

| # | Decision | Why | From | Red without it |
| --- | --- | --- | --- | --- |
| D1 | **Start is never refused for the Skip default, and the create does not move.** `startOnce` loses `if (!safeDangerSealed()) return refused(SETUP_START_NEEDS_SKIP, true);` and hands `core.createSession` exactly what the parent handed it: `{ name: 'orchestrator', projectPath, agent: 'claude' }` plus `extraArgs` (the person's own launch defaults as argv tokens) only when non-empty and `capture: true` only when their capture default says so, launched by bare name in the clone's folder by the create's own rules. Sealed Skip puts the flag in the argv and the session starts without prompts; otherwise Claude Code asks by its own rules. A hand-edited flag with no seal is dropped by `getSettings` exactly as at the parent, so it reads as off | his answer; the entry's mechanism 1; §0.1 items 1 to 3 | the entry | SK1, SK2 (both refused at the parent); probe SO, SH |
| D2 | **Everything that drew the refusal goes.** `SETUP_START_NEEDS_SKIP`; the sheet's `Open Launch defaults` button, `BTN_OPEN_LAUNCH_DEFAULTS` and `openLaunchDefaults()`; the `openLaunchDefaults` and `onOpenLaunchDefaults` props of `SetupSheetViewProps` and `SetupSheet`; `SharedProjectsSection`'s `onOpenLaunchDefaults` prop and its pass-through to the setup sheet; `SettingsApp`'s `onOpenLaunchDefaults={() => setSection('launch-defaults')}`; `SharedStartResult.openLaunchDefaults`. **Kept, untouched:** `settingsSectionOf`'s `launch-defaults` word and `SettingsOpenSection` (`src/main/settings/window.ts:47`, `src/shared/ipc/app.ts:420`), whose comments read as the word's history, because the entry puts them out of scope and `probe:p3782` DL and `p362-settings-quitting.test.ts:151` still drive the word. **The contract**: types only, the inventory byte for byte. **The preload**: `start: (input) => invoke('sharing:start', input)` passes the input through and its type follows the bridge type, so `src/preload/sharing.ts` is not edited. **The two mounts**: `src/renderer/app/lazy-modals.tsx:147-150` passes no opener today and is not edited; the Settings mount (`SharedProjectsSection.tsx:819-830`) drops its prop | the only refusal that sent a person to Launch defaults is gone; a sentence nothing says, a button nothing draws and a field that is always false are dead branches a later round could wake | the brief's (1) | SK7, SQ1, U7 |
| D3 | **The ready line is main's, composed from the argv the create would be handed.** `setup.ts` declares `SETUP_STARTS_WITHOUT_PROMPTS = 'Starts without permission prompts.'` (moved byte for byte from the renderer's `STARTS_WITHOUT_PROMPTS`, which goes) and a pure exported `startLineOf(args: readonly string[]): string \| null` (the line exactly when `args` holds `SETUP_SKIP_FLAG`, null otherwise). `setupOf` answers `line: ready && !run.started ? startLineOf(argsNow() ?? []) : null`. `SharedSetup.line: string \| null` replaces `SharedSetup.refusal`, whose one non-null value was the Skip sentence. The `dangerSealed` dep and `safeDangerSealed` go: the line, the compare (D6) and the create read one thing, `deps.launchArgs()`, through one guarded reader `argsNow()` (a copy of the array, or null when the read throws). The sheet draws `setup.line` where it drew the constant (`<p className="phone-line" data-setup-line="">`) and composes nothing. **Moved by the fix round (§As built, "The fix round"):** the line is composed by `lineFor` from Claude Code's own launch tokens (the compiled row's, none, or the person's agents.json row once confirmed, the dep `claudeRowArgs`) and the launch defaults, because the create adds the row's tokens itself; the create is still handed the launch defaults alone | "drawn only when it is true of the session Start makes": the argv IS the session's. The parent's `dangerSealed` read `launchDefaults.claude`, which can hold the flag while `defaultLaunchArgs` drops it (a preset no longer verified); the line must never claim what the argv does not hold | the brief's (2); §0.1 item 7 | SK1, SK3, V1, UF1 to UF7; probe SO, SH, SE |
| D4 | **Nothing about prompts otherwise.** With `line: null` the ready face is the title, the six rows, `Review`, `Later` and `Start`. Weighed and refused: `Asks for permission.` and `Asks by Claude Code's own rules.` The first is false when the person's own Claude Code settings, or the project's own `.claude/settings.json` in his code, allow everything, and Tortie reads neither; the second is true in every case and tells a person nothing they can act on | just enough words; a line about prompts that is not true in every case is worse than none | the brief's (2) | SK1, V1 (no `data-setup-line` with `line: null`) |
| D5 | **It follows Launch defaults while the sheet is open**, on the event the parent already re-publishes on (§0.1 item 4): every write through `settings:set` (the Settings window's Launch defaults toggle saves that way, after its danger confirm) runs `updateSettings`, which calls `onSettingsUpdated`'s listeners (`src/main/settings/store.ts:1583-1596`); `setup.ts` subscribes once (`ensureSubscriptions`, `deps.onSettings`, `:451-469`) and publishes every run; a run whose setup moved goes to every window as `sharing:setup` (`EVT_SHARING_SETUP`, `broadcastSharing`, `src/main/sharing/ipc.ts:529`); the sheet's `onSetup` replaces its setup and clears a press's refusal (`SetupSheet.tsx:292-297`). No wiring moves; only what the publish carries | the entry's mechanism 2, "the line follows the setting while the sheet is open" | the entry | SK4; probe SO (both flips) |
| D6 | **A press never starts a session the sheet did not describe.** The press carries what the sheet showed: `sharing:start` gains `lineRead: string \| null`, the `line` of the setup the sheet holds, and `SetupSheet`'s press sends exactly `{ joinId, versionRead: review.version, namesRead: review.keyNames ?? [], lineRead: setup.line }`. In `startOnce`, where the Skip check stood (after the ready test, before anything is recorded): `const args = argsNow(); if (args === null) return refused(null);` then, when `input.lineRead !== startLineOf(args)`, `publish(run)` (a no-op when the sheet already holds the setup, a fresh `sharing:setup` when it does not) and `{ ok: false, sessionId: null, sentence: null }`, recording, materializing and starting nothing. Otherwise everything runs as at the parent and the create is handed `args` itself: the read after `await core.addProject` (`:1498`) goes. The registrar (`src/main/sharing/ipc.ts`) hands `lineRead` on when it is `null` or a string of at most `SHARE_START_LINE_MAX_CHARS` (256, exported beside `SHARE_GIVE_LINE_MAX_CHARS`) and answers `notStarted()` otherwise, a missing `lineRead` among them; the port's and the bridge's `start` input types gain the field. **No sentence on a mismatch**: the publish moves the line on the face at that moment, which is the whole message; a sentence would take the line's place on the ready face, so the next press would start a session the face was not showing. With no sentence the face always shows the line the next press will carry, whichever order the event and the answer arrive in. **Both directions are refused**: a session with prompts that the sheet said would have none is a session it did not describe too. **`lineRead` can only refuse a press, never widen one**: the argv is main's alone, read from the person's sealed settings, so a window that sends the line without the seal behind it starts nothing. **Moved by the fix round (§As built, "The fix round"):** main asks for the line twice, at the press and again after the project add's wait, right before the create, which is handed that LATER read (the parent's own second read, kept now that it is compared); a line that moved between them refuses with no sentence and re-sends, so a Skip taken off during the wait never makes a session with the flag. And a press while one runs, or once a press of this process started the session, is answered with that session only when it names that press's line (`Run.startLine`), refused with no sentence and re-sent otherwise | §0.1 item 5: at HEAD the off face's Start is pressable, so the parent's unguarded race becomes a click; versionRead and namesRead are the house's way (refusal 8), and one read of the argv removes the parent's second read after an await | the brief's (2); the entry's "a press never starts a session the sheet did not describe" | SK5 (both ways), SK6 (a toggle while the create waits), R-start rows, SQ2; probe SO |
| D7 | **With Skip sealed, every face and press is the parent's.** The setting-up face, the ready face before and after Review answered, reviewing, busy, and refused by `<his Mac> changed a rule.` or `<his Mac> sent 2 new keys.`: byte for byte the parent's markup, held by a fixture recorded from the untouched tree FIRST (UF1 to UF7); in the app run, SE holds HEAD's sealed face and argv flags to the parent's. The press differs on the wire by one field and in nothing a person does | his standing ruling | the brief | UF1 to UF7; probe SE |
| D8 | **D29's new line: `Lets <his Mac> type into your Claude Code sessions of <name>, and do anything they can.`** Weighed (one-word names): the parent's line, 15 words, false once prompts can be on; candidate A, `… of <name>. It can then do anything they can.`, 17 words, true either way, says what the grant reaches, its `It` read first against the project's name just before it; candidate B, `… of <name>, answers to their questions included.`, 15 words, true either way, but names a mechanism and not the reach, and says least where the risk is greatest (with prompts off a session asks no permission question, and a Mac that types can still run any command through it); **decided C: A's fact in B's length**, one sentence, no pronoun that can be read as the project, 15 words like the parent's, so the raise face stays 17 words with Cancel and Allow. Typing includes answering a session's questions, changing its mode and running a command through it, so "do anything they can" is true with prompts on or off. `giveLineOf` composes it; `proposeGive`, `confirmGive`'s whole-line compare and `lowerGive` do not change. A grant given over the parent's line stands: the level is the record and the line is never stored (D29), and it was given while every orchestrator started without prompts, the wider case | the entry's mechanism 3; "the fewest words, counted" among lines that say what the grant reaches | the brief's (3) | W4b, U4, the registrar's `LINE`; probe WB |
| D9 | **Words** (§5): one constant moves from the renderer to main unchanged; two are deleted; D29's line is rewritten at the same length. No new word is drawn on any face | just enough words | — | U7, V1 |
| D10 | **The app run** extends probe:p379 (§8): ST's clauses unchanged; SO, SH, SP and SE added; WB's raise reads the new line and refuses the old one; PH gains a point after the start arms; RUN covers the new copies. `P379_PARENT_CHECKOUT` stays 0.119.0 for every arm written against it, and a second variable names this phase's parent for SP | the entry's proof, run rather than read | the brief's (5) | the graders' self-test; the run itself |
| D11 | **Phase 379's first CHANGELOG item stays true as written**: "…clones its code and starts its own Claude Code orchestrator with one press…" never named Skip all permissions, and once Start no longer needs it the item says what a person can do and hits no limit it omits. No clause changes. The phase commit does not touch `CHANGELOG.md`; the follow-up docs commit appends this commit's link after `3efdc7a0`'s on that item, in the same shape (a comma, a space, the eight-character hash in a code span linked to its commit page), with no full stop before it. The second Added item ("…type into them once its owner allows it") is true too and gets no link, because this commit changes no claim of it | the house's style: an item says what a person can do and the limit they will hit, in one clause | the brief's (4); CLAUDE.md "Release notes" | the integrator's read of the item against the as-built run |
| D12 | **build/p379/SPEC.md is marked, by the integrator**: the D20 row ends with `**Moved by Phase 379.1 (build/p3791/SPEC.md D1 to D7):**` and one clause saying what holds now (Start is never refused for the Skip default; the line is drawn only when the argv holds the flag; the press names it), and the D29 row with `**Moved by Phase 379.1 (build/p3791/SPEC.md D8):**` and D8's line; §6's "Ready sheet", "You give raise" and "Start refused" rows, §9.1's S4 and V5, and §16 Q6 each get the matching mark. Research 147 (line 1394) is a record of what was found and is not edited | the entry's mechanism 4 | the entry | — |
| D13 | **Stated, not fixed.** (a) Claude Code's own rules: the person's own Claude Code settings and the project's own `.claude/settings.json` (his code, cloned) can allow tools or set a permission mode; they are Claude Code's, Tortie reads and writes neither, here or at the parent, and nothing from the shared folder, the hub or the rules reaches the argv (§10.3 attacks it). (b) A Claude Code setting of the person's, or of their organisation's, that turns bypass mode off would make the sealed line untrue; the parent draws the same line in the same case. (c) `--allow-dangerously-skip-permissions` sealed without Skip: the session starts with prompts and no line, and anyone typing into it, his Mac after D29's grant among them, can switch it to bypass; D8's line covers that. (d) A grant over the parent's line stands (D8). (e) A mismatched press says nothing; the line moving on the face is its message (D6). (f) The orchestrator's later restore or Restart replays its recorded argv, the house's rule for every session: sealing or unsealing Skip after Start changes nothing for that session. (g) A setup published before the keystore can open the seal (`getSettings` answers unsealed then and asks again later; not seen in practice, because the setup reads settings after `ready`) draws no line for a sealed person until its next publish, and a press in that moment is refused and re-publishes (D6), where the parent drew its refusal. **The fix round adds (h) to (m) (§As built, "The fix round")** | each a choice said so a later round decides it on purpose | — | — |

## 4. The design, file by file (builder `product`)

- **`src/main/sharing/setup.ts`**: D1, D3, D6. `SETUP_START_NEEDS_SKIP` deleted; `SETUP_STARTS_WITHOUT_PROMPTS` and
  `startLineOf` added beside `SETUP_SKIP_FLAG` (which stays); `SetupDeps.dangerSealed`, its default and
  `safeDangerSealed` deleted; one guarded `argsNow(): string[] | null` over `deps.launchArgs()`; `setupOf`'s `line`;
  `startOrchestrator`'s and `startOnce`'s input `{ versionRead, namesRead, lineRead }`; `startOnce` as D6 says, its
  `refused` helper taking one argument and every answer exactly `{ ok, sessionId, sentence }`. The header's "## Start
  (D20)" paragraph rewritten for this phase (one paragraph: never refused for the Skip default; the line from the argv; the
  press names the line; one read). Every log line stays a reason word: on a mismatch, `info` "the launch defaults moved
  since the sheet read them", never a flag or a path.
- **`src/main/sharing/ipc.ts`**: D6. `SHARE_START_LINE_MAX_CHARS = 256` exported beside `SHARE_GIVE_LINE_MAX_CHARS`; the
  `sharing:start` handler reads `lineRead` and refuses as D6 says; `SharingOrchestratorPort.start`'s input gains
  `lineRead: string | null`; `notStarted()` answers `{ ok: false, sessionId: null, sentence: null }`. `NO_DOOR` and every
  other line untouched (RA3 holds `NO_DOOR` equal to `SHARE_NEEDS_DOOR`).
- **`src/main/sharing/wayback-door.ts`**: D8. `giveLineOf`'s text and its doc comment; the header's "## The second
  person's grant (D29)" sentence that gives the reason ("because a write into an agent whose permission prompts are off can
  run any command") becomes "because a Mac that may type into a session can make it do anything it can, prompts on or off".
  Nothing else in the file moves (WB1 to WB7, DS1, DS3 and the `ablation:p313` anchors read it).
- **`src/shared/ipc/sharing.ts`**: `SharedSetup`'s `refusal` replaced by `line: string | null` with its doc comment (the
  ready sheet's one line about the session Start would make, `Starts without permission prompts.` when the person's own
  launch defaults turn Claude Code's prompts off, null otherwise, while the setup runs and once it started);
  `SharedStartResult` loses `openLaunchDefaults` (its comment: `sentence` is the refusal when there is one, null when there
  is nothing to say); `'sharing:start'`'s `req` and the bridge's `start` input gain `lineRead: string | null` with one line
  of doc each. **SP3b's and SP3c's anchor lines stay byte for byte.**
- **`src/renderer/sharing/SetupSheet.tsx`**: D2, D3, D6. The ready face draws `props.refused` when a press was refused,
  else `setup.line` when it is not null, else nothing; Review is always the left button; `startMayPress({ setup, review,
  busy })`; `SetupSheetViewProps` without `openLaunchDefaults` and `onOpenLaunchDefaults`; `openLaunchDefaults()` deleted;
  `SetupSheet`'s props `{ joinId, onClose }`; its `refused` state the sentence alone; the press as D6 says; after any refused
  answer the review is read again. The header's TWO FACES paragraph rewritten (the line is main's and drawn only when true;
  no Open Launch defaults). No JSX text (V1's rule), no colour literal, no store.
- **`src/renderer/sharing/sharing-copy.ts`**: `STARTS_WITHOUT_PROMPTS` and `BTN_OPEN_LAUNCH_DEFAULTS` deleted; the header's
  "MAIN OWNS" list names `the ready line (SharedSetup.line)` where it named `Start's refusal`. No word with `phone` (RA3).
- **`src/renderer/settings/SharedProjectsSection.tsx`**: `onOpenLaunchDefaults` leaves the section's props and the setup
  sheet's mount; the header's quoted D29 line (`:68-73`) becomes D8's, and the props comment (`:543-549`) loses its D20
  sentence. Nothing drawn moves (U2 of `p3782-unchanged` holds the page byte for byte).
- **`src/renderer/settings/SettingsApp.tsx`**: `{section === 'shared-projects' ? <SharedProjectsSection /> : null}`,
  nothing else.
- **Not edited, named**: `src/preload/sharing.ts`, `src/main/capabilities.ts` (`start: (input) => startOrchestrator(input)`;
  the type flows), `src/renderer/app/lazy-modals.tsx`, `src/main/settings/window.ts`, `src/shared/ipc/app.ts`,
  `src/main/settings/store.ts`, `src/main/agents/flags.ts`, everything under `src/main/pocket/` and `src/main/tmux/`.

**The hooks and fields the probe reads** (fixed here, so the two builders agree): the sheet root
`[data-sharing-sheet="setup"]` with `data-setup-face` `ready` or `setting-up`; the line `[data-setup-line]`, present
exactly when `setup.line !== null` and no press was refused; a press refusal `[data-setup-refusal]`; Start
`button[data-sharing-press="start"]`; no button whose text is `Open Launch defaults`. `sharing:setup` answers `line`
(string or null) and no `refusal`; `sharing:start` takes `{ joinId, versionRead, namesRead, lineRead }` and answers `{ ok,
sessionId, sentence }`.

## 5. The words

| Word | Where | Count |
| --- | --- | --- |
| `Starts without permission prompts.` | the ready sheet, only when the argv Start would hand holds `--dangerously-skip-permissions` (main's `SharedSetup.line`, declared once in `setup.ts`) | 4, unchanged |
| `Lets <his Mac> type into your Claude Code sessions of <name>, and do anything they can.` | the You give raise (main's `giveLineOf`) | 15 with one-word names, as the parent's |
| deleted | `Turn on Skip all permissions for Claude Code in Launch defaults first.` and `Open Launch defaults` | the 15 words of §6's "Start refused" row |

**Each face at rest**: the ready sheet with Skip sealed is the parent's (§6 of build/p379/SPEC.md counts 33); with Skip off
or a hand-edited flag it is that face less the line, 4 words fewer, where the parent drew the refusal face, 10 words more
than its sealed face; the You give raise reads 17 (the line, Cancel, Allow), as the parent's.

## 6. The rows (builder `product`)

Every title BEGINS with its row id; each new or moved row is shown red under its own ablation (the builder's, each file
restored by sha256 after), named in the report. **First, before any code changes**, the builder writes
`p3791-ready-face.test.tsx` and generates its fixture from the untouched worktree (which is the parent's code), records the
fixture's sha256 and those of `SetupSheet.tsx` and `RuleSheet.tsx` it was rendered from, and runs it green; only then does
code change. The fixture is written only when `P3791_WRITE_FACE=<path outside the repository>` names one, never in a battery.

| Row | File | Holds | Red without it |
| --- | --- | --- | --- |
| SK1 | `src/main/sharing/__tests__/p379-setup.test.ts` | off (no settings file): the ready setup's `line` is null and it has no `refusal` key; ONE press over the review's version and names with `lineRead: null` records the rules and the names, writes the rules, and creates ONE session `{ name: 'orchestrator', projectPath: <clone>, agent: 'claude' }` with no `extraArgs` and no `capture`; two presses at once and one after answer that session | the parent's refusal |
| SK2 | same (S4 rewritten) | a settings file written by hand with the flag and no seal: `getSettings()` drops it and the store logs its one warn line, the file still holds it unsealed; `line` null; Start creates one session with no `extraArgs` | the parent's refusal |
| SK3 | same (S5 extended) | sealed by `updateSettings`: `line === SETUP_STARTS_WITHOUT_PROMPTS === 'Starts without permission prompts.'`; Start with that `lineRead` creates with `extraArgs: ['--dangerously-skip-permissions']` (S5's own assertions kept); `line` null before the setup is ready and once it started; `startLineOf` answers the line for an argv holding the flag among others and null for `[]`, `['--allow-dangerously-skip-permissions']` and `['--permission-mode', 'acceptEdits']`; a world whose `launchArgs` answers `[]` while the store holds Skip sealed gives `line: null` (the line is the argv's, never `launchDefaults`') | (a) a line drawn whenever ready (SK1 red), (b) a line read from `launchDefaults` rather than the argv |
| SK4 | same | the module's own subscription (the default `deps.onSettings`, the real `onSettingsUpdated` production uses, as this step's follow state ran it): a ready setup with Skip off published `line: null`; sealing Skip publishes exactly one more setup, holding the line; taking it off one more, null; nothing recorded or created | a setup that does not read the argv at each publish |
| SK5 | same | drawn off, then sealed (a world whose `onSettings` does NOT re-publish, so D6's own publish is what is read): a press with `lineRead: null` answers exactly `{ ok: false, sessionId: null, sentence: null }`, no `shared-rules:` or `shared-keys:` record, no `.tortie-shared` in the clone, no session, and one more setup published, holding the line; the reverse (drawn sealed, taken off, pressed with the line) likewise with `line: null` published; then a press naming the line main holds starts ONE session whose `extraArgs` match it | (a) the compare removed: a session without prompts from an off face, (b) the publish removed |
| SK6 | same | one read: a `FakeCore` whose `addProject` waits on a promise the test holds; drawn sealed, pressed with the line, Skip taken off during the wait, released: the session is created WITH the flag; drawn off, pressed with null, Skip sealed during the wait: created with no `extraArgs`. **Moved by the fix round:** both toggles during the wait refuse with no sentence, create nothing and re-send the setup holding the line of now, after which a press over it starts that session; a change that keeps the line (Auto-accept edits added beside Skip) reaches the session, the later read; red without the read after the wait, or with the create handed the press's read | the argv read again after the await (the parent's `:1498`) |
| SK7 | same | `setup.ts` exports no `SETUP_START_NEEDS_SKIP`; every answer of `startOrchestrator` in this file has exactly the keys `ok`, `sessionId`, `sentence`; no file under `src/` outside a `__tests__` folder holds `Turn on Skip all permissions for Claude Code in Launch defaults first.` | the export, the field or the sentence kept |
| — | same | every existing press passes `lineRead` (a helper reading `now().line`); the fake world drops `dangerSealed` and keeps `launchArgs: () => ['--dangerously-skip-permissions']`, so S5 to S9 read as before | — (moved to the new truth) |
| R-start | `src/main/sharing/__tests__/p379-registrar.test.ts` | `SETUP` with `line: null`; `STARTED` and `NOT_STARTED` without `openLaunchDefaults`; `{ joinId, versionRead, namesRead, lineRead: 'Starts without permission prompts.' }` and `lineRead: null` reach the port with exactly those four keys; a missing `lineRead`, `42`, `{}` and a string of 257 characters answer `NOT_STARTED` with no call; `LINE` is D8's line | the registrar dropping or not checking `lineRead` |
| W4b | `src/main/sharing/__tests__/p379-wayback.test.ts` | `proposeGive` answers D8's line; `confirmGive` over the PARENT's line (`… They start without permission prompts.`) answers false and the level stays `read`; over D8's line, true | `giveLineOf` unchanged |
| V1 | `src/renderer/sharing/__tests__/p379-setup-sheets.test.tsx` | the ready face with `line: 'Starts without permission prompts.'` draws it in `data-setup-line`; with `line: null` it draws no `data-setup-line` and no `data-setup-refusal`, and `Review`, `Later`, `Start`, exactly 4 words fewer than the sealed face; fixtures carry `line` where they carried `refusal` | the constant drawn whatever main says |
| V2 | same | `startMayPress` takes `{ setup, review, busy }`; the off face's Start is enabled once main's review answered and off before | — (moved) |
| SQ1 | same (V5 rewritten) | no face draws `Open Launch defaults`; `SetupSheet.tsx`'s code names none of `onOpenLaunchDefaults`, `openLaunchDefaults`, `BTN_OPEN_LAUNCH_DEFAULTS`, `openSettings`; `sharing-copy.ts` exports neither `BTN_OPEN_LAUNCH_DEFAULTS` nor `STARTS_WITHOUT_PROMPTS`; a press refusal (main's sentence) takes the line's place and keeps Review (V5's third case, kept) | the button or its prop kept |
| SQ2 | same | the press names what the sheet held: `SetupSheet.tsx`'s call is exactly `api.start({ joinId, versionRead: review.version, namesRead: review.keyNames ?? [], lineRead: setup.line })`, read as text the way U4 reads the give press | a press without `lineRead`, or with a constant |
| UF1 to UF7 | `src/renderer/sharing/__tests__/p3791-ready-face.test.tsx` (new) and `__tests__/fixtures/p3791-ready-face.json` (new) | with Skip sealed, HEAD's `SetupSheetView` markup equals the fixture recorded from the untouched tree, byte for byte: UF1 setting up (Code running at 62 %), UF2 ready before the review answered, UF3 ready, UF4 reviewing (the rules and the names drawn), UF5 busy, UF6 refused `<mac> changed a rule.`, UF7 refused `<mac> sent 2 new keys.`. One file renders under both trees: each setup carries both `refusal: null` and `line: 'Starts without permission prompts.'` through a cast, and the props carry both trees' fields (`openLaunchDefaults: false`, `onOpenLaunchDefaults: noop` beside HEAD's); vitest does not type-check and the cast keeps `tsc` quiet | any drift of a sealed face |
| U4 | `src/renderer/sharing/__tests__/p379-surfaces.test.tsx` | the raise draws D8's line, Cancel, Allow: 17 words, the line's words exactly as composed | the parent's line |
| U7 | same | `WORDS` without `STARTS_WITHOUT_PROMPTS` and `BTN_OPEN_LAUNCH_DEFAULTS`; main's sentences: `setup.ts` holds `'Starts without permission prompts.'` once and no Skip sentence; `wayback-door.ts`'s `giveLineOf` composes D8's line | the words kept in the renderer |
| — | `src/renderer/settings/__tests__/p3782-unchanged.test.tsx` | the joined setups literal carries `line: null` where it carried `refusal: null`; its fixture stays byte for byte | — (moved) |

Any other existing row whose expectation moves is edited only to the new truth and named in the report.

## 7. Gates that read this phase's files

No gate rule is added or moved. `conformance:pocket` (RA1 to RA3 read `sharing-copy.ts`, `SharedProjectsSection.tsx` and
`lazy-modals.tsx`; the WB and DS rules read `wayback-door.ts`), `conformance:pocket:hostile`, `conformance:machines` (132,
134 over `src/renderer/settings/**`) and `gate:sharedfolder` (inside `npm run build`, over `src/main/sharing/**`) must read
green unchanged. `ablation:p313` is not run: no arm's anchor moves (SP3b and SP3c stay byte for byte, §4) and its
`orchestrator` check runs `p379-wayback` and `p379-registrar`, whose rows move only their expected words.
`conformance:agents` is not triggered: the phase touches none of its paths, and the create's input from `setup.ts` keeps
its shape (§10.2 reads it from the stand-in's own argv).

## 8. The probe (builder `probe`): `build/p379/probe-p379.mjs`, `probe:p379`

`package.json`'s `probe:p379` line does not change. VERIFIERS and the integrator run it, under the lock, outside the history
block; the builder runs `--grader-self-test`, `--preflight` and `--list-graders` (with `node`, never through `npm run`,
which hands the flag to the harness wrapper) and may develop against the parent's SP arm under the lock, saying so. Exit
0 when every arm passed, 1 when one failed, 2 when it could not run or an arm could not be read, which is never a pass.

**Its parents.** `P379_PARENT_CHECKOUT` stays a built `3e87955d` (0.119.0, `wt-p3791-v119`) for PA and WL's parent
joiner, which read a build with no Orchestrator. **New: `P379_START_PARENT_CHECKOUT`**, a built `3a493fcf`
(`wt-p3791-parent`), for SP; `START_SNAPSHOT = '3a493fcf'` beside `SNAPSHOT`. The preflight refuses (exit 2) when SP or SE
is asked and the variable is unset, the checkout lacks `out/main/index.js` or `node_modules/electron/dist`, its `out/` is
older than its sources, or its `src/main/sharing/setup.ts` does not hold `Turn on Skip all permissions for Claude Code in
Launch defaults first.` (a build where Start refuses without the sealed default).

**Three more copies**, each of role `joiner` (so `launch()` hands it the dial relay, `GIT_SSL_CAINFO` and the preload) with
its own profile, HOME and ZDOTDIR, short TMPDIR and TMUX_TMPDIR, and socket, the socket named as its one launch's
`tmuxSocket` (the helper's census around it; its teardown ends that server): `skipoff` (`<run>/skipoff-profile`, socket
`gmux-p379f…`), `handedit` (`<run>/handedit-profile`, `gmux-p379h…`) and `startparent` (`<run>/startparent-profile`,
`gmux-p379q…`). The prefix refusal holds over all five profiles. Each carries the joiner's own Tailscale and DNS stand-ins
(its door is never on) and clones into `<its home>/p1`. They run ONE AT A TIME, after RM and the owner's SEC readings,
inside the owner's last launch, in the order SP, SO, SH, with nothing else moving the hub between them (no take, release or
rules edit), so SE compares two faces over one hub state. The relay is in its ordinary mode (IL's half-close pass off).

**Each start arm's drive.** The owner makes a fresh Orchestrator link through its own channels (`proposeShare(P1,
'orchestrator')`, then `confirmShare` over the draft's details, line and hash), never printed, its secret added to the run's
searched secrets; the copy launches; the page kit; the link emitted as `open-url` in its main through the inspector; Join
pressed 600 ms after the sheet drew; the setup to every row Start needs done (Keys stays `waiting for p379-owner`: no keys
are sent to these Macs); the faces read with the kit's `sheet('setup')`; settings planted through main's own `settings:set`
handler exactly as ST plants them; presses through `pressIn('setup', 'start')`; the session from `sessions()`, its argv from
the launch logger's line tied by the stand-in hello's `runnerPid`; `sharing:setup` read through the channel; the press's
`lineRead` from the joiner preload's invoke recorder, which since this phase keeps each `sharing:start` request's
`lineRead` (a string, null, or absent) and no other field.

| Arm | Launch | Graded on |
| --- | --- | --- |
| SO | `skipoff` at HEAD, no settings file | (1) the ready face with Skip off: no `[data-setup-line]`, no `[data-setup-refusal]`, no `Open Launch defaults`; Review, Later and Start, Start enabled once Review answered; words at most `WORDS.ready`; (2) `sharing:setup`'s `line` null; (3) the line follows: Skip sealed by the store's own write, the line drawn as `STARTS_LINE` within 5 s with no reopen and Start still enabled (that face kept for SE); taken off (`launchDefaults: { claude: [] }`), gone within 5 s; (4) Start, the sheet's own press, made ONE session named `orchestrator` in its clone; (5) the stand-in's own argv holds none of `--dangerously-skip-permissions`, `--allow-dangerously-skip-permissions`, `--permission-mode`; (6) the press carried `lineRead: null`; (7) only Join and Start were pressed |
| SH | `handedit` at HEAD; before its launch this file writes its profile's `settings.json` as `{"version":1,"settings":{"launchDefaults":{"claude":["--dangerously-skip-permissions"]}}}` with no `dangerSeal` | (1) `settings:get` answers no `--dangerously-skip-permissions` while the file still holds it with no seal; (2) SO's (1) and (2); (3) ONE session whose argv holds no skip flag, in its clone; (4) only Join and Start pressed. Printed, not graded: the store's warn line in `app.log` |
| SP | `startparent` at the start parent | (1) the parent's ready face draws `Turn on Skip all permissions for Claude Code in Launch defaults first.` and `Open Launch defaults`, Start disabled (`pressIn` answers false); (2) the parent's own `sharing:start`, asked from its window over its review's version and names, answers `{ ok: false, sessionId: null, sentence: <that sentence>, openLaunchDefaults: true }`, and no session and no stand-in launch follow within 10 s; (3) Skip sealed by the store's own write, the parent's face follows: the sentence and Open Launch defaults gone, the line, Review, Start enabled (kept for SE); (4) Start then made ONE session whose argv holds `--dangerously-skip-permissions` (kept for SE) |
| SE | — (SO's and SP's readings, and ST's) | (1) with Skip sealed, HEAD's ready face equals the parent's: the title, every row's id, state and label, every row's detail but the Joined row's `HH:MM`, the line, every button's text, enabled and primary, and the word count; (2) HEAD's ST argv and the parent's SP argv hold the same tokens beginning `--`, as sets, both holding the skip flag |
| ST | unchanged clauses | its drive waits for `[data-setup-line]` to hold `STARTS_LINE` before it presses (at HEAD the face before its plant draws no line and Start is enabled, which it prints) |
| WB | moved | its raise reads D8's line by value (`giveLineOf`), and one new clause: a `confirmGive` over the parent's line before main's leaves You give at Read |
| PH | moved | one more point after SH: the phone's answers H0's but the clock |
| RUN | moved | every pid of the three copies ended, their sockets gone, the census unchanged at each of their launches |

**Its graders**: honest readings for SO, SH, SP and SE (model readings), one broken reading per new clause that reddens
that clause alone, one UNREADABLE per new arm, and WB's new clause's pair, in `build/p379/fixtures/graders.json`;
`--grader-self-test` shows each red on its own break. The self-test's D29 case reads D8's line (still 15 words). Every word
graded is spelled in the probe, never read from the tree.

**Its header, the checks table and CLAUDE.md.** The header's launches, arms and inputs gain the three copies, the four
arms and `P379_START_PARENT_CHECKOUT`. `build/verification-checks.mjs`'s `probe:p379` entry (its comment and its needs
string) names the second parent. CLAUDE.md's `probe:p379` row gains, at its end: "Since Phase 379.1 (build/p3791/SPEC.md
§8) three more joiners, one launch each, one at a time after RM while the owner runs: SP at a second parent,
`P379_START_PARENT_CHECKOUT` (a built `3a493fcf`, or exit 2 when SP or SE is asked), its refusal and Open Launch defaults
with Skip off, then its line and ONE session holding the skip flag once Skip is sealed by the store's own write; SO at
HEAD with Skip off, no line, the line following Launch defaults both ways, and ONE session whose stand-in argv holds no
skip flag; SH at HEAD over a settings file written by hand with the flag and no seal, read as off; and SE, with Skip
sealed, HEAD's ready face and argv flags equal SP's. WB also refuses D29's old line before main's, PH reads one more point
after them, and their profiles are `skipoff-`, `handedit-` and `startparent-profile` with sockets `gmux-p379f…`,
`gmux-p379h…` and `gmux-p379q…`, each named as its launch's `tmuxSocket`; not yet measured with them."

Not yet measured: three joins, setups and clones more, about 1 to 2 minutes each expected beside the parent run's 225 to
384 s.

## 9. The gates each builder runs (exit code, time and load for each; one heavy command at a time)

**`product`**: `p3791-ready-face` written and its fixture generated on the untouched tree first, green (§6); `npm run
typecheck`; vitest over `src/main/sharing`, `src/main/settings`, `src/renderer/sharing` and `src/renderer/settings`; `npm
run conformance:pocket`; `npm run conformance:pocket:hostile`; `npm run conformance:machines`; `npm run build`
(`gate:contract` byte for byte, `gate:sharedfolder`, the eager set printed beside the parent's); `npm test` (the
`/bin/ps` and symlinked-`TMPDIR` files outside the block, named); each row of §6 shown red under its ablation; `git diff
--stat 3a493fcf`; the histories.

**`probe`**: `node --check build/p379/probe-p379.mjs`; `--grader-self-test`, `--list-graders`, and `--preflight` with both
parents named; `npm run gate:electron` (201 against 201, unchanged); `node build/assert-hermetic-checks.mjs`
(`gate:checks`).

**The integrator**, once both land: the whole battery (`typecheck`, `build`, `npm test`, `conformance:pocket`,
`conformance:pocket:hostile`, `conformance:machines`); the probe's self-test; the hooks and fields of §4 in the built
bundles (`data-setup-line` and `data-sharing-press="start"` in the renderer bundles; `Open Launch defaults` and the Skip
sentence in no bundle; `Starts without permission prompts.` in the main process's bundles under `out/main/` and in no
renderer bundle); the probe once (§10.2); then §As built.

## 10. The proof for the verifier (Tier 3)

1. **The gates once**, to catch a red one (§9's integrator list).
2. **The one app run**: `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-v119
   P379_START_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-parent NPM_CONFIG_UPDATE_NOTIFIER=false npm run -s
   probe:p379` under the lock, outside the block, every arm passing: the per-row matrix is ST (sealed), SO (off), SH (a
   hand-edited flag) and SP (the parent at off, then sealed), with SE holding the sealed row to the parent's; every other
   arm reads as before, the phone's and the Sessions share's answers byte for byte.
3. **The attack (independent method 1)**, done by the verifier and by no builder: (a) the toggle between drawing and
   pressing, live, through the joiner's main inspector: the `sharing:start` handler asked with a stale `lineRead` (drawn
   off, then sealed; drawn sealed, then off): refused, no session, no record, the setup sent again; (b) a settings file
   written by hand: the flag with no seal, with a forged `dangerSeal`, and with another profile's seal: each dropped, Start
   without the flag; (c) the shared folder, the hub and the rules: a rules version holding `.claude/settings.json`, a
   `launch.json` or a file named like a flag, a `state/project.json` with an extra key, and a hub op naming a flag: the
   create's argv is the person's own launch defaults alone, read from the stand-in's log; (d) D29 over a stale read:
   `confirmGive` over the parent's line, over D8's line for another Mac or project, with a trailing space, with its two
   halves swapped: each leaves Read; (e) hostile copies in a scratch clone of HEAD, each of which must turn a §6 row red:
   the compare removed, the publish removed, the argv read after the await, the line read from `launchDefaults`, the line
   drawn whenever ready, `openLaunchDefaults` kept, the parent's give line, a press without `lineRead`.
4. **The parent measured (independent method 2)**: a harness of the verifier's own, not this step's and not a builder's,
   drives the shipping setup module at BOTH trees over the five states (sealed, a hand-edited flag, off, the follow, the
   race) and draws the shipping sheet over each: setupOf's answer, Start's answer, the create's input, the records and the
   face. HEAD differs from the parent only where §3 says (the off, hand-edited and race rows, and no refusal anywhere), and
   the sealed row is the parent's byte for byte.

## 11. The two builders' files, and what the integrator reconciles

### 11.1 Builder `product`

`src/main/sharing/setup.ts`; `src/main/sharing/ipc.ts`; `src/main/sharing/wayback-door.ts`; `src/shared/ipc/sharing.ts`;
`src/renderer/sharing/SetupSheet.tsx`; `src/renderer/sharing/sharing-copy.ts`;
`src/renderer/settings/SharedProjectsSection.tsx`; `src/renderer/settings/SettingsApp.tsx`;
`src/main/sharing/__tests__/p379-setup.test.ts`; `src/main/sharing/__tests__/p379-registrar.test.ts`;
`src/main/sharing/__tests__/p379-wayback.test.ts`; `src/renderer/sharing/__tests__/p379-setup-sheets.test.tsx`;
`src/renderer/sharing/__tests__/p379-surfaces.test.tsx`; `src/renderer/sharing/__tests__/p3791-ready-face.test.tsx` (new)
and `src/renderer/sharing/__tests__/fixtures/p3791-ready-face.json` (new);
`src/renderer/settings/__tests__/p3782-unchanged.test.tsx`. Any other existing test under `src/` whose expectation moves,
edited only to the new truth and named.

### 11.2 Builder `probe`

`build/p379/probe-p379.mjs`; `build/p379/fixtures/graders.json` and any recorded fixture beside it;
`build/verification-checks.mjs` (the `probe:p379` entry's comment and needs string, nothing else); `CLAUDE.md` (the
`probe:p379` row alone, §8's sentence).

### 11.3 The integrator reconciles

The hooks and fields of §4 between the product and the probe (the probe's selectors and field names against the built
bundles); `build/p379/SPEC.md`'s marks (D12); `CHANGELOG.md`, read against the as-built run and left as it is (D11); a
`grep` that no living document names the refusal (research 147 is history and is not edited); the full battery; §As built in
this file from both builders' reports (builders do not edit this file). No other file, unless a seam both builders named
needs one line, which the integrator names.

### 11.4 The CHANGELOG

Nothing in the phase commit. The follow-up docs commit that writes the running-log line appends this commit's link to Phase
379's first Added item, after `3efdc7a0`'s, with no full stop before it (D11).

### 11.5 The menus line for the commit body

Menus: none changes and none is added. The setup sheet's Open Launch defaults, the one press removed, was a button on the
sheet and no menu row; File → Share Project… and Join a Shared Project…, a `Shared with` row's native menu and Settings'
Set up reach what they reached.

## 12. What is NOT in this phase

- Any change to how a session is created, to Launch defaults, to the danger confirm or its seal, or to the section words
  `settingsSectionOf` takes (the entry's).
- Any change to the door, its routes, hash or lines, a phone's bytes, the hub or the shared folder (the entry's); the phone's
  own Start and its danger offer (Phase 346) included.
- A two-Mac run through real Funnel: the wire does not move (the entry's).
- Phase 378's C4 line race, found and not queued (the entry's).
- A line about prompts when Skip is not sealed (D4), a re-ask of a grant given over the parent's line (D8), and any
  reading of Claude Code's own settings or a project's `.claude/` (D13).
- Restore and Restart of an orchestrator session (D13 (f)).
- The release: 0.120.0 follows on his word once this lands.

## §As built

Appended by the integrator from the two builders' reports and its own runs.

### What landed, by builder

**`product`** (its report, read against the tree): Start is never refused for the Skip default (D1); the refusal, its
sentence, its button and `SharedStartResult.openLaunchDefaults` are gone (D2); the ready line is main's, composed by
`startLineOf` from the one guarded read `argsNow()` of `deps.launchArgs()`, carried as `SharedSetup.line` (D3, D4); it
follows Launch defaults on the publish the parent already made (D5); the press names `lineRead`, main reads the argv once
before anything is recorded, a mismatch answers `{ ok: false, sessionId: null, sentence: null }`, re-sends the setup and
logs at info `the launch defaults moved since the sheet read them`, and the create is handed that same read (D6); D29's
line is `Lets <his Mac> type into your Claude Code sessions of <name>, and do anything they can.` (D8). Files:
`src/main/sharing/{setup,ipc,wayback-door}.ts`, `src/shared/ipc/sharing.ts`, `src/renderer/sharing/{SetupSheet.tsx,
sharing-copy.ts}`, `src/renderer/settings/{SharedProjectsSection,SettingsApp}.tsx`; the tests `p379-setup`,
`p379-registrar`, `p379-wayback`, `p379-setup-sheets`, `p379-surfaces`, `p3782-unchanged`; new `p3791-ready-face.test.tsx`
and `fixtures/p3791-ready-face.json` (sha256 `080e9696…d5e4`, drawn from the untouched tree's `SetupSheet.tsx`
`b9fcc9b8…57b3` and `RuleSheet.tsx` `3cae7176…5683` before any code changed). Three decisions beyond the spec, each kept:
`resend(run)` clears `run.published` before publishing, because the plain `publish(run)` the spec named skips the event
when the settings change already sent it and main cannot know what a window holds (SK5's second case; the builder's A6
red without the clear); SK1 reloads the module graph over a fresh `userData`, because the settings store keeps one load a
process; every press in `p379-setup.test.ts` goes through one `press()` that holds the answer to Start's three keys (SK7).
Its 26 ablations each turned their own rows red (A1 to A24, A13b, A15b), every file put back by sha256.

**`probe`** (its report, read against the tree): `build/p379/probe-p379.mjs` gains SP, SO, SH and SE, three joiner copies
(`startparent`, `skipoff`, `handedit`, sockets `gmux-p379q…`, `gmux-p379f…`, `gmux-p379h…`), `START_SNAPSHOT` and
`P379_START_PARENT_CHECKOUT`, WB's stale-line clause, PH's point after the copies and RUN over the copies; 24 graders and
123 clauses (20 and 102 before), `build/p379/fixtures/graders.json` 243 readings (187 before), `recorded.json`'s note and
one WB `mustFail`; CLAUDE.md's `probe:p379` row, §8's sentence. Beyond the spec, one fix it named: a run that stopped
before the launches that name a socket left the owner's scratch tmux server (its first development run did, after PA),
so the `finally` now ends each copy's server with `build/scratch-tmux.mjs`'s `endScratchServer` after RUN has read the
sockets. It held back `build/verification-checks.mjs` (its brief said "no other file") and left the change as a patch.

### The seams the integrator reconciled

- **The probe's hooks against the built bundles**: `[data-sharing-sheet="setup"]` with `data-setup-face`, `[data-setup-line]`,
  `[data-setup-refusal]`, `button[data-sharing-press="start"]` and the row classes the kit reads (`.phone-step-title`,
  `.phone-step-state`, `.phone-step-body .phone-line`) are `SetupSheet.tsx`'s and in the built renderer chunk
  `SetupSheet-CgPxFwPA.js`; `data-setup-line` is in that chunk alone. `Open Launch defaults` and the Skip sentence are in
  no bundle under `out/`; `Starts without permission prompts.` and D8's line are in `out/main/index.js` and in no renderer
  or preload bundle; `openLaunchDefaults` is in no bundle; `lineRead` is in `out/main/index.js`, `SetupSheet-CgPxFwPA.js`
  and `settings-caiyZUrs.js` (the give press's own `lineRead`, Phase 379's).
- **The fields**: `sharing:setup` answers `line` and no `refusal`, `sharing:start` takes `{ joinId, versionRead, namesRead,
  lineRead }` and answers `{ ok, sessionId, sentence }`, which is what the probe's SO, SH and SE graders and its preload's
  `lineRead` recorder read. The start parent's own answer keeps `openLaunchDefaults`, which SP reads there alone.
- **The words**: D8's line is spelled the same in `giveLineOf` (product and probe), the registrar's `LINE`, W4b and U4;
  `Starts without permission prompts.` in `setup.ts`, the probe's `STARTS_LINE` and every test; the parent's Skip sentence
  and `Open Launch defaults` in the probe (SP) and in tests that assert their absence.
- **No seam needed a line from the integrator.** One file of the spec's own list moved here: the probe builder's patch to
  `build/verification-checks.mjs` (§11.2's file: the `probe:p379` entry's comment and needs string, nothing else), which it
  held back because its brief said "no other file"; applied with `git apply` to the working tree only.
- **build/p379/SPEC.md (D12)**: marked in nine places, each `**Moved by Phase 379.1 (build/p3791/SPEC.md …):**` with what
  holds now: the D20 row (D1 to D7), the D29 row (D8, its line), §6's Ready sheet (D3, D4), You give raise (D8) and Start
  refused (D1, D2) rows, §9.1's S4 (SK1, SK2) and V5 (SQ1, SQ2), §16 Q6 (his answer), and one place beyond D12's list, a
  sentence after §7.1's seam block (`refusal` became `line`, the request gained `lineRead`, `openLaunchDefaults` went),
  because §7.1 is the seam text a later reader copies from. Research 147, the backlog and `build/p3782/SPEC.md` are
  records of what was found and are not edited; `src/main/settings/window.ts` and `src/shared/ipc/app.ts` keep their
  comments on the `launch-defaults` word, as D2 says.
- **CHANGELOG.md (D11)**: read against the run and left as it is. Phase 379's first Added item ("…clones its code and
  starts its own Claude Code orchestrator with one press…") never named Skip all permissions and is true with or without
  it; the second ("…type into them once its owner allows it") is true too. The follow-up adds this commit's link to the
  first item after `3efdc7a0`'s.
- **A grep for the refusal in living documents**: the names (`SETUP_START_NEEDS_SKIP`, `STARTS_WITHOUT_PROMPTS`,
  `BTN_OPEN_LAUNCH_DEFAULTS`, `openLaunchDefaults`, `onOpenLaunchDefaults`) are left only in tests that assert they are
  gone, in the probe's start-parent arm, and in the specs and the backlog as history; the words (`Turn on Skip all
  permissions…`, `Open Launch defaults`, `They start without permission prompts.`) likewise, plus D2's two kept comments.
- **The duplicate scan** (a 10-line window over the changed files, whitespace collapsed, each window holding a line the
  phase added): 14 windows, every one test scaffolding: the `window`, `localStorage` and `document` stubs and the
  setting-up rows that `p3791-ready-face.test.tsx` shares with `p379-setup-sheets.test.tsx` (whose stub became identical to
  `p379-surfaces.test.tsx`'s when its `openSettings` recorder went). None is in product code or the probe. **Not
  extracted, on purpose**: the stubs must run before each file's dynamic import of the sheet and beside its own hoisted
  `vi.mock`, and the ready-face file is ONE FILE FOR BOTH TREES by design (§6's UF rows), self-contained so it draws under
  the parent as well; a shared helper would not exist in the parent's tree.

### The integrator's commands, in order (each with its exit code, its PASS line, the time and the 1-minute load)

| # | Command | Where | Exit | The PASS line or the numbers | Time | Load |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `npm run typecheck` | history block | 0 | `tsc -b`, the node project, import boundaries (1,516 files, 8,874 imports, 0 violations), no runtime cycles, shared types | 2 s | 4.7 |
| 2 | `npm run build` | history block, `TMPDIR` in scratch | 0 | every gate inside it green: `gate:electron` 201 against a floor of 201, `gate:checks` (307 check scripts), `gate:sharedfolder` (6 clauses over 1,516 files, 128 fixtures, 28 of 28 ablations, 9 of 9 controls, 2.94 s), `gate:urlscheme` (8 clauses, 54 attacks, 17 controls), `conformance:ios` (55 rules), `gate:onlyadd` (4 frozen sets, the phone's wire equal to build-13), `conformance:harnessprobes`, `gate:contract` (`contract-inventory: OK … byte for byte`). The eager set 1,781,982 raw and 459,424 gzip, against the parent's 1,782,162 and 459,504 (its `build.log`): 180 and 80 bytes smaller, the globals chunk alone moving (574,401 against 574,581 raw), which is where `sharing-copy.ts`'s two constants were | 58 s | 4.6 to 11.3 |
| 3 | `npm test` | history block | 1 | 1,315 files: 1,306 passed, 4 failed, 5 skipped; 25,863 tests: 25,819 passed, 5 failed, 39 skipped (114.15 s by vitest). The 4 files that failed are the known four that need `/bin/ps` or a symlinked `TMPDIR` (`process-table.native`, `ps.native`, `p269-env-names`' "kills a shell", `preview/protocol.test.ts`), and `p379-secret-env.native` skipped itself (12 skipped), as it does where `/bin/ps` cannot be read | 115 s | 10.8 to 88.4 |
| 3a | those four files, OUTSIDE the block (clean environment, scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` spelled through `/var` so it is behind a symlink) | outside | 0 | 4 files, 46 tests passed | 3 s | 17.6 |
| 3b | `p379-secret-env.native`, OUTSIDE the block, under ONE lock slot (`electron.lock`, released in a trap) | outside | 0 | 1 file, 12 tests passed; no `p379te-` folder or process left | 4 s | 18.0 |
| 4 | `npm run conformance:pocket` | history block | 0 | `PASS: 231 rules, 33270 checks, 29.75 s` (the product builder read 33,263 on its own tree an hour before) | 30 s | 88.9 to 68.7 |
| 5 | `npm run conformance:pocket:hostile` | history block | 0 | `PASS in 30.45 s. 409 arms` | 30 s | 64.5 to 44.0 |
| 6 | `npm run conformance:agents` (the create path did not move) | history block | 0 | `PASS. Every launchable agent restores from its manifest row alone, …` | 6 s | 40.9 to 35.9 |
| 7 | `node build/p379/probe-p379.mjs --grader-self-test` | history block | 0 | `grader self-test PASS: 24 graders, 123 clauses, …`, 494 ok lines | under 1 s | 33.2 |
| 8 | `npm run conformance:machines` (§9's battery: it reads `src/renderer/settings/**` whole) | history block | 0 | `PASS. A machine confirmation is bound to the six fields …` | 27 s | 30.9 to 21.5 |
| 9 | the built bundles read for §4's hooks and words (above) | history block | 0 | as listed in the seams | — | — |
| 10 | the integrator's cross-check, `p3791-ready-face.test.tsx` rewritten only to import the sheet from a given tree, over the committed fixture (scratch harness, the cache under scratch, nothing written into either tree) | history block | 0, 0 | over the PARENT's `SetupSheet.tsx`: 8 of 8 (the fixture is the untouched tree's markup, as the builder said); over HEAD's: 8 of 8 | under 1 s each | 9.7 |

### Stated, not fixed (for the verifiers and the fix round)

- **D13 (a) to (g) stand as the spec wrote them.** (g) has two moments, both said: a setup drawn while the keystore
  cannot yet open the seal draws no line for a sealed person, and a press made once it can is refused and re-publishes
  (the spec's words); a press made while it still cannot names no line, matches, and makes a session that asks
  permission, which is what the sheet showed (the product builder's words). The parent drew its refusal in both.
- **A launch-defaults read that throws** (`argsNow()` answering null, which needs `getSettings()` or the catalog to throw;
  `getSettings` is written not to) draws no line, and a press answers `{ ok: false, sessionId: null, sentence: null }`
  with no re-send, so Start stays on and does nothing. The parent's seal read caught that to false and drew its Skip
  sentence, which would have been untrue too. Not seen; read from the code by the integrator, not driven.
- **The capture default is still read after the project add's await**, as at the parent (D6 moved only the argv's
  second read): a capture default changed while Start waits on the add applies to that session. It decides SpecStory
  capture and nothing about permission prompts.
- **The duplicate test scaffolding** above, kept on purpose.

### The menus, for the commit body

Menus: none changes and none is added. The setup sheet's Open Launch defaults, the one press removed, was a button on the
sheet and no menu row (no menu file names Launch defaults; `src/main/menu.ts` and `src/renderer/app/menu-actions.ts` are
untouched); File → Share Project… and Join a Shared Project…, a `Shared with` row's native menu and Settings' Set up reach
what they reached.

### The app run, `probe:p379` (§10.2)

ONE run, outside the block under ONE lock slot (`electron.lock`, taken 13:24:00, released in the run script's trap at
13:31:11), a clean environment (scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, `TMPDIR` in scratch, no
`TERM_SESSION_ID` or `TERM_PROGRAM`, `NPM_CONFIG_UPDATE_NOTIFIER=false`), `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-v119`
(`3e87955d`), `P379_START_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-parent` (`3a493fcf`), `P379_KEEP=1`, the
report in scratch, through `npm run -s probe:p379` (its preflight PASS first). **24 arms passed, 0 failed, 0 could not be
read; exit 0; 430 s at load averages of 6.5 at the start, 72 at the peak (DL and WB) and 26.8 at the end.** PA, H0, OS,
WR, OJ, KS, ST, TT, TK, RC, CU, RL, WB, DL, IL, WL, RM, SP, SO, SH, SE, SEC, PH and RUN all passed (Phase 379's integrator
read WB failing on its last clause on `3e87955d`; it passes here, as it has since that phase's fix rounds).

**The per-row matrix over the Skip states**, each row one joiner copy, every argv the stand-in's own launch line tied to
its hello by pid:

| Row | Build | Skip | The ready face (the probe's word count) | `sharing:setup` | The press carried | Answer | The session's argv |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ST | HEAD | sealed by the store's own write | before the plant no line and Start on (printed); then the line | — | `lineRead: 'Starts without permission prompts.'` | ONE `orchestrator`, every canary in its environment | holds `--dangerously-skip-permissions` |
| SO | HEAD | off, no settings file | 30: the title, the six rows, Review, Later, Start; no line, no refusal, no Open Launch defaults; Start on once Review answered | `line: null`, no `refusal` key | `lineRead: null` | ONE `orchestrator` in its clone | `--settings …`, `--session-id …` and no skip, allow-skip or permission-mode flag |
| SO, the follow | HEAD | sealed, then taken off, on the same sheet (its own mark) | the line drawn 3 ms after the write was asked, Start still on; gone 1 ms after | — | — | — | — |
| SH | HEAD | the flag written by hand, no seal | 30, as SO's | `line: null`, no `refusal` key | `lineRead: null` | ONE `orchestrator` in its clone | no prompt flag; `settings:get` answered no flag while the file held it unsealed; the store's warn line once in its `app.log` (printed) |
| SP | start parent | off | 44: the Skip sentence where the line goes, Open Launch defaults, Later, Start off; a click on Start pressed nothing | — | its own `sharing:start` over its review | `{ ok: false, sessionId: null, sentence: <the Skip sentence>, openLaunchDefaults: true }`; then 0 sessions, 0 launches, 0 hellos in 10,002 ms | — |
| SP, sealed | start parent | sealed by the store's own write | the line, Review, Start on, 3 ms after | — | the sheet's Start | ONE `orchestrator` in its clone | holds `--dangerously-skip-permissions` |
| SE | both | sealed | HEAD's (SO's) and the parent's (SP's) faces equal: the title, the six rows (the Joined row's `HH:MM` aside), the line, Review, Later and Start by text, enabled and primary, 34 words each | — | — | — | the same flags at both: `--dangerously-skip-permissions`, `--session-id`, `--settings` |

So HEAD starts in all three states, with the flag in the argv and the line on the sheet only when sealed; the parent
refused the off state here, and the hand-edited one in the spec step's own run (§0.1 item 2), its store dropping the
flag exactly as HEAD's does.
WB: the raise read D8's line by value; a `confirmGive` over the parents' line, asked first, answered Read and the joins
read after it said Read; main's line then gave Read and write, and his keys landed. PH: six points (OS, the relaunch,
OJ, WB, RM, SH), every answer H0's but the clock. RUN: his census read no change at all five launches that name a socket
(the owner's last, the joiner's, and each start copy's), every scratch socket gone, 0 stand-ins, agents, run processes,
Electrons, servers or children left, 0 real Tailscale, 0 forbidden argv, 0 protocol-client calls, every manifest row the
run's, his histories unmoved. SP took 19 s (10 of them its quiet wait), SO 9 s, SH 9 s. Both parents' `out/` ran on this
tree's Electron 45.3.4, the version both parents carry. The world is kept for the verifiers:
`scratch/p3791/integrator/probe-tmp/gmux-p379-wt-p3791-315/p379` (the stand-ins' logs under `standin/`), the report
`scratch/p3791/integrator/probe-out/probe-p379.json`, the log `scratch/p3791/integrator/logs/probe-run.log`.

After the run the integrator wrote its number where the builders wrote "not yet measured with them": CLAUDE.md's
`probe:p379` row and the probe's HOW LONG note (comments only; `node --check`, the self-test, `gate:electron` and
`gate:background` read green again after, 8 s at load 26).

### His machine, and what could not run

- **His histories** read `741106 1796406335` and `23166 1790702242` at every reading from 13:09 to the end, before and
  after every run of the integrator's (the zsh history's move at 12:45:35, +44 bytes, came before it began, as the
  builders reported). **His Tortie** is pid 68795 (802 had gone before this step, as the builders said); never signalled.
- **The Electron count at the end** (CLAUDE.md's command) is the ten processes it read before the run, his Tortie, its
  crashpad handlers and other apps'; nothing of this run's, no `/private/var/tmp/p379*` folder, every lock slot free.
- **Not run, by the brief**: smoke, smoke:t1, smoke:t3 and packaging (the main session's); `ablation:p313` (§7: no
  anchor moved); the builders' own ablations were read from their reports, not run again (the verifier's attack, §10.3,
  is not the integrator's).

### The fix round

Run once by the fixer on 2026-12-04 in `/private/var/tmp/tortie-wt/wt-p3791`, from the two lenses' verdicts: lens A
(the attack) answered needs_work with four minors and two nits, lens B (the matrix and the parent) approved with one
minor and one nit. Every minor and both of lens B's findings are fixed; of lens A's two nits one is fixed and one is
Phase 379's own code and is stated ((m) below). No scenario is left worse than the parent: lens B's one row where HEAD
was less cautious than the parent is fixed rather than dropped (problem 7).

| # | Lens, severity | The problem | What changed | Rows |
| --- | --- | --- | --- | --- |
| 1 | A, minor | A press made while another window's press ran was handed that press's promise whatever line it named (A3): a sheet that drew no line was answered ok for a session holding the flag, and the reverse. At the parent the off face's Start was off, so this was new | `startOrchestrator` keeps the running press's line on the run (`Run.startLine`, memory only, never in the record). A press while one runs is that press only when it names the same line; otherwise it is refused with no sentence and the setup is sent to every window again (`lineMoved`, one function for every mismatch). The same holds once a press of this process started the session, for a face that had not heard of the start yet. A session a relaunch read back from the record is answered as before, whatever line a press names, because no window of the new process drew a face before it | SK8 (three rows), SK7 moved |
| 2 | A, minor | Nothing held the sheet's press to the line it drew: P3b, a press that asked main for the setup again and named THAT line, its call text kept byte for byte by shadowing `setup`, stayed green on every row and in the app run | New `src/renderer/sharing/__tests__/p3791-sheet-press.test.tsx` runs the mounted `SetupSheet` as the function it is, under a hook runtime of its own (`useState`, `useRef` and `useEffect` keep their slots by call order and an effect runs after the render that queued it when its dependencies moved) over a fake `window.gmux.sharing` that answers as main would and records every request, so the sheet's own effects, press and answer handler run. SQ3 moves main's line before its setup reaches the window, both ways, and reads that the press names the line the face drew and asks main for no setup | SQ3 (two rows) |
| 3 | A, minor | Nothing held `onSetup` clearing a refused press's sentence (P13): without it the old sentence kept the line's place and the next press carried a line the face never showed | SQ4: a press main refused with a sentence draws it in the line's place; main's next setup clears it, the face draws main's line of now and the next press names it, both ways | SQ4 (two rows) |
| 4 | A, minor | A confirmed agents.json Claude Code row holding the flag started every orchestrator without prompts while the ready face drew no line (O1), because the line read Launch defaults alone | The line is composed by `lineFor` from Claude Code's own launch tokens, read through a new dep `claudeRowArgs`, then the launch defaults. Its default asks what the create's own `launchEntryFor` (`src/main/manifest/agents.ts`) asks: the merged table's entry, the compiled one when there is none, and a row that supplies something executable only once confirmed, through the gate's non-throwing `isConfigRowConfirmed`. The create is still handed the launch defaults alone: the row's tokens are the create's own. No composer is called, so `conformance:agents` 11.7 has no new call site to read | SK9 (two rows) |
| 5 | A, nit | No row checked `confirmGive`'s whole-line compare against near misses (P7) | W4b refuses nine near misses of D8's line, the level staying Read after each: a trailing and a leading space, a newline, a no-break space, a zero-width space, upper case, the full stop gone, the halves swapped, and the empty line | W4b |
| 6 | A, nit | `CLAUDE_CODE_CLIENT_KEY` passes Phase 379's key-name rule (D23) | Not fixed: stated as (m) | — |
| 7 | B, minor | Skip taken off during the project add's wait: HEAD created WITH the flag (the press's one read), where the parent's second read created without it, so in that ordering HEAD was less cautious than the parent | Main asks for the line again after the add's wait, right before the create, and hands the create that LATER read, which is the parent's own second read, kept now that it is compared. A line that moved between the press and the create refuses with no sentence and re-sends, whichever way it moved, so a session the face did not describe is never made. A change that keeps the line (Auto-accept edits added beside Skip during the wait) reaches the session as at the parent. What was recorded before the wait stays, as after a create that failed at the parent, and the next press records it again ((k)) | SK6 (three rows: two moved, one new) |
| 8 | B, nit | `src/shared/received-keys.ts`'s header said a received name is set "in a session that runs with its permission prompts off", untrue since this phase | "in a session that may run with its permission prompts off"; no gate reads the file's comments | — |

**Files the fix round touched.** `src/main/sharing/setup.ts`: the header's Start paragraph; `SETUP_SKIP_FLAG`'s and
`startLineOf`'s comments; `SetupDeps.launchArgs`'s comment and the new `claudeRowArgs` with its default, beside four
imports (`getLaunchableEntry` from `../agents/registry`, `isConfigRowConfirmed` from `../config/confirm`,
`executionFieldsOf` from `../config/overlay`, `launchableAgentEntry` from `../config/store`; none is on the sharing
domain's import wall, none names a file call `gate:sharedfolder` counts, and the typecheck reads no new runtime cycle);
`Run.startLine` and its `undefined` in `runOf`; `setupOf`'s line through `lineFor`; `lineMoved`; `startOrchestrator`'s
two compares; `startOnce`'s press compare through `lineFor`, the read after the add and the create handed it, and its
own started check removed, because `startOrchestrator`, its one caller, answers a started setup first.
`src/shared/ipc/sharing.ts`: `SharedSetup.line`'s comment alone (SP3b's and SP3c's anchor lines untouched).
`src/shared/received-keys.ts`: one comment word. Tests: `src/main/sharing/__tests__/p379-setup.test.ts` (FakeCore's
`createHold`, `REFUSED_SILENTLY` moved to module level, SK6 rewritten, SK7 moved, SK8 and SK9 new, the four config
modules imported), `src/main/sharing/__tests__/p379-wayback.test.ts` (W4b), new
`src/renderer/sharing/__tests__/p3791-sheet-press.test.tsx` (SQ3, SQ4). This file: marks on D3, D6, D13 and SK6, and
this section. **Untouched**: `SetupSheet.tsx` and every face it draws (UF1 to UF7 still read the untouched tree's markup
byte for byte), every word, the registrar, the preload, the contract's channels, the probe, every gate, CLAUDE.md, and
every phone byte, route, hash line and frozen set.

**The duplicate scan**, the integrator's own script (`scratch/p3791/integrator/dupes.mjs`, 10-line windows over the
changed files) run again over the fix round's files: 14 windows, as the integrator's, one of them now three files wide
(the `localStorage` and `document` stubs the new sheet test shares with `p379-setup-sheets` and `p3791-ready-face`); all
test scaffolding, not extracted for the integrator's reason (each file's stubs run before its own dynamic import, beside
its own hoisted mocks, `react`'s hooks among them in the new file).

**The rows, new and moved.**

| Row | File | Holds |
| --- | --- | --- |
| SK6 (moved, two) | `p379-setup.test.ts` | drawn sealed, pressed over the line, Skip taken off while the add waits: `{ ok: false, sessionId: null, sentence: null }`, no session, one setup sent again with no line, then a press over no line starts ONE session with no extra argument; the reverse likewise, the next press starting ONE session with the flag |
| SK6 (new) | same | Auto-accept edits added beside Skip while the add waits: the session's `extraArgs` are `[--dangerously-skip-permissions, --permission-mode, acceptEdits]`, the later read |
| SK7 (moved) | same | once started, a press over that press's line answers its session, and one over the started setup's own null answers exactly the silent refusal |
| SK8 (new, three) | same | drawn sealed, one window presses over the line, its create held; Skip taken off; the other window's press over no line is refused with no sentence and the setup re-sent with no line, while a second press over the first line is the first press; ONE session, with the flag; after it, a press over no line is refused and re-sent the started setup, one over its line answered with it. The reverse likewise. A session a relaunch read back from the record answers a press over either line |
| SK9 (new, two) | same | over the REAL overlay store and confirm gate (this file's scratch userData): an agents.json row `{ id: 'claude', launch: { argv: ['claude', '--dangerously-skip-permissions'] } }` draws no line until confirmed through `confirmConfigRow` over its own hash and lines, then draws it; a press over it starts ONE session handed no extra argument; a press naming no line over a confirmed row starts nothing |
| SQ3 (new, two) | `p3791-sheet-press.test.tsx` | the press names the line the face drew while main has moved and its setup has not arrived, both ways, and asks main for no setup; once the setup arrives the next press names the new line |
| SQ4 (new, two) | same | a press refused with a sentence draws it in the line's place; main's next setup clears it, the face draws main's line of now, and the next press names it; both ways |
| W4b (extended) | `p379-wayback.test.ts` | the nine near misses of problem 5, each refused with the level left at Read |

**The ablations**, in an APFS clone of the worktree (`cp -Rc`, 5.2 s, its `.git` removed at once, nothing run in the
worktree), by a script in the fixer's scratch: each plant one or two exact replacements that must each occur once, the
plant's test files run by vitest's JSON reporter, the file then put back and checked by sha256. Controls first, all
green: `p379-setup` 42 of 42, `p379-wayback` 18 of 18, the two sheet files 21 of 21. Then every plant red on the rows
below and on no other, and every file restored (97 s at a load of 21.5 falling to 10.5):

| Plant | Red |
| --- | --- |
| F1 the in-flight compare removed (`if (run.starting !== null) return run.starting;`) | SK8 both window rows |
| F2 the started compare removed | SK8 both window rows |
| F3 the read after the add removed, the press's read handed on (the build before) | SK6, all three |
| F4 compared after the add, but the create handed the press's read | SK6's third (Auto-accept edits) alone |
| F5 the line composed from the launch defaults alone | SK9, both |
| F6 an unconfirmed row counted | SK9's first alone |
| F7 the started compare letting a press over no line through | SK8's first |
| F8a `confirmGive` trims | W4b |
| F8b `confirmGive` folds NFKC and drops zero-width spaces | W4b |
| F8c `confirmGive` folds case | W4b |
| F9 lens A's P3b, the press asking main for the setup and naming that line, the call text kept | SQ3 both, SQ4's first |
| F10 lens A's P13, `onSetup` no longer clearing a refusal | SQ4 both |
| F11 the press naming no line whatever the face drew | SQ2, SQ3 both |

SK7's last line was tightened after that run, from `sentence` null to the whole silent refusal, so F2 and F7 redden it
too, and four plants were run again over the clone (row 14 below): F2 reddens SK8's two window rows and SK7, F7 SK8's
first and SK7, and F5 and F6 read as before over SK9's shared confirm helper.

**The fix round's commands**, in order. The history block is `zsh /private/var/tmp/tortie-ops/sb.sh`; "outside" is a
clean environment with a scratch HOME and ZDOTDIR, `HISTFILE=/dev/null`, `SHELL=/bin/sh`, no `TERM_SESSION_ID` or
`TERM_PROGRAM`.

| # | Command | Where | Exit | The PASS line or the numbers | Time | Load |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `tsc -p tsconfig.main.json --noEmit` (a first read of the main project) | history block | 0 | no error | 1.8 s | 5.7 |
| 2 | vitest over `p379-setup` and `p379-wayback` | history block | 0 | 2 files, 60 tests (42 and 18) | 8.4 s | 59 falling to 47 |
| 3 | vitest over `p3791-sheet-press` and `p379-setup-sheets` | history block | 0 | 2 files, 21 tests (4 and 17) | 0.4 s | 11.6 |
| 4 | `npm run typecheck` | history block | 0 | `tsc -b`, the node project, import boundaries (1,516 files, 8,878 imports, 0 violations: the four new imports), no runtime cycles (1,513 files, 5,464 edges, 0 components), shared types | 21 s | 7.3 |
| 5 | vitest over `src/main/sharing`, `src/main/settings`, `src/renderer/sharing`, `src/renderer/settings` | history block | 0 | 84 files, 1,842 passed, 2 skipped | 69 s | 6.3 rising to 35.9 |
| 6 | the ablations above, in the APFS clone | history block | 0 | 3 controls green, 14 plants each red, every file restored by sha256 | 97 s | 21.5 falling to 10.5 |
| 7 | `npm run build` | history block, `TMPDIR` in scratch | 0 | `gate:electron` 201 against a floor of 201; `gate:checks` (307 check scripts, 1,316 test files); `gate:sharedfolder` PASS (6 clauses over 1,516 files, 128 fixtures, 28 of 28 ablations, 9 of 9 controls, 2.84 s); `gate:urlscheme` PASS (54 of 54 attacks, 17 of 17 controls); `conformance:ios` 55 rules; `gate:onlyadd` (4 frozen sets, the phone's wire equal to build-13); `conformance:harnessprobes`; `contract-inventory: OK … byte for byte`. The eager set 1,781,982 raw and 459,424 gzip, the integrator's to the byte (the fix moved main and tests alone). In the built bundles `Starts without permission prompts.` is in `out/main/index.js` alone, and `Open Launch defaults` and the Skip sentence are in none | 65 s | 13.5 to 15.6 |
| 8 | `npm test` | history block | 1 | 1,316 files: 1,307 passed, 4 failed, 5 skipped; 25,873 tests: 25,829 passed, 5 failed, 39 skipped (110.9 s by vitest; ten tests and one file more than the integrator's run, the fix round's own). The 4 files are the known four that need `/bin/ps` or a symlinked `TMPDIR` | 112 s | 12.4 to 13.6 |
| 8a | those four files | outside, `TMPDIR` spelled through `/var` | 0 | 4 files, 46 tests | 1.9 s | 4.1 |
| 9 | `npm run conformance:pocket` | history block | 0 | `PASS: 231 rules, 33287 checks, 28.64 s` | 29 s | 11.0 falling to 8.6 |
| 10 | `npm run conformance:pocket:hostile`, then `npm run conformance:agents` (setup.ts now reads the agent row; no composer is called) | history block | 0, 0 | `PASS in 30.33 s. 409 arms`; `PASS. Every launchable agent restores from its manifest row alone, …` | 36 s | 7.9 falling to 5.8 |
| 11 | `p379-secret-env.native` | outside, under ONE lock slot (`electron.lock`, taken 14:39:33, released in the run script's trap at 14:46:18) | 0 | 1 file, 12 tests | 4 s | 3.9 |
| 12 | `npm run -s probe:p379`, `P379_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-v119`, `P379_START_PARENT_CHECKOUT=/private/var/tmp/tortie-wt/wt-p3791-parent`, `P379_KEEP=1`, the report in scratch | outside, the same slot | 0 | its preflight PASS, then **24 arms passed, 0 failed, 0 could not be read** (below) | 401 s | 3.9 at the start, 3.0 at the end |
| 13 | vitest over the phase's eight files (the seven the lenses ran and `p3791-sheet-press`), after the last test edits | history block | 0 | 8 files, 196 tests: the lenses' 186 and the fix round's ten | 8 s | 2.3 |
| 14 | four plants again (F2, F5, F6, F7) over the tightened SK7 and SK9's shared confirm helper | history block | 0 | the three controls green; F2 and F7 now redden SK7 too; every file restored | 38 s | 3.1 falling to 2.8 |
| 15 | `npm run typecheck`, then `npm run build` again, because one comment in `setup.ts` moved after the first build and the probe refuses an `out/` older than its sources | history block | 0, 0 | the gate lines of rows 4 and 7 again (`gate:sharedfolder` 2.91 s), the eager set the same to the byte | 61 s | 2.6 to 3.3 |
| 16 | `node build/p379/probe-p379.mjs --preflight`, then `--grader-self-test` | history block | 0, 0 | `preflight PASS: … out/ is current …`; `grader self-test PASS: 24 graders, 123 clauses` | 1 s | 3.2 |

**The app run's per-row matrix at the fix round** (each row one joiner copy; every argv the stand-in's own launch line,
tied to its hello by pid; the world kept under `scratch/p3791/fix/probe-tmp/`, the report `scratch/p3791/fix/probe-out/`,
the log `scratch/p3791/fix/probe-run.log`):

| Row | Build | Skip | The ready face (the probe's count) | The press carried | The session's argv |
| --- | --- | --- | --- | --- | --- |
| ST | HEAD | sealed by the store's own write | before the plant no line and Start on (printed); then the line | `lineRead: 'Starts without permission prompts.'` | holds `--dangerously-skip-permissions`, every canary in its environment |
| SO | HEAD | off, no settings file | 30 words: the title, the six rows, Review, Later, Start; no line, no refusal, Start on once Review answered; on the same sheet the line drawn 3 ms after Skip was sealed by the store's own write, Start still on, and gone 1 ms after it was taken off | `lineRead: null` | `--settings …`, `--session-id …`, no skip, allow-skip or permission-mode flag |
| SH | HEAD | the flag written by hand, no seal | 30 words, as SO's; `settings:get` answered no flag while the file held it unsealed; the store's warn line once in `app.log` | `lineRead: null` | no prompt flag |
| SP | start parent | off, then sealed | 44 words: the Skip sentence, Open Launch defaults, Later, Start off; its own `sharing:start` answered `{ ok: false, sessionId: null, sentence: <the Skip sentence>, openLaunchDefaults: true }`, then 0 sessions, launches and hellos in 10,002 ms; sealed, its line 3 ms after and Start on | its own two starts, no `lineRead` | holds `--dangerously-skip-permissions` |
| SE | both | sealed | HEAD's and the parent's faces equal field by field, 34 words each | — | the same flags at both: `--dangerously-skip-permissions`, `--session-id`, `--settings` |

Every other arm read as before: PA, H0, OS, WR, OJ, KS, TT, TK, RC, CU, RL, WB (D8's line by value, the parents' line
refused first), DL, IL, WL, RM, SEC, PH (every point H0's but the clock) and RUN (his census unchanged at every launch that
names a socket, every scratch socket gone, nothing of the run left). Arm times at loads of 2.5 to 6.3: ST 2.2 s, WB 41.6 s,
IL 132.4 s.

**No regression against today, the rows the fix round moved** (the parent is `3a493fcf`; "the build before" is the tree
the lenses read):

| Scenario | Today (the parent) | The build before | This build | Worse than today |
| --- | --- | --- | --- | --- |
| Skip sealed, one window, the ready face and the press | the line, Review, Later, Start; ONE session with the flag | the same | the same: UF1 to UF7 byte for byte, SK3, probe ST and SE | no |
| Skip taken off while Start waits on the project add | a session WITHOUT the flag, from a face that said it would have none | a session WITH the flag, against the setting of the moment | refused with no sentence, the face sent again with no line; the next press makes the session without the flag | no: never less cautious than today, never a session the face did not describe; one press more, reachable only by a Settings change inside one add |
| Skip sealed while Start waits (only reachable at HEAD: the parent's off face had Start off) | (Start off) | a session without the flag | refused with no sentence, the face sent again with the line; the next press makes it with the flag | no |
| Auto-accept edits added beside Skip while Start waits | the session has it (the second read) | it does not | it does (the later read) | no |
| Two windows, Skip moved while the first press's create runs, the second window presses | the second window's off face had Start off | answered ok for the first press's session whatever its face drew | refused with no sentence, its face sent again; the first press's session is the one its face described | no |
| A face that had not heard of the start presses over another line | (only a sealed face could press: the same line, ok) | ok, the session | refused with no sentence, the started setup sent again | no: no session is made either way |
| A confirmed agents.json row holding the flag, Skip not a launch default | refused with the Skip sentence | ONE session without prompts and no line | the line drawn; ONE session without prompts, the create handed no extra argument | no |
| An agents.json row holding the flag that nobody confirmed | refused with the Skip sentence; once sealed, the create's gate refuses with its own sentence | no line; the gate refuses with its own sentence | the same as the build before | no |
| D29's raise and its confirm | the parent's line | D8's line, compared whole | the same, nine near misses now held by W4b | no |
| A phone, a Sessions share | H0's answers | the same | the same (probe PH) | no |

**Stated, not fixed** (D13 continued):

- (h) A confirmed row that turns prompts off another way than the one flag (`--permission-mode bypassPermissions`, or a
  program of its own as argv[0]) draws no line: silent, never false, as D4 is; Tortie reads the one flag, not Claude
  Code's option grammar or what a program does.
- (i) An agents.json reload or confirmation made while the sheet is open moves the line at the setup's next publish; a
  press over the old face in between is refused with no sentence and re-sends (D6). The setup listens for settings, not
  for the overlay.
- (j) The row is read twice, by the line and by the create's own `launchEntryFor`; a confirmation that moves inside one
  create is answered by the create's own gate, as every create's is.
- (k) A press refused after the add's wait leaves what it recorded before it (the rules version and the names, the rules
  written, the project added), as a create that failed leaves them at the parent; the next press records them again and
  starts.
- (l) A session a relaunch read back from the record is answered whatever line a press names: no window of the new
  process drew a face before it, and the record is not widened to hold a line.
- (m) `CLAUDE_CODE_CLIENT_KEY` passes Phase 379's key-name rule (lens A's nit; to the lens's knowledge Claude Code reads it
  as a client key file's path, the kind of name the `_FILE` and `_PATH` words are there to refuse). D23's rule is
  Phase 379's and the name changes no prompt; a later round, as the lens says.

**His machine.** His histories read `741106 1796406335` and `23166 1790702242` at every reading from 14:09 to the
end, before and after every run of the fixer's. His Tortie is pid 68795, never signalled. The Electron count (CLAUDE.md's
command) before the app run and at the end: the same ten processes by pid, his Tortie, its crashpad handlers and other
apps', none of the fixer's; no process naming the fixer's scratch or a `gmux-p379` socket, no `/private/var/tmp/p379*`
folder, every lock slot free at the end. The ablation clone is removed; the app run's world is kept under
`scratch/p3791/fix/probe-tmp/` (157 MB) for a re-derivation. The disk read 16 GiB free at the start and 14 GiB at the
end. Read-only commands (`grep`, `sed`, `stat`, `shasum`, `uptime`, `df`, the lock's status, `ps` for the count), the
scratch folder's `mkdir`, the clone's `cp -Rc` and the removal of its `.git` file, and one `python3` edit of a scratch
draft ran in the tool's own non-interactive shell rather than the history block; the histories did not move across any
of them. **Not run, by the brief**: smoke, smoke:t1, smoke:t3 and packaging (the main session's);
`ablation:p313` (no arm's anchor moved: SP3b's and SP3c's lines in `src/shared/ipc/sharing.ts` are untouched, and its
`orchestrator` check runs `p379-wayback` and `p379-registrar`, which read green); `conformance:machines` (the fix
touches nothing under `src/renderer/settings/` or `src/main/machines/`); a real Claude Code, a second Mac, real Funnel,
ssh and gh (forbidden: stand-ins only). The two-window race and the read after the add are driven at module level (SK6,
SK8), not through two live windows; the app run's start arms each press once from one window.
