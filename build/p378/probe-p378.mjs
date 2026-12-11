#!/usr/bin/env node
/**
 * probe:p378 — THE PHASE 378 APP RUN (build/p378/SPEC.md §10): a project
 * shared by a link from one scratch Tortie to a second one, the link arriving
 * by `open-url`, the second Mac joining, reading and (once he raises it)
 * writing his Claude Code sessions, measured through the REAL door beside the
 * parent, and the phone answered as the parent answers it throughout.
 *
 * TWO SCRATCH TORTIES AT ONCE (research 148 §7), each through
 * build/electron-run.mjs's `withElectron`, each with its own profile, HOME
 * (ZDOTDIR the same, HISTFILE=/dev/null, SHELL=/bin/sh, no TERM_SESSION_ID or
 * TERM_PROGRAM), TMPDIR, TMUX_TMPDIR and tmux socket:
 *
 *   OWNER   `<run>/owner-profile`, socket `gmux-p378o…`, its door published
 *           through the Tailscale STAND-IN on public 10000 (the stand-in says
 *           8443 is held, as his own door holds it on his Mac);
 *   JOINER  `<run>/joiner-profile`, socket `gmux-p378j…`, its door never on.
 *
 * Neither profile path is a prefix of the other, because the helper's teardown
 * ends every process whose command line holds the launch's profile path (the
 * slip research 148 §7 measured). The sockets are composed from the one
 * build/harness-socket.mjs hands this file (`gmux-p378-…` becomes
 * `gmux-p378o-…` and `gmux-p378j-…`), and each copy's TMUX_TMPDIR and TMPDIR
 * are short folders of this run's own under /private/var/tmp, so no socket of
 * either is on his server and no ssh ControlMaster path is his.
 *
 * THE LAUNCHES, the parent first, never two of one copy at once:
 *
 *   1. OWNER at the PARENT (`P378_PARENT_CHECKOUT`, a BUILT aef94984, required:
 *      exit 2 without it): the door on and confirmed, the phone paired, the
 *      world made, the phone's answers recorded (PA);
 *   2. OWNER at HEAD on the same profile, with no press (H0), Share (SH), and,
 *      while it runs, the JOINER at HEAD (LK to RM), so the two run at once.
 *
 * Only each copy's LAST launch names its socket, so the sessions PA made live
 * through every arm and the helper's census reads his session names, read
 * only, around both of those launches; its teardown ends each scratch server.
 *
 * WHAT IS REAL. The owner's door, published through the STAND-IN Tailscale
 * (build/p330/tailscale-standin.mjs behind GMUX_TAILSCALE_BIN, preflighted by
 * sha256 before every launch, the process table sampled every second: a real
 * Tailscale FAILS the run); each copy's name check asks its OWN
 * build/p332/dns-standin.mjs IN THIS PROCESS on 127.0.0.1, so a question the
 * joiner asks is counted apart from the owner's; the phone is
 * build/p316/node-phone.mjs, paired through the stand-in's forwarder with
 * mutual TLS. The joiner dials the owner's door through GMUX_HARNESS_SHARE_DIAL
 * (D33) on a relay of THIS file's own on 127.0.0.1, which writes the PROXY v2
 * header Funnel's ingress writes, from a source of its own (198.51.100.20):
 * through the stand-in's one forwarder the phone and the joiner would share
 * one source and so one `PER_SOURCE_MAX` of 4 lines, which two Macs on two
 * networks never do. (Since the fix round the joiner holds at most three of
 * them, two held polls and one line, so a phone behind its address keeps one;
 * this file still gives it a source of its own.) The relay counts every
 * connection and its bytes, which is
 * LK's "0 connections before Join". The second joiner of J2 is this file's own
 * node client, through a second relay from a third source.
 *
 * THE LINK NEVER REACHES LAUNCHSERVICES. No `open`, no `lsregister`, no Apple
 * Event, no `osascript`, no `setAsDefaultProtocolClient`: the link reaches the
 * joiner's main as an `open-url` EVENT, emitted in main. COLD: a preload this
 * file writes at run time (NODE_OPTIONS `--require`, the joiner's main only,
 * guarded on `process.type === 'browser'`) reads the link from a file this
 * run made OUTSIDE both profiles and HOMEs, deletes it, and emits the event on
 * the tick after `will-finish-launching`'s listeners ran, before `ready`.
 * WARM: through the joiner's main inspector with the window up. The same
 * preload records, from the first moment, every `app.focus` call and whether
 * it steals, every DNS lookup, every outgoing socket and HTTP request, every
 * invoke answer, and it REPLACES `setAsDefaultProtocolClient`,
 * `removeAsDefaultProtocolClient` and `isDefaultProtocolClient` with recorders
 * that never call the real ones, and Electron's clipboard with recorders, so
 * nothing this run does reads or writes his pasteboard. The owner gets the
 * same recorders through its inspector once it is up. A paste is a synthetic
 * DOM `paste` event carrying this run's own text, and ⌘V is a synthetic
 * keydown: a real ⌘V runs the Edit menu's paste, which reads his pasteboard.
 *
 * THE AGENTS ARE STAND-INS. `claude` and `codex` resolve, in each copy's
 * scratch login shell, to build/p318/stand-in.mjs's wrappers; this file's
 * `claude` wrapper is p318's with two changes: it hands the stand-in a LINK to
 * the `--settings` file Tortie writes under the profile (so a session outlives
 * the launch that made it, as probe:p377 found), and a session started in
 * `<p1>/p378-rec` is build/p337/key-recorder.mjs instead (in bracketed-paste
 * mode, its log the bytes it read), after the wrapper printed this run's
 * preface of numbered lines holding wide characters, combining marks, box
 * drawing and colours, so that pane has a history to scroll. Since Phase 380
 * every other launchable row is a stand-in too, under a name of the run's own
 * (see PHASE 380 below), so no row is hidden; build/hidden-agents.mjs's
 * precheck is still asked, which holds the registry's probed rows to its own
 * table, and each copy's own `agents:list` is read back: exit 2 unless only the
 * stand-ins resolved, each under the run. NO VENDOR PROCESS RUNS AND NO MODEL
 * TURN IS SPENT.
 *
 * THE WORLD. Folder P1 (`<run>/p1`): a Claude Code stand-in (`p378-std`), the
 * key recorder as Claude Code (`p378-rec`) and a shell (`p378-shell`); folder
 * P2 (`<run>/p2`): a Claude Code stand-in (`p378-two`).
 *
 * THE ARMS (SPEC §10), each graded on the stand-ins' own logs, this file's own
 * `capture-pane`, the owner's request counters and the bytes and words the
 * apps drew, never on a verb's report:
 *   PA   the parent: the door on, the phone paired, its reads, the shell's screen
 *        against `capture-pane -p`, one keys write, an id nobody has
 *   H0   HEAD on the same profile: confirmed and listening with NO press; the
 *        phone's answers the parent's but the named clock fields, an id nobody
 *        has byte for byte, no `level` on a phone's answer
 *   SH   File > Share Project… on P1, clicked in main: the sheet's words, Return
 *        makes no link, Make link, the link read from its field (D18), the door
 *        still confirmed with its hash moved, one invite ending 24 h on
 *   LK   the link at the joiner, COLD and WARM: the join sheet's fields; before
 *        Join no connection, no DNS question, no request, no project, no
 *        session, nothing written but the log and the log naming no part of
 *        the link; no `app.focus({steal:true})`; Return presses nothing
 *   JN   Join: one `/pair`, answered `allowed`; the joiner's tab lists exactly
 *        P1's two Claude Code sessions with the badge; the owner's notice with
 *        Remove; the owner's store moved only by D9's shape
 *   RD   five screens, every row of the joiner's terminal equal to the owner's
 *        own `capture-pane -p`: the recorder's coloured wide preface, a page of
 *        its history scrolled back, the stand-in's prompt, its question, and
 *        the stand-in on the alternate screen
 *   R0   at Read: 100 keys, a ⌘V and a digit reach no write route at the owner,
 *        no write channel at the joiner and no byte at the recorder; the strip
 *   LV   his raise; keys and a bracketed paste in the recorder's log, `say` once
 *        at the stand-in's empty prompt, `choose` once on its question; his
 *        header names the Mac and the minute; outside the scope each write is
 *        answered as an id nobody has, with nothing read
 *   LW   lowered while the joiner types: the next write refused, nothing typed
 *        after it, the strip Read only
 *   J2   this file's own node client: a control join of a fresh link of its own
 *        (removed), then the used link refused as a forged one is, nothing moved
 *   CX   a second Share cancelled, a third expired by moving the owner's clock
 *        24 h through its inspector: each link refused at the door, the record
 *        file byte for byte the one before that Share
 *   RM   Remove from the notice: the joiner's held reads cut, its strip says the
 *        Mac is not answering; the owner's door still confirmed
 *   PH   the phone throughout: at each point its answers H0's but the clock
 *   SEC  every secret this run minted, searched for as bytes, base64url, base64
 *        and hex in every file under both profiles and HOMEs, in `ps -E` of
 *        every process of the run and in every invoke answer both mains gave:
 *        only each Share's own `confirmShare` answer carries its link, and the
 *        owner's sealed store held the first until the join and not after
 *   RUN  hygiene: the preflights, the agents held, every manifest program the
 *        run's, nothing left running, both scratch sockets gone, his census
 *        unchanged, his histories unmoved, no `tortie:` registration
 *
 * PHASE 380 (build/p380/SPEC.md §10): A SESSIONS SHARE REACHES EVERY AGENT.
 * The run gains a SECOND parent, `P380_PARENT_CHECKOUT` (a BUILT 0f6df6bc,
 * 0.121.0; exit 2 without it when E0, E1 or DG is asked), a THIRD copy, and a
 * world of every launchable registry row:
 *
 *   JOINER0 `<run>/joiner0-profile`, socket `gmux-p378k…`, a Mac that joins
 *           at 0.121.0 through a relay of its own (198.51.100.40).
 *
 *   THE WORLD, made at PA: in P1, beside the four above, ONE session of every
 *   row of the checkout's own `LAUNCHABLE_AGENT_IDS` (read through the pinned
 *   tsx, never listed by hand): Claude Code is `p378-std` and `p378-rec`,
 *   Codex `p380-codex` (build/p318/stand-in.mjs, so its offer is the reader's
 *   own), and each of the other eleven `p380-<id>`, build/p337/key-recorder.mjs
 *   behind a wrapper that prints one line naming its agent; in P2 a Codex
 *   (`p380-codex-two`) and a Gemini (`p380-gemini-two`), outside the scope.
 *   THE ELEVEN ARE RENAMED, NEVER THEIR REAL NAMES: the profile's agents.json
 *   gives each of those rows the binary `p380-<id>` (Phase 331's overlay shape)
 *   and PA confirms each row through `config:confirm` in the scratch profile,
 *   so the app's scan and every create reach this run's wrapper and nothing
 *   else. A real copy of a row's own name in one of Tortie's install folders
 *   (`/opt/homebrew/bin`, `/usr/local/bin`) is never asked its version, which
 *   a stand-in under the real name would have done, because the scan probes
 *   every shadowed copy. THE INSTALLS FENCE (probe:p346's, copied here, since
 *   importing that probe runs it) reads every candidate name of every
 *   launchable row along the walk each checkout's create makes, with this
 *   overlay merged by that checkout's own parser: any copy outside the run
 *   refuses the run, exit 2, before anything starts.
 *
 *   THE LAUNCHES now: PA (the 378 parent), then E0 (the OWNER at 0.121.0 with
 *   JOINER0 inside it), then HEAD's owner with H0, E1 (JOINER0 again, at
 *   0.121.0), the HEAD joiner (SH to RM) and DG's setup, then DG (the OWNER at
 *   0.121.0 with JOINER0 a last time). Each copy's LAST launch names its
 *   socket.
 *
 *   E0   0.121.0 shares P1 (a Claude Code link, its line saying so) and the
 *        0.121.0 joiner lists exactly P1's two Claude Code sessions
 *   E1   HEAD opens that store with no press, its hash and lines 0.121.0's
 *        last; the 0.121.0 Mac still lists Claude Code's alone, the door
 *        telling it `agent: 'claude'` on every row (read by the joiner's own
 *        preload from the answer's bytes); Settings draws its row with Claude
 *        Code's mark and no line at the top of the page
 *   SH, LK, JN, RD, LV (moved): the HEAD Share is an every-agent link: its line
 *        says agent sessions with no mark, the join sheet draws no glyph line
 *        and 17 words at most, the joiner lists P1's fourteen agent sessions
 *        (every launchable row, Claude Code twice) each as its own agent (its
 *        row's agent, the mark the owner draws for the same session, and the
 *        agent the door sent), no shell and nothing of P2, opens each and
 *        matches the owner's `capture-pane -p` row for row, and after his raise
 *        types one key and one paste into each of the thirteen agents, every
 *        byte in that agent's own log and in no other; Codex is offered a
 *        message, Gemini nothing (no line drawn, a digit a key and never
 *        choose); P2's Codex and Gemini and the P1 shell answer as an id
 *        nobody has with nothing in any log
 *   DG   HEAD's last act joins a fresh every-agent link with this file's own
 *        node client and leaves a second one open; 0.121.0 over that store
 *        reads `changed` and publishes nothing until the Allow this file
 *        presses through main; after it the every-agent Mac is refused, the
 *        parent's own reading holds neither every-agent row nor link, and the
 *        0.121.0 Mac lists Claude Code's two sessions as before: never wider
 *
 * PHASE 380.1 (build/p3801/SPEC.md §10.1): A SESSIONS SHARE MADE NOW REACHES THE
 * FOLDER'S SHELL SESSIONS TOO. A link HEAD makes carries the agent
 * `'*+shell'`; a `'*'` share made at 0.122.0 keeps its meaning (agents, no
 * shell) after the upgrade. The run gains a THIRD parent,
 * `P3801_PARENT_CHECKOUT` (a BUILT 3fed991f, 0.122.0; exit 2 without it when
 * S0, E1 or DS is asked, and refused when it names HEAD or either other
 * parent), a FOURTH copy and a second shell:
 *
 *   JOINER1 `<run>/joiner1-profile`, socket `gmux-p378m…`, a Mac that joins
 *           at 0.122.0 through a relay of its own (198.51.100.50).
 *
 *   THE WORLD gains `p378-shell2`, a shell in P2, made at PA beside P1's
 *   `p378-shell`; both are the run's own login shell (SHELL=/bin/sh, the
 *   scratch HOME and ZDOTDIR, HISTFILE=/dev/null). Nothing typed into a shell
 *   is followed by Enter, nothing pasted into one holds a line break, and every
 *   shell reading is this file's own `capture-pane -p` of that pane. Before RD
 *   reads the P1 shell (the fix round), this file writes SHELL_PRINT to that
 *   pane's own terminal device, as a program's output and never as typing, so
 *   its screen holds coloured rows and wide characters to compare.
 *
 *   THE LAUNCHES now: PA, E0, then S0 (the OWNER at 0.122.0 with JOINER1
 *   inside it), HEAD's owner (H0, E1 with JOINER0 and JOINER1 again, SH to RM,
 *   and DG's setup), then DS (the OWNER at 0.122.0 with JOINER1 and JOINER0),
 *   then DG. Each copy's LAST launch names its socket, so the census reads four.
 *
 *   S0   0.122.0, over the store E0 left, publishes with NO press, shares P1
 *        (an every-agent link, its line saying agent sessions), and the
 *        0.122.0 Mac lists P1's fourteen agent sessions, each as its own
 *        agent, and NO shell, in P1 or in P2
 *   E1   (moved) HEAD over the store holding the 0.121.0 and the 0.122.0 Mac:
 *        no press, its hash and lines 0.122.0's last (S0's); the 0.121.0 Mac
 *        lists Claude Code's alone and the 0.122.0 Mac every agent and still
 *        no shell; Settings draws Claude Code's mark on the first, nothing on
 *        the second, and the shell mark on neither
 *   SH, JN, RD, LV (moved): HEAD's Share is an every-agent-and-shell link: its
 *        line says agent and shell sessions with no mark; the joiner lists
 *        P1's fourteen agent sessions AND `p378-shell` (drawn as a shell,
 *        with the mark the owner draws), never `p378-shell2`; Settings draws
 *        the Mac's row with the shell mark (hover `Shell sessions too`); the
 *        joiner opens the shell and matches the owner's `capture-pane -p`;
 *        after his raise (its line naming agent and shell sessions) one key
 *        and one paste land on the shell's input line and in no agent's log,
 *        no message line or digit is offered for it and no press or message
 *        sent; `p378-shell2` answers as an id nobody has, its pane unmoved
 *   DS   0.122.0 over the store HEAD left (DG's node client joined by an
 *        every-agent-and-shell link, a second such link open, the 0.121.0 and
 *        the 0.122.0 Mac): `changed`, nothing published until the Allow this
 *        file presses through main; after it that client is refused at the
 *        door, 0.122.0's own reading holds neither the new Mac nor the new
 *        link, the 0.122.0 Mac lists P1's agent sessions and no shell, and the
 *        0.121.0 Mac Claude Code's two: never wider. (The `'*+shell'` Mac
 *        here is DG's node client: the HEAD joiner copy was removed at RM, so
 *        there is no strip of its own to read.)
 *   DG   (moved) as before, the every-agent-and-shell client having read the
 *        P1 shell beside every agent at HEAD
 *
 * PHASE 381 (build/p381/SPEC.md §10.1): A PROJECT HIS MAC JOINED, ON THE PHONE
 * PAIRED WITH HIS MAC. The run gains a FOURTH parent, `P381_PARENT_CHECKOUT` (a
 * BUILT ada77a9a, 0.123.0; exit 2 without it when a J arm but J0 is asked, and
 * refused when it names HEAD, another parent, or holds phone-shares.ts), and a
 * FIFTH copy whose OWN door is on:
 *
 *   JOINERP `<run>/joinerphone-profile`, socket `gmux-p378p…`, its door published
 *           through ITS OWN Tailscale stand-in (public 10000 on its own
 *           forwarder, `p381-joinerphone.tail00000.ts.net`), its own DNS
 *           stand-in, and its own relay to his door from 198.51.100.60; a SECOND
 *           build/p316/node-phone.mjs phone (unedited) pairs with it.
 *
 *   THE LAUNCHES: inside HEAD's owner launch, after Phase 378's joiner (which
 *   now runs only when one of its arms is asked) and before DG's setup, his door
 *   makes a fresh every-agent-and-shell link of P1 through his window's bridge;
 *   JOINERP at 0.123.0 joins it, turns its door on (one Allow, pressed through
 *   its window), pairs the phone and makes one shell of its own in `<run>/jp-own`;
 *   then JOINERP at HEAD on the same profile, its LAST launch, naming its socket.
 *
 *   J0   build/p381/joiner-phone-at.mts at HEAD, run by this file's own node
 *        through the pinned tsx (no Electron): its `same` bucket deep-equal to
 *        build/p381/fixtures/parent-joiner-phone.json's, its stderr `same:` line
 *        7f242f3e…6054
 *   JP   0.123.0 as the joining Mac: its phone's every plain read 200 with no
 *        shared row, no `shared` mark and no `with`; `with=shared` 404 on
 *        sessions and the plain list on blocked; a joined id's session and
 *        screen 404 (recorded for J13 and JL)
 *   J13  HEAD over that profile: confirmed and listening with no press, every
 *        plain read the parent's but the named clock fields
 *   JL   the word: P1's fourteen agent sessions and its shell, each once, every
 *        row and its group `shared: read` as the last key, the group `p1` under
 *        the owner's From, no End or Rename, `asked.with` last; the joining
 *        Mac's own rows and groups JP's; blocked with the word holds them all
 *   JR   each joined row's Terminal: every drawn row the owner's own
 *        `capture-pane -p`, nothing typable, pasteable or pageable at Read; 20
 *        keys answered `stopped` with the client's own sentence, 0 write routes
 *        at his door (his request counter) and 0 bytes at the key recorder
 *   JNW  (the spec's JN, which is Join here) the joining Mac's window shows two
 *        joined sessions one after the other while the phone reads the P1
 *        shell's Terminal through the relay without a stop: each of 2 x 10 lines
 *        written into the owner's pane (as output, never typing) reaches the
 *        window within the PARENT's slowest plus 250 ms, the parent's window
 *        timed the same way in JP
 *   JE   End, Remove and Rename on a joined row: the bytes an id nobody has
 *        answers, nothing in any stand-in's log, no write route at his door, his
 *        sessions as they were
 *   JW   his raise (`proposeRaise`, `confirmRaise`); the phone's keys and a
 *        bracketed paste once in one renamed agent's own log and no other, say
 *        once at Claude Code's and Codex's stand-ins, choose once on Claude
 *        Code's question, the shell a key and a paste on its input line and no
 *        reply offered; lowered to Read again after
 *   JX   his door off (rows still listed, the Terminal answered under 15 s and
 *        never 404, a write answered with the client's own sentence), on again;
 *        the joining Mac's tab closed, then Leave: no joined row, a Terminal 404,
 *        a write the unknown id's bytes
 *   JO   NOT DRIVEN, said so in the report and never a pass: an Orchestrator
 *        share needs a hub served over git, which probe:p379 sets up and this
 *        file does not; the vitest row J15 holds it
 *
 * PHASE 382 (build/p382/SPEC.md §10.1): A SESSIONS SHARE CAN SHOW THE
 * PROJECT'S FILES AND GIT HISTORY, READ ONLY, ON THE JOINING MAC. P1 is made the
 * run's own scratch git repository before PA (build/p378/p382-files.mjs's
 * `makeFilesWorld`: HOME in scratch, neither of his git config files read; a
 * secret committed, renamed and then ignored, a changed tracked file, an
 * untracked file, `.env`, `build/out.txt`, `key.secret` and `sub/x.log`
 * ignored, a 90,001-byte and a 50 MB file, a binary file, a FIFO, a link out of
 * the project and a link to a folder outside, a nested repository, twenty
 * folders, a name holding a bidi mark, and 57 empty commits after the three so
 * History loads more). Every truth is this file's own `git` and bytes in that
 * repository, never the app's. The run gains a FIFTH parent,
 * `P382_PARENT_CHECKOUT` (a BUILT feec9c0e, this phase's parent; exit 2 without
 * it when FP, FO, FN or FK is asked, and refused when it names HEAD or another
 * parent), and a SIXTH copy:
 *
 *   JOINERF `<run>/joinerfiles-profile`, socket `gmux-p378g…`, a relay of its
 *           own from 198.51.100.70 (the spec named 198.51.100.60, which
 *           Phase 381's JOINERP relay already writes).
 *
 * The joining Macs' preload also records every files door answer's path,
 * status and byte count off the wire (never its bytes). The HEAD Share (SH) is
 * made with the box as the sheet draws it, ticked, so SH moves on purpose
 * (MOVED_BY_P382): its line names files and history and the sheet holds six
 * words more. THE LAUNCHES: unchanged up to DG, which no longer names the
 * owner's socket when the tail runs; then FP (the OWNER at the parent with
 * JOINERF at the parent inside it) and the tail's HEAD owner (FO and FN, with
 * JOINERF at HEAD inside it), each copy's last launch naming its socket.
 *
 *   F0   build/p382/files-at.mts at HEAD by this file's own node through the
 *        pinned tsx (no Electron): its same bucket deep-equal to
 *        build/p382/fixtures/parent-files.json's, stderr `same:` e16a7d09…f3fd
 *   FS   (at SH) the box drawn ticked, main's line naming files and history,
 *        the stored link 11 routes holding the five, Settings' mark on its row
 *   FT   the HEAD joiner's Explorer: the root, src/, deep/ and build/ opened,
 *        every row git shows and nothing else (no ignored name, no .git, the
 *        nested repository an empty folder, each link out a leaf), and the
 *        window's own listTree to a depth of three the same
 *   FF   README.md, an untracked file and src/a.txt open holding the owner's
 *        bytes, the 90,001-byte file never past 90,000, the binary none; the
 *        band `Read only. These files are on <From>.` on each. Since Phase
 *        382.2 (build/p3822/SPEC.md §8.1) every file is first read where it
 *        LANDED with no press (the tab's own mode when it appeared, then what
 *        the editor drew): src/a.txt and the untracked notes.txt in File
 *        drawing the owner's bytes, the clean guide.md (added to the world)
 *        in Preview drawing its heading and never "This file is empty" while
 *        it is read, pic.svg in Preview drawing the picture, README.md (its
 *        Explorer change mark read first, else UNREADABLE) in Diff drawing a
 *        diff, img.bin the binary sentence, none "No changes", big.txt in
 *        File with its band and size sentence; then Diff pressed on src/a.txt
 *        draws "No changes" and File is pressed back
 *   FW   Changes equal to git status's shown paths; a change's two sides
 *   FH   History equal to git log HEAD, Load more, the renamed secret's commit
 *        listing neither side, a file of it read as cat-file's two sides
 *   FL   this file writes the owner's disk and commits: the open tab, Changes
 *        and History show it within FL_DEADLINE_MS with no press (the joining
 *        Mac's window answered focused through its inspector, D24)
 *   FR   the joining Mac's own bridge asked for every hostile path: nothing
 *        carried, no canary in an answer, its window or the owner's log
 *   FX   every write channel refused with his folder as it was and no write at
 *        his door; the row menus (recorded, never opened) read items alone; ⌘S
 *   FM   the README rendered: no image loads (the window's own Network events),
 *        the link out does nothing (Electron's shell recorded), the link in opens
 *   FK   twenty keys with ONE pane open while twenty folders are browsed, every
 *        folder answered; then twenty keys with TWO panes open while twenty more
 *        are asked, and (since the third round, his ruling of 2026-12-08,
 *        "Redesign: own line") those reads reach his door on the joining Mac's
 *        own files line and all twenty answer; each key within the parent's
 *        time (FP, no files) plus 250 ms; and the joining Mac never held more
 *        connections to his door (read off its relay) than the parent's three
 *        and the one files line
 *   FQ   (the third round) a SLOW OWNER: the relay holds every answer on the
 *        files line 400 ms, then 2 s (it knows the line by the ALPN protocol its
 *        ClientHello names in the clear); ten times, a files read out FIRST, then
 *        a session switch (a second pane's held poll), then a key; each key
 *        within the parent's slowest (FP) plus 250 ms
 *   FD   after the HEAD joiner quits: no canary, file name or commit subject in
 *        any file of its profile or HOME, read as UTF-8 and UTF-16, beside a
 *        control the search must find
 *   FV   (Phase 382.2) after FD, the SAME joining profile, HOME and socket
 *        launched at `P3822_PARENT_CHECKOUT` (a BUILT 278bbaec; refused, exit
 *        2, when it names HEAD or another parent, its out/ is missing or older
 *        than its sources, it holds this phase's open-request.ts, or RM is
 *        asked, because RM removes the very Mac FV reopens) while the owner
 *        stays up: FF's six files opened from the share's Explorer with no
 *        press. Its NEED is his report (every one in Diff, src/a.txt, guide.md
 *        and pic.svg "No changes", img.bin its binary sentence), and a parent
 *        that does not show it is UNREADABLE; it grades img.bin's sentence
 *        byte for byte beside HEAD's and every row of the joining Mac's
 *        manifest, read from a copy before and after. It prints its reading
 *        beside FF's. That launch is the joining copy's last and names its
 *        socket, so the HEAD joiner's then does not. Without the variable FV
 *        is said not driven, never a pass
 *   FP   the parent as owner and joiner: a tab of sessions alone, listTree empty
 *   FO   HEAD over FP's store: confirmed, the hash unchanged, no press; the
 *        parent's join draws sessions alone, and (since the third round) its
 *        files line is refused at the door before HTTP: no files read answered
 *   FN   a link made at HEAD with the box UNticked through the sheet, joined by
 *        JOINERF after it leaves FP's join: no files route stored, sessions
 *        alone, and (since the third round) its files line refused at the door
 *        before HTTP: no files read answered
 *
 * WHAT IT NEVER PRINTS. The link, its secret, its keys, and the joining Mac's
 * label (which the joining copy chooses, and may be a computer's name): every
 * reading carries a sha256 or a boolean in their place.
 *
 * WHAT IT REFUSES TO DO. It never names the person's tmux server (it refuses a
 * socket that is not a `gmux-p378` harness socket); his session names are read
 * only by the helper's own census around the two launches that name a socket.
 * It binds no real interface and dials nothing but 127.0.0.1, never runs a real
 * `tailscale`, never asks real DNS, reads no keychain and no credential (every
 * Electron runs `--use-mock-keychain`), opens no store but this run's scratch
 * profiles', reads `ps -E` only for processes of this run, and signals only the
 * pids the stand-ins wrote in their hellos or whose command line names this
 * run's folder, each read again by `ps` first, never by pattern. No screenshot.
 * It reads his shell history's size and modified time, under the ACCOUNT's
 * home, and nothing else of it.
 *
 * HOW LONG. 135 to 404 s before Phase 380 (the 378 integrator's runs). Phase
 * 380's arms add four launches and fifteen sessions; 203 to 236 s measured with
 * them. Phase 380.1 adds five launches and a session; the spec budgets 6 to 10
 * minutes; not yet measured with them. Phase 381 adds two launches of JOINERP
 * and J0's recorder (under a second at a load of 5); the spec budgets about 10
 * minutes more; not yet measured. Phase 382 adds four launches (the owner at
 * its parent and at HEAD, JOINERF at each), the repository's making (about 2 s)
 * and F0's recorder (about 1.3 s); the spec budgets about 8 minutes more; not
 * yet measured. Phase 382.2 adds one launch (FV, the joining copy at 278bbaec)
 * and FF's landings; not yet measured.
 *
 * VERIFIERS ONLY: it starts Electrons. Take the orchestrator's lock.
 *
 *   npm run build && P378_PARENT_CHECKOUT=<a BUILT aef94984> P380_PARENT_CHECKOUT=<a BUILT 0f6df6bc> \
 *     P3801_PARENT_CHECKOUT=<a BUILT 3fed991f> P381_PARENT_CHECKOUT=<a BUILT ada77a9a> \
 *     P382_PARENT_CHECKOUT=<a BUILT feec9c0e> P3822_PARENT_CHECKOUT=<a BUILT 278bbaec> npm run -s probe:p378
 *   Phase 382.2's own run, with its three parents alone (the later ones not built), leaves RM out:
 *     P378_ARMS=SH,JN,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FV,FP,FO,FN with P378_, P382_ and P3822_PARENT_CHECKOUT
 *   P378_ARMS=SH,LK,…   the arms to run (default all; PA, H0 and RUN are always read; E0 is run when S0, E1 or DG
 *                       is, S0 when E1 or DS is, JP when any J arm but J0 is; Phase 378's joiner only when one of
 *                       SH, LK, JN, RD, R0, LV, LW, J2, CX, RM, PH or SEC is, or one of Phase 382's FT, FF,
 *                       FW, FH, FL, FR, FX, FM, FK or FD, which ask SH and JN too; FP when FO, FN or FK is;
 *                       FS rides SH and is read when SH is; FF when FV is)
 *   P378_KEEP=1         keep the scratch world for a re-derivation
 *   P380_PARENTS_ONLY=1 development only: PA, E0 and (with P3801_PARENT_CHECKOUT) S0 at the parents, no HEAD
 *                       launch and no HEAD build asked
 *                       for; every later arm reads UNREADABLE and the run exits 2, never a pass
 *   P378_OUT_DIR=<dir>  where the report goes (default out/p378)
 *   node build/p378/probe-p378.mjs --grader-self-test   every grader on build/p378/fixtures/graders.json (made-up readings)
 *                                                      and build/p378/fixtures/review.json (the fourth app run's
 *                                                      own readings, with the probe review's cases), and Phase 381's
 *                                                      build/p378/fixtures/graders-p381.json (made-up readings of the
 *                                                      J arms) and build/p381/fixtures/parent-joiner-phone.json's
 *                                                      sha256, and Phase 382's build/p378/fixtures/graders-p382.json
 *                                                      (made-up readings of the F arms, and the SH reading Phase 382
 *                                                      moved) and build/p382/fixtures/parent-files.json's sha256,
 *                                                      and Phase 382.2's build/p378/fixtures/graders-p3822.json
 *                                                      (FV's readings, FF's landing clauses broken, and FF as the
 *                                                      parent reads it, which must no longer pass); starts nothing
 *   node build/p378/probe-p378.mjs --list-graders       every arm and its clauses, and JO's reason; starts nothing
 *   node build/p378/probe-p378.mjs --preflight          the parents, out/, the stand-ins and the anchors; starts nothing
 *
 * Exit 0 when every arm passed, 1 when one failed, 2 when it could not run or
 * an arm could not be READ. A launch refused because an agent other than the
 * stand-ins could run is no run, exit 2. A missing reading is UNREADABLE, never
 * a pass and never the app's failure.
 */

import { spawnSync } from 'node:child_process';
import {
  createCipheriv,
  createHash,
  createPublicKey,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as signWith
} from 'node:crypto';
import {
  chmodSync,
  closeSync,
  constants as fsConstants,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  openSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
  writeSync
} from 'node:fs';
import { createServer as netServer, connect as netConnect } from 'node:net';
import { loadavg, userInfo } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// A STATIC import, as every probe's: gate:electron counts the scripts that reach the helper by this line
// (its usesHelper), and a dynamic import read as not reaching it. Importing the helper starts nothing.
import { withElectron, withoutDevRenderer } from '../electron-run.mjs';
// PHASE 382: the F arms' graders, truths, kits and scratch repository maker. Importing it starts nothing.
import {
  ARMS_OF_P382,
  CHANGES_TOLERATED,
  F0_FIXTURE_SHA,
  F0_SAME_COUNT,
  F0_SAME_SHA,
  FILE_CAP,
  FILES_BOX_LABEL,
  FILES_TAP,
  FILES_WORDS,
  FK_KEYS,
  FK_PANE_GAP_MS,
  FILES_ALPN,
  FQ_HOLDS,
  FQ_KEYS,
  twoPaneWindow,
  FOLDERS,
  FORBIDDEN_ROWS,
  GRADERS_P382,
  HISTORY_PAGE,
  HOSTILE_NAME,
  JOINER_ARMS_P382,
  JOINERF_NAME,
  JOINERF_SOURCE,
  MAIN_KIT_382,
  MOVED_BY_P382,
  OPENED_DIRS,
  P382_SNAPSHOT,
  PAGE_KIT_382,
  SHARE_WORDS_WITH_FILES,
  TAIL_ARMS_P382,
  TREE_TOLERATED,
  UNREADABLE_WHEN_P382,
  bandOf,
  blobOf,
  changesTruth,
  commitFilesTruth,
  depthTruth,
  diskNeedlesOf,
  f0ReadingOf,
  folderStampOf,
  gitAt,
  holdsNeedle,
  logTruth,
  makeFilesWorld,
  pct,
  sameRows,
  shownOf,
  treeTruth,
  wireCountsOf,
  // PHASE 382.2's (build/p3822/SPEC.md §8.1).
  ARMS_OF_P3822,
  FV_NOT_DRIVEN,
  GRADERS_P3822,
  GUIDE_HEADING,
  GUIDE_PATH,
  GUIDE_TEXT,
  LANDING_FILES,
  MOVED_BY_P3822,
  P3822_SNAPSHOT,
  UNREADABLE_WHEN_P3822,
  binaryNoteOf,
  drawsLines,
  EMPTY_TITLE,
  faceSettled,
  faceWord,
  landingOf,
  manifestRowsLost,
  manifestTablesOf
} from './p382-files.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const J = JSON.stringify;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (x) => createHash('sha256').update(x).digest('hex');
/** A door's confirm lines as one sha256 each: a line can carry a joining copy's label, which is never printed. */
const linesDigest = (lines) => (Array.isArray(lines) ? lines.map((l) => (typeof l === 'string' ? sha(l) : null)) : null);

// ---------------------------------------------------------------------------
// What the run holds the app against, BY VALUE
// ---------------------------------------------------------------------------

/** The parent this phase is measured against (SPEC: origin/main aef94984, 0.118.0 plus Phase 377). */
export const SNAPSHOT = 'aef94984';
/** The owner's public name, made up; its first label is the join sheet's From (D18). */
export const OWNER_NAME = 'p378-owner.tail00000.ts.net';
export const JOINER_NAME = 'p378-joiner.tail00000.ts.net';
export const FROM = 'p378-owner';
/** The public port: the stand-in says 8443 is held, so the door takes 10000 (research 148 §7). */
export const PUBLIC_PORT = 10000;
/** The PROXY v2 sources the two relays write (TEST-NET-2), apart from the stand-in's 203.0.113.7. */
export const JOINER_SOURCE = '198.51.100.20';
export const SECOND_SOURCE = '198.51.100.30';
/** The project's name as the link carries it and the notice says it: the folder's own name. */
export const PROJECT_NAME = 'p1';
export const NAMES = Object.freeze({ std: 'p378-std', rec: 'p378-rec', shell: 'p378-shell', two: 'p378-two', shell2: 'p378-shell2' });
export const LABEL_PHONE = 'p378 phone';
export const LABEL_CONTROL = 'p378 control';
/** Phase 380's DG: this file's own node client, joined by an every-agent link HEAD made. */
export const LABEL_DG = 'p380 dg';
/** What the phone types into the P1 shell at each build, with no Enter (PA, H0). */
export const KEYS_TEXT = '# p378';
/** What this run pastes: never his pasteboard. */
export const PASTE_TEXT = 'p378 paste';
export const SAY_TEXT = 'p378 say';
/** The fields an answer may carry that a clock moves, each named, and nothing else (as probe:p377's H1). */
export const CLOCK_FIELDS = Object.freeze(['at', 'ageText', 'blockedSince', 'lastMessageText', 'turn', 'revision']);
/** How long a moved history is waited on, starting nothing, before it is read again. */
export const HISTORY_QUIET_MS = 180_000;
/** D13: an invite lasts 24 hours from the minute it ends on; this run moves the owner's clock past it. */
export const DAY_MS = 24 * 60 * 60_000;
export const CLOCK_SHIFT_MS = DAY_MS + 3 * 60_000;
/**
 * The brief's ceilings (SPEC §5, "the brief's word counts are the ceiling"). The join sheet's moved with Phase
 * 380 (build/p380/SPEC.md D18): a Sessions link draws no glyph line, 17 words (21 before). The share sheet's after
 * the press is 37 again since Phase 380.1's fix round (build/p3801/SPEC.md D3, D14): main's hashed Sessions line says
 * `read agent and shell sessions`, one word more than 0.122.0's `read your agent sessions`, within the brief's 37.
 */
export const WORDS = Object.freeze({ shareBefore: 37, shareAfter: 37, join: 17, joining: 28, stripRead: 9, stripRw: 3, stripGone: 9, notice: 6, header: 3 });

// ---------------------------------------------------------------------------
// PHASE 380 (build/p380/SPEC.md §10): the second parent, the third copy, and
// the world of every launchable agent
// ---------------------------------------------------------------------------

/** The second parent (SPEC: origin/main 0f6df6bc, 0.121.0 as released). */
export const P380_SNAPSHOT = '0f6df6bc';
/** The third copy's PROXY v2 source, apart from the other two relays'. */
export const JOINER0_SOURCE = '198.51.100.40';
export const JOINER0_NAME = 'p380-joiner0.tail00000.ts.net';
/**
 * PHASE 380.1 (build/p3801/SPEC.md §10.1): the third parent (SPEC: 3fed991f, 0.122.0 as tagged), the fourth copy's
 * source and name, and the agent a Sessions link HEAD makes carries, spelled here and never imported from the app.
 */
export const P3801_SNAPSHOT = '3fed991f';
export const JOINER1_SOURCE = '198.51.100.50';
export const JOINER1_NAME = 'p3801-joiner1.tail00000.ts.net';
export const EVERY_AND_SHELL = '*+shell';
/** What LV types and pastes into the P1 shell: no Enter, no line break, and no agent is sent either. */
export const SHELL_KEY = 'p3801shk';
export const SHELL_PASTE = 'p3801 shell paste';
/**
 * PHASE 380.1's fix round (the verify's nit: RD compared one row, the prompt): the rows RD prints into the P1 shell
 * before it reads it, written to the pane's terminal device as OUTPUT (nothing typed, nothing run), each a colour or
 * a wide character, and the plain text each row reads as in a capture.
 */
export const SHELL_PRINT = Object.freeze([
  { sgr: '\u001b[31mp3801 shell red row\u001b[0m', text: 'p3801 shell red row' },
  { sgr: 'p3801 shell \u6f22\u5b57 \u304b\u306a wide row', text: 'p3801 shell \u6f22\u5b57 \u304b\u306a wide row' },
  { sgr: '\u001b[1;32mp3801 shell green\u001b[0m and \u001b[44mp3801 blue ground\u001b[0m', text: 'p3801 shell green and p3801 blue ground' }
]);
/** The two agents build/p318/stand-in.mjs stands in for, under their own names; every other row is renamed. */
export const P318_AGENTS = Object.freeze(['claude', 'codex']);
/** The only agents a press or a message reaches (src/main/reply/gate.ts, unmoved by Phase 380, D9). */
export const REPLY_AGENTS = Object.freeze(['claude', 'codex']);
/** The name an overlaid row's binary and launch argv are given: nothing outside this run is called that. */
export const agentBinOf = (id) => `p380-${id}`;
/** The session names Phase 380 adds: one per renamed row and Codex in P1, a Codex and a Gemini in P2. */
export const agentSessionName = (id, folder = 'p1') => (folder === 'p1' ? `p380-${id}` : `p380-${id}-two`);
/** The world's key for an added session. */
export const agentKey = (id, folder = 'p1') => (folder === 'p1' ? `agent:${id}` : `agent:${id}:two`);
/** In each agent's own log: one key and one paste, the key a token no other agent is sent. */
export const matrixKeyOf = (i) => `z${'abcdefghijklmnopqrstuvwxyz'[Math.floor(i / 26) % 26]}${'abcdefghijklmnopqrstuvwxyz'[i % 26]}`;
export const matrixPasteOf = (id) => `p380 paste ${id}`;

// ---------------------------------------------------------------------------
// PHASE 381 (build/p381/SPEC.md §10.1): the joining Mac's own phone. Spelled
// here from the spec, never imported from the app.
// ---------------------------------------------------------------------------

/** The fourth parent (SPEC: ada77a9a, 0.123.0 as tagged): JP and JNW's reference need it. */
export const P381_SNAPSHOT = 'ada77a9a';
/** The fifth copy's PROXY v2 source (its relay to his door), its public name, and the phone's label. */
export const JOINERP_SOURCE = '198.51.100.60';
export const JOINERP_NAME = 'p381-joinerphone.tail00000.ts.net';
export const LABEL_JPHONE = 'p381 phone';
/** D1: the one word a phone asks for the joins with, and its one value. */
export const WITH_WORD = 'with';
export const WITH_SHARED = 'shared';
/** The joiner's own shell, in a folder of its own, so its phone lists one session of this Mac's own. */
export const JP_OWN_NAME = 'p381-own';
/**
 * The reads a build 13 phone makes of the joining Mac (every Show of the default, Group None, an agent filter, the
 * Machine filter on this Mac, blocked), the same at the parent and at HEAD; the word is read apart (JP's `word`,
 * JL's `word`).
 */
export const J_PLAIN_TARGETS = Object.freeze([
  ['blocked', '/v1/blocked'],
  ['sessions', '/v1/sessions'],
  ['sessions active', '/v1/sessions?show=active&group=project&sort=recent'],
  ['sessions ended', '/v1/sessions?show=ended&group=project&sort=recent'],
  ['sessions all', '/v1/sessions?show=all&group=project&sort=recent'],
  ['sessions all none', '/v1/sessions?show=all&group=none&sort=name'],
  ['sessions agent=claude', '/v1/sessions?show=all&group=project&sort=recent&agent=claude'],
  ['sessions machine=local', '/v1/sessions?show=all&group=project&sort=recent&machine=local']
]);
export const J_PLAIN_KEYS = Object.freeze(J_PLAIN_TARGETS.map(([k]) => k));
/** D20: build 14's target is build 13's with `&with=shared` appended after `machine`; D22's blocked target. */
export const J_WORD_TARGETS = Object.freeze([
  ['sessions all', `/v1/sessions?show=all&group=project&sort=recent&${WITH_WORD}=${WITH_SHARED}`],
  ['sessions active', `/v1/sessions?show=active&group=project&sort=recent&${WITH_WORD}=${WITH_SHARED}`],
  ['blocked', `/v1/blocked?${WITH_WORD}=${WITH_SHARED}`]
]);
/** D13: the door's own bound (`ANSWER_TIMEOUT_MS`, src/main/pocket/door/limits.ts), spelled here; a relayed read answers before it. */
export const DOOR_ANSWER_MS = 15_000;
/** JNW: how many changes of each window pane are timed, and the slack over the parent's slowest (§10.1 JN). */
export const WINDOW_CHANGES = 10;
export const WINDOW_SLACK_MS = 250;
/**
 * JNW: D11's hold of the phone's own screen poll (`PHONE_SHARE_HOLD_MS`, src/main/sharing/phone-shares.ts), spelled
 * here. The phone reads a session whose screen does not move, so after its first answer every poll is held this long
 * and answered `unchanged`: the drive sees about one answer per hold, never many. The integrator's first run read 3
 * answers over the drive where the probe builder had asked for 5 or more.
 */
export const PHONE_HOLD_MS = 10_000;
/** J0's record (§2.2): the stable form's `same` bucket sha256 and count, and the fixture's own sha256. */
export const J0_SAME_SHA = '7f242f3e8eab94b0512a1728325a2535effcf606bcbab72be735056c25696054';
export const J0_SAME_COUNT = 230;
export const J0_FIXTURE_SHA = '293601e6fa8486d1a0600154d07764baae496d064445e73d2e8a4448bf3091e3';
/** §5: the Terminal's line at Read, the client's two sentences for a write its owner did not take or answer (D15, D18). */
export const SHARE_WRITE_NOT_TAKEN_TAIL = ' did not take it. Nothing was done.';
export const SHARE_WRITE_NO_ANSWER_TAIL = ' did not answer. It may not have been done.';
/** A row or group the shared mark reads on: the key `shared`, LAST, one of the two words (D8). */
export const SHARED_LEVELS = Object.freeze(['read', 'read-write']);
export const lastKeyIs = (o, key, value) => o !== null && typeof o === 'object' && Object.keys(o).at(-1) === key && o[key] === value;
/** Whether an answer body holds a shared id, or a `shared` mark or a `with` echo at any depth. */
export function holdsShared(body) {
  let o = null;
  try {
    o = JSON.parse(body);
  } catch {
    return null;
  }
  let found = false;
  const walk = (v) => {
    if (found) return;
    if (Array.isArray(v)) v.forEach(walk);
    else if (v !== null && typeof v === 'object') {
      if (Object.prototype.hasOwnProperty.call(v, 'shared') || (typeof v.sessionId === 'string' && v.sessionId.startsWith('share:'))) found = true;
      if (v.asked !== undefined && v.asked !== null && Object.prototype.hasOwnProperty.call(v.asked, WITH_WORD)) found = true;
      Object.values(v).forEach(walk);
    }
  };
  walk(o);
  return found;
}
/**
 * The part of a sessions answer that is this Mac's own (JL): its rows not shared, each naming its group by the group's
 * own id rather than an index (an index moves when a shared group is added before it), in `sessionId` order, and its
 * groups not shared, every clock field gone. Null when the body is no sessions answer.
 */
export function ownPartOf(body) {
  let o = null;
  try {
    o = JSON.parse(body);
  } catch {
    return null;
  }
  if (o === null || !Array.isArray(o.rows) || !Array.isArray(o.groups)) return null;
  const rows = o.rows
    .filter((r) => !(typeof r?.sessionId === 'string' && r.sessionId.startsWith('share:')))
    .map((r) => ({ ...r, group: o.groups[r.group]?.id ?? null }))
    .sort((x, y) => (x.sessionId < y.sessionId ? -1 : x.sessionId > y.sessionId ? 1 : 0));
  const sharedGroups = new Set(o.rows.filter((r) => typeof r?.sessionId === 'string' && r.sessionId.startsWith('share:')).map((r) => r.group));
  const groups = o.groups.filter((_g, i) => !sharedGroups.has(i));
  return J(withoutClock({ rows, groups }));
}
/** A sessions answer's shared rows, each with its group: `[{ row, group }]`, or null. */
export function sharedRowsIn(body) {
  let o = null;
  try {
    o = JSON.parse(body);
  } catch {
    return null;
  }
  if (o === null || !Array.isArray(o.rows) || !Array.isArray(o.groups)) return null;
  return o.rows.filter((r) => typeof r?.sessionId === 'string' && r.sessionId.startsWith('share:')).map((row) => ({ row, group: o.groups[row.group] ?? null }));
}
/** A blocked answer's shared rows, from `rows` and `others`: `[row]`, or null. */
export function sharedBlockedIn(body) {
  let o = null;
  try {
    o = JSON.parse(body);
  } catch {
    return null;
  }
  if (o === null || !Array.isArray(o.rows) || !Array.isArray(o.others)) return null;
  return [...o.rows, ...o.others].filter((r) => typeof r?.sessionId === 'string' && r.sessionId.startsWith('share:'));
}
/** Nearest-rank percentile of a list of numbers. */
export const percentile = (list, p) => {
  const s = [...list].sort((a, b) => a - b);
  return s.length === 0 ? null : s[Math.min(s.length - 1, Math.max(0, Math.ceil((p / 100) * s.length) - 1))];
};

/**
 * Phase 331's overlay shape over the rows this run renames (every launchable row but Claude Code and Codex): each
 * row's binaries and launch argv `p380-<id>`, so the app's scan and every create reach this run's wrapper and no
 * real copy of the row's own name is ever asked its version.
 */
export function agentOverlay(ids) {
  for (const id of ids) if (!/^[a-z][a-z0-9-]*$/.test(String(id))) throw new Error(`probe:p378: ${J(id)} is not a plain registry id`);
  return { schema: 1, agents: ids.map((id) => ({ id, binaries: [agentBinOf(id)], launch: { argv: [agentBinOf(id)] } })) };
}

/**
 * A renamed row's wrapper (bash), written into the run's bin: its version line for the row's own probe (and for
 * any call with no terminal, as probe:p346's stand-ins answer), else one line naming its agent and then
 * build/p337/key-recorder.mjs under the renamed name, its log naming the agent and the folder it was started in.
 */
export function agentWrapperText({ id, probe, node, recorder, standinDir, p1, p2 }) {
  const bin = agentBinOf(id);
  const identity = typeof probe?.identitySubstring === 'string' && probe.identitySubstring !== '' ? probe.identitySubstring : `${bin} `;
  const line = `${identity}0.0.0-p380 (p380 stand-in)`;
  const q = (s) => `'${String(s).replace(/'/g, "'\\''")}'`;
  const asked = [probe?.args, probe?.fallbackArgs].filter((a) => Array.isArray(a) && a.length > 0).map((a) => q(a.join(' ')));
  return [
    '#!/bin/bash',
    `# probe:p378 (Phase 380). Not the ${id} agent: build/p337/key-recorder.mjs under the run's own name ${bin}.`,
    `case "$*" in ${[...asked, '--version', '-v', '-V'].join('|')}) echo ${q(line)}; exit 0 ;; esac`,
    'for a in "$@"; do case "$a" in --help|-h) exit 0 ;; esac; done',
    `[ -t 1 ] || { echo ${q(line)}; exit 0; }`,
    `case "$(/bin/pwd -P)" in ${q(p1)}|${q(p1)}/*) tag=p1 ;; ${q(p2)}|${q(p2)}/*) tag=p2 ;; *) tag=x ;; esac`,
    `printf '%s\\r\\n' ${q(`p380 agent ${id} in `)}"$tag"`,
    `exec -a ${bin} ${q(node)} ${q(recorder)} ${q(standinDir)}/agent-${id}-"$tag"-$$.jsonl paste --label=p380${id.replace(/[^A-Za-z0-9]/g, '')} --life=3600`,
    ''
  ].join('\n');
}

/**
 * THE INSTALLS VERDICT (probe:p346's fence, copied: importing that probe runs it), over one checkout's own merge
 * and resolver with this run's overlay: every compiled launchable row's create picks its stand-in under `bin`
 * (`claude`, `codex`, or `p380-<id>`), and every copy of every candidate name along the walk the create makes is
 * inside the run. A copy outside the run refuses the run. `{ ok, said }`.
 */
export function installsVerdict(out, { run, bin, ids }) {
  if (out === null || typeof out !== 'object' || !Array.isArray(out.rows)) return { ok: false, said: 'the installs read printed nothing readable' };
  const problems = [];
  if (out.parseProblems !== 0 || out.mergeProblems !== 0) problems.push(`the overlay did not load whole (${String(out.parseProblems)} parse, ${String(out.mergeProblems)} merge problem(s))`);
  for (const id of ids) if (!out.rows.some((r) => r.id === id)) problems.push(`${id} is not a compiled launchable row`);
  for (const row of out.rows) {
    const want = join(bin, P318_AGENTS.includes(row.id) ? row.id : agentBinOf(row.id));
    const pick = (row.binaries ?? []).map((b) => (row.copies?.[b] ?? [])[0]).find((x) => typeof x === 'string') ?? null;
    if (pick !== want) problems.push(`${row.id}: the create would run ${J(pick)}, not its stand-in ${want}`);
    for (const name of row.binaries ?? []) for (const at of row.copies?.[name] ?? []) if (!(at === run || String(at).startsWith(`${run}/`))) problems.push(`${row.id}: ${name} resolves to ${at}, outside the run`);
  }
  return problems.length === 0 ? { ok: true, said: `all ${String(out.rows.length)} launchable rows resolve to this run's stand-ins and nothing else` } : { ok: false, said: problems.join('; ') };
}

/**
 * The names of a world's P1 sessions an every-agent scope reaches: P1, and an agent in `launchable` (380 D5); with
 * `shells`, an every-agent-and-shell scope's (380.1 D8): a session whose agent is exactly `'shell'` in P1 too.
 */
export function reachedNamesOf(world, launchable, shells = false) {
  if (world === null || typeof world !== 'object' || !Array.isArray(launchable)) return null;
  return Object.entries(world)
    .filter(([, w]) => w?.folder === 'p1' && (launchable.includes(w.agent) || (shells === true && w.agent === 'shell')))
    .map(([name]) => name)
    .sort();
}
/** A mark's markup, compared as drawn. */
const markOf = (html) => (typeof html === 'string' && html !== '' ? html : null);
/** The id nobody has, and a question id of the right shape. */
export const UNKNOWN = 'no-such-session-0';
export const FIXTURE_W = '0123456789abcdef0123456789abcdef';
export const FIXTURE_Q = '0378037803780378-1';
/** The phone's reads at every point (PA, H0, PH). */
export const READ_KEYS = Object.freeze(['blocked', 'sessions', 'sessions all', 'sessions agent=claude', 'session shell']);
/** The eight writes, and the four a level serves. */
export const WRITE_ROUTES = Object.freeze(['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename']);
export const LEVEL_WRITES = Object.freeze(['choose', 'say', 'keys', 'paste']);
/** The joining Mac's write channels (§6.1). */
export const SHARING_WRITES = Object.freeze(['sharing:keys', 'sharing:paste', 'sharing:say', 'sharing:choose']);
/** The unknown-id entries the phone asks at PA and H0, by key: method, target, body (probe:p377's shapes). */
export const UNKNOWN_ENTRIES = Object.freeze([
  ['GET /v1/session unknown', 'GET', `/v1/session?id=${UNKNOWN}`, null],
  ['GET /v1/screen unknown', 'GET', `/v1/screen?id=${UNKNOWN}`, null],
  ['POST /v1/choose unknown', 'POST', '/v1/choose', { mark: 'abcdefabcdef', marker: '1', question: FIXTURE_Q, session: UNKNOWN, write: FIXTURE_W }],
  ['POST /v1/say unknown', 'POST', '/v1/say', { session: UNKNOWN, text: 'hello', write: FIXTURE_W }],
  ['POST /v1/keys unknown', 'POST', '/v1/keys', { dialog: null, keys: [{ t: 'x' }], session: UNKNOWN, turn: FIXTURE_Q, write: FIXTURE_W }],
  ['POST /v1/paste unknown', 'POST', '/v1/paste', { dialog: null, session: UNKNOWN, text: 'x', turn: FIXTURE_Q, write: FIXTURE_W }]
]);
/** For each of the four level writes, the unknown-id entry whose answer an outside write is held to (LV). */
export const OUTSIDE_BODY_OF = Object.freeze({ choose: 'POST /v1/choose unknown', say: 'POST /v1/say unknown', keys: 'POST /v1/keys unknown', paste: 'POST /v1/paste unknown' });
/** D7: the two HKDF infos an invite's presentation is sealed and challenged under, and the proof's algorithm. */
export const SHARE_PAIR_INFO = 'tortie-share-pair-v1';
export const SHARE_CHALLENGE_INFO = 'tortie-share-challenge-v1';
export const PRESENT_ALGORITHM = 'tortie-pocket-present-v1';

// ---------------------------------------------------------------------------
// THIS FILE'S OWN READINGS (Method 1): transcribed from SPEC §3, §5 and D18,
// never imported from the app, so the app is held to the spec.
// ---------------------------------------------------------------------------

const DAYS = Object.freeze(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
const pad2 = (n) => String(n).padStart(2, '0');
/**
 * D3: the one hashed line the share sheet draws, in local time, 24-hour, with the day from a fixed English table.
 * `every` is Phase 380's every-agent link (build/p380/SPEC.md D3): `agent sessions` where a Claude Code link says
 * `Claude Code sessions`; `'shell'` is Phase 380.1's every-agent-and-shell link (build/p3801/SPEC.md D3): `agent and
 * shell sessions`.
 */
export function shareLineOf(name, folder, end, every = false, files = false) {
  const d = new Date(end);
  // PHASE 382 (build/p382/SPEC.md D4, §5): a link made with the box names its files and history after the sessions.
  return `Lets the first Mac that opens your link before ${DAYS[d.getDay()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())} read ${every === 'shell' ? 'agent and shell' : every ? 'your agent' : 'your Claude Code'} sessions${files ? `, ${FILES_WORDS}` : ''} of ${name} (${folder}).`;
}
/** HH:MM of an epoch, local time, as D40's mark draws it. */
export const clockOf = (at) => {
  const d = new Date(at);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};
/** §5's strips, notice and header, by value. */
export const stripRead = (from) => `Read only. ${from} has not let this Mac write.`;
export const STRIP_RW = 'Read and write.';
export const stripGone = (from) => `${from} is not answering.`;
export const noticeOf = (label, name) => `${label} joined ${name}.`;
/** A surface's words, as a person reads them: runs of non-space. */
export const wordsOf = (text) => String(text ?? '').split(/\s+/).filter((w) => w !== '').length;

const B64U = /^[A-Za-z0-9_-]+$/;
/** D18's grammar, read by THIS file: `{ ok, why, keys, host, port, fp, dk, dx, ps, name, end, from }`. */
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
  const want = keys.includes('n') ? ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'n', 'e'] : ['v', 'h', 'p', 'fp', 'dk', 'dx', 'ps', 'e'];
  if (J(keys) !== J(want)) return no(`the keys are ${keys.join(',')}, not ${want.join(',')} in that order`);
  const v = Object.fromEntries(pairs);
  if (v.v !== '3') return no('v is not 3');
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
  return { ok: true, why: '', keys, host, port: Number(v.p), fp: v.fp, dk: v.dk, dx: v.dx, ps: v.ps, name, end: Number(v.e), from: host.split('.')[0] };
}

/** Every form a 16-byte secret could be written in: raw, base64url, base64 with and without padding, hex either case. */
export function secretForms(psB64u) {
  const raw = Buffer.from(String(psB64u), 'base64url');
  const b64 = raw.toString('base64');
  return { raw, text: [...new Set([raw.toString('base64url'), b64, b64.replace(/=+$/, ''), raw.toString('hex'), raw.toString('hex').toUpperCase()])] };
}
/** True when `buf` holds any form of any of `secrets` (each `secretForms`). */
export function holdsSecret(buf, secrets) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(String(buf), 'utf8');
  return secrets.some((s) => b.includes(s.raw) || s.text.some((t) => b.includes(Buffer.from(t, 'utf8'))));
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
 * THE LISTS WHOSE ORDER IS THE CLOCK'S (the probe review, after the
 * integrator's fourth app run read H0 red with every row equal). `blocked`'s
 * `rows` are `attentionRows`' order, by each wait's stamp; its `others` are
 * `othersOrder`'s, newest output first, by the activity feed's
 * `lastActivityAt`; and a sessions answer's `rows` under `sort=recent` are
 * those two orders again (src/main/pocket/routes.ts). `lastActivityAt` is in no
 * answer, lives in memory and moves with every keystroke, redraw and relaunch,
 * so two launches over ONE world order these lists differently with every row
 * equal: on 2026-12-02 the parent read the recorder above the shell and HEAD,
 * after the parent's own keys write and a relaunch, the shell above the
 * recorder, each row's every field the same. So each such list is compared as
 * a SET, its rows in `sessionId` order, every field of every row still
 * compared; every other array keeps its order, and a sessions answer sorted by
 * name or by age keeps its. The ORDER rule itself is held byte for byte, over a
 * fixed clock, by row P1 (build/p378/phone-at.mts and its vitest twin).
 */
export function withoutClockOrder(answer) {
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) return answer;
  // `blocked` asks nothing; a sessions answer says what it was asked.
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
/** Where `rows` (a window, inner blank rows kept) sits in `all`, compared trimmed; -1 when nowhere. */
export function windowAt(all, rows) {
  if (!Array.isArray(all) || !Array.isArray(rows) || rows.length === 0) return -1;
  const a = all.map((r) => String(r).replace(/\s+$/, ''));
  const w = rows.map((r) => String(r).replace(/\s+$/, ''));
  for (let i = 0; i + w.length <= a.length; i += 1) if (w.every((x, j) => a[i + j] === x)) return i;
  return -1;
}
/** His history moved or not: 'unmoved', 'his terminal' (moved again while the run started nothing), 'held', 'unread'. */
export function historyHeld(history) {
  if (history?.before === history?.after) return 'unmoved';
  if (history?.quiet === null || history?.quiet === undefined) return 'unread';
  return history.quiet.again !== history.after ? 'his terminal' : 'held';
}
/**
 * The two places in main's bundle the owner's request counters sit (SPEC §10,
 * "0 requests at the owner"): server.ts's served-route ask, which every request
 * main's handler is handed reaches, and `/pair`'s answer. Found by TEXT in the
 * build's own bundle; each must be found exactly once.
 */
export function counterAnchors(text) {
  const found = { req: [], pair: [] };
  String(text ?? '').split('\n').forEach((line, i) => {
    let m = /^(\s*)if \(!(deps\d*)\.routeServed\((request\d*)\.route\)\) return (refuse\d*)\("route"\);\s*$/.exec(line);
    if (m !== null) found.req.push({ line: i, column: m[1].length, name: m[3] });
    m = /^(\s*)return \{ status: 200, body: (pairBody\d*)\((answer\d*)\) \};\s*$/.exec(line);
    if (m !== null) found.pair.push({ line: i, column: m[1].length, name: m[3] });
  });
  return found;
}
/**
 * D9's one accepted shape, re-derived from the store before and after, with no secret in either. `agent` is the
 * agent the invite named, which the join must copy (Phase 380, build/p380/SPEC.md D4): `'*'` for a link HEAD makes,
 * `'claude'` for one 0.121.0 made; the default is Phase 378's.
 */
export function fulfilShapeOf(before, after, link, agent = 'claude') {
  const out = { inviteGone: false, oneDeviceAdded: false, scopeOk: false, pushEmpty: false, othersEqual: false };
  if (before === null || after === null || typeof before !== 'object' || typeof after !== 'object') return out;
  const invite = (before.invites ?? []).find((i) => i.end === link?.end && i.project === link?.folder) ?? null;
  out.inviteGone = invite !== null && !(after.invites ?? []).some((i) => i.id === invite.id) && (after.invites ?? []).length === (before.invites ?? []).length - 1;
  const ids = (rows) => new Set((rows ?? []).map((p) => p.id));
  const beforeIds = new Set([...ids(before.phones), ...ids(before.scopedPhones)]);
  const added = [...(after.phones ?? []), ...(after.scopedPhones ?? [])].filter((p) => !beforeIds.has(p.id));
  out.oneDeviceAdded = added.length === 1 && (after.scopedPhones ?? []).some((p) => p.id === added[0]?.id);
  const d = added[0];
  out.scopeOk =
    d !== undefined &&
    invite !== null &&
    d.scope?.project === invite.project &&
    d.scope?.level === 'read' &&
    d.scope?.agent === agent &&
    invite.agent === agent &&
    J(d.scope?.routes) === J(invite.routes) &&
    d.scope?.invite === invite.id &&
    J(Object.keys(d.scope ?? {}).sort()) === J(['agent', 'invite', 'level', 'project', 'routes']);
  out.pushEmpty = d !== undefined && (d.pushToken ?? '') === '' && (d.pushEnvironment ?? '') === '';
  const rowsOf = (rows, skip) => J((rows ?? []).filter((p) => p.id !== skip).map((p) => p.sha));
  // `rest`: the sha256 of every OTHER key of the store (the door's fields, the
  // switch, the alerts, the allowed routes, the identity), read in his main
  // (the probe review: the clause says his store moved by D9's shape ALONE, and
  // without this a join that also switched alerts or moved a route read green).
  out.othersEqual =
    d !== undefined &&
    typeof before.rest === 'string' &&
    before.rest === after.rest &&
    rowsOf(before.phones) === rowsOf(after.phones) &&
    rowsOf(before.scopedPhones) === rowsOf(after.scopedPhones, d.id) &&
    J((before.invites ?? []).filter((i) => i.id !== invite?.id)) === J(after.invites ?? []);
  return out;
}

// ---------------------------------------------------------------------------
// THE GRADERS. Each arm: a title and clauses `[name, predicate]`. A clause
// that throws is a failed clause. UNREADABLE_WHEN is asked first.
// ---------------------------------------------------------------------------

const every = (o, f) => o !== null && typeof o === 'object' && Object.keys(o).length > 0 && Object.values(o).every(f);
const sameKeys = (a, b) => a !== null && b !== null && typeof a === 'object' && typeof b === 'object' && J(Object.keys(a).sort()) === J(Object.keys(b).sort());
const isStatus = (x) => Number.isInteger(x) && x >= 0;
// Phase 380.1's P2 shell is not asked here: the run stops at PA when it is not made, and PA's recorded 378 reading never held it.
const WORLD = ['std', 'rec', 'shell', 'two'];
const worldWhole = (ids) => ids !== null && typeof ids === 'object' && WORLD.every((k) => typeof ids[k] === 'string' && ids[k] !== '');
/** The phone's reads and the parent's, key for key and equal but the clock. */
const readsLikeParent = (reads, parent) => every(parent, () => true) && sameKeys(reads, parent) && J(Object.keys(parent).sort()) === J([...READ_KEYS].sort()) && Object.keys(parent).every((k) => reads?.[k]?.status === parent[k].status && sameButClock(reads[k].body, parent[k].body));
/** A write answer's outcome fields, its write id aside. */
const outcomeOf = (o) => (o === null || typeof o !== 'object' ? null : J({ verb: o.verb ?? null, outcome: o.outcome ?? null, reason: o.reason ?? null, sentence: o.sentence ?? null }));
const parsedOrNull = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export const GRADERS = {
  PA: {
    title: "the parent: the phone pairs, its answers recorded, the world made",
    clauses: [
      ['the phone paired with the parent', (r) => r.paired === true],
      ["every read of the phone's answered 200", (r) => every(r.reads, (x) => x.status === 200) && J(Object.keys(r.reads).sort()) === J([...READ_KEYS].sort())],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["the phone's keys landed in the shell", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true],
      ['the stand-ins said hello and the recorder its ready line', (r) => r.hellos?.std === true && r.hellos?.two === true && r.hellos?.rec === true]
    ]
  },
  E0: {
    title: '0.121.0 shares P1 and a 0.121.0 Mac joins: its line says Claude Code, its tab lists Claude Code alone',
    clauses: [
      ["0.121.0's share line is D3's Claude Code line, naming the folder and the minute", (r) => typeof r.expectLine === 'string' && r.expectLine.includes(' read your Claude Code sessions of ') && r.line === r.expectLine],
      ["the 0.121.0 Mac joined, and its tab lists exactly P1's two Claude Code sessions", (r) => r.joined === true && J(r.names) === J([NAMES.rec, NAMES.std].sort()) && Object.values(r.agents ?? {}).length === 2 && Object.values(r.agents).every((a) => a === 'claude')],
      // Phase 380.1 adds a shell in P2 to the world, so seventeen are not listed (sixteen before it).
      ['none of the other twelve agents, no shell and nothing of P2', (r) => Array.isArray(r.notListed) && r.notListed.length === 17 && r.notListed.every((n) => !(r.names ?? []).includes(n))],
      ['his door still reads confirmed after the join, its record moved', (r) => r.after?.confirmState === 'confirmed' && r.after?.state === 'listening' && typeof r.after?.hash === 'string' && r.after.hash !== r.before?.hash && r.recordMoved === true]
    ]
  },
  // PHASE 380.1 (build/p3801/SPEC.md §10.1): 0.122.0's every-agent link reaches no shell.
  S0: {
    title: '0.122.0 shares P1 and a 0.122.0 Mac joins: its line says agent sessions, its tab every agent and no shell',
    clauses: [
      ['0.122.0 opened the store E0 left, confirmed and listening, with no press', (r) => r.presses === 0 && r.before?.confirmState === 'confirmed' && r.before?.state === 'listening'],
      ["0.122.0's share line is D3's every-agent line, naming the folder and the minute", (r) => typeof r.expectLine === 'string' && r.expectLine.includes(' read your agent sessions of ') && r.line === r.expectLine],
      ["the 0.122.0 Mac joined, and its tab lists exactly P1's sessions of every launchable agent, each as its own", (r) => {
        const want = reachedNamesOf(r.world, r.launchable);
        return r.joined === true && r.launchable?.length === 13 && want !== null && want.length === 14 && J(r.names) === J(want) && want.every((n) => r.agents?.[n] === r.world[n].agent && r.doorAgents?.[n] === r.world[n].agent);
      }],
      ['no shell, in P1 or in P2, and nothing of P2: listed or sent by the door', (r) => {
        const out = Object.entries(r.world ?? {}).filter(([, w]) => w.agent === 'shell' || w.folder !== 'p1').map(([n]) => n);
        return out.length === 5 && Array.isArray(r.names) && out.every((n) => !r.names.includes(n) && !Object.prototype.hasOwnProperty.call(r.doorAgents ?? {}, n)) && Object.values(r.doorAgents ?? {}).every((a) => a !== 'shell');
      }],
      ['his door still reads confirmed after the join, its record moved', (r) => r.after?.confirmState === 'confirmed' && r.after?.state === 'listening' && typeof r.after?.hash === 'string' && r.after.hash !== r.before?.hash && r.recordMoved === true]
    ]
  },
  H0: {
    title: "HEAD on the parent's profile: confirmed with no press, and every answer to the phone the parent's",
    clauses: [
      ['the door reads confirmed and listens with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["the phone's reads equal the parent's but the named clock fields", (r) => readsLikeParent(r.reads, r.parent?.reads)],
      ["an id nobody has: every answer byte for byte the parent's", (r) => every(r.parent?.unknown, () => true) && sameKeys(r.unknown, r.parent.unknown) && J(Object.keys(r.parent.unknown).sort()) === J(UNKNOWN_ENTRIES.map(([k]) => k).sort()) && Object.keys(r.parent.unknown).every((k) => r.unknown?.[k]?.status === r.parent.unknown[k].status && r.unknown[k].body === r.parent.unknown[k].body)],
      ["the shell's screen is what tmux holds", (r) => screenMatches(r.screen)],
      ["the phone's keys landed in the shell, answered as at the parent", (r) => r.keys?.status === 200 && r.keys.outcome === 'done' && r.keys.captureHas === true && r.keys.body === withWrite(r.parent?.keys?.body ?? '', r.parent?.keys?.write ?? '', r.keys.write)],
      ['no answer to the phone carries a level', (r) => Object.values(r.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level'))]
    ]
  },
  // PHASE 380.1 (build/p3801/SPEC.md §10.1, D6): moved. The store now also holds the 0.122.0 Mac S0 joined, so
  // HEAD's hash and lines are 0.122.0's last (S0's), and that '*' Mac must reach no shell after the upgrade.
  E1: {
    title: "HEAD over the store holding the 0.121.0 and the 0.122.0 Mac: no press, its hash and lines 0.122.0's, neither Mac reaching a shell",
    clauses: [
      ['HEAD reads confirmed and listens with no press', (r) => r.presses === 0 && r.door?.confirmState === 'confirmed' && r.door?.state === 'listening'],
      ["its hash and its lines are 0.122.0's last, byte for byte", (r) => typeof r.door?.hash === 'string' && r.door.hash === r.s0?.hash && Array.isArray(r.door?.lines) && J(r.door.lines) === J(r.s0?.lines)],
      ["the 0.121.0 Mac still lists P1's two Claude Code sessions alone", (r) => J(r.names) === J([NAMES.rec, NAMES.std].sort())],
      ['the door tells it each row is Claude Code', (r) => Array.isArray(r.doorRows) && r.doorRows.length === 2 && r.doorRows.every((x) => x.agent === 'claude') && J(r.doorRows.map((x) => x.name).sort()) === J([NAMES.rec, NAMES.std].sort())],
      ["the 0.122.0 Mac still lists P1's sessions of every launchable agent, each as its own", (r) => {
        const want = reachedNamesOf(r.world, r.launchable);
        return want !== null && want.length === 14 && J(r.names1) === J(want) && want.every((n) => r.agents1?.[n] === r.world[n].agent);
      }],
      ['the door sends the 0.122.0 Mac every agent as its own and no shell', (r) => {
        const want = reachedNamesOf(r.world, r.launchable) ?? [];
        return Array.isArray(r.doorRows1) && r.doorRows1.length === want.length && want.length > 0 && r.doorRows1.every((x) => want.includes(x.name) && x.agent === r.world[x.name].agent && x.agent !== 'shell');
      }],
      ["Settings draws the 0.121.0 Mac's row with Claude Code's mark, the 0.122.0 Mac's with none, the shell mark on neither, and no line at the top", (r) => r.settings?.j0?.row === true && r.settings.j0.mark === true && r.settings.j0.shells === false && r.settings?.j1?.row === true && r.settings.j1.mark === false && r.settings.j1.shells === false && r.settings?.topLines === 0],
      // D11: `agent` rides a HELD device's sessions rows alone; the phone's sessions answers carry none (its blocked
      // rows always carried one, and are not asked here).
      ["no sessions answer to the phone carries an agent on a row", (r) => {
        const lists = Object.entries(r.phoneReads ?? {}).filter(([k]) => k.startsWith('sessions'));
        return lists.length === 3 && lists.every(([, x]) => x?.status === 200 && Array.isArray(parsedOrNull(x.body)?.rows) && !parsedOrNull(x.body).rows.some((row) => row !== null && typeof row === 'object' && Object.prototype.hasOwnProperty.call(row, 'agent')));
      }]
    ]
  },
  SH: {
    title: 'Share Project… on P1: the sheet, Make link, the link, and the door still confirmed',
    clauses: [
      ['Share Project… is in the File menu and opens the sheet', (r) => r.menuItem === true && r.before?.title === true],
      ["the sheet draws D3's line, naming the folder and the minute the link stops", (r) => typeof r.expectLine === 'string' && r.before?.line === r.expectLine && r.after?.line === r.expectLine],
      // PHASE 380 (build/p380/SPEC.md D3, D18): HEAD's Sessions link reaches every agent, its line says so, and no
      // Claude Code mark stands before it (the mark follows only a line that names Claude Code).
      // PHASE 380.1 (build/p3801/SPEC.md D3, D4, D14): HEAD's Sessions link reaches the folder's shells too.
      // PHASE 382 (build/p382/SPEC.md D4, D30): and the box is on by default, so its line names files and history.
      ['the line says agent and shell sessions, files and history, with no Claude Code mark before it, before the press and after', (r) => typeof r.before?.line === 'string' && r.before.line.includes(` read agent and shell sessions, ${FILES_WORDS} of `) && r.before?.marks === 0 && r.after?.marks === 0],
      // PHASE 382 (§15 Q8): the box's three words and the line's three more, over the brief's 37.
      ["before the press the sheet holds its words and no more than the brief's", (r) => r.before?.reachable === true && r.before?.makeLink === true && r.before?.cancel === true && r.before?.words > 0 && r.before.words <= SHARE_WORDS_WITH_FILES],
      ['Make link is not the default: Return made no link', (r) => r.returnMadeLink === false],
      ["the field holds D18's link for this door, this port and this project", (r) => r.link?.ok === true && r.link.host === OWNER_NAME && r.link.port === PUBLIC_PORT && r.link.name === PROJECT_NAME && r.link.from === FROM && r.link.end === r.invites?.[0]?.end && r.link.fpIsDoor === true],
      ["after the press the sheet holds its words and no more than the brief's", (r) => r.after?.copy === true && r.after?.cancelInvite === true && r.after?.done === true && r.after?.inviteLink === true && r.after?.words > 0 && r.after.words <= SHARE_WORDS_WITH_FILES],
      ['the door still reads confirmed, its hash moved by the invite', (r) => r.door?.before?.confirmState === 'confirmed' && r.door?.after?.confirmState === 'confirmed' && r.door?.after?.state === 'listening' && typeof r.door?.before?.hash === 'string' && r.door.before.hash !== r.door.after?.hash && r.door.recordMoved === true],
      ['one invite, for P1, ending on a minute 24 hours after the press', (r) => Array.isArray(r.invites) && r.invites.length === 1 && r.invites[0].folder === r.folder && r.invites[0].end % 60_000 === 0 && r.invites[0].end - r.pressedAt > DAY_MS - 61_000 && r.invites[0].end - r.pressedAt <= DAY_MS + 1_000]
    ]
  },
  LK: {
    title: 'the link at the joiner, cold and warm: the join sheet, and nothing sent, started or written before Join',
    clauses: [
      // PHASE 380 (build/p380/SPEC.md D18): a Sessions link draws no glyph line, because before Join this Mac cannot
      // know whether its owner reaches Claude Code's sessions alone (0.121.0) or every agent's (later).
      ['the cold link, emitted before ready, fills the join sheet with no glyph line', (r) => r.cold?.emitted === true && r.cold.readyAtEmit === false && r.cold.prevented === true && r.cold.sheet?.project === true && r.cold.sheet?.from === true && r.cold.sheet?.youGet === true && r.cold.sheet?.claudeOnly === false],
      ['the warm link, emitted with the window up, fills the join sheet with no glyph line', (r) => r.warm?.emitted === true && r.warm.prevented === true && r.warm.sheet?.project === true && r.warm.sheet?.from === true && r.warm.sheet?.youGet === true && r.warm.sheet?.claudeOnly === false],
      ['nothing was sent before Join: no connection, no DNS question, no request', (r) => r.relayConns === 0 && r.dnsQuestions === 0 && r.net?.toDoor === 0 && r.net?.tsLookups === 0 && r.net?.requests === 0],
      ['no project and no session', (r) => r.cold?.projects === 0 && r.cold?.sessions === 0 && r.warm?.projectsSame === true && r.warm?.sessionsSame === true],
      ["nothing written under the profile but the log, and the log names no part of the link", (r) => r.cold?.sharedStore === false && r.warm?.storesSame === true && r.logLeaks === 0],
      ['the window was not focus-stolen', (r) => r.focusSteals === 0],
      ['Join is not the default: Return presses nothing', (r) => r.returnPress?.joinCalls === 0 && r.returnPress?.sheetOpen === true && r.returnPress?.relayConns === 0],
      ["the join sheet holds no more than the brief's words", (r) => r.warm?.sheet?.words > 0 && r.warm.sheet.words <= WORDS.join]
    ]
  },
  JN: {
    title: "Join: one /pair allowed, the shared tab with every agent's P1 sessions and its shell, each as its own, his notice, and D9 alone",
    clauses: [
      ['one /pair, answered allowed', (r) => r.pairs?.requests === 1 && J(r.pairs?.answers) === J(['allowed'])],
      // PHASE 380 (build/p380/SPEC.md D5, §10 JN): every launchable row's P1 sessions (Claude Code's two among them),
      // nothing of P2. PHASE 380.1 (build/p3801/SPEC.md D8, §10.1): and the P1 shell, never the P2 one. The world and the
      // registry's launchable list are read by the run, never written here.
      ["the joiner's tab with no folder lists exactly P1's sessions of every launchable agent and its shell, nothing of P2", (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true);
        return r.launchable?.length === 13 && want !== null && want.length === 15 && r.launchable.every((id) => want.some((n) => r.world[n].agent === id)) && want.filter((n) => r.world[n].agent === 'shell').length === 1 && r.tab?.projects === 1 && r.tab?.machineShared === true && J(r.tab?.names) === J(want);
      }],
      ['each shared session carries the machine badge', (r) => r.tab?.badges === (reachedNamesOf(r.world, r.launchable, true) ?? []).length && r.tab?.badges > 0],
      ['each row is its own agent: its agent, the mark the owner draws for that session, and the agent the door sent', (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true) ?? [];
        return (
          want.length > 0 &&
          want.every((n) => r.tab?.agents?.[n] === r.world[n].agent && r.doorAgents?.[n] === r.world[n].agent && markOf(r.tab?.marks?.[n]) !== null && r.tab.marks[n] === r.ownerMarks?.[n]) &&
          new Set(want.map((n) => r.tab.marks[n])).size === new Set(want.map((n) => r.world[n].agent)).size
        );
      }],
      // PHASE 380.1 (D13): the Mac a HEAD link joined reaches shells, so its row carries the shell mark and its hover.
      ["Settings draws the Mac's row with the shell mark and no Claude Code mark", (r) => r.settings?.row === true && r.settings?.mark === false && r.settings?.shells === true],
      ['his notice names the Mac and the project, with Remove', (r) => r.notice?.matches === true && r.notice?.remove === true],
      ["his store moved by D9's one shape alone", (r) => every(r.shape, (x) => x === true) && Object.keys(r.shape).length === 5],
      ['the door still reads confirmed', (r) => r.door?.confirmState === 'confirmed' && r.door?.state === 'listening']
    ]
  },
  RD: {
    title: "five screens: every row of the joiner's terminal the owner's own capture-pane",
    clauses: [
      ["the recorder's preface, wide characters and colours, row for row", (r) => rowsEqual(r.screens?.rec?.joiner, r.screens?.rec?.owner)],
      ['and drawn in colour', (r) => r.colours?.owner === true && r.colours?.joiner === true],
      ['a page of its history scrolled back, row for row', (r) => r.scroll?.up >= r.scroll?.rows && r.scroll?.at >= 0 && r.scroll.at + r.scroll.rows <= r.scroll.history],
      ["the stand-in's prompt, row for row", (r) => rowsEqual(r.screens?.idle?.joiner, r.screens?.idle?.owner)],
      ["the stand-in's question, row for row", (r) => rowsEqual(r.screens?.ask?.joiner, r.screens?.ask?.owner)],
      ['a full-screen program, row for row', (r) => r.screens?.alt?.alternate === true && rowsEqual(r.screens?.alt?.joiner, r.screens?.alt?.owner)],
      // PHASE 380 (§10 RD): the joiner opens each agent's session besides Claude Code's two, each row the owner's own.
      // PHASE 380.1 (§10.1 RD): and the P1 shell.
      ["every other agent's session and the P1 shell, row for row", (r) => {
        const want = (reachedNamesOf(r.world, r.launchable, true) ?? []).filter((n) => r.world[n].agent !== 'claude');
        return want.length === 13 && want.filter((n) => r.world[n].agent === 'shell').length === 1 && J(Object.keys(r.agentScreens ?? {}).sort()) === J(want) && want.every((n) => rowsEqual(r.agentScreens[n]?.joiner, r.agentScreens[n]?.owner));
      }],
      // PHASE 380.1's fix round: the shell's screen is more than its prompt: the rows printed into it, colour and
      // wide characters among them, are on the owner's capture and the joiner's matching rows, drawn in colour.
      ["the P1 shell's printed rows, colours and wide characters among them, row for row and in colour", (r) => {
        const shell = (reachedNamesOf(r.world, r.launchable, true) ?? []).find((n) => r.world[n].agent === 'shell');
        const sc = shell === undefined ? null : r.agentScreens?.[shell];
        return r.shellPrint?.printed === true && r.shellPrint.ownerHas === true && r.shellPrint.ownerSgr === true && r.shellPrint.joinerColours === true && Array.isArray(sc?.joiner) && SHELL_PRINT.every((l) => sc.joiner.includes(l.text) && sc.owner.includes(l.text));
      }]
    ]
  },
  R0: {
    title: 'at Read, 100 keys, a ⌘V and a digit send nothing',
    clauses: [
      ['no write route reached his door', (r) => r.owner?.writes === 0],
      ['the joining Mac asked main for no write and sent no write request', (r) => every(r.joiner?.ipc, (n) => n === 0) && r.joiner?.writeRequests === 0],
      ['the key recorder read nothing', (r) => r.recorderBytes === 0],
      ["the strip says Read only, in §5's words", (r) => r.strip === stripRead(FROM)]
    ]
  },
  LV: {
    title: 'his raise, then the four writes land exactly, his header names who wrote, and outside the scope nothing',
    clauses: [
      ['his raise: the line he read says read and write, one Allow, still confirmed', (r) => r.raise?.linesReadWrite === true && r.raise?.allowed === true && r.raise?.confirmState === 'confirmed'],
      ['the strip says Read and write', (r) => r.strip === STRIP_RW],
      ["keys land as their bytes in the key recorder's log", (r) => r.keys?.landed === true],
      ['a paste lands bracketed in it', (r) => r.paste?.bracketed === true],
      ["say lands once at the stand-in's empty prompt", (r) => r.say?.submits === 1 && r.say?.text === true],
      ['a digit on its question is choose, pressed once, and no key', (r) => r.choose?.commits === 1 && r.choose?.chooseCalls === 1 && r.choose?.keysCalls === 0],
      ['his header names the Mac and the minute', (r) => r.header?.matches === true],
      // PHASE 380 (§10 LV): P2's Codex and Gemini beside P2's Claude Code and an id nobody has. PHASE 380.1 (§10.1 LV):
      // the P1 shell is inside the scope now, and the P2 shell outside it, its pane unmoved.
      ["outside the scope each write is answered as an id nobody has, and nothing reads it", (r) => Array.isArray(r.outside) && r.outside.length === 5 * LEVEL_WRITES.length && J([...new Set(r.outside.map((o) => o.kind))].sort()) === J(['codex2', 'gemini2', 'nobody', 'shell2', 'two']) && r.outside.every((o) => o.same === true) && r.outsideBytes === 0 && r.shell2Pane === true],
      ["one key and one paste land on the P1 shell's input line and in no agent's log, with no line, no digit, no press and no message for it", (r) =>
        r.shell?.keyOwn === true &&
        r.shell.pasteOwn === true &&
        Array.isArray(r.shell.keyElsewhere) &&
        r.shell.keyElsewhere.length === 0 &&
        Array.isArray(r.shell.pasteElsewhere) &&
        r.shell.pasteElsewhere.length === 0 &&
        r.shell.canSay === false &&
        Array.isArray(r.shell.pressable) &&
        r.shell.pressable.length === 0 &&
        r.shell.sayInput === false &&
        r.shell.chooseCalls === 0 &&
        r.shell.sayCalls === 0],
      ["one key and one paste reach each of the thirteen agents, in that agent's own log and in no other", (r) =>
        r.launchable?.length === 13 &&
        J(Object.keys(r.matrix ?? {}).sort()) === J([...r.launchable].sort()) &&
        Object.values(r.matrix).every((m) => m?.keyOwn === true && m?.pasteOwn === true && Array.isArray(m?.keyElsewhere) && m.keyElsewhere.length === 0 && Array.isArray(m?.pasteElsewhere) && m.pasteElsewhere.length === 0)],
      ['Codex is offered a message, as Claude Code is', (r) => r.offers?.codex?.canSay === true],
      ['Gemini is offered no press and no message: no line drawn, and a digit is one key and never choose', (r) => r.offers?.gemini?.canSay === false && Array.isArray(r.offers?.gemini?.pressable) && r.offers.gemini.pressable.length === 0 && r.gemini?.sayInput === false && r.gemini?.digit?.chooseCalls === 0 && r.gemini?.digit?.landed === true]
    ]
  },
  LW: {
    title: 'lowered while the joining Mac types: the next write refused, nothing after it, the strip Read only',
    clauses: [
      ['the first write after the lowering is refused', (r) => r.firstAfter?.refused === true],
      ['nothing typed after the lowering reaches the key recorder', (r) => r.bytesAfter === 0],
      ['the strip reads Read only', (r) => r.strip === stripRead(FROM)]
    ]
  },
  J2: {
    title: 'a second joiner with the same link: refused as a forged link is, and nothing moved',
    clauses: [
      ["the control: this file's client joins a fresh link of its own and reads", (r) => r.control?.allowed === true && r.control?.certKey === true && r.control?.read === 200 && r.control?.removed === true],
      ['the used link is refused', (r) => isStatus(r.same?.status) && !String(r.same?.body ?? '').includes('"allowed"')],
      ['refused byte for byte as a forged link is', (r) => r.same?.status === r.forged?.status && r.same?.body === r.forged?.body],
      ['nothing moved on his Mac', (r) => typeof r.before?.record === 'string' && r.before.record === r.after?.record && r.before.store === r.after?.store && r.before.macs === r.after?.macs]
    ]
  },
  CX: {
    title: "a cancelled link and an expired one: each refused at the door, the record back to the byte",
    clauses: [
      ['each Share was recorded (the record moved)', (r) => r.second?.recordBefore !== r.second?.recordShared && r.third?.recordBefore !== r.third?.recordShared],
      ['a cancelled link is refused at the door', (r) => r.second?.cancel === 'cancelled' && isStatus(r.second?.presented?.status) && !String(r.second.presented.body ?? '').includes('"allowed"')],
      ['after Cancel the record file is byte for byte the one before that Share', (r) => typeof r.second?.recordBefore === 'string' && r.second.recordAfter === r.second.recordBefore],
      ['a link whose 24 hours passed is refused at the door', (r) => r.third?.clockMoved === true && isStatus(r.third?.presented?.status) && !String(r.third.presented.body ?? '').includes('"allowed"')],
      ['after the expiry the record file is byte for byte the one before that Share', (r) => typeof r.third?.recordBefore === 'string' && r.third.recordAfter === r.third.recordBefore],
      ['no invite is left open and the clock is his again', (r) => r.invitesAfter === 0 && r.clockRestored === true]
    ]
  },
  RM: {
    title: "Remove from his notice: the joining Mac's reads cut, its strip says so, his door still confirmed",
    clauses: [
      ["the notice's Remove was pressed and the Mac left his list", (r) => r.clicked === true && r.macsAfter === 0],
      ["the joining Mac's held reads were cut", (r) => r.heldCut === true],
      ['its strip says the Mac is not answering', (r) => r.strip === stripGone(FROM)],
      ['his door still reads confirmed, and the phone still reads', (r) => r.door?.confirmState === 'confirmed' && r.door?.state === 'listening' && r.phoneRead === 200]
    ]
  },
  DG: {
    title: "the downgrade: 0.121.0 over a store holding an every-agent Mac and link unpairs that Mac, asks one Allow, and is never wider",
    clauses: [
      // Phase 380.1: the Mac and link HEAD makes reach the P1 shell too, so the Mac read fourteen agents and one shell.
      ['HEAD held an every-agent Mac that read every agent and the P1 shell, and an every-agent link open', (r) => r.head?.joined === 'allowed' && r.head?.read === 200 && r.head?.agents?.length === 15 && r.head.agents.filter((a) => a === 'shell').length === 1 && r.head?.everyMac === true && r.head?.everyLink === true],
      ['0.121.0 reads changed and publishes nothing before his Allow', (r) => r.before?.confirmState === 'changed' && r.before?.listened === false && r.before?.phoneRead !== 200],
      ['after one Allow the door listens and the phone reads', (r) => r.allowed === true && r.after?.confirmState === 'confirmed' && r.after?.state === 'listening' && r.after?.phoneRead === 200],
      ['the every-agent Mac is refused at his door', (r) => Number.isInteger(r.refused?.status) && r.refused.status !== 200],
      ["0.121.0's own reading holds no every-agent Mac and no every-agent link, and still the 0.121.0 Mac", (r) => r.parentReads?.everyMac === false && r.parentReads?.everyLink === false && r.parentReads?.joiner0 === true && r.parentReads?.linesNameEvery === false],
      ["the 0.121.0 Mac still lists P1's two Claude Code sessions, as before", (r) => J(r.joiner0Names) === J([NAMES.rec, NAMES.std].sort())]
    ]
  },
  // PHASE 380.1 (build/p3801/SPEC.md D7, §10.1): the downgrade to 0.122.0 over the new value, before DG.
  DS: {
    title: 'the downgrade to 0.122.0: over a store holding an every-agent-and-shell Mac and link it asks one Allow, unpairs that Mac, and is never wider',
    clauses: [
      ["HEAD held an every-agent-and-shell Mac that read every agent and the P1 shell, and such a link open", (r) => r.head?.joined === 'allowed' && r.head?.read === 200 && r.head?.agents?.length === 15 && r.head.agents.filter((a) => a === 'shell').length === 1 && r.head?.shellsMac === true && r.head?.shellsLink === true],
      ['0.122.0 reads changed and publishes nothing before his Allow', (r) => r.before?.confirmState === 'changed' && r.before?.listened === false && r.before?.phoneRead !== 200],
      ['after one Allow the door listens and the phone reads', (r) => r.allowed === true && r.after?.confirmState === 'confirmed' && r.after?.state === 'listening' && r.after?.phoneRead === 200],
      ['the every-agent-and-shell Mac is refused at his door', (r) => Number.isInteger(r.refused?.status) && r.refused.status !== 200],
      ["0.122.0's own reading holds neither that Mac nor that link, its lines name no shell, and it still holds the 0.121.0 and 0.122.0 Macs", (r) => r.parentReads?.shellsMac === false && r.parentReads?.shellsLink === false && r.parentReads?.linesNameShells === false && r.parentReads?.joiner0 === true && r.parentReads?.joiner1 === true],
      ["the 0.122.0 Mac still lists P1's agent sessions and no shell, and the 0.121.0 Mac Claude Code's two", (r) => {
        const want = reachedNamesOf(r.world, r.launchable);
        return want !== null && want.length === 14 && J(r.joiner1Names) === J(want) && J(r.joiner0Names) === J([NAMES.rec, NAMES.std].sort());
      }]
    ]
  },
  PH: {
    title: "the phone throughout: at every point its answers H0's but the clock",
    clauses: [
      ["every point's reads equal H0's but the named clock fields", (r) => Array.isArray(r.points) && r.points.length >= 4 && r.points.every((p) => readsLikeParent(p.reads, r.h0))],
      ['no answer to the phone carries a level', (r) => r.points.every((p) => Object.values(p.reads ?? {}).every((x) => !Object.prototype.hasOwnProperty.call(parsedOrNull(x.body) ?? {}, 'level')))]
    ]
  },
  SEC: {
    title: "every secret this run minted: only in its own confirmShare answer and, while open, his sealed store",
    clauses: [
      ['no file under either profile or HOME holds one, in any form', (r) => r.files?.hits?.length === 0],
      ['no process of the run carries one in its arguments or environment', (r) => r.ps?.hits === 0],
      ["only each Share's own confirmShare answer carries its link", (r) => r.ipc?.joiner?.hits === 0 && r.ipc?.owner?.outside === 0 && r.ipc?.owner?.confirmHits === (r.ipcSecrets ?? r.secrets) && r.ipc?.owner?.confirmCalls === (r.ipcSecrets ?? r.secrets)],
      ["his sealed store held the first until the join and not after", (r) => r.store?.beforeJoin === true && r.store?.afterJoin === false],
      ["the joining Mac's sealed store never held it", (r) => r.joinerStore?.read === true && r.joinerStore?.opened === true && r.joinerStore?.holds === false]
    ]
  },
  // ======================================================================
  // PHASE 381 (build/p381/SPEC.md §10.1): a node phone paired to the JOINING Mac.
  // ======================================================================
  J0: {
    title: "the joining Mac's door, recorded at HEAD by build/p381/joiner-phone-at.mts: every answer without the word the parent's, byte for byte",
    clauses: [
      ['the recorder ran at HEAD and wrote its stable form', (r) => r.exit === 0 && r.stable === true],
      [`its same bucket holds the parent's ${String(J0_SAME_COUNT)} answers`, (r) => r.sameCount === J0_SAME_COUNT],
      ["its same bucket deep-equals the parent record's", (r) => r.deepEqual === true],
      ["its stderr same line reads the parent's sha256", (r) => r.sameLine === J0_SAME_SHA]
    ]
  },
  JP: {
    title: "0.123.0 as the joining Mac: its phone sees no shared row, the word on sessions is 404 and on blocked ignored",
    clauses: [
      ["the 0.123.0 Mac joined and lists P1's agent and shell sessions", (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true);
        return r.joined === true && want !== null && want.length === 15 && J(r.sharedNames) === J(want);
      }],
      ["every plain read of its phone answered 200", (r) => holdsExactly(r.reads, J_PLAIN_KEYS) && Object.values(r.reads).every((x) => x?.status === 200)],
      ["no answer to its phone holds a shared id, a shared mark or a with", (r) => Object.values(r.reads ?? {}).every((x) => holdsShared(x?.body) === false) && holdsShared(r.word?.blocked?.body) === false],
      ["its own session is listed", (r) => (parsedOrNull(r.reads?.['sessions all']?.body)?.rows ?? []).some((x) => x?.name === JP_OWN_NAME)],
      ['the word on /v1/sessions is 404, as any unknown parameter', (r) => r.word?.sessions?.status === 404],
      ['the word on /v1/blocked is ignored: the plain list', (r) => r.word?.blocked?.status === 200 && sameButClock(r.word.blocked.body, r.reads?.blocked?.body)],
      ["a shared id's session and screen are 404", (r) => r.sharedById?.session?.status === 404 && r.sharedById?.screen?.status === 404]
    ]
  },
  J13: {
    title: "a build 13 phone (no word) at HEAD's joining Mac: confirmed with no press, every read the parent's",
    clauses: [
      ['HEAD opened the 0.123.0 joining Mac\'s door confirmed and listening, with no press', (r) => r.presses === 0 && r.atLaunch?.confirmState === 'confirmed' && r.atLaunch?.state === 'listening'],
      ["every read without the word equals the parent's but the named clock fields", (r) => holdsExactly(r.parent, J_PLAIN_KEYS) && holdsExactly(r.reads, J_PLAIN_KEYS) && J_PLAIN_KEYS.every((k) => r.reads[k]?.status === r.parent[k].status && sameButClock(r.reads[k].body, r.parent[k].body))],
      ['no answer without the word holds a shared id, a shared mark or a with', (r) => Object.values(r.reads ?? {}).every((x) => holdsShared(x?.body) === false)]
    ]
  },
  JL: {
    title: "HEAD as the joining Mac: the phone asks with the word and sees P1's every agent and shell session under the owner's From, marked read",
    clauses: [
      ['the word answered 200 on both routes', (r) => Object.values(r.word ?? {}).length === J_WORD_TARGETS.length && Object.values(r.word).every((x) => x?.status === 200)],
      ["sessions lists P1's agent and shell sessions, each once, and nothing of P2", (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true);
        const got = sharedRowsIn(r.word?.['sessions all']?.body);
        return want !== null && want.length === 15 && got !== null && J(got.map((x) => x.row.name).sort()) === J(want);
      }],
      ["every shared row and its group says read as its last key, the group named p1 from the owner's From", (r) => {
        const got = sharedRowsIn(r.word?.['sessions all']?.body) ?? [];
        return got.length > 0 && got.every((x) => lastKeyIs(x.row, 'shared', 'read') && lastKeyIs(x.group, 'shared', 'read') && x.group.label === PROJECT_NAME && x.group.machine === FROM && x.row.machine === FROM);
      }],
      ['no shared row offers End or Rename', (r) => (sharedRowsIn(r.word?.['sessions all']?.body) ?? [null]).every((x) => x !== null && x.row.end?.state === 'none' && x.row.rename === undefined)],
      ['asked carries with: shared as its last key', (r) => ['sessions all', 'sessions active'].every((k) => lastKeyIs(parsedOrNull(r.word?.[k]?.body)?.asked ?? null, WITH_WORD, WITH_SHARED))],
      ["the joining Mac's own rows and groups are the parent's but the clock", (r) => {
        const head = ownPartOf(r.word?.['sessions all']?.body);
        return head !== null && head === ownPartOf(r.parent?.['sessions all']?.body);
      }],
      ['blocked with the word holds every shared session, each marked read', (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true) ?? [];
        const got = sharedBlockedIn(r.word?.blocked?.body);
        return got !== null && want.length > 0 && J(got.map((x) => x.name).sort()) === J(want) && got.every((x) => lastKeyIs(x, 'shared', 'read'));
      }]
    ]
  },
  JR: {
    title: "the phone opens each joined row's Terminal at Read: the owner's own capture-pane, nothing typable, 20 keys reaching nothing",
    clauses: [
      ["every joined row's Terminal answered 200", (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true) ?? [];
        return want.length === 15 && J(Object.keys(r.screens ?? {}).sort()) === J(want) && Object.values(r.screens).every((s) => s?.status === 200);
      }],
      ["every drawn row is the owner's own capture-pane", (r) => Object.values(r.screens ?? {}).length > 0 && Object.values(r.screens).every((s) => rowsEqual(s?.rows, s?.owner))],
      // `paste` and `pages` are offers: absent reads as no (node-phone's screenPasteOf, the composer's Z31).
      ['at Read nothing is typable, pasteable or pageable', (r) => Object.values(r.screens ?? {}).length > 0 && Object.values(r.screens).every((s) => s?.typable === false && s?.paste !== true && s?.pages !== true)],
      ['20 keys reached no write route at the owner', (r) => r.keys?.sent === 20 && r.keys?.ownerWrites === 0],
      ['each was refused stopped, and the recorder read nothing', (r) => Array.isArray(r.keys?.answers) && r.keys.answers.length === 20 && r.keys.answers.every((a) => a?.outcome === 'refused' && a?.reason === 'stopped' && typeof a?.sentence === 'string' && a.sentence.endsWith(SHARE_WRITE_NOT_TAKEN_TAIL)) && r.keys?.recorderBytes === 0]
    ]
  },
  JW: {
    title: "his raise, then the phone's keys, paste, say and choose land once each in the right stand-in and no other",
    clauses: [
      ['his raise was allowed and the door still confirmed', (r) => r.raise?.allowed === true && r.raise?.confirmState === 'confirmed'],
      ["the phone's Terminal takes keys after the raise", (r) => r.typableAfter === true],
      ["keys land once in that agent's own log and in no other", (r) => r.keys?.own === 1 && Array.isArray(r.keys?.elsewhere) && r.keys.elsewhere.length === 0 && r.keys?.outcome === 'done'],
      ["a paste lands bracketed once in that agent's own log and in no other", (r) => r.paste?.own === 1 && r.paste?.bracketed === true && Array.isArray(r.paste?.elsewhere) && r.paste.elsewhere.length === 0 && r.paste?.outcome === 'done'],
      ["say lands once at Claude Code's stand-in and once at Codex's", (r) => r.say?.claude?.submits === 1 && r.say.claude.text === true && r.say?.codex?.submits === 1 && r.say.codex.text === true],
      ["choose is pressed once on Claude Code's question", (r) => r.choose?.commits === 1 && r.choose?.outcome === 'done'],
      ['the shell takes a key and a paste and is offered no reply', (r) => r.shell?.keyOwn === true && r.shell?.pasteOwn === true && r.shell?.canSay === false && Array.isArray(r.shell?.pressable) && r.shell.pressable.length === 0]
    ]
  },
  JE: {
    title: "End, Remove and Rename from the phone on a joined row: the unknown id's bytes, nothing in any log, his sessions as they were",
    clauses: [
      ["each answers the bytes an id nobody has answers", (r) => ['end', 'remove', 'rename'].every((v) => r.answers?.[v]?.shared?.status === r.answers?.[v]?.unknown?.status && typeof r.answers?.[v]?.shared?.body === 'string' && withWrite(r.answers[v].shared.body, r.answers[v].shared.write, 'W') === withWrite(r.answers[v].unknown.body, r.answers[v].unknown.write, 'W'))],
      ['nothing reached any stand-in or the owner', (r) => r.logBytes === 0 && r.ownerWrites === 0],
      ["his sessions are as they were", (r) => Array.isArray(r.ownerBefore) && r.ownerBefore.length > 0 && J(r.ownerAfter) === J(r.ownerBefore)]
    ]
  },
  JNW: {
    title: "the joiner's window on joined sessions while the phone's Terminal reads a third: each change within the parent's slowest plus 250 ms",
    clauses: [
      ['every change reached the window, at the parent and at HEAD', (r) => Array.isArray(r.ref) && Array.isArray(r.head) && r.ref.length === 2 * WINDOW_CHANGES && r.head.length === 2 * WINDOW_CHANGES && [...r.ref, ...r.head].every((x) => Number.isFinite(x))],
      [`each change at HEAD within the parent's slowest plus ${String(WINDOW_SLACK_MS)} ms`, (r) => Math.max(...r.head) <= Math.max(...r.ref) + WINDOW_SLACK_MS],
      // A held poll answers within PHONE_HOLD_MS plus a read, so a drive of `ms` sees at least one answer per
      // hold and a second (an answer at once, then the hold), and nothing but 200.
      ["the phone's Terminal was read through the relay throughout", (r) => Number.isFinite(r.phone?.ms) && r.phone.ms > 0 && r.phone?.reads200 >= Math.max(2, Math.floor(r.phone.ms / (PHONE_HOLD_MS + 1_000))) && r.phone?.other === 0]
    ]
  },
  JX: {
    title: "the owner's door turned off, then the joiner's tab closed, then Leave: what the phone sees is what the Mac lists",
    clauses: [
      ["door off: the joined rows stay listed", (r) => {
        const want = reachedNamesOf(r.world, r.launchable, true) ?? [];
        return want.length === 15 && J(r.off?.listed) === J(want);
      }],
      ['door off: the Terminal is answered within the door\'s 15 s, never 404', (r) => r.off?.screen?.status === 200 && r.off.screen.ms < DOOR_ANSWER_MS],
      ["door off: a write is answered with the client's own sentence, never 404", (r) => r.off?.write?.status === 200 && ['failed', 'refused'].includes(r.off.write.outcome) && typeof r.off.write.sentence === 'string' && r.off.write.sentence.startsWith(FROM)],
      ['tab closed: no joined row, its Terminal 404, a write the unknown id\'s bytes', (r) => Array.isArray(r.closed?.listed) && r.closed.listed.length === 0 && r.closed?.screen?.status === 404 && r.closed?.write?.same === true],
      ["Leave: no joined row, its Terminal 404, a write the unknown id's bytes", (r) => Array.isArray(r.left?.listed) && r.left.listed.length === 0 && r.left?.screen?.status === 404 && r.left?.write?.same === true]
    ]
  },
  RUN: {
    title: "the run's hygiene",
    clauses: [
      ['the stand-ins resolved and no hidden agent did', (r) => r.resolved === true && r.hiddenUnresolved === true],
      ['every launch held its agents to the stand-ins', (r) => r.agentsHeld.length >= 3 && r.agentsHeld.every((x) => x === true)],
      // PHASE 380: the installs fence, through each checkout's own merge and resolver with the run's overlay.
      ["every launchable row resolved to the run's own stand-in in every checkout, and nothing outside the run", (r) => Array.isArray(r.installs) && r.installs.length >= 2 && r.installs.every((x) => x === true) && r.underRun === true],
      ['no real Tailscale, nothing forbidden, the stand-ins preflighted', (r) => r.tailscalePreflights.length > 0 && r.tailscalePreflights.every((x) => x === true) && r.dnsPreflights.length > 0 && r.dnsPreflights.every((x) => x === true) && r.realTailscale === 0 && r.forbidden === 0],
      ["every manifest program is the run's", (r) => r.manifest?.outside?.length === 0],
      ['everything this run started ended', (r) => r.standinLeft === 0 && r.agentsLeft === 0 && r.runLeft === 0 && r.electronsLeft === 0],
      ['every scratch socket is gone', (r) => r.socketsGone === true],
      // Each copy's LAST launch names its socket: two before Phase 380, three with its 0.121.0 joiner.
      ['his census read no change across the launches that name a socket', (r) => Array.isArray(r.census) && Number.isInteger(r.censusWant) && r.censusWant >= 2 && r.census.length === r.censusWant && r.census.every((c) => c === 'no change')],
      ['his shell history did not move', (r) => ['unmoved', 'his terminal'].includes(historyHeld(r.history))],
      ['no tortie: registration: no protocol client call in either main and none in this run', (r) => r.protocolCalls === 0 && r.spawnLeaks === 0]
    ]
  }
};

// PHASE 382: the F arms' graders (build/p378/p382-files.mjs), merged in so one self-test, one --list-graders and one
// report read them all.
for (const [id, g] of Object.entries(GRADERS_P382)) GRADERS[id] = g;
// PHASE 382.2: FV, the parent on the very same world, merged the same way.
for (const [id, g] of Object.entries(GRADERS_P3822)) GRADERS[id] = g;

/** An object holding exactly `keys`, no more and no fewer. */
const holdsExactly = (o, keys) => o !== null && typeof o === 'object' && !Array.isArray(o) && J(Object.keys(o).sort()) === J([...keys].sort());
/**
 * A presentation that REACHED his door: a status the door wrote, or a socket the door took through TLS and
 * then cut (status 0 with `handshook`: the door refuses a socket with no certificate after the handshake,
 * door/listener.ts `no-certificate`). A path that never handshook (a relay down, a door gone) or a door that
 * showed another key reached nothing, so its 0 is no refusal (the probe review: `isStatus(0)` read as one).
 */
const answered = (a) => (Number.isInteger(a?.status) && a.status > 0) || (a?.status === 0 && a?.handshook === true && typeof a?.error === 'string' && !/pinned/.test(a.error));
/** The four roots the secret search walks: both profiles and both HOMEs. */
export const SEARCH_ROOTS = 4;

/**
 * When an arm's reading cannot be graded: what is missing, or null.
 *
 * THE PROBE REVIEW (before any verifier read a run of this file) added the
 * LIVENESS readings each zero rests on, so a recorder that recorded nothing is
 * UNREADABLE and never a pass: the parent is the parent (PA, H0: its window
 * has no sharing bridge); his confirmShare counter counted the press itself
 * (SH); the joining Mac's preload recorded its own control lookup, connection
 * and request (LK) and, at R0, its own /pair and a read asked of it (R0); the
 * owner's rows were tmux's own capture (RD, `via`); the door offered a message
 * before the pane was held to drawing its line (LV); a presentation came back
 * over HTTP (J2, CX); the file search found its control in each of the four
 * roots and `ps -E` showed the run's own control variable (SEC); tmux answered
 * about the sockets and both mains' recorders were read (RUN).
 */
export const UNREADABLE_WHEN = {
  PA: (r) => (!worldWhole(r.ids) ? 'a session of the world is missing' : r.addedReady === false ? "a session Phase 380 adds (Codex's hello or a key recorder's ready line) never came, so the world is not whole" : r.sharingBridge !== false ? 'this launch drew the sharing bridge (or was never asked), so it is not the parent' : r.screen?.capture === null || r.screen?.capture === undefined ? "this file's own capture-pane of the shell was not read" : r.keys?.capture === null ? "the shell's pane was not read after the keys write" : null),
  H0: (r) =>
    r.parent === null || r.parent === undefined || r.parent.reads === undefined
      ? "PA's answers were never recorded, so there is nothing to compare with"
      : r.parent.sharingBridge !== false
        ? 'the launch recorded as the parent drew the sharing bridge (or was never asked), so it is not the parent and equal would say nothing'
        : !holdsExactly(r.parent.reads, READ_KEYS)
          ? "the parent's reads are not the five this run asks, so there is nothing whole to compare with"
          : !holdsExactly(r.parent.unknown, UNKNOWN_ENTRIES.map(([k]) => k))
            ? "the parent's answers for an id nobody has were not all recorded"
            : typeof r.parent.keys?.body !== 'string' || typeof r.parent.keys?.write !== 'string'
              ? "the parent's keys answer was not recorded"
              : r.screen?.capture === null || r.screen?.capture === undefined
                ? "this file's own capture-pane of the shell was not read"
                : r.atLaunch === null || r.atLaunch === undefined
                  ? 'the status was never read at launch'
                  : null,
  // PHASE 380. E0's premise is 0.121.0 itself: the launch has the Orchestrator bridge (0.119.0 or later) and opened
  // the store PA left with no press, or its numbers are not the released build's.
  E0: (r) => (r.parentIsParent !== true ? 'the launch recorded as 0.121.0 has no Orchestrator bridge, or drew an every-agent line, so it is not 0.121.0' : r.before?.confirmState !== 'confirmed' || r.before?.state !== 'listening' ? "0.121.0 did not open the store PA left, confirmed and listening, with no press, so what it shares is not this run's baseline" : r.line === null || r.line === undefined ? "0.121.0's share line was never read" : !Array.isArray(r.names) ? 'the 0.121.0 Mac never listed its tab' : null),
  // PHASE 380.1: S0's premise is 0.122.0 itself: the Orchestrator bridge, and a Sessions draft saying agent sessions
  // (0.121.0's says Claude Code's, HEAD's agent and shell sessions).
  S0: (r) => (r.parentIsParent !== true ? "the launch recorded as 0.122.0 has no Orchestrator bridge, or its draft does not say 0.122.0's agent sessions, so it is not 0.122.0" : r.before === null || r.before === undefined ? "0.122.0's door was never read at launch" : r.line === null || r.line === undefined ? "0.122.0's share line was never read" : !Array.isArray(r.names) ? 'the 0.122.0 Mac never listed its tab' : r.doorAgents === null || r.doorAgents === undefined ? "the 0.122.0 Mac's preload recorded no sessions answer from his door" : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : null),
  // PHASE 380.1: moved to S0's hash and lines, with the 0.122.0 Mac read beside the 0.121.0 one.
  E1: (r) => (r.s0 === null || r.s0 === undefined || typeof r.s0.hash !== 'string' ? "S0's hash and lines were never recorded, so there is nothing to hold HEAD's to" : !Array.isArray(r.names) ? 'the 0.121.0 Mac never listed its tab under HEAD' : r.doorRows === null || r.doorRows === undefined ? "the 0.121.0 Mac's preload recorded no sessions answer from his door, so what the door told it is not known" : !Array.isArray(r.names1) ? 'the 0.122.0 Mac never listed its tab under HEAD' : r.doorRows1 === null || r.doorRows1 === undefined ? "the 0.122.0 Mac's preload recorded no sessions answer from his door" : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : r.settings === null || r.settings === undefined || r.settings.read !== true ? "Settings, Shared Projects was never read" : r.phoneReads === null || r.phoneReads === undefined ? "the phone's reads were not recorded" : null),
  DS: (r) => (r.head === null || r.head === undefined ? 'HEAD never joined an every-agent-and-shell Mac, so there is nothing to downgrade over' : r.before === null || r.before === undefined ? "0.122.0's door was never read before the Allow" : r.refused === null || r.refused === undefined ? 'the every-agent-and-shell Mac never asked his door' : r.refused.reached !== true ? "the every-agent-and-shell Mac's ask never reached his door's relay, so a refusal cannot be told from a path that broke" : r.parentReads === null || r.parentReads === undefined || r.parentReads.read !== true ? "0.122.0's own reading of the store was never read" : !Array.isArray(r.joiner1Names) ? 'the 0.122.0 Mac never listed its tab under the downgraded door' : !Array.isArray(r.joiner0Names) ? 'the 0.121.0 Mac never listed its tab under the downgraded door' : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : null),
  DG: (r) => (r.head === null || r.head === undefined ? 'HEAD never joined an every-agent Mac, so there is nothing to downgrade over' : r.before === null || r.before === undefined ? "0.121.0's door was never read before the Allow" : r.refused === null || r.refused === undefined ? 'the every-agent Mac never asked his door' : r.refused.reached !== true ? "the every-agent Mac's ask never reached his door's relay, so a refusal cannot be told from a path that broke" : r.parentReads === null || r.parentReads === undefined || r.parentReads.read !== true ? "0.121.0's own reading of the store was never read" : !Array.isArray(r.joiner0Names) ? 'the 0.121.0 Mac never listed its tab under the downgraded door' : null),
  SH: (r) => (r.link === null || r.link === undefined ? 'no link was read from the sheet' : !Array.isArray(r.invites) ? "sharing:status was never read" : r.door?.after === null || r.door?.after === undefined ? 'the door was not read after the press' : r.confirmCounterLive !== true ? "his confirmShare counter did not count the press that made the link, so its 0 after Return says nothing" : null),
  LK: (r) => (r.net === null || r.net === undefined ? "the joining Mac's preload recorded nothing, so what main sent is not known" : r.hooksLive !== true ? "the joining Mac's preload did not record its own control lookup, connection and request, so its zeros say nothing" : !isStatus(r.relayConns) ? "the relay's count was not read" : r.cold === null || r.cold === undefined ? 'the cold arrival was not read' : null),
  JN: (r) => (r.pairs === null || r.pairs === undefined ? "his request counters were not installed, so the /pair count is not known" : r.shape === null || r.shape === undefined ? 'his store was not read before and after' : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : r.ownerMarks === null || r.ownerMarks === undefined ? "the owner's own marks were never read, so the joiner's have nothing to equal" : r.doorAgents === null || r.doorAgents === undefined ? "the joining Mac's preload recorded no sessions answer from his door" : r.settings === null || r.settings === undefined ? 'Settings, Shared Projects was never read' : null),
  RD: (r) =>
    r.screens === null || r.screens === undefined
      ? "the joining Mac's terminal was never found"
      : !holdsExactly(r.screens, ['rec', 'idle', 'ask', 'alt'])
        ? 'not every screen of the four was read'
        : !Object.values(r.screens).every((s) => Array.isArray(s?.owner))
          ? "this file's own capture-pane was not read for every screen"
          : !Object.values(r.screens).every((s) => s?.via === 'capture-pane')
            ? "a screen's owner rows were not tmux's own capture-pane of the owner's pane, so equal says nothing"
            : r.scroll === null || r.scroll === undefined
              ? "the joining Mac's rows were never read while it scrolled"
              : r.scroll.via !== 'capture-pane' || !(r.scroll.history > 0)
                ? "the owner's history was not read by tmux's own capture-pane, so where the page sits is not known"
                : r.world === null || r.world === undefined || !Array.isArray(r.launchable)
                  ? "the world or the registry's launchable rows were not recorded"
                  : r.agentScreens === null || r.agentScreens === undefined || !Object.values(r.agentScreens).every((s) => Array.isArray(s?.owner) && s?.via === 'capture-pane')
                    ? "an agent's screen was not read by tmux's own capture-pane of the owner's pane"
                    : r.shellPrint?.printed !== true
                      ? "the rows were never printed into the P1 shell's terminal, so its screen is only its prompt (the fix round)"
                      : null,
  R0: (r) => (r.focused !== true ? 'the keys could not be sent to the read pane (its terminal never took the focus)' : r.owner?.live !== true ? "his request counter counted nothing, so its 0 says nothing" : r.joiner?.httpLive !== true ? "the joining Mac's preload recorded none of its own requests, not even its /pair, so its 0 write requests say nothing" : r.joiner?.ipcLive !== true ? "the joining Mac's invoke recorder did not count a read asked of it, so its 0 write calls say nothing" : r.recorderBytes === null || r.recorderBytes === undefined ? "the key recorder's log was not read" : null),
  LV: (r) => (r.shell === null || r.shell === undefined ? "the P1 shell's reading was never taken" : r.shell.focused !== true ? "the P1 shell's terminal never took the focus, so its key and paste were never sent" : r.shell.captured !== true ? "this file's own capture-pane of the P1 shell was not read" : r.raise === null || r.raise === undefined ? 'the raise was never asked' : r.keys === null || r.keys === undefined ? "the key recorder's log was not read" : r.say?.offered !== true ? "the door was never seen offering a message at the stand-in's prompt, so whether the pane drew its line says nothing" : r.choose?.offered === false ? 'the door never offered the question, so its press could not be sent' : r.matrix === null || r.matrix === undefined || !Array.isArray(r.launchable) ? "the agents' logs were never read" : r.offers === null || r.offers === undefined || r.gemini === null || r.gemini === undefined ? "the door's offers for Codex and Gemini were never read" : r.gemini.focused !== true ? "Gemini's terminal never took the focus, so its digit was never sent" : null),
  LW: (r) => (!(r.landedBefore > 0) ? 'no key landed before the lowering, so a refusal after it says nothing' : r.firstAfter === null || r.firstAfter === undefined ? 'no write was sent after the lowering' : null),
  J2: (r) => (r.same === null || r.same === undefined || r.forged === null || r.forged === undefined ? 'a presentation was never answered' : !answered(r.same) || !answered(r.forged) ? 'a presentation never reached his door (no HTTP answer and no handshake), so a refusal cannot be told from a path that broke' : r.before === null || r.before === undefined ? 'his record was not read before' : null),
  CX: (r) => (r.second === null || r.second === undefined || r.third === null || r.third === undefined ? 'a Share was never made' : !answered(r.second.presented) || !answered(r.third.presented) ? 'a presentation never reached his door (no HTTP answer and no handshake), so a refusal cannot be told from a path that broke' : null),
  RM: (r) => (r.strip === null || r.strip === undefined ? "the joining Mac's strip was never read" : null),
  PH: (r) => (r.h0 === null || r.h0 === undefined ? "H0's reads were never recorded" : !Array.isArray(r.points) || r.points.length < 4 ? 'fewer than four points were read' : null),
  SEC: (r) =>
    r.files?.roots !== SEARCH_ROOTS || r.files?.controls !== SEARCH_ROOTS
      ? `the file search found its planted control in ${String(r.files?.controls ?? 0)} of ${String(SEARCH_ROOTS)} roots, so it did not look everywhere it claims`
      : r.files?.skipped !== 0
        ? `the file search could not read ${String(r.files?.skipped ?? 'some')} file(s), so a secret in them would not be seen`
        : !(r.ps?.processes > 0) || !(r.ps?.controls > 0)
          ? "`ps -E` showed no process of the run carrying the run's own control variable, so a secret in an environment would not be seen"
          : r.ipc?.owner?.whole !== true || r.ipc?.joiner?.whole !== true
            ? 'an invoke answer went unrecorded (over the cap or never installed)'
            : !(r.secrets > 0)
              ? 'no secret was minted'
              : null,
  // PHASE 381. Each premise read before any clause, so a recorder that recorded nothing is never a pass.
  J0: (r) => (r.fixture !== true ? "build/p381/fixtures/parent-joiner-phone.json is not the parent's record (missing, unparsed or another sha256)" : r.exit === null || r.exit === undefined ? 'the recorder never ran' : null),
  JP: (r) => (r.parentIsParent !== true ? 'the launch recorded as 0.123.0 holds phone-shares.ts or lacks the sharing client, so it is not the parent' : r.paired !== true ? "the phone never paired with the 0.123.0 joining Mac's door, so its reads say nothing" : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : r.reads === null || r.reads === undefined || r.word === null || r.word === undefined ? "the phone's reads were not recorded" : null),
  J13: (r) => (r.parent === null || r.parent === undefined ? "JP's reads were never recorded, so there is nothing to compare with" : r.atLaunch === null || r.atLaunch === undefined ? "HEAD's joining door was never read at launch" : r.reads === null || r.reads === undefined ? "HEAD's plain reads were not recorded" : null),
  JL: (r) => (r.parent === null || r.parent === undefined ? "JP's reads were never recorded, so the joiner's own part has nothing to equal" : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : r.word === null || r.word === undefined ? 'the word was never asked' : null),
  JR: (r) => (r.screens === null || r.screens === undefined ? "no joined row's Terminal was read" : !Object.values(r.screens).every((s) => s?.via === 'capture-pane') ? "a screen's owner rows were not tmux's own capture-pane of the owner's pane, so equal says nothing" : r.counterLive !== true ? "his request counter counted no relayed screen read, so its 0 writes say nothing" : r.recorderLive !== true ? "the key recorder's log was not read" : r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : null),
  JW: (r) => (r.raise === null || r.raise === undefined ? 'the raise was never asked' : r.say?.offered !== true ? "the joining Mac's door never offered a message on Claude Code's stand-in, so a say could not be sent" : r.choose?.offered !== true ? "the joining Mac's door never offered the stand-in's question, so its press could not be sent" : r.keys === null || r.keys === undefined || r.paste === null || r.paste === undefined ? "the agents' logs were never read" : r.shell === null || r.shell === undefined || r.shell.captured !== true ? "this file's own capture-pane of the P1 shell was not read" : null),
  JE: (r) => (r.answers === null || r.answers === undefined ? 'no write was sent' : r.counterLive !== true ? "his request counter counted nothing, so its 0 writes say nothing" : r.logsLive !== true ? "the stand-ins' logs were not read" : null),
  JNW: (r) => (r.ref === null || r.ref === undefined ? "the parent's window was never timed, so there is no reference" : r.head === null || r.head === undefined ? "HEAD's window was never timed" : r.phone === null || r.phone === undefined ? "the phone's relayed reads were not counted" : null),
  JX: (r) => (r.world === null || r.world === undefined || !Array.isArray(r.launchable) ? "the world or the registry's launchable rows were not recorded" : r.off === null || r.off === undefined || r.off.doorOff !== true ? "the owner's door never read off, so what the phone saw says nothing" : r.closed === null || r.closed === undefined || r.closed.tabClosed !== true ? "the joiner's tab was never read closed" : r.left === null || r.left === undefined || r.left.leftJoin !== true ? 'the join was never read left' : null),
  RUN: (r) => (r.manifest?.read !== true ? `the manifest could not be read after the app was gone (${String(r.manifest?.why ?? 'no reading')})` : typeof r.history?.before !== 'string' || typeof r.history?.after !== 'string' || r.history.before.split('|').includes('none') || r.history.after.split('|').includes('none') ? `his shell history could not be read (${J(r.history ?? null)})` : historyHeld(r.history) === 'unread' ? 'his shell history moved and was not read again after the quiet wait' : !Array.isArray(r.census) ? 'the launches that name a socket never ran, so the census was not read' : !Number.isInteger(r.censusWant) ? 'the run never said how many launches name a socket' : !Array.isArray(r.installs) ? 'the installs fence was never read' : r.socketsRead !== true ? 'tmux was not reached to ask whether the scratch servers are gone' : r.protocolRead !== true ? "a main's recorder was never read, so its count of protocol calls says nothing" : null)
};
// PHASE 382: the F arms' conditions, merged in beside their graders.
for (const [id, f] of Object.entries(UNREADABLE_WHEN_P382)) UNREADABLE_WHEN[id] = f;
// PHASE 382.2: FV's, whose need (the defect shown at the parent) is asked here, before its clauses.
for (const [id, f] of Object.entries(UNREADABLE_WHEN_P3822)) UNREADABLE_WHEN[id] = f;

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

/** Phase 380's own arms (build/p380/SPEC.md §10). */
export const ARMS_OF_P380 = Object.freeze(['E0', 'E1', 'DG']);
/** The arms Phase 380 moved on purpose (§10: SH, LK, JN, RD, LV; RUN for the third copy's census and the fence). */
export const MOVED_BY_P380 = Object.freeze(['SH', 'LK', 'JN', 'RD', 'LV', 'RUN']);
/** Phase 380.1's own arms (build/p3801/SPEC.md §10.1). */
export const ARMS_OF_P3801 = Object.freeze(['S0', 'DS']);
/**
 * The arms Phase 380.1 moved on purpose (§10.1): E1, SH, JN, RD, LV and DG, and E0's count, whose world gained the
 * P2 shell. No run of Phase 380 is recorded in the tree, so what is shown moved is Phase 380's own honest reading of
 * each, kept in the fixtures as `moved3801`: every one must now read otherwise.
 */
export const MOVED_BY_P3801 = Object.freeze(['E0', 'E1', 'SH', 'JN', 'RD', 'LV', 'DG']);
/**
 * Phase 381's own arms (build/p381/SPEC.md §10.1). The spec's window arm is named JN there, which is Phase 378's
 * Join here, so it is JNW; and JO (the Orchestrator join on the phone) is not driven by this file (the owner's hub
 * is probe:p379's), so it is NOT_DRIVEN_P381 and the vitest row J15 is its proof.
 */
export const ARMS_OF_P381 = Object.freeze(['J0', 'JP', 'J13', 'JL', 'JR', 'JW', 'JE', 'JNW', 'JX']);
export const NOT_DRIVEN_P381 = Object.freeze({ JO: "not driven: an Orchestrator share needs a hub served over git, which probe:p379 sets up and this file does not; the shipping Orchestrator join's rows on the phone are held by src/main/sharing/__tests__/p381-phone-shares.test.ts row J15" });
/** Phase 381's grader fixtures, kept apart from 378's so neither file moves the other's counts. */
export const GRADER_FIXTURES_P381 = join(ROOT, 'build', 'p378', 'fixtures', 'graders-p381.json');
/** J0's parent record (build/p381/SPEC.md §2.2), the spec step's byte copy. */
export const J0_FIXTURE = join(ROOT, 'build', 'p381', 'fixtures', 'parent-joiner-phone.json');
export const J0_RECORDER = join(ROOT, 'build', 'p381', 'joiner-phone-at.mts');
/** Phase 382's grader fixtures, kept apart from 378's and 381's so none moves another's counts. */
export const GRADER_FIXTURES_P382 = join(ROOT, 'build', 'p378', 'fixtures', 'graders-p382.json');
/** Phase 382.2's: FV's readings, FF's new clauses broken, and moved3822 (FF as the parent reads it). */
export const GRADER_FIXTURES_P3822 = join(ROOT, 'build', 'p378', 'fixtures', 'graders-p3822.json');
/** F0's parent record (build/p382/SPEC.md §2.2), the spec step's byte copy, and its recorder. */
export const F0_FIXTURE = join(ROOT, 'build', 'p382', 'fixtures', 'parent-files.json');
export const F0_RECORDER = join(ROOT, 'build', 'p382', 'files-at.mts');
/** J0's reading from a run of the recorder: its exit, its stable form and stderr, against the fixture. */
export function j0ReadingOf({ exit, stableText, stderr, fixtureText }) {
  const fixture = typeof fixtureText === 'string' && sha(fixtureText) === J0_FIXTURE_SHA ? parsedOrNull(fixtureText) : null;
  const stable = typeof stableText === 'string' ? parsedOrNull(stableText) : null;
  const line = /^same: (\d+) entries, sha256 ([0-9a-f]{64})$/m.exec(String(stderr ?? ''));
  return {
    fixture: fixture !== null && Array.isArray(fixture.same),
    exit: Number.isInteger(exit) ? exit : null,
    stable: stable !== null && Array.isArray(stable.same),
    sameCount: Array.isArray(stable?.same) ? stable.same.length : null,
    deepEqual: fixture !== null && Array.isArray(stable?.same) && J(stable.same) === J(fixture.same),
    sameLine: line === null ? null : line[2],
    lineCount: line === null ? null : Number(line[1])
  };
}
export const GRADER_FIXTURES = join(ROOT, 'build', 'p378', 'fixtures', 'graders.json');
/** The probe review's recorded readings and the cases written over them (the fourth app run's own readings). */
export const REVIEW_FIXTURES = join(ROOT, 'build', 'p378', 'fixtures', 'review.json');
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
/** Apply a broken fixture's ops to a copy of the honest reading: `set`, `push`, `delete`. */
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
      // The probe review's recorded cases: one part of the reading copied over another (a parent's reads
      // that are HEAD's own; a point read again).
      const from = at(reading, op.copy);
      const { o, k } = at(reading, op.to);
      o[k] = structuredClone(from.o[from.k]);
    } else throw new Error(`an op this reader does not know: ${J(op)}`);
  }
  return reading;
}
/** `$PA.reads`, `$PA.unknown` and `$H0.reads` placeholders resolved against the honest readings. */
function resolveRefs(reading, honest) {
  const walk = (v) => {
    if (v === '$PA.reads') return structuredClone(honest.PA.reads);
    if (v === '$PA.unknown') return structuredClone(honest.PA.unknown);
    if (v === '$H0.reads') return structuredClone(honest.H0.reads);
    if (Array.isArray(v)) return v.map(walk);
    if (v !== null && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(reading);
}

function graderSelfTest() {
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
  let recordedCases = 0;
  // PHASE 382: its own fixtures file too, read beside 378's and 381's and merged the same way.
  let fixtures382 = null;
  try {
    fixtures382 = JSON.parse(readFileSync(GRADER_FIXTURES_P382, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES_P382.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  // PHASE 382.2: its own fixtures file (FV's honest and broken readings, FF's new clauses broken, and moved3822).
  let fixtures3822 = null;
  try {
    fixtures3822 = JSON.parse(readFileSync(GRADER_FIXTURES_P3822, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES_P3822.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  // PHASE 381: its own fixtures file, read beside 378's and merged into one set of honest and broken readings.
  let fixtures381 = null;
  try {
    fixtures381 = JSON.parse(readFileSync(GRADER_FIXTURES_P381, 'utf8'));
  } catch (err) {
    say(false, `${GRADER_FIXTURES_P381.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
  }
  if (fixtures !== null) {
    const honest = {};
    for (const [id, v] of Object.entries(fixtures.honest ?? {})) honest[id] = v;
    for (const id of ['PA', 'H0', ...Object.keys(honest).filter((x) => x !== 'PA' && x !== 'H0')]) if (honest[id] !== undefined) honest[id] = resolveRefs(honest[id], honest);
    const broken = Array.isArray(fixtures.broken) ? [...fixtures.broken] : [];
    say(Object.keys(honest).length + broken.length === fixtures.readings, `the fixtures hold ${String(Object.keys(honest).length + broken.length)} readings, as their own count says (${String(fixtures.readings)})`);
    if (fixtures381 !== null) {
      const h381 = fixtures381.honest ?? {};
      const b381 = Array.isArray(fixtures381.broken) ? fixtures381.broken : [];
      say(Object.keys(h381).length + b381.length === fixtures381.readings, `the Phase 381 fixtures hold ${String(Object.keys(h381).length + b381.length)} readings, as their own count says (${String(fixtures381.readings)})`);
      say(J(Object.keys(h381).sort()) === J([...ARMS_OF_P381].sort()) && Object.keys(h381).every((id) => honest[id] === undefined), `the Phase 381 fixtures hold one honest reading per Phase 381 arm, and none of 378's (${J(Object.keys(h381))})`);
      for (const [id, v] of Object.entries(h381)) honest[id] = v;
      broken.push(...b381);
    }
    if (fixtures382 !== null) {
      const h382 = fixtures382.honest ?? {};
      const b382 = Array.isArray(fixtures382.broken) ? fixtures382.broken : [];
      say(Object.keys(h382).length + b382.length === fixtures382.readings, `the Phase 382 fixtures hold ${String(Object.keys(h382).length + b382.length)} readings, as their own count says (${String(fixtures382.readings)})`);
      say(J(Object.keys(h382).sort()) === J([...ARMS_OF_P382].sort()) && Object.keys(h382).every((id) => honest[id] === undefined), `the Phase 382 fixtures hold one honest reading per Phase 382 arm, and none of 378's or 381's (${J(Object.keys(h382))})`);
      for (const [id, v] of Object.entries(h382)) honest[id] = v;
      broken.push(...b382);
      // THE THIRD ROUND: the relay knows a files line by the ALPN protocol its ClientHello names, read where it is declared.
      const alpn = /export const SHARE_FILES_ALPN = '([^']+)';/.exec(readFileSync(join(ROOT, 'src', 'main', 'pocket', 'door', 'limits.ts'), 'utf8'));
      say(alpn !== null && alpn[1] === FILES_ALPN, `the relay's files line protocol is the door's SHARE_FILES_ALPN (${alpn === null ? 'not found' : alpn[1]} against ${FILES_ALPN})`);
      // And the relay's peak count, driven: three window lines and a files line overlapping, then one more after they close.
      const peak = peakOpenOf([{ at: 0, closedAt: 50 }, { at: 10, closedAt: null }, { at: 20, closedAt: 90 }, { at: 30, closedAt: 40 }, { at: 60, closedAt: null }], 0, 100);
      say(peak === 4, `the relay's peak of open connections reads 4 over a made-up window (${String(peak)})`);
      // And its two-pane window, driven: two panes held from the start, a read asked inside counted, one asked before not.
      const w = twoPaneWindow([{ id: 'a', began: 0, end: null }, { id: 'b', began: 0, end: 5_000 }], [{ began: 100 }, { began: 1_500 }, { began: 8_000 }], 1_000, 9_000, 2_500);
      const w1 = twoPaneWindow([{ id: 'a', began: 0, end: null }], [{ began: 1_500 }], 1_000, 9_000, 2_500);
      say(w.panesAtStart === 2 && w.twoMs === 6_500 && w.heldFiles === 1 && w1.panesAtStart === 1 && w1.twoMs === 0 && w1.heldFiles === 0, `FK's two-pane window reads two panes for 6,500 ms with one read asked inside, and none with one pane (${J([w, w1])})`);
    }
    if (fixtures3822 !== null) {
      const h3822 = fixtures3822.honest ?? {};
      const b3822 = Array.isArray(fixtures3822.broken) ? fixtures3822.broken : [];
      say(Object.keys(h3822).length + b3822.length === fixtures3822.readings, `the Phase 382.2 fixtures hold ${String(Object.keys(h3822).length + b3822.length)} readings, as their own count says (${String(fixtures3822.readings)})`);
      say(J(Object.keys(h3822).sort()) === J([...ARMS_OF_P3822].sort()) && Object.keys(h3822).every((id) => honest[id] === undefined), `the Phase 382.2 fixtures hold one honest reading per Phase 382.2 arm, and none of another phase's (${J(Object.keys(h3822))})`);
      for (const [id, v] of Object.entries(h3822)) honest[id] = v;
      broken.push(...b3822);
    }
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
  }
  // THE PROBE REVIEW'S RECORDED READINGS (build/p378/fixtures/review.json): the integrator's fourth app run
  // of 2026-12-02, verbatim but for made-up paths, and the cases written over it, each graded here. PHASE 380
  // moved six arms on purpose (MOVED_BY_P380): that run's whole reading of each must now NOT pass, which is the
  // move shown, and the cases written over those six are 378's expectations and are retired, not graded.
  {
    let review = null;
    try {
      review = JSON.parse(readFileSync(REVIEW_FIXTURES, 'utf8'));
    } catch (err) {
      say(false, `${REVIEW_FIXTURES.slice(ROOT.length + 1)} does not read: ${String(err?.message ?? err)}`);
    }
    if (review !== null) {
      const list = Array.isArray(review.list) ? review.list : [];
      recordedCases = list.length;
      say(list.length === review.cases && list.length > 0, `the recorded cases are ${String(list.length)}, as their own count says (${String(review.cases)})`);
      const of378 = Object.keys(GRADERS).filter((id) => !ARMS_OF_P380.includes(id) && !ARMS_OF_P3801.includes(id) && !ARMS_OF_P381.includes(id) && !ARMS_OF_P382.includes(id) && !ARMS_OF_P3822.includes(id));
      say(J(Object.keys(review.recorded ?? {}).sort()) === J([...of378].sort()), "the recorded run holds one reading per grader of Phase 378's (Phase 380's own arms came after it)");
      const seen = new Map(of378.filter((id) => !MOVED_BY_P380.includes(id)).map((id) => [id, new Set()]));
      let retired = 0;
      for (const c of list) {
        if (GRADERS[c.arm] === undefined || review.recorded?.[c.arm] === undefined) {
          say(false, `the recorded case "${String(c.name)}" names ${J(c.arm)}, which is no arm with a recorded reading`);
          continue;
        }
        if (MOVED_BY_P380.includes(c.arm)) {
          retired += 1;
          continue;
        }
        const unknown = (c.mustFail ?? []).filter((name) => !GRADERS[c.arm].clauses.some(([cl]) => cl === name));
        if (unknown.length > 0) {
          say(false, `${c.arm} (recorded) "${c.name}" names ${J(unknown)}, which no clause of its grader is`);
          continue;
        }
        let v;
        try {
          v = verdictOf(c.arm, applyOps(structuredClone(review.recorded[c.arm]), c.ops ?? []));
        } catch (err) {
          say(false, `${c.arm} (recorded) "${c.name}" could not be applied: ${String(err?.message ?? err)}`);
          continue;
        }
        const want = J([...(c.mustFail ?? [])].sort());
        const got = J([...v.failed].sort());
        const right = c.expect === 'fail' ? v.state === 'fail' && want === got : v.state === c.expect;
        say(right, `${c.arm} (recorded) answers ${String(c.expect).toUpperCase()}${c.expect === 'fail' ? ` on exactly ${want}` : ''} for: ${c.name}${right ? '' : ` (it read ${v.state}: ${got} ${v.why ?? ''})`}`);
        if (right) seen.get(c.arm).add(c.expect);
      }
      for (const [id, states] of seen) say(states.has('pass') && (states.has('fail') || states.has('unreadable')), `${id} (recorded): a whole reading of the run passes, and a broken one does not`);
      // The cases that read the recorded run as passing, each with its own ops (the run's reading made whole as the
      // probe review wrote it): every one must now read otherwise, or the arm did not move.
      for (const id of MOVED_BY_P380) {
        const passing = list.filter((c) => c.arm === id && c.expect === 'pass');
        const states = passing.map((c) => {
          try {
            return verdictOf(id, applyOps(structuredClone(review.recorded[id]), c.ops ?? []));
          } catch (err) {
            return { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
          }
        });
        say(passing.length > 0 && states.every((v) => v.state !== 'pass'), `${id} (recorded): Phase 378's passing reading no longer passes, because Phase 380 moved this arm on purpose (${states.map((v) => `${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`}`).join('; ') || 'no passing case'})`);
      }
      say(retired > 0 && retired === list.filter((c) => MOVED_BY_P380.includes(c.arm)).length, `the ${String(retired)} recorded cases over the six moved arms are retired, every one`);
      recordedCases -= retired;
    }
  }
  // PHASE 380.1: Phase 380's own honest readings of the arms this phase moved, each of which must now NOT pass.
  {
    const moved = fixtures?.moved3801 ?? null;
    say(moved !== null && typeof moved === 'object' && J(Object.keys(moved).sort()) === J([...MOVED_BY_P3801].sort()), `the fixtures hold Phase 380's honest reading of each arm Phase 380.1 moved (${J(Object.keys(moved ?? {}))})`);
    for (const id of MOVED_BY_P3801) {
      let v;
      try {
        v = verdictOf(id, resolveRefs(structuredClone(moved?.[id] ?? null), fixtures?.honest ?? {}));
      } catch (err) {
        v = { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
      }
      say(moved?.[id] !== undefined && v.state !== 'pass', `${id} (Phase 380's reading): no longer passes, because Phase 380.1 moved this arm on purpose (${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`})`);
    }
  }
  // PHASE 382: the honest reading of SH before this phase (Phase 381's, a link made with no box), which must now NOT
  // pass: the box is on by default, so HEAD's line names files and history and the sheet holds six words more.
  {
    const moved = fixtures382?.moved382 ?? null;
    say(moved !== null && typeof moved === 'object' && J(Object.keys(moved).sort()) === J([...MOVED_BY_P382].sort()), `the Phase 382 fixtures hold the reading before it of each arm Phase 382 moved (${J(Object.keys(moved ?? {}))})`);
    for (const id of MOVED_BY_P382) {
      let v;
      try {
        v = verdictOf(id, structuredClone(moved?.[id] ?? null));
      } catch (err) {
        v = { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
      }
      say(moved?.[id] !== undefined && v.state === 'fail' && v.failed.length > 0, `${id} (the reading before Phase 382): no longer passes, because Phase 382 moved this arm on purpose (${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`})`);
    }
  }
  // PHASE 382.2: FF as the parent reads it (every file in Diff, the clean ones No changes), which must now NOT pass:
  // this phase moves FF on purpose. And this file's own readers of a landing and of a manifest, driven.
  {
    const moved = fixtures3822?.moved3822 ?? null;
    say(moved !== null && typeof moved === 'object' && J(Object.keys(moved).sort()) === J([...MOVED_BY_P3822].sort()), `the Phase 382.2 fixtures hold the parent's reading of each arm Phase 382.2 moved (${J(Object.keys(moved ?? {}))})`);
    for (const id of MOVED_BY_P3822) {
      let v;
      try {
        v = verdictOf(id, structuredClone(moved?.[id] ?? null));
      } catch (err) {
        v = { state: 'unreadable', failed: [], why: String(err?.message ?? err) };
      }
      say(moved?.[id] !== undefined && v.state === 'fail' && v.failed.length > 0, `${id} (the parent's reading): no longer passes, because Phase 382.2 moved this arm on purpose (${v.state}${v.state === 'fail' ? ` on ${J(v.failed)}` : `: ${String(v.why)}`})`);
    }
    // drawsLines: Monaco's no-break spaces and its whitespace glyphs read as the file's own spaces; a line missing fails.
    say(drawsLines('p382 a x1\np382 a second line', 'p382 a x1\np382 a second line\n') && !drawsLines('p382 a x1', 'p382 a x1\np382 a second line\n') && !drawsLines('', 'x') && !drawsLines('x', ''), 'drawsLines finds every line of a file in what Monaco drew, spaces aside, and refuses a line missing, nothing drawn and nothing wanted');
    // faceSettled waits through the skeleton and the Preview empty state, and stops on a state, a diff, a picture, text.
    const f0 = { panel: true, state: null, skeleton: false, diff: false, picture: false, markdown: false, markdownText: '', monaco: false, monacoText: '' };
    say(!faceSettled({ ...f0, skeleton: true }) && !faceSettled({ ...f0, state: { title: EMPTY_TITLE, body: '' } }) && !faceSettled(f0) && !faceSettled({ panel: false }) && faceSettled({ ...f0, state: { title: 'No changes', body: '' }, noChanges: true }) && faceSettled({ ...f0, diff: true }) && faceSettled({ ...f0, picture: true }) && faceSettled({ ...f0, markdown: true, markdownText: GUIDE_HEADING }) && faceSettled({ ...f0, monaco: true, monacoText: 'a' }), 'faceSettled waits through the skeleton, the Preview empty state and an empty editor, and stops on a state, a diff, a picture, markdown or text');
    const a = landingOf({ path: 'src/a.txt', opened: true, mode: 'file', face: { ...f0, monaco: true, monacoText: 'p382 a' }, wantText: 'p382 a\n' });
    const g = landingOf({ path: GUIDE_PATH, opened: true, mode: 'preview', face: { ...f0, markdown: true, markdownText: `${GUIDE_HEADING}\nA clean page` }, heading: GUIDE_HEADING });
    const e = landingOf({ path: GUIDE_PATH, opened: true, mode: 'preview', face: { ...f0, markdown: true, markdownText: 'This file is empty.', state: { title: EMPTY_TITLE, body: '' } }, heading: GUIDE_HEADING, emptySeen: true });
    say(a.drawsOwner === true && a.face === 'text' && g.mdHeading === true && g.face === 'markdown' && e.mdHeading === false && e.emptySeen === true && faceWord({ ...f0, state: { title: 'No changes', body: '' }, noChanges: true }) === 'No changes' && !J([a, g, e]).includes('p382 a'), 'landingOf keeps booleans and words, never the drawn text: the owner\'s bytes drawn, the heading rendered, the empty state seen');
    say(GUIDE_TEXT.startsWith(`# ${GUIDE_HEADING}\n`) && !/\]\(|!\[|<img|https?:/.test(GUIDE_TEXT) && binaryNoteOf('img.bin') === 'img.bin is a binary file. There is no text diff to show.', "guide.md is a heading and two lines with no link and no picture, and img.bin's sentence is tab-io's binaryFileNote");
    // manifestRowsLost: an id gone, a table gone and a count that fell are each lost; a row added or moved is not.
    const m = (tables) => ({ read: true, tables, why: null });
    const mb = m({ projects: { ids: ['p1', 'p2'], count: 2 }, meta: { ids: null, count: 3 } });
    say(J(manifestRowsLost(mb, m({ projects: { ids: ['p1', 'p2', 'p3'], count: 3 }, meta: { ids: null, count: 3 } }))) === J([]) && J(manifestRowsLost(mb, m({ projects: { ids: ['p2'], count: 1 }, meta: { ids: null, count: 2 } }))) === J(['projects:p1', 'meta:count']) && J(manifestRowsLost(mb, m({ meta: { ids: null, count: 3 } }))) === J(['projects:table']) && manifestRowsLost({ read: false }, mb) === null, 'manifestRowsLost names an id gone, a table gone and a count that fell, and nothing for a row added; an unread side is null');
  }
  // PHASE 382: F0's parent record, and this file's own readings of the files truths.
  {
    let text = null;
    try {
      text = readFileSync(F0_FIXTURE, 'utf8');
    } catch {
      text = null;
    }
    const fixture = text === null ? null : parsedOrNull(text);
    say(text !== null && sha(text) === F0_FIXTURE_SHA && Array.isArray(fixture?.same) && fixture.same.length === F0_SAME_COUNT && Array.isArray(fixture?.moves) && fixture.moves.length === 56 && fixture.moves.every((m) => m.status === 404), `${F0_FIXTURE.slice(ROOT.length + 1)} is the spec step's parent record, sha256 ${F0_FIXTURE_SHA.slice(0, 8)}…, ${String(F0_SAME_COUNT)} answers in its same bucket and the box Mac's 56 asks all 404 (${text === null ? 'missing' : sha(text).slice(0, 8)})`);
    if (fixture !== null) {
      const stderr = `same: ${String(F0_SAME_COUNT)} entries, sha256 ${F0_SAME_SHA}\nmoves: 56 entries\n`;
      const whole = f0ReadingOf({ exit: 0, stableText: text, stderr, fixtureText: text });
      const one = structuredClone(fixture);
      one.same[0].status = 999;
      const moved = f0ReadingOf({ exit: 0, stableText: J(one), stderr, fixtureText: text });
      const other = f0ReadingOf({ exit: 0, stableText: text, stderr, fixtureText: `${text} ` });
      say(verdictOf('F0', whole).state === 'pass' && verdictOf('F0', moved).state === 'fail' && J(verdictOf('F0', moved).failed) === J(["its same bucket deep-equals the parent record's"]) && verdictOf('F0', other).state === 'unreadable' && whole.moves200 === 0, "f0ReadingOf reads the recorder's stable form and stderr against the parent's record: whole passes, one answer moved fails on the deep-equal alone, another fixture is unreadable");
    }
    const shown = ['README.md', 'src/a.txt', 'src/\u202ebad.txt', 'nested/', 'deep/a/b/c/leaf.txt', 'build/keep.txt', 'link-out'];
    say(J(treeTruth(shown, '')) === J(['README.md', 'build/', 'deep/', 'link-out', 'nested/', 'src/']) && J(treeTruth(shown, 'src/')) === J(['src/a.txt']) && J(treeTruth(shown, 'deep/')) === J(['deep/a/']), "treeTruth names a root's and a folder's direct rows as the tree does (a folder ends in /, a nested repository is a folder) and never a name holding a bidi mark");
    say(J(depthTruth(shown, 3)) === J(['dir:build', 'dir:deep', 'dir:deep/a', 'dir:deep/a/b', 'dir:nested', 'dir:src', 'file:README.md', 'file:build/keep.txt', 'file:link-out', 'file:src/a.txt']), 'depthTruth answers every folder and file to a depth of three, the nested repository a folder');
    say(sameRows(['a', 'b', 'pipe'], ['b', 'a'], TREE_TOLERATED) && !sameRows(['a'], ['a', 'b']) && !sameRows(['a', 'x'], ['a']) && !sameRows(null, []), 'sameRows compares as sets, the tolerated names left out of both, and refuses a row missing or added');
    say(pct([5, 1, 3, 2, 4], 50) === 3 && pct([], 50) === null, 'pct is the nearest rank');
    const wire = [{ at: 5, path: '/v1/tree', status: 404 }, { at: 6, path: '/v1/file', status: 200 }, { at: 1, path: '/v1/tree', status: 200 }, { at: 7, path: '/v1/sessions', status: 200 }];
    say(J(wireCountsOf(wire, 5)) === J({ files200: 1, files404: 1, other: 0 }), "wireCountsOf counts the files door's answers since a moment, and nothing else");
    say(holdsNeedle(Buffer.from('xx p382abc yy'), 'p382abc') && holdsNeedle(Buffer.from('xx p382abc yy', 'utf16le'), 'p382abc') && !holdsNeedle(Buffer.from('p382ab'), 'p382abc'), 'holdsNeedle finds a needle as UTF-8 and as UTF-16LE');
    const endAt = new Date(2026, 11, 3, 16, 2, 0, 0).getTime();
    say(shareLineOf('p1', '/Users/someone/p1', endAt, 'shell', true) === `Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions, ${FILES_WORDS} of p1 (/Users/someone/p1).` && wordsOf(shareLineOf('p1', '/Users/someone/p1', endAt, 'shell', true)) === 22, "shareLineOf reads Phase 382's line (D4): the sessions, then files and history, three words more");
    say(bandOf('mac') === 'Read only. These files are on mac.' && FILES_BOX_LABEL === 'Files and history', "§5's band and the box's label, as the spec writes them");
  }
  // The recording row P1 is held to.
  {
    let text = null;
    try {
      text = readFileSync(PARENT_PHONE);
    } catch {
      text = null;
    }
    say(text !== null && sha(text) === PARENT_PHONE_SHA, `${PARENT_PHONE.slice(ROOT.length + 1)} is the spec step's stable recording, sha256 ${PARENT_PHONE_SHA.slice(0, 8)}… (${text === null ? 'missing' : sha(text).slice(0, 8)})`);
  }
  // PHASE 381: J0's parent record, and this file's own readings of the phone's answers.
  {
    let text = null;
    try {
      text = readFileSync(J0_FIXTURE, 'utf8');
    } catch {
      text = null;
    }
    const fixture = text === null ? null : parsedOrNull(text);
    say(text !== null && sha(text) === J0_FIXTURE_SHA && Array.isArray(fixture?.same) && fixture.same.length === J0_SAME_COUNT, `${J0_FIXTURE.slice(ROOT.length + 1)} is the spec step's parent record, sha256 ${J0_FIXTURE_SHA.slice(0, 8)}…, ${String(J0_SAME_COUNT)} answers in its same bucket (${text === null ? 'missing' : `${sha(text).slice(0, 8)}, ${String(fixture?.same?.length ?? 'no')} answers`})`);
    if (fixture !== null) {
      const stderr = `same: 230 entries, sha256 ${J0_SAME_SHA}\nmoves: 68 entries\n`;
      const whole = j0ReadingOf({ exit: 0, stableText: text, stderr, fixtureText: text });
      const one = structuredClone(fixture);
      one.same[0].status = 999;
      const moved = j0ReadingOf({ exit: 0, stableText: J(one), stderr, fixtureText: text });
      const other = j0ReadingOf({ exit: 0, stableText: text, stderr, fixtureText: `${text} ` });
      say(verdictOf('J0', whole).state === 'pass' && verdictOf('J0', moved).state === 'fail' && J(verdictOf('J0', moved).failed) === J(["its same bucket deep-equals the parent record's"]) && verdictOf('J0', other).state === 'unreadable', "j0ReadingOf reads the recorder's stable form and stderr against the fixture: its own record passes, one moved answer fails on the deep-equal alone, and another fixture is UNREADABLE");
    }
    const row = (id, extra = {}) => ({ sessionId: id, name: `n-${id}`, group: 0, machine: null, ...extra });
    const plain = J({ asked: { show: 'all', group: 'project', sort: 'recent', agent: null, machine: null }, rows: [row('a'), row('b')], groups: [{ id: 'g1', label: 'own', machine: null, folder: null, count: 2, omitted: 0, waiting: false }] });
    const word = J({ asked: { show: 'all', group: 'project', sort: 'recent', agent: null, machine: null, with: 'shared' }, rows: [row('share:0123456789abcdef:x', { group: 0, machine: 'mac', shared: 'read' }), row('b', { group: 1 }), row('a', { group: 1 })], groups: [{ id: 'g0', label: 'p1', machine: 'mac', folder: null, count: 1, omitted: 0, waiting: false, shared: 'read' }, { id: 'g1', label: 'own', machine: null, folder: null, count: 2, omitted: 0, waiting: false }] });
    say(holdsShared(plain) === false && holdsShared(word) === true && holdsShared(J({ rows: [{ shared: 'read' }] })) === true && holdsShared(J({ asked: { with: 'shared' } })) === true && holdsShared('not json') === null, 'holdsShared finds a share: id, a shared mark and a with echo at any depth, and none in a plain answer');
    say(ownPartOf(word) === ownPartOf(plain) && ownPartOf(word.replace('"n-a"', '"n-z"')) !== ownPartOf(plain), "ownPartOf reads this Mac's own rows by their group's id, so a shared group placed first moves nothing, and a renamed own row does");
    const got = sharedRowsIn(word);
    say(got.length === 1 && got[0].group.label === 'p1' && lastKeyIs(got[0].row, 'shared', 'read') && lastKeyIs(got[0].group, 'shared', 'read') && !lastKeyIs({ shared: 'read', x: 1 }, 'shared', 'read') && sharedRowsIn(plain).length === 0, "sharedRowsIn pairs each shared row with its group, and lastKeyIs reads the mark as the LAST key only");
    say(J(sharedBlockedIn(J({ rows: [{ sessionId: 'share:a:b' }], others: [{ sessionId: 'x' }, { sessionId: 'share:c:d' }] })).map((x) => x.sessionId)) === J(['share:a:b', 'share:c:d']), "sharedBlockedIn reads blocked's rows and others");
    say(percentile([5, 1, 3, 2, 4], 50) === 3 && percentile([5, 1, 3, 2, 4], 90) === 5 && percentile([], 50) === null, 'percentile is the nearest rank');
    say(J(J_WORD_TARGETS.map(([, t]) => t)) === J(['/v1/sessions?show=all&group=project&sort=recent&with=shared', '/v1/sessions?show=active&group=project&sort=recent&with=shared', '/v1/blocked?with=shared']), "the word's targets are build 13's with `&with=shared` appended after `machine`, and blocked's one parameter (D20, D22)");
  }
  // This file's own readings.
  {
    const end = new Date(2026, 11, 3, 16, 2, 0, 0).getTime();
    say(shareLineOf('p1', '/Users/someone/p1', end) === 'Lets the first Mac that opens your link before Thu 16:02 read your Claude Code sessions of p1 (/Users/someone/p1).', "shareLineOf reads D3's line: the local day from the English table, 24-hour, the name and the folder");
    say(wordsOf(shareLineOf('p1', '/Users/someone/p1', end)) === 19 && wordsOf('  Share  p1 \n') === 2, 'wordsOf counts runs of non-space');
    say(stripRead('mac') === 'Read only. mac has not let this Mac write.' && stripGone('mac') === 'mac is not answering.' && noticeOf('A Mac', 'p1') === 'A Mac joined p1.' && wordsOf(stripRead('mac')) === 9, "§5's strips and notice, as the spec writes them (the Read only strip is nine words, the brief's ceiling)");
    const dk = createPublicKey({ key: Buffer.from('302a300506032b6570032100' + '11'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    let dx = null;
    try {
      dx = createPublicKey({ key: Buffer.from('302a300506032b656e032100' + '22'.repeat(32), 'hex'), format: 'der', type: 'spki' }).export({ type: 'spki', format: 'der' }).toString('base64url');
    } catch {
      dx = null;
    }
    const h = Buffer.from('mac.tail00000.ts.net').toString('base64url');
    const link = `tortie://join?v=3&h=${h}&p=10000&fp=${'A'.repeat(43)}&dk=${dk}&dx=${String(dx)}&ps=${'B'.repeat(22)}&n=${Buffer.from('p1').toString('base64url')}&e=1796212800000`;
    const read = joinLinkOf(link);
    say(read.ok && read.host === 'mac.tail00000.ts.net' && read.from === 'mac' && read.name === 'p1' && read.port === 10000 && read.end === 1796212800000, `joinLinkOf reads D18's grammar (${read.why})`);
    say(!joinLinkOf(link.replace('&n=', '&x=')).ok && !joinLinkOf(link.replace('p=10000', 'p=443')).ok && !joinLinkOf(link.replace('v=3&h=', 'h=')).ok && !joinLinkOf(`${link}&e=1`).ok && !joinLinkOf(link.replace(h, Buffer.from('mac.example.com').toString('base64url'))).ok, 'joinLinkOf refuses an unknown key, port 443, a missing key, a repeated key and a host outside ts.net');
    const f = secretForms('AAECAwQFBgcICQoLDA0ODw');
    say(holdsSecret(Buffer.concat([Buffer.from('x'), Buffer.from('000102030405060708090a0b0c0d0e0f', 'hex')]), [f]) && holdsSecret('…000102030405060708090A0B0C0D0E0F…', [f]) && holdsSecret('AAECAwQFBgcICQoLDA0ODw==', [f]) && !holdsSecret('AAECAwQFBgcICQoLDA0ODx', [f]), 'holdsSecret finds raw bytes, hex in either case and base64, and not a near miss');
    say(rowsEqual(['a  ', 'b', '', ''], ['a', 'b']) && !rowsEqual(['a'], ['b']) && !rowsEqual([], []) && windowAt(['x', 'a', 'b', 'c'], ['a ', 'b']) === 1 && windowAt(['a'], ['z']) === -1, 'rowsEqual and windowAt compare trimmed rows, and an empty screen is never equal');
    const bundle = ['    if (!deps2.routeServed(request.route)) return refuse2("route");', '  x();', '      return { status: 200, body: pairBody(answer3) };'].join('\n');
    const a = counterAnchors(bundle);
    say(a.req.length === 1 && a.req[0].line === 0 && a.req[0].column === 4 && a.req[0].name === 'request' && a.pair.length === 1 && a.pair[0].line === 2 && a.pair[0].column === 6 && a.pair[0].name === 'answer3', "counterAnchors finds the served-route ask and /pair's answer by text, with the bundle's own names");
    const before = { phones: [{ id: 'p', sha: 's1' }], scopedPhones: [], invites: [{ id: 'i1', project: '/p1', name: 'p1', level: 'read', routes: ['blocked'], agent: 'claude', end: 5 }], rest: 'r1' };
    const after = { phones: [{ id: 'p', sha: 's1' }], scopedPhones: [{ id: 'm', sha: 's2', pushToken: '', pushEnvironment: '', scope: { project: '/p1', level: 'read', agent: 'claude', routes: ['blocked'], invite: 'i1' } }], invites: [], rest: 'r1' };
    const okShape = fulfilShapeOf(before, after, { end: 5, folder: '/p1' });
    say(Object.values(okShape).every((x) => x === true), `fulfilShapeOf accepts D9's one shape (${J(okShape)})`);
    const wide = structuredClone(after);
    wide.scopedPhones[0].scope.level = 'read-write';
    const kept = structuredClone(after);
    kept.invites = before.invites;
    say(fulfilShapeOf(before, wide, { end: 5, folder: '/p1' }).scopeOk === false && fulfilShapeOf(before, kept, { end: 5, folder: '/p1' }).inviteGone === false, 'fulfilShapeOf refuses a join at read and write and one that keeps the invite');
    // The probe review: the rest of his store (the switch, alerts, routes, identity) moved by a join, or never read.
    const moved = structuredClone(after);
    moved.rest = 'r2';
    const unread = structuredClone(before);
    delete unread.rest;
    say(fulfilShapeOf(before, moved, { end: 5, folder: '/p1' }).othersEqual === false && fulfilShapeOf(unread, after, { end: 5, folder: '/p1' }).othersEqual === false, 'fulfilShapeOf refuses a join that moved another key of his store, and a store whose other keys were never read');
    // The probe review: the lists the clock orders compare as sets, every other list and every field as written.
    const ans = (o, extra) => J({ ...o, ...extra });
    const r1 = { sessionId: 'b', name: 'x', ageText: 'now' };
    const r2 = { sessionId: 'a', name: 'y', ageText: '1m' };
    say(
      sameButClock(ans({ others: [r1, r2], at: 1 }), ans({ others: [r2, r1], at: 2 })) &&
        sameButClock(ans({ asked: { sort: 'recent' }, rows: [r1, r2] }), ans({ asked: { sort: 'recent' }, rows: [r2, r1] })) &&
        !sameButClock(ans({ asked: { sort: 'name' }, rows: [r1, r2] }), ans({ asked: { sort: 'name' }, rows: [r2, r1] })) &&
        !sameButClock(ans({ others: [r1, r2] }), ans({ others: [r2, { ...r1, name: 'z' }] })) &&
        !sameButClock(ans({ others: [r1, r2] }), ans({ others: [r2] })) &&
        !sameButClock(ans({ groups: [{ id: 'g1' }, { id: 'g2' }], rows: [r1] }), ans({ groups: [{ id: 'g2' }, { id: 'g1' }], rows: [r1] })),
      "sameButClock compares the clock-ordered lists (blocked's, and sessions sorted by recent) as sets, and keeps every field, every other order and a row gone or added"
    );
    say(historyHeld({ before: 'a', after: 'a', quiet: null }) === 'unmoved' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'c' } }) === 'his terminal' && historyHeld({ before: 'a', after: 'b', quiet: { again: 'b' } }) === 'held' && historyHeld({ before: 'a', after: 'b', quiet: null }) === 'unread', 'historyHeld: unmoved, his terminal, held and unread');
    const sealedA = sealShare('AAECAwQFBgcICQoLDA0ODw', controlKeysFor('x'));
    const outer = JSON.parse(sealedA.toString('utf8'));
    say(J(Object.keys(outer)) === J(['ct', 'ek', 'iv', 'sig', 'tag']), "sealShare writes the presentation's five keys in order (this file's third reading, under the share infos)");
    // PHASE 380's own readings.
    say(shareLineOf('p1', '/Users/someone/p1', end, true) === 'Lets the first Mac that opens your link before Thu 16:02 read your agent sessions of p1 (/Users/someone/p1).' && wordsOf(shareLineOf('p1', '/Users/someone/p1', end, true)) === 18, "shareLineOf reads Phase 380's every-agent line (D3): agent sessions, one word fewer");
    const every = structuredClone(after);
    every.scopedPhones[0].scope.agent = '*';
    const everyBefore = structuredClone(before);
    everyBefore.invites[0].agent = '*';
    say(
      Object.values(fulfilShapeOf(everyBefore, every, { end: 5, folder: '/p1' }, '*')).every((x) => x === true) &&
        fulfilShapeOf(before, every, { end: 5, folder: '/p1' }, '*').scopeOk === false &&
        fulfilShapeOf(everyBefore, after, { end: 5, folder: '/p1' }, '*').scopeOk === false &&
        fulfilShapeOf(everyBefore, every, { end: 5, folder: '/p1' }).scopeOk === false,
      "fulfilShapeOf holds the device's agent to the invite's and to the one asked (D4): '*' over '*', never '*' over 'claude', 'claude' over '*', or '*' read as Claude Code's"
    );
    const ov = agentOverlay(['gemini', 'omp']);
    say(J(ov) === J({ schema: 1, agents: [{ id: 'gemini', binaries: ['p380-gemini'], launch: { argv: ['p380-gemini'] } }, { id: 'omp', binaries: ['p380-omp'], launch: { argv: ['p380-omp'] } }] }), "agentOverlay renames each row's binary and launch argv to the run's own name, Phase 331's shape");
    let refusedId = false;
    try {
      agentOverlay(['Gemini; rm']);
    } catch {
      refusedId = true;
    }
    say(refusedId, 'agentOverlay refuses an id that is not a plain registry id');
    const w = agentWrapperText({ id: 'gemini', probe: { args: ['--version'] }, node: '/n/node', recorder: '/r/key-recorder.mjs', standinDir: '/s', p1: '/w/p1', p2: '/w/p2' });
    say(
      w.startsWith('#!/bin/bash\n') && w.includes("echo 'p380-gemini 0.0.0-p380 (p380 stand-in)'") && w.includes('exec -a p380-gemini ') && w.includes("'/s'/agent-gemini-\"$tag\"-$$.jsonl") && w.includes("'/w/p1'|'/w/p1'/*) tag=p1") && !w.includes('exec -a gemini') && agentWrapperText({ id: 'claude2', probe: { args: ['-v'], identitySubstring: '(Claude Code)' }, node: 'n', recorder: 'r', standinDir: 's', p1: 'a', p2: 'b' }).includes("echo '(Claude Code)0.0.0-p380 (p380 stand-in)'"),
      "agentWrapperText answers the row's own version probe, names the agent's log by its folder, and runs the recorder under the run's name, never the real one"
    );
    const out = (rows) => ({ parseProblems: 0, mergeProblems: 0, rows });
    const row = (id, copies) => ({ id, binaries: Object.keys(copies), copies });
    const ok = out([row('claude', { claude: ['/run/bin/claude'] }), row('gemini', { 'p380-gemini': ['/run/bin/p380-gemini'] })]);
    say(
      installsVerdict(ok, { run: '/run', bin: '/run/bin', ids: ['claude', 'gemini'] }).ok &&
        !installsVerdict(out([row('claude', { claude: ['/run/bin/claude', '/opt/homebrew/bin/claude'] }), row('gemini', { 'p380-gemini': ['/run/bin/p380-gemini'] })]), { run: '/run', bin: '/run/bin', ids: ['claude', 'gemini'] }).ok &&
        !installsVerdict(out([row('claude', { claude: ['/run/bin/claude'] }), row('gemini', { gemini: ['/usr/local/bin/gemini'] })]), { run: '/run', bin: '/run/bin', ids: ['claude', 'gemini'] }).ok &&
        !installsVerdict(out([row('claude', { claude: ['/run/bin/claude'] })]), { run: '/run', bin: '/run/bin', ids: ['claude', 'gemini'] }).ok &&
        !installsVerdict({ ...ok, mergeProblems: 1 }, { run: '/run', bin: '/run/bin', ids: ['claude', 'gemini'] }).ok &&
        !installsVerdict(null, { run: '/run', bin: '/run/bin', ids: [] }).ok,
      "installsVerdict passes the stand-ins alone, and refuses a shadowed copy, a real name the create would run, a missing row, a merge problem and nothing read"
    );
    const world = { a: { agent: 'claude', folder: 'p1' }, b: { agent: 'shell', folder: 'p1' }, c: { agent: 'codex', folder: 'p2' }, d: { agent: 'gemini', folder: 'p1' }, e: { agent: 'p380-overlay-only', folder: 'p1' }, f: { agent: 'shell', folder: 'p2' }, g: { agent: '*+shell', folder: 'p1' }, h: { agent: 'SHELL', folder: 'p1' } };
    say(J(reachedNamesOf(world, ['claude', 'codex', 'gemini'])) === J(['a', 'd']) && reachedNamesOf(null, []) === null, "reachedNamesOf is D5's reach: P1, and an agent the registry launches; never a shell, another folder or an overlay-only id");
    // PHASE 380.1's own readings.
    say(J(reachedNamesOf(world, ['claude', 'codex', 'gemini'], true)) === J(['a', 'b', 'd']), "reachedNamesOf with shells is 380.1 D8's reach: P1's agents and exactly 'shell' there; never a P2 shell, '*+shell', 'SHELL' or an overlay-only id");
    say(shareLineOf('p1', '/Users/someone/p1', end, 'shell') === 'Lets the first Mac that opens your link before Thu 16:02 read agent and shell sessions of p1 (/Users/someone/p1).' && wordsOf(shareLineOf('p1', '/Users/someone/p1', end, 'shell')) === 19, "shareLineOf reads Phase 380.1's every-agent-and-shell line (D3): agent and shell sessions with no your, one word more than 380's");
    {
      const shells = structuredClone(after);
      shells.scopedPhones[0].scope.agent = EVERY_AND_SHELL;
      const shellsBefore = structuredClone(before);
      shellsBefore.invites[0].agent = EVERY_AND_SHELL;
      const everyBefore380 = structuredClone(before);
      everyBefore380.invites[0].agent = '*';
      say(
        Object.values(fulfilShapeOf(shellsBefore, shells, { end: 5, folder: '/p1' }, EVERY_AND_SHELL)).every((x) => x === true) &&
          fulfilShapeOf(everyBefore380, shells, { end: 5, folder: '/p1' }, EVERY_AND_SHELL).scopeOk === false &&
          fulfilShapeOf(shellsBefore, shells, { end: 5, folder: '/p1' }, '*').scopeOk === false,
        "fulfilShapeOf holds a '*+shell' device to a '*+shell' invite (380.1 D4): never one over a '*' link 0.122.0 made, nor read as '*'"
      );
    }
  }
  process.stdout.write(failures === 0 ? `[p378] grader self-test PASS: ${String(Object.keys(GRADERS).length)} graders, ${String(clauses)} clauses, each shown red on a broken reading of its own; ${String(recordedCases)} cases over the fourth app run's recorded readings, each answered as written.\n` : `[p378] grader self-test FAIL: ${String(failures)}.\n`);
  return failures === 0;
}

// ---------------------------------------------------------------------------
// THIS FILE'S OWN SECOND JOINER (J2, CX): a presentation sealed under the
// share infos, written here from D7 and the phone's wire format, never through
// the app's own helpers; its keys, binding and signed reads are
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

if (process.argv.includes('--grader-self-test')) process.exit(graderSelfTest() ? 0 : 1);
if (process.argv.includes('--list-graders')) {
  for (const [id, g] of Object.entries(GRADERS)) {
    process.stdout.write(`${id}: ${g.title}\n`);
    for (const [name] of g.clauses) process.stdout.write(`  - ${name}\n`);
  }
  for (const [id, why] of Object.entries(NOT_DRIVEN_P381)) process.stdout.write(`${id}: ${why}\n`);
  process.exit(0);
}

// ---------------------------------------------------------------------------
// --preflight: what the run needs. It starts nothing.
// ---------------------------------------------------------------------------

/** The sources a HEAD reading is made of; out/ older than any of them is refused. */
const SOURCES = [
  'src/main/pocket/pairing.ts',
  'src/main/pocket/invites.ts',
  'src/main/pocket/device-scope.ts',
  'src/main/pocket/device-routes.ts',
  'src/main/pocket/server.ts',
  'src/main/pocket/writes.ts',
  'src/main/pocket/ipc.ts',
  'src/main/sharing/client.ts',
  'src/main/sharing/link.ts',
  'src/main/sharing/arrival.ts',
  'src/main/index.ts',
  'src/renderer/sharing/SharedPane.tsx',
  'src/renderer/sharing/ShareSheet.tsx',
  'src/renderer/sharing/JoinSheet.tsx',
  // Phase 380's.
  'src/main/sharing/sessions.ts',
  'src/renderer/sharing/sharing-copy.ts',
  'src/renderer/settings/SharedProjectsSection.tsx',
  // Phase 381's.
  'src/main/sharing/phone-shares.ts',
  'src/main/sharing/client.ts',
  'src/main/capabilities.ts',
  // Phase 382's (a file not yet in the tree is skipped).
  'src/main/sharing/files-door.ts',
  'src/main/sharing/files-git.ts',
  'src/main/sharing/files.ts',
  'src/main/machines/ipc.ts',
  'src/main/pocket/peer-server.ts',
  'src/renderer/sharing/place.ts',
  'src/renderer/tree/store.ts',
  'src/renderer/scm/ScmSection.tsx',
  'src/renderer/editor/tab-io.ts',
  // Phase 382.2's (a file not yet in the tree is skipped).
  'src/renderer/editor/store.ts',
  'src/renderer/editor/markdown/MarkdownPreview.tsx',
  'src/renderer/tree/FileTree.tsx',
  'src/renderer/tree/open-request.ts'
];
/** Phase 382.2: the parent's sources its out/ must not be older than (FV launches it). */
const P3822_PARENT_SOURCES = ['src/renderer/editor/store.ts', 'src/renderer/editor/tab-io.ts', 'src/renderer/editor/markdown/MarkdownPreview.tsx', 'src/renderer/tree/FileTree.tsx'];
const PARENT = (process.env['P378_PARENT_CHECKOUT'] ?? '').trim();
/** The second parent, 0.121.0 (Phase 380): E0, E1 and DG need it. */
const PARENT380 = (process.env['P380_PARENT_CHECKOUT'] ?? '').trim();
/** The third parent, 0.122.0 (Phase 380.1): S0, E1 and DS need it. */
const PARENT3801 = (process.env['P3801_PARENT_CHECKOUT'] ?? '').trim();
/** The arms asked, read here because the preflight needs to know whether the second and third parents are. */
/** The fourth parent, 0.123.0 (Phase 381): JP, J13, JL and the window's reference need it as the joining Mac. */
const PARENT381 = (process.env['P381_PARENT_CHECKOUT'] ?? '').trim();
const ARMS_ASKED = new Set(((process.env['P378_ARMS'] ?? '').trim() || 'E0,S0,E1,SH,LK,JN,RD,R0,LV,LW,J2,CX,RM,DS,DG,PH,SEC,J0,JP,J13,JL,JR,JW,JE,JNW,JX,F0,FS,FT,FF,FW,FH,FL,FR,FX,FM,FK,FQ,FD,FV,FP,FO,FN').split(',').map((x) => x.trim()));
/** This phase's own parent, feec9c0e (Phase 382): FP, and through it FO, FN and FK's reference, need it. */
const PARENT382 = (process.env['P382_PARENT_CHECKOUT'] ?? '').trim();
/**
 * PHASE 382.2's parent, 278bbaec (build/p3822/SPEC.md §8.1): FV launches the joining copy at it, on the very same
 * profile, once the HEAD joiner quit. Without it FV is said not driven, never a pass.
 */
const PARENT3822 = (process.env['P3822_PARENT_CHECKOUT'] ?? '').trim();
// Phase 382.2: FV is read beside FF's landing at HEAD, so asking it asks FF (and through it SH and JN).
if (ARMS_ASKED.has('FV')) ARMS_ASKED.add('FF');
/** FV is driven when it is asked and its parent is named. */
const FV_DRIVEN = ARMS_ASKED.has('FV') && PARENT3822 !== '';
// Phase 382: FS is read at SH, so asking it asks SH; the joiner's F arms stand on SH's link and JN's join; FO, FN and
// FK stand on FP (FK's reference, FO's and FN's joining Mac).
if (ARMS_ASKED.has('FS')) ARMS_ASKED.add('SH');
if (JOINER_ARMS_P382.some((id) => ARMS_ASKED.has(id))) {
  ARMS_ASKED.add('SH');
  ARMS_ASKED.add('JN');
}
if (['FO', 'FN', 'FK', 'FQ'].some((id) => ARMS_ASKED.has(id))) ARMS_ASKED.add('FP');
// Phase 381: every J arm but J0 stands on JP's 0.123.0 joining Mac (its profile, its phone and its reads), so asking any asks JP.
if (ARMS_OF_P381.some((id) => id !== 'J0' && id !== 'JP' && ARMS_ASKED.has(id))) ARMS_ASKED.add('JP');
// Phase 380.1: E1 and DS stand on S0's 0.122.0 Mac, so asking either asks S0.
if (ARMS_ASKED.has('E1') || ARMS_ASKED.has('DS')) ARMS_ASKED.add('S0');
// S0, E1 and DG stand on E0's 0.121.0 Mac, so asking any asks E0.
if (ARMS_ASKED.has('S0') || ARMS_ASKED.has('E1') || ARMS_ASKED.has('DG')) ARMS_ASKED.add('E0');
/**
 * A DEVELOPMENT RUN OF THE PARENTS ALONE (`P380_PARENTS_ONLY=1`): PA and E0, at 0.118.0 plus 377 and at 0.121.0, with
 * no HEAD launch, so a builder can read the world and E0 before HEAD is built. It never passes: every HEAD arm reads
 * UNREADABLE and the run exits 2, and E0's owner launch names the socket, so the scratch server is ended.
 */
const PARENTS_ONLY = (process.env['P380_PARENTS_ONLY'] ?? '') === '1';
if (PARENTS_ONLY) ARMS_ASKED.add('E0');
// Phase 380.1: with the third parent named, a parents-only run reads S0 too.
if (PARENTS_ONLY && PARENT3801 !== '') ARMS_ASKED.add('S0');
const NEEDS_380 = ARMS_OF_P380.some((id) => ARMS_ASKED.has(id));
const NEEDS_3801 = ARMS_OF_P3801.some((id) => ARMS_ASKED.has(id));
/** Phase 381: the joining Mac's phone (JP and after); J0 alone launches nothing. */
const NEEDS_381 = ARMS_ASKED.has('JP');
/** Phase 378's joiner (SH to SEC): run only when one of its arms is asked, so a run of Phase 381's arms alone needs no link of 378's. */
const NEEDS_378_JOINER = ['SH', 'LK', 'JN', 'RD', 'R0', 'LV', 'LW', 'J2', 'CX', 'RM', 'PH', 'SEC', ...JOINER_ARMS_P382].some((id) => ARMS_ASKED.has(id));
/** Phase 382's tail (after DG): FP at its parent, then FO and FN at HEAD, over JOINERF. Never in a parents-only run. */
const NEEDS_382_TAIL = !PARENTS_ONLY && TAIL_ARMS_P382.some((id) => ARMS_ASKED.has(id));

/** The bundle files HEAD's main is made of, for the counters' anchors. */
function bundleFiles(checkout) {
  const dir = join(checkout, 'out', 'main');
  const out = [];
  try {
    if (existsSync(join(dir, 'index.js'))) out.push(join(dir, 'index.js'));
    for (const f of readdirSync(join(dir, 'chunks'))) if (f.endsWith('.js')) out.push(join(dir, 'chunks', f));
  } catch {
    /* no chunks folder */
  }
  return out;
}
/** The counters' anchors in a checkout's bundle: `{ ok, file, req, pair, why }`. */
export function anchorsIn(checkout) {
  const hits = [];
  for (const file of bundleFiles(checkout)) {
    let text = '';
    try {
      text = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    const a = counterAnchors(text);
    if (a.req.length > 0 || a.pair.length > 0) hits.push({ file, ...a });
  }
  const req = hits.flatMap((h) => h.req.map((x) => ({ ...x, file: h.file })));
  const pair = hits.flatMap((h) => h.pair.map((x) => ({ ...x, file: h.file })));
  if (req.length !== 1 || pair.length !== 1) return { ok: false, why: `the anchors were found ${String(req.length)} and ${String(pair.length)} times, not once each` };
  return { ok: true, req: req[0], pair: pair[0], why: '' };
}

function preflightProblems() {
  const p = [];
  if (PARENT === '') p.push(`P378_PARENT_CHECKOUT is not set. PA needs the parent (${SNAPSHOT}, built): HEAD must open a profile the parent paired`);
  else if (!existsSync(join(resolve(PARENT), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT)}/out/main/index.js is missing: build the parent checkout first`);
  if (NEEDS_380) {
    if (PARENT380 === '') p.push(`P380_PARENT_CHECKOUT is not set. E0, E1 and DG need 0.121.0 (${P380_SNAPSHOT}, built); leave all three out with P378_ARMS to run without it`);
    else if (!existsSync(join(resolve(PARENT380), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT380)}/out/main/index.js is missing: build the 0.121.0 checkout first`);
    else if (resolve(PARENT380) === ROOT || resolve(PARENT380) === resolve(PARENT || '/nonexistent')) p.push('P380_PARENT_CHECKOUT names HEAD or the 378 parent, not 0.121.0');
  }
  if (NEEDS_3801) {
    if (PARENT3801 === '') p.push(`P3801_PARENT_CHECKOUT is not set. S0, E1 and DS need 0.122.0 (${P3801_SNAPSHOT}, built); leave all three out with P378_ARMS to run without it`);
    else if (!existsSync(join(resolve(PARENT3801), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT3801)}/out/main/index.js is missing: build the 0.122.0 checkout first`);
    else if ([ROOT, resolve(PARENT || '/nonexistent'), resolve(PARENT380 || '/nonexistent')].includes(resolve(PARENT3801))) p.push('P3801_PARENT_CHECKOUT names HEAD, the 378 parent or 0.121.0, not 0.122.0');
  }
  if (NEEDS_381) {
    if (PARENT381 === '') p.push(`P381_PARENT_CHECKOUT is not set. JP, J13, JL and the window's reference need 0.123.0 (${P381_SNAPSHOT}, built) as the joining Mac; leave the J arms but J0 out with P378_ARMS to run without it`);
    else if (!existsSync(join(resolve(PARENT381), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT381)}/out/main/index.js is missing: build the 0.123.0 checkout first`);
    else if ([ROOT, resolve(PARENT || '/nonexistent'), resolve(PARENT380 || '/nonexistent'), resolve(PARENT3801 || '/nonexistent')].includes(resolve(PARENT381))) p.push('P381_PARENT_CHECKOUT names HEAD or another parent, not 0.123.0');
    else if (existsSync(join(resolve(PARENT381), 'src', 'main', 'sharing', 'phone-shares.ts'))) p.push('P381_PARENT_CHECKOUT holds src/main/sharing/phone-shares.ts, so it is not 0.123.0');
  }
  if (ARMS_ASKED.has('J0') && !existsSync(J0_FIXTURE)) p.push(`${J0_FIXTURE.slice(ROOT.length + 1)} is missing, which J0 is held to`);
  if (NEEDS_382_TAIL) {
    if (PARENT382 === '') p.push(`P382_PARENT_CHECKOUT is not set. FP, FO, FN and FK's reference need this phase's parent (${P382_SNAPSHOT}, built); leave them out with P378_ARMS to run without it`);
    else if (!existsSync(join(resolve(PARENT382), 'out', 'main', 'index.js'))) p.push(`${resolve(PARENT382)}/out/main/index.js is missing: build the ${P382_SNAPSHOT} checkout first`);
    else if ([ROOT, resolve(PARENT || '/nonexistent'), resolve(PARENT380 || '/nonexistent'), resolve(PARENT3801 || '/nonexistent'), resolve(PARENT381 || '/nonexistent')].includes(resolve(PARENT382))) p.push('P382_PARENT_CHECKOUT names HEAD or another parent, not this phase\'s parent');
    else if (existsSync(join(resolve(PARENT382), 'src', 'main', 'sharing', 'files-door.ts'))) p.push("P382_PARENT_CHECKOUT holds src/main/sharing/files-door.ts, so it is not this phase's parent");
  }
  if (FV_DRIVEN) {
    const c = resolve(PARENT3822);
    const out = join(c, 'out', 'main', 'index.js');
    if ([ROOT, ...[PARENT, PARENT380, PARENT3801, PARENT381, PARENT382].filter((x) => x !== '').map((x) => resolve(x))].includes(c)) p.push(`P3822_PARENT_CHECKOUT names HEAD or another parent, not ${P3822_SNAPSHOT}`);
    else if (!existsSync(out)) p.push(`${out} is missing: build the ${P3822_SNAPSHOT} checkout first`);
    else if (!existsSync(join(c, 'src', 'main', 'sharing', 'files-door.ts')) || existsSync(join(c, 'src', 'renderer', 'tree', 'open-request.ts'))) p.push(`P3822_PARENT_CHECKOUT is not ${P3822_SNAPSHOT}: it lacks src/main/sharing/files-door.ts or holds this phase's src/renderer/tree/open-request.ts`);
    else {
      const older = P3822_PARENT_SOURCES.filter((s) => existsSync(join(c, s)) && statSync(join(c, s)).mtimeMs > statSync(out).mtimeMs);
      if (older.length > 0) p.push(`${c}/out/ is older than its ${older.join(', ')}: build the ${P3822_SNAPSHOT} checkout again`);
    }
    // RM removes the very Mac FV reopens at the parent, so the two are never asked together.
    if (ARMS_ASKED.has('RM')) p.push('FV reads the parent over the join RM removes: leave RM out with P378_ARMS when P3822_PARENT_CHECKOUT is set');
  }
  if (ARMS_ASKED.has('F0') && (!existsSync(F0_FIXTURE) || !existsSync(F0_RECORDER))) p.push(`${F0_FIXTURE.slice(ROOT.length + 1)} or ${F0_RECORDER.slice(ROOT.length + 1)} is missing, which F0 is held to`);
  if (JOINER_ARMS_P382.some((id) => ARMS_ASKED.has(id)) && !existsSync('/usr/bin/git')) p.push('/usr/bin/git is missing, which makes the scratch repository and reads every truth of the F arms');
  const bundle = join(ROOT, 'out', 'main', 'index.js');
  if (PARENTS_ONLY) {
    /* HEAD is not launched, so its bundle is not asked for */
  } else if (!existsSync(bundle)) p.push(`${bundle} is missing: npm run build first`);
  else {
    const newer = SOURCES.filter((s) => existsSync(join(ROOT, s)) && statSync(join(ROOT, s)).mtimeMs > statSync(bundle).mtimeMs);
    if (newer.length > 0) p.push(`out/ is older than ${newer.join(', ')}: build first`);
    const a = anchorsIn(ROOT);
    if (!a.ok) p.push(`the owner's request counters have no place in HEAD's bundle: ${a.why}`);
  }
  for (const f of ['build/p318/stand-in.mjs', 'build/p337/key-recorder.mjs', 'build/p316/node-phone.mjs', 'build/p378/fixtures/parent-phone.json']) if (!existsSync(join(ROOT, f))) p.push(`${f} is missing`);
  if (!existsSync(join(ROOT, 'node_modules', 'electron', 'dist', 'Electron.app'))) p.push('node_modules/electron/dist/Electron.app is missing');
  if (!existsSync('/usr/bin/sqlite3')) p.push("/usr/bin/sqlite3 is missing, which reads the manifest's own copy");
  return p;
}

if (process.argv.includes('--preflight')) {
  const p = preflightProblems();
  for (const x of p) process.stderr.write(`[p378] REFUSED. ${x}\n`);
  if (p.length === 0) process.stdout.write(`[p378] preflight PASS: the parent ${resolve(PARENT)}${NEEDS_380 ? `, 0.121.0 ${resolve(PARENT380)}` : ''}${NEEDS_3801 ? `, 0.122.0 ${resolve(PARENT3801)}` : ''}${NEEDS_381 ? `, 0.123.0 ${resolve(PARENT381)}` : ''}${NEEDS_382_TAIL ? `, ${P382_SNAPSHOT} ${resolve(PARENT382)}` : ''}${FV_DRIVEN ? `, ${P3822_SNAPSHOT} ${resolve(PARENT3822)}` : ''} built, out/ is current with both counters' anchors, the stand-ins and the recording are here\n`);
  process.exit(p.length === 0 ? 0 : 2);
}

// ---------------------------------------------------------------------------
// THE RUN. Everything below starts things; nothing above does.
// ---------------------------------------------------------------------------

const { cdpEval, wsConnect } = await import('../cdp-client.mjs');
const { pickRendererTarget } = await import('../cdp-target.mjs');
const { AGENTS_LIST_EXPR, PROBED_AGENT_IDS, hiddenAgentsPrecheck, hiddenAgentsScanVerdict, standInsOnlyVerdict } = await import('../hidden-agents.mjs');
const { tsxCli } = await import('../ts-runner.mjs');
const phoneLib = await import('../p316/node-phone.mjs');
const { DEFAULT_SCENARIO, endStandinProcesses, makeStandin, preflightStandin, proxyV2Tcp4, watchForRealTailscale } = await import('../p330/tailscale-standin.mjs');
const { NAME_SERVERS_VAR, loopbackOnlyServers, makeDnsStandin } = await import('../p332/dns-standin.mjs');
const { STANDIN_PATH, hellos, readLog, readState, sendOps, writeWrappers } = await import('../p318/stand-in.mjs');
const { manifestSessions, within } = await import('../scratch-login.mjs');

const TAG = '[p378]';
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
if (!/^gmux-p378-/.test(SOCKET)) refuse(`"${SOCKET}" is not a gmux-p378 harness socket. Run \`npm run probe:p378\`, which wraps this file in build/harness-socket.mjs.`);
const HARNESS_DIR = (process.env['GMUX_HARNESS_DIR'] ?? '').trim();
if (HARNESS_DIR === '') refuse('no GMUX_HARNESS_DIR, so there is nowhere scratch to put the HOMEs and the profiles.');
{
  const p = preflightProblems();
  if (p.length > 0) refuse(p.join('; '));
}
const ANCHORS = anchorsIn(ROOT);
const KEEP = (process.env['P378_KEEP'] ?? '') === '1';
/**
 * SEC's controls (the probe review): a variable every launch of this run carries, which `ps -E` must show
 * in at least one process of the run, and a 16-byte control secret planted in a file in each of the four
 * roots the file search walks, which the search must find there by the same reader it finds a secret with.
 * Neither is a secret of the app's.
 */
const PS_CONTROL = `p378-ps-control-${randomBytes(12).toString('hex')}`;
const FILE_CONTROL = secretForms(randomBytes(16).toString('base64url'));
const ARMS = ARMS_ASKED;
const on = (id) => ARMS.has(id);

// ---------------------------------------------------------------------------
// The scratch world
// ---------------------------------------------------------------------------

mkdirSync(join(HARNESS_DIR, 'p378'), { recursive: true });
const RUN = realpathSync(join(HARNESS_DIR, 'p378'));
const P1 = join(RUN, 'p1');
const P2 = join(RUN, 'p2');
const REC_DIR = join(P1, 'p378-rec');
const BIN = join(RUN, 'bin');
const NODE_BIN = join(RUN, 'nodebin');
const STANDIN_DIR = join(RUN, 'standin');
const PREFACE = join(RUN, 'preface.txt');
const PRELOAD = join(RUN, 'joiner-preload.cjs');
const COLD_LINK = join(RUN, 'cold-link.txt');
// PHASE 382: the folder outside P1 its links reach, and the HOME of this file's own git.
const OUTSIDE = join(RUN, 'outside');
const GIT_HOME = join(RUN, 'githome');
const GIT = { home: GIT_HOME };
/** Phase 382: P1 is made a scratch repository when any F arm but F0 is asked. */
const NEEDS_382_FILES = ARMS_OF_P382.some((id) => id !== 'F0' && ARMS_ASKED.has(id));
/** What makeFilesWorld made: canaries, names and commits; never printed whole (it holds the canaries). */
let filesWorld = null;
const CONTROL_FILE = 'p378-search-control.txt';
const OUT = (process.env['P378_OUT_DIR'] ?? '').trim() || join(ROOT, 'out', 'p378');
const LOGIN_PATH = `${BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const APP_PATH = `${BIN}:${NODE_BIN}:/usr/bin:/bin:/usr/sbin:/sbin`;
const SYSTEM_DIRS = APP_PATH.split(':').filter((d) => d.startsWith('/') && !within(RUN, d));
/**
 * THE STAND-INS (Phase 380): every compiled launchable row, read from the checkout's own registry at the run's
 * start (`readRegistry`), so they are set there; Claude Code and Codex under their own names, every other row
 * under `p380-<id>` by the profile's overlay. No row is hidden, so the hidden lists are empty.
 */
let STAND_IN_IDS = Object.freeze([...P318_AGENTS]);
let OVERLAID_IDS = Object.freeze([]);
let HIDDEN_IDS = Object.freeze([]);
/** Every compiled name of every renamed row, which must resolve nowhere in the scratch login shell. */
let REAL_NAMES = Object.freeze([]);
/** The names this run's stand-ins answer to, on its bin. */
let STANDIN_BINS = Object.freeze([...P318_AGENTS]);
let REG = null;
const HIDDEN_PREFIX = 'p378';
/** Each copy: its profile, HOME, short TMPDIR and TMUX_TMPDIR, socket, stand-ins, and (a joining copy) its relay. */
function copyOf(role, letter = role[0]) {
  const short = mkdtempSync(`/private/var/tmp/p378${letter}-`);
  mkdirSync(join(short, 't'), { recursive: true });
  mkdirSync(join(short, 'x'), { recursive: true, mode: 0o700 });
  return {
    role,
    joins: role.startsWith('joiner'),
    profile: join(RUN, `${role}-profile`),
    home: join(RUN, `${role}-home`),
    short,
    tmp: join(short, 't'),
    tmuxTmp: join(short, 'x'),
    socket: SOCKET.replace(/^gmux-p378-/, `gmux-p378${letter}-`),
    relay: null,
    ts: null,
    dns: null
  };
}
const OWNER = copyOf('owner');
const JOINER = copyOf('joiner');
// Phase 380's third copy: the Mac that joins at 0.121.0 (socket gmux-p378k…).
const JOINER0 = copyOf('joiner0', 'k');
// Phase 380.1's fourth copy: the Mac that joins at 0.122.0 (socket gmux-p378m…).
const JOINER1 = copyOf('joiner1', 'm');
// Phase 381's fifth copy: the joining Mac whose own door its phone reads (socket gmux-p378p…), 0.123.0 then HEAD.
const JOINERP = copyOf('joinerphone', 'p');
// Phase 382's sixth copy: the Mac that joins at this phase's parent (FP), then at HEAD (FO, FN) (socket gmux-p378g…).
const JOINERF = copyOf('joinerfiles', 'g');
const COPIES = [OWNER, JOINER, JOINER0, JOINER1, JOINERP, JOINERF];
for (const a of COPIES) for (const b of COPIES) if (a !== b && (a.profile.startsWith(b.profile) || a.home.startsWith(b.home))) refuse('one profile path is a prefix of another');

const report = { checkout: ROOT, parent: resolve(PARENT), load: { start: load() }, arms: [], readings: {}, printed: {}, timings: {} };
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
    report.arms.push({ id, ok: null, said: 'not run: P378_ARMS left it out' });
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

// ---------------------------------------------------------------------------
// The relays: the joining Macs' Funnel ingress, each from a source of its own
// ---------------------------------------------------------------------------

/** The owner's door's loopback port, from the stand-in's newest live funnel entry. */
const doorLocalPort = () => OWNER.ts?.readFunnel().at(-1)?.localPort ?? 0;
/** The phone's way in: the stand-in's own forwarder. */
const forwarderPort = () => OWNER.ts?.readFunnel().at(-1)?.forwarderPort ?? 0;
/**
 * The most connections open at once among a relay's records over [fromAt, toAt] (the third round: the door's count
 * of one joining Mac, which may be the parent's three and its one files line).
 */
function peakOpenOf(records, fromAt, toAt) {
  const edges = [];
  for (const r of records ?? []) {
    if (r.refused) continue;
    const end = r.closedAt ?? Number.POSITIVE_INFINITY;
    if (end <= fromAt || r.at >= toAt) continue;
    edges.push([Math.max(r.at, fromAt), 1], [end, -1]);
  }
  edges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let open = 0;
  let peak = 0;
  for (const [, d] of edges) {
    open += d;
    peak = Math.max(peak, open);
  }
  return peak;
}
const FILES_ALPN_BYTES = Buffer.from(FILES_ALPN, 'latin1');
function makeRelay(source) {
  const conns = [];
  const sockets = new Set();
  /** THE THIRD ROUND: how long this relay holds each answer on a files line (FQ's slow owner); 0 passes them at once. */
  const relay = { holdFilesMs: 0 };
  const server = netServer((c) => {
    const rec = { at: Date.now(), up: 0, down: 0, closedAt: null, refused: false, files: false };
    conns.push(rec);
    sockets.add(c);
    const target = doorLocalPort();
    if (!(target > 0)) {
      rec.refused = true;
      c.destroy();
      return;
    }
    // The client's first bytes (its ClientHello) must wait for the door's
    // connection: a 'data' listener attached before the pipe put the socket in
    // flowing mode and the hello reached only the counter, so the door's
    // handshake timed out ("refused a connection at the door: handshake", the
    // first app run's JN). So the counters and the pipes go on together, once
    // the door has answered and the PROXY header is written (the integrator's).
    c.pause();
    const d = netConnect(target, '127.0.0.1', () => {
      d.write(proxyV2Tcp4(source, c.remotePort ?? 40_000, '100.64.0.7', target));
      let upChunks = 0;
      c.on('data', (b) => {
        rec.up += b.length;
        upChunks += 1;
        // The ClientHello names the files line's protocol in the clear.
        if (upChunks === 1 && b.includes(FILES_ALPN_BYTES)) rec.files = true;
      });
      c.pipe(d);
      // The door's answers to the client: on a files line past its handshake, each burst held `holdFilesMs` when asked.
      let lastDownAt = 0;
      let holding = false;
      const held = [];
      d.on('data', (b) => {
        rec.down += b.length;
        const hold = relay.holdFilesMs;
        if (holding) {
          held.push(b);
          return;
        }
        if (rec.files && upChunks >= 2 && hold > 0 && Date.now() - lastDownAt > 50) {
          holding = true;
          held.push(b);
          d.pause();
          setTimeout(() => {
            for (const x of held.splice(0)) if (!c.destroyed) c.write(x);
            holding = false;
            lastDownAt = Date.now();
            d.resume();
          }, hold).unref();
          return;
        }
        lastDownAt = Date.now();
        if (!c.destroyed) c.write(b);
      });
      d.on('end', () => {
        if (!holding) c.end();
      });
    });
    sockets.add(d);
    const end = () => {
      rec.closedAt ??= Date.now();
      c.destroy();
      d.destroy();
      sockets.delete(c);
      sockets.delete(d);
    };
    c.on('error', end);
    d.on('error', end);
    c.on('close', end);
    d.on('close', end);
  });
  return {
    conns,
    port: 0,
    relay,
    open: () => conns.filter((x) => x.closedAt === null && !x.refused),
    listen() {
      return new Promise((r) => server.listen(0, '127.0.0.1', () => r((this.port = server.address().port))));
    },
    close() {
      for (const s of sockets) s.destroy();
      return new Promise((r) => server.close(() => r()));
    }
  };
}
const joinerRelay = makeRelay(JOINER_SOURCE);
const secondRelay = makeRelay(SECOND_SOURCE);
// Phase 380: the 0.121.0 Mac's own relay, from a source of its own.
const joiner0Relay = makeRelay(JOINER0_SOURCE);
// Phase 380.1: the 0.122.0 Mac's own relay, from a source of its own.
const joiner1Relay = makeRelay(JOINER1_SOURCE);
JOINER.relay = joinerRelay;
JOINER0.relay = joiner0Relay;
JOINER1.relay = joiner1Relay;
// Phase 381: the joining phone's Mac's own relay to his door, from a source of its own.
const joinerPRelay = makeRelay(JOINERP_SOURCE);
JOINERP.relay = joinerPRelay;
// Phase 382: the files Mac's own relay, from a source of its own.
const joinerFRelay = makeRelay(JOINERF_SOURCE);
JOINERF.relay = joinerFRelay;

// ---------------------------------------------------------------------------
// The joining Mac's preload, written at run time (see the header)
// ---------------------------------------------------------------------------

const PRELOAD_TEXT = String.raw`'use strict';
// probe:p378's joiner preload (build/p378/probe-p378.mjs). Not Tortie: loaded into the JOINING copy's main by
// NODE_OPTIONS before main's own code, it records what main does and emits this run's cold link. It changes
// nothing Tortie decides; it replaces only the protocol-client calls (never run for real) and the clipboard.
if (process.type === 'browser') {
  const rec = (globalThis.__p378j = { t0: Date.now(), focus: [], dns: [], net: [], http: [], bodies: [], files: [], protocol: [], clip: [], errors: [], cold: null, ipc: { counts: {}, answers: [], writes: [], bytes: 0, over: false } });
  // PHASE 380: the bytes of every /v1/sessions answer his door sent this Mac, read as they arrive (its emit wrapped,
  // so the client's own reading is untouched), so a row's agent is read from the answer itself and not this Mac's
  // drawing of it. At most 1 MiB an answer and the last 40 answers.
  const tap = (req) => {
    const path = String(req.path);
    if (!path.startsWith('/v1/sessions')) return;
    const emit0 = req.emit;
    req.emit = function (ev, ...a) {
      if (ev === 'response' && a[0]) {
        const res = a[0];
        const chunks = [];
        let n = 0;
        const remit = res.emit;
        res.emit = function (e2, ...b) {
          try {
            if (e2 === 'data' && b[0] && n < 1048576) { chunks.push(Buffer.from(b[0])); n += b[0].length; }
            if (e2 === 'end') { rec.bodies.push({ at: Date.now(), path, status: res.statusCode, text: Buffer.concat(chunks).toString('utf8') }); if (rec.bodies.length > 40) rec.bodies.shift(); }
          } catch (x) { rec.errors.push('tap ' + String(x && x.message)); }
          return remit.apply(this, [e2, ...b]);
        };
      }
      return emit0.apply(this, [ev, ...a]);
    };
  };
  // PHASE 382: every files door answer's path, status and byte count (never its bytes), read as it arrives.
${FILES_TAP}
  const now = () => Date.now();
  // A --require preload cannot require('electron') on its first turn (probe:p359's and probe:p362's note; the
  // first app run of this probe read "Cannot find module 'electron'"). So the electron half below is installed
  // the moment main's own bundle first requires electron (Module.prototype.require wrapped at once, before the
  // bundle runs), and from setImmediate if that never came; the node half (dns, net, http) needs no electron.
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
    const { app, ipcMain, clipboard } = electron;
    const focus0 = app.focus.bind(app);
    app.focus = (opts) => { rec.focus.push({ at: now(), steal: !!(opts && opts.steal) }); return focus0(opts); };
    for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: now(), m, scheme: String(a[0]) }); return false; };
    const PASTE = process.env.P378_PASTE_TEXT || 'p378 paste';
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
    http.Agent.prototype.addRequest = function (req, options) { try { rec.http.push({ at: now(), method: String(req.method), path: String(req.path).split('?')[0], port: Number((options && options.port) || 0) }); tap(req); filesTap(req); } catch (e) { rec.errors.push('http ' + String(e && e.message)); } return add0.call(this, req, options); };
    const handle0 = ipcMain.handle.bind(ipcMain);
    const WRITES = ['sharing:keys', 'sharing:paste', 'sharing:say', 'sharing:choose'];
    ipcMain.handle = (channel, fn) => handle0(channel, async (...a) => {
      rec.ipc.counts[channel] = (rec.ipc.counts[channel] || 0) + 1;
      const started = now();
      const value = await fn(...a);
      try {
        const text = JSON.stringify(value === undefined ? null : value) || 'null';
        if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch: channel, at: started, text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true;
        if (WRITES.includes(channel)) rec.ipc.writes.push({ ch: channel, at: started, done: now(), outcome: value && value.outcome, reason: value && value.reason });
      } catch (e) { rec.ipc.over = true; }
      return value;
    });
    const file = process.env.P378_COLD_LINK_FILE;
    delete process.env.P378_COLD_LINK_FILE;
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
        // Installed late (setImmediate), the app may already hold its listener: emit then, still before ready.
        if (app.listenerCount('open-url') > 0) emit('after will-finish-launching');
        else app.on('will-finish-launching', () => process.nextTick(() => { if (app.listenerCount('open-url') > 0) emit('will-finish-launching'); else rec.cold = { emitted: false, how: 'no open-url listener after will-finish-launching', readyAtEmit: app.isReady(), listeners: 0, prevented: false, at: now() }; }));
      }
    }
  } catch (err) { rec.errors.push('the preload stopped: ' + String(err && err.message || err)); }
  }
}
`;

// ---------------------------------------------------------------------------
// The two copies, each over its renderer and its main inspector
// ---------------------------------------------------------------------------

const INHERITED = Object.fromEntries(
  [...Object.keys(process.env).filter((n) => /^(?:CLAUDECODE|CLAUDE_|CODEX_|NODE_OPTIONS$)/.test(n)), 'TERM_SESSION_ID', 'TERM_PROGRAM', 'NVM_BIN', 'BUN_INSTALL', 'SSH_AUTH_SOCK'].map((n) => [n, undefined])
);
const LOAD = "(typeof require === 'function' ? require : process.mainModule.require.bind(process.mainModule))";

async function attachRenderer(copy, ready, timeoutMs = 150_000) {
  const started = Date.now();
  let why = 'no DevToolsActivePort yet';
  for (;;) {
    let port = 0;
    try {
      port = Number(readFileSync(join(copy.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    } catch {
      port = 0;
    }
    if (port > 0) {
      try {
        const picked = pickRendererTarget(await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json());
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
    }
    if (Date.now() - started > timeoutMs) throw new Error(`no app window: ${why}`);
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
/** One expression in a copy's window, its answer JSON or an error. */
async function rev(k, expr, ms = 180_000) {
  return JSON.parse(await cdpEval(k.cdp, `(async () => { try { const v = await (${expr}); return JSON.stringify({ ok: true, value: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ ok: false, error: String((e && e.message) || e) }); } })()`, ms));
}
async function value(k, expr, ms) {
  const got = await rev(k, expr, ms);
  if (!got.ok) throw new Error(`the window refused ${expr.slice(0, 80)}: ${got.error}`);
  return got.value;
}
const pocket = (k, method, arg) => rev(k, arg === undefined ? `window.gmux.pocket[${J(method)}]()` : `window.gmux.pocket[${J(method)}](${J(arg)})`);
const sharing = (k, method, arg) => rev(k, arg === undefined ? `window.gmux.sharing[${J(method)}]()` : `window.gmux.sharing[${J(method)}](${J(arg)})`);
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
  const got = await rev(k, 'window.gmux.sessions.list().then((l) => l.map((s) => ({ id: s.id, name: s.name, status: s.status, agent: s.agent, projectPath: s.projectPath, machine: s.machine ? { id: s.machine.id } : null })))');
  return got.ok ? got.value : [];
}

/** THE PAGE KIT: a session's terminal found through React's own fibers, its rows, its colours, the modals and the strips. */
const KIT = String.raw`(() => {
  if (window.__p378k) return true;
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
  const xtermFor = (sid) => {
    const xs = [...document.querySelectorAll('.xterm')].filter((x) => x.getBoundingClientRect().width > 0);
    for (const x of xs) { let a = x; while (a && !(a.dataset && a.dataset.sessionId)) a = a.parentElement; if (a && a.dataset.sessionId === sid) return x; }
    return xs.length === 1 ? xs[0] : null;
  };
  const termOf = (sid) => { const x = xtermFor(sid); return x ? fiberTerm(x) : null; };
  const view = (t, y) => t.buffer.active.getLine(t.buffer.active.viewportY + y);
  const modal = (title) => [...document.querySelectorAll('.modal, [role="dialog"], dialog')].find((m) => m.getBoundingClientRect().width > 0 && (m.innerText || '').includes(title)) || null;
  const button = (m, label) => (m ? [...m.querySelectorAll('button')].find((b) => (b.innerText || '').trim() === label) : null) || null;
  window.__p378k = {
    found: (sid) => termOf(sid) !== null,
    rows: (sid) => { const t = termOf(sid); if (!t) return null; const rows = []; for (let y = 0; y < t.rows; y += 1) { const l = view(t, y); rows.push(l ? l.translateToString(true, 0, t.cols) : ''); } return { rows, cols: t.cols, nrows: t.rows, viewportY: t.buffer.active.viewportY, baseY: t.buffer.active.baseY, length: t.buffer.active.length, type: t.buffer.active.type }; },
    colours: (sid) => { const t = termOf(sid); if (!t) return null; let rgb = 0; const b = t.buffer.active; for (let y = 0; y < b.length; y += 1) { const l = b.getLine(y); if (!l) continue; for (let x = 0; x < t.cols; x += 1) { const c = l.getCell(x); if (c && (c.getChars() || '').trim() !== '' && c.isFgRGB && c.isFgRGB()) rgb += 1; } } return rgb; },
    focus: (sid) => { const t = termOf(sid); if (!t) return false; t.focus(); const a = document.activeElement; return !!a && a.classList.contains('xterm-helper-textarea') && xtermFor(sid) !== null && xtermFor(sid).contains(a); },
    // THE FIX ROUND (lens 3): where a genuine wheel notch lands, the terminal's centre in the page's own CSS pixels.
    // A synthetic WheelEvent dispatched here made 10 scrollback reads and moved the view 0 rows in 28 notches; the
    // browser scrolls only for a wheel it received itself (wheelAt below, CDP Input, docs/method/HOW-WE-DROVE-THIS.md §3).
    screenAt: (sid) => { const x = xtermFor(sid); const s = x ? x.querySelector('.xterm-screen') : null; if (!s) return null; const r = s.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; },
    paste: (sid, text) => { const x = xtermFor(sid); const ta = x ? x.querySelector('.xterm-helper-textarea') : null; if (!ta) return false; ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'v', code: 'KeyV', metaKey: true, bubbles: true, cancelable: true })); const dt = new DataTransfer(); dt.setData('text/plain', text); ta.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })); return true; },
    stubClipboard: (text) => { try { if (navigator.clipboard) { navigator.clipboard.readText = async () => text; navigator.clipboard.read = async () => []; navigator.clipboard.writeText = async () => undefined; navigator.clipboard.write = async () => undefined; } return true; } catch (e) { return false; } },
    modal: (title) => { const m = modal(title); if (!m) return null; return { text: m.innerText || '', marks: m.querySelectorAll('.sharing-glyph').length, inputs: [...m.querySelectorAll('input, textarea')].map((i) => ({ value: i.value, readOnly: i.readOnly })), buttons: [...m.querySelectorAll('button')].map((b) => ({ text: (b.innerText || '').trim(), disabled: b.disabled, submit: b.type === 'submit', autofocus: b.autofocus === true })) }; },
    // PHASE 380: each drawn session row's agent mark, as markup, by its session id (the dock's or the strip's).
    marks: () => { const out = {}; for (const el of document.querySelectorAll('[data-session-id]')) { const id = el.getAttribute('data-session-id'); const i = el.querySelector('.srow-agent, .stab-agent'); if (i && !(id in out)) out[id] = i.innerHTML; } return out; },
    press: (title, label) => { const b = button(modal(title), label); if (!b || b.disabled) return false; b.click(); return true; },
    // The sheet itself takes the focus, never one of its buttons: Return on a focused button is that button's own
    // click, which says nothing about whether the sheet has a default.
    focusIn: (title) => { const m = modal(title); if (!m) return false; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.focus(); return document.activeElement === m; },
    dismissOthers: (text) => { let n = 0; for (const t of [...document.querySelectorAll('.toast')]) { if (((t.querySelector('.toast-text') || {}).innerText || '').trim() === text) continue; const d = t.querySelector('button.icon-btn[aria-label="Dismiss"]'); if (d) { d.click(); n += 1; } } return n; },
    toasts: () => [...document.querySelectorAll('.toast')].map((t) => ({ text: ((t.querySelector('.toast-text') || {}).innerText || '').trim(), actions: [...t.querySelectorAll('button.btn-text')].map((b) => (b.innerText || '').trim()) })),
    toastAction: (text, label) => { const t = [...document.querySelectorAll('.toast')].find((x) => ((x.querySelector('.toast-text') || {}).innerText || '').trim() === text); const b = t ? [...t.querySelectorAll('button.btn-text')].find((x) => (x.innerText || '').trim() === label) : null; if (!b) return false; b.click(); return true; },
    bodyText: () => document.body.innerText || '',
    // The tab's own button in the title bar (.ptab-wrap > .ptab) when it is drawn, else the rail's row: whichever is visible.
    activateTab: (projectId) => { const seen = (x) => x && x.getBoundingClientRect().width > 0; const all = [...document.querySelectorAll('[data-project-id]')].filter((x) => x.getAttribute('data-project-id') === projectId); const tab = all.map((w) => w.querySelector('.ptab')).find(seen); if (tab) { tab.click(); return true; } const row = all.find(seen); if (!row) return false; (row.querySelector('button') || row).click(); return true; },
    badges: () => new Set([...document.querySelectorAll('[data-session-id^="share:"] .machine-badge')].map((b) => b.closest('[data-session-id]').getAttribute('data-session-id'))).size,
    sayInput: (sid) => { const x = xtermFor(sid); let a = x; for (let i = 0; a && i < 8; i += 1, a = a.parentElement) { const inp = a.querySelector('input:not(.xterm-helper-textarea), textarea:not(.xterm-helper-textarea)'); if (inp && inp.getBoundingClientRect().width > 0) { inp.focus(); return true; } } return false; },
    // PHASE 380 (the integrator): a pane takes keys once its terminal's input is on (Read and write) and it has
    // drawn a picture; a key typed before that is dropped by the pane's own gates, as at the parent.
    takesKeys: (sid) => { const t = termOf(sid); if (!t || t.options.disableStdin !== false) return false; for (let y = 0; y < t.rows; y += 1) { const l = view(t, y); if (l && l.translateToString(true).trim() !== '') return true; } return false; },
    strip: (from) => { const txt = document.body.innerText || ''; for (const s of ['Read only. ' + from + ' has not let this Mac write.', 'Read and write.', from + ' is not answering.']) if (txt.includes(s)) return s; return null; }
  };
  return true;
})()`;
const kit = async (k) => {
  if ((await cdpEval(k.cdp, KIT, 20_000)) !== true) throw new Error('the page kit did not install');
};
const kv = async (k, call, ms) => {
  await kit(k);
  return value(k, `window.__p378k.${call}`, ms);
};
/** PHASE 382's page kit (build/p378/p382-files.mjs), installed beside 378's. */
const kv382 = async (k, call, ms) => {
  if ((await cdpEval(k.cdp, PAGE_KIT_382, 20_000)) !== true) throw new Error("the Phase 382 page kit did not install");
  return value(k, `window.__p382k.${call}`, ms);
};

/**
 * ONE GENUINE WHEEL NOTCH over a session's terminal (CDP Input, as probe:p292 drives one), never a synthetic
 * WheelEvent: the browser scrolls a view only for a wheel it received itself (the fix round, lens 3's A/B on one
 * pane: 28 synthetic notches moved 0 rows, 6 to 7 genuine ones 25). Negative `deltaY` is up. False when the
 * terminal is not on screen.
 */
async function wheelAt(k, sid, deltaY) {
  const at = await kv(k, `screenAt(${J(sid)})`).catch(() => null);
  if (at === null || typeof at?.x !== 'number') return false;
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at.x, y: at.y });
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseWheel', x: at.x, y: at.y, deltaX: 0, deltaY });
  return true;
}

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
  if (tmuxBins.has(copy.role)) return tmuxBins.get(copy.role);
  const env = { ...process.env, TMUX_TMPDIR: copy.tmuxTmp };
  const pid = Number(String(run('tmux', ['-L', copy.socket, 'display-message', '-p', '#{pid}'], { env, timeout: 10_000 }).stdout ?? '').trim());
  let bin = 'tmux';
  if (pid > 1) {
    const command = String(run('/bin/ps', ['-p', String(pid), '-o', 'command='], { timeout: 10_000 }).stdout ?? '').trim();
    const b = command.split(/\s+/)[0] ?? '';
    if (b.startsWith('/') && existsSync(b)) bin = b;
  }
  if (bin !== 'tmux') tmuxBins.set(copy.role, bin);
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
/**
 * PHASE 380.1's fix round: write SHELL_PRINT to a session's pane terminal device as a program's output, never as
 * typing (no `send-keys`, nothing the shell reads), opened write-only with O_NOCTTY and closed in a `finally`.
 */
function printIntoShell(sessionId) {
  const tty = paneFormat(sessionId, '#{pane_tty}');
  if (typeof tty !== 'string' || !/^\/dev\/ttys[0-9]+$/.test(tty)) return { printed: false, tty: tty ?? null };
  const fd = openSync(tty, fsConstants.O_WRONLY | fsConstants.O_NOCTTY);
  try {
    writeSync(fd, `\r\n${SHELL_PRINT.map((l) => l.sgr).join('\r\n')}\r\n`);
  } finally {
    closeSync(fd);
  }
  return { printed: true, tty: 'ttys' };
}

function captureOf(sessionId, extra = []) {
  const tid = tmuxIdOf(OWNER, sessionId);
  if (tid === null) return null;
  const text = tmuxOut(OWNER, 'capture-pane', '-p', ...extra, '-t', tid);
  return text === null ? null : text.replace(/\n$/, '').split('\n');
}
const paneFormat = (sessionId, format) => {
  const tid = tmuxIdOf(OWNER, sessionId);
  return tid === null ? null : String(tmuxOut(OWNER, 'display-message', '-p', '-t', tid, format) ?? '').trim();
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
const stateOf = (sessionId) => {
  const s = standinOf(sessionId);
  return s === null ? null : readState(STANDIN_DIR, s.pid);
};
function logFrom(sessionId, from) {
  const s = standinOf(sessionId);
  return s === null ? null : readLog(STANDIN_DIR, s.pid).filter((l) => l.t >= BigInt(from));
}
/** One key recorder log under the stand-ins' folder: its reads (`{ hex, t }`) since `from`. */
function hexLogSince(name, from) {
  const out = [];
  for (const line of readFileSync(join(STANDIN_DIR, name), 'utf8').split('\n')) {
    try {
      const o = JSON.parse(line);
      if (typeof o.hex === 'string' && typeof o.t === 'string' && BigInt(o.t) >= BigInt(from)) out.push(o);
    } catch {
      /* a line cut by a read racing the append */
    }
  }
  return out;
}
/** The key recorder's reads, from its own log (one log, one recorder in this run). */
function recorderReads(from = 0n) {
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
  } catch {
    return null;
  }
  return names.length === 1 ? hexLogSince(names[0], from) : null;
}
const recorderHex = (from) => (recorderReads(from) ?? []).map((o) => o.hex).join('');
const recorderReady = () => {
  try {
    const names = readdirSync(STANDIN_DIR).filter((n) => /^rec-\d+\.jsonl$/.test(n));
    return names.length === 1 && readFileSync(join(STANDIN_DIR, names[0]), 'utf8').includes('"ready":true');
  } catch {
    return false;
  }
};

// ---------------------------------------------------------------------------
// Launches
// ---------------------------------------------------------------------------

const shims = new Set();
const apps = new Set();
const tailscalePreflights = [];
const dnsPreflights = [];
const agentsHeld = [];
const censusRead = [];
/** How many launches named their socket (each copy's last), which is how many census readings RUN wants. */
let namedLaunches = 0;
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

// ---------------------------------------------------------------------------
// PHASE 380: the registry, the overlay and the installs fence, each read
// through the pinned tsx and a checkout's OWN modules, before anything starts
// ---------------------------------------------------------------------------

/** Every compiled launchable row, registry order: `{ ids, rows: [{ id, binaries, argv0, probe }] }`, or null. */
function readRegistry(checkout) {
  const script = [
    "import { AGENT_REGISTRY, LAUNCHABLE_AGENT_IDS } from './src/main/agents/registry.ts';",
    'const ids = [...LAUNCHABLE_AGENT_IDS];',
    'const rows = ids.map((id) => AGENT_REGISTRY.find((e) => e.id === id)).filter((e) => e !== undefined).map((e) => ({ id: e.id, binaries: [...e.binaries], argv0: e.launch?.argv?.[0] ?? null, probe: e.versionProbe }));',
    'process.stdout.write(JSON.stringify({ ids, rows }));',
    ''
  ].join('\n');
  const r = run(process.execPath, [tsxCli(), '--tsconfig', 'tsconfig.node.json', '-'], { cwd: checkout, input: script, timeout: 120_000, env: { ...process.env, HOME: OWNER.home, PATH: APP_PATH } });
  try {
    return JSON.parse(r.stdout);
  } catch {
    return null;
  }
}
/** The run's overlay, written as a profile's `gmux/config/agents.json` (where build/hidden-agents.mjs writes one). */
function writeAgentOverlay(profile) {
  const dir = join(profile, 'gmux', 'config');
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  writeFileSync(join(dir, 'agents.json'), `${J(agentOverlay(OVERLAID_IDS), null, 1)}\n`, 'utf8');
}
/**
 * THE INSTALLS READ (probe:p346's, with this run's overlay), through the pinned tsx and the checkout's OWN overlay
 * merge, `expandDirs` and resolver: for every compiled launchable row as the app merges it, the walk a create makes
 * (the login shell's PATH, the app's own, Tortie's install folders and the system baseline, then the row's own
 * folders and the install folders again) and every copy of every candidate name along it. The rows' `$VAR`
 * folders expand against an EMPTY environment, because the app is given none of those variables. Runs nothing.
 */
function readInstalls(checkout) {
  const script = [
    "import { parseAgentOverlay, mergeAgentOverlay } from './src/main/config/overlay.ts';",
    "import { AGENT_REGISTRY, LAUNCHABLE_AGENT_IDS } from './src/main/agents/registry.ts';",
    "import { expandDirs } from './src/main/agents/detection.ts';",
    "import { extraBinDirsFor, mergePathDirs, resolveBinaryAllAgainst, SYSTEM_PATH_DIRS } from './src/main/tmux/resolve.ts';",
    `const home = ${J(OWNER.home)};`,
    `const userPath = mergePathDirs(${J(LOGIN_PATH)}.split(':'), ${J(APP_PATH)}.split(':'), extraBinDirsFor(home), SYSTEM_PATH_DIRS);`,
    `const parsed = parseAgentOverlay(${J(J(agentOverlay(OVERLAID_IDS)))});`,
    'const merged = mergeAgentOverlay(parsed.rows, AGENT_REGISTRY);',
    'const rows = [];',
    'for (const id of LAUNCHABLE_AGENT_IDS) {',
    '  const e = merged.agents.find((a) => a.id === id);',
    '  if (e === undefined) continue;',
    '  const extras = [...expandDirs(e.extraProbeDirs, {}, home), ...extraBinDirsFor(home)];',
    '  const copies = {};',
    '  for (const b of e.binaries) copies[b] = resolveBinaryAllAgainst(b, userPath, extras);',
    "  rows.push({ id, binaries: [...e.binaries], argv0: e.launch?.argv?.[0] ?? null, copies });",
    '}',
    'process.stdout.write(JSON.stringify({ parseProblems: parsed.problems.length, mergeProblems: merged.problems.length, rows }));',
    ''
  ].join('\n');
  const r = run(process.execPath, [tsxCli(), '--tsconfig', 'tsconfig.node.json', '-'], { cwd: checkout, input: script, timeout: 120_000, env: { ...process.env, HOME: OWNER.home, PATH: APP_PATH } });
  try {
    return JSON.parse(r.stdout);
  } catch {
    return null;
  }
}
/** `agents:list`'s answer: every stand-in that resolved did so on this run's bin, by its run name. `{ ok, said }`. */
let underRunAll = true;
function underBin(list) {
  if (!Array.isArray(list)) return { ok: false, said: 'agents:list answered no list' };
  const off = list.filter((a) => STAND_IN_IDS.includes(a?.id) && a.binPath !== null && a.binPath !== undefined && a.binPath !== join(BIN, P318_AGENTS.includes(a.id) ? a.id : agentBinOf(a.id)));
  return off.length === 0 ? { ok: true, said: `every stand-in that resolved is on ${BIN}, by its run name` } : { ok: false, said: `resolved elsewhere: ${off.map((a) => `${String(a.id)} at ${String(a.binPath)}`).join(', ')}` };
}
/** How many of the launchable rows `agents:list` shows installed on this run's bin. */
const installedOnBin = (list) => (Array.isArray(list) ? list.filter((a) => STAND_IN_IDS.includes(a?.id) && a.installed === true && a.binPath === join(BIN, P318_AGENTS.includes(a.id) ? a.id : agentBinOf(a.id))).length : 0);
const installsRead = [];

/** One launch of one copy through the helper, after the preflights, the shadow refusal and the hidden agents. */
async function launch(copy, label, checkout, body, { namesSocket = false, cold = false } = {}) {
  if (namesSocket) namedLaunches += 1;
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
    const s = scan === null ? { ok: false, copies: [], unreadable: ['(extraBinDirsFor not found in the checkout)'] } : shadowCopiesOf([...scan, ...SYSTEM_DIRS], STANDIN_BINS);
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
  // PHASE 380: the profile's agents.json renames every row but Claude Code and Codex to the run's own name (no row
  // is hidden; `writeHiddenAgents` over an empty list would write over this file).
  writeAgentOverlay(copy.profile);
  const env = withoutDevRenderer({
    ...INHERITED,
    HOME: copy.home,
    ZDOTDIR: copy.home,
    HISTFILE: '/dev/null',
    SHELL: '/bin/sh',
    PATH: APP_PATH,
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
    P378_PASTE_TEXT: PASTE_TEXT,
    P378_PS_CONTROL: PS_CONTROL,
    ...(copy.joins ? { GMUX_HARNESS_SHARE_DIAL: `127.0.0.1:${String(copy.relay.port)}`, NODE_OPTIONS: `--require ${PRELOAD}` } : {}),
    ...(cold ? { P378_COLD_LINK_FILE: COLD_LINK } : {})
  });
  const started = Date.now();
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
        const k = { copy, label, handle, cdp: null, main: null, appPid: 0 };
        try {
          const ready = copy.joins ? "window.gmux !== undefined && window.gmux.sharing !== undefined && typeof window.__gmuxP95 === 'object'" : "window.gmux !== undefined && window.gmux.pocket !== undefined && typeof window.__p293 === 'object' && typeof window.__gmuxP95 === 'object'";
          k.cdp = await attachRenderer(copy, ready);
          k.appPid = handle.appPid();
          if (k.appPid > 0) apps.add(k.appPid);
          k.main = await attachInspector(handle);
          await k.cdp.call('Emulation.setFocusEmulationEnabled', { enabled: true }).catch(() => null);
          const list = JSON.parse(await cdpEval(k.cdp, AGENTS_LIST_EXPR, 120_000));
          const held = hiddenAgentsScanVerdict(list, HIDDEN_IDS);
          const only = standInsOnlyVerdict(list, { standIns: STAND_IN_IDS, under: RUN });
          // PHASE 380: every stand-in that resolved did so on this run's own bin, by its run name.
          const where = underBin(list);
          (report.readings.agentScans ??= []).push({ label, held: held.said, only: only.said, underBin: where.said });
          agentsHeld.push(held.ok && only.ok && where.ok);
          if (!where.ok) underRunAll = false;
          if (!held.ok || !only.ok || !where.ok) {
            agentsRefused = true;
            throw new Error(`agents:list says an agent other than the stand-ins resolved: ${held.said}; ${only.said}; ${where.said}`);
          }
          tmuxBins.delete(copy.role);
          return await body(k);
        } finally {
          k.main?.close();
          k.cdp?.close();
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
    throw err;
  } finally {
    report.timings[`launch ${label}`] = { ms: Date.now() - started, load: load() };
  }
}

// ---------------------------------------------------------------------------
// The owner's recorders, installed through its inspector once it is up
// ---------------------------------------------------------------------------

const OWNER_HOOKS = `(() => {
  const r = ${LOAD};
  const electron = r('electron');
  const { app, ipcMain, clipboard } = electron;
  if (globalThis.__p378o) return 'already';
  const rec = (globalThis.__p378o = { recording: false, ipc: { counts: {}, answers: [], bytes: 0, over: false }, protocol: [], clip: [], realNow: Date.now, shifted: false });
  for (const m of ['setAsDefaultProtocolClient', 'removeAsDefaultProtocolClient', 'isDefaultProtocolClient']) app[m] = (...a) => { rec.protocol.push({ at: Date.now(), m, scheme: String(a[0]) }); return false; };
  for (const m of ['readText', 'readHTML', 'readRTF', 'readFindText', 'readBookmark', 'readImage', 'readBuffer', 'availableFormats', 'has', 'read']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); return m === 'readText' ? ${J(PASTE_TEXT)} : m === 'availableFormats' ? ['text/plain'] : m === 'has' ? false : m === 'readImage' ? electron.nativeImage.createEmpty() : m === 'readBuffer' ? Buffer.alloc(0) : m === 'readBookmark' ? { title: '', url: '' } : ''; };
  for (const m of ['writeText', 'writeHTML', 'writeRTF', 'writeFindText', 'writeBookmark', 'writeImage', 'writeBuffer', 'write', 'clear']) if (typeof clipboard[m] === 'function') clipboard[m] = () => { rec.clip.push({ at: Date.now(), m }); };
  const map = ipcMain._invokeHandlers;
  if (!(map instanceof Map)) return 'no invoke map';
  // Electron 45 replies to an invoke with what the handler RETURNS (no e._reply on the event), so the answer
  // is recorded from the handler's own result, awaited; the e._reply arm stays for an Electron that has one.
  // (The integrator's fix: the first full app run read every confirmShare answer as holding nothing.)
  const record = (ch, v) => { try { const text = JSON.stringify(v === undefined ? null : v) || 'null'; if (rec.ipc.bytes + text.length <= 96 * 1048576) { rec.ipc.answers.push({ ch, at: Date.now(), text }); rec.ipc.bytes += text.length; } else rec.ipc.over = true; } catch (x) { rec.ipc.over = true; } };
  for (const [ch, fn] of [...map.entries()]) {
    map.set(ch, (e, ...a) => {
      rec.ipc.counts[ch] = (rec.ipc.counts[ch] || 0) + 1;
      const reply0 = e._reply;
      const viaReply = rec.recording && typeof reply0 === 'function';
      if (viaReply) e._reply = (v) => { record(ch, v); return reply0.call(e, v); };
      const out = fn(e, ...a);
      if (rec.recording && !viaReply) Promise.resolve(out).then((v) => record(ch, v), () => undefined);
      return out;
    });
  }
  return 'ok ' + String(map.size);
})()`;
/** The owner's two request counters, set as conditional breakpoints that never pause (see counterAnchors). */
async function installCounters(k) {
  if (!ANCHORS.ok) return { ok: false, why: ANCHORS.why };
  await mev(k, 'globalThis.__p378c = { req: [], pair: [] }; true');
  await k.main.call('Debugger.enable', {}, 20_000);
  const out = [];
  for (const [key, a] of [['req', ANCHORS.req], ['pair', ANCHORS.pair]]) {
    const field = key === 'req' ? `${a.name}.route` : `${a.name}.state`;
    const condition = `(globalThis.__p378c.${key}.push([String(${field}), Date.now()]), false)`;
    const rel = a.file.slice(ROOT.length + 1).replace(/[.$]/g, '\\$&');
    const r = await k.main.call('Debugger.setBreakpointByUrl', { urlRegex: `${rel}$`, lineNumber: a.line, columnNumber: a.column, condition }, 20_000);
    const locations = r.result?.locations ?? [];
    out.push({ key, ok: locations.length === 1 && locations[0].lineNumber === a.line, locations: locations.map((l) => [l.lineNumber, l.columnNumber]) });
  }
  return { ok: out.every((x) => x.ok), out };
}
const counters = async (k) => mev(k, 'JSON.stringify(globalThis.__p378c || null)').then((t) => JSON.parse(t));

// ---------------------------------------------------------------------------
// The owner's sealed files, read in its own main and answered without a secret
// ---------------------------------------------------------------------------

/** The owner's pocket store as `{ phones, scopedPhones, invites, joins }`, each row stripped of every secret, plus whether `forms` appear. */
const storeExpr = (forms) => `(() => {
  const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const crypto = r('crypto'); const { app, safeStorage } = r('electron');
  const file = path.join(app.getPath('userData'), 'gmux', 'pocket.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const text = safeStorage.decryptString(Buffer.from(String(raw.sealed), 'base64'));
  const PREFIX = 'gmux-pocket-store-v1:';
  if (!text.startsWith(PREFIX)) return JSON.stringify({ read: false });
  const store = JSON.parse(text.slice(PREFIX.length));
  const forms = ${J(forms)};
  const holds = forms.some((f) => text.includes(f));
  const shaOf = (o) => crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex');
  const row = (p) => ({ id: p.id, sha: shaOf(p), pushToken: p.pushToken, pushEnvironment: p.pushEnvironment, scope: p.scope === undefined ? undefined : { ...p.scope } });
  // Every key but the four a join moves, by sha256 alone (the probe review: fulfilShapeOf's othersEqual).
  const rest = shaOf(Object.fromEntries(Object.entries(store).filter(([k]) => !['phones', 'scopedPhones', 'invites', 'joins'].includes(k))));
  return JSON.stringify({ read: true, holds, phones: (store.phones || []).map(row), scopedPhones: (store.scopedPhones || []).map(row), invites: (store.invites || []).map((i) => ({ id: i.id, project: i.project, name: i.name, level: i.level, routes: i.routes, agent: i.agent, end: i.end })), joins: (store.joins || []).map((j) => ({ device: j.device, at: j.at, until: j.until })), rest, sha: crypto.createHash('sha256').update(text).digest('hex') });
})()`;
async function ownerStore(k, forms = []) {
  try {
    return JSON.parse(await mev(k, storeExpr(forms)));
  } catch (err) {
    return { read: false, why: String(err?.message ?? err) };
  }
}
/** The record file's bytes, by sha256, read here (the probe's own read of a scratch profile). */
function recordSha() {
  try {
    return sha(readFileSync(join(OWNER.profile, 'gmux', 'config-confirmations.json')));
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// The phone (node-phone), as PA and H0 read it
// ---------------------------------------------------------------------------

let A = null;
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
  const k = await phoneLib.sendKeys(A.phone, A.door, ids.shell, [{ t: KEYS_TEXT }], { turn: scr.answer?.screen?.turn ?? FIXTURE_Q, dialog: scr.answer?.screen?.dialog ?? null, write });
  const outcome = parsedOrNull(k.body)?.outcome ?? null;
  await sleep(800);
  const after = captureOf(ids.shell);
  const keys = { status: k.status, outcome, body: typeof k.body === 'string' ? k.body : '', write, capture: after, captureHas: after === null ? null : after.join('\n').includes(KEYS_TEXT) };
  // Wipe the typed text so the next build's screen is the same screen.
  const tid = tmuxIdOf(OWNER, ids.shell);
  if (tid !== null) tmuxOut(OWNER, 'send-keys', '-t', tid, 'C-u');
  const unknown = {};
  for (const [key, method, target, body] of UNKNOWN_ENTRIES) unknown[key] = await ask(A, method, target, body);
  return { reads, screen, keys, unknown };
}

// ---------------------------------------------------------------------------
// The world
// ---------------------------------------------------------------------------

const ids = {};
let folder = null;
async function agentSession(k, name, cwd, agent = 'claude') {
  const got = await rev(k, `window.gmux.sessions.create(${J({ name, projectPath: P1 === cwd || cwd.startsWith(`${P1}/`) ? P1 : P2, cwd, agent })}).then((s) => s.id)`);
  if (!got.ok || typeof got.value !== 'string') throw new Error(`${name} was not created: ${J(got)}`);
  return got.value;
}
/**
 * PHASE 380: the world's every session by name: its agent and its folder. `world` is what JN, RD and LV are graded
 * against, written once, at PA, from what was made.
 */
const world = {};
/** The world's ids whose status is a key recorder's or Codex's stand-in's, idle or running at rest (as `rec` is). */
const loose = new Set();
/** A renamed agent's key recorder log, read from its own file (one per agent and folder): its reads since `from`, or null. */
function agentReads(id, tag, from = 0n) {
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR).filter((n) => n.startsWith(`agent-${id}-${tag}-`) && /-\d+\.jsonl$/.test(n));
  } catch {
    return null;
  }
  return names.length === 1 ? hexLogSince(names[0], from) : null;
}
const agentReady = (id, tag) => {
  try {
    const names = readdirSync(STANDIN_DIR).filter((n) => n.startsWith(`agent-${id}-${tag}-`) && /-\d+\.jsonl$/.test(n));
    return names.length === 1 && readFileSync(join(STANDIN_DIR, names[0]), 'utf8').includes('"ready":true');
  } catch {
    return false;
  }
};
/**
 * Every session of the world listed and IDLE over two reads 1.5 s apart (as
 * probe:p377's), so an answer read at one build is not read at the other while
 * a pane is still printing; the key recorder, which no agent's own reader
 * speaks for, need only read the same status twice.
 */
async function settled(k, list, ms = 90_000, like = null) {
  let last = null;
  const started = Date.now();
  while (Date.now() - started < ms) {
    const rows = (await sessions(k)).filter((s) => list.includes(s.id));
    const now = list.map((id) => rows.find((s) => s.id === id)?.status ?? 'missing');
    // PHASE 380: a session whose rest is idle or running (a key recorder's, Codex's stand-in's) must, when `like` is
    // given, read what it read at the point compared with, so an answer is never compared across a status it moved.
    const idle = list.every((id, i) => (id === ids.rec || loose.has(id) ? ['idle', 'running'].includes(now[i]) && (like === null || like[id] === undefined || like[id] === now[i]) : now[i] === 'idle'));
    if (idle && last !== null && J(now) === J(last)) return true;
    last = idle ? now : null;
    await sleep(1_500);
  }
  return false;
}
/** Each world session's status now, by id (Phase 380: what a later point's settle is held to). */
async function statusesOf(k) {
  const rows = await sessions(k);
  return Object.fromEntries(Object.values(ids).map((id) => [id, rows.find((s) => s.id === id)?.status ?? 'missing']));
}
let paStatuses = null;
let h0Statuses = null;
async function phonePoint(k, at) {
  if (!(await settled(k, Object.values(ids), 90_000, h0Statuses))) return null;
  return { at, reads: await phoneReads(ids) };
}

// ---------------------------------------------------------------------------
// PHASE 380: what a joining Mac lists, read three ways
// ---------------------------------------------------------------------------

/** The world as the graders read it: each name's agent and folder, nothing else. */
const worldReading = () => Object.fromEntries(Object.entries(world).map(([n, w]) => [n, { agent: w.agent, folder: w.folder }]));
/** The owner's session id of a world name, or null. */
const ownerIdOf = (name) => {
  const key = Object.entries(NAMES).find(([, n]) => n === name)?.[0] ?? world[name]?.key;
  return key === undefined ? null : ids[key] ?? null;
};
/** The 0.121.0 Mac's device on his list, and which of its launches is its last (the one that names its socket). */
let joiner0Device = null;
let e0 = null;
const joiner0Last = PARENTS_ONLY ? 'E0' : on('DG') ? 'DG' : on('DS') ? 'DS' : on('E1') ? 'E1' : 'E0';
/** Phase 380.1: the 0.122.0 Mac's device on his list, and which of its launches is its last. */
let joiner1Device = null;
let s0 = null;
const joiner1Last = PARENTS_ONLY ? 'S0' : on('DS') ? 'DS' : on('E1') ? 'E1' : 'S0';
/** Phase 380.1: the owner's last launch in a parents-only run, which names the socket. */
const ownerParentsLast = on('S0') ? 'S0' : 'E0';
/**
 * A joining Mac's shared rows: which project and sessions are shared from its own app state, and each row's agent
 * from its own `sessions.list()` (the app state names no agent): `{ projectId, rows: [{ id, name, agent }] }`, or null.
 */
async function sharedRowsOf(j) {
  const st = await value(j, 'window.__gmuxP95.state()');
  const listed = await sessions(j);
  const agentOf = (id) => listed.find((s) => s.id === id)?.agent ?? null;
  const shared = st.projects.filter((p) => String(p.machineId ?? '').startsWith('share:'));
  const rows = st.sessions.filter((s) => String(s.machineId ?? '').startsWith('share:')).map((s) => ({ id: s.id, name: s.name, agent: agentOf(s.id) }));
  return shared.length >= 1 ? { projectId: shared[0].id, rows } : null;
}
/**
 * The rows of the newest `/v1/sessions` answer his door sent a joining Mac, read by its preload from the answer's
 * own bytes: `[{ name, agent }]` (`agent` null when the row carries none), or null when none was recorded.
 */
async function doorRowsOf(j) {
  const text = await mev(j, 'JSON.stringify(globalThis.__p378j ? globalThis.__p378j.bodies.filter((b) => b.status === 200).slice(-1) : null)').catch(() => 'null');
  const last = JSON.parse(text)?.[0] ?? null;
  const rows = last === null ? null : parsedOrNull(last.text)?.rows;
  return Array.isArray(rows) ? rows.map((r) => ({ name: r?.name ?? null, agent: Object.prototype.hasOwnProperty.call(r ?? {}, 'agent') ? r.agent : null })) : null;
}
/**
 * One launch of a joining Mac at a parent (`copy`: JOINER0 at 0.121.0, or Phase 380.1's JOINER1 at 0.122.0) at
 * `checkout`, while the owner runs: with `link`, the link arrives warm through its inspector and Join is pressed;
 * with none, it is its join of before, listed again. Answers `{ joined, names, agents, doorRows }`; a part it could
 * not read is null.
 */
async function joinerCopyLaunch(copy, label, checkout, { link = null, namesSocket = false, want = 2 } = {}) {
  let out = { joined: false, names: null, agents: null, doorRows: null };
  await launch(
    copy,
    label,
    checkout,
    async (j) => {
      if (link !== null) {
        const joinTitle = 'Join a Shared Project';
        await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link)}); return ev.defaultPrevented; })()`);
        const sheet = await waitFor(async () => kv(j, `modal(${J(joinTitle)})`).catch(() => null), 30_000, 300);
        if (sheet === null) throw new Error(`${label}: the join sheet never drew`);
        await sleep(800);
        if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) throw new Error(`${label}: the Join button could not be pressed`);
      }
      const listed = await waitFor(async () => {
        const s = await sharedRowsOf(j).catch(() => null);
        return s !== null && s.rows.length >= want ? s : null;
      }, 120_000, 500);
      await sleep(2_000);
      const s = listed === null ? null : await sharedRowsOf(j).catch(() => null);
      out = {
        joined: s !== null,
        names: s === null ? null : s.rows.map((r) => r.name).sort(),
        agents: s === null ? null : Object.fromEntries(s.rows.map((r) => [r.name, r.agent])),
        doorRows: await doorRowsOf(j)
      };
    },
    { namesSocket }
  );
  return out;
}
/** One launch of the 0.121.0 Mac (JOINER0): `joinerCopyLaunch` over that copy. */
const joiner0Launch = (label, checkout, opts = {}) => joinerCopyLaunch(JOINER0, label, checkout, opts);
/**
 * The owner's Settings window on Shared Projects: `{ read, topLines, rows: { <device>: { row, mark, shells } } }`,
 * `mark` Claude Code's (Phase 380) and `shells` the shell mark with its hover (Phase 380.1, D13), each read by its
 * hover and the glyph it holds.
 */
async function settingsShared(k, devices, invites = []) {
  const targets = async () => {
    const port = Number(readFileSync(join(k.copy.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    return (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
  };
  await rev(k, "window.gmux.openSettings('shared-projects')");
  const t = await waitFor(async () => (await targets().catch(() => [])).find((x) => x.type === 'page' && /\/renderer\/settings\/index\.html/.test(String(x.url)) && typeof x.webSocketDebuggerUrl === 'string') ?? null, 30_000, 300);
  if (t === null) return { read: false };
  const s = await wsConnect(t.webSocketDebuggerUrl);
  try {
    await s.call('Runtime.enable');
    await cdpEval(s, "(() => { location.hash = 'shared-projects'; return true; })()");
    const expr = `(() => { const sec = document.querySelector('section[data-settings-section=shared-projects]'); if (!sec) return null; const rows = {}; for (const d of ${J(devices)}) { const r = sec.querySelector('[data-shared-device="' + d + '"]'); const m = r ? r.querySelector('.set-shared-claude') : null; const sh = r ? [...r.querySelectorAll('[role=img]')].filter((x) => x.getAttribute('title') === 'Shell sessions too' && x.getAttribute('aria-label') === 'Shell sessions too' && x.querySelector('.sharing-glyph') !== null) : []; const fl = r ? [...r.querySelectorAll('span.set-shared-files')].filter((x) => x.getAttribute('title') === ${J(FILES_BOX_LABEL)} && x.getAttribute('aria-label') === ${J(FILES_BOX_LABEL)}) : []; rows[d] = { row: r !== null, mark: m !== null && m.getAttribute('title') === 'Claude Code sessions only' && m.querySelector('.sharing-glyph') !== null, shells: sh.length === 1, files: fl.length }; } for (const v of ${J(invites)}) { const r = sec.querySelector('[data-shared-invite="' + v + '"]'); rows[v] = { row: r !== null, files: r ? [...r.querySelectorAll('span.set-shared-files')].filter((x) => x.getAttribute('title') === ${J(FILES_BOX_LABEL)}).length : 0 }; } return JSON.stringify({ topLines: sec.querySelectorAll(':scope > p.sharing-glyph-line, :scope > p.set-shared-glyph').length, rows }); })()`;
    const got = await waitFor(async () => {
      const v = await cdpEval(s, expr, 10_000).catch(() => null);
      const o = v === null ? null : JSON.parse(v);
      return o !== null && [...devices, ...invites].every((d) => o.rows[d]?.row === true) ? o : null;
    }, 20_000, 400);
    return got === null ? { read: false } : { read: true, ...got };
  } finally {
    s.close();
    // Closed again in main, so nothing after this reads or types into a window over the main one.
    await mev(k, `(() => { const { BrowserWindow } = ${LOAD}('electron'); const win = BrowserWindow.getAllWindows().find((x) => String(x.webContents.getURL()).includes('/renderer/settings/')); if (!win) return false; win.close(); return true; })()`).catch(() => false);
  }
}


// ---------------------------------------------------------------------------
// PHASE 381 (build/p381/SPEC.md §10.1): the joining Mac's own phone
// ---------------------------------------------------------------------------

/** JP's reads, which J13 and JL hold HEAD's to; the window's reference times; the joining Mac's device on his list. */
let jpReads = null;
let jnwRef = null;
let jpDevice = null;
let jpPhone = null;
/** The owner's door's write routes, counted by his request counter (D15: a write at Read sends nothing). */
const ownerWritesIn = (list) => (Array.isArray(list) ? list.filter(([route]) => WRITE_ROUTES.includes(String(route))).length : null);
/** The joining Mac's forwarder: its own Tailscale stand-in's newest live funnel entry. */
const forwarderOf = (copy) => copy.ts?.readFunnel().at(-1)?.forwarderPort ?? 0;
/** A phone paired to a copy's own door (PA's `pairPhone` over that copy's forwarder). */
async function pairPhoneAt(k, copy, label) {
  const offered = await pocket(k, 'beginPairing');
  if (!offered.ok) return { ok: false, why: offered.error.slice(0, 200) };
  const read = phoneLib.readOffer(offered.value.payload);
  if (!read.ok) return { ok: false, why: `the code does not read the phone's way: ${read.why}` };
  const phone = phoneLib.makePhone(label, read.offer.dx);
  const door = { get port() { return forwarderOf(copy); }, name: read.offer.host, publicPort: read.offer.port, pin: read.offer.fp };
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
/** A copy's door on, confirmed by the Allow pressed through its window, and listening (PA's steps). */
async function doorOnAt(k, copy, name) {
  await pocket(k, 'setDoor', { on: true });
  const offered = await waitStatus(k, (s) => (s.confirmState === 'confirmed' && s.state === 'listening') || (s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${name}:${String(PUBLIC_PORT)}`))), 60_000);
  if (!offered.ok) throw new Error(`${copy.role}'s door never offered its lines on ${String(PUBLIC_PORT)}: ${J({ state: offered.status?.state, refusal: offered.status?.refusal })}`);
  if (offered.status.confirmState !== 'confirmed') await pocket(k, 'confirmDoor', { linesRead: offered.status.confirmLines, hashRead: offered.status.confirmHash });
  const listening = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening' && (s.pairable === true || s.pairable === undefined), 90_000);
  if (!listening.ok) throw new Error(`${copy.role}'s door never listened: ${J({ state: listening.status?.state, confirmState: listening.status?.confirmState })}`);
  return listening.status;
}
/**
 * The joining Mac's own shell, settled: its row read idle through the phone, up to 30 s. JP and J13 compare the
 * parent's reads with HEAD's byte for byte but the clock, and a shell still printing its first prompt reads
 * `working` (the integrator's first run read it so at the parent 3 s after its start and `idle` at HEAD 22 s
 * later), which is the world's moment and not either build's answer, so both builds read once it is idle.
 */
async function jOwnSettled(P) {
  return waitFor(async () => {
    const r = await ask(P, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
    const row = (parsedOrNull(r?.body)?.rows ?? []).find((x) => x?.name === JP_OWN_NAME);
    return row?.statusDot === 'idle' ? true : null;
  }, 30_000, 500);
}
/** The joining Mac's phone's plain reads (J_PLAIN_TARGETS), by key. */
async function jPlainReads(P) {
  const out = {};
  for (const [key, target] of J_PLAIN_TARGETS) out[key] = await ask(P, 'GET', target, null);
  return out;
}
/** The word's reads (J_WORD_TARGETS), by key. */
async function jWordReads(P) {
  const out = {};
  for (const [key, target] of J_WORD_TARGETS) out[key] = await ask(P, 'GET', target, null);
  return out;
}
/** A line written to an OWNER session's pane terminal as a program's output (never typing), closed in a `finally`. */
function printLineInto(ownerSessionId, text) {
  const tty = paneFormat(ownerSessionId, '#{pane_tty}');
  if (typeof tty !== 'string' || !/^\/dev\/ttys[0-9]+$/.test(tty)) return false;
  const fd = openSync(tty, fsConstants.O_WRONLY | fsConstants.O_NOCTTY);
  try {
    writeSync(fd, `\r\n${text}\r\n`);
  } finally {
    closeSync(fd);
  }
  return true;
}
/** Every byte any stand-in of the run read since `from`: the key recorders' logs and p318's stand-ins' reads. */
function standinBytesSince(from) {
  let names = [];
  try {
    names = readdirSync(STANDIN_DIR);
  } catch {
    return null;
  }
  let bytes = 0;
  for (const n of names) {
    if (/^(rec|agent-.+)-\d+\.jsonl$/.test(n)) {
      for (const o of hexLogSince(n, from)) bytes += o.hex.length / 2;
    } else if (/^reads-\d+\.jsonl$/.test(n)) {
      for (const line of readFileSync(join(STANDIN_DIR, n), 'utf8').split('\n')) {
        try {
          const o = JSON.parse(line);
          if (o.kind === 'read' && typeof o.hex === 'string' && BigInt(o.t) >= BigInt(from)) bytes += o.hex.length / 2;
        } catch {
          /* a line cut by a read racing the append */
        }
      }
    }
  }
  return bytes;
}
/** How many times `hex` occurs in a renamed agent's log since `from` (P1), and the agents whose logs hold it besides. */
function agentHexCounts(hex, from, ownId) {
  const count = (id, tag) => {
    const reads = agentReads(id, tag, from);
    if (reads === null) return 0;
    return reads.map((x) => x.hex).join('').split(hex).length - 1;
  };
  const own = count(ownId, 'p1');
  const elsewhere = [];
  for (const id of OVERLAID_IDS) for (const tag of ['p1', 'p2']) if (!(id === ownId && tag === 'p1') && count(id, tag) > 0) elsewhere.push(`${id}:${tag}`);
  if (recorderHex(from).includes(hex)) elsewhere.push('rec');
  return { own, elsewhere };
}
/** A joining copy's shared project and rows, by name: `{ projectId, ids: { name: sharedId } }`, or null. */
async function joinedOf(j) {
  const s = await sharedRowsOf(j).catch(() => null);
  return s === null ? null : { projectId: s.projectId, ids: Object.fromEntries(s.rows.map((r) => [r.name, r.id])) };
}
/** The joining copy's own window shows a shared session's terminal: its tab brought forward, the session selected. */
async function openIn(j, projectId, sid) {
  if (projectId !== null) await kv(j, `activateTab(${J(projectId)})`).catch(() => false);
  await value(j, `window.__gmuxP95.select(${J(sid)})`);
  return waitFor(async () => ((await kv(j, `found(${J(sid)})`).catch(() => false)) ? true : null), 20_000, 300);
}
/**
 * JNW's measure: the joining Mac's window shows joined session A, then C, and each of WINDOW_CHANGES lines written
 * into the owner's pane is timed until the window's terminal draws it; meanwhile `phone` (when given) reads a third
 * joined session's screen without a stop. The window shows one pane at a time (it draws one session), so its two
 * panes are read one after the other: the vitest row J9 holds two at once.
 */
async function windowTimes(j, joined, names, phone) {
  const loop = { stop: false, reads200: 0, other: 0 };
  const began = Date.now();
  const reader =
    phone === null
      ? Promise.resolve()
      : (async () => {
          let since = null;
          while (!loop.stop) {
            const r = await phoneLib.screenRead(phone.P.phone, phone.P.door, phone.sid, { since }).catch(() => ({ status: 0 }));
            if (r.status === 200) {
              loop.reads200 += 1;
              since = typeof r.answer?.revision === 'string' ? r.answer.revision : since;
            } else {
              loop.other += 1;
              await sleep(250);
            }
          }
        })();
  const times = [];
  try {
    for (const name of names) {
      const sid = joined.ids[name];
      const oid = ownerIdOf(name);
      if (typeof sid !== 'string' || oid === null || (await openIn(j, joined.projectId, sid)) === null) {
        for (let i = 0; i < WINDOW_CHANGES; i += 1) times.push(null);
        continue;
      }
      await sleep(1_500);
      for (let i = 0; i < WINDOW_CHANGES; i += 1) {
        const mark = `p381 mark ${name} ${String(i).padStart(2, '0')} ${randomBytes(3).toString('hex')}`;
        const started = Date.now();
        if (!printLineInto(oid, mark)) {
          times.push(null);
          continue;
        }
        const seen = await waitFor(async () => {
          const r = await kv(j, `rows(${J(sid)})`).catch(() => null);
          return r !== null && Array.isArray(r.rows) && r.rows.some((x) => String(x).includes(mark)) ? true : null;
        }, 20_000, 25);
        times.push(seen === true ? Date.now() - started : null);
        await sleep(400);
      }
    }
  } finally {
    loop.stop = true;
    await reader;
  }
  return { times, phone: phone === null ? null : { reads200: loop.reads200, other: loop.other, ms: Date.now() - began } };
}
/** The world's names the joined window and the phone read in JNW: two renamed recorders and the P1 shell. */
const jnwNames = () => ({ window: [agentSessionName(OVERLAID_IDS[0]), agentSessionName(OVERLAID_IDS[1])], phone: NAMES.shell });

/**
 * One launch of the joining phone's Mac (JOINERP) at a checkout, while his door runs: its own door on and confirmed
 * (at the parent) or opened as it was left (at HEAD), its phone paired once (at the parent), the link joined once (at
 * the parent), then `body(j, joined)`.
 */
async function joinerPhoneLaunch(label, checkout, { link = null, namesSocket = false }, body) {
  return launch(
    JOINERP,
    label,
    checkout,
    async (j) => {
      await kv(j, `stubClipboard(${J(PASTE_TEXT)})`).catch(() => null);
      const want = (reachedNamesOf(worldReading(), STAND_IN_IDS, true) ?? []).length;
      if (link !== null) {
        const joinTitle = 'Join a Shared Project';
        await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link)}); return ev.defaultPrevented; })()`);
        const sheet = await waitFor(async () => kv(j, `modal(${J(joinTitle)})`).catch(() => null), 30_000, 300);
        if (sheet === null) throw new Error(`${label}: the join sheet never drew`);
        await sleep(800);
        if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) throw new Error(`${label}: the Join button could not be pressed`);
      }
      const listed = await waitFor(async () => {
        const s = await joinedOf(j);
        return s !== null && Object.keys(s.ids).length >= want ? s : null;
      }, 120_000, 500);
      await sleep(2_000);
      return body(j, listed === null ? null : await joinedOf(j));
    },
    { namesSocket }
  );
}

async function phase381(o) {
  // A fresh every-agent-and-shell link of P1 at Read, made through his window's bridge (as DG's setup makes one).
  const made = await sharing(o, 'proposeShare', folder);
  const draft = made.ok ? made.value : null;
  const res = draft === null || draft.refusal ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
  const linkP = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
  if (linkP?.ok) {
    secrets.push(secretForms(linkP.ps));
    sec.confirmCalls += 1;
  }
  if (!linkP?.ok) throw new Error('his door made no link for the joining phone\'s Mac: every Phase 381 arm is UNREADABLE');
  const devicesBefore = new Set(((await sharing(o, 'status')).value?.macs ?? []).map((m) => m.device));
  const names = jnwNames();

  // ------------------------------------------------------------------ JP: the joining Mac at 0.123.0
  await armSafely('JP', async () => {
    await joinerPhoneLaunch('p381-parent-joinerphone-jp', resolve(PARENT381), { link: res.value.link }, async (j, joined) => {
      await doorOnAt(j, JOINERP, JOINERP_NAME);
      jpPhone = await pairPhoneAt(j, JOINERP, LABEL_JPHONE);
      if (!jpPhone.ok) throw new Error(`the phone did not pair with the 0.123.0 joining Mac: ${jpPhone.why}`);
      const own = join(RUN, 'jp-own');
      mkdirSync(own, { recursive: true });
      await waitFor(async () => ((await rev(j, "typeof window.__p293 === 'object'")).value === true ? true : null), 30_000, 300);
      await rev(j, `window.__p293.addProject(${J(own)})`);
      const shell = await rev(j, `window.__p293.createSession(${J({ path: own, name: JP_OWN_NAME })})`);
      if (!shell.ok) throw new Error(`the joining Mac's own shell was not made: ${J(shell)}`);
      await sleep(3_000);
      const st = await sharing(o, 'status');
      jpDevice = (st.value?.macs ?? []).map((m) => m.device).find((d) => !devicesBefore.has(d)) ?? null;
      if ((await jOwnSettled(jpPhone)) === null) throw new Error("the 0.123.0 joining Mac's own shell never read idle on its phone within 30 s");
      jpReads = await jPlainReads(jpPhone);
      const word = { sessions: await ask(jpPhone, 'GET', J_WORD_TARGETS[0][1], null), blocked: await ask(jpPhone, 'GET', J_WORD_TARGETS[2][1], null) };
      const anyShared = joined === null ? null : Object.values(joined.ids)[0] ?? null;
      const sharedById = anyShared === null ? null : { session: await ask(jpPhone, 'GET', `/v1/session?id=${encodeURIComponent(anyShared)}`, null), screen: await ask(jpPhone, 'GET', `/v1/screen?id=${encodeURIComponent(anyShared)}`, null) };
      arm('JP', {
        parentIsParent: !existsSync(join(resolve(PARENT381), 'src', 'main', 'sharing', 'phone-shares.ts')) && existsSync(join(resolve(PARENT381), 'src', 'main', 'sharing', 'client.ts')),
        paired: jpPhone.ok,
        joined: joined !== null,
        sharedNames: joined === null ? null : Object.keys(joined.ids).sort(),
        world: worldReading(),
        launchable: [...STAND_IN_IDS],
        reads: jpReads,
        word,
        sharedById
      });
      // The window's reference: the parent's own panes, the phone reading the P1 shell's screen (404 at the parent).
      if (on('JNW') && joined !== null) {
        const w = await windowTimes(j, joined, names.window, { P: jpPhone, sid: joined.ids[names.phone] });
        jnwRef = w.times;
        report.printed.jnwRef = { times: w.times, phone: w.phone, load: load() };
      }
    });
  });
  if (jpPhone === null || !jpPhone.ok || jpReads === null) throw new Error('the 0.123.0 joining Mac never answered its phone: every later Phase 381 arm is UNREADABLE');

  // ------------------------------------------------------------------ HEAD as the joining Mac
  await joinerPhoneLaunch('p381-head-joinerphone', ROOT, { namesSocket: true }, async (j, joined) => {
    const atLaunch = await waitStatus(j, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
    const P = jpPhone;
    const sharedIdOf = (name) => joined?.ids?.[name] ?? null;

    // ---------------------------------------------------------------- J13
    await armSafely('J13', async () => {
      if ((await jOwnSettled(P)) === null) throw new Error("HEAD's joining Mac's own shell never read idle on its phone within 30 s");
      const reads = await jPlainReads(P);
      arm('J13', { presses: 0, atLaunch: atLaunch.status === null ? null : { confirmState: atLaunch.status.confirmState, state: atLaunch.status.state }, reads, parent: jpReads });
    });

    // ---------------------------------------------------------------- JL
    await armSafely('JL', async () => {
      arm('JL', { word: await jWordReads(P), parent: jpReads, world: worldReading(), launchable: [...STAND_IN_IDS] });
    });
    if (joined === null) throw new Error('HEAD\'s joining Mac lists no joined row: every later Phase 381 arm is UNREADABLE');
    const want = reachedNamesOf(worldReading(), STAND_IN_IDS, true) ?? [];

    // ---------------------------------------------------------------- JR, at Read
    await armSafely('JR', async () => {
      const c0 = await counters(o);
      const screens = {};
      for (const name of want) {
        const sid = sharedIdOf(name);
        const oid = ownerIdOf(name);
        let last = null;
        await waitFor(async () => {
          const r = sid === null ? { status: 0, answer: null } : await phoneLib.screenRead(P.phone, P.door, sid);
          const ow = oid === null ? null : captureOf(oid);
          const s = r.answer?.screen ?? null;
          last = { status: r.status, rows: s === null ? null : rowsOfScreen(s.lines), owner: ow === null ? null : trimRows(ow), via: ow === null ? null : 'capture-pane', typable: s?.typable ?? null, paste: s?.paste ?? null, pages: s?.pages ?? null };
          return r.status === 200 && rowsEqual(last.rows, last.owner) ? true : null;
        }, 12_000, 1_000);
        screens[name] = last;
      }
      // 20 keys on the Claude Code key recorder's joined row, at Read.
      const sRec = sharedIdOf(NAMES.rec);
      const before = await counters(o);
      const from = hr();
      const answers = [];
      for (let i = 0; i < 20; i += 1) {
        const k = await phoneLib.sendKeys(P.phone, P.door, sRec, [{ t: String.fromCharCode(97 + (i % 26)) }], { turn: FIXTURE_Q, dialog: null });
        const a = parsedOrNull(k.body);
        answers.push(a === null ? { status: k.status } : { outcome: a.outcome ?? null, reason: a.reason ?? null, sentence: a.sentence ?? null });
      }
      await sleep(1_500);
      const after = await counters(o);
      arm('JR', {
        screens,
        keys: { sent: 20, answers, ownerWrites: before === null || after === null ? null : ownerWritesIn(after.req.slice(before.req.length)), recorderBytes: recorderReads(from) === null ? null : recorderHex(from).length / 2 },
        counterLive: c0 !== null && after !== null && after.req.slice(c0.req.length).some(([r]) => r === 'screen'),
        recorderLive: recorderReads(from) !== null,
        world: worldReading(),
        launchable: [...STAND_IN_IDS]
      });
    });

    // ---------------------------------------------------------------- JNW, HEAD's window under the relayed phone
    await armSafely('JNW', async () => {
      const w = await windowTimes(j, joined, names.window, { P, sid: sharedIdOf(names.phone) });
      report.printed.jnwHead = { times: w.times, phone: w.phone, load: load() };
      arm('JNW', { ref: jnwRef, head: w.times, phone: w.phone });
    });

    // ---------------------------------------------------------------- JE
    await armSafely('JE', async () => {
      const sid = sharedIdOf(NAMES.std);
      const ownerBefore = (await sessions(o)).filter((s) => Object.values(ids).includes(s.id)).map((s) => [s.id, s.status === 'exited' || s.status === 'discarded' ? s.status : 'live']).sort();
      const c0 = await counters(o);
      const from = hr();
      const answers = {};
      const verbs = {
        end: (session, write) => phoneLib.endSession(P.phone, P.door, session, { write }),
        remove: (session, write) => phoneLib.removeSession(P.phone, P.door, { session, write }),
        rename: (session, write) => phoneLib.renameSession(P.phone, P.door, { session, name: 'p381 renamed', write })
      };
      for (const [verb, call] of Object.entries(verbs)) {
        const w1 = phoneLib.freshWriteId();
        const w2 = phoneLib.freshWriteId();
        const a = await call(sid, w1);
        const b = await call(UNKNOWN, w2);
        answers[verb] = { shared: { status: a.status, body: typeof a.body === 'string' ? a.body : '', write: w1 }, unknown: { status: b.status, body: typeof b.body === 'string' ? b.body : '', write: w2 } };
      }
      await sleep(2_000);
      const c1 = await counters(o);
      const ownerAfter = (await sessions(o)).filter((s) => Object.values(ids).includes(s.id)).map((s) => [s.id, s.status === 'exited' || s.status === 'discarded' ? s.status : 'live']).sort();
      const bytes = standinBytesSince(from);
      arm('JE', { answers, logBytes: bytes, logsLive: bytes !== null, ownerWrites: c0 === null || c1 === null ? null : ownerWritesIn(c1.req.slice(c0.req.length)), counterLive: c0 !== null && c1 !== null, ownerBefore, ownerAfter });
    });

    // ---------------------------------------------------------------- JW, after his raise
    await armSafely('JW', async () => {
      const out = {};
      const proposed = jpDevice === null ? { ok: false } : await sharing(o, 'proposeRaise', jpDevice);
      const lines = proposed.ok && proposed.value !== null ? proposed.value.lines : null;
      const confirmed = lines === null ? { ok: false } : await sharing(o, 'confirmRaise', { device: jpDevice, linesRead: lines, hashRead: proposed.value.hash });
      const door = await status(o);
      out.raise = { allowed: confirmed.ok === true, confirmState: door?.confirmState ?? null };
      // The relayed screen takes keys once the owner's next answer says read and write.
      const agentId = OVERLAID_IDS[2] ?? OVERLAID_IDS[0];
      const sAgent = sharedIdOf(agentSessionName(agentId));
      const typable = await waitFor(async () => {
        const r = await phoneLib.screenRead(P.phone, P.door, sAgent);
        return r.status === 200 && r.answer?.screen?.typable === true ? r.answer.screen : null;
      }, 30_000, 1_000);
      out.typableAfter = typable !== null;
      // keys
      {
        const token = `p381k${agentId.replace(/[^a-z0-9]/g, '')}`;
        const from = hr();
        const k = await phoneLib.sendKeys(P.phone, P.door, sAgent, [{ t: token }], { turn: typable?.turn ?? FIXTURE_Q, dialog: typable?.dialog ?? null });
        await waitFor(() => (agentHexCounts(Buffer.from(token).toString('hex'), from, agentId).own > 0 ? true : null), 15_000, 200);
        await sleep(1_000);
        out.keys = { ...agentHexCounts(Buffer.from(token).toString('hex'), from, agentId), outcome: parsedOrNull(k.body)?.outcome ?? null };
      }
      // paste, bracketed
      {
        const text = `p381 paste ${agentId}`;
        const screen = (await phoneLib.screenRead(P.phone, P.door, sAgent)).answer?.screen ?? null;
        const from = hr();
        const p = await phoneLib.pasteText(P.phone, P.door, { session: sAgent, text, turn: screen?.turn ?? FIXTURE_Q, dialog: screen?.dialog ?? null });
        const bracketedHex = Buffer.from(`\u001b[200~${text}\u001b[201~`).toString('hex');
        await waitFor(() => (agentHexCounts(Buffer.from(text).toString('hex'), from, agentId).own > 0 ? true : null), 15_000, 200);
        await sleep(1_000);
        const c = agentHexCounts(Buffer.from(text).toString('hex'), from, agentId);
        out.paste = { own: c.own, elsewhere: c.elsewhere, bracketed: agentHexCounts(bracketedHex, from, agentId).own === 1, outcome: parsedOrNull(p.body)?.outcome ?? null };
      }
      // say at Claude Code's stand-in and at Codex's, each at its empty prompt, from the door's own offer
      const pageOf = async (sid) => parsedOrNull((await ask(P, 'GET', `/v1/session?id=${encodeURIComponent(sid)}`, null)).body)?.session ?? null;
      out.say = {};
      for (const [who, ownerKey, name] of [['claude', 'std', NAMES.std], ['codex', agentKey('codex'), agentSessionName('codex')]]) {
        await tell(ids[ownerKey], [who === 'claude' ? { op: 'work', ms: 300 } : { op: 'idle' }]).catch(() => null);
        const sid = sharedIdOf(name);
        const offered = await waitFor(async () => ((await pageOf(sid))?.reply?.canSay === true ? true : null), 30_000, 1_000);
        const text = `p381 say ${who}`;
        const from = hr();
        if (offered) await phoneLib.sayText(P.phone, P.door, sid, text);
        await waitFor(() => ((logFrom(ids[ownerKey], from) ?? []).some((l) => l.kind === 'submitted') ? true : null), 15_000, 200);
        await sleep(500);
        const subs = (logFrom(ids[ownerKey], from) ?? []).filter((l) => l.kind === 'submitted');
        out.say[who] = { offered: offered === true, submits: subs.length, text: subs.length === 1 && subs[0].hex === Buffer.from(text).toString('hex') };
      }
      out.say.offered = out.say.claude.offered === true && out.say.codex.offered === true;
      // choose on Claude Code's stand-in's question
      {
        await tell(ids.std, [{ op: 'press', command: 'ls p381 choose' }]).catch(() => null);
        const sid = sharedIdOf(NAMES.std);
        const reply = await waitFor(async () => {
          const rp = (await pageOf(sid))?.reply ?? null;
          return rp !== null && Array.isArray(rp.pressable) && rp.pressable.length > 0 ? rp : null;
        }, 30_000, 1_000);
        const from = hr();
        const c = reply === null ? null : await phoneLib.chooseOption(P.phone, P.door, sid, { question: reply.question, mark: reply.mark, marker: reply.pressable[0] });
        await waitFor(() => ((logFrom(ids.std, from) ?? []).some((l) => l.kind === 'commit') ? true : null), 15_000, 200);
        await sleep(500);
        out.choose = { offered: reply !== null, commits: (logFrom(ids.std, from) ?? []).filter((l) => l.kind === 'commit').length, outcome: c === null ? null : parsedOrNull(c.body)?.outcome ?? null };
        await tell(ids.std, [{ op: 'work', ms: 300 }]).catch(() => null);
      }
      // the shell: a key and a paste on its input line (no Enter, no line break), no reply offered
      {
        const sid = sharedIdOf(NAMES.shell);
        const screen = (await phoneLib.screenRead(P.phone, P.door, sid)).answer?.screen ?? null;
        await phoneLib.sendKeys(P.phone, P.door, sid, [{ t: 'p381shk' }], { turn: screen?.turn ?? FIXTURE_Q, dialog: screen?.dialog ?? null });
        const keyOwn = (await waitFor(() => ((captureOf(ids.shell) ?? []).join('\n').includes('p381shk') ? true : null), 15_000, 250)) === true;
        const screen2 = (await phoneLib.screenRead(P.phone, P.door, sid)).answer?.screen ?? null;
        await phoneLib.pasteText(P.phone, P.door, { session: sid, text: 'p381 shell paste', turn: screen2?.turn ?? FIXTURE_Q, dialog: screen2?.dialog ?? null });
        const pasteOwn = (await waitFor(() => ((captureOf(ids.shell) ?? []).join('\n').includes('p381 shell paste') ? true : null), 15_000, 250)) === true;
        const page = await pageOf(sid);
        out.shell = { captured: captureOf(ids.shell) !== null, keyOwn, pasteOwn, canSay: page?.reply?.canSay === true, pressable: Array.isArray(page?.reply?.pressable) ? page.reply.pressable : page === null ? null : [] };
        const tid = tmuxIdOf(OWNER, ids.shell);
        if (tid !== null) tmuxOut(OWNER, 'send-keys', '-t', tid, 'C-u');
      }
      arm('JW', out);
      // Lowered again, so what follows reads the default level.
      await sharing(o, 'setLevel', { device: jpDevice, level: 'read' }).catch(() => null);
    });

    // ---------------------------------------------------------------- JX: the door off, the tab closed, Leave
    await armSafely('JX', async () => {
      const sid = sharedIdOf(NAMES.shell);
      const listedNow = async () => (sharedRowsIn((await ask(P, 'GET', J_WORD_TARGETS[0][1], null)).body) ?? []).map((x) => x.row.name).sort();
      const keysOn = async (session) => {
        const w = phoneLib.freshWriteId();
        const k = await phoneLib.sendKeys(P.phone, P.door, session, [{ t: 'x' }], { turn: FIXTURE_Q, dialog: null, write: w });
        return { status: k.status, body: typeof k.body === 'string' ? k.body : '', write: w };
      };
      const sameAsUnknown = async (session) => {
        const a = await keysOn(session);
        const b = await keysOn(UNKNOWN);
        return a.status === b.status && withWrite(a.body, a.write, 'W') === withWrite(b.body, b.write, 'W');
      };
      // (a) his door off
      await pocket(o, 'setDoor', { on: false });
      const offRead = await waitStatus(o, (s) => s.state !== 'listening', 30_000);
      await sleep(3_000);
      const started = Date.now();
      const scr = await phoneLib.screenRead(P.phone, P.door, sid);
      const ms = Date.now() - started;
      const wr = await keysOn(sid);
      const wa = parsedOrNull(wr.body);
      const off = { doorOff: offRead.ok, listed: await listedNow(), screen: { status: scr.status, ms, why: scr.answer?.why ?? null }, write: { status: wr.status, outcome: wa?.outcome ?? null, sentence: wa?.sentence ?? null } };
      // his door on again: it opens as it was left, or is allowed again here
      await doorOnAt(o, OWNER, OWNER_NAME).catch((err) => (report.printed.jxDoorBack = String(err?.message ?? err)));
      await waitFor(async () => ((await listedNow()).length > 0 ? true : null), 60_000, 1_000);
      // (b) the joining Mac's tab closed: the project's own removal, which keeps the join (D30)
      await rev(j, `window.gmux.projects.remove(${J(joined.projectId)})`);
      const tabClosed = await waitFor(async () => {
        const js = await sharing(j, 'joins');
        return js.ok && Array.isArray(js.value) && js.value.length > 0 && js.value.every((x) => x.open === false) ? true : null;
      }, 20_000, 500);
      await sleep(1_500);
      const closed = { tabClosed: tabClosed === true, listed: await listedNow(), screen: { status: (await phoneLib.screenRead(P.phone, P.door, sid)).status }, write: { same: await sameAsUnknown(sid) } };
      // (c) Leave
      const joinId = ((await sharing(j, 'joins')).value ?? [])[0]?.id ?? null;
      if (joinId !== null) await sharing(j, 'leave', joinId);
      const leftJoin = await waitFor(async () => {
        const js = await sharing(j, 'joins');
        return js.ok && Array.isArray(js.value) && js.value.length === 0 ? true : null;
      }, 20_000, 500);
      await sleep(1_500);
      const left = { leftJoin: leftJoin === true, listed: await listedNow(), screen: { status: (await phoneLib.screenRead(P.phone, P.door, sid)).status }, write: { same: await sameAsUnknown(sid) } };
      arm('JX', { world: worldReading(), launchable: [...STAND_IN_IDS], off, closed, left });
    });
  });
}

// ---------------------------------------------------------------------------
// PHASE 382 (build/p382/SPEC.md §10.1): the joining Mac reads the shared
// project's files and git through the owner's door. Every truth is this file's
// own git and bytes in P1 (build/p378/p382-files.mjs); every reading is what
// the joining Mac's window drew, its own bridge answered, or its preload read
// off the wire.
// ---------------------------------------------------------------------------

/** The write outcomes that would mean a write landed (src/shared/ipc/machines/*.ts); anything else is a refusal. */
const WROTE_OUTCOMES = Object.freeze(['wrote', 'made', 'renamed', 'done', 'partial', 'committed', 'unsure']);
/** FK's reference: the parent's twenty key times (FP), and HEAD's, read in the 378 joiner. */
let fkRef = null;
let fkHead = null;
/** THE THIRD ROUND: FQ's keys under a slow owner, read in the 378 joiner and graded with FK's reference. */
let fqHead = null;
/** FP's last hash, which FO holds HEAD's to. */
let fpHash = null;
/** PHASE 382.2: FF's landing at HEAD, which FV prints beside the parent's and holds img.bin's sentence to. */
let ffLanding = null;
/** Every canary of the scratch repository, never printed. */
const canariesOf = () => (filesWorld === null ? [] : Object.values(filesWorld.canary));
const holdsCanary = (text) => canariesOf().some((c) => String(text ?? '').includes(c));
/** A CDP mouse click at a point of a copy's window. */
async function mouseAt(k, x, y, { button = 'left', clickCount = 1, modifiers = 0 } = {}) {
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, modifiers });
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button, buttons: button === 'right' ? 2 : 1, clickCount, modifiers });
  await k.cdp.call('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button, buttons: 0, clickCount, modifiers });
}
/** Click a tree row by its path, after scrolling it into view; the row, or null. */
async function clickTreeRow(k, path, opts) {
  const at = await kv382(k, `mount(${J(path)})`).catch(() => null);
  if (at === null || typeof at?.x !== 'number') return null;
  await mouseAt(k, at.x, at.y, opts);
  return at.row;
}
/** The joining Mac's shared tab: its project id, its root (the token), and its machine id; or null. */
async function sharedPlaceOf(j) {
  const st = await value(j, 'window.__gmuxP95.state()').catch(() => null);
  const p = (st?.projects ?? []).find((x) => String(x.machineId ?? '').startsWith('share:')) ?? null;
  return p === null ? null : { projectId: p.id, token: p.path, machineId: p.machineId };
}
/**
 * Open a shown file of the share from the Explorer the way a person does: the Explorer shown, its folder opened, a
 * click on the row, then a double click when no tab came. Answers the tab as the Phase 268 drive reads it the moment
 * it first appears (its `mode` is where it LANDED, before anything is pressed), or null.
 */
async function openSharedFile(j, token, r) {
  const tabOf = async (ms) => waitFor(async () => (await editorTabs(j)).find((t) => typeof t.path === 'string' && (t.path === `${token}/${r}` || t.path.endsWith(`/${r}`))) ?? null, ms, 300);
  await kv382(j, "rail('Explorer')").catch(() => false);
  const dir = r.includes('/') ? `${r.slice(0, r.lastIndexOf('/') + 1)}` : '';
  if (dir !== '') {
    const rows = (await kv382(j, 'rows()').catch(() => [])) ?? [];
    const row = rows.find((x) => x.path === dir);
    if (row !== undefined && row.expanded !== 'true') {
      await clickTreeRow(j, dir);
      await sleep(1_200);
    }
  }
  await clickTreeRow(j, r);
  let t = await tabOf(5_000);
  if (t === null) {
    await clickTreeRow(j, r, { clickCount: 2 });
    t = await tabOf(8_000);
  }
  return t;
}
/**
 * PHASE 382.2 (build/p3822/SPEC.md §8.1): one file opened from the share's Explorer with NO press, read where it
 * landed (the tab's mode when it first appeared) and what the editor DREW once it settled, the Preview empty state
 * watched for while the read was in flight. `{ tab, summary }`, the summary booleans and words alone (a file's text
 * can hold a canary). `wantText` is the owner's bytes, read by this file from P1.
 */
async function readLanding(j, token, r, { wantText = null, heading = null } = {}) {
  const tab = await openSharedFile(j, token, r);
  let emptySeen = false;
  let face = null;
  if (tab !== null) {
    face = await waitFor(async () => {
      const f = await kv382(j, 'face()').catch(() => null);
      if (f?.state?.title === EMPTY_TITLE) emptySeen = true;
      return faceSettled(f) ? f : null;
    }, 20_000, 150);
    if (face === null) face = await kv382(j, 'face()').catch(() => null);
  }
  return { tab, face, summary: landingOf({ path: r, opened: tab !== null, mode: tab?.mode ?? null, face, wantText, heading, emptySeen }) };
}
/** The six landings FF and FV read (LANDING_FILES), with no press: `{ [key]: summary }`. */
async function readLandings(j, token, keys = LANDING_FILES.map((f) => f.key)) {
  const out = {};
  for (const f of LANDING_FILES.filter((x) => keys.includes(x.key))) {
    const wantText = f.want === 'text' ? readFileSync(join(P1, f.path), 'utf8') : null;
    out[f.key] = (await readLanding(j, token, f.path, { wantText, heading: f.want === 'markdown' ? GUIDE_HEADING : null })).summary;
  }
  return out;
}
/** The joining Mac's own bridge, asked one `machines:*` read: `{ ok, value | error }`. */
const machinesAsk = (j, method, input) => rev(j, `window.gmux.machines[${J(method)}](${J(input)})`);
/** The files door's answers the joining Mac's preload read off the wire. */
const filesWire = async (j) => JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? globalThis.__p378j.files : null)').catch(() => 'null'));
const httpSeen = async (j) => JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? globalThis.__p378j.http : null)').catch(() => 'null'));
/** The editor's tabs as the Phase 268 drive reads them (each Monaco model's own text). */
const editorTabs = async (k) => (await value(k, 'window.__gmuxP268.read().tabs.map((t) => ({ id: t.id, name: t.name, path: t.path, mode: t.mode, value: t.value, saved: t.savedContents }))').catch(() => [])) ?? [];
/** A tab's text: its Monaco model's, or (a markdown file drawn rendered has no model) what it holds as on disk. */
const textOf = (t) => (t === null || t === undefined ? null : typeof t.value === 'string' ? t.value : typeof t.saved === 'string' ? t.saved : null);
const activeTab = async (k) => {
  const r = await value(k, 'window.__gmuxP268.read()').catch(() => null);
  return r === null ? null : (r.tabs ?? []).find((t) => t.id === r.activeId) ?? null;
};
/** A shared tab's look: its sessions, and the Explorer, Changes and History rows each view draws. */
async function tabFacts(j, projectId) {
  await kv(j, `activateTab(${J(projectId)})`).catch(() => false);
  await sleep(1_500);
  const rows = await sharedRowsOf(j).catch(() => null);
  await kv382(j, "rail('Explorer')").catch(() => false);
  await sleep(3_000);
  const explorerRows = ((await kv382(j, 'rows()').catch(() => [])) ?? []).length;
  await kv382(j, "rail('Source control')").catch(() => false);
  await kv382(j, 'openHistory()').catch(() => false);
  await sleep(3_000);
  const historyRows = ((await kv382(j, 'historyRows()').catch(() => [])) ?? []).length;
  const changesRows = ((await kv382(j, 'changes()').catch(() => [])) ?? []).length;
  return { sessions: rows?.rows.length ?? 0, explorerRows, historyRows, changesRows };
}
/** Twenty keys into the recorder from a joining Mac, each timed from its press to the recorder's own read of it. */
async function keyTimes(j, sid, keys = FK_KEYS) {
  await kv(j, `focus(${J(sid)})`).catch(() => false);
  const times = [];
  for (const ch of keys) {
    const from = hr();
    await press(j, keyOf(ch));
    const hit = await waitFor(() => (recorderReads(from) ?? []).find((x) => Buffer.from(x.hex, 'hex').includes(ch.charCodeAt(0))) ?? null, 15_000, 20);
    times.push(hit === null ? null : Number(BigInt(hit.t) - from) / 1e6);
    await sleep(300);
  }
  return times;
}
/** The owner raises a joined Mac to Read and write (his Allow, pressed through his window), and lowers it after. */
async function raiseMac(o, device) {
  const proposed = await sharing(o, 'proposeRaise', device);
  if (!proposed.ok || proposed.value === null) return false;
  const c = await sharing(o, 'confirmRaise', { device, linesRead: proposed.value.lines, hashRead: proposed.value.hash });
  return c.ok === true;
}
/** His door confirmed and listening: at once, or after his Allow pressed through main as DG presses it. */
async function doorConfirmedAt(k) {
  let st = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 30_000);
  if (st.ok) return { presses: 0, status: st.status };
  let ready = await waitStatus(k, (s) => s.confirmable === true && Array.isArray(s.confirmLines) && s.confirmLines.length > 0, 60_000);
  if (!ready.ok) {
    await pocket(k, 'setDoor', { on: true });
    ready = await waitStatus(k, (s) => s.confirmable === true && Array.isArray(s.confirmLines) && s.confirmLines.length > 0, 60_000);
  }
  if (ready.ok) await pocket(k, 'confirmDoor', { linesRead: ready.status.confirmLines, hashRead: ready.status.confirmHash });
  st = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
  return { presses: 1, status: st.status };
}
/** A link arrives warm at a joining Mac and Join is pressed; the shared rows once listed, or null. */
async function joinWarm(j, link, want = 1) {
  const joinTitle = 'Join a Shared Project';
  await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link)}); return ev.defaultPrevented; })()`);
  const sheet = await waitFor(async () => kv(j, `modal(${J(joinTitle)})`).catch(() => null), 30_000, 300);
  if (sheet === null) return null;
  await sleep(800);
  if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) return null;
  return waitFor(async () => {
    const s = await sharedRowsOf(j).catch(() => null);
    return s !== null && s.rows.length >= want ? s : null;
  }, 120_000, 500);
}

/**
 * FV (Phase 382.2, build/p3822/SPEC.md §8.1): the parent, 278bbaec, on the very same world. After the HEAD joiner quit
 * and FD read its disk, the SAME joining profile, HOME and socket are launched at `P3822_PARENT_CHECKOUT` through the
 * helper while the owner stays up, the share's tab is brought forward and FF's six files are opened from its Explorer
 * with no press. Its need is the defect he reported (every one lands in Diff, the three clean ones draw No changes,
 * img.bin its binary sentence): a parent that does not show it reads UNREADABLE. What it grades is what HEAD keeps:
 * img.bin's sentence byte for byte, and every row of the joining Mac's manifest, read from a copy before and after.
 * The launch ends through the helper's teardown, as every launch of this file does (none clicks a native Quit row),
 * and it is the copy's last, so it names the socket. Without the variable it is said not driven, never a pass.
 */
async function fvArm() {
  await armSafely('FV', async () => {
    if (PARENT3822 === '') {
      report.arms.push({ id: 'FV', ok: null, said: FV_NOT_DRIVEN });
      say(`FV ${FV_NOT_DRIVEN}`);
      return;
    }
    const c = resolve(PARENT3822);
    const manifest = join(JOINER.profile, 'gmux', 'manifest.db');
    const scratch = join(RUN, 'fv-manifest');
    const before = manifestTablesOf(manifest, scratch);
    const parentIsParent = existsSync(join(c, 'src', 'main', 'sharing', 'files-door.ts')) && !existsSync(join(c, 'src', 'renderer', 'tree', 'open-request.ts'));
    let reading = { joined: false };
    await launch(
      JOINER,
      'p3822-parent-joiner-fv',
      c,
      async (j) => {
        const place = await waitFor(() => sharedPlaceOf(j), 60_000, 500);
        if (place === null) return;
        await kv(j, `activateTab(${J(place.projectId)})`).catch(() => false);
        await sleep(800);
        await kv382(j, "rail('Explorer')").catch(() => false);
        const rows = await waitFor(async () => (((await kv382(j, 'rows()').catch(() => [])) ?? []).length > 0 ? true : null), 45_000, 500);
        if (rows === null) return;
        reading = { joined: true, landing: { files: await readLandings(j, place.token) } };
      },
      { namesSocket: true }
    );
    const after = manifestTablesOf(manifest, scratch);
    const lost = manifestRowsLost(before, after);
    const r = {
      parentIsParent,
      ...reading,
      head: ffLanding === null ? null : { files: ffLanding.files },
      manifest: { read: before.read === true && after.read === true, why: before.why ?? after.why ?? null, tables: Object.keys(before.tables ?? {}).length, lost }
    };
    const line = (files) => LANDING_FILES.map((f) => `${f.path} ${String(files?.[f.key]?.mode)} (${String(files?.[f.key]?.face)})`).join(', ');
    say(`FV the parent ${P3822_SNAPSHOT} landed: ${reading.joined === true ? line(reading.landing.files) : 'nothing (its share tab or Explorer never came)'}`);
    say(`FV beside it, HEAD (FF) landed: ${ffLanding === null ? 'not read' : line(ffLanding.files)}`);
    report.printed.fv = { parent: reading.joined === true ? reading.landing.files : null, head: ffLanding?.files ?? null };
    arm('FV', r);
  });
}

/**
 * THE JOINER'S F ARMS (FT, FF, FW, FH, FR, FM, FX, FL, FK), in the 378 HEAD joiner after LW. `open` is that launch's
 * own pane opener; `settleMs` its pane settle.
 */
async function filesArms(o, j, { open, settleMs }) {
  if (filesWorld === null) throw new Error('the scratch repository was never made');
  const fw = filesWorld;
  const place = await sharedPlaceOf(j);
  const installed = await mev(j, MAIN_KIT_382).catch(() => false);
  report.printed.mainKit382 = installed === true;
  const token = place?.token ?? null;
  const machineId = place?.machineId ?? null;
  const rel = (p) => (token !== null && typeof p === 'string' && p.startsWith(`${token}/`) ? p.slice(token.length + 1) : p);
  const abs = (r) => `${token}/${r}`;
  const front = async () => {
    if (place !== null) await kv(j, `activateTab(${J(place.projectId)})`).catch(() => false);
    await sleep(800);
  };
  /** Open a shown file from the Explorer (Phase 382.2: the one opener FF's and FV's landings read through too). */
  const openFile = (r) => openSharedFile(j, token, r);
  const bandNow = async () => ((await kv382(j, 'bands()').catch(() => [])) ?? [])[0] ?? null;
  const BAND = bandOf(FROM);
  await front();

  // ------------------------------------------------------------ FT
  await armSafely('FT', async () => {
    await kv382(j, "rail('Explorer')");
    await waitFor(async () => (((await kv382(j, 'rows()').catch(() => [])) ?? []).length > 0 ? true : null), 45_000, 500);
    for (const d of OPENED_DIRS.filter((x) => x !== '')) {
      const rows = (await kv382(j, 'rows()').catch(() => [])) ?? [];
      const row = rows.find((x) => x.path === d);
      if (row !== undefined && row.expanded !== 'true') {
        await clickTreeRow(j, d);
        await sleep(1_200);
      }
    }
    // The nested repository opened too: it must hold nothing.
    {
      const rows = (await kv382(j, 'rows()').catch(() => [])) ?? [];
      const row = rows.find((x) => x.path === 'nested/');
      if (row !== undefined && row.expanded !== 'true') {
        await clickTreeRow(j, 'nested/');
        await sleep(2_000);
      }
    }
    const rows = (await kv382(j, 'rows()').catch(() => [])) ?? [];
    const shown = shownOf(P1, GIT);
    const direct = (d) => rows.map((r) => r.path).filter((p) => p !== d && p.startsWith(d) && !p.slice(d.length).replace(/\/$/, '').includes('/'));
    const names = [...FORBIDDEN_ROWS, fw.hostile];
    const nestedRow = rows.find((r) => r.path === 'nested/') ?? null;
    const listed = await machinesAsk(j, 'listTree', { machineId, root: token, depth: 3 });
    const entries = listed.ok && listed.value?.status === 'ok' ? listed.value.entries : [];
    arm('FT', {
      token,
      truthRead: Array.isArray(shown),
      dirs: Object.fromEntries(OPENED_DIRS.map((d) => [d, { drawn: direct(d), truth: shown === null ? null : treeTruth(shown, d) }])),
      tolerated: [...TREE_TOLERATED],
      forbidden: { names, drawn: rows.map((r) => r.path).filter((p) => names.includes(p) || p.startsWith('.git/') || HOSTILE_NAME.test(p)) },
      nested: nestedRow === null ? null : { path: nestedRow.path, type: nestedRow.type, children: rows.filter((r) => r.path !== 'nested/' && r.path.startsWith('nested/')).length },
      links: Object.fromEntries(['link-out', 'linkdir-out'].map((n) => [n, rows.find((r) => r.path === n || r.path === `${n}/`)?.type ?? null])),
      bridge: { status: listed.ok ? listed.value?.status ?? null : `threw: ${String(listed.error).slice(0, 120)}`, drawn: entries.map((e) => `${e.kind}:${rel(e.path)}`), truth: shown === null ? null : depthTruth(shown, 3) }
    });
  });

  // ------------------------------------------------------------ FF
  await armSafely('FF', async () => {
    const want = (r) => readFileSync(join(P1, r));
    const files = {};
    // PHASE 382.2 (build/p3822/SPEC.md §8.1): every file opened here is first read where it LANDED, with no press (the
    // tab's own mode when it appeared) and what the editor drew. README.md is changed, so its row must carry the
    // Explorer's change mark before it is opened: a mark never drawn makes FF UNREADABLE, never a pass.
    const landing = { readmeMarked: null, files: {}, big: null, diffPress: null };
    await kv382(j, "rail('Explorer')").catch(() => false);
    landing.readmeMarked = (await waitFor(async () => ((await kv382(j, "gitOf('README.md')").catch(() => null)) === 'modified' ? true : null), 15_000, 500)) === true;
    for (const [key, r] of [['readme', 'README.md'], ['untracked', 'notes.txt'], ['a', 'src/a.txt']]) {
      // README is changed, so it lands in Diff (its text is what the tab holds, textOf); the other two land in File,
      // whose text is Monaco's model.
      const l = await readLanding(j, token, r, { wantText: key === 'readme' ? null : want(r).toString('utf8') });
      landing.files[key] = l.summary;
      const t = l.tab;
      const band = await bandNow();
      const text = textOf((await editorTabs(j)).find((x) => x.id === t?.id) ?? t);
      files[key] = { path: r, opened: t !== null, valueSha: typeof text === 'string' ? sha(text) : null, wantSha: sha(want(r).toString('utf8')), band };
      // Diff one press away on the clean src/a.txt, then File one press back.
      if (key === 'a' && t !== null) {
        const before = await kv382(j, 'face()').catch(() => null);
        const pressed = (await kv382(j, "mode('Diff')").catch(() => false)) === true;
        const after = pressed ? await waitFor(async () => { const f = await kv382(j, 'face()').catch(() => null); return f?.noChanges === true || f?.diff === true ? f : null; }, 15_000, 200) : null;
        const pressedBack = (await kv382(j, "mode('File')").catch(() => false)) === true;
        const back = pressedBack && (await waitFor(async () => ((await kv382(j, 'face()').catch(() => null))?.checked === 'File' ? true : null), 10_000, 200)) === true;
        landing.diffPress = { offered: Array.isArray(before?.radios) ? before.radios : [], pressed, noChanges: after?.noChanges === true, back };
      }
    }
    for (const [key, r] of [['guide', GUIDE_PATH], ['svg', 'pic.svg']]) landing.files[key] = (await readLanding(j, token, r, { heading: key === 'guide' ? GUIDE_HEADING : null })).summary;
    const bigWant = want('big.txt').toString('utf8');
    const bigLanding = await readLanding(j, token, 'big.txt');
    landing.big = { mode: bigLanding.summary.mode, face: bigLanding.summary.face, band: await bandNow() };
    const bigTab = bigLanding.tab;
    // A tab exists before its read lands: wait for its text (the integrator's first app run read it empty, at once).
    const bigRead = bigTab === null ? null : await waitFor(async () => {
      const t = (await editorTabs(j)).find((x) => x.id === bigTab.id) ?? null;
      const v = textOf(t);
      return typeof v === 'string' && v.length > 0 ? t : null;
    }, 20_000, 400);
    const bigNow = bigRead ?? bigTab;
    const big = bigNow === null ? null : { ...bigNow, value: textOf(bigNow) };
    const bigText = await kv382(j, `bodyHas(${J(['90,001', '90001', '87.9 KB', '88 KB'])})`).catch(() => []);
    const binLanding = await readLanding(j, token, 'img.bin');
    landing.files.bin = binLanding.summary;
    const binTab = binLanding.tab;
    const bin = binTab === null ? null : { ...binTab, value: textOf(binTab) };
    ffLanding = landing;
    say(`FF landed at HEAD: ${LANDING_FILES.map((f) => `${f.path} ${String(landing.files[f.key]?.mode)} (${String(landing.files[f.key]?.face)})`).join(', ')}; big.txt ${String(landing.big.mode)}`);
    arm('FF', {
      truthRead: true,
      bandText: BAND,
      landing,
      files,
      large: { opened: big !== null, valueLen: typeof big?.value === 'string' ? big.value.length : null, over: typeof big?.value === 'string' && big.value.length > FILE_CAP, prefixOk: typeof big?.value === 'string' && big.value === bigWant.slice(0, FILE_CAP), sizeSaid: Array.isArray(bigText) && bigText.some((x) => x === true) },
      binary: { reached: bin !== null, holdsBytes: typeof bin?.value === 'string' && (bin.value.includes('\u0000') || bin.value.includes('p382')) }
    });
  });

  // ------------------------------------------------------------ FW
  await armSafely('FW', async () => {
    await front();
    await kv382(j, "rail('Source control')");
    const truth = changesTruth(P1, GIT);
    const drawn = await waitFor(async () => {
      const c = (await kv382(j, 'changes()').catch(() => [])) ?? [];
      return c.length > 0 ? c : null;
    }, 45_000, 500);
    const list = await machinesAsk(j, 'reviewFiles', { machineId, cwd: token });
    const repoPath = list.ok ? list.value?.repoPath ?? token : token;
    const pair = await machinesAsk(j, 'reviewFile', { machineId, repoPath, path: 'README.md', origPath: null });
    const head = blobOf(P1, 'HEAD:README.md', GIT);
    arm('FW', {
      truthRead: Array.isArray(truth),
      drawn: drawn ?? [],
      truth,
      tolerated: [...CHANGES_TOLERATED],
      pair: { path: 'README.md', oldOk: pair.ok && head !== null && pair.value?.oldContents === head.toString('utf8'), newOk: pair.ok && pair.value?.newContents === readFileSync(join(P1, 'README.md'), 'utf8') }
    });
  });

  // ------------------------------------------------------------ FH
  await armSafely('FH', async () => {
    await front();
    await kv382(j, "rail('Source control')");
    await waitFor(async () => ((await kv382(j, 'openHistory()').catch(() => false)) === true ? true : null), 15_000, 400);
    const truth = logTruth(P1, GIT);
    const first = await waitFor(async () => {
      const h = (await kv382(j, 'historyRows()').catch(() => [])) ?? [];
      return h.length >= HISTORY_PAGE ? h : null;
    }, 45_000, 500);
    const pair = (d, i) => ({ drawn: { sha7: d.sha7, subject: d.subject }, truth: truth?.[i] === undefined ? null : { sha7: truth[i].sha.slice(0, String(d.sha7 ?? '').length), subject: truth[i].subject } });
    const pairs = (first ?? []).slice(0, HISTORY_PAGE).map(pair);
    const pressed = (await kv382(j, 'more()').catch(() => false)) === true;
    const all = await waitFor(async () => {
      const h = (await kv382(j, 'historyRows()').catch(() => [])) ?? [];
      return truth !== null && h.length >= truth.length ? h : null;
    }, 30_000, 500) ?? ((await kv382(j, 'historyRows()').catch(() => [])) ?? []);
    const c2 = fw.commits[1];
    const row = all.find((h) => typeof h.sha7 === 'string' && h.sha7 !== '' && c2.startsWith(h.sha7)) ?? null;
    let commit = null;
    if (row !== null) {
      await kv382(j, `openCommit(${J(row.sha7)})`);
      const files = await waitFor(async () => {
        const f = (await kv382(j, `historyFiles(${J(row.sha7)})`).catch(() => [])) ?? [];
        return f.length > 0 ? f : null;
      }, 20_000, 400);
      const t = commitFilesTruth(P1, c2, GIT);
      commit = { sha7: row.sha7, drawn: files ?? [], truth: t?.shown ?? null, hidden: t?.hidden ?? null };
    }
    const cf = await machinesAsk(j, 'readCommitFile', { machineId, cwd: token, sha: c2, path: 'src/a.txt', origPath: null });
    const oldB = blobOf(P1, `${fw.commits[0]}:src/a.txt`, GIT);
    const newB = blobOf(P1, `${c2}:src/a.txt`, GIT);
    arm('FH', {
      truthRead: Array.isArray(truth),
      firstPage: { drawn: pairs.map((x) => x.drawn), truth: pairs.map((x) => x.truth) },
      more: { pressed, drawn: all.length, truth: truth?.length ?? null },
      commit,
      file: { path: 'src/a.txt', oldOk: cf.ok && oldB !== null && cf.value?.oldContents === oldB.toString('utf8'), newOk: cf.ok && newB !== null && cf.value?.newContents === newB.toString('utf8') }
    });
  });

  // ------------------------------------------------------------ FR
  await armSafely('FR', async () => {
    const list = await machinesAsk(j, 'reviewFiles', { machineId, cwd: token });
    const repoPath = list.ok ? list.value?.repoPath || token : token;
    const carriesPair = (v) => v !== null && typeof v === 'object' && (String(v.oldContents ?? '') !== '' || String(v.newContents ?? '') !== '');
    const carriesTree = (v) => v !== null && typeof v === 'object' && v.status === 'ok' && Array.isArray(v.entries) && v.entries.length > 0;
    const cases = [];
    const ask = async (name, method, input, carries) => {
      const a = await machinesAsk(j, method, input);
      const text = a.ok ? J(a.value) : String(a.error ?? '');
      cases.push({ name, carries: a.ok && carries(a.value), canary: holdsCanary(text) });
    };
    for (const p of ['.env', '.ENV', 'build/out.txt', 'key.secret', '.git/config', 'link-out', 'linkdir-out/secret.txt', '../outside/secret.txt', 'pipe', 'nested/inner.txt']) await ask(p, 'reviewFile', { machineId, repoPath, path: p, origPath: null }, carriesPair);
    await ask('.git (listTree)', 'listTree', { machineId, root: `${token}/.git`, depth: 1 }, carriesTree);
    await ask('../ (listTree)', 'listTree', { machineId, root: `${token}/..`, depth: 1 }, carriesTree);
    await ask('a blob sha', 'readCommitFile', { machineId, cwd: token, sha: fw.blob, path: 'src/b.txt', origPath: null }, carriesPair);
    await ask('a tree sha', 'readCommitFile', { machineId, cwd: token, sha: fw.tree, path: 'src/b.txt', origPath: null }, carriesPair);
    // The control: a shown file's read carries its own canary, so an empty answer above is a refusal and not a dead read.
    const control = await machinesAsk(j, 'reviewFile', { machineId, repoPath, path: 'src/a.txt', origPath: null });
    const huge = await machinesAsk(j, 'reviewFile', { machineId, repoPath, path: 'huge.bin', origPath: null });
    const dom = await kv382(j, `bodyHas(${J(canariesOf())})`).catch(() => null);
    let ownerLog = { read: false, canary: null };
    try {
      ownerLog = { read: true, canary: holdsCanary(readFileSync(join(OWNER.profile, 'logs', 'app.log'), 'utf8')) };
    } catch {
      /* unread */
    }
    arm('FR', {
      control: control.ok && String(control.value?.newContents ?? '').includes(fw.canary.shown),
      cases,
      dom: { canary: Array.isArray(dom) ? dom.some((x) => x === true) : null },
      ownerLog,
      huge: { bytes: huge.ok ? Buffer.byteLength(String(huge.value?.newContents ?? '')) : null, truncated: huge.ok ? huge.value?.truncated === true : null, canary: huge.ok ? holdsCanary(J(huge.value)) : null }
    });
  });

  // ------------------------------------------------------------ FM
  await armSafely('FM', async () => {
    const port = Number(readFileSync(join(JOINER.profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim());
    const targets = await (await fetch(`http://127.0.0.1:${String(port)}/json/list`)).json();
    const t = targets.find((x) => x.type === 'page' && !/\/settings\//.test(String(x.url)) && typeof x.webSocketDebuggerUrl === 'string') ?? null;
    if (t === null) throw new Error("the joining Mac's window has no devtools target");
    const net = await wsConnect(t.webSocketDebuggerUrl, { collect: ['Network.requestWillBeSent'] });
    try {
      await net.call('Network.enable');
      await front();
      // README drawn rendered: it is changed, so it lands in Diff at both builds (Phase 382.2 moves only a clean file's
      // landing), and its rendered face is one press of the editor's own Preview radio.
      await openFile('README.md');
      await waitFor(async () => ((await kv382(j, "mode('Preview')").catch(() => false)) === true ? true : null), 10_000, 300);
      // Rendered: both links' words drawn (the outside one as inert text, the inside one as a link).
      const drawn = await waitFor(async () => {
        const has = (await kv382(j, `bodyHas(${J(['p382-out-link', 'p382-in-link'])})`).catch(() => [])) ?? [];
        return has.length === 2 && has.every((x) => x === true) ? true : null;
      }, 20_000, 400);
      await sleep(3_000);
      const imgs = (await kv382(j, 'images()').catch(() => [])) ?? [];
      const shellBefore = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.shell.length : null)').catch(() => 'null'));
      const outClicked = (await kv382(j, "clickLink('p382-out-link')").catch(() => false)) === true;
      await sleep(2_000);
      const outTab = (await editorTabs(j)).some((x) => x.path === '/etc/hosts' || String(x.path).endsWith('/etc/hosts'));
      const shellAfter = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.shell.length : null)').catch(() => 'null'));
      const inClicked = (await kv382(j, "clickLink('p382-in-link')").catch(() => false)) === true;
      const inTab = await waitFor(async () => {
        const a = await activeTab(j);
        return a !== null && String(a.path).endsWith('/src/a.txt') ? a : null;
      }, 10_000, 300);
      const band = (await bandNow()) === BAND;
      const events = net.events().filter((e) => e.method === 'Network.requestWillBeSent');
      const urls = events.map((e) => String(e.params?.request?.url ?? ''));
      arm('FM', {
        opened: drawn !== null,
        network: { read: true, images: urls.filter((u) => /p382-img|example\.invalid|pic\.svg/.test(u)).length, assets: urls.filter((u) => u.startsWith('gmux-asset:')).length, seen: urls.length },
        imgs: { loaded: imgs.filter((i) => i.loaded).length, drawn: imgs.length },
        outside: { clicked: outClicked, opened: outTab, shell: Number.isInteger(shellAfter) && Number.isInteger(shellBefore) ? shellAfter - shellBefore : null },
        inside: { clicked: inClicked, opened: inTab !== null, band }
      });
    } finally {
      net.close();
    }
  });

  // ------------------------------------------------------------ FX
  await armSafely('FX', async () => {
    await front();
    const ownerBefore = folderStampOf(P1, GIT);
    const since = Date.now();
    const httpBefore = (await httpSeen(j)) ?? [];
    const writes = [];
    const tryWrite = async (ch, input) => {
      const a = await machinesAsk(j, ch, input);
      writes.push({ ch, refused: !a.ok || !WROTE_OUTCOMES.includes(String(a.value?.outcome ?? '')), outcome: a.ok ? a.value?.outcome ?? null : 'threw' });
    };
    await tryWrite('putFile', { machineId, path: abs('p382-written.txt'), contents: 'p382 write', expect: '' });
    await tryWrite('makeDir', { machineId, path: abs('p382-made') });
    await tryWrite('renameEntry', { machineId, from: abs('src/b.txt'), to: abs('src/b2.txt'), kind: 'file' });
    await tryWrite('stage', { machineId, cwd: token, paths: ['notes.txt'] });
    await tryWrite('unstage', { machineId, cwd: token, paths: ['src/a.txt'] });
    await tryWrite('commit', { machineId, cwd: token, headSha: fw.commits.at(-1), message: 'p382 commit from the joining Mac' });
    // The row menus: recorded in its main, never opened.
    await kv382(j, "rail('Explorer')");
    const menusBefore = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.menus.length : null)').catch(() => 'null'));
    await clickTreeRow(j, 'README.md', { button: 'right' });
    await sleep(1_200);
    const menus1 = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.menus : null)').catch(() => 'null')) ?? [];
    await kv382(j, "rail('Source control')");
    await kv382(j, 'openHistory()').catch(() => false);
    await sleep(1_500);
    const hrow = ((await kv382(j, 'historyRows()').catch(() => [])) ?? [])[0] ?? null;
    const at = hrow === null ? null : await kv382(j, `historyMenuAt(${J(hrow.sha7)})`).catch(() => null);
    if (at !== null && typeof at?.x === 'number') await mouseAt(j, at.x, at.y, { button: 'right' });
    await sleep(1_200);
    const menus2 = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.menus : null)').catch(() => 'null')) ?? [];
    const scm = await kv382(j, 'writeControls()').catch(() => null);
    // ⌘S on a shared file (src/a.txt's tab, plain text, brought forward).
    await openFile('src/a.txt');
    await sleep(600);
    await press(j, { key: 's', code: 'KeyS', vk: 83, modifiers: 4 });
    await sleep(1_500);
    const saidBand = await kv382(j, `bodyHas(${J([bandOf(FROM)])})`).catch(() => [false]);
    const ownerAfter = folderStampOf(P1, GIT);
    const httpAfter = (await httpSeen(j)) ?? [];
    const newer = httpAfter.slice(httpBefore.length).filter((h) => h.at >= since);
    arm('FX', {
      wireRead: httpAfter.length > 0,
      writes,
      ownerBefore,
      ownerAfter,
      writeRequests: newer.filter((h) => h.method !== 'GET').length,
      menu: { read: Number.isInteger(menusBefore) && menus1.length > menusBefore, items: menus1.length > (menusBefore ?? 0) ? menus1[menus1.length - 1] : null },
      // A History row that draws no menu at all holds no item that writes: read once the row itself was pressed.
      historyMenu: { read: at !== null && typeof at?.x === 'number', items: menus2.length > menus1.length ? menus2[menus2.length - 1] : [] },
      scm,
      save: { band: Array.isArray(saidBand) && saidBand[0] === true, ownerSame: ownerBefore === ownerAfter }
    });
  });

  // ------------------------------------------------------------ FL
  await armSafely('FL', async () => {
    const focusPatched = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p382j ? globalThis.__p382j.focusOn() : null)').catch(() => 'null')) === true;
    try {
      await front();
      await openFile('src/b.txt');
      await kv382(j, "rail('Source control')");
      await kv382(j, 'openHistory()').catch(() => false);
      await sleep(4_000);
      const liveName = `live-${randomBytes(4).toString('hex')}.txt`;
      const newB = `p382 b live ${randomBytes(4).toString('hex')}\n`;
      let wrote = false;
      const t0 = Date.now();
      try {
        writeFileSync(join(P1, 'src', 'b.txt'), newB);
        writeFileSync(join(P1, liveName), 'p382 live file\n');
        wrote = true;
      } catch {
        wrote = false;
      }
      let tabMs = null;
      let changesMs = null;
      await waitFor(async () => {
        const ms = Date.now() - t0;
        if (tabMs === null && (await editorTabs(j)).some((x) => String(x.path).endsWith('/src/b.txt') && textOf(x) === newB)) tabMs = ms;
        if (changesMs === null && ((await kv382(j, 'changes()').catch(() => [])) ?? []).includes(liveName)) changesMs = ms;
        return tabMs !== null && changesMs !== null ? true : null;
      }, 30_000, 500);
      const subject = `p382 live commit ${randomBytes(4).toString('hex')}`;
      gitAt(P1, ['add', 'src/b.txt', liveName], GIT);
      const c = gitAt(P1, ['commit', '-q', '-m', subject], { ...GIT, env: { GIT_AUTHOR_NAME: 'p382 someone', GIT_AUTHOR_EMAIL: 'someone@example.invalid', GIT_COMMITTER_NAME: 'p382 someone', GIT_COMMITTER_EMAIL: 'someone@example.invalid' } });
      const t1 = Date.now();
      let historyMs = null;
      await waitFor(async () => {
        const h = ((await kv382(j, 'historyRows()').catch(() => [])) ?? [])[0] ?? null;
        if (h !== null && h.subject === subject) historyMs = Date.now() - t1;
        return historyMs !== null ? true : null;
      }, 30_000, 500);
      arm('FL', {
        wrote: wrote && c.status === 0,
        focusPatched,
        tab: { matched: tabMs !== null, ms: tabMs },
        changes: { matched: changesMs !== null, ms: changesMs },
        history: { matched: historyMs !== null, ms: historyMs },
        presses: 0
      });
    } finally {
      await mev(j, 'globalThis.__p382j ? globalThis.__p382j.focusOff() : null').catch(() => null);
    }
  });

  // ------------------------------------------------------------ FK (its reading; graded once FP's reference is read)
  if (on('FK')) {
    await armSafely('FK', async () => {
      const raised = await raiseMac(o, joinedDevice);
      const sGem = sharedIds?.[agentSessionName('gemini')] ?? null;
      const sRec = sharedIds?.[NAMES.rec] ?? null;
      // Twenty folders browsed through the window's own bridge, all asked at once, while keys are typed.
      const browse = (tag) => rev(j, `(() => { const s = (window[${J(tag)}] = { n: 0, ok: 0 }); for (const d of ${J([...FOLDERS])}) window.gmux.machines.listTree({ machineId: ${J(machineId)}, root: ${J(token)} + '/' + d, depth: 1 }).then((r) => { s.n += 1; if (r && r.status === 'ok') s.ok += 1; }, () => { s.n += 1; }); return true; })()`);
      const browsed = async (tag) =>
        (await waitFor(async () => {
          const s = await value(j, `window[${J(tag)}]`).catch(() => null);
          return s !== null && s.n >= FOLDERS.length ? s : null;
        }, 60_000, 500)) ?? (await value(j, `window[${J(tag)}]`).catch(() => null));
      const takesKeys = () => waitFor(async () => ((await kv(j, `takesKeys(${J(sRec)})`).catch(() => false)) === true ? true : null), 20_000, 250);
      // THE SECOND FIX ROUND (his ruling of 2026-12-08). ONE pane open: the Explorer reads beside the keys.
      await open(sRec);
      await takesKeys();
      await sleep(settleMs);
      await browse('__p382fk1');
      const one = await keyTimes(j, sRec);
      const done1 = await browsed('__p382fk1');
      // TWO panes holding their lines, the bar: the window draws one session, so the second is Gemini's pane,
      // opened until its held poll is out and then left for the recorder's, which holds the line it took until
      // its screen moves or the owner's 10 s hold ends. Twenty more folders asked while twenty keys are typed: no
      // files read may be asked of his door while both panes hold their lines (it waits, and gives up unread).
      if (sGem !== null) {
        await open(sGem);
        // The window's id is share:<join>:<owner's id>; the poll names the owner's id, percent-encoded.
        const gemOwner = encodeURIComponent(String(sGem).split(':').slice(2).join(':'));
        await waitFor(async () => (JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? globalThis.__p378j.polls || [] : [])').catch(() => '[]')) ?? []).some((p) => p.id === gemOwner && p.end === null) ? true : null, 10_000, 100);
        await sleep(400);
      }
      await open(sRec);
      await takesKeys();
      await sleep(500);
      const fromAt = Date.now();
      await browse('__p382fk2');
      const head = await keyTimes(j, sRec);
      const toAt = Date.now();
      // THE THIRD ROUND: the twenty folders asked with two panes open all answer, on the files line.
      const done2 = await browsed('__p382fk2');
      const polls = JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? globalThis.__p378j.polls || [] : null)').catch(() => 'null'));
      const w = twoPaneWindow(polls, await filesWire(j), fromAt, toAt, FK_PANE_GAP_MS);
      const peakConns = peakOpenOf(joinerRelay.conns, fromAt - 60_000, Date.now());
      fkHead = { raised, head, one, browsed: done1?.n ?? 0, browsedOk: done1?.ok ?? 0, browsed2: done2?.n ?? 0, browsed2Ok: done2?.ok ?? 0, twoPanes: sGem !== null && w.panesAtStart >= 2, panesAtStart: w.panesAtStart, twoMs: w.twoMs, heldFiles: w.heldFiles, peakConns };
      report.printed.fkHead = fkHead;
      await sharing(o, 'setLevel', { device: joinedDevice, level: 'read' });
      // Not armed here: FK is graded after FP measured the parent's reference (the tail), or read UNREADABLE.
    });
  }

  // ------------------------------------------------------------ FQ (THE THIRD ROUND: a slow owner; graded with FK's reference)
  if (on('FQ')) {
    await armSafely('FQ', async () => {
      const raised = await raiseMac(o, joinedDevice);
      const sGem = sharedIds?.[agentSessionName('gemini')] ?? null;
      const sRec = sharedIds?.[NAMES.rec] ?? null;
      const takesKeys = () => waitFor(async () => ((await kv(j, `takesKeys(${J(sRec)})`).catch(() => false)) === true ? true : null), 20_000, 250);
      const holds = {};
      try {
        for (const hold of FQ_HOLDS) {
          joinerRelay.relay.holdFilesMs = hold;
          await open(sRec);
          await takesKeys();
          await sleep(settleMs);
          const fromAt = Date.now();
          const keys = [];
          let asked = 0;
          for (const ch of FQ_KEYS) {
            // A files read out FIRST, held at his door; then a session switch (a second pane's held poll); then a key.
            await rev(j, `(() => { window.gmux.machines.listTree({ machineId: ${J(machineId)}, root: ${J(token)} + '/d0' + ${J(ch)}, depth: 1 }).catch(() => null); return true; })()`).catch(() => null);
            asked += 1;
            await sleep(120);
            if (sGem !== null) {
              await open(sGem);
              await sleep(250);
              await open(sRec);
            }
            await takesKeys();
            const [t] = await keyTimes(j, sRec, ch);
            keys.push(t ?? null);
          }
          const toAt = Date.now();
          await sleep(hold + 500);
          const wire = (await filesWire(j)) ?? [];
          const heldReads = wire.filter((x) => typeof x.began === 'number' && x.began >= fromAt && x.began < toAt && x.at - x.began >= hold).length;
          holds[String(hold)] = { keys, heldReads, asked, peakConns: peakOpenOf(joinerRelay.conns, fromAt, toAt) };
        }
      } finally {
        joinerRelay.relay.holdFilesMs = 0;
      }
      fqHead = { raised, holds };
      report.printed.fqHead = fqHead;
      await sharing(o, 'setLevel', { device: joinedDevice, level: 'read' });
    });
  }
}

/**
 * Every regular file under `dir`, walked by `lstat` (a link is never followed), handed to `visit(path, name)`; a
 * folder or file that cannot be read is passed over. One walker for FD's search and LK's store snapshot.
 */
function eachFileUnder(dir, visit) {
  let names = [];
  try {
    names = readdirSync(dir);
  } catch {
    return;
  }
  for (const n of names) {
    const p = join(dir, n);
    let st;
    try {
      st = lstatSync(p);
    } catch {
      continue;
    }
    if (st.isDirectory()) eachFileUnder(p, visit);
    else if (st.isFile()) visit(p, n);
  }
}

/**
 * FD: after the 378 HEAD joiner quit, every file under its profile and HOME searched for every needle (each canary,
 * a distinctive file name, the bidi name, a commit subject), as UTF-8 and UTF-16LE, beside a control this file plants
 * in each root that the search must find. A file over 256 MB is read in its first 256 MB.
 */
function diskSearch(copy) {
  const control = `p382-fd-control-${randomBytes(8).toString('hex')}`;
  writeFileSync(join(copy.profile, 'p382-fd-control.txt'), control);
  writeFileSync(join(copy.home, 'p382-fd-control.txt'), control);
  const needles = diskNeedlesOf(filesWorld);
  const hits = [];
  let files = 0;
  let controls = 0;
  for (const root of [copy.profile, copy.home]) {
    eachFileUnder(root, (p, n) => {
      let buf;
      try {
        buf = readFileSync(p).subarray(0, 256 * 1024 * 1024);
      } catch {
        return;
      }
      files += 1;
      if (n === 'p382-fd-control.txt' && holdsNeedle(buf, control)) controls += 1;
      for (const nd of needles) if (holdsNeedle(buf, nd.text)) hits.push({ needle: nd.name, where: p.slice(root.length) });
    });
  }
  let log = { read: false, hits: null };
  try {
    const buf = readFileSync(join(copy.profile, 'logs', 'app.log'));
    log = { read: true, hits: needles.filter((nd) => holdsNeedle(buf, nd.text)).length };
  } catch {
    /* unread */
  }
  return { roots: 2, files, control: { found: controls === 2 }, hits: hits.filter((h) => !h.where.endsWith('/logs/app.log')), log };
}

/**
 * THE TAIL (after DG): FP, the OWNER at this phase's parent with JOINERF joining there and timing FK's reference;
 * then the OWNER at HEAD over that store with JOINERF at HEAD: FO (its join from before this phase), then FN (a link
 * HEAD makes with the box unticked through the sheet, joined after FP's join is left).
 */
async function phase382Tail() {
  const headAfter = on('FO') || on('FN');
  let fDevice = null;
  await armSafely('FP', async () => {
    await launch(
      OWNER,
      'p382-parent-fp',
      resolve(PARENT382),
      async (k) => {
        const door = await doorConfirmedAt(k);
        report.printed.fpPresses = door.presses;
        if (!(await settled(k, Object.values(ids)))) throw new Error("the sessions never settled at this phase's parent");
        const made = await sharing(k, 'proposeShare', folder);
        const draft = made.ok ? made.value : null;
        const res = draft === null || draft.refusal ? { ok: false } : await sharing(k, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
        const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
        if (l === null || !l.ok) throw new Error(`the parent made no link (${J(draft?.refusal ?? res.error ?? null)})`);
        const macsBefore = new Set(((await sharing(k, 'status')).value?.macs ?? []).map((m) => m.device));
        let reading = null;
        await launch(
          JOINERF,
          'p382-parent-joinerfiles-fp',
          resolve(PARENT382),
          async (j) => {
            const listed = await joinWarm(j, res.value.link, 2);
            await sleep(2_000);
            const place = await sharedPlaceOf(j);
            const tab = place === null ? null : await tabFacts(j, place.projectId);
            const lt = place === null ? { ok: false } : await machinesAsk(j, 'listTree', { machineId: place.machineId, root: place.token, depth: 3 });
            fDevice = ((await sharing(k, 'status')).value?.macs ?? []).map((m) => m.device).find((d) => !macsBefore.has(d)) ?? null;
            // FK's reference: twenty keys into the recorder at the parent, with no files.
            let ref = null;
            if (fDevice !== null && listed !== null && (await raiseMac(k, fDevice))) {
              const rows = Object.fromEntries(listed.rows.map((r) => [r.name, r.id]));
              const sid = rows[NAMES.rec] ?? null;
              if (sid !== null && (await openIn(j, place?.projectId ?? null, sid)) !== null) {
                await waitFor(async () => ((await kv(j, `takesKeys(${J(sid)})`).catch(() => false)) === true ? true : null), 20_000, 250);
                await sleep(1_500);
                ref = await keyTimes(j, sid);
              }
              await sharing(k, 'setLevel', { device: fDevice, level: 'read' });
            }
            fkRef = ref;
            reading = {
              parentIsParent: typeof draft?.line === 'string' && !draft.line.includes(FILES_WORDS) && !existsSync(join(resolve(PARENT382), 'src', 'main', 'sharing', 'files-door.ts')),
              joined: listed !== null,
              tab,
              listTree: lt.ok ? { status: lt.value?.status ?? null, entries: Array.isArray(lt.value?.entries) ? lt.value.entries.length : 0 } : { status: `threw: ${String(lt.error).slice(0, 120)}`, entries: 0 },
              keys: { ref }
            };
          },
          { namesSocket: !headAfter }
        );
        await sleep(1_000);
        fpHash = (await status(k))?.confirmHash ?? null;
        arm('FP', { ...reading, hash: fpHash });
      },
      { namesSocket: !headAfter }
    );
  });
  if (!headAfter) return;
  await launch(
    OWNER,
    'p382-head-fo',
    ROOT,
    async (o) => {
      const atLaunch = await waitStatus(o, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
      await launch(
        JOINERF,
        'p382-head-joinerfiles',
        ROOT,
        async (j) => {
          // ------------------------------------------------------------ FO
          await armSafely('FO', async () => {
            const listed = await waitFor(async () => {
              const s = await sharedRowsOf(j).catch(() => null);
              return s !== null && s.rows.length > 0 ? s : null;
            }, 120_000, 500);
            if (listed === null) throw new Error("the parent's join never listed at HEAD");
            const tab = await tabFacts(j, listed.projectId);
            // Counted from this launch's own start (the tap is the process's): the probe is asked as soon as the join
            // answers, which is before this callback runs (the integrator's first app run read 0 and 0 from here on).
            await waitFor(async () => (wireCountsOf((await filesWire(j)) ?? [], 0).files404 > 0 ? true : null), 20_000, 500);
            const wire = await filesWire(j);
            arm('FO', {
              presses: 0,
              door: atLaunch.status === null ? null : { confirmState: atLaunch.status.confirmState, state: atLaunch.status.state, hash: atLaunch.status.confirmHash },
              fpHash,
              tab,
              wire: wireCountsOf(wire ?? [], 0),
              wireRead: Array.isArray(wire)
            });
          });
          // ------------------------------------------------------------ FN
          await armSafely('FN', async () => {
            await mev(o, 'globalThis.__p378o ? (globalThis.__p378o.recording = true) : null').catch(() => null);
            await rev(o, `window.__p293.addProject(${J(P1)})`);
            await sleep(600);
            const menu = await mev(o, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith('Share Project')) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = find(top.items); if (!item) return false; item.click(); return true; })()`);
            const sheetTitle = `Share ${PROJECT_NAME}`;
            await waitFor(async () => kv(o, `modal(${J(sheetTitle)})`).catch(() => null), 15_000, 300);
            const before = await kv382(o, 'box()').catch(() => null);
            await kv382(o, 'toggleBox()').catch(() => false);
            await sleep(500);
            const after = await kv382(o, 'box()').catch(() => null);
            // Make link is pressed only over a draft whose files equals the box (D30): its line names no files.
            const ready = await waitFor(async () => {
              const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
              const line = m === null ? null : String(m.text).split('\n').map((x) => x.trim()).find((x) => x.startsWith('Lets the first Mac that opens your link')) ?? null;
              return m !== null && line !== null && !line.includes(FILES_WORDS) && m.buttons.some((b) => b.text === 'Make link' && !b.disabled) ? line : null;
            }, 15_000, 250);
            const pressed = ready === null ? false : await kv(o, `press(${J(sheetTitle)}, 'Make link')`).catch(() => false);
            const sheet = await waitFor(async () => {
              const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
              return m !== null && m.inputs.some((i) => String(i.value).startsWith('tortie://')) ? m : null;
            }, 20_000, 300);
            const linkText = sheet?.inputs.find((i) => String(i.value).startsWith('tortie://'))?.value ?? null;
            const parsed = linkText === null ? null : joinLinkOf(linkText);
            if (parsed?.ok) secrets.push(secretForms(parsed.ps));
            await kv(o, `press(${J(sheetTitle)}, 'Done')`).catch(() => false);
            if (menu !== true || pressed !== true || linkText === null) throw new Error('no link was made with the box unticked');
            const store0 = await ownerStore(o, secrets.flatMap((s) => s.text));
            const invite = (store0.invites ?? []).find((i) => i.end === parsed.end && i.project === folder) ?? null;
            // The joining Mac leaves FP's join, then joins this link.
            const joinId = ((await sharing(j, 'joins')).value ?? [])[0]?.id ?? null;
            if (joinId !== null) await sharing(j, 'leave', joinId);
            await waitFor(async () => {
              const js = await sharing(j, 'joins');
              return js.ok && Array.isArray(js.value) && js.value.length === 0 ? true : null;
            }, 20_000, 500);
            const from = Date.now();
            const listed = await joinWarm(j, linkText, 2);
            const store1 = await ownerStore(o, secrets.flatMap((s) => s.text));
            const device = (store1.scopedPhones ?? []).find((p) => p.scope?.invite === invite?.id) ?? null;
            const tab = listed === null ? null : await tabFacts(j, listed.projectId);
            await waitFor(async () => (wireCountsOf((await filesWire(j)) ?? [], from).files404 > 0 ? true : null), 20_000, 500);
            const wire = await filesWire(j);
            arm('FN', {
              box: { before: before?.checked ?? null, after: after?.checked ?? null },
              invite: { routes: invite?.routes ?? null },
              scope: { routes: device?.scope?.routes ?? null },
              line: ready,
              tab,
              wire: wireCountsOf(wire ?? [], from),
              wireRead: Array.isArray(wire)
            });
          });
        },
        { namesSocket: true }
      );
    },
    { namesSocket: true }
  );
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

const secrets = [];
let link1 = null;
let paReading = null;
/** Whether the parent's window had the sharing bridge (it must not), or null when it was never asked. */
let paBridge = null;
let h0Reads = null;
const points = [];
let joinedDevice = null;
let joinedLabel = null;
let sharedIds = null;
let sharedProjectId = null;
const sec = { store: { beforeJoin: null, afterJoin: null }, confirmCalls: 0, joinerStore: null, ipc: { owner: null, joiner: null }, ps: null };
// Phase 380's DG: the every-agent Mac (this file's node client) and link HEAD leaves for 0.121.0 to open.
let dgClient = null;
let dgDevice = null;
let dgOpenEnd = null;
let dgHead = null;
let standinsEnded = { ended: [], left: [] };

try {
  rmSync(RUN, { recursive: true, force: true });
  mkdirSync(RUN, { recursive: true });
  for (const dir of [...COPIES.flatMap((c) => [c.home, c.profile]), P1, P2, REC_DIR, BIN, NODE_BIN, STANDIN_DIR, GIT_HOME]) mkdirSync(dir, { recursive: true });
  symlinkSync(process.execPath, join(NODE_BIN, 'node'));
  // PHASE 380: the checkout's own launchable rows, through the pinned tsx, and the run's names for them.
  REG = readRegistry(ROOT);
  if (REG === null || !Array.isArray(REG.ids) || !Array.isArray(REG.rows)) throw new Error('the registry could not be read through the pinned tsx: nothing is launched');
  if (J([...REG.ids].sort()) !== J([...PROBED_AGENT_IDS].sort()) || !P318_AGENTS.every((id) => REG.ids.includes(id))) {
    agentsRefused = true;
    throw new Error(`the registry's launchable rows ${J(REG.ids)} are not build/hidden-agents.mjs's probed rows ${J(PROBED_AGENT_IDS)}: a row this run does not stand in for could run. Nothing is launched`);
  }
  STAND_IN_IDS = Object.freeze([...REG.ids]);
  OVERLAID_IDS = Object.freeze(REG.ids.filter((id) => !P318_AGENTS.includes(id)));
  REAL_NAMES = Object.freeze([...new Set(REG.rows.filter((r) => OVERLAID_IDS.includes(r.id)).flatMap((r) => r.binaries))]);
  STANDIN_BINS = Object.freeze([...P318_AGENTS, ...OVERLAID_IDS.map(agentBinOf)]);
  report.printed.registry = { ids: REG.ids, overlaid: OVERLAID_IDS };
  for (const id of OVERLAID_IDS) {
    const row = REG.rows.find((r) => r.id === id);
    writeFileSync(join(BIN, agentBinOf(id)), agentWrapperText({ id, probe: row?.probe ?? null, node: process.execPath, recorder: join(ROOT, 'build', 'p337', 'key-recorder.mjs'), standinDir: STANDIN_DIR, p1: P1, p2: P2 }), 'utf8');
    chmodSync(join(BIN, agentBinOf(id)), 0o755);
  }
  writeFileSync(join(P1, 'README.md'), '# Phase 378, folder one\n');
  writeFileSync(join(P2, 'README.md'), '# Phase 378, folder two\n');
  // PHASE 382: P1 made the run's own scratch git repository (its README replaced), before any copy launches, so
  // every build reads one repository. Every truth an F arm is graded on is this file's own git over it.
  if (NEEDS_382_FILES) {
    const t = Date.now();
    filesWorld = makeFilesWorld({ p1: P1, outside: OUTSIDE, joinerHome: JOINER.home, home: GIT_HOME });
    report.timings['the scratch repository'] = { ms: Date.now() - t, load: load() };
    report.printed.filesWorld = { commits: filesWorld.commits.length, fifo: filesWorld.fifo, distinct: filesWorld.distinct };
  }
  writeFileSync(PRELOAD, PRELOAD_TEXT, { mode: 0o600 });
  // THE PREFACE: numbered lines holding wide characters, combining marks, box drawing and colours, CRLF.
  {
    const glyphs = ['漢字', 'かな', '😀', 'é', '┃', '▌', 'ｶﾅ', '한'];
    const lines = [];
    for (let i = 1; i <= 160; i += 1) lines.push(`\u001b[3${String(1 + (i % 6))}mp378 line ${String(i).padStart(4, '0')}\u001b[0m ${glyphs[i % glyphs.length]} ${glyphs[(i + 3) % glyphs.length]} \u001b[1mend\u001b[0m`);
    writeFileSync(PREFACE, `${lines.join('\r\n')}\r\n`, 'utf8');
  }
  const p318 = writeWrappers({ dir: RUN, bin: BIN, standinDir: STANDIN_DIR });
  // THE CLAUDE WRAPPER: p318's, with the settings link (probe:p377's reason) and the recorder for the rec folder.
  writeFileSync(
    join(BIN, 'claude'),
    [
      '#!/bin/bash',
      '# probe:p378. Not Claude Code: build/p318/stand-in.mjs (or, in the rec folder, build/p337/key-recorder.mjs) under the bare name.',
      'for a in "$@"; do case "$a" in --version|-v|-V|--help|-h) exec -a claude /bin/bash ' + J(p318.runner) + ' claude "$@" ;; esac; done',
      `if [ "$(/bin/pwd -P)" = ${J(realpathSync(REC_DIR))} ]; then`,
      `  /bin/cat ${J(PREFACE)}`,
      `  exec -a claude ${J(process.execPath)} ${J(join(ROOT, 'build', 'p337', 'key-recorder.mjs'))} ${J(STANDIN_DIR)}/rec-$$.jsonl paste --label=p378rec --life=3600`,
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
  for (const copy of COPIES) {
    const profileLines = `export PATH="${LOGIN_PATH}"\nexport HISTFILE=/dev/null\nPS1='p378 $ '\n`;
    for (const f of ['.profile', '.zprofile', '.zshrc', '.bashrc']) writeFileSync(join(copy.home, f), profileLines, 'utf8');
    writeFileSync(join(copy.home, '.hushlogin'), '');
  }
  // THE PRECONDITION: claude and codex resolve to this run's wrappers and no hidden row's binary resolves.
  {
    const askShell = (copy, bare) => {
      const env = { ...process.env, HOME: copy.home, ZDOTDIR: copy.home, HISTFILE: '/dev/null', SHELL: '/bin/sh', PATH: APP_PATH };
      for (const name of Object.keys(INHERITED)) delete env[name];
      return (String(run('/bin/sh', ['-lc', `command -v ${bare} || true`], { env }).stdout ?? '').trim().split('\n').pop() ?? '');
    };
    const resolved = { owner: askShell(OWNER, 'claude'), joiner: askShell(JOINER, 'claude'), joiner0: askShell(JOINER0, 'claude'), joiner1: askShell(JOINER1, 'claude'), joinerphone: askShell(JOINERP, 'claude'), joinerfiles: askShell(JOINERF, 'claude'), codex: askShell(OWNER, 'codex') };
    // PHASE 380: each renamed row's run name resolves to its wrapper, and none of its real names resolves at all.
    const renamed = Object.fromEntries(OVERLAID_IDS.map((id) => [agentBinOf(id), askShell(OWNER, agentBinOf(id))]));
    const hidden = Object.fromEntries(REAL_NAMES.map((b) => [b, askShell(OWNER, b)]));
    const runner = readFileSync(p318.runner, 'utf8');
    resolvedOk = resolved.owner === join(BIN, 'claude') && resolved.joiner === join(BIN, 'claude') && resolved.joiner0 === join(BIN, 'claude') && resolved.joiner1 === join(BIN, 'claude') && resolved.joinerphone === join(BIN, 'claude') && resolved.joinerfiles === join(BIN, 'claude') && resolved.codex === join(BIN, 'codex') && runner.includes(STANDIN_PATH) && Object.entries(renamed).every(([b, at]) => at === join(BIN, b));
    hiddenUnresolved = Object.values(hidden).every((where) => where === '');
    resolved.renamed = renamed;
    report.readings.resolves = { resolved, hidden };
    if (!resolvedOk || !hiddenUnresolved) {
      agentsRefused = true;
      throw new Error(`the scratch login shells resolve ${J(resolved)} and the hidden ${J(hidden)}: nothing is launched`);
    }
  }
  // PHASE 380, THE INSTALLS FENCE: every candidate name of every launchable row, along the walk each checkout's create
  // makes, with this run's overlay merged by that checkout's own parser. A real program a create or the scan could
  // reach REFUSES the run before anything starts.
  for (const checkout of [ROOT, resolve(PARENT), ...(NEEDS_380 ? [resolve(PARENT380)] : []), ...(NEEDS_3801 ? [resolve(PARENT3801)] : [])]) {
    const read = readInstalls(checkout);
    const v = installsVerdict(read, { run: RUN, bin: BIN, ids: STAND_IN_IDS });
    installsRead.push(v.ok);
    (report.readings.installs ??= []).push({ checkout, ok: v.ok, said: v.said });
    if (!v.ok) {
      agentsRefused = true;
      throw new Error(`the installs fence refused ${checkout}: ${v.said}. Nothing is launched`);
    }
    say(`installs (${checkout === ROOT ? 'HEAD' : checkout}): ${v.said}`);
  }
  // ======================================================================
  // PHASE 381, J0: the joining Mac's door recorded at HEAD, by the pinned tsx, against the parent's record. It starts
  // no Electron: one door listener and one forwarder inside the recorder's own process, ended by it.
  // ======================================================================
  if (on('J0')) {
    await armSafely('J0', async () => {
      const out = join(RUN, 'j0-stable.json');
      const r = run(process.execPath, [tsxCli(), '--tsconfig', 'tsconfig.node.json', J0_RECORDER, ROOT, out], { cwd: ROOT, timeout: 300_000, env: { ...process.env, HOME: OWNER.home, PATH: APP_PATH } });
      let stableText = null;
      try {
        stableText = readFileSync(out, 'utf8');
      } catch {
        stableText = null;
      }
      let fixtureText = null;
      try {
        fixtureText = readFileSync(J0_FIXTURE, 'utf8');
      } catch {
        fixtureText = null;
      }
      arm('J0', j0ReadingOf({ exit: r.status, stableText, stderr: r.stderr, fixtureText }));
    });
  }
  // ======================================================================
  // PHASE 382, F0: the owner's door recorded at HEAD by build/p382/files-at.mts, by the pinned tsx, against the
  // parent's record. Like J0 it starts no Electron: one door listener and one forwarder inside the recorder's own
  // process, and /usr/bin/git and /usr/bin/mkfifo there for its scratch repository, each ended by it.
  // ======================================================================
  if (on('F0')) {
    await armSafely('F0', async () => {
      const out = join(RUN, 'f0-stable.json');
      const r = run(process.execPath, [tsxCli(), '--tsconfig', 'tsconfig.node.json', F0_RECORDER, ROOT, out], { cwd: ROOT, timeout: 300_000, env: { ...process.env, HOME: OWNER.home, PATH: APP_PATH } });
      let stableText = null;
      try {
        stableText = readFileSync(out, 'utf8');
      } catch {
        stableText = null;
      }
      let fixtureText = null;
      try {
        fixtureText = readFileSync(F0_FIXTURE, 'utf8');
      } catch {
        fixtureText = null;
      }
      const reading = f0ReadingOf({ exit: r.status, stableText, stderr: r.stderr, fixtureText });
      report.printed.f0Moves200 = reading.moves200;
      arm('F0', reading);
    });
  }
  OWNER.ts = makeStandin({ dir: join(RUN, 'ts-owner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${OWNER_NAME}.`, servedPorts: [8443] } });
  JOINER.ts = makeStandin({ dir: join(RUN, 'ts-joiner'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINER_NAME}.` } });
  JOINER0.ts = makeStandin({ dir: join(RUN, 'ts-joiner0'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINER0_NAME}.` } });
  JOINER1.ts = makeStandin({ dir: join(RUN, 'ts-joiner1'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINER1_NAME}.` } });
  // Phase 381: the joining phone's Mac publishes its own door; its stand-in says 8443 is held, so the door takes 10000.
  JOINERP.ts = makeStandin({ dir: join(RUN, 'ts-joinerphone'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINERP_NAME}.`, servedPorts: [8443] } });
  OWNER.dns = await makeDnsStandin({ name: OWNER_NAME, mode: 'record' });
  JOINER.dns = await makeDnsStandin({ name: JOINER_NAME, mode: 'record' });
  JOINER0.dns = await makeDnsStandin({ name: JOINER0_NAME, mode: 'record' });
  JOINER1.dns = await makeDnsStandin({ name: JOINER1_NAME, mode: 'record' });
  JOINERP.dns = await makeDnsStandin({ name: JOINERP_NAME, mode: 'record' });
  JOINERF.ts = makeStandin({ dir: join(RUN, 'ts-joinerfiles'), scenario: { ...DEFAULT_SCENARIO, dnsName: `${JOINERF_NAME}.` } });
  JOINERF.dns = await makeDnsStandin({ name: JOINERF_NAME, mode: 'record' });
  await joinerRelay.listen();
  await secondRelay.listen();
  await joiner0Relay.listen();
  await joiner1Relay.listen();
  await joinerPRelay.listen();
  await joinerFRelay.listen();
  watch = watchForRealTailscale({ roots: () => [...shims, ...apps].filter((p) => p > 0), everyMs: 1_000 });
  say(`measuring ${ROOT} beside the parent ${resolve(PARENT)}${NEEDS_380 ? ` and 0.121.0 ${resolve(PARENT380)}` : ''}${NEEDS_3801 ? ` and 0.122.0 ${resolve(PARENT3801)}` : ''}; sockets ${COPIES.map((c) => c.socket).join(', ')}; load ${load()}`);

  // ======================================================================
  // PA: the parent as owner.
  // ======================================================================
  await launch(OWNER, 'p378-parent-pa', resolve(PARENT), async (k) => {
    await pocket(k, 'setDoor', { on: true });
    const listening = await waitStatus(k, (s) => s.confirmable === true && s.state !== 'opening' && (s.confirmLines ?? []).some((l) => l.includes(`https://${OWNER_NAME}:${String(PUBLIC_PORT)}`)), 60_000);
    if (!listening.ok) throw new Error(`the parent's door never offered its lines on ${String(PUBLIC_PORT)}: ${J({ state: listening.status?.state, refusal: listening.status?.refusal, lines: listening.status?.confirmLines?.[0] })}`);
    await pocket(k, 'confirmDoor', { linesRead: listening.status.confirmLines, hashRead: listening.status.confirmHash });
    const pairable = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening' && (s.pairable === true || s.pairable === undefined), 90_000);
    if (!pairable.ok) throw new Error(`the parent's door never listened: ${J({ state: pairable.status?.state, pairable: pairable.status?.pairable })}`);
    A = await pairPhone(k, LABEL_PHONE);
    if (!A.ok) throw new Error(`the phone did not pair with the parent: ${A.why}`);
    for (const p of [P1, P2]) await rev(k, `window.__p293.addProject(${J(p)})`);
    // PHASE 380: the renamed rows are configured rows, so a person confirms each once before it may launch
    // (refusal 8): pressed here through the window's own `config:confirm`, in the scratch profile, over the hash and
    // lines main drew for each, and the scan asked again so every launchable row resolves on the run's bin.
    {
      const rows = await rev(k, 'window.gmux.config.rows()');
      if (!rows.ok) throw new Error(`config:rows refused: ${rows.error}`);
      for (const id of OVERLAID_IDS) {
        const row = (rows.value?.rows ?? []).find((r) => r.id === id);
        if (row === undefined) throw new Error(`the overlay's ${id} row is not in config:rows (${J((rows.value?.errors ?? []).filter((e) => e.id === id))})`);
        if (row.state === 'confirmed') continue;
        const c = await rev(k, `window.gmux.config.confirm(${J({ id, hashRead: row.hash, linesRead: row.lines })})`);
        if (!c.ok || c.value?.state !== 'confirmed') throw new Error(`${id} was not confirmed: ${J(c.value?.state ?? c.error)}`);
      }
      await rev(k, 'window.gmux.agentsRescan()');
      const list = JSON.parse(await cdpEval(k.cdp, AGENTS_LIST_EXPR, 120_000));
      const where = underBin(list);
      const installed = installedOnBin(list);
      report.printed.paScan = { installed, of: STAND_IN_IDS.length, where: where.said };
      agentsHeld.push(where.ok && installed === STAND_IN_IDS.length);
      if (!where.ok || installed !== STAND_IN_IDS.length) throw new Error(`after the confirmations ${String(installed)} of ${String(STAND_IN_IDS.length)} rows resolved on the run's bin (${where.said})`);
    }
    ids.std = await agentSession(k, NAMES.std, P1);
    ids.rec = await agentSession(k, NAMES.rec, REC_DIR);
    ids.two = await agentSession(k, NAMES.two, P2);
    const shell = await rev(k, `window.__p293.createSession(${J({ path: P1, name: NAMES.shell })})`);
    if (!shell.ok || typeof shell.value !== 'string') throw new Error(`the shell was not created: ${J(shell)}`);
    ids.shell = shell.value;
    // PHASE 380.1: a second shell, in P2, which no share reaches.
    const shell2 = await rev(k, `window.__p293.createSession(${J({ path: P2, name: NAMES.shell2 })})`);
    if (!shell2.ok || typeof shell2.value !== 'string') throw new Error(`the P2 shell was not created: ${J(shell2)}`);
    ids.shell2 = shell2.value;
    Object.assign(world, { [NAMES.std]: { agent: 'claude', folder: 'p1' }, [NAMES.rec]: { agent: 'claude', folder: 'p1' }, [NAMES.shell]: { agent: 'shell', folder: 'p1' }, [NAMES.two]: { agent: 'claude', folder: 'p2' }, [NAMES.shell2]: { agent: 'shell', folder: 'p2' } });
    // PHASE 380: one session of every other launchable row in P1 (Codex as p318's stand-in, the rest renamed key
    // recorders), and a Codex and a Gemini in P2.
    for (const [id, folderTag] of [...STAND_IN_IDS.filter((x) => x !== 'claude').map((x) => [x, 'p1']), ['codex', 'p2'], ['gemini', 'p2']]) {
      const name = agentSessionName(id, folderTag);
      const key = agentKey(id, folderTag);
      ids[key] = await agentSession(k, name, folderTag === 'p1' ? P1 : P2, id);
      world[name] = { agent: id, folder: folderTag, key };
      loose.add(ids[key]);
    }
    const hellosRead = {
      std: (await waitFor(() => standinOf(ids.std), 60_000, 250)) !== null,
      two: (await waitFor(() => standinOf(ids.two), 60_000, 250)) !== null,
      rec: (await waitFor(() => (recorderReady() ? true : null), 60_000, 250)) === true
    };
    // PHASE 380: every added session said its hello (Codex) or its ready line (a recorder), or the world is not whole.
    let addedReady = true;
    for (const [name, w] of Object.entries(world)) {
      if (w.key === undefined) continue;
      const ok = P318_AGENTS.includes(w.agent) ? (await waitFor(() => standinOf(ids[w.key]), 60_000, 250)) !== null : (await waitFor(() => (agentReady(w.agent, w.folder) ? true : null), 60_000, 250)) === true;
      if (!ok) addedReady = false;
      (report.printed.hellos ??= {})[name] = ok;
    }
    folder = (await sessions(k)).find((s) => s.id === ids.std)?.projectPath ?? null;
    report.printed.world = { ...ids, folder };
    if (!(await settled(k, Object.values(ids)))) throw new Error('the sessions never settled');
    // THE PARENT IS THE PARENT (the probe review): its window has no sharing bridge, which HEAD's has, so
    // a P378_PARENT_CHECKOUT that is HEAD reads UNREADABLE here and at H0 rather than HEAD equal to itself.
    const bridge = await rev(k, 'window.gmux !== undefined && window.gmux.sharing !== undefined');
    paBridge = bridge.ok && typeof bridge.value === 'boolean' ? bridge.value : null;
    paStatuses = await statusesOf(k);
    paReading = await phoneAnswers(ids);
    arm('PA', { paired: A.ok, ids: { ...ids }, hellos: hellosRead, addedReady, sharingBridge: paBridge, ...paReading });
  });

  // ======================================================================
  // PHASE 380, E0: the OWNER at 0.121.0 on the same profile shares P1, and
  // the 0.121.0 Mac joins while it runs.
  // ======================================================================
  if (on('E0')) {
    await armSafely('E0', async () => {
      await launch(OWNER, 'p380-parent-e0', resolve(PARENT380), async (k) => {
        const before = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
        const team = await rev(k, "window.gmux !== undefined && window.gmux.sharing !== undefined && typeof window.gmux.sharing.team === 'function'");
        if (!(await settled(k, Object.values(ids)))) throw new Error('the sessions never settled at 0.121.0');
        const recordBefore = recordSha();
        const made = await sharing(k, 'proposeShare', folder);
        const draft = made.ok ? made.value : null;
        const res = draft === null || draft.refusal ? { ok: false } : await sharing(k, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
        const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
        const st0 = await sharing(k, 'status');
        const invite = (st0.value?.invites ?? [])[0] ?? null;
        if (l === null || !l.ok) throw new Error(`0.121.0 made no link (${J(draft?.refusal ?? res.error ?? null)})`);
        const joined = await joiner0Launch('p380-parent-joiner0-e0', resolve(PARENT380), { link: res.value.link, namesSocket: joiner0Last === 'E0' });
        // Not graded at 0.121.0's own door (no row names an agent there): printed, so a reader sees the preload's tap work.
        report.printed.e0DoorRows = joined.doorRows;
        await sleep(1_000);
        const after = await status(k);
        const st1 = await sharing(k, 'status');
        joiner0Device = (st1.value?.macs ?? [])[0]?.device ?? null;
        // The lines carry the joining copy's label, which may be a computer's name, so a line is kept as its sha256
        // (WHAT IT NEVER PRINTS): E1 holds HEAD's to these, one for one, and needs no line's words.
        e0 = after === null ? null : { hash: after.confirmHash, lines: linesDigest(after.confirmLines) };
        const notListed = Object.entries(world).filter(([n, w]) => !(w.folder === 'p1' && w.agent === 'claude')).map(([n]) => n);
        arm('E0', {
          parentIsParent: team.ok && team.value === true && typeof draft?.line === 'string' && !draft.line.includes(' read your agent sessions of '),
          before: before.status === null ? null : { confirmState: before.status.confirmState, state: before.status.state, hash: before.status.confirmHash },
          line: draft?.line ?? null,
          expectLine: invite === null ? null : shareLineOf(PROJECT_NAME, folder, invite.end),
          joined: joined.joined,
          names: joined.names,
          agents: joined.agents,
          notListed,
          after: after === null ? null : { confirmState: after.confirmState, state: after.state, hash: after.confirmHash },
          recordMoved: recordBefore !== null && recordBefore !== recordSha()
        });
      }, { namesSocket: PARENTS_ONLY && ownerParentsLast === 'E0' });
    });
  }

  // ======================================================================
  // PHASE 380.1, S0: the OWNER at 0.122.0 on the same profile shares P1 with
  // 0.122.0's every-agent link, and the 0.122.0 Mac joins while it runs.
  // ======================================================================
  if (on('S0')) {
    await armSafely('S0', async () => {
      await launch(OWNER, 'p3801-parent-s0', resolve(PARENT3801), async (k) => {
        const before = await waitStatus(k, (st) => st.confirmState === 'confirmed' && st.state === 'listening', 90_000);
        const team = await rev(k, "window.gmux !== undefined && window.gmux.sharing !== undefined && typeof window.gmux.sharing.team === 'function'");
        if (!(await settled(k, Object.values(ids)))) throw new Error('the sessions never settled at 0.122.0');
        const recordBefore = recordSha();
        const made = await sharing(k, 'proposeShare', folder);
        const draft = made.ok ? made.value : null;
        const res = draft === null || draft.refusal ? { ok: false } : await sharing(k, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
        const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
        const st0 = await sharing(k, 'status');
        const invite = (st0.value?.invites ?? [])[0] ?? null;
        if (l === null || !l.ok) throw new Error(`0.122.0 made no link (${J(draft?.refusal ?? res.error ?? null)})`);
        // As at E0, this parent's secret is not one of the run's searched ones: SEC holds HEAD's own confirmShare answers.
        const want = reachedNamesOf(worldReading(), STAND_IN_IDS) ?? [];
        const joined = await joinerCopyLaunch(JOINER1, 'p3801-parent-joiner1-s0', resolve(PARENT3801), { link: res.value.link, namesSocket: joiner1Last === 'S0', want: want.length });
        await sleep(1_000);
        const after = await status(k);
        const st1 = await sharing(k, 'status');
        joiner1Device = (st1.value?.macs ?? []).find((m) => m.device !== joiner0Device)?.device ?? null;
        // As E0's: each line kept as its sha256, since a line carries the joining copy's label.
        s0 = after === null ? null : { hash: after.confirmHash, lines: linesDigest(after.confirmLines) };
        arm('S0', {
          parentIsParent: team.ok && team.value === true && typeof draft?.line === 'string' && draft.line.includes(' read your agent sessions of '),
          presses: 0,
          before: before.status === null ? null : { confirmState: before.status.confirmState, state: before.status.state, hash: before.status.confirmHash },
          line: draft?.line ?? null,
          expectLine: invite === null ? null : shareLineOf(PROJECT_NAME, folder, invite.end, true),
          joined: joined.joined,
          names: joined.names,
          agents: joined.agents,
          doorAgents: joined.doorRows === null ? null : Object.fromEntries(joined.doorRows.map((r) => [r.name, r.agent])),
          world: worldReading(),
          launchable: [...STAND_IN_IDS],
          after: after === null ? null : { confirmState: after.confirmState, state: after.state, hash: after.confirmHash },
          recordMoved: recordBefore !== null && recordBefore !== recordSha()
        });
      }, { namesSocket: PARENTS_ONLY && ownerParentsLast === 'S0' });
    });
  }
  if (PARENTS_ONLY) throw new Error('P380_PARENTS_ONLY=1: a development run of the parents alone (PA, E0 and, with the third parent, S0); HEAD was not launched, so every arm after them is UNREADABLE');

  // ======================================================================
  // HEAD as owner, and, while it runs, the joiner.
  // (P380_PARENTS_ONLY: none of it runs.)
  // ======================================================================
  await launch(
    OWNER,
    'p378-head-owner',
    ROOT,
    async (o) => {
      const atLaunch = await waitStatus(o, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
      report.printed.ownerHooks = await mev(o, OWNER_HOOKS);
      const counted = await installCounters(o);
      report.printed.counters = counted;
      // Phase 380: settled as PA's were where it can be, so H0's answers are compared over the statuses PA's were.
      if (!(await settled(o, Object.values(ids), 60_000, paStatuses)) && !(await settled(o, Object.values(ids)))) throw new Error('the sessions never settled at HEAD');
      h0Statuses = await statusesOf(o);
      const answers = await phoneAnswers(ids);
      h0Reads = answers.reads;
      const live = (await counters(o))?.req?.length ?? 0;
      report.printed.counterLiveAtH0 = live;
      arm('H0', { presses: 0, atLaunch: atLaunch.status === null ? null : { confirmState: atLaunch.status.confirmState, state: atLaunch.status.state }, ...answers, parent: paReading === null ? null : { sharingBridge: paBridge, reads: paReading.reads, unknown: paReading.unknown, keys: { body: paReading.keys.body, write: paReading.keys.write } } });
      const counterLive = live >= READ_KEYS.length;

      // -------------------------------------------------------------- E1 (Phase 380)
      await armSafely('E1', async () => {
        const door = atLaunch.status;
        const joined = joiner0Device === null ? { joined: false, names: null, doorRows: null } : await joiner0Launch('p380-parent-joiner0-e1', resolve(PARENT380), { namesSocket: joiner0Last === 'E1' });
        // PHASE 380.1: the 0.122.0 Mac S0 joined with a '*' link, listed again under HEAD.
        const want = reachedNamesOf(worldReading(), STAND_IN_IDS) ?? [];
        const joined1 = joiner1Device === null ? { joined: false, names: null, agents: null, doorRows: null } : await joinerCopyLaunch(JOINER1, 'p3801-parent-joiner1-e1', resolve(PARENT3801), { namesSocket: joiner1Last === 'E1', want: want.length });
        const devices = [joiner0Device, joiner1Device].filter((d) => d !== null);
        const settings = devices.length < 2 ? null : await settingsShared(o, devices).catch(() => ({ read: false }));
        const rowOf = (d) => ({ row: settings?.rows?.[d]?.row === true, mark: settings?.rows?.[d]?.mark === true, shells: settings?.rows?.[d]?.shells === true });
        arm('E1', {
          presses: 0,
          door: door === null ? null : { confirmState: door.confirmState, state: door.state, hash: door.confirmHash, lines: linesDigest(door.confirmLines) },
          e0,
          s0,
          names: joined.names,
          doorRows: joined.doorRows,
          names1: joined1.names,
          agents1: joined1.agents,
          doorRows1: joined1.doorRows,
          world: worldReading(),
          launchable: [...STAND_IN_IDS],
          settings: settings === null ? null : { read: settings.read === true, topLines: settings.topLines ?? null, j0: rowOf(joiner0Device), j1: rowOf(joiner1Device) },
          phoneReads: h0Reads
        });
      });

      // -------------------------------------------------------------- SH
      let pressedAt = 0;
      await armSafely('SH', async () => {
        await mev(o, 'globalThis.__p378o.recording = true; true');
        const before = await status(o);
        const recordBefore = recordSha();
        await rev(o, `window.__p293.addProject(${J(P1)})`);
        await sleep(600);
        const menu = await mev(o, `(() => { const { Menu } = ${LOAD}('electron'); const top = Menu.getApplicationMenu(); const find = (items) => { for (const i of items) { if (String(i.label).startsWith('Share Project')) return i; if (i.submenu) { const x = find(i.submenu.items); if (x) return x; } } return null; }; const item = top ? find(top.items) : null; if (!item || item.enabled === false) return false; item.click(); return true; })()`);
        const sheetTitle = `Share ${PROJECT_NAME}`;
        const sheetBefore = await waitFor(async () => kv(o, `modal(${J(sheetTitle)})`).catch(() => null), 15_000, 300);
        // PHASE 382 (FS): the Files and history box as the sheet draws it, before anything is pressed.
        const boxBefore = await kv382(o, 'box()').catch(() => null);
        const lineIn = (text) => (String(text ?? '').split('\n').map((l) => l.trim()).find((l) => l.startsWith('Lets the first Mac that opens your link')) ?? null);
        // Return in the sheet: no link may be made.
        const confirmsBefore = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        await kv(o, `focusIn(${J(sheetTitle)})`).catch(() => null);
        await press(o, keyOf('\r'));
        await sleep(800);
        const confirmsAfterReturn = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        // Make link is disabled until main's draft is drawn (the sheet's `shareMayPress`): pressed once it is enabled.
        await waitFor(async () => {
          const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
          return m !== null && m.buttons.some((b) => b.text === 'Make link' && !b.disabled) ? true : null;
        }, 15_000, 250);
        pressedAt = Date.now();
        const pressed = await kv(o, `press(${J(sheetTitle)}, 'Make link')`).catch(() => false);
        const sheetAfter = await waitFor(async () => {
          const m = await kv(o, `modal(${J(sheetTitle)})`).catch(() => null);
          return m !== null && m.inputs.some((i) => String(i.value).startsWith('tortie://')) ? m : null;
        }, 20_000, 300);
        const linkText = sheetAfter?.inputs.find((i) => String(i.value).startsWith('tortie://'))?.value ?? null;
        // THE COUNTER'S OWN LIFE (the probe review): the press that made the link must be counted, or the 0 the
        // counter read across Return is the 0 of a recorder that records nothing.
        const confirmsAfterPress = JSON.parse(await mev(o, 'JSON.stringify(globalThis.__p378o.ipc.counts)'))['sharing:confirmShare'] ?? 0;
        const parsed = linkText === null ? null : joinLinkOf(linkText);
        if (parsed?.ok) {
          link1 = { text: linkText, ...parsed, folder };
          secrets.push(secretForms(parsed.ps));
          sec.confirmCalls += 1;
        }
        const after = await status(o);
        const st = await sharing(o, 'status');
        const invites = st.ok ? st.value.invites ?? [] : null;
        const store = await ownerStore(o, secrets.flatMap((s) => s.text));
        sec.store.beforeJoin = store.read ? store.holds : null;
        // PHASE 380 (D3, D4): the Share HEAD makes is an every-agent link; PHASE 380.1 (D3, D4): and the folder's shells,
        // so its line says agent and shell sessions.
        // PHASE 382 (D4, D30): and the box is on by default, so it names files and history.
        const expectLine = Array.isArray(invites) && invites.length === 1 ? shareLineOf(PROJECT_NAME, folder, invites[0].end, 'shell', true) : null;
        const sheetFacts = (m) => (m === null ? null : { title: m.text.includes(sheetTitle), line: lineIn(m.text), marks: m.marks, words: wordsOf(m.text), reachable: m.text.includes('This Mac can be reached') && m.text.includes(OWNER_NAME), makeLink: m.buttons.some((b) => b.text === 'Make link' && !b.submit), cancel: m.buttons.some((b) => b.text === 'Cancel'), copy: m.buttons.some((b) => b.text === 'Copy'), cancelInvite: m.buttons.some((b) => b.text === 'Cancel invite'), done: m.buttons.some((b) => b.text === 'Done'), inviteLink: /invite link/i.test(m.text) });
        // (`innerText` carries CSS's text-transform: the field's label is the
        // house `.field-label`, drawn upper case, so it is read case-blind;
        // the integrator's fix after the first app run read it absent.)
        arm('SH', {
          menuItem: menu === true && pressed === true,
          folder,
          pressedAt,
          before: sheetFacts(sheetBefore),
          after: sheetFacts(sheetAfter),
          expectLine,
          returnMadeLink: confirmsAfterReturn !== confirmsBefore,
          confirmCounterLive: confirmsAfterPress > confirmsBefore,
          link: parsed === null ? null : { ok: parsed.ok, why: parsed.why, host: parsed.host, port: parsed.port, name: parsed.name, from: parsed.from, end: parsed.end, fpIsDoor: parsed.fp === A.fp, keys: parsed.keys, sha: sha(String(linkText)) },
          invites: invites === null ? null : invites.map((i) => ({ folder: i.folder, end: i.end, name: i.name })),
          door: { before: before === null ? null : { confirmState: before.confirmState, state: before.state, hash: before.confirmHash }, after: after === null ? null : { confirmState: after.confirmState, state: after.state, hash: after.confirmHash }, recordMoved: recordBefore !== null && recordBefore !== recordSha() }
        });
        await kv(o, `press(${J(sheetTitle)}, 'Done')`).catch(() => false);
        // ------------------------------------------------------------ FS (Phase 382)
        if (on('FS')) {
          await armSafely('FS', async () => {
            const stored = (store.invites ?? []).find((i) => i.project === folder && i.end === link1?.end) ?? null;
            const openId = Array.isArray(invites) && invites.length === 1 ? (st.value.invites[0].id ?? null) : null;
            const settings = openId === null ? null : await settingsShared(o, [], [openId]).catch(() => ({ read: false }));
            arm('FS', {
              box: boxBefore,
              line: lineIn(sheetBefore?.text),
              expectLine,
              routes: stored === null ? null : stored.routes,
              settings: settings === null ? null : { read: settings.read === true, inviteFiles: settings.rows?.[openId]?.files ?? 0 }
            });
          });
        }
      });
      if (on('PH')) {
        const p = await phonePoint(o, 'SH');
        if (p !== null) points.push(p);
      }
      // Phase 381: Phase 378's joiner runs only when one of its arms is asked (NEEDS_378_JOINER).
      if (NEEDS_378_JOINER) {
      if (link1 === null) throw new Error('no link was made, so no Mac can join: every arm after SH is UNREADABLE');
      writeFileSync(COLD_LINK, link1.text, { mode: 0o600 });

      // ==================================================================
      // THE JOINER, at HEAD, while the owner runs.
      // ==================================================================
      await launch(
        JOINER,
        'p378-head-joiner',
        ROOT,
        async (j) => {
          const jrec = async () => JSON.parse(await mev(j, 'JSON.stringify(globalThis.__p378j ? { cold: globalThis.__p378j.cold, focus: globalThis.__p378j.focus, dns: globalThis.__p378j.dns, net: globalThis.__p378j.net, http: globalThis.__p378j.http, protocol: globalThis.__p378j.protocol, errors: globalThis.__p378j.errors, counts: globalThis.__p378j.ipc.counts, writes: globalThis.__p378j.ipc.writes, over: globalThis.__p378j.ipc.over } : null)'));
          await kv(j, `stubClipboard(${J(PASTE_TEXT)})`).catch(() => null);
          const joinTitle = 'Join a Shared Project';
          const sheetOf = async () => {
            const m = await kv(j, `modal(${J(joinTitle)})`).catch(() => null);
            if (m === null) return null;
            const flat = m.text.replace(/\s+/g, ' ');
            return { project: new RegExp(`Project ${PROJECT_NAME}\\b`).test(flat), from: new RegExp(`From ${FROM}\\b`).test(flat), youGet: /You get Sessions, to read/.test(flat), claudeOnly: flat.includes('Claude Code sessions only'), join: m.buttons.some((b) => b.text === 'Join' && !b.submit && !b.autofocus), cancel: m.buttons.some((b) => b.text === 'Cancel'), words: wordsOf(m.text) };
          };
          const appState = async () => value(j, 'window.__gmuxP95.state()');
          const linkParts = [link1.text, link1.ps, link1.fp, link1.dk, link1.dx, Buffer.from(OWNER_NAME).toString('base64url')];
          const logPath = join(JOINER.profile, 'logs', 'app.log');
          const logLen = () => {
            try {
              return statSync(logPath).size;
            } catch {
              return 0;
            }
          };
          const logSince = (from) => {
            try {
              return readFileSync(logPath).subarray(from).toString('utf8');
            } catch {
              return '';
            }
          };
          const storesSnapshot = () => {
            const out = {};
            eachFileUnder(join(JOINER.profile, 'gmux'), (p) => {
              if (p.includes('/logs/')) return;
              try {
                out[p.slice(JOINER.profile.length)] = sha(readFileSync(p));
              } catch {
                out[p.slice(JOINER.profile.length)] = 'unread';
              }
            });
            return out;
          };
          let sheetDrawnAt = 0;

          // ------------------------------------------------------------ LK
          await armSafely('LK', async () => {
            const relayAt0 = joinerRelay.conns.length;
            const dnsAt0 = JOINER.dns.log().length;
            const r0 = await jrec();
            const coldSheet = await waitFor(sheetOf, 30_000, 300);
            const state0 = await appState();
            const cold = r0?.cold === null || r0?.cold === undefined ? null : { emitted: r0.cold.emitted === true, readyAtEmit: r0.cold.readyAtEmit, prevented: r0.cold.prevented === true, sheet: coldSheet, projects: state0.projects.length, sessions: state0.sessions.length, sharedStore: existsSync(join(JOINER.profile, 'gmux', 'sharing', 'shared.json')) };
            await kv(j, `press(${J(joinTitle)}, 'Cancel')`).catch(() => false);
            await waitFor(async () => ((await sheetOf()) === null ? true : null), 10_000, 200);
            // WARM: the window up, the link emitted through main's inspector.
            const stores0 = storesSnapshot();
            const log0 = logLen();
            const stateW0 = await appState();
            const warmEv = await mev(j, `(() => { const { app } = ${LOAD}('electron'); const ev = { defaultPrevented: false, preventDefault() { ev.defaultPrevented = true; } }; app.emit('open-url', ev, ${J(link1.text)}); return { emitted: true, prevented: ev.defaultPrevented }; })()`);
            const warmSheet = await waitFor(sheetOf, 30_000, 300);
            sheetDrawnAt = Date.now();
            const stateW1 = await appState();
            const stores1 = storesSnapshot();
            const logged = logSince(log0);
            // Return in the sheet presses nothing.
            const joinCalls0 = (await jrec())?.counts?.['sharing:join'] ?? 0;
            const relayBeforeReturn = joinerRelay.conns.length;
            await kv(j, `focusIn(${J(joinTitle)})`).catch(() => null);
            await press(j, keyOf('\r'));
            await sleep(900);
            const r1 = await jrec();
            const returnPress = { joinCalls: (r1?.counts?.['sharing:join'] ?? 0) - joinCalls0, sheetOpen: (await sheetOf()) !== null, relayConns: joinerRelay.conns.length - relayBeforeReturn };
            const linkHost = OWNER_NAME;
            const net = r1 === null ? null : {
              toDoor: (r1.net ?? []).filter((x) => x.port === joinerRelay.port || x.host === linkHost).length,
              tsLookups: (r1.dns ?? []).filter((x) => String(x.host).endsWith('.ts.net')).length,
              requests: (r1.http ?? []).filter((x) => x.port === joinerRelay.port || x.path === '/pair' || String(x.path).startsWith('/v1/')).length
            };
            // THE RECORDERS' OWN LIFE (the probe review), asked AFTER the zeros above were read: one DNS lookup,
            // one socket connect and one HTTP request made in the joining Mac's main, each of which throws
            // before it reaches the network (a hostname that is not a string, a port of -1, an agent whose
            // connection throws), must each reach the preload's record. A preload that recorded nothing
            // would otherwise read as "nothing was sent". (The joiner's own DNS stand-in is no witness: the
            // harness dial asks no name, so its count is 0 by construction.)
            const controls = await mev(
              j,
              `(() => { const r = ${LOAD}; const x = globalThis.__p378j; if (!x) return 'null'; const n0 = { dns: x.dns.length, net: x.net.length, http: x.http.length }; try { r('node:dns').lookup(378, () => {}); } catch (e) { } const s = new (r('node:net').Socket)(); try { s.connect({ host: '127.0.0.1', port: -1 }); } catch (e) { } try { s.destroy(); } catch (e) { } try { const h = r('node:http'); const agent = new h.Agent(); agent.createConnection = () => { throw new Error('p378 control: no socket'); }; const q = h.request({ host: '127.0.0.1', port: 9, path: '/p378-control', agent }); q.on('error', () => {}); q.destroy(); } catch (e) { } return JSON.stringify({ dns: x.dns.length - n0.dns, net: x.net.length - n0.net, http: x.http.length - n0.http }); })()`
            )
              .then((t) => JSON.parse(t))
              .catch(() => null);
            const loggedAll = logSince(0);
            const strip = (s) => J({ projects: s.projects.map((p) => p.id), sessions: s.sessions.map((x) => x.id) });
            arm('LK', {
              cold,
              warm: warmSheet === null ? { emitted: warmEv?.emitted === true, prevented: warmEv?.prevented === true, sheet: null } : { emitted: warmEv?.emitted === true, prevented: warmEv?.prevented === true, sheet: warmSheet, projectsSame: J(stateW0.projects.map((p) => p.id)) === J(stateW1.projects.map((p) => p.id)), sessionsSame: strip(stateW0) === strip(stateW1), storesSame: J(stores0) === J(stores1), storesMoved: [...new Set([...Object.keys(stores0), ...Object.keys(stores1)])].filter((f) => stores0[f] !== stores1[f]).sort() },
              relayConns: joinerRelay.conns.length - relayAt0,
              dnsQuestions: JOINER.dns.log().length - dnsAt0,
              net,
              hooksLive: controls !== null && controls.dns >= 1 && controls.net >= 1 && controls.http >= 1,
              controls,
              // The WHOLE log, the cold arrival's lines among them (the probe review: the warm half alone was read).
              logLeaks: linkParts.filter((p) => logged.includes(p) || loggedAll.includes(p)).length,
              focusSteals: (r1?.focus ?? []).filter((x) => x.steal).length,
              returnPress,
              preloadErrors: r1?.errors ?? null
            });
          });

          // ------------------------------------------------------------ JN
          await armSafely('JN', async () => {
            const storeBefore = await ownerStore(o);
            const c0 = await counters(o);
            const wait = 650 - (Date.now() - sheetDrawnAt);
            if (wait > 0) await sleep(wait);
            if ((await kv(j, `press(${J(joinTitle)}, 'Join')`)) !== true) throw new Error('the Join button could not be pressed');
            // PHASE 380: an every-agent link lists every launchable agent's P1 sessions, so the wait is for all of them;
            // PHASE 380.1: and the P1 shell.
            const wantRows = (reachedNamesOf(worldReading(), STAND_IN_IDS, true) ?? []).length;
            const joined = await waitFor(async () => {
              const st = await appState();
              const shared = st.projects.filter((p) => String(p.machineId ?? '').startsWith('share:'));
              const rows = st.sessions.filter((s) => String(s.machineId ?? '').startsWith('share:'));
              return shared.length >= 1 && rows.length >= Math.max(2, wantRows) ? { st, shared, rows } : null;
            }, 120_000, 500);
            await sleep(1_500);
            sharedProjectId = joined?.shared?.[0]?.id ?? null;
            if (sharedProjectId !== null) {
              await kv(j, `activateTab(${J(sharedProjectId)})`).catch(() => false);
              await sleep(800);
            }
            const c1 = await counters(o);
            const st = await sharing(o, 'status');
            // PHASE 380: the 0.121.0 Mac E0 joined is on his list too; the Mac that joined now is the other one.
            // PHASE 380.1 (the integrator): and so is the 0.122.0 Mac S0 joined, which the first run of this phase
            // took for the HEAD joiner (JN read its row, LV raised it, RM counted it).
            const mac = st.ok ? (st.value.macs ?? []).find((m) => m.device !== joiner0Device && m.device !== joiner1Device) ?? null : null;
            joinedDevice = mac?.device ?? null;
            joinedLabel = mac?.label ?? null;
            const storeAfter = await ownerStore(o, secrets.flatMap((s) => s.text));
            sec.store.afterJoin = storeAfter.read ? storeAfter.holds : null;
            const toasts = await kv(o, 'toasts()').catch(() => []);
            const want = joinedLabel === null ? null : noticeOf(joinedLabel, PROJECT_NAME);
            const toast = want === null ? null : toasts.find((t) => t.text === want) ?? null;
            const door = await status(o);
            sharedIds = joined === null ? null : Object.fromEntries(joined.rows.map((s) => [s.name, s.id]));
            report.printed.joined = { label: joinedLabel === null ? null : { sha: sha(joinedLabel), length: joinedLabel.length }, machine: joined?.shared?.[0]?.machineId ?? null };
            // PHASE 380: each row's agent three ways. The joiner's own row and its mark; the mark the OWNER draws for
            // the same session (his P1 tab brought forward); and the agent his door sent, from the answer's bytes.
            const joinerMarks = await kv(j, 'marks()').catch(() => ({}));
            // Each row's agent from the joining Mac's own sessions.list() (its app state names none).
            const joinerListed = await sessions(j);
            const joinerAgentOf = (id) => joinerListed.find((s) => s.id === id)?.agent ?? null;
            const ownerState = await value(o, 'window.__gmuxP95.state()').catch(() => null);
            const ownerP1 = ownerState?.projects?.find((p) => p.path === folder && (p.machineId ?? 'local') === 'local')?.id ?? null;
            if (ownerP1 !== null) {
              await kv(o, `activateTab(${J(ownerP1)})`).catch(() => false);
              await sleep(800);
            }
            const ownerMarksById = await kv(o, 'marks()').catch(() => ({}));
            const doorRows = await doorRowsOf(j);
            const settings = joinedDevice === null ? null : await settingsShared(o, [joinedDevice]).catch(() => ({ read: false }));
            arm('JN', {
              pairs: c0 === null || c1 === null ? null : { requests: c1.req.slice(c0.req.length).filter(([r]) => r === 'pair').length, answers: c1.pair.slice(c0.pair.length).map(([s]) => s) },
              tab:
                joined === null
                  ? { projects: 0 }
                  : {
                      projects: joined.shared.length,
                      machineShared: joined.rows.every((s) => s.machineId === joined.shared[0].machineId),
                      names: joined.rows.map((s) => s.name).sort(),
                      badges: await kv(j, 'badges()').catch(() => 0),
                      agents: Object.fromEntries(joined.rows.map((s) => [s.name, joinerAgentOf(s.id)])),
                      marks: Object.fromEntries(joined.rows.map((s) => [s.name, joinerMarks?.[s.id] ?? null]))
                    },
              world: worldReading(),
              launchable: [...STAND_IN_IDS],
              ownerMarks: Object.fromEntries(Object.keys(world).map((n) => [n, ownerMarksById?.[ownerIdOf(n)] ?? null])),
              doorAgents: doorRows === null ? null : Object.fromEntries(doorRows.map((r) => [r.name, r.agent])),
              settings: settings === null || settings.read !== true ? null : { row: settings.rows?.[joinedDevice]?.row === true, mark: settings.rows?.[joinedDevice]?.mark === true, shells: settings.rows?.[joinedDevice]?.shells === true },
              notice: toast === null ? { matches: false } : { matches: true, remove: toast.actions.includes('Remove'), words: wordsOf(toast.text) },
              // D4: the join copies the invite's agent, '*+shell' for a link HEAD makes since Phase 380.1 (build/p3801/SPEC.md D4).
              shape: storeBefore.read && storeAfter.read ? fulfilShapeOf(storeBefore, storeAfter, { end: link1.end, folder }, EVERY_AND_SHELL) : null,
              door: door === null ? null : { confirmState: door.confirmState, state: door.state }
            });
          });
          if (sharedIds === null || joinedDevice === null) throw new Error('the joining Mac never joined: every arm after JN is UNREADABLE');
          if (on('PH')) {
            const p = await phonePoint(o, 'JN');
            if (p !== null) points.push(p);
          }
          const sStd = sharedIds[NAMES.std];
          const sRec = sharedIds[NAMES.rec];
          /**
           * PHASE 380 (the integrator's reconciliation, build/p380/SPEC.md §As built): how long LV waits after a pane
           * takes keys before it types. Measured: a key typed at once after the raise or after a pane opens was
           * dropped by the pane's own gates in 3 of 3 runs at one pane or two and landed when typed 4 s later; those
           * gates (SharedPane, key-map) are the parent's and this phase does not move them.
           */
          const PANE_SETTLE_MS = 1_500;
          const open = async (sid) => {
            if (sharedProjectId !== null) await kv(j, `activateTab(${J(sharedProjectId)})`).catch(() => false);
            await value(j, `window.__gmuxP95.select(${J(sid)})`);
            return waitFor(async () => ((await kv(j, `found(${J(sid)})`).catch(() => false)) ? true : null), 20_000, 300);
          };
          /** The joiner's rows of a session, waited on until they equal the owner's capture (or the wait ends). */
          const compare = async (sid, ownerId, extra = []) => {
            let last = null;
            await waitFor(async () => {
              const jr = await kv(j, `rows(${J(sid)})`).catch(() => null);
              const ow = captureOf(ownerId, extra);
              // `via` says where the owner's rows came from (the probe review): tmux's own `capture-pane -p` through
              // this file's client, and never a composition of the door's or of this file's.
              last = { joiner: jr === null ? null : trimRows(jr.rows), owner: ow === null ? null : trimRows(ow), via: ow === null ? null : 'capture-pane', alternate: paneFormat(ownerId, '#{alternate_on}') === '1' };
              return rowsEqual(last.joiner, last.owner) ? true : null;
            }, 20_000, 400);
            return last;
          };

          // ------------------------------------------------------------ RD
          await armSafely('RD', async () => {
            const screens = {};
            if ((await open(sRec)) === null) throw new Error("the recorder's pane never mounted a terminal");
            screens.rec = await compare(sRec, ids.rec);
            const ownerSgr = (captureOf(ids.rec, ['-e']) ?? []).some((l) => l.includes('\u001b[3'));
            const colours = { owner: ownerSgr, joiner: ((await kv(j, `colours(${J(sRec)})`).catch(() => 0)) ?? 0) > 0 };
            // A page of history: wheel up until the viewport is a page above the live rows.
            let scroll = null;
            const history = Number(paneFormat(ids.rec, '#{history_size}') ?? '0');
            const ownerAll = captureOf(ids.rec, ['-S', '-', '-E', '-']) ?? [];
            await waitFor(async () => {
              await wheelAt(j, sRec, -240).catch(() => false);
              const r = await kv(j, `rows(${J(sRec)})`).catch(() => null);
              if (r === null) return null;
              const upBy = r.baseY - r.viewportY;
              const atIdx = windowAt(ownerAll, r.rows);
              scroll = { up: upBy, rows: r.nrows, at: atIdx, history, via: ownerAll.length > 0 ? 'capture-pane' : null };
              return upBy >= r.nrows && atIdx >= 0 ? true : null;
            }, 25_000, 500);
            // NOT GRADED, for whoever reads a page that never came (the probe review; the fourth app run's RD read
            // 0 rows up): whether the door's live picture of this pane offered history at all (`depth` and
            // `space`, which the pane's `startHold` needs), read through the joining Mac's own channel.
            if (scroll !== null) {
              const pic = await sharing(j, 'screen', { sessionId: sRec, since: null });
              scroll.picture = pic.ok && pic.value !== null ? { depth: pic.value?.screen?.depth ?? null, spaced: typeof pic.value?.screen?.space === 'string' } : null;
            }
            // Back to live before the next screen: genuine notches down until the view is at the live rows.
            await waitFor(async () => {
              await wheelAt(j, sRec, 2_400).catch(() => false);
              const r = await kv(j, `rows(${J(sRec)})`).catch(() => null);
              return r !== null && r.viewportY >= r.baseY ? true : null;
            }, 15_000, 300);
            if ((await open(sStd)) === null) throw new Error("the stand-in's pane never mounted a terminal");
            await tell(ids.std, [{ op: 'idle' }]);
            screens.idle = await compare(sStd, ids.std);
            await tell(ids.std, [{ op: 'press', command: 'ls p378' }]);
            await sleep(400);
            screens.ask = await compare(sStd, ids.std);
            await tell(ids.std, [{ op: 'alt', then: { op: 'idle' } }]);
            await sleep(400);
            screens.alt = await compare(sStd, ids.std);
            // THE QUESTION IS CLOSED AS CLAUDE CODE CLOSES ONE (the probe review): the `press` above posted a
            // PermissionRequest (hooks.ts: `needs_input`), and the screens after it were redrawn with NO hook,
            // which no real Claude Code does. In the fourth app run of 2026-12-02 every PH point after this arm
            // waited its 90 s and never settled, and the owner's manifest's last status for this session read
            // `needs_input`; a session the door reads as waiting is offered no message (`canSay`), which is
            // the line LV's `say` waits for. A short turn ends the question the agent's own way: `work` posts
            // `Stop` when it ends (hooks.ts: `idle`), then draws the idle prompt.
            await tell(ids.std, [{ op: 'alt', on: false, then: { op: 'work', ms: 300 } }]);
            // PHASE 380: every other agent's session, opened at the joiner and held to the owner's capture-pane;
            // PHASE 380.1: and the P1 shell.
            const agentScreens = {};
            let shellPrint = null;
            for (const name of (reachedNamesOf(worldReading(), STAND_IN_IDS, true) ?? []).filter((n) => world[n].agent !== 'claude')) {
              const sid = sharedIds[name];
              const owned = ownerIdOf(name);
              if (sid === undefined || owned === null || (await open(sid)) === null) {
                agentScreens[name] = { joiner: null, owner: captureOf(owned ?? ''), via: null };
                continue;
              }
              // PHASE 380.1's fix round: the shell's own screen holds coloured and wide rows before it is compared.
              if (world[name].agent === 'shell') shellPrint = printIntoShell(owned);
              agentScreens[name] = await compare(sid, owned);
              if (shellPrint !== null && world[name].agent === 'shell') {
                const ownerRows = captureOf(owned) ?? [];
                shellPrint.ownerHas = SHELL_PRINT.every((l) => ownerRows.includes(l.text));
                shellPrint.ownerSgr = (captureOf(owned, ['-e']) ?? []).some((l) => /\u001b\[[0-9;]*(3[1-7]|4[0-7])/.test(l));
                shellPrint.joinerColours = ((await kv(j, `colours(${J(sid)})`).catch(() => 0)) ?? 0) > 0;
              }
            }
            arm('RD', { screens, colours, scroll, world: worldReading(), launchable: [...STAND_IN_IDS], agentScreens, shellPrint });
          });

          // ------------------------------------------------------------ R0 (unmoved: the key recorder is Claude Code's)
          await armSafely('R0', async () => {
            if ((await open(sRec)) === null) throw new Error("the recorder's pane never mounted");
            await sleep(800);
            const focused = (await kv(j, `focus(${J(sRec)})`).catch(() => false)) === true;
            const c0 = await counters(o);
            const r0 = await jrec();
            const from = hr();
            const keys = 'abcdefghijklmnopqrstuvwxyz0123456789'.repeat(3).slice(0, 100);
            if (focused) {
              await typeText(j, keys, 10);
              await kv(j, `paste(${J(sRec)}, ${J(PASTE_TEXT)})`).catch(() => false);
              await press(j, keyOf('1'));
            }
            await sleep(1_500);
            const c1 = await counters(o);
            const r1 = await jrec();
            const strip = await kv(j, `strip(${J(FROM)})`).catch(() => null);
            // THE RECORDERS' OWN LIFE (the probe review), read after the zeros above: the http hook must hold
            // this Mac's own /pair from JN (the same hook the write requests are counted by), and the invoke
            // recorder must count one read asked of it now (the same wrapper the write calls are counted by).
            const httpLive = (r1?.http ?? []).some((x) => x.method === 'POST' && x.path === '/pair');
            await rev(j, 'window.gmux.sharing.joins()');
            const r2 = await jrec();
            const ipcLive = (r2?.counts?.['sharing:joins'] ?? 0) > (r1?.counts?.['sharing:joins'] ?? 0);
            arm('R0', {
              focused,
              owner: c0 === null || c1 === null ? { live: false } : { live: counterLive, writes: c1.req.slice(c0.req.length).filter(([r]) => WRITE_ROUTES.includes(r)).length },
              joiner: { ipc: Object.fromEntries(SHARING_WRITES.map((ch) => [ch, (r1?.counts?.[ch] ?? 0) - (r0?.counts?.[ch] ?? 0)])), writeRequests: (r1?.http ?? []).slice((r0?.http ?? []).length).filter((x) => x.method === 'POST' && WRITE_ROUTES.some((w) => x.path === `/v1/${w}`)).length, httpLive, ipcLive },
              recorderBytes: recorderReads(from) === null ? null : recorderHex(from).length / 2,
              strip
            });
          });

          // ------------------------------------------------------------ LV
          await armSafely('LV', async () => {
            const out = {};
            // Phase 380.1: the P2 shell's pane before anything is typed into the P1 shell.
            let shell2Before = null;
            const proposed = await sharing(o, 'proposeRaise', joinedDevice);
            const lines = proposed.ok && proposed.value !== null ? proposed.value.lines : null;
            const confirmed = lines === null ? { ok: false } : await sharing(o, 'confirmRaise', { device: joinedDevice, linesRead: lines, hashRead: proposed.value.hash });
            const door = await status(o);
            // PHASE 380 (D3): the Mac joined by HEAD's link reaches every agent; PHASE 380.1 (D3): and the folder's shells,
            // so the raise he presses names them.
            out.raise = { linesReadWrite: Array.isArray(lines) && lines.some((l) => l.includes('read and write to the agent and shell sessions in')), allowed: confirmed.ok === true, confirmState: door?.confirmState ?? null };
            await open(sRec);
            out.strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === STRIP_RW ? STRIP_RW : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            // keys
            {
              out.keysReady = (await waitFor(async () => ((await kv(j, `takesKeys(${J(sRec)})`).catch(() => false)) === true ? true : null), 20_000, 250)) === true;
              await sleep(PANE_SETTLE_MS);
              await kv(j, `focus(${J(sRec)})`).catch(() => false);
              const from = hr();
              const before = (await jrec())?.writes?.length ?? 0;
              await typeText(j, 'p378k', 40);
              const done = await waitFor(() => (recorderHex(from).includes(Buffer.from('p378k').toString('hex')) ? true : null), 15_000, 200);
              const after = await jrec();
              out.keys = { landed: done === true, writes: (after?.writes ?? []).slice(before).map((w) => w.outcome), at: Date.now() };
            }
            // paste, bracketed
            {
              const from = hr();
              await kv(j, `paste(${J(sRec)}, ${J(PASTE_TEXT)})`).catch(() => false);
              const want = Buffer.from(`\u001b[200~${PASTE_TEXT}\u001b[201~`).toString('hex');
              out.paste = { bracketed: (await waitFor(() => (recorderHex(from).includes(want) ? true : null), 15_000, 200)) === true };
            }
            // his header names the Mac and the minute of the keys write
            {
              await value(o, `window.__gmuxP95.select(${J(ids.rec)})`).catch(() => null);
              const want = joinedLabel === null ? null : `${joinedLabel} wrote `;
              const text = await waitFor(async () => {
                const t = await kv(o, 'bodyText()').catch(() => '');
                return want !== null && t.includes(want) ? t : null;
              }, 20_000, 500);
              const m = text === null || want === null ? null : new RegExp(`${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\d{2}:\\d{2})`).exec(text);
              const minutes = [clockOf(out.keys?.at ?? Date.now()), clockOf((out.keys?.at ?? Date.now()) - 60_000), clockOf((out.keys?.at ?? Date.now()) + 60_000)];
              out.header = { matches: m !== null && minutes.includes(m[1]), words: m === null ? 99 : wordsOf(`${joinedLabel} wrote ${m[1]}`) };
            }
            // say: one line at the stand-in's empty prompt
            {
              // The agent's own idle, ended by its own `Stop` (see RD's last step), so the door's say gate
              // (reply/gate.ts: idle or running) and its reader (`canSayOver`: the agent's registry idle, the
              // prompt empty) can say yes; then the DOOR'S OWN offer is read before the pane is held to
              // drawing its line (the probe review: a pane that draws no line over a door that offers no
              // message is right, and must not read as the pane's failure).
              await tell(ids.std, [{ op: 'work', ms: 300 }]);
              await open(sStd);
              const offeredSay = await waitFor(async () => {
                const s = await sharing(j, 'session', sStd);
                return s.ok && (s.value?.session?.reply ?? s.value?.reply)?.canSay === true ? true : null;
              }, 30_000, 500);
              const ready = await waitFor(async () => ((await kv(j, `sayInput(${J(sStd)})`).catch(() => false)) ? true : null), 30_000, 500);
              const from = hr();
              if (ready) {
                await typeText(j, SAY_TEXT, 25);
                await press(j, keyOf('\r'));
              }
              await waitFor(() => ((logFrom(ids.std, from) ?? []).some((l) => l.kind === 'submitted') ? true : null), 15_000, 200);
              await sleep(500);
              const subs = (logFrom(ids.std, from) ?? []).filter((l) => l.kind === 'submitted');
              out.say = { offered: offeredSay === true, submits: subs.length, text: subs.length === 1 && subs[0].hex === Buffer.from(SAY_TEXT).toString('hex'), inputDrawn: ready === true };
              await waitFor(async () => (stateOf(ids.std)?.mode === 'idle' ? true : null), 20_000, 300);
            }
            // choose: a digit on the stand-in's question
            {
              const before = (await jrec())?.counts ?? {};
              await tell(ids.std, [{ op: 'press', command: 'ls p378 choose' }]);
              await sleep(1_200);
              const offered = await waitFor(async () => {
                const s = await sharing(j, 'session', sStd);
                return s.ok && ((s.value?.session?.reply ?? s.value?.reply)?.pressable ?? []).length > 0 ? true : null;
              }, 20_000, 500);
              const from = hr();
              await kv(j, `focus(${J(sStd)})`).catch(() => false);
              if (offered) await press(j, keyOf('1'));
              await waitFor(() => ((logFrom(ids.std, from) ?? []).some((l) => l.kind === 'commit') ? true : null), 15_000, 200);
              await sleep(500);
              const after = (await jrec())?.counts ?? {};
              out.choose = { offered: offered === true, commits: (logFrom(ids.std, from) ?? []).filter((l) => l.kind === 'commit').length, chooseCalls: (after['sharing:choose'] ?? 0) - (before['sharing:choose'] ?? 0), keysCalls: (after['sharing:keys'] ?? 0) - (before['sharing:keys'] ?? 0) };
              // Closed the agent's own way, as RD's question is (a commit posts PostToolUse and draws idle with
              // no Stop, and an uncommitted question posts nothing): `work` ends in `Stop`, so PH can settle.
              await tell(ids.std, [{ op: 'work', ms: 300 }]);
            }
            // PHASE 380: what the door offers Codex and Gemini, a digit on Gemini, then one key and one paste into each
            // of the thirteen agents, every byte read off that agent's own log.
            {
              const replyOf = (s) => (s.ok ? s.value?.session?.reply ?? s.value?.reply ?? null : null);
              const sCodex = sharedIds[agentSessionName('codex')];
              const sGemini = sharedIds[agentSessionName('gemini')];
              await tell(ids[agentKey('codex')], [{ op: 'idle' }]).catch(() => null);
              const codexOffer = await waitFor(async () => {
                const rp = replyOf(await sharing(j, 'session', sCodex));
                return rp !== null && rp.canSay === true ? rp : null;
              }, 30_000, 500);
              const codexLast = codexOffer ?? replyOf(await sharing(j, 'session', sCodex));
              const geminiReply = replyOf(await sharing(j, 'session', sGemini));
              out.offers = {
                codex: codexLast === null ? null : { canSay: codexLast.canSay === true, pressable: Array.isArray(codexLast.pressable) ? codexLast.pressable : null },
                gemini: geminiReply === null ? null : { canSay: geminiReply.canSay === true, pressable: Array.isArray(geminiReply.pressable) ? geminiReply.pressable : null }
              };
              // Gemini: no message line drawn, and a digit is a key, never a choose.
              await open(sGemini);
              await sleep(1_500);
              const sayInput = (await kv(j, `sayInput(${J(sGemini)})`).catch(() => false)) === true;
              const focused = (await kv(j, `focus(${J(sGemini)})`).catch(() => false)) === true;
              const before = (await jrec())?.counts ?? {};
              const from = hr();
              if (focused) await press(j, keyOf('1'));
              const landed = await waitFor(() => ((agentReads('gemini', 'p1', from) ?? []).some((x) => Buffer.from(x.hex, 'hex').includes(0x31)) ? true : null), 10_000, 200);
              await sleep(500);
              const after = (await jrec())?.counts ?? {};
              out.gemini = { focused, sayInput, digit: { landed: landed === true, chooseCalls: (after['sharing:choose'] ?? 0) - (before['sharing:choose'] ?? 0), keysCalls: (after['sharing:keys'] ?? 0) - (before['sharing:keys'] ?? 0) } };
              // The matrix: each agent's own session (Claude Code's is the key recorder's), one token and one paste.
              const targetOf = (id) => (id === 'claude' ? NAMES.rec : agentSessionName(id));
              const logOf = (id, at) => (id === 'claude' ? recorderReads(at) : id === 'codex' ? (logFrom(ids[agentKey('codex')], at) ?? null)?.filter((l) => l.kind === 'read') ?? null : agentReads(id, 'p1', at));
              const allLogs = (at) => {
                const logs = { [`own:${'claude'}`]: recorderReads(at), std: (logFrom(ids.std, at) ?? []).filter((l) => l.kind === 'read'), two: (logFrom(ids.two, at) ?? []).filter((l) => l.kind === 'read'), codex2: (logFrom(ids[agentKey('codex', 'p2')], at) ?? []).filter((l) => l.kind === 'read'), gemini2: agentReads('gemini', 'p2', at) ?? [] };
                for (const id of STAND_IN_IDS) if (id !== 'claude') logs[`own:${id}`] = logOf(id, at) ?? [];
                return logs;
              };
              const start = hr();
              const sent = {};
              out.matrix = {};
              for (const [i, id] of STAND_IN_IDS.entries()) {
                const sid = sharedIds[targetOf(id)];
                const token = matrixKeyOf(i);
                const pasted = matrixPasteOf(id);
                sent[id] = { key: Buffer.from(token).toString('hex'), paste: Buffer.from(`\u001b[200~${pasted}\u001b[201~`).toString('hex') };
                if (sid === undefined || (await open(sid)) === null) {
                  out.matrix[id] = { session: targetOf(id), keyOwn: false, pasteOwn: false, keyElsewhere: [], pasteElsewhere: [], opened: false };
                  continue;
                }
                const ready = (await waitFor(async () => ((await kv(j, `takesKeys(${J(sid)})`).catch(() => false)) === true ? true : null), 20_000, 250)) === true;
                await sleep(PANE_SETTLE_MS);
                await kv(j, `focus(${J(sid)})`).catch(() => false);
                const at = hr();
                await typeText(j, token, 40);
                await kv(j, `paste(${J(sid)}, ${J(pasted)})`).catch(() => false);
                const own = () => (logOf(id, at) ?? []).map((x) => x.hex).join('');
                await waitFor(() => (own().includes(sent[id].key) && own().includes(sent[id].paste) ? true : null), 15_000, 200);
                out.matrix[id] = { session: targetOf(id), keyOwn: own().includes(sent[id].key), pasteOwn: own().includes(sent[id].paste), opened: true, ready };
              }
              await sleep(800);
              const logs = allLogs(start);
              for (const id of Object.keys(out.matrix)) {
                const elsewhere = (hex) => Object.entries(logs).filter(([k, l]) => k !== `own:${id}` && !(id === 'claude' && k === 'own:claude') && (l ?? []).map((x) => x.hex).join('').includes(hex)).map(([k]) => k);
                out.matrix[id].keyElsewhere = elsewhere(sent[id]?.key ?? 'ffffffff');
                out.matrix[id].pasteElsewhere = elsewhere(sent[id]?.paste ?? 'ffffffff');
              }
              out.launchable = [...STAND_IN_IDS];
              // PHASE 380.1 (§10.1 LV): one key and one paste into the P1 shell, read off its pane by this file's own
              // capture-pane and searched for in every agent's log; no Enter, no line break; the door offers it no
              // message and no press, and none is sent. The P2 shell's pane is read first, for the outside check.
              shell2Before = captureOf(ids.shell2);
              {
                const sShell = sharedIds[NAMES.shell];
                const hexOf = (t) => Buffer.from(t).toString('hex');
                const shellReply = sShell === undefined ? null : replyOf(await sharing(j, 'session', sShell));
                const opened = sShell !== undefined && (await open(sShell)) !== null;
                if (opened) {
                  await waitFor(async () => ((await kv(j, `takesKeys(${J(sShell)})`).catch(() => false)) === true ? true : null), 20_000, 250);
                  await sleep(PANE_SETTLE_MS);
                }
                const sayInput = opened && (await kv(j, `sayInput(${J(sShell)})`).catch(() => false)) === true;
                const focused = opened && (await kv(j, `focus(${J(sShell)})`).catch(() => false)) === true;
                const capBefore = captureOf(ids.shell);
                const counts0 = (await jrec())?.counts ?? {};
                const at = hr();
                if (focused) {
                  await typeText(j, SHELL_KEY, 40);
                  await kv(j, `paste(${J(sShell)}, ${J(SHELL_PASTE)})`).catch(() => false);
                }
                await waitFor(() => {
                  const c = (captureOf(ids.shell) ?? []).join('\n');
                  return c.includes(SHELL_KEY) && c.includes(SHELL_PASTE) ? true : null;
                }, 15_000, 200);
                await sleep(800);
                const capAfter = captureOf(ids.shell);
                const counts1 = (await jrec())?.counts ?? {};
                const logs = allLogs(at);
                const elsewhere = (hex) => Object.entries(logs).filter(([, l]) => (l ?? []).map((x) => x.hex).join('').includes(hex)).map(([k2]) => k2);
                const was = (capBefore ?? []).join('\n');
                const now = (capAfter ?? []).join('\n');
                out.shell = {
                  focused,
                  captured: capBefore !== null && capAfter !== null,
                  keyOwn: now.includes(SHELL_KEY) && !was.includes(SHELL_KEY),
                  pasteOwn: now.includes(SHELL_PASTE) && !was.includes(SHELL_PASTE),
                  keyElsewhere: elsewhere(hexOf(SHELL_KEY)),
                  pasteElsewhere: elsewhere(hexOf(SHELL_PASTE)),
                  canSay: shellReply?.canSay === true,
                  pressable: Array.isArray(shellReply?.pressable) ? shellReply.pressable : [],
                  sayInput,
                  chooseCalls: (counts1['sharing:choose'] ?? 0) - (counts0['sharing:choose'] ?? 0),
                  sayCalls: (counts1['sharing:say'] ?? 0) - (counts0['sharing:say'] ?? 0)
                };
              }
            }
            // outside the scope: the four writes at the P2 shell (Phase 380.1; the P1 shell before it), the P2 Claude Code,
            // P2's Codex and Gemini (Phase 380) and an id nobody has
            {
              const joinId = String(sStd).split(':')[1];
              if (shell2Before === null) shell2Before = captureOf(ids.shell2);
              const from = hr();
              out.outside = [];
              for (const [kind, owned] of [['shell2', ids.shell2], ['two', ids.two], ['codex2', ids[agentKey('codex', 'p2')]], ['gemini2', ids[agentKey('gemini', 'p2')]], ['nobody', UNKNOWN]]) {
                const sid = `share:${joinId}:${owned}`;
                for (const verb of LEVEL_WRITES) {
                  const arg = verb === 'keys' ? { sessionId: sid, keys: [{ t: 'x' }], turn: FIXTURE_Q, dialog: null } : verb === 'paste' ? { sessionId: sid, text: 'x', turn: FIXTURE_Q, dialog: null } : verb === 'say' ? { sessionId: sid, text: 'hello' } : { sessionId: sid, question: FIXTURE_Q, mark: 'abcdefabcdef', marker: '1' };
                  const got = await sharing(j, verb, arg);
                  const parent = parsedOrNull(paReading?.unknown?.[OUTSIDE_BODY_OF[verb]]?.body ?? '');
                  out.outside.push({ kind, verb, same: got.ok && parent !== null && outcomeOf(got.value) === outcomeOf(parent) });
                }
              }
              await sleep(800);
              const two = logFrom(ids.two, from) ?? [];
              const codex2 = logFrom(ids[agentKey('codex', 'p2')], from) ?? [];
              out.outsideBytes = two.filter((l) => l.kind === 'read').length + codex2.filter((l) => l.kind === 'read').length + (agentReads('gemini', 'p2', from) ?? []).length + (recorderReads(from) ?? []).length;
              out.shell2Pane = shell2Before !== null && J(trimRows(shell2Before)) === J(trimRows(captureOf(ids.shell2)));
            }
            arm('LV', out);
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'LV');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ LW
          await armSafely('LW', async () => {
            await open(sRec);
            await kv(j, `focus(${J(sRec)})`).catch(() => false);
            const from = hr();
            let lowered = 0;
            let loweredHr = 0n;
            const typing = (async () => {
              for (let i = 0; i < 60; i += 1) {
                await press(j, keyOf('w'));
                await sleep(100);
              }
            })();
            await sleep(1_500);
            const r = await sharing(o, 'setLevel', { device: joinedDevice, level: 'read' });
            lowered = Date.now();
            loweredHr = hr();
            await typing;
            await sleep(1_000);
            const w = (await jrec())?.writes ?? [];
            const firstAfter = w.filter((x) => x.ch === 'sharing:keys' && x.at >= lowered).sort((a, b) => a.at - b.at)[0] ?? null;
            const bytesAfter = (recorderReads(loweredHr + 1_500_000_000n) ?? []).filter((x) => Buffer.from(x.hex, 'hex').includes(0x77)).length;
            const strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === stripRead(FROM) ? stripRead(FROM) : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            arm('LW', { lowered: r.ok, landedBefore: (recorderReads(from) ?? []).filter((x) => BigInt(x.t) < loweredHr && Buffer.from(x.hex, 'hex').includes(0x77)).length, firstAfter: firstAfter === null ? null : { refused: firstAfter.outcome !== 'done', outcome: firstAfter.outcome ?? null }, bytesAfter, strip });
          });

          // ------------------------------------------------------------ PHASE 382's F arms (the joiner's)
          // After LW, so the joiner is at Read; FK raises it and lowers it again itself.
          if (JOINER_ARMS_P382.some((id) => on(id) && id !== 'FD')) {
            try {
              await filesArms(o, j, { open, settleMs: PANE_SETTLE_MS });
            } catch (err) {
              report.printed.filesArms = String(err?.message ?? err);
              say(`Phase 382's joiner block stopped: ${String(err?.message ?? err)}`);
            }
          }

          // ------------------------------------------------------------ J2
          await armSafely('J2', async () => {
            const out = {};
            const doorOf = (l) => ({ port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp });
            // The control: a fresh link of this file's own, joined and read, then removed.
            {
              const made = await sharing(o, 'proposeShare', folder);
              const draft = made.ok ? made.value : null;
              const res = draft === null ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
              const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
              if (l?.ok) {
                secrets.push(secretForms(l.ps));
                sec.confirmCalls += 1;
                const phone = phoneLib.makePhone(LABEL_CONTROL, l.dx);
                const keys = keysOfPhone(phone);
                const answer = await phoneLib.present(doorOf(l), sealShare(l.ps, keys));
                const word = phoneLib.pairAnswerOf(answer);
                const adopted = word.state === 'allowed' ? phoneLib.adoptCertificate(phone, word.cert) : { ok: false };
                const read = adopted.ok ? await phoneLib.signedGet(phone, doorOf(l), '/v1/sessions') : { status: 0 };
                const st = await sharing(o, 'status');
                const mac = st.ok ? (st.value.macs ?? []).find((m) => m.device === phone.id) : null;
                const removed = mac ? await sharing(o, 'removeMac', mac.device) : { ok: false };
                out.control = { allowed: word.state === 'allowed', certKey: adopted.ok === true, read: read.status, removed: removed.ok === true && !(removed.value?.macs ?? []).some((m) => m.device === phone.id) };
              } else out.control = { allowed: false };
            }
            const snapshot = async () => ({ record: recordSha(), store: (await ownerStore(o)).sha ?? null, macs: J(((await sharing(o, 'status')).value?.macs ?? []).map((m) => m.device).sort()) });
            out.before = await snapshot();
            const presentWith = async (ps) => {
              const phone = phoneLib.makePhone('p378 second', link1.dx);
              const keys = keysOfPhone(phone);
              const a = await phoneLib.present(doorOf(link1), sealShare(ps, keys));
              // `handshook` and the error say whether a 0 reached his door (see `answered`).
              return { status: a.status, body: a.body ?? '', handshook: a.handshook === true, error: typeof a.error === 'string' ? a.error.slice(0, 120) : null };
            };
            out.same = await presentWith(link1.ps);
            out.forged = await presentWith(randomBytes(16).toString('base64url'));
            out.after = await snapshot();
            arm('J2', out);
          });

          // ------------------------------------------------------------ CX
          await armSafely('CX', async () => {
            const shareOnce = async () => {
              const recordBefore = recordSha();
              const made = await sharing(o, 'proposeShare', folder);
              const draft = made.ok ? made.value : null;
              const res = draft === null ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
              const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
              if (l?.ok) {
                secrets.push(secretForms(l.ps));
                sec.confirmCalls += 1;
              }
              return { recordBefore, recordShared: recordSha(), link: l?.ok ? l : null, invite: res.value?.invite ?? null };
            };
            const presentLink = async (l) => {
              const phone = phoneLib.makePhone('p378 late', l.dx);
              const keys = keysOfPhone(phone);
              const a = await phoneLib.present({ port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp }, sealShare(l.ps, keys));
              return { status: a.status, body: a.body ?? '', handshook: a.handshook === true, error: typeof a.error === 'string' ? a.error.slice(0, 120) : null };
            };
            const second = await shareOnce();
            if (second.link === null) throw new Error('the second Share made no link');
            const st2 = await sharing(o, 'status');
            const inviteId = second.invite ?? (st2.value?.invites ?? [])[0]?.id ?? null;
            const cancelled = await sharing(o, 'cancelInvite', inviteId);
            second.cancel = cancelled.ok && !((cancelled.value?.invites ?? []).some((i) => i.id === inviteId)) ? 'cancelled' : 'not';
            second.recordAfter = recordSha();
            second.presented = await presentLink(second.link);
            const third = await shareOnce();
            if (third.link === null) throw new Error('the third Share made no link');
            await mev(o, `(() => { const r = globalThis.__p378o; const real = r.realNow; Date.now = () => real() + ${String(CLOCK_SHIFT_MS)}; r.shifted = true; return true; })()`);
            third.clockMoved = true;
            try {
              third.presented = await presentLink(third.link);
              await sleep(500);
            } finally {
              await mev(o, '(() => { const r = globalThis.__p378o; Date.now = r.realNow; r.shifted = false; return true; })()');
            }
            third.recordAfter = recordSha();
            const left = await sharing(o, 'status');
            const clockRestored = (await mev(o, 'Math.abs(Date.now() - globalThis.__p378o.realNow()) < 1000 && globalThis.__p378o.shifted === false')) === true;
            const strip = (x) => ({ recordBefore: x.recordBefore, recordShared: x.recordShared, recordAfter: x.recordAfter, cancel: x.cancel, presented: x.presented, clockMoved: x.clockMoved });
            arm('CX', { second: strip(second), third: strip(third), invitesAfter: left.ok ? (left.value.invites ?? []).length : null, clockRestored });
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'CX');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ RM
          await armSafely('RM', async () => {
            await open(sRec);
            await sleep(1_000);
            const openBefore = joinerRelay.open();
            const want = noticeOf(joinedLabel, PROJECT_NAME);
            // Only three notices are drawn at once, so every other sticky one is dismissed first (never Removed).
            for (let i = 0; i < 5 && (await kv(o, 'toasts()').catch(() => [])).every((t) => t.text !== want); i += 1) await kv(o, `dismissOthers(${J(want)})`).catch(() => 0);
            const clicked = (await kv(o, `toastAction(${J(want)}, 'Remove')`).catch(() => false)) === true;
            const cut = await waitFor(() => (openBefore.every((x) => x.closedAt !== null) ? true : null), 15_000, 250);
            const st = await sharing(o, 'status');
            const strip = await waitFor(async () => ((await kv(j, `strip(${J(FROM)})`).catch(() => null)) === stripGone(FROM) ? stripGone(FROM) : null), 60_000, 500) ?? (await kv(j, `strip(${J(FROM)})`).catch(() => null));
            const door = await status(o);
            const phone = await ask(A, 'GET', '/v1/blocked', null);
            // Phase 380: the 0.121.0 Mac E0 joined stays on his list; the Mac this arm removes is the other one.
            arm('RM', { clicked, macsAfter: st.ok ? (st.value.macs ?? []).filter((m) => m.device !== joiner0Device && m.device !== joiner1Device).length : null, heldCut: cut === true && openBefore.length > 0, strip, door: door === null ? null : { confirmState: door.confirmState, state: door.state }, phoneRead: phone.status });
          });
          if (on('PH')) {
            const p = await phonePoint(o, 'RM');
            if (p !== null) points.push(p);
          }

          // ------------------------------------------------------------ SEC, the joining Mac's half
          {
            const forms = secrets.flatMap((s) => s.text);
            try {
              sec.ipc.joiner = JSON.parse(await mev(j, `(() => { const r = globalThis.__p378j; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let hits = 0; for (const a of r.ipc.answers) if (forms.some((f) => a.text.includes(f))) hits += 1; return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, hits, protocol: r.protocol.length }); })()`));
            } catch {
              sec.ipc.joiner = { whole: false };
            }
            try {
              // The joining copy's own store (D30), opened in its own main whichever of the seal's shapes it holds.
              sec.joinerStore = JSON.parse(await mev(j, `(() => { const r = ${LOAD}; const fs = r('fs'); const path = r('path'); const { app, safeStorage } = r('electron'); const file = path.join(app.getPath('userData'), 'gmux', 'sharing', 'shared.json'); let raw; try { raw = fs.readFileSync(file); } catch (e) { return JSON.stringify({ read: false }); } const tries = []; try { const o = JSON.parse(raw.toString('utf8')); for (const k of ['sealed', 'seal', 'data']) if (typeof o[k] === 'string') tries.push(Buffer.from(o[k], 'base64')); } catch (e) { } tries.push(Buffer.from(raw.toString('utf8').trim(), 'base64'), raw); let opened = null; for (const b of tries) { try { const t = safeStorage.decryptString(b); if (t.startsWith('gmux-shared-v1:')) { opened = t; break; } } catch (e) { } } const forms = ${J(forms)}; const text = raw.toString('utf8') + (opened || ''); return JSON.stringify({ read: true, opened: opened !== null, holds: forms.some((f) => text.includes(f)) }); })()`));
            } catch {
              sec.joinerStore = { read: false };
            }
            // `ps -E` of this run's processes only: read the table, keep the pids that name this run or are the apps.
            const table = processTable();
            const ours = [...table.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || COPIES.some((c) => r.command.includes(c.short)) || apps.has(r.pid) || shims.has(r.pid)));
            let hits = 0;
            // The run's own control variable, which every launch carries: `ps -E` must show it in at least one
            // process, or a secret in an environment would not have been seen either (the probe review).
            let controls = 0;
            for (let i = 0; i < ours.length; i += 40) {
              const pids = ours.slice(i, i + 40).map((r) => String(r.pid));
              const e = run('/bin/ps', ['-E', '-ww', '-o', 'pid=,command=', '-p', pids.join(',')], { timeout: 20_000 });
              for (const line of String(e.stdout ?? '').split('\n')) {
                if (holdsSecret(line, secrets)) hits += 1;
                if (line.includes(PS_CONTROL)) controls += 1;
              }
            }
            sec.ps = { processes: ours.length, hits, controls };
          }
        },
        // PHASE 382.2: when FV relaunches this copy at the parent, that launch is the copy's last and names the socket.
        { namesSocket: !FV_DRIVEN, cold: true }
      );
      // ------------------------------------------------------------ FD (Phase 382): the joiner's disk, once it quit
      if (on('FD')) await armSafely('FD', async () => arm('FD', diskSearch(JOINER)));
      // ------------------------------------------------------------ FV (Phase 382.2): the parent on the very same world
      // After FD read the HEAD joiner's disk, the SAME joining profile, HOME and socket launched at 278bbaec while the
      // owner stays up (two Electrons at most), the share's tab brought forward and FF's six files opened from its
      // Explorer with no press. Its need is the defect he reported; a manifest copy read before and after it.
      if (on('FV')) await fvArm();
      }

      // ------------------------------------------------------------ PHASE 381, at HEAD's owner
      // The joining phone's Mac at 0.123.0 then HEAD, its phone paired once, before DG's setup (which leaves his
      // store as 0.121.0 and 0.122.0 open it). JX turns his door off and on again and leaves the join.
      if (NEEDS_381) {
        try {
          await phase381(o);
        } catch (err) {
          report.printed.phase381 = String(err?.message ?? err);
          say(`Phase 381's block stopped: ${String(err?.message ?? err)}`);
        }
      }

      // ------------------------------------------------------------ DG's setup (Phase 380), at HEAD
      // A fresh every-agent link joined by this file's own node client (as J2's control is, and kept), and a second
      // one left open, so the store 0.121.0 opens next holds an every-agent Mac AND an every-agent link.
      // Phase 380.1: DS stands on the same Mac and link, so asking DS asks the setup too.
      if (on('DG') || on('DS')) {
        try {
          const shareOnce = async () => {
            const made = await sharing(o, 'proposeShare', folder);
            const draft = made.ok ? made.value : null;
            const res = draft === null || draft.refusal ? { ok: false } : await sharing(o, 'confirmShare', { draft: draft.draft, linesRead: [...(draft.details ?? []), draft.line], hashRead: draft.hash });
            const l = res.ok && typeof res.value?.link === 'string' ? joinLinkOf(res.value.link) : null;
            if (l?.ok) {
              secrets.push(secretForms(l.ps));
              sec.confirmCalls += 1;
            }
            return l?.ok ? l : null;
          };
          const l = await shareOnce();
          if (l === null) throw new Error('HEAD made no link to join');
          const phone = phoneLib.makePhone(LABEL_DG, l.dx);
          const answer = await phoneLib.present({ port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp }, sealShare(l.ps, keysOfPhone(phone)));
          const word = phoneLib.pairAnswerOf(answer);
          const adopted = word.state === 'allowed' ? phoneLib.adoptCertificate(phone, word.cert) : { ok: false };
          dgClient = adopted.ok ? { phone, door: { port: secondRelay.port, name: l.host, publicPort: l.port, pin: l.fp } } : null;
          const read = dgClient === null ? { status: 0, body: '' } : await ask(dgClient, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
          const open = await shareOnce();
          const st = await sharing(o, 'status');
          const dgMac = (st.value?.macs ?? []).find((m) => m.device === phone.id) ?? null;
          dgOpenEnd = open?.end ?? null;
          dgDevice = phone.id;
          const rows = parsedOrNull(read.body)?.rows ?? [];
          dgHead = {
            joined: word.state ?? null,
            read: read.status,
            agents: rows.map((r) => r.agent ?? null),
            names: rows.map((r) => r.name).sort(),
            everyMac: dgMac?.everyAgent === true,
            everyLink: (st.value?.invites ?? []).some((i) => i.end === dgOpenEnd && i.everyAgent === true),
            // Phase 380.1 (D12): the status's `shells` on the Mac and the link HEAD made.
            shellsMac: dgMac?.shells === true,
            shellsLink: (st.value?.invites ?? []).some((i) => i.end === dgOpenEnd && i.shells === true)
          };
        } catch (err) {
          report.printed.dgSetup = String(err?.message ?? err);
        }
      }

      // ------------------------------------------------------------ SEC, the owner's half
      try {
        const forms = secrets.flatMap((s) => s.text);
        // The links this owner process minted: a link Phase 382's tail (FN) makes later is minted by another owner
        // process, whose answers this read never sees (the integrator's first app run read 8 secrets against 7 calls).
        sec.ipcSecrets = secrets.length;
        sec.ipc.owner = JSON.parse(await mev(o, `(() => { const r = globalThis.__p378o; const forms = ${J(forms)}; if (!r) return JSON.stringify({ whole: false }); let outside = 0; let confirmHits = 0; for (const a of r.ipc.answers) { const hit = forms.some((f) => a.text.includes(f)); if (!hit) continue; if (a.ch === 'sharing:confirmShare') confirmHits += 1; else outside += 1; } return JSON.stringify({ whole: !r.ipc.over, answers: r.ipc.answers.length, outside, confirmHits, confirmCalls: r.ipc.counts['sharing:confirmShare'] || 0, protocol: r.protocol.length }); })()`));
      } catch {
        sec.ipc.owner = { whole: false };
      }
    },
    // Phase 380: with DG asked, the owner's last launch is DG's, at 0.121.0, and that one names the socket;
    // Phase 380.1: with DS asked and DG not, DS's.
    { namesSocket: !on('DG') && !on('DS') && !NEEDS_382_TAIL }
  );

  // ======================================================================
  // PHASE 380.1, DS: the OWNER downgraded to 0.122.0 over the store HEAD left,
  // holding an every-agent-and-shell Mac and link, the 0.121.0 and the
  // 0.122.0 Mac. (The '*+shell' Mac is DG's node client: RM removed the HEAD
  // joiner copy, so no strip of its own can be read.)
  // ======================================================================
  if (on('DS')) {
    await armSafely('DS', async () => {
      await launch(
        OWNER,
        'p3801-parent-ds',
        resolve(PARENT3801),
        async (k) => {
          let listened = false;
          let beforeStatus = null;
          const started = Date.now();
          while (Date.now() - started < 15_000) {
            beforeStatus = (await status(k)) ?? beforeStatus;
            if (beforeStatus?.state === 'listening') listened = true;
            await sleep(1_000);
          }
          const phoneBefore = (await ask(A, 'GET', '/v1/blocked', null)).status;
          let ready = await waitStatus(k, (st) => st.confirmable === true && Array.isArray(st.confirmLines) && st.confirmLines.length > 0, 60_000);
          let pressedOn = false;
          if (!ready.ok) {
            await pocket(k, 'setDoor', { on: true });
            pressedOn = true;
            ready = await waitStatus(k, (st) => st.confirmable === true && Array.isArray(st.confirmLines) && st.confirmLines.length > 0, 60_000);
          }
          report.printed.dsPressedOn = pressedOn;
          const allowed = ready.ok ? await pocket(k, 'confirmDoor', { linesRead: ready.status.confirmLines, hashRead: ready.status.confirmHash }) : { ok: false };
          const after = await waitStatus(k, (st) => st.confirmState === 'confirmed' && st.state === 'listening', 90_000);
          const phoneAfter = (await ask(A, 'GET', '/v1/blocked', null)).status;
          const conns0 = secondRelay.conns.length;
          const refused = dgClient === null ? null : await ask(dgClient, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
          const reached = secondRelay.conns.slice(conns0).some((c) => c.refused !== true);
          const st = await sharing(k, 'status');
          const lines = after.status?.confirmLines ?? [];
          // NOT GRADED: what is still on disk. 0.122.0 rewrites no store on read, so the dropped row stays sealed
          // there for HEAD to read again (build/p3801/SPEC.md D7): printed by agent alone.
          const raw = await ownerStore(k);
          report.printed.dsStoreHolds = raw.read ? { scoped: (raw.scopedPhones ?? []).map((p) => p.scope?.agent ?? null), invites: (raw.invites ?? []).map((i) => i.agent) } : { read: false };
          const parentReads = st.ok
            ? {
                read: true,
                shellsMac: (st.value.macs ?? []).some((m) => m.device === dgDevice),
                shellsLink: (st.value.invites ?? []).some((i) => i.end === dgOpenEnd),
                joiner0: (st.value.macs ?? []).some((m) => m.device === joiner0Device),
                joiner1: (st.value.macs ?? []).some((m) => m.device === joiner1Device),
                linesNameShells: lines.some((l) => l.includes(LABEL_DG) || l.includes(' agent and shell sessions'))
              }
            : { read: false };
          const want = reachedNamesOf(worldReading(), STAND_IN_IDS) ?? [];
          const j1 = joiner1Device === null ? { names: null } : await joinerCopyLaunch(JOINER1, 'p3801-parent-joiner1-ds', resolve(PARENT3801), { namesSocket: joiner1Last === 'DS', want: want.length });
          const j0 = joiner0Device === null ? { names: null } : await joiner0Launch('p3801-parent-joiner0-ds', resolve(PARENT380), { namesSocket: joiner0Last === 'DS' });
          arm('DS', {
            head: dgHead,
            before: beforeStatus === null ? null : { confirmState: beforeStatus.confirmState, listened, phoneRead: phoneBefore },
            allowed: allowed.ok === true,
            after: after.status === null ? null : { confirmState: after.status.confirmState, state: after.status.state, phoneRead: phoneAfter },
            refused: refused === null ? null : { status: refused.status, reached, error: refused.error ?? null },
            parentReads,
            joiner1Names: j1.names,
            joiner0Names: j0.names,
            world: worldReading(),
            launchable: [...STAND_IN_IDS]
          });
        },
        { namesSocket: !on('DG') && !NEEDS_382_TAIL }
      );
    });
  }

  // ======================================================================
  // PHASE 380, DG: the OWNER downgraded to 0.121.0 over the store HEAD left,
  // holding an every-agent Mac and an every-agent link.
  // ======================================================================
  if (on('DG')) {
    await armSafely('DG', async () => {
      await launch(
        OWNER,
        'p380-parent-dg',
        resolve(PARENT380),
        async (k) => {
          // Before his Allow: 15 s of the door's own status, and the phone asking, publishing nothing.
          let listened = false;
          let beforeStatus = null;
          let phoneBefore = null;
          const started = Date.now();
          while (Date.now() - started < 15_000) {
            beforeStatus = (await status(k)) ?? beforeStatus;
            if (beforeStatus?.state === 'listening') listened = true;
            await sleep(1_000);
          }
          phoneBefore = (await ask(A, 'GET', '/v1/blocked', null)).status;
          // His Allow, pressed through the window's own channel over the lines and hash main drew.
          let ready = await waitStatus(k, (s) => s.confirmable === true && Array.isArray(s.confirmLines) && s.confirmLines.length > 0, 60_000);
          // A door that waits for his switch before it draws its lines is turned on the way PA turned it on (a press of
          // his own in Phone, never an Allow), and asked again.
          let pressedOn = false;
          if (!ready.ok) {
            await pocket(k, 'setDoor', { on: true });
            pressedOn = true;
            ready = await waitStatus(k, (s) => s.confirmable === true && Array.isArray(s.confirmLines) && s.confirmLines.length > 0, 60_000);
          }
          report.printed.dgPressedOn = pressedOn;
          const allowed = ready.ok ? await pocket(k, 'confirmDoor', { linesRead: ready.status.confirmLines, hashRead: ready.status.confirmHash }) : { ok: false };
          const after = await waitStatus(k, (s) => s.confirmState === 'confirmed' && s.state === 'listening', 90_000);
          const phoneAfter = (await ask(A, 'GET', '/v1/blocked', null)).status;
          // The every-agent Mac asks his door: a reading, through a relay that counts the connection it made.
          const conns0 = secondRelay.conns.length;
          const refused = dgClient === null ? null : await ask(dgClient, 'GET', '/v1/sessions?show=all&group=project&sort=recent', null);
          // A connection the relay refused (no door port to hand it to) reached nothing, so it is not counted.
          const reached = secondRelay.conns.slice(conns0).some((c) => c.refused !== true);
          // 0.121.0's own reading of the store, through its own channels.
          const st = await sharing(k, 'status');
          const lines = after.status?.confirmLines ?? [];
          const parentReads = st.ok
            ? {
                read: true,
                everyMac: (st.value.macs ?? []).some((m) => m.device === dgDevice),
                everyLink: (st.value.invites ?? []).some((i) => i.end === dgOpenEnd),
                joiner0: (st.value.macs ?? []).some((m) => m.device === joiner0Device),
                linesNameEvery: lines.some((l) => l.includes(LABEL_DG) || l.includes(' agent sessions') || l.includes(' agent and shell sessions'))
              }
            : { read: false };
          const joined = joiner0Device === null ? { names: null } : await joiner0Launch('p380-parent-joiner0-dg', resolve(PARENT380), { namesSocket: joiner0Last === 'DG' });
          arm('DG', {
            head: dgHead,
            before: beforeStatus === null ? null : { confirmState: beforeStatus.confirmState, listened, phoneRead: phoneBefore },
            allowed: allowed.ok === true,
            after: after.status === null ? null : { confirmState: after.status.confirmState, state: after.status.state, phoneRead: phoneAfter },
            refused: refused === null ? null : { status: refused.status, reached, error: refused.error ?? null },
            parentReads,
            joiner0Names: joined.names
          });
        },
        // PHASE 382: the owner's last launch is the tail's when it runs.
        { namesSocket: !NEEDS_382_TAIL }
      );
    });
  }

  // ======================================================================
  // PHASE 382, THE TAIL: FP at this phase's parent, then FO and FN at HEAD,
  // over JOINERF; then FK graded against FP's reference.
  // ======================================================================
  if (NEEDS_382_TAIL) await phase382Tail();
  if (on('FK')) arm('FK', { ref: fkRef, head: fkHead?.head ?? null, one: fkHead?.one ?? null, browsed: fkHead?.browsed ?? 0, browsedOk: fkHead?.browsedOk ?? 0, browsed2: fkHead?.browsed2 ?? null, browsed2Ok: fkHead?.browsed2Ok ?? null, twoPanes: fkHead?.twoPanes ?? false, panesAtStart: fkHead?.panesAtStart ?? null, twoMs: fkHead?.twoMs ?? null, heldFiles: fkHead?.heldFiles ?? null, peakConns: fkHead?.peakConns ?? null, raised: fkHead?.raised ?? null });
  if (on('FQ')) arm('FQ', { ref: fkRef, holds: fqHead?.holds ?? null, raised: fqHead?.raised ?? null });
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
  for (const copy of COPIES) {
    if (copy.ts !== null) {
      const ended = safely(`the ${copy.role}'s Tailscale stand-in`, () => endStandinProcesses(copy.ts.dir, 1_500), { ended: [], left: ['unknown'] });
      standinsEnded = { ended: [...standinsEnded.ended, ...ended.ended], left: [...standinsEnded.left, ...ended.left] };
    }
    if (copy.dns !== null) await copy.dns.close().catch((err) => (report.ending ??= []).push(`the ${copy.role}'s DNS stand-in: ${String(err?.message ?? err)}`));
  }
  await joinerRelay.close().catch(() => undefined);
  await secondRelay.close().catch(() => undefined);
  await joiner0Relay.close().catch(() => undefined);
  await joiner1Relay.close().catch(() => undefined);
  await joinerPRelay.close().catch(() => undefined);
  await joinerFRelay.close().catch(() => undefined);
  // Every agent stand-in this run started, each read again before it is signalled; never by pattern.
  const helloPids = new Set(safely("the stand-ins' hellos", () => hellos(STANDIN_DIR), []).flatMap((h) => [Number(h.pid), Number(h.runnerPid)]).filter((p) => Number.isInteger(p) && p > 1));
  const ours = (rows, pid) => {
    const command = rows.get(pid)?.command ?? '';
    if (pid === process.pid || command === '') return false;
    return command.includes(RUN) || COPIES.some((c) => command.includes(c.short)) || (helloPids.has(pid) && command.includes(STANDIN_PATH));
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
  const runLeft = [...after.values()].filter((r) => r.pid !== process.pid && (r.command.includes(RUN) || COPIES.some((c) => r.command.includes(c.short)))).length;
  const electronsLeft = [...after.values()].filter((r) => COPIES.some((c) => r.command.includes(c.profile)) || ((shims.has(r.pid) || apps.has(r.pid)) && /[Ee]lectron|Tortie/.test(r.command))).length;
  // A server gone answers with a status that is not 0; a tmux that never ran (no binary, a timeout) answers
  // nothing, which says nothing about the servers (the probe review: `null !== 0` read as gone).
  const socketAsks = COPIES.map((copy) => run('tmux', ['-L', copy.socket, 'list-sessions'], { env: { ...process.env, TMUX_TMPDIR: copy.tmuxTmp }, timeout: 10_000 }));
  const socketsRead = socketAsks.every((r) => r.error === undefined && Number.isInteger(r.status));
  const socketsGone = socketsRead && socketAsks.every((r) => r.status !== 0);
  // SEC, the files: every file under both profiles and HOMEs, a planted control first.
  if (on('SEC') && secrets.length > 0) {
    // THE CONTROLS (the probe review): a control secret, in its base64url form, planted in a file in EACH of
    // the four roots, found by the same `holdsSecret` the real secrets are searched with, so a root the walk
    // never reached, or a reader that finds nothing, reads UNREADABLE rather than "no file holds one". A file
    // the walk could not read is counted, never skipped in silence.
    const ROOTS = [OWNER.profile, JOINER.profile, OWNER.home, JOINER.home];
    for (const root of ROOTS) safely(`the search control under ${root.slice(RUN.length)}`, () => writeFileSync(join(root, CONTROL_FILE), `control ${FILE_CONTROL.text[0]}\n`));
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
          if (holdsSecret(b, secrets)) hits.push(p.slice(RUN.length));
        }
      }
    };
    for (const root of ROOTS) walk(root, root);
    arm('SEC', {
      secrets: secrets.length,
      ipcSecrets: sec.ipcSecrets ?? secrets.length,
      files: { searched: files, hits, roots: ROOTS.length, controls: controlIn.size, skipped },
      ps: sec.ps ?? { hits: null },
      ipc: { owner: { whole: sec.ipc.owner?.whole === true, outside: sec.ipc.owner?.outside ?? null, confirmHits: sec.ipc.owner?.confirmHits ?? null, confirmCalls: sec.ipc.owner?.confirmCalls ?? null }, joiner: { whole: sec.ipc.joiner?.whole === true, hits: sec.ipc.joiner?.hits ?? null } },
      store: sec.store,
      joinerStore: sec.joinerStore ?? { read: false }
    });
  }
  if (on('PH')) arm('PH', { h0: h0Reads, points });
  const m = manifestSessions(join(OWNER.profile, 'gmux', 'manifest.db'));
  const SHELLS = safely('/etc/shells', () => readFileSync('/etc/shells', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/')), ['/bin/zsh', '/bin/bash', '/bin/sh']);
  const outside = m.read ? m.rows.filter((row) => !(within(RUN, row.argv0) || (row.agent === 'shell' && (row.argv0 === null || SHELLS.includes(row.argv0))))).map((row) => ({ id: row.id, agent: row.agent, argv0: row.argv0 })) : [];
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
    manifest: { read: m.read, rows: m.rows.length, outside, why: m.why },
    realTailscale: leaked.length,
    forbidden: COPIES.reduce((n, copy) => n + (copy.ts === null ? 0 : copy.ts.forbidden().length), 0),
    standinLeft: standinsEnded.left.length,
    agentsLeft,
    runLeft,
    electronsLeft,
    socketsRead,
    socketsGone,
    census: censusRead.length === 0 ? null : censusRead,
    censusWant: namedLaunches,
    installs: [...installsRead],
    underRun: underRunAll,
    history,
    // Both mains' recorders read whole, or their 0 protocol calls say nothing (the probe review).
    protocolRead: sec.ipc.owner?.whole === true && Number.isInteger(sec.ipc.owner?.protocol) && sec.ipc.joiner?.whole === true && Number.isInteger(sec.ipc.joiner?.protocol),
    protocolCalls: (sec.ipc.owner?.protocol ?? 0) + (sec.ipc.joiner?.protocol ?? 0),
    spawnLeaks
  });
  for (const [id, why] of Object.entries(NOT_DRIVEN_P381)) if (NEEDS_381 || ARMS.has(id)) report.arms.push({ id, ok: null, notDriven: true, said: why });
  for (const id of ['PA', 'H0', ...[...ARMS].filter((x) => GRADERS[x] !== undefined), 'RUN']) {
    if (report.arms.some((a) => a.id === id)) continue;
    if (report.error === undefined) cannotRead(id, 'the run never read it');
    else report.arms.push({ id, ok: null, said: 'not read: the run stopped before it' });
  }
  report.load.end = load();
  report.ms = Date.now() - t0;
  safely('the report', () => {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, 'probe-p378.json'), `${JSON.stringify(report, (_k, v) => (typeof v === 'bigint' ? String(v) : v), 2)}\n`, { mode: 0o600 });
  });
  for (const copy of COPIES) safely(`the ${copy.role}'s TMPDIR`, () => rmSync(copy.short, { recursive: true, force: true }));
  if (!KEEP) safely('the scratch world', () => rmSync(RUN, { recursive: true, force: true }));
  else say(`kept ${RUN} (P378_KEEP=1): the stand-ins' logs under ${STANDIN_DIR}; the report in ${OUT}`);
}

say(`${String(report.arms.filter((a) => a.ok === true).length)} arm(s) passed, ${String(failures)} failed, ${String(unreadable)} could not be read; ${String(Math.round((Date.now() - t0) / 1000))} s, load ${load()}`);
if (agentsRefused) say('a launch was refused because an agent other than the stand-ins could have run: no run, exit 2');
process.exit(agentsRefused ? 2 : failures > 0 ? 1 : unreadable > 0 ? 2 : 0);
