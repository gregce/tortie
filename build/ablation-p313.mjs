#!/usr/bin/env node
/**
 * `npm run ablation:p313`. The attack on the door's two checks (Phase 313;
 * re-aimed at the door on the internet by Phase 330, and at the Mac's public
 * name by Phase 332).
 *
 * A GREEN GATE IS ONLY EVIDENCE IF IT CAN GO RED. `conformance:pocket` asserts
 * sixty-five rules (fifty-three before Phase 317) about `src/main/pocket/` — one `listen`, on loopback, in the
 * door process; the Funnel child's argv, program and death; mutual TLS before
 * the parser; the closed table; the refusals; the disposer owning the door;
 * and since Phase 332 the name check's non-recursive, connected, authoritative
 * question, the override that is loopback or nothing, and the push seam that
 * pairs nothing until the name stand-in answers, and since Phase 316.5 the
 * Apple push key that reaches the sheet through a port and never the door,
 * and since Phase 332.1 the name check's progress, which is drawn on the one
 * monotonic clock and decides nothing —
 * and `conformance:pocket:hostile` drives a live door. Every one
 * of those rules is a clause a later round can delete in one line. THIS SCRIPT
 * BREAKS ONE CLAUSE AT A TIME IN THE SHIPPING SOURCE AND PROVES IT REDDENS THE
 * RULE THAT OWNS IT.
 *
 * THE SELF-ORIGIN ARMS WERE REMOVED BY PHASE 330 (`S2`, `S2b`, `S4`, `S4b`), with
 * the rules they proved and the `isSelfOrigin` they broke: behind Funnel every
 * connection arrives from 127.0.0.1, so a self-origin refusal refuses every
 * phone. The tailnet-range arm (`L3`) and the tailnet-key arms (`K1a` to `K1d`)
 * went with the address and the key; `L3` and `K2a` to `K2c` are new arms
 * under the rules that replaced them.
 *
 * THE PAGE'S ARMS WERE REMOVED ON 2026-09-22, and this is the one place a later
 * round will look for them. `src/main/pocket/page/` was built, could not be
 * reached under this phase's own mechanism 5 — no script, no cookie, no bearer,
 * no URL token, so nothing a browser can do satisfies it — and the operator
 * ruled "lets skip the web app". Five arms went with it (`P1`, `P1b`, `P2`,
 * `P3`, `P3b`) and so did the page attack they ran. Do not restore them without
 * the page, and do not restore the page without a ruling.
 *
 * PHASE 332.1 ADDED TEN ARMS (build/p3321/SPEC.md §8.2), 153 in all: `D4f` to
 * `D4i` break the fence on the one clock the sheet's progress reads, `D5b` logs
 * every round, `D6d` decides the carried press from `nameCheck`, and `D10a` to
 * `D10d` let the progress carry a string or decide Pair or `nameCheck`.
 *
 * PHASE 317 ADDED SIXTY-FOUR (build/p317/SPEC.md §6.1), 217 in all, one for
 * every new or widened clause of the two writes: `R2c` to `R2e` the closed
 * write list, `G1b` and `G1c` G1's new word and its new scope, `A4j` to `A4n`
 * the acted guard, the `after` that starts after the post unawaited and the
 * Remove's store write, and `X1a` to `X12c` the twelve X rules (the hostile
 * client's own arms are `X1` and `X2`, which is why these carry a letter). The
 * two arms that planted text above `pocketTableIsReadOnly()`, which Phase 317
 * replaced, plant it above `pocketWriteRouteIds()`; `R4` no longer reddens
 * `N1`, whose second pin on Phase 313's membership is gone; and `A4e`, which
 * blanked the host's stillPaired, blanks the one method the host now answers
 * it with (the handler and the write path each delegate to it); `A4c` removes
 * the acted-guarded last ask, and `P1c` plants its source on the local `word`
 * the refusal's log line now reads (G1, Phase 317).
 *
 * PHASE 318 ADDED FIFTY-SEVEN (build/p318/SPEC.md §6.1), 271 in all: `R2f`,
 * `R2g` and `R4b` the third write list and its pin, `R3g` the door naming the
 * writer, `X1g` to `X12f` the widened X rules (three verbs, three parses, the
 * verb in the ledger key, one in flight across verbs, PocketWrites' three
 * members and their one implementation, relayed sentences, the joined line and
 * the honesty sentence), and `Y1a` to `Y18b`, at least one arm for each of the
 * eighteen Y rules over src/main/reply/, the core's bumps, the attach host's
 * filter, the exec plane's stdin and the shared pane reports. Four Phase 317
 * arms moved with the shapes 318 changed under them: `R2e` (the caps object
 * holds three writes), `X3e` (the key holds the verb), `X5a` (PocketWrites
 * ends on say) and `X12a` (the line joins a list).
 *
 * PHASE 318'S FIX ROUND (2026-10-04) ADDED TWO, 273 in all: `Y6c` puts the
 * release back behind the id's count, which a tick's `choice-gone` inside the
 * read-back moves for the very question the press answered, and `Y6d` drops
 * the "no choice on the read-back screen" half of the guard; `Y6a` plants over
 * the new guard.
 *
 * PHASE 316.7 ADDED NINETEEN (build/p3167/SPEC.md §8.1), 292 entries in the
 * table with 318's: one per clause of the sessions answer, `O2a` to `O2m`
 * with a second arm for the three clauses that read two things (`O2db` the clip on a name,
 * `O2kb` a group's omitted, `O2mb` the machine filter), `O3a` and `O3b` the
 * conversation it never reads, and `R4x` a seventh route beside
 * `/v1/sessions`. `O2k` and `O2l` must ALSO redden a third check, `unit`, which
 * runs `src/main/pocket/__tests__/routes.test.ts` in the clone: the cut walking
 * the display order loses the waiting row of a late group under a cap of 4,
 * and a waiting row aged from `attentionRows`' since draws 20728d. Those two
 * are the adversary's F2 and F1, and a text rule alone could miss a spelling of
 * either that nobody has written yet. The clone now carries vitest.config.ts.
 *
 * PHASE 337 ADDED FIFTY-FIVE (build/p337/SPEC.md §6.1), one or more per new
 * or widened clause of the Screen: `R2h`, `R2i`, `R3h` and `R4c` the closed
 * write list, the wall and the pin; `X1i`, `X2h`, `X3p`, `X5p`, `X6p` and
 * `X12g` the four verbs' write path;
 * `Y1p`, `Y12b`, `Y13p` and `Y13q` the caps, G1 over src/main/screen and the
 * keys verb's one bump; and `Z1a` to `Z22b`, at least one arm for each of the
 * twenty-two Z rules, over the door's table, its wire, the write path, the
 * keys verb, the watcher, the read, the composer, the far read and the shared
 * control client's block matching. They run the read gate alone (`needs`),
 * because the hostile client is the door builder's and drives its own arms.
 *
 * PHASE 333.1 ADDED SIXTY-THREE (build/p3331/SPEC.md §6.1): forty-six, `SU01` to `SU29`
 * with their letters, numbered as the SPEC numbers them: one arm per clause of
 * the return (rechecks' every clause, the job asking rechecks(1) and
 * returnMayRun again, the one fork a press, the port a return never moves, the
 * off press that stays off), the stat, the setup presses and their seam read
 * at call time, the account kept out of the hash and the logs, the confirm
 * block whole, the wish for the code, the admin link, the words, B1's fifteen,
 * Q1's readOnReturn and D6 over the whole sheet. Eight of them must ALSO
 * redden a third check, `return`, which runs the main builder's
 * `src/main/pocket/__tests__/p3331-return.test.ts` in the clone: those are
 * the clauses whose window only a driven owner shows (a return in recoverNow's
 * window, a second return while the first is queued, a return while a restart
 * is armed, a program at another pinned path, the off press whose save fails,
 * a return queued behind a restart, the job's rechecks(1) written as
 * rechecks(), and a held port kept as a start's sentence). The gates
 * builder's own round added `SU30` to `SU36`, for parts of SU1 and SU8 the SPEC's list left
 * unproven (the return asking rechecks() before it queues, its opening given
 * back in a finally, Allow clearing returnForked, the fork mark's place
 * against the last-press check, only the return handing openNow its options,
 * returnMayRun asking that the program was found, the admin link requiring
 * approvalOpens), and the fix round `SU37` to `SU39b`, each red on a DRIVEN
 * owner of its own: `setup` (p3331-setup.test.ts: a Tailscale deleted after a
 * read that answered reads missing, the stat deciding over the last read),
 * `funnel` (funnel.test.ts: the account's bound refusing line and paragraph
 * separators, surrogates, private-use and unassigned code points, and a tower
 * of combining marks) and `steps` (p3331-steps.test.tsx: "then come back" only
 * while main's rechecks is true, and step 1's whole line as its hover). The
 * reverify's fix (2026-10-08) added `SU40`, readOnReturn's own last-press
 * check after its read, which every rule and every vitest file left green
 * until SU1 read it and `return` drove it (an off press while the read is out),
 * and `SU41` to `SU41c` for its minor finding, Copy link writing the text the
 * program printed: each red on SU3 and on `setup` or `funnel`, which drive the
 * link as `approvalCopyText` spells it.
 *
 * PHASE 333.12 ADDED FORTY-THREE (build/p33312/SPEC.md §6.4), 527 entries in
 * all: `AR1a` to `AR12b`, at least one arm per AR rule and two or more for
 * AR1, AR5, AR8 and AR9 (the stored list read partly or with an id outside
 * the ledger, the door's served check moved after the body, main's two asks
 * taken out, a start with no set serving the whole table, `confirmDoor`
 * recording `this.fields()`, the pairing owner handed the proposal, the
 * sheet's alerts-off self-confirm put back, `narrowPocketDoor` called from
 * `confirmDoor`, `isPocketSubtraction` admitting a route added, a ledger cap,
 * value, clause or path that is not the door's), `SU6w` the honesty sentence
 * over the table rather than the served set, and `Y2d` and `Y2e` the write
 * path's fourth ask taken out of `still` and of the last check. Three arms
 * were re-anchored on what this phase moved under them, each still reddening
 * the rule it owns: `A4b` (refusal 7's door ask now follows the route's),
 * `Y2a` (`still` has a fourth ask after the phone's) and `SU20` (the honesty
 * sentence is the composer's call). Two more driven checks joined, `allowed`
 * (`src/main/pocket/__tests__/p33312-allowed-routes.test.ts`) and `served`
 * (`src/main/pocket/__tests__/p33312-served.test.ts`), each this harness's own
 * tag as `unit` is, for the clauses only an order or an interleaving shows:
 * the record written before the store (`AR4c`), the narrowings, and the last
 * check's fourth ask.
 *
 * ITS FIX ROUND ADDED SIX, 533 entries in all, one for each hole the verify's
 * own ablations found with every gate green: `AR4d` (the allowed set written
 * when the record could not be sealed, lens 1's K18), `AR8h` and `AR8i`
 * (alerts off and Remove handing `narrowPocketDoor` the proposal, K16),
 * `AR8j` (alerts off reading its before-fields after the write), and `AR7d`
 * and `AR11e` (the honesty sentence beside Allow composed over the routes
 * already answered rather than what that Allow grants). One more driven check
 * joined, `phone` (`src/renderer/settings/__tests__/p316-phone-section.test.tsx`).
 * Four arms were re-anchored on `routesOffered`: `SU20`, `AR7a`, `SU6w` and
 * `AR11a`.
 *
 * PHASE 333.12.1 ADDED FIFTEEN (build/p333121/SPEC.md §6.2), 548 entries in
 * all, for the confirm block's face and Details under his ruling of
 * 2026-10-15, which replaced ruling 2 ("Keep today's block"): `SU6a` to
 * `SU6d` (Details open at rest, Allow moved behind it, the lines sliced, the
 * Funnel right drawn whatever Funnel asks), `AF1a` to `AF1c` (the face
 * composed over the fields, over the served set, or for a door never allowed),
 * `AF2a` to `AF2d` (a waiting route with no name, a waiting route said twice,
 * the phones out of id order, the program read as its basename), `AF3a` and
 * `AF3b` (the sheet composing a row, a row drawn as a list item) and `AF4a`
 * and `AF4b` (Details losing the program's line, and an alert address that
 * moves the hash and no line, which only the driven F3 sees, so its rule is
 * the `face` check itself). Two arms were RE-PURPOSED, each still on SU6:
 * `SU19` and `SU20` no longer hide a warning behind a disclosure, they move
 * the confirm warning and the honesty sentence OUT of Details, in front of the
 * face. `AR11e` was re-anchored on the one const of `status()` the answer now
 * carries by shorthand. One more driven check joined, `face`
 * (`src/main/pocket/__tests__/p333121-face.test.ts`), this harness's own tag
 * as `unit` is. Re-run, not edited, because their file moved: `SU21`, `SU6w`,
 * `AR7a`, `AR7d`, `AR11a`, `AR11b`, `AR11d`, `AR12a` and `AR12b`.
 *
 * PHASE 333.12.2 ADDED TWENTY-ONE (build/p33122/SPEC.md §6.2 and §As built),
 * 569 entries in all, one per clause of `Q2`, one start however many Allows:
 * `Q2a` deletes the one-in-flight check from `queueStart`, `Q2b` the held
 * door from `openNow`'s first statement, `Q2c` moves the count's `-= 1` out
 * of the finally, `Q2d` deletes the press's end of an adopted child before
 * its read, `Q2e` and `Q2f` let the funnel write after `openNow` in `start()`
 * and in the return's job write `idle` over a held door, `Q2g` has
 * `confirmDoor` start the door around `queueStart`, and `Q2h` takes the
 * child's stop out of `startFunnel`'s finally. The integrator's three (D13 to
 * D15): `Q2i` deletes `openNow`'s end of a door process whose child died,
 * `Q2j` narrows the press's end back to an adopted child, and `Q2k` lets a
 * start adopt a child whose door process died while Tailscale approved. One
 * more driven check joined, `onestart`
 * (`src/main/pocket/__tests__/p33122-one-start.test.ts`), this harness's own
 * tag as `unit` is, for the clauses only an order of jobs shows: nine of the
 * eleven (all but `Q2c` and `Q2f`) must redden it too. The fix round's six
 * (D16): `Q2l` lets the start in flight answer an Allow made after a stop
 * queued behind it, `Q2m` and `Q2n` take the stop's mark out of `stop()` and
 * `start()`, `Q2o` lets a stop close a published door an Allow had just
 * allowed, `Q2p` is lens 1's M16 (a writer of the count through a cast of
 * `this`) and `Q2q` lens 1's M12 (unpublish ends the door process first);
 * all but `Q2p` must redden `onestart` too. And the fix round's D17, the
 * Allow the start in flight never read: `Q2r` and `Q2s` take the owed mark
 * out of `queueStart` and `start()`'s finally, `Q2t` and `Q2u` stop `mayOpen`
 * and `closeNowUnlessConfirmed` clearing it; all but `Q2u` must redden
 * `onestart` too. `Q2a` moved its anchor with `queueStart`'s check. No other
 * existing arm moved.
 *
 * PHASE 346 ADDED FIFTY (build/p346/SPEC.md §5.1), at the end of the table,
 * for start a session from the phone: `NS1a` to `NS12a`, at least one per NS
 * rule (the start row window-only, the five writes reordered, every one of
 * D3's words moved, the session write's verb widened back, a seventh answer
 * field, a reworded sentence and a literal one, a fourth body key, shell, a
 * project id holding a path, a working folder set, the project matched by
 * path, the input read whole, a detection scan, an async offer, a PATH read
 * that writes, an await before the create, still dropped, an error read by
 * its text, a status set, sixty starts a minute (which the hostile client's
 * NSH5 must see too, so it runs both checks), the Mac-wide claim through the
 * session set, a bound re-spelled, the last check's served ask dropped, the
 * claim never released, the project in the log line, the key read twice, an
 * unlisted chosen project passed, startAllowed answering yes, the offer
 * composed whatever was allowed, a pass-through that does more, a second
 * start, and the seam confirming the fields), and one per clause the phase
 * widened: `R2j`, `R3i`, `R4s`, `X1j`, `X3q`, `X4q`, `X5q`, `X6q`, `X12h`,
 * `AR9s`, `Z1s`, `O2n`, `SU5b` and `L5s` (L5's exemption is the phone's
 * `pocketStart.start(` alone, so a door start beside it still reds).
 *
 * PHASE 348 ADDED ONE HUNDRED AND EIGHT (build/p348/SPEC.md §7.1, §7.2), 734
 * entries in all, at the end of the table, for remove an ended session and
 * paste from the phone: `RM1a` to `RM7b`, at least one per RM rule (the remove
 * row window-only, its clause, cap, face and New words moved, remove in the
 * legacy set, paste said before it, a batch key, the own-bytes check and the
 * session reader dropped, a sixth answer field and a fifth reason, the gate's
 * environment with canDiscard false, the shared gate dropped from the verdict
 * (the only lock on a far row, so the hostile client runs too), End's
 * environment asked, main's gate dropped, an unknown row answered changed, an
 * await before the verb, no broadcast, a throw read by its text, a refusal
 * inside the verb answered failed, the offer made whatever was allowed, set
 * whatever it answered, copied whole, removeAllowed answering yes, made
 * without the verdict, a kill in the path and a Face ID sentence); `PS1a` to
 * `PS8h`, at least one per PS rule (the paste row window-only, its cap halved,
 * its text bound doubled and re-spelled, its clause losing "on this Mac", the
 * routes reordered, paste among the session writes, the text trimmed, the turn
 * read as any string, an enter key, the answer without its reason and a tenth
 * reason, a Return after the paste (the hostile client too), no -p, an await
 * before the act, the words loaded after the read, a far session refused
 * after the load, the words never dropped, pasted starting true (the hostile
 * client too), a failed load never dropped, the flag on a far session, copied
 * whatever is served, pasteAllowed answering yes, an absent answer read as yes,
 * the facts always allowed, the list's message read, a log line, the funnel
 * told before the act, the alternate screen marked, the ink guard dropped, the
 * last row listed, the line flags spelled twice, -F from 3.7a, the fallback
 * from 3.3a, a partly taken -J line still marking, and an unprefixed line read
 * as unmarked); `PSHw`, ESC let into a paste, red on the hostile client
 * alone; and one or more per clause the phase widened: `R2w`, `R3w`, `R3x`,
 * `X1w`, `X1x`, `X2w`, `X3w`, `X4w` (the hostile client too), `X5w`, `X5x`,
 * `X5y`, `X6w`, `NS1w`, `NS2w`, `NS11w`, `AR9w`, `AR9x`, `Z1w`, `AF2w`, `Y2w`,
 * `Y3w`, `Y3x`, `Y4w`, `Y4x`, `Y4y`, `Y13w`, `Y15w`, `Z4w`, `Z7w`, `Z8w`,
 * `Z9w`, `Z9x`, `Z9y`, `Z9z`, `Z11w`, `Z11x`, `Z25w`, `Z20w`, `Z20x`, `Z21w`,
 * `Z26w` and `Z27w`. The six arms whose literal ended at start were moved with
 * the routes, each still reddening the rule it owns: `R2e` (the caps object
 * without say), `Y1b` (the caps unfrozen), `NS1b` (the writes listed with
 * start first), `R2j` (start's cap doubled), `Z1s` (start taken off the door's
 * write list) and `SU5b` (a route after the last, now paste). The read gate
 * runs WITHOUT Phase 348's own self-test inside the clone
 * (`P313_NO_SELF_TEST=1`, set on the `gate` check below), so an arm is judged
 * on its rule alone and never on a self-test plant whose text the arm moved.
 *
 * PHASE 349 ADDED FIFTY-NINE (build/p349/SPEC.md §7.1, §7.2), 793 entries in
 * all, at the end of the table, for rename a session from the phone: `RN1a`
 * to `RN10f`, at least one per RN rule (the rename row window-only, its
 * honesty clause widened, its cap halved, the face naming Face ID, rename in
 * the legacy set, the New: sentence reworded, a lock key, the own-bytes check
 * the body must NOT have, the name trimmed in the parse, the session read as
 * any string, a sixth reason, the door's busy carrying a name, a seventh
 * field, a done with an empty name answered done, the name dropped from the
 * act, the body read by the paste's parse, D3's far arm dropped (the hostile
 * client too), End's environment asked, the environment that may discard, an
 * unreachable row answered changed (the hostile client too), the shared gate
 * dropped, the name handed over untrimmed (the hostile client too), an await
 * before the verb, the verdict skipped (the hostile client too), an error's
 * text read, a throw told apart by its text, INVALID_INPUT answered failed, a
 * status set, a log line and a Face ID sentence in the path, the bound moved,
 * U+2028 let through (the hostile client too), the empty sentence reworded,
 * the rule read by the Mac's own rename, a pattern in the rule, the offer
 * made whatever was allowed, renames after start, a far warning logging an
 * error's text, renameAllowed answering yes, a row's rename set on the facts'
 * presence, and the facts dropping the offer); `RNHw`, the cap read one byte
 * short in main, red on the hostile client alone; and one per clause the
 * phase widened: `R2r`, `R3r`, `R4r`, `X1r`, `X2r`, `X3r`, `X4r` (the hostile
 * client too), `X5r`, `X6r`, `X12r`, `Y1r`, `NS1r`, `NS11r`, `AR9r`, `AF2r`,
 * `Z1r` and `G1r` (a typed name in a log line, the hostile client too). The
 * fourteen arms whose literal ended at paste were moved with the routes, each
 * still reddening the rule it owns: `R2e`, `X5a`, `Y1b`, `NS1b`, `Z1s`,
 * `SU5b`, `RM1c`, `RM1w`, `PS1b`, `PS1w`, `NS11w`, `Z1w`, `AF2w` and `Y2w`.
 *
 * PHASE 350 ADDED TWENTY-TWO (build/p350/SPEC.md §7.2, §7.3), 815 entries in
 * all, at the end of the table, for scroll back a full-screen agent from the
 * phone: `Z3p` to `Z3t` the two page keys (swapped, a third name beside them,
 * Page Down dropped, a page beside text, a name read with its case folded),
 * `Z8p` to `Z8s` the reflow grace (stamped for every key, for any lone named
 * key, never, or before the act), `Z11p` to `Z11r` the door's copy of the
 * offer (dropped, copied whatever it was handed, behind paste's served gate),
 * `Z31a` to `Z31e` the offer itself (composed nowhere, on every screen that
 * takes keys, on this Mac alone, a revision part added for it, the field made
 * required) and `Z32a` to `Z32c` its wiring (to the funnel, not at all, and to
 * the paste too); and `PK4a` and `PK5a`, a stale page answered done and a
 * replayed page typed again, red on the hostile client, whose PK1 to PK5 are
 * the attack. One more driven check joined, `pages`
 * (`src/main/screen/__tests__/p350-pages.test.ts` and
 * `src/main/pocket/__tests__/p350-pages-wire.test.ts`), this harness's own tag
 * as `unit` is, for the clauses only a composed picture, a parsed body or the
 * shipping verb shows. No earlier arm moved.
 *
 * ITS FIX ROUND ADDED THREE, 818 entries in all: `Z31f`, the page typed off
 * the alternate screen (the keys verb's act-time check that the program a page
 * was sent to is still full screen taken out), red on Z31's own clause, on the
 * hostile client's PK6 and on the `pages` vitest case that drives it; and
 * `Z31g` and `Z11s`, the composer and the door answering `large` a picture or
 * an answer the offer's own 13 bytes alone put over the 1 MiB cap, each red on
 * the `pages` vitest case that drives the cap.
 *
 * PHASE 368 ADDED SEVEN (build/p368/SPEC.md §4.2), 825 entries in all, at the
 * end of the table, because the composer's width table and its seven joining
 * rules moved to src/shared so the Mac's terminal reads the phone's own, and
 * Z12 now holds a second table, Homebrew's 3.6a's: `Z12d` computes the 3.6a
 * table at run time, `Z12e` and `Z12j` drop a range from the 3.6a and the
 * 3.7b table (the rule before asked the 3.7b one for 900 elements and read
 * `Z12j` green), `Z12k` has the joining rules read a file where they now live,
 * and `Z7x`, `Z8x` and `Z9h` make them log, set a status and name a size,
 * which Z7, Z8 and Z9 read since the move. No earlier arm named either file,
 * so none moved.
 * PHASE 325.1 ADDED FIVE (build/p3251/SPEC.md D3251-15), 823 entries in all,
 * at the end of the table, one for each clause of Z7's one more road a verb,
 * main's record of what he typed: `Z7t` the paste's text handed to the record
 * a second time (the SPEC calls it Z7w, a name Phase 348's arm already
 * holds, and Z7x, which Phase 368's width arm took first), `Z7y` handed to it before the act, `Z7z` what a keys write typed
 * handed to the measuring seam as well, `Z7v` a text item pushed onto an
 * argv, a road the rule could not see before, and `Z7u` ownBytesOf pushing a
 * text item twice. No earlier arm moved. ITS FIX ROUND added one, 824 in all:
 * `Y15x`, the paste's typed text given the record's line breaks, red on Y15,
 * which lets exactly the record's copy through; `Z7t` and `Z7y` follow the
 * record's copy to its new spelling. Rebased on Phase 368, 831 in all.
 * HIS SECOND RULED ROUND (2026-11-16) added two, 833 in all: `PS4f`, the
 * bracketed-paste flag the act's list reads for main's record read after
 * the paste instead of just before it, red on PS4 and the hostile client;
 * and `Y15t`, the typed text's line breaks changed inside a template, red
 * on Y15, which lets that template through around the record's copy alone.
 * `PS4a`, `Z7t` and `Z7y` follow the list and the record's copy to their
 * new spellings.
 *
 * PHASE 377 ADDED FORTY-ONE (build/p377/SPEC.md §7.2, §7.3), 874 entries
 * in all, at the end of the table, for a paired device held to one project and
 * one level: `DS1a` to `DS9b`, at least one per DS rule and the SPEC's own
 * §7.3 list (end added to read-write, servedForDevice answering the level's
 * list, the agent compared with startsWith, the project case-folded,
 * phoneRowOf keeping a scoped row, scopedPhones always written, a scope
 * written in savePhones, the scope element always appended, the label v4,
 * either of server.ts's device asks removed, the read handed three
 * arguments, a read not handed the device, no device answered through the
 * phone's set, the sessions unfiltered, pasteAllowed passed through, the
 * session's claim asked regardless of seen, device.serves dropped from
 * still, the real id handed through, the push skip removed), and eight more:
 * seven where a vitest row's "red without it" names an edit no §7.3 arm makes
 * (`DS1c` keys at Read, `DS2c` the machine test dropped, `DS6c` a held device
 * through the phone's set, `DS6d` deviceServes answering the door's set,
 * `DS6e` writeDevice handing the phone's writes, `DS7c` the sessions read
 * once, `DS8d` a still unwrapped), `DS8e` (the claim made for a session the
 * device does not see, which its release never lets go) and `DS9b` (the
 * renderer naming the device routes). Every arm whose edit is a §7.1 row's
 * must also redden `devices`, one more driven check, the phase's four vitest
 * files in the clone, this harness's own tag as `unit` is. And ten for the
 * clauses the phase moved in existing rules: `Z13b` (the read handed the id
 * the request carries), `X9p` (writes back beside the device), `Y2f` and
 * `Y2g` (the fifth ask out of order, and out of the last check), `X4x` and
 * `X4y` (the phone's claim under seen, a second short circuit on the
 * session's), `NS8p` and `NS8q` (the start's still and last check without the
 * device's ask) and `X5z` and `X5zb` (the wrapper reaching another verb, a
 * second implementation). Twelve arms were RE-ANCHORED on lines the phase
 * rewrote, each keeping its intent and the rule that owns it: `A4b` (the
 * door's ask now follows the device's in refusal 7), `X4a` (the session's
 * claim under seen), `X9a` and `X9b` (device in place of writes), `Y2a`,
 * `Y2d` and `Y2e` (still and the last check have a fifth ask), `Z13a` (the
 * read has a fourth argument), `NS8a` (the start's last check has a fifth),
 * `X1j` (writeStart takes the device) and `X4w` and `X4r` (the session's ask
 * under seen). The integrator re-anchored `M2c` on the phone's own tuple (its
 * multi-line anchor is now the held row's tuple alone), took `hostile` out of
 * `AR5c`'s list (refusal 7's device ask is the door's set again for a phone,
 * so the drive cannot see the one ask removed) and added `AR5e`, both asks
 * out, which the hostile client's PR6 drive must see.
 *
 * PHASE 378 ADDED THIRTY-FIVE (build/p378/SPEC.md §8.2, §8.3), 909 entries in
 * all, at the end of the table, for a Mac that joins a shared project by a
 * link: `SP1a` to `SP10b`, at least one per SP rule and the SPEC's own §8.3
 * list (the invites row emitted for a door with none, the secret hashed, an
 * await on the join's path, the store written before the join's record, the
 * record not re-read, a log line naming the link, the secret read for none of
 * its uses, Copy link and an arrival answering what stays in main, one pair of
 * infos and the phone's infos aliased into the invite, the door's timer
 * returning un-armed, an open window with no deadline, the door process
 * ignoring its deadline, Remove forgetting or not narrowing with an invite
 * open, a certificate-less body drained, kept alive and read twice, allow's
 * cap counting phones alone, a level on a phone's answer, a lowering no
 * subtraction and a subtraction answered without the hashed text), and
 * `A12a` to `A12l`, each of D9's twelve near widenings accepted by the join's
 * one check, red on SP2's drive. One more driven check joined, `shares`, the
 * phase's three vitest files (`p378-invite.test.ts`, `p378-door.test.ts`,
 * `door/__tests__/p378-listener.test.ts`) in the clone, this harness's own tag
 * as `unit` is; an arm whose edit is a §8.1 row's must redden it too. Six
 * arms were RE-ANCHORED on lines the phase rewrote, each keeping its intent
 * and its rule: `A3` (refusal 4 asks the window's own deadline too, and
 * readCapped takes its cut), `AR8i`, `AR10a` and `AR10c` (Remove narrows while
 * a phone, a Mac or an open invite remains), `AR10b` (the forget stands under
 * nothing left too, so the unconditional forget is planted beside it) and
 * `L5s` (the phone's start is handed the core without the shared sessions).
 *
 * PHASE 379 ADDED TWENTY-FOUR (build/p379/SPEC.md §9.2, §9.3), 933 entries
 * in all, and its FIX ROUND two more, 935 (`PR3c`, an answered peer POST
 * refused by refusal 7; `WB7a`, a raw screen sentence passed on from the
 * second Mac; each with `alsoRed: ['orchestrator']`), at the end of the
 * table, for a Mac that joins as an orchestrator:
 * `PR1a` to `PR10a`, at least one per PR rule and the SPEC's own §9.3 list (a
 * peer id appended to the contract's route ids and a fifth peer route, a
 * phone served the peer routes, an await before the peer answer's return and
 * the device check dropped, peer requests handed to the phone's handler, a
 * peer route forwarded with an empty set and no body cap, a lowering that
 * drops the peer routes, an Orchestrator invite with the read list alone, a
 * hold of 16 s, the door importing the keys module, the forward binding on
 * the way back), `WB1a` to `WB6a` one per WB rule (the way back's window
 * open, a pair ask let through, a listen in the way-back door, no wait bound
 * and a wait of ten seconds, a raw name passed on, fresh facts handed to the
 * way back), and `DS1m`, `DS3m`, `DS6m` and `DS9m`, one per clause the phase
 * moved in an older rule (a level's list kept beside the way back's served
 * set, a second scope in the way-back door, the dispatch handing phone
 * requests to the peer handler, his side of the way back naming the device
 * writes). One more driven check joined, `orchestrator`, the phase's
 * door, listener, host, way-back and registrar vitest files in the clone, this
 * harness's own tag as `unit` is; an arm whose edit is a §9.1 row's must
 * redden it too, so fifteen arms carry `alsoRed: ['orchestrator']` (each was
 * measured reddening it). The other nine are read by their gate rule alone,
 * because no vitest row can see their edit: an await before the return
 * (`PR3a`), an import (`PR9a`), the window answering true (`WB1a`), the
 * hand-over clause, whose write the vitest's clock still settles by its timer
 * (`WB4a`), a constant the vitest reads by name (`WB4b`, which asks the gate
 * alone), and the four moved clauses (`DS6m` also reddens `PR4`, its
 * `alsoRed`). One arm was RE-ANCHORED on a line the phase rewrote, keeping
 * its intent and its rule: `D4e` (the host's deps go on past onResume now, the
 * peer port and the orchestrator port after it, so its names dep rides the
 * onResume line).
 *
 * PHASE 380 ADDED TWENTY-THREE (build/p380/SPEC.md §8.2), 958 entries in all,
 * at the end of the table, for a Sessions share that reaches every agent:
 * `EA1a` to `EA6b`, at least one per EA rule (an Orchestrator draft written
 * every agent, '*' spelled a second time, a join that writes Claude Code over
 * any link, each of the three readers accepting every agent beside a peer
 * route, the every-agent arm comparing the session's agent with the scope's, a
 * shell added to the reach, the reach read from a list of the scope's own, a
 * lowering and a raise that move the agent, sharedAgentOf answering the raw id
 * or an absent agent as a shell, every shared session stamped Claude Code
 * again, everyAgent on an Orchestrator Mac and on every Sessions link), and
 * `DS2p`, `DS4p`, `SP1p`, `SP2p`, `SP9p`, `SP9q` and `PR7p`, one per DRIVEN
 * clause the phase moved in an older rule (an absent agent key, every line
 * saying Claude Code, the invite's agent left out of its slot, the join taking
 * the device's own agent, each row's agent on the phone's path and written
 * into the composer's row, the draft's agent not its flavor's). One more
 * driven check joined, `agents`, the phase's two vitest files
 * (`p380-every-agent.test.ts`, `p380-joiner-agents.test.ts`), the moved
 * `p378-invite.test.ts` and `p378-door.test.ts` (E11, the status's
 * `everyAgent`, and the moved H7 live there; the integrator joined it) in the
 * clone, this harness's own tag as `unit` is.
 * Every `alsoRed` was MEASURED on 2026-12-06 (the 30 arms in 679.6 s, load
 * average 21 to 26): sixteen redden `agents`, four the live `hostile` client.
 * `EA2c` (the join check's own refusal), `DS2p` and `SP9q` are read by their
 * gate rule alone: the join check is shadowed by the scope's reader for a
 * device that presents (EA2 reads its own if), and no vitest row reaches the
 * other two edits. `EA6a` and `EA6b` redden `agents` too since the
 * integrator joined `p378-door.test.ts` (E11 drives the status). Seven arms were
 * RE-ANCHORED on lines the phase rewrote, each keeping its intent and its
 * rule: `DS2a` (the agent's one test names both literals), `SP9a` (the phone's
 * answer is handed back by its own statement) and `A12a`, `A12b`, `A12c`,
 * `A12k`, `A12l` (the join's shape takes `invite.agent`).
 *
 * PHASE 380.1 ADDED TWENTY-SEVEN (build/p3801/SPEC.md §8.2), 985 entries in
 * all, at the end of the table, for a Sessions share that reaches the
 * folder's shell sessions too: `EA2s` and `EA2t` (each reader keyed on one
 * wide literal beside a peer route), `EA3s` to `EA3w` (the '*' arm adding the
 * shell, the '*+shell' arm dropping it or comparing the session's agent with
 * the scope's, SHELL_SESSION_AGENT exported or spelled twice), `PR7s` and
 * `EA1s` (the draft writing '*' for Sessions, the wide literal for an
 * Orchestrator draft), `EA1t` (the join writing the third literal over any
 * link), `SP2s` and `SP2t` (the join's shape dropping the agent, row 16, and
 * the check refusing the third literal), `DS2s`, `DS2t`, `DS4s` and `SP1s`
 * (the membership test dropping or folding it, and it hashed as '*' in a row
 * and an invite), `SL1s`, `SL1t`, `SL2s`, `SL3s` and `SL3t` (shape (c)
 * reversed or copying the after side, '*' worded as the third literal, the
 * third worded 'agent', the share line spelling its own words), `SP10s`,
 * `PR6s`, `EA4s` (shape (c) gone, the lowering taking the shells, the narrowing
 * unguarded), `EA6s` and `EA6t` (shells on a '*' row and on an Orchestrator
 * Mac) and `SH1s` (the Settings mark drawn on a '*' row, owned by the renderer
 * vitest `p3801-surfaces.test.tsx`). One more driven check joined, `shells`,
 * the phase's three vitest files and the moved `p378-invite.test.ts` rows.
 * Every `alsoRed` was MEASURED on 2026-12-07 (the 38 new and re-anchored arms
 * in 960.4 s, load average 3 to 6, and EA1s again after EA1 learned which side
 * of the flavor's test the wide literal sits on): every new arm reddens its own
 * rule, twenty redden `shells` (SH1s its owner) and six the live `hostile` client; `EA3v`,
 * `EA3w`, `SL1t`, `SL3t`, `EA6s`, `EA6t` and `SL2s` are read by the gate
 * alone, because no vitest row reaches an export, a second spelling, a
 * composer's shape or the status's guard. The base was red that day on
 * `orchestrator` alone (p379-door.test.ts R5 and p379-host.test.ts O3 still
 * expect a Sessions draft of '*', a file no builder of this phase owns), so
 * the run took P313_ALLOW_RED_BASE=1 and every reading is a delta against it.
 * Eleven arms were RE-ANCHORED on lines the phase rewrote, each keeping its
 * intent and its rule: `DS2a` and `DS2p` (the one membership test), `EA1a`
 * and `PR7p` (a Sessions draft writes the third literal), `EA1b` and `EA6b`
 * (the status is one composer), `EA2a` to `EA2c` (the refusal keyed on any
 * agent but Claude Code) and `EA3a`, `EA3b` (the '*' arm lives in
 * agentInScope).
 *
 * PHASE 381 ADDED TWENTY-ONE (build/p381/SPEC.md §8.3), 1,006 entries in all,
 * at the end of the table, for the projects a Mac joined shown on its phone:
 * `JS1a` (the composer taught the word), `JS2a` and `JS2b` (the word answered
 * by the phone's object, a held device reaching the shared object), `JS3a`
 * (`with: null` on a plain answer), `JS4a` and `JS4b` (sharedSessions() as
 * the rows, sharedTargetOf as the resolver), `JS5a` (an await between the
 * last check and the send), `JS6a` and `JS6b` (the screen relayed through
 * the window's held poll, screenNow taking it), `JS7a` (a write bound of
 * 16 s), `JS8a` and `JS8b` (typable passed at Read, keys sent at Read),
 * `JS9a` and `JS9b` (End relayed with the shared id, an unresolved id's keys
 * handed the shared id), `JS10a` and `JS10b` (the alerts over the phone's
 * facts, the way back over its writes), `JS11a` (a scoped device handed the
 * phone's writes), `JS12a` (the id grammar dropped), `JS13a` (a log naming
 * the text relayed), and `DS9p` and `EA5p` for the two rules the phase moved
 * (phone-shares.ts naming the device writes for more than POCKET_NO_SESSION,
 * the window's merge no longer the factored join loop). One more driven
 * check joined, `joins`, the phase's two vitest files. Every `alsoRed` was
 * MEASURED on 2026-12-07 (the 22 arms with `DS6a` in 1,170.4 s, load average
 * 7 to 60, base green on all 19 checks): every arm reddens its own rule,
 * fifteen redden `joins`, seven the live `hostile` client (JH1 to JH9), and
 * `JS5a`, `JS6b`, `JS10a`, `DS9p` and `EA5p` are read by the gate alone,
 * because no row times a statement, reads the client's own pacing, an
 * alert's composer, an import or the merge's call. `DS6a` was RE-ANCHORED on
 * the read switch's blocked arm, which hands the query before the id, and
 * reddens JS11 beside DS6.
 *
 * PHASE 381's FIX ROUND ADDED FOUR, 1,010 entries in all: `JS14a`, `JS14b`
 * and `JS14c` (his phone free to take the window's last line, his phone's
 * read never cut for the window, the page relayed on the window's read path),
 * each red on JS14 and on `joins`' row J17, and `J4p` (the owner's id matched
 * by a prefix), red on `joins`' row J4 alone, as the attack lens found it.
 * `JS6a` and `JS6b` were RE-ANCHORED on the screen read now handed its relay.
 *
 * PHASE 382 ADDED TWENTY-FIVE (build/p382/SPEC.md §8.3), 1,035 entries in
 * all, at the end of the table, for a Sessions share's files and history:
 * `FD1a` and `FD1b` (a files id in the phone's table, the five appended to the
 * Orchestrator's ids), `FD2a` (a phone reaching the five), `FD3a`
 * (peerRoutes() claiming a files port), `FD4a` to `FD4c` (four of the five
 * read whole, the five beside hold read whole, a raise dropping the five),
 * `FD5a` (a draft with files 'yes'), `FD6a` (the words composed twice),
 * `FD7a` (a files route never held to the device's own routes), `FD8a` to
 * `FD8d` (fsmonitor, the emptied drivers, GIT_NO_LAZY_FETCH and
 * --end-of-options each dropped), `FD9a` to `FD9c` (the after-proof dropped,
 * a working file read before git showed it, a git call of a reading that
 * proves nothing after it), `FD10a` (.git compared case-sensitively), `FD11a`
 * (the old side of a rename unasked), `FD12a` (the file cap spelled again),
 * `FD13a` (a log naming a path), `FD14a` (putFile without the shared refusal),
 * `FD15a` and `FD15b` (a files read the window never cuts, one taking the
 * window's last line) and `FD16a` (files written to the joins store).
 * MEASURED on 2026-12-07 (the 25 with the six below in 883.3 s at load
 * averages of 4 to 62, and the five FD9 and hostile arms again in 459.7 s
 * with all 19 checks green at the base): every arm reddens its own rule, and
 * `FD2a`, `FD7a` and `FD9b` also redden the live `hostile` client (FH3, FH3
 * and FH2), which is why they carry it. Six
 * arms were RE-ANCHORED on lines the phase rewrote: `PR1b` (the table's last
 * row is commit), `PR6a` (the lowering keeps the five beside the four),
 * `PR7a` (the composer's Orchestrator arm on its own line), `EA6b` (the row
 * marked for files too), `SL3t` (the line names its files and history after
 * the sessions) and `JS14b` (filesRead ends on the same exchange as
 * phoneRead, so phoneRead's own room ask names it).
 *
 * An ablation that leaves the check green is a hole in the check. An ablation
 * that reddens only rules OTHER than its own is a finding about the check
 * rather than about the build, and it is printed as one.
 *
 * ## THE ONES THAT MATTER MOST, SAID FIRST
 *
 * Since Phase 330 this domain answers the internet, through a Funnel child it
 * starts itself, and five of the entries below are the whole of the defence:
 *
 *   - `L2`, the bind. A door on `0.0.0.0` is a door on his home Wi-Fi, his
 *     hotel Wi-Fi and every network he ever joins. It is ONE STRING.
 *   - `R2`, the table's reads and its CLOSED write list. A row that says it
 *     is a read and is not a GET is a write nobody counted, and since Phase
 *     317 the writes are exactly `end` (its fix round took `unpair` out).
 *   - `M1c`, THE PIN. `rejectUnauthorized` is false because the key pin is the
 *     verification; without the pin every certificate a stranger makes reaches
 *     the HTTP parser (research 132 §9 condition 1).
 *   - `U1a`, `--bg`. The door published after Tortie quits, after every
 *     reboot, with nobody holding it.
 *   - `U2a`, the override that falls back. A probe's wrong wrapper path would
 *     run HIS Tailscale and publish on HIS tailnet.
 *
 * ## IT NEVER WRITES INTO THE WORKING TREE
 *
 * Several builders work in one worktree during a phase and a harness that
 * writes into `src/` even for the second a check takes can lose another
 * builder's edit. So it builds a CLONE, the shape of `build/p293/ablation.mjs`:
 * `cp -Rc` (APFS clonefile) of `src/` and `build/` under
 * `/private/tmp/p313-ablation-<pid>` (or under `P313_SCRATCH`, a directory
 * the caller names, since Phase 349, so a phase whose work stays out of
 * `/private/tmp` can keep its clone there too), every tsconfig and
 * `package.json` copied,
 * `node_modules` symlinked, and every check run there with that directory as
 * its cwd. Each edited file is put back and CHECKED BY SHA256 against the
 * worktree's bytes before the next entry, and the clone is removed in a
 * `finally` and on a signal. Nothing under the operator's home is touched, and
 * the run ends by asserting the worktree's own bytes never moved.
 *
 * ## IT STARTS NOTHING BUT THE CHECKS
 *
 * No Electron, no tmux, no ssh, no agent, no token. `conformance:pocket` binds
 * nothing at all; the hostile client binds LOOPBACK on a port it found for
 * itself and closes it in its own `finally`, and this harness runs it inside
 * the clone exactly as the battery runs it.
 *
 * ## THE DELTA RULE
 *
 * The base's red rules are recorded first and each ablation must make its OWN
 * rule NEWLY red. That proves the ablation CAUSED the reddening rather than
 * inheriting it, and it lets this run while a sibling's half is not landed. A
 * red base is still reported and still fails the run unless
 * `P313_ALLOW_RED_BASE=1` says the operator knows why.
 *
 * Usage:
 *   node build/ablation-p313.mjs
 *   P313_ONLY=L2,R2,S2 node build/ablation-p313.mjs        named entries only
 *   P313_ONLY=O2a,O2k,O2l,R4x node build/ablation-p313.mjs  the Phase 316.7 arms, for one
 *   P313_ONLY=SU6a,SU6b,SU6c,SU6d,AF1a,AF2a,AF3a,AF4a,AF4b node build/ablation-p313.mjs  some of Phase 333.12.1's
 *   P313_ONLY=Q2a,Q2b,Q2c,Q2d,Q2e,Q2f,Q2g,Q2h,Q2i,Q2j,Q2k,Q2l,Q2m,Q2n,Q2o,Q2p,Q2q,Q2r,Q2s,Q2t,Q2u node build/ablation-p313.mjs  Phase 333.12.2's twenty-one
 *   P313_ONLY=NS1a,NS2a,NS3a,NS4a,NS5a,NS6a,NS7a,NS8a,NS9a,NS10a,NS11a,NS12a node build/ablation-p313.mjs  some of Phase 346's
 *   P313_ONLY=NS6e,NS6f,NS6g,NS6h node build/ablation-p313.mjs  the readiness, the ruled round's three plants and the fix round's
 *   P313_ONLY=RM1a,RM4b,RM5a,PS1b,PS4a,PS8b,PSHw node build/ablation-p313.mjs  some of Phase 348's
 *   P313_ONLY=RN1a,RN2b,RN5a,RN6c,RN9b,RN10a,X4r,G1r,RNHw node build/ablation-p313.mjs  some of Phase 349's
 *   P313_ONLY=Z3p,Z3q,Z3r,Z3s,Z3t,Z8p,Z8q,Z8r,Z8s,Z11p,Z11q,Z11r,Z31a,Z31b,Z31c,Z31d,Z31e,Z31f,Z31g,Z11s,Z32a,Z32b,Z32c,PK4a,PK5a node build/ablation-p313.mjs  Phase 350's twenty-five (Z31f, Z31g and Z11s its fix round's)
 *   P313_ONLY=Z12a,Z12b,Z12c,Z12d,Z12e,Z12f,Z12g,Z12h,Z12i,Z12j,Z12k,Z7x,Z8x,Z9h node build/ablation-p313.mjs  every Z12 arm and Phase 368's seven
 *   P313_ONLY=Z7t,Z7y,Z7z,Z7v,Z7u,Y15x node build/ablation-p313.mjs  Phase 325.1's six
 *   P313_ONLY=PS4a,PS4f,Y15t node build/ablation-p313.mjs  the arms its second ruled round moved or added
 *   P313_ONLY=DS1a,DS1b,DS2a,DS3a,DS3b,DS4a,DS5a,DS5b,DS6b,DS7a,DS8a,DS8b,DS8c,DS9 node build/ablation-p313.mjs  some of Phase 377's
 *   P313_ONLY=A4b,X4a,X9a,X9b,Y2a,Y2d,Y2e,Z13a,NS8a,X1j,X4w,X4r node build/ablation-p313.mjs  the twelve Phase 377 re-anchored
 *   P313_ONLY=SP1a,SP1b,SP2a,SP2b,SP2c,SP3a,SP3b,SP3c,SP3d,SP4a,SP4b,SP5a,SP5b,SP5c,SP6a,SP6b,SP7a,SP7b,SP7c,SP8a,SP9a,SP10a,SP10b node build/ablation-p313.mjs  Phase 378's SP arms
 *   P313_ONLY=A12a,A12b,A12c,A12d,A12e,A12f,A12g,A12h,A12i,A12j,A12k,A12l node build/ablation-p313.mjs  D9's twelve widenings
 *   P313_ONLY=A3,AR8i,AR10a,AR10b,AR10c,L5s node build/ablation-p313.mjs  the six Phase 378 re-anchored
 *   P313_ONLY=PR1a,PR1b,PR2a,PR3a,PR3b,PR4a,PR5a,PR5b,PR6a,PR7a,PR8a,PR9a,PR10a,WB1a,WB2a,WB3a,WB4a,WB4b,WB5a,WB6a,DS3m,DS6m,DS9m,D4e node build/ablation-p313.mjs  Phase 379's twenty-three and the one it re-anchored
 *   P313_ONLY=EA1a,EA1b,EA1c,EA2a,EA2b,EA2c,EA3a,EA3b,EA3c,EA4a,EA4b,EA5a,EA5b,EA5c,EA6a,EA6b,DS2p,DS4p,SP1p,SP2p,SP9p,SP9q,PR7p node build/ablation-p313.mjs  Phase 380's twenty-three
 *   P313_ONLY=EA2s,EA2t,EA3s,EA3t,EA3u,EA3v,EA3w,PR7s,EA1s,EA1t,SP2s,SP2t,DS2s,DS2t,DS4s,SP1s,SL3s,SL3t,SL1s,SL1t,SP10s,PR6s,EA4s,EA6s,EA6t,SL2s,SH1s node build/ablation-p313.mjs  Phase 380.1's new arms
 *   P313_ONLY=JS1a,JS2a,JS2b,JS3a,JS4a,JS4b,JS5a,JS6a,JS6b,JS7a,JS8a,JS8b,JS9a,JS9b,JS10a,JS10b,JS11a,JS12a,JS13a,DS9p,EA5p,DS6a node build/ablation-p313.mjs  Phase 381's twenty-one and the one it re-anchored
 *   P313_ONLY=DS2a,DS2p,EA1a,EA1b,EA2a,EA2b,EA2c,EA3a,EA3b,EA6b,PR7p node build/ablation-p313.mjs  the eleven Phase 380.1 re-anchored
 *   P313_ONLY=FD1a,FD1b,FD2a,FD3a,FD4a,FD4b,FD4c,FD5a,FD6a,FD7a,FD8a,FD8b,FD8c,FD8d,FD9a,FD9b,FD9c,FD10a,FD11a,FD12a,FD13a,FD14a,FD15a,FD15b,FD16a node build/ablation-p313.mjs  Phase 382's twenty-five
 *   P313_ONLY=PR1b,PR6a,PR7a,EA6b,SL3t,JS14b node build/ablation-p313.mjs  the six Phase 382 re-anchored
 *   P313_ONLY=FD8b,FD8e,FD8f,FD8g,FD8h,FD9c,FD15a,FD15c,FD15d,FD15e node build/ablation-p313.mjs  Phase 382's fix round: seven new and three re-anchored
 *   P313_ONLY=FD8i,FD8j,FD8k,FD8l,FD15a,FD15b,FD15c,FD15d,FD15e node build/ablation-p313.mjs  Phase 382's second fix round: four new, FD15a and FD15b re-anchored, FD15c to FD15e re-purposed
 *   P313_ONLY=P1a,FD8m,FD15a,FD15b,FD15c,FD15d,FD15e,FD15f,FD17a,FD17b,FD17c,FD17d,FD17e,FD17f,FD17g,FD17h node build/ablation-p313.mjs  Phase 382's third round (his ruling of 2026-12-08, "Redesign: own line"): FD15a to FD15e re-purposed on the files line, FD15f, FD17a to FD17h and FD8m new, P1a re-anchored
 *   P313_ONLY=SU07,SU08,SU21 node build/ablation-p313.mjs  the return's two arms and the confirm call's, read where Phase 378.2 moved them (SU21 re-pointed)
 *   P313_ALLOW_RED_BASE=1 node build/ablation-p313.mjs
 *   P313_SCRATCH=/private/var/tmp/<dir> node build/ablation-p313.mjs  the clone under that directory
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TAG = '[p313-ablation]';
const say = (line) => process.stdout.write(`${TAG} ${line}\n`);

const BIND = 'src/main/pocket/bind.ts';
const SERVER = 'src/main/pocket/server.ts';
const ROUTES = 'src/main/pocket/routes.ts';
const PAIRING = 'src/main/pocket/pairing.ts';
const TLS = 'src/main/pocket/tls.ts';
const HOSTILE = 'build/p313/hostile-client.mts';
const IPC = 'src/main/pocket/ipc.ts';
const SHARED = 'src/shared/ipc/pocket.ts';
const FACTS = 'src/main/pocket/facts.ts';
const CAPABILITIES = 'src/main/capabilities.ts';
// PHASE 330: the door process's modules, the Funnel child, the bridge's
// pocket member, the menu and the build's entry.
const TABLE = 'src/main/pocket/door/table.ts';
const LISTENER = 'src/main/pocket/door/listener.ts';
const SEND = 'src/main/pocket/door/send.ts';
const LIMITS = 'src/main/pocket/door/limits.ts';
const WIRE = 'src/main/pocket/door/wire.ts';
const DOOR_PROCESS = 'src/main/pocket/door-process.ts';
const FUNNEL = 'src/main/pocket/funnel.ts';
const PRELOAD_POCKET = 'src/preload/pocket.ts';
const MENU = 'src/main/menu.ts';
const VITE = 'electron.vite.config.ts';
// PHASE 332: the Mac's name check, the sheet that draws its answer, and the
// DNS stand-in every door probe runs.
const NAMES = 'src/main/pocket/public-name.ts';
const PHONE_SECTION = 'src/renderer/settings/PhoneSection.tsx';
const DNS_STANDIN = 'build/p332/dns-standin.mjs';
// The round after his ruling of 2026-09-30: the push seam, the one caller of
// beginPairing outside a test, waits for the name too (D9).
const SEAM = 'src/main/harness/push-seam.ts';
// PHASE 317: the one write path in the door's domain, and the one write
// implementation outside it.
const WRITES = 'src/main/pocket/writes.ts';
const POCKET_WRITES = 'src/main/sessions/pocket-writes.ts';
// PHASE 316.5: the key's port lives in ipc.ts; the bridge member is the
// preload's; the push seam is the one other composer of a PocketHost.
// PHASE 318: the module that types, outside the door's directory, and the
// seams it moved through: the core's bumps, the attach host's filter, the exec
// plane's stdin, and the shared pane reports.
const WRITER = 'src/main/reply/writer.ts';
const READER = 'src/main/reply/reader.ts';
const REPLY_GATE = 'src/main/reply/gate.ts';
const PRESS_SHAPES = 'src/main/reply/press-shapes.ts';
const QUESTION_ID = 'src/main/reply/question-id.ts';
const CORE = 'src/main/sessions/core.ts';
const ATTACH = 'src/main/attach/attach-host.ts';
const EXEC_PLANE = 'src/main/machines/exec-plane.ts';
const FOCUS_REPORT = 'src/renderer/terminal/keys/focus-report.ts';
// PHASE 337: the Screen's read and its keys, outside the door like the reply,
// and the shared control client whose block matching the Screen relies on.
const SCREEN_KEYS = 'src/main/screen/keys.ts';
const SCREEN_WATCH = 'src/main/screen/watch.ts';
const SCREEN_READ = 'src/main/screen/read.ts';
const SCREEN_COMPOSE = 'src/main/screen/compose.ts';
const REMOTE_SCREEN = 'src/main/machines/remote-screen.ts';
const CONTROL_CLIENT = 'src/main/tmux/control-client.ts';
// PHASE 337.1: the page reader.
const SCREEN_SCROLLBACK = 'src/main/screen/scrollback.ts';
// PHASE 333.1: the sheet's step composer.
const STEPS = 'src/renderer/settings/phone/steps.ts';
// PHASE 333.12: the allowed set's pure module and the route ledger.
const ALLOWED_ROUTES = 'src/main/pocket/allowed-routes.ts';
const LEDGER = 'src/main/pocket/route-ledger.ts';
// PHASE 346: the phone's start, outside the door like the reply and the
// Screen; its sentences; and the login-shell PATH's synchronous read.
const POCKET_START = 'src/main/sessions/pocket-start.ts';
const START_COPY = 'src/shared/start-copy.ts';
const RESOLVE = 'src/main/tmux/resolve.ts';
// PHASE 348: the one buffer helper, the Screen's paste verb, the paste's text
// rule, the two gate environments, main's Remove gate and the screen's words.
const BUFFER = 'src/main/reply/buffer.ts';
const SCREEN_PASTE = 'src/main/screen/paste.ts';
const TEXT_RULES = 'src/main/reply/text-rules.ts';
const SESSION_GATES = 'src/shared/session-gates.ts';
const LIFECYCLE_GATE = 'src/main/sessions/lifecycle-gate.ts';
const SCREEN_COPY = 'src/shared/screen-copy.ts';
// PHASE 349: the one name rule, and the far rename whose warnings log a code.
const SESSION_NAMES = 'src/shared/session-names.ts';
// PHASE 368: the composer's width tables and its seven joining rules, moved
// out of src/main/screen so the Mac's terminal reads the phone's own.
const SHARED_CELLS = 'src/shared/cells.ts';
const SHARED_CELL_WIDTHS = 'src/shared/cell-widths.ts';
const REMOTE_SESSIONS = 'src/main/machines/remote-sessions.ts';
// PHASE 377: a paired device's scope and levels, its reads and its writes.
const DEVICE_SCOPE = 'src/main/pocket/device-scope.ts';
const DEVICE_ROUTES = 'src/main/pocket/device-routes.ts';
const DEVICE_WRITES = 'src/main/pocket/device-writes.ts';
// PHASE 378: the invite and its one writer with no press, the door's
// cryptography the second Mac's client shares, and the sharing contract.
const INVITES = 'src/main/pocket/invites.ts';
const DOOR_CRYPTO = 'src/main/pocket/door-crypto.ts';
const SHARING_CONTRACT = 'src/shared/ipc/sharing.ts';
// PHASE 379: the peer handler, the way back on both Macs, and the wiring that
// hands the way back the door's own facts and writes.
const PEER_SERVER = 'src/main/pocket/peer-server.ts';
const WAYBACK_DOOR = 'src/main/sharing/wayback-door.ts';
const WAYBACK_CLIENT = 'src/main/sharing/wayback-client.ts';
// PHASE 380: the joining Mac's sessions, where a shared row's agent is held.
const SHARING_SESSIONS = 'src/main/sharing/sessions.ts';
// PHASE 380.1: Settings, Shared Projects, where a row that reaches shells draws its mark.
const SHARED_PROJECTS_SECTION = 'src/renderer/settings/SharedProjectsSection.tsx';
// PHASE 382: the owner's files door and its git, the joining Mac's reader, and the seam in main.
const FILES_DOOR = 'src/main/sharing/files-door.ts';
const FILES_GIT = 'src/main/sharing/files-git.ts';
const FILES_JOINER = 'src/main/sharing/files.ts';
const MACHINES_IPC = 'src/main/machines/ipc.ts';

/**
 * The checks this harness runs inside the clone, in order. Each prints its
 * findings as `[p313 <rule>]`, which is what the delta below reads.
 */
const CHECKS = [
  // PHASE 348: the read gate's own self-test breaks clauses in memory, so in
  // the clone it is skipped and every arm is judged on its rule alone, never
  // on a self-test plant whose text the arm moved (build/p348/SPEC.md §7.1).
  ['gate', ['build/conformance-pocket.mjs'], { env: { P313_NO_SELF_TEST: '1' } }],
  ['hostile', ['build/p313/hostile-client.mjs']],
  // PHASE 316.7: the route's own unit fixtures, DRIVEN, for the two arms whose
  // clause a text rule could miss in a shape nobody wrote yet (O2k, O2l). It
  // runs vitest over the one file, in the clone, and a failure is the tag
  // `[p313 unit]`, which this harness writes itself because vitest prints none.
  ['unit', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/routes.test.ts'], { tag: 'unit', relative: true }],
  // PHASE 333.1: the return's own windows, DRIVEN over the shipping owner
  // (build/p3331/SPEC.md §7.2), for the arms whose clause only an interleaving
  // shows. `[p313 return]` is this harness's own tag, as `unit` is.
  ['return', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p3331-return.test.ts'], { tag: 'return', relative: true }],
  // PHASE 333.1's fix round: three more driven owners, for the arms whose
  // clause no text rule reads: the stat deciding over a read that answered
  // (`setup`), the account's bound (`funnel`) and step 1's line and hover
  // (`steps`). Each is this harness's own tag, as `unit` and `return` are.
  ['setup', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p3331-setup.test.ts'], { tag: 'setup', relative: true }],
  ['funnel', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/funnel.test.ts'], { tag: 'funnel', relative: true }],
  ['steps', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/renderer/settings/__tests__/p3331-steps.test.tsx'], { tag: 'steps', relative: true }],
  // PHASE 333.12 (build/p33312/SPEC.md §6.4): the allowed set's and the served
  // set's own driven owners, for the arms whose clause only an interleaving or
  // a recorded order shows (the record before the store, the narrowings, the
  // last check's fourth ask). `[p313 allowed]` and `[p313 served]` are this
  // harness's own tags, as `unit` is.
  ['allowed', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p33312-allowed-routes.test.ts'], { tag: 'allowed', relative: true }],
  ['served', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p33312-served.test.ts'], { tag: 'served', relative: true }],
  // PHASE 333.12's FIX ROUND: the sheet's own driven owner, for the arm whose
  // clause only a drawn block shows (the honesty sentence composed over what
  // the Allow beside it grants). `[p313 phone]` is this harness's own tag.
  ['phone', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/renderer/settings/__tests__/p316-phone-section.test.tsx'], { tag: 'phone', relative: true }],
  // PHASE 333.12.1 (build/p333121/SPEC.md §6.2): the face's own driven owner,
  // for the arms whose clause only a composed face or a moved hashed fact
  // shows (the id fallback, a waiting route said twice, the phones' order,
  // the program read as its basename, and a fact that moves the hash but no
  // line of Details). `[p313 face]` is this harness's own tag, as `unit` is.
  ['face', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p333121-face.test.ts'], { tag: 'face', relative: true }],
  // PHASE 333.12.2 (build/p33122/SPEC.md §6.2): the one-start rows, DRIVEN over
  // the shipping owner, for the arms whose clause only an order of jobs shows.
  ['onestart', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p33122-one-start.test.ts'], { tag: 'onestart', relative: true }],
  // PHASE 350 (build/p350/SPEC.md §7.2): the page offer, the door's copy, the
  // parse of a lone page and the shipping keys verb's grace, DRIVEN by the Mac
  // builder's two files. `[p313 pages]` is this harness's own tag, as `unit` is.
  ['pages', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/screen/__tests__/p350-pages.test.ts', 'src/main/pocket/__tests__/p350-pages-wire.test.ts'], { tag: 'pages', relative: true }],
  // PHASE 377 (build/p377/SPEC.md §7.1, §7.3): the phase's four vitest files,
  // DRIVEN in the clone, for the arms whose edit is a row's "red without it":
  // the store, the reads, the host and the writes. `[p313 devices]` is this
  // harness's own tag, as `unit` is.
  ['devices', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p377-scope-store.test.ts', 'src/main/pocket/__tests__/p377-device-reads.test.ts', 'src/main/pocket/__tests__/p377-host.test.ts', 'src/main/pocket/__tests__/p377-device-writes.test.ts'], { tag: 'devices', relative: true }],
  // PHASE 378 (build/p378/SPEC.md §8.1, §8.3): the phase's three vitest files
  // over the invite, the door's host and the listener, DRIVEN in the clone,
  // for the arms whose edit is a row's "red without it" (A1 to A18, P1 and H1
  // to H7, L1 to L3). `[p313 shares]` is this harness's own tag, as `unit` is.
  ['shares', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p378-invite.test.ts', 'src/main/pocket/__tests__/p378-door.test.ts', 'src/main/pocket/door/__tests__/p378-listener.test.ts'], { tag: 'shares', relative: true }],
  // PHASE 379 (build/p379/SPEC.md §9.1, §9.3): the phase's door, listener,
  // host, way-back and registrar files, DRIVEN in the clone, for the arms whose
  // edit is a §9.1 row's "red without it" (R1 to R12, L1 to L4, O1 to O9, W1 to
  // W14, I1 to I4). `[p313 orchestrator]` is this harness's own tag, as `unit` is.
  ['orchestrator', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p379-door.test.ts', 'src/main/pocket/door/__tests__/p379-peer-listener.test.ts', 'src/main/pocket/__tests__/p379-host.test.ts', 'src/main/sharing/__tests__/p379-wayback.test.ts', 'src/main/sharing/__tests__/p379-registrar.test.ts'], { tag: 'orchestrator', relative: true }],
  // PHASE 380 (build/p380/SPEC.md §8.2, §8.5): the phase's two vitest files
  // (E1 to E11 over the scope, the invite, the hash, the join and the status;
  // J1 to J6 over the joining Mac's rows), the moved p378-invite.test.ts
  // rows and p378-door.test.ts, where E11 (the status's everyAgent) and the
  // moved H7 live, DRIVEN in the clone. `[p313 agents]` is this harness's own tag, as
  // `unit` is.
  ['agents', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p380-every-agent.test.ts', 'src/main/sharing/__tests__/p380-joiner-agents.test.ts', 'src/main/pocket/__tests__/p378-invite.test.ts', 'src/main/pocket/__tests__/p378-door.test.ts'], { tag: 'agents', relative: true }],
  // PHASE 380.1 (build/p3801/SPEC.md §8.2, §8.5): the phase's three vitest
  // files (S1 to S10 over the scope, the reach, the hash, the join, the
  // subtraction and the status; J1 over the joining Mac's shell rows; R1 to R3
  // over the Settings mark and the words) and the moved p378-invite.test.ts
  // rows (A12's widenings 16 to 18), DRIVEN in the clone. `[p313 shells]` is
  // this harness's own tag, as `unit` is.
  ['shells', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/pocket/__tests__/p3801-shells.test.ts', 'src/main/sharing/__tests__/p3801-joiner-shells.test.ts', 'src/main/pocket/__tests__/p378-invite.test.ts', 'src/renderer/sharing/__tests__/p3801-surfaces.test.tsx'], { tag: 'shells', relative: true }],
  // PHASE 381 (build/p381/SPEC.md §8.1, §8.3): the phase's two vitest files
  // (J1 to J16 over the phone's shared facts and the relay; D1 to D5 over the
  // door), DRIVEN in the clone, for the arms whose edit is a row's "red
  // without it". `[p313 joins]` is this harness's own tag, as `unit` is.
  ['joins', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/sharing/__tests__/p381-phone-shares.test.ts', 'src/main/pocket/__tests__/p381-door.test.ts'], { tag: 'joins', relative: true }],
  // PHASE 382's FIX ROUND (build/p382/SPEC.md §As built, the fix round): the
  // owner's files door (F14 a large file's two sides, F15 a submodule runs
  // nothing, F16 the owner's main thread) and the files line rule (L1 to L3),
  // DRIVEN in the clone. `[p313 files]` is this harness's own tag.
  ['files', ['node_modules/vitest/vitest.mjs', 'run', '--no-cache', 'src/main/sharing/__tests__/p382-files-door.test.ts', 'src/main/sharing/__tests__/p382-door-lines.test.ts', 'src/main/pocket/door/__tests__/p382-files-line.test.ts'], { tag: 'files', relative: true }]
];

/**
 * The ablations. `rule` is the check rule that must go NEWLY red. `why` is what
 * the clause is FOR, in the words of the entry or the research that produced
 * it, so a reader of a failure knows what was lost rather than only that
 * something moved.
 */
const ABLATIONS = [
  // -------------------------------------------------------------------------
  // The bind. Since Phase 330 the one listen is the door process's own, on
  // loopback, on an ephemeral port.
  // -------------------------------------------------------------------------
  {
    n: 'L1',
    rule: 'L1',
    name: 'a second listen call in the domain',
    why: 'two listeners is two binds, and the second one is the one nobody reviewed. The door process is the only thing that listens, because a listener anywhere else parses a stranger’s bytes somewhere that holds his credentials.',
    file: LISTENER,
    from: '    // THE ONE LISTEN IN THE DOMAIN.',
    to: "    server.listen(0, '127.0.0.1');\n    // THE ONE LISTEN IN THE DOMAIN.",
    needs: ['gate']
  },
  {
    n: 'L2',
    rule: 'L2',
    name: 'the door binds every interface',
    why: 'THIS IS ONE OF THE ONES THAT MATTER MOST. A door on 0.0.0.0 is a door on his home Wi-Fi, his hotel Wi-Fi and every network he ever joins, beside the one Funnel publishes. It is ONE STRING.',
    file: LISTENER,
    from: "server.listen(0, '127.0.0.1', () => {",
    to: "server.listen(0, '0.0.0.0', () => {",
    needs: ['gate']
  },
  {
    n: 'L2b',
    rule: 'L2',
    name: 'the host is computed rather than the literal 127.0.0.1',
    why: 'a host that is computed is a host nobody can read here, and the macOS Tailscale variants forward only to loopback (research 132 §3.8).',
    file: LISTENER,
    from: "server.listen(0, '127.0.0.1', () => {",
    to: 'server.listen(0, host.name, () => {',
    needs: ['gate']
  },
  {
    n: 'L3',
    rule: 'L3',
    name: 'the Funnel target is not loopback',
    why: 'the child forwards the internet to its target. A target that is not the listener’s 127.0.0.1 forwards it to something that is not the door.',
    file: FUNNEL,
    from: '  return `127.0.0.1:${String(localPort)}`;',
    to: '  return `127.0.0.2:${String(localPort)}`;',
    needs: ['gate']
  },
  {
    n: 'L3b',
    rule: 'L3',
    name: 'the Funnel target’s port is a stored field rather than the one the listener reported',
    why: 'the local port is ephemeral and the listener reports it; a stored port is a port something else may hold, and the child would publish that instead.',
    file: IPC,
    from: '          localPort: door.localPort',
    to: '          localPort: fields.publicPort',
    needs: ['gate']
  },
  {
    n: 'L4',
    rule: 'L4',
    name: 'the listener takes a fixed port',
    why: 'the phone is told the PUBLIC port; the local one is told to the Funnel child alone, and a fixed one is a setting nothing needs that something can squat.',
    file: LISTENER,
    from: "server.listen(0, '127.0.0.1', () => {",
    to: "server.listen(8443, '127.0.0.1', () => {",
    needs: ['gate']
  },
  {
    n: 'L4b',
    rule: 'L4',
    name: 'port 443 becomes one of the door’s',
    why: 'research 132 §9 condition 6: 8443, then 10000, and 443 is his.',
    file: FUNNEL,
    from: 'export const FUNNEL_PORTS: readonly number[] = POCKET_PUBLIC_PORTS;',
    to: 'export const FUNNEL_PORTS: readonly number[] = [443, ...POCKET_PUBLIC_PORTS];',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // The table, in door/table.ts since Phase 330.
  // -------------------------------------------------------------------------
  {
    n: 'R1',
    rule: 'R1',
    name: 'the route table unfrozen',
    why: 'a closed table that anything can push a row onto at run time is not closed.',
    file: TABLE,
    from: 'export const POCKET_ROUTES: readonly PocketRoute[] = Object.freeze([',
    to: 'export const POCKET_ROUTES: readonly PocketRoute[] = (['
  },
  {
    n: 'R1b',
    rule: 'R1',
    name: 'the module that re-exports the table grows a prefix match',
    why: 'routes.ts answers the routes and re-exports the table; a prefix match there is the wildcard a closed table exists to refuse, whichever file it is in.',
    file: ROUTES,
    from: 'export function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {',
    to: "export const nearly = (p: string): boolean => p.startsWith('/v1');\nexport function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {",
    needs: ['gate']
  },
  {
    n: 'R2',
    rule: 'R2',
    name: 'a read route turned into a POST',
    why: 'A ROW THAT SAYS IT IS A READ IS A GET. A POST that declares reads: true is a write nobody counted, however its handler is written today (the closed write list is end, Phase 317).',
    file: TABLE,
    from: "{ id: 'blocked', method: 'GET', path: '/v1/blocked', reads: true, windowOnly: false, signed: true }",
    to: "{ id: 'blocked', method: 'POST', path: '/v1/blocked', reads: true, windowOnly: false, signed: true }"
  },
  {
    n: 'R2b',
    rule: 'R2',
    name: 'a read route declares reads: false',
    why: 'the `reads` field exists so that adding a write is a VISIBLE EDIT TO THE TABLE, and the write list is closed: end (Phase 317).',
    file: TABLE,
    from: "{ id: 'turns', method: 'GET', path: '/v1/turns', reads: true",
    to: "{ id: 'turns', method: 'GET', path: '/v1/turns', reads: false"
  },
  {
    n: 'R3',
    rule: 'R3',
    name: 'the domain names a status setter',
    why: "CLAUDE.md refusal 5 read into this door: no configuration mechanism may set a session's status.",
    file: TABLE,
    from: 'export const POCKET_ROUTES',
    to: "const seen = 'applyDetectedStatus';\nexport const POCKET_ROUTES",
    needs: ['gate']
  },
  {
    n: 'R3b',
    rule: 'R3',
    name: 'the domain imports the credentials domain',
    why: 'a door that can read a credential is a door that can hand one out.',
    file: ROUTES,
    from: "import { attentionRows, blockedAge, type WakeWindow } from '../tray/attention';",
    to: "import { attentionRows, blockedAge, type WakeWindow } from '../tray/attention';\nimport type { VaultSeal } from '../credentials/vault';"
  },
  {
    n: 'R3c',
    rule: 'R3',
    name: 'the door imports the push engine',
    why: 'the door speaks to a phone and nothing else; a door that can name the sender is one edit away from sending.',
    file: IPC,
    from: "import { createPocketHandler } from './server';",
    to: "import { createPocketHandler } from './server';\nimport '../push/engine';",
    needs: ['gate']
  },
  {
    n: 'R3d',
    rule: 'R3',
    name: 'main’s door module imports child_process',
    why: 'CLAUDE.md refusal 8: the domain starts the program resolveTailscale answered and /bin/ps from funnel.ts, and the door process from bind.ts, and nothing else.',
    file: BIND,
    from: "import { join } from 'node:path';",
    to: "import { join } from 'node:path';\nimport { execFile } from 'node:child_process';\nvoid execFile;",
    needs: ['gate']
  },
  {
    n: 'R3e',
    rule: 'R3',
    name: 'the Funnel child is spawned on a program that is not the one resolved',
    why: 'THE SPAWN IS THE CONFIRMED FIELD. What runs is resolveTailscale’s answer, hashed; a literal program is a start nobody confirmed.',
    file: FUNNEL,
    from: '    child = deps.spawn(input.program, argv);',
    to: "    child = deps.spawn('/bin/sh', argv);",
    needs: ['gate']
  },
  {
    n: 'R3f',
    rule: 'R3',
    name: 'the ps wrapper runs something that is not /bin/ps',
    why: 'the record’s two reads are the one other program the domain runs, by its absolute path.',
    file: FUNNEL,
    from: "  const started = await execReal('/bin/ps', ['-p', String(pid), '-o', 'lstart='], { env });",
    to: "  const started = await execReal('/bin/sh', ['-p', String(pid), '-o', 'lstart='], { env });",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // Admission.
  // -------------------------------------------------------------------------
  {
    n: 'A1',
    rule: 'A1',
    name: 'the door sets a cookie',
    why: 'a cookie is the one credential a browser sends to whoever holds the origin next.',
    file: SEND,
    from: "  res.setHeader('Cache-Control', 'no-store');",
    to: "  res.setHeader('Cache-Control', 'no-store');\n  res.setHeader('Set-Cookie', 'tortie=1');",
    needs: ['gate']
  },
  {
    n: 'A1b',
    rule: 'A1',
    name: 'the door reads an Authorization header',
    why: 'there is no bearer anywhere, because a bearer on a port is captured by whoever holds the port next.',
    file: LISTENER,
    from: '    // REFUSAL 2. Before the path, before the query, before the body.',
    to: "    const bearer = req.headers['authorization'];\n    void bearer;\n    // REFUSAL 2. Before the path, before the query, before the body.",
    needs: ['gate']
  },
  {
    n: 'A2',
    rule: 'A2',
    name: "the hook server's token-in-the-path shape appears on this door",
    why: 'a URL-borne secret leaves by Referer the first time a client follows an outbound link.',
    file: TABLE,
    from: 'export function matchPocketRoute(',
    to: 'const TOKEN_PATH = /^\\/h\\/([0-9a-f]{32})$/;\nexport function matchPocketRoute(',
    needs: ['gate']
  },
  {
    n: 'A3',
    rule: 'A3',
    name: 'the body is read before the pairing window is asked',
    why: 'mechanism 3: /pair is dead outside a window, and a dead route reads nothing, because reading is what an attacker measures.',
    file: LISTENER,
    // Re-anchored by Phase 378: refusal 4 asks the window's own deadline too
    // (build/p378/SPEC.md D12), and readCapped takes its cut.
    from: "    if (route.windowOnly && (!windowOpen || deadlinePassed())) return refuseRequest(res, 'window');",
    to: "    const early = await readCapped(req, POCKET_PAIR_BODY_CAP_BYTES, false);\n    void early;\n    if (route.windowOnly && (!windowOpen || deadlinePassed())) return refuseRequest(res, 'window');",
    needs: ['gate']
  },
  {
    n: 'A3t',
    rule: 'R2',
    name: '/pair stops being window-only in the table',
    why: 'a permanently live /pair is a permanently open door.',
    file: TABLE,
    from: "{ id: 'pair', method: 'POST', path: '/pair', reads: true, windowOnly: true, signed: false }",
    to: "{ id: 'pair', method: 'POST', path: '/pair', reads: true, windowOnly: false, signed: false }"
  },
  // -------------------------------------------------------------------------
  // The one writer, the shutdown and the log.
  // -------------------------------------------------------------------------
  {
    n: 'S1',
    rule: 'S1',
    name: 'Referrer-Policy emitted from a second place',
    why: 'one header, one place: a second emitter is a response that forgot.',
    file: SEND,
    from: "  res.setHeader('Referrer-Policy', 'no-referrer');",
    to: "  res.setHeader('Referrer-Policy', 'no-referrer');\n  if (status >= 400) res.setHeader('Referrer-Policy', 'no-referrer');",
    needs: ['gate']
  },
  {
    n: 'S3',
    rule: 'S3',
    name: 'main’s stop closes admission AFTER an await',
    why: 'hooks.ts:256-281 is the shape: admission closes on the FIRST LINE of the stop, before any await. One await before it and a request forwarded in that window composes an answer from a door that is going away.',
    file: BIND,
    from: "    const startedAt = Date.now();\n    this.shuttingDown = true;\n    this.post({ kind: 'shutdown' });",
    to: "    const startedAt = Date.now();\n    await Promise.resolve();\n    this.shuttingDown = true;\n    this.post({ kind: 'shutdown' });",
    needs: ['gate']
  },
  {
    n: 'S3b',
    rule: 'S3',
    name: 'the door process’s stop closes admission AFTER an await',
    why: 'the door is two processes now, and a stop that closed admission in one and awaited before the other would answer a request the person had switched off.',
    file: LISTENER,
    from: '    stopping = true;\n    shuttingDown = true;',
    to: '    stopping = true;\n    await Promise.resolve();\n    shuttingDown = true;',
    needs: ['gate']
  },
  {
    n: 'G1',
    rule: 'G1',
    name: "a refusal's log line carries the body",
    why: "never a token, a body or a conversation line in the log: app.log is capped at 2 MiB with one archive.",
    file: SERVER,
    from: 'pocketLog.warn(`refused a request at the door: ${reason}`);',
    to: 'pocketLog.warn(`refused a request at the door: ${reason}`, { body: reason });',
    needs: ['gate']
  },
  {
    n: 'W1',
    rule: 'W1',
    name: 'the sealed identity written with no mode',
    why: 'one write in the domain that is looser than its sibling is the one a later round copies.',
    file: TLS,
    from: "  writeFileSync(tmp, `${JSON.stringify(file, null, 2)}\\n`, {\n    encoding: 'utf8',\n    mode: 0o600\n  });",
    to: "  writeFileSync(tmp, `${JSON.stringify(file, null, 2)}\\n`, 'utf8');",
    needs: ['gate']
  },
  {
    n: 'R4',
    rule: 'R4',
    name: 'a FOURTH read route added under an existing route id',
    why: '"the route table is closed" is a promise about WHICH PATHS EXIST, and R4 pins the set by sha256.',
    file: TABLE,
    from: "  { id: 'turns', method: 'GET', path: '/v1/turns', reads: true, windowOnly: false, signed: true }",
    to: "  { id: 'turns', method: 'GET', path: '/v1/turns', reads: true, windowOnly: false, signed: true },\n  { id: 'turns', method: 'GET', path: '/v1/everything', reads: true, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'R5',
    rule: 'R5',
    name: 'the turn limit handed on unclamped',
    why: "one wide range must not read a whole session into memory.",
    file: ROUTES,
    from: '          ? Math.min(Math.floor(asked), MAX_TURN_LIMIT)',
    to: '          ? Math.floor(asked)',
    needs: ['gate']
  },
  {
    n: 'B1',
    rule: 'B1',
    name: 'the bridge installs a pocket member main no longer serves',
    why: 'every invoke on that member rejects at run time with "No handler registered", which is a bridge advertising a surface that throws.',
    file: CAPABILITIES,
    from: '  registerPocketIpc(ipcMain, pocketHost);\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'B1b',
    rule: 'B1',
    name: 'the bridge drops pocket:openApproval while the contract and the host keep it',
    why: 'eleven channels in three places: the one that is missing is the Open Tailscale button that throws.',
    file: PRELOAD_POCKET,
    from: "  openApproval: () => invoke('pocket:openApproval'),",
    to: "  openApproval: () => Promise.resolve(false),",
    needs: ['gate']
  },
  {
    n: 'B1c',
    rule: 'B1',
    name: 'the bridge drops pocket:choosePushKey while the contract and the host keep it (Phase 316.5)',
    why: 'thirteen channels in three places: the one that is missing is the Choose… button that answers something main never said.',
    file: PRELOAD_POCKET,
    from: "  choosePushKey: () => invoke('pocket:choosePushKey'),",
    to: '  choosePushKey: () => Promise.resolve({ kept: false, refusal: null }),',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // K3: the push key never enters the door (Phase 316.5).
  // -------------------------------------------------------------------------
  {
    n: 'K3a',
    rule: 'K3',
    name: 'a port member answers the p8',
    why: 'the port is how the key reaches the sheet, so it is also how the key would reach the door: an id that is public, a sentence, whether a key was kept, and nothing else.',
    file: IPC,
    from: '  chooseKey(sender: WebContents): Promise<PocketPushKeyResult>;',
    to: '  chooseKey(sender: WebContents): Promise<PocketPushKeyResult & { p8: string }>;',
    needs: ['gate']
  },
  {
    n: 'K3b',
    rule: 'K3',
    alsoRed: ['R3'],
    name: 'ipc.ts imports the alerts’ composition',
    why: 'a door that can name the composition holding the sender and the Apple push key can be made to read the key; it reaches them through the port it is handed.',
    file: IPC,
    from: "import { createPocketHandler } from './server';",
    to: "import { createPocketHandler } from './server';\nimport { createPhoneAlerts } from '../alerts/index';\nvoid createPhoneAlerts;",
    needs: ['gate']
  },
  {
    n: 'K3d',
    rule: 'K3',
    name: 'whether this Mac can send asks the port for more than the key id (research 136)',
    why: '/pair’s answer asks it while a window is open, and /pair is reached from the internet: it may read the public key id and nothing else of the port.',
    file: IPC,
    from: '    return (this.deps.alerts?.keyId() ?? null) !== null;',
    to: "    return (this.deps.alerts?.keyId() ?? null) !== null && this.deps.alerts?.sentence() !== 'p3165';",
    needs: ['gate']
  },
  {
    n: 'K3c',
    rule: 'K3',
    name: 'the push seam hands the host an alerts port',
    why: 'the port reaches the key’s store; only the composition that holds the production sender hands it in, and a harness that did would carry a second sender’s port into the sheet.',
    file: SEAM,
    from: '  const host = new PocketHost({ facts });',
    to: '  const host = new PocketHost({ facts, alerts: undefined });',
    needs: ['gate']
  },
  {
    n: 'T1',
    rule: 'T1',
    name: 'a check dials the door on a tailnet address instead of loopback',
    why: "his rule: nothing in this repository binds or dials a real interface. The arm is read from the source and never run, so no packet leaves.",
    file: HOSTILE,
    from: "netConnect(localPort, '127.0.0.1')",
    to: "netConnect(localPort, '100.64.0.1')",
    needs: ['gate']
  },
  {
    n: 'H1a',
    rule: 'H1',
    name: 'the door composes an HTML document again',
    why: 'his ruling, "lets skip the web app": a page is not this phase to serve.',
    file: SEND,
    from: "  if (bytes !== null) res.setHeader('Content-Type', 'application/json; charset=utf-8');",
    to: "  const page = '<!doctype html><title>Tortie</title>';\n  void page;\n  if (bytes !== null) res.setHeader('Content-Type', 'application/json; charset=utf-8');",
    needs: ['gate']
  },
  {
    n: 'H1b',
    rule: 'H1',
    name: 'an answer served as text/html',
    why: 'every answer this door writes is JSON for the phone app.',
    file: SEND,
    from: "  if (bytes !== null) res.setHeader('Content-Type', 'application/json; charset=utf-8');",
    to: "  if (bytes !== null) res.setHeader('Content-Type', 'text/html; charset=utf-8');",
    needs: ['gate']
  },
  {
    n: 'N1',
    rule: 'N1',
    alsoRed: ['R4'],
    name: 'a push route added to the table',
    why: 'the device token rides inside the sealed pairing presentation, so no route is added for the push.',
    file: TABLE,
    from: "  { id: 'turns', method: 'GET', path: '/v1/turns', reads: true, windowOnly: false, signed: true }",
    to: "  { id: 'turns', method: 'GET', path: '/v1/turns', reads: true, windowOnly: false, signed: true },\n  { id: 'push', method: 'GET', path: '/v1/push', reads: true, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'N2',
    rule: 'N2',
    name: 'a device token put on the view the renderer is handed',
    why: 'the token is an address at Apple and stays in main.',
    file: SHARED,
    from: "  alerts: 'none' | 'on' | 'stopped';",
    to: "  alerts: 'none' | 'on' | 'stopped';\n  pushToken: string;",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // K2: no tailnet key anywhere under src/ (K1 became K2 in Phase 330).
  // -------------------------------------------------------------------------
  {
    n: 'K2a',
    rule: 'K2',
    name: 'the sheet’s view carries a tailnet key again',
    why: 'the phone never joins the tailnet, so no code carries its key; a field for one is the first line of bringing it back.',
    file: SHARED,
    from: 'export interface PocketPairingView {\n  state: PocketPairingState;',
    to: 'export interface PocketPairingView {\n  state: PocketPairingState;\n  tailnetKey: string | null;',
    needs: ['gate']
  },
  {
    n: 'K2b',
    rule: 'K2',
    alsoRed: ['F2'],
    name: 'the QR carries a tk again',
    why: 'the v:2 code carried his tailnet key as plain JSON the iPhone Camera shows to whatever it offers to do with text (research 132 §10 item 1).',
    file: PAIRING,
    from: '      exp: expiresAt\n    });',
    to: '      exp: expiresAt,\n      tk: null\n    });',
    needs: ['gate']
  },
  {
    n: 'K2c',
    rule: 'K2',
    name: 'a tskey- prefix spelled in a production file',
    why: 'Tortie holds no Tailscale credential of any kind (research 128 §3.2).',
    file: ROUTES,
    from: 'export function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {',
    to: "export const KEY_SHAPE = 'tskey-auth-';\nexport function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {",
    needs: ['gate']
  },
  {
    n: 'O1a',
    rule: 'O1',
    name: 'others is no longer capped',
    why: 'an answer of unbounded size on a phone on a train.',
    file: ROUTES,
    from: '        .slice(0, POCKET_OTHERS_MAX)',
    to: '        .slice(0)'
  },
  {
    n: 'O1b',
    rule: 'O1',
    name: 'others stops being the complement of the blocked set',
    why: 'a waiting session drawn twice, once in each list.',
    file: ROUTES,
    from: '        .filter((s) => !blockedIds.has(s.id))',
    to: '        .filter((s) => s.id.length > 0)'
  },
  // -------------------------------------------------------------------------
  // F2: the QR (F1 became F2).
  // -------------------------------------------------------------------------
  {
    n: 'F2a',
    rule: 'F2',
    name: 'the QR pins the CERTIFICATE again',
    why: 'the certificate is renewed every 397 days, so a certificate pin un-pairs every phone.',
    file: IPC,
    from: 'spkiPinOf(door.publicKeyFingerprint)',
    to: 'spkiPinOf(door.certificateFingerprint)',
    needs: ['gate']
  },
  {
    n: 'F2b',
    rule: 'F2',
    name: 'the QR says v:2',
    why: 'a v:2 reader would look for fields v:3 does not carry and dial a name as if it were an address.',
    file: PAIRING,
    from: 'export const POCKET_QR_VERSION = 3;',
    to: 'export const POCKET_QR_VERSION = 2;',
    needs: ['gate']
  },
  {
    n: 'F2c',
    rule: 'F2',
    name: 'a window opens with nothing to pin',
    why: 'a QR carrying fp: null tells a phone to trust whatever answers.',
    file: PAIRING,
    from: "    if (pin === null) throw gmuxError('INVALID_INPUT', NO_DOOR_TO_PIN);\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'F2d',
    rule: 'F2',
    name: 'the QR’s keys reordered',
    why: 'the vectors pin the code byte for byte; the order is part of the format the phone was built against.',
    file: PAIRING,
    from: '      host: fields.publicName,\n      port: fields.publicPort,',
    to: '      port: fields.publicPort,\n      host: fields.publicName,',
    needs: ['gate']
  },
  {
    n: 'T2a',
    rule: 'T2',
    name: '/v1/turns reads the store without the refresh',
    why: 'a bare read answers what the conversation WAS.',
    file: ROUTES,
    from: '      await refresh(sessionId);\n      // AGAIN, after the yield (see `session`).',
    to: '      // AGAIN, after the yield (see `session`).'
  },
  {
    n: 'T2b',
    rule: 'T2',
    name: 'a turn built without toTurnView',
    why: 'toTurnView holds the one clip.',
    file: FACTS,
    from: "  const view = toTurnView(turn, turn.gitVerdict ?? 'nothing-to-check', false);",
    to: "  const view = { ...turn, git: 'nothing-to-check' as const, namedOnlyOutside: false, askClipped: false, answerClipped: false };"
  },
  {
    n: 'T2c',
    rule: 'T2',
    name: 'the composer’s refresh stops going through the one read path',
    why: 'the production composer must refresh through sessionActivity.',
    file: FACTS,
    from: '      const answer = await sessionActivity(deps.overview, { sessionIds: [sessionId] });',
    to: '      const answer = { sessions: [] as OverviewSessionActivity[] };',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // L5: the fork and the spawn, from the queued start, behind the gate, each
  // right after the last-press check.
  // -------------------------------------------------------------------------
  {
    n: 'L5a',
    rule: 'L5',
    name: 'the launch step stops asking for bindAtLaunch',
    why: 'CLAUDE.md refusal 8: a door switched on for the session would open every time Tortie starts.',
    file: IPC,
    from: "    if (store === null || !store.enabled || !store.bindAtLaunch) return 'off';",
    to: "    if (store === null || !store.enabled) return 'off';",
    needs: ['gate']
  },
  {
    n: 'L5b',
    rule: 'L5',
    name: 'the fork no longer follows the last-press check',
    why: 'a start already past its gate forks a door process after the person switched the door off.',
    file: IPC,
    from: "    this.setFunnel('starting');\n    if (this.superseded(press)) {\n      this.setFunnel('idle');\n      return 'stopped';\n    }\n    const door = await startPocketDoor({",
    to: "    this.setFunnel('starting');\n    const door = await startPocketDoor({",
    needs: ['gate']
  },
  {
    n: 'L5b2',
    rule: 'L5',
    name: 'the spawn no longer follows the last-press check',
    why: 'a start already past its gate spawns the Funnel child — publishing the door to the internet — after the person switched it off.',
    file: IPC,
    from: "      if (this.superseded(press)) {\n        outcome = 'stopped';\n        return outcome;\n      }\n      const started = await startFunnel(",
    to: '      const started = await startFunnel(',
    needs: ['gate']
  },
  {
    n: 'L5c',
    rule: 'L5',
    name: 'the capability starts the door rather than the launch step',
    why: 'openAtLaunch is the one launch path that asks for enabled AND bindAtLaunch.',
    file: CAPABILITIES,
    from: '  void pocketHost.openAtLaunch();',
    to: '  void pocketHost.start();',
    needs: ['gate']
  },
  {
    n: 'L5d',
    rule: 'L5',
    name: 'the gate is not asked again after Tailscale is read',
    why: 'the read writes the facts it observed, which moves the hash; a fork on the gate’s answer from before the read opens a door on fields nobody confirmed.',
    file: IPC,
    from: "    if (!this.mayOpen()) {\n      this.setFunnel('idle');\n      return 'stopped';\n    }\n    const fields = this.fields();",
    to: '    const fields = this.fields();',
    needs: ['gate']
  },
  {
    n: 'L5e',
    rule: 'L5',
    alsoRed: ['Q1'],
    name: 'the switch-off yields before it records itself',
    why: 'the attack’s X1: a switch-on waiting in the queue reads a switch that still says on.',
    file: IPC,
    from: '      this.pressed();\n      let saved = true;',
    to: '      await this.serially(() => this.closeNow());\n      this.pressed();\n      let saved = true;',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // A4: refusal 7, by generation.
  // -------------------------------------------------------------------------
  {
    n: 'A4a',
    rule: 'A4',
    alsoRed: ['hostile'],
    name: 'the handler stops asking whether the verified phone is still paired',
    why: 'the attack’s R1: a phone Removed while its request was inside the refresh was answered from the store as it stood after the press.',
    file: SERVER,
    from: "    if (!deps.stillPaired(verifiedPhone)) return refuse('unpaired');\n",
    to: '',
    needs: ['gate', 'hostile']
  },
  {
    n: 'A4s',
    rule: 'hostile',
    name: 'the phone is still asked about, but never when it matters (the text of A4 holds)',
    why: 'a guard whose condition can never be true reads exactly like a guard; only a live door with a phone removed mid-request tells them apart.',
    file: SERVER,
    from: "    if (!deps.stillPaired(verifiedPhone)) return refuse('unpaired');",
    to: "    if (verifiedPhone.length === 0 && !deps.stillPaired(verifiedPhone)) return refuse('unpaired');",
    needs: ['gate', 'hostile']
  },
  {
    n: 'A4b',
    rule: 'A4',
    name: 'the handler stops asking the door that accepted it after the answer is composed',
    why: 'the first of the two last asks; bind.ts’s generation check is the second, and each is one line a later round deletes.',
    file: SERVER,
    // PHASE 333.12 put the route's ask between the phone's and the door's;
    // the arm still takes the door's ask out, re-anchored on its new neighbour.
    // PHASE 377 put the device's ask after the route's (build/p377/SPEC.md D8),
    // so the door's ask now follows that one; re-anchored again, same intent.
    from: "    if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');\n    if (closing()) return refuse('shutdown');",
    to: "    if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');",
    needs: ['gate']
  },
  {
    n: 'A4c',
    rule: 'A4',
    name: 'main posts a composed answer without asking its generation’s door again',
    why: 'the second last ask, with nothing awaited before the post: an answer composed as its door began to stop is refused.',
    file: BIND,
    from: '      if (admission.stopping() && answer.acted !== true) answer = REFUSED;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'A4d',
    rule: 'A4',
    name: 'a request for another generation, or a stopping door, reaches a handler',
    why: 'a stopped door is never revived, and a request it forwarded is answered by nobody.',
    file: BIND,
    from: '    if (generation !== this.generation || admission === undefined || admission.stopping()) {',
    to: '    if (admission === undefined) {',
    needs: ['gate']
  },
  {
    n: 'A4e',
    rule: 'A4',
    name: 'the host answers every phone as still paired',
    why: 'the handler’s last ask is only as good as the answer the host composes.',
    file: IPC,
    from: '    return this.readStore()?.phones.some((p) => p.id === phoneId) === true;',
    to: '    return true;',
    needs: ['gate']
  },
  {
    n: 'A4f',
    rule: 'A4',
    name: 'a Remove awaits before it writes the phone out of the store',
    why: 'the last ask reads the store; a Remove that yields first lets a request in flight be asked about a phone that is still there.',
    file: IPC,
    from: '    const kept = store.phones.filter((p) => p.id !== phoneId);',
    to: '    await Promise.resolve();\n    const kept = store.phones.filter((p) => p.id !== phoneId);',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // Q1: one press at a time, and the Funnel child inside the queue too.
  // -------------------------------------------------------------------------
  {
    n: 'Q1a',
    rule: 'Q1',
    name: 'the switch’s queue runs each job at once',
    why: 'one press at a time is the whole of his ruling of 2026-09-23.',
    file: IPC,
    from: '    const run = this.doorJobs.then(job);',
    to: '    const run = job();',
    needs: ['gate']
  },
  {
    n: 'Q1b',
    rule: 'Q1',
    name: 'the Funnel child is stopped from outside the queue',
    why: 'a stop beside a start is a start publishing a child the stop does not know about.',
    file: IPC,
    from: "    if (this.readStore()?.enabled !== true) return;\n    this.setFunnel('restarting');",
    to: "    if (this.readStore()?.enabled !== true) return;\n    void this.run?.stop();\n    this.setFunnel('restarting');",
    needs: ['gate']
  },
  {
    n: 'Q1c',
    rule: 'Q1',
    name: 'the door process is stopped from outside the queue',
    why: 'the reverify’s X1c, with a process instead of a socket.',
    file: IPC,
    from: '    forgetPocketDoor();\n    await this.stop();',
    to: '    forgetPocketDoor();\n    await stopPocketDoor();\n    await this.stop();',
    needs: ['gate']
  },
  {
    n: 'H2a',
    rule: 'H2',
    name: 'the contract admits an ssh hand-off again',
    why: 'a kind that can never work is a button that fails on his phone.',
    file: SHARED,
    from: "  kind: 'claude';",
    to: "  kind: 'ssh' | 'claude';",
    needs: ['gate']
  },
  {
    n: 'H2b',
    rule: 'H2',
    name: 'the composer hands off an ssh link',
    why: 'the hand-off answers null for every session.',
    file: FACTS,
    from: '    handoff: () => null,',
    to: "    handoff: (session) => ({ kind: 'claude', url: `ssh://p313.invalid/${session.id}`, label: session.name }),"
  },
  // -------------------------------------------------------------------------
  // PHASE 330: the Funnel child (U1 to U5), mutual TLS (M1), the hash (M2),
  // the PROXY source (P1), the length (C1), /pair (N3), the menu (MENU1) and
  // the door's own import wall (W2). Each clause broken on its own.
  // -------------------------------------------------------------------------
  {
    n: 'U1a',
    rule: 'U1',
    name: 'the funnel argv asks for --bg',
    why: 'THIS IS ONE OF THE ONES THAT MATTER MOST. --bg outlives Tortie and comes back after every reboot: the door on the internet with nobody holding it.',
    file: FUNNEL,
    from: "  return ['funnel', `--tcp=${String(publicPort)}`,",
    to: "  return ['funnel', '--bg', `--tcp=${String(publicPort)}`,",
    needs: ['gate']
  },
  {
    n: 'U1b',
    rule: 'U1',
    name: 'the status read carries his other devices’ names',
    why: '--peers=false asks for this node alone; without it every read carries the names of his other devices.',
    file: FUNNEL,
    from: "['status', '--json', '--peers=false']",
    to: "['status', '--json']",
    needs: ['gate']
  },
  {
    n: 'U1c',
    rule: 'U1',
    name: 'the serve read becomes serve reset',
    why: 'research 132 §9 condition 5: never funnel reset or serve reset, which would take down whatever HE serves.',
    file: FUNNEL,
    from: "['serve', 'status', '--json']",
    to: "['serve', 'reset']",
    needs: ['gate']
  },
  {
    n: 'U1d',
    rule: 'U1',
    name: 'a TLS-terminating flag spelled in main',
    why: 'the TLS-terminating modes cannot be pinned: tailscaled makes a fresh key for every certificate (ipn/ipnlocal/cert.go:646).',
    file: IPC,
    from: "import { createPocketHandler } from './server';",
    to: "import { createPocketHandler } from './server';\nexport const TERMINATE = '--https=443';",
    needs: ['gate']
  },
  {
    n: 'U2a',
    rule: 'U2',
    name: 'a set but unusable override falls back instead of refusing',
    why: 'THIS IS THE ONE THAT KEEPS AN AGENT OFF HIS TAILNET. A probe whose wrapper path was wrong would run his real Tailscale and publish on his tailnet.',
    file: FUNNEL,
    from: "  if (resolved.overrideSet && resolved.resolution.source !== 'dev-override') {",
    to: "  if (resolved.overrideSet && resolved.resolution.source === 'missing') {",
    needs: ['gate']
  },
  {
    n: 'U2b',
    rule: 'U2',
    name: 'a Tailscale program path written down in the domain',
    why: 'the path is resolveTailscale’s answer, hashed as a confirmed field, and never a literal.',
    file: FUNNEL,
    from: "const MSG_SUCCESS = 'Success.';",
    to: "const MSG_SUCCESS = 'Success.';\nexport const PINNED = '/Applications/Tailscale.app/Contents/MacOS/Tailscale';",
    needs: ['gate']
  },
  {
    n: 'U2c',
    rule: 'U2',
    name: 'the host hands the child a program that is not the confirmed field',
    why: 'what runs is what the person confirmed, by hash.',
    file: IPC,
    from: '          program: fields.funnelProgram,',
    to: "          program: 'tailscale',",
    needs: ['gate']
  },
  {
    n: 'U3a',
    rule: 'U3',
    name: 'the child’s SIGKILL moved out of the finally',
    why: 'a throw inside the stop would leave the child publishing a port nobody holds.',
    file: FUNNEL,
    from: "      } finally {\n        if (!ended) {\n          this.signal('SIGKILL');",
    to: "      } catch {\n        /* ablated */\n      }\n      {\n        if (!ended) {\n          this.signal('SIGKILL');",
    needs: ['gate']
  },
  {
    n: 'U3b',
    rule: 'U3',
    alsoRed: ['W1'],
    name: 'the orphan record written wider than its owner',
    why: 'the record names a pid Tortie will signal at its next launch; only he may write it.',
    file: FUNNEL,
    from: 'mode: 0o600 });',
    to: 'mode: 0o644 });',
    needs: ['gate']
  },
  {
    n: 'U3c',
    rule: 'U3',
    name: 'the sweep ends a process that matches the start time alone',
    why: 'fewer than both and it could end a process Tortie did not start: the orphan class CLAUDE.md records from 2026-09-02, the other way round.',
    file: FUNNEL,
    from: '  if (now.lstart !== record.lstart || now.command !== record.command) {',
    to: '  if (now.lstart !== record.lstart) {',
    needs: ['gate']
  },
  {
    n: 'U3d',
    rule: 'U3',
    name: 'the record’s directory is no longer narrowed when it already exists',
    why: 'mkdirSync’s mode applies only when it creates: the first build’s record sat at 0600 in a 0755 directory (lens 2, the Phase 330 fix round).',
    file: FUNNEL,
    from: '  chmodSync(dirname(path), 0o700);\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'U3e',
    rule: 'U3',
    name: 'the record moved back beside everything else in <userData>/gmux',
    why: 'narrowing the record’s directory must never narrow the directory the rest of Tortie’s state sits in, so the record has a directory of its own.',
    file: FUNNEL,
    from: "'gmux', 'pocket-funnel', 'record.json')",
    to: "'gmux', 'pocket-funnel.json')",
    needs: ['gate']
  },
  {
    n: 'U3f',
    rule: 'U3',
    name: 'the sweep no longer asks whether its record names the argv Tortie spawns',
    why: 'the record is a file on his disk: one naming his shell, with its real start time and command, would have that shell ended at the next launch (the fix round after his ruling of 2026-09-29).',
    file: FUNNEL,
    from: "  if (!recordNamesFunnelChild(record.command)) {\n    log.warn('left a process alone: its record names no Funnel child');\n    deleteRecord(path);\n    return 'left-alone';\n  }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'U4a',
    rule: 'U4',
    name: 'production hands PocketHost a door spawner',
    why: 'production forks the real door process; an injected one is a door nobody confirmed the shape of.',
    file: CAPABILITIES,
    from: '  pocketHost = new PocketHost({',
    to: '  pocketHost = new PocketHost({\n    door: undefined,',
    needs: ['gate']
  },
  {
    n: 'U4b',
    rule: 'U4',
    name: 'the host stops falling back to the real Funnel deps',
    why: 'what production runs must be what this gate reads.',
    file: IPC,
    from: 'deps.tailscale ?? defaultFunnelDeps()',
    to: '(deps.tailscale as ReturnType<typeof defaultFunnelDeps>)',
    needs: ['gate']
  },
  {
    n: 'U5a',
    rule: 'U5',
    name: 'the build’s door entry points at main’s own module',
    why: 'the door process is built from door-process.ts, which imports nothing but Node and the door; an entry at bind.ts would carry Electron into it.',
    file: VITE,
    from: "'pocket-door': resolve(__dirname, 'src/main/pocket/door-process.ts')",
    to: "'pocket-door': resolve(__dirname, 'src/main/pocket/bind.ts')",
    needs: ['gate']
  },
  {
    n: 'M1a',
    rule: 'M1',
    alsoRed: ['hostile'],
    name: 'the door stops asking for a client certificate',
    why: 'THIS IS ONE OF THE ONES THAT MATTER MOST. Research 132 §9 condition 1: without the certificate there is no key to pin, and a stranger’s bytes reach the HTTP parser.',
    file: LISTENER,
    from: '      requestCert: true,',
    to: '      requestCert: false,',
    needs: ['gate', 'hostile']
  },
  {
    n: 'M1b',
    rule: 'M1',
    name: 'the door accepts TLS 1.2',
    why: 'under 1.2 the client certificate crosses Funnel’s relay in the clear and hands Tailscale a stable identifier for the phone.',
    file: LISTENER,
    from: "      minVersion: 'TLSv1.3',",
    to: "      minVersion: 'TLSv1.2',",
    needs: ['gate']
  },
  {
    n: 'M1c',
    rule: 'M1',
    alsoRed: ['hostile'],
    name: 'THE PIN CHECK REMOVED: any certificate is somebody’s',
    why: 'rejectUnauthorized is false because the pin IS the verification. Without it every certificate, including one a stranger made, reaches the parser and names a channel.',
    file: LISTENER,
    from: "      const phoneId = pins.get(spki);\n      if (phoneId === undefined) {\n        refuseSocket(tlsSocket, 'unknown-key');\n        return;\n      }\n      channel = phoneId;",
    to: "      const phoneId = pins.get(spki);\n      channel = phoneId ?? 'unpinned';",
    needs: ['gate', 'hostile']
  },
  {
    n: 'M1d',
    rule: 'M1',
    alsoRed: ['hostile'],
    name: 'the socket handed to HTTP before the pin',
    why: 'the hand-over is the moment a stranger’s bytes meet llhttp; before the pin, every stranger meets it.',
    file: LISTENER,
    from: "    counts.handshakes += 1;\n    tlsSocket.on('error', () => undefined);",
    to: "    counts.handshakes += 1;\n    httpServer?.emit('connection', tlsSocket);\n    tlsSocket.on('error', () => undefined);",
    needs: ['gate', 'hostile']
  },
  {
    n: 'M1e',
    rule: 'M1',
    alsoRed: ['hostile'],
    name: 'a certificate-less connection reaches every route inside a window',
    why: 'the window opens POST /pair to whoever holds the code, and nothing else.',
    file: LISTENER,
    from: "    if (state.channel === null && route.id !== 'pair') return refuseRequest(res, 'route');\n",
    to: '',
    needs: ['gate', 'hostile']
  },
  {
    n: 'M2a',
    rule: 'M2',
    name: 'the tailnet leaves the hash',
    why: 'research 132 §7.5: a profile switch could publish the door on another tailnet; the tailnet is a field a person confirmed.',
    file: PAIRING,
    from: '  tailnet: (v) => v,\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'M2b',
    rule: 'M2',
    name: 'the algorithm stays v2',
    why: 'every record written before Phase 330 must read changed and ask again.',
    file: PAIRING,
    from: "export const POCKET_EXECUTION_HASH_ALGORITHM = 'sha256-pocket-exec-v3';",
    to: "export const POCKET_EXECUTION_HASH_ALGORITHM = 'sha256-pocket-exec-v2';",
    needs: ['gate']
  },
  {
    n: 'M2c',
    rule: 'M2',
    name: 'a phone’s client key leaves the hash',
    why: 'the key its handshake completes with is part of what the person allowed.',
    file: PAIRING,
    // PHASE 377 (the integrator): re-anchored on the phone's own tuple. The
    // multi-line `p.clientKey,` it matched is now the HELD row's tuple alone,
    // and taking the key out there reddened DS4 and left M2 green.
    from: '[p.id, p.label, p.signingKey, p.exchangeKey, p.clientKey, p.pushToken, p.pushEnvironment]',
    to: '[p.id, p.label, p.signingKey, p.exchangeKey, p.pushToken, p.pushEnvironment]',
    needs: ['gate']
  },
  {
    n: 'P1a',
    rule: 'P1',
    name: 'the listener reads the PROXY source',
    why: 'any process on this Mac can write the header naming any address; read anywhere but the limiter, it becomes an identity it is not.',
    file: LISTENER,
    // Re-anchored by Phase 382's third round, which admits one spare past the four on the same line.
    from: '      const release = limiter.admit(read.header) ?? limiter.admit(read.header, true);',
    to: '      void read.header.addressBlock;\n      const release = limiter.admit(read.header) ?? limiter.admit(read.header, true);',
    needs: ['gate']
  },
  {
    n: 'P1b',
    rule: 'P1',
    name: 'a request main is handed carries a source',
    why: 'research 132 §9 condition 3: the address leaves the hash and the verifier; it never reaches main.',
    file: WIRE,
    from: "      /** The phoneId whose pin completed THIS connection's handshake. */\n      readonly channel: string;",
    to: "      /** The phoneId whose pin completed THIS connection's handshake. */\n      readonly channel: string;\n      readonly source: string;",
    needs: ['gate']
  },
  {
    n: 'P1c',
    rule: 'P1',
    name: 'a log line names a source',
    why: 'the source is in no log line.',
    file: BIND,
    from: 'log.warn(`refused a connection at the door: ${word}`);',
    to: 'log.warn(`refused a connection at the door: ${word}`, { source: word });',
    needs: ['gate']
  },
  {
    n: 'P1h',
    rule: 'hostile',
    name: 'the per-source cap raised out of reach',
    why: 'three idle sockets a second keep the phone out when one source can hold every connection.',
    file: LIMITS,
    from: 'export const PER_SOURCE_MAX = 4;',
    to: 'export const PER_SOURCE_MAX = 400;',
    needs: ['gate', 'hostile']
  },
  {
    n: 'C1a',
    rule: 'C1',
    name: 'the length set only when there is a body',
    why: 'the phone’s reader requires a length on every answer, a 404 included, and refuses any transfer coding.',
    file: SEND,
    from: "  res.setHeader('Content-Length', String(bytes === null ? 0 : bytes.length));",
    to: "  if (bytes !== null) res.setHeader('Content-Length', String(bytes.length));",
    needs: ['gate']
  },
  {
    n: 'C1b',
    rule: 'C1',
    name: 'the door names a transfer coding',
    why: 'the door never sends one; the phone refuses any.',
    file: SEND,
    from: "  res.setHeader('Cache-Control', 'no-store');",
    to: "  res.setHeader('Cache-Control', 'no-store');\n  res.setHeader('Transfer-Encoding', 'chunked');",
    needs: ['gate']
  },
  {
    n: 'N3a',
    rule: 'N3',
    name: 'main serialises what the pairing owner answered, whole',
    why: 'a field the owner grows would reach every presenter.',
    file: SERVER,
    from: '      return { status: 200, body: pairBody(answer) };',
    to: '      return { status: 200, body: JSON.stringify(answer) };',
    needs: ['gate']
  },
  {
    n: 'N3b',
    rule: 'N3',
    name: 'a certificate rides with pending',
    why: 'the certificate is handed to the allowed phone alone.',
    file: SERVER,
    // Phase 316.5 split the pending line in two (research 136's `alerts`).
    from: "      : JSON.stringify({ state: 'pending' });",
    to: "      : JSON.stringify({ state: 'pending', cert: '' });",
    needs: ['gate']
  },
  {
    n: 'N3c',
    rule: 'N3',
    name: 'the word that this Mac can send rides with a refusal (research 136)',
    why: 'it is said only while a phone is pending, before it could be asked; a refused presentation is told nothing.',
    file: SERVER,
    from: "  return JSON.stringify({ state: 'refused' });",
    to: "  return JSON.stringify({ state: 'refused', alerts: true });",
    needs: ['gate']
  },
  {
    n: 'N3d',
    rule: 'N3',
    name: 'the word is forwarded from what the host handed, not said as the literal true (research 136)',
    why: 'main says the one word itself; a value forwarded is a value a later field can ride in.',
    file: SERVER,
    from: "      ? JSON.stringify({ state: 'pending', alerts: true })",
    to: "      ? JSON.stringify({ state: 'pending', alerts: answer.alerts })",
    needs: ['gate']
  },
  {
    n: 'MENU1a',
    rule: 'MENU1',
    name: 'Pair a Phone… opens Settings at the top rather than at Phone',
    why: 'the row is where a person finds the pairing; landing anywhere else is a row that does not do what it says.',
    file: MENU,
    from: "          click: () => openSettingsWindow('phone')",
    to: '          click: () => openSettingsWindow()',
    needs: ['gate']
  },
  {
    n: 'MENU1b',
    rule: 'MENU1',
    name: 'Pair a Phone… moved from under Settings…',
    why: 'the entry’s "Unchanged on purpose": the native menus did not move.',
    file: MENU,
    from: "          ...glyph('settings-gear'),\n          click: () => openSettingsWindow()\n        },",
    to: "          ...glyph('settings-gear'),\n          click: () => openSettingsWindow()\n        },\n        { type: 'separator' },",
    needs: ['gate']
  },
  {
    n: 'W2a',
    rule: 'W2',
    name: 'the listener imports Electron',
    why: 'research 132 §9 condition 2: the process a stranger reaches holds no credential and no Electron.',
    file: LISTENER,
    from: "import { createHash } from 'node:crypto';",
    to: "import { createHash } from 'node:crypto';\nimport { app } from 'electron';\nvoid app;",
    needs: ['gate']
  },
  {
    n: 'W2b',
    rule: 'W2',
    name: 'the door process imports main’s logger',
    why: 'a logger is electron-log, and electron-log is main’s alone.',
    file: DOOR_PROCESS,
    from: "import { createDoorListener } from './door/listener';",
    to: "import { createDoorListener } from './door/listener';\nimport { getLog } from '../log';\nvoid getLog;",
    needs: ['gate']
  },
  {
    n: 'W2c',
    rule: 'W2',
    name: 'the limiter imports a builtin it does not need',
    why: 'the wall is an allow-list: a builtin nobody listed is refused, not waved through.',
    file: LIMITS,
    from: "import type { ProxyHeader } from './proxy-v2';",
    to: "import type { ProxyHeader } from './proxy-v2';\nimport { readFileSync } from 'node:fs';\nvoid readFileSync;",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // E1, the door process's environment (the Phase 330 fix round). Electron 43
  // reads `env: {}` as unset, and lens 2 measured main's whole environment in
  // the running door process with every gate green.
  // -------------------------------------------------------------------------
  {
    n: 'E1a',
    rule: 'E1',
    name: 'the door is forked with env: {}',
    why: 'THE SHAPE THAT SHIPPED IN THE FIRST BUILD. Electron reads an empty object as unset, so the door process held HOME, GMUX_TAILSCALE_BIN and, under npm run dev, every variable of his shell: in the one process the internet reaches.',
    file: BIND,
    from: "    env: { TORTIE_DOOR: '1' },",
    to: '    env: {},',
    needs: ['gate']
  },
  {
    n: 'E1b',
    rule: 'E1',
    name: 'main’s environment spread into the door’s',
    why: 'a spread of process.env is main’s environment by another spelling, one variable added to it.',
    file: BIND,
    from: "    env: { TORTIE_DOOR: '1' },",
    to: "    env: { ...process.env, TORTIE_DOOR: '1' },",
    needs: ['gate']
  },
  {
    n: 'E1c',
    rule: 'E1',
    name: 'the door process reads its environment',
    why: 'the door holds one variable of its own and reads none: what it needs from main arrives as a message, where it is validated.',
    file: DOOR_PROCESS,
    from: "const parentPort = (process as unknown as { parentPort?: ParentPortLike }).parentPort;",
    to: "const parentPort = (process as unknown as { parentPort?: ParentPortLike }).parentPort;\nvoid process.env['HOME'];",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 332: the Mac's public name (build/p332/SPEC.md §7.2). The check
  // sends his Mac's name to servers Tortie never talked to before and parses
  // their forgeable answers in main, and every clause below is one line.
  // -------------------------------------------------------------------------
  {
    n: 'D1a',
    rule: 'D1',
    name: 'the name module imports node:dns',
    why: 'node:dns is c-ares, a C parser of bytes anyone on the path can forge, inside main, and it cannot clear the recursion bit or read the authoritative one.',
    file: NAMES,
    from: "import { isIPv4 } from 'node:net';",
    to: "import { isIPv4 } from 'node:net';\nimport { lookup } from 'node:dns';\nvoid lookup;",
    needs: ['gate']
  },
  {
    n: 'D1b',
    rule: 'D1',
    name: 'the host imports node:dgram',
    why: 'the name check is the one thing in Tortie that sends a datagram, and it lives in one module a gate can read whole.',
    file: IPC,
    // Phase 316.5 added `type WebContents` to this line (the push key's panel).
    from: "import { app, shell, type IpcMain, type WebContents } from 'electron';",
    to: "import { app, shell, type IpcMain, type WebContents } from 'electron';\nimport 'node:dgram';",
    needs: ['gate']
  },
  {
    n: 'D1c',
    rule: 'D1',
    name: 'the socket loses its own lookup',
    why: 'measured by the spec step: without a lookup of its own, dgram asks dns.lookup for every bind and connect, which is the system resolver the check exists not to reach.',
    file: NAMES,
    from: "createSocket({ type: 'udp4', lookup: literalLookup })",
    to: "createSocket({ type: 'udp4' })",
    needs: ['gate']
  },
  {
    n: 'D2a',
    rule: 'D2',
    name: 'the zone question asks for recursion',
    why: 'THIS IS THE ONE THAT MATTERS MOST HERE. A recursive question for his name makes a resolver on his network fetch it and plant the 300 s miss his phone then meets: the failed first scan this phase exists to stop, caused by the check itself.',
    file: NAMES,
    from: "const query = encodeNameQuery(deps.id(), name, 'A', false);",
    to: "const query = encodeNameQuery(deps.id(), name, 'A', true);",
    needs: ['gate']
  },
  {
    n: 'D2b',
    rule: 'D2',
    name: 'the question id from Math.random',
    why: 'the id is the one thing an off-path forger must guess; Math.random is not a secret.',
    file: NAMES,
    from: 'id: () => randomInt(0, 0x10000),',
    to: 'id: () => Math.floor(Math.random() * 0x10000),',
    needs: ['gate']
  },
  {
    n: 'D2c',
    rule: 'D2',
    name: 'send is handed the port and the address',
    why: 'a connected socket sends the buffer alone; a port and an address on the send are a datagram to wherever they say.',
    file: NAMES,
    from: 'sock.send(packet, (sendErr: Error | null) => {',
    to: 'sock.send(packet, server.port, server.address, (sendErr: Error | null) => {',
    needs: ['gate']
  },
  {
    n: 'D2d',
    rule: 'D2',
    name: 'the authoritative bit is no longer required',
    why: 'a cache, an interceptor and a referral all lack it; without the check, any of them can confirm a name no phone can reach.',
    file: NAMES,
    from: "    if (!parsed.aa) return unreadable('not-authoritative');\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D2e',
    rule: 'D2',
    name: 'the question is no longer compared byte for byte',
    why: 'a compressed, case-changed, retyped or reclassed question is an answer to something else.',
    file: NAMES,
    from: '      reply.length < 12 + question.length ||\n      !reply.subarray(12, 12 + question.length).equals(question)\n',
    to: '      reply.length < 12 + question.length\n',
    needs: ['gate']
  },
  {
    n: 'D3a',
    rule: 'D3',
    name: 'MagicDNS’s range leaves the refused list',
    why: 'the running log measured it: his Mac’s own resolver answers his name with a 100.x address, and a check that accepted it would confirm a name no phone can reach.',
    file: NAMES,
    from: '  [100, 64, 0, 0, 10],\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'D3b',
    rule: 'D3',
    name: 'the host spells 100.64 in a second list',
    why: 'two lists drift: an answer refused one way here is accepted another way there.',
    file: IPC,
    from: "const pocketLog = getLog('pocket');",
    to: "const pocketLog = getLog('pocket');\nexport const TAILNET_RANGES = [[100, 64, 0, 0, 10]] as const;",
    needs: ['gate']
  },
  {
    n: 'D4a',
    rule: 'D4',
    name: 'reading the status starts a check',
    why: 'a person who never turns the door on sees and spawns nothing new: opening the sheet reads the status, and a read may start no timer, socket or question.',
    file: IPC,
    from: '      nameCheck: this.nameCheckNow(),',
    to: "      nameCheck: (this.beginNameCheck('start'), this.nameCheckNow()),",
    needs: ['gate']
  },
  {
    n: 'D4b',
    rule: 'D4',
    name: 'unpublish no longer stops the check',
    why: 'a timer that outlives the door asks about a name nothing publishes, every minute, until the quit.',
    file: IPC,
    from: '  private async unpublish(): Promise<void> {\n    this.stopNameCheck();\n',
    to: '  private async unpublish(): Promise<void> {\n',
    needs: ['gate']
  },
  {
    n: 'D4c',
    rule: 'D4',
    name: 'the name timer is a plain setTimeout',
    why: 'armFunnelRestart’s timers are the set the quit’s first line clears; a timer outside it fires into a quit.',
    file: IPC,
    from: '    run.cancel = armFunnelRestart(this.names, gapMs, () => {\n      run.cancel = null;\n      this.nameRoundNow(run);\n    });',
    to: '    const timer = setTimeout(() => {\n      run.cancel = null;\n      this.nameRoundNow(run);\n    }, gapMs);\n    run.cancel = () => clearTimeout(timer);',
    needs: ['gate']
  },
  {
    n: 'D4d',
    rule: 'D4',
    name: 'a round reads the wall clock',
    why: 'a wall clock moved a day either way must change no gap and cause no burst; the gaps are timers, which are monotonic.',
    file: IPC,
    from: '    run.cancel = null;\n    run.inFlight = true;',
    to: '    run.cancel = null;\n    if (Date.now() < 0) return;\n    run.inFlight = true;',
    needs: ['gate']
  },
  {
    n: 'D4e',
    rule: 'D4',
    name: 'production hands the host its own name deps',
    why: 'only a development build’s GMUX_POCKET_NAME_SERVERS may point the check at anything but the real zone servers, and only at loopback.',
    file: CAPABILITIES,
    // RE-ANCHORED BY PHASE 379: the host's deps now go on past onResume (the
    // peer port and the orchestrator port follow it), so the plant rides the
    // onResume line and keeps its intent, a names dep handed by production.
    from: '    onResume: (cb) => wakes.onResume(() => cb()),\n',
    to: '    onResume: (cb) => wakes.onResume(() => cb()),\n    names: undefined,\n',
    needs: ['gate']
  },
  // PHASE 332.1 (build/p3321/SPEC.md §8.2): the one clock the sheet's progress
  // reads, fenced; the progress that decides nothing; the log that says a
  // change once.
  {
    n: 'D4f',
    rule: 'D4',
    name: 'the progress reads the wall clock',
    why: 'a wall clock moves when it is set, by NTP, by hand or by travel, so the minutes the card draws could go backwards or jump an hour; the progress reads the monotonic clock nobody can set.',
    file: IPC,
    from: '    const now = this.names.monotonic();',
    to: '    const now = Date.now();',
    needs: ['gate']
  },
  {
    n: 'D4g',
    rule: 'D4',
    name: 'pairable reads the monotonic clock',
    why: 'the clock is read ONLY to tell the sheet how long the check has run; a read in pairable is the first step to Pair deciding from time rather than from the round rule.',
    file: IPC,
    from: '    const check = this.nameCheckNow();',
    to: "    const check = this.names.monotonic() < 0 ? 'none' : this.nameCheckNow();",
    needs: ['gate']
  },
  {
    n: 'D4h',
    rule: 'D4',
    name: 'the shipping clock is the wall clock',
    why: 'performance.now() is monotonic and never moved by setting the clock; Date.now() is, and the elapsed time drawn from it can go backwards.',
    file: NAMES,
    from: '    monotonic: () => performance.now(),',
    to: '    monotonic: () => Date.now(),',
    needs: ['gate']
  },
  {
    n: 'D4i',
    rule: 'D4',
    name: 'reading the progress starts a round',
    why: 'nameProgressNow runs on every status() read, which the sheet makes on every push; a read that starts a round asks the zone a question every time Settings is open.',
    file: IPC,
    from: '    const now = this.names.monotonic();',
    to: '    this.nameRoundNow(run);\n    const now = this.names.monotonic();',
    needs: ['gate']
  },
  {
    n: 'D5a',
    rule: 'D5',
    name: 'a name-check log line carries the public name',
    why: 'no log line names the public name, the tailnet, a server, an answered address or a packet: app.log is read by the people he sends it to.',
    file: IPC,
    from: 'pocketLog.info(`the Mac’s name check read ${verdict}: ${reason}`);',
    to: 'pocketLog.info(`the Mac’s name check read ${verdict}: ${reason} for ${run.target.publicName}`);',
    needs: ['gate']
  },
  {
    n: 'D5b',
    rule: 'D5',
    name: 'a log line every round',
    why: 'the progress pushes two statuses a round and logs nothing; a line per round, every 20 to 60 s for as long as the name flaps, buries the one line per change of verdict that app.log keeps.',
    file: IPC,
    from: '    run.last = verdict;',
    to: "    run.last = verdict;\n    pocketLog.info('the Mac’s name check asked a round');",
    needs: ['gate']
  },
  {
    n: 'D6a',
    rule: 'D6',
    name: 'beginPairing asks for a confirmation instead of pairable',
    why: 'pairable is main’s ONE predicate: a second spelling locks a person on a network that blocks DNS out of the pairing the unreadable rule opens.',
    file: IPC,
    from: '    if (!this.pairable()) {\n      throw gmuxError(',
    to: "    if (this.nameCheckNow() !== 'confirmed') {\n      throw gmuxError(",
    needs: ['gate']
  },
  {
    n: 'D6b',
    rule: 'D6',
    name: 'the sheet decides the stage from nameCheck',
    why: 'the sheet draws Pair on main’s word and never works it out again, as with confirmable.',
    file: PHONE_SECTION,
    from: "  return status.pairable ? 'ready' : 'naming';",
    to: "  return status.nameCheck === 'confirmed' ? 'ready' : 'naming';",
    needs: ['gate']
  },
  {
    n: 'D6c',
    rule: 'D6',
    name: 'beginPairing no longer asks pairable again after its read of Tailscale',
    why: 'the fix round’s own clause: a switch-on round that answers no while Tailscale is read takes Pair away, and a window opened on the answer from before the read sends a phone to a name that is gone (a verifier’s ATK-T1).',
    file: IPC,
    from: "    // AND AGAIN AFTER THE READ (the fix round): a switch-on round that answers\n    // no while Tailscale is read takes Pair away, and the window must not open\n    // on the answer from before it.\n    if (!this.pairable()) {\n      throw gmuxError('INVALID_INPUT', `${POCKET_NAME_SENTENCES.checking} No code was shown.`);\n    }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D6d',
    rule: 'D6',
    name: 'the carried press decides from nameCheck',
    why: 'a carried press asks for the code once, on main’s pairable; a sheet that works it out from the name again is a second spelling of the rule, which locks out a network that blocks DNS.',
    file: PHONE_SECTION,
    from: "  if (status.pairable) return { phase: 'no', pair: true };",
    to: "  if (status.nameCheck === 'confirmed' || status.pairable) return { phase: 'no', pair: true };",
    needs: ['gate']
  },
  {
    n: 'D7a',
    rule: 'D7',
    name: 'a packaged build honours the override',
    why: 'the override is a development seam: in a packaged Tortie anything in his environment would decide which servers are asked about his name.',
    file: NAMES,
    from: "  if (input.packaged) return { kind: 'search' };\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D7b',
    rule: 'D7',
    name: 'an unusable override falls back to the search',
    why: 'THE FALLBACK IS REAL DNS. A probe with a wrong value would ask the real ts.net servers about a name every minute, which is what the override exists to prevent.',
    file: NAMES,
    from: "      if (!Number.isInteger(port) || port < 1 || port > 65_535) return { kind: 'refused' };",
    to: "      if (!Number.isInteger(port) || port < 1 || port > 65_535) return { kind: 'search' };",
    needs: ['gate']
  },
  {
    n: 'D8a',
    rule: 'D8',
    name: 'the shipping transport asks a real server outside Electron',
    why: 'vitest, tsx and plain node are not Electron: this one check is what keeps a test that forgets to inject its deps from sending packets to the internet.',
    file: NAMES,
    from: "  if (server.address !== '127.0.0.1' && typeof process.versions.electron !== 'string') {\n    return Promise.resolve(EXCHANGE_ERROR);\n  }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D9a',
    rule: 'D9',
    name: 'the push seam pairs without the name stand-in',
    why: 'the seam runs in a development Electron, where D8 does not apply: a door it publishes checks its name, and without GMUX_POCKET_NAME_SERVERS naming loopback that check asks the real ts.net servers about the stand-in’s made-up name every minute.',
    file: SEAM,
    from: "  if (!nameStandInOnly()) {\n    print(`${PUSH_SEAM_TAG} pairing needs the name stand-in (GMUX_POCKET_NAME_SERVERS), so no phone was paired`);\n    return false;\n  }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D9b',
    rule: 'D9',
    name: 'the push seam answers true on listening alone',
    why: 'a listening door is not a pairable one: beginPairing refuses until the name answers, and pressing Pair on listening was what the seam and the four probes did before Phase 332.',
    file: SEAM,
    from: "  const waited = await pairableWithin(host, PAIRABLE_WAIT_MS);\n  if (!waited.ok) {\n    print(`${PUSH_SEAM_TAG} the Mac’s name never answered (${waited.nameCheck}), so no phone was paired`);\n    return false;\n  }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'D9c',
    rule: 'D9',
    name: 'the seam counts the real search as a stand-in',
    why: 'only a fixed list of loopback servers is a stand-in; the search is the real ts.net servers, and the seam must refuse it.',
    file: SEAM,
    from: "  return nameServersFrom({ packaged, env: process.env }).kind === 'fixed';",
    to: "  return nameServersFrom({ packaged, env: process.env }).kind !== 'refused';",
    needs: ['gate']
  },
  {
    n: 'D9d',
    rule: 'D9',
    name: 'the seam presses Pair whatever the door answered',
    why: 'both refusals and the wait are nothing if the press does not wait for their answer.',
    file: SEAM,
    from: '  for (const phone of doorOpen ? seed.phones : []) {',
    to: '  for (const phone of seed.phones) {',
    needs: ['gate']
  },
  {
    n: 'D9e',
    rule: 'D9',
    name: 'the wait’s answer no longer decides anything',
    why: 'a wait that timed out must end in “no phone was paired”, not in a press that beginPairing refuses.',
    file: SEAM,
    from: '  if (!waited.ok) {',
    to: '  if (waited === null) {',
    needs: ['gate']
  },
  {
    n: 'D10a',
    rule: 'D10',
    name: 'the progress carries a server',
    why: 'the sheet is told four numbers and booleans and three kinds of answer; a string member is the door through which a server, an address or a reason word reaches the renderer.',
    file: SHARED,
    from: '  nextInMs: number | null;',
    to: '  nextInMs: number | null;\n  server: string;',
    needs: ['gate']
  },
  {
    n: 'D10b',
    rule: 'D10',
    name: 'Pair reads the progress',
    why: 'Pair is pairable alone, which is the round rule; a pairable that waits on the dots holds a person on a network that blocks DNS behind a progress that never answers.',
    file: IPC,
    from: '    if (!pocketDoorStatus().listening || !this.published() || this.readStore()?.enabled !== true) return false;',
    to: '    if (!pocketDoorStatus().listening || !this.published() || this.readStore()?.enabled !== true || this.nameShown?.answers.length === 0) return false;',
    needs: ['gate']
  },
  {
    n: 'D10c',
    rule: 'D10',
    name: 'the sheet’s stage reads the progress',
    why: 'the stage that draws Pair follows main’s pairable; a stage that waits for a round to answer hides Pair for the length of a round main has already opened it for.',
    file: PHONE_SECTION,
    from: "  return status.pairable ? 'ready' : 'naming';",
    to: "  return status.pairable && status.nameProgress?.asking !== true ? 'ready' : 'naming';",
    needs: ['gate']
  },
  {
    n: 'D10d',
    rule: 'D10',
    name: 'a stamp decides nameCheck',
    why: 'the stamps exist for the sheet’s minutes; nameCheck read from one is a rule of when Pair opens that nobody wrote down, and a run that confirmed would read none.',
    file: IPC,
    from: "    if (run === null) return 'none';",
    to: "    if (run === null || run.endedAt !== null) return 'none';",
    needs: ['gate']
  },
  {
    n: 'T1c',
    rule: 'T1',
    name: 'the DNS stand-in binds a real interface',
    why: 'the stand-in every door probe runs answers on loopback alone; one on 10.0.0.1 answers anybody on his network.',
    file: DNS_STANDIN,
    from: "    socket.bind({ address: '127.0.0.1', port: 0 }, () => {",
    to: "    socket.bind({ address: '10.0.0.1', port: 0 }, () => {",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 317, the one write (build/p317/SPEC.md §6.1). One arm per new or
  // widened clause, each red on the rule that owns it. Arms that edit a file
  // the door builder writes anchor on its shipping text; a RegExp anchor is
  // used where a stray space should not decide whether a clause is proven.
  // -------------------------------------------------------------------------
  {
    n: 'R2c',
    rule: 'R2',
    alsoRed: ['R4'],
    name: 'a second write row (the unpair the fix round took out, back)',
    why: 'THE WRITE LIST IS CLOSED: end. A second write is a new thing a phone can do to this Mac, and it is its own phase with its own ruling; the unpair this phase built was taken out because it made Unpair slower than today.',
    file: TABLE,
    from: "  { id: 'end', method: 'POST', path: '/v1/end', reads: false, windowOnly: false, signed: true }",
    to: "  { id: 'end', method: 'POST', path: '/v1/end', reads: false, windowOnly: false, signed: true },\n  { id: 'unpair', method: 'POST', path: '/v1/unpair', reads: false, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'R2d',
    rule: 'R2',
    name: 'a write row that is not signed',
    why: 'a write the signature does not cover is a write anyone who can reach the door can make.',
    file: TABLE,
    from: "{ id: 'end', method: 'POST', path: '/v1/end', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'end', method: 'POST', path: '/v1/end', reads: false, windowOnly: false, signed: false }",
    needs: ['gate']
  },
  {
    n: 'R2e',
    rule: 'R2',
    name: 'a write with no body cap of its own',
    why: 'the door process checks a write’s size before main reads a byte of it; a write with no cap of its own is one the door bounds by somebody else’s number.',
    file: LIMITS,
    // Phase 337 put keys on this line (D17) and Phase 346 start (D6); the
    // write it drops is still say.
    // Phase 348 put remove and paste on this line (D29); the write it drops is still say.
    // Phase 349 put rename on this line (build/p349/SPEC.md D6); the write it drops is still say.
    from: 'export const POCKET_WRITE_BODY_CAPS = Object.freeze({ end: 512, choose: 512, say: 32_768, keys: 16_384, start: 512, remove: 512, paste: 131_072, rename: 2_048 } as const);',
    to: 'export const POCKET_WRITE_BODY_CAPS = Object.freeze({ end: 512, choose: 512, keys: 16_384, start: 512, remove: 512, paste: 131_072, rename: 2_048 } as const);',
    needs: ['gate']
  },
  {
    n: 'G1b',
    rule: 'G1',
    name: 'a refusal’s log line names the message it came in (the widened word)',
    why: 'an error’s or a message’s own text can carry whatever it was handed, and a failed tmux command’s holds its argv (research 135 §4.8). Phase 317 widened G1 by message, text, words, label, typed and reply.',
    file: BIND,
    from: '          log.warn(`refused a connection at the door: ${word}`);',
    to: '          log.warn(`refused a connection at the door: ${message.word}`);',
    needs: ['gate']
  },
  {
    n: 'G1c',
    rule: 'G1',
    name: 'the phone’s End logs a session’s label (G1’s scope: pocket-writes.ts)',
    why: 'the one write implementation lives outside the door’s directory, and a line it logs is still a line the door wrote.',
    file: POCKET_WRITES,
    from: '        await core.killSession(sessionId);',
    to: "        console.info('ending from the phone', { label: session?.name });\n        await core.killSession(sessionId);",
    needs: ['gate']
  },
  {
    n: 'A4j',
    rule: 'A4',
    name: 'an acted answer is replaced by a 404 when the door stops',
    why: 'the door stopping after the act does not make the act not have happened, and a 404 tells the phone nothing was done (D4, §14 finding 9).',
    file: BIND,
    from: '      if (admission.stopping() && answer.acted !== true) answer = REFUSED;',
    to: '      if (admission.stopping()) answer = REFUSED;',
    needs: ['gate']
  },
  {
    n: 'A4n',
    rule: 'A4',
    name: 'the handler is handed a second answer to "is this phone still paired"',
    why: 'two answers to one question agree until the day one of them is edited; the handler and the write path are each handed the one that reads the store.',
    file: IPC,
    from: '      stillPaired: (phoneId) => this.stillPaired(phoneId),\n      write,',
    to: '      stillPaired: () => true,\n      write,',
    needs: ['gate']
  },
  {
    n: 'X1a',
    rule: 'X1',
    name: 'something awaited between the last check and the act',
    why: 'research 135 §4.11 and the security adversary’s gap: a request forwarded before a Remove still ran, because the world moved between the check and the act.',
    file: WRITES,
    from: /(\n)(\s*)(const acting = )/,
    to: (m, nl, sp, rest) => nl + sp + 'await Promise.resolve();' + nl + sp + rest,
    needs: ['gate']
  },
  {
    n: 'X1b',
    rule: 'X1',
    name: 'a 404 after the act',
    why: 'after the act nothing replaces the answer: a 404 tells the phone nothing was done, and something was.',
    file: WRITES,
    from: '      const done = await acting;',
    to: '      const done = await acting;\n      if (door.stopping()) return { status: 404, body: null };',
    needs: ['gate']
  },
  {
    n: 'X1c',
    rule: 'X1',
    name: 'the act’s answer is not marked acted',
    why: 'an unmarked answer to a write that acted is one bind.ts may replace with a 404 when the door stops.',
    file: WRITES,
    from: '      return { status: 200, body: answer, acted: true };',
    to: '      return { status: 200, body: answer };',
    needs: ['gate']
  },
  {
    n: 'X1d',
    rule: 'X1',
    name: 'the full ledger’s busy is marked acted',
    why: 'only an answer that speaks for a write that acted, or may be acting, is marked; a busy for a write that never acted, marked, is never replaced and says nothing true.',
    file: WRITES,
    // Phase 348: every session verb's door answers are composed in its own shape (doorAnswer, D27).
    from: "      // Full: a live entry is never evicted to make room, and this write never acted.\n      return { status: 200, body: doorAnswer(verb, parsed.write, 'busy', null, POCKET_WRITE_SENTENCES.busy) };",
    to: "      // Full: a live entry is never evicted to make room, and this write never acted.\n      return { status: 200, body: doorAnswer(verb, parsed.write, 'busy', null, POCKET_WRITE_SENTENCES.busy), acted: true };",
    needs: ['gate']
  },
  {
    n: 'X1e',
    rule: 'X1',
    name: 'a duplicate of a write still in flight gets an unmarked busy',
    why: 'the write it duplicates may be acting now, and a 404 in place of its busy would say it was not (§14 finding 9).',
    file: WRITES,
    // Phase 348: every session verb's door answers are composed in its own shape (doorAnswer, D27).
    from: /(body: doorAnswer\(verb, parsed\.write, 'busy', null, POCKET_WRITE_SENTENCES\.busy\)),\n\s*acted: true\n\s*\};/,
    to: (m, body) => body + '\n      };',
    needs: ['gate']
  },
  {
    n: 'X1f',
    rule: 'X1',
    name: 'a recorded hit forgets whether its write acted',
    why: 'a recorded answer to a write that acted, replayed while the door stops, would be replaced by a 404 (§14 finding 9).',
    file: WRITES,
    from: '      return known.acted ? { status: 200, body: known.body, acted: true } : { status: 200, body: known.body };',
    to: '      return { status: 200, body: known.body };',
    needs: ['gate']
  },
  {
    n: 'X2a',
    rule: 'X2',
    name: 'a second JSON.parse in the write path',
    why: 'a write body is read in ONE place, the strict parse; a second reader is a second idea of what a body says.',
    file: WRITES,
    from: '    // STEP 1. The strict parse.',
    to: "    const peek: unknown = JSON.parse(body.toString('utf8'));\n    void peek;\n    // STEP 1. The strict parse.",
    needs: ['gate']
  },
  {
    n: 'X2b',
    rule: 'X2',
    name: 'the end body’s keys are no longer compared exactly',
    why: 'an unknown or missing key refuses the body whole (D2); a fourth key that rides along is a field nobody signed off on.',
    file: WRITES,
    from: "Object.keys(value).sort().join(',') !== END_KEYS",
    to: "!Object.keys(value).includes('session')",
    needs: ['gate']
  },
  {
    n: 'X2c',
    rule: 'X2',
    name: 'the write id read by a pattern',
    why: 'R1 refuses a pattern in this domain, and the strict parse reads one character at a time.',
    file: WRITES,
    from: /function isWriteId\(value: unknown\): value is string \{[\s\S]*?\n\}/,
    to: 'function isWriteId(value: unknown): value is string {\n  return typeof value === \'string\' && /^[0-9a-f]{32}$/.test(value);\n}',
    needs: ['gate']
  },
  {
    n: 'X2d',
    rule: 'X2',
    name: 'the parse outside a try',
    why: 'a body that does not parse would throw past the parse instead of answering refused malformed.',
    file: WRITES,
    from: /  try \{\n    value = JSON\.parse\(body\.toString\('utf8'\)\);\n  \} catch \{\n    return null;\n  \}/,
    to: "  value = JSON.parse(body.toString('utf8'));",
    needs: ['gate']
  },
  {
    n: 'X3a',
    rule: 'X3',
    name: 'the ledger’s lifetime re-spelled as a number',
    why: 'the lifetime is twice the signature clock, imported; a second spelling of the clock drifts the day the clock moves.',
    file: WRITES,
    from: 'export const POCKET_WRITE_LEDGER_MS = 2 * POCKET_CLOCK_SKEW_MS;',
    to: 'export const POCKET_WRITE_LEDGER_MS = 120_000;',
    needs: ['gate']
  },
  {
    n: 'X3b',
    rule: 'X3',
    name: 'the per-phone ledger cap raised past 2,048',
    why: 'D5: at most 2,048 entries a phone since Phase 337 (build/p337/SPEC.md D24, 512 before it); one phone could otherwise fill the whole ledger.',
    file: WRITES,
    from: 'export const POCKET_WRITE_LEDGER_PER_PHONE = 2_048;',
    to: 'export const POCKET_WRITE_LEDGER_PER_PHONE = 100_000;',
    needs: ['gate']
  },
  {
    n: 'X3c',
    rule: 'X3',
    name: 'a live entry evicted',
    why: 'a ledger that evicts an entry younger than its lifetime lets a replay act twice: research 135 §4.4 measured it, 512 reads later.',
    file: WRITES,
    from: "      if (entry.state === 'recorded' && at - entry.at >= POCKET_WRITE_LEDGER_MS) forget(key, entry);",
    to: "      if (entry.state === 'recorded') forget(key, entry);",
    needs: ['gate']
  },
  {
    n: 'X3d',
    rule: 'X3',
    name: 'the pending entry made after the last check',
    why: 'two requests with one write id (a replay under a fresh nonce) would both pass the ledger before either recorded anything (§3 row 18).',
    file: WRITES,
    from: /    ledger\.set\(key, pending\);\n([\s\S]*?)(      if \(deps\.shuttingDown\(\)[^\n]*\n)/,
    to: (m, mid, check) => mid + check + '      ledger.set(key, pending);\n',
    needs: ['gate']
  },
  {
    n: 'X3e',
    rule: 'X3',
    name: 'the ledger keyed on the write id alone',
    why: 'a write id is the phone’s own; keyed without the phone, one phone’s write id answers another’s.',
    file: WRITES,
    from: '    const key = keyOf(verifiedPhone, verb, parsed.write);',
    to: "    const key = keyOf('', verb, parsed.write);",
    needs: ['gate']
  },
  {
    n: 'X3f',
    rule: 'X3',
    name: 'the write path imports node:fs',
    why: 'the ledger is memory, and a write is never queued for later (D6).',
    file: WRITES,
    from: "import { getLog } from '../log';",
    to: "import { getLog } from '../log';\nimport { writeFileSync } from 'node:fs';\nvoid writeFileSync;",
    needs: ['gate']
  },
  {
    n: 'X4a',
    rule: 'X4',
    name: 'no claim per session',
    why: 'two phones could end one session at once.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D12): the session's claim is made under
    // seen; the arm still takes the claim out, guard and all.
    from: '    if (seen) sessionsInFlight.add(session);\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'X4b',
    rule: 'X4',
    name: 'the phone’s claim not released in the finally',
    why: 'a refusal or a throw would hold the phone’s claim forever, and every later write from it would read busy.',
    file: WRITES,
    from: '      phonesInFlight.delete(verifiedPhone);\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'X5a',
    rule: 'X5',
    name: 'PocketWrites grows a second member',
    why: 'Restore and Remove stay on the Mac (research 127 §5); a member on the interface is a verb the door can reach.',
    file: ROUTES,
    // Phase 346 made start the interface's last member (D12).
    // Phase 348 made paste the interface's last member (D26).
    // Phase 349 made rename the interface's last member (build/p349/SPEC.md §4.2 step 4).
    from: '  rename(input: { sessionId: string; name: string }): Promise<PocketRenameOutcome>;\n}',
    to: '  rename(input: { sessionId: string; name: string }): Promise<PocketRenameOutcome>;\n  restore(input: { sessionId: string }): Promise<PocketEndOutcome>;\n}',
    needs: ['gate']
  },
  {
    n: 'X5b',
    rule: 'X5',
    name: 'the push seam builds the phone’s writes',
    why: 'the seam’s door answers every write 404; a seam with writes is a harness that can end a session.',
    file: SEAM,
    from: "import { createPocketRoutes, type PocketFacts } from '../pocket/routes';",
    to: "import { createPocketRoutes, type PocketFacts } from '../pocket/routes';\nimport { createPocketWrites } from '../sessions/pocket-writes';\nexport const seamWrites = createPocketWrites({ core: () => null });",
    needs: ['gate']
  },
  {
    n: 'X5c',
    rule: 'X5',
    name: 'the batch narrows by answering',
    why: 'an arm on answering never fires (a machine that stops answering reads unknown), and misses the one case the Mac batch narrows (§14 finding 1).',
    file: POCKET_WRITES,
    from: 'if (batch && session.machine !== undefined && !machineKnown(session.machine.id)) {',
    to: 'if (batch && session.machine !== undefined && !session.machine.answering) {',
    needs: ['gate']
  },
  {
    n: 'X5d',
    rule: 'X5',
    name: 'something awaited before the verb',
    why: 'the row is re-read and both gates asked with nothing awaited before the verb; an await between is a window for the row to change under the press.',
    file: POCKET_WRITES,
    from: '        const session = core.listSessions().find((s) => s.id === sessionId);',
    to: '        await Promise.resolve();\n        const session = core.listSessions().find((s) => s.id === sessionId);',
    needs: ['gate']
  },
  {
    n: 'X5e',
    rule: 'X5',
    name: 'the production machine question is not the store’s machineRow',
    why: 'main’s spelling of the Mac batch’s machineKnown is machineRow(id) !== null; any other answer narrows a different set of rows.',
    file: POCKET_WRITES,
    from: '  return machineRow(machineId) !== null;',
    to: "  return machineId !== '';",
    needs: ['gate']
  },
  {
    n: 'X5f',
    rule: 'X5',
    name: 'PocketFacts.endOffer made required',
    why: 'the push seam’s and the tests’ facts would stop compiling for a field neither needs (§14 finding 8).',
    file: ROUTES,
    from: '  endOffer?(session: Session): PocketEndOffer;',
    to: '  endOffer(session: Session): PocketEndOffer;',
    needs: ['gate']
  },
  {
    n: 'X5g',
    rule: 'X5',
    name: 'the phone’s End sets a status',
    why: 'refusal 5: no route sets a status. The verb writes exited, exactly as the desk’s End does.',
    file: POCKET_WRITES,
    from: '        await core.killSession(sessionId);',
    to: '        await core.killSession(sessionId);\n        (core as unknown as { applyDetectedStatus(id: string): void }).applyDetectedStatus(sessionId);',
    needs: ['gate']
  },
  {
    n: 'X5h',
    rule: 'X5',
    name: 'the shared gate asked with an environment that is not the door’s',
    why: 'the door asks canEnd with DOOR_GATE_ENV and nothing else; a richer environment is a door that reads fields canEnd should never need.',
    file: POCKET_WRITES,
    from: 'sessionActionGates(session, session.status, DOOR_GATE_ENV).canEnd',
    to: 'sessionActionGates(session, session.status, { canRestore: true, canDiscard: true, shellPathReady: true, handback: undefined }).canEnd',
    needs: ['gate']
  },
  {
    n: 'X5i',
    rule: 'X5',
    name: 'the phone’s End stops asking main’s gate',
    why: 'main’s gate is what catches a row another window removed a moment ago; without it the door writes exited over a tombstone.',
    file: POCKET_WRITES,
    from: '  const refused = endRefusal(record);',
    to: '  const refused: string | null = record === undefined ? null : null;',
    needs: ['gate']
  },
  {
    n: 'X5j',
    rule: 'X5',
    name: 'the push seam hands its PocketHost a write',
    why: 'the seam’s door answers both write routes 404 because its host has no writes; a seam host with one is a harness that can end a session.',
    file: SEAM,
    from: '  const host = new PocketHost({ facts });',
    to: "  const host = new PocketHost({ facts, writes: { end: () => Promise.resolve({ outcome: 'done' as const }) } });",
    needs: ['gate']
  },
  {
    n: 'X6a',
    rule: 'X6',
    name: 'the write answer gains a field',
    why: 'the answer is five fields composed field by field; a sixth is something the phone could be told that nobody decided it should be, and D13 refuses any field that claims Face ID happened.',
    file: SHARED,
    from: /(export interface PocketWriteAnswer \{[\s\S]*?)\n\}/,
    to: (m, body) => body + '\n  faceId?: boolean;\n}',
    needs: ['gate']
  },
  {
    n: 'X6b',
    rule: 'X6',
    name: 'a sentence spelled as a literal in the write implementation',
    why: 'every sentence the phone reads has one owner; a literal here is a second spelling that drifts from the Mac’s.',
    file: POCKET_WRITES,
    from: "      if (core === null) return { outcome: 'failed', sentence: END_FAILED };",
    to: "      if (core === null) return { outcome: 'failed', sentence: 'Tortie could not end this session.' };",
    needs: ['gate']
  },
  {
    n: 'X6c',
    rule: 'X6',
    name: 'an error’s message reaches the phone',
    why: 'a failed tmux command’s message holds its argv (research 135 §4.8); nothing an error says reaches the phone or a log.',
    file: POCKET_WRITES,
    from: "  if (isGmuxError(err, 'SESSION_NOT_FOUND')) {",
    to: "  if (err instanceof Error && err.message.length > 0 && isGmuxError(err, 'SESSION_NOT_FOUND')) {",
    needs: ['gate']
  },
  {
    n: 'X6d',
    rule: 'X6',
    name: 'a thrown End told apart by what it says',
    why: 'by code only: what an error says is not a contract, and reading it is how its argv reaches somebody.',
    file: POCKET_WRITES,
    from: '        return thrownOutcome(err, core, sessionId);',
    to: "        if (String(err).includes('not found')) return { outcome: 'failed', sentence: END_FAILED };\n        return thrownOutcome(err, core, sessionId);",
    needs: ['gate']
  },
  {
    n: 'X7a',
    rule: 'X7',
    name: 'a late answer to a write is answered 404',
    why: 'main may be acting on that write; a 404 tells the phone nothing was done. The connection is cut, and the phone reads no answer, which is true.',
    file: LISTENER,
    from: /        if \(write\) \{\n[\s\S]*?counts\.writesCut \+= 1;\n\s*tlsSocket\.destroy\(\);\n\s*return;\n\s*\}\n/,
    to: '',
    needs: ['gate']
  },
  {
    n: 'X7b',
    rule: 'X7',
    name: 'a handler that throws after forwarding a write answers 404',
    why: 'a write main was handed is never answered 404 by the door process, from any path.',
    file: LISTENER,
    from: /if \(mark\.forwardedWrite\) tlsSocket\.destroy\(\);\n\s*else sendPocket\(res, 404, null\);/,
    to: 'sendPocket(res, 404, null);',
    needs: ['gate']
  },
  {
    n: 'X7c',
    rule: 'X7',
    name: 'main posts a 404 for an acted answer that fails validation',
    why: 'an acted answer is never replaced: nothing is posted, and the door process’s write timer cuts the connection (D4).',
    file: BIND,
    from: "      if (message.kind === 'answer' && !answer.acted) {",
    to: "      if (message.kind === 'answer') {",
    needs: ['gate']
  },
  {
    n: 'X8a',
    rule: 'X8',
    name: 'the door process parses a write body',
    why: 'D2: the door process never parses a write body; it holds no credential and should hold no session vocabulary, and main verifies the signature over the exact bytes first.',
    file: LISTENER,
    from: "      // A write's target is its path alone; a read's carries its query.",
    to: "      if (!route.reads) void JSON.parse(body.toString('utf8'));\n      // A write's target is its path alone; a read's carries its query.",
    needs: ['gate']
  },
  {
    n: 'X8b',
    rule: 'X8',
    name: 'a write’s target carries its query',
    why: 'everything a write says is in its signed body; a target with a query is a second place to say it.',
    file: LISTENER,
    from: /const target = route\.reads \? `\$\{url\.pathname\}\$\{url\.search\}` : url\.pathname;/,
    to: 'const target = `${url.pathname}${url.search}`;',
    needs: ['gate']
  },
  {
    n: 'X8c',
    rule: 'X8',
    name: 'a write with a query string is no longer refused',
    why: 'refusal 3 for a write: a query on /v1/end is refused route and never forwarded.',
    file: LISTENER,
    from: /    if \(!route\.reads && \(url\.search !== '' \|\| raw\.includes\('\?'\)\)\) return refuseRequest\(res, 'route'\);\n/,
    to: '',
    needs: ['gate']
  },
  {
    n: 'X8d',
    rule: 'X8',
    name: 'a write’s body bounded by the read cap',
    why: 'each write has its own cap, computed from its worst legal body; a write under another route’s number is bounded by nobody’s arithmetic.',
    file: LISTENER,
    from: '  return POCKET_WRITE_BODY_CAPS[route.id as DoorWriteRoute];',
    to: '  return POCKET_READ_BODY_CAP_BYTES;',
    needs: ['gate']
  },
  {
    n: 'X8e',
    rule: 'X8',
    name: 'main stops refusing a write whose target is not its path',
    why: 'the wire is validated on both sides; a target main does not check is one the door process alone vouches for.',
    file: WIRE,
    from: '  if (write && target !== writePathOf(route as DoorWriteRoute)) return null;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'X9a',
    rule: 'X9',
    name: 'the write path handed a way to drop a phone (the unpair the fix round took out)',
    why: 'a write route that reaches a phone’s removal is the unpair this phase built and took out: the phone waited on it before it could forget a Mac that did not answer.',
    file: IPC,
    // PHASE 377 (build/p377/SPEC.md D11): the write path is handed the
    // device in place of the writes; the arm plants the removal beside it.
    from: '      device: (phoneId) => this.writeDevice(phoneId),',
    to: '      unpairSigningPhone: (phoneId: string) => this.removePhone(phoneId),\n      device: (phoneId) => this.writeDevice(phoneId),',
    needs: ['gate']
  },
  {
    n: 'X9b',
    rule: 'X9',
    name: 'the write path’s deps grow a member',
    why: 'the write path is handed exactly the quit, stillPaired, the writes and the clock; a fifth member is a door into something else, and the last one was a phone’s removal.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D11): device took writes' place in the
    // deps; the arm grows the member beside it.
    from: '  device(phoneId: string): PocketWriteDevice;\n',
    to: '  device(phoneId: string): PocketWriteDevice;\n  forgetPhone?(phoneId: string): void;\n',
    needs: ['gate']
  },
  {
    n: 'X9c',
    rule: 'X9',
    name: 'an answer carries a step to run after it',
    why: 'a step that follows an answer is how the unpair cut the phone’s socket and closed the door from inside its own handler, and lost its answer in 1 of 3 live unpairs.',
    file: BIND,
    from: '  readonly acted?: true;\n}',
    to: '  readonly acted?: true;\n  readonly after?: () => Promise<void>;\n}',
    needs: ['gate']
  },
  {
    n: 'X9d',
    rule: 'X9',
    name: 'the write path calls something that removes a phone',
    why: 'the write path ends a session through PocketWrites and does nothing else.',
    file: WRITES,
    from: '      const done = await acting;',
    to: '      const done = await acting;\n      (deps as unknown as { dropPhone(id: string): void }).dropPhone(verifiedPhone);',
    needs: ['gate']
  },
  {
    n: 'X9e',
    rule: 'X9',
    name: 'a second store write that removes a phone',
    why: 'Remove is the ONE thing that takes a phone out of the store, before its first await.',
    file: IPC,
    from: '  private stillPaired(phoneId: string): boolean {\n',
    to: '  private forgetQuietly(phoneId: string): void {\n    const store = this.readStore();\n    if (store !== null) this.writeStore({ ...store, phones: store.phones.filter((p) => p.id !== phoneId) });\n  }\n\n  private stillPaired(phoneId: string): boolean {\n',
    needs: ['gate']
  },
  {
    n: 'X10a',
    rule: 'X10',
    name: 'a Remove cuts a socket answering a write',
    why: 'an answer cut after main acted tells the phone nothing happened; only a socket answering a write main was handed finishes first.',
    file: LISTENER,
    from: '      state.revoked = true;\n      if (state.writes === 0) tlsSocket.destroy();',
    to: '      state.revoked = true;\n      tlsSocket.destroy();',
    needs: ['gate']
  },
  {
    n: 'X10b',
    rule: 'X10',
    name: 'a revoked socket is asked about after the first refusal',
    why: 'a revoked socket takes no further request, and nothing of one is read: it is refused before anything else is asked of it.',
    file: LISTENER,
    from: /    if \(cutIfRevoked\(tlsSocket, state\)\) return;\n(    \/\/ REFUSAL 1\.)/,
    to: (m, rest) => rest,
    needs: ['gate']
  },
  {
    n: 'X10c',
    rule: 'X10',
    name: 'a revoked socket is not cut when its write’s answer finishes',
    why: 'a socket whose phone was removed would stay open after its answer left, a connection for a phone that is no longer allowed.',
    file: LISTENER,
    from: "      res.once('finish', () => settle(true));\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'X11a',
    rule: 'X11',
    name: 'a second log line in the write path',
    why: 'one line per write: app.log is capped at 2 MiB with one archive, and 500 posts wrote 500 lines in 47 ms on the hook route.',
    file: WRITES,
    from: '    // STEP 1. The strict parse.',
    to: "    pocketLog.info('a phone write arrived');\n    // STEP 1. The strict parse.",
    needs: ['gate']
  },
  {
    n: 'X11b',
    rule: 'X11',
    name: 'the line names the write id',
    why: 'the line says the verb and the outcome word, never the body, the write id, a header or a sentence.',
    file: WRITES,
    // Phase 346 moved the one line into logWrite, whose outcome is a parameter.
    from: "pocketLog.info(`the phone's ${verb}: ${outcome}`,",
    to: "pocketLog.info(`the phone's ${verb}: ${outcome} (${parsed.write})`,",
    needs: ['gate']
  },
  {
    n: 'X11c',
    rule: 'X11',
    name: 'the line carries a second field',
    why: 'the session id is its one field.',
    file: WRITES,
    from: "pocketLog.info(`the phone's ${verb}: ${outcome}`, { session });",
    to: "pocketLog.info(`the phone's ${verb}: ${outcome}`, { session, phone: verifiedPhone });",
    needs: ['gate']
  },
  {
    n: 'X12a',
    rule: 'X12',
    name: 'the write line spelled rather than derived',
    why: 'the lines are exactly the hashed facts; a spelled line stays the same when the route list moves.',
    file: PAIRING,
    from: /  if \(clauses\.length > 0\) lines\.push\(`Lets an allowed phone \$\{clauseListOf\(clauses\)\}`\);/,
    to: "  if (clauses.length > 0) lines.push('Lets an allowed phone end a session');",
    needs: ['gate']
  },
  {
    n: 'X12b',
    rule: 'X12',
    name: 'the clauses keyed by any string',
    why: 'keyed by the closed write list, a write added without its words is a compile error rather than a route the lines never mention.',
    file: PAIRING,
    from: 'const WRITE_CLAUSES: Readonly<Record<PocketWriteRouteId, string>> = Object.freeze({',
    to: 'const WRITE_CLAUSES: Readonly<Record<string, string>> = Object.freeze({',
    needs: ['gate']
  },
  {
    n: 'X12c',
    rule: 'X12',
    name: 'the read-only sentence comes back',
    why: 'a constant named read only, drawn under a door that ends sessions, is false in code and on screen (D19).',
    file: SHARED,
    from: 'export const POCKET_DOOR_HONESTY =',
    to: "export const POCKET_READ_ONLY_HONESTY = 'This door only answers questions.';\nexport const POCKET_DOOR_HONESTY =",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 318, the reply (build/p318/SPEC.md §6.1). One arm per new or widened
  // clause, each red on the rule that owns it. Arms on a file another builder
  // writes in the same round anchor on its shipping text, or on a RegExp where
  // a stray space should not decide whether a clause is proven.
  // -------------------------------------------------------------------------
  {
    n: 'R2f',
    rule: 'R2',
    alsoRed: ['R4'],
    name: 'a fourth write row',
    why: 'THE WRITE LIST IS CLOSED: end, choose and say. A fourth write is a new thing a phone can do to this Mac, and it is its own phase with its own ruling.',
    file: TABLE,
    from: "  { id: 'say', method: 'POST', path: '/v1/say', reads: false, windowOnly: false, signed: true }",
    to: "  { id: 'say', method: 'POST', path: '/v1/say', reads: false, windowOnly: false, signed: true },\n  { id: 'type', method: 'POST', path: '/v1/type', reads: false, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'R2g',
    rule: 'R2',
    name: 'the message write is not signed',
    why: 'a write the signature does not cover is a write anyone who can reach the door can make, and this one types his words into a session.',
    file: TABLE,
    from: "{ id: 'say', method: 'POST', path: '/v1/say', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'say', method: 'POST', path: '/v1/say', reads: false, windowOnly: false, signed: false }",
    needs: ['gate']
  },
  {
    n: 'R4b',
    rule: 'R4',
    name: 'the press re-pathed under the same id',
    why: 'R4 pins WHICH PATHS EXIST; a route re-pathed under its old id leaves every id-set comparison green.',
    file: TABLE,
    from: "path: '/v1/choose'",
    to: "path: '/v1/press'",
    needs: ['gate']
  },
  {
    n: 'R3g',
    rule: 'R3',
    name: 'the door spells the writer’s factory',
    why: 'the door reaches the press and the message only through what src/main/capabilities.ts hands it; a door that can name createReplyVerbs can build a second writer.',
    file: ROUTES,
    from: /^(import [^\n]*\n)/m,
    to: (m, line) => `${line}const p318Writer = 'createReplyVerbs';\nvoid p318Writer;\n`,
    needs: ['gate']
  },
  {
    n: 'X1g',
    rule: 'X1',
    name: 'the message’s act moved out of the statement after the last check',
    why: 'every verb’s act is the ONE statement after the last check; an act anywhere else has room for something between the check and the keystroke.',
    file: WRITES,
    // Since Phase 337 the say arm is the middle of the chain (keys follows it).
    from: /\? replySettled\(\(\) => writes\.say\(\{ sessionId: parsed\.session, text: parsed\.text \}, still\)\)/,
    to: '? (void writes.say, Promise.resolve(REPLY_ACT_FAILED))',
    needs: ['gate']
  },
  {
    n: 'X2e',
    rule: 'X2',
    name: 'the choose body’s keys are no longer compared exactly',
    why: 'an unknown or missing key refuses the body whole (D2); a sixth key on a press is a field nobody signed off on.',
    file: WRITES,
    from: "Object.keys(value).sort().join(',') !== CHOOSE_KEYS",
    to: "!Object.keys(value).includes('marker')",
    needs: ['gate']
  },
  {
    n: 'X2f',
    rule: 'X2',
    name: 'the say body’s keys are no longer compared exactly',
    why: 'a fourth key on a message is a field nobody signed off on, riding beside his words.',
    file: WRITES,
    from: "Object.keys(value).sort().join(',') !== SAY_KEYS",
    to: "!Object.keys(value).includes('text')",
    needs: ['gate']
  },
  {
    n: 'X2g',
    rule: 'X2',
    name: 'the question id read by a pattern',
    why: 'the strict parse reads one character at a time, and R1 refuses a pattern in this domain.',
    file: WRITES,
    from: /function isQuestionId\(value: unknown\): value is string \{[\s\S]*?\n\}/,
    to: "function isQuestionId(value: unknown): value is string {\n  return typeof value === 'string' && /^[0-9a-f]{16}-(?:0|[1-9][0-9]{0,15})$/.test(value);\n}",
    needs: ['gate']
  },
  {
    n: 'X3g',
    rule: 'X3',
    name: 'the ledger keyed without the verb',
    why: '317’s fix round asked for it (D4): keyed without the verb, the same write id under another verb reads another write’s recorded answer.',
    file: WRITES,
    from: '    const key = keyOf(verifiedPhone, verb, parsed.write);',
    to: "    const key = keyOf(verifiedPhone, 'end', parsed.write);",
    needs: ['gate']
  },
  {
    n: 'X3h',
    rule: 'X3',
    name: 'the key’s parts joined by one newline',
    why: 'a key whose parts can run together is two writes’ key; a newline is the one character no part can hold.',
    file: WRITES,
    from: /`\$\{phone\}\\n\$\{verb\}\\n\$\{write\}`/,
    to: '`${phone}\\n${verb}${write}`',
    needs: ['gate']
  },
  {
    n: 'X4c',
    rule: 'X4',
    name: 'the phone’s claim made for some verbs only',
    why: 'one write in flight per phone and per session ACROSS verbs: an End and a message must never overlap on one session (D4).',
    file: WRITES,
    from: '    phonesInFlight.add(verifiedPhone);\n',
    to: "    if (verb !== 'say') phonesInFlight.add(verifiedPhone);\n",
    needs: ['gate']
  },
  {
    n: 'X5k',
    rule: 'X5',
    name: 'the one implementation does more than pass the message through',
    why: 'pocket-writes.ts names nothing that types: choose and say pass through to the reply verbs, so PocketWrites stays implemented once.',
    file: POCKET_WRITES,
    from: '    say: (input, still): Promise<PocketReplyOutcome> => deps.reply.say(input, still)',
    to: "    say: (input, still): Promise<PocketReplyOutcome> => (console.info('a message from the phone'), deps.reply.say(input, still))",
    needs: ['gate']
  },
  {
    n: 'X5l',
    rule: 'X5',
    name: 'the reply verbs claim to be a whole PocketWrites',
    why: 'PocketWrites is implemented ONCE; a second implementer is a second idea of what the door can do.',
    file: WRITER,
    from: "): Pick<PocketWrites, 'choose' | 'say'> & {",
    to: '): PocketWrites & {',
    needs: ['gate']
  },
  {
    n: 'X6e',
    rule: 'X6',
    name: 'a reply sentence spelled as a literal, through a relay',
    why: 'every sentence the phone reads has one owner; a literal handed to failed( is a second spelling that drifts from src/shared/reply-copy.ts.',
    file: WRITER,
    from: '    if (core === null) return failed(REPLY_FAILED);',
    to: "    if (core === null) return failed('Tortie could not type into this session.');",
    needs: ['gate']
  },
  {
    n: 'X12d',
    rule: 'X12',
    name: 'a write clause re-worded',
    why: 'the line is what he allows; a clause that drifts from build/p318/SPEC.md §5.1.7 is a confirm line that says something else.',
    file: PAIRING,
    from: "  choose: 'answer a numbered question',",
    to: "  choose: 'answer a question',",
    needs: ['gate']
  },
  {
    n: 'X12e',
    rule: 'X12',
    name: 'three clauses joined with and',
    why: 'three clauses read as a list; "end a session and answer a numbered question and send a session one message" is not the line he was shown.',
    file: PAIRING,
    from: 'lines.push(`Lets an allowed phone ${clauseListOf(clauses)}`)',
    to: "lines.push(`Lets an allowed phone ${clauses.join(' and ')}`)",
    needs: ['gate']
  },
  {
    n: 'X12f',
    rule: 'X12',
    name: 'the honesty sentence forgets the reply',
    why: 'the sheet’s sentence says what a phone he allows can do; one that names End alone is false after this phase.',
    file: SHARED,
    // Phase 337 rewrote the sentence (build/p337/SPEC.md D35); the reply is its middle.
    // Phase 337.1 rewrote it again (build/p3371/SPEC.md D35): the reply is now
    // inside its second line.
    from: "answer a numbered question, send a session one message and end a session.';",
    to: "and end a session.';",
    needs: ['gate']
  },
  {
    n: 'Y1a',
    rule: 'Y1',
    name: 'the message cap back at 16,384',
    why: 'a 4,096-byte text of C0 controls escapes to 24,771 bytes; at 16,384 the door drops it oversized instead of the Mac answering refused character (§Revision R10, R18).',
    file: LIMITS,
    from: 'say: 32_768',
    to: 'say: 16_384',
    needs: ['gate']
  },
  {
    n: 'Y1b',
    rule: 'Y1',
    name: 'the caps not frozen',
    why: 'a cap anything can raise at run time is not a cap.',
    file: LIMITS,
    // Phase 346 put start on this line (D6).
    // Phase 348 put remove and paste on this line (D29).
    // Phase 349 put rename on this line (build/p349/SPEC.md D6).
    from: 'export const POCKET_WRITE_BODY_CAPS = Object.freeze({ end: 512, choose: 512, say: 32_768, keys: 16_384, start: 512, remove: 512, paste: 131_072, rename: 2_048 } as const);',
    to: 'export const POCKET_WRITE_BODY_CAPS = { end: 512, choose: 512, say: 32_768, keys: 16_384, start: 512, remove: 512, paste: 131_072, rename: 2_048 } as const;',
    needs: ['gate']
  },
  {
    n: 'Y2a',
    rule: 'Y2',
    name: 'still forgets to ask whether the phone is still paired',
    why: 'a press reads the screen before it types; a phone Removed on the Mac during that read would type through a still that does not ask (D5).',
    file: WRITES,
    // PHASE 333.12 added a fourth ask after this one, and PHASE 377 a fifth
    // (build/p377/SPEC.md D8); the arm still takes the phone's ask out and
    // leaves the other four.
    from: /(\n\s*)!deps\.shuttingDown\(\) && !door\.stopping\(\) && deps\.stillPaired\(verifiedPhone\) && deps\.routeServed\(verb\) && device\.serves\(verb\);/,
    to: (m, sp) => `${sp}!deps.shuttingDown() && !door.stopping() && deps.routeServed(verb) && device.serves(verb);`,
    needs: ['gate']
  },
  {
    n: 'Y2b',
    rule: 'Y2',
    name: 'the message is handed a still that always says yes',
    why: 'the verb asks the door’s last check again before the paste; a still that answers true is no check.',
    file: WRITES,
    from: 'writes.say({ sessionId: parsed.session, text: parsed.text }, still)',
    to: 'writes.say({ sessionId: parsed.session, text: parsed.text }, () => true)',
    needs: ['gate']
  },
  {
    n: 'Y2c',
    rule: 'Y2',
    name: 'the write path reads the message’s text for itself',
    why: 'the text reaches writes.say( and nothing else, so no log line, ledger entry or answer can carry it.',
    file: WRITES,
    from: '    const session = parsed.session;\n',
    to: "    const session = parsed.session;\n    const words = parsed.verb === 'say' ? parsed.text : '';\n    void words;\n",
    needs: ['gate']
  },
  {
    n: 'Y3a',
    rule: 'Y3',
    name: 'an Enter after the digit',
    why: 'THE ONE THAT MATTERS MOST HERE. A separate Enter approved the next, unseen dialog 8 times of 8 once the gap passed about 200 ms (research 135 §2.3); a press is the digit alone.',
    file: WRITER,
    from: "core.control.sendCommand(line(['send-keys', '-t', pane, '-l', '--', input.marker]))",
    to: "core.control.sendCommand(line(['send-keys', '-t', pane, '-l', '--', input.marker, 'Enter']))",
    needs: ['gate']
  },
  {
    n: 'Y3b',
    rule: 'Y3',
    name: 'the press aimed at the session, not the pane the reading captured',
    why: 'a window made from the Mac would take a keystroke aimed at the session (§Revision R19 b).',
    file: WRITER,
    from: "line(['copy-mode', '-q', '-t', pane])",
    to: "line(['copy-mode', '-q', '-t', tmuxId])",
    needs: ['gate']
  },
  {
    n: 'Y3c',
    rule: 'Y3',
    name: 'the reader types',
    why: 'the reader reads, for the offer and the press alike; a keystroke from it is a keystroke no final check guards.',
    file: READER,
    from: '  if (pane === undefined || pane.dead) return null;\n',
    to: "  if (pane === undefined || pane.dead) return null;\n  void deps.run(['send-keys', '-t', pane.paneId, 'Enter']);\n",
    needs: ['gate']
  },
  {
    n: 'Y4a',
    rule: 'Y4',
    name: 'the message on the argv instead of standard input',
    why: 'a failed tmux command’s text holds its argv (research 135 §4.8), and an argv is in ps for anyone to read; his words go on stdin and nowhere else.',
    file: BUFFER,
    // Phase 348 moved the load into the one buffer helper (D52).
    from: "    await run(['load-buffer', '-b', name, '-'], { stdin: Buffer.from(text, 'utf8') });",
    to: "    await run(['set-buffer', '-b', name, text]);",
    needs: ['gate']
  },
  {
    n: 'Y4b',
    rule: 'Y4',
    name: 'the buffer named by the session rather than an id the writer mints',
    why: 'a buffer another write can predict is a buffer another write can paste; the name is the writer’s own random id.',
    file: BUFFER,
    // Phase 348 moved the name's mint into the one buffer helper (D52).
    from: "  const name = prefix + randomBytes(16).toString('hex');",
    to: '  const name = prefix + text.length.toString(16);',
    needs: ['gate']
  },
  {
    n: 'Y4c',
    rule: 'Y4',
    name: 'the buffer deleted outside a finally',
    why: 'a refusal or a throw after load-buffer would leave his words in the private server (§13 item 11).',
    file: WRITER,
    // Phase 348: the writer drops its words through the helper's dropWords (D52).
    from: /    \} finally \{\n(\s*\/\/[^\n]*\n)*\s*if \(!pasted && name !== null\) await dropWords\(run, name\);\n    \}/,
    to: '    }\n    if (name !== null) await dropWords(run, name);',
    needs: ['gate']
  },
  {
    n: 'Y5a',
    rule: 'Y5',
    name: 'something awaited between the press’s final check and its keystroke',
    why: 'D5: the read before the press is the window a Removed phone or a moved question would type through; nothing is awaited from the final check to the act.',
    file: WRITER,
    from: '      deps.onLastCheck?.(id);\n',
    to: '      deps.onLastCheck?.(id);\n      await Promise.resolve();\n',
    needs: ['gate']
  },
  {
    n: 'Y5b',
    rule: 'Y5',
    name: 'the question id moved after the keystroke',
    why: 'the phone’s own bump comes BEFORE the act, so a desk keystroke racing it, or a second press on the same offer, is told apart (D6).',
    file: WRITER,
    from: /      deps\.turns\.bump\(id, 'phone'\);\n([\s\S]*?)(      if \(!\(await typed\)\) return failed\(REPLY_FAILED\);\n)/,
    to: (m, mid, act) => `${mid}${act}      deps.turns.bump(id, 'phone');\n`,
    needs: ['gate']
  },
  {
    n: 'Y5c',
    rule: 'Y5',
    name: 'Promise.all over the press’s two control lines',
    why: 'a refused copy-mode line beside a resolved send-keys line would read “could not type” while the digit landed (§Revision R19 a).',
    file: WRITER,
    from: '? Promise.allSettled([',
    to: '? Promise.all([',
    needs: ['gate']
  },
  {
    n: 'Y5d',
    rule: 'Y5',
    name: 'the reader’s capture is not its last read',
    why: 'the process reads take a ps each, tens of milliseconds; the screen must be the youngest thing the final check reads (§Revision R15).',
    file: READER,
    from: '  return { tmuxId, pane, agentHolds, native, cursor, screen };\n}',
    to: '  await deps.readProc();\n  return { tmuxId, pane, agentHolds, native, cursor, screen };\n}',
    needs: ['gate']
  },
  {
    n: 'Y6a',
    rule: 'Y6',
    name: 'the desk’s funnel called whatever moved the id',
    why: 'after Claude approved A, ran it and asked B, B’s hook had already committed needs_input; a release then cleared the NEXT question (§Revision R11).',
    file: WRITER,
    from: '      if (later.hooks === at.hooks && !rows.atChoice) core.activity.noteUserInput(id);',
    to: '      core.activity.noteUserInput(id);',
    needs: ['gate']
  },
  {
    n: 'Y6c',
    rule: 'Y6',
    name: 'the release guarded by the id’s count again',
    why: 'a tick inside the 300 ms read-back answers choice-gone for the question the press answered and moves the count; the release skipped there left the Mac at needs input with nothing on the phone to clear it (the fix round of 2026-10-04).',
    file: WRITER,
    from: '      if (later.hooks === at.hooks && !rows.atChoice) core.activity.noteUserInput(id);',
    to: '      if (later.n === at.n) core.activity.noteUserInput(id);',
    needs: ['gate']
  },
  {
    n: 'Y6d',
    rule: 'Y6',
    name: 'the release made over a choice still drawn',
    why: 'a choice on the read-back screen is the next question (or the same one again), which the monitor’s own tick speaks for; a release there clears it (§Revision R11).',
    file: WRITER,
    from: '      if (later.hooks === at.hooks && !rows.atChoice) core.activity.noteUserInput(id);',
    to: '      if (later.hooks === at.hooks) core.activity.noteUserInput(id);',
    needs: ['gate']
  },
  {
    n: 'Y6b',
    rule: 'Y6',
    name: 'a message calls a status setter',
    why: 'refusal 5: no route and no verb sets a status; a message is refused on every needs_input row, so there is nothing to release (D17).',
    file: WRITER,
    from: '      pasted = true;\n',
    to: "      pasted = true;\n      (core as unknown as { applyDetectedStatus(id: string, s: string): void }).applyDetectedStatus(id, 'idle');\n",
    needs: ['gate']
  },
  {
    n: 'Y7a',
    rule: 'Y7',
    name: 'a press shape read from settings',
    why: 'refusal 5: a press shape is compiled, never configured; a table a setting can reach is a table an agent that can write the setting can widen.',
    file: PRESS_SHAPES,
    from: "import type { DialogRows } from '../activity/screen';",
    to: "import { readSettings } from '../settings/store';\nimport type { DialogRows } from '../activity/screen';\nvoid readSettings;",
    needs: ['gate']
  },
  {
    n: 'Y7b',
    rule: 'Y7',
    name: 'a shape table left unfrozen',
    why: 'a table anything can push a shape onto at run time is not compiled.',
    file: PRESS_SHAPES,
    from: 'const OPTIONS = Object.freeze({ min: 2, max: 9 });',
    to: 'const OPTIONS = { min: 2, max: 9 };',
    needs: ['gate']
  },
  {
    n: 'Y7c',
    rule: 'Y7',
    name: 'the question id imports a second module',
    why: 'question-id.ts imports node:crypto and nothing else (§5.3): it is the identity every press is checked against.',
    file: QUESTION_ID,
    from: "import { randomBytes } from 'node:crypto';",
    to: "import { randomBytes } from 'node:crypto';\nimport { readFileSync } from 'node:fs';\nvoid readFileSync;",
    needs: ['gate']
  },
  {
    n: 'Y8a',
    rule: 'Y8',
    name: 'an error’s text read in the writer',
    why: 'a failed tmux command’s text holds its argv (research 135 §4.8); errors are told apart by code alone.',
    file: WRITER,
    from: /    \} catch \{\n      return failed\(REPLY_FAILED\);\n    \} finally \{/,
    to: '    } catch (err) {\n      void (err as Error).message;\n      return failed(REPLY_FAILED);\n    } finally {',
    needs: ['gate']
  },
  {
    n: 'Y9a',
    rule: 'Y9',
    name: 'a log line in the writer',
    why: 'nothing in src/main/reply logs: the one line per write is writes.ts’s, and it carries the verb, the outcome word and the session id.',
    file: WRITER,
    from: "import { textRefusal } from './text-rules';",
    to: "import { textRefusal } from './text-rules';\nimport { getLog } from '../log';\nconst p318Log = getLog('reply');\nvoid p318Log;",
    needs: ['gate']
  },
  {
    n: 'Y10a',
    rule: 'Y10',
    name: 'a tmux call before the gate',
    why: 'a row on another machine is refused before any tmux call is composed, so nothing of a press ever reaches that machine.',
    file: WRITER,
    from: '      const gate = replyGate(row, kind, tmuxId);\n',
    to: "      await run(['capture-pane', '-p', '-t', id]);\n      const gate = replyGate(row, kind, tmuxId);\n",
    needs: ['gate']
  },
  {
    n: 'Y10b',
    rule: 'Y10',
    name: 'the gate reads the status before the remote and agent arm',
    why: 'the remote and agent arm is first (§5.4.1), so a row on another machine is refused for what it is, whatever its status says.',
    file: REPLY_GATE,
    from: /(  if \(session\.machine !== undefined \|\| !REPLY_AGENTS\.includes\(session\.agent\)\) \{\n[^\n]*\n  \}\n)(  if \(kind === 'press'\) \{\n[^\n]*\n  \} else if [^\n]*\n[^\n]*\n  \}\n)/,
    to: (m, remote, status) => `${status}${remote}`,
    needs: ['gate']
  },
  {
    n: 'Y10c',
    rule: 'Y10',
    name: 'standard input allowed to another machine',
    why: 'his words never travel to another machine: spawnTmux refuses stdin for a remote context before anything is composed (D22).',
    file: EXEC_PLANE,
    from: "if (options.stdin !== undefined && ctx.kind === 'remote') {",
    to: "if (options.stdin !== undefined && ctx.kind === 'remote' && false) {",
    needs: ['gate']
  },
  {
    n: 'Y11a',
    rule: 'Y11',
    name: 'the door imports the reply',
    why: 'the door reaches the press and the message only through what src/main/capabilities.ts hands it; an import is a door that can build its own writer.',
    file: ROUTES,
    from: /^(import [^\n]*\n)/m,
    to: (m, line) => `${line}import type { ReplyCore } from '../reply/writer';\nexport type P318Core = ReplyCore;\n`,
    needs: ['gate']
  },
  {
    n: 'Y12a',
    rule: 'Y12',
    name: 'the marker in a log line in the reply',
    why: 'G1’s scope is src/main/reply too: a press’s marker, a mark, a screen or a message never reaches a log.',
    file: WRITER,
    from: "      if (deps.turns.current(id).id !== input.question) return refused('changed', LIFECYCLE_SESSION_CHANGED);\n",
    to: "      if (deps.turns.current(id).id !== input.question) return refused('changed', LIFECYCLE_SESSION_CHANGED);\n      console.info('a press', input.marker);\n",
    needs: ['gate']
  },
  {
    n: 'Y13a',
    rule: 'Y13',
    name: 'the writer moves the id a third time',
    why: 'the writer bumps once before each act and nowhere else; a bump anywhere else clears a hook’s question a press was shown.',
    file: WRITER,
    from: '      pasted = true;\n',
    to: "      pasted = true;\n      deps.turns.bump(id, 'phone');\n",
    needs: ['gate']
  },
  {
    n: 'Y13b',
    rule: 'Y13',
    name: 'a waiting status clears the question it belongs to',
    why: 'a needs_input commit must never move the id: a press must survive its own question being committed (§Revision R16).',
    file: CORE,
    from: "        if (status !== 'needs_input') replyTurns.bump(sessionId, 'status');",
    to: "        replyTurns.bump(sessionId, 'status');",
    needs: ['gate']
  },
  {
    n: 'Y13c',
    rule: 'Y13',
    name: 'the reader moves the id',
    why: 'only the hook, the desk, the monitor’s choice moves, a committed status and the writer move it; an offer that moves it makes the next press refuse.',
    file: READER,
    from: '      const after = deps.turns.current(session.id);\n',
    to: "      const after = deps.turns.current(session.id);\n      deps.turns.bump(session.id, 'desk');\n",
    needs: ['gate']
  },
  {
    n: 'Y14a',
    rule: 'Y14',
    name: 'the reader asks the numbered verdict',
    why: 'the reader reads the rows the monitor reads (detectDialogRows); detectDialog is the verdict conformance:choices pins to one call site.',
    file: READER,
    from: '  const rows = detectDialogRows(screen);\n  const press = readPress(',
    to: '  void detectDialog(screen);\n  const rows = detectDialogRows(screen);\n  const press = readPress(',
    needs: ['gate']
  },
  {
    n: 'Y14b',
    rule: 'Y14',
    name: 'the door hands on the reader’s own pressable array',
    why: 'composed field by field with a fresh array, so nothing the reader holds can leave and nothing outside can push onto the answer.',
    file: ROUTES,
    from: '    pressable: pressing ? pressable : [],',
    to: '    pressable: pressing ? offer.pressable : [],',
    needs: ['gate']
  },
  {
    n: 'Y15a',
    rule: 'Y15',
    name: 'the message trimmed before its rules',
    why: 'a message is exactly his bytes: nothing is stripped, trimmed or normalized, ever (§5.5).',
    file: WRITER,
    from: 'const rule = textRefusal(input.text);',
    to: 'const rule = textRefusal(input.text.trim());',
    needs: ['gate']
  },
  {
    n: 'Y15b',
    rule: 'Y15',
    name: 'the text cap spelled twice',
    why: 'two spellings of one cap agree until the day one moves.',
    file: WRITER,
    // Phase 348 moved the buffer's prefix into the helper; the writer imports it (D52).
    from: "import { dropWords, loadWords, SAY_BUFFER_PREFIX } from './buffer';",
    to: "import { dropWords, loadWords, SAY_BUFFER_PREFIX } from './buffer';\nconst REPLY_TEXT_MAX_BYTES = 4_096;\nvoid REPLY_TEXT_MAX_BYTES;",
    needs: ['gate']
  },
  {
    n: 'Y16a',
    rule: 'Y16',
    name: 'PocketFacts.replyOffer made required',
    why: 'the push seam’s and the tests’ facts offer no reply; required, they would stop compiling or invent one.',
    file: ROUTES,
    from: '  replyOffer?(session: Session, drawn: PocketReplyDrawn): Promise<PocketReplyOffer>;',
    to: '  replyOffer(session: Session, drawn: PocketReplyDrawn): Promise<PocketReplyOffer>;',
    needs: ['gate']
  },
  {
    n: 'Y16b',
    rule: 'Y16',
    name: 'the empty offer’s pressable left unfrozen',
    why: 'one push onto it would make every refused session pressable.',
    file: SHARED,
    from: 'pressable: Object.freeze([]) as unknown as string[],',
    to: 'pressable: [] as string[],',
    needs: ['gate']
  },
  {
    n: 'Y17a',
    rule: 'Y17',
    name: 'a pane report moves the question id',
    why: 'every blur and focus of the Mac’s window, and every return to a session, sends a report down this channel; under D7 each would clear a waiting Claude dialog’s question for good (§Revision R14).',
    file: ATTACH,
    from: 'if (req.machine === undefined && !isPaneReport(data)) {',
    to: 'if (req.machine === undefined) {',
    needs: ['gate']
  },
  {
    n: 'Y17b',
    rule: 'Y17',
    name: 'the renderer declares its own focus report again',
    why: 'the attach host’s filter and the renderer’s reader are one predicate; a second declaration drifts.',
    file: FOCUS_REPORT,
    from: "export {\n  FOCUS_IN_REPORT,\n  FOCUS_OUT_REPORT,\n  isFocusReport\n} from '@shared/pane-report';",
    to: "export { FOCUS_IN_REPORT, FOCUS_OUT_REPORT } from '@shared/pane-report';\nexport function isFocusReport(data: string): boolean {\n  return data === '\\u001b[I' || data === '\\u001b[O';\n}",
    needs: ['gate']
  },
  {
    n: 'Y18a',
    rule: 'Y18',
    name: 'a message sent while the agent works',
    why: 'a working agent draws a permission question at a moment of its own, and the paste’s Return approves it (§Revision R15; his ruling, “Only when idle at its prompt”).',
    file: WRITER,
    from: "        reading.native.state !== 'idle' ||",
    to: "        (reading.native.state !== 'idle' && reading.native.state !== 'working') ||",
    needs: ['gate']
  },
  {
    n: 'Y18b',
    rule: 'Y18',
    name: 'the offer draws the box without asking the agent’s own reader',
    why: 'the box is drawn only while the agent’s own reader reads idle; an offer that does not ask draws it over a working agent.',
    file: READER,
    from: "    reading.native.state === 'idle' &&\n",
    to: '',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 316.7: the sessions answer (build/p3167/SPEC.md §8.1). One arm per
  // clause of O2 and O3, each red on its own rule, and R4x for the pin. O2k
  // and O2l are ALSO driven through routes.test.ts's fixtures (the `unit`
  // check), so a shape the text rule misses is still red where the behaviour
  // is: O2k loses the waiting row of a late group under a cap of 4, and O2l
  // draws 20728d for a waiting row with no stamp and a createdAt of 0.
  // -------------------------------------------------------------------------
  {
    n: 'O2a',
    rule: 'O2a',
    name: 'the sessions answer made async, with an await',
    why: 'composed synchronously, the answer is one reading of main’s state; an await is a moment a Remove can land between the list and the rows cut from it.',
    file: ROUTES,
    from: '    sessions(query: URLSearchParams): PocketSessionsAnswer | null {',
    to: '    async sessions(query: URLSearchParams): Promise<PocketSessionsAnswer | null> {\n      await Promise.resolve();',
    needs: ['gate']
  },
  {
    n: 'O2b',
    rule: 'O2b',
    name: 'the total read from a second facts.sessions()',
    why: 'every count and every row is cut from ONE read, or a session that moved between two reads is counted in one and drawn in the other.',
    file: ROUTES,
    from: '        total: sessions.length,',
    to: '        total: facts.sessions().length,',
    needs: ['gate']
  },
  {
    n: 'O2c',
    rule: 'O2c',
    name: 'the row cap re-spelled as 2000',
    why: 'the bound a phone is told and the bound the door applies are one number, read from the contract; a second spelling is the one that drifts (D4’s fallback moves it to 1,000).',
    file: ROUTES,
    from: '        if (chosen.size >= POCKET_SESSIONS_MAX) break;',
    to: '        if (chosen.size >= 2000) break;',
    needs: ['gate']
  },
  {
    n: 'O2d',
    rule: 'O2d',
    name: 'the clip’s surrogate step removed',
    why: 'a cut between the two halves of a pair hands the phone a lone surrogate, which a strict decoder refuses and a lax one draws as a box (D5).',
    file: ROUTES,
    from: '  if (last >= 0xd800 && last <= 0xdbff) keep -= 1;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'O2db',
    rule: 'O2d',
    name: 'a row’s name sent unclipped',
    why: 'a 300-character name is 300 characters on a 390-point row and on the wire; the one clip is the bound.',
    file: ROUTES,
    from: '          name: clipSessionText(session.name),',
    to: '          name: session.name,',
    needs: ['gate']
  },
  {
    n: 'O2e',
    rule: 'O2e',
    name: 'the answer’s omitted written as 0',
    why: 'a list the caps cut that says it left nothing out is a list a person believes is whole.',
    file: ROUTES,
    from: '        omitted: kept.length - rows.length,',
    to: '        omitted: 0,',
    needs: ['gate']
  },
  {
    n: 'O2f',
    rule: 'O2f',
    name: 'a row’s group index taken from rows.length',
    why: 'the index names a group in groups; a count of rows names whatever group happens to sit there, and a row is drawn under another project’s header.',
    file: ROUTES,
    from: '          index = groups.length;',
    to: '          index = rows.length;',
    needs: ['gate']
  },
  {
    n: 'O2g',
    rule: 'O2g',
    name: 'a pattern in the query reader',
    why: 'the reader compares words for equality and reads an id one character at a time; a pattern is the thing the closed table refuses (R1’s reason, D3).',
    file: ROUTES,
    from: '  if (value.length < 1 || value.length > 32) return false;',
    to: '  if (/[^a-z0-9-]/u.exec(value) !== null) return false;\n  if (value.length < 1 || value.length > 32) return false;',
    needs: ['gate']
  },
  {
    n: 'O2h',
    rule: 'O2h',
    name: 'a status literal in Show',
    why: 'Show reads the gates’ own partition; a status list here is a fourth spelling of “live” beside main’s, the gates’ and the sheet’s (T23’s reason).',
    file: ROUTES,
    from: '        if (!lifecycleKeeps(asked.show, gates)) continue;',
    to: "        if (!lifecycleKeeps(asked.show, gates)) continue;\n        if (asked.show === 'active' && session.status === 'exited') continue;",
    needs: ['gate']
  },
  {
    n: 'O2i',
    rule: 'O2i',
    name: 'a group key built from targetKey( in routes.ts',
    why: 'the key is the shared identity’s; a second key here is the door grouping by its own rule, which drifts from the sheet the day either moves.',
    file: ROUTES,
    from: '          id: sessionsGroupId(identity.key),',
    to: "          id: sessionsGroupId(targetKey(identity.target ?? { machineId: 'local', path: identity.path })),",
    needs: ['gate']
  },
  {
    n: 'O2j',
    rule: 'O2j',
    name: 'a creation age drawn without createdOld',
    why: 'a creation clock drawn bare reads as a last output or a wait: one clock drawn as another (D11).',
    file: ROUTES,
    from: '        const created = session.createdAt > 0 ? createdOld(formatAge(session.createdAt, at)) : null;',
    to: '        const created = session.createdAt > 0 ? formatAge(session.createdAt, at) : null;',
    needs: ['gate']
  },
  {
    n: 'O2k',
    rule: 'O2k',
    alsoRed: ['unit'],
    name: 'the cut walking the display order',
    why: 'THE ADVERSARY’S F2: under Project, Name or Oldest first a session waiting on him in a late group falls past the cap while idle rows in early groups are drawn. Today’s /v1/blocked never cuts a waiting row.',
    file: ROUTES,
    from: '      for (const session of priority) {\n        if (chosen.size >= POCKET_SESSIONS_MAX) break;',
    to: '      for (const session of display) {\n        if (chosen.size >= POCKET_SESSIONS_MAX) break;',
    needs: ['gate', 'unit']
  },
  {
    n: 'O2kb',
    rule: 'O2k',
    name: 'a group’s omitted written as 0',
    why: 'THE ADVERSARY’S F4: after the cut, the rows it left out can sit in the middle of a group, and a header counting fifty over ten rows with nothing beside it is a count that lies.',
    file: ROUTES,
    from: '          omitted: under.count - drawn,',
    to: '          omitted: 0,',
    needs: ['gate']
  },
  {
    n: 'O2l',
    rule: 'O2l',
    alsoRed: ['unit'],
    name: 'a waiting row aged from attentionRows’ since',
    why: 'THE ADVERSARY’S F1: that since falls back to createdAt, so a row the poll has not stamped draws its creation age as a wait, and 20728d for a createdAt of 0.',
    file: ROUTES,
    from: '        const stamp = stamps.get(session.id);',
    to: '        const stamp = attentionRows([session], projects, stamps)[0]?.since;',
    needs: ['gate', 'unit']
  },
  {
    n: 'O2m',
    rule: 'O2m',
    name: 'the agent choices offered with no isSessionsId(',
    why: 'THE ADVERSARY’S F8: the manifest stores an agent as any string, so the menu offers an id the query refuses, and choosing it reads as a Mac older than this phase.',
    file: ROUTES,
    from: '        if (!agentSeen.has(agent) && isSessionsId(agent)) {',
    to: '        if (!agentSeen.has(agent)) {',
    needs: ['gate']
  },
  {
    n: 'O2mb',
    rule: 'O2m',
    name: 'the machine filter reads the session’s own machine',
    why: 'THE ADVERSARY’S F9: a machine whose id is local is This Mac’s group but not This Mac’s filter, so the filter and the groups disagree.',
    file: ROUTES,
    from: '          (asked.machine === null || one.machineId === asked.machine)',
    to: "          (asked.machine === null || (one.session.machine?.id ?? 'local') === asked.machine)",
    needs: ['gate']
  },
  {
    n: 'O3a',
    rule: 'O3',
    name: 'the sessions answer reads a Catch Me Up line',
    why: 'a list of every session is not a reason to read anybody’s conversation.',
    file: ROUTES,
    from: '      if (!read.ok) return null;',
    to: "      if (!read.ok) return null;\n      void facts.catchUp('');",
    needs: ['gate']
  },
  {
    n: 'O3b',
    rule: 'O3',
    name: 'routes.ts imports more of the overview',
    why: 'routes.ts keeps MAX_TURN_LIMIT from the overview and nothing else, so no route composes a conversation it was not asked for.',
    file: ROUTES,
    from: "import { MAX_TURN_LIMIT } from '../overview/turn-view';",
    to: "import { MAX_TURN_LIMIT, toTurnView } from '../overview/turn-view';\nvoid toTurnView;",
    needs: ['gate']
  },
  {
    n: 'R4x',
    rule: 'R4',
    name: 'a SEVENTH route row beside /v1/sessions',
    why: 'the pin moved once, on purpose, by /v1/sessions; a seventh path is a change to what the phone can ask for, and it is a visible edit to the pin or a red build.',
    file: TABLE,
    from: "  { id: 'sessions', method: 'GET', path: '/v1/sessions', reads: true, windowOnly: false, signed: true },",
    to: "  { id: 'sessions', method: 'GET', path: '/v1/sessions', reads: true, windowOnly: false, signed: true },\n  { id: 'sessions', method: 'GET', path: '/v1/sessions/all', reads: true, windowOnly: false, signed: true },",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 337, the Screen (build/p337/SPEC.md §6.1): the widened clauses
  // first, then one arm or more per Z rule. Each is ONE clause, and `needs`
  // keeps them on the read gate: the hostile client is the door builder's and
  // drives the same door with its own arms.
  // -------------------------------------------------------------------------
  {
    n: 'R2h',
    rule: 'R2',
    name: 'the keys row dropped from the table',
    why: 'the write list is exactly end, choose, say and keys, in the table and the contract alike; a write the contract names that the table does not is a route the phone is told about and the door answers 404.',
    file: TABLE,
    from: ",\n  { id: 'keys', method: 'POST', path: '/v1/keys', reads: false, windowOnly: false, signed: true }",
    to: '',
    needs: ['gate']
  },
  {
    n: 'R2i',
    rule: 'R2',
    name: 'the contract’s write list loses keys',
    why: 'the confirm line and the table read the write list from the contract; a contract that forgets keys says the phone cannot type while the table lets it.',
    file: SHARED,
    from: "['end', 'choose', 'say', 'keys'] as const satisfies",
    to: "['end', 'choose', 'say'] as const satisfies",
    needs: ['gate']
  },
  {
    n: 'R3h',
    rule: 'R3',
    name: 'the door names the Screen’s module',
    why: 'the door reaches the read and the keys only through PocketFacts.screen and PocketWrites.keys; a door that can name src/main/screen can be made to type without the write path.',
    file: ROUTES,
    from: 'export function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {',
    to: "export const SCREEN_KEYS_MODULE = '../screen/keys';\nexport function pocketWriteRouteIds(): readonly PocketWriteRouteId[] {",
    needs: ['gate']
  },
  {
    n: 'R4c',
    rule: 'R4',
    name: 'an eleventh route beside /v1/keys',
    why: 'the pin moved once, on purpose, by /v1/screen and /v1/keys; an eleventh path is a change to what the phone can ask for.',
    file: TABLE,
    from: "  { id: 'keys', method: 'POST', path: '/v1/keys', reads: false, windowOnly: false, signed: true }",
    to: "  { id: 'keys', method: 'POST', path: '/v1/keys', reads: false, windowOnly: false, signed: true },\n  { id: 'keys', method: 'POST', path: '/v1/keys/raw', reads: false, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'X1i',
    rule: 'X1',
    name: 'the act’s one statement starts no keys verb',
    why: 'every verb’s act is the one statement right after the last check; a keys write acted anywhere else could be acted after a check that no longer holds.',
    file: WRITES,
    from: /writes\.keys\(/,
    to: 'writes.say(',
    needs: ['gate']
  },
  {
    n: 'X2h',
    rule: 'X2',
    name: 'the keys body takes a sixth key',
    why: 'a body is compared with its exact key set, so nothing rides along that main would read as part of the write (D17).',
    file: WRITES,
    from: "const KEYS_KEYS = 'dialog,keys,session,turn,write';",
    to: "const KEYS_KEYS = 'dialog,keys,session,size,turn,write';",
    needs: ['gate']
  },
  {
    n: 'X3p',
    rule: 'X3',
    name: 'the ledger’s per-phone cap back at 512',
    why: 'a phone typing a keys write every 100 ms sends 1,200 in a ledger life; at 512 its own typing is answered busy (D24).',
    file: WRITES,
    from: /export const POCKET_WRITE_LEDGER_PER_PHONE = 2_048;/,
    to: 'export const POCKET_WRITE_LEDGER_PER_PHONE = 512;',
    needs: ['gate']
  },
  {
    n: 'X5p',
    rule: 'X5',
    name: 'the phone’s keys do more than pass through',
    why: 'PocketWrites is implemented once, and keys passes the call to the Screen’s verb and nothing else; a pass-through that trims the keys is a second verb nobody reviewed.',
    file: POCKET_WRITES,
    from: 'deps.keys.keys(input, still)',
    to: 'deps.keys.keys({ ...input, keys: input.keys.slice(0, 1) }, still)',
    needs: ['gate']
  },
  {
    n: 'X6p',
    rule: 'X6',
    name: 'the keys verb says a sentence of its own',
    why: 'every sentence the phone is told is a named constant; a literal in the verb is words no gate or copy check has read.',
    file: SCREEN_KEYS,
    from: "if (NOT_TYPABLE.includes(row.status)) return refused('unreachable', SCREEN_NOT_TYPABLE);",
    to: "if (NOT_TYPABLE.includes(row.status)) return refused('unreachable', 'This session cannot take keys.');",
    needs: ['gate']
  },
  {
    n: 'X12g',
    rule: 'X12',
    name: 'the keys clause softened',
    why: 'the confirm line is what he allows; a write that can run a command in a shell is said plainly (D35).',
    file: PAIRING,
    from: "keys: 'type into any session as you would at this Mac'",
    to: "keys: 'type into a session'",
    needs: ['gate']
  },
  {
    n: 'Y1p',
    rule: 'Y1',
    name: 'the keys cap halved',
    why: 'the caps are exactly end 512, choose 512, say 32,768 and keys 16,384, keyed by the closed write list.',
    file: LIMITS,
    from: 'keys: 16_384',
    to: 'keys: 8_192',
    needs: ['gate']
  },
  {
    n: 'Y12b',
    rule: 'Y12',
    name: 'the Screen logs a screen it read',
    why: 'G1’s scope is the Screen too: a screen is whatever a terminal shows, secrets included, and no line of it reaches a log.',
    file: SCREEN_READ,
    from: 'export function parseScreenDisplay(',
    to: "export const noteStyled = (styled: string): void => {\n  console.warn('read', styled);\n};\nexport function parseScreenDisplay(",
    needs: ['gate']
  },
  {
    n: 'Y13p',
    rule: 'Y13',
    name: 'the keys verb bumps under the desk’s cause',
    why: 'who moved the question id is part of what the press reads; a phone key that bumps as the desk is a phone write that looks like his own keystroke.',
    file: SCREEN_KEYS,
    from: "deps.turns.bump(id, 'phone');",
    to: "deps.turns.bump(id, 'desk');",
    needs: ['gate']
  },
  {
    n: 'Y13q',
    rule: 'Y13',
    name: 'the keys verb bumps twice',
    why: 'one write moves the id once, as the statement before its act.',
    file: SCREEN_KEYS,
    from: "deps.turns.bump(id, 'phone');",
    to: "deps.turns.bump(id, 'phone');\n      deps.turns.bump(id, 'phone');",
    needs: ['gate']
  },
  {
    n: 'Z1a',
    rule: 'Z1',
    name: 'the screen row only inside the pairing window',
    why: 'the Screen is a read of a paired phone, alive outside any window, and signed.',
    file: TABLE,
    from: "{ id: 'screen', method: 'GET', path: '/v1/screen', reads: true, windowOnly: false, signed: true }",
    to: "{ id: 'screen', method: 'GET', path: '/v1/screen', reads: true, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'Z1b',
    rule: 'Z1',
    name: 'the door’s signed reads forget screen',
    why: 'the door hands main a signed read only for an id on its own list; the table and the wire lists move together.',
    file: WIRE,
    // Phase 337.1 added scrollback after screen (build/p3371/SPEC.md §5.1).
    from: "'sessions', 'screen', 'scrollback']",
    to: "'sessions', 'scrollback']",
    needs: ['gate']
  },
  {
    n: 'Z2a',
    rule: 'Z2',
    name: 'the keys cap under twice the worst legal body',
    why: 'a C0 text of the right shape must reach main to be answered refused character in words; a cap that drops it is a 404 the phone reads as "did not take it".',
    file: LIMITS,
    from: 'keys: 16_384',
    to: 'keys: 9_000',
    needs: ['gate']
  },
  {
    n: 'Z3a',
    rule: 'Z3',
    name: 'a named key may share its write',
    why: 'Escape followed by anything in one read is Meta: a named key other than BSpace is the write’s one item (D17, §Attack A1).',
    file: WRITES,
    from: "  if (keys.length > 1 && keys.some((key) => 'k' in key && key.k !== 'BSpace')) return { ok: false, write };\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z3b',
    rule: 'Z3',
    name: 'a key name read by its prefix',
    why: 'a name is one of the 35 by identity; a prefix admits C-Up and anything else that starts like a control key.',
    file: WRITES,
    from: /for \(const known of POCKET_SCREEN_KEY_NAMES\) \{\n\s*if \(known === name\) return \{ k: known \};\n\s*\}/,
    to: "if (typeof name === 'string' && name.startsWith('C-')) return { k: name as never };",
    needs: ['gate']
  },
  {
    n: 'Z3c',
    rule: 'Z3',
    name: 'a text item trimmed in the parse',
    why: 'nothing a phone sends is rewritten before the verb judges it; a trimmed text is keys he did not type.',
    file: WRITES,
    from: "text.length > 0 ? { t: text } : null;",
    to: "text.length > 0 ? { t: text.trim() } : null;",
    needs: ['gate']
  },
  {
    n: 'Z4a',
    rule: 'Z4',
    name: 'an await between the final check and the act',
    why: 'the check is synchronous to the act: anything awaited there lets a question appear between what was checked and what is typed (D21).',
    file: SCREEN_KEYS,
    from: "deps.turns.bump(id, 'phone');",
    to: "deps.turns.bump(id, 'phone');\n      await Promise.resolve();",
    needs: ['gate']
  },
  {
    n: 'Z4b',
    rule: 'Z4',
    name: 'two fresh reads',
    why: 'ONE fresh read, its capture the last thing awaited before the check; a second is a check against a screen nobody compared.',
    file: SCREEN_KEYS,
    from: 'const fresh = await deps.watch.readFresh(row);',
    to: 'await deps.watch.readFresh(row);\n      const fresh = await deps.watch.readFresh(row);',
    needs: ['gate']
  },
  {
    n: 'Z5a',
    rule: 'Z5',
    name: 'the refusal compares the turn alone',
    why: 'the id moves on the phone’s own key, so after a Return the poll hands back the new id before the next question is drawn; the window’s mark is what changes when a new question is (D22).',
    file: SCREEN_KEYS,
    from: /\s*\|\|\s*input\.dialog\s*!==\s*dialog\)/,
    to: ')',
    needs: ['gate']
  },
  {
    n: 'Z5b',
    rule: 'Z5',
    name: 'asking reads the status alone',
    why: 'a numbered question drawn with no hook (Codex) is asking too; a refusal that reads only the status lets a Return land on it (D16).',
    file: SCREEN_COMPOSE,
    from: "return status === 'needs_input' || detectDialogRows(normalizeCapture(plain)).atChoice;",
    to: "return status === 'needs_input';",
    needs: ['gate']
  },
  {
    n: 'Z6a',
    rule: 'Z6',
    name: 'text sent with send-keys -l',
    why: 'NEVER -l: over the control client it expanded $HOME, and as an argv it dropped a trailing ; (§14 M4).',
    file: SCREEN_KEYS,
    from: "out.push(['send-keys', '-t', pane, '-H', ...hex]);",
    to: "out.push(['send-keys', '-t', pane, '-l', ...hex]);",
    needs: ['gate']
  },
  {
    n: 'Z6b',
    rule: 'Z6',
    name: 'a named key with no target',
    why: 'a key goes to the pane the fresh read named and nowhere else; send-keys with no -t types into whatever the client’s current pane is.',
    file: SCREEN_KEYS,
    from: "out.push(['send-keys', '-t', pane, item.k]);",
    to: "out.push(['send-keys', item.k]);",
    needs: ['gate']
  },
  {
    n: 'Z7a',
    rule: 'Z7',
    name: 'the read reads an error’s text',
    why: 'an error’s text can hold its argv and the screen it read; nothing in src/main/screen reads it.',
    file: SCREEN_READ,
    from: /\} catch \{\n(\s*)return null;/,
    to: (_m, indent) => `} catch (err) {\n${indent}void (err as Error).message;\n${indent}return null;`,
    needs: ['gate']
  },
  {
    n: 'Z8a',
    rule: 'Z8',
    name: 'the status funnel asked before the act',
    why: 'a key answers what the session was waiting on only once it has been typed; asked before the act, a refused write moves the status.',
    file: SCREEN_KEYS,
    from: 'deps.onLastCheck?.(id);',
    to: 'deps.onLastCheck?.(id);\n      deps.noteUserInput(id);',
    needs: ['gate']
  },
  {
    n: 'Z9a',
    rule: 'Z9',
    name: 'the screen format one field longer',
    why: 'the format is one constant and no caller string is ever a format: a format on a long-lived connection can run programs (D6).',
    file: SCREEN_READ,
    // Phase 337.1 (D4): the history size is the last field now.
    from: "#{history_size}';",
    to: "#{history_size}\\t#{pane_current_command}';",
    needs: ['gate']
  },
  {
    n: 'Z9b',
    rule: 'Z9',
    name: 'the read names a resize',
    why: 'his ruling 2: the phone never changes the size of a session on his Mac, and nothing this phase adds names a size.',
    file: SCREEN_READ,
    from: 'export function parseScreenDisplay(',
    to: "export const NEVER_SIZE = ['resize-window', '-x', '80'];\nexport function parseScreenDisplay(",
    needs: ['gate']
  },
  {
    n: 'Z9c',
    rule: 'Z9',
    name: 'the far read carries a second command',
    why: 'a far screen is read by one exec of capture-pane and display-message with the one format, and nothing a caller wrote.',
    file: REMOTE_SCREEN,
    from: "'display-message', '-p', '-t', tmuxId, SCREEN_FORMAT]",
    to: "'display-message', '-p', '-t', tmuxId, SCREEN_FORMAT, ';', 'refresh-client', '-C', '80x24']",
    needs: ['gate']
  },
  {
    n: 'Z10a',
    rule: 'Z10',
    name: 'the poll’s own timer awaits',
    why: 'a waiting poll is answered from its own timer, which never awaits a read, so a remote read in flight can never hold a poll past the door’s stop join (D3, §Attack A7).',
    file: SCREEN_WATCH,
    from: 'poll.timer = setInterval(() => evaluate(poll), SCREEN_TICK_MS);',
    to: 'poll.timer = setInterval(async () => {\n          await Promise.resolve();\n          evaluate(poll);\n        }, SCREEN_TICK_MS);',
    needs: ['gate']
  },
  {
    n: 'Z10b',
    rule: 'Z10',
    name: 'the hold raised past the door’s answer timer',
    why: 'the answer must leave by SCREEN_HOLD_MS + SCREEN_TICK_MS, under the door’s 15 s with 2 s to spare, or the door answers its own 404.',
    file: SCREEN_WATCH,
    from: 'export const SCREEN_HOLD_MS = 10_000;',
    to: 'export const SCREEN_HOLD_MS = 14_000;',
    needs: ['gate']
  },
  {
    n: 'Z10c',
    rule: 'Z10',
    name: 'a poll’s read raced against no deadline of its own',
    why: 'every read races its deadline, and one past it counts as not read; a read that hangs must not hold the watcher.',
    file: SCREEN_WATCH,
    from: "deadline = setTimeout(() => resolve('late'), remote ? SCREEN_REMOTE_READ_DEADLINE_MS : SCREEN_LOCAL_READ_DEADLINE_MS);",
    to: "deadline = setTimeout(() => resolve('late'), 60_000);",
    needs: ['gate']
  },
  {
    n: 'Z10d',
    rule: 'Z10',
    name: 'the poll’s tick raised past half the door’s stop join',
    why: 'a poll under a shutdown is answered within one of its own ticks; two ticks must fit inside DOOR_STOP_JOIN_MS, or a stopping door cuts a poll that was about to answer (D3, §Attack A7).',
    file: SCREEN_WATCH,
    from: 'export const SCREEN_TICK_MS = 100;',
    to: 'export const SCREEN_TICK_MS = 600;',
    needs: ['gate']
  },
  {
    n: 'Z11a',
    rule: 'Z11',
    name: 'a run copied by a spread',
    why: 'the answer is composed field by field, so a field the watcher added cannot ride along to the phone.',
    file: ROUTES,
    from: 'row.push({ text: run.text, style: run.style, cells: run.cells });',
    to: 'row.push({ ...run });',
    needs: ['gate']
  },
  {
    n: 'Z11b',
    rule: 'Z11',
    name: 'a cap read twice',
    why: 'each cap is read once, so it cannot be compared one way in one place and another way in the next.',
    file: ROUTES,
    from: "if (cols > POCKET_SCREEN_MAX_COLS || rows > POCKET_SCREEN_MAX_ROWS) return 'large';",
    to: "if (cols > POCKET_SCREEN_MAX_COLS || rows > POCKET_SCREEN_MAX_ROWS) return 'large';\n  if (cols === POCKET_SCREEN_MAX_COLS) return 'large';",
    needs: ['gate']
  },
  {
    n: 'Z12a',
    rule: 'Z12',
    name: 'the composer reads a file',
    why: 'the composer is pure: it reads no clock, no file and no process, so the same screen composes the same answer.',
    file: SCREEN_COMPOSE,
    from: /\nimport /,
    to: "\nimport { readFileSync as p337ReadFile } from 'node:fs';\nvoid p337ReadFile;\nimport ",
    needs: ['gate']
  },
  {
    n: 'Z12b',
    rule: 'Z12',
    name: 'a second spelling of the window’s mark',
    why: 'the answer’s dialog, the verb’s check and the nudge’s before are ONE spelling; a second can drift and turn every key inside a question into a false changed.',
    file: SCREEN_WATCH,
    from: 'export function createScreenWatch(',
    to: 'export const markAgain = (p: string): string => hashScreen(readBackWindowOf(p));\nexport function createScreenWatch(',
    needs: ['gate']
  },
  {
    n: 'Z12c',
    rule: 'Z12',
    name: 'the composer imports a module outside its two named neighbours',
    why: 'compose.ts reaches outside src/main/screen and src/shared only for ../activity/screen and ../reply/reader; a third import (here the monitor itself, which a pure fs ban does not name) is the first step to a composer that reads state (§Attack A16).',
    file: SCREEN_COMPOSE,
    from: "import { readBackWindowOf } from '../reply/reader';",
    to: "import { readBackWindowOf } from '../reply/reader';\nimport type { ActivityMonitorDeps as P337Monitor } from '../activity/monitor';\nexport type P337MonitorSeen = P337Monitor;",
    needs: ['gate']
  },
  {
    n: 'Z13a',
    rule: 'Z13',
    name: 'the read handed a closing that never closes',
    why: 'a held poll ends when the quit starts or the door stops; a closing that is always false holds it past the stop’s join.',
    file: SERVER,
    // PHASE 377 (build/p377/SPEC.md D9): the read is handed the verified
    // device fourth; the arm still swaps the closing alone.
    from: 'const body = await deps.answer(route, queryOf(request.target), closing, verifiedPhone);',
    to: 'const body = await deps.answer(route, queryOf(request.target), () => false, verifiedPhone);',
    needs: ['gate']
  },
  {
    n: 'Z14a',
    rule: 'Z14',
    name: 'a Screen row on an ended session',
    why: 'the phone draws a Screen row only where one can open: a running, idle or waiting session (D32).',
    file: ROUTES,
    from: 'screen: facts.screen !== undefined && screenLive(session)',
    to: 'screen: facts.screen !== undefined',
    needs: ['gate']
  },
  {
    n: 'Z14b',
    rule: 'Z14',
    name: 'the Screen’s live test spelled as a second list of statuses',
    why: 'the one live partition is sessionActionGates’ live; a second spelling is one more place for the two to drift apart (conformance:manager T23).',
    file: ROUTES,
    from: 'return sessionActionGates(session, session.status, DOOR_GATE_ENV).live;',
    to: "return session.status === 'running' || session.status === 'idle' || session.status === 'needs_input';",
    needs: ['gate']
  },
  {
    n: 'Z14c',
    rule: 'Z14',
    name: 'the watcher decides by its own status list',
    why: 'whether a row has a screen to read is screenLive’s answer, and the watcher asks it rather than listing statuses (D32, T23).',
    file: SCREEN_WATCH,
    from: "if (row === null || !screenLive(row)) {\n      // Not running",
    to: "if (row === null || !['running', 'idle', 'needs_input'].includes(row.status)) {\n      // Not running",
    needs: ['gate']
  },
  {
    n: 'Z15a',
    rule: 'Z15',
    name: 'the honesty sentence says the phone changes nothing else',
    why: 'false once a phone can type into a shell (D35).',
    file: SHARED,
    // Phase 337.1 rewrote the sentence (build/p3371/SPEC.md D35); its last clause ends its second line.
    from: "send a session one message and end a session.';",
    to: "send a session one message and end a session. It can change nothing else on this Mac.';",
    needs: ['gate']
  },
  {
    n: 'Z16a',
    rule: 'Z16',
    name: 'an entry with no poll never dropped',
    why: 'nothing is read for a session nobody is looking at; an entry kept after its last poll is a screen read ten times a second forever.',
    file: SCREEN_WATCH,
    from: 'if (entries.get(entry.sessionId) === entry) entries.delete(entry.sessionId);',
    to: 'void entries;',
    needs: ['gate']
  },
  {
    n: 'Z16b',
    rule: 'Z16',
    name: 'the duty cycle gone',
    why: 'after a read that composed, the next is not before four times the compose; without it a pathological screen takes main’s loop (D15).',
    file: SCREEN_WATCH,
    from: /Math\.max\(tickOf\(core, row\), SCREEN_DUTY_FACTOR \* [A-Za-z.]+\)/g,
    to: 'tickOf(core, row)',
    needs: ['gate']
  },
  {
    n: 'Z17a',
    rule: 'Z17',
    name: 'any end closes the open block',
    why: 'a guard-shaped row a screen draws inside a capture’s answer handed the next pane’s answer to the wrong command in 20 of 20 trials at the parent (D8, §14 M3).',
    file: CONTROL_CLIENT,
    from: /event\.commandNumber === open\.number &&\s*event\.timestamp === open\.time/,
    to: 'true',
    needs: ['gate']
  },
  {
    n: 'Z18a',
    rule: 'Z18',
    name: 'the text cap spelled a second time',
    why: 'POCKET_KEYS_MAX_TEXT_BYTES is declared once, in the contract, so the phone and the verb hold one number.',
    file: SCREEN_KEYS,
    from: 'export const SCREEN_KEYS_GAP_MS = 50;',
    to: 'export const SCREEN_KEYS_GAP_MS = 50;\nexport const POCKET_KEYS_MAX_TEXT_BYTES = 1_024;',
    needs: ['gate']
  },
  {
    n: 'Z19a',
    rule: 'Z19',
    name: 'the nonce memory back at 512',
    why: 'a phone on a Screen sends 24 signed requests a second; at 512 its own traffic evicts a nonce still inside its window (D40).',
    file: PAIRING,
    from: 'export const POCKET_NONCE_MEMORY = 4_096;',
    to: 'export const POCKET_NONCE_MEMORY = 512;',
    needs: ['gate']
  },
  {
    n: 'Z19b',
    rule: 'Z19',
    name: 'a held poll answered at every tick',
    why: 'a spinner would be answered ten times a second to each phone, and the nonce budget assumes four (D40).',
    file: SCREEN_WATCH,
    from: '    if (poll.held && t - poll.arrivedAt < SCREEN_MIN_ANSWER_GAP_MS && !state.endsSettle) return;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z19c',
    rule: 'Z19',
    name: 'the clock window doubled under the same nonce memory',
    why: 'the memory is held to the arithmetic over the window, not to its number: a phone keeps 2 * POCKET_CLOCK_SKEW_MS of requests acceptable, so a wider window with the same 4,096 lets its own traffic evict a nonce still inside it (D40).',
    file: PAIRING,
    from: 'export const POCKET_CLOCK_SKEW_MS = 60_000;',
    to: 'export const POCKET_CLOCK_SKEW_MS = 120_000;',
    needs: ['gate']
  },
  {
    n: 'Z20a',
    rule: 'Z20',
    name: 'the gap not awaited',
    why: 'two keys writes a few ms apart reach a busy reader as ONE read, and Escape then a key in one read is Meta (D42, §Attack AM2).',
    file: SCREEN_KEYS,
    from: 'await sleep(left);',
    to: 'break;',
    needs: ['gate']
  },
  {
    n: 'Z20b',
    rule: 'Z20',
    name: 'the last act never recorded',
    why: 'the gap is measured from the session’s previous act; without it there is nothing to measure from.',
    file: SCREEN_KEYS,
    from: 'lastAct.set(id, actAt);',
    to: 'void actAt;',
    needs: ['gate']
  },
  {
    n: 'Z21a',
    rule: 'Z21',
    name: 'the settle ends on any reading',
    why: 'a 30 ms nudge answers before agents redraw, handing the phone a turn-only picture whose next key inside a question is refused changed (D4, §Attack A6).',
    file: SCREEN_WATCH,
    from: 'state.mark !== settle.before',
    to: 'state.mark !== state.mark',
    needs: ['gate']
  },
  {
    n: 'Z21b',
    rule: 'Z21',
    name: 'a read started while one is in flight',
    why: 'one read is in flight per session: 400 ms ticks against a 2 s deadline would otherwise allow five at once (§Attack A7).',
    file: SCREEN_WATCH,
    from: 'if (core === null || inFlight.has(entry.sessionId)) {',
    to: 'if (core === null) {',
    needs: ['gate']
  },
  {
    n: 'Z21c',
    rule: 'Z21',
    name: 'the down path drops its second display',
    why: 'when the control client is down a read is ONE spawned list of the three; fewer is a read that cannot tell a screen that moved under it (§Attack A8).',
    file: SCREEN_READ,
    // Phase 348: the list's road picks the capture; today's roads drop the display here.
    from: "    return [...displayArgs(tmuxId), ';', ...captureArgs(tmuxId, road), ';', ...displayArgs(tmuxId)];",
    to: "    return [...displayArgs(tmuxId), ';', ...captureArgs(tmuxId, road)];",
    needs: ['gate']
  },
  {
    n: 'Z21d',
    rule: 'Z21',
    name: 'the down path spawns a second tmux per read',
    why: 'a down control client costs ONE spawn a read, the three commands in one list; a second spawn per read is the thirty a second per watched session the attack measured (§Attack A8).',
    file: SCREEN_READ,
    // Phase 348: the spawn is handed the read's road.
    from: '    stdout = await spawn(spawnedReadArgs(tmuxId, road), { timeoutMs });\n',
    to: '    stdout = await spawn(spawnedReadArgs(tmuxId, road), { timeoutMs });\n    await spawn(displayArgs(tmuxId), { timeoutMs });\n',
    needs: ['gate']
  },
  {
    n: 'Z22a',
    rule: 'Z22',
    name: 'every keys write logged',
    why: 'one line a write at ten a second rotates the diagnosis log out in about twenty minutes of typing (D43, §Attack A11).',
    file: WRITES,
    // Phase 346 moved the guarded line into logWrite (one place for every verb).
    from: 'if (logs(verb, outcome, session, at, keysLoggedAt)) pocketLog.info(',
    to: 'pocketLog.info(',
    needs: ['gate']
  },
  {
    n: 'Z22b',
    rule: 'Z22',
    name: 'the quiet minute shortened to a second',
    why: 'one line per session per quiet minute of typing is the bound; a second is ten times a minute.',
    file: WRITES,
    from: 'export const KEYS_LOG_QUIET_MS = 60_000;',
    to: 'export const KEYS_LOG_QUIET_MS = 1_000;',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 337.1, the Screen scrolls back (build/p3371/SPEC.md §6.1): one arm
  // or more per new or widened clause, the adversary's list among them
  // (§Attack B1 to B3, B8, B10, B16, B22). They run the read gate alone; the
  // hostile client is the door builder's and drives its own scrollback arms.
  // -------------------------------------------------------------------------
  {
    n: 'R4d',
    rule: 'R4',
    name: 'the scrollback row re-pathed',
    why: 'a route re-pathed is a change to what the phone can ask for, and the pin makes it a visible edit (build/p3371/SPEC.md D1).',
    file: TABLE,
    from: "path: '/v1/scrollback'",
    to: "path: '/v1/history'",
    needs: ['gate']
  },
  {
    n: 'Z1c',
    rule: 'Z1',
    name: 'the door’s signed reads forget scrollback',
    why: 'the door hands main a signed read only for an id on its own list; a page the table offers and the wire refuses is a route nobody can read (§5.1).',
    file: WIRE,
    from: "'screen', 'scrollback']",
    to: "'screen']",
    needs: ['gate']
  },
  {
    n: 'Z1d',
    rule: 'Z1',
    name: 'the scrollback row only inside a pairing window',
    why: 'a page of history is a read of a paired phone, alive outside any window, and signed (D1).',
    file: TABLE,
    from: "{ id: 'scrollback', method: 'GET', path: '/v1/scrollback', reads: true, windowOnly: false, signed: true }",
    to: "{ id: 'scrollback', method: 'GET', path: '/v1/scrollback', reads: true, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'Z7b',
    rule: 'Z7',
    name: 'the page read reads an error’s text',
    why: 'an error’s text can hold its argv and the lines it read; nothing in src/main/screen reads it (D15).',
    file: SCREEN_SCROLLBACK,
    from: /\} catch \{\n(\s*)return null;/,
    to: (_m, indent) => `} catch (err) {\n${indent}void (err as Error).message;\n${indent}return null;`,
    needs: ['gate']
  },
  {
    n: 'Z7c',
    rule: 'Z7',
    name: 'the page read logs the session it reads',
    why: 'a page is whatever a terminal printed, secrets included; the page read logs nothing (D15).',
    file: SCREEN_SCROLLBACK,
    from: '    const id = session.id;\n',
    to: "    const id = session.id;\n    console.warn('page', id);\n",
    needs: ['gate']
  },
  {
    n: 'Z9d',
    rule: 'Z9',
    name: 'a page’s start built from a string',
    why: 'a number tmux cannot read silently starts the capture at the VISIBLE TOP (§14 M1), so every -S and -E is String( of a whole number main checked (D9, D15).',
    file: SCREEN_SCROLLBACK,
    // Phase 348: the page's capture is one composer of its flags (D44).
    from: "    '-S',\n    String(a),",
    to: "    '-S',\n    `${a}`,",
    needs: ['gate']
  },
  {
    n: 'Z9e',
    rule: 'Z9',
    name: 'the far live read back to two commands',
    why: 'a far picture needs depth as a local one does, so its read is the display, the capture and the display in one exec, steady by D5’s rule (D6).',
    file: REMOTE_SCREEN,
    from: "return ['display-message', '-p', '-t', tmuxId, SCREEN_FORMAT, ';', 'capture-pane', '-p', '-e', '-t', tmuxId, ';',\n    'display-message', '-p', '-t', tmuxId, SCREEN_FORMAT];",
    to: "return ['capture-pane', '-p', '-e', '-t', tmuxId, ';', 'display-message', '-p', '-t', tmuxId, SCREEN_FORMAT];",
    needs: ['gate']
  },
  {
    n: 'Z9f',
    rule: 'Z9',
    name: 'the page capture joins wrapped lines',
    why: 'the page read names -p, -e, -t, -S and -E alone; -J rewraps the history, which moves every index under the phone (D12, D15).',
    file: SCREEN_SCROLLBACK,
    // Phase 348: the page's capture is one composer of its flags (D44); -J rides the fallback's own capture alone.
    from: "    capture: capture(road === 'flags' ? ['-e', '-F'] : ['-e']),",
    to: "    capture: capture(road === 'flags' ? ['-e', '-F'] : ['-e', '-J']),",
    needs: ['gate']
  },
  {
    n: 'Z9g',
    rule: 'Z9',
    name: 'a far page round costs a second exec',
    why: 'ONE exec a page attempt; a second exec doubles what a far machine pays for every page (§Attack B2).',
    file: REMOTE_SCREEN,
    // Phase 348 moved the exec into readOn, where the road picks the argv.
    from: '      stdout = await execOn(ctx, remoteScrollbackArgv(tmuxId, a, b, road), { timeoutMs });',
    to: '      await execOn(ctx, remoteScreenArgv(tmuxId, road), { timeoutMs });\n      stdout = await execOn(ctx, remoteScrollbackArgv(tmuxId, a, b, road), { timeoutMs });',
    needs: ['gate']
  },
  {
    n: 'Z12f',
    rule: 'Z12',
    name: 'the page composer reads a clock',
    why: 'the composer is pure; the page reader times it from outside for the duty cycle (§5.3.4).',
    file: SCREEN_COMPOSE,
    // Phase 348 gave composePage the marks the round carried as its fifth parameter.
    from: '  marks?: ScreenMarks\n): ComposedPage {\n',
    to: '  marks?: ScreenMarks\n): ComposedPage {\n  void Date.now();\n',
    needs: ['gate']
  },
  {
    n: 'Z12g',
    rule: 'Z12',
    name: 'the composer imports the watcher',
    why: 'watch.ts imports compose.ts, so spaceOf is built in compose.ts and never borrowed from the watcher (§5.3.4).',
    file: SCREEN_COMPOSE,
    from: "import { createHash } from 'node:crypto';",
    to: "import { createHash } from 'node:crypto';\nimport './watch';",
    needs: ['gate']
  },
  {
    n: 'Z12h',
    rule: 'Z12',
    name: 'a second composePage',
    why: 'one composer of a page, beside the live screen’s pens; a second is a second way to read a style (§5.3.4).',
    file: SCREEN_SCROLLBACK,
    from: '/** What one raced round came to. */',
    to: 'export function composePage(): void {}\n/** What one raced round came to. */',
    needs: ['gate']
  },
  {
    n: 'Z12i',
    rule: 'Z12',
    name: 'a second composePageSteps',
    why: 'one composition of a page a step at a time, in compose.ts (the fix round).',
    file: SCREEN_SCROLLBACK,
    from: '/** What one raced round came to. */',
    to: 'export function composePageSteps(): void {}\n/** What one raced round came to. */',
    needs: ['gate']
  },
  {
    n: 'Z19d',
    rule: 'Z19',
    name: 'the page floor at 100 ms',
    why: 'the nonce budget assumes at most four pages a second from a phone, which is the Mac’s own floor (D29); ten a second evicts nonces still inside the window.',
    file: SCREEN_SCROLLBACK,
    from: 'export const SCROLLBACK_MIN_GAP_MS = 250;',
    to: 'export const SCROLLBACK_MIN_GAP_MS = 100;',
    needs: ['gate']
  },
  {
    n: 'Z23a',
    rule: 'Z23',
    name: 'agree without the pane',
    why: 'a page or a key could be served from another pane’s frame: D5’s pane clause (§Attack B8).',
    file: SCREEN_READ,
    from: '    a.paneId === b.paneId &&\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z23b',
    rule: 'Z23',
    name: 'agree without the history',
    why: 'the three-line block is not atomic under a flood: the two displays disagreed on the history size in 16 of 400 blocks, and every wrong page was in such a block (§14 M4).',
    file: SCREEN_READ,
    from: '    a.alternate === b.alternate &&\n    a.history === b.history\n',
    to: '    a.alternate === b.alternate\n',
    needs: ['gate']
  },
  {
    n: 'Z23c',
    rule: 'Z23',
    name: 'a third attempt in readScreenLocal',
    why: 'a read is taken once more and never a third time: a third would wait on a flood, and the second is served with steady false (D5).',
    file: SCREEN_READ,
    from: '  const twice = await attempt();\n  if (twice === null) return null;\n  return readingOf(twice);',
    to: '  const twice = await attempt();\n  if (twice === null) return null;\n  if (agree(twice.first, twice.second)) return readingOf(twice);\n  const thrice = await attempt();\n  if (thrice === null) return null;\n  return readingOf(thrice);',
    needs: ['gate']
  },
  {
    n: 'Z23d',
    rule: 'Z23',
    name: 'the reading framed by its first display',
    why: 'the keys aim at the pane the reading’s display names; the first display is the older, so a key could reach the pane the read had already left (D5’s pane clause).',
    file: SCREEN_READ,
    from: '    display: attempt.second,',
    to: '    display: attempt.first,',
    needs: ['gate']
  },
  {
    n: 'Z23e',
    rule: 'Z23',
    name: 'the far read compares the panes by its own spelling',
    why: 'one comparison of two displays; a second drifts, and this one forgets the history, so a far picture taken while lines scrolled would offer a depth (D6).',
    file: REMOTE_SCREEN,
    from: '      const steady = agree(first, last);',
    to: '      const steady = first.paneId === last.paneId;',
    needs: ['gate']
  },
  {
    n: 'Z23f',
    rule: 'Z23',
    name: 'the page’s agreement skipped',
    why: 'a page read inside a disagreeing block sat in neither display’s frame (§14 M4: every wrong page was in such a block); the page is accepted only when its two displays agree (D9).',
    file: SCREEN_SCROLLBACK,
    from: '      if (!agree(first, last)) {',
    to: '      if (first.history !== last.history) {',
    needs: ['gate']
  },
  {
    n: 'Z23g',
    rule: 'Z23',
    name: 'the keys aimed at the session rather than the fresh pane',
    why: 'a session’s active pane can change under it (§Attack B8); the keys write aims at the %pane the fresh read’s display names (keys.ts:296).',
    file: SCREEN_KEYS,
    from: 'localArgvs(pane, input.keys)',
    to: "localArgvs(tmuxId ?? pane, input.keys)",
    needs: ['gate']
  },
  {
    n: 'Z24a',
    rule: 'Z24',
    name: 'tickOf answers 100 ms for a remote row',
    why: 'an exec to another machine costs ten times a local read, so a far session is read at 400 ms (337 §Attack A8, D36).',
    file: SCREEN_WATCH,
    from: 'row !== null && !remoteRow(row) && core !== null && core.control.connected ? SCREEN_TICK_MS : SCREEN_TICK_REMOTE_MS',
    to: 'row !== null && core !== null && core.control.connected ? SCREEN_TICK_MS : SCREEN_TICK_REMOTE_MS',
    needs: ['gate']
  },
  {
    n: 'Z24b',
    rule: 'Z24',
    name: 'a literal 100 in pump',
    why: 'no numeric literal schedules a read: a tick is tickOf(’s, so a far row cannot be read at this Mac’s cadence by a number written in the loop (D36).',
    file: SCREEN_WATCH,
    from: '    const tick = tickOf(core, row);\n    if (core === null || inFlight.has(entry.sessionId)) {',
    to: '    const tick = 100;\n    if (core === null || inFlight.has(entry.sessionId)) {',
    needs: ['gate']
  },
  {
    n: 'Z24c',
    rule: 'Z24',
    name: 'the remote tick at 300 ms',
    why: 'the remote cadence is 400 ms, at least four times this Mac’s (D36).',
    file: SCREEN_WATCH,
    from: 'export const SCREEN_TICK_REMOTE_MS = 400;',
    to: 'export const SCREEN_TICK_REMOTE_MS = 300;',
    needs: ['gate']
  },
  {
    n: 'Z24d',
    rule: 'Z24',
    name: 'a second SCREEN_NUDGE_MS schedule outside the settle',
    why: 'the nudge is 337 D4’s ONE named exception, brought forward after a keys write; a second cannot hide behind it (§Attack B22).',
    file: SCREEN_WATCH,
    from: "      settleWith(entry, absence(entry.sessionId, 'ended'), reads, now());\n      schedule(entry, tickOf(core, row));",
    to: "      settleWith(entry, absence(entry.sessionId, 'ended'), reads, now());\n      schedule(entry, SCREEN_NUDGE_MS);",
    needs: ['gate']
  },
  {
    n: 'Z24e',
    rule: 'Z24',
    name: 'startRead paces by the local tick itself',
    why: 'a read’s cadence is asked of tickOf( alone; the local tick named in startRead reads a far row ten times a second (D36).',
    file: SCREEN_WATCH,
    from: 'pace.nextReadAt = startedAt + Math.max(tickOf(core, row), SCREEN_DUTY_FACTOR * pace.lastComposeMs);',
    to: 'pace.nextReadAt = startedAt + Math.max(SCREEN_TICK_MS, SCREEN_DUTY_FACTOR * pace.lastComposeMs);',
    needs: ['gate']
  },
  {
    n: 'Z25a',
    rule: 'Z25',
    name: 'keep read case-insensitively',
    why: 'a query value is compared exactly as the phone sent it; TOP is no keep (D7, hostile arm keep of TOP).',
    file: ROUTES,
    from: "  const keep = query.get('keep');",
    to: "  const keep = query.get('keep')?.toLowerCase() ?? null;",
    needs: ['gate']
  },
  {
    n: 'Z25b',
    rule: 'Z25',
    name: 'a page past the top of the phone’s index space admitted',
    why: 'from + count <= depth: a page past the top of the phone’s own index space is no page, and the read as first written could not serve the oldest one (§Attack B1).',
    file: ROUTES,
    from: "  if (from + count > depth) return { ok: false, reason: 'range' };\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z25c',
    rule: 'Z25',
    name: 'the query takes a width',
    why: 'no name is a size of the Mac; the six names are the whole query (D7, rule (ah)).',
    file: ROUTES,
    from: "const SCROLLBACK_QUERY_NAMES: readonly string[] = ['id', 'from', 'count', 'depth', 'wrap', 'keep'];",
    to: "const SCROLLBACK_QUERY_NAMES: readonly string[] = ['id', 'from', 'count', 'depth', 'wrap', 'keep', 'cols'];",
    needs: ['gate']
  },
  {
    n: 'Z25d',
    rule: 'Z25',
    name: 'an absent page reader not answered as no route',
    why: 'absent is the route not existing, 404, never a throw the door turns into something else (§5.3.1).',
    file: ROUTES,
    from: '      if (facts.scrollback === undefined) return null;',
    to: "      if (facts.scrollback === undefined) throw new Error('no page reader');",
    needs: ['gate']
  },
  {
    n: 'Z25e',
    rule: 'Z25',
    name: 'a session removed while its page was read still answered',
    why: 'a session removed while read is answered as an id nobody has, and nothing of it leaves (§5.3.1).',
    file: ROUTES,
    from: '      if (sessionById(session.id) === undefined) return null;\n      return scrollbackOf(',
    to: '      return scrollbackOf(',
    needs: ['gate']
  },
  {
    n: 'Z25f',
    rule: 'Z25',
    name: 'the page answer hands the reader’s rows on',
    why: 'the answer is composed field by field with fresh arrays, so nothing else on the reader’s object can leave (§5.3.1).',
    file: ROUTES,
    from: '    styles,\n    rows,\n    why: null,',
    to: '    styles,\n    rows: answer.rows,\n    why: null,',
    needs: ['gate']
  },
  {
    n: 'Z25g',
    rule: 'Z25',
    name: 'a page’s why taken as any string',
    why: 'why is one of four words with main’s own sentence; a word the reader made up never leaves (§5.3.1).',
    file: ROUTES,
    from: "return value === 'ended' || value === 'unreachable' || value === 'moved' || value === 'busy' ? value : null;",
    to: 'return typeof value === \'string\' ? (value as PocketScrollbackAbsence) : null;',
    needs: ['gate']
  },
  {
    n: 'Z26a',
    rule: 'Z26',
    name: 'the overscan dropped',
    why: 'without the overscan a page asked by a separate read’s numbers was the page asked in only 13 and 10 of 400 at a flood (§14 M4).',
    file: SCREEN_SCROLLBACK,
    from: 'export const SCROLLBACK_OVERSCAN = 128;',
    to: 'export const SCROLLBACK_OVERSCAN = 0;',
    needs: ['gate']
  },
  {
    n: 'Z26b',
    rule: 'Z26',
    name: 'a fourth attempt',
    why: 'at most three statements a page, then busy, which the phone asks again after its back-off (D9).',
    file: SCREEN_SCROLLBACK,
    from: 'export const SCROLLBACK_ATTEMPTS = 3;',
    to: 'export const SCROLLBACK_ATTEMPTS = 4;',
    needs: ['gate']
  },
  {
    n: 'Z26c',
    rule: 'Z26',
    name: 'the page floor removed',
    why: 'a paired phone that does not pace cannot keep main busy: 250 ms between a session’s page starts (D14).',
    file: SCREEN_SCROLLBACK,
    from: 'export const SCROLLBACK_MIN_GAP_MS = 250;',
    to: 'export const SCROLLBACK_MIN_GAP_MS = 0;',
    needs: ['gate']
  },
  {
    n: 'Z26d',
    rule: 'Z26',
    name: 'a display-only round put back before the statement',
    why: 'a separate first round is the read that never served the OLDEST page while output scrolled, and two execs a page on another machine (§Attack B1, B2).',
    file: SCREEN_SCROLLBACK,
    from: '    const three = await statementOverControl(',
    to: '    await core.control.sendCommand(lineOf(display));\n    const three = await statementOverControl(',
    needs: ['gate']
  },
  {
    n: 'Z26e',
    rule: 'Z26',
    name: 'max(0, from − SCROLLBACK_OVERSCAN) put back',
    why: 'a start forbidden from reaching above the oldest line could never cover the oldest page once any line arrived (§Attack B1: 0 and 1 of 60 at a far machine’s spacing).',
    file: SCREEN_SCROLLBACK,
    from: '  const a = from - SCROLLBACK_OVERSCAN - h0;',
    to: '  const a = Math.max(0, from - SCROLLBACK_OVERSCAN) - h0;',
    needs: ['gate']
  },
  {
    n: 'Z26f',
    rule: 'Z26',
    name: 'the first index without its max(0, …)',
    why: 'a start above the oldest line begins at the oldest, index 0; a + h1 alone places the page above line 0 (D9).',
    file: SCREEN_SCROLLBACK,
    from: '      const firstIndex = Math.max(0, a + h1);',
    to: '      const firstIndex = a + h1;',
    needs: ['gate']
  },
  {
    n: 'Z26g',
    rule: 'Z26',
    name: 'the queue bound removed',
    why: 'one more page than SCROLLBACK_QUEUE_MAX waiting on one session is busy at once, or 32 connections’ worth outlive the door’s stop join (§Attack B3).',
    file: SCREEN_SCROLLBACK,
    from: "      if (lane.waiting.length >= SCROLLBACK_QUEUE_MAX) return absent(id, 'busy');\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z26h',
    rule: 'Z26',
    name: 'the wait for a turn not asking closing()',
    why: 'a page waiting its turn behind others outlived the door’s 1,000 ms stop join, which is 337 §Attack A7’s class (§Attack B3).',
    file: SCREEN_SCROLLBACK,
    from: '        if (!closing()) return;',
    to: '        if (!false) return;',
    needs: ['gate']
  },
  {
    n: 'Z26i',
    rule: 'Z26',
    name: 'an exec not raced against closing()',
    why: 'a page awaiting a far exec (2 s) outlived the stop join; each attempt is raced against its deadline AND closing() at every tick (§Attack B3).',
    file: SCREEN_SCROLLBACK,
    from: /const outcome: RoundOutcome = await raced\(\n\s*round,\n\s*closing,\n\s*remote \? SCREEN_REMOTE_READ_DEADLINE_MS : SCREEN_LOCAL_READ_DEADLINE_MS\n\s*\);/,
    to: 'const outcome: RoundOutcome = await round;',
    needs: ['gate']
  },
  {
    n: 'Z26j',
    rule: 'Z26',
    name: 'the far floor set to the local one',
    why: 'a far page costs the far machine an exec, so its floor is the far poll’s tick (§Attack B2).',
    file: SCREEN_SCROLLBACK,
    from: 'export const SCROLLBACK_MIN_GAP_REMOTE_MS = SCREEN_TICK_REMOTE_MS;',
    to: 'export const SCROLLBACK_MIN_GAP_REMOTE_MS = SCROLLBACK_MIN_GAP_MS;',
    needs: ['gate']
  },
  {
    n: 'Z26k',
    rule: 'Z26',
    name: 'the duty cycle removed',
    why: 'a page of per-cell colours composes in tens of ms on main (BM1: 24.9 ms p50), so a page starts no sooner than four composes after the last (§Attack B10).',
    file: SCREEN_SCROLLBACK,
    from: '    const gap = Math.max(floor, SCREEN_DUTY_FACTOR * lane.lastComposeMs);',
    to: '    const gap = floor;',
    needs: ['gate']
  },
  {
    n: 'Z26l',
    rule: 'Z26',
    name: 'a far page paced at this Mac’s floor',
    why: 'the floor is chosen by where the session runs: 400 ms on another machine (§Attack B2).',
    file: SCREEN_SCROLLBACK,
    from: '    const floor = remote ? SCROLLBACK_MIN_GAP_REMOTE_MS : SCROLLBACK_MIN_GAP_MS;',
    to: '    const floor = SCROLLBACK_MIN_GAP_MS;',
    needs: ['gate']
  },
  {
    n: 'Z26m',
    rule: 'Z26',
    name: 'h0 kept at the phone’s depth after a disagreement',
    why: 'attempts 2 and 3 number their lines by the frame main just read; a stale h0 wastes every attempt under a flood (D9, §13 item 11).',
    file: SCREEN_SCROLLBACK,
    from: '        h0 = last.history;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z26n',
    rule: 'Z26',
    name: 'an attempt that does not ask closing() first',
    why: 'each attempt asks closing() first: true answers unreachable at once and reads nothing more (§5.3.5 step 3).',
    file: SCREEN_SCROLLBACK,
    from: "      if (closing()) return answer(absent(id, 'unreachable'));\n      const range = pageRange(",
    to: '      const range = pageRange(',
    needs: ['gate']
  },
  {
    n: 'Z27a',
    rule: 'Z27',
    name: 'a cut before composing',
    why: 'tmux writes each cell’s style as a change from the cell before it, across rows, so a row cut before its pens are read can lose its pen (D11).',
    file: SCREEN_COMPOSE,
    // Since the fix round the page's pens are read a step at a time, in composePageSteps' loop over styledRows.
    // Phase 348: on the flags road each line's prefix is stripped first, over the whole capture.
    from: '  for (const row of styledRows(stylesOf(styled, marks))) {',
    to: "  for (const row of styledRows(stylesOf(styled, marks).split('\\n').slice(want.from - firstLine).join('\\n'))) {",
    needs: ['gate']
  },
  {
    n: 'Z27b',
    rule: 'Z27',
    name: 'runs built for the dropped overscan rows',
    why: 'a page’s capture is up to 236 rows with the overscan; building runs for rows it drops costs main the composing too (§Attack B10).',
    file: SCREEN_COMPOSE,
    from: '  for (let index = want.from; index < want.from + want.count; index += 1) {',
    to: '  for (let index = firstLine; index < firstLine + read.length; index += 1) {',
    needs: ['gate']
  },
  {
    n: 'Z27c',
    rule: 'Z27',
    name: 'the pane’s own id on the wire as the page’s space',
    why: 'a hash of the pane names the index space; no tmux id crosses the wire (§Attack B8).',
    file: SCREEN_SCROLLBACK,
    from: '        space: spaceOf(last.paneId),',
    to: '        space: last.paneId,',
    needs: ['gate']
  },
  {
    n: 'Z27d',
    rule: 'Z27',
    name: 'the page’s runs uncapped',
    why: 'past a cap the page keeps the longest run of rows from keep’s end that fits (D11); uncapped, a page of per-cell colours passes the phone’s decoder whole.',
    file: SCREEN_COMPOSE,
    from: '      runs + row.length <= POCKET_SCREEN_MAX_RUNS &&\n',
    to: '',
    needs: ['gate']
  },
  // THE COMPOSITION IN STEPS (the 337.1 fix round, Lens 1's minor): a page of
  // per-cell truecolor composed in 80 to 98 ms in one block.
  {
    n: 'Z27e',
    rule: 'Z27',
    name: 'the pens of a page read in one block again',
    why: 'a dense capture (300 columns, every cell its own truecolor pair, 2.7 MB) held main 80 ms reading its pens; the steps stop inside that reading (the fix round).',
    file: SCREEN_COMPOSE,
    from: '    read.push(row);\n    if (read.length % PAGE_STEP_ROWS === 0) yield;\n',
    to: '    read.push(row);\n',
    needs: ['gate']
  },
  {
    n: 'Z27f',
    rule: 'Z27',
    name: 'the runs of a page built in one block again',
    why: 'the asked rows’ runs are built a few rows a step, as the pens are read (the fix round).',
    file: SCREEN_COMPOSE,
    from: '    if (built.length % PAGE_STEP_ROWS === 0) yield;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z27g',
    rule: 'Z27',
    name: 'composePage composing beside the steps rather than through them',
    why: 'a page composed whole and a page composed in steps would be two compositions of one page (the fix round).',
    file: SCREEN_COMPOSE,
    // Phase 348 hands the steps the marks the round carried.
    from: '  const steps = composePageSteps(styled, firstLine, cols, want, marks);\n  for (;;) {\n    const step = steps.next();\n    if (step.done === true) return step.value;\n  }\n',
    to: '  return { from: want.from, styles: [], rows: [], bytes: 0, wraps: [] };\n',
    needs: ['gate']
  },
  {
    n: 'Z26o',
    rule: 'Z26',
    name: 'the page verb composing a page whole',
    why: 'composePage holds main for the whole of a dense capture; the verb composes through composePageSteps (the fix round).',
    file: SCREEN_SCROLLBACK,
    // One edit over both places: the import, and a whole composition in the verb before its steps.
    from: /import \{ composePageSteps, spaceOf, type ComposedPage \} from '\.\/compose';([\s\S]*?)(      const steps = composePageSteps\()/,
    to: (_m, mid, call) => `import { composePage, composePageSteps, spaceOf, type ComposedPage } from './compose';${mid}      void composePage(rows.join('\\n'), firstIndex, last.cols, { from: ask.from, count: 1, keep: ask.keep });\n${call}`,
    needs: ['gate']
  },
  {
    n: 'Z26p',
    rule: 'Z26',
    name: 'the composition never handing the event loop back',
    why: 'with no hand-back between steps a dense page holds main in one block again (the fix round: lag p99 62 ms where the door never cost it 30).',
    file: SCREEN_SCROLLBACK,
    from: '      await handBack();\n      slice = 0;\n',
    to: '      slice = 0;\n',
    needs: ['gate']
  },
  {
    n: 'Z26q',
    rule: 'Z26',
    name: 'the composition not asking closing() after a hand-back',
    why: 'a composition handed back the loop may outlive the door’s stop; closing() is asked after every hand-back (the fix round, §Attack B3’s class).',
    file: SCREEN_SCROLLBACK,
    from: '      slice = 0;\n      if (closing()) return null;\n',
    to: '      slice = 0;\n',
    needs: ['gate']
  },
  {
    n: 'Z26r',
    rule: 'Z26',
    name: 'a slice of 400 ms',
    why: 'the slice is the most a page’s composition holds main between hand-backs, at most 8 ms (the fix round).',
    file: SCREEN_SCROLLBACK,
    from: 'export const PAGE_SLICE_MS = 4;',
    to: 'export const PAGE_SLICE_MS = 400;',
    needs: ['gate']
  },
  {
    n: 'Z28a',
    rule: 'Z28',
    name: 'depth set when the reading is not steady',
    why: 'a picture whose displays disagreed names no place in the history; the next steady picture does (D3, D5).',
    file: SCREEN_COMPOSE,
    from: '  const placed = reading.steady && !display.alternate && display.history <= POCKET_SCROLLBACK_MAX_INDEX;',
    to: '  const placed = !display.alternate && display.history <= POCKET_SCROLLBACK_MAX_INDEX;',
    needs: ['gate']
  },
  {
    n: 'Z28b',
    rule: 'Z28',
    name: 'space set when depth is null',
    why: 'depth and space are null together; a space riding a null depth names an index space nothing can page (§Attack B8).',
    file: SCREEN_COMPOSE,
    from: '    space: placed ? spaceOf(display.paneId) : null',
    to: '    space: spaceOf(display.paneId)',
    needs: ['gate']
  },
  {
    n: 'Z28c',
    rule: 'Z28',
    name: 'the eighth field read as six digits',
    why: 'a display that fails to parse fails the whole LIVE read, so a far history deeper than six digits would cost him the terminal he has today (§Attack B16).',
    file: SCREEN_READ,
    from: 'const WHOLE9 = /^(0|[1-9][0-9]{0,8})$/;',
    to: 'const WHOLE9 = /^(0|[1-9][0-9]{0,5})$/;',
    needs: ['gate']
  },
  {
    n: 'Z28d',
    rule: 'Z28',
    name: 'the alternate screen offered a depth',
    why: 'the alternate screen covers the history: the Mac’s own terminal shows nothing above it (D3, §3 row 3).',
    file: SCREEN_COMPOSE,
    from: '  const placed = reading.steady && !display.alternate && display.history <= POCKET_SCROLLBACK_MAX_INDEX;',
    to: '  const placed = reading.steady && display.history <= POCKET_SCROLLBACK_MAX_INDEX;',
    needs: ['gate']
  },
  {
    n: 'Z29a',
    rule: 'Z29',
    name: 'moved for a shallower history skipped',
    why: 'a trim at the limit, a clear or a rewrap shrinks the history and every index then holds another line (§14 M6, M8, M9); main SAW it shrink and says moved (D12).',
    file: SCREEN_SCROLLBACK,
    from: '        h1 < ask.depth ||\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z29b',
    rule: 'Z29',
    name: 'moved for another width skipped',
    why: 'a rewrap from 120 to 80 columns moved index 100 to another line (§14 M9); a page of another width is moved (D12).',
    file: SCREEN_SCROLLBACK,
    from: '        last.cols !== ask.wrap ||\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z29c',
    rule: 'Z29',
    name: 'moved for the alternate screen skipped',
    why: 'a capture above the alternate screen returns the lines from BEFORE the program (§14 M7), which the Mac’s own terminal does not show (D12).',
    file: SCREEN_SCROLLBACK,
    from: '        last.alternate ||\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z29d',
    rule: 'Z29',
    name: 'moved for a frame shallower than the last attempt’s skipped',
    why: 'a history below the previous attempt’s display shrank while main read it (D12).',
    file: SCREEN_SCROLLBACK,
    from: '        (previous !== null && h1 < previous) ||\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z29e',
    rule: 'Z29',
    name: 'a page at or past the live screen served',
    why: 'rows at indices at or past the history size are the live screen, which a page never is (D12).',
    file: SCREEN_SCROLLBACK,
    from: '        (previous !== null && h1 < previous) ||\n        ask.from >= h1\n',
    to: '        (previous !== null && h1 < previous)\n',
    needs: ['gate']
  },
  {
    n: 'Z30a',
    rule: 'Z30',
    name: 'the honesty sentence left as Phase 337 wrote it',
    why: 'the person who allows the phone is told it can now read what a session printed before, which his Phase 316 ruling refused until his ruling of 2026-10-05 (D35).',
    file: SHARED,
    from: "  'A phone you allow can see what any session’s terminal shows and what it printed before, ' +\n  'type into it as you would at this Mac, answer a numbered question, send a session one message and end a session.';",
    to: "  'A phone you allow can see what any session’s screen shows and type into it as you would at this Mac, ' +\n  'answer a numbered question, send a session one message and end a session.';",
    needs: ['gate']
  },
  {
    n: 'Z30b',
    rule: 'Z30',
    name: 'the Allow line names scrollback by hand',
    why: 'the route list is derived from the hashed table, never written; a hand-written word drifts from what the door answers (D35).',
    file: PAIRING,
    from: "  lines.push(`Answers these and nothing else: ${[...fields.routes].sort().join(', ')}`);",
    to: "  lines.push(`Answers these and nothing else: ${[...fields.routes].sort().join(', ')}`);\n  void 'scrollback';",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // THE HOSTILE CLIENT'S OWN: clauses the source reads cannot tell from a guard.
  // -------------------------------------------------------------------------
  {
    n: 'X1',
    rule: 'hostile',
    name: 'the server-name check inverted (the refusal is still written)',
    why: 'M1 reads that the refusal is there; only a handshake for another name tells whether it fires.',
    file: LISTENER,
    from: '    if (tlsSocket.servername !== host.name) {',
    to: '    if (tlsSocket.servername === `${host.name}.`) {',
    needs: ['gate', 'hostile']
  },
  {
    n: 'X2',
    rule: 'hostile',
    name: 'the Host check inverted',
    why: 'a request addressed to somebody else is not this door’s.',
    file: LISTENER,
    from: "    if (req.headers.host !== `${host.name}:${String(host.port)}`) return refuseRequest(res, 'host');",
    to: "    if (req.headers.host === 'nobody.invalid') return refuseRequest(res, 'host');",
    needs: ['gate', 'hostile']
  },
  // -------------------------------------------------------------------------
  // PHASE 333.1, a stranger's first run (build/p3331/SPEC.md §6.1), numbered
  // as the SPEC numbers them. A return reads Tailscale with no press, and on
  // confirmed fields forks the door and spawns the Funnel child, so every
  // clause of its predicate is one line between a focus and a process.
  // -------------------------------------------------------------------------
  {
    n: 'SU01',
    rule: 'SU1',
    name: 'the return re-checks shields-up',
    why: 'only a spawn of the Funnel child can see shields-up, so a return there forks the door process and spawns the child on every focus (§Attack F4).',
    file: IPC,
    from: "const RETURN_READ_WORDS: ReadonlySet<PocketFunnelRefusal> = new Set(['no-tailscale', 'not-running', 'signed-out']);",
    to: "const RETURN_READ_WORDS: ReadonlySet<PocketFunnelRefusal> = new Set(['no-tailscale', 'not-running', 'signed-out', 'shields-up']);",
    needs: ['gate']
  },
  {
    n: 'SU02',
    rule: 'SU1',
    name: 'pressedOnThisRun dropped from rechecks()',
    why: 'a door nobody has allowed is read on a return only in the run whose press started the setup; without it a planted program at a pinned path runs because a window came forward on a later day (D8).',
    file: IPC,
    from: "    return pocketConfirmStatus(this.fields()).state === 'confirmed' || this.pressedOnThisRun; // (h)",
    to: "    return pocketConfirmStatus(this.fields()).state === 'confirmed'; // (h)",
    needs: ['gate']
  },
  {
    n: 'SU02b',
    rule: 'SU1',
    name: 'pressedOnThisRun dropped from the job’s unconfirmed branch',
    why: 'the job asks it again because a press that cleared it can land while the return waits its turn (D8, D9).',
    file: IPC,
    from: '        } else if (this.pressedOnThisRun) {\n          await this.readOnReturn(press);',
    to: '        } else {\n          await this.readOnReturn(press);',
    needs: ['gate']
  },
  {
    n: 'SU03',
    rule: 'SU1',
    name: 'the return counts itself as a press',
    why: 'a return is not a press: counted as one it supersedes the start a person’s press is running, and a focus ends an approval wait.',
    file: IPC,
    from: '    const press = this.lastPress.press; // never this.pressed(): a return is not a press',
    to: '    const press = this.pressed(); // never this.pressed(): a return is not a press',
    needs: ['gate']
  },
  {
    n: 'SU04',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the funnel-idle clause (d) dropped',
    why: 'in recoverNow’s window between its timer and its opening += 1 the opening is 0 and the funnel restarting; only (d) refuses a return there, and the driven owner reads one read where it reads none on a restart whose read answers signed-out.',
    file: IPC,
    from: "    if (this.funnelState !== 'idle') return false; // (d)\n",
    to: '',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04a',
    rule: 'SU1',
    name: 'the switch clause (a) dropped',
    why: 'a return with the switch off reads Tailscale, which no press asked for.',
    file: IPC,
    from: '    if (this.readStore()?.enabled !== true || this.switchedOffThisRun) return false; // (a) the switch, as the person last left it\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04b',
    rule: 'SU1',
    name: 'the published clause (b) dropped',
    why: 'a return while published starts a second start, which refuses port-taken against its own child (r2 M9).',
    file: IPC,
    from: '    if (this.published()) return false; // (b)\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04c',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the opening clause (c) dropped',
    why: 'a second return while the first is queued is queued too, and the driven owner reads two jobs where it reads one.',
    file: IPC,
    from: '    if (this.opening !== held) return false; // (c)\n',
    to: '',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04d',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the restart clause (e) dropped',
    why: 'a confirm’s start() cancels no restart, so a return while one is armed and the funnel idle reads Tailscale beside it; the driven owner reads one read where it reads none.',
    file: IPC,
    from: '    if (this.restartCancel !== null) return false; // (e)\n',
    to: '',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04e',
    rule: 'SU1',
    name: 'the quit clause (f) dropped',
    why: 'a return during the quit forks a door process the quit is ending.',
    file: IPC,
    from: '    if (pocketShutdownStarted() || funnelShutdownStarted()) return false; // (f)\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04f',
    rule: 'SU1',
    name: 'returnForked dropped from rechecks()',
    why: 'a start that refuses again with Funnel’s capabilities present forks and spawns on every focus (§Attack F5); probe:p3331 A10 reads it red.',
    file: IPC,
    from: '    if (this.returnForked) return false; // (i)\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04g',
    rule: 'SU1',
    name: 'the return’s one fork no longer marked',
    why: 'D8b’s bound is that one line: without it every focus after a refused return-started start forks and spawns again.',
    file: IPC,
    from: '    if (options.returned === true) this.returnForked = true;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04h',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'returnMayRun no longer compares the program with the one allowed',
    why: 'a Tailscale that appeared at ANOTHER pinned path is run by a press and never by a focus (§Attack F6); the driven owner reads two runs of it.',
    file: IPC,
    from: 'program.path === this.fields().funnelProgram',
    to: 'program.path.length > 0',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04i',
    rule: 'SU1',
    name: 'returnMayRun dropped from inside the job',
    why: 'a program swapped in while the return waited its turn runs on a focus (D7b, D9).',
    file: IPC,
    from: '        if (!this.returnMayRun(funnelProgramOf(this.funnel.resolve()))) return;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU04j',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the person’s own off press dropped from clause (a)',
    why: 'r2 §Attack F18: an off whose save fails leaves the held store saying on, and once Tailscale runs one focus forks the door and spawns Funnel against his off; the driven owner reads one fork and one spawn where it reads none.',
    file: IPC,
    from: 'if (this.readStore()?.enabled !== true || this.switchedOffThisRun) return false;',
    to: 'if (this.readStore()?.enabled !== true) return false;',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04k',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the job no longer asks rechecks(1)',
    why: 'r2 §Attack F19: a return queued behind a restart whose timer just fired runs a second start while published, which refuses port-taken against its own child while the child and the door answer.',
    file: IPC,
    from: '        if (!this.rechecks(1)) return;\n',
    to: '',
    needs: ['gate', 'return']
  },
  {
    n: 'SU04l',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'the job asks rechecks() rather than rechecks(1)',
    why: 'inside its own job the return holds one opening, so held must be 1; asked as 0 every return refuses itself and the driven owner reads zero reads where it reads one.',
    file: IPC,
    from: '        if (!this.rechecks(1)) return;',
    to: '        if (!this.rechecks()) return;',
    needs: ['gate', 'return']
  },
  {
    n: 'SU05',
    rule: 'SU1',
    name: 'the return no longer stops after not-approved while approval is asked',
    why: 'a return before the admin approves forks the door process and spawns the Funnel child on every focus (D9).',
    file: IPC,
    from: "    if (options.returned === true && this.startRefusalWord === 'not-approved' && read.asksApproval) {\n      this.setFunnel('idle');\n      return 'stopped';\n    }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU06',
    rule: 'SU1',
    name: 'a return writes a stored public port',
    why: 'a return never moves a stored port: a phone may have been told it, and only a person’s switch chooses again.',
    file: IPC,
    from: "    } else if (held.has(store.publicPort)) {\n      this.readRefusal = 'port-taken';",
    to: "    } else if (held.has(store.publicPort)) {\n      this.writeStore({ ...store, publicPort: 10000 });\n      this.readRefusal = 'port-taken';",
    needs: ['gate']
  },
  {
    n: 'SU06b',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'a held port a return found kept as a start’s sentence',
    why: '§Attack F3: confirmable stays true, the sheet draws the lines and Allow over the held port, and Allow then refuses port-taken at the start, two presses worse than today.',
    file: IPC,
    from: "      this.readRefusal = 'port-taken';",
    to: "      this.startRefusal = pocketFunnelSentence('port-taken', store.publicPort);\n      this.startRefusalWord = 'port-taken';",
    needs: ['gate', 'return']
  },
  {
    n: 'SU07',
    rule: 'SU2',
    name: 'a timer that asks for a recheck',
    why: 'a return is the window coming back and nothing else; a timer that reads Tailscale is a poll.',
    file: PHONE_SECTION,
    from: '    if (document.hasFocus()) void api.recheck().then(adopt).catch(() => undefined);',
    to: '    if (document.hasFocus()) void api.recheck().then(adopt).catch(() => undefined);\n    const poll = setInterval(() => {\n      void api.recheck().then(adopt).catch(() => undefined);\n    }, 5000);\n    void poll;',
    needs: ['gate']
  },
  {
    n: 'SU08',
    rule: 'SU2',
    name: 'a focus listener of the sheet’s own beside onWindowLooked',
    why: 'one bus hears every return; a second listener reads twice per focus.',
    file: PHONE_SECTION,
    from: '    if (document.hasFocus()) void api.recheck().then(adopt).catch(() => undefined);',
    to: "    if (document.hasFocus()) void api.recheck().then(adopt).catch(() => undefined);\n    window.addEventListener('focus', () => {\n      void api.recheck().then(adopt).catch(() => undefined);\n    });",
    needs: ['gate']
  },
  {
    n: 'SU09',
    rule: 'SU1',
    name: 'status() runs a return',
    why: 'every push would then read Tailscale, which is a poll with no timer.',
    file: IPC,
    from: '    const resolution = this.funnel.resolve();\n    const fields = this.fields();',
    to: '    const resolution = this.funnel.resolve();\n    if (this.opening < 0) this.recheck();\n    const fields = this.fields();',
    needs: ['gate']
  },
  {
    n: 'SU10',
    rule: 'SU3',
    name: 'Get Tailscale opens what the renderer sent',
    why: 'nothing takes a URL from the renderer: the one page is TAILSCALE_DOWNLOAD_PAGE, compiled.',
    file: IPC,
    from: '          await seam.openExternal(TAILSCALE_DOWNLOAD_PAGE);',
    to: '          await seam.openExternal(String(input));',
    needs: ['gate']
  },
  {
    n: 'SU11',
    rule: 'SU3',
    name: 'Open Tailscale listed under a development override',
    why: 'under the override a probe’s run would list, and a regression press, his real Tailscale (D11, D35).',
    file: IPC,
    from: "      !resolution.overrideSet &&\n      resolution.resolution.source === 'pinned' &&",
    to: "      resolution.resolution.source === 'pinned' &&",
    needs: ['gate']
  },
  {
    n: 'SU12',
    rule: 'SU3',
    name: 'Open Tailscale hands openPath the command line program',
    why: 'the press opens the app bundle; LaunchServices handed the program inside it runs a binary as a document.',
    file: IPC,
    from: 'seam.openPath(TAILSCALE_APP_BUNDLE)',
    to: 'seam.openPath(TAILSCALE_APP_PROGRAM)',
    needs: ['gate']
  },
  {
    n: 'SU13',
    rule: 'SU3',
    name: 'Copy link writes without asking approvalOpens again',
    why: 'a link Tortie refuses to open, handed to a person to send to someone (§Attack F9).',
    file: IPC,
    from: '          if (link === null || !approvalOpens(link)) return false;',
    to: '          if (link === null) return false;',
    needs: ['gate']
  },
  {
    n: 'SU14',
    rule: 'SU3',
    name: 'the harness no longer refuses a setup press',
    why: 'a probe or a smoke that reached the press would open his browser or his Tailscale, or write his clipboard (D12, D35).',
    file: IPC,
    from: '    if (isHarnessLaunch(process.env)) return false;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU15',
    rule: 'SU4',
    name: 'status() reads Tailscale',
    why: 'a status is a stat and the fields already held; one that runs Tailscale runs it on every push.',
    file: IPC,
    from: '    const resolution = this.funnel.resolve();\n    const fields = this.fields();',
    to: '    const resolution = this.funnel.resolve();\n    void readTailnet(this.funnel);\n    const fields = this.fields();',
    needs: ['gate']
  },
  {
    n: 'SU16',
    rule: 'SU4',
    name: 'step 1 says ready from the stored facts',
    why: 'a tailnet an earlier run wrote is no proof Tailscale runs now (D2, the attack).',
    file: IPC,
    from: "    if (this.read !== null && this.readRefusal === null) return 'ready';",
    to: "    if (this.readStore()?.tailnetFacts != null) return 'ready';\n    if (this.read !== null && this.readRefusal === null) return 'ready';",
    needs: ['gate']
  },
  {
    n: 'SU17',
    rule: 'SU5',
    name: 'the account hashed',
    why: 'a hashed field that moves asks every paired phone to Allow again, and this phase moves none (D30).',
    file: PAIRING,
    from: '  funnelProgram: (v) => v,\n  tailnet: (v) => v,',
    to: '  funnelProgram: (v) => v,\n  account: (v) => v,\n  tailnet: (v) => v,',
    needs: ['gate']
  },
  {
    n: 'SU18',
    rule: 'SU5',
    name: 'the account in a log line',
    why: 'who is signed in to Tailscale on this Mac is drawn in his Settings window and written nowhere (D4).',
    file: IPC,
    from: '    this.readRefusal = null;\n    this.read = read;',
    to: "    this.readRefusal = null;\n    this.read = read;\n    pocketLog.info(`Tailscale answered for ${read.account ?? 'nobody'}`);",
    needs: ['gate']
  },
  {
    // PHASE 333.12.1 RE-PURPOSED THIS ARM (build/p333121/SPEC.md §6.2): his
    // ruling of 2026-10-15 put the warning behind Details, so the break is
    // now the warning moved OUT of it, in front of the face.
    n: 'SU19',
    rule: 'SU6',
    alsoRed: ['steps'],
    name: 'the confirm warning moved out of Details, in front of the face',
    why: 'his ruling of 2026-10-15: the face says each fact once in a few short rows and both warnings sit behind Details, whole, so a warning on the face is the paragraph he asked to take off it (D10).',
    file: PHONE_SECTION,
    from: /(\n[ \t]*)(<div className="phone-confirm-head">)([\s\S]*?)\n[ \t]*<p className="set-config-warning">\{POCKET_CONFIRM_WARNING\}<\/p>/,
    to: (_m, nl, head, mid) => `${nl}<p className="set-config-warning">{POCKET_CONFIRM_WARNING}</p>${nl}${head}${mid}`,
    needs: ['gate', 'steps']
  },
  {
    // PHASE 333.12.1 RE-PURPOSED THIS ARM, as SU19.
    n: 'SU20',
    rule: 'SU6',
    alsoRed: ['steps'],
    name: 'the door’s honesty sentence moved out of Details, in front of the face',
    why: 'the honesty sentence is Details’ since his ruling of 2026-10-15, and probe:p317 W1, probe:p318 R0 and probe:p337 S0 read it in the block’s textContent; on the face it is the paragraph he asked to take off it (D10, D14).',
    file: PHONE_SECTION,
    from: /(\n[ \t]*)(<div className="phone-confirm-head">)([\s\S]*?)\n[ \t]*<p className="set-config-warning">\{pocketDoorHonesty\(status\.routesOffered\)\}<\/p>/,
    to: (_m, nl, head, mid) => `${nl}<p className="set-config-warning">{pocketDoorHonesty(status.routesOffered)}</p>${nl}${head}${mid}`,
    needs: ['gate', 'steps']
  },
  {
    // RE-POINTED BY PHASE 378.2 (build/p3782/SPEC.md D15): the one confirm
    // call moved, verbatim, out of the connected section into the module-level
    // confirmDoorRead, which the Phone page and the connection both call, so
    // its line is indented four spaces where it was eight. Same intent, same
    // rule.
    n: 'SU21',
    rule: 'SU6',
    name: 'the lines sliced before they are handed back',
    why: 'the lines a person read are the lines main hashes; a sheet that hands back fewer agrees to something nobody read.',
    file: PHONE_SECTION,
    from: '    linesRead: current.confirmLines,',
    to: '    linesRead: current.confirmLines.slice(0, 3),',
    needs: ['gate']
  },
  {
    n: 'SU22',
    rule: 'SU7',
    name: 'the switch asks for the code with a phone paired',
    why: 'his paired Mac is never handed a code it did not ask for (D17).',
    file: PHONE_SECTION,
    from: "else if (status !== null && status.phones.length === 0) setPairAfterAllow('pressed');",
    to: "else if (status !== null) setPairAfterAllow('pressed');",
    needs: ['gate']
  },
  {
    n: 'SU22b',
    rule: 'SU7',
    name: 'Try again asks for the code whatever is paired',
    why: 'r2 §Attack F27: with no phones.length check a paired Mac’s Try again shows a code, and a status not loaded yet reads as "no phones".',
    file: PHONE_SECTION,
    from: "        if (status !== null && status.phones.length === 0) setPairAfterAllow('pressed');",
    to: "        setPairAfterAllow('pressed');",
    needs: ['gate']
  },
  {
    n: 'SU22c',
    rule: 'SU7',
    name: 'Try again no longer carries the wish',
    why: '§Attack F11: a first setup that met shields-up, busy, failed or a port still needed Pair after the fix.',
    file: PHONE_SECTION,
    from: "        if (status !== null && status.phones.length === 0) setPairAfterAllow('pressed');\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU23',
    rule: 'SU8',
    name: 'a return’s read drops the admin link',
    why: 'a return before the admin approves keeps Copy link, so the non-admin is not handed a dead end again (D6, the entry’s attack).',
    file: IPC,
    from: /(  private async readOnReturn\([^)]*\)[^{]*\{\n)/,
    to: (_m, head) => `${head}    this.adminLink = null;\n`,
    needs: ['gate']
  },
  {
    n: 'SU23b',
    rule: 'SU8',
    name: 'a non-opening URL kept as text',
    why: '§Attack F9: an address Tortie refuses to open, drawn beside an instruction to send it to someone.',
    file: IPC,
    from: '          this.adminLink = urlSeen;\n        }',
    to: "          this.adminLink = urlSeen;\n        } else if (started.reason === 'not-approved' && urlSeen !== null) {\n          this.adminText = urlSeen;\n        }",
    needs: ['gate']
  },
  {
    n: 'SU24',
    rule: 'SU9',
    name: '"TestFlight" in a sheet word',
    why: 'research 140 §10 and his answer (3): never beta or TestFlight on either side.',
    file: PHONE_SECTION,
    from: "export const GET_PHONE_APP = 'Get it at tortie.sh/iphone.';",
    to: "export const GET_PHONE_APP = 'Get it on TestFlight.';",
    needs: ['gate']
  },
  {
    n: 'SU25',
    rule: 'B1',
    name: 'the registrar drops pocket:setupAction while the contract and the bridge keep it',
    why: 'fifteen channels in three places: the missing one is a setup button that throws.',
    file: IPC,
    from: "  handle(ipc, 'pocket:setupAction', (_event, action) => host.setupAction(action));\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'SU26',
    rule: 'Q1',
    name: 'the return reads outside the queue',
    why: 'a read beside another press is the race his ruling of 2026-09-23 ended; readOnReturn runs inside the return’s queued job.',
    file: IPC,
    from: '    const press = this.lastPress.press; // never this.pressed(): a return is not a press\n    this.opening += 1;',
    to: '    const press = this.lastPress.press; // never this.pressed(): a return is not a press\n    void this.readOnReturn(press);\n    this.opening += 1;',
    needs: ['gate']
  },
  {
    n: 'SU27',
    rule: 'D6',
    name: 'the step composer decides from nameCheck',
    why: 'r2 §Attack F25: the name block is the pair card’s, and a composer that decides a face from the name check is a second spelling of pairable.',
    file: STEPS,
    from: /(export function checklistOf\([^)]*\)[^{]*\{\n)/,
    to: (_m, head) => `${head}  if (status !== null && status.nameCheck === 'unreadable') return [];\n`,
    needs: ['gate']
  },
  {
    n: 'SU28',
    rule: 'SU3',
    name: 'the setup seam reads Electron’s shell and clipboard at module load',
    why: 'r2 §Attack F23: three test files outside this phase import the host under an electron mock with no shell or clipboard, and vitest throws on the first read of a member a mock lacks.',
    file: IPC,
    from: /const electronSetupSeam: PocketSetupSeam = \{[\s\S]*?\n\};/,
    to: 'const electronSetupSeam: PocketSetupSeam = {\n  openExternal: shell.openExternal,\n  openPath: shell.openPath,\n  writeClipboard: clipboard.writeText\n};',
    needs: ['gate']
  },
  {
    n: 'SU29',
    rule: 'SU1',
    name: 'the off press’s two new statements moved between this.pressed(); and let saved = true;',
    why: 'D8 places them after let saved = true;: between the two lines they split what L5e reads together, which turns that arm red by its anchor alone (r2 §Attack F26).',
    file: IPC,
    from: /( {6}this\.pressed\(\);\n)( {6}let saved = true;\n)((?: {6}\/\/[^\n]*\n)*)( {6}this\.pressedOnThisRun = false;\n {6}this\.switchedOffThisRun = true;\n)/,
    to: (_m, pressed, saved, comment, moved) => `${pressed}${comment}${moved}${saved}`,
    needs: ['gate']
  },
  // The gates builder's own round: parts of SU1 and SU8 the SPEC's list left unproven.
  {
    n: 'SU30',
    rule: 'SU1',
    name: 'the return no longer asks rechecks() before it queues',
    why: 'a return that queues first and asks later holds an opening for every focus, and the job’s own rechecks(1) then refuses every one of them (D7, D10).',
    file: IPC,
    from: "  recheck(): PocketStatus {\n    if (!this.rechecks()) return this.status();\n",
    to: '  recheck(): PocketStatus {\n',
    needs: ['gate']
  },
  {
    n: 'SU31',
    rule: 'SU1',
    name: 'the return’s opening given back only when its job throws',
    why: 'an opening a return never gives back refuses every later return and press through clause (c) for the rest of the run (D7).',
    file: IPC,
    from: "          await this.readOnReturn(press);\n        }\n      } finally {\n        this.opening -= 1;\n        this.changed();\n      }",
    to: "          await this.readOnReturn(press);\n        }\n      } catch {\n        this.opening -= 1;\n        this.changed();\n      }",
    needs: ['gate']
  },
  {
    n: 'SU32',
    rule: 'SU1',
    name: 'Allow no longer clears returnForked',
    why: 'an agreement recorded is a new start’s to make: a return after Allow whose fork mark the last press left set never forks the door the person just allowed (D8b, D6).',
    file: IPC,
    from: "    if (record !== null) {\n      this.returnForked = false;\n      this.adminLink = null;\n    }",
    to: "    if (record !== null) {\n      this.adminLink = null;\n    }",
    needs: ['gate']
  },
  {
    n: 'SU33',
    rule: 'SU1',
    name: 'the fork mark moved to the statement immediately before the fork',
    why: 'L5 reads the last-press check as the statement before startPocketDoor; the mark between them splits what L5 reads together, so D8b’s mark sits after the port check and before the state move (§Attack F26).',
    file: IPC,
    from: "    if (options.returned === true) this.returnForked = true;\n    // 7, 8. The door process listens on 127.0.0.1:0.\n    this.setFunnel('starting');\n    if (this.superseded(press)) {\n      this.setFunnel('idle');\n      return 'stopped';\n    }\n    const door = await startPocketDoor({",
    to: "    // 7, 8. The door process listens on 127.0.0.1:0.\n    this.setFunnel('starting');\n    if (this.superseded(press)) {\n      this.setFunnel('idle');\n      return 'stopped';\n    }\n    if (options.returned === true) this.returnForked = true;\n    const door = await startPocketDoor({",
    needs: ['gate']
  },
  {
    n: 'SU34',
    rule: 'SU1',
    name: 'the on press handing openNow a return’s options',
    why: 'the one-fork-a-press mark is the return’s alone; a press that sets it leaves the next return refused by (i) before it reads anything (D8b).',
    file: IPC,
    from: "        if (pocketConfirmStatus(this.fields()).state === 'confirmed') {\n          const outcome = await this.openNow(press);\n          if (outcome !== 'published') this.setFunnel('idle');\n",
    to: "        if (pocketConfirmStatus(this.fields()).state === 'confirmed') {\n          const outcome = await this.openNow(press, 'start', { returned: true });\n          if (outcome !== 'published') this.setFunnel('idle');\n",
    needs: ['gate']
  },
  {
    n: 'SU35',
    rule: 'SU1',
    name: 'returnMayRun no longer asks that the stat found a program',
    why: 'a return may run only a program the stat finds; without .ok a return on unconfirmed fields reads a Tailscale that is not there and draws its refusal as a read’s (D7b).',
    file: IPC,
    from: "    return (\n      program.ok &&\n      (pocketConfirmStatus(this.fields()).state !== 'confirmed' || program.path === this.fields().funnelProgram)\n    );",
    to: "    return pocketConfirmStatus(this.fields()).state !== 'confirmed' || program.path === this.fields().funnelProgram;",
    needs: ['gate']
  },
  {
    n: 'SU36',
    rule: 'SU8',
    name: 'the admin link kept without approvalOpens',
    why: 'only a link Tortie would open is kept; one that fails approvalOpens is drawn beside “ask your admin” as an address to send, which is the dead end D6 and §Attack F9 refuse.',
    file: IPC,
    from: "        if (started.reason === 'not-approved' && urlSeen !== null && approvalOpens(urlSeen)) {\n          this.adminLink = urlSeen;\n        }",
    to: "        if (started.reason === 'not-approved' && urlSeen !== null) {\n          this.adminLink = urlSeen;\n        }",
    needs: ['gate']
  },
  // The fix round: three driven owners, one per finding.
  {
    n: 'SU37',
    rule: 'setup',
    name: 'statMissing dropped from tailscaleNow’s switch-on arm',
    why: 'with the switch on, after a read that answered, a Tailscale that has since been deleted would still show step 1 done while setupActions lists Get Tailscale; the stat, not the last read, decides (the verifier’s M16).',
    file: IPC,
    from: "    if (statMissing || this.readRefusal === 'no-tailscale') return 'missing';\n",
    to: "    if (this.readRefusal === 'no-tailscale') return 'missing';\n",
    needs: ['setup']
  },
  {
    n: 'SU38',
    rule: 'funnel',
    name: 'line and paragraph separators drawn in the account',
    why: '200 of U+2028 turned step 1 into three lines in the verifier’s hostile LoginName set; the bound refuses what the row cannot draw (D4, finding 6).',
    file: FUNNEL,
    from: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Zl}\\\\p{Zp}\\\\p{Cs}\\\\p{Co}\\\\p{Cn}]|\\\\p{M}{${String(ACCOUNT_MARK_RUN_MAX + 1)},}`,",
    to: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Cs}\\\\p{Co}\\\\p{Cn}]|\\\\p{M}{${String(ACCOUNT_MARK_RUN_MAX + 1)},}`,",
    needs: ['funnel']
  },
  {
    n: 'SU38b',
    rule: 'funnel',
    name: 'a lone surrogate, a private-use or an unassigned code point drawn in the account',
    why: 'a half of a surrogate pair and a private-use glyph are drawn as nothing a person can read, and an unassigned one as whatever the font has (D4, finding 6).',
    file: FUNNEL,
    from: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Zl}\\\\p{Zp}\\\\p{Cs}\\\\p{Co}\\\\p{Cn}]|\\\\p{M}{${String(ACCOUNT_MARK_RUN_MAX + 1)},}`,",
    to: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Zl}\\\\p{Zp}]|\\\\p{M}{${String(ACCOUNT_MARK_RUN_MAX + 1)},}`,",
    needs: ['funnel']
  },
  {
    n: 'SU38c',
    rule: 'funnel',
    name: 'a tower of combining marks drawn in the account',
    why: '250 stacked combining marks on one letter draw over the rows above and below; a real name’s few on one letter are kept (D4, finding 6).',
    file: FUNNEL,
    from: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Zl}\\\\p{Zp}\\\\p{Cs}\\\\p{Co}\\\\p{Cn}]|\\\\p{M}{${String(ACCOUNT_MARK_RUN_MAX + 1)},}`,",
    to: "  `[\\\\p{Cc}\\\\p{Cf}\\\\p{Zl}\\\\p{Zp}\\\\p{Cs}\\\\p{Co}\\\\p{Cn}]`,",
    needs: ['funnel']
  },
  {
    n: 'SU39',
    rule: 'steps',
    name: '“then come back” drawn while no return would check',
    why: 'while a restart is armed it is the restart, not a return, that publishes the door again; a line that promises a return there promises what the return does not do (finding 4, D7 (e)).',
    file: STEPS,
    from: "  return status.rechecks || (status.state === 'opening' && status.funnel.state !== 'restarting');\n",
    to: '  return true;\n',
    needs: ['steps']
  },
  {
    n: 'SU39b',
    rule: 'steps',
    name: 'step 1’s whole line no longer its hover',
    why: 'the state is one line cut with an ellipsis, so the account and tailnet past the cut are read nowhere but the hover (finding 6).',
    file: STEPS,
    from: "      : { state: line, stateKey: 'ready', hover: line, body: [] };\n",
    to: "      : { state: line, stateKey: 'ready', body: [] };\n",
    needs: ['steps']
  },
  // The reverify (2026-10-08): its V1 dropped this clause and every rule and
  // every vitest file stayed green. SU1 now reads it, and the driven owner is
  // p3331-return.test.ts's "an off press while its read is out".
  {
    n: 'SU40',
    rule: 'SU1',
    alsoRed: ['return'],
    name: 'readOnReturn’s own last-press check dropped after its read',
    why: 'a person’s off that arrives while a return’s read is out must win; without the check the read lands after the off and writes the public port it chose into a door the person just turned off (D8).',
    file: IPC,
    from: '  private async readOnReturn(press: SwitchPress): Promise<void> {\n    const read = await this.sweepAndRead();\n    if (read === null || this.superseded(press)) {\n',
    to: '  private async readOnReturn(press: SwitchPress): Promise<void> {\n    const read = await this.sweepAndRead();\n    if (read === null) {\n',
    needs: ['gate', 'return']
  },
  // The reverify (2026-10-08), its minor finding: Copy link wrote the text the
  // program printed, and `https://login.tailscale.com\@evil.example/f/funnel`
  // is login.tailscale.com to new URL and evil.example to an RFC 3986 parser.
  // SU3 reads the spelling, and setup.test and funnel.test drive it.
  {
    n: 'SU41',
    rule: 'SU3',
    alsoRed: ['setup'],
    name: 'Copy link writes the text the program printed',
    why: 'a second person pastes the link into whatever reads it, and a backslash names login.tailscale.com to one parser and another host to the next; the link is written as new URL spells it (the 333.1 reverify).',
    file: IPC,
    from: '          const copied = approvalCopyText(link);\n          if (copied === null) return false;\n          seam.writeClipboard(copied);\n',
    to: '          seam.writeClipboard(link);\n',
    needs: ['gate', 'setup']
  },
  {
    n: 'SU41b',
    rule: 'SU3',
    alsoRed: ['funnel', 'setup'],
    name: 'approvalCopyText answers the printed text',
    why: 'the one spelling Copy link writes would be the program’s own, which two parsers can read as two hosts (the 333.1 reverify).',
    file: FUNNEL,
    from: '  const href = new URL(text).href;\n  return href.startsWith(`https://${FUNNEL_APPROVAL_HOST}/`) ? href : null;\n',
    to: '  return text;\n',
    needs: ['gate', 'funnel', 'setup']
  },
  {
    n: 'SU41c',
    rule: 'SU3',
    alsoRed: ['funnel'],
    name: 'approvalCopyText asks no approvalOpens',
    why: 'a link Tortie refuses to open (an explicit :443, which new URL drops) would be spelled for a person to send to someone (§Attack F9, the 333.1 reverify).',
    file: FUNNEL,
    from: '  if (text === null || !approvalOpens(text)) return null;\n  const href = new URL(text).href;\n',
    to: '  if (text === null) return null;\n  const href = new URL(text).href;\n',
    needs: ['gate', 'funnel']
  },
  // -------------------------------------------------------------------------
  // PHASE 333.12, an update keeps the door open (build/p33312/SPEC.md §6.4):
  // at least one arm per AR rule, two or more for AR1, AR5, AR8 and AR9, one
  // for SU6's widened clause and one for Y2's fourth ask. The arms whose
  // clause only a driven owner shows also redden `allowed` or `served`.
  // -------------------------------------------------------------------------
  {
    n: 'AR1a',
    rule: 'AR1',
    alsoRed: ['allowed'],
    name: 'allowedRoutesOf accepts an id outside the route ledger',
    why: 'a stored id no build ever shipped is a route nobody can read the meaning of, and the list would hash to a set nobody confirmed (D2).',
    file: ALLOWED_ROUTES,
    from: '    if (!POCKET_LEDGER_IDS.has(id)) return null;\n',
    to: '',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR1b',
    rule: 'AR1',
    name: 'readPocketStore reads the stored list as it is, not through allowedRoutesOf',
    why: 'a list read partly, or a list an agent planted with an extra id, would be the routes the door hashes and serves (D1, D2; CLAUDE.md "an invalid row is dropped whole").',
    file: PAIRING,
    from: '        allowedRoutes: allowedRoutesOf((parsed as { allowedRoutes?: unknown }).allowedRoutes)',
    to: '        allowedRoutes: (parsed as { allowedRoutes?: readonly string[] }).allowedRoutes ?? null',
    needs: ['gate']
  },
  {
    n: 'AR1c',
    rule: 'AR1',
    name: 'allowedRoutesOf no longer requires every legacy id',
    why: 'a stored list without keys would read whole and quietly narrow, or with a different id swapped in widen, what a launch-era agreement allowed (D2).',
    file: ALLOWED_ROUTES,
    from: '  for (const id of LEGACY_ALLOWED_ROUTES) {\n    if (!seen.has(id)) return null;\n  }\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'AR1d',
    rule: 'AR1',
    name: 'a shared type carries allowedRoutes',
    why: 'the allowed set leaves main only as the served list; a renderer that held it could spell a predicate main owns (D6, §Attack A14).',
    file: SHARED,
    from: 'routesWaiting: readonly PocketRouteId[];',
    to: 'routesWaiting: readonly PocketRouteId[];\n  allowedRoutes: readonly string[];',
    needs: ['gate']
  },
  {
    n: 'AR2a',
    rule: 'AR2',
    alsoRed: ['allowed'],
    name: 'fields() answers this build’s table again',
    why: 'THE OUTAGE THIS PHASE ENDS: the update that adds a route moves the hash, the door reads changed, and every paired phone and its alerts go dark until Allow (§3).',
    file: IPC,
    from: '      routes: allowedRoutesFor(store?.allowedRoutes ?? null),',
    to: '      routes: pocketRouteIds(),',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR2b',
    rule: 'AR2',
    name: 'allowedRoutesFor answers a route nobody allowed when nothing is stored',
    why: 'every 0.111.x store would hash over twelve routes, read changed, and switch every phone off (D1).',
    file: ALLOWED_ROUTES,
    from: '  return stored ?? LEGACY_ALLOWED_ROUTES;',
    to: "  return stored ?? [...LEGACY_ALLOWED_ROUTES, 'probe'];",
    needs: ['gate']
  },
  {
    n: 'AR3a',
    rule: 'AR3',
    name: 'LEGACY_ALLOWED_ROUTES without keys',
    why: 'the eleven a stranger allowed would no longer be the eleven the launch phone calls: every launch-era store would read as ten routes (D3).',
    file: SHARED,
    from: "  'end',\n  'keys',\n  'pair',",
    to: "  'end',\n  'pair',",
    needs: ['gate']
  },
  {
    n: 'AR4a',
    rule: 'AR4',
    name: 'a second writer of the allowed set, in the alerts switch',
    why: 'HIS ANSWER 10: only the Allow whose lines name a route allows it. A switch that writes the table into the store allows every waiting route with no lines read.',
    file: IPC,
    from: '    if (!this.writeStore({ ...store, pushAlerts: on })) return this.status();',
    to: '    if (!this.writeStore({ ...store, pushAlerts: on, allowedRoutes: [...pocketRouteIds()] })) return this.status();',
    needs: ['gate']
  },
  {
    n: 'AR4b',
    rule: 'AR4',
    name: 'confirmDoor writes the table rather than the proposal it recorded',
    why: 'the store would allow what this build has rather than what the person read; the record and the store would disagree on the next update (D9).',
    file: IPC,
    from: '      saved = store !== null && this.writeStore({ ...store, allowedRoutes: [...proposal.routes] });',
    to: '      saved = store !== null && this.writeStore({ ...store, allowedRoutes: [...pocketRouteIds()] });',
    needs: ['gate']
  },
  {
    n: 'AR4c',
    rule: 'AR4',
    alsoRed: ['allowed'],
    name: 'the allowed set written BEFORE the record',
    why: 'record first, store second is the safe direction: a record write that then fails would leave a store wider than any record (D9, §Attack A6).',
    file: IPC,
    from: '    const record = confirmPocketDoor(proposal, {',
    to: '    const early = this.readStore();\n    if (early !== null) this.writeStore({ ...early, allowedRoutes: [...proposal.routes] });\n    const record = confirmPocketDoor(proposal, {',
    needs: ['gate', 'allowed']
  },
  {
    // THE FIX ROUND (lens 1's K18): with this one conjunct dropped every gate
    // and every builder test stayed green.
    n: 'AR4d',
    rule: 'AR4',
    alsoRed: ['allowed'],
    name: 'the allowed set written even when the record could not be sealed',
    why: 'a record that failed would leave the store holding a route no record covers: main would serve it while the gate reads changed, the one state D21 says never happens (D9, D21; C6b).',
    file: IPC,
    from: '    if (\n      record !== null &&\n      (proposal.routes.length',
    to: '    if (\n      (proposal.routes.length',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR5a',
    rule: 'AR5',
    alsoRed: ['hostile', 'served'],
    name: 'the door process asks the served set only AFTER it has read the body',
    why: 'a waiting route would read up to its cap of a stranger’s bytes before it is refused, and answer oversized rather than as a route this Mac does not have (D7; hostile PR2).',
    file: LISTENER,
    from: /( {4}if \(!served\.has\(route\.id\)\) return refuseRequest\(res, 'route'\);\n)([\s\S]*?\n {4}if \(body === null\) return refuseRequest\(res, 'oversized'\);\n)/,
    to: (m, check, rest) => `${rest}${check}`,
    needs: ['gate', 'hostile', 'served']
  },
  {
    n: 'AR5b',
    rule: 'AR5',
    alsoRed: ['hostile', 'served'],
    name: 'main’s first ask of the served set removed',
    why: 'the door process’s copy can lag main’s: a waiting route would be verified, spend a nonce and be read by main (D8; hostile PR3).',
    file: SERVER,
    from: "    if (!deps.routeServed(request.route)) return refuse('route');\n",
    to: '',
    needs: ['gate', 'hostile', 'served']
  },
  {
    n: 'AR5c',
    rule: 'AR5',
    // PHASE 377 (the integrator): `hostile` left this arm's list. Refusal 7
    // now asks deviceServes right after the door's set, and for a phone that
    // is the door's set again, so the hostile client's PR6 drive still sees
    // nothing leave with this one ask removed. AR5, DS5 and the served vitest
    // read the line; AR5e below takes both asks out and the drive goes red.
    alsoRed: ['DS5', 'served'],
    name: 'refusal 7 stops asking the served set',
    why: 'an answer composed for a route no longer served would still leave (D8; hostile PR6).',
    file: SERVER,
    from: "    if (!deps.routeServed(route.id)) return refuse('route');\n",
    to: '',
    needs: ['gate', 'served']
  },
  {
    n: 'AR5e',
    rule: 'AR5',
    alsoRed: ['DS5', 'hostile', 'served'],
    name: 'refusal 7 stops asking the served set, of the door and of the device',
    why: 'PHASE 377 (the integrator): with both asks gone an answer composed for a route no longer served leaves, which the hostile client\'s PR6 drive must see (D8; build/p377/SPEC.md D8 (b)).',
    file: SERVER,
    from: "    if (!deps.routeServed(route.id)) return refuse('route');\n    if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');\n",
    to: '',
    needs: ['gate', 'hostile', 'served']
  },
  {
    n: 'AR5d',
    rule: 'AR5',
    alsoRed: ['served'],
    name: 'a start with no served set serves the whole table',
    why: 'THE ATTACK A13 SHAPE: an older or broken main that forgot the set would get a door that answers every route this build has, waiting ones too (D7).',
    file: WIRE,
    from: '  if (!Array.isArray(value) || value.length > POCKET_ROUTES.length) return null;',
    to: '  if (!Array.isArray(value)) return POCKET_ROUTES.map((r) => r.id);\n  if (value.length > POCKET_ROUTES.length) return null;',
    needs: ['gate', 'served']
  },
  {
    n: 'AR6a',
    rule: 'AR6',
    name: 'the served set reads the confirm record on every request',
    why: 'the record is sealed; reading it per request adds a keystore call to every read, and the allowed set only grows after its record, so the store’s set is never wider (D21, §Attack A5).',
    file: IPC,
    from: '    return servedRoutesOf(this.fields().routes, pocketRouteIds());',
    to: "    return servedRoutesOf(pocketConfirmStatus(this.fields()).state === 'never' ? [] : this.fields().routes, pocketRouteIds());",
    needs: ['gate']
  },
  {
    n: 'AR6b',
    rule: 'AR6',
    name: 'the door process is started with this build’s whole table',
    why: 'a route nobody allowed would answer from the door’s first request (D7).',
    file: IPC,
    from: '      routes: this.servedRoutes(),\n      ...(this.deps.door !== undefined ? { spawn: this.deps.door } : {})',
    to: '      routes: pocketRouteIds(),\n      ...(this.deps.door !== undefined ? { spawn: this.deps.door } : {})',
    needs: ['gate']
  },
  {
    n: 'AR6c',
    rule: 'AR6',
    name: 'openNow no longer hands the served set over once the door answered',
    why: 'an Allow pressed between the fork and the listen is posted nowhere, and the new route waits until the next restart (D22, §Attack A9).',
    file: IPC,
    from: '    // posted nowhere, so the served set is handed over once more now.\n    this.postRoutes();\n',
    to: '    // posted nowhere, so the served set is handed over once more now.\n',
    needs: ['gate']
  },
  {
    n: 'AR7a',
    rule: 'AR7',
    alsoRed: ['SU6'],
    name: 'the sheet draws the bare honesty constant',
    why: 'the sentence would never say what an allowed added route lets a phone do (D13).',
    file: PHONE_SECTION,
    from: '{pocketDoorHonesty(status.routesOffered)}',
    to: '{POCKET_DOOR_HONESTY}',
    needs: ['gate']
  },
  {
    n: 'AR7b',
    rule: 'AR7',
    name: 'the honesty sentence says a route’s clause whether or not it was allowed',
    why: 'the sheet would tell a person the door lets a phone do something it does not answer, or that waits for an Allow (D13).',
    file: SHARED,
    from: '    if (clause !== undefined && allowed.includes(id)) clauses.push(clause);',
    to: '    if (clause !== undefined) clauses.push(clause);',
    needs: ['gate']
  },
  {
    n: 'AR7c',
    rule: 'AR7',
    name: 'the added clauses are typed so a new route need not name one',
    why: 'a phase that adds a route could compile without saying what it lets a phone do (D13).',
    file: SHARED,
    // Phase 346 gave the record its first row (D3); the type is what is broken.
    from: 'const POCKET_HONESTY_ADDED: Readonly<Record<Exclude<PocketRouteId, LegacyAllowedRouteId>, string>> = Object.freeze({',
    to: 'const POCKET_HONESTY_ADDED: Readonly<Record<string, string>> = Object.freeze({',
    needs: ['gate']
  },
  {
    // THE FIX ROUND (lens 1's minor): the builders' composition.
    n: 'AR7d',
    rule: 'AR7',
    alsoRed: ['SU6', 'phone'],
    name: 'the honesty sentence beside Allow composed over the routes already answered',
    why: 'the warning beside Allow would leave out the very route that Allow grants, at a first setup and while a route waits, and say it only once nobody can read it beside the press (D13; the fix round).',
    file: PHONE_SECTION,
    from: '{pocketDoorHonesty(status.routesOffered)}',
    to: '{pocketDoorHonesty(status.routesAllowed)}',
    needs: ['gate', 'phone']
  },
  {
    n: 'AR8a',
    rule: 'AR8',
    alsoRed: ['allowed'],
    name: 'confirmDoor records this.fields() rather than the proposal',
    why: 'the lines a person read name the waiting route; recording the allowed set instead would answer allowed while the route still waits, or refuse every honest press (D9).',
    file: IPC,
    from: '    const record = confirmPocketDoor(proposal, {',
    to: '    const record = confirmPocketDoor(fields, {',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR8b',
    rule: 'AR8',
    alsoRed: ['allowed'],
    name: 'the pairing owner is handed the proposal',
    why: 'HIS ANSWER 10, "never": a pairing Allow would allow every waiting route without its lines being the ones a person read for it.',
    file: IPC,
    from: '      fieldsNow: () => this.fields(),',
    to: '      fieldsNow: () => this.proposal(this.fields(), pocketConfirmStatus(this.fields()).state),',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR8c',
    rule: 'AR8',
    name: 'the sheet’s alerts-off self-confirm put back',
    why: 'it confirms status().confirmLines, the PROPOSAL, so turning alerts off would allow a waiting route nobody pressed Allow for (D11, §Attack A1).',
    file: PHONE_SECTION,
    from: '          if (after !== null) adopt(after);\n',
    to: '          if (after !== null) adopt(after);\n          if (after !== null && !on) void confirmDoor(after);\n',
    needs: ['gate']
  },
  {
    n: 'AR8d',
    rule: 'AR8',
    name: 'narrowPocketDoor called from confirmDoor',
    why: 'the narrowing needs no person because it can only take away; called anywhere but the two presses that take away, it records with no lines read (D11b).',
    file: IPC,
    from: '    const proposal = this.proposal(fields, gate.state);\n',
    to: '    const proposal = this.proposal(fields, gate.state);\n    narrowPocketDoor(fields, proposal);\n',
    needs: ['gate']
  },
  {
    n: 'AR8e',
    rule: 'AR8',
    name: 'isPocketSubtraction admits a route added beside a phone gone',
    why: 'a Remove whose after-fields also named a new route would allow it with no Allow: a widening dressed as a subtraction (D11b; his answer 10).',
    file: PAIRING,
    from: '    return canonicalPocketText(less) === canonicalPocketText(after);',
    to: '    return canonicalPocketText({ ...less, routes: after.routes }) === canonicalPocketText(after);',
    needs: ['gate']
  },
  {
    n: 'AR8f',
    rule: 'AR8',
    name: 'narrowPocketDoor records whatever the record on file was over',
    why: 'a door that was not confirmed before the press would be confirmed after it (D11b).',
    file: PAIRING,
    from: '  if (row === undefined || row.hash !== pocketExecutionHash(before)) return null;',
    to: '  if (row === undefined) return null;',
    needs: ['gate']
  },
  {
    n: 'AR8g',
    rule: 'AR8',
    name: 'narrowPocketDoor stops asking whether the change is a subtraction',
    why: 'it would record ANY change with no person: a new public name, a new program, a new route (D11b).',
    file: PAIRING,
    from: '  if (!isPocketSubtraction(before, after)) return null;\n',
    to: '',
    needs: ['gate']
  },
  {
    // THE FIX ROUND (lens 1's K16): this one went green on conformance:pocket.
    n: 'AR8h',
    rule: 'AR8',
    alsoRed: ['allowed'],
    name: 'alerts off hands narrowPocketDoor the proposal rather than this.fields()',
    why: 'while a route waits the proposal is wider than the door, so the narrowing refuses and alerts off closes and restarts the door again, which is today’s restart (D11; C9).',
    file: IPC,
    from: '    if (!on && wasConfirmed) narrowPocketDoor(before, this.fields());',
    to: "    if (!on && wasConfirmed) narrowPocketDoor(before, this.proposal(this.fields(), 'confirmed'));",
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR8i',
    rule: 'AR8',
    alsoRed: ['allowed'],
    name: 'Remove hands narrowPocketDoor the proposal rather than this.fields()',
    why: 'HIS ANSWER 9: while a route waits, removing one phone would withdraw the agreement and switch the others off (D11c; C10).',
    file: IPC,
    // Re-anchored by Phase 378: Remove narrows while a phone, a Mac or an open
    // invite remains (build/p378/SPEC.md D17).
    from: '      wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;',
    to: "      wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.proposal(this.fields(), 'confirmed')) !== null;",
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR8j',
    rule: 'AR8',
    alsoRed: ['allowed'],
    name: 'alerts off reads the door it narrows from AFTER its store write',
    why: 'the before-fields would be the after-fields, the gate would read changed, nothing would narrow, and the door would close and restart as before this phase (D11; C9).',
    file: IPC,
    from: "    const before = this.fields();\n    const wasConfirmed = pocketConfirmStatus(before).state === 'confirmed';\n    if (!this.writeStore({ ...store, pushAlerts: on })) return this.status();\n",
    to: "    if (!this.writeStore({ ...store, pushAlerts: on })) return this.status();\n    const before = this.fields();\n    const wasConfirmed = pocketConfirmStatus(before).state === 'confirmed';\n",
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR9a',
    rule: 'AR9',
    name: 'a ledger cap that is not the door’s',
    why: 'an id’s row is its meaning; a cap written down that the door does not hold is a meaning nobody checked (D12).',
    file: LEDGER,
    from: 'bodyCap: 32768',
    to: 'bodyCap: 65536',
    needs: ['gate']
  },
  {
    n: 'AR9b',
    rule: 'AR9',
    name: 'a ledger value computed rather than written',
    why: 'a row that is computed can move with what it is computed from, which is exactly what the ledger exists to stop (D12).',
    file: LEDGER,
    from: 'bodyCap: 4096',
    to: 'bodyCap: 4 * 1024',
    needs: ['gate']
  },
  {
    n: 'AR9c',
    rule: 'AR9',
    name: 'a ledger clause that is not the Allow line’s',
    why: 'what the Allow line says a write lets a phone do IS part of its meaning (D12).',
    file: LEDGER,
    from: "clause: 'end a session'",
    to: "clause: 'end any session'",
    needs: ['gate']
  },
  {
    n: 'AR9d',
    rule: 'AR9',
    alsoRed: ['AR3'],
    name: 'a ledger path that is not the table’s',
    why: 'an allowed id would mean one path to the ledger and another to the door; a route that must change takes a new id (D12).',
    file: LEDGER,
    from: "path: '/v1/turns'",
    to: "path: '/v1/turnz'",
    needs: ['gate']
  },
  {
    n: 'AR10a',
    rule: 'AR10',
    name: 'Remove of the LAST phone narrows too',
    why: 'the door would stay published, confirmed, for nobody; today’s sheet and probe:p313 L1 read a Remove of the only phone as withdrawing the agreement (D11c, §13 Q1).',
    file: IPC,
    // Re-anchored by Phase 378: the guard holds an open invite too (D17).
    from: '      wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;',
    to: '      wasConfirmed && narrowPocketDoor(before, this.fields()) !== null;',
    needs: ['gate']
  },
  {
    n: 'AR10b',
    rule: 'AR10',
    alsoRed: ['allowed'],
    name: 'Remove withdraws the agreement whatever the narrowing did',
    why: 'HIS ANSWER 9: removing one phone would still switch every other phone off until Allow.',
    file: IPC,
    // Re-anchored by Phase 378: the forget now stands under nothing left as
    // well (D17); an unconditional forget beside it is the same break.
    from: '    if (!narrowed) {\n',
    to: '    forgetPocketDoor();\n    if (!narrowed) {\n',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR10c',
    rule: 'AR10',
    name: 'Remove narrows on any door on record, not only one confirmed before the press',
    why: 'a door that read changed before the Remove would be confirmed after it, with no person (D11c).',
    file: IPC,
    // Re-anchored by Phase 378 (D17), as AR10a.
    from: '      wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;',
    to: "      pocketConfirmStatus(before).state !== 'never' && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;",
    needs: ['gate']
  },
  {
    n: 'AR11a',
    rule: 'AR11',
    alsoRed: ['allowed'],
    name: 'the sheet’s lines are the allowed set’s, not the proposal’s',
    why: 'Allow would record lines that do not name the waiting route, so no press could ever allow it (D5).',
    file: IPC,
    from: '    const offered = describePocketDoor(proposal);',
    to: '    const offered = describePocketDoor(fields);',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR11b',
    rule: 'AR11',
    name: 'routes wait on a door with no agreement on record',
    why: 'a first setup would draw a confirm block for routes that are simply part of the first Allow (D6, J39).',
    file: IPC,
    from: "gate.state === 'confirmed' || gate.state === 'changed'",
    to: 'true',
    needs: ['gate']
  },
  {
    n: 'AR11c',
    rule: 'AR11',
    name: 'with no record the proposal is the allowed set and the build, not the build',
    why: 'a first Allow would agree to a legacy id this build no longer has (J39, D5).',
    file: ALLOWED_ROUTES,
    from: '  if (!onRecord) return Object.freeze([...build].sort());\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'AR11d',
    rule: 'AR11',
    name: 'routesWaiting optional in the contract',
    why: 'main answers both lists and the sheet spells neither; an optional list is one the sheet starts working out (D6, §Attack A14).',
    file: SHARED,
    from: 'routesWaiting: readonly PocketRouteId[];',
    to: 'routesWaiting?: readonly PocketRouteId[];',
    needs: ['gate']
  },
  {
    // THE FIX ROUND (lens 1's minor).
    n: 'AR11e',
    rule: 'AR11',
    alsoRed: ['allowed'],
    name: 'the routes the honesty sentence is composed over are the served set, not the proposal’s',
    why: 'the sentence beside Allow would leave out the route that Allow grants (D13; C3, C4).',
    file: IPC,
    // PHASE 333.12.1 RE-ANCHORED THIS ARM (build/p333121/SPEC.md §6.2): the
    // list is ONE const of status() since the face is composed over it, and
    // the answer carries it by shorthand; AR11 reads the const's initializer.
    from: '    const routesOffered = servedRoutesOf(proposal.routes, pocketRouteIds());',
    to: '    const routesOffered = this.servedRoutes();',
    needs: ['gate', 'allowed']
  },
  {
    n: 'AR12a',
    rule: 'AR12',
    name: 'a waiting route is drawn when the lines cannot be agreed to',
    why: 'confirmable is main’s answer that the lines name an address; a person is never asked to agree to lines that name nothing (D23).',
    file: STEPS,
    from: "  return status.state === 'listening' && status.confirmable && status.routesWaiting.length > 0;",
    to: "  return status.state === 'listening' && status.routesWaiting.length > 0;",
    needs: ['gate']
  },
  {
    n: 'AR12b',
    rule: 'AR12',
    alsoRed: ['steps'],
    name: 'a published door always draws the confirm block',
    why: 'SU6, his ruling "Keep today’s block": with nothing waiting a published door is today’s face exactly (D23).',
    file: STEPS,
    from: "      body: routesWait(status) ? [{ kind: 'confirm' }] : []",
    to: "      body: [{ kind: 'confirm' }]",
    needs: ['gate', 'steps']
  },
  {
    n: 'SU6w',
    rule: 'SU6',
    alsoRed: ['AR7'],
    name: 'the honesty sentence composed over this build’s table rather than what the Allow grants',
    why: 'the sentence would say what a route lets a phone do whether or not the Allow beside it grants it (build/p33312/SPEC.md D13, the fix round).',
    file: PHONE_SECTION,
    from: '{pocketDoorHonesty(status.routesOffered)}',
    to: '{pocketDoorHonesty(status.routes)}',
    needs: ['gate']
  },
  {
    n: 'Y2d',
    rule: 'Y2',
    alsoRed: ['served'],
    name: 'still forgets the fourth ask, the route still served',
    why: 'a press reads the screen before it types; a route withdrawn during that read would type through a still that does not ask (build/p33312/SPEC.md D8).',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D8): the device's ask follows it now; the
    // arm still takes the fourth ask out and leaves the fifth.
    from: ' && deps.routeServed(verb) && device.serves(verb);',
    to: ' && device.serves(verb);',
    needs: ['gate', 'served']
  },
  {
    n: 'Y2e',
    rule: 'Y2',
    alsoRed: ['served', 'hostile'],
    name: 'the last check forgets the fourth ask',
    why: 'the door process’s copy of the served set can lag main’s; a write on a withdrawn route would act (build/p33312/SPEC.md D8; hostile PR5).',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D8): the device's ask follows it now; the
    // arm still takes the fourth ask out and leaves the fifth.
    from: ' || !deps.routeServed(verb) || !device.serves(verb)) return { status: 404, body: null };',
    to: ' || !device.serves(verb)) return { status: 404, body: null };',
    needs: ['gate', 'served', 'hostile']
  },
  // -------------------------------------------------------------------------
  // PHASE 333.12.1, the confirm block's face and Details (build/p333121/SPEC.md
  // §6.2): SU6 rewritten to his ruling of 2026-10-15, and AF1 to AF4.
  // -------------------------------------------------------------------------
  {
    n: 'SU6a',
    rule: 'SU6',
    alsoRed: ['phone', 'steps'],
    name: 'Details open at rest',
    why: 'Details is shut at rest and every time the block mounts, and nothing remembers it: an open one is today’s whole block again, which pushed Pair below the fold (D9, §Attack A11).',
    file: PHONE_SECTION,
    from: 'data-phone-confirm-details>',
    to: 'data-phone-confirm-details open>',
    needs: ['gate', 'phone', 'steps']
  },
  {
    n: 'SU6b',
    rule: 'SU6',
    alsoRed: ['steps'],
    name: 'Allow moved behind Details',
    why: 'Allow sits at rest beside the face; behind a shut disclosure it is a press nobody finds, and the one place in the markup is what SU6 counts (D11, §Attack A13).',
    file: PHONE_SECTION,
    from: /(\n[ \t]*<div className="set-config-actions phone-confirm-actions">[\s\S]*?\{BTN_ALLOW\}[\s\S]*?<\/div>)([\s\S]*?<summary>\{DISCLOSE_DETAILS\}<\/summary>)/,
    to: (_m, actions, mid) => `${mid}${actions}`,
    needs: ['gate', 'steps']
  },
  {
    n: 'SU6c',
    rule: 'SU6',
    alsoRed: ['steps'],
    name: 'Details handed some of the lines',
    why: 'Allow records the whole proposal, so Details holds every hashed line, byte for byte; a sliced list is a fact agreed to that nobody could read (§4, refusal 8).',
    file: PHONE_SECTION,
    from: '<Lines lines={status.confirmLines} />',
    to: '<Lines lines={status.confirmLines.slice(0, 3)} />',
    needs: ['gate', 'steps']
  },
  {
    n: 'SU6d',
    rule: 'SU6',
    alsoRed: ['steps'],
    name: 'the Funnel right drawn whether or not Funnel asks approval',
    why: 'the standing right is said only while it is true, beside the Allow that agrees under it (D10).',
    file: PHONE_SECTION,
    from: '{status.funnel.asksApproval ? (',
    to: '{true ? (',
    needs: ['gate', 'steps']
  },
  {
    n: 'AF1a',
    rule: 'AF1',
    name: 'the face composed over the allowed fields rather than the proposal',
    why: 'the face, the lines and the hash are one drawing: a face over this.fields() leaves out the route the Allow beside it grants while Details names it (D1).',
    file: IPC,
    from: 'pocketConfirmFace(proposal, routesOffered, routesWaiting, gate.state)',
    to: 'pocketConfirmFace(fields, routesOffered, routesWaiting, gate.state)',
    needs: ['gate']
  },
  {
    n: 'AF1b',
    rule: 'AF1',
    name: 'the face’s routes the served set rather than what the Allow grants',
    why: 'Your phone can says what the Allow beside it grants, the very list the honesty sentence in Details is composed over (D1, D5).',
    file: IPC,
    from: 'pocketConfirmFace(proposal, routesOffered, routesWaiting, gate.state)',
    to: 'pocketConfirmFace(proposal, this.servedRoutes(), routesWaiting, gate.state)',
    needs: ['gate']
  },
  {
    n: 'AF1c',
    rule: 'AF1',
    alsoRed: ['allowed'],
    name: 'the face composed for a door never allowed, whatever the gate says',
    why: 'a published door with only a route waiting would draw the four rows of a first setup, each a fact the person already allowed, where the approved face is one New line (D6).',
    file: IPC,
    from: 'pocketConfirmFace(proposal, routesOffered, routesWaiting, gate.state)',
    to: "pocketConfirmFace(proposal, routesOffered, routesWaiting, 'never')",
    needs: ['gate', 'allowed']
  },
  {
    n: 'AF2a',
    rule: 'AF2',
    alsoRed: ['face', 'allowed'],
    name: 'a waiting route with no title row drawn with no name',
    why: 'a person would allow a route the face never named; with no row it reads New: <its id>, never nothing (D7, §Attack A6).',
    file: SHARED,
    from: 'row?.title ?? id',
    to: "row?.title ?? ''",
    needs: ['gate', 'face', 'allowed']
  },
  {
    n: 'AF2b',
    rule: 'AF2',
    alsoRed: ['face'],
    name: 'Your phone can says a waiting route too',
    why: 'on a door that changed with a route waiting the face would say that route twice, once as allowed and once as New (D5, §Attack A9).',
    file: SHARED,
    from: 'if (!offered.some((r) => r === id) || waiting.some((r) => r === id)) continue;',
    to: 'if (!offered.some((r) => r === id)) continue;',
    needs: ['gate', 'face']
  },
  {
    n: 'AF2c',
    rule: 'AF2',
    alsoRed: ['face'],
    name: 'the phones in the order they were handed rather than by id',
    why: 'the lines and the hash order the phones by id; a face in another order moves when nothing hashed moved (D3).',
    file: SHARED,
    from: '[...facts.phones].sort((a, b) => (a.id < b.id ? -1 : 1))',
    to: '[...facts.phones]',
    needs: ['gate', 'face']
  },
  {
    n: 'AF2d',
    rule: 'AF2',
    alsoRed: ['face'],
    name: 'the program named by its basename, the draft read literally',
    why: 'a move between /usr/local/bin/tailscale and /opt/homebrew/bin/tailscale is a different program starting, and read as a basename it moved the hash and Details and left the face as it was (D4, §Attack A2).',
    file: SHARED,
    from: 'return app === null ? path : (app[1] ?? path);',
    to: "return path.slice(path.lastIndexOf('/') + 1);",
    needs: ['gate', 'face']
  },
  {
    n: 'AF3a',
    rule: 'AF3',
    name: 'the sheet composes a face row of its own',
    why: 'the program’s path is not on the status and the sheet spells no predicate main owns; a row the sheet composes can disagree with the lines Allow records (D1, §Attack A1).',
    file: PHONE_SECTION,
    from: '<dd data-phone-face-value={row.key}>{row.value}</dd>',
    to: "<dd data-phone-face-value={row.key}>{row.key === 'reach' ? status.publicName : row.value}</dd>",
    needs: ['gate']
  },
  {
    n: 'AF3b',
    rule: 'AF3',
    alsoRed: ['steps'],
    name: 'a face row drawn as a list item',
    why: 'every reader of the block’s li reads the hashed lines (probe:p33312 H4), so a face row in one is read as a hashed line (D12, §Attack A12).',
    file: PHONE_SECTION,
    from: '<dd data-phone-face-value={row.key}>{row.value}</dd>',
    to: '<li data-phone-face-value={row.key}>{row.value}</li>',
    needs: ['gate', 'steps']
  },
  {
    n: 'AF4a',
    rule: 'AF4',
    alsoRed: ['face'],
    name: 'Details no longer names the program that publishes the door',
    why: 'the program is hashed (refusal 8: a different program at a different path is a different process starting), so a line that names it is what a person reads before Allow (§2.3, §4).',
    file: PAIRING,
    from: '  lines.push(`Publishes it with ${fields.funnelProgram}`);\n',
    to: '',
    needs: ['gate', 'face']
  },
  {
    n: 'AF4b',
    rule: 'face',
    name: 'a moved alert address moves neither the face nor Details',
    why: 'a phone’s alert address is hashed; with its digest gone from the alert line it moves the hash and no line a person can read, which only the driven F3 sees, because AF4’s text rule still finds phone.pushToken read (§2.3, §4).',
    file: PAIRING,
    from: /, device \$\{pushTokenDigest\(\s*phone\.pushToken\s*\)\.slice\(0, 8\)\}/,
    to: '',
    needs: ['gate', 'face']
  },
  // -------------------------------------------------------------------------
  // PHASE 333.12.2 (build/p33122/SPEC.md §6.2): one Allow starts the door
  // once. Each arm breaks one clause of Q2, anchored on §5's exact text (Q2h on
  // startFunnel's finally); five of them must also redden the driven
  // `onestart` rows, whose clause only an order of jobs shows.
  // -------------------------------------------------------------------------
  {
    n: 'Q2a',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'queueStart’s one-in-flight check deleted',
    why: 'a refused first start is followed by every queued start reading Tailscale and spawning again; ten Allows read Tailscale 23 times (build/p33122/SPEC.md §2.2 row 4).',
    file: IPC,
    from: '    if (this.starts > 0 && this.startAfterStop) {\n      this.startOwed = true;\n      return;\n    }\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2b',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'openNow’s held door deleted',
    why: 'a start queued behind a Try again or the launch reads its own child’s port as somebody else’s and turns a published door into a refused face over a live door process and Funnel child (refusal 8).',
    file: IPC,
    from: "    if (this.run !== null) return 'held';\n",
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2c',
    rule: 'Q2',
    name: 'the start count lowered inside the try, after the await, rather than in the finally',
    why: 'one start whose job throws would leave the count above zero for the rest of the run, and every later Allow would start nothing.',
    file: IPC,
    from: '    } finally {\n      this.starts -= 1;\n',
    to: '      this.starts -= 1;\n    } finally {\n',
    needs: ['gate']
  },
  {
    n: 'Q2d',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'setDoor’s on job no longer ends the adopted child before its read',
    why: 'a switch-on press after the door process died moves the public port over the door’s own child and leaves that child publishing behind changed.',
    file: IPC,
    from: '        if (this.run !== null || pocketDoorStatus().listening) await this.unpublish();\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2e',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'start()’s funnel write no longer leaves a held door alone',
    why: 'a held start writes idle over a published door, which is the defect itself.',
    file: IPC,
    from: "        const outcome = await this.openNow(press);\n        if (outcome !== 'published' && outcome !== 'held' && this.funnelState !== 'restarting') this.funnelState = 'idle';\n",
    to: "        const outcome = await this.openNow(press);\n        if (outcome !== 'published' && this.funnelState !== 'restarting') this.funnelState = 'idle';\n",
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2f',
    rule: 'Q2',
    name: 'the return’s funnel write no longer leaves a held door alone',
    why: 'the same write, from a return.',
    file: IPC,
    from: "          const outcome = await this.openNow(press, 'start', { returned: true });\n          if (outcome !== 'published' && outcome !== 'held' && this.funnelState !== 'restarting') this.funnelState = 'idle';\n",
    to: "          const outcome = await this.openNow(press, 'start', { returned: true });\n          if (outcome !== 'published' && this.funnelState !== 'restarting') this.funnelState = 'idle';\n",
    needs: ['gate']
  },
  {
    n: 'Q2g',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'confirmDoor starts the door around queueStart',
    why: 'a confirm that goes around the one-in-flight check is every confirm the entry names.',
    file: IPC,
    from: '        this.queueStart();\n',
    to: '        void this.start();\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2h',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'startFunnel’s finally no longer stops a child that did not publish',
    why: 'a start superseded during Tailscale’s approval wait would leave its child publishing after the switch is off.',
    file: FUNNEL,
    from: '  } finally {\n    if (!published) await run.stop();\n  }\n',
    to: '  } finally {\n    // a child that did not publish is no longer stopped here\n  }\n',
    needs: ['gate', 'onestart']
  },
  // The integrator's three (build/p33122/SPEC.md §As built, D13 to D15): the
  // two classes the walk still found once D1 to D4 were in.
  {
    n: 'Q2i',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'openNow no longer ends a door process whose child died',
    why: 'an Allow after the door’s child died unasked, whose read then refuses, leaves the door process listening behind a refused face (row O13).',
    file: IPC,
    from: '    if (pocketDoorStatus().listening) await this.unpublish();\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2j',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'setDoor’s on job ends an adopted child only, not a door process whose child died',
    why: 'a switch-on press after the door’s child died, whose read then refuses, cancels the restart and leaves the door process listening behind a refused face until the next press (row O14).',
    file: IPC,
    from: '        if (this.run !== null || pocketDoorStatus().listening) await this.unpublish();\n',
    to: '        if (this.run !== null) await this.unpublish();\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2k',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'openNow adopts a child whose door process died while Tailscale approved',
    why: 'the door process’s unasked exit is heard only once a child is adopted, so the approved child publishes to a dead port while main reads refused and says Tortie is trying again with nothing armed to (row O15, refusal 8).',
    file: IPC,
    from: '      if (!forked.listening || forked.localPort !== door.localPort) {\n',
    to: '      if (forked.listening && forked.localPort !== door.localPort) {\n',
    needs: ['gate', 'onestart']
  },
  // The fix round's six (build/p33122/SPEC.md §As built, D16 and lens 1's two
  // nits): a stop queued behind the start in flight, or over a published door,
  // must not swallow the Allow after it; a writer of the count through a cast
  // of `this`; and unpublish's own order.
  {
    n: 'Q2l',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'queueStart’s check no longer asks whether a stop was queued after the start in flight',
    why: 'Allow, forget and Allow in one tick leave the door shut with nothing said, where the build before this phase opened it (rows O16, O17).',
    file: IPC,
    from: '    if (this.starts > 0 && this.startAfterStop) {\n',
    to: '    if (this.starts > 0) {\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2m',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'stop() no longer marks the start in flight as one it will undo',
    why: 'the start in flight answers an Allow made after a stop queued behind it, the stop closes the door, and the door the person has just allowed stays shut (rows O16, O17).',
    file: IPC,
    from: '    this.startAfterStop = false;\n    this.stops += 1;\n',
    to: '    this.stops += 1;\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2n',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'start() no longer marks itself as queued after the newest stop',
    why: 'every Allow while a start is in flight queues one more start, and a refused first start is followed by every queued start reading Tailscale and spawning again (row O2b).',
    file: IPC,
    from: '    this.starts += 1;\n    this.startAfterStop = true;\n',
    to: '    this.starts += 1;\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2o',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'confirmDoor no longer starts a published door that a waiting stop is about to close',
    why: 'a published door, then forget and Allow in one tick: the stop closes it and nothing opens it again, so the door the person has just allowed stays shut with nothing said (row O19).',
    file: IPC,
    from: '      if (this.readStore()?.enabled === true && (!this.published() || this.stops > 0)) {\n        this.queueStart();\n',
    to: '      if (this.readStore()?.enabled === true && !this.published()) {\n        this.queueStart();\n',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2p',
    rule: 'Q2',
    name: 'a second writer of the start count, through a cast of this (lens 1’s M16)',
    why: 'a reset of the count from outside start() can drive it to -1, and every queued start reads Tailscale and spawns again.',
    file: IPC,
    from: '  private async closeNow(): Promise<void> {\n    this.cancelRestart();\n',
    to: "  private async closeNow(): Promise<void> {\n    (this as unknown as Record<string, number>)['starts'] = 0;\n    this.cancelRestart();\n",
    needs: ['gate']
  },
  {
    n: 'Q2q',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'unpublish ends the door process before the Funnel child (lens 1’s M12)',
    why: 'on every off, alerts-on and wake the child outlives its door process, a published session forwarding to nothing (row O18).',
    file: IPC,
    from: '    try {\n      if (run !== null) await run.stop();\n    } finally {\n      await stopPocketDoor();\n    }\n',
    to: '    try {\n      await stopPocketDoor();\n    } finally {\n      if (run !== null) await run.stop();\n    }\n',
    needs: ['gate', 'onestart']
  },
  // The fix round's D17: the Allow the start in flight never read.
  {
    n: 'Q2r',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'queueStart no longer marks the Allow it does not queue as owed',
    why: 'an Allow made after the start in flight last read the gate (while that start closes the door its end found changed) is lost, and the door the person has just allowed stays shut with nothing said (row O20).',
    file: IPC,
    from: '      this.startOwed = true;\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2s',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'start()’s finally no longer queues the owed Allow’s start',
    why: 'the same Allow is marked and then dropped, and the door stays shut with nothing said (row O20).',
    file: IPC,
    from: '        if (this.readStore()?.enabled === true && (!this.published() || this.stops > 0)) this.queueStart();\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2t',
    rule: 'Q2',
    alsoRed: ['onestart'],
    name: 'mayOpen no longer clears the owed mark when it reads the gate',
    why: 'an Allow the start in flight did read is started again when that start is refused, and a refused first start is followed by one more Tailscale read and spawn for every pair of Allows (row O2b).',
    file: IPC,
    from: '    // A READ OF THE GATE (the fix round, D17): every confirm so far is seen.\n    this.startOwed = false;\n',
    to: '',
    needs: ['gate', 'onestart']
  },
  {
    n: 'Q2u',
    rule: 'Q2',
    name: 'closeNowUnlessConfirmed no longer clears the owed mark when it reads the gate',
    why: 'an Allow the start in flight read at its end is started again after it, a start the held door then answers for nothing.',
    file: IPC,
    from: '    // below runs is owed a start of its own.\n    this.startOwed = false;\n',
    to: '    // below runs is owed a start of its own.\n',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 346 (build/p346/SPEC.md §5.1): start a session from the phone. One
  // or more arms per NS rule, and one per clause the phase widened, each red
  // on the rule that owns it. They run the read gate alone (`needs`), but the
  // rate's, which the hostile client's NSH5 must see too.
  // -------------------------------------------------------------------------
  {
    n: 'NS1a',
    rule: 'NS1',
    name: 'the start row made window-only',
    why: 'D1: a start is a write alive outside any pairing window; a window-only start is a write a stranger could reach while the code shows.',
    file: TABLE,
    from: "{ id: 'start', method: 'POST', path: '/v1/start', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'start', method: 'POST', path: '/v1/start', reads: false, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'NS1b',
    rule: 'NS1',
    name: 'the five writes listed with start first',
    why: 'D4: describePocketDoor names the clauses in this order, so start is said last on the Allow line; R2 compares the set sorted and cannot see this.',
    file: SHARED,
    // Phase 348 appended remove and paste after start (D26).
    // Phase 349 appended rename after paste (build/p349/SPEC.md §4.1).
    from: "export const POCKET_WRITE_ROUTE_IDS = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const",
    to: "export const POCKET_WRITE_ROUTE_IDS = ['start', 'end', 'choose', 'say', 'keys', 'remove', 'paste', 'rename'] as const",
    needs: ['gate']
  },
  {
    n: 'NS1c',
    rule: 'NS1',
    name: 'the Allow line’s start clause reworded in WRITE_CLAUSES',
    why: 'D3: the clause is his answers 6 and 8 in words: any installed agent, remote projects too. A narrower clause is a false Allow line.',
    file: PAIRING,
    from: "  start: 'start a session in a project open in Tortie, on this Mac or another machine'",
    to: "  start: 'start Claude Code or Codex in a project here'",
    needs: ['gate']
  },
  {
    n: 'NS1d',
    rule: 'NS1',
    name: 'the New: sentence put back to 333.12.1’s draft',
    why: 'D3: "Your phone could start Claude Code or Codex in a project here" is false under his answers 6 and 8.',
    file: SHARED,
    from: "'An agent installed where the project is, with your launch defaults.'",
    to: "'Your phone could start Claude Code or Codex in a project here.'",
    needs: ['gate']
  },
  {
    n: 'NS1e',
    rule: 'NS1',
    name: 'the honesty sentence’s start clause claiming Face ID',
    why: 'D20, 317 D13: Start asks no Face ID and the Mac cannot verify one, so no word may say it does.',
    file: SHARED,
    // Phase 348 put remove's and paste's clauses after start's (D32).
    from: "  start: 'start a session in a project open in Tortie, on this Mac or another machine',\n  // PHASE 348",
    to: "  start: 'start a session after Face ID in a project open in Tortie, on this Mac or another machine',\n  // PHASE 348",
    needs: ['gate']
  },
  {
    n: 'NS2a',
    rule: 'NS2',
    name: 'PocketWriteAnswer.verb widened back to every write id',
    why: 'D4: the frozen phone’s closed Verb refuses a word it does not know, so a session write’s answer may never be able to say start.',
    file: SHARED,
    from: '  verb: PocketSessionWriteId;',
    to: '  verb: PocketWriteRouteId;',
    needs: ['gate']
  },
  {
    n: 'NS2b',
    rule: 'NS2',
    name: 'a seventh field on the start’s answer',
    why: 'D5: the six fields are all of it, and nothing that could claim Face ID happened.',
    file: WRITES,
    from: '    session: answer.session === null ? null : { id: answer.session.id, name: answer.session.name }\n  });',
    to: '    face: true,\n    session: answer.session === null ? null : { id: answer.session.id, name: answer.session.name }\n  });',
    needs: ['gate']
  },
  {
    n: 'NS2c',
    rule: 'NS2',
    name: 'START_BUSY reworded',
    why: '§4.2: every start sentence is the spec’s, byte for byte; a sentence that loses "Nothing was started." tells him less than the truth.',
    file: START_COPY,
    from: "export const START_BUSY = 'Your Mac is starting another session. Nothing was started.';",
    to: "export const START_BUSY = 'Busy.';",
    needs: ['gate']
  },
  {
    n: 'NS2d',
    rule: 'NS2',
    name: 'a literal sentence handed to the start’s refusal',
    why: '§4.2: a sentence typed into the act is a sentence nobody reviewed and no gate holds.',
    file: POCKET_START,
    from: "return refused('project', START_PROJECT_GONE);",
    to: "return refused('project', 'That project is gone.');",
    needs: ['gate']
  },
  {
    n: 'NS3a',
    rule: 'NS3',
    name: 'a fourth key, cwd, let into the start body',
    why: 'D6, D15: a path from the phone is exactly what the body’s three keys exist to refuse.',
    file: WRITES,
    from: "const START_KEYS = 'agent,project,write';",
    to: "const START_KEYS = 'agent,cwd,project,write';",
    needs: ['gate']
  },
  {
    n: 'NS3b',
    rule: 'NS3',
    name: 'shell let in beside the compiled launchable ids',
    why: 'his answer 7: no Shell. The agent is one of LAUNCHABLE_AGENT_IDS, imported, and no other list.',
    file: WRITES,
    from: '  for (const id of LAUNCHABLE_AGENT_IDS) {',
    to: "  for (const id of [...LAUNCHABLE_AGENT_IDS, 'shell'] as LaunchableAgentId[]) {",
    needs: ['gate']
  },
  {
    n: 'NS3c',
    rule: 'NS3',
    name: 'a project id allowed to hold / and .',
    why: 'D6: a project id is never a path; ../etc/passwd must read as malformed before the ledger.',
    file: WRITES,
    from: "    if (!letter && !digit && ch !== '-') return false;\n  }\n  return true;\n}\n\n/**\n * The compiled launchable agent",
    to: "    if (!letter && !digit && ch !== '-' && ch !== '/' && ch !== '.') return false;\n  }\n  return true;\n}\n\n/**\n * The compiled launchable agent",
    needs: ['gate']
  },
  {
    n: 'NS3d',
    rule: 'NS3',
    name: 'onlyItsOwnBytes taken out of the start parse',
    why: 'D6: JSON.parse keeps the LAST of a key given twice and reads an escape as its letter, so a body whose first agent is shell or whose project is written with \\u escapes would act on bytes a reader of the body never saw. Phase 346’s fix round: NS3’s duplicate-key bodies had the bad value last, and this arm read green.',
    file: WRITES,
    from: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.start || !onlyItsOwnBytes(value, body)) return { ok: false, write };',
    to: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.start) return { ok: false, write };',
    needs: ['gate']
  },
  {
    n: 'NS4a',
    rule: 'NS4',
    name: 'a working folder set on the start’s input',
    why: 'D13, D15: quickCreate sends no cwd, and a phone may not choose one.',
    file: POCKET_START,
    from: '    projectPath: project.path,\n',
    to: '    projectPath: project.path,\n    cwd: project.path,\n',
    needs: ['gate']
  },
  {
    n: 'NS4b',
    rule: 'NS4',
    name: 'the phone’s project matched against a path',
    why: 'D15: the phone names a project by the id main offered; a project found by its path is a path from the phone.',
    file: POCKET_START,
    from: 'find((p) => p.id === input.project)',
    to: 'find((p) => p.path === input.project)',
    needs: ['gate']
  },
  {
    n: 'NS4c',
    rule: 'NS4',
    name: 'the phone’s input read whole',
    why: 'D15: two ids are read from it and nothing else; an input handed on whole carries whatever a later body grows.',
    file: POCKET_START,
    from: "      if (core === null) return { outcome: 'failed', sentence: START_FAILED };\n      try {",
    to: "      if (core === null) return { outcome: 'failed', sentence: START_FAILED };\n      void input;\n      try {",
    needs: ['gate']
  },
  {
    n: 'NS4d',
    rule: 'NS4',
    name: 'machineId dropped from the start’s input',
    why: 'D13, the tab rule: a project on a machine is started ON that machine; without machineId a remote start asks this Mac for a folder only the machine has. Phase 346’s fix round: this arm read green.',
    file: POCKET_START,
    from: '    ...(capture ? { capture: true } : {}),\n    ...(remote ? { machineId: place } : {})\n',
    to: '    ...(capture ? { capture: true } : {})\n',
    needs: ['gate']
  },
  {
    n: 'NS4e',
    rule: 'NS4',
    name: 'projectMachineId dropped from the start’s input',
    why: 'D13: the session’s tab is the project on that machine; without projectMachineId the new session’s tab names a project on this Mac.',
    file: POCKET_START,
    from: '    ...(remote ? { projectMachineId: place } : {}),\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'NS4f',
    rule: 'NS4',
    name: 'machineId set under another condition than projectMachineId',
    why: 'D13: both machine keys are set exactly when the project is on a machine; under the capture condition a remote start without capture runs on this Mac.',
    file: POCKET_START,
    from: '    ...(remote ? { machineId: place } : {})\n',
    to: '    ...(capture ? { machineId: place } : {})\n',
    needs: ['gate']
  },
  {
    n: 'NS5a',
    rule: 'NS5',
    name: 'the offer asks for a detection scan',
    why: 'D8, his answer 6: the offer reads what main already holds and starts nothing, or every Sessions read runs thirteen version probes.',
    file: POCKET_START,
    from: '    place === LOCAL_MACHINE_ID ? localAgents() : machineAgents(place);',
    to: '    place === LOCAL_MACHINE_ID ? (void listDetectedAgents, localAgents()) : machineAgents(place);',
    needs: ['gate']
  },
  {
    n: 'NS5b',
    rule: 'NS5',
    name: 'the offer’s sessionsKey made async',
    why: 'D8: a key composed asynchronously holds the sessions answer, which O2a holds synchronous.',
    file: POCKET_START,
    from: '    sessionsKey(served: boolean): PocketSessionsStart {',
    to: '    async sessionsKey(served: boolean): PocketSessionsStart {',
    needs: ['gate']
  },
  {
    n: 'NS5c',
    rule: 'NS5',
    name: 'userPathNow writes its slot',
    why: 'D8: the accessor answers the captured PATH and moves nothing; a read that writes is a cache nobody reviewed.',
    file: RESOLVE,
    from: 'export function userPathNow(): string | null {\n  return settledUserPath;\n}',
    to: 'export function userPathNow(): string | null {\n  settledUserPath = settledUserPath ?? null;\n  return settledUserPath;\n}',
    needs: ['gate']
  },
  {
    n: 'NS6a',
    rule: 'NS6',
    name: 'an await between the reads and the create',
    why: 'D12: nothing is awaited from the first read to the create, so nothing it read can move under it.',
    file: POCKET_START,
    from: "        if (!still()) return refused('stopped', POCKET_WRITE_SENTENCES.stopped);",
    to: "        await Promise.resolve();\n        if (!still()) return refused('stopped', POCKET_WRITE_SENTENCES.stopped);",
    needs: ['gate']
  },
  {
    n: 'NS6b',
    rule: 'NS6',
    name: 'the create no longer asks still first',
    why: 'D12: the door’s four asks are asked once more immediately before the create, so a Remove or a stop while the act reads starts nothing.',
    file: POCKET_START,
    from: "        if (!still()) return refused('stopped', POCKET_WRITE_SENTENCES.stopped);\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'NS6c',
    rule: 'NS6',
    name: 'a thrown create told apart by its text',
    why: 'D12: an error’s text can carry its argv; a failure is told apart by its code alone.',
    file: POCKET_START,
    from: "function thrownStart(err: unknown): PocketStartOutcome {\n",
    to: "function thrownStart(err: unknown): PocketStartOutcome {\n  if (String(err).includes('folder')) return refused('project', START_FOLDER_GONE);\n",
    needs: ['gate']
  },
  {
    n: 'NS6d',
    rule: 'NS6',
    name: 'the start sets a status',
    why: 'CLAUDE.md refusal 5, D12: the start creates and does nothing else, and a status is the session’s own behaviour.',
    file: POCKET_START,
    from: '        const session = await core.createSession(create);\n',
    to: '        const session = await core.createSession(create);\n        noteUserInput(session.id);\n',
    needs: ['gate']
  },
  {
    n: 'NS6e',
    rule: 'NS6',
    name: 'the production readiness no longer asks the session feed',
    why: '§3.1, the fix round: with the loopback machine’s sshd paused for 150 s the offer never dimmed it and a start there would hold the Mac’s one start in flight; a machine is ready only while it answers.',
    file: POCKET_START,
    from: '  return machineFeedAnswering(machineId);\n',
    to: '  return true;\n',
    needs: ['gate']
  },
  // THE RULED ROUND: the reverify's three plants on the readiness, each of which left NS6 green.
  {
    n: 'NS6f',
    rule: 'NS6',
    name: 'the production readiness answers ready whatever the feed says',
    why: '§3.1, the ruled round: `machineFeedAnswering(id) || true` names the feed and drops its answer, so a stalled machine reads ready.',
    file: POCKET_START,
    from: '  return machineFeedAnswering(machineId);\n',
    to: '  return machineFeedAnswering(machineId) || true;\n',
    needs: ['gate']
  },
  {
    n: 'NS6g',
    rule: 'NS6',
    name: 'the feed asked and its answer unused',
    why: '§3.1, the ruled round: a readiness that calls the feed and returns true reads a stalled machine as ready.',
    file: POCKET_START,
    from: '  return machineFeedAnswering(machineId);\n',
    to: '  machineFeedAnswering(machineId);\n  return true;\n',
    needs: ['gate']
  },
  {
    n: 'NS6h',
    rule: 'NS6',
    name: 'the offer skips the readiness',
    why: 'D7, §3.1, the ruled round: an offer that draws every machine place ready lets the phone choose a project the act would refuse.',
    file: POCKET_START,
    from: '          ready: place === LOCAL_MACHINE_ID ? true : machineReady(place),\n',
    to: '          ready: true,\n',
    needs: ['gate']
  },
  {
    n: 'NS7a',
    rule: 'NS7',
    alsoRed: ['hostile'],
    name: 'sixty starts a minute',
    why: 'D16: six a minute holds a stolen key to six agent processes a minute; the hostile client’s NSH5 drives the seventh.',
    file: WRITES,
    from: 'export const START_RATE_MAX = 6;',
    to: 'export const START_RATE_MAX = 60;',
    needs: ['gate', 'hostile']
  },
  {
    n: 'NS7b',
    rule: 'NS7',
    name: 'the Mac-wide start claim asked through the session set',
    why: 'D16: a start names no session, and a key inside sessionsInFlight could collide with a session id.',
    file: WRITES,
    from: '    if (startInFlight) {',
    to: "    if (startInFlight || sessionsInFlight.has('start')) {",
    needs: ['gate']
  },
  {
    n: 'NS7c',
    rule: 'NS7',
    name: 'the offer’s project bound re-spelled in pocketStartOf',
    why: 'D7: the bound is the contract’s constant, the phone’s own equal; a number spelled twice drifts.',
    file: ROUTES,
    from: 'projectsIn.length > POCKET_START_PROJECTS_MAX)',
    to: 'projectsIn.length > 200)',
    needs: ['gate']
  },
  {
    n: 'NS8a',
    rule: 'NS8',
    name: 'the start’s last check no longer asks whether start is served',
    why: 'D2, his answer 10: a start a person has not allowed is never acted, however it reached the write path.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D8): the device's ask follows it now; the
    // arm still takes the door-wide ask out and leaves the device's.
    from: "!deps.stillPaired(verifiedPhone) || !deps.routeServed('start') || !device.serves('start')) return { status: 404, body: null };",
    to: "!deps.stillPaired(verifiedPhone) || !device.serves('start')) return { status: 404, body: null };",
    needs: ['gate']
  },
  {
    n: 'NS8b',
    rule: 'NS8',
    name: 'the Mac-wide start claim never released',
    why: '§3.3 step 7: a start that threw would hold every later start busy until the app quits.',
    file: WRITES,
    from: '      startInFlight = false;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'NS8c',
    rule: 'NS8',
    name: 'the start’s log line carrying the project',
    why: 'D32: one line, the outcome and the new session’s id; never the project, the agent or the write id.',
    file: WRITES,
    from: "logWrite('start', done.outcome, done.session?.id ?? '', pending.at, keysLoggedAt);",
    to: "logWrite('start', done.outcome, parsed.project, pending.at, keysLoggedAt);",
    needs: ['gate']
  },
  {
    n: 'NS9a',
    rule: 'NS9',
    name: 'the sessions answer reads the start key twice',
    why: 'D26: one read, re-composed once; two reads can disagree, and the "+" and the sheet would.',
    file: ROUTES,
    from: 'const start = pocketStartOf(facts.start?.());',
    to: 'const start = pocketStartOf(facts.start?.() ?? facts.start?.());',
    needs: ['gate']
  },
  {
    n: 'NS9b',
    rule: 'NS9',
    name: 'pocketStartOf passes a chosen project it does not list',
    why: 'D26: an offer that does not hold together reads as absent; a chosen id nobody lists preselects nothing the sheet can draw.',
    file: ROUTES,
    from: '  if (chosenIn !== null && (chosen === null || !projectIds.has(chosen))) return undefined;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'NS10a',
    rule: 'NS10',
    name: 'startAllowed answering yes',
    why: 'D2, D9: the key says waiting until the Allow whose lines name start; an offer on a Mac that never allowed it draws a "+" whose Create is refused.',
    file: IPC,
    from: "    return this.routeServed('start');",
    to: '    return true;',
    needs: ['gate']
  },
  {
    n: 'NS10b',
    rule: 'NS10',
    name: 'the facts’ start key handed the offer whatever was allowed',
    why: 'D9: the offer is composed only while start is served.',
    file: CAPABILITIES,
    from: 'start: () => pocketStart.sessionsKey(pocketHost?.startAllowed() === true)',
    to: 'start: () => pocketStart.sessionsKey(true)',
    needs: ['gate']
  },
  {
    n: 'NS11a',
    rule: 'NS11',
    name: 'the writes’ start does something before it passes the call on',
    why: '§4.7: PocketWrites is implemented once and start is a pass-through; anything it does on the way is a second implementation.',
    file: POCKET_WRITES,
    from: 'start: (input, still): Promise<PocketStartOutcome> => deps.start.start(input, still)',
    to: 'start: (input, still): Promise<PocketStartOutcome> => (void still(), deps.start.start(input, still))',
    needs: ['gate']
  },
  {
    n: 'NS11b',
    rule: 'NS11',
    name: 'a second start built in the push seam',
    why: '§4.13: capabilities.ts alone builds the phone’s start; a second one is a start the door’s writes were never handed.',
    file: SEAM,
    from: 'export function standInOnly(): boolean {\n',
    to: 'export const p346Start = createPocketStart({ core: () => null });\nexport function standInOnly(): boolean {\n',
    needs: ['gate']
  },
  {
    n: 'NS12a',
    rule: 'NS12',
    name: 'the push seam confirms the fields again',
    why: 'D31: a first setup’s proposal is twelve routes and fields() eleven, so confirmPocketDoor refuses the hash and the seam pairs nothing.',
    file: SEAM,
    from: 'void host.confirmDoor({ linesRead: status.confirmLines, hashRead: status.confirmHash })',
    to: 'void host.confirmDoor({ linesRead: pocketConfirmStatus(host.fields()).lines, hashRead: status.confirmHash })',
    needs: ['gate']
  },
  // The clauses Phase 346 widened, one arm each.
  {
    n: 'R2j',
    rule: 'R2',
    name: 'start’s body cap doubled',
    why: 'D6: start has its own cap, 512, about three and a half times its worst legal body.',
    file: LIMITS,
    // Phase 348 put remove and paste after start on this line (D29).
    from: 'keys: 16_384, start: 512, remove: 512',
    to: 'keys: 16_384, start: 1024, remove: 512',
    needs: ['gate']
  },
  {
    n: 'R3i',
    rule: 'R3',
    name: 'the door names the start module',
    why: '§5.1 R3: the door reaches the start only through PocketWrites.start and PocketFacts.start, and names nothing of the module that starts a session.',
    file: ROUTES,
    from: 'export function pocketStartOf(value: unknown): PocketSessionsStart | undefined {\n',
    to: "export const P346_START_MODULE = '../sessions/pocket-start';\nexport function pocketStartOf(value: unknown): PocketSessionsStart | undefined {\n",
    needs: ['gate']
  },
  {
    n: 'R4s',
    rule: 'R4',
    name: 'a thirteenth route beside /v1/start',
    why: '§5.1 R4: the table’s membership is pinned at twelve, 1b92ce21…; a route added is a visible edit to the pin.',
    file: TABLE,
    from: "  { id: 'start', method: 'POST', path: '/v1/start', reads: false, windowOnly: false, signed: true }",
    to: "  { id: 'start', method: 'POST', path: '/v1/start', reads: false, windowOnly: false, signed: true },\n  { id: 'start', method: 'POST', path: '/v1/start-many', reads: false, windowOnly: false, signed: true }",
    needs: ['gate']
  },
  {
    n: 'X1j',
    rule: 'X1',
    name: 'the start no longer handed to its own branch',
    why: '§3.3: a start names no session; through the four verbs’ path its body would be parsed as a session write.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md §4.3): writeStart takes the device too.
    from: "    if (verb === 'start') return writeStart(device, writes, body, verifiedPhone, door);\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'X3q',
    rule: 'X3',
    name: 'the start’s ledger key names another verb',
    why: 'D17, 318 D4: a start’s write id is its own; keyed as an End, an End’s recorded answer stands in for a start.',
    file: WRITES,
    from: "const key = keyOf(verifiedPhone, 'start', parsed.write);",
    to: "const key = keyOf(verifiedPhone, 'end', parsed.write);",
    needs: ['gate']
  },
  {
    n: 'X4q',
    rule: 'X4',
    name: 'the start branch no longer asks whether this phone has a write in flight',
    why: 'D16: one write in flight per phone across every verb, start included.',
    file: WRITES,
    from: "    if (phonesInFlight.has(verifiedPhone)) {\n      return { status: 200, body: startAnswer(parsed.write, 'busy', null, POCKET_WRITE_SENTENCES.busy, null) };\n    }\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'X5q',
    rule: 'X5',
    name: 'a sixth member of PocketWrites',
    why: '§4.8: PocketWrites is exactly end, choose, say, keys and start; a sixth is a verb the door can reach.',
    file: ROUTES,
    from: '  start(input: PocketStartInput, still: PocketStillAllowed): Promise<PocketStartOutcome>;\n',
    to: '  start(input: PocketStartInput, still: PocketStillAllowed): Promise<PocketStartOutcome>;\n  restart(input: PocketStartInput): Promise<PocketStartOutcome>;\n',
    needs: ['gate']
  },
  {
    n: 'X6q',
    rule: 'X6',
    name: 'a literal sentence relayed through the start’s refusal',
    why: '§4.2: X6 holds every sentence the write path and its acts say, held at a relay’s callers.',
    file: POCKET_START,
    from: "return refused('machine', START_MACHINE_AWAY);",
    to: "return refused('machine', 'Not connected.');",
    needs: ['gate']
  },
  {
    n: 'X12h',
    rule: 'X12',
    name: 'the start clause narrowed on the Allow line',
    why: 'D3: the line names what each write lets a phone do, in the words D3 gives start.',
    file: PAIRING,
    from: "  start: 'start a session in a project open in Tortie, on this Mac or another machine'",
    to: "  start: 'start sessions'",
    needs: ['gate']
  },
  {
    n: 'AR9s',
    rule: 'AR9',
    name: 'the ledger’s start row given another cap',
    why: '333.12 D12, Phase 346 D6: an allowed id’s meaning is written once, and its cap is the door’s.',
    file: LEDGER,
    from: "{ id: 'start', method: 'POST', path: '/v1/start', reads: false, signed: true, windowOnly: false, bodyCap: 512,",
    to: "{ id: 'start', method: 'POST', path: '/v1/start', reads: false, signed: true, windowOnly: false, bodyCap: 1024,",
    needs: ['gate']
  },
  {
    n: 'Z1s',
    rule: 'Z1',
    name: 'start taken off the door’s write list',
    why: '§4.12: the door hands main a write only for an id on its own list.',
    file: WIRE,
    // Phase 348 put remove and paste after start on this line (§4.2 step 2).
    // Phase 349 put rename after them (build/p349/SPEC.md §4.1 step 2).
    from: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];",
    to: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'remove', 'paste', 'rename'];",
    needs: ['gate']
  },
  {
    n: 'O2n',
    rule: 'O2a',
    name: 'the sessions answer’s start key composed without pocketStartOf',
    why: '§4.8: the key is re-composed field by field by the one function the answer reaches, held synchronous with it.',
    file: ROUTES,
    from: 'const start = pocketStartOf(facts.start?.());',
    to: 'const start = facts.start?.();',
    needs: ['gate']
  },
  {
    n: 'SU5b',
    rule: 'SU5',
    name: 'a route after start',
    why: 'Phase 346 adds start, last, and nothing else.',
    file: SHARED,
    // Phase 348 appended remove and paste after start (D26); Phase 349
    // appended rename after paste (build/p349/SPEC.md §4.1); a route after
    // rename is the plant.
    from: /'rename'\n\] as const;/,
    to: () => "'rename',\n  'restart'\n] as const;",
    needs: ['gate']
  },
  {
    n: 'L5s',
    rule: 'L5',
    name: 'a door start beside the phone’s start',
    why: 'build/p330/SPEC.md §6.1: the door comes up through openAtLaunch alone; Phase 346 exempts pocketStart.start( (a session) and nothing else.',
    file: CAPABILITIES,
    // Re-anchored by Phase 378: the phone's start is handed the core without
    // the shared sessions (build/p378/SPEC.md D32).
    from: '  const pocketStart = createPocketStart({ core: () => withoutSharedCore(pocketCore) });\n',
    to: '  const pocketStart = createPocketStart({ core: () => withoutSharedCore(pocketCore) });\n  void pocketHost.start();\n',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 348 (build/p348/SPEC.md §7.1): remove an ended session and paste
  // from the phone. One or more arms per RM and PS rule, each red on the rule
  // that owns it, then one per clause the phase widened. They run the read
  // gate alone (`needs`), but the five whose clause a live door must show too
  // (the shared gate as the only lock on a far row, a Return after a paste, a
  // refused paste's words left behind, a Remove beside an End, ESC in a paste),
  // which run the hostile client beside it.
  // -------------------------------------------------------------------------
  {
    n: 'RM1a',
    rule: 'RM1',
    name: 'the remove row made window-only',
    why: 'D9, D26: a Remove is a write alive outside any pairing window, served only after the Allow whose lines name it; a window-only row is a write a stranger could reach while the code shows.',
    file: TABLE,
    from: "{ id: 'remove', method: 'POST', path: '/v1/remove', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'remove', method: 'POST', path: '/v1/remove', reads: false, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'RM1b',
    rule: 'RM1',
    alsoRed: ['X12'],
    name: 'the Allow line’s remove clause widened to every session',
    why: 'D32, his ruling of 2026-10-18: a phone removes a session that has ENDED; an Allow line saying "remove sessions" grants in words what the gates refuse, and a clause never widens under its id.',
    file: PAIRING,
    from: "  remove: 'remove a session that has ended',",
    to: "  remove: 'remove sessions',",
    needs: ['gate']
  },
  {
    n: 'RM1c',
    rule: 'RM1',
    alsoRed: ['R2', 'Y1', 'Z2'],
    name: 'the remove cap doubled',
    why: 'D29: 512 holds the worst legal Remove body (185 bytes) twice over; a larger cap is bytes the door reads for a stranger with nothing to say.',
    file: LIMITS,
    // Phase 349 put rename after paste on this line (build/p349/SPEC.md D6).
    from: 'start: 512, remove: 512, paste: 131_072, rename: 2_048 }',
    to: 'start: 512, remove: 1_024, paste: 131_072, rename: 2_048 }',
    needs: ['gate']
  },
  {
    n: 'RM1d',
    rule: 'RM1',
    name: 'the face’s remove row claiming Face ID',
    why: 'his ruling of 2026-10-18 ("No Face ID, just confirm"): Remove asks no owner check and the Mac cannot verify one, so no word may say it does.',
    file: SHARED,
    from: "  remove: 'remove ended sessions',",
    to: "  remove: 'remove ended sessions after Face ID',",
    needs: ['gate']
  },
  {
    n: 'RM1e',
    rule: 'RM1',
    name: 'remove let into the legacy allowed set',
    why: '333.12, his answer 10, D9: a person who allowed the eleven before Remove existed never read a line naming it, so remove WAITS for the Allow that does; in the legacy set it is served without being asked.',
    file: SHARED,
    from: "  'pair',\n  'say',\n  'screen',",
    to: "  'pair',\n  'remove',\n  'say',\n  'screen',",
    needs: ['gate']
  },
  {
    n: 'RM1w',
    rule: 'RM1',
    alsoRed: ['PS1', 'NS1'],
    name: 'paste said before remove among the writes',
    why: 'D26: describePocketDoor names the clauses in POCKET_WRITE_ROUTE_IDS’s order, so the Allow line says remove, then paste, last; a sorted comparison cannot see the order.',
    file: SHARED,
    // Phase 349 appended rename after paste (build/p349/SPEC.md §4.1).
    from: "'start', 'remove', 'paste', 'rename'] as const satisfies",
    to: "'start', 'paste', 'remove', 'rename'] as const satisfies",
    needs: ['gate']
  },
  {
    n: 'RM1x',
    rule: 'RM1',
    alsoRed: ['NS1'],
    name: 'the honesty sentence’s remove clause widened',
    why: 'D32: the sheet’s sentence says what the door lets a phone do in the Allow line’s own words; "remove any session" says more than the gates allow.',
    file: SHARED,
    from: "  remove: 'remove a session that has ended',\n  paste: 'paste text into a session on this Mac'",
    to: "  remove: 'remove any session',\n  paste: 'paste text into a session on this Mac'",
    needs: ['gate']
  },
  {
    n: 'RM1y',
    rule: 'RM1',
    alsoRed: ['NS1'],
    name: 'the New: line’s remove sentence reworded',
    why: 'D32: the waiting route’s sentence says where a removed session goes, Past Sessions on this Mac, where it can be restored; a sentence that drops it reads as a delete.',
    file: SHARED,
    from: "    sentence: 'An ended session moves to Past Sessions on this Mac, where you can restore it.'",
    to: "    sentence: 'Your phone can remove sessions.'",
    needs: ['gate']
  },
  {
    n: 'RM2a',
    rule: 'RM2',
    alsoRed: ['X2'],
    name: 'a batch key let into the Remove body',
    why: 'D28, conformance:manager T8: no Mac batch removes, so a phone’s Remove names one session; a batch key is a bulk delete nobody offered.',
    file: WRITES,
    from: "const REMOVE_KEYS = 'session,write';",
    to: "const REMOVE_KEYS = 'batch,session,write';",
    needs: ['gate']
  },
  {
    n: 'RM2b',
    rule: 'RM2',
    name: 'the Remove body read without onlyItsOwnBytes',
    why: 'D28, as Phase 346’s fix round found for start: JSON.parse keeps the LAST of a key given twice and reads an escape as its letter, so a body whose first session is another would remove a session a reader of the body never saw.',
    file: WRITES,
    from: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.remove || !onlyItsOwnBytes(value, body)) return { ok: false, write };',
    to: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.remove) return { ok: false, write };',
    needs: ['gate']
  },
  {
    n: 'RM2c',
    rule: 'RM2',
    name: 'the Remove’s session id read as any string',
    why: 'D28: the session id is read one character at a time by isSessionId; any string is a path, a NUL or a 600-byte id handed to the verb.',
    file: WRITES,
    from: "  const session = value['session'];\n  if (write === '' || !isSessionId(session)) return { ok: false, write };\n  if (body.byteLength > POCKET_WRITE_BODY_CAPS.remove",
    to: "  const session = value['session'];\n  if (write === '' || typeof session !== 'string') return { ok: false, write };\n  if (body.byteLength > POCKET_WRITE_BODY_CAPS.remove",
    needs: ['gate']
  },
  {
    n: 'RM3a',
    rule: 'RM3',
    name: 'a sixth field on the Remove’s answer',
    why: 'D27: the five fields are all of it, and nothing that could claim Face ID happened or say what was removed.',
    file: WRITES,
    from: "    sentence: answer.sentence\n  });\n}\n\n/**\n * A paste's answer",
    to: "    sentence: answer.sentence,\n    removed: true\n  });\n}\n\n/**\n * A paste's answer",
    needs: ['gate']
  },
  {
    n: 'RM3b',
    rule: 'RM3',
    name: 'a fifth Remove reason',
    why: 'D27: PocketRemoveReason is the four words main can mean; a reason no refusal sets is a word a phone shows for a state that cannot happen.',
    file: SHARED,
    from: "export type PocketRemoveReason = 'malformed' | 'gone' | 'changed' | 'unreachable';",
    to: "export type PocketRemoveReason = 'malformed' | 'gone' | 'changed' | 'unreachable' | 'live';",
    needs: ['gate']
  },
  {
    n: 'RM4a',
    rule: 'RM4',
    name: 'DOOR_REMOVE_GATE_ENV with canDiscard false',
    why: 'D47: canRemove is the gate’s own ended && canDiscard, so with canDiscard false every row, ended or not, is refused, and the Remove the phone was offered never works.',
    file: SESSION_GATES,
    from: '  canRestore: false,\n  canDiscard: true,',
    to: '  canRestore: false,\n  canDiscard: false,',
    needs: ['gate']
  },
  {
    n: 'RM4b',
    rule: 'RM4',
    alsoRed: ['hostile'],
    name: 'the shared gate dropped from the Remove verdict',
    why: 'D6, ruling R11: main’s removeRefusal passes every record on another machine, so the shared gate is the ONLY lock on a remote row; without it a phone tombstones a session that is running on his other machine.',
    file: POCKET_WRITES,
    from: '  const canRemove = sessionActionGates(session, session.status, DOOR_REMOVE_GATE_ENV).canRemove;',
    to: '  const canRemove = session.status !== undefined;',
    needs: ['gate', 'hostile']
  },
  {
    n: 'RM4c',
    rule: 'RM4',
    alsoRed: ['X5'],
    name: 'the Remove verdict asking the gate with End’s environment',
    why: 'D47: DOOR_GATE_ENV’s canDiscard is false, so canRemove of it refuses every row; the Remove gate has an environment of its own, and DOOR_GATE_ENV does not move.',
    file: POCKET_WRITES,
    from: 'sessionActionGates(session, session.status, DOOR_REMOVE_GATE_ENV).canRemove',
    to: 'sessionActionGates(session, session.status, DOOR_GATE_ENV).canRemove',
    needs: ['gate']
  },
  {
    n: 'RM4d',
    rule: 'RM4',
    name: 'main’s own gate dropped from the Remove verdict',
    why: 'D48: main’s removeRefusal is asked first, so a Remove the Mac would refuse is refused in the Mac’s own sentence; a verdict of the shared gate alone refuses in a sentence the desk never says.',
    file: POCKET_WRITES,
    from: '    const refusedByMain = removeRefusal(record);',
    to: '    const refusedByMain: string | null = null;',
    needs: ['gate']
  },
  {
    n: 'RM4e',
    rule: 'RM4',
    name: 'a session Tortie cannot see answered changed',
    why: '§10.3: a row Tortie cannot see is unreachable, and the phone says so in those words; changed tells him the session moved when Tortie only lost sight of it.',
    file: POCKET_WRITES,
    from: "      return { ok: false, reason: record.status === 'unknown' ? 'unreachable' : 'changed', sentence: refusedByMain };",
    to: "      return { ok: false, reason: 'changed', sentence: refusedByMain };",
    needs: ['gate']
  },
  {
    n: 'RM5a',
    rule: 'RM5',
    alsoRed: ['X5'],
    name: 'an await between the Remove’s verdict and its verb',
    why: 'D48: nothing is awaited between the verdict and removeSession, or the row could come back to life (a restore, a resume) and be tombstoned live.',
    file: POCKET_WRITES,
    from: "        // THE MAC'S OWN REMOVE, synchronous, in the statement after the verdict.\n        core.removeSession(sessionId);",
    to: '        await Promise.resolve();\n        core.removeSession(sessionId);',
    needs: ['gate']
  },
  {
    n: 'RM5b',
    rule: 'RM5',
    name: 'the windows never told of a Remove',
    why: 'D10: the Mac’s own Remove tells its windows and its open Past tab, as sessions:discard does; a phone’s Remove that does not leaves the Mac drawing a row that is gone.',
    file: POCKET_WRITES,
    from: '      try {\n        core.broadcastSessions();\n      } catch {',
    to: '      try {\n        void core;\n      } catch {',
    needs: ['gate']
  },
  {
    n: 'RM5c',
    rule: 'RM5',
    name: 'a thrown Remove told apart by its text',
    why: 'D48: a failed command’s text can carry its argv, so a Remove is told apart by its code alone (isGmuxError); read by its text, a session that was simply gone answers failed.',
    file: POCKET_WRITES,
    from: "function removeThrownOutcome(err: unknown, core: PocketWritesCore, sessionId: string): PocketRemoveOutcome {\n  if (isGmuxError(err, 'SESSION_NOT_FOUND')) {",
    to: 'function removeThrownOutcome(err: unknown, core: PocketWritesCore, sessionId: string): PocketRemoveOutcome {\n  if (err instanceof Error && /not found/i.test(err.message)) {',
    needs: ['gate']
  },
  {
    n: 'RM5d',
    rule: 'RM5',
    name: 'a Remove refused inside the verb answered failed',
    why: 'D48: when the row came back to life after the verdict, main’s gate is asked again and its sentence is the answer; failed tells him something broke when the session is simply running again.',
    file: POCKET_WRITES,
    from: '      again = record === undefined ? null : removeRefusal(record);',
    to: '      again = record === undefined ? null : null;',
    needs: ['gate']
  },
  {
    n: 'RM6a',
    rule: 'RM6',
    name: 'the Remove offer made whatever was allowed',
    why: 'D49: a Mac whose Allow waits offers no Remove; offering one draws a button whose write the door then refuses 404, with no words.',
    file: CAPABILITIES,
    from: '    removeConfirmOf: (session) => (pocketHost?.removeAllowed() === true ? pocketWrites.removeOffer(session) : null),',
    to: '    removeConfirmOf: (session) => pocketWrites.removeOffer(session),',
    needs: ['gate']
  },
  {
    n: 'RM6b',
    rule: 'RM6',
    name: 'removeConfirm set whatever the offer answered',
    why: 'D49: removeConfirm is present exactly when the one implementation offers Remove on the session now, and absent otherwise, so a phone draws Remove only where the Mac offers it.',
    file: ROUTES,
    from: '      if (removeConfirm !== null) detail.removeConfirm = removeConfirm;',
    to: '      detail.removeConfirm = removeConfirm as PocketEndConfirm;',
    needs: ['gate']
  },
  {
    n: 'RM6c',
    rule: 'RM6',
    name: 'the Remove offer copied whole',
    why: 'D49: the offer is copied field by field, so nothing else the implementation’s object holds can leave on /v1/session.',
    file: ROUTES,
    from: '    return { title, body, confirmLabel };\n  };',
    to: '    return confirm;\n  };',
    needs: ['gate']
  },
  {
    n: 'RM6d',
    rule: 'RM6',
    name: 'removeAllowed answering yes',
    why: 'D49, §4.2 step 5: removeAllowed is the served set’s own answer; a constant yes offers Remove on a Mac whose Allow waits.',
    file: IPC,
    from: "  removeAllowed(): boolean {\n    return this.routeServed('remove');",
    to: '  removeAllowed(): boolean {\n    return true;',
    needs: ['gate']
  },
  {
    n: 'RM6e',
    rule: 'RM6',
    name: 'the Remove offer made without the verdict',
    why: 'D48, D49: the offer is the verdict passing; an offer made without it draws Remove on a live session, whose press the verdict then refuses.',
    file: POCKET_WRITES,
    from: '      const verdict = removeVerdict(session, recordOf(core, session.id));\n      if (!verdict.ok) return null;\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'RM7a',
    rule: 'RM7',
    alsoRed: ['RM5'],
    name: 'a Remove that ends the session first',
    why: 'D10, D48: Remove is offered on an ENDED session and kills nothing; a kill in its path is an End nobody asked for, and on another machine a far verb.',
    file: POCKET_WRITES,
    from: "        // THE MAC'S OWN REMOVE, synchronous, in the statement after the verdict.\n        core.removeSession(sessionId);",
    to: '        void core.killSession(sessionId);\n        core.removeSession(sessionId);',
    needs: ['gate']
  },
  {
    n: 'RM7b',
    rule: 'RM7',
    name: 'a Remove sentence asking for Face ID',
    why: 'his ruling of 2026-10-18 ("No Face ID, just confirm"): the Mac’s own confirmation is the whole of it, so no word in Remove’s path names an owner check.',
    file: POCKET_WRITES,
    from: "      if (core === null) return { outcome: 'failed', sentence: REMOVE_FAILED };\n      const sessionId = input.sessionId;",
    to: "      if (core === null) return { outcome: 'failed', sentence: 'Confirm with Face ID, then try again.' };\n      const sessionId = input.sessionId;",
    needs: ['gate']
  },
  {
    n: 'PS1a',
    rule: 'PS1',
    name: 'the paste row made window-only',
    why: 'D21, D26: a paste is a write alive outside any pairing window, served only after the Allow whose lines name it; a window-only row is a write a stranger could reach while the code shows.',
    file: TABLE,
    from: "{ id: 'paste', method: 'POST', path: '/v1/paste', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'paste', method: 'POST', path: '/v1/paste', reads: false, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'PS1b',
    rule: 'PS1',
    alsoRed: ['R2', 'Y1', 'Z2'],
    name: 'the paste cap halved',
    why: 'D29, §2.2: the worst legal paste body, 16,384 bytes of control characters each escaped as \\u00XX, is 98,566 bytes; a cap under it drops at the door a body the verb would answer in words.',
    file: LIMITS,
    // Phase 349 put rename after paste on this line (build/p349/SPEC.md D6).
    from: 'remove: 512, paste: 131_072, rename: 2_048 }',
    to: 'remove: 512, paste: 65_536, rename: 2_048 }',
    needs: ['gate']
  },
  {
    n: 'PS1c',
    rule: 'PS1',
    name: 'the paste text bound doubled',
    why: 'D29, §2.2: 16,384 bytes is what tmux 3.7b and 3.6a were measured to take in one load-buffer and one paste list; a larger bound is a paste nobody measured, in a body the door’s cap no longer covers.',
    file: SHARED,
    from: 'export const POCKET_PASTE_MAX_TEXT_BYTES = 16_384;',
    to: 'export const POCKET_PASTE_MAX_TEXT_BYTES = 32_768;',
    needs: ['gate']
  },
  {
    n: 'PS1d',
    rule: 'PS1',
    alsoRed: ['Y15'],
    name: 'the paste bound re-spelled beside the text rule',
    why: 'D29: the bound is declared once, in the contract, so the phone’s counter and the Mac’s refusal are one number; a second spelling drifts the day one of them moves.',
    file: TEXT_RULES,
    from: "import { POCKET_PASTE_MAX_TEXT_BYTES } from '@shared/ipc/pocket';",
    to: 'const POCKET_PASTE_MAX_TEXT_BYTES = 16_384;',
    needs: ['gate']
  },
  {
    n: 'PS1e',
    rule: 'PS1',
    alsoRed: ['X12'],
    name: 'the Allow line’s paste clause losing “on this Mac”',
    why: 'D22, D32: a paste reaches sessions on this Mac only in this phase, and a clause never widens under its id, so a later far paste takes a route of its own.',
    file: PAIRING,
    from: "  paste: 'paste text into a session on this Mac'",
    to: "  paste: 'paste text into a session'",
    needs: ['gate']
  },
  {
    n: 'PS1w',
    rule: 'PS1',
    alsoRed: ['RM1', 'NS1', 'SU5'],
    name: 'paste listed before remove among the routes',
    why: 'D26: the route ids end start, remove, paste, in the order the phases added them, and every list that says them follows it.',
    file: SHARED,
    // Phase 349 appended rename after paste (build/p349/SPEC.md §4.1), so
    // the swap is of the two before it.
    from: /  'remove',\n(  \/\*\* `POST \/v1\/paste`[^\n]*\n)  'paste',\n/,
    to: (_m, comment) => `  'paste',\n${comment}  'remove',\n`,
    needs: ['gate']
  },
  {
    n: 'PS1x',
    rule: 'PS1',
    alsoRed: ['NS2'],
    name: 'paste among the session writes PocketWriteAnswer speaks for',
    why: 'D27, gate:onlyadd A3: PocketWriteAnswer’s verb is the four a frozen phone’s closed Verb reads; widened, a paste could be answered in a shape a frozen phone refuses whole.',
    file: SHARED,
    from: "export const POCKET_SESSION_WRITE_IDS = ['end', 'choose', 'say', 'keys'] as const",
    to: "export const POCKET_SESSION_WRITE_IDS = ['end', 'choose', 'say', 'keys', 'paste'] as const",
    needs: ['gate']
  },
  {
    n: 'PS2a',
    rule: 'PS2',
    name: 'the paste’s text trimmed in the parse',
    why: 'D28, §4.6 step 8: a paste’s text is taken AS IT IS; a parse that trims it pastes something he did not copy, and what Tortie does not paste is refused in words.',
    file: WRITES,
    from: "  const text = value['text'];\n  const turn = value['turn'];\n  const dialog = value['dialog'];",
    to: "  const text = typeof value['text'] === 'string' ? value['text'].trim() : value['text'];\n  const turn = value['turn'];\n  const dialog = value['dialog'];",
    needs: ['gate']
  },
  {
    n: 'PS2b',
    rule: 'PS2',
    alsoRed: ['X2'],
    name: 'the paste’s turn read as any string',
    why: 'D28: the turn is a question id read one character at a time; any string is a lock compared against nothing the Mac ever minted.',
    file: WRITES,
    from: "typeof text !== 'string' || !isQuestionId(turn) ||",
    to: "typeof text !== 'string' || typeof turn !== 'string' ||",
    needs: ['gate']
  },
  {
    n: 'PS2c',
    rule: 'PS2',
    alsoRed: ['X2'],
    name: 'an enter key let into the paste body',
    why: 'D28, his ruling of 2026-10-18 ("with no Return added"): a paste lands as a paste at the desk does, and a body key that could ask for a Return is a keystroke nobody typed.',
    file: WRITES,
    from: "const PASTE_KEYS = 'dialog,session,text,turn,write';",
    to: "const PASTE_KEYS = 'dialog,enter,session,text,turn,write';",
    needs: ['gate']
  },
  {
    n: 'PS3a',
    rule: 'PS3',
    name: 'the paste’s answer composed without its reason',
    why: 'D27: the five fields are all of it and each is set on its own; a refusal with no reason is an answer a phone cannot say why nothing was typed from.',
    file: WRITES,
    from: "  const answer: PocketPasteAnswer = { verb: 'paste', write, outcome, reason, sentence };\n  return JSON.stringify({\n    verb: answer.verb,\n    write: answer.write,\n    outcome: answer.outcome,\n    reason: answer.reason,\n",
    to: "  const answer: PocketPasteAnswer = { verb: 'paste', write, outcome, reason, sentence };\n  return JSON.stringify({\n    verb: answer.verb,\n    write: answer.write,\n    outcome: answer.outcome,\n",
    needs: ['gate']
  },
  {
    n: 'PS3b',
    rule: 'PS3',
    name: 'a tenth paste reason',
    why: 'D27: PocketPasteReason is the nine words main can mean; a reason no refusal sets is a word a phone shows for a state that cannot happen.',
    file: SHARED,
    from: "| 'character' | 'stopped';",
    to: "| 'character' | 'stopped' | 'busy';",
    needs: ['gate']
  },
  {
    n: 'PS4a',
    rule: 'PS4',
    alsoRed: ['hostile'],
    name: 'a Return after the paste',
    why: 'his ruling of 2026-10-18: a paste lands as a paste at the desk does, with NO Return added; a Return after it runs what he pasted into a shell before he looked at it.',
    file: SCREEN_PASTE,
    from: "const list = ['copy-mode', '-q', '-t', pane, ';', 'display-message', '-p', '-t', pane, BRACKET_PASTE_FLAG, ';', 'paste-buffer', '-p', '-d', '-b', name, '-t', pane];",
    to: "const list = ['copy-mode', '-q', '-t', pane, ';', 'display-message', '-p', '-t', pane, BRACKET_PASTE_FLAG, ';', 'paste-buffer', '-p', '-d', '-b', name, '-t', pane, ';', 'send-keys', '-t', pane, 'Enter'];",
    needs: ['gate', 'hostile']
  },
  {
    n: 'PS4b',
    rule: 'PS4',
    name: 'the paste without -p',
    why: 'D50: -p brackets the paste wherever the program asked for bracketed paste, which is how a program tells a paste from typing; without it a shell runs each pasted line as it lands.',
    file: SCREEN_PASTE,
    from: "'paste-buffer', '-p', '-d', '-b', name",
    to: "'paste-buffer', '-d', '-b', name",
    needs: ['gate']
  },
  {
    n: 'PS4c',
    rule: 'PS4',
    alsoRed: ['Z4'],
    name: 'an await between the paste’s final check and its act',
    why: 'D50 step 6: that window is the one a moved question or a removed phone would paste through, so nothing is awaited between still( and the act.',
    file: SCREEN_PASTE,
    from: "      deps.turns.bump(id, 'phone');\n      deps.onLastCheck?.(id);",
    to: "      await sleep(0);\n      deps.turns.bump(id, 'phone');\n      deps.onLastCheck?.(id);",
    needs: ['gate']
  },
  {
    n: 'PS4d',
    rule: 'PS4',
    name: 'the words loaded after the fresh read',
    why: 'D50 steps 3 and 4: the words are loaded before the one fresh read, so only the synchronous final check sits between the read and the act; a load after it is a spawn the screen can change under.',
    file: SCREEN_PASTE,
    from: '      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);\n      // 4. ONE FRESH READ, its capture the last thing awaited.\n      const fresh = await deps.watch.readFresh(row);\n',
    to: '      // 4. ONE FRESH READ, its capture the last thing awaited.\n      const fresh = await deps.watch.readFresh(row);\n      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);\n',
    needs: ['gate']
  },
  {
    n: 'PS4e',
    rule: 'PS4',
    name: 'a session on another machine refused after its words were loaded',
    why: 'D22: a far session is refused before the buffer and any read, so his words are never loaded into this Mac’s private server for a paste that cannot happen.',
    file: SCREEN_PASTE,
    from: /(      \/\/ D22: another machine is refused here, before the buffer and any read\.\n)(      if \(row\.machine !== undefined\) return refused\('machine', PASTE_THIS_MAC_ONLY\);\n)([\s\S]*?      name = await loadWords\(run, PASTE_BUFFER_PREFIX, input\.text\);\n)/,
    to: (_m, _comment, refusal, rest) => `${rest}${refusal}`,
    needs: ['gate']
  },
  {
    n: 'PS5a',
    rule: 'PS5',
    name: 'the paste’s words never dropped',
    why: 'D50 step 7: a paste refused after its load leaves his words in the private server, where any client of it can paste them again.',
    file: SCREEN_PASTE,
    from: '      if (!pasted && name !== null) await dropWords(run, name);',
    to: '      void name;',
    needs: ['gate']
  },
  {
    n: 'PS5b',
    rule: 'PS5',
    alsoRed: ['hostile'],
    name: 'pasted starting true',
    why: 'D50 step 7: the finally drops the words on every path the paste did not take them; a flag that starts true reads every refusal as a paste and leaves his words in the private server.',
    file: SCREEN_PASTE,
    from: '    let pasted = false;',
    to: '    let pasted = true;',
    needs: ['gate', 'hostile']
  },
  {
    n: 'PS5c',
    rule: 'PS5',
    name: 'a failed load never dropped by the helper',
    why: 'D52: tmux may have taken the words before the client failed, and the caller holds no name to drop, so only the helper can take them back out of the private server.',
    file: BUFFER,
    from: '    if (!loaded) await dropWords(run, name);',
    to: '    void loaded;',
    needs: ['gate']
  },
  {
    n: 'PS6a',
    rule: 'PS6',
    name: 'the paste flag set for a session on another machine',
    why: 'D22, D30: a paste reaches sessions on this Mac only in this phase; a flag on a far session draws Paste where every press is refused machine.',
    file: SCREEN_COMPOSE,
    from: '  if (extra.typable && extra.local === true) screen.paste = true;',
    to: '  if (extra.typable) screen.paste = true;',
    needs: ['gate']
  },
  {
    n: 'PS6b',
    rule: 'PS6',
    name: 'the door copying the paste flag whatever is served',
    why: 'D30: the flag leaves only while a person allowed paste; copied regardless, a Mac whose Allow waits draws Paste whose write the door refuses 404 with no words.',
    file: ROUTES,
    from: '  if (pasteServed && screen.paste === true) body.paste = true;',
    to: '  if (screen.paste === true) body.paste = true;',
    needs: ['gate']
  },
  {
    n: 'PS6c',
    rule: 'PS6',
    name: 'pasteAllowed answering yes',
    why: 'D30, §4.6 step 9: pasteAllowed is the served set’s own answer; a constant yes sends the flag from a Mac whose Allow waits.',
    file: IPC,
    from: "  pasteAllowed(): boolean {\n    return this.routeServed('paste');",
    to: '  pasteAllowed(): boolean {\n    return true;',
    needs: ['gate']
  },
  {
    n: 'PS6d',
    rule: 'PS6',
    name: 'the screen route reading an absent pasteAllowed as yes',
    why: '§4.6 step 9: facts with no pasteAllowed read false; !== false reads an absent answer as allowed.',
    file: ROUTES,
    from: 'facts.pasteAllowed?.() === true',
    to: 'facts.pasteAllowed?.() !== false',
    needs: ['gate']
  },
  {
    n: 'PS6e',
    rule: 'PS6',
    name: 'the facts handed a paste always allowed',
    why: 'D30: the facts ask the host, which asks the served set; a constant is a flag that outlives the Allow it stood for.',
    file: CAPABILITIES,
    from: '    pasteAllowed: () => pocketHost?.pasteAllowed() === true',
    to: '    pasteAllowed: () => true',
    needs: ['gate']
  },
  {
    n: 'PS7a',
    rule: 'PS7',
    name: 'the failed paste list’s message read',
    why: 'D50: a failed tmux command’s text holds its argv, the buffer’s name among it; nothing it says reaches the phone or a log.',
    file: SCREEN_PASTE,
    from: '        // pasted, so the status funnel is not asked and the buffer is dropped.\n        () => false\n',
    to: "        // pasted, so the status funnel is not asked and the buffer is dropped.\n        (err: Error) => err.message === ''\n",
    needs: ['gate']
  },
  {
    n: 'PS7b',
    rule: 'PS7',
    name: 'a log line in the paste verb',
    why: 'D50: the one line a write gets is the door’s, and his words are logged nowhere; a line in the verb is one more place a paste is written down.',
    file: SCREEN_PASTE,
    from: '      lastAct.set(id, actAt);\n',
    to: "      lastAct.set(id, actAt);\n      console.info('paste', id, pasted);\n",
    needs: ['gate']
  },
  {
    n: 'PS7c',
    rule: 'PS7',
    alsoRed: ['Z8'],
    name: 'the desk’s funnel told before the paste lands',
    why: 'CLAUDE.md refusal 5, §4.7: noteUserInput is called once, after the act, when the list succeeded; told before, a paste that never lands reads as his input.',
    file: SCREEN_PASTE,
    from: '      deps.onLastCheck?.(id);\n      const act: Promise<boolean> = run(list).then(',
    to: '      deps.onLastCheck?.(id);\n      deps.noteUserInput(id);\n      const act: Promise<boolean> = run(list).then(',
    needs: ['gate']
  },
  {
    n: 'PS8a',
    rule: 'PS8',
    name: 'the alternate screen’s rows marked wrapped',
    why: 'D45 (c): tmux keeps marks on the alternate screen too, where a full-screen program draws rows that only look wrapped; Copy would join lines no program wrote as one.',
    file: SCREEN_COMPOSE,
    from: '  if (alternate) return [];\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'PS8b',
    rule: 'PS8',
    name: 'the ink guard dropped',
    why: 'D45 (b), §2.4 G1b: a row rewritten short and cleared to its end keeps tmux’s W; only the ink in its last column says the line truly goes on.',
    file: SCREEN_COMPOSE,
    from: '    if (inkAtEnd(input.lines[k] ?? [], cols)) out.push(k);',
    to: '    out.push(k);',
    needs: ['gate']
  },
  {
    n: 'PS8c',
    rule: 'PS8',
    name: 'the last row listed',
    why: 'D45 (d): the row after the last is not in the answer, so a mark on the last row joins it to a line the phone never received.',
    file: SCREEN_COMPOSE,
    from: '  for (let k = 0; k < input.lines.length - 1; k += 1) {',
    to: '  for (let k = 0; k < input.lines.length; k += 1) {',
    needs: ['gate']
  },
  {
    n: 'PS8d',
    rule: 'PS8',
    name: 'tmux’s line flags spelled twice',
    why: 'D44, D45: -F’s prefix is one pattern read by one function, so the composer that strips it and the reader that marks from it never disagree about what a prefix is.',
    file: SCREEN_COMPOSE,
    from: 'const FLAG_PREFIX = /^([DHOPWX]+|-) /;',
    to: "const FLAG_PREFIX = /^([DHOPWX]+|-) /;\nexport const FLAG_LETTERS = 'DHOPWX';",
    needs: ['gate']
  },
  {
    n: 'PS8e',
    rule: 'PS8',
    name: '-F asked of tmux 3.7a',
    why: 'D44, §2.4: 3.7b is the first release measured to have capture-pane -F, and 3.7 and 3.7a could not be measured; a styled capture with a flag the server lacks answers unknown flag and no screen at all.',
    file: SCREEN_COMPOSE,
    from: "export const MARKS_FLAGS_SINCE = '3.7b';",
    to: "export const MARKS_FLAGS_SINCE = '3.7a';",
    needs: ['gate']
  },
  {
    n: 'PS8f',
    rule: 'PS8',
    name: 'the fallback asked of tmux 3.3a',
    why: 'D44: capture-pane -T arrived in 3.4 (CHANGES "3.3a TO 3.4"); on an older server the fallback is two captures tmux refuses, read for nothing on every tick.',
    file: SCREEN_COMPOSE,
    from: "export const MARKS_FALLBACK_SINCE = '3.4';",
    to: "export const MARKS_FALLBACK_SINCE = '3.3a';",
    needs: ['gate']
  },
  {
    n: 'PS8g',
    rule: 'PS8',
    name: 'a -J line its rows take only part of still marking them',
    why: 'D45 (a): the two captures agree only where the screen held still between them; a line its rows do not consume exactly is a moved screen, and a mark read from it joins lines that are not one.',
    file: SCREEN_COMPOSE,
    from: '    if (!exact) for (let k = start; k < r; k += 1) marked[k] = false;',
    to: '    void exact;',
    needs: ['gate']
  },
  {
    n: 'PS8h',
    rule: 'PS8',
    name: 'a line with no -F prefix read as unmarked',
    why: 'D45 (a): on the flags road every line carries its prefix, or the capture is not what the road says; reading on past one marks rows of a capture nobody can vouch for.',
    file: SCREEN_COMPOSE,
    from: "      if (flagged === null) return null;\n      out.push(flagged.letters.includes('W'));",
    to: "      if (flagged === null) {\n        out.push(false);\n        continue;\n      }\n      out.push(flagged.letters.includes('W'));",
    needs: ['gate']
  },
  {
    n: 'PSHw',
    rule: 'hostile',
    name: 'ESC let into a paste',
    why: 'D51: an ESC inside a bracketed paste can close the bracket (ESC [201~) and type the rest as keystrokes; refused whole, in words, a paste can never be anything but a paste.',
    file: TEXT_RULES,
    from: "    if (unit <= 0x1f && unit !== 0x0a && unit !== 0x09) return 'character';",
    to: "    if (unit <= 0x1f && unit !== 0x0a && unit !== 0x09 && unit !== 0x1b) return 'character';",
    needs: ['gate', 'hostile']
  },
  // The clauses Phase 348 widened, one arm each.
  {
    n: 'R2w',
    rule: 'R2',
    name: 'the paste row claiming to be a read',
    why: 'a row that says it is a read and is not a GET is a write nobody counted; the writes are exactly the seven (D26).',
    file: TABLE,
    from: "{ id: 'paste', method: 'POST', path: '/v1/paste', reads: false,",
    to: "{ id: 'paste', method: 'POST', path: '/v1/paste', reads: true,",
    needs: ['gate']
  },
  {
    n: 'R3w',
    rule: 'R3',
    name: 'the door’s write path building the Screen’s paste itself',
    why: '§6: the door reaches a paste only through PocketWrites.paste, implemented outside its directory; a door that names createScreenPaste holds the verb that types.',
    file: WRITES,
    from: "import { PASTE_FAILED } from '@shared/screen-copy';",
    to: "import { PASTE_FAILED } from '@shared/screen-copy';\nimport { createScreenPaste } from '../screen/paste';",
    needs: ['gate']
  },
  {
    n: 'R3x',
    rule: 'R3',
    name: 'the door composing a load-buffer',
    why: '§6, D52: his words reach the private server only through src/main/reply/buffer.ts; a door that spells load-buffer composes a paste of its own.',
    file: WRITES,
    from: "const PASTE_ACT_FAILED: PocketPasteOutcome = Object.freeze({ outcome: 'failed', sentence: PASTE_FAILED });",
    to: "const PASTE_ACT_FAILED: PocketPasteOutcome = Object.freeze({ outcome: 'failed', sentence: PASTE_FAILED });\nexport const PASTE_LOAD = ['load-buffer', '-'] as const;",
    needs: ['gate']
  },
  {
    n: 'X1w',
    rule: 'X1',
    name: 'the paste’s settle function awaiting before it starts the paste',
    why: '§4.2 step 3: the act starts in the statement after the last check; an await in its settle function is a window a removed phone’s paste types through.',
    file: WRITES,
    from: 'function pasteSettled(start: () => Promise<PocketPasteOutcome>, write: string): Promise<Acted> {\n  try {',
    to: 'async function pasteSettled(start: () => Promise<PocketPasteOutcome>, write: string): Promise<Acted> {\n  await Promise.resolve();\n  try {',
    needs: ['gate']
  },
  {
    n: 'X1x',
    rule: 'X1',
    name: 'the Remove’s settle function awaiting before it starts the Remove',
    why: '§4.2 step 3: the act starts in the statement after the last check; an await in its settle function is a window a removed phone’s Remove acts through.',
    file: WRITES,
    from: 'function removeSettled(start: () => Promise<PocketRemoveOutcome>, write: string): Promise<Acted> {\n  try {',
    to: 'async function removeSettled(start: () => Promise<PocketRemoveOutcome>, write: string): Promise<Acted> {\n  await Promise.resolve();\n  try {',
    needs: ['gate']
  },
  {
    n: 'X2w',
    rule: 'X2',
    name: 'the paste’s dialog parsed a second time',
    why: 'D28: a write body is parsed ONCE, through objectOf, inside a try; a second parse reads bytes the first never vouched for.',
    file: WRITES,
    from: "  const text = value['text'];\n  const turn = value['turn'];\n  const dialog = value['dialog'];",
    to: "  const text = value['text'];\n  const turn = value['turn'];\n  const dialog = JSON.parse(JSON.stringify(value['dialog'])) as unknown;",
    needs: ['gate']
  },
  {
    n: 'X3w',
    rule: 'X3',
    name: 'a Remove keyed in the ledger as an End',
    why: 'build/p318/SPEC.md D4: the same write id under another verb is its own write; keyed as an End, a Remove whose id an End used is answered with the End’s record and removes nothing.',
    file: WRITES,
    from: '    const key = keyOf(verifiedPhone, verb, parsed.write);',
    to: "    const key = keyOf(verifiedPhone, verb === 'remove' ? 'end' : verb, parsed.write);",
    needs: ['gate']
  },
  {
    n: 'X4w',
    rule: 'X4',
    alsoRed: ['hostile'],
    name: 'a Remove that skips the session’s in-flight claim',
    why: '§4.2 step 3: one write is in flight per session ACROSS verbs, so an End and a Remove never overlap on one session; a Remove that skips the check acts on a session an End is still ending.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D12): the session's ask sits under seen.
    from: '    if (phonesInFlight.has(verifiedPhone) || (seen && sessionsInFlight.has(session))) {',
    to: "    if (phonesInFlight.has(verifiedPhone) || (verb !== 'remove' && seen && sessionsInFlight.has(session))) {",
    needs: ['gate', 'hostile']
  },
  {
    n: 'X5w',
    rule: 'X5',
    alsoRed: ['RM4'],
    name: 'the Remove verdict reading canEnd',
    why: 'D47: Remove is offered on an ENDED session, which canEnd refuses; read off canEnd, the verdict passes a live far row and refuses every ended one.',
    file: POCKET_WRITES,
    from: 'sessionActionGates(session, session.status, DOOR_REMOVE_GATE_ENV).canRemove',
    to: 'sessionActionGates(session, session.status, DOOR_REMOVE_GATE_ENV).canEnd',
    needs: ['gate']
  },
  {
    n: 'X5x',
    rule: 'X5',
    alsoRed: ['RM5'],
    name: 'a Remove retried in its thrown handler',
    why: 'D48: removeSession is called once, inside remove, right after the verdict; a retry after INVALID_INPUT tombstones a row main just refused because it came back to life.',
    file: POCKET_WRITES,
    from: "  if (isGmuxError(err, 'INVALID_INPUT')) {\n    let again: string | null = null;\n    try {\n      const record = core.manifest.getSession(sessionId);",
    to: "  if (isGmuxError(err, 'INVALID_INPUT')) {\n    core.removeSession(sessionId);\n    let again: string | null = null;\n    try {\n      const record = core.manifest.getSession(sessionId);",
    needs: ['gate']
  },
  {
    n: 'X6w',
    rule: 'X6',
    name: 'a literal sentence handed to the paste’s answer',
    why: '§5.1, D27: every sentence the write path says is a named constant from the copy modules; a literal is a sentence nobody reviewed and no gate holds.',
    file: WRITES,
    from: "  return { outcome: 'failed', answer: pasteAnswer(write, 'failed', null, PASTE_FAILED) };",
    to: "  return { outcome: 'failed', answer: pasteAnswer(write, 'failed', null, 'It did not paste.') };",
    needs: ['gate']
  },
  {
    n: 'NS1w',
    rule: 'NS1',
    name: 'the face’s paste row said before its Remove row',
    why: 'D26, D32: the face says start, then remove, then paste, in the order the phases added them, as the Allow line does.',
    file: SHARED,
    from: "  remove: 'remove ended sessions',\n  paste: 'paste into a session'",
    to: "  paste: 'paste into a session',\n  remove: 'remove ended sessions'",
    needs: ['gate']
  },
  {
    n: 'NS2w',
    rule: 'NS2',
    alsoRed: ['PS3'],
    name: 'a sixth field on PocketPasteAnswer',
    why: 'D27: each new write has an answer of its own, five fields, and nothing that could claim Face ID happened or count what was typed.',
    file: SHARED,
    from: "  verb: 'paste';\n",
    to: "  verb: 'paste';\n  typed: number;\n",
    needs: ['gate']
  },
  {
    n: 'NS11w',
    rule: 'NS11',
    alsoRed: ['X5'],
    name: 'an eighth member on PocketWrites',
    why: '§4.2 step 4: PocketWrites holds exactly the seven writes; a member past paste is a verb the door could reach that no Allow line names.',
    file: ROUTES,
    // Phase 349 made rename the interface's last member (build/p349/SPEC.md §4.2 step 4).
    from: '  rename(input: { sessionId: string; name: string }): Promise<PocketRenameOutcome>;\n}',
    to: '  rename(input: { sessionId: string; name: string }): Promise<PocketRenameOutcome>;\n  restore(input: { sessionId: string }): Promise<PocketRemoveOutcome>;\n}',
    needs: ['gate']
  },
  {
    n: 'AR9w',
    rule: 'AR9',
    name: 'the ledger’s paste row given another cap',
    why: '333.12 D12, D29: an allowed id’s meaning is written once, and its cap is the door’s.',
    file: LEDGER,
    from: "path: '/v1/paste', reads: false, signed: true, windowOnly: false, bodyCap: 131072,",
    to: "path: '/v1/paste', reads: false, signed: true, windowOnly: false, bodyCap: 65536,",
    needs: ['gate']
  },
  {
    n: 'AR9x',
    rule: 'AR9',
    alsoRed: ['RM1'],
    name: 'the ledger’s remove row reworded',
    why: '333.12 D12, D32: the ledger’s clause is the Allow line’s, word for word, so the line a person allowed is the meaning on record.',
    file: LEDGER,
    from: "bodyCap: 512, clause: 'remove a session that has ended' }",
    to: "bodyCap: 512, clause: 'remove sessions' }",
    needs: ['gate']
  },
  {
    n: 'Z1w',
    rule: 'Z1',
    alsoRed: ['PS1'],
    name: 'paste taken off the door’s write list',
    why: '§4.2 step 2: the door hands main a write only for an id on its own list; off it, every paste is refused with no words.',
    file: WIRE,
    // Phase 349 put rename after paste on this line (build/p349/SPEC.md §4.1 step 2).
    from: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];",
    to: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'rename'];",
    needs: ['gate']
  },
  {
    n: 'AF2w',
    rule: 'AF2',
    alsoRed: ['PS1'],
    name: 'the face’s paste row reworded',
    why: 'D32: the face says each route in its own short words, once; a reworded row is a fact the face no longer says as the Allow line does.',
    file: SHARED,
    // Phase 349 put rename's row after paste's (build/p349/SPEC.md D10).
    from: "  paste: 'paste into a session',\n",
    to: "  paste: 'paste into sessions',\n",
    needs: ['gate']
  },
  {
    n: 'Y3w',
    rule: 'Y3',
    name: 'the writer composing its own delete-buffer again',
    why: 'D52: the domain’s one delete is the buffer helper’s, so a message and a paste leave the server the same way; a second spelling is the one the next change misses.',
    file: WRITER,
    from: '      if (!pasted && name !== null) await dropWords(run, name);',
    to: "      if (!pasted && name !== null) await run(['delete-buffer', '-b', name]).catch(() => '');",
    needs: ['gate']
  },
  {
    n: 'Y3x',
    rule: 'Y3',
    alsoRed: ['Z7'],
    name: 'the paste setting its buffer from an argv',
    why: 'D52, research 135 §4.8: his words reach tmux only on load-buffer’s standard input; set-buffer puts them in an argv any process on the Mac can read.',
    file: SCREEN_PASTE,
    from: '      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);',
    to: "      name = PASTE_BUFFER_PREFIX;\n      await run(['set-buffer', '-b', name, '--', input.text]);",
    needs: ['gate']
  },
  {
    n: 'Y4w',
    rule: 'Y4',
    name: 'a buffer named by the clock',
    why: 'D52: the name is the prefix and sixteen random bytes, so no other client of the private server can guess it and paste his words first.',
    file: BUFFER,
    from: "  const name = prefix + randomBytes(16).toString('hex');",
    to: '  const name = prefix + String(Date.now());',
    needs: ['gate']
  },
  {
    n: 'Y4x',
    rule: 'Y4',
    name: 'the paste naming its buffer with the say’s prefix',
    why: 'D52: each caller hands the helper its own prefix, so a buffer left behind says which verb loaded it.',
    file: SCREEN_PASTE,
    from: 'loadWords(run, PASTE_BUFFER_PREFIX, input.text)',
    to: 'loadWords(run, SAY_BUFFER_PREFIX, input.text)',
    needs: ['gate']
  },
  {
    n: 'Y13w',
    rule: 'Y13',
    alsoRed: ['PS4'],
    name: 'the paste never moving the question id',
    why: '§4.7: every phone write bumps the one question id before its act, so a press the phone composed against the picture before a paste is refused changed rather than typed into what the paste started.',
    file: SCREEN_PASTE,
    from: "      deps.turns.bump(id, 'phone');\n",
    to: '',
    needs: ['gate']
  },
  {
    n: 'Y15w',
    rule: 'Y15',
    name: 'the paste’s text normalized',
    why: '§4.6 step 8: a paste is exactly his bytes; nothing is stripped, trimmed or normalized, and what Tortie does not paste is refused in words.',
    file: SCREEN_PASTE,
    from: '      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);',
    to: "      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text.normalize('NFC'));",
    needs: ['gate']
  },
  {
    n: 'Z4w',
    rule: 'Z4',
    alsoRed: ['PS4'],
    name: 'the paste reading the screen twice',
    why: 'D50 step 4: ONE fresh read, its capture the last thing awaited, so the final check compares what the act will paste over; a second read is a picture the check never saw.',
    file: SCREEN_PASTE,
    from: '      const fresh = await deps.watch.readFresh(row);',
    to: '      await deps.watch.readFresh(row);\n      const fresh = await deps.watch.readFresh(row);',
    needs: ['gate']
  },
  {
    n: 'Z7w',
    rule: 'Z7',
    name: 'the paste’s words handed to the measuring seam',
    why: 'D50, D52: a paste’s text reaches the text rule and the one buffer helper and nothing else; the seam is a probe’s, and his words are not.',
    file: SCREEN_PASTE,
    from: '      deps.onLastCheck?.(id);',
    to: '      deps.onLastCheck?.(id + input.text);',
    needs: ['gate']
  },
  {
    n: 'Z8w',
    rule: 'Z8',
    name: 'the desk’s funnel told whatever the paste list answered',
    why: 'CLAUDE.md refusal 5, §4.7: noteUserInput is asked only when the list succeeded; told after a failed list, a paste that never landed reads as his input.',
    file: SCREEN_PASTE,
    from: '      if (pasted) {\n        try {\n          deps.noteUserInput(id);',
    to: '      {\n        try {\n          deps.noteUserInput(id);',
    needs: ['gate']
  },
  {
    n: 'Z9w',
    rule: 'Z9',
    name: 'the fallback’s -J capture carrying its styles',
    why: 'D44: the -J lines are compared with the -T -N rows as text; with -e every line holds escapes no row does, so the two never agree and nothing is ever marked.',
    file: SCREEN_READ,
    from: "    joined: ['capture-pane', '-p', '-J', '-t', tmuxId]",
    to: "    joined: ['capture-pane', '-p', '-J', '-e', '-t', tmuxId]",
    needs: ['gate']
  },
  {
    n: 'Z9x',
    rule: 'Z9',
    name: 'the flags road’s capture without -F',
    why: 'D44: on 3.7b and later the styled capture takes -F; without it the flags road reads a screen line that starts with W and a space as a mark, and strips it.',
    file: SCREEN_READ,
    from: "road === 'flags' ? ['capture-pane', '-p', '-e', '-F', '-t', tmuxId] :",
    to: "road === 'flags' ? ['capture-pane', '-p', '-e', '-t', tmuxId] :",
    needs: ['gate']
  },
  {
    n: 'Z9y',
    rule: 'Z9',
    name: 'the far flags road’s capture without -F',
    why: 'D44: a machine’s read takes the road its own server’s version picks; without -F the far road reads screen text as marks, as Z9x does here.',
    file: REMOTE_SCREEN,
    from: "SCREEN_FORMAT, ';', 'capture-pane', '-p', '-e', '-F', '-t', tmuxId, ';',\n      'display-message'",
    to: "SCREEN_FORMAT, ';', 'capture-pane', '-p', '-e', '-t', tmuxId, ';',\n      'display-message'",
    needs: ['gate']
  },
  {
    n: 'Z11w',
    rule: 'Z11',
    name: 'the screen answer’s wrap marks copied unchecked',
    why: 'D43: the marks leave only through wrapsCopyOf, a fresh array of ascending whole numbers below the last row; copied as handed, a mark past the rows joins a line to nothing.',
    file: ROUTES,
    from: '  const wraps = wrapsCopyOf(screen.wraps, rows);\n  if (wraps !== null) body.wraps = wraps;',
    to: '  if (Array.isArray(screen.wraps)) body.wraps = screen.wraps;',
    needs: ['gate']
  },
  {
    n: 'Z11x',
    rule: 'Z11',
    name: 'wrapsCopyOf letting the last row through',
    why: 'D43: the last row is never listed, because its next row is not in the answer.',
    file: ROUTES,
    from: '    if (!wholeIn(r, 0, limit - 2) || r <= previous) return null;',
    to: '    if (!wholeIn(r, 0, limit - 1) || r <= previous) return null;',
    needs: ['gate']
  },
  {
    n: 'Z25w',
    rule: 'Z25',
    name: 'a page’s wrap marks copied unchecked',
    why: 'D43: a page’s marks are indices into its own rows, through the same checked copier as the screen’s.',
    file: ROUTES,
    from: '  const wraps = wrapsCopyOf(answer.wraps, rows.length);\n  if (wraps !== null) composed.wraps = wraps;',
    to: '  if (Array.isArray(answer.wraps)) composed.wraps = answer.wraps;',
    needs: ['gate']
  },
  {
    n: 'Z20w',
    rule: 'Z20',
    name: 'the paste handed a last-act store of its own',
    why: 'D57: keys and a paste share ONE last-act store, so a keys write and a paste handed 0 ms apart still reach the program 50 ms apart; two stores pace neither against the other.',
    file: CAPABILITIES,
    from: '    lastActs: screenLastActs\n  });\n  // PHASE 346 (build/p346/SPEC.md §4.13)',
    to: '    lastActs: createScreenLastActs()\n  });\n  // PHASE 346 (build/p346/SPEC.md §4.13)',
    needs: ['gate']
  },
  {
    n: 'Z20x',
    rule: 'Z20',
    name: 'the paste stamping its last act before the act',
    why: 'D57: the last-act time is written once, after the act, from the clock read as it started; a stamp before it is written for a paste that may never land.',
    file: SCREEN_PASTE,
    from: '      deps.onLastCheck?.(id);\n      const act: Promise<boolean> = run(list).then(',
    to: '      deps.onLastCheck?.(id);\n      lastAct.set(id, now());\n      const act: Promise<boolean> = run(list).then(',
    needs: ['gate']
  },
  {
    n: 'Z21w',
    rule: 'Z21',
    alsoRed: ['Z9'],
    name: 'the fallback list missing a separator',
    why: 'D44, §Attack A8: the down path is ONE spawned list split by count; a missing ; makes two captures one command, and the split reads every line one off.',
    file: SCREEN_READ,
    from: "    ...extra.rows, ';',\n    ...extra.joined, ';',",
    to: "    ...extra.rows,\n    ...extra.joined, ';',",
    needs: ['gate']
  },
  {
    n: 'Z26w',
    rule: 'Z26',
    name: 'the control statement’s extras defaulting to a capture',
    why: 'D44: the extras are the fallback’s two captures and only its; a default that writes one rides every page round and every flags read with a line nobody asked for.',
    file: SCREEN_READ,
    from: '  extras: readonly string[] = []',
    to: "  extras: readonly string[] = ['capture-pane -p -J']",
    needs: ['gate']
  },
  {
    n: 'Z27w',
    rule: 'Z27',
    name: 'a page’s pens read from the asked rows alone',
    why: 'D44, §Attack B10: tmux writes each cell’s style as a change from the cell before it, across rows, so the pens are read over the WHOLE capture with the prefix stripped first; cut first, a row loses its pen.',
    file: SCREEN_COMPOSE,
    from: '  for (const row of styledRows(stylesOf(styled, marks))) {',
    to: "  for (const row of styledRows(stylesOf(styled.split('\\n').slice(want.from - firstLine).join('\\n'), marks))) {",
    needs: ['gate']
  },
  {
    n: 'X5y',
    rule: 'X5',
    alsoRed: ['RM4'],
    name: 'the Remove gate asked with DOOR_GATE_ENV spread and edited',
    why: 'D6, D47: the door asks canRemove of its OWN named environment, never an edit of DOOR_GATE_ENV, whose contract is that the door asks canEnd of it and nothing else; a spread edited in place is the second environment with no name and no gate on it.',
    file: POCKET_WRITES,
    from: '  const canRemove = sessionActionGates(session, session.status, DOOR_REMOVE_GATE_ENV).canRemove;',
    to: '  const canRemove = sessionActionGates(session, session.status, { ...DOOR_GATE_ENV, canDiscard: true }).canRemove;',
    needs: ['gate']
  },
  {
    n: 'Y2w',
    rule: 'Y2',
    name: 'the paste handed a still that is always yes',
    why: 'D50 step 5: the paste reads the session before it types, and asks the door’s four again with nothing awaited before its act; a still that is always yes types for a phone removed while the paste read.',
    file: WRITES,
    // Phase 349 nested the paste's act one arm deeper, after rename's
    // (build/p349/SPEC.md §4.2 step 3), so its lines moved right.
    from: '{ sessionId: parsed.session, text: parsed.text, turn: parsed.turn, dialog: parsed.dialog },\n                          still\n',
    to: '{ sessionId: parsed.session, text: parsed.text, turn: parsed.turn, dialog: parsed.dialog },\n                          () => true\n',
    needs: ['gate']
  },
  {
    n: 'Y4y',
    rule: 'Y4',
    alsoRed: ['PS5'],
    name: 'the paste dropping its words outside the finally',
    why: 'D52: dropWords( sits in a finally in both callers, so a refusal or a throw after loadWords( never leaves his words in the private server.',
    file: SCREEN_PASTE,
    from: '      if (!pasted && name !== null) await dropWords(run, name);\n    }\n  }\n',
    to: '    }\n    if (!pasted && name !== null) await dropWords(run, name);\n  }\n',
    needs: ['gate']
  },
  {
    n: 'Z9z',
    rule: 'Z9',
    name: 'the page read choosing its own road',
    why: 'D44: the road is chosen by the running server’s version through marksRoadOf, asked by the marks’ owner alone; a read that asks it itself carries marks on a version nobody read.',
    file: SCREEN_SCROLLBACK,
    from: "import { composePageSteps, spaceOf, type ComposedPage } from './compose';",
    to: "import { composePageSteps, marksRoadOf, spaceOf, type ComposedPage } from './compose';\nexport const PAGE_ROAD_NOW = marksRoadOf('3.7b');",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 349 (build/p349/SPEC.md §7.1, §7.2): rename a session from the
  // phone. One or more arms per RN rule, each red on the rule that owns it,
  // and one per clause the phase widened. They run the read gate alone
  // (`needs`), but the eight whose clause a live door must show too (a far
  // ended session renamed, a session Tortie cannot see answered changed, the
  // name handed over untrimmed, the verdict skipped, U+2028 let through, a
  // rename beside another write on one session, a typed name in a log line,
  // and the cap read one byte short in main), which run the hostile client
  // beside it.
  // -------------------------------------------------------------------------
  {
    n: 'RN1a',
    rule: 'RN1',
    name: 'the rename row made window-only',
    why: '§4.1 step 2, D13: a rename is a write alive outside any pairing window, served only after the Allow whose lines name it; a window-only row is a write a stranger could reach as the code shows.',
    file: TABLE,
    from: "{ id: 'rename', method: 'POST', path: '/v1/rename', reads: false, windowOnly: false, signed: true }",
    to: "{ id: 'rename', method: 'POST', path: '/v1/rename', reads: false, windowOnly: true, signed: true }",
    needs: ['gate']
  },
  {
    n: 'RN1b',
    rule: 'RN1',
    name: 'the honesty sentence’s rename clause widened',
    why: 'D10: the sheet’s sentence says what the door lets a phone do in the Allow line’s own words, one string in three owners; "rename any session" says more than the gates allow.',
    file: SHARED,
    from: "  // says it, after paste.\n  rename: 'rename a session'\n",
    to: "  // says it, after paste.\n  rename: 'rename any session'\n",
    needs: ['gate']
  },
  {
    n: 'RN1c',
    rule: 'RN1',
    alsoRed: ['R2', 'Y1', 'Z2'],
    name: 'the rename cap below twice the worst legal body',
    why: 'D6, §2.4: 2,048 is more than twice the worst legal rename body (915 bytes), so a body of the legal shape reaches main and is answered in words; at 1,024 the door drops a name the rule would answer.',
    file: LIMITS,
    from: 'paste: 131_072, rename: 2_048 }',
    to: 'paste: 131_072, rename: 1_024 }',
    needs: ['gate']
  },
  {
    n: 'RN1d',
    rule: 'RN1',
    name: 'the face’s rename row claiming Face ID',
    why: 'D8, his rulings ("Only for End", "No Face ID, just confirm"): a rename asks no owner check and the Mac cannot verify one, so no word may say it does.',
    file: SHARED,
    from: "  rename: 'rename sessions'\n",
    to: "  rename: 'rename sessions after Face ID'\n",
    needs: ['gate']
  },
  {
    n: 'RN1e',
    rule: 'RN1',
    name: 'rename let into the legacy allowed set',
    why: '333.12, his answer 10, D13: a person who allowed the door before Rename existed never read a line naming it, so rename WAITS for the Allow that does; in the legacy set it is served without being asked.',
    file: SHARED,
    from: "  'pair',\n  'say',\n  'screen',",
    to: "  'pair',\n  'rename',\n  'say',\n  'screen',",
    needs: ['gate']
  },
  {
    n: 'RN1f',
    rule: 'RN1',
    name: 'the New: line’s rename sentence reworded',
    why: 'D10: the waiting route’s sentence says both things it lets a phone do, name a session as it starts and rename one later; a sentence that drops one is a grant the person reads and the door does not keep.',
    file: SHARED,
    from: "    sentence: 'Name a session as you start it, or rename one later.'",
    to: "    sentence: 'Your phone can rename sessions.'",
    needs: ['gate']
  },
  {
    n: 'RN2a',
    rule: 'RN2',
    alsoRed: ['X2'],
    name: 'a lock let into the rename body’s keys',
    why: 'D6: the body is exactly {name, session, write}; an old name riding along is a lock nobody offered, and the last rename wins, as between two Mac windows.',
    file: WRITES,
    from: "const RENAME_KEYS = 'name,session,write';",
    to: "const RENAME_KEYS = 'name,old,session,write';",
    needs: ['gate']
  },
  {
    n: 'RN2b',
    rule: 'RN2',
    name: 'the rename body held to its own bytes',
    why: 'D6: an escaped character is legal in a name, so the rename body is NOT held to onlyItsOwnBytes; held to it, a name the phone’s encoder wrote with an escape is refused malformed, in no words.',
    file: WRITES,
    from: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.rename) return { ok: false, write };',
    to: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.rename || !onlyItsOwnBytes(value, body)) return { ok: false, write };',
    needs: ['gate']
  },
  {
    n: 'RN2c',
    rule: 'RN2',
    name: 'the name trimmed in the parse',
    why: '§4.2 step 1: the name is taken AS IT IS and trimmed by the verb as the Mac trims it; a parse that trims answers the rule over a name the phone did not send.',
    file: WRITES,
    from: "  const name = value['name'];\n  if (write === '' || !isSessionId(session) || typeof name !== 'string') return { ok: false, write };",
    to: "  const name = typeof value['name'] === 'string' ? value['name'].trim() : value['name'];\n  if (write === '' || !isSessionId(session) || typeof name !== 'string') return { ok: false, write };",
    needs: ['gate']
  },
  {
    n: 'RN2d',
    rule: 'RN2',
    name: 'the rename’s session id read as any string',
    why: '§4.2 step 1: the session id is read one character at a time by isSessionId; any string is a path, a NUL or a 600-byte id handed to the verb.',
    file: WRITES,
    from: "  if (write === '' || !isSessionId(session) || typeof name !== 'string') return { ok: false, write };",
    to: "  if (write === '' || typeof session !== 'string' || typeof name !== 'string') return { ok: false, write };",
    needs: ['gate']
  },
  {
    n: 'RN3a',
    rule: 'RN3',
    name: 'a sixth rename reason',
    why: '§4.1 step 1: PocketRenameReason is the five words main can mean; a reason no refusal sets is a word a phone shows for a state that cannot happen.',
    file: SHARED,
    from: "export type PocketRenameReason = 'malformed' | 'gone' | 'unreachable' | 'changed' | 'name';",
    to: "export type PocketRenameReason = 'malformed' | 'gone' | 'unreachable' | 'changed' | 'name' | 'taken';",
    needs: ['gate']
  },
  {
    n: 'RN3b',
    rule: 'RN3',
    name: 'the door’s busy answered with a name',
    why: 'D21: name is a non-empty string exactly when the outcome is done; a busy carrying one tells the phone a rename landed when nothing was renamed.',
    file: WRITES,
    from: "  if (verb === 'rename') return renameAnswer(write, outcome, reason, sentence, null);",
    to: "  if (verb === 'rename') return renameAnswer(write, outcome, reason, sentence, '');",
    needs: ['gate']
  },
  {
    n: 'RN3c',
    rule: 'RN3',
    name: 'a seventh field on PocketRenameAnswer',
    why: '§4.1 step 1, D8: the six fields are all of it, and nothing that could claim Face ID happened or say what the name was before.',
    file: SHARED,
    from: '  name: string | null;\n}',
    to: '  name: string | null;\n  was: string | null;\n}',
    needs: ['gate']
  },
  {
    n: 'RN4a',
    rule: 'RN4',
    name: 'a done with an empty name answered done',
    why: 'D21: a done whose name is not a non-empty string reads failed with RENAME_FAILED, so the answer’s name is a non-empty string exactly when it says done, and a phone never draws a blank row.',
    file: WRITES,
    from: "    if (typeof name !== 'string' || name.length === 0) {\n      return { outcome: 'failed', answer: renameAnswer(write, 'failed', null, RENAME_FAILED, null) };\n    }",
    to: "    if (typeof name !== 'string') {\n      return { outcome: 'failed', answer: renameAnswer(write, 'failed', null, RENAME_FAILED, null) };\n    }",
    needs: ['gate']
  },
  {
    n: 'RN4b',
    rule: 'RN4',
    name: 'the rename handed the session id alone',
    why: '§4.2 step 3: the act hands the verb the session id and the name as sent, and nothing else; a name dropped there is refused in words the phone never earned.',
    file: WRITES,
    from: 'renameSettled(() => writes.rename({ sessionId: parsed.session, name: parsed.name }), parsed.write)',
    to: "renameSettled(() => writes.rename({ sessionId: parsed.session, name: '' }), parsed.write)",
    needs: ['gate']
  },
  {
    n: 'RN4c',
    rule: 'RN4',
    name: 'the rename body read by the paste’s parse',
    why: '§4.2 step 3: step 1’s ladder names rename explicitly and paste stays the fall-through; without its arm every rename is read as a paste and refused malformed.',
    file: WRITES,
    from: "                : verb === 'rename'\n                  ? parseRenameBody(body)\n                  : parsePasteBody(body);",
    to: '                : parsePasteBody(body);',
    needs: ['gate']
  },
  {
    n: 'RN5a',
    rule: 'RN5',
    alsoRed: ['hostile'],
    name: 'the far arm dropped from the rename verdict',
    why: 'D3, the attack it exists for: the Mac’s own rename refuses a far session that ended during this run and renames one that ended before in this Mac’s records alone, so a phone that renames there sees a name the machine never kept.',
    file: POCKET_WRITES,
    from: "    if (!runsNow) return { ok: false, reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED };",
    to: '    void runsNow;',
    needs: ['gate', 'hostile']
  },
  {
    n: 'RN5b',
    rule: 'RN5',
    alsoRed: ['X5'],
    name: 'the rename verdict asking the gate with End’s environment',
    why: 'D4: the door asks canRename of its OWN named environment, the third, beside DOOR_GATE_ENV and DOOR_REMOVE_GATE_ENV, so each of the door’s asks has one environment and a test holds each.',
    file: POCKET_WRITES,
    from: 'sessionActionGates(session, session.status, DOOR_RENAME_GATE_ENV).canRename',
    to: 'sessionActionGates(session, session.status, DOOR_GATE_ENV).canRename',
    needs: ['gate']
  },
  {
    n: 'RN5c',
    rule: 'RN5',
    name: 'DOOR_RENAME_GATE_ENV that may discard',
    why: 'D4: a rename restores, removes and starts nothing, so every field of its environment is off; one on is a grant the next gate field reads without anyone asking.',
    file: SESSION_GATES,
    from: 'export const DOOR_RENAME_GATE_ENV: SessionGateEnv = Object.freeze({\n  canRestore: false,\n  canDiscard: false,',
    to: 'export const DOOR_RENAME_GATE_ENV: SessionGateEnv = Object.freeze({\n  canRestore: false,\n  canDiscard: true,',
    needs: ['gate']
  },
  {
    n: 'RN5d',
    rule: 'RN5',
    alsoRed: ['hostile'],
    name: 'a session Tortie cannot see answered changed',
    why: '§10.3: a row Tortie cannot see is unreachable, and the phone says so in those words; changed tells him the session moved when Tortie only lost sight of it.',
    file: POCKET_WRITES,
    from: "    return { ok: false, reason: 'unreachable', sentence: RENAME_UNREACHABLE };",
    to: "    return { ok: false, reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED };",
    needs: ['gate', 'hostile']
  },
  {
    n: 'RN5e',
    rule: 'RN5',
    name: 'the shared gate dropped from the rename verdict',
    why: 'D4: Rename is offered where the Mac’s own Rename is, and a removed session is not one; without the gate a phone renames a row the Mac has taken out of its lists.',
    file: POCKET_WRITES,
    from: '  const canRename = sessionActionGates(session, session.status, DOOR_RENAME_GATE_ENV).canRename;',
    to: '  const canRename = session.status !== undefined;',
    needs: ['gate']
  },
  {
    n: 'RN6a',
    rule: 'RN6',
    alsoRed: ['hostile'],
    name: 'the name handed to the Mac’s rename untrimmed',
    why: 'D5, §4.3 step 4: the verb hands the Mac’s own rename the name trimmed as the Mac trims it; untrimmed, a phone stores a name with spaces the desk never would.',
    file: POCKET_WRITES,
    from: 'await core.renameSession({ sessionId: input.sessionId, name: trimmedSessionName(input.name) })',
    to: 'await core.renameSession({ sessionId: input.sessionId, name: input.name })',
    needs: ['gate', 'hostile']
  },
  {
    n: 'RN6b',
    rule: 'RN6',
    alsoRed: ['X5'],
    name: 'an await between the rename’s verdict and its verb',
    why: '§4.3 step 4: nothing is awaited between the verdict and the Mac’s own rename, or the row could end on its machine, or be removed, and be renamed after its verdict passed.',
    file: POCKET_WRITES,
    from: "        // THE MAC'S OWN RENAME, the first await in this function.\n        const renamed = await core.renameSession(",
    to: '        await Promise.resolve();\n        const renamed = await core.renameSession(',
    needs: ['gate']
  },
  {
    n: 'RN6c',
    rule: 'RN6',
    alsoRed: ['X5', 'hostile'],
    name: 'the rename verdict skipped',
    why: '§4.3 step 4: the verdict comes first, the gate, D3’s far arm and the one name rule; skipped, a phone renames a far ended session and stores a name holding a control.',
    file: POCKET_WRITES,
    from: "        const verdict = renameVerdict(session, input.name);\n        if (!verdict.ok) return { outcome: 'refused', reason: verdict.reason, sentence: verdict.sentence };\n",
    to: '        void session;\n',
    needs: ['gate', 'hostile']
  },
  {
    n: 'RN7a',
    rule: 'RN7',
    name: 'a caught error’s text read in the rename',
    why: '§4.3 step 4: a thrown rename is told apart by its code alone, because a failed command’s text carries its argv, and so the name.',
    file: POCKET_WRITES,
    from: '      } catch (err) {\n        return renameThrownOutcome(err);\n      }',
    to: "      } catch (err) {\n        void (err instanceof Error ? err.message : '');\n        return renameThrownOutcome(err);\n      }",
    needs: ['gate']
  },
  {
    n: 'RN7b',
    rule: 'RN7',
    name: 'a thrown rename told apart by its text',
    why: '§4.3 step 4: read by its text, the verb’s own throw for a session that was simply gone answers failed, and a far error naming the session reads as gone.',
    file: POCKET_WRITES,
    from: "function renameThrownOutcome(err: unknown): PocketRenameOutcome {\n  if (isGmuxError(err, 'SESSION_NOT_FOUND')) {",
    to: 'function renameThrownOutcome(err: unknown): PocketRenameOutcome {\n  if (err instanceof Error && /not found/i.test(err.message)) {',
    needs: ['gate']
  },
  {
    n: 'RN7c',
    rule: 'RN7',
    name: 'a session that left its machine’s list answered failed',
    why: '§4.3 step 4: INVALID_INPUT is the row leaving a far machine’s list after the verdict (TARGET_UNBOUND), so the session changed under the press; failed tells him something broke.',
    file: POCKET_WRITES,
    from: "  if (isGmuxError(err, 'INVALID_INPUT')) {\n    return { outcome: 'refused', reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED };\n  }\n  return { outcome: 'failed', sentence: RENAME_FAILED };",
    to: "  return { outcome: 'failed', sentence: RENAME_FAILED };",
    needs: ['gate']
  },
  {
    n: 'RN8a',
    rule: 'RN8',
    name: 'a status set in the rename’s path',
    why: 'CLAUDE.md refusal 5, D8: needs input is only ever caused by the session; a rename that notes user input moves a status the Mac’s own rename never moves.',
    file: POCKET_WRITES,
    from: "        return { outcome: 'done', name: renamed.name };",
    to: "        core.noteUserInput(input.sessionId);\n        return { outcome: 'done', name: renamed.name };",
    needs: ['gate']
  },
  {
    n: 'RN8b',
    rule: 'RN8',
    name: 'a log line in the rename’s path',
    why: '§4.3 step 4, G1: the one line a write gets is the door’s, its verb, its outcome word and the session id; a line in the verb is one nobody reads for a name.',
    file: POCKET_WRITES,
    from: "        return { outcome: 'done', name: renamed.name };",
    to: "        console.log('the phone renamed a session');\n        return { outcome: 'done', name: renamed.name };",
    needs: ['gate']
  },
  {
    n: 'RN8c',
    rule: 'RN8',
    name: 'a rename sentence asking for Face ID',
    why: 'D8, his rulings ("Only for End", "No Face ID, just confirm"): a rename asks no owner check, so no word in its path names one.',
    file: POCKET_WRITES,
    from: "      if (core === null) return { outcome: 'failed', sentence: RENAME_FAILED };",
    to: "      if (core === null) return { outcome: 'failed', sentence: 'Confirm with Face ID, then try again.' };",
    needs: ['gate']
  },
  {
    n: 'RN9a',
    rule: 'RN9',
    name: 'the name bound moved to 200',
    why: 'D5: the bound is 120 UTF-16 units, the Mac sheet’s own field; a phone that stores 200 stores a name the desk cannot type.',
    file: SESSION_NAMES,
    from: 'export const SESSION_NAME_MAX_UNITS = 120;',
    to: 'export const SESSION_NAME_MAX_UNITS = 200;',
    needs: ['gate']
  },
  {
    n: 'RN9b',
    rule: 'RN9',
    alsoRed: ['hostile'],
    name: 'U+2028 let through the name rule',
    why: 'D5: a line separator in a name breaks the row it is drawn on and the alert title it heads; refused, a phone is told so in words.',
    file: SESSION_NAMES,
    from: '  return unit === 0x2028 || unit === 0x2029; // line and paragraph separators',
    to: '  return unit === 0x2029; // line and paragraph separators',
    needs: ['gate', 'hostile']
  },
  {
    n: 'RN9c',
    rule: 'RN9',
    name: 'the empty-name sentence reworded',
    why: '§5.1: the rule’s first sentence is the Mac’s own throw of a blank name, byte for byte, so the phone and the desk say one thing; reworded, the two drift.',
    file: SESSION_NAMES,
    from: "export const SESSION_NAME_EMPTY = 'Session name cannot be empty.';",
    to: "export const SESSION_NAME_EMPTY = 'Give the session a name.';",
    needs: ['gate']
  },
  {
    n: 'RN9d',
    rule: 'RN9',
    name: 'the name rule read by the Mac’s own rename too',
    why: '§4.3 step 1, §12: on the Mac the door’s verb alone reads the rule, and the Mac’s own Rename keeps its rules; read there too, the desk refuses a name it stored the day before.',
    file: CORE,
    from: "    if (input.name.trim().length === 0) {\n      throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');\n    }",
    to: "    if (sessionNameRefusal(input.name) !== null) {\n      throw gmuxError('INVALID_INPUT', 'Session name cannot be empty.');\n    }",
    needs: ['gate']
  },
  {
    n: 'RN9e',
    rule: 'RN9',
    name: 'a pattern in the name rule',
    why: 'D5: the rule reads one code unit at a time, so its Swift copy can be held to it unit for unit; a pattern is a second grammar nobody compares.',
    file: SESSION_NAMES,
    from: '  if (unit <= 0x1f) return true; // C0, TAB, LF and CR included',
    to: '  if (/[\\u0000-\\u001f]/.test(String.fromCharCode(unit))) return true; // C0, TAB, LF and CR included',
    needs: ['gate']
  },
  {
    n: 'RN10a',
    rule: 'RN10',
    name: 'the rename offer made whatever was allowed',
    why: 'D13, §4.2 step 6: a Mac whose Allow waits offers no Rename; offering one draws a row whose write the door then refuses 404, with no words.',
    file: CAPABILITIES,
    from: 'renameOffer: (session) => pocketHost?.renameAllowed() === true && pocketWrites.renameOffer(session),',
    to: 'renameOffer: (session) => pocketWrites.renameOffer(session),',
    needs: ['gate']
  },
  {
    n: 'RN10b',
    rule: 'RN10',
    name: 'renames put after start',
    why: 'D2, D12, NS9: renames sits beside start and before it, so start stays the Sessions answer’s last key and a fault in one never hides the other.',
    file: ROUTES,
    from: "        ...(facts.renames?.() === true ? { renames: true } : {}),\n        ...(start !== undefined ? { start } : {})",
    to: "        ...(start !== undefined ? { start } : {}),\n        ...(facts.renames?.() === true ? { renames: true } : {})",
    needs: ['gate']
  },
  {
    n: 'RN10c',
    rule: 'RN10',
    name: 'a far rename’s warning logging the error’s text',
    why: '§4.3 step 7: an exec error’s text carries the command, and so the name a phone typed; a warning logs the error’s code and never its text.',
    file: REMOTE_SESSIONS,
    from: "        `${gmuxErrorPayloadOf(err)?.code ?? 'unknown'}`\n    );\n  });",
    to: "        `${(err as Error).message}`\n    );\n  });",
    needs: ['gate']
  },
  {
    n: 'RN10d',
    rule: 'RN10',
    name: 'renameAllowed answering yes',
    why: 'D13, §4.2 step 6: renameAllowed is the served set’s own answer; a constant yes offers Rename and Name on a Mac whose Allow waits.',
    file: IPC,
    from: "  renameAllowed(): boolean {\n    return this.routeServed('rename');",
    to: '  renameAllowed(): boolean {\n    return true;',
    needs: ['gate']
  },
  {
    n: 'RN10e',
    rule: 'RN10',
    name: 'a row’s rename set whatever the offer answered',
    why: 'D14: a row carries rename exactly when the one implementation answered exactly true; set on the facts’ presence alone, every row offers Rename, the removed and the far ended among them.',
    file: ROUTES,
    from: "    // answered exactly true, which it asks only while `rename` is served.\n    ...(facts.renameOffer?.(session) === true ? { rename: true } : {})",
    to: "    // answered exactly true, which it asks only while `rename` is served.\n    ...(facts.renameOffer !== undefined ? { rename: true } : {})",
    needs: ['gate']
  },
  {
    n: 'RN10f',
    rule: 'RN10',
    name: 'the production facts dropping the rename offer',
    why: '§4.2 step 6: createPocketFacts hands the routes the very read it was handed; dropped, no row ever offers Rename, and a phone a person allowed shows none.',
    file: FACTS,
    from: '    ...(deps.renameOffer !== undefined ? { renameOffer: deps.renameOffer } : {}),\n',
    to: '',
    needs: ['gate']
  },
  // The clauses Phase 349 widened, one arm each.
  {
    n: 'R2r',
    rule: 'R2',
    name: 'the rename row claiming to be a read',
    why: 'a row that says it is a read and is not a GET is a write nobody counted; the writes are exactly the eight (§4.1 step 2).',
    file: TABLE,
    from: "{ id: 'rename', method: 'POST', path: '/v1/rename', reads: false,",
    to: "{ id: 'rename', method: 'POST', path: '/v1/rename', reads: true,",
    needs: ['gate']
  },
  {
    n: 'R3r',
    rule: 'R3',
    name: 'the door’s write path naming the Mac’s own rename',
    why: 'his request of 2026-10-19: the door reaches a rename only through PocketWrites.rename, implemented outside its directory after the gate and the one name rule; a door that names renameSession holds the verb itself.',
    file: WRITES,
    from: "const RENAME_ACT_FAILED: PocketRenameOutcome = Object.freeze({ outcome: 'failed', sentence: RENAME_FAILED });",
    to: "const RENAME_ACT_FAILED: PocketRenameOutcome = Object.freeze({ outcome: 'failed', sentence: RENAME_FAILED });\nexport const P349_MAC_RENAME = 'renameSession';",
    needs: ['gate']
  },
  {
    n: 'R4r',
    rule: 'R4',
    alsoRed: ['RN1'],
    name: 'the rename row at another path',
    why: '§2.4, §7.1: the table’s membership is pinned at fifteen, 3ba0fec5…; a route moved is a visible edit to the pin, and the phone’s rename would answer 404.',
    file: TABLE,
    from: "{ id: 'rename', method: 'POST', path: '/v1/rename',",
    to: "{ id: 'rename', method: 'POST', path: '/v1/renames',",
    needs: ['gate']
  },
  {
    n: 'X1r',
    rule: 'X1',
    name: 'the rename’s settle function awaiting before it starts the rename',
    why: '§4.2 step 3: the act starts in the statement after the last check; an await in its settle function is a window a removed phone’s rename acts through.',
    file: WRITES,
    from: 'function renameSettled(start: () => Promise<PocketRenameOutcome>, write: string): Promise<Acted> {\n  try {',
    to: 'async function renameSettled(start: () => Promise<PocketRenameOutcome>, write: string): Promise<Acted> {\n  await Promise.resolve();\n  try {',
    needs: ['gate']
  },
  {
    n: 'X2r',
    rule: 'X2',
    alsoRed: ['RN2'],
    name: 'the rename’s name parsed a second time',
    why: '§4.2 step 1: a write body is parsed ONCE, through objectOf, inside a try; a second parse reads bytes the first never vouched for.',
    file: WRITES,
    from: "  const name = value['name'];\n  if (write === '' || !isSessionId(session) || typeof name !== 'string')",
    to: "  const name = JSON.parse(JSON.stringify(value['name'])) as unknown;\n  if (write === '' || !isSessionId(session) || typeof name !== 'string')",
    needs: ['gate']
  },
  {
    n: 'X3r',
    rule: 'X3',
    name: 'a rename keyed in the ledger as a paste',
    why: 'build/p318/SPEC.md D4: the same write id under another verb is its own write; keyed as a paste, a rename whose id a paste used is answered with the paste’s record and renames nothing.',
    file: WRITES,
    from: '    const key = keyOf(verifiedPhone, verb, parsed.write);',
    to: "    const key = keyOf(verifiedPhone, verb === 'rename' ? 'paste' : verb, parsed.write);",
    needs: ['gate']
  },
  {
    n: 'X4r',
    rule: 'X4',
    alsoRed: ['hostile'],
    name: 'a rename that skips the session’s in-flight claim',
    why: '§4.2 step 3: one write is in flight per session ACROSS verbs, so an End and a rename never overlap on one session; a rename that skips the check renames a session an End is still ending.',
    file: WRITES,
    // PHASE 377 (build/p377/SPEC.md D12): the session's ask sits under seen.
    from: '    if (phonesInFlight.has(verifiedPhone) || (seen && sessionsInFlight.has(session))) {',
    to: "    if (phonesInFlight.has(verifiedPhone) || (verb !== 'rename' && seen && sessionsInFlight.has(session))) {",
    needs: ['gate', 'hostile']
  },
  {
    n: 'X5r',
    rule: 'X5',
    name: 'a rename retried in its thrown handler',
    why: '§4.3 step 4: renameSession is called once, inside rename, right after the verdict; a retry after INVALID_INPUT renames a far row that just left its machine’s list.',
    file: POCKET_WRITES,
    from: '      } catch (err) {\n        return renameThrownOutcome(err);\n      }',
    to: '      } catch (err) {\n        await core.renameSession({ sessionId: input.sessionId, name: trimmedSessionName(input.name) });\n        return renameThrownOutcome(err);\n      }',
    needs: ['gate']
  },
  {
    n: 'X6r',
    rule: 'X6',
    name: 'a literal sentence handed to the rename’s answer',
    why: '§5.1: every sentence the write path says is a named constant from the copy modules; a literal is a sentence nobody reviewed and no gate holds.',
    file: WRITES,
    from: "  return { outcome: 'failed', answer: renameAnswer(write, 'failed', null, RENAME_FAILED, null) };\n}",
    to: "  return { outcome: 'failed', answer: renameAnswer(write, 'failed', null, 'It did not rename.', null) };\n}",
    needs: ['gate']
  },
  {
    n: 'X12r',
    rule: 'X12',
    alsoRed: ['RN1'],
    name: 'the Allow line’s rename clause widened to every session',
    why: 'D10: the line names what each write lets a phone do in its own words, "rename a session"; a clause never widens under its id.',
    file: PAIRING,
    from: "  rename: 'rename a session'",
    to: "  rename: 'rename sessions'",
    needs: ['gate']
  },
  {
    n: 'Y1r',
    rule: 'Y1',
    alsoRed: ['R2', 'Z2', 'RN1'],
    name: 'the caps object without rename',
    why: 'D6: every write has its own cap in the closed caps object; without one the door has no number to drop a rename body at.',
    file: LIMITS,
    from: 'paste: 131_072, rename: 2_048 }',
    to: 'paste: 131_072 }',
    needs: ['gate']
  },
  {
    n: 'NS1r',
    rule: 'NS1',
    name: 'the face’s rename row said before its paste row',
    why: 'D10: the face says start, then remove, then paste, then rename, in the order the phases added them, as the Allow line does.',
    file: SHARED,
    from: "  paste: 'paste into a session',\n  // PHASE 349 (build/p349/SPEC.md D10): Rename's.\n  rename: 'rename sessions'\n",
    to: "  // PHASE 349 (build/p349/SPEC.md D10): Rename's.\n  rename: 'rename sessions',\n  paste: 'paste into a session'\n",
    needs: ['gate']
  },
  {
    n: 'NS11r',
    rule: 'NS11',
    alsoRed: ['X5'],
    name: 'PocketWrites without rename',
    why: '§4.2 step 4: PocketWrites holds exactly the eight writes; without rename the door holds a route no member answers.',
    file: ROUTES,
    from: '  rename(input: { sessionId: string; name: string }): Promise<PocketRenameOutcome>;\n}',
    to: '}',
    needs: ['gate']
  },
  {
    n: 'AR9r',
    rule: 'AR9',
    alsoRed: ['RN1'],
    name: 'the ledger’s rename row given another cap',
    why: '333.12 D12, D6: an allowed id’s meaning is written once, and its cap is the door’s.',
    file: LEDGER,
    from: "path: '/v1/rename', reads: false, signed: true, windowOnly: false, bodyCap: 2048,",
    to: "path: '/v1/rename', reads: false, signed: true, windowOnly: false, bodyCap: 4096,",
    needs: ['gate']
  },
  {
    n: 'AF2r',
    rule: 'AF2',
    alsoRed: ['RN1'],
    name: 'the face’s rename row reworded',
    why: 'D10: the face says each route in its own short words, once; a reworded row is a fact the face no longer says as the Allow line does.',
    file: SHARED,
    from: "  rename: 'rename sessions'\n",
    to: "  rename: 'rename the sessions'\n",
    needs: ['gate']
  },
  {
    n: 'Z1r',
    rule: 'Z1',
    alsoRed: ['RN1'],
    name: 'rename taken off the door’s write list',
    why: '§4.1 step 2: the door hands main a write only for an id on its own list; off it, every rename is refused with no words.',
    file: WIRE,
    from: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'];",
    to: "const WRITE_ROUTES: readonly DoorWriteRoute[] = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste'];",
    needs: ['gate']
  },
  {
    n: 'G1r',
    rule: 'G1',
    alsoRed: ['hostile'],
    name: 'a log line naming the rename’s name',
    why: '§6 item 1, G1: a name a phone typed is a person’s words, as a message is, and no log line holds one; read off the code, so err.name and the word in prose stay clean.',
    file: WRITES,
    from: '      logWrite(verb, done.outcome, session, pending.at, keysLoggedAt);\n',
    to: "      logWrite(verb, done.outcome, session, pending.at, keysLoggedAt);\n      if (parsed.verb === 'rename') pocketLog.info(`the phone's rename: named`, { session, name: parsed.name });\n",
    needs: ['gate', 'hostile']
  },
  {
    n: 'RNHw',
    rule: 'hostile',
    name: 'the rename cap read one byte short in main',
    why: 'D6: a body of exactly 2,048 bytes is inside the cap the door holds, so main reads it and answers the name in words; one byte short, the body the door let through is refused malformed, in no words.',
    file: WRITES,
    from: '  if (body.byteLength > POCKET_WRITE_BODY_CAPS.rename) return { ok: false, write };',
    to: '  if (body.byteLength >= POCKET_WRITE_BODY_CAPS.rename) return { ok: false, write };',
    needs: ['gate', 'hostile']
  },
  // ---------------------------------------------------------------------------
  // PHASE 350 (build/p350/SPEC.md §7.2, §7.3): scroll back a full-screen agent
  // from the phone. The two page keys, the offer, the door's copy, the grace
  // and its wiring, and the hostile client's PK attack.
  // ---------------------------------------------------------------------------
  {
    n: 'Z3p',
    rule: 'Z3',
    name: 'the page keys swapped in the contract',
    why: 'D24: Page Up and Page Down are appended in that order after the 35, which keep their order and their index; the phone reads the contract word for word and in its order.',
    file: SHARED,
    from: "  'PPage', 'NPage'\n] as const;",
    to: "  'NPage', 'PPage'\n] as const;",
    needs: ['gate']
  },
  {
    n: 'Z3q',
    rule: 'Z3',
    name: 'Home taken beside the two pages',
    why: '§13: no Home, End, function key, Alt or modified arrow; the phone sends the same two keys to every program and nothing a third.',
    file: SHARED,
    from: "  'PPage', 'NPage'\n] as const;",
    to: "  'PPage', 'NPage', 'Home'\n] as const;",
    needs: ['gate']
  },
  {
    n: 'Z3r',
    rule: 'Z3',
    alsoRed: ['hostile', 'pages'],
    name: 'Page Down dropped from the contract',
    why: 'D4: a pull up past the bottom sends one Page Down; without the name the door answers it malformed and the phone can page one way only.',
    file: SHARED,
    from: "  'PPage', 'NPage'\n] as const;",
    to: "  'PPage'\n] as const;",
    needs: ['gate', 'hostile', 'pages']
  },
  {
    n: 'Z3s',
    rule: 'Z3',
    alsoRed: ['hostile', 'pages'],
    name: 'a page let beside text in the parse',
    why: 'D4, §7.3 PK2: a page is the one item of its write, as every named key but BSpace is; beside text in the same read it is Meta, or a stray ~.',
    file: WRITES,
    from: "if (keys.length > 1 && keys.some((key) => 'k' in key && key.k !== 'BSpace')) return { ok: false, write };",
    to: "if (keys.length > 1 && keys.some((key) => 'k' in key && key.k !== 'BSpace' && key.k !== 'PPage')) return { ok: false, write };",
    needs: ['gate', 'hostile', 'pages']
  },
  {
    n: 'Z3t',
    rule: 'hostile',
    name: 'a key name read with its case folded',
    why: '§7.3 PK3: the names are tmux’s own, by identity; ppage or NPAGE folded into a page is a key nobody named.',
    file: WRITES,
    from: '      if (known === name) return { k: known };',
    to: "      if (typeof name === 'string' && known.toLowerCase() === name.toLowerCase()) return { k: known };",
    needs: ['gate', 'hostile']
  },
  {
    n: 'Z8p',
    rule: 'Z8',
    alsoRed: ['pages'],
    name: 'the grace stamped for every key that typed',
    why: 'D9: the grace is for a page’s redraw; stamped for every key, an agent answering his typing reads idle for 2.5 s.',
    file: SCREEN_KEYS,
    from: 'if (result.any && isOnePage(input.keys)) {',
    to: 'if (result.any) {',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z8q',
    rule: 'Z8',
    alsoRed: ['pages'],
    name: 'isOnePage answering yes for any lone named key',
    why: 'D9: exactly one PPage or NPage item is a page; any other lone key is typing, and its answer is work.',
    file: SCREEN_KEYS,
    from: "return only !== undefined && 'k' in only && (only.k === 'PPage' || only.k === 'NPage');",
    to: "return only !== undefined && 'k' in only;",
    needs: ['gate', 'pages']
  },
  {
    n: 'Z8r',
    rule: 'Z8',
    alsoRed: ['pages'],
    name: 'the grace never stamped',
    why: 'D9, M5: without it an idle program read from its screen read working for five ticks after one page, so paging made a session look busy.',
    file: SCREEN_KEYS,
    from: "        try {\n          deps.noteRepaint?.(id);\n        } catch {\n          // The clock is the desk's; a page typed stays typed.\n        }\n",
    to: '',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z8s',
    rule: 'Z8',
    name: 'the grace stamped before the act',
    why: 'D9: the grace answers a page that was typed; stamped before the act, a refused page still quiets the session.',
    file: SCREEN_KEYS,
    from: '      deps.onLastCheck?.(id);\n',
    to: '      deps.onLastCheck?.(id);\n      deps.noteRepaint?.(id);\n',
    needs: ['gate']
  },
  {
    n: 'Z11p',
    rule: 'Z11',
    alsoRed: ['pages'],
    name: 'the door copying no offer',
    why: 'D6: the composer offers the page and the door copies the answer field by field; dropped there, no phone ever pages.',
    file: ROUTES,
    from: '  if (screen.pages === true) body.pages = true;\n',
    to: '',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z11q',
    rule: 'Z11',
    name: 'the door copying whatever pages it was handed',
    why: '§7.2 Z11: the literal true and only when the composer set it, so the wire never carries false or a value the watcher added.',
    file: ROUTES,
    from: 'if (screen.pages === true) body.pages = true;',
    to: 'if (screen.pages !== undefined) body.pages = screen.pages;',
    needs: ['gate']
  },
  {
    n: 'Z11r',
    rule: 'Z11',
    alsoRed: ['pages'],
    name: 'the offer behind the paste’s served gate',
    why: '§0.1 item 11: keys is legacy-allowed, so the offer needs no served gate; behind paste’s, a Mac whose paste waits for its Allow never pages.',
    file: ROUTES,
    from: 'if (screen.pages === true) body.pages = true;',
    to: 'if (pasteServed && screen.pages === true) body.pages = true;',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z31a',
    rule: 'Z31',
    alsoRed: ['pages'],
    name: 'the offer composed nowhere',
    why: 'D6: the Mac says when; with no offer the phone never sends a page and a full-screen program has nothing above its rows.',
    file: SCREEN_COMPOSE,
    from: '  if (display.alternate && extra.typable) screen.pages = true;\n',
    to: '',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z31b',
    rule: 'Z31',
    alsoRed: ['pages'],
    name: 'the offer on every screen that takes keys',
    why: 'D6: an inline picture pages its history on the phone; offered a page there, a pull would type a key into a shell prompt.',
    file: SCREEN_COMPOSE,
    from: 'if (display.alternate && extra.typable) screen.pages = true;',
    to: 'if (extra.typable) screen.pages = true;',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z31c',
    rule: 'Z31',
    alsoRed: ['pages'],
    name: 'the offer on this Mac alone',
    why: 'D1: a full-screen program on another machine pages by the pull too, across the existing carriage; this Mac alone leaves his Mac Pro with nothing.',
    file: SCREEN_COMPOSE,
    from: 'if (display.alternate && extra.typable) screen.pages = true;',
    to: 'if (display.alternate && extra.typable && extra.local === true) screen.pages = true;',
    needs: ['gate', 'pages']
  },
  {
    n: 'Z31d',
    rule: 'Z31',
    name: 'a revision part added for the offer',
    why: '§0.1 item 12: the display line already names the alternate screen, so the offer moves with the revision and no part is added.',
    file: SCREEN_WATCH,
    from: "    typable ? '1' : '0',\n    ...(marks === '' ? [] : ['marks', marks])",
    to: "    typable ? '1' : '0',\n    reading.display.alternate ? 'pages' : '',\n    ...(marks === '' ? [] : ['marks', marks])",
    needs: ['gate']
  },
  {
    n: 'Z31e',
    rule: 'Z31',
    name: 'PocketScreen.pages made required',
    why: 'D6, D12: absent reads false, so a Mac older than this phase never offers a page and an older phone ignores it; a required field moves the wire.',
    file: SHARED,
    from: '  pages?: boolean;\n',
    to: '  pages: boolean;\n',
    needs: ['gate']
  },
  {
    n: 'Z32a',
    rule: 'Z32',
    name: 'the grace wired to the status funnel',
    why: 'D23: the grace is the reflow clock noteGeometryChange stamps, never a second noteUserInput, which moves the question id.',
    file: CAPABILITIES,
    from: 'noteRepaint: (sessionId) => pocketCore?.activity.noteGeometryChange(sessionId),',
    to: 'noteRepaint: (sessionId) => pocketCore?.activity.noteUserInput(sessionId),',
    needs: ['gate']
  },
  {
    n: 'Z32b',
    rule: 'Z32',
    name: 'the grace not handed to the keys verb',
    why: 'D23: the verb stamps the grace through its deps; unwired, every page reads as work in production while the tests stay green.',
    file: CAPABILITIES,
    from: '    noteRepaint: (sessionId) => pocketCore?.activity.noteGeometryChange(sessionId),\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'Z32c',
    rule: 'Z32',
    name: 'the grace handed to the paste as well',
    why: 'D9: a paste is his words arriving, which is work; only a page’s redraw is discounted.',
    file: CAPABILITIES,
    from: '  const screenPaste = createScreenPaste({\n    core: () => pocketCore,\n',
    to: '  const screenPaste = createScreenPaste({\n    noteRepaint: (sessionId: string) => pocketCore?.activity.noteGeometryChange(sessionId),\n    core: () => pocketCore,\n',
    needs: ['gate']
  },
  {
    // THE FIX ROUND (build/p350/SPEC.md §As built, "The fix round").
    n: 'Z31f',
    rule: 'Z31',
    alsoRed: ['hostile', 'pages'],
    name: 'a page typed off the alternate screen',
    why: 'The fix round: a page the phone sent against a full-screen picture whose program has since left it lands in the shell as a ~ on his command line, two where the terminal echoes it, and his next command fails; the offer’s condition is asked again of the fresh screen.',
    file: SCREEN_KEYS,
    from: "      if (isOnePage(input.keys) && !fresh.display.alternate) {\n        return refused('changed', LIFECYCLE_SESSION_CHANGED);\n      }\n",
    to: '',
    needs: ['gate', 'hostile', 'pages']
  },
  {
    // THE FIX ROUND: the offer at the cap, in the composer.
    n: 'Z31g',
    rule: 'pages',
    name: 'the composer answering large a picture the offer alone put over the cap',
    why: 'The fix round: the offer adds 13 bytes, so a full-screen picture within 13 bytes of the 1 MiB cap read large where the build before served it; one over the cap by the offer alone is composed without it.',
    file: SCREEN_COMPOSE,
    from: "  if (over > 0) {\n    // PHASE 350 FIX ROUND. The offer's own bytes never make `large` a picture\n",
    to: "  if (over > 0) return 'large';\n  if (over > 0) {\n    // PHASE 350 FIX ROUND. The offer's own bytes never make `large` a picture\n",
    needs: ['pages']
  },
  {
    // THE FIX ROUND: the offer at the cap, in the door.
    n: 'Z11s',
    rule: 'pages',
    name: 'the door answering large an answer the offer alone put over the cap',
    why: 'The fix round: the whole answer is held to the 1 MiB cap with the offer in it, so an answer within 13 bytes of it read large where the build before served it; one over the cap by the offer alone is served without it.',
    file: ROUTES,
    from: "  if (over > 0) {\n    // PHASE 350 FIX ROUND. The page offer's own bytes never make `large` an\n",
    to: "  if (over > 0) return absent('large');\n  if (over > 0) {\n    // PHASE 350 FIX ROUND. The page offer's own bytes never make `large` an\n",
    needs: ['pages']
  },
  {
    n: 'PK4a',
    rule: 'hostile',
    alsoRed: ['pages'],
    name: 'a page typed against a stale question picture',
    why: '§7.3 PK4, D8: a page over a list can move its highlight, so a page against a picture whose turn moved is refused changed with nothing typed, as any key is.',
    file: SCREEN_KEYS,
    from: '        (asking || input.dialog !== null) &&\n',
    to: '        !isOnePage(input.keys) && (asking || input.dialog !== null) &&\n',
    needs: ['gate', 'hostile', 'pages']
  },
  {
    n: 'PK5a',
    rule: 'hostile',
    name: 'a replayed page typed again',
    why: '§7.3 PK5: the same write id signed afresh is answered from the record and pages once; a write path that forgets what it recorded pages twice for one pull.',
    file: WRITES,
    from: "    if (known !== undefined && known.state === 'recorded') {\n      // Answered again, acting on nothing, and carrying what it recorded.",
    to: "    if (known !== undefined && known.state === ('never' as string)) {\n      // Answered again, acting on nothing, and carrying what it recorded.",
    needs: ['gate', 'hostile']
  },
  // PHASE 368 (build/p368/SPEC.md §4.2): the width table and the joining
  // rules moved to src/shared, and Z12 holds a second table. Each arm breaks
  // one clause where the files now live.
  {
    n: 'Z12d',
    rule: 'Z12',
    name: 'the 3.6a width table computed at run time',
    why: 'build/p368/SPEC.md §4.2, D7: a width table is data generated from the measurement, never computed, so the widths a session on a 3.6a server is drawn at cannot move with the runtime that computes them.',
    file: SHARED_CELL_WIDTHS,
    from: /(const SCANNED_36A: readonly number\[\] = Object\.freeze\(\[[\s\S]*?\n\])\);/,
    to: (_match, literal) => `${literal}.map((n) => n));`,
    needs: ['gate']
  },
  {
    n: 'Z12e',
    rule: 'Z12',
    name: 'a range dropped from the 3.6a width table',
    why: 'build/p368/SPEC.md §4.2, D7: the table is the measurement whole, 937 ranges; one range short draws every code point it held at the width of the range beside it.',
    file: SHARED_CELL_WIDTHS,
    from: 'const SCANNED_36A: readonly number[] = Object.freeze([\n  32, 126, 1, ',
    to: 'const SCANNED_36A: readonly number[] = Object.freeze([\n  ',
    needs: ['gate']
  },
  {
    n: 'Z12j',
    rule: 'Z12',
    name: 'a range dropped from the 3.7b width table',
    why: 'build/p368/SPEC.md §4.2: the 3.7b table is held whole too, 925 ranges, where the rule before asked only for 900 elements and would have read this green.',
    file: SHARED_CELL_WIDTHS,
    from: 'const SCANNED: readonly number[] = Object.freeze([\n  32, 126, 1, ',
    to: 'const SCANNED: readonly number[] = Object.freeze([\n  ',
    needs: ['gate']
  },
  {
    n: 'Z12k',
    rule: 'Z12',
    name: 'the joining rules read a file, where they now live',
    why: 'build/p368/SPEC.md §4.2: the composer is pure wherever its modules live; the rule reads src/shared/cells.ts since the move, and this proves it reads it.',
    file: SHARED_CELLS,
    from: "import { cellWidthIn, type CellWidthTable } from './cell-widths';",
    to: "import { cellWidthIn, type CellWidthTable } from './cell-widths';\nimport { readFileSync as p368ReadFile } from 'node:fs';\nvoid p368ReadFile;",
    needs: ['gate']
  },
  {
    n: 'Z7x',
    rule: 'Z7',
    name: 'the width table logs, where it now lives',
    why: 'D41: nothing that reads a screen logs, and the width table and the joining rules read every cell of one; Z7 reads them in src/shared since Phase 368.',
    file: SHARED_CELL_WIDTHS,
    from: 'export function cellWidthsForServer(version: string | null): CellWidthTable | null {\n',
    to: 'export function cellWidthsForServer(version: string | null): CellWidthTable | null {\n  console.log(version);\n',
    needs: ['gate']
  },
  {
    n: 'Z8x',
    rule: 'Z8',
    name: 'the joining rules set a status, where they now live',
    why: 'D23: in the Screen only the keys and paste verbs move a status, once each; Z8 reads the joining rules in src/shared since Phase 368.',
    file: SHARED_CELLS,
    from: 'export function nextCell(state: CellState, cp: number, table: CellWidthTable): CellStep {\n',
    to: 'export function nextCell(state: CellState, cp: number, table: CellWidthTable): CellStep {\n  (globalThis as unknown as { setStatus?: (s: string) => void }).setStatus?.(\'needs_input\');\n',
    needs: ['gate']
  },
  {
    n: 'Z9h',
    rule: 'Z9',
    name: 'the joining rules name a size, where they now live',
    why: 'his ruling 2, D7: nothing the Screen reads with sizes anything; Z9 reads the joining rules in src/shared since Phase 368.',
    file: SHARED_CELLS,
    from: "const TAB = '\\t';",
    to: "const TAB = '\\t';\nexport const P368_SIZE = ['resize-window', '-x', '80'];",
    needs: ['gate']
  },
  // PHASE 325.1 (build/p3251/SPEC.md D3251-8, D3251-15): Z7's one more road a
  // verb, main's record of what he typed, each clause of it broken once.
  {
    n: 'Z7t',
    rule: 'Z7',
    name: 'the paste’s text handed to the record a second time',
    why: 'D3251-15: a paste’s text reaches main’s record of what he typed ONCE, after the act; a second read of it is a second road for his words.',
    file: SCREEN_PASTE,
    from: "          deps.noteOwnWords?.(id, `${opens}${input.text.replace(LINE_FEED, '\\r')}${closes}`);\n",
    to: "          deps.noteOwnWords?.(id, `${opens}${input.text.replace(LINE_FEED, '\\r')}${closes}`);\n          deps.noteOwnWords?.(id, input.text);\n",
    needs: ['gate']
  },
  {
    n: 'Z7y',
    rule: 'Z7',
    name: 'the paste’s text handed to the record before the act',
    why: 'D3251-15: the record is handed a paste only once it landed; handed before the act, a paste tmux then failed would still sit on the record as his words.',
    file: SCREEN_PASTE,
    // The writer's block (its markers chosen first, since his second ruled round) moved from after the
    // funnel to before the bump: still once, now before run(.
    from: /(      deps\.turns\.bump\(id, 'phone'\);\n)([\s\S]*?)(        \/\/ PHASE 325\.1 \(D3251-8\): what landed[^\n]*\n[^\n]*\n[^\n]*\n        const \[opens, closes\][^\n]*\n        try \{\n          deps\.noteOwnWords\?\.\(id, `\$\{opens\}\$\{input\.text\.replace\(LINE_FEED, '\\r'\)\}\$\{closes\}`\);\n        \} catch \{\n[^\n]*\n        \}\n)/,
    to: (_m, bump, between) => `      deps.noteOwnWords?.(id, input.text.replace(LINE_FEED, '\\r'));\n${bump}${between}`,
    needs: ['gate']
  },
  {
    n: 'Z7z',
    rule: 'Z7',
    name: 'what a keys write typed handed to the measuring seam as well',
    why: 'D3251-15: ownBytesOf’s answer goes to main’s record of what he typed and nowhere else; the seam is a probe’s, and his words are not.',
    file: SCREEN_KEYS,
    from: '      deps.onLastCheck?.(id);',
    to: '      deps.onLastCheck?.(id + ownBytesOf(input.keys));',
    needs: ['gate']
  },
  {
    n: 'Z7v',
    rule: 'Z7',
    name: 'a text item’s characters pushed onto an argv',
    why: 'D18, D3251-15: a text item reaches tmux only as its hex bytes; an argv built by push( was a road the rule could not see, and a .t is now pushed only inside ownBytesOf, for main’s record.',
    file: SCREEN_KEYS,
    from: "    const bytes = Buffer.from(item.t, 'utf8');",
    to: "    const typed: string[] = ['send-keys', '-t', pane];\n    typed.push(item.t);\n    out.push(typed);\n    const bytes = Buffer.from(item.t, 'utf8');",
    needs: ['gate']
  },
  {
    n: 'Z7u',
    rule: 'Z7',
    name: 'ownBytesOf pushing a text item’s characters twice',
    why: 'D3251-15: a text item’s .t reaches main’s record ONCE; a second push is a second copy of his words.',
    file: SCREEN_KEYS,
    from: '    else out.push(item.t);',
    to: '    else {\n      out.push(item.t);\n      out.push(item.t);\n    }',
    needs: ['gate']
  },
  // PHASE 325.1's fix round (build/p3251/SPEC.md §As built): Y15 lets through
  // ONE .replace( on a paste's text, the record's copy; the text the act types
  // is still his bytes exactly.
  {
    n: 'Y15x',
    rule: 'Y15',
    name: 'the paste’s typed text given the record’s line breaks',
    why: 'Phase 325.1’s fix round lets one .replace( on a paste’s text through Y15, the copy main’s record of what he typed is handed, which is never typed; the text the act types is his bytes exactly, so a paste whose line breaks became carriage returns before it was loaded is refused.',
    file: SCREEN_PASTE,
    from: '      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);',
    to: "      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text.replace(LINE_FEED, '\\r'));",
    needs: ['gate']
  },
  // PHASE 325.1's SECOND RULED ROUND (build/p3251/SPEC.md §As built, 2026-11-16):
  // the phone's paste is recorded whole when the program asked for bracketed
  // paste, read from tmux's #{bracket_paste_flag} by the act's own list just
  // before its paste-buffer -p, and the record's copy bracketed in a template.
  {
    n: 'PS4f',
    rule: 'PS4',
    alsoRed: ['hostile'],
    name: 'the bracketed-paste flag read after the paste instead of before it',
    why: 'His second ruled round reads the flag in the act’s own list just before paste-buffer -p, so it is the mode that paste was typed under and a list that fails there types nothing; read after the paste it reads the mode the program set once it had the paste.',
    file: SCREEN_PASTE,
    from: "const list = ['copy-mode', '-q', '-t', pane, ';', 'display-message', '-p', '-t', pane, BRACKET_PASTE_FLAG, ';', 'paste-buffer', '-p', '-d', '-b', name, '-t', pane];",
    to: "const list = ['copy-mode', '-q', '-t', pane, ';', 'paste-buffer', '-p', '-d', '-b', name, '-t', pane, ';', 'display-message', '-p', '-t', pane, BRACKET_PASTE_FLAG];",
    needs: ['gate', 'hostile']
  },
  {
    n: 'Y15t',
    rule: 'Y15',
    name: 'the paste’s typed text given the record’s line breaks inside a template',
    why: 'His second ruled round lets the record’s one .replace( through inside the template that brackets it, as the second argument of noteOwnWords(; the same template around the text the act loads is still a paste whose line breaks were changed before it was typed.',
    file: SCREEN_PASTE,
    from: '      name = await loadWords(run, PASTE_BUFFER_PREFIX, input.text);',
    to: "      name = await loadWords(run, PASTE_BUFFER_PREFIX, `${input.text.replace(LINE_FEED, '\\r')}`);",
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 377 (build/p377/SPEC.md §7.2, §7.3): a paired device has its own
  // limits. One arm per DS rule at least, each the SPEC's own §7.3 edit, and
  // the arms whose edit is the same as a vitest row's "red without it" (§7.1)
  // must also redden `devices`, which runs the phase's four vitest files in
  // the clone. Then one arm per clause the phase moved in an existing rule.
  // -------------------------------------------------------------------------
  {
    n: 'DS1a',
    rule: 'DS1',
    alsoRed: ['devices'],
    name: 'end added to the read-write level',
    why: 'D7 and his "leave those out": a level is one declared list, and End is in neither. A device held to a project at read-write would end its sessions (row A8).',
    file: DEVICE_SCOPE,
    from: "    'keys',\n    'paste'\n  ])",
    to: "    'keys',\n    'paste',\n    'end'\n  ])",
    needs: ['gate', 'devices']
  },
  {
    n: 'DS1b',
    rule: 'DS1',
    alsoRed: ['devices'],
    name: 'servedForDevice answers the level’s list rather than the door’s set narrowed by it',
    why: 'D7: a level only ever NARROWS what the door serves; answering the level’s own list serves a held device paste on a door whose Allow never named it (row A9).',
    file: DEVICE_SCOPE,
    from: '  return Object.freeze(doorServed.filter((id) => level.includes(id)));',
    to: '  return level;',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS1c',
    rule: 'DS1',
    alsoRed: ['devices'],
    name: 'keys added to the read level',
    why: 'D7: a device at Read types nothing; keys in its list is a read device that types (row C1).',
    file: DEVICE_SCOPE,
    from: "'sessions', 'screen', 'scrollback']),",
    to: "'sessions', 'screen', 'scrollback', 'keys']),",
    needs: ['gate', 'devices']
  },
  {
    n: 'DS2a',
    rule: 'DS2',
    alsoRed: ['devices'],
    name: 'the scope’s agent compared with startsWith',
    why: 'D1, his "only work for claude code sessions": the agent is the literal claude by ===, and a scope that says claudex or "claude " is not Claude Code (row A4).',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 380 (build/p380/SPEC.md D1, D2): the one test names both literals now.
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the reader's agent test is the one membership test (D1).
    from: '  if (!isPocketDeviceAgent(agent)) return null;',
    to: '  if (!isPocketDeviceAgent(agent) && !String(agent).startsWith(POCKET_DEVICE_AGENT)) return null;',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS2b',
    rule: 'DS2',
    alsoRed: ['devices'],
    name: 'the project compared case-folded',
    why: 'D1 and conformance:samefolder rule 23: a folder is compared by ===, never folded. On a case-sensitive volume /p1 and /P1 are two projects, and a fold shares the other one (row A10).',
    file: DEVICE_SCOPE,
    from: '    session.projectPath === scope.project',
    to: '    session.projectPath.toLowerCase() === scope.project.toLowerCase()',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS2c',
    rule: 'DS2',
    alsoRed: ['devices'],
    name: 'the session’s machine no longer asked',
    why: 'D1: a scope is a folder on THIS Mac; without the machine test a session on another machine in a folder of the same name is inside it (row A10).',
    file: DEVICE_SCOPE,
    from: '    session.machine === undefined &&\n',
    to: '',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS3a',
    rule: 'DS3',
    alsoRed: ['devices'],
    name: 'phoneRowOf keeps a row under phones that carries a scope',
    why: 'D4, §0.1 item 4: a scoped row read from phones is a FULL PHONE, everything the door serves, which is what 0.118.0 would make of it (row A7).',
    file: PAIRING,
    from: "  if (Object.prototype.hasOwnProperty.call(row, 'scope')) return null;\n",
    to: '',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS3b',
    rule: 'DS3',
    alsoRed: ['devices'],
    name: 'scopedPhones written always, an empty list when there is no held device',
    why: 'D3: a store with no held device is sealed as JSON.stringify(store), byte for byte the parent’s; an empty key moves every phone-only store’s bytes (row A6).',
    file: PAIRING,
    from: '  if (scoped.length === 0) return store;\n',
    to: '',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS3c',
    rule: 'DS3',
    name: 'a scope written by savePhones',
    why: 'D16: nothing in the shipping app writes a scope; a later phase’s invite writes one through a person’s Allow, never a press that keeps rows as it read them.',
    file: IPC,
    from: 'if (!this.writeStore({ ...store, phones: [...phones] })) return false;',
    to: "if (!this.writeStore({ ...store, phones: phones.map((p) => ({ ...p, scope: { project: '/', level: 'read' as const, agent: 'claude' as const } })) })) return false;",
    needs: ['gate']
  },
  {
    n: 'DS4a',
    rule: 'DS4',
    alsoRed: ['devices'],
    name: 'an element appended to every phone’s tuple, null for no scope',
    why: 'D5, §0.1 item 5: a store with no held device hashes to the parent’s ad177978…; an element for "no scope" moves every phone’s hash and asks every person again after the update (row A1).',
    file: PAIRING,
    from: '? [p.id, p.label, p.signingKey, p.exchangeKey, p.clientKey, p.pushToken, p.pushEnvironment]',
    to: '? [p.id, p.label, p.signingKey, p.exchangeKey, p.clientKey, p.pushToken, p.pushEnvironment, null]',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS4b',
    rule: 'DS4',
    name: 'the algorithm label moved to v4',
    why: 'D5: the label stays v3 so no stored phone’s record reads changed; a new label asks every person again for nothing they can see.',
    file: PAIRING,
    from: "= 'sha256-pocket-exec-v3'",
    to: "= 'sha256-pocket-exec-v4'",
    needs: ['gate']
  },
  {
    n: 'DS4c',
    rule: 'DS4',
    alsoRed: ['devices'],
    name: 'a held device drawn with the phone’s line as well as its own',
    why: 'D6, §5: the lines are exactly the hashed facts; a held device drawn as "Allows the phone" says it reaches everything (row A3).',
    file: PAIRING,
    from: '      lines.push(scopedDeviceLine(phone, phone.scope));\n      continue;\n',
    to: '      lines.push(scopedDeviceLine(phone, phone.scope));\n',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS5a',
    rule: 'DS5',
    alsoRed: ['devices'],
    name: 'the device’s ask after the signature removed',
    why: 'D8 (a): a held device’s write reaches the write path, and its read is composed, before anyone asks whether its level serves the route (row B7).',
    file: SERVER,
    from: "    // path and before a read is composed. A phone's answer is the door's.\n    if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');\n",
    to: "    // path and before a read is composed. A phone's answer is the door's.\n",
    needs: ['gate', 'devices']
  },
  {
    n: 'DS5b',
    rule: 'DS5',
    alsoRed: ['devices'],
    name: 'refusal 7’s device ask removed',
    why: 'D8 (b): a level lowered while a read was composed still sends the answer (row B7).',
    file: SERVER,
    from: "    if (!deps.routeServed(route.id)) return refuse('route');\n    if (!deps.deviceServes(verifiedPhone, route.id)) return refuse('route');\n",
    to: "    if (!deps.routeServed(route.id)) return refuse('route');\n",
    needs: ['gate', 'devices']
  },
  {
    n: 'DS5c',
    rule: 'DS5',
    alsoRed: ['Z13'],
    name: 'the read handed three arguments',
    why: 'D9: a read that does not know which device asked answers a held device as a phone.',
    file: SERVER,
    from: 'const body = await deps.answer(route, queryOf(request.target), closing, verifiedPhone);',
    to: 'const body = await deps.answer(route, queryOf(request.target), closing);',
    needs: ['gate']
  },
  {
    n: 'DS6a',
    rule: 'DS6',
    alsoRed: ['JS11'],
    name: 'one read not handed the device',
    why: 'D9: a read handed no id answers 404, or, once someone "fixes" that, a held device the phone’s whole list.',
    file: IPC,
    // RE-ANCHORED BY PHASE 381 (build/p381/SPEC.md D17): the blocked arm hands the query, the id still last.
    from: 'return routes.blocked(query, phoneId);',
    to: 'return routes.blocked(query);',
    needs: ['gate']
  },
  {
    n: 'DS6b',
    rule: 'DS6',
    alsoRed: ['devices'],
    name: 'no device answered through the phone’s set',
    why: 'D9: fail closed. A read for no id or an id no longer stored answers null; through the phone’s set it answers everything (row B8).',
    file: DEVICE_ROUTES,
    from: '    if (phoneId === undefined) return null;\n',
    to: '    if (phoneId === undefined) return phone;\n',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS6c',
    rule: 'DS6',
    alsoRed: ['devices'],
    name: 'a held device answered through the phone’s set',
    why: 'D9, D10: a held device reads every session the phone does (row B3).',
    file: DEVICE_ROUTES,
    from: '    if (device.scope === undefined) return phone;\n    return createPocketRoutes(scopedPocketFacts(deps.facts, device.scope, deps.served(phoneId)));',
    to: '    return phone;',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS6d',
    rule: 'DS6',
    alsoRed: ['devices'],
    name: 'deviceServes answers the door’s set for every device',
    why: 'D8: a held device at Read would be served keys, paste and every write the door serves (row B9).',
    file: IPC,
    from: '    return this.deviceRoutes(phoneId).includes(id);',
    to: '    return this.routeServed(id);',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS6e',
    rule: 'DS6',
    alsoRed: ['devices'],
    name: 'writeDevice hands a held device the phone’s writes',
    why: 'D11: a held device at read-write would type into any session on this Mac, its scope read by nothing (row C2).',
    file: IPC,
    from: 'scopedPocketWrites(this.deps.writes, sees)',
    to: 'this.deps.writes',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS7a',
    rule: 'DS7',
    alsoRed: ['devices'],
    name: 'a held device’s sessions unfiltered',
    why: 'D10: a held device lists every session on this Mac (row B2).',
    file: DEVICE_ROUTES,
    from: 'sessions: () => facts.sessions().filter((s) => sessionInScope(s, scope)),',
    to: 'sessions: () => facts.sessions(),',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS7b',
    rule: 'DS7',
    alsoRed: ['devices'],
    name: 'pasteAllowed passed through to a held device',
    why: 'D13: a device at Read is told it may paste, an offer its level does not serve (row B6).',
    file: DEVICE_ROUTES,
    from: "pasteAllowed: () => served.includes('paste') && facts.pasteAllowed?.() === true,",
    to: 'pasteAllowed: facts.pasteAllowed?.bind(facts),',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS7c',
    rule: 'DS7',
    alsoRed: ['devices'],
    name: 'a held device’s sessions read once, when its facts are built',
    why: 'D15: a session that left the scope while a screen poll was held would still be answered (row B5).',
    file: DEVICE_ROUTES,
    from: '    sessions: () => facts.sessions().filter((s) => sessionInScope(s, scope)),',
    to: '    sessions: ((list) => () => list)(facts.sessions().filter((s) => sessionInScope(s, scope))),',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS8a',
    rule: 'DS8',
    alsoRed: ['devices', 'hostile'],
    name: 'the session’s claim asked whether or not the device sees it',
    why: 'D12: a phone’s write in flight on a session outside a held device’s scope answers that device busy, which tells it the session exists (row C4, hostile SD9).',
    file: WRITES,
    from: '(seen && sessionsInFlight.has(session))',
    to: 'sessionsInFlight.has(session)',
    needs: ['gate', 'devices', 'hostile']
  },
  {
    n: 'DS8e',
    rule: 'DS8',
    name: 'the session’s claim made whether or not the device sees it',
    why: 'D12: a claim made for a session the device does not see is never released (its release is under seen), so the session reads busy to every phone after one held device’s write. Only DS8 reads it; no driven row writes that session a second time.',
    file: WRITES,
    from: '    if (seen) sessionsInFlight.add(session);\n',
    to: '    sessionsInFlight.add(session);\n',
    needs: ['gate']
  },
  {
    n: 'DS8b',
    rule: 'DS8',
    alsoRed: ['Y2', 'devices'],
    name: 'device.serves dropped from still',
    why: 'D8: a level lowered while a verb reads the session still types (row C5, hostile SD11).',
    file: WRITES,
    from: '!deps.shuttingDown() && !door.stopping() && deps.stillPaired(verifiedPhone) && deps.routeServed(verb) && device.serves(verb);',
    to: '!deps.shuttingDown() && !door.stopping() && deps.stillPaired(verifiedPhone) && deps.routeServed(verb);',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS8c',
    rule: 'DS8',
    alsoRed: ['devices'],
    name: 'the real id handed through to the phone’s verbs',
    why: 'D10: a held device at read-write types into a session outside its scope, or is told LIFECYCLE_SESSION_CHANGED for one the manifest holds (row C3).',
    file: DEVICE_WRITES,
    from: '(sees(sessionId) ? sessionId : POCKET_NO_SESSION)',
    to: 'sessionId',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS8d',
    rule: 'DS8',
    alsoRed: ['devices'],
    name: 'a message’s still handed on unwrapped',
    why: 'D15: a session that leaves the scope while the message is read is typed into anyway (row C6).',
    file: DEVICE_WRITES,
    from: 'writes.say({ sessionId: handed(input.sessionId), text: input.text }, held(still, input.sessionId))',
    to: 'writes.say({ sessionId: handed(input.sessionId), text: input.text }, still)',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS9',
    rule: 'DS9',
    alsoRed: ['devices'],
    name: 'the push skip removed',
    why: 'D14: his sessions’ names go to Apple only for a phone he paired, never for a device held to one project (row B9).',
    file: IPC,
    from: '      if (phone.scope !== undefined) continue;\n',
    to: '',
    needs: ['gate', 'devices']
  },
  {
    n: 'DS9b',
    rule: 'DS9',
    name: 'the renderer names the device routes',
    why: 'D20: the scope and the levels live in src/main/pocket/ alone; the contract does not move in this phase.',
    file: PHONE_SECTION,
    from: "import { gmuxBridge } from '../bridge';",
    to: "import { gmuxBridge } from '../bridge';\nconst P377_DEVICE = 'main/pocket/device-scope';\nvoid P377_DEVICE;",
    needs: ['gate']
  },
  // The clauses Phase 377 moved in existing rules.
  {
    n: 'Z13b',
    rule: 'Z13',
    name: 'the read handed the id the request carries rather than the one verified',
    why: 'D9: the device a read is composed for is the one its signature was verified for, never what the request says it is.',
    file: SERVER,
    from: 'const body = await deps.answer(route, queryOf(request.target), closing, verifiedPhone);',
    to: 'const body = await deps.answer(route, queryOf(request.target), closing, request.channel);',
    needs: ['gate']
  },
  {
    n: 'X9p',
    rule: 'X9',
    name: 'the write path’s deps regain writes beside the device',
    why: 'D11: the write path reaches writes only through the verified device; a second way in hands a held device the phone’s writes.',
    file: WRITES,
    from: '  device(phoneId: string): PocketWriteDevice;\n',
    to: '  device(phoneId: string): PocketWriteDevice;\n  writes?: PocketWrites;\n',
    needs: ['gate']
  },
  {
    n: 'Y2f',
    rule: 'Y2',
    name: 'still asks the device before the door-wide route',
    why: 'D8: the device’s ask is the fifth and last, after the door-wide one, the order of the last check.',
    file: WRITES,
    from: ' && deps.routeServed(verb) && device.serves(verb);',
    to: ' && device.serves(verb) && deps.routeServed(verb);',
    needs: ['gate']
  },
  {
    n: 'Y2g',
    rule: 'Y2',
    alsoRed: ['devices'],
    name: 'the last check forgets the fifth ask',
    why: 'D8: a level lowered between the claim and the act acts anyway (row C5).',
    file: WRITES,
    from: ' || !deps.routeServed(verb) || !device.serves(verb)) return { status: 404, body: null };',
    to: ' || !deps.routeServed(verb)) return { status: 404, body: null };',
    needs: ['gate', 'devices']
  },
  {
    n: 'X4x',
    rule: 'X4',
    name: 'the phone’s claim made only when the device sees the session',
    why: 'D12 lets the SESSION’s claim sit under seen; the phone’s is made for every write, or two writes of one device overlap on a session it does not see.',
    file: WRITES,
    from: '    phonesInFlight.add(verifiedPhone);\n    if (seen) sessionsInFlight.add(session);',
    to: '    if (seen) phonesInFlight.add(verifiedPhone);\n    if (seen) sessionsInFlight.add(session);',
    needs: ['gate']
  },
  {
    n: 'X4y',
    rule: 'X4',
    name: 'the session’s claim asked under a second short circuit',
    why: 'D12: seen is the one short circuit allowed on a claim; any other is a write that skips the claim for a reason nobody reviewed.',
    file: WRITES,
    from: '(seen && sessionsInFlight.has(session))',
    to: '(seen && verifiedPhone.length > 0 && sessionsInFlight.has(session))',
    needs: ['gate']
  },
  {
    n: 'NS8p',
    rule: 'NS8',
    name: 'the start’s still forgets the device’s ask',
    why: 'D8, §4.3: the start’s still asks what its last check asks, the device’s level after the door-wide route.',
    file: WRITES,
    from: "&& deps.routeServed('start') && device.serves('start');",
    to: "&& deps.routeServed('start');",
    needs: ['gate']
  },
  {
    n: 'NS8q',
    rule: 'NS8',
    name: 'the start’s last check forgets the device’s ask',
    why: 'D8: no level serves start; without the device’s ask a held device’s start reaches the act whenever the door serves start.',
    file: WRITES,
    from: " || !deps.routeServed('start') || !device.serves('start')) return { status: 404, body: null };",
    to: " || !deps.routeServed('start')) return { status: 404, body: null };",
    needs: ['gate']
  },
  {
    n: 'X5z',
    rule: 'X5',
    name: 'the wrapper’s keys hands the phone’s say',
    why: 'D10: the wrapper hands each member to the SAME member of the phone’s writes and implements none; a member that reaches another verb is a verb of its own.',
    file: DEVICE_WRITES,
    from: '      writes.keys(\n',
    to: '      writes.say(\n',
    needs: ['gate']
  },
  {
    n: 'X5zb',
    rule: 'X5',
    name: 'a second implementation of PocketWrites beside the wrapper',
    why: 'X5: PocketWrites is implemented once, in pocket-writes.ts, beside the one wrapper; a second is a door reaching verbs nobody reviewed.',
    file: DEVICE_WRITES,
    from: 'export function scopedPocketWrites(',
    to: 'export function phoneWrites(writes: PocketWrites): PocketWrites {\n  return writes;\n}\n\nexport function scopedPocketWrites(',
    needs: ['gate']
  },
  // -------------------------------------------------------------------------
  // PHASE 378 (build/p378/SPEC.md §8.2, §8.3): a Mac joins a shared project
  // by a link. At least one arm per SP rule, the SPEC's own §8.3 edits first,
  // and A12a to A12l, each of D9's twelve widenings accepted by the join's one
  // check. An arm whose edit is a §8.1 row's "red without it" must also redden
  // `shares`, which runs the phase's three vitest files in the clone.
  // -------------------------------------------------------------------------
  {
    n: 'SP1a',
    rule: 'SP1',
    alsoRed: ['shares'],
    name: 'the invites row emitted for a door with no invite',
    why: 'D4, row A1: a door with no invite hashes byte for byte as it shipped; an empty invites row moves every phone’s hash and asks every person again after the update.',
    file: PAIRING,
    from: "    if (key === 'invites' && (fields.invites ?? []).length === 0) continue;\n",
    to: '',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP1b',
    rule: 'SP1',
    alsoRed: ['shares'],
    name: 'the invite’s secret hashed with its slot',
    why: 'D4, D7, row A2: THE SECRET IS NEVER HASHED; the canonical text and its lines are read, recorded and copied where a link’s secret must never be.',
    file: PAIRING,
    from: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent, invite.end];",
    to: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent, invite.end, (invite as { secret?: string }).secret ?? null];",
    needs: ['gate', 'shares']
  },
  {
    n: 'SP3b',
    rule: 'SP3',
    name: 'Copy link answering the link to the renderer',
    why: 'D7, D46: the secret reaches the renderer in ONE answer, the moment he pressed Make link; Copy link later is main’s own write to the clipboard and answers a boolean.',
    file: SHARING_CONTRACT,
    from: "'sharing:copyInviteLink': { req: [invite: string]; res: boolean };",
    to: "'sharing:copyInviteLink': { req: [invite: string]; res: { link: string } };",
    needs: ['gate']
  },
  {
    n: 'SP3c',
    rule: 'SP3',
    name: 'an arrival handing the renderer the link’s secret',
    why: 'D20: the renderer is handed what the join sheet draws and an opaque handle, never ps, dk, dx or fp.',
    file: SHARING_CONTRACT,
    from: '  handle: string;\n  project: string;',
    to: '  handle: string;\n  ps: string;\n  project: string;',
    needs: ['gate']
  },
  {
    n: 'SP4a',
    rule: 'SP4',
    alsoRed: ['shares'],
    name: 'one pair of HKDF infos for the phone and the link',
    why: 'D7, row A16: a phone’s code and a join link carry the same eight keys, so only the derivation tells them apart; one pair of infos lets a phone presentation spend an invite and an invite presentation pair as a phone.',
    file: DOOR_CRYPTO,
    from: "export const SHARE_PAIRING_INFOS: PocketPairingInfos = Object.freeze({\n  seal: 'tortie-share-pair-v1',\n  challenge: 'tortie-share-challenge-v1'\n});",
    to: 'export const SHARE_PAIRING_INFOS: PocketPairingInfos = PHONE_PAIRING_INFOS;',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP5a',
    rule: 'SP5',
    alsoRed: ['shares'],
    name: 'the door’s timer returning un-armed while something is alive',
    why: 'D13, case F1, row H2: the parent’s window timer returned un-armed while a window still read open, so an invite outlived its own end in the door and in the hash; the timer re-arms in every branch where something is alive.',
    file: IPC,
    from: '        this.windowTimer = null;\n        this.sweepInvites();\n        this.postWindow();\n        this.armDoorTimer();',
    to: '        this.windowTimer = null;\n        if (this.certlessOpen()) return;\n        this.sweepInvites();\n        this.postWindow();\n        this.armDoorTimer();',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP5b',
    rule: 'SP5',
    alsoRed: ['shares'],
    name: 'an open window posted with no deadline of its own',
    why: 'D12: windowUntil rides beside every windowOpen: true, so the door process shuts certificate-less admission at the minute main named whatever it hears after.',
    file: IPC,
    from: '    else updatePocketDoor({ windowOpen: true, windowUntil: until });',
    to: '    else updatePocketDoor({ windowOpen: true });',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP5c',
    rule: 'SP5',
    alsoRed: ['shares'],
    name: 'the door process admitting a certificate-less handshake past windowUntil',
    why: 'D12, row L3: the door process holds the deadline itself, so a window main forgot to close, or a message that is late, never keeps /pair open past the minute main named.',
    file: LISTENER,
    from: "      if (!windowOpen || deadlinePassed()) {\n        refuseSocket(tlsSocket, 'no-certificate');",
    to: "      if (!windowOpen) {\n        refuseSocket(tlsSocket, 'no-certificate');",
    needs: ['gate', 'shares']
  },
  {
    n: 'SP6a',
    rule: 'SP6',
    alsoRed: ['shares'],
    name: 'Remove forgetting the door when no phone is left, an invite open or not',
    why: 'D17: the door is forgotten only when no phone, no Mac and no open invite remain; forgotten with a link open, the link he has not cancelled dies with it.',
    file: IPC,
    from: '      if (kept.length === 0 && invitesLeft === 0) forgetPocketDoor();',
    to: '      if (kept.length === 0) forgetPocketDoor();',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP6b',
    rule: 'SP6',
    alsoRed: ['shares'],
    name: 'Remove narrowing the door only while a phone or a Mac remains',
    why: 'D17, row A10: with an invite still open the door is narrowed and stays confirmed; narrowed only while a device remains, removing the last one leaves the record changed and the door closes on the link.',
    file: IPC,
    from: 'wasConfirmed && (kept.length > 0 || invitesLeft > 0) && narrowPocketDoor(before, this.fields()) !== null;',
    to: 'wasConfirmed && kept.length > 0 && narrowPocketDoor(before, this.fields()) !== null;',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP7a',
    rule: 'SP7',
    alsoRed: ['shares'],
    name: 'a certificate-less over-cap body drained to its end',
    why: 'D12, research 148 §5, row L2: a body over the cap on a socket with no certificate is cut at the cap; drained, one body that never ends holds a slot of the door’s 32 for the request’s whole bound.',
    file: LISTENER,
    from: 'const body = await readCapped(req, bodyCapOf(route), state.channel === null);',
    to: 'const body = await readCapped(req, bodyCapOf(route), false);',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP7b',
    rule: 'SP7',
    alsoRed: ['shares'],
    name: 'a certificate-less socket kept alive after its answer',
    why: 'D12, row L1: a socket with no certificate carries ONE request; kept alive, it holds its slot by sending a refused request every few seconds.',
    file: LISTENER,
    from: "      res.shouldKeepAlive = false;\n      res.once('finish', () => tlsSocket.destroySoon());\n",
    to: '',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP7c',
    rule: 'SP7',
    name: 'a second request on a certificate-less socket read',
    why: 'D12: ONE request per certificate-less socket; a pipelined second one is never read, forwarded or answered.',
    file: LISTENER,
    from: '      if (state.channel === null && state.requests > 1) {',
    to: '      if (state.channel === null && state.requests > 2) {',
    needs: ['gate']
  },
  {
    n: 'SP9a',
    rule: 'SP9',
    alsoRed: ['shares'],
    name: 'a level on a phone’s sessions answer',
    why: 'D31, rows H7 and P1: a phone’s answer is the composer’s own object, byte for byte as before; a level on it moves every phone’s sessions bytes.',
    file: DEVICE_ROUTES,
    // RE-ANCHORED BY PHASE 380 (build/p380/SPEC.md D11): the phone's answer is handed back by its own statement.
    from: '      if (answer === null || level === null) return answer;',
    to: '      if (answer === null) return answer;',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP2a',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'an await on the join’s path',
    why: 'D10, case J1, row A14: FIRST PRESENTER WINS only while nothing from /pair’s window check to the store write awaits, so main’s one thread orders two presenters in one second.',
    file: INVITES,
    from: '  private join(invite: PocketStoredInvite, presented: PocketPresentation, challenge: string): PocketPairAnswer {\n',
    to: '  private async join(invite: PocketStoredInvite, presented: PocketPresentation, challenge: string): Promise<PocketPairAnswer> {\n    await Promise.resolve();\n',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP2b',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'the store written before the join is recorded',
    why: 'D9, row A13: RECORD BEFORE STORE, allow()’s order, so a device is never stored that nothing on record says anybody agreed to.',
    file: INVITES,
    from: '    const now = this.deps.now();\n    const record = fulfilPocketDoor(before, after, hashed, device, now);',
    to: '    const now = this.deps.now();\n    if (!this.deps.writeStore({ ...store, phones: [...store.phones, device] })) return REFUSED;\n    const record = fulfilPocketDoor(before, after, hashed, device, now);',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP2c',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'the join recorded without re-reading the record on file',
    why: 'D9: fulfil() re-reads the record, a compare-and-swap, so a door changed since the invite was made, or joined by another Mac in the same second, is never joined over.',
    file: PAIRING,
    from: '  if (row === undefined || row.hash !== pocketExecutionHash(before)) return null;\n  const summary = describePocketDoor(after);\n  const record: ConfirmRecord = {\n    id: POCKET_CONFIRM_RECORD_KEY,\n    hash: summary.hash,\n    algorithm: summary.algorithm,\n    at: now,',
    to: '  const summary = describePocketDoor(after);\n  const record: ConfirmRecord = {\n    id: POCKET_CONFIRM_RECORD_KEY,\n    hash: summary.hash,\n    algorithm: summary.algorithm,\n    at: now,',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP3a',
    rule: 'SP3',
    name: 'a log line naming the link',
    why: 'D7, D25 clause 5: the link carries the one-use secret; a log line holding it is a link anyone who reads the log can spend.',
    file: INVITES,
    from: '    const link = joinLinkOf(stored, fields, this.deps.identity(), pin);\n',
    to: '    const link = joinLinkOf(stored, fields, this.deps.identity(), pin);\n    pocketLog.info(`made a link: ${link}`);\n',
    needs: ['gate']
  },
  {
    n: 'SP3d',
    rule: 'SP3',
    name: 'the secret read for none of its four uses',
    why: 'D7: an invite’s secret is read only to derive the challenge and open the seal, to compose the link, to write the store and to zero it; every other read is a road to a log, a record or an answer.',
    file: INVITES,
    from: '      const dead = (this.deps.store()?.invites ?? []).filter((i) => !inviteAlive(i, now));',
    to: '      const dead = (this.deps.store()?.invites ?? []).filter((i) => !inviteAlive(i, now) && i.secret.length > 0);',
    needs: ['gate']
  },
  {
    n: 'SP4b',
    rule: 'SP4',
    alsoRed: ['shares'],
    name: 'the phone’s infos imported into the invite under the share’s name',
    why: 'D7, row A16: an invite derived under the phone’s infos opens a phone’s presentation made over its secret; the alias is the one spelling no name check sees.',
    file: INVITES,
    from: 'import {\n  SHARE_PAIRING_INFOS,\n',
    to: 'import {\n  PHONE_PAIRING_INFOS as SHARE_PAIRING_INFOS,\n',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP8a',
    rule: 'SP8',
    alsoRed: ['shares'],
    name: 'allow’s cap counting the phones alone',
    why: 'D10, case B1, row A17: a 64th phone allowed after a Share left the join refused at the door process’s pin cap; the cap counts the open invites too.',
    file: PAIRING,
    from: '    if (next.phones.length + (next.invites ?? []).length > DOOR_PINS_MAX) {',
    to: '    if (next.phones.length > DOOR_PINS_MAX) {',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP10a',
    rule: 'SP10',
    alsoRed: ['shares'],
    name: 'a lowering no longer a subtraction',
    why: 'D15 (b), D16, row A11: lowering a Mac to Read only takes away, so it is recorded with no press; refused, his lowering closes the door until he allows it again.',
    file: PAIRING,
    from: '  if (lowered.length === 1 && after.phones.length === before.phones.length) {',
    to: '  if (lowered.length === 1 && after.phones.length === before.phones.length && false) {',
    needs: ['gate', 'shares']
  },
  {
    n: 'SP10b',
    rule: 'SP10',
    alsoRed: ['shares'],
    name: 'one invite gone answered true without the hashed text',
    why: 'D15: every subtraction is compared by the hashed text, so a field that is hashed can never move under a narrowing unseen.',
    file: PAIRING,
    from: '    return (\n      canonicalPocketText({ ...before, invites: openBefore.filter((i) => i.id !== closedId) }) ===\n      canonicalPocketText(after)\n    );',
    to: '    return true;',
    needs: ['gate', 'shares']
  },
  // A12a to A12l (build/p378/SPEC.md D9, row A12): each of the twelve near
  // widenings accepted by isPocketFulfilment, the join's one check, red on
  // SP2's drive and on the vitest row that holds the same widening.
  {
    n: 'A12a',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join at read and write accepted',
    why: 'D9: the link never gives Read and write; only his press in Settings raises a Mac.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: '  const want = [invite.project, scope.level, invite.agent, [...invite.routes], invite.id];',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12b',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join for another folder accepted',
    why: 'D9, case L1: the invite names one folder, the one his line drew; a join naming another reaches sessions he never shared.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: "  const want = [scope.project, 'read', invite.agent, [...invite.routes], invite.id];",
    needs: ['gate', 'shares']
  },
  {
    n: 'A12c',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join for another agent accepted',
    why: 'D9, his "only work for claude code sessions": a joined Mac reaches Claude Code and nothing else.',
    file: PAIRING,
    from: "  const scope = device.scope === undefined ? null : pocketDeviceScopeOf(device.scope);\n  if (scope === null) return false;\n  // PHASE 380 (D4): the device's agent is the invite's, exactly.\n  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: "  const scope = device.scope === undefined ? null : device.scope;\n  if (scope === null) return false;\n  // PHASE 380 (D4): the device's agent is the invite's, exactly.\n  const want = [invite.project, 'read', scope.agent, [...invite.routes], invite.id];",
    needs: ['gate', 'shares']
  },
  {
    n: 'A12d',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join with no scope accepted, a full phone',
    why: 'D9: a device a join adds is held to its scope; with none it is a phone and reaches everything the door serves.',
    file: PAIRING,
    from: '  const scope = device.scope === undefined ? null : pocketDeviceScopeOf(device.scope);\n  if (scope === null) return false;\n',
    to: '  const scope = device.scope === undefined ? null : pocketDeviceScopeOf(device.scope);\n  if (scope === null) return canonicalPocketText({ ...before, invites: open.filter((i) => i.id !== invite.id), phones: [...before.phones, device] }) === canonicalPocketText(after);\n',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12e',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join with an alert address accepted',
    why: 'D9, 377 D14: a joined Mac is never a push destination, so his session names never go to Apple for a Mac he did not pair as a phone.',
    file: PAIRING,
    from: "  if (device.pushToken !== '' || device.pushEnvironment !== '') return false;\n  const scope = device.scope === undefined",
    to: '  const scope = device.scope === undefined',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12f',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join adding two devices accepted',
    why: 'D9: one invite, one device; a second device rides in on the same link with no line naming it.',
    file: PAIRING,
    from: '  return canonicalPocketText(expected) === canonicalPocketText(after);\n}',
    to: '  return canonicalPocketText({ ...expected, phones: after.phones }) === canonicalPocketText(after) && after.phones.some((p) => p.id === device.id);\n}',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12g',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join that switches the alerts accepted',
    why: 'D9: every other hashed fact is byte-equal; alerts switched with no press send his session names to Apple.',
    file: PAIRING,
    from: '  return canonicalPocketText(expected) === canonicalPocketText(after);\n}',
    to: '  return canonicalPocketText({ ...expected, pushAlerts: after.pushAlerts }) === canonicalPocketText(after);\n}',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12h',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join that adds a route to the door accepted',
    why: 'D9, 333.12 D9: a route is allowed only by the Allow whose lines name it; a join is never one.',
    file: PAIRING,
    from: '  return canonicalPocketText(expected) === canonicalPocketText(after);\n}',
    to: '  return canonicalPocketText({ ...expected, routes: after.routes }) === canonicalPocketText(after);\n}',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12i',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join that keeps its invite accepted',
    why: 'D9: the secret is spent at the first join; an invite kept lets a second Mac join on the same link.',
    file: PAIRING,
    from: '    invites: open.filter((i) => i.id !== invite.id),\n    phones: [...before.phones, device]\n  };',
    to: '    invites: after.invites ?? [],\n    phones: [...before.phones, device]\n  };',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12j',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join with a chosen id accepted',
    why: 'D9: a device’s id is derived from its own signing key so nobody chooses it; a chosen id can take another device’s place.',
    file: PAIRING,
    from: '  if (device.id !== phoneIdOf(device.signingKey)) return false;\n',
    to: '',
    needs: ['gate', 'shares']
  },
  {
    n: 'A12k',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join with a wider route list accepted',
    why: 'D2, D9: the stored routes are the invite’s copy of the Read list; a wider copy waits for no press when a later build widens a level.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: "  const want = [invite.project, 'read', invite.agent, [...scope.routes], invite.id];",
    needs: ['gate', 'shares']
  },
  {
    n: 'A12l',
    rule: 'SP2',
    alsoRed: ['shares'],
    name: 'a join naming another invite accepted',
    why: 'D9: the device names the invite it spent, so Cancel of that invite and Remove of that Mac name one another.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], scope.invite];",
    needs: ['gate', 'shares']
  },
  // -------------------------------------------------------------------------
  // PHASE 379 (build/p379/SPEC.md §9.2, §9.3): a Mac that joined as an
  // orchestrator. At least one arm per PR and WB rule, the SPEC's own list
  // first, each red on the rule that owns it; an arm whose edit is a §9.1 row's
  // "red without it" reddens `orchestrator` too, the phase's five vitest files
  // in the clone. Then one arm for each clause the phase MOVED in an older rule
  // (DS3, DS6, DS9), so the room it made them is shown to hold no more.
  // -------------------------------------------------------------------------
  {
    n: 'PR1a',
    rule: 'PR1',
    alsoRed: ['orchestrator'],
    name: 'a peer id appended to the contract’s route ids',
    why: 'D11, §0.1 item 4: a route id of the phone’s contract is proposed to every person’s Phone page and served to every phone once allowed; a peer route there is a phone route nobody agreed to.',
    file: SHARED,
    from: "  'rename'\n] as const;\n\nexport type PocketRouteId = (typeof POCKET_ROUTE_IDS)[number];",
    to: "  'rename',\n  'hold'\n] as const;\n\nexport type PocketRouteId = (typeof POCKET_ROUTE_IDS)[number];",
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR1b',
    rule: 'PR1',
    alsoRed: ['orchestrator'],
    name: 'a fifth peer route, push',
    why: 'D11: the peer table is exactly hold, pull, propose and answer; push names Apple’s push in this tree, and a fifth route is one no consent covers.',
    file: TABLE,
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): the table's last row is commit since the five files rows.
    from: "  { id: 'commit', method: 'GET', path: '/v1/commit' }\n]);",
    to: "  { id: 'commit', method: 'GET', path: '/v1/commit' },\n  { id: 'push' as never, method: 'POST', path: '/v1/push' }\n]);",
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR2a',
    rule: 'PR2',
    alsoRed: ['orchestrator'],
    name: 'a phone served the peer routes',
    why: 'D12, row R2: a phone has no scope and reaches NO peer route; given the four, any phone could hold, pull and propose on a shared folder.',
    file: DEVICE_SCOPE,
    from: '  if (scope === undefined) return NO_PEER_ROUTES;',
    to: '  if (scope === undefined) return POCKET_PEER_ROUTE_IDS;',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR3a',
    rule: 'PR3',
    name: 'an await before the peer answer’s return',
    why: 'D11: refusal 7 holds only while nothing is awaited from its first ask to the return; an await there lets a Remove land between the ask and the answer that leaves.',
    file: PEER_SERVER,
    from: "    if (closing()) return refuse('shutdown');\n    // Nothing to answer",
    to: "    if (closing()) return refuse('shutdown');\n    await Promise.resolve();\n    // Nothing to answer",
    needs: ['gate']
  },
  {
    n: 'PR3b',
    rule: 'PR3',
    alsoRed: ['orchestrator'],
    name: 'the device’s own peer routes dropped from the peer handler',
    why: 'D12, row R6: the port is asked only for a device whose STORED scope names the route; without the check a phone, a Sessions Mac or a Mac of another folder reaches the hub.',
    file: PEER_SERVER,
    from: "    if (!reaches(device, request.route)) return refuse('route');\n",
    to: '',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR4a',
    rule: 'PR4',
    alsoRed: ['orchestrator'],
    name: 'peer requests handed to the phone’s handler',
    why: 'D11, row O1: one dispatch on the table a request is of; a peer request answered by the phone’s handler is refused route at best, and the peer handler’s own refusals never run.',
    file: IPC,
    from: '(isDoorPeerRequest(request) ? peer(request, door) : pocket(request, door))',
    to: '(isDoorPeerRequest(request) ? pocket(request, door) : pocket(request, door))',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR5a',
    rule: 'PR5',
    alsoRed: ['orchestrator'],
    name: 'a peer route forwarded with an empty set',
    why: 'D11, row L1: the door process forwards a peer route only while main’s posted set names it; a start with no set forwarding all four opens the peer table to every paired key before main said so.',
    file: LISTENER,
    from: '        peerServed = [...(message.peer ?? [])];',
    to: "        peerServed = [...(message.peer ?? ['hold', 'pull', 'propose', 'answer'])];",
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR5b',
    rule: 'PR5',
    alsoRed: ['orchestrator'],
    name: 'no body cap on a peer POST',
    why: 'D10, row L3: a propose is at most 4,096 bytes and an answer 1 MiB; uncapped, one body that never ends holds a slot of the door’s 32 and main’s memory with it.',
    file: LISTENER,
    from: '    return route.reads ? POCKET_READ_BODY_CAP_BYTES : POCKET_PEER_BODY_CAPS[route.id as keyof typeof POCKET_PEER_BODY_CAPS];',
    to: '    return route.reads ? POCKET_READ_BODY_CAP_BYTES : Number.MAX_SAFE_INTEGER;',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR6a',
    rule: 'PR6',
    alsoRed: ['orchestrator'],
    name: 'a lowering that drops the peer routes',
    why: 'D12, row R4: Orchestrator ends only by Remove; a lowering that takes the shared folder away ends it with no press.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): the lowering keeps the five files routes beside the four.
    from: '    routes: Object.freeze(scope.routes.filter((id) => read.includes(id) || isOrchestratorRoute(id) || isFilesRoute(id))),',
    to: '    routes: Object.freeze(scope.routes.filter((id) => read.includes(id) || isFilesRoute(id))),',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR7a',
    rule: 'PR7',
    alsoRed: ['orchestrator'],
    name: 'an Orchestrator invite with the read list alone',
    why: 'D13, row R5: the four peer routes in the invite’s stored routes ARE the flavor, hashed; without them his press on Orchestrator records a Sessions share and the joined Mac reaches no folder.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): the composer's Orchestrator arm, on its own line since the files arm.
    from: "      ? [...POCKET_LEVEL_ROUTES[level], ...POCKET_ORCHESTRATOR_ROUTES]\n",
    to: '      ? POCKET_LEVEL_ROUTES[level]\n',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR8a',
    rule: 'PR8',
    alsoRed: ['orchestrator'],
    name: 'a hold of 16 s',
    why: 'D10, D32: the door process answers 404 at 15 s; a hold longer than that is answered by the door’s timer, never by main, and every idle hold reads as a failure.',
    file: LIMITS,
    from: 'export const PEER_HOLD_MS = 12_000;',
    to: 'export const PEER_HOLD_MS = 16_000;',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR9a',
    rule: 'PR9',
    name: 'the door importing the keys module',
    why: 'D25: the hand-over is composed outside src/main/pocket/ and reaches the door only as sealed bytes in the port’s answer; a door that names the keys can be made to hand them to anyone it answers.',
    file: PEER_SERVER,
    from: "import { PEER_HOLD_MS } from './door/limits';",
    to: "import { PEER_HOLD_MS } from './door/limits';\nimport { releaseFor } from '../sharing/keys';\nvoid releaseFor;",
    needs: ['gate']
  },
  {
    n: 'PR10a',
    rule: 'PR10',
    alsoRed: ['orchestrator'],
    name: 'the forward binding on the way back',
    why: 'D30, D31, row O5: the way back is signed under the REVERSE binding, so an ask signed for one direction is refused in the other; the forward one lets a request signed for his door be replayed down the way back.',
    file: IPC,
    from: 'binding: pairingBindingOf(identity.exchangePrivate, row.exchangeKey, row.exchangeKey, identity.exchangePublic)',
    to: 'binding: pairingBindingOf(identity.exchangePrivate, row.exchangeKey, identity.exchangePublic, row.exchangeKey)',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'WB1a',
    rule: 'WB1',
    name: 'the way back’s pairing window answering true',
    why: 'D30: the way-back door is the shipping handler with the window shut; open, a certificate-less /pair could be answered on the second Mac.',
    file: WAYBACK_DOOR,
    from: '      pairingWindowOpen: () => false,',
    to: '      pairingWindowOpen: () => true,',
    needs: ['gate']
  },
  {
    n: 'WB2a',
    rule: 'WB2',
    alsoRed: ['orchestrator'],
    name: 'a pair ask let through the seven',
    why: 'D30, row W2: an ask whose route is not one of the seven is dropped before doorRequestOf bounds it; pair among them reaches the door’s own checks on the second Mac.',
    file: WAYBACK_DOOR,
    from: "  'scrollback',\n  'choose',",
    to: "  'scrollback',\n  'pair',\n  'choose',",
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'WB3a',
    rule: 'WB3',
    alsoRed: ['orchestrator'],
    name: 'a listen in the way-back door',
    why: 'D33, row W14: no listener opens on the second Mac and it needs no Tailscale; a listen there is a door nobody published or confirmed.',
    file: WAYBACK_DOOR,
    from: 'export function startWaybackDoors(deps: WaybackDoorDeps): void {',
    to: "export function startWaybackDoors(deps: WaybackDoorDeps): void {\n  (deps as unknown as { server: { listen(port: number, host: string): void } }).server?.listen(0, '127.0.0.1');",
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'WB4a',
    rule: 'WB4',
    name: 'no wait bound at the way back’s hand-over',
    why: 'D31, row W10: a write not handed to a hold within a second is never handed, so a key typed while the second Mac is away cannot land eleven seconds later into a prompt that moved on.',
    file: WAYBACK_CLIENT,
    from: '    if (item.write && t - item.at > WAYBACK_WRITE_WAIT_MS) {\n      item.settle(NOT_SENT);\n      continue;\n    }\n',
    to: '',
    needs: ['gate']
  },
  {
    n: 'WB4b',
    rule: 'WB4',
    name: 'a wait of ten seconds before a write is given up',
    why: 'D31, row W10: one second, longer than a hold’s leg through Funnel and shorter than a person notices a key gone missing; ten seconds is the stale key the attack measured.',
    file: WAYBACK_CLIENT,
    from: 'export const WAYBACK_WRITE_WAIT_MS = 1_000;',
    to: 'export const WAYBACK_WRITE_WAIT_MS = 10_000;',
    // The W10 vitest reads the constant by name, so a changed value is
    // invisible to it; WB4 reads the literal and is this arm's one owner.
    needs: ['gate']
  },
  {
    n: 'WB5a',
    rule: 'WB5',
    alsoRed: ['orchestrator'],
    name: 'a raw name passed on from the second Mac',
    why: 'D34, row W12: a name from another Mac is drawn in his window; unheld, a bidi override or an invisible character makes one session read as another.',
    file: WAYBACK_CLIENT,
    from: '  const rows = raw.rows.map((row) => ({ ...row, name: sessionNameOf(row.name) }));',
    to: '  const rows = raw.rows.map((row) => ({ ...row, name: row.name }));',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'WB6a',
    rule: 'WB6',
    alsoRed: ['orchestrator'],
    name: 'fresh facts handed to the way back',
    why: 'D30, WB6: the way back answers with the very facts the door is handed, so Phase 377’s limits hold on the second Mac by the same objects; other facts are a second composition nobody reviewed.',
    file: CAPABILITIES,
    from: '  startWaybackDoors({ facts, writes: pocketWrites });',
    to: '  startWaybackDoors({ facts: withoutSharedFacts(facts), writes: pocketWrites });',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'PR3c',
    rule: 'PR3',
    alsoRed: ['orchestrator'],
    name: 'an answered peer POST refused by refusal 7',
    why: 'D11 (the fix round, lens B): a take the hub decided while a Remove landed has acted; answered 404, the removed Mac’s command says nothing was done when its take landed.',
    file: PEER_SERVER,
    from: "    if (request.method === 'POST' && answer !== null && answer !== undefined) return { status: 200, body: JSON.stringify(answer), acted: true };\n",
    to: '',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'WB7a',
    rule: 'WB7',
    alsoRed: ['orchestrator'],
    name: 'a raw screen sentence passed on from the second Mac',
    why: 'D34 (the fix round, lens B, row W15): a screen’s sentence is the strip’s whole text; unwritten, a bidi override, a control or a line mark the second Mac put there is drawn in his strip.',
    file: WAYBACK_CLIENT,
    from: '        return screenAnswerHolds(raw) ? { ...raw, sentence: heldSentence(raw.sentence) } : null;',
    to: '        return screenAnswerHolds(raw) ? raw : null;',
    needs: ['gate', 'orchestrator']
  },
  {
    n: 'DS1m',
    rule: 'DS1',
    name: 'a level’s list kept beside the way back’s served set',
    why: 'Phase 379 moved DS1 to admit the way-back door’s served set under its one name, WAYBACK_ROUTES, and only as WB2’s seven; a second list of a level’s shape beside it is a level declared outside device-scope.ts, which servedForDevice no longer decides.',
    file: WAYBACK_DOOR,
    from: 'export const WAYBACK_ROUTES: readonly PocketRouteId[] = Object.freeze<PocketRouteId[]>([',
    to: "export const WAYBACK_SPARE: readonly PocketRouteId[] = Object.freeze<PocketRouteId[]>(['session', 'screen', 'scrollback', 'choose', 'say', 'keys', 'paste']);\nexport const WAYBACK_ROUTES: readonly PocketRouteId[] = Object.freeze<PocketRouteId[]>([",
    needs: ['gate']
  },
  {
    n: 'DS3m',
    rule: 'DS3',
    name: 'a second scope composed in the way-back door',
    why: 'Phase 379 moved DS3 to admit the way back’s one row (waybackRowOf); a scope composed anywhere else there is one nobody reviewed.',
    file: WAYBACK_DOOR,
    from: '  return { id: record.id, from: record.from, name: record.name, dk: record.dk, dx: record.dx, device: record.device, clone: block.clone, give: block.give };',
    to: '  return { id: record.id, from: record.from, name: record.name, dk: record.dk, dx: record.dx, device: record.device, clone: block.clone, give: block.give, scope: undefined } as never;',
    needs: ['gate']
  },
  {
    n: 'DS6m',
    rule: 'DS6',
    alsoRed: ['PR4'],
    name: 'the dispatch handing phone requests to the peer handler',
    why: 'Phase 379 re-read DS6 over the dispatch: the handler handed deviceServes must be the one every phone request reaches, or a phone’s read is answered past its device’s served list.',
    file: IPC,
    from: '(isDoorPeerRequest(request) ? peer(request, door) : pocket(request, door))',
    to: '(isDoorPeerRequest(request) ? pocket(request, door) : peer(request, door))',
    needs: ['gate']
  },
  {
    n: 'DS9m',
    rule: 'DS9',
    name: 'his side of the way back naming the device writes',
    why: 'Phase 379 moved DS9 to let only the way-back door name the device reads and writes; any other file of the sharing domain naming them is a second door.',
    file: WAYBACK_CLIENT,
    from: "import type { PeerAsk } from '../pocket/peer-server';",
    to: "import type { PeerAsk } from '../pocket/peer-server';\nimport { scopedPocketWrites } from '../pocket/device-writes';\nvoid scopedPocketWrites;",
    needs: ['gate']
  },
  // ---------------------------------------------------------------------------
  // PHASE 380 (build/p380/SPEC.md §8.2): a Sessions share reaches every agent.
  // One arm or more per new clause (EA1 to EA6) and per moved DRIVEN clause
  // (DS2, DS4, SP1, SP2, SP9, SP10, PR6, PR7), each red on the rule that owns
  // it; `alsoRed` names the checks each was MEASURED reddening beside it.
  // ---------------------------------------------------------------------------
  {
    n: 'EA1a',
    rule: 'EA1',
    alsoRed: ['PR7', 'agents'],
    name: 'an every-agent invite drafted for an Orchestrator link too',
    why: 'D4, and the main session’s default: Orchestrator stays Claude Code only; an Orchestrator link that reached every agent would hand the second person every session and the shared folder on one press.',
    file: INVITES,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): a Sessions draft writes the third literal now (D4), and the arm writes it for both flavors.
    from: "      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,",
    to: '      agent: POCKET_EVERY_AGENT_AND_SHELL,',
    needs: ['gate', 'agents']
  },
  {
    n: 'EA1b',
    rule: 'EA1',
    alsoRed: ['EA6'],
    name: "'*' spelled a second time, beside the Mac's status",
    why: 'D1: the literal is spelled once, as POCKET_EVERY_AGENT; a second spelling is one a later round changes in one place and not the other.',
    file: IPC,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the status is one composer, withAgentReach (D12).
    from: '  if (agent === POCKET_EVERY_AGENT) return { ...row, everyAgent: true };',
    to: "  if (agent === '*') return { ...row, everyAgent: true };",
    needs: ['gate']
  },
  {
    n: 'EA1c',
    rule: 'EA1',
    alsoRed: ['agents'],
    name: 'joinedDeviceOf writing Claude Code whatever the invite said',
    why: 'D4: the join writes exactly the reach his press agreed to; a join that writes Claude Code over an every-agent link narrows it with no word, and one that wrote every agent over a Claude Code link would widen a share made before this phase.',
    file: PAIRING,
    from: "    level: 'read',\n    agent: invite.agent,\n    routes: Object.freeze([...invite.routes]),",
    to: "    level: 'read',\n    agent: POCKET_DEVICE_AGENT,\n    routes: Object.freeze([...invite.routes]),",
    needs: ['gate', 'agents']
  },
  {
    n: 'EA2a',
    rule: 'EA2',
    alsoRed: ['hostile', 'agents'],
    name: 'the scope reader accepting every agent beside a peer route',
    why: 'D2: an Orchestrator scope claiming every agent is refused whole at every read, so no planted store can make one.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the refusal is keyed on any agent but Claude Code now (D2).
    from: '  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;\n',
    to: '',
    needs: ['gate', 'agents', 'hostile']
  },
  {
    n: 'EA2b',
    rule: 'EA2',
    alsoRed: ['agents'],
    name: 'the invite reader accepting every agent beside a peer route',
    why: 'D2: an Orchestrator invite claiming every agent is refused whole as the store is read.',
    file: PAIRING,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the refusal is keyed on any agent but Claude Code now (D2).
    from: '  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;\n',
    to: '',
    needs: ['gate', 'agents']
  },
  {
    n: 'EA2c',
    rule: 'EA2',
    name: 'the join check accepting an every-agent invite beside a peer route',
    why: 'D4, row 15: the join’s one check refuses an every-agent invite that carries the peer routes on its own, whatever a device’s scope says.',
    file: PAIRING,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the refusal is keyed on any agent but Claude Code now (D2).
    from: '  if (invite.agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(invite.routes)) return false;\n',
    to: '',
    needs: ['gate', 'agents']
  },
  {
    n: 'EA3a',
    rule: 'EA3',
    alsoRed: ['DS2', 'agents'],
    name: 'the every-agent arm comparing the session’s agent with the scope’s',
    why: 'D5: under an every-agent scope a session whose agent is literally \'*\' would be inside; the arm asks the compiled list and nothing else.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the every-agent arm lives in agentInScope now (D8).
    from: '  if (scopeAgent === POCKET_EVERY_AGENT) return launchable;',
    to: '  if (scopeAgent === POCKET_EVERY_AGENT) return launchable || agent === scopeAgent;',
    needs: ['gate', 'agents']
  },
  {
    n: 'EA3b',
    rule: 'EA3',
    alsoRed: ['DS2', 'hostile', 'agents'],
    name: 'a shell added to the reach',
    why: 'D5 and Phase 346’s answer 7: a shell is his own login shell, outside every share; the reach is the compiled launchable list.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the every-agent arm lives in agentInScope now (D8); a shell added to it is the '*' widening 380.1 refuses (D6).
    from: '  if (scopeAgent === POCKET_EVERY_AGENT) return launchable;',
    to: "  if (scopeAgent === POCKET_EVERY_AGENT) return launchable || agent === 'shell';",
    needs: ['gate', 'agents', 'hostile']
  },
  {
    n: 'EA3c',
    rule: 'EA3',
    alsoRed: ['DS2'],
    name: 'the reach read from a list of the scope’s own, not the registry',
    why: 'D5, refusal 5: the every-agent reach is the COMPILED launchable list, which no configuration reaches; a list of its own is one a later round widens unseen.',
    file: DEVICE_SCOPE,
    from: "import { LAUNCHABLE_AGENT_IDS } from '../agents/registry';",
    to: "const LAUNCHABLE_AGENT_IDS: readonly string[] = Object.freeze(['claude', 'codex', 'gemini', 'pi', 'opencode', 'shell']);",
    needs: ['gate']
  },
  {
    n: 'EA4a',
    rule: 'EA4',
    alsoRed: ['SP10', 'PR6', 'agents'],
    name: 'loweredScopeOf writing Claude Code',
    why: 'D6: a lowering keeps the agent, so the lowering of an every-agent Mac is still a subtraction and never narrows it with no word.',
    file: DEVICE_SCOPE,
    from: "    level: 'read',\n    agent: scope.agent,",
    to: "    level: 'read',\n    agent: POCKET_DEVICE_AGENT,",
    needs: ['gate', 'agents']
  },
  {
    n: 'EA4b',
    rule: 'EA4',
    alsoRed: ['PR6', 'agents'],
    name: 'raisedScopeOf writing every agent',
    why: 'D6, NO SILENT WIDENING: a raise of a Claude Code Mac stays Claude Code’s; a level press never widens which agents a Mac reaches.',
    file: DEVICE_SCOPE,
    from: "    level: 'read-write',\n    agent: scope.agent,",
    to: "    level: 'read-write',\n    agent: POCKET_EVERY_AGENT,",
    needs: ['gate', 'agents']
  },
  {
    n: 'EA5a',
    rule: 'EA5',
    alsoRed: ['agents'],
    name: 'sharedAgentOf answering the raw id',
    why: 'D12: the owner’s door is whoever wrote the link, so no id it sends is drawn unless this Mac’s compiled registry has it.',
    file: SHARING_SESSIONS,
    from: "  return typeof raw === 'string' && LAUNCHABLE_AGENT_IDS.includes(raw as LaunchableAgentId) ? raw : 'shell';",
    to: "  return typeof raw === 'string' ? raw : 'shell';",
    needs: ['gate', 'agents']
  },
  {
    n: 'EA5b',
    rule: 'EA5',
    alsoRed: ['agents'],
    name: 'an absent agent read as a shell',
    why: 'D12: an owner on 0.121.0 or older sends no agent and its scope is Claude Code’s, so absent is Claude Code; read as a shell every joined Mac of an older owner draws no Claude Code mark.',
    file: SHARING_SESSIONS,
    from: "  if (raw === undefined) return 'claude';\n",
    to: '',
    needs: ['gate', 'agents']
  },
  {
    n: 'EA5c',
    rule: 'EA5',
    alsoRed: ['agents'],
    name: 'every shared session stamped Claude Code again',
    why: 'D12: the joining Mac draws each row as its own agent; stamped Claude Code, a Gemini session shared with it is drawn with Claude’s mark.',
    file: SHARING_SESSIONS,
    from: '        agent: row.agent as AgentKind,',
    to: "        agent: 'claude',",
    needs: ['gate', 'agents']
  },
  {
    n: 'EA6a',
    rule: 'EA6',
    name: 'everyAgent set for an Orchestrator Mac',
    why: 'D16: an Orchestrator Mac is Claude Code’s by its reader; a status saying every agent for it would draw a row that is false.',
    file: IPC,
    from: "macs.push({ ...mac, flavor: 'orchestrator', keysSent: this.keysSentTo(phone.id) });",
    to: "macs.push({ ...mac, flavor: 'orchestrator', keysSent: this.keysSentTo(phone.id), everyAgent: true });",
    alsoRed: ['agents'],
    needs: ['gate', 'agents']
  },
  {
    n: 'EA6b',
    rule: 'EA6',
    name: 'everyAgent set for every Sessions link',
    why: 'D16: a Claude Code link made before this phase reaches Claude Code alone, and Settings draws Claude’s mark on its row from this fact.',
    file: IPC,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the status is one composer, withAgentReach (D12).
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): the row is marked for files too (D31).
    from: 'if (!isOrchestratorInvite(invite)) return withFilesMark(withAgentReach(open, invite.agent), invite.routes);',
    to: 'if (!isOrchestratorInvite(invite)) return { ...withFilesMark(withAgentReach(open, invite.agent), invite.routes), everyAgent: true };',
    alsoRed: ['agents'],
    needs: ['gate', 'agents']
  },
  {
    n: 'DS2p',
    rule: 'DS2',
    name: 'an absent agent key accepted by the scope reader’s test',
    why: 'D1: every agent is a VALUE of the key, never its absence, so a row that lost a key never reads wider.',
    file: DEVICE_SCOPE,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): the reader's agent test is the one membership test (D1).
    from: '  if (!isPocketDeviceAgent(agent)) return null;',
    to: '  if (!isPocketDeviceAgent(agent) && agent !== undefined) return null;',
    needs: ['gate']
  },
  {
    n: 'DS4p',
    rule: 'DS4',
    alsoRed: ['SP1', 'PR7', 'agents'],
    name: 'every line saying Claude Code whatever the agent',
    why: 'D3: the line is the hashed fact his press records, so it says what the scope or the link reaches; an every-agent link drawn as Claude Code’s is consent to less than it gives.',
    file: PAIRING,
    from: "  return agent === POCKET_EVERY_AGENT ? 'agent' : 'Claude Code';",
    to: "  return agent === POCKET_EVERY_AGENT ? 'Claude Code' : 'Claude Code';",
    needs: ['gate', 'agents']
  },
  {
    n: 'SP1p',
    rule: 'SP1',
    alsoRed: ['agents'],
    name: 'the invite’s agent left out of its hashed slot',
    why: 'D3: \'*\' is hashed in the agent place, so an every-agent link is a fact his record holds; written as Claude Code there, a widened link hashes as the narrow one.',
    file: PAIRING,
    from: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent, invite.end];",
    to: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], 'claude', invite.end];",
    needs: ['gate', 'agents']
  },
  {
    n: 'SP2p',
    rule: 'SP2',
    alsoRed: ['agents'],
    name: 'the join’s shape taking the device’s own agent',
    why: 'D4, rows 13 and 14: the device’s agent must equal the invite’s; taken from the device, an every-agent device joins over a Claude Code link made before this phase.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];",
    to: "  const want = [invite.project, 'read', scope.agent, [...invite.routes], invite.id];",
    needs: ['gate', 'agents']
  },
  {
    n: 'SP9p',
    rule: 'SP9',
    alsoRed: ['hostile', 'agents'],
    name: 'each row’s agent added on the phone’s path too',
    why: 'D11, §7: a phone is answered as before, byte for byte; an agent on its rows moves every phone’s sessions bytes.',
    file: DEVICE_ROUTES,
    from: '      if (answer === null || level === null) return answer;',
    to: '      if (answer === null || level === null) return answer === null ? answer : { ...answer, rows: rowsWithAgents(deps.facts, answer.rows) };',
    needs: ['gate', 'agents', 'hostile']
  },
  {
    n: 'SP9q',
    rule: 'SP9',
    name: 'a row’s agent written into the composer’s own row object',
    why: 'D11: the held path composes new rows; writing into the composer’s own objects changes what anything else holding them reads.',
    file: DEVICE_ROUTES,
    from: '    return agent === undefined ? row : { ...row, agent };',
    to: '    return agent === undefined ? row : Object.assign(row, { agent });',
    needs: ['gate']
  },
  {
    n: 'PR7p',
    rule: 'PR7',
    alsoRed: ['EA1', 'hostile', 'agents'],
    name: 'the draft’s agent decided by something other than its flavor',
    why: 'D4: only the flavor decides, Sessions every agent and Orchestrator Claude Code; a Sessions draft written Claude Code’s is a link that does not reach what this phase promises.',
    file: INVITES,
    // RE-ANCHORED BY PHASE 380.1 (build/p3801/SPEC.md §8.2): a Sessions draft writes the third literal now (D4).
    from: "      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,",
    to: '      agent: POCKET_DEVICE_AGENT,',
    needs: ['gate', 'agents', 'hostile']
  },
  // ---------------------------------------------------------------------------
  // PHASE 380.1 (build/p3801/SPEC.md §8.2): a Sessions share reaches the
  // folder's shell sessions too. One arm or more per new clause (SL1 to SL3)
  // and per clause the phase moved (DS2, DS4, SP1, SP2, SP10, PR6, PR7, EA1 to
  // EA4, EA6), each red on the rule that owns it; `alsoRed` names the checks
  // each was MEASURED reddening beside it, `shells` the phase's vitest files.
  // ---------------------------------------------------------------------------
  {
    n: 'EA2s',
    rule: 'EA2',
    alsoRed: ['DS2', 'hostile', 'shells'],
    name: "the scope reader accepting '*+shell' beside a peer route",
    why: 'D2: Orchestrator stays Claude Code’s; keyed on one wide literal, the reader lets the next one beside the peer routes, and an Orchestrator Mac reaches his shells.',
    file: DEVICE_SCOPE,
    from: '  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;',
    to: '  if (agent === POCKET_EVERY_AGENT && holdsAnyOrchestratorRoute(routes)) return null;',
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'EA2t',
    rule: 'EA2',
    alsoRed: ['shells'],
    name: "the invite reader accepting '*+shell' beside a peer route",
    why: 'D2: an Orchestrator invite claiming the shells is refused whole as the store is read.',
    file: PAIRING,
    from: '  if (agent !== POCKET_DEVICE_AGENT && holdsAnyOrchestratorRoute(routes)) return null;',
    to: '  if (agent === POCKET_EVERY_AGENT && holdsAnyOrchestratorRoute(routes)) return null;',
    needs: ['gate', 'shells']
  },
  {
    n: 'EA3s',
    rule: 'EA3',
    alsoRed: ['DS2', 'SL2', 'hostile', 'shells'],
    name: "agentInScope's '*' arm adding the shell",
    why: 'D6, NO SILENT WIDENING: 0.122.0 shipped \'*\' as agents alone, so a Mac or link made under it never reaches his shells without a new link and his press.',
    file: DEVICE_SCOPE,
    from: '  if (scopeAgent === POCKET_EVERY_AGENT) return launchable;',
    to: '  if (scopeAgent === POCKET_EVERY_AGENT) return launchable || agent === SHELL_SESSION_AGENT;',
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'EA3t',
    rule: 'EA3',
    alsoRed: ['DS2', 'hostile', 'shells'],
    name: "the '*+shell' arm dropping the shell",
    why: 'D8, his words: a share made now reaches the folder’s shells, as the phone does; without the arm the link he made says shells and reaches none.',
    file: DEVICE_SCOPE,
    from: '  return launchable || agent === SHELL_SESSION_AGENT;',
    to: '  return launchable;',
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'EA3u',
    rule: 'EA3',
    alsoRed: ['DS2', 'shells'],
    name: 'the shell arm comparing the session’s agent with the scope’s',
    why: 'D8: a session whose agent is literally \'*+shell\' would be inside; the reach is the compiled list and exactly \'shell\', never the scope\'s own literal.',
    file: DEVICE_SCOPE,
    from: '  return launchable || agent === SHELL_SESSION_AGENT;',
    to: '  return launchable || agent === SHELL_SESSION_AGENT || agent === scopeAgent;',
    needs: ['gate', 'shells']
  },
  {
    n: 'EA3v',
    rule: 'EA3',
    name: 'SHELL_SESSION_AGENT exported',
    why: 'D8: the one word a shell is reached by is device-scope.ts\'s own; exported, another file can widen a reach by it unseen.',
    file: DEVICE_SCOPE,
    from: "const SHELL_SESSION_AGENT: Extract<AgentKind, 'shell'> = 'shell';",
    to: "export const SHELL_SESSION_AGENT: Extract<AgentKind, 'shell'> = 'shell';",
    needs: ['gate']
  },
  {
    n: 'EA3w',
    rule: 'EA3',
    name: "'shell' spelled a second time in the reach",
    why: 'D8: spelled once, as SHELL_SESSION_AGENT; a second spelling is one a later round changes in one place and not the other.',
    file: DEVICE_SCOPE,
    from: '  return launchable || agent === SHELL_SESSION_AGENT;',
    to: "  return launchable || agent === 'shell';",
    needs: ['gate']
  },
  {
    n: 'PR7s',
    rule: 'PR7',
    alsoRed: ['EA1', 'hostile', 'shells'],
    name: "the Sessions draft writing '*', no shell",
    why: 'D4: a link made by his press from this phase on reaches the folder’s shells; a draft that writes \'*\' is a link that does not do what the share line he reads says.',
    file: INVITES,
    from: "      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,",
    to: "      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT,",
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'EA1s',
    rule: 'EA1',
    alsoRed: ['PR7', 'shells'],
    name: "the Orchestrator draft writing '*+shell' and the Sessions one Claude Code",
    why: 'D2, D4: only the flavor decides, and the wide literal is the Sessions draft’s; reversed, an Orchestrator link reaches his shells and the shared folder on one press.',
    file: INVITES,
    from: "      agent: flavor === 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,",
    to: "      agent: flavor !== 'orchestrator' ? POCKET_DEVICE_AGENT : POCKET_EVERY_AGENT_AND_SHELL,",
    needs: ['gate', 'shells']
  },
  {
    n: 'EA1t',
    rule: 'EA1',
    alsoRed: ['EA4', 'hostile', 'shells'],
    name: 'joinedDeviceOf writing the third literal whatever the link said',
    why: 'D4, D6: a join writes exactly the reach his press agreed to; one that writes \'*+shell\' widens a \'*\' or Claude Code link made before this phase with no press.',
    file: PAIRING,
    from: "    level: 'read',\n    agent: invite.agent,\n    routes: Object.freeze([...invite.routes]),",
    to: "    level: 'read',\n    agent: POCKET_EVERY_AGENT_AND_SHELL,\n    routes: Object.freeze([...invite.routes]),",
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'SP2s',
    rule: 'SP2',
    alsoRed: ['shells'],
    name: 'the join’s shape dropping the agent (row 16)',
    why: 'D4, row 16: the device’s agent must equal the invite’s; with the agent out of the shape a \'*\' link made at 0.122.0 is joined by a device that reaches his shells.',
    file: PAIRING,
    from: "  const want = [invite.project, 'read', invite.agent, [...invite.routes], invite.id];\n  const held = [scope.project, scope.level, scope.agent, [...scope.routes], scope.invite];",
    to: "  const want = [invite.project, 'read', [...invite.routes], invite.id];\n  const held = [scope.project, scope.level, [...scope.routes], scope.invite];",
    needs: ['gate', 'shells']
  },
  {
    n: 'SP2t',
    rule: 'SP2',
    alsoRed: ['EA2', 'hostile', 'shells'],
    name: 'the join check refusing the third literal',
    why: 'D4: a link made by his press from this phase on is \'*+shell\'; a check that knows two literals refuses every new join.',
    file: PAIRING,
    from: '  if (!isPocketDeviceAgent(invite.agent)) return false;',
    to: '  if (invite.agent !== POCKET_DEVICE_AGENT && invite.agent !== POCKET_EVERY_AGENT) return false;',
    needs: ['gate', 'shells', 'hostile']
  },
  {
    n: 'DS2s',
    rule: 'DS2',
    alsoRed: ['SP2', 'EA2', 'shells'],
    name: 'the membership test dropping the third literal',
    why: 'D1: the third literal is a value of the key, read as itself; dropped, every Mac a link made now joined is dropped from the store at the next read.',
    file: DEVICE_SCOPE,
    from: '  return value === POCKET_DEVICE_AGENT || value === POCKET_EVERY_AGENT || value === POCKET_EVERY_AGENT_AND_SHELL;',
    to: '  return value === POCKET_DEVICE_AGENT || value === POCKET_EVERY_AGENT;',
    needs: ['gate', 'shells']
  },
  {
    n: 'DS2t',
    rule: 'DS2',
    alsoRed: ['EA2', 'shells'],
    name: 'the membership test folding the case',
    why: 'D1: three ===, and nothing else; a fold reads \'*+SHELL\' as the new value.',
    file: DEVICE_SCOPE,
    from: '  return value === POCKET_DEVICE_AGENT || value === POCKET_EVERY_AGENT || value === POCKET_EVERY_AGENT_AND_SHELL;',
    to: "  return value === POCKET_DEVICE_AGENT || value === POCKET_EVERY_AGENT || (typeof value === 'string' && value.toLowerCase() === POCKET_EVERY_AGENT_AND_SHELL);",
    needs: ['gate', 'shells']
  },
  {
    n: 'DS4s',
    rule: 'DS4',
    alsoRed: ['SP10', 'EA1', 'SL1', 'shells'],
    name: "the third literal hashed in a held row as '*'",
    why: 'D3: the agent is a hashed fact; hashed as \'*\', a Mac that reaches his shells hashes as one that does not, and his record never says it.',
    file: PAIRING,
    from: '[p.scope.project, p.scope.level, p.scope.agent, [...p.scope.routes], p.scope.invite]',
    to: "[p.scope.project, p.scope.level, p.scope.agent === '*+shell' ? '*' : p.scope.agent, [...p.scope.routes], p.scope.invite]",
    needs: ['gate', 'shells']
  },
  {
    n: 'SP1s',
    rule: 'SP1',
    alsoRed: ['shells'],
    name: "the third literal hashed in an invite as '*'",
    why: 'D3: an agent-and-shell link is a fact his record holds; hashed as \'*\', the line he presses could say shells while the hash says agents.',
    file: PAIRING,
    from: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent, invite.end];",
    to: "  return ['invite-v1', invite.id, invite.project, invite.name, invite.level, [...invite.routes], invite.agent === POCKET_EVERY_AGENT_AND_SHELL ? POCKET_EVERY_AGENT : invite.agent, invite.end];",
    needs: ['gate', 'shells']
  },
  {
    n: 'SL3s',
    rule: 'SL3',
    alsoRed: ['DS4', 'SP1', 'PR7', 'shells'],
    name: "agentWordsOf answering 'agent' for the new literal",
    why: 'D3: the raise line he presses is what lets the second person type into his shells, so it names them; drawn \'agent\', his consent is to less than it gives.',
    file: PAIRING,
    from: "  if (agent === POCKET_EVERY_AGENT_AND_SHELL) return 'agent and shell';",
    to: "  if (agent === POCKET_EVERY_AGENT_AND_SHELL) return 'agent';",
    needs: ['gate', 'shells']
  },
  {
    n: 'SL3t',
    rule: 'SL3',
    name: 'the share line spelling its own words',
    why: 'D15: an agent’s words have one composer, so the two hashed lines never say two things of one reach.',
    file: PAIRING,
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): the line names its files and history after the sessions.
    from: '`read ${whose}${agentWordsOf(invite.agent)} sessions${',
    to: "`read ${whose}${invite.agent === POCKET_EVERY_AGENT_AND_SHELL ? 'agent and shell' : agentWordsOf(invite.agent)} sessions${",
    needs: ['gate']
  },
  {
    n: 'SL1s',
    rule: 'SL1',
    alsoRed: ['SP10', 'shells'],
    name: 'shellsTakenFrom used for the reverse direction',
    why: 'D5: taking the shells away needs no second press, and giving them always does; reversed, the door would read a widening as a narrowing.',
    file: PAIRING,
    from: '      p.scope?.agent === POCKET_EVERY_AGENT &&\n      before.phones.some((b) => b.id === p.id && b.scope?.agent === POCKET_EVERY_AGENT_AND_SHELL)',
    to: '      p.scope?.agent === POCKET_EVERY_AGENT_AND_SHELL &&\n      before.phones.some((b) => b.id === p.id && b.scope?.agent === POCKET_EVERY_AGENT)',
    needs: ['gate', 'shells']
  },
  {
    n: 'SL1t',
    rule: 'SL1',
    name: "shape (c) accepting '*' to '*+shell'",
    why: 'D5: one direction alone; a composer that copies the after side\'s agent lets a press-free change hand a Mac his shells.',
    file: PAIRING,
    from: 'devicesWithScope(before.phones, narrowId, shellsTakenFrom)',
    to: 'devicesWithScope(before.phones, narrowId, (sc) => ({ ...sc, agent: after.phones.find((p) => p.id === narrowId)?.scope?.agent ?? sc.agent }))',
    needs: ['gate']
  },
  {
    n: 'SP10s',
    rule: 'SP10',
    alsoRed: ['SL1', 'shells'],
    name: 'shape (c) no longer a subtraction',
    why: 'D5: the shells taken from one Mac is a narrowing his door keeps without a second Allow, so a later round that offers it needs no new consent rule.',
    file: PAIRING,
    from: '  if (narrowed.length === 1 && after.phones.length === before.phones.length) {',
    to: '  if (narrowed.length === 1 && after.phones.length === before.phones.length && false) {',
    needs: ['gate', 'shells']
  },
  {
    n: 'PR6s',
    rule: 'PR6',
    alsoRed: ['SP10', 'EA4', 'SL1', 'shells'],
    name: 'the lowering taking the shells away',
    why: 'D6: a level press never moves the agent; a lowering that also takes the shells is a second change hidden in the first.',
    file: DEVICE_SCOPE,
    from: "    level: 'read',\n    agent: scope.agent,",
    to: "    level: 'read',\n    agent: scope.agent === POCKET_EVERY_AGENT_AND_SHELL ? POCKET_EVERY_AGENT : scope.agent,",
    needs: ['gate', 'shells']
  },
  {
    n: 'EA4s',
    rule: 'EA4',
    alsoRed: ['shells'],
    name: 'shellsTakenFrom narrowing any scope',
    why: 'D5: it writes \'*\' only over \'*+shell\'; unguarded, it would narrow a Claude Code scope to every agent and call it a subtraction.',
    file: DEVICE_SCOPE,
    from: '  if (scope.agent !== POCKET_EVERY_AGENT_AND_SHELL) return scope;\n',
    to: '',
    needs: ['gate', 'shells']
  },
  {
    n: 'EA6s',
    rule: 'EA6',
    name: "shells set for a '*' row",
    why: 'D12: the window draws the shell mark from this fact; set on a \'*\' Mac made at 0.122.0, it tells him a share reaches what it does not.',
    file: IPC,
    from: '  if (agent === POCKET_EVERY_AGENT) return { ...row, everyAgent: true };',
    to: '  if (agent === POCKET_EVERY_AGENT) return { ...row, everyAgent: true, shells: true };',
    needs: ['gate', 'shells']
  },
  {
    n: 'EA6t',
    rule: 'EA6',
    name: 'shells set for an Orchestrator Mac',
    why: 'D12: an Orchestrator Mac is Claude Code’s by its reader; a status saying shells for it draws a row that is false.',
    file: IPC,
    from: "macs.push({ ...mac, flavor: 'orchestrator', keysSent: this.keysSentTo(phone.id) });",
    to: "macs.push({ ...mac, flavor: 'orchestrator', keysSent: this.keysSentTo(phone.id), everyAgent: true, shells: true });",
    needs: ['gate']
  },
  {
    n: 'SL2s',
    rule: 'SL2',
    alsoRed: ['DS4', 'SP1', 'PR7', 'SL3'],
    name: "'*' worded as the third literal",
    why: 'D6: a \'*\' Mac made at 0.122.0 is drawn by its 0.122.0 line byte for byte; a moved line moves his record, and his door asks again for nothing.',
    file: PAIRING,
    from: "  return agent === POCKET_EVERY_AGENT ? 'agent' : 'Claude Code';",
    to: "  return agent === POCKET_EVERY_AGENT ? 'agent and shell' : 'Claude Code';",
    needs: ['gate']
  },
  {
    n: 'SH1s',
    rule: 'shells',
    name: "the shell mark drawn on a '*' row",
    why: 'D13: the mark is drawn on the row it is true of; on a \'*\' Mac made at 0.122.0 it says shells of a share that reaches none.',
    file: SHARED_PROJECTS_SECTION,
    from: '  return row.everyAgent === true && row.shells === true;',
    to: '  return row.everyAgent === true;',
    needs: ['shells']
  },
  // ---------------------------------------------------------------------------
  // PHASE 381 (build/p381/SPEC.md §8.3): a joined project's sessions on the
  // joining Mac's paired phone. One arm or more per new rule (JS1 to JS13)
  // and per moved rule (DS9, EA5), each red on the rule that owns it;
  // `alsoRed` names the checks each was MEASURED reddening beside it.
  // ---------------------------------------------------------------------------
  {
    n: 'JS1a',
    rule: 'JS1',
    alsoRed: ['hostile', 'joins'],
    name: 'the word read in routes.ts',
    why: 'D2, D3: the composer never learns the word, so a query without it is answered as before and a held device asking with it is refused as an unknown parameter; taught it, a Mac held to his door would answer the word with its own list.',
    file: ROUTES,
    from: "const SESSIONS_QUERY_NAMES: readonly string[] = ['show', 'group', 'sort', 'agent', 'machine'];",
    to: "const SESSIONS_QUERY_NAMES: readonly string[] = ['show', 'group', 'sort', 'agent', 'machine', 'with'];",
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS2a',
    rule: 'JS2',
    alsoRed: ['JS3', 'hostile', 'joins'],
    name: 'the word answered by the phone’s object',
    why: 'D3: a phone that asks with the word is answered over the shared facts; answered by the phone’s object it is refused as an unknown parameter and his phone never shows a joined project.',
    file: DEVICE_ROUTES,
    from: '      if (routes === phone && shared !== null) {',
    to: '      if (false) {',
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS2b',
    rule: 'JS2',
    alsoRed: ['hostile', 'joins'],
    name: 'a held device reaching the shared object',
    why: 'D3, D17: a Mac held to his door must never re-share another person’s sessions; a held device’s read of a shared id reaching the shared object hands it a session its scope never named.',
    file: DEVICE_ROUTES,
    from: '    routes === phone && shared !== null && sessionId !== null && isSharedSessionId(sessionId) ? shared : routes;',
    to: '    shared !== null && sessionId !== null && isSharedSessionId(sessionId) ? shared : routes;',
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS3a',
    rule: 'JS3',
    alsoRed: ['SP9', 'hostile', 'joins'],
    name: 'with: null on a plain answer',
    why: 'D3, P13: an echo only when asked, never "with": null; a plain answer carrying it moves every older phone’s bytes and a frozen set’s.',
    file: DEVICE_ROUTES,
    from: '      const answer = routes.sessions(query);',
    to: '      const plain = routes.sessions(query);\n      const answer = plain === null ? null : { ...plain, asked: { ...plain.asked, with: null as never } };',
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS4a',
    rule: 'JS4',
    alsoRed: ['JS12', 'joins'],
    name: 'sharedSessions() as the phone’s rows',
    why: 'D5, §15 Q2: the phone is shown the joins alone; sharedSessions() carries the way back’s tail, sessions a second Mac’s Orchestrator runs on his Mac, which the phone is not shown in this phase.',
    file: 'src/main/sharing/phone-shares.ts',
    from: "import { joinProjectsForPhone, joinSessionsForPhone, joinTargetForPhone, sharedSessionPartsOf } from './sessions';",
    to: "import { joinProjectsForPhone, sharedSessions as joinSessionsForPhone, joinTargetForPhone, sharedSessionPartsOf } from './sessions';",
    needs: ['gate', 'joins']
  },
  {
    n: 'JS4b',
    rule: 'JS4',
    alsoRed: ['joins'],
    name: 'sharedTargetOf as the phone’s resolver',
    why: 'D10, research 149 M8, M9: sharedTargetOf resolves the way back too and any id under a join’s hex; the phone’s relay would reach a way-back client or send a made-up id to the owner’s door.',
    file: 'src/main/sharing/phone-shares.ts',
    from: "import { joinProjectsForPhone, joinSessionsForPhone, joinTargetForPhone, sharedSessionPartsOf } from './sessions';",
    to: "import { joinProjectsForPhone, joinSessionsForPhone, sharedTargetOf as joinTargetForPhone, sharedSessionPartsOf } from './sessions';",
    needs: ['gate', 'joins']
  },
  {
    n: 'JS5a',
    rule: 'JS5',
    name: 'an await between the last check and the keys sent',
    why: 'D10, D15: a write is sent as the statement after the door’s last check with nothing awaited between; an await there lets a Remove, a level lowered or a tab closed land between the check and the send.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '      const answer = await bounded(t.client.keys(',
    to: '      await Promise.resolve();\n      const answer = await bounded(t.client.keys(',
    needs: ['gate']
  },
  {
    n: 'JS6a',
    rule: 'JS6',
    alsoRed: ['JS5', 'JS8', 'joins'],
    name: 'the phone’s screen relayed through the window’s held poll',
    why: 'D11, research 149 A1: a relayed HELD poll took one of the window’s two slots, and 4 of 9 window changes took 7.5 to 10.0 s.',
    file: 'src/main/sharing/phone-shares.ts',
    from: 't.client.screenNow(t.ownerId, relay)',
    to: 't.client.screen(t.ownerId, null)',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS6b',
    rule: 'JS6',
    name: 'screenNow taking the held poll',
    why: 'D11: the unheld read touches none of the window’s pacing; through screen( it takes a slot the window’s panes use.',
    file: 'src/main/sharing/client.ts',
    from: '  async screenNow(ownerId: string, relay: ShareRelay): Promise<PocketScreenAnswer | null> {\n',
    to: '  async screenNow(ownerId: string, relay: ShareRelay): Promise<PocketScreenAnswer | null> {\n    if (ownerId.length > 0) return this.screen(ownerId, null);\n',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS7a',
    rule: 'JS7',
    alsoRed: ['joins'],
    name: 'a write bound of 16 s',
    why: 'D13: the door answers 404 at 15 s and the phone reads that as the session gone; a relay that may answer later than the door is a session that vanishes from his phone.',
    file: 'src/main/sharing/phone-shares.ts',
    from: 'export const PHONE_SHARE_WRITE_MS = 12_000;',
    to: 'export const PHONE_SHARE_WRITE_MS = 16_000;',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS8a',
    rule: 'JS8',
    alsoRed: ['joins'],
    name: 'the owner’s typable passed through at Read',
    why: 'D12: typable describes the session, not the device; at Read the phone would raise a keyboard over a session it may not type into.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '    const screen: PocketScreen = { ...answer.screen, typable: false };',
    to: '    const screen: PocketScreen = { ...answer.screen };',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS8b',
    rule: 'JS8',
    alsoRed: ['hostile', 'joins'],
    name: 'keys sent at Read',
    why: 'D12, D15: at Read a write sends nothing; sent, the owner’s door refuses it, and the phone has spent a signed request at the owner on a write this Mac was never allowed.',
    file: 'src/main/sharing/phone-shares.ts',
    from: "      if (t.level !== 'read-write' || !still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };\n      const answer = await bounded(t.client.keys(",
    to: "      if (!still()) return { outcome: 'refused', reason: 'stopped', sentence: SHARE_WRITE_NOT_TAKEN(t.from) };\n      const answer = await bounded(t.client.keys(",
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS9a',
    rule: 'JS9',
    alsoRed: ['hostile', 'joins'],
    name: 'End relayed with the shared id',
    why: 'D16, research 149 M2: End on a shared id answers the id nobody has’s bytes; handed the shared id, the door’s own End answers its own refusal and tells a phone which ids exist.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '    end: (input) => own.end({ sessionId: isSharedSessionId(input.sessionId) ? POCKET_NO_SESSION : input.sessionId, batch: input.batch }),',
    to: '    end: (input) => own.end(input),',
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS9b',
    rule: 'JS9',
    alsoRed: ['hostile', 'joins'],
    name: 'an unresolved id’s keys handed the shared id',
    why: 'D16: a share: id the resolver does not hold (a way-back id, a made-up one, a closed tab’s) is the id nobody has for every verb.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '      if (t === null) return own.keys({ sessionId: POCKET_NO_SESSION, keys: input.keys, turn: input.turn, dialog: input.dialog }, still);',
    to: '      if (t === null) return own.keys(input, still);',
    needs: ['gate', 'hostile', 'joins']
  },
  {
    n: 'JS10a',
    rule: 'JS10',
    name: 'the alerts composed over the phone’s facts',
    why: 'D4, §0.1 item 1: an alert over the phone’s facts names another person’s session to Apple; the alerts keep the door’s own facts.',
    file: CAPABILITIES,
    from: '  const alertRoutes = createPocketRoutes(facts);',
    to: '  const alertRoutes = createPocketRoutes(phoneShares.facts);',
    needs: ['gate']
  },
  {
    n: 'JS10b',
    rule: 'JS10',
    alsoRed: ['WB6'],
    name: 'the way back handed the phone’s writes',
    why: 'D4, §0.1 item 1: the way back answers a second Mac’s asks; over the phone’s writes it would relay a write into a third person’s session.',
    file: CAPABILITIES,
    from: '  startWaybackDoors({ facts, writes: pocketWrites });',
    to: '  startWaybackDoors({ facts, writes: phoneShares.writes });',
    needs: ['gate']
  },
  {
    n: 'JS11a',
    rule: 'JS11',
    alsoRed: ['joins'],
    name: 'deps.phone for a scoped device',
    why: 'D17: a Mac held to his door keeps the door’s own writes; handed the phone’s, it relays into another person’s session.',
    file: IPC,
    from: 'scopedPocketWrites(this.deps.writes, sees)',
    to: 'scopedPocketWrites(this.deps.phone?.writes ?? this.deps.writes, sees)',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS12a',
    rule: 'JS12',
    alsoRed: ['joins'],
    name: 'the id grammar check dropped',
    why: 'D6, research 149 M11: a row the phone can neither open nor write to is listed; a 128-character owner id makes a 151-character shared id.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '...joinSessionsForPhone().filter((s) => isPhoneSessionId(s.id))',
    to: '...joinSessionsForPhone()',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS13a',
    rule: 'JS13',
    alsoRed: ['SP3'],
    name: 'a log line naming the text relayed',
    why: 'D19, Phase 311’s rule: nothing of what crosses is logged; a message’s words in a log line outlive the session and reach a crash report.',
    file: 'src/main/sharing/phone-shares.ts',
    from: '  const base = deps.facts;',
    to: "  const base = deps.facts;\n  console.info('relayed', (deps as unknown as { text?: string }).text);",
    needs: ['gate']
  },
  {
    n: 'DS9p',
    rule: 'DS9',
    name: 'the phone’s relay naming the device writes past the id nobody has',
    why: 'Phase 381 moved DS9 to let phone-shares.ts name device-writes for POCKET_NO_SESSION alone; anything more is a second door into the scoped writes.',
    file: 'src/main/sharing/phone-shares.ts',
    from: "import { POCKET_NO_SESSION } from '../pocket/device-writes';",
    to: "import { POCKET_NO_SESSION, scopedPocketWrites } from '../pocket/device-writes';\nvoid scopedPocketWrites;",
    needs: ['gate']
  },
  {
    n: 'EA5p',
    rule: 'EA5',
    name: 'the window’s rows no longer the join loop',
    why: 'Phase 381 factored the join loop into joinRowsOf, which the window’s merge and the phone both read; a merge that stops calling it lists nothing of the joins.',
    file: SHARING_SESSIONS,
    from: '  const out = joinRowsOf(kept);',
    to: '  const out: Session[] = [];',
    needs: ['gate']
  },
  // ---------------------------------------------------------------------------
  // PHASE 381's FIX ROUND: a read of his phone never holds the line the
  // window's list and writes need (JS14, row J17: the attack lens's A9, the
  // window's keys 7,613 ms behind a slow answer to his phone), and the owner's
  // id is matched exactly (row J4's near misses: the attack lens's plant P3,
  // which every shipping gate left green).
  // ---------------------------------------------------------------------------
  {
    n: 'JS14a',
    rule: 'JS14',
    alsoRed: ['joins'],
    name: 'his phone free to take the last line',
    why: 'The fix round: a read of his phone that takes the last line makes the window\u2019s list and keys wait behind it; the attack lens measured 7,613 ms against 18 with the phone off.',
    file: 'src/main/sharing/client.ts',
    from: '    return this.flying <= SHARE_LINES_MAX - 2;',
    to: '    return true;',
    needs: ['gate', 'joins']
  },
  {
    n: 'JS14b',
    rule: 'JS14',
    alsoRed: ['joins'],
    name: 'his phone\u2019s read never cut for the window',
    why: 'The fix round: a read of his phone already in flight when the window grows to every line holds the last one until the owner answers, seconds for a large page; cut, the window waits one line\u2019s turn.',
    file: 'src/main/sharing/client.ts',
    // RE-ANCHORED BY PHASE 382 (build/p382/SPEC.md §8.3): filesRead ends on the same exchange, so phoneRead's own room ask names it.
    from: "      if (!lines.roomForPhone()) {\n        await lines.roomChanged(Math.min(left, SHARE_PHONE_ROOM_SLICE_MS));\n        continue;\n      }\n      const answer = await exchange(this.agent, this.dial, 'GET', target, { ...this.signed('GET', target, Buffer.alloc(0)) }, null, Math.min(SHARE_REQUEST_MS, left), true);",
    to: "      if (!lines.roomForPhone()) {\n        await lines.roomChanged(Math.min(left, SHARE_PHONE_ROOM_SLICE_MS));\n        continue;\n      }\n      const answer = await exchange(this.agent, this.dial, 'GET', target, { ...this.signed('GET', target, Buffer.alloc(0)) }, null, Math.min(SHARE_REQUEST_MS, left), false);",
    needs: ['gate', 'joins']
  },
  {
    n: 'JS14c',
    rule: 'JS14',
    alsoRed: ['joins'],
    name: 'the page relayed on the window\u2019s read path',
    why: 'The fix round: a relayed read not handed its relay goes by the window\u2019s own read path, takes any line and is never cut.',
    file: 'src/main/sharing/phone-shares.ts',
    from: 't.client.session(t.ownerId, relay)',
    to: 't.client.session(t.ownerId)',
    needs: ['gate', 'joins']
  },
  {
    n: 'J4p',
    rule: 'joins',
    name: 'the owner\u2019s id matched by a prefix',
    why: 'D10, the attack lens\u2019s P3: a forged share:<hex>:s-claude typed into the owner\u2019s s-claude-p1; the resolver holds the owner\u2019s id to the join\u2019s current list exactly.',
    file: SHARING_SESSIONS,
    from: '  if (l === undefined || !l.rows.some((r) => r.sessionId === parts.ownerId)) return null;',
    to: '  if (l === undefined || !l.rows.some((r) => r.sessionId.startsWith(parts.ownerId))) return null;',
    needs: ['joins']
  },
  // -------------------------------------------------------------------------
  // PHASE 382 (build/p382/SPEC.md §8.3): a Sessions share can show the
  // project's files and git history. One arm per FD rule, at least, each red
  // on the rule that owns it; the self-test in conformance:pocket breaks the
  // same clauses in memory beside controls.
  // -------------------------------------------------------------------------
  {
    n: "FD1a",
    rule: "FD1",
    name: "a files id in the phone’s table",
    why: "D1: a files route that is a phone route is proposed on every person’s Phone page, served to every phone once allowed, and moves the route pin and the frozen sets.",
    file: TABLE,
    from: "  { id: 'rename', method: 'POST', path: '/v1/rename', reads: false, windowOnly: false, signed: true }",
    to: "  { id: 'rename', method: 'POST', path: '/v1/rename', reads: false, windowOnly: false, signed: true },\n  { id: 'tree' as never, method: 'GET', path: '/v1/tree', reads: true, windowOnly: false, signed: true }",
    needs: ["gate"]
  },
  {
    n: "FD1b",
    rule: "FD1",
    name: "the five appended to the Orchestrator’s ids",
    why: "D1, research 150 O18: every reader that asks the four would read a Sessions Mac with the box as an Orchestrator, and OR0 reads it so.",
    file: TABLE,
    from: "export const POCKET_PEER_ROUTE_IDS = ['hold', 'pull', 'propose', 'answer'] as const;",
    to: "export const POCKET_PEER_ROUTE_IDS = ['hold', 'pull', 'propose', 'answer', 'tree', 'file', 'changes', 'log', 'commit'] as const;",
    needs: ["gate"]
  },
  {
    n: "FD2a",
    rule: "FD2",
    alsoRed: ["hostile"],
    name: "a phone reaching the five",
    why: "D5: a phone has no scope and reaches no peer route; a phone that reads the files of every project on his Mac is the one thing a Sessions share must never widen to.",
    file: DEVICE_SCOPE,
    from: "  if (scope === undefined) return NO_PEER_ROUTES;",
    to: "  if (scope === undefined) return POCKET_FILES_ROUTE_IDS as never;",
    needs: ["gate", "hostile"]
  },
  {
    n: "FD3a",
    rule: "FD3",
    name: "peerRoutes() composing its own set",
    why: "D5: the posted set has one composer; a second one that claims a files port forwards the five with nothing composed to answer them.",
    file: IPC,
    from: "return postedPeerRoutesOf(this.fields(), { peer: this.deps.peer !== undefined, files: this.deps.files !== undefined });",
    to: "return postedPeerRoutesOf(this.fields(), { peer: this.deps.peer !== undefined, files: true });",
    needs: ["gate"]
  },
  {
    n: "FD4a",
    rule: "FD4",
    name: "four of the five read whole",
    why: "D2: a half-files row is refused whole, never partially merged, so no store hand-edited or written by a later build reaches a route nobody agreed to.",
    file: DEVICE_SCOPE,
    from: "  return holdsFilesRoutes(routes) && !holdsAnyOrchestratorRoute(routes);",
    to: "  return !holdsAnyOrchestratorRoute(routes);",
    needs: ["gate"]
  },
  {
    n: "FD4b",
    rule: "FD4",
    name: "the five beside hold read whole",
    why: "D2: files beside an Orchestrator route is a shape no press writes; read whole it would hand an Orchestrator Mac the owner’s working tree too.",
    file: DEVICE_SCOPE,
    from: "  return holdsFilesRoutes(routes) && !holdsAnyOrchestratorRoute(routes);",
    to: "  return holdsFilesRoutes(routes);",
    needs: ["gate"]
  },
  {
    n: "FD4c",
    rule: "FD4",
    name: "a raise dropping the five",
    why: "D2: a level press keeps what the Mac was shared; a raise that drops the five silently narrows a share the owner made.",
    file: DEVICE_SCOPE,
    from: "  const kept = scope.routes.filter((id) => isOrchestratorRoute(id) || isFilesRoute(id));",
    to: "  const kept = scope.routes.filter((id) => isOrchestratorRoute(id));",
    needs: ["gate"]
  },
  {
    n: "FD5a",
    rule: "FD5",
    name: "a draft with files: ‘yes’",
    why: "D3, his ruling 1: only exactly true from the sheet asks for files; a truthy value is a widening no person ticked.",
    file: INVITES,
    from: "files === true && flavor === 'sessions'",
    to: "Boolean(files) && flavor === 'sessions'",
    needs: ["gate"]
  },
  {
    n: "FD6a",
    rule: "FD6",
    name: "the words composed twice",
    why: "D4: the share line and the device line say one thing of one share through one composer; two spellings drift.",
    file: PAIRING,
    from: "  const files = filesWordsOf(invite.routes);",
    to: "  const files = holdsFilesRoutes(invite.routes) ? 'files and history' : '';",
    needs: ["gate"]
  },
  {
    n: "FD7a",
    rule: "FD7",
    alsoRed: ["hostile"],
    name: "the files port asked before the device’s own routes",
    why: "D6: a files route not held to the device’s stored scope reaches every paired Mac and phone.",
    file: PEER_SERVER,
    from: "    if (!reaches(device, request.route)) return refuse('route');\n\n    let answer",
    to: "    if (!isFilesRoute(request.route) && !reaches(device, request.route)) return refuse('route');\n\n    let answer",
    needs: ["gate", "hostile"]
  },
  {
    n: "FD8a",
    rule: "FD8",
    name: "core.fsmonitor=false dropped",
    why: "D9, research 150 O9: a repository’s own fsmonitor hook runs on every status another Mac asks for.",
    file: FILES_GIT,
    from: "  '-c',\n  'core.fsmonitor=false',\n",
    to: "",
    needs: ["gate"]
  },
  {
    n: "FD8b",
    rule: "FD8",
    name: "the emptied drivers dropped",
    why: "D9, research 150 O8: status runs a clean filter and a long-running filter.process named by the repository.",
    file: FILES_GIT,
    from: "  return run([...emptied, ...args], cap, stdin, keepFirst);",
    to: "  return run([...args], cap, stdin, keepFirst);",
    needs: ["gate"]
  },
  {
    n: "FD8c",
    rule: "FD8",
    name: "GIT_NO_LAZY_FETCH dropped",
    why: "D9, research 150 O10: a partial clone fetches missing blobs and writes packs on another Mac’s ask.",
    file: FILES_GIT,
    from: "      env: FILES_GIT_ENV,\n",
    to: "",
    needs: ["gate"]
  },
  {
    n: "FD8d",
    rule: "FD8",
    name: "--end-of-options dropped before a sha",
    why: "D9, research 150 O11: a value another Mac sent read as an option (show --output wrote a file).",
    file: FILES_DOOR,
    from: "['cat-file', '-t', '--end-of-options', sha]",
    to: "['cat-file', '-t', sha]",
    needs: ["gate"]
  },
  {
    n: "FD9a",
    rule: "FD9",
    name: "the after-proof dropped",
    why: "D7, research 150 a4: a folder renamed with another after the hold served the other folder’s README 2 of 400.",
    file: FILES_DOOR,
    from: "      if (!sameFolder(place, held)) return emptyAnswerOf(route, 'moved', q);\n",
    to: "",
    needs: ["gate"]
  },
  {
    n: "FD9b",
    rule: "FD9",
    alsoRed: ["hostile"],
    name: "a working file read before git showed it",
    why: "D8, D10, his ruling 2: an ignored file’s bytes are read before git said it shows them.",
    file: FILES_DOOR,
    from: "  if (segments === null || !(await shown(r, path))) return { status: 'notshown', path, work: null, head: null };",
    to: "  if (segments === null) return { status: 'notshown', path, work: null, head: null };",
    needs: ["gate", "hostile"]
  },
  {
    n: "FD9c",
    rule: "FD9",
    name: "a git call of a reading that proves nothing after it",
    why: "D7: the folder is proved after every git call, so a swap during a read is refused as soon as it is seen.",
    file: FILES_DOOR,
    from: "  const out = await filesGit(r.place, args, cap, undefined, keepFirst);\n  r.still();",
    to: "  const out = await filesGit(r.place, args, cap, undefined, keepFirst);",
    needs: ["gate"]
  },
  {
    n: "FD10a",
    rule: "FD10",
    name: ".git compared case-sensitively",
    why: "D8: APFS folds case, so .GIT/config is .git/config on his disk.",
    file: FILES_GIT,
    from: "  const folded = segment.toLowerCase();",
    to: "  const folded = segment;",
    needs: ["gate"]
  },
  {
    n: "FD11a",
    rule: "FD11",
    name: "the old side unasked",
    why: "D15, research 150 O17: a secret committed, renamed and then ignored shows its old name and bytes.",
    file: FILES_DOOR,
    from: "  const sides = orig === undefined ? [path] : [path, orig];",
    to: "  const sides = [path];",
    needs: ["gate"]
  },
  {
    n: "FD12a",
    rule: "FD12",
    name: "a cap re-spelled",
    why: "§8.2 FD12: the files door and the remote face never disagree on how much of a file is shown.",
    file: FILES_DOOR,
    from: "const BLOB_READ_BYTES = REMOTE_FILE_MAX_BYTES + 1;",
    to: "const BLOB_READ_BYTES = 90_000 + 1;",
    needs: ["gate"]
  },
  {
    n: "FD13a",
    rule: "FD13",
    name: "a log naming a path",
    why: "D17: a path logged outlives the share in a log file and a crash report.",
    file: FILES_DOOR,
    from: "    filesLog.warn(`a shared files read answered ${word}`);",
    to: "    const path = word;\n    filesLog.warn(`a shared files read answered ${word}`, path);",
    needs: ["gate"]
  },
  {
    n: "FD14a",
    rule: "FD14",
    name: "putFile without the shared refusal",
    why: "D20, row J9: a write channel refused only by absence is one ipc call away from a write on his Mac or another’s.",
    file: MACHINES_IPC,
    from: "      refuseSharedMachine(input.machineId);\n      return putFileOnMachine(input);",
    to: "      return putFileOnMachine(input);",
    needs: ["gate"]
  },
  {
    n: "FD16a",
    rule: "FD16",
    name: "files written to the joins store",
    why: "D19, D25: a stored field is erased by a 0.123.0 write, and the joins store is on the joining Mac’s disk.",
    file: SHARING_SESSIONS,
    from: "  filesOf.set(joinId, { files, revision });",
    to: "  filesOf.set(joinId, { files, revision });\n  void withJoin(joinId, (j) => j);",
    needs: ["gate"]
  },
  // ---- PHASE 382's FIX ROUND (build/p382/SPEC.md §As built, the fix round) ----
  {
    n: "FD8e",
    rule: "FD8",
    alsoRed: ["files"],
    name: "status let into a submodule",
    why: "The attack lens's A1: status recurses into a submodule and runs the clean filter its own config names, on another Mac's ask.",
    file: FILES_DOOR,
    from: "'--untracked-files=all', '--ignore-submodules=all']",
    to: "'--untracked-files=all']",
    needs: ["gate", "files"]
  },
  {
    n: "FD8f",
    rule: "FD8",
    name: "shownExactly listing ignored files",
    why: "His ruling 2: an ignored file is never shown; --exclude-standard is what leaves it out.",
    file: FILES_GIT,
    from: "['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', literalPathspec(path)]",
    to: "['ls-files', '-z', '--cached', '--others', '--', literalPathspec(path)]",
    needs: ["gate"]
  },
  {
    n: "FD8g",
    rule: "files",
    name: "a large blob sent as its size alone",
    why: "The matrix lens: an unchanged 220 KB file drew HEAD's side empty, so its diff read wholly added.",
    file: FILES_DOOR,
    from: "  const blob = await git(r, ['cat-file', 'blob', '--end-of-options', rev], over ? REMOTE_FILE_MAX_BYTES : BLOB_READ_BYTES, over);",
    to: "  if (over) return { b64: '', bytes: size, truncated: true, binary: false };\n  const blob = await git(r, ['cat-file', 'blob', '--end-of-options', rev], BLOB_READ_BYTES);",
    needs: ["files"]
  },
  {
    n: "FD8h",
    rule: "files",
    name: "the revision's per-path proof one call at a time, the listing in one block",
    why: "The attack lens's A5: a root listing of 60,000 entries held the owner's main thread 159 to 174 ms, and his keys pass through it.",
    file: FILES_DOOR,
    from: "function nextTurn(): Promise<void> {\n  return new Promise((resolve) => setImmediate(resolve));\n}",
    to: "function nextTurn(): Promise<void> {\n  return Promise.resolve();\n}",
    needs: ["files"]
  },
  // ---- PHASE 382's SECOND FIX ROUND (his ruling of 2026-12-08; build/p382/SPEC.md §As built) ----
  {
    n: "FD8i",
    rule: "FD8",
    alsoRed: ["files"],
    name: "the filter drivers listed by a regexp again",
    why: "The reverify's R1: in a UTF-8 locale git's regexp matches no key holding a byte that is not UTF-8, so a driver named 0xFF was never emptied and ran on the owner's Mac.",
    file: FILES_GIT,
    from: "run(['config', '-z', '--name-only', '--list'], CONFIG_KEYS_BYTES)",
    to: "run(['config', '-z', '--name-only', '--get-regexp', '^filter\\\\.'], CONFIG_KEYS_BYTES)",
    needs: ["gate", "files"]
  },
  {
    n: "FD8j",
    rule: "FD8",
    alsoRed: ["files"],
    name: "a filter key decoded lossily",
    why: "The reverify's R1: 0xFF read as U+FFFD empties the driver U+FFFD, and the driver 0xFF runs.",
    file: FILES_GIT,
    from: "    const key = exactText(raw);\n    if (key === null) return null;",
    to: "    const key = raw.toString('utf8');",
    needs: ["gate", "files"]
  },
  {
    n: "FD8k",
    rule: "FD8",
    name: "a driver name spelled with no exact check",
    why: "The second fix round: a name is spelled into -c only when it is exact UTF-8.",
    file: FILES_GIT,
    from: " && !name.includes('\\0') && exactText(Buffer.from(name, 'utf8')) === name;",
    to: " && !name.includes('\\0');",
    needs: ["gate"]
  },
  {
    n: "FD8l",
    rule: "files",
    name: "same answered over a cut side",
    why: "The reverify's R3: a file changed only past byte 90,000 at the same size read same while Changes listed it.",
    file: FILES_DOOR,
    from: "    !head.truncated &&\n    !workSide.truncated &&\n",
    to: "",
    needs: ["files"]
  },
  // ---- PHASE 382's THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"; build/p382/SPEC.md §As built) ----
  {
    n: "FD8m",
    rule: "FD8",
    alsoRed: ["files"],
    name: "the empty-named driver left unemptied",
    why: "The second reverify: a driver named nothing ([filter \"\"], attribute filter=) ran its clean program on the owner's Mac on a joined Mac's first changes read; git reads -c filter..clean= as its key.",
    file: FILES_GIT,
    from: "    if (last < 'filter.'.length) continue;",
    to: "    if (last <= 'filter.'.length) continue;",
    needs: ["gate", "files"]
  },
  {
    n: "FD15a",
    rule: "FD15",
    alsoRed: ["files"],
    name: "a files read on the window’s agent",
    why: "His ruling of 2026-12-08: files reads get a connection of their own; on a window line a files read held, delayed or queued ahead of a key, a list read, a pane's poll and his phone's read, in orders no rationing held.",
    file: 'src/main/sharing/client.ts',
    from: "    return exchange(this.filesAgent, this.dial,",
    to: "    return exchange(this.agent as PinnedAgent, this.dial,",
    needs: ["gate", "files"]
  },
  {
    n: "FD15b",
    rule: "FD15",
    alsoRed: ["files"],
    name: "a files line opened before the door said it holds one",
    why: "Against an owner at an earlier version nothing new is opened: his door holds no files line apart, and a fourth line from this address could take his phone's.",
    file: 'src/main/sharing/client.ts',
    from: "    if (this.lines.filesLine !== true || ms <= 0) return",
    to: "    if (ms <= 0) return",
    needs: ["gate", "files"]
  },
  {
    n: "FD15c",
    rule: "FD15",
    name: "the files agent’s gate the window’s",
    why: "A join holds ONE files line; on the window's gate it would take one of the three a key and a list read need.",
    file: 'src/main/sharing/client.ts',
    from: "              lines: new DoorLines(1),\n              alpn: SHARE_FILES_ALPN",
    to: "              lines: this.lines as DoorLines,\n              alpn: SHARE_FILES_ALPN",
    needs: ["gate"]
  },
  {
    n: "FD15d",
    rule: "FD15",
    name: "a files line the door did not answer as one handed over",
    why: "A door that did not count a line apart counts it as one of the address's four; a request is never written to it.",
    file: 'src/main/sharing/client.ts',
    from: "          else if (socket.alpnProtocol !== SHARE_FILES_ALPN) {\n            fail('dial');\n            return;\n          }",
    to: "",
    needs: ["gate"]
  },
  {
    n: "FD15e",
    rule: "FD15",
    name: "the window’s gate counting files reads again",
    why: "The two rounds' rationing is gone: the window's gate counts the window's requests and his phone's reads, the parent's.",
    file: 'src/main/sharing/client.ts',
    from: "  begin(cut: (() => void) | null): () => void {",
    to: "  begin(cut: (() => void) | null, files = false): () => void {\n    void files;",
    needs: ["gate"]
  },
  {
    n: "FD15f",
    rule: "FD15",
    alsoRed: ["files"],
    name: "the window’s line naming no protocol",
    why: "The window's handshake is how a door of this version says it holds files lines apart; with no protocol named it says nothing and the Explorer reads nothing.",
    file: 'src/main/sharing/client.ts',
    from: "              lines: this.lines,\n              alpn: SHARE_WINDOW_ALPN",
    to: "              lines: this.lines,\n              alpn: ''",
    needs: ["gate", "files"]
  },
  {
    n: "FD17a",
    rule: "FD17",
    alsoRed: ["files"],
    name: "two spares a source",
    why: "One connection past the four proves a files line; a second lets a stranger hold two handshakes more than the parent let him.",
    file: LIMITS,
    from: "export const PER_SOURCE_SPARE = 1;",
    to: "export const PER_SOURCE_SPARE = 2;",
    needs: ["gate", "files"]
  },
  {
    n: "FD17b",
    rule: "FD17",
    alsoRed: ["files"],
    name: "a spare taking a place while the four are held",
    why: "A fifth ordinary line from one address is refused, as P3 reads; a spare that takes a place makes it five.",
    file: LIMITS,
    from: "        if (kind !== 'spare' || count.held >= max) return false;",
    to: "        if (kind !== 'spare') return false;",
    needs: ["gate", "files"]
  },
  {
    n: "FD17c",
    rule: "FD17",
    alsoRed: ["files"],
    name: "a files line kept in its source’s count",
    why: "A files line counted among the four takes the place his phone behind the same address keeps beside the parent's join.",
    file: LISTENER,
    from: "      ticket.toFiles();\n      handOver();",
    to: "      ticket.settle();\n      handOver();",
    needs: ["gate", "files"]
  },
  {
    n: "FD17d",
    rule: "FD17",
    alsoRed: ["files", "hostile"],
    name: "any paired key’s files line counted apart",
    why: "A phone, a Mac joined without the box or an Orchestrator Mac naming the files protocol would hold a fifth connection: only a key whose pin says files has one.",
    file: LISTENER,
    from: "      if (spki === null || channel === null || !filesKeys.has(spki) || filesLines.has(channel)) {",
    to: "      if (spki === null || channel === null || filesLines.has(channel)) {",
    needs: ["gate", "files", "hostile"]
  },
  {
    n: "FD17e",
    rule: "FD17",
    alsoRed: ["files", "hostile"],
    name: "a window route on a files line",
    why: "The files line carries the five files routes and nothing else, so it can never become a fourth window line.",
    file: LISTENER,
    from: "    if (isFilesRow(route) !== state.files) return refuseRequest(res, 'route');",
    to: "    if (isFilesRow(route) && !state.files) return refuseRequest(res, 'route');",
    needs: ["gate", "files", "hostile"]
  },
  {
    n: "FD17f",
    rule: "FD17",
    alsoRed: ["files"],
    name: "a files route on a window line",
    why: "A files read on a window line holds a line a key, a list read or his phone needs.",
    file: LISTENER,
    from: "    if (isFilesRow(route) !== state.files) return refuseRequest(res, 'route');",
    to: "    if (!isFilesRow(route) && state.files) return refuseRequest(res, 'route');",
    needs: ["gate", "files"]
  },
  {
    n: "FD17g",
    rule: "FD17",
    alsoRed: ["files", "hostile"],
    name: "the door answering no protocol",
    why: "With no protocol answered a files line cannot say what it is, and the joined Mac reads its door as an earlier one.",
    file: LISTENER,
    from: "      ALPNProtocols: [...DOOR_ALPN_PROTOCOLS]",
    to: "      ALPNProtocols: ['http/1.1']",
    needs: ["gate", "files", "hostile"]
  },
  {
    n: "FD17h",
    rule: "FD17",
    name: "main composing its pins on its own",
    why: "Main's pins and the tests' come from one rule, doorPinsOf; a second spelling can say files for a key no stored scope grants.",
    file: IPC,
    from: "    return doorPinsOf(this.fields().phones);",
    to: "    return this.fields().phones.map((p) => ({ phoneId: p.id, spkiSha256: clientKeyPinOf(p.clientKey), files: true as const }));",
    needs: ["gate"]
  }
];


// ---------------------------------------------------------------------------
// The clone, and the checks run inside it
// ---------------------------------------------------------------------------

// PHASE 349: under P313_SCRATCH when the caller names one, else /private/tmp
// as before. The directory must exist; the clone is made inside it.
const scratch = mkdtempSync(join(process.env['P313_SCRATCH'] ?? '/private/tmp', `p313-ablation-${String(process.pid)}-`));
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

function buildClone() {
  for (const name of ['src', 'build']) {
    const r = spawnSync('cp', ['-Rc', join(REPO, name), join(scratch, name)], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error(`cp -Rc ${name} failed: ${r.stderr}`);
  }
  // EVERY tsconfig: tsx resolves project references out of tsconfig.json and a
  // clone holding one alone dies on a missing sibling (ablation:p275's lesson).
  // AND electron.vite.config.ts, whose door entry conformance:pocket U5 reads
  // (Phase 330).
  // PHASE 316.7: and vitest.config.ts, which the `unit` check runs under.
  for (const name of ['package.json', 'electron.vite.config.ts', 'vitest.config.ts', ...readdirSync(REPO).filter((f) => /^tsconfig(\.[a-z]+)?\.json$/.test(f))]) {
    writeFileSync(join(scratch, name), readFileSync(join(REPO, name)));
  }
  symlinkSync(join(REPO, 'node_modules'), join(scratch, 'node_modules'));
  // PHASE 333.12: the frozen launch set, which conformance:pocket AR3 and the
  // `allowed` check read (the legacy list is held to it), and nothing else of
  // ios/. Cloned like src/ and build/, so the clone writes nothing of the tree.
  const frozen = join('ios', 'TortieTests', 'Fixtures', 'frozen');
  mkdirSync(dirname(join(scratch, frozen)), { recursive: true });
  const r = spawnSync('cp', ['-Rc', join(REPO, frozen), join(scratch, frozen)], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`cp -Rc ${frozen} failed: ${r.stderr}`);
}

/**
 * Run the named checks inside the clone and answer the rules that went red.
 *
 * EACH ENTRY NAMES WHICH CHECKS IT NEEDS, and that is a cost decision with a
 * measurement behind it: the read gate takes about a tenth of a second and the
 * hostile client stands up a TLS listener and shakes hands, which is seconds.
 * Running both for every entry cost 205 s measured on 2026-09-22 with the page's
 * five arms still in, and an entry that edits only the bind's own module learns
 * nothing from the door's handshake. The base is run with the UNION, once, so
 * every delta below is still against one base.
 */
function runChecks(which = CHECKS.map(([name]) => name)) {
  const red = new Set();
  let code = 0;
  let text = '';
  for (const [name, argv, options] of CHECKS) {
    if (!which.includes(name)) continue;
    const r = spawnSync(process.execPath, options?.relative === true ? argv : argv.map((a) => join(scratch, a)), {
      cwd: scratch,
      env: { ...process.env, ...(options?.env ?? {}) },
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      timeout: 120_000
    });
    const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
    text += out;
    // PHASE 348: a check that DIED rather than answered (a signal, a spawn
    // error, the timeout) prints no rule at all, and an arm then reads "red
    // instead: nothing numbered" with nothing to say why. Measured on
    // 2026-10-19: two of 130 arms read so while the machine grew its swap, and
    // each reddened its own rule when run again alone. Say how the check ended.
    if (r.error !== undefined || r.signal !== null) text += `\n${name} did not answer: ${r.error !== undefined ? r.error.message : `ended by ${String(r.signal)}`}\n`;
    if ((r.status ?? 1) !== 0) code = 1;
    if ((r.status ?? 1) !== 0 && options?.tag !== undefined) {
      red.add(options.tag);
      text += `\n[p313 ${options.tag}] ${name} exited ${String(r.status)}: ${out.split('\n').filter((l) => /FAIL|✗|×|AssertionError|expected/.test(l)).slice(0, 4).join(' // ')}\n`;
    }
    // LOWERCASE TAGS COUNT TOO. The hostile client prints `[p313 hostile]` and
    // the first draft of this regex demanded a leading capital, so every arm
    // driven by the client was invisible here: the S4 entry below reddens the
    // read gate AND arm 15, and only the gate was ever reported.
    for (const m of out.matchAll(/\[p313 ([A-Za-z]+[0-9a-z]*)\]/g)) red.add(m[1]);
  }
  return { code, red: [...red], text };
}

/**
 * Which checks an entry needs.
 *
 * A `hostile` finding belongs to the live client, so an entry whose rule is not
 * one of its needs the read gate alone. An entry that touches the route table,
 * the pairing window or the client itself runs both, because those are the
 * clauses where a read of the source and a drive of a live door can disagree.
 */
function checksFor(entry) {
  if (entry.needs !== undefined) return entry.needs;
  if (entry.file === HOSTILE) return ['gate', 'hostile'];
  if (entry.file === ROUTES || entry.file === PAIRING || entry.file === FACTS || entry.file === TABLE) return ['gate', 'hostile'];
  return ['gate'];
}

/** Put one clone file back and prove it by sha256 against the worktree. */
function restore(rel) {
  const want = readFileSync(join(REPO, rel));
  writeFileSync(join(scratch, rel), want);
  const got = readFileSync(join(scratch, rel));
  if (sha(got) !== sha(want)) throw new Error(`${rel} did not restore: sha256 ${sha(got)} against ${sha(want)}`);
}

/**
 * One exact replacement inside the clone; a function replacer, so `$&` stays
 * literal. Since Phase 317 `from` may be a RegExp, for an arm on a file another
 * builder writes in the same round whose spacing this harness should not pin,
 * and `to` may then be a function of the match and its groups.
 */
function ablate(rel, from, to) {
  const path = join(scratch, rel);
  if (!existsSync(path)) return false;
  const text = readFileSync(path, 'utf8');
  if (from instanceof RegExp) {
    from.lastIndex = 0;
    if (!from.test(text)) return false;
    from.lastIndex = 0;
  } else if (!text.includes(from)) {
    return false;
  }
  writeFileSync(path, text.replace(from, typeof to === 'function' ? to : () => to), 'utf8');
  return true;
}

let cleaned = false;
const clean = () => {
  if (cleaned) return;
  cleaned = true;
  try {
    rmSync(scratch, { recursive: true, force: true });
  } catch {
    /* a scratch directory; not fatal */
  }
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    clean();
    process.exit(130);
  });
}

// The worktree's bytes for every file an entry touches, BEFORE anything runs,
// so the report can say the worktree was never written.
const touched = [...new Set(ABLATIONS.map((a) => a.file))].filter((f) => existsSync(join(REPO, f)));
const before = new Map(touched.map((f) => [f, sha(readFileSync(join(REPO, f)))]));

const problems = [];
const table = [];
let ran = 0;
const started = Date.now();

try {
  buildClone();
  say(`clone at ${scratch}, node_modules symlinked, nothing under a home touched`);
  const base = runChecks();
  const baseRed = new Set(base.red);
  if (base.code === 0) {
    say(`base: the ${String(CHECKS.length)} checks are green, 0 rules red`);
  } else {
    say(`base: ALREADY RED on ${baseRed.size === 0 ? 'no numbered rule, so a check failed to run' : [...baseRed].join(', ')}`);
    for (const line of base.text.split('\n').filter((l) => l.includes('[p313 ')).slice(0, 8)) {
      say(`  base failure: ${line.trim().slice(0, 220)}`);
    }
    if (process.env['P313_ALLOW_RED_BASE'] !== '1') {
      problems.push(
        'the checks were red before any ablation ran. Every reading below is still a DELTA against that base, ' +
          'but re-run with P313_ALLOW_RED_BASE=1 once you know why.'
      );
    }
  }

  const only = (process.env['P313_ONLY'] ?? '').split(',').map((s) => s.trim()).filter((s) => s !== '');
  for (const entry of ABLATIONS) {
    if (only.length > 0 && !only.includes(entry.n)) continue;
    if (!ablate(entry.file, entry.from, entry.to)) {
      problems.push(
        `${entry.n} "${entry.name}": the shape to ablate is not in ${entry.file}. Either the clause moved, and this ` +
          `entry moves with it in the same commit, or it is gone and ${entry.rule} is unproven. It looked for: ` +
          `${(entry.from instanceof RegExp ? String(entry.from) : JSON.stringify(entry.from)).slice(0, 180)}`
      );
      table.push([entry.n, entry.rule, 'SHAPE MISSING', '']);
      continue;
    }
    ran += 1;
    // THE ARM'S OWN RESTORE IS IN A FINALLY (Phase 317), so an arm whose check
    // throws still leaves the clone as the worktree is, proved by sha256,
    // before the next arm reads it.
    try {
      const out = runChecks(checksFor(entry));
      const newlyRed = out.red.filter((r) => !baseRed.has(r));
      // `alsoRed` names rules the SAME clause owns a second half of (Phase 314's
      // push route is both a new word in the table and a moved membership pin), and
      // every one of them must go newly red too, or the arm proves only one half.
      const own = [entry.rule, ...(entry.alsoRed ?? [])].every((r) => newlyRed.includes(r));
      table.push([entry.n, entry.rule, out.code === 0 ? 'GREEN' : own ? 'red' : 'RED ELSEWHERE', newlyRed.join(',')]);
      say(`${entry.n.padEnd(4)} ${entry.rule.padEnd(4)} ${entry.name}: exit ${String(out.code)}, newly red ${newlyRed.join(', ') || 'nothing'}`);
      if (out.code === 0) {
        problems.push(
          `${entry.n} "${entry.name}": the checks stayed GREEN. ${entry.why} Nothing notices, so ${entry.rule} is decoration.`
        );
      } else if (!own) {
        const lines = out.text.split('\n').filter((l) => l.includes('[p313 ')).slice(0, 3).map((l) => l.trim().slice(0, 220));
        // With nothing numbered, the last lines the checks printed say why (a
        // check that died, or one that printed no rule), so the arm can be
        // told apart from a hole and run again.
        const tail = lines.length > 0 ? [] : out.text.split('\n').map((l) => l.trim()).filter((l) => l !== '').slice(-3).map((l) => l.slice(0, 220));
        problems.push(
          `${entry.n} "${entry.name}": something went red but ${[entry.rule, ...(entry.alsoRed ?? [])].join(' and ')} did not all (red instead: ` +
            `${newlyRed.join(', ') || 'nothing numbered'}). ${[...lines, ...tail].join(' // ')}`
        );
      }
    } finally {
      restore(entry.file);
    }
  }

  const after = runChecks();
  if (after.code !== base.code) {
    problems.push(
      `after every file was restored the checks exited ${String(after.code)} where the base exited ` +
        `${String(base.code)}, so a restore did not land.`
    );
  } else {
    say(`restored: every touched clone file matches the worktree by sha256, and the checks are back where they started (exit ${String(after.code)})`);
  }
} catch (err) {
  problems.push(`the harness threw: ${err instanceof Error ? err.message : String(err)}`);
} finally {
  clean();
}

// The worktree was never written: every file an entry names has the bytes it had.
for (const [file, was] of before) {
  const now = sha(readFileSync(join(REPO, file)));
  if (now !== was) {
    problems.push(
      `${file} in the WORKTREE changed during the run (${was.slice(0, 12)} to ${now.slice(0, 12)}); this harness ` +
        'writes only its clone, so another process wrote it'
    );
  }
}

process.stdout.write('\n');
for (const [n, rule, verdict, red] of table) {
  process.stdout.write(`${TAG}   ${n.padEnd(5)} ${rule.padEnd(5)} ${verdict.padEnd(15)} ${red}\n`);
}
const seconds = ((Date.now() - started) / 1000).toFixed(1);
if (problems.length > 0) {
  process.stdout.write(`\n${TAG} FAIL, ${String(problems.length)} in ${seconds} s:\n`);
  for (const p of problems) process.stdout.write(`  - ${p}\n`);
  process.exit(1);
}
process.stdout.write(
  `\n${TAG} PASS in ${seconds} s. ${String(ran)} ablations, one clause each, and every one reddened THE RULE THAT ` +
    'OWNS IT, measured as a DELTA against the base. Every clone file was restored and proved by sha256, the ' +
    'worktree was never written, and the clone is gone. No Electron, no tmux, no ssh, no agent, no token, and no ' +
    "listener but the door process's own, which the hostile client runs in-process on loopback and closes in its own finally.\n"
);
