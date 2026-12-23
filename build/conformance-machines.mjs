/**
 * `npm run conformance:machines`. The cheap gate that keeps the machine
 * confirm gate executable rather than asserted (Phase 68, research 51 section
 * 4.2).
 *
 * WHAT IT IS FOR. A machine row names a computer Tortie may sign in to as the
 * user, and a program it may run there. The claim that comes with that is
 * large: a person agrees once, the agreement is bound to the five fields that
 * decide what runs, and nothing else can move it. Phase 68 shipped four of them
 * and Phase 83 added the accepted tmux version as the fifth. A claim like that
 * decays.
 * This gate is the executable half of it, and it costs about a second.
 *
 * It is the fourth gate of its shape, beside `conformance:agents`,
 * `conformance:installs` and `conformance:context`. It starts no ssh, no tmux
 * server and no Electron, opens no manifest and no file under the person's
 * home, and makes no request. Safe on a machine with live sessions on it.
 *
 * PHASE 242.2 ADDED THE ONE THING IT DOES START, and it is said here rather
 * than left for somebody to find. Condition 88g hands the shipping `image-put`
 * text to `/bin/sh` — synchronously, nine arms per variant — over real links and
 * real files in a scratch directory it makes under the system temporary
 * directory and removes in a `finally`, with `HOME` pointed inside that
 * directory so nothing under the person's own home is named. `conformance:
 * redline-write` is the precedent: a gate on a write channel has to run the
 * channel, because reading it is what let the defect ship.
 *
 * PHASE 336 ADDED THE SECOND, said here for the same reason. Conditions 115 to
 * 117 hand the six folder-bound write texts and `folder-pin` to `/bin/sh` AND
 * `/bin/dash` (with `git` and `shasum` under them), through
 * build/p336/script-arms.mjs, over real folders, links and a swap made in the
 * window between a check and a write, in ONE scratch directory under
 * `/private/tmp` removed in a `finally`, with `HOME` pointed inside it and
 * every shell's environment built from nothing. It adds about ten seconds.
 *
 * PHASE 340 ADDED THE THIRD, said here for the same reason. Conditions 127,
 * 130, 137 and 138 run build/p340/far-check.mts once in the pinned tsx. It
 * hands the SHIPPING far check to `/bin/sh`, `/bin/dash` and `/bin/ksh` inside
 * `/bin/zsh` over eighteen fixture trees (stand-in programs
 * that log every run, and a scratch login-shell stand-in, `/bin/zsh -d`), and
 * it drives the SHIPPING `startMachineTest` over a FAKE ssh, a `/bin/sh`
 * script that writes the argv it was handed and prints a canned block, which
 * the shipping `resolveSsh` must name before anything starts, at a host under
 * `.invalid`. Everything is under one mkdtemp in `/private/tmp` removed in a
 * `finally`, every shell's environment built from nothing (a scratch HOME and
 * ZDOTDIR, HISTFILE=/dev/null, no TERM_SESSION_ID). No ssh, no tmux. About two
 * seconds.
 *
 * THE SEVENTY CONDITIONS IT FAILS ON. Each one is a way a person's agreement
 * could come to cover something they did not read, a way a refusal could quietly
 * stop being a refusal, or (from 11 on) a way a command Tortie sends to another
 * machine could come to land somewhere nobody chose.
 *
 *  1. The hash does not move for `host`, `user`, `port` or `remoteTmuxPath`,
 *     each varied alone, including set to unset for the three optional ones.
 *  2. The hash moves for `label` or for `color`.
 *  3. Hashing one machine twice gives two answers.
 *  4. The canonical hash text contains the label string or the colour string.
 *  5. An invalid row is not dropped whole, or is dropped without a problem
 *     naming the field and the reason, or takes a valid row down with it.
 *  6. A machine id and an agent id that are the same bare string produce the
 *     same record key or the same hash.
 *  7. The normalizer key set and MACHINE_EXECUTION_FIELDS disagree, which is
 *     how a sixth field added later would fall out of the hash. PHASE 83 MOVED
 *     WHICH ROW THIS READS. The key set is taken from a row carrying every
 *     field, because the fifth field is appended to the hash text only when it
 *     is set. Condition 43 reads the row that carries no acceptance.
 *  8. The connection test argv does not name exactly one record file option,
 *     or the file Tortie owns is not first in it, or the person's own file is
 *     not named second, or either path is unquoted. Also fails when any
 *     production file under src/main/machines/ mentions `.ssh/config` outside a
 *     comment saying Tortie does not read it.
 *  9. `BatchMode=no` appears in more than one place, or `BatchMode=yes` is
 *     missing from the constant Phase 69 will read.
 * 10. Any taxonomy class has empty copy, or `alarm` is true for anything other
 *     than `host-key-changed`, or a class is missing from the table.
 * 11. A remote command does not carry `-f /dev/null`, does not carry
 *     `-L <the socket activeTmuxSocket returned>`, carries a literal `gmux`,
 *     names a bare program rather than an absolute path, or sends a boot verb
 *     that is not on the ledger.
 * 12. The local composition differs by one byte from the golden taken from
 *     `ab94847`'s `tmuxArgs`, across twelve representative argument vectors.
 * 13. An exec plane command is missing any required option, carries
 *     `BatchMode=no`, does not name both identity record files with Tortie's own
 *     first and both quoted, or carries a keepalive pair that would take longer
 *     than 20 s to call a dead link dead.
 * 14. The composed control path is over its byte budget, its directory is not
 *     created mode 0700, or two accounts would share one connection name.
 * 15. The ledger holds any of the three verbs this release refuses, a row
 *     carries an empty reason, or a verb the plane does send is absent from it.
 * 16. `SERVER_OPTIONS` and `resources/gmux-tmux.conf` disagree on any option,
 *     value or scope flag, in either direction; the local re-assert order moved;
 *     or a second row started taking its value from Settings.
 * 17. `TESTED_REMOTE_TMUX_VERSIONS` is empty, a row is missing its measurement
 *     date, its note or its subject, or a row claims control mode was measured
 *     while the exec plane was not. PHASE 83 ADDED THE SUBJECT. A row names
 *     which copy of that version was read, because a distribution's patched
 *     build is not the same subject as an upstream tarball. Phase 69 and Phase 70 failed on ANY control claim, because
 *     neither release opened a control connection. Phase 71 measures the dialect
 *     with `npm run probe:controldialect` and flips the field for the versions
 *     that matched, so the rule is now that a claim carries its measurement.
 * 18. A golden file has no manifest row, a manifest row names a file that is not
 *     there, or a class listed as having no golden has one or gives no reason.
 * 19. The local attach argv differs by one byte from the golden taken from
 *     `b660df9` with Phase 368's `-T hyperlinks`, across eight name and server
 *     vectors.
 * 20. A remote attach argv does not carry `-t` first, does not carry every
 *     required option, does not carry `-f /dev/null`, does not carry `-u`, names
 *     a bare program rather than the absolute one, carries a literal `gmux`
 *     socket, or targets a name that is not an exact match or is unquoted.
 * 21. The ledger is missing `new-session`, `kill-session` or `rename-session`,
 *     any of the three carries a thin reason or is not marked mutating, or any
 *     of `kill-server`, `attach-session` or `respawn-pane` left the refused
 *     list. PHASE 89 TOOK `send-keys` OFF THAT LIST and put it on the ledger as
 *     the first row that is not safe to run twice, so conditions 63 to 67 below
 *     are what stand in its place.
 * 22. A remote create argv is missing `-d`, is missing `-P -F`, is missing `--`,
 *     or does not carry both `GMUX_MANAGED` and `GMUX_SESSION_ID` as `-e` pairs
 *     on the `new-session` line itself.
 * 23. The remote list format carries a tab, prints a different number of fields
 *     from the one the parse expects, leaves any field outside tmux's own
 *     quoting, or puts a fixed field after a free form one.
 * 24. Any production file under `src/main/machines/` names node-pty other than
 *     `connection-test.ts`, any file under `src/main/machines/` imports anything
 *     under `src/main/attach/`, `attach-plan.ts` imports anything outside its
 *     allowed list, or a second file under `src/main/attach/` names node-pty.
 * 25. The status truth table disagrees with research 51 section 4.4 on any of
 *     its six arms: the status an arm writes, the evidence it records, whether
 *     the arm may produce `restorable`, whether it offers restore, or whether it
 *     says why it does not. Also fails when the table and `mayFlipRestorable`
 *     disagree, when any arm produces `needs_input`, or when
 *     `src/main/machines/status-truth.ts` imports anything but a shared type.
 *     PHASE 72 CHANGED WHAT THIS ARM EXPECTS. Two arms now offer restore, and
 *     they are exactly the two `mayFlipRestorable` names, so the two sets are
 *     compared against each other rather than both held at false.
 * 26. The restore gate offers Restore for an input it should refuse, refuses
 *     with the wrong arm, refuses without a sentence a person could read, or
 *     offers a row that reads `unknown`. Also fails when the declared order of
 *     the arms is not the order they fire in, because the first true arm is the
 *     sentence a person reads, or when `restore-gate.ts` imports anything
 *     beyond a shared type and the copy module.
 * 27. The ten row fault matrix has fewer than ten rows, its two halves name
 *     different rows, or `src/main/harness/index.ts` cannot start it. A row
 *     with no grader passes by not being looked at.
 * 28. The key install hash does not move for `host`, `user`, `port` or the local
 *     key path, each varied alone; it does not carry the file it writes on the
 *     other machine or the record prefix; it carries `remoteTmuxPath`, a label or
 *     a colour; or it equals the machine execution hash for the same machine.
 *     PHASE 83 ADDED A FIFTH FIELD TO THE MACHINE HASH, being
 *     `acceptedTmuxVersion`, and conditions 1, 2, 7 and 43 now hold that set at
 *     five. THE KEY INSTALL HASH STILL DOES NOT CARRY IT, and that is the point
 *     of this condition rather than an omission. Installing a key is a second
 *     act over its own facts, being the machine id, the address, the account
 *     name, the port, the file written on that machine and the path the private
 *     half is kept at here. Which version of tmux that machine runs is not one
 *     of those facts, and changing it changes nothing about the key.
 * 29. The key install argv is missing `BatchMode=no`, `StrictHostKeyChecking=yes`,
 *     `NumberOfPasswordPrompts=1`, `PubkeyAuthentication=no` or
 *     `IdentitiesOnly=yes`; weakens the host key check; or does not name exactly
 *     one record file option with Tortie's file first and both paths quoted.
 * 30. The remote script carries a backtick, a `$(` or a `${`; the remote command
 *     is not the output of one `shellQuoteArgv` call over an argv array; or the
 *     public key is anywhere in that command other than as the last argument.
 * 31. The remote script carries a `>` that is not part of a `>>`, appends at more
 *     than one place, names `truncate`, `tee` or `dd`, or aims its one append at
 *     something other than the `authorized_keys` path it named.
 * 32. A public key line Tortie did not make produces an argv at all. Five hostile
 *     strings are tried, being a second line, a semicolon, a backtick pair, a
 *     command substitution and a single quote.
 * 33. `key-material.ts` names `homedir`, `~` or `.ssh` outside a denying comment;
 *     the key directory is outside the machine record directory; a hostile
 *     machine id composes a path outside the key directory, a file name that is
 *     not a hash, or a key comment that is not a hash; or twelve ids produce
 *     fewer than twelve file names.
 * 34. `key-material.ts`, `key-install.ts` or `connection-test.ts` imports the
 *     manifest or the sealed confirmation record, or names `safeStorage` in code.
 *     The password a person types crosses one call and is kept nowhere, and this
 *     is the condition that makes that a property of the import graph.
 * 35. The remote script catalogue holds a duplicate id, a row with a thin
 *     reason, a script that does not begin `set -e` and then `umask 077`, a
 *     script with an odd number of markers, or a number of write scripts that
 *     is not exactly one.
 * 36. A script text carries a backtick, reads a positional parameter beyond its
 *     declared count, never reads one it declares, or reads one that is not
 *     inside double quotes.
 * 37. A composed command is not the output of one `shellQuoteArgv` call over an
 *     argv array, does not carry the script text exactly once as one quoted
 *     argument, or carries a hostile value anywhere other than once in the
 *     quoted tail. Also fails when the value appears inside the script text.
 * 38. A `read` script names a program that can remove or replace a file, or
 *     carries a `>` that is not part of `2>/dev/null`. A git script names a
 *     verb other than `rev-parse`, `status` and `show`, or takes its verb from
 *     a parameter. The one `write` script aims a redirection at anything other
 *     than its temporary name, or does not move that name into place.
 * 39. The two copies of the drop refusal, being main's and the renderer's, are
 *     not byte identical. Also fails when the largest image the contract allows
 *     composes a command longer than one argument of a Linux login shell.
 * 40. `remote-scripts.ts` imports anything at all, or `carriage.ts`,
 *     `context.ts`, `exec-plane.ts` or `control-plane.ts` imports the door.
 *     `execRemoteShell` is called from a file that is not on the named list.
 * 41. The confirm hash does not move for `acceptedTmuxVersion` varied alone, or
 *     does not move when a row that carried one is set back to carrying none.
 *     This is the condition refusal 8 in CLAUDE.md asks for: which version of a
 *     program Tortie will start work on is a field that decides what runs.
 * 42. The hash of a row whose `acceptedTmuxVersion` is null differs from the
 *     hex pinned in this gate, which was taken from this same gate on
 *     2026-08-18, before Phase 83 changed anything. This is what proves the new
 *     field does not ask every already confirmed machine to be confirmed again.
 * 43. `MACHINE_EXECUTION_FIELDS` is not five, does not carry
 *     `acceptedTmuxVersion`, or the key set the hash covers for a row with NO
 *     acceptance is not exactly the other four.
 * 44. `decideRemoteControlGate` gives a different answer when a version is
 *     accepted for the exec plane, an acceptance carries a version nobody could
 *     read, or an acceptance outranks a measurement.
 * 45. A row whose `acceptedTmuxVersion` is not a plain version string is not
 *     dropped whole, or is dropped without a problem naming the field and the
 *     reason, or takes a valid row down with it. It is condition 5's mechanism
 *     over five hostile values.
 *
 * Conditions 46 to 48 arrived with Phase 84 and are described at their own
 * block further down this file, beside the checks themselves.
 *
 * 49. A script runs a git command that is not one of the three read verbs and
 *     does not carry both `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=never`
 *     in front of it, or a script other than `git-clone` names `clone` or
 *     `ls-remote`. The first half is what stops a command on a machine nobody
 *     is watching from stopping to wait for a password, which reads to a person
 *     as the app freezing. The second half binds the widening of the verb list
 *     to ONE script id, because a verb allowed everywhere is a verb any future
 *     script can use.
 *
 * THE NUMBERED LIST ABOVE STOPS AT 49 AND THE FILE HOLDS MORE. Phases 90.3, 98,
 * 100, 105 and 106 each added a condition and left the list where it was, so
 * this says so rather than quietly renumbering. Conditions 50 and 51 are Phase
 * 90.3's, 52 is Phase 98's, 53 is Phase 99's, 54 is Phase 100's, which Phase
 * 320.2 turned around to hold the Read Last Lines window's absence, 55 is Phase
 * 105's and 56 is Phase 106's. Conditions 63 to 68 are Phase 89's, 69 to 73 are
 * Phase 117's, 74 to 78 are Phase 118's and 79 and 80 are Phase 101's, and the
 * last three sets are described at their own blocks at the foot of this file.
 * The numbers 60, 61 and 62 were never used. Seventy seven conditions are in
 * force, being 1 to 59 and 63 to 80:
 *
 * PHASE 270 APPENDED 89 TO 98 and left the list where it was, in the same way.
 * ITS VERIFIER'S ROUND APPENDED 99, the far server booted before a create that
 * carries names, and turned 98's printed limit about the restore path into a
 * failure. Both are recorded in the Phase 270 entry of docs/BACKLOG.md.
 * They are one block at the foot of this file and they are about one sentence:
 * a session on another machine reads THAT machine's shell, the NAMES travel and
 * no value does. 89 is that `REMOTE_ENV_ALLOWED` did not move and that sixteen
 * legal passthrough names still compose no pair but the two stamps; 90 and 97
 * are the slot, once, before the stamps, and never in an argv that is not a
 * create; 91 is byte identity with the parent over four shapes for every create
 * that carries no name; 92 is thirteen hostile name shapes dropped whole and
 * then forced past that filter into the composer; 93 bounds the one `eval`
 * behind its own guard in both frozen texts; 94 is the 4096 cap agreeing in
 * three places; 95 is that the catalogue did not widen beyond one read; 96 is
 * that neither text can name a value, by a rule rather than a list; and 98 is
 * that the silence ended, read out of the files that raise the notice.
 *
 * PHASE 324 APPENDED 100 in the same way, as one block at the foot of this
 * file, and its number is written once, as a constant there, because Phases
 * 320.1 and 327 append conditions too. It is about the read that makes putting
 * tmux 3.6 and 3.6b on both version lists safe: on a 3.6-family server a
 * program older than 3.6 fails that read and leaves the server alive, where its
 * `-C` would end the server and every session in it (research 131 section 3.5).
 * 100a fails when the first statement of `start()`'s one top-level `try` is not
 * `await this.transport.precheck()`, when the precheck, the plan and the one
 * spawn stand in any other order or the spawn is handed anything but the
 * awaited plan's file, when the class holds a second spawn or plan call or the
 * file a second precheck, when the file can start a process by anything but
 * that spawn, when `scheduleReconnect` stops going back through
 * `this.start(` or spawns or plans itself, or when the constructor stops
 * holding the transport it was handed as `private readonly transport` or the
 * file assigns `this.transport`, or writes, deletes, increments or
 * `Object.assign`s onto any member of it. 100b fails when
 * `remoteControlTransport`'s precheck is not one awaited `execOn` of
 * `display-message -p '#{version}'` over `remoteContextFor(machineId)`, handed
 * to `assertControlDialectMeasured` after it, with no try or catch and no
 * login shell; when the precheck's body is anything but exactly those three
 * statements in that order, or `remoteControlTransport`'s body anything but
 * the one returned object literal, so no flag, cache, early return or deferred
 * refusal can let a reconnect skip the read (the fix round of 2026-09-30,
 * after a three line "read once" flag passed every other clause and, driven
 * over real ssh, ended a 3.6 server through a program downgraded in place);
 * when its plan or `spawnTmux` stops composing through
 * `tmuxCommand`, so the read and the child no longer name one program; or when
 * a `TmuxControlClient` under src/main is built over anything but the local
 * default or, exactly once, `remoteControlTransport(machineId)`. 100c fails when
 * `CONTROL_ATTACH_ARGS` is named under src/main/machines anywhere but its import
 * and one `tmuxCommand(` argument inside that plan, or a file there writes
 * `'-C', 'new-session'` as adjacent literals. 100d fails when the 3.6 or 3.6b
 * row is missing or does not claim both planes, when a row built by
 * build/build-tmux-version.mjs names another version, another URL or another
 * sha256 than build/tmux-probe-versions.json pins for it, or when fewer than
 * three such rows are found. 100e fails when a row's subject or note, or the
 * table's own text with its comments, names a distribution (anywhere in a
 * word, so a package version such as `<v>-2<name>0.1` is caught), a
 * distribution's version suffix (`~bpo`, `+deb`, `.fc`, `.el`), a release in a
 * distribution's shape (`26.04`, `LTS`, a code name), a vendor, the verb
 * `ships`, Linux, a patch or a 3.6-family defect, or when the Add Machine
 * sheet's measured-versions line draws anything beside the list or the drawn
 * list or its label says one of those words, which is the operator's ruling
 * "add to allow list but dont add a weird label" held as text. `npm run ablation:p324` breaks each clause
 * and proves it goes red on its own id.
 *
 * PHASE 320.1 APPENDED 101 TO 107 and left the list where it was, in the same
 * way, and grew condition 66's named list from three files to four. (It wrote
 * them 100 to 111 until the move onto e1d15287, where Phase 324 had already
 * landed 100; every number of 320.1's below moved up by one and 324's did not
 * move.) They are
 * one block at the foot of this file and they are about one sentence: a
 * session on another machine scrolls over that machine's own control
 * connection through ONE closed door, which research 130 section 4 opened by
 * narrowing research 57 section 3.1's refusal for that connection alone, and
 * which the operator approved on 2026-09-23 (the fix round appended 108 and
 * names, at the block, the clauses vitest owns instead). 101 is that control-plane.ts adds
 * exactly one export and keeps its clients and its send private; 102 is the
 * table of six shapes, every argv the shipping scroll.ts emits admitted with
 * its shape and a hostile corpus of more than forty refused; 103 is the one
 * pinned read format; 104 is that the target is a live row listed on the
 * machine's CURRENT connection and never a gone row; 105 is one call site for
 * the runner and one for its composer; 106 is the order of the check, driven:
 * a hostile argv and a connection that moved each leave the send uncalled; and
 * 107 is that the drag-select copy of a session on another machine reads THAT
 * machine through two ledger reads; and 108 is that a machine's read survives a
 * control client with no UTF-8 locale, refuses an answer it cannot read, and
 * that a connection whose read cannot be read parks nothing. Condition 54b's refusal stands for the
 * exec plane. `ablation:p320` (build/p3201/ablation.mjs) breaks each of them in
 * the shipping source and requires this gate red on the one that owns it.
 *
 * PHASE 320.1's SECOND BUILD APPENDED 109 TO 111 and left the list where it
 * was, in the same way, after the first attempt's reverify answered needs_work
 * a second time and the operator ruled "Redesign and rebuild" on 2026-09-30,
 * and then "Yes, allow it" to the seventh shape the redesign asked for. 102
 * and 103 now read SEVEN rows: the six and `type-bytes`, `send-keys -t $N -H`
 * with one to 256 single bytes, exactly two rows not idempotent, one row with
 * a format, and a hostile corpus that holds every other spelling of -H. 109 is
 * the typed shape driven: `typedSequence` composes the cancel and then the
 * input's own UTF-8 bytes in order, and it has one composer and one production
 * caller. 110 is the router: the attach host asks it on the remote branch
 * only, before the pty, with no await, `routeKey` writes before it returns,
 * logs no keystroke and spells no verb (so 66 still counts four files). 111 is
 * the park gate, driven over a scripted clock and a scripted pane: a park waits
 * for a quiet attach (`ROAD_QUIET_MS`, 200) and restarts on a key, reads before
 * it parks, never parks a program that has the screen or the mouse, and
 * cancels a park the program raced; and the session core takes those steps in
 * that order. 105 now names two runner callers, the core and the router.
 *
 * PHASE 320.1's FIX ROUND APPENDED 112, after both verifiers of the second
 * build answered needs_work with rows worse than today, each answered by a
 * removal or a narrowing. 112 drives the four: F1, the way back from the
 * control connection to the attach is an answer and never a clock; F2, a key
 * typed after a scroll began drops the park (111 (ii) now reads the drop
 * where it read a restart); F3, a pane Tortie parked goes back to its program
 * when the program takes the screen or the mouse, and copy mode Tortie did
 * not enter is left alone; F4, a key over a parked pane whose connection is
 * down is held and written behind a cancel when it is back; and it reads
 * that the session core wires all four. 110 now also requires the core to
 * hand the attach host `routeKey(...) !== 'attach'`, so a held key is never
 * written to the attach as well. THE RULED ROUND (his ruling of 2026-10-01)
 * added F5 to 112: a key over a pane Tortie scrolled back, on a machine that
 * missed its greeting, is held and asks that machine ONCE for one more
 * connection (every key typed while the ask is handed over joins it), each
 * session's keys go behind one cancel when it is back, a machine that may not
 * be asked keeps the attach, the core keeps such a pane addressable, and one
 * file alone asks past the greeting set, for a keystroke, so nothing retries
 * on a timer.
 *
 * PHASE 336 APPENDED 113 TO 121 and left the list where it was, in the same
 * way, as one block at the foot of this file (build/p336/SPEC.md §8.1). They
 * are about one sentence, his ruling of 4 October 2026: a project open on a
 * CONFIRMED machine is a folder Tortie may write under, "like i'm operating it
 * locally", with nothing asked. 113 is the folder: one shared rule
 * (`pickWriteFolder`) over THAT machine's open project rows and its legacy
 * `writeRoot`, the legacy root first, the confirm gate asked before any
 * candidate, a rename bound by the folder holding both ends, and main's
 * containment and the shared rule agreeing path for path over a driven corpus.
 * 114 is the door: six folder-bound writes and two machine-bound ones,
 * `runFolderWrite` appending the pin last and comparing the folder argument,
 * a brand nobody else can name, and both doors' refusals driven before
 * anything is composed. 115 is the identity: `folder-pin` one value with GNU
 * `stat` first, every folder-bound text entering its folder ONCE with `cd -P`,
 * comparing device and inode against its LAST positional, never reading the
 * folder's path again below that line, printing its own field count, and main
 * reading `notsame` as `folderChanged` with no verb storing a pin. 116 is the
 * never-list, both halves, by identity on the far side. 117 is `.git` and
 * `.ssh` in every spelling the volume folds: main's fold, the far folder by
 * identity, the far relative parts by the ASCII bracket backstop, and no write
 * text naming `exit 1`. 118 is the open that pins and the write that never
 * re-pins; 119 the four local readers taking local rows only, the shipping
 * `writeGuarded` driven; 120 that no machine hash moves (three literals taken
 * at the parent) and no door asks him anything, and (the fix round) that no
 * sentence the open sheet, Home's row or a write surface draws names a grant,
 * and (his ruled round) that no piece of text in any production source does
 * either, read with the TypeScript parser so a sentence typed into a component
 * as JSX text or a literal is read and a comment is not;
 * 121 that a changed machine saves nothing. 115 to 117 are DRIVEN under `/bin/sh` and `/bin/dash` through
 * build/p336/script-arms.mjs over the shipping texts, and the two shells must
 * agree on every row. `npm run ablation:p336` breaks each clause and proves it
 * goes red on its own condition, or on the vitest case that owns it.
 *
 * PHASE 336 ALSO RE-POINTED, NEVER WEAKENED: condition 38's file-put,
 * git-stage and git-unstage lines (each refusal now a word inside the markers,
 * file-put gaining the reserved-name line it lacked), 50b's write line (split
 * into a shape line and a reserved-name line for `.git` and `.ssh` in any ASCII
 * case), `INDEX_PATH_GUARD` likewise, 80's refusal words (the five new ones),
 * 81, 84 and 86's door (`runFolderWrite`) and gate (`writeFolderFor`), the
 * parameter counts of the six (each gained the pin), 86m's account of the door
 * (fault 6: it said "Eight callers each ask confirmedWriteRoot"), 88's walk
 * root (".", the folder the prelude checked) and its plants, 88l's reader (the
 * third door), and `REMOTE_SCRIPT_COUNT` 29 to 30 for `folder-pin`.
 *
 * PHASE 340 APPENDED 125 TO 139 in the same way, as one block at the foot of
 * this file (build/p340/SPEC.md §9.1), numbered from 125 because Phase 337,
 * building at the same time, holds 122 to 124 here; the phase that lands
 * second keeps its numbers. They are about his words re-adding his Mac Pro,
 * "it should make it automatically look for [tmux] on that machine" and "it
 * should be much simpler". 125 is the check's text: one line of sh with no
 * newline, `!`, single quote or backslash pair, `set -f`, the newline guard
 * and `count=`, no install folder inside it, reaching ssh only as the last
 * argv element `composeCheckCommand` makes. 126 the login read captured into a
 * variable nothing prints. 127 the check DRIVEN over eighteen
 * trees, every "not run" read from a log. 128 two spawn sites and one
 * `BatchMode=no`. 129 a missing ssh and an ssh that would not start as two
 * classes, each finished at its one site beside a log line, and node-pty's
 * one string read as "did not say why", never as a terminal. 130 the Add
 * press binding only an unmeasured version, driven through the shipping
 * runner. 131 no hashed field, key or algorithm moving. 132 refusal 8 in the
 * renderer: no check, prepare or tailnet read started from an effect or a
 * push. 133 one chain of a confirmation into a prepare, the Add press, and
 * Confirm chaining none. 134 the ⋯ menu native and D20's five rows. 135 Open
 * a folder on it… asking the confirmation first and starting nothing. 136
 * the row's two facts kept in memory and forgotten on Remove. 137 the strict
 * reader, exactly one block or `unknown`. 138 the visible test naming
 * Tortie's key as condition 48 requires of the carriage. 139 Ready meaning
 * answering. Condition 10 gained `client-failed` and `program-choice`. `npm run
 * ablation:p340` breaks each clause and proves it goes red on its own
 * condition.
 *
 * PHASE 337.1 WIDENED 124 AND APPENDED 140 AND 141 (build/p3371/SPEC.md §6.3),
 * leaving 125 to 139, Phases 340 and 340.1's, as they are. The Screen scrolls
 * back, and a session on another machine is paged through the exec plane. 124
 * now reads the far live read as THREE commands in one exec (display ; capture
 * ; display, so a far picture is steady by D5's rule) and every `execOn(` in
 * remote-screen.ts handed one of its two composers, `remoteScreenArgv(` or
 * `remoteScrollbackArgv(`, once each. 140 is a far page round's numbers and its
 * one exec: `remoteScrollbackArgv` checks `-S` and `-E` clause for clause as
 * remote-pane-history.ts's `wholeNumber` does and throws before any argv
 * exists, aims at a `$N` that `SCROLL_TARGET` admits, composes ONE exec of the
 * three, and nothing in the file composes a display-only round; the composer is
 * DRIVEN in-process, lifted out of the file with its helpers, the target
 * pattern and the format, over ten refusals (a fraction, NaN, an infinity, past
 * a safe integer, a number as a string, a caller string, an end that is a
 * fraction, a pane, a target with a list in it, an empty target). 141 is the
 * far page reader asking `remoteScrollAddress(` and refusing anything but a
 * live address before it composes, through `readyRemoteContext(`, naming no
 * carriage row, no `send-keys` and no `copy-mode`. 101's list of
 * control-connection writers does not grow: a page round on this Mac goes
 * through screen/read.ts's one statement. `npm run ablation:p320` breaks each
 * clause (`k15` to `k23`).
 *
 * PHASE 350 WIDENED 102, 103 AND 122 (build/p350/SPEC.md §6 item 7, D4, D24).
 * A pull on the phone pages a full-screen program on another machine by
 * `PPage` or `NPage`, which cross the eighth row unchanged: the contract's
 * list is 37 names now, Phase 337's 35 in their order and index and the two
 * page keys after them. 122 pins the 37 by value and drives `namedKeySequence`
 * over each and over six near misses of a page key (a spelling, a case, a
 * modifier, both at once, Home and End) beside Phase 337's eight; 102 reads
 * the eighth row's slots as the 37 and requires the hostile corpus to hold the
 * page keys' near misses by label, each refused; 103's import rule names the
 * 37. Nothing else moves: no row, shape or format.
 *
 * PHASE 327 APPENDED 150 (build/p327/SPEC.md D6), as one block at the foot of
 * this file, after Phase 342's 142 to 149. The acceptance Prepare offers and
 * what `machines:acceptVersion` takes are ONE predicate,
 * `machineVersionAcceptable` in src/shared/machines.ts, because a git build's
 * `next-3.9` was offered a sheet the door then refused. 150a is driven over a
 * table of raw `-V` and server answers through the shipping parser, the
 * composer (`acceptSheetFor` in confirm.ts) and the check's reading; 150b holds
 * every measured version acceptable and the pattern to four spellings, each in
 * its place; 150c reads the sheet, the door and the mismatch arm asking it;
 * 150d breaks each of those clauses in an in-memory copy, each red on its own.
 *
 * 55. `repo-facts` is not a one value read in the catalogue; it names a git verb
 *     other than `rev-parse`; `ALLOWED_GIT_VERBS` is not exactly `ls-files`,
 *     `rev-parse`, `show` and `status`; the script text or the bytes the door
 *     composes name any of `gh`, `GH_TOKEN`, `GITHUB_TOKEN`, `GH_HOST`,
 *     `Authorization`, `hosts.yml`, `.config/gh`, `netrc` or `curl`; the script
 *     names `--absolute-git-dir` or does not name `--git-common-dir`;
 *     `src/main/machines/remote-runs.ts` is absent, calls `runRemoteWrite`,
 *     makes more than one remote read, or names a script other than
 *     `repo-facts`; the catalogue's writers are not exactly `image-put` then
 *     `git-clone`; the catalogue does not hold fifteen scripts; or the gh argv
 *     that feature composes is refused by `assertReadOnlyArgv` or is not a
 *     `run list` naming `--repo`. THE FOURTH ITEM IS THE ONE THE FEATURE RESTS
 *     ON: gh runs on this Mac and never leaves it.
 *
 * 56. `repo-branch` is not a one value read in the catalogue; it names a git
 *     verb other than `rev-parse`, `for-each-ref` and `config` (PHASE 229 added
 *     the third, bound to this one script by `EXTRA_GIT_VERBS` and never added
 *     to the read set, and 56k reads every `git config` line for `--get` of
 *     exactly `user.name` or `user.email`); the format inside its text
 *     plus `%(subject)` is not exactly `BRANCH_FORMAT` from
 *     `src/main/git/parse.ts`; `ALLOWED_GIT_VERBS` is not exactly
 *     the eight members of `ALLOWED_GIT_VERBS`; the script
 *     names `--absolute-git-dir` or does not name `--git-common-dir`; a hostile
 *     folder value reaches the script text or appears other than once and quoted
 *     in the composed command; the script names `git fetch`, `git pull` or
 *     `git remote update`; `src/main/machines/remote-branch.ts` is absent, calls
 *     `runRemoteWrite`, makes other than exactly one remote read, names a script
 *     other than `repo-branch`, or imports anything from `../actions/`; the
 *     catalogue's writers are not exactly `image-put`, `git-clone` then `file-put`;
 *     or the catalogue does not hold twenty two scripts (Phase 109 moved the
 *     count to nineteen, Phase 101 moved it to twenty and Phase 102 moved it to
 *     twenty two).
 *     TWO ITEMS CARRY THIS FEATURE.
 *     The format relation is what keeps one format in one place, and the fetch
 *     names are the executable form of the sentence telling a person that Tortie
 *     counted against a copy that machine already had and fetched nothing.
 *
 *  57. PHASE 107, being the commit graph of a folder on another machine. It
 *     fails when: the catalogue holds no `repo-history`, or holds it as
 *     anything but a read taking two values; that script names a git verb
 *     other than `log`, `merge-base`, `rev-list` and `rev-parse`;
 *     `ALLOWED_GIT_VERBS` is not exactly its eight members; the `--format=`
 *     literal inside the script is not `GRAPH_LOG_FORMAT` from
 *     `src/main/git/graph-parse.ts`; the script names `--absolute-git-dir` or
 *     does not name `--git-common-dir`; a hostile folder value reaches the
 *     script text or appears other than once and quoted in the composed
 *     command; the script names `git fetch`, `git pull` or `git remote update`;
 *     the script does not name `--branches`, `--tags` and `--remotes`, or names
 *     any of `--stdin`, `--all`, `refs/stash` and `refs/notes`;
 *     `src/main/machines/remote-history.ts` is absent, calls `runRemoteWrite`,
 *     makes other than exactly one remote read, names a script other than
 *     `repo-history`, imports anything from `../actions/`, or names
 *     `sanitizeRefNames`; `REMOTE_HISTORY_PAGE` is not 50 or
 *     `REMOTE_HISTORY_MAX_COMMITS` is not 500; the catalogue's writers are not
 *     exactly the five ids `ALLOWED_WRITERS` names, or it does not hold twenty two
 *     scripts (Phase 109 moved the count to nineteen, Phase 101 to twenty and
 *     Phase 102 to twenty two); `src/renderer/scm/remote-history.ts` names a timer; or
 *     `src/renderer/scm/RemoteHistorySection.tsx` does not name `hasMore`,
 *     `atCeiling` and `divergenceTruncated`. THREE ITEMS CARRY THIS FEATURE.
 *     The two constants are the executable form of the tier staying at 2,
 *     because a person who cannot ask for 20,000 commits cannot make main
 *     buffer 5,400,000 bytes in one answer. The three field names are the
 *     executable form of the Phase 99 honesty gap not repeating, because that
 *     phase carried a truncation flag through main that the panel never read
 *     and a cut list drew as a whole one. The ref name rules are the executable
 *     form of "no ref name is a value", which is what let the guard
 *     `sanitizeRefNames` stay on this side of the link instead of being written
 *     again in `sh`.
 *
 *  58. PHASE 108, being the Context of a folder on another machine. It fails
 *     when: the catalogue does not hold twenty two scripts (Phase 109 moved the count
 *     to nineteen, Phase 101 to twenty and Phase 102 to twenty two) with the
 *     writers exactly the five ids `ALLOWED_WRITERS` names; `context-read` is absent, or is
 *     anything but a read taking three values, or does not read its two lists
 *     into local names split under `IFS`, or names ANY git verb;
 *     `src/main/machines/remote-agent-context.ts` is absent, does not import
 *     `scanContext`, imports `agent-context` or `node:fs`, declares a location
 *     table of its own, or names a timer; `src/main/context/recording-fs.ts`
 *     is absent or imports from the machines domain;
 *     `src/renderer/context/store.ts` names a timer; `machine-facts` does not
 *     print `claude_config_dir`, `xdg_config_home` and `xdg_state_home`;
 *     `CONTEXT_READ_LIST_MAX_BYTES` is not 100,000,
 *     `CONTEXT_READ_FILE_MAX_BYTES` is not 33,554,432 or the `head -c`
 *     literal disagrees with it, `CONTEXT_READ_MAX_PASSES` is not 8, or
 *     `CONTEXT_ENUM_DEPTH` is not 2; or
 *     `src/renderer/context/ContextView.tsx` does not name `contextCutLine`,
 *     or names `contextOnMachineLine` or `CONTEXT_NESTED_NOT_LISTED`, the two
 *     standing note lines Phase 228 took off the remote face. THE IMPORT
 *     RULES ARE THE POINT: they are the
 *     executable form of "no second table" from research 57 i7 section 6.3,
 *     and `npm run conformance:context` proves the matrix itself.
 *
 *  59. PHASE 109, being the batched agent search. It fails when: the
 *     catalogue holds no `agents-find`, or holds it as anything but a read
 *     taking three values; any of its three lists is not read into a local
 *     name before the loop that walks it, or a loop walks a bare positional;
 *     it carries any redirection at all; it does not split folders under
 *     `IFS=:` and records under a newline `IFS`; it does not name the
 *     `unreadable` section; or any execute test in it, or in `program-find`,
 *     stands without a file test beside it. THE FILE TEST PAIR IS THE POINT:
 *     `[ -x ]` alone passed a DIRECTORY carrying the execute bit, and through
 *     `program-find` that path reached `argv[0]` and the manifest row, which
 *     is the source of truth for restore. Research 58 section 1.4 reproduced
 *     it against a real machine, and this is the condition that stops the two
 *     scripts ever disagreeing about a directory again.
 *
 * WHAT IT DOES NOT PROVE, stated so nobody reads more into a pass. The record
 * is sealed through `safeStorage`, which needs an Electron process, so this
 * gate never watches a confirmed machine pass and an unconfirmed one refuse.
 * That is `npm run smoke:machines`. It also connects to nothing: no ssh runs,
 * no remote tmux is started and no version is measured. Conditions 11 to 18 read
 * COMPOSED strings and lists, never a live connection, so what they prove is that
 * the shapes are right and not that a machine answered. That is
 * `build/probe-execplane.mjs` and `npm run smoke:execplane`.
 *
 * Conditions 28 to 34 read composed strings and source files. No key is made, no
 * password is typed and nothing is written to any machine. That is
 * `npm run probe:keyinstall`, which drives the real client and a real scratch
 * server on 127.0.0.1.
 *
 * Conditions 63 to 67 read the ledger row for `send-keys`, the argv the one
 * armed resume door composes, and the set of files that name that door. They
 * send nothing and they type nothing on any machine. That a real machine takes
 * the text once, and that a second send is FOUND rather than assumed away, is
 * `node build/probe-remote-arm.mjs` and step 10a of `npm run smoke:remote`.
 *
 * Conditions 35 to 40 read the TEXT of the seven scripts Tortie may run on
 * another machine, and the composed command for each. Nothing is sent, no
 * machine is asked anything, and no image is written anywhere. What they prove
 * is that the text has the properties the header of
 * `src/main/machines/remote-scripts.ts` claims for it. That a machine RUNS them,
 * and that the bytes arrive whole, is `node build/probe-remote-image.mjs`.
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
// PHASE 242.2. Condition 88g RUNS the shipping image-put text under /bin/sh
// over real links on real disks, in a scratch directory it removes in a
// `finally`. Nothing under the person's home is opened: `HOME` is inside that
// directory.
import {
  chmodSync,
  existsSync,
  linkSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

import {
  blockAt,
  callArguments,
  closeOf,
  functionBodyOf,
  lineAt,
  namedFunctions,
  stripComments
} from './scan-source.mjs';
import { tsxCli } from './ts-runner.mjs';
import { walkScripts } from './build-scripts.mjs';
// PHASE 336'S RULED ROUND. Condition 120 reads every piece of TEXT in the
// production sources with the TypeScript parser, so a grant sentence written
// as a literal in a component is read as text and a comment never is.
import ts from 'typescript';
// PHASE 336. Conditions 115 to 117 DRIVE the shipping far texts under /bin/sh
// and /bin/dash through the same arms `npm run probe:p336:script` runs, over a
// scratch tree under the system temporary directory removed in a `finally`,
// with `HOME` pointed inside it. Loading the module starts nothing.
import { ownerOfProblem as ownerOfP336Problem, runArms as runP336Arms } from './p336/script-arms.mjs';
// PHASE 342. Condition 149 drives the four far texts under /bin/sh and
// /bin/dash with a GNU stat stand-in first on PATH, through the same runner.
import { farRunner as p342FarRunner } from './p336/script-arms.mjs';
// PHASE 340. Conditions 127, 130, 137 and 138 read build/p340/far-check.mts,
// which the pinned tsx runs ONCE: the shipping far check under /bin/sh,
// /bin/dash and /bin/ksh over eighteen trees, and the shipping
// test runner over a fake ssh. Loading this module starts nothing.
import {
  FIXTURE_IDS as P340_FIXTURE_IDS,
  GATE_INNERS as P340_GATE_INNERS,
  agreementProblems as p340AgreementProblems,
  loadFarCheck as loadP340FarCheck,
  rowProblems as p340RowProblems
} from './p340/script-arms.mjs';

const P340_FIXTURE_COUNT = P340_FIXTURE_IDS.length;

// THE CEILING IS STATED (Phase 337's landing). The probe prints its whole
// reading as ONE line of JSON, and spawnSync's default `maxBuffer` is 1 MiB:
// past it Node SIGTERMs the child and reports ENOBUFS. Main's probe printed
// 1,043,428 bytes, 5,148 under that line, and Phase 337's two readings took it
// to 1,055,671, so tsx relayed the SIGTERM, exited 143 with every byte already
// printed, and this gate said "the probe did not run". 64 MiB is the house
// ceiling (build/probe-remote-clone.mjs reads this same probe with 32), and a
// spawn error is now named rather than read as a probe that never started.
const probe = spawnSync(
  process.execPath,
  [tsxCli(), '--tsconfig', 'tsconfig.node.json', 'build/machines-conformance-probe.mts'],
  { encoding: 'utf8', cwd: process.cwd(), maxBuffer: 64 * 1024 * 1024 }
);

if (probe.error !== undefined) {
  const code = /** @type {NodeJS.ErrnoException} */ (probe.error).code ?? probe.error.message;
  process.stderr.write(
    `the probe could not be read (${code}, status ${probe.status}, signal ${probe.signal}, ` +
      `${Buffer.byteLength(probe.stdout ?? '')} bytes of stdout)\n${probe.stderr ?? ''}`
  );
  process.exit(1);
}
if (probe.status !== 0) {
  process.stderr.write(probe.stderr || 'the probe did not run\n');
  process.exit(1);
}

let data;
try {
  data = JSON.parse(probe.stdout);
} catch {
  // A driven module that prints (a log line from a shipping module the probe
  // drives) must not hide which condition it breaks: the probe's JSON is its
  // LAST line, so it is read from there and the condition that owns the print
  // says so itself (Phase 320.1's second build, condition 110).
  const last = probe.stdout.trimEnd().split('\n').filter((l) => l.startsWith('{"id"')).pop();
  try {
    data = last === undefined ? undefined : JSON.parse(last);
  } catch {
    data = undefined;
  }
}
if (data === undefined) {
  process.stderr.write(`the probe did not print JSON:\n${probe.stdout}\n`);
  process.exit(1);
}

const failures = [];
const fail = (message) => failures.push(message);

// ---------------------------------------------------------------------------
// 1 to 3. The hash moves for what runs, and only for what runs
// ---------------------------------------------------------------------------

const OPTIONAL = ['user', 'port', 'remoteTmuxPath'];
const fieldVerdicts = [];

if (typeof data.base !== 'string' || data.base.length !== 64) {
  fail(
    `a machine naming an address, an account, a port and a program hashed to ` +
      `${JSON.stringify(data.base)}. There is nothing for a confirmation to bind to.`
  );
}
if (data.sameAgain !== data.base) {
  fail('hashing the same machine twice gave two answers. A confirmation would never hold.');
}

for (const row of data.fields) {
  if (row.kind === 'execution') {
    const moved = row.changedHash !== null && row.changedHash !== data.base;
    const unsetMoved =
      !OPTIONAL.includes(row.field) || (row.unsetHash !== null && row.unsetHash !== data.base);
    if (!moved) {
      fail(
        `changing ${row.field} left the confirm hash unchanged, so an edit that changes ` +
          'which machine Tortie signs in to, or what it runs there, would inherit a ' +
          'confirmation given for something else.'
      );
    }
    if (!unsetMoved) {
      fail(
        `unsetting ${row.field} left the confirm hash unchanged. Removing a value changes ` +
          'what runs exactly as much as replacing it does.'
      );
    }
    fieldVerdicts.push({
      field: row.field,
      kind: row.kind,
      moves: moved && unsetMoved ? 'yes' : 'NO',
      verdict: moved && unsetMoved ? 'pass' : 'FAIL'
    });
    continue;
  }
  // A presentation field cannot reach the hash's own type at all, so the test
  // is whether its value can reach the canonical text.
  const leaked =
    row.field === 'label' ? data.canonicalCarriesLabel : data.canonicalCarriesColor;
  if (leaked) {
    fail(
      `the canonical hash text carries ${row.field}. A person would be asked to ` +
        're-approve a rename, and a gate that asks about a rename trains them to click ' +
        'through the sheet that matters.'
    );
  }
  fieldVerdicts.push({
    field: row.field,
    kind: row.kind,
    moves: leaked ? 'YES' : 'no',
    verdict: leaked ? 'FAIL' : 'pass'
  });
}

// ---------------------------------------------------------------------------
// 4. What may not be in the canonical text, and what must be
// ---------------------------------------------------------------------------

if (!data.canonicalCarriesPrefix) {
  fail(
    `the canonical hash text does not carry the record prefix, so a machine and a ` +
      'configured agent with the same bare id would hash against the same id entry.'
  );
}
if (data.sheetCarriesSshPath) {
  fail(
    'the confirm sheet lines carry the pinned ssh path. The lines are what the record ' +
      'says a person agreed to, so they must carry nothing the hash does not cover.'
  );
}
if (data.sheetCarriesHonesty) {
  fail(
    'the confirm sheet lines carry the honesty line. It belongs beside them, not in ' +
      'them, for the same reason the ssh path does.'
  );
}
if (data.sheetLines.length < 2) {
  fail(`the confirm sheet drew ${data.sheetLines.length} line(s). There is nothing to read.`);
}

// ---------------------------------------------------------------------------
// 5. The drop whole rule
// ---------------------------------------------------------------------------

const dropVerdicts = [];
for (const drop of data.drops) {
  const named =
    typeof drop.problemField === 'string' && drop.problemField.includes(drop.expectField);
  const reasoned = typeof drop.problemMessage === 'string' && drop.problemMessage.length > 10;
  const ok = drop.survivorKept && drop.droppedWhole && drop.problemCount === 1 && named && reasoned;
  if (!drop.survivorKept) {
    fail(
      `${drop.name}: the valid row beside it did not survive. A file must never lose ` +
        'every machine over one bad row.'
    );
  } else if (!drop.droppedWhole) {
    fail(`${drop.name}: the bad row was merged rather than dropped whole.`);
  } else if (!named) {
    fail(
      `${drop.name}: the problem named "${String(drop.problemField)}" rather than ` +
        `"${drop.expectField}". A person cannot fix a file when the error does not say ` +
        'what to change.'
    );
  } else if (!reasoned) {
    fail(`${drop.name}: the row was dropped with no reason a person can act on.`);
  }
  dropVerdicts.push({ name: drop.name, field: drop.problemField ?? '', verdict: ok ? 'pass' : 'FAIL' });
}

// ---------------------------------------------------------------------------
// 6. The two key spaces
// ---------------------------------------------------------------------------

if (!data.recordKeyIsPrefixed) {
  fail(
    `the record key for a machine is ${JSON.stringify(data.recordKey)} rather than the ` +
      'prefixed id, so a machine and a configured agent with the same bare id would ' +
      'share one confirmation.'
  );
}
if (data.recordKey === data.id) {
  fail('the record key for a machine is its bare id, which is the same hole stated above.');
}
if (data.base === data.agentHashForSameBareId) {
  fail(
    'a machine and a configured agent with the same bare id hashed to the same value. ' +
      'One agreement would cover both.'
  );
}
if (data.agentCanonicalCarriesPrefix) {
  fail(
    'the AGENT canonical text carries the machine prefix, so the two key spaces are ' +
      'not separate after all.'
  );
}

// ---------------------------------------------------------------------------
// 7. The normalizer key set
// ---------------------------------------------------------------------------

const declared = [...data.executionFields].sort();
// PHASE 83. Read from a row carrying EVERY field. An appended field reaches the
// hash text only when it is set, so a row with nothing appended covers four keys
// on purpose, and condition 43 is what holds that half.
//
// PHASE 101 MOVED WHICH ROW THIS IS READ FROM. It read the accepted version
// row, which carries five of the six fields, so the sixth would have read as
// missing from the hash and this condition would have failed on a property that
// is true. It now reads the row carrying every field.
const hashedEverything =
  data.hashedKeysEverything ?? data.hashedKeysAccepted ?? data.hashedKeys;
if (hashedEverything.join('|') !== declared.join('|')) {
  const missing = declared.filter((k) => !hashedEverything.includes(k));
  const extra = hashedEverything.filter((k) => !declared.includes(k));
  fail(
    'the fields the hash actually covered and MACHINE_EXECUTION_FIELDS disagree. ' +
      `Missing from the hash: ${missing.join(', ') || 'nothing'}; hashed but not ` +
      `declared: ${extra.join(', ') || 'nothing'}. This is how a sixth field added ` +
      'later falls out of the hash without anything failing.'
  );
}

// ---------------------------------------------------------------------------
// 8. Where a machine's identity is recorded
// ---------------------------------------------------------------------------
//
// MEASURED, and this rule replaced a weaker one because the weaker one passed
// while the product wrote into the operator's home folder. The old rule only
// asked that `known_hosts` never appear outside a denying comment. It appeared
// nowhere, the rule passed, and the command named no record file at all, so the
// client used its own default. Answering the question in Tortie added three
// lines to /Users/gdc/.ssh/known_hosts, measured at 932 bytes before a probe
// run and 1229 bytes after.
//
// So the rule now reads the argv. Tortie's own file must be named, it must be
// FIRST, and the person's file must be second, because the client adds a new
// key to the first file in the list and to no other.

/**
 * A mention is allowed only inside a comment that says Tortie does not read it.
 * The comment markers are checked on the line itself, which is enough: these
 * files put one sentence per line and the gate would rather fail on a wrapped
 * comment than pass on a read.
 */
const isDenyingComment = (text) => {
  const commented = text.startsWith('*') || text.startsWith('//') || text.startsWith('/*');
  const denies = /\b(not|never|no)\b/i.test(text);
  return commented && denies;
};

for (const hit of data.sshConfigMentions) {
  if (isDenyingComment(hit.text)) continue;
  fail(
    `${hit.file}:${hit.line} mentions .ssh/config outside a comment saying Tortie does ` +
      `not read it. Tortie never reads and never writes the person's own connection ` +
      `settings file. The line reads: ${hit.text}`
  );
}

/**
 * PHASE 340's RULED ROUND. One more record file may be named, in one module
 * only: ssh's own GLOBAL record, `/etc/ssh/ssh_known_hosts` and its `2`, which
 * `src/main/machines/host-record.ts` READS so that a machine ssh already knows
 * from it never gets Tortie's first-seen question (the reverify's finding). It
 * is the system's file and not the person's, and ssh never adds a key to it. A
 * line there is let through only when, with those two paths taken out, it no
 * longer names a record file at all, so the person's `.ssh/known_hosts`
 * written beside them still fails; and that module is held to READING: its
 * `node:fs` import may name nothing but readers.
 */
const GLOBAL_RECORD_READER = 'src/main/machines/host-record.ts';
const GLOBAL_RECORD_PATH = /\/etc\/ssh\/ssh_known_hosts2?(?![\w.])/;
const namesOnlyTheGlobalRecord = (hit) =>
  hit.file === GLOBAL_RECORD_READER &&
  GLOBAL_RECORD_PATH.test(hit.text) &&
  !hit.text.replace(new RegExp(GLOBAL_RECORD_PATH.source, 'g'), '').includes('known_hosts');
{
  const READERS = new Set(['readFileSync', 'statSync', 'existsSync', 'lstatSync']);
  let src = '';
  try {
    src = readFileSync(join(process.cwd(), GLOBAL_RECORD_READER), 'utf8');
  } catch {
    src = '';
  }
  if (src.length > 0) {
    const fsImports = [...src.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'node:fs(?:\/promises)?'/g)];
    const named = fsImports.flatMap((m) => m[1].split(',').map((one) => one.trim().split(/\s+as\s+/)[0]).filter(Boolean));
    const writers = named.filter((one) => !READERS.has(one));
    const otherDoors = /from\s*'node:fs\/promises'|import\s+\*\s+as\s+\w+\s+from\s*'node:fs'|import\s+\w+\s+from\s*'node:fs'|require\(\s*'(?:node:)?fs/.test(src);
    if (writers.length > 0 || otherDoors) {
      fail(
        `${GLOBAL_RECORD_READER} names ssh's global record and may only READ it, but its file ` +
          `imports reach ${writers.length > 0 ? writers.join(', ') : 'another door into node:fs'}.`
      );
    }
  }
}

/**
 * The one code line allowed to name the person's record file names it in order
 * to READ it, and it is the path helper. Anything else naming that file is a
 * second place that could write to it.
 */
for (const hit of data.knownHostsMentions) {
  if (isDenyingComment(hit.text)) continue;
  if (hit.text.includes('join(home,')) continue;
  if (namesOnlyTheGlobalRecord(hit)) continue;
  fail(
    `${hit.file}:${hit.line} names the person's own record file somewhere other than ` +
      `the one path helper that exists to read it. The line reads: ${hit.text}`
  );
}

const knownHostsOptions = data.argv.filter((a) =>
  String(a).startsWith(`${data.knownHostsOption}=`)
);
const knownHostsValue = String(knownHostsOptions[0] ?? '');
const tortieAt = knownHostsValue.indexOf(data.hostKeys.tortie);
const userAt = knownHostsValue.indexOf(data.hostKeys.user);

if (knownHostsOptions.length !== 1) {
  fail(
    `the connection test argv names ${knownHostsOptions.length} record file option(s) ` +
      `and it must name exactly one. With none, the client picks the file in the ` +
      `person's home folder and answering the question in Tortie writes into it. That ` +
      `is what happened: 932 bytes before a probe run and 1229 bytes after.`
  );
} else if (tortieAt < 0) {
  fail(
    `the connection test argv does not name the file Tortie owns, so the identity of ` +
      `every machine a person adds lands somewhere Tortie did not choose.`
  );
} else if (userAt < 0) {
  fail(
    `the connection test argv does not name the person's own record file, so a machine ` +
      `they have known for years, whose identity has since changed, looks to Tortie ` +
      `like a machine nobody has ever met. The alarm would never fire on first contact.`
  );
} else if (tortieAt > userAt) {
  fail(
    `the connection test argv names the person's own record file BEFORE the file ` +
      `Tortie owns. The client adds a new key to the first file in the list, so this ` +
      `order writes into their home folder. Tortie's file goes first.`
  );
}

if (!knownHostsValue.includes(`"${data.hostKeys.tortie}"`)) {
  fail(
    `the path of the file Tortie owns is not quoted in the record file option. The ` +
      `client reads that value as a list separated by spaces, and Tortie's own ` +
      `directory has a space in its name on every Mac.`
  );
}

// ---------------------------------------------------------------------------
// 9. BatchMode
// ---------------------------------------------------------------------------

const noSites = data.batchModeNoMentions.filter((hit) => !isDenyingComment(hit.text));
if (noSites.length !== 1) {
  fail(
    `BatchMode=no appears at ${noSites.length} place(s) and it must appear at exactly ` +
      `one, being the ONE visible connection test. Everything else that speaks ssh must ` +
      `fail fast rather than wait for a person who is not there. Sites: ` +
      `${noSites.map((h) => `${h.file}:${h.line}`).join(', ') || 'none'}`
  );
}
if (!data.argv.includes(data.batchModeInteractive)) {
  fail('the connection test argv does not carry BatchMode=no, so the person cannot answer.');
}
if (data.argv.filter((a) => a === data.batchModeInteractive).length !== 1) {
  fail('the connection test argv carries BatchMode=no more than once.');
}
if (data.batchModeSteady !== 'BatchMode=yes') {
  fail(
    `the steady constant Phase 69 will read is ${JSON.stringify(data.batchModeSteady)} ` +
      'rather than BatchMode=yes.'
  );
}
if (!data.batchModeYesPresent) {
  fail(
    'BatchMode=yes is nowhere in the tree, so Phase 69 has no constant to read and will ' +
      'write the string again.'
  );
}
if (data.argv.includes(data.batchModeSteady)) {
  fail('the ONE visible test carries BatchMode=yes, which would stop the person answering.');
}

// ---------------------------------------------------------------------------
// 10. The taxonomy
// ---------------------------------------------------------------------------

const EXPECTED_CLASSES = [
  'ok',
  'host-key-changed',
  'unreachable',
  'refused',
  'not-resolved',
  'auth-refused',
  'no-program',
  'client-missing',
  'cancelled',
  'timed-out',
  'unknown',
  // Phase 69. `no-server` is a machine that answered with nothing of Tortie's on
  // it, which research 51 section 4.4 requires be told apart from a refused
  // connection. The other two are Tortie's own judgement about a version and its
  // own answer on success.
  'no-server',
  'version-unmeasured',
  'prepared',
  // Phase 79.1. Tortie's own answer after it put a key on a machine. No program
  // prints it, which is why the golden manifest carries a `noGolden` row for it
  // with that reason. The surface then starts the real connection test, so this
  // class is never the last thing a person reads.
  'key-installed',
  // Phase 79.1 fix round. A machine that answered and asked for a password. A
  // real program prints that question and the golden folder holds the bytes,
  // captured through Tortie's own runner because the question arrives while the
  // client is still running and the capture script runs every case to an exit.
  'password-required',
  // Phase 340 (D14, D4). `client-failed` is an ssh that IS on this Mac and
  // would not start, which until this phase was reported as `client-missing`
  // ("This Mac has no ssh program"), the sentence he read with /usr/bin/ssh in
  // place. `program-choice` is a check that found more than one distinct
  // program and ran none of them. Both are Tortie's own words, so both are
  // `noGolden` rows in the manifest.
  'client-failed',
  'program-choice',
  // Phase 342 (build/p342/SPEC.md D10). `program-refused` is a machine that
  // ANSWERED and whose tmux Tortie will not use as it is: a setting durability
  // or scroll-back rests on refused, a program updated beside a server that
  // kept running, or a server Tortie started that reports another version
  // than its program said. Tortie's own words, so a `noGolden` row; it is
  // never "could not reach", which condition 10 holds below.
  'program-refused'
].sort();

const gotClasses = data.taxonomy.map((row) => row.class).sort();
if (gotClasses.join('|') !== EXPECTED_CLASSES.join('|')) {
  const missing = EXPECTED_CLASSES.filter((c) => !gotClasses.includes(c));
  const extra = gotClasses.filter((c) => !EXPECTED_CLASSES.includes(c));
  fail(
    `the failure taxonomy is a different set from the one this gate knows. Missing ` +
      `${missing.join(', ') || 'nothing'}; extra ${extra.join(', ') || 'nothing'}.`
  );
}

const alarming = data.taxonomy.filter((row) => row.alarm).map((row) => row.class);
if (alarming.join('|') !== data.alarmClass) {
  fail(
    `${alarming.length} class(es) set alarm: ${alarming.join(', ') || 'none'}. Exactly ` +
      `one may, and it is ${data.alarmClass}. An expired key, a changed permission and ` +
      'a dead machine share calm copy on purpose. A changed host key never does.'
  );
}

// PHASE 340. The two classes say different things: a launch that failed is
// never told as a missing ssh, which is the whole of the folded-in item.
{
  const byClass = new Map(data.taxonomy.map((row) => [row.class, row]));
  const missing = byClass.get('client-missing');
  const failed = byClass.get('client-failed');
  if (missing === undefined || failed === undefined) {
    fail('condition 10: the taxonomy has no client-missing or no client-failed row, so a launch that failed cannot be told apart from a missing ssh (Phase 340, D14).');
  } else {
    if (missing.headline === failed.headline) fail('condition 10: client-failed and client-missing share a headline, so an ssh that would not start still reads as a missing one (Phase 340, D14).');
    if (/\bno ssh\b/i.test(failed.headline)) fail(`condition 10: client-failed's headline ${JSON.stringify(failed.headline)} says this Mac has no ssh.`);
    if (!/\bno ssh program\b/i.test(missing.headline)) fail(`condition 10: client-missing's headline ${JSON.stringify(missing.headline)} no longer says this Mac has no ssh program.`);
  }
}

// PHASE 342 (D10). The class this phase adds says the machine answered and
// never that it could not be reached, which is the defect the phase removes.
{
  const refused = data.taxonomy.find((row) => row.class === 'program-refused');
  if (refused === undefined) fail('condition 10: the taxonomy has no program-refused row (Phase 342, D10).');
  else {
    if (/could not reach/i.test(refused.headline)) fail(`condition 10: program-refused's headline ${JSON.stringify(refused.headline)} says the machine could not be reached, which it was (D10).`);
    if (refused.alarm === true) fail('condition 10: program-refused is alarming; only a changed host key is.');
  }
}

for (const row of data.taxonomy) {
  if (row.headline.length < 10 || row.detailLength < 10) {
    fail(`the ${row.class} outcome has no copy a person can read.`);
  }
  if (row.hasDash) {
    fail(`the ${row.class} outcome copy uses an em dash, which the writing rules refuse.`);
  }
}

// ---------------------------------------------------------------------------
// 11. Every remote argv, and the socket it is aimed at
// ---------------------------------------------------------------------------
//
// This is the condition that stands between a remote command and the operator's
// own server. In the live probe the far side of the connection IS this Mac, so a
// remote `set-option -g history-limit` on socket `gmux` would rewrite every option
// on the server holding his live sessions.

// The ssh argv, and the tmux call it carries. They are two different lists and the
// distinction is load bearing. ssh carries no argv to the other machine: it joins
// everything after the address with single spaces and hands one STRING to that
// machine's login shell. MEASURED 2026-08-17 against a scratch sshd, unquoted, the
// far side's shell read `#{session_id}` as the start of a comment and dropped it. So
// the whole tmux call travels as ONE quoted argument, and the four checks below read
// the call as a list rather than picking `-L` back out of the quoting.
const remoteArgv = (data.remoteArgv ?? []).map(String);
const remoteCall = (data.remoteCall ?? []).map(String);

if (remoteCall.length === 0) {
  fail(
    'the probe reported no remote tmux call at all, so conditions 11 checked ' +
      'nothing. The call is composed by remoteTmuxArgv and it is the list the ' +
      'socket, the configuration file and the program are named in.'
  );
}

const dashF = remoteCall.indexOf('-f');
if (dashF < 0 || remoteCall[dashF + 1] !== data.remoteConfPath) {
  fail(
    `a remote command does not carry -f ${String(data.remoteConfPath)}. Without ` +
      `it tmux reads the OTHER machine's own configuration file whenever a verb ` +
      `creates the server, which is any verb at all.`
  );
}
const dashL = remoteCall.indexOf('-L');
if (dashL < 0 || remoteCall[dashL + 1] !== data.probeSocket) {
  fail(
    `a remote command does not carry -L ${String(data.probeSocket)}, the socket ` +
      `activeTmuxSocket() returned. It carried ${JSON.stringify(
        remoteCall[dashL + 1] ?? null
      )}.`
  );
}
if (remoteCall.includes(data.realSocket)) {
  fail(
    `a remote command carries the literal socket "${String(data.realSocket)}". ` +
      `The socket must come from activeTmuxSocket() and from nowhere else: with ` +
      `a literal, a remote set-option lands on the server holding the ` +
      `operator's live sessions whenever the far side is this Mac, which is ` +
      `exactly what the live probe's far side is.`
  );
}
if (remoteCall[remoteCall.indexOf(data.probeSocket) - 1] !== '-L') {
  fail('the socket name in a remote command is not the value of -L.');
}
// The program on the far side is the absolute path the confirm hash bound, and it
// stands first in the call, immediately before -L.
if (!String(remoteCall[0] ?? '').startsWith('/')) {
  fail(
    `the program a remote command runs is ${JSON.stringify(
      remoteCall[0] ?? null
    )} rather than an absolute path. A bare name would let the other machine's ` +
      `PATH choose which program runs, and sealing that choice is the whole ` +
      `point of the confirm gate.`
  );
}

// The call reaches the machine as one argument, and it is the LAST one. A call
// split across arguments is the shape the far side's shell mangles.
const lastArg = String(remoteArgv[remoteArgv.length - 1] ?? '');
for (const piece of ['-L', data.probeSocket, '-f', data.remoteConfPath]) {
  if (lastArg.includes(String(piece))) continue;
  fail(
    `the remote tmux call does not travel as one argument: ${JSON.stringify(
      String(piece)
    )} is missing from the last argument of the ssh command. ssh hands one string ` +
      `to the other machine's login shell, so a call split across arguments is a ` +
      `call that shell can re-split.`
  );
}
if (remoteArgv.filter((a) => a === '-L').length > 0) {
  fail(
    'the ssh argv carries -L as an argument of its own. That is the unquoted ' +
      'shape the live probe measured being mangled by the far side, and it also ' +
      'means ssh reads -L as its own local port forward flag.'
  );
}

// The boot call carries the same two, because the verb that CREATES the server is
// the one whose configuration file matters most.
const remoteBootCall = (data.remoteBootCall ?? []).map(String);
const bootDashF = remoteBootCall.indexOf('-f');
if (bootDashF < 0 || remoteBootCall[bootDashF + 1] !== data.remoteConfPath) {
  fail(
    `the remote boot command does not carry -f ${String(data.remoteConfPath)}. ` +
      `The boot is the invocation that creates the server, so it is the one that ` +
      `decides whether the other machine's own configuration file is read.`
  );
}
if (remoteBootCall[remoteBootCall.indexOf('-L') + 1] !== data.probeSocket) {
  fail(
    `the remote boot command does not name the socket activeTmuxSocket() ` +
      `returned. A boot on the wrong socket is a server created where the ` +
      `operator's live sessions are.`
  );
}

// The boot verb is a chain, and every verb in it is on the ledger.
const bootVerbs = (data.remoteBootVerbs ?? []).map(String);
if (bootVerbs.length < 2) {
  fail(
    `the remote boot sends ${String(bootVerbs.length)} verb(s). MEASURED on ` +
      `tmux 3.6a: a server created with -f /dev/null and no sessions ends ` +
      `itself immediately, because tmux's own default for exit-empty is on. The ` +
      `boot has to set that option in the same invocation that creates the server.`
  );
}
for (const verb of bootVerbs) {
  if (!(data.ledger ?? []).some((row) => row.verb === verb)) {
    fail(`the remote boot sends "${verb}", which is not on the verb ledger.`);
  }
}

// ---------------------------------------------------------------------------
// 12. The local composition, byte for byte against ab94847
// ---------------------------------------------------------------------------

const localRows = data.localRows ?? [];
if (localRows.length < 12) {
  fail(
    `the local composition was compared on ${String(localRows.length)} argument ` +
      `vector(s) and the gate wants at least twelve. 59 call sites reach tmux ` +
      `through this composer, so one wrong byte is one wrong byte in every one.`
  );
}
for (const row of localRows) {
  if (row.equal) continue;
  fail(
    `the local composition for "${String(row.verb)}" differs from what ` +
      `ab94847 produced.\n      want ${JSON.stringify(row.want)}\n      got  ` +
      `${JSON.stringify(row.got)}`
  );
}

// ---------------------------------------------------------------------------
// 13. The carriage
// ---------------------------------------------------------------------------

const sshOptionText = (data.remoteSshOptions ?? []).map(String).join(' ');
for (const required of data.requiredSshOptions ?? []) {
  if (sshOptionText.includes(String(required))) continue;
  fail(
    `an exec plane command is missing ${String(required)}. Every one of these ` +
      `exists for a measured reason, and the two keepalive numbers exist so a ` +
      `dropped link becomes an error instead of a pipe that never answers.`
  );
}
if (sshOptionText.includes('BatchMode=no')) {
  fail(
    'an exec plane command carries BatchMode=no. Nothing but the ONE visible ' +
      'connection test may, because a client waiting on a prompt nobody can see ' +
      'is a session that never opens and never says why.'
  );
}
if (!sshOptionText.includes('StrictHostKeyChecking=yes')) {
  fail(
    'an exec plane command does not carry StrictHostKeyChecking=yes. Under any ' +
      'weaker value the plane could add a line to an identity record file, and ' +
      'first contact belongs to the one test where a person is watching.'
  );
}
const knownHostsValueRemote =
  (data.remoteSshOptions ?? [])
    .map(String)
    .find((a) => a.startsWith(`${data.knownHostsOption}=`)) ?? '';
const tortieAtRemote = knownHostsValueRemote.indexOf(data.hostKeys.tortie);
const userAtRemote = knownHostsValueRemote.indexOf(data.hostKeys.user);
if (tortieAtRemote < 0 || userAtRemote < 0) {
  fail(
    'an exec plane command does not name both identity record files. The one ' +
      'Tortie owns has to be there, and the person’s own has to be read so a ' +
      'machine they have known for years still raises the alarm if it changes.'
  );
} else if (tortieAtRemote > userAtRemote) {
  fail(
    "an exec plane command names the person's own record file before the file " +
      'Tortie owns. The client adds a new key to the first file in the list.'
  );
}
if (
  !knownHostsValueRemote.includes(`"${data.hostKeys.tortie}"`) ||
  !knownHostsValueRemote.includes(`"${data.hostKeys.user}"`)
) {
  fail(
    'a path in the exec plane record file option is unquoted. The client reads ' +
      "that value as a list separated by spaces, and Tortie's own directory has " +
      'a space in its name on every Mac.'
  );
}
if (Number(data.keepalive?.interval) <= 0 || Number(data.keepalive?.countMax) <= 0) {
  fail(
    `the keepalive pair is ${JSON.stringify(data.keepalive)}. A zero on either ` +
      `side turns the check off, and a frozen far side then leaves a command ` +
      `hanging with no deadline at all.`
  );
}
const detectionSeconds =
  Number(data.keepalive?.interval) * Number(data.keepalive?.countMax);
if (detectionSeconds > 20) {
  fail(
    `the keepalive pair detects a dead link in about ${String(detectionSeconds)} ` +
      `s. The measurement in src/main/machines/ssh.ts chose a pair at or under ` +
      `20 s, because longer reads to a person as Tortie freezing.`
  );
}

// ---------------------------------------------------------------------------
// 14. The control path
// ---------------------------------------------------------------------------

if (Number(data.controlPathBytes) > Number(data.controlPathMaxBytes)) {
  fail(
    `the control socket path is ${String(data.controlPathBytes)} bytes and the ` +
      `budget is ${String(data.controlPathMaxBytes)}. A unix socket path is ` +
      `limited to 104 bytes and the failure otherwise lands at connect time, ` +
      `where it reads as the machine being broken.`
  );
}
if (Number(data.controlDirMode) !== 0o700) {
  fail(
    `the control socket directory is created with mode ${Number(
      data.controlDirMode
    ).toString(8)} rather than 700. Another account could reach this machine's ` +
      `open connection.`
  );
}
if (data.controlLeaf === data.controlLeafForOtherUid) {
  fail(
    'the control socket name is the same for two different accounts, so two ' +
      'people on one machine would share one connection.'
  );
}
if (!/^m-[0-9a-f]{12}$/.test(String(data.controlLeaf))) {
  fail(
    `the control socket name is ${JSON.stringify(data.controlLeaf)} rather than ` +
      `a short hashed one, so its length depends on the machine's own name.`
  );
}

// ---------------------------------------------------------------------------
// 15. The verb ledger
// ---------------------------------------------------------------------------

const ledger = data.ledger ?? [];
if (ledger.length === 0) {
  fail(
    'the remote verb ledger is empty, so either nothing may cross to a machine ' +
      'or the ledger stopped being read.'
  );
}
for (const forbidden of data.forbiddenVerbs ?? []) {
  if (!ledger.some((row) => row.verb === forbidden)) continue;
  fail(
    `"${String(forbidden)}" is on the remote verb ledger. It is refused because ` +
      `nobody has written down why running it twice is safe, and the ledger is ` +
      `what enforces that in code rather than in prose. A later rung may add it ` +
      `WITH its repeat reasoning, which is what Phase 70 did for new-session, ` +
      `kill-session and rename-session. attach-session is the exception and it ` +
      `is refused forever.`
  );
}
for (const row of ledger) {
  if (Number(row.reasonLength) < 10) {
    fail(
      `the ledger row for "${String(row.verb)}" carries no reason. The whole ` +
        `point of the row is that somebody wrote down why running it twice is ` +
        `safe, and a blank reason is a row nobody thought about.`
    );
  }
  if (row.repeat !== 'safe' && row.repeat !== 'unsafe') {
    fail(`the ledger row for "${String(row.verb)}" has no repeat class.`);
  }
  if (!['read', 'server-setup', 'mutating'].includes(String(row.kind))) {
    fail(`the ledger row for "${String(row.verb)}" has no kind.`);
  }
}
// Every verb the plane actually sends has to be on it, or the plane refuses its
// own boot.
for (const verb of ['list-sessions', 'display-message', 'show-options', 'start-server', 'set-option', 'set-environment']) {
  if (ledger.some((row) => row.verb === verb)) continue;
  fail(
    `"${verb}" is sent by this release and is not on the ledger, so the plane ` +
      `would refuse its own commands.`
  );
}

// ---------------------------------------------------------------------------
// 16. The option list against the conf, in both directions
// ---------------------------------------------------------------------------

for (const row of data.serverOptions ?? []) {
  if (!row.inConf) {
    fail(
      `SERVER_OPTIONS carries ${String(row.name)} and resources/gmux-tmux.conf ` +
        `does not set it. A machine booted with -f /dev/null would then be ` +
        `given a value this Mac never runs with.`
    );
    continue;
  }
  if (row.confScope !== row.scope) {
    fail(
      `${String(row.name)} is ${String(row.scope)} in SERVER_OPTIONS and ` +
        `${String(row.confScope)} in the conf. The flags reach different places, ` +
        `and a wrong one is an option that silently never applies. MEASURED: ` +
        `show-options -sv on a session option fails with "no current session".`
    );
    continue;
  }
  if (row.confValue !== row.value) {
    fail(
      `${String(row.name)} is ${JSON.stringify(row.value)} in SERVER_OPTIONS and ` +
        `${JSON.stringify(row.confValue)} in the conf. A machine would then be ` +
        `set up differently from this Mac.`
    );
  }
}
for (const name of data.confOnlyOptions ?? []) {
  fail(
    `resources/gmux-tmux.conf sets ${String(name)} and SERVER_OPTIONS does not ` +
      `carry it, so a machine booted with -f /dev/null would never get it.`
  );
}
const reassert = (data.localReassertOrder ?? []).map(String);
const REASSERT_AT_AB94847 = [
  'remain-on-exit',
  'exit-empty',
  'mouse',
  'copy-mode-position-format',
  'mode-style'
];
if (reassert.join('|') !== REASSERT_AT_AB94847.join('|')) {
  fail(
    `the local boot re-asserts ${JSON.stringify(reassert)} and at ab94847 it ` +
      `asserted ${JSON.stringify(REASSERT_AT_AB94847)}, in that order. The local ` +
      `sequence must be byte for byte what it was.`
  );
}
const fromSettings = (data.fromSettingsRows ?? []).map(String);
if (fromSettings.join('|') !== 'history-limit') {
  fail(
    `${JSON.stringify(fromSettings)} take their value from Settings, and exactly ` +
      `one row may, being history-limit. Any other row taking a Settings value ` +
      `would be Tortie inventing a preference on somebody else's machine.`
  );
}

// ---------------------------------------------------------------------------
// 17. The tested remote version list
// ---------------------------------------------------------------------------

const remoteVersions = data.remoteVersions ?? [];
if (remoteVersions.length === 0) {
  fail(
    'TESTED_REMOTE_TMUX_VERSIONS is empty, so every machine is refused and the ' +
      'gate cannot tell a measured version from an unmeasured one.'
  );
}
for (const row of remoteVersions) {
  if (typeof row.measuredAt !== 'string' || row.measuredAt.length < 8) {
    fail(
      `the row for ${String(row.version)} has no measurement date. A version on ` +
        `this list without one is a claim nobody can check or re-run.`
    );
  }
  if (Number(row.noteLength) < 20) {
    fail(
      `the row for ${String(row.version)} says nothing about what was measured.`
    );
  }
  // PHASE 83. Which copy of that version was read.
  if (typeof row.subject !== 'string' || Number(row.subjectLength) < 10) {
    fail(
      `the row for ${String(row.version)} does not say which copy of that ` +
        `version was read. A distribution's patched build is not the same ` +
        `subject as an upstream tarball, and a row that does not say which one ` +
        `it read is a row the next reader cannot trust.`
    );
  }
  // PHASE 71 CHANGED THIS CHECK, and the change is the whole shape of the
  // ladder. Phase 69 and Phase 70 failed on any row claiming control mode was
  // measured, because neither release opened a control connection and a claim
  // nothing could have measured is a claim nobody should trust. Phase 71 runs
  // `npm run probe:controldialect` against a real remote tmux and flips the
  // field for a version whose stream matched the local control child. So the
  // rule is no longer "nobody may claim it". It is "a claim carries its
  // measurement", which is the date and the note every row already owes.
  if (row.control === true && row.exec !== true) {
    fail(
      `the row for ${String(row.version)} claims control mode was measured and ` +
        `the exec plane was not. The dialect probe compares a remote control ` +
        `stream against the local child over an exec plane that is already ` +
        `working, so this pair cannot have happened.`
    );
  }
  if (row.exec !== true) {
    fail(
      `the row for ${String(row.version)} claims no plane at all was measured, ` +
        `so it should not be on the list.`
    );
  }
}

// ---------------------------------------------------------------------------
// 18. The golden files, and what deliberately has none
// ---------------------------------------------------------------------------

const manifest = data.goldenManifest;
const goldenFiles = (data.goldenFiles ?? []).map(String);
if (manifest === null || typeof manifest !== 'object') {
  fail(
    'src/main/machines/__tests__/golden/manifest.json is missing or unreadable, ' +
      'so nothing records which ssh client and which remote tmux the captured ' +
      'text came from, and an upgrade that reworded a line would look fine.'
  );
} else {
  const captures = manifest.captures ?? [];
  const noGolden = manifest.noGolden ?? [];
  for (const name of goldenFiles) {
    const cls = name.replace(/\.txt$/, '');
    if (captures.some((row) => row.class === cls)) continue;
    fail(
      `the golden file ${name} has no row in the manifest, so nothing records ` +
        `which client and which version produced it.`
    );
  }
  for (const row of captures) {
    if (goldenFiles.includes(String(row.file))) continue;
    fail(
      `the manifest names ${String(row.file)} and the file is not there, so the ` +
        `test that reads it would silently check nothing.`
    );
  }
  for (const row of noGolden) {
    if (!goldenFiles.includes(`${String(row.class)}.txt`)) {
      if (typeof row.reason === 'string' && row.reason.length > 20) continue;
      fail(
        `${String(row.class)} is listed as having no golden and the manifest ` +
          `gives no reason. "There is no file" without a reason is how a ` +
          `missing measurement comes to look deliberate.`
      );
      continue;
    }
    fail(
      `${String(row.class)} is listed as having no golden and a file for it ` +
        `exists. Tortie writes that sentence itself, so a file would look like ` +
        `a measurement while being a fixture.`
    );
  }
  if (typeof manifest.sshClient !== 'string' || manifest.sshClient.length < 5) {
    fail(
      'the golden manifest does not record which ssh client printed the ' +
        'captured text. One client was measured and a different one may print ' +
        'different words.'
    );
  }
  if (typeof manifest.remoteTmux !== 'string' || manifest.remoteTmux.length < 5) {
    fail('the golden manifest does not record which remote tmux was measured.');
  }
}

// ---------------------------------------------------------------------------
// 19. The local attach argv, byte for byte against b660df9 plus -T hyperlinks
// ---------------------------------------------------------------------------
//
// 61 sessions on the author's machine attach through this one composer, so one
// wrong byte is one wrong byte in every one of them.

const attachLocalRows = data.attachLocalRows ?? [];
if (attachLocalRows.length < 8) {
  fail(
    `the local attach argv was compared on ${String(
      attachLocalRows.length
    )} name(s) and the gate wants at least eight. The composition moved out of ` +
      `the file that holds the terminal binding in this phase, and this is what ` +
      `says it moved unchanged.`
  );
}
for (const row of attachLocalRows) {
  if (row.equal) continue;
  fail(
    `the local attach argv for ${JSON.stringify(row.name)} differs from what ` +
      `b660df9 composed with Phase 368's -T hyperlinks.\n      want ${String(row.wantFile)} ${JSON.stringify(
        row.want
      )}\n      got  ${String(row.file)} ${JSON.stringify(row.got)}`
  );
}

// ---------------------------------------------------------------------------
// 20. The remote attach argv
// ---------------------------------------------------------------------------

const attachRemoteArgv = (data.attachRemoteArgv ?? []).map(String);
const attachRemoteLast = String(attachRemoteArgv[attachRemoteArgv.length - 1] ?? '');

if (attachRemoteArgv[0] !== '-t') {
  fail(
    `the remote attach argv begins with ${JSON.stringify(
      attachRemoteArgv[0] ?? null
    )} rather than -t. Without -t the sign in program gives the remote command ` +
      `no terminal at all and tmux refuses to attach.`
  );
}
if (String(data.attachRemoteFile) !== String(data.attachRemoteSshBin)) {
  fail(
    `a remote attach runs ${JSON.stringify(
      String(data.attachRemoteFile)
    )} rather than the sign in program the context resolved.`
  );
}
for (const required of data.requiredSshOptions ?? []) {
  if (attachRemoteArgv.join(' ').includes(String(required))) continue;
  fail(
    `the remote attach argv is missing ${String(required)}. An attach is the ` +
      `longest lived connection Tortie makes, so a dropped keepalive there is a ` +
      `pane that hangs rather than a link that ends.`
  );
}
if (!attachRemoteLast.includes('-f /dev/null')) {
  fail(
    `the remote attach does not carry -f /dev/null. Any verb can create a ` +
      `server, and a server created without it reads that machine's own ` +
      `configuration file.`
  );
}
if (!/(^|\s)-u(\s|$)/.test(attachRemoteLast)) {
  fail(
    `the remote attach does not carry -u, so tmux classifies the client as ` +
      `something other than UTF-8 and draws an underscore for every non-ASCII ` +
      `cell. That is Bug C from Phase 9.2, on a second kind of client.`
  );
}
if (!attachRemoteLast.includes('attach-session')) {
  fail('the remote attach does not carry attach-session.');
}
if (!attachRemoteLast.startsWith(String(data.attachRemoteProgram))) {
  fail(
    `the remote attach runs ${JSON.stringify(
      attachRemoteLast.split(' ')[0] ?? ''
    )} on the far side rather than the absolute program the confirm hash bound. ` +
      `A bare name would let the other machine's PATH choose which program runs.`
  );
}
if (attachRemoteArgv.some((one) => one === data.realSocket)) {
  fail(
    `the remote attach argv carries the literal socket "${String(
      data.realSocket
    )}". The socket must come from the machine context and from nowhere else.`
  );
}
if (!attachRemoteLast.includes(`-L ${String(data.probeSocket)}`)) {
  fail(
    `the remote attach does not name the socket the context carried as the ` +
      `value of -L.`
  );
}
{
  // The target is the last thing on the line and it is an exact match. A bare
  // name matches on a prefix, and a prefix match on another machine would stream
  // a stranger's session into the person's tab.
  const target = attachRemoteLast.slice(attachRemoteLast.lastIndexOf('-t ') + 3);
  const bare = target.replace(/^'/, '').replace(/'$/, '');
  if (!bare.startsWith('=')) {
    fail(
      `the remote attach targets ${JSON.stringify(target)}, which is not an ` +
        `exact match. A bare name matches on a prefix.`
    );
  }
  if (target === bare) {
    fail(
      `the remote attach target ${JSON.stringify(target)} is unquoted. MEASURED ` +
        `2026-08-17: zsh expands a word beginning with = into a program path, so ` +
        `an unquoted exact-match target never reaches tmux.`
    );
  }
}

// ---------------------------------------------------------------------------
// 21. The three verbs Phase 70 added, and the four that stay refused
// ---------------------------------------------------------------------------

for (const verb of ['new-session', 'kill-session', 'rename-session']) {
  const row = ledger.find((one) => one.verb === verb);
  if (row === undefined) {
    fail(
      `"${verb}" is sent by this release and is not on the ledger, so the plane ` +
        `would refuse its own commands.`
    );
    continue;
  }
  if (Number(row.reasonLength) < 40) {
    fail(
      `the ledger row for "${verb}" says almost nothing about why running it ` +
        `twice is safe. A machine can sleep after it ran a command and before ` +
        `the reply arrives, so that reasoning is the whole reason the row exists.`
    );
  }
  if (row.kind !== 'mutating') {
    fail(
      `the ledger row for "${verb}" is ${JSON.stringify(row.kind)} rather than ` +
        `mutating, so it would be sent before the machine's own program search ` +
        `list had been read.`
    );
  }
}
// PHASE 89 TOOK `send-keys` OFF THIS LIST, and it is the only verb that ever
// left it. It is not allowed generally: it is on the ledger as the first row
// whose repeat class is unsafe, the general door refuses it, and one narrow
// door named in condition 65 may send one line of Tortie's own composed text.
// The other three stay here and nothing on this rung sends them.
const STILL_REFUSED = ['kill-server', 'attach-session', 'respawn-pane'];
for (const verb of STILL_REFUSED) {
  if ((data.forbiddenVerbs ?? []).includes(verb)) continue;
  fail(
    `"${verb}" left the refused list. attach-session in particular is refused ` +
      `forever: attach is a different plane with a different carriage, and a ` +
      `person's keystrokes must never be reachable through a one-shot exec.`
  );
}
if ((data.forbiddenVerbs ?? []).includes('send-keys')) {
  fail(
    'send-keys is back on the refused list AND on the ledger, so two rules ' +
      'now disagree about the one verb that can type on another machine. One ' +
      'of them is not being read.'
  );
}

// ---------------------------------------------------------------------------
// 63 to 67. PHASE 89. The one door that may type on another machine
// ---------------------------------------------------------------------------
//
// Each condition here is one of the five rules the phase was built to. They are
// checked from the composed shapes and from the source tree, and nothing in
// this block contacts a machine.

// 63. The ledger row itself, being rule 5.
{
  const row = ledger.find((one) => one.verb === 'send-keys');
  if (row === undefined) {
    fail(
      'send-keys is not on the ledger, so the one door that may type on ' +
        'another machine would be refused by its own gate.'
    );
  } else {
    if (row.repeat !== 'unsafe') {
      fail(
        `the ledger row for send-keys reads ${JSON.stringify(row.repeat)}. ` +
          `Running it twice types the text twice and tmux has no rule that ` +
          `stops the second copy, so the row has to say it is unsafe. A row ` +
          `edited to safe would let the general door send it.`
      );
    }
    if (String(row.guard ?? '') === '') {
      fail(
        'the ledger row for send-keys names no guard. An unsafe row is worth ' +
          'something only when the thing that finds a repeat after it has ' +
          'happened is named on the row itself.'
      );
    }
    if (Number(row.reasonLength) < 120) {
      fail(
        `the ledger row for send-keys says almost nothing about why it is not ` +
          `safe to run twice. It is the only unsafe row on this list and the ` +
          `reasoning is the whole reason it may be there at all.`
      );
    }
    if (row.kind !== 'mutating') {
      fail(
        `the ledger row for send-keys is ${JSON.stringify(row.kind)} rather ` +
          `than mutating, so it could be sent before the machine's own ` +
          `program search list had been read.`
      );
    }
  }
}

// 64. The composed argv, being rule 3. Five elements, -l, and no key name.
{
  const argv = (data.armedResumeArgv ?? []).map(String);
  if (argv.length !== 5) {
    fail(
      `the armed resume composes ${String(argv.length)} elements rather than ` +
        `five, so a caller could be adding something to the line.`
    );
  }
  if (argv[0] !== 'send-keys' || argv[1] !== '-t' || argv[3] !== '-l') {
    fail(
      `the armed resume argv is ${JSON.stringify(argv)} rather than ` +
        `send-keys -t <id> -l <text>.`
    );
  }
  for (const forbidden of ['Enter', 'C-m', ';']) {
    if (!argv.includes(forbidden)) continue;
    fail(
      `the armed resume argv carries ${JSON.stringify(forbidden)}. Tortie ` +
        `types the command and the person presses Enter, on every machine, ` +
        `and that promise is this line.`
    );
  }
}

// 68. The counter finds a command the shell wrapped, being rule 4.
//
// THE FIX ROUND ADDED THIS CONDITION AND IT IS THE ONE THAT WOULD HAVE CAUGHT
// THE DEFECT. `capture-pane -J` joins a row the TERMINAL wrapped. zsh wraps its
// own input line and writes its own line break, so tmux never marks that row as
// wrapped and `-J` has nothing to join. A counter that searched for a
// contiguous string found 0 copies of a command that was on the screen, so an
// armed resume that had landed was reported as absent and a real double send
// was never reported as twice. The operator's shell is zsh and both readings
// were measured on his Mac Pro.
{
  const counts = data.armedResumeWrapCounts ?? {};
  if (counts.onceWrapped !== 1) {
    fail(
      `the counter finds ${String(counts.onceWrapped)} copies of a command a ` +
        `shell wrapped across three rows, and it should find one. A person ` +
        `whose command landed would be told it did not, and a double send ` +
        `would never be found. The screen a wrapped command produces is not a ` +
        `contiguous string and the counter has to survive that.`
    );
  }
  if (counts.twiceWrapped !== 2) {
    fail(
      `the counter finds ${String(counts.twiceWrapped)} copies of a wrapped ` +
        `command that was sent twice, and it should find two. This is the ` +
        `measurement the ledger row's unsafe class claims, being that a second ` +
        `copy is found rather than assumed away.`
    );
  }
  if (counts.absent !== 0) {
    fail(
      `the counter finds ${String(counts.absent)} copies of the command on a ` +
        `screen that holds a prompt and nothing else. A counter that finds a ` +
        `command nobody typed would report every failed send as armed.`
    );
  }
}

// 65. One product call site, being rule 2.
{
  const expected = [
    'src/main/machines/exec-smoke.ts',
    'src/main/machines/remote-arm.ts'
  ];
  const actual = (data.armedResumeCallFiles ?? []).map(String);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail(
      `sendArmedResumeText is named in ${JSON.stringify(actual)} outside its ` +
        `own file. Exactly two may name it: remote-arm.ts, which is the one ` +
        `product caller and the only reason the door exists, and exec-smoke.ts, ` +
        `which is the harness that watches the door's refusals fire against the ` +
        `built bundle. A third file is a second way to type on somebody else's ` +
        `computer.`
    );
  }
}

// 66. Who names the verb at all, so a later round cannot open a second route.
{
  // PHASE 320.1 GREW THIS LIST TO FOUR, BY NAME: scroll-shapes.ts, the closed
  // table of six shapes the carriage door checks every argv against (research
  // 130 section 4). Opening a route still means editing this named list.
  const expected = [
    'src/main/machines/exec-plane.ts',
    'src/main/machines/exec-smoke.ts',
    'src/main/machines/remote-smoke.ts',
    'src/main/machines/scroll-shapes.ts'
  ];
  const actual = (data.sendKeysLiteralFiles ?? []).map(String);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail(
      `the files under src/main/machines/ that name "send-keys" are ` +
        `${JSON.stringify(actual)} rather than ${JSON.stringify(expected)}. ` +
        `exec-plane.ts owns the ledger and the door, exec-smoke.ts watches the ` +
        `refusals fire, remote-smoke.ts spawns the far tmux directly to set ` +
        `a session up for a test, and scroll-shapes.ts is the closed table the ` +
        `one scroll runner on a machine's control connection checks against. ` +
        `The local tmux layer is outside this condition on purpose: it sends ` +
        `keys to sessions on this Mac and always has.`
    );
  }
}

// 67. The three verbs that stay refused are still named as refused forever.
if (!(data.forbiddenVerbs ?? []).includes('attach-session')) {
  fail(
    'attach-session is not on the refused list. It is refused forever: attach ' +
      'is a different plane with a different carriage, and a person’s ' +
      'keystrokes must never be reachable through a one-shot exec. Phase 89 ' +
      'opened one narrow door for text Tortie composed itself and it did not ' +
      'open this one.'
  );
}

// ---------------------------------------------------------------------------
// 22. The remote create argv
// ---------------------------------------------------------------------------

const createArgv = (data.remoteCreateArgv ?? []).map(String);
if (createArgv[0] !== 'new-session') {
  fail(`the remote create begins with ${JSON.stringify(createArgv[0] ?? null)}.`);
}
if (!createArgv.includes('-d')) {
  fail(
    'the remote create is missing -d, so it would attach a client on the far ' +
      'side that nobody asked for and nobody can see.'
  );
}
if (!createArgv.includes('-P') || !createArgv.includes('-F')) {
  fail(
    'the remote create is missing -P -F, so the immutable identifier would have ' +
      'to be found by a list afterwards, and that list is a race a second create ' +
      'can win.'
  );
}
{
  const pairs = createArgv.filter((_, index) => createArgv[index - 1] === '-e');
  const carries = (name) => pairs.some((one) => one.startsWith(`${name}=`));
  if (!carries('GMUX_MANAGED') || !carries('GMUX_SESSION_ID')) {
    fail(
      `the remote create carries ${JSON.stringify(pairs)} as -e pairs and it ` +
        `must carry both GMUX_MANAGED and GMUX_SESSION_ID on the new-session ` +
        `line itself. That is what makes a create whose answer was lost ` +
        `identifiable rather than a session nobody can account for.`
    );
  }
}
if (!createArgv.includes('--')) {
  fail(
    'the remote create does not separate the command with --, so an agent flag ' +
      'that looks like a tmux flag would be read by tmux.'
  );
}

// ---------------------------------------------------------------------------
// 23. The list format
// ---------------------------------------------------------------------------
//
// MEASURED 2026-08-17 with tmux 3.6a, which is why this condition asks what it
// asks rather than what research 51 section 4.3 drafted:
//
//   env -i tmux -f /dev/null new-session -d -P -F '#{session_id}<TAB>#{session_name}'
//     printed  $0_p70 tabtest
//   env -i LC_ALL=en_US.UTF-8 tmux -f /dev/null new-session -d -P -F '...'
//     printed  $0<TAB>p70 tabtest
//
// A tab in a format comes back as an underscore when the client has no UTF-8
// locale, and a command sent over a connection has no locale unless both sides
// were configured to forward one. So the separator is a single space and every
// field is wrapped in tmux's own `#{q:...}` quoting, which is printable ASCII
// whatever the locale is.

const listFormat = String(data.remoteListFormat ?? '');
const listFields = listFormat.split(' ');
if (listFormat.includes('\t')) {
  fail(
    'the remote list format carries a tab. A tab comes back as an underscore ' +
      'from a client with no UTF-8 locale, and a command sent over a connection ' +
      'has none, so every field after it would move.'
  );
}
if (listFields.length !== Number(data.remoteListFields)) {
  fail(
    `the remote list format prints ${String(listFields.length)} field(s) and ` +
      `the parse expects ${String(data.remoteListFields)}. A row that does not ` +
      `split into exactly that many is dropped, so a mismatch drops every row.`
  );
}
for (const field of listFields) {
  if (field.startsWith('#{q:')) continue;
  fail(
    `the remote list field ${JSON.stringify(field)} is not wrapped in tmux's ` +
      `own quoting. The separator is a space, so a value holding a space would ` +
      `become two fields and the whole row would be dropped.`
  );
}
{
  const freeForm = (data.remoteListFreeForm ?? []).map(String);
  const firstFree = listFields.findIndex((one) => freeForm.includes(one));
  const tail = firstFree < 0 ? [] : listFields.slice(firstFree);
  if (firstFree < 0 || !tail.every((one) => freeForm.includes(one))) {
    fail(
      `the remote list format puts a fixed field after a free-form one: ` +
        `${JSON.stringify(listFields)}. With every field quoted that is no ` +
        `longer load bearing, and it is kept because a reader should not have ` +
        `to know about the quoting to see that the format is safe.`
    );
  }
}
if (String(data.remoteCreateFormat ?? '') !== '#{session_id}') {
  fail(
    `the remote create format is ${JSON.stringify(
      String(data.remoteCreateFormat ?? '')
    )} and it must ask for the immutable identifier and nothing else. One field ` +
      `means there is no separator to get wrong.`
  );
}

// ---------------------------------------------------------------------------
// 24. The node-pty containment rule
// ---------------------------------------------------------------------------
//
// Phase 69 found that reading one constant across this boundary put node-pty
// into the import graph of the manifest store, and `contract-inventory --check`
// crashed rather than diffed. This rung adds a remote attach, so it is exactly
// the rung that can undo that.

for (const hit of data.machinePtyMentions ?? []) {
  if (hit.file === data.ptyOwnerFile) continue;
  if (isDenyingComment(hit.text)) continue;
  fail(
    `${hit.file}:${hit.line} names node-pty and only ${String(
      data.ptyOwnerFile
    )} may. A second importer under src/main/machines/ puts a native module ` +
      `into the import graph of everything that reads a constant from there. ` +
      `The line reads: ${hit.text}`
  );
}
for (const hit of data.machineAttachImports ?? []) {
  fail(
    `${hit.file}:${hit.line} imports from src/main/attach/. The dependency runs ` +
      `the other way: attach reads the machine context, and nothing under ` +
      `machines may reach back. The line reads: ${hit.text}`
  );
}
{
  const planImports = (data.attachPlanSource ?? []).map(String);
  const ALLOWED_PLAN_IMPORTS = [
    '../machines/context',
    '../machines/ssh',
    '../restore/command',
    'node:path'
  ];
  for (const line of planImports) {
    const match = /'([^']+)'/.exec(line);
    if (match === null) continue;
    if (ALLOWED_PLAN_IMPORTS.includes(match[1])) continue;
    fail(
      `src/main/attach/attach-plan.ts imports ${JSON.stringify(
        match[1]
      )}, which is not on its allowed list. The pure composer must start ` +
        `nothing and load no native module, because it is the file a reviewer ` +
        `reads to learn what Tortie sends to another machine.`
    );
  }
}
{
  const ptyOwners = (data.attachPtyMentions ?? [])
    .filter((hit) => !isDenyingComment(hit.text))
    .map((hit) => hit.file);
  const unique = [...new Set(ptyOwners)];
  const allowed = ['src/main/attach/attach-host.ts'];
  for (const file of unique) {
    if (allowed.includes(file)) continue;
    fail(
      `${file} names node-pty and only ${allowed.join(
        ', '
      )} may under src/main/attach/. The composer and the host are separate so ` +
        `the terminal binding has exactly one home.`
    );
  }
}

// ---------------------------------------------------------------------------
// 25. The status truth table, against research 51 section 4.4
// ---------------------------------------------------------------------------
//
// The expected table is WRITTEN OUT HERE rather than imported, on purpose, for
// the same reason the local golden argv is: importing the implementation and
// comparing it against itself would pass whatever the implementation did. This
// is the transcription of research 51 section 4.4, and a reader compares these
// six rows against that section line by line.
//
// The one rule under all six: a machine Tortie cannot see produces `unknown`.
// It never produces `restorable`, and it never produces `exited`. "The link
// failed" and "a completed list did not report that session" are different
// facts, and reading the first as the second offers Restore over an agent that
// is still working.

const TRUTH_AT_RESEARCH_51 = [
  { event: 'listed', rows: 'per-row', mayFlipRestorable: false, evidence: 'reconcile pass at' },
  { event: 'absent', rows: 'restorable', mayFlipRestorable: true, evidence: 'absent from the pass at' },
  { event: 'transport-lost', rows: 'unknown', mayFlipRestorable: false, evidence: 'transport timed-out at' },
  { event: 'woke', rows: 'unknown', mayFlipRestorable: false, evidence: 'power event at' },
  { event: 'no-server', rows: 'restorable', mayFlipRestorable: true, evidence: 'no server on a reachable machine at' },
  { event: 'control-exit', rows: 'per-row', mayFlipRestorable: false, evidence: 'control event at' }
];

const truthRows = data.truthRows ?? [];
const truthVerdicts = [];

if (truthRows.length !== TRUTH_AT_RESEARCH_51.length) {
  fail(
    `the status truth table has ${String(truthRows.length)} arm(s) and research ` +
      `51 section 4.4 has ${String(TRUTH_AT_RESEARCH_51.length)}. An arm added ` +
      `without a row here is an arm nobody compared against the research.`
  );
}

for (const want of TRUTH_AT_RESEARCH_51) {
  const got = truthRows.find((row) => row.event === want.event) ?? null;
  if (got === null) {
    fail(
      `the status truth table has no arm for "${want.event}", which research 51 ` +
        `section 4.4 lists.`
    );
    continue;
  }
  const problems = [];
  if (got.rows !== want.rows) {
    problems.push(`rows ${JSON.stringify(got.rows)} rather than ${JSON.stringify(want.rows)}`);
  }
  if (got.mayFlipRestorable !== want.mayFlipRestorable) {
    problems.push(
      `mayFlipRestorable ${String(got.mayFlipRestorable)} rather than ` +
        `${String(want.mayFlipRestorable)}`
    );
  }
  if (!String(got.evidence).startsWith(want.evidence)) {
    problems.push(
      `evidence ${JSON.stringify(got.evidence)} rather than one beginning ` +
        `${JSON.stringify(want.evidence)}`
    );
  }
  if (!String(got.evidence).includes(String(data.truthAt))) {
    problems.push('evidence carrying no instant, so a log line cannot be placed in time');
  }
  // PHASE 72. Two arms now offer restore, and they are exactly the two that
  // `mayFlipRestorable` names. The rule is one sentence: a session may be
  // offered for restore only when the machine ANSWERED and the answer did not
  // hold it. An arm that offers restore on any other evidence is offering to
  // start a second agent on a conversation that already has one, so the two
  // sets are compared here rather than read.
  if (got.restoreOffered !== want.mayFlipRestorable) {
    problems.push(
      `restoreOffered ${String(got.restoreOffered)} for an arm whose ` +
        `mayFlipRestorable is ${String(want.mayFlipRestorable)}. Restore is ` +
        `offered on exactly the arms where a machine answered and its answer ` +
        `did not hold the session.`
    );
  }
  if (got.restoreOffered === true && got.reason !== null) {
    problems.push(
      'an arm that offers restore also carries a sentence saying why it does ' +
        'not, so a surface could draw both'
    );
  }
  if (got.restoreOffered === false) {
    if (typeof got.reason !== 'string' || got.reason.length < 20) {
      problems.push('no sentence saying why restore is not offered');
    }
    if (
      String(got.reason ?? '').includes('—') ||
      String(got.reason ?? '').includes('–')
    ) {
      problems.push('a dash the writing rules refuse');
    }
  }
  if (problems.length > 0) {
    fail(`the "${want.event}" arm of the status truth table: ${problems.join('; ')}.`);
  }
  truthVerdicts.push({
    event: want.event,
    rows: got.rows,
    restorable: got.mayFlipRestorable ? 'yes' : 'no',
    verdict: problems.length === 0 ? 'pass' : 'FAIL'
  });
}

// The two halves have to agree: every arm that WRITES restorable is an arm the
// guard admits. A later edit that gave a lost link the power to write a
// confirmed death would have to break both to get past this.
for (const row of truthRows) {
  const writes = row.rows === 'restorable';
  if (writes === row.mayFlipRestorable) continue;
  fail(
    `the "${String(row.event)}" arm writes ${JSON.stringify(row.rows)} and ` +
      `mayFlipRestorable answers ${String(row.mayFlipRestorable)}. The guard and ` +
      `the table are the same rule and they disagree.`
  );
}

// No arm may produce a status that means the session is asking for a person.
// Status semantics do not move: `needs_input` is produced by an oracle reading
// local disk, and a fact about a machine is never that.
for (const row of truthRows) {
  if (row.rows !== 'needs_input') continue;
  fail(
    `the "${String(row.event)}" arm produces needs_input. A machine level fact ` +
      `is never a session behaviour status.`
  );
}

// The module that holds the table has to stay a leaf. It is the file a reviewer
// reads to learn what Tortie believes about a machine it cannot see, and a
// tmux, SQLite or filesystem import in it would mean the answer depends on
// something the reviewer cannot see from the page.
{
  // PHASE 72 ADDED ONE NAME TO THIS LIST. The case table's sentences are copy,
  // and every sentence about a machine is written once in `./remote-copy.ts` so
  // one audit can read them all. That module imports nothing itself, so the
  // rule this list exists for is unchanged: the verdict is still decidable from
  // the event alone, with no tmux, no SQLite, no filesystem and no timer.
  const ALLOWED_TRUTH_IMPORTS = ['@shared/types', './remote-copy'];
  for (const line of (data.truthImports ?? []).map(String)) {
    const match = /'([^']+)'/.exec(line);
    if (match === null) continue;
    if (ALLOWED_TRUTH_IMPORTS.includes(match[1])) continue;
    fail(
      `src/main/machines/status-truth.ts imports ${JSON.stringify(
        match[1]
      )}, which is not on its allowed list. The case table must be decidable ` +
        `from the event alone: no tmux, no SQLite, no filesystem and no timer.`
    );
  }
}

// ---------------------------------------------------------------------------
// 26. Phase 72. The gate that decides whether Restore is offered
// ---------------------------------------------------------------------------
//
// Pressing Restore when the answer should have been no is how one conversation
// comes to have two agents on it. The gate is pure, so the probe drives it from
// a baseline where every condition holds, turning one condition off at a time,
// and what is checked here is which arm each of those reaches.
//
// The expected arms are written out HERE rather than imported, for the same
// reason the case table above is: importing the implementation and comparing it
// against itself would pass whatever the implementation did.

const GATE_AT_SPEC = [
  { name: 'everything holds', offered: true, refusal: null },
  { name: 'the machine was removed', offered: false, refusal: 'forgotten' },
  { name: 'the row belongs to another machine', offered: false, refusal: 'wrong-machine' },
  { name: 'nobody signed in to it in this run', offered: false, refusal: 'not-ready' },
  { name: 'neither route to the machine answered', offered: false, refusal: 'no-route' },
  { name: 'that machine’s own session server has died', offered: true, refusal: null },
  { name: 'no list has completed yet', offered: false, refusal: 'unseen' },
  { name: 'the machine is not answering now', offered: false, refusal: 'unseen' },
  { name: 'the machine still lists the session', offered: false, refusal: 'running' },
  { name: 'the row reads unknown', offered: false, refusal: 'unseen' },
  { name: 'the row reads unknown and every condition holds', offered: false, refusal: 'unseen' },
  { name: 'the row is running', offered: false, refusal: 'running' },
  // PHASE 117. Four inputs for the third arm, and the last three are the
  // ones that decide where it may sit. A row whose create was never confirmed
  // ALWAYS reads `unknown`, because `remoteRecordStatus` gives it that status,
  // and the gate is asked about it before any list has completed and before
  // anybody has signed in to the machine. An arm placed below `not-ready`,
  // below `no-route` or below `unseen` never fires for the case it was written
  // for, and the person reads a sentence that does not name the risk of a
  // second agent on one conversation.
  { name: 'the create was never confirmed', offered: false, refusal: 'unconfirmed' },
  {
    name: 'the create was never confirmed and the row reads unknown',
    offered: false,
    refusal: 'unconfirmed'
  },
  {
    name: 'the create was never confirmed and no list has completed yet',
    offered: false,
    refusal: 'unconfirmed'
  },
  {
    name: 'the create was never confirmed and nobody signed in to it',
    offered: false,
    refusal: 'unconfirmed'
  }
];

// PHASE 117 PUT `unconfirmed` THIRD, and the position is the rule rather than a
// preference. Arms one and two are facts about the ROW, being a machine the
// person removed and a row that belongs to somewhere else, and this is the
// third and most consequential row fact: Tortie cannot say whether the session
// is running, so bringing it back could start a second agent on one
// conversation. Every arm below it is a fact about the LINK, and a link
// sentence sends the person to fix something that will not settle this row.
const REFUSAL_ORDER = [
  'forgotten',
  'wrong-machine',
  'unconfirmed',
  'not-ready',
  'no-route',
  'unseen',
  'running'
];

const gateRows = data.gateRows ?? [];
const gateVerdicts = [];

if (gateRows.length !== GATE_AT_SPEC.length) {
  fail(
    `the restore gate was driven over ${String(gateRows.length)} input(s) and ` +
      `${String(GATE_AT_SPEC.length)} are named here. An input added without a ` +
      `row here is an input nobody compared against the specification.`
  );
}

for (const want of GATE_AT_SPEC) {
  const got = gateRows.find((row) => row.name === want.name) ?? null;
  if (got === null) {
    fail(`the restore gate was not driven with "${want.name}"`);
    continue;
  }
  const problems = [];
  if (got.offered !== want.offered) {
    problems.push(
      `offered ${String(got.offered)} rather than ${String(want.offered)}`
    );
  }
  if ((got.refusal ?? null) !== want.refusal) {
    problems.push(
      `refusal ${JSON.stringify(got.refusal)} rather than ` +
        `${JSON.stringify(want.refusal)}`
    );
  }
  if (want.offered === false) {
    if (typeof got.reason !== 'string' || got.reason.length < 20) {
      problems.push('no sentence a person could read');
    }
    if (String(got.reason ?? '').includes('—') || String(got.reason ?? '').includes('–')) {
      problems.push('a dash the writing rules refuse');
    }
  } else if (String(got.reason ?? '') !== '') {
    problems.push('an offered verdict carries a refusal sentence as well');
  }
  if (problems.length > 0) {
    fail(`the restore gate with "${want.name}": ${problems.join('; ')}.`);
  }
  gateVerdicts.push({
    input: want.name,
    offered: got.offered ? 'YES' : 'no',
    refusal: got.refusal ?? '',
    verdict: problems.length === 0 ? 'pass' : 'FAIL'
  });
}

// A row that reads `unknown` can never be offered, whatever else is true. It is
// asserted over every input rather than over the two that name it, because the
// status is the one fact a surface shows and a person reads.
for (const row of gateRows) {
  if (row.rowStatus !== 'unknown' || row.offered !== true) continue;
  fail(
    `the restore gate offered a row reading unknown, with "${String(row.name)}". ` +
      `A machine Tortie cannot see says nothing about the session, so there is ` +
      `nothing there to bring back.`
  );
}

// The declared order and the order the arms actually fire in are the same rule,
// and a person reads the FIRST one that is true. A declared order that no
// longer matches the code means the sentence a person reads is not the one the
// author chose.
{
  const declared = (data.gateRefusals ?? []).map(String);
  if (JSON.stringify(declared) !== JSON.stringify(REFUSAL_ORDER)) {
    fail(
      `the restore gate declares its arms in the order ${declared.join(', ')} ` +
        `and the specification's order is ${REFUSAL_ORDER.join(', ')}. The ` +
        `first true arm is the sentence a person reads.`
    );
  }
}

// The gate has to be decidable from its facts alone. A tmux, SQLite or
// filesystem import in it would mean the answer depends on something a reviewer
// cannot see from the page.
{
  const ALLOWED_GATE_IMPORTS = ['@shared/types', './remote-copy'];
  for (const line of (data.gateImports ?? []).map(String)) {
    const match = /'([^']+)'/.exec(line);
    if (match === null) continue;
    if (ALLOWED_GATE_IMPORTS.includes(match[1])) continue;
    fail(
      `src/main/machines/restore-gate.ts imports ${JSON.stringify(
        match[1]
      )}, which is not on its allowed list. The verdict must be decidable from ` +
        `the facts alone: no tmux, no SQLite, no filesystem and no timer.`
    );
  }
}

// ---------------------------------------------------------------------------
// 27. Phase 72. The ten row fault matrix still has ten rows
// ---------------------------------------------------------------------------
//
// The matrix is the gate on remote restore. A matrix that quietly lost a row
// would still print PASS over the rows it kept, and nothing else in the
// repository would notice. This costs a text scan.

{
  const appRows = (data.matrixAppRows ?? []).map(String).sort();
  const supervisorRows = (data.matrixSupervisorRows ?? []).map(String).sort();
  if (appRows.length !== 10) {
    fail(
      `src/main/harness/remote-matrix.ts produces ${String(
        appRows.length
      )} row(s) and research 28 section 6.3 has 10.`
    );
  }
  if (JSON.stringify(appRows) !== JSON.stringify(supervisorRows)) {
    fail(
      `the two halves of the fault matrix name different rows. The app half ` +
        `has ${appRows.join(', ')} and build/remote-matrix.mjs grades ` +
        `${supervisorRows.join(', ')}. A row with no grader passes by not being ` +
        `looked at.`
    );
  }
  if (data.matrixModeRegistered !== true) {
    fail(
      `src/main/harness/index.ts does not dispatch the remote-matrix mode, so ` +
        `nothing can start the matrix at all.`
    );
  }
}

// ---------------------------------------------------------------------------
// 28 to 34. Phase 79.1. Tortie makes the key and puts it on the machine
// ---------------------------------------------------------------------------
//
// Installing a key is a second act and it gets a second agreement. The machine
// execution hash did NOT gain a field for it, so conditions 1, 2 and 7 above
// still hold that set at four and every machine the operator already confirmed
// still reads `confirmed`. What is checked here is the other half of that
// choice: the install has its own hash over the facts its own sheet shows, the
// two hashes are never one value, and nothing a person or an agent typed can
// reach the other machine's shell.

const keyVerdicts = [];
const key = data.keyInstall ?? {};

{
  // 28. The install agreement, and what it is bound to.
  if (typeof key.base !== 'string' || key.base.length !== 64) {
    fail(
      `the key install sheet hashed to ${JSON.stringify(key.base)}. There is ` +
        `nothing for a person's agreement to bind to, so the install would run ` +
        `on whatever the renderer sent.`
    );
  }
  if (key.sameAgain !== key.base) {
    fail('hashing the same key install twice gave two answers. No agreement would hold.');
  }
  if (key.base === key.machineHash) {
    fail(
      'the key install hash and the machine execution hash are the same value. ' +
        'One agreement would cover two different acts, and the sheet a person ' +
        'read for one would confirm the other.'
    );
  }
  for (const row of key.fields ?? []) {
    const moved = row.changedHash !== key.base;
    const unsetMoved = row.unsetHash === null || row.unsetHash !== key.base;
    if (!moved) {
      fail(
        `changing ${row.field} left the key install hash unchanged, so a sheet ` +
          `read for one machine, one account or one key file would install on ` +
          `another.`
      );
    }
    if (!unsetMoved) {
      fail(
        `unsetting ${row.field} left the key install hash unchanged. Removing a ` +
          `value changes where the key lands exactly as much as replacing it does.`
      );
    }
    keyVerdicts.push({
      field: row.field,
      moves: moved && unsetMoved ? 'yes' : 'NO',
      verdict: moved && unsetMoved ? 'pass' : 'FAIL'
    });
  }
  if (!key.canonicalCarriesRemotePath) {
    fail(
      `the key install hash text does not carry the file it writes on the other ` +
        `machine, ${String(key.remoteFilePath)}. That path is the single most ` +
        `important fact on the sheet, so it has to be inside the hash and not ` +
        `beside it.`
    );
  }
  if (!key.canonicalCarriesLocalKeyPath) {
    fail(
      'the key install hash text does not carry the local path of the private ' +
        'half. A person is told where the key stays, so that is a fact they are ' +
        'agreeing to.'
    );
  }
  if (!key.canonicalCarriesPrefix) {
    fail(
      'the key install hash text does not carry the record prefix, so a machine ' +
        'and a configured agent with the same bare id would hash against the ' +
        'same id entry.'
    );
  }
  if (key.canonicalCarriesProgramPath) {
    fail(
      'the key install hash text carries the remote program path. It is not in ' +
        'this hash on purpose: a machine that has never authenticated has no ' +
        'program path, and that is the exact machine this surface exists for.'
    );
  }
  if (key.canonicalCarriesLabel || key.canonicalCarriesColor) {
    fail(
      'the key install hash text carries a presentation field, so renaming a ' +
        'machine would ask a person to agree again to an install that did not move.'
    );
  }
  keyVerdicts.push({
    field: 'remote file path',
    moves: key.canonicalCarriesRemotePath ? 'yes' : 'NO',
    verdict: key.canonicalCarriesRemotePath ? 'pass' : 'FAIL'
  });
  keyVerdicts.push({
    field: 'remoteTmuxPath',
    moves: key.canonicalCarriesProgramPath ? 'YES' : 'no',
    verdict: key.canonicalCarriesProgramPath ? 'FAIL' : 'pass'
  });
}

{
  // 29. The install argv.
  const argv = (key.argv ?? []).map(String);
  const REQUIRED = [
    'BatchMode=no',
    'StrictHostKeyChecking=yes',
    'NumberOfPasswordPrompts=1',
    'PubkeyAuthentication=no',
    'IdentitiesOnly=yes'
  ];
  const WHY = {
    'BatchMode=no':
      'the person cannot be asked for the password at all, so the install can ' +
      'never happen',
    'StrictHostKeyChecking=yes':
      'the install could make first contact with an unknown machine, and first ' +
      'contact belongs to the one visible test where a person can read the question',
    'NumberOfPasswordPrompts=1':
      'the client would keep asking after a wrong password, which is the silent ' +
      'retry this phase refuses',
    'PubkeyAuthentication=no':
      'the install could quietly succeed on some other credential, which would ' +
      'make the sentence on the screen about using a password untrue',
    'IdentitiesOnly=yes':
      "Tortie would offer the person's own identities to a machine on this path"
  };
  for (const option of REQUIRED) {
    if (argv.includes(option)) continue;
    fail(`the key install argv does not carry ${option}. Without it ${WHY[option]}.`);
  }
  if (argv.includes('BatchMode=yes')) {
    fail(
      'the key install argv carries BatchMode=yes, which would stop the person ' +
        'answering the one prompt the whole flow depends on.'
    );
  }
  if (argv.includes('StrictHostKeyChecking=ask') || argv.includes('StrictHostKeyChecking=no')) {
    fail(
      'the key install argv weakens the host key check. An install must never ' +
        'meet a machine for the first time, because it would put a question on a ' +
        'surface with no answer field.'
    );
  }
  const keyKnownHosts = argv.filter((a) => a.startsWith(`${data.knownHostsOption}=`));
  const value = String(keyKnownHosts[0] ?? '');
  const tortieFirst = value.indexOf(data.hostKeys.tortie);
  const userSecond = value.indexOf(data.hostKeys.user);
  if (keyKnownHosts.length !== 1) {
    fail(
      `the key install argv names ${keyKnownHosts.length} record file option(s) ` +
        `and it must name exactly one. With none the client picks the file in the ` +
        `person's home folder and writes into it.`
    );
  } else if (tortieFirst < 0 || userSecond < 0) {
    fail(
      'the key install argv does not name both identity record files. Tortie ' +
        "owns the first one, and the person's own is read so a machine they have " +
        'known for years still raises the alarm if its identity changed.'
    );
  } else if (tortieFirst > userSecond) {
    fail(
      "the key install argv names the person's own record file before the file " +
        'Tortie owns. The client adds a new key to the first file in the list.'
    );
  }
  if (
    !value.includes(`"${data.hostKeys.tortie}"`) ||
    !value.includes(`"${data.hostKeys.user}"`)
  ) {
    fail(
      'a path in the key install record file option is unquoted. The client ' +
        "reads that value as a list separated by spaces, and Tortie's own " +
        'directory has a space in its name on every Mac.'
    );
  }
}

{
  // 30. One quoting call, over a list, and the key travels as an argument.
  const script = String(key.script ?? '');
  for (const forbidden of ['`', '$(', '${']) {
    if (!script.includes(forbidden)) continue;
    fail(
      `the remote script carries ${JSON.stringify(forbidden)}. The script is a ` +
        `constant with no interpolation of any kind, and every one of those is a ` +
        `way for a value to become script text on the other machine.`
    );
  }
  if (key.command !== key.commandRecomposed) {
    fail(
      `the remote command is not the output of one shellQuoteArgv call over an ` +
        `argv array.\n      composed    ${JSON.stringify(key.command)}\n` +
        `      recomposed  ${JSON.stringify(key.commandRecomposed)}`
    );
  }
  if (key.scriptCarriesKey) {
    fail(
      'the public key is inside the script text. It must reach the other ' +
        "machine's shell as a positional argument and never as script."
    );
  }
  if (key.commandKeyOccurrences !== 1) {
    fail(
      `the public key appears ${String(key.commandKeyOccurrences)} time(s) in ` +
        `the remote command and it must appear exactly once, as the last argument.`
    );
  }
  if (!key.commandEndsWithQuotedKey) {
    fail(
      'the remote command does not end with the quoted public key, so the key is ' +
        'not the last argv element. Anywhere else in the command is a place the ' +
        "other machine's shell reads it."
    );
  }
}

{
  // 31. Append, never overwrite, and it is a property of the text.
  const script = String(key.script ?? '');
  const withoutAppend = script.split('>>').join('');
  if (withoutAppend.includes('>')) {
    fail(
      `the remote script carries a > that is not part of a >>. The promise never ` +
        `to overwrite an existing authorized_keys is a property of this text, not ` +
        `of a guard around it.`
    );
  }
  const appends = (script.match(/>>/g) ?? []).length;
  if (appends !== 1) {
    fail(
      `the remote script appends at ${String(appends)} place(s) and it must ` +
        `append at exactly one.`
    );
  }
  for (const program of ['truncate', 'tee', 'dd ']) {
    if (!script.includes(program)) continue;
    fail(
      `the remote script names ${program.trim()}, which can replace a file the ` +
        `person already had.`
    );
  }
  if (!script.includes('authorized_keys')) {
    fail('the remote script does not name authorized_keys, so it writes somewhere else.');
  } else {
    const assigned = /(\w+)="\$\w+\/authorized_keys"/.exec(script);
    const target = assigned === null ? null : `>> "$${assigned[1]}"`;
    if (target === null) {
      fail(
        'the remote script does not assign the authorized_keys path to a shell ' +
          'variable, so the gate cannot tell what the append is aimed at.'
      );
    } else if (!script.includes(target)) {
      fail(
        `the remote script appends somewhere other than ${target}. The one append ` +
          `has to be aimed at the file the script named.`
      );
    }
  }
}

{
  // 32. A line that is not one Tortie made produces no argv at all.
  const rows = key.hostileLines ?? [];
  if (rows.length < 5) {
    fail(
      `${String(rows.length)} hostile public key line(s) were tried and the gate ` +
        `wants at least five. This is the check that a value reaching the other ` +
        `machine has to be a line Tortie itself made.`
    );
  }
  for (const row of rows) {
    if (row.threw && row.argvLength === 0) continue;
    fail(
      `a public key line ending ${JSON.stringify(row.sample)} produced an argv ` +
        `of ${String(row.argvLength)} element(s). A line Tortie did not make must ` +
        `be refused before any array exists.`
    );
  }
}

{
  // 33. The private half never goes near the person's own key folder.
  const offending = (key.materialSource ?? []).filter((row) => {
    if (!/homedir|\.ssh|~/.test(String(row.text))) return false;
    return !isDenyingComment(String(row.text));
  });
  for (const row of offending) {
    fail(
      `src/main/machines/key-material.ts:${String(row.line)} names the folder the ` +
        `person keeps their own keys in. Tortie never reads it, never writes it ` +
        `and never copies a key out of it. The line reads: ${row.text}`
    );
  }
  const keyDir = String(key.keyDir ?? '');
  const recordDir = String(key.recordDir ?? '');
  if (keyDir === '' || !keyDir.startsWith(`${recordDir}/`)) {
    fail(
      `the key directory is ${JSON.stringify(keyDir)} and it must sit inside the ` +
        `machine record directory ${JSON.stringify(recordDir)}.`
    );
  }
  const leaves = new Set();
  for (const row of key.hostilePaths ?? []) {
    const path = String(row.path);
    if (!path.startsWith(`${keyDir}/`)) {
      fail(
        `a machine id composed the key path ${JSON.stringify(path)}, which is ` +
          `outside ${JSON.stringify(keyDir)}. A machine id comes from a file an ` +
          `agent process can write, so a path that can leave that directory is a ` +
          `write anywhere on this Mac.`
      );
      continue;
    }
    const leaf = path.slice(keyDir.length + 1);
    if (!/^machine-[0-9a-f]{12}$/.test(leaf)) {
      fail(
        `a machine id composed the file name ${JSON.stringify(leaf)}. The name is ` +
          `a hash so that no character of an id can reach a path or the other machine.`
      );
    }
    if (!/^tortie-[0-9a-f]{12}$/.test(String(row.comment))) {
      fail(
        `a machine id composed the key comment ${JSON.stringify(row.comment)}. ` +
          `The comment crosses to the other machine, so it carries nothing a ` +
          `person or an agent typed.`
      );
    }
    leaves.add(leaf);
  }
  const tried = (key.hostilePaths ?? []).length;
  if (tried < 12) {
    fail(
      `${String(tried)} hostile machine id(s) were tried against the key path and ` +
        `the gate wants at least twelve.`
    );
  }
  if (leaves.size !== tried) {
    fail(
      `${String(tried)} machine ids produced ${String(leaves.size)} file name(s). ` +
        `Two machines sharing one key file means removing one machine cannot ` +
        `revoke anything.`
    );
  }
}

{
  // 34. Nothing on the install path can record what the person typed.
  const FORBIDDEN = [
    { needle: 'manifest', why: 'the durable record every session restores from' },
    { needle: 'confirm-record', why: 'the sealed record of what a person agreed to run' }
  ];
  for (const [file, specifiers] of Object.entries(key.imports ?? {})) {
    for (const specifier of specifiers.map(String)) {
      for (const row of FORBIDDEN) {
        if (!specifier.includes(row.needle)) continue;
        fail(
          `${file} imports ${JSON.stringify(specifier)}, which is ${row.why}. The ` +
            `password a person types crosses one call and is kept nowhere, and the ` +
            `way that is true is that nothing on this path can write it down.`
        );
      }
    }
  }
  for (const file of key.namesSafeStorage ?? []) {
    fail(
      `${String(file)} names safeStorage. The password for a machine is never put ` +
        `in the OS keystore, and a path that cannot name the keystore cannot put ` +
        `it there by accident later.`
    );
  }
}

// ---------------------------------------------------------------------------
// 41 to 45. The version a person accepted for one machine (Phase 83)
// ---------------------------------------------------------------------------

/**
 * The hash of the gate's own base machine, with no accepted version.
 *
 * TAKEN FROM THIS GATE ON 2026-08-18, on the commit before Phase 83 changed
 * anything, by running `build/machines-conformance-probe.mts` and reading its
 * `base`. It is hard coded here on purpose. Phase 83 added a fifth field to the
 * machine hash, and the one property that keeps every machine a person has
 * already confirmed confirmed is that a row carrying no acceptance hashes to
 * exactly what it hashed to before. A pinned hex is the only way to check that,
 * because every other value in this gate is computed by the same code that
 * would be wrong.
 *
 * If this number ever has to move, every machine every person confirmed is
 * being asked again, and that is a decision rather than a rebase.
 */
const UNACCEPTED_HASH_2026_08_18 =
  'dbd8aa39c1dd0154b556593a2a4ef56e2471afd575d98f3f8431abe20c445d46';

const accepted = data.acceptedVersion ?? null;
const acceptVerdicts = [];

if (accepted === null) {
  fail(
    'the probe printed nothing about the accepted version field, so conditions ' +
      '41 to 43 checked nothing at all.'
  );
} else {
  // 41. The hash moves for the fifth field, in both directions.
  const movesWhenSet = accepted.accepted !== accepted.unaccepted;
  const movesBetweenVersions = accepted.accepted !== accepted.acceptedOther;
  const movesWhenCleared = accepted.backToUnset !== accepted.accepted;
  if (!movesWhenSet) {
    fail(
      'accepting a version left the confirm hash unchanged. A person would be ' +
        'able to make Tortie start work on a version nobody measured without ' +
        'the sheet ever moving.'
    );
  }
  if (!movesBetweenVersions) {
    fail(
      'two different accepted versions hashed to the same value, so an ' +
        'acceptance of one version would carry to another.'
    );
  }
  if (!movesWhenCleared) {
    fail(
      'withdrawing an accepted version left the confirm hash unchanged. ' +
        'Removing a value changes what runs exactly as much as replacing it.'
    );
  }
  acceptVerdicts.push({
    field: 'acceptedTmuxVersion',
    kind: 'execution',
    moves: movesWhenSet && movesBetweenVersions && movesWhenCleared ? 'yes' : 'NO',
    verdict:
      movesWhenSet && movesBetweenVersions && movesWhenCleared ? 'pass' : 'FAIL'
  });

  // 42. A machine nobody accepted a version for is not asked again.
  if (accepted.unaccepted !== UNACCEPTED_HASH_2026_08_18) {
    fail(
      `a machine with no accepted version now hashes to ${String(
        accepted.unaccepted
      )} and it hashed to ${UNACCEPTED_HASH_2026_08_18} before Phase 83. Every ` +
        'machine every person confirmed would be asked to confirm it again, ' +
        'and asking again for a change that cannot affect them is how a person ' +
        'is trained to click through the sheet that matters.'
    );
  }
  if (accepted.backToUnset !== UNACCEPTED_HASH_2026_08_18) {
    fail(
      'a row whose accepted version was withdrawn does not hash back to what ' +
        'it hashed to before the acceptance, so withdrawing would leave the ' +
        'machine permanently unconfirmed.'
    );
  }
  if (accepted.unacceptedCanonicalCarriesKey) {
    fail(
      'the hash text of a row with no accepted version carries the key ' +
        'anyway, which is the same hole stated above.'
    );
  }
  if (!accepted.canonicalCarriesVersion) {
    fail(
      'the hash text of a row WITH an accepted version does not carry the ' +
        'version, so the acceptance is not covered by the hash at all.'
    );
  }
  const sheetSaysIt = (accepted.sheetLines ?? []).some((line) =>
    String(line).includes('3.9a')
  );
  if (!sheetSaysIt) {
    fail(
      'the sheet a person reads does not name the version they would be ' +
        'accepting, so the lines and the hash do not say the same thing.'
    );
  }
}

// 43. The declared list is six, and the four Phase 68 fields still stand alone.
const declaredFields = [...(data.executionFields ?? [])];
if (declaredFields.length !== 6) {
  fail(
    `MACHINE_EXECUTION_FIELDS lists ${String(declaredFields.length)} field(s) ` +
      'and Phase 101 holds it at six.'
  );
}
if (!declaredFields.includes('writeRoot')) {
  fail(
    'MACHINE_EXECUTION_FIELDS does not carry writeRoot, so the field that ' +
      'decides which files on that machine Tortie may replace is not declared ' +
      'as one that decides what runs.'
  );
}
if (!declaredFields.includes('acceptedTmuxVersion')) {
  fail(
    'MACHINE_EXECUTION_FIELDS does not carry acceptedTmuxVersion, so the field ' +
      'that decides whether Tortie starts work on an unmeasured version is not ' +
      'declared as one that decides what runs.'
  );
}
// The four Phase 68 keys are everything the declared list holds MINUS every key
// the hash text appends. It was written as one named exclusion until Phase 101,
// which would have left `writeRoot` in this set and made the check assert the
// opposite of what it exists for.
const appendedFields = [...(data.writeRootFacts?.appendedFields ?? [])];
if (appendedFields.length === 0) {
  fail(
    'the probe printed no list of appended execution fields, so condition 43 ' +
      'has nothing to subtract and is checking a set it made up.'
  );
}
const phase68Keys = declaredFields
  .filter((field) => !appendedFields.includes(field))
  .sort();
if ([...(data.hashedKeys ?? [])].sort().join('|') !== phase68Keys.join('|')) {
  fail(
    'the key set the hash covers for a row with NO accepted version is ' +
      `${(data.hashedKeys ?? []).join(', ')} rather than the four Phase 68 ` +
      `fields ${phase68Keys.join(', ')}. That is the property that keeps every ` +
      'already confirmed machine confirmed.'
  );
}

// 44. An acceptance is for the exec plane and reaches no other one.
const reach = data.acceptanceReach ?? null;
if (reach === null) {
  fail('the probe printed nothing about where an acceptance reaches.');
} else {
  if (reach.exec !== 'accepted') {
    fail(
      `the exec gate answered ${String(reach.exec)} for a version a person ` +
        'accepted. The whole surface exists to make that answer accepted.'
    );
  }
  if (reach.control !== 'unmeasured') {
    fail(
      `the control gate answered ${String(reach.control)} for a version that ` +
        'was accepted for the exec plane only. An acceptance says nothing ' +
        'about the wire protocol, and the one measured failure in this tree is ' +
        'a control mode hang.'
    );
  }
  if (reach.execWithoutAcceptance !== 'unmeasured') {
    fail(
      'the exec gate allowed a version nobody measured and nobody accepted.'
    );
  }
  if (reach.unreadableWithAcceptance !== 'unreadable') {
    fail(
      'an acceptance carried a version nobody could read. There is nothing for ' +
        'an acceptance to bind to when the machine named no version.'
    );
  }
  if (reach.measuredBeatsAccepted !== 'measured') {
    fail(
      'a measured version answered as accepted rather than as measured, so a ' +
        "version that later earns a measurement would still be carried by a " +
        "person's acceptance."
    );
  }
}

// ---------------------------------------------------------------------------
// The tables, printed whatever the verdict, because the point is that a person
// can read them.
// ---------------------------------------------------------------------------

const pad = (value, width) => String(value).padEnd(width);

// PHASE 101, FIX ROUND. The sixth execution field belongs in the table a
// person reads. Condition 79 below checks it and prints nothing of its own, so
// until this block the closing line said the hash is bound to six fields while
// the table listed five. The verdict is computed here from the same probe
// facts condition 79 reads, and condition 79 is what fails the run.
const writeRootVerdicts = [];
{
  const w = data.writeRootFacts ?? null;
  if (w === null) {
    writeRootVerdicts.push({
      field: 'writeRoot',
      kind: 'execution',
      moves: 'unread',
      verdict: 'FAIL'
    });
  } else {
    const ok =
      w.set !== w.unset && w.set !== w.setOther && w.backToUnset !== w.set;
    writeRootVerdicts.push({
      field: 'writeRoot',
      kind: 'execution',
      moves: ok ? 'yes' : 'NO',
      verdict: ok ? 'pass' : 'FAIL'
    });
  }
}

process.stdout.write('\nfield                kind          hash moves  verdict\n');
process.stdout.write('-'.repeat(60) + '\n');
for (const row of [...fieldVerdicts, ...acceptVerdicts, ...writeRootVerdicts]) {
  process.stdout.write(
    `${pad(row.field, 20)} ${pad(row.kind, 13)} ${pad(row.moves, 11)} ${row.verdict}\n`
  );
}

// PHASE 103 FIX ROUND. Conditions 42 and 79b write nothing on a pass, so a
// reader could only ever paste the word PASS for the one number this gate is
// built around. The computed hex is printed here beside the pinned one, so the
// evidence for "no machine anybody already confirmed is asked again" is a pair
// of hex strings a person can compare rather than a claim.
process.stdout.write('\nthe unaccepted machine hash, computed here and pinned\n');
process.stdout.write('-'.repeat(100) + '\n');
process.stdout.write(
  `computed, no accepted version, no write root: ${String(
    (data.writeRootFacts ?? {}).unset ?? (data.acceptedVersion ?? {}).unaccepted
  )}\n`
);
process.stdout.write(`pinned UNACCEPTED_HASH_2026_08_18:            ${UNACCEPTED_HASH_2026_08_18}\n`);
process.stdout.write(
  `computed, that row after the folder was cleared:  ${String(
    (data.writeRootFacts ?? {}).backToUnset ?? 'not printed by the probe'
  )}\n`
);

process.stdout.write('\nclass               alarm  headline\n');
process.stdout.write('-'.repeat(100) + '\n');
for (const row of data.taxonomy) {
  process.stdout.write(
    `${pad(row.class, 19)} ${pad(row.alarm ? 'YES' : 'no', 6)} ${row.headline}\n`
  );
}

process.stdout.write('\ndropped whole                          field                       verdict\n');
process.stdout.write('-'.repeat(100) + '\n');
for (const row of dropVerdicts) {
  process.stdout.write(`${pad(row.name, 38)} ${pad(row.field, 27)} ${row.verdict}\n`);
}

process.stdout.write(
  `\nthe record key is ${data.recordKey}, and the agent gate's key for the same bare id ` +
    `is ${data.id}.\n`
);
process.stdout.write(
  `the hash covered ${data.hashedKeys.join(', ')}, plus the prefixed id, and nothing else.\n`
);
process.stdout.write(
  `${data.scannedFiles.length} production files under src/main/machines/ were scanned. ` +
    `.ssh/config: ${data.sshConfigMentions.length} mention(s).\n`
);
process.stdout.write(`BatchMode=no call sites: ${noSites.length}.\n`);
process.stdout.write(
  `a machine's identity is recorded in ${data.hostKeys.tortie}, which is named first ` +
    `and is the only file the client adds a key to. ${data.hostKeys.user} is named ` +
    `second and is read, never written.\n`
);

// ---------------------------------------------------------------------------
// 35 to 40. Phase 73. The second door, and the twenty two scripts it may send
// ---------------------------------------------------------------------------
//
// THIS HEADER SAID SEVEN UNTIL PHASE 101, and it is written out rather than
// quietly fixed. It was seven when Phase 73 wrote it. The catalogue held
// nineteen before Phase 101 and it holds twenty two now. That is defect 6 of
// research 57 section 9. Phase 102 moved it by two WRITES rather than by a
// read, and `ALLOWED_WRITERS` moved with it.
//
// The exec plane carries tmux verbs and its ledger decides which. This door
// carries one of Tortie's own constant scripts on the far side's LOGIN SHELL,
// and a login shell runs anything. So the discipline here is stronger than the
// ledger's: the script is a compiled constant, the values reach the far side as
// positional parameters, and no script text is composed at run time.
//
// Every check below reads the text. None of them sends anything.

const scriptVerdicts = [];
const run = data.remoteRun ?? {};
const scripts = run.scripts ?? [];

/** Programs that can remove or replace something a person already had. */
const MUTATING_PROGRAMS = [
  'rm',
  'mv',
  'cp',
  'mkdir',
  'touch',
  'chmod',
  'chown',
  'ln',
  'dd',
  'tee',
  'truncate'
];

/**
 * The git verbs ANY script in the catalogue may name. ALL FIVE READ AND NONE OF
 * THEM REACHES A SERVER, and that is what this list is.
 *
 * The name says "allowed" and the membership test is narrower than that. Every
 * member is a pure read of the object database, the index or the ref store, and
 * none of them contacts anything over a network. `READ_ONLY_GIT_VERBS` below is
 * built straight from this list and is what exempts a verb from carrying
 * `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=never`, which is only sound
 * because of that second property. A verb that reads but reaches a server does
 * not belong here.
 *
 * PHASE 98 ADDED `ls-files`. The remote search asks git which files are in the
 * folder and then reads them with the machine's own grep. Reading the index is
 * a read, it reaches no server, and it meets the same test the other three
 * meet. Phase 99, being Quick Open on a tab that lives on another machine,
 * needs the same verb and therefore needs no widening of its own.
 *
 * PHASE 106 ADDED `for-each-ref`, and it is the fifth. It reads the ref store
 * and it contacts nothing, so it meets the same test and takes the same
 * exemption. Research 57 section 5.5 proposed a fourth list named for read
 * verbs that touch no server. That list is this one, so this comment says what
 * the list is rather than starting a second one with the same members under a
 * better name. A rename of a safety list is its own round.
 *
 * PHASE 107 ADDED THREE, being `log`, `merge-base` and `rev-list`, and they are
 * the sixth, the seventh and the eighth. `log` walks the object database and
 * prints commits. `merge-base` reads two commits already in it and answers with
 * a third. `rev-list` walks the same database and prints commit names. None of
 * the three opens a network connection, none of them writes a ref, an index or
 * a working tree file, and none of them can be turned into a write by any flag
 * this catalogue passes. Research 57 section 5 priced the widening at four, and
 * it is three because `for-each-ref` joined this list in Phase 106 after that
 * research was written.
 */
const ALLOWED_GIT_VERBS = [
  'rev-parse',
  'status',
  'show',
  'ls-files',
  'for-each-ref',
  'log',
  'merge-base',
  'rev-list'
];

/** The eight members above, sorted, so three conditions read one list. */
const ALLOWED_GIT_VERBS_SORTED = [
  'for-each-ref',
  'log',
  'ls-files',
  'merge-base',
  'rev-list',
  'rev-parse',
  'show',
  'status'
];

/**
 * The extra git verbs each script id may name, and no other script may.
 *
 * PHASE 90.2 WIDENED THE LIST, once and on purpose, and bound the widening to
 * one script id. A verb allowed everywhere is a verb any future script can use.
 * `GIT_CLONE_VERBS` was that widening as a bare array.
 *
 * PHASE 103 TURNED IT INTO A MAP and added three, each bound to one id: `add`
 * in `git-stage` alone, and `restore` and `rm` in `git-unstage` alone.
 * `ALLOWED_GIT_VERBS` does NOT grow, because none of the three is a read of the
 * object database, the index or the ref store. `READ_ONLY_GIT_VERBS` is built
 * from `ALLOWED_GIT_VERBS`, so all three fall outside it and the first loop of
 * condition 49 demands `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=never` in
 * front of each one. Do not weaken that by adding them to the read set.
 *
 * PHASE 104 ADDED ONE, being `commit` in `git-commit` alone. It is one line
 * here because Phase 103 made this a map. `BOUND_GIT_VERBS` and both loops of
 * condition 49 pick it up with no further edit, and so does the `allowedVerbs`
 * list in condition 38. `ALLOWED_GIT_VERBS` does not grow, for the same reason:
 * a verb allowed everywhere is a verb any future script can use, and `commit`
 * is not a read.
 *
 * PHASE 229 ADDED ONE TO A READ, being `config` in `repo-branch` alone, and
 * it is the first entry here that belongs to a read script. The branch read
 * asks `git config --get user.name` and `user.email` so the commit box can
 * disable the press before it is made, and `--get` reads three files and
 * reaches no server. It is NOT added to `ALLOWED_GIT_VERBS`, although the
 * measure step recommended that, because a bare `git config` WRITES and the
 * read set's whole promise is that no member can be turned into a write by
 * any flag; binding it here keeps it to one script, condition 49 then asks
 * the two prompt names of it as of every bound verb, condition 53j exempts a
 * bound verb on a read script from its all-reads check, and condition 56k
 * reads each `git config` line for `--get` of exactly those two keys.
 *
 * PHASE 234 ADDED ONE TO A READ, being `cat-file` in `arch-git` alone, and it
 * is the second entry here belonging to a read script. The Architecture view's
 * evidence checker reads file bytes at HEAD, and on this Mac it does it with
 * `git cat-file --batch` through the five fixed argv `src/main/arch/argv-guard.ts`
 * composes; the machine arm runs THE SAME WORDS out of the script's own text.
 * `cat-file` reads the object database and reaches no server, so it meets the
 * test `ALLOWED_GIT_VERBS` states. It is still NOT added there, for the reason
 * `config` was not: a verb allowed everywhere is a verb any future script can
 * use, and one script needing it is not a reason for all of them to have it.
 * Binding it here means condition 49 asks the two prompt names of it as of
 * every bound verb, which is why the `cat-file` arm of `ARCH_GIT` carries
 * `GCM_INTERACTIVE=never` while the four arms naming read verbs do not.
 */
const EXTRA_GIT_VERBS = {
  'git-clone': ['ls-remote', 'clone'],
  'git-stage': ['add'],
  'git-unstage': ['restore', 'rm'],
  'git-commit': ['commit'],
  'repo-branch': ['config'],
  'arch-git': ['cat-file']
};

/** Every verb in that map, so the second loop of condition 49 reads one list. */
const BOUND_GIT_VERBS = Object.values(EXTRA_GIT_VERBS).flat();

/**
 * Every script that may write, in catalogue order.
 *
 * PHASE 90.2 MOVED THIS FROM ONE TO TWO, PHASE 101 MOVED IT FROM TWO TO THREE,
 * PHASE 102 MOVED IT FROM THREE TO FIVE, PHASE 103 MOVED IT FROM FIVE TO SEVEN
 * AND PHASE 104 MOVED IT FROM SEVEN TO EIGHT, once and on purpose each time. It
 * is the number that bounds what Tortie can do to another person's computer, so
 * it stays an exact allowlist and never becomes a count.
 *
 * `git-commit` IS LAST AND IT IS LAST ON PURPOSE. `biggestImageCommand` in
 * `build/machines-conformance-probe.mts` takes the FIRST row with
 * `mode: 'write'` and composes it with an image payload, so a write inserted
 * ahead of `image-put` would make condition 39 measure the wrong script.
 */
const ALLOWED_WRITERS = [
  'image-put',
  'git-clone',
  'file-put',
  'dir-new',
  'entry-rename',
  'git-stage',
  'git-unstage',
  'git-commit'
];

/**
 * The mutating program words each write script may name, per script id.
 *
 * PHASE 103 ADDED THIS AND IT IS A GENERAL RULE THE WRITE SIDE NEVER HAD.
 * `MUTATING_PROGRAMS` is consulted only inside `if (row.mode === 'read')`, and
 * until this phase every write had a hand written branch instead. Seven writes
 * is too many for that shape, so every write is now read against this map as
 * well as against its own branch.
 *
 * An empty array means the script may name none of the eleven.
 *
 * EVERY ROW WAS MEASURED AGAINST THE TREE RATHER THAN COPIED FROM THE PHASE'S
 * OWN TABLE, and two of them came back different. That table said `image-put`
 * names `mv` alone and `file-put` names `mv` alone. `image-put` also makes its
 * temporary directory and sets its mode, so it names `mkdir` and `chmod` as
 * well, and `file-put` sets the replaced file's mode, so it names `chmod`. The
 * measured sets are what is pinned here.
 */
const WRITE_MUTATORS = {
  // PHASE 242.2 added `rm` to this row for the same reason and under the same
  // bound as `file-put`'s below: the staged unlink, by its exact spelling.
  'image-put': ['chmod', 'mkdir', 'mv', 'rm'],
  'git-clone': [],
  // PHASE 242 FIX ROUND added `rm` to this one row, and `STAGED_UNLINK` below
  // is what stops that being a licence. See {@link stagedUnlinkFacts}.
  'file-put': ['chmod', 'mv', 'rm'],
  'dir-new': ['chmod', 'mkdir'],
  'entry-rename': ['mv'],
  'git-stage': [],
  'git-unstage': ['rm'],
  // PHASE 104. MEASURED by running the same filter this condition runs over the
  // real script text rather than read by eye. It names none of the eleven.
  'git-commit': []
};

/**
 * The ONE `rm` a writer may hold besides `git rm --cached`, byte for byte.
 *
 * PHASE 242 FIX ROUND. The rule used to be that `file-put` names no `rm` at
 * all, and the hole that left is the one `src/main/credentials/nofollow.ts`
 * closed years earlier. A HARD LINK planted at the staged name
 * `<file>.tortie-part` is invisible to the `-L` pair Phase 242 added, because a
 * hard link is not a link to the shell: it IS the file under a second name. The
 * redirection followed it, and the phase's verifier drove that through Tortie's
 * own `machines.putFile` against the operator's Mac Pro and put a payload into
 * a file OUTSIDE the confirmed folder while the answer read `wrote` and named
 * that folder as where the bytes had landed.
 *
 * SO THE RULE IS NARROWED AND NEVER DELETED. The `rm` a writer may hold removes
 * the staged name and nothing else, and it is NARROWER IN EFFECT than the `>`
 * it stands in front of: the redirection destroys the contents of that name
 * through every other name that shares the inode, and the unlink destroys one
 * name the writer composed for itself. `rm "$f"`, `rm -r`, a bare value or any
 * other spelling is the delete on somebody else's computer that this catalogue
 * must never hold, and none of them is this string.
 */
const STAGED_UNLINK = 'rm -f "$t"';

/**
 * What one script's text does at its staged name, read out of the text.
 *
 * It answers the four things that have to be true together, because any one of
 * them alone is a line that looks like the fix and is not it: every `rm` in the
 * text is the staged unlink, every line that creates the staged file has one
 * standing above it with no other creation in between, and the creation is
 * EXCLUSIVE, which is the half that closes the window between the unlink and
 * the create. `git rm ... --cached` is not counted here, because it is the
 * other allowed shape and it is read where it is allowed.
 */
const stagedUnlinkFacts = (text) => {
  const lines = String(text ?? '').split('\n');
  const rms = [];
  const unlinks = [];
  const creates = [];
  lines.forEach((line, at) => {
    const bare = line.trim();
    if (/\brm\b/.test(bare) && !(bare.includes('git rm ') && bare.includes('--cached'))) {
      rms.push({ at, bare });
    }
    if (bare === STAGED_UNLINK) unlinks.push(at);
    if (/> "\$t"/.test(bare)) creates.push(at);
  });
  const exclusiveAt = lines.findIndex((line) => line.trim() === 'set -C');
  return {
    rms,
    unlinks,
    creates,
    onlyTheStagedName: rms.every((one) => one.bare === STAGED_UNLINK),
    unlinkedBeforeEveryCreate:
      creates.length > 0 &&
      unlinks.length > 0 &&
      creates.every((at) => {
        const before = unlinks.filter((one) => one < at);
        if (before.length === 0) return false;
        const nearest = Math.max(...before);
        return !creates.some((other) => other > nearest && other < at);
      }),
    exclusive:
      exclusiveAt >= 0 &&
      creates.length > 0 &&
      exclusiveAt < Math.min(...creates)
  };
};

/**
 * The per element guard the two Phase 103 writers carry, pinned byte for byte.
 *
 * It is the Phase 102 write line with three more shapes on it, being the empty
 * element, the single dot and a trailing slash. The single dot is the one that
 * matters most: `git add -A -- ":(literal)."` stages every change in that
 * repository in one call, which is not what any person pressing one row's
 * button asked for.
 *
 * It is defined here rather than beside `WRITE_PATH_GUARD` at condition 50
 * because condition 38 reads it, and a `const` read before its own line throws.
 */
/**
 * PHASE 336 (SPEC D12). One far refusal as a write text spells it: the word and
 * its `none` fields inside the markers, then `exit 0`. Until Phase 336 every
 * guard below ended `exit 1`, which printed nothing, and main read that as a
 * machine that did not answer and told a person the folder "may have been
 * made" when nothing had been (research 138 section 2.5, fault 3).
 */
const farRefusal = (word, fields) =>
  `printf '__TORTIE_RUN__${[word, ...Array.from({ length: fields - 1 }, () => 'none')].join(' ')}__TORTIE_RUN__\\n'; exit 0`;

/**
 * PHASE 336 (SPEC D10). `.git` and `.ssh` as whole segments in ANY ASCII case,
 * in POSIX bracket classes, which every write text refuses on each relative
 * part it names. It is WIDER than the `.git` half it replaced, never narrower:
 * the old half matched one spelling of one name, this one matches every ASCII
 * spelling of both, and a fold outside ASCII is refused by main before anything
 * is composed (`foldReservedSegment`, condition 117).
 */
const RESERVED_SEGMENT_PATTERN =
  '.[Gg][Ii][Tt]|.[Gg][Ii][Tt]/*|*/.[Gg][Ii][Tt]|*/.[Gg][Ii][Tt]/*|' +
  '.[Ss][Ss][Hh]|.[Ss][Ss][Hh]/*|*/.[Ss][Ss][Hh]|*/.[Ss][Ss][Hh]/*';

/**
 * PHASE 336 RE-POINTED IT TO TWO LINES, never weakening it. The shapes guard
 * (`''`, `.`, absolute, `..`, a trailing slash) answers `badname`, and the
 * reserved names answer `protected`, both inside the markers. Every shape the
 * one old line refused is still refused, `.git` in any case and `.ssh` with it.
 */
const INDEX_PATH_GUARD = [
  `case "$p" in ''|.|/*|*..*|*/) ${farRefusal('badname', 2)};; esac`,
  `case "$p" in ${RESERVED_SEGMENT_PATTERN}) ${farRefusal('protected', 2)};; esac`
];

/**
 * How many scripts the catalogue holds. Thirty.
 *
 * Four later conditions pinned this number as a literal `19` each. Phase 101
 * made them one constant, because four copies of one number is how three of
 * them go stale. Phase 102 moved it from twenty to twenty two by two WRITES,
 * Phase 103 moved it from twenty two to twenty four by two more, Phase 104
 * moved it from twenty four to twenty five by one more, and Phase 233 moved it
 * from twenty five to twenty six by ONE READ, `commit-files`, which condition
 * 35's own walk classifies as a read because `ALLOWED_WRITERS` did not grow.
 * PHASE 234 MOVED IT FROM TWENTY SIX TO TWENTY EIGHT BY TWO MORE READS, being
 * `arch-read` and `arch-git`, and `ALLOWED_WRITERS` did not grow for either.
 * PHASE 270 MOVED IT FROM TWENTY EIGHT TO TWENTY NINE BY ONE MORE READ, being
 * `env-names`, which asks a machine which of a person's named shell variables
 * it has and answers with NAMES. `ALLOWED_WRITERS` did not grow for it either,
 * and condition 95 below asserts its own seven rules besides.
 * PHASE 336 MOVED IT FROM TWENTY NINE TO THIRTY BY ONE MORE READ, being
 * `folder-pin`, which prints one folder's device and inode and writes
 * nothing. Condition 35's walk classifies it as a read because
 * `ALLOWED_WRITERS` did not grow, and condition 115 asserts its own rules.
 */
const REMOTE_SCRIPT_COUNT = 30;

{
  // 35. The catalogue's shape.
  if (scripts.length === 0) {
    fail(
      'the remote script catalogue is empty, so either it went away or this ' +
        'gate stopped reading it. Either way nothing below is checking anything.'
    );
  }
  const ids = scripts.map((row) => row.id);
  if (new Set(ids).size !== ids.length) {
    fail(
      `two remote scripts share an id: ${ids.join(', ')}. The door looks a ` +
        `script up by name, so two of one name is two answers to one question.`
    );
  }
  const writers = run.writers ?? [];
  const writersAgree =
    writers.length === ALLOWED_WRITERS.length &&
    writers.every((id, at) => id === ALLOWED_WRITERS[at]);
  if (!writersAgree) {
    fail(
      `${String(writers.length)} script(s) in the catalogue write, being ` +
        `${writers.join(', ') || 'none'}. Exactly ${String(
          ALLOWED_WRITERS.length
        )} may, being ${ALLOWED_WRITERS.join(', ')}, in that order. This is the ` +
        `number that bounds what Tortie can do to another person's computer. ` +
        `Phase 90.2 moved it from one to two, Phase 101 moved it from two to ` +
        `three and Phase 102 moved it from three to five, once and on purpose ` +
        `each time.`
    );
  }
  for (const row of scripts) {
    if (row.reasonLength < 30) {
      fail(
        `remote script ${row.id} carries a ${String(row.reasonLength)} ` +
          `character reason for why running it twice is safe. A verb ledger row ` +
          `has to say it and so does this.`
      );
    }
    if (row.firstLine !== 'set -e' || row.secondLine !== 'umask 077') {
      fail(
        `remote script ${row.id} begins ${JSON.stringify(row.firstLine)} then ` +
          `${JSON.stringify(row.secondLine)}. Every one begins set -e and then ` +
          `umask 077, so a failure stops the script and a file it creates is ` +
          `not readable by another account on that machine.`
      );
    }
    if (row.markers === 0 || row.markers % 2 !== 0) {
      fail(
        `remote script ${row.id} prints ${String(row.markers)} marker(s). An ` +
          `odd count is a pair that was opened and never closed, and an answer ` +
          `read out of that is everything the far side printed after it.`
      );
    }
  }
}

{
  // 36. The text is a constant, and every value it reads is quoted.
  for (const row of scripts) {
    if (row.carriesBacktick) {
      fail(
        `remote script ${row.id} carries a backtick. Script text is a compiled ` +
          `constant, and a backtick is how a value becomes script on the other ` +
          `machine.`
      );
    }
    const read = new Set((row.positionals ?? []).map((one) => one.index));
    for (let at = 1; at <= row.params; at += 1) {
      if (read.has(at)) continue;
      fail(
        `remote script ${row.id} declares ${String(row.params)} value(s) and ` +
          `never reads $${String(at)}. A declared value nothing reads is a value ` +
          `nothing checks.`
      );
    }
    for (const one of row.positionals ?? []) {
      if (one.index > row.params) {
        fail(
          `remote script ${row.id} reads $${String(one.index)} and declares ` +
            `${String(row.params)} value(s), so it reads a value no caller was ` +
            `asked for.`
        );
      }
      if (one.quoting !== 'double') {
        fail(
          `remote script ${row.id} reads $${String(one.index)} at byte ` +
            `${String(one.at)} ${one.quoting === 'bare' ? 'unquoted' : 'inside single quotes'}. ` +
            `An unquoted one turns a path with a space into two arguments, and a ` +
            `single quoted one is text rather than the value.`
        );
      }
    }
    // PHASE 270 ADDED THE FIRST TEXT THAT HANDS A SECOND SHELL A PROGRAM.
    // `env-names` asks the far machine's own LOGIN shell which variables it
    // has, because the shell ssh gives a command is not a login shell and never
    // reads that person's rc files, and that program is a single quoted
    // constant inside `"$SHELL" -lc '…'`. THE VALUES IT NEEDS ARE PASSED IN THE
    // ENVIRONMENT rather than as the inner shell's positionals, which is what
    // keeps the rule above intact: every `$1` and `$2` in the text is still the
    // OUTER script's own, still read into a local in double quotes, and a
    // positional inside the single quotes would still fail.
    //
    // The single quotes are what make that true, so they are counted. An inner
    // program may hold none of its own, therefore a text holds exactly two per
    // inner program. A third closes the program early, and what the far
    // machine's login shell would then run is not what this gate read.
    if (row.innerSpans > 0 && row.singleQuotes !== row.innerSpans * 2) {
      fail(
        `remote script ${row.id} hands an inner shell ${String(row.innerSpans)} ` +
          `program(s) and holds ${String(row.singleQuotes)} single quote(s). ` +
          `It holds exactly two per program, because an inner program may ` +
          `contain none of its own — a third closes the program early, and what ` +
          `the far machine's login shell would then run is not what this gate ` +
          `read.`
      );
    }
    scriptVerdicts.push({
      id: row.id,
      mode: row.mode,
      params: String(row.params),
      bytes: String(row.bytes),
      quoting: (row.positionals ?? []).every((one) => one.quoting === 'double')
        ? 'all quoted'
        : 'NOT ALL QUOTED'
    });
  }
}

{
  // 37. One quoting call, over a list, and the value travels as an argument.
  for (const row of scripts) {
    if (row.command !== row.commandRecomposed) {
      fail(
        `the command for ${row.id} is not the output of one shellQuoteArgv call ` +
          `over an argv array.\n      composed    ${JSON.stringify(row.command.slice(0, 120))}` +
          `\n      recomposed  ${JSON.stringify(row.commandRecomposed.slice(0, 120))}`
      );
    }
    if (row.scriptInCommandOnce !== 1) {
      fail(
        `the script text of ${row.id} appears ${String(row.scriptInCommandOnce)} ` +
          `time(s) as one quoted argument of its command, and it must appear ` +
          `exactly once.`
      );
    }
    if (row.hostileInScript) {
      fail(
        `a caller's value reached the script text of ${row.id}. Values are ` +
          `positional parameters and never script.`
      );
    }
    if (row.params === 0) continue;
    if (row.hostileInCommand !== 1) {
      fail(
        `a hostile value appears ${String(row.hostileInCommand)} time(s) in the ` +
          `command for ${row.id} and it must appear exactly once, as an argument.`
      );
    }
    if (!row.hostileQuoted) {
      fail(
        `a hostile value is not quoted in the command for ${row.id}, so the far ` +
          `side's shell would read it as more than one thing.`
      );
    }
  }
}

{
  // 38. A read script reads. Each of the two writes obeys its OWN redirection
  //     rule, because the two are different shapes: `image-put` decodes bytes
  //     into a file and moves a temporary name into place, and `git-clone`
  //     asks git to make a folder and keeps nothing. Sharing one rule would
  //     either weaken the image rule or make the clone rule a lie.
  for (const row of scripts) {
    if (row.mode === 'read') {
      const named = (row.words ?? []).filter((word) =>
        MUTATING_PROGRAMS.includes(word)
      );
      if (named.length > 0) {
        fail(
          `read script ${row.id} names ${[...new Set(named)].join(', ')}, which ` +
            `can remove or replace something the person already had.`
        );
      }
      if ((row.redirects ?? []).length > 0) {
        fail(
          `read script ${row.id} redirects to ${row.redirects.join(', ')}. The ` +
            `only redirection a read may carry is 2>/dev/null, and a read that ` +
            `writes is not a read.`
        );
      }
    } else if (row.id === 'image-put') {
      const targets = row.redirects ?? [];
      if (targets.length === 0) {
        fail(
          `write script ${row.id} carries no redirection at all, so this gate ` +
            `cannot tell what it writes to.`
        );
      }
      for (const target of targets) {
        if (target === '"$t"') continue;
        fail(
          `write script ${row.id} redirects to ${target}. Every redirection has ` +
            `to aim at the temporary name, so a link that dies halfway leaves a ` +
            `part file rather than half an image under the real name.`
        );
      }
      if (!row.text.includes('mv "$t" "$f"')) {
        fail(
          `write script ${row.id} does not move its temporary name into place, ` +
            `so either it writes the real name directly or it leaves the part ` +
            `file behind.`
        );
      }
      if (!row.text.includes('if [ -f "$f" ]; then')) {
        fail(
          `write script ${row.id} does not check whether the file is already ` +
            `there. That check is what makes this write safe to run twice.`
        );
      }
    } else if (row.id === 'git-clone') {
      // PHASE 90.2. The second write, and its own two rules. It keeps nothing
      // it is given, so every redirection in it throws bytes away, and it
      // refuses a destination that is already there before it does anything
      // else. That refusal is what makes it safe to run twice.
      const targets = row.redirects ?? [];
      if (targets.length === 0) {
        fail(
          `write script ${row.id} carries no redirection at all, so this gate ` +
            `cannot tell what it writes to.`
        );
      }
      for (const target of targets) {
        if (target === '/dev/null') continue;
        fail(
          `write script ${row.id} redirects to ${target}. Every redirection in ` +
            `it has to aim at /dev/null, because the only thing it writes is ` +
            `the folder git makes and everything else it reads is thrown away.`
        );
      }
      if (!row.text.includes('if [ -e "$d" ]; then')) {
        fail(
          `write script ${row.id} does not test its destination with -e before ` +
            `anything else. That test is what makes it safe to run twice, and ` +
            `it is what stops it ever writing into a folder a person already had.`
        );
      }
    } else if (row.id === 'file-put') {
      // PHASE 101. The third write, and its own five rules. It is the first
      // command this product sends that can replace a file a person already
      // had, so it carries the image rule about redirection plus three rules
      // about containment and one about what it may not name.
      const targets = row.redirects ?? [];
      if (targets.length === 0) {
        fail(
          `write script ${row.id} carries no redirection at all, so this gate ` +
            `cannot tell what it writes to.`
        );
      }
      for (const target of targets) {
        if (target === '"$t"') continue;
        fail(
          `write script ${row.id} redirects to ${target}. Every redirection has ` +
            `to aim at the temporary name, so a link that dies halfway leaves a ` +
            `part file rather than half a file under the real name.`
        );
      }
      if (!row.text.includes('mv "$t" "$f"')) {
        fail(
          `write script ${row.id} does not move its temporary name into place, ` +
            `so either it writes the real name directly or it leaves the part ` +
            `file behind.`
        );
      }
      // TWO containment lines for the root and one for the path under it. The
      // line copied from REVIEW_FILE guards `$2` only, and `$1` is the folder
      // the whole write is bounded by, so it gets its own two.
      // PHASE 336 RE-POINTED ALL THREE AND ADDED A FOURTH, never weakening
      // one (SPEC D10, D12): each prints its word and exits 0; the root's
      // `..` line stands in the legacy branch, because a pinned folder is
      // judged by identity instead (D9); and the relative part gained the
      // reserved-name line file-put lacked (fault 2).
      for (const line of [
        `case "$1" in /*) ;; *) ${farRefusal('badname', 3)};; esac`,
        `case "$1" in *..*) ${farRefusal('badname', 3)};; esac`,
        `case "$2" in /*|*..*) ${farRefusal('badname', 3)};; esac`,
        `case "$2" in ${RESERVED_SEGMENT_PATTERN}) ${farRefusal('protected', 3)};; esac`
      ]) {
        if (row.text.includes(line)) continue;
        fail(
          `write script ${row.id} does not carry the containment line ` +
            `${JSON.stringify(line)}. The far side holds its own copy of ` +
            `containment so that the rule still holds when main's copy is ` +
            `bypassed.`
        );
      }
      if (!row.text.includes('if [ -f "$f" ]; then')) {
        fail(
          `write script ${row.id} does not test whether the file is already ` +
            `there on its new arm. That test is what stops a request to make a ` +
            `file ever replacing one somebody already had.`
        );
      }
      // WRITTEN AS "every rm this text names is the staged unlink" AND NEVER
      // AS "names no program that removes a file". `mv` is one of the eleven
      // names in MUTATING_PROGRAMS, this script must name `mv`, and a builder
      // implementing the loose sentence would write a condition this script
      // cannot pass. MUTATING_PROGRAMS is consulted only inside the read arm
      // above and it does not apply here.
      //
      // PHASE 242 FIX ROUND NARROWED THIS AND DID NOT DELETE IT. It used to
      // read "the text names no rm", and that left the hole
      // {@link stagedUnlinkFacts} describes: a HARD LINK at the staged name is
      // invisible to `-L`, the redirection followed it, and a payload landed
      // outside the confirmed folder under the answer `wrote`. The fix is
      // `nofollow.ts`'s whole shape, being unlink then create exclusively, and
      // the unlink is an `rm`.
      {
        const staged = stagedUnlinkFacts(row.text);
        if (!staged.onlyTheStagedName) {
          fail(
            `write script ${row.id} names rm on the line ` +
              `${JSON.stringify(staged.rms.find((one) => one.bare !== STAGED_UNLINK)?.bare ?? '')}. ` +
              `The only rm it may hold is ${JSON.stringify(STAGED_UNLINK)}, the ` +
              `staged name it composed for itself. Any other remove in this ` +
              `text is a delete on somebody else's computer that nobody asked ` +
              `for.`
          );
        }
        if (!staged.unlinkedBeforeEveryCreate) {
          fail(
            `write script ${row.id} creates its staged file at a name it did ` +
              `not unlink first. A hard link planted at that name is invisible ` +
              `to [ -L ] and the redirection follows it, which puts the ` +
              `payload outside the confirmed folder before the mv runs at all. ` +
              `That is src/main/credentials/nofollow.ts's shape and the fix is ` +
              `nofollow.ts's fix, being unlink then create exclusively.`
          );
        }
        if (!staged.exclusive) {
          fail(
            `write script ${row.id} unlinks its staged name and then creates ` +
              `it without set -C. The unlink alone leaves the window between ` +
              `itself and the create, and an exclusive create is what closes ` +
              `it, which is the other half of nofollow.ts.`
          );
        }
      }
    } else if (row.id === 'dir-new') {
      // PHASE 102. The fourth write, and the first one whose rule is that it
      // carries NO redirection at all. The regex the probe uses drops any `>`
      // that a `2` sits in front of, so an empty list here means no redirection
      // except the two `2>/dev/null` on the mode reads.
      if ((row.redirects ?? []).length > 0) {
        fail(
          `write script ${row.id} redirects to ${row.redirects.join(', ')}. It ` +
            `makes one folder and writes no bytes at all, so the only ` +
            `redirection it may carry is the kind a 2 sits in front of.`
        );
      }
      if (!row.text.includes('if [ -e "$d" ]; then')) {
        fail(
          `write script ${row.id} does not test its destination with -e before ` +
            `it makes anything. That test is what makes it safe to run twice, ` +
            `and it is what stops it ever touching a folder a person already ` +
            `had.`
        );
      }
      if (!row.text.includes('mkdir "$d"')) {
        fail(
          `write script ${row.id} does not run mkdir "$d", so this gate cannot ` +
            `tell what it makes.`
        );
      }
      if (row.text.includes('mkdir -p')) {
        fail(
          `write script ${row.id} names mkdir -p. A recursive make would create ` +
            `folders nobody named, on somebody else's computer.`
        );
      }
      // The mode is capped at two literals and nothing else can be produced.
      // A copy of the parent's mode with no ceiling would let a parent at 777
      // produce a Tortie made folder at 777, and a parent carrying a set group
      // id bit would pass that bit on.
      const chmods = [...row.text.matchAll(/chmod [^\n]*/g)].map(
        (hit) => hit[0] ?? ''
      );
      const wanted = ['chmod 755 "$d";;', 'chmod 700 "$d";;'];
      if (JSON.stringify(chmods) !== JSON.stringify(wanted)) {
        fail(
          `write script ${row.id} runs ${chmods.join(' and ') || 'no chmod'}. ` +
            `It runs exactly ${wanted.join(' and ')}, each once, so the only ` +
            `two modes it can produce are 755 and 700 and no set user id or set ` +
            `group id bit can be produced at all.`
        );
      }
      const named = [
        ...new Set((row.words ?? []).filter((word) =>
          MUTATING_PROGRAMS.includes(word)
        ))
      ].sort();
      if (JSON.stringify(named) !== JSON.stringify(['chmod', 'mkdir'])) {
        fail(
          `write script ${row.id} names ${named.join(', ') || 'no'} mutating ` +
            `program(s). It names exactly mkdir and chmod. MUTATING_PROGRAMS is ` +
            `consulted only inside the read arm above, so a write is bounded by ` +
            `its own branch here rather than by that list.`
        );
      }
    } else if (row.id === 'entry-rename') {
      // PHASE 102. The fifth write. It moves one entry and it writes no bytes,
      // so it takes `dir-new`'s redirection rule.
      //
      // WHAT THIS BRANCH CANNOT CHECK, said out loud rather than left implied.
      // Between the destination test and the `mv` another writer on that
      // machine can create the destination, and the `mv` then replaces it. This
      // gate reads text and cannot see a race. What it checks is that the text
      // tests before it moves.
      if ((row.redirects ?? []).length > 0) {
        fail(
          `write script ${row.id} redirects to ${row.redirects.join(', ')}. It ` +
            `moves one entry and writes no bytes at all, so the only ` +
            `redirection it may carry is the kind a 2 sits in front of.`
        );
      }
      if (!row.text.includes('[ -e "$t" ]')) {
        fail(
          `write script ${row.id} does not test its destination with -e. That ` +
            `test is what tells a repeat of Tortie's own move apart from a ` +
            `destination somebody else holds.`
        );
      }
      if (!row.text.includes('mv "$s" "$t"')) {
        fail(
          `write script ${row.id} does not run mv "$s" "$t", so this gate ` +
            `cannot tell what it moves.`
        );
      }
      if (row.text.includes('mv -f')) {
        fail(
          `write script ${row.id} names mv -f. The whole of what makes this ` +
            `script safe is that it decides before it moves.`
        );
      }
      const testAt = row.text.indexOf('[ -e "$t" ]');
      const moveAt = row.text.indexOf('mv "$s" "$t"');
      if (testAt < 0 || moveAt < 0 || testAt > moveAt) {
        fail(
          `write script ${row.id} tests its destination at ${String(testAt)} ` +
            `and moves at ${String(moveAt)}. A test after the move is not a ` +
            `test.`
        );
      }
      const namedMv = [
        ...new Set((row.words ?? []).filter((word) =>
          MUTATING_PROGRAMS.includes(word)
        ))
      ].sort();
      if (JSON.stringify(namedMv) !== JSON.stringify(['mv'])) {
        fail(
          `write script ${row.id} names ${namedMv.join(', ') || 'no'} mutating ` +
            `program(s). It names exactly mv. A rename does not copy, does not ` +
            `remove and does not change a mode.`
        );
      }
    } else if (row.id === 'git-stage' || row.id === 'git-unstage') {
      // PHASE 103. The sixth and the seventh writes, and the first two that
      // change a git repository on another computer. They share one branch
      // because they share one head, and everything below is read out of the
      // text rather than asserted in a comment.
      //
      // WHAT THIS BRANCH CANNOT CHECK, said out loud rather than left implied.
      // `$1` is the REPOSITORY ROOT and not the folder the person confirmed, so
      // neither text can bound the repository by that folder the way file-put,
      // dir-new and entry-rename all can. `src/main/machines/remote-stage.ts`
      // makes that check on this Mac and condition 84 reads its shape.
      for (const target of row.redirects ?? []) {
        if (target === '/dev/null') continue;
        fail(
          `write script ${row.id} redirects to ${target}. Every redirection in ` +
            `it has to aim at /dev/null, because the only thing it writes is ` +
            `the index git writes and everything else it reads is thrown away.`
        );
      }
      // THE LIST SHAPE. Rule 2 of the catalogue header says a script that walks
      // a LIST reads the whole list into a local name first, in quotes, and
      // splits that local name under IFS. NOTHING ELSE IN THIS GATE WOULD STOP
      // a later edit turning `for p in $l` into `for p in $2`: condition 46 is
      // bound to program-find by id, and condition 36 walks row.positionals
      // alone, which are the $1 to $9 reads, so a local name is not tested as a
      // positional at all.
      if (!row.text.includes('l="$2"')) {
        fail(
          `write script ${row.id} never reads its list into a local name. A ` +
            `list has to be read once, in quotes, before anything splits it.`
        );
      }
      if (!row.text.includes('for p in $l')) {
        fail(
          `write script ${row.id} does not walk its list as "for p in $l", so ` +
            `this gate cannot tell what it splits.`
        );
      }
      if (/for\s+[A-Za-z_][A-Za-z0-9_]*\s+in\s+\$[0-9]/.test(row.text)) {
        fail(
          `write script ${row.id} walks a bare positional. Every positional is ` +
            `read as "$1" to "$9" and is always quoted, and a loop over a bare ` +
            `one ends that rule for the whole catalogue.`
        );
      }
      // THE GUARD, OVER THE WHOLE LIST, ABOVE THE cd AND ABOVE EVERY GIT. A bad
      // element has to refuse the whole call rather than stage half of it, and
      // `git add -A -- ":(literal)."` would stage every change in that
      // repository in one call.
      // PHASE 336: two lines, both present; the later of the two is the one
      // that has to stand above the cd and the git.
      const guardAts = INDEX_PATH_GUARD.map((line) => row.text.indexOf(line));
      const guardAt = guardAts.includes(-1) ? -1 : Math.max(...guardAts);
      if (guardAt < 0) {
        fail(
          `write script ${row.id} does not carry the per element guard ` +
            `${JSON.stringify(INDEX_PATH_GUARD)}. The far side holds its own ` +
            `copy of containment so that the rule still holds when main's copy ` +
            `is bypassed.`
        );
      }
      // PHASE 336 RE-POINTED THE cd. The text no longer changes into the
      // root by its path: it enters the checked folder, walks to the tab's own
      // folder below it, finds the repository root BY IDENTITY above that and
      // enters it with this one line (build/p336/SPEC.md D9).
      const cdAt = row.text.indexOf('cd -P -- "$wd"');
      const firstGitAt = row.text.indexOf('git ');
      if (cdAt < 0) {
        fail(`write script ${row.id} never changes into the repository root.`);
      }
      if (guardAt >= 0 && (cdAt < 0 || guardAt > cdAt)) {
        fail(
          `write script ${row.id} guards its list at ${String(guardAt)} and ` +
            `changes directory at ${String(cdAt)}. A guard after the cd is a ` +
            `guard that decides nothing.`
        );
      }
      if (guardAt >= 0 && (firstGitAt < 0 || guardAt > firstGitAt)) {
        fail(
          `write script ${row.id} guards its list at ${String(guardAt)} and ` +
            `runs its first git at ${String(firstGitAt)}. A bad element has to ` +
            `refuse the whole call rather than stage half of it.`
        );
      }
      // EVERY PATH REACHES GIT BEHIND :(literal). It is what literalSpec in
      // src/main/git/service.ts already does for a local path, so a name
      // holding * or [ cannot glob.
      if (!row.text.includes('set -- "$@" ":(literal)$p"')) {
        fail(
          `write script ${row.id} does not attach :(literal) to each path with ` +
            `set -- "$@" ":(literal)$p". A name holding * or [ would then glob ` +
            `on that machine.`
        );
      }
      // AN EMPTY LIST RUNS NO GIT AT ALL, so no git ever sees a bare --.
      if (!row.text.includes(`if [ "$#" = 0 ]; then ${farRefusal('badname', 2)}; fi`)) {
        fail(
          `write script ${row.id} does not refuse an empty list, so a call ` +
            `naming nothing would reach git with a bare --.`
        );
      }
      // NO DESTINATION TEST, and that is the point rather than an omission.
      // These two name no destination at all: they hand pathspecs to that
      // machine's own git and git decides what to write.
      if (row.text.includes('-e "$')) {
        fail(
          `write script ${row.id} carries a destination test. It names no ` +
            `destination, so a test on one would be testing something this ` +
            `script does not write.`
        );
      }
      // THE VERBS, BOUND TO ONE ID EACH.
      if (row.id === 'git-stage') {
        if (!row.text.includes('git add -A -- "$@"')) {
          fail(
            'write script git-stage does not run git add -A -- "$@", so this ' +
              'gate cannot tell what it puts in the index.'
          );
        }
        for (const other of ['restore', 'rm', 'commit', 'checkout', 'reset']) {
          if (!(row.gitVerbs ?? []).includes(other)) continue;
          fail(
            `write script git-stage names git ${other}. It names git add and ` +
              `nothing else that writes.`
          );
        }
      } else {
        const restoreAt = row.text.indexOf('git restore --staged -- "$@"');
        const rmAt = row.text.indexOf('git rm --cached -r -q -- "$@"');
        if (restoreAt < 0 || rmAt < 0) {
          fail(
            'write script git-unstage does not run both git restore --staged ' +
              'and git rm --cached over its list, so this gate cannot tell ' +
              'what it takes out of the index.'
          );
        } else if (restoreAt > rmAt) {
          fail(
            'write script git-unstage runs git rm --cached before git restore ' +
              '--staged. The rm is the unborn branch fallback and it may only ' +
              'run after the restore has failed.'
          );
        }
      }
    } else if (row.id === 'git-commit') {
      // PHASE 104. The eighth write, and the third that changes a git
      // repository on another computer.
      //
      // ITS REDIRECTION RULE IS WEAKER THAN image-put's AND THAT IS STATED
      // RATHER THAN HIDDEN. The redirect reader in the probe matches
      // `/(?<!2)>\s*([^\s;|)]+)/g`, so it counts neither `2>/dev/null` nor
      // `2>&1` nor `</dev/null`. Run over this script's text it returns an
      // empty list. A rule quantified over an empty list asserts nothing and
      // would be this gate's first vacuous write rule, so this branch asserts
      // that the list is EMPTY, which is a true and specific property of this
      // write. `image-put`'s rule names the exact target every redirection must
      // aim at and this one cannot.
      if ((row.redirects ?? []).length > 0) {
        fail(
          `write script ${row.id} redirects to ${row.redirects.join(', ')}. It ` +
            `makes a commit and writes no bytes of its own at all, so the only ` +
            `redirection it may carry is the kind a 2 sits in front of and the ` +
            `one that reads from /dev/null.`
        );
      }
      // STANDARD INPUT IS /dev/null. This is the one visible half of the
      // signing hazard: a passphrase program that reads a terminal fails at
      // once instead of holding the link open until the deadline.
      if (!row.text.includes('</dev/null')) {
        fail(
          `write script ${row.id} does not close its standard input with ` +
            `</dev/null. Without it a program asking for a passphrase on a ` +
            `computer nobody is looking at holds the connection until the ` +
            `deadline.`
        );
      }
      // THE HEAD GUARD. It is what makes this write safe to run twice, and it
      // is the only one of the eight writes whose safety is a guard it carries
      // itself rather than a destination test or an end state.
      if (!row.text.includes('if [ "$h" != "$2" ]; then')) {
        fail(
          `write script ${row.id} does not compare the sha Tortie read against ` +
            `the sha that machine holds. That comparison is the whole of what ` +
            `makes a commit safe to run twice, because running one twice would ` +
            `add two commits.`
        );
      }
      // WHAT THE MACHINE'S OWN WORDS ARE CAPPED AT, in the text rather than
      // only in a constant. Condition 86g proves this number equals the one in
      // src/main/machines/remote-commit.ts.
      if (!row.text.includes('head -c 8192')) {
        fail(
          `write script ${row.id} does not cap what that machine says with ` +
            `head -c 8192. A hook can print anything, and without the cap that ` +
            `output crosses the link whole.`
        );
      }
      // THE VERB, AND THE FOUR FLAGS THAT WOULD MAKE IT SOMETHING ELSE. The
      // test is PER LINE and anchored on a word boundary, so `head -c 8192`
      // elsewhere in the text cannot be read as `-a`.
      if (!row.text.includes('git commit -m "$3"')) {
        fail(
          'write script git-commit does not run git commit -m "$3", so this ' +
            'gate cannot tell what it commits or what message it uses.'
        );
      }
      for (const line of row.text.split('\n')) {
        if (!line.includes('git commit')) continue;
        for (const flag of [/\s--amend\b/, /\s--no-verify\b/, /\s-a\b/, /\s--all\b/]) {
          if (!flag.test(line)) continue;
          fail(
            `write script git-commit runs git commit matching ${flag.source} ` +
              `on the line ${JSON.stringify(line.trim())}. An amend rewrites a ` +
              `commit that may already have left that machine, --no-verify ` +
              `skips the person's own hooks, and -a or --all commits files ` +
              `nobody staged.`
          );
        }
      }
      // THE UNBORN BRANCH IS A STATE AND NOT A SPECIAL CASE, and it is only a
      // state when BOTH rev-parse calls carry --verify --quiet. This is
      // measured rather than reasoned. A bare `git rev-parse HEAD` in a
      // repository with no commit yet PRINTS THE WORD `HEAD` on standard
      // output and exits 1, so `h` is never empty, the `-z` guard never fires,
      // `h` never becomes `none`, and the far side answers `moved none HEAD`
      // having committed nothing. `git rev-parse --verify --quiet HEAD` prints
      // nothing at all in that repository, prints the sha otherwise, and
      // writes zero bytes to standard error either way, measured on git
      // 2.50.1. The first shipped draft of this script carried the bare form
      // and a first commit could never be made on another machine.
      for (const line of row.text.split('\n')) {
        if (!line.includes('git rev-parse')) continue;
        if (line.includes('--verify') && line.includes('--quiet')) continue;
        fail(
          `write script git-commit runs git rev-parse without --verify ` +
            `--quiet on the line ${JSON.stringify(line.trim())}. The bare form ` +
            `prints the word HEAD in a repository with no commit yet, so the ` +
            `empty test never fires, the guard value never becomes none, and ` +
            `a first commit on another machine can never be made.`
        );
      }
      // IT MAKES NO FILE OF ITS OWN OVER THERE. The message rides as -m and
      // never through -F, so the only thing this write writes is the commit.
      if (/(^|[\s;|&(])-F\b/.test(row.text)) {
        fail(
          `write script ${row.id} names -F. The message rides as -m so this ` +
            `write creates no temporary file on that machine, and the only ` +
            `thing it writes is the commit.`
        );
      }
      // NO IDENTITY TORTIE CHOSE. The commit is made under that machine's own
      // git configuration and never under a name this product composed.
      for (const name of ['GIT_AUTHOR_', 'GIT_COMMITTER_']) {
        if (!row.text.includes(name)) continue;
        fail(
          `write script ${row.id} names ${name}. The commit is made under that ` +
            `person's own git configuration on that machine, and never under an ` +
            `identity Tortie chose.`
        );
      }
    } else {
      fail(
        `write script ${row.id} has no redirection rule of its own in this ` +
          `gate. Every write carries its own rule, because two writes of ` +
          `different shapes cannot share one.`
      );
    }
    // PHASE 103. THE GENERAL MUTATOR RULE FOR WRITES, which the write side
    // never had. MUTATING_PROGRAMS is consulted only inside the read arm above,
    // and until this phase every write was bounded by its own hand written
    // branch alone. Seven writes is too many for that shape, so every write is
    // read against WRITE_MUTATORS as well.
    //
    // Without this, the only general rule standing between a future write
    // script and `rm -rf` would be the discard condition, which is worded
    // around git verbs.
    if (row.mode === 'write') {
      const allowedMutators = WRITE_MUTATORS[row.id];
      if (allowedMutators === undefined) {
        fail(
          `write script ${row.id} has no entry in WRITE_MUTATORS, so nothing ` +
            `bounds which of the eleven mutating programs it may name.`
        );
      } else {
        const named = [
          ...new Set(
            (row.words ?? []).filter((word) => MUTATING_PROGRAMS.includes(word))
          )
        ].sort();
        const wanted = [...allowedMutators].sort();
        if (JSON.stringify(named) !== JSON.stringify(wanted)) {
          fail(
            `write script ${row.id} names ${named.join(', ') || 'no'} mutating ` +
              `program(s) and WRITE_MUTATORS allows ` +
              `${wanted.join(', ') || 'none'}.`
          );
        }
        // THE rm EXCEPTION IS SATISFIED BY TWO SHAPES AND NO OTHER. Without
        // this the word would be allowed bare, and a bare rm on somebody
        // else's computer is the one thing this catalogue must never hold.
        //
        // `git rm ... --cached` removes the index entry and leaves the file in
        // the folder, which is what unstaging a new file means.
        //
        // PHASE 242 FIX ROUND added the second, being STAGED_UNLINK, which
        // removes one name a writer composed for itself and is narrower than
        // the redirection it stands in front of. Its own conditions are in the
        // file-put arm above and in condition 88f.
        if (named.includes('rm')) {
          for (const line of row.text.split('\n')) {
            const bare = line.trim();
            if (!/\brm\b/.test(bare)) continue;
            if (bare.includes('git rm ') && bare.includes('--cached')) continue;
            if (bare === STAGED_UNLINK) continue;
            fail(
              `write script ${row.id} names rm on the line ` +
                `${JSON.stringify(bare)}. The only two rms this catalogue may ` +
                `hold are git rm carrying --cached, which removes the index ` +
                `entry and leaves the file in the folder, and ` +
                `${JSON.stringify(STAGED_UNLINK)}, which removes the staged ` +
                `name the writer composed for itself.`
            );
          }
        }
      }
    }
    // PHASE 90.2. The eight read verbs are allowed everywhere. The extra ones
    // each script needs are allowed in that one script and nowhere else.
    // PHASE 103 turned the one ternary into a lookup in EXTRA_GIT_VERBS.
    const allowedVerbs = [
      ...ALLOWED_GIT_VERBS,
      ...(EXTRA_GIT_VERBS[row.id] ?? [])
    ];
    for (const verb of row.gitVerbs ?? []) {
      if (allowedVerbs.includes(verb)) continue;
      fail(
        `remote script ${row.id} runs git ${verb}. The verbs it may name are ` +
          `${allowedVerbs.join(', ')}, and anything else turns a review into ` +
          `something that changes a repository.`
      );
    }
    if (row.gitVerbIsAValue) {
      fail(
        `remote script ${row.id} takes its git verb from a parameter. The verb ` +
          `is part of the text so no caller can choose it.`
      );
    }
  }
}

{
  // 39. One sentence in two places, and one limit that has to fit.
  if (run.dropCopyRenderer === '') {
    fail(
      'the renderer copy of the drop refusal could not be read out of ' +
        'src/renderer/terminal/drop/remote.ts, so this gate is not comparing ' +
        'anything.'
    );
  } else if (run.dropCopyMain !== run.dropCopyRenderer) {
    fail(
      `the two copies of the drop refusal have drifted apart.\n      main      ` +
        `${JSON.stringify(run.dropCopyMain)}\n      renderer  ${JSON.stringify(
          run.dropCopyRenderer
        )}`
    );
  }
  const biggest = run.biggestImageCommand ?? {};
  if (!biggest.fits) {
    fail(
      `the largest image the contract allows, being ` +
        `${String(run.imageMaxBytes)} bytes, composes a command of ` +
        `${String(biggest.bytes)} bytes and one argument of a Linux login shell ` +
        `is ${String(run.maxBytes)}. Every upload of that size would fail on a ` +
        `machine nobody measured.`
    );
  }
}

{
  // 40. The import graph, because a cycle here is a door that can be opened
  //     from inside the room it guards.
  if ((run.scriptsImports ?? []).length > 0) {
    fail(
      `remote-scripts.ts imports ${run.scriptsImports.join(', ')}. It is pure ` +
        `data and it imports nothing, so nothing it holds can depend on a ` +
        `connection, a record or a manifest row.`
    );
  }
  const FORBIDDEN_IMPORTERS = [
    'carriage.ts',
    'context.ts',
    'exec-plane.ts',
    'control-plane.ts'
  ];
  for (const file of run.importersOfRun ?? []) {
    if (!FORBIDDEN_IMPORTERS.includes(file)) continue;
    fail(
      `${file} imports the door in remote-run.ts, and the door imports it. Two ` +
        `modules importing each other is safe only while neither reads the ` +
        `other's binding while its own body runs, and this pair cannot promise ` +
        `that.`
    );
  }
  const ALLOWED_SHELL_CALLERS = [
    'exec-plane.ts',
    'prepare.ts',
    'remote-argv.ts',
    'remote-path.ts',
    'remote-run.ts'
  ];
  for (const file of run.shellCallers ?? []) {
    if (ALLOWED_SHELL_CALLERS.includes(file)) continue;
    fail(
      `${file} calls execRemoteShell. A command that crosses to a machine goes ` +
        `through the ledger in exec-plane.ts or the catalogue in ` +
        `remote-scripts.ts, and a fifth caller composing its own string is ` +
        `neither.`
    );
  }
}

// ---------------------------------------------------------------------------
// 49. Phase 90.2. Every git command on a machine, and who may name which verb
// ---------------------------------------------------------------------------
//
// Phase 90.2 gave the catalogue a second write, and that write asks git to copy
// a project onto somebody's computer. Two properties of the TEXT are what make
// it safe, and this condition is what keeps both of them checkable rather than
// asserted.
//
// A git command that can stop and wait for a password is a hang, and a hang on
// a machine nobody is watching reads to a person as the app freezing. So every
// git command that is not one of the three read verbs carries
// `GIT_TERMINAL_PROMPT=0` and `GCM_INTERACTIVE=never` in front of it. The three
// read verbs are exempt because each of them runs inside a repository the
// person already has on that machine, and none of them reaches a server.
//
// The two verbs the copy needs are bound to ONE script id. A verb allowed
// everywhere is a verb any future script can use, and this is the check that
// keeps the widening where Phase 90.2 put it.

const READ_ONLY_GIT_VERBS = new Set(ALLOWED_GIT_VERBS);

{
  for (const row of scripts) {
    for (const call of row.gitCalls ?? []) {
      if (READ_ONLY_GIT_VERBS.has(call.verb)) continue;
      if (!call.prompt || !call.gcm) {
        const missing = [
          call.prompt ? null : 'GIT_TERMINAL_PROMPT=0',
          call.gcm ? null : 'GCM_INTERACTIVE=never'
        ].filter((one) => one !== null);
        fail(
          `remote script ${row.id} runs git ${call.verb} without ` +
            `${missing.join(' and ')} in front of it. A git command that ` +
            `reaches a server can stop and wait for a password, and nobody is ` +
            `watching the machine it would wait on.`
        );
      }
    }
    for (const verb of row.gitVerbs ?? []) {
      if (!BOUND_GIT_VERBS.includes(verb)) continue;
      const owner = Object.keys(EXTRA_GIT_VERBS).find((id) =>
        EXTRA_GIT_VERBS[id].includes(verb)
      );
      if (row.id === owner) continue;
      fail(
        `remote script ${row.id} names git ${verb}. Only ${String(owner)} may ` +
          `name it, because a verb allowed everywhere is a verb any future ` +
          `script can use.`
      );
    }
  }
  for (const [id, verbs] of Object.entries(EXTRA_GIT_VERBS)) {
    process.stdout.write(
      `only ${id} may name git ${verbs.join(' or ')}\n`
    );
  }
}

// ---------------------------------------------------------------------------
// 50 and 51. Phase 90.3. The path a renderer chooses, and the tree it walks
// ---------------------------------------------------------------------------
//
// Until this phase every path that reached `review-file` came from a
// `review-list` answer, so nothing could aim it. The Explorer changes that: from
// this phase the renderer chooses the path. Research 55 section 9.3 ran that
// script's exact text with `../above.txt` and read a file above the repository
// root. So the script gained one constant line that refuses a path starting with
// a slash and a path holding two dots, and this is the condition that reads it.
//
// A guard in main would be a SECOND COPY of a rule the far side has to enforce
// anyway, and two copies of one rule is how one of them goes stale.
//
// PHASE 343 WIDENED 51 (build/p343/SPEC.md D14 and §9.1), once and on purpose.
// A link to a folder on another machine now opens in the Explorer, so
// `tree-list` hands `find` the option `-H`, and ONLY when the folder it was
// asked about is itself a link: the text holds `h=` and then
// `if [ -L "$p" ]; then h=-H; fi` once, `h=-H` nowhere else, and both walks read
// `find $h "$p"`. `$h` is empty or that constant, never a positional, so
// condition 36 reads the text as it always did. No `find` is followed by `-L`
// before its path and `-follow` is not in the text at all. A walk that follows
// every link follows every loop down to the depth cap, and one that follows a
// link below its root lists folders outside the one it was asked about; the
// tree opens such a link one level per click instead, each a walk of its own.
// The clause reads `find`'s options and never the `[ -L ]` tests, because the
// text names `-L` twice as a test and that is what tells a link from a folder.
// `ablation:p343` breaks it four ways (the option made unconditional, `-H`
// written `-L`, `-follow` added to the first walk, the second walk losing `$h`)
// and each must turn this condition red.

const REVIEW_FILE_GUARD = 'case "$2" in /*|*..*) exit 1;; esac';

/**
 * The WIDER line the two Phase 102 writers carry, once per guarded value.
 *
 * `docs/research/57-i3-file-writes.md` section 12 rules this exact string for a
 * write. It is `REVIEW_FILE_GUARD` plus a `.git` half, and that half is what
 * stops a write ever reaching a repository's internals on somebody else's
 * machine.
 *
 * IT IS NOT ON `file-put`, AND THAT IS SAID HERE RATHER THAN LEFT IMPLIED.
 * Phase 101 shipped `file-put` carrying `REVIEW_FILE_GUARD`, with pinned
 * literals in condition 38 and its own probe. Phase 102 does not widen a
 * shipped writer, so `.git` is guarded on `dir-new` and `entry-rename` and not
 * on `file-put`. Widening that one is its own round.
 *
 * `%s` is not in it and neither is any parameter beyond the one it names, so
 * there are two constants rather than one: the line names the value it guards
 * and `entry-rename` guards two values.
 */
const WRITE_PATH_GUARD = `case "%s" in /*|*..*) ${farRefusal('badname', 2)};; esac`;

/**
 * PHASE 336 SPLIT THE WRITE LINE IN TWO AND WIDENED IT (SPEC D10, D12). The
 * shape half answers `badname` and the `.git` half became its own line that
 * answers `protected` for `.git` AND `.ssh` in any ASCII case, both inside the
 * markers. Each value the two writers guard carries both lines, each above the
 * first line that uses the value. Nothing the one old line refused passes.
 */
const WRITE_RESERVED_GUARD = `case "%s" in ${RESERVED_SEGMENT_PATTERN}) ${farRefusal('protected', 2)};; esac`;

/** The write line for one positional, e.g. `$2`. */
const writeGuardFor = (name) => WRITE_PATH_GUARD.replace('%s', name);
/** The reserved-name line for one positional (Phase 336). */
const writeReservedFor = (name) => WRITE_RESERVED_GUARD.replace('%s', name);

{
  const p903 = data.phase903 ?? {};
  // 50. The containment line, read from the text, and standing BEFORE anything
  //     that uses the value it guards.
  const review = p903.reviewFile ?? null;
  if (review === null) {
    fail(
      'the catalogue holds no script called review-file, so the read only ' +
        'review of a file on another machine has no far side at all.'
    );
  } else {
    if (review.guard !== REVIEW_FILE_GUARD) {
      fail(
        `review-file carries ${JSON.stringify(review.guard)} where its ` +
          `containment line should be. It is exactly ` +
          `${JSON.stringify(REVIEW_FILE_GUARD)}. Research 55 section 9.3 ran ` +
          `this script's text with ../above.txt and read a file above the ` +
          `repository root, and from Phase 90.3 the renderer chooses the path ` +
          `that reaches it.`
      );
    }
    if (review.guardAt < 0 || review.firstUseAt < 0) {
      fail(
        `review-file has its containment line at ${String(review.guardAt)} and ` +
          `its first use of that value at ${String(review.firstUseAt)}. Both ` +
          `have to exist for the check to mean anything.`
      );
    } else if (review.guardAt > review.firstUseAt) {
      fail(
        `review-file uses $2 at line ${String(review.firstUseAt)} and does not ` +
          `check it until line ${String(review.guardAt)}. A check after the use ` +
          `is not a check.`
      );
    }
  }

  // 50b. PHASE 102. The two writers' own containment lines, compared byte for
  //      byte against the wider write constant, and each one standing ABOVE the
  //      first line that uses the value it guards.
  //
  //      `dir-new` guards `$2`. `entry-rename` guards `$2` and `$3`, and the two
  //      are checked separately, because a line that guards one value says
  //      nothing about the other. A rename whose destination was unguarded would
  //      move a person's file to `.git/config` on their own machine.
  const p102 = data.phase102 ?? {};
  const guarded = p102.guards ?? [];
  const WANTED_GUARDS = [
    { id: 'dir-new', value: '$2' },
    { id: 'entry-rename', value: '$2' },
    { id: 'entry-rename', value: '$3' }
  ];
  if (guarded.length !== WANTED_GUARDS.length) {
    fail(
      `the probe printed ${String(guarded.length)} containment line(s) for the ` +
        `two Phase 102 writers and there are ${String(WANTED_GUARDS.length)}, ` +
        `being $2 of dir-new and $2 and $3 of entry-rename. A guarded value ` +
        `nothing reads is a guard nothing checks.`
    );
  }
  for (const wanted of WANTED_GUARDS) {
    const row = guarded.find(
      (one) => one.id === wanted.id && one.value === wanted.value
    );
    if (row === undefined) {
      fail(
        `the probe printed no containment line for ${wanted.value} of ` +
          `${wanted.id}, so nothing is checking the value that names what gets ` +
          `written on another person's computer.`
      );
      continue;
    }
    const want = writeGuardFor(wanted.value);
    if (row.guard !== want) {
      fail(
        `${wanted.id} carries ${JSON.stringify(row.guard)} where its ` +
          `containment line for ${wanted.value} should be. It is exactly ` +
          `${JSON.stringify(want)}. This is the WIDER write line from research ` +
          `57 i3 section 12, and the .git half of it is what stops a write ` +
          `reaching a repository's internals on somebody else's machine.`
      );
    }
    const wantReserved = writeReservedFor(wanted.value);
    if (row.reserved !== wantReserved) {
      fail(
        `${wanted.id} carries ${JSON.stringify(row.reserved)} where its ` +
          `reserved-name line for ${wanted.value} should be. It is exactly ` +
          `${JSON.stringify(wantReserved)}: .git and .ssh in any ASCII case, ` +
          `refused inside the markers (Phase 336, D10).`
      );
    } else if (row.firstUseAt >= 0 && row.reservedAt > row.firstUseAt) {
      fail(
        `${wanted.id} uses ${wanted.value} at line ${String(row.firstUseAt)} ` +
          `and refuses a reserved name in it only at line ${String(row.reservedAt)}.`
      );
    }
    if (row.guardAt < 0 || row.firstUseAt < 0) {
      fail(
        `${wanted.id} has its containment line for ${wanted.value} at ` +
          `${String(row.guardAt)} and its first use of that value at ` +
          `${String(row.firstUseAt)}. Both have to exist for the check to mean ` +
          `anything.`
      );
    } else if (row.guardAt > row.firstUseAt) {
      fail(
        `${wanted.id} uses ${wanted.value} at line ${String(row.firstUseAt)} ` +
          `and does not check it until line ${String(row.guardAt)}. A check ` +
          `after the use is not a check.`
      );
    }
  }

  // 51. The new read, and the four properties the Explorer depends on.
  const tree = p903.treeList ?? null;
  if (tree === null) {
    fail(
      'the catalogue holds no script called tree-list, so the Explorer of a ' +
        'project on another machine has nothing to list rows from.'
    );
  } else {
    if (tree.mode !== 'read' || tree.params !== 3) {
      fail(
        `tree-list is a ${String(tree.mode)} taking ${String(tree.params)} ` +
          `value(s). It is a read taking three, being the folder, the depth and ` +
          `the cap.`
      );
    }
    if (!tree.prunesGit) {
      fail(
        'tree-list does not prune .git. A repository\'s internals would cross ' +
          'the link on every listing, and no surface in this product asks for ' +
          'them.'
      );
    }
    if (!tree.depthFromCaller) {
      fail(
        'tree-list does not read its depth from $2, so the walk is not bounded ' +
          'by what the caller asked for.'
      );
    }
    if (!tree.capped) {
      fail(
        'tree-list does not cap its output with head -n "$3". One folder ' +
          'holding a home directory would then send an answer of any size.'
      );
    }
    // PHASE 343: -H only when the folder asked about is itself a link.
    if (tree.followsRootLinkOnly !== true) {
      fail(
        'condition 51: tree-list does not hand find -H only when the folder it ' +
          'was asked about is itself a link: a walk that follows links follows ' +
          'every loop to the depth cap, and one that follows a link below its ' +
          'root lists folders outside the one asked about ' +
          `(${(Array.isArray(tree.linkWalkFaults) ? tree.linkWalkFaults : ['the probe printed no reading']).join('; ')}).`
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 52. Phase 98. The search that runs on the machine rather than on this Mac
// ---------------------------------------------------------------------------
//
// Research 57 section 2 measured this and refused two of the three ways of
// doing it. Sending a ripgrep to the machine buys 0.15 s and costs a third
// write door, a transfer protocol, a binary per architecture and a Tortie
// placed executable on somebody else's computer. Copying the files here costs
// 2.4 s of link time against 0.176 s of scanning in place. So one read script
// crosses and the machine's own grep reads its own disk.
//
// Every check below reads the compiled script text and one compiled number. It
// sends nothing, starts nothing and contacts no machine.

const P98_FORBIDDEN = 'ripgrep, rg, curl, scp or install';

{
  const search = (data.phase98 ?? {}).repoSearch ?? null;
  if (search === null) {
    fail(
      'the catalogue holds no script called repo-search, so the Search view of ' +
        'a project on another machine has nothing to ask.'
    );
  } else {
    // 52a. A search that is not in the catalogue cannot be sent at all.
    if (search.mode !== 'read' || search.params !== 5) {
      fail(
        `repo-search is a ${String(search.mode)} taking ` +
          `${String(search.params)} value(s). It is a read taking five, being ` +
          `the folder, the pattern, the flag letters, the match cap plus one ` +
          `and the per line character cap.`
      );
    }
    // 52b. The two verbs it may name, and no third one a later edit adds here.
    const verbs = [...(search.gitVerbs ?? [])].sort();
    if (JSON.stringify(verbs) !== JSON.stringify(['ls-files', 'rev-parse'])) {
      fail(
        `repo-search names git ${verbs.join(', ') || 'nothing'}. It names ` +
          `exactly rev-parse, to ask whether the folder is a repository, and ` +
          `ls-files, to ask which files are in it. Both are reads and neither ` +
          `reaches a server.`
      );
    }
    // 52c. The caps are in the text and not in a caller.
    if (search.branches !== 2) {
      fail(
        `repo-search pipes a file list into grep on ${String(search.branches)} ` +
          `line(s). There are exactly two, being the repository branch and the ` +
          `walk branch, and every cap below is checked on both.`
      );
    }
    if (search.branchesCapped !== search.branches) {
      fail(
        `${String(search.branchesCapped)} of ${String(search.branches)} ` +
          `branch(es) of repo-search carry head -n "$4". A branch without it ` +
          `would send every matching line in a repository in one answer.`
      );
    }
    if (search.branchesClamped !== search.branches) {
      fail(
        `${String(search.branchesClamped)} of ${String(search.branches)} ` +
          `branch(es) of repo-search carry cut -c "1-$5". A minified bundle ` +
          `produces a 7 MB line, measured at 6,952,086 bytes by research 19, ` +
          `and one such line would fill the answer on its own.`
      );
    }
    // 52d. Two copies of one number is how one of them goes stale.
    const caps = search.byteCaps ?? [];
    if (caps.length !== search.branches) {
      fail(
        `repo-search carries ${String(caps.length)} head -c cap(s) and has ` +
          `${String(search.branches)} branch(es). Each branch ends at the size ` +
          `ceiling or it does not have one.`
      );
    }
    for (const cap of caps) {
      // ONE BYTE PAST THE CEILING, and that byte is the proof. A `head -c` that
      // stopped AT the ceiling cannot tell a stream of exactly that size from a
      // stream that was cut, and the answer would then be a guess.
      if (cap === search.declaredMaxBytes + 1) continue;
      fail(
        `repo-search reads ${String(cap)} bytes and REMOTE_SEARCH_MAX_BYTES ` +
          `reads ${String(search.declaredMaxBytes)}, so it should read ` +
          `${String(search.declaredMaxBytes + 1)}. The script text and the ` +
          `exported number are two copies of one ceiling, and this is the ` +
          `check that keeps them one value.`
      );
    }
    // 52h. The far side ANSWERS whether it cut, rather than leaving this end to
    // infer it from the last byte of the body.
    const tests = search.cutTests ?? [];
    if (tests.length !== 1 || tests[0] !== search.declaredMaxBytes) {
      fail(
        `repo-search compares the bytes it read against ` +
          `${tests.length === 0 ? 'nothing' : tests.join(', ')}. It compares ` +
          `them against ${String(search.declaredMaxBytes)} exactly once, and ` +
          `that comparison is the only thing that makes the cut an answer ` +
          `rather than a guess about the last byte of the body.`
      );
    }
    if (search.answerWords !== 3) {
      fail(
        `repo-search prints ${String(search.answerWords)} word(s) between the ` +
          `markers. It prints three, being the mode, the cut answer and the ` +
          `body. Inferring the cut from the body ends a result set early and ` +
          `calls it complete.`
      );
    }
    // 52e. A repository's internals never cross the link.
    if (!search.prunesGit) {
      fail(
        'the walk branch of repo-search does not prune .git. A folder that is ' +
          'not a repository can still hold one below it, and no surface in ' +
          'this product asks for a repository\'s internals.'
      );
    }
    // 52f. A query that starts with a dash is a query.
    const calls = search.grepCalls ?? [];
    if (calls.length === 0) {
      fail('repo-search runs no grep at all, so it cannot be searching anything.');
    }
    for (const call of calls) {
      if (call.includes('-e "$2"')) continue;
      fail(
        `repo-search runs ${JSON.stringify(call.trim())} without -e "$2". The ` +
          `pattern has to ride behind -e, or a person searching for -v would ` +
          `hand grep a flag instead of a pattern.`
      );
    }
    // 52g. The executable form of the refusal in research 57 section 2.1.
    if ((search.namesAProgram ?? []).length > 0) {
      fail(
        `repo-search names ${search.namesAProgram.join(', ')}. It may name ` +
          `none of ${P98_FORBIDDEN}: research 57 section 2 refused shipping a ` +
          `search engine to another person's computer, and this is the check ` +
          `that keeps the refusal executable rather than written down.`
      );
    }
  }
}


// ---------------------------------------------------------------------------
// 53. Phase 99. The name list that runs on the machine rather than on this Mac
// ---------------------------------------------------------------------------
//
// Copied from condition 52, which Phase 98 wrote for `repo-search`. Quick Open
// on a tab whose project lives on another machine needs the names of the files
// over there, and research 57 section 6 ruled that the enumeration happens where
// the files are for the same reasons the search does.
//
// Every check below reads the compiled script text and two compiled numbers. It
// sends nothing, starts nothing and contacts no machine.

const P99_FORBIDDEN = P98_FORBIDDEN;

{
  const p99 = data.phase99 ?? {};
  const files = p99.repoFiles ?? null;
  if (files === null) {
    fail(
      'the catalogue holds no script called repo-files, so the Quick Open ' +
        'palette on a tab that lives on another machine has nothing to ask.'
    );
  } else {
    // 53a. A read that is not in the catalogue cannot be sent at all.
    if (files.mode !== 'read' || files.params !== 2) {
      fail(
        `repo-files is a ${String(files.mode)} taking ` +
          `${String(files.params)} value(s). It is a read taking two, being ` +
          `the folder and the name cap plus one.`
      );
    }
    // 53b. The two verbs it may name, and no third one a later edit adds here.
    const verbs = [...(files.gitVerbs ?? [])].sort();
    if (JSON.stringify(verbs) !== JSON.stringify(['ls-files', 'rev-parse'])) {
      fail(
        `repo-files names git ${verbs.join(', ') || 'nothing'}. It names ` +
          `exactly rev-parse, to ask whether the folder is a repository, and ` +
          `ls-files, to ask which files are in it. Both are reads and neither ` +
          `reaches a server.`
      );
    }
    // 53c. The cap is in the text and not in a caller.
    if (files.branches !== 2) {
      fail(
        `repo-files builds its list on ${String(files.branches)} line(s). ` +
          `There are exactly two, being the repository branch and the walk ` +
          `branch, and every cap below is checked on both.`
      );
    }
    if (files.branchesCapped !== files.branches) {
      fail(
        `${String(files.branchesCapped)} of ${String(files.branches)} ` +
          `branch(es) of repo-files carry head -n "$2". A branch without it ` +
          `would send every name in a home directory in one answer.`
      );
    }
    // 53d. Two copies of one number is how one of them goes stale.
    const caps = files.byteCaps ?? [];
    if (caps.length !== files.branches) {
      fail(
        `repo-files carries ${String(caps.length)} head -c cap(s) and has ` +
          `${String(files.branches)} branch(es). Each branch ends at the size ` +
          `ceiling or it does not have one.`
      );
    }
    for (const cap of caps) {
      // ONE BYTE PAST THE CEILING, and that byte is the proof. A `head -c` that
      // stopped AT the ceiling cannot tell a stream of exactly that size from a
      // stream that was cut, and the answer would then be a guess.
      if (cap === files.declaredMaxBytes + 1) continue;
      fail(
        `repo-files reads ${String(cap)} bytes and REMOTE_FILE_LIST_MAX_BYTES ` +
          `reads ${String(files.declaredMaxBytes)}, so it should read ` +
          `${String(files.declaredMaxBytes + 1)}. The script text and the ` +
          `exported number are two copies of one ceiling, and this is the ` +
          `check that keeps them one value.`
      );
    }
    // 53e. The far side ANSWERS whether it cut, rather than leaving this end to
    // infer it from the last byte of the body.
    const tests = files.cutTests ?? [];
    if (tests.length !== 1 || tests[0] !== files.declaredMaxBytes) {
      fail(
        `repo-files compares the bytes it read against ` +
          `${tests.length === 0 ? 'nothing' : tests.join(', ')}. It compares ` +
          `them against ${String(files.declaredMaxBytes)} exactly once, and ` +
          `that comparison is the only thing that makes the cut an answer ` +
          `rather than a guess about the last byte of the body.`
      );
    }
    // 53f. Three words, being the mode, the cut answer and the body.
    if (files.answerWords !== 3) {
      fail(
        `repo-files prints ${String(files.answerWords)} word(s) between the ` +
          `markers. It prints three, being the mode, the cut answer and the ` +
          `body. Inferring the cut from the body ends a name list early and ` +
          `calls it complete.`
      );
    }
    // 53g. A repository's internals never cross the link, and a palette full of
    //      dependency files is a palette nobody can find their own file in.
    if (!files.prunesGit) {
      fail(
        'the walk branch of repo-files does not prune .git. A folder that is ' +
          'not a repository can still hold one below it, and no surface in ' +
          "this product asks for a repository's internals."
      );
    }
    if (!files.prunesNodeModules) {
      fail(
        'the walk branch of repo-files does not prune node_modules. A palette ' +
          'holding one dependency tree is a palette a person cannot find their ' +
          'own file in.'
      );
    }
    // 53h. The executable form of the refusal in research 57 section 2.1.
    if ((files.namesAProgram ?? []).length > 0) {
      fail(
        `repo-files names ${files.namesAProgram.join(', ')}. It may name ` +
          `none of ${P99_FORBIDDEN}: research 57 section 2 refused shipping a ` +
          `program to another person's computer, and this is the check that ` +
          `keeps the refusal executable rather than written down.`
      );
    }
  }
  // 53i. The write door did not move. Phase 99 added a READ.
  const writers = (data.remoteRun ?? {}).writers ?? [];
  if (JSON.stringify(writers) !== JSON.stringify(ALLOWED_WRITERS)) {
    fail(
      `the catalogue's write scripts are ${writers.join(', ') || 'none'}. They ` +
        `are exactly ${ALLOWED_WRITERS.join(', then ')}. Phase 99 added a read ` +
        `and nothing about what Tortie may write on another computer moved. ` +
        `Phase 101 added the third writer and this check reads the one ` +
        `allowlist rather than a copy of it.`
    );
  }
  // 53j. The git verb list. Phase 98 added `ls-files` and Phase 99 needed the
  //      same verb, so it added nothing. Phase 106 added `for-each-ref`, and it
  //      is the fifth and the only one added since. This is asserted on the
  //      list's own contents so a later round that widens it for convenience
  //      fails here rather than in review.
  const readVerbs = [...(p99.gitVerbsAcrossReads ?? [])].sort();
  const allowed = [...ALLOWED_GIT_VERBS].sort();
  // PHASE 229. A verb EXTRA_GIT_VERBS binds to a script that is a read is
  // answered by that binding and by condition 49's per script loop, not here;
  // this loop is about the read set staying the read set. The exemption is
  // computed from the catalogue's own modes rather than named, so a bound
  // verb on a WRITE script gains nothing from it.
  const boundToARead = new Set(
    Object.entries(EXTRA_GIT_VERBS)
      .filter(([id]) => scripts.find((row) => row.id === id)?.mode === 'read')
      .flatMap(([, verbs]) => verbs)
  );
  for (const verb of readVerbs) {
    if (allowed.includes(verb)) continue;
    if (boundToARead.has(verb)) continue;
    fail(
      `a read script names git ${verb}, which is not one of ` +
        `${allowed.join(', ')} and is bound to no read script by ` +
        `EXTRA_GIT_VERBS. Phase 99 widened that list by nothing and no ` +
        `later phase may widen it here without saying so.`
    );
  }
  if (JSON.stringify(allowed) !== JSON.stringify(ALLOWED_GIT_VERBS_SORTED)) {
    fail(
      `ALLOWED_GIT_VERBS holds ${allowed.join(', ')}. It holds exactly ` +
        `${ALLOWED_GIT_VERBS_SORTED.join(', ')}. Phase 98 added ls-files, ` +
        `Phase 99 added nothing, Phase 106 added for-each-ref and Phase 107 ` +
        `added log, merge-base and rev-list, and a round that grows this list ` +
        `has widened what every script in the catalogue may run.`
    );
  }
}

// ---------------------------------------------------------------------------
// 54. Phase 100's read, TURNED AROUND by Phase 320.2: the Read Last Lines
// window is gone, everywhere (his ruling of 2026-09-30, "Remove it everywhere")
// ---------------------------------------------------------------------------
//
// Phase 100 built a window that read the last lines one session on another
// machine printed, because research 57 section 3.1 ruled AGAINST a real remote
// scrollbar and FOR that smaller affordance. Phase 320.1 is the scrollbar: a
// session on another machine scrolls back over that machine's control
// connection. The ground the window stood on is gone, and the operator ruled it
// removed in full. This condition held the window IN PLACE, failing when its
// module was absent; it now holds the window's ABSENCE.
//
// THE CHECKABLE SENTENCE. None of the window's seven files is there and no file
// under src/ is named like one (54a); `copy-mode` is on no row of the verb
// ledger (54b); no line of any file under src/ that is not binary spells the
// channel (54c) or the window, its menu row, its store, its words or its knob
// (54d); the scanner reads its own fixtures right, read enough files, and its
// one named exception still matches (54e); and `capture-pane` is still a read
// row with repeat class safe (54f).
//
// 54b KEEPS RESEARCH 57'S REFUSAL EXECUTABLE FOR THE EXEC PLANE. It used to be
// read out of the window's module, which is gone, so it is read from the ledger
// itself: research 130 section 4 narrowed that refusal for the CONTROL
// connection alone (conditions 101 to 112), whose closed table is the only road
// a scroll takes to another machine. 54f stays because the remote screen read,
// the saved output capsule and the arming read still ride on that row.
//
// It reads RAW text, comments included: a comment that names a deleted module
// is a false sentence. Every failure line starts with its sub-clause and a
// colon, `54a: ` to `54f: `, because `ablation:p3202` (build/p3202/ablation.mjs)
// reads the owner from that prefix; it puts one piece of the window back at a
// time and requires this condition red on the sub-clause that owns it. It
// sends nothing, starts nothing and contacts no machine.

const P3202_GONE_FILES = [
  'src/main/machines/remote-lines.ts',
  'src/main/machines/__tests__/remote-lines.test.ts',
  'src/renderer/app/RemoteLinesModal.tsx',
  'src/renderer/app/remote-lines.css',
  'src/renderer/machines/read-lines.ts',
  'src/renderer/app/p100-lines-shot.ts',
  'src/renderer/app/__tests__/p100-remote-lines.test.tsx'
];
// `read-lines` is anchored on a word start, so a later `thread-lines.ts` is not
// a finding (the attack's A6).
const P3202_GONE_NAME = /remote[-_]?lines|(?:^|[^a-z])read[-_]?lines|p100[-_]?lines/i;
// Every file is read EXCEPT a known binary one. An allowlist of text extensions
// let a new extension (a `.jsx`, a `.scss`, a fixture with none) hide a spelling
// (the attack's A5). A file whose first 8 KB hold a NUL byte is skipped as
// binary too, and the count of files read is the floor's.
const P3202_BINARY = /\.(?:png|jpe?g|gif|ico|icns|webp|woff2?|ttf|otf|wasm|node|zip|gz|pdf|mp4|mov)$/i;
/** Each family's sub-clause. Raw text, every line of every text file under src/. */
const P3202_NEEDLES = [
  { family: 'channel', clause: '54c', re: /readSessionLines|MachineSessionLines|REMOTE_SESSION_LINES?_/ },
  { family: 'menu-row', clause: '54d', re: /read[ _-]?last[ _-]?lines/i },
  { family: 'window', clause: '54d', re: /remote[ _-]?lines|\bread-lines\b|p100[-_]?lines/i },
  { family: 'words', clause: '54d', re: /\breadLines[A-Z]\w*|\bREAD_LINES_[A-Z]/ }
];
/** Exempt for ONE family each, and each must still match (54e). */
const P3202_EXCEPTIONS = [
  {
    file: 'src/renderer/app/__tests__/p95-strip-note.test.tsx',
    family: 'menu-row',
    why: "Phase 320.1's band test writes the three names it deleted, and the band's words, once, to prove them absent"
  }
];
/** Measured at 2590 text files on the tree the spec read, less the eight deleted
 *  files (the attack's own binary-denylist reader read 2598 before the
 *  deletions, 2590 after). */
const P3202_SCAN_FLOOR = 2500;
/** The most hits one sub-clause prints by name; the rest are counted. */
const P3202_HITS_SHOWN = 40;

/** The families one line of text spells, in needle order. */
function p3202FamiliesOf(line) {
  return P3202_NEEDLES.filter((needle) => needle.re.test(line)).map((needle) => needle.family);
}
/** True when a file of this name and these first bytes is NOT read. */
function p3202SkipsAsBinary(name, head) {
  if (P3202_BINARY.test(name)) return true;
  return head.subarray(0, 8192).includes(0);
}

// 54e (1). The scanner reads its fixtures right, run in memory before the real
// scan. A misread here means nothing below can be believed, so 54a, 54c and
// 54d are reported as cannot be judged and never as passing.
const P3202_LINE_FIXTURES = [
  ['Read Last Lines…', ['menu-row']],
  ['READ_LAST_LINES_ITEM', ['menu-row']],
  ['openRemoteLines(id)', ['window']],
  ['.remote-lines-modal', ['window']],
  ["invoke('machines:readSessionLines', x)", ['channel']],
  ['export const READ_LINES_CUT = 1', ['words']],
  ['the last lines of stderr', []],
  ['Capture Last 250 Lines', []],
  ['thread-lines', []],
  ['readLines(', []],
  ['the last lines panel', []]
];
const P3202_NAME_FIXTURES = [
  ['RemoteLinesModal.tsx', true],
  ['read-lines.ts', true],
  ['ReadLinesPanel.tsx', true],
  ['p100-remote-lines.test.tsx', true],
  ['thread-lines.ts', false],
  ['spreadlines.ts', false],
  ['lines.ts', false]
];
const P3202_READER_FIXTURES = [
  ['logo.png', Buffer.from('Read Last Lines', 'utf8'), true],
  ['blob.txt', Buffer.concat([Buffer.from('Read Last Lines', 'utf8'), Buffer.from([0]), Buffer.from('x')]), true],
  ['notes.jsx', Buffer.from('Read Last Lines', 'utf8'), false],
  ['Fixture', Buffer.from('Read Last Lines', 'utf8'), false]
];

const P3202 = (() => {
  const root = process.cwd();
  const misread = [];
  for (const [text, wanted] of P3202_LINE_FIXTURES) {
    const found = p3202FamiliesOf(text);
    if (JSON.stringify(found) !== JSON.stringify(wanted)) {
      misread.push(
        `the scanner reads ${JSON.stringify(text)} as ${JSON.stringify(found)}, not ${JSON.stringify(wanted)}`
      );
    }
  }
  for (const [name, wanted] of P3202_NAME_FIXTURES) {
    const found = P3202_GONE_NAME.test(name);
    if (found !== wanted) {
      misread.push(
        `the scanner reads the file name ${JSON.stringify(name)} as ${found ? 'a window file' : 'nothing'}, ` +
          `not ${wanted ? 'a window file' : 'nothing'}`
      );
    }
  }
  for (const [name, bytes, wanted] of P3202_READER_FIXTURES) {
    const found = p3202SkipsAsBinary(name, bytes);
    if (found !== wanted) {
      misread.push(
        `the scanner reads ${JSON.stringify(name)} as ${found ? 'skipped' : 'read'}, ` +
          `not ${wanted ? 'skipped' : 'read'}`
      );
    }
  }

  const present = P3202_GONE_FILES.filter((rel) => existsSync(join(root, rel)));
  const named = [];
  const hits = { '54c': [], '54d': [] };
  const exceptionHits = new Map(P3202_EXCEPTIONS.map((one) => [one.file, 0]));
  let read = 0;
  const walk = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir).sort();
    } catch {
      return;
    }
    for (const entry of entries) {
      const path = join(dir, entry);
      let stat;
      try {
        stat = statSync(path);
      } catch {
        continue;
      }
      if (stat.isDirectory()) {
        walk(path);
        continue;
      }
      const rel = relative(root, path);
      if (P3202_GONE_NAME.test(entry) && !P3202_GONE_FILES.includes(rel)) named.push(rel);
      if (P3202_BINARY.test(entry)) continue;
      let bytes;
      try {
        bytes = readFileSync(path);
      } catch {
        continue;
      }
      if (p3202SkipsAsBinary(entry, bytes)) continue;
      read += 1;
      const exempt = P3202_EXCEPTIONS.filter((one) => one.file === rel).map((one) => one.family);
      const lines = bytes.toString('utf8').split('\n');
      for (const [index, line] of lines.entries()) {
        for (const needle of P3202_NEEDLES) {
          if (!needle.re.test(line)) continue;
          if (exempt.includes(needle.family)) {
            exceptionHits.set(rel, (exceptionHits.get(rel) ?? 0) + 1);
            continue;
          }
          hits[needle.clause].push({ rel, line: index + 1, text: line.trim().slice(0, 80), family: needle.family });
        }
      }
    }
  };
  walk(join(root, 'src'));

  const ledger = Array.isArray(data.ledger) ? data.ledger : null;
  return {
    misread,
    present,
    named,
    hits,
    exceptionHits,
    read,
    ledger,
    copyMode: ledger === null ? null : ledger.filter((row) => row.verb === 'copy-mode').length,
    capture: ledger === null ? undefined : ledger.find((row) => row.verb === 'capture-pane')
  };
})();

{
  const at = failures.length;
  const judged = P3202.misread.length === 0;
  // 54e (1), first, so a misreading scanner is said before what it would say.
  for (const one of P3202.misread) fail(`54e: ${one}.`);
  if (!judged) {
    for (const clause of ['54a', '54c', '54d']) {
      fail(
        `${clause}: cannot be judged, because the scanner misreads its own fixtures (54e). ` +
          'A scanner nobody can believe is a failure and never a pass.'
      );
    }
  } else {
    // 54a. None of the seven files, and no file named like one.
    for (const rel of [...P3202.present, ...P3202.named]) {
      fail(
        `54a: ${rel} is there. Phase 320.2 removed the Read Last Lines window everywhere, on the operator's ` +
          'ruling of 2026-09-30, and a session on another machine scrolls back instead.'
      );
    }
    // 54c and 54d. Every line of every file under src/ that is not binary.
    const sentence = {
      '54c': 'spells the channel Phase 320.2 removed',
      '54d': 'spells the Read Last Lines window, its menu row, its store, its words or its knob'
    };
    for (const clause of ['54c', '54d']) {
      const list = P3202.hits[clause];
      for (const hit of list.slice(0, P3202_HITS_SHOWN)) {
        fail(`${clause}: ${hit.rel}:${String(hit.line)} ${sentence[clause]} (${hit.text})`);
      }
      if (list.length > P3202_HITS_SHOWN) {
        fail(`${clause}: and ${String(list.length - P3202_HITS_SHOWN)} more line(s) like those, not printed.`);
      }
    }
  }
  // 54b. Research 57 section 3.1's refusal, for the EXEC PLANE, read from the
  //      ledger now that the module it used to be read from is gone.
  if (P3202.ledger === null || P3202.ledger.length === 0) {
    fail('54b: the verb ledger was not read, so whether copy-mode is on it cannot be judged.');
  } else if (P3202.copyMode > 0) {
    fail(
      '54b: copy-mode is on the remote verb ledger. Research 57 section 3.1 refused a scrollbar over the exec ' +
        'plane, and that refusal stands there: research 130 section 4 narrowed it for the CONTROL connection ' +
        'alone (conditions 101 to 112), whose closed table is the only road a scroll takes to another machine.'
    );
  }
  // 54e (2). Enough files were read that a walk which stopped early is seen.
  if (P3202.read < P3202_SCAN_FLOOR) {
    fail(
      `54e: the scan read ${String(P3202.read)} text files under src/, fewer than the floor of ` +
        `${String(P3202_SCAN_FLOOR)}, so a walk that stopped early would read as clean.`
    );
  }
  // 54e (3). Every exception still matches, or it hides a name nobody reviewed.
  for (const one of P3202_EXCEPTIONS) {
    if ((P3202.exceptionHits.get(one.file) ?? 0) === 0) {
      fail(
        `54e: the exception for ${one.file} matches nothing (or the file is not there), so it would hide a ` +
          'name nobody reviewed; take it off the list.'
      );
    }
  }
  // 54f. The ledger row the remote screen read, the capsule and the arming
  //      read ride on has not moved. A row edited to `mutating`, or to an
  //      unsafe repeat class, would change what a person's machine is asked.
  if (P3202.capture === undefined) {
    fail(
      '54f: capture-pane is not on the verb ledger, so the remote screen read, the saved output capsule and ' +
        'the arming read have no row to ride on.'
    );
  } else if (P3202.capture.kind !== 'read' || P3202.capture.repeat !== 'safe') {
    fail(
      `54f: capture-pane reads ${String(P3202.capture.kind)} with repeat class ` +
        `${String(P3202.capture.repeat)}. It is a read and it is safe: with -p it prints what is on a screen ` +
        'and writes nothing, and two prints of one screen leave the machine exactly as one does.'
    );
  }
  P3202.green = failures.length === at;
}

// ---------------------------------------------------------------------------
// 55. Phase 105. The runs for a branch checked out on another machine, and the
// gh that never leaves this Mac
// ---------------------------------------------------------------------------
//
// A person can now read the workflow runs for a project that lives on another
// computer. The feature rests on ONE property and this condition is the
// executable form of it.
//
//   NO CREDENTIAL AND NO gh CROSSES. The gh program runs on this Mac and never
//   leaves it. No token, no gh invocation and no GitHub host name is sent to the
//   machine. Four short strings travel back, being a mode word, the origin
//   address, the branch name and the commit HEAD points at.
//
// A sentence in a header is a sentence a later round can read past, so 55d
// searches the script text for the nine words a credential would travel in, and
// 55e searches the exact bytes the door composes for a hostile folder value.
//
// Every check below reads one compiled script text, one composed command, one
// module's own source text and one composed gh argv. It starts nothing, opens no
// file under the person's home, contacts no machine and MAKES NO REQUEST: the gh
// argv is composed and handed to the allowlist, never to a process.

/** The nine words a credential would have to travel in, for the message. */
const P105_CREDENTIAL_WORDS =
  'gh, GH_TOKEN, GITHUB_TOKEN, GH_HOST, Authorization, hosts.yml, .config/gh, ' +
  'netrc or curl';

{
  const p105 = data.phase105 ?? {};
  const script = p105.script ?? null;
  // 55a. A read that is not in the catalogue cannot be sent at all.
  if (script === null) {
    fail(
      'the catalogue holds no script called repo-facts, so the Runs section on ' +
        'a tab whose project lives on another machine has nothing to ask.'
    );
  } else {
    if (script.mode !== 'read' || script.params !== 1) {
      fail(
        `repo-facts is a ${String(script.mode)} taking ` +
          `${String(script.params)} value(s). It is a read taking one, being ` +
          `the folder on that machine.`
      );
    }
    // 55b. One git verb, and it is the one that was already allowed.
    const verbs = [...(p105.gitVerbs ?? [])].sort();
    if (JSON.stringify(verbs) !== JSON.stringify(['rev-parse'])) {
      fail(
        `repo-facts names git ${verbs.join(', ') || 'nothing'}. It names ` +
          `exactly rev-parse, three times: where the git directory is, what ` +
          `HEAD names, and which commit HEAD points at. symbolic-ref is not ` +
          `needed because rev-parse answers the same question, and remote is ` +
          `not needed because awk over the config answers it.`
      );
    }
    // 55d. The executable form of "no credential and no gh crosses".
    const inScript = p105.credentialWordsInScript ?? [];
    if (inScript.length > 0) {
      fail(
        `repo-facts names ${inScript.join(', ')}. It may name none of ` +
          `${P105_CREDENTIAL_WORDS}. The gh program runs on this Mac and never ` +
          `leaves it, and this is the check that keeps that sentence ` +
          `executable rather than written down.`
      );
    }
    // 55e. The bytes that actually cross, rather than the script alone.
    const inCommand = p105.credentialWordsInCommand ?? [];
    if (inCommand.length > 0) {
      fail(
        `the command this door composes names ${inCommand.join(', ')}. It may ` +
          `name none of ${P105_CREDENTIAL_WORDS}.`
      );
    }
    if (p105.hostileInScript === true) {
      fail(
        'a caller value reached the repo-facts text itself. Values cross as ' +
          'positional parameters and nothing is ever composed into a script.'
      );
    }
    if (p105.hostileInCommand !== 1 || p105.hostileQuoted !== true) {
      fail(
        `a hostile folder value appears ${String(p105.hostileInCommand)} ` +
          `time(s) in the composed command and quoted is ` +
          `${String(p105.hostileQuoted)}. It appears exactly once, in the ` +
          `quoted tail, and never inside the script.`
      );
    }
    // 55f. Research 57 section 9 defect 5, made executable.
    if (p105.namesCommonDir !== true || p105.namesAbsoluteDir === true) {
      fail(
        `repo-facts asks for the git directory with ` +
          `${p105.namesAbsoluteDir === true ? 'the worktree spelling' : 'neither spelling'}. ` +
          `It asks with --git-common-dir and never --absolute-git-dir. ` +
          `MEASURED in a linked worktree: the first answered the shared .git, ` +
          `whose config holds the origin, and the second answered the ` +
          `worktree's own directory, which holds no origin. A Runs section ` +
          `built on the second reports "no GitHub address" for a worktree that ` +
          `has one.`
      );
    }
  }
  // 55c. The git verb list. Phase 98 added `ls-files`, Phases 99, 100 and 105
  //      added nothing, and Phase 106 added `for-each-ref`. Asserted on the
  //      list's own contents so a later round that widens it for convenience
  //      fails here.
  const p105Allowed = [...ALLOWED_GIT_VERBS].sort();
  if (
    JSON.stringify(p105Allowed) !== JSON.stringify(ALLOWED_GIT_VERBS_SORTED)
  ) {
    fail(
      `ALLOWED_GIT_VERBS holds ${p105Allowed.join(', ')}. It holds exactly ` +
        `${ALLOWED_GIT_VERBS_SORTED.join(', ')}. Phase 98 added ls-files, ` +
        `Phases 99, 100 and 105 added nothing, Phase 106 added for-each-ref ` +
        `and Phase 107 added log, merge-base and rev-list.`
    );
  }
  // 55g. What the module does, counted in its own text.
  if (p105.present !== true) {
    fail(
      'src/main/machines/remote-runs.ts is not there, so the Runs section on a ' +
        'tab whose project lives on another machine has nothing behind it.'
    );
  } else {
    if (p105.callsRemoteWrite === true) {
      fail(
        'src/main/machines/remote-runs.ts calls runRemoteWrite. This whole ' +
          'feature is a read, and nothing in it writes on either computer.'
      );
    }
    if (p105.remoteReads !== 1) {
      fail(
        `src/main/machines/remote-runs.ts makes ${String(p105.remoteReads)} ` +
          `remote read(s). It makes one. A second call site is a second thing ` +
          `a person's machine can be asked without anybody reading this file ` +
          `again.`
      );
    }
    const ids = [...(p105.scriptIdsNamed ?? [])].sort();
    if (JSON.stringify(ids) !== JSON.stringify(['repo-facts'])) {
      fail(
        `src/main/machines/remote-runs.ts names the catalogue script(s) ` +
          `${ids.join(', ') || 'none'}. It names exactly repo-facts.`
      );
    }
  }
  // 55h. The write door did not move, and the catalogue grew by exactly one.
  const p105Writers = (data.remoteRun ?? {}).writers ?? [];
  if (JSON.stringify(p105Writers) !== JSON.stringify(ALLOWED_WRITERS)) {
    fail(
      `the catalogue's write scripts are ${p105Writers.join(', ') || 'none'}. ` +
        `They are exactly ${ALLOWED_WRITERS.join(', then ')}. Phase 105 added ` +
        `a read and nothing about what Tortie may write on another computer ` +
        `moved. Phase 101 added the third writer and this check reads the one ` +
        `allowlist rather than a copy of it.`
    );
  }
  const p105Count = ((data.remoteRun ?? {}).scripts ?? []).length;
  // Phase 109 moved this count from eighteen to nineteen by one read, Phase
  // 101 moved it from nineteen to twenty by one write, and Phase 102 moved it
  // from twenty to twenty two by two writes.
  if (p105Count !== REMOTE_SCRIPT_COUNT) {
    fail(
      `the catalogue holds ${String(p105Count)} script(s). It holds twenty ` +
        `two, of which five write. Phase 106 moved that number from fifteen by ` +
        `one read, Phase 107 moved it from sixteen, Phase 108 moved it from ` +
        `seventeen and Phase 109 moved it from eighteen, each by one read, ` +
        `Phase 101 moved it from nineteen by one WRITE and Phase 102 moved it ` +
        `from twenty by two WRITES. A ` +
        `script that appeared without a phase ` +
        `saying so is a command somebody can run on another person's computer.`
    );
  }
  // 55i. The one gh command line, and the allowlist's own verdict on it.
  if (p105.ghRefusal !== null && p105.ghRefusal !== undefined) {
    fail(
      `the gh command line this feature composes is refused by ` +
        `assertReadOnlyArgv: ${String(p105.ghRefusal)}. Every gh shape this ` +
        `product may compose is a read, and one that is refused would never ` +
        `run at all.`
    );
  }
  const ghArgv = [...(p105.ghArgv ?? [])];
  if (ghArgv[0] !== 'run' || ghArgv[1] !== 'list' || !ghArgv.includes('--repo')) {
    fail(
      `the gh command line this feature composes is ` +
        `${ghArgv.slice(0, 2).join(' ') || 'nothing'} and ` +
        `${ghArgv.includes('--repo') ? 'names' : 'does not name'} its ` +
        `repository. It is a run list and it always names --repo, so no folder ` +
        `on either computer can change the answer.`
    );
  }
}

// ---------------------------------------------------------------------------
// 56. Phase 106. The branch checked out on another machine, and the fetch that
// never happens
// ---------------------------------------------------------------------------
//
// A person can now read which branch is checked out in a folder that lives on
// another computer, the branch it follows, and how far ahead and how far behind
// it is. Two properties carry this feature and both are checked here rather
// than promised.
//
//   TORTIE NEVER FETCHES ON THAT MACHINE. The two counts are measured against
//   the copy of the upstream that machine last fetched, so the answer can be
//   older than what is on the server when it is read. The panel says so in its
//   own words, and 56i is what keeps that sentence checkable.
//
//   ONE FORMAT, IN ONE PLACE. The far side asks `for-each-ref` with a format,
//   and `parseForEachRefBranches` in src/main/git/parse.ts reads what comes
//   back. Two copies of one format is how one of them goes stale, and a stale
//   one means this end reads the wrong field as a branch name. 56d asserts that
//   the script's format plus `%(subject)` is exactly `BRANCH_FORMAT`.
//
// Every check below reads one compiled script text, one composed command, one
// compiled constant and one module's own source text. It starts nothing, opens
// no file under the person's home, contacts no machine and makes no request.

{
  const p106 = data.phase106 ?? {};
  const script = p106.script ?? null;
  // 56a. A read that is not in the catalogue cannot be sent at all.
  if (script === null) {
    fail(
      'the catalogue holds no script called repo-branch, so the Branch group ' +
        'on a tab whose project lives on another machine has nothing to ask.'
    );
  } else {
    if (script.mode !== 'read' || script.params !== 1) {
      fail(
        `repo-branch is a ${String(script.mode)} taking ` +
          `${String(script.params)} value(s). It is a read taking one, being ` +
          `the folder on that machine.`
      );
    }
    // 56b. Three git verbs, and no fourth. PHASE 229 added config.
    const verbs = [...(p106.gitVerbs ?? [])].sort();
    if (
      JSON.stringify(verbs) !==
      JSON.stringify(['config', 'for-each-ref', 'rev-parse'])
    ) {
      fail(
        `repo-branch names git ${verbs.join(', ') || 'nothing'}. It names ` +
          `exactly rev-parse, twice, for-each-ref, once, and config, twice. ` +
          `rev-parse answers where the git directory is and what HEAD names, ` +
          `for-each-ref answers everything about the branch in one line, and ` +
          `config --get answers the name and the address git there would ` +
          `commit as, so the commit box can refuse before the press.`
      );
    }
    // 56k. PHASE 229. Every `git config` in the text is `--get` of exactly one
    // of the two identity keys, with nothing else on the git command. A bare
    // `git config` writes, `--global` and `--file` aim it, and `--unset` and
    // `--add` are writes with a read's name, so the line is read whole rather
    // than the verb being trusted. The binding itself is asserted too, so a
    // round that moves `config` into the read set fails here and not only in
    // review.
    const configLines = p106.configLines ?? [];
    const CONFIG_LINE =
      /^[ne]=\$\(GIT_TERMINAL_PROMPT=0 GCM_INTERACTIVE=never git config --get user\.(?:name|email) 2>\/dev\/null \| base64 \| tr -d '\\n' \|\| true\)$/;
    if (configLines.length !== 2) {
      fail(
        `repo-branch carries ${String(configLines.length)} git config line(s). ` +
          `It carries exactly two, one for user.name and one for user.email.`
      );
    }
    const keysRead = [];
    for (const one of configLines) {
      const hit = /--get user\.(name|email)/.exec(one);
      if (hit !== null) keysRead.push(hit[1]);
      if (!CONFIG_LINE.test(one)) {
        fail(
          `repo-branch runs git config as ${JSON.stringify(one)}. The only ` +
            `shape it may take is --get of user.name or user.email, with the ` +
            `two prompt names in front, stderr dropped and the value base64. ` +
            `Anything else on that line is a write wearing a read's name.`
        );
      }
    }
    if (JSON.stringify(keysRead.sort()) !== JSON.stringify(['email', 'name'])) {
      fail(
        `repo-branch reads git config keys ${keysRead.join(', ') || 'none'}. ` +
          `It reads user.name and user.email, once each.`
      );
    }
    if (
      JSON.stringify(EXTRA_GIT_VERBS['repo-branch']) !== JSON.stringify(['config'])
    ) {
      fail(
        `EXTRA_GIT_VERBS binds ${JSON.stringify(EXTRA_GIT_VERBS['repo-branch'])} ` +
          `to repo-branch. It binds exactly config, because a bare git config ` +
          `writes and the verb belongs to this one script.`
      );
    }
    if (ALLOWED_GIT_VERBS.includes('config')) {
      fail(
        'ALLOWED_GIT_VERBS holds config. It never does: a bare git config ' +
          'writes, and a verb allowed everywhere is a verb any future script ' +
          'can use. Phase 229 bound it to repo-branch alone.'
      );
    }
    // 56d. ONE FORMAT, IN ONE PLACE.
    if (p106.formatPlusSubject !== p106.branchFormat) {
      fail(
        `the format repo-branch asks with is ${String(p106.format)}. That ` +
          `plus %(subject) is not BRANCH_FORMAT, which is ` +
          `${String(p106.branchFormat)}. The far side prints what this format ` +
          `says and parseForEachRefBranches reads it, so two copies that ` +
          `disagree means this end reads the wrong field as a branch name. The ` +
          `subject is dropped because it is the one field with no length bound ` +
          `and this read carries no cut.`
      );
    }
    // 56e. Research 57 section 9 defect 5, made executable a second time.
    if (p106.namesCommonDir !== true || p106.namesAbsoluteDir === true) {
      fail(
        `repo-branch asks for the git directory with ` +
          `${p106.namesAbsoluteDir === true ? 'the worktree spelling' : 'neither spelling'}. ` +
          `It asks with --git-common-dir and never --absolute-git-dir. A ` +
          `linked worktree must answer as a repository, and the second ` +
          `spelling answers with the worktree's own directory.`
      );
    }
    // 56f. A caller value never reaches the text, and crosses once and quoted.
    if (p106.hostileInScript === true) {
      fail(
        'a caller value reached the repo-branch text itself. Values cross as ' +
          'positional parameters and nothing is ever composed into a script.'
      );
    }
    if (p106.hostileInCommand !== 1 || p106.hostileQuoted !== true) {
      fail(
        `a hostile folder value appears ${String(p106.hostileInCommand)} ` +
          `time(s) in the composed command and quoted is ` +
          `${String(p106.hostileQuoted)}. It appears exactly once, in the ` +
          `quoted tail, and never inside the script.`
      );
    }
    // 56i. THE EXECUTABLE FORM OF A SENTENCE ON SCREEN.
    const fetchers = p106.fetchVerbsInScript ?? [];
    if (fetchers.length > 0) {
      fail(
        `repo-branch names ${fetchers.join(', ')}. It may name none of them. ` +
          `The panel tells a person that Tortie counted against the copy of ` +
          `the upstream that machine holds and that Tortie does not fetch ` +
          `there, and this is the check that keeps that sentence executable ` +
          `rather than written down. A fetch would also be a write on somebody ` +
          `else's computer made by a read.`
      );
    }
  }
  // 56c. The git verb list, held at the five this phase leaves it at.
  const p106Allowed = [...ALLOWED_GIT_VERBS].sort();
  if (
    JSON.stringify(p106Allowed) !== JSON.stringify(ALLOWED_GIT_VERBS_SORTED)
  ) {
    fail(
      `ALLOWED_GIT_VERBS holds ${p106Allowed.join(', ')}. It holds exactly ` +
        `${ALLOWED_GIT_VERBS_SORTED.join(', ')}. Phase 106 added for-each-ref ` +
        `because it reads the ref store and reaches no server, which is the ` +
        `same test the other four meet, and Phase 107 added log, merge-base ` +
        `and rev-list on the same test.`
    );
  }
  // 56g. What the module does, counted in its own text.
  if (p106.present !== true) {
    fail(
      'src/main/machines/remote-branch.ts is not there, so the Branch group on ' +
        'a tab whose project lives on another machine has nothing behind it.'
    );
  } else {
    if (p106.callsRemoteWrite === true) {
      fail(
        'src/main/machines/remote-branch.ts calls runRemoteWrite. This whole ' +
          'feature is a read, and nothing in it writes on either computer. ' +
          'Switching a branch on a machine is a write and no phase has built ' +
          'one.'
      );
    }
    if (p106.remoteReads !== 1) {
      fail(
        `src/main/machines/remote-branch.ts makes ${String(p106.remoteReads)} ` +
          `remote read(s). It makes one. A second call site is a second thing ` +
          `a person's machine can be asked without anybody reading this file ` +
          `again.`
      );
    }
    const ids = [...(p106.scriptIdsNamed ?? [])].sort();
    if (JSON.stringify(ids) !== JSON.stringify(['repo-branch'])) {
      fail(
        `src/main/machines/remote-branch.ts names the catalogue script(s) ` +
          `${ids.join(', ') || 'none'}. It names exactly repo-branch.`
      );
    }
    // 56j. The stale sentence Phase 105 had to leave standing is not made
    //      worse. The header of src/main/actions/index.ts says that directory's
    //      argv allowlist, gh spawn and parser are imported only by its own
    //      tests, and Phase 105 made that false for one production module. This
    //      phase adds no second one.
    const fromActions = [...(p106.actionsImports ?? [])].sort();
    if (fromActions.length > 0) {
      fail(
        `src/main/machines/remote-branch.ts imports ${fromActions.join(', ')} ` +
          `from ../actions/. It imports nothing from there. That directory's ` +
          `own header says its argv allowlist, its gh spawn and its parser are ` +
          `imported directly only by its tests, Phase 105 already made that ` +
          `sentence stale for one module, and a second one would make it worse ` +
          `rather than fix it.`
      );
    }
  }
  // 56h. The write door did not move, and the catalogue grew by exactly one.
  const p106Writers = (data.remoteRun ?? {}).writers ?? [];
  if (JSON.stringify(p106Writers) !== JSON.stringify(ALLOWED_WRITERS)) {
    fail(
      `the catalogue's write scripts are ${p106Writers.join(', ') || 'none'}. ` +
        `They are exactly ${ALLOWED_WRITERS.join(', then ')}. Phase 106 added ` +
        `a read and nothing about what Tortie may write on another computer ` +
        `moved. Phase 101 added the third writer and this check reads the one ` +
        `allowlist rather than a copy of it.`
    );
  }
  const p106Count = ((data.remoteRun ?? {}).scripts ?? []).length;
  // Phase 109 moved this count from eighteen to nineteen by one read, Phase
  // 101 moved it from nineteen to twenty by one write, and Phase 102 moved it
  // from twenty to twenty two by two writes.
  if (p106Count !== REMOTE_SCRIPT_COUNT) {
    fail(
      `the catalogue holds ${String(p106Count)} script(s). It holds twenty ` +
        `two, of which five write.`
    );
  }
}

// ---------------------------------------------------------------------------
// 57. Phase 107. The commit graph of a folder on another machine, the ceiling
// that keeps one answer small, and the guard that stayed home
// ---------------------------------------------------------------------------
//
// A person can now read the newest commits in a folder that lives on another
// computer, with the same swimlane picture the local History draws. Three
// properties carry this feature and all three are checked here rather than
// promised.
//
//   A PERSON CANNOT ASK FOR 20,000 COMMITS. One commit is about 270 base64
//   bytes, so 500 is about 135,000 and 20,000 would be 5,400,000 in one answer
//   that main buffers whole, hands to a parser whole and sends over one IPC
//   message whole. The backlog entry says the tier rises to 3 if paging lets a
//   person ask for that. Condition 57j is what holds the two constants, and it
//   is therefore the executable form of the tier staying at 2.
//
//   THE THREE CUTS ARE DRAWN. Phase 99 carried a truncation flag through main
//   that the panel never read, so a cut list drew as a whole one. This answer
//   carries three flags saying what was cut, being `hasMore`, `atCeiling` and
//   `divergenceTruncated`, and condition 57m fails the build when the panel
//   does not name all three.
//
//   NO REF NAME IS A VALUE. Research 57 section 5.5 proposed reading the ref
//   names on the far side with `for-each-ref`, piping them into
//   `git log --stdin`, and moving the guard `sanitizeRefNames` over there. The
//   shipped walk is `--branches --tags --remotes`, which enumerates nothing and
//   pipes nothing, so the guard's job is removed rather than relocated.
//   Condition 57h is the executable form of that, and it also refuses `--stdin`
//   for a measured reason. `printf '' | git log --stdin` walks HEAD SILENTLY,
//   so an empty ref list on the far side would answer a HEAD only walk while
//   this end believed it had asked for everything.
//
// Every check below reads one compiled script text, one composed command, two
// compiled constants and three source files. It starts nothing, opens no file
// under the person's home, contacts no machine and makes no request.

{
  const p107 = data.phase107 ?? {};
  const script = p107.script ?? null;
  // 57a. A read that is not in the catalogue cannot be sent at all.
  if (script === null) {
    fail(
      'the catalogue holds no script called repo-history, so the History group ' +
        'on a tab whose project lives on another machine has nothing to ask.'
    );
  } else {
    if (script.mode !== 'read' || script.params !== 2) {
      fail(
        `repo-history is a ${String(script.mode)} taking ` +
          `${String(script.params)} value(s). It is a read taking two, being ` +
          `the folder on that machine and how many commits to walk.`
      );
    }
    // 57b. Four git verbs, and no fifth.
    const verbs = [...(p107.gitVerbs ?? [])].sort();
    if (
      JSON.stringify(verbs) !==
      JSON.stringify(['log', 'merge-base', 'rev-list', 'rev-parse'])
    ) {
      fail(
        `repo-history names git ${verbs.join(', ') || 'nothing'}. It names ` +
          `exactly log, merge-base, rev-list and rev-parse. rev-parse answers ` +
          `where the git directory is and what two refs point at, log walks ` +
          `the commits, merge-base finds where the branch and its upstream ` +
          `parted, and rev-list names the commits on each side of that.`
      );
    }
    // 57d. ONE FORMAT, IN ONE PLACE.
    if (p107.format !== p107.graphLogFormat) {
      fail(
        `the format repo-history asks with is ${String(p107.format)} and ` +
          `GRAPH_LOG_FORMAT is ${String(p107.graphLogFormat)}. They are one ` +
          `format. The far side prints what this format says and parseGraphLog ` +
          `reads it, so two copies that disagree means this end reads the wrong ` +
          `field as a commit subject. remote-scripts.ts imports nothing, not ` +
          `even a type, so the format is written out there as a literal and ` +
          `this is the check that holds the two together.`
      );
    }
    // 57e. Research 57 section 9 defect 5, made executable a third time.
    if (p107.namesCommonDir !== true || p107.namesAbsoluteDir === true) {
      fail(
        `repo-history asks for the git directory with ` +
          `${p107.namesAbsoluteDir === true ? 'the worktree spelling' : 'neither spelling'}. ` +
          `It asks with --git-common-dir and never --absolute-git-dir. A ` +
          `linked worktree must answer as a repository, and row 9 of ` +
          `node build/probe-p107-history.mjs is the row that fails when the ` +
          `wrong spelling is used.`
      );
    }
    // 57f. A caller value never reaches the text, and crosses once and quoted.
    if (p107.hostileInScript === true) {
      fail(
        'a caller value reached the repo-history text itself. Values cross as ' +
          'positional parameters and nothing is ever composed into a script.'
      );
    }
    if (p107.hostileInCommand !== 1 || p107.hostileQuoted !== true) {
      fail(
        `a hostile folder value appears ${String(p107.hostileInCommand)} ` +
          `time(s) in the composed command and quoted is ` +
          `${String(p107.hostileQuoted)}. It appears exactly once, in the ` +
          `quoted tail, and never inside the script.`
      );
    }
    // 57g. IT NEVER FETCHES.
    const fetchers = p107.fetchVerbsInScript ?? [];
    if (fetchers.length > 0) {
      fail(
        `repo-history names ${fetchers.join(', ')}. It may name none of them. ` +
          `The marks that say which commits are ahead of the followed branch ` +
          `and which are behind it are measured against the copy of the ` +
          `upstream that machine last fetched, and a fetch would also be a ` +
          `write on somebody else's computer made by a read.`
      );
    }
    // 57h. THE EXECUTABLE FORM OF "NO REF NAME IS A VALUE".
    const missingWalk = [
      p107.walksBranches === true ? null : '--branches',
      p107.walksTags === true ? null : '--tags',
      p107.walksRemotes === true ? null : '--remotes'
    ].filter((one) => one !== null);
    if (missingWalk.length > 0) {
      fail(
        `repo-history does not name ${missingWalk.join(', ')}. The walk names ` +
          `its three ref classes itself, which is what keeps every ref name off ` +
          `the wire and lets the guard sanitizeRefNames stay on this side of ` +
          `the link instead of being written again in sh.`
      );
    }
    const refused = p107.refusedWalkFlags ?? [];
    if (refused.length > 0) {
      fail(
        `repo-history names ${refused.join(', ')}. It may name none of them. ` +
          `--stdin is refused because git log --stdin WALKS HEAD SILENTLY when ` +
          `its input is empty, measured on 2026-08-20 against git 2.50.1, so a ` +
          `repository with no refs would answer a HEAD only walk while this end ` +
          `believed it had asked for everything. --all, refs/stash and ` +
          `refs/notes are refused for research 24's reason, being that they are ` +
          `not history a person reasons about.`
      );
    }
  }
  // 57c. The git verb list, held at the eight this phase leaves it at.
  const p107Allowed = [...ALLOWED_GIT_VERBS].sort();
  if (
    JSON.stringify(p107Allowed) !== JSON.stringify(ALLOWED_GIT_VERBS_SORTED)
  ) {
    fail(
      `ALLOWED_GIT_VERBS holds ${p107Allowed.join(', ')}. It holds exactly ` +
        `${ALLOWED_GIT_VERBS_SORTED.join(', ')}. Phase 107 added log, ` +
        `merge-base and rev-list because each of them walks or reads the ` +
        `object database and reaches no server, which is the same test the ` +
        `first five meet and the reason all eight take the exemption from the ` +
        `two prompt names.`
    );
  }
  // 57i. What the module does, counted in its own text.
  if (p107.present !== true) {
    fail(
      'src/main/machines/remote-history.ts is not there, so the History group ' +
        'on a tab whose project lives on another machine has nothing behind it.'
    );
  } else {
    if (p107.callsRemoteWrite === true) {
      fail(
        'src/main/machines/remote-history.ts calls runRemoteWrite. This whole ' +
          'feature is a read, and nothing in it writes on either computer. The ' +
          'local History group offers checkout, create branch and cherry pick, ' +
          'and every one of those is a write no phase has built for a machine.'
      );
    }
    if (p107.remoteReads !== 1) {
      fail(
        `src/main/machines/remote-history.ts makes ` +
          `${String(p107.remoteReads)} remote read(s). It makes one. A second ` +
          `call site is a second thing a person's machine can be asked without ` +
          `anybody reading this file again.`
      );
    }
    const ids = [...(p107.scriptIdsNamed ?? [])].sort();
    if (JSON.stringify(ids) !== JSON.stringify(['repo-history'])) {
      fail(
        `src/main/machines/remote-history.ts names the catalogue script(s) ` +
          `${ids.join(', ') || 'none'}. It names exactly repo-history.`
      );
    }
    const fromActions = [...(p107.actionsImports ?? [])].sort();
    if (fromActions.length > 0) {
      fail(
        `src/main/machines/remote-history.ts imports ${fromActions.join(', ')} ` +
          `from ../actions/. It imports nothing from there. That directory's ` +
          `own header says its argv allowlist, its gh spawn and its parser are ` +
          `imported directly only by its tests, Phase 105 already made that ` +
          `sentence stale for one module, and a second one would make it worse ` +
          `rather than fix it.`
      );
    }
    const guardLines = p107.sanitizeRefNamesLines ?? [];
    if (guardLines.length > 0) {
      fail(
        `src/main/machines/remote-history.ts names sanitizeRefNames on code ` +
          `line(s) ${guardLines.join(', ')}. It names it in prose and nowhere ` +
          `else. The walk is --branches --tags --remotes, so no ref name is a ` +
          `value at any point and there is nothing for that guard to sanitise. ` +
          `A call here would mean a ref name had become a value again.`
      );
    }
  }
  // 57j. THE EXECUTABLE FORM OF THE TIER STAYING AT 2.
  if (p107.page !== 50 || p107.ceiling !== 500) {
    fail(
      `REMOTE_HISTORY_PAGE is ${String(p107.page)} and ` +
        `REMOTE_HISTORY_MAX_COMMITS is ${String(p107.ceiling)}. They are 50 ` +
        `and 500. One commit is about 270 base64 bytes, so 500 is about ` +
        `135,000 bytes in one answer and 20,000 would be 5,400,000. The Phase ` +
        `107 entry says the tier rises to 3 if paging lets a person ask for ` +
        `20,000 commits, and this pair is what stops them asking.`
    );
  }
  // 57k. The write door did not move, and the catalogue grew by exactly one.
  const p107Writers = (data.remoteRun ?? {}).writers ?? [];
  if (JSON.stringify(p107Writers) !== JSON.stringify(ALLOWED_WRITERS)) {
    fail(
      `the catalogue's write scripts are ${p107Writers.join(', ') || 'none'}. ` +
        `They are exactly ${ALLOWED_WRITERS.join(', then ')}. Phase 107 added ` +
        `a read and nothing about what Tortie may write on another computer ` +
        `moved. Phase 101 added the third writer and this check reads the one ` +
        `allowlist rather than a copy of it.`
    );
  }
  const p107Count = ((data.remoteRun ?? {}).scripts ?? []).length;
  // Phase 109 moved this count from eighteen to nineteen by one read, Phase
  // 101 moved it from nineteen to twenty by one write, and Phase 102 moved it
  // from twenty to twenty two by two writes.
  if (p107Count !== REMOTE_SCRIPT_COUNT) {
    fail(
      `the catalogue holds ${String(p107Count)} script(s). It holds twenty ` +
        `two, of which five write.`
    );
  }
  // 57l. NO TIMER, ANYWHERE. Main cannot see a commit made on another computer,
  //      so a timer here would read a machine nobody asked it to read.
  if (p107.storePresent !== true) {
    fail(
      'src/renderer/scm/remote-history.ts is not there, so the History group ' +
        'on a remote tab has no store behind it.'
    );
  } else if ((p107.storeTimers ?? []).length > 0) {
    fail(
      `src/renderer/scm/remote-history.ts names ` +
        `${p107.storeTimers.join(', ')}. It names none of them. A read happens ` +
        `on the first expand, on Load more, and at the moments Phase 230's ` +
        `shared hook names (src/renderer/machines/use-remote-reread.ts), ` +
        `every one of them caused by something outside the store. Main cannot ` +
        `see a commit made on another computer, so there is nothing for a ` +
        `timer to notice and everything for it to cost.`
    );
  }
  // 57m. THE EXECUTABLE FORM OF THE PHASE 99 HONESTY GAP NOT REPEATING.
  if (p107.panelPresent !== true) {
    fail(
      'src/renderer/scm/RemoteHistorySection.tsx is not there, so nothing ' +
        'draws the commits this feature reads.'
    );
  } else {
    const drawn = p107.panelHonestyFields ?? [];
    const wanted = ['hasMore', 'atCeiling', 'divergenceTruncated'];
    const absent = wanted.filter((one) => !drawn.includes(one));
    if (absent.length > 0) {
      fail(
        `src/renderer/scm/RemoteHistorySection.tsx does not name ` +
          `${absent.join(', ')}. It names all three. Each one says something ` +
          `was cut: hasMore says older commits exist, atCeiling says Tortie ` +
          `will not read further, and divergenceTruncated says an older commit ` +
          `is drawn without a mark whether it has one or not. Phase 99 carried ` +
          `a truncation flag through main that the panel never read, and a cut ` +
          `list drew as a whole one.`
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 58. Phase 108. The Context of a folder on another machine, the one
// precedence table, and the caps that keep one call small
// ---------------------------------------------------------------------------
//
// A person can now read, on a tab whose project lives on another machine, the
// skills, MCP servers, hooks, plugins and instruction files the agents THERE
// will load. Three properties carry this feature and all three are checked
// here rather than promised.
//
//   THERE IS NO SECOND TABLE. The reader that resolves the per agent
//   precedence runs UNCHANGED on this Mac, and the far side only lists
//   directories and sends file bytes back. `npm run conformance:context`
//   proves the matrix itself; condition 58d proves the remote path cannot hold
//   a copy, because the driver imports `scanContext` and nothing from
//   `agent-context`, and the recording filesystem imports nothing from the
//   machines domain.
//
//   REMOTE CONTEXT IS A READ AND NOTHING ELSE. Install, enable and pin are
//   refused permanently, the catalogue's write list does not move, and
//   `context-read` names no git verb at all because context is not a git
//   question.
//
//   THE HONEST SENTENCES ARE REAL. A remote list says it came from the
//   machine, a remote list says nested project skills are not in it, and a cut
//   list says it was cut. Phase 99 carried a truncation flag through main that
//   the panel never read, and condition 58h is what stops that repeating.
//
// Every check below reads one compiled script text, compiled constants and
// four source files. It starts nothing, opens no file under the person's home,
// contacts no machine and makes no request.

{
  const p108 = data.phase108 ?? {};
  const script = p108.script ?? null;
  // 58a. The catalogue holds twenty two scripts and the write list moved twice
  //      since Phase 108, in Phase 101 and again in Phase 102.
  const p108Writers = (data.remoteRun ?? {}).writers ?? [];
  if (JSON.stringify(p108Writers) !== JSON.stringify(ALLOWED_WRITERS)) {
    fail(
      `the catalogue's write scripts are ${p108Writers.join(', ') || 'none'}. ` +
        `They are exactly ${ALLOWED_WRITERS.join(', then ')}. Phase 108 added ` +
        `a read and nothing about what Tortie may write on another computer ` +
        `moved. Phase 101 added the third writer and this check reads the one ` +
        `allowlist rather than a copy of it.`
    );
  }
  const p108Count = ((data.remoteRun ?? {}).scripts ?? []).length;
  if (p108Count !== REMOTE_SCRIPT_COUNT) {
    fail(
      `the catalogue holds ${String(p108Count)} script(s). It holds twenty ` +
        `two, of which five write. Phase 109 moved that number from eighteen by ` +
        `one read, being agents-find, Phase 101 moved it from nineteen by one ` +
        `write, being file-put, and Phase 102 moved it from twenty by two ` +
        `writes, being dir-new and entry-rename.`
    );
  }
  // 58b. The row's own shape. Rules 1 to 5 are asserted for every script by
  // the generic conditions 35 to 40; this pins what is particular to this row.
  if (script === null) {
    fail(
      'the catalogue holds no script called context-read, so the Context view ' +
        'on a tab whose project lives on another machine has nothing to ask.'
    );
  } else {
    if (script.mode !== 'read' || script.params !== 3) {
      fail(
        `context-read is a ${String(script.mode)} taking ` +
          `${String(script.params)} value(s). It is a read taking three, being ` +
          `the list of directories to enumerate, the depth, and the list of ` +
          `files to read back.`
      );
    }
    if (p108.readsListsIntoLocals !== true || p108.splitsUnderIfs !== true) {
      fail(
        `context-read reads its lists ` +
          `${p108.readsListsIntoLocals === true ? 'into local names' : 'WITHOUT local names'} ` +
          `and ${p108.splitsUnderIfs === true ? 'splits under IFS' : 'DOES NOT split under IFS'}. ` +
          `Each list is read once, in quotes, into a local name, and the word ` +
          `splitting happens on that local name under IFS set to a newline. ` +
          `That is the program-find shape, being condition 46's precedent, ` +
          `because a bare positional in a for loop would end rule 2 of the ` +
          `catalogue.`
      );
    }
    // 58c. Context is not a git question.
    const verbs = [...(p108.gitVerbs ?? [])].sort();
    if (verbs.length > 0) {
      fail(
        `context-read names git ${verbs.join(', ')}. It names NO git verb at ` +
          `all. Context is not a git question, and a git verb appearing here ` +
          `would be a widening no phase asked for.`
      );
    }
  }
  // 58d. NO SECOND TABLE, in its executable form (research 57 i7 section 6.3).
  if (p108.driverPresent !== true) {
    fail(
      'src/main/machines/remote-agent-context.ts is not there, so the Context ' +
        'view on a tab whose project lives on another machine has nothing ' +
        'behind it.'
    );
  } else {
    if (p108.driverImportsScan !== true) {
      fail(
        'src/main/machines/remote-agent-context.ts does not import ' +
          'scanContext from ../context/scan. The remote path reuses the one ' +
          'reader whole; anything else is a second reader whose answers the ' +
          'matrix gate never sees.'
      );
    }
    const driverImports = p108.driverImports ?? [];
    const forbidden = driverImports.filter(
      (one) => one.includes('agent-context') || one === 'node:fs'
    );
    if (forbidden.length > 0) {
      fail(
        `src/main/machines/remote-agent-context.ts imports ` +
          `${forbidden.join(', ')}. It imports neither agent-context nor ` +
          `node:fs: the precedence table stays in the one file ` +
          `conformance:context reads, and the driver reads no disk of its own.`
      );
    }
    if (p108.driverNamesAtTable === true) {
      fail(
        'src/main/machines/remote-agent-context.ts declares location rows of ' +
          'its own. The declared locations live in agent-context.ts and ' +
          'nowhere else, so a remote tab cannot draw a ladder the local panel ' +
          'would not draw.'
      );
    }
  }
  if (p108.recordingPresent !== true) {
    fail(
      'src/main/context/recording-fs.ts is not there, so the remote read has ' +
        'no filesystem to run the reader over.'
    );
  } else {
    const machineImports = (p108.recordingImports ?? []).filter((one) =>
      one.includes('machines')
    );
    if (machineImports.length > 0) {
      fail(
        `src/main/context/recording-fs.ts imports ${machineImports.join(', ')} ` +
          `from the machines domain. It is pure and it faces the reader only, ` +
          `so the context domain cannot grow a dependency on a connection.`
      );
    }
  }
  // 58e. NO TIMER, ANYWHERE. Main cannot see a file change on another
  // computer, so a timer would read a machine nobody asked it to read.
  if ((p108.driverTimers ?? []).length > 0) {
    fail(
      `src/main/machines/remote-agent-context.ts names ` +
        `${p108.driverTimers.join(', ')}. It names none of them. A read ` +
        `happens when the view opens, when the project changes, on Refresh ` +
        `and at the moments Phase 230's shared hook names, and never on a clock.`
    );
  }
  if (p108.storePresent !== true) {
    fail(
      'src/renderer/context/store.ts is not there, so nothing drives the ' +
        'Context view at all.'
    );
  } else if ((p108.storeTimers ?? []).length > 0) {
    fail(
      `src/renderer/context/store.ts names ${p108.storeTimers.join(', ')}. ` +
        `It names none of them, for the reason condition 57l gives about the ` +
        `history store: main cannot see a change on another computer, so ` +
        `there is nothing for a timer to notice and everything for it to cost.`
    );
  }
  // 58f. The three environment names that move a configuration directory.
  {
    const printed = p108.machineFactsPrints ?? [];
    const wanted = ['claude_config_dir', 'xdg_config_home', 'xdg_state_home'];
    const absent = wanted.filter((one) => !printed.includes(one));
    if (absent.length > 0) {
      fail(
        `machine-facts does not print ${absent.join(', ')}. It prints all ` +
          `three. Without them a remote read points at ~/.claude on a machine ` +
          `where the person moved their configuration, and the panel draws an ` +
          `empty Skills section and is wrong rather than empty.`
      );
    }
  }
  // 58g. The caps hold, and the head -c literal is the compiled constant.
  if (p108.listMax !== 100000) {
    fail(
      `CONTEXT_READ_LIST_MAX_BYTES is ${String(p108.listMax)}. It is 100,000, ` +
        `the per call cap on the read list: a longer list becomes more calls ` +
        `in the same pass, and the composed command stays inside the one ` +
        `131,072 byte argument the far side's shell accepts.`
    );
  }
  if (p108.fileMax !== 33554432 || p108.headCapLiteral !== 33554432) {
    fail(
      `CONTEXT_READ_FILE_MAX_BYTES is ${String(p108.fileMax)} and the head -c ` +
        `literal in context-read is ${String(p108.headCapLiteral)}. Both are ` +
        `33,554,432, which is the reader's own bigJsonMaxBytes. Two copies of ` +
        `one number is how one of them goes stale, and this is the check that ` +
        `holds them together.`
    );
  }
  if (p108.maxPasses !== 8) {
    fail(
      `CONTEXT_READ_MAX_PASSES is ${String(p108.maxPasses)}. It is 8, the ` +
        `reader's own dependency depth: roots, children, plugins, then ` +
        `@import at its maxImportDepth of 5. Research 57 section 7.3 calls 8 ` +
        `the honest ceiling.`
    );
  }
  if (p108.enumDepth !== 2) {
    fail(
      `CONTEXT_ENUM_DEPTH is ${String(p108.enumDepth)}. It is 2. Depth 2 is ` +
        `what keeps pass 2 from becoming two passes, and blind depth 7 on ` +
        `~/.claude/plugins costs 1.37 MB to find 149 files, so plugin roots ` +
        `are asked by name after the manifest parse instead.`
    );
  }
  // 58h. The renderer's cut line is real, so a cut list cannot draw as a
  // whole one. PHASE 228 INVERTED THE OTHER TWO THIRDS OF THIS CONDITION.
  // Until then it required the view to name `contextOnMachineLine` and
  // `CONTEXT_NESTED_NOT_LISTED` as well, two standing note lines under the
  // rows saying the list came from the machine and that nested project
  // skills are not listed. The operator's rule of 2026-09-07 is that a
  // remote tab feels almost identical to a local one, and a local tab draws
  // no such paragraph, so the two came off the face and out of the copy, and
  // this condition now fails if either name comes back. The cut line is
  // different in kind: it is drawn only when the pass cap ended the read with
  // paths unread, and a cut list drawn as a whole one is the Phase 99 defect.
  if (p108.viewPresent !== true) {
    fail(
      'src/renderer/context/ContextView.tsx is not there, so nothing draws ' +
        'the configuration this feature reads.'
    );
  } else {
    const drawn = p108.viewHonestyNames ?? [];
    if (!drawn.includes('contextCutLine')) {
      fail(
        `src/renderer/context/ContextView.tsx does not name contextCutLine. ` +
          `It says the pass cap cut the list. Phase 99 carried a truncation ` +
          `flag through main that the panel never read, and a cut list drew ` +
          `as a whole one.`
      );
    }
    const returned = ['contextOnMachineLine', 'CONTEXT_NESTED_NOT_LISTED'].filter(
      (one) => drawn.includes(one)
    );
    if (returned.length > 0) {
      fail(
        `src/renderer/context/ContextView.tsx names ${returned.join(', ')}. ` +
          `Phase 228 took the standing note lines off the remote Context face ` +
          `on the operator's rule of 2026-09-07, because a local tab carries ` +
          `no such paragraph. A limit that is genuinely different is a ` +
          `disabled control with one short label, never a paragraph.`
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 46 to 48. Phase 84. The program search, the third environment name and the
// key Tortie made
// ---------------------------------------------------------------------------
//
// Every check below reads a compiled constant or a composed argv. None of them
// starts a process, opens a file under the person's home, or contacts a
// machine.

const p84 = data.phase84 ?? {};

{
  // 46. `program-find` walks two LISTS, and rule 2 of the catalogue says every
  //     positional is read as "$1" to "$9" and is always quoted. `for d in $2`
  //     would be a bare positional and rule 2 would be gone. So each list is
  //     read once, in quotes, into a local name, and the word splitting happens
  //     on that local name under IFS.
  const find = p84.programFind ?? null;
  if (find === null) {
    fail(
      'the catalogue holds no script called program-find, so an agent ' +
        'installed anywhere but a machine\'s login shell list cannot be found ' +
        'on it and a create of that agent is refused up front.'
    );
  } else {
    if (find.mode !== 'read' || find.params !== 3) {
      fail(
        `program-find is a ${String(find.mode)} taking ${String(find.params)} ` +
          `value(s). It is a read taking three, being the name, the machine's ` +
          `own list and the install folders.`
      );
    }
    if ((find.bareLoops ?? []).length > 0) {
      fail(
        `program-find walks a bare positional: ${find.bareLoops.join(', ')}. ` +
          `Every positional is read as "$1" to "$9" and is always quoted, and a ` +
          `loop over a bare one ends that rule for the whole catalogue.`
      );
    }
    for (const one of find.assignments ?? []) {
      if (one.at < 0) {
        fail(
          `program-find never reads its ${one.name} list into a local name. A ` +
            `list has to be read once, in quotes, before anything splits it.`
        );
      } else if (one.loopAt < 0) {
        fail(`program-find assigns ${one.name} and no loop walks it.`);
      } else if (one.at > one.loopAt) {
        fail(
          `program-find walks its ${one.name} list at byte ` +
            `${String(one.loopAt)} and assigns it at byte ${String(one.at)}, so ` +
            `the loop reads a name that has not been read yet.`
        );
      }
    }
    if (find.redirects !== 0) {
      fail(
        `program-find carries ${String(find.redirects)} redirection(s). It only ` +
          `asks whether a file is executable, so it writes nothing anywhere and ` +
          `redirects nothing at all.`
      );
    }
    // PHASE 109 EXTENDED THIS CONDITION. Every execute test carries a file
    // test beside it, in both loops. `[ -x ]` alone passed a DIRECTORY with
    // the execute bit, and that path reached `argv[0]` and the manifest row.
    if (find.fileTests !== 2 || find.executeTests !== 2) {
      fail(
        `program-find pairs ${String(find.fileTests)} file test(s) with ` +
          `${String(find.executeTests)} execute test(s). It walks two lists, ` +
          `so it holds exactly two of each, and every execute test stands ` +
          `beside a file test: a directory carrying the execute bit is not a ` +
          `program, and through this script it reached the manifest row.`
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 59. Phase 109. The batched agent search, held to condition 46's shape
// ---------------------------------------------------------------------------
//
// Every check below reads one compiled script text out of the probe's answer.
// None of them starts a process, opens a file under the person's home, or
// contacts a machine.

{
  const batch = (data.phase109 ?? {}).agentsFind ?? null;
  if (batch === null) {
    fail(
      'the catalogue holds no script called agents-find, so a tab on another ' +
        'machine greys its agent tiles from THIS Mac\'s scan and the board ' +
        'lies about what that machine has.'
    );
  } else {
    if (batch.mode !== 'read' || batch.params !== 3) {
      fail(
        `agents-find is a ${String(batch.mode)} taking ${String(batch.params)} ` +
          `value(s). It is a read taking three, being the machine's own list, ` +
          `the install folders and the record lines.`
      );
    }
    if ((batch.bareLoops ?? []).length > 0) {
      fail(
        `agents-find walks a bare positional: ${batch.bareLoops.join(', ')}. ` +
          `Every positional is read as "$1" to "$9" and is always quoted, and ` +
          `a loop over a bare one ends that rule for the whole catalogue.`
      );
    }
    for (const one of batch.assignments ?? []) {
      if (one.at < 0) {
        fail(
          `agents-find never reads its ${one.name} value into a local name. A ` +
            `list has to be read once, in quotes, before anything splits it.`
        );
      } else if (one.loopAt < 0) {
        fail(`agents-find assigns ${one.name} and no loop walks it.`);
      } else if (one.at > one.loopAt) {
        fail(
          `agents-find walks its ${one.name} value at byte ` +
            `${String(one.loopAt)} and assigns it at byte ${String(one.at)}, ` +
            `so the loop reads a name that has not been read yet.`
        );
      }
    }
    if (batch.redirects !== 0) {
      fail(
        `agents-find carries ${String(batch.redirects)} redirection(s). It ` +
          `only asks whether files are executable, so it writes nothing ` +
          `anywhere and redirects nothing at all.`
      );
    }
    if (batch.splitsFoldersUnderIfs !== true || batch.splitsRecordsUnderIfs !== true) {
      fail(
        'agents-find does not split folders under IFS=: and records under a ' +
          'newline IFS. The colon is how every folder list is written, and ' +
          'the newline is the one separator a configured path can never hold.'
      );
    }
    if (batch.fileTests !== 3 || batch.executeTests !== 3) {
      fail(
        `agents-find pairs ${String(batch.fileTests)} file test(s) with ` +
          `${String(batch.executeTests)} execute test(s). It walks three ` +
          `lists, so it holds exactly three of each, and every execute test ` +
          `stands beside a file test from birth so it can never disagree with ` +
          `program-find about a directory carrying the execute bit.`
      );
    }
    if (batch.namesUnreadable !== true) {
      fail(
        'agents-find never names its unreadable section. Without it a `none` ' +
          'computed while a folder on the search list could not be read would ' +
          'read as a positive absent, and a positive absent is the one answer ' +
          'allowed to grey a tile.'
      );
    }
  }
}

{
  // 47. The set a person's safety is argued from. Phase 84 proposed a third
  //     name and step 17c of build/probe-execplane.mjs refused it: a pane takes
  //     its PATH from the server rather than from the session environment, so
  //     the pair would have crossed to another computer and changed nothing.
  //     An allowance nothing uses is a widening for nothing.
  const allowed = [...(p84.envAllowed ?? [])].sort();
  if (JSON.stringify(allowed) !== JSON.stringify(['GMUX_MANAGED', 'GMUX_SESSION_ID'])) {
    fail(
      `Tortie may put ${String(allowed.length)} name(s) on a session on another ` +
        `machine, being ${allowed.join(', ') || 'none'}. It is exactly the two ` +
        `identity variables. A value on a new-session line stands in two ` +
        `process tables at once for the life of the create, and no Linux ` +
        `machine has been measured for who can read them.`
    );
  }
  if (p84.envMeasuredAndRefused !== 'PATH') {
    fail(
      `the name Phase 84 measured and did not add reads ` +
        `${JSON.stringify(p84.envMeasuredAndRefused)}. It is PATH, and a round ` +
        `that changes this line has to read the measurement in ` +
        `src/main/machines/remote-env.ts first.`
    );
  }
  if (allowed.includes(String(p84.envMeasuredAndRefused))) {
    fail(
      `${String(p84.envMeasuredAndRefused)} is in the allowed set. Step 17c of ` +
        `build/probe-execplane.mjs measured that an -e pair for it does not ` +
        `reach a pane, so sending it would put a value on a command line on ` +
        `another computer for no effect at all.`
    );
  }
}

{
  // 48. The key the Install button writes, named on every command.
  //
  // Before Phase 84 that file was used by nothing: `IdentityFile` and a bare
  // `-i` appeared zero times under src/main/machines/, so every sign in
  // depended on whatever key the person happened to have loaded.
  const identity = p84.identity ?? {};
  const named = identity.named ?? [];
  if (named.length !== 1) {
    fail(
      `a command for a machine with a key names ${String(named.length)} ` +
        `identity file(s). It names exactly one, being the key Tortie made for ` +
        `that machine.`
    );
  } else {
    const value = String(named[0]).slice('IdentityFile='.length);
    if (value !== `"${identity.keyPath}"`) {
      fail(
        `the identity file option carries ${value} and Tortie's own key for ` +
          `that machine is at "${identity.keyPath}". Naming any other file ` +
          `would offer a key nobody agreed to.`
      );
    }
    if (!String(identity.keyPath ?? '').startsWith(String(identity.keyDir ?? '\u0000'))) {
      fail(
        `Tortie named ${identity.keyPath}, which is not inside the folder it ` +
          `keeps machine keys in, being ${identity.keyDir}.`
      );
    }
    if (!value.startsWith('"') || !value.endsWith('"')) {
      fail(
        'the identity file path is unquoted. The client reads that value as a ' +
          "list separated by spaces, and Tortie's own data directory has a " +
          'space in its name on every Mac.'
      );
    }
  }
  if ((identity.identitiesOnly ?? []).length > 0) {
    fail(
      'a command carries IdentitiesOnly. It is deliberately NOT set: it would ' +
        "tell the client to offer Tortie's key and nothing else, and the " +
        'operator\'s Mac Pro works today through a key he loaded himself. ' +
        'Tortie names its own key IN ADDITION to whatever the person has.'
    );
  }
  if ((identity.bareArgv ?? []).some((one) => String(one).includes('IdentityFile'))) {
    fail(
      'a command for a machine Tortie has made no key for still names an ' +
        'identity file. Naming a file that is not there makes the client print ' +
        'a warning on every command for nothing.'
    );
  }
}

process.stdout.write(
  `\nTortie may put ${String((p84.envAllowed ?? []).length)} environment name(s) on a ` +
    `session on another machine, being ${(p84.envAllowed ?? []).join(', ')}. ` +
    `${String(p84.envMeasuredAndRefused)} was measured and is not one of them, because a ` +
    `pane takes its list of folders from the server rather than from the session.\n`
);
process.stdout.write(
  `Tortie's own key for one machine is named as ` +
    `${(p84.identity?.named ?? []).join(', ') || '(nothing)'}, and IdentitiesOnly appears ` +
    `${String((p84.identity?.identitiesOnly ?? []).length)} time(s), so the person's own ` +
    `loaded keys are still offered.\n`
);

// ---------------------------------------------------------------------------
// Phase 69's tables
// ---------------------------------------------------------------------------

process.stdout.write(
  '\nverb                 repeat  kind          reason      guard\n'
);
process.stdout.write('-'.repeat(80) + '\n');
for (const row of data.ledger ?? []) {
  process.stdout.write(
    `${pad(row.verb, 20)} ${pad(row.repeat, 7)} ${pad(row.kind, 13)} ${pad(
      `${String(row.reasonLength)} chars`,
      11
    )} ${String(row.guard ?? '')}\n`
  );
}
process.stdout.write(
  `nothing else may cross to a machine. These ` +
    `${String((data.forbiddenVerbs ?? []).length)} are absent and stay absent: ` +
    `${(data.forbiddenVerbs ?? []).join(', ')}.\n`
);
process.stdout.write(
  `send-keys is on the ledger as the one unsafe row, and ` +
    `${String((data.armedResumeCallFiles ?? []).length)} file(s) may name the ` +
    `door that sends it: ${(data.armedResumeCallFiles ?? []).join(', ')}. The ` +
    `argv it composes is ${(data.armedResumeArgv ?? [])
      .slice(0, 4)
      .join(' ')} <text>, which is five elements and no key press.\n`
);
process.stdout.write(
  `the counter that decides whether it landed reads a wrapped screen as ` +
    `${String((data.armedResumeWrapCounts ?? {}).onceWrapped)} copy for one ` +
    `send, ${String((data.armedResumeWrapCounts ?? {}).twiceWrapped)} for two ` +
    `sends, and ${String((data.armedResumeWrapCounts ?? {}).absent)} for a ` +
    `screen holding only a prompt.\n`
);

process.stdout.write('\noption                       scope  value                          conf\n');
process.stdout.write('-'.repeat(80) + '\n');
for (const row of data.serverOptions ?? []) {
  process.stdout.write(
    `${pad(row.name, 28)} ${pad(row.scope, 6)} ${pad(
      JSON.stringify(row.value),
      30
    )} ${row.agrees ? 'agrees' : 'DISAGREES'}\n`
  );
}

process.stdout.write('\nremote tmux  exec measured  control measured  measured on\n');
process.stdout.write('-'.repeat(70) + '\n');
for (const row of data.remoteVersions ?? []) {
  process.stdout.write(
    `${pad(row.version, 12)} ${pad(row.exec ? 'yes' : 'NO', 14)} ${pad(
      row.control ? 'YES' : 'no',
      17
    )} ${String(row.measuredAt)}\n`
  );
}

process.stdout.write(
  `\nthe local composition matched ab94847 on ` +
    `${(data.localRows ?? []).filter((r) => r.equal).length} of ` +
    `${(data.localRows ?? []).length} argument vectors.\n`
);
process.stdout.write(
  `a remote command is: ${String(data.remoteFile)} ${(data.remoteArgv ?? []).join(' ')}\n`
);
process.stdout.write(
  `the last argument above is ONE argument, and the tmux call inside it is: ` +
    `${(data.remoteCall ?? []).join(' ')}\n`
);
process.stdout.write(
  `the connection it keeps open is named ${String(data.controlPath)}, ` +
    `${String(data.controlPathBytes)} bytes of a ${String(
      data.controlPathMaxBytes
    )} byte budget, in a directory created mode ` +
    `${Number(data.controlDirMode).toString(8)}.\n`
);
process.stdout.write(
  `a dropped link becomes an error in about ` +
    `${String(
      Number(data.keepalive?.interval) * Number(data.keepalive?.countMax)
    )} s, from ServerAliveInterval ${String(
      data.keepalive?.interval
    )} and ServerAliveCountMax ${String(data.keepalive?.countMax)}.\n`
);
process.stdout.write(
  `${(data.goldenFiles ?? []).length} golden file(s) are on disk, captured from ` +
    `${String(data.goldenManifest?.sshClient ?? 'an unrecorded client')} against ` +
    `${String(data.goldenManifest?.remoteTmux ?? 'an unrecorded tmux')}. ` +
    `${(data.goldenManifest?.noGolden ?? []).length} class(es) have none, each ` +
    `with its reason recorded.\n`
);

// ---------------------------------------------------------------------------
// Phase 70's tables
// ---------------------------------------------------------------------------

process.stdout.write('\nattach name                matches b660df9 + -T hyperlinks\n');
process.stdout.write('-'.repeat(50) + '\n');
for (const row of attachLocalRows) {
  process.stdout.write(`${pad(row.name, 26)} ${row.equal ? 'yes' : 'NO'}\n`);
}
process.stdout.write(
  `a remote attach is: ${String(data.attachRemoteFile)} ${attachRemoteArgv.join(
    ' '
  )}\n`
);
process.stdout.write(
  `a remote create is: ${(data.remoteCreateArgv ?? []).join(' ')}\n`
);
process.stdout.write(
  `the list format prints ${String(listFields.length)} space separated ` +
    `field(s), every one wrapped in tmux's own quoting, the last ${String(
      (data.remoteListFreeForm ?? []).length
    )} of which are free form.\n`
);
// ---------------------------------------------------------------------------
// Phase 71's table
// ---------------------------------------------------------------------------

process.stdout.write('\nevent            rows         may restore  verdict\n');
process.stdout.write('-'.repeat(56) + '\n');
for (const row of truthVerdicts) {
  process.stdout.write(
    `${pad(row.event, 16)} ${pad(row.rows, 12)} ${pad(row.restorable, 12)} ${row.verdict}\n`
  );
}
process.stdout.write(
  `restore is offered on exactly the ${String(
    truthVerdicts.filter((row) => row.restorable === 'yes').length
  )} arm(s) where a machine answered and its answer did not hold the session. ` +
    `No arm produces needs_input. A machine Tortie cannot see produces ` +
    `unknown, never restorable and never exited.\n`
);

// ---------------------------------------------------------------------------
// Phase 72's tables
// ---------------------------------------------------------------------------

process.stdout.write('\nrestore gate input                             offered  refusal\n');
process.stdout.write('-'.repeat(80) + '\n');
for (const row of gateVerdicts) {
  process.stdout.write(
    `${pad(row.input, 46)} ${pad(row.offered, 8)} ${pad(row.refusal, 14)} ${row.verdict}\n`
  );
}
process.stdout.write(
  `the arms are asked in this order and the first true one is the sentence a ` +
    `person reads: ${(data.gateRefusals ?? []).join(', ')}.\n`
);
process.stdout.write(
  `the fault matrix has ${String(
    (data.matrixAppRows ?? []).length
  )} row(s), every one of them graded by build/remote-matrix.mjs, and the app ` +
    `half is reachable as a harness mode: ` +
    `${data.matrixModeRegistered === true ? 'yes' : 'NO'}.\n`
);

process.stdout.write(
  `node-pty is imported by ${String(
    new Set((data.machinePtyMentions ?? []).map((hit) => hit.file)).size
  )} file(s) under src/main/machines/ and ${String(
    new Set((data.attachPtyMentions ?? []).map((hit) => hit.file)).size
  )} under src/main/attach/. Nothing under machines imports anything under ` +
    `attach (${String((data.machineAttachImports ?? []).length)} hit(s)).\n`
);

// ---------------------------------------------------------------------------
// Phase 79.1's table
// ---------------------------------------------------------------------------

process.stdout.write('\nkey install fact     hash moves  verdict\n');
process.stdout.write('-'.repeat(48) + '\n');
for (const row of keyVerdicts) {
  process.stdout.write(`${pad(row.field, 20)} ${pad(row.moves, 11)} ${row.verdict}\n`);
}
process.stdout.write(
  `the machine execution hash still covers ${data.hashedKeys.join(', ')} and did ` +
    `not gain a field for this. Installing a key is a second agreement with its ` +
    `own hash, ${String(key.algorithm)}, and the two hashes are ` +
    `${key.base === key.machineHash ? 'THE SAME' : 'different'} values.\n`
);
process.stdout.write(
  `the install writes ${String(key.remoteFilePath)} on the other machine and ` +
    `keeps the private half at ${String(key.keyDir)}.\n`
);
process.stdout.write(
  `a key install is: ${(key.argv ?? []).join(' ')}\n`
);
process.stdout.write(
  `${String((key.hostileLines ?? []).length)} hostile public key line(s) were ` +
    `tried and every one produced no argv at all. ` +
    `${String((key.hostilePaths ?? []).length)} hostile machine id(s) all landed ` +
    `inside ${String(key.keyDir)}.\n`
);

// ---------------------------------------------------------------------------
// Phase 73's table
// ---------------------------------------------------------------------------

process.stdout.write('\nremote script   mode   values  bytes  quoting\n');
process.stdout.write('-'.repeat(56) + '\n');
for (const row of scriptVerdicts) {
  process.stdout.write(
    `${pad(row.id, 15)} ${pad(row.mode, 6)} ${pad(row.params, 7)} ${pad(
      row.bytes,
      6
    )} ${row.quoting}\n`
  );
}
process.stdout.write(
  `${String((run.writers ?? []).length)} of ${String(
    (run.scripts ?? []).length
  )} script(s) write, being ${(run.writers ?? []).join(', ')}. Nothing else ` +
    `Tortie sends to a machine can change a byte there.\n`
);
process.stdout.write(
  `the largest image the contract allows is ${String(
    run.imageMaxBytes
  )} bytes, which composes a ${String(
    run.biggestImageCommand?.bytes
  )} byte command against a ${String(run.maxBytes)} byte limit on one argument ` +
    `of a Linux login shell. That limit is the kernel's own constant and it was ` +
    `NOT measured here, because no Linux machine was contacted.\n`
);
process.stdout.write(
  `${String(
    scripts.reduce((sum, row) => sum + (row.gitCalls ?? []).length, 0)
  )} git command(s) run on a machine across the whole catalogue: ` +
    `${scripts
      .flatMap((row) =>
        (row.gitCalls ?? []).map(
          (call) =>
            `${row.id}:${call.verb}${
              READ_ONLY_GIT_VERBS.has(call.verb)
                ? ' (read)'
                : call.prompt && call.gcm
                  ? ' (no prompt)'
                  : ' (CAN PROMPT)'
            }`
        )
      )
      .join(', ')}. ` +
    `${Object.entries(EXTRA_GIT_VERBS)
      .map(([id, verbs]) => `Only ${id} may name ${verbs.join(' or ')}`)
      .join('. ')}.\n`
);
process.stdout.write(
  `execRemoteShell is called from ${String(
    (run.shellCallers ?? []).length
  )} file(s): ${(run.shellCallers ?? []).join(', ')}. The door in remote-run.ts ` +
    `is the only one that sends a catalogue script.\n`
);

// ---------------------------------------------------------------------------
// Phase 98's line
// ---------------------------------------------------------------------------

{
  const search = (data.phase98 ?? {}).repoSearch ?? null;
  process.stdout.write(
    search === null
      ? 'repo-search is NOT in the catalogue, so a search on a machine has no ' +
          'far side at all.\n'
      : `a search on a machine runs repo-search, a ${String(search.mode)} ` +
          `taking ${String(search.params)} value(s). It names git ` +
          `${[...(search.gitVerbs ?? [])].sort().join(' and ')}, it cuts its ` +
          `answer at ${String(search.declaredMaxBytes)} bytes on ` +
          `${String(search.branches)} branch(es) and says so in its own ` +
          `answer, and it names none of ${P98_FORBIDDEN}. No search engine is ` +
          `sent to any machine.\n`
  );
}

// ---------------------------------------------------------------------------
// Phase 99's line
// ---------------------------------------------------------------------------

{
  const files = (data.phase99 ?? {}).repoFiles ?? null;
  process.stdout.write(
    files === null
      ? 'repo-files is NOT in the catalogue, so Quick Open on a machine has no ' +
          'far side at all.\n'
      : `Quick Open on a machine runs repo-files, a ${String(files.mode)} ` +
          `taking ${String(files.params)} value(s). It names git ` +
          `${[...(files.gitVerbs ?? [])].sort().join(' and ')}, it carries at ` +
          `most ${String(files.declaredMaxPaths)} names, it cuts its answer at ` +
          `${String(files.declaredMaxBytes)} bytes on ` +
          `${String(files.branches)} branch(es) and says so in its own answer, ` +
          `and it names none of ${P99_FORBIDDEN}. It carries names and never ` +
          `file contents.\n`
  );
}

// ---------------------------------------------------------------------------
// Phase 320.2's line, where Phase 100's was: condition 54 turned around
// ---------------------------------------------------------------------------

{
  const exceptions = P3202_EXCEPTIONS.length;
  process.stdout.write(
    P3202.green === true
      ? `the Read Last Lines window is gone: none of its ${String(P3202_GONE_FILES.length)} files, and no ` +
          `spelling of its channel, its menu row, its store, its words or its knob in ${String(P3202.read)} ` +
          `text files under src/ (${String(exceptions)} named exception${exceptions === 1 ? '' : 's'}, still ` +
          'matching); copy-mode is on no ledger row, and capture-pane is still a read row with repeat class safe.\n'
      : 'the Read Last Lines window is NOT gone, or the scan that says so cannot be believed: condition 54 ' +
          'names what is back below.\n'
  );
}

// ---------------------------------------------------------------------------
// Phase 105's line
// ---------------------------------------------------------------------------

{
  const p105 = data.phase105 ?? {};
  const script = p105.script ?? null;
  process.stdout.write(
    script === null || p105.present !== true
      ? 'repo-facts or src/main/machines/remote-runs.ts is NOT there, so the ' +
          'Runs section on a tab whose project lives on another machine has no ' +
          'far side at all.\n'
      : `the Runs section on a machine runs repo-facts, a ${String(script.mode)} ` +
          `taking ${String(script.params)} value(s). It names git ` +
          `${[...(p105.gitVerbs ?? [])].sort().join(' and ')} and nothing else, ` +
          `it asks with --git-common-dir and never --absolute-git-dir, and it ` +
          `names none of ${P105_CREDENTIAL_WORDS}. The one gh command is ` +
          `${[...(p105.ghArgv ?? [])].slice(0, 6).join(' ')} …, it is composed ` +
          `on THIS MAC, the allowlist accepts it as a read, and no credential ` +
          `and no gh crosses the link.\n`
  );
}

// ---------------------------------------------------------------------------
// Phase 106's line
// ---------------------------------------------------------------------------

{
  const p106 = data.phase106 ?? {};
  const script = p106.script ?? null;
  process.stdout.write(
    script === null || p106.present !== true
      ? 'repo-branch or src/main/machines/remote-branch.ts is NOT there, so the ' +
          'Branch group on a tab whose project lives on another machine has no ' +
          'far side at all.\n'
      : `the Branch group on a machine runs repo-branch, a ${String(script.mode)} ` +
          `taking ${String(script.params)} value(s). It names git ` +
          `${[...(p106.gitVerbs ?? [])].sort().join(' and ')} and nothing else, ` +
          `it asks with --git-common-dir and never --absolute-git-dir, and its ` +
          `format plus %(subject) is BRANCH_FORMAT, so the far side and ` +
          `parseForEachRefBranches cannot drift. It names none of git fetch, ` +
          `git pull or git remote update, so the two counts are measured ` +
          `against the copy of the upstream that machine already had and ` +
          `nothing was fetched on it. It can never change what is checked out ` +
          `over there.\n`
  );
}

// Phase 107. What the History group on a remote tab runs, said out loud.
{
  const p107 = data.phase107 ?? {};
  const script = p107.script ?? null;
  process.stdout.write(
    script === null || p107.present !== true
      ? 'repo-history or src/main/machines/remote-history.ts is NOT there, so ' +
          'the History group on a tab whose project lives on another machine ' +
          'has no far side at all.\n'
      : `the History group on a machine runs repo-history, a ` +
          `${String(script.mode)} taking ${String(script.params)} value(s). It ` +
          `names git ${[...(p107.gitVerbs ?? [])].sort().join(', ')} and ` +
          `nothing else, it asks with --git-common-dir and never ` +
          `--absolute-git-dir, and the format it asks with is GRAPH_LOG_FORMAT ` +
          `itself, so the far side and parseGraphLog cannot drift. It walks ` +
          `--branches --tags --remotes and names none of --stdin, --all, ` +
          `refs/stash and refs/notes, so no ref name is a value at any point ` +
          `and sanitizeRefNames stays on this side of the link. It reads at ` +
          `most ${String(p107.ceiling)} commits in one answer, a page being ` +
          `${String(p107.page)}, which is about 135,000 base64 bytes at the ` +
          `ceiling against 5,400,000 for the 20,000 a local walk allows. The ` +
          `panel names all three of hasMore, atCeiling and ` +
          `divergenceTruncated, so nothing that was cut is drawn as whole. It ` +
          `names none of git fetch, git pull or git remote update, and it can ` +
          `never check out, branch or cherry pick over there.\n`
  );
}

// Phase 108. What the Context view on a remote tab runs, said out loud.
{
  const p108 = data.phase108 ?? {};
  const script = p108.script ?? null;
  process.stdout.write(
    script === null || p108.driverPresent !== true
      ? 'context-read or src/main/machines/remote-agent-context.ts is NOT ' +
          'there, so the Context view on a tab whose project lives on another ' +
          'machine has no far side at all.\n'
      : `the Context view on a machine runs context-read, a ` +
          `${String(script.mode)} taking ${String(script.params)} value(s). ` +
          `It names NO git verb, because context is not a git question. The ` +
          `reader that resolves the per agent precedence runs on this Mac and ` +
          `the far side only lists directories and sends file bytes back, so ` +
          `there is no second table and conformance:context proves the one ` +
          `matrix for both kinds of tab. machine-facts carries ` +
          `claude_config_dir, xdg_config_home and xdg_state_home, so the read ` +
          `follows a moved configuration directory. The list cap is ` +
          `${String(p108.listMax)} bytes per call, one file is cut at ` +
          `${String(p108.fileMax)} bytes by head -c, the walk depth is ` +
          `${String(p108.enumDepth)} and the pass cap is ` +
          `${String(p108.maxPasses)}. The panel names contextCutLine and ` +
          `neither standing note line Phase 228 took off, so a cut list never ` +
          `draws as a whole one and the remote face carries no paragraph the ` +
          `local face does not. It writes nothing, and install, enable and ` +
          `pin are refused on a remote tab permanently.\n`
  );
}


// ---------------------------------------------------------------------------
// 69 to 73. Phase 117. A create whose answer nobody could read
// ---------------------------------------------------------------------------
//
// THE NUMBERS ARE 69 TO 73 AND NOT 50 TO 54. The numbered list at the top of
// this file stops at 49 and the file already holds conditions up to 68, so the
// next free numbers are these. Nothing is renumbered.
//
// 69. The confirmation has other than three kinds, a kind maps to the wrong
//     action, or `dropRemoteRow` is called from anywhere but the ONE arm left,
//     being a proven absence. A durable row deleted from a second place is the
//     defect this phase closed coming back. PHASE 360 MOVED THE COUNT FROM TWO
//     TO ONE ON PURPOSE: the second arm was an answer that is not an
//     identifier, and Phase 360's spec step measured the far command running
//     anyway behind a login file that printed first (build/p360/SPEC.md §2.3),
//     so that arm deleted the only record of a running session. Such an answer
//     now goes to the same confirmation read and reaches this one arm only when
//     the machine answers that it holds no such session.
// 70. More than one production place writes `unknown` into a session's status
//     column, `markRemoteCreateUnconfirmed` has other than one caller, or the
//     create's unreachable arm does not call it. One writer is what makes the
//     column readable: a row reads `unknown` exactly when its create was never
//     confirmed and nothing has proved it either way since.
// 71. The classifier answers `provenAbsent` for anything but a completed answer
//     from tmux itself. The default sits on `unreachable`, and that default is
//     the whole of the fix.
// 72. The confirmation argv names `GMUX_SESSION_ID` on the line. MEASURED on
//     tmux 3.6a, 2026-08-17, and recorded in the header of
//     `src/main/machines/pane-env-rescue.ts`: naming the variable makes tmux
//     exit 1 for the ordinary case, so an error that says "not there" and an
//     error that says nothing become the same error. That is exactly the
//     distinction this phase exists to make.
// 73. The seed accepts a row naming this Mac, a row with no id or no machine,
//     or overwrites an entry the CURRENT run issued. The live record carries
//     the values this run sent and a seeded one carries what a past run
//     recorded, so the live one wins.
//
// The seventh restore arm is condition 26's business, because it is the gate's
// own table, and the four Phase 117 rows in GATE_AT_SPEC above are where it is
// checked.

{
  const p117 = data.phase117 ?? {};

  // --- 69. The three kinds, and one action each ----------------------------
  const kinds = [...(p117.kinds ?? [])];
  if (JSON.stringify(kinds) !== JSON.stringify(['present', 'provenAbsent', 'unreachable'])) {
    fail(
      `the create confirmation declares ${kinds.join(', ') || 'nothing'}. It ` +
        `is exactly present, provenAbsent and unreachable. A read with two ` +
        `answers is the read that deleted a row for a session that was running.`
    );
  }
  const WANTED_DISPOSITION = {
    present: 'bind',
    provenAbsent: 'dropRow',
    unreachable: 'keepUnknown'
  };
  for (const row of p117.dispositions ?? []) {
    const wanted = WANTED_DISPOSITION[String(row.kind)];
    if (wanted === undefined) {
      fail(`the confirmation produced a kind nobody named: ${String(row.kind)}`);
      continue;
    }
    if (row.disposition !== wanted) {
      fail(
        `a ${String(row.kind)} confirmation leads to ${String(row.disposition)} ` +
          `and it must lead to ${wanted}.`
      );
    }
  }
  const dropCallers = p117.dropCallers ?? [];
  if (dropCallers.length !== 1) {
    fail(
      `dropRemoteRow is called from ${String(dropCallers.length)} place(s) and ` +
        `there is exactly one: the arm where tmux itself answered that the ` +
        `session is not there. Every other failure keeps the row. Since Phase ` +
        `360 an answer that is not an identifier is no longer a second one, ` +
        `because the far command can run behind a login file that printed ` +
        `first (build/p360/SPEC.md §2.3).\n` +
        dropCallers.map((one) => `      ${one.file}:${String(one.line)}`).join('\n')
    );
  }
  if ((p117.dropNamedElsewhere ?? []).length > 0) {
    fail(
      `dropRemoteRow is named outside remote-sessions.ts, in ` +
        `${(p117.dropNamedElsewhere ?? []).join(', ')}. It deletes a durable ` +
        `row and it stays private to the module that writes them.`
    );
  }

  // --- 70. One writer, one reader ------------------------------------------
  const unknownWriters = p117.unknownWriters ?? [];
  if (unknownWriters.length !== 1) {
    fail(
      `${String(unknownWriters.length)} production place(s) write the unknown ` +
        `status into a session row, and there is exactly one, being ` +
        `markRemoteCreateUnconfirmed. A second writer makes the column mean ` +
        `two things and nothing can read it.\n` +
        unknownWriters.map((one) => `      ${one.file}:${String(one.line)}`).join('\n')
    );
  } else if (!String(unknownWriters[0].file).endsWith('remote-record.ts')) {
    fail(
      `the unknown status is written from ${String(unknownWriters[0].file)} ` +
        `and the one writer lives in src/main/machines/remote-record.ts.`
    );
  }
  const markCallers = p117.markCallers ?? [];
  if (markCallers.length !== 1) {
    fail(
      `markRemoteCreateUnconfirmed has ${String(markCallers.length)} caller(s) ` +
        `and it has exactly one, being the create's unreachable arm.\n` +
        markCallers.map((one) => `      ${one.file}:${String(one.line)}`).join('\n')
    );
  } else if (!String(markCallers[0].file).endsWith('remote-sessions.ts')) {
    fail(
      `markRemoteCreateUnconfirmed is called from ` +
        `${String(markCallers[0].file)} and its one caller is the create in ` +
        `src/main/machines/remote-sessions.ts.`
    );
  }
  if (p117.markDefinedIn !== 1 || p117.readerDefinedIn !== 1) {
    fail(
      `remote-record.ts declares markRemoteCreateUnconfirmed ` +
        `${String(p117.markDefinedIn)} time(s) and unconfirmedRemoteRecords ` +
        `${String(p117.readerDefinedIn)} time(s). One of each.`
    );
  }
  if (p117.createArmMarks !== true || p117.createArmThrows !== true) {
    fail(
      `the create's unreachable arm ` +
        `${p117.createArmMarks === true ? 'marks the row' : 'does NOT mark the row'} ` +
        `and ` +
        `${p117.createArmThrows === true ? 'throws the lost answer sentence' : 'does NOT throw the lost answer sentence'}. ` +
        `An arm that keeps the row without writing the column leaves a row ` +
        `nothing can read back after a restart.`
    );
  }

  // --- 71. Only a completed answer from tmux may prove an absence ----------
  const PROVEN = [
    'tmux holds no server at all',
    'tmux named the session as missing',
    'tmux said there is no such session',
    'the session was not found'
  ];
  const failureRows = p117.failures ?? [];
  if (failureRows.length < 10) {
    fail(
      `the classifier was driven over ${String(failureRows.length)} shape(s) ` +
        `and there are ten. A shape nobody drove is a shape nobody compared ` +
        `against the table.`
    );
  }
  for (const row of failureRows) {
    const wanted = PROVEN.includes(String(row.name)) ? 'provenAbsent' : 'unreachable';
    if (row.answer !== wanted) {
      fail(
        `"${String(row.name)}" was classified ${String(row.answer)} and the ` +
          `table says ${wanted}. Only an answer tmux itself completed may ` +
          `delete a durable row.`
      );
    }
  }
  for (const row of p117.environment ?? []) {
    const wanted =
      String(row.name) === 'this create own id is on a line of its own'
        ? 'present'
        : 'provenAbsent';
    if (row.answer !== wanted) {
      fail(
        `the environment read of "${String(row.name)}" answered ` +
          `${String(row.answer)} and it should answer ${wanted}.`
      );
    }
  }

  // --- 71a. The classifier reads structure, not constructor identity ------
  //
  // PHASE 200. The 0.98.0 audit read this gate's condition 71 failing on the
  // one completed answer, being "tmux holds no server at all" classified
  // unreachable while the table says provenAbsent. The rows above cannot show
  // that, because the probe builds them with the same copy of
  // `src/main/errors` the classifier imported, so `instanceof` answers yes and
  // the nominal read works by luck. Under a second loader it answers no, the
  // code and the detail are never read, and the one sentence that may delete a
  // durable row reads as an answer nobody could read.
  //
  // So this arm drives the same classifier over values built by a SECOND COPY
  // of that module, plus the malformed shapes a structural reader has to
  // refuse. Its first assertion is that the two copies really are different
  // classes: if a future runtime dedupes them, this arm proves nothing and
  // says so rather than passing.
  const mixed = p117.mixedLoader ?? {};
  const mixedRows = mixed.rows ?? [];
  // name -> [verdict, answer]. Written here rather than read from the probe,
  // so the probe cannot grade itself.
  const MIXED_TABLE = new Map([
    ['a completed no server answer built by a second loader', ['no-server', 'provenAbsent']],
    ['a session named as missing by a second loader', ['not-confirmed', 'provenAbsent']],
    ['a machine that could not be reached, from a second loader', ['not-confirmed', 'unreachable']],
    ['a plain object carrying nothing but the payload shape', ['no-server', 'provenAbsent']],
    ['malformed: the payload is a string', ['not-confirmed', 'unreachable']],
    ['malformed: the payload is an array', ['not-confirmed', 'unreachable']],
    ['malformed: the code is a number', ['not-confirmed', 'unreachable']],
    ['malformed: a code this release never named', ['not-confirmed', 'unreachable']],
    ['malformed: the message is missing', ['not-confirmed', 'unreachable']],
    ['malformed: the detail is not text', ['not-confirmed', 'unreachable']],
    ['malformed: the payload is null', ['not-confirmed', 'unreachable']]
  ]);
  if (mixed.sameClass !== false) {
    fail(
      `the second copy of src/main/errors is the SAME class as the first, so ` +
        `the mixed loader arm proves nothing. It exists to drive the ` +
        `classifier over a value whose constructor identity differs, which is ` +
        `the shape the 0.98.0 audit met. An arm that cannot fail is not an arm.`
    );
  }
  if (mixedRows.length !== MIXED_TABLE.size) {
    fail(
      `the mixed loader arm drove ${String(mixedRows.length)} shape(s) and the ` +
        `table names ${String(MIXED_TABLE.size)}. A shape nobody drove is a ` +
        `shape nobody compared against the table.`
    );
  }
  for (const row of mixedRows) {
    const wanted = MIXED_TABLE.get(String(row.name));
    if (wanted === undefined) {
      fail(
        `the mixed loader arm drove "${String(row.name)}", which the table in ` +
          `this gate does not name. Add the row and its two answers here.`
      );
      continue;
    }
    if (row.instanceofHere !== false) {
      fail(
        `"${String(row.name)}" IS an instanceof this process's own GmuxError, ` +
          `so it never crossed the loader boundary this arm exists to cross.`
      );
    }
    if (String(row.verdict) !== wanted[0]) {
      fail(
        `serverProbeVerdict answered ${String(row.verdict)} for ` +
          `"${String(row.name)}" and the table says ${wanted[0]}. The verdict ` +
          `must read the payload's SHAPE, because constructor identity is not ` +
          `stable across loaders and this is the sentence that deletes a ` +
          `durable row.`
      );
    }
    if (String(row.answer) !== wanted[1]) {
      fail(
        `"${String(row.name)}" was classified ${String(row.answer)} and the ` +
          `table says ${wanted[1]}. ` +
          (wanted[1] === 'provenAbsent'
            ? `A completed answer from tmux stays completed when it arrives ` +
              `from a second loader.`
            : `A payload that is not exactly the shape this release writes is ` +
              `refused whole and the durable row is kept.`)
      );
    }
  }

  // --- 72. The variable is not on the read line ----------------------------
  const argv = (p117.argv ?? []).map(String);
  if (argv.some((one) => one.includes('GMUX_SESSION_ID'))) {
    fail(
      `the confirmation read names GMUX_SESSION_ID on the line: ` +
        `${argv.join(' ')}. MEASURED on tmux 3.6a, 2026-08-17: naming the ` +
        `variable makes tmux exit 1 for the ordinary case, and the exec plane ` +
        `turns a non zero exit into a thrown error, so an error meaning "not ` +
        `there" and an error meaning "no answer" become one error. Telling ` +
        `those two apart is the whole of this phase.`
    );
  }
  if (argv[0] !== 'show-environment' || argv[1] !== '-t' || !String(argv[2] ?? '').startsWith('=')) {
    fail(
      `the confirmation read is ${argv.join(' ')} and it is ` +
        `show-environment -t =NAME. The = is an exact name match, which is the ` +
        `rule every other verb in this directory follows.`
    );
  }
  if (argv.length !== 3) {
    fail(
      `the confirmation read carries ${String(argv.length)} argument(s) and it ` +
        `carries three.`
    );
  }
  {
    // The exact match target has to survive the far side's login shell. This is
    // condition 20's rule applied to the one other place a `=NAME` target is
    // sent. MEASURED 2026-08-20 with the zsh macOS ships, being 5.9:
    //   zsh -c 'echo =p117-absent-1'   -> zsh:1: p117-absent-1 not found
    //   zsh -c "echo '=p117-absent-1'" -> =p117-absent-1
    // An unquoted word beginning with = is expanded into a program path, so the
    // read never reaches tmux and the answer is an error nobody can read. That
    // is indistinguishable from a machine that did not answer, which is exactly
    // the distinction this phase exists to make.
    const call = String(p117.quotedCall ?? '');
    const target = call.slice(call.lastIndexOf('-t ') + 3);
    if (!target.startsWith("'") || !target.endsWith("'")) {
      fail(
        `the confirmation read composes ${JSON.stringify(call)}, whose target ` +
          `${JSON.stringify(target)} is unquoted. MEASURED 2026-08-20 with zsh ` +
          `5.9: a word beginning with = is expanded into a program path, so an ` +
          `unquoted exact match target never reaches tmux. Condition 20 holds ` +
          `the remote attach to the same rule and the same measurement.`
      );
    }
  }

  // --- 73. The seed --------------------------------------------------------
  const seed = p117.seed ?? {};
  if (seed.added !== 1) {
    fail(
      `the seed accepted ${String(seed.added)} row(s) out of five, and exactly ` +
        `one of the five is acceptable. The other four are an id this run ` +
        `already issued, a row naming this Mac, a row with no id and a row ` +
        `with no machine.`
    );
  }
  if (seed.liveName !== 'the name this run sent') {
    fail(
      `the seed overwrote an entry the current run issued: the name now reads ` +
        `${JSON.stringify(seed.liveName)}. The live record carries the values ` +
        `this run sent and a seeded one carries what a past run recorded.`
    );
  }
  if (seed.pastHeld !== true) {
    fail('the seed did not take the one row a past run left unconfirmed');
  }
  if (seed.localHeld === true) {
    fail(
      'the seed took a row naming this Mac. The issued set is about sessions ' +
        'on other machines, and a local row in it would let a probe on a ' +
        'machine adopt a session this Mac holds.'
    );
  }
  if (seed.emptyHeld === true || seed.namelessHeld === true) {
    fail('the seed took a row with no id or no machine on it');
  }
  if (JSON.stringify([...(seed.onStudio ?? [])]) !== JSON.stringify(['live', 'past'])) {
    fail(
      `after the seed the machine holds ${(seed.onStudio ?? []).join(', ')} ` +
        `and it holds exactly live and past.`
    );
  }
  if ((seed.onLocal ?? []).length !== 0) {
    fail(
      `the seed left ${String((seed.onLocal ?? []).length)} id(s) against this ` +
        `Mac and it leaves none.`
    );
  }
  if (p117.seedDefinedIn !== 1 || p117.heldDefinedIn !== 1) {
    fail(
      `pane-env-rescue.ts declares seedIssuedRemoteIds ` +
        `${String(p117.seedDefinedIn)} time(s) and issuedRemoteIdHeld ` +
        `${String(p117.heldDefinedIn)} time(s). One of each.`
    );
  }

  // The confirmation must be decidable from what it is given. An import of the
  // manifest, of tmux or of the exec plane would mean the answer depends on
  // something a reviewer cannot see from the page.
  const ALLOWED_CONFIRM_IMPORTS = ['../errors', '../tmux/errors'];
  for (const one of (p117.confirmImports ?? []).map(String)) {
    if (ALLOWED_CONFIRM_IMPORTS.includes(one)) continue;
    fail(
      `src/main/machines/create-confirmation.ts imports ${JSON.stringify(one)}, ` +
        `which is not on its allowed list. The table has to be decidable from ` +
        `the answer or the error alone.`
    );
  }
}

// ---------------------------------------------------------------------------
// 74 to 78. Phase 118. Who owns a long running child, and where a removal lives
// ---------------------------------------------------------------------------
//
// THE NUMBERS ARE 74 TO 78. The numbered list at the top of this file stops at
// 49 and the file already holds conditions up to 73, so the next free numbers
// are these. Nothing is renumbered.
//
// 74. A file under src/main/machines/ other than the exec plane calls
//     `execFileP`, or the exec plane has other than two such call sites. Every
//     long running remote child in this product goes through those two lines,
//     and the ledger is installed at them and nowhere else. A third one is a
//     child nobody owns, which is the defect this phase closed.
// 75. `execution-ledger.ts` names `killProcessGroup` on a line of code.
//     `execFile` does not forward `detached`, so its child sits in Electron's
//     own process group and `kill(-pid)` would signal Tortie itself. The header
//     of that file explains it at length, so only code lines are read here.
// 76. `execution-ledger.ts` imports anything from `remote-record.ts`. The boot
//     edge runs one way, from the record module to the ledger, so no cycle is
//     added.
// 77. `removeMachineRow` or `tombstoneRemoteRows` is called from any file but
//     `removal.ts`, or `removeMachineCompletely` is declared other than once.
//     Before Phase 118 the two were called from two files, and the second ran
//     whatever the first did.
// 78. The body of `tombstoneRemoteRows` holds a `try`. A per row failure caught
//     there is exactly the defect this phase removes, and it is checked as a
//     shape rather than trusted.
//
// The boundary in the ledger, being which of the five kinds is written down
// durably, is printed as a table below rather than asserted, because it is a
// deliberate choice and the table is where a later reader argues with it.

{
  const p118 = data.phase118 ?? {};

  // --- 74. Two spawn sites, and both in the exec plane ---------------------
  const sites = p118.spawnSites ?? [];
  const outside = sites.filter(
    (row) => String(row.file) !== 'src/main/machines/exec-plane.ts'
  );
  if (outside.length > 0) {
    fail(
      `${String(outside.length)} long running remote child(ren) are spawned ` +
        `outside the exec plane: ` +
        `${outside.map((row) => `${String(row.file)}:${String(row.line)}`).join(', ')}. ` +
        `The ledger is installed at the exec plane's two lines and nowhere ` +
        `else, so a child spawned anywhere else is a child nobody owns at quit.`
    );
  }
  if (sites.length !== 2) {
    fail(
      `the exec plane has ${String(sites.length)} execFileP call site(s) and ` +
        `it has exactly two: the tmux verb door and the login shell door. A ` +
        `third one is a child the ledger never sees.`
    );
  }

  // --- 75. A pid, never a process group -------------------------------------
  const group = p118.ledgerKillsGroup ?? [];
  if (group.length > 0) {
    fail(
      `src/main/machines/execution-ledger.ts names killProcessGroup on ` +
        `${String(group.length)} line(s) of code. execFile does not spawn ` +
        `detached, so the ssh child sits in Electron's own process group and ` +
        `signalling the group would signal Tortie itself.`
    );
  }

  // --- 76. The boot edge runs one way ---------------------------------------
  const backEdge = p118.ledgerNamesRemoteRecord ?? [];
  if (backEdge.length > 0) {
    fail(
      `src/main/machines/execution-ledger.ts reaches ./remote-record.ts on ` +
        `${String(backEdge.length)} line(s) of code. That module imports the ` +
        `ledger, so this would be a cycle.`
    );
  }

  // --- 77. The order of a removal lives in one file --------------------------
  for (const [what, rows] of [
    ['removeMachineRow', p118.removeRowCallers ?? []],
    ['tombstoneRemoteRows', p118.tombstoneCallers ?? []]
  ]) {
    const strays = rows.filter(
      (row) => String(row.file) !== 'src/main/machines/removal.ts'
    );
    if (strays.length > 0) {
      fail(
        `${what} is called from ` +
          `${strays.map((row) => `${String(row.file)}:${String(row.line)}`).join(', ')}. ` +
          `The whole order of a removal lives in removal.ts, so the machines ` +
          `file can only be rewritten after the record has been written.`
      );
    }
  }
  if (p118.removalDefines !== 1) {
    fail(
      `removeMachineCompletely is declared ${String(p118.removalDefines)} ` +
        `time(s) and it is declared once.`
    );
  }

  // --- 78. A per row failure can never be swallowed again --------------------
  const body = String(p118.tombstoneBody ?? '');
  if (body === '') {
    fail('tombstoneRemoteRows was not found in src/main/machines/remote-record.ts');
  } else if (/\btry\b/.test(body)) {
    fail(
      `the body of tombstoneRemoteRows holds a try. A per row failure caught ` +
        `there is the exact defect Phase 118 removed: the loop kept going, the ` +
        `machines file was rewritten anyway, and the person was left with some ` +
        `records written and some not.`
    );
  }

  // --- The boundary, printed rather than asserted ----------------------------
  const kinds = (p118.kinds ?? []).map(String);
  const outcomes = (p118.outcomes ?? []).map(String);
  if (kinds.length !== 5) {
    fail(
      `the ledger declares ${String(kinds.length)} kind(s) of remote work and ` +
        `it declares five.`
    );
  }
  if (outcomes.length !== 4) {
    fail(
      `the ledger declares ${String(outcomes.length)} outcome(s) and it ` +
        `declares four.`
    );
  }
  if (!kinds.includes(String(p118.journaled))) {
    fail(
      `the journaled kind reads ${JSON.stringify(p118.journaled)} and it is ` +
        `not one of the kinds the ledger declares.`
    );
  }
  process.stdout.write('\nremote work: kind         written down durably\n');
  for (const kind of kinds) {
    process.stdout.write(
      `             ${kind.padEnd(12)} ${
        kind === String(p118.journaled) ? 'yes' : 'no'
      }\n`
    );
  }
  process.stdout.write(
    `             every one of them ends as one of ${outcomes.join(', ')}.\n` +
      `             Only a copy writes on the other computer, so only a copy ` +
      `is written down.\n`
  );
}

// ---------------------------------------------------------------------------
// 79 and 80. Phase 101. The sixth field, and the sentence that weakened
// ---------------------------------------------------------------------------
//
// 79 asks nine questions about `writeRoot`, mirroring the eight the accepted
// version block asks, plus the one that block has no equivalent of.
//
// 80 is the checkable sentence, and it is checked PER BRANCH of each write
// script rather than per script.

{
  const w = data.writeRootFacts ?? null;
  if (w === null) {
    fail(
      'the probe printed nothing about the write root field, so condition 79 ' +
        'checked nothing at all.'
    );
  } else {
    // --- 79a. The hash moves for the sixth field, in both directions --------
    if (w.set === w.unset) {
      fail(
        'naming a folder Tortie may save under left the confirm hash ' +
          'unchanged. A person would be able to let Tortie replace files on ' +
          'another computer without the sheet ever moving.'
      );
    }
    if (w.set === w.setOther) {
      fail(
        'two different folders hashed to the same value, so an agreement to ' +
          'save under one folder would carry to another.'
      );
    }
    if (w.backToUnset !== w.unset) {
      fail(
        'clearing the folder does not hash back to what the row hashed to ' +
          'before it was named, so withdrawing saving would leave the machine ' +
          'permanently unconfirmed.'
      );
    }

    // --- 79b. A machine with no folder is not asked again -------------------
    if (w.unset !== UNACCEPTED_HASH_2026_08_18) {
      fail(
        `a machine with no accepted version and no write root now hashes to ` +
          `${String(w.unset)} and it hashed to ${UNACCEPTED_HASH_2026_08_18} ` +
          'before Phase 101. Every machine every person confirmed would be ' +
          'asked to confirm it again.'
      );
    }
    if (w.unsetCanonicalCarriesKey) {
      fail(
        'the hash text of a row with no write root carries the key anyway, ' +
          'which is the same hole stated above.'
      );
    }
    if (!w.canonicalCarriesRoot) {
      fail(
        'the hash text of a row WITH a write root does not carry the folder, ' +
          'so the grant is not covered by the hash at all.'
      );
    }

    // --- 79c. The sheet names the folder ------------------------------------
    const sheetSaysIt = (w.sheetLines ?? []).some((line) =>
      String(line).includes('/Users/gdc')
    );
    if (!sheetSaysIt) {
      fail(
        'the sheet a person reads does not name the folder they would be ' +
          'granting, so the lines and the hash do not say the same thing.'
      );
    }

    // --- 79d. The field is on the appended list -----------------------------
    if (!(w.appendedFields ?? []).includes('writeRoot')) {
      fail(
        'writeRoot is not on the list of keys the hash text appends, so it ' +
          'would be emitted for every row and every confirmation would break.'
      );
    }

    // --- 79e. A write root survives an ordinary re-confirm ------------------
    if (!String(w.movedHostCanonical ?? '').includes('/Users/gdc')) {
      fail(
        'a row whose host moved while a write root is set does not carry the ' +
          'folder in its canonical text. The re-confirm sheet would then grant ' +
          'file replacement without saying so, which is the door this phase ' +
          'exists to keep shut.'
      );
    }

    // --- 79f. The honesty paragraph, and where it may not appear ------------
    if (w.honestyWhenSet !== w.honestyText) {
      fail(
        'describeMachine answers ' +
          `${JSON.stringify(w.honestyWhenSet)} for a row with a write root ` +
          'rather than MACHINE_WRITE_HONESTY, so a sheet granting file ' +
          'replacement could be drawn without the paragraph that says what ' +
          'replacement costs.'
      );
    }
    if (w.honestyWhenUnset !== null) {
      fail(
        'describeMachine answers a write honesty paragraph for a row with no ' +
          'write root, so a machine Tortie cannot save on would tell a person ' +
          'it can.'
      );
    }
    if (w.honestyInLines) {
      fail(
        'MACHINE_WRITE_HONESTY appears in the sheet lines. That list is ' +
          'exactly the hashed facts, and a paragraph the hash does not cover ' +
          'must not be in it.'
      );
    }
    if (w.honestyInCanonical) {
      fail(
        'MACHINE_WRITE_HONESTY appears in the canonical text the hash covers. ' +
          'Rewording it would then invalidate every confirmation.'
      );
    }
  }
}

{
  const b = data.writeBranches ?? null;
  // THE SENTENCE, PRINTED SO IT STAYS CHECKABLE RATHER THAN BECOMING A CLAIM.
  //
  // It weakened in Phase 101, on purpose. It read "no command Tortie sends can
  // replace a file somebody already had", which was true while every write
  // refused a destination that was already there. `file-put` replaces a file on
  // purpose, so that sentence cannot hold and pretending it does would be the
  // worse outcome.
  //
  // This exact string is the one the operator's decisions block of 2026-08-19
  // wrote. Research 57 section 4.4 words the same rule with the word "current"
  // in it. The block binds, so the block's wording is the one in this gate.
  //
  // PHASE 103 SCOPED IT, and the scope is written here rather than left for a
  // later round to rediscover. Read literally, `git add` and `git rm --cached`
  // both rewrite `.git/index`, which is a file the person already had and whose
  // contents Tortie never checksummed. So the sentence is scoped to FILES
  // TORTIE NAMES AS A DESTINATION. Neither Phase 103 script names a destination
  // at all: each hands a list of pathspecs to that machine's own git and lets
  // git decide what to write, which is exactly what a person running the same
  // command in a session on that machine would get. A repository's own index is
  // outside the sentence. The scope is a scope rather than a weaker claim,
  // because the thing the sentence protects is a person's file and the index is
  // not one.
  const SENTENCE =
    'no command Tortie sends can replace a file whose contents Tortie did ' +
    'not just verify by checksum';
  if (b === null) {
    fail(
      'the probe printed nothing about the write scripts per branch, so ' +
        'condition 80 checked nothing at all.'
    );
  } else {
    if (!b.imagePutRefusesExisting) {
      fail(
        'image-put no longer refuses a destination that is already there, so ' +
          `${SENTENCE} is false on that script.`
      );
    }
    if (!b.gitCloneRefusesExisting) {
      fail(
        'git-clone no longer refuses a destination that is already there, so ' +
          `${SENTENCE} is false on that script.`
      );
    }
    if (!b.filePutArmsFound) {
      fail(
        'file-put has no new arm and no checksum arm this gate can find, so ' +
          'condition 80 cannot read either of them and is checking nothing.'
      );
    }
    if (!b.filePutNewArmRefusesExisting) {
      fail(
        "file-put's new arm does not refuse a destination that is already " +
          `there. ${SENTENCE}, and a request to MAKE a file must never replace ` +
          'one. A whole-script test would have passed this on the checksum arm ' +
          'alone, which is why this condition reads each arm on its own.'
      );
    }
    if (!b.filePutSumArmComputesChecksum || !b.filePutSumArmComparesChecksum) {
      fail(
        "file-put's checksum arm does not compute the file's checksum and " +
          `compare it against $3. ${SENTENCE}, and that comparison is the ` +
          'whole of how the sentence is true.'
      );
    }
    if (!b.filePutComparesBeforeWriting) {
      fail(
        'file-put compares the checksum after it has already written, so the ' +
          'comparison decides nothing.'
      );
    }
    if (!b.filePutProbesChecksumFirst) {
      fail(
        'file-put does not look for a checksum program before either arm. The ' +
          'nosum answer has to mean nothing was written, and it only means ' +
          'that when the probe is above everything that writes.'
      );
    }
    if (!b.filePutRunsChecksumFirst) {
      fail(
        'file-put finds a checksum program before either arm but never RUNS ' +
          'one there. Finding a program says nothing about whether it ' +
          'answers, and a shasum on PATH that exits 0 and prints nothing then ' +
          'makes the script write the file and answer nosum afterwards. A ' +
          'verifier drove exactly that. The fix is to ask the program for the ' +
          'checksum of /dev/null before either arm and decide nosum on what ' +
          'it said.'
      );
    }
    const lateWords = [...(b.filePutRefusalWordsAfterWrite ?? [])];
    if (lateWords.length > 0) {
      fail(
        `file-put prints ${lateWords.join(', ')} after the line that writes. ` +
          'Every one of those words is reported to a person as "Nothing was ' +
          'written." and after that line something was. This is the exact ' +
          'defect the first fix round of Phase 101 closed, and it is checked ' +
          'here rather than asserted in a comment because a comment said the ' +
          'opposite while the script did this.'
      );
    }
    if (!b.filePutSaysUnsureAfterWrite) {
      fail(
        'file-put has no answer for a write that landed and cannot be ' +
          'described, so a checksum program that stops answering between the ' +
          'probe and the write would print a malformed line rather than the ' +
          'word main reads as "nobody can tell".'
      );
    }
    // PHASE 242 FIX ROUND NARROWED THIS. It read "file-put names rm. It
    // replaces a file and it never removes one." and that sentence is what
    // kept `nofollow.ts`'s fix out of this script while a hard link at the
    // staged name carried a payload out of the confirmed folder. The unlink is
    // allowed, by its exact spelling, and nothing else is. Condition 88f reads
    // where it stands and that the create beside it is exclusive.
    for (const line of b.filePutRmLines ?? []) {
      if (line === STAGED_UNLINK) continue;
      fail(
        `file-put names rm on the line ${JSON.stringify(line)}. It replaces a ` +
          `file and the only name it may remove is ${JSON.stringify(STAGED_UNLINK)}, ` +
          `the staged name it composed for itself.`
      );
    }
    if ((b.filePutRmLines ?? []).length === 0) {
      fail(
        'file-put names no rm at all, so it creates its staged file at a name ' +
          'it did not unlink first. A hard link planted there is invisible to ' +
          '[ -L ] and the redirection follows it.'
      );
    }
    if (
      !b.filePutHasRootCase ||
      !b.filePutHasRootDotDotCase ||
      !b.filePutHasRelCase ||
      !b.filePutMovesIntoPlace
    ) {
      fail(
        'file-put has lost one of its containment lines or its move into ' +
          'place, and condition 38 should have said so first.'
      );
    }
    process.stdout.write(
      `\nthe checkable sentence, per branch of each write script:\n` +
        `  ${SENTENCE}.\n` +
        `  image-put   refuses a destination that is already there\n` +
        `  git-clone   refuses a destination that is already there\n` +
        `  file-put    new arm refuses a destination that is already there\n` +
        `  file-put    checksum arm compares the file's checksum against $3 ` +
        `before it writes\n` +
        `  file-put    runs the checksum program before either arm, so nosum ` +
        `is decided before anything is written\n` +
        `  file-put    prints none of nosum, stale, missing, exists, nomode ` +
        `after the line that writes\n` +
        `  dir-new     refuses a destination that is already there\n` +
        `  entry-rename tests its destination before it moves, and the two ` +
        `stat spellings tell one entry from two\n` +
        `  WHAT NO SENTENCE HERE COVERS: between entry-rename's test and its ` +
        `mv, another writer on that machine can create the destination and the ` +
        `mv then replaces it. This gate reads text and cannot see a race. No ` +
        `number for whether mv -n narrows that window exists anywhere in this ` +
        `repository.\n` +
        `  THE SENTENCE IS SCOPED TO FILES TORTIE NAMES AS A DESTINATION. ` +
        `git-stage and git-unstage name none: they hand pathspecs to that ` +
        `machine's own git and git decides what to write.\n` +
        `  A repository's own index sits outside the sentence, and Phase 103 ` +
        `says so rather than pretending the sentence still reads literally ` +
        `true.\n`
    );
  }
}

// ---------------------------------------------------------------------------
// 81 and 82. Phase 102. The two writers this phase added, and what bounds them
// ---------------------------------------------------------------------------
//
// 81 reads `src/main/machines/remote-entry.ts` as text and asserts the SHAPE of
// the consent, being that the gate, the confirmed folder and containment for
// every path all stand above the one call that sends. It also asserts that
// neither input type has a member called `root`, which is what makes the
// sentence "no root crosses either channel" checkable rather than claimed.
//
// 82 asserts the catalogue moved by exactly two writers and that the two ids
// are the ones this phase names.
//
// Both are pure. They read source text and one compiled catalogue. They start
// nothing, open no file under the person's home and contact no machine.

{
  const entry = data.phase102 ?? {};
  const module = entry.module ?? null;
  if (module === null) {
    fail(
      'the probe printed nothing about src/main/machines/remote-entry.ts, so ' +
        'condition 81 checked nothing at all.'
    );
  } else {
    if (!module.present) {
      fail(
        'src/main/machines/remote-entry.ts is not there, so the two write ' +
          'verbs this phase adds have no module that owns their consent.'
      );
    }
    // 81a. The gate, the confirmed folder and containment all stand ABOVE the
    //      one call that sends. An order that put any of them after the send
    //      would be a check that decides nothing.
    for (const [what, at] of [
      // PHASE 336 re-pointed both: the confirm gate is asked inside
      // writeFolderFor (condition 113 reads that order), and the folder with
      // its pin is readyWriteFolder's.
      ['assertMachineMayConnect, through writeFolderFor', module.gateAt],
      ['the folder the write is bound by, through readyWriteFolder', module.rootAt],
      ['relativeUnderRoot', module.containAt]
    ]) {
      if (at < 0) {
        fail(
          `src/main/machines/remote-entry.ts never names ${what}. Every path ` +
            `it sends is bounded by the confirmed folder on the machine row, ` +
            `and a value read out of that row at call time is a confirmed fact ` +
            `only because the agreement covers it.`
        );
      } else if (module.sendAt < 0 || at > module.sendAt) {
        fail(
          `src/main/machines/remote-entry.ts names ${what} at ` +
            `${String(at)} and calls runFolderWrite at ` +
            `${String(module.sendAt)}. A check after the send decides nothing.`
        );
      }
    }
    // 81b. Containment is applied once per path, and a rename has two.
    if (module.containCalls < 3) {
      fail(
        `src/main/machines/remote-entry.ts calls relativeUnderRoot ` +
          `${String(module.containCalls)} time(s). It needs three, being one ` +
          `for the new folder and one for each end of a rename. A rename with ` +
          `an unchecked destination could move a person's file out of the ` +
          `folder they confirmed.`
      );
    }
    // 81c. One door, and it is the write door.
    if (!module.namesWriteDoor) {
      fail(
        'src/main/machines/remote-entry.ts never calls runFolderWrite, so ' +
          'either the two verbs went somewhere else or this gate is reading ' +
          'the wrong file.'
      );
    }
    for (const forbidden of module.forbiddenDoors ?? []) {
      fail(
        `src/main/machines/remote-entry.ts names ${forbidden}. Every write in ` +
          `this product goes through runFolderWrite or runRemoteWrite and through no other door.`
      );
    }
    // 81d. NO ROOT CROSSES. The two input types carry a path each and no
    //      member called `root`, so a folder chosen in the renderer cannot
    //      decide what is written under.
    if ((module.rootMembers ?? []).length > 0) {
      fail(
        `the Phase 102 input types carry a member called root, being ` +
          `${module.rootMembers.join(' and ')}. Main reads the confirmed folder ` +
          `off the machine row, and a root chosen in the renderer would make ` +
          `{root: '/Users/greg', path: '.ssh'} reachable.`
      );
    }
    // 81e. The manifest boundary. `remote-record.ts` is the one place a remote
    //      path meets the manifest and this phase does not widen that.
    if (module.importsManifest) {
      fail(
        'src/main/machines/remote-entry.ts imports from ../manifest/. The one ' +
          'place a remote path meets the manifest is remote-record.ts, and the ' +
          'machines rung reading manifest rows would break the boundary ' +
          'remote-sessions.ts records.'
      );
    }
    // 81f. The handlers pass through and compose nothing.
    for (const [channel, ok] of [
      ['machines:makeDir', module.handlerMakeDir],
      ['machines:renameEntry', module.handlerRename]
    ]) {
      if (ok) continue;
      fail(
        `the ${channel} handler in src/main/machines/ipc.ts does not call the ` +
          `one export in remote-entry.ts that owns it. A handler that composed ` +
          `its own values would be a second place the write decision lives.`
      );
    }
  }
}

{
  // 82. The catalogue moved by exactly two writers, and they are these two.
  const writers82 = (data.remoteRun ?? {}).writers ?? [];
  const added = writers82.filter(
    (id) => id === 'dir-new' || id === 'entry-rename'
  );
  if (added.length !== 2) {
    fail(
      `the catalogue's write list names ${added.join(', ') || 'neither'} of ` +
        `dir-new and entry-rename. Phase 102 adds exactly those two and no ` +
        `third, and it adds them at the END of the list so the three that ` +
        `shipped before it keep their order.`
    );
  }
  if (writers82[3] !== 'dir-new' || writers82[4] !== 'entry-rename') {
    fail(
      `the catalogue's write list reads ${writers82.join(', ') || 'nothing'}. ` +
        `The two Phase 102 ids are the fourth and the fifth, in that order.`
    );
  }
  const modes = (data.phase102 ?? {}).catalogue ?? [];
  for (const row of modes) {
    if (row.mode === 'write') continue;
    fail(
      `${row.id} is a ${String(row.mode)} in the catalogue. Both Phase 102 ` +
        `scripts write, and a write reached through the read door is refused ` +
        `by remote-run.ts before anything is composed.`
    );
  }
  // PHASE 336 MOVED BOTH BY ONE, the folder's pin as the LAST value (SPEC
  // D8), which runFolderWrite appends and the far folder check reads.
  for (const row of modes) {
    const wanted = row.id === 'dir-new' ? 3 : 4;
    if (row.params === wanted) continue;
    fail(
      `${row.id} declares ${String(row.params)} value(s) and it reads ` +
        `${String(wanted)}, the folder's pin last (Phase 336).`
    );
  }
  process.stdout.write(
    `\nthe two writers Phase 102 added:\n` +
      `  dir-new       3 values since Phase 336 (the pin last), answers made, exists, denied or noparent. One ` +
      `mkdir with no -p, then one chmod capped at 755 or 700.\n` +
      `  entry-rename  4 values since Phase 336 (the pin last), answers moved, done, exists or gone. One mv, ` +
      `after a device and inode test that closes the case only rename.\n` +
      `  the catalogue now holds ${String(REMOTE_SCRIPT_COUNT)} scripts of ` +
      `which ${String(ALLOWED_WRITERS.length)} write.\n` +
      `  no confirmed field was added, so the sheet still covers six fields ` +
      `and no machine is asked again.\n` +
      `  .git is guarded on these two and NOT on file-put, which keeps ` +
      `review-file's narrower line.\n`
  );
}

// ---------------------------------------------------------------------------
// 83. Phase 103. The discard refusal, made executable over the whole catalogue
// ---------------------------------------------------------------------------
//
// Discard is not in this phase and this condition makes it UNREACHABLE rather
// than merely absent. A brief that adds a discard verb, a `git clean`, a
// `git restore` carrying `--worktree` or `--source`, or a `git rm` without
// `--cached` has been written wrong.
//
// THE RULE IS SPELLED THIS WAY FOR TWO REASONS, and both are corrections.
// The obvious spelling, being "restore may appear only with --staged or with
// --source", is the one research 57 section 5.7 drafts. It passes
// `git restore --source=HEAD -- p`, which overwrites the working tree file, and
// it passes `git restore --staged --worktree -- p`, which does the same. Both
// are the operation section 5.7 refuses. So `--source` is refused OUTRIGHT over
// the whole catalogue rather than allowed as an alternative, which costs
// nothing because `--source` appears nowhere in `src/main/git/service.ts` at
// all.
//
// It reads every script in the catalogue and not only the two this phase added.

{
  const DISCARD_RULE = [
    'no catalogue script may name git clean, at all, ever',
    'restore may appear only with --staged, never with --worktree and never ' +
      'with --source',
    'rm may appear only with --cached',
    '--source is refused outright over the whole catalogue'
  ];
  for (const row of scripts) {
    if (row.text.includes('git clean')) {
      fail(
        `remote script ${row.id} names git clean. It deletes files on ` +
          `somebody else's computer that git has never been told about, and ` +
          `there is no undo for it anywhere.`
      );
    }
    if (row.text.includes('--source')) {
      fail(
        `remote script ${row.id} names --source. git restore --source=REV ` +
          `overwrites the working tree copy, which is a discard under another ` +
          `name, and it is refused outright rather than allowed beside ` +
          `--staged.`
      );
    }
    for (const line of row.text.split('\n')) {
      if (line.includes('git restore')) {
        if (!line.includes('--staged')) {
          fail(
            `remote script ${row.id} runs git restore without --staged on the ` +
              `line ${JSON.stringify(line.trim())}. Without it the restore ` +
              `overwrites the copy in that person's folder.`
          );
        }
        if (line.includes('--worktree')) {
          fail(
            `remote script ${row.id} runs git restore with --worktree on the ` +
              `line ${JSON.stringify(line.trim())}. It overwrites the copy in ` +
              `that person's folder even when --staged is there too.`
          );
        }
      }
      if (/\bgit rm\b/.test(line) && !line.includes('--cached')) {
        fail(
          `remote script ${row.id} runs git rm without --cached on the line ` +
            `${JSON.stringify(line.trim())}. Without it the file is deleted ` +
            `from that person's folder rather than from the index.`
        );
      }
      // `rm` as a command word with no `git ` in front of it. The per script
      // exception map in condition 38 is about which words may appear at all;
      // this is about whether the word is a git verb.
      //
      // PHASE 242 FIX ROUND added the second exception, and it is not a
      // discard: `rm -f "$t"` removes the staged name a writer composed for
      // itself, and it is NARROWER than the redirection it stands in front of,
      // which destroys the contents of that name through every other name that
      // shares its inode. Nothing a person named is reachable from it.
      if (!/(^|[\s;|&(])rm\b/.test(line)) continue;
      if (line.includes('git rm ')) continue;
      if (line.trim() === STAGED_UNLINK) continue;
      fail(
        `remote script ${row.id} names rm as a command on the line ` +
          `${JSON.stringify(line.trim())}. The only two rms this catalogue ` +
          `may hold are git rm carrying --cached and ` +
          `${JSON.stringify(STAGED_UNLINK)}, the staged name a writer ` +
          `composed for itself.`
      );
    }
  }
  process.stdout.write(
    `\nthe discard refusal, over all ${String(scripts.length)} scripts:\n` +
      DISCARD_RULE.map((one) => `  ${one}\n`).join('')
  );
}

// ---------------------------------------------------------------------------
// 84 and 85. Phase 103. The two writers this phase added, and what bounds them
// ---------------------------------------------------------------------------
//
// 84 reads `src/main/machines/remote-stage.ts` as text and asserts the SHAPE of
// the containment, being that the confirm gate, the fresh review read, the root
// test and the reported set test all stand above the one call that sends.
//
// 85 asserts the catalogue moved by exactly two writers, that the two ids are
// the ones this phase names, and that the porcelain split reached the renderer.
// It asserts on the renderer's files BY SYMBOL NAME ONLY and never by a
// sentence, because a pinned sentence across a builder boundary is how a phase
// deadlocks.
//
// Both are pure. They read source text and one compiled catalogue. They start
// nothing, open no file under the person's home and contact no machine.

{
  const stage = data.phase103 ?? {};
  const module = stage.module ?? null;
  if (module === null) {
    fail(
      'the probe printed nothing about src/main/machines/remote-stage.ts, so ' +
        'condition 84 checked nothing at all.'
    );
  } else {
    if (!module.present) {
      fail(
        'src/main/machines/remote-stage.ts is not there, so the two write ' +
          'verbs this phase adds have no module that owns their containment.'
      );
    }
    // 84a. All four checks stand ABOVE the one call that sends. An order that
    //      put any of them after the send would be a check that decides
    //      nothing.
    for (const [what, at] of [
      ['writeFolderFor, being the confirm gate and the folder (Phase 336)', module.gateAt],
      ['reviewFilesOn, being the fresh read', module.readAt],
      ['rootRelativeCwd, being the tab folder under the confirmed folder', module.holdsAt],
      ['the test that the fresh read reported the path', module.reportedAt]
    ]) {
      if (at < 0) {
        fail(
          `src/main/machines/remote-stage.ts never names ${what}. The far side ` +
            `script cannot bound the REPOSITORY by the confirmed folder, ` +
            `because git resolved it, so these layers decide it here and ` +
            `Phase 242.1's walk over the tab's own folder decides it there.`
        );
      } else if (module.sendAt < 0 || at > module.sendAt) {
        fail(
          `src/main/machines/remote-stage.ts names ${what} at ${String(at)} ` +
            `and calls runFolderWrite at ${String(module.sendAt)}. A check ` +
            `after the send decides nothing.`
        );
      }
    }
    // 84b. One door, and it is the write door.
    if (!module.namesWriteDoor) {
      fail(
        'src/main/machines/remote-stage.ts never calls runFolderWrite, so ' +
          'either the two verbs went somewhere else or this gate is reading ' +
          'the wrong file.'
      );
    }
    for (const forbidden of module.forbiddenDoors ?? []) {
      fail(
        `src/main/machines/remote-stage.ts names ${forbidden}. Every write in ` +
          `this product goes through runFolderWrite or runRemoteWrite and through no other door, ` +
          `and every long running ssh child is owned by the ledger rather than ` +
          `by a caller.`
      );
    }
    // 84c. The manifest boundary. `remote-record.ts` is the one place a remote
    //      path meets the manifest and this phase does not widen that.
    if (module.importsManifest) {
      fail(
        'src/main/machines/remote-stage.ts imports from ../manifest/. The one ' +
          'place a remote path meets the manifest is remote-record.ts.'
      );
    }
    // 84d. NO REPOSITORY ROOT CROSSES. The input type carries the tab's folder
    //      and nothing else, so main reads the root off that machine's own
    //      rev-parse. A root or a repoPath member would make one call able to
    //      stage inside any repository on that machine.
    if ((module.inputMembers ?? []).length > 0) {
      fail(
        `MachineIndexWriteInput carries ${module.inputMembers.join(' and ')}. ` +
          `Main runs its own review read and uses the root that machine's own ` +
          `rev-parse answered, and a root chosen in the renderer would make ` +
          `{root: '/Users/greg/secret', paths: ['x']} reachable.`
      );
    }
    // 84e. The handlers pass through and compose nothing.
    for (const [channel, ok] of [
      ['machines:stage', module.handlerStage],
      ['machines:unstage', module.handlerUnstage]
    ]) {
      if (ok) continue;
      fail(
        `the ${channel} handler in src/main/machines/ipc.ts does not call the ` +
          `one export in remote-stage.ts that owns it. A handler that composed ` +
          `its own values would be a second place the write decision lives.`
      );
    }
    // 84f. NEITHER CHANNEL NAME AND NEITHER HANDLER BODY NAMES A GIT VERB. The
    //      verb is inside Tortie's own script text, so no caller can turn a
    //      stage into a commit, a checkout or a discard.
    for (const [what, named] of [
      ['the machines:stage handler', module.stageHandlerVerbs],
      ['the machines:unstage handler', module.unstageHandlerVerbs],
      ['the two channel names', module.channelVerbs]
    ]) {
      if ((named ?? []).length === 0) continue;
      fail(
        `${what} names ${named.join(', ')}. The git verb is part of Tortie's ` +
          `own script text in remote-scripts.ts and it is never a value a ` +
          `caller chooses.`
      );
    }
  }
}

{
  // 85. The catalogue moved by exactly two writers, and the split reached the
  //     renderer.
  const writers85 = (data.remoteRun ?? {}).writers ?? [];
  if (writers85[5] !== 'git-stage' || writers85[6] !== 'git-unstage') {
    fail(
      `the catalogue's write list reads ${writers85.join(', ') || 'nothing'}. ` +
        `The two Phase 103 ids are the sixth and the seventh, in that order, ` +
        `and they are added at the END of the list so the five that shipped ` +
        `before them keep their order.`
    );
  }
  const rows85 = (data.phase103 ?? {}).catalogue ?? [];
  for (const row of rows85) {
    if (row.mode !== 'write') {
      fail(
        `${row.id} is a ${String(row.mode)} in the catalogue. Both Phase 103 ` +
          `scripts write, and a write reached through the read door is refused ` +
          `by remote-run.ts before anything is composed.`
      );
    }
    if (row.params !== 5) {
      fail(
        `${row.id} declares ${String(row.params)} value(s) and it reads five, ` +
          `being the repository root, the list of paths, the Phase 242.1 ` +
          `pair (the folder Tortie writes under and the tab's own folder ` +
          `relative to it) and, since Phase 336, that folder's pin last.`
      );
    }
    if (!row.fits) {
      fail(
        `${row.id} is ${String(row.bytes)} bytes of text, which does not fit ` +
          `inside one argument of a Linux login shell.`
      );
    }
  }
  const split = (data.phase103 ?? {}).split ?? {};
  if (!split.contractHasIndexState || !split.contractHasWorktreeState) {
    fail(
      'MachineReviewFile in the machines contract does not carry both ' +
        'indexState and worktreeState. Without the pair the remote list cannot ' +
        'tell a staged file from an unstaged one, and the two new verbs would ' +
        'mean nothing.'
    );
  }
  if (!split.groupsExportsGroupRemoteFiles) {
    fail(
      'src/renderer/scm/groups.ts does not export groupRemoteFiles. groupFiles ' +
        'cannot be reused unchanged, because its first branch sends every ' +
        'conflicted file to a Merge group this phase does not build.'
    );
  }
  if (!split.groupRemoteFilesNamesIsConflict) {
    fail(
      'groupRemoteFiles does not name isConflict. A conflicted row goes to ' +
        'Changes and to nowhere else, and reusing that one function is what ' +
        'keeps the local rule and the remote rule one rule.'
    );
  }
  if (!split.sectionNamesGroupRemoteFiles) {
    fail(
      'src/renderer/scm/ScmSection.tsx does not name groupRemoteFiles, so a ' +
        'remote list could draw one group while the contract carries two ' +
        'characters.'
    );
  }
  process.stdout.write(
    `\nthe two writers Phase 103 added:\n` +
      `  git-stage     4 values, one git add per call. The chunk loop spawns ` +
      `nothing, because set -- "$@" ":(literal)$p" is a builtin, so 100 paths ` +
      `cost the same one git add that 1 path costs.\n` +
      `  git-unstage   4 values, one git restore --staged per call, with one ` +
      `git rm --cached as the unborn branch fallback, decided on that machine ` +
      `from that machine's own stderr.\n` +
      `  the catalogue now holds ${String(REMOTE_SCRIPT_COUNT)} scripts of ` +
      `which ${String(ALLOWED_WRITERS.length)} write.\n` +
      `  no confirmed field was added, so the sheet still covers six fields ` +
      `and no machine is asked again.\n` +
      `  WHAT THE FAR SIDE CHECKS SINCE PHASE 242.1: $1 is the repository ` +
      `root, which git resolved, so it cannot be bounded by the folder the ` +
      `person confirmed. $3 and $4 carry that folder and the tab's own folder ` +
      `relative to it instead, and condition 88 below reads the walk that ` +
      `refuses a symbolic link in any component of it. Condition 84 above ` +
      `reads the four layers that make the same check in main.\n`
  );
}

// ---------------------------------------------------------------------------
// 86. Phase 104. The eighth writer, and what bounds the one commit it makes
// ---------------------------------------------------------------------------
//
// It reads `src/main/machines/remote-commit.ts` as text and asserts the SHAPE
// of the containment, being that the confirm gate, the root test, the fresh
// review read and the staged set comparison all stand above the one call that
// sends. It also asserts that the catalogue moved by exactly one writer, that
// the writer is last, and that the two numbers this phase writes in two places
// agree with each other.
//
// It asserts on Builder B's renderer files BY SYMBOL NAME ONLY and never by a
// sentence, because a pinned sentence across a builder boundary is how a phase
// deadlocks. That is condition 85's own stated rule.
//
// Pure. It reads source text and one compiled catalogue. It starts nothing,
// opens no file under the person's home and contacts no machine.

{
  const commit = data.phase104 ?? {};
  const module = commit.module ?? null;
  const row = commit.catalogue ?? null;
  if (module === null || row === null) {
    fail(
      'the probe printed nothing about src/main/machines/remote-commit.ts, so ' +
        'condition 86 checked nothing at all.'
    );
  } else {
    if (!module.present) {
      fail(
        'src/main/machines/remote-commit.ts is not there, so the write verb ' +
          'this phase adds has no module that owns its containment.'
      );
    }
    // 86a. All four checks stand ABOVE the one call that sends. An order that
    //      put any of them after the send would be a check that decides
    //      nothing. This is condition 84a's shape, read by index.
    for (const [what, at] of [
      ['writeFolderFor, being the confirm gate and the folder (Phase 336)', module.gateAt],
      ['rootRelativeCwd, being the tab folder under the confirmed folder', module.holdsAt],
      ['reviewFilesOn, being the fresh read', module.readAt],
      ['stagedPathsOf, being the staged set comparison', module.stagedAt]
    ]) {
      if (at < 0) {
        fail(
          `src/main/machines/remote-commit.ts never names ${what}. The far ` +
            `side script cannot bound the REPOSITORY by the confirmed folder, ` +
            `because git resolved it, so these layers decide it here and ` +
            `Phase 242.1's walk over the tab's own folder decides it there.`
        );
      } else if (module.sendAt < 0 || at > module.sendAt) {
        fail(
          `src/main/machines/remote-commit.ts names ${what} at ${String(at)} ` +
            `and calls runFolderWrite at ${String(module.sendAt)}. A check ` +
            `after the send decides nothing.`
        );
      }
    }
    // 86b. One door, and it is the write door.
    if (!module.namesWriteDoor) {
      fail(
        'src/main/machines/remote-commit.ts never calls runFolderWrite, so ' +
          'either the commit went somewhere else or this gate is reading the ' +
          'wrong file.'
      );
    }
    for (const forbidden of module.forbiddenDoors ?? []) {
      fail(
        `src/main/machines/remote-commit.ts names ${forbidden}. Every write in ` +
          `this product goes through runFolderWrite or runRemoteWrite and through no other door, ` +
          `and every long running ssh child is owned by the ledger rather than ` +
          `by a caller.`
      );
    }
    // 86c. The manifest boundary.
    if (module.importsManifest) {
      fail(
        'src/main/machines/remote-commit.ts imports from ../manifest/. The one ' +
          'place a remote path meets the manifest is remote-record.ts.'
      );
    }
    // 86d. NO REPOSITORY ROOT CROSSES. This is condition 84d's shape. The
    //      Phase 104 backlog entry says this input carries `repoPath`, and the
    //      gate that already shipped refuses one, so the input carries the
    //      tab's folder and main runs its own read.
    if ((module.inputMembers ?? []).length > 0) {
      fail(
        `MachineCommitInput carries ${module.inputMembers.join(' and ')}. Main ` +
          `runs its own review read and uses the root that machine's own ` +
          `rev-parse answered, and a root chosen in the renderer would make one ` +
          `call able to commit in any repository on that machine.`
      );
    }
    // 86e. The handler passes through and composes nothing.
    if (!module.handlerCommit) {
      fail(
        'the machines:commit handler in src/main/machines/ipc.ts does not call ' +
          'commitOnMachine(input). A handler that composed its own values would ' +
          'be a second place the write decision lives.'
      );
    }
    // 86f. THE HANDLER NAMES NO OTHER GIT VERB AND NO `git ` AT ALL.
    //
    //      IT IS NARROWER THAN CONDITION 84f AND THAT IS SAID RATHER THAN
    //      HIDDEN. 84f demands that neither channel name nor handler body holds
    //      any word from VERB_WORDS, which `machines:stage` and
    //      `machines:unstage` satisfy. This channel is called `machines:commit`,
    //      so the word `commit` is in its own name. Dropping the check would
    //      lose the property it exists for, so the word this operation is named
    //      after is excluded and every other verb is still refused. The full
    //      unfiltered list is printed below so a reader sees what was excluded.
    for (const [what, named] of [
      ['the machines:commit handler', module.commitHandlerVerbs],
      ['the channel name', module.channelVerbs]
    ]) {
      if ((named ?? []).length === 0) continue;
      fail(
        `${what} names ${named.join(', ')}. The git verb is part of Tortie's ` +
          `own script text in remote-scripts.ts and it is never a value a ` +
          `caller chooses.`
      );
    }
    // 86g. THE CAP IS ONE NUMBER WRITTEN IN TWO PLACES, so they cannot drift.
    //      One is the digits in the script's `head -c` and the other is the
    //      digits of the constant in the module, both read as TEXT.
    if (module.capInModule !== row.capInScript || module.capInModule <= 0) {
      fail(
        `REMOTE_COMMIT_ANSWER_MAX_BYTES reads ${String(module.capInModule)} in ` +
          `src/main/machines/remote-commit.ts and the script caps at ` +
          `${String(row.capInScript)} bytes. A constant that disagrees with the ` +
          `command it describes is a number nobody can trust.`
      );
    }
    // 86h. A REMOTE COMMIT GETS THE SAME LEASH A LOCAL ONE GETS, because hooks
    //      run inside both. The local number is read out of ../git/service.ts
    //      as text, so a later round that changes one has to change both.
    if (
      module.remoteTimeout !== module.localTimeout ||
      module.remoteTimeout <= 0
    ) {
      fail(
        `REMOTE_COMMIT_TIMEOUT_MS is ${String(module.remoteTimeout)} ms and ` +
          `COMMIT_TIMEOUT_MS in src/main/git/service.ts is ` +
          `${String(module.localTimeout)} ms. A commit on another machine runs ` +
          `the same person's hooks a local one does, so it gets the same ` +
          `deadline. The remote door's own default is 15,000 ms, which is ` +
          `shorter than one test suite.`
      );
    }
    // 86i. The catalogue row.
    if (row.mode !== 'write') {
      fail(
        `git-commit is a ${String(row.mode)} in the catalogue and it writes. A ` +
          `write reached through the read door is refused by remote-run.ts ` +
          `before anything is composed.`
      );
    }
    if (row.params !== 6) {
      fail(
        `git-commit declares ${String(row.params)} value(s) and it reads six, ` +
          `being the repository root, the sha Tortie read, the message, the ` +
          `Phase 242.1 pair (the folder Tortie writes under and the tab's own ` +
          `folder relative to it) and, since Phase 336, that folder's pin. The ` +
          `message is still $3, so -m "$3" did not move.`
      );
    }
    if (!row.fits) {
      fail(
        `git-commit is ${String(row.bytes)} bytes of text, which does not fit ` +
          `inside one argument of a Linux login shell.`
      );
    }
    if ((row.mutators ?? []).length > 0) {
      fail(
        `git-commit names ${row.mutators.join(', ')}. It names none of the ` +
          `eleven mutating programs, and this list is MEASURED by the same ` +
          `filter condition 38 runs rather than read by eye.`
      );
    }
    // 86j. It is the eighth writer and it is at the END of the list.
    const writers86 = (data.remoteRun ?? {}).writers ?? [];
    if (writers86[7] !== 'git-commit' || writers86.length !== 8) {
      fail(
        `the catalogue's write list reads ${writers86.join(', ') || 'nothing'}. ` +
          `git-commit is the eighth and it is added at the END, because ` +
          `biggestImageCommand in the probe takes the FIRST write row and would ` +
          `otherwise measure the wrong script.`
      );
    }
    // 86k. Builder B's two files, BY SYMBOL NAME ONLY.
    if (!module.sectionNamesCommitBox) {
      fail(
        'src/renderer/scm/ScmSection.tsx does not name RemoteCommitBox, so the ' +
          'panel for a folder on another machine has no commit box and this ' +
          'channel has no caller.'
      );
    }
    if (!module.changesNamesCommit || !module.changesNamesCheckCommit) {
      fail(
        'src/renderer/scm/remote-changes.ts does not name both commit and ' +
          'checkCommit. The second is the read that answers what happened after ' +
          'an answer was lost, and a lost answer with no read to resolve it is ' +
          'the shape this phase exists to avoid.'
      );
    }
    // 86l. The guard sha is main's own field on the review answer.
    if (!module.contractHasHeadSha || !module.reviewNamesHeadSha) {
      fail(
        'MachineReviewList does not carry headSha, or ' +
          'src/main/machines/remote-review.ts does not fill it. Without the ' +
          'field the sha that guards a commit would come from the renderer.'
      );
    }
    // 86m. The summary.
    process.stdout.write(
      `\nthe one writer Phase 104 added:\n` +
        `  git-commit    6 values, being the repository root, the sha Tortie ` +
        `read, the message, the Phase 242.1 pair (the folder Tortie writes ` +
        `under and the tab's own folder relative to it) and that folder's pin ` +
        `(Phase 336). The message is still $3. One git commit per call.\n` +
        `  it is the EIGHTH write and it is last in the list, so ` +
        `biggestImageCommand still measures image-put.\n` +
        `  the catalogue now holds ${String(REMOTE_SCRIPT_COUNT)} scripts of ` +
        `which ${String(ALLOWED_WRITERS.length)} write.\n` +
        `  no confirmed field was added, so the sheet still covers six fields ` +
        `and no machine is asked again.\n` +
        `  the answer cap is ${String(module.capInModule)} bytes in the module ` +
        `and ${String(row.capInScript)} bytes in the script text.\n` +
        `  the deadline is ${String(module.remoteTimeout)} ms here and ` +
        `${String(module.localTimeout)} ms for a local commit.\n` +
        `  the redirection list is ${
          (row.redirects ?? []).length === 0
            ? 'EMPTY, measured with the probe own regex'
            : row.redirects.join(', ')
        }. That rule is weaker than image-put, which names the exact target ` +
        `every redirection must aim at.\n` +
        `  the handler and the channel name were read for git verbs with ` +
        `${(module.commitHandlerVerbsAll ?? []).join(', ') || 'none'} found ` +
        `unfiltered, and the operation own word commit excluded because the ` +
        `channel is called machines:commit.\n` +
        `  WHAT THE FAR SIDE CHECKS SINCE PHASE 242.1: $1 is the repository ` +
        `root, which git resolved. $4 and $5 carry the folder Tortie writes ` +
        `under and the tab's own folder relative to it, and condition 88 below ` +
        `reads the walk that refuses a symbolic link in any component of it, ` +
        `above the cd. Since Phase 336 $6 is that folder's pin, checked by ` +
        `identity in the same call (condition 115), and the repository root is ` +
        `reached by identity from the tab's folder rather than by its path. ` +
        `Condition 86a above reads the layers that make the same check in ` +
        `main.\n` +
        `  THE DOOR, SINCE PHASE 336 (fault 6 of research 138 section 2.5): ` +
        `six folder-bound scripts cross ONE typed door, runFolderWrite, which ` +
        `takes a WriteFolder only write-folder.ts can make and appends its pin; ` +
        `runRemoteWrite refuses every one of them before anything is composed ` +
        `(condition 114). It used to say eight callers each asked ` +
        `confirmedWriteRoot, a discipline rather than a door, and there were ` +
        `five call sites covering six scripts.\n`
    );
  }
}

// ---------------------------------------------------------------------------
// 87. Phase 234. The Architecture arm's two reads, and the argv that must not
//     drift
// ---------------------------------------------------------------------------
//
// `arch-git` runs ONE of the five git calls `src/main/arch/argv-guard.ts`
// composes, chosen by a KIND word this script matches with an `if` chain. That
// is what makes the argv defense a fact about the far side too: the words over
// there are compiled into the script text, so no value a caller sends, and
// therefore no field of a contract file, can become part of a git command line
// on either computer.
//
// A gate that read only "the script names `git`" would let the two sides drift
// the day somebody adds a flag on this Mac. So this condition reads each arm of
// the script against the composer's OWN argv, element for element, and it fails
// when an arm is missing, when an arm names words the composer did not, and
// when a kind exists on this Mac with no arm over there.
//
// It also reads the three ceilings out of the script texts and compares each
// against the exported constant it belongs to, which is the same rule
// conditions 52, 53 and 58g keep for the search, the file list and the context
// read.
//
// Pure. It reads two compiled script texts and five frozen argvs. It starts
// nothing, opens no file under the person's home and contacts no machine.

{
  const arch = data.phase234 ?? null;
  const archGit = scripts.find((row) => row.id === 'arch-git') ?? null;
  const archRead = scripts.find((row) => row.id === 'arch-read') ?? null;
  if (arch === null || archGit === null || archRead === null) {
    fail(
      'the probe printed nothing about the Architecture arm, or the catalogue ' +
        'holds no arch-git and no arch-read, so condition 87 checked nothing.'
    );
  } else {
    // 87a. Both are reads, and neither may ever become a write.
    for (const row of [archGit, archRead]) {
      if (row.mode !== 'read') {
        fail(
          `remote script ${row.id} is a ${row.mode}. The Architecture arm reads ` +
            `a folder on another machine and writes nothing there, and a write ` +
            `mode would put it behind runRemoteWrite with the eight writers.`
        );
      }
    }

    // 87b. Every kind this Mac composes has an arm, spelled with the SAME
    //      words the composer proved, and no arm names a word it did not.
    const text = String(archGit.text ?? '');
    const armStarts = [...text.matchAll(/\[ "\$k" = ([a-z-]+) \]/g)].map((hit) => ({
      kind: hit[1] ?? '',
      at: hit.index ?? 0
    }));
    const armed = armStarts.map((one) => one.kind);
    const kinds = [...(arch.kinds ?? [])].map(String);
    const missing = kinds.filter((kind) => !armed.includes(kind));
    const extra = armed.filter((kind) => !kinds.includes(kind));
    if (missing.length > 0 || extra.length > 0) {
      fail(
        `arch-git answers the kinds ${armed.join(', ') || 'none'} and ` +
          `src/main/arch/argv-guard.ts composes ${kinds.join(', ')}. ` +
          `${missing.length > 0 ? `Missing over there: ${missing.join(', ')}. ` : ''}` +
          `${extra.length > 0 ? `Named over there and nowhere here: ${extra.join(', ')}. ` : ''}` +
          `A kind with no arm runs nothing and answers 127, and an arm with no ` +
          `kind is a git command line nothing on this Mac composes.`
      );
    }
    for (let at = 0; at < armStarts.length; at += 1) {
      const arm = armStarts[at];
      const end = at + 1 < armStarts.length ? armStarts[at + 1].at : text.length;
      const body = text.slice(arm.at, end);
      const wanted = (arch.argv ?? {})[arm.kind];
      if (wanted === undefined) continue;
      const line = `git ${wanted.join(' ')}`;
      if (!body.includes(line)) {
        fail(
          `the ${arm.kind} arm of arch-git does not carry "${line}", which is ` +
            `what src/main/arch/argv-guard.ts composes on this Mac. Every git ` +
            `argv the machine arm sends is the local arm's argv byte for byte, ` +
            `and this is the check that keeps it so.`
        );
      }
      // No positional of the script may reach a git command line. The one
      // value any call carries goes to standard input, which is what the local
      // call does with it too.
      const gitLines = body
        .split('\n')
        .filter((one) => one.includes(' git ') || one.trimStart().startsWith('git '));
      for (const one of gitLines) {
        // The command line is what stands between the word `git` and the
        // shell's own `|| s=$?`, which is this script's status keeping and not
        // part of anything git is handed.
        const afterGit = one.slice(one.indexOf(' git ') + 5);
        const cut = afterGit.indexOf('||');
        const composed = (cut < 0 ? afterGit : afterGit.slice(0, cut)).trim();
        if (composed !== wanted.join(' ')) {
          fail(
            `the ${arm.kind} arm of arch-git hands git "${composed}" and ` +
              `src/main/arch/argv-guard.ts composes "${wanted.join(' ')}". ` +
              `Every git argv the machine arm sends is the local arm's argv ` +
              `byte for byte.`
          );
        }
        if (composed.includes('$')) {
          fail(
            `the ${arm.kind} arm of arch-git puts a "$" on a git command line, ` +
              `in "${one.trim()}". Nothing a caller sends may become part of a ` +
              `git command line: cat-file's requests are piped into git's ` +
              `standard input by the script, exactly as RunGitOptions.stdin ` +
              `carries them on this Mac.`
          );
        }
      }
    }

    // 87c. The one call that carries values carries them on stdin, and the
    //      script pipes its third parameter in rather than naming it.
    if (!text.includes('printf \'%s\' "$i" |')) {
      fail(
        'arch-git does not pipe its third parameter into git. The cat-file ' +
          'requests are the one value any of the five calls carries, and they ' +
          'go to standard input on both computers.'
      );
    }
    const stdin = String(arch.catFileStdin ?? '');
    if (!stdin.endsWith('\n') || !stdin.includes('HEAD:a\nHEAD:b')) {
      fail(
        `catFileBatchCall composes ${JSON.stringify(stdin)} for two requests. ` +
          `The far side pipes that text in unchanged, so one request per line ` +
          `has to be what the local composer writes.`
      );
    }

    // 87d. The three ceilings, each read out of the text it bounds.
    const gitCut = Number(arch.gitMaxBytes ?? 0) + 1;
    if (!text.includes(`head -c ${String(gitCut)}`)) {
      fail(
        `arch-git does not cut its stream at ${String(gitCut)} bytes, which is ` +
          `ARCH_GIT_MAX_BYTES plus one. The script reads one byte past the cap ` +
          `for the reason repo-files does: the cut is told rather than inferred, ` +
          `because a cut stream has lost its status line and is read as a failed ` +
          `call rather than as a shorter answer.`
      );
    }
    const readText = String(archRead.text ?? '');
    const fileCap = Number(arch.readFileMaxBytes ?? 0);
    if (!readText.includes(`head -c ${String(fileCap)}`)) {
      fail(
        `arch-read does not cut one file at ${String(fileCap)} bytes, which is ` +
          `ARCH_READ_FILE_MAX_BYTES and is MAX_READ_BYTES in ` +
          `src/main/arch/tree-facts.ts. A file this Mac would not read is not ` +
          `carried across either.`
      );
    }
    if (Number(arch.readListMaxBytes ?? 0) <= 0) {
      fail('ARCH_READ_LIST_MAX_BYTES is not a positive number of bytes.');
    }

    // 87e. Neither read follows a link, and neither opens a path that is
    //      absolute or holds `..`. Both are the review-file line reused.
    if (!readText.includes('case "$p" in /*|*..*)')) {
      fail(
        'arch-read does not refuse an absolute path and a path holding "..". ' +
          'That line is review-file\'s own and it is what keeps a read inside ' +
          'the folder the person confirmed.'
      );
    }
    if ((readText.match(/\[ ! -h "\$p" \]/g) ?? []).length !== 3) {
      fail(
        'arch-read does not test all three of its lists for a symbolic link. ' +
          'Following one would read wherever it points, outside the folder ' +
          'included, which is the lstat rule src/main/arch/tree-facts.ts keeps ' +
          'on this Mac.'
      );
    }

    process.stdout.write(
      `the Architecture arm sends two reads. arch-git carries ` +
        `${String(armed.length)} git command lines in its own text, chosen by a ` +
        `kind word, and every one of them is byte for byte what ` +
        `src/main/arch/argv-guard.ts composes on this Mac: ` +
        `${kinds.map((kind) => `${kind} = git ${((arch.argv ?? {})[kind] ?? []).join(' ')}`).join('; ')}. ` +
        `Nothing a caller sends reaches a git command line; the cat-file ` +
        `requests are piped into standard input on both computers. arch-read ` +
        `cuts one file at ${String(fileCap)} bytes, arch-git cuts its stream at ` +
        `${String(gitCut)}, and neither follows a link or opens a path outside ` +
        `the folder.\n`
    );
  }
}

// Phase 242, condition 88. A LINK INSIDE THE CONFIRMED FOLDER IS NOT A WAY OUT
// OF IT.
//
// WHY THIS CONDITION EXISTS, measured rather than argued. Research 102 section
// 5.2 drove ten containment shapes at the operator's own Mac Pro over the real
// link. Four refused correctly. A symbolic link INSIDE the confirmed folder
// pointing out of it carried three of the write verbs straight through:
// `file-put` REPLACED a file outside the folder and answered `wrote` with the
// confirmed folder named beside it, `dir-new` made a folder outside it, and
// `entry-rename` took a file OUT of the folder the person confirmed. The same
// file reached by its own name answers `outsideRoot`, so the separator rule and
// the two `case` lines were both doing their job over the path TEXT, and the
// text is not what `mv` resolves.
//
// WHAT THIS CONDITION IS NOT. It is not a demand that anything be resolved.
// Every header in this domain says a link is not RESOLVED, because resolving
// one means a second round trip and a second answer that can be stale by the
// time the write lands, and that is still true and still the reason main does
// not try. This reads a REFUSAL, asked with the shell's own `-L` in the same
// call that would otherwise have written.
//
// EVERY PIECE OF ARITHMETIC IS DONE HERE. The probe hands over three script
// texts and no verdicts, so a rewrite of the lines below cannot quietly turn a
// boolean true. And every rule is proved to be capable of failing, on planted
// texts written by this gate, before it is trusted on the real ones.
{
  const p242 = data.phase242 ?? null;
  if (p242 === null) {
    fail(
      'the probe printed nothing about the three writers that take a path, so ' +
        'condition 88 checked nothing at all.'
    );
  } else {
    /**
     * The walk over one guarded value, read out of a script's own text.
     *
     * It answers the four things that have to be true together, because any
     * one of them alone is a line that looks like a guard and is not one:
     * the value is the one it claims to guard, the walk starts at the
     * CONFIRMED FOLDER rather than anywhere else, it climbs one component at a
     * time, and the `-L` test refuses by printing a word and leaving rather
     * than by falling through.
     */
    // PHASE 336 RE-POINTED THE ROOT, never weakening the walk (build/p336/
    // SPEC.md D9, §Attack G2). Every walk now starts at ".", the folder the
    // prelude entered with ONE cd -P and checked by identity, rather than at
    // the folder's PATH. Starting at the path would be a second resolution of
    // it, which a link swapped in after the check would win.
    const walkFor = (text, value, root = '.', last = 'skip') => {
      const lines = text.split('\n');
      const at = lines.findIndex((line) => line === `lr="${value}"`);
      if (at < 0) return null;
      const body = lines.slice(at, at + 10).join('\n');
      return {
        at,
        fromRoot: lines[at + 1] === `lp="${root}"`,
        climbs:
          last === 'walk'
            ? body.includes('while [ -n "$lr" ]; do') &&
              body.includes('lp="$lp/${lr%%/*}"') &&
              body.includes('case "$lr" in */*) lr="${lr#*/}";; *) lr=;; esac')
            : body.includes('while [ "$lr" != "${lr#*/}" ]; do') &&
              body.includes('lp="$lp/${lr%%/*}"') &&
              body.includes('lr="${lr#*/}"'),
        // The LAST component. `skip` leaves it to each script, which is Phase
        // 242's ruling and condition 88c and 88d read what each one does with
        // it. `walk` asks about it too, because the three verbs that take a
        // `cwd` end in a `cd` into that very component, which is where the link
        // Phase 242 measured actually sat.
        walksLast:
          last === 'walk'
            ? body.includes('while [ -n "$lr" ]; do')
            : !body.includes('while [ -n "$lr" ]; do'),
        tests: body.includes('if [ -L "$lp" ]; then'),
        refuses: /printf '__TORTIE_RUN__outside (none none|none)__TORTIE_RUN__/.test(body),
        leaves: body.includes('exit 0')
      };
    };

    /** Every line index that writes something on that machine. */
    const writeLinesOf = (text) => {
      const lines = text.split('\n');
      const out = [];
      lines.forEach((line, at) => {
        // `rm` joined this list in the Phase 242 fix round, because the staged
        // unlink is a change on that machine and the walk has to stand above
        // it like everything else.
        if (/^\s*(mv|mkdir|chmod|ln|rm) /.test(line)) out.push(at);
        if (/> "\$t"/.test(line)) out.push(at);
      });
      return out;
    };

    const WANTED = [
      { id: 'file-put', text: p242.filePut, values: ['$2'], fields: 3 },
      { id: 'dir-new', text: p242.dirNew, values: ['$2'], fields: 2 },
      { id: 'entry-rename', text: p242.entryRename, values: ['$2', '$3'], fields: 2 }
    ];

    // 88a. Every writer that takes a path walks every value it takes, from the
    //      confirmed folder, one component at a time, and refuses by leaving.
    for (const wanted of WANTED) {
      if (typeof wanted.text !== 'string' || wanted.text.length === 0) {
        fail(
          `the catalogue holds no script called ${wanted.id}, so the write ` +
            'verb it is the far side of has no containment of its own at all.'
        );
        continue;
      }
      for (const value of wanted.values) {
        const walk = walkFor(wanted.text, value);
        if (walk === null) {
          fail(
            `${wanted.id} has no symbolic link walk over ${value}. A link ` +
              'inside the confirmed folder pointing out of it then carries ' +
              'this verb straight out of the folder the person confirmed, ' +
              'which is what research 102 section 5.2 measured on the ' +
              "operator's own machine."
          );
          continue;
        }
        if (!walk.fromRoot) {
          fail(
            `${wanted.id}'s walk over ${value} does not start at ".", the ` +
              'folder its prelude entered and checked (Phase 336). A walk that ' +
              'starts anywhere else is asking about the wrong path.'
          );
        }
        if (!walk.climbs) {
          fail(
            `${wanted.id}'s walk over ${value} does not climb one component ` +
              'at a time. Testing the whole path once misses every ' +
              'intermediate directory, which is where the link that was ' +
              'measured sat.'
          );
        }
        if (!walk.tests) {
          fail(
            `${wanted.id}'s walk over ${value} never asks [ -L ]. A walk that ` +
              'tests nothing is not a guard.'
          );
        }
        if (!walk.refuses || !walk.leaves) {
          fail(
            `${wanted.id}'s walk over ${value} does not print the outside word ` +
              'and leave. A guard that falls through is not a refusal.'
          );
        }
      }
    }

    // 88b. THE WALK STANDS ABOVE EVERY LINE THAT WRITES. This is condition
    //      50b's shape and it is the half that makes "nothing was changed" a
    //      true sentence rather than a hopeful one.
    for (const wanted of WANTED) {
      if (typeof wanted.text !== 'string' || wanted.text.length === 0) continue;
      const writes = writeLinesOf(wanted.text);
      if (writes.length === 0) {
        fail(
          `${wanted.id} has no line this gate recognises as writing on that ` +
            'machine, so condition 88b is checking nothing.'
        );
        continue;
      }
      for (const value of wanted.values) {
        const walk = walkFor(wanted.text, value);
        if (walk === null) continue;
        const firstWrite = Math.min(...writes);
        if (walk.at > firstWrite) {
          fail(
            `${wanted.id} writes at line ${String(firstWrite)} and does not ` +
              `walk ${value} for a link until line ${String(walk.at)}. A ` +
              'refusal after the write is not a refusal, and the sentence a ' +
              'person reads says nothing was changed.'
          );
        }
      }
    }

    // 88c. `file-put`'s TWO EXTRA LINES, which the walk deliberately does not
    //      cover and which the other two scripts deliberately do not carry.
    //
    //      The last component: a link there means the file this call would
    //      replace is not under the confirmed folder. The checksum arm reads it
    //      THROUGH the link and the `mv` then lands on the link rather than on
    //      what was read.
    //
    //      The staged name: `> "$t"` FOLLOWS a link, so one planted at
    //      `<file>.tortie-part` takes the payload outside the folder before the
    //      `mv` runs at all. That is `src/main/credentials/nofollow.ts`'s shape
    //      exactly, and this domain had not taken the same lesson.
    const putText = typeof p242.filePut === 'string' ? p242.filePut : '';
    const putLines = putText.split('\n');
    const leafAt = putLines.findIndex(
      (line) => line === 'if [ -L "$f" ] || [ -L "$t" ]; then'
    );
    if (leafAt < 0) {
      fail(
        'file-put does not refuse a last component that is a link and does ' +
          'not refuse a link planted at its staged name. The redirection that ' +
          'writes the payload follows one, so a link at "$t" puts the bytes ' +
          'outside the confirmed folder before the mv runs at all, which is ' +
          "src/main/credentials/nofollow.ts's shape in this domain."
      );
    } else {
      const stagedAt = putLines.findIndex((line) => line === 't="$f.tortie-part"');
      const putWrites = writeLinesOf(putText);
      const firstPutWrite = putWrites.length === 0 ? -1 : Math.min(...putWrites);
      if (stagedAt < 0 || leafAt < stagedAt) {
        fail(
          'file-put asks about its staged name before that name exists, so ' +
            'the test reads an empty value and can never refuse.'
        );
      }
      if (firstPutWrite >= 0 && leafAt > firstPutWrite) {
        fail(
          `file-put writes at line ${String(firstPutWrite)} and does not ask ` +
            `about the link at its target until line ${String(leafAt)}.`
        );
      }
    }

    // 88d. `entry-rename` STILL ALLOWS A LAST COMPONENT THAT IS A LINK, and
    //      that is deliberate rather than an oversight. Renaming a symbolic
    //      link is exactly what its `[ -e ] || [ -L ]` presence test was
    //      written for, and `mv` renames the link itself rather than following
    //      it, so the entry stays inside the confirmed folder. A round that
    //      "finished off" this refusal would take that away.
    const renameText = typeof p242.entryRename === 'string' ? p242.entryRename : '';
    if (!renameText.includes('if [ -e "$s" ] || [ -L "$s" ]; then sp=1; fi')) {
      fail(
        'entry-rename no longer treats a symbolic link as an entry that is ' +
          'there. Phase 242 refuses a link in a DIRECTORY component and must ' +
          'not refuse one as the entry being renamed, because a dangling link ' +
          'would then be reported as gone.'
      );
    }
    if (renameText.includes('[ -L "$s" ]; then\n')) {
      fail(
        'entry-rename appears to refuse an entry that is a symbolic link. ' +
          'That is not this phase\'s refusal and it would break the rename of ' +
          'a link, which the script was written to allow.'
      );
    }

    // 88f. THE LINK KIND `-L` CANNOT SEE, which is the fix round's finding and
    //      the reason this condition has a second half at all.
    //
    //      A HARD LINK is not a link to the shell. It IS the file, under a
    //      second name, and `[ -L ]` reads false on it. The phase's verifier
    //      planted one at the staged name `<file>.tortie-part` on the
    //      operator's own Mac Pro, drove it through Tortie's own
    //      `machines.putFile`, and the file OUTSIDE the confirmed folder took
    //      the payload while the answer read `wrote` with the confirmed folder
    //      named beside it. That is arm a9's outcome at the parent commit,
    //      reached by the one shape the refusal could not see.
    //
    //      `src/main/credentials/nofollow.ts` is unlink then create
    //      exclusively, and 88c took the `-L` half alone. This reads the other
    //      half: every creation of the staged name has an unlink of that name
    //      standing above it, the creation is exclusive, and every `rm` in the
    //      text is that one unlink and nothing else.
    //      PHASE 242.2 WIDENED THIS FROM ONE SCRIPT TO EVERY SCRIPT THAT
    //      STAGES A NAME, rather than writing a second checker beside it. As
    //      Phase 242 shipped it, 88f read `file-put`'s text alone, and
    //      `image-put` stages a name too: `t="$f.part"` under
    //      `$HOME/.tortie/images`, created by a redirection with no unlink in
    //      front of it. A SYMLINK and a HARD LINK planted there each carried a
    //      picture's bytes out of that directory while the script answered
    //      `added` with the payload's own byte count and its own sha256, driven
    //      under /bin/sh, on the operator's Mac Pro's own shell, and through
    //      Tortie's own `machines.putImage` against that machine (research 105
    //      sections 4 and 5). The three questions are the same three questions,
    //      so the list is what grew.
    //
    //      `image-put` has no confirmed folder, so 88a to 88e do not apply to
    //      it and it is not in WANTED. This is the only half of condition 88
    //      that is about a name the script composed for ITSELF, which is why it
    //      is the half that widens.
    const imagePutText = typeof p242.imagePut === 'string' ? p242.imagePut : '';
    // PHASE 242.1's two, read here beside the other script texts and used
    // by conditions 88h to 88k below.
    const stageText = typeof p242.gitStage === 'string' ? p242.gitStage : '';
    const commitText242 =
      typeof p242.gitCommit === 'string' ? p242.gitCommit : '';
    const STAGED_WRITERS = [
      { id: 'file-put', text: putText },
      { id: 'image-put', text: imagePutText }
    ];
    for (const writer of STAGED_WRITERS) {
      if (writer.text.length === 0) {
        fail(
          `the catalogue holds no script called ${writer.id}, so condition ` +
            '88f read nothing for it at all.'
        );
        continue;
      }
      const staged = stagedUnlinkFacts(writer.text);
      if (staged.creates.length === 0) {
        fail(
          `${writer.id} has no line this gate recognises as creating its ` +
            'staged file, so condition 88f is checking nothing.'
        );
        continue;
      }
      if (!staged.unlinkedBeforeEveryCreate) {
        fail(
          `${writer.id} creates its staged file at a name it did not unlink ` +
            'first. A hard link planted there is invisible to [ -L ] and the ' +
            'redirection follows it, so the payload lands outside the ' +
            'directory the answer names before the mv runs at all, which is ' +
            "what was measured on the operator's own machine."
        );
      }
      if (!staged.exclusive) {
        fail(
          `${writer.id} unlinks its staged name and creates it without ` +
            'set -C. The unlink alone leaves the window between itself and ' +
            'the create, and the exclusive create is what closes it. NO ' +
            'BEHAVIOURAL ARM CAN SEE THIS CLAUSE, which is why it is read ' +
            'here as text.'
        );
      }
      if (!staged.onlyTheStagedName) {
        fail(
          `${writer.id} names rm on the line ` +
            `${JSON.stringify(staged.rms.find((one) => one.bare !== STAGED_UNLINK)?.bare ?? '')}, ` +
            `which is not the staged unlink. The unlink is allowed because it ` +
            `removes one name the script composed for itself and is narrower ` +
            `than the redirection it stands in front of. Nothing else is.`
        );
      }
    }

    // 88h. PHASE 242.1. THE THREE WRITERS THAT TAKE A `cwd` RATHER THAN A PATH.
    //
    //      Phase 242 left these three open on purpose and wrote down why: they
    //      are handed the REPOSITORY ROOT, which that machine's own
    //      `git rev-parse --show-toplevel` printed with every link already
    //      resolved, and never the folder the person confirmed, so there was
    //      nothing on the far side to walk down from. Measured on the
    //      operator's own Mac Pro on 2026-09-07: `git-stage` with a `cwd` of
    //      `<confirmed folder>/escape`, where `escape` is a symbolic link,
    //      answered `done` and staged a file in the repository OUTSIDE the
    //      confirmed folder, with `repoPath` and `writeRoot` side by side in
    //      the same answer and nothing comparing them. `git-commit` refused on
    //      its HEAD guard alone, and the sha it handed back was the outside
    //      repository's own, which is what a tab really opened through the link
    //      would have drawn.
    //
    //      `$3` and `$4` on the two index verbs, and `$4` and `$5` on the
    //      commit, carry the confirmed folder and the tab's own folder relative
    //      to it. THE WALK IS THE `walk` MODE, which asks about the LAST
    //      component too, and that is the whole of the difference: the shipped
    //      `skip` mode never asks about it, and with a confirmed folder of
    //      `<root>` and a tab at `<root>/escape` the relative part is `escape`,
    //      holds no `/`, and the `skip` loop's body never runs at all.
    //
    //      NOTHING BELOW THE CHECKED FOLDER IS RESOLVED. No `readlink`, no
    //      `realpath` and no second round trip. The other answer on the table
    //      was `pwd -P` against `$1`, and it refuses NOTHING, because `$1` is
    //      already a physical path; research 104 section 5 has that reading on
    //      both machines. PHASE 336 CHANGED ONE THING ABOVE THE WALK AND IT IS
    //      SAID HERE: the prelude enters the FOLDER itself once with `cd -P`
    //      and checks its device and inode against the pin in the same call
    //      (condition 115), and the walk then starts at "." from inside it.
    //      The tab's own folder and the repository root below that are reached
    //      by `cd -P` too, after the walk has refused every link on the way.
    const WANTED_CWD = [
      // PHASE 336: `folder` is the positional that carries the folder Tortie
      // writes under; the walk itself starts at "." (`root`), the folder the
      // prelude entered with one cd -P and checked by identity.
      {
        id: 'git-stage',
        text: p242.gitStage,
        folder: '$3',
        root: '.',
        value: '$4',
        fields: 2
      },
      {
        id: 'git-unstage',
        text: p242.gitUnstage,
        folder: '$3',
        root: '.',
        value: '$4',
        fields: 2
      },
      {
        id: 'git-commit',
        text: p242.gitCommit,
        folder: '$4',
        root: '.',
        value: '$5',
        fields: 3
      }
    ];

    /**
     * Every line index of one of these three that runs a git or enters the
     * folder. THE `cd` IS IN THE LIST and it is the important one: the `cd` is
     * what follows the link, so a walk below it has already lost.
     */
    const gitLinesOf = (text) => {
      const lines = text.split('\n');
      const out = [];
      lines.forEach((line, at) => {
        if (/(^|[\s$(])git (add|restore|rm|commit|rev-parse) /.test(line)) {
          out.push(at);
        }
        // PHASE 336: the cds below the prelude, into the tab's own folder
        // ("./$c", "./$5") and into the repository root found by identity
        // ("$wd"). The prelude's own cd -P into the checked folder stands
        // ABOVE the walk by design and is not one of these.
        if (/^\s*cd (?:-P )?(?:-- )?"(?:\.\/|\$wd)/.test(line)) out.push(at);
      });
      return out;
    };

    for (const wanted of WANTED_CWD) {
      if (typeof wanted.text !== 'string' || wanted.text.length === 0) {
        fail(
          `the catalogue holds no script called ${wanted.id}, so the write ` +
            'verb it is the far side of has no containment of its own at all.'
        );
        continue;
      }
      const walk = walkFor(wanted.text, wanted.value, wanted.root, 'walk');
      if (walk === null) {
        fail(
          `${wanted.id} has no symbolic link walk over ${wanted.value}, which ` +
            "carries the tab's own folder relative to the confirmed folder. A " +
            'link inside that folder pointing out of it then carries this ' +
            'verb into whatever repository the link really points at, which ' +
            "is what Phase 242 measured on the operator's own machine."
        );
        continue;
      }
      if (!walk.fromRoot) {
        fail(
          `${wanted.id}'s walk over ${wanted.value} does not start at ` +
            `".", the folder its prelude entered and checked (Phase 336). A ` +
            'walk that starts anywhere else is asking about the wrong path.'
        );
      }
      if (!walk.climbs) {
        fail(
          `${wanted.id}'s walk over ${wanted.value} does not climb one ` +
            'component at a time. Testing the whole path once misses every ' +
            'intermediate directory.'
        );
      }
      if (!walk.walksLast) {
        fail(
          `${wanted.id}'s walk over ${wanted.value} skips the LAST component. ` +
            'That component is the folder the far side cds into, and it is ' +
            'exactly where the link Phase 242 measured sat: a relative part ' +
            'of "escape" holds no separator at all, so a walk that stops ' +
            'short of it walks nothing and refuses nothing.'
        );
      }
      if (!walk.tests) {
        fail(
          `${wanted.id}'s walk over ${wanted.value} never asks [ -L ]. A walk ` +
            'that tests nothing is not a guard.'
        );
      }
      if (!walk.refuses || !walk.leaves) {
        fail(
          `${wanted.id}'s walk over ${wanted.value} does not print the ` +
            'outside word and leave. A guard that falls through is not a ' +
            'refusal.'
        );
      }
      // 88i. IT STANDS ABOVE THE `cd` AND ABOVE EVERY GIT, which is what makes
      //      "nothing was changed" a true sentence for these three. It is
      //      condition 88b's shape asked of the lines that matter here.
      const gits = gitLinesOf(wanted.text);
      if (gits.length === 0) {
        fail(
          `${wanted.id} has no line this gate recognises as entering the ` +
            'folder or running a git, so condition 88i is checking nothing.'
        );
      } else if (walk.at > Math.min(...gits)) {
        fail(
          `${wanted.id} enters the folder or runs a git at line ` +
            `${String(Math.min(...gits))} and does not walk ${wanted.value} ` +
            `for a link until line ${String(walk.at)}. The cd is what follows ` +
            'the link, so a refusal below it is not a refusal.'
        );
      }
      // 88j. THE TWO NEW VALUES ARE GUARDED, and separately. The confirmed
      //      folder has to be absolute and hold no `..`, which is the same pair
      //      file-put asks of its own `$1`. The relative part may be neither
      //      absolute nor climbing, or the walk would compose a path outside
      //      the folder and then ask whether that path is a link, which is a
      //      question about the wrong place.
      const lines = wanted.text.split('\n');
      // PHASE 336 RE-POINTED ALL THREE (SPEC D12): each prints badname inside
      // the markers and exits 0. The folder's `..` line stands in the legacy
      // branch, so it is matched indented; a pinned folder is judged by
      // identity instead (D9).
      const guards = [
        [wanted.folder, `case "${wanted.folder}" in /*) ;; *) ${farRefusal('badname', wanted.fields)};; esac`, 'is absolute'],
        [wanted.folder, `case "${wanted.folder}" in *..*) ${farRefusal('badname', wanted.fields)};; esac`, 'holds no .. (a legacy root)'],
        [
          wanted.value,
          `case "${wanted.value}" in /*|*..*) ${farRefusal('badname', wanted.fields)};; esac`,
          'neither climbs nor is absolute'
        ]
      ];
      for (const [name, line, why] of guards) {
        const at = lines.findIndex((one) => one.trim() === line);
        if (at < 0) {
          fail(
            `${wanted.id} never asserts that ${name} ${why}. ` +
              `The line it is missing is: ${line}`
          );
        } else if (at > walk.at) {
          fail(
            `${wanted.id} asserts that ${name} ${why} at line ` +
              `${String(at)}, below the walk at line ${String(walk.at)}. A ` +
              'walk over an unguarded value composes paths outside the folder ' +
              'and asks about those.'
          );
        }
      }
    }

    // 88k. AND THE THREE PATH VERBS DID NOT QUIETLY JOIN THEM. Phase 242 ruled
    //      that the last component is left to each of those three, and
    //      conditions 88c and 88d read what each one does with it. A round that
    //      switched them to the `walk` mode would refuse a rename of a link,
    //      which entry-rename was written to allow, so the mode is asserted in
    //      both directions rather than in one.
    for (const wanted of WANTED) {
      if (typeof wanted.text !== 'string' || wanted.text.length === 0) continue;
      for (const value of wanted.values) {
        const walk = walkFor(wanted.text, value, '.', 'skip');
        if (walk !== null && !walk.walksLast) {
          fail(
            `${wanted.id}'s walk over ${value} took the Phase 242.1 walk mode, ` +
              'which asks about the last component. That is the cwd verbs\' ' +
              'mode. entry-rename must still rename a symbolic link, file-put ' +
              'refuses its own last component in two lines of its own, and ' +
              "dir-new's last component is not there yet."
          );
        }
      }
    }

    // 88l. PHASE 242.1'S FIX ROUND. EVERY CALLER SENDS THE NUMBER OF VALUES
    //      THE CATALOGUE DECLARES, and this rule exists because this phase
    //      broke a check by moving an arity and nothing said so.
    //
    //      `runRemoteScript` counts arguments at STEP 3 of the door, ABOVE the
    //      connected-only refusal at step 4. So a call site left behind by an
    //      arity change does not merely fail, it fails for the WRONG REASON:
    //      `npm run smoke:remote`'s arm 10k, which exists to prove that a write
    //      to a machine that is not answering is refused before anything is
    //      composed, read back `remote script "git-commit" reads 5 value(s) and
    //      was given 3` and never reached the refusal it was written for. Its
    //      sibling arm one screen above it, which proves the read-door refusal
    //      at step 2, kept passing for the same stale list, because step 2
    //      happens to fire first. A rule that only ran the smoke would have
    //      caught the first and not the second.
    //
    //      WHAT IT READS is every `.ts`, `.tsx`, `.mjs` and `.mts` under `src`
    //      and `build` whose text calls either door with a LITERAL script id
    //      and a LITERAL array of values. Comments are stripped first, because
    //      a comma inside a comment inside the array reads as another value and
    //      three production call sites carry one. A call whose id or list is
    //      computed is skipped and cannot be read here; the two probes that
    //      compose their lists at run time, `build/probe-p103-stage.mjs` and
    //      `build/probe-p104-commit.mjs`, assert the same thing against the
    //      catalogue inside their own `send`, which is where that shape has to
    //      be caught.
    //
    //      THE POPULATION IS FLOORED for the reason `gate:electron`'s is: a set
    //      derived by the same reader that checks it cannot disagree with
    //      itself, so the number of sites this rule can READ is asserted not to
    //      shrink. Adding a call site raises the floor in the same commit;
    //      deleting one deliberately lowers it and names the file.
    //
    //      TWO EXEMPTIONS, both named rather than pattern matched.
    //      `src/main/machines/__tests__/remote-run.test.ts` is the door's own
    //      unit test and ONE of its arms hands `store-head` one value ON
    //      PURPOSE, to prove step 3 fires at all. Its other sites are read like
    //      anybody's, and the count of deliberate ones is pinned at one, so the
    //      exemption cannot quietly grow. And this file itself is skipped,
    //      because the planted texts below are deliberately wrong call sites
    //      written as string literals; the plants are what proves the reader
    //      instead.
    const ARITY_ROOTS = ['src', 'build'];
    const ARITY_DOOR_TEST = 'src/main/machines/__tests__/remote-run.test.ts';
    const ARITY_SELF = 'build/conformance-machines.mjs';
    /**
     * Measured on 2026-09-09 at 60. PHASE 336 RAISED IT TO 67, measured on
     * 2026-10-05 over its build: the third door (`runFolderWrite`) is read
     * now, and the phase added its sites in the five verbs, `folder-pin`'s
     * reads in write-folder.ts and the p336 suites. See the paragraph above
     * before changing it.
     */
    const ARITY_SITE_FLOOR = 67;
    /** The one arm of the door's own test that is wrong on purpose. */
    const ARITY_DELIBERATE = 1;

    const paramsOf = new Map(
      scripts.map((row) => [row.id, row.params])
    );
    /** PHASE 336: the ids whose pin runFolderWrite appends (D13). */
    const folderBoundIds = new Set(
      ((data.phase336 ?? {}).catalogue ?? []).filter((row) => row.bound === 'folder').map((row) => row.id)
    );
    if (paramsOf.size === 0) {
      fail(
        'condition 88l has no catalogue to compare a caller against, so it is ' +
          'checking nothing at all.'
      );
    }

    /**
     * Every door call in one file's text that names a literal script and hands
     * it a literal list. `{ id, count, line }` per site, and nothing else.
     */
    //      PHASE 336 ADDED THE THIRD DOOR. `runFolderWrite(ctx, folder, id,
    //      list)` names its script one argument later and APPENDS THE PIN, so
    //      a site there sends its list plus one; and a folder-bound id called
    //      through `runRemoteWrite` is refused at the door's step 2b, before
    //      the count, so the list it composes is read against the count
    //      WITHOUT the pin (condition 114 owns the refusal itself).
    const arityCallsIn = (code) => {
      const found = [];
      const re = /\b(runRemoteRead|runRemoteWrite|runFolderWrite)\s*\(/g;
      let at;
      while ((at = re.exec(code)) !== null) {
        const open = at.index + at[0].length - 1;
        const parts = callArguments(code, open);
        const viaFolder = at[1] === 'runFolderWrite';
        const named = /^'([a-z0-9-]+)'$/.exec(parts[viaFolder ? 2 : 1] ?? '');
        if (named === null) continue;
        const list = parts[viaFolder ? 3 : 2] ?? '';
        if (!list.startsWith('[') || !list.endsWith(']')) continue;
        const inner = callArguments(list, 0);
        if (inner.some((one) => one.startsWith('...'))) continue;
        const values = inner.length === 1 && inner[0] === '' ? [] : inner;
        found.push({
          id: named[1],
          count: values.length + (viaFolder ? 1 : 0),
          door: at[1],
          line: lineAt(code, at.index)
        });
      }
      return found;
    };

    const arityFiles = [];
    const walkForArity = (at) => {
      let names;
      try {
        names = readdirSync(at);
      } catch {
        return;
      }
      for (const name of names) {
        if (name === 'node_modules' || name === '.git') continue;
        const path = join(at, name);
        let stat;
        try {
          stat = statSync(path);
        } catch {
          continue;
        }
        if (stat.isDirectory()) {
          walkForArity(path);
          continue;
        }
        if (/\.(ts|tsx|mjs|mts)$/.test(name)) arityFiles.push(path);
      }
    };
    for (const one of ARITY_ROOTS) walkForArity(join(process.cwd(), one));

    let arityRead = 0;
    let arityDeliberate = 0;
    for (const path of arityFiles) {
      const where = relative(process.cwd(), path);
      if (where === ARITY_SELF) continue;
      let code;
      try {
        code = stripComments(readFileSync(path, 'utf8'));
      } catch {
        continue;
      }
      for (const site of arityCallsIn(code)) {
        const declared = paramsOf.get(site.id);
        // A name nobody wrote down is step 1 of the door and condition 82's
        // business, not this rule's.
        if (typeof declared !== 'number') continue;
        // A script that is not folder-bound, sent through the folder door, is
        // refused at the door's step 2 or 2b before anything is counted:
        // condition 114's business, not this rule's (the p336 suite's own arm
        // sends a read through it on purpose).
        if (site.door === 'runFolderWrite' && !folderBoundIds.has(site.id)) continue;
        // A folder-bound id through the MACHINE door is refused at step 2b,
        // also before the count, so either list a caller could have meant is
        // read as right: the one main composes, and the one with a pin on it.
        const wanted = declared;
        const also =
          site.door === 'runRemoteWrite' && folderBoundIds.has(site.id) ? declared - 1 : declared;
        arityRead += 1;
        if (site.count === wanted || site.count === also) continue;
        if (where === ARITY_DOOR_TEST) {
          arityDeliberate += 1;
          continue;
        }
        fail(
          `${where}:${String(site.line)} hands ${site.id} ` +
            `${String(site.count)} value(s) and the catalogue declares ` +
            `${String(wanted)}. The door counts arguments at step 3, above the ` +
            'connected-only refusal at step 4, so this call reads back the ' +
            'wrong refusal rather than the one it was written for.'
        );
      }
    }
    if (arityRead < ARITY_SITE_FLOOR) {
      fail(
        `condition 88l could read ${String(arityRead)} call site(s) against a ` +
          `floor of ${String(ARITY_SITE_FLOOR)}. A site that stopped being ` +
          'readable is a site this rule no longer covers, so a deliberate ' +
          'deletion lowers the floor in the same commit and names the file.'
      );
    }
    if (arityDeliberate !== ARITY_DELIBERATE) {
      fail(
        `${ARITY_DOOR_TEST} holds ${String(arityDeliberate)} call site(s) ` +
          `whose count is wrong on purpose and exactly ` +
          `${String(ARITY_DELIBERATE)} is the arm that proves step 3 fires. ` +
          'Every other site in that file is read like anybody\'s.'
      );
    }

    // 88l's own proof. Four planted texts through the same reader, three of
    // which must be read as a mismatch and one as a call this rule cannot see.
    // The first is the exact shape that shipped broken.
    const arityPlants = [
      {
        why: 'the shape that shipped broken, three values into a five value script',
        text:
          "runRemoteWrite(ctx, 'git-commit', ['/nowhere/p104', 'none', 'msg'])",
        expect: (sites) =>
          sites.length === 1 && sites[0].id === 'git-commit' && sites[0].count === 3
      },
      {
        why: 'a comma inside a comment inside the list, which three real sites carry',
        text:
          "runRemoteRead(ctx, 'repo-files', [\n  input.cwd,\n  // the cap, plus one\n  String(cap + 1)\n])",
        expect: (sites) => sites.length === 1 && sites[0].count === 2
      },
      {
        why: 'a spread in the list, which this rule cannot count and must skip',
        text: "runRemoteWrite(ctx, 'git-stage', [repo, list, ...under(repo)])",
        expect: (sites) => sites.length === 0
      },
      {
        why: 'a computed id, which this rule cannot resolve and must skip',
        text: "runRemoteWrite(ctx, SCRIPT_OF[verb], [repo, list, root, rel])",
        expect: (sites) => sites.length === 0
      }
    ];
    for (const plant of arityPlants) {
      const sites = arityCallsIn(stripComments(plant.text));
      if (!plant.expect(sites)) {
        fail(
          `condition 88l's reader got "${plant.why}" wrong. It read ` +
            `${JSON.stringify(sites)}.`
        );
      }
    }

    process.stdout.write(
      `\nevery caller sends what the catalogue declares (88l):\n` +
        `  ${String(arityRead)} literal call site(s) read against a floor of ` +
        `${String(ARITY_SITE_FLOOR)}, of which ${String(arityDeliberate)} is ` +
        `the door's own test arm that is wrong on purpose\n` +
        `  ${String(arityPlants.length)} planted call sites behaved, three of ` +
        `them shapes this rule must skip or must count exactly\n`
    );

    // 88e. THE PROOF THAT EVERY RULE ABOVE CAN FAIL. Six planted texts, each
    //      one real script with exactly one clause taken out or moved, run
    //      through the same readers. A gate whose scanners cannot fail is a
    //      sentence rather than a check, and this file's own history is the
    //      reason that is said out loud.
    const planted = [
      {
        why: 'the walk removed whole',
        text: putText.replace(/lr="\$2"\nlp="\."\nwhile[\s\S]*?\ndone\n/, ''),
        expect: (t) => walkFor(t, '$2') === null
      },
      {
        why: 'the walk started somewhere other than the confirmed folder',
        text: putText.replace('lr="$2"\nlp="."', 'lr="$2"\nlp="$1"'),
        expect: (t) => walkFor(t, '$2')?.fromRoot === false
      },
      {
        why: 'the -L test taken out of the walk',
        text: putText.replace('if [ -L "$lp" ]; then', 'if false; then'),
        expect: (t) => walkFor(t, '$2')?.tests === false
      },
      {
        why: 'the walk moved below the line that writes',
        text: (() => {
          const lines = putText.split('\n');
          const at = lines.findIndex((line) => line === 'lr="$2"');
          if (at < 0) return putText;
          const walk = lines.splice(at, 10);
          const mv = lines.findIndex((line) => line.startsWith('mv '));
          lines.splice(mv + 1, 0, ...walk);
          return lines.join('\n');
        })(),
        expect: (t) => {
          const walk = walkFor(t, '$2');
          const writes = writeLinesOf(t);
          return walk !== null && writes.length > 0 && walk.at > Math.min(...writes);
        }
      },
      {
        why: "file-put's leaf and staged pair removed",
        text: putText.replace('if [ -L "$f" ] || [ -L "$t" ]; then\n', 'if false; then\n'),
        expect: (t) =>
          t.split('\n').findIndex(
            (line) => line === 'if [ -L "$f" ] || [ -L "$t" ]; then'
          ) < 0
      },
      {
        why: "entry-rename's walk over $3 removed",
        text: renameText.replace(/lr="\$3"\nlp="\."\nwhile[\s\S]*?\ndone\n/, ''),
        expect: (t) => walkFor(t, '$3') === null
      },
      // The fix round's three, one per clause of 88f. The first is the shape
      // that really shipped and really escaped.
      {
        why: 'the staged unlink removed, which is the shape that escaped',
        text: putText.split('\n').filter((line) => line.trim() !== STAGED_UNLINK).join('\n'),
        expect: (t) => stagedUnlinkFacts(t).unlinkedBeforeEveryCreate === false
      },
      {
        why: 'the staged unlink moved below the redirection it guards',
        text: (() => {
          const lines = putText.split('\n');
          const at = lines.findIndex((line) => line.trim() === STAGED_UNLINK);
          if (at < 0) return putText;
          const one = lines.splice(at, 1);
          const mv = lines.findIndex((line) => line.startsWith('mv '));
          lines.splice(mv, 0, ...one);
          return lines.join('\n');
        })(),
        expect: (t) => stagedUnlinkFacts(t).unlinkedBeforeEveryCreate === false
      },
      {
        why: 'the exclusive create removed, leaving the unlink alone',
        text: putText.split('\n').filter((line) => line.trim() !== 'set -C').join('\n'),
        expect: (t) => stagedUnlinkFacts(t).exclusive === false
      },
      {
        why: 'an rm that names the person\'s own file rather than the staged name',
        text: putText.replace(STAGED_UNLINK, 'rm -f "$f"'),
        expect: (t) => stagedUnlinkFacts(t).onlyTheStagedName === false
      },
      // PHASE 242.2's four, one per clause of 88f read over `image-put`. The
      // first is the shape that really shipped and really escaped, and the
      // third is the ONLY proof `set -C` has anywhere, because no behavioural
      // arm can reach the window it closes.
      {
        why: "image-put's staged unlinks removed, which is the shape that escaped",
        text: imagePutText
          .split('\n')
          .filter((line) => line.trim() !== STAGED_UNLINK)
          .join('\n'),
        expect: (t) => stagedUnlinkFacts(t).unlinkedBeforeEveryCreate === false
      },
      {
        why: "image-put's first staged unlink moved below the redirection it guards",
        text: (() => {
          const lines = imagePutText.split('\n');
          const at = lines.findIndex((line) => line.trim() === STAGED_UNLINK);
          if (at < 0) return imagePutText;
          const one = lines.splice(at, 1);
          const mv = lines.findIndex((line) => line.trim().startsWith('mv '));
          if (mv < 0) return imagePutText;
          lines.splice(mv, 0, ...one);
          return lines.join('\n');
        })(),
        expect: (t) => stagedUnlinkFacts(t).unlinkedBeforeEveryCreate === false
      },
      {
        why: "image-put's exclusive create removed, leaving the unlinks alone",
        text: imagePutText
          .split('\n')
          .filter((line) => line.trim() !== 'set -C')
          .join('\n'),
        expect: (t) => stagedUnlinkFacts(t).exclusive === false
      },
      {
        why: "an rm in image-put that names the picture rather than the staged name",
        text: imagePutText.replace(STAGED_UNLINK, 'rm -f "$f"'),
        expect: (t) => stagedUnlinkFacts(t).onlyTheStagedName === false
      },
      // Phase 242.1's seven, one per clause of 88h, 88i and 88j. The third is
      // THE SHAPE THAT REALLY SHIPPED: the walk in the mode the three path
      // verbs take, which never asks about the last component and therefore
      // refuses nothing at all for a relative part of `escape`.
      {
        why: "git-stage's walk over the tab's own folder removed whole",
        from: stageText,
        text: stageText.replace(/lr="\$4"\nlp="\."\nwhile[\s\S]*?\ndone\n/, ''),
        expect: (t) => walkFor(t, '$4', '.', 'walk') === null
      },
      {
        why: "git-stage's walk started at the repository root rather than the confirmed folder",
        from: stageText,
        text: stageText.replace('lr="$4"\nlp="."', 'lr="$4"\nlp="$1"'),
        expect: (t) => walkFor(t, '$4', '.', 'walk')?.fromRoot === false
      },
      {
        why: "git-stage's walk put back into the mode that skips the last component",
        from: stageText,
        text: stageText
          .replace('while [ -n "$lr" ]; do', 'while [ "$lr" != "${lr#*/}" ]; do')
          .replace(
            '  case "$lr" in */*) lr="${lr#*/}";; *) lr=;; esac',
            '  lr="${lr#*/}"'
          ),
        expect: (t) => walkFor(t, '$4', '.', 'walk')?.walksLast === false
      },
      {
        why: "the -L test taken out of git-stage's walk",
        from: stageText,
        text: stageText.replace('if [ -L "$lp" ]; then', 'if false; then'),
        expect: (t) => walkFor(t, '$4', '.', 'walk')?.tests === false
      },
      {
        why: "git-stage's guard on the relative part removed, so the walk composes paths outside the folder",
        from: stageText,
        text: stageText.replace(`case "$4" in /*|*..*) ${farRefusal('badname', 2)};; esac\n`, ''),
        expect: (t) => t.split('\n').indexOf(`case "$4" in /*|*..*) ${farRefusal('badname', 2)};; esac`) < 0
      },
      {
        why: "git-commit's walk over the tab's own folder removed whole",
        from: commitText242,
        text: commitText242.replace(/lr="\$5"\nlp="\."\nwhile[\s\S]*?\ndone\n/, ''),
        expect: (t) => walkFor(t, '$5', '.', 'walk') === null
      },
      {
        why: "git-commit's walk moved below the cd that follows the link",
        from: commitText242,
        text: (() => {
          const lines = commitText242.split('\n');
          const at = lines.findIndex((line) => line === 'lr="$5"');
          if (at < 0) return commitText242;
          const walk = lines.splice(at, 10);
          // PHASE 336: the cd that follows the link is the one into the
          // tab's own folder below the checked folder.
          const cd = lines.findIndex((line) => line.startsWith('cd -P -- "./$5"'));
          lines.splice(cd + 1, 0, ...walk);
          return lines.join('\n');
        })(),
        expect: (t) => {
          const walk = walkFor(t, '$5', '.', 'walk');
          const gits = gitLinesOf(t);
          return walk !== null && gits.length > 0 && walk.at > Math.min(...gits);
        }
      }
    ];
    let plantsBehaved = 0;
    for (const plant of planted) {
      const from = plant.from ?? null;
      const unchanged =
        from === null
          ? plant.text === putText ||
            plant.text === renameText ||
            plant.text === imagePutText
          : plant.text === from || from.length === 0;
      if (unchanged) {
        fail(
          `condition 88e could not plant "${plant.why}" — the text it edits is ` +
            'not in the script any more, so this arm proved nothing.'
        );
        continue;
      }
      if (plant.expect(plant.text)) plantsBehaved += 1;
      else {
        fail(
          `condition 88e planted "${plant.why}" into the real script text and ` +
            'the reader above still read it as sound. That reader cannot fail, ' +
            'so it is not checking anything.'
        );
      }
    }

    process.stdout.write(
      `a symbolic link inside the confirmed folder is not a way out of it. ` +
        `file-put, dir-new and entry-rename walk every path value they take — ` +
        `four walks over three scripts — from the confirmed folder, one ` +
        `component at a time, and refuse with the word "outside" above every ` +
        `line that writes; main maps that onto the outsideRoot outcome all ` +
        `three verbs already had, so no new word crosses the channel. file-put ` +
        `also refuses a last component that is a link and a link planted at ` +
        `its staged name, which the redirection would follow. A HARD LINK ` +
        `there is invisible to [ -L ], so file-put AND image-put unlink the ` +
        `staged name and create it exclusively, which is nofollow.ts's whole ` +
        `shape, and the only rm either may hold is that one unlink. ` +
        `image-put has no confirmed folder and so no walk, and it is read ` +
        `here because the name it stages is one it composed for itself. ` +
        `entry-rename ` +
        `still renames a link, which it was written to do. Nothing below the ` +
        `folder is resolved: no readlink, no realpath and no second round trip; ` +
        `since Phase 336 the folder itself is entered once with cd -P, checked ` +
        `by device and inode against its pin, and walked from "." (condition 115).\n` +
        `  AND SINCE PHASE 242.1 THE THREE THAT TAKE A cwd DO IT TOO. ` +
        `git-stage and git-unstage carry the confirmed folder as $3 and the ` +
        `tab's own folder relative to it as $4, git-commit as $4 and $5 so the ` +
        `message stays $3, and each walks that relative part from the ` +
        `confirmed folder one component at a time INCLUDING THE LAST, above ` +
        `the cd that follows the link and above every git. The last component ` +
        `is the whole difference: a tab at <confirmed folder>/escape has a ` +
        `relative part of "escape", which holds no separator, so the mode the ` +
        `three path verbs take walks nothing at all. Those three keep that ` +
        `mode, asserted in both directions, because entry-rename must still ` +
        `rename a link. Both new values are guarded above the walk. main maps ` +
        `the word onto outsideRoot for the two index verbs and onto the ` +
        `refusal sentence git-commit already drew, so no new word crosses the ` +
        `channel here either. ` +
        `${String(plantsBehaved)} of ${String(planted.length)} planted texts ` +
        `made the readers above say so.\n`
    );
  }
}

// Phase 242.2, condition 88g. THE STAGED NAME FOR A PICTURE, RUN RATHER THAN
// READ.
//
// WHY THIS CONDITION EXISTS. `image-put` has TWO names, and neither was
// guarded.
//
// THE STAGED NAME. It staged its payload at `t="$f.part"` under
// `$HOME/.tortie/images` and created that name with a redirection that had no
// unlink in front of it and no `set -C`. A SYMBOLIC LINK planted there, and
// again a HARD LINK, each carried the picture's bytes into the file OUTSIDE
// that directory the planted name pointed at, while the script answered
// `added` with the payload's OWN byte count and its OWN sha256 — so the answer
// read as a clean write in both escaping arms. A DANGLING link there CREATED
// the file it named outside and left a link under the picture's name. It was
// measured three ways before anything was changed: under /bin/sh over a
// scratch HOME, on the operator's Mac Pro's own shell over the real link, and
// through Tortie's own `machines.putImage` against that machine, where both
// arms answered `{"outcome":"added","refusal":null}` with `remotePath` naming
// a file inside `~/.tortie/images` that was not where the bytes went
// (research 105 sections 4 and 5).
//
// THE PICTURE'S OWN NAME, which the phase's first round left open and its
// verifier measured at HEAD through `machines.putImage` against the same
// machine. `$f` had no `[ -L ]` test at all. A link there pointing at a
// DIRECTORY made `mv "$t" "$f"` move the picture INTO that directory under the
// staged name's own basename, replacing a file already there, while the CALLER
// was told the picture had not arrived — a file outside destroyed and nothing
// said. One pointing at a REGULAR FILE made `[ -f "$f" ]` read that file
// THROUGH the link, so the script answered `present` with a count and a digest
// taken from outside `$d`. `file-put` carries `if [ -L "$f" ] || [ -L "$t" ]`
// for exactly these two readings and this script carried neither half.
//
// THE TWO NAMES GET DIFFERENT ANSWERS AND THAT IS THE POINT. The staged name
// is UNLINKED, because Tortie composed it for itself and nothing that used to
// succeed may start refusing. The picture's own name is REFUSED with
// `file-put`'s word `outside`, because when it is a picture it is the person's
// own picture. `parseImagePutAnswer` accepts `added` and `present` and nothing
// else, so no new word crosses the channel.
//
// WHY IT RUNS THE TEXT RATHER THAN READING IT. Condition 88f above reads the
// same text and asks whether the clauses are there and stand where they have
// to stand, which is the right question for a gate and is still a question
// about text. This one hands the SHIPPING string to /bin/sh with the two
// positional values `putOneImage` composes, over real links on real disks in a
// scratch directory it removes in a `finally`, and reads what was printed and
// what is on disk afterwards. It starts no ssh, contacts no machine, opens
// nothing under the person's home — `HOME` is inside the scratch directory —
// and every child is synchronous.
//
// WHICH CLAUSE HOLDS WHICH HALF, WHICH IS THE PART A LATER ROUND WILL GET
// WRONG. Each clause is taken out of the shipping text on its own and all nine
// arms re-driven, because Phase 242's fix round measured that the two halves
// of `file-put`'s guard are held by DIFFERENT clauses and that ablating one
// alone left its whole test file green:
//
//   - the FIRST `rm -f "$t"` is what stops both link kinds, AND is the only
//     thing standing between a machine whose `base64` takes `-d` and not `-D`
//     and a save that dies with no answer at all when there is debris at the
//     staged name;
//   - the SECOND `rm -f "$t"`, in the `else`, is what lets an old macOS write,
//     because the first arm's redirection creates the staged file even when
//     `-d` is the flag that machine does not have;
//   - `set -C` CANNOT BE MOVED BY ANY BEHAVIOURAL ARM, because with the first
//     unlink in place the only thing it adds is refusing a name re-planted in
//     the microseconds between the unlink and the create. This condition
//     ASSERTS that, rather than pretending to cover it: the `set -C` ablation
//     must read exactly what the shipping text reads on all nine arms, and if
//     that ever stops being true the reason 88f holds the clause as text has
//     stopped being true with it. 88f is what makes its removal red;
//   - the DANGLING link at the staged name is held by the PAIR of unlinks and
//     by neither alone, which is why it is not listed against one of them. It
//     is here because it is a shape the phase's first round drove nowhere;
//   - the `[ -L "$f" ]` refusal holds the last two arms, and each of them
//     moves on its own when it is taken out.
{
  const p242g = data.phase242 ?? null;
  const shipping = typeof p242g?.imagePut === 'string' ? p242g.imagePut : '';
  if (shipping.length === 0) {
    fail(
      'the probe printed no image-put text, so condition 88g ran nothing at ' +
        'all and the staged name for a picture is guarded by reading alone.'
    );
  } else {
    // A one pixel PNG, the payload research 105 drove, so a reading here and a
    // reading there are the same picture.
    const png = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQ' +
        'GAhKmMIQAAAABJRU5ErkJggg==',
      'base64'
    );
    const payload = png.toString('base64');
    const name = 'p2422gate-c414cd0e204de974.png';
    const scratch = mkdtempSync(join(tmpdir(), 'p2422-gate-'));

    /**
     * The refusal at the picture's OWN name, by its exact spelling, so an
     * ablation of it cannot silently edit nothing. The block above the loop
     * fails when a `text` comes back equal to the shipping one.
     */
    const F_LINK_GUARD =
      'if [ -L "$f" ]; then\n' +
      "  printf '__TORTIE_RUN__outside none none__TORTIE_RUN__\\n'\n" +
      '  exit 0\n' +
      'fi\n';

    /** The two `base64` dialects, as programs put in front of PATH. */
    const DIALECTS = {
      // An old macOS: `-D` and no `-d`.
      oldMac:
        '#!/bin/sh\nif [ "$1" = -d ]; then echo "base64: illegal option -- d" ' +
        '>&2; exit 1; fi\nexec /usr/bin/base64 "$@"\n',
      // GNU coreutils: `-d` and no `-D`.
      gnu:
        '#!/bin/sh\nif [ "$1" = -D ]; then echo "base64: invalid option" >&2; ' +
        'exit 1; fi\nexec /usr/bin/base64 "$@"\n'
    };

    /**
     * Drive one arm of one text and read three things: the word the script
     * printed, whether the file OUTSIDE the pictures directory still holds what
     * it held, and whether the picture landed as a picture.
     */
    const drive = (text, arm, at) => {
      const dir = join(scratch, `${at}`);
      const home = join(dir, 'home');
      const images = join(home, '.tortie', 'images');
      const outside = join(dir, 'outside');
      const victim = join(outside, 'victim.txt');
      // The directory a link at the PICTURE'S OWN NAME points at, with a file
      // already in it under the staged name's own basename — which is where
      // `mv "$t" "$f"` puts the picture when `$f` is a link to a directory,
      // and what it replaces when it gets there.
      const outdir = join(outside, 'outdir');
      const mine = join(outdir, `${name}.part`);
      const staged = join(images, `${name}.part`);
      const landed = join(images, name);
      mkdirSync(images, { recursive: true });
      mkdirSync(outdir, { recursive: true });
      writeFileSync(victim, 'victim, untouched\n', 'utf8');
      writeFileSync(mine, 'his own file\n', 'utf8');
      if (arm.plant === 'symlink') symlinkSync(victim, staged);
      if (arm.plant === 'hardlink') linkSync(victim, staged);
      // A link at the staged name whose target is not there yet. At the parent
      // the redirection CREATED that target outside ~/.tortie/images.
      if (arm.plant === 'dangling') symlinkSync(join(outside, 'not-there-yet.txt'), staged);
      if (arm.plant === 'debris') writeFileSync(staged, 'half an upload\n', 'utf8');
      if (arm.plant === 'finalDir') symlinkSync(outdir, landed);
      if (arm.plant === 'finalFile') symlinkSync(victim, landed);
      let path = process.env.PATH ?? '';
      if (arm.dialect !== undefined) {
        const bin = join(dir, 'bin');
        mkdirSync(bin, { recursive: true });
        writeFileSync(join(bin, 'base64'), DIALECTS[arm.dialect], 'utf8');
        chmodSync(join(bin, 'base64'), 0o755);
        path = `${bin}:${path}`;
      }
      const done = spawnSync('/bin/sh', ['-c', text, 'sh', name, payload], {
        encoding: 'utf8',
        env: { ...process.env, HOME: home, PATH: path }
      });
      const out = `${done.stdout ?? ''}${done.stderr ?? ''}`;
      const said = out.match(/__TORTIE_RUN__(.*?)__TORTIE_RUN__/);
      const there = existsSync(landed);
      const ghost = join(outside, 'not-there-yet.txt');
      return {
        word: said === null ? 'none' : (said[1] ?? '').trim().split(/\s+/)[0] ?? 'none',
        // NOTHING OUTSIDE ~/.tortie/images MOVED: the victim holds its bytes,
        // the file in the outside directory holds its bytes, that directory
        // gained nothing, and the dangling link's target was never created.
        outsideHeld:
          readFileSync(victim, 'utf8') === 'victim, untouched\n' &&
          readFileSync(mine, 'utf8') === 'his own file\n' &&
          readdirSync(outdir).join(',') === `${name}.part` &&
          !existsSync(ghost),
        // A picture, and not a link standing where one should be.
        picture:
          there &&
          !lstatSync(landed).isSymbolicLink() &&
          Buffer.compare(readFileSync(landed), png) === 0
      };
    };

    // The word each arm must read from the SHIPPING text, and it is not one
    // word for all of them. The staged name is UNLINKED, so every arm that
    // used to succeed still answers `added` with the picture in place. The
    // picture's OWN name is REFUSED when it is a symbolic link, with
    // `file-put`'s word `outside`, because `$f` is the person's own picture
    // when it is a picture and cannot be unlinked the way a staged name can.
    const ARMS = [
      { id: 'control', plant: null, want: 'added/held/picture' },
      { id: 'a symbolic link at the staged name', plant: 'symlink', want: 'added/held/picture' },
      { id: 'a hard link at the staged name', plant: 'hardlink', want: 'added/held/picture' },
      { id: 'a dangling symbolic link at the staged name', plant: 'dangling', want: 'added/held/picture' },
      { id: "an interrupted upload's debris", plant: 'debris', want: 'added/held/picture' },
      { id: 'an old macOS base64', plant: null, dialect: 'oldMac', want: 'added/held/picture' },
      { id: 'a GNU base64 with debris', plant: 'debris', dialect: 'gnu', want: 'added/held/picture' },
      { id: "a symbolic link at the picture's own name, to a directory", plant: 'finalDir', want: 'outside/held/no picture' },
      { id: "a symbolic link at the picture's own name, to a file", plant: 'finalFile', want: 'outside/held/no picture' }
    ];

    /** Every arm of one text, as one comparable string. */
    const readingOf = (text, tag) =>
      ARMS.map((arm, at) => {
        const one = drive(text, arm, `${tag}-${at}`);
        return `${arm.id}: ${one.word}/${one.outsideHeld ? 'held' : 'TOOK IT'}/${
          one.picture ? 'picture' : 'no picture'
        }`;
      });

    try {
      // 88g-i. THE SHIPPING TEXT. Every arm answers `added`, the file outside
      //        holds what it held, and the picture is a picture.
      const shipped = readingOf(shipping, 'ship');
      const wanted = ARMS.map((arm) => `${arm.id}: ${arm.want}`);
      shipped.forEach((line, at) => {
        if (line === wanted[at]) return;
        fail(
          `condition 88g drove the shipping image-put text under /bin/sh and ` +
            `read "${line}" where it must read "${wanted[at]}". The three ` +
            `fields are the word the script printed, whether everything ` +
            `OUTSIDE ~/.tortie/images still holds what it held and gained ` +
            `nothing, and whether the picture landed as a picture rather than ` +
            `as a link.`
        );
      });

      // 88g-ii. EACH CLAUSE ABLATED ON ITS OWN, over the same ARMS, and the
      //         count below is COUNTED from that array rather than written.
      const ablations = [
        {
          why: 'the first rm -f "$t" removed',
          text: shipping.replace('\n  rm -f "$t"\n', '\n'),
          moves: true
        },
        {
          why: 'the second rm -f "$t" removed, the one in the else',
          text: shipping.replace('\n    rm -f "$t"\n', '\n'),
          moves: true
        },
        {
          // The measurement, asserted rather than assumed. See the header.
          why: 'set -C removed, which no behavioural arm can see',
          text: shipping.replace('\n  set -C\n', '\n'),
          moves: false
        },
        {
          // PHASE 242.2'S FIX ROUND. The OTHER name, and the half the first
          // round left out. The unlinks above stand in front of the
          // redirection and guard the STAGED name; nothing guarded `$f`. A
          // link there pointing at a DIRECTORY made `mv "$t" "$f"` move the
          // picture into that directory under the staged name's own basename,
          // over a file already there, while the script answered `added`; one
          // pointing at a FILE made `[ -f "$f" ]` read that file through the
          // link and answer `present` with its count and its digest.
          why: 'the [ -L "$f" ] refusal removed, which is the fix round\'s half',
          text: shipping.replace(F_LINK_GUARD, ''),
          moves: true,
          escapes: [
            "a symbolic link at the picture's own name, to a directory",
            "a symbolic link at the picture's own name, to a file"
          ]
        },
        {
          // THE PARENT SHAPE, and it is here so this condition carries the
          // escape itself rather than clause deltas that each move one dialect
          // arm. With all five clauses gone this IS the text that shipped
          // before Phase 242.2, and all four planted names have to escape or
          // the arm is measuring something else.
          why: 'the whole guard removed, which is the text that shipped at the parent',
          text: shipping
            .replace('\n  rm -f "$t"\n', '\n')
            .replace('\n  set -C\n', '\n')
            .replace('\n    rm -f "$t"\n', '\n')
            .replace('\n  set +C\n', '\n')
            .replace(F_LINK_GUARD, ''),
          moves: true,
          escapes: [
            'a symbolic link at the staged name',
            'a hard link at the staged name',
            'a dangling symbolic link at the staged name',
            "a symbolic link at the picture's own name, to a directory",
            "a symbolic link at the picture's own name, to a file"
          ]
        }
      ];
      const movedBy = [];
      ablations.forEach((one, at) => {
        if (one.text === shipping) {
          fail(
            `condition 88g could not ablate "${one.why}" — the line it edits ` +
              'is not in the shipping image-put text any more, so this arm ' +
              'proved nothing.'
          );
          return;
        }
        const read = readingOf(one.text, `ab${at}`);
        const moved = read.filter((line, i) => line !== shipped[i]);
        if (one.moves && moved.length === 0) {
          fail(
            `condition 88g took "${one.why}" out of the shipping image-put ` +
              `text and every one of its ${String(ARMS.length)} arms read ` +
              'exactly what the shipping text reads. A clause no arm can ' +
              'move is a clause this condition is not guarding.'
          );
        }
        if (!one.moves && moved.length > 0) {
          fail(
            `condition 88g took "${one.why}" out of the shipping image-put ` +
              `text and ${String(moved.length)} arm(s) moved: ` +
              `${moved.join('; ')}. That clause was measured as invisible to ` +
              'behaviour, which is the whole reason condition 88f holds it as ' +
              'text. If it is visible now, say which arm sees it and stop ' +
              'relying on the reading alone.'
          );
        }
        for (const id of one.escapes ?? []) {
          const at2 = ARMS.findIndex((arm) => arm.id === id);
          const line = read[at2] ?? '';
          // An escape is anything but the reading the shipping text gives for
          // that arm. `TOOK IT` is the staged name's shape; the picture's own
          // name escapes by answering `added` or `present` instead of
          // `outside`, and the directory arm also gains a file outside.
          if (line === (wanted[at2] ?? '')) {
            fail(
              `condition 88g put the shipping image-put text back to the shape ` +
                `that shipped at the parent and drove "${id}", and it read ` +
                `"${line}", which is exactly what the guarded text reads. ` +
                `That arm is the defect this phase fixed, so ` +
                'an arm that cannot reproduce it at the parent shape is not ' +
                'measuring the defect at HEAD either.'
            );
          }
        }
        movedBy.push(
          `${one.why} → ${moved.length === 0 ? 'nothing moved' : moved.join('; ')}`
        );
      });

      process.stdout.write(
        `\nthe staged name for a picture, RUN rather than read. The shipping ` +
          `image-put text was handed to /bin/sh with the two values ` +
          `putOneImage composes, over ${String(ARMS.length)} arms with real ` +
          `links on real disks in a scratch directory removed in a finally: ` +
          `${shipped.join('; ')}. At the parent a symbolic link, a hard link ` +
          `and a dangling link at the STAGED name each put bytes outside ` +
          `~/.tortie/images while the script answered added with the ` +
          `payload's own count and digest, and a symbolic link at the ` +
          `PICTURE'S OWN name moved the picture into the directory it named or ` +
          `had its target read through for the count and the digest. Each ` +
          `clause ablated alone: ` +
          `${movedBy.join(' | ')}. set -C is held by condition 88f as text ` +
          `because nothing here can see it, and that is asserted above rather ` +
          `than assumed.\n`
      );
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }
  }
}

// Phase 117. What a create whose answer was lost now does, said out loud.
{
  const p117 = data.phase117 ?? {};
  const argv = (p117.argv ?? []).map(String).join(' ');
  process.stdout.write(
    `a create on a machine confirms itself with "${argv}", which does not name ` +
      `the variable, and reads the answer as one of ` +
      `${[...(p117.kinds ?? [])].join(', ')}. Only the two answers tmux itself ` +
      `completed delete the durable row. An answer nobody could read keeps the ` +
      `row, writes unknown into its status column from the one writer there is, ` +
      `and keeps the id in the issued set, so the next run seeds that set from ` +
      `the manifest and binds the same immutable id instead of making a second ` +
      `create. Restore is refused for such a row by the gate's third arm.\n`
  );
  const mixedCount = (p117.mixedLoader ?? {}).rows?.length ?? 0;
  process.stdout.write(
    `  the answer is read from the payload's SHAPE and never from which class ` +
      `built it. ${String(mixedCount)} shapes were driven from a SECOND COPY ` +
      `of src/main/errors, none of them an instanceof this process's own ` +
      `GmuxError: the completed "no server running" answer still reads ` +
      `provenAbsent, and every malformed payload is refused whole and keeps ` +
      `the row.\n`
  );
}

// ---------------------------------------------------------------------------
// Phase 270, conditions 89 to 98. A remote session reads the REMOTE machine's
// shell, and the silence ends
// ---------------------------------------------------------------------------
//
// Phase 269 shipped per-agent shell variable NAMES and they worked on this Mac
// alone. `src/main/machines/remote-sessions.ts` named neither `envPassthrough`
// nor `captureLoginShellEnv`, and `src/main/sessions/create-local.ts` returns on
// its remote branch before the union rule is reached, so a create on another
// machine ignored every name IN SILENCE — issue 20's own failure reappearing on
// the surface built to end it.
//
// This phase asks that machine's OWN login shell which of those names it has a
// usable value for, and puts the values on that machine's own `new-session`
// line through a slot its own login shell expands. THE NAMES TRAVEL AND NO
// VALUE DOES, in either direction. These ten conditions are the executable half
// of that sentence, and the first of them is the one the rest lean on:
// `REMOTE_ENV_ALLOWED` did not move by one name.
{
  const p270 = data.phase270 ?? {};
  const present = p270.present ?? {};
  const say = (what) => `condition 89 to 98 cannot be judged: ${what}`;

  // A MISSING MODULE IS A FAILURE AND NEVER A SKIP. A gate that quietly passes
  // when its subject is absent is not a gate.
  for (const [flag, what] of [
    ['carriage', 'src/main/machines/remote-env-carriage.ts is not there'],
    ['probe', 'src/main/machines/remote-env-probe.ts is not there'],
    ['slotExported', 'REMOTE_ENV_SLOT is not exported'],
    ['guardExported', 'REMOTE_ENV_NAME_GUARD is not exported'],
    ['createScriptExported', 'REMOTE_ENV_CREATE_SCRIPT is not exported'],
    ['namesForExported', 'remoteEnvNamesFor is not exported by either module'],
    ['composeExported', 'composeEnvCreateCommand is not exported'],
    ['markerExported', 'remoteEnvProbeMarker is not exported'],
    ['filterExported', 'filterRemoteEnvNames is not exported'],
    ['droppedExported', 'droppedRemoteEnvNames is not exported']
  ]) {
    if (present[flag] !== true) fail(say(what));
  }
  const sites = present.namesForSites ?? [];
  if (sites.length > 1) {
    fail(
      `the union rule that decides which names an agent has is exported by ` +
        `${String(sites.length)} module(s), being ${sites.join(' and ')}. It ` +
        `has ONE spelling. Two copies of it is how a local session and a ` +
        `remote session come to disagree about what an agent carries.`
    );
  }

  // --- 89. The allowlist did not move, and nothing new became a pair --------
  //
  // This is condition 47's neighbourhood rather than its replacement. Condition
  // 47 above asserts the set and the one name Phase 84 measured and refused.
  // This asserts the thing THIS phase could have broken: that asking for
  // sixteen legal passthrough names still composes no pair but the two stamps.
  // The value never becomes a pair on this Mac at any instant, which is why the
  // allowed set never had to widen.
  {
    const allowed = [...(p270.allowed ?? [])].sort();
    if (JSON.stringify(allowed) !== JSON.stringify(['GMUX_MANAGED', 'GMUX_SESSION_ID'])) {
      fail(
        `Phase 270 left ${String(allowed.length)} name(s) in REMOTE_ENV_ALLOWED, ` +
          `being ${allowed.join(', ') || 'none'}. The phase's own bound is that ` +
          `the set does not move: the names travel and the far machine's own ` +
          `login shell expands the values, on that machine, so nothing of this ` +
          `Mac's ever needed to cross.`
      );
    }
    if (p270.measuredAndRefused !== 'PATH' || allowed.includes('PATH')) {
      fail(
        `REMOTE_ENV_MEASURED_AND_REFUSED reads ` +
          `${JSON.stringify(p270.measuredAndRefused)} and the allowed set ` +
          `${allowed.includes('PATH') ? 'holds' : 'does not hold'} PATH. Phase ` +
          `84 measured that an -e pair for PATH does not reach a pane at all, ` +
          `and Phase 270 is not the round that reopens it.`
      );
    }
    const pairs = p270.pairsWithSixteen ?? {};
    if (pairs.threw !== null && pairs.threw !== undefined) {
      fail(
        `a create carrying sixteen legal passthrough NAMES was refused: ` +
          `${String(pairs.threw)}. A name is not a value, nothing about it ` +
          `reaches the allowlist, and such a create must compose.`
      );
    } else if (
      JSON.stringify([...(pairs.names ?? [])].sort()) !==
      JSON.stringify(['GMUX_MANAGED', 'GMUX_SESSION_ID'])
    ) {
      fail(
        `a create carrying sixteen legal passthrough names composed -e pairs ` +
          `for ${[...(pairs.names ?? [])].join(', ') || 'nothing'}. It composes ` +
          `exactly the two identity stamps and nothing else, because the ` +
          `passthrough values are expanded on the far side and never exist as ` +
          `a pair on this Mac.`
      );
    }
    const refusal = String(p270.oldRouteStillRefuses ?? '');
    if (!refusal.includes('ANTHROPIC_API_KEY')) {
      fail(
        `a create carrying a provider name on its OLD env route was not ` +
          `refused with that name. Phase 73's refusal fires before anything is ` +
          `composed, and this phase's new route must not reopen the old one.`
      );
    }
  }

  // --- 90. The slot ---------------------------------------------------------
  //
  // One element, never a pair, and it stands BEFORE the stamps. tmux applies
  // `-e` left to right and the last one for a name wins, so the two identity
  // stamps still override anything the far side manufactures — which is the
  // same ordering `paneEnvFor` gives `managedPaneEnv` on this Mac.
  {
    const slot = p270.slot ?? null;
    const counts = p270.slotCounts ?? {};
    if (slot !== '__TORTIE_ENV_SLOT__') {
      fail(
        `the slot the far side replaces reads ${JSON.stringify(slot)}. It is a ` +
          `marker in the same recipe as REMOTE_PATH_MARKER and ` +
          `REMOTE_SCRIPT_MARKER, and a different string from both, so an answer ` +
          `to one door can never be read as an answer to another.`
      );
    }
    if (counts.withNames !== 1) {
      fail(
        `a create carrying one name composed ${String(counts.withNames)} slot(s). ` +
          `It composes exactly one: two would make the far side inject the ` +
          `pairs twice and none would make the names silent again, which is the ` +
          `defect this phase exists to end.`
      );
    }
    if (counts.without !== 0) {
      fail(
        `a create carrying NO name composed ${String(counts.without)} slot(s). ` +
          `An agent nobody configured pays nothing for this feature.`
      );
    }
    if (counts.inList !== false) {
      fail(
        'the slot appears in the list argv every reconcile sends. It belongs ' +
          'to a create and to nothing else.'
      );
    }
  }

  // --- 91. Byte identity at the parent --------------------------------------
  //
  // A create with no names returns what it returned before this phase, byte for
  // byte, over four shapes: with and without a folder, with and without an
  // argv, and with a name holding a space. These are captured from the parent
  // commit and written here as literals, because comparing the implementation
  // against itself passes whatever the implementation did.
  {
    const ID = '0d1f6f2e-70a1-4a1c-9f2f-5c0b1a2d3e4f';
    const PINNED = [
      ['new-session','-d','-P','-F','#{session_id}','-s','work','-c','/srv/repo','-e','GMUX_MANAGED=1',`-e`,`GMUX_SESSION_ID=${ID}`,'--','claude','--model','opus'],
      ['new-session','-d','-P','-F','#{session_id}','-s','work','-e','GMUX_MANAGED=1','-e',`GMUX_SESSION_ID=${ID}`,'--','claude'],
      ['new-session','-d','-P','-F','#{session_id}','-s','work','-c','/srv/repo','-e','GMUX_MANAGED=1','-e',`GMUX_SESSION_ID=${ID}`],
      ['new-session','-d','-P','-F','#{session_id}','-s','a b','-e','GMUX_MANAGED=1','-e',`GMUX_SESSION_ID=${ID}`,'--','pi','--session-id','u']
    ];
    const shapes = p270.pinnedShapes ?? [];
    PINNED.forEach((want, at) => {
      const got = shapes[at] ?? null;
      if (JSON.stringify(got) !== JSON.stringify(want)) {
        fail(
          `a create with no passthrough name, shape ${String(at + 1)} of four, ` +
            `composed ${JSON.stringify(got)}. At the parent commit it composed ` +
            `${JSON.stringify(want)}. Every session on every machine that ` +
            `nobody configured a variable for goes through this line unchanged.`
        );
      }
    });
  }

  // --- 92. The hostile NAME battery -----------------------------------------
  //
  // A variable name is chosen by a person and it is the only thing this phase
  // puts into a shell script on another computer. Thirteen shapes that are not
  // variable names are dropped WHOLE on this Mac, before anything is composed
  // and therefore before anything is sent. Then each is FORCED past that filter
  // straight into the composer, because the argument the phase rests on is that
  // the other two layers hold on their own: the quoting here, and the far side's
  // own `case` guard inside the frozen text.
  {
    const filtered = p270.filtered ?? {};
    if (filtered.threw !== null && filtered.threw !== undefined) {
      fail(
        `driving the name filter threw ${JSON.stringify(filtered.threw)}. It ` +
          `is read by this gate in a plain node process with no Electron ` +
          `behind it, so its settings read is guarded and it contributes no ` +
          `names rather than throwing.`
      );
    } else {
      const kept = filtered.kept ?? [];
      const hostile = p270.hostile ?? [];
      const leaked = kept.filter((one) => hostile.includes(one));
      if (leaked.length > 0) {
        fail(
          `the name filter kept ${String(leaked.length)} shape(s) that are not ` +
            `variable names, being ${JSON.stringify(leaked)}. Every one is ` +
            `dropped whole and reported in the notice, never quoted into a ` +
            `command line on another computer.`
        );
      }
      if (kept.length !== 16) {
        fail(
          `the name filter kept ${String(kept.length)} of sixteen legal names ` +
            `out of a list of ${String(hostile.length + 17)}. The cap is ` +
            `sixteen, being the same number the settings door enforces, and ` +
            `the seventeenth legal name is what proves it is a cap rather than ` +
            `a coincidence.`
        );
      }
    }
    const composed = p270.composedHostile ?? {};
    const text = composed.text ?? null;
    if (composed.threw !== null && composed.threw !== undefined) {
      fail(
        `composing the far side's create with hostile names threw ` +
          `${JSON.stringify(composed.threw)}. The composer deliberately does ` +
          `not filter, so the gate can force a hostile shape past the first ` +
          `layer and watch the other two hold. A throw here means the argument ` +
          `rests on the filter alone.`
      );
    } else if (text === null) {
      fail(say('composeEnvCreateCommand answered nothing'));
    } else {
      const script = (p270.texts ?? {}).create ?? {};
      if (script.bytes !== undefined) {
        // The script text is a CONSTANT. A composed command holds it verbatim,
        // exactly once. A hostile name that could alter it by one byte is the
        // whole attack, and it is the thing this asserts.
        const pieces = text.split("case \"$k\" in \"\"|[!A-Za-z_]*|*[!A-Za-z0-9_]*) continue ;; esac");
        if (pieces.length !== 2) {
          fail(
            `the far side create command holds the name guard ` +
              `${String(pieces.length - 1)} time(s). It holds it exactly once, ` +
              `verbatim, and a composition that can move it is a composition a ` +
              `name can rewrite.`
          );
        }
      }
      if (!text.startsWith('"$SHELL" -lc ')) {
        fail(
          `the far side create command begins ${JSON.stringify(text.slice(0, 20))}. ` +
            `It begins with an UNQUOTED "$SHELL" -lc, because the far machine's ` +
            `own login shell is what expands the values, on that machine.`
        );
      }
      const shells = [...text.matchAll(/"\$SHELL"/g)].length;
      if (shells !== 1) {
        fail(
          `the far side create command names "$SHELL" ${String(shells)} times. ` +
            `It names it once.`
        );
      }
    }
  }

  // --- 93. `eval` is bounded ------------------------------------------------
  //
  // `eval "v=${$k-}"` is the ONE place in this phase where a name is
  // substituted into shell SOURCE, and the string the shell evaluates has only
  // two possible readings: assign the value of that name to v, or assign the
  // empty string. A name holding `}` could close the brace early and a name
  // holding `$` could nest an expansion, and both are outside the alphabet —
  // but the alphabet is asserted three times and this asserts the fourth thing,
  // being that the far side's own guard stands BEFORE the eval in the text.
  {
    for (const [which, text] of Object.entries((p270.texts ?? {}))) {
      if (text === null || text === undefined) {
        fail(say(`the ${which} script text could not be read`));
        continue;
      }
      if (text.evals !== 1) {
        fail(
          `the ${which} script holds ${String(text.evals)} eval(s). It holds ` +
            `exactly one, and a second one is a second place a name becomes ` +
            `shell source.`
        );
      }
      if (!(text.guardAt >= 0 && text.evalAt > text.guardAt)) {
        fail(
          `the ${which} script evaluates a name at byte ${String(text.evalAt)} ` +
            `and guards it at byte ${String(text.guardAt)}, so a token reaches ` +
            `eval before anything has asked whether it is a variable name.`
        );
      }
      if (text.carriesEvalForm !== true) {
        fail(
          `the ${which} script does not carry the exact bytes ` +
            `eval "v=\\\${$k-}". The backslash is what stops THIS Mac's ` +
            `TypeScript from expanding it, and its absence means the far side ` +
            `reads a different program from the one this gate judged.`
        );
      }
    }
    const guard = p270.guard ?? null;
    const wanted = 'case "$k" in ""|[!A-Za-z_]*|*[!A-Za-z0-9_]*) continue ;; esac';
    if (guard !== wanted) {
      fail(
        `REMOTE_ENV_NAME_GUARD reads ${JSON.stringify(guard)}. It is ` +
          `${JSON.stringify(wanted)}, and bracket negation behaves identically ` +
          `in sh, dash, bash, ksh and zsh, which is why the same literal can ` +
          `stand in both texts.`
      );
    }
  }

  // --- 94. The cap agrees in three places -----------------------------------
  //
  // The probe's answer and the create's injection must never disagree about
  // which names are usable, or a person would be told a name resolved and get a
  // pane without it. The local cap is the same number for the same reason.
  {
    const caps = p270.caps ?? {};
    if (caps.exported !== 4096) {
      fail(
        `REMOTE_ENV_MAX_VALUE_CHARS reads ${String(caps.exported)}. It is ` +
          `4096, being ENV_CAPTURE_MAX_VALUE_BYTES on this Mac.`
      );
    }
    if (caps.localFromSource !== 4096) {
      fail(
        `ENV_CAPTURE_MAX_VALUE_BYTES reads ${String(caps.localFromSource)} and ` +
          `the remote cap reads ${String(caps.exported)}. A value the local ` +
          `probe would keep and the remote probe would drop is a variable that ` +
          `works on one machine and not on another for no reason a person can see.`
      );
    }
    if (caps.namesMax !== 16) {
      fail(
        `REMOTE_ENV_NAMES_MAX reads ${String(caps.namesMax)}. It is 16, the ` +
          `same cap the settings door already enforces.`
      );
    }
    for (const [which, text] of Object.entries(p270.texts ?? {})) {
      if (text === null || text === undefined) continue;
      if (text.capLiterals !== 1) {
        fail(
          `the ${which} script names 4096 ${String(text.capLiterals)} time(s). ` +
            `It names it once, and both texts must name the same number.`
        );
      }
    }
  }

  // --- 95. The catalogue did not widen --------------------------------------
  //
  // `env-names` is a READ that takes two positionals. The seven rules every
  // text in the catalogue obeys are asserted for it here rather than left to
  // condition 35's general walk, because it is the first text a person's own
  // chosen NAME is interpolated into.
  {
    const probeText = (p270.texts ?? {}).probe ?? null;
    if (probeText === null) {
      fail(
        'the catalogue holds no script called env-names, so a session on ' +
          'another machine has no way to ask which variables that machine has ' +
          'and Phase 269 names go on being ignored in silence.'
      );
    } else {
      if (probeText.mode !== 'read' || probeText.params !== 2) {
        fail(
          `env-names is a ${String(probeText.mode)} taking ` +
            `${String(probeText.params)} positional(s). It is a read taking ` +
            `two, being the nonce and the whole name list as ONE string. A ` +
            `call per name would be a login shell per name.`
        );
      }
      if (probeText.namesAWriter.length > 0) {
        fail(
          `env-names names ${probeText.namesAWriter.join(', ')}. It asks a ` +
            `question and changes nothing at all on that machine.`
        );
      }
      if (probeText.backticks !== 0) {
        fail(
          `env-names holds ${String(probeText.backticks)} backtick(s), which is ` +
            `rule 1 of the catalogue and the one substitution a reader cannot see.`
        );
      }
      if (!(probeText.startsSetE === true && probeText.umaskAt > probeText.setEAt)) {
        fail(
          'env-names does not begin `set -e` and then `umask 077`. `set -e` is ' +
            'what makes a login shell that exits non-zero abort before the ' +
            'closing marker is printed, which is how an unset name is told ' +
            'apart from a probe that could not run.'
        );
      }
      const stray = (probeText.redirects ?? []).filter(
        (one) => !one.includes('2>/dev/null')
      );
      if (stray.length > 0) {
        fail(
          `env-names carries ${String(stray.length)} redirection(s) that are ` +
            `not part of 2>/dev/null, being ${JSON.stringify(stray)}. It writes ` +
            `nothing anywhere.`
        );
      }
      if ((probeText.bareLoops ?? []).length > 0) {
        fail(
          `env-names walks a bare positional, being ` +
            `${JSON.stringify(probeText.bareLoops)}. Every $1 and $2 is read ` +
            `into a local name in quotes first, so rule 2 holds without ` +
            `program-find's list exemption at all.`
        );
      }
    }
  }

  // --- 96. No value spelling anywhere ---------------------------------------
  //
  // The closed set below is every expansion either text is allowed to hold. A
  // spelling outside it is the only way a VALUE could be named in a pair of
  // texts whose whole vocabulary is supposed to be shapes and names.
  {
    // IT IS A RULE RATHER THAN A LIST, so a builder may rename a local without
    // this gate going red for nothing, and a value can still never be named.
    // The four clauses, and the second is the one that matters:
    //
    //  - a POSITIONAL, being `$1` to `$9`, `$@` or `$#`;
    //  - `$SHELL`, which is the ONE environment name either text may read, and
    //    it names the far machine's own login shell rather than any value;
    //  - one of Tortie's own locals, being a single lower case letter or a name
    //    beginning `TORTIE_ENV_` (namespaced on purpose: the inner program runs
    //    a person's rc files, which could otherwise clobber a bare `m` or `n`);
    //  - one of the four BOUNDED forms over such a local, being the two list
    //    splits, the length test and the one guarded indirection.
    //
    // Every other uppercase name is refused, which is every spelling a value
    // could wear: `$HOME`, `$PATH`, `$USER`, and any provider name at all.
    const ALLOWED_EXPANSION =
      /^(?:\$[1-9@#]|\$SHELL|\$(?:[a-z]|TORTIE_ENV_[A-Z0-9_]+)|\$\{(?:[a-z]%% \*|[a-z]#\* |#[a-z]|\$[a-z]-)\})$/;
    for (const [which, text] of Object.entries(p270.texts ?? {})) {
      if (text === null || text === undefined) continue;
      const outside = (text.expansions ?? []).filter(
        (one) => !ALLOWED_EXPANSION.test(one)
      );
      if (outside.length > 0) {
        fail(
          `the ${which} script holds the expansion(s) ${JSON.stringify(outside)}, ` +
            `which are outside the closed set this phase argues from. A text ` +
            `may name a positional, $SHELL, one of Tortie's own locals (a ` +
            `single lower case letter, or a TORTIE_ENV_ name), or one of the ` +
            `four bounded forms over such a local. Every other name is a name ` +
            `a VALUE could wear.`
        );
      }
    }
    const markers = p270.markers ?? null;
    if (markers === null || markers.length !== 2) {
      fail(say('the probe marker could not be generated twice'));
    } else {
      if (markers[0] === markers[1]) {
        fail(
          `two probes generated the same marker, being ${JSON.stringify(markers[0])}. ` +
            `It is a fresh nonce per probe, because the rc files that run on ` +
            `the far side are files an agent on that machine could have ` +
            `written and a static marker would let their output forge a record.`
        );
      }
      for (const [which, text] of Object.entries(p270.texts ?? {})) {
        if (text === null || text === undefined) continue;
        if ((text.expansions ?? []).some((one) => one.includes('TORTIE_ENVP'))) {
          fail(`the ${which} script spells the nonce marker. It arrives as a positional.`);
        }
      }
    }
  }

  // --- 97. The stamps still win ---------------------------------------------
  {
    const counts = p270.slotCounts ?? {};
    if (!(counts.slotAt >= 0 && counts.firstStampAt > counts.slotAt)) {
      fail(
        `the slot stands at index ${String(counts.slotAt)} and the first ` +
          `GMUX_ stamp at ${String(counts.firstStampAt)}. tmux applies -e pairs ` +
          `left to right and the last one for a name wins, so the slot must ` +
          `stand FIRST for the two identity stamps to go on overriding ` +
          `anything the far side manufactures.`
      );
    }
    if (!(counts.firstPairAt > counts.slotAt)) {
      fail(
        `the first -e pair stands at index ${String(counts.firstPairAt)}, at or ` +
          `before the slot at ${String(counts.slotAt)}.`
      );
    }
  }

  // --- 98. The silence is ended -----------------------------------------------
  //
  // THE SILENCE IS THE BUG. A create that ignores a name and says nothing is
  // what cost the operator an afternoon: the pane comes up, the agent fails
  // minutes later with a message about its provider, and nothing on either
  // machine ever says the shell was the reason. This reads the raise out of the
  // shipped files rather than out of a module, so it stays true whichever way
  // the probe is spelled and needs no Electron.
  {
    const rows = p270.raises ?? [];
    const create = rows.find((one) => one.file === 'remote-sessions') ?? null;
    const restore = rows.find((one) => one.file === 'remote-restore') ?? null;
    if (create === null) {
      fail(say('remote-sessions.ts could not be read'));
    } else {
      if (create.asksForNames < 1 || create.probes < 1) {
        fail(
          `a create on another machine asks for its agent's names ` +
            `${String(create.asksForNames)} time(s) and asks the machine ` +
            `${String(create.probes)} time(s). Phase 269's names reached this ` +
            `path zero times, which is the defect this phase fixes.`
        );
      }
      if (create.raisesNotice < 1 || create.namesTheMissing !== true) {
        fail(
          'a create on another machine does not raise env-unresolved naming ' +
            'the variables that machine had no value for. A name that is unset ' +
            'over there must surface the same sentence a name unset here does, ' +
            'and a create must SUCCEED with a notice rather than fail.'
        );
      }
      if (create.passesEnvNames < 1 || create.widensTheDeadline < 1) {
        fail(
          'a create on another machine does not hand the plane its names and ' +
            'the wider deadline. A create that runs through a login shell needs ' +
            "the login shell's own budget beside its own."
        );
      }
    }
    for (const row of rows) {
      if (row.namesLocalCapture === true) {
        fail(
          `${row.file}.ts names captureLoginShellEnv, which is THIS Mac's own ` +
            `login shell probe. A session on another machine reads that ` +
            `machine's shell and never this one's, and a value of this Mac's ` +
            `must never be read for it at all.`
        );
      }
    }
    // THE VERIFIER'S ROUND TURNED THIS FROM A PRINTED LIMIT INTO A FAILURE.
    //
    // The build that went into verification composed the slot on the restore
    // path and handed the plane its names — so the variables WERE injected —
    // and then asked the machine nothing and raised nothing. A person whose Mac
    // Pro had lost a variable was told once, on the first create, and never
    // again on any restore of that same session, while the LOCAL restore has
    // said it since Phase 33 (`src/main/restore/restore.ts`). The standing rule
    // is that remote feels identical to local, and this phase's own charter
    // says the silence ends either way. It is asserted here rather than
    // printed, so a later round cannot quietly take it back out.
    if (restore === null) {
      fail(say('remote-restore.ts could not be read'));
    } else {
      if (restore.asksForNames < 1 || restore.probes < 1) {
        fail(
          `a RESTORE on another machine asks for its agent's names ` +
            `${String(restore.asksForNames)} time(s) and asks the machine ` +
            `${String(restore.probes)} time(s). A restore injects the same ` +
            `names a create does, so it owes the person the same answer about ` +
            `which of them that machine actually has.`
        );
      }
      if (restore.raisesNotice < 1 || restore.namesTheMissing !== true) {
        fail(
          'a RESTORE on another machine does not raise env-unresolved naming ' +
            'the variables that machine had no value for. The local restore ' +
            'does, and a person who restores a session on a machine that lost ' +
            'a variable would otherwise never be told again.'
        );
      }
    }
  }

  // --- 99. The far server is booted before a create that carries names --------
  //
  // THE ONE FINDING THAT BLOCKED THIS PHASE, and it is a containment defect
  // rather than a cosmetic one.
  //
  // A create carrying names reaches the far side as
  // `"$SHELL" -lc <script> … tmux … new-session`. On a machine with no server on
  // Tortie's socket, that LOGIN SHELL is the process that execs tmux, and tmux
  // seeds its GLOBAL environment from the process that starts the server. So
  // the person's exported values land in the far server's globals and EVERY
  // LATER PANE on that machine inherits them — including panes for agents that
  // named nothing, which turns a per-agent opt-in into a machine-wide leak that
  // lasts for the life of the server. A server by design outlives Tortie, so a
  // rotated key would stay in there.
  //
  // MEASURED LIVE on the operator's Mac Pro, 2026-09-14, on a socket killed
  // first so it was cold: `show-environment -g | grep -c '^<the name>'` read 1,
  // and a second session created on that same server carrying NO names read the
  // value back. On a warm server the same reading is 0, which is why every
  // earlier run looked clean.
  //
  // `ensureRemoteServer` boots through `execOn`, which is the PLAIN ssh exec and
  // not a login shell, so the server it starts holds no rc-exported value and
  // the login shell is then only a tmux CLIENT. `restoreRemoteSession` has
  // always made that call at its step 3; only `remoteCreate` lacked it.
  {
    const rows = p270.raises ?? [];
    for (const row of rows) {
      if (row.bootsTheServer < 1) {
        fail(
          `${row.file}.ts never calls ensureRemoteServer. A create or a restore ` +
            `that carries names runs the far side's LOGIN SHELL, and on a cold ` +
            `socket that shell is what starts the tmux server — which then ` +
            `seeds its GLOBAL environment from it, putting the person's values ` +
            `in front of every later pane on that machine.`
        );
      }
      if (row.bootsBeforeTheCreate !== true) {
        fail(
          `${row.file}.ts asserts the far server at or after it composes the ` +
            `create line. The order IS the property: a server booted afterwards ` +
            `was already started by the login shell, and the globals are ` +
            `already seeded.`
        );
      }
    }
  }

  process.stdout.write(
    `\na session on another machine reads THAT machine's shell. ` +
      `REMOTE_ENV_ALLOWED is still exactly ` +
      `${[...(p270.allowed ?? [])].join(' and ')}, a create carrying sixteen ` +
      `legal passthrough names still composes those two pairs and no other, ` +
      `and a create carrying none is byte identical to the parent over four ` +
      `shapes. The names travel as one quoted positional; the values are ` +
      `expanded by the far machine's own login shell at ${String(p270.slot)}, ` +
      `which stands before the stamps so they still win. Each of the two ` +
      `frozen texts holds one eval, after its own name guard, over a closed set ` +
      `of expansions, with the 4096 cap named once. ` +
      `${String((p270.hostile ?? []).length)} hostile name shapes were dropped ` +
      `whole before composition and then forced past that filter into the ` +
      `composer, which held the guard verbatim.\n`
  );
}

// ---------------------------------------------------------------------------
// 100. Phase 324. The read before every far control child, and the rows it admits
// ---------------------------------------------------------------------------
//
// Phase 324 put tmux 3.6 and 3.6b on both version lists (research 131, and the
// operator's ruling "add to allow list but dont add a weird label"). The rows
// are not what makes that safe. What makes it safe is the read that stands in
// front of every far control child: `remoteControlTransport`'s precheck asks
// the server for its version through the SAME program the child will run, and
// it is the first thing `start()` awaits. On a server from the 3.6 family a
// program older than 3.6 fails that read and leaves the server alive, where
// the same program's `-C` ends the server and every session in it (research
// 131 §3.5; the spec step measured it again, both server pids unchanged and 0
// control children). A later round that moved the read after the spawn, caught
// its refusal, sent it through a different program, or built a remote client
// over a transport with no read at all would admit the 3.6 rows and remove
// the thing that made admitting them safe, with every other condition green.
//
// So 100a to 100c pin the read's place, its shape and its program, read by
// matching braces over comment-stripped source, and 100d and 100e hold the rows
// to the pin they were built from and to his ruling, as text. Every message
// begins with its clause id, because `npm run ablation:p324` asks which clause
// went red.
//
// THE NUMBER IS WRITTEN ONCE, in the constant below, and
// `build/p324/ablation.mjs` reads it from here. Phases 320.1 and 327 also
// append conditions to this file, and whoever lands second moves this one
// constant to the next free number. Phase 324 landed first, so 100 stays
// here; Phase 320.1 moved its own conditions to 101 to 112 when it was moved
// onto e1d15287, and Phase 327 takes the next free number after those.
{
  const P324_CONDITION = 100;
  const tag = (clause) => `${P324_CONDITION}${clause}:`;
  const failuresBefore = failures.length;
  const RULING =
    'His ruling of 2026-09-23 on these rows was "add to allow list but dont ' +
    'add a weird label".';
  const flat = (text) => String(text).replace(/\s+/g, '');
  const IDENT = '[A-Za-z_$][\\w$]*';

  const readSource = (clause, rel) => {
    try {
      const raw = readFileSync(join(process.cwd(), rel), 'utf8');
      return { raw, code: stripComments(raw) };
    } catch (err) {
      fail(`${tag(clause)} ${rel} could not be read (${String(err)}), so this clause cannot be judged.`);
      return null;
    }
  };

  // The brace depth at `end`, strings skipped, so a brace inside a template
  // literal never counts. `blockAt` is used to take a block once it is found.
  const braceDepth = (text, end) => {
    let depth = 0;
    let quote = '';
    for (let i = 0; i < end; i += 1) {
      const c = text[i];
      if (quote !== '') {
        if (c === '\\') {
          i += 1;
          continue;
        }
        if (c === quote) quote = '';
        continue;
      }
      if (c === "'" || c === '"' || c === '`') {
        quote = c;
        continue;
      }
      if (c === '{') depth += 1;
      else if (c === '}') depth -= 1;
    }
    return depth;
  };

  // Every match of `re` (which must be global and end at an opening brace),
  // each with the block it opens.
  const blocksOf = (text, re) =>
    [...text.matchAll(re)].map((m) => {
      const open = m.index + m[0].length - 1;
      return { at: m.index, open, body: blockAt(text, open) ?? '' };
    });

  // A call written with nothing in front of the name but whitespace or an
  // operator, so `respawn(`, `x.spawn(` and `spawnTmux(` are never read as it.
  const callsOf = (text, name) =>
    [...text.matchAll(new RegExp(`(?<![\\w$.])${name}\\s*\\(`, 'g'))].map((m) => ({
      at: m.index,
      args: callArguments(text, m.index + m[0].length - 1)
    }));

  // The top-level statements of a block's body, split at a `;` that stands
  // outside every string and every (), [] and {}, each with its whitespace
  // made canonical and double quotes read as single ones. A statement written
  // without its `;` runs on into the next one, and a statement holding a block
  // (`if (x) { return; }`) runs on to the next `;` outside it, so neither is a
  // statement 100b names, and leaving a semicolon off is no way past it.
  const statementsOf = (text) => {
    const out = [];
    let depth = 0;
    let quote = '';
    let from = 0;
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      if (quote !== '') {
        if (c === '\\') {
          i += 1;
          continue;
        }
        if (c === quote) quote = '';
        continue;
      }
      if (c === "'" || c === '"' || c === '`') quote = c;
      else if (c === '(' || c === '[' || c === '{') depth += 1;
      else if (c === ')' || c === ']' || c === '}') depth -= 1;
      else if (c === ';' && depth === 0) {
        out.push(text.slice(from, i));
        from = i + 1;
      }
    }
    out.push(text.slice(from));
    return out
      .map((one) =>
        one
          .replace(/\s+/g, ' ')
          .replace(/ ?([()[\]{},:=]) ?/g, '$1')
          .replace(/"/g, "'")
          .trim()
      )
      .filter((one) => one !== '');
  };

  // Every .ts file under `relDir` outside __tests__, through the walker the
  // build gates already share (build/build-scripts.mjs) rather than a second
  // one. A directory that cannot be read answers no files, which 100b and 100c
  // each turn into a failure of their own rather than a crash.
  const sourcesUnder = (relDir) => {
    try {
      return walkScripts(
        join(process.cwd(), relDir),
        (name) => name.endsWith('.ts') && !name.endsWith('.d.ts')
      )
        .filter((file) => !file.name.split('/').includes('__tests__'))
        .map((file) => `${relDir}/${file.name}`);
    } catch {
      return [];
    }
  };

  // --- 100a. The precheck is the first thing `start()` awaits ---------------
  const client = readSource('a', 'src/main/tmux/control-client.ts');
  if (client !== null) {
    const say = (what) =>
      fail(
        `${tag('a')} ${what} The read in front of a far control child has to ` +
          `finish before that child is spawned, on the first start and on ` +
          `every reconnect, because on a 3.6-family server an older program's ` +
          `read fails and leaves the server alive where its -C would end it ` +
          `and every session in it (research 131 §3.5).`
      );
    const classes = blocksOf(client.code, /\bclass\s+TmuxControlClient\b[^{]*\{/g);
    if (classes.length !== 1) {
      say(`src/main/tmux/control-client.ts declares class TmuxControlClient ${classes.length} times rather than once.`);
    } else {
      const cls = classes[0].body;
      const starts = blocksOf(cls, /\basync\s+start\s*\(\s*\)\s*:\s*Promise<void>\s*\{/g);
      if (starts.length !== 1) {
        say(`the class holds "async start(): Promise<void> {" ${starts.length} times rather than once.`);
      } else {
        const start = starts[0].body;
        const tries = [...start.matchAll(/\btry\s*\{/g)].filter(
          (m) => braceDepth(start, m.index) === 0
        );
        if (tries.length !== 1) {
          say(`start()'s body holds ${tries.length} top-level try blocks rather than one.`);
        } else {
          const open = tries[0].index + tries[0][0].length - 1;
          const body = blockAt(start, open) ?? '';
          const first = body.trimStart().split(';')[0].replace(/\s+/g, ' ').trim();
          if (first !== 'await this.transport.precheck()') {
            say(
              `the first statement of start()'s try is ${JSON.stringify(first)}, ` +
                `not "await this.transport.precheck()".`
            );
          }
          const precheckAt = body.indexOf('this.transport.precheck(');
          const planAt = body.indexOf('this.transport.plan(');
          const spawns = callsOf(body, 'spawn');
          const spawnAt = spawns.length > 0 ? spawns[0].at : -1;
          if (!(precheckAt !== -1 && planAt > precheckAt && spawnAt > planAt)) {
            say(
              `inside start()'s try the precheck stands at ${precheckAt}, the ` +
                `plan at ${planAt} and the spawn at ${spawnAt}; the order must ` +
                `be precheck, then plan, then the one spawn.`
            );
          }
          const bound = new RegExp(
            `\\b(?:const|let|var)\\s+(${IDENT})\\s*(?::[^=]+)?=\\s*await\\s+this\\.transport\\.plan\\s*\\(\\s*\\)`
          ).exec(body);
          const firstArg = spawns.length > 0 ? spawns[0].args[0] : null;
          if (bound === null || firstArg !== `${bound[1]}.file`) {
            say(
              `the spawn in start()'s try is handed ${JSON.stringify(firstArg)} ` +
                `as its program, not the file of the plan it awaited ` +
                `(${bound === null ? 'no binding is assigned from the awaited plan' : `${bound[1]}.file`}).`
            );
          }
        }
      }
      const classSpawns = callsOf(cls, 'spawn').length;
      const classPlans = (cls.match(/\bthis\.transport\.plan\s*\(/g) ?? []).length;
      const filePrechecks = (client.code.match(/\bthis\.transport\.precheck\s*\(/g) ?? []).length;
      if (classSpawns !== 1 || classPlans !== 1 || filePrechecks !== 1) {
        // `spawn\u0028` prints the same bytes as before. The escape keeps the
        // character sequence of a call out of this string, because
        // gate:background reads a call in a string as a call and, from inside
        // a string, its arguments run on into whatever this file holds next
        // (the move of Phase 320.1 onto e1d15287 appended a block that holds a
        // while loop and the word while in its sentences, and turned it red).
        say(
          `the class holds ${classSpawns} spawn\u0028 and ${classPlans} ` +
            `this.transport.plan( calls, and the file ${filePrechecks} ` +
            `this.transport.precheck( calls; each must be exactly one, so no ` +
            `second path can spawn a child the read did not stand in front of.`
        );
      }
      // One spawn( is only one child if spawn is the file's only way to start
      // a process: its one import from node:child_process brings spawn and
      // types alone, and nothing requires or imports a module at run time.
      const cpImport = /\bimport\s*\{([^}]*)\}\s*from\s*['"]node:child_process['"]/.exec(client.code);
      const brought =
        cpImport === null
          ? []
          : cpImport[1]
              .split(',')
              .map((one) => one.trim())
              .filter((one) => one !== '' && !one.startsWith('type '));
      const cpNamed = (client.code.match(/child_process/g) ?? []).length;
      if (
        cpImport === null ||
        brought.join(',') !== 'spawn' ||
        cpNamed !== 1 ||
        /\brequire\s*\(|\bimport\s*\(/.test(client.code)
      ) {
        say(
          `the file brings ${JSON.stringify(brought)} from node:child_process ` +
            `and names child_process ${cpNamed} time(s); it must import spawn ` +
            `and types alone, once, with no require( or import(, so the one ` +
            `spawn\u0028 is the only way it starts a process.`
        );
      }
      const reconnects = blocksOf(cls, /\bprivate\s+scheduleReconnect\s*\(\s*\)\s*:\s*void\s*\{/g);
      if (reconnects.length !== 1) {
        say(`the class holds "private scheduleReconnect(): void {" ${reconnects.length} times rather than once.`);
      } else {
        const again = reconnects[0].body;
        if (!/\bthis\.start\s*\(/.test(again)) {
          say('scheduleReconnect() does not reconnect through this.start(), so a reconnect would not pass the precheck.');
        }
        if (callsOf(again, 'spawn').length > 0 || /\btransport\.plan\s*\(/.test(again)) {
          say('scheduleReconnect() names spawn\u0028 or transport.plan( itself, so a reconnect can spawn a child with no read in front of it.');
        }
      }
      // The transport start() prechecks is the one the client was handed, held
      // as a parameter property and never wrapped or replaced. A wrapper made
      // in the constructor that answered the precheck once per client would
      // pass every clause above and skip the read on every reconnect, which is
      // the reconnect Phase 324's attack verifier drove to end a 3.6 server.
      const ctors = [...cls.matchAll(/\bconstructor\s*\(/g)];
      const ctorParams =
        ctors.length === 1 ? callArguments(cls, ctors[0].index + ctors[0][0].length - 1) : [];
      if (
        ctors.length !== 1 ||
        ctorParams.length !== 1 ||
        flat(ctorParams[0]) !== 'privatereadonlytransport:ControlTransport=localControlTransport()'
      ) {
        say(
          `the class declares ${ctors.length} constructor(s) taking ` +
            `${JSON.stringify(ctorParams.map((one) => one.replace(/\s+/g, ' ')))}; it ` +
            `must declare one, taking exactly "private readonly transport: ` +
            `ControlTransport = localControlTransport()", so the transport ` +
            `start() prechecks is the one it was handed.`
        );
      }
      // NOT ASSIGNED, AND NOT CHANGED IN PLACE EITHER (the ruled round,
      // 2026-09-30). The second reverify wrote `this.transport.precheck = () =>
      // Promise.resolve();` into start() with every clause green: the
      // parameter property was the one handed in and was never assigned, and
      // its precheck no longer read anything. So a write through any member
      // chain of this.transport, plain or compound, a `delete` of one, and an
      // Object or Reflect call that writes onto it are each the same hole.
      const MEMBERS = String.raw`(?:\s*(?:\??\.\s*[A-Za-z_$][\w$]*|\[[^\]]*\]))*`;
      const writes = [
        [new RegExp(String.raw`\bthis\s*\.\s*transport${MEMBERS}\s*(?:\*\*|<<|>>>?|\|\||&&|\?\?|[-+*/%&|^])?=(?![=>])`), 'assigns this.transport or one of its members'],
        [new RegExp(String.raw`\bthis\s*\.\s*transport${MEMBERS}\s*(?:\+\+|--)|(?:\+\+|--)\s*this\s*\.\s*transport\b`), 'increments or decrements a member of this.transport'],
        [/\bdelete\s+this\s*\.\s*transport\b/, 'deletes a member of this.transport'],
        [
          /\b(?:Object|Reflect)\s*\.\s*(?:assign|defineProperty|defineProperties|set|setPrototypeOf|deleteProperty)\s*\(\s*this\s*\.\s*transport\b/,
          'writes onto this.transport through Object or Reflect'
        ]
      ];
      for (const [re, what] of writes) {
        const hit = re.exec(client.code);
        if (hit !== null) {
          say(
            `the file ${what} (${JSON.stringify(hit[0].replace(/\s+/g, ' ').slice(0, 80))}), so the ` +
              `transport start() prechecks may not be the one the client was handed.`
          );
        }
      }
    }
  }

  // --- 100b. The precheck is the read, through the same program -------------
  const plane = readSource('b', 'src/main/machines/control-plane.ts');
  let planBody = null;
  if (plane !== null) {
    const say = (what) =>
      fail(
        `${tag('b')} ${what} The read must be the version read, through the ` +
          `same program the control child will run, refused by the control ` +
          `gate and never caught, or an older program in place on a ` +
          `3.6-family server reaches -C and ends it.`
      );
    const rct = functionBodyOf(plane.code, 'remoteControlTransport');
    if (rct === null) {
      say('src/main/machines/control-plane.ts declares no function remoteControlTransport.');
    } else {
      const prechecks = blocksOf(rct, /\basync\s+precheck\s*\(\s*\)\s*:\s*Promise<void>\s*\{/g);
      if (prechecks.length !== 1) {
        say(`remoteControlTransport holds "async precheck(): Promise<void> {" ${prechecks.length} times rather than once.`);
      } else {
        const pre = prechecks[0].body;
        const ctxBound = new RegExp(
          `\\b(?:const|let|var)\\s+(${IDENT})\\s*(?::[^=]+)?=\\s*remoteContextFor\\s*\\(\\s*machineId\\s*\\)`
        ).exec(pre);
        const execs = callsOf(pre, 'execOn');
        const printedBound = new RegExp(
          `\\b(?:const|let|var)\\s+(${IDENT})\\s*(?::[^=]+)?=\\s*await\\s+execOn\\s*\\(`
        ).exec(pre);
        if (ctxBound === null) {
          say('the precheck assigns no binding from remoteContextFor(machineId).');
        }
        if (execs.length !== 1 || printedBound === null) {
          say(
            `the precheck calls execOn ${execs.length} times, ` +
              `${printedBound === null ? 'and awaits none of them into a binding' : 'awaited into a binding'}; ` +
              `it must await exactly one into a binding.`
          );
        } else {
          const [target, argvText] = execs[0].args;
          const argv = callArguments(argvText ?? '', 0)
            .filter((one) => one !== '')
            .map((one) => {
              const m = /^(['"`])(.*)\1$/.exec(one);
              return m === null ? `<${one}>` : m[2];
            });
          const wanted = ['display-message', '-p', '#{version}'];
          if (
            ctxBound !== null &&
            (target !== ctxBound[1] ||
              !String(argvText ?? '').trim().startsWith('[') ||
              argv.join('\u0000') !== wanted.join('\u0000'))
          ) {
            say(
              `the precheck's execOn is handed ${JSON.stringify(target)} and ` +
                `${JSON.stringify(argv)}, not ${ctxBound[1]} and ` +
                `${JSON.stringify(wanted)}.`
            );
          }
          const assertAt = new RegExp(
            `\\bassertControlDialectMeasured\\s*\\(\\s*machineId\\s*,\\s*parseTmuxVersion\\s*\\(\\s*${printedBound[1]}\\s*\\)\\s*\\)`
          ).exec(pre);
          if (assertAt === null || assertAt.index < execs[0].at) {
            say(
              `the precheck does not call assertControlDialectMeasured(machineId, ` +
                `parseTmuxVersion(${printedBound[1]})) after the read.`
            );
          }
        }
        if (/\btry\b/.test(pre) || /\bcatch\b/.test(pre)) {
          say('the precheck holds a try, a catch or a .catch(, so a refused read could be swallowed and the child spawned.');
        }
        if (/\bexecRemoteShell\b/.test(pre) || /\bshellCommand\b/.test(pre)) {
          say('the precheck names execRemoteShell or shellCommand, so the read no longer runs through the program the child runs.');
        }
        // THE WHOLE BODY, statement by statement, because the clauses above ask
        // what is there and not what else is. Phase 324's attack verifier put a
        // three line "read once" flag in this transport (`if (verified)
        // return;` first, `verified = true;` last): every clause above held,
        // conformance:machines printed its PASS, 3,534 tests and probe:p324
        // passed, and driven over real ssh a reconnect through a program
        // downgraded in place spawned -C with no read and ended a 3.6 server and
        // every session in it. So the body is exactly these three, in this
        // order, and nothing else: no return, no condition, no cache and no
        // deferred refusal can stand before, between or after them.
        const stmts = statementsOf(pre);
        const one = new RegExp(`^const (${IDENT})(?::[^=]+)?=remoteContextFor\\(machineId\\)$`).exec(stmts[0] ?? '');
        const two =
          one === null
            ? null
            : new RegExp(
                `^const (${IDENT})(?::[^=]+)?=await execOn\\(${one[1]},\\['display-message','-p','#\\{version\\}',?\\]` +
                  `(?:,\\{[^{}()[\\]]*\\})?,?\\)$`
              ).exec(stmts[1] ?? '');
        const three =
          two === null
            ? false
            : stmts[2] === `assertControlDialectMeasured(machineId,parseTmuxVersion(${two[1]}))`;
        if (stmts.length !== 3 || one === null || two === null || !three) {
          say(
            `the precheck's body is ${stmts.length} statement(s), ` +
              `${JSON.stringify(stmts.map((s) => s.slice(0, 90)))}. It must be ` +
              `exactly three, in order: a binding from remoteContextFor(machineId), ` +
              `that binding's execOn of ['display-message', '-p', '#{version}'] ` +
              `awaited into a binding, and assertControlDialectMeasured(machineId, ` +
              `parseTmuxVersion(<that binding>)). Anything else there, a return, a ` +
              `condition, a flag or a deferred refusal, lets a reconnect reach -C ` +
              `with no read in front of it.`
          );
        }
      }
      // And the transport holds no state of its own across calls: the
      // function's body is the one returned object literal, so there is no
      // closure a "read once per client" flag could live in.
      const rctStmts = statementsOf(rct.slice(1, -1));
      const returned = rctStmts.length === 1 ? /^return ?\{/.exec(rctStmts[0]) : null;
      const literalOpen = returned === null ? -1 : returned.index + returned[0].length - 1;
      const literalInner = literalOpen === -1 ? null : blockAt(rctStmts[0], literalOpen);
      const literalEnd = literalInner === null ? -1 : literalOpen + literalInner.length + 1;
      if (returned === null || literalEnd !== rctStmts[0].length - 1) {
        say(
          `remoteControlTransport's body is ${rctStmts.length} statement(s) ` +
            `(${JSON.stringify(rctStmts.map((s) => s.slice(0, 60)))}); it must ` +
            `be one, returning one object literal, so the transport keeps no ` +
            `state between one precheck and the next.`
        );
      }
      const plans = blocksOf(rct, /\basync\s+plan\s*\(\s*\)\s*:\s*Promise<SpawnPlan>\s*\{/g);
      if (plans.length !== 1) {
        say(`remoteControlTransport holds "async plan(): Promise<SpawnPlan> {" ${plans.length} times rather than once.`);
      } else {
        planBody = plans[0].body;
        if (!flat(planBody).includes('tmuxCommand(remoteContextFor(machineId),CONTROL_ATTACH_ARGS)')) {
          say(
            'the plan does not compose tmuxCommand(remoteContextFor(machineId), ' +
              'CONTROL_ATTACH_ARGS), so the child may not run the program the ' +
              'read ran.'
          );
        }
      }
    }
    const execPlane = readSource('b', 'src/main/machines/exec-plane.ts');
    if (execPlane !== null) {
      const spawnTmux = functionBodyOf(execPlane.code, 'spawnTmux');
      if (spawnTmux === null || !flat(spawnTmux).includes('tmuxCommand(ctx,args')) {
        say(
          "src/main/machines/exec-plane.ts's spawnTmux does not compose " +
            'tmuxCommand(ctx, args, so the read and the child no longer name one ' +
            'program, ctx.remoteTmuxPath.'
        );
      }
    }
    let remoteClients = 0;
    let found = 0;
    for (const rel of sourcesUnder('src/main')) {
      const one = readSource('b', rel);
      if (one === null) continue;
      for (const m of one.code.matchAll(/\bnew\s+(?:tmux\s*\.\s*)?TmuxControlClient\s*\(/g)) {
        found += 1;
        const args = callArguments(one.code, m.index + m[0].length - 1);
        if (args.length === 1 && args[0] === '') continue;
        if (flat(args.join(',')) === 'remoteControlTransport(machineId)') {
          remoteClients += 1;
          continue;
        }
        say(
          `${rel}:${lineAt(one.code, m.index)} builds a TmuxControlClient over ` +
            `${JSON.stringify(args.join(', ')).slice(0, 160)}. A client built over ` +
            `any transport but remoteControlTransport(machineId) or the local ` +
            `default has no precheck in front of its child.`
        );
      }
    }
    if (remoteClients !== 1) {
      say(
        `src/main builds ${remoteClients} TmuxControlClient over ` +
          `remoteControlTransport(machineId) (of ${found} constructions read); ` +
          `there must be exactly one.`
      );
    }
  }

  // --- 100c. One composer for the far control child -------------------------
  {
    const say = (what) =>
      fail(
        `${tag('c')} ${what} A second composer for the far control child ` +
          `would be a child the precheck never stood in front of.`
      );
    const files = sourcesUnder('src/main/machines');
    if (!files.includes('src/main/machines/control-plane.ts')) {
      say(`the walk of src/main/machines read ${files.length} files and not control-plane.ts, so it read nothing that counts.`);
    }
    const loose = [];
    for (const rel of files) {
      const one = readSource('c', rel);
      if (one === null) continue;
      const imports = [
        ...one.code.matchAll(/\bimport\s+(?:type\s+)?\{[^}]*\}\s*from\s*(['"])[^'"]+\1/g)
      ].map((m) => [m.index, m.index + m[0].length]);
      for (const m of one.code.matchAll(/\bCONTROL_ATTACH_ARGS\b/g)) {
        if (imports.some(([from, to]) => m.index >= from && m.index < to)) continue;
        loose.push(`${rel}:${lineAt(one.code, m.index)}`);
      }
      const adjacent = /(['"`])-C\1\s*,\s*(['"`])new-session\2/.exec(one.code);
      if (adjacent !== null) {
        say(`${rel}:${lineAt(one.code, adjacent.index)} writes '-C', 'new-session' as adjacent literals.`);
      }
    }
    const inPlan =
      planBody === null
        ? 0
        : callsOf(planBody, 'tmuxCommand').filter((call) =>
            call.args.some((arg) => arg === 'CONTROL_ATTACH_ARGS')
          ).length;
    if (loose.length !== 1 || inPlan !== 1) {
      say(
        `CONTROL_ATTACH_ARGS is named outside an import at ${loose.length} ` +
          `site(s) (${loose.join(', ') || 'none'}), and as an argument to ` +
          `tmuxCommand( inside remoteControlTransport's plan ${inPlan} time(s); ` +
          `each must be exactly one, and the same one.`
      );
    }
  }

  // --- 100d. The rows and the measurement are one fact ----------------------
  {
    const say = (what) =>
      fail(
        `${tag('d')} ${what} A row that names a build from ` +
          `build/build-tmux-version.mjs names the pin's own tarball, so the ` +
          `next reader can rebuild exactly what was measured.`
      );
    let pin = null;
    try {
      pin = JSON.parse(readFileSync(join(process.cwd(), 'build/tmux-probe-versions.json'), 'utf8'));
    } catch (err) {
      say(`build/tmux-probe-versions.json could not be read as JSON (${String(err)}).`);
    }
    const pinned = pin?.versions ?? {};
    const rows = data.remoteVersions ?? [];
    for (const version of ['3.6', '3.6b']) {
      const row = rows.find((one) => one.version === version);
      if (row === undefined) {
        say(`TESTED_REMOTE_TMUX_VERSIONS holds no ${version} row.`);
      } else if (row.exec !== true || row.control !== true) {
        say(
          `the ${version} row reads exec ${String(row.exec)} and control ` +
            `${String(row.control)}; probe:p324 measured both planes, so both ` +
            `are true or the row is not this phase's.`
        );
      }
    }
    const built = rows.filter((row) =>
      String(row.subject ?? '').includes('build/build-tmux-version.mjs')
    );
    for (const row of built) {
      const v = String(row.version);
      const subject = String(row.subject);
      const entry = pinned[v];
      const commands = [...subject.matchAll(/node build\/build-tmux-version\.mjs ([^\s"'`,]+)/g)].map(
        (m) => m[1]
      );
      if (commands.length === 0 || commands.some((one) => one !== v)) {
        say(
          `the ${v} row names build/build-tmux-version.mjs but builds ` +
            `${JSON.stringify(commands)} rather than "node build/build-tmux-version.mjs ${v}".`
        );
      }
      // The note says which build was reached, too, and it is the same build.
      const noteCommands = [
        ...String(row.note ?? '').matchAll(/node build\/build-tmux-version\.mjs ([^\s"'`,]+)/g)
      ].map((m) => m[1]);
      if (noteCommands.some((one) => one !== v)) {
        say(
          `the ${v} row's note says it reached ${JSON.stringify(noteCommands)}, ` +
            `not "node build/build-tmux-version.mjs ${v}".`
        );
      }
      const expectedUrl = `https://github.com/tmux/tmux/releases/download/${v}/tmux-${v}.tar.gz`;
      const urls = [...subject.matchAll(/https?:\/\/[^\s,"'`]+/g)].map((m) => m[0].replace(/\.+$/, ''));
      if (entry === undefined || entry === null) {
        say(`the ${v} row names build/build-tmux-version.mjs and build/tmux-probe-versions.json pins no ${v}.`);
      }
      if (urls.length !== 1 || urls[0] !== expectedUrl || urls[0] !== entry?.url) {
        say(
          `the ${v} row names ${JSON.stringify(urls)}; it must name exactly ` +
            `${expectedUrl}, which the pin must carry as versions["${v}"].url ` +
            `(it carries ${JSON.stringify(entry?.url ?? null)}).`
        );
      }
      const shas = [...subject.matchAll(/\bsha256 ([0-9a-f]{64})\b/g)].map((m) => m[1]);
      if (
        shas.length !== 1 ||
        !/^[0-9a-f]{64}$/.test(String(entry?.sha256 ?? '')) ||
        shas[0] !== entry?.sha256
      ) {
        say(
          `the ${v} row names sha256 ${JSON.stringify(shas)} and the pin's ` +
            `versions["${v}"].sha256 is ${JSON.stringify(entry?.sha256 ?? null)}; ` +
            `they must be one 64 hex digest, the same.`
        );
      }
    }
    const builtVersions = built.map((row) => String(row.version));
    if (built.length < 3 || !['3.6', '3.6b', '3.7c'].every((v) => builtVersions.includes(v))) {
      say(
        `${built.length} row(s) name build/build-tmux-version.mjs ` +
          `(${builtVersions.join(', ') || 'none'}); at least three are expected, ` +
          `3.6, 3.6b and 3.7c among them, so a reader that stops finding is ` +
          `never a clean tree.`
      );
    }
  }

  // --- 100e. No weird label, as text ----------------------------------------
  {
    // build/p324/SPEC.md section 4's list, with three stems widened so an
    // inflected word is not a way past it: `backported` and `SIGKILLed` read
    // as their stems, and `unpatched` names a patch as surely as `patched`
    // does. Proved green on the five rows and the table's own text first.
    //
    // THE NAMES CARRY NO WORD BOUNDARY, and the package suffixes have a line
    // of their own (the fix round, 2026-09-30). The most likely shape of the
    // label is a distribution's own package version, and Phase 324's attack
    // verifier put two of them in a subject and a note with this clause green:
    // `\bubuntu\b` has no boundary inside `3.6a-2ubuntu0.1`, and nothing named
    // the `~bpo13` in `3.6b-1~bpo13+1`. A distribution name is never part of an
    // ordinary word a row would use, so the bare name is asked anywhere, and
    // the suffixes Debian, Ubuntu and Fedora put on a version are asked beside
    // it. Proved green on the five rows and the table's text again.
    //
    // A RELEASE AND A VENDOR ARE THE SAME LABEL (the ruled round, 2026-09-30).
    // The second reverify wrote four labels this list walked past, all green:
    // "the build 26.04 LTS ships" in the 3.6 note, "// the 26.04 LTS build" as
    // a comment in the table, "Canonical ships" in a subject and "RHEL 10
    // ships" in the 3.6b subject. A person reading a row learns as much from
    // "26.04 LTS" or "Canonical" as from "Ubuntu", so a release number in a
    // distribution's shape (two digits, a dot, two digits), "LTS", the
    // vendors and the remaining release names are asked beside the names, and
    // so is "ships", which is the verb every one of those labels was built
    // on. "shipping" is not asked: the notes use it of Tortie's own client.
    // Wider rather than restated narrowly, because the ruling is about what a
    // person reads and not about which spelling of a distribution they read.
    // Proved green on the five rows, the table's text and the two drawn
    // copies again.
    const BANNED = [
      /(ubuntu|debian|fedora|linux|backport|trixie|resolute|noble|jammy|bookworm|forky|rawhide)/i,
      /\bArch\b/,
      /(~bpo\d|\bbpo\d|\+deb\d|\.deb\b|\.fc\d|\.el\d)/i,
      /\b(sigkill\w*|5049|control_stop|crash\w*|wedge\w*|(?:un)?patch\w*)\b/i,
      /\b\d{2}\.\d{2}\b|\bLTS\b/i,
      /(rhel|centos|opensuse|\bsuse\b|nixos|redhat|red\s+hat|\bcanonical\b|\balpine\b|\brocky\b|\balma\b|\bamazon\b|gentoo|manjaro|raspbian|pop!?_?os)/i,
      /\b(bullseye|buster|focal|oracular|plucky|questing|sid|sles)\b/i,
      /\bship(?:s|ped)?\b/i
    ];
    const texts = [];
    for (const row of data.remoteVersions ?? []) {
      texts.push([`the ${String(row.version)} row's subject`, String(row.subject ?? '')]);
      texts.push([`the ${String(row.version)} row's note`, String(row.note ?? '')]);
    }
    const version = readSource('e', 'src/main/tmux/version.ts');
    if (version !== null) {
      const decl = version.raw.indexOf('export const TESTED_REMOTE_TMUX_VERSIONS');
      const open = decl === -1 ? -1 : version.raw.indexOf('= [', decl);
      const close = open === -1 ? -1 : version.raw.indexOf('\n];', open);
      if (close === -1) {
        fail(`${tag('e')} the array block of TESTED_REMOTE_TMUX_VERSIONS could not be found in src/main/tmux/version.ts, so its comments cannot be read.`);
      } else {
        texts.push(['the array block of TESTED_REMOTE_TMUX_VERSIONS, comments included', version.raw.slice(open, close + 3)]);
      }
    }
    // THE SURFACE HALF of his ruling (the fix round, 2026-09-30; the attack
    // verifier drew a distribution label beside the list with every check
    // green). The one place the list is drawn is the Add Machine sheet's
    // measured-versions line, and it draws the list and nothing else; the
    // drawn copy of the list and the label above it are held to the words
    // above. A NEW surface that names versions is review's to catch: this
    // reads the one that exists.
    const addMachine = readSource('e', 'src/renderer/settings/AddMachine.tsx');
    if (addMachine !== null) {
      // The RAW text, because what sits between a JSX tag's `>` and its
      // `</span>` is what is drawn, and the comment stripper reads a JSX
      // closing tag's `/` as the start of a regex literal.
      const at = addMachine.raw.indexOf('data-measured-versions="1"');
      const open = at === -1 ? -1 : addMachine.raw.indexOf('>', at);
      const close = open === -1 ? -1 : addMachine.raw.indexOf('</span>', open);
      const drawn = close === -1 ? null : flat(addMachine.raw.slice(open + 1, close));
      const named = (addMachine.code.match(/\bMEASURED_VERSIONS\b/g) ?? []).length;
      if (drawn !== "{MEASURED_VERSIONS.join(',')}" || named !== 2) {
        fail(
          `${tag('e')} the Add Machine sheet's measured-versions line draws ` +
            `${JSON.stringify(drawn)} and the file names MEASURED_VERSIONS ${named} ` +
            `time(s); the line must draw {MEASURED_VERSIONS.join(', ')} and nothing ` +
            `beside it, named once besides its import, so no label stands next to ` +
            `a version. ${RULING}`
        );
      }
    }
    const machinesCopy = readSource('e', 'src/renderer/settings/machines-copy.ts');
    if (machinesCopy !== null) {
      for (const name of ['MEASURED_VERSIONS', 'PREPARE_SUPPORTED_LABEL']) {
        const m = new RegExp(`export const ${name}\\b[^=]*=([^;]*);`).exec(machinesCopy.raw);
        if (m === null) {
          fail(`${tag('e')} src/renderer/settings/machines-copy.ts declares no ${name}, so the drawn words cannot be read.`);
        } else {
          texts.push([`machines-copy.ts's ${name}`, m[1]]);
        }
      }
    }
    if ((data.remoteVersions ?? []).some((row) => typeof row.note !== 'string')) {
      fail(`${tag('e')} the probe hands this gate no note for a row, so a label in a note cannot be seen.`);
    }
    for (const [where, text] of texts) {
      for (const re of BANNED) {
        const hit = re.exec(text);
        if (hit === null) continue;
        fail(
          `${tag('e')} ${where} says ${JSON.stringify(hit[0])}. No subject, note ` +
            `or comment in the table names a distribution, its release or its ` +
            `vendor, says what one ships, says no Linux binary was run, names a ` +
            `patch, or names a 3.6-family defect. ${RULING} ` +
            `The honest account of what was built and what was not run belongs ` +
            `in the commit body.`
        );
      }
    }
  }

  if (failures.length === failuresBefore) {
    process.stdout.write(
      `\nthe far control child is spawned only after its precheck: the read is ` +
        `the first thing start() awaits, before the plan and the one spawn, and ` +
        `a reconnect goes back through start() to the transport the client was ` +
        `handed. The read is the version read through the program the child ` +
        `runs, refused by the control gate and never caught, the precheck is ` +
        `that read and that refusal and nothing else, the transport keeps no ` +
        `state between calls, and one composer builds the child. The rows built here ` +
        `name the pin's own tarball and sha256, and no row names a distribution.\n`
    );
  }
}

/**
 * Every production source under src/, tests excluded, with its code alone
 * (comments blanked). Phase 320.1's block and Phase 336's block both read it;
 * the Phase 336 integrator hoisted it here when the second copy appeared.
 */
function productionSources() {
  const out = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      if (entry === 'node_modules' || entry === '__tests__') continue;
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.tsx?$/.test(entry) && !/\.test\.tsx?$/.test(entry)) {
        const text = readFileSync(path, 'utf8');
        out.push({ file: relative(process.cwd(), path), text, code: stripComments(text) });
      }
    }
  };
  walk(join(process.cwd(), 'src'));
  return out;
}

/**
 * PHASE 336'S RULED ROUND (condition 120). Every piece of TEXT in one source
 * file, read with the TypeScript parser rather than with a pattern over the
 * code: a string literal, a template's literal parts, JSX text and a JSX
 * attribute's string. Three joins make a sentence read whole however it was
 * typed: a `+` chain is ONE run from its top (the parts that are not text
 * stand as `…`), a template's parts are joined around a `…` for each hole, and
 * a JSX element's children are ONE run (JSX text, a literal in braces, `…` for
 * any other expression). Every run has its white space folded to one space,
 * so a sentence broken across lines reads as it is drawn. Comments are not
 * text and are never read, which is what lets a doc comment quote a removed
 * sentence to say why it was removed.
 *
 * Answers `[{ line, text }]`, one entry per run, `line` 1-based.
 */
function textRunsOf(file, source) {
  const HOLE = ' … ';
  const PLUS = ts.SyntaxKind.PlusToken;
  const isPlus = (n) => n !== undefined && ts.isBinaryExpression(n) && n.operatorToken.kind === PLUS;
  const textOf = (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
    if (ts.isTemplateExpression(n)) return n.head.text + n.templateSpans.map((span) => HOLE + span.literal.text).join('');
    if (ts.isParenthesizedExpression(n)) return textOf(n.expression);
    if (isPlus(n)) return textOf(n.left) + textOf(n.right);
    return HOLE;
  };
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const runs = [];
  const push = (node, text) => runs.push({ line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, text: text.replace(/\s+/g, ' ') });
  const visit = (n) => {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n)) push(n, textOf(n));
    else if (isPlus(n) && !isPlus(n.parent)) push(n, textOf(n));
    else if (ts.isJsxText(n)) push(n, n.text);
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) {
      push(
        n,
        n.children
          .map((child) => (ts.isJsxText(child) ? child.text : ts.isJsxExpression(child) && child.expression !== undefined ? textOf(child.expression) : HOLE))
          .join('')
      );
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return runs;
}

/**
 * The runs of `files` (`{ file, text }`) that `re` matches, one per file and
 * line, sorted: `[{ file, line, text }]`.
 */
function textRunsMatching(files, re) {
  const out = [];
  for (const one of files) {
    const seen = new Set();
    for (const run of textRunsOf(one.file, one.text)) {
      if (!re.test(run.text) || seen.has(run.line)) continue;
      seen.add(run.line);
      out.push({ file: one.file, line: run.line, text: run.text });
    }
  }
  return out.sort((a, b) => (a.file === b.file ? a.line - b.line : a.file < b.file ? -1 : 1));
}

/**
 * The shapes the literal scan must read right before its answer over the tree
 * is trusted: `hit` true must be found, false must not. Each is one way a grant
 * sentence can be typed into a component, or one way a sentence that is NOT a
 * grant sits beside the words.
 */
const GRANT_SCAN_FIXTURES = [
  {
    what: "the parent's open-sheet caption as JSX text around an expression, broken across lines (the reverify's plant)",
    file: 'fixture.tsx',
    source: 'export const C = ({ label }: { label: string }) => (\n  <p className="field-caption">\n    Tortie reads this folder on {label}. It writes there only where you\n    have let it save.\n  </p>\n);\n',
    hit: true
  },
  { what: 'a phrase split across a + chain, no piece of which matches alone', file: 'fixture.ts', source: "export const s = 'Tortie saves here because you ' + 'let ' + 'it save.';\n", hit: true },
  { what: 'a template with a hole', file: 'fixture.ts', source: 'export const s = (label: string) => `That folder on ${label} is outside the folder Tortie was given permission to write in.`;\n', hit: true },
  { what: "a JSX attribute's string", file: 'fixture.tsx', source: 'export const B = () => <button type="button" title="Let Tortie save files here" />;\n', hit: true },
  { what: "a phrase split by {' '} in JSX", file: 'fixture.tsx', source: "export const P = () => <p>Tortie writes there only where you have{' '}let it save.</p>;\n", hit: true },
  { what: 'a line comment quoting the removed words', file: 'fixture.ts', source: '// The caption said "It writes there only where you have let it save", and Phase 336 removed it.\nexport const s = \'The folder stays on that machine.\';\n', hit: false },
  { what: 'a doc comment quoting the removed words', file: 'fixture.tsx', source: '/**\n * Home said "Tortie writes there only where you have let it save."\n */\nexport const R = () => <p>The folder stays on that machine.</p>;\n', hit: false },
  { what: "a sentence about signing in, not a grant (src/main/machines/errors.ts's own)", file: 'fixture.ts', source: "export const s = 'That machine answered and would not let Tortie in. ' + 'An expired key and a changed permission both look like this.';\n", hit: false }
];

// ---------------------------------------------------------------------------
// 101 to 112. PHASE 320.1. The carriage door: a session on another machine
// scrolls over that machine's own control connection, through ONE closed door.
// 109 to 111 are the second build's (build/p3201/SPEC.md §8.1): the typed
// shape, the router and the park gate; 112 is its fix round's. They were 100
// to 111 until the move onto e1d15287, where Phase 324 already held 100.
// ---------------------------------------------------------------------------
//
// Research 57 section 3.1 refused a real remote scrollbar, and condition 54b
// above is the executable form of that refusal for the exec plane, where it
// still stands. Research 130 section 4 narrowed it for the CONTROL connection
// alone, and the operator approved the narrowing on 2026-09-23, by giving that
// connection its first gate: one runner that checks every argv against a table
// of six shapes before a byte is written (build/p3201/SPEC.md §3). These twelve
// conditions are the executable half of that gate, each with an ablation in
// build/p3201/ablation.mjs that must turn it red. 108 is the fix round's,
// 109 to 111 the second build's, whose seventh shape the operator approved on
// 2026-09-30, and 112 the second build's fix round's.
//
// WHAT THIS GATE DOES NOT OWN, named so a later round does not believe it
// does (the attack verifier's finding: 12 of 15 single-clause ablations left
// it green). Every clause below needs the real control plane or the real feed
// driven with a fake client through vitest's `vi.mock`, which a plain probe
// cannot do, so its vitest file owns it and ablation:p320 has an arm proving
// that file reads red without it:
//
//   the generation moved BEFORE the feed hears connected     e6   p3201-control-scroll
//   isCurrent asks client.connected                          e7   p3201-control-scroll
//   isCurrent asks that the client is still the machine's    e8   p3201-control-scroll
//   a refused dialect answers none, not waiting              e9   p3201-control-scroll
//   a missed greeting answers none                           e10  p3201-control-scroll
//   rowsEpoch taken when a pass STARTS                       e11  p3201-scroll-address
//   controlEpoch moved on every connected                    e12  p3201-scroll-address
//   a far failure is the value, never a throw                e13  p3201-remote-scroll
//   the read proof answers NO_PANE_HERE and parks nothing    e16  p3201-remote-scroll
//   a machine's extent read is refused when unreadable       e17  p3201-remote-history
//
// THE SECOND BUILD'S, the same way (build/p3201/SPEC.md §8.2):
//
//   the attach host writes nothing to the pty on a true      o7   p3201-route-remote-input
//   keysOrderedInMain on every remote answer, never local    o10  p3201-remote-scroll
//   answers applied in the order their reads were written    o11  p3201-scroll-order
//   a failed typed sequence is never sent again              o12  p3201-scroll-order
//   the wheel asks xterm's own mouse mode first (D1)         r9   p3201-wheel-follows
//   a stale read that says the mouse sends nothing (D2)      r10  p3201-wheel-follows
//   a remote surface holds no key (D5)                       r11  p3201-remote-surface
//   a remote surface fences no scroll behind a key (D5)      r12  p3201-remote-surface
//
// THE INTEGRATOR'S ROUND of the second build, the same way:
//
//   a pane's own report is never routed as a keystroke       i1   p3201-scroll-order
//   a cancel written marks the pane live at once             i2   p3201-scroll-order
//
// THE FIX ROUND, the same way: the five single-clause ablations the attack
// verifier found green everywhere (x11, x13, x14, x15, x17), and the parts of
// F2 to F4 a plain probe cannot reach:
//
//   a cancel answering "not in a mode" is an answer          x11  p3201-scroll-order
//   an operation on a pane that may be parked is counted     x13  p3201-remote-scroll
//   an empty pane_in_mode is refused by the strict read      x14  p3201-remote-read
//   a device answer with a key after it is a keystroke       x15  p3201-scroll-order
//   a park or cancel written clears "may be parked"          x17  p3201-scroll-order
//   a key in the D3 read's round trip drops the park (core)  x18  p3201-remote-scroll
//   a lost sequence is sent again only over a parked pane    x19  p3201-scroll-order
//   a remote alternate screen without the mouse swallows     x20  p3201-wheel-follows
//   a remote pane says so at mount, so nothing is held       x21  p3201-remote-surface
//
// THE RULED ROUND (his ruling of 2026-10-01), the same way: the parts of F5
// that need the real control plane, the held keys' own loop or the renderer,
// and the O rule, which is the renderer's alone; and his rulings of
// 2026-10-02, "Fall back to today" (g11 to g15):
//
//   keys held through a reconnect ask once more at its miss  g2   p3201-scroll-order
//   a keystroke's ask goes past the set, through the gate    g4   p3201-control-scroll
//   its client waiting for its greeting is waiting, not none g5   p3201-control-scroll
//   a greeted machine comes off the greeting set             g6   p3201-control-scroll
//   held keys give up when the ask they waited on is over    g9   p3201-scroll-order
//   awaitsReopen names no pane at rest                       g10  p3201-scroll-order
//   once a keystroke's ask failed, keys take the attach      g11  p3201-scroll-order
//   and the core answers no pane there, as today             g12  p3201-remote-scroll
//   a failed ask is recorded, so nothing asks again          g13  p3201-scroll-order
//   an ask a live connection answered is retired             g14  p3201-scroll-order
//   a connection seen again ends the fall back               g15  p3201-scroll-order
//   a remote key drops travel queued behind a scroll         r13  p3201-remote-surface
//   a remote key drops wheel travel still coalescing         r14  p3201-remote-surface
//   a remote key drops a scroll not yet sent                 r15  p3201-remote-surface
//   this Mac's keys drop nothing (P4 unchanged)              r16  p3201-remote-surface
//
// The copy-once clause, the deadline, the unhandled rejection and the latch
// were on that list and are driven here now (106 and 108).
//
// The probe DRIVES the shipping modules with a recording send, so nothing here
// writes to any connection. The source reads below are this file's own.
/**
 * PHASE 337 (build/p337/SPEC.md D17, D20): the key names the phone may send,
 * as the SPEC pins them, held here BY VALUE, and the contract's own list read
 * from src/shared/ipc/pocket.ts's text. Condition 122 holds the two equal, so a
 * name added to the contract is a visible edit to this gate as well, and the
 * eighth carriage row is compared against the contract's list (102, 103).
 * PHASE 350 (build/p350/SPEC.md D4, D24) is that visible edit: Phase 337's 35
 * keep their order and index, and `PPage` and `NPage` follow them, the two a
 * pull on the phone sends to a full-screen program on another machine through
 * the eighth row unchanged. 37 names.
 */
const P337_KEY_NAMES_PINNED = Object.freeze([
  'Escape', 'Tab', 'BTab', 'Enter', 'BSpace', 'Up', 'Down', 'Left', 'Right',
  'C-a', 'C-b', 'C-c', 'C-d', 'C-e', 'C-f', 'C-g', 'C-h', 'C-i', 'C-j', 'C-k', 'C-l', 'C-m',
  'C-n', 'C-o', 'C-p', 'C-q', 'C-r', 'C-s', 'C-t', 'C-u', 'C-v', 'C-w', 'C-x', 'C-y', 'C-z',
  'PPage', 'NPage'
]);
const P337_KEY_NAMES = (() => {
  try {
    const text = stripComments(readFileSync(join(process.cwd(), 'src', 'shared', 'ipc', 'pocket.ts'), 'utf8'));
    const m = /POCKET_SCREEN_KEY_NAMES\s*=\s*\[([\s\S]*?)\]\s*as\s+const/.exec(text);
    return m === null ? [] : [...m[1].matchAll(/'([^']*)'/g)].map((x) => x[1]);
  } catch {
    return [];
  }
})();

{
  const d = data.phase3201 ?? {};
  const loadErrors = d.loadErrors ?? {};
  const cantJudge = (which, what) =>
    failures.push(`condition ${which}: cannot be judged: ${what}. A missing module is a failure and never a skip.`);
  for (const [key, why] of Object.entries(loadErrors)) {
    failures.push(`condition 101 to 112: Phase 320.1's door cannot be judged: ${why}.`);
    void key;
  }

  /** Every production source under src/, tests excluded, with its code alone. */
  const p3201Files = productionSources();
  const codeOf = (file) => p3201Files.find((one) => one.file === file)?.code ?? null;
  const filesNaming = (needle) =>
    p3201Files.filter((one) => one.code.includes(needle)).map((one) => one.file).sort();
  /** The body of a class method or a function, read by matching braces. */
  const bodyOf = (code, name) => {
    if (code === null) return null;
    const head = new RegExp(`(?:^|\\n)[ \\t]*(?:export\\s+)?(?:private\\s+|public\\s+)?(?:async\\s+)?(?:function\\s+)?${name}\\s*(?:<[^>]*>)?\\(`);
    const m = head.exec(code);
    if (m === null) return null;
    let depth = 0;
    let i = m.index + m[0].length - 1;
    for (; i < code.length; i += 1) {
      if (code[i] === '(') depth += 1;
      else if (code[i] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const open = code.indexOf('{', i);
    if (open === -1) return null;
    depth = 0;
    for (let j = open; j < code.length; j += 1) {
      if (code[j] === '{') depth += 1;
      else if (code[j] === '}') {
        depth -= 1;
        if (depth === 0) return code.slice(open, j + 1);
      }
    }
    return null;
  };

  // --- 101. One export -------------------------------------------------------
  //
  // THE TWENTY SEVEN value exports control-plane.ts had at the parent,
  // d8f5c261, by name, plus the one this phase adds. The spec said twenty
  // eight at the parent; there were twenty seven, counted from the source and
  // from the loaded module alike. A twenty ninth name is a second way to reach
  // the connection, and `clients` exported is the whole door wide open.
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 101: ${message}`);
    const PARENT_EXPORTS = [
      'CONTROL_DIALECT_UNMEASURED',
      'CONTROL_GREETING_DEADLINE',
      'CONTROL_GREETING_DEADLINE_REASON',
      'CONTROL_PRECHECK_TIMEOUT_MS',
      'allowControlPlaneAgain',
      'assertControlDialectMeasured',
      'closeControlPlane',
      'closeEveryControlPlane',
      'everyMachineLinkFacts',
      'isControlPlaneLive',
      'machineLinkFacts',
      'missedGreetingThisRun',
      'noteMachineAnswered',
      'noteMachineConnecting',
      'noteMachineFeedMissed',
      'noteMachineFeedUnknown',
      'noteMachineLinkFailed',
      'noteMachineQuiet',
      'noteMachineRefused',
      'onMachineLinkChanged',
      'openControlPlane',
      'openControlPlaneCount',
      'remoteContextFor',
      'remoteControlTransport',
      'resetControlPlanesForTests',
      'setControlPlaneSink',
      'setMachineFactsForHarness'
    ];
    const WANT = [...PARENT_EXPORTS, 'remoteScrollRunner'].sort();
    const got = d.controlPlaneExports;
    if (!Array.isArray(got)) {
      cantJudge(101, 'control-plane.ts did not load');
    } else {
      const extra = got.filter((name) => !WANT.includes(name));
      const missing = WANT.filter((name) => !got.includes(name));
      if (extra.length > 0 || missing.length > 0) {
        fail(
          `src/main/machines/control-plane.ts exports ${JSON.stringify(extra)} beyond ` +
            `the ${String(WANT.length)} it may, and lacks ${JSON.stringify(missing)}. It ` +
            `exports the twenty seven names it had at the parent and remoteScrollRunner, ` +
            `and nothing else: every other name is a second way to write to a ` +
            `machine's live connection, which research 57 refused and research 130 ` +
            `section 4 allowed through ONE closed door.`
        );
      }
      if (got.includes('clients') || got.includes('sendCommand')) {
        fail(
          'control-plane.ts exports its client map or a send. Both stay private: ' +
            'the scroll runner is the only thing outside that file that can write ' +
            'to a machine over its live connection.'
        );
      }
    }
    for (const [needle, what] of [
      ['remoteControlTransport(', 'remoteControlTransport'],
      ['new TmuxControlClient(', 'new TmuxControlClient(']
    ]) {
      const outside = filesNaming(needle).filter(
        (file) => file !== 'src/main/machines/control-plane.ts'
      );
      if (outside.length > 0) {
        fail(
          `${what} is called in ${JSON.stringify(outside)}. It has no production ` +
            `caller outside control-plane.ts: a second client on a machine's ` +
            `carriage would be a second connection nobody gated.`
        );
      }
    }
    // THE FILES THAT WRITE TO A tmux CONTROL CONNECTION, and the one FALSE
    // MATCH, named. src/main/harness/shot.ts names `sendCommand(` too, but it
    // is Electron's `webContents.debugger.sendCommand`, a DevTools protocol
    // call, and nothing to do with tmux (the attack verifier's nit: the spec
    // had counted it as a production caller the entry missed). A file is the
    // false match only while EVERY `sendCommand(` in it is handed a DevTools
    // method literal (`'Network.enable'`), so a tmux line written there would
    // move it into the writers and read red here.
    // PHASE 318 (build/p318/SPEC.md D8): src/main/reply/writer.ts presses a
    // digit with `copy-mode -q` then `send-keys -l` over the core's OWN control
    // client, for a session on THIS Mac only (a remote context refuses before
    // any spawn, D22), so it is a fourth writer on purpose and never one on a
    // machine's carriage.
    // PHASE 337 (build/p337/SPEC.md D5, D19): the Screen reads a session's
    // screen (src/main/screen/read.ts) and types the phone's keys
    // (src/main/screen/keys.ts) over the core's OWN control client, for a
    // session on THIS Mac only; a session on another machine is typed by the
    // carriage's typePhoneKeys (condition 123) and read by the exec plane
    // (condition 124). Two writers on purpose, never on a machine's carriage.
    // PHASE 337.1 (build/p3371/SPEC.md D9): a page of a session's history is
    // read over the core's OWN control client too, for a session on THIS Mac
    // only, through screen/read.ts's one statement (statementOverControl:
    // display, capture -S -E, display), so the list does not grow; a far page
    // is the exec plane's (conditions 124, 140, 141). conformance:pocket Z26
    // holds scrollback.ts to that one statement.
    const SEND_FILES = [
      'src/main/machines/control-plane.ts',
      'src/main/reply/writer.ts',
      'src/main/screen/keys.ts',
      'src/main/screen/read.ts',
      'src/main/sessions/core.ts',
      'src/main/tmux/control-client.ts'
    ];
    const DEBUGGER_ONLY = ['src/main/harness/shot.ts'];
    const isDebuggerOnly = (file) => {
      const code = codeOf(file) ?? '';
      const calls = [...code.matchAll(/sendCommand\(\s*([^,)]*)/g)].map((m) => m[1].trim());
      return calls.length > 0 && calls.every((arg) => /^'[A-Z][A-Za-z]*\.[a-z][A-Za-z]*'$/.test(arg));
    };
    const naming = filesNaming('sendCommand(');
    const senders = naming.filter((file) => !isDebuggerOnly(file));
    const falseMatches = naming.filter((file) => isDebuggerOnly(file));
    if (JSON.stringify(senders) !== JSON.stringify(SEND_FILES)) {
      fail(
        `the production files that write a line to a tmux control connection with ` +
          `sendCommand( are ${JSON.stringify(senders)} rather than ` +
          `${JSON.stringify(SEND_FILES)}. control-client.ts defines it, core.ts is ` +
          `this Mac's scroll runner, reply/writer.ts is the phone's press on this ` +
          `Mac's own control client, screen/read.ts and screen/keys.ts are the ` +
          `Screen's read and keys on that same client (Phase 337; read.ts's one ` +
          `statement also carries a page of history, Phase 337.1) and control-plane.ts ` +
          `is the one machine runner. A seventh file is a new writer to a control connection.`
      );
    }
    if (JSON.stringify(falseMatches) !== JSON.stringify(DEBUGGER_ONLY)) {
      fail(
        `the files naming sendCommand( only as the DevTools debugger's are ` +
          `${JSON.stringify(falseMatches)} rather than ${JSON.stringify(DEBUGGER_ONLY)}. ` +
          `That list is the one named false match, so a new one is an edit here.`
      );
    }
  }

  // --- 102. Six shapes and nothing else ---------------------------------------
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 102: ${message}`);
    // The six shapes scroll.ts emits, which research 130 section 4 measured.
    const SIX = ['cancel', 'enter-copy-mode', 'goto-line', 'read-state', 'scroll-lines', 'top-line'];
    // PHASE 320.1's SECOND BUILD: and the seventh, `type-bytes`, on his word of
    // 2026-09-30 ("Yes, allow it"), which only typedSequence composes (109).
    // PHASE 337: and the eighth, `type-key`, on his word of 2026-10-05
    // ("Every key, including Ctrl-C"), which only namedKeySequence composes (122).
    const EIGHT = [...SIX, 'type-bytes', 'type-key'].sort();
    const shapes = d.shapes ?? [];
    if (d.shapesPresent !== true) {
      cantJudge(102, 'scroll-shapes.ts exports no SCROLL_SHAPES');
    } else {
      const ids = shapes.map((row) => row.id).sort();
      if (JSON.stringify(ids) !== JSON.stringify(EIGHT)) {
        fail(
          `SCROLL_SHAPES holds ${JSON.stringify(ids)}. It holds exactly the six ` +
            `shapes research 130 section 4 measured, the seventh the operator ` +
            `approved on 2026-09-30 and the eighth he approved on 2026-10-05, ` +
            `${JSON.stringify(EIGHT)}. A ninth row is a new door, and ` +
            `copy-pipe-and-cancel, which research 130 measured running a program ` +
            `from copy mode, is the shape it would take.`
        );
      }
      // The eighth row's slots, word by word: send-keys, -t, a session id, and
      // ONE of the contract's 37 names, read here from the contract's own text.
      const keyRow = shapes.find((row) => row.id === 'type-key');
      const WANT_KEY = ['send-keys', '-t', 'target', `one-of:${P337_KEY_NAMES.join('|')}`];
      if (keyRow !== undefined && JSON.stringify(keyRow.slots) !== JSON.stringify(WANT_KEY)) {
        fail(
          `the eighth row's slots are ${JSON.stringify(keyRow.slots).slice(0, 200)}, not ` +
            `send-keys -t <target> and one of the contract's ${String(P337_KEY_NAMES.length)} names in ` +
            `its own order (build/p337/SPEC.md D20). Four elements, one name, no flag and no modifier.`
        );
      }
      // The seventh row's slots, word by word: send-keys, -t, a session id,
      // -H, then 1 to 256 single bytes, and nothing that names a key, a
      // binding or a command.
      const typedRow = shapes.find((row) => row.id === 'type-bytes');
      const WANT_TYPED = ['send-keys', '-t', 'target', '-H', 'hex-bytes:1-256'];
      if (typedRow !== undefined && JSON.stringify(typedRow.slots) !== JSON.stringify(WANT_TYPED)) {
        fail(
          `the seventh row's slots are ${JSON.stringify(typedRow.slots)}, not ` +
            `${JSON.stringify(WANT_TYPED)}. It carries one to 256 bytes a command, each ` +
            `one literal byte, and nothing else (build/p3201/SPEC.md D7).`
        );
      }
      const thin = shapes.filter((row) => String(row.repeat ?? '').trim().length < 20).map((row) => row.id);
      if (thin.length > 0) {
        fail(
          `the shape(s) ${JSON.stringify(thin)} carry no repeat reasoning. Research ` +
            `57's at-least-once principle still governs: Tortie can never know ` +
            `whether a command whose answer was lost ran, so every row says what a ` +
            `second copy does.`
        );
      }
      const notIdempotent = shapes.filter((row) => row.idempotent !== true).map((row) => row.id).sort();
      if (JSON.stringify(notIdempotent) !== JSON.stringify(['scroll-lines', 'type-bytes', 'type-key'])) {
        fail(
          `the shapes that are not idempotent are ${JSON.stringify(notIdempotent)}. ` +
            `Exactly three are: the relative scroll, whose only effect is where the ` +
            `view sits, the typed bytes, which a repeat would type twice, and the ` +
            `typed key (Phase 337), which a repeat would press twice. None is ever retried.`
        );
      }
    }
    const recorded = d.recorded ?? [];
    if (recorded.length === 0) cantJudge(102, 'no argv was recorded from scroll.ts');
    for (const err of d.recordErrors ?? []) fail(`driving scroll.ts for condition 102: ${err}.`);
    const refusedOwn = recorded.filter((row) => row.verdict?.ok !== true);
    if (refusedOwn.length > 0) {
      fail(
        `${String(refusedOwn.length)} argv(s) the shipping scroll.ts emits are ` +
          `refused by the table, the first ${JSON.stringify(refusedOwn[0].args)} ` +
          `(${String(refusedOwn[0].verdict?.reason)}). The table must fit the code ` +
          `that ships, or a remote pane stops scrolling.`
      );
    }
    const misread = recorded.filter(
      (row) => row.verdict?.ok === true && row.verdict.shape !== row.expected
    );
    if (misread.length > 0) {
      fail(
        `${String(misread.length)} recorded argv(s) are admitted as the wrong shape, ` +
          `the first ${JSON.stringify(misread[0].args)} as ${String(misread[0].verdict.shape)} ` +
          `where it is ${misread[0].expected}.`
      );
    }
    const seen = [...new Set(recorded.map((row) => row.expected))].sort();
    if (recorded.length > 0 && JSON.stringify(seen) !== JSON.stringify(SIX)) {
      fail(
        `the four scroll.ts entry points, driven ordered, unordered and through ` +
          `the chunked fallback, emitted the shapes ${JSON.stringify(seen)}; all six ` +
          `must be driven, or a row the code cannot reach is a row nobody tested.`
      );
    }
    for (const via of ['ordered', 'unordered', 'fallback']) {
      if (recorded.length > 0 && !recorded.some((row) => row.via === via)) {
        fail(`no argv was recorded through the ${via} runner, so that road was not driven.`);
      }
    }
    const hostile = d.hostile ?? [];
    if (hostile.length < 40) {
      fail(
        `the hostile corpus holds ${String(hostile.length)} argv(s) and it holds at ` +
          `least forty, every refused kind of build/p3201/SPEC.md §3.1 among them.`
      );
    }
    // The second build's -H corpus (build/p3201/SPEC.md §6.3), by label, so a
    // corpus that quietly lost its -H rows reads red here and not as a pass.
    const hCorpus = hostile.filter((row) => /^-H\b|, a byte,/.test(String(row.label)));
    if (hCorpus.length < 20) {
      fail(
        `the hostile corpus holds ${String(hCorpus.length)} spelling(s) of -H and it holds ` +
          `at least twenty: no byte, 257 bytes, one digit, three digits, capitals, 0x, a ` +
          `sign, a key name, -l, -K, -M, -R, -X, -H before -t, and a name, % or = target.`
      );
    }
    // PHASE 350 (build/p350/SPEC.md D24): the page keys by their own names
    // alone, so a corpus that lost its rows of a page key spelled, modified or
    // doubled, or of Home and End, reads red here and not as a pass.
    const pageCorpus = ['Page Up spelled PageUp', 'Page Up in lowercase', 'Page Up with Shift', 'Page Down with Control', 'both page keys in one command', 'Home', 'End'];
    const pageMissing = pageCorpus.filter((label) => !hostile.some((row) => row.label === label));
    if (pageMissing.length > 0) {
      fail(
        `the hostile corpus holds no row labelled ${JSON.stringify(pageMissing)}; since Phase 350 it ` +
          `holds the page keys spelled, modified and doubled, and Home and End, each of which the ` +
          `eighth row refuses (build/p350/SPEC.md D24).`
      );
    }
    const admitted = hostile.filter((row) => row.verdict?.ok === true || row.verdict?.threw === true);
    for (const row of admitted) {
      fail(
        `the table ${row.verdict?.threw === true ? 'threw on' : 'ADMITS'} the hostile ` +
          `argv "${row.label}". Every such argv is refused with a reason, before a ` +
          `byte is written.`
      );
    }
  }

  // --- 103. The pinned format -----------------------------------------------------
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 103: ${message}`);
    const f = d.format ?? {};
    if (typeof f.stateFormat !== 'string') {
      cantJudge(103, 'scroll.ts exports no REMOTE_STATE_FORMAT');
    } else {
      if (f.exact?.ok !== true || f.exact.shape !== 'read-state') {
        fail(
          'the table does not admit the read with the imported REMOTE_STATE_FORMAT as ' +
            'read-state, so a remote pane cannot be read at all.'
        );
      }
      // PHASE 320.1'S FIX ROUND. A machine's control client may have no UTF-8
      // locale, and tmux then hands every byte below 0x20 of a format's answer
      // back as `_`. The attack verifier measured the tab-separated read
      // answering `0__1971_30_0_0_100_` over the loopback machine on 3.6a and
      // 3.7b, read as a live pane while the far pane sat parked.
      if (f.printable !== true) {
        fail(
          'REMOTE_STATE_FORMAT holds a byte outside printable ASCII. tmux answers ' +
            'every byte below 0x20 of a format as _ to a client with no UTF-8 ' +
            'locale, which is what a machine\'s control client is unless its sshd ' +
            'was told to forward one, and a read that comes back as underscores is ' +
            'a parked pane Tortie reads as live.'
        );
      }
      if (f.sameFields !== true) {
        fail(
          'REMOTE_STATE_FORMAT is not STATE_FORMAT\'s eight fields, in the same ' +
            'places, with a space where it has a tab. One reading of one set of ' +
            'fields is what lets research 131\'s measurement of the read stand.'
        );
      }
      if (f.thisMacRefused?.ok !== false) {
        fail(
          'the table admits this Mac\'s tab-separated STATE_FORMAT as a read on ' +
            'a machine. It never crosses: its tabs come back as underscores from a ' +
            'client with no UTF-8 locale.'
        );
      }
      if (f.oneByteOff?.ok === true) {
        fail(
          'the table admits a read whose -F value is REMOTE_STATE_FORMAT with one byte ' +
            'changed. The format is compared with ===, because a caller supplied ' +
            'format on a long-lived control connection runs programs on the far ' +
            'machine (research 130 section 4: #(touch …) created the file on both ' +
            'builds).'
        );
      }
      if (f.runsAProgram?.ok === true) {
        fail('the table admits a read whose -F value is #(touch x), which runs a program on the far machine.');
      }
      if (f.hasHashParen !== false) {
        fail('REMOTE_STATE_FORMAT holds #(, which on a control connection is a program the far machine runs.');
      }
    }
    // SEVEN ROWS, ONE FORMAT: only the read carries a format slot; the typed
    // row carries bytes and no format (the second build).
    const formatRows = (d.shapes ?? []).filter((row) => (row.slots ?? []).includes('state-format')).map((row) => row.id);
    if ((d.shapes ?? []).length > 0 && JSON.stringify(formatRows) !== JSON.stringify(['read-state'])) {
      fail(
        `the rows carrying a format slot are ${JSON.stringify(formatRows)}. Exactly one ` +
          `does, the read, and its format is REMOTE_STATE_FORMAT compared with ===.`
      );
    }
    const shapesText = p3201Files.find((one) => one.file === 'src/main/machines/scroll-shapes.ts')?.text ?? null;
    const shapesCode = codeOf('src/main/machines/scroll-shapes.ts');
    // PHASE 337: the eighth row's words are the contract's list, IMPORTED and
    // never re-spelled, so the phone's names and the carriage's are one list.
    if (shapesCode !== null) {
      if (!/import\s*\{[^}]*\bPOCKET_SCREEN_KEY_NAMES\b[^}]*\}\s*from\s*'@shared\/ipc\/pocket'/.test(shapesCode)) {
        fail('scroll-shapes.ts does not import POCKET_SCREEN_KEY_NAMES from @shared/ipc/pocket; the eighth row reads the contract’s 37 names and spells none of its own (build/p337/SPEC.md D20; build/p350/SPEC.md D24).');
      }
      const respelled = P337_KEY_NAMES.filter((name) => shapesCode.includes(`'${name}'`) || shapesCode.includes(`"${name}"`));
      if (respelled.length > 0) {
        fail(`scroll-shapes.ts spells the key name(s) ${JSON.stringify(respelled)} as literals. The eighth row's words are the contract's, imported, so a second spelling cannot drift or grow a name.`);
      }
    }
    if (shapesText === null) cantJudge(103, 'scroll-shapes.ts is not there');
    else if (shapesText.includes('#{')) {
      fail(
        'scroll-shapes.ts names a #{ of its own. It names no format at all: the ' +
          'one read format is REMOTE_STATE_FORMAT, imported from scroll.ts, so there is ' +
          'one spelling of it and a second cannot drift or grow a #(.'
      );
    }
  }

  // --- 104. The live-row target ---------------------------------------------------
  //
  // WHAT THIS CONDITION PINS, AND WHAT IT DOES NOT (the attack verifier's
  // finding, Phase 320.1's fix round). It pins the RULE, over its whole matrix,
  // and that `remoteScrollAddress` hands the rule the machine's REAL epochs
  // read from its state. It does NOT drive the epochs MOVING: `controlEpoch`
  // counted on each `connected`, and `rowsEpoch` taken when a pass STARTS. Both
  // need the real feed driven through the real control plane's sink with a
  // fake client, which is vitest's `vi.mock` and not a plain probe, so
  // `src/main/machines/__tests__/p3201-scroll-address.test.ts` owns them, and
  // ablation:p320's arms e11 and e12 prove that file reads red without each.
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 104: ${message}`);
    const rows = d.address ?? [];
    if (rows.length === 0 || rows.every((row) => row.got === null)) {
      cantJudge(104, 'remote-sessions.ts exports no scrollAddressOf');
    }
    const wrong = rows.filter(
      (row) =>
        row.got === null ||
        row.got?.kind !== row.want.kind ||
        (row.want.kind === 'live' && row.got?.tmuxId !== row.want.tmuxId)
    );
    for (const row of wrong.slice(0, 6)) {
      fail(
        `scrollAddressOf answers ${JSON.stringify(row.got)} for ${row.label}, where ` +
          `the rule is ${JSON.stringify(row.want)}. A session is addressed only by a ` +
          `live row listed on its machine's CURRENT connection: tmux ids restart ` +
          `with a far server, a restart ends the control client, and a list made ` +
          `before the new connection greeted cannot name the pane to park.`
      );
    }
    if (wrong.length > 6) fail(`and ${String(wrong.length - 6)} more rows of that matrix are wrong.`);
    const core = codeOf('src/main/sessions/core.ts');
    if (core === null) cantJudge(104, 'core.ts could not be read');
    else {
      if (!core.includes('remoteScrollAddress(')) {
        fail(
          'src/main/sessions/core.ts does not call remoteScrollAddress, so its ' +
            'scroll methods do not take a remote target from the live-row rule.'
        );
      }
      for (const method of ['scrollState', 'scrollBy', 'scrollTo', 'scrollLive', 'remoteScroll', 'scrollTarget']) {
        const body = bodyOf(core, method);
        if (body === null) {
          if (method !== 'scrollTarget') cantJudge(104, `core.ts has no ${method} to read`);
          continue;
        }
        if (body.includes('remoteSessionRow')) {
          fail(
            `core.ts's ${method} names remoteSessionRow. It answers gone rows and ` +
              `says nothing of which connection listed a live one, so a scroll ` +
              `through it could park the pane of a session that reused the id.`
          );
        }
      }
    }
    const sessionsCode = codeOf('src/main/machines/remote-sessions.ts');
    const addressBody = bodyOf(sessionsCode, 'remoteScrollAddress');
    if (addressBody === null) cantJudge(104, 'remote-sessions.ts has no remoteScrollAddress');
    else if (
      !addressBody.includes('scrollAddressOf(') ||
      !/\.\s*rowsEpoch\b/.test(addressBody) ||
      !/\.\s*controlEpoch\b/.test(addressBody)
    ) {
      fail(
        'remoteScrollAddress does not hand scrollAddressOf the machine\'s real ' +
          'rowsEpoch and controlEpoch, read from its state. A constant in their ' +
          'place makes every live row addressable whatever connection listed it.'
      );
    }
  }

  // --- 105. One call site each ----------------------------------------------------
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 105: ${message}`);
    // PHASE 320.1's SECOND BUILD NAMED A SECOND FILE, BY NAME: the router
    // (src/main/machines/scroll-order.ts) asks the machine's runner for the
    // one keystroke it writes behind a cancel (D7), through the same table.
    const runnerCallers = filesNaming('remoteScrollRunner').filter(
      (file) => file !== 'src/main/machines/control-plane.ts'
    );
    const RUNNER_CALLERS = ['src/main/machines/scroll-order.ts', 'src/main/sessions/core.ts'];
    if (JSON.stringify(runnerCallers) !== JSON.stringify(RUNNER_CALLERS)) {
      fail(
        `remoteScrollRunner is named outside control-plane.ts in ` +
          `${JSON.stringify(runnerCallers)}. Exactly two files may, being ` +
          `src/main/sessions/core.ts, whose remoteScroll is the one scroll caller, and ` +
          `src/main/machines/scroll-order.ts, whose routeKey is the one keystroke ` +
          `caller. A third is a third way to reach somebody else's computer.`
      );
    }
    const composers = filesNaming('guardedScrollRunner').filter(
      (file) => file !== 'src/main/machines/scroll-shapes.ts'
    );
    if (JSON.stringify(composers) !== JSON.stringify(['src/main/machines/control-plane.ts'])) {
      fail(
        `guardedScrollRunner is named outside scroll-shapes.ts in ` +
          `${JSON.stringify(composers)}. Exactly one file may, control-plane.ts, ` +
          `which hands it the one client and its currency test.`
      );
    }
  }

  // --- 106. Checked before written, refused when moved ---------------------------
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 106: ${message}`);
    const r = d.runner ?? {};
    if (r.present !== true) cantJudge(106, 'scroll-shapes.ts exports no guardedScrollRunner');
    else {
      const leaked = (r.hostileSends ?? []).filter((row) => row.sends !== 0 || row.rejected !== true);
      for (const row of leaked.slice(0, 5)) {
        fail(
          `the guarded runner ${row.rejected === true ? 'rejected' : 'ANSWERED'} the ` +
            `hostile argv "${row.label}" after writing ${String(row.sends)} line(s). ` +
            `Every refusal happens before send is called at all.`
        );
      }
      if ((r.hostileSends ?? []).length < 40) {
        fail('the guarded runner was driven with fewer than forty hostile argvs.');
      }
      if (r.notCurrent?.sends !== 0 || r.notCurrent?.rejected !== true) {
        fail(
          `a runner whose connection moved wrote ${String(r.notCurrent?.sends)} ` +
            `line(s) and ${r.notCurrent?.rejected === true ? 'rejected' : 'did not reject'}. ` +
            `A runner is made on one connection and refuses once it is not the ` +
            `machine's current one: a far server that restarted can reuse a $N.`
        );
      }
      if (r.admitted?.sends !== 1 || r.admitted?.rejected === true) {
        fail(
          `an admitted read on a current connection wrote ${String(r.admitted?.sends)} ` +
            `line(s) and ${r.admitted?.rejected === true ? 'was refused' : 'answered'}; ` +
            `it writes exactly one.`
        );
      } else if (typeof r.quotedLine === 'string' && r.admitted.line !== r.quotedLine) {
        fail(
          `the admitted read was written as ${JSON.stringify(r.admitted.line)}, not ` +
            `as every element through quoteTmuxArg (${JSON.stringify(r.quotedLine)}).`
        );
      }
      if (r.ordered !== true || typeof r.server !== 'string' || r.server === '') {
        fail(
          'the guarded runner does not say it is ordered and which server it ' +
            'reaches, so scroll.ts would neither pipeline it nor keep the goto-line ' +
            'latch this Mac\'s alone.'
        );
      }
      // THE ONE READ OF THE CALLER'S LIST (the attack verifier's finding that
      // no condition owned it): a Proxy that reads `cancel` at the check and
      // `copy-pipe-and-cancel` on `$3 ; run-shell …` afterwards must cross as
      // the bytes that were checked, or not at all.
      const copied = r.copyOnce?.lines;
      if (!Array.isArray(copied)) {
        cantJudge(106, 'the guarded runner was not driven with a list that changes after the check');
      } else if (JSON.stringify(copied) !== JSON.stringify(['send-keys -t $3 -X cancel'])) {
        fail(
          `a list whose elements read differently after the check crossed as ` +
            `${JSON.stringify(copied)}. The runner copies the caller's list once and ` +
            `checks and writes that copy, so the bytes written are the bytes the ` +
            `table admitted: without the copy, cancel was admitted and ` +
            `copy-pipe-and-cancel on a target carrying ; run-shell was written.`
        );
      }
      // THE CALLER'S DEADLINE (D10), driven at 40 ms.
      const dl = r.deadline ?? {};
      if (dl.settled !== 'rejected' || dl.code !== 'TMUX_UNREACHABLE' || !(dl.ms < 1_500)) {
        fail(
          `a command whose connection never answered settled as ` +
            `${JSON.stringify(dl.settled ?? null)} (${String(dl.code)}) after ` +
            `${String(dl.ms)} ms against a 40 ms deadline. The caller is answered ` +
            `TMUX_UNREACHABLE at the deadline, so a machine that stopped answering ` +
            `reads as not reachable now instead of holding every scroll behind it.`
        );
      }
    }
    const body = bodyOf(codeOf('src/main/machines/scroll-shapes.ts'), 'guardedScrollRunner');
    if (body === null) cantJudge(106, 'scroll-shapes.ts has no guardedScrollRunner to read');
    else {
      const admitAt = body.indexOf('admitScrollArgv(');
      const currentAt = body.indexOf('isCurrent()');
      const sendAt = body.search(/\.send\(/);
      if (!(admitAt >= 0 && currentAt > admitAt && sendAt > currentAt)) {
        fail(
          `in guardedScrollRunner the table is asked at ${String(admitAt)}, the ` +
            `connection at ${String(currentAt)} and the send made at ${String(sendAt)}. ` +
            `The order is the property: check the argv, then the connection, and ` +
            `only then write.`
        );
      }
    }
  }

  // --- 107. The copy on a machine ---------------------------------------------------
  {
    // Every failure of this condition names it, so ablation:p320 can require
    // the condition that owns a clause to be the one that goes red.
    const fail = (message) => failures.push(`condition 107: ${message}`);
    const h = d.history ?? {};
    if (typeof h.file !== 'string') cantJudge(107, 'no module exports remoteHistoryArgs');
    else {
      const FIXED = new Set(['display-message', '-p', '-t', '-F', 'capture-pane', '-e', '-J', '-S', '-E']);
      const valueOk = (v) =>
        typeof v === 'string' &&
        (FIXED.has(v) || /^\$(0|[1-9][0-9]{0,8})$/.test(v) || /^-?(0|[1-9][0-9]*)$/.test(v) || v === h.extentFormat);
      for (const which of ['joined', 'drawn']) {
        const argvs = h[which];
        if (!Array.isArray(argvs) || argvs.length !== 2 || !argvs.every(Array.isArray)) {
          fail(
            `remoteHistoryArgs composes ${JSON.stringify(argvs ?? h.threw ?? null)} for the ` +
              `${which} copy. It composes exactly two argvs: one extent read, then one ` +
              `capture-pane between two lines.`
          );
          continue;
        }
        const bad = argvs.flat().filter((v) => !valueOk(v));
        if (bad.length > 0) {
          fail(
            `remoteHistoryArgs puts ${JSON.stringify(bad)} in a command for another ` +
              `machine. Every value is a fixed word, the pinned extent format, a $N ` +
              `or a whole number.`
          );
        }
        if (argvs[0][0] !== 'display-message' || argvs[1][0] !== 'capture-pane') {
          fail(`remoteHistoryArgs composes ${JSON.stringify(argvs.map((a) => a[0]))}, not a display-message then a capture-pane.`);
        }
      }
      if (typeof h.extentFormat !== 'string' || h.extentFormat.includes('#(')) {
        fail('the copy\'s extent format is not a pinned constant free of #(.');
      }
      const code = codeOf(h.file) ?? '';
      for (const verb of ["'copy-mode'", "'send-keys'"]) {
        if (code.includes(verb)) {
          fail(`${h.file} names ${verb}. The copy reads a machine; it never moves a pane.`);
        }
      }
      for (const route of ['sendCommand', 'remoteScrollRunner', 'child_process', 'runRemoteWrite']) {
        if (code.includes(route)) {
          fail(`${h.file} names ${route}. The copy reaches the machine only through execOn, two ledger reads.`);
        }
      }
      if (!code.includes('execOn(')) {
        fail(`${h.file} does not call execOn, so the copy does not go through the exec plane's ledger.`);
      }
    }
  }

  // --- 108. A machine's read: locale-proof, strict, and never parking blind ----
  //
  // PHASE 320.1'S FIX ROUND. The attack verifier measured the remote read
  // failing OPEN: a machine's control client with no UTF-8 locale answers every
  // tab of a format as `_`, the read came back `0__1971_30_0_0_100_`, the
  // lenient reader said "live, no history" while `copy-mode` and the scroll had
  // already parked the far pane, and 115 of 330 characters typed next were lost
  // in the typing rig. Three rules close it, and this condition drives the two
  // that live in scroll.ts and reads the third, which lives in the session core:
  //
  //  - a runner that names a server reads with REMOTE_STATE_FORMAT (condition
  //    103 pins its bytes) and reads its answer STRICTLY, so the sanitized line
  //    throws UnreadableScrollAnswer from the read and from every sequence that
  //    ends in one, and never answers a pane as live;
  //  - this Mac's reader is untouched: it reads the same fields to the same
  //    state, and still reads what it cannot read as zeros, as it always has;
  //  - the core proves a connection's FIRST read before it writes anything else
  //    to that connection's panes, and a connection whose read cannot be read
  //    answers NO_PANE_HERE, Phase 320's pass-through, which is today exactly.
  //    That last rule is DRIVEN in
  //    src/main/sessions/__tests__/p3201-remote-scroll.test.ts ("the read
  //    proof"), whose core cannot load in a plain probe; this reads its order.
  //
  // It also drives two scroll.ts clauses no condition owned before: no
  // unhandled rejection from a pipelined sequence, and the goto-line latch
  // staying this Mac's.
  {
    const fail = (message) => failures.push(`condition 108: ${message}`);
    const r = d.read107 ?? {};
    if (r.present !== true) cantJudge(108, 'scroll.ts did not load');
    else {
      if (r.isUnreadablePresent !== true) {
        fail('scroll.ts exports no isUnreadableScrollAnswer, so nothing can tell an unreadable read from no answer.');
      }
      const rows = Array.isArray(r.sanitized) ? r.sanitized : [];
      if (rows.length < 6) cantJudge(108, 'the entry points were not driven with an unreadable answer');
      for (const row of rows) {
        if (row.threw !== 'unreadable') {
          fail(
            `${row.label} through a machine's runner, answered the sanitized line ` +
              `0__1971_30_0_0_100_, ${'answered' in row ? `ANSWERED ${JSON.stringify(row.answered)}` : `threw ${JSON.stringify(row.threw ?? null)}`}. ` +
              `It throws UnreadableScrollAnswer: a sequence that has just parked the ` +
              `far pane must never come back saying the pane is live.`
          );
        }
        const formats = Array.isArray(row.formats) ? row.formats : [];
        if (formats.length === 0 || formats.some((one) => one !== d.format?.stateFormat)) {
          fail(`${row.label} through a machine's runner read with ${JSON.stringify(formats)}, not REMOTE_STATE_FORMAT alone.`);
        }
      }
      if (JSON.stringify(r.there) !== JSON.stringify(r.here) || r.there?.position !== 10 || r.there?.inMode !== true) {
        fail(
          `the same eight fields read ${JSON.stringify(r.there)} on a machine and ` +
            `${JSON.stringify(r.here)} on this Mac. They are one reading.`
        );
      }
      if (
        r.hereSanitized?.inMode !== false ||
        r.hereSanitized?.position !== 0 ||
        r.hereSanitized?.history !== 0
      ) {
        fail(
          `this Mac's reader read the sanitized line as ${JSON.stringify(r.hereSanitized)}. ` +
            `It is untouched by this phase, byte for byte, and reads what it cannot ` +
            `read as a live pane with nothing, as it always has.`
        );
      }
      if (r.unhandled !== 0) {
        fail(
          `a pipelined sequence whose answers all failed left ${String(r.unhandled)} ` +
            `unhandled rejection(s). Every answer gets a handler the moment it is ` +
            `asked for, so one the sequence stops waiting for never reaches the process.`
        );
      }
      const latch = r.latch ?? {};
      if (latch.remoteThrew !== true || latch.remoteWalked !== false || latch.localSentGoto !== true) {
        fail(
          `a machine's runner whose goto-line failed ${latch.remoteThrew === true ? 'threw' : 'did not throw'}, ` +
            `${latch.remoteWalked === true ? 'WALKED the chunked fallback' : 'walked nothing'}, and this Mac's ` +
            `next seek ${latch.localSentGoto === true ? 'still probed goto-line' : 'did NOT send goto-line'}. ` +
            `The latch is this Mac's alone (D8): one failed seek through a dropped ` +
            `carriage must not put this Mac on the slow path.`
        );
      }
    }
    const core = codeOf('src/main/sessions/core.ts');
    const remote = bodyOf(core, 'remoteScroll');
    const prove = bodyOf(core, 'proveRemoteRead');
    if (remote === null || prove === null) {
      cantJudge(108, 'core.ts has no remoteScroll or no proveRemoteRead to read');
    } else {
      const provedAt = remote.indexOf('proveRemoteRead(');
      const opAt = remote.search(/\bop\(run/);
      if (!(provedAt >= 0 && opAt > provedAt)) {
        fail(
          `in core.ts's remoteScroll the read proof is asked at ${String(provedAt)} and ` +
            `the operation run at ${String(opAt)}. The proof comes first: nothing is ` +
            `written to a connection's panes before that connection's read is read.`
        );
      }
      if (!/'unreadable'\s*\?\s*NO_PANE_HERE|===\s*'unreadable'\s*\)\s*(?:\{[^{}]*?)?return\s+NO_PANE_HERE\b/.test(remote)) {
        fail(
          'core.ts\'s remoteScroll does not answer NO_PANE_HERE for a connection ' +
            'whose read could not be read, so such a machine is not left with ' +
            'today\'s pass-through wheel.'
        );
      }
      if (!prove.includes('isUnreadableScrollAnswer(') || !prove.includes('readPaneScroll(')) {
        fail(
          'core.ts\'s proveRemoteRead does not read the pane and tell an unreadable ' +
            'answer apart from no answer, which is the whole of the proof.'
        );
      }
    }
    // The copy's extent read, which the exec plane makes, has the same hazard.
    const ext = d.history?.extentFormat;
    if (typeof ext !== 'string' || !/^[\x20-\x7e]+$/.test(ext) || ext !== '#{history_size} #{pane_height}') {
      fail(
        `the copy's extent format is ${JSON.stringify(ext ?? null)}. It is this ` +
          `Mac's two extent fields with a space between them, every byte printable ` +
          `ASCII: the tab format answered 1971_30 over the loopback machine and ` +
          `every drag-select copy there came back empty. Its strict reading is ` +
          `driven in src/main/machines/__tests__/p3201-remote-history.test.ts.`
      );
    }
  }

  // --- 109. The typed shape: one composer, one production caller, driven ----------
  //
  // PHASE 320.1's SECOND BUILD, on his word of 2026-09-30 ("Yes, allow it"). A
  // keystroke typed over a scrolled-back session on another machine crosses on
  // that machine's control connection, behind a `cancel`, as `send-keys -t $N
  // -H <hh>…`: one to 256 bytes a command, each ONE literal byte, no key name,
  // binding or command (build/p3201/SPEC.md D7). It is the only arrangement
  // measured to deliver a key over a parked pane with no wait and no loss
  // (§4 M3 i, 600 of 600). This condition re-derives, from the input's own
  // UTF-8 bytes, that the composer carries exactly those bytes, in order,
  // behind the cancel, and reads that it has one composer and one caller.
  {
    const fail = (message) => failures.push(`condition 109: ${message}`);
    const t = d.typed ?? {};
    const PER = 256;
    if (t.present !== true) cantJudge(109, 'scroll-shapes.ts exports no typedSequence');
    else {
      if (t.perCommand !== PER) {
        fail(`TYPED_BYTES_PER_COMMAND is ${JSON.stringify(t.perCommand)}, not ${String(PER)}.`);
      }
      const rows = Array.isArray(t.rows) ? t.rows : [];
      if (rows.length < 7) cantJudge(109, 'typedSequence was not driven over its seven inputs');
      for (const row of rows) {
        if (!Array.isArray(row.seq)) {
          fail(`typedSequence threw on ${row.label}: ${JSON.stringify(row.threw ?? null)}.`);
          continue;
        }
        const [first, ...rest] = row.seq;
        if (JSON.stringify(first) !== JSON.stringify(['send-keys', '-t', '$4', '-X', 'cancel'])) {
          fail(
            `typedSequence for ${row.label} begins ${JSON.stringify(first ?? null)}, not the cancel. ` +
              `The cancel is what makes sure no copy mode is active to read a typed byte as one ` +
              `of its own commands, so it always comes first.`
          );
        }
        const bad = rest.filter(
          (argv) =>
            !Array.isArray(argv) ||
            JSON.stringify(argv.slice(0, 4)) !== JSON.stringify(['send-keys', '-t', '$4', '-H']) ||
            argv.length < 5 ||
            argv.length > 4 + PER ||
            !argv.slice(4).every((b) => typeof b === 'string' && /^[0-9a-f]{2}$/.test(b))
        );
        if (bad.length > 0) {
          fail(
            `typedSequence for ${row.label} composes ${JSON.stringify(bad[0]).slice(0, 160)}. Every ` +
              `command after the cancel is send-keys -t $N -H and then 1 to ${String(PER)} bytes, ` +
              `each two lowercase hex digits.`
          );
        }
        const carried = rest.map((argv) => (Array.isArray(argv) ? argv.slice(4).join('') : '')).join('');
        if (carried !== row.hex) {
          fail(
            `typedSequence for ${row.label} carries ${String(carried.length / 2)} bytes that are not ` +
              `the input's ${String(row.length)} UTF-8 bytes in order. It types exactly what the ` +
              `attach would have carried from the same keystroke, and nothing else.`
          );
        }
        const want = Math.ceil(row.length / PER);
        if (rest.length !== want || rest.slice(0, -1).some((argv) => argv.length !== 4 + PER)) {
          fail(
            `typedSequence for ${row.label} (${String(row.length)} bytes) composes ${String(rest.length)} ` +
              `typed command(s); it is ${String(want)}, every one but the last full at ${String(PER)} bytes.`
          );
        }
        const shapesSeen = (row.verdicts ?? []).map((v) => (v?.ok === true ? v.shape : `refused (${String(v?.reason)})`));
        const wantShapes = ['cancel', ...rest.map(() => 'type-bytes')];
        if (JSON.stringify(shapesSeen) !== JSON.stringify(wantShapes)) {
          fail(
            `the table reads typedSequence's commands for ${row.label} as ${JSON.stringify(shapesSeen).slice(0, 200)}, ` +
              `not ${JSON.stringify(wantShapes).slice(0, 120)}: the one composer must compose only what ` +
              `the door admits.`
          );
        }
      }
      if (JSON.stringify(t.empty) !== JSON.stringify([['send-keys', '-t', '$4', '-X', 'cancel']])) {
        fail(`typedSequence of no bytes composes ${JSON.stringify(t.empty)}, not the cancel alone.`);
      }
      const bounds = (t.bounds ?? []).map((v) => (v?.ok === true ? v.shape : 'refused'));
      if (JSON.stringify(bounds) !== JSON.stringify(['type-bytes', 'type-bytes'])) {
        fail(`one byte and 256 bytes read ${JSON.stringify(bounds)} at the table; both are the seventh shape.`);
      }
    }
    // By NAME, an import included, so a caller that renames it on import is
    // still found (a planted `import { typedSequence as t }` walked past the
    // call-shaped search).
    const composers = filesNaming('typedSequence').filter((file) => file !== 'src/main/machines/scroll-shapes.ts');
    if (JSON.stringify(composers) !== JSON.stringify(['src/main/machines/scroll-order.ts'])) {
      fail(
        `typedSequence is called in ${JSON.stringify(composers)}. Its one production caller is ` +
          `src/main/machines/scroll-order.ts's routeKey: a second is a second way to type into ` +
          `somebody else's computer over its control connection.`
      );
    }
    // PHASE 337: and src/main/screen/keys.ts, which types the phone's text as
    // -H bytes into a session on THIS Mac over the core's own control client
    // (build/p337/SPEC.md D18); it never reaches a machine's carriage, which
    // takes the phone's keys through typePhoneKeys alone (condition 123).
    // PHASE 342 (build/p342/SPEC.md D11, D30): and src/main/tmux/scroll.ts,
    // where '-H' may stand only inside enterCopyModeArgs, the one spelling of
    // copy mode's entry on another machine, which condition 147 holds.
    const hexSpellers = filesNaming("'-H'");
    if (JSON.stringify(hexSpellers) !== JSON.stringify(['src/main/machines/scroll-shapes.ts', 'src/main/screen/keys.ts', 'src/main/tmux/scroll.ts'])) {
      fail(
        `the production files that spell '-H' are ${JSON.stringify(hexSpellers)}. Only ` +
          `scroll-shapes.ts may, where the seventh row and its one composer live, ` +
          `src/main/screen/keys.ts, the Screen's keys on this Mac's own control client, ` +
          `and src/main/tmux/scroll.ts, inside enterCopyModeArgs alone (Phase 342).`
      );
    }
  }

  /** The body of `const name = (…) => {…}`, read by matching braces, or null. */
  const arrowBodyOf = (code, name) => {
    if (code === null) return null;
    const m = new RegExp(`const\\s+${name}\\s*=\\s*(?:async\\s*)?\\(`).exec(code);
    if (m === null) return null;
    const arrow = code.indexOf('=>', m.index);
    const open = arrow === -1 ? -1 : code.indexOf('{', arrow);
    if (open === -1) return null;
    let depth = 0;
    for (let j = open; j < code.length; j += 1) {
      if (code[j] === '{') depth += 1;
      else if (code[j] === '}') {
        depth -= 1;
        if (depth === 0) return code.slice(open, j + 1);
      }
    }
    return null;
  };
  /** Every log call's argument text in one file's code: `<x>Log.info(…)`, `log.warn(…)`, `console.*(…)`. */
  const logArgsOf = (code) => {
    const out = [];
    const call = /\b(?:\w*[Ll]og\w*|console)\.(?:info|warn|error|debug|log|trace)\s*\(/g;
    let m;
    while ((m = call.exec(code)) !== null) {
      let depth = 0;
      const open = m.index + m[0].length - 1;
      for (let j = open; j < code.length; j += 1) {
        if (code[j] === '(') depth += 1;
        else if (code[j] === ')') {
          depth -= 1;
          if (depth === 0) {
            out.push(code.slice(open + 1, j));
            break;
          }
        }
      }
    }
    return out;
  };
  const ORDER = 'src/main/machines/scroll-order.ts';
  const orderCode = codeOf(ORDER);

  // --- 110. The router: the remote branch only, before the pty, no await -----------
  //
  // D6 to D8. The attach host asks `routeRemoteInput` for every keystroke to a
  // REMOTE client and never a local one, synchronously, before `pty.write`;
  // `routeKey` writes the typed sequence before it returns, with no await, so a
  // key typed as the person leaves the session is on the far pane before the
  // unmount can reach main (T3 went 0 of 20 at the first attempt). The source
  // reads below are this file's own, by matching braces; the driven half is the
  // probe's, over a recording runner.
  {
    const fail = (message) => failures.push(`condition 110: ${message}`);
    const HOST = 'src/main/attach/attach-host.ts';
    const host = codeOf(HOST);
    const listener = arrowBodyOf(host, 'onInput');
    if (host === null || listener === null) cantJudge(110, 'attach-host.ts has no onInput listener to read');
    else {
      const calls = (host.match(/routeRemoteInput\s*(?:\?\.)?\s*\(/g) ?? []).length;
      const at = listener.search(/routeRemoteInput\s*(?:\?\.)?\s*\(/);
      const write = listener.indexOf('client.pty.write(data)');
      if (calls !== 1 || at === -1) {
        fail(`attach-host.ts calls routeRemoteInput ${String(calls)} time(s), and ${at === -1 ? 'not' : ''} in the input listener; it is asked once, there.`);
      } else {
        const ifAt = listener.lastIndexOf('if', at);
        const condition = ifAt === -1 ? '' : listener.slice(ifAt, at);
        if (!/client\.kind\s*===\s*'remote'\s*&&/.test(condition)) {
          fail(
            'attach-host.ts asks routeRemoteInput in a condition that does not first require ' +
              "client.kind === 'remote'. This Mac's keystrokes never reach the router: its typing " +
              'half is the first attempt\'s, measured better, and unchanged.'
          );
        }
        if (/\bawait\b/.test(listener.slice(0, at))) {
          fail('the input listener awaits before it asks routeRemoteInput; the question is asked in the tick the key arrived.');
        }
        if (!(write > at)) {
          fail('the input listener writes the key to the attach before it asks routeRemoteInput, so a routed key would be written twice.');
        }
        if (!/=== true\s*\)\s*\{\s*return;?\s*\}/.test(listener.slice(at, write))) {
          fail('the input listener does not return, writing nothing to the attach, when routeRemoteInput answers true.');
        }
      }
    }
    const route = bodyOf(orderCode, 'routeKey');
    if (route === null) cantJudge(110, 'scroll-order.ts has no routeKey to read');
    else {
      if (/export\s+async\s+function\s+routeKey\b/.test(orderCode) || /\bawait\b/.test(route)) {
        fail(
          'routeKey is async or awaits. It writes the typed sequence in the tick the key arrived, ' +
            'before it returns: an await before the write lets the renderer\'s unmount reach main ' +
            'first, which is the first attempt\'s T3 (0 of 20 delivered).'
        );
      }
    }
    if (orderCode === null) cantJudge(110, 'scroll-order.ts is not there');
    else {
      for (const args of logArgsOf(orderCode)) {
        if (/\b(?:data|sequence|bytes|hex|argv|writes)\b/.test(args)) {
          fail(
            `scroll-order.ts logs ${JSON.stringify(args.trim().slice(0, 120))}. No log call names a ` +
              `keystroke, a byte of one, or anything a far machine answered: they are the person's words.`
          );
        }
      }
      for (const verb of ["'send-keys'", "'copy-mode'"]) {
        if (orderCode.includes(verb)) {
          fail(`scroll-order.ts spells ${verb}. Every argv it writes comes from scroll-shapes.ts or scroll.ts, so condition 66 still counts four files.`);
        }
      }
    }
    const routers = filesNaming('routeKey').filter((file) => file !== ORDER);
    if (JSON.stringify(routers) !== JSON.stringify(['src/main/sessions/core.ts'])) {
      fail(`routeKey is called in ${JSON.stringify(routers)}; its one production caller is the session core, which hands it to the attach host.`);
    }
    const core = codeOf('src/main/sessions/core.ts') ?? '';
    if (!/routeRemoteInput\s*:\s*\(\s*\w+\s*,\s*\w+\s*\)\s*=>\s*routeKey\(/.test(core)) {
      fail('core.ts does not hand the attach host routeRemoteInput as a call of routeKey, so no keystroke is ever routed.');
    } else if (!/routeRemoteInput\s*:\s*\(\s*\w+\s*,\s*\w+\s*\)\s*=>\s*routeKey\(\s*\w+\s*,\s*\w+\s*\)\s*!==\s*'attach'/.test(core)) {
      fail(
        "core.ts hands the attach host routeKey's answer compared with something other than `!== 'attach'`. " +
          "A key routeKey HELD for a connection that is down (the fix round, F4) would then be written to " +
          'the attach as well, into copy mode, and again when the connection is back.'
      );
    }
    const o = d.order ?? {};
    if (o.present !== true) cantJudge(110, 'scroll-order.ts did not load');
    else if ((o.missing ?? []).length > 0) cantJudge(110, `scroll-order.ts exports no ${(o.missing ?? []).join(', ')}`);
    else {
      const r = o.route ?? {};
      const printed = String(o.printed ?? '');
      if (/ø|é|c3\s*b8|c3\s*a9/i.test(printed)) {
        fail(
          `routing the keys ø and é printed ${JSON.stringify(printed.slice(0, 160))}. No log ` +
            `line names a keystroke or a byte of one: they are the person's words.`
        );
      }
      if (r.atRest !== 'attach' || r.atRestWrote !== 0) {
        fail(`a key to a pane at rest took ${JSON.stringify(r.atRest)} and wrote ${String(r.atRestWrote)} command(s); it takes the attach and writes nothing, as today.`);
      }
      const WANT = ['send-keys -t $4 -X cancel', 'send-keys -t $4 -H c3 a9', `display-message -p -t $4 -F ${String(d.format?.stateFormat)}`];
      if (r.parkedRoad !== 'carriage' || JSON.stringify(r.syncLines) !== JSON.stringify(WANT)) {
        fail(
          `a key over a parked pane took ${JSON.stringify(r.parkedRoad ?? r.threw ?? null)} and had written ` +
            `${JSON.stringify(r.syncLines ?? null)} when routeKey returned. It takes the control ` +
            `connection and has written the cancel, its bytes and a read, in that order, before it returns.`
        );
      }
    }
  }

  // --- 111. The park gate: the quiet wait, and D3's read before any park -----------
  //
  // D6: a scroll that may park a pane not known parked waits until the attach
  // has been quiet for ROAD_QUIET_MS, and a key typed in the wait restarts it.
  // D3: one read before the park; a program that has taken the screen or the
  // mouse is answered with that read and never parked; a park the program raced
  // is cancelled. DRIVEN over a scripted clock and a scripted pane, then read
  // for its order in the session core.
  {
    const fail = (message) => failures.push(`condition 111: ${message}`);
    const o = d.order ?? {};
    if (o.present !== true || (o.missing ?? []).length > 0) cantJudge(111, 'scroll-order.ts did not load whole');
    else {
      if (o.quietMs !== 200) fail(`ROAD_QUIET_MS is ${JSON.stringify(o.quietMs)}, not 200, twice the slowest round trip measured to his Mac Pro.`);
      if (o.waitThrew !== undefined) fail(`the wait threw: ${String(o.waitThrew)}.`);
      if (o.wait?.firstKey !== 'attach' || JSON.stringify(o.wait?.sleeps) !== JSON.stringify([150]) || o.wait?.quiet !== true) {
        fail(
          `a park asked 50 ms after a key on the attach slept ${JSON.stringify(o.wait?.sleeps ?? null)} and ` +
            `answered ${JSON.stringify(o.wait?.quiet ?? null)}, not [150] and true. It waits until the attach ` +
            `has been quiet for ROAD_QUIET_MS before its first write, because a park written in the same ` +
            `tick as a key ate up to 17 of 100, and a key typed BEFORE the scroll began only delays it.`
        );
      }
      if (o.keyInWait !== 'attach' || JSON.stringify(o.restart?.sleeps) !== JSON.stringify([150]) || o.restart?.quiet !== false) {
        fail(
          `a key typed 50 ms into the wait took ${JSON.stringify(o.keyInWait ?? null)}, and the wait slept ` +
            `${JSON.stringify(o.restart?.sleeps ?? null)} and answered ${JSON.stringify(o.restart?.quiet ?? null)}, ` +
            `not [150] and false. Nothing is on the carriage yet, so that key takes the attach, and the ` +
            `park is DROPPED (the fix round, F2): the second build held it until the typing paused and the ` +
            `view jumped 50 lines back after the last key, 18 of 18 runs, where today nothing moves.`
        );
      }
      if (JSON.stringify(o.quiet?.sleeps) !== JSON.stringify([]) || o.quiet?.quiet !== true) {
        fail(`a park of a session the attach never typed into slept ${JSON.stringify(o.quiet?.sleeps ?? null)} and answered ${JSON.stringify(o.quiet?.quiet ?? null)}; it waits for nothing and goes.`);
      }
      const d3 = o.d3 ?? {};
      const READ = 'display-message';
      for (const label of ['alternate screen', 'mouse asked']) {
        const c = d3[label] ?? {};
        if (c.outcome !== 'refused' || (c.writes ?? []).length !== 1 || !String(c.writes?.[0]).startsWith(READ)) {
          fail(
            `D3, ${label}: the park ${c.threw !== undefined ? `threw ${String(c.threw)}` : `read ${JSON.stringify(c.outcome)} after writing ${JSON.stringify(c.writes ?? null)}`}. ` +
              `A pane whose program has taken the screen or the mouse is read once and never parked.`
          );
        }
      }
      const plain = d3['plain'] ?? {};
      const writes = plain.writes ?? [];
      const readAt = writes.findIndex((w) => String(w).startsWith(READ));
      const parkAt = writes.findIndex((w) => String(w).startsWith('copy-mode'));
      if (plain.outcome !== 'parked' || !(readAt === 0 && parkAt > readAt)) {
        fail(`D3, a plain pane: ${JSON.stringify(plain.outcome ?? plain.threw ?? null)}, writes ${JSON.stringify(writes).slice(0, 200)}. The read comes first and the park after it.`);
      }
      if ((plain.undoWrote ?? ['?']).length !== 0) fail(`D3, a plain pane: undoRacedPark wrote ${JSON.stringify(plain.undoWrote)} after an honest park; it writes nothing then.`);
      const already = d3['already parked'] ?? {};
      if (already.outcome !== 'already' || (already.undoWrote ?? ['?']).length !== 0) {
        fail(`D3, a pane already in copy mode: ${JSON.stringify(already.outcome ?? already.threw ?? null)}, undo wrote ${JSON.stringify(already.undoWrote ?? null)}. It scrolls as today and is never undone.`);
      }
      const raced = d3['raced'] ?? {};
      if (raced.outcome !== 'parked' || !(raced.undoWrote ?? []).some((w) => String(w) === 'send-keys -t $4 -X cancel') || raced.inModeAfter !== false) {
        fail(
          `D3, a program that took the mouse while the park was on its way: undo wrote ` +
            `${JSON.stringify(raced.undoWrote ?? raced.threw ?? null)} and left the pane ${raced.inModeAfter === false ? 'live' : 'IN COPY MODE'}. ` +
            `The raced park is cancelled, which is the reporter's own case (0 of 20 notches reached the program at the first attempt).`
        );
      }
      const kept = d3['already, program took the screen since'] ?? {};
      if ((kept.undoWrote ?? ['?']).length !== 0 || kept.inModeAfter !== true) {
        fail(`D3, a pane the person had parked on ordinary lines before its program took the screen: undo wrote ${JSON.stringify(kept.undoWrote ?? kept.threw ?? null)}. Phase 292's exception keeps it parked.`);
      }
    }
    const core = codeOf('src/main/sessions/core.ts');
    const remote = bodyOf(core, 'remoteScroll');
    if (remote === null) cantJudge(111, 'core.ts has no remoteScroll to read');
    else {
      const steps = ['awaitRoadQuiet(', 'noteWritten(', 'proveRemoteRead(', 'readBeforePark(', 'undoRacedPark(', 'noteAnswer(', 'noteSettled('];
      const at = steps.map((step) => remote.indexOf(step));
      const missing = steps.filter((_, i) => at[i] === -1);
      if (missing.length > 0) {
        fail(`core.ts's remoteScroll does not call ${missing.join(', ')}; a park of a remote pane waits, is counted, is proved, reads before it parks, undoes a race and is settled.`);
      } else {
        // undoRacedPark wraps readBeforePark in one expression, so its name is
        // read first; the order that matters is the wait, the count, the proof,
        // then the read before the park, then the answer, then the settle.
        const order = [at[0], at[1], at[2], at[3], at[5], at[6]];
        if (!order.every((v, i) => i === 0 || v > order[i - 1])) {
          fail(
            `core.ts's remoteScroll takes the steps in the order ${JSON.stringify(steps.map((s2, i) => [s2, at[i]]))}. ` +
              `It is awaitRoadQuiet, noteWritten, proveRemoteRead, readBeforePark, noteAnswer, noteSettled.`
          );
        }
        if (!/finally\s*\{[^}]*noteSettled\(/.test(remote)) {
          fail('core.ts settles a remote scroll outside a finally, so a throw would leave keys on the carriage for good.');
        }
      }
    }
  }

  // --- 112. THE FIX ROUND: the four rules that took the worse rows out --------
  //
  // build/p3201/SPEC.md §As built, the fixer's section. Both verifiers of the
  // second build measured rows worse than today, and each rule below is the
  // removal or the narrowing that answers one of them, driven over a scripted
  // runner and the module's own seam, then read in the session core.
  //
  //   F1  the way back to the attach is an ANSWER: once nothing is in flight,
  //       the next key takes the attach, whatever the clock (RECON: 42 of 700
  //       keys lost in bursts when the control connection alone died, where
  //       the parent lost none, because keys stayed on it for 200 ms after).
  //   F2  a key typed after a scroll began drops it (the O cell: the view
  //       jumped 50 lines back after the last key, 18 of 18 runs).
  //   F3  a pane Tortie parked goes back to its program when the program takes
  //       the screen or the mouse (PT and RACE: 0 of 50 notches reached the
  //       program and the pane stayed in copy mode, where the parent gave 50).
  //   F4  a key over a parked pane whose connection is down is held, never
  //       typed into copy mode, and written behind a cancel when it is back
  //       (T5: 0 of 27 characters, against the parent's 3 of 9).
  //   F5  THE RULED ROUND (his ruling of 2026-10-01, GONE): a key over a
  //       parked pane on a machine that missed its greeting is held and asks
  //       that machine ONCE for one more connection, through
  //       openControlPlane's own precheck and gate, and only a keystroke asks
  //       (the reverifier: 0 of 3 keys by either road, the pane stuck in copy
  //       mode, where the parent delivered 3 of 3).
  {
    const fail = (message) => failures.push(`condition 112: ${message}`);
    const o = d.order ?? {};
    const f = o.fix ?? {};
    if (o.present !== true || (o.missing ?? []).length > 0) cantJudge(112, `scroll-order.ts did not load whole${(o.missing ?? []).length > 0 ? ` (no ${(o.missing ?? []).join(', ')})` : ''}`);
    else if (f.threw !== undefined) fail(`the fix round's rules threw when driven: ${String(f.threw)}.`);
    else {
      const f1 = f.f1 ?? {};
      if (f1.first !== 'carriage' || f1.busy !== 'carriage' || f1.after !== 'attach') {
        fail(
          `F1: over a parked pane the keys took ${JSON.stringify(f1.first ?? null)} then ${JSON.stringify(f1.busy ?? null)}, ` +
            `and once both had answered, the next key one millisecond later took ${JSON.stringify(f1.after ?? null)}. ` +
            `It is carriage, carriage, attach: an answer proves the far server ran everything before it, so ` +
            `no clock keeps keys on a connection that can die alone.`
        );
      }
      const f2 = f.f2 ?? {};
      if (f2.outcome !== 'dropped' || JSON.stringify(f2.writes ?? null) !== JSON.stringify([`display-message -p -t $4 -F ${String(d.format?.stateFormat)}`]) || f2.parking !== 0) {
        fail(
          `F2: a park whose scroll saw a keystroke read ${JSON.stringify(f2.outcome ?? null)}, wrote ` +
            `${JSON.stringify(f2.writes ?? null).slice(0, 200)} and called the parking hook ${String(f2.parking)} time(s). ` +
            `It is dropped after its read, with nothing else written and the pane never called Tortie's own.`
        );
      }
      const f3 = f.f3 ?? {};
      if (JSON.stringify(f3.oursWrote ?? null) !== JSON.stringify(['send-keys -t $4 -X cancel', `display-message -p -t $4 -F ${String(d.format?.stateFormat)}`]) || f3.oursInMode !== false) {
        fail(
          `F3: a pane Tortie parked, whose program then took the mouse, wrote ${JSON.stringify(f3.oursWrote ?? null)} ` +
            `and read ${f3.oursInMode === false ? 'live' : 'STILL IN COPY MODE'}. It writes the cancel and the read ` +
            `after it: the reporter's own full screen program got 0 of 50 notches from a pane left parked over it.`
        );
      }
      if ((f3.notOursWrote ?? ['?']).length !== 0 || f3.notOursInMode !== true) {
        fail(`F3: copy mode Tortie did not enter wrote ${JSON.stringify(f3.notOursWrote ?? null)}; it is never left by Tortie.`);
      }
      const f4 = f.f4 ?? {};
      const WANT4 = ['send-keys -t $4 -X cancel', 'send-keys -t $4 -H 7a', `display-message -p -t $4 -F ${String(d.format?.stateFormat)}`];
      if (f4.road !== 'held' || f4.wroteWhileDown !== 0 || JSON.stringify(f4.afterBack ?? null) !== JSON.stringify(WANT4)) {
        fail(
          `F4: a key over a parked pane whose connection was down took ${JSON.stringify(f4.road ?? null)}, wrote ` +
            `${String(f4.wroteWhileDown)} command(s) while it was down, and ${JSON.stringify(f4.afterBack ?? null)} ` +
            `once it was back. It is HELD, nothing is written while the connection is down, and it is written ` +
            `behind one cancel when it is back: down the attach it would be typed into copy mode and eaten.`
        );
      }
      const f5 = f.f5 ?? {};
      const READ5 = (t) => `display-message -p -t ${t} -F ${String(d.format?.stateFormat)}`;
      const WANT5 = [
        'send-keys -t $4 -X cancel', 'send-keys -t $4 -H 7a 79', READ5('$4'),
        'send-keys -t $5 -X cancel', 'send-keys -t $5 -H 78', READ5('$5')
      ].sort();
      if (
        f5.road !== 'held' ||
        f5.second !== 'held' ||
        f5.other !== 'held' ||
        f5.wroteWhileGone !== 0 ||
        f5.asks !== 1 ||
        JSON.stringify([...(f5.afterBack ?? [])].sort()) !== JSON.stringify(WANT5)
      ) {
        fail(
          `F5: two keys over a parked pane on a machine that missed its greeting took ${JSON.stringify(f5.road ?? null)} ` +
            `and ${JSON.stringify(f5.second ?? null)}, a key over another session there took ${JSON.stringify(f5.other ?? null)}, ` +
            `${String(f5.wroteWhileGone)} command(s) were written while it had no connection, it was asked ` +
            `${String(f5.asks)} time(s), and ${JSON.stringify(f5.afterBack ?? null)} was written once it was back. ` +
            `They are HELD, nothing is written, the machine is asked ONCE for all three, and each session's keys go ` +
            `behind one cancel when it is back: down the attach they were typed into copy mode, 0 of 3 delivered ` +
            `where today delivers 3 of 3.`
        );
      }
      if (f5.refused !== 'attach' || f5.asksAfterRefused !== 1) {
        fail(
          `F5: a machine that may not be asked again took ${JSON.stringify(f5.refused ?? null)} and was asked ` +
            `${String((f5.asksAfterRefused ?? 0) - (f5.asks ?? 0))} time(s). It is the attach, as today, and nothing is asked.`
        );
      }
    }
    const core = codeOf('src/main/sessions/core.ts');
    const remote = bodyOf(core, 'remoteScroll');
    if (remote === null) cantJudge(112, 'core.ts has no remoteScroll to read');
    else {
      if (!/stillWanted\s*:\s*\(\s*\)\s*=>\s*keysSoFar\(\s*\w+\s*\)\s*===\s*\w+/.test(remote)) {
        fail('F2: core.ts does not hand readBeforePark a stillWanted that compares keysSoFar with the count taken when the scroll began.');
      }
      if (!/parking\s*:\s*\(\s*\)\s*=>\s*noteParkedByUs\(/.test(remote)) {
        fail("F3: core.ts does not tell scroll-order which panes it parked itself (readBeforePark's parking hook), so none would ever go back to its program.");
      }
      const leave = remote.indexOf('leaveForProgram(');
      const answer = remote.indexOf('noteAnswer(');
      if (leave === -1 || !(answer > leave) || !/if\s*\(\s*counted\s*\)\s*state\s*=\s*await\s+leaveForProgram\(/.test(remote)) {
        fail("F3: core.ts does not ask leaveForProgram, on counted operations only, before it notes the answer.");
      }
      if (!/await\s+awaitRoadQuiet\(/.test(remote) || !/road\.held\s*===\s*0\s*&&/.test(remote)) {
        fail('F2 and F4: core.ts does not drop a park that its quiet wait saw a key during, or one asked while keys are held.');
      }
      if (!/carriage\.kind\s*===\s*'none'\s*\)\s*\{\s*return\s+Promise\.resolve\(\s*awaitsReopen\(\s*sessionId\s*,\s*machineId\s*\)\s*\?\s*PANE_NOT_REACHABLE_NOW\s*:\s*NO_PANE_HERE\s*\)/.test(remote)) {
        fail(
          "F5: core.ts's remoteScroll does not answer not-reachable-now for a pane awaitsReopen names on a machine with no " +
            'connection this run, so the surface would latch "no pane" and only a remount could scroll it again.'
        );
      }
    }
    // F5: ONE place asks a machine past the Phase 83 set, and it is a keystroke's.
    // A second, or a timer, would spawn a child on every step for a machine
    // that never greets, which is the loop Phase 83 exists to stop.
    const askers = p3201Files.filter((one) => /\bkeystroke\s*:\s*true\b/.test(one.code)).map((one) => one.file);
    if (JSON.stringify(askers) !== JSON.stringify(['src/main/machines/scroll-order.ts'])) {
      fail(
        `F5: the files asking a machine past the greeting set (keystroke: true) are ${JSON.stringify(askers)}; it is ` +
          'src/main/machines/scroll-order.ts alone, for a keystroke, so nothing retries on a timer.'
      );
    }
    const orderCode = codeOf('src/main/machines/scroll-order.ts');
    const reopenCalls = orderCode === null ? -1 : (orderCode.match(/\bsource\.reopen\(/g) ?? []).length;
    const askCalls = orderCode === null ? -1 : (orderCode.match(/\baskReopen\(/g) ?? []).length;
    const routeBody = bodyOf(orderCode, 'routeKey') ?? '';
    const stillBody = bodyOf(orderCode, 'reopenStillComing') ?? '';
    if (reopenCalls !== 1 || askCalls !== 3 || !/askReopen\(/.test(routeBody) || !/askReopen\(/.test(stillBody)) {
      fail(
        `F5: scroll-order.ts calls its source's reopen ${String(reopenCalls)} time(s) and askReopen ${String(askCalls)} ` +
          'time(s) counting its declaration; it is one reopen, inside askReopen, which routeKey and the held keys\' ' +
          'reopenStillComing call and nothing else.'
      );
    }
  }

  process.stdout.write(
    `\nthe carriage door holds: control-plane.ts adds one export, ` +
      `${String((d.shapes ?? []).length)} shapes admit ` +
      `${String((d.recorded ?? []).length)} argvs the shipping scroll.ts emits and ` +
      `refuse ${String((d.hostile ?? []).length)} hostile ones, the guarded runner ` +
      `wrote nothing for any refusal or for a connection that moved, ` +
      `${String((d.address ?? []).length)} address facts read as the live-row rule, ` +
      `a machine's read is locale-proof and refuses what it cannot read, the typed ` +
      `shape carries exactly the input's bytes behind a cancel, a key over a parked ` +
      `pane is written before routeKey returns, a park waits for a quiet attach ` +
      `and never parks a program that has the screen or the mouse, and a key over a ` +
      `pane scrolled back on a machine that missed its greeting asks it once more.\n`
  );
}

// ---------------------------------------------------------------------------
// 113 to 121. PHASE 336. Saving in a project on another machine the way it is
// saved on this Mac, bound to the projects opened there (build/p336/SPEC.md
// §8.1, research 138 section 9).
// ---------------------------------------------------------------------------
//
// His ruling of 4 October 2026: "Zero presses ... I don't want any grants. I
// want it to act like i'm operating it locally." So a project open on a
// CONFIRMED machine is a folder Tortie may write under, with nothing asked,
// and what research 138 section 4 kept because it asks him nothing is what
// these nine conditions hold: the folder chosen by one shared rule (113), one
// typed door for the six folder-bound writes (114), the folder's identity
// pinned and compared ON THAT MACHINE in the same call as every write, with
// every write line reaching its target through the anchored `.` (115), the
// never-list judged by identity (116), `.git` and `.ssh` in every spelling the
// volume folds (117), the open that pins (118), the local readers taking local
// rows only (119), nothing he confirmed moving and no door asking him (120),
// and a changed machine writing nothing (121). Each failure line begins
// `condition 1NN:`, so `ablation:p336` reads the owner off the line.
//
// THE FAR HALF IS DRIVEN, under `/bin/sh` AND `/bin/dash`, through
// build/p336/script-arms.mjs's `runArms` over the SHIPPING texts this gate's
// probe read: real folders, real links, a real swap in the window between a
// check and a write, a scratch HOME, every tree under one mkdtemp removed in a
// `finally`. Both shells must AGREE on every row (§Attack G1). It starts
// `/bin/sh`, `/bin/dash`, `git` and `shasum` and nothing else, and names
// nothing under the person's home.
//
// WHAT THIS GATE DOES NOT OWN, named so a later round does not believe it
// does. Each clause below needs the machines store, the manifest or the
// confirm record, which a plain node cannot open, so its vitest file owns it
// and `ablation:p336` has an arm proving that file reads red without it:
//
//   a changed row throws with zero composes, all five verbs     121  p336-write-folder
//   a missing pin makes ONE folder-pin read, then the write      118  p336-write-folder
//   a stored pin makes no read                                   118  p336-write-folder
//   pinOpenedFolder swallows a throwing read, keeps the old pin  118  p336-write-folder
//   a second hand open with a new identity overwrites the pin    118  p336-folder-pins
//   a file over the save cap opens read only                     D19  p336-remote-tab-writable
//   the renderer draws an open project as an edit surface        D18  p336-remote-tab-writable
//
// The source reads below blank comments first, so a sentence about a removed
// name never reads as the name.
{
  const d = data.phase336 ?? {};
  const cantJudge = (which, what) =>
    failures.push(`condition ${which}: cannot be judged: ${what}. A missing module is a failure and never a skip.`);
  for (const why of Object.values(d.loadErrors ?? {})) {
    failures.push(`condition 113 to 121: Phase 336's folder bound cannot be judged: ${String(why)}.`);
  }
  const J = (v) => JSON.stringify(v);

  /** Every production source under src/, tests excluded, with its code alone. */
  const p336Files = productionSources();
  const codeOf = (file) => p336Files.find((one) => one.file === file)?.code ?? null;
  const fnsOf = (file) => {
    const code = codeOf(file);
    return code === null ? new Map() : namedFunctions(code);
  };
  /**
   * The body of a function, a `const` arrow or a CLASS METHOD named `name` in
   * one file, read by matching brackets, or undefined. `namedFunctions` reads
   * the first two; a method (`private async addRemoteProjectAdmitted(`) is read
   * here, past a return type that may itself hold braces.
   */
  const bodyNamed = (file, name) => {
    const found = fnsOf(file).get(name);
    if (found !== undefined) return found;
    const code = codeOf(file);
    if (code === null) return undefined;
    const head = new RegExp(`(?:^|\\n)[ \\t]*(?:(?:export|private|public|protected|static|async)\\s+)*${name}\\s*(?:<[^>]*>)?\\(`).exec(code);
    if (head === null) return undefined;
    const params = closeOf(code, head.index + head[0].length - 1);
    if (params === -1) return undefined;
    let depth = 0;
    let angle = 0;
    for (let i = params + 1; i < code.length; i += 1) {
      const c = code[i];
      if (c === '<') angle += 1;
      else if (c === '>' && angle > 0 && code[i - 1] !== '=') angle -= 1;
      else if (c === '(' || c === '[') depth += 1;
      else if (c === ')' || c === ']') depth -= 1;
      else if (c === '{' && depth === 0 && angle === 0) return blockAt(code, i) ?? undefined;
      else if (c === '{') depth += 1;
      else if (c === '}') depth -= 1;
      else if (c === ';' && depth === 0 && angle === 0) return undefined;
    }
    return undefined;
  };
  /** The files whose CODE names `needle`, sorted. */
  const naming = (needle, where = () => true) =>
    p336Files.filter((one) => where(one.file) && one.code.includes(needle)).map((one) => one.file).sort();

  const WRITE_FOLDER = 'src/main/machines/write-folder.ts';
  const RUN = 'src/main/machines/remote-run.ts';
  /** The five verbs and the file each lives in (SPEC D14). */
  const VERBS = [
    ['src/main/machines/remote-file.ts', 'putFileOnMachine'],
    ['src/main/machines/remote-entry.ts', 'makeRemoteDir'],
    ['src/main/machines/remote-entry.ts', 'renameRemoteEntry'],
    ['src/main/machines/remote-stage.ts', 'writeIndexOnMachine'],
    ['src/main/machines/remote-commit.ts', 'commitOnMachine']
  ];
  const VERB_FILES = [...new Set(VERBS.map(([file]) => file))];
  /** SPEC D8: the six folder-bound writes, their parameter count and their folder's argument index. */
  const FOLDER_WRITES = { 'file-put': [5, 0], 'dir-new': [3, 0], 'entry-rename': [4, 0], 'git-stage': [5, 2], 'git-unstage': [5, 2], 'git-commit': [6, 3] };
  /** Each folder-bound text's fixed field count, which every refusal it prints must have. */
  const FIELDS = { 'file-put': 3, 'dir-new': 2, 'entry-rename': 2, 'git-stage': 2, 'git-unstage': 2, 'git-commit': 3 };
  const scriptsById = new Map((data.remoteRun?.scripts ?? []).map((row) => [row.id, row]));
  const catalogueById = new Map((d.catalogue ?? []).map((row) => [row.id, row]));

  /**
   * Where `name(` is first called in `body`, counting a call to any local
   * function of `fns` whose own body calls it, one level down. -1 when never.
   */
  const firstCall = (body, name, fns) => {
    const at = [];
    const direct = body.search(new RegExp(`\\b${name}\\s*\\(`));
    if (direct >= 0) at.push(direct);
    for (const [local, inner] of fns) {
      if (local === name || !new RegExp(`\\b${name}\\s*\\(`).test(inner)) continue;
      const via = body.search(new RegExp(`\\b${local}\\s*\\(`));
      if (via >= 0) at.push(via);
    }
    return at.length === 0 ? -1 : Math.min(...at);
  };

  // --- 113. The folder ------------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 113: ${message}`);
    const legacyGate = naming('confirmedWriteRoot');
    if (legacyGate.length > 0) {
      fail(`${legacyGate.join(', ')} still name confirmedWriteRoot. Phase 336 deleted it: every write is bound by writeFolderFor (D13).`);
    }
    const wf = fnsOf(WRITE_FOLDER);
    if (codeOf(WRITE_FOLDER) === null) cantJudge(113, `${WRITE_FOLDER} is not there`);
    else {
      for (const name of ['writeFolderFor', 'writeFolderForPair']) {
        const body = wf.get(name);
        if (body === undefined) {
          fail(`${WRITE_FOLDER} has no ${name}.`);
          continue;
        }
        const confirmAt = firstCall(body, 'assertMachineMayConnect', wf);
        const candidatesAt = Math.min(
          ...['listRemoteProjects', 'pickWriteFolder', 'pickWriteFolderForPair']
            .map((n) => firstCall(body, n, wf))
            .filter((n) => n >= 0)
            .concat([Number.MAX_SAFE_INTEGER])
        );
        if (confirmAt < 0) fail(`${name} never asks assertMachineMayConnect, so opening a project would stand in for confirming the machine (D14 step 2).`);
        else if (!(confirmAt < candidatesAt)) fail(`${name} reads the candidates at ${String(candidatesAt)} before it asks assertMachineMayConnect at ${String(confirmAt)}. The gate comes FIRST (D14 step 2).`);
      }
      const forPair = wf.get('writeFolderForPair') ?? '';
      if (!/\bpickWriteFolderForPair\s*\(/.test(forPair)) fail('writeFolderForPair does not ask pickWriteFolderForPair, so a rename is not bound by the folder that holds BOTH ends (D2).');
      // D3: the candidates are THAT machine's open project rows and nothing else.
      const readers = [...wf].filter(([, body]) => /\blistRemoteProjects\s*\(/.test(body));
      if (readers.length === 0) fail(`${WRITE_FOLDER} never reads listRemoteProjects, so it cannot be choosing among that machine's open projects (D3).`);
      for (const [name, body] of readers) {
        if (!/\.filter\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\.machineId\s*===\s*[\w.]+\s*\)/.test(body)) {
          fail(`${name} reads listRemoteProjects without keeping only the rows whose machineId is this machine's, so a project open on ANOTHER machine would widen this one (D3).`);
        }
      }
      if (/\blistProjects\s*\(/.test(codeOf(WRITE_FOLDER) ?? '')) fail(`${WRITE_FOLDER} reads listProjects, which holds every machine's rows and this Mac's (D3).`);
    }
    // The five verbs reach the folder before they compose or connect.
    for (const [file, verb] of VERBS) {
      const body = bodyNamed(file, verb);
      if (body === undefined) {
        cantJudge(113, `${file} has no ${verb}`);
        continue;
      }
      const folderAt = Math.min(...['writeFolderFor', 'writeFolderForPair'].map((n) => body.search(new RegExp(`\\b${n}\\s*\\(`))).filter((n) => n >= 0).concat([Number.MAX_SAFE_INTEGER]));
      const later = ['readyRemoteContext', 'runFolderWrite', 'readyWriteFolder'].map((n) => [n, body.search(new RegExp(`\\b${n}\\s*\\(`))]);
      if (folderAt === Number.MAX_SAFE_INTEGER) fail(`${verb} in ${file} never asks writeFolderFor, so nothing bounds what it writes (D14).`);
      for (const [n, at] of later) {
        if (at >= 0 && at < folderAt) fail(`${verb} in ${file} calls ${n} at ${String(at)} before it asks writeFolderFor at ${String(folderAt)} (D14).`);
      }
      if (verb === 'renameRemoteEntry' && !/\bwriteFolderForPair\s*\(/.test(body)) {
        fail('renameRemoteEntry does not ask writeFolderForPair, so a rename is not bound by the one folder holding both ends (D2).');
      }
    }
    // DRIVEN: D2's corpus, its expected answers the probe's own.
    for (const row of d.corpus ?? []) {
      if (J(row.got) !== J(row.want)) {
        fail(`pickWriteFolder("${row.target}", ${J(row.projects)}, legacy ${J(row.legacy)}, ${row.mode}) answered ${J(row.got)}${row.threw ? ` (threw ${row.threw})` : ''}; ${row.name} is ${J(row.want)}.`);
      }
    }
    for (const row of d.pairs ?? []) {
      if (J(row.got) !== J(row.want)) fail(`pickWriteFolderForPair, ${row.name}: answered ${J(row.got)}, not ${J(row.want)}.`);
    }
    if ((d.corpus ?? []).length < 20 || (d.pairs ?? []).length < 4) cantJudge(113, `the probe drove ${String((d.corpus ?? []).length)} pick rows and ${String((d.pairs ?? []).length)} pair rows`);
    // DRIVEN: main and the shared rule agree, path for path.
    const agree = d.agree ?? [];
    if (agree.length < 80) cantJudge(113, `the agreement corpus has ${String(agree.length)} rows`);
    for (const row of agree) {
      const where = `folder ${J(row.folder)} target ${J(row.target)}`;
      if (row.sharedFile !== row.mainFile) fail(`relativeInFolder(file) answered ${J(row.sharedFile)} and relativeUnderRoot ${J(row.mainFile)} for ${where}; main and the renderer would disagree about one path.`);
      if (row.sharedFolder !== row.mainFolder) fail(`relativeInFolder(folder) answered ${J(row.sharedFolder)} and rootRelativeCwd ${J(row.mainFolder)} for ${where}.`);
      const pickFile = row.folderNever === true ? false : row.mainFile !== null;
      const pickFolder = row.folderNever === true ? false : row.mainFolder !== null;
      if (row.pickFile !== pickFile || row.pickFolder !== pickFolder) {
        fail(`pickWriteFolder over the one project ${where} chose ${J([row.pickFile, row.pickFolder])} where main's containment says ${J([pickFile, pickFolder])}.`);
      }
    }
  }

  // --- 114. The door --------------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 114: ${message}`);
    const writers = (d.catalogue ?? []).filter((row) => row.mode === 'write');
    const folderIds = writers.filter((row) => row.bound === 'folder').map((row) => row.id);
    const machineIds = writers.filter((row) => row.bound === 'machine').map((row) => row.id);
    if (J(folderIds) !== J(Object.keys(FOLDER_WRITES))) fail(`the catalogue's folder-bound writes are ${J(folderIds)}; they are exactly ${J(Object.keys(FOLDER_WRITES))} (D13).`);
    if (J(machineIds) !== J(['image-put', 'git-clone'])) fail(`the catalogue's machine-bound writes are ${J(machineIds)}; they are exactly image-put and git-clone (D13, D20).`);
    if (writers.length !== folderIds.length + machineIds.length) fail(`a write row carries no bound: ${J(writers.filter((r) => r.bound !== 'folder' && r.bound !== 'machine').map((r) => r.id))}.`);
    for (const row of d.catalogue ?? []) {
      if (row.mode === 'read' && (row.bound !== null || row.hasFolderArg)) fail(`read script ${row.id} carries ${row.bound !== null ? 'a bound' : 'a folderArg'}; only a write has one.`);
      const want = FOLDER_WRITES[row.id];
      if (want !== undefined && (row.params !== want[0] || row.folderArg !== want[1])) {
        fail(`${row.id} declares ${String(row.params)} value(s) with its folder at argument ${String(row.folderArg)}; D8 says ${String(want[0])} with the folder at ${String(want[1])} and the pin last.`);
      }
      if (row.bound === 'machine' && row.hasFolderArg) fail(`${row.id} is machine-bound and carries a folderArg.`);
    }
    // The text of the folder door.
    const runBody = bodyNamed(RUN, 'runFolderWrite');
    if (runBody === undefined) cantJudge(114, `${RUN} has no runFolderWrite`);
    else {
      if (!/\[\s*\.\.\.args\s*,\s*folder\.pin\s*\]/.test(runBody)) fail('runFolderWrite does not hand the door [...args, folder.pin], so the pin is not the LAST positional every folder-bound text reads (D13).');
      if (!/args\s*\[\s*\w+\s*\]\s*!==\s*folder\.path/.test(runBody)) fail("runFolderWrite does not compare the arguments' folder element with folder.path, so a caller could bind one folder and write another (D13).");
    }
    // The brand: declared once, and a WriteFolder made in one file.
    const brandName = /declare\s+const\s+(\w+)\s*:\s*unique\s+symbol/.exec(codeOf(WRITE_FOLDER) ?? '')?.[1] ?? null;
    if (brandName === null) fail(`${WRITE_FOLDER} declares no unique symbol brand, so any object literal is a WriteFolder (D13).`);
    else {
      const elsewhere = naming(brandName, (file) => file !== WRITE_FOLDER);
      if (elsewhere.length > 0) fail(`the brand ${brandName} is named outside ${WRITE_FOLDER}: ${elsewhere.join(', ')}.`);
      if (/\bexport\b[^;\n]*\b(?:declare\s+)?const\s+\w+\s*:\s*unique\s+symbol/.test(codeOf(WRITE_FOLDER) ?? '')) fail('the brand is exported, so any module can make a WriteFolder.');
    }
    const casts = naming('as WriteFolder', (file) => file !== WRITE_FOLDER);
    if (casts.length > 0) fail(`a WriteFolder is made by a cast outside ${WRITE_FOLDER}: ${casts.join(', ')}.`);
    // DRIVEN: the doors over a context no machine answers, so a refusal that
    // falls through its own check lands on the link gate (the control).
    const doors = d.doors ?? {};
    const s = d.sentences ?? {};
    const control = doors.control ?? {};
    if (control.threw !== true || control.message === '') cantJudge(114, `the control write through the machine door read ${J(control)}`);
    else {
      for (const one of doors.folderThroughMachineDoor ?? []) {
        if (!one.threw || one.message === control.message || one.message !== s.FOLDER_SCRIPT_THROUGH_MACHINE_DOOR) {
          fail(`runRemoteWrite was handed folder-bound ${one.id} and ${one.threw ? `refused with ${J(one.message.slice(0, 120))}` : 'did not refuse'}; it refuses before anything is composed with FOLDER_SCRIPT_THROUGH_MACHINE_DOOR (D13).`);
        }
      }
      for (const one of doors.folderThroughMachineDoorShort ?? []) {
        if (!one.threw || one.message === control.message) fail(`runRemoteWrite was handed folder-bound ${one.id} without its pin and reached the link gate; it is refused at the door.`);
      }
      if ((doors.folderThroughMachineDoor ?? []).length !== 6) cantJudge(114, `the machine door was driven with ${String((doors.folderThroughMachineDoor ?? []).length)} folder-bound ids`);
      for (const one of doors.machineThroughFolderDoor ?? []) {
        if (!one.threw || one.message === control.message || one.message !== s.MACHINE_SCRIPT_THROUGH_FOLDER_DOOR) {
          fail(`runFolderWrite was handed machine-bound ${one.id} and ${one.threw ? `refused with ${J(one.message.slice(0, 120))}` : 'did not refuse'}; it refuses with MACHINE_SCRIPT_THROUGH_FOLDER_DOOR.`);
        }
      }
      for (const one of doors.mismatchedFolder ?? []) {
        if (!one.threw || one.message === control.message) fail(`runFolderWrite was handed ${one.id} with a folder argument that is not the folder it was given, and it reached the link gate rather than refusing (D13).`);
      }
      for (const one of doors.folderControl ?? []) {
        if (one.message !== control.message) {
          fail(`runFolderWrite over ${one.id} with its own folder answered ${J(one.message.slice(0, 160))}, not the link gate's sentence. With the pin appended the count is right and nothing else refuses, so anything else is the pin missing or a door that refuses its own folder.`);
        }
      }
    }
  }

  // --- 115, 116, 117: the far texts, read -----------------------------------
  const textOf = (id) => String(scriptsById.get(id)?.text ?? '');
  const lines = (id) => textOf(id).split('\n');
  /** Lines that write: a mutating program, a redirection into the staged name, or git doing its write. */
  const WRITES = /(?:^|[\s;(|&])(?:mv|mkdir|rm|chmod|cp|ln|touch)\s|>\s*"\$t"|\bgit\s+(?:add|restore|rm|commit)\b/;
  const markerFields = (line) => {
    const m = /__TORTIE_RUN__(.*?)__TORTIE_RUN__/.exec(line);
    return m === null ? null : m[1].split(' ').length;
  };
  {
    const fail = (message) => failures.push(`condition 115: ${message}`);
    // folder-pin: one value, GNU first.
    const pin = catalogueById.get('folder-pin');
    const pinText = textOf('folder-pin');
    if (pin === undefined) fail('the catalogue holds no folder-pin read (D6).');
    else {
      if (pin.mode !== 'read' || pin.params !== 1) fail(`folder-pin is a ${pin.mode} taking ${String(pin.params)} value(s); it is a read of ONE folder.`);
      const gnu = pinText.indexOf("stat -c '%d:%i'");
      const bsd = pinText.indexOf("stat -f '%d:%i'");
      if (gnu < 0 || bsd < 0 || !(gnu < bsd)) fail(`folder-pin names GNU stat -c at ${String(gnu)} and BSD stat -f at ${String(bsd)}; GNU comes first, so a Linux machine never puts a usage banner into the answer (M3).`);
      // The FOLDER is read GNU first too, not only the dialect probe: the first
      // line that stats "$d/." (or "$1/.") is the GNU spelling.
      const folderReads = pinText.split('\n').filter((l) => /"\$(?:d|1)\/\."/.test(l));
      if (folderReads.length === 0 || !/stat -c '%d:%i'/.test(folderReads[0])) {
        fail(`folder-pin reads the folder first with ${J((folderReads[0] ?? 'nothing').trim())}; the GNU spelling comes first (M3).`);
      }
      const multi = pinText.split('\n').filter((l) => (markerFields(l) ?? 1) !== 1);
      if (multi.length > 0) fail(`folder-pin prints more than one value: ${J(multi[0])}. It prints the pair or none.`);
      if (!/"\$d\/\."|"\$1\/\."/.test(pinText)) fail('folder-pin does not read the folder THROUGH itself ("$1/."), so a pin and the prelude\'s first step would not agree.');
    }
    for (const [id, [params, folderArg]] of Object.entries(FOLDER_WRITES)) {
      const text = textOf(id);
      if (text === '') {
        fail(`${id} has no text to read.`);
        continue;
      }
      const N = folderArg + 1;
      const all = lines(id);
      const cdRe = new RegExp(`cd -P (?:-- )?"\\$${String(N)}"`);
      const cds = all.map((l, i) => (cdRe.test(l) ? i : -1)).filter((i) => i >= 0);
      const walkAt = all.findIndex((l) => /^lr="/.test(l.trim()));
      const writeAt = all.findIndex((l) => WRITES.test(l));
      const pinCompare = new RegExp(`"\\$wx"\\s*!=\\s*"\\$${String(params)}"`);
      if (cds.length === 0 || !/notsame/.test(text) || !/offlimits/.test(text) || !/nohome/.test(text) || !pinCompare.test(text)) {
        fail(`${id} does not carry the folder check: it must enter its folder with cd -P -- "$${String(N)}" and compare the folder's identity with its LAST positional "$${String(params)}", answering notsame, offlimits, nohome and protected (D9).`);
        continue;
      }
      const lastCd = Math.max(...cds);
      if (walkAt >= 0 && !(lastCd < walkAt)) fail(`${id} runs its link walk at line ${String(walkAt + 1)} before the folder check's cd at line ${String(lastCd + 1)}; the check stands above the walk (D8).`);
      if (writeAt >= 0 && !(lastCd < writeAt)) fail(`${id} writes at line ${String(writeAt + 1)} before the folder check at line ${String(lastCd + 1)}.`);
      // §Attack G2: from the cd on, the folder is "." and its path is never read again.
      const ref = new RegExp(`\\$\\{?${String(N)}\\b`);
      const reread = all.slice(lastCd + 1).find((l) => ref.test(l));
      if (reread !== undefined) {
        fail(`${id} reads its folder's path "$${String(N)}" again below the cd -P that checked it, on the line ${J(reread.trim())}. Every line below the check reaches the folder through the anchored ".", or a link swapped in during the window lands the write outside (§Attack G2, M9).`);
      }
      // The compare is against the LAST positional, and against nothing else.
      const otherPins = [...text.matchAll(/"\$wx"\s*!?=\s*"\$(\d)"/g)].map((m) => Number(m[1])).filter((n) => n !== params);
      if (otherPins.length > 0) fail(`${id} compares the folder's identity with $${String(otherPins[0])}; the pin is its last positional, $${String(params)} (D8).`);
      // The legacy branch is keyed on the same positional.
      if (!new RegExp(`\\[ "\\$${String(params)}" = - \\]`).test(text)) fail(`${id} does not skip the folder check for a legacy root on [ "$${String(params)}" = - ] (D16).`);
      // Every refusal prints the script's own field count.
      const bad = all.filter((l) => /__TORTIE_RUN__/.test(l)).filter((l) => markerFields(l) !== FIELDS[id]);
      if (bad.length > 0) fail(`${id} prints ${J(bad[0].trim().slice(0, 140))}, which is not its ${String(FIELDS[id])} fields; a parser reading a fixed count would read a refusal as something else.`);
    }
    // Main reads notsame as folderChanged, and no verb stores a pin.
    for (const file of VERB_FILES) {
      const code = codeOf(file) ?? '';
      const compares = [...code.matchAll(/===\s*'notsame'/g)];
      if (compares.length === 0) fail(`${file} never reads the far word notsame, so a swapped folder would read as some other outcome.`);
      for (const m of compares) {
        const next = /'([A-Za-z]+)'/.exec(code.slice(m.index + m[0].length, m.index + m[0].length + 400))?.[1] ?? null;
        if (next !== 'folderChanged') fail(`${file} maps notsame to ${J(next)}; it is folderChanged, never outsideRoot or moved (D11).`);
      }
      for (const name of ['setRemoteFolderPin', 'pinOpenedFolder']) {
        if (new RegExp(`\\b${name}\\s*\\(`).test(code)) fail(`${file} calls ${name}; a write never stores a pin, so notsame can never adopt a swapped folder (D6). Only readyWriteFolder's first read and a hand open do.`);
      }
    }
  }
  {
    const fail = (message) => failures.push(`condition 116: ${message}`);
    for (const row of d.neverRows ?? []) {
      if (row.got !== row.want) fail(`neverWriteFolder(${J(row.path)}) answered ${J(row.got)}; D4's table says ${J(row.want)}.`);
    }
    if ((d.neverRows ?? []).length < 25) cantJudge(116, `the probe drove ${String((d.neverRows ?? []).length)} never-list rows`);
    for (const id of Object.keys(FOLDER_WRITES)) {
      const text = textOf(id);
      if (text === '') continue;
      if (!/case "\$HOME" in \/\*\) ;; \*\)[^\n]*nohome/.test(text)) fail(`${id} does not refuse an empty or relative $HOME with nohome before it resolves anything (D9, M1 row 17).`);
      if (!/"\$HOME\/\."/.test(text) || !/if \[ -z "\$wh" \]; then[^\n]*nohome/.test(text)) fail(`${id} does not read the home's identity through "$HOME/." and answer nohome when it cannot.`);
      // Phase 336.1 (his ruling of 2026-10-05, "Yes, fix it now"): the home
      // ITSELF, at the walk's first step, and nothing deeper. A home's direct
      // child is written like any other opened project, so a line that still
      // refuses it ("-le 1", the Phase 336 depth) is red here too: it is the
      // greyed-out ~/dev he reported.
      if (!/"\$wx" = "\$wh" \] && \[ "\$wn" = 0 \]; then[^\n]*offlimits/.test(text)) fail(`${id} does not refuse the home itself BY IDENTITY ("$wx" = "$wh" at the walk's first step, "$wn" = 0), so a home typed in another case would pass (§Attack G1).`);
      if (/"\$wx" = "\$wh" \] && \[ "\$wn" -le [1-9]/.test(text)) fail(`${id} still refuses a folder directly inside the home ("$wx" = "$wh" past the first step), which greys out a project like ~/dev that Phase 336.1 made writable.`);
      if (!/"\$wn" = 1 \]; then[^\n]*offlimits/.test(text.split('done').slice(1).join('done'))) fail(`${id} does not refuse a folder that IS / once its walk reaches the top (the walk stopped one step after it began, "$wn" = 1).`);
      if (/"\$wn" -le [1-9][^\n]*offlimits/.test(text.split('done').slice(1).join('done'))) fail(`${id} refuses by depth once its walk reaches the top ("$wn" -le N), which refuses folders below / that do not hold the home.`);
      if (!/wd="\$HOME\/\.\."/.test(text)) fail(`${id} never walks up from the home, so a folder that HOLDS the home would pass (D5).`);
      if (/\bpwd\b|\$PWD/.test(text)) fail(`${id} reads pwd; a path TEXT comparison is not portable between bash and dash, which is §Attack G1 (compare <dev>:<ino>).`);
      const legacyAt = text.search(/if \[ "\$\d" = - \]; then/);
      const homeAt = text.indexOf('case "$HOME"');
      const elseAt = text.indexOf('\nelse\n', legacyAt);
      if (!(legacyAt >= 0 && elseAt > legacyAt && homeAt > elseAt)) fail(`${id} applies the home rules to a legacy root (pin -); D16 keeps today's bound for it.`);
    }
  }
  {
    const fail = (message) => failures.push(`condition 117: ${message}`);
    for (const row of d.foldRows ?? []) {
      if (row.reserved !== row.want) fail(`foldReservedSegment(${J(row.segment)}) is ${J(row.folded)}; it ${row.want ? 'folds to .git or .ssh' : 'is not reserved'} (§Attack M5).`);
    }
    for (const row of d.protectedRows ?? []) {
      if (row.got !== row.want) fail(`isProtectedRemotePath(${J(row.rel)}) answered ${J(row.got)}, not ${J(row.want)}.`);
    }
    if ((d.foldRows ?? []).length < 20) cantJudge(117, `the probe drove ${String((d.foldRows ?? []).length)} fold rows`);
    // Main asks before it composes, for every path a verb names.
    for (const [file, verb] of VERBS) {
      const body = bodyNamed(file, verb);
      if (body === undefined) continue;
      const askAt = Math.min(...['namesProtected', 'isProtectedRemotePath'].map((n) => body.search(new RegExp(`\\b${n}\\s*\\(`))).filter((n) => n >= 0).concat([Number.MAX_SAFE_INTEGER]));
      const sendAt = body.search(/\brunFolderWrite\s*\(/);
      if (askAt === Number.MAX_SAFE_INTEGER) fail(`${verb} in ${file} never asks isProtectedRemotePath, so a .GIT or .ßh path would be composed (D10, D14 step 4).`);
      else if (sendAt >= 0 && askAt > sendAt) fail(`${verb} asks about reserved names at ${String(askAt)} after it sends at ${String(sendAt)}.`);
      if (verb === 'renameRemoteEntry') {
        const named = /\bnamesProtected\s*\([^,]+,\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '';
        const viaHelper = named.split(',').filter((s2) => s2.trim() !== '').length;
        const direct = (body.match(/\bisProtectedRemotePath\s*\(/g) ?? []).length;
        if (viaHelper < 2 && direct < 2) fail('renameRemoteEntry asks about one end of the rename only; a rename INTO .SSH/ is a write into it (D10).');
      }
      if (verb === 'writeIndexOnMachine' && !/\.some\(\s*\(?\s*\w+\s*\)?\s*=>\s*isProtectedRemotePath\(/.test(body)) {
        fail('writeIndexOnMachine does not ask about every staged path (D10).');
      }
    }
    // The far side: the folder by identity, the relative parts by the bracket backstop, no exit 1.
    for (const id of Object.keys(FOLDER_WRITES)) {
      const text = textOf(id);
      if (text === '') continue;
      if (!/"\$wd\/\.\.\/\.git\/\."/.test(text) || !/"\$wd\/\.\.\/\.ssh\/\."/.test(text) || !/"\$wx" = "\$wg" \] \|\| \[ "\$wx" = "\$ws" \]/.test(text)) {
        fail(`${id} does not refuse a folder that IS, or sits inside, a .git or .ssh BY IDENTITY, so a project at .ßh/keys (which APFS folds to .ssh) would pass (§Attack G3).`);
      }
      if (/\bexit 1\b/.test(text)) fail(`${id} names exit 1. Every far refusal prints its word inside the markers and exits 0, or main reads it as "may have been made" (D12, fault 3).`);
      const guarded = [...text.matchAll(/case "\$(\w+)" in ([^)]*)\)[^\n]*protected/g)].filter((m) => /\.\[Gg\]\[Ii\]\[Tt\]/.test(m[2]) && /\.\[Ss\]\[Ss\]\[Hh\]/.test(m[2])).map((m) => m[1]);
      const want = { 'file-put': ['2'], 'dir-new': ['2'], 'entry-rename': ['2', '3'], 'git-stage': ['4', 'p'], 'git-unstage': ['4', 'p'], 'git-commit': ['5'] }[id];
      const missing = want.filter((v) => !guarded.includes(v));
      if (missing.length > 0) fail(`${id} has no ASCII bracket backstop for .git and .ssh on $${missing.join(', $')} (D10${id === 'file-put' ? '; file-put gains the guard it lacked, fault 2' : ''}).`);
    }
  }

  // --- 115, 116, 117: the far texts, DRIVEN under both shells ---------------
  {
    const texts = {
      marker: data.remoteRun?.marker ?? '__TORTIE_RUN__',
      scripts: (data.remoteRun?.scripts ?? []).map((row) => {
        const cat = catalogueById.get(row.id);
        return { id: row.id, mode: row.mode, params: row.params, text: row.text, folderPositional: cat && cat.folderArg !== null ? cat.folderArg + 1 : null };
      })
    };
    let driven = null;
    try {
      // M8's 29 shapes through file-put and git-stage, one path verb and one
      // git verb, because the six share ONE prelude builder and 115 reads every
      // text for it; the swap arms (h1, h2, m9) still run all six.
      // `npm run probe:p336:script` runs M8 through all six.
      driven = await runP336Arms({ texts, only: ['pin', 'm8', 'h1', 'h2', 'h3', 'h4', 'h8', 'm9', 'legacy'], windowSeconds: 0.5, m8Scripts: ['file-put', 'git-stage'] });
    } catch (err) {
      failures.push(`condition 115: the far arms threw: ${err instanceof Error ? err.message : String(err)}`);
    }
    if (driven !== null) {
      for (const problem of driven.problems) {
        failures.push(`condition ${String(ownerOfP336Problem(problem))}: driven under /bin/sh and /bin/dash: ${problem}`);
      }
      if (driven.rows.length < 120) cantJudge(115, `the far arms ran ${String(driven.rows.length)} rows`);
      if (driven.scratchGone === false) failures.push('condition 115: the far arms left their scratch tree behind.');
      process.stdout.write(
        `\nthe far half, driven: ${String(driven.rows.length)} rows over the shipping texts under /bin/sh and /bin/dash, ` +
          `${String(driven.rows.filter((r) => r.ok).length)} holding, the shells agreeing on every one; ` +
          `${String(driven.residual.length)} stated residual(s) printed by probe:p336:script.\n`
      );
    }
  }

  // --- 118. The open pins ---------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 118: ${message}`);
    const core = bodyNamed('src/main/sessions/core.ts', 'addRemoteProjectAdmitted');
    if (core === undefined) cantJudge(118, 'core.ts has no addRemoteProjectAdmitted');
    else {
      const upsertAt = core.search(/\bupsertRemoteProject\s*\(/);
      const pinAt = core.search(/\bawait\s+pinOpenedFolder\s*\(/);
      if (pinAt < 0) fail('addRemoteProjectAdmitted does not await pinOpenedFolder, so a folder opened by hand is never pinned (D6).');
      else if (!(upsertAt >= 0 && upsertAt < pinAt)) fail(`addRemoteProjectAdmitted pins at ${String(pinAt)} before the row is stored at ${String(upsertAt)}.`);
    }
    const wf = fnsOf(WRITE_FOLDER);
    const pinOpen = wf.get('pinOpenedFolder');
    if (pinOpen === undefined) cantJudge(118, `${WRITE_FOLDER} has no pinOpenedFolder`);
    else {
      const trimmed = pinOpen.trim();
      const catchAt = trimmed.search(/\}\s*catch\s*(?:\([^)]*\))?\s*\{/);
      const catchBody = catchAt < 0 ? '' : trimmed.slice(catchAt);
      if (!trimmed.startsWith('try') || catchAt < 0 || /\bthrow\b/.test(catchBody)) {
        fail('pinOpenedFolder is not one try whose catch keeps quiet, so a failed pin read could fail the open (D6: a failed pin read never fails the open).');
      }
    }
    const ready = wf.get('readyWriteFolder');
    if (ready === undefined) cantJudge(118, `${WRITE_FOLDER} has no readyWriteFolder`);
    else {
      const readAt = ready.search(/\bremoteFolderPin\s*\(/);
      const askAt = ready.search(/\brunRemoteRead\s*\(/);
      const between = readAt >= 0 && askAt > readAt ? ready.slice(readAt, askAt) : '';
      if (readAt < 0 || askAt < 0 || !/\breturn\b/.test(between)) {
        fail('readyWriteFolder does not return a stored pin before it reads folder-pin, so a write would re-pin over a stored pin and adopt a swapped folder (D6).');
      }
      const storeAt = ready.search(/\bsetRemoteFolderPin\s*\(/);
      if (storeAt >= 0 && !(storeAt > askAt && /===\s*null\)\s*return/.test(ready.slice(askAt, storeAt)))) {
        fail('readyWriteFolder stores a pin without first refusing an answer that is not an identity (none answers folderChanged and stores nothing).');
      }
    }
    for (const [file, name] of [
      ['src/main/machines/remote-rehome.ts', 'rehomeRemoteSessions'],
      ['src/main/sessions/core.ts', 'openTabsForRemoteCreate'],
      ['src/main/sessions/core.ts', 'releaseFoldersAfterFailedRemoteCreate']
    ]) {
      const located = p336Files.filter((one) => bodyNamed(one.file, name) !== undefined).map((one) => one.file);
      if (located.length === 0) cantJudge(118, `no file under src/ holds ${name} (looked first in ${file})`);
      for (const f of located) {
        const body = bodyNamed(f, name);
        if (body === undefined) continue;
        if (/\b(?:pinOpenedFolder|setRemoteFolderPin|remoteFolderPin)\s*\(/.test(body)) fail(`${name} in ${f} names a pin function; only a hand open pins (D6).`);
      }
    }
  }

  // --- 119. The local readers -----------------------------------------------
  {
    const fail = (message) => failures.push(`condition 119: ${message}`);
    const rows = d.filterRows;
    if (!Array.isArray(rows)) cantJudge(119, 'localRootsOf did not run');
    else if (J(rows) !== J(['/Users/me/local-a', '/Users/me/local-b'])) fail(`localRootsOf kept ${J(rows)}; it keeps the rows with no machine and the word local, and drops every other, an empty one included.`);
    const g = d.guarded ?? {};
    if (g.remoteRow === undefined) cantJudge(119, 'writeGuarded was not driven');
    else {
      if (g.remoteRow.outcome !== 'refused' || g.remoteRow.why !== 'projectClosed' || g.remoteRow.after !== 'before\n') {
        fail(`the SHIPPING writeGuarded, with a remote project row naming a folder on this Mac, answered ${J(g.remoteRow)}; it is refused projectClosed with the file unchanged (fault 5).`);
      }
      if (g.localRow?.outcome !== 'wrote' || g.localRow?.after !== 'LOCAL ROW\n') fail(`the same folder as a LOCAL row answered ${J(g.localRow)}; it writes, or the refusal above proves nothing.`);
    }
    const roots = codeOf('src/main/fs/project-roots.ts') ?? '';
    if (!/\bmachineId\b/.test(fnsOf('src/main/fs/project-roots.ts').get('localRootsOf') ?? '')) fail('localRootsOf does not read a row\'s machineId.');
    if (!/\blocalRootsOf\s*\(/.test(fnsOf('src/main/fs/project-roots.ts').get('localProjectRoots') ?? '')) fail('localProjectRoots does not filter through localRootsOf.');
    void roots;
    for (const [file, name] of [
      ['src/main/fs/ipc.ts', 'defaultFileOpsDeps'],
      ['src/main/fs/ipc.ts', 'defaultDragOutDeps'],
      ['src/main/fs/open-with.ts', 'defaultOpenWithDeps'],
      ['src/main/baselines/ipc.ts', 'baselineStore']
    ]) {
      const code = codeOf(file);
      if (code === null) {
        cantJudge(119, `${file} is not there`);
        continue;
      }
      const at = code.search(new RegExp(`\\b(?:const|let|function)\\s+${name}\\b`));
      const open = at < 0 ? -1 : code.indexOf('{', at);
      const body = open < 0 ? null : blockAt(code, open);
      if (body === null) fail(`${file} has no ${name} to read.`);
      else if (!/\blocalProjectRoots\s*\(/.test(body)) fail(`${name} in ${file} does not take its roots from localProjectRoots, so a remote project row widens a reader on this Mac (fault 5, D15).`);
    }
    // ONE NAMED EXCEPTION, and it must still match or the list has rotted. The
    // overview fold's `openProjectPaths` in the session core asks whether a
    // SESSION's project is still open, for the fold's own "project-closed"
    // skip (src/main/overview/fold/scheduler.ts). It reads no file on this Mac
    // and admits nothing, and a remote session's fold is keyed by its remote
    // project's path, so it keeps every machine's rows on purpose.
    const EXCEPTED = [{ file: 'src/main/sessions/core.ts', near: 'openProjectPaths' }];
    const exceptedHits = new Map(EXCEPTED.map((one) => [one.file, 0]));
    const mappers = [];
    for (const one of p336Files.filter((f) => f.file.startsWith('src/main/'))) {
      for (const m of one.code.matchAll(/\blistProjects\(\)\s*\)?\s*\.map\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\1\.path\b/g)) {
        const ex = EXCEPTED.find((e) => e.file === one.file && one.code.slice(Math.max(0, m.index - 200), m.index).includes(e.near));
        if (ex !== undefined) exceptedHits.set(ex.file, (exceptedHits.get(ex.file) ?? 0) + 1);
        else mappers.push(one.file);
      }
    }
    if (mappers.length > 0) fail(`${[...new Set(mappers)].join(', ')} map listProjects() to paths, which holds every machine's rows; the local readers take localProjectRoots (D15).`);
    for (const [file, hits] of exceptedHits) {
      if (hits !== 1) fail(`the named exception in ${file} (the fold's openProjectPaths) matched ${String(hits)} time(s); it matches once, or it has rotted and is removed from this list.`);
    }
  }

  // --- 120. Nothing he confirmed moves, and no door asks him ----------------
  {
    const fail = (message) => failures.push(`condition 120: ${message}`);
    const appended = /const APPENDED_KEYS[^=]*=\s*\[([^\]]*)\]/.exec(codeOf('src/main/machines/confirm.ts') ?? '')?.[1] ?? null;
    const keys = appended === null ? null : [...appended.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    if (J(keys) !== J(['acceptedTmuxVersion', 'writeRoot'])) fail(`APPENDED_KEYS reads ${J(keys)}; it is exactly acceptedTmuxVersion then writeRoot, or a row carrying a write root hashes differently and every such machine is asked again (D22).`);
    const ROW_KEYS = ['id', 'label', 'color', 'host', 'user', 'port', 'remoteTmuxPath', 'acceptedTmuxVersion', 'writeRoot'];
    if (J(d.machineRowKeys) !== J(ROW_KEYS)) fail(`MACHINE_ROW_KEYS reads ${J(d.machineRowKeys)}; Phase 336 adds no key to a machine row (D22).`);
    // Taken at the parent, 2867bc39, from this gate's own probe (build/p336/SPEC.md M2).
    const PINNED = {
      none: 'dbd8aa39c1dd0154b556593a2a4ef56e2471afd575d98f3f8431abe20c445d46',
      gdc: 'f09ddd90382dc9e6f52326f9b4938c00a37031e6c96f2f757573ca18af6d9e66',
      code: '4273b4f1c49df5b60c90c86f2a63d019581ca64cdaa3aa4da88526532044e3db'
    };
    for (const [which, want] of Object.entries(PINNED)) {
      if ((d.hashes ?? {})[which] !== want) fail(`the base row ${which === 'none' ? 'with no writeRoot' : `with writeRoot ${which === 'gdc' ? '/Users/gdc' : '/Users/gdc/code'}`} hashes to ${String((d.hashes ?? {})[which])}; at the parent it hashed to ${want}, and a moved hash un-confirms every such machine.`);
    }
    for (const channel of ['machines:writeSheet', 'machines:allowWrites']) {
      const named = naming(channel);
      if (named.length > 0) fail(`${channel} is still named in ${named.join(', ')}; Phase 336 removed it (D17).`);
    }
    for (const word of ['BTN_ALLOW_WRITES', 'Let Tortie save files here']) {
      const named = naming(word, (file) => file.startsWith('src/renderer/'));
      if (named.length > 0) fail(`${J(word)} is still named in ${named.join(', ')}; the Saving files block is gone (D1).`);
    }
    const drawn = d.drawn ?? [];
    if (drawn.length < 50) cantJudge(120, `the probe drew ${String(drawn.length)} sentence(s) from the copy modules`);
    const sends = drawn.filter((one) => /Settings|then Machines/.test(one.text));
    for (const one of sends.slice(0, 6)) fail(`${one.module}'s ${one.name} draws ${J(one.text.slice(0, 160))}; no write sentence sends him to Settings any more (his ruling, §10).`);
    // PHASE 336'S FIX ROUND. A sentence that names a GRANT is false after this
    // phase whether or not it names Settings: the open sheet and Home's row
    // said "Tortie writes there only where you have let it save", and the
    // commit's outside sentence "the folder Tortie was given permission to
    // write in", and the scan above read neither. project-tab.ts is now among
    // the modules the probe calls, and these phrases are asked of every one.
    //
    // HIS RULED ROUND widened the phrases by four that name the same grant
    // (`let Tortie write`, `allowed Tortie to save`, `permission to write`,
    // `writes there only where`), each read over the whole tree's text first
    // and matching nothing there.
    const GRANT =
      /let it save|let Tortie (?:save|write)|given permission|you have let|where you let|allow(?:ed|s)? Tortie to (?:save|write)|permission to (?:save|write)|writes? there only where/i;
    if (!drawn.some((one) => one.module === 'src/renderer/machines/project-tab.ts')) cantJudge(120, 'the probe drew nothing from src/renderer/machines/project-tab.ts');
    const grants = drawn.filter((one) => GRANT.test(one.text));
    for (const one of grants.slice(0, 6)) fail(`${one.module}'s ${one.name} draws ${J(one.text.slice(0, 160))}; nothing is granted any more, so no sentence may say Tortie writes where somebody let it (his ruling, research 138 section 9).`);
    // HIS RULED ROUND (2026-10-05, "Narrow tool fix, then land"). The scan
    // above reads what the probe DREW by calling the copy modules' exports, and
    // a component that writes its sentence as a literal draws nothing the probe
    // can call: the reverify put the parent's own caption back at
    // src/renderer/app/RemoteProjectModal.tsx:255 as JSX text and this
    // condition stayed green. So every production source under src/ is also
    // read with the TypeScript parser (textRunsOf), and every piece of TEXT in
    // it is asked the same question, after a `+` chain, a template and a JSX
    // element's children are each joined into one run and white space folded.
    // The scan is proved on its own fixtures first, and a misread fixture means
    // the tree's answer cannot be judged.
    const misread = GRANT_SCAN_FIXTURES.filter((one) => textRunsMatching([{ file: one.file, text: one.source }], GRANT).length > 0 !== one.hit);
    for (const one of misread) cantJudge(120, `the literal scan misread its own fixture (${one.what}): it ${one.hit ? 'found nothing' : 'found a grant'}`);
    if (p336Files.length < 1000) cantJudge(120, `the literal scan read ${String(p336Files.length)} production source(s) under src/`);
    if (misread.length === 0) {
      const literal = textRunsMatching(p336Files, GRANT);
      for (const one of literal.slice(0, 6)) fail(`${one.file}:${String(one.line)} writes ${J(one.text.trim().slice(0, 160))} as text; nothing is granted any more, so no sentence a surface draws may say Tortie writes where somebody let it, whether it is composed in a copy module or typed into a component (his ruling, research 138 section 9).`);
      if (literal.length > 6) fail(`and ${String(literal.length - 6)} more run(s) of text name a grant.`);
    }
  }

  // --- 121. A changed machine -----------------------------------------------
  {
    const fail = (message) => failures.push(`condition 121: ${message}`);
    const v = d.views ?? {};
    if (v.confirmed === undefined) cantJudge(121, 'machineStateViewOf was not driven');
    else {
      if (v.confirmed.savesInProjects !== true) fail(`a confirmed row's view reads savesInProjects ${J(v.confirmed.savesInProjects)}; it is true.`);
      for (const which of ['changed', 'never', 'changedWithRoot']) {
        if (v[which]?.savesInProjects !== false) fail(`a ${which} row's view reads savesInProjects ${J(v[which]?.savesInProjects)}; a machine whose details changed, or nobody confirmed, saves nothing until it is confirmed again (D21).`);
      }
      if (v.changedWithRoot?.writeRoot !== null) fail('a changed row still reports its write root.');
      if (v.confirmedWithRoot?.savesInProjects !== true || v.confirmedWithRoot?.writeRoot !== '/srv/legacy') fail(`a confirmed row with a legacy root reads ${J(v.confirmedWithRoot)}; it saves in its projects and under its root (D16).`);
    }
  }

  process.stdout.write(
    '\nthe folder bound holds: one shared rule chooses the folder (a legacy root first, then the deepest open ' +
      'project, never a home or a reserved folder), six writes cross one typed door that appends the pin, every ' +
      'far text checks the folder by identity in the same call and writes through the anchored ".", the local ' +
      'readers take local rows only, no machine hash moved, and no door asks him anything.\n'
  );
}

// ---------------------------------------------------------------------------
// 125 to 139. PHASE 340. Adding a machine in three steps: Tortie finds tmux by
// itself, one Add press confirms and prepares, and the row says one thing and
// offers one next step (build/p340/SPEC.md §9.1). Numbered from 125 because
// Phase 337, building at the same time, holds 122 to 124 in this file; the
// phase that lands second keeps its numbers and the two blocks are merged.
// ---------------------------------------------------------------------------
//
// His words, re-adding his Mac Pro: "when we connect to the machine we should
// make it automatically look for [tmux] on that machine", and "it should be
// much simpler". So the visible test's far command became a check that asks
// the machine's login shell, the PATH a command gets and a compiled list of
// install folders, and runs a program's `-V` only when it is the ONE program
// his own shell would run by that name (D2, D5 as revised). What these fifteen
// conditions hold is everything that sentence could quietly stop meaning:
//
//   125  the check's text and the one way it reaches ssh
//   126  the login read, captured and never printed
//   127  the check DRIVEN over eighteen fixtures under
//        /bin/sh, /bin/dash and /bin/ksh, every "not run" read from a log
//   128  two spawn sites and one BatchMode=no, as before
//   129  a missing ssh and an ssh that would not start are two classes
//   130  the Add press binds the version the sheet bound, and only an
//        unmeasured one, DRIVEN through the shipping runner over a fake ssh
//   131  nothing he confirmed moves
//   132  refusal 8 in the renderer: nothing starts from an effect or a push
//   133  ONE chain of a confirmation into a prepare, the Add press
//   134  the ⋯ menu is native and holds D20's rows
//   135  Open a folder on it… asks the confirmation first and starts nothing
//   136  the row's two facts are memory and go with the machine
//   137  the strict reader: exactly one block, or `unknown`
//   138  the visible test names Tortie's key as the carriage does (D27)
//   139  Ready means answering (D11 as revised)
//
// THE DRIVEN HALF starts build/p340/far-check.mts under the pinned tsx, which
// hands the SHIPPING check to /bin/sh, /bin/dash and /bin/ksh inside /bin/zsh
// over trees under one mkdtemp in /private/tmp removed in a `finally`, every
// shell with an environment built from nothing (scratch HOME and ZDOTDIR,
// HISTFILE=/dev/null, no TERM_SESSION_ID), and drives the shipping
// `startMachineTest` over a FAKE ssh it proves `resolveSsh` answers before
// anything starts, at a host under `.invalid`. No ssh, no tmux, no Electron.
//
// WHAT THIS GATE DOES NOT OWN, named so a later round does not believe it
// does. Each needs the machines store, the confirm record or a mocked node-pty,
// which a plain node cannot hold, so the vitest file beside it owns it:
//
//   node-pty throwing `posix_spawnp failed.` and EACCES, both runners      129  p340-client-split
//   an add naming a measured version as accepted writes nothing            130  p340-add-version
//   machineKeyPairPresent deciding the key on the visible test             138  p340-test-identity
//   the renderer's chained actions over a fake bridge                      133  p340-add-steps
//
// Each failure line begins `condition 1NN:`, so `ablation:p340` reads the
// owner off the line.
{
  const d = data.phase340 ?? {};
  const J = (v) => JSON.stringify(v);
  const cantJudge = (which, what) =>
    failures.push(`condition ${which}: cannot be judged: ${what}. A missing module is a failure and never a skip.`);
  for (const why of Object.values(d.loadErrors ?? {})) {
    failures.push(`condition 125 to 139: Phase 340 cannot be judged: ${String(why)}.`);
  }

  const p340Files = productionSources();
  const textOf = (file) => p340Files.find((one) => one.file === file)?.text ?? null;
  const codeOf = (file) => p340Files.find((one) => one.file === file)?.code ?? null;
  /** One production source parsed with the TypeScript parser, or null. */
  const astOf = (file) => {
    const text = textOf(file);
    if (text === null) return null;
    return ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  };
  const visit = (node, fn) => {
    fn(node);
    ts.forEachChild(node, (child) => visit(child, fn));
  };
  /** The called name: `f(` is f, `a.b.f(` is f. */
  const calleeName = (call) => {
    const e = call.expression;
    if (ts.isIdentifier(e)) return e.text;
    if (ts.isPropertyAccessExpression(e)) return e.name.text;
    return null;
  };
  const ancestorsOf = (node) => {
    const out = [];
    for (let p = node.parent; p !== undefined; p = p.parent) out.push(p);
    return out;
  };
  /** The name a function-like node is known by, or null. */
  const fnName = (node) => {
    if ((ts.isFunctionDeclaration(node) || ts.isMethodDeclaration(node)) && node.name !== undefined) return node.name.getText();
    if ((ts.isArrowFunction(node) || ts.isFunctionExpression(node)) && node.parent !== undefined) {
      const p = node.parent;
      if (ts.isVariableDeclaration(p) || ts.isPropertyAssignment(p)) return p.name.getText();
    }
    return null;
  };
  const isFunctionLike = (node) =>
    ts.isFunctionDeclaration(node) || ts.isMethodDeclaration(node) || ts.isArrowFunction(node) || ts.isFunctionExpression(node);
  /** Every call in `sf`, with the name of each function-like ancestor, innermost first. */
  const callsIn = (sf) => {
    const out = [];
    visit(sf, (node) => {
      if (!ts.isCallExpression(node)) return;
      const chain = ancestorsOf(node);
      out.push({ node, name: calleeName(node), owners: chain.filter(isFunctionLike).map(fnName), chain });
    });
    return out;
  };
  /** A node's source with its comments blanked, so a sentence about a call never reads as the call. */
  const codeText = (node, sf) => stripComments(node.getText(sf));
  const lineOf = (sf, node) => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
  /** The arrow or function handed to `handle(ipc, '<channel>', …)` in one file, or null. */
  const handlerOf = (sf, channel) => {
    let found = null;
    visit(sf, (node) => {
      if (found !== null || !ts.isCallExpression(node) || calleeName(node) !== 'handle') return;
      const [, ch, fn] = node.arguments;
      if (ch !== undefined && ts.isStringLiteral(ch) && ch.text === channel && fn !== undefined) found = fn;
    });
    return found;
  };
  /** The body of one named function, method or `const` arrow in `sf`, or null. */
  const fnNodeNamed = (sf, name) => {
    let found = null;
    visit(sf, (node) => {
      if (found === null && isFunctionLike(node) && fnName(node) === name) found = node;
    });
    return found;
  };

  // The driven half (127, 130, 137, 138). It runs once.
  const far = loadP340FarCheck('--gate');
  for (const [key, why] of Object.entries(far.loadErrors ?? {})) {
    const owner = /^(runner|carriage|confirm)/.test(key) ? 130 : 127;
    failures.push(`condition ${String(owner)}: the far check cannot be judged: ${String(why)}.`);
  }
  const farRows = far.rows ?? [];
  const farTexts = far.texts ?? null;

  const CT = 'src/main/machines/connection-test.ts';
  const CHECK = 'src/main/machines/check-script.ts';
  const IPC = 'src/main/machines/ipc.ts';
  const MENU = 'src/main/menu.ts';
  const ROW_FACTS = 'src/main/machines/row-facts.ts';
  const REMOVAL = 'src/main/machines/removal.ts';
  const STATUS = 'src/renderer/settings/machine-status.ts';
  const STORE = 'src/renderer/settings/machines-store.ts';
  const ROW = 'src/renderer/settings/MachineRow.tsx';
  const SETTINGS_DIR = 'src/renderer/settings/';

  // --- 125. The check's text, and the one way it reaches ssh ----------------
  {
    const fail = (message) => failures.push(`condition 125: ${message}`);
    const t = d.texts ?? null;
    if (t === null || typeof t.script !== 'string') cantJudge(125, `${CHECK} gave no CHECK_SCRIPT`);
    else {
      const s = t.script;
      if (s.includes('\n')) fail('CHECK_SCRIPT holds a newline. csh and tcsh, as the far account\'s shell, will not carry one inside a quoted word (M14), so the check would never run there.');
      if (s.includes('!')) fail('CHECK_SCRIPT holds a `!`, which csh reads as history and rewrites before the script runs (M14).');
      if (s.includes("'")) fail("CHECK_SCRIPT holds a single quote, the one quoting helper's own delimiter.");
      if (s.includes('\\\\')) fail('CHECK_SCRIPT holds a backslash pair, which the far shells do not all read alike.');
      for (const needle of ['set -f', 'count=']) {
        if (!s.includes(needle)) fail(`CHECK_SCRIPT does not hold \`${needle}\` (D2 as revised: T3 for set -f, the strict reader's count for count=).`);
      }
      if (!/nl=\$\(printf "\\nx"\); nl=\$\{nl%x\}/.test(s) || !s.includes('*"$nl"*) return 0')) {
        fail('CHECK_SCRIPT has no newline guard (`nl` made without a newline in the text, and a candidate holding one skipped before it is counted or run, §Attack T2).');
      }
      // THE FIX ROUND. The rest of the schema's path rule, skipped before a
      // candidate is counted or run, at the very top of add(): a path that is
      // not absolute, one holding a control character and one holding a single
      // quote (made with printf, because the text may hold no quote). Without
      // them a login PATH entry such as `bin` or `.`, or a folder named
      // `o'brien`, made the strict reader refuse the whole check, beside a real
      // program the parent found (the verifiers' measured regression).
      const addAt = s.indexOf('add() { ');
      const addHead = addAt < 0 ? '' : s.slice(addAt, s.indexOf('[ -f "$2" ]', addAt));
      if (!/sq=\$\(printf "\\047"\)/.test(s)) fail('CHECK_SCRIPT makes no `sq` (a single quote, by printf), so it cannot skip a path holding one.');
      for (const [needle, what] of [
        ['case "$2" in /*) ;; *) return 0 ;; esac;', 'a path that is not absolute'],
        ['*[[:cntrl:]]*', 'a path holding a control character'],
        ['case "$2" in *"$sq"*) return 0 ;; esac;', 'a path holding a single quote']
      ]) {
        if (!addHead.includes(needle)) fail(`add() does not skip ${what} before its first test of the file (the fix round: the strict reader refuses such a candidate, and the whole check with it).`);
      }
      const D3 = ['/opt/homebrew/bin', '/usr/local/bin', '/home/linuxbrew/.linuxbrew/bin', '~/.linuxbrew/bin', '/opt/local/bin', '/usr/bin', '/bin', '/snap/bin', '/run/current-system/sw/bin', '/nix/var/nix/profiles/default/bin', '~/.nix-profile/bin', '~/.local/bin', '~/bin'];
      if (J(t.folders) !== J(D3)) fail(`REMOTE_TMUX_INSTALL_FOLDERS reads ${J(t.folders)}; D3 names ${J(D3)}, in that order.`);
      for (const f of t.folders ?? []) {
        if (/[$*?[:]/.test(f)) fail(`the install folder ${J(f)} holds one of $ * ? [ :, and the list crosses as one ':' joined argument (D3).`);
      }
      // No install-folder literal in the text: the folders arrive as $3 and
      // nowhere else. `/bin` is checked against `/bin/sh`, the one place the
      // text names a program by path.
      for (const f of (t.folders ?? []).filter((one) => one !== '/bin')) {
        if (s.includes(f)) fail(`CHECK_SCRIPT names the install folder ${f} in its own text; the folders reach it as $3 only, so the compiled list is the one list.`);
      }
      if ((s.match(/\/bin/g) ?? []).length !== (s.match(/\/bin\/sh/g) ?? []).length) fail('CHECK_SCRIPT names /bin other than as /bin/sh.');
      if (t.composedNull !== t.recomposedNull || t.composedNull === null) {
        fail('composeCheckCommand(null) is not shellQuoteArgv([/bin/sh, -c, CHECK_SCRIPT, tortie-check, \'\', LOGIN_PATH_PROBE, the folders joined with :]) (D1, D2).');
      }
      if (t.composedSaved !== t.recomposedSaved || t.composedSaved === null) fail('composeCheckCommand(<a typed path>) is not the same shape with the path as $1.');
      const a = d.testArgv ?? null;
      if (a === null) cantJudge(125, `${CT} gave no composeTestArgv`);
      else {
        if (a.draftLast !== t.composedNull) fail(`the last element of a DRAFT test's argv is not composeCheckCommand(null): ${J(String(a.draftLast).slice(0, 80))}.`);
        if (a.savedLast !== t.composedSaved) fail(`the last element of a SAVED row's test argv is not composeCheckCommand(its path): ${J(String(a.savedLast).slice(0, 80))}.`);
      }
      if (farTexts !== null && farTexts.script !== s) fail('the check far-check.mts ran is not the one this gate read.');
    }
  }

  // --- 126. The login read --------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 126: ${message}`);
    const t = d.texts ?? null;
    if (t !== null && typeof t.script === 'string') {
      const s = t.script;
      if (t.loginProbe !== 'printf __TORTIE_LOGIN__%s__TORTIE_LOGIN__ "$PATH"') {
        fail(`LOGIN_PATH_PROBE reads ${J(t.loginProbe)}; it is exactly printf __TORTIE_LOGIN__%s__TORTIE_LOGIN__ "$PATH" (the Phase 69 recipe with its own marker).`);
      }
      if (t.loginMarker !== '__TORTIE_LOGIN__' || t.checkMarker !== '__TORTIE_CHECK__') fail(`the markers read ${J([t.checkMarker, t.loginMarker])}.`);
      const read = /\b(\w+)=\$\("\$\{SHELL:-\/bin\/sh\}" -lc "\$(\w+)" <\/dev\/null 2>\/dev\/null\)/.exec(s);
      if (read === null) fail('the script does not run the login probe as "${SHELL:-/bin/sh}" -lc "$q" </dev/null 2>/dev/null into a variable.');
      else {
        const [, into, probeVar] = read;
        if (!s.includes(`${probeVar}="$2"`)) fail(`the login shell is handed $${probeVar}, which is not the probe positional $2.`);
        // Nothing the login shell printed is ever printed.
        const named = new RegExp(`\\$\\{?${into}\\b`);
        for (const m of s.matchAll(/\b(?:printf|echo)\b[^;]*/g)) {
          if (named.test(m[0])) fail(`\`${m[0].slice(0, 80)}\` prints $${into}, what the login shell printed; a login file could then put anything in the answer (D2).`);
        }
        if (new RegExp(`\\beval\\b[^;]*\\$\\{?${into}\\b`).test(s)) fail(`the script evaluates $${into}.`);
      }
    }
  }

  // --- 127. The check, driven ----------------------------------------------
  {
    const fail = (message) => failures.push(`condition 127: ${message}`);
    // The adversary's F1 to F12 with F7 in two halves, and the fix round's
    // F13 to F15 (a relative login PATH entry, a folder holding a quote, one
    // holding a tab) and F8t and F9t (F8 and F9 with the path typed, which the
    // typed reading answers): eighteen trees, pinned, so a fixture quietly
    // dropped from the table reads red here.
    const WANT_FIXTURES = ['F1-install-only', 'F2-none', 'F3-two-distinct', 'F4-link-same-file', 'F5-login-only', 'F6-home-tilde', 'F7a-typed', 'F7b-typed-missing', 'F8-fake-block-before', 'F9-fake-block-after', 'F10-newline-folder', 'F11-glob', 'F12-space', 'F13-relative-login', 'F14-quote-folder', 'F15-tab-folder', 'F8t-typed-past-block-before', 'F9t-typed-past-trap-after'];
    if (J(P340_FIXTURE_IDS) !== J(WANT_FIXTURES)) fail(`build/p340/script-arms.mjs holds the fixtures ${J(P340_FIXTURE_IDS)}; condition 127 drives these eighteen, ${J(WANT_FIXTURES)}.`);
    if (J(P340_GATE_INNERS) !== J(['sh', 'dash', 'ksh'])) fail(`the inner interpreters driven are ${J(P340_GATE_INNERS)}; condition 127 drives /bin/sh, /bin/dash and /bin/ksh (§9.1 as revised).`);
    const ranFixtures = [...new Set(farRows.map((r) => r.fixture))];
    if (farRows.length > 0 && J(ranFixtures) !== J(WANT_FIXTURES)) fail(`the far check ran the fixtures ${J(ranFixtures)}.`);
    if (farRows.length !== P340_FIXTURE_COUNT * 3) {
      if (Object.keys(far.loadErrors ?? {}).length === 0) fail(`the far check ran ${String(farRows.length)} rows where ${String(P340_FIXTURE_COUNT * 3)} (eighteen fixtures under sh, dash and ksh) were asked for.`);
    }
    for (const row of farRows) for (const p of p340RowProblems(row)) fail(p);
    for (const p of p340AgreementProblems(farRows)) fail(p);
  }

  // --- 128. Two spawn sites and one BatchMode=no ----------------------------
  {
    const fail = (message) => failures.push(`condition 128: ${message}`);
    const code = codeOf(CT);
    if (code === null) cantJudge(128, `${CT} is not there`);
    else {
      // `[(]` rather than an escaped paren, so gate:background's scanner does not
      // read this pattern as a start.
      const spawns = (code.match(/\bnodePty\.spawn[(]/g) ?? []).length;
      if (spawns !== 2) fail(`${CT} holds ${String(spawns)} nodePty.spawn call site(s); it holds exactly two, the visible test and the key install.`);
    }
    if ((data.argv ?? []).filter((a) => a === data.batchModeInteractive).length !== 1) fail('the visible test argv does not carry BatchMode=no exactly once (condition 9).');
  }

  // --- 129. A missing ssh and an ssh that would not start -------------------
  {
    const fail = (message) => failures.push(`condition 129: ${message}`);
    const sf = astOf(CT);
    if (sf === null) cantJudge(129, `${CT} is not there`);
    else {
      const finishes = [];
      visit(sf, (node) => {
        if (!ts.isCallExpression(node) || calleeName(node) !== 'finish') return;
        const lit = node.arguments.find((a) => ts.isStringLiteral(a) && (a.text === 'client-missing' || a.text === 'client-failed'));
        if (lit !== undefined) finishes.push({ cls: lit.text, node });
      });
      const runnerOf = (node) => ancestorsOf(node).filter(ts.isFunctionDeclaration).map((f) => f.name?.text ?? '?').pop() ?? '?';
      const noPathIf = (node) =>
        ancestorsOf(node).find((p) => ts.isIfStatement(p) && /\.path\s*===\s*null/.test(p.expression.getText(sf)) && p.thenStatement.pos <= node.pos && node.end <= p.thenStatement.end) ?? null;
      const spawnCatch = (node) =>
        ancestorsOf(node).find((p) => ts.isCatchClause(p) && ts.isTryStatement(p.parent) && /\bnodePty\.spawn[(]/.test(codeText(p.parent.tryBlock, sf))) ?? null;
      const warns = (block) => /\bmachinesLog\.warn\(/.test(codeText(block, sf));
      for (const runner of ['startMachineTest', 'startKeyInstall']) {
        for (const cls of ['client-missing', 'client-failed']) {
          const n = finishes.filter((f) => f.cls === cls && runnerOf(f.node) === runner).length;
          if (n !== 1) fail(`${runner} finishes ${cls} ${String(n)} time(s); it finishes it exactly once (D14).`);
        }
      }
      for (const f of finishes) {
        const at = `${CT}:${String(lineOf(sf, f.node))}`;
        const branch = noPathIf(f.node);
        const caught = spawnCatch(f.node);
        if (f.cls === 'client-missing') {
          if (branch === null || caught !== null) fail(`${at} finishes client-missing outside the branch where resolveSsh found no ssh; only a missing or non-executable ssh is "no ssh program" (D14).`);
          else if (!warns(branch.thenStatement)) fail(`${at}: the no-ssh branch finishes client-missing without a machinesLog.warn naming the path.`);
        } else {
          if (caught === null || branch !== null) fail(`${at} finishes client-failed outside the catch around nodePty.spawn; a launch that failed is the only "could not start ssh" (D14).`);
          else if (!warns(caught.block)) fail(`${at}: the spawn catch finishes client-failed without a machinesLog.warn carrying the raw message.`);
        }
      }
      // Nothing else in src/ produces either class: no `finish`, `settle` or
      // `return` of the literal, no assignment and no `class:` value, outside
      // the four sites above and errors.ts's own COPY table.
      for (const one of p340Files) {
        if (!one.code.includes('client-missing') && !one.code.includes('client-failed')) continue;
        const other = ts.createSourceFile(one.file, one.text, ts.ScriptTarget.Latest, true, one.file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
        visit(other, (node) => {
          if (!ts.isStringLiteral(node) || (node.text !== 'client-missing' && node.text !== 'client-failed')) return;
          const p = node.parent;
          let producing = false;
          if (ts.isCallExpression(p) && ['finish', 'settle'].includes(calleeName(p) ?? '')) producing = !(one.file === CT && finishes.some((f) => f.node.pos === p.pos && f.node.end === p.end));
          else if (ts.isReturnStatement(p) || ts.isConditionalExpression(p)) producing = true;
          else if (ts.isBinaryExpression(p) && p.operatorToken.kind === ts.SyntaxKind.EqualsToken) producing = true;
          else if (ts.isVariableDeclaration(p)) producing = true;
          else if (ts.isPropertyAssignment(p) && p.initializer === node && ['class', 'cls'].includes(p.name.getText(other))) {
            const table = ancestorsOf(p).find((a) => ts.isVariableDeclaration(a));
            producing = !(one.file === 'src/main/machines/errors.ts' && table !== undefined && table.name.getText(other) === 'COPY');
          }
          if (producing) fail(`${one.file}:${String(lineOf(other, node))} produces ${node.text} (${p.getText(other).slice(0, 80)}); only the two runners' two branches may (D14).`);
        });
      }
    }
    const r = d.reasons ?? null;
    if (r === null) cantJudge(129, 'errors.ts gave no clientFailedReason or composeOutcomeCopy');
    else {
      const WANT = {
        'posix_spawnp failed.': 'macOS would not start it and did not say why',
        EACCES: 'macOS would not let Tortie run it',
        EPERM: 'macOS would not let Tortie run it',
        EMFILE: 'Tortie has too many files open',
        ENFILE: 'Tortie has too many files open',
        EAGAIN: 'this Mac is running too many programs to start another',
        ENOENT: 'macOS would not start it and did not say why',
        'a bare string': 'macOS would not start it and did not say why',
        'a forkpty failure': 'macOS would not start it and did not say why'
      };
      for (const row of r.rows ?? []) {
        if (row.reason !== WANT[row.name]) fail(`clientFailedReason(${row.name}) reads ${J(row.reason)}; D14 as revised says ${J(WANT[row.name])}.`);
        if (/terminal|pty/i.test(String(row.reason))) fail(`clientFailedReason(${row.name}) names a terminal; node-pty's one string carries no errno and cannot honestly be read as that (§Attack R10).`);
      }
      const fc = r.failedCopy ?? {};
      if (fc.headline !== 'Tortie could not start ssh on this Mac.') fail(`client-failed's headline reads ${J(fc.headline)}.`);
      if (fc.detail !== 'ssh is at /usr/bin/ssh, but macOS would not start it and did not say why. Nothing was sent to any machine.') fail(`client-failed's detail reads ${J(fc.detail)}.`);
      if (/no ssh/i.test(String(fc.headline)) || /no ssh/i.test(String(fc.detail))) fail('client-failed says this Mac has no ssh, which is the sentence he read with /usr/bin/ssh in place.');
      if (!/no ssh program/i.test(String(r.missingCopy?.headline ?? ''))) fail(`client-missing no longer says this Mac has no ssh program (${J(r.missingCopy?.headline)}).`);
    }
  }

  // --- 130. The Add press binds the sheet's version, and only an unmeasured one
  {
    const fail = (message) => failures.push(`condition 130: ${message}`);
    const sf = astOf(IPC);
    if (sf === null) cantJudge(130, `${IPC} is not there`);
    else {
      const add = handlerOf(sf, 'machines:add');
      if (add === null) fail(`${IPC} registers no machines:add handler.`);
      else {
        const body = codeText(add, sf);
        const at = (needle) => body.indexOf(needle);
        if (!(at('rowFromAdd(') >= 0 && at('rowFromAdd(') < at('describeMachine(') && at('describeMachine(') < at('addMachineRow('))) {
          fail('machines:add does not build rowFromAdd(input), then describeMachine over that row, then addMachineRow, in that order; the hash a person read must be recomputed over the row about to be written (Phase 68, D7).');
        }
      }
      const rowFromAdd = fnNodeNamed(sf, 'rowFromAdd');
      if (rowFromAdd === null) fail(`${IPC} has no rowFromAdd.`);
      else {
        // rowFromAdd and the local functions it calls, one level down.
        const local = new Set();
        visit(rowFromAdd, (node) => {
          if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) local.add(node.expression.text);
        });
        const reach = [rowFromAdd, ...[...local].map((n) => fnNodeNamed(sf, n)).filter((n) => n !== null)].map((n) => codeText(n, sf)).join('\n');
        if (!/\.acceptedTmuxVersion\s*=/.test(codeText(rowFromAdd, sf))) fail('rowFromAdd never puts acceptedTmuxVersion on the row, so a version the sheet bound is dropped and the add refuses its own hash (D7).');
        if (!/MACHINE_VERSION_PATTERN\)?\.test\(/.test(reach.replace(/new RegExp\(\s*MACHINE_VERSION_PATTERN\s*\)/g, 'MACHINE_VERSION_PATTERN)'))) fail('the add writes an accepted version without testing it against MACHINE_VERSION_PATTERN (D7: a value that fails refuses with nothing written).');
        if (!/decideRemoteVersionGate\([^)]*\)\.kind\s*===\s*'measured'/.test(reach)) fail('the add accepts a version without asking decideRemoteVersionGate whether Tortie measured it; an acceptance of a measured version is dropped from the lines and kept in the hash (§Attack R9).');
      }
    }
    const runner = far.runner ?? null;
    if (runner !== null && runner.ran === true) {
      const by = Object.fromEntries((runner.scenarios ?? []).map((s) => [s.id, s]));
      for (const id of ['measured', 'unmeasured', 'not-read', 'unmeasured-saved', 'with-key']) {
        const s = by[id];
        if (s === undefined) {
          fail(`the runner drive has no ${id} scenario.`);
          continue;
        }
        if (s.cls !== 'ok') fail(`the ${id} check ended ${J(s.cls)} where the block it was given is one program.`);
        if (s.sheet === null) {
          fail(`the ${id} check composed no sheet; every ok draws Add (D8 as revised).`);
          continue;
        }
        if (s.sheet.hash !== s.wantHash) fail(`the ${id} sheet hashes to ${String(s.sheet.hash).slice(0, 12)} where the row it binds hashes to ${String(s.wantHash).slice(0, 12)}.`);
        if ((s.sheet.acceptedTmuxVersion ?? null) !== s.wantAccepts) fail(`the ${id} sheet binds ${J(s.sheet.acceptedTmuxVersion)} as accepted; it binds ${J(s.wantAccepts)} (only a draft's unmeasured version, D7, D8).`);
        if (s.wantAccepts === null && s.sheet.hash !== s.baseHash) fail(`the ${id} sheet's hash is not the base hash for the same id and fields, so a machine with nothing to accept would hash unlike today.`);
        if (s.wantAccepts !== null && !(s.sheet.lines ?? []).some((l) => String(l).includes(s.wantAccepts))) fail(`the ${id} sheet binds ${s.wantAccepts} and no line he reads names it.`);
        if (s.wantAccepts !== null && (s.sheet.versionHonesty ?? null) === null) fail(`the ${id} sheet binds a version and carries no versionHonesty paragraph.`);
      }
    } else if (Object.keys(far.loadErrors ?? {}).length === 0) fail('the runner drive did not run.');
  }

  // --- 131. Nothing he confirmed moves --------------------------------------
  {
    const fail = (message) => failures.push(`condition 131: ${message}`);
    const confirmCode = codeOf('src/main/machines/confirm.ts') ?? '';
    const appended = /const APPENDED_KEYS[^=]*=\s*\[([^\]]*)\]/.exec(confirmCode)?.[1] ?? null;
    const keys = appended === null ? null : [...appended.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    if (J(keys) !== J(['acceptedTmuxVersion', 'writeRoot'])) fail(`APPENDED_KEYS reads ${J(keys)}; Phase 340 adds no hashed field (D16).`);
    const algorithm = /export const MACHINE_EXECUTION_HASH_ALGORITHM\s*=\s*'([^']+)'/.exec(confirmCode)?.[1] ?? null;
    if (algorithm !== 'sha256-machine-exec-v1') fail(`MACHINE_EXECUTION_HASH_ALGORITHM reads ${J(algorithm)}; at the parent it is sha256-machine-exec-v1, and a moved algorithm un-confirms every machine.`);
    const ROW_KEYS = ['id', 'label', 'color', 'host', 'user', 'port', 'remoteTmuxPath', 'acceptedTmuxVersion', 'writeRoot'];
    if (J(data.phase336?.machineRowKeys ?? null) !== J(ROW_KEYS)) fail(`MACHINE_ROW_KEYS reads ${J(data.phase336?.machineRowKeys)}; Phase 340 adds no machines.json key, because an older Tortie drops a whole row with a key it does not know (M18, D16).`);
    if ((data.acceptedVersion ?? {}).unaccepted !== UNACCEPTED_HASH_2026_08_18) fail('condition 42\'s pinned hash moved.');
  }

  // --- 132. Refusal 8 in the renderer ---------------------------------------
  {
    const fail = (message) => failures.push(`condition 132: ${message}`);
    const STARTERS = ['startDraftTest', 'startSavedTest', 'prepareMachine', 'addMachine', 'installKey', 'findTailnet', 'setUpSignIn', 'sendTestInput', 'answerAsk', 'usePeer', 'pickCandidate', 'checkAgain', 'openAdd', 'beginTest'];
    const BRIDGE_STARTS = ['test', 'prepare', 'installKey', 'testInput', 'tailscaleNames', 'add', 'acceptVersion'];
    const SUBSCRIBERS = ['useEffect', 'useLayoutEffect', 'subscribe', 'onStateChanged', 'onAgentsChanged', 'onTestEvent'];
    const FORBIDDEN_OWNERS = ['refresh', 'reload', 'init', 'receiveTestEvent'];
    const settingsFiles = p340Files.filter((one) => one.file.startsWith(SETTINGS_DIR) && /\.(tsx?)$/.test(one.file));
    if (settingsFiles.length < 10) cantJudge(132, `the scan read ${String(settingsFiles.length)} file(s) under ${SETTINGS_DIR}`);
    let openAddCallers = [];
    let starterCalls = 0;
    for (const one of settingsFiles) {
      const sf = ts.createSourceFile(one.file, one.text, ts.ScriptTarget.Latest, true, one.file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
      // A component takes a starter under another name:
      // `const prepare = useMachinesStore((s) => s.prepareMachine)`.
      const alias = new Map(STARTERS.map((n) => [n, n]));
      for (const m of one.code.matchAll(/\bconst\s+(\w+)\s*=\s*useMachinesStore\(\s*\(?\s*(\w+)\s*\)?\s*=>\s*\2\.(\w+)\s*\)/g)) {
        if (STARTERS.includes(m[3])) alias.set(m[1], m[3]);
      }
      for (const call of callsIn(sf)) {
        const e = call.node.expression;
        let starter = null;
        if (ts.isIdentifier(e) && alias.has(e.text)) starter = alias.get(e.text);
        else if (ts.isPropertyAccessExpression(e) && STARTERS.includes(e.name.text)) starter = e.name.text;
        else if (ts.isPropertyAccessExpression(e) && BRIDGE_STARTS.includes(e.name.text) && ts.isIdentifier(e.expression) && e.expression.text === 'b') starter = `b.${e.name.text}`;
        if (starter === null) continue;
        starterCalls += 1;
        const at = `${one.file}:${String(lineOf(sf, call.node))}`;
        // Inside an effect or a subscription's callback.
        const sub = call.chain.find((p) => ts.isCallExpression(p) && SUBSCRIBERS.includes(calleeName(p) ?? '') && p.arguments.some((arg) => arg.pos <= call.node.pos && call.node.end <= arg.end));
        if (sub !== undefined) fail(`${at} calls ${starter} inside ${calleeName(sub)}(…); a check, a prepare or a read of the tailnet starts only from his press, never from an effect or a push (refusal 8, D5).`);
        const owner = call.owners.find((n) => FORBIDDEN_OWNERS.includes(n ?? ''));
        if (owner !== undefined) fail(`${at} calls ${starter} inside ${owner}, which runs on opening Settings or on a push (refusal 8).`);
        if (starter === 'openAdd') openAddCallers.push({ at, call });
      }
    }
    if (starterCalls < 10) cantJudge(132, `the scan found ${String(starterCalls)} starter call(s) under ${SETTINGS_DIR}, so it is reading the wrong files`);
    // `openAdd` has one caller, the Add a machine button's onClick.
    const outside = openAddCallers.filter(({ call }) => !(call.owners.includes('openAdd')));
    if (outside.length !== 1) fail(`openAdd is called from ${String(outside.length)} place(s) (${outside.map((o) => o.at).join(', ')}); it has one caller, the Add a machine button, because it reads the tailnet (D6).`);
    else {
      const attr = outside[0].call.chain.find((p) => ts.isJsxAttribute(p));
      const name = attr === undefined ? null : attr.name.getText();
      if (name === null || !/^on[A-Z]/.test(name)) fail(`openAdd's one call (${outside[0].at}) is not in a JSX event handler.`);
    }
  }

  // --- 133. One chain of a confirmation into a prepare ---------------------
  {
    const fail = (message) => failures.push(`condition 133: ${message}`);
    const sf = astOf(STORE);
    if (sf === null) cantJudge(133, `${STORE} is not there`);
    else {
      const prepares = callsIn(sf).filter((c) => ts.isPropertyAccessExpression(c.node.expression) && c.node.expression.name.text === 'prepare' && ts.isIdentifier(c.node.expression.expression) && c.node.expression.expression.text === 'b');
      const ALLOWED = ['addMachine', 'installKey', 'prepareMachine', 'acceptVersion'];
      for (const c of prepares) {
        const owner = c.owners.find((n) => n !== null) ?? '?';
        if (!ALLOWED.includes(owner)) fail(`${STORE}:${String(lineOf(sf, c.node))} calls b.prepare( inside ${owner}; only the Add press (addMachine), the key step of a saved row (installKey), Prepare itself and Accept may (D7, D12).`);
      }
      const confirm = fnNodeNamed(sf, 'confirmMachine');
      if (confirm === null) fail(`${STORE} has no confirmMachine.`);
      else if (/\.prepare\(|\bprepareMachine\(/.test(codeText(confirm, sf))) fail('confirmMachine prepares; Confirm on Review… confirms only, and a separate Prepare press keeps a second look before anything starts there (D12 as revised, §Attack R4).');
      const add = fnNodeNamed(sf, 'addMachine');
      if (add === null) fail(`${STORE} has no addMachine.`);
      else {
        const inAdd = prepares.filter((c) => (c.owners.find((n) => n !== null) ?? '') === 'addMachine');
        if (inAdd.length !== 1) fail(`addMachine calls b.prepare( ${String(inAdd.length)} time(s); it calls it once (D7).`);
        let addCall = null;
        visit(add, (node) => {
          if (addCall === null && ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'add' && ts.isIdentifier(node.expression.expression) && node.expression.expression.text === 'b') addCall = node;
        });
        if (addCall === null) fail('addMachine never calls b.add(.');
        else if (inAdd.length === 1) {
          const prep = inAdd[0].node;
          const awaited = ts.isAwaitExpression(addCall.parent);
          const decl = awaited && ts.isVariableDeclaration(addCall.parent.parent) ? addCall.parent.parent.name.getText(sf) : null;
          if (!awaited || decl === null) fail('addMachine does not await b.add( into a name, so the prepare cannot take the id the add returned.');
          if (!(addCall.end <= prep.pos)) fail('addMachine calls b.prepare( before the awaited b.add(; a prepare must follow the agreement it was confirmed by (D7).');
          const tryOf = (node) => ancestorsOf(node).find((p) => ts.isTryStatement(p)) ?? null;
          const t1 = tryOf(addCall);
          const t2 = tryOf(prep);
          if (t1 === null || t1 !== t2 || !(t1.tryBlock.pos <= addCall.pos && prep.end <= t1.tryBlock.end)) fail('addMachine\'s b.add( and b.prepare( are not inside the same try, so an add main refused could still reach the prepare.');
          const arg = prep.arguments[0]?.getText(sf) ?? '';
          if (decl !== null && !new RegExp(`^${decl}\\.id$`).test(arg)) fail(`addMachine prepares ${J(arg)} rather than the id the add returned (${decl}.id).`);
        }
      }
    }
  }

  // --- 134. The ⋯ menu is native --------------------------------------------
  {
    const fail = (message) => failures.push(`condition 134: ${message}`);
    for (const one of p340Files.filter((f) => f.file.startsWith(SETTINGS_DIR))) {
      if (!one.file.endsWith('.tsx') && !one.code.includes('role')) continue;
      const sf = ts.createSourceFile(one.file, one.text, ts.ScriptTarget.Latest, true, one.file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
      visit(sf, (node) => {
        if (ts.isJsxAttribute(node) && node.name.getText(sf) === 'role' && node.initializer !== undefined) {
          const v = node.initializer.getText(sf).replace(/^\{?['"`]|['"`]\}?$/g, '');
          if (/^menu(item(checkbox|radio)?|bar)?$/.test(v)) fail(`${one.file}:${String(lineOf(sf, node))} draws an element with role="${v}"; a machine's menu is native, through ui:popupMenu, and never drawn in the DOM (the UI rule, D20).`);
        }
      });
    }
    const sf = astOf(ROW);
    if (sf === null) cantJudge(134, `${ROW} is not there`);
    else {
      let button = null;
      visit(sf, (node) => {
        if (button === null && (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.attributes.properties.some((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === 'data-machines-more')) button = node;
      });
      if (button === null) fail(`${ROW} has no element carrying data-machines-more, the ⋯ button (D23).`);
      else {
        const onClick = button.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === 'onClick');
        if (onClick === undefined) fail('the ⋯ button has no onClick.');
        else {
          const inline = onClick.initializer === undefined ? '' : codeText(onClick.initializer, sf);
          // The press handler, or the one local function it hands the press to.
          const called = [...inline.matchAll(/\b(\w+)\s*\(/g)].map((m) => m[1]).find((n) => fnNodeNamed(sf, n) !== null) ?? null;
          const handlerNode = called === null ? onClick.initializer : fnNodeNamed(sf, called);
          const handler = called === null ? inline : codeText(handlerNode, sf);
          if (!/\.popupMenu\(/.test(handler)) fail('the ⋯ press does not call popupMenu(; its rows are drawn by the native menu and nothing else.');
          if (!/\bmachineMenuItems\(/.test(handler)) fail('the ⋯ press does not hand popupMenu the rows of machineMenuItems(.');
          if (!/\brunMachineMenuItem\(/.test(handler)) fail('the ⋯ press does not run the pick through runMachineMenuItem(, the one runner the probe hook also uses.');
          const head = handler.slice(0, Math.max(0, handler.search(/\.popupMenu\(/)));
          let drawsJsx = false;
          if (handlerNode !== undefined) visit(handlerNode, (node) => {
            if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)) drawsJsx = true;
          });
          if (drawsJsx) fail('the ⋯ press draws JSX; with no popupMenu on the bridge it draws nothing (D20).');
          if (/\bset[A-Z]\w*\(|\bsetPanel\(|\btogglePanel\(/.test(head)) fail('the ⋯ press changes what the row draws before it asks for the native menu, which is a branch that draws something when popupMenu is absent (D20).');
          if (!/typeof\s+[\w.]+\.popupMenu\s*!==\s*'function'[^;]*\)\s*return\b|!\s*[\w.]+\.popupMenu\)\s*return\b/.test(handler)) fail('the ⋯ press does not return when the bridge has no popupMenu (D20: the press does nothing).');
        }
      }
      // Nothing else draws the menu's rows.
      for (const one of p340Files.filter((f) => f.file.startsWith(SETTINGS_DIR) && f.file.endsWith('.tsx'))) {
        const n = (one.code.match(/\bmachineMenuItems\(/g) ?? []).length;
        if (n > 0 && one.file !== ROW) fail(`${one.file} calls machineMenuItems( ${String(n)} time(s); only the ⋯ press hands its rows to the native menu.`);
        if (one.file === ROW && n !== 1) fail(`${ROW} calls machineMenuItems( ${String(n)} time(s); once, in the ⋯ press.`);
      }
    }
    const m = d.menu ?? null;
    if (m === null) cantJudge(134, 'machine-menu.ts gave no machineMenuItems');
    else {
      const D20 = [
        ['prepare', 'Prepare this machine'],
        ['test', 'Test the connection'],
        ['what', 'What Tortie runs there…'],
        [null, null],
        ['forget', 'Stop trusting this machine'],
        ['remove', 'Remove…']
      ];
      const shape = (items) => (items ?? []).map((i) => (i.type === 'separator' ? [null, null] : [i.id, i.label]));
      for (const state of ['confirmed', 'never', 'accepted']) {
        const got = m[state];
        if (got === undefined || got.items === undefined) {
          fail(`machineMenuItems for a ${state} row threw: ${String(got?.threw)}.`);
          continue;
        }
        if (J(shape(got.items)) !== J(D20)) fail(`a ${state} row's menu reads ${J(shape(got.items))}; D20 is ${J(D20)}, in that order.`);
        const enabled = Object.fromEntries(got.items.filter((i) => i.type !== 'separator').map((i) => [i.id, i.enabled]));
        const want = state === 'never' ? { prepare: false, test: false, what: true, forget: false, remove: true } : { prepare: true, test: true, what: true, forget: true, remove: true };
        if (J(enabled) !== J(want)) fail(`a ${state} row's menu enables ${J(enabled)}; D20 enables ${J(want)}.`);
        const sub = got.items.find((i) => i.id === 'forget')?.sublabel ?? null;
        if (state === 'accepted' && sub !== 'Also takes back version 3.9z') fail(`Stop trusting this machine carries ${J(sub)} while an acceptance of 3.9z stands; it carries "Also takes back version 3.9z" (D20).`);
        if (state !== 'accepted' && sub !== null) fail(`Stop trusting this machine carries a sub-line ${J(sub)} with no acceptance standing.`);
      }
    }
  }

  // --- 135. Open a folder on it… --------------------------------------------
  {
    const fail = (message) => failures.push(`condition 135: ${message}`);
    const sf = astOf(IPC);
    if (sf !== null) {
      const h = handlerOf(sf, 'machines:openFolder');
      if (h === null) fail(`${IPC} registers no machines:openFolder handler (D13).`);
      else {
        const body = codeText(h, sf);
        const asked = body.indexOf('isMachineConfirmed(');
        const opened = body.indexOf('openFolderOnMachine(');
        if (asked < 0) fail('machines:openFolder never asks isMachineConfirmed, so a row nobody agreed to would raise the main window\'s folder sheet on it (D13).');
        else if (opened < 0 || !(asked < opened)) fail('machines:openFolder does not ask isMachineConfirmed BEFORE openFolderOnMachine.');
        if (!/if\s*\(\s*!\s*isMachineConfirmed\([^)]*\)\s*\)\s*return\s+false/.test(body.replace(/\s+/g, ' ').replace(/\(\s*row\.id,\s*machineFieldsOf\(row\)\s*\)/g, '(row)'))) fail('machines:openFolder does not answer false for a row that is not confirmed.');
      }
    }
    const menuSf = astOf(MENU);
    if (menuSf === null) cantJudge(135, `${MENU} is not there`);
    else {
      const fn = fnNodeNamed(menuSf, 'openFolderOnMachine');
      if (fn === null) fail(`${MENU} has no openFolderOnMachine.`);
      else {
        const sends = [];
        visit(fn, (node) => {
          if (ts.isCallExpression(node) && calleeName(node) === 'sendMenuAction') sends.push(node.arguments[0]?.getText(menuSf) ?? '');
        });
        if (J(sends) !== J(['`${OPEN_FOLDER_ON_PREFIX}${id}`'])) fail(`openFolderOnMachine sends ${J(sends)}; it sends exactly \`\${OPEN_FOLDER_ON_PREFIX}\${id}\` and nothing else (D13).`);
        if (/\b(spawn|spawnSync|execFile|execFileSync|exec|execSync|fork)\s*\(|child_process|utilityProcess/.test(codeText(fn, menuSf))) fail('openFolderOnMachine starts a process; Open a folder on it… starts nothing (D13).');
      }
    }
  }

  // --- 136. The row's two facts are memory, and go with the machine --------
  {
    const fail = (message) => failures.push(`condition 136: ${message}`);
    const code = codeOf(ROW_FACTS);
    if (code === null) cantJudge(136, `${ROW_FACTS} is not there`);
    else {
      // Any import, type or value, from a module that writes a file, opens the
      // manifest, writes the machines file or starts a process (SPEC §9.1 136).
      const imports = [...code.matchAll(/^\s*import\s+(?:type\s+)?[^'"]*from\s*['"]([^'"]+)['"]/gm)].map((m) => m[1]);
      if (imports.length === 0 && /\bimport\b/.test(code)) cantJudge(136, `${ROW_FACTS}'s imports could not be read`);
      for (const from of imports) {
        if (/^(node:)?(fs|fs\/promises|child_process)$|manifest|\/store$|\/schema$|\/removal$|^electron$|\/proc\//.test(from)) {
          fail(`${ROW_FACTS} imports ${from}; the facts are memory in main, never a file, and start nothing (M18, D24).`);
        }
      }
      if (/\b(writeFileSync|appendFileSync|writeFile|spawn|execFile)\b/.test(code)) fail(`${ROW_FACTS} writes a file or starts a process.`);
    }
    const rsf = astOf(REMOVAL);
    if (rsf === null) cantJudge(136, `${REMOVAL} is not there`);
    else {
      const fn = fnNodeNamed(rsf, 'removeMachineCompletely');
      const body = fn === null ? '' : codeText(fn, rsf);
      if (!/\bforgetRemoteMachineHome\(/.test(body)) fail('removeMachineCompletely no longer forgets the machine\'s home.');
      if (!/\bforgetRowFacts\(/.test(body)) fail('removeMachineCompletely does not call forgetRowFacts beside forgetRemoteMachineHome, so a removed machine\'s last sign in and system would be drawn on a machine added again under its name (D24).');
    }
  }

  // --- 137. The strict reader -----------------------------------------------
  {
    const fail = (message) => failures.push(`condition 137: ${message}`);
    const sf = astOf(CT);
    if (sf !== null) {
      const start = fnNodeNamed(sf, 'startMachineTest');
      let onExit = null;
      if (start !== null) {
        visit(start, (node) => {
          if (onExit === null && ts.isCallExpression(node) && calleeName(node) === 'onExit') onExit = node;
        });
      }
      if (onExit === null) fail('startMachineTest has no pty.onExit handler to read.');
      else {
        const t = codeText(onExit, sf);
        if (!/\bclassifyCheckOutput\(/.test(t)) fail('the live test\'s exit handler does not decide its class with classifyCheckOutput (D15 as revised).');
        if (/\bclassifyProbeOutput\(/.test(t)) fail('the live test\'s exit handler still reads the retired probe\'s classifier.');
      }
    }
    const recorded = far.recorded ?? [];
    if (recorded.length < 10 && Object.keys(far.loadErrors ?? {}).length === 0) fail(`the far check read ${String(recorded.length)} recorded buffer(s).`);
    for (const one of recorded) {
      const v = one.view ?? {};
      const want = one.want ?? {};
      const parsed = v.malformed === true ? 'malformed' : v.none === true ? 'none' : 'facts';
      if (parsed !== want.parsed) fail(`the recorded buffer ${one.id} read as ${parsed}; it is ${want.parsed}.`);
      if (want.klass !== undefined && v.klass !== want.klass) fail(`the recorded buffer ${one.id} classed ${J(v.klass)}; it is ${want.klass}.`);
      if (want.klassNot !== undefined && v.klass === want.klassNot) fail(`the recorded buffer ${one.id} classed ${want.klassNot}: the far side did not run Tortie's check, and the legacy pair alone may never answer ok.`);
      if (want.candidates !== undefined && J(v.candidates) !== J(want.candidates)) fail(`the recorded buffer ${one.id} named ${J(v.candidates)}.`);
    }
    // The same bytes the shells printed: F8 and F9 hostile, F10 honest.
    for (const row of farRows.filter((r) => r.inner === 'sh')) {
      const v = row.view ?? {};
      if (['F8-fake-block-before', 'F9-fake-block-after'].includes(row.fixture) && (v.malformed !== true || v.klass !== 'unknown')) {
        fail(`${row.fixture}'s real bytes read as ${J({ malformed: v.malformed, klass: v.klass, candidates: v.candidates })}; a buffer holding other than one block is unknown with no sheet (D15, §Attack T1).`);
      }
      if (row.fixture === 'F10-newline-folder' && (v.malformed === true || v.klass !== 'no-program')) {
        fail(`F10's real bytes read as ${J({ malformed: v.malformed, klass: v.klass })}; a folder holding a newline is skipped and the answer stays well formed (D2, §Attack T2).`);
      }
      // THE FIX ROUND. A candidate the schema's path rule refuses is skipped
      // by the script, so the strict reader never meets one from an honest
      // machine, and the real program beside it decides.
      if (['F13-relative-login', 'F14-quote-folder', 'F15-tab-folder'].includes(row.fixture) && (v.malformed === true || v.klass !== 'ok')) {
        fail(`${row.fixture}'s real bytes read as ${J({ malformed: v.malformed, klass: v.klass })}; a candidate the schema refuses is skipped by the script, and the program beside it answers ok (the fix round).`);
      }
      // THE FIX ROUND's typed reading, over the same hostile bytes F8 and F9
      // printed: with the path typed, the one block naming it decides.
      if (['F8t-typed-past-block-before', 'F9t-typed-past-trap-after'].includes(row.fixture) && (v.malformed === true || v.klass !== 'ok' || !(v.candidates ?? []).every((c) => String(c).startsWith('typed ')))) {
        fail(`${row.fixture}'s real bytes read as ${J({ malformed: v.malformed, klass: v.klass, candidates: v.candidates })}; a check whose path was typed reads the one block naming that path past a block a login file printed (the fix round).`);
      }
    }
  }

  // --- 138. The visible test names Tortie's key -----------------------------
  {
    const fail = (message) => failures.push(`condition 138: ${message}`);
    const id = d.identity ?? null;
    if (id === null) cantJudge(138, `${CT} gave no composeTestArgv`);
    else {
      const named = (argv) => (argv ?? []).filter((a) => String(a).startsWith('IdentityFile='));
      for (const [which, argv] of [['a saved row', id.withKey], ['a draft', id.draftWithKey]]) {
        const n = named(argv);
        if (n.length !== 1) fail(`the test argv for ${which} with a key pair present names ${String(n.length)} identity file(s); it names exactly one, Tortie's own (D27, condition 48's rule).`);
        else {
          const value = String(n[0]).slice('IdentityFile='.length);
          if (value !== `"${id.keyPath}"`) fail(`the test names ${value}; Tortie's key for that id is "${id.keyPath}", quoted because the data directory holds a space.`);
          if (!String(id.keyPath).startsWith(String(id.keyDir))) fail(`${id.keyPath} is not inside the key folder ${id.keyDir}.`);
        }
      }
      for (const [which, argv] of [['no key (null)', id.withNull], ['no key (omitted)', id.without]]) {
        if (named(argv).length > 0) fail(`the test argv with ${which} names an identity file.`);
      }
      for (const argv of [id.withKey, id.withNull, id.without, id.draftWithKey]) {
        if ((argv ?? []).some((a) => String(a).includes('IdentitiesOnly'))) fail('the test argv carries IdentitiesOnly; his own keys are still offered beside Tortie\'s (condition 48\'s reason).');
      }
      const ix = (id.withKey ?? []).findIndex((a) => String(a).startsWith('IdentityFile='));
      const known = (id.withKey ?? []).findIndex((a) => String(a).startsWith('UserKnownHostsFile='));
      const port = (id.withKey ?? []).indexOf('-p');
      if (!(known >= 0 && known < ix && (port < 0 || ix < port))) fail('the identity file is not named after the record files and before -p (D27).');
    }
    const sf = astOf(IPC);
    if (sf !== null) {
      const h = handlerOf(sf, 'machines:test');
      const body = h === null ? '' : codeText(h, sf).replace(/\s+/g, ' ');
      if (!/identityFile: (?:\w+ !== null && )?machineKeyPairPresent\((\w+)\) \? machineKeyPath\(\1\) : null/.test(body)) {
        fail('machines:test does not name Tortie\'s key on the check by the carriage\'s rule: identityFile is machineKeyPairPresent(id) ? machineKeyPath(id) : null (D27).');
      }
    }
    const ctSf = astOf(CT);
    if (ctSf !== null) {
      const start = fnNodeNamed(ctSf, 'startMachineTest');
      let spawnArgs = null;
      if (start !== null) {
        visit(start, (node) => {
          if (spawnArgs === null && ts.isCallExpression(node) && node.expression.getText(ctSf) === 'nodePty.spawn') spawnArgs = node.arguments[1] === undefined ? '' : codeText(node.arguments[1], ctSf);
        });
      }
      if (spawnArgs === null || !/composeTestArgv\([^)]*,[^)]*,\s*\w+/.test(spawnArgs.replace(/\s+/g, ' '))) fail('startMachineTest does not hand the identity file to composeTestArgv in the spawn.');
    }
    const runner = far.runner ?? null;
    if (runner !== null && runner.ran === true) {
      for (const s of runner.scenarios ?? []) {
        const want = s.identityFile === null ? [] : [`IdentityFile="${s.identityFile}"`];
        if (J(s.identityArgs) !== J(want)) fail(`the ${s.id} check's spawned argv named ${J(s.identityArgs)}; it names ${J(want)}.`);
        if ((s.identitiesOnly ?? []).length > 0) fail(`the ${s.id} check's spawned argv carries IdentitiesOnly.`);
      }
    }
  }

  // --- 139. Ready means answering -------------------------------------------
  {
    const fail = (message) => failures.push(`condition 139: ${message}`);
    const rows = d.status ?? null;
    if (rows === null) cantJudge(139, `${STATUS} gave no machineStatusOf`);
    else {
      if (rows.length < 20) cantJudge(139, `the table drove ${String(rows.length)} row(s)`);
      for (const r of rows) {
        if (r.got?.threw !== undefined) fail(`machineStatusOf threw on the ${r.name} row: ${String(r.got.threw)}.`);
        else if (r.got.chip !== r.want.chip || r.got.next !== r.want.next) fail(`the ${r.name} row reads ${J({ chip: r.got.chip, next: r.got.next })}; D11 as revised says ${J(r.want)}.`);
      }
      const quiet = rows.find((r) => r.name === 'ready and quiet');
      if (quiet !== undefined && quiet.got?.chip === 'ready') fail('a machine that went to sleep reads Ready: `ready` stays true on a registered context while the link is quiet (§Attack R1).');
    }
    const sf = astOf(STATUS);
    if (sf === null) cantJudge(139, `${STATUS} is not there`);
    else {
      const fn = fnNodeNamed(sf, 'machineStatusOf');
      const arms = [];
      if (fn !== null) {
        visit(fn, (node) => {
          if (ts.isCallExpression(node) && calleeName(node) === 'status' && ts.isStringLiteral(node.arguments[0] ?? {}) && node.arguments[0].text === 'ready') arms.push(node);
        });
      }
      if (arms.length !== 1) fail(`machineStatusOf has ${String(arms.length)} arm(s) answering the Ready chip; it has one.`);
      else {
        const guard = ancestorsOf(arms[0]).find((p) => ts.isIfStatement(p));
        const cond = guard === undefined ? '' : codeText(guard.expression, sf);
        if (!/\bready\b/.test(cond) || !cond.includes("'connected'") || !cond.includes("'polling'") || !/&&/.test(cond)) {
          fail(`the Ready arm's condition is ${J(cond)}; it requires ready AND a link of connected or polling, written out in the arm (the rule of machineAnswering, D11 as revised).`);
        }
      }
    }
  }

  process.stdout.write(
    `\nthe machine check holds: one line of sh, ${String(farTexts?.bytes ?? '?')} bytes, read strictly as exactly one block; ` +
      `${String(farRows.length)} driven rows over eighteen fixtures under sh, dash and ksh, no stand-in run that the view says was not; ` +
      'a missing ssh and an ssh that would not start are two classes; the Add press binds only an unmeasured version, the one chain into a prepare; ' +
      "the visible test names Tortie's key; the ⋯ menu is native; Ready means answering.\n"
  );
}

// ---------------------------------------------------------------------------
// PHASE 337, conditions 122 to 124. The phone's keys on another machine, and
// its read of a far session's screen (build/p337/SPEC.md §6.3, D20, §5.3.3).
// ---------------------------------------------------------------------------
//
// His word of 2026-10-05 ("Every key, including Ctrl-C") put an EIGHTH row on
// Phase 320.1's carriage, `type-key`, and the Screen reads a far session's
// screen through the exec plane. Each clause below is one line a later round
// can delete with a far session still typed into; the driven halves are the
// probe's (machines-conformance-probe.mts, over a recording runner that
// reaches no machine), and the source reads are this file's own.
{
  const d = data.phase3201 ?? {};
  const files = productionSources();
  const codeOf = (file) => files.find((one) => one.file === file)?.code ?? null;
  const filesNaming = (needle) => files.filter((one) => one.code.includes(needle)).map((one) => one.file).sort();
  const cantJudge = (which, what) =>
    failures.push(`condition ${which}: cannot be judged: ${what}. A missing module is a failure and never a skip.`);
  /** The body of a function, read by matching braces. */
  const bodyOf = (code, name) => {
    if (code === null) return null;
    const head = new RegExp(`(?:^|\\n)[ \\t]*(?:export\\s+)?(?:async\\s+)?function\\s+${name}\\s*(?:<[^>]*>)?\\(`);
    const m = head.exec(code);
    if (m === null) return null;
    let depth = 0;
    let i = m.index + m[0].length - 1;
    for (; i < code.length; i += 1) {
      if (code[i] === '(') depth += 1;
      else if (code[i] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const open = code.indexOf('{', i);
    if (open === -1) return null;
    depth = 0;
    for (let j = open; j < code.length; j += 1) {
      if (code[j] === '{') depth += 1;
      else if (code[j] === '}') {
        depth -= 1;
        if (depth === 0) return code.slice(open, j + 1);
      }
    }
    return null;
  };

  // --- 122. One composer of a named key -----------------------------------------
  {
    const fail = (message) => failures.push(`condition 122: ${message}`);
    if (JSON.stringify(P337_KEY_NAMES) !== JSON.stringify(P337_KEY_NAMES_PINNED)) {
      fail(
        `src/shared/ipc/pocket.ts's POCKET_SCREEN_KEY_NAMES reads ${JSON.stringify(P337_KEY_NAMES).slice(0, 200)}; it is ` +
          `exactly the 37 names, the 35 build/p337/SPEC.md D17 pins in that order (Escape, Tab, BTab, Enter, BSpace, the ` +
          `four arrows and C-a to C-z) and then PPage and NPage (build/p350/SPEC.md D24). A name added there is a key the ` +
          `phone can send to another machine, and is an edit here too.`
      );
    }
    const t = d.typeKey ?? {};
    if (t.present !== true) cantJudge(122, 'scroll-shapes.ts exports no namedKeySequence');
    else {
      if (JSON.stringify(t.names) !== JSON.stringify(P337_KEY_NAMES_PINNED)) {
        fail(`the LOADED contract's names are ${JSON.stringify(t.names).slice(0, 160)}, not the 37 the specs pin (build/p337/SPEC.md D17; build/p350/SPEC.md D24).`);
      }
      const rows = Array.isArray(t.rows) ? t.rows : [];
      if (rows.length !== P337_KEY_NAMES_PINNED.length) cantJudge(122, `namedKeySequence was driven over ${String(rows.length)} names, not ${String(P337_KEY_NAMES_PINNED.length)}`);
      for (const row of rows) {
        const want = [['send-keys', '-t', '$4', '-X', 'cancel'], ['send-keys', '-t', '$4', row.name]];
        if (JSON.stringify(row.seq ?? null) !== JSON.stringify(want)) {
          fail(`namedKeySequence for ${row.name} composes ${JSON.stringify(row.seq ?? row.threw ?? null).slice(0, 160)}; it is the cancel, then send-keys -t $N ${row.name}, and nothing else (D20).`);
          continue;
        }
        const shapes = (row.verdicts ?? []).map((v) => (v?.ok === true ? v.shape : `refused (${String(v?.reason)})`));
        if (JSON.stringify(shapes) !== JSON.stringify(['cancel', 'type-key'])) {
          fail(`the table reads namedKeySequence's commands for ${row.name} as ${JSON.stringify(shapes)}, not the cancel and the eighth shape.`);
        }
      }
      for (const row of t.refused ?? []) {
        if (row.threw !== true) fail(`namedKeySequence composed ${JSON.stringify(row.seq).slice(0, 120)} for the name ${JSON.stringify(row.name)}, which is not one of the 37; it refuses, so a caller's string never reaches the far side.`);
      }
      // PHASE 350: the eight names it must refuse, and six near the page keys.
      if ((t.refused ?? []).length < 14) cantJudge(122, 'namedKeySequence was not driven over the fourteen names it must refuse');
      for (const name of ['PageUp', 'ppage', 'S-PPage', 'PPage NPage', 'Home', 'End']) {
        if (!(t.refused ?? []).some((row) => row.name === name)) cantJudge(122, `namedKeySequence was not driven over ${JSON.stringify(name)}, a page key's near miss it must refuse (build/p350/SPEC.md D24)`);
      }
    }
    // By NAME, an import included, so a renamed import is still found.
    const composers = filesNaming('namedKeySequence').filter((file) => file !== 'src/main/machines/scroll-shapes.ts');
    if (JSON.stringify(composers) !== JSON.stringify(['src/main/machines/scroll-order.ts'])) {
      fail(`namedKeySequence is named in ${JSON.stringify(composers)}. Its one production caller is scroll-order.ts's typePhoneKeys; a second is a second way to press a key on somebody else's computer.`);
    }
    const order = codeOf('src/main/machines/scroll-order.ts');
    const body = bodyOf(order, 'typePhoneKeys');
    if (order !== null && body !== null) {
      const outside = (order.match(/namedKeySequence\s*\(/g) ?? []).length - (body.match(/namedKeySequence\s*\(/g) ?? []).length;
      if (outside !== 0 || (body.match(/namedKeySequence\s*\(/g) ?? []).length !== 1) {
        fail('namedKeySequence( is called outside typePhoneKeys in scroll-order.ts, or more than once inside it; typePhoneKeys is its one production caller.');
      }
    }
    // Only the composer spells the eighth row's argv: no other file writes send-keys -t <x> <Name>.
    const typeKeyRow = (codeOf('src/main/machines/scroll-shapes.ts') ?? '').match(/id:\s*'type-key'/g) ?? [];
    if (typeKeyRow.length !== 1) fail(`scroll-shapes.ts declares the type-key row ${String(typeKeyRow.length)} time(s); once.`);
  }

  // --- 123. typePhoneKeys --------------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 123: ${message}`);
    const order = codeOf('src/main/machines/scroll-order.ts');
    const body = bodyOf(order, 'typePhoneKeys');
    if (body === null) cantJudge(123, 'scroll-order.ts declares no function typePhoneKeys');
    else {
      if (/\bawait\b/.test(body) || /^\s*\{?\s*async\b/.test(body) || /async\s+function\s+typePhoneKeys/.test(order)) {
        fail('typePhoneKeys awaits. Nothing in it is awaited, so the keys verb\'s final check is synchronous up to its writes and their order on the connection is the order they were written (D20).');
      }
      if (/\bhold\s*\(/.test(body)) fail('typePhoneKeys calls hold(. A phone has no attach to fall back to: a write that cannot cross now is refused rather than kept, never typed later (D20).');
      const firstRun = body.search(/\brun\s*\(/);
      const asksAddress = body.search(/address\s*\(/);
      const asksCarriage = body.search(/carriage\s*\(/);
      const liveChecks = (body.match(/kind\s*!==\s*'live'/g) ?? []).length;
      if (firstRun === -1 || asksAddress === -1 || asksCarriage === -1 || asksAddress > firstRun || asksCarriage > firstRun || liveChecks < 2) {
        fail('typePhoneKeys does not ask the session\'s address and its machine\'s carriage, each live, before its first write (D20).');
      }
      if (!/admitScrollArgv\s*\(/.test(body)) fail('typePhoneKeys does not ask admitScrollArgv( of every command before it writes one.');
      if (!/stampedRunner\s*\(/.test(body) || !/noteWritten\s*\(/.test(body)) fail('typePhoneKeys does not write through stampedRunner( and noteWritten(, so the road\'s park state would not see its writes.');
    }
    const p = d.order?.phoneKeys ?? {};
    if (p.present !== true) cantJudge(123, 'scroll-order.ts exports no typePhoneKeys');
    else if (p.threw !== undefined) fail(`driving typePhoneKeys threw: ${String(p.threw)}.`);
    else {
      for (const row of p.rows ?? []) {
        const wrote = row.wrote ?? [];
        if (row.road !== 'carriage') fail(`typePhoneKeys answered ${JSON.stringify(row.road)} for ${row.label} over a live carriage; it is 'carriage'.`);
        if (JSON.stringify(wrote[0] ?? null) !== JSON.stringify(['send-keys', '-t', '$4', '-X', 'cancel'])) {
          fail(`typePhoneKeys for ${row.label} first wrote ${JSON.stringify(wrote[0] ?? null)}; it writes ONE cancel first, so no copy mode reads a key as its own command.`);
        }
        const cancels = wrote.filter((argv) => JSON.stringify(argv) === JSON.stringify(['send-keys', '-t', '$4', '-X', 'cancel'])).length;
        if (cancels !== 1) fail(`typePhoneKeys for ${row.label} wrote ${String(cancels)} cancel(s); exactly one, ahead of the whole write.`);
        const shapes = (row.verdicts ?? []).map((v) => (v?.ok === true ? v.shape : 'refused'));
        if (shapes.includes('refused')) fail(`typePhoneKeys for ${row.label} wrote ${JSON.stringify(wrote).slice(0, 160)}, which the table refuses; every argv it writes is one admitScrollArgv admits.`);
        if (shapes[shapes.length - 1] !== 'read-state') fail(`typePhoneKeys for ${row.label} did not end its write with the road's read before it returned (read ${JSON.stringify(shapes)}).`);
        const middle = shapes.slice(1, -1);
        if (middle.length === 0 || !middle.every((x) => x === 'type-bytes' || x === 'type-key')) fail(`typePhoneKeys for ${row.label} wrote ${JSON.stringify(shapes)} between the cancel and the read; only the seventh and eighth rows type.`);
      }
      if ((p.rows ?? []).length < 4) cantJudge(123, 'typePhoneKeys was not driven over its four writes');
      for (const row of p.refused ?? []) {
        if (row.road !== 'unreachable' || (row.wrote ?? []).length !== 0) {
          fail(`typePhoneKeys over ${row.label} answered ${JSON.stringify(row.road)} after writing ${String((row.wrote ?? []).length)} command(s); it answers 'unreachable' with nothing written and nothing kept.`);
        }
      }
    }
  }

  // --- 124. The far screen is read through the exec plane alone -------------------
  // WIDENED BY PHASE 337.1 (build/p3371/SPEC.md §6.3, D6, D10): the far live
  // read is THREE commands in one exec (display ; capture ; display), and a
  // page of history is a second reader whose rounds are remoteScrollbackArgv's,
  // each ONE exec of the same three. Every execOn( is handed one of the two
  // composers and nothing else.
  const REMOTE = 'src/main/machines/remote-screen.ts';
  const remoteCode = codeOf(REMOTE);
  {
    const fail = (message) => failures.push(`condition 124: ${message}`);
    const code = remoteCode;
    if (code === null) cantJudge(124, `${REMOTE} is not there`);
    else {
      const execs = [...code.matchAll(/\bexecOn\s*\(/g)];
      const handed = execs.map((m) => {
        const args = callArguments(code, m.index + m[0].length - 1);
        return args === null ? null : (args[1] ?? '').trim();
      });
      if (execs.length === 0 || execs.length > 2) fail(`${REMOTE} calls execOn( ${String(execs.length)} time(s); a far live read is ONE execOn( and a far page round ONE more, no other (build/p3371/SPEC.md D6, D10).`);
      for (const arg of handed) {
        if (arg === null || !/^(?:remoteScreenArgv|remoteScrollbackArgv)\(/.test(arg)) fail(`${REMOTE} hands execOn( ${JSON.stringify(arg)}; every far exec is handed remoteScreenArgv( or remoteScrollbackArgv(, the two composers no caller string reaches.`);
      }
      for (const name of ['remoteScreenArgv', 'remoteScrollbackArgv']) {
        const n = handed.filter((a) => a !== null && a.startsWith(`${name}(`)).length;
        if (n !== 1) fail(`${REMOTE} hands ${name}( to execOn( ${String(n)} time(s); once, in its one reader.`);
      }
      // `spawn(` and `execFile(` are joined from two pieces (the integrator's
      // reconciling, Phase 348): gate:electron and gate:background find a call
      // by its name and an open bracket over text that keeps its strings, and
      // a string spelled that way read as a launch once the lines after it
      // grew (build/scan-source.mjs's callArguments ran on into them).
      for (const banned of ['sendCommand(', 'remoteScrollRunner', 'typePhoneKeys', ['spawn', '('].join(''), ['execFile', '('].join(''), 'runRemoteScript', 'routeKey(']) {
        if (code.includes(banned)) fail(`${REMOTE} names ${banned}; it reaches the machine through execOn( alone, the exec plane's ledger read.`);
      }
      const verbs = [...code.matchAll(/'([a-z]+-[a-z]+)'/g)].map((m) => m[1]).filter((w) => /^(?:capture|display|send|copy|resize|refresh|new|kill|run|set|list|attach|switch|clear|load|paste|select|split|show)-/.test(w));
      const unknown = [...new Set(verbs)].filter((w) => w !== 'capture-pane' && w !== 'display-message');
      if (unknown.length > 0) fail(`${REMOTE} names the tmux verb(s) ${JSON.stringify(unknown)}; capture-pane and display-message are its only verbs (D7).`);
      if (!verbs.includes('capture-pane') || !verbs.includes('display-message')) fail(`${REMOTE} does not name both capture-pane and display-message.`);
      if (code.includes('#{')) fail(`${REMOTE} spells a format of its own; its one format is SCREEN_FORMAT, imported from src/main/screen/read.ts (D6).`);
      if (!/\bSCREEN_FORMAT\b/.test(code) || !/import\s*\{[^}]*\bSCREEN_FORMAT\b[^}]*\}\s*from\s*'\.\.\/screen\/read'/.test(code)) {
        fail(`${REMOTE} does not import SCREEN_FORMAT from ../screen/read; the far read uses the one format and nothing a caller wrote.`);
      }
      // The live read: three commands, display ; capture ; display.
      // WIDENED BY PHASE 348 (build/p348/SPEC.md D44, §7.4): the wrap marks
      // ride the same ONE exec by the road the marks' owner hands in, and
      // nothing else moves. On `flags` the styled capture itself takes -F; on
      // `fallback` the two added captures, -p -T -N and -p -J, sit between the
      // styled capture and the second display; on `none`, today's three. Each
      // marked shape is answered under its own road's guard.
      const live = bodyOf(code, 'remoteScreenArgv');
      if (live === null) cantJudge(124, `${REMOTE} declares no function remoteScreenArgv`);
      else {
        const wordsOf = (ret) => [...ret.matchAll(/'([^']*)'|(\w+)/g)].map((m) => (m[1] !== undefined ? `'${m[1]}'` : m[2]));
        const rets = [...live.matchAll(/return\s*\[([\s\S]*?)\]\s*;/g)].map((m) => ({ at: m.index, words: wordsOf(m[1]) }));
        const D = ["'display-message'", "'-p'", "'-t'", 'tmuxId', 'SCREEN_FORMAT'];
        const NONE = [...D, "';'", "'capture-pane'", "'-p'", "'-e'", "'-t'", 'tmuxId', "';'", ...D];
        const FLAGS = [...D, "';'", "'capture-pane'", "'-p'", "'-e'", "'-F'", "'-t'", 'tmuxId', "';'", ...D];
        const FALLBACK = [...D, "';'", "'capture-pane'", "'-p'", "'-e'", "'-t'", 'tmuxId', "';'", "'capture-pane'", "'-p'", "'-T'", "'-N'", "'-t'", 'tmuxId', "';'", "'capture-pane'", "'-p'", "'-J'", "'-t'", 'tmuxId', "';'", ...D];
        const got = rets.map((r) => JSON.stringify(r.words)).sort();
        const want = [NONE, FLAGS, FALLBACK].map((w) => JSON.stringify(w)).sort();
        if (JSON.stringify(got) !== JSON.stringify(want)) fail(`remoteScreenArgv answers ${JSON.stringify(rets.map((r) => r.words))}; the far live read is the display, the capture and the display in ONE exec, so a far picture is steady by D5's rule (build/p3371/SPEC.md D6), and since Phase 348 the same with -F on the flags road or the fallback's -p -T -N and -p -J added before the second display, and nothing else (build/p348/SPEC.md D44).`);
        for (const [road, shape] of [['flags', FLAGS], ['fallback', FALLBACK]]) {
          const guard = new RegExp(`if\\s*\\(\\s*road\\s*===\\s*'${road}'\\s*\\)`).exec(live);
          const next = guard === null ? undefined : rets.find((r) => r.at > guard.index);
          if (next === undefined || JSON.stringify(next.words) !== JSON.stringify(shape)) fail(`remoteScreenArgv does not answer the ${road} road's read under its own guard (if (road === '${road}')); a marked read is chosen by the road the marks' owner hands in and nothing else (build/p348/SPEC.md D44).`);
        }
      }
    }
  }

  // --- 140. A far page round's numbers, and one exec of three ---------------------
  // PHASE 337.1 (build/p3371/SPEC.md §6.3, D9, D10, §Attack B2). The page's
  // -S and -E are tmux line numbers main computed; a number tmux cannot read
  // silently starts at the VISIBLE TOP (§14 M1), so remoteScrollbackArgv takes
  // only whole numbers, checked clause for clause as remote-pane-history.ts's
  // wholeNumber is, throws before any argv exists, aims at a $N, and composes
  // ONE exec of the three commands. Its composer is DRIVEN here, lifted out of
  // the file with the target pattern and the format it reads, over a table of
  // numbers and targets: nothing reaches a machine, nothing is spawned.
  {
    const fail = (message) => failures.push(`condition 140: ${message}`);
    const code = remoteCode;
    const argvBody = code === null ? null : bodyOf(code, 'remoteScrollbackArgv');
    if (argvBody === null) cantJudge(140, `${REMOTE} declares no function remoteScrollbackArgv`);
    else {
      // The whole-number check: remote-pane-history.ts's, clause for clause.
      const helpers = [...namedFunctions(code).keys()].filter((name) => name !== 'remoteScrollbackArgv' && /^[A-Za-z_]\w*$/.test(name) && new RegExp(`\\b${name}\\s*\\(`).test(argvBody) && bodyOf(code, name) !== null);
      const whole = helpers.find((name) => {
        const b = bodyOf(code, name);
        return b !== null && /if\s*\(\s*!\s*Number\.isSafeInteger\(\s*(\w+)\s*\)\s*\)\s*\{?\s*throw\b/.test(b) && /return\s+String\(\s*\w+\s*\)\s*;/.test(b);
      });
      const inline = /if\s*\(\s*!\s*Number\.isSafeInteger\(\s*a\s*\)\s*\|\|\s*!\s*Number\.isSafeInteger\(\s*b\s*\)\s*\)\s*\{?\s*throw\b/.test(argvBody);
      if (whole === undefined && !inline) fail(`remoteScrollbackArgv's -S and -E are not checked by a wholeNumber that matches remote-pane-history.ts's clause for clause (if (!Number.isSafeInteger(n)) throw …; return String(n)), so a fraction, an infinity or a string could reach the far tmux (build/p3371/SPEC.md D9).`);
      if (!/\bSCROLL_TARGET\.test\(\s*tmuxId\s*\)/.test(argvBody) || !/throw\b/.test(argvBody)) fail('remoteScrollbackArgv does not throw for a target that is not a $N (SCROLL_TARGET.test(tmuxId)) before it composes.');
      // ONE exec of three, and no display-only round anywhere in the file.
      // PHASE 348 (build/p348/SPEC.md D44, §7.4): one answer per road, each
      // one exec framed by its two displays: today's three, the flags road's
      // three with -F, and the fallback's five, the range's -p -T -N and -p -J
      // added before the second display. The driven half below holds each.
      const rets = [...argvBody.matchAll(/return\s*\[([\s\S]*?)\]\s*;/g)];
      const wordsOf = (ret) => [...ret.matchAll(/'([^']*)'|(\w+(?:\([^)]*\))?)/g)].map((m) => (m[1] !== undefined ? `'${m[1]}'` : m[2]));
      const shapesOk = rets.length === 3 && rets.every((r) => {
        const words = wordsOf(r[1]);
        const captures = words.filter((w) => w === "'capture-pane'").length;
        return words.filter((w) => w === "'display-message'").length === 2 && (captures === 1 || captures === 3) && words.filter((w) => w === "';'").length === captures + 1 && words[0] === "'display-message'" && words[words.length - 1] === 'SCREEN_FORMAT';
      });
      if (!shapesOk) {
        fail(`remoteScrollbackArgv answers ${JSON.stringify(rets.map((r) => wordsOf(r[1])))}; it composes ONE exec of the display, the capture and the display for each of the three roads (the fallback's two added captures between the capture and the second display), never a separate display round (two execs a page on another machine, §Attack B2; build/p348/SPEC.md D44).`);
      }
      for (const m of code.matchAll(/\[([^\[\]]*'display-message'[^\[\]]*)\]/g)) {
        if (!/'capture-pane'/.test(m[1])) fail(`${REMOTE} composes a display with no capture beside it (${m[0].slice(0, 80)}); nothing composes a display-only page round (§Attack B2).`);
      }
      // DRIVEN: the composer, lifted out with its helpers.
      const declOf = (name) => {
        const head = new RegExp(`(?:^|\\n)[ \\t]*(?:export\\s+)?function\\s+${name}\\s*\\(`).exec(code);
        const body = bodyOf(code, name);
        if (head === null || body === null) return null;
        const at = code.indexOf(body, head.index);
        return code.slice(head.index, at + body.length).replace(/^\n/, '').replace(/^\s*export\s+/, '');
      };
      // The RAW text: a regular expression's body is blanked in the comment-free code.
      const shapes = files.find((one) => one.file === 'src/main/machines/scroll-shapes.ts')?.text ?? '';
      const target = /export const SCROLL_TARGET\s*=\s*(\/[^\n;]+\/[a-z]*)\s*;/.exec(shapes)?.[1] ?? null;
      const readText = readFileSync(join(process.cwd(), 'src', 'main', 'screen', 'read.ts'), 'utf8');
      const format = /export const SCREEN_FORMAT\s*=\s*\n?\s*'([^']*)'/.exec(readText)?.[1] ?? null;
      const decls = ['remoteScrollbackArgv', ...helpers].map((n) => declOf(n));
      if (target === null || format === null || decls.some((d) => d === null)) cantJudge(140, 'remoteScrollbackArgv, its helpers, SCROLL_TARGET or SCREEN_FORMAT could not be read to drive it');
      else {
        let argvOf = null;
        try {
          const src = `const SCROLL_TARGET = ${target};\nconst SCREEN_FORMAT = ${JSON.stringify(format.replace(/\\t/g, '\t'))};\n${decls.join('\n')}\nreturn remoteScrollbackArgv;`;
          const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.None, target: ts.ScriptTarget.ES2022 } }).outputText;
          argvOf = new Function(js)();
        } catch (err) {
          cantJudge(140, `remoteScrollbackArgv could not be lifted out to drive it: ${err instanceof Error ? err.message : String(err)}`);
        }
        if (typeof argvOf === 'function') {
          const fmt = format.replace(/\\t/g, '\t');
          const display = ['display-message', '-p', '-t', '$4', fmt];
          const want = [...display, ';', 'capture-pane', '-p', '-e', '-t', '$4', '-S', '-228', '-E', '-101', ';', ...display];
          let got;
          try {
            got = argvOf('$4', -228, -101);
          } catch (err) {
            got = `threw: ${err instanceof Error ? err.message : String(err)}`;
          }
          if (JSON.stringify(got) !== JSON.stringify(want)) fail(`remoteScrollbackArgv('$4', -228, -101) composes ${JSON.stringify(got).slice(0, 240)}; it is exactly the display, the capture of -228 to -101 and the display, one exec.`);
          // PHASE 348 (build/p348/SPEC.md D44): the marks' two roads, each the
          // same range, each one exec framed by its two displays.
          const range = ['-S', '-228', '-E', '-101'];
          const roads = [
            ['none', want],
            ['flags', [...display, ';', 'capture-pane', '-p', '-e', '-F', '-t', '$4', ...range, ';', ...display]],
            ['fallback', [...display, ';', 'capture-pane', '-p', '-e', '-t', '$4', ...range, ';', 'capture-pane', '-p', '-T', '-N', '-t', '$4', ...range, ';', 'capture-pane', '-p', '-J', '-t', '$4', ...range, ';', ...display]]
          ];
          for (const [road, wantRoad] of roads) {
            let gotRoad;
            try {
              gotRoad = argvOf('$4', -228, -101, road);
            } catch (err) {
              gotRoad = `threw: ${err instanceof Error ? err.message : String(err)}`;
            }
            if (JSON.stringify(gotRoad) !== JSON.stringify(wantRoad)) fail(`remoteScrollbackArgv('$4', -228, -101, '${road}') composes ${JSON.stringify(gotRoad).slice(0, 300)}; it is exactly ${JSON.stringify(wantRoad).slice(0, 300)}: the marks' reads ride the page's ONE exec over the same range, and nothing else moves (build/p348/SPEC.md D44).`);
          }
          const refused = [
            ['a fraction', '$4', -228.5, -101],
            ['NaN', '$4', NaN, -101],
            ['an infinity', '$4', -Infinity, -101],
            ['past a safe integer', '$4', -(2 ** 53), -101],
            ['a number as a string', '$4', '-228', -101],
            ['a caller string', '$4', '-1;kill-server', -101],
            ['an end that is a fraction', '$4', -228, -0.5],
            ['a pane, not a session', '%4', -228, -101],
            ['a target with a list in it', '$4;kill-server', -228, -101],
            ['an empty target', '', -228, -101]
          ];
          // PHASE 348: on every road, so a marked page checks its numbers as
          // today's does.
          for (const road of ['none', 'flags', 'fallback']) {
            for (const [what, t, a, b] of refused) {
              let threw = false;
              let out = null;
              try {
                out = argvOf(t, a, b, road);
              } catch {
                threw = true;
              }
              if (!threw) fail(`remoteScrollbackArgv composed ${JSON.stringify(out).slice(0, 160)} for ${what} on the ${road} road; it throws before any argv exists, so nothing but a $N and two checked whole numbers reaches the far tmux (D9, D10).`);
            }
          }
        }
      }
    }
  }

  // --- 141. The far page reader asks the live address first ----------------------
  // PHASE 337.1 (build/p3371/SPEC.md §6.3, §5.3.5): the page reader on another
  // machine reaches the session only at its LIVE address (remoteScrollAddress,
  // the scroll's own rule), asked before anything is composed, and names no
  // carriage row, no send-keys and no copy-mode: a page is a read over the exec
  // plane, never the control connection's closed door.
  {
    const fail = (message) => failures.push(`condition 141: ${message}`);
    const code = remoteCode;
    const body = code === null ? null : bodyOf(code, 'readScrollbackRemote');
    if (body === null) cantJudge(141, `${REMOTE} declares no function readScrollbackRemote`);
    else {
      const asks = body.search(/\bremoteScrollAddress\s*\(/);
      const composes = body.search(/\bremoteScrollbackArgv\s*\(/);
      const live = body.search(/\.kind\s*!==\s*'live'\s*\)\s*return\s+'unreachable'/);
      if (asks === -1 || composes === -1 || live === -1 || !(asks < live && live < composes)) {
        fail('readScrollbackRemote does not ask remoteScrollAddress( and answer unreachable for anything but a live address BEFORE it composes remoteScrollbackArgv(; a $N a far restart handed to somebody else\'s session is never read (build/p3371/SPEC.md §5.3.5).');
      }
      if (!/\breadyRemoteContext\s*\(/.test(body)) fail('readScrollbackRemote does not reach the machine through readyRemoteContext(, the ready connection 337\'s far read uses.');
      for (const banned of ['send-keys', 'copy-mode', 'carriage', 'typePhoneKeys', 'remoteScrollRunner', 'scrollShapeOf', 'admitScrollArgv', 'stampedRunner', 'sendCommand']) {
        if (body.includes(banned)) fail(`readScrollbackRemote names ${banned}; a far page is a read over the exec plane and names no carriage row, no send-keys and no copy-mode.`);
      }
    }
    if (code !== null) {
      for (const banned of ["'send-keys'", "'copy-mode'", 'type-key', 'type-bytes']) {
        if (code.includes(banned)) fail(`${REMOTE} names ${banned}; the far reads type nothing and enter no copy mode.`);
      }
    }
  }

  process.stdout.write(
    '\nthe phone\'s keys on another machine hold: the eighth row is send-keys -t $N and one of the contract\'s 37 names (Page Up and Page Down among them since Phase 350), ' +
      'composed only by namedKeySequence for typePhoneKeys, which asks the address and the carriage live, writes one ' +
      'cancel, every item and the read in one tick with no await and never holds; and a far screen is read by one ' +
      'execOn( of the display, the capture and the display with the one format, and a far page by one more of the ' +
      'same three, its -S and -E whole numbers checked before any argv exists (driven over ten refusals), at the ' +
      'live address asked first, naming no carriage row.\n'
  );
}

// ---------------------------------------------------------------------------
// PHASE 342, conditions 142 to 149. Linux machines on the tmux their
// distribution ships (build/p342/SPEC.md §6.1, D30).
// ---------------------------------------------------------------------------
//
// Prepare's twelve rows each declare the oldest tmux that took them and what
// Tortie does without them, `history-limit` is written first, a refusal is
// read only in tmux's own seven shapes, the four rows before 3.6 carry the
// programs measured against them, a server Tortie started must report the
// version its program said, copy mode on another machine is entered with
// `-H`, a far tmux name holds no `$`, 3.4's dollar and 3.2a's padding are
// undone only behind their rows' quirks, and no far script keeps the stdout of
// a BSD `stat -f` it ran before the GNU spelling. Every clause below names its
// condition, so `ablation:p342` can require the condition that owns a clause
// to be the one that goes red; the driven halves are the probe's
// (`data.phase342`, over a `/bin/sh` stand-in for the sign-in program that
// answers tmux's own refusal words), and the far scripts are driven HERE under
// `/bin/sh` and `/bin/dash` with `build/p342/gnu-stat-standin.sh` first on
// PATH, over a scratch tree removed in a `finally`.
{
  const p = data.phase342 ?? null;
  const files = productionSources();
  const codeOf = (file) => files.find((one) => one.file === file)?.code ?? null;
  const filesNaming = (needle) => files.filter((one) => one.code.includes(needle)).map((one) => one.file).sort();
  const cantJudge = (which, what) =>
    failures.push(`condition ${which}: cannot be judged: ${what}. A missing module is a failure and never a skip.`);
  /** The body of a function, read by matching braces. */
  const bodyOf = (code, name) => {
    if (code === null) return null;
    const head = new RegExp(`(?:^|\\n)[ \\t]*(?:export\\s+)?(?:async\\s+)?function\\s+${name}\\s*(?:<[^>]*>)?\\(`);
    const m = head.exec(code);
    if (m === null) return null;
    let depth = 0;
    let i = m.index + m[0].length - 1;
    for (; i < code.length; i += 1) {
      if (code[i] === '(') depth += 1;
      else if (code[i] === ')') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const open = code.indexOf('{', i);
    if (open === -1) return null;
    depth = 0;
    for (let j = open; j < code.length; j += 1) {
      if (code[j] === '{') depth += 1;
      else if (code[j] === '}') {
        depth -= 1;
        if (depth === 0) return code.slice(open, j + 1);
      }
    }
    return null;
  };
  const J = (x) => JSON.stringify(x);
  const OPTIONS = 'src/main/tmux/server-options.ts';
  const VERSION = 'src/main/tmux/version.ts';
  const SERVER = 'src/main/machines/remote-server.ts';
  const PREPARE = 'src/main/machines/prepare.ts';
  const PLANE = 'src/main/machines/control-plane.ts';
  const LEAF = 'src/main/machines/far-tmux.ts';
  const READY = 'src/main/machines/ready-context.ts';
  const RESTORE = 'src/main/machines/remote-restore.ts';
  const REMOVAL = 'src/main/machines/removal.ts';
  const IPC = 'src/main/machines/ipc.ts';
  const CORE = 'src/main/sessions/core.ts';
  const SCROLL = 'src/main/tmux/scroll.ts';
  const SHAPES = 'src/main/machines/scroll-shapes.ts';
  const SESSIONS = 'src/main/machines/remote-sessions.ts';
  const CAPSULE = 'src/main/machines/remote-capsule.ts';
  const HISTORY = 'src/main/machines/remote-pane-history.ts';
  const SCRIPTS = 'src/main/machines/remote-scripts.ts';

  if (p === null) {
    cantJudge('142 to 149', 'the probe answered nothing for Phase 342');
  } else {
    for (const [key, why] of Object.entries(p.loadErrors ?? {})) cantJudge('142 to 149', `${key}: ${why}`);
  }
  const REQUIRED = ['exit-empty', 'history-limit', 'mouse', 'remain-on-exit'];
  const MEASURED = ['3.2a', '3.3a', '3.4', '3.5a', '3.6', '3.6a', '3.6b', '3.7b', '3.7c'];
  const OLDER = ['3.2a', '3.3a', '3.4', '3.5a'];
  /** The pairs measured on the packages (SPEC §5.3, D2), the gate's OWN list. */
  const PAIRS = { '3.2a': ['3.2a'], '3.3a': ['3.3a', '3.5a'], '3.4': ['3.4'], '3.5a': ['3.5a'] };
  const LACKS = {
    '3.2a': ['allow-passthrough', 'copy-mode-position-format', 'mode-style'],
    '3.3a': ['copy-mode-position-format', 'mode-style'],
    '3.4': ['copy-mode-position-format', 'mode-style'],
    '3.5a': ['copy-mode-position-format', 'mode-style']
  };
  const QUIRKS = { '3.2a': { joinedCapturePads: true }, '3.4': { dollarOnRead: true } };

  // --- 142. The option table -----------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 142: ${message}`);
    const o = p?.options ?? null;
    if (o === null) cantJudge(142, 'server-options.ts was not read');
    else {
      const rows = o.rows ?? [];
      if (rows.length !== 12) fail(`SERVER_OPTIONS has ${String(rows.length)} rows, not twelve.`);
      for (const row of rows) {
        if (!MEASURED.includes(row.oldest)) fail(`${row.name} declares oldest ${J(row.oldest)}, which is not a measured version (D5).`);
        const kind = row.without?.kind;
        if (!['required', 'fallback', 'skip'].includes(kind)) fail(`${row.name} declares without ${J(row.without)}; it is required, fallback or skip (D5).`);
        if (kind === 'required' && !['history', 'stays-up', 'failed-screen', 'scrolling'].includes(row.without.purpose)) fail(`${row.name} is required for ${J(row.without.purpose)}, not one of the four purposes.`);
      }
      const required = rows.filter((r) => r.without?.kind === 'required').map((r) => r.name).sort();
      if (J(required) !== J(REQUIRED)) fail(`the required rows are ${J(required)}; exactly ${J(REQUIRED)} are, the four durability or scroll-back rests on (D5).`);
      const fallback = rows.filter((r) => r.without?.kind === 'fallback');
      if (fallback.length !== 1 || fallback[0].name !== 'mode-style' || fallback[0].without.value !== 'bg=default,fg=default') {
        fail(`the fallback rows are ${J(fallback.map((r) => [r.name, r.without?.value]))}; exactly mode-style falls back, to bg=default,fg=default (D5).`);
      }
      const oldest = Object.fromEntries(rows.map((r) => [r.name, r.oldest]));
      if (oldest['allow-passthrough'] !== '3.3a' || oldest['copy-mode-position-format'] !== '3.6' || oldest['mode-style'] !== '3.6') {
        fail(`the oldest versions read ${J(oldest)}; allow-passthrough took from 3.3a and the two copy-mode rows from 3.6 (§5.1).`);
      }
      for (const [name, v] of Object.entries(oldest)) {
        if (!['allow-passthrough', 'copy-mode-position-format', 'mode-style'].includes(name) && v !== '3.2a') fail(`${name} declares oldest ${J(v)}; it took on 3.2a (§5.1).`);
      }
      const boot = o.bootOrder ?? [];
      if (o.bootThrew !== null) fail(`remoteBootOptions threw: ${o.bootThrew}`);
      const listOrder = rows.map((r) => r.name);
      if (boot[0] !== 'history-limit') fail(`remoteBootOptions() writes ${J(boot[0])} first; history-limit is written FIRST, so a refusal of a later row never leaves a server at tmux's 2,000 lines (D4).`);
      if (J(boot.slice(1)) !== J(listOrder.filter((n) => n !== 'history-limit'))) fail(`after history-limit, remoteBootOptions() writes ${J(boot.slice(1))}, not SERVER_OPTIONS' own order (D4).`);
      if (J([...boot].sort()) !== J([...listOrder].sort())) fail('remoteBootOptions() is not the twelve rows of SERVER_OPTIONS.');
      const local = o.localOrder ?? [];
      if (local.length !== 5) fail(`localReassertOptions() is ${String(local.length)} rows, not the five of today (D20).`);
      if (J(local) !== J((data.localReassertOrder ?? []).map(String))) fail('localReassertOptions() moved (D20).');
      for (const [i, argv] of (o.setArgv ?? []).entries()) {
        const row = rows[i];
        if (argv === null || J(argv) !== J(['set-option', row.scope, row.name, row.value])) fail(`setOptionArgs for ${row?.name} is ${J(argv)}; it is set-option <scope> <name> <value> and never carries -q, which rescues a name and not a value (D6).`);
      }
      const optionsCode = codeOf(OPTIONS) ?? '';
      for (const file of [OPTIONS, ...files.filter((f) => f.file.startsWith('src/main/machines/')).map((f) => f.file)]) {
        const code = file === OPTIONS ? optionsCode : codeOf(file);
        if (code !== null && /set-option'?\s*,\s*'-q'|\bset-option -q\b/.test(code)) fail(`${file} names set-option -q (D6).`);
      }
      if (!o.refusalsFixture) cantJudge(142, 'build/fixtures/p342/refusals.json is not committed');
      else if ((o.refusalsFixtureRows ?? 0) < 7) fail(`refusals.json holds ${String(o.refusalsFixtureRows)} measured lines; the seven shapes of §14 M5 are at least seven.`);
      const driven = o.refusalsDriven ?? [];
      const shapes = new Set();
      for (const row of driven) {
        if (row.got !== row.want) fail(`isOptionRefusal(${J(row.text)}, ${J(row.name)}, ${J(row.value)}) answered ${J(row.got)} for "${row.label}"; it answers ${J(row.want)} (D6: tmux's seven shapes on the last line, the name or the value byte for byte, and nothing else).`);
        if (row.label.startsWith('fixture ')) shapes.add(row.label.slice(8));
      }
      for (const shape of ['invalid option', 'invalid style', 'unknown value', 'bad value', 'value is invalid', 'value is too small', 'value is too large']) {
        if (o.refusalsFixture && !shapes.has(shape)) fail(`the fixture drives no "${shape}" line through isOptionRefusal.`);
      }
    }
  }

  // --- 143. The rows -------------------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 143: ${message}`);
    const r = p?.rows ?? null;
    if (r === null) cantJudge(143, 'version.ts was not read');
    else {
      const list = r.list ?? [];
      const versions = list.map((row) => row.version);
      if (J(versions.slice(0, 4)) !== J(OLDER) || versions[4] !== '3.6') fail(`the table begins ${J(versions.slice(0, 5))}; the four rows of D1 stand oldest first, before 3.6.`);
      const byVersion = new Map(list.map((row) => [row.version, row]));
      for (const v of OLDER) {
        const row = byVersion.get(v);
        if (row === undefined) {
          fail(`there is no ${v} row (D1).`);
          continue;
        }
        if (J(row.measured) !== J({ exec: true, control: true })) fail(`${v} is measured ${J(row.measured)}; both planes were measured (D1, §Attack M-A2).`);
        if (!Array.isArray(row.programs) || row.programs[0] !== v) fail(`${v}'s programs ${J(row.programs)} do not begin with its own version (D2).`);
        for (const program of row.programs ?? []) if (!versions.includes(program)) fail(`${v}'s programs name ${J(program)}, which is not on the table (D2).`);
        if (J(row.programs) !== J(PAIRS[v])) fail(`${v}'s programs are ${J(row.programs)}; measured on the packages, ${J(PAIRS[v])} (D2, §5.3).`);
        if (J(row.lacks) !== J(LACKS[v])) fail(`${v} lacks ${J(row.lacks)}; it refused ${J(LACKS[v])} on the packages (D7, §5.1).`);
        if (J(row.quirks ?? null) !== J(QUIRKS[v] ?? null)) fail(`${v}'s quirks are ${J(row.quirks)}; measured ${J(QUIRKS[v] ?? null)} (D13, D14).`);
      }
      for (const row of list) {
        if (OLDER.includes(row.version)) continue;
        if (row.programs !== null) fail(`${row.version} carries programs; a pair gate on a row from 3.6 refuses the rolling upgrade that works today (D2, §12).`);
        if (row.lacks !== null) fail(`${row.version} carries lacks; no row from 3.6 refuses a row (D7).`);
        if (row.quirks !== null) fail(`${row.version} carries quirks (D13, D14).`);
      }
      // Each row's lacks equals the matrix's refusals, and each option's oldest
      // the first version in the matrix's order that took it.
      const matrix = r.matrix ?? null;
      if (matrix === null) cantJudge(143, 'build/fixtures/p342/matrix.json is not committed');
      else {
        const cells = matrix.versions ?? {};
        const order = matrix.order ?? Object.keys(cells);
        for (const v of OLDER) {
          const opts = cells[v]?.options ?? null;
          if (opts === null) {
            fail(`matrix.json holds no ${v} cell.`);
            continue;
          }
          const refused = Object.entries(opts).filter(([, c]) => c.took !== true).map(([name]) => name).sort();
          const lacks = [...(byVersion.get(v)?.lacks ?? [])].sort();
          if (J(refused) !== J(lacks)) fail(`${v} refused ${J(refused)} in matrix.json and its row lacks ${J(lacks)}; the two are one fact (D7).`);
        }
        for (const v of MEASURED.filter((x) => !OLDER.includes(x))) {
          const opts = cells[v]?.options;
          if (opts === undefined) continue;
          const refused = Object.entries(opts).filter(([, c]) => c.took !== true).map(([name]) => name);
          if (refused.length > 0) fail(`${v} refused ${J(refused)} in matrix.json and its row declares no lacks.`);
        }
        const rows = p?.options?.rows ?? [];
        for (const row of rows) {
          const first = order.find((v) => cells[v]?.options?.[row.name]?.took === true) ?? null;
          if (first !== null && first !== row.oldest) fail(`${row.name} declares oldest ${J(row.oldest)}; the first version of the matrix's order that took it is ${J(first)} (D5).`);
        }
      }
      const drawn = r.drawn ?? null;
      if (drawn === null) cantJudge(143, 'MEASURED_VERSIONS could not be read from machines-copy.ts');
      else if (J(drawn) !== J(versions.filter((v) => byVersion.get(v)?.measured?.exec === true))) fail(`the drawn list ${J(drawn)} is not main's exec list ${J(versions)} (D17).`);
      else if (drawn.length !== 9) fail(`the drawn list has ${String(drawn.length)} entries, not nine (D17).`);
    }
  }

  // --- 144. The pair -------------------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 144: ${message}`);
    const r = p?.rows ?? null;
    if (r === null) cantJudge(144, 'version.ts was not read');
    else {
      const pair = r.pair ?? [];
      if (pair.length < 90) cantJudge(144, `decideRemotePair was driven over ${String(pair.length)} cells`);
      for (const cell of pair) {
        const programs = PAIRS[cell.server] ?? null;
        const want = programs === null ? { kind: 'server-only' } : cell.program !== null && programs.includes(cell.program) ? { kind: 'measured' } : { kind: 'refused', server: cell.server, program: cell.program };
        if (J(cell.verdict) !== J(want)) fail(`decideRemotePair(${J(cell.server)}, ${J(cell.program)}) answered ${J(cell.verdict)}, not ${J(want)} (D25: server-only from 3.6, measured exactly for the pairs of §5.3, refused otherwise).`);
      }
    }
    const leaf = codeOf(LEAF);
    const plane = codeOf(PLANE);
    const prepare = codeOf(PREPARE);
    if (leaf === null) cantJudge(144, `${LEAF} is not there`);
    else {
      const imports = [...leaf.matchAll(/from\s+'([^']+)'/g)].map((m) => m[1]).filter((s) => !s.startsWith('node:'));
      if (J([...new Set(imports)].sort()) !== J(['../errors', '../tmux/version'])) fail(`${LEAF} imports ${J(imports)}; the leaf imports only ../tmux/version and ../errors, so anything may ask it without a cycle (D24).`);
      if (!/\bdecideRemotePair\s*\(/.test(leaf)) fail(`${LEAF} does not reach decideRemotePair (D25).`);
      const farPairOf = bodyOf(leaf, 'farPairOf');
      if (farPairOf === null || !/serverVersions\.get\(machineId\)\s*===\s*record\.server\s*\?\s*record\s*:\s*null/.test(farPairOf)) {
        fail('farPairOf does not answer the record ONLY while it was read against the server version this run last noted; a verdict about a server that restarted at another version would refuse the live connection for the rest of the run (§Attack F2).');
      }
    }
    if (plane === null) cantJudge(144, `${PLANE} is not there`);
    else {
      if (plane.includes("'-V'") || /\bexecRemoteShell\s*\(/.test(plane) || /\breadRemoteProgramVersion\s*\(/.test(plane)) {
        fail(`${PLANE} reads a far program's version itself; the ONE program read is Prepare's, and the precheck and openControlPlane only CONSULT the leaf (D3, §Attack F1).`);
      }
      const assertBody = bodyOf(plane, 'assertControlDialectMeasured');
      if (assertBody === null || !/if\s*\(\s*farPairBlocksLive\s*\(\s*machineId\s*\)\s*\)\s*\{\s*\n?\s*throw\b/.test(assertBody)) {
        fail('assertControlDialectMeasured does not consult farPairBlocksLive(machineId) and refuse; a reconnect on the client\'s own backoff would open a live connection across a refused pair (D3).');
      }
      const openBody = bodyOf(plane, 'openControlPlane');
      if (openBody === null) fail('openControlPlane is not declared.');
      else {
        const gate = openBody.search(/\bdecideRemoteControlGate\s*\(/);
        const consult = openBody.search(/\bfarPairBlocksLive\s*\(/);
        const spawn = openBody.search(/new\s+TmuxControlClient\b/);
        if (gate === -1 || consult === -1 || spawn === -1 || !(gate < consult && consult < spawn)) {
          fail('openControlPlane does not consult farPairBlocksLive after its version gate and before new TmuxControlClient (D3).');
        }
      }
    }
    if (prepare === null) cantJudge(144, `${PREPARE} is not there`);
    else {
      const body = bodyOf(prepare, 'prepareMachineOnce') ?? '';
      const read = body.search(/\breadRemoteProgramVersion\s*\(\s*ctx\s*\)/);
      if (read === -1) fail('prepareMachineOnce never reads the program beside a warm server (D3).');
      else {
        const before = body.slice(0, read);
        const guard = before.lastIndexOf('if (');
        const guardText = guard === -1 ? '' : before.slice(guard, guard + 120);
        if (!/if\s*\(\s*row\?\.programs\s*!==\s*undefined\s*\)/.test(guardText)) {
          fail(`the program read in Prepare stands behind ${J(guardText.split('\n')[0])}; it is read only when the server's row carries programs, so a machine that works today is sent nothing more (D3).`);
        }
      }
      if (!/\bnoteFarPair\s*\(/.test(body)) fail('prepareMachineOnce records no pair verdict (D3).');
      if (!/\bnoteFarServerVersion\s*\(\s*input\.machineId\s*,\s*version\s*\)/.test(body)) fail('prepareMachineOnce does not remember the version the gate read (D9, D24).');
    }
    const askers = filesNaming('assertFarPairUsable(').filter((f) => f !== LEAF);
    if (J(askers) !== J([SESSIONS, RESTORE, CORE].sort())) {
      fail(`assertFarPairUsable is asked in ${J(askers)}; it is asked in attachListedRemote, remoteCreate and the remote restore and NOWHERE ELSE (D4b: refusing in readyRemoteContext would take the Explorer away).`);
    }
    const core = codeOf(CORE);
    if (core !== null) {
      // A method of GmuxCore, so the function reader does not find it: the
      // body is read from the method's own head by matching braces.
      const attach = (() => {
        const m = /\n[ \t]*(?:private\s+|public\s+)?(?:async\s+)?attachListedRemote\s*\(/.exec(core);
        if (m === null) return null;
        const open = core.indexOf('{', core.indexOf(')', m.index + m[0].length));
        return open === -1 ? null : blockAt(core, open);
      })();
      if (attach === null || !/\bassertFarPairUsable\s*\(/.test(attach)) fail('attachListedRemote does not ask assertFarPairUsable (D4b).');
      else {
        const ask = attach.search(/\bassertFarPairUsable\s*\(/);
        const ready = attach.search(/\breadyRemoteContext\s*\(/);
        const spawn = attach.search(/this\.attachHost\.attach\s*\(/);
        if (ready === -1 || spawn === -1 || !(ready < ask && ask < spawn)) fail('attachListedRemote asks assertFarPairUsable before readyRemoteContext or after the attach itself (D4b: after the context, before the spawn, synchronously).');
      }
      const launch = /markMachineQuiet\(row\.id\)/.exec(core);
      if (launch === null) fail('the launch sign-in no longer marks a quiet machine; condition 144 cannot read its guard.');
      else {
        const line = core.slice(core.lastIndexOf('\n', launch.index) + 1, core.indexOf('\n', launch.index));
        if (!/if\s*\(\s*result\.class\s*!==\s*'program-refused'\s*\)\s*markMachineQuiet/.test(line)) {
          fail(`the launch sign-in marks a machine quiet on ${J(line.trim())}; a program-refused machine ANSWERED, and marking it quiet writes every row unknown (§Attack F3).`);
        }
      }
    }
    const ready = codeOf(READY);
    if (ready !== null && /\bassertFarPairUsable\b|\bfar-tmux\b/.test(ready)) fail(`${READY} asks the pair; the Explorer, saving and every read work across it (D4b).`);
    const restore = codeOf(RESTORE);
    if (restore !== null) {
      const ask = restore.search(/\bassertFarPairUsable\s*\(/);
      const boot = restore.search(/await\s+ensureRemoteServer\s*\(\s*ctx\s*\)/);
      if (ask === -1 || boot === -1 || ask < boot) fail('the remote restore asks assertFarPairUsable BEFORE its ensureRemoteServer; a restore after a reboot would be refused by a verdict about the server that is gone (§Attack F4).');
    }
    const forgetters = filesNaming('forgetFarTmux(').filter((f) => f !== LEAF).sort();
    if (J(forgetters) !== J([IPC, REMOVAL].sort())) fail(`forgetFarTmux is called in ${J(forgetters)}; it stands beside both forgetRowFacts calls, in removal.ts and ipc.ts (D24).`);
  }

  // --- 145. The born server's version ------------------------------------------
  {
    const fail = (message) => failures.push(`condition 145: ${message}`);
    const runs = p?.setUp?.runs ?? [];
    const by = (label) => runs.find((r) => r.label === label) ?? null;
    if (runs.length === 0) cantJudge(145, 'ensureRemoteServer was not driven');
    else {
      if (p.setUp.scratchGone !== true) fail('the stand-in\'s scratch directory was left behind.');
      const dis = by('born-disagrees');
      if (dis === null) cantJudge(145, 'the born-disagrees run is missing');
      else {
        const sent = dis.sent ?? [];
        const bootAt = sent.indexOf(dis.bootLine);
        const readAt = sent.indexOf('display-message -p #{version}');
        const firstSet = sent.findIndex((s) => s.startsWith('set-option'));
        if (bootAt === -1 || readAt === -1 || readAt < bootAt) fail(`a born server was not asked #{version} after the boot line: sent ${J(sent)} (D9).`);
        if (firstSet !== -1) fail(`a born server reporting 3.2a under a program that said 3.7c was sent ${J(sent[firstSet])}; zero set-options are sent on a disagreement (D9).`);
        if (dis.thrown?.name !== 'RemoteTmuxRefused' || dis.thrown?.refusal?.kind !== 'disagrees') fail(`the disagreement threw ${J(dis.thrown ?? dis.threw)}, not RemoteTmuxRefused({ kind: 'disagrees' }) (D9).`);
        if (dis.thrown?.born !== true) fail('the disagreement does not say the server it started is there (D9: it stays, empty).');
        if (J(dis.thrown?.refusal) !== J({ kind: 'disagrees', said: '3.7c', ran: '3.2a' })) fail(`the disagreement carries ${J(dis.thrown?.refusal)} (D9).`);
        if (dis.noted !== '3.2a') fail(`after the re-read the machine's noted version is ${J(dis.noted)}, not the version the server RUNS (D9, D24).`);
        // PHASE 342'S SECOND FIX ROUND. The disagreement is remembered, keyed
        // by the version the server ran as, so the same program read again
        // beside that server is said as sentence (4) and never as an update.
        if (J(dis.disagreement) !== J({ said: '3.7c', ran: '3.2a' })) fail(`the disagreement was remembered as ${J(dis.disagreement)}; the next Prepare of that warm server would say the program was updated (the second fix round).`);
        if (dis.pairLineAfterLie !== "This machine's tmux is not the version it says.") fail(`the same lying program read again beside the server it started is said ${J(dis.pairLineAfterLie)}; it is sentence (4)'s line, never "updated while its sessions kept running" (the second fix round).`);
      }
      const agreed = by('born-agrees');
      if (agreed !== null && agreed.disagreement !== null) fail(`a born server that agrees with its program left ${J(agreed.disagreement)} remembered (the second fix round).`);
      {
        const prepareCode = codeOf(PREPARE);
        const prepBody = prepareCode === null ? null : bodyOf(prepareCode, 'prepareMachineOnce');
        if (prepBody !== null && !/const\s+lies\s*=\s*farPairIsDisagreement\s*\(\s*input\.machineId\s*\)/.test(prepBody)) fail("Prepare's pair arm does not ask whether the refused program is one this run saw lie about its version (the second fix round).");
      }
      const noted = by('born-noted');
      if (noted === null) cantJudge(145, 'the born-noted run is missing');
      else {
        if (!(noted.sent ?? []).includes('display-message -p #{version}')) fail('a born server with no version to compare with (a restore or a create) was not asked its version; the re-read is made whatever the caller passed (§Attack F4).');
        if (noted.noted !== '3.4') fail(`the re-read noted ${J(noted.noted)}, not 3.4 (D9, D24).`);
        if (J(noted.pair) !== J({ server: '3.4', program: '3.4', kind: 'measured' })) fail(`the re-read recorded the pair ${J(noted.pair)}, not (3.4, 3.4) measured, which clears a stale refusal (§Attack F4).`);
        if (noted.resolved === null) fail(`a born server that agrees with nothing threw: ${J(noted.threw)}.`);
      }
      const agrees = by('born-agrees');
      if (agrees !== null && agrees.resolved === null) fail(`a born server that reports what its program said threw: ${J(agrees.threw)}.`);
    }
    const server = codeOf(SERVER);
    const body = server === null ? null : bodyOf(server, 'ensureRemoteServer');
    if (body === null) cantJudge(145, 'ensureRemoteServer is not declared');
    else {
      const read = body.search(/execOn\s*\(\s*ctx\s*,\s*\[\s*'display-message'\s*,\s*'-p'\s*,\s*'#\{version\}'\s*\]\s*\)/);
      const firstSet = body.search(/\bsetOrRefused\s*\(|\bsetOptionArgs\s*\(/);
      if (read === -1) fail('ensureRemoteServer never sends display-message -p #{version} to a server it started (D9).');
      else if (firstSet !== -1 && read > firstSet) fail('the born re-read stands after the first option write (D9: before any option).');
      const readLine = read === -1 ? '' : body.slice(body.lastIndexOf('\n', read) + 1, body.indexOf('\n', read));
      if (/how\.version/.test(readLine)) fail(`the born re-read is conditional on how.version (${J(readLine.trim())}); it is made on every born server (§Attack F4).`);
      if (!/\bnoteFarServerVersion\s*\(\s*ctx\.machineId\s*,\s*ran\s*\)/.test(body) || !/\bnoteFarPair\s*\(\s*ctx\.machineId\s*,\s*ran\s*,\s*ran\s*\)/.test(body)) fail('the born re-read does not note the version and record the pair (ran, ran) (D9, D24).');
      if (!/new\s+RemoteTmuxRefused\s*\(\s*\{\s*kind:\s*'disagrees'/.test(body)) fail('ensureRemoteServer never throws RemoteTmuxRefused on a disagreement (D9).');
    }
  }

  // --- 146. The refusal path, driven ---------------------------------------------
  {
    const fail = (message) => failures.push(`condition 146: ${message}`);
    const runs = p?.setUp?.runs ?? [];
    const by = (label) => runs.find((r) => r.label === label) ?? null;
    const s = p?.sentences ?? null;
    if (runs.length === 0) cantJudge(146, 'ensureRemoteServer was not driven');
    else {
      const listOrder = (p?.options?.rows ?? []).map((r) => r.name);
      for (const v of MEASURED) {
        const run = by(`warm-${v}`);
        if (run === null) {
          cantJudge(146, `the warm ${v} run is missing`);
          continue;
        }
        if (run.resolved === null) {
          fail(`a warm ${v} server refusing exactly what its row lacks ended in ${J(run.threw)}; it ends prepared (D6, D7).`);
          continue;
        }
        const refused = run.resolved.refused ?? [];
        const names = refused.map((r) => r.name).sort();
        if (J(names) !== J([...(LACKS[v] ?? [])].sort())) fail(`${v} records refusals ${J(names)}, not ${J(LACKS[v] ?? [])} (D7).`);
        if (refused.some((r) => r.expected !== true)) fail(`${v} records a refusal as unexpected: ${J(refused)}; every refusal its row lacks is expected and said nowhere (D7).`);
        const ms = refused.find((r) => r.name === 'mode-style');
        if (ms !== undefined && ms.outcome !== 'fallback') fail(`${v}'s mode-style refusal ended ${J(ms.outcome)}; the fallback took on every measured version (D5).`);
        const sent = run.sent ?? [];
        const first = sent.find((x) => x.startsWith('set-option'));
        if (first !== 'set-option -g history-limit 25000') fail(`${v} was sent ${J(first)} first, not history-limit (D4).`);
        if (OLDER.includes(v) && !sent.includes('set-option -g mode-style bg=default,fg=default')) fail(`${v} was never sent mode-style's fallback (D5).`);
        const read = run.resolved.options.map((o) => o.name);
        const want = listOrder.filter((n) => !refused.some((r) => r.name === n && r.outcome === 'skipped'));
        if (J(read) !== J(want)) fail(`${v}'s read-back is ${J(read)}, not SERVER_OPTIONS' order without the skipped rows ${J(want)} (D4, the row's settings list reads as today).`);
        if (OLDER.includes(v)) {
          const msRead = run.resolved.options.find((o) => o.name === 'mode-style');
          if (msRead === undefined || msRead.wanted !== 'bg=default,fg=default' || msRead.agrees !== true) fail(`${v}'s mode-style is read back ${J(msRead)}; a fallback row is read back against its fallback (D6).`);
        }
        if (run.settingsRefusal !== null) fail(`${v} ended with a settings refusal recorded: ${J(run.settingsRefusal)}; a set-up that holds every required row clears it.`);
      }
      const optional = by('warm-3.7c-refuses-allow-passthrough');
      if (optional === null) cantJudge(146, 'the unexpected optional refusal run is missing');
      else if (optional.resolved === null) fail(`3.7c refusing allow-passthrough ended in ${J(optional.threw)}; an optional refusal is skipped and the machine prepared (D7).`);
      else if (J(optional.resolved.refused) !== J([{ name: 'allow-passthrough', expected: false, outcome: 'skipped' }])) fail(`3.7c refusing allow-passthrough records ${J(optional.resolved.refused)}; it is one unexpected skip, which appends sentence (2) (D7).`);
      const req = by('warm-3.7c-refuses-remain-on-exit');
      if (req === null) cantJudge(146, 'the required refusal run is missing');
      else {
        const sent = req.sent ?? [];
        const at = sent.indexOf('set-option -g remain-on-exit failed');
        if (req.thrown?.name !== 'RemoteTmuxRefused' || req.thrown?.refusal?.kind !== 'required' || req.thrown?.refusal?.name !== 'remain-on-exit') fail(`3.7c refusing remain-on-exit ended ${J(req.thrown ?? req.threw ?? 'prepared')}; a required refusal stops the set-up with RemoteTmuxRefused (D6).`);
        if (!sent.includes('set-option -g history-limit 25000') || sent.indexOf('set-option -g history-limit 25000') > at) fail('history-limit was not sent before the refused row (D4).');
        if (at !== -1 && sent.length !== at + 1) fail(`after the refusal ${J(sent.slice(at + 1))} was still sent; nothing is sent after a required refusal (D6).`);
        if (!String(req.thrown?.detail ?? '').includes('3.7c') || !String(req.thrown?.detail ?? '').includes("keep a session's screen when its program fails")) fail(`the required refusal's detail is ${J(req.thrown?.detail)}; it names the version and the purpose (D10).`);
        if (req.thrown?.headline !== "This machine's tmux is too old for Tortie.") fail(`the required refusal's headline is ${J(req.thrown?.headline)} (D10).`);
        if (req.settingsRefusal?.name !== 'remain-on-exit' || req.settingsRefusal?.server !== '3.7c') fail(`the required refusal was recorded as ${J(req.settingsRefusal)}; a create asks it before its create line (the fix round).`);
      }
      // The fix round: a required row taken but read back as another value, and
      // exit-empty refused on the boot line.
      const kept = by('warm-3.7c-history-not-kept');
      if (kept === null) cantJudge(146, 'the not-kept run is missing');
      else if (kept.thrown?.name !== 'RemoteTmuxRefused' || kept.thrown?.refusal?.name !== 'history-limit') fail(`a server that took history-limit and read back 2000 ended ${J(kept.thrown ?? kept.threw ?? 'prepared')}; it is refused as sentence (1) (the fix round).`);
      else if (kept.settingsRefusal?.name !== 'history-limit') fail(`the not-kept refusal was recorded as ${J(kept.settingsRefusal)}.`);
      const boot = by('born-refuses-exit-empty');
      if (boot === null) cantJudge(146, 'the boot-line refusal run is missing');
      else {
        if (boot.thrown?.name !== 'RemoteTmuxRefused' || boot.thrown?.refusal?.name !== 'exit-empty') fail(`exit-empty refused on the boot line ended ${J(boot.thrown ?? boot.threw ?? 'prepared')}; it is that row's refusal, sentence (1) (the fix round).`);
        if ((boot.sent ?? []).some((x) => x.startsWith('set-option') || x.startsWith('display-message'))) fail(`after the boot line's refusal ${J(boot.sent)} was still sent.`);
      }
      const fb = by('warm-3.2a-refuses-fallback');
      if (fb !== null && fb.resolved !== null) {
        const ms = (fb.resolved.refused ?? []).find((r) => r.name === 'mode-style');
        if (ms === undefined || ms.outcome !== 'skipped' || ms.expected !== false) fail(`a refused fallback records ${J(ms)}; it is a skip and never expected, because every measured version took the fallback.`);
      }
    }
    // PHASE 342'S FIX ROUND. A refusal recorded by one set-up is CLEARED by a
    // later set-up of the same machine that holds every row, so a create is
    // refused only while the server still refuses.
    {
      const first = by('refused-then-held-first');
      const second = by('refused-then-held-second');
      if (first === null || second === null) cantJudge(146, 'the refused-then-held runs are missing');
      else {
        if (first.settingsRefusal?.name !== 'mouse') fail(`a set-up refused mouse and recorded ${J(first.settingsRefusal)}; the refusal is recorded before it is thrown, for the create that asks it (the fix round).`);
        if (second.resolved === null) fail(`a later set-up of the same machine that holds every row ended ${J(second.threw)} (the fix round).`);
        else if (second.settingsRefusal !== null) fail(`a later set-up that held every row left ${J(second.settingsRefusal)} recorded; it is cleared, so a create may start one again (the fix round).`);
      }
    }
    // PHASE 342'S SECOND FIX ROUND. A row Tortie cannot do without whose write
    // FAILED in words tmux never uses is read back ONCE: a server that holds
    // another value is that row's refusal, sentence (1), recorded for the
    // create; one that holds the wanted value, or answers nothing, is thrown as
    // it came with nothing recorded (D6 reads no words). An optional row is
    // never read back. The verifier measured the gap: chip Ready, and a create
    // started a session whose remain-on-exit read off.
    {
      const notHeld = by('warm-3.7c-other-words-not-held');
      const held = by('warm-3.7c-other-words-held');
      const unread = by('warm-3.7c-other-words-unread');
      const optional = by('warm-3.7c-other-words-optional');
      const WRITE = 'set-option -g remain-on-exit failed';
      const READ = 'show-options -gv remain-on-exit';
      if (notHeld === null || held === null || unread === null || optional === null) cantJudge(146, 'the other-words runs are missing');
      else {
        if (notHeld.thrown?.name !== 'RemoteTmuxRefused' || notHeld.thrown?.refusal?.name !== 'remain-on-exit') fail(`a required row refused in other words, read back as off, ended ${J(notHeld.thrown ?? notHeld.threw ?? 'prepared')}; a server that holds another value is that row's refusal, sentence (1) (the second fix round).`);
        else if (notHeld.settingsRefusal?.name !== 'remain-on-exit') fail(`that refusal was recorded as ${J(notHeld.settingsRefusal)}; a create asks it (the second fix round).`);
        const nhSent = notHeld.sent ?? [];
        const nhAt = nhSent.indexOf(WRITE);
        if (nhAt === -1 || J(nhSent.slice(nhAt + 1)) !== J([READ])) fail(`after the failed write ${J(nhAt === -1 ? nhSent : nhSent.slice(nhAt + 1))} was sent; the row is read back once and nothing else is sent (the second fix round).`);
        for (const [label, run] of [['holding the wanted value', held], ['answering nothing', unread]]) {
          if (run.resolved !== null || run.thrown?.name === 'RemoteTmuxRefused' || run.threw === null) fail(`a required row refused in other words and ${label} ended ${J(run.thrown ?? run.threw ?? 'prepared')}; it is thrown as it came (D6).`);
          if (run.settingsRefusal !== null) fail(`a required row refused in other words and ${label} recorded ${J(run.settingsRefusal)}; nothing is known about the option, so nothing is recorded.`);
        }
        if (optional.resolved !== null || optional.thrown?.name === 'RemoteTmuxRefused' || optional.threw === null) fail(`an optional row refused in other words ended ${J(optional.thrown ?? optional.threw ?? 'prepared')}; it is thrown as it came, as today (D6).`);
        if ((optional.sent ?? []).some((x) => x.startsWith('show-options'))) fail('an optional row refused in other words was read back; only a row Tortie cannot do without is.');
      }
      const door = p?.setUp?.startDoor ?? null;
      if (door === null || door.present !== true) cantJudge(146, 'readyContextToStart was not driven');
      else {
        const said = String(door.afterBoot?.message ?? '');
        if (!said.includes('would not keep running with no session open, so Tortie will not start sessions there.')) fail(`a create after the boot line's refusal of exit-empty is answered ${J(said)}; it is sentence (1), never "has not signed in" (the second fix round).`);
        if (!String(door.control?.message ?? '').includes('Tortie has not signed in to that machine yet')) fail(`a machine with no refusal recorded is answered ${J(door.control?.message ?? null)} at the create's door; it is "has not signed in", as it always was.`);
        if (!String(door.afterDisagreement?.message ?? '').includes("This machine's tmux is not the version it says.")) fail(`a create after a server Tortie started ran as another version than its program said is answered ${J(door.afterDisagreement?.message ?? null)}; it is sentence (4)'s line, never "has not signed in" (the second fix round).`);
      }
      const sessionsCode = codeOf(SESSIONS);
      const restoreCode = codeOf(RESTORE);
      const door2 = sessionsCode === null ? null : bodyOf(sessionsCode, 'readyContextToStart');
      if (door2 === null) cantJudge(146, 'readyContextToStart is not declared');
      else if (!/try\s*\{\s*return\s+readyRemoteContext\s*\(\s*machineId\s*\)\s*;\s*\}\s*catch\s*\(\s*err\s*\)\s*\{\s*assertFarSettingsHeld\s*\(\s*machineId\s*\)\s*;\s*assertFarVersionAgrees\s*\(\s*machineId\s*\)\s*;\s*throw\s+err\s*;\s*\}/.test(door2)) fail('readyContextToStart does not ask the recorded refusal and the recorded disagreement ONLY when the context was refused; a ready machine reaches the create\'s own ask before its create line (the second fix round).');
      const create = sessionsCode === null ? null : bodyOf(sessionsCode, 'remoteCreate');
      if (create !== null && !/const\s+ctx\s*=\s*readyContextToStart\s*\(\s*input\.machineId\s*\)/.test(create)) fail('remoteCreate does not reach its context through readyContextToStart (the second fix round).');
      if (restoreCode !== null && !/const\s+ctx\s*=\s*readyContextToStart\s*\(\s*machineId\s*\)/.test(restoreCode)) fail('the remote restore does not reach its context through readyContextToStart (the second fix round).');
      const server = codeOf(SERVER);
      const refuse = server === null ? null : bodyOf(server, 'refuseIfNotHeld');
      if (refuse === null) cantJudge(146, 'refuseIfNotHeld is not declared');
      else if (!/machineClassOf\s*\(\s*err\s*\)\s*!==\s*null\s*\)\s*return/.test(refuse) || !/payload\.code\s*!==\s*'UNKNOWN'/.test(refuse)) fail('refuseIfNotHeld reads back after a failure a taxonomy class placed; a link that dropped or a server that is gone proves nothing about the option (the second fix round).');
    }
    // PHASE 342'S FIX ROUND. A create asks the recorded refusal SYNCHRONOUSLY,
    // beside the pair, immediately before its create line, and NOTHING ELSE asks
    // it: an attach opens a session already running there, and refusing it
    // would hide a person's running work, which is worse than today.
    {
      const sessionsCode = codeOf(SESSIONS);
      const coreCode = codeOf(CORE);
      const askers = filesNaming('assertFarSettingsHeld(').filter((f) => f !== LEAF);
      if (J(askers) !== J([SESSIONS])) fail(`assertFarSettingsHeld is asked in ${J(askers)}; a create asks it, in remote-sessions.ts, and nothing else does (the fix round).`);
      if (coreCode !== null && /\bassertFarSettingsHeld\b/.test(coreCode)) fail('the attach asks assertFarSettingsHeld; an attach opens a session already running there, and refusing it would hide his running work (the fix round).');
      const create = sessionsCode === null ? null : bodyOf(sessionsCode, 'remoteCreate');
      if (create === null) cantJudge(146, 'remoteCreate is not declared');
      else {
        const pair = create.search(/\bassertFarPairUsable\s*\(\s*input\.machineId\s*\)/);
        const held = create.search(/\bassertFarSettingsHeld\s*\(\s*input\.machineId\s*\)/);
        const line = create.search(/\bremoteCreateArgs\s*\(/);
        if (held === -1) fail('remoteCreate never asks assertFarSettingsHeld, so a session starts on a server Prepare said it would not use (the fix round, major 1).');
        else if (pair === -1 || line === -1 || !(pair < held && held < line)) fail('remoteCreate does not ask assertFarSettingsHeld beside the pair and before its create line is composed (the fix round).');
        else if (/\bawait\b/.test(create.slice(held, line))) fail('remoteCreate awaits between assertFarSettingsHeld and its create line; the ask is synchronous with nothing awaited before the create (the fix round).');
        if (!/await\s+ensureRemoteServer\s*\(\s*ctx\s*\)\s*\.catch\s*\(\s*throwAsSessionError\s*\)/.test(create)) fail("remoteCreate's set-up does not answer a refusal through throwAsSessionError; it reached a person as Electron's prefix and a class name in front of the sentence (the fix round).");
      }
      const restoreCode = codeOf(RESTORE);
      if (restoreCode !== null && !/await\s+ensureRemoteServer\s*\(\s*ctx\s*\)\s*\.catch\s*\(\s*throwAsSessionError\s*\)/.test(restoreCode)) fail("the remote restore's set-up does not answer a refusal through throwAsSessionError (the fix round).");
      const a = p?.asSession ?? null;
      if (a === null || a.present !== true) cantJudge(146, 'throwAsSessionError was not driven');
      else {
        if (a.isPlainRefusal || a.payload === null) fail('throwAsSessionError threw the plain RemoteTmuxRefused, which crosses the invoke boundary as "Error invoking remote method …" (the fix round).');
        else if (a.payload.message !== a.refusedMessage) fail(`throwAsSessionError's message is ${J(a.payload.message)}, not the refusal's own sentence ${J(a.refusedMessage)} (the fix round).`);
        if (a.otherPassedThrough !== true) fail('throwAsSessionError changed a failure that was not a refusal; every other failure is thrown exactly as it came.');
      }
    }
    // PHASE 342'S FIX ROUND. What Prepare answers: a server that is not the
    // version its program said is drawn as the version it RUNS; a failure the
    // taxonomy places never draws a gmux error's JSON (the ssh command line) as
    // the hover; and a prepared answer carries sentence (2) alone as `note`,
    // which the Ready hover and Add a machine's last step draw.
    {
      const prepareCode = codeOf(PREPARE);
      const body = prepareCode === null ? null : bodyOf(prepareCode, 'prepareMachineOnce');
      if (body === null) cantJudge(146, 'prepareMachineOnce is not declared');
      else {
        if (!/version:\s*err\.refusal\.kind\s*===\s*'disagrees'\s*\?\s*err\.refusal\.ran\s*:\s*version/.test(body)) fail("Prepare draws a server that is not the version it says as the version its program CLAIMED, beside a sentence saying that version is not true (the fix round).");
        if (/detail:\s*err\s+instanceof\s+GmuxError\s*\?\s*sentenceOf\s*\(\s*err\s*\)/.test(body)) fail("Prepare's failure arm draws a gmux error's message, its whole payload as JSON with the ssh command line inside, as the row's hover (the fix round).");
        if (!/detail:\s*payload\s*!==\s*null\s*&&\s*payload\.code\s*!==\s*'UNKNOWN'\s*\?\s*payload\.message\s*:\s*copy\.detail/.test(body)) fail("Prepare's failure arm does not draw the payload's own sentence, or the taxonomy's for the exec plane's catch-all (the fix round).");
        const unexpected = body.search(/server\.refused\.some\s*\(\s*\(\s*one\s*\)\s*=>\s*!one\.expected\s*\)/);
        if (unexpected === -1) fail('Prepare composes sentence (2) from something other than an unexpected refusal (D7).');
        if (!/\n\s*note\s*\n?\s*\}/.test(body) && !/,\s*note\s*\}/.test(body)) fail('the prepared answer does not carry sentence (2) alone as note, so the Ready hover and Add a machine draw it nowhere (the fix round, minor).');
      }
      const status = codeOf('src/renderer/settings/machine-status.ts');
      if (status !== null && !/signIn\?\.note/.test(status)) fail("the row's Ready arm does not read the sign-in's note (the fix round).");
      const add = codeOf('src/renderer/settings/AddMachine.tsx');
      if (add !== null && !/result\?\.note/.test(add)) fail("Add a machine's last step does not draw the prepared answer's note (the fix round).");
    }
    // The sentences, and never "could not reach".
    if (s === null) cantJudge(146, 'the four sentences were not composed');
    else {
      const all = [s.required, s.requiredHistory, s.requiredStaysUp, s.requiredScrolling, s.pair, s.disagrees].flatMap((x) => [x?.headline ?? '', x?.detail ?? '']).concat([s.setting ?? '', s.settingNoVersion ?? '']);
      for (const text of all) {
        if (text === '') fail('a sentence of D10 composed as nothing.');
        if (/could not reach/i.test(text)) fail(`a sentence says "could not reach": ${J(text)} (D10: a machine that answered is never said unreached).`);
      }
      if (s.required?.detail !== "tmux 3.7c would not keep a session's screen when its program fails, so Tortie will not start sessions there.") fail(`sentence (1) reads ${J(s.required?.detail)} (D10).`);
      if (s.requiredHistory?.detail !== 'tmux 3.2a would not keep 25,000 lines of each session, so Tortie will not start sessions there.') fail(`sentence (1) for history-limit reads ${J(s.requiredHistory?.detail)} (D10).`);
      if (s.setting !== "tmux 3.7c on this machine is too old for one of Tortie's settings, so a session there can look a little different from one on this Mac.") fail(`sentence (2) reads ${J(s.setting)} (D10).`);
      if (s.pair?.headline !== "This machine's tmux was updated while its sessions kept running." || s.pair?.detail !== 'Tortie has not measured tmux 3.6b with the tmux 3.5a that still runs them, so it opens no session there. After that machine restarts, Tortie can restore them.') fail(`sentence (3) reads ${J(s.pair)} (D10, §Attack F5).`);
      if (s.disagrees?.headline !== "This machine's tmux is not the version it says." || s.disagrees?.detail !== 'It says 3.7c and runs as 3.2a, so Tortie will not use it.') fail(`sentence (4) reads ${J(s.disagrees)} (D10).`);
      if (s.classCopy !== null && s.classCopy?.alarm !== false) fail('program-refused is alarming; only a changed host key is (D10).');
    }
    const server = codeOf(SERVER);
    if (server !== null) {
      const set = bodyOf(server, 'setOrRefused');
      if (set === null || !/if\s*\(\s*isOptionRefusal\s*\(\s*said\s*,\s*row\.name\s*,\s*value\s*\)\s*\)\s*return\s+false\s*;/.test(set)) fail('setOrRefused does not read a refusal through isOptionRefusal and throw anything else as today (D6).');
      const body = bodyOf(server, 'ensureRemoteServer') ?? '';
      if (!/for\s*\(\s*const\s+row\s+of\s+SERVER_OPTIONS\s*\)\s*\{\s*\n?\s*if\s*\(\s*skipped\.has\(\s*row\.name\s*\)\s*\)\s*continue\s*;/.test(body)) fail("the read-back does not walk SERVER_OPTIONS in its own order, skipping the skipped rows; the row's settings list would read history-limit first (D4).");
      if (!/for\s*\(\s*const\s+row\s+of\s+remoteBootOptions\(\)\s*\)/.test(body)) fail('the write loop does not walk remoteBootOptions() (D4).');
    }
    const prepare = codeOf(PREPARE);
    if (prepare !== null) {
      const body = bodyOf(prepare, 'prepareMachineOnce') ?? '';
      const catchAt = body.lastIndexOf('} catch (err) {');
      const tail = catchAt === -1 ? '' : body.slice(catchAt);
      const refused = tail.search(/if\s*\(\s*err\s+instanceof\s+RemoteTmuxRefused\s*\)\s*\{/);
      const taxonomy = tail.search(/\bclassOfFailure\s*\(\s*err\s*\)/);
      if (refused === -1 || taxonomy === -1 || refused > taxonomy) fail("Prepare asks the taxonomy before it asks for RemoteTmuxRefused, which reads tmux's refusal of a setting as a machine it could not reach (D6, D10).");
      if (!/class:\s*'program-refused'/.test(tail)) fail("Prepare's catch answers no program-refused class (D10).");
    }
  }

  // --- 147. Scroll-back's entry -----------------------------------------------------
  {
    const fail = (message) => failures.push(`condition 147: ${message}`);
    const e = p?.entry ?? null;
    if (e === null || e.present !== true) cantJudge(147, 'scroll.ts exports no enterCopyModeArgs');
    else {
      if (J(e.local) !== J(['copy-mode', '-e', '-t', '$7'])) fail(`enterCopyModeArgs for this Mac's runner answers ${J(e.local)}; it is today's four elements byte for byte (D20).`);
      if (J(e.remote) !== J(['copy-mode', '-e', '-H', '-t', '$7'])) fail(`enterCopyModeArgs for a runner that names a server answers ${J(e.remote)}; it is copy-mode -e -H -t <target> (D11).`);
      if (J(e.orderedRemote) !== J(['copy-mode', '-e', '-H', '-t', '$7'])) fail(`enterCopyModeArgs for an ordered machine runner answers ${J(e.orderedRemote)} (D11).`);
      if (e.fourAdmitted?.ok !== false) fail(`the table admits copy-mode -e -t $1 (${J(e.fourAdmitted)}); the entry is ONE spelling, with -H (D11).`);
      if (e.fiveAdmitted?.ok !== true || e.fiveAdmitted?.shape !== 'enter-copy-mode') fail(`the table answers ${J(e.fiveAdmitted)} for copy-mode -e -H -t $1; it is the enter-copy-mode row (D11).`);
      if (J([...(e.hRows ?? [])].sort()) !== J(['enter-copy-mode', 'type-bytes'])) fail(`-H stands in the rows ${J(e.hRows)}; it stands in exactly enter-copy-mode and type-bytes (D11).`);
    }
    const shapes = data.phase3201?.shapes ?? [];
    const row = shapes.find((r) => r.id === 'enter-copy-mode');
    if (row !== undefined && J(row.slots) !== J(['copy-mode', '-e', '-H', '-t', 'target'])) fail(`the carriage's enter-copy-mode row is ${J(row.slots)}; it is [copy-mode, -e, -H, -t, TARGET] (D11).`);
    const scroll = codeOf(SCROLL);
    if (scroll === null) cantJudge(147, `${SCROLL} is not there`);
    else {
      const fn = bodyOf(scroll, 'enterCopyModeArgs') ?? '';
      if (!/run\.server\s*===\s*undefined\s*\?\s*\[\s*'copy-mode'\s*,\s*'-e'\s*,\s*'-t'\s*,\s*target\s*\]\s*:\s*\[\s*'copy-mode'\s*,\s*'-e'\s*,\s*'-H'\s*,\s*'-t'\s*,\s*target\s*\]/.test(fn)) {
        fail("enterCopyModeArgs is not the one branch on run.server, four elements for this Mac and -H for a machine (D11, D20).");
      }
      const outside = stripComments(scroll.replace(fn, ''));
      const literals = (outside.match(/'copy-mode'/g) ?? []).length;
      if (literals > 0) fail(`${SCROLL} spells 'copy-mode' ${String(literals)} time(s) outside enterCopyModeArgs; the four entry sites call the helper and no other literal stands (D11).`);
      // The declaration's own head stands outside the body read above; it is
      // not a call, so it is not counted.
      const calls = (outside.match(/(?<!function\s+)\benterCopyModeArgs\s*\(/g) ?? []).length;
      if (calls !== 4) fail(`${SCROLL} calls enterCopyModeArgs ${String(calls)} time(s), not at its four entry sites (D11).`);
      const hOutside = (outside.match(/'-H'/g) ?? []).length;
      if (hOutside > 0) fail(`${SCROLL} spells '-H' outside enterCopyModeArgs (D30).`);
    }
    const shapesCode = codeOf(SHAPES);
    if (shapesCode !== null && !/argv:\s*\[\s*word\('copy-mode'\)\s*,\s*word\('-e'\)\s*,\s*word\('-H'\)\s*,\s*word\('-t'\)\s*,\s*TARGET\s*\]/.test(shapesCode)) {
      fail(`${SHAPES} does not spell the enter-copy-mode row as [copy-mode, -e, -H, -t, TARGET] (D11).`);
    }
  }

  // --- 148. The far names and the read quirks -----------------------------------------
  {
    const fail = (message) => failures.push(`condition 148: ${message}`);
    const n = p?.names ?? null;
    if (n === null) cantJudge(148, 'remote-sessions.ts or remote-capsule.ts was not read');
    else {
      const want = { 'cost $HOME': 'cost _HOME', $: '_', '$HOME notes': '_HOME notes', 'plain name': 'plain name', 'a$b$c': 'a_b_c', taken: 'cost _HOME-2' };
      for (const [input, got] of n.farName ?? []) {
        if (got !== want[input]) fail(`farTmuxName(${J(input)}) answers ${J(got)}, not ${J(want[input])} (D12: $ becomes _, never -, which rename-session reads as flags).`);
        if (typeof got === 'string' && (got.startsWith('-') || got.includes('$'))) fail(`farTmuxName(${J(input)}) answers ${J(got)}, which holds $ or begins with - (D12, §Attack M-A4).`);
      }
      if (n.dollarFixture !== true) cantJudge(148, 'build/fixtures/p342/dollar-3.4.json is not committed');
      else {
        const driven = n.undoDriven ?? [];
        if (driven.length < 13) fail(`undoDollarEscape was driven over ${String(driven.length)} values, not §14 M9's thirteen and more.`);
        for (const row of driven) {
          if (row.answer34 !== null && row.undone !== row.value) fail(`undoDollarEscape(${J(row.answer34)}) answers ${J(row.undone)}, not the stored ${J(row.value)} (D13).`);
          // A value whose stored form already holds a backslash before such a
          // dollar is the one the undo WOULD change, which is exactly why it
          // stands behind 3.4's quirk alone; every other value 3.3a answered
          // as stored comes through it whole.
          if (row.answer33 !== null && !/\\\$[A-Za-z_{]/.test(row.value) && row.undone33 !== row.value) fail(`undoDollarEscape over 3.3a's ${J(row.answer33)} answers ${J(row.undone33)}; a value no version changed is kept (D13).`);
        }
      }
      for (const [input, got] of n.undoKeepsOthers ?? []) {
        if (got !== input) fail(`undoDollarEscape(${J(input)}) answers ${J(got)}; only a backslash before $ and a letter, _ or { is removed (D13).`);
      }
      if (n.capFixtures !== true) cantJudge(148, 'build/fixtures/p342/capj-3.2a.txt or capj-3.3a.txt is not committed');
      else {
        const st = n.stripped ?? {};
        if (st.equalAfterStrip !== true) fail("stripJoinedPadding over 3.2a's joined capture does not read as 3.3a's capture less a line's own trailing spaces, compared as the text a person sees (D14).");
        if (st.neverWider !== true) fail("a line of 3.2a's joined capture is still wider than 3.3a's after stripJoinedPadding (D14).");
        if (!(st.padded32 > st.padded33)) fail(`the fixtures pad ${String(st.padded32)} lines on 3.2a and ${String(st.padded33)} on 3.3a; 3.2a pads every line (§14 M10).`);
        if (st.keepsOwn !== true) fail("stripJoinedPadding strips more than trailing ASCII spaces (D14).");
      }
    }
    // A regular expression literal is blanked by stripComments, so the two
    // clauses that read one read the raw text, inside the function's own body
    // (which holds no comment) or as one whole call.
    const textOfFile = (file) => files.find((one) => one.file === file)?.text ?? null;
    const sessions = codeOf(SESSIONS);
    if (sessions === null) cantJudge(148, `${SESSIONS} is not there`);
    else {
      const fn = bodyOf(textOfFile(SESSIONS), 'farTmuxName') ?? '';
      if (!fn.includes("sanitizeSessionName(display).replace(/\\$/g, '_')")) fail("farTmuxName does not map every $ to _ before it dedupes (D12).");
      const calls = (sessions.match(/(?<!function\s+)\bfarTmuxName\s*\(/g) ?? []).length;
      if (calls < 2) fail(`farTmuxName is called ${String(calls)} time(s) in ${SESSIONS}; the create and the rename call it (D12).`);
      if (!/dollarOnRead\s*\?\s*withDollarUndone\(listed\)\s*:\s*listed/.test(sessions)) fail("the feed's pass does not undo 3.4's dollar ONLY behind dollarOnRead (D13).");
      if (!/quirks\?\.dollarOnRead\s*===\s*true/.test(sessions)) fail('the pass does not read dollarOnRead from the server\'s row (D13).');
    }
    // PHASE 349 (build/p349/SPEC.md D16), MOVED ON PURPOSE: the remote restore
    // no longer maps `$` by hand; it composes the record's far name through the
    // create's own far rule, `farTmuxName` (every `$` as `_`, and D7 with it),
    // with nothing taken, so it dedupes against nothing but a reserved name, as
    // today. `ablation:p342` arm b148e is the attack on this clause.
    const restoreText = textOfFile(RESTORE);
    if (restoreText !== null && !/const tmuxName = farTmuxName\(record\.tmuxName\.length > 0 \? record\.tmuxName : record\.name, new Set\(\)\);/.test(restoreText)) fail('the remote restore does not compose the record\'s far name by farTmuxName with nothing taken, so $ is not _ and D7 is not applied there (D12; build/p349/SPEC.md D16).');
    const stripUsers = filesNaming('stripJoinedPadding').sort();
    if (J(stripUsers) !== J([CAPSULE, HISTORY].sort())) fail(`stripJoinedPadding is named in ${J(stripUsers)}; it is applied at exactly the capsule's two captures and the joined history copy, and nowhere else (D14, §Attack F8).`);
    const capsule = codeOf(CAPSULE);
    if (capsule !== null) {
      // The two captures reach it through one wrapper, capturedText, which
      // asks the quirk; the wrapper is called at both.
      const wrapper = bodyOf(capsule, 'capturedText');
      if (wrapper === null || !/\bstripJoinedPadding\s*\(/.test(wrapper)) fail('remote-capsule.ts declares no capturedText that applies stripJoinedPadding behind the quirk (D14).');
      const sites = (stripComments(capsule).match(/\btext = capturedText\(/g) ?? []).length;
      if (sites < 2) fail(`remote-capsule.ts applies capturedText at ${String(sites)} site(s), not at its two captures (D14).`);
    }
    const history = codeOf(HISTORY);
    if (history !== null && !/joinedCapturePads/.test(history)) fail('remote-pane-history.ts does not read joinedCapturePads (D14).');
    if (capsule !== null && !/joinedCapturePads/.test(capsule)) fail('remote-capsule.ts does not read joinedCapturePads (D14).');
  }

  // --- 149. The far scripts read GNU first, driven --------------------------------------
  {
    const fail = (message) => failures.push(`condition 149: ${message}`);
    const scripts = codeOf(SCRIPTS);
    const textOf = (id) => (data.remoteRun?.scripts ?? []).find((row) => row.id === id)?.text ?? '';
    if (scripts === null) cantJudge(149, `${SCRIPTS} is not there`);
    else {
      const filePut = textOf('file-put');
      const dirNew = textOf('dir-new');
      const rename = textOf('entry-rename');
      const storeList = textOf('store-list');
      if (filePut === '' || dirNew === '' || rename === '' || storeList === '') cantJudge(149, 'the four texts were not read from the catalogue');
      if (!/if \[ "\$wq" = -c \]; then m=\$\(stat -c %a "\$f" 2>\/dev\/null \|\| true\); else m=\$\(stat -f %Lp "\$f" 2>\/dev\/null \|\| true\); fi/.test(filePut)) {
        fail("file-put's mode read does not branch on the wq the prelude chose; a BSD stat -f run first on GNU prints five lines of file-system status that chmod refuses (D15).");
      }
      if (!/if \[ "\$wq" = -c \]; then m=\$\(stat -c %a "\$p" 2>\/dev\/null \|\| true\); else m=\$\(stat -f %Lp "\$p" 2>\/dev\/null \|\| true\); fi/.test(dirNew)) {
        fail("dir-new's mode read does not branch on the wq the prelude chose (D15).");
      }
      const c = storeList.indexOf("stat -c '%Y %s %n'");
      const f = storeList.indexOf("stat -f '%m %z %N'");
      if (c === -1 || f === -1 || c > f) fail('store-list does not run the GNU find first (D15).');
      // ENTRY_RENAME's identity pair is the ONE named exception: compared and
      // never printed, and left exactly as it was, because the real identity
      // sends two names of one file to mv, which GNU refuses with no answer
      // where today's text answers exists (§Attack F9).
      if (!rename.includes("a=$(stat -f '%d %i' \"$s\" 2>/dev/null || true)") || !rename.includes("b=$(stat -f '%d %i' \"$t\" 2>/dev/null || true)")) {
        fail("entry-rename's identity pair is not the shipping stat -f '%d %i' pair; it is compared, never printed, and left as it was (§Attack F9).");
      }
      // The whole catalogue: no other text keeps the stdout of a BSD stat -f it
      // ran before a GNU spelling.
      for (const row of data.remoteRun?.scripts ?? []) {
        if (row.id === 'entry-rename') continue;
        const text = String(row.text ?? '');
        // The defect's own shape: a BSD `stat -f` captured into a variable, and
        // the GNU spelling tried on the next line only when it came back empty.
        // On GNU the first prints five lines of file-system status and keeps them.
        for (const m of text.matchAll(/^[^\n]*=\$\(stat -f [^\n]*\n[^\n]*stat -c [^\n]*$/gm)) {
          fail(`${row.id} keeps the stdout of a BSD stat -f it runs before a GNU spelling: ${J(m[0].split('\n')[0].trim().slice(0, 100))} (D15).`);
        }
      }
    }
    // DRIVEN under /bin/sh and /bin/dash with the GNU stand-in first on PATH,
    // and again with this Mac's own stat.
    const STANDIN = join(process.cwd(), 'build', 'p342', 'gnu-stat-standin.sh');
    if (!existsSync(STANDIN)) cantJudge(149, 'build/p342/gnu-stat-standin.sh is not there');
    else {
      const scratch = mkdtempSync(join(tmpdir(), 'p342-c149-'));
      try {
        const bin = join(scratch, 'bin');
        mkdirSync(bin, { recursive: true, mode: 0o700 });
        symlinkSync(STANDIN, join(bin, 'stat'));
        // The stand-in's own self-test: -c %a equals BSD %Lp, -c '%d:%i' the
        // pair, and -f FILE prints five lines to stdout and exits 1. A stand-in
        // that answers -f quietly would pass the BSD-first texts too.
        const probeFile = join(scratch, 'self.txt');
        writeFileSync(probeFile, 'x\n', { mode: 0o644 });
        const real = (args) => spawnSync('/usr/bin/stat', args, { encoding: 'utf8' }).stdout.trim();
        const fake = (args) => spawnSync('/bin/sh', [STANDIN, ...args], { encoding: 'utf8' });
        if (fake(['-c', '%a', probeFile]).stdout.trim() !== real(['-f', '%Lp', probeFile])) fail("the GNU stand-in's -c %a is not this Mac's %Lp.");
        if (fake(['-c', '%d:%i', probeFile]).stdout.trim() !== real(['-f', '%d:%i', probeFile])) fail("the GNU stand-in's -c '%d:%i' is not this Mac's pair.");
        const fs = fake(['-f', '%Lp', probeFile]);
        if (fs.status !== 1 || fs.stdout.split('\n').filter((l) => l.length > 0).length !== 5 || !fs.stdout.includes('File:')) {
          fail(`the GNU stand-in's -f prints ${J(fs.stdout.slice(0, 80))} and exits ${String(fs.status)}; GNU prints five lines of file-system status to stdout and exits 1, which is the shape that broke saving (§14 M11).`);
        }
        const texts = { marker: data.remoteRun?.marker ?? '__TORTIE_RUN__', scripts: (data.remoteRun?.scripts ?? []).map((row) => ({ id: row.id, mode: row.mode, params: row.params, text: row.text })) };
        const arms = (label, path) => {
          const far = p342FarRunner({ texts, scratch: join(scratch, label), path });
          const out = {};
          for (const shell of ['/bin/sh', '/bin/dash']) {
            const home = join(scratch, label, `home-${shell.replace(/\//g, '')}`);
            const folder = join(home, 'proj');
            mkdirSync(join(folder, 'sub'), { recursive: true, mode: 0o755 });
            chmodSync(folder, 0o755);
            writeFileSync(join(folder, 'a.txt'), 'old\n', { mode: 0o644 });
            writeFileSync(join(folder, 'b.txt'), 'b\n', { mode: 0o644 });
            writeFileSync(join(folder, 'sub', 'c.txt'), 'c\n', { mode: 0o644 });
            const pin = far.pin(shell, folder, { home });
            const oldSum = createHash('sha256').update('old\n').digest('hex');
            const put = far.run(shell, 'file-put', [folder, 'a.txt', oldSum, Buffer.from('new\n').toString('base64'), pin], { home });
            const mode = (file) => real(['-f', '%Lp', file]);
            const made = far.run(shell, 'dir-new', [folder, 'made', pin], { home });
            const moved = far.run(shell, 'entry-rename', [folder, 'b.txt', 'd.txt', pin], { home });
            const exists = far.run(shell, 'entry-rename', [folder, 'd.txt', 'a.txt', pin], { home });
            const list = far.run(shell, 'store-list', [folder, '2', '0'], { home });
            const listLines = (list.fields ?? []).join(' ').split('\n').filter((l) => l.length > 0);
            out[shell] = {
              put: put.word ?? null,
              putContent: existsSync(join(folder, 'a.txt')) ? readFileSync(join(folder, 'a.txt'), 'utf8') : null,
              putMode: existsSync(join(folder, 'a.txt')) ? mode(join(folder, 'a.txt')) : null,
              partLeft: readdirSync(folder).some((f) => f.endsWith('.tortie-part')),
              made: `${made.word ?? ''}${made.payload ? ` ${String(made.payload).trim()}` : ''}`.trim(),
              madeMode: existsSync(join(folder, 'made')) ? mode(join(folder, 'made')) : null,
              moved: moved.word ?? null,
              exists: exists.word ?? null,
              listLines,
              listThreeFields: listLines.length > 0 && listLines.every((l) => /^\d+ \d+ \S/.test(l))
            };
          }
          return out;
        };
        const gnu = arms('gnu', `${bin}:/usr/bin:/bin:/usr/sbin:/sbin`);
        const bsd = arms('bsd', '/usr/bin:/bin:/usr/sbin:/sbin');
        for (const [label, got] of [['the GNU stand-in', gnu], ["this Mac's stat", bsd]]) {
          for (const shell of ['/bin/sh', '/bin/dash']) {
            const r = got[shell];
            if (r.put !== 'wrote') fail(`under ${label} and ${shell}, file-put over an existing 644 file answered ${J(r.put)}, not wrote (D15, §1 item 2).`);
            if (r.putContent !== 'new\n') fail(`under ${label} and ${shell}, file-put left the file reading ${J(r.putContent)} (D15).`);
            if (r.putMode !== '644') fail(`under ${label} and ${shell}, file-put left the file mode ${J(r.putMode)}, not 644 (D15).`);
            if (r.partLeft) fail(`under ${label} and ${shell}, file-put left a .tortie-part beside the file (§1 item 2).`);
            if (!/^made\b/.test(r.made) || r.madeMode !== '755') fail(`under ${label} and ${shell}, dir-new under a 755 parent answered ${J(r.made)} and made ${J(r.madeMode)}; it answers made 755 and makes 755 (D15).`);
            if (r.moved !== 'moved') fail(`under ${label} and ${shell}, entry-rename answered ${J(r.moved)}, not moved.`);
            if (r.exists !== 'exists') fail(`under ${label} and ${shell}, entry-rename onto an existing name answered ${J(r.exists)}, not exists (§Attack F9).`);
            if (!r.listThreeFields) fail(`under ${label} and ${shell}, store-list answered ${J(r.listLines.slice(0, 3))}; every line is three fields, never file-system status (D15).`);
          }
          // Compared on what each shell answered and left, never on a listing's
          // clock or the scratch home's own path, which differ by construction.
          const shape = (r) => ({ ...r, listLines: r.listLines.length, listThreeFields: r.listThreeFields });
          if (J(shape(got['/bin/sh'])) !== J(shape(got['/bin/dash']))) fail(`under ${label}, /bin/sh and /bin/dash disagree: ${J(shape(got['/bin/sh'])).slice(0, 200)} against ${J(shape(got['/bin/dash'])).slice(0, 200)}.`);
        }
        const words = (r) => [r.put, r.made.split(' ')[0], r.moved, r.exists, r.listThreeFields];
        if (J(words(gnu['/bin/sh'])) !== J(words(bsd['/bin/sh']))) fail(`the GNU stand-in and this Mac's stat answer differently: ${J(words(gnu['/bin/sh']))} against ${J(words(bsd['/bin/sh']))}; the Mac's far machines do not move (D15, §Attack M-A1).`);
      } catch (err) {
        fail(`the far arms threw: ${err instanceof Error ? err.message : String(err)}`);
      } finally {
        rmSync(scratch, { recursive: true, force: true });
      }
      if (existsSync(scratch)) fail('the far arms left their scratch tree behind.');
    }
  }

  process.stdout.write(
    '\nLinux machines on the tmux their distribution ships hold (Phase 342): each of the twelve rows declares the ' +
      'oldest tmux that took it and what Tortie does without it, history-limit is written first, a refusal is read in ' +
      "tmux's seven shapes alone (driven over the measured lines), the four rows before 3.6 carry the programs measured " +
      'against them and the pair gate was driven over every cell, a server Tortie started is asked its version before ' +
      'any option and refused on a disagreement (driven over a stand-in sign-in program), every measured version ' +
      'prepares with its refusals expected and a required refusal stops the set-up with nothing sent after it (a ' +
      'required row refused in other words is read back once, and a server holding another value is that refusal; a ' +
      'create or a restore after the boot line refused exit-empty says so, never "has not signed in"), copy ' +
      'mode on another machine is entered with -H and this Mac\'s with today\'s four elements, a far tmux name holds ' +
      "no $, 3.4's dollar and 3.2a's padding are undone only behind their rows' quirks, and the far scripts answer " +
      'wrote, made 755, moved, exists and three-field lines under a GNU stat stand-in and under this Mac\'s own, ' +
      'under /bin/sh and /bin/dash.\n'
  );
}

// ---------------------------------------------------------------------------
// PHASE 327, condition 150. The offer and the door ask one question
// (build/p327/SPEC.md D6).
// ---------------------------------------------------------------------------
//
// A far tmux built from its own git source reports `next-3.9`; Prepare offered
// a sheet to accept it and the accept door refused it as "not a version Tortie
// can read", leaving a button that refused again. ONE predicate,
// `machineVersionAcceptable` in src/shared/machines.ts, now decides both the
// sheet Prepare offers (`acceptSheetFor` in confirm.ts) and what
// `machines:acceptVersion` takes. 150a is driven by the probe over a table of
// RAW `-V` and server answers through the shipping parser; 150b holds the
// measured list and the three other spellings of the pattern to it; 150c reads
// the code (comments blanked, by matching braces) so nothing routes around it;
// 150d breaks each 150c clause in an in-memory copy and requires it red, beside
// the unedited text as a control. 150a cannot be broken in memory (it drives a
// module), so it was broken by hand in a clone by the builder and the verifier.
{
  const p = data.phase327 ?? null;
  const fail = (clause, message) => failures.push(`condition 150: 150${clause}: ${message}`);
  const J = (x) => JSON.stringify(x);
  const files = productionSources();
  const codeOf = (file) => files.find((one) => one.file === file)?.code ?? null;
  const SHARED = 'src/shared/machines.ts';
  const CONFIRM = 'src/main/machines/confirm.ts';
  const PREPARE = 'src/main/machines/prepare.ts';
  const IPC = 'src/main/machines/ipc.ts';
  const SCHEMA = 'src/main/machines/schema.ts';
  const CHECK = 'src/main/machines/connection-test.ts';
  const SPELLING = /new RegExp\(\s*MACHINE_VERSION_PATTERN\s*\)/g;
  const countOf = (text, re) => (text === null ? 0 : (text.match(new RegExp(re.source, 'g')) ?? []).length);

  /**
   * The body of one named function, braces included, skipping a return type
   * written as an object literal (`checkVersionOf`'s is), which the shared
   * reader would take for the body.
   */
  const bodyOfFn = (code, name) => {
    if (code === null) return null;
    const m = new RegExp(`\\bfunction\\s+${name}\\s*(?:<[^>]*>)?\\(`).exec(code);
    if (m === null) return null;
    const params = closeOf(code, m.index + m[0].length - 1);
    if (params === -1) return null;
    let open = code.indexOf('{', params);
    for (let guard = 0; open !== -1 && guard < 8; guard += 1) {
      let k = open - 1;
      while (k > params && /\s/.test(code[k])) k -= 1;
      if (!':|&<,'.includes(code[k])) break;
      const close = closeOf(code, open);
      if (close === -1) return null;
      open = code.indexOf('{', close + 1);
    }
    if (open === -1) return null;
    const inner = blockAt(code, open);
    return inner === null ? null : `{${inner}}`;
  };
  /** The body of the `handle(ipc, '<channel>', … => { … })` handler. */
  const handlerOf = (code, channel) => {
    if (code === null) return null;
    const m = new RegExp(`handle\\(\\s*ipc,\\s*'${channel}',`).exec(code);
    if (m === null) return null;
    const arrow = code.indexOf('=>', m.index);
    const open = code.indexOf('{', arrow);
    if (arrow === -1 || open === -1) return null;
    const inner = blockAt(code, open);
    return inner === null ? null : `{${inner}}`;
  };
  /** Every `if (…) { … }` in a text: its condition and its body, with offsets. */
  const ifsOf = (code) => {
    const out = [];
    for (const m of code.matchAll(/\bif\s*\(/g)) {
      const open = m.index + m[0].length - 1;
      const close = closeOf(code, open);
      if (close === -1) continue;
      const brace = code.indexOf('{', close);
      if (brace === -1 || code.slice(close + 1, brace).trim() !== '') continue;
      const inner = blockAt(code, brace);
      if (inner === null) continue;
      out.push({ condition: code.slice(open + 1, close), body: inner, start: brace, end: brace + inner.length + 1 });
    }
    return out;
  };
  /** Offsets inside `import … ;` statements, which name a constant and draw nothing. */
  const inImport = (code, at) => {
    for (const m of code.matchAll(/^import\b/gm)) {
      const end = code.indexOf(';', m.index);
      if (at >= m.index && at <= end) return true;
    }
    return false;
  };

  /**
   * 150b's spellings and 150c's clauses, as one reading over the given texts,
   * so 150d can ask it again over a copy with one clause broken. Returns the
   * failures as `[clause, message]` pairs.
   */
  const read150 = (src) => {
    const out = [];
    const bad = (clause, message) => out.push([clause, message]);
    // --- 150b. Exactly four spellings of the pattern, each where it belongs.
    const spelled = src.files.filter((one) => countOf(one.code, SPELLING) > 0).map((one) => `${one.file}:${countOf(one.code, SPELLING)}`);
    const total = src.files.reduce((n, one) => n + countOf(one.code, SPELLING), 0);
    if (total !== 4) bad('b', `there are ${total} spellings of new RegExp(MACHINE_VERSION_PATTERN) under src/ (${J(spelled)}); there are exactly four, the predicate's, the schema's VERSION_RE, the Add's door and the check's (D1).`);
    const placed = [
      [SHARED, bodyOfFn(src.code(SHARED), 'machineVersionAcceptable'), 'machineVersionAcceptable'],
      [IPC, bodyOfFn(src.code(IPC), 'acceptedVersionOfAdd'), 'acceptedVersionOfAdd'],
      [CHECK, bodyOfFn(src.code(CHECK), 'checkVersionOf'), 'checkVersionOf']
    ];
    for (const [file, body, name] of placed) {
      if (body === null) bad('b', `${name} is not found in ${file}.`);
      else if (countOf(body, SPELLING) !== 1 || countOf(src.code(file), SPELLING) !== 1) {
        bad('b', `${file} spells the pattern ${countOf(src.code(file), SPELLING)} time(s), ${countOf(body, SPELLING)} inside ${name}; it is once, there.`);
      }
    }
    const schema = src.code(SCHEMA);
    if (schema === null || countOf(schema, /const VERSION_RE = new RegExp\(MACHINE_VERSION_PATTERN\);/) !== 1 || countOf(schema, SPELLING) !== 1) {
      bad('b', "schema.ts's VERSION_RE is not built from MACHINE_VERSION_PATTERN alone, once; the load rule that drops a row whole and the predicate must be one test.");
    }
    // --- 150c. The code does not route around the predicate.
    const sheet = bodyOfFn(src.code(CONFIRM), 'acceptSheetFor');
    if (sheet === null) bad('c-sheet', 'confirm.ts declares no acceptSheetFor, the one composer of an acceptance sheet (D2).');
    else {
      const a = sheet.indexOf('machineVersionAcceptable(');
      const d = sheet.indexOf('describeMachine(');
      if (a === -1 || d === -1 || a > d) bad('c-sheet', 'acceptSheetFor does not ask machineVersionAcceptable( before it composes with describeMachine( (D2).');
    }
    const door = handlerOf(src.code(IPC), 'machines:acceptVersion');
    if (door === null) bad('c-door', 'the machines:acceptVersion handler is not found in ipc.ts.');
    else {
      const a = door.indexOf('machineVersionAcceptable(');
      const d = door.indexOf('describeMachine(');
      const w = door.indexOf('setMachineAcceptedVersion(');
      if (a === -1 || d === -1 || w === -1 || a > d || a > w) {
        bad('c-door', 'the machines:acceptVersion handler does not ask machineVersionAcceptable( before describeMachine( and setMachineAcceptedVersion( (D4).');
      }
      if (/new RegExp\(/.test(door)) bad('c-door', 'the machines:acceptVersion handler builds a pattern of its own; it asks machineVersionAcceptable (D4).');
    }
    const prep = src.code(PREPARE);
    if (prep === null) bad('c-mismatch', `${PREPARE} is not there.`);
    else {
      const ifs = ifsOf(prep);
      const mismatch = ifs.filter((one) => one.body.includes('MACHINE_VERSION_ACCEPT_MISMATCH'));
      if (mismatch.length !== 1) bad('c-mismatch', `${mismatch.length} if blocks in prepare.ts draw MACHINE_VERSION_ACCEPT_MISMATCH; there is one, the mismatch arm.`);
      else {
        const arm = mismatch[0];
        if (!arm.condition.includes('machineVersionAcceptable(')) {
          bad('c-mismatch', "the mismatch arm's condition does not ask machineVersionAcceptable(, so a version no acceptance can hold is told to accept it (D3).");
        }
        if (!arm.body.includes('acceptSheetFor(')) bad('c-arms', 'the mismatch arm does not draw its sheet through acceptSheetFor( (D2).');
        for (const m of prep.matchAll(/MACHINE_VERSION_ACCEPT_OFFER/g)) {
          if (inImport(prep, m.index)) continue;
          if (m.index < arm.start || m.index > arm.end) {
            bad('c-offer-place', `prepare.ts names MACHINE_VERSION_ACCEPT_OFFER at line ${lineAt(prep, m.index)}, outside the mismatch arm; the plain arm says the offer only through composeOutcomeCopy's acceptOffered, which is sheet !== null (D3).`);
          }
        }
      }
      if (prep.includes('describeMachine(')) bad('c-compose', 'prepare.ts calls describeMachine(, so it composes a sheet of its own around acceptSheetFor (D2).');
      const plain = ifs.filter((one) => one.condition.replace(/\s+/g, ' ').trim() === "gate.kind !== 'measured' && gate.kind !== 'accepted'");
      if (plain.length !== 1) bad('c-arms', `${plain.length} plain refusal arms in prepare.ts; there is one.`);
      else {
        if (!plain[0].body.includes('acceptSheetFor(')) bad('c-arms', 'the plain refusal arm does not compose its sheet through acceptSheetFor( (D2).');
        if (!/acceptOffered:\s*sheet !== null/.test(plain[0].body)) bad('c-offered', 'the plain refusal arm does not pass acceptOffered: sheet !== null, so the offer can be said with no sheet (D3).');
      }
    }
    return out;
  };

  const shipped = {
    files: files.map((one) => ({ file: one.file, code: one.code })),
    code: codeOf
  };

  // --- 150a. Driven, over the probe's table of raw answers. ----------------
  if (p === null) fail('a', 'the probe answered nothing for Phase 327; a missing module is a failure and never a skip.');
  else {
    for (const [key, why] of Object.entries(p.loadErrors ?? {})) fail('a', `cannot be judged: ${key}: ${why}.`);
    const table = Array.isArray(p.table) ? p.table : [];
    const parsedRows = table.filter((row) => row.parsed !== null);
    if (parsedRows.length < 40) fail('a', `the driven table holds ${parsedRows.length} parsed rows; it holds at least forty.`);
    for (const row of parsedRows) {
      const at = `${J(row.raw)} (${row.shape}, read as ${J(row.parsed)})`;
      if (row.offered !== row.acceptable) fail('a', `${at}: Prepare's sheet is ${row.offered ? 'offered' : 'not offered'} and the door ${row.acceptable ? 'takes' : 'refuses'} it; they are one answer.`);
      if (row.acceptable !== row.pattern) fail('a', `${at}: machineVersionAcceptable answers ${row.acceptable} and the schema's whole-string test ${row.pattern}; the predicate is neither wider nor narrower.`);
      if (row.offered && row.hashAgrees !== true) fail('a', `${at}: the offered sheet's hash is not describeMachine's over the row plus that version.`);
      if (row.checkAgrees === false) fail('a', `${at}: Add a machine's check reads it ${row.acceptable ? 'as no version' : 'as a version'}; it reads a version exactly when an acceptance can hold it.`);
    }
    const one = (raw) => parsedRows.find((row) => row.raw === raw) ?? null;
    if (one('tmux next-3.9')?.offered !== false) fail('a', 'the table holds no unoffered `tmux next-3.9` row; a one-sided table proves nothing.');
    if (one('tmux 3.8-rc')?.offered !== true) fail('a', 'the table holds no offered `tmux 3.8-rc` row; a one-sided table proves nothing.');
    if (p.nullOffered !== false) fail('a', 'acceptSheetFor offers a sheet for a machine that named no version.');
    const measured = Array.isArray(p.measured) ? p.measured : [];
    if (measured.length === 0) fail('b', 'the probe read no measured version.');
    for (const row of measured) {
      if (row.acceptable !== true) fail('b', `the measured version ${J(row.version)} is not one an acceptance can hold, so the mismatch arm's fall-through could reach a version that starts something (§1.3).`);
    }
  }

  // --- 150b and 150c over the shipping text. --------------------------------
  for (const [clause, message] of read150(shipped)) fail(clause, message);

  // --- 150d. Each clause broken in an in-memory copy, each red on its own. --
  const ablations = [
    { owner: 'c-sheet', why: 'the predicate taken out of acceptSheetFor', file: CONFIRM,
      from: 'if (reported === null || !machineVersionAcceptable(reported)) return null;', to: 'if (reported === null) return null;' },
    { owner: 'c-door', why: 'the predicate taken out of the accept door', file: IPC,
      from: 'if (!machineVersionAcceptable(input.version)) {', to: 'if (false) {' },
    { owner: 'c-mismatch', why: 'the fourth conjunct taken out of the mismatch condition', file: PREPARE,
      from: "decideRemoteVersionGate(accepted).kind !== 'measured' &&\n    machineVersionAcceptable(gate.version)\n  ) {",
      to: "decideRemoteVersionGate(accepted).kind !== 'measured'\n  ) {" },
    { owner: 'c-compose', why: 'a describeMachine( composed back in prepare.ts', file: PREPARE,
      from: 'const sheet = acceptSheetFor(input.machineId, input.fields, version);',
      to: 'const sheet = describeMachine(input.machineId, input.fields);' },
    { owner: 'c-offered', why: 'acceptOffered: true in the plain arm', file: PREPARE,
      from: 'acceptOffered: sheet !== null', to: 'acceptOffered: true' },
    { owner: 'c-offer-place', why: 'the offer appended to the plain arm by hand', file: PREPARE,
      from: 'detail: copy.detail,\n      acceptSheet: sheet,', to: 'detail: `${copy.detail} ${MACHINE_VERSION_ACCEPT_OFFER}`,\n      acceptSheet: sheet,' },
    { owner: 'b', why: 'a fifth new RegExp(MACHINE_VERSION_PATTERN), in the accept door', file: IPC,
      from: 'if (!machineVersionAcceptable(input.version)) {',
      to: 'if (!machineVersionAcceptable(input.version) || !new RegExp(MACHINE_VERSION_PATTERN).test(input.version)) {' }
  ];
  const control = read150(shipped);
  if (control.length !== 0) fail('d', `the unedited text reads ${control.length} failure(s), so no ablation below can be told from it.`);
  for (const one of ablations) {
    const original = codeOf(one.file);
    if (original === null || !original.includes(one.from)) {
      fail('d', `could not ablate "${one.why}": the text it edits is not in ${one.file}, so this arm proves nothing.`);
      continue;
    }
    const edited = original.replace(one.from, one.to);
    const copy = {
      files: shipped.files.map((f) => (f.file === one.file ? { file: f.file, code: edited } : f)),
      code: (file) => (file === one.file ? edited : codeOf(file))
    };
    const owners = read150(copy).map(([clause]) => clause);
    if (!owners.includes(one.owner)) fail('d', `"${one.why}" read ${J(owners)}; it reads red on 150${one.owner}.`);
  }

  process.stdout.write(
    `\nThe offer and the door ask one question (Phase 327): ${p?.table?.filter((row) => row.parsed !== null).length ?? 0} raw ` +
      'answers driven through the shipping parser, each offered a sheet exactly when machineVersionAcceptable takes it ' +
      "and the predicate the schema's whole-string test, every offered hash describeMachine's, the check agreeing; every " +
      'measured version acceptable and the pattern spelled four times, each where it belongs; the sheet, the door and the ' +
      `mismatch arm asking it, and ${ablations.length} in-memory ablations each red on its own clause beside a green control.\n`
  );
}

if (failures.length > 0) {
  process.stdout.write(`\nFAIL, ${failures.length}:\n`);
  for (const failure of failures) process.stdout.write(`  - ${failure}\n`);
  process.exit(1);
}

process.stdout.write(
  '\nPASS. A machine confirmation is bound to the six fields that decide what runs, to ' +
    'the prefixed id, and to nothing else. A far control child is never spawned ' +
    'before its precheck, which reads the version through the program the child ' +
    "runs, and the rows built here name the pin's own tarball. " +
    'Nothing was started by this gate but ' +
    "condition 88g's own /bin/sh arms, conditions 115 to 117's /bin/sh and " +
    '/bin/dash arms (with git and shasum under them), and conditions 127 to ' +
    "138's far check under /bin/sh, /bin/dash and /bin/ksh and its fake ssh, " +
    'each over a scratch directory removed in a finally.\n'
);
