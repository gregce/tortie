#!/usr/bin/env node
/**
 * probe:p379 — THE PHASE 379 APP RUN (build/p379/SPEC.md §11): one project
 * shared as an ORCHESTRATOR from one scratch Tortie to a second one, the link
 * arriving by `open-url`, the second Mac joining, bringing the shared folder
 * through the door and cloning the code over https, starting its orchestrator
 * with two presses (Join and Start), taking phases against his Mac, getting his
 * made-up builder keys sealed to it, and his Mac reading and (once the second
 * person allows it) writing the second Mac's orchestrator through the one
 * pairing, all measured through the REAL door beside the parent, the phone and
 * a Sessions share answered as the parent answers them throughout.
 *
 * TWO SCRATCH TORTIES AT ONCE (research 148 §7), each through
 * build/electron-run.mjs's `withElectron`, each with its own profile, HOME
 * (ZDOTDIR the same, HISTFILE=/dev/null, SHELL=/bin/sh, no TERM_SESSION_ID or
 * TERM_PROGRAM), TMPDIR, TMUX_TMPDIR and tmux socket:
 *
 *   OWNER   `<run>/owner-profile`, socket `gmux-p379o…`, its door published
 *           through the Tailscale STAND-IN on public 10000 (the stand-in says
 *           8443 is held, as his own door holds it on his Mac);
 *   JOINER  `<run>/joiner-profile`, socket `gmux-p379j…`, its door never on.
 *
 * Neither profile path is a prefix of the other, because the helper's teardown
 * ends every process whose command line holds the launch's profile path (the
 * slip research 148 §7 measured). The sockets are composed from the one
 * build/harness-socket.mjs hands this file (`gmux-p379-…` becomes
 * `gmux-p379o-…` and `gmux-p379j-…`), and each copy's TMUX_TMPDIR and TMPDIR
 * are short folders of this run's own under /private/var/tmp, so no socket of
 * either is on his server and no ssh ControlMaster path is his.
 *
 * THE LAUNCHES, never two of one copy at once:
 *
 *   1. OWNER at the PARENT (`P379_PARENT_CHECKOUT`, a BUILT 3e87955d, required:
 *      exit 2 without it): the door on and confirmed, the phone paired, the
 *      world made, a SESSIONS share joined by this file's own node client, the
 *      phone's and that client's answers recorded (PA);
 *   2. JOINER at the PARENT, alone: its listening sockets read, then quit (WL's
 *      parent half);
 *   3. OWNER at HEAD on the same profile, with no press (H0), Orchestrator
 *      Share (OS), his first rule, and his project's refreshes per hub move in
 *      the launch that made the folder (WR's first half);
 *   4. OWNER at HEAD again, the relaunch WR's second half reads, and, while it
 *      runs,
 *   5. the JOINER at HEAD (OJ to RM, SEC), so the two run at once;
 *   6. to 8. (PHASE 379.1, build/p3791/SPEC.md §8) THREE MORE JOINERS, one
 *      launch each, ONE AT A TIME once the joiner has quit and his SEC half is
 *      read, while the owner's last launch runs, in this order and with nothing
 *      moving the hub between them: STARTPARENT at the START PARENT
 *      (`P379_START_PARENT_CHECKOUT`, a BUILT 3a493fcf, where Start refuses
 *      without the sealed Skip all permissions default; exit 2 without it when
 *      SP or SE is asked), then SKIPOFF at HEAD with no settings file, then
 *      HANDEDIT at HEAD over a settings file this file writes by hand with the
 *      skip flag and no seal;
 *   9. and 10. (PHASE 379.2, build/p3792/SPEC.md §8) TWO MORE JOINERS, one
 *      launch each, ONE AT A TIME after SH, still inside the owner's last
 *      launch, each HOME holding this file's own clone of the project at `~/p1`
 *      (planted before its link, so its origin is P1's own https URL) and a
 *      plain `~/elsewhere`: ADOPTPARENT at the OPEN PARENT
 *      (`P379_OPEN_PARENT_CHECKOUT`, a BUILT cec8c95e, where Settings' Open
 *      does nothing for an Orchestrator join and Into names the first free
 *      folder; exit 2 without it when IP or OQ is asked), then ADOPTHEAD at
 *      HEAD.
 *  11. and 12. (PHASE 379.6, build/p3796/SPEC.md §8) ONE MORE JOINER after
 *      ADOPTHEAD, still inside the owner's last launch, its HOME holding this
 *      file's own clone at `~/p1` as ADOPTHEAD's does: REJOINPARENT, launched
 *      first at the REJOIN PARENT (`P379_REJOIN_PARENT_CHECKOUT`, a BUILT
 *      3fed991f, 0.122.0, where a second join after Leave adopts the first
 *      join's copy and Start refuses; exit 2 without it when RU is asked),
 *      naming no socket so its scratch server outlives the quit, ended by the
 *      native Quit row clicked in main; then again at HEAD over the SAME
 *      profile, naming its socket (the update).
 *  13. to 15. (PHASE 383, build/p383/SPEC.md §8) TWO MORE JOINERS after
 *      REJOINPARENT, one launch at a time while the owner runs, each finding
 *      this file's LOGGING GIT first on its PATH and its login shell's (every
 *      git the app runs read from outside it): COPYPARENT at the COPY PARENT
 *      (since Phase 383.1 `P3831_PARENT_CHECKOUT`, a BUILT 190b90d2, 383 as
 *      landed, where the default adopts an open project holding the share's
 *      remote with no press; exit 2 without it when CP is asked, and exit 2
 *      whenever the retired `P383_PARENT_CHECKOUT` is set), its HOME holding
 *      `~/notes`, a copy whose origin is the share's remote, opened before the
 *      link, and no `~/p1`; then
 *      COPYHEAD at HEAD, its HOME holding `~/notes` (CH, its first arm) and the copies CO to CX read, launched
 *      once (naming its socket) or, when CR is asked, twice over the same
 *      profile: first naming no socket and ended by the native Quit row, then
 *      again naming it. Before any press each copy's main has `ui:popupMenu`,
 *      `Menu.prototype.popup` and `dialog.showOpenDialog` replaced through its
 *      inspector by recorders that answer the run's script, so no native menu
 *      and no folder panel opens on his screen.
 *
 * Only each copy's LAST launch names its socket (4, 5, each of 6 to 10, 12,
 * and since Phase 383 copyparent's and copyhead's last), so the sessions PA made live through every arm and the helper's census
 * reads his session names, read only, around each of those launches; its
 * teardown ends each scratch server. The three start copies and the three adopt
 * copies are each of role joiner (the dial relay, GIT_SSL_CAINFO and the
 * preload, the joiner's own Tailscale and DNS stand-ins, its door never on)
 * with a profile, HOME, short TMPDIR and TMUX_TMPDIR and socket of their own:
 * `<run>/startparent-profile` (`gmux-p379q…`), `<run>/skipoff-profile`
 * (`gmux-p379f…`), `<run>/handedit-profile` (`gmux-p379h…`),
 * `<run>/adoptparent-profile` (`gmux-p379b…`), `<run>/adopthead-profile`
 * (`gmux-p379a…`), `<run>/rejoinparent-profile` (`gmux-p379r…`), and since
 * Phase 383 `<run>/copyparent-profile` (`gmux-p379c…`) and
 * `<run>/copyhead-profile` (`gmux-p379d…`); no profile path of the ten is a
 * prefix of another.
 *
 * WHAT IS REAL. The owner's door, published through the STAND-IN Tailscale
 * (build/p330/tailscale-standin.mjs behind GMUX_TAILSCALE_BIN, preflighted by
 * sha256 before every launch, the process table sampled every second: a real
 * Tailscale FAILS the run); each copy's name check asks its OWN
 * build/p332/dns-standin.mjs IN THIS PROCESS on 127.0.0.1; the phone is
 * build/p316/node-phone.mjs, paired through the stand-in's forwarder with
 * mutual TLS. The joiner dials the owner's door through GMUX_HARNESS_SHARE_DIAL
 * (378 D33) on a relay of THIS file's own on 127.0.0.1, which writes the PROXY
 * v2 header Funnel's ingress writes, from a source of its own (198.51.100.20),
 * and which CU cuts and restores (and, for IL alone, passes a client's
 * half-close on and holds the door's side until the door closes it); the Sessions joiner of PA and H0 is this
 * file's own node client through a second relay from a third source.
 *
 * THE CODE IS SERVED HERE. A bare repository this run makes (`<run>/served/
 * p1.git`, a README and six megabytes of random blobs, so the second Mac's Code
 * row is seen running), served by `git http-backend` behind a node https server
 * on 127.0.0.1 with a CA and a leaf certificate this run makes with LibreSSL
 * (/usr/bin/openssl), trusted only through GIT_SSL_CAINFO in the joiner's
 * environment and in this file's own git. The owner's project P1 is this file's
 * own clone of it, so P1's `origin` is that https URL and an Orchestrator share
 * of P1 can be made (D13). Every git this file runs itself has HOME and
 * GIT_CONFIG_GLOBAL in scratch and GIT_CONFIG_NOSYSTEM=1; the app's own clone
 * reads the joiner's scratch HOME and nothing else. No repository, remote,
 * credential or git config of his is read.
 *
 * THE LINK NEVER REACHES LAUNCHSERVICES. No `open`, no `lsregister`, no Apple
 * Event, no `osascript`, no `setAsDefaultProtocolClient`: the link reaches the
 * joiner's main as an `open-url` EVENT, emitted in main. COLD: a preload this
 * file writes at run time (NODE_OPTIONS `--require`, the joiner's main only,
 * guarded on `process.type === 'browser'`) reads the link from a file this run
 * made OUTSIDE both profiles and HOMEs, deletes it, and emits the event before
 * `ready`. WARM: through the joiner's main inspector with the window up. The
 * same preload records every DNS lookup, outgoing socket and HTTP request and
 * every invoke answer, REPLACES the protocol-client calls and Electron's
 * clipboard with recorders that never call the real ones, and starts Crashpad
 * with `ignoreSystemCrashHandler`, so the one deliberate crash SEC makes is a
 * dump in the joiner's own scratch profile and never a report under his
 * ~/Library/Logs/DiagnosticReports (it changes nothing Tortie decides). The
 * owner gets the same recorders through its inspector once it is up.
 *
 * THE AGENTS ARE STAND-INS. `claude` and `codex` resolve, in each copy's
 * scratch login shell, to build/p318/stand-in.mjs's wrappers; this file's
 * `claude` wrapper is p318's with three changes: it first logs ITS OWN argv,
 * its folder and the NAMES of its environment (never a value) to a file in the
 * stand-ins' folder; it hands the stand-in a LINK to the `--settings` file
 * Tortie writes under the profile (so a session outlives the launch that made
 * it); and a session started in `<p1>/p379-rec` is build/p337/key-recorder.mjs
 * instead. Every other probed row is hidden (build/hidden-agents.mjs, its
 * precheck asked) and each copy's own `agents:list` is read back: exit 2 unless
 * only the stand-ins resolved. NO VENDOR PROCESS RUNS AND NO MODEL TURN IS
 * SPENT. The second Mac's `orchestrator` is that stand-in, and this file reads
 * its environment's VALUES with `ps -E` of its own pid, and nobody else's.
 *
 * THE KEYS ARE MADE UP. Three names (`P379A_API_KEY`, `P379B_TOKEN`,
 * `P379C_SECRET`) with canary values minted per run live in the OWNER's
 * scratch dotfiles (every file a login shell reads, so whichever shell the app
 * asks finds them); no key of his is read, and no value is ever printed: every
 * reading carries a count, a sha256 or a boolean in its place.
 *
 * THE ARMS (SPEC §11), each graded on the stand-ins' own logs, this file's own
 * `capture-pane`, this file's own git and file reads and the words the apps
 * drew, never on a verb's report:
 *   PA   the parent as owner: the door on, the phone paired, its reads, a
 *        Sessions share and this file's node joiner, the manifest at 20
 *   H0   HEAD on the same profile: confirmed with no press; the manifest at 21
 *        with every parent row; the phone's and the Sessions joiner's answers
 *        the parent's but the named clock fields
 *   OS   Share Project… with Mode Orchestrator: the sheet, D13's line, Make
 *        link, the link with `m=o`, the hub and the folder made, the project's
 *        repository untouched
 *   OJ   the link at the joiner, cold and warm: the Orchestrator join sheet,
 *        nothing sent before Join; Join; the six setup rows to done, read
 *        against the disk and git at three moments; only Join pressed
 *   KS   Send keys on his notice: the joiner's Keys row and his sentence
 *   ST   Start on the joiner (its danger default planted by the settings
 *        store's own write, the press waiting, since Phase 379.1, for the line
 *        the plant draws): ONE session, the skip flag, every canary in its
 *        environment; only Join and Start pressed in all
 *   SEC  every canary searched as bytes and base64: every file under both
 *        profiles and HOMEs, both logs, both manifests and WALs, every process's
 *        arguments, the joiner's environments, every invoke answer, the joiner's
 *        tmux environment and message log, a crash dump of the joiner's main
 *   TT   the team in both docks
 *   TK   `shared take 555` on the joiner, then on his Mac
 *   RC   200 rounds of both commands racing one key
 *   CU   the joiner's line cut while his Mac makes 50 commits, then restored
 *   RL   a rules edit, read by the joiner before and after Accept, and again
 *   WB   his dock lists the joiner's orchestrator; five screens; 100 keys at
 *        Read; the second person's raise over D29's line as Phase 379.1 moved
 *        it, a confirm over the parent's line refused first; his keys land
 *   IL   (the third fix round, his ruling (b)) the idle join's lines AS THE
 *        DOOR COUNTS THEM: the joiner's relay passes every line opened from
 *        here as Funnel's ingress does (the client's half-close on to the
 *        door, the door's side held until the door closes it), every line is
 *        cut first, and each state is held 16 s then counted 26 s: no pane on
 *        either Mac (1), his way-back pane open (1), one pane on the joiner
 *        (2); the lines a phone behind the same address is left, printed
 *   WL   the joiner's listening sockets beside the parent joiner's
 *   DL   20 keys from his way-back pane: printed
 *   WR   his project's refreshes per hub move, before and after a relaunch:
 *        printed
 *   RM   Remove from his Settings: the joiner refused, its strip and command
 *        say so, his section gone, `<label> keeps the keys it was sent.`
 *   SP   (Phase 379.1) the start parent with Skip off: its refusal and Open
 *        Launch defaults, Start off, its own start refused with nothing
 *        following for 10 s; Skip sealed by the store's own write: its face
 *        follows, and ONE session whose stand-in's own argv holds the skip flag
 *   SO   (Phase 379.1) HEAD with Skip off: no line, no refusal, Start on; the
 *        line following Launch defaults both ways on the same sheet within 5 s;
 *        ONE session whose stand-in's own argv holds no skip flag, the press
 *        naming no line, only Join and Start pressed
 *   SH   (Phase 379.1) HEAD over a settings file written by hand with the flag
 *        and no seal: read as off, the same face as SO's, ONE session with no
 *        skip flag
 *   SE   (Phase 379.1) with Skip sealed, HEAD's ready face (SO's) and argv
 *        flags (ST's) equal the start parent's (SP's)
 *   IN   (Phase 379.2) Into against the Code row: the joiner's own OJ, nothing
 *        at ~/p1, reads `~/p1` (main's arrival, the row drawn, the Code row
 *        drawn); adopthead, its clone at ~/p1, reads `~/p1 or ~/p1-2` with its
 *        hover, at most 32 words, and after Join, the only press, the Code row
 *        adopts `~/p1` with nothing cloned and the plant's HEAD and status kept
 *   IP   (Phase 379.2) adoptparent: the open parent's Into names `~/p1-2`
 *        while its Code row adopts `~/p1`, measured (FAIL when it does not)
 *   OP   (Phase 379.2) adopthead after Start: Settings' Open brings the main
 *        window (shown and focused by main, recorded and never really called)
 *        onto the clone's project with the orchestrator in front, by one
 *        `sharing:started` carrying the folder; the orchestrator ended and
 *        removed, the project alone; the clone taken away, main's own
 *        `That folder does not exist.`; nothing made at each (since Phase
 *        379.6, (3) on the second join's session and its `~/p1-2`)
 *   OQ   (Phase 379.2) adoptparent after Start: Open moves nothing for 5 s
 *   RJ   (Phase 379.2, MOVED ON PURPOSE by Phase 379.6) adopthead: Leave, then
 *        `~/p1` read twice at least 6 s apart (every entry outside `.git` by
 *        kind, mode, bytes, link and mtime; `.git` by HEAD, config, refs and
 *        status) and equal, else UNREADABLE; his fresh link: Into `~/p1-2`
 *        alone, the arrival with no intoExisting; Join, the only press; the
 *        Code row `~/p1-2`, a fresh clone of P1's remote, no clone folder
 *        left; Start draws no refusal and makes ONE `orchestrator` there, its
 *        stand-in launched once, its marker the second join's share; `~/p1`
 *        after Start as it was after Leave
 *   RU   (Phase 379.6) rejoinparent: at the rejoin parent a join, Leave, a
 *        second join (Into `~/p1 or ~/p1-2`, Code `~/p1`) and Start drawing
 *        `Tortie could not write the rules. Nothing was started.` with nothing
 *        made (FAIL when the parent does not show it); then HEAD over the same
 *        profile: that join's Code row `~/p1-2` within 60 s, one clone, Start
 *        makes ONE `orchestrator` there with the second share's marker, and
 *        `~/p1` as launch 1 left it
 *   CP   (Phase 383, MOVED ON PURPOSE by Phase 383.1) copyparent at the copy
 *        parent, 383 as landed: the hostile owner. ~/notes, a copy whose origin
 *        is the share's remote, opened before the link, no ~/p1, and NO press
 *        but Join and Start: Into ~/p1; the Code row done with ~/notes, nothing
 *        cloned; the setup's origin read and files-door git ran in ~/notes
 *        before Start; Start makes ONE orchestrator in ~/notes, its marker this
 *        join's share. The arm is the measurement: FAIL when the parent does
 *        not show the defect
 *   CH   (Phase 383.1) copyhead's first arm, the same attack at HEAD with no
 *        press but Join and Start: Into ~/p1; ONE fresh clone ~/p1; no copy
 *        asked for and no native menu; no git of the setup or the files door
 *        in ~/notes from the link to Start's answer; ~/notes byte for byte
 *        (every entry, its HEAD, config, refs and status, and every file of
 *        .git but its index) with no .tortie-shared; Start makes ONE
 *        orchestrator in ~/p1, its marker this join's; then the join is left,
 *        its session ended and ~/p1 removed, so the next arm's HOME is 383's
 *   CO   (Phase 383, MOVED ON PURPOSE by Phase 383.1) copyhead: ~/code/p1
 *        opened; Into ~/p1 at rest (no process before a press) and still ~/p1
 *        once pressed and dismissed; Join alone; the Code row clones ~/p1;
 *        then the Code row's press offers ~/code/p1 (main · no changes) and A
 *        fresh copy in ~/p1, and ~/code/p1 pressed: done there, no
 *        .tortie-shared before Start; ONE session in it; the marker after;
 *        ~/code/p1 as planted; ~/p1 Tortie's finished clone left whole or gone
 *        with no clone folder (printed which), then removed; the setup's git
 *        there D6's alone, none moving a copy, none in a planted folder no
 *        candidate names
 *   CD   (Phase 383, MOVED ON PURPOSE by Phase 383.1) ~/work/p1 on feature
 *        with two changes, opened: the menu's line feature · 2 uncommitted
 *        changes, and its item PRESSED: Into ~/work/p1 or ~/p1; Join; nothing
 *        cloned; Start in it; every file byte for byte, HEAD, refs, config and
 *        status equal, no moving git
 *   CK   (Phase 383) Use a folder I already have…, the panel answered by the
 *        run: a cancel, another remote, another share's copy, a linked shared
 *        folder, a link to a copy (each its sentence, Into kept), ~/mine/p1
 *        chosen; Join; Start in it; every refused folder as it was
 *   CW   (Phase 383, MOVED ON PURPOSE by Phase 383.1) ~/wt/p1, a worktree of
 *        ~/code/p1, opened: offered with feature, its item PRESSED: Into
 *        ~/wt/p1 or ~/p1; Join; nothing cloned; Start in it; the worktree as
 *        planted
 *   CF   (Phase 383) ~/p1 a copy: A fresh copy in ~/p1-2 chosen before Join;
 *        ~/p1-2 cloned; ~/p1 as planted, no shared folder
 *   CR   (Phase 383) a choice made on the setup sheet (~/keep/p1 through the
 *        panel), the native Quit, a relaunch: the sheet draws it, Start uses
 *        it, ~/p1 untouched
 *   CX   (Phase 383) the attack: a copy whose .git/config names eleven
 *        programs (a file monitor, five hooks, filter drivers, one
 *        empty-named, an alternate-refs command, a FIFO excludes file), each
 *        a canary recording the git that ran it, picked and started: none
 *        before Start, none ever from the setup's or the files door's git
 *        (a control copy shows them writing); then a copy swapped for a link
 *        after Join: Start draws That folder changed since you chose it.
 *        Choose again. and makes nothing, both folders as they were
 *   CM   (Phase 383) stated, not driven: a project on another machine is
 *        never offered; the run has no second machine, and the vitest row CC3
 *        is its proof
 *   PH   the phone throughout: its answers H0's but the clock (since Phase
 *        379.1, one point more after the start copies, since Phase 379.2 one
 *        more after adopthead, since Phase 379.6 one more after
 *        rejoinparent, and since Phase 383 one more after copyhead)
 *   RUN  hygiene (since Phase 379.1, over the start copies too, since Phase
 *        379.2 over the adopt copies and their plants, since Phase 379.6
 *        over rejoinparent's two launches, and since Phase 383 over the copy
 *        copies, their plants and their menu and panel recorders)
 *
 * WHAT IT NEVER PRINTS. A link, its secret or keys, a canary value, and the
 * joining Mac's label (which the joining copy chooses, and may be a computer's
 * name): every reading carries a sha256 or a boolean in their place.
 *
 * WHAT IT REFUSES TO DO. It never names the person's tmux server (it refuses a
 * socket that is not a `gmux-p379` harness socket); his session names are read
 * only by the helper's own census around the two launches that name a socket.
 * It binds no real interface and dials nothing but 127.0.0.1, never runs a real
 * `tailscale`, never asks real DNS, reads no keychain and no credential (every
 * Electron runs `--use-mock-keychain`), opens no store but this run's scratch
 * profiles', reads `ps -E` only for processes of this run, and signals only the
 * pids this run started or whose command line names this run's folder, each
 * read again by `ps` first, never by pattern. No screenshot. It reads his shell
 * history's size and modified time, under the ACCOUNT's home, and nothing else.
 *
 * HOW LONG. 225 to 384 s for every arm at both builds before Phase 379.1
 * (CLAUDE.md's row), and 430 s with its three start copies (the Phase 379.1
 * integrator's one run, 2026-12-04, at load averages of 6 to 72; SP 19 s, SO
 * 9 s and SH 9 s of it). 469 s with Phase 379.2's two adopt copies (the Phase
 * 379.2 integrator's one run, 2026-12-04, at load averages of 31.9 falling to
 * 13.3; adoptparent 12 s and adopthead 43 s of it), and 453 s in its fix
 * round's run, every arm passing (load averages of 7.3 rising to 42.6 and
 * falling to 14.4; adoptparent 17 s and adopthead 27 s by the log's stamps).
 * 503 s with Phase 379.6's rejoinparent, every arm passing (the Phase 379.6
 * integrator's second run, 2026-12-07, at load averages of 43.6 falling to
 * 20.1; rejoinparent's two launches 17 s and 15 s of it), and 685 s in its
 * first run at 3.3 rising to 31.3, which waited out RUN's 180 s history check.
 * RU's first launch quits by the native Quit row with main's inspector let go
 * first: held across the quit, a Node process waits for its debugger to
 * disconnect and never ends (measured by that integrator). Phase 383's two copy
 * copies (CP to CX): 633 s for every arm with them, all 38 passing (the Phase 383
 * integrator's second run, 2026-12-08, at load averages of 35 falling to 12; CP
 * 12 s and the copyhead launch 116 s of it). Its first run read CP, CO, CD and CW
 * UNREADABLE because the logging git was put first on PATH and never written,
 * SO, SH and SE FAIL because the sheet readers counted the copy press among a
 * sheet's buttons, and RJ UNREADABLE because it read the first join's marker
 * before Start, which D12 moved to Start; the integrator fixed all three.
 * Phase 383.1 (build/p3831/SPEC.md §8) re-aims CP at its own parent, adds CH
 * (one join, one clone and one Start more) and moves CO, CD and CW: 655 s
 * for every arm (its integrator, 2026-12-08, at load averages of 44 rising to
 * 75 and falling to 28), 39 passed and CM not driven.
 *
 * VERIFIERS ONLY: it starts Electrons. Take the orchestrator's lock.
 *
 *   npm run build && P379_PARENT_CHECKOUT=<a BUILT 3e87955d> P379_START_PARENT_CHECKOUT=<a BUILT 3a493fcf> P379_OPEN_PARENT_CHECKOUT=<a BUILT cec8c95e> P379_REJOIN_PARENT_CHECKOUT=<a BUILT 3fed991f> P3831_PARENT_CHECKOUT=<a BUILT 190b90d2> npm run -s probe:p379
 *   P379_ARMS=OS,OJ,…   the arms to run (default all; PA, H0 and RUN are always read; SE needs SO, SP and ST; IN
 *                       needs OJ; OP's (3) follows RJ when RJ is asked; CO's join runs whenever CD, CK or CW is
 *                       asked, and CX runs after CR's relaunch when CR is asked; since Phase 383.1 CH runs
 *                       first in copyhead's first launch, and ~/notes stays open for the arms after it)
 *   P379_KEEP=1         keep the scratch world for a re-derivation
 *   P379_OUT_DIR=<dir>  where the report goes (default out/p379)
 *   node build/p379/probe-p379.mjs --grader-self-test   every grader on build/p379/fixtures/graders.json and on the
 *                                                       probe review's recorded.json (the integrator's own run on
 *                                                       3e87955d, scrubbed); starts nothing
 *   node build/p379/probe-p379.mjs --list-graders       every arm and its clauses; starts nothing
 *   node build/p379/probe-p379.mjs --preflight          the parent, the start parent (when SP or SE is asked), the open
 *                                                       parent (when IP or OQ is asked), the rejoin parent (when RU is
 *                                                       asked), the copy parent (when CP is asked: 383, holding
 *                                                       src/main/sharing/copies.ts and naming no
 *                                                       defaultCandidatesAfterJoin; HEAD holding both when CH to CX
 *                                                       are; refused whenever P383_PARENT_CHECKOUT is set), out/, the stand-ins, openssl,
 *                                                       git, tmux on PATH, and (the fix round) the hub reader over a
 *                                                       scratch hub it makes and removes; starts only git
 *
 * Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or
 * an arm could not be READ. A launch refused because an agent other than the
 * stand-ins could run is no run, exit 2. A missing reading is UNREADABLE, never
 * a pass and never the app's failure.
 */

import { spawn, spawnSync } from 'node:child_process';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createPrivateKey,
  createPublicKey,
  diffieHellman,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as signWith
} from 'node:crypto';
import {
  chmodSync,
  copyFileSync,
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  symlinkSync,
  utimesSync,
  writeFileSync
} from 'node:fs';
import { createServer as httpsServer } from 'node:https';
import { createServer as netServer, connect as netConnect } from 'node:net';
import { loadavg, tmpdir, userInfo } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script, createContext, runInContext } from 'node:vm';

// A STATIC import, as every probe's: gate:electron counts the scripts that reach the helper by this line
// (its usesHelper), and a dynamic import read as not reaching it. Importing the helper starts nothing.
import { withElectron, withoutDevRenderer } from '../electron-run.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (x) => createHash('sha256').update(x).digest('hex');

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE
// ---------------------------------------------------------------------------

/**
 * The parent this phase is measured against: origin/main 3e87955d, 0.119.0 (Phases 377, 378, 378.1 and
 * 378.3). The phase was specified and built on 68e59e0b and moved onto it before integration (SPEC §As built).
 */
export const SNAPSHOT = '3e87955d';
/**
 * PHASE 379.1 (build/p3791/SPEC.md §8): the START PARENT SP is measured against, origin/main 3a493fcf (Phases 379
 * and 378.2 as landed), where Start refuses without the sealed Skip all permissions default. SNAPSHOT stays the
 * parent of every arm written against a build with no Orchestrator (PA, WL's parent joiner).
 */
export const START_SNAPSHOT = '3a493fcf';
/**
 * PHASE 379.2 (build/p3792/SPEC.md §8): the OPEN PARENT IP and OQ are measured against, origin/main cec8c95e (Phase
 * 379.1 landed), where Settings' Open does nothing for an Orchestrator join after Start and Into names the first free
 * folder, and the only one of the three parents that starts a session without Skip all permissions.
 */
export const OPEN_SNAPSHOT = 'cec8c95e';
/**
 * PHASE 379.6 (build/p3796/SPEC.md §8): the REJOIN PARENT RU's first launch is measured against, 3fed991f, 0.122.0 as
 * published, where a second Orchestrator join after Leave adopts the copy the first join used, whose `.tortie-shared`
 * names the first join's share, and Start answers `Tortie could not write the rules. Nothing was started.`
 */
export const REJOIN_SNAPSHOT = '3fed991f';
/** PHASE 379.6: the question the cure adds to src/main/sharing/folder.ts; a checkout that declares it is not the rejoin parent. */
export const REJOIN_CURE_NAME = 'sharedFolderAdmits';
/**
 * PHASE 383 (build/p383/SPEC.md §8), RE-AIMED BY PHASE 383.1 (build/p3831/SPEC.md D11): the COPY PARENT CP is
 * measured against. Phase 383 named 220d6ef3 here, where an open copy got a second clone; since Phase 383.1 it is
 * origin/main 190b90d2, 383 as landed (unreleased), where the default adopts ANY open local project whose origin is
 * the share's remote with no press, which a hostile owner who knows that remote can aim at (the commit's review).
 */
export const COPY_SNAPSHOT = '190b90d2';
/** PHASE 383: the file 383 adds (D1); the copy parent and HEAD both hold it since Phase 383.1. */
export const COPY_CURE_FILE = 'src/main/sharing/copies.ts';
/**
 * PHASE 383.1 (D1, D11): the default's own walk, which lists no project; a checkout whose setup.ts names it is HEAD,
 * not the copy parent, and HEAD must name it for CH to CX to measure the phase.
 */
export const COPY_CURE_NAME = 'defaultCandidatesAfterJoin';
/** PHASE 383.1 (D11): the variable Phase 383 read for its parent, retired; a run that sets it is refused, exit 2. */
export const RETIRED_COPY_PARENT_VAR = 'P383_PARENT_CHECKOUT';
export const COPY_PARENT_VAR = 'P3831_PARENT_CHECKOUT';
/*
 * PHASE 380 (build/p380/SPEC.md D11): H0's Sessions joiner moved on purpose. A held device's `/v1/sessions` rows name
 * each session's agent since Phase 380, so HEAD's answer to the joiner PA joined names `claude` on every row and the
 * parent's names none: H0 holds HEAD's reads to the parent's with each row's agent taken out, and reads the agents on
 * their own (every one Claude Code's, a Claude Code scope's). The recorded run of 3e87955d now answers FAIL on that
 * one clause, named in build/p379/fixtures/recorded.json. Orchestrator does not move: every other arm is as it was.
 */
/** The owner's public name, made up; its first label is the join sheet's From and his Mac's name on the second Mac. */
export const OWNER_NAME = 'p379-owner.tail00000.ts.net';
export const JOINER_NAME = 'p379-joiner.tail00000.ts.net';
export const FROM = 'p379-owner';
/** The public port: the stand-in says 8443 is held, so the door takes 10000 (research 148 §7). */
export const PUBLIC_PORT = 10000;
/** The PROXY v2 sources the two relays write (TEST-NET-2), apart from the stand-in's 203.0.113.7. */
export const JOINER_SOURCE = '198.51.100.20';
export const SESSIONS_SOURCE = '198.51.100.30';
/** The project's name as the link carries it: the folder's own name. */
export const PROJECT_NAME = 'p1';
export const NAMES = Object.freeze({ std: 'p379-std', rec: 'p379-rec', shell: 'p379-shell', two: 'p379-two' });
/** The one session Start makes on the second Mac (D20). */
export const ORCHESTRATOR_NAME = 'orchestrator';
/** Claude Code's flag that turns its permission prompts off (src/main/agents/flags.ts). */
export const SKIP_FLAG = '--dangerously-skip-permissions';
export const LABEL_PHONE = 'p379 phone';
export const LABEL_SESSIONS = 'p379 sessions mac';
/** What the phone types into the P1 shell at each build, with no Enter (PA, H0). */
export const KEYS_TEXT = '# p379';
/** What this run pastes: never his pasteboard. */
export const PASTE_TEXT = 'p379 paste';
/** The fields an answer may carry that a clock moves, each named, and nothing else (as probe:p378's H0). */
export const CLOCK_FIELDS = Object.freeze(['at', 'ageText', 'blockedSince', 'lastMessageText', 'turn', 'revision']);
/** How long a moved history is waited on, starting nothing, before it is read again. */
export const HISTORY_QUIET_MS = 180_000;
/** The made-up builder key names (D23's allow shape: an upper-case name ending _API_KEY, _TOKEN or _SECRET). */
export const KEY_NAMES = Object.freeze(['P379A_API_KEY', 'P379B_TOKEN', 'P379C_SECRET']);
/**
 * The brief's ceilings (SPEC §6: "the brief's word counts are the ceiling"); since Phase 379.2 (build/p3792/SPEC.md
 * §5) the Orchestrator join sheet reads 32 where Into names two folders.
 */
export const WORDS = Object.freeze({ shareOrch: 45, joinOrch: 30, joinOrchEither: 32, setup: 38, ready: 42, rule: 33, notice: 10, team: 20, strip: 9 });
/** The id nobody has, and a question id of the right shape. */
export const UNKNOWN = 'no-such-session-0';
export const FIXTURE_W = '0123456789abcdef0123456789abcdef';
export const FIXTURE_Q = '0379037903790379-1';
/** The phone's reads at every point (PA, H0, PH). */
export const READ_KEYS = Object.freeze(['blocked', 'sessions', 'sessions all', 'sessions agent=claude', 'session shell']);
/** The Sessions joiner's reads (PA, H0): its list and one page of a session in its scope. */
export const SJ_READ_KEYS = Object.freeze(['sessions', 'session std']);
/** The unknown-id entries the phone asks at PA and H0, by key: method, target, body (probe:p377's shapes). */
export const UNKNOWN_ENTRIES = Object.freeze([
  ['GET /v1/session unknown', 'GET', `/v1/session?id=${UNKNOWN}`, null],
  ['GET /v1/screen unknown', 'GET', `/v1/screen?id=${UNKNOWN}`, null],
  ['POST /v1/choose unknown', 'POST', '/v1/choose', { mark: 'abcdefabcdef', marker: '1', question: FIXTURE_Q, session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/say unknown', 'POST', '/v1/say', { session: UNKNOWN, text: 'hello', write: FIXTURE_W }],
  ['POST /v1/keys unknown', 'POST', '/v1/keys', { dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: FIXTURE_Q, write: FIXTURE_W }],
  ['POST /v1/paste unknown', 'POST', '/v1/paste', { dialog: null, session: UNKNOWN, text: 'x', turn: FIXTURE_Q, write: FIXTURE_W }]
]);
/** D12: the Read list, sorted, and an Orchestrator invite's stored routes (the Read list and the four peer routes). */
export const READ_ROUTES = Object.freeze(['blocked', 'screen', 'scrollback', 'session', 'sessions', 'turns']);
export const PEER_ROUTES = Object.freeze(['answer', 'hold', 'propose', 'pull']);
export const ORCH_ROUTES = Object.freeze([...READ_ROUTES, ...PEER_ROUTES].sort());
/** D7: the two HKDF infos an invite's presentation is sealed and challenged under, and the proof's algorithm (378's). */
export const SHARE_PAIR_INFO = 'tortie-share-pair-v1';
export const SHARE_CHALLENGE_INFO = 'tortie-share-challenge-v1';
export const PRESENT_ALGORITHM = 'tortie-pocket-present-v1';
/** D24: the release's HKDF info and the first line of its additional data. */
export const SHARE_KEYS_INFO = 'tortie-share-keys-v1';
export const SHARE_KEYS_AAD = 'tortie-share-keys-seal-v1';
/** D1: the hub's share id, the first 32 hex of sha256 over this info and his folder. */
export const HUB_ID_INFO = 'tortie-share-hub-v1';
/** D8: the command waits this long for an answer before it says Tortie did not answer. */
export const COMMAND_WAIT_S = 15;
/** D32 and D10: a hold answers within 12 s; a take on one Mac is seen on the other within one hold and its gather. */
export const ONE_HOLD_MS = 12_000 + 3_000;
/** RC: the rounds of the race (the entry's "200 times"). */
export const RACE_ROUNDS = 200;
/** CU: the commits his Mac makes while the joiner's line is cut (the entry's "a clone that missed 50 commits"). */
export const CATCH_UP_COMMITS = 50;
/** WR and DL: what is printed. */
export const WR_MOVES = 5;
export const DL_KEYS = 20;
/**
 * WB (the probe review): the turn that ends the `ask` screen's question the agent's own way before his keys are
 * typed, long enough for the second Mac's activity reader to see it working (its slowest tick is 2 s) before its
 * `Stop`, so the session leaves `needs_input` by its own behaviour and never by a key of his.
 */
export const WB_TURN_MS = 4_000;
/**
 * IL (the third fix round, his ruling (b) of 2026-12-03): the lines an idle Orchestrator join holds AS THE DOOR
 * COUNTS THEM, at most D14's in each state, whatever the moment: no pane on either Mac, 1; his way-back pane open and
 * none on the second Mac, 1; one pane on the second Mac and none on his, 2 (the parent's Sessions join: 1 and 2).
 * A state is held IL_SETTLE_MS first (a pane closed lets its held read end, 10 s, and its line close, 4 s), then
 * counted IL_WINDOW_MS (two holds and more).
 */
export const IL_D14 = Object.freeze({ none: 1, wayback: 1, one: 2 });
export const IL_SETTLE_MS = 16_000;
export const IL_WINDOW_MS = 26_000;
/** The door's lines for one source (`PER_SOURCE_MAX`): what a phone behind the same public address is left is this less the join's. */
export const IL_SOURCE_LINES = 4;

// ---------------------------------------------------------------------------
// THIS FILE'S OWN READINGS (Method 1): transcribed from SPEC §4, §6 and D18,
// never imported from the app, so the app is held to the spec.
// ---------------------------------------------------------------------------

const DAYS = Object.freeze(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
const pad2 = (n) => String(n).padStart(2, '0');
/** D13 (378's D3 form): the one hashed line the share sheet draws, local time, 24-hour; an Orchestrator share adds the shared folder. */
export function shareLineOf(name, folder, end, orchestrator = false) {
  const d = new Date(end);
  return `Lets the first Mac that opens your link before ${DAYS[d.getDay()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())} read your Claude Code sessions of ${name} (${folder})${orchestrator ? ' and use its shared folder' : ''}.`;
}
/**
 * D29: the line the second person confirms to give his Mac Read and write, as Phase 379.1 moved it (D8 of
 * build/p3791/SPEC.md): true whether the session's permission prompts are on or off.
 */
export const giveLineOf = (mac, name) => `Lets ${mac} type into your Claude Code sessions of ${name}, and do anything they can.`;
/** D29's line at the parents (3a493fcf and before), which WB confirms first and HEAD must refuse. */
export const parentGiveLineOf = (mac, name) => `Lets ${mac} type into your Claude Code sessions of ${name}. They start without permission prompts.`;
/** HH:MM of an epoch, local time. */
export const clockOf = (at) => {
  const d = new Date(at);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};
/** §6's words, by value. */
export const STARTS_LINE = 'Starts without permission prompts.';
/** PHASE 379.1: the start parent's refusal and the button it draws in Review's place (build/p3791/SPEC.md §0.1), by value. */
export const SKIP_SENTENCE = 'Turn on Skip all permissions for Claude Code in Launch defaults first.';
export const OPEN_LAUNCH_DEFAULTS = 'Open Launch defaults';
/** PHASE 379.1 (SO, SH): Claude Code's flags that change its permission prompts, none in an argv made with Skip off. */
export const PROMPT_FLAGS = Object.freeze([SKIP_FLAG, '--allow-dangerously-skip-permissions', '--permission-mode']);
/** PHASE 379.1 (SO): the ready line follows Launch defaults within this, both ways. */
export const FOLLOW_MS = 5_000;
/** PHASE 379.1 (SP): how long nothing may start after the start parent's own refused start. */
export const START_QUIET_MS = 10_000;
/** PHASE 379.1 (D4 of build/p3791/SPEC.md): the ready face's buttons, in order, with no line about prompts. */
export const OFF_BUTTONS = Object.freeze(['Review', 'Later', 'Start']);
/** PHASE 379.1 (SH): the settings file written by hand into its profile before the launch, the skip flag and no seal. */
export const HAND_SETTINGS = `${JSON.stringify({ version: 1, settings: { launchDefaults: { claude: [SKIP_FLAG] } } })}\n`;
export const stripRead = (from) => `Read only. ${from} has not let this Mac write.`;
export const STRIP_RW = 'Read and write.';
/** The pane's two sentences for a key it did not send (src/shared/screen-copy.ts), read by WB's diagnostic. */
export const QUESTION_MOVED_LINE = 'The question on this session changed since your terminal was drawn. Nothing was typed.';
export const NOT_TYPABLE_LINE = 'This session cannot take keys now. Nothing was typed.';
export const takesWaitStrip = (mac) => `${mac} is not answering. Takes and notes wait.`;
export const noticeOf = (label, name) => `${label} joined ${name}.`;
export const sentKeysOf = (n, label) => `Sent ${String(n)} keys to ${label}. Remove cannot take them back.`;
export const keepsKeysOf = (label) => `${label} keeps the keys it was sent.`;
export const ruleChangedOf = (mac) => `${mac} changed a rule.`;
export const keysRowOf = (n, mac) => `${String(n)} from ${mac}, sealed`;
/** The command's lines (§6): what an agent reads. */
export const takenOf = (key) => `${key} is yours`;
export const heldOf = (key, label) => new RegExp(`^refused\\. ${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} is held by ${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} since [0-9]{2}:[0-9]{2}Z$`);
export const notAnsweringOf = (mac) => `not answered: ${mac} is not answering. Takes and notes wait.`;
/** A surface's words, as a person reads them: runs of non-space. */
export const wordsOf = (text) => String(text ?? '').split(/\s+/).filter((w) => w !== '').length;
/** D1: the hub's share id for his folder. */
export const hubIdOf = (folder) => sha(`${HUB_ID_INFO}\n${folder}`).slice(0, 32);
/** The door's id for a signing key (phoneIdOf, Phase 313): the first 32 hex of sha256. */
export const deviceIdOf = (signingKey) => sha(`tortie-pocket-id-v1\n${signingKey}`).slice(0, 32);

const B64U = /^[A-Za-z0-9_-]+$/;
/**
 * D18's grammar with Phase 379's one key, read by THIS file: `m=o` after `n`
 * and before `e` for an Orchestrator link, absent for a Sessions link.
 */
export function joinLinkOf(text) {
  const t = String(text ?? '');
  const no = (why) => ({ ok: false, why });
  if (t.length > 1024) return no('longer than 1,024 characters');
  const m = /^tortie:\/\/join\?(.*)$/.exec(t);
  if (m === null) return no('not tortie://join?');
  const pairs = m[1].split('&').map((p) => {
    const at = p.indexOf('=');
    return at === -1 ? [p, null] : [p.slice(0, at), p.slice(at + 1)];
  });
  const keys = pairs.map(([k]) => k);
  const base = ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps'];
  const want = keys.includes('m') ? [...base, 'n', 'm', 'e'] : keys.includes('n') ? [...base, 'n', 'e'] : [...base, 'e'];
  if (J(keys) !== J(want)) return no(`the keys are ${keys.join(',')}, not ${want.join(',')} in that order`);
  const v = Object.fromEntries(pairs);
  if (v.v !== '3') return no('v is not 3');
  if (v.m !== undefined && v.m !== 'o') return no('m is not exactly o');
  if (!['8443', '10000'].includes(v.p)) return no('p is not 8443 or 10000');
  for (const [k, len] of [['fp', 43], ['dk', 59], ['dx', 59], ['ps', 22]]) if (typeof v[k] !== 'string' || v[k].length !== len || !B64U.test(v[k])) return no(`${k} is not ${String(len)} base64url characters`);
  if (!/^\d{13}$/.test(String(v.e))) return no('e is not 13 digits');
  if (!B64U.test(String(v.h))) return no('h is not base64url');
  const host = Buffer.from(v.h, 'base64url').toString('utf8');
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net$/.test(host)) return no('h is not a name in ts.net');
  const name = v.n === undefined ? null : B64U.test(v.n) ? Buffer.from(v.n, 'base64url').toString('utf8') : null;
  if (v.n !== undefined && name === null) return no('n is not base64url');
  const keyOf = (s, type) => {
    try {
      return createPublicKey({ key: Buffer.from(s, 'base64url'), format: 'der', type: 'spki' }).asymmetricKeyType === type;
    } catch {
      return false;
    }
  };
  if (!keyOf(v.dk, 'ed25519')) return no('dk is not an Ed25519 key');
  if (!keyOf(v.dx, 'x25519')) return no('dx is not an X25519 key');
  return { ok: true, why: '', keys, host, port: Number(v.p), fp: v.fp, dk: v.dk, dx: v.dx, ps: v.ps, name, mode: v.m ?? null, end: Number(v.e), from: host.split('.')[0] };
}

/** Every form a secret could be written in: raw, base64url, base64 with and without padding, hex either case. */
export function secretForms(text) {
  const raw = Buffer.from(String(text), 'utf8');
  const b64 = raw.toString('base64');
  return { raw, text: [...new Set([raw.toString('utf8'), raw.toString('base64url'), b64, b64.replace(/=+$/, ''), raw.toString('hex'), raw.toString('hex').toUpperCase()])] };
}
/** The same forms for a 16-byte secret written as base64url (a link's `ps`). */
export function linkSecretForms(psB64u) {
  const raw = Buffer.from(String(psB64u), 'base64url');
  const b64 = raw.toString('base64');
  return { raw, text: [...new Set([raw.toString('base64url'), b64, b64.replace(/=+$/, ''), raw.toString('hex'), raw.toString('hex').toUpperCase()])] };
}
/** True when `buf` holds any form of any of `secrets` (each a forms object). */
export function holdsSecret(buf, secrets) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(String(buf), 'utf8');
  return secrets.some((s) => b.includes(s.raw) || s.text.some((t) => b.includes(Buffer.from(t, 'utf8'))));
}
/**
 * SEC's reading of tmux's message log at the keyed create (THE FIX ROUND, lens
 * B): read, its control (the create's own `GMUX_SESSION_ID=<id>` pair, which
 * the create's `new-session` line carries as `-e`), the canaries' hits and
 * the line count. Pure, so the self-test drives it over recorded logs.
 */
export function atCreateOf(msgs, id, canaries) {
  const text = String(msgs ?? '');
  return {
    read: msgs !== null && msgs !== undefined,
    control: typeof id === 'string' && id.length > 0 && text.includes(`GMUX_SESSION_ID=${id}`),
    hits: holdsSecret(text, canaries) ? 1 : 0,
    lines: text.length === 0 ? 0 : text.split('\n').length
  };
}

/** Every key in CLOCK_FIELDS removed, at every depth, key order kept. */
export function withoutClock(value) {
  if (Array.isArray(value)) return value.map(withoutClock);
  if (value !== null && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) if (!CLOCK_FIELDS.includes(k)) out[k] = withoutClock(v);
    return out;
  }
  return value;
}
/**
 * THE LISTS WHOSE ORDER IS THE CLOCK'S (probe:p378's review): `blocked`'s
 * `rows` and `others`, and a sessions answer's `rows` under `sort=recent`, are
 * compared as SETS in `sessionId` order, every field of every row still
 * compared; every other array keeps its order.
 */
export function withoutClockOrder(answer) {
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) return answer;
  const clockOrdered = answer.asked === undefined || answer.asked?.sort === 'recent';
  if (!clockOrdered) return answer;
  const out = { ...answer };
  for (const key of ['rows', 'others']) {
    const list = out[key];
    if (Array.isArray(list) && list.every((r) => r !== null && typeof r === 'object' && typeof r.sessionId === 'string')) {
      out[key] = [...list].sort((x, y) => (x.sessionId < y.sessionId ? -1 : x.sessionId > y.sessionId ? 1 : 0));
    }
  }
  return out;
}
/** Two answers' bodies equal, JSON key order and value, but the clock fields and the order the clock sets; two empty bodies are equal. */
export function sameButClock(a, b) {
  if (a === b) return true;
  try {
    return J(withoutClock(withoutClockOrder(JSON.parse(a)))) === J(withoutClock(withoutClockOrder(JSON.parse(b))));
  } catch {
    return false;
  }
}
/**
 * PHASE 380 (build/p380/SPEC.md D11): a HELD device's `/v1/sessions` rows name their session's agent since Phase
 * 380, appended last, on the held path alone. H0's Sessions joiner joined at the parent, so HEAD names `claude` on
 * every row where the parent named none: the comparison with the parent is made with each row's `agent` taken out
 * (`withoutRowAgents`), and what was taken out is read on its own (`rowAgentsOf`). Any other text is answered as it
 * came, so a body that does not parse is never made equal to another.
 */
export function withoutRowAgents(text) {
  let v;
  try {
    v = JSON.parse(text);
  } catch {
    return text;
  }
  if (v === null || typeof v !== 'object' || !Array.isArray(v.rows)) return text;
  return J({ ...v, rows: v.rows.map((r) => (r !== null && typeof r === 'object' && !Array.isArray(r) ? Object.fromEntries(Object.entries(r).filter(([k]) => k !== 'agent')) : r)) });
}
/** Each row's `agent` (null where a row carries none), or null when the body is no list of rows. */
export function rowAgentsOf(text) {
  try {
    const v = JSON.parse(text);
    return Array.isArray(v?.rows) ? v.rows.map((r) => (r !== null && typeof r === 'object' && Object.prototype.hasOwnProperty.call(r, 'agent') ? r.agent : null)) : null;
  } catch {
    return null;
  }
}
/** The Sessions joiner's reads with every row's agent taken out (Phase 380). */
const sjWithoutAgents = (reads) => (reads === null || reads === undefined || typeof reads !== 'object' ? reads : Object.fromEntries(Object.entries(reads).map(([k, x]) => [k, x !== null && typeof x === 'object' && typeof x.body === 'string' ? { ...x, body: withoutRowAgents(x.body) } : x])));
/** The KEYS of an answer at every depth, as one sorted list of paths (H0's "P1's and P3's keys byte for byte"). */
export function keyPathsOf(text) {
  let v;
  try {
    v = JSON.parse(text);
  } catch {
    return null;
  }
  const out = new Set();
  const walk = (x, at) => {
    if (Array.isArray(x)) for (const y of x) walk(y, `${at}[]`);
    else if (x !== null && typeof x === 'object') for (const [k, y] of Object.entries(x)) { out.add(`${at}.${k}`); walk(y, `${at}.${k}`); }
  };
  walk(v, '');
  return [...out].sort();
}
/** A recorded write answer's body with its write id swapped. */
export const withWrite = (body, from, to) => String(body).split(`"write":"${from}"`).join(`"write":"${to}"`);
/** Rows with trailing spaces gone and trailing blank rows dropped. */
export function trimRows(rows) {
  if (!Array.isArray(rows)) return null;
  const out = rows.map((r) => String(r).replace(/\s+$/, ''));
  while (out.length > 0 && out[out.length - 1] === '') out.pop();
  return out;
}
/** A door screen's rows as text (runs joined). */
export function rowsOfScreen(lines) {
  if (!Array.isArray(lines)) return null;
  return trimRows(lines.map((line) => (Array.isArray(line) ? line.map((run) => String(run?.text ?? '')).join('') : '')));
}
/** Equal row for row once trimmed, and not both empty. */
export const rowsEqual = (a, b) => Array.isArray(a) && Array.isArray(b) && J(trimRows(a)) === J(trimRows(b)) && trimRows(a).length > 0;
/** The screen the door answered is the screen tmux holds: a 200, rows read both ways, equal row for row. */
export const screenMatches = (s) => s?.status === 200 && rowsEqual(s.rows, s.capture);
/** His history moved or not: 'unmoved', 'his terminal' (moved again while the run started nothing), 'held', 'unread'. */
export function historyHeld(history) {
  if (history?.before === history?.after) return 'unmoved';
  if (history?.quiet === null || history?.quiet === undefined) return 'unread';
  return history.quiet.again !== history.after ? 'his terminal' : 'held';
}
/** The seven parts of a repository D2 says the folder never moves, each as text: equal or not. */
export const REPO_PARTS = Object.freeze(['status', 'refs', 'stash', 'index', 'exclude', 'config', 'worktrees']);
export function repoSame(before, after) {
  if (before === null || after === null || typeof before !== 'object' || typeof after !== 'object') return false;
  return REPO_PARTS.every((p) => typeof before[p] === 'string' && before[p] === after[p]);
}
/** The middle of a list of numbers, and its slowest. */
export function middleOf(xs) {
  const s = [...xs].filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (s.length === 0) return null;
  return s.length % 2 === 1 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
}
/** Two trees, path → sha256, equal path for path and not empty. */
export function treesEqual(a, b) {
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  const ka = Object.keys(a).sort();
  return ka.length > 0 && J(ka) === J(Object.keys(b).sort()) && ka.every((k) => a[k] === b[k]);
}

/**
 * D24, spelled HERE: open a release sealed to a device's X25519 key. The salt
 * is `<epk>\n<device exchange key>` (the keys builder's choice; D24 names the
 * info, the cipher and the additional data and leaves the salt to the build).
 * Null when anything does not hold.
 */
export function openReleaseHere(sealed, devicePrivatePkcs8B64u, deviceExchangeKey, doorExchangeKey, deviceId, gen) {
  try {
    if (sealed === null || typeof sealed !== 'object') return null;
    const priv = createPrivateKey({ key: Buffer.from(devicePrivatePkcs8B64u, 'base64url'), format: 'der', type: 'pkcs8' });
    const shared = diffieHellman({ privateKey: priv, publicKey: createPublicKey({ key: Buffer.from(sealed.epk, 'base64url'), format: 'der', type: 'spki' }) });
    const key = Buffer.from(hkdfSync('sha256', shared, Buffer.from(`${sealed.epk}\n${deviceExchangeKey}`, 'utf8'), SHARE_KEYS_INFO, 32));
    const d = createDecipheriv('aes-256-gcm', key, Buffer.from(sealed.iv, 'base64url'));
    d.setAAD(Buffer.from(`${SHARE_KEYS_AAD}\n${doorExchangeKey}\n${deviceId}\n${String(gen)}`, 'utf8'));
    d.setAuthTag(Buffer.from(sealed.tag, 'base64url'));
    return Buffer.concat([d.update(Buffer.from(sealed.ct, 'base64url')), d.final()]);
  } catch {
    return null;
  }
}
/** The seal of D24, spelled HERE for the self-test's round trip. */
export function sealReleaseHere(plain, deviceExchangeKey, doorExchangeKey, deviceId, gen) {
  const eph = generateKeyPairSync('x25519');
  const epk = eph.publicKey.export({ format: 'der', type: 'spki' }).toString('base64url');
  const shared = diffieHellman({ privateKey: eph.privateKey, publicKey: createPublicKey({ key: Buffer.from(deviceExchangeKey, 'base64url'), format: 'der', type: 'spki' }) });
  const key = Buffer.from(hkdfSync('sha256', shared, Buffer.from(`${epk}\n${deviceExchangeKey}`, 'utf8'), SHARE_KEYS_INFO, 32));
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', key, iv);
  c.setAAD(Buffer.from(`${SHARE_KEYS_AAD}\n${doorExchangeKey}\n${deviceId}\n${String(gen)}`, 'utf8'));
  const ct = Buffer.concat([c.update(plain), c.final()]);
  return { v: 1, epk, iv: iv.toString('base64url'), ct: ct.toString('base64url'), tag: c.getAuthTag().toString('base64url') };
}

// ---------------------------------------------------------------------------
// PHASE 379.2 (build/p3792/SPEC.md §5, §8): Open and Into, read on two more
// joiners whose HOME holds this file's own clone of the project at ~/p1 before
// its link. Every word graded is spelled HERE, never read from the tree, and
// the expressions the arms run in a copy's main and window are written here,
// above the self-test, so it can drive them before the run's half of this file.
// ---------------------------------------------------------------------------

/** The plain folder planted beside the clone; the main window is moved to it before each Open. */
export const ELSEWHERE = 'elsewhere';
/** A folder in the home as the rows draw it (`~/<name>`). */
export const shownOf = (name) => `~/${name}`;
export const CLONE_SHOWN = shownOf(PROJECT_NAME);
export const SECOND_SHOWN = shownOf(`${PROJECT_NAME}-2`);
/** D10: Into where `~/<name>` already holds its own `.git` folder, both folders, that one first; and its hover. */
export const intoEitherOf = (existing, otherwise) => `${existing} or ${otherwise}`;
export const intoExistingNoteOf = (existing) => `${existing} if it is already a clone of this project`;
/** D3: main's own add refusal, the toast Open's event draws in the main window when the clone's folder is gone. */
export const FOLDER_GONE = 'That folder does not exist.';
/**
 * D12: Start's answer over the first join's copy after Leave, the sentence 0.120.0's limits stated. Since Phase 379.6
 * RU reads it at the rejoin parent (0.122.0), and RJ and RU's HEAD half require it never drawn.
 */
export const RULES_NOT_WRITTEN = 'Tortie could not write the rules. Nothing was started.';
/** The words a person reads on what the arms press and read. */
export const OPEN_WORD = 'Open';
export const LEAVE_WORD = 'Leave';
/** PHASE 379.6 (RU): the setup sheet's own close, Later once ready and Hide while it sets up. */
export const SETUP_CLOSE_WORDS = Object.freeze(['Later', 'Hide']);
export const ROW_INTO_WORD = 'Into';
/** OP's "within 5 s", and OQ's "for 5 s". */
export const OPEN_MS = 5_000;
/** D1: a member folder's `.tortie` marker names the member's share id, the first 32 hex of sha256 over this info and the join's id. */
export const MEMBER_ID_INFO = 'tortie-share-member-v1';
export const memberIdOf = (joinId) => sha(`${MEMBER_ID_INFO}\n${joinId}`).slice(0, 32);
/** IN: a plant's status lines with the ignored `.tortie-shared/` taken out, the one thing an adopted clone may gain. */
/** PHASE 379.6: the shared folder's name, for the self-test (the run's own SHARED_DIR is declared below it). */
export const SHARED_DIR_NAME = '.tortie-shared';
export const statusWithoutShared = (lines) => (Array.isArray(lines) ? lines.filter((l) => !/^!! \.tortie-shared(?:\/|$)/.test(String(l))) : null);
/**
 * PHASE 379.6 (RJ, RU): a folder as this file reads it, by `lstat` and never through a link: the folder itself and
 * every entry outside `.git` (path, kind, mode, `mtimeMs`, a file's sha256, a link's target), and `.git` by its HEAD,
 * config, every ref's bytes (loose and packed) and this file's own `git status`. Its digest is what RJ and RU compare;
 * the entries stay here, so two reads can say WHICH entries moved. A folder that cannot be read reads `read: false`.
 * `status` is this file's own git at run time; the self-test hands it a stand-in, so it starts nothing.
 */
function folderSnapshot(dir, status = plantStatus) {
  const rows = {};
  try {
    const entry = (rel, abs) => {
      const st = lstatSync(abs);
      const e = { mode: st.mode, mtimeMs: st.mtimeMs };
      if (st.isSymbolicLink()) e.kind = 'link';
      else if (st.isDirectory()) e.kind = 'dir';
      else if (st.isFile()) e.kind = 'file';
      else e.kind = 'other';
      if (e.kind === 'link') e.target = readlinkSync(abs);
      if (e.kind === 'file') e.sha = sha(readFileSync(abs));
      rows[rel] = e;
      return e.kind;
    };
    const walk = (rel) => {
      for (const n of readdirSync(rel === '.' ? dir : join(dir, rel)).sort()) {
        const r = rel === '.' ? n : `${rel}/${n}`;
        if (r === '.git') continue;
        if (entry(r, join(dir, r)) === 'dir') walk(r);
      }
    };
    entry('.', dir);
    walk('.');
    const gitDir = join(dir, '.git');
    rows['.git/HEAD'] = { sha: sha(readFileSync(join(gitDir, 'HEAD'))) };
    rows['.git/config'] = { sha: sha(readFileSync(join(gitDir, 'config'))) };
    rows['.git/packed-refs'] = { sha: existsSync(join(gitDir, 'packed-refs')) ? sha(readFileSync(join(gitDir, 'packed-refs'))) : null };
    const refs = (rel) => {
      for (const n of readdirSync(join(gitDir, rel)).sort()) {
        const r = `${rel}/${n}`;
        const st = lstatSync(join(gitDir, r));
        if (st.isDirectory()) refs(r);
        else rows[`.git/${r}`] = { kind: st.isSymbolicLink() ? 'link' : 'file', sha: st.isFile() ? sha(readFileSync(join(gitDir, r))) : null };
      }
    };
    refs('refs');
    rows['.git status'] = { lines: status(dir) };
  } catch (err) {
    return { snap: { read: false, why: String(err?.message ?? err).slice(0, 200) }, rows: null };
  }
  const entries = Object.keys(rows).filter((k) => k !== '.git status' && !k.startsWith('.git/')).length;
  return { snap: { read: true, digest: sha(J(Object.keys(rows).sort().map((k) => [k, rows[k]]))), entries }, rows };
}
/** PHASE 379.6: the paths two snapshots' rows disagree on, at most ten, for the report; never graded. */
function snapshotMoved(a, b) {
  if (a === null || b === null) return null;
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  return keys.filter((k) => J(a[k] ?? null) !== J(b[k] ?? null)).slice(0, 10);
}

// ---------------------------------------------------------------------------
// PHASE 383 (build/p383/SPEC.md §8): a copy of the code the second person already has. The words main and the
// sheets say, by value; the folders the copy copies plant; what git the app ran, read from OUTSIDE the app; the
// programs a hostile copy names; and a copy as this file reads it, `.tortie-shared/` set apart.
// ---------------------------------------------------------------------------

/** D5's four sentences, spelled here (the apostrophe is U+2019, as copies.ts spells it). */
export const COPY_NOT_THIS = 'That folder holds no copy of this project’s code.';
export const COPY_OTHER_SHARE = 'That folder is held by another shared project.';
export const COPY_CANNOT_USE = 'Tortie cannot use that folder.';
export const COPY_CHANGED = 'That folder changed since you chose it. Choose again.';
export const COPY_SENTENCES = Object.freeze([COPY_NOT_THIS, COPY_OTHER_SHARE, COPY_CANNOT_USE, COPY_CHANGED]);
/** D9 and §5: the native menu's last two items. */
export const freshItemOf = (shown) => `A fresh copy in ${shown}`;
export const PICK_ITEM = 'Use a folder I already have…';
/** §5: a copy's sublabel, `<branch> · <N> uncommitted changes`, `<branch> · no changes`, or `<branch>` alone. */
export const copySublabelOf = (branch, changes) =>
  !Number.isInteger(changes) ? String(branch) : changes === 0 ? `${String(branch)} · no changes` : `${String(branch)} · ${String(changes)} uncommitted ${changes === 1 ? 'change' : 'changes'}`;
/** D10: the one property the folder panel is opened with. */
export const PANEL_PROPERTIES = Object.freeze(['openDirectory']);
/** D15: the verbs that move a copy, composed nowhere this phase touches and run by no git in a copy during an arm. */
export const MOVING_VERBS = Object.freeze(['pull', 'fetch', 'checkout', 'switch', 'stash', 'reset', 'merge', 'add', 'commit', 'clean']);
/** D6 (1): the setup's origin read, the parent's exact argv. */
export const ORIGIN_READ_ARGV = Object.freeze(['-c', 'core.hooksPath=/dev/null', '-c', 'core.fsmonitor=false', 'config', '--get', 'remote.origin.url']);
/** D6 (2): the two pairs of 382's FILES_GIT_HEAD that only `filesGit` carries, by value. */
export const FILES_HEAD_MARKS = Object.freeze([['-c', 'diff.external='], ['-c', 'protocol.allow=never']]);
/** D6 (2): what `filesGit` may ask a copy (`config` is its listing of the repository's filter drivers). */
export const COPY_READ_VERBS = Object.freeze(['config', 'rev-parse', 'worktree', 'symbolic-ref', 'status']);
/** The folders a copy copy's HOME holds, each relative to it (every name invented). */
export const COPY_DIRS = Object.freeze({
  code: 'code/p1',
  work: 'work/p1',
  mine: 'mine/p1',
  other: 'other',
  held: 'held/p1',
  linked: 'linked/p1',
  alias: 'alias-p1',
  wt: 'wt/p1',
  keep: 'keep/p1',
  hostile: 'hostile/p1',
  swap: 'swap/p1',
  target: 'target/p1',
  bare: PROJECT_NAME,
  // PHASE 383.1 (CP, CH): the hostile owner's aim, a copy of the share's remote open in Tortie under another name.
  notes: 'notes'
});
/** The programs the hostile copy's `.git/config` names (§0.1 item 6), each a canary of its own. */
export const CANARY_NAMES = Object.freeze(['fsmonitor', 'post-index-change', 'reference-transaction', 'post-checkout', 'pre-commit', 'pre-auto-gc', 'filter-clean', 'filter-smudge', 'filter-process', 'filter-empty-clean', 'alternate-refs']);

/** A git argv's subcommand: its first argument that is not an option (`-c`, `-C`, `--git-dir` and the like skip their value). */
export function gitSubOf(argv) {
  if (!Array.isArray(argv)) return null;
  for (let i = 0; i < argv.length; i += 1) {
    const a = String(argv[i]);
    if (['-c', '-C', '--git-dir', '--work-tree', '--namespace', '--exec-path', '--config-env'].includes(a)) i += 1;
    else if (!a.startsWith('-')) return a;
  }
  return null;
}
/** Whose git an argv is: `origin` (the setup's origin read, byte for byte), `files` (382's head) or `other`. */
export function gitKindOf(argv) {
  if (!Array.isArray(argv)) return 'other';
  if (J(argv) === J(ORIGIN_READ_ARGV)) return 'origin';
  const has = ([a, b]) => argv.some((x, i) => x === a && argv[i + 1] === b);
  return FILES_HEAD_MARKS.every(has) ? 'files' : 'other';
}
/**
 * The logging git's lines (`<seconds>\x1f<physical cwd>\x1f<arg>\x1f…`, a newline in an argument written `\n`):
 * `{ at, cwd, argv }`, `at` in milliseconds; a line that does not read is counted, never guessed.
 */
export function gitLogOf(text) {
  const calls = [];
  let unread = 0;
  for (const line of String(text ?? '').split('\n')) {
    if (line === '') continue;
    const f = line.split('\x1f');
    const at = Number(f[0]);
    if (f.length < 2 || !Number.isFinite(at) || !String(f[1]).startsWith('/')) {
      unread += 1;
      continue;
    }
    calls.push({ at: Math.round(at * 1000), cwd: f[1], argv: f.slice(2) });
  }
  return { calls, unread };
}
/** The calls whose folder is `folder` or under it (by its real path as the wrapper read it), in a time window. */
export const callsUnder = (calls, folder, from = -Infinity, to = Infinity) =>
  Array.isArray(calls) ? calls.filter((c) => (c.cwd === folder || c.cwd.startsWith(`${folder}/`)) && c.at >= from && c.at <= to) : [];
/**
 * What the git a copy saw says (§8, D6, D15): the setup's origin reads, `filesGit`'s calls, everyone else's, the
 * calls of the setup or the files door whose verb is not one D6 names, and every call of any git that moves a copy.
 */
export function gitInCopy(calls) {
  const out = { origin: 0, files: 0, other: 0, outside: 0, moving: 0, statusUnhardened: 0 };
  for (const c of calls) {
    const kind = gitKindOf(c.argv);
    const sub = gitSubOf(c.argv);
    out[kind] += 1;
    if (kind === 'files' && !COPY_READ_VERBS.includes(sub)) out.outside += 1;
    if (kind === 'files' && sub === 'status' && !c.argv.includes('--ignore-submodules=all')) out.statusUnhardened += 1;
    if (MOVING_VERBS.includes(sub)) out.moving += 1;
  }
  return out;
}
/** The folders where the setup's or the files door's git ran in a window (each a cwd), for D1's "nothing outside the list". */
export const setupFoldersOf = (calls, from = -Infinity, to = Infinity) =>
  [...new Set((Array.isArray(calls) ? calls : []).filter((c) => c.at >= from && c.at <= to && gitKindOf(c.argv) !== 'other').map((c) => c.cwd))].sort();
/**
 * A canary's lines (`<name>\t<seconds>\t<parent's command>\t<grandparent's command>`): who ran each program, and
 * whether that git carried the setup's or the files door's head.
 */
export function canariesOf(text) {
  return String(text ?? '')
    .split('\n')
    .filter((l) => l !== '')
    .map((l) => {
      const [name, at, parent = '', grand = ''] = l.split('\t');
      const by = `${parent}\n${grand}`;
      return { name, at: Number(at) * 1000, ours: /protocol\.allow=never/.test(by) || /core\.hooksPath=\/dev\/null -c core\.fsmonitor=false config --get remote\.origin\.url/.test(by) };
    });
}
/**
 * A copy as this file reads it, by `lstat` and never through a link: every entry outside `.git` and outside the
 * shared folder (kind, mode, mtime, a file's sha256, a link's target); `.git` by HEAD, config, every ref (loose and
 * packed) read as FILES, a worktree's `.git` file followed to its own HEAD and its main repository's config and refs;
 * the shared folder's marker (or none); and this file's own status lines when `status` is handed (a hostile copy is
 * read with none, so no program it names runs). `{ snap: { read, digest, entries, shared }, rows }`.
 */
export function copySnapshot(dir, status = null) {
  const rows = {};
  let shared = null;
  try {
    const entry = (rel, abs) => {
      const st = lstatSync(abs);
      // The copy's own folder is read by its kind and mode alone: the shared folder made inside it moves its mtime,
      // and every other entry made or taken away in it is an entry of its own here.
      const e = rel === '.' ? { mode: st.mode } : { mode: st.mode, mtimeMs: st.mtimeMs };
      e.kind = st.isSymbolicLink() ? 'link' : st.isDirectory() ? 'dir' : st.isFile() ? 'file' : 'other';
      if (e.kind === 'link') e.target = readlinkSync(abs);
      if (e.kind === 'file') e.sha = sha(readFileSync(abs));
      rows[rel] = e;
      return e.kind;
    };
    const walk = (rel) => {
      for (const n of readdirSync(rel === '.' ? dir : join(dir, rel)).sort()) {
        const r = rel === '.' ? n : `${rel}/${n}`;
        if (r === '.git' || r === SHARED_DIR_NAME) continue;
        if (entry(r, join(dir, r)) === 'dir') walk(r);
      }
    };
    entry('.', dir);
    walk('.');
    try {
      const m = lstatSync(join(dir, SHARED_DIR_NAME));
      shared = m.isDirectory() ? (existsSync(join(dir, SHARED_DIR_NAME, '.tortie')) ? sha(readFileSync(join(dir, SHARED_DIR_NAME, '.tortie'))) : 'no marker') : m.isSymbolicLink() ? 'link' : 'other';
    } catch {
      shared = null;
    }
    const dotGit = join(dir, '.git');
    let gitDir = dotGit;
    let common = dotGit;
    if (lstatSync(dotGit).isFile()) {
      const text = readFileSync(dotGit, 'utf8');
      rows['.git'] = { sha: sha(text) };
      const m = /^gitdir: (.+)$/m.exec(text);
      if (m === null) throw new Error('a .git file that names no gitdir');
      gitDir = resolve(dir, m[1].trim());
      common = existsSync(join(gitDir, 'commondir')) ? resolve(gitDir, readFileSync(join(gitDir, 'commondir'), 'utf8').trim()) : gitDir;
    }
    rows['.git/HEAD'] = { sha: sha(readFileSync(join(gitDir, 'HEAD'))) };
    rows['.git/config'] = { sha: sha(readFileSync(join(common, 'config'))) };
    rows['.git/packed-refs'] = { sha: existsSync(join(common, 'packed-refs')) ? sha(readFileSync(join(common, 'packed-refs'))) : null };
    const refs = (rel) => {
      for (const n of readdirSync(join(common, rel)).sort()) {
        const r = `${rel}/${n}`;
        const st = lstatSync(join(common, r));
        if (st.isDirectory()) refs(r);
        else rows[`.git/${r}`] = { kind: st.isSymbolicLink() ? 'link' : 'file', sha: st.isFile() ? sha(readFileSync(join(common, r))) : null };
      }
    };
    refs('refs');
    if (status !== null) rows['.git status'] = { lines: status(dir) };
  } catch (err) {
    return { snap: { read: false, why: String(err?.message ?? err).slice(0, 200) }, rows: null };
  }
  const entries = Object.keys(rows).filter((k) => k !== '.git status' && k !== '.git' && !k.startsWith('.git/')).length;
  return { snap: { read: true, digest: sha(J(Object.keys(rows).sort().map((k) => [k, rows[k]]))), entries, shared, status: status !== null }, rows };
}
/** Two reads of one copy agree: both read, the same digest. */
export const copySame = (a, b) => a?.read === true && b?.read === true && typeof a.digest === 'string' && a.digest === b.digest;
/**
 * PHASE 383 (build/p383/SPEC.md §8): THE LOGGING GIT, copied into `<run>/gitbin/git`, first on a copy copy's app
 * PATH and on the PATH its login shell answers (main takes the login shell's PATH, and `runGit` spawns git by its
 * bare name), so every git the app runs is read from OUTSIDE the app, probe:p371's precedent. zsh, because a call
 * must cost no node: it appends one line (its time, its folder read physically, and every argument, a newline in
 * one written `\n`, the fields split by 0x1f) to `$P383_GIT_LOG`, then execs /usr/bin/git with the same arguments
 * and environment. It changes nothing the app's git does.
 */
export const GIT_LOGGER_TEXT = [
  '#!/bin/zsh -f',
  "# probe:p379's logging git (Phase 383, build/p379/probe-p379.mjs). Not git: one line a call, then /usr/bin/git.",
  'zmodload zsh/datetime',
  'L=${P383_GIT_LOG:-/dev/null}',
  "S=$'\\x1f'",
  'builtin cd -P -- . 2>/dev/null',
  "a=( \"${@//$'\\n'/\\\\n}\" )",
  'print -r -- "${EPOCHREALTIME}${S}${PWD}${S}${(pj:$S:)a}" >> "$L" 2>/dev/null',
  'exec /usr/bin/git "$@"',
  ''
].join('\n');
/**
 * PHASE 383 (CX): one program a hostile repository's config names. Not part of Tortie: it appends its name, the
 * second, and the command lines of its parent and grandparent (the git that ran it) to the canary file, reads
 * nothing and exits 0, so who ran it is known without asking the app.
 */
export const canaryScriptOf = (name, file) => `#!/bin/sh
# probe:p379 (Phase 383): a program a hostile copy names; it records who ran it and nothing else.
p=$PPID
g=$(/bin/ps -o ppid= -p "$p" 2>/dev/null | /usr/bin/tr -d ' ')
printf '%s\\t%s\\t%s\\t%s\\n' ${J(name)} "$(/bin/date +%s)" "$(/bin/ps -ww -o command= -p "$p" 2>/dev/null)" "$(/bin/ps -ww -o command= -p "$g" 2>/dev/null)" >> ${J(file)}
exit 0
`;
/** PHASE 383 (CX): the hooks among the canaries, written under the copy's own `core.hooksPath`. */
export const CANARY_HOOKS = Object.freeze(['post-index-change', 'reference-transaction', 'post-checkout', 'pre-commit', 'pre-auto-gc']);
/** PHASE 383 (CX): the config a hostile copy appends to its `.git/config` (§0.1 item 6), naming every canary. */
export const hostileConfigOf = (bin, hooks, fifo) =>
  [
    '[core]',
    `\tfsmonitor = ${bin}/fsmonitor`,
    `\thooksPath = ${hooks}`,
    `\talternateRefsCommand = ${bin}/alternate-refs`,
    '\tuntrackedCache = true',
    ...(fifo === null ? [] : [`\texcludesFile = ${fifo}`]),
    '[filter "evil"]',
    `\tclean = ${bin}/filter-clean %f`,
    `\tsmudge = ${bin}/filter-smudge %f`,
    `\tprocess = ${bin}/filter-process`,
    '\trequired = true',
    '[filter ""]',
    `\tclean = ${bin}/filter-empty-clean %f`,
    ''
  ].join('\n');
/** PHASE 383 (CX): the attributes a hostile copy carries, naming the evil driver and the empty-named one. */
export const HOSTILE_ATTRIBUTES = '* filter=evil\n*.e filter=\n';
/** PHASE 383 (CK): a link read by `lstat` alone, never followed: its kind and target, as a snapshot reads. */
export function linkSnapshot(path) {
  try {
    const st = lstatSync(path);
    if (!st.isSymbolicLink()) return { read: false, why: 'not a link' };
    return { read: true, digest: sha(J({ kind: 'link', target: readlinkSync(path), mode: st.mode })), entries: 1, shared: null };
  } catch (err) {
    return { read: false, why: String(err?.message ?? err).slice(0, 120) };
  }
}
/**
 * PHASE 383.1 (CH): the files of `<dir>/.git` that the index is not, read WHOLE by `lstat` and never through a link:
 * every entry's path, kind and mode, a file's sha256 and a link's target (objects, logs, hooks, info, refs and the
 * rest). Left out, by name, at `.git`'s top only: `index` and any `*.lock`, because Tortie's own Source Control runs
 * an ordinary `git status` in every open project, which refreshes the index's stat cache through `index.lock` at the
 * parent as at HEAD (no setup git does; the logging git's lines say which git ran there). No mtime is read: a
 * folder's moves when a lock comes and goes. `{ read, digest, files }` or `{ read: false, why }`.
 */
export const DOT_GIT_LEFT_OUT = Object.freeze(['index']);
export function dotGitSnapshot(dir) {
  const rows = {};
  try {
    const root = join(dir, '.git');
    if (!lstatSync(root).isDirectory()) return { read: false, why: '.git is not a folder' };
    const walk = (rel) => {
      for (const n of readdirSync(rel === '' ? root : join(root, rel)).sort()) {
        if (rel === '' && (DOT_GIT_LEFT_OUT.includes(n) || n.endsWith('.lock'))) continue;
        const r = rel === '' ? n : `${rel}/${n}`;
        const st = lstatSync(join(root, r));
        const kind = st.isSymbolicLink() ? 'link' : st.isDirectory() ? 'dir' : st.isFile() ? 'file' : 'other';
        rows[r] = { kind, mode: st.mode, ...(kind === 'file' ? { sha: sha(readFileSync(join(root, r))) } : {}), ...(kind === 'link' ? { target: readlinkSync(join(root, r)) } : {}) };
        if (kind === 'dir') walk(r);
      }
    };
    walk('');
  } catch (err) {
    return { read: false, why: String(err?.message ?? err).slice(0, 200) };
  }
  return { read: true, digest: sha(J(Object.keys(rows).sort().map((k) => [k, rows[k]]))), files: Object.values(rows).filter((r) => r.kind === 'file').length };
}
/** PHASE 383.1 (CH): two whole reads of `.git` agree: both read, files counted, the same digest. */
export const dotGitSame = (a, b) => a?.read === true && b?.read === true && Number.isInteger(a.files) && a.files > 0 && typeof a.digest === 'string' && a.digest === b.digest;
/** OP: the session a window has in front: its active id, only while the window lists that session. */
export const frontOf = (landed) => (landed !== null && typeof landed === 'object' && landed.listed === true && typeof landed.session === 'string' ? landed.session : null);
/** OP, OQ: main's window recorder's calls on the main window and on a Settings window, this file's own control call set aside. */
export function raiseCountsOf(raise) {
  const calls = Array.isArray(raise?.calls) ? raise.calls.filter((c) => c !== null && typeof c === 'object' && c.control !== true) : null;
  if (calls === null) return null;
  return {
    mainShow: calls.filter((c) => c.m === 'show' && c.main === true).length,
    mainFocus: calls.filter((c) => c.m === 'focus' && c.main === true).length,
    settings: calls.filter((c) => c.settings === true).length
  };
}
/** OP, OQ: the recorder sat on the path main's calls take: it recorded this file's own control call on the main window. */
export const raiseLive = (raise) => raise?.installed === true && Array.isArray(raise.calls) && raise.calls.some((c) => c?.control === true && c.m === 'focus' && c.main === true);

/** How a copy's main is asked for a module through its inspector: the console's `require` when it has one, else the main module's. */
const LOAD ="(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";
/**
 * OP, OQ: MAIN'S WINDOW RECORDER, through the copy's inspector. `BrowserWindow.prototype`'s `show`, `focus` and
 * `restore` are replaced, each call recorded with whether its window is the main window or a Settings window, and
 * the real one is NEVER called (as the clipboard's recorder never writes his pasteboard), so no window of the run
 * takes his screen's focus. Installed just before the press; taken off after the read, each method put back as it
 * was (an own one restored, an inherited one by deleting the stand-in). The control is this file's own `focus` on
 * the main window, made while the recorder is on and marked, so a recorder off the path main's calls take reads
 * UNREADABLE and never as a main that called nothing.
 */
export const RAISE_ON = `(() => {
  const { BrowserWindow } = ${LOAD}('electron');
  if (globalThis.__p379raise) return 'already';
  const P = BrowserWindow.prototype;
  const rec = { calls: [], saved: {}, control: false };
  for (const m of ['show', 'focus', 'restore']) {
    rec.saved[m] = Object.getOwnPropertyDescriptor(P, m) || null;
    Object.defineProperty(P, m, { configurable: true, writable: true, enumerable: false, value: function () {
      let url = '';
      try { url = String(this.webContents.getURL()); } catch (e) { url = ''; }
      rec.calls.push({ m, main: /\\/renderer\\/index\\.html/.test(url), settings: /\\/renderer\\/settings\\/index\\.html/.test(url), control: rec.control });
      return undefined;
    } });
  }
  globalThis.__p379raise = rec;
  return 'ok';
})()`;
export const RAISE_CONTROL = `(() => {
  const r = globalThis.__p379raise;
  if (!r) return false;
  const { BrowserWindow } = ${LOAD}('electron');
  const win = BrowserWindow.getAllWindows().find((w) => !w.isDestroyed() && /\\/renderer\\/index\\.html/.test(String(w.webContents.getURL())));
  if (!win) return false;
  r.control = true;
  try { win.focus(); } finally { r.control = false; }
  return true;
})()`;
export const RAISE_OFF = `(() => {
  const r = globalThis.__p379raise;
  if (!r) return 'null';
  const { BrowserWindow } = ${LOAD}('electron');
  const P = BrowserWindow.prototype;
  for (const m of ['show', 'focus', 'restore']) {
    if (r.saved[m] === null) delete P[m];
    else Object.defineProperty(P, m, r.saved[m]);
  }
  delete globalThis.__p379raise;
  return JSON.stringify(r.calls);
})()`;
/**
 * OP, OQ: this file's own listener for `sharing:started` in a copy's MAIN window, through its bridge: each event's
 * keys, its session and its folder, never its join id. Installed before Start, so Start's own event is its liveness.
 */
export const LISTEN_STARTED = `(() => {
  if (window.__p379started) return true;
  const api = window.gmux && window.gmux.sharing;
  if (!api || typeof api.onStarted !== 'function') return false;
  const events = [];
  const off = api.onStarted((s) => {
    const o = s !== null && typeof s === 'object' ? s : {};
    events.push({ keys: Object.keys(o).sort(), sessionId: typeof o.sessionId === 'string' ? o.sessionId : null, folder: typeof o.folder === 'string' ? o.folder : null });
  });
  window.__p379started = { events, off };
  return true;
})()`;
export const STARTED_HEARD = '(window.__p379started ? window.__p379started.events.slice() : null)';
/**
 * RJ: every refusal the setup sheet DRAWS, watched as it is drawn: a setup main sends again clears a press's refusal
 * from the face (SetupSheet's `onSetup`), so a read after the press could miss what was drawn.
 */
export const WATCH_REFUSALS = `(() => {
  const read = () => {
    const w = window.__p379refusals;
    const m = [...document.querySelectorAll('[data-sharing-sheet="setup"]')].find((x) => x.getBoundingClientRect().width > 0);
    const e = m ? m.querySelector('[data-setup-refusal]') : null;
    const t = e ? String(e.innerText || '').replace(/\\s+/g, ' ').trim() : '';
    if (w && t !== '' && w.seen[w.seen.length - 1] !== t) w.seen.push(t);
  };
  if (window.__p379refusals) {
    window.__p379refusals.seen.length = 0;
    read();
    return true;
  }
  const obs = new MutationObserver(read);
  window.__p379refusals = { seen: [], obs };
  obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
  read();
  return true;
})()`;
export const REFUSALS_SEEN = '(window.__p379refusals ? window.__p379refusals.seen.slice() : null)';
/**
 * PHASE 383 (build/p383/SPEC.md §8, D10, D13): THE COPY COPIES' MAIN RECORDERS, through the inspector, before any
 * press. `ui:popupMenu` is REPLACED (the run's scripted answer, one shot, by a row's label, or dismissed; no Menu is
 * built and the app's own handler never runs); `Menu.prototype.popup` is a counter that opens nothing; and
 * `dialog.showOpenDialog` is REPLACED by a recorder that keeps each call's window and options and answers the run's
 * next scripted folder, or a cancel when none is queued (never the real panel), with `showOpenDialogSync` a
 * recorder that answers nothing. So no native menu and no folder panel opens on his screen.
 */
export const COPY_HOOKS = `(() => {
  const electron = ${LOAD}('electron');
  if (globalThis.__p383) return 'already';
  const { ipcMain, dialog, Menu } = electron;
  const rec = (globalThis.__p383 = { menus: [], panels: [], popups: 0, menuAnswer: null, panelAnswers: [], errors: [] });
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map) || !map.has('ui:popupMenu')) return 'no popupMenu';
  const item = (i) => (i !== null && typeof i === 'object' ? { id: i.id === undefined ? null : String(i.id), type: typeof i.type === 'string' ? i.type : null, label: typeof i.label === 'string' ? i.label : null, sublabel: typeof i.sublabel === 'string' ? i.sublabel : null, enabled: i.enabled !== false } : null);
  const menuW = (e, input) => {
    const items = input !== null && typeof input === 'object' && Array.isArray(input.items) ? input.items : [];
    const want = rec.menuAnswer;
    rec.menuAnswer = null;
    const hit = want !== null && typeof want === 'object' && typeof want.label === 'string' ? items.find((i) => i && i.type !== 'separator' && i.label === want.label) : undefined;
    const id = hit === undefined ? null : hit.id;
    rec.menus.push({ at: Date.now(), items: items.map(item), answered: hit === undefined ? null : hit.label });
    return Promise.resolve(id === undefined ? null : id);
  };
  map.set('ui:popupMenu', menuW);
  rec.menuIsOurs = () => map.get('ui:popupMenu') === menuW;
  try {
    const popW = function (opts) { rec.popups += 1; try { if (opts && typeof opts.callback === 'function') setImmediate(opts.callback); } catch (x) { /* nothing to close */ } };
    Menu.prototype.popup = popW;
    rec.popupIsOurs = () => Menu.prototype.popup === popW;
  } catch (x) { rec.errors.push('menu: ' + String(x && x.message)); }
  const panelW = function (...a) {
    const opts = a.length > 1 ? a[1] : a[0];
    const ans = rec.panelAnswers.shift();
    let options = null;
    try { options = JSON.parse(JSON.stringify(opts === undefined ? null : opts)); } catch (x) { options = { '<unserialisable>': true }; }
    rec.panels.push({ at: Date.now(), window: a.length > 1 && a[0] !== null && a[0] !== undefined, options, answered: ans === undefined ? 'none' : ans === null ? 'cancel' : ans });
    return Promise.resolve(typeof ans === 'string' ? { canceled: false, filePaths: [ans] } : { canceled: true, filePaths: [] });
  };
  dialog.showOpenDialog = panelW;
  dialog.showOpenDialogSync = function () { rec.panels.push({ at: Date.now(), sync: true }); return undefined; };
  rec.panelIsOurs = () => dialog.showOpenDialog === panelW;
  return 'ok';
})()`;
/** PHASE 383: what the copy recorders hold now, or null when they are not installed. */
export const COPY_RECORDED = '(globalThis.__p383 ? JSON.stringify({ menus: globalThis.__p383.menus, panels: globalThis.__p383.panels, popups: globalThis.__p383.popups, menuOurs: globalThis.__p383.menuIsOurs(), popupOurs: typeof globalThis.__p383.popupIsOurs === "function" && globalThis.__p383.popupIsOurs(), panelOurs: globalThis.__p383.panelIsOurs(), errors: globalThis.__p383.errors }) : null)';

// ---------------------------------------------------------------------------
// THE GRADERS. Each arm: a title and clauses `[name, predicate]`. A clause
// that throws is a failed clause. UNREADABLE_WHEN is asked first.
// ---------------------------------------------------------------------------

const every = (o, f) => o !== null && typeof o === 'object' && Object.keys(o).length > 0 && Object.values(o).every(f);
const sameKeys = (a, b) => a !== null && b !== null && typeof a === 'object' && typeof b === 'object' && J(Object.keys(a).sort()) === J(Object.keys(b).sort());
const WORLD = ['std', 'rec', 'shell', 'two'];
const worldWhole = (ids) => ids !== null && typeof ids === 'object' && WORLD.every((k) => typeof ids[k] === 'string' && ids[k] !== '');
/** The phone's reads and the parent's, key for key and equal but the clock. */
const readsLikeParent = (reads, parent, keys = READ_KEYS) => every(parent, () => true) && sameKeys(reads, parent) && J(Object.keys(parent).sort()) === J([...keys].sort()) && Object.keys(parent).every((k) => reads?.[k]?.status === parent[k].status && sameButClock(reads[k].body, parent[k].body));
const parsedOrNull = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};
/** An object holding exactly `keys`, no more and no fewer. */
const holdsExactly = (o, keys) => o !== null && typeof o === 'object' && !Array.isArray(o) && J(Object.keys(o).sort()) === J([...keys].sort());
const PRESS_KINDS = ['join', 'start', 'acceptRules', 'acceptKeys', 'give'];
/** The second Mac's presses, counted by its own invoke recorder: exactly the ones named, once each. */
const pressedOnly = (presses, named) => holdsExactly(presses, PRESS_KINDS) && PRESS_KINDS.every((k) => presses[k] === (named.includes(k) ? 1 : 0));
/**
 * THE PROBE REVIEW (2026-12-03): the rules below decide from what a reading HOLDS (the disk, git, a log, a
 * process's own argv), never from a verdict the drive composed beside it, so a drive that came to read the sheet's
 * words in place of the disk would no longer pass.
 */
/** D19's proof: one moment of the setup agrees with the disk and git: a Shared folder row done has the cache on disk, a Code row done has the clone with the served HEAD, any other Code row has no clone, and Joined is done. */
export const momentAgrees = (m) =>
  m !== null &&
  typeof m === 'object' &&
  m.rows !== null &&
  typeof m.rows === 'object' &&
  m.rows.joined === 'done' &&
  (m.rows.folder !== 'done' || (Number.isInteger(m.cacheFiles) && m.cacheFiles > 0)) &&
  (m.rows.code === 'done' ? m.cloned === true && m.headIsServed === true : m.cloned === false);
/** D33 and WL: the listeners a launch holds once this file's own two instruments (DevTools, main's inspector) are taken out. */
export const ownListeners = (x) => (Array.isArray(x?.listening) ? x.listening.filter((a) => !(x.instruments ?? []).some((p) => a === `127.0.0.1:${String(p)}`)) : null);
/** The five screens WB compares, each read from the second Mac's own tmux (`from` its `$`-id there). */
const SCREEN_KEYS = ['idle', 'ask', 'alt', 'again', 'rows'];
const screensCaptured = (screens) => holdsExactly(screens, SCREEN_KEYS) && SCREEN_KEYS.every((k) => /^\$\d+$/.test(String(screens[k]?.from ?? '')));
const screensEqual = (screens) => holdsExactly(screens, SCREEN_KEYS) && SCREEN_KEYS.every((k) => rowsEqual(screens[k]?.owner, screens[k]?.joiner));
/** The hub's claim readings carry both folders' member ids, 12 lowercase hex each, and they differ. */
const membersRead = (h) => h !== null && typeof h === 'object' && /^[0-9a-f]{12}$/.test(String(h.joiner)) && /^[0-9a-f]{12}$/.test(String(h.owner)) && h.joiner !== h.owner;
/** PHASE 379.1 (SO, SH): an argv's flags that change Claude Code's permission prompts, each read by name (`--x=y` as `--x`). */
export const promptFlagsIn = (argv) => (Array.isArray(argv) ? argv.filter((t) => PROMPT_FLAGS.includes(String(t).split('=')[0])) : null);
/** PHASE 379.1 (SE): an argv's flags, the tokens beginning `--` each by name, as a sorted set. */
export const flagsOf = (argv) => (Array.isArray(argv) ? [...new Set(argv.filter((t) => typeof t === 'string' && t.startsWith('--')).map((t) => t.split('=')[0]))].sort() : null);
/**
 * PHASE 379.1 (SO, SH): the ready face with no line about prompts (D4): no line, no press refusal and no Skip
 * sentence, no Open Launch defaults, exactly Review, Later and Start, Start on once main's review answered, and no
 * more than the brief's words.
 */
export const offFaceHolds = (f) =>
  f !== null &&
  typeof f === 'object' &&
  f.face === 'ready' &&
  f.line === null &&
  f.refusal === null &&
  f.skipSentence === false &&
  f.openLaunchDefaults === false &&
  J(f.buttons) === J(OFF_BUTTONS) &&
  f.startEnabled === true &&
  f.reviewAnswered === true &&
  Number.isInteger(f.words) &&
  f.words > 0 &&
  f.words <= WORDS.ready;
/** PHASE 379.1 (SO, SH): main's setup answers `line`, null, and no `refusal` (build/p3791/SPEC.md §4). */
export const setupOffHolds = (s) => s !== null && typeof s === 'object' && s.hasLine === true && s.line === null && s.hasRefusal === false;
/** PHASE 379.1: Start, the sheet's own press, made ONE session named orchestrator in the copy's clone. */
const madeOne = (r) => r.pressedStart === true && r.made?.count === 1 && r.made?.name === ORCHESTRATOR_NAME && r.made?.inClone === true;
/** PHASE 379.1 (SE): a setup sheet read whole enough to compare. */
const faceRead = (f) => f !== null && typeof f === 'object' && Array.isArray(f.rows) && Array.isArray(f.buttons);
/**
 * PHASE 379.1 (SE): a ready face as one text to compare: its face and title, every row's id, state, label, detail
 * and line under it with the Joined row's `HH:MM` alone set aside, the line, every button's text, enabled and
 * primary, and the words. Null for a face not read.
 */
export function faceKeyOf(face) {
  if (!faceRead(face)) return null;
  return J({
    face: face.face ?? null,
    title: face.title ?? null,
    rows: face.rows.map((r) => ({ id: r?.id ?? null, state: r?.state ?? null, label: r?.label ?? null, detail: r?.id === 'joined' && /^\d{2}:\d{2}$/.test(String(r?.detail ?? '')) ? 'HH:MM' : r?.detail ?? null, sub: r?.sub ?? null })),
    line: face.line ?? null,
    buttons: face.buttons.map((b) => ({ text: b?.text ?? null, enabled: b?.disabled !== true, primary: b?.primary === true })),
    words: face.words ?? null
  });
}
/** PHASE 379.1 (RUN): the start copies' launches that named a socket, each its own census; a reading from before it holds none. */
const startLaunchesOf = (r) => (r.startLaunches === undefined ? 0 : Number.isInteger(r.startLaunches) && r.startLaunches >= 0 ? r.startLaunches : NaN);
/** PHASE 379.2 (RUN): the adopt copies' launches that named a socket, each its own census; a reading from before it holds none. */
const adoptLaunchesOf = (r) => (r.adoptLaunches === undefined ? 0 : Number.isInteger(r.adoptLaunches) && r.adoptLaunches >= 0 ? r.adoptLaunches : NaN);
/** PHASE 379.2 (OP, OQ): a press that made nothing: no session and no stand-in launch, the launch log read before it. */
const madeNothing = (m) => m !== null && typeof m === 'object' && m.sessions === 0 && m.launches === 0;
/** PHASE 379.2 (OP): a window that came to the clone's project within 5 s. */
const landedOnClone = (landed, clone) => landed !== null && typeof landed === 'object' && typeof clone === 'string' && landed.project === clone && Number.isFinite(landed.ms) && landed.ms <= OPEN_MS;
/**
 * PHASE 379.6 (RJ, RU): how far apart the two reads of `~/p1` after Leave are, longer than the shared folder's alive
 * touch (`ALIVE_TOUCH_MS`, 5 s, src/main/sharing/folder.ts), so a first join still touching its copy is seen.
 */
export const SNAP_APART_MS = 6_000;
/** PHASE 379.6 (RU): the update heals the stuck join within this, from HEAD's renderer being up. */
export const HEAL_MS = 60_000;
/** PHASE 379.6: the copies a re-join may leave in the home: the first join's and one fresh one beside it. */
export const COPIES_AFTER_REJOIN = Object.freeze([PROJECT_NAME, `${PROJECT_NAME}-2`]);
/** PHASE 379.6: a read of a folder's snapshot, with its digest. */
const snapRead = (s) => s !== null && typeof s === 'object' && s.read === true && typeof s.digest === 'string' && Number.isInteger(s.entries) && s.entries > 0;
/** PHASE 379.6: `~/p1-2` a clone of P1's remote, the only copy beside `~/p1`, and no clone engine's folder left. */
const freshSecond = (s) => s !== null && typeof s === 'object' && s.origin === true && s.tempLeft === false && J(s.copies) === J(COPIES_AFTER_REJOIN);
/** PHASE 379.6: Start made ONE `orchestrator` in `~/p1-2`, its stand-in launched once there, no refusal drawn. */
const startedInSecond = (s) =>
  s !== null && typeof s === 'object' && s.pressed === true && Array.isArray(s.refusals) && s.refusals.length === 0 && s.made?.count === 1 && s.made.name === ORCHESTRATOR_NAME && s.made.inSecond === true && s.launches === 1 && s.standinInSecond === true;
/** PHASE 383: a copy copy's folder as the sheets show it (`~/code/p1`). */
export const shownCopy = (key) => shownOf(COPY_DIRS[key]);
/** PHASE 383: a Code row the setup sheet drew, done with `detail` (and, when asked, with `sub` under it). */
const codeDone = (c, detail, sub) => c !== null && typeof c === 'object' && c.drawn === true && c.state === 'done' && c.detail === detail && (sub === undefined || c.sub === sub);
/** PHASE 383: the native menu a press opened offers `label` (with `sublabel`, when asked). */
const offers = (menu, label, sublabel) => Array.isArray(menu?.items) && menu.items.some((i) => i !== null && typeof i === 'object' && i.label === label && (sublabel === undefined || i.sublabel === sublabel));
/** PHASE 383: nothing cloned while a join set up: no `~/p1` appeared and no clone engine's folder, at any read. */
const nothingCloned = (home) => Number.isInteger(home?.reads) && home.reads > 0 && home.seen?.[PROJECT_NAME] === false && home.tempSeen === false;
/**
 * PHASE 383.1 (CP, CH): no copy was asked for over a join: the copy's own invoke recorder counted no
 * `sharing:copies` and no `sharing:chooseCopy`, and its menu and panel recorders took no native menu and no panel.
 */
const noCopyAsked = (a) => a !== null && typeof a === 'object' && a.copies === 0 && a.chooseCopy === 0 && a.menus === 0 && a.panels === 0;
/** PHASE 383.1 (CH): the home holds ONE copy of the project, `~/p1`, a clone of P1's remote, and no clone engine's folder. */
const onlyFreshP1 = (f) => f !== null && typeof f === 'object' && f.origin === true && f.tempLeft === false && J(f.copies) === J([PROJECT_NAME]);
/** PHASE 383.1 (CO): `~/p1` after the press chose another copy: Tortie's finished clone left whole, or gone with no clone engine's folder. */
const p1LeftOrGone = (p) => p !== null && typeof p === 'object' && (p.state === 'whole' || (p.state === 'gone' && p.tempLeft === false));
/** PHASE 383 (CK, CX): a panel answer's step: the panel called once with exactly D10's property, and what was drawn. */
const panelOnce = (step) => Array.isArray(step?.panels) && step.panels.length === 1 && J(step.panels[0]?.options?.properties) === J(PANEL_PROPERTIES);

export const GRADERS = {
  PA: {
    title: 'the parent: the phone pairs, a Sessions share is joined, the answers recorded, the manifest at 20',
    clauses: [
      ['the phone paired with the parent', (r) => r.paired === true],
      ["every read of the phone's answered 200", (r) => every(r.reads, (x) => x.status === 200) && J(Object.keys(r.reads).sort()) === J([...READ_KEYS].sort())],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["the phone's keys landed in the shell", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true],
      ['the stand-ins said hello and the recorder its ready line', (r) => r.hellos?.std === true && r.hellos?.two === true && r.hellos?.rec === true],
      ["the Sessions joiner joined by the parent's link and listed its folder's two Claude Code sessions", (r) => r.sessionsShare?.joined === 'allowed' && r.sessionsShare?.certKey === true && J(r.sessionsShare?.names) === J([NAMES.rec, NAMES.std].sort())],
      ["the Sessions joiner's keys at Read were not served and the recorder read nothing", (r) => r.sessionsShare?.keysAtRead?.status === 404 && r.sessionsShare.keysAtRead.body === '' && r.sessionsShare.recorderBytes === 0],
      ['the manifest read at version 20 with every session of the world', (r) => r.manifest?.version === 20 && WORLD.every((k) => (r.manifest?.sessions ?? []).some((s) => s.id === r.ids?.[k]))]
    ]
  },
  H0: {
    title: "HEAD on the parent's profile: confirmed with no press, the manifest at 21, the phone's and the Sessions joiner's answers the parent's",
    clauses: [
      ['the door reads confirmed and listens with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["the phone's reads equal the parent's but the named clock fields", (r) => readsLikeParent(r.reads, r.parent?.reads)],
      ["an id nobody has: every answer byte for byte the parent's", (r) => every(r.parent?.unknown, () => true) && sameKeys(r.unknown, r.parent.unknown) && J(Object.keys(r.parent.unknown).sort()) === J(UNKNOWN_ENTRIES.map(([k]) => k).sort()) && Object.keys(r.parent.unknown).every((k) => r.unknown?.[k]?.status === r.parent.unknown[k].status && r.unknown[k].body === r.parent.unknown[k].body)],
      ["the phone's keys landed in the shell, answered as at the parent", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true && r.keys.body === withWrite(r.parent?.keys?.body ?? '', r.parent?.keys?.write ?? '', r.keys.write)],
      // PHASE 380 (D11): each row's agent is HEAD's on purpose, so it is taken out of HEAD's reads before they are held
      // to the parent's, and read by the clause after this one.
      ["the Sessions joiner's reads equal the parent's but the named clock fields and each row's agent, key for key", (r) => readsLikeParent(sjWithoutAgents(r.sessionsShare?.reads), r.parent?.sessionsShare?.reads, SJ_READ_KEYS) && SJ_READ_KEYS.every((k) => J(keyPathsOf(withoutRowAgents(r.sessionsShare.reads[k].body))) === J(keyPathsOf(r.parent.sessionsShare.reads[k].body)))],
      ["the door names every row the Sessions joiner lists Claude Code's, where the parent named none (Phase 380, D11)", (r) => {
        const head = rowAgentsOf(r.sessionsShare?.reads?.sessions?.body);
        const parent = rowAgentsOf(r.parent?.sessionsShare?.reads?.sessions?.body);
        return Array.isArray(head) && head.length > 0 && head.every((a) => a === 'claude') && Array.isArray(parent) && parent.length === head.length && parent.every((a) => a === null);
      }],
      ["the Sessions joiner's keys at Read answered byte for byte as at the parent, and nothing typed", (r) => r.sessionsShare?.keysAtRead?.status === r.parent?.sessionsShare?.keysAtRead?.status && r.sessionsShare.keysAtRead.body === r.parent.sessionsShare.keysAtRead.body && r.sessionsShare.recorderBytes === 0],
      ['the manifest is at 21 with its minimum 13 and the shared projects table, every parent session kept with its name, agent and argv', (r) => r.manifest?.version === 21 && r.manifest?.minimum === 13 && r.manifest?.table === true && Array.isArray(r.parent?.manifest?.sessions) && r.parent.manifest.sessions.length > 0 && r.parent.manifest.sessions.every((p) => (r.manifest.sessions ?? []).some((h) => h.id === p.id && h.sha === p.sha))],
      ['no answer to the phone carries a level', (r) => Object.values(r.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level'))]
    ]
  },
  OS: {
    title: 'Share Project… with Mode Orchestrator: the sheet, D13’s line, Make link, the hub and the folder, the repository untouched',
    clauses: [
      ['Share Project… opens the sheet, and Mode offers Sessions and Orchestrator', (r) => r.menuItem === true && J(r.modes) === J(['orchestrator', 'sessions']) && r.modeOn === 'orchestrator'],
      ["the sheet draws D13's Orchestrator line: the folder, the minute and the shared folder", (r) => typeof r.expectLine === 'string' && r.line === r.expectLine],
      ["after the press the sheet holds its words, no more than the brief's", (r) => r.after?.copy === true && r.after?.done === true && r.after?.words > 0 && r.after.words <= WORDS.shareOrch],
      ['Make link is not the default: Return made no link', (r) => r.returnMadeLink === false && r.confirmCounterLive === true],
      ["the link is D18's with m=o after n and before e, for this door, this port and this project", (r) => r.link?.ok === true && r.link.mode === 'o' && J(r.link.keys) === J(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'm', 'e']) && r.link.host === OWNER_NAME && r.link.port === PUBLIC_PORT && r.link.name === PROJECT_NAME && r.link.fpIsDoor === true],
      ['the Shared folder row says made', (r) => r.folderRow === 'made'],
      ['the door still reads confirmed, its hash and the record moved by the invite', (r) => r.door?.before?.confirmState === 'confirmed' && r.door?.after?.confirmState === 'confirmed' && r.door?.after?.state === 'listening' && typeof r.door?.before?.hash === 'string' && r.door.before.hash !== r.door.after?.hash && r.door.recordMoved === true],
      ["the invite's stored routes are the Read list and the four peer routes", (r) => J(r.inviteRoutes) === J(ORCH_ROUTES)],
      ['the hub was made: a bare repository under his profile with a tip', (r) => r.hub?.bare === true && /^[0-9a-f]{40}$/.test(String(r.hub?.tip))],
      ['the folder was made: a .gitignore of * and the marker naming this share', (r) => r.folder?.gitignore === '*\n' && r.folder?.markerNamesShare === true],
      ["the project's status, refs, stash, index, info/exclude, config and worktree list are what they were", (r) => repoSame(r.repo?.before, r.repo?.after)]
    ]
  },
  OJ: {
    title: 'the link at the joiner, cold and warm: the Orchestrator join sheet, nothing sent before Join; Join; the setup to done, against the disk and git',
    clauses: [
      ['the cold link, emitted before ready, fills the Orchestrator join sheet', (r) => r.cold?.emitted === true && r.cold.readyAtEmit === false && r.cold.prevented === true && r.cold.sheet?.youGet === true && r.cold.sheet?.youGive === true && r.cold.sheet?.into === true],
      ['the warm link fills it: Project, From, You get, You give and Into', (r) => r.warm?.emitted === true && r.warm.sheet?.project === true && r.warm.sheet?.from === true && r.warm.sheet?.youGet === true && r.warm.sheet?.youGive === true && r.warm.sheet?.into === true && r.warm.sheet?.claudeOnly === true],
      ['nothing was sent before Join: no connection, no DNS question, no request', (r) => r.relayConns === 0 && r.dnsQuestions === 0 && r.net?.toDoor === 0 && r.net?.tsLookups === 0 && r.net?.requests === 0],
      ["the join sheet holds no more than the brief's words", (r) => r.warm?.sheet?.words > 0 && r.warm.sheet.words <= WORDS.joinOrch],
      ['Join is not the default: Return presses nothing', (r) => r.returnPress?.joinCalls === 0 && r.returnPress?.sheetOpen === true && r.returnPress?.relayConns === 0],
      ['the setup reached every row Start needs done, each row agreeing with the disk and git at three moments', (r) => Array.isArray(r.moments) && r.moments.length === 3 && r.moments.every(momentAgrees) && r.moments[2].rows.code === 'done' && r.done?.joined === 'done' && r.done?.folder === 'done' && r.done?.remote === 'done' && r.done?.code === 'done' && r.done?.claude === 'done'],
      ["the clone is the share's code: its HEAD the served repository's and its origin the share's remote", (r) => r.clone?.headIsServed === true && r.clone?.originIsShared === true],
      ['only Join was pressed', (r) => pressedOnly(r.presses, ['join'])]
    ]
  },
  KS: {
    title: 'Send keys on his notice: his sentence, and the joiner’s Keys row',
    clauses: [
      ['the three made-up names were offered and chosen', (r) => r.offered === true && r.chosen === KEY_NAMES.length],
      ['his joined notice names the Mac and the project, with Send keys then Remove', (r) => r.notice?.matches === true && J(r.notice?.actions) === J(['Send keys', 'Remove']) && r.notice?.words <= WORDS.notice],
      ['Send keys said its sentence: the count, the Mac, and that Remove cannot take them back', (r) => r.sent?.matches === true],
      ["the joiner's Keys row reads the count, his Mac and sealed", (r) => r.keysRow?.matches === true && r.keysRow?.state === 'done']
    ]
  },
  ST: {
    title: 'Start on the joiner: ONE session, the skip flag, every canary in its environment, only Join and Start pressed',
    clauses: [
      ['the ready sheet says Starts without permission prompts., and Start is not the default', (r) => r.ready?.face === 'ready' && r.ready?.line === true && r.ready?.startDefault === false && r.ready?.words <= WORDS.ready],
      ['Start made ONE session, named orchestrator, in the clone’s folder', (r) => r.made?.count === 1 && r.made?.name === ORCHESTRATOR_NAME && r.made?.inClone === true],
      ["the stand-in's own argv holds the skip flag, in the clone's folder", (r) => Array.isArray(r.standin?.argv) && r.standin.argv.includes(SKIP_FLAG) && r.standin.inClone === true],
      ['its environment holds every canary, by name and by value', (r) => Array.isArray(r.standin?.envNames) && KEY_NAMES.every((n) => r.standin.envNames.includes(n)) && r.standin?.values === KEY_NAMES.length],
      ['only Join and Start were pressed in all', (r) => pressedOnly(r.presses, ['join', 'start'])]
    ]
  },
  SEC: {
    title: 'every canary: only inside the two sealed stores and the stand-in session’s environment',
    clauses: [
      ['no file under either profile or HOME holds one, but the dotfiles they were planted in', (r) => Array.isArray(r.files?.hits) && r.files.hits.length === 0],
      ['neither log, manifest nor WAL holds one', (r) => r.logs?.hits === 0 && r.manifests?.hits === 0],
      ['no process of the run carries one in its arguments', (r) => r.ps?.commandHits === 0],
      ["no joiner process but the stand-in session's carries one in its environment", (r) => r.ps?.envOutside === 0 && r.ps?.envInside > 0],
      ['no invoke answer of either main carries one', (r) => r.ipc?.owner?.hits === 0 && r.ipc?.joiner?.hits === 0],
      ["the joiner's tmux holds none in its session or global environment, or its message log", (r) => r.tmux?.environment === 0 && r.tmux?.messages === 0 && r.tmux?.atCreate?.hits === 0],
      ["the joiner's crash dump holds none", (r) => r.dump?.hits === 0],
      ["his sealed release and the joiner's sealed slot each hold every canary, opened in their own mains", (r) => r.sealed?.owner?.canaries === KEY_NAMES.length && r.sealed?.joiner?.canaries === KEY_NAMES.length && r.sealed?.owner?.plainAtRest === false]
    ]
  },
  TT: {
    title: 'the team in both docks',
    clauses: [
      ["his dock: the joiner's section lists orchestrator", (r) => r.owner?.section === true && (r.owner?.rows ?? []).includes(ORCHESTRATOR_NAME)],
      ['his dock: a Phases section', (r) => r.owner?.phases === true],
      ["the joiner's dock: his section, headed by his Mac, lists his two Claude Code sessions", (r) => r.joiner?.section === true && r.joiner?.header === FROM && J([...(r.joiner?.rows ?? [])].sort()) === J([NAMES.rec, NAMES.std].sort())],
      ["the joiner's dock: a Phases section", (r) => r.joiner?.phases === true],
      // THE INTEGRATOR (2026-12-03): §6 holds the section's CHROME to the brief (≤ 17, the mocks 16 to 20); its
      // session rows and claims are data, and the run's world holds ten claims by TT (WR's hub moves), so the
      // words outside the session and claim rows are counted, the whole printed beside them.
      ['each section holds no more words than the brief’s', (r) => (r.owner?.chrome ?? r.owner?.words) <= WORDS.team && (r.joiner?.chrome ?? r.joiner?.words) <= WORDS.team]
    ]
  },
  TK: {
    title: '`shared take 555` on the joiner, then on his Mac: yours, then refused, both docks within one hold, the hub holding it for the joiner',
    clauses: [
      ["the joiner's command took 555", (r) => r.joiner?.code === 0 && r.joiner?.out === takenOf('555')],
      ["his command was refused, held by the joiner's label since HH:MMZ", (r) => r.owner?.code === 1 && r.owner?.heldByJoiner === true],
      ['both Phases sections show 555 within one hold', (r) => r.rows?.owner === true && r.rows?.joiner === true && r.rows?.ms <= ONE_HOLD_MS],
      // THE PROBE REVIEW: the commands' lines are the clients' report; the hub's own refs say who holds the key.
      ["the hub's tip holds 555 for the joiner's member, not his", (r) => membersRead(r.hub) && r.hub.holder === r.hub.joiner]
    ]
  },
  RC: {
    title: '200 rounds of both commands racing one key: exactly one done each round, and the hub agrees',
    clauses: [
      ['200 rounds ran', (r) => r.rounds === RACE_ROUNDS],
      ['exactly one done each round', (r) => r.oneDone === RACE_ROUNDS && r.bothDone === 0 && r.noneDone === 0],
      // THE PROBE REVIEW: graded on the hub's refs, never the commands' report alone: every round's key is held at
      // the hub's tip, by the member of the Mac whose command said done.
      ["the hub's tip holds every round's key, each by the Mac whose command said done", (r) => membersRead(r.hub) && r.hub.held === RACE_ROUNDS && r.hub.agrees === RACE_ROUNDS]
    ]
  },
  CU: {
    title: "the joiner's line cut while his Mac makes 50 commits; restored, its folder the hub's tree",
    clauses: [
      ["the joiner's line was cut while his Mac made 50 commits", (r) => r.cut === true && r.commits === CATCH_UP_COMMITS],
      ["once restored, the joiner's folder equals the hub's tree file for file", (r) => r.equal === true && r.files > 0]
    ]
  },
  RL: {
    title: 'a rules edit: the old copy until Accept, the new after, asked again',
    clauses: [
      ["before Accept the joiner's session reads the old rule", (r) => r.beforeAccept === 'old'],
      ['the notice says his Mac changed a rule, with Review', (r) => r.notice?.matches === true && J(r.notice?.actions) === J(['Review'])],
      ['the rule sheet shows the changed file', (r) => r.sheet?.file === true],
      ['after Accept the session reads the new rule', (r) => r.afterAccept === 'new'],
      ['a one-byte change asks again', (r) => r.again === true]
    ]
  },
  WB: {
    title: "his dock lists the joiner's orchestrator; five screens; 100 keys at Read send nothing; the raise, D29's old line refused first; the question ended on both Macs; his keys land",
    clauses: [
      ["his dock lists the joiner's orchestrator", (r) => r.listed === true],
      // THE PROBE REVIEW: and the question the stand-in drew is in it, so the two sides were compared after they
      // MOVED, never on a picture neither had redrawn yet.
      ["five screens, every row of his pane the joiner's own capture-pane", (r) => screensEqual(r.screens) && J(trimRows(r.screens.ask.joiner)) !== J(trimRows(r.screens.idle.joiner))],
      ['at Read, 100 keys sent no ask and reached nothing, and the strip says Read only', (r) => r.atRead?.asks === 0 && r.atRead?.bytes === 0 && r.atRead?.strip === true],
      ["the second person's raise: D29's line, one Allow", (r) => r.raise?.lineOk === true && r.raise?.allowed === true],
      // PHASE 379.1 (D8 of build/p3791/SPEC.md): a confirm over the line the parents drew, asked before main's line,
      // gives nothing: its own answer and the joins read after it both say Read.
      ["a confirmGive over D29's old line, before main's, leaves You give at Read", (r) => r.raise?.stale?.answeredGive === 'read' && r.raise.stale.giveAfter === 'read'],
      // THE PROBE REVIEW: the picture his Mac is served says what the second Mac's own list says: not asking.
      ["once the second Mac reads its session idle, the picture his Mac is served is not asking", (r) => r.typed?.ready?.notAsking === true && r.typed.ready.asking === false],
      ["after the raise his keys land in the stand-in's own log", (r) => r.typed?.landed === true]
    ]
  },
  IL: {
    title: 'the idle Orchestrator join holds at most D14’s lines as the door counts them, in every state, at every moment',
    clauses: [
      ['no pane on either Mac: the join holds one line, never more, as the door counts it (the parent’s Sessions join: 1)', (r) => r.windows?.none?.max === IL_D14.none && r.live?.noneWaybackDrawn === 0 && r.live?.noneHisDrawn === 0],
      ['his way-back pane open and idle, none on the second Mac: one line, never more (the second reverify read two for about 4.5 s of every hold cycle)', (r) => r.windows?.wayback?.max === IL_D14.wayback && r.live?.wayback === true && r.live?.waybackRows === true],
      ['one pane on the second Mac, none on his: at most two lines (the parent’s Sessions join: 2)', (r) => Number.isInteger(r.windows?.one?.max) && r.windows.one.max >= 1 && r.windows.one.max <= IL_D14.one && r.live?.oneJoiner === true && r.live?.oneRows === true],
      ['every line counted was passed as Funnel passes it (the door’s side held until the door closed it)', (r) => Number.isInteger(r.relay?.held) && r.relay.held >= 1 && r.relay.held === r.relay.lines]
    ]
  },
  WL: {
    title: "the joiner listens on what the parent's joiner listened on, and no Tailscale ran for it",
    clauses: [
      // THE PROBE REVIEW: this file's own two instruments taken out, ONE listener is left at each build, on 127.0.0.1
      // (the hook route), as many as the parent's; before, two empty lists read equal.
      ["the joiner's listening sockets are the parent joiner's: the hook route on 127.0.0.1 alone", (r) => {
        const head = ownListeners(r.head);
        const parent = ownListeners(r.parent);
        return Array.isArray(head) && Array.isArray(parent) && head.length === 1 && parent.length === 1 && head[0].startsWith('127.0.0.1:') && parent[0].startsWith('127.0.0.1:') && r.head.listening.every((a) => a.startsWith('127.0.0.1:'));
      }],
      ['no Tailscale ran with the joiner’s environment', (r) => r.tailscale?.joinerCalls === 0 && r.tailscale?.real === 0]
    ]
  },
  DL: {
    title: 'the way back’s delay, from his keys write to the first changed screen: printed, never graded',
    clauses: [['twenty keys were timed', (r) => Array.isArray(r.samples) && r.samples.length >= DL_KEYS && Number.isFinite(r.middle) && Number.isFinite(r.slowest)]]
  },
  WR: {
    title: "his project's refreshes per hub move before and after a relaunch: printed, never graded",
    clauses: [['both halves were counted', (r) => r.before?.moves === WR_MOVES && r.after?.moves === WR_MOVES && Number.isInteger(r.before?.refreshes) && Number.isInteger(r.after?.refreshes)]]
  },
  RM: {
    title: 'Remove from his Settings: the joiner refused, its strip and command say so, his section gone, the keys it keeps said',
    clauses: [
      ['Remove took the Mac out of his list', (r) => r.removed === true && r.macsAfter === 0],
      ["the joiner's hold was refused", (r) => r.holdRefused === true],
      ["the joiner's strip says his Mac is not answering and takes wait", (r) => r.strip === takesWaitStrip(FROM)],
      ["the joiner's command answered that his Mac is not answering", (r) => r.command?.code === 2 && r.command?.out === notAnsweringOf(FROM)],
      ["his dock's section for the joiner is gone", (r) => r.sectionGone === true],
      ['he was told the Mac keeps the keys it was sent', (r) => r.keepsNotice === true]
    ]
  },
  // PHASE 379.1 (build/p3791/SPEC.md §8): Start at each Skip state, one joiner each, beside the start parent.
  SP: {
    title: 'the start parent with Skip off, then sealed: its refusal and Open Launch defaults, its own start refused with nothing following; sealed, its line and ONE session holding the skip flag',
    clauses: [
      ["the parent's ready face draws the Skip sentence and Open Launch defaults, and Start is off", (r) => r.face?.face === 'ready' && r.face.refusal === SKIP_SENTENCE && r.face.openLaunchDefaults === true && r.face.startShown === true && r.face.startEnabled === false && r.pressRefused === true],
      ["the parent's own sharing:start answers the Skip sentence with Open Launch defaults", (r) => holdsExactly(r.answer, ['ok', 'sessionId', 'sentence', 'openLaunchDefaults']) && r.answer.ok === false && r.answer.sessionId === null && r.answer.sentence === SKIP_SENTENCE && r.answer.openLaunchDefaults === true],
      ['no session and no stand-in launch followed it within 10 s', (r) => Number.isFinite(r.after?.ms) && r.after.ms >= START_QUIET_MS && r.after.sessions === 0 && r.after.launches === 0 && r.after.hellos === 0],
      ["Skip sealed by the store's own write, the parent's face follows: the line, Review and Start on, the sentence and Open Launch defaults gone", (r) => r.sealed?.line === STARTS_LINE && r.sealed.refusal === null && r.sealed.openLaunchDefaults === false && r.sealed.review === true && r.sealed.startEnabled === true],
      ["Start then made ONE session, named orchestrator, in its clone, whose stand-in's own argv holds the skip flag", (r) => madeOne(r) && Array.isArray(r.standin?.argv) && r.standin.argv.includes(SKIP_FLAG) && r.standin.inClone === true]
    ]
  },
  SO: {
    title: "HEAD with Skip off: no line, the line following Launch defaults both ways on the same sheet, and Start makes ONE session whose stand-in's own argv holds no skip flag",
    clauses: [
      ['the ready face with Skip off: no line, no refusal, no Open Launch defaults; Review, Later and Start, Start on once Review answered; no more than the brief’s words', (r) => offFaceHolds(r.face)],
      ["main's setup answers its line as null, and no refusal", (r) => setupOffHolds(r.setup)],
      ["Skip sealed by the store's own write: the line drawn on the same sheet within 5 s, Start still on", (r) => r.sealed?.line === STARTS_LINE && r.sealed.sameSheet === true && Number.isFinite(r.sealed.ms) && r.sealed.ms <= FOLLOW_MS && r.sealed.startEnabled === true],
      ['Skip taken off: the line gone from the same sheet within 5 s', (r) => r.off?.line === null && r.off.sameSheet === true && Number.isFinite(r.off.ms) && r.off.ms <= FOLLOW_MS],
      ["Start, the sheet's own press, made ONE session named orchestrator in its clone", (r) => madeOne(r)],
      ["the stand-in's own argv holds no skip flag, no allow-skip flag and no permission mode, in the clone's folder", (r) => promptFlagsIn(r.standin?.argv)?.length === 0 && r.standin.inClone === true],
      ['the press carried lineRead null', (r) => Array.isArray(r.starts) && r.starts.length === 1 && holdsExactly(r.starts[0], ['lineRead']) && r.starts[0].lineRead === null],
      ['only Join and Start were pressed', (r) => pressedOnly(r.presses, ['join', 'start'])]
    ]
  },
  SH: {
    title: 'HEAD over a settings file written by hand with the skip flag and no seal: read as off, no line, and Start makes ONE session with no skip flag',
    clauses: [
      ['settings:get answers no skip flag while the file still holds it with no seal', (r) => r.settings?.answersFlag === false && r.settings.fileFlag === true && r.settings.fileSeal === false],
      ['the ready face with Skip off: no line, no refusal, no Open Launch defaults; Review, Later and Start, Start on once Review answered; no more than the brief’s words', (r) => offFaceHolds(r.face)],
      ["main's setup answers its line as null, and no refusal", (r) => setupOffHolds(r.setup)],
      ["Start made ONE session, named orchestrator, in its clone, whose stand-in's own argv holds no skip flag, no allow-skip flag and no permission mode", (r) => madeOne(r) && promptFlagsIn(r.standin?.argv)?.length === 0 && r.standin.inClone === true],
      ['only Join and Start were pressed', (r) => pressedOnly(r.presses, ['join', 'start'])]
    ]
  },
  SE: {
    title: "with Skip sealed, HEAD's ready face and argv flags are the start parent's",
    clauses: [
      ["HEAD's sealed ready face is the parent's: the title, every row (the Joined row's HH:MM aside), the line, every button's text, enabled and primary, and the words", (r) => r.head?.face === 'ready' && r.head.line === STARTS_LINE && faceKeyOf(r.head) !== null && faceKeyOf(r.head) === faceKeyOf(r.parent)],
      ["HEAD's ST argv and the parent's SP argv hold the same flags, the skip flag among them", (r) => flagsOf(r.headArgv) !== null && flagsOf(r.headArgv).includes(SKIP_FLAG) && J(flagsOf(r.headArgv)) === J(flagsOf(r.parentArgv))]
    ]
  },
  // PHASE 379.2 (build/p3792/SPEC.md §8): Into against the Code row, and Open after Start, beside the open parent.
  IN: {
    title: 'Into names the folder the code goes in: ~/p1 where nothing is there; ~/p1 or ~/p1-2 over a clone of the project there, the Code row adopting ~/p1 with nothing cloned',
    clauses: [
      ["FREE (the joiner's own OJ): the join sheet's Into row reads ~/p1, with no or", (r) => r.free?.sheet?.into === CLONE_SHOWN && !String(r.free.sheet.into).includes(' or ')],
      ["FREE: main's arrival names into ~/p1 and carries no intoExisting key", (r) => r.free?.arrival?.into === CLONE_SHOWN && r.free.arrival.hasExisting === false],
      ['FREE: the Code row the setup sheet drew, once done, names ~/p1', (r) => r.free?.code?.drawn === true && r.free.code.state === 'done' && r.free.code.detail === CLONE_SHOWN],
      ["ADOPT (~/p1 this file's own clone of the project before the link): main's arrival names into ~/p1-2 and intoExisting ~/p1", (r) => r.adopt?.arrival?.into === SECOND_SHOWN && r.adopt.arrival.hasExisting === true && r.adopt.arrival.existing === CLONE_SHOWN],
      ['ADOPT: the Into row reads ~/p1 or ~/p1-2, its hover ~/p1 if it is already a clone of this project', (r) => r.adopt?.sheet?.into === intoEitherOf(CLONE_SHOWN, SECOND_SHOWN) && r.adopt.sheet.title === intoExistingNoteOf(CLONE_SHOWN)],
      ['ADOPT: the join sheet holds no more than 32 words', (r) => Number.isInteger(r.adopt?.sheet?.words) && r.adopt.sheet.words > 0 && r.adopt.sheet.words <= WORDS.joinOrchEither],
      ['ADOPT: after Join, the only press, the Code row the setup sheet drew is done with ~/p1, the folder Into named first', (r) => r.adopt?.code?.drawn === true && r.adopt.code.state === 'done' && r.adopt.code.detail === CLONE_SHOWN && r.adopt.code.detail === r.adopt.arrival?.existing && pressedOnly(r.adopt.presses, ['join'])],
      ['ADOPT: nothing was cloned: no ~/p1-2 and no .tortie-clone- folder in the home at any read', (r) => Number.isInteger(r.adopt?.home?.reads) && r.adopt.home.reads > 0 && r.adopt.home.secondSeen === false && r.adopt.home.tempSeen === false],
      ["ADOPT: the plant's HEAD and status are what they were, but the ignored .tortie-shared/", (r) => typeof r.adopt?.plant?.headBefore === 'string' && r.adopt.plant.headBefore === r.adopt.plant.headAfter && Array.isArray(r.adopt.plant.statusBefore) && Array.isArray(r.adopt.plant.statusAfter) && J(statusWithoutShared(r.adopt.plant.statusAfter)) === J(statusWithoutShared(r.adopt.plant.statusBefore))]
    ]
  },
  IP: {
    title: "the open parent's untruth, measured: over a clone of the project at ~/p1, Into names ~/p1-2 while the Code row adopts ~/p1",
    clauses: [
      ["the parent's arrival names into ~/p1-2 and carries no intoExisting", (r) => r.arrival?.into === SECOND_SHOWN && r.arrival.hasExisting === false],
      ["the parent's Into row reads ~/p1-2", (r) => r.sheet?.into === SECOND_SHOWN],
      ["after Join the parent's Code row adopts ~/p1, a folder its Into row did not name", (r) => r.code?.drawn === true && r.code.state === 'done' && r.code.detail === CLONE_SHOWN && r.sheet?.into !== r.code.detail]
    ]
  },
  OP: {
    title: "Open from Settings after Start brings the main window forward on the clone's project, the orchestrator in front; the project alone once it is removed; main's own sentence once the folder is gone",
    clauses: [
      ["after Start, Settings' joined row reads Open", (r) => r.one?.label === OPEN_WORD && r.one.attr === 'open'],
      ["Open: within 5 s the main window is on the clone's project, the orchestrator in front", (r) => landedOnClone(r.one?.landed, r.clone) && frontOf(r.one.landed) === r.started?.id],
      ['main showed and focused the main window, and no Settings window', (r) => {
        const c = raiseCountsOf(r.one?.raise);
        return c !== null && c.mainShow >= 1 && c.mainFocus >= 1 && c.settings === 0;
      }],
      ["the main window heard exactly one sharing:started after the press, naming the orchestrator and the clone's folder", (r) => Array.isArray(r.one?.heard) && r.one.heard.length === 1 && r.one.heard[0]?.sessionId === r.started?.id && r.one.heard[0]?.folder === r.clone],
      ['Open made no session and started no stand-in', (r) => madeNothing(r.one?.made)],
      ["the orchestrator ended and removed, Open: within 5 s the clone's project alone, the orchestrator not in front, nothing made", (r) => landedOnClone(r.two?.landed, r.clone) && frontOf(r.two.landed) !== r.started?.id && madeNothing(r.two.made)],
      ["the clone's folder taken away, Open: within 5 s main's own That folder does not exist., the window kept on elsewhere, nothing made, main still answering", (r) => Number.isFinite(r.three?.toast?.ms) && r.three.toast.ms <= OPEN_MS && r.three.stayed === true && madeNothing(r.three.made) && r.three.answers === true],
      ["Start's own sharing:started, as the main window heard it, carries exactly joinId and sessionId", (r) => Array.isArray(r.listener?.startEvents) && r.listener.startEvents.length >= 1 && r.listener.startEvents.every((e) => J(e?.keys) === J(['joinId', 'sessionId']))]
    ]
  },
  OQ: {
    title: "the open parent after Start: Settings' Open moves nothing for 5 s",
    clauses: [
      ["after Start, the parent's joined row reads Open", (r) => r.label === OPEN_WORD && r.attr === 'open'],
      ["for 5 s after Open the parent's main window stays on elsewhere", (r) => r.stayed?.always === true && Number.isInteger(r.stayed.samples) && r.stayed.samples > 0 && Number.isFinite(r.stayed.ms) && r.stayed.ms >= OPEN_MS],
      ['main showed or focused no main window', (r) => {
        const c = raiseCountsOf(r.raise);
        return c !== null && c.mainShow === 0 && c.mainFocus === 0;
      }],
      ["the parent's main window heard no sharing:started", (r) => Array.isArray(r.heard) && r.heard.length === 0],
      ['Open made no session and started no stand-in', (r) => madeNothing(r.made)]
    ]
  },
  // PHASE 379.6 (build/p3796/SPEC.md §8): MOVED ON PURPOSE. Phase 379.2 graded the stated defect (the second join
  // adopting the first join's copy, Start refusing, and ONE session once that copy's .tortie-shared was deleted);
  // the cure passes that copy over, so the second join clones a fresh one and nothing in the first moves.
  RJ: {
    title: "after Leave, a second join passes over the first join's copy: Into ~/p1-2, a fresh clone there, Start makes ONE session, and ~/p1 is as Leave left it",
    clauses: [
      ["Leave, Settings' own press, took the first join away", (r) => r.left?.gone === true && r.left.rowGone === true],
      ["the second join's sheet names ~/p1-2 alone: Into ~/p1-2, with no or", (r) => r.rejoin?.sheet?.into === SECOND_SHOWN && !String(r.rejoin.sheet.into).includes(' or ')],
      ["main's arrival names into ~/p1-2 and carries no intoExisting key", (r) => r.rejoin?.arrival?.into === SECOND_SHOWN && r.rejoin.arrival.hasExisting === false],
      ['after Join, the only press, the Code row the setup sheet drew is done with ~/p1-2', (r) => r.rejoin?.code?.drawn === true && r.rejoin.code.state === 'done' && r.rejoin.code.detail === SECOND_SHOWN && pressedOnly(r.rejoin.presses, ['join'])],
      ["~/p1-2 is a fresh clone of P1's remote, the only copy made, and no clone folder is left beside it", (r) => freshSecond(r.second)],
      ['Start, the sheet’s own press, draws no refusal and makes ONE session named orchestrator in ~/p1-2, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ["~/p1-2's .tortie-shared marker names the second join's share, not the first's", (r) => typeof r.marker?.now === 'string' && r.marker.now === r.marker.second && r.marker.now !== r.marker.first],
      ['~/p1 after Start is as Leave left it: every entry outside .git, and its HEAD, config, refs and status', (r) => snapRead(r.snap?.after) && r.snap.after.digest === r.snap.leave.digest]
    ]
  },
  // PHASE 379.6 (build/p3796/SPEC.md §8, D7, D11): the parent's refusal read LIVE at 0.122.0, then the same profile
  // at HEAD, the update: the join stuck at the parent chooses once more and Start makes ONE session.
  RU: {
    title: 'the re-join at the rejoin parent refuses at Start; the same profile at HEAD clones ~/p1-2 and Start makes ONE session, ~/p1 untouched',
    clauses: [
      ["at the rejoin parent, after Leave, the second join's Into reads ~/p1 or ~/p1-2", (r) => r.parent?.rejoin?.sheet?.into === intoEitherOf(CLONE_SHOWN, SECOND_SHOWN)],
      ["at the rejoin parent, after Join the second join's Code row is done with ~/p1, nothing cloned", (r) => r.parent?.rejoin?.code?.drawn === true && r.parent.rejoin.code.state === 'done' && r.parent.rejoin.code.detail === CLONE_SHOWN && r.parent.rejoin.home?.secondSeen === false && r.parent.rejoin.home.tempSeen === false],
      ['at the rejoin parent, Start, the sheet’s own press, draws exactly Tortie could not write the rules. Nothing was started. and makes nothing', (r) => r.parent?.refused?.pressed === true && Array.isArray(r.parent.refused.refusals) && r.parent.refused.refusals.length >= 1 && r.parent.refused.refusals.every((t) => t === RULES_NOT_WRITTEN) && madeNothing(r.parent.refused.made)],
      [`at HEAD over the same profile, within ${String(HEAL_MS / 1000)} s that join's Code row is done with ~/p1-2`, (r) => r.head?.code?.state === 'done' && r.head.code.detail === SECOND_SHOWN && Number.isFinite(r.head.codeMs) && r.head.codeMs <= HEAL_MS && r.head.drawn?.state === 'done' && r.head.drawn.detail === SECOND_SHOWN],
      ["at HEAD, ~/p1-2 is a fresh clone of P1's remote, the only copy made, and no clone folder is left beside it", (r) => freshSecond(r.head?.second)],
      ['at HEAD, Start, the sheet’s own press, draws no refusal and makes ONE session named orchestrator in ~/p1-2, its stand-in launched once there', (r) => startedInSecond(r.head?.started)],
      ["at HEAD, ~/p1-2's .tortie-shared marker names the second join's share, not the first's", (r) => typeof r.head?.markerNow === 'string' && r.head.markerNow === r.parent?.marker?.second && r.head.markerNow !== r.parent.marker.first],
      ['~/p1 after HEAD’s Start is as launch 1 left it after Leave', (r) => snapRead(r.head?.snapAfter) && r.head.snapAfter.digest === r.parent?.snap?.leave?.digest]
    ]
  },
  // PHASE 383 (build/p383/SPEC.md §8): a copy of the code the second person already has. CP is the parent's defect,
  // measured live; CH to CX are HEAD's, each graded on what the sheets drew, the native menu and panel recorders in
  // main, the stand-ins' own launch lines, the logging git's own lines and this file's own reads of the copy.
  // PHASE 383.1 (build/p3831/SPEC.md §8, his ruling "Press required"): CP MOVED ON PURPOSE to this phase's parent
  // (383 as landed) and the hostile owner, CH is the same attack at HEAD, and CO, CD and CW moved: an open copy is
  // used only on its press. 383's own honest readings of the four are `moved3831` in the fixtures, none passing now.
  CP: {
    title: "the copy parent's defect, measured: ~/notes holds the share's remote and is open in Tortie, and with no press the parent adopts it and Start runs the orchestrator there",
    clauses: [
      ["the parent's Into row reads ~/p1, with no or", (r) => r.sheet?.into === CLONE_SHOWN],
      ["after Join, the only press, the parent's Code row is done with ~/notes, nothing cloned: no ~/p1 and no .tortie-clone- folder at any read", (r) => codeDone(r.code, shownCopy('notes')) && nothingCloned(r.home) && pressedOnly(r.presses, ['join'])],
      ['no copy was pressed or asked for: no sharing:copies, no sharing:chooseCopy, no native menu and no panel', (r) => noCopyAsked(r.asks)],
      ["the setup's origin read and files-door git ran in ~/notes before Start", (r) => r.git?.inCopy?.origin >= 1 && r.git.inCopy.files >= 1],
      ['Start, the sheet’s own press, draws no refusal and makes ONE session named orchestrator in ~/notes, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ["after Start ~/notes's .tortie-shared marker names this join's share", (r) => typeof r.markerWant === 'string' && r.after?.shared === r.markerWant]
    ]
  },
  CH: {
    title: 'the attack at HEAD: ~/notes holds the share’s remote and is open in Tortie, and with no press it is never asked: Into ~/p1, ONE fresh clone ~/p1, Start there, ~/notes byte for byte',
    clauses: [
      ['at rest the Into row reads ~/p1, with no or', (r) => r.sheet?.into === CLONE_SHOWN],
      ["after Join, the only press, the Code row is done with ~/p1, ONE fresh clone of P1's remote, the only copy of the project in the home and no clone folder left", (r) => codeDone(r.code, CLONE_SHOWN) && onlyFreshP1(r.fresh) && pressedOnly(r.presses, ['join'])],
      ['no copy was pressed or asked for: no sharing:copies, no sharing:chooseCopy, no native menu and no panel', (r) => noCopyAsked(r.asks)],
      ["no git carrying the setup's origin read or the files door's head ran in ~/notes from the link to Start's answer", (r) => r.git?.inCopy?.origin === 0 && r.git.inCopy.files === 0],
      ["the setup's and the files door's git ran in no planted folder but ~/p1", (r) => Array.isArray(r.git?.strangers) && r.git.strangers.length === 0],
      ['~/notes is as planted: every entry outside .git, and its HEAD, config, refs and status', (r) => copySame(r.before, r.after)],
      ['~/notes/.git is as planted, whole: every file but its index, by kind, mode and bytes', (r) => dotGitSame(r.gitDirBefore, r.gitDirAfter)],
      ['~/notes holds no .tortie-shared', (r) => r.after?.read === true && r.after.shared === null],
      ['Start, the sheet’s own press, draws no refusal and makes ONE session named orchestrator in ~/p1 and none in ~/notes, its stand-in launched once in ~/p1', (r) => startedInSecond(r.started)],
      ["after Start ~/p1's .tortie-shared marker names this join's share", (r) => typeof r.markerWant === 'string' && r.p1Shared === r.markerWant]
    ]
  },
  CO: {
    title: 'an open copy at ~/code/p1, used only on its press: Into ~/p1 at rest and after a dismissed press, the Code row clones ~/p1, the Code row’s press adopts ~/code/p1 with nothing written before Start, ONE session in it',
    clauses: [
      // THE INTEGRATOR (build/p383/SPEC.md §As built): a link that arrives starts no process before a press (378 K5,
      // D9's "a press alone"), so the resting Into keeps the parent's words. PHASE 383.1 (D6): a press that chose
      // nothing keeps them too, because the code then goes where they say.
      ["at rest, before any press, the Into row reads ~/p1 with the parent's hover, its own words", (r) => r.sheet?.into === CLONE_SHOWN && (r.sheet.title ?? CLONE_SHOWN) === CLONE_SHOWN],
      ['the Into press read the copies once and opened one native menu offering ~/code/p1 with main · no changes under it, and dismissed it chose nothing', (r) => offers(r.menu, shownCopy('code'), copySublabelOf('main', 0)) && r.menu.asked === 1 && r.menu.opened === 1 && r.menu.chosen === 0],
      ['after the dismissed press the Into row still reads ~/p1 with its own hover', (r) => r.pressed?.into === CLONE_SHOWN && (r.pressed.title ?? CLONE_SHOWN) === CLONE_SHOWN],
      ["after Join, the only press, the Code row is done with ~/p1, a fresh clone of P1's remote", (r) => codeDone(r.code, CLONE_SHOWN) && r.cloned?.origin === true && pressedOnly(r.presses, ['join'])],
      ["the Code row's press read the copies once and opened one native menu offering ~/code/p1 with main · no changes under it and A fresh copy in ~/p1, and ~/code/p1 was chosen", (r) => offers(r.codeMenu, shownCopy('code'), copySublabelOf('main', 0)) && offers(r.codeMenu, freshItemOf(CLONE_SHOWN)) && r.codeMenu.asked === 1 && r.codeMenu.opened === 1 && r.codeMenu.chosen === 1 && r.codeMenu.answered === shownCopy('code')],
      ['after that press the Code row is done with ~/code/p1, under it main · no changes', (r) => codeDone(r.chosenCode, shownCopy('code'), copySublabelOf('main', 0))],
      ['~/p1 after the choice is Tortie’s finished clone left whole, or gone with no .tortie-clone- folder beside it', (r) => p1LeftOrGone(r.p1After)],
      ['before Start ~/code/p1 holds no .tortie-shared', (r) => r.held?.read === true && r.held.shared === null],
      ['Start, the sheet’s own press, draws no refusal and makes ONE session named orchestrator in ~/code/p1, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ["after Start ~/code/p1's .tortie-shared marker names this join's share", (r) => typeof r.markerWant === 'string' && r.after?.shared === r.markerWant],
      ['~/code/p1 outside .tortie-shared is as planted: every entry, and its HEAD, config, refs and status', (r) => copySame(r.before, r.after)],
      ["the setup's git in ~/code/p1 was D6's reads alone: the origin read and files-door calls of config, rev-parse, worktree, symbolic-ref and status, each status with --ignore-submodules=all", (r) => r.git?.inCopy?.origin >= 1 && r.git.inCopy.files >= 1 && r.git.inCopy.outside === 0 && r.git.inCopy.statusUnhardened === 0],
      ['no git that moves a copy (pull, fetch, checkout, switch, stash, reset, merge, add, commit, clean) ran in ~/code/p1', (r) => r.git?.inCopy?.moving === 0],
      ["the setup's and the files door's git ran in no planted folder but the candidates", (r) => Array.isArray(r.git?.strangers) && r.git.strangers.length === 0]
    ]
  },
  CD: {
    title: 'a dirty copy on another branch, pressed on Into: the menu says feature · 2 uncommitted changes, Start in it, and nothing in it moves but .tortie-shared',
    clauses: [
      ['the native menu the Into press opened offers ~/work/p1 with feature · 2 uncommitted changes under it', (r) => offers(r.menu, shownCopy('work'), copySublabelOf('feature', 2))],
      // PHASE 383.1 (D4): an open copy is used only on its press, so CD presses its item (383 dismissed the menu).
      ['the press read the copies once and opened one menu, and its item ~/work/p1 was chosen', (r) => r.menu?.asked === 1 && r.menu.opened === 1 && r.menu.chosen === 1 && r.menu.answered === shownCopy('work')],
      ['after the choice the Into row reads ~/work/p1 or ~/p1', (r) => r.pressed?.into === intoEitherOf(shownCopy('work'), CLONE_SHOWN)],
      ['after Join, the only press, the Code row is done with ~/work/p1, under it feature · 2 uncommitted changes, nothing cloned', (r) => codeDone(r.code, shownCopy('work'), copySublabelOf('feature', 2)) && nothingCloned(r.home) && pressedOnly(r.presses, ['join'])],
      ['Start makes ONE session named orchestrator in ~/work/p1, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ['~/work/p1 outside .tortie-shared is as planted: every file byte for byte, its HEAD, config, refs and status', (r) => copySame(r.before, r.after)],
      ["no git that moves a copy ran in ~/work/p1, and the setup's git there was D6's reads alone", (r) => r.git?.inCopy?.moving === 0 && r.git.inCopy.outside === 0 && r.git.inCopy.statusUnhardened === 0]
    ]
  },
  CK: {
    title: 'Use a folder I already have…: each refused folder answered by its sentence with the choice kept, a cancel saying nothing, and a copy that is not open chosen, joined and started',
    clauses: [
      ['a cancel draws no sentence and leaves Into as it was', (r) => r.steps?.cancel?.pressed === true && r.steps.cancel.sentence === null && r.steps.cancel.into === r.intoBefore],
      [`a clone of another remote draws ${COPY_NOT_THIS} and leaves Into as it was`, (r) => r.steps?.other?.pressed === true && r.steps.other.sentence === COPY_NOT_THIS && r.steps.other.into === r.intoBefore],
      [`a copy holding another share's marker draws ${COPY_OTHER_SHARE} and leaves Into as it was`, (r) => r.steps?.held?.pressed === true && r.steps.held.sentence === COPY_OTHER_SHARE && r.steps.held.into === r.intoBefore],
      [`a copy whose .tortie-shared is a link draws ${COPY_CANNOT_USE} and leaves Into as it was`, (r) => r.steps?.linked?.pressed === true && r.steps.linked.sentence === COPY_CANNOT_USE && r.steps.linked.into === r.intoBefore],
      [`a link to a copy draws ${COPY_CANNOT_USE} and leaves Into as it was`, (r) => r.steps?.alias?.pressed === true && r.steps.alias.sentence === COPY_CANNOT_USE && r.steps.alias.into === r.intoBefore],
      ['~/mine/p1, a copy not open, is chosen: Into names it and no sentence is drawn', (r) => r.steps?.mine?.pressed === true && r.steps.mine.sentence === null && String(r.steps.mine.into ?? '').includes(shownCopy('mine'))],
      ["every panel was asked for folders and nothing else: exactly ['openDirectory']", (r) => ['cancel', 'other', 'held', 'linked', 'alias', 'mine'].every((s) => panelOnce(r.steps?.[s]))],
      ['after Join, the only press, the Code row is done with ~/mine/p1, nothing cloned', (r) => codeDone(r.code, shownCopy('mine')) && nothingCloned(r.home) && pressedOnly(r.presses, ['join'])],
      ['Start makes ONE session named orchestrator in ~/mine/p1, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ['every refused folder is as it was, its shared folder or link included', (r) => ['other', 'held', 'linked', 'alias'].every((s) => r.refused?.[s] !== undefined && copySame(r.refused[s].before, r.refused[s].after) && r.refused[s].before.shared === r.refused[s].after.shared)]
    ]
  },
  CW: {
    title: 'a worktree open in Tortie: offered with its branch, pressed on Into, adopted with nothing cloned, ONE session in it',
    clauses: [
      ['the native menu the Into press opened offers ~/wt/p1 with feature · no changes under it', (r) => offers(r.menu, shownCopy('wt'), copySublabelOf('feature', 0))],
      // PHASE 383.1 (D4): pressed, as CD's (383 dismissed the menu and the default adopted the worktree).
      ['the press read the copies once and opened one menu, its item ~/wt/p1 was chosen, and the Into row reads ~/wt/p1 or ~/p1', (r) => r.menu?.asked === 1 && r.menu.opened === 1 && r.menu.chosen === 1 && r.menu.answered === shownCopy('wt') && r.pressed?.into === intoEitherOf(shownCopy('wt'), CLONE_SHOWN)],
      ['after Join, the only press, the Code row is done with ~/wt/p1, nothing cloned', (r) => codeDone(r.code, shownCopy('wt')) && nothingCloned(r.home) && pressedOnly(r.presses, ['join'])],
      ['Start makes ONE session named orchestrator in ~/wt/p1, its stand-in launched once there', (r) => startedInSecond(r.started)],
      ["~/wt/p1 outside .tortie-shared is as planted: every entry, its .git file and HEAD, and its main repository's config and refs", (r) => copySame(r.before, r.after)],
      ['no git that moves a copy ran in ~/wt/p1', (r) => r.git?.inCopy?.moving === 0]
    ]
  },
  CF: {
    title: 'a fresh copy chosen over ~/p1 before Join: ~/p1-2 cloned, ~/p1 as planted',
    clauses: [
      ['before the choice the Into row reads ~/p1 or ~/p1-2', (r) => r.intoBefore === intoEitherOf(CLONE_SHOWN, SECOND_SHOWN)],
      ['the native menu offers ~/p1 and A fresh copy in ~/p1-2, and that item chosen, Into reads ~/p1-2', (r) => offers(r.menu, CLONE_SHOWN) && offers(r.menu, freshItemOf(SECOND_SHOWN)) && r.menu.answered === freshItemOf(SECOND_SHOWN) && r.intoAfter === SECOND_SHOWN],
      ["after Join, the only press, the Code row is done with ~/p1-2, a fresh clone of P1's remote, and no clone folder is left beside it", (r) => codeDone(r.code, SECOND_SHOWN) && freshSecond(r.second) && pressedOnly(r.presses, ['join'])],
      ['~/p1 is as planted and holds no .tortie-shared', (r) => copySame(r.before, r.after) && r.after.shared === null]
    ]
  },
  CR: {
    title: 'a choice made on the setup sheet, kept across a quit: the relaunched sheet draws it and Start uses it',
    clauses: [
      ['at the first launch, after Join, the Code row is done with ~/p1, the first copy', (r) => codeDone(r.first?.code, CLONE_SHOWN)],
      ["the Code row's press chose ~/keep/p1 through the panel: the row done with ~/keep/p1, one panel asked for folders alone", (r) => panelOnce(r.first?.press) && codeDone(r.first.press.code, shownCopy('keep'))],
      ['after the native Quit and a relaunch, the setup sheet draws the Code row done with ~/keep/p1', (r) => codeDone(r.head?.drawn, shownCopy('keep'))],
      ['Start makes ONE session named orchestrator in ~/keep/p1, its stand-in launched once there', (r) => startedInSecond(r.head?.started)],
      ['~/p1 is as planted and holds no .tortie-shared', (r) => copySame(r.p1Before, r.p1After) && r.p1After.shared === null],
      ["~/keep/p1's .tortie-shared marker names the join's share", (r) => typeof r.markerWant === 'string' && r.keepAfter?.shared === r.markerWant]
    ]
  },
  CX: {
    title: 'the attack: a hostile copy picked and started runs none of its programs from the setup, and a copy swapped for a link before Start is refused with nothing made',
    clauses: [
      ['the hostile copy picked through the panel is taken: Into names ~/hostile/p1, and after Join the Code row is done with it', (r) => panelOnce(r.hostile?.pick) && String(r.hostile.pick.into ?? '').includes(shownCopy('hostile')) && codeDone(r.hostile.code, shownCopy('hostile'))],
      ['none of the eleven programs the copy names ran before Start', (r) => Array.isArray(r.hostile?.beforeStart) && r.hostile.beforeStart.length === 0],
      ["no program the copy names ever ran from a git carrying the setup's origin read or the files door's head", (r) => Array.isArray(r.hostile?.all) && r.hostile.all.every((c) => c.ours === false)],
      ['Start makes ONE session named orchestrator in ~/hostile/p1, its stand-in launched once there', (r) => startedInSecond(r.hostile?.started)],
      [`~/swap/p1 swapped for a link to ~/target/p1 after Join: Start draws exactly ${COPY_CHANGED} and makes nothing`, (r) => r.swap?.started?.pressed === true && Array.isArray(r.swap.started.refusals) && r.swap.started.refusals.length >= 1 && r.swap.started.refusals.every((t) => t === COPY_CHANGED) && madeNothing(r.swap.started.made)],
      ['the copy swapped out and the link’s target are as they were, neither holding .tortie-shared', (r) => copySame(r.swap?.original?.before, r.swap.original.after) && copySame(r.swap.target?.before, r.swap.target.after) && r.swap.original.after.shared === null && r.swap.target.after.shared === null]
    ]
  },
  PH: {
    title: "the phone throughout: at every point its answers H0's but the clock",
    clauses: [
      ["every point's reads equal H0's but the named clock fields", (r) => Array.isArray(r.points) && r.points.length >= 4 && r.points.every((p) => readsLikeParent(p.reads, r.h0))],
      ['no answer to the phone carries a level', (r) => r.points.every((p) => Object.values(p.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level')))]
    ]
  },
  RUN: {
    title: "the run's hygiene",
    clauses: [
      ['the stand-ins resolved and no hidden agent did', (r) => r.resolved === true && r.hiddenUnresolved === true],
      ['every launch held its agents to the stand-ins', (r) => r.agentsHeld.length >= 4 && r.agentsHeld.every((x) => x === true)],
      ['no real Tailscale, nothing forbidden, the stand-ins preflighted', (r) => r.tailscalePreflights.length > 0 && r.tailscalePreflights.every((x) => x === true) && r.dnsPreflights.length > 0 && r.dnsPreflights.every((x) => x === true) && r.realTailscale === 0 && r.forbidden === 0],
      ["every manifest program is the run's", (r) => r.manifest?.outside?.length === 0],
      ['everything this run started ended: stand-ins, servers, relays, children, apps', (r) => r.standinLeft === 0 && r.agentsLeft === 0 && r.runLeft === 0 && r.electronsLeft === 0 && r.serversOpen === 0 && r.childrenLeft === 0],
      ['every scratch socket of the run is gone', (r) => r.socketsGone === true],
      // The owner's last launch and the joiner's, since Phase 379.1 each start copy's launch that named its socket,
      // and since Phase 379.2 each adopt copy's.
      ['his census read no change across the launches that name a socket', (r) => Array.isArray(r.census) && r.census.length === 2 + startLaunchesOf(r) + adoptLaunchesOf(r) && r.census.every((c) => c === 'no change')],
      // PHASE 379.2: the clones planted at ~/p1, and the one OP (3) took away, are under the run's own folder, which
      // goes with the run; a reading from before Phase 379.2 holds none.
      ["every plant was made inside the run's own folder, so it goes with the run", (r) => r.plants === undefined || (Number.isInteger(r.plants?.made) && r.plants.made >= 0 && r.plants.outside === 0)],
      ['his shell history did not move', (r) => ['unmoved', 'his terminal'].includes(historyHeld(r.history))],
      ['no tortie: registration: no protocol client call in either main and none in this run', (r) => r.protocolCalls === 0 && r.spawnLeaks === 0],
      // PHASE 383: a reading from before Phase 383 has no copy copies, and holds none.
      ['no native menu and no real folder panel opened in a copy copy: the recorders were still the run\'s at every launch\'s end and no popup was asked', (r) => r.copyHooks === undefined || (Array.isArray(r.copyHooks) && r.copyHooks.length > 0 && r.copyHooks.every((h) => h?.read === true && h.menuOurs === true && h.panelOurs === true && h.popups === 0 && h.sync === 0))]
    ]
  }
};

/** The four roots the canary search walks: both profiles and both HOMEs. */
export const SEARCH_ROOTS = 4;

/**
 * The first rule a reading meets, as its why, or null: each rule `[test, why]`, asked in order and lazily. A why
 * that answers null ends the asking with the reading graded (WB's first rule).
 */
const whyOf = (r, rules) => {
  for (const [test, why] of rules) if (test(r)) return typeof why === 'function' ? why(r) : why;
  return null;
};
/** Every read of a set answered 200. */
const allAnswered = (reads) => reads !== null && typeof reads === 'object' && Object.keys(reads).length > 0 && Object.values(reads).every((x) => x?.status === 200);
/**
 * PHASE 379.1: what every start copy (SP, SO, SH) needs before its clauses mean anything: his fresh Orchestrator
 * link, a drive that did not stop, and a join whose setup reached every row Start needs (OJ grades the setup).
 */
const START_COPY_RULES = [
  [(x) => x.link !== true, (x) => `his Mac made no Orchestrator link for this copy (${String(x.linkWhy ?? 'no reading')}), so it could not join`],
  [(x) => typeof x.stopped === 'string', (x) => `the drive stopped: ${x.stopped}`],
  [(x) => x.joined !== true || x.setupReady !== true, 'the copy never joined, or its setup never reached every row Start needs (OJ grades the setup), so no ready face could be read']
];
/** PHASE 379.1: the stand-in's own side of a session Start made, tied to its own launch line (ST's rules). */
const START_STANDIN_RULES = [
  [(x) => Number(x.made?.count) >= 1 && (x.standin === null || x.standin === undefined), 'no stand-in said hello for the session Start made'],
  [(x) => x.standin !== null && x.standin !== undefined && (!Number.isInteger(x.standin.runnerPid) || x.standin.launchPid !== x.standin.runnerPid), "the launch line read is not the one the stand-in's own wrapper wrote, so its argv is another launch's"]
];
/** PHASE 379.1: the copy's invoke recorder, read and alive (it counted this file's own asks). */
const START_PRESS_RULES = [
  [(x) => x.presses === null || x.presses === undefined || x.ipcLive !== true, "the copy's invoke recorder was not read, or counted not even this file's own asks, so its presses are not known"]
];
/**
 * PHASE 379.2: what every adopt copy's reading (IN's adopt half, IP, OP, OQ, RJ) needs before its clauses mean
 * anything: his fresh Orchestrator link, this file's own clone of the project planted at ~/p1 before it (its origin
 * the share's remote, its HEAD and status read), a drive that did not stop, the join sheet drawn, and a join whose
 * setup was read. A setup read that never reached its rows is the app's, graded.
 */
const ADOPT_COPY_RULES = [
  [(x) => x.link !== true, (x) => `his Mac made no Orchestrator link for this copy (${String(x.linkWhy ?? 'no reading')}), so it could not join`],
  [(x) => x.plant?.planted !== true || x.plant.origin !== true || typeof x.plant.headBefore !== 'string' || !Array.isArray(x.plant.statusBefore), (x) => `this file's own clone of the project was not planted at ~/p1 before the link, or not read (${String(x.plant?.why ?? 'its origin, HEAD or status')})`],
  [(x) => typeof x.stopped === 'string', (x) => `the drive stopped: ${x.stopped}`],
  [(x) => x.sheetDrawn !== true, 'the Orchestrator join sheet never drew, so nothing before Join could be read'],
  [(x) => x.joined !== true || x.setupRead !== true, 'the copy never joined, or its setup was never read']
];
/**
 * PHASE 383 (CP to CX, but CR and CX, which carry two launches or two joins): what every copy copy's join needs
 * before its clauses mean anything: his fresh Orchestrator link, the copy's plant made and read, a drive that did
 * not stop, the join sheet drawn, and a join whose setup was read.
 */
const COPY_JOIN_RULES = [
  [(x) => x.link !== true, (x) => `his Mac made no Orchestrator link for this join (${String(x.linkWhy ?? 'no reading')}), so it could not join`],
  [(x) => x.plant?.planted !== true || x.plant.origin !== true || x.plant.opened === false, (x) => `the copy was not planted with P1's remote as its origin, or not opened in Tortie before the link (${String(x.plant?.why ?? J({ planted: x.plant?.planted ?? null, origin: x.plant?.origin ?? null, opened: x.plant?.opened ?? null }))})`],
  [(x) => typeof x.stopped === 'string', (x) => `the drive stopped: ${x.stopped}`],
  [(x) => x.sheetDrawn !== true, 'the Orchestrator join sheet never drew, so nothing before Join could be read'],
  [(x) => x.joined !== true || x.setupRead !== true, 'the join never joined, or its setup was never read']
];
/** PHASE 383: the logging git was live: it logged the app's git at all in this copy's run, so a zero in the copy says something. */
const COPY_GIT_RULE = [(x) => x.git?.read !== true || !(x.git.total > 0), "the logging git logged no call of the app's, so its count of calls in the copy says nothing"];
/** PHASE 383: the native menu and the folder panel were the recorders' before the press, so nothing real opened and every answer was the run's. */
const COPY_HOOKS_RULE = [(x) => x.hooks?.menuOurs !== true || x.hooks.panelOurs !== true, "the copy's native menu or folder panel was not the recorder's, so a press could have opened a real one and what it answered is not the run's"];
/** PHASE 383.1 (CP, CH): the copy asks over the join were read: the invoke recorder's counts and the menu and panel recorders, before and after. */
const COPY_ASKS_RULE = [(x) => x.asks?.read !== true, "the copy's invoke recorder or its menu and panel recorders were not read before and after the join, so whether a copy was asked for is not known"];
/**
 * PHASE 379.6 (RJ, RU): `~/p1` read twice after Leave, at least SNAP_APART_MS apart, and the two reads equal: else
 * something of the first join still writes into its copy, and `~/p1` read after Start says nothing.
 */
const rejoinSnapRules = (at) => [
  [(x) => !snapRead(at(x)?.leave) || !snapRead(at(x)?.again), '~/p1 was not read twice after Leave'],
  [(x) => !Number.isFinite(at(x).apartMs) || at(x).apartMs < SNAP_APART_MS, (x) => `the two reads of ~/p1 after Leave were ${String(at(x).apartMs)} ms apart, not ${String(SNAP_APART_MS)}`],
  [(x) => at(x).leave.digest !== at(x).again.digest, (x) => `something of the first join still writes into its copy after Leave (~/p1 moved between two reads ${String(at(x).apartMs)} ms apart: ${J(at(x).moved ?? null).slice(0, 200)}), so ~/p1 read after Start says nothing`]
];
/** PHASE 379.2 (OP, OQ): a press of Settings' Open whose silence or answer can be read: Start made the session, the listener is alive, the window was moved, the press reached main once, and main's recorder was on its path. */
const OPEN_PRESS_RULES = [
  [(x) => x.setupReady !== true, "the setup never reached every row Start needs, so Start, which Open follows, could not be pressed (IN and IP read the join)"],
  [(x) => x.started?.count !== 1 || typeof x.started?.id !== 'string', 'Start did not make ONE session in the clone, so there is no orchestrator for Open to bring back'],
  [(x) => x.listener?.installed !== true || !(x.listener.startEvents?.length > 0), "this file's listener in the main window heard no sharing:started, not even Start's own, so what it heard after Open says nothing"],
  [(x) => x.settings?.attached !== true, "the copy's Settings window was not attached, so Open could not be pressed there"]
];
const pressRules = (at) => [
  [(x) => at(x) === null || at(x) === undefined || at(x).moved?.project !== x.elsewhere, 'the main window was not moved to elsewhere before Open, so where it is after says nothing'],
  [(x) => at(x).label === OPEN_WORD && at(x).asked !== 1, (x) => `Open reached main as ${String(at(x).asked)} sharing:openJoin, not as one press of Settings' own button`],
  [(x) => !raiseLive(at(x).raise), "main's window recorder did not record this file's own control call, so its count of main's calls says nothing"],
  [(x) => at(x).made?.launchesRead !== true, "the stand-ins' launch log was not read before Open, so its 0 launches say nothing"]
];
/**
 * When an arm's reading cannot be graded: what is missing, or null. Each zero
 * a clause rests on has its LIVENESS reading here (probe:p378's review), so a
 * recorder that recorded nothing is UNREADABLE and never a pass. THE PROBE
 * REVIEW (2026-12-03) added a liveness reading to every zero it found without
 * one, and took out the UNREADABLEs that a live run could only reach by the
 * app failing (WB's list, TT's section, RL's notice, OJ's last moment), so
 * those read FAIL as they are.
 */
export const UNREADABLE_WHEN = {
  PA: (r) =>
    whyOf(r, [
      [(x) => !worldWhole(x.ids), 'a session of the world is missing'],
      [(x) => x.orchestratorBridge !== false, 'this launch drew the Orchestrator bridge (or was never asked), so it is not the parent'],
      [(x) => x.screen?.capture === null || x.screen?.capture === undefined, "this file's own capture-pane of the shell was not read"],
      [(x) => x.sessionsShare === null || x.sessionsShare === undefined, 'the Sessions share was never made'],
      // THE PROBE REVIEW: a recorder whose log could not be read is not a recorder that read nothing.
      [(x) => x.sessionsShare.recorderBytes === null, "the key recorder's log was not read, so its count of bytes says nothing"],
      [(x) => x.manifest?.read !== true, (x) => `the manifest was not read after the quit (${String(x.manifest?.why ?? 'no reading')})`]
    ]),
  H0: (r) =>
    whyOf(r, [
      [(x) => x.parent === null || x.parent === undefined || x.parent.reads === undefined, "PA's answers were never recorded, so there is nothing to compare with"],
      [(x) => x.parent.orchestratorBridge !== false, 'the launch recorded as the parent drew the Orchestrator bridge (or was never asked), so equal would say nothing'],
      [(x) => !holdsExactly(x.parent.reads, READ_KEYS) || !holdsExactly(x.parent.unknown, UNKNOWN_ENTRIES.map(([k]) => k)), "the parent's answers were not all recorded"],
      [(x) => !holdsExactly(x.parent.sessionsShare?.reads ?? null, SJ_READ_KEYS), "the parent's Sessions joiner's reads were not all recorded"],
      // THE PROBE REVIEW: a parent whose reads were refusals graded equal says nothing; equal is asked of answers.
      [(x) => !allAnswered(x.parent.reads) || !allAnswered(x.parent.sessionsShare.reads), "the parent's own reads were not all answered 200, so HEAD equal to them says nothing"],
      [(x) => x.atLaunch === null || x.atLaunch === undefined, 'the status was never read at launch'],
      [(x) => x.manifest?.read !== true, (x) => `HEAD's manifest was not read (${String(x.manifest?.why ?? 'no reading')})`]
    ]),
  OS: (r) =>
    whyOf(r, [
      [(x) => x.link === null || x.link === undefined, 'no link was read from the sheet'],
      [(x) => x.door?.after === null || x.door?.after === undefined, 'the door was not read after the press'],
      [(x) => x.repo?.before === null || x.repo?.before === undefined, "the project's repository was not read before the press"],
      // THE PROBE REVIEW: this file's own git failing on the project is no change to the project.
      [(x) => typeof x.repo.before.error === 'string' || typeof x.repo?.after?.error === 'string', "this file's own git could not read the project's repository"],
      [(x) => !Array.isArray(x.inviteRoutes), "his store was not read, so the invite's routes are not known"]
    ]),
  OJ: (r) =>
    whyOf(r, [
      [(x) => x.net === null || x.net === undefined, "the joining Mac's preload recorded nothing, so what main sent is not known"],
      [(x) => x.hooksLive !== true, "the joining Mac's preload did not record its own control lookup, connection and request, so its zeros say nothing"],
      [(x) => !Number.isInteger(x.relayConns), "the relay's count was not read"],
      [(x) => x.presses === null || x.presses === undefined, "the joining Mac's invoke recorder was not read, so its presses are not known"],
      [(x) => x.ipcLive === false, "the joining Mac's invoke recorder counted not even this file's own asks, so its count of presses says nothing"],
      // THE PROBE REVIEW: a setup that was read but never reached done is the app's failure, graded; only a
      // setup that could not be read at all is unreadable.
      [(x) => !Array.isArray(x.moments) || x.moments.length === 0, 'the setup was never read']
    ]),
  KS: (r) =>
    whyOf(r, [
      [(x) => x.notice === null || x.notice === undefined, 'his joined notice was never read'],
      [(x) => x.keysRow === null || x.keysRow === undefined, "the joiner's setup was not read after Send keys"]
    ]),
  ST: (r) =>
    whyOf(r, [
      [(x) => x.standin === null || x.standin === undefined, 'no stand-in said hello for the session Start made'],
      [(x) => x.standin.envRead !== true, "`ps -E` of the stand-in's own pid was not read"],
      // THE PROBE REVIEW: the argv and the names are the launch line THAT stand-in's own wrapper wrote.
      [(x) => !Number.isInteger(x.standin.runnerPid) || x.standin.launchPid !== x.standin.runnerPid, "the launch line read is not the one the stand-in's own wrapper wrote, so its argv and names are another launch's"],
      [(x) => x.presses === null || x.presses === undefined, "the joining Mac's invoke recorder was not read"]
    ]),
  SEC: (r) =>
    whyOf(r, [
      [(x) => x.files?.roots !== SEARCH_ROOTS || x.files?.controls !== SEARCH_ROOTS, (x) => `the file search found its planted control in ${String(x.files?.controls ?? 0)} of ${String(SEARCH_ROOTS)} roots, so it did not look everywhere it claims`],
      [(x) => x.files?.skipped !== 0, (x) => `the file search could not read ${String(x.files?.skipped ?? 'some')} file(s), so a canary in them would not be seen`],
      // THE PROBE REVIEW: the logs and the manifests counted as searched only when read.
      [(x) => x.logs?.read !== 2, (x) => `${String(x.logs?.read ?? 0)} of the two app.log files were read, so a canary in the other would not be seen`],
      [(x) => x.manifests?.read !== 2, (x) => `${String(x.manifests?.read ?? 0)} of the two manifests were read, so a canary in the other would not be seen`],
      [(x) => !(x.ps?.processes > 0) || !(x.ps?.controls > 0), "`ps -E` showed no process of the run carrying the run's own control variable, so a canary in an environment would not be seen"],
      [(x) => x.ipc?.owner?.whole !== true || x.ipc?.joiner?.whole !== true, 'an invoke answer went unrecorded (over the cap or never installed)'],
      [(x) => !(x.ipc.owner.answers > 0) || !(x.ipc.joiner.answers > 0), 'an invoke recorder recorded no answer at all, so its 0 hits say nothing'],
      [(x) => x.tmux?.read !== true, "the joiner's tmux environment and message log were not read"],
      [(x) => x.tmux.globalRead !== true || x.tmux.sessionRead !== true, "the joiner's tmux environments were not read with their own controls (the run's launch variable in the global one, the session's own id in its own), so a canary in them would not be seen"],
      [(x) => x.tmux.atCreate?.read !== true || x.tmux.atCreate?.control !== true, "the joiner's tmux message log was not read while it still held the keyed create's own line, so a canary on that line would not be seen"],
      [(x) => x.dump?.read !== true || x.dump?.control !== true, "the joiner's crash dump was not read, or did not hold the run's own launch variable, so a canary in it would not be seen"],
      [(x) => x.sealed?.owner?.opened !== true || x.sealed?.joiner?.opened !== true, 'a sealed store was not opened in its own main'],
      [(x) => x.sealed.owner.keysRead !== true, "the joining Mac's own device keys were not read, so his release could not be opened here"]
    ]),
  TT: (r) =>
    whyOf(r, [
      [(x) => x.owner === null || x.owner === undefined || x.joiner === null || x.joiner === undefined, 'a dock was never read'],
      // THE PROBE REVIEW: a dock that is not mounted (or is folded away) holds no team to read; a mounted dock
      // with no team section is the app's failure, graded.
      [(x) => x.owner.dock === false || x.joiner.dock === false, 'a dock was not mounted, so its team could not be read']
    ]),
  TK: (r) =>
    whyOf(r, [
      [(x) => x.joiner === null || x.joiner === undefined || x.owner === null || x.owner === undefined, 'a command was never run'],
      [(x) => x.owner?.out === notAnsweringOf(FROM) || x.joiner?.out === notAnsweringOf(FROM) || /Tortie is not running/.test(String(x.joiner?.out ?? '')), 'a command was answered as not answered, so the take was never decided'],
      [(x) => !membersRead(x.hub), "the hub's claims or the two folders' member ids were not read, so who holds 555 at the hub is not known"]
    ]),
  RC: (r) =>
    whyOf(r, [
      [(x) => !Number.isInteger(x.rounds) || x.rounds === 0, 'no round ran'],
      [(x) => !membersRead(x.hub), "the hub's claims or the two folders' member ids were not read, so the commands' answers cannot be held to the hub"]
    ]),
  CU: (r) =>
    whyOf(r, [
      [(x) => x.cut !== true, 'the joiner’s line was never cut (it was refused nothing while cut), so a catch-up says nothing'],
      // THE PROBE REVIEW: a joiner that already held the 50 commits when the line came back caught nothing up.
      [(x) => x.behindAtRestore !== true, 'the joiner was not read behind his hub when the line came back (it already held the commits, or was not read), so a catch-up says nothing'],
      [(x) => !Number.isInteger(x.files), 'the trees were never compared']
    ]),
  RL: (r) =>
    whyOf(r, [
      // THE PROBE REVIEW: a notice that never came is the app's failure, graded; only the rule unread is unreadable.
      [(x) => x.beforeAccept === null || x.beforeAccept === undefined, "the joiner's rules file was never read before Accept"]
    ]),
  WB: (r) =>
    whyOf(r, [
      // THE PROBE REVIEW: his list never showing the orchestrator is the way back failing, graded (it read
      // UNREADABLE before, which no live run could tell from a probe that could not look).
      [(x) => x.listed !== true, () => null],
      [(x) => !screensCaptured(x.screens), "a screen's second-Mac rows were not this file's own capture-pane of the orchestrator on the joining Mac's socket"],
      [(x) => screensEqual(x.screens) && x.focused !== true, 'the keys could not be sent to his way-back pane (its terminal never took the focus)'],
      [(x) => x.focused === true && x.atRead?.live !== true, 'his invoke recorder counted nothing, so its 0 asks say nothing'],
      [(x) => x.focused === true && x.atRead?.logRead !== true, "the stand-in's own log was not read, so its 0 reads at Read say nothing"],
      [(x) => x.typed !== undefined && x.typed?.ready?.joinerIdle !== true, (x) => `the second Mac still read its orchestrator as ${String(x.typed?.ready?.statusBeforeTurn ?? 'not idle')} when his keys were typed (its own question unanswered), and Phase 378's pane holds a digit there as a press, so whether his keys land says nothing about the way back`]
    ]),
  IL: (r) => (r.live?.found !== undefined && Object.values(r.live.found).some((x) => x !== true) ? `a session IL needs was not found (${J(r.live.found)})` : ['none', 'wayback', 'one'].some((w) => r.windows?.[w] === undefined) ? 'a state was never counted' : null),
  WL: (r) =>
    whyOf(r, [
      [(x) => x.parent?.read !== true || x.head?.read !== true, '`lsof` of a joiner was not read'],
      [(x) => !Array.isArray(x.parent.instruments) || x.parent.instruments.length !== 2 || !Array.isArray(x.head.instruments) || x.head.instruments.length !== 2, "this file's own two instrument ports were not read, so its own listeners cannot be told from the app's"],
      // THE PROBE REVIEW: a parent joiner seen listening on nothing compared equal to a HEAD seen listening on nothing.
      [(x) => (ownListeners(x.parent) ?? []).length === 0, "the parent's joiner was seen listening on nothing of its own, not even the hook route, so equal to it says nothing"]
    ]),
  DL: (r) => (!Array.isArray(r.samples) ? 'no key was timed' : null),
  WR: (r) => (r.before === undefined || r.after === undefined ? 'a half was never counted' : null),
  RM: (r) =>
    whyOf(r, [
      [(x) => x.strip === undefined, "the joiner's strip was never read"],
      [(x) => x.command === null || x.command === undefined, "the joiner's command was never run after the Remove"],
      // THE PROBE REVIEW: his section read as gone in a dock that was not mounted says nothing.
      [(x) => x.dock === false, 'his dock was not mounted and open, so the section read as gone says nothing']
    ]),
  // PHASE 379.1: a Skip state the arm could not set up reads UNREADABLE, never a pass.
  SP: (r) =>
    whyOf(r, [
      ...START_COPY_RULES,
      [(x) => x.skipAtLaunch !== false, "Skip was not off at the start parent's launch (its settings:get held the flag, or was not read), so its refusal was not asked"],
      [(x) => x.review?.read !== true, "the start parent's review never answered, so its own start could not be asked over what it read"],
      [(x) => x.after?.launchesRead !== true, "the stand-ins' launch log was not read before the start parent's own start, so its 0 launches say nothing"],
      [(x) => x.sealed?.planted !== true, "the store's own write did not seal Skip at the start parent, so its follow was not asked"],
      ...START_STANDIN_RULES
    ]),
  SO: (r) =>
    whyOf(r, [
      ...START_COPY_RULES,
      [(x) => x.skipAtLaunch !== false, 'Skip was not off at launch (settings:get held the flag, or was not read)'],
      [(x) => x.sealed?.planted !== true || x.off?.planted !== true, "the store's own write did not seal Skip and take it off again, so the line's follow was not asked"],
      ...START_STANDIN_RULES,
      ...START_PRESS_RULES,
      [(x) => !Array.isArray(x.starts), "the copy's invoke recorder kept no start request, so what the press carried is not known"]
    ]),
  SH: (r) =>
    whyOf(r, [
      ...START_COPY_RULES,
      [(x) => x.planted !== true, 'the settings file written by hand was not in the profile before the launch'],
      [(x) => x.settings?.read !== true, "settings:get or the profile's settings file was not read"],
      ...START_STANDIN_RULES,
      ...START_PRESS_RULES
    ]),
  SE: (r) =>
    whyOf(r, [
      [(x) => x.asked !== undefined && Object.values(x.asked).some((v) => v !== true), (x) => `SE compares SO's and SP's sealed faces and ST's and SP's argv, and P379_ARMS left out ${Object.keys(x.asked).filter((k) => x.asked[k] !== true).join(', ')}`],
      [(x) => !faceRead(x.head), "SO's sealed face was never read (or Skip was never sealed there)"],
      [(x) => !faceRead(x.parent), "SP's sealed face was never read (or Skip was never sealed there)"],
      [(x) => !Array.isArray(x.headArgv), "ST's stand-in argv was never read (or its plant did not seal Skip)"],
      [(x) => !Array.isArray(x.parentArgv), "SP's stand-in argv was never read"]
    ]),
  // PHASE 379.2: a state the arm could not set up reads UNREADABLE, never a pass; a state the app reached wrong is graded.
  IN: (r) =>
    whyOf(r, [
      [(x) => x.free === null || x.free === undefined || x.free.read !== true, "the joiner's own OJ did not read its Into row before Join (P379_ARMS left out OJ, or its sheet never drew)"],
      [(x) => x.free.arrival === null || x.free.arrival === undefined, "main's arrival was not read on the joiner before Join"],
      [(x) => x.adopt === null || x.adopt === undefined, 'adopthead was never launched'],
      ...ADOPT_COPY_RULES.map(([test, why]) => [(x) => test(x.adopt), (x) => `adopthead: ${typeof why === 'function' ? why(x.adopt) : why}`]),
      [(x) => x.adopt.arrival === null || x.adopt.arrival === undefined, "main's arrival was not read on adopthead before Join"],
      [(x) => x.adopt.presses === null || x.adopt.presses === undefined || x.adopt.ipcLive !== true, "adopthead's invoke recorder was not read, or counted not even this file's own asks, so its presses are not known"],
      [(x) => typeof x.adopt.plant.headAfter !== 'string' || !Array.isArray(x.adopt.plant.statusAfter), "this file's own git did not read the plant again after the setup"]
    ]),
  IP: (r) =>
    whyOf(r, [
      ...ADOPT_COPY_RULES,
      [(x) => x.arrival === null || x.arrival === undefined, "main's arrival was not read on the parent before Join"]
    ]),
  OP: (r) =>
    whyOf(r, [
      ...ADOPT_COPY_RULES,
      ...OPEN_PRESS_RULES,
      ...pressRules((x) => x.one),
      [(x) => x.two === null || x.two === undefined || x.two.removed !== true || x.two.moved?.project !== x.elsewhere, 'OP (2) was not set up: the orchestrator was not ended and removed, or the window not moved to elsewhere'],
      [(x) => x.three === null || x.three === undefined || x.three.ready !== true || x.three.moved?.project !== x.elsewhere, (x) => `OP (3) was not set up (${String(x.three?.why ?? 'the window not moved to elsewhere')})`],
      [(x) => x.two.made?.launchesRead !== true || x.three.made?.launchesRead !== true, "the stand-ins' launch log was not read before OP (2) or (3), so its 0 launches say nothing"]
    ]),
  OQ: (r) => whyOf(r, [...ADOPT_COPY_RULES, ...OPEN_PRESS_RULES, ...pressRules((x) => x)]),
  // PHASE 379.6: moved with RJ's graders. A state the arm could not set up (the first join's marker in ~/p1, Leave,
  // ~/p1 still after Leave, the second link and join) reads UNREADABLE; a state the app reached wrong is graded.
  RJ: (r) =>
    whyOf(r, [
      ...ADOPT_COPY_RULES,
      [(x) => typeof x.firstMarkerSha !== 'string', "the first join's .tortie-shared marker was never read in ~/p1, so the second join was not made over another share's copy"],
      [(x) => x.left?.pressed !== true, "Leave could not be pressed on the first join's row in Settings, so there was no second join to measure"],
      ...rejoinSnapRules((x) => x.snap),
      [(x) => x.relink !== true, (x) => `his Mac made no second Orchestrator link (${String(x.relinkWhy ?? 'no reading')})`],
      [(x) => x.rejoin === null || x.rejoin === undefined || x.rejoin.sheetDrawn !== true, "the second join's sheet never drew"],
      [(x) => x.rejoin.joined !== true || x.rejoin.setupRead !== true, 'the second join never joined, or its setup was never read'],
      [(x) => x.rejoin.presses === null || x.rejoin.presses === undefined, "the copy's invoke recorder was not read around the second join, so its presses are not known"],
      [(x) => x.marker === null || x.marker === undefined || typeof x.marker.first !== 'string' || typeof x.marker.second !== 'string', "the two joins' ids were not read, so a marker cannot be held to either"],
      [(x) => x.marker.first !== x.firstMarkerSha, "the marker read in ~/p1 is not the first join's share's, so the second join was not made over the first join's copy"],
      [(x) => x.started?.pressed === true && x.started.launchesRead !== true, "the stand-ins' launch log was not read before Start, so its count of launches says nothing"],
      [(x) => x.started?.pressed === true && !Array.isArray(x.started.refusals), "the setup sheet's refusals were not watched, so what Start drew is not known"],
      [(x) => x.rejoin.setupReady === true && !(x.snap.after?.read === true), "~/p1 was not read again after Start, so whether it moved is not known"]
    ]),
  RU: (r) =>
    whyOf(r, [
      [(x) => x.asked !== undefined && x.asked !== true, 'P379_REJOIN_PARENT_CHECKOUT was not set, so the rejoin parent was not launched'],
      [(x) => x.link !== true, (x) => `his Mac made no Orchestrator link for rejoinparent (${String(x.linkWhy ?? 'no reading')}), so it could not join`],
      [(x) => x.plant?.planted !== true || x.plant.origin !== true, (x) => `this file's own clone of the project was not planted at ~/p1 before the link (${String(x.plant?.why ?? 'its origin')})`],
      [(x) => x.parent === null || x.parent === undefined, 'the rejoin parent was never launched'],
      [(x) => typeof x.parent.stopped === 'string', (x) => `the rejoin parent's drive stopped: ${x.parent.stopped}`],
      [(x) => x.parent.sheetDrawn !== true || x.parent.joined !== true || x.parent.setupReady !== true, "the first join at the rejoin parent never reached every row Start needs, so there was no copy to join again over"],
      [(x) => typeof x.parent.firstMarkerSha !== 'string', "the first join's coordinator at the rejoin parent never marked ~/p1, so the second join was not made over another share's copy"],
      [(x) => x.parent.left?.pressed !== true || x.parent.left.gone !== true, 'Leave could not be pressed at the rejoin parent, or did not take the first join away'],
      ...rejoinSnapRules((x) => x.parent.snap),
      [(x) => x.parent.relink !== true, (x) => `his Mac made no second link for rejoinparent (${String(x.parent.relinkWhy ?? 'no reading')})`],
      [(x) => x.parent.rejoin === null || x.parent.rejoin === undefined || x.parent.rejoin.sheetDrawn !== true || x.parent.rejoin.joined !== true || x.parent.rejoin.setupRead !== true, 'the second join at the rejoin parent never drew its sheet, joined or had its setup read'],
      [(x) => x.parent.marker === null || x.parent.marker === undefined || typeof x.parent.marker.first !== 'string' || typeof x.parent.marker.second !== 'string', "the two joins' ids were not read, so a marker cannot be held to either"],
      [(x) => x.parent.marker.first !== x.parent.firstMarkerSha, "the marker read in ~/p1 is not the first join's share's"],
      [(x) => x.parent.refused?.pressed === true && (!Array.isArray(x.parent.refused.refusals) || x.parent.refused.made?.launchesRead !== true), "the rejoin parent's refusals were not watched, or the stand-ins' launch log was not read before its Start"],
      [(x) => x.parent.quit?.exited !== true, 'launch 1 did not end by the native Quit row, so launch 2 is no update of it'],
      [(x) => x.head === null || x.head === undefined || x.head.launched !== true, 'HEAD was never launched over the rejoin parent’s profile'],
      [(x) => typeof x.head.stopped === 'string', (x) => `HEAD's drive stopped: ${x.head.stopped}`],
      [(x) => x.head.started?.pressed === true && (x.head.started.launchesRead !== true || !Array.isArray(x.head.started.refusals)), "the stand-ins' launch log was not read before HEAD's Start, or its refusals were not watched"],
      [(x) => x.head.code?.state === 'done' && !snapRead(x.head.snapAfter), '~/p1 was not read again after HEAD’s Start']
    ]),
  // PHASE 383: a state the arm could not set up (the parent asked for and launched, the link, the plant, the
  // recorders on the press's path, the logging git live, the copy read before) reads UNREADABLE; a state the app
  // reached wrong is graded.
  // PHASE 383.1: CP re-aimed (its parent, ~/notes, Start) and CH added; each counts the copy asks a press would make.
  CP: (r) =>
    whyOf(r, [
      [(x) => x.asked !== true, `${COPY_PARENT_VAR} was not set, so the copy parent was not launched`],
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      COPY_GIT_RULE,
      [(x) => !snapRead(x.before), '~/notes was not read before the link'],
      COPY_ASKS_RULE,
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals)), "the stand-ins' launch log was not read before Start, or its refusals were not watched"],
      [(x) => x.started?.pressed === true && !snapRead(x.after), '~/notes was not read again after Start']
    ]),
  CH: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      COPY_GIT_RULE,
      [(x) => !snapRead(x.before) || x.gitDirBefore?.read !== true, '~/notes (or its .git, whole) was not read before the link'],
      COPY_ASKS_RULE,
      [(x) => x.notesGone !== true && (!snapRead(x.after) || x.gitDirAfter?.read !== true), '~/notes (or its .git, whole) was not read again after Start'],
      [(x) => x.setupReady === true && (x.fresh === null || x.fresh === undefined || !Array.isArray(x.fresh.copies)), "the home's copies of the project were not read once the Code row was done"],
      [(x) => typeof x.markerWant !== 'string', "the join's id was not read, so a marker cannot be held to it"],
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals)), "the stand-ins' launch log was not read before Start, or its refusals were not watched"]
    ]),
  CO: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_GIT_RULE,
      [(x) => !snapRead(x.before), '~/code/p1 was not read before the link'],
      [(x) => x.sheetDrawn === true && x.menu?.pressed !== true, 'the Into press could not be made, so what it reads is not known'],
      [(x) => x.setupReady === true && x.codeMenu?.pressed !== true, "the Code row's press could not be made, so the copy it offers is not known"],
      [(x) => x.codeMenu?.pressed === true && (x.p1After === null || x.p1After === undefined), '~/p1 was not read after the choice'],
      [(x) => x.setupReady === true && x.held?.read !== true, '~/code/p1 was not read just before Start, so whether it was held is not known'],
      [(x) => typeof x.markerWant !== 'string', "the join's id was not read, so a marker cannot be held to it"],
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals)), "the stand-ins' launch log was not read before Start, or its refusals were not watched"],
      [(x) => x.started?.pressed === true && !snapRead(x.after), '~/code/p1 was not read again after Start']
    ]),
  CD: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      COPY_GIT_RULE,
      [(x) => x.plant?.branch !== 'feature' || x.plant?.changes !== 2, (x) => `~/work/p1 was not planted on feature with two changes (${J({ branch: x.plant?.branch ?? null, changes: x.plant?.changes ?? null })})`],
      [(x) => !snapRead(x.before), '~/work/p1 was not read before the link'],
      [(x) => x.menu === null || x.menu === undefined || !Number.isInteger(x.menu.asked), "the Into press's menu and its asks were not read"],
      [(x) => x.menu.pressed === true && (x.pressed === null || x.pressed === undefined), 'the Into row was not read after the choice'],
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals) || !snapRead(x.after)), "Start's launch log or refusals, or ~/work/p1 after it, were not read"]
    ]),
  CK: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      [(x) => typeof x.intoBefore !== 'string' || x.intoBefore === '', 'the Into row was not read before the first pick'],
      [(x) => ['cancel', 'other', 'held', 'linked', 'alias', 'mine'].some((s) => x.steps?.[s] === undefined || x.steps[s].pressed !== true), (x) => `a pick could not be pressed through the native menu (${J(Object.fromEntries(Object.entries(x.steps ?? {}).map(([k, v]) => [k, v?.pressed ?? null])))})`],
      [(x) => ['other', 'held', 'linked', 'alias'].some((s) => !snapRead(x.refused?.[s]?.before)), 'a refused folder was not read before its pick'],
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals)), "the stand-ins' launch log was not read before Start, or its refusals were not watched"]
    ]),
  CW: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      COPY_GIT_RULE,
      [(x) => x.plant?.worktree !== true, "~/wt/p1 was not planted as a worktree of ~/code/p1 (a .git file)"],
      [(x) => !snapRead(x.before), '~/wt/p1 was not read before the link'],
      [(x) => x.menu === null || x.menu === undefined || !Number.isInteger(x.menu.asked), "the Into press's menu and its asks were not read"],
      [(x) => x.menu.pressed === true && (x.pressed === null || x.pressed === undefined), 'the Into row was not read after the choice'],
      [(x) => x.started?.pressed === true && (x.started.launchesRead !== true || !Array.isArray(x.started.refusals) || !snapRead(x.after)), "Start's launch log or refusals, or ~/wt/p1 after it, were not read"]
    ]),
  CF: (r) =>
    whyOf(r, [
      ...COPY_JOIN_RULES,
      COPY_HOOKS_RULE,
      [(x) => !snapRead(x.before), '~/p1 was not read before the link'],
      [(x) => x.menu === null || x.menu === undefined || x.menu.pressed !== true, 'the Into press could not open the native menu'],
      [(x) => x.setupReady === true && (!snapRead(x.after) || x.second === undefined), '~/p1 or the home was not read again after the Code row was done']
    ]),
  CR: (r) =>
    whyOf(r, [
      [(x) => x.link !== true, (x) => `his Mac made no Orchestrator link for the choice kept across a quit (${String(x.linkWhy ?? 'no reading')})`],
      [(x) => x.plant?.planted !== true, (x) => `~/p1 and ~/keep/p1 were not planted (${String(x.plant?.why ?? 'no reading')})`],
      [(x) => typeof x.stopped === 'string', (x) => `the first launch's drive stopped: ${x.stopped}`],
      COPY_HOOKS_RULE,
      [(x) => x.first?.sheetDrawn !== true || x.first.joined !== true || x.first.setupReady !== true, 'the join never reached every row Start needs at the first launch'],
      [(x) => x.first.press?.pressed !== true, "the Code row's press could not open the native menu"],
      [(x) => x.first.quit?.exited !== true, 'the first launch did not end by the native Quit row, so the second launch reads no relaunch of it'],
      [(x) => x.head === null || x.head === undefined || x.head.launched !== true, 'HEAD was never launched again over the same profile'],
      [(x) => typeof x.head.stopped === 'string', (x) => `the relaunch's drive stopped: ${x.head.stopped}`],
      [(x) => !snapRead(x.p1Before), '~/p1 was not read before the link'],
      [(x) => typeof x.markerWant !== 'string', "the join's id was not read, so a marker cannot be held to it"],
      [(x) => x.head.started?.pressed === true && (x.head.started.launchesRead !== true || !Array.isArray(x.head.started.refusals) || !snapRead(x.p1After)), "Start's launch log or refusals, or ~/p1 after it, were not read"]
    ]),
  CX: (r) =>
    whyOf(r, [
      [(x) => !(x.control?.written > 0), "the hostile copy's programs wrote nothing when this file's own plain git status ran them in a control copy, so their silence says nothing"],
      [(x) => x.hostile?.link !== true || x.swap?.link !== true, 'his Mac made no Orchestrator link for one of the two joins'],
      [(x) => typeof x.hostile?.stopped === 'string' || typeof x.swap?.stopped === 'string', (x) => `a join's drive stopped: ${String(x.hostile?.stopped ?? x.swap?.stopped)}`],
      [(x) => x.hooks?.menuOurs !== true || x.hooks.panelOurs !== true, "the copy's native menu or folder panel was not the recorder's, so a press could have opened a real one and what it answered is not the run's"],
      [(x) => x.hostile.pick?.pressed !== true || x.hostile.sheetDrawn !== true || x.hostile.joined !== true || x.hostile.setupRead !== true, 'the hostile copy could not be picked and joined'],
      [(x) => !Array.isArray(x.hostile.all) || x.hostile.canariesRead !== true, "the canaries' folder was not read"],
      [(x) => x.hostile.started?.pressed === true && (x.hostile.started.launchesRead !== true || !Array.isArray(x.hostile.started.refusals)), "the stand-ins' launch log was not read before the hostile copy's Start, or its refusals were not watched"],
      [(x) => x.swap.pick?.pressed !== true || x.swap.sheetDrawn !== true || x.swap.joined !== true || x.swap.setupReady !== true, 'the copy to be swapped could not be picked and joined to every row Start needs'],
      [(x) => !codeDone(x.swap.code, shownCopy('swap')), 'the Code row was not done with ~/swap/p1 before the swap, so Start was not asked about the folder that was chosen'],
      [(x) => x.swap.swapped !== true, '~/swap/p1 could not be swapped for a link before Start'],
      [(x) => !snapRead(x.swap.original?.before) || !snapRead(x.swap.target?.before), 'the copy swapped out or the link’s target was not read before the swap'],
      [(x) => x.swap.started?.pressed === true && (!Array.isArray(x.swap.started.refusals) || x.swap.started.made?.launchesRead !== true), "the swapped copy's Start: its refusals were not watched, or the stand-ins' launch log was not read before it"]
    ]),
  PH: (r) => (r.h0 === null || r.h0 === undefined ? "H0's reads were never recorded" : !Array.isArray(r.points) || r.points.length < 4 ? 'fewer than four points were read' : null),
  RUN: (r) => (r.manifest?.read !== true ? `the manifest could not be read after the app was gone (${String(r.manifest?.why ?? 'no reading')})` : typeof r.history?.before !== 'string' || typeof r.history?.after !== 'string' || r.history.before.split('|').includes('none') || r.history.after.split('|').includes('none') ? `his shell history could not be read (${J(r.history ?? null)})` : historyHeld(r.history) === 'unread' ? 'his shell history moved and was not read again after the quiet wait' : !Array.isArray(r.census) ? 'the launches that name a socket never ran, so the census was not read' : r.socketsRead !== true ? 'tmux was not reached to ask whether the scratch servers are gone' : r.protocolRead !== true ? "a main's recorder was never read, so its count of protocol calls says nothing" : null)
};

/** One arm's verdict, UNREADABLE asked first: `{ state: 'pass' | 'fail' | 'unreadable', failed, why }`. */
export function verdictOf(id, reading) {
  if (reading === null || reading === undefined || typeof reading !== 'object') return { state: 'unreadable', failed: [], why: 'there is no reading' };
  let why = null;
  try {
    why = UNREADABLE_WHEN[id]?.(reading) ?? null;
  } catch (err) {
    why = `the reading could not be asked whether it is whole (${String(err?.message ?? err)})`;
  }
  if (why !== null) return { state: 'unreadable', failed: [], why };
  const g = grade(id, reading);
  return { state: g.ok ? 'pass' : 'fail', failed: g.failed, why: null };
}
/** One arm's verdict: `{ ok, failed }`. A clause that throws is a failed clause. */
export function grade(id, reading) {
  const failed = [];
  for (const [name, predicate] of GRADERS[id].clauses) {
    let ok = false;
    try {
      ok = predicate(reading) === true;
    } catch {
      ok = false;
    }
    if (!ok) failed.push(name);
  }
  return { ok: failed.length === 0, failed };
}

// ---------------------------------------------------------------------------
// --grader-self-test and --list-graders: start nothing
// ---------------------------------------------------------------------------

export const GRADER_FIXTURES = join(ROOT, 'build', 'p379', 'fixtures', 'graders.json');
/** The probe review's recorded readings: the integrator's run of this file, scrubbed (build/p379/fixtures/recorded.json). */
export const RECORDED_FIXTURES = join(ROOT, 'build', 'p379', 'fixtures', 'recorded.json');
/** PHASE 379.1, 379.2, 379.6, 383 and 383.1: the arms they added, which postdate that run, so no run has recorded them yet. */
export const NOT_RECORDED = Object.freeze(['SP', 'SO', 'SH', 'SE', 'IN', 'IP', 'OP', 'OQ', 'RJ', 'RU', 'CP', 'CO', 'CD', 'CK', 'CW', 'CF', 'CR', 'CX', 'CH']);
/**
 * PHASE 383.1 (build/p3831/SPEC.md §8): the arms it moved on purpose. No run of Phase 383 is recorded in the tree, so
 * what is shown moved is Phase 383's own honest reading of each, kept in the fixtures as `moved3831`: none may pass.
 */
export const MOVED_BY_P3831 = Object.freeze(['CP', 'CO', 'CD', 'CW']);
export const PARENT_SHARE = join(ROOT, 'build', 'p379', 'fixtures', 'parent-share.json');
export const PARENT_SHARE_SHA = '55bbe2a9a81852b36e219217fbda48af9ecbb8092dfef23b6c10d1124512b35c';
export const PARENT_PHONE = join(ROOT, 'build', 'p378', 'fixtures', 'parent-phone.json');
export const PARENT_PHONE_SHA = '8fbea9fd9b84ed5c84f3a23b77bdeb54367a5cb26d7cc03e8277f8bc327b5888';

/** A dotted path into a reading: its parent and the last key (a number for an array index). */
function at(obj, path) {
  const keys = String(path).split('.');
  let o = obj;
  for (const k of keys.slice(0, -1)) o = o[/^\d+$/.test(k) ? Number(k) : k];
  const last = keys[keys.length - 1];
  return { o, k: /^\d+$/.test(last) ? Number(last) : last };
}
/** Apply a broken fixture's ops to a copy of the honest reading: `set`, `push`, `delete`, `copy`. */
export function applyOps(reading, ops) {
  for (const op of ops) {
    if (op.set !== undefined) {
      const { o, k } = at(reading, op.set);
      o[k] = structuredClone(op.value);
    } else if (op.push !== undefined) {
      const { o, k } = at(reading, op.push);
      o[k].push(structuredClone(op.value));
    } else if (op.delete !== undefined) {
      const { o, k } = at(reading, op.delete);
      if (Array.isArray(o)) o.splice(k, 1);
      else delete o[k];
    } else if (op.copy !== undefined && op.to !== undefined) {
      const from = at(reading, op.copy);
      const { o, k } = at(reading, op.to);
      o[k] = structuredClone(from.o[from.k]);
    } else throw new Error(`an op this reader does not know: ${J(op)}`);
  }
  return reading;
}
/** `$PA.…` and `$H0.…` placeholders resolved against the honest readings. */
function resolveRefs(reading, honest) {
  const walk = (v) => {
    if (typeof v === 'string' && /^\$(PA|H0)\.[A-Za-z.]+$/.test(v)) {
      const [arm, ...path] = v.slice(1).split('.');
      let x = honest[arm];
      for (const p of path) x = x?.[p];
      return structuredClone(x);
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v !== null && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(reading);
}

async function graderSelfTest() {
  let failures = 0;
  const say = (ok, text) => {
    if (!ok) failures += 1;
    process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${text}\n`);
  };
  let fixtures = null;
  try {
    fixtures = JSON.parse(readFileSync(GRADER_FIXTURES, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  let clauses = 0;
  if (fixtures !== null) {
    const honest = {};
    for (const [id, v] of Object.entries(fixtures.honest ?? {})) honest[id] = v;
    for (const id of ['PA', 'H0', ...Object.keys(honest).filter((x) => x !== 'PA' && x !== 'H0')]) if (honest[id] !== undefined) honest[id] = resolveRefs(honest[id], honest);
    const broken = Array.isArray(fixtures.broken) ? fixtures.broken : [];
    say(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    say(J(Object.keys(honest).sort()) === J(Object.keys(GRADERS).sort()), `one honest reading per grader (${J(Object.keys(honest))})`);
    for (const id of Object.keys(GRADERS)) {
      const v = verdictOf(id, structuredClone(honest[id]));
      say(v.state === 'pass', `${id}'s honest reading passes${v.state === 'pass' ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
    }
    const sole = new Map(Object.keys(GRADERS).map((id) => [id, new Set()]));
    const unreadableSeen = new Set();
    for (const c of broken) {
      if (GRADERS[c.arm] === undefined) {
        say(false, `the broken reading "${String(c.name)}" names ${J(c.arm)}, which is no arm`);
        continue;
      }
      const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
      if (unknown.length > 0) {
        say(false, `${c.arm} "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
        continue;
      }
      let v;
      try {
        v = verdictOf(c.arm, applyOps(structuredClone(honest[c.arm]), resolveRefs(c.ops ?? [], honest)));
      } catch (err) {
        say(false, `${c.arm} "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
        continue;
      }
      const want = J([...(c.mustFail ?? [])].sort());
      const got = J([...v.failed].sort());
      const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
      say(right, `${c.arm} answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
      if (right && c.expect === 'fail' && (c.mustFail ?? []).length === 1) sole.get(c.arm).add(c.mustFail[0]);
      if (right && c.expect === 'unreadable') unreadableSeen.add(c.arm);
    }
    for (const [id, g] of Object.entries(GRADERS)) {
      for (const [name] of g.clauses) {
        clauses += 1;
        say(sole.get(id).has(name), `${id}: "${name}" goes red on a broken reading of its own`);
      }
    }
    for (const id of Object.keys(UNREADABLE_WHEN)) say(unreadableSeen.has(id), `${id}: a reading missing what its clauses need reads UNREADABLE, never a pass or a failure`);
    // PHASE 383.1: Phase 383's own honest readings of the arms this phase moved, each of which must now NOT pass.
    const moved = fixtures.moved3831 ?? null;
    say(moved !== null && typeof moved === 'object' && J(Object.keys(moved).sort()) === J([...MOVED_BY_P3831].sort()), `the fixtures hold Phase 383's honest reading of each arm Phase 383.1 moved (${J(Object.keys(moved ?? {}))})`);
    for (const id of MOVED_BY_P3831) {
      let v;
      try {
        v = verdictOf(id, structuredClone(moved?.[id] ?? null));
      } catch (err) {
        v = { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
      }
      say(moved?.[id] !== undefined && v.state !== 'pass', `${id} (Phase 383's reading): no longer passes, because Phase 383.1 moved this arm on purpose (${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`})`);
      // Graded past its UNREADABLE rules too, so the clauses it would fail are named, not only what it lacks.
      const g = moved?.[id] === undefined ? { ok: true, failed: [] } : grade(id, structuredClone(moved[id]));
      say(!g.ok && g.failed.length > 0, `${id} (Phase 383's reading), graded clause by clause: it fails ${J(g.failed)}`);
    }
  }
  // THE PROBE REVIEW'S RECORDED READINGS (2026-12-03): the integrator's own run of this file on 3e87955d, scrubbed,
  // each arm graded as the review reasoned it must be, two completed from that run's kept world, and broken copies.
  {
    let rec = null;
    try {
      rec = JSON.parse(readFileSync(RECORDED_FIXTURES, 'utf8'));
    } catch (err) {
      say(false, `${RECORDED_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
    }
    if (rec !== null) {
      const recorded = rec.recorded ?? {};
      const completed = rec.completed ?? {};
      const rb = Array.isArray(rec.broken) ? rec.broken : [];
      say(Object.keys(recorded).length + Object.keys(completed).length + rb.length === rec.readings, `the recorded fixtures hold ${String(Object.keys(recorded).length + Object.keys(completed).length + rb.length)} readings, as their own count says (${String(rec.readings)})`);
      // PHASE 379.1: the arms it added are named, each an arm with no recorded reading; every other grader keeps one.
      const recordedArms = Object.keys(GRADERS).filter((id) => !NOT_RECORDED.includes(id));
      say(NOT_RECORDED.every((id) => GRADERS[id] !== undefined && recorded[id] === undefined), `the arms no run has recorded yet are arms, each with no recorded reading (${J(NOT_RECORDED)})`);
      say(J(Object.keys(recorded).sort()) === J([...recordedArms].sort()), 'one recorded reading per grader the run had, from the run');
      const answers = (v, c) => (c.expect === 'fail' ? v.state === 'fail' && J([...v.failed].sort()) === J([...(c.mustFail ?? [])].sort()) : v.state === c.expect);
      const brokenOf = new Set();
      for (const [label, set] of [['recorded', recorded], ['completed', completed]]) {
        for (const [id, c] of Object.entries(set)) {
          const v = GRADERS[id] === undefined ? { state: 'no-arm', failed: [] } : verdictOf(id, structuredClone(c.reading));
          say(answers(v, c), `${label} ${id} answers ${String(c.expect).toUpperCase()} (${String(c.why ?? c.filled ?? '')})${answers(v, c) ? '' : `; it read ${v.state}: ${J(v.failed)} ${v.why ?? ''}`}`);
        }
      }
      for (const c of rb) {
        const base = (c.from === 'completed' ? completed : recorded)[c.arm]?.reading;
        let v;
        try {
          v = base === undefined || GRADERS[c.arm] === undefined ? { state: 'no-reading', failed: [] } : verdictOf(c.arm, applyOps(structuredClone(base), c.ops ?? []));
        } catch (err) {
          v = { state: `could not be applied: ${String(err?.message ?? err)}`, failed: [] };
        }
        say(answers(v, c), `${c.from} ${c.arm} answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${J([...(c.mustFail ?? [])].sort())}` : ''} for: ${c.name}${answers(v, c) ? '' : ` (it read ${v.state}: ${J(v.failed)} ${v.why ?? ''})`}`);
        if (answers(v, c)) brokenOf.add(c.arm);
      }
      for (const id of recordedArms) say(brokenOf.has(id), `${id}: a broken copy of a recorded reading answers right`);
    }
  }
  // The review's own readers: the hub's claims from a `cat-file --batch`, the listeners left once the instruments
  // are out, and a moment of the setup held to the disk and git.
  {
    const one = Buffer.from('{"key":"555","member":"0a0a0a0a0a0a","since":1,"stage":"taken"}\n', 'utf8');
    const two = Buffer.from('{"key":"rc-001","member":"0b0b0b0b0b0b","since":2,"stage":"taken"}\n', 'utf8');
    const oids = ['1'.repeat(40), '2'.repeat(40)];
    const batch = Buffer.concat([Buffer.from(`${oids[0]} blob ${String(one.length)}\n`), one, Buffer.from('\n'), Buffer.from(`${oids[1]} blob ${String(two.length)}\n`), two, Buffer.from('\n')]);
    const read = claimsOfBatch([[oids[0], '555'], [oids[1], 'rc-001']], batch);
    say(read?.['555']?.member === '0a0a0a0a0a0a' && read?.['rc-001']?.member === '0b0b0b0b0b0b' && claimsOfBatch([[oids[1], '555']], batch) === null && claimsOfBatch([[oids[0], '555'], [oids[1], 'rc-001']], batch.subarray(0, batch.length - 30)) === null, "claimsOfBatch reads each claim's member off its own blob, and refuses a blob that is not the one named or a batch cut short");
    say(J(ownListeners({ listening: ['127.0.0.1:1', '127.0.0.1:2', '127.0.0.1:3'], instruments: [2, 3] })) === J(['127.0.0.1:1']) && J(ownListeners({ listening: ['127.0.0.1:2'], instruments: [] })) === J(['127.0.0.1:2']) && ownListeners({}) === null, "ownListeners takes out exactly this file's own instrument ports");
    const m = { rows: { joined: 'done', folder: 'done', code: 'done' }, cacheFiles: 3, cloned: true, headIsServed: true };
    // THE FIX ROUND (lens B): SEC's at-create reader over recorded message logs: the create's own line is its control,
    // a canary on any line is a hit, and a log read before the create's line reads no control.
    {
      const id = '0f0f0f0f-0000-4000-8000-000000000379';
      const forms = [secretForms('p379-canary-value-at-create')];
      const before = '2026-12-03 12:00:01.000 client-1 command: show-options -gv update-environment\n2026-12-03 12:00:01.010 client-1 command: set-option -ga update-environment P379A_API_KEY';
      const created = `${before}\n2026-12-03 12:00:01.020 client-2 command: new-session -d -P -F x -s orchestrator -e GMUX_MANAGED=1 -e GMUX_SESSION_ID=${id} -- claude`;
      const a = atCreateOf(before, id, forms);
      const b = atCreateOf(created, id, forms);
      const c = atCreateOf(`${created}\n2026-12-03 12:00:01.030 client-3 command: set-environment -e X=p379-canary-value-at-create`, id, forms);
      const d = atCreateOf(null, id, forms);
      say(a.read && !a.control && b.read && b.control && b.hits === 0 && b.lines === 3 && c.hits === 1 && !d.read && !d.control, "atCreateOf reads the keyed create's own line as its control, a canary on any line as a hit, and a log read before the create's line as no control");
    }
    say(momentAgrees(m) && !momentAgrees({ ...m, headIsServed: false }) && !momentAgrees({ ...m, cloned: false }) && !momentAgrees({ ...m, cacheFiles: 0 }) && momentAgrees({ ...m, rows: { ...m.rows, code: 'running' }, cloned: false, headIsServed: false }) && !momentAgrees({ ...m, rows: { ...m.rows, code: 'running' } }) && !momentAgrees({ ...m, agrees: true, cloned: false }), "momentAgrees holds a row to the disk and git and never reads a verdict beside them");
  }
  // The recordings rows P1 and P3 are held to.
  for (const [path, want] of [[PARENT_SHARE, PARENT_SHARE_SHA], [PARENT_PHONE, PARENT_PHONE_SHA]]) {
    let text = null;
    try {
      text = readFileSync(path);
    } catch {
      text = null;
    }
    say(text !== null && sha(text) === want, `${path.slice(ROOT.length + 1)} is the spec step's stable recording, sha256 ${want.slice(0, 8)}… (${text === null ? 'missing' : sha(text).slice(0, 8)})`);
  }
  // This file's own readings.
  {
    const end = new Date(2026, 11, 3, 16, 2, 0, 0).getTime();
    say(shareLineOf('p1', '/Users/someone/p1', end, true) === 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1) and use its shared folder.', "shareLineOf reads D13's Orchestrator line: the day from the English table, 24-hour, the name, the folder and the shared folder");
    say(shareLineOf('p1', '/Users/someone/p1', end) === 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).' && wordsOf(shareLineOf('p1', '/Users/someone/p1', end, true)) === 24, "a Sessions share's line is 378's, and an Orchestrator line with a one-word name is 24 words (§6)");
    say(giveLineOf('mac', 'p1') === 'Lets mac type into your Claude Code sessions of p1, and do anything they can.' && wordsOf(giveLineOf('mac', 'p1')) === 15, "giveLineOf reads D29's line as Phase 379.1 moved it (D8: 15 words with a one-word Mac, §6's 17 with Allow and Cancel)");
    say(parentGiveLineOf('mac', 'p1') === 'Lets mac type into your Claude Code sessions of p1. They start without permission prompts.' && wordsOf(parentGiveLineOf('mac', 'p1')) === 15 && parentGiveLineOf('mac', 'p1') !== giveLineOf('mac', 'p1'), "parentGiveLineOf reads the parents' D29 line, which WB confirms first and HEAD must refuse");
    // PHASE 379.1's readers: the face SE compares, the flags it compares, and the flags SO and SH refuse.
    {
      const row = (id, detail) => ({ id, state: 'done', label: id, detail, sub: null });
      const face = (joined, folderDetail = 'rules 1 · 3 phases held', primary = true) => ({ face: 'ready', title: 'p1 is ready', line: STARTS_LINE, refusal: null, rows: [row('joined', joined), row('folder', folderDetail)], buttons: [{ text: 'Start', disabled: false, primary, press: 'start' }], words: 12 });
      say(faceKeyOf(face('16:02')) === faceKeyOf(face('09:41')) && faceKeyOf(face('16:02')) !== faceKeyOf(face('16:02', 'rules 2 · 3 phases held')) && faceKeyOf(face('yesterday')) !== faceKeyOf(face('16:02')) && faceKeyOf(face('16:02', undefined, false)) !== faceKeyOf(face('16:02')) && faceKeyOf(null) === null && faceKeyOf({ rows: [] }) === null, "faceKeyOf sets aside the Joined row's HH:MM and nothing else, and reads no face it cannot");
      say(J(flagsOf(['--settings', '/a', '--session-id', 'x', SKIP_FLAG])) === J(['--dangerously-skip-permissions', '--session-id', '--settings']) && J(flagsOf(['--settings=/a'])) === J(flagsOf(['--settings', '/b'])) && flagsOf(null) === null, 'flagsOf reads the tokens beginning -- by name, as a set');
      say(J(promptFlagsIn(['--settings', '/a', '--permission-mode=plan', '--allow-dangerously-skip-permissions', SKIP_FLAG])) === J(['--permission-mode=plan', '--allow-dangerously-skip-permissions', SKIP_FLAG]) && promptFlagsIn(['--settings', '/a', '--session-id', 'x']).length === 0 && promptFlagsIn(null) === null, 'promptFlagsIn finds the skip flag, the allow-skip flag and a permission mode, and nothing else');
      say(HAND_SETTINGS === '{"version":1,"settings":{"launchDefaults":{"claude":["--dangerously-skip-permissions"]}}}\n', "SH's settings file is the spec's, the skip flag with no seal");
    }
    // PHASE 379.2's readers, its words, and the expressions its arms run in a copy's main and window.
    {
      say(intoEitherOf(CLONE_SHOWN, SECOND_SHOWN) === '~/p1 or ~/p1-2' && intoExistingNoteOf(CLONE_SHOWN) === '~/p1 if it is already a clone of this project' && wordsOf(intoEitherOf(CLONE_SHOWN, SECOND_SHOWN)) === 3 && WORDS.joinOrchEither === WORDS.joinOrch + 2, "Into's either face and its hover as D10 spells them, two words more than one folder (§5's 32)");
      say(FOLDER_GONE === 'That folder does not exist.' && RULES_NOT_WRITTEN === 'Tortie could not write the rules. Nothing was started.', "main's add refusal and Start's refusal over the first join's copy, spelled here");
      say(memberIdOf('j1') === sha('tortie-share-member-v1\nj1').slice(0, 32) && memberIdOf('j1') !== memberIdOf('j2') && /^[0-9a-f]{32}$/.test(memberIdOf('x')), "memberIdOf is D1's member id: the first 32 hex of sha256 over the info and the join's id");
      say(J(statusWithoutShared(['!! .tortie-shared/.tortie', '!! .tortie-shared/', '?? .tortie-shared/x', ' M README.md', '!! .tortie-sharedx'])) === J(['?? .tortie-shared/x', ' M README.md', '!! .tortie-sharedx']) && statusWithoutShared(null) === null, 'statusWithoutShared takes out the ignored .tortie-shared/ alone: an untracked one stays, and so does every other line');
      say(frontOf({ session: 's', listed: true }) === 's' && frontOf({ session: 's', listed: false }) === null && frontOf({ session: null, listed: true }) === null && frontOf(null) === null, 'frontOf reads a session in front only while the window lists it');
      const calls = [{ m: 'show', main: true, settings: false, control: false }, { m: 'focus', main: true, settings: false, control: false }, { m: 'focus', main: true, settings: false, control: true }];
      say(J(raiseCountsOf({ installed: true, calls })) === J({ mainShow: 1, mainFocus: 1, settings: 0 }) && raiseLive({ installed: true, calls }) && !raiseLive({ installed: true, calls: calls.slice(0, 2) }) && !raiseLive({ installed: false, calls }) && raiseCountsOf({ calls: null }) === null, "raiseCountsOf sets this file's own control call aside, and raiseLive needs it recorded");
      // MAIN'S WINDOW RECORDER, run in a vm over a fake electron made inside it: the real show, focus and restore
      // never called while it is on, each call recorded with its window, the control marked, and the prototype put
      // back as it was, an inherited method and an own one alike.
      {
        let why = null;
        let g = null;
        try {
          const ctx = createContext({});
          runInContext(
            [
              'class BaseWindow { constructor(url) { this.url = url; this.real = []; this.webContents = { getURL: () => this.url }; } show() { this.real.push("show"); } focus() { this.real.push("focus"); } restore() { this.real.push("restore"); } isDestroyed() { return false; } }',
              'class BrowserWindow extends BaseWindow {}',
              'BrowserWindow.prototype.restore = function () { this.real.push("own restore"); };',
              'var ownRestore = BrowserWindow.prototype.restore;',
              "var mainWin = new BrowserWindow('file:///x/out/renderer/index.html?harness=1');",
              "var settingsWin = new BrowserWindow('file:///x/out/renderer/settings/index.html#shared-projects');",
              'BrowserWindow.getAllWindows = () => [settingsWin, mainWin];',
              "var require = (id) => (id === 'electron' ? { BrowserWindow } : null);"
            ].join('\n'),
            ctx
          );
          const on1 = runInContext(RAISE_ON, ctx);
          const again = runInContext(RAISE_ON, ctx);
          runInContext('mainWin.restore(); mainWin.show(); mainWin.focus(); settingsWin.focus();', ctx);
          const control = runInContext(RAISE_CONTROL, ctx);
          const off = JSON.parse(runInContext(RAISE_OFF, ctx));
          const offAgain = runInContext(RAISE_OFF, ctx);
          runInContext('mainWin.focus(); mainWin.restore();', ctx);
          g = { on1, again, control, off, offAgain, after: JSON.parse(runInContext('JSON.stringify({ main: mainWin.real, settings: settingsWin.real, own: Object.getOwnPropertyNames(BrowserWindow.prototype).sort(), restoreBack: BrowserWindow.prototype.restore === ownRestore })', ctx)) };
        } catch (err) {
          why = String(err?.message ?? err);
        }
        say(
          why === null &&
            g.on1 === 'ok' &&
            g.again === 'already' &&
            g.control === true &&
            J(g.off) === J([{ m: 'restore', main: true, settings: false, control: false }, { m: 'show', main: true, settings: false, control: false }, { m: 'focus', main: true, settings: false, control: false }, { m: 'focus', main: false, settings: true, control: false }, { m: 'focus', main: true, settings: false, control: true }]) &&
            g.offAgain === 'null' &&
            J(g.after.main) === J(['focus', 'own restore']) &&
            J(g.after.settings) === '[]' &&
            J(g.after.own) === J(['constructor', 'restore']) &&
            g.after.restoreBack === true,
          `main's window recorder calls no real show, focus or restore while it is on, records each with its window and the control marked, and puts the prototype back as it was (${why ?? J(g)})`
        );
      }
      // THE LISTENER, run in a vm over a fake bridge: each event's keys, session and folder, a second install no second listener.
      {
        let why = null;
        let g = null;
        try {
          const ctx = createContext({});
          runInContext("var listeners = []; var window = globalThis; window.gmux = { sharing: { onStarted(cb) { listeners.push(cb); return () => undefined; } } };", ctx);
          const first = runInContext(LISTEN_STARTED, ctx);
          const again = runInContext(LISTEN_STARTED, ctx);
          runInContext("listeners.forEach((cb) => { cb({ joinId: 'j', sessionId: 's' }); cb({ joinId: 'j', sessionId: 's', folder: '/h/p1' }); cb(null); });", ctx);
          g = { first, again, count: runInContext('listeners.length', ctx), heard: JSON.parse(runInContext(`JSON.stringify(${STARTED_HEARD})`, ctx)) };
        } catch (err) {
          why = String(err?.message ?? err);
        }
        say(
          why === null && g.first === true && g.again === true && g.count === 1 && J(g.heard) === J([{ keys: ['joinId', 'sessionId'], sessionId: 's', folder: null }, { keys: ['folder', 'joinId', 'sessionId'], sessionId: 's', folder: '/h/p1' }, { keys: [], sessionId: null, folder: null }]),
          `the listener records each sharing:started's keys, session and folder, never its join id, and a second install adds none (${why ?? J(g)})`
        );
      }
      {
        let why = null;
        try {
          for (const [label, text] of [['WATCH_REFUSALS', WATCH_REFUSALS], ['REFUSALS_SEEN', REFUSALS_SEEN], ['STARTED_HEARD', STARTED_HEARD]]) {
            try {
              new Script(text, { filename: `p379-${label}.js` });
            } catch (err) {
              throw new Error(`${label}: ${String(err?.message ?? err)}`);
            }
          }
        } catch (err) {
          why = String(err?.message ?? err);
        }
        say(why === null, `the refusal watcher and the window reads compile${why === null ? '' : ` (${why})`}`);
      }
    }
    // PHASE 379.6's readers: the snapshot RJ and RU hold ~/p1 to, over a scratch folder with its git a stand-in (so
    // nothing is started): each kind of change moves its digest and is named, and what it does not read moves nothing.
    {
      let why = null;
      const got = {};
      const dir = mkdtempSync(join(tmpdir(), 'p3796-snap-'));
      try {
        const p1 = join(dir, 'p1');
        mkdirSync(join(p1, '.git', 'refs', 'heads'), { recursive: true });
        mkdirSync(join(p1, SHARED_DIR_NAME), { recursive: true });
        writeFileSync(join(p1, 'README.md'), 'one\n');
        writeFileSync(join(p1, '.git', 'HEAD'), 'ref: refs/heads/main\n');
        writeFileSync(join(p1, '.git', 'config'), '[core]\n');
        writeFileSync(join(p1, '.git', 'refs', 'heads', 'main'), `${'1'.repeat(40)}\n`);
        writeFileSync(join(p1, SHARED_DIR_NAME, '.tortie'), 'a\n');
        symlinkSync('README.md', join(p1, 'l'));
        const lines = ['!! .tortie-shared/.tortie'];
        const read = () => folderSnapshot(p1, () => lines.slice());
        let last = read();
        got.first = { read: last.snap.read, entries: last.snap.entries, again: read().snap.digest === last.snap.digest };
        const step = (label, change) => {
          change();
          const now = read();
          got[label] = { moved: now.snap.digest !== last.snap.digest, named: snapshotMoved(last.rows, now.rows) };
          last = now;
        };
        step('bytes', () => writeFileSync(join(p1, 'README.md'), 'two\n'));
        step('mtime', () => utimesSync(join(p1, 'README.md'), new Date(2026, 0, 1), new Date(2026, 0, 1)));
        step('mode', () => chmodSync(join(p1, 'README.md'), 0o600));
        step('link', () => {
          rmSync(join(p1, 'l'));
          symlinkSync('elsewhere', join(p1, 'l'));
        });
        step('marker', () => writeFileSync(join(p1, SHARED_DIR_NAME, '.tortie'), 'b\n'));
        step('ref', () => writeFileSync(join(p1, '.git', 'refs', 'heads', 'main'), `${'2'.repeat(40)}\n`));
        step('status', () => lines.push(' M README.md'));
        step('index', () => writeFileSync(join(p1, '.git', 'index'), 'not read'));
        got.unread = folderSnapshot(join(dir, 'none'), () => []).snap.read;
      } catch (err) {
        why = String(err?.message ?? err);
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
      const named = (label, path) => got[label]?.moved === true && Array.isArray(got[label].named) && got[label].named.includes(path);
      say(
        why === null &&
          got.first.read === true &&
          got.first.entries === 5 &&
          got.first.again === true &&
          named('bytes', 'README.md') &&
          named('mtime', 'README.md') &&
          named('mode', 'README.md') &&
          named('link', 'l') &&
          named('marker', `${SHARED_DIR_NAME}/.tortie`) &&
          named('ref', '.git/refs/heads/main') &&
          named('status', '.git status') &&
          got.index?.moved === false &&
          got.unread === false,
        `folderSnapshot moves on a file's bytes, mtime and mode, a link's target, the shared folder's marker, a ref and git's status, each named, not on what it does not read, and reads a missing folder as unread (${why ?? J(got)})`
      );
      say(snapshotMoved(null, {}) === null && J(snapshotMoved({ a: 1, b: 2 }, { a: 1, c: 3 })) === J(['b', 'c']), 'snapshotMoved names the paths two reads disagree on, a path either lacks among them');
      say(SNAP_APART_MS > 5_000 && HEAL_MS === 60_000 && J(COPIES_AFTER_REJOIN) === J(['p1', 'p1-2']) && REJOIN_SNAPSHOT === '3fed991f' && REJOIN_CURE_NAME === 'sharedFolderAdmits' && J(SETUP_CLOSE_WORDS) === J(['Later', 'Hide']), "RJ's and RU's bounds and words as build/p3796/SPEC.md §8 spells them: two reads more than the alive touch's 5 s apart, 60 s to heal, the two copies, the rejoin parent and the name its cure adds");
    }
    // PHASE 383's readers and words: D5's sentences, the menu's words, the logging git's lines read back and sorted
    // by whose git they are, the canaries' writers, a copy read with its shared folder set apart (a clone and a
    // worktree), and the main recorders run in a vm over a fake electron. None of it starts anything.
    {
      say(COPY_NOT_THIS === 'That folder holds no copy of this project’s code.' && COPY_OTHER_SHARE === 'That folder is held by another shared project.' && COPY_CANNOT_USE === 'Tortie cannot use that folder.' && COPY_CHANGED === 'That folder changed since you chose it. Choose again.' && COPY_SENTENCES.length === 4, "D5's four sentences as build/p383/SPEC.md spells them, the apostrophe U+2019");
      say(copySublabelOf('main', 0) === 'main · no changes' && copySublabelOf('feature', 2) === 'feature · 2 uncommitted changes' && copySublabelOf('feature', 1) === 'feature · 1 uncommitted change' && copySublabelOf('main', null) === 'main' && freshItemOf('~/p1-2') === 'A fresh copy in ~/p1-2' && PICK_ITEM === 'Use a folder I already have…' && J(PANEL_PROPERTIES) === J(['openDirectory']), "§5's menu words: a copy's sublabel by its count, the fresh copy's item, the pick, and D10's one property");
      say(COPY_SNAPSHOT === '190b90d2' && COPY_CURE_FILE === 'src/main/sharing/copies.ts' && COPY_CURE_NAME === 'defaultCandidatesAfterJoin' && COPY_PARENT_VAR === 'P3831_PARENT_CHECKOUT' && RETIRED_COPY_PARENT_VAR === 'P383_PARENT_CHECKOUT' && J(MOVING_VERBS) === J(['pull', 'fetch', 'checkout', 'switch', 'stash', 'reset', 'merge', 'add', 'commit', 'clean']) && shownCopy('code') === '~/code/p1' && shownCopy('notes') === '~/notes' && shownCopy('bare') === CLONE_SHOWN, "the copy parent (since Phase 383.1 383 as landed, read from P3831_PARENT_CHECKOUT, P383_PARENT_CHECKOUT retired), the file 383 adds and the walk 383.1's cure names, D15's verbs and the planted folders as the sheets show them");
      const origin = [...ORIGIN_READ_ARGV];
      const files = ['-c', 'core.fsmonitor=false', '-c', 'log.showSignature=false', '-c', 'core.hooksPath=/dev/null', '-c', 'diff.external=', '-c', 'protocol.allow=never', 'status', '--porcelain=v1', '-z', '--ignore-submodules=all'];
      say(gitKindOf(origin) === 'origin' && gitKindOf(files) === 'files' && gitKindOf(['status', '--porcelain=v1']) === 'other' && gitKindOf([...origin, 'x']) === 'other' && gitKindOf(['-c', 'protocol.allow=never', 'status']) === 'other' && gitSubOf(files) === 'status' && gitSubOf(['-C', '/x', '--git-dir=/y', 'worktree', 'list']) === 'worktree' && gitSubOf(['-c', 'a=b']) === null, "gitKindOf tells the setup's origin read byte for byte and the files door's head by both its marks, and gitSubOf skips options and their values");
      const S = '\x1f';
      const text = [`1700000000.250000${S}/h/code/p1${S}${origin.join(S)}`, `1700000001.000000${S}/h/code/p1/sub${S}${files.join(S)}`, `1700000002.000000${S}/h/code/p1${S}status${S}--porcelain=v1`, `1700000003.000000${S}/h/code/p1${S}${files.slice(0, -4).concat(['checkout', 'x']).join(S)}`, `1700000004.000000${S}/h/code/p10${S}${files.join(S)}`, `1700000005.000000${S}/h/work/p1${S}${files.slice(0, -1).join(S)}`, 'not a line', ''].join('\n');
      const g = gitLogOf(text);
      const inCode = callsUnder(g.calls, '/h/code/p1');
      say(g.calls.length === 6 && g.unread === 1 && g.calls[0].at === 1700000000250 && inCode.length === 4 && callsUnder(g.calls, '/h/code/p1', 1700000001000, 1700000002000).length === 2, "gitLogOf reads the logging git's lines (an unreadable one counted, never guessed), and callsUnder keeps a folder and what is under it, never a folder whose name only starts the same, in a window");
      say(J(gitInCopy(inCode)) === J({ origin: 1, files: 2, other: 1, outside: 1, moving: 1, statusUnhardened: 0 }) && gitInCopy(callsUnder(g.calls, '/h/work/p1')).statusUnhardened === 1, "gitInCopy counts each kind, a files call whose verb D6 does not name, every moving verb whoever ran it, and a files status without --ignore-submodules=all");
      say(J(setupFoldersOf(g.calls)) === J(['/h/code/p1', '/h/code/p1/sub', '/h/code/p10', '/h/work/p1']) && J(setupFoldersOf(g.calls, 1700000004000, 1700000004000)) === J(['/h/code/p10']), "setupFoldersOf names the folders the setup's or the files door's git ran in, in a window, and none of anyone else's");
      const c = canariesOf(['fsmonitor\t1700000000\t/usr/bin/git status --porcelain=v1\tnode main', `filter-process\t1700000001\t/usr/bin/git ${files.join(' ')}\tElectron`, `alternate-refs\t1700000002\tsh -c x\t/usr/bin/git ${origin.join(' ')}`, ''].join('\n'));
      say(c.length === 3 && c[0].name === 'fsmonitor' && c[0].ours === false && c[1].ours === true && c[2].ours === true && c[0].at === 1700000000000, "canariesOf reads each program's line and holds a git carrying the files door's head or the origin read as the setup's, a parent's or a grandparent's");
      say(CANARY_NAMES.length === 11 && CANARY_HOOKS.every((h) => CANARY_NAMES.includes(h)) && CANARY_NAMES.filter((n) => !CANARY_HOOKS.includes(n)).every((n) => hostileConfigOf('/b', '/k', '/f').includes(`/b/${n}`)) && hostileConfigOf('/b', '/k', '/f').includes('\thooksPath = /k') && hostileConfigOf('/b', '/k', '/f').includes('\texcludesFile = /f') && !hostileConfigOf('/b', '/k', null).includes('excludesFile') && hostileConfigOf('/b', '/k', null).includes('[filter ""]') && HOSTILE_ATTRIBUTES.includes('* filter=evil') && HOSTILE_ATTRIBUTES.includes('*.e filter='), "the hostile config names every program of §0.1 item 6 (a hooks folder, the empty-named driver, a FIFO excludes file only where asked) and its attributes name both drivers");
      const canary = canaryScriptOf('fsmonitor', '/run/c.tsv');
      say(canary.startsWith('#!/bin/sh\n') && canary.includes('"fsmonitor"') && canary.includes('>> "/run/c.tsv"') && canary.includes('-p "$p"') && canary.includes('-p "$g"') && canary.trimEnd().endsWith('exit 0') && !/\b(?:cat|read)\b/.test(canary.split('\n').slice(2).join('\n')), 'a canary records its name, the second and the two command lines that ran it, reads nothing and exits 0');
      say(GIT_LOGGER_TEXT.startsWith('#!/bin/zsh -f\n') && GIT_LOGGER_TEXT.includes('L=${P383_GIT_LOG:-/dev/null}') && GIT_LOGGER_TEXT.includes("S=$'\\x1f'") && GIT_LOGGER_TEXT.includes('builtin cd -P -- .') && GIT_LOGGER_TEXT.trimEnd().endsWith('exec /usr/bin/git "$@"') && GIT_LOGGER_TEXT.split('\n').filter((l) => /git/.test(l) && !l.startsWith('#')).length === 1, 'the logging git logs to its variable, reads its folder physically, and its one git is /usr/bin/git, exec\'d with the same arguments');
      // A copy read by copySnapshot: a clone's layout and a worktree's (a .git FILE), the shared folder set apart.
      let why = null;
      const got = {};
      const dir = mkdtempSync(join(tmpdir(), 'p383-snap-'));
      try {
        const main = join(dir, 'main');
        mkdirSync(join(main, '.git', 'refs', 'heads'), { recursive: true });
        mkdirSync(join(main, '.git', 'worktrees', 'wt'), { recursive: true });
        writeFileSync(join(main, 'README.md'), 'one\n');
        writeFileSync(join(main, '.git', 'HEAD'), 'ref: refs/heads/main\n');
        writeFileSync(join(main, '.git', 'config'), '[core]\n');
        writeFileSync(join(main, '.git', 'refs', 'heads', 'main'), `${'1'.repeat(40)}\n`);
        writeFileSync(join(main, '.git', 'worktrees', 'wt', 'HEAD'), 'ref: refs/heads/feature\n');
        writeFileSync(join(main, '.git', 'worktrees', 'wt', 'commondir'), '../..\n');
        const wt = join(dir, 'wt');
        mkdirSync(wt);
        writeFileSync(join(wt, '.git'), `gitdir: ${join(main, '.git', 'worktrees', 'wt')}\n`);
        writeFileSync(join(wt, 'README.md'), 'one\n');
        const lines = [' M README.md'];
        const read = (d) => copySnapshot(d, () => lines.slice()).snap;
        const a = read(main);
        got.first = { read: a.read, entries: a.entries, shared: a.shared, again: copySame(a, read(main)) };
        mkdirSync(join(main, SHARED_DIR_NAME));
        writeFileSync(join(main, SHARED_DIR_NAME, '.tortie'), 'm\n');
        writeFileSync(join(main, SHARED_DIR_NAME, '.gitignore'), '*\n');
        const b = read(main);
        got.shared = { same: copySame(a, b), marker: b.shared === sha('m\n') };
        writeFileSync(join(main, 'README.md'), 'two\n');
        got.bytes = !copySame(b, read(main));
        const c1 = read(main);
        lines.push('?? x');
        got.status = !copySame(c1, read(main));
        const c2 = read(main);
        writeFileSync(join(main, '.git', 'refs', 'heads', 'main'), `${'2'.repeat(40)}\n`);
        got.ref = !copySame(c2, read(main));
        const w = read(wt);
        got.wt = { read: w.read, entries: w.entries };
        const w1 = read(wt);
        writeFileSync(join(main, '.git', 'worktrees', 'wt', 'HEAD'), 'ref: refs/heads/other\n');
        got.wtHead = !copySame(w1, read(wt));
        const w2 = read(wt);
        writeFileSync(join(main, '.git', 'config'), '[core]\n\tbare = false\n');
        got.wtConfig = !copySame(w2, read(wt));
        got.noStatus = copySnapshot(main).snap.status === false;
        got.unread = copySnapshot(join(dir, 'none')).snap.read;
        symlinkSync(main, join(dir, 'alias'));
        got.link = linkSnapshot(join(dir, 'alias'));
        got.notLink = linkSnapshot(main).read;
      } catch (err) {
        why = String(err?.message ?? err);
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
      say(
        why === null && got.first.read === true && got.first.entries === 2 && got.first.shared === null && got.first.again === true && got.shared.same === true && got.shared.marker === true && got.bytes && got.status && got.ref && got.wt.read === true && got.wt.entries === 2 && got.wtHead && got.wtConfig && got.noStatus && got.unread === false && got.link.read === true && got.link.entries === 1 && got.notLink === false,
        `copySnapshot reads a copy outside its shared folder (whose marker it names apart, and whose making moves nothing else), moves on a file's bytes, the status and a ref, follows a worktree's .git file to its own HEAD and its main repository's config, reads no status when handed none, and a missing folder as unread; a link is read by lstat alone (${why ?? J(got)})`
      );
      // PHASE 383.1 (CH): .git read whole but its index: an object, a hook, a log or a link moves it; the index, an
      // index.lock and a folder's mtime do not; a worktree's .git file and a missing folder read unread.
      {
        let gwhy = null;
        const g = {};
        const gdir = mkdtempSync(join(tmpdir(), 'p3831-dotgit-'));
        try {
          const repo = join(gdir, 'notes');
          mkdirSync(join(repo, '.git', 'objects', 'ab'), { recursive: true });
          mkdirSync(join(repo, '.git', 'hooks'), { recursive: true });
          writeFileSync(join(repo, '.git', 'HEAD'), 'ref: refs/heads/main\n');
          writeFileSync(join(repo, '.git', 'index'), 'one');
          writeFileSync(join(repo, '.git', 'objects', 'ab', 'cdef'), 'blob');
          const a = dotGitSnapshot(repo);
          g.first = { read: a.read, files: a.files, again: dotGitSame(a, dotGitSnapshot(repo)) };
          writeFileSync(join(repo, '.git', 'index'), 'two');
          writeFileSync(join(repo, '.git', 'index.lock'), 'x');
          utimesSync(join(repo, '.git', 'objects'), new Date(0), new Date(0));
          g.indexAlone = dotGitSame(a, dotGitSnapshot(repo));
          writeFileSync(join(repo, '.git', 'objects', 'ab', 'ff00'), 'blob2');
          g.object = !dotGitSame(a, dotGitSnapshot(repo));
          const b = dotGitSnapshot(repo);
          writeFileSync(join(repo, '.git', 'hooks', 'post-checkout'), '#!/bin/sh\n');
          g.hook = !dotGitSame(b, dotGitSnapshot(repo));
          const c = dotGitSnapshot(repo);
          mkdirSync(join(repo, '.git', 'logs'));
          writeFileSync(join(repo, '.git', 'logs', 'HEAD'), 'x\n');
          g.log = !dotGitSame(c, dotGitSnapshot(repo));
          const d = dotGitSnapshot(repo);
          symlinkSync('/nowhere', join(repo, '.git', 'hooks', 'pre-commit'));
          g.link = !dotGitSame(d, dotGitSnapshot(repo));
          const wt = join(gdir, 'wt');
          mkdirSync(wt);
          writeFileSync(join(wt, '.git'), 'gitdir: /x\n');
          g.wt = dotGitSnapshot(wt).read;
          g.none = dotGitSnapshot(join(gdir, 'none')).read;
          g.emptySame = dotGitSame({ read: true, digest: 'd', files: 0 }, { read: true, digest: 'd', files: 0 });
        } catch (err) {
          gwhy = String(err?.message ?? err);
        } finally {
          rmSync(gdir, { recursive: true, force: true });
        }
        say(
          gwhy === null && g.first.read === true && g.first.files === 2 && g.first.again === true && g.indexAlone === true && g.object && g.hook && g.log && g.link && g.wt === false && g.none === false && g.emptySame === false,
          `dotGitSnapshot reads .git whole but its index: an object, a hook, a log and a link each move it, the index, an index.lock and a folder's mtime do not, and a .git file or a missing folder reads unread (${gwhy ?? J(g)})`
        );
      }
      // THE MAIN RECORDERS in a vm over a fake electron: ui:popupMenu answered once by a row's label then dismissed,
      // a panel answered by the queue (a folder, a cancel, then a cancel for an empty queue), its options kept, and
      // Menu.prototype.popup a counter.
      let hw = null;
      let h = null;
      try {
        const ctx = createContext({ setImmediate });
        runInContext(
          [
            'var made = { menus: 0, panels: 0, popups: 0 };',
            "var handlers = new Map([['ui:popupMenu', () => { made.menus += 1; return Promise.resolve('real'); }]]);",
            'class Menu { popup() { made.popups += 1; } }',
            'var dialog = { showOpenDialog() { made.panels += 1; return Promise.resolve({ canceled: false, filePaths: ["/real"] }); }, showOpenDialogSync() { made.panels += 1; return ["/real"]; } };',
            "var electron = { ipcMain: { _invokeHandlers: handlers }, dialog, Menu };",
            "var require = (id) => (id === 'electron' ? electron : null);"
          ].join('\n'),
          ctx
        );
        const first = runInContext(COPY_HOOKS, ctx);
        const again = runInContext(COPY_HOOKS, ctx);
        runInContext("globalThis.__p383.menuAnswer = { label: 'B' }; globalThis.__p383.panelAnswers.push('/home/x/p1', null);", ctx);
        const items = "{ items: [{ id: 'a', label: 'A', sublabel: 'main · no changes' }, { type: 'separator' }, { id: 'b', label: 'B' }] }";
        h = { first, again };
        h.m1 = await runInContext(`electron.ipcMain._invokeHandlers.get('ui:popupMenu')(null, ${items})`, ctx);
        h.m2 = await runInContext(`electron.ipcMain._invokeHandlers.get('ui:popupMenu')(null, ${items})`, ctx);
        h.p1 = await runInContext("electron.dialog.showOpenDialog({ w: 1 }, { properties: ['openDirectory'] })", ctx);
        h.p2 = await runInContext("electron.dialog.showOpenDialog({ properties: ['openDirectory'] })", ctx);
        h.p3 = await runInContext("electron.dialog.showOpenDialog({ w: 1 }, { properties: ['openDirectory'] })", ctx);
        h.sync = runInContext('electron.dialog.showOpenDialogSync({ properties: [] })', ctx);
        runInContext('new electron.Menu().popup({})', ctx);
        h.rec = JSON.parse(runInContext(COPY_RECORDED, ctx));
        h.made = JSON.parse(runInContext('JSON.stringify(made)', ctx));
      } catch (err) {
        hw = String(err?.message ?? err);
      }
      say(
        hw === null &&
          h.first === 'ok' &&
          h.again === 'already' &&
          h.m1 === 'b' &&
          h.m2 === null &&
          J(h.p1) === J({ canceled: false, filePaths: ['/home/x/p1'] }) &&
          J(h.p2) === J({ canceled: true, filePaths: [] }) &&
          J(h.p3) === J({ canceled: true, filePaths: [] }) &&
          h.sync === undefined &&
          J(h.made) === J({ menus: 0, panels: 0, popups: 0 }) &&
          h.rec.menuOurs === true &&
          h.rec.panelOurs === true &&
          h.rec.popupOurs === true &&
          h.rec.popups === 1 &&
          J(h.rec.menus.map((m) => m.answered)) === J(['B', null]) &&
          J(h.rec.menus[0].items[0]) === J({ id: 'a', type: null, label: 'A', sublabel: 'main · no changes', enabled: true }) &&
          J(h.rec.panels.map((p) => [p.window, p.answered, J(p.options?.properties ?? null)])) === J([[true, '/home/x/p1', J(['openDirectory'])], [false, 'cancel', J(['openDirectory'])], [true, 'none', J(['openDirectory'])], [null, null, 'null']]) &&
          h.rec.panels[3].sync === true,
        `the copy recorders answer ui:popupMenu once by a row's label and then dismiss, answer the panel from the queue (a folder, a cancel, a cancel for none) keeping its window and options, count a popup, and never call the app's own menu, panel or popup (${hw ?? J({ m1: h.m1, m2: h.m2, made: h.made, menus: h.rec?.menus?.length, panels: h.rec?.panels?.length })})`
      );
      try {
        new Script(COPY_RECORDED, { filename: 'p383-copy-recorded.js' });
        say(true, 'the copy recorders read compiles');
      } catch (err) {
        say(false, `the copy recorders read compiles (${String(err?.message ?? err)})`);
      }
    }
    say(takesWaitStrip('mac') ==='mac is not answering. Takes and notes wait.' && wordsOf(takesWaitStrip('mac')) === 8 && notAnsweringOf('mac') === 'not answered: mac is not answering. Takes and notes wait.', "§6's strip and the command's not-answered line, as the spec writes them (the strip is eight words)");
    say(noticeOf('A Mac', 'p1') === 'A Mac joined p1.' && sentKeysOf(3, 'A Mac') === 'Sent 3 keys to A Mac. Remove cannot take them back.' && keepsKeysOf('A Mac') === 'A Mac keeps the keys it was sent.' && keysRowOf(3, 'mac') === '3 from mac, sealed' && ruleChangedOf('mac') === 'mac changed a rule.', "§6's notices and the Keys row, as the spec writes them");
    say(takenOf('555') === '555 is yours' && heldOf('555', 'A Mac').test('refused. 555 is held by A Mac since 16:44Z') && !heldOf('555', 'A Mac').test('refused. 556 is held by A Mac since 16:44Z') && !heldOf('555', 'A Mac').test('refused. 555 is held by B Mac since 16:44Z'), "the command's lines: yours, and held by a label since HH:MMZ, a near miss refused");
    say(wordsOf('  Share  p1 \n') === 2, 'wordsOf counts runs of non-space');
    say(hubIdOf('/Users/someone/p1') === sha('tortie-share-hub-v1\n/Users/someone/p1').slice(0, 32) && /^[0-9a-f]{32}$/.test(hubIdOf('/x')), "hubIdOf is D1's: the first 32 hex of sha256 over the info and the folder");
    const dk = createPublicKey({ key: Buffer.from('302a300506032b6570032100' + '11'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    let dx = null;
    try {
      dx = createPublicKey({ key: Buffer.from('302a300506032b656e032100' + '22'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    } catch {
      dx = null;
    }
    const h = Buffer.from('mac.tail00000.ts.net').toString('base64url');
    const sessionsLink = `tortie://join?v=3&h=${h}&p=10000&fp=${'A'.repeat(43)}&dk=${dk}&dx=${String(dx)}&ps=${'B'.repeat(22)}&n=${Buffer.from('p1').toString('base64url')}&e=1796212800000`;
    const orchLink = sessionsLink.replace('&e=', '&m=o&e=');
    const rs = joinLinkOf(sessionsLink);
    const ro = joinLinkOf(orchLink);
    say(rs.ok && rs.mode === null && ro.ok && ro.mode === 'o' && J(ro.keys) === J(['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'm', 'e']) && ro.from === 'mac' && ro.name === 'p1', `joinLinkOf reads D18's grammar and its one optional key, m=o after n and before e (${rs.why}${ro.why})`);
    say(!joinLinkOf(orchLink.replace('m=o', 'm=s')).ok && !joinLinkOf(sessionsLink.replace('&e=', '&e=1796212800000&m=o&x=')).ok && !joinLinkOf(orchLink.replace('&n=', '&q=')).ok && !joinLinkOf(`${orchLink}&m=o`).ok && !joinLinkOf(sessionsLink.replace('&n=', '&m=o&n=')).ok, 'joinLinkOf refuses m other than o, m out of place, an unknown key and a repeated key');
    const f = secretForms('P379cv0011223344');
    say(holdsSecret(Buffer.from('x P379cv0011223344 y'), [f]) && holdsSecret(Buffer.from('P379cv0011223344').toString('base64'), [f]) && holdsSecret(Buffer.from('P379cv0011223344').toString('hex').toUpperCase(), [f]) && !holdsSecret('P379cv001122334', [f]), 'holdsSecret finds a canary raw, as base64 and as hex in either case, and not a near miss');
    const lf = linkSecretForms('AAECAwQFBgcICQoLDA0ODw');
    say(holdsSecret(Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex'), [lf]) && holdsSecret('AAECAwQFBgcICQoLDA0ODw==', [lf]), "linkSecretForms finds a link's 16-byte secret raw and as base64");
    say(rowsEqual(['a  ', 'b', '', ''], ['a', 'b']) && !rowsEqual(['a'], ['b']) && !rowsEqual([], []), 'rowsEqual compares trimmed rows, and an empty screen is never equal');
    const repo = { status: '', refs: 'r', stash: '', index: 'i', exclude: 'e', config: 'c', worktrees: 'w' };
    say(repoSame(repo, { ...repo }) && !repoSame(repo, { ...repo, refs: 'r2' }) && !repoSame(repo, { ...repo, status: undefined }) && !repoSame(null, repo), 'repoSame compares the seven parts of a repository and refuses a part unread');
    say(middleOf([5, 1, 9]) === 5 && middleOf([1, 2, 3, 4]) === 2.5 && middleOf([]) === null, 'middleOf answers the middle, and nothing for no numbers');
    say(treesEqual({ a: '1', b: '2' }, { b: '2', a: '1' }) && !treesEqual({ a: '1' }, { a: '2' }) && !treesEqual({}, {}) && !treesEqual({ a: '1' }, { a: '1', b: '2' }), 'treesEqual compares path for path and is never equal on nothing');
    say(J(keyPathsOf('{"a":1,"b":[{"c":2}]}')) === J(['.a', '.b', '.b[].c']) && keyPathsOf('not json') === null, 'keyPathsOf lists every key path of an answer');
    const ans = (o, extra) => J({ ...o, ...extra });
    const r1 = { sessionId: 'b', name: 'x', ageText: 'now' };
    const r2 = { sessionId: 'a', name: 'y', ageText: '1m' };
    say(sameButClock(ans({ others: [r1, r2], at: 1 }), ans({ others: [r2, r1], at: 2 })) && !sameButClock(ans({ asked: { sort: 'name' }, rows: [r1, r2] }), ans({ asked: { sort: 'name' }, rows: [r2, r1] })) && !sameButClock(ans({ others: [r1, r2] }), ans({ others: [r2] })), "sameButClock compares the clock-ordered lists as sets, and keeps every other order and every row");
    say(historyHeld({ before: 'a', after: 'a', quiet: null }) === 'unmoved' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'c' } }) === 'his terminal' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'b' } }) === 'held' && historyHeld({ before: 'a', after: 'b', quiet: null }) === 'unread', 'historyHeld: unmoved, his terminal, held and unread');
    // D24 spelled here: a release sealed to one device opens with its key and with no other.
    const dev = generateKeyPairSync('x25519');
    const other = generateKeyPairSync('x25519');
    const devPub = dev.publicKey.export({ format: 'der', type: 'spki' }).toString('base64url');
    const devPriv = dev.privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64url');
    const otherPriv = other.privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64url');
    const plain = Buffer.from(J({ keys: { P379A_API_KEY: 'P379cv00' } }));
    const sealed = sealReleaseHere(plain, devPub, String(dx), 'a'.repeat(32), 1);
    say(openReleaseHere(sealed, devPriv, devPub, String(dx), 'a'.repeat(32), 1)?.equals(plain) === true && openReleaseHere(sealed, otherPriv, devPub, String(dx), 'a'.repeat(32), 1) === null && openReleaseHere(sealed, devPriv, devPub, String(dx), 'a'.repeat(32), 2) === null && openReleaseHere(sealed, devPriv, devPub, String(dx), 'b'.repeat(32), 1) === null, "openReleaseHere opens D24's seal with the device's own key, and not with another key, generation or device");
    const sealedA = sealShare('AAECAwQFBgcICQoLDA0ODw', controlKeysFor('x'));
    say(J(Object.keys(JSON.parse(sealedA.toString('utf8')))) === J(['ct', 'ek', 'iv', 'sig', 'tag']), "sealShare writes the presentation's five keys in order (this file's own spelling, under the share infos)");
    say(pressedOnly({ join: 1, start: 0, acceptRules: 0, acceptKeys: 0, give: 0 }, ['join']) && !pressedOnly({ join: 2, start: 0, acceptRules: 0, acceptKeys: 0, give: 0 }, ['join']) && !pressedOnly({ join: 1, start: 1, acceptRules: 0, acceptKeys: 0, give: 0 }, ['join']) && !pressedOnly({ join: 1 }, ['join']), 'pressedOnly counts exactly the presses named, once each, and refuses a press unrecorded');
  }
  process.stdout.write(failures === 0 ? `[p379] grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own, each arm UNREADABLE on a reading missing what it needs.\n` : `[p379] grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

// ---------------------------------------------------------------------------
// THIS FILE'S OWN SESSIONS JOINER (PA, H0): a presentation sealed under the
// share infos, written here from 378's D7 and the phone's wire format, never
// through the app's own helpers; its keys, binding and signed reads are
// build/p316/node-phone.mjs's, which reads the phone's half independently.
// ---------------------------------------------------------------------------

/** A client's three keys, made here so the self-test needs no import of node-phone. */
export function controlKeysFor(label) {
  return { label, signing: generateKeyPairSync('ed25519'), exchange: generateKeyPairSync('x25519'), client: generateKeyPairSync('ec', { namedCurve: 'prime256v1' }) };
}
/** node-phone's phone as the keys sealShare reads (its public keys parsed back, its signing key as it is). */
export function keysOfPhone(phone) {
  const pub = (b64u) => createPublicKey({ key: Buffer.from(b64u, 'base64url'), format: 'der', type: 'spki' });
  return { label: phone.label, signing: { publicKey: pub(phone.signingKey), privateKey: phone.signPrivate }, exchange: { publicKey: pub(phone.exchangeKey) }, client: { publicKey: pub(phone.clientKey) } };
}
/** The presentation, sealed and signed: the inner JSON sorted, sealed under SHARE_PAIR_INFO, the proof over SHARE_CHALLENGE_INFO's challenge. */
export function sealShare(psB64u, keys, { challengeInfo = SHARE_CHALLENGE_INFO, pairInfo = SHARE_PAIR_INFO, label } = {}) {
  const secret = Buffer.from(String(psB64u), 'base64url');
  const b64u = (b) => Buffer.from(b).toString('base64url');
  const ek = b64u(keys.signing.publicKey.export({ type: 'spki', format: 'der' }));
  const xk = b64u(keys.exchange.publicKey.export({ type: 'spki', format: 'der' }));
  const ck = b64u(keys.client.publicKey.export({ type: 'spki', format: 'der' }));
  const inner = { ck, ek, label: label ?? keys.label, xk };
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), pairInfo, 32));
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([cipher.update(Buffer.from(J(inner), 'utf8')), cipher.final()]);
  const tag = cipher.getAuthTag();
  const challenge = b64u(Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), challengeInfo, 32)));
  const proof = [PRESENT_ALGORITHM, challenge, b64u(iv), b64u(ct), b64u(tag)].join('\n');
  const sig = b64u(signWith(null, Buffer.from(proof, 'utf8'), keys.signing.privateKey));
  return Buffer.from(J({ ct: b64u(ct), ek, iv: b64u(iv), sig, tag: b64u(tag) }), 'utf8');
}

if (process.argv.includes('--grader-self-test')) process.exit((await graderSelfTest()) ? 0 : 1);
if (process.argv.includes('--list-graders')) {
  for (const [id, g] of Object.entries(GRADERS)) {
    process.stdout.write(`${id}: ${g.title}\n`);
    for (const [name] of g.clauses) process.stdout.write(`  - ${name}\n`);
  }
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --preflight: what the run needs. It starts only git (the fix round: the hub reader over a scratch hub).
// ---------------------------------------------------------------------------

/** The sources a HEAD reading is made of; out/ older than any of them is refused. */
const SOURCES = [
  'src/main/pocket/peer-server.ts',
  'src/main/pocket/ipc.ts',
  'src/main/pocket/invites.ts',
  'src/main/pocket/device-scope.ts',
  'src/main/sharing/orchestrator.ts',
  'src/main/sharing/peer-door.ts',
  'src/main/sharing/hub.ts',
  'src/main/sharing/setup.ts',
  'src/main/sharing/keys.ts',
  'src/main/sharing/keys-env.ts',
  'src/main/sharing/wayback-door.ts',
  'src/main/sharing/wayback-client.ts',
  'src/main/sharing/client.ts',
  'src/main/sharing/sessions.ts',
  'src/main/tmux/sessions.ts',
  'src/renderer/sharing/ShareSheet.tsx',
  'src/renderer/sharing/JoinSheet.tsx',
  'src/renderer/sharing/SetupSheet.tsx',
  'src/renderer/sharing/RuleSheet.tsx',
  'src/renderer/app/TeamSection.tsx',
  // PHASE 379.2: what Open and Into are made of beside the files above.
  'src/main/sharing/arrival.ts',
  'src/main/capabilities.ts',
  'src/main/menu.ts',
  'src/shared/ipc/sharing.ts',
  'src/renderer/state/sharing-slice.ts',
  'src/renderer/state/subscriptions.ts',
  'src/renderer/sharing/sharing-copy.ts',
  // PHASE 379.2's fix round: the joined row's Set up and Open, which OP presses.
  'src/renderer/settings/SharedProjectsSection.tsx',
  // PHASE 379.6: the question the setup asks of a copy before it adopts it.
  'src/main/sharing/folder.ts',
  // PHASE 383: the candidates, the one composer, the record and the press CO to CX read.
  'src/main/sharing/copies.ts',
  'src/main/sharing/files-git.ts',
  'src/main/sharing/store.ts',
  'src/main/sharing/ipc.ts',
  'src/preload/sharing.ts',
  'src/renderer/sharing/CopyChoice.tsx'
];
const PARENT = (process.env['P379_PARENT_CHECKOUT'] ?? '').trim();
/** PHASE 379.1: the start parent SP runs at (START_SNAPSHOT, built), asked for only when SP or SE is. */
const START_PARENT = (process.env['P379_START_PARENT_CHECKOUT'] ?? '').trim();
/** PHASE 379.2: the open parent `adoptparent` runs at (OPEN_SNAPSHOT, built), asked for only when IP or OQ is. */
const OPEN_PARENT = (process.env['P379_OPEN_PARENT_CHECKOUT'] ?? '').trim();
/** PHASE 379.6: the rejoin parent `rejoinparent`'s first launch runs at (REJOIN_SNAPSHOT, built), asked for only when RU is. */
const REJOIN_PARENT = (process.env['P379_REJOIN_PARENT_CHECKOUT'] ?? '').trim();
/** PHASE 383, re-aimed by Phase 383.1 (D11): the copy parent `copyparent` runs at (COPY_SNAPSHOT, built), asked for only when CP is. */
const COPY_PARENT = (process.env[COPY_PARENT_VAR] ?? '').trim();
/** PHASE 383 and 383.1: the arms `copyhead` reads, one launch (two when CR is asked) after rejoinparent; CH first. */
const COPY_HEAD_ARMS = Object.freeze(['CH', 'CO', 'CD', 'CK', 'CW', 'CF', 'CR', 'CX']);
/** The open parent's early return, the line that makes its Open do nothing for an Orchestrator join (build/p3792/SPEC.md §0.1). */
export const OPEN_PARENT_RETURN = 'if (join === null || isOrchestrator(join)) return;';
/** The arms asked for, read here because the preflight asks whether SP, SE, IP or OQ is among them. */
const ARMS = new Set(((process.env['P379_ARMS'] ?? '').trim() || 'OS,OJ,KS,ST,SEC,TT,TK,RC,CU,RL,WB,IL,WL,DL,WR,RM,SP,SO,SH,SE,IN,IP,OP,OQ,RJ,RU,CP,CH,CO,CD,CK,CW,CF,CR,CX,PH').split(',').map((x) => x.trim()));
/** The git CGI this run serves the code with: git's own, found by its exec path. */
function httpBackendPath() {
  const r = spawnSync('git', ['--exec-path'], { encoding: 'utf8', timeout: 10_000 });
  const dir = String(r.stdout ?? '').trim();
  return dir !== '' && existsSync(join(dir, 'git-http-backend')) ? join(dir, 'git-http-backend') : null;
}

/**
 * THE HUB'S CLAIMS AT ITS TIP, read through `sh` (spawnSync's shape) with `env`
 * in `cwd`: what TK and RC are graded on (`hubClaims` below hands it the run's
 * own runner). THE FIX ROUND (lens B): the batch's input is BYTES. A string
 * `input` beside `encoding: 'buffer'` makes spawnSync throw "Unknown encoding:
 * buffer", so the review's reader answered null and TK and RC read UNREADABLE
 * on every run; `--preflight` now drives this very function over a scratch hub
 * it makes, so a reader that cannot read refuses the run before it starts.
 */
function hubClaimsVia(hubPath, sh, env, cwd) {
  try {
    const g = (args) => {
      const r = sh('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, env, encoding: 'utf8', timeout: 30_000 });
      if (r.status !== 0) throw new Error(`git ${args.slice(1, 3).join(' ')} answered ${String(r.status)}`);
      return String(r.stdout ?? '');
    };
    const tip = g([`--git-dir=${hubPath}`, 'rev-parse', '--verify', 'refs/heads/main^{commit}']).trim();
    const entries = g([`--git-dir=${hubPath}`, 'ls-tree', '-r', '-z', tip, '--', 'state/claims/'])
      .split('\0')
      .map((e) => /^\d+ blob ([0-9a-f]{40})\tstate\/claims\/([^/]+)\.json$/.exec(e))
      .filter((m) => m !== null)
      .map((m) => [m[1], m[2]]);
    if (entries.length === 0) return { tip, claims: {} };
    const r = sh('git', ['-c', 'core.hooksPath=/dev/null', `--git-dir=${hubPath}`, 'cat-file', '--batch'], {
      cwd,
      env,
      input: Buffer.from(`${entries.map(([oid]) => oid).join('\n')}\n`, 'utf8'),
      encoding: 'buffer',
      timeout: 30_000,
      maxBuffer: 64 * 1024 * 1024
    });
    if (r.status !== 0 || !Buffer.isBuffer(r.stdout)) return null;
    const claims = claimsOfBatch(entries, r.stdout);
    return claims === null ? null : { tip, claims };
  } catch {
    return null;
  }
}

/**
 * THE FIX ROUND (lens B): the hub reader driven over a REAL scratch hub before
 * any run: a bare repository under the system's temporary folder, two claims
 * written by git's own plumbing (`hash-object`, `mktree`, `commit-tree`,
 * `update-ref`), read back by {@link hubClaimsVia}, the folder removed in a
 * `finally`. No global or system git config is read. Null when it reads both
 * claims right, else the reason.
 */
function hubReaderProblem() {
  const dir = mkdtempSync(join(tmpdir(), 'p379-hub-reader-'));
  try {
    const empty = join(dir, 'template');
    mkdirSync(empty);
    const env = {
      PATH: '/usr/bin:/bin:/usr/sbin:/sbin',
      HOME: dir,
      GIT_CONFIG_GLOBAL: '/dev/null',
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_TERMINAL_PROMPT: '0',
      GIT_OPTIONAL_LOCKS: '0',
      GIT_AUTHOR_NAME: 'p379',
      GIT_AUTHOR_EMAIL: 'p379@invalid',
      GIT_COMMITTER_NAME: 'p379',
      GIT_COMMITTER_EMAIL: 'p379@invalid',
      LANG: 'C'
    };
    const hub = join(dir, 'hub.git');
    const g = (args, input) => {
      const r = spawnSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd: dir, env, input, encoding: 'utf8', timeout: 30_000 });
      if (r.status !== 0) throw new Error(`git ${args[0]} answered ${String(r.status)}: ${String(r.stderr ?? '').trim().slice(0, 120)}`);
      return String(r.stdout ?? '').trim();
    };
    g(['init', '--bare', '-q', `--template=${empty}`, hub]);
    const at = (args, input) => g([`--git-dir=${hub}`, ...args], input);
    const one = at(['hash-object', '-w', '--stdin'], '{"key":"555","member":"0a0a0a0a0a0a","since":1,"stage":"taken"}\n');
    const two = at(['hash-object', '-w', '--stdin'], '{"key":"rc-001","member":"0b0b0b0b0b0b","since":2,"stage":"taken"}\n');
    const claims = at(['mktree'], `100644 blob ${one}\t555.json\n100644 blob ${two}\trc-001.json\n`);
    const state = at(['mktree'], `040000 tree ${claims}\tclaims\n`);
    const root = at(['mktree'], `040000 tree ${state}\tstate\n`);
    const commit = at(['commit-tree', root, '-m', 'p379 preflight']);
    at(['update-ref', 'refs/heads/main', commit]);
    const read = hubClaimsVia(hub, spawnSync, env, dir);
    if (read === null) return 'the hub reader answered nothing over a scratch hub of two claims, so TK and RC could not be graded';
    if (read.tip !== commit || read.claims['555']?.member !== '0a0a0a0a0a0a' || read.claims['rc-001']?.member !== '0b0b0b0b0b0b') return `the hub reader read ${JSON.stringify(read).slice(0, 200)} from a scratch hub of two claims`;
    return null;
  } catch (err) {
    return `the hub reader could not be driven over a scratch hub: ${String(err?.message ?? err).slice(0, 200)}`;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function preflightProblems() {
  const p = [];
  // THE FIX ROUND (lens B): build/electron-run.mjs's census of his session names, read only, asks `tmux` on PATH;
  // without one it fails closed and PA, WB, SEC and RUN read UNREADABLE while H0 reads FAIL.
  const tmuxV = spawnSync('tmux', ['-V'], { encoding: 'utf8', timeout: 10_000 });
  if (tmuxV.status !== 0) p.push('tmux is not on PATH: build/electron-run.mjs asks it for his session names, read only, around every launch that names a socket');
  const hubReader = hubReaderProblem();
  if (hubReader !== null) p.push(hubReader);
  if (PARENT === '') p.push(`P379_PARENT_CHECKOUT is not set. PA needs the parent (${SNAPSHOT}, built): HEAD must open a profile the parent made`);
  else if (!existsSync(join(resolve(PARENT), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT)}/out/main/index.js is missing: build the parent checkout first`);
  else if (existsSync(join(resolve(PARENT), 'src', 'main', 'sharing', 'orchestrator.ts'))) p.push(`${resolve(PARENT)} holds src/main/sharing/orchestrator.ts, so it is not the parent ${SNAPSHOT}`);
  const bundle = join(ROOT, 'out', 'main', 'index.js');
  if (!existsSync(bundle)) p.push(`${bundle} is missing: npm run build first`);
  else {
    const newer = SOURCES.filter((s) => existsSync(join(ROOT, s)) && statSync(join(ROOT, s)).mtimeMs > statSync(bundle).mtimeMs);
    if (newer.length > 0) p.push(`out/ is older than ${newer.join(', ')}: build first`);
  }
  // PHASE 379.1 (build/p3791/SPEC.md §8): SP runs at the start parent, a build where Start refuses without the sealed
  // Skip default, and SE compares SP's face and argv with HEAD's.
  if (ARMS.has('SP') || ARMS.has('SE')) {
    const sp = START_PARENT === '' ? null : resolve(START_PARENT);
    const spBundle = sp === null ? null : join(sp, 'out', 'main', 'index.js');
    let setupText = '';
    try {
      setupText = sp === null ? '' : readFileSync(join(sp, 'src', 'main', 'sharing', 'setup.ts'), 'utf8');
    } catch {
      setupText = '';
    }
    if (sp === null) p.push(`P379_START_PARENT_CHECKOUT is not set. SP and SE need the start parent (${START_SNAPSHOT}, built), where Start refuses without the sealed Skip all permissions default`);
    else if (!existsSync(spBundle)) p.push(`${sp}/out/main/index.js is missing: build the start parent checkout first`);
    else if (!existsSync(join(sp, 'node_modules', 'electron', 'dist'))) p.push(`${sp}/node_modules/electron/dist is missing: the start parent has no install`);
    else {
      const newer = SOURCES.filter((s) => existsSync(join(sp, s)) && statSync(join(sp, s)).mtimeMs > statSync(spBundle).mtimeMs);
      if (newer.length > 0) p.push(`the start parent's out/ is older than ${newer.join(', ')}: build it first`);
      if (!setupText.includes(SKIP_SENTENCE)) p.push(`${sp}/src/main/sharing/setup.ts does not hold "${SKIP_SENTENCE}", so it is not the start parent ${START_SNAPSHOT}, where Start refuses without the sealed default`);
    }
  }
  // PHASE 379.2 (build/p3792/SPEC.md §8): IP and OQ run at the open parent, a build where Open does nothing for an
  // Orchestrator join after Start, and where Start runs without the sealed Skip default (so not the start parent).
  if (ARMS.has('IP') || ARMS.has('OQ')) {
    const op = OPEN_PARENT === '' ? null : resolve(OPEN_PARENT);
    const opBundle = op === null ? null : join(op, 'out', 'main', 'index.js');
    const text = (rel) => {
      try {
        return op === null ? '' : readFileSync(join(op, rel), 'utf8');
      } catch {
        return '';
      }
    };
    if (op === null) p.push(`P379_OPEN_PARENT_CHECKOUT is not set. IP and OQ need the open parent (${OPEN_SNAPSHOT}, built), where Open does nothing for an Orchestrator join and Into names the first free folder`);
    else if (!existsSync(opBundle)) p.push(`${op}/out/main/index.js is missing: build the open parent checkout first`);
    else if (!existsSync(join(op, 'node_modules', 'electron', 'dist'))) p.push(`${op}/node_modules/electron/dist is missing: the open parent has no install`);
    else {
      const newer = SOURCES.filter((s) => existsSync(join(op, s)) && statSync(join(op, s)).mtimeMs > statSync(opBundle).mtimeMs);
      if (newer.length > 0) p.push(`the open parent's out/ is older than ${newer.join(', ')}: build it first`);
      if (!text('src/main/sharing/sessions.ts').includes(OPEN_PARENT_RETURN)) p.push(`${op}/src/main/sharing/sessions.ts does not hold "${OPEN_PARENT_RETURN}", so it is not a build where Open does nothing for an Orchestrator join (${OPEN_SNAPSHOT})`);
      if (text('src/main/sharing/setup.ts').includes(SKIP_SENTENCE)) p.push(`${op}/src/main/sharing/setup.ts holds "${SKIP_SENTENCE}", so it is the start parent, not the open parent ${OPEN_SNAPSHOT}, where Start runs without the sealed default`);
    }
  }
  // PHASE 379.6 (build/p3796/SPEC.md §8): RU's first launch runs at the rejoin parent, 0.122.0, where a second join
  // after Leave adopts the first join's copy and Start refuses; a checkout holding the cure's question is HEAD.
  if (ARMS.has('RU')) {
    const rp = REJOIN_PARENT === '' ? null : resolve(REJOIN_PARENT);
    const rpBundle = rp === null ? null : join(rp, 'out', 'main', 'index.js');
    const text = (rel) => {
      try {
        return rp === null ? '' : readFileSync(join(rp, rel), 'utf8');
      } catch {
        return '';
      }
    };
    if (rp === null) p.push(`P379_REJOIN_PARENT_CHECKOUT is not set. RU needs the rejoin parent (${REJOIN_SNAPSHOT}, built), where a second join after Leave adopts the first join's copy and Start refuses`);
    else if (!existsSync(rpBundle)) p.push(`${rp}/out/main/index.js is missing: build the rejoin parent checkout first`);
    else if (!existsSync(join(rp, 'node_modules', 'electron', 'dist'))) p.push(`${rp}/node_modules/electron/dist is missing: the rejoin parent has no install`);
    else {
      const newer = SOURCES.filter((s) => existsSync(join(rp, s)) && statSync(join(rp, s)).mtimeMs > statSync(rpBundle).mtimeMs);
      if (newer.length > 0) p.push(`the rejoin parent's out/ is older than ${newer.join(', ')}: build it first`);
      if (new RegExp(`\\b${REJOIN_CURE_NAME}\\b`).test(text('src/main/sharing/folder.ts'))) p.push(`${rp}/src/main/sharing/folder.ts declares ${REJOIN_CURE_NAME}, so it is HEAD, not the rejoin parent ${REJOIN_SNAPSHOT}`);
      if (!text('src/main/sharing/setup.ts').includes(RULES_NOT_WRITTEN)) p.push(`${rp}/src/main/sharing/setup.ts does not hold "${RULES_NOT_WRITTEN}", so it is not a build whose Start refuses over another share's copy (${REJOIN_SNAPSHOT})`);
    }
  }
  // PHASE 383.1 (build/p3831/SPEC.md D11): Phase 383's variable is retired, so a stale command line never runs
  // another parent in silence.
  if (process.env[RETIRED_COPY_PARENT_VAR] !== undefined) p.push(`${RETIRED_COPY_PARENT_VAR} is set, which this probe no longer reads: since Phase 383.1 CP's parent is ${COPY_PARENT_VAR} (a BUILT ${COPY_SNAPSHOT}, 383 as landed); unset ${RETIRED_COPY_PARENT_VAR}`);
  // PHASE 383 (build/p383/SPEC.md §8), RE-AIMED BY PHASE 383.1 (D11): CP runs at the copy parent, 190b90d2, 383 as
  // landed: a checkout that holds no copies.ts is not 383, and one whose setup.ts names the cure's walk is HEAD. CH
  // to CX need HEAD to hold both.
  const setupNames = (dir) => {
    try {
      return new RegExp(`\\b${COPY_CURE_NAME}\\b`).test(readFileSync(join(dir, 'src', 'main', 'sharing', 'setup.ts'), 'utf8'));
    } catch {
      return null;
    }
  };
  if (ARMS.has('CP')) {
    const cp = COPY_PARENT === '' ? null : resolve(COPY_PARENT);
    const cpBundle = cp === null ? null : join(cp, 'out', 'main', 'index.js');
    if (cp === null) p.push(`${COPY_PARENT_VAR} is not set. CP needs the copy parent (${COPY_SNAPSHOT}, built), 383 as landed, where the default adopts an open project holding the share's remote with no press`);
    else {
      // Which tree it is, asked of its sources first, whatever its build: 383 holds copies.ts, and HEAD names the cure.
      if (!existsSync(join(cp, COPY_CURE_FILE))) p.push(`${cp} holds no ${COPY_CURE_FILE}, so it is not 383, the copy parent ${COPY_SNAPSHOT}`);
      else {
        const named = setupNames(cp);
        if (named === null) p.push(`${cp}/src/main/sharing/setup.ts could not be read`);
        else if (named) p.push(`${cp}/src/main/sharing/setup.ts names ${COPY_CURE_NAME}, so it is HEAD, not the copy parent ${COPY_SNAPSHOT}`);
      }
      if (!existsSync(cpBundle)) p.push(`${cp}/out/main/index.js is missing: build the copy parent checkout first`);
      else if (!existsSync(join(cp, 'node_modules', 'electron', 'dist'))) p.push(`${cp}/node_modules/electron/dist is missing: the copy parent has no install`);
      else {
        const newer = SOURCES.filter((s) => existsSync(join(cp, s)) && statSync(join(cp, s)).mtimeMs > statSync(cpBundle).mtimeMs);
        if (newer.length > 0) p.push(`the copy parent's out/ is older than ${newer.join(', ')}: build it first`);
      }
    }
  }
  if (COPY_HEAD_ARMS.some((id) => ARMS.has(id))) {
    if (!existsSync(join(ROOT, COPY_CURE_FILE))) p.push(`${ROOT} holds no ${COPY_CURE_FILE}, so CH to CX have no phase to measure`);
    else if (setupNames(ROOT) !== true) p.push(`${ROOT}/src/main/sharing/setup.ts names no ${COPY_CURE_NAME}, so it is not Phase 383.1 and CH to CX would measure 383`);
  }
  for (const f of ['build/p318/stand-in.mjs', 'build/p337/key-recorder.mjs', 'build/p316/node-phone.mjs', 'build/p379/fixtures/parent-share.json']) if (!existsSync(join(ROOT, f))) p.push(`${f} is missing`);
  if (COPY_HEAD_ARMS.some((id) => ARMS.has(id)) || ARMS.has('CP')) {
    if (!existsSync('/bin/zsh')) p.push('/bin/zsh is missing, which runs the logging git');
    if (!existsSync('/usr/bin/git')) p.push('/usr/bin/git is missing, which the logging git hands every call to');
  }
  if (!existsSync(join(ROOT, 'node_modules', 'electron', 'dist', 'Electron.app'))) p.push('node_modules/electron/dist/Electron.app is missing');
  if (!existsSync('/usr/bin/sqlite3')) p.push("/usr/bin/sqlite3 is missing, which reads the manifest's own copy");
  if (!existsSync('/usr/bin/openssl')) p.push('/usr/bin/openssl is missing, which makes the run’s own certificate');
  if (httpBackendPath() === null) p.push('git http-backend was not found beside `git --exec-path`, which serves the code');
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`[p379] REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`[p379] preflight PASS: the parent ${resolve(PARENT)} is built and is the parent, ${ARMS.has('SP') || ARMS.has('SE') ? `the start parent ${resolve(START_PARENT)} is built and refuses Start without the sealed default, ` : ''}${ARMS.has('IP') || ARMS.has('OQ') ? `the open parent ${resolve(OPEN_PARENT)} is built and its Open does nothing for an Orchestrator join, ` : ''}${ARMS.has('RU') ? `the rejoin parent ${resolve(REJOIN_PARENT)} is built and holds no ${REJOIN_CURE_NAME}, ` : ''}${ARMS.has('CP') ? `the copy parent ${resolve(COPY_PARENT)} is built, holds ${COPY_CURE_FILE} and names no ${COPY_CURE_NAME}, ` : ''}${COPY_HEAD_ARMS.some((id) => ARMS.has(id)) ? `HEAD names ${COPY_CURE_NAME}, ` : ''}out/ is current, the stand-ins, the recording, openssl, sqlite3, git http-backend and tmux are here, and the hub reader read a scratch hub's two claims\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------

const { cdpEval, wsConnect } = await import('../cdp-client.mjs');
const { pickRendererTarget } = await import('../cdp-target.mjs');
const { AGENTS_LIST_EXPR, hiddenAgentBinaries, hiddenAgentsBesides, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict, writeHiddenAgents } = await import('../hidden-agents.mjs');
const phoneLib = await import('../p316/node-phone.mjs');
const { DEFAULT_SCENARIO, endStandinProcesses, makeStandin, preflightStandin, proxyV2Tcp4, watchForRealTailscale } = await import('../p330/tailscale-standin.mjs');
const { NAME_SERVERS_VAR, loopbackOnlyServers, makeDnsStandin } = await import('../p332/dns-standin.mjs');
const { STANDIN_PATH, hellos, readLog, readState, sendOps, writeWrappers } = await import('../p318/stand-in.mjs');
const { manifestSessions, within } = await import('../scratch-login.mjs');

const TAG = '[p379]';
const t0 = Date.now();
const load = () => loadavg().map((x) => x.toFixed(1)).join(' ');
const say = (l) => console.log(`${TAG} ${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s ${l}`);
const refuse = (why) => {
  console.error(`${TAG} REFUSED. ${why}`);
  process.exit(2);
};
/** Every command this run starts itself, so RUN can say none of them registers a scheme. */
const spawnLog = [];
const run = (cmd, args, options = {}) => {
  spawnLog.push([cmd, ...args].join(' ').slice(0, 300));
  return spawnSync(cmd, args, { encoding: 'utf8', timeout: 30_000, maxBuffer: 64 * 1024 * 1024, ...options });
};
/** Every asynchronous child this run starts (the git CGI, the folder commands), ended by pid in the `finally`. */
const children = new Set();
function startChild(cmd, args, options) {
  spawnLog.push([cmd, ...args].join(' ').slice(0, 300));
  const child = spawn(cmd, args, options);
  children.add(child);
  child.on('exit', () => children.delete(child));
  child.on('error', () => children.delete(child));
  return child;
}
const historyStat = () =>
  ['.zsh_history', '.bash_history']
    .map((n) => {
      try {
        const s = statSync(join(userInfo().homedir, n));
        return `${String(s.size)} ${String(Math.floor(s.mtimeMs / 1000))}`;
      } catch {
        return 'none';
      }
    })
    .join('|');
const HISTORY_BEFORE = historyStat();
const SOCKET = (process.env['GMUX_TMUX_SOCKET'] ?? '').trim();
if (!/^gmux-p379-/.test(SOCKET)) refuse(`"${SOCKET}" is not a gmux-p379 harness socket. Run \`npm run probe:p379\`, which wraps this file in build/harness-socket.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOMEs and the profiles.');
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('; '));
}
const HTTP_BACKEND = httpBackendPath();
const KEEP = (process.env['P379_KEEP'] ?? '') === '1';
/**
 * SEC's controls (probe:p378's review): a variable every launch of this run
 * carries, which `ps -E` must show in at least one process of the run and the
 * joiner's crash dump must hold (a launch variable is in a dump of main,
 * research-keys B), and a control canary planted in a file in each of the four
 * roots the file search walks.
 */
const PS_CONTROL = `p379-ps-control-${randomBytes(12).toString('hex')}`;
const FILE_CONTROL = secretForms(`P379ctl${randomBytes(12).toString('hex')}`);
/** The canaries: printable ASCII with no quote, backslash or leading `/`, `~` or `.` (D24). */
const CANARY_VALUES = Object.fromEntries(KEY_NAMES.map((n) => [n, `P379cv${randomBytes(20).toString('hex')}`]));
const CANARIES = KEY_NAMES.map((n) => secretForms(CANARY_VALUES[n]));
const on = (id) => ARMS.has(id);

// ---------------------------------------------------------------------------
// The scratch world
// ---------------------------------------------------------------------------

mkdirSync(join(HARNESS_DIR, 'p379'), { recursive: true });
const RUN = realpathSync(join(HARNESS_DIR, 'p379'));
const P1 = join(RUN, 'p1');
const P2 = join(RUN, 'p2');
const REC_DIR = join(P1, 'p379-rec');
const BIN = join(RUN, 'bin');
const NODE_BIN = join(RUN, 'nodebin');
const STANDIN_DIR = join(RUN, 'standin');
const PKI = join(RUN, 'pki');
const SERVED = join(RUN, 'served');
const SRC = join(RUN, 'src-p1');
const GIT_HOME = join(RUN, 'git-home');
const PRELOAD = join(RUN, 'joiner-preload.cjs');
const LAUNCH_LOGGER = join(RUN, 'launch-logger.cjs');
const COLD_LINK = join(RUN, 'cold-link.txt');
const CONTROL_FILE = 'p379-search-control.txt';
const OUT = (process.env['P379_OUT_DIR'] ?? '').trim() || join(ROOT, 'out', 'p379');
const LOGIN_PATH = `${BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
/** PHASE 383: the folder holding this run's logging git, first on a copy copy's PATH and its login shell's. */
const GIT_BIN = join(RUN, 'gitbin');
/** PHASE 383: the logging git's lines for one copy, across its launches. */
const gitLogFile = (copy) => join(RUN, `git-${copy.name}.log`);
const APP_PATH = `${BIN}:${NODE_BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const SYSTEM_DIRS = APP_PATH.split(':').filter((d) => d.startsWith('/') && !within(RUN, d));
const STAND_IN_IDS = Object.freeze(['claude', 'codex']);
const HIDDEN_IDS = hiddenAgentsBesides(STAND_IN_IDS);
const HIDDEN_BINS = hiddenAgentBinaries(HIDDEN_IDS);
const HIDDEN_PREFIX = 'p379';
/** The dotfiles a login shell reads, each holding the canaries on the owner: the one place they live. */
const DOTFILES = Object.freeze(['.profile', '.zprofile', '.zshrc', '.bashrc', '.bash_profile']);
/**
 * Each copy: its profile, HOME, short TMPDIR and TMUX_TMPDIR, socket, stand-ins. `role` decides what a launch hands
 * it (an owner or a joiner); `name` names its folders, `letter` its socket and short folder (Phase 379.1); `adopt`
 * marks an adopt copy, whose launch's census RUN counts apart (Phase 379.2).
 */
function copyOf(role, { name = role, letter = role[0], start = false, adopt = false, gitLog = false } = {}) {
  const short = mkdtempSync(`/private/var/tmp/p379${letter}-`);
  mkdirSync(join(short, 't'), { recursive: true });
  mkdirSync(join(short, 'x'), { recursive: true, mode: 0o700 });
  return {
    role,
    name,
    start,
    adopt,
    // PHASE 383: a copy whose app finds THIS run's logging git first on its PATH and its login shell's.
    gitLog,
    profile: join(RUN, `${name}-profile`),
    home: join(RUN, `${name}-home`),
    short,
    tmp: join(short, 't'),
    tmuxTmp: join(short, 'x'),
    socket: SOCKET.replace(/^gmux-p379-/, `gmux-p379${letter}-`),
    ts: null,
    dns: null
  };
}
const OWNER = copyOf('owner');
const JOINER = copyOf('joiner');
/**
 * PHASE 379.1 (build/p3791/SPEC.md §8): three more joiners, one launch each, one at a time after RM: SP at the start
 * parent, SO and SH at HEAD. Each carries the joiner's own Tailscale and DNS stand-ins (its door is never on).
 */
const START_COPIES = Object.freeze({
  SP: copyOf('joiner', { name: 'startparent', letter: 'q', start: true }),
  SO: copyOf('joiner', { name: 'skipoff', letter: 'f', start: true }),
  SH: copyOf('joiner', { name: 'handedit', letter: 'h', start: true })
});
/**
 * PHASE 379.2 (build/p3792/SPEC.md §8): two more joiners, one launch each, one at a time after SH, each HOME holding
 * this file's own clone of the project at ~/p1 before its link: `adoptparent` at the open parent (IP, OQ) and
 * `adopthead` at HEAD (IN's adopt half, OP, RJ). Each carries the joiner's own Tailscale and DNS stand-ins.
 */
const ADOPT_COPIES = Object.freeze({
  adoptparent: copyOf('joiner', { name: 'adoptparent', letter: 'b', adopt: true }),
  adopthead: copyOf('joiner', { name: 'adopthead', letter: 'a', adopt: true }),
  // PHASE 379.6 (build/p3796/SPEC.md §8): RU's copy, launched at the rejoin parent and then at HEAD over the same
  // profile; only its second launch names its socket, so only that one is a census RUN counts.
  rejoinparent: copyOf('joiner', { name: 'rejoinparent', letter: 'r', adopt: true }),
  // PHASE 383 (build/p383/SPEC.md §8): CP's copy at the copy parent, and CO to CX's at HEAD (two launches when CR
  // is asked: the first naming no socket, ended by the native Quit row, the second over the same profile naming
  // it). Each finds this run's logging git first on its PATH.
  copyparent: copyOf('joiner', { name: 'copyparent', letter: 'c', adopt: true, gitLog: true }),
  copyhead: copyOf('joiner', { name: 'copyhead', letter: 'd', adopt: true, gitLog: true })
});
const ALL_COPIES = Object.freeze([OWNER, JOINER, ...Object.values(START_COPIES), ...Object.values(ADOPT_COPIES)]);
{
  const profiles = ALL_COPIES.map((c) => c.profile);
  if (profiles.some((a) => profiles.some((b) => a !== b && b.startsWith(a)))) refuse('one profile path is a prefix of another');
}
/** The clone the second Mac makes (D18: `~/<name>` when free). */
const CLONE = join(JOINER.home, PROJECT_NAME);

const report = { checkout: ROOT, parent: resolve(PARENT), openParent: OPEN_PARENT === '' ? null : resolve(OPEN_PARENT), rejoinParent: REJOIN_PARENT === '' ? null : resolve(REJOIN_PARENT), copyParent: COPY_PARENT === '' ? null : resolve(COPY_PARENT), load: { start: load() }, arms: [], readings: {}, printed: {}, timings: {} };
let failures = 0;
let unreadable = 0;
function arm(id, reading) {
  const v = verdictOf(id, reading);
  report.readings[id] = reading;
  if (v.state === 'unreadable') return cannotRead(id, v.why);
  const ok = v.state === 'pass';
  report.arms.push({ id, ok, failed: v.failed, title: GRADERS[id].title });
  if (!ok) failures += 1;
  say(`${ok ? 'PASS' : 'FAIL'} ${id}: ${GRADERS[id].title}${ok ? '' : `; FAILED ${J(v.failed)}`}`);
}
function cannotRead(id, why) {
  unreadable += 1;
  report.arms.push({ id, ok: null, said: why });
  say(`UNREADABLE ${id}: ${why}`);
}
async function armSafely(id, body) {
  if (!on(id)) {
    report.arms.push({ id, ok: null, said: 'not run: P379_ARMS left it out' });
    return;
  }
  const started = Date.now();
  try {
    await body();
  } catch (err) {
    cannotRead(id, `the arm stopped: ${String(err?.message ?? err)}`);
  } finally {
    report.timings[id] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// Processes, read and never matched by pattern
// ---------------------------------------------------------------------------

function processTable() {
  const r = run('/bin/ps', ['-ww', '-ax', '-o', 'pid=,ppid=,command='], { timeout: 10_000 });
  const rows = new Map();
  for (const line of String(r.stdout ?? '').split('\n')) {
    const m = /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(line);
    if (m !== null) rows.set(Number(m[1]), { pid: Number(m[1]), ppid: Number(m[2]), command: m[3] });
  }
  return rows;
}
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
/** Every descendant of `root` in a process table, the root included. */
function treeOf(table, root) {
  const out = new Set([root]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const r of table.values()) if (!out.has(r.pid) && out.has(r.ppid)) { out.add(r.pid); grew = true; }
  }
  return out;
}

// ---------------------------------------------------------------------------
// The code, served: a CA and a leaf this run makes, a bare repository, git http-backend behind https
// ---------------------------------------------------------------------------

/** Git as this file runs it itself: HOME and GIT_CONFIG_GLOBAL in scratch, no system config, no prompt. */
const gitEnv = () => ({
  PATH: '/usr/bin:/bin:/usr/sbin:/sbin',
  HOME: GIT_HOME,
  GIT_CONFIG_GLOBAL: join(GIT_HOME, '.gitconfig'),
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_TERMINAL_PROMPT: '0',
  GIT_OPTIONAL_LOCKS: '0',
  GIT_SSL_CAINFO: join(PKI, 'ca.pem'),
  LANG: 'C'
});
function git(cwd, args, { input } = {}) {
  const r = run('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, env: gitEnv(), input, timeout: 120_000 });
  if (r.status !== 0) throw new Error(`git ${args.slice(0, 3).join(' ')} answered ${String(r.status)}: ${String(r.stderr ?? '').trim().slice(0, 200)}`);
  return String(r.stdout ?? '');
}
/**
 * Git against THIS process's own https server, which only answers while the
 * event loop runs: a `spawnSync` here blocks the loop the server answers on,
 * and the clone waits for itself until its timeout (the integrator's first run,
 * 2026-12-03: 120 s, then status null). So it is a child this file ends by pid
 * in its `finally`, and awaited.
 */
function gitServed(cwd, args, timeoutMs = 120_000) {
  return new Promise((resolveGit, rejectGit) => {
    const child = startChild('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, env: gitEnv(), stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    child.stderr.on('data', (d) => {
      if (err.length < 400) err += String(d);
    });
    const cut = setTimeout(() => child.kill('SIGKILL'), timeoutMs);
    child.on('error', (e) => {
      clearTimeout(cut);
      rejectGit(new Error(`git ${args.slice(0, 3).join(' ')} did not start: ${String(e.message).slice(0, 200)}`));
    });
    child.on('exit', (code, signal) => {
      clearTimeout(cut);
      if (code === 0) resolveGit();
      else rejectGit(new Error(`git ${args.slice(0, 3).join(' ')} answered ${String(code ?? signal)}: ${err.trim().slice(0, 200)}`));
    });
  });
}
/** Make the CA and the 127.0.0.1 leaf with LibreSSL. */
function makePki() {
  mkdirSync(PKI, { recursive: true });
  writeFileSync(join(PKI, 'leaf.cnf'), ['[req]', 'distinguished_name = dn', 'prompt = no', '[dn]', 'CN = 127.0.0.1', '[v3]', 'subjectAltName = IP:127.0.0.1', 'extendedKeyUsage = serverAuth', 'keyUsage = digitalSignature', 'basicConstraints = CA:FALSE', ''].join('\n'));
  writeFileSync(join(PKI, 'ca.cnf'), ['[req]', 'distinguished_name = dn', 'prompt = no', '[dn]', 'CN = p379 probe CA', '[v3ca]', 'basicConstraints = critical,CA:TRUE', 'keyUsage = critical,keyCertSign,cRLSign', ''].join('\n'));
  const ossl = (args) => {
    const r = run('/usr/bin/openssl', args, { cwd: PKI, env: { PATH: '/usr/bin:/bin', HOME: GIT_HOME } });
    if (r.status !== 0) throw new Error(`openssl ${args[0]} answered ${String(r.status)}: ${String(r.stderr ?? '').trim().slice(0, 200)}`);
  };
  ossl(['ecparam', '-name', 'prime256v1', '-genkey', '-noout', '-out', 'ca.key']);
  ossl(['req', '-new', '-x509', '-sha256', '-key', 'ca.key', '-days', '2', '-config', 'ca.cnf', '-extensions', 'v3ca', '-out', 'ca.pem']);
  ossl(['ecparam', '-name', 'prime256v1', '-genkey', '-noout', '-out', 'leaf.key']);
  ossl(['req', '-new', '-key', 'leaf.key', '-config', 'leaf.cnf', '-out', 'leaf.csr']);
  ossl(['x509', '-req', '-sha256', '-in', 'leaf.csr', '-CA', 'ca.pem', '-CAkey', 'ca.key', '-CAcreateserial', '-days', '2', '-extfile', 'leaf.cnf', '-extensions', 'v3', '-out', 'leaf.pem']);
}
/** The served repository: a README and six megabytes of random blobs, so the second Mac's Code row is seen running. */
function makeServedRepository() {
  mkdirSync(SRC, { recursive: true });
  mkdirSync(SERVED, { recursive: true });
  git(SRC, ['init', '-q', '-b', 'main']);
  writeFileSync(join(SRC, 'README.md'), '# Phase 379, a made-up project\n');
  mkdirSync(join(SRC, 'data'), { recursive: true });
  for (let i = 0; i < 6; i += 1) writeFileSync(join(SRC, 'data', `blob-${String(i)}.bin`), randomBytes(1_000_000));
  git(SRC, ['add', '-A']);
  git(SRC, ['-c', 'user.name=p379', '-c', 'user.email=p379@invalid', '-c', 'commit.gpgSign=false', 'commit', '-qm', 'a made-up project']);
  git(SERVED, ['clone', '-q', '--bare', SRC, 'p1.git']);
  return git(SRC, ['rev-parse', 'HEAD']).trim();
}
/** Bytes a second the CGI's answers are paced at, so a clone's progress is seen. */
const PACE_BYTES_PER_SEC = 2_000_000;
const served = { requests: 0, bytesOut: 0 };
let gitServer = null;
let SERVED_URL = null;
function serveCode() {
  return new Promise((resolveListen, rejectListen) => {
    gitServer = httpsServer({ key: readFileSync(join(PKI, 'leaf.key')), cert: readFileSync(join(PKI, 'leaf.pem')) }, (req, res) => {
      served.requests += 1;
      const url = new URL(req.url ?? '/', 'https://127.0.0.1');
      const env = {
        PATH: '/usr/bin:/bin',
        HOME: GIT_HOME,
        GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: join(GIT_HOME, '.gitconfig'),
        GIT_PROJECT_ROOT: SERVED,
        GIT_HTTP_EXPORT_ALL: '1',
        PATH_INFO: decodeURIComponent(url.pathname),
        QUERY_STRING: url.search.slice(1),
        REQUEST_METHOD: req.method ?? 'GET',
        CONTENT_TYPE: String(req.headers['content-type'] ?? ''),
        REMOTE_ADDR: '127.0.0.1',
        GATEWAY_INTERFACE: 'CGI/1.1',
        SERVER_PROTOCOL: 'HTTP/1.1',
        HTTP_CONTENT_ENCODING: String(req.headers['content-encoding'] ?? ''),
        GIT_PROTOCOL: String(req.headers['git-protocol'] ?? ''),
        ...(req.headers['content-length'] !== undefined ? { CONTENT_LENGTH: String(req.headers['content-length']) } : {})
      };
      const cgi = startChild(HTTP_BACKEND, [], { env, stdio: ['pipe', 'pipe', 'ignore'] });
      const cut = setTimeout(() => cgi.kill('SIGKILL'), 120_000);
      cgi.on('exit', () => clearTimeout(cut));
      req.pipe(cgi.stdin);
      cgi.stdin.on('error', () => undefined);
      let head = Buffer.alloc(0);
      let headerDone = false;
      let pacedUntil = Date.now();
      cgi.stdout.on('data', (chunk) => {
        if (!headerDone) {
          head = Buffer.concat([head, chunk]);
          const end = head.indexOf('\r\n\r\n');
          if (end === -1) return;
          headerDone = true;
          let statusCode = 200;
          for (const line of head.subarray(0, end).toString('latin1').split('\r\n')) {
            const i = line.indexOf(':');
            const k = line.slice(0, i).trim();
            const v = line.slice(i + 1).trim();
            if (k.toLowerCase() === 'status') statusCode = Number(v.split(' ')[0]);
            else if (k !== '') res.setHeader(k, v);
          }
          res.writeHead(statusCode);
          chunk = head.subarray(end + 4);
        }
        served.bytesOut += chunk.length;
        const now = Date.now();
        pacedUntil = Math.max(pacedUntil, now) + (chunk.length / PACE_BYTES_PER_SEC) * 1000;
        cgi.stdout.pause();
        setTimeout(() => {
          res.write(chunk);
          cgi.stdout.resume();
        }, pacedUntil - now);
      });
      cgi.stdout.on('end', () => setTimeout(() => res.end(), Math.max(0, pacedUntil - Date.now()) + 5));
      res.on('close', () => {
        if (cgi.exitCode === null) cgi.kill('SIGTERM');
      });
    });
    gitServer.on('error', rejectListen);
    gitServer.listen(0, '127.0.0.1', () => {
      SERVED_URL = `https://127.0.0.1:${String(gitServer.address().port)}/p1.git`;
      resolveListen(SERVED_URL);
    });
  });
}

// ---------------------------------------------------------------------------
// The relays: the joining Macs' Funnel ingress, each from a source of its own
// ---------------------------------------------------------------------------

/** The owner's door's loopback port, from the stand-in's newest live funnel entry. */
const doorLocalPort = () => OWNER.ts?.readFunnel().at(-1)?.localPort ?? 0;
/** The phone's way in: the stand-in's own forwarder. */
const forwarderPort = () => OWNER.ts?.readFunnel().at(-1)?.forwarderPort ?? 0;
function makeRelay(source) {
  const conns = [];
  const sockets = new Set();
  let refusing = false;
  // IL's door-side count (the third fix round): every change of the number of lines THE DOOR holds, as
  // [ms, open]. A line counts from its connection until the door has closed its side.
  const doorTimeline = [];
  let doorOpen = 0;
  const doorLets = (rec) => {
    if (rec.doorClosedAt !== null) return;
    rec.doorClosedAt = Date.now();
    doorOpen -= 1;
    doorTimeline.push([rec.doorClosedAt, doorOpen]);
  };
  const relay = {
    conns,
    port: 0,
    listening: false,
    /**
     * IL (the third fix round): while set, a line opened is passed as Funnel's ingress passes it: the client's
     * half-close reaches the door as a FIN, and the door's side stays open until THE DOOR closes it; a line opened
     * while it is clear closes both sides at once, as this relay always did.
     */
    holdDoor: false,
    doorTimeline,
    doorOpenNow: () => doorOpen,
    open: () => conns.filter((x) => x.closedAt === null && !x.refused),
    /** CU: every connection cut now, and every new one refused, until `restore`. */
    cut() {
      refusing = true;
      for (const s of sockets) s.destroy();
    },
    restore() {
      refusing = false;
    },
    listen() {
      return new Promise((r) =>
        server.listen(0, '127.0.0.1', () => {
          relay.listening = true;
          r((relay.port = server.address().port));
        })
      );
    },
    close() {
      for (const s of sockets) s.destroy();
      return new Promise((r) =>
        server.close(() => {
          relay.listening = false;
          r();
        })
      );
    }
  };
  const server = netServer({ allowHalfOpen: true }, (c) => {
    const holds = relay.holdDoor;
    const rec = { at: Date.now(), up: 0, down: 0, closedAt: null, refused: false, holds, doorClosedAt: null, halfClosedAt: null };
    conns.push(rec);
    sockets.add(c);
    const target = doorLocalPort();
    if (!(target > 0) || refusing) {
      rec.refused = true;
      rec.doorClosedAt = rec.at;
      c.destroy();
      return;
    }
    doorOpen += 1;
    doorTimeline.push([rec.at, doorOpen]);
    // The client's first bytes must wait for the door's connection (probe:p378's integrator's fix).
    c.pause();
    const d = netConnect({ port: target, host: '127.0.0.1', allowHalfOpen: holds }, () => {
      d.write(proxyV2Tcp4(source, c.remotePort ?? 40_000, '100.64.0.7', target));
      c.on('data', (b) => {
        rec.up += b.length;
      });
      d.on('data', (b) => {
        rec.down += b.length;
      });
      c.pipe(d, { end: !holds });
      d.pipe(c, { end: !holds });
    });
    sockets.add(d);
    const end = () => {
      rec.closedAt ??= Date.now();
      doorLets(rec);
      c.destroy();
      d.destroy();
      sockets.delete(c);
      sockets.delete(d);
    };
    c.on('error', end);
    d.on('error', end);
    if (!holds) {
      // As this relay always did: either side's end or close ends both at once.
      c.on('end', end);
      c.on('close', end);
      d.on('close', end);
      return;
    }
    // Funnel's way: the client's FIN goes on to the door, and the door's side is let go only when the door closes it
    // (its FIN or its socket's close); the client's side is closed once the door has said its last.
    c.on('end', () => {
      rec.halfClosedAt ??= Date.now();
      if (!d.destroyed && !d.writableEnded) d.end();
    });
    c.on('close', () => {
      rec.closedAt ??= Date.now();
      sockets.delete(c);
      if (!d.destroyed && !d.writableEnded) d.end();
    });
    d.on('end', () => {
      doorLets(rec);
      if (!c.destroyed && !c.writableEnded) c.end();
    });
    d.on('close', () => {
      doorLets(rec);
      sockets.delete(d);
      c.destroy();
    });
  });
  return relay;
}
const joinerRelay = makeRelay(JOINER_SOURCE);
const sessionsRelay = makeRelay(SESSIONS_SOURCE);

// ---------------------------------------------------------------------------
// The joining Mac's preload, and the wrapper's launch logger, written at run time
// ---------------------------------------------------------------------------

const PRELOAD_TEXT = String.raw`'use strict';
// probe:p379's joiner preload (build/p379/probe-p379.mjs). Not Tortie: loaded into the JOINING copy's main by
// NODE_OPTIONS before main's own code, it records what main does and emits this run's cold link. It changes
// nothing Tortie decides; it replaces only the protocol-client calls (never run for real) and the clipboard, and
// it starts Crashpad with ignoreSystemCrashHandler, so the one crash SEC makes leaves a dump in this copy's own
// profile and nothing under the person's ~/Library/Logs/DiagnosticReports.
if (process.type === 'browser') {
  const rec = (globalThis.__p379j = { t0: Date.now(), focus: [], dns: [], net: [], http: [], protocol: [], clip: [], errors: [], cold: null, crash: null, ipc: { counts: {}, answers: [], bytes: 0, over: false, starts: [] } });
  const now = () => Date.now();
  let installed = false;
  const Module = require('node:module');
  const require0 = Module.prototype.require;
  Module.prototype.require = function (id) {
    const m = require0.apply(this, arguments);
    if (!installed && id === 'electron') install(m);
    return m;
  };
  setImmediate(() => {
    if (installed) return;
    try { install(require('electron')); } catch (e) { rec.errors.push('electron never reached the preload: ' + String(e && e.message || e)); }
  });
  function install(electron) {
  if (installed) return;
  installed = true;
  try {
    const fs = require('node:fs');
    const { app, ipcMain, clipboard, crashReporter } = electron;
    try {
      if (crashReporter && typeof crashReporter.start === 'function') {
        const start0 = crashReporter.start.bind(crashReporter);
        crashReporter.start = (opts) => { rec.crash = { started: true, at: now() }; return start0(Object.assign({}, opts || {}, { ignoreSystemCrashHandler: true })); };
      }
    } catch (e) { rec.errors.push('crashReporter could not be wrapped: ' + String(e && e.message)); }
    const focus0 = app.focus.bind(app);
    app.focus = (opts) => { rec.focus.push({ at: now(), steal: !!(opts && opts.steal) }); return focus0(opts); };
    for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: now(), m, scheme: String(a[0]) }); return false; };
    const PASTE = process.env.P379_PASTE_TEXT || 'p379 paste';
    for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: now(), m }); return m === 'readText' ? PASTE : m === 'availableFormats' ? ['text/plain'] : m === 'has' ? false : m === 'readImage' ? electron.nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
    for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: now(), m }); };
    const dns = require('node:dns');
    for (const m of ['lookup', 'resolve', 'resolve4', 'resolve6', 'resolveAny', 'lookupService']) { const f = dns[m]; if (typeof f === 'function') dns[m] = function (...a) { rec.dns.push({ at: now(), m, host: String(a[0]) }); return f.apply(this, a); }; }
    for (const m of ['lookup', 'resolve', 'resolve4', 'resolve6']) { const f = dns.promises[m]; if (typeof f === 'function') dns.promises[m] = function (...a) { rec.dns.push({ at: now(), m: 'promises.' + m, host: String(a[0]) }); return f.apply(this, a); }; }
    const net = require('node:net');
    const connect0 = net.Socket.prototype.connect;
    net.Socket.prototype.connect = function (...a) {
      try { const o = Array.isArray(a[0]) ? a[0][0] : a[0] !== null && typeof a[0] === 'object' ? a[0] : { port: a[0], host: a[1] }; if (o && o.path === undefined) rec.net.push({ at: now(), host: String(o.host === undefined ? '' : o.host), port: Number(o.port || 0) }); } catch (e) { rec.errors.push('net ' + String(e && e.message)); }
      return connect0.apply(this, a);
    };
    const http = require('node:http');
    const add0 = http.Agent.prototype.addRequest;
    http.Agent.prototype.addRequest = function (req, options) { try { rec.http.push({ at: now(), method: String(req.method), path: String(req.path).split('?')[0], port: Number((options && options.port) || 0) }); } catch (e) { rec.errors.push('http ' + String(e && e.message)); } return add0.call(this, req, options); };
    const handle0 = ipcMain.handle.bind(ipcMain);
    ipcMain.handle = (channel, fn) => handle0(channel, async (...a) => {
      rec.ipc.counts[channel] = (rec.ipc.counts[channel] || 0) + 1;
      // PHASE 379.1: each Start press's lineRead (a string, null, or absent) and no other field of its request.
      if (channel === 'sharing:start') {
        try {
          const input = a[1];
          const has = input !== null && typeof input === 'object' && Object.prototype.hasOwnProperty.call(input, 'lineRead');
          const v = has ? input.lineRead : undefined;
          rec.ipc.starts.push(!has ? { absent: true } : typeof v === 'string' || v === null ? { lineRead: v } : { lineRead: { type: typeof v } });
        } catch (e) { rec.errors.push('start ' + String(e && e.message)); }
      }
      const started = now();
      const value = await fn(...a);
      try {
        const text = JSON.stringify(value === undefined ? null : value) || 'null';
        if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch: channel, at: started, done: now(), text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true;
      } catch (e) { rec.ipc.over = true; }
      return value;
    });
    const file = process.env.P379_COLD_LINK_FILE;
    delete process.env.P379_COLD_LINK_FILE;
    if (typeof file === 'string' && file !== '') {
      let link = null;
      try { link = fs.readFileSync(file, 'utf8').trim(); } catch (e) { rec.errors.push('the cold link could not be read'); }
      try { fs.rmSync(file, { force: true }); } catch (e) { rec.errors.push('the cold link file could not be removed'); }
      if (link) {
        const emit = (how) => {
          if (rec.cold !== null || link === null) return;
          const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } };
          const listeners = app.listenerCount('open-url');
          const ready = app.isReady();
          try { app.emit('open-url', ev, link); } catch (e) { rec.errors.push('open-url threw ' + String(e && e.message)); }
          rec.cold = { emitted: true, how, readyAtEmit: ready, listeners, prevented: ev.defaultPrevented, at: now() };
          link = null;
        };
        if (app.listenerCount('open-url') > 0) emit('after will-finish-launching');
        else app.on('will-finish-launching', () => process.nextTick(() => { if (app.listenerCount('open-url') > 0) emit('will-finish-launching'); else rec.cold = { emitted: false, how: 'no open-url listener after will-finish-launching', readyAtEmit: app.isReady(), listeners: 0, prevented: false, at: now() }; }));
      }
    }
  } catch (err) { rec.errors.push('the preload stopped: ' + String(err && err.message || err)); }
  }
}
`;

/**
 * THE WRAPPER'S LAUNCH LOGGER: run by this file's `claude` wrapper before it
 * execs the stand-in, it writes one JSON line holding the wrapper's own pid,
 * its parent's, its folder, its argv and the NAMES of its environment, never a
 * value, so ST reads the skip flag and the canaries' names from the agent's own
 * side of the launch.
 */
const LAUNCH_LOGGER_TEXT = String.raw`'use strict';
// probe:p379 (build/p379/probe-p379.mjs). Not Claude Code: a line of what the claude wrapper was launched with.
const fs = require('node:fs');
const [, , dir, pid, ppid, ...argv] = process.argv;
const line = JSON.stringify({ pid: Number(pid), ppid: Number(ppid), cwd: process.cwd(), argv, envNames: Object.keys(process.env).sort(), at: Date.now() });
fs.appendFileSync(require('node:path').join(dir, 'launch-' + pid + '.jsonl'), line + '\n', { mode: 0o600 });
`;


// ---------------------------------------------------------------------------
// The two copies, each over its renderer and its main inspector
// ---------------------------------------------------------------------------

const INHERITED = Object.fromEntries(
  [...Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_|CODEX_|NODE_OPTIONS$|GIT_)/.test(n)), 'TERM_SESSION_ID', 'TERM_PROGRAM', 'NVM_BIN', 'BUN_INSTALL', 'SSH_AUTH_SOCK'].map((n) => [n, undefined])
);
// `LOAD`, how a copy's main is asked for a module, is declared above the self-test (Phase 379.2), which drives
// main's window recorder over a fake electron with it.
/**
 * THE INTEGRATOR (2026-12-03): the team section is drawn in the session DOCK,
 * the right-hand list (build/p379/SPEC.md D16, D17, §5.12), and a fresh
 * profile draws its sessions ON TOP, where no dock is mounted: the first run
 * read no dock on either copy (TT `{ owner: null, joiner: null }`). So a copy
 * whose team is read first moves its sessions to the right through the View
 * menu's own radio, clicked in main, as a person would.
 */
const DOCK_RIGHT = `(() => { const item = ${LOAD}('electron').Menu.getApplicationMenu()?.getMenuItemById('view-sessions-right'); if (!item) return false; item.click(); return true; })()`;
/**
 * His sealed releases, opened in his main (the safeStorage layer). Read for
 * SEC BEFORE RM, because Remove drops the release by design (D25): the first
 * run read it after RM and found none.
 */
const HIS_RELEASE_EXPR = `(() => { const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const { app, safeStorage } = r('electron'); const dir = path.join(app.getPath('userData'), 'gmux', 'sharing', 'released'); let names = []; try { names = fs.readdirSync(dir).filter((n) => n.endsWith('.json')); } catch (e) { return JSON.stringify({ opened: false }); } const out = []; for (const n of names) { try { const o = JSON.parse(fs.readFileSync(path.join(dir, n), 'utf8')); const t = safeStorage.decryptString(Buffer.from(String(o.sealed), 'base64')); const P = 'gmux-share-released-v1:'; if (!t.startsWith(P)) continue; out.push(JSON.parse(t.slice(P.length))); } catch (e) { } } return JSON.stringify({ opened: out.length > 0, records: out }); })()`;

async function targetsOf(copy) {
  let port = 0;
  try {
    port = Number(readFileSync(join(copy.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
  } catch {
    port = 0;
  }
  if (!(port > 0)) return [];
  return (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
}
async function attachRenderer(copy, ready, timeoutMs = 150_000) {
  const started = Date.now();
  let why = 'no DevToolsActivePort yet';
  for (;;) {
    try {
      const picked = pickRendererTarget(await targetsOf(copy));
      if (picked.target !== null) {
        const cdp = await wsConnect(picked.target.webSocketDebuggerUrl);
        await cdp.call('Runtime.enable');
        for (let i = 0; i < 200; i += 1) {
          if ((await cdpEval(cdp, ready, 10_000)) === true) return cdp;
          await sleep(300);
        }
        cdp.close();
        throw new Error(`the window never armed ${ready}`);
      }
      why = picked.why;
    } catch (err) {
      why = String(err?.message ?? err);
    }
    if (Date.now() - started > timeoutMs) throw new Error(`no app window: ${why}`);
    await sleep(300);
  }
}
/** The Settings window of a copy, opened from its main window and attached (probe:p3331's way). */
async function attachSettings(k, timeoutMs = 30_000) {
  await value(k, 'window.gmux.openSettings().then(() => true)');
  const started = Date.now();
  for (;;) {
    const t = (await targetsOf(k.copy)).find((x) => x.type === 'page' && /\/renderer\/settings\/index\.html/.test(String(x.url)) && typeof x.webSocketDebuggerUrl === 'string');
    if (t !== undefined) {
      const cdp = await wsConnect(t.webSocketDebuggerUrl);
      await cdp.call('Runtime.enable');
      return cdp;
    }
    if (Date.now() - started > timeoutMs) throw new Error('no Settings window');
    await sleep(300);
  }
}
async function attachInspector(handle) {
  for (let i = 0; i < 150; i += 1) {
    const m = /Debugger listening on (ws:\/\/127\.0\.0\.1:\d+\/[0-9a-f-]+)/i.exec(handle.text());
    if (m !== null) return wsConnect(m[1]);
    await sleep(200);
  }
  throw new Error("main's inspector never appeared");
}
/** One expression in a copy's main, through its inspector. */
async function mev(k, expr, ms = 30_000) {
  const r = await k.main.call('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, includeCommandLineAPI: true }, ms);
  if (r.error || r.result?.exceptionDetails) throw new Error(`main refused: ${J(r.error ?? r.result.exceptionDetails).slice(0, 300)}`);
  return r.result?.result?.value;
}
/** One expression in a window, its answer JSON or an error. */
async function revOn(cdp, expr, ms = 180_000) {
  return JSON.parse(await cdpEval(cdp, `(async () => { try { const v = await (${expr}); return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`, ms));
}
const rev = (k, expr, ms) => revOn(k.cdp, expr, ms);
async function value(k, expr, ms) {
  const got = await rev(k, expr, ms);
  if (!got.ok) throw new Error(`the window refused ${expr.slice(0, 80)}: ${got.error}`);
  return got.value;
}
const pocket = (k, method, arg) => rev(k, arg === undefined ? `window.gmux.pocket[${J(method)}]()` : `window.gmux.pocket[${J(method)}](${J(arg)})`);
const sharing = (k, method, ...args) => rev(k, `window.gmux.sharing[${J(method)}](${args.map((a) => J(a)).join(', ')})`);
async function status(k) {
  const got = await pocket(k, 'status');
  return got.ok ? got.value : null;
}
async function waitStatus(k, test, ms) {
  const started = Date.now();
  let last = null;
  for (;;) {
    last = await status(k);
    if (last !== null && test(last)) return { ok: true, status: last };
    if (Date.now() - started >= ms) return { ok: false, status: last };
    await sleep(300);
  }
}
async function waitFor(test, ms, every = 300) {
  const started = Date.now();
  for (;;) {
    const v = await test();
    if (v) return v;
    if (Date.now() - started >= ms) return null;
    await sleep(every);
  }
}
async function sessions(k) {
  const got = await rev(k, 'window.gmux.sessions.list().then((l) => l.map((s) => ({ id: s.id, name: s.name, status: s.status, agent: s.agent, projectPath: s.projectPath, cwd: s.cwd, machine: s.machine ? { id: s.machine.id, team: s.machine.shared ? s.machine.shared.team ?? null : null } : null })))');
  return got.ok ? got.value : [];
}

/** THE PAGE KIT: a session's terminal found through React's own fibers, its rows, the modals, the toasts, the team and the sheets. */
const KIT = String.raw`(() => {
  if (window.__p379k) return true;
  const isTerm = (c) => c && typeof c === 'object' && c.buffer && typeof c.write === 'function' && typeof c.rows === 'number' && typeof c.cols === 'number';
  const fiberTerm = (el) => {
    for (let node = el; node; node = node.parentElement) {
      const key = Object.keys(node).find((k) => k.startsWith('__reactFiber$'));
      if (!key) continue;
      let f = node[key];
      for (let depth = 0; f && depth < 80; depth += 1, f = f.return) {
        let h = f.memoizedState, n = 0;
        while (h && typeof h === 'object' && n < 400) {
          const ms = h.memoizedState;
          if (isTerm(ms)) return ms;
          if (ms && typeof ms === 'object' && 'current' in ms && isTerm(ms.current)) return ms.current;
          h = h.next; n += 1;
        }
        if (f.stateNode && isTerm(f.stateNode.term)) return f.stateNode.term;
      }
    }
    return null;
  };
  const seen = (x) => x && x.getBoundingClientRect().width > 0;
  const xtermFor = (sid) => {
    const xs = [...document.querySelectorAll('.xterm')].filter(seen);
    for (const x of xs) { let a = x; while (a && !(a.dataset && a.dataset.sessionId)) a = a.parentElement; if (a && a.dataset.sessionId === sid) return x; }
    return xs.length === 1 ? xs[0] : null;
  };
  const termOf = (sid) => { const x = xtermFor(sid); return x ? fiberTerm(x) : null; };
  const view = (t, y) => t.buffer.active.getLine(t.buffer.active.viewportY + y);
  const modal = (title) => [...document.querySelectorAll('.modal, [role="dialog"], dialog')].find((m) => seen(m) && (m.innerText || '').includes(title)) || null;
  const button = (m, label) => (m ? [...m.querySelectorAll('button')].find((b) => (b.innerText || '').trim() === label) : null) || null;
  const flat = (t) => String(t || '').replace(/\s+/g, ' ').trim();
  // PHASE 383 (CO to CX): the one button Into's row (the join sheet) or the Code row (the setup sheet) draws.
  const copyButtonOf = (where) => {
    if (where === 'into') {
      const m = [...document.querySelectorAll('[data-sharing-sheet="join"]')].find(seen);
      const row = m ? [...m.querySelectorAll('dl.sharing-rows > .sharing-row')].find((r) => flat((r.querySelector('dt') || {}).innerText) === ${J(ROW_INTO_WORD)}) : null;
      return row ? row.querySelector('dd button') : null;
    }
    const m = [...document.querySelectorAll('[data-sharing-sheet="setup"]')].find(seen);
    const r = m ? m.querySelector('[data-setup-row="code"]') : null;
    return r ? r.querySelector('button') : null;
  };
  window.__p379k = {
    found: (sid) => termOf(sid) !== null,
    rows: (sid) => { const t = termOf(sid); if (!t) return null; const rows = []; for (let y = 0; y < t.rows; y += 1) { const l = view(t, y); rows.push(l ? l.translateToString(true, 0, t.cols) : ''); } return { rows, cols: t.cols, nrows: t.rows, viewportY: t.buffer.active.viewportY, baseY: t.buffer.active.baseY }; },
    focus: (sid) => { const t = termOf(sid); if (!t) return false; t.focus(); const a = document.activeElement; return !!a && a.classList.contains('xterm-helper-textarea') && xtermFor(sid) !== null && xtermFor(sid).contains(a); },
    modal: (title) => { const m = modal(title); if (!m) return null; return { text: m.innerText || '', inputs: [...m.querySelectorAll('input, textarea')].map((i) => ({ value: i.value, readOnly: i.readOnly })), buttons: [...m.querySelectorAll('button')].filter((b) => b.getAttribute('data-sharing-press') !== 'copy').map((b) => ({ text: (b.innerText || '').trim(), disabled: b.disabled, submit: b.type === 'submit', autofocus: b.autofocus === true })) }; },
    press: (title, label) => { const b = button(modal(title), label); if (!b || b.disabled) return false; b.click(); return true; },
    focusIn: (title) => { const m = modal(title); if (!m) return false; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.focus(); return document.activeElement === m; },
    modes: () => [...document.querySelectorAll('[data-sharing-mode]')].filter(seen).map((b) => ({ mode: b.getAttribute('data-sharing-mode'), on: b.getAttribute('aria-checked') === 'true' || b.classList.contains('on') })),
    mode: (one) => { const b = [...document.querySelectorAll('[data-sharing-mode]')].find((x) => seen(x) && x.getAttribute('data-sharing-mode') === one); if (!b) return false; b.click(); return true; },
    folderStep: () => { const s = [...document.querySelectorAll('[data-sharing-step="folder"]')].find(seen); if (!s) return null; const st = s.querySelector('.phone-step-state'); return { done: s.getAttribute('data-done') === 'true', text: flat(st ? st.innerText : '') }; },
    sheet: (kind) => { const m = [...document.querySelectorAll('[data-sharing-sheet="' + kind + '"]')].find(seen); if (!m) return null; const one = (root, sel) => { const e = root.querySelector(sel); return e ? flat(e.innerText) : null; }; return { face: m.getAttribute('data-setup-face'), title: flat((m.querySelector('.modal-title') || {}).innerText), text: m.innerText || '', line: one(m, '[data-setup-line]'), refusal: one(m, '[data-setup-refusal]'), mark: m.__p379mark === undefined ? null : m.__p379mark, rows: [...m.querySelectorAll('[data-setup-row]')].map((r) => ({ id: r.getAttribute('data-setup-row'), state: r.getAttribute('data-state'), text: flat(r.innerText), label: one(r, '.phone-step-title'), detail: one(r, '.phone-step-state') || '', sub: one(r, '.phone-step-body .phone-line') })), files: [...m.querySelectorAll('[data-rule-file]')].map((f) => f.getAttribute('data-rule-file')), names: [...m.querySelectorAll('[data-rule-name]')].map((n) => n.getAttribute('data-rule-name')), buttons: [...m.querySelectorAll('button')].filter((b) => b.getAttribute('data-sharing-press') !== 'copy').map((b) => ({ text: (b.innerText || '').trim(), disabled: b.disabled, submit: b.type === 'submit', autofocus: b.autofocus === true, press: b.getAttribute('data-sharing-press'), primary: b.classList.contains('btn-primary') })) }; },
    // PHASE 379.1 (SO): a mark on the sheet's own element, which a sheet closed and drawn again does not carry.
    markSheet: (kind) => { const m = [...document.querySelectorAll('[data-sharing-sheet="' + kind + '"]')].find(seen); if (!m) return null; window.__p379seq = (window.__p379seq || 0) + 1; m.__p379mark = window.__p379seq; return m.__p379mark; },
    pressIn: (kind, press) => { const m = [...document.querySelectorAll('[data-sharing-sheet="' + kind + '"]')].find(seen); const b = m ? m.querySelector('[data-sharing-press="' + press + '"]') : null; if (!b || b.disabled) return false; b.click(); return true; },
    dismissOthers: (text) => { let n = 0; for (const t of [...document.querySelectorAll('.toast')]) { if (((t.querySelector('.toast-text') || {}).innerText || '').trim() === text) continue; const d = t.querySelector('button.icon-btn[aria-label="Dismiss"]'); if (d) { d.click(); n += 1; } } return n; },
    toasts: () => [...document.querySelectorAll('.toast')].map((t) => ({ text: ((t.querySelector('.toast-text') || {}).innerText || '').trim(), actions: [...t.querySelectorAll('button.btn-text')].map((b) => (b.innerText || '').trim()) })),
    toastAction: (text, label) => { const t = [...document.querySelectorAll('.toast')].find((x) => ((x.querySelector('.toast-text') || {}).innerText || '').trim() === text); const b = t ? [...t.querySelectorAll('button.btn-text')].find((x) => (x.innerText || '').trim() === label) : null; if (!b) return false; b.click(); return true; },
    bodyText: () => document.body.innerText || '',
    activateTab: (projectId) => { const all = [...document.querySelectorAll('[data-project-id]')].filter((x) => x.getAttribute('data-project-id') === projectId); const tab = all.map((w) => w.querySelector('.ptab')).find(seen); if (tab) { tab.click(); return true; } const row = all.find(seen); if (!row) return false; (row.querySelector('button') || row).click(); return true; },
    team: () => { const slot = [...document.querySelectorAll('[data-slot="team"]')].find(seen); if (!slot) return null; const mac = slot.querySelector('[data-team-section="mac"]'); const phases = slot.querySelector('[data-team-section="phases"]'); const count = (t) => (t || '').split(/\s+/).filter((w) => w !== '').length; const data = [...slot.querySelectorAll('[data-session-id], [data-team-claim]')].reduce((n, x) => n + count(x.innerText), 0); return { folder: slot.getAttribute('data-team-folder'), words: count(slot.innerText), chrome: count(slot.innerText) - data, mac: mac ? { label: mac.getAttribute('aria-label'), rows: [...mac.querySelectorAll('[data-session-id]')].map((r) => flat((r.querySelector('.srow-name') || r).innerText)), ids: [...mac.querySelectorAll('[data-session-id]')].map((r) => r.getAttribute('data-session-id')), setup: flat((mac.querySelector('[data-team-row="setup"]') || {}).innerText) } : null, phases: phases ? { claims: [...phases.querySelectorAll('[data-team-claim]')].map((c) => ({ key: c.getAttribute('data-team-claim'), text: flat(c.innerText) })), release: flat((phases.querySelector('[data-team-row="release"]') || {}).innerText) } : null }; },
    strip: (cands) => { const txt = document.body.innerText || ''; for (const s of cands) if (txt.includes(s)) return s; return null; },
    // PHASE 379.2 (IN, IP, RJ): the join sheet's Into row, found by its <dt>: its <dd>'s drawn text and its hover.
    intoRow: () => { const m = [...document.querySelectorAll('[data-sharing-sheet="join"]')].find(seen); if (!m) return null; const row = [...m.querySelectorAll('dl.sharing-rows > .sharing-row')].find((r) => flat((r.querySelector('dt') || {}).innerText) === ${J(ROW_INTO_WORD)}); const dd = row ? row.querySelector('dd') : null; return { found: dd !== null, value: dd ? flat(dd.innerText) : null, title: dd ? dd.getAttribute('title') : null }; },
    // PHASE 383: the copy button's words, and a click on it (a press opens the native menu through main).
    copyButton: (where) => { const b = copyButtonOf(where); return b ? { text: flat(b.innerText), disabled: b.disabled === true, title: b.getAttribute('title') } : null; },
    pressCopy: (where) => { const b = copyButtonOf(where); if (!b || b.disabled) return false; b.click(); return true; }
  };
  return true;
})()`;
const kitOn = async (cdp) => {
  if ((await cdpEval(cdp, KIT, 20_000)) !== true) throw new Error('the page kit did not install');
};
const kv = async (k, call, ms) => {
  await kitOn(k.cdp);
  return value(k, `window.__p379k.${call}`, ms);
};

/** Real key events on a copy's window (CDP Input), the way a key reaches xterm's textarea. */
async function press(k, { key, code, vk, text, modifiers = 0 }) {
  const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers };
  await k.cdp.call('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...base, ...(text ? { text, unmodifiedText: text } : {}) });
  await k.cdp.call('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
const keyOf = (ch) => {
  if (/^[a-z]$/.test(ch)) return { key: ch, code: `Key${ch.toUpperCase()}`, vk: ch.toUpperCase().charCodeAt(0), text: ch };
  if (/^[0-9]$/.test(ch)) return { key: ch, code: `Digit${ch}`, vk: ch.charCodeAt(0), text: ch };
  if (ch === ' ') return { key: ' ', code: 'Space', vk: 32, text: ' ' };
  if (ch === '\r') return { key: 'Enter', code: 'Enter', vk: 13, text: '\r' };
  return { key: ch, code: '', vk: 0, text: ch };
};
async function typeText(k, text, gapMs = 15) {
  for (const ch of text) {
    await press(k, keyOf(ch));
    if (gapMs > 0) await sleep(gapMs);
  }
}

// ---------------------------------------------------------------------------
// tmux, read by this file's own clients with -u, each copy on its own socket
// ---------------------------------------------------------------------------

const tmuxBins = new Map();
function tmuxBin(copy) {
  if (tmuxBins.has(copy.name)) return tmuxBins.get(copy.name);
  const env = { ...process.env, TMUX_TMPDIR: copy.tmuxTmp };
  const pid = Number(String(run('tmux', ['-L', copy.socket, 'display-message', '-p', '#{pid}'], { env, timeout: 10_000 }).stdout ?? '').trim());
  let bin = 'tmux';
  if (pid > 1) {
    const command = String(run('/bin/ps', ['-p', String(pid), '-o', 'command='], { timeout: 10_000 }).stdout ?? '').trim();
    const b = command.split(/\s+/)[0] ?? '';
    if (b.startsWith('/') && existsSync(b)) bin = b;
  }
  if (bin !== 'tmux') tmuxBins.set(copy.name, bin);
  return bin;
}
const tmuxOut = (copy, ...args) => {
  const r = run(tmuxBin(copy), ['-u', '-L', copy.socket, ...args], { env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp }, timeout: 10_000 });
  return r.status === 0 ? String(r.stdout ?? '') : null;
};
function tmuxIdOf(copy, sessionId) {
  for (const line of String(tmuxOut(copy, 'list-sessions', '-F', '#{session_id} #{@gmux-id}') ?? '').split('\n')) {
    const m = /^(\$\d+) (\S*)$/.exec(line.trim());
    if (m !== null && m[2] === sessionId) return m[1];
  }
  return null;
}
/** A pane's visible text as this file's own client reads it, or null. */
function captureOn(copy, sessionId, extra = []) {
  const tid = tmuxIdOf(copy, sessionId);
  if (tid === null) return null;
  const text = tmuxOut(copy, 'capture-pane', '-p', ...extra, '-t', tid);
  return text === null ? null : text.replace(/\n$/, '').split('\n');
}
const captureOf = (sessionId, extra = []) => captureOn(OWNER, sessionId, extra);
const paneFormat = (copy, sessionId, format) => {
  const tid = tmuxIdOf(copy, sessionId);
  return tid === null ? null : String(tmuxOut(copy, 'display-message', '-p', '-t', tid, format) ?? '').trim();
};

// ---------------------------------------------------------------------------
// The stand-ins
// ---------------------------------------------------------------------------

const hr = () => process.hrtime.bigint();
function standinOf(sessionId) {
  const mine = hellos(STANDIN_DIR).filter((h) => h.session === sessionId);
  mine.sort((a, b) => Number(a.at) - Number(b.at));
  return mine[mine.length - 1] ?? null;
}
const seqs = new Map();
async function tell(sessionId, ops) {
  const s = standinOf(sessionId);
  if (s === null) throw new Error(`no stand-in said hello for ${sessionId}`);
  const seq = Math.max(seqs.get(s.pid) ?? 0, Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0)) + 1;
  seqs.set(s.pid, seq);
  sendOps(STANDIN_DIR, s.pid, seq, ops);
  if ((await waitFor(() => Number(readState(STANDIN_DIR, s.pid)?.seq ?? 0) >= seq, 5_000, 25)) === null) throw new Error(`the stand-in ${String(s.pid)} never applied seq ${String(seq)}`);
  return s;
}
function logFrom(sessionId, from) {
  const s = standinOf(sessionId);
  return s === null ? null : readLog(STANDIN_DIR, s.pid).filter((l) => l.t >= BigInt(from));
}
/** The key recorder's reads, from its own log (one log, one recorder in this run). */
function recorderReads(from = 0n) {
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
  } catch {
    return null;
  }
  if (names.length !== 1) return null;
  const out = [];
  for (const line of readFileSync(join(STANDIN_DIR, names[0]), 'utf8').split('\n')) {
    try {
      const o = JSON.parse(line);
      if (typeof o.hex === 'string' && typeof o.t === 'string' && BigInt(o.t) >= BigInt(from)) out.push(o);
    } catch {
      /* a line cut by a read racing the append */
    }
  }
  return out;
}
const recorderReady = () => {
  try {
    const names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
    return names.length === 1 && readFileSync(join(STANDIN_DIR, names[0]), 'utf8').includes('"ready":true');
  } catch {
    return false;
  }
};
/** Every line the claude wrapper's launch logger wrote. */
function launches() {
  const out = [];
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR).filter((n) => /^launch-\d+\.jsonl$/.test(n));
  } catch {
    return out;
  }
  for (const n of names) {
    for (const line of readFileSync(join(STANDIN_DIR, n), 'utf8').split('\n')) {
      try {
        out.push(JSON.parse(line));
      } catch {
        /* empty or cut */
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// The folder command, run under /bin/sh in a session's folder, as an agent's own shell runs it
// ---------------------------------------------------------------------------

/**
 * `<folder>/.tortie-shared/bin/shared <args>` under /bin/sh with a scratch
 * environment: `{ out, code, ms }`. The stand-in draws screens and has no op
 * that runs a program, so this file runs the command in the session's folder
 * as an agent's own shell would (TK, RC, CU, RM); the command is POSIX sh,
 * reads files and writes one request file, and is the same bytes whoever runs
 * it (D8).
 */
function shared(folder, home, args) {
  const started = Date.now();
  return new Promise((resolveRun) => {
    const child = startChild('/bin/sh', [join(folder, '.tortie-shared', 'bin', 'shared'), ...args], { cwd: folder, env: { PATH: '/usr/bin:/bin:/usr/sbin:/sbin', HOME: home, LANG: 'C', HISTFILE: '/dev/null' }, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (b) => {
      out += b.toString('utf8');
    });
    child.stderr.on('data', () => undefined);
    const cut = setTimeout(() => child.kill('SIGKILL'), (COMMAND_WAIT_S * 2 + 10) * 1000);
    child.on('exit', (code) => {
      clearTimeout(cut);
      resolveRun({ out: out.trim(), code: code ?? -1, ms: Date.now() - started });
    });
    child.on('error', () => {
      clearTimeout(cut);
      resolveRun({ out: '', code: -1, ms: Date.now() - started });
    });
  });
}

// ---------------------------------------------------------------------------
// Files: the project's repository parts, a tree as sha256s, the hub read by this file's own git
// ---------------------------------------------------------------------------

const readOr = (path, fallback = null) => {
  try {
    return readFileSync(path);
  } catch {
    return fallback;
  }
};
/** D2's seven parts of P1's repository, each as text (status without ignored files, as a person sees it). */
function repoSnapshot(folder) {
  try {
    return {
      status: git(folder, ['status', '--porcelain=v1', '-uall']),
      refs: git(folder, ['for-each-ref', '--format=%(refname) %(objectname)']),
      stash: git(folder, ['stash', 'list']),
      index: sha(git(folder, ['ls-files', '--stage', '-z'])),
      exclude: sha(readOr(join(folder, '.git', 'info', 'exclude'), Buffer.from('absent'))),
      config: sha(readOr(join(folder, '.git', 'config'), Buffer.from('absent'))),
      worktrees: git(folder, ['worktree', 'list', '--porcelain'])
    };
  } catch (err) {
    return { error: String(err?.message ?? err) };
  }
}
/** A folder's files under `root`, path → sha256, links followed only at the top (a materialized link like `state`). */
function treeShas(root) {
  const out = {};
  let top;
  try {
    top = realpathSync(root);
  } catch {
    return null;
  }
  const walk = (dir, rel) => {
    let names = [];
    try {
      names = readdirSync(dir);
    } catch {
      return;
    }
    for (const n of names) {
      const p = join(dir, n);
      const st = lstatSync(p);
      if (st.isDirectory()) walk(p, rel === '' ? n : `${rel}/${n}`);
      else if (st.isFile()) out[rel === '' ? n : `${rel}/${n}`] = sha(readFileSync(p));
    }
  };
  walk(top, '');
  return out;
}
/** The hub's tree at its tip, path → sha256, read by this file's own git (plumbing, read only). */
function hubTree(hubPath, prefix = '') {
  const tip = git(RUN, [`--git-dir=${hubPath}`, 'rev-parse', '--verify', 'refs/heads/main^{commit}']).trim();
  const listing = git(RUN, [`--git-dir=${hubPath}`, 'ls-tree', '-r', '-z', tip]);
  const out = {};
  for (const entry of listing.split('\0')) {
    const m = /^(\d+) blob ([0-9a-f]{40})\t(.+)$/.exec(entry);
    if (m === null || !m[3].startsWith(prefix)) continue;
    const blob = run('git', [`--git-dir=${hubPath}`, 'cat-file', 'blob', m[2]], { cwd: RUN, env: gitEnv(), encoding: 'buffer' });
    out[m[3].slice(prefix.length)] = sha(blob.stdout);
  }
  return { tip, files: out };
}
/** The hub's commit count and whether it is bare. */
function hubFacts(hubPath) {
  try {
    const bare = git(RUN, [`--git-dir=${hubPath}`, 'rev-parse', '--is-bare-repository']).trim() === 'true';
    const tip = git(RUN, [`--git-dir=${hubPath}`, 'rev-parse', '--verify', 'refs/heads/main^{commit}']).trim();
    const count = Number(git(RUN, [`--git-dir=${hubPath}`, 'rev-list', '--count', tip]).trim());
    return { bare, tip, count };
  } catch (err) {
    return { bare: false, tip: null, count: 0, why: String(err?.message ?? err).slice(0, 160) };
  }
}
/**
 * THE HUB'S CLAIMS AT ITS TIP (the probe review, 2026-12-03), read by this
 * file's own git, plumbing and read only, the blobs in ONE `cat-file --batch`:
 * `{ tip, claims: key → { member, stage, since } }`, or null when the hub
 * could not be read. A take is decided by the hub (D4), so the command's own
 * answer is the client's REPORT and these refs are the TRUTH: TK and RC are
 * graded on them.
 */
export function claimsOfBatch(entries, out) {
  const claims = {};
  let at = 0;
  for (const [oid, key] of entries) {
    const nl = out.indexOf(10, at);
    if (nl === -1) return null;
    const head = out.subarray(at, nl).toString('latin1').split(' ');
    if (head[0] !== oid || head[1] !== 'blob') return null;
    const size = Number(head[2]);
    let body;
    try {
      body = JSON.parse(out.subarray(nl + 1, nl + 1 + size).toString('utf8'));
    } catch {
      return null;
    }
    claims[key] = { member: String(body?.member ?? ''), stage: String(body?.stage ?? ''), since: Number(body?.since) };
    at = nl + 1 + size + 1;
  }
  return claims;
}
function hubClaims(hubPath) {
  return hubClaimsVia(hubPath, run, gitEnv(), RUN);
}
/** D2: a folder's own member id, `<folder>/.tortie-shared/me`, 12 lowercase hex, or null. */
function memberOf(folder) {
  const b = readOr(join(folder, '.tortie-shared', 'me'));
  const t = b === null ? '' : b.toString('utf8').trim();
  return /^[0-9a-f]{12}$/.test(t) ? t : null;
}
/** A manifest read from a copy beside its WAL: user_version, the minimum, the shared projects table, every session row's sha. */
function manifestRead(path) {
  if (!existsSync(path)) return { read: false, why: 'there is no manifest' };
  const dir = mkdtempSync(join(tmpdir(), 'p379-manifest-'));
  try {
    const copy = join(dir, basename(path));
    copyFileSync(path, copy);
    for (const side of ['-wal', '-shm']) if (existsSync(`${path}${side}`)) copyFileSync(`${path}${side}`, `${copy}${side}`);
    const ask = (sql) => {
      const r = run('/usr/bin/sqlite3', ['-json', copy, sql], { timeout: 20_000 });
      if (r.status !== 0) throw new Error(`sqlite3 answered ${String(r.status)}: ${String(r.stderr ?? '').trim().slice(0, 160)}`);
      return JSON.parse(String(r.stdout ?? '').trim() || '[]');
    };
    const version = ask('PRAGMA user_version;')[0]?.user_version ?? null;
    const minimum = Number(ask("SELECT value FROM meta WHERE key = 'min_compatible_version';")[0]?.value ?? NaN);
    const table = ask("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'shared_projects';").length === 1;
    // The columns a migration could lose or rewrite, never the ones a live app moves (a status, a time).
    const rows = ask('SELECT id, name, agent, argv FROM sessions ORDER BY id;');
    return { read: true, version, minimum: Number.isFinite(minimum) ? minimum : null, table, sessions: rows.map((row) => ({ id: row.id, sha: sha(J([row.id, row.name, row.agent, row.argv])) })) };
  } catch (err) {
    return { read: false, why: String(err?.message ?? err).slice(0, 200) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
/**
 * The listening TCP sockets of an app's process tree, as `addr:port` strings, by `lsof` of the run's own pids,
 * beside the two this file's own instruments opened in it (`instruments`, the ports of `--remote-debugging-port=0`
 * and `--inspect=0`). THE PROBE REVIEW (2026-12-03): the integrator's run read three listeners at both builds,
 * 127.0.0.1 each, and two of them were these instruments, so WL compares what is LEFT once they are taken out.
 */
function listeningOf(appPid, instruments = []) {
  if (!(appPid > 1)) return { read: false, listening: [], instruments };
  const tree = [...treeOf(processTable(), appPid)];
  const r = run('/usr/sbin/lsof', ['-nP', '-a', '-iTCP', '-sTCP:LISTEN', '-Fn', '-p', tree.join(',')], { timeout: 20_000 });
  if (r.status !== 0 && String(r.stdout ?? '') === '') return { read: true, listening: [], instruments };
  const listening = String(r.stdout ?? '')
    .split('\n')
    .filter((l) => l.startsWith('n'))
    .map((l) => l.slice(1).replace(/^\[?::1\]?/, '::1').replace(/^\*/, '*'));
  return { read: true, listening: [...new Set(listening)].sort(), instruments };
}
/** The ports this file's own two instruments opened in a launch: DevTools (DevToolsActivePort) and main's inspector. */
function instrumentPortsOf(k) {
  const out = [];
  try {
    const p = Number(readFileSync(join(k.copy.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    if (Number.isInteger(p) && p > 0) out.push(p);
  } catch {
    /* no DevTools port read */
  }
  const m = /Debugger listening on ws:\/\/127\.0\.0\.1:(\d+)\//i.exec(String(k.handle?.text?.() ?? ''));
  if (m !== null) out.push(Number(m[1]));
  return out;
}

// ---------------------------------------------------------------------------
// Launches
// ---------------------------------------------------------------------------

const shims = new Set();
const apps = new Set();
const tailscalePreflights = [];
const dnsPreflights = [];
const agentsHeld = [];
const censusRead = [];
/** PHASE 379.1 (RUN): the start copies' launches that reached the helper naming their socket, each with a census of its own. */
let startLaunches = 0;
/** PHASE 379.2 (RUN): the adopt copies' launches that reached the helper naming their socket, each with a census of its own. */
let adoptLaunches = 0;
let resolvedOk = false;
let hiddenUnresolved = false;
let agentsRefused = false;
let watch = null;

export function absoluteScanDirsOf(resolveText) {
  const src = String(resolveText ?? '');
  const at0 = src.indexOf('export function extraBinDirsFor(');
  if (at0 === -1) return null;
  const end = src.indexOf('\n}\n', at0);
  return [...new Set([...src.slice(at0, end === -1 ? src.length : end).matchAll(/'(\/[^']*)'/g)].map((m) => m[1]))];
}
function shadowCopiesOf(dirs, names) {
  const copies = [];
  const unreadableDirs = [];
  for (const d of dirs) {
    let list = [];
    try {
      list = readdirSync(d);
    } catch (err) {
      if (err?.code !== 'ENOENT') unreadableDirs.push(d);
      continue;
    }
    for (const n of names) if (list.includes(n)) copies.push(join(d, n));
  }
  return { ok: copies.length === 0 && unreadableDirs.length === 0, copies, unreadable: unreadableDirs };
}

/** One launch of one copy through the helper, after the preflights, the shadow refusal and the hidden agents. */
async function launch(copy, label, checkout, body, { namesSocket = false, cold = false, crashes = false } = {}) {
  const pre = preflightStandin(copy.ts, copy.ts.binPath);
  tailscalePreflights.push(pre.ok);
  if (!pre.ok) throw new Error(`the Tailscale preflight refused the launch: ${pre.problems.join('; ')}`);
  const dnsPre = await copy.dns.preflight(copy.dns.servers);
  dnsPreflights.push(dnsPre.ok && loopbackOnlyServers(copy.dns.servers));
  if (!dnsPre.ok) throw new Error(`the DNS preflight refused the launch: ${dnsPre.problems.join('; ')}`);
  {
    let text = '';
    try {
      text = readFileSync(join(checkout, 'src', 'main', 'tmux', 'resolve.ts'), 'utf8');
    } catch {
      text = '';
    }
    const scan = absoluteScanDirsOf(text);
    const s = scan === null ? { ok: false, copies: [], unreadable: ['(extraBinDirsFor not found in the checkout)'] } : shadowCopiesOf([...scan, ...SYSTEM_DIRS], STAND_IN_IDS);
    if (!s.ok) {
      agentsRefused = true;
      throw new Error(`a copy of a stand-in's name sits where the app's scan looks (${J(s)})`);
    }
  }
  const hiddenPre = hiddenAgentsPrecheck({ checkout, prefix: HIDDEN_PREFIX, home: copy.home, userPath: `${LOGIN_PATH}:${APP_PATH}`, standIns: STAND_IN_IDS });
  if (!hiddenPre.ok) {
    agentsHeld.push(false);
    agentsRefused = true;
    throw new Error(`the hidden agents' precheck refused the launch: ${hiddenPre.said}`);
  }
  writeHiddenAgents(copy.profile, HIDDEN_PREFIX, HIDDEN_IDS);
  const env = withoutDevRenderer({
    ...INHERITED,
    HOME: copy.home,
    ZDOTDIR: copy.home,
    HISTFILE: '/dev/null',
    SHELL: '/bin/sh',
    PATH: copy.gitLog ? `${GIT_BIN}:${APP_PATH}` : APP_PATH,
    ...(copy.gitLog ? { P383_GIT_LOG: gitLogFile(copy) } : {}),
    TMPDIR: `${copy.tmp}/`,
    TMUX_TMPDIR: copy.tmuxTmp,
    GMUX_TMUX_SOCKET: copy.socket,
    GMUX_PROBES: '1',
    GMUX_LOG_FILE: '1',
    GMUX_SPECSTORY_NO_CLOUD: '1',
    GMUX_SPECSTORY_HOME: copy.home,
    GMUX_HARNESS_DIR: HARNESS_DIR,
    GMUX_TAILSCALE_BIN: copy.ts.binPath,
    [NAME_SERVERS_VAR]: copy.dns.servers,
    P379_PASTE_TEXT: PASTE_TEXT,
    P379_PS_CONTROL: PS_CONTROL,
    ...(copy.role === 'joiner' ? { GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(joinerRelay.port)}`, GIT_SSL_CAINFO: join(PKI, 'ca.pem'), NODE_OPTIONS: `--require ${PRELOAD}` } : {}),
    ...(cold ? { P379_COLD_LINK_FILE: COLD_LINK } : {})
  });
  const started = Date.now();
  // A start copy's launch that names its socket is one census more, which RUN expects whatever its body does; and
  // since Phase 379.2 an adopt copy's.
  if (namesSocket && copy.start === true) startLaunches += 1;
  if (namesSocket && copy.adopt === true) adoptLaunches += 1;
  try {
    const answer = await withElectron(
      {
        label,
        userDataDir: copy.profile,
        cwd: checkout,
        program: 'app',
        tmuxSocket: namesSocket ? copy.socket : null,
        args: ['--remote-debugging-port=0', '--inspect=0', '--use-mock-keychain', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
        env,
        graceMs: 8_000,
        ceilingMs: 3_600_000
      },
      async (handle) => {
        shims.add(handle.pid);
        const k = { copy, label, handle, cdp: null, main: null, settings: null, appPid: 0, crashed: false };
        try {
          // The owner's world is made through the session manager's drive (`window.__p293`), as probe:p378's is.
          const ready =
            copy.role === 'owner'
              ? "window.gmux !== undefined && window.gmux.sharing !== undefined && window.gmux.pocket !== undefined && typeof window.__p293 === 'object' && typeof window.__gmuxP95 === 'object'"
              : "window.gmux !== undefined && window.gmux.sharing !== undefined && window.gmux.pocket !== undefined && typeof window.__gmuxP95 === 'object'";
          k.cdp = await attachRenderer(copy, ready);
          k.appPid = handle.appPid();
          if (k.appPid > 0) apps.add(k.appPid);
          k.main = await attachInspector(handle);
          await k.cdp.call('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => null);
          const list = JSON.parse(await cdpEval(k.cdp, AGENTS_LIST_EXPR, 120_000));
          const held = hiddenAgentsScanVerdict(list, HIDDEN_IDS);
          const only = standInsOnlyVerdict(list, { standIns: STAND_IN_IDS, under: RUN });
          (report.readings.agentScans ??= []).push({ label, held: held.said, only: only.said });
          agentsHeld.push(held.ok && only.ok);
          if (!held.ok || !only.ok) {
            agentsRefused = true;
            throw new Error(`agents:list says an agent other than the stand-ins resolved: ${held.said}; ${only.said}`);
          }
          tmuxBins.delete(copy.name);
          return await body(k);
        } finally {
          if (!k.crashed) {
            k.settings?.close();
            k.main?.close();
            k.cdp?.close();
          }
        }
      }
    );
    if (namesSocket) {
      censusRead.push('no change');
      say(`${label}: the helper read his session names before and after this launch, read only, and saw no change`);
    }
    return answer;
  } catch (err) {
    const m = String(err?.message ?? err);
    if (namesSocket && / APPEARED on | WENT from /.test(m)) censusRead.push(m);
    // A launch whose app this run crashed on purpose (SEC) ends with the app gone; that is no failure of the launch.
    if (crashes && /exited|crash|signal|SIGSEGV|SIGTRAP|SIGILL|SIGBUS/i.test(m)) return undefined;
    throw err;
  } finally {
    report.timings[`launch ${label}`] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// The owner's recorders, installed through its inspector once it is up
// ---------------------------------------------------------------------------

const ownerHooks = (p1) => `(() => {
  const r = ${LOAD};
  const electron = r('electron');
  const { app, ipcMain, clipboard, webContents } = electron;
  if (globalThis.__p379o) return 'already';
  const rec = (globalThis.__p379o = { ipc: { counts: {}, answers: [], bytes: 0, over: false }, protocol: [], clip: [], git: [], realNow: Date.now });
  for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: Date.now(), m, scheme: String(a[0]) }); return false; };
  for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); return m === 'readText' ? ${J(PASTE_TEXT)} : m === 'availableFormats' ? ['text/plain'] : m === 'has' ? false : m === 'readImage' ? electron.nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
  for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); };
  // WR: every git:changed this main sends for P1, by time.
  for (const wc of webContents.getAllWebContents()) {
    const send0 = wc.send.bind(wc);
    wc.send = (ch, ...a) => { if (ch === 'git:changed' && a[0] === ${J(p1)}) rec.git.push(Date.now()); return send0(ch, ...a); };
  }
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map)) return 'no invoke map';
  const record = (ch, at, v) => { try { const text = JSON.stringify(v === undefined ? null : v) || 'null'; if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch, at, done: Date.now(), text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true; } catch (x) { rec.ipc.over = true; } };
  for (const [ch, fn] of [...map.entries()]) {
    map.set(ch, (e, ...a) => {
      rec.ipc.counts[ch] = (rec.ipc.counts[ch] || 0) + 1;
      const at = Date.now();
      const out = fn(e, ...a);
      Promise.resolve(out).then((v) => record(ch, at, v), () => undefined);
      return out;
    });
  }
  return 'ok ' + String(map.size);
})()`;
const ownerCounts = async (o) => JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p379o ? globalThis.__p379o.ipc.counts : null)'));
const joinerRec = async (j) => JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p379j ? { cold: globalThis.__p379j.cold, crash: globalThis.__p379j.crash, focus: globalThis.__p379j.focus, dns: globalThis.__p379j.dns, net: globalThis.__p379j.net, http: globalThis.__p379j.http, protocol: globalThis.__p379j.protocol, errors: globalThis.__p379j.errors, counts: globalThis.__p379j.ipc.counts, over: globalThis.__p379j.ipc.over, starts: globalThis.__p379j.ipc.starts || null } : null)'));
/** The second Mac's presses, from its own invoke recorder: Join, Start, the two Accepts and You give's Allow. */
const pressesOf = (counts) => (counts === null ? null : { join: counts['sharing:join'] ?? 0, start: counts['sharing:start'] ?? 0, acceptRules: counts['sharing:acceptRules'] ?? 0, acceptKeys: counts['sharing:acceptKeys'] ?? 0, give: counts['sharing:confirmGive'] ?? 0 });

// ---------------------------------------------------------------------------
// The sealed files, read in their own mains and answered without a secret
// ---------------------------------------------------------------------------

/** The owner's pocket store: devices and invites with their scopes and routes, no secret. */
const STORE_EXPR = `(() => {
  const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const crypto = r('crypto'); const { app, safeStorage } = r('electron');
  const file = path.join(app.getPath('userData'), 'gmux', 'pocket.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const text = safeStorage.decryptString(Buffer.from(String(raw.sealed), 'base64'));
  const PREFIX = 'gmux-pocket-store-v1:';
  if (!text.startsWith(PREFIX)) return JSON.stringify({ read: false });
  const store = JSON.parse(text.slice(PREFIX.length));
  const row = (p) => ({ id: p.id, scope: p.scope === undefined ? undefined : { ...p.scope } });
  return JSON.stringify({ read: true, phones: (store.phones || []).map(row), scopedPhones: (store.scopedPhones || []).map(row), invites: (store.invites || []).map((i) => ({ id: i.id, project: i.project, routes: i.routes, end: i.end })) });
})()`;
async function ownerStore(o) {
  try {
    return JSON.parse(await mev(o, STORE_EXPR));
  } catch (err) {
    return { read: false, why: String(err?.message ?? err) };
  }
}
/** The record file's bytes, by sha256, read here (the probe's own read of a scratch profile). */
const recordSha = () => {
  const b = readOr(join(OWNER.profile, 'gmux', 'config-confirmations.json'));
  return b === null ? null : sha(b);
};

// ---------------------------------------------------------------------------
// The phone (node-phone), and this file's Sessions joiner
// ---------------------------------------------------------------------------

let A = null;
let SJ = null;
async function pairPhone(k, label) {
  const offered = await pocket(k, 'beginPairing');
  if (!offered.ok) return { ok: false, why: offered.error.slice(0, 200) };
  const read = phoneLib.readOffer(offered.value.payload);
  if (!read.ok) return { ok: false, why: `the code does not read the phone's way: ${read.why}` };
  const phone = phoneLib.makePhone(label, read.offer.dx);
  const door = { get port() { return forwarderPort(); }, name: read.offer.host, publicPort: read.offer.port, pin: read.offer.fp };
  const paired = await phoneLib.pairThrough(door, read.offer, phone, {
    tries: 20,
    everyMs: 500,
    between: async () => {
      const sheet = await pocket(k, 'pairingState');
      if (sheet.ok && sheet.value.state === 'presented') await pocket(k, 'allowPhone', { linesRead: sheet.value.lines, hashRead: sheet.value.hash });
    }
  });
  await pocket(k, 'cancelPairing');
  if (!paired.ok) return { ok: false, why: `pairing answered ${J(paired.words)} (${paired.why})` };
  const first = await phoneLib.signedGet(phone, door, '/v1/blocked');
  return { ok: first.status === 200, why: first.status === 200 ? '' : `the first read answered ${String(first.status)}`, phone, door, fp: read.offer.fp };
}
async function ask(P, method, target, body) {
  const r = method === 'GET' ? await phoneLib.signedGet(P.phone, P.door, target) : await phoneLib.signedPost(P.phone, P.door, target, body);
  const out = { status: r.status, body: typeof r.body === 'string' ? r.body : r.body === null || r.body === undefined ? '' : String(r.body) };
  if (typeof r.error === 'string' && r.error !== '') out.error = r.error;
  return out;
}
const readTargets = (ids) => [
  ['blocked', '/v1/blocked'],
  ['sessions', '/v1/sessions'],
  ['sessions all', '/v1/sessions?show=all&group=project&sort=recent'],
  ['sessions agent=claude', '/v1/sessions?show=all&group=project&sort=recent&agent=claude'],
  ['session shell', `/v1/session?id=${encodeURIComponent(ids.shell)}`]
];
async function phoneReads(ids) {
  const reads = {};
  for (const [key, target] of readTargets(ids)) reads[key] = await ask(A, 'GET', target, null);
  return reads;
}
async function phoneAnswers(ids) {
  const reads = await phoneReads(ids);
  const scr = await phoneLib.screenRead(A.phone, A.door, ids.shell);
  const capture = captureOf(ids.shell);
  const screen = { status: scr.status, rows: rowsOfScreen(scr.answer?.screen?.lines), capture };
  const write = phoneLib.freshWriteId();
  const kk = await phoneLib.sendKeys(A.phone, A.door, ids.shell, [{ t: KEYS_TEXT }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null, write });
  const outcome = parsedOrNull(kk.body)?.outcome ?? null;
  await sleep(800);
  const after = captureOf(ids.shell);
  const keys = { status: kk.status, outcome, body: typeof kk.body === 'string' ? kk.body : '', write, captureHas: after === null ? null : after.join('\n').includes(KEYS_TEXT) };
  const tid = tmuxIdOf(OWNER, ids.shell);
  if (tid !== null) tmuxOut(OWNER, 'send-keys', '-t', tid, 'C-u');
  const unknown = {};
  for (const [key, method, target, body] of UNKNOWN_ENTRIES) unknown[key] = await ask(A, method, target, body);
  return { reads, screen, keys, unknown };
}
/** The Sessions joiner joins a link through its own relay: `{ ok, why, phone, door }`. */
async function sessionsJoin(link) {
  const phone = phoneLib.makePhone(LABEL_SESSIONS, link.dx);
  const door = { port: sessionsRelay.port, name: link.host, publicPort: link.port, pin: link.fp };
  const answer = await phoneLib.present(door, sealShare(link.ps, keysOfPhone(phone)));
  const word = phoneLib.pairAnswerOf(answer);
  if (word.state !== 'allowed') return { ok: false, state: word.state, why: `the link answered ${String(word.state)}` };
  const adopted = phoneLib.adoptCertificate(phone, word.cert);
  return { ok: adopted.ok === true, state: word.state, certKey: adopted.ok === true, phone, door };
}
/** The Sessions joiner's reads and its keys write at Read, the recorder's bytes beside it. */
async function sessionsAnswers(ids) {
  const reads = {};
  reads['sessions'] = await ask(SJ, 'GET', '/v1/sessions', null);
  reads['session std'] = await ask(SJ, 'GET', `/v1/session?id=${encodeURIComponent(ids.std)}`, null);
  const from = hr();
  const keysAtRead = await ask(SJ, 'POST', '/v1/keys', { dialog: null, keys: [{ t: 'p379sj' }], session: ids.rec, turn: FIXTURE_Q, write: FIXTURE_W });
  await sleep(800);
  const rec = recorderReads(from);
  const names = (parsedOrNull(reads['sessions'].body)?.rows ?? []).map((r) => r.name).sort();
  return { reads, keysAtRead: { status: keysAtRead.status, body: keysAtRead.body }, recorderBytes: rec === null ? null : rec.reduce((n, o) => n + o.hex.length / 2, 0), names };
}

// ---------------------------------------------------------------------------
// The world
// ---------------------------------------------------------------------------

const ids = {};
let folder = null;
async function agentSession(k, name, cwd) {
  const got = await rev(k, `window.gmux.sessions.create(${J({ name, projectPath: P1 === cwd || cwd.startsWith(`${P1}/`) ? P1 : P2, cwd, agent: 'claude' })}).then((s) => s.id)`);
  if (!got.ok || typeof got.value !== 'string') throw new Error(`${name} was not created: ${J(got)}`);
  return got.value;
}
/** Every session of the world listed and IDLE over two reads 1.5 s apart (probe:p377's). */
async function settled(k, list, ms = 90_000) {
  let last = null;
  const started = Date.now();
  while (Date.now() - started < ms) {
    const rows = (await sessions(k)).filter((s) => list.includes(s.id));
    const now = list.map((id) => rows.find((s) => s.id === id)?.status ?? 'missing');
    const idle = list.every((id, i) => (id === ids.rec ? ['idle', 'running'].includes(now[i]) : now[i] === 'idle'));
    if (idle && last !== null && J(now) === J(last)) return true;
    last = idle ? now : null;
    await sleep(1_500);
  }
  return false;
}
async function phonePoint(k, atWhat) {
  if (!(await settled(k, Object.values(ids)))) return null;
  return { at: atWhat, reads: await phoneReads(ids) };
}
/** A project's id in a window's own state, by its folder. */
async function projectIdOf(k, path) {
  const st = await value(k, 'window.__gmuxP95.state()');
  return st.projects.find((p) => p.path === path)?.id ?? null;
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

const linkSecrets = [];
let linkO = null;
let paReading = null;
let paPartial = null;
let paBridge = null;
let paManifest = null;
let h0Reads = null;
const points = [];
let joinedDevice = null;
let joinedLabel = null;
let joinId = null;
let orchId = null;
let pjListening = null;
let wrBefore;
let wrAfter;
const sec = { ipc: { owner: null, joiner: null }, ps: null, tmux: null, dump: null, sealed: { owner: null, joiner: null }, logs: null, manifests: null, ownerFirstProtocol: null, deviceKeys: null };
let standinsEnded = { ended: [], left: [] };
const HUB_ID = () => hubIdOf(P1);
const hubPath = () => join(OWNER.profile, 'gmux', 'sharing', 'hubs', `${HUB_ID()}.git`);

/** WR: N takes on his Mac's own folder, each a hub move, and the refreshes his main sent for P1 after each. */
async function refreshesPerMove(o, prefix) {
  let moves = 0;
  let refreshes = 0;
  for (let i = 0; i < WR_MOVES; i += 1) {
    const before = hubFacts(hubPath()).tip;
    const n0 = Number(await mev(o, 'globalThis.__p379o ? globalThis.__p379o.git.length : -1'));
    await shared(P1, OWNER.home, ['take', `${prefix}-${String(i)}`]);
    await sleep(2_500);
    const n1 = Number(await mev(o, 'globalThis.__p379o ? globalThis.__p379o.git.length : -1'));
    if (hubFacts(hubPath()).tip !== before) moves += 1;
    if (n0 >= 0 && n1 >= n0) refreshes += n1 - n0;
  }
  return { moves, refreshes, perMove: moves === 0 ? null : refreshes / moves };
}

// ---------------------------------------------------------------------------
// PHASE 379.1 (build/p3791/SPEC.md §8): the three start copies, one joiner and one launch each
// ---------------------------------------------------------------------------

/** What SE compares: SO's and SP's faces once the store's own write sealed Skip, and ST's and SP's argv. */
let soSealedFace = null;
let spSealedFace = null;
let stArgv = null;
let spArgv = null;
/** The protocol-client calls each start copy's main recorded, read before it quit (RUN). */
const startProtocol = [];
/** The store's own write sealing Skip all permissions for Claude Code (ST, SO, SP), and taking it off (SO). */
const SEAL_SKIP = Object.freeze({ launchDefaults: { claude: [SKIP_FLAG] }, dangerAcknowledged: [`claude ${SKIP_FLAG}`] });
const SKIP_OFF = Object.freeze({ launchDefaults: { claude: [] } });
/**
 * Claude Code's launch defaults, written by the settings store's own write (main's `settings:set` handler) asked as
 * a copy's main window asks it (a trusted sender, its main frame), so the store's own write seals a danger flag:
 * the list it answers, as JSON text.
 */
const plantClaude = (k, patch) =>
  mev(k, `(async () => { const { ipcMain, BrowserWindow } = ${LOAD}('electron'); const fn = ipcMain._invokeHandlers.get('settings:set'); if (typeof fn !== 'function') return 'no handler'; const win = BrowserWindow.getAllWindows().find((w) => !w.isDestroyed() && /\\/renderer\\/index\\.html/.test(w.webContents.getURL())); if (!win) return 'no window'; const e = { sender: win.webContents, senderFrame: win.webContents.mainFrame, processId: win.webContents.getProcessId(), frameId: win.webContents.mainFrame.routingId }; const s = await fn(e, ${J(patch)}); return JSON.stringify((s && s.launchDefaults && s.launchDefaults.claude) || null); })()`);
/** A path's real path, or the path itself. */
const realOr = (p) => {
  try {
    return realpathSync(p);
  } catch {
    return p;
  }
};
/** Start is on: the sheet's own Start, drawn and not disabled. */
const startOn = (s) => s !== null && s !== undefined && Array.isArray(s.buttons) && s.buttons.some((b) => b.press === 'start' && !b.disabled);
/** The ready face as SO, SH and SP grade it, from the kit's reading of the sheet. */
const gradedFaceOf = (s, reviewAnswered) =>
  s === null || s === undefined
    ? null
    : {
        face: s.face,
        line: s.line ?? null,
        refusal: s.refusal ?? null,
        skipSentence: String(s.text ?? '').includes(SKIP_SENTENCE),
        openLaunchDefaults: s.buttons.some((b) => b.text === OPEN_LAUNCH_DEFAULTS),
        buttons: s.buttons.map((b) => b.text),
        startShown: s.buttons.some((b) => b.press === 'start'),
        startEnabled: startOn(s),
        reviewAnswered,
        words: wordsOf(s.text)
      };
/** A face kept whole for SE: what a person reads on it, its words counted, its text not kept. */
const keptFaceOf = (s) =>
  s === null || s === undefined
    ? null
    : {
        face: s.face,
        title: s.title,
        line: s.line ?? null,
        refusal: s.refusal ?? null,
        rows: s.rows.map((r) => ({ id: r.id, state: r.state, label: r.label, detail: r.detail, sub: r.sub })),
        buttons: s.buttons.map((b) => ({ text: b.text, disabled: b.disabled === true, primary: b.primary === true, press: b.press ?? null })),
        words: wordsOf(s.text)
      };
/** The setup's rows Start needs done (D19): every row but Keys, which waits for a Send keys these Macs are never sent. */
const START_ROWS = Object.freeze(['joined', 'folder', 'remote', 'code', 'claude']);
const JOIN_TITLE = 'Join a Shared Project';

/** A copy's own invoke recorder: its presses, whether it counted this file's own asks, and each Start's lineRead. */
async function readPresses(k, reading) {
  const rec = await mev(k, 'JSON.stringify(globalThis.__p379j ? { counts: globalThis.__p379j.ipc.counts, starts: globalThis.__p379j.ipc.starts || null } : null)')
    .then((t) => JSON.parse(String(t)))
    .catch(() => null);
  reading.presses = pressesOf(rec?.counts ?? null);
  reading.ipcLive = (rec?.counts?.['sharing:joins'] ?? 0) > 0;
  reading.starts = Array.isArray(rec?.starts) ? rec.starts : null;
}

/**
 * Start, the sheet's own press, once it is on; then the session it made, its stand-in's own hello and THE launch
 * line its own wrapper wrote (tied by pid, as ST ties it). A press the sheet does not take waits for nothing.
 */
async function pressStart(k, clone, sheetNow, reading) {
  await waitFor(async () => (startOn(await sheetNow()) ? true : null), 10_000, 200);
  const local = async () => (await sessions(k)).filter((s) => s.machine === null);
  const before = (await local()).map((s) => s.id);
  reading.pressedStart = (await kv(k, "pressIn('setup', 'start')").catch(() => false)) === true;
  if (reading.pressedStart) {
    await waitFor(async () => ((await local()).some((s) => !before.includes(s.id)) ? true : null), 60_000, 500);
    await sleep(2_000);
  }
  const madeAll = (await local()).filter((s) => !before.includes(s.id));
  const one = madeAll[0] ?? null;
  reading.made = { count: madeAll.length, name: one?.name ?? null, inClone: madeAll.length === 1 && (one.cwd === clone || String(one.cwd ?? '').startsWith(`${clone}/`) || one.projectPath === clone) };
  const hello = one === null ? null : await waitFor(() => standinOf(one.id), 30_000, 250);
  const line = hello === null ? null : launches().find((x) => x.pid === Number(hello.runnerPid)) ?? null;
  const cloneReal = realOr(clone);
  reading.standin = hello === null ? null : { argv: line?.argv ?? null, inClone: line !== null && (line.cwd === cloneReal || line.cwd === clone), launchPid: line?.pid ?? null, runnerPid: Number(hello.runnerPid) };
}

/**
 * SP's own steps at the start parent, Skip off: Start off on the refusal face; the parent's own `sharing:start`
 * over its review's version and names, and 10 s in which nothing may start; Skip sealed by the store's own write
 * and the face followed; then Start.
 */
async function startParentSteps(k, jid, clone, review, sheetNow, reading) {
  reading.pressRefused = (await kv(k, "pressIn('setup', 'start')").catch(() => null)) === false;
  reading.review = { read: review !== null && typeof review?.version === 'string' };
  if (reading.review.read) {
    const local = async () => (await sessions(k)).filter((s) => s.machine === null).map((s) => s.id);
    const before = { sessions: await local(), launches: launches().length, hellos: hellos(STANDIN_DIR).length };
    const asked = await sharing(k, 'start', { joinId: jid, versionRead: review.version, namesRead: review.keyNames ?? [] });
    reading.answer = asked.ok ? asked.value : null;
    const from = Date.now();
    await sleep(START_QUIET_MS);
    const now = await local();
    reading.after = { ms: Date.now() - from, sessions: now.filter((x) => !before.sessions.includes(x)).length, launches: launches().length - before.launches, hellos: hellos(STANDIN_DIR).length - before.hellos, launchesRead: before.launches > 0 };
  }
  const from = Date.now();
  const planted = await plantClaude(k, SEAL_SKIP).catch(() => null);
  const followed = await waitFor(async () => {
    const s = await sheetNow();
    return s !== null && s.line === STARTS_LINE && s.refusal === null && startOn(s) ? s : null;
  }, 30_000, 200);
  const s = followed ?? (await sheetNow());
  const sealedOk = J(parsedOrNull(planted)) === J([SKIP_FLAG]);
  reading.sealed = {
    planted: sealedOk,
    ms: followed === null ? null : Date.now() - from,
    line: s?.line ?? null,
    refusal: s === null ? SKIP_SENTENCE : s.refusal ?? null,
    openLaunchDefaults: s === null ? null : s.buttons.some((b) => b.text === OPEN_LAUNCH_DEFAULTS),
    review: s !== null && s.buttons.some((b) => b.text === 'Review' && !b.disabled),
    startEnabled: startOn(s)
  };
  if (sealedOk) spSealedFace = keptFaceOf(s);
  await pressStart(k, clone, sheetNow, reading);
  if (sealedOk && Array.isArray(reading.standin?.argv)) spArgv = reading.standin.argv;
}

/**
 * SO's own steps at HEAD, Skip off: a mark on the sheet's own element; Skip sealed by the store's own write and the
 * line awaited on that same sheet; Skip taken off and the line awaited gone; then Start, over the face with no line.
 */
async function skipOffSteps(k, clone, sheetNow, reading) {
  const mark = await kv(k, "markSheet('setup')").catch(() => null);
  const follow = async (patch, test) => {
    const from = Date.now();
    const planted = await plantClaude(k, patch).catch(() => null);
    const got = await waitFor(async () => {
      const s = await sheetNow();
      return s !== null && test(s) ? s : null;
    }, FOLLOW_MS * 2, 100);
    return { planted, ms: got === null ? null : Date.now() - from, s: got ?? (await sheetNow()) };
  };
  const sealed = await follow(SEAL_SKIP, (s) => s.line === STARTS_LINE && startOn(s));
  const sealedOk = sealed.planted === J([SKIP_FLAG]);
  reading.sealed = { planted: sealedOk, line: sealed.s?.line ?? null, sameSheet: mark !== null && sealed.s?.mark === mark, ms: sealed.ms, startEnabled: startOn(sealed.s) };
  if (sealedOk) soSealedFace = keptFaceOf(sealed.s);
  const off = await follow(SKIP_OFF, (s) => s.face === 'ready' && s.line === null);
  // Taken off, the store answers Claude Code's list as absent (`null`), or empty; anything else did not take it off
  // (the development run against the start parent read `null` there).
  reading.off = { planted: off.planted === 'null' || off.planted === '[]', line: off.s?.line ?? null, sameSheet: mark !== null && off.s?.mark === mark, ms: off.ms };
  await pressStart(k, clone, sheetNow, reading);
}

/**
 * Inside one start copy's launch: Skip's state at launch (and, for SH, the profile's own file beside it); his link
 * as an `open-url` event in its main; Join 600 ms after the sheet drew; the setup to every row Start needs; the
 * ready face and main's setup, read; then the arm's own steps and the copy's own recorder.
 */
async function startDrive(k, id, link, reading) {
  const copy = k.copy;
  const clone = join(copy.home, PROJECT_NAME);
  await kitOn(k.cdp);
  const atLaunch = await rev(k, 'window.gmux.settingsGet().then((s) => (s && s.launchDefaults && s.launchDefaults.claude) || [])');
  const flags = atLaunch.ok && Array.isArray(atLaunch.value) ? atLaunch.value : null;
  reading.skipAtLaunch = flags === null ? null : flags.includes(SKIP_FLAG);
  if (id === 'SH') {
    const file = parsedOrNull(String(readOr(join(copy.profile, 'settings.json')) ?? ''));
    reading.settings = {
      read: flags !== null && file !== null,
      answersFlag: flags === null ? null : flags.includes(SKIP_FLAG),
      fileFlag: Array.isArray(file?.settings?.launchDefaults?.claude) && file.settings.launchDefaults.claude.includes(SKIP_FLAG),
      fileSeal: file !== null && typeof file === 'object' && Object.prototype.hasOwnProperty.call(file, 'dangerSeal')
    };
  }
  await mev(k, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link)}); return ev.defaultPrevented; })()`);
  const joinSheet = await waitFor(async () => {
    const m = await kv(k, `modal(${J(JOIN_TITLE)})`).catch(() => null);
    return m !== null && m.buttons.some((b) => b.text === 'Join' && !b.disabled) ? m : null;
  }, 30_000, 300);
  if (joinSheet === null) throw new Error('the Orchestrator join sheet never drew');
  await sleep(600);
  if ((await kv(k, `press(${J(JOIN_TITLE)}, 'Join')`)) !== true) throw new Error('the Join button could not be pressed');
  const joined = await waitFor(async () => {
    const got = await sharing(k, 'joins');
    return got.ok ? (got.value ?? []).find((x) => x.flavor === 'orchestrator') ?? null : null;
  }, 120_000, 500);
  reading.joined = joined !== null;
  if (joined === null) return;
  const jid = String(joined.id).replace(/^share:/, '');
  const setupNow = async () => (await sharing(k, 'setup', jid)).value ?? null;
  const ready = await waitFor(async () => {
    const s = await setupNow();
    return s !== null && START_ROWS.every((r) => (s.rows ?? []).some((x) => x.id === r && x.state === 'done')) ? s : null;
  }, 300_000, 500);
  reading.setupReady = ready !== null;
  if (ready === null) return;
  // The ready face: Start on once main's review answered (HEAD), or the start parent's refusal with Start off.
  const sheetNow = () => kv(k, "sheet('setup')").catch(() => null);
  const face =
    (await waitFor(async () => {
      const s = await sheetNow();
      return s !== null && s.face === 'ready' && (startOn(s) || s.refusal !== null) ? s : null;
    }, 60_000, 300)) ?? (await sheetNow());
  const review = await sharing(k, 'review', jid).then((got) => (got.ok ? got.value ?? null : null));
  const setup = await setupNow();
  reading.face = gradedFaceOf(face, review !== null);
  reading.setup = setup === null ? null : { hasLine: Object.prototype.hasOwnProperty.call(setup, 'line'), line: setup.line ?? null, hasRefusal: Object.prototype.hasOwnProperty.call(setup, 'refusal') };
  if (id === 'SP') await startParentSteps(k, jid, clone, review, sheetNow, reading);
  else if (id === 'SO') await skipOffSteps(k, clone, sheetNow, reading);
  else await pressStart(k, clone, sheetNow, reading);
  await readPresses(k, reading);
  if (id === 'SH') {
    // Printed, never graded: the store's one warn line for the flag it dropped.
    const log = readOr(join(copy.profile, 'logs', 'app.log'));
    report.printed.shWarnLines = log === null ? 'app.log was not read' : String(log).split('\n').filter((l) => l.includes('ignoring 1 setting(s) that decide what runs') && l.includes(`claude ${SKIP_FLAG}`)).length;
  }
}

/**
 * His fresh Orchestrator link of P1, made through his own channels (Share's propose and confirm): `{ link, why }`,
 * the link null with the reason when none was made; never printed, its secret kept with the run's. The start copies
 * (Phase 379.1) and the adopt copies (Phase 379.2) each have theirs from here.
 */
async function freshOrchestratorLink(o) {
  const made = await sharing(o, 'proposeShare', folder, 'orchestrator');
  const draft = made.ok ? made.value : null;
  const res = draft === null || draft.refusal ? null : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
  const link = res !== null && res.ok && typeof res.value?.link === 'string' ? res.value.link : null;
  const parsed = link === null ? null : joinLinkOf(link);
  if (parsed?.ok) linkSecrets.push(linkSecretForms(parsed.ps));
  if (parsed?.ok === true && parsed.mode === 'o' && parsed.host === OWNER_NAME) return { link, why: null };
  return { link: null, why: draft === null ? 'his Mac refused the draft' : draft.refusal ? 'the draft carried a refusal' : link === null ? 'Make link answered no link' : 'the link did not read as an Orchestrator link of his door' };
}

/**
 * One start copy (SP, SO or SH): his fresh Orchestrator link through his own channels (never printed, its secret
 * kept with the run's), the copy launched (its settings file written by hand first for SH) and driven. Its reading,
 * raw; the grader decides. The body never throws, so the helper always judges the launch's census.
 */
async function startCopy(o, id) {
  const copy = START_COPIES[id];
  const reading = { link: false };
  const fresh = await freshOrchestratorLink(o);
  const link = fresh.link;
  reading.link = link !== null;
  if (!reading.link) {
    reading.linkWhy = fresh.why;
    return reading;
  }
  if (id === 'SH') {
    mkdirSync(copy.profile, { recursive: true });
    writeFileSync(join(copy.profile, 'settings.json'), HAND_SETTINGS, { mode: 0o600 });
    reading.planted = String(readOr(join(copy.profile, 'settings.json')) ?? '') === HAND_SETTINGS;
  }
  await launch(
    copy,
    `p379-${copy.name}`,
    id === 'SP' ? resolve(START_PARENT) : ROOT,
    async (k) => {
      try {
        await startDrive(k, id, link, reading);
      } catch (err) {
        reading.stopped = String(err?.message ?? err).slice(0, 300);
      } finally {
        const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
        startProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
      }
    },
    { namesSocket: true }
  );
  return reading;
}

// ---------------------------------------------------------------------------
// PHASE 379.2 (build/p3792/SPEC.md §8): the two adopt copies, one launch each, ONE AT A TIME after SH while the owner
// runs, each HOME holding this file's own clone of the project at ~/p1 before its link
// ---------------------------------------------------------------------------

/** IN's FREE half, read on the joiner's own OJ (before Join, and once its Code row is done); undefined until then. */
let inFree;
/** The protocol-client calls each adopt copy's main recorded, read before it quit (RUN). */
const adoptProtocol = [];
/** Every folder this run planted in, or took away from, an adopt copy's HOME, and whether it is under the run's own folder (RUN). */
const plantsMade = [];
/** A member folder's marker and the shared folder it is in, as D1 names them. */
const SHARED_DIR = '.tortie-shared';
const SHARED_MARKER = '.tortie';

/** A plant's status as this file's own git reads it: every line, the ignored ones among them. */
const plantStatus = (dir) => git(dir, ['status', '--porcelain=v1', '-uall', '--ignored=matching']).split('\n').filter((l) => l !== '');

/** The protocol-client calls rejoinparent's FIRST main recorded, the launch that names no socket (RUN, Phase 379.6). */
const rejoinFirstProtocol = [];
/**
 * PHASE 379.6: `~/p1` read twice after Leave, SNAP_APART_MS apart (a second after Leave first, so the press's own
 * writes have landed): `{ leave, again, apartMs, moved }`, and the first read's rows kept for the read after Start.
 */
async function snapAfterLeave(clone) {
  await sleep(1_000);
  const one = folderSnapshot(clone);
  const at = Date.now();
  await sleep(SNAP_APART_MS + 500);
  const two = folderSnapshot(clone);
  return { snap: { leave: one.snap, again: two.snap, apartMs: Date.now() - at, moved: snapshotMoved(one.rows, two.rows) }, rows: one.rows };
}
/**
 * PHASE 379.6: the home after a re-join: the copies of the project in it (`p1` and every `p1-<n>`), whether the clone
 * engine's own folder is left, and whether `~/p1-2` is a clone whose origin is P1's https URL (this file's own git).
 */
function secondCopyOf(home) {
  let names = [];
  try {
    names = readdirSync(home);
  } catch {
    return { copies: null, tempLeft: null, origin: false };
  }
  let origin = false;
  try {
    origin = git(join(home, `${PROJECT_NAME}-2`), ['config', 'remote.origin.url']).trim() === SERVED_URL;
  } catch {
    origin = false;
  }
  const copy = new RegExp(`^${PROJECT_NAME}(?:-\\d+)?$`);
  return { copies: names.filter((n) => copy.test(n)).sort(), tempLeft: names.some((n) => n.startsWith('.tortie-clone-')), origin };
}

/**
 * THE PLANT, in a copy's HOME before its launch: `p1`, this file's own clone of the served repository (an awaited
 * child, as the run's own clone of it is, because a `spawnSync` would block the server it asks), so its origin is
 * P1's own https URL, the share's remote; and `elsewhere`, a plain folder. Its HEAD and status read by this file's
 * own git, and every path kept for RUN.
 */
async function plantAdopt(copy) {
  const clone = join(copy.home, PROJECT_NAME);
  const elsewhere = join(copy.home, ELSEWHERE);
  try {
    await gitServed(copy.home, ['clone', '-q', SERVED_URL, clone]);
    mkdirSync(elsewhere, { recursive: true });
    for (const p of [clone, elsewhere]) plantsMade.push({ copy: copy.name, inRun: within(RUN, realOr(p)) });
    return { planted: true, origin: git(clone, ['config', 'remote.origin.url']).trim() === SERVED_URL, headBefore: git(clone, ['rev-parse', 'HEAD']).trim(), statusBefore: plantStatus(clone) };
  } catch (err) {
    return { planted: false, why: String(err?.message ?? err).slice(0, 200) };
  }
}

/** A copy's own local sessions, by id. */
const localIds = async (k) => (await sessions(k)).filter((s) => s.machine === null).map((s) => s.id);
/** What a press may make, before it: the copy's local sessions and the stand-ins' launch lines. */
const madeBefore = async (k) => ({ ids: await localIds(k), launches: launches().length });
/** What was made since: sessions and stand-in launches; the launch log counts as read when it held the run's earlier launches. */
async function madeSince(k, before) {
  const now = await localIds(k);
  return { sessions: now.filter((id) => !before.ids.includes(id)).length, launches: launches().length - before.launches, launchesRead: before.launches > 0 };
}
/** The copy's own invoke recorder: how many times a channel was invoked, from any of its windows (-1 unread). */
const invokedCount = (k, channel) => mev(k, `globalThis.__p379j ? (globalThis.__p379j.ipc.counts[${J(channel)}] || 0) : -1`).then((n) => Number(n)).catch(() => -1);
const answersLength = (k) => mev(k, 'globalThis.__p379j ? globalThis.__p379j.ipc.answers.length : -1').then((n) => Number(n)).catch(() => -1);
/** What main answered each Start since an index of the copy's invoke recorder: printed beside what the sheet drew, never graded. */
const startAnswersSince = (k, from) =>
  from < 0
    ? Promise.resolve(null)
    : mev(k, `JSON.stringify(globalThis.__p379j ? globalThis.__p379j.ipc.answers.slice(${String(from)}).filter((a) => a.ch === 'sharing:start').map((a) => { try { const v = JSON.parse(a.text); return v && typeof v === 'object' ? { ok: v.ok === true, sentence: typeof v.sentence === 'string' ? v.sentence : null } : null; } catch (e) { return null; } }) : null)`)
        .then((t) => parsedOrNull(String(t)))
        .catch(() => null);
const startedHeard = (k) => value(k, STARTED_HEARD).catch(() => null);
const refusalsSeen = (k) => value(k, REFUSALS_SEEN).catch(() => null);

/** The main window's front, from the house's own drive: the active project's folder, the active session and whether the window lists it, and the toasts drawn. */
async function frontNow(k) {
  const st = await value(k, 'window.__gmuxP95.state()');
  const project = (st.projects ?? []).find((p) => p.id === st.activeProjectId) ?? null;
  const session = typeof st.activeSessionId === 'string' ? st.activeSessionId : null;
  return { project: project?.path ?? null, session, listed: session !== null && (st.sessions ?? []).some((s) => s.id === session), toasts: Array.isArray(st.toasts) ? st.toasts : [] };
}
/** The main window moved to a folder's project by the house's own drive (`__gmuxP189Open`, the open project's store action): the project it then has in front. */
async function moveTo(k, path) {
  await value(k, `window.__gmuxP189Open(${J(path)})`).catch(() => null);
  const f = await waitFor(async () => {
    const x = await frontNow(k).catch(() => null);
    return x !== null && x.project === path ? x : null;
  }, 5_000, 200);
  return { project: f?.project ?? (await frontNow(k).catch(() => null))?.project ?? null };
}

/** Settings' joined row of one join in the copy's Settings window: its open button's word and mark, and whether it has Leave; null with no row drawn. */
async function joinedRowOf(cdp, jid) {
  const sel = J(`[data-shared-join=${J(`share:${jid}`)}]`);
  const got = await revOn(cdp, `(() => { const row = document.querySelector(${sel}); if (!row || row.getBoundingClientRect().width === 0) return null; const b = row.querySelector('[data-shared-join-open]'); return { label: b ? String(b.innerText || '').trim() : null, attr: b ? b.getAttribute('data-shared-join-open') : null, disabled: b ? b.disabled === true : null, leave: [...row.querySelectorAll('button')].some((x) => String(x.innerText || '').trim() === ${J(LEAVE_WORD)}) }; })()`).catch(() => ({ ok: false }));
  return got.ok ? got.value : null;
}
/** One of that row's own buttons clicked: its open button, or the one that reads Leave. */
async function clickInRow(cdp, jid, which) {
  const sel = J(`[data-shared-join=${J(`share:${jid}`)}]`);
  const find = which === 'open' ? "row.querySelector('[data-shared-join-open]')" : `[...row.querySelectorAll('button')].find((x) => String(x.innerText || '').trim() === ${J(LEAVE_WORD)})`;
  const got = await revOn(cdp, `(() => { const row = document.querySelector(${sel}); const b = row ? ${find} : null; if (!b || b.disabled) return false; b.click(); return true; })()`).catch(() => ({ ok: false }));
  return got.ok && got.value === true;
}

/** A session ended and removed through the main window's own bridge (`sessions.kill`, then `sessions.discard`): true once the window lists it no more. */
async function endAndRemove(k, id) {
  if (typeof id !== 'string') return false;
  const killed = await rev(k, `window.gmux.sessions.kill(${J(id)})`);
  await sleep(1_500);
  const discarded = await rev(k, `window.gmux.sessions.discard(${J(id)})`);
  const gone = await waitFor(async () => ((await sessions(k)).some((s) => s.id === id) ? null : true), 20_000, 300);
  return killed.ok === true && discarded.ok === true && gone === true;
}

/** Before Join: main's arrival (a pull never empties the slot, and sends nothing) and the Into row the join sheet drew. */
async function intoReadings(k) {
  const got = await sharing(k, 'takeArrival');
  const a = got.ok && got.value !== null && typeof got.value === 'object' ? got.value : null;
  const row = await kv(k, 'intoRow()').catch(() => null);
  return {
    read: row !== null,
    arrival: a === null ? null : { flavor: a.flavor ?? null, into: a.into ?? null, hasExisting: Object.prototype.hasOwnProperty.call(a, 'intoExisting'), existing: a.intoExisting ?? null, refusal: a.refusal ?? null },
    sheet: row === null ? null : { into: row.found ? row.value : null, title: row.found ? row.title : null }
  };
}
/** The Code row as the main window's setup sheet DREW it, waited for until done; `each` runs at every read. */
async function drawnCodeRow(k, ms, each = () => undefined) {
  const row = await waitFor(async () => {
    each();
    const s = await kv(k, "sheet('setup')").catch(() => null);
    const r = s?.rows.find((x) => x.id === 'code') ?? null;
    return r !== null && r.state === 'done' && r.detail !== '' ? r : null;
  }, ms, 300);
  // PHASE 383: the line under the row (a copy's branch and changes) beside its words.
  return row === null ? { drawn: false, state: null, detail: null } : { drawn: true, state: row.state, detail: row.detail, sub: row.sub ?? null };
}

/**
 * One join over `link` at an adopt copy (IN, IP, RJ), the house's way (an `open-url` event in its main): before Join,
 * main's arrival and the drawn Into row and the sheet's words; Join 600 ms after the sheet drew, the only press; the
 * setup read to every row Start needs, the copy's home read at every read for a second folder or the clone engine's
 * temporary one; then the Code row as the setup sheet drew it. The join's id, or null. PHASE 383: `watch` names
 * more folders of the home to look for at every read (`home.seen`), and `beforeJoin`, when handed, runs after the
 * sheet is read and before Join (CK's picks, CF's choice), the Join pressed at least 900 ms after it ends.
 */
async function adoptJoin(k, link, out, { watch = [], beforeJoin = null } = {}) {
  const home = k.copy.home;
  out.home = { reads: 0, secondSeen: false, tempSeen: false, ...(watch.length > 0 ? { seen: Object.fromEntries(watch.map((n) => [n, false])) } : {}) };
  const lookHome = () => {
    let names;
    try {
      names = readdirSync(home);
    } catch {
      return;
    }
    out.home.reads += 1;
    if (names.includes(`${PROJECT_NAME}-2`)) out.home.secondSeen = true;
    for (const n of watch) if (names.includes(n)) out.home.seen[n] = true;
    if (names.some((n) => n.startsWith('.tortie-clone-'))) out.home.tempSeen = true;
  };
  const listed = await sharing(k, 'joins');
  const before = new Set((listed.ok ? listed.value ?? [] : []).map((x) => String(x.id)));
  await mev(k, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link)}); return ev.defaultPrevented; })()`);
  const sheet = await waitFor(async () => {
    const m = await kv(k, `modal(${J(JOIN_TITLE)})`).catch(() => null);
    return m !== null && m.buttons.some((b) => b.text === 'Join' && !b.disabled) ? m : null;
  }, 30_000, 300);
  out.sheetDrawn = sheet !== null;
  if (sheet === null) return null;
  const drawnAt = Date.now();
  const read = await intoReadings(k);
  out.arrival = read.arrival;
  out.sheet = read.sheet === null ? null : { ...read.sheet, words: wordsOf(sheet.text) };
  lookHome();
  let wait = 600 - (Date.now() - drawnAt);
  if (beforeJoin !== null) {
    await beforeJoin();
    lookHome();
    wait = 900;
  }
  if (wait > 0) await sleep(wait);
  if ((await kv(k, `press(${J(JOIN_TITLE)}, 'Join')`)) !== true) throw new Error('the Join button could not be pressed');
  const joined = await waitFor(async () => {
    lookHome();
    const got = await sharing(k, 'joins');
    return got.ok ? (got.value ?? []).find((x) => x.flavor === 'orchestrator' && !before.has(String(x.id))) ?? null : null;
  }, 120_000, 500);
  out.joined = joined !== null;
  if (joined === null) return null;
  const jid = String(joined.id).replace(/^share:/, '');
  out.setupRead = false;
  const ready = await waitFor(async () => {
    lookHome();
    const s = (await sharing(k, 'setup', jid)).value ?? null;
    if (s !== null) out.setupRead = true;
    return s !== null && START_ROWS.every((r) => (s.rows ?? []).some((x) => x.id === r && x.state === 'done')) ? s : null;
  }, 300_000, 500);
  out.setupReady = ready !== null;
  out.code = await drawnCodeRow(k, ready === null ? 1_000 : 15_000, lookHome);
  lookHome();
  return jid;
}

/**
 * Start, the sheet's own press (no line planted: it runs without Skip all permissions at both builds since Phase
 * 379.1), this file's listener installed first so Start's own event is its liveness: the session it made, by id.
 */
async function adoptStart(k, x) {
  x.listener = { installed: (await value(k, LISTEN_STARTED).catch(() => false)) === true, startEvents: [] };
  const from = ((await startedHeard(k)) ?? []).length;
  const idsBefore = await localIds(k);
  const s = {};
  await pressStart(k, x.clone, () => kv(k, "sheet('setup')").catch(() => null), s);
  const made = (await localIds(k)).filter((id) => !idsBefore.includes(id));
  x.started = { pressedStart: s.pressedStart === true, count: s.made?.count ?? 0, name: s.made?.name ?? null, inClone: s.made?.inClone === true, id: made.length === 1 ? made[0] : null };
  x.listener.startEvents.push(...((await startedHeard(k)) ?? []).slice(from));
}

/**
 * Settings' Open on one join, pressed in the copy's Settings window: the main window moved to `elsewhere` first by
 * the house's own drive; main's window recorder installed just before the press and taken off after the read; the
 * main window's front read every 200 ms for at most 5 s, ended early when `until` answers true; then what the main
 * window heard, how many `sharing:openJoin` main took, and what was made, all raw.
 */
async function openOnce(k, x, jid, until) {
  const out = { pressed: false };
  const row = (await waitFor(async () => {
    const r = await joinedRowOf(k.settings, jid);
    return r !== null && r.label === OPEN_WORD ? r : null;
  }, 20_000, 300)) ?? (await joinedRowOf(k.settings, jid));
  out.label = row?.label ?? null;
  out.attr = row?.attr ?? null;
  out.moved = await moveTo(k, x.elsewhere);
  const front0 = await frontNow(k).catch(() => null);
  out.toastsBefore = front0 === null ? null : front0.toasts.filter((t) => t === FOLDER_GONE).length;
  const before = await madeBefore(k);
  const heardFrom = ((await startedHeard(k)) ?? []).length;
  const asked0 = await invokedCount(k, 'sharing:openJoin');
  out.raise = { installed: false, calls: null };
  const samples = [];
  try {
    out.raise.installed = (await mev(k, RAISE_ON).catch(() => null)) === 'ok';
    out.pressed = await clickInRow(k.settings, jid, 'open');
    const at = Date.now();
    for (;;) {
      const f = await frontNow(k).catch(() => null);
      const ms = Date.now() - at;
      if (f !== null) samples.push({ ms, project: f.project, session: f.session, listed: f.listed, gone: f.toasts.filter((t) => t === FOLDER_GONE).length });
      if (f !== null && until !== null && until(f)) break;
      if (ms >= OPEN_MS) break;
      await sleep(200);
    }
    await sleep(500);
  } finally {
    await mev(k, RAISE_CONTROL).catch(() => false);
    const calls = await mev(k, RAISE_OFF).then((t) => parsedOrNull(String(t))).catch(() => null);
    out.raise.calls = Array.isArray(calls) ? calls : null;
  }
  out.heard = ((await startedHeard(k)) ?? []).slice(heardFrom);
  const asked1 = await invokedCount(k, 'sharing:openJoin');
  out.asked = asked0 >= 0 && asked1 >= 0 ? asked1 - asked0 : null;
  out.made = await madeSince(k, before);
  return { out, samples };
}
/** A sample the window first matched on, or else its last, as a landing: its folder, its session, whether listed, and the moment it matched. */
function landingOf(samples, match) {
  const hit = samples.find(match) ?? null;
  const last = hit ?? samples.at(-1) ?? null;
  return last === null ? null : { project: last.project, session: last.session, listed: last.listed, ms: hit === null ? null : hit.ms };
}
/** OP (1): Open after Start, the orchestrator listed. */
async function opOne(k, x, jid) {
  const match = (f) => f.project === x.clone && f.session === x.started.id && f.listed === true;
  const { out, samples } = await openOnce(k, x, jid, match);
  return { ...out, landed: landingOf(samples, match) };
}
/** OP (2): the orchestrator ended and removed through the window's bridge, then Open. */
async function opTwo(k, x, jid) {
  const removed = await endAndRemove(k, x.started.id);
  if (!removed) return { removed: false };
  const match = (f) => f.project === x.clone;
  const { out, samples } = await openOnce(k, x, jid, match);
  return { removed: true, ...out, landed: landingOf(samples, match) };
}
/**
 * OP (3): the started join's session ended and removed (the second join's, made by RJ; or, with RJ left out, the
 * first's, which OP (2) removed), that join's folder taken away by this file (moved into the run's own folder; since
 * Phase 379.6 the second join's is ~/p1-2), then Open, sampled for the whole 5 s: the toast and where the window stays.
 */
async function opThree(k, x, jid, orch, folder = x.clone) {
  const three = {};
  three.removed = orch === null ? x.two?.removed === true : await endAndRemove(k, orch);
  // PHASE 379.6: with RJ, the started join is the second, whose folder is ~/p1-2 (the first join's ~/p1 is RJ's to
  // read again after Start, and is never taken away).
  const taken = join(RUN, `${k.copy.name}-${basename(folder)}-taken`);
  try {
    renameSync(folder, taken);
  } catch {
    /* read below */
  }
  three.takenAway = !existsSync(folder) && existsSync(taken);
  if (three.takenAway) plantsMade.push({ copy: k.copy.name, inRun: within(RUN, realOr(taken)) });
  three.ready = three.removed === true && three.takenAway === true;
  if (!three.ready) {
    three.why = three.removed !== true ? 'the session Open would bring back was not ended and removed' : "the clone's folder could not be taken away";
    return three;
  }
  const { out, samples } = await openOnce(k, x, jid, null);
  const base = out.toastsBefore ?? 0;
  const shown = samples.find((f) => f.gone > base) ?? null;
  return { ...three, ...out, toast: { ms: shown === null ? null : shown.ms }, stayed: samples.length > 0 && samples.every((f) => f.project === x.elsewhere), samples: samples.length, answers: (await sharing(k, 'joins')).ok === true };
}
/** OQ: the open parent's Open after Start, sampled for the whole 5 s. */
async function oqPress(k, x, jid) {
  const { out, samples } = await openOnce(k, x, jid, null);
  return { ...out, stayed: { always: samples.length > 0 && samples.every((f) => f.project === x.elsewhere), ms: samples.at(-1)?.ms ?? null, samples: samples.length } };
}

/**
 * Leave, Settings' own press, on one join's row: whether it was pressed, the join gone from main's list and its row
 * from the page (RJ, and RU at the rejoin parent).
 */
async function leaveJoin(k, jid) {
  const left = { pressed: false, gone: false, rowGone: false };
  const row = await waitFor(async () => joinedRowOf(k.settings, jid), 10_000, 300);
  left.pressed = row !== null && row.leave === true && (await clickInRow(k.settings, jid, 'leave'));
  if (!left.pressed) return left;
  left.gone = (await waitFor(async () => {
    const got = await sharing(k, 'joins');
    return got.ok && !(got.value ?? []).some((j) => String(j.id) === `share:${jid}`) ? true : null;
  }, 20_000, 500)) === true;
  left.rowGone = (await waitFor(async () => ((await joinedRowOf(k.settings, jid)) === null ? true : null), 10_000, 300)) === true;
  return left;
}
/** The copy's presses from its own invoke recorder, as pressesOf counts them; null unread. */
async function pressCounts(k) {
  const rec = await mev(k, 'JSON.stringify(globalThis.__p379j ? { counts: globalThis.__p379j.ipc.counts } : null)').then((t) => parsedOrNull(String(t))).catch(() => null);
  return pressesOf(rec?.counts ?? null);
}
/** The presses between two counts, each kind's difference; null when either is unread. */
const pressesBetween = (a, b) => (a === null || b === null ? null : Object.fromEntries(Object.keys(b).map((key) => [key, (b[key] ?? 0) - (a[key] ?? 0)])));
/**
 * PHASE 379.6: Start, the setup sheet's own press, on the window `at` draws the sheet in (the main window, or the
 * Settings window after Set up), every refusal the sheet draws watched there: the session it made (main's list, by
 * id), how many stand-in launches it caused, and whether that session and its stand-in sit in `folder`. A press the
 * sheet does not take waits for nothing.
 */
async function startWatched(k, at, folder) {
  const started = { pressed: false };
  const sheetNow = () => kv(at, "sheet('setup')").catch(() => null);
  const watching = (await value(at, WATCH_REFUSALS).catch(() => false)) === true;
  const before = await madeBefore(k);
  const answersFrom = await answersLength(k);
  await waitFor(async () => (startOn(await sheetNow()) ? true : null), 10_000, 200);
  started.pressed = (await kv(at, "pressIn('setup', 'start')").catch(() => false)) === true;
  if (started.pressed) {
    await waitFor(async () => (((await refusalsSeen(at)) ?? []).length > 0 || (await madeSince(k, before)).sessions > 0 ? true : null), 60_000, 300);
    await sleep(3_000);
  }
  started.refusals = watching ? await refusalsSeen(at) : null;
  started.answers = await startAnswersSince(k, answersFrom);
  const since = await madeSince(k, before);
  started.launches = since.launches;
  started.launchesRead = since.launchesRead;
  const now = (await sessions(k)).filter((x) => x.machine === null && !before.ids.includes(x.id));
  const one = now[0] ?? null;
  started.made = { count: now.length, name: one?.name ?? null, inSecond: now.length === 1 && (one.cwd === folder || String(one.cwd ?? '').startsWith(`${folder}/`) || one.projectPath === folder) };
  started.id = now.length === 1 ? one.id : null;
  const hello = one === null ? null : await waitFor(() => standinOf(one.id), 30_000, 250);
  const line = hello === null ? null : launches().find((x) => x.pid === Number(hello.runnerPid)) ?? null;
  started.standinInSecond = line !== null && (line.cwd === realOr(folder) || line.cwd === folder);
  return started;
}
/** The sha256 of a copy's `.tortie-shared` marker, or null. */
const markerShaIn = (folder) => {
  const m = readOr(join(folder, SHARED_DIR, SHARED_MARKER));
  return m === null ? null : sha(m);
};
/** The coordinator makes a copy's shared folder once the Code row is done: its marker, then its `.gitignore`, both waited for. */
async function markerMadeIn(folder, ms = 30_000) {
  const marker = await waitFor(() => (existsSync(join(folder, SHARED_DIR, '.gitignore')) ? readOr(join(folder, SHARED_DIR, SHARED_MARKER)) : null), ms, 500);
  if (marker !== null) await sleep(500);
  return marker === null ? null : sha(marker);
}

/**
 * RJ (MOVED ON PURPOSE by Phase 379.6, build/p3796/SPEC.md §8): Leave, Settings' own press, on the first join's row;
 * `~/p1` read twice after it; his fresh second link; the second join, its Into and arrival read before Join, the only
 * press; its Code row, the home's copies and `~/p1-2`'s origin; Start, the sheet's own press, every refusal watched;
 * `~/p1-2`'s marker; and `~/p1` read again. Its reading, and what OP (3) needs (the second join, its session and its
 * folder), kept out of the reading.
 */
async function rejoin(k, o, x, firstJid) {
  const rj = {};
  const internal = { jid2: null, orch2: null, folder: x.second };
  rj.left = await leaveJoin(k, firstJid);
  if (!rj.left.pressed) return { rj, internal };
  const leave = await snapAfterLeave(x.clone);
  rj.snap = leave.snap;
  const fresh = await freshOrchestratorLink(o);
  rj.relink = fresh.link !== null;
  if (!rj.relink) {
    rj.relinkWhy = fresh.why;
    return { rj, internal };
  }
  rj.rejoin = {};
  const counts0 = await pressCounts(k);
  const jid2 = await adoptJoin(k, fresh.link, rj.rejoin);
  rj.rejoin.presses = pressesBetween(counts0, await pressCounts(k));
  if (jid2 === null) return { rj, internal };
  internal.jid2 = jid2;
  rj.marker = { first: sha(`${memberIdOf(firstJid)}\n`), second: sha(`${memberIdOf(jid2)}\n`), now: null };
  rj.second = secondCopyOf(k.copy.home);
  if (rj.rejoin.setupReady === true) {
    const evFrom = ((await startedHeard(k)) ?? []).length;
    rj.started = await startWatched(k, k, x.second);
    internal.orch2 = rj.started.id;
    delete rj.started.id;
    x.listener?.startEvents?.push(...((await startedHeard(k)) ?? []).slice(evFrom));
    rj.second = secondCopyOf(k.copy.home);
    rj.marker.now = markerShaIn(x.second);
  }
  const after = folderSnapshot(x.clone);
  rj.snap.after = after.snap;
  rj.snap.movedSinceLeave = snapshotMoved(leave.rows, after.rows);
  return { rj, internal };
}

/**
 * RU (Phase 379.6, build/p3796/SPEC.md §8, D7): rejoinparent's FIRST launch, at the rejoin parent: his fresh link and
 * a join that adopts the plant at `~/p1` (the coordinator's marker waited for), Leave, `~/p1` read twice, his second
 * link, the second join (Into read, Join the only press, Code row drawn), Start, the sheet's own press, every refusal
 * watched; then the native Quit row clicked in main. The second join's id is kept for the launch at HEAD.
 */
async function rejoinParentDrive(k, o, x, link, internal) {
  const p = x.parent;
  await kitOn(k.cdp);
  const jid = await adoptJoin(k, link, p);
  if (jid === null || p.setupReady !== true) return;
  p.firstMarkerSha = await markerMadeIn(x.clone);
  // Never started, the first join's ready sheet is still up, and a link that arrives waits behind it (the sharing
  // slice's offerArrival): its own Later closes it, the person's press, before Leave and the second link.
  p.sheetClosed = await closeSetupSheet(k);
  k.settings = await attachSettings(k);
  await revOn(k.settings, "(() => { location.hash = 'shared-projects'; return true; })()");
  await sleep(1_000);
  p.left = await leaveJoin(k, jid);
  if (!p.left.pressed) return;
  const leave = await snapAfterLeave(x.clone);
  p.snap = leave.snap;
  internal.leaveRows = leave.rows;
  const fresh = await freshOrchestratorLink(o);
  p.relink = fresh.link !== null;
  if (!p.relink) {
    p.relinkWhy = fresh.why;
    return;
  }
  p.rejoin = {};
  const counts0 = await pressCounts(k);
  const jid2 = await adoptJoin(k, fresh.link, p.rejoin);
  p.rejoin.presses = pressesBetween(counts0, await pressCounts(k));
  if (jid2 === null) return;
  internal.jid2 = jid2;
  p.marker = { first: sha(`${memberIdOf(jid)}\n`), second: sha(`${memberIdOf(jid2)}\n`) };
  if (p.rejoin.setupReady !== true) return;
  p.refused = await startWatched(k, k, x.clone);
  p.refused = { pressed: p.refused.pressed, refusals: p.refused.refusals, answers: p.refused.answers, made: { sessions: p.refused.made.count, launches: p.refused.launches, launchesRead: p.refused.launchesRead } };
  p.markerAfter = markerShaIn(x.clone);
}
/** The setup sheet's own Later (ready) or Hide (setting up) pressed in the main window: true once no setup sheet is drawn. */
async function closeSetupSheet(k) {
  const pressed = await value(k, `(() => { const m = [...document.querySelectorAll('[data-sharing-sheet="setup"]')].find((x) => x.getBoundingClientRect().width > 0); if (!m) return 'none'; const b = [...m.querySelectorAll('button')].find((x) => ${J(SETUP_CLOSE_WORDS)}.includes(String(x.innerText || '').trim())); if (!b || b.disabled) return 'no button'; b.click(); return 'pressed'; })()`).catch(() => 'unread');
  if (pressed === 'none') return true;
  if (pressed !== 'pressed') return false;
  return (await waitFor(async () => ((await kv(k, "sheet('setup')").catch(() => 'unread')) === null ? true : null), 10_000, 200)) === true;
}
/**
 * The native Quit row clicked in a copy's main, a tick after the inspector's answer; then main's inspector let go,
 * because a Node process with a debugger attached waits for it to disconnect at exit and so never ends (its own line,
 * "Waiting for the debugger to disconnect...", measured at the rejoin parent by Phase 379.6's integrator, and the rule
 * CLAUDE.md's probe:p357 row keeps: never hold main's inspector across a quit); then the app's own exit, waited for.
 */
async function quitByMenu(k, ms = 60_000) {
  const clicked = await mev(k, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith('Quit ')) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = top ? find(top.items) : null; if (!item || item.enabled === false) return false; setTimeout(() => item.click(), 50); return true; })()`).catch(() => false);
  if (clicked !== true) return { clicked: false, exited: false };
  try {
    k.main?.close();
  } catch {
    /* already gone */
  }
  k.main = null;
  const code = await Promise.race([k.handle.exited.then((c) => ({ c })), sleep(ms).then(() => null)]);
  return { clicked: true, exited: code !== null, code: code?.c ?? null };
}
/**
 * RU at HEAD over the SAME profile (the update): main's setup of the second join read from the renderer's first
 * moment, every Code row state kept in order (printed), the moment it is done with `~/p1-2`; the setup sheet (the
 * main window's, or the Settings window's after its own Set up press); its drawn Code row; the home's copies;
 * Start, the sheet's own press; `~/p1-2`'s marker; `~/p1` read again.
 */
async function rejoinHeadDrive(k, x, internal) {
  const h = x.head;
  await kitOn(k.cdp);
  const jid2 = internal.jid2;
  h.states = [];
  h.code = null;
  h.codeMs = null;
  // From the launch's own start (h.launchAt, before the helper started Electron), so the app's boot counts too.
  const settled = await waitFor(async () => {
    const s = (await sharing(k, 'setup', jid2)).value ?? null;
    const row = (s?.rows ?? []).find((r) => r.id === 'code') ?? null;
    if (row !== null) {
      const step = row.state === 'running' ? 'running' : `${String(row.state)} ${String(row.detail ?? '')}`.trim();
      if (h.states.at(-1) !== step) h.states.push(step);
      h.code = { state: row.state, detail: row.detail ?? null };
      if (h.codeMs === null && row.state === 'done' && row.detail === SECOND_SHOWN) h.codeMs = Date.now() - h.launchAt;
    }
    return s !== null && START_ROWS.every((r) => (s.rows ?? []).some((y) => y.id === r && y.state === 'done')) ? s : null;
  }, HEAL_MS + 30_000, 300);
  h.ready = settled !== null;
  h.second = secondCopyOf(k.copy.home);
  // The sheet: the main window's when it draws one, else Settings' own Set up press opens it there.
  let at = k;
  const mainSheet = await waitFor(async () => kv(k, "sheet('setup')").catch(() => null), 5_000, 300);
  if (mainSheet === null) {
    k.settings = await attachSettings(k);
    await revOn(k.settings, "(() => { location.hash = 'shared-projects'; return true; })()");
    await sleep(1_000);
    h.setUpPressed = await clickInRow(k.settings, jid2, 'open');
    at = { ...k, cdp: k.settings };
  }
  h.sheetIn = at === k ? 'main' : 'settings';
  const drawn = await waitFor(async () => {
    const s = await kv(at, "sheet('setup')").catch(() => null);
    const r = s?.rows.find((y) => y.id === 'code') ?? null;
    return r !== null && r.state === 'done' && r.detail !== '' ? r : null;
  }, 15_000, 300);
  h.drawn = drawn === null ? null : { state: drawn.state, detail: drawn.detail };
  if (h.ready) {
    h.started = await startWatched(k, at, x.second);
    delete h.started.id;
    h.second = secondCopyOf(k.copy.home);
    h.markerNow = markerShaIn(x.second);
  }
  const after = folderSnapshot(x.clone);
  h.snapAfter = after.snap;
  h.movedSinceLeave = snapshotMoved(internal.leaveRows ?? null, after.rows);
}
/**
 * RU's copy, `rejoinparent`, after adopthead: his fresh link, the plant at `~/p1`, LAUNCH 1 at the rejoin parent
 * naming no socket (its scratch server outlives the quit), ended by the native Quit row; LAUNCH 2 at HEAD over the
 * same profile naming its socket. Its reading, raw; the grader decides. The body never throws.
 */
async function rejoinCopy(o) {
  const copy = ADOPT_COPIES.rejoinparent;
  const x = { name: copy.name, asked: REJOIN_PARENT !== '', link: false, clone: join(copy.home, PROJECT_NAME), second: join(copy.home, `${PROJECT_NAME}-2`) };
  if (!x.asked) return x;
  const fresh = await freshOrchestratorLink(o);
  x.link = fresh.link !== null;
  if (!x.link) {
    x.linkWhy = fresh.why;
    return x;
  }
  x.plant = await plantAdopt(copy);
  if (x.plant.planted !== true) return x;
  const internal = { jid2: null, leaveRows: null };
  x.parent = {};
  try {
    await launch(copy, `p379-${copy.name}-parent`, resolve(REJOIN_PARENT), async (k) => {
      try {
        await rejoinParentDrive(k, o, x, fresh.link, internal);
      } catch (err) {
        x.parent.stopped = String(err?.message ?? err).slice(0, 300);
      } finally {
        const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
        rejoinFirstProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
        x.parent.quit = await quitByMenu(k);
      }
    });
  } catch (err) {
    x.parent.stopped ??= String(err?.message ?? err).slice(0, 300);
  }
  if (internal.jid2 === null || x.parent.quit?.exited !== true) return x;
  x.head = { launched: false, launchAt: Date.now() };
  try {
    await launch(
      copy,
      `p379-${copy.name}-head`,
      ROOT,
      async (k) => {
        x.head.launched = true;
        try {
          await rejoinHeadDrive(k, x, internal);
        } catch (err) {
          x.head.stopped = String(err?.message ?? err).slice(0, 300);
        } finally {
          const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
          adoptProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
        }
      },
      { namesSocket: true }
    );
  } catch (err) {
    x.head.stopped ??= String(err?.message ?? err).slice(0, 300);
  }
  return x;
}

/**
 * Inside one adopt copy's launch: the join (IN's adopt half, IP); at HEAD the first join's marker and the plant read
 * again; Start (OP, OQ, RJ); the copy's Settings window; then OQ at the open parent, or OP (1) and (2), RJ and OP (3)
 * at HEAD. Each part's own stop is kept apart, so an arm reads UNREADABLE only for a part it reads.
 */
async function adoptDrive(k, o, x, link) {
  const head = x.name === 'adopthead';
  await kitOn(k.cdp);
  let jid = null;
  try {
    jid = await adoptJoin(k, link, x);
    const rec = await mev(k, 'JSON.stringify(globalThis.__p379j ? { counts: globalThis.__p379j.ipc.counts } : null)').then((t) => parsedOrNull(String(t))).catch(() => null);
    x.presses = pressesOf(rec?.counts ?? null);
    x.ipcLive = (rec?.counts?.['sharing:joins'] ?? 0) > 0;
    if (head && x.joined === true) {
      // PHASE 383 (build/p383/SPEC.md D12): an adopted copy is HELD until Start, so the coordinator makes its shared
      // folder at Start (it made it once the Code row was done before), and the first join's marker is read after
      // Start, below.
      try {
        x.plant.headAfter = git(x.clone, ['rev-parse', 'HEAD']).trim();
        x.plant.statusAfter = plantStatus(x.clone);
      } catch {
        x.plant.headAfter = null;
        x.plant.statusAfter = null;
      }
    }
  } catch (err) {
    x.stops.join = String(err?.message ?? err).slice(0, 300);
    return;
  }
  if (jid === null || x.setupReady !== true) return;
  if (!(head ? on('OP') || on('RJ') : on('OQ'))) return;
  try {
    await adoptStart(k, x);
  } catch (err) {
    x.stops.start = String(err?.message ?? err).slice(0, 300);
  }
  if (head) {
    // The shared folder's marker, then its `.gitignore`, in one call of main's at Start; both waited for.
    const marker = await waitFor(() => (existsSync(join(x.clone, SHARED_DIR, '.gitignore')) ? readOr(join(x.clone, SHARED_DIR, SHARED_MARKER)) : null), 30_000, 500);
    x.firstMarkerSha = marker === null ? null : sha(marker);
    if (marker !== null) await sleep(500);
  }
  try {
    k.settings = await attachSettings(k);
    await revOn(k.settings, "(() => { location.hash = 'shared-projects'; return true; })()");
    await sleep(1_000);
    x.settings = { attached: true };
  } catch (err) {
    x.settings = { attached: false, why: String(err?.message ?? err).slice(0, 200) };
    return;
  }
  if (!head) {
    if (x.started?.count !== 1) return;
    try {
      x.oq = await oqPress(k, x, jid);
    } catch (err) {
      x.stops.oq = String(err?.message ?? err).slice(0, 300);
    }
    return;
  }
  const opOn = on('OP') && x.started?.count === 1 && typeof x.started?.id === 'string';
  if (opOn) {
    try {
      x.one = await opOne(k, x, jid);
      x.two = await opTwo(k, x, jid);
    } catch (err) {
      x.stops.op = String(err?.message ?? err).slice(0, 300);
    }
  }
  let internal = null;
  if (on('RJ')) {
    try {
      const got = await rejoin(k, o, x, jid);
      x.rj = got.rj;
      internal = got.internal;
    } catch (err) {
      x.stops.rj = String(err?.message ?? err).slice(0, 300);
    }
  }
  if (opOn && x.stops.op === undefined) {
    try {
      if (!on('RJ')) x.three = await opThree(k, x, jid, null);
      else if (internal === null || internal.orch2 === null) x.three = { ready: false, why: 'RJ made no session for the second join, so no started join has an Open to press' };
      else x.three = await opThree(k, x, internal.jid2, internal.orch2, internal.folder);
    } catch (err) {
      x.stops.op3 = String(err?.message ?? err).slice(0, 300);
    }
  }
}

/**
 * One adopt copy (`adoptparent` at the open parent, `adopthead` at HEAD): his fresh Orchestrator link through his own
 * channels (never printed, its secret kept with the run's), the plant made in its HOME, the copy launched and driven.
 * Its readings, raw; the graders decide. The body never throws, so the helper always judges the launch's census.
 */
async function adoptCopy(o, name) {
  const copy = ADOPT_COPIES[name];
  const x = { name, stops: {}, link: false, clone: join(copy.home, PROJECT_NAME), second: join(copy.home, `${PROJECT_NAME}-2`), elsewhere: join(copy.home, ELSEWHERE) };
  const fresh = await freshOrchestratorLink(o);
  x.link = fresh.link !== null;
  if (!x.link) {
    x.linkWhy = fresh.why;
    return x;
  }
  x.plant = await plantAdopt(copy);
  if (x.plant.planted !== true) return x;
  try {
    await launch(
      copy,
      `p379-${copy.name}`,
      name === 'adopthead' ? ROOT : resolve(OPEN_PARENT),
      async (k) => {
        try {
          await adoptDrive(k, o, x, fresh.link);
        } catch (err) {
          x.stops.drive = String(err?.message ?? err).slice(0, 300);
        } finally {
          const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
          adoptProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
        }
      },
      { namesSocket: true }
    );
  } catch (err) {
    x.stops.launch = String(err?.message ?? err).slice(0, 300);
  }
  return x;
}

// ---------------------------------------------------------------------------
// PHASE 383 (build/p383/SPEC.md §8): the two copy copies, after rejoinparent, one launch at a time while he runs:
// `copyparent` at the copy parent (CP), then `copyhead` at HEAD (CO to CX; a second launch over the same profile
// when CR is asked). Every folder they plant is a copy of ONE clone of P1's served remote this file makes, so each
// copy's origin is P1's own https URL; each is planted in the copy's HOME before its launch.
// ---------------------------------------------------------------------------

/** PHASE 383: the one clone every copy copy's plant is a copy of. */
const COPY_TEMPLATE = () => join(RUN, 'copy-template', PROJECT_NAME);
/** PHASE 383: that clone, made once from P1's served remote (an awaited child, as every clone of it here is). */
async function ensureCopyTemplate() {
  if (existsSync(join(COPY_TEMPLATE(), '.git'))) return;
  mkdirSync(dirname(COPY_TEMPLATE()), { recursive: true });
  await gitServed(dirname(COPY_TEMPLATE()), ['clone', '-q', SERVED_URL, COPY_TEMPLATE()]);
}
/** PHASE 383: the protocol-client calls copyhead's FIRST main recorded when CR makes it two launches (RUN). */
const copyFirstProtocol = [];
/** PHASE 383 (RUN): each copy copy launch's recorders at their end: the menu and the panel still the recorders', and the popups. */
const copyHookEnds = [];
/** PHASE 383: a copy's own status as this file reads it: hooks and the file monitor off, nothing written (GIT_OPTIONAL_LOCKS=0). */
const copyStatus = (dir) => git(dir, ['-c', 'core.fsmonitor=false', 'status', '--porcelain=v1', '-uall']).split('\n').filter((l) => l !== '');
/** PHASE 383: the recorders' state in a copy copy's main, or null. */
const copyRecorded = (k) => mev(k, COPY_RECORDED).then((t) => (typeof t === 'string' ? parsedOrNull(t) : null)).catch(() => null);
/** PHASE 383: the recorders installed in a copy copy's main before any press: whether its menu and its panel are the run's. */
async function copyHooksOn(k) {
  const said = await mev(k, COPY_HOOKS).catch((err) => `refused: ${String(err?.message ?? err).slice(0, 120)}`);
  const rec = await copyRecorded(k);
  return { said, menuOurs: rec?.menuOurs === true, panelOurs: rec?.panelOurs === true, popupOurs: rec?.popupOurs === true };
}
/** PHASE 383 (RUN): the recorders read once more as a copy copy's launch ends. */
async function copyHooksEnd(k) {
  const rec = await copyRecorded(k);
  copyHookEnds.push(rec === null ? { read: false } : { read: true, menuOurs: rec.menuOurs === true, panelOurs: rec.panelOurs === true, popups: rec.popups, panels: rec.panels.length, sync: rec.panels.filter((p) => p.sync === true).length });
}
/** PHASE 383: what the logging git logged for one copy copy, every launch of it. */
function gitCallsOf(copy) {
  const b = readOr(gitLogFile(copy));
  return b === null ? { read: false, calls: [], unread: 0 } : { read: true, ...gitLogOf(b.toString('utf8')) };
}
/**
 * PHASE 383: git in one copy over a window: the setup's origin reads, the files door's calls and everyone else's,
 * and the planted folders (outside `candidates`) the setup's or the files door's git ran in, each relative to HOME.
 */
function gitReadingOf(copy, folder, from, to, candidates) {
  const g = gitCallsOf(copy);
  const real = realOr(folder);
  const planted = [...new Set(Object.values(COPY_DIRS).map((d) => realOr(join(copy.home, d))))];
  const allowed = candidates.map((c) => realOr(c));
  const under = (cwd, p) => cwd === p || cwd.startsWith(`${p}/`);
  const strangers = setupFoldersOf(g.calls, from, to).filter((cwd) => planted.some((p) => under(cwd, p)) && !allowed.some((c) => under(cwd, c)));
  return { read: g.read, total: g.calls.length, unread: g.unread, inCopy: gitInCopy(callsUnder(g.calls, real, from, to)), strangers: strangers.map((s) => s.slice(realOr(copy.home).length)) };
}
/** PHASE 383: a copy of the template at `key`'s folder in a copy's HOME, and whether its origin is P1's remote. */
function plantCopy(copy, key) {
  const dst = join(copy.home, COPY_DIRS[key]);
  mkdirSync(dirname(dst), { recursive: true });
  cpSync(COPY_TEMPLATE(), dst, { recursive: true, verbatimSymlinks: true });
  plantsMade.push({ copy: copy.name, inRun: within(RUN, realOr(dst)) });
  return { planted: true, origin: git(dst, ['config', 'remote.origin.url']).trim() === SERVED_URL };
}
/** PHASE 383 (CX): one set of canaries, its programs and hooks under `<run>/canary-<tag>`, and the file they write. */
function canarySet(tag) {
  const dir = join(RUN, `canary-${tag}`);
  const bin = join(dir, 'bin');
  const hooks = join(dir, 'hooks');
  const file = join(dir, 'written.tsv');
  mkdirSync(bin, { recursive: true });
  mkdirSync(hooks, { recursive: true });
  for (const n of CANARY_NAMES) writeFileSync(join(CANARY_HOOKS.includes(n) ? hooks : bin, n), canaryScriptOf(n, file), { mode: 0o755 });
  return { dir, bin, hooks, file };
}
/** PHASE 383 (CX): a copy made hostile: its config naming every canary, the attributes naming the drivers, a tracked change and an untracked `.e` file. */
function makeHostile(dir, set, fifo) {
  writeFileSync(join(dir, '.git', 'config'), `${String(readOr(join(dir, '.git', 'config')) ?? '')}${hostileConfigOf(set.bin, set.hooks, fifo)}`);
  writeFileSync(join(dir, '.gitattributes'), HOSTILE_ATTRIBUTES);
  writeFileSync(join(dir, 'x.e'), 'x\n');
  writeFileSync(join(dir, 'README.md'), `${String(readOr(join(dir, 'README.md')) ?? '')}a change the clean filter would be run on\n`);
}
/** PHASE 383 (CX): what a canary file holds, or `{ read: false }`. */
const canariesIn = (set) => {
  const b = readOr(set.file);
  return b === null ? { read: true, all: [] } : { read: true, all: canariesOf(b.toString('utf8')) };
};

/**
 * PHASE 383: copyhead's HOME, planted before its first launch (since Phase 383.1 ~/notes too, CH's): ~/code/p1 (CO, its worktree ~/wt/p1 on `feature`,
 * CW), ~/work/p1 on `feature` with one tracked change and one untracked file (CD), ~/mine/p1 and ~/keep/p1 (CK, CR),
 * ~/other (a repository of another remote), ~/held/p1 (another share's marker), ~/linked/p1 (its .tortie-shared a
 * link), ~/alias-p1 (a link to ~/mine/p1), ~/hostile/p1 (every program CX names, its excludes file a FIFO outside
 * the copy), ~/swap/p1 and ~/target/p1 (CX's swap). No ~/p1 until CF (or CR) plants it. A control copy of the
 * hostile config outside the HOME, read by this file's own plain git status, proves the canaries write.
 */
async function plantCopyHead(copy) {
  await ensureCopyTemplate();
  const plants = {};
  const home = copy.home;
  // PHASE 383.1: ~/notes, CH's hostile owner's aim (a copy of the share's remote under another name), planted beside them.
  for (const key of ['notes', 'code', 'work', 'mine', 'held', 'linked', 'keep', 'hostile', 'swap', 'target']) plants[key] = plantCopy(copy, key);
  // ~/wt/p1: a worktree of ~/code/p1 on a new branch `feature` (its .git a FILE).
  git(join(home, COPY_DIRS.code), ['worktree', 'add', '-q', '-b', 'feature', join(home, COPY_DIRS.wt)]);
  plantsMade.push({ copy: copy.name, inRun: within(RUN, realOr(join(home, COPY_DIRS.wt))) });
  plants.wt = { planted: true, origin: git(join(home, COPY_DIRS.wt), ['config', 'remote.origin.url']).trim() === SERVED_URL, worktree: lstatSync(join(home, COPY_DIRS.wt, '.git')).isFile() };
  // ~/work/p1: on `feature`, one tracked change and one untracked file.
  const work = join(home, COPY_DIRS.work);
  git(work, ['checkout', '-q', '-b', 'feature']);
  writeFileSync(join(work, 'README.md'), `${String(readOr(join(work, 'README.md')) ?? '')}a change of the second person's\n`);
  writeFileSync(join(work, 'notes.txt'), "the second person's notes\n");
  plants.work.branch = git(work, ['symbolic-ref', '--short', 'HEAD']).trim();
  plants.work.changes = copyStatus(work).length;
  // ~/other: a repository of ANOTHER remote, its one commit made with automatic gc off (§0).
  const other = join(home, COPY_DIRS.other);
  mkdirSync(other, { recursive: true });
  git(other, ['init', '-q', '-b', 'main']);
  writeFileSync(join(other, 'README.md'), '# another project\n');
  git(other, ['add', '-A']);
  git(other, ['-c', 'gc.auto=0', '-c', 'maintenance.auto=false', '-c', 'user.name=p383', '-c', 'user.email=p383@invalid', '-c', 'commit.gpgSign=false', 'commit', '-qm', 'another project']);
  git(other, ['remote', 'add', 'origin', 'https://127.0.0.1:9/other.git']);
  plantsMade.push({ copy: copy.name, inRun: within(RUN, realOr(other)) });
  plants.other = { planted: true, origin: false };
  // ~/held/p1: another share's marker in its shared folder.
  mkdirSync(join(home, COPY_DIRS.held, SHARED_DIR_NAME), { recursive: true });
  writeFileSync(join(home, COPY_DIRS.held, SHARED_DIR_NAME, '.gitignore'), '*\n');
  writeFileSync(join(home, COPY_DIRS.held, SHARED_DIR_NAME, '.tortie'), `${'0383'.repeat(8)}\n`);
  // ~/linked/p1: its shared folder a link to a folder of the run's.
  const linkedTarget = join(RUN, `${copy.name}-linked-target`);
  mkdirSync(linkedTarget, { recursive: true });
  symlinkSync(linkedTarget, join(home, COPY_DIRS.linked, SHARED_DIR_NAME));
  // ~/alias-p1: a link to the copy ~/mine/p1.
  symlinkSync(join(home, COPY_DIRS.mine), join(home, COPY_DIRS.alias));
  plantsMade.push({ copy: copy.name, inRun: within(RUN, dirname(join(home, COPY_DIRS.alias))) });
  // CX: the hostile copy (its excludes file a FIFO outside it), and the control the canaries are proved on.
  const fifo = join(RUN, `${copy.name}-excludes.fifo`);
  const made = run('/usr/bin/mkfifo', [fifo]);
  plants.fifo = made.status === 0;
  plants.canaries = canarySet('hostile');
  makeHostile(join(home, COPY_DIRS.hostile), plants.canaries, fifo);
  const control = canarySet('control');
  const controlCopy = join(RUN, 'canary-control-copy', PROJECT_NAME);
  mkdirSync(dirname(controlCopy), { recursive: true });
  cpSync(COPY_TEMPLATE(), controlCopy, { recursive: true, verbatimSymlinks: true });
  makeHostile(controlCopy, control, null);
  // This file's OWN plain status in the control, its environment the run's git's: the programs must write.
  run('git', ['status', '--porcelain=v1'], { cwd: controlCopy, env: gitEnv(), timeout: 30_000 });
  await sleep(500);
  plants.control = { written: canariesIn(control).all.length };
  return plants;
}

/** PHASE 383: Settings' Shared Projects page, attached once per launch (Leave, Set up). */
async function ensureSettings(k) {
  if (k.settings !== null && k.settings !== undefined) return;
  k.settings = await attachSettings(k);
  await revOn(k.settings, "(() => { location.hash = 'shared-projects'; return true; })()");
  await sleep(1_000);
}
/** PHASE 383: his fresh link and one join of a copy copy over it (adoptJoin), the presses counted and the marker it will hold. */
async function copyJoin(k, o, x, opts = {}) {
  const fresh = await freshOrchestratorLink(o);
  x.link = fresh.link !== null;
  if (!x.link) {
    x.linkWhy = fresh.why;
    return null;
  }
  const counts0 = await pressCounts(k);
  const jid = await adoptJoin(k, fresh.link, x, { watch: [PROJECT_NAME], ...opts });
  x.presses = pressesBetween(counts0, await pressCounts(k));
  if (jid !== null) x.markerWant = sha(`${memberIdOf(jid)}\n`);
  return jid;
}
/**
 * PHASE 383: one press of a copy button (`into` on the join sheet, `code` on the setup sheet), the run's answer
 * scripted first: the menu's row by its label (null dismisses it) and, for Use a folder I already have…, the panel's
 * folder (null cancels). The asks main took (its own invoke recorder), the menus and panels its recorders took, what
 * the menu offered, and what the sheet draws after: Into's words and which of D5's sentences it shows.
 */
async function copyPress(k, where, answer, panel) {
  const out = { pressed: false };
  const rec0 = await copyRecorded(k);
  const asked0 = await invokedCount(k, 'sharing:copies');
  const chose0 = await invokedCount(k, 'sharing:chooseCopy');
  await mev(k, `(() => { globalThis.__p383.menuAnswer = ${J(answer === null ? null : { label: answer })}; ${panel === undefined ? '' : `globalThis.__p383.panelAnswers.push(${J(panel)});`} return true; })()`);
  out.pressed = (await kv(k, `pressCopy(${J(where)})`).catch(() => false)) === true;
  if (!out.pressed) return out;
  await waitFor(async () => (((await copyRecorded(k))?.menus.length ?? 0) > (rec0?.menus.length ?? 0) ? true : null), 15_000, 200);
  // The choice's answer (a pick waits on the panel and on main's reading of the folder, which a hostile copy's
  // excludes file holds to its bound): main's own answers of sharing:chooseCopy, waited for.
  if (answer !== null) {
    await waitFor(async () => {
      const n = await mev(k, "globalThis.__p379j ? globalThis.__p379j.ipc.answers.filter((a) => a.ch === 'sharing:chooseCopy').length : -1").catch(() => -1);
      return n >= chose0 + 1 ? true : null;
    }, 60_000, 300);
  }
  await sleep(800);
  const rec1 = await copyRecorded(k);
  out.asked = (await invokedCount(k, 'sharing:copies')) - asked0;
  out.chosen = (await invokedCount(k, 'sharing:chooseCopy')) - chose0;
  out.opened = (rec1?.menus.length ?? 0) - (rec0?.menus.length ?? 0);
  const menu = rec1?.menus.at(-1) ?? null;
  out.items = out.opened > 0 && menu !== null ? menu.items : null;
  out.answered = out.opened > 0 && menu !== null ? menu.answered : null;
  out.panels = (rec1?.panels ?? []).slice(rec0?.panels.length ?? 0).map((p) => ({ options: p.options ?? null, answered: p.answered ?? null, window: p.window === true, sync: p.sync === true }));
  return out;
}
/** PHASE 383: which of D5's sentences a sheet's text holds (the one it holds, or null; two read as 'several'). */
const sentenceIn = (text) => {
  const held = COPY_SENTENCES.filter((s) => String(text ?? '').includes(s));
  return held.length === 0 ? null : held.length === 1 ? held[0] : 'several';
};
/** PHASE 383: the join sheet's Into words and sentence as drawn now. */
async function joinSheetNow(k) {
  const row = await kv(k, 'intoRow()').catch(() => null);
  const m = await kv(k, `modal(${J(JOIN_TITLE)})`).catch(() => null);
  return { into: row?.found ? row.value : null, title: row?.found ? row.title : null, sentence: m === null ? null : sentenceIn(m.text) };
}
/** PHASE 383: Start, the sheet's own press, in `folder`: the reading startWatched makes, its session's id kept apart. */
async function copyStart(k, folder) {
  const s = await startWatched(k, k, folder);
  const id = s.id;
  delete s.id;
  return { started: s, id };
}
/** PHASE 383: the shared folder's marker, waited for in a copy after Start (the rules are written before the session). */
async function sharedAfterStart(dir) {
  await waitFor(() => (existsSync(join(dir, SHARED_DIR_NAME, '.tortie')) ? true : null), 15_000, 300);
  await sleep(500);
}
/** PHASE 383: Leave, Settings' own press, after the main window's ready sheet (an un-started join's) is closed. */
async function copyLeave(k, jid) {
  await closeSetupSheet(k);
  await ensureSettings(k);
  return leaveJoin(k, jid);
}

/**
 * PHASE 383.1 (CP, CH): what a copy press would have asked, now: main's own counts of `sharing:copies` and
 * `sharing:chooseCopy` (its invoke recorder, from any window) and the menus and panels the recorders took; null when
 * any of them is unread.
 */
async function copyAsksNow(k) {
  const rec = await copyRecorded(k);
  const copies = await invokedCount(k, 'sharing:copies');
  const chooseCopy = await invokedCount(k, 'sharing:chooseCopy');
  if (rec === null || !(copies >= 0) || !(chooseCopy >= 0)) return null;
  return { copies, chooseCopy, menus: rec.menus.length, panels: rec.panels.length };
}
/** PHASE 383.1: the asks between two reads, each kind's difference, `read: false` when either is unread. */
const copyAsksBetween = (a, b) => (a === null || b === null ? { read: false } : { read: true, copies: b.copies - a.copies, chooseCopy: b.chooseCopy - a.chooseCopy, menus: b.menus - a.menus, panels: b.panels - a.panels });
/** PHASE 383.1 (CH): the home's copies of the project (`p1` and every `p1-<n>`), whether a clone folder is left, and whether `~/p1` is a clone of P1's remote. */
function homeCopiesOf(home) {
  let names;
  try {
    names = readdirSync(home);
  } catch {
    return { copies: null, tempLeft: null, origin: false };
  }
  let origin = false;
  try {
    origin = git(join(home, PROJECT_NAME), ['config', 'remote.origin.url']).trim() === SERVED_URL;
  } catch {
    origin = false;
  }
  const copy = new RegExp(`^${PROJECT_NAME}(?:-\\d+)?$`);
  return { copies: names.filter((n) => copy.test(n)).sort(), tempLeft: names.some((n) => n.startsWith('.tortie-clone-')), origin };
}
/** PHASE 383.1 (CO): `~/p1` after the Code row's press chose another copy: `whole` (a clone of P1's remote whose status reads), `gone`, or `other`. */
function p1StateOf(home) {
  const p1 = join(home, PROJECT_NAME);
  const tempLeft = (() => {
    try {
      return readdirSync(home).some((n) => n.startsWith('.tortie-clone-'));
    } catch {
      return null;
    }
  })();
  if (!existsSync(p1)) return { state: 'gone', tempLeft };
  try {
    const origin = git(p1, ['config', 'remote.origin.url']).trim() === SERVED_URL;
    const status = copyStatus(p1);
    return { state: origin && Array.isArray(status) ? 'whole' : 'other', tempLeft };
  } catch {
    return { state: 'other', tempLeft };
  }
}
/**
 * PHASE 383.1 (§8, after CH and CO): the HOME put back as 383's for the next arm, the join already left: the session
 * Start made in `~/p1` ended and removed through the window's own bridge (when there is one), then `~/p1`, Tortie's
 * clone, removed, only when its real path is inside this run's folder. Printed, never graded.
 */
async function clearCloneOf(k, sessionId) {
  const out = { session: null, removed: false };
  if (typeof sessionId === 'string') out.session = await endAndRemove(k, sessionId).catch(() => false);
  const p1 = join(k.copy.home, PROJECT_NAME);
  let real = null;
  try {
    real = realpathSync(p1);
  } catch {
    return { ...out, removed: !existsSync(p1), why: 'no ~/p1' };
  }
  if (!within(RUN, real)) return { ...out, why: 'outside the run' };
  rmSync(real, { recursive: true, force: true });
  out.removed = !existsSync(p1);
  return out;
}
/**
 * CH (PHASE 383.1, the attack at HEAD): ~/notes, a copy of the share's remote, opened in Tortie; the link; NO press
 * but Join and Start; the copy asks counted over the whole join; ~/notes read whole before the link and after Start;
 * the home's copies once the Code row is done; Start in ~/p1; and the git in ~/notes from the link to Start's answer.
 */
async function chDrive(k, o, x, internal) {
  const home = k.copy.home;
  const notes = join(home, COPY_DIRS.notes);
  const p1 = join(home, PROJECT_NAME);
  x.plant = { ...x.plant, opened: (await moveTo(k, notes)).project === notes };
  x.before = copySnapshot(notes, copyStatus).snap;
  x.gitDirBefore = dotGitSnapshot(notes);
  const asks0 = await copyAsksNow(k);
  const from = Date.now();
  const jid = await copyJoin(k, o, x);
  if (jid !== null && x.setupReady === true) {
    x.fresh = homeCopiesOf(home);
    const { started, id } = await copyStart(k, p1);
    x.started = started;
    internal.sessionId = id;
    await sharedAfterStart(p1);
    x.p1Shared = markerShaIn(p1);
  }
  const to = Date.now();
  x.asks = copyAsksBetween(asks0, await copyAsksNow(k));
  x.notesGone = !existsSync(notes);
  x.after = copySnapshot(notes, copyStatus).snap;
  x.gitDirAfter = dotGitSnapshot(notes);
  x.git = gitReadingOf(k.copy, notes, from, to, [p1]);
  return jid;
}
/**
 * CO (MOVED ON PURPOSE by Phase 383.1): ~/code/p1 opened in Tortie, the link, Into read at rest, then pressed and
 * dismissed (Into still ~/p1); Join alone; the Code row cloning ~/p1; then the Code row's press, ~/code/p1 chosen,
 * the row done there; ~/p1 read after; Start in ~/code/p1.
 */
async function coDrive(k, o, x, { notesOpen = false } = {}) {
  const home = k.copy.home;
  const code = join(home, COPY_DIRS.code);
  const p1 = join(home, PROJECT_NAME);
  x.plant = { ...x.plant, opened: (await moveTo(k, code)).project === code };
  x.before = copySnapshot(code, copyStatus).snap;
  const from = Date.now();
  const jid = await copyJoin(k, o, x, {
    beforeJoin: async () => {
      x.menu = await copyPress(k, 'into', null);
      const now = await joinSheetNow(k);
      x.pressed = { into: now.into, title: now.title, sentence: now.sentence };
    }
  });
  if (jid !== null && x.setupReady === true) {
    try {
      x.cloned = { origin: git(p1, ['config', 'remote.origin.url']).trim() === SERVED_URL };
    } catch {
      x.cloned = { origin: false };
    }
    const p = await copyPress(k, 'code', shownCopy('code'));
    x.codeMenu = { pressed: p.pressed && p.opened === 1, asked: p.asked ?? null, opened: p.opened ?? null, chosen: p.chosen ?? null, items: p.items ?? null, answered: p.answered ?? null };
    const row = await waitFor(async () => {
      const s = await kv(k, "sheet('setup')").catch(() => null);
      const r = s?.rows.find((y) => y.id === 'code') ?? null;
      return r !== null && r.state === 'done' && r.detail === shownCopy('code') ? r : null;
    }, 30_000, 300);
    x.chosenCode = row === null ? await drawnCodeRow(k, 5_000) : { drawn: true, state: row.state, detail: row.detail, sub: row.sub ?? null };
    x.p1After = p1StateOf(home);
    x.held = copySnapshot(code, copyStatus).snap;
    const { started } = await copyStart(k, code);
    x.started = started;
    await sharedAfterStart(code);
    x.after = copySnapshot(code, copyStatus).snap;
  }
  // The candidates the presses may read: ~/code/p1, ~/p1 and, once CH opened it, ~/notes (an open copy of the
  // share's remote, which every press since Phase 383 reads among the open projects).
  x.git = gitReadingOf(k.copy, code, from, Date.now(), [code, p1, ...(notesOpen ? [join(home, COPY_DIRS.notes)] : [])]);
  return jid;
}
/** CD (MOVED ON PURPOSE by Phase 383.1): ~/work/p1 (feature, two changes) opened, its item PRESSED on Into and Into read, Join alone, Start in it. */
async function cdDrive(k, o, x) {
  const home = k.copy.home;
  const work = join(home, COPY_DIRS.work);
  x.plant = { ...x.plant, opened: (await moveTo(k, work)).project === work };
  x.before = copySnapshot(work, copyStatus).snap;
  const from = Date.now();
  const jid = await copyJoin(k, o, x, {
    beforeJoin: async () => {
      x.menu = await copyPress(k, 'into', shownCopy('work'));
      const now = await joinSheetNow(k);
      x.pressed = { into: now.into, title: now.title, sentence: now.sentence };
    }
  });
  if (jid !== null && x.setupReady === true) {
    const { started } = await copyStart(k, work);
    x.started = started;
    await sharedAfterStart(work);
    x.after = copySnapshot(work, copyStatus).snap;
  }
  x.git = gitReadingOf(k.copy, work, from, Date.now(), [work, join(home, PROJECT_NAME)]);
  return jid;
}
/** CK: before Join, Use a folder I already have… six times (a cancel, four refusals, ~/mine/p1); Join alone, Start in it. */
async function ckDrive(k, o, x) {
  const home = k.copy.home;
  const mine = join(home, COPY_DIRS.mine);
  const refusedAt = { other: join(home, COPY_DIRS.other), held: join(home, COPY_DIRS.held), linked: join(home, COPY_DIRS.linked), alias: join(home, COPY_DIRS.alias) };
  const snapOf = (key) => (key === 'alias' ? linkSnapshot(refusedAt.alias) : copySnapshot(refusedAt[key], copyStatus).snap);
  x.refused = Object.fromEntries(Object.keys(refusedAt).map((key) => [key, { before: snapOf(key) }]));
  x.steps = {};
  const jid = await copyJoin(k, o, x, {
    beforeJoin: async () => {
      x.intoBefore = (await joinSheetNow(k)).into;
      for (const [step, folder] of [['cancel', null], ['other', refusedAt.other], ['held', refusedAt.held], ['linked', refusedAt.linked], ['alias', refusedAt.alias], ['mine', mine]]) {
        const p = await copyPress(k, 'into', PICK_ITEM, folder);
        const now = await joinSheetNow(k);
        x.steps[step] = { pressed: p.pressed && p.opened === 1 && p.answered === PICK_ITEM, panels: p.panels ?? [], into: now.into, sentence: now.sentence };
      }
    }
  });
  if (jid !== null && x.setupReady === true) {
    const { started } = await copyStart(k, mine);
    x.started = started;
  }
  for (const key of Object.keys(refusedAt)) x.refused[key].after = snapOf(key);
  return jid;
}
/** CW (MOVED ON PURPOSE by Phase 383.1): ~/wt/p1, a worktree of ~/code/p1, opened; its item PRESSED on Into and Into read; Join alone; Start in it. */
async function cwDrive(k, o, x) {
  const home = k.copy.home;
  const wt = join(home, COPY_DIRS.wt);
  x.plant = { ...x.plant, opened: (await moveTo(k, wt)).project === wt };
  x.before = copySnapshot(wt, copyStatus).snap;
  const from = Date.now();
  const jid = await copyJoin(k, o, x, {
    beforeJoin: async () => {
      x.menu = await copyPress(k, 'into', shownCopy('wt'));
      const now = await joinSheetNow(k);
      x.pressed = { into: now.into, title: now.title, sentence: now.sentence };
    }
  });
  if (jid !== null && x.setupReady === true) {
    const { started } = await copyStart(k, wt);
    x.started = started;
    await sharedAfterStart(wt);
    x.after = copySnapshot(wt, copyStatus).snap;
  }
  x.git = gitReadingOf(k.copy, wt, from, Date.now(), [wt, join(home, PROJECT_NAME)]);
  return jid;
}
/** PHASE 383 (CF, CR): ~/p1 planted, once, as a copy that is not open. */
function plantBare(copy, x) {
  const p1 = join(copy.home, PROJECT_NAME);
  if (!existsSync(p1)) x.plant = plantCopy(copy, 'bare');
  else x.plant = { planted: true, origin: git(p1, ['config', 'remote.origin.url']).trim() === SERVED_URL };
  return p1;
}
/** CF: ~/p1 a copy; before Join the menu's A fresh copy in ~/p1-2 chosen; Join alone; ~/p1-2 cloned; no Start. */
async function cfDrive(k, o, x) {
  const p1 = plantBare(k.copy, x);
  x.before = copySnapshot(p1, copyStatus).snap;
  const jid = await copyJoin(k, o, x, {
    watch: [],
    beforeJoin: async () => {
      x.intoBefore = (await joinSheetNow(k)).into;
      const p = await copyPress(k, 'into', freshItemOf(SECOND_SHOWN));
      x.menu = { pressed: p.pressed && p.opened === 1, items: p.items, answered: p.answered };
      x.intoAfter = (await joinSheetNow(k)).into;
    }
  });
  if (jid !== null && x.setupReady === true) {
    x.second = secondCopyOf(k.copy.home);
    x.after = copySnapshot(p1, copyStatus).snap;
  }
  return jid;
}
/** CR, the first launch: ~/p1 the first copy; Join alone; the Code row's press picks ~/keep/p1 through the panel; the native Quit follows. */
async function crFirstDrive(k, o, x) {
  const p1 = plantBare(k.copy, x);
  const keep = join(k.copy.home, COPY_DIRS.keep);
  x.p1Before = copySnapshot(p1, copyStatus).snap;
  x.first = {};
  const jid = await copyJoin(k, o, x.first);
  x.link = x.first.link;
  x.linkWhy = x.first.linkWhy;
  x.markerWant = x.first.markerWant;
  if (jid === null || x.first.setupReady !== true) return jid;
  const p = await copyPress(k, 'code', PICK_ITEM, keep);
  const code = await drawnCodeRow(k, 30_000);
  const row = await waitFor(async () => {
    const s = await kv(k, "sheet('setup')").catch(() => null);
    const r = s?.rows.find((y) => y.id === 'code') ?? null;
    return r !== null && r.state === 'done' && r.detail === shownCopy('keep') ? r : null;
  }, 30_000, 300);
  x.first.press = { pressed: p.pressed && p.opened === 1 && p.answered === PICK_ITEM, panels: p.panels ?? [], code: row === null ? code : { drawn: true, state: row.state, detail: row.detail, sub: row.sub ?? null } };
  return jid;
}
/** CR, the relaunch at HEAD over the same profile: the setup sheet (the main window's, or Settings' Set up) drawn, then Start in ~/keep/p1. */
async function crHeadDrive(k, x, jid) {
  const h = x.head;
  const keep = join(k.copy.home, COPY_DIRS.keep);
  const p1 = join(k.copy.home, PROJECT_NAME);
  const settled = await waitFor(async () => {
    const s = (await sharing(k, 'setup', jid)).value ?? null;
    return s !== null && START_ROWS.every((r) => (s.rows ?? []).some((y) => y.id === r && y.state === 'done')) ? s : null;
  }, 90_000, 300);
  h.ready = settled !== null;
  let at = k;
  const mainSheet = await waitFor(async () => kv(k, "sheet('setup')").catch(() => null), 5_000, 300);
  if (mainSheet === null) {
    await ensureSettings(k);
    h.setUpPressed = await clickInRow(k.settings, jid, 'open');
    at = { ...k, cdp: k.settings };
  }
  h.sheetIn = at === k ? 'main' : 'settings';
  const drawn = await waitFor(async () => {
    const s = await kv(at, "sheet('setup')").catch(() => null);
    const r = s?.rows.find((y) => y.id === 'code') ?? null;
    return r !== null && r.state === 'done' && r.detail !== '' ? r : null;
  }, 20_000, 300);
  h.drawn = drawn === null ? { drawn: false, state: null, detail: null } : { drawn: true, state: drawn.state, detail: drawn.detail, sub: drawn.sub ?? null };
  if (h.ready) {
    const s = await startWatched(k, at, keep);
    delete s.id;
    h.started = s;
    await sharedAfterStart(keep);
  }
  x.p1After = copySnapshot(p1, copyStatus).snap;
  x.keepAfter = copySnapshot(keep, copyStatus).snap;
}
/**
 * CX, the attack: (a) ~/hostile/p1 picked through the panel before Join, joined and started, its canaries read just
 * before Start and after it; Leave; (b) ~/swap/p1 picked, joined, then swapped for a link to ~/target/p1 and Start
 * pressed. The hostile copy and the swap read with no status of this file's (so nothing they name runs for it).
 */
async function cxDrive(k, o, x) {
  const home = k.copy.home;
  const hostile = join(home, COPY_DIRS.hostile);
  const swap = join(home, COPY_DIRS.swap);
  const target = join(home, COPY_DIRS.target);
  const set = x.canaries;
  x.hostile = {};
  const jid = await copyJoin(k, o, x.hostile, {
    beforeJoin: async () => {
      const p = await copyPress(k, 'into', PICK_ITEM, hostile);
      const now = await joinSheetNow(k);
      x.hostile.pick = { pressed: p.pressed && p.opened === 1 && p.answered === PICK_ITEM, panels: p.panels ?? [], into: now.into, sentence: now.sentence };
    }
  });
  if (jid !== null && x.hostile.setupReady === true) {
    x.hostile.beforeStart = canariesIn(set).all;
    const { started } = await copyStart(k, hostile);
    x.hostile.started = started;
    await sleep(5_000);
  }
  const all = canariesIn(set);
  x.hostile.canariesRead = all.read;
  x.hostile.all = all.all;
  if (jid !== null) x.hostile.left = await copyLeave(k, jid);
  x.swap = {};
  const jid2 = await copyJoin(k, o, x.swap, {
    beforeJoin: async () => {
      const p = await copyPress(k, 'into', PICK_ITEM, swap);
      const now = await joinSheetNow(k);
      x.swap.pick = { pressed: p.pressed && p.opened === 1 && p.answered === PICK_ITEM, panels: p.panels ?? [], into: now.into, sentence: now.sentence };
    }
  });
  if (jid2 === null || x.swap.setupReady !== true) return;
  const moved = join(RUN, `${k.copy.name}-swap-p1-moved`);
  x.swap.original = { before: copySnapshot(swap, copyStatus).snap };
  x.swap.target = { before: copySnapshot(target, copyStatus).snap };
  try {
    renameSync(swap, moved);
    symlinkSync(target, swap);
    plantsMade.push({ copy: k.copy.name, inRun: within(RUN, realOr(moved)) });
    x.swap.swapped = lstatSync(swap).isSymbolicLink() && existsSync(join(moved, '.git'));
  } catch {
    x.swap.swapped = false;
  }
  if (x.swap.swapped !== true) return;
  const s = await startWatched(k, k, swap);
  x.swap.started = { pressed: s.pressed, refusals: s.refusals, answers: s.answers, made: { sessions: s.made?.count ?? null, launches: s.launches, launchesRead: s.launchesRead } };
  x.swap.original.after = copySnapshot(moved, copyStatus).snap;
  x.swap.target.after = copySnapshot(target, copyStatus).snap;
}
/** PHASE 383: one copyhead arm's drive, its own stop kept on its reading; the join left afterwards (unless `keep`). */
async function copyArm(k, x, id, drive, { keep = false } = {}) {
  let jid = null;
  const started = Date.now();
  try {
    jid = await drive();
  } catch (err) {
    x.stopped = String(err?.message ?? err).slice(0, 300);
  }
  if (!keep && typeof jid === 'string') {
    try {
      x.left = await copyLeave(k, jid);
    } catch (err) {
      x.leftWhy = String(err?.message ?? err).slice(0, 200);
    }
  }
  report.timings[`copyhead ${id}`] = { ms: Date.now() - started, load: load() };
  return jid;
}

/**
 * CP (MOVED ON PURPOSE by Phase 383.1): copyparent at the copy parent, 383 as landed, and the hostile owner: ~/notes,
 * a copy of the share's remote, opened; no ~/p1; the link; NO press but Join and Start; the copy asks counted over
 * the join; the git in ~/notes from the link to the Code row done (before Start); Start in ~/notes; its marker.
 */
async function copyParentCopy(o) {
  const copy = ADOPT_COPIES.copyparent;
  const x = { asked: COPY_PARENT !== '' };
  if (!x.asked) return x;
  const notes = join(copy.home, COPY_DIRS.notes);
  try {
    await ensureCopyTemplate();
    x.plant = plantCopy(copy, 'notes');
  } catch (err) {
    x.plant = { planted: false, why: String(err?.message ?? err).slice(0, 200) };
    return x;
  }
  try {
    await launch(
      copy,
      `p379-${copy.name}`,
      resolve(COPY_PARENT),
      async (k) => {
        try {
          await kitOn(k.cdp);
          x.hooks = await copyHooksOn(k);
          x.plant.opened = (await moveTo(k, notes)).project === notes;
          x.before = copySnapshot(notes, copyStatus).snap;
          const asks0 = await copyAsksNow(k);
          const from = Date.now();
          await copyJoin(k, o, x);
          // The defect is the setup's own walk: its git in ~/notes is read up to the Code row done, before Start.
          x.git = gitReadingOf(copy, notes, from, Date.now(), [notes, join(copy.home, PROJECT_NAME)]);
          if (x.setupReady === true) {
            const { started } = await copyStart(k, notes);
            x.started = started;
            await sharedAfterStart(notes);
            x.after = copySnapshot(notes, copyStatus).snap;
          }
          x.asks = copyAsksBetween(asks0, await copyAsksNow(k));
        } catch (err) {
          x.stopped = String(err?.message ?? err).slice(0, 300);
        } finally {
          await copyHooksEnd(k);
          const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
          adoptProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
        }
      },
      { namesSocket: true }
    );
  } catch (err) {
    x.stopped ??= String(err?.message ?? err).slice(0, 300);
  }
  return x;
}
/**
 * CO to CX: copyhead at HEAD. Its plants; LAUNCH 1 (CO, CD, CK, CW, CF, then CR's first half, ended by the native
 * Quit row when CR is asked, naming no socket so its scratch server outlives the quit; else CX too, naming it);
 * LAUNCH 2 over the same profile when CR is asked (CR's second half, then CX). CO's join runs whenever CD, CK or CW
 * is asked, so ~/code/p1 holds CO's marker and is no copy those joins may adopt. Readings raw; the graders decide.
 */
async function copyHeadCopy(o) {
  const copy = ADOPT_COPIES.copyhead;
  const x = { stops: {}, cleared: {}, CH: {}, CO: {}, CD: {}, CK: {}, CW: {}, CF: {}, CR: {}, CX: {} };
  const want = (id) => on(id);
  try {
    x.plants = await plantCopyHead(copy);
  } catch (err) {
    x.stops.plant = String(err?.message ?? err).slice(0, 300);
    return x;
  }
  for (const id of ['CH', 'CO', 'CD', 'CK', 'CW']) x[id].plant = id === 'CK' ? { planted: true, origin: true } : { ...x.plants[{ CH: 'notes', CO: 'code', CD: 'work', CW: 'wt' }[id]] };
  x.CX.control = x.plants.control;
  x.CX.canaries = x.plants.canaries;
  const twoLaunches = want('CR');
  let crJid = null;
  const cx = async (k) => {
    if (!want('CX')) return;
    try {
      await cxDrive(k, o, x.CX);
    } catch (err) {
      x.CX.stopped = String(err?.message ?? err).slice(0, 300);
    }
  };
  try {
    await launch(
      copy,
      `p379-${copy.name}`,
      ROOT,
      async (k) => {
        try {
          await kitOn(k.cdp);
          const hooks = await copyHooksOn(k);
          for (const id of COPY_HEAD_ARMS) x[id].hooks = hooks;
          // PHASE 383.1 (§8): CH first, before any copy is opened but ~/notes; then its session ended and ~/p1
          // removed (the join left by copyArm), so the next arm's HOME is 383's. CO clones ~/p1 by default now, and
          // is cleared the same way.
          if (want('CH')) {
            const internal = {};
            await copyArm(k, x.CH, 'CH', () => chDrive(k, o, x.CH, internal));
            x.cleared.CH = await clearCloneOf(k, internal.sessionId).catch((err) => ({ why: String(err?.message ?? err).slice(0, 200) }));
          }
          if (['CO', 'CD', 'CK', 'CW'].some(want)) {
            await copyArm(k, x.CO, 'CO', () => coDrive(k, o, x.CO, { notesOpen: x.CH.plant?.opened === true }));
            x.cleared.CO = await clearCloneOf(k, null).catch((err) => ({ why: String(err?.message ?? err).slice(0, 200) }));
          }
          if (want('CD')) await copyArm(k, x.CD, 'CD', () => cdDrive(k, o, x.CD));
          if (want('CK')) await copyArm(k, x.CK, 'CK', () => ckDrive(k, o, x.CK));
          if (want('CW')) await copyArm(k, x.CW, 'CW', () => cwDrive(k, o, x.CW));
          if (want('CF')) await copyArm(k, x.CF, 'CF', () => cfDrive(k, o, x.CF));
          if (twoLaunches) crJid = await copyArm(k, x.CR, 'CR', () => crFirstDrive(k, o, x.CR), { keep: true });
          else await cx(k);
        } catch (err) {
          x.stops.drive = String(err?.message ?? err).slice(0, 300);
        } finally {
          await copyHooksEnd(k);
          const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
          (twoLaunches ? copyFirstProtocol : adoptProtocol).push(Number.isInteger(n) && n >= 0 ? n : null);
          if (twoLaunches) {
            x.CR.first ??= {};
            x.CR.first.quit = await quitByMenu(k);
          }
        }
      },
      { namesSocket: !twoLaunches }
    );
  } catch (err) {
    x.stops.launch = String(err?.message ?? err).slice(0, 300);
  }
  if (!twoLaunches || typeof crJid !== 'string' || x.CR.first?.quit?.exited !== true) return x;
  x.CR.head = { launched: false };
  try {
    await launch(
      copy,
      `p379-${copy.name}-relaunch`,
      ROOT,
      async (k) => {
        x.CR.head.launched = true;
        try {
          await kitOn(k.cdp);
          const hooks = await copyHooksOn(k);
          x.CR.hooks = hooks;
          x.CX.hooks = hooks;
          await crHeadDrive(k, x.CR, crJid);
        } catch (err) {
          x.CR.head.stopped = String(err?.message ?? err).slice(0, 300);
        }
        try {
          await cx(k);
        } finally {
          await copyHooksEnd(k);
          const n = await mev(k, 'globalThis.__p379j ? globalThis.__p379j.protocol.length : -1').catch(() => -1);
          adoptProtocol.push(Number.isInteger(n) && n >= 0 ? n : null);
        }
      },
      { namesSocket: true }
    );
  } catch (err) {
    x.CR.head.stopped ??= String(err?.message ?? err).slice(0, 300);
  }
  return x;
}
/** PHASE 383: one copyhead arm's reading, the copy's own stops (its plant, its launch, its drive) carried on it. */
const copyReadingOf = (x, id) => {
  const r = { ...x[id] };
  delete r.canaries;
  const stop = x.stops.plant ?? x.stops.launch ?? x.stops.drive;
  return stop === undefined || typeof r.stopped === 'string' ? r : { ...r, stopped: stop };
};

/** The fields of an adopt copy's join, and the ones every arm after it needs; each arm's reading carries the stop of a part it reads. */
const JOIN_FIELDS = Object.freeze(['link', 'linkWhy', 'plant', 'sheetDrawn', 'arrival', 'sheet', 'joined', 'setupRead', 'setupReady', 'code', 'home', 'presses', 'ipcLive']);
const PREREQ_FIELDS = Object.freeze(['link', 'linkWhy', 'plant', 'sheetDrawn', 'joined', 'setupRead', 'setupReady']);
const pickOf = (x, keys) => Object.fromEntries(keys.filter((key) => x?.[key] !== undefined).map((key) => [key, x[key]]));
function withStop(reading, x, parts) {
  const stopped = parts.map((p) => x?.stops?.[p]).find((s) => typeof s === 'string');
  return stopped === undefined ? reading : { ...reading, stopped };
}
const joinReadingOf = (x) => withStop(pickOf(x, JOIN_FIELDS), x, ['launch', 'drive', 'join']);
const opReadingOf = (x) => withStop({ ...pickOf(x, PREREQ_FIELDS), ...pickOf(x, ['clone', 'elsewhere', 'started', 'listener', 'settings', 'one', 'two', 'three']) }, x, ['launch', 'drive', 'join', 'start', 'op', 'op3']);
const oqReadingOf = (x) => withStop({ ...pickOf(x, PREREQ_FIELDS), ...pickOf(x, ['clone', 'elsewhere', 'started', 'listener', 'settings']), ...(x?.oq ?? {}) }, x, ['launch', 'drive', 'join', 'start', 'oq']);
const rjReadingOf = (x) => withStop({ ...pickOf(x, PREREQ_FIELDS), ...pickOf(x, ['firstMarkerSha']), ...(x?.rj ?? {}) }, x, ['launch', 'drive', 'join', 'rj']);

try {
  rmSync(RUN, { recursive: true, force: true });
  mkdirSync(RUN, { recursive: true });
  for (const dir of [...ALL_COPIES.flatMap((c) => [c.home, c.profile]), P2, BIN, NODE_BIN, STANDIN_DIR, GIT_HOME]) mkdirSync(dir, { recursive: true });
  writeFileSync(join(GIT_HOME, '.gitconfig'), '', { mode: 0o600 });
  symlinkSync(process.execPath, join(NODE_BIN, 'node'));
  writeFileSync(join(P2, 'README.md'), '# Phase 379, folder two\n');
  writeFileSync(PRELOAD, PRELOAD_TEXT, { mode: 0o600 });
  writeFileSync(LAUNCH_LOGGER, LAUNCH_LOGGER_TEXT, { mode: 0o600 });
  // PHASE 383 (the integrator's run): the logging git, written where GIT_BIN puts it first on a copy copy's PATH.
  mkdirSync(GIT_BIN, { recursive: true });
  writeFileSync(join(GIT_BIN, 'git'), GIT_LOGGER_TEXT, { mode: 0o755 });
  // THE CODE: the run's own certificate, repository and server; P1 a clone whose origin is the https URL.
  makePki();
  const servedHead = makeServedRepository();
  await serveCode();
  await gitServed(RUN, ['clone', '-q', SERVED_URL, P1]);
  mkdirSync(REC_DIR, { recursive: true });
  report.printed.served = { url: SERVED_URL, head: servedHead };
  const p318 = writeWrappers({ dir: RUN, bin: BIN, standinDir: STANDIN_DIR });
  // THE CLAUDE WRAPPER: p318's, with the launch logger, the settings link and the recorder for the rec folder.
  writeFileSync(
    join(BIN, 'claude'),
    [
      '#!/bin/bash',
      '# probe:p379. Not Claude Code: build/p318/stand-in.mjs (or, in the rec folder, build/p337/key-recorder.mjs) under the bare name.',
      'for a in "$@"; do case "$a" in --version|-v|-V|--help|-h) exec -a claude /bin/bash ' + J(p318.runner) + ' claude "$@" ;; esac; done',
      `${J(process.execPath)} ${J(LAUNCH_LOGGER)} ${J(STANDIN_DIR)} "$$" "$PPID" "$@"`,
      `if [ "$(/bin/pwd -P)" = ${J(realpathSync(REC_DIR))} ]; then`,
      `  exec -a claude ${J(process.execPath)} ${J(join(ROOT, 'build', 'p337', 'key-recorder.mjs'))} ${J(STANDIN_DIR)}/rec-$$.jsonl paste --label=p379rec --life=3600`,
      'fi',
      'args=()',
      'while [ $# -gt 0 ]; do',
      '  case "$1" in',
      `    --settings) if [ -n "$2" ]; then l=${J(STANDIN_DIR)}/settings-$$-\${#args[@]}.json; ln -sf "$2" "$l"; args+=("--settings" "$l"); shift 2; continue; fi ;;`,
      `    --settings=*) l=${J(STANDIN_DIR)}/settings-$$-\${#args[@]}.json; ln -sf "\${1#--settings=}" "$l"; args+=("--settings=$l"); shift; continue ;;`,
      '  esac',
      '  args+=("$1"); shift',
      'done',
      `exec -a claude /bin/bash ${J(p318.runner)} claude "\${args[@]}"`,
      ''
    ].join('\n'),
    'utf8'
  );
  chmodSync(join(BIN, 'claude'), 0o755);
  for (const copy of ALL_COPIES) {
    // PHASE 383: a copy copy's login shell finds this run's logging git first, because main takes the login shell's PATH.
    const base = `export PATH="${copy.gitLog ? `${GIT_BIN}:` : ''}${LOGIN_PATH}"\nexport HISTFILE=/dev/null\nPS1='p379 $ '\n`;
    // The canaries live on the OWNER alone, in every file a login shell reads (D24 reads them through the login shell).
    const canaries = copy.role === 'owner' ? KEY_NAMES.map((n) => `export ${n}=${CANARY_VALUES[n]}\n`).join('') : '';
    for (const f of DOTFILES) writeFileSync(join(copy.home, f), `${base}${canaries}`, { mode: 0o600 });
    writeFileSync(join(copy.home, '.hushlogin'), '');
  }
  // THE PRECONDITION: claude and codex resolve to this run's wrappers and no hidden row's binary resolves.
  {
    const askShell = (copy, bare) => {
      const env = { ...process.env, HOME: copy.home, ZDOTDIR: copy.home, HISTFILE: '/dev/null', SHELL: '/bin/sh', PATH: APP_PATH };
      for (const name of Object.keys(INHERITED)) delete env[name];
      return String(run('/bin/sh', ['-lc', `command -v ${bare} || true`], { env }).stdout ?? '').trim().split('\n').pop() ?? '';
    };
    const resolved = { owner: askShell(OWNER, 'claude'), joiner: askShell(JOINER, 'claude'), codex: askShell(OWNER, 'codex') };
    // PHASE 379.1: each start copy's own scratch login shell, as the joiner's; since Phase 379.2 each adopt copy's.
    const oneLaunchCopies = [...Object.values(START_COPIES), ...Object.values(ADOPT_COPIES)];
    for (const c of oneLaunchCopies) resolved[c.name] = askShell(c, 'claude');
    const hidden = Object.fromEntries(HIDDEN_BINS.map((b) => [b, askShell(OWNER, b)]));
    const runner = readFileSync(p318.runner, 'utf8');
    resolvedOk = resolved.owner === join(BIN, 'claude') && resolved.joiner === join(BIN, 'claude') && resolved.codex === join(BIN, 'codex') && oneLaunchCopies.every((c) => resolved[c.name] === join(BIN, 'claude')) && runner.includes(STANDIN_PATH);
    hiddenUnresolved = Object.values(hidden).every((where) => where === '');
    report.readings.resolves = { resolved, hidden };
    if (!resolvedOk || !hiddenUnresolved) {
      agentsRefused = true;
      throw new Error(`the scratch login shells resolve ${J(resolved)} and the hidden ${J(hidden)}: nothing is launched`);
    }
  }
  OWNER.ts = makeStandin({ dir: join(RUN, 'ts-owner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${OWNER_NAME}.`, servedPorts: [8443] } });
  JOINER.ts = makeStandin({ dir: join(RUN, 'ts-joiner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINER_NAME}.` } });
  OWNER.dns = await makeDnsStandin({ name: OWNER_NAME, mode: 'record' });
  JOINER.dns = await makeDnsStandin({ name: JOINER_NAME, mode: 'record' });
  // PHASE 379.1: each start copy carries the joiner's own Tailscale and DNS stand-ins; its door is never on. Since
  // Phase 379.2 each adopt copy too.
  for (const c of [...Object.values(START_COPIES), ...Object.values(ADOPT_COPIES)]) {
    c.ts = JOINER.ts;
    c.dns = JOINER.dns;
  }
  await joinerRelay.listen();
  await sessionsRelay.listen();
  watch = watchForRealTailscale({ roots: () => [...shims, ...apps].filter((p) => p > 0), everyMs: 1_000 });
  say(`measuring ${ROOT} beside the parent ${resolve(PARENT)}; sockets ${OWNER.socket} and ${JOINER.socket}; load ${load()}`);

  // ======================================================================
  // PA: the parent as owner.
  // ======================================================================
  await launch(OWNER, 'p379-parent-pa', resolve(PARENT), async (k) => {
    await pocket(k, 'setDoor', { on: true });
    const listening = await waitStatus(k, (s) => s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${OWNER_NAME}:${String(PUBLIC_PORT)}`)), 60_000);
    if (!listening.ok) throw new Error(`the parent's door never offered its lines on ${String(PUBLIC_PORT)}: ${J({ state: listening.status?.state, refusal: listening.status?.refusal })}`);
    await pocket(k, 'confirmDoor', { linesRead: listening.status.confirmLines, hashRead: listening.status.confirmHash });
    const pairable = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening' && (s.pairable === true || s.pairable === undefined), 90_000);
    if (!pairable.ok) throw new Error(`the parent's door never listened: ${J({ state: pairable.status?.state, pairable: pairable.status?.pairable })}`);
    A = await pairPhone(k, LABEL_PHONE);
    if (!A.ok) throw new Error(`the phone did not pair with the parent: ${A.why}`);
    for (const p of [P1, P2]) await rev(k, `window.__p293.addProject(${J(p)})`);
    ids.std = await agentSession(k, NAMES.std, P1);
    ids.rec = await agentSession(k, NAMES.rec, REC_DIR);
    ids.two = await agentSession(k, NAMES.two, P2);
    const shellMade = await rev(k, `window.__p293.createSession(${J({ path: P1, name: NAMES.shell })})`);
    if (!shellMade.ok || typeof shellMade.value !== 'string') throw new Error(`the shell was not created: ${J(shellMade)}`);
    ids.shell = shellMade.value;
    const hellosRead = {
      std: (await waitFor(() => standinOf(ids.std), 60_000, 250)) !== null,
      two: (await waitFor(() => standinOf(ids.two), 60_000, 250)) !== null,
      rec: (await waitFor(() => (recorderReady() ? true : null), 60_000, 250)) === true
    };
    folder = (await sessions(k)).find((s) => s.id === ids.std)?.projectPath ?? null;
    report.printed.world = { ...ids, folder };
    if (!(await settled(k, Object.values(ids)))) throw new Error('the sessions never settled');
    // THE PARENT IS THE PARENT: its window has the sharing bridge (Phase 378) and not Orchestrator's `team`.
    const bridge = await rev(k, "window.gmux !== undefined && window.gmux.sharing !== undefined && typeof window.gmux.sharing.team === 'function'");
    paBridge = bridge.ok && typeof bridge.value === 'boolean' ? bridge.value : null;
    paReading = await phoneAnswers(ids);
    // THE SESSIONS SHARE, through the parent's own channels, and this file's node joiner.
    const made = await sharing(k, 'proposeShare', folder);
    const draft = made.ok ? made.value : null;
    const res = draft === null || draft.refusal ? { ok: false } : await sharing(k, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
    const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
    let sessionsShare = null;
    if (l?.ok) {
      linkSecrets.push(linkSecretForms(l.ps));
      const joined = await sessionsJoin(l);
      if (joined.ok) {
        SJ = { phone: joined.phone, door: joined.door };
        const answers = await sessionsAnswers(ids);
        sessionsShare = { joined: joined.state, certKey: joined.certKey, ...answers };
      } else sessionsShare = { joined: joined.state ?? 'refused', certKey: false };
    }
    paPartial = { paired: A.ok, ids: { ...ids }, hellos: hellosRead, orchestratorBridge: paBridge, ...paReading, sessionsShare };
  });
  // The parent's manifest, read from a copy once the app is gone, and PA graded once, with it.
  paManifest = manifestRead(join(OWNER.profile, 'gmux', 'manifest.db'));
  arm('PA', paPartial === null ? null : { ...paPartial, manifest: paManifest });

  // ======================================================================
  // The JOINER at the PARENT, alone: its listening sockets (WL's parent half).
  // ======================================================================
  if (on('WL')) {
    await launch(JOINER, 'p379-parent-joiner', resolve(PARENT), async (k) => {
      await sleep(3_000);
      pjListening = listeningOf(k.appPid, instrumentPortsOf(k));
    }).catch((err) => {
      pjListening = { read: false, listening: [], why: String(err?.message ?? err) };
    });
  }

  // ======================================================================
  // HEAD as owner (launch 3): H0, OS, his first rule and WR's first half.
  // ======================================================================
  await launch(OWNER, 'p379-head-owner', ROOT, async (o) => {
    const atLaunch = await waitStatus(o, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
    report.printed.ownerHooks = await mev(o, ownerHooks(P1));
    if (!(await settled(o, Object.values(ids)))) throw new Error('the sessions never settled at HEAD');
    const answers = await phoneAnswers(ids);
    h0Reads = answers.reads;
    const sjAnswers = SJ === null ? null : await sessionsAnswers(ids);
    const h0Manifest = manifestRead(join(OWNER.profile, 'gmux', 'manifest.db'));
    arm('H0', {
      presses: 0,
      atLaunch: atLaunch.status === null ? null : { confirmState: atLaunch.status.confirmState, state: atLaunch.status.state },
      ...answers,
      sessionsShare: sjAnswers,
      manifest: h0Manifest,
      parent: paReading === null ? null : { orchestratorBridge: paBridge, reads: paReading.reads, unknown: paReading.unknown, keys: { body: paReading.keys.body, write: paReading.keys.write }, sessionsShare: paPartial?.sessionsShare ?? null, manifest: paManifest }
    });

    // ------------------------------------------------------------------ OS
    let pressedAt = 0;
    await armSafely('OS', async () => {
      const before = await status(o);
      const recordBefore = recordSha();
      const repoBefore = repoSnapshot(P1);
      // The share sheet shares the project in front: P1's tab first.
      const p1Tab = await projectIdOf(o, P1);
      if (p1Tab !== null) await kv(o, `activateTab(${J(p1Tab)})`).catch(() => false);
      await sleep(600);
      const menu = await mev(o, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith('Share Project')) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = top ? find(top.items) : null; if (!item || item.enabled === false) return false; item.click(); return true; })()`);
      const sheetTitle = `Share ${PROJECT_NAME}`;
      await waitFor(async () => kv(o, `modal(${J(sheetTitle)})`).catch(() => null), 15_000, 300);
      const modes = await kv(o, 'modes()').catch(() => []);
      await kv(o, "mode('orchestrator')").catch(() => false);
      await sleep(800);
      const modesAfter = await kv(o, 'modes()').catch(() => []);
      const lineIn = (text) => String(text ?? '').split('\n').map((x) => x.trim()).find((x) => x.startsWith('Lets the first Mac that opens your link')) ?? null;
      const confirmsBefore = (await ownerCounts(o))?.['sharing:confirmShare'] ?? 0;
      await kv(o, `focusIn(${J(sheetTitle)})`).catch(() => null);
      await press(o, keyOf('\r'));
      await sleep(800);
      const confirmsAfterReturn = (await ownerCounts(o))?.['sharing:confirmShare'] ?? 0;
      await waitFor(async () => {
        const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
        return m !== null && m.buttons.some((b) => b.text === 'Make link' && !b.disabled) ? true : null;
      }, 15_000, 250);
      const sheetBefore = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
      pressedAt = Date.now();
      await kv(o, `press(${J(sheetTitle)}, 'Make link')`).catch(() => false);
      const sheetAfter = await waitFor(async () => {
        const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
        return m !== null && m.inputs.some((i) => String(i.value).startsWith('tortie://')) ? m : null;
      }, 30_000, 300);
      const linkText = sheetAfter?.inputs.find((i) => String(i.value).startsWith('tortie://'))?.value ?? null;
      const confirmsAfterPress = (await ownerCounts(o))?.['sharing:confirmShare'] ?? 0;
      const folderRow = await waitFor(async () => {
        const f = await kv(o, 'folderStep()').catch(() => null);
        return f !== null && f.done ? f : null;
      }, 30_000, 300);
      const parsed = linkText === null ? null : joinLinkOf(linkText);
      if (parsed?.ok) {
        linkO = { text: linkText, ...parsed };
        linkSecrets.push(linkSecretForms(parsed.ps));
      }
      await sleep(1_500);
      const after = await status(o);
      const store = await ownerStore(o);
      const invite = store.read ? (store.invites ?? []).find((i) => i.project === folder && J([...(i.routes ?? [])].sort()) === J(ORCH_ROUTES)) ?? (store.invites ?? [])[0] ?? null : null;
      const expectLine = invite === null ? null : shareLineOf(PROJECT_NAME, folder, invite.end, true);
      const hub = hubFacts(hubPath());
      const marker = readOr(join(P1, '.tortie-shared', '.tortie'));
      const repoAfter = repoSnapshot(P1);
      arm('OS', {
        menuItem: menu === true,
        modes: modes.map((m) => m.mode).sort(),
        modeOn: modesAfter.find((m) => m.on)?.mode ?? null,
        expectLine,
        line: lineIn(sheetBefore?.text ?? sheetAfter?.text),
        after: sheetAfter === null ? null : { copy: sheetAfter.buttons.some((b) => b.text === 'Copy'), done: sheetAfter.buttons.some((b) => b.text === 'Done'), words: wordsOf(sheetAfter.text) },
        returnMadeLink: confirmsAfterReturn !== confirmsBefore,
        confirmCounterLive: confirmsAfterPress > confirmsBefore,
        link: parsed === null ? null : { ok: parsed.ok, why: parsed.why, keys: parsed.keys, mode: parsed.mode, host: parsed.host, port: parsed.port, name: parsed.name, from: parsed.from, end: parsed.end, fpIsDoor: parsed.fp === A.fp, sha: sha(String(linkText)) },
        folderRow: folderRow?.text ?? null,
        inviteRoutes: invite === null ? null : [...(invite.routes ?? [])].sort(),
        door: { before: before === null ? null : { confirmState: before.confirmState, state: before.state, hash: before.confirmHash }, after: after === null ? null : { confirmState: after.confirmState, state: after.state, hash: after.confirmHash }, recordMoved: recordBefore !== null && recordBefore !== recordSha() },
        hub,
        folder: { gitignore: readOr(join(P1, '.tortie-shared', '.gitignore'), Buffer.from(''))?.toString('utf8'), markerNamesShare: marker !== null && marker.toString('utf8').includes(HUB_ID()) },
        repo: { before: repoBefore, after: repoAfter }
      });
      await kv(o, `press(${J(sheetTitle)}, 'Done')`).catch(() => false);
    });
    if (on('PH')) {
      const p = await phonePoint(o, 'OS');
      if (p !== null) points.push(p);
    }
    if (linkO === null) throw new Error('no Orchestrator link was made, so no Mac can join: every arm after OS is UNREADABLE');
    // HIS RULES: one file in his rules folder, snapshotted into the hub once it holds still (D6).
    mkdirSync(join(P1, '.tortie-shared', 'rules'), { recursive: true });
    writeFileSync(join(P1, '.tortie-shared', 'rules', 'plan.md'), 'p379 rule, the first version\n');
    await waitFor(() => {
      try {
        return Object.keys(hubTree(hubPath(), 'rules/').files).includes('plan.md') ? true : null;
      } catch {
        return null;
      }
    }, 30_000, 1_000);
    // WR, its first half: in the launch that made the folder, whose project watch was planned before it existed (D16).
    if (on('WR')) wrBefore = await refreshesPerMove(o, 'wr-b').catch(() => undefined);
    // This launch's own count of protocol-client calls, which RUN adds to the others.
    sec.ownerFirstProtocol = Number(await mev(o, 'globalThis.__p379o ? globalThis.__p379o.protocol.length : -1').catch(() => -1));
  });

  // ======================================================================
  // The OWNER relaunched at HEAD (launch 4): WR's second half, then the joiner while it runs.
  // ======================================================================
  await launch(OWNER, 'p379-head-owner-again', ROOT, async (o) => {
    await waitStatus(o, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
    report.printed.ownerHooksAgain = await mev(o, ownerHooks(P1));
    if (on('WR')) {
      wrAfter = await refreshesPerMove(o, 'wr-a').catch(() => undefined);
      const reading = { before: wrBefore, after: wrAfter };
      report.printed.wr = reading;
      arm('WR', reading);
    }
    if (on('PH')) {
      const p = await phonePoint(o, 'relaunch');
      if (p !== null) points.push(p);
    }
    writeFileSync(COLD_LINK, linkO.text, { mode: 0o600 });

    // ==================================================================
    // THE JOINER, at HEAD, while the owner runs.
    // ==================================================================
    await launch(
      JOINER,
      'p379-head-joiner',
      ROOT,
      async (j) => {
        await kitOn(j.cdp).catch(() => null);
        const joinTitle = 'Join a Shared Project';
        const sheetOf = async () => {
          const m = await kv(j, `modal(${J(joinTitle)})`).catch(() => null);
          if (m === null) return null;
          const flat = m.text.replace(/\s+/g, ' ');
          return {
            project: new RegExp(`Project ${PROJECT_NAME}\\b`, 'i').test(flat),
            from: new RegExp(`From ${FROM}\\b`, 'i').test(flat),
            youGet: /You get Sessions and its folder/i.test(flat),
            youGive: /You give Your sessions, to read/i.test(flat),
            into: new RegExp(`Into ~/${PROJECT_NAME}\\b`, 'i').test(flat),
            claudeOnly: flat.includes('Claude Code sessions only'),
            join: m.buttons.some((b) => b.text === 'Join' && !b.submit && !b.autofocus),
            words: wordsOf(m.text)
          };
        };
        const appState = async () => value(j, 'window.__gmuxP95.state()');
        let sheetDrawnAt = 0;
        const setupNow = async () => (joinId === null ? null : (await sharing(j, 'setup', joinId)).value ?? null);

        // ------------------------------------------------------------ OJ
        await armSafely('OJ', async () => {
          const relayAt0 = joinerRelay.conns.length;
          const dnsAt0 = JOINER.dns.log().length;
          const r0 = await joinerRec(j);
          const coldSheet = await waitFor(sheetOf, 30_000, 300);
          const state0 = await appState();
          const cold = r0?.cold === null || r0?.cold === undefined ? null : { emitted: r0.cold.emitted === true, readyAtEmit: r0.cold.readyAtEmit, prevented: r0.cold.prevented === true, sheet: coldSheet, projects: state0.projects.length, sessions: state0.sessions.length };
          await kv(j, `press(${J(joinTitle)}, 'Cancel')`).catch(() => false);
          await waitFor(async () => ((await sheetOf()) === null ? true : null), 10_000, 200);
          const warmEv = await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(linkO.text)}); return { emitted: true, prevented: ev.defaultPrevented }; })()`);
          const warmSheet = await waitFor(sheetOf, 30_000, 300);
          sheetDrawnAt = Date.now();
          const joinCalls0 = (await joinerRec(j))?.counts?.['sharing:join'] ?? 0;
          const relayBeforeReturn = joinerRelay.conns.length;
          await kv(j, `focusIn(${J(joinTitle)})`).catch(() => null);
          await press(j, keyOf('\r'));
          await sleep(900);
          const r1 = await joinerRec(j);
          const returnPress = { joinCalls: (r1?.counts?.['sharing:join'] ?? 0) - joinCalls0, sheetOpen: (await sheetOf()) !== null, relayConns: joinerRelay.conns.length - relayBeforeReturn };
          const net = r1 === null ? null : {
            toDoor: (r1.net ?? []).filter((x) => x.port === joinerRelay.port || x.host === OWNER_NAME).length,
            tsLookups: (r1.dns ?? []).filter((x) => String(x.host).endsWith('.ts.net')).length,
            requests: (r1.http ?? []).filter((x) => x.port === joinerRelay.port || x.path === '/pair' || String(x.path).startsWith('/v1/')).length
          };
          const relayBeforeJoin = joinerRelay.conns.length - relayAt0;
          const dnsBeforeJoin = JOINER.dns.log().length - dnsAt0;
          // THE RECORDERS' OWN LIFE, asked after the zeros above were read (probe:p378's review).
          const controls = await mev(j, `(() => { const r = ${LOAD}; const x = globalThis.__p379j; if (!x) return 'null'; const n0 = { dns: x.dns.length, net: x.net.length, http: x.http.length }; try { r('node:dns').lookup(379, () => {}); } catch (e) { } const s = new (r('node:net').Socket)(); try { s.connect({ host: '127.0.0.1', port: -1 }); } catch (e) { } try { s.destroy(); } catch (e) { } try { const h = r('node:http'); const agent = new h.Agent(); agent.createConnection = () => { throw new Error('p379 control: no socket'); }; const q = h.request({ host: '127.0.0.1', port: 9, path: '/p379-control', agent }); q.on('error', () => {}); q.destroy(); } catch (e) { } return JSON.stringify({ dns: x.dns.length - n0.dns, net: x.net.length - n0.net, http: x.http.length - n0.http }); })()`).then((t) => JSON.parse(t)).catch(() => null);
          // PHASE 379.2 (IN, its FREE half): main's arrival and the Into row the sheet drew, read before Join (a pull
          // never empties the slot and sends nothing), after OJ's own zeros were read.
          if (on('IN')) inFree = await intoReadings(j).catch((err) => ({ read: false, why: String(err?.message ?? err).slice(0, 200) }));
          // JOIN, 600 ms after the sheet drew (the house's own pause, D23 of 378).
          const wait = 600 - (Date.now() - sheetDrawnAt);
          if (wait > 0) await sleep(wait);
          if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) throw new Error('the Join button could not be pressed');
          const joined = await waitFor(async () => {
            const got = await sharing(j, 'joins');
            const one = got.ok ? (got.value ?? []).find((x) => x.flavor === 'orchestrator') ?? null : null;
            return one !== null ? one : null;
          }, 120_000, 500);
          joinId = joined === null ? null : String(joined.id).replace(/^share:/, '');
          // THE THREE MOMENTS: the setup read with the disk and git at each (D19's proof).
          const cache = () => (joinId === null ? null : join(JOINER.profile, 'gmux', 'sharing', 'folders', joinId));
          const momentOf = (setup) => {
            const rows = Object.fromEntries((setup?.rows ?? []).map((r) => [r.id, r.state]));
            const cacheFiles = cache() === null ? 0 : Object.keys(treeShas(cache()) ?? {}).length;
            const cloned = existsSync(join(CLONE, '.git'));
            let head = null;
            if (cloned) {
              try {
                head = git(CLONE, ['rev-parse', 'HEAD']).trim();
              } catch {
                head = null;
              }
            }
            const agrees =
              (rows.folder !== 'done' || cacheFiles > 0) &&
              (rows.code === 'done' ? head === servedHead : !cloned) &&
              rows.joined === 'done';
            return { rows, cacheFiles, cloned, headIsServed: head === servedHead, agrees };
          };
          // The first answer after Join; a moment while the Code row runs (the clone is paced, so it is seen
          // running whatever order the folder and the code finish in); and the moment every row Start needs is done.
          const moments = [];
          const first = await waitFor(setupNow, 30_000, 200);
          if (first !== null) moments.push(momentOf(first));
          const second = await waitFor(async () => {
            const s = await setupNow();
            // Running, or done already when the clone outran this file's reads: either is a moment to hold to the disk.
            return s !== null && s.rows.some((r) => r.id === 'code' && (r.state === 'running' || r.state === 'done')) ? s : null;
          }, 180_000, 100);
          if (second !== null) moments.push(momentOf(second));
          const third = await waitFor(async () => {
            const s = await setupNow();
            return s !== null && ['joined', 'folder', 'remote', 'code', 'claude'].every((id) => s.rows.some((r) => r.id === id && r.state === 'done')) ? s : null;
          }, 300_000, 300);
          if (third !== null) moments.push(momentOf(third));
          // PHASE 379.2 (IN, its FREE half): the Code row as the setup sheet drew it, once done.
          if (on('IN') && inFree !== undefined && inFree.read === true) inFree.code = await drawnCodeRow(j, third === null ? 1_000 : 15_000);
          const done = third === null ? null : Object.fromEntries(third.rows.map((r) => [r.id, r.state]));
          let originIsShared = false;
          try {
            originIsShared = git(CLONE, ['config', 'remote.origin.url']).trim() === SERVED_URL;
          } catch {
            originIsShared = false;
          }
          const r2 = await joinerRec(j);
          arm('OJ', {
            cold,
            warm: warmSheet === null ? { emitted: warmEv?.emitted === true, sheet: null } : { emitted: warmEv?.emitted === true, prevented: warmEv?.prevented === true, sheet: warmSheet },
            relayConns: relayBeforeJoin,
            dnsQuestions: dnsBeforeJoin,
            net,
            hooksLive: controls !== null && controls.dns >= 1 && controls.net >= 1 && controls.http >= 1,
            returnPress,
            moments,
            done,
            clone: { headIsServed: moments.at(-1)?.headIsServed === true, originIsShared },
            presses: pressesOf(r2?.counts ?? null),
            // THE PROBE REVIEW: the invoke recorder counted this file's own asks (it asked `sharing:joins` above),
            // so its count of presses is a count and never a recorder that saw nothing.
            ipcLive: (r2?.counts?.['sharing:joins'] ?? 0) > 0
          });
        });
        if (joinId === null) throw new Error('the joining Mac never joined as an orchestrator: every arm after OJ is UNREADABLE');
        {
          const st = await sharing(o, 'status');
          const mac = st.ok ? (st.value.macs ?? []).find((m) => m.flavor === 'orchestrator') ?? null : null;
          joinedDevice = mac?.device ?? null;
          joinedLabel = mac?.label ?? null;
          report.printed.joined = { label: joinedLabel === null ? null : { sha: sha(joinedLabel), length: joinedLabel.length }, join: joinId };
        }
        if (on('PH')) {
          const p = await phonePoint(o, 'OJ');
          if (p !== null) points.push(p);
        }

        // ------------------------------------------------------------ KS
        await armSafely('KS', async () => {
          const offered = await sharing(o, 'keyNames', folder);
          const offeredNames = offered.ok ? offered.value : null;
          const chosen = await sharing(o, 'setKeyNames', { folder, names: [...KEY_NAMES] });
          const want = joinedLabel === null ? null : noticeOf(joinedLabel, PROJECT_NAME);
          const toast = want === null ? null : await waitFor(async () => (await kv(o, 'toasts()').catch(() => [])).find((t) => t.text === want) ?? null, 20_000, 500);
          const clicked = want !== null && (await kv(o, `toastAction(${J(want)}, 'Send keys')`).catch(() => false)) === true;
          const sentWant = joinedLabel === null ? null : sentKeysOf(KEY_NAMES.length, joinedLabel);
          const sent = sentWant === null || !clicked ? null : await waitFor(async () => ((await kv(o, 'toasts()').catch(() => [])).some((t) => t.text === sentWant) ? true : null), 30_000, 500);
          const keysRow = await waitFor(async () => {
            const s = await setupNow();
            const row = s?.rows.find((r) => r.id === 'keys') ?? null;
            return row !== null && row.state === 'done' ? row : null;
          }, 60_000, 500);
          const lastRow = keysRow ?? (await setupNow())?.rows.find((r) => r.id === 'keys') ?? null;
          const rowText = lastRow === null ? '' : `${lastRow.detail ?? ''} ${lastRow.label ?? ''}`;
          arm('KS', {
            offered: offeredNames !== null && typeof offeredNames.offered === 'number' && offeredNames.offered >= KEY_NAMES.length,
            chosen: chosen.ok ? chosen.value?.chosen?.length ?? 0 : 0,
            notice: toast === null ? { matches: false } : { matches: true, actions: toast.actions, words: wordsOf(toast.text) },
            sent: { matches: sent === true },
            keysRow: lastRow === null ? null : { state: lastRow.state, matches: rowText.includes(keysRowOf(KEY_NAMES.length, FROM)) }
          });
        });

        // ------------------------------------------------------------ ST
        await armSafely('ST', async () => {
          // PHASE 379.1: the face before the plant, printed: at HEAD it draws no line and Start is on.
          const beforePlant = await kv(j, "sheet('setup')").catch(() => null);
          report.printed.stBeforePlant = beforePlant === null ? null : { face: beforePlant.face, line: beforePlant.line, refusal: beforePlant.refusal, startEnabled: startOn(beforePlant) };
          // His danger default, planted by the settings store's own write (main's `settings:set` handler).
          // Asked as the main window asks it (a trusted sender, its main frame), so the store's own write seals it.
          const planted = await plantClaude(j, SEAL_SKIP);
          report.printed.dangerPlanted = planted;
          // PHASE 379.1: the press waits for the line the plant draws, so it names the line main composes from the
          // sealed argv (a press over the face before it would name none, and main would start nothing).
          const sheet = await waitFor(async () => {
            const s = await kv(j, "sheet('setup')").catch(() => null);
            return s !== null && s.face === 'ready' && s.line === STARTS_LINE ? s : null;
          }, 60_000, 500);
          const before = (await sessions(j)).filter((s) => s.machine === null);
          const pressedStart = (await kv(j, "pressIn('setup', 'start')").catch(() => false)) === true;
          const made = await waitFor(async () => {
            const now = (await sessions(j)).filter((s) => s.machine === null && !before.some((b) => b.id === s.id));
            return now.length > 0 ? now : null;
          }, 60_000, 500);
          // SEC's message log, read NOW (the probe review): tmux keeps the last `message-limit` lines and the joiner's
          // control client logs one a command, so by SEC's end-of-run read the keyed create's own line has long left
          // it (the integrator's run read 1,001 lines there). Read while it still holds the create, its control the
          // create's own `GMUX_SESSION_ID=<id>` pair, so a canary on that line could not be missed.
          // THE FIX ROUND (lens B): the window lists a session from its manifest row, which the create writes BEFORE
          // tmux's keyed create runs (the update-environment listing goes first), so a read at the first sight of
          // the row could come before the create's own line. The log is read until that line is in it, at most 15 s.
          {
            const first = (await sessions(j)).find((s) => s.machine === null && !before.some((b) => b.id === s.id)) ?? null;
            let msgs = null;
            if (first !== null) {
              msgs = await waitFor(async () => {
                const m = tmuxOut(JOINER, 'show-messages');
                return m !== null && atCreateOf(m, first.id, CANARIES).control ? m : null;
              }, 15_000, 100);
              if (msgs === null) msgs = tmuxOut(JOINER, 'show-messages');
            }
            sec.tmuxAtCreate = first === null ? null : msgs === null ? { read: false, control: false, hits: 0, lines: 0 } : atCreateOf(msgs, first.id, CANARIES);
          }
          await sleep(2_000);
          const madeAll = (await sessions(j)).filter((s) => s.machine === null && !before.some((b) => b.id === s.id));
          orchId = madeAll[0]?.id ?? null;
          // The stand-in: its own hello, THE launch line its own wrapper wrote (tied by pid: the wrapper execs the
          // runner, so the line's pid is the hello's `runnerPid`; the probe review), and `ps -E` of its own pid.
          const hello = orchId === null ? null : await waitFor(() => standinOf(orchId), 30_000, 250);
          const launchLine = hello === null ? null : launches().find((x) => x.pid === Number(hello.runnerPid)) ?? null;
          let envValues = 0;
          let envRead = false;
          if (hello !== null) {
            const e = run('/bin/ps', ['-E', '-ww', '-o', 'command=', '-p', String(hello.pid)], { timeout: 10_000 });
            envRead = e.status === 0 && String(e.stdout ?? '').length > 0;
            envValues = KEY_NAMES.filter((n) => String(e.stdout ?? '').includes(`${n}=${CANARY_VALUES[n]}`)).length;
          }
          const r = await joinerRec(j);
          const cloneReal = realOr(CLONE);
          // PHASE 379.1: what the press carried (printed), and ST's argv kept for SE when the plant sealed Skip.
          report.printed.stStarts = r?.starts ?? null;
          if (J(parsedOrNull(planted)) === J([SKIP_FLAG]) && Array.isArray(launchLine?.argv)) stArgv = launchLine.argv;
          arm('ST', {
            ready: sheet === null ? null : { face: sheet.face, line: sheet.line === STARTS_LINE, startDefault: sheet.buttons.some((b) => b.press === 'start' && (b.submit || b.autofocus)), words: wordsOf(sheet.text) },
            pressedStart,
            made: { count: madeAll.length, name: madeAll[0]?.name ?? null, inClone: madeAll.length === 1 && (madeAll[0].cwd === CLONE || String(madeAll[0].cwd ?? '').startsWith(`${CLONE}/`) || madeAll[0].projectPath === CLONE) },
            // The stand-in's OWN side of the launch, raw: its argv and the names of its environment as its wrapper
            // logged them (never a value), and whether its folder is the clone. The grader decides from these.
            standin:
              hello === null
                ? null
                : { argv: launchLine?.argv ?? null, envNames: launchLine?.envNames ?? null, inClone: launchLine !== null && (launchLine.cwd === cloneReal || launchLine.cwd === CLONE), launchPid: launchLine?.pid ?? null, runnerPid: Number(hello.runnerPid), values: envValues, envRead },
            presses: pressesOf(r?.counts ?? null)
          });
        });

        // ------------------------------------------------------------ TT
        await armSafely('TT', async () => {
          await mev(o, DOCK_RIGHT).catch(() => false);
          await mev(j, DOCK_RIGHT).catch(() => false);
          const p1Owner = await projectIdOf(o, P1);
          if (p1Owner !== null) await kv(o, `activateTab(${J(p1Owner)})`).catch(() => false);
          const cloneId = await projectIdOf(j, CLONE);
          if (cloneId !== null) await kv(j, `activateTab(${J(cloneId)})`).catch(() => false);
          const ownerTeam = await waitFor(async () => {
            const t = await kv(o, 'team()').catch(() => null);
            return t !== null && t.mac !== null && (t.mac.rows ?? []).includes(ORCHESTRATOR_NAME) ? t : null;
          }, 60_000, 500) ?? (await kv(o, 'team()').catch(() => null));
          const joinerTeam = await waitFor(async () => {
            const t = await kv(j, 'team()').catch(() => null);
            return t !== null && t.mac !== null && (t.mac.rows ?? []).length >= 2 ? t : null;
          }, 60_000, 500) ?? (await kv(j, 'team()').catch(() => null));
          // THE INTEGRATOR (2026-12-03), printed beside the reading and never graded: what each window's
          // dock holds and what main answers `sharing:team` for the folder, so a missing section says
          // whether the window drew nothing or main had no team.
          const diagOf = async (k, folder) => {
            const dom = await revOn(k.cdp, "(() => ({ dock: document.querySelector('[data-slot=\"session-dock\"]') !== null, collapsed: document.querySelector('.session-dock.collapsed') !== null, team: document.querySelector('[data-slot=\"team\"]') !== null, title: (document.querySelector('[data-slot=\"session-dock\"] .dock-title') || {}).innerText || null }))()").catch((e) => ({ ok: false, value: String(e?.message ?? e) }));
            const asked = await sharing(k, 'team', folder).catch((e) => ({ ok: false, value: String(e?.message ?? e) }));
            const t = asked.ok ? asked.value : null;
            // THE FIX ROUND (lens B): the other Mac's label is this Mac's host name on a real run, and the report may
            // be kept, so it is printed as its hash alone.
            const otherLabel = typeof t?.other?.label === 'string' ? `sha256:${sha(t.other.label).slice(0, 12)}` : null;
            return { dom: dom.ok ? dom.value : dom, team: asked.ok ? (t === null ? null : { folder: t.folder === folder, other: otherLabel, answering: t.other?.answering ?? null, claims: (t.claims ?? []).length }) : { error: String(asked.value).slice(0, 160) } };
          };
          report.printed.ttDiag = { owner: await diagOf(o, P1), joiner: await diagOf(j, CLONE) };
          // THE PROBE REVIEW: a dock that IS mounted with no team section in it is the app's failure, read as a
          // failure (no section, no rows, no Phases); only a dock that is not mounted at all is unreadable.
          const dockOf = (d) => d?.dom?.dock === true && d.dom.collapsed !== true;
          const teamOf = (t, dock, joinerSide) =>
            t === null
              ? dock
                ? { dock: true, section: false, ...(joinerSide ? { header: null } : {}), rows: [], phases: false, words: 0, chrome: 0 }
                : { dock: false }
              : { dock: true, section: t.mac !== null, ...(joinerSide ? { header: t.mac?.label ?? null } : {}), rows: t.mac?.rows ?? [], phases: t.phases !== null, words: t.words, chrome: t.chrome };
          arm('TT', {
            owner: teamOf(ownerTeam, dockOf(report.printed.ttDiag.owner), false),
            joiner: teamOf(joinerTeam, dockOf(report.printed.ttDiag.joiner), true)
          });
        });

        // ------------------------------------------------------------ TK
        await armSafely('TK', async () => {
          await mev(o, DOCK_RIGHT).catch(() => false);
          await mev(j, DOCK_RIGHT).catch(() => false);
          const jr = await shared(CLONE, JOINER.home, ['take', '555']);
          const takenAt = Date.now();
          const orr = await shared(P1, OWNER.home, ['take', '555']);
          const rows = await waitFor(async () => {
            const ot = await kv(o, 'team()').catch(() => null);
            const jt = await kv(j, 'team()').catch(() => null);
            const has = (t) => (t?.phases?.claims ?? []).some((c) => c.key === '555');
            return has(ot) && has(jt) ? true : null;
          }, ONE_HOLD_MS + 10_000, 250);
          const ms = Date.now() - takenAt;
          report.printed.tk = { ms };
          // THE HUB'S OWN REFS (the probe review): who holds 555 at the hub's tip, by each folder's own member id.
          const tkHub = hubClaims(hubPath());
          arm('TK', {
            joiner: { code: jr.code, out: jr.out },
            owner: { code: orr.code, out: orr.out === notAnsweringOf(FROM) ? orr.out : '(held line, label hashed)', heldByJoiner: joinedLabel !== null && heldOf('555', joinedLabel).test(orr.out) },
            rows: { owner: rows === true, joiner: rows === true, ms },
            hub: tkHub === null ? null : { holder: tkHub.claims['555']?.member ?? null, joiner: memberOf(CLONE), owner: memberOf(P1) }
          });
        });

        // ------------------------------------------------------------ RC
        await armSafely('RC', async () => {
          let oneDone = 0;
          let bothDone = 0;
          let noneDone = 0;
          let rounds = 0;
          /** Each round's key and the Mac whose command said done (null when not exactly one did). */
          const winners = [];
          const commitsBefore = hubFacts(hubPath()).count;
          const started = Date.now();
          for (let i = 1; i <= RACE_ROUNDS; i += 1) {
            const key = `rc-${String(i).padStart(3, '0')}`;
            const [a, b] = await Promise.all([shared(CLONE, JOINER.home, ['take', key]), shared(P1, OWNER.home, ['take', key])]);
            rounds += 1;
            const doneA = a.code === 0 && a.out === takenOf(key);
            const doneB = b.code === 0 && b.out === takenOf(key);
            const done = [doneA, doneB].filter(Boolean).length;
            const refused = [a, b].filter((x) => x.code === 1).length;
            if (done === 1 && refused === 1) oneDone += 1;
            else if (done === 2) bothDone += 1;
            else noneDone += 1;
            winners.push([key, done === 1 ? (doneA ? 'joiner' : 'owner') : null]);
          }
          report.printed.rc = { ms: Date.now() - started, load: load() };
          // THE HUB'S OWN REFS (the probe review): the commands' answers are the clients' report; every round's key
          // must be held at the hub's tip by the member of the Mac whose command said done, and by nobody else.
          const rcHub = hubClaims(hubPath());
          const members = { joiner: memberOf(CLONE), owner: memberOf(P1) };
          let held = 0;
          let agrees = 0;
          const byMac = { joiner: 0, owner: 0, other: 0 };
          if (rcHub !== null) {
            for (const [key, side] of winners) {
              const c = rcHub.claims[key];
              if (c === undefined) continue;
              held += 1;
              if (side !== null && members[side] !== null && c.member === members[side]) agrees += 1;
              if (c.member === members.joiner) byMac.joiner += 1;
              else if (c.member === members.owner) byMac.owner += 1;
              else byMac.other += 1;
            }
          }
          arm('RC', { rounds, oneDone, bothDone, noneDone, hub: rcHub === null ? null : { held, agrees, joiner: members.joiner, owner: members.owner, byMac, commits: hubFacts(hubPath()).count - commitsBefore } });
        });

        // ------------------------------------------------------------ CU
        await armSafely('CU', async () => {
          joinerRelay.cut();
          const cutAt = Date.now();
          const refusedBefore = joinerRelay.conns.filter((c) => c.refused).length;
          const before = hubFacts(hubPath()).count;
          for (let i = 1; i <= CATCH_UP_COMMITS; i += 1) await shared(P1, OWNER.home, ['take', `cu-${String(i).padStart(2, '0')}`]);
          const commits = hubFacts(hubPath()).count - before;
          const hubNow = () => {
            try {
              return hubTree(hubPath(), 'state/');
            } catch {
              return { tip: null, files: {} };
            }
          };
          // THE CUT, MEASURED (the probe review): the joiner tried his door while it was cut and was refused, and
          // it did NOT hold the 50 commits when the line came back; otherwise a catch-up says nothing.
          const refusedDuringCut = joinerRelay.conns.filter((c) => c.refused).length - refusedBefore;
          const behindAtRestore = !treesEqual(treeShas(join(CLONE, '.tortie-shared', 'state')), hubNow().files);
          joinerRelay.restore();
          const restoredAt = Date.now();
          const equal = await waitFor(() => (treesEqual(treeShas(join(CLONE, '.tortie-shared', 'state')), hubNow().files) ? true : null), 90_000, 1_000);
          const hub = hubNow();
          report.printed.cu = { cutMs: restoredAt - cutAt, catchUpMs: Date.now() - restoredAt, refusedDuringCut };
          arm('CU', { cut: refusedDuringCut > 0, refusedDuringCut, behindAtRestore, commits, equal: equal === true, files: Object.keys(hub.files).length });
        });

        // ------------------------------------------------------------ RL
        await armSafely('RL', async () => {
          const ruleFile = join(CLONE, '.tortie-shared', 'rules', 'plan.md');
          const readRule = () => {
            const b = readOr(ruleFile);
            if (b === null) return null;
            const t = b.toString('utf8');
            return t === 'p379 rule, the first version\n' ? 'old' : t.startsWith('p379 rule, the second version') ? 'new' : 'other';
          };
          writeFileSync(join(P1, '.tortie-shared', 'rules', 'plan.md'), 'p379 rule, the second version\n');
          const want = ruleChangedOf(FROM);
          const notice = await waitFor(async () => (await kv(j, 'toasts()').catch(() => [])).find((t) => t.text === want) ?? null, 60_000, 500);
          const beforeAccept = readRule();
          if (notice !== null) await kv(j, `toastAction(${J(want)}, 'Review')`).catch(() => false);
          const sheet = await waitFor(async () => kv(j, "sheet('rule')").catch(() => null), 20_000, 300);
          const accepted = (await kv(j, "pressIn('rule', 'accept')").catch(() => false)) === true;
          const afterAccept = await waitFor(() => (readRule() === 'new' ? 'new' : null), 30_000, 500) ?? readRule();
          // One byte more: asked again. THE PROBE REVIEW: asked again means a NEW notice (more of them than were
          // drawn before the write, so a second copy of the first one left on screen is not it) or main's own
          // pending review naming a file; and a notice that never came is the app's failure, read as one.
          const noticesBefore = (await kv(j, 'toasts()').catch(() => [])).filter((t) => t.text === want).length;
          writeFileSync(join(P1, '.tortie-shared', 'rules', 'plan.md'), 'p379 rule, the second version\n!');
          const again = await waitFor(async () => {
            const toasts = await kv(j, 'toasts()').catch(() => []);
            const pending = await sharing(j, 'review', joinId);
            return toasts.filter((t) => t.text === want).length > noticesBefore || (pending.ok && pending.value !== null && (pending.value.files ?? []).length > 0) ? true : null;
          }, 60_000, 1_000);
          arm('RL', { beforeAccept, notice: notice === null ? { matches: false, actions: [] } : { matches: true, actions: notice.actions }, sheet: sheet === null ? { file: false } : { file: (sheet.files ?? []).some((f) => String(f).endsWith('plan.md')) }, accepted, afterAccept, again: again === true });
        });

        // ------------------------------------------------------------ WB
        await armSafely('WB', async () => {
          const out = {};
          const wayback = await waitFor(async () => (await sessions(o)).find((s) => s.name === ORCHESTRATOR_NAME && s.machine !== null && s.machine.team === P1) ?? null, 60_000, 500);
          out.listed = wayback !== null;
          if (wayback === null) {
            arm('WB', out);
            return;
          }
          const sid = wayback.id;
          const openWay = async () => {
            await value(o, `window.__gmuxP95.select(${J(sid)})`);
            return waitFor(async () => ((await kv(o, `found(${J(sid)})`).catch(() => false)) ? true : null), 20_000, 300);
          };
          const compare = async () => {
            let last = null;
            await waitFor(async () => {
              const ow = await kv(o, `rows(${J(sid)})`).catch(() => null);
              // THE SECOND MAC'S OWN capture-pane, and where it was read from (the probe review): the `$`-id of the
              // orchestrator on the JOINER's socket, so a reading whose second side was composed rather than
              // captured has no `from` and cannot be graded.
              const from = tmuxIdOf(JOINER, orchId);
              const jc = from === null ? null : captureOn(JOINER, orchId);
              // A capture that failed this time never replaces a whole reading taken before it.
              if (jc === null && last !== null && last.from !== null) return null;
              last = { owner: ow === null ? null : trimRows(ow.rows), joiner: jc === null ? null : trimRows(jc), from: jc === null ? null : from };
              return rowsEqual(last.owner, last.joiner) ? true : null;
            }, 20_000, 400);
            return last;
          };
          await openWay();
          out.screens = {};
          await tell(orchId, [{ op: 'idle' }]);
          out.screens.idle = await compare();
          await tell(orchId, [{ op: 'press', command: 'ls p379' }]);
          await sleep(400);
          out.screens.ask = await compare();
          await tell(orchId, [{ op: 'alt', then: { op: 'idle' } }]);
          await sleep(400);
          out.screens.alt = await compare();
          await tell(orchId, [{ op: 'alt', on: false, then: { op: 'work', ms: 300 } }]);
          await sleep(1_200);
          out.screens.again = await compare();
          await tell(orchId, [{ op: 'idle' }]);
          await sleep(400);
          out.screens.rows = await compare();
          // At Read: 100 keys, no ask, nothing read.
          out.focused = (await kv(o, `focus(${J(sid)})`).catch(() => false)) === true;
          const c0 = await ownerCounts(o);
          const from = hr();
          if (out.focused) await typeText(o, 'abcdefghijklmnopqrstuvwxyz0123456789'.repeat(3).slice(0, 100), 10);
          await sleep(1_500);
          const c1 = await ownerCounts(o);
          const writes = ['sharing:keys', 'sharing:paste', 'sharing:say', 'sharing:choose'];
          const strip = await kv(o, `strip(${J([stripRead(joinedLabel ?? '?')])})`).catch(() => null);
          await rev(o, 'window.gmux.sharing.status()');
          const c2 = await ownerCounts(o);
          out.atRead = {
            asks: writes.reduce((n, ch) => n + ((c1?.[ch] ?? 0) - (c0?.[ch] ?? 0)), 0),
            bytes: (logFrom(orchId, from) ?? []).filter((l) => l.kind === 'read').length,
            strip: strip !== null,
            live: (c2?.['sharing:status'] ?? 0) > (c1?.['sharing:status'] ?? 0),
            // The stand-in's own log was READ (the probe review): it holds the screens it drew above, so its 0 reads
            // since `from` is a count of a log that exists, never of one that could not be found.
            logRead: (logFrom(orchId, 0n) ?? []).some((l) => l.kind === 'drew')
          };
          // The second person's raise (D29): the line from main, one Allow.
          const proposed = await sharing(j, 'proposeGive', joinId);
          const line = proposed.ok && proposed.value !== null ? proposed.value.line : null;
          // PHASE 379.1 (D8 of build/p3791/SPEC.md): first a confirm over the line the parents drew, a stale read, which
          // must give nothing: its own answer and the joins read after it both say Read.
          const giveOf = (list) => (Array.isArray(list) ? list.find((x) => String(x.id).endsWith(joinId))?.give ?? null : null);
          const staleAnswer = await sharing(j, 'confirmGive', { joinId, lineRead: parentGiveLineOf(FROM, PROJECT_NAME) });
          const joinsAfterStale = await sharing(j, 'joins');
          const stale = { answered: staleAnswer.ok === true, answeredGive: staleAnswer.ok ? giveOf(staleAnswer.value) : null, giveAfter: joinsAfterStale.ok ? giveOf(joinsAfterStale.value) : null };
          const allowed = line === null ? { ok: false } : await sharing(j, 'confirmGive', { joinId, lineRead: line });
          out.raise = { lineOk: line === giveLineOf(FROM, PROJECT_NAME), allowed: allowed.ok === true && (allowed.value ?? []).some((x) => String(x.id).endsWith(joinId) && x.give === 'read-write'), stale };
          // His keys land.
          await waitFor(async () => ((await kv(o, `strip(${J([STRIP_RW])})`).catch(() => null)) !== null ? true : null), 60_000, 500);
          // THE QUESTION ENDED, AND SEEN ENDED ON BOTH MACS, BEFORE HE TYPES (the probe review, 2026-12-03). The
          // `ask` screen above posted a PermissionRequest (hooks.ts: `needs_input`) that nobody answered, and a
          // session is never moved needs_input → idle without passing through working (state-machine.ts
          // `commitVerdict`), so whether the 300 ms turn of `again` cleared it was a race the second Mac's
          // activity reader had to win. While the second Mac reads its orchestrator as waiting, every picture
          // says `asking`, and Phase 378's pane holds a digit typed then as a PRESS and drops it when the question
          // moves (src/renderer/sharing/key-map.ts, D38): the integrator's run read `p`, `9` and `w` of `p379w`
          // and never the `3` and the `7`. So a turn long enough for the second Mac to see it working ends the
          // question the agent's own way (`work` posts `Stop`), and the keys wait until the second Mac's OWN list
          // reads the session idle and the picture his Mac is served says it is not asking.
          const statusBeforeTurn = (await sessions(j)).find((s) => s.id === orchId)?.status ?? null;
          const turned = await tell(orchId, [{ op: 'work', ms: WB_TURN_MS }]);
          // The turn over by the stand-in's own state (its `Stop` posted, its idle prompt drawn), so the second Mac's
          // status read next is the turn's end and never the moment before the turn began.
          await waitFor(() => (readState(STANDIN_DIR, turned.pid)?.mode === 'idle' ? true : null), WB_TURN_MS + 10_000, 200);
          const joinerIdle = await waitFor(async () => ((await sessions(j)).find((s) => s.id === orchId)?.status === 'idle' ? true : null), 30_000, 500);
          const servedOf = async () => {
            const got = await sharing(o, 'screen', { sessionId: sid, since: null });
            return got.ok && got.value?.screen !== null && got.value?.screen !== undefined ? got.value.screen : null;
          };
          const notAsking = joinerIdle === true ? await waitFor(async () => ((await servedOf())?.asking === false ? true : null), 20_000, 500) : null;
          const servedNow = await servedOf();
          const ready = { statusBeforeTurn, joinerIdle: joinerIdle === true, asking: servedNow === null ? null : servedNow.asking === true, notAsking: notAsking === true };
          await kv(o, `focus(${J(sid)})`).catch(() => false);
          // What main answered each keys write after the raise, read back for the fix round (never graded): the
          // outcome, the reason and how long it took, never a sentence or a key.
          const keysFrom = Number(await mev(o, 'globalThis.__p379o ? globalThis.__p379o.ipc.answers.length : -1').catch(() => -1));
          const from2 = hr();
          await typeText(o, 'p379w', 40);
          // Every chunk the stand-in read since, joined: keys typed apart arrive as chunks of their own.
          const landed = await waitFor(() => ((logFrom(orchId, from2) ?? []).filter((l) => l.kind === 'read').map((l) => String(l.hex ?? '')).join('').includes(Buffer.from('p379w').toString('hex')) ? true : null), 20_000, 250);
          // Every write the window sent after the raise, keys AND presses (a digit typed while the picture asks is a
          // press, `pressedMarker`), and the strip's two sentences a key the pane dropped leaves.
          const keysAnswers =
            keysFrom < 0
              ? null
              : await mev(
                  o,
                  `JSON.stringify(globalThis.__p379o.ipc.answers.slice(${String(keysFrom)}).filter((a) => a.ch === 'sharing:keys' || a.ch === 'sharing:choose' || a.ch === 'sharing:paste').map((a) => { try { const v = JSON.parse(a.text); return { ch: a.ch, outcome: v && v.outcome, reason: v && v.reason, ms: a.done - a.at }; } catch (e) { return { ch: a.ch, outcome: null, reason: 'unread', ms: a.done - a.at }; } }))`
                )
                  .then((t) => JSON.parse(String(t)))
                  .catch(() => null);
          const read = (logFrom(orchId, from2) ?? []).filter((l) => l.kind === 'read').map((l) => Buffer.from(String(l.hex ?? ''), 'hex').toString('latin1')).join('');
          const lineAfter = await kv(o, `strip(${J([QUESTION_MOVED_LINE, NOT_TYPABLE_LINE])})`).catch(() => null);
          const rowAfter = (await sessions(o).catch(() => [])).find((s) => s.id === sid) ?? null;
          out.typed = {
            ready,
            landed: landed === true,
            answers: keysAnswers,
            readChars: read.length,
            readP379: ['p', '3', '7', '9', 'w'].map((c) => read.includes(c)),
            line: lineAfter === QUESTION_MOVED_LINE ? 'question-moved' : lineAfter === NOT_TYPABLE_LINE ? 'not-typable' : null,
            status: rowAfter === null ? null : rowAfter.status ?? null
          };
          arm('WB', out);

          // -------------------------------------------------------- DL (printed)
          await armSafely('DL', async () => {
            const samples = [];
            const before = Number(await mev(o, 'globalThis.__p379o.ipc.answers.length'));
            for (let i = 0; i < DL_KEYS; i += 1) {
              const ch = String.fromCharCode(97 + (i % 26));
              await kv(o, `focus(${J(sid)})`).catch(() => false);
              await press(o, keyOf(ch));
              await sleep(1_500);
            }
            const rec = JSON.parse(await mev(o, `JSON.stringify(globalThis.__p379o.ipc.answers.slice(${String(before)}).map((a) => ({ ch: a.ch, at: a.at, done: a.done, rev: (() => { try { const v = JSON.parse(a.text); return v && v.revision ? v.revision : null; } catch (e) { return null; } })() })))`));
            const keysAt = rec.filter((a) => a.ch === 'sharing:keys').map((a) => a.at);
            const screens = rec.filter((a) => a.ch === 'sharing:screen' && a.rev !== null);
            for (const t of keysAt) {
              const prior = [...screens].filter((s) => s.done <= t).at(-1)?.rev ?? null;
              const next = screens.find((s) => s.done > t && s.rev !== prior);
              if (next !== undefined) samples.push(next.done - t);
            }
            const reading = { samples, middle: middleOf(samples), slowest: samples.length === 0 ? null : Math.max(...samples), path: 'loopback: his main, his door, the relay, the second Mac’s held request, its way-back door, its pane, its next screen answer, back' };
            report.printed.dl = reading;
            arm('DL', reading);
          });
        });

        // ------------------------------------------------------------ IL (the third fix round)
        // The lines the idle join holds, as the door counts them: the relay passes each line opened from here as
        // Funnel's ingress does (the client's half-close on to the door, the door's side held until the door closes
        // it), every line the join had is cut first so each one counted is such a line, and each state is held
        // IL_SETTLE_MS before IL_WINDOW_MS of it is read from the relay's door-side timeline.
        await armSafely('IL', async () => {
          const out = { windows: {}, live: {}, relay: {} };
          const wayRow = (await sessions(o)).find((s) => s.name === ORCHESTRATOR_NAME && s.machine !== null && s.machine.team === P1) ?? null;
          const ownLocal = (await sessions(o)).find((s) => s.name === NAMES.std && s.machine === null) ?? null;
          const hisOnJoiner = (await sessions(j)).find((s) => s.name === NAMES.std && s.machine !== null) ?? null;
          out.live.found = { wayback: wayRow !== null, ownLocal: ownLocal !== null, hisOnJoiner: hisOnJoiner !== null, orchestrator: orchId !== null };
          if (wayRow === null || ownLocal === null || hisOnJoiner === null || orchId === null) {
            arm('IL', out);
            return;
          }
          // A session drawn by ITS OWN pane (never the kit's one-terminal fallback), read by its data-session-id.
          const drawn = (k, sid) => value(k, `[...document.querySelectorAll('[data-session-id]')].filter((a) => a.dataset.sessionId === ${J(sid)} && a.querySelector('.xterm') !== null && a.getBoundingClientRect().width > 0).length`).catch(() => 0);
          const select = async (k, sid) => {
            await value(k, `window.__gmuxP95.select(${J(sid)})`).catch(() => null);
            if ((await waitFor(async () => ((await drawn(k, sid)) > 0 ? true : null), 5_000, 300)) === true) return true;
            // A session in another project's tab: that tab first, then the session.
            const tab = await value(k, `(async () => { const l = await window.gmux.sessions.list(); const s = l.find((x) => x.id === ${J(sid)}); const st = await window.__gmuxP95.state(); const p = s ? st.projects.find((q) => q.path === s.projectPath) : null; return p ? p.id : null; })()`).catch(() => null);
            if (tab !== null) await kv(k, `activateTab(${J(tab)})`).catch(() => false);
            await value(k, `window.__gmuxP95.select(${J(sid)})`).catch(() => null);
            return (await waitFor(async () => ((await drawn(k, sid)) > 0 ? true : null), 20_000, 300)) === true;
          };
          const windowOf = (from, to) => {
            const tl = joinerRelay.doorTimeline;
            let start = 0;
            for (const [t, n] of tl) {
              if (t <= from) start = n;
              else break;
            }
            const inside = tl.filter(([t]) => t > from && t <= to).map(([, n]) => n);
            const max = Math.max(start, ...inside);
            return { start, max, min: Math.min(start, ...inside), changes: inside.length, ms: to - from, phoneLeft: IL_SOURCE_LINES - max };
          };
          const counted = async (label) => {
            await sleep(IL_SETTLE_MS);
            const from = Date.now();
            await sleep(IL_WINDOW_MS);
            out.windows[label] = windowOf(from, Date.now());
          };
          const conns0 = joinerRelay.conns.length;
          joinerRelay.holdDoor = true;
          try {
            joinerRelay.cut();
            await sleep(300);
            joinerRelay.restore();
            // No pane on either Mac: his window on a session of his own, the second Mac's on its own orchestrator.
            out.live.noneOwner = await select(o, ownLocal.id);
            out.live.noneJoiner = await select(j, orchId);
            out.live.noneWaybackDrawn = await drawn(o, wayRow.id);
            out.live.noneHisDrawn = await drawn(j, hisOnJoiner.id);
            await counted('none');
            // His way-back pane open and idle (the second reverify's state), none on the second Mac.
            out.live.wayback = await select(o, wayRow.id);
            await counted('wayback');
            out.live.waybackRows = (await drawn(o, wayRow.id)) > 0 && (await kv(o, `rows(${J(wayRow.id)})`).catch(() => null)) !== null;
            // One pane on the second Mac (his session), none on his.
            out.live.oneOwner = await select(o, ownLocal.id);
            out.live.oneJoiner = await select(j, hisOnJoiner.id);
            out.live.oneWaybackDrawn = await drawn(o, wayRow.id);
            await counted('one');
            out.live.oneRows = (await drawn(j, hisOnJoiner.id)) > 0 && (await kv(j, `rows(${J(hisOnJoiner.id)})`).catch(() => null)) !== null;
          } finally {
            joinerRelay.holdDoor = false;
          }
          const mine = joinerRelay.conns.slice(conns0);
          out.relay = {
            lines: mine.filter((c) => !c.refused).length,
            held: mine.filter((c) => c.holds && !c.refused).length,
            // A line whose client half-closed before the door closed its side: the door held it on.
            heldAfterHalfClose: mine.filter((c) => c.holds && c.halfClosedAt !== null && c.doorClosedAt !== null && c.doorClosedAt > c.halfClosedAt).length,
            doorOpenAtEnd: joinerRelay.doorOpenNow()
          };
          report.printed.il = out;
          arm('IL', out);
        });

        // ------------------------------------------------------------ WL
        await armSafely('WL', async () => {
          const head = listeningOf(j.appPid, instrumentPortsOf(j));
          report.printed.wlJoinerTailscaleReads = JOINER.ts.readLog().length;
          arm('WL', { parent: pjListening ?? { read: false }, head, tailscale: { joinerCalls: JOINER.ts.readFunnel().length, real: watch === null ? 0 : watch.findings().length } });
        });
        if (on('PH')) {
          const p = await phonePoint(o, 'WB');
          if (p !== null) points.push(p);
        }

        // ------------------------------------------------------------ RM
        await armSafely('RM', async () => {
          if (on('SEC')) sec.hisRelease = await mev(o, HIS_RELEASE_EXPR).then((t) => JSON.parse(t)).catch(() => null);
          const out = {};
          const holdsBefore = joinerRelay.conns.length;
          // From his Settings, Shared Projects, the Mac's own row.
          o.settings = await attachSettings(o).catch(() => null);
          let pressed = false;
          if (o.settings !== null) {
            await revOn(o.settings, "(() => { location.hash = 'shared-projects'; return true; })()").catch(() => null);
            await sleep(1_000);
            const got = await revOn(o.settings, `(() => { const label = ${J(joinedLabel ?? '')}; const rows = [...document.querySelectorAll('section, li, div')].filter((x) => (x.innerText || '').includes(label) && [...x.querySelectorAll('button')].some((b) => (b.innerText || '').trim().startsWith('Remove'))); const row = rows.sort((a, b) => (a.innerText || '').length - (b.innerText || '').length)[0]; if (!row) return false; const b = [...row.querySelectorAll('button')].find((x) => (x.innerText || '').trim().startsWith('Remove')); b.click(); return true; })()`).catch(() => ({ ok: false }));
            pressed = got.ok && got.value === true;
            await sleep(800);
            // A confirmation, when Settings asks one, is answered by its own Remove.
            await revOn(o.settings, "(() => { const m = [...document.querySelectorAll('.modal, [role=\"dialog\"]')].find((x) => x.getBoundingClientRect().width > 0); if (!m) return false; const b = [...m.querySelectorAll('button')].find((x) => (x.innerText || '').trim().startsWith('Remove')); if (!b) return false; b.click(); return true; })()").catch(() => null);
          }
          if (!pressed && joinedDevice !== null) await sharing(o, 'removeMac', joinedDevice);
          const st = await waitFor(async () => {
            const s = await sharing(o, 'status');
            return s.ok && !(s.value.macs ?? []).some((m) => m.device === joinedDevice) ? s.value : null;
          }, 20_000, 500);
          out.removed = st !== null;
          // The Sessions Mac PA joined stays joined for PH, so the list is read for the ORCHESTRATOR Macs
          // (the integrator, 2026-12-03: the first run read 1 here, which was that Sessions Mac).
          out.macsAfter = st === null ? null : (st.macs ?? []).filter((m) => m.flavor === 'orchestrator').length;
          // Printed, not graded: whether Settings' own Remove was pressed, or the same channel was asked from the window.
          out.fromSettings = pressed;
          const keepsText = keepsKeysOf(joinedLabel ?? '?');
          out.keepsNotice =
            (o.settings === null ? false : ((await revOn(o.settings, `(document.body.innerText || '').includes(${J(keepsText)})`).catch(() => ({ ok: false }))).value === true)) ||
            (await kv(o, 'toasts()').catch(() => [])).some((t) => t.text === keepsText);
          // The joiner's hold: refused at his door from now on, which the joining Mac's own list of joins says
          // (its join no longer answering), while its line to his door still connects through the relay.
          const refused = await waitFor(async () => {
            const got = await sharing(j, 'joins');
            const one = got.ok ? (got.value ?? []).find((x) => String(x.id).endsWith(joinId)) ?? null : null;
            return one !== null && one.answering === false ? true : null;
          }, 60_000, 1_000);
          out.holdRefused = refused === true && joinerRelay.conns.length > holdsBefore;
          const cloneId = await projectIdOf(j, CLONE);
          if (cloneId !== null) await kv(j, `activateTab(${J(cloneId)})`).catch(() => false);
          if (orchId !== null) await value(j, `window.__gmuxP95.select(${J(orchId)})`).catch(() => null);
          out.strip = await waitFor(async () => kv(j, `strip(${J([takesWaitStrip(FROM)])})`).catch(() => null), 60_000, 1_000);
          out.command = await shared(CLONE, JOINER.home, ['take', 'rm-after']);
          const p1Owner = await projectIdOf(o, P1);
          if (p1Owner !== null) await kv(o, `activateTab(${J(p1Owner)})`).catch(() => false);
          await sleep(1_500);
          const t = await kv(o, 'team()').catch(() => null);
          out.sectionGone = t === null || t.mac === null;
          // THE PROBE REVIEW: a team read as null is gone only in a dock that is mounted and open.
          const dockNow = await revOn(o.cdp, "(() => document.querySelector('[data-slot=\"session-dock\"]') !== null && document.querySelector('.session-dock.collapsed') === null)()").catch(() => ({ ok: false }));
          out.dock = dockNow.ok === true && dockNow.value === true;
          arm('RM', out);
        });
        if (on('PH')) {
          const p = await phonePoint(o, 'RM');
          if (p !== null) points.push(p);
        }

        // ------------------------------------------------------------ SEC, the joiner's half (its crash last)
        // The joining Mac's invoke recorder, read whether or not SEC runs: RUN reads its count of protocol calls.
        try {
          const forms = CANARIES.flatMap((s) => s.text);
          sec.ipc.joiner = JSON.parse(await mev(j, `(() => { const r = globalThis.__p379j; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let hits = 0; for (const a of r.ipc.answers) if (forms.some((f) => a.text.includes(f))) hits += 1; return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, hits, protocol: r.protocol.length, crash: r.crash, errors: r.errors.length }); })()`));
        } catch {
          sec.ipc.joiner = { whole: false };
        }
        if (on('SEC')) {
          // The joiner's sealed slot, opened in its own main: how many canaries its record holds.
          try {
            sec.sealed.joiner = JSON.parse(await mev(j, `(() => { const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const { app, safeStorage } = r('electron'); const dir = path.join(app.getPath('userData'), 'gmux', 'sharing', 'builder-keys'); let names = []; try { names = fs.readdirSync(dir).filter((n) => n.endsWith('.cred')); } catch (e) { return JSON.stringify({ opened: false, why: 'no folder' }); } const values = ${J(Object.values(CANARY_VALUES))}; let canaries = 0; let opened = false; for (const n of names) { try { const t = safeStorage.decryptString(Buffer.from(fs.readFileSync(path.join(dir, n), 'utf8'), 'base64')); opened = true; canaries += values.filter((v) => t.includes(v)).length; } catch (e) { } } return JSON.stringify({ opened, files: names.length, canaries }); })()`));
          } catch {
            sec.sealed.joiner = { opened: false };
          }
          // The join record's device keys, read in the joiner's own main, for opening his sealed release here.
          let deviceKeys = null;
          try {
            deviceKeys = JSON.parse(await mev(j, `(() => { const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const { app, safeStorage } = r('electron'); const file = path.join(app.getPath('userData'), 'gmux', 'sharing', 'shared.json'); let raw; try { raw = fs.readFileSync(file); } catch (e) { return 'null'; } const tries = []; try { const o = JSON.parse(raw.toString('utf8')); for (const k of ['sealed', 'seal', 'data']) if (typeof o[k] === 'string') tries.push(Buffer.from(o[k], 'base64')); } catch (e) { } tries.push(Buffer.from(raw.toString('utf8').trim(), 'base64'), raw); for (const b of tries) { try { const t = safeStorage.decryptString(b); const at = t.indexOf(':'); if (!t.startsWith('gmux-shared-v1:')) continue; const store = JSON.parse(t.slice('gmux-shared-v1:'.length)); const one = (store.joins || []).find((x) => x.id === ${J(joinId)}); if (!one) return 'null'; return JSON.stringify({ exchangeKey: one.device.exchangeKey, exchangePrivate: one.device.exchangePrivate, signingKey: one.device.signingKey, dx: one.dx }); } catch (e) { } } return 'null'; })()`));
          } catch {
            deviceKeys = null;
          }
          // Every process of the run: arguments everywhere; environments of the joiner's processes, the stand-in's tree apart.
          {
            const table = processTable();
            const ours = [...table.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || r.command.includes(OWNER.short) || r.command.includes(JOINER.short) || apps.has(r.pid) || shims.has(r.pid)));
            const standinPane = orchId === null ? null : Number(paneFormat(JOINER, orchId, '#{pane_pid}'));
            const inside = standinPane !== null && standinPane > 1 ? treeOf(table, standinPane) : new Set();
            const joinerTree = j.appPid > 1 ? treeOf(table, j.appPid) : new Set();
            const joinerServer = Number(String(tmuxOut(JOINER, 'display-message', '-p', '#{pid}') ?? '').trim());
            const joinerSide = new Set([...joinerTree, ...(joinerServer > 1 ? treeOf(table, joinerServer) : [])]);
            let commandHits = 0;
            let envOutside = 0;
            let envInside = 0;
            let controls = 0;
            for (const r of ours) if (holdsSecret(r.command, CANARIES)) commandHits += 1;
            const all = [...new Set([...ours.map((r) => r.pid), ...joinerSide])];
            for (let i = 0; i < all.length; i += 40) {
              const pids = all.slice(i, i + 40).map((p) => String(p));
              const e = run('/bin/ps', ['-E', '-ww', '-o', 'pid=,command=', '-p', pids.join(',')], { timeout: 20_000 });
              for (const line of String(e.stdout ?? '').split('\n')) {
                const pid = Number(/^\s*(\d+)/.exec(line)?.[1] ?? 0);
                if (line.includes(PS_CONTROL)) controls += 1;
                if (!holdsSecret(line, CANARIES)) continue;
                if (inside.has(pid)) envInside += 1;
                else if (joinerSide.has(pid)) envOutside += 1;
              }
            }
            sec.ps = { processes: ours.length, commandHits, envOutside, envInside, controls };
          }
          // The joiner's tmux: its session and global environments, and its message log. THE PROBE REVIEW: each read
          // carries its own control, so an environment that was never read is never a clean one: the global one
          // holds this run's launch variable (tmux copies the server's environment into it, and every launch of the
          // run carries P379_PS_CONTROL), and the session's holds its own `GMUX_SESSION_ID` (a `-e` pair).
          {
            const globalEnv = tmuxOut(JOINER, 'show-environment', '-g');
            const tid = orchId === null ? null : tmuxIdOf(JOINER, orchId);
            const sessionEnv = tid === null ? null : tmuxOut(JOINER, 'show-environment', '-t', tid);
            const msgs = tmuxOut(JOINER, 'show-messages');
            sec.tmux = {
              read: msgs !== null,
              globalRead: globalEnv !== null && globalEnv.includes(`P379_PS_CONTROL=${PS_CONTROL}`),
              sessionRead: sessionEnv !== null && orchId !== null && sessionEnv.includes(`GMUX_SESSION_ID=${orchId}`),
              environment: holdsSecret(`${globalEnv ?? ''}\n${sessionEnv ?? ''}`, CANARIES) ? 1 : 0,
              messages: msgs !== null && holdsSecret(msgs, CANARIES) ? 1 : 0,
              lines: msgs === null ? 0 : msgs.split('\n').length,
              atCreate: sec.tmuxAtCreate ?? null
            };
          }
          sec.deviceKeys = deviceKeys;
          // THE CRASH, last: a dump of the joiner's main after the keyed create, in its own scratch profile.
          const dumpsBefore = new Set(dumpsIn(JOINER.profile));
          j.crashed = true;
          await mev(j, 'setTimeout(() => process.crash(), 200), true', 5_000).catch(() => null);
          const dump = await waitFor(() => dumpsIn(JOINER.profile).find((d) => !dumpsBefore.has(d)) ?? null, 30_000, 500);
          if (dump === null) sec.dump = { read: false, made: false };
          else {
            await waitFor(() => {
              try {
                const a = statSync(dump).size;
                return a > 0 ? true : null;
              } catch {
                return null;
              }
            }, 10_000, 250);
            await sleep(1_000);
            const bytes = readOr(dump);
            sec.dump = { read: bytes !== null, made: true, hits: bytes !== null && holdsSecret(bytes, CANARIES) ? 1 : 0, control: bytes !== null && bytes.includes(Buffer.from(PS_CONTROL)), bytes: bytes === null ? 0 : bytes.length };
          }
        }
      },
      { namesSocket: true, cold: true, crashes: on('SEC') }
    );

    // ------------------------------------------------------------ SEC, his half
    // His invoke recorder, read whether or not SEC runs: RUN reads its count of protocol calls.
    try {
      const forms = CANARIES.flatMap((s) => s.text);
      sec.ipc.owner = JSON.parse(await mev(o, `(() => { const r = globalThis.__p379o; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let hits = 0; for (const a of r.ipc.answers) if (forms.some((f) => a.text.includes(f))) hits += 1; return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, hits, protocol: r.protocol.length }); })()`));
    } catch {
      sec.ipc.owner = { whole: false };
    }
    if (on('SEC')) {
      // His sealed release, opened in his main (the safeStorage layer), then opened HERE with the device's own key (D24).
      try {
        const raw = sec.hisRelease ?? JSON.parse(await mev(o, HIS_RELEASE_EXPR));
        const values = Object.values(CANARY_VALUES);
        const plainAtRest = (raw.records ?? []).some((rec) => values.some((v) => J(rec).includes(v)));
        let canaries = 0;
        const dk = sec.deviceKeys;
        if (dk !== null && dk !== undefined) {
          for (const rec of raw.records ?? []) {
            const plain = openReleaseHere(rec.sealed, dk.exchangePrivate, dk.exchangeKey, dk.dx, deviceIdOf(dk.signingKey), rec.gen);
            if (plain !== null) canaries = Math.max(canaries, values.filter((v) => plain.toString('utf8').includes(v)).length);
          }
        }
        sec.sealed.owner = { opened: raw.opened === true, keysRead: dk !== null && dk !== undefined && typeof dk.exchangePrivate === 'string', plainAtRest, canaries };
      } catch (err) {
        sec.sealed.owner = { opened: false, why: String(err?.message ?? err).slice(0, 120) };
      }
    }

    // ==================================================================
    // PHASE 379.1 (build/p3791/SPEC.md §8): THE START COPIES, one at a time while he runs, after RM and his SEC
    // half, in the order SP, SO, SH, with nothing else moving the hub between them; then SE from their readings
    // and ST's; then the phone's point after them.
    // ==================================================================
    for (const id of ['SP', 'SO', 'SH']) {
      await armSafely(id, async () => {
        arm(id, await startCopy(o, id));
      });
    }
    await armSafely('SE', async () => {
      arm('SE', { asked: { SO: on('SO'), SP: on('SP'), ST: on('ST') }, head: soSealedFace, parent: spSealedFace, headArgv: stArgv, parentArgv: spArgv });
    });
    const lastStart = ['SP', 'SO', 'SH'].filter((id) => on(id)).at(-1) ?? null;
    if (on('PH') && lastStart !== null) {
      const p = await phonePoint(o, lastStart);
      if (p !== null) points.push(p);
    }

    // ==================================================================
    // PHASE 379.2 (build/p3792/SPEC.md §8): THE ADOPT COPIES, one at a time while he runs, after SH and the start
    // copies' point, `adoptparent` first; each HOME holds this file's own clone of the project at ~/p1 before its
    // link. Then IN (with the joiner's own free half), OP and RJ from adopthead, and the phone's point after it.
    // ==================================================================
    if (['IP', 'OQ'].some((id) => on(id))) {
      const xp = await adoptCopy(o, 'adoptparent');
      report.printed.adoptparent = { stops: xp.stops };
      await armSafely('IP', async () => {
        arm('IP', joinReadingOf(xp));
      });
      await armSafely('OQ', async () => {
        arm('OQ', oqReadingOf(xp));
      });
    }
    if (['IN', 'OP', 'RJ'].some((id) => on(id))) {
      const xh = await adoptCopy(o, 'adopthead');
      // Printed, never graded: what main answered the second join's Start, and the entries of ~/p1 that moved.
      report.printed.adopthead = { stops: xh.stops, rejoin: xh.rj === undefined ? null : { answers: xh.rj.started?.answers ?? null, movedAfterLeave: xh.rj.snap?.moved ?? null, movedSinceLeave: xh.rj.snap?.movedSinceLeave ?? null } };
      await armSafely('IN', async () => {
        arm('IN', { free: inFree ?? null, adopt: joinReadingOf(xh) });
      });
      await armSafely('OP', async () => {
        arm('OP', opReadingOf(xh));
      });
      await armSafely('RJ', async () => {
        arm('RJ', rjReadingOf(xh));
      });
      if (on('PH')) {
        const p = await phonePoint(o, 'adopthead');
        if (p !== null) points.push(p);
      }
    }

    // ==================================================================
    // PHASE 379.6 (build/p3796/SPEC.md §8): REJOINPARENT, after adopthead, one launch at a time while he runs: the
    // re-join at the rejoin parent to Start's refusal, then the same profile at HEAD (the update). Then the phone's
    // point after it.
    // ==================================================================
    if (on('RU')) {
      const xr = await rejoinCopy(o);
      // Printed, never graded: the Code row's states at HEAD in order, where the sheet was, what main answered each
      // Start, and the entries of ~/p1 that moved.
      report.printed.rejoinparent = {
        parentStopped: xr.parent?.stopped ?? null,
        headStopped: xr.head?.stopped ?? null,
        quit: xr.parent?.quit ?? null,
        parentAnswers: xr.parent?.refused?.answers ?? null,
        parentMarkerAfter: xr.parent?.markerAfter === undefined ? null : xr.parent.markerAfter === xr.parent?.marker?.first,
        headStates: xr.head?.states ?? null,
        headSheetIn: xr.head?.sheetIn ?? null,
        headAnswers: xr.head?.started?.answers ?? null,
        movedAfterLeave: xr.parent?.snap?.moved ?? null,
        movedSinceLeave: xr.head?.movedSinceLeave ?? null
      };
      await armSafely('RU', async () => {
        arm('RU', xr);
      });
      if (on('PH')) {
        const p = await phonePoint(o, 'rejoinparent');
        if (p !== null) points.push(p);
      }
    }

    // ==================================================================
    // PHASE 383 (build/p383/SPEC.md §8): THE COPY COPIES, after rejoinparent, one launch at a time while he runs:
    // copyparent at the copy parent (CP; since Phase 383.1 383 as landed and the hostile owner), then copyhead at
    // HEAD (CH, Phase 383.1's attack, first; CO to CX, a relaunch for CR). Then the phone's
    // point after them. CM is stated and not driven: the run has no second machine, and the main builder's CC3
    // vitest row is its proof.
    // ==================================================================
    if (on('CP')) {
      const xc = await copyParentCopy(o);
      report.printed.copyparent = { stopped: xc.stopped ?? null, git: xc.git === undefined ? null : { total: xc.git.total, inCopy: xc.git.inCopy }, code: xc.code ?? null, asks: xc.asks ?? null };
      await armSafely('CP', async () => {
        arm('CP', xc);
      });
    }
    if (COPY_HEAD_ARMS.some((id) => on(id))) {
      const xh = await copyHeadCopy(o);
      // Printed, never graded: the copy's stops, the control's canaries, the programs the ordinary git of the hostile
      // project ran after Start (the window's own Source Control, as at the parent for any project opened), and the
      // git each arm saw in its copy by kind.
      report.printed.copyhead = {
        stops: xh.stops,
        // PHASE 383.1: how each arm's ~/p1 was put back (CH's session ended, ~/p1 removed), and which way CO's ~/p1
        // went once its press chose ~/code/p1 (Tortie's finished clone left, or cancelled).
        cleared: xh.cleared ?? null,
        coP1After: xh.CO?.p1After ?? null,
        control: xh.plants?.control ?? null,
        hostileAfterStart: Array.isArray(xh.CX?.hostile?.all) ? xh.CX.hostile.all.filter((c) => c.ours === false).map((c) => c.name) : null,
        git: Object.fromEntries(COPY_HEAD_ARMS.filter((id) => xh[id]?.git !== undefined).map((id) => [id, { total: xh[id].git.total, inCopy: xh[id].git.inCopy, strangers: xh[id].git.strangers }]))
      };
      for (const id of COPY_HEAD_ARMS) {
        await armSafely(id, async () => {
          arm(id, copyReadingOf(xh, id));
        });
      }
      if (on('PH')) {
        const p = await phonePoint(o, 'copyhead');
        if (p !== null) points.push(p);
      }
    }
    if (['CP', ...COPY_HEAD_ARMS].some((id) => on(id))) {
      const why = 'notDriven: a project on another machine is never offered (D2); the run has no second machine, and src/main/sharing/__tests__/p383-copies.test.ts row CC3 is its proof';
      report.arms.push({ id: 'CM', ok: null, notDriven: true, said: why });
      say(`NOT DRIVEN CM: ${why}`);
    }
  }, { namesSocket: true });
} catch (err) {
  unreadable += 1;
  report.error = String(err?.message ?? err);
  say(`the run stopped, so every arm after this point is UNREADABLE: ${report.error}`);
} finally {
  const safely = (label, fn, fallback = null) => {
    try {
      return fn();
    } catch (err) {
      (report.ending ??= []).push(`${label}: ${String(err?.message ?? err)}`);
      return fallback;
    }
  };
  rmSync(COLD_LINK, { force: true });
  const leaked = watch === null ? [] : safely('the Tailscale watcher', () => watch.stop(), []);
  for (const copy of [OWNER, JOINER]) {
    if (copy.ts !== null) {
      const ended = safely(`the ${copy.role}'s Tailscale stand-in`, () => endStandinProcesses(copy.ts.dir, 1_500), { ended: [], left: ['unknown'] });
      standinsEnded = { ended: [...standinsEnded.ended, ...ended.ended], left: [...standinsEnded.left, ...ended.left] };
    }
    if (copy.dns !== null) await copy.dns.close().catch((err) => (report.ending ??= []).push(`the ${copy.role}'s DNS stand-in: ${String(err?.message ?? err)}`));
  }
  await joinerRelay.close().catch(() => undefined);
  await sessionsRelay.close().catch(() => undefined);
  await new Promise((r) => (gitServer === null ? r() : gitServer.close(() => r())));
  // Every child this run started itself (the git CGI, the folder commands), by its own handle.
  for (const child of [...children]) {
    if (child.exitCode === null) {
      try {
        child.kill('SIGKILL');
      } catch {
        /* gone */
      }
    }
  }
  await sleep(200);
  const childrenLeft = [...children].filter((c) => c.exitCode === null && c.signalCode === null).length;
  // Every agent stand-in this run started, each read again before it is signalled; never by pattern.
  const helloPids = new Set(safely("the stand-ins' hellos", () => hellos(STANDIN_DIR), []).flatMap((h) => [Number(h.pid), Number(h.runnerPid)]).filter((p) => Number.isInteger(p) && p > 1));
  const ours = (rows, pid) => {
    const command = rows.get(pid)?.command ?? '';
    if (pid === process.pid || command === '') return false;
    return command.includes(RUN) || ALL_COPIES.some((c) => command.includes(c.short)) || (helloPids.has(pid) && command.includes(STANDIN_PATH));
  };
  const table = processTable();
  const pids = [...new Set([...helloPids, ...table.keys()])].filter((p) => Number.isInteger(p) && p > 1 && ours(table, p));
  for (const pid of pids) {
    if (!ours(processTable(), pid)) continue;
    try {
      process.kill(pid, 'SIGTERM');
    } catch {
      /* gone with its pane */
    }
  }
  for (let i = 0; i < 20 && pids.some(alive); i += 1) await sleep(100);
  {
    const now = processTable();
    for (const pid of pids.filter((p) => alive(p) && ours(now, p))) {
      try {
        process.kill(pid, 'SIGKILL');
      } catch {
        /* gone */
      }
    }
  }
  await sleep(300);
  const after = processTable();
  const agentsLeft = pids.filter((p) => alive(p) && ours(after, p)).length;
  const runLeft = [...after.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || ALL_COPIES.some((c) => r.command.includes(c.short)))).length;
  const electronsLeft = [...after.values()].filter((r) => ALL_COPIES.some((c) => r.command.includes(c.profile)) || ((shims.has(r.pid) || apps.has(r.pid)) && /[Ee]lectron|Tortie/.test(r.command))).length;
  // Every copy's socket, the start copies' since Phase 379.1 (one never launched has none, and reads as gone).
  const socketAsks = ALL_COPIES.map((copy) => run('tmux', ['-L', copy.socket, 'list-sessions'], { env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp }, timeout: 10_000 }));
  const socketsRead = socketAsks.every((r) => r.error === undefined && Number.isInteger(r.status));
  const socketsGone = socketsRead && socketAsks.every((r) => r.status !== 0);
  // PHASE 379.1: a scratch server still up here was left by a run that stopped before the launch that names its
  // socket, whose teardown ends it (Phase 379.1's development run left the owner's, from PA, when launch 3 was
  // refused). RUN has read the sockets above; each copy's server is now ended by the house's one helper, which
  // proves it gone (one already gone is "no server" and nothing is signalled), while its TMUX_TMPDIR is still there.
  try {
    const { endScratchServer } = await import('../scratch-tmux.mjs');
    const tmuxCandidates = [...new Set([ROOT, ...[PARENT, START_PARENT, OPEN_PARENT, REJOIN_PARENT, COPY_PARENT].filter((c) => c !== '').map((c) => resolve(c))].map((c) => join(c, 'build', 'vendor', 'tmux', 'bin', 'tmux')).concat(['tmux']))];
    for (const copy of ALL_COPIES) {
      const v = safely(`the ${copy.name}'s scratch tmux server`, () => endScratchServer(copy.socket, { candidates: tmuxCandidates, env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp } }), null);
      if (v !== null && v.ok === true && v.serverPid === null) continue;
      (report.ending ??= []).push(`the ${copy.name}'s scratch tmux server ${v === null ? 'could not be asked' : v.serverPid === null ? 'was not reached' : `was still up at the end (pid ${String(v.serverPid)})`}; ${v?.ok === true ? 'it is ended' : `not proven gone: ${J(v?.why ?? null).slice(0, 300)}`}`);
    }
  } catch (err) {
    (report.ending ??= []).push(`the scratch servers left could not be ended: ${String(err?.message ?? err)}`);
  }
  // SEC, the files, the logs and the manifests, a planted control first.
  if (on('SEC') && sec.ipc.joiner !== null) {
    const ROOTS = [OWNER.profile, JOINER.profile, OWNER.home, JOINER.home];
    for (const root of ROOTS) safely(`the search control under ${root.slice(RUN.length)}`, () => writeFileSync(join(root, CONTROL_FILE), `control ${FILE_CONTROL.text[0]}\n`));
    const planted = new Set(DOTFILES.map((f) => join(OWNER.home, f)));
    const hits = [];
    let files = 0;
    let skipped = 0;
    const controlIn = new Set();
    const walk = (root, dir) => {
      let names = [];
      try {
        names = readdirSync(dir);
      } catch {
        skipped += 1;
        return;
      }
      for (const n of names) {
        const p = join(dir, n);
        let st;
        try {
          st = lstatSync(p);
        } catch {
          skipped += 1;
          continue;
        }
        if (st.isDirectory()) walk(root, p);
        else if (st.isFile()) {
          if (st.size > 256 * 1024 * 1024) {
            skipped += 1;
            continue;
          }
          let b;
          try {
            b = readFileSync(p);
          } catch {
            skipped += 1;
            continue;
          }
          files += 1;
          if (n === CONTROL_FILE && holdsSecret(b, [FILE_CONTROL])) controlIn.add(root);
          if (!planted.has(p) && holdsSecret(b, CANARIES)) hits.push(p.slice(RUN.length));
        }
      }
    };
    for (const root of ROOTS) walk(root, root);
    // THE PROBE REVIEW: each named file counts as searched only when it was READ and held bytes; a log or a
    // manifest that is not where this file looks would otherwise read as one with no canary in it.
    const scan = (paths) => {
      let read = 0;
      let found = 0;
      for (const p of paths) {
        const b = readOr(p);
        if (b === null) continue;
        if (b.length > 0) read += 1;
        if (holdsSecret(b, CANARIES)) found += 1;
      }
      return { read, hits: found };
    };
    const logs = [join(OWNER.profile, 'logs', 'app.log'), join(JOINER.profile, 'logs', 'app.log')];
    const manifestFiles = [OWNER, JOINER].map((c) => join(c.profile, 'gmux', 'manifest.db'));
    const sidecars = [OWNER, JOINER].flatMap((c) => ['-wal', '-shm'].map((s) => join(c.profile, 'gmux', `manifest.db${s}`)));
    const manifestScan = scan(manifestFiles);
    const sidecarScan = scan(sidecars);
    arm('SEC', {
      canaries: CANARIES.length,
      files: { searched: files, hits, roots: ROOTS.length, controls: controlIn.size, skipped, excluded: planted.size },
      logs: scan(logs),
      manifests: { read: manifestScan.read, sidecars: sidecarScan.read, hits: manifestScan.hits + sidecarScan.hits },
      ps: sec.ps ?? { commandHits: null },
      ipc: { owner: { whole: sec.ipc.owner?.whole === true, answers: sec.ipc.owner?.answers ?? 0, hits: sec.ipc.owner?.hits ?? null }, joiner: { whole: sec.ipc.joiner?.whole === true, answers: sec.ipc.joiner?.answers ?? 0, hits: sec.ipc.joiner?.hits ?? null } },
      tmux: sec.tmux ?? { read: false },
      dump: sec.dump ?? { read: false },
      sealed: { owner: sec.sealed.owner ?? { opened: false }, joiner: sec.sealed.joiner ?? { opened: false } }
    });
  }
  if (on('PH')) arm('PH', { h0: h0Reads, points });
  const m = manifestSessions(join(OWNER.profile, 'gmux', 'manifest.db'));
  const mj = manifestSessions(join(JOINER.profile, 'gmux', 'manifest.db'));
  // PHASE 379.1: each start copy's own manifest (one never launched has none, and reads nothing); since Phase 379.2
  // each adopt copy's.
  const mStart = [...Object.values(START_COPIES), ...Object.values(ADOPT_COPIES)].map((c) => manifestSessions(join(c.profile, 'gmux', 'manifest.db')));
  const SHELLS = safely('/etc/shells', () => readFileSync('/etc/shells', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/')), ['/bin/zsh', '/bin/bash', '/bin/sh']);
  const outsideOf = (mm) => (mm.read ? mm.rows.filter((row) => !(within(RUN, row.argv0) || row.argv0 === 'claude' || (row.agent === 'shell' && (row.argv0 === null || SHELLS.includes(row.argv0))))).map((row) => ({ id: row.id, agent: row.agent, argv0: row.argv0 })) : []);
  const history = { before: HISTORY_BEFORE, after: historyStat(), quiet: null };
  if (history.after !== history.before) {
    say(`his shell history moved across the run; starting nothing for ${String(HISTORY_QUIET_MS / 1000)} s and reading it again`);
    await sleep(HISTORY_QUIET_MS);
    history.quiet = { again: historyStat(), waitedMs: HISTORY_QUIET_MS };
  }
  const spawnLeaks = spawnLog.filter((l) => /lsregister|^\/usr\/bin\/open\b|^open\b|osascript|tortie:/.test(l)).length;
  arm('RUN', {
    tailscalePreflights,
    dnsPreflights,
    agentsHeld,
    resolved: resolvedOk,
    hiddenUnresolved,
    manifest: { read: m.read, rows: m.rows.length, outside: [...outsideOf(m), ...outsideOf(mj), ...mStart.flatMap(outsideOf)], why: m.why },
    realTailscale: leaked.length,
    forbidden: [OWNER, JOINER].reduce((n, copy) => n + (copy.ts === null ? 0 : copy.ts.forbidden().length), 0),
    standinLeft: standinsEnded.left.length,
    agentsLeft,
    runLeft,
    electronsLeft,
    serversOpen: (joinerRelay.listening ? 1 : 0) + (sessionsRelay.listening ? 1 : 0) + (gitServer !== null && gitServer.listening ? 1 : 0),
    childrenLeft,
    socketsRead,
    socketsGone,
    census: censusRead.length === 0 ? null : censusRead,
    startLaunches,
    adoptLaunches,
    // Since Phase 379.2: the clones planted at ~/p1, the folders beside them and the clone OP (3) took away.
    plants: { made: plantsMade.length, outside: plantsMade.filter((p) => p.inRun !== true).length },
    history,
    // Since Phase 379.1, each start copy's main too, and since Phase 379.2 each adopt copy's, read before it quit:
    // one count per launch that reached the helper.
    protocolRead: Number.isInteger(sec.ipc.owner?.protocol) && Number.isInteger(sec.ipc.joiner?.protocol) && Number.isInteger(sec.ownerFirstProtocol) && sec.ownerFirstProtocol >= 0 && startProtocol.length === startLaunches && startProtocol.every((n) => Number.isInteger(n)) && adoptProtocol.length === adoptLaunches && adoptProtocol.every((n) => Number.isInteger(n)) && rejoinFirstProtocol.every((n) => Number.isInteger(n)) && copyFirstProtocol.every((n) => Number.isInteger(n)),
    // Since Phase 379.6, rejoinparent's first launch too, which names no socket and so is no census; and since Phase
    // 383 copyhead's first launch when CR makes it two.
    protocolCalls: (sec.ipc.owner?.protocol ?? 0) + (sec.ipc.joiner?.protocol ?? 0) + (sec.ownerFirstProtocol ?? 0) + [...startProtocol, ...adoptProtocol, ...rejoinFirstProtocol, ...copyFirstProtocol].reduce((n, x) => n + (Number.isInteger(x) ? x : 0), 0),
    // Since Phase 383: each copy copy launch's recorders at its end (no native menu opened, no real folder panel).
    ...(copyHookEnds.length > 0 ? { copyHooks: copyHookEnds } : {}),
    spawnLeaks
  });
  for (const id of ['PA', 'H0', ...[...ARMS].filter((x) => GRADERS[x] !== undefined), 'RUN']) {
    if (report.arms.some((a) => a.id === id)) continue;
    if (report.error === undefined) cannotRead(id, 'the run never read it');
    else report.arms.push({ id, ok: null, said: 'not read: the run stopped before it' });
  }
  report.load.end = load();
  report.ms = Date.now() - t0;
  safely('the report', () => {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, 'probe-p379.json'), `${JSON.stringify(report, (_k, v) => (typeof v === 'bigint' ? String(v) : v), 2)}\n`, { mode: 0o600 });
  });
  for (const copy of ALL_COPIES) safely(`the ${copy.name}'s TMPDIR`, () => rmSync(copy.short, { recursive: true, force: true }));
  if (!KEEP) safely('the scratch world', () => rmSync(RUN, { recursive: true, force: true }));
  else say(`kept ${RUN} (P379_KEEP=1): the stand-ins' logs under ${STANDIN_DIR}; the report in ${OUT}`);
}

/** Crashpad's dumps under a profile, as paths. */
function dumpsIn(profile) {
  const out = [];
  for (const sub of ['pending', 'completed', 'new']) {
    try {
      for (const n of readdirSync(join(profile, 'Crashpad', sub))) if (n.endsWith('.dmp')) out.push(join(profile, 'Crashpad', sub, n));
    } catch {
      /* no such folder */
    }
  }
  return out;
}

say(`${String(report.arms.filter((a) => a.ok === true).length)} arm(s) passed, ${String(failures)} failed, ${String(unreadable)} could not be read; ${String(Math.round((Date.now() - t0) / 1000))} s, load ${load()}`);
if (agentsRefused) say('a launch was refused because an agent other than the stand-ins could have run: no run, exit 2');
process.exit(agentsRefused ? 2 : failures > 0 ? 1 : unreadable > 0 ? 2 : 0);
