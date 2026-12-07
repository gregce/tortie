#!/usr/bin/env node
/**
 * `npm run ablation:p316` — the attack on `conformance:ios` (Phases 316.2,
 * 316.3, 330 and 316.5, build/p316/SPEC.md §4 S2 and S3, build/p330/SPEC.md
 * §6.4, build/p3165/SPEC.md §6.4).
 *
 * A GREEN GATE IS ONLY EVIDENCE IF IT CAN GO RED. `conformance:ios` reads the
 * phone app as text for twenty-seven refusals, (a) to (z) with (m) and (q)
 * folded into (l) by Phase 330, and every one of them is a line a later round can add
 * in a hurry: a colour typed straight into a screen, a sentence in a `Text`, a
 * network call outside the door client, a DEBUG seam that leaked into Release,
 * an ATS exception, a background mode, a VPN entitlement, a web view, the
 * person's words run through markdown, a screenshot, a vector edited by hand,
 * a sum on a number the door sends that traps (k1 and k2 are the two the
 * reverify of 2026-09-23 ended the app with, put back exactly as they
 * shipped). Phase 316.4 added the first TestFlight build's: the brand master
 * shipped as the icon with its alpha channel, the icon laid on another ground
 * or given a transparent colour, a second picture or a dark appearance in the
 * icon set, a build naming no icon, asset symbols compiled into the app, his
 * team in Debug or on a second target, another team, Release signed by hand
 * or as a distribution identity, a profile named, the bundle id or the build
 * number moved in Release alone, the Home Screen name changed, and the team
 * set by an xcconfig.
 *
 * PHASE 330 TOOK THE PHONE OFF THE TAILNET, and its arms are the ways the
 * tailnet could come back or the ordinary client could stop being one: (l)
 * TailscaleKit, the Tailnet folder, a node, a background task, a framework or
 * a build phase that builds; (c) a second network file, URLSession in the
 * client, an NWConnection in a screen; (e) the ATS dictionary, a ts.net
 * exception, the local network string; (n) the client key's Secure Enclave
 * flag, its accessibility, its permanence and its deletion on every ending
 * that is not paired; (p) the one-shot secret kept, logged, aliased or read
 * twice; (t) the pinned mutual TLS 1.3 client — no identity, a verify block
 * that always passes, TLS 1.2, a wider port set, any host, Transfer-Encoding,
 * two lengths and a hostile arm dropped; (u) DEBUG in Release by any of four
 * doors; and (v) a failure or a step with no sentence.
 *
 * PHASE 316.5 GAVE THE PHONE ITS ALERT (build/p3165/SPEC.md §6.4), and its arms
 * are the ways the alert could reach further than it may: (d) the alert
 * address seam out of #if DEBUG; (w) a second entitlement, `production`
 * written into the file, a `remote-notification` string, and the topic the Mac
 * signs for moved off the app; (x) the registration with Apple in every build
 * or twice, a badge written, the token printed, a payload read in a screen, a
 * DEBUG build presenting as production, and, from research 136 §9 (alerts are
 * the push key holder's alone), iOS asked before the Mac said it can send, a
 * pairing that asks whatever the Mac said, and a launch check that asks iOS
 * for a Mac that cannot send.
 *
 * PHASE 316.6 GAVE THE PHONE TABS, SETTINGS WITH UNPAIR, AND MARKDOWN
 * (build/p3166/SPEC.md §6), and its thirty arms are the ways those could reach
 * further than they may: (a) the tab bar's look set outside Tokens.swift, the
 * badge in the dot's amber; (b) a literal tab, a fourth tab, the bar hidden on
 * a pushed session, the tab stored; (k) a door number in the renderer's scope,
 * an unnamed operator in Settings; (n) a Keychain item deleted from a screen,
 * the keys deleted before the record, Unpair swallowing the store's error; (s)
 * the build left at 3; (x) the unregister in every build, before the record
 * went, or in a test; (y) the parser importing SwiftUI, a cap read twice, a
 * force unwrap, a regular expression, an unbounded recursion, a second parse,
 * a localized key, a plain Text, a door type; (z) an image fetched, an in-app
 * browser, a second way out, the Open press not asking again, Settings opening
 * another address, the port clause gone. ITS RULED ROUND (2026-10-01) adds
 * seven to (y): an ordered item drawn with a counted number, the marker's
 * digits read back from an Int, a mark drawn from the item's place; the page
 * cap loosened, the cells not counted, a link kept in an answer drawn as
 * written, and that answer drawn in another face than the build before it
 * drew. HIS RULING OF 2026-10-02 ("Ship tabs + Settings, markdown off") pins
 * the page cap at 0, so every answer is drawn as written: one arm more puts
 * the ruled round's 26 back (y2b), and the loosening arm (y13) adds 26 at the
 * cap's one site rather than multiplying a 0.
 *
 * PHASE 317 GAVE THE PHONE END, BEHIND FACE ID (build/p317/SPEC.md §6.3), and
 * its arms are the ways a write could go out twice, unsigned, unconfirmed or
 * after the app left: (ab) a POST from a screen, signedPost from a third
 * caller, two ids in one write, an 8-byte id, unsorted keys, a fourth key, a
 * second call of the writer, a retry, handed set in the completion or after
 * another statement or with withheld never asked, a cancel that withholds
 * handed bytes, a result not classified by handed, an echo taken from anybody
 * and an empty echo taken with any outcome; (ac) LocalAuthentication in a
 * screen, the biometrics-only policy evaluated or asked outside kind(), the
 * hardware's mark drawn unasked (the fix round, the verify's E3), a reuse
 * window, a kept context, an owner
 * check that always says yes, a run outside .confirmed, the check named in
 * Settings, a stored Face ID switch and the purpose string reworded, with (e)'s
 * device spelling of it, and (the tests round) the End press's `.disabled`
 * taken out or turned round; (ad) the targets made a var or grown, a second await
 * per turn, the stop read after the first write or set back to false, a stop
 * that cancels nothing, a runner never registered or registered after the
 * check, wentAway stopping nothing or cancelling no task, and the targets
 * persisted (the fix round took Unpair's Mac half, and its arm, out); (t) a write with no identity and a hostile
 * write arm dropped or expecting a sentence the door never says; (v) End's line
 * optional, a result with no sentence, an empty line; (k) an operator in End
 * these; (s) the build left at 4.
 *
 * PHASE 316.7 GAVE THE SESSIONS TAB SHOW, GROUP BY, SORT BY AND TWO FILTERS
 * (build/p3167/SPEC.md §8.4), composed by main, and its eighteen (aa) arms are
 * the ways the phone could start deciding the list, keep more than three words
 * or lose End these: a `.sorted` on the tab, UserDefaults outside its one
 * store, a fourth key, a string the door answered stored, a TextField, the
 * target's parameters swapped and a value written bare, the UserDefaults reason
 * CA92.2, the menu's `.disabled(` taken out, a project header taking taps by
 * `.onTapGesture` rather than as a Button and a header's Button made a
 * container (the fix round, 2026-10-03, when the header first built and then
 * the fix's first try each read enabled to XCUITest while selecting),
 * `.olderMac` set without awaiting
 * the list, load()'s `batchHeld` check taken out, Done no longer clearing the
 * hold, nothing setting it from End these' phase, the stored read's `.cancel()`
 * taken out, a second `.endBatch(` on SessionsScreen, and the Sessions tab
 * building a ListScreen of its own.
 *
 * PHASE 337 GAVE THE PHONE THE SCREEN (build/p337/SPEC.md §6.4), and its
 * forty-seven arms are the ways a session's own screen could size the Mac,
 * type a key twice or late, take a paste, leave a picture of itself, or draw
 * a shape someone transcribed: (ah) a width asked for in three places; (ai)
 * two writes in flight, a 50 ms pace, a 65th item, a named key batched, the
 * lock read off a clock, the app leaving with a sender running, a 36th name
 * and the C1 controls let through; (aj) autocorrection, smart dashes, a drop,
 * Paste and Go, a composition sent while marked and a block of lines run line
 * by line; (ak) a line fresh past the door's own keep-alive, reused however
 * long it sat, never closed by the phone, a stray answer kept, Connection:
 * close ignored, a read retried after any failure and every exchange kept;
 * (al) the pasteboard read back or named in another file, and (p) the Copy
 * write moved out of its one file; (am) a second colour constructor and a
 * public ScreenColor init; (a) the page token gone; (an) upside down, a
 * landscape opened elsewhere and one left on behind the Screen, and (e) a
 * device spelling of the orientation list; (ao) the cover drawn only in the
 * background or carrying words; (ap) a box character transcribed, a glyph
 * scaled up and the shapes no longer read from their names; (ab) a keys body
 * built outside signedPost or missing its dialog; (ac) End back at the bottom
 * and its bar's identifier back; (v) the Screen's sentences optional or
 * empty; (t) a hostile Screen arm dropped or counting no POST; (k) a keys
 * write's bytes summed with a trapping `+`. `s8` and `s11` moved to build 7.
 *
 * PHASE 318 GAVE THE PHONE A REPLY WITH NO FACE ID (build/p318/SPEC.md §6.3),
 * and its twenty-seven arms are the ways a press or a message could go out
 * twice, rewritten, behind a check his ruling refused, or after the app left:
 * (ab) a press body built in a screen, a sixth key, a message posted twice;
 * (ae) the writer's say or choose called outside the runner, his words
 * trimmed, smart dashes left on, Send not off while a write runs, the command
 * or an option cut short; (af) Face ID asked by a press, LocalAuthentication
 * in the strip, the owner check in the choice press; (ag) a runner registered
 * after its task starts, wentAway stopping no reply, a message persisted, a
 * send while one runs, the kept window past the Mac's ledger, a say kept on
 * any refusal, a say handed an id that is no kept say's, a press that sends
 * an id, the kept words held as a String; (t) a hostile reply arm dropped or
 * letting a press POST twice; (v) a reply's sentence optional, a result with
 * none, the message line emptied. Three Phase 317 arms moved with the shapes
 * 318 changed: `ab3` (the id is `minted` now), and `s8` and `s11` (build 6,
 * and 5 is the one App Store Connect has seen). THIS SCRIPT PLANTS EACH ONE IN A CLONE OF THE SHIPPING
 * TREE AND PROVES IT REDDENS THE RULE THAT OWNS IT.
 *
 * PHASE 337.1 OPENED A SESSION ON ITS TERMINAL, SCROLLED IT BACK AND RENAMED
 * THE CONVERSATION CATCH ME UP (build/p3371/SPEC.md §6.4), and its arms are the
 * ways the rebuilt view could move under him or the pages reach further than
 * they may: (aq) a SwiftUI scroll view or GeometryReader back, the inset
 * adjustment on, the single tap not waiting, the hosting view taking touches,
 * the delta applied outside layoutSubviews or set rather than added, D25's pad
 * removed, a point read in the view, a fourth writer of the offset (the fix
 * round's four SwiftUI arms left with the view they planted into); (ar) the
 * first draft's opt-out on the representable alone, an inset written outside
 * keyboardOverlap, the line not padded by the overlap, the frame not
 * converted, the overlap never published, a second opt-out; (as) cols in the
 * target, the overlap or space check removed, two pages in flight, a 0.1 s
 * pace, a point by its layout row, Copy over unfetched rows, 5,000 rows held, a
 * key that stays scrolled back, a picture that raises no depth, top moved
 * outside reserve, the history persisted, its model outside the Screen*
 * family; (at) Route.screen back, End before the icon, the tray on new
 * identifiers, the Terminal with no door, the face decided twice, the icon a
 * word, the container renamed; (au) Conversation back, Catch Me Up re-cased,
 * a conversation identifier; and the widened (ak) side line, (ah) page width,
 * (ai) second minGap, (x) keyboard userInfo, (v) page sentence and (t) arm.
 *
 * PHASE 333.1, A STRANGER'S FIRST RUN (build/p3331/SPEC.md §6.3), gave the
 * phone three numbered steps, Scan code, the three pages of Tortie's own site
 * and the Tortie marker, and its arms are the ways those could reach further
 * than they may: (av) a fourth page, an address over http, with a query, a
 * fragment, a look-alike host or forced with `!`, a second `https://` literal
 * in a screen, the opener taking a String or skipping LinkPolicy, a second
 * opener, a third file naming SiteOpener, QRScanner built outside the Scan
 * code branch, scanning set true or startScanning() called anywhere but Scan
 * code, the camera asked for by the model, "beta" in a Copy word, the Allow line under
 * a time-out or asked by the list, the marker's guard taken out, a version
 * arm written as one number, and (the fix round, av9) the Privacy and
 * Support actions swapped on either screen or a row identified as the other;
 * (s) the build left at 7, 337.1's; (v) `unsupportedCode` back with no
 * sentence; (b) a step's number handed to stepRow as a literal (b12, the fix
 * round). `s8` and `s11` moved to build 8.
 *
 * PHASE 337.3, THE TERMINAL THAT FILLS THE PHONE (build/p3373/SPEC.md §6.2),
 * adds its arms at the end of the list, and its build is 9, set when it was
 * rebased onto 333.1: `s8`, `s11` and `s12` moved to build 9.
 *
 * PHASE 333.3, SEE A SAMPLE (build/p3333/SPEC.md §6.2), made-up sessions inside
 * the app before a Mac is paired, whose whole promise is that nothing in them
 * reaches the network or the Keychain. Its sixteen arms, at the end of the
 * list, are the ways that promise could break: (az) the door client, the
 * pairing store or a pairing code named in the sample, Network.framework
 * imported there (which (c) must catch too: the arm's `also`), a Keychain
 * read, its words written to UserDefaults, a file read through contentsOf:,
 * the sample made by the paired door, the door asked to forget by
 * openSample(), leaveSample() reading the kept pairing whatever the sample was
 * opened from, an alert's tap acting inside the sample, one byte of the
 * bundled sample.json moved from what the shipping composer makes, and a
 * second Sample bar; and (ac) the sample's check confirming for every phone,
 * every reader handed it, and iOS's own check answering the sample's word.
 * Its build is 10: `s8`, `s11` and `s12` moved to build 10, so Release a build
 * ahead reads 11 and a configuration left behind reads 9, 337.3's. Its fix
 * round adds seventeen more (az17 to az33), the seal attack's own shapes, every
 * one of which had passed every gate: an alert tap and an outside name read
 * from the sample, an extension member and a second lineBox it would reach, a
 * name hidden in an interpolation, an NSURLSession and openURL: found by name,
 * Safari opened through a variable, a static hook on the reader and a static
 * instance of its choices, the hook set where lists are made, an extension of
 * the reader outside its folder, a nonisolated(unsafe) place beside the app's
 * types, a class instance kept by Copy, (g) a class found by its name
 * anywhere in the app, and two members added to types the sample may name, one
 * reading the kept pairing and one posting an alert tap (its closed reach).
 *
 * PHASE 345, ONE IPHONE, SEVERAL MACS (build/p345/SPEC.md §4), each paired
 * Mac its own space, switched at the bottom bar, up to four, one Keychain
 * record each. Its arms, at the end of the list, are the ways one Mac could
 * reach into another's, or a pairing be lost: (b) the Macs tab outside its if
 * on showsMacs, behind a count, labelled by a Copy word, or another symbol;
 * (n) loadAll forgetting every Mac or deleting a key on a record that does not
 * decode, one Mac's key before its record, its record removed with try?, a
 * record read behind try? on the sweep's path, the sweep's catch falling
 * through to its deletes, Unpair forgetting every Mac or asking for any
 * record; (x) forgetAddress() on every Unpair, behind the entry's macSends
 * rule or behind the unpaired Mac's address alone, and Settings asking iOS for
 * any Mac that sends; (p) the sheet's launch code kept; (v) the cap's case
 * drawing another sentence, no keepsOthers, an empty line on the sheet; (t)
 * the twin renamed or deaf to --alerts; az5
 * through the one Mac's pairedReader(); and (ba) every clause of the new
 * rule, ba1 to ba9, among them destination, and an alert's Mac, resolved by
 * a session id across the Macs, the attack's own shape. Ten older arms moved
 * with the shapes the phase changed (`v1`, `x9`, `n12`, `n13`, `x11`, `at1`,
 * `az27`, and `s8`, `s11` and `s12` to build 11). The control beside every
 * arm is the base: an arm passes only when its rule is GREEN there and red
 * with its plant.
 *
 * PHASE 337.5, THE IPHONE'S OWN SELECTION ON THE TERMINAL (build/p3375/SPEC.md
 * §6.2): a long press selects a word with UIKit's handles, loupe and edit
 * menu, and Copy is that menu's one item. The phase is Tier 2 only while the
 * menu offers Copy and nothing that sends his words anywhere, so its arms, at
 * the end of the list, are the ways that could stop being true: (al) a Share
 * item beside Copy, the suggested actions handed back, Copy offered with its
 * drawn test removed, UIKit's text interaction added, Writing Tools left
 * `.default`, the content allowed to become first responder, the pasteboard
 * named in the text input, the menu made with no delegate, insertText doing
 * something, a drag interaction and a ShareLink on the page; (aq) the pan no
 * longer waiting for the handle drag, the handle drag added to the content
 * view, beginning anywhere, and an interaction added from the scroll view;
 * (as) laidOut() no longer asking setNeedsSelectionUpdate() and the geometry
 * no longer handed; (ax) toolbarCopy back in TerminalChrome, Copy's
 * identifier back on the page, and the menu's Copy identified by
 * UIAction.identifier alone, which XCUITest reads empty (SPEC §14 M8); and
 * (z) and (ap), which take one exception for UITextInput's required
 * markedTextStyle, an attributed string made beside it and its key type
 * declared for something else in the same file. The fix round adds three
 * (al) arms for D20: the content an accessibility element again, its value
 * read back from UIKit and its traits answer taken out, any of which hides
 * the rows under one text view. Two older arms moved with
 * the text the phase took out: `as7` (copyDrawn's body is "a selection is
 * held") and `ax4` (a Copy button back in the page's toolbar, there being no
 * toolbar Copy to draw sideways). `aq8` and `as6` stand as they were.
 *
 * PHASE 346, START A SESSION FROM THE PHONE (build/p346/SPEC.md §5.3), a "+"
 * on the Sessions title, New session, and Create sending two ids and a write
 * id with no Face ID. Its arms, at the end of the list, are the ways the start
 * could go out twice, ask a check his answer 5 refused, carry more than two
 * ids, reach the app from outside, draw a mark that is not the Mac's, open on
 * the wrong Mac or tab, or run from the sample: (bb) bb1a to bb10a, one or
 * more per clause; (ab) the start body built outside signedPost and signedPost
 * called twice by start; (v) startSentence silent for no answer; (t) the
 * hostile door's start-hold dropped; (az) a second `starter` member, and the
 * sample's reader named in startSetup, a sixth site az9 refuses; (ba) a done
 * start opened on the Mac on screen; (ac) the owner check named in New
 * session.
 *
 * PHASE 349, RENAME FROM THE PHONE (build/p349/SPEC.md §7.3), the Terminal's ⋯
 * and a row's long press opening one sheet over the app's one UITextField, and
 * New session's Name sent as one rename of the id the start answered, with no
 * Face ID. Its thirty-eight arms, at the end of the list, are the ways a name
 * could be rewritten, refused other than as the Mac refuses it, sent twice or
 * after the app left, drawn where the Mac offers none, or reach another Mac:
 * (bd) bd1a to bd10b, a SwiftUI field and a second UITextField, smart quotes
 * left on, an identifier chained on the field, the cap raised and not held, a
 * row menu under End these and a second item in it, the trim and the refused
 * set moved off the Mac's, the renamer called outside its runner and retried,
 * Save on for a refused or an unchanged name, the named Create's name read
 * late and its session opened before its rename answered, and the two offers
 * read the wrong way round; (ab) the rename body built outside signedPost and
 * a lock key on it; (ac) the owner check named in the sheet; (ad) a runner
 * never registered, registered after its task, and wentAway stopping none;
 * (ay) Rename out of the ⋯, unidentified, and with no sheet; (az) the
 * sample's rename reaching the door client and a second renamer member; (ba)
 * a session route renaming through the Mac on screen; (t) a rename arm dropped
 * and a key arm letting a POST through; (v) renameSentence with a default, its
 * done in another word, and EndModel's seed with no test; and bb4b, bb5b and
 * bb9c. `s8`, `s11` and `s12` moved to build 13, and five older arms moved with
 * the text the phase changed: `b8` and `ay15` (the Terminal's ⋯ is made with
 * `.renaming(…)` and its control handed the rename), and `bb1a`, `bb9a` and
 * `ba11` (openStarted takes the opened page's line).
 *
 * PHASE 350 (build/p350/SPEC.md §7.4) ADDED NINETEEN, one per new clause and
 * per moved one: `be1a` to `be7a` rule (be), A FULL-SCREEN PAGE (a second
 * target on the pan, a recogniser made for the pull, the pull writing the
 * offset, the travel at 30 pt, the rule asked mid-drag, a pinch, a selection
 * or an asking picture that may page, the sender paging an asking picture or
 * sending the Terminal back to live, a waiting page never dropped, pages
 * decoded strictly, and a word drawn by the pull); `ai60` and `ai61` (ai6)'s
 * order, the two pages put first and swapped; `az70` and `az71` the sample's
 * switch, the page branch taken out and a page echoed; and `t70` and `t71` the
 * hostile door's page arms, one sending a POST and the refused one read as
 * drawn. `ai7` was re-worded, not re-anchored: Meta-x is a 38th name now.
 *
 * PHASE 381 (build/p381/SPEC.md §8.5) ADDED TWELVE, one or more per clause of
 * rule (bf), THE JOINS ON THE PHONE: `bf1a` and `bf1b` (a second word for the
 * joins, the word written bare), `bf2a` and `bf2b` (a blocked read that does
 * not ask for the joins, the word appended with `&`), `bf3a` and `bf3b` (a
 * refusal remembered, the word dropped after any failure), `bf4a` (a level
 * read behind `try?`), `bf5a` and `bf5b` (End these' circle on a shared row,
 * the confirmation counting one), `bf6a` and `bf6b` (the chip in a colour of
 * its own, the read-only line composed in another order) and `bf7a` (an alert
 * id that takes a colon). `s8`, `s11` and `s12` moved to build 14. The (aa)
 * arms over `sessionsTarget` apply unchanged, the sixth piece sitting after
 * the five they edit.
 *
 * THE DELTA RULE. The base is run first. An arm passes only when its own rule
 * was GREEN at the base and is RED with the plant, so a rule that was already
 * red proves nothing and says so. An arm whose anchor is gone from the tree
 * FAILS BY NAME — it never skips — because an ablation that quietly stops
 * applying is how a gate's proof rots.
 *
 * IT NEVER WRITES INTO THE WORKING TREE. Several builders work in one worktree
 * during a phase, so the plants go into a CLONE: `cp -Rc` (APFS clonefile) of
 * `ios/`, `src/`, the brand master rule (r) reads, and every entry of
 * `build/` but `vendor/` under
 * `/private/tmp/p316-ablation-<pid>` (or under `P316_SCRATCH`, a directory
 * that exists, since Phase 349), with `package.json` and the tsconfigs
 * copied and `node_modules` and `build/vendor` symlinked (whatever is vendored
 * is never copied, and an arm whose file resolves under `build/vendor/` fails
 * by name rather than write through the link), and
 * the clone's OWN `build/conformance-ios.mjs` run there, so rule (j) checks the
 * clone's own vectors against the clone's own sources. Each planted file is put
 * back (a planted NEW file is removed with any folder it made, a removed one
 * written back) and its
 * sha256 checked against the working tree's before the next arm; the clone is
 * removed in a `finally` and on SIGINT, SIGTERM and SIGHUP; and the run ends by
 * asserting the working tree's own bytes never moved.
 *
 * It starts nothing but `conformance:ios` (one plain node, and the pinned tsx
 * for rule (j)). No Xcode, no Simulator, no Electron, no socket, nothing under
 * the person's home.
 *
 *   node build/p316/ablation-ios.mjs
 *   P316_ONLY=a1,h node build/p316/ablation-ios.mjs     named arms only
 *   P316_ONLY=bb1a,bb2a,bb3a,bb4a,bb5a,bb6a,bb7a,bb8a,bb9a,bb10a node build/p316/ablation-ios.mjs   some of Phase 346's
 *   P316_ONLY=bd1a,bd5a,bd9a,ab50,ad40,ay40,az60,ba20,t60,v62,bb4c node build/p316/ablation-ios.mjs   some of Phase 349's
 *   P316_ONLY=be1a,be1b,be2a,be3a,be3b,be4a,be4b,be4c,be5a,be5b,be5c,be6a,be7a,ai60,ai61,az70,az71,t70,t71 node build/p316/ablation-ios.mjs   Phase 350's nineteen
 *   P316_ONLY=bf1a,bf1b,bf2a,bf2b,bf3a,bf3b,bf4a,bf5a,bf5b,bf6a,bf6b,bf7a,s8,s11,s12 node build/p316/ablation-ios.mjs   Phase 381's twelve and the three it moved
 *   P316_SCRATCH=/private/var/tmp/<dir> node build/p316/ablation-ios.mjs   the clone under that directory
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32 } from 'node:zlib';
import { decodePng } from '../png-read.mjs';
import { ICON_MASTER, ICON_PATH, encodeRgbPng, flatten, groundOf } from './app-icon.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TAG = '[p316-ablation]';
const say = (line) => process.stdout.write(`${TAG} ${line}\n`);
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

// ---------------------------------------------------------------------------
// The arms. Each names its rule, the file it plants into (relative to the
// clone), and an edit that must CHANGE that file or the arm fails by name.
// ---------------------------------------------------------------------------

/** Phase 316.7's two files (build/p3167/SPEC.md §6.4.4, §6.4.5). */
const SESSIONS_SCREEN = 'ios/Tortie/Screens/SessionsScreen.swift';
const SESSIONS_CHOICES = 'ios/Tortie/Screens/SessionsChoices.swift';

/** A line written after the LAST line matching `re`, at that line's indent. */
function afterLastLine(re, line) {
  return (src) => {
    const lines = src.split('\n');
    let k = -1;
    lines.forEach((l, i) => {
      if (re.test(l)) k = i;
    });
    if (k === -1) return src;
    lines.splice(k + 1, 0, line(/^[ \t]*/.exec(lines[k])[0]));
    return lines.join('\n');
  };
}

/** The end of the bracket opened at `open` in `src`, or -1. */
function closeOf(src, open) {
  const pair = { '(': ')', '{': '}' };
  let depth = 0;
  for (let k = open; k < src.length; k += 1) {
    if (src[k] === src[open]) depth += 1;
    else if (src[k] === pair[src[open]]) {
      depth -= 1;
      if (depth === 0) return k;
    }
  }
  return -1;
}

/**
 * The modifier `.name(…)` taken out of the chain that holds the first line
 * matching `at`: the lines from the chain's first term (the line above its
 * leading-dot lines) to its last leading-dot line.
 */
function dropFromChain(at, name) {
  return (src) => {
    const lines = src.split('\n');
    const k = lines.findIndex((l) => at.test(l));
    if (k === -1) return src;
    let lo = k;
    while (lo > 0 && /^\s*\./.test(lines[lo])) lo -= 1;
    let hi = k;
    while (hi + 1 < lines.length && /^\s*\./.test(lines[hi + 1])) hi += 1;
    const from = lines.slice(0, lo).join('\n').length + (lo > 0 ? 1 : 0);
    const to = lines.slice(0, hi + 1).join('\n').length;
    const chain = src.slice(from, to);
    const m = new RegExp(`\\.\\s*${name}\\s*\\(`).exec(chain);
    if (m === null) return src;
    const close = closeOf(chain, m.index + m[0].length - 1);
    if (close === -1) return src;
    const cut = `${chain.slice(0, m.index)}${chain.slice(close + 1)}`.replace(/\n[ \t]*(?=\n)/, '');
    return `${src.slice(0, from)}${cut}${src.slice(to)}`;
  };
}

/** The list property SessionsModel holds (`let list: ListModel`), by its declaration. */
const listNameOf = (src) => /\b(?:let|var)\s+([A-Za-z_]\w*)\s*:\s*ListModel\b/.exec(src)?.[1] ?? null;

/** `state = .olderMac` left where it is, and the await of the list's read before it taken out. */
function olderMacUnawaited(src) {
  const set = /\bstate\s*=\s*\.olderMac\b/.exec(src);
  const list = listNameOf(src);
  if (set === null || list === null) return src;
  let last = null;
  for (const m of src.slice(0, set.index).matchAll(new RegExp(`\\bawait\\s+(?:self\\.)?${list}\\.load\\(\\)`, 'g'))) last = m;
  if (last === null) return src;
  return `${src.slice(0, last.index)}_ = ${list}${src.slice(last.index + last[0].length)}`;
}

/** The first `if batchHeld { … }` or `guard !batchHeld else { … }` in SessionsModel, taken out whole. */
function dropHold(src) {
  const load = /\bclass\s+SessionsModel\b/.exec(src);
  if (load === null) return src;
  const hold = /\n[ \t]*(?:if\s+(?:self\.)?batchHeld\b[^{\n]*|guard\s+!\s*(?:self\.)?batchHeld\b[^{\n]*else\s*)\{/.exec(src.slice(load.index));
  if (hold === null) return src;
  const start = load.index + hold.index;
  const close = closeOf(src, start + hold[0].length - 1);
  return close === -1 ? src : `${src.slice(0, start)}${src.slice(close + 1)}`;
}

/** Every `?.cancel()` of the model's stored Task taken out. */
function dropCancel(src) {
  const name = /\bvar\s+([A-Za-z_]\w*)\s*:\s*Task\s*</.exec(src)?.[1] ?? null;
  if (name === null) return src;
  return src.replace(new RegExp(`\\n[ \\t]*(?:self\\.)?${name}\\s*\\??\\.cancel\\(\\)[ \\t]*(?=\\n)`, 'g'), '');
}

const APP = 'ios/Tortie';
/** The first app Swift file under a screens directory, found rather than named. */
const aScreen = (root) => {
  const dir = join(root, APP, 'Screens');
  const names = existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith('.swift')).sort() : [];
  return names.length === 0 ? null : `${APP}/Screens/${names[0]}`;
};
const aTest = (root) => {
  for (const d of ['ios/TortieUITests', 'ios/TortieTests']) {
    const dir = join(root, d);
    const names = existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith('.swift')).sort() : [];
    if (names.length > 0) return `${d}/${names[0]}`;
  }
  return null;
};
/** The first app Swift file whose text matches `re`. */
const fileMatching = (root, re) => {
  const out = [];
  const walk = (dir) => {
    for (const e of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.swift')) out.push(p);
    }
  };
  walk(join(root, APP));
  const hit = out.sort().find((p) => re.test(readFileSync(p, 'utf8')));
  return hit === undefined ? null : relative(root, hit).split(sep).join('/');
};
const append = (text) => (src) => `${src}${src.endsWith('\n') ? '' : '\n'}${text}`;
/**
 * Several replacements in order, each `[from, to]`, every one of which must
 * match (an arm whose anchor is gone leaves the text unmoved and FAILS by
 * name): the way two actions are swapped through a placeholder.
 */
const allOf = (...pairs) => (src) => {
  let out = src;
  for (const [from, to] of pairs) {
    if (!out.includes(from)) return src;
    out = out.replace(from, to);
  }
  return out;
};
const PAIRING_SCREEN = `${APP}/Screens/PairingScreen.swift`;
const LINKS = `${APP}/Markdown/Links.swift`;
/** Phase 333.3's files (build/p3333/SPEC.md §5.2, §5.3). */
const TORTIE_APP = `${APP}/App/TortieApp.swift`;
const SAMPLE_READER = `${APP}/Sample/SampleReader.swift`;
const SAMPLE_WORLD = `${APP}/Sample/SampleWorld.swift`;
const SAMPLE_BOOK_SWIFT = `${APP}/Sample/SampleBook.swift`;
const SAMPLE_OWNER = `${APP}/Sample/SampleOwnerCheck.swift`;
const SAMPLE_BAR = `${APP}/Sample/SampleBar.swift`;
/** Phase 337.5's files (build/p3375/SPEC.md §5.2 to §5.4). */
const TEXT_INPUT = `${APP}/Screens/ScreenTextInput.swift`;
const SCROLLER = `${APP}/Screens/ScreenScroller.swift`;
const SCREEN_PAGE = `${APP}/Screens/Screen.swift`;

/**
 * The `{…}` body of the first declaration whose head matches `head` (a
 * pattern ending at the body's `{`), handed to `edit` with its braces and put
 * back; the text unmoved when the head is not found, so the arm fails by name.
 */
const inBody = (head, edit) => (src) => {
  const m = head.exec(src);
  if (m === null) return src;
  const open = m.index + m[0].length - 1;
  if (src[open] !== '{') return src;
  const close = closeOf(src, open);
  if (close === -1) return src;
  return `${src.slice(0, open)}${edit(src.slice(open, close + 1))}${src.slice(close + 1)}`;
};
/** A line written after the FIRST line matching `re`, at that line's indent. */
function afterFirstLine(re, line) {
  return (src) => {
    const lines = src.split('\n');
    const k = lines.findIndex((l) => re.test(l));
    if (k === -1) return src;
    lines.splice(k + 1, 0, line(/^[ \t]*/.exec(lines[k])[0]));
    return lines.join('\n');
  };
}
/** The edit menu's delegate method, by its head (build/p3375/SPEC.md D8). */
const MENU_FOR = /func editMenuInteraction\([^)]*\bmenuFor\b[^)]*\)[^{]*\{/;

/** Phase 346's files (build/p346/SPEC.md §4.15). */
const START_SWIFT = `${APP}/Screens/Start.swift`;
const START_SHEET = `${APP}/Screens/StartSheet.swift`;
const AGENT_MARK = `${APP}/Screens/AgentMark.swift`;
const DOOR_CLIENT_SWIFT = `${APP}/Door/DoorClient.swift`;
const CONTRACT_SWIFT = `${APP}/Door/Contract.swift`;
const DOOR_WORDS_SWIFT = `${APP}/Screens/DoorWords.swift`;
const MARKS = `${APP}/AgentMarks.xcassets`;

const PBX = 'ios/Tortie.xcodeproj/project.pbxproj';
const INFO = `${APP}/Info.plist`;
const ICON = ICON_PATH;
const ICON_SET_CONTENTS = `${APP}/Assets.xcassets/AppIcon.appiconset/Contents.json`;

/** The app's own privacy manifest, found rather than named. */
const appManifest = (root) => {
  const out = [];
  const walk = (dir) => {
    for (const e of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name === 'PrivacyInfo.xcprivacy') out.push(p);
    }
  };
  walk(join(root, APP));
  return out.length === 0 ? null : relative(root, out.sort()[0]).split(sep).join('/');
};

/** A Background Modes or NetworkExtensions capability, as the project file records one. */
const capability = (id) => (src) =>
  src.replace(
    /(CreatedOnToolsVersion = [^;]+;)/,
    `$1\n\t\t\t\t\t\tSystemCapabilities = {\n\t\t\t\t\t\t\t${id} = {\n\t\t\t\t\t\t\t\tenabled = 1;\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t};`
  );

/** A string shaped like a real Tailscale key, built from parts so no file of this tree holds one. */
const REAL_SHAPED = ['tskey-auth-kQ7Rz', 'CN', 'TRL-', 'Zx8Yw7Vu6Ts5Rq4P'].join('');

/** Remove the `#if DEBUG` line opening the first region whose body matches `re`, and its `#endif`. */
function unguard(re) {
  return (src) => {
    const lines = src.split('\n');
    for (let k = 0; k < lines.length; k += 1) {
      if (lines[k].trim() !== '#if DEBUG') continue;
      let depth = 0;
      let end = -1;
      for (let j = k; j < lines.length; j += 1) {
        const t = lines[j].trim();
        if (/^#if\b/.test(t)) depth += 1;
        else if (/^#endif\b/.test(t)) {
          depth -= 1;
          if (depth === 0) {
            end = j;
            break;
          }
        }
      }
      if (end === -1) continue;
      if (!re.test(lines.slice(k + 1, end).join('\n'))) continue;
      const kept = lines.filter((_, i) => i !== k && i !== end);
      return kept.join('\n');
    }
    return src;
  };
}

const ARMS = [
  {
    id: 'a1',
    rule: 'a',
    what: 'one hex digit of a token changed in Tokens.swift',
    file: () => `${APP}/Style/Tokens.swift`,
    edit: (src) => src.replace(/0x([0-9a-fA-F]{5})([0-9a-fA-F])/, (_, head, last) => `0x${head}${last.toLowerCase() === 'f' ? '0' : 'f'}`)
  },
  {
    id: 'a2',
    rule: 'a',
    what: 'a colour typed straight into a screen',
    file: aScreen,
    edit: append('let p316AblationColour = Color(red: 1, green: 0, blue: 0)\n')
  },
  {
    id: 'a3',
    rule: 'a',
    what: 'a named system colour in a modifier',
    file: aScreen,
    edit: append('func p316AblationTint(_ v: some View) -> some View { v.foregroundStyle(.white) }\n')
  },
  {
    id: 'b1',
    rule: 'b',
    what: 'a string literal drawn through Text in a screen',
    file: aScreen,
    edit: append('let p316AblationText = Text("Everything is fine")\n')
  },
  {
    id: 'b2',
    rule: 'b',
    what: 'a sentence written outside Copy.swift, away from any Text',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: append('let p316AblationWhy = "Your Mac said no to this."\n')
  },
  {
    id: 'c1',
    rule: 'c',
    what: 'a URLSession outside the door client',
    file: aScreen,
    edit: append('let p316AblationSession = URLSession.shared\n')
  },
  {
    id: 'c2',
    rule: 'c',
    what: 'an http:// literal written in the door client',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: append('let p316AblationScheme = "http://door"\n')
  },
  {
    id: 'd1',
    rule: 'd',
    what: 'the direct loopback transport taken out of #if DEBUG',
    file: () => `${APP}/Door/Transport.swift`,
    edit: unguard(/\b(struct|class|enum|actor)\s+\w*(Loopback|Debug|Direct)\w*/)
  },
  {
    id: 'd2',
    rule: 'd',
    what: 'the pairing payload injection taken out of #if DEBUG',
    // Door/Pairing.swift's own seam, named since Phase 316.5: App/DebugLaunch.swift
    // reads launch arguments inside #if DEBUG too, and sorts first.
    file: (root) => fileMatching(root, /#if DEBUG[\s\S]*?\benum\s+PairingDebugSeam\b[\s\S]*?#endif/),
    edit: unguard(/\benum\s+PairingDebugSeam\b/)
  },
  {
    id: 'd3',
    rule: 'd',
    what: 'the door endpoint seam\'s argument written outside #if DEBUG',
    file: aScreen,
    edit: append('let p316AblationSeam = "-TortieDebugDoorEndpoint"\n')
  },
  {
    id: 'd4',
    rule: 'd',
    what: 'the door endpoint seam taking any host, not 127.0.0.1 alone',
    file: () => `${APP}/Door/Transport.swift`,
    edit: (src) => src.replace('parts[0] == loopbackHost,', '!parts[0].isEmpty,')
  },
  {
    id: 'd5',
    rule: 'd',
    what: 'the still seam gone, its argument renamed',
    file: () => `${APP}/Screens/Pieces.swift`,
    edit: (src) => src.split('"-TortieDebugStill"').join('"-P316AblationStill"')
  },
  {
    // Phase 330, after his ruling of 2026-09-29: the store's software-key seam,
    // which lets a test run the software path on a Simulator that has an
    // enclave, is a DEBUG build's alone. Out of #if DEBUG, a Release build
    // would carry a field that keeps a client key out of the Secure Enclave.
    id: 'd6',
    rule: 'd',
    what: 'the client key store’s software-key seam taken out of #if DEBUG',
    file: () => `${APP}/Door/Keys.swift`,
    edit: unguard(/\bvar\s+softwareKeyDebugSeam\b/)
  },
  {
    id: 'e1',
    rule: 'e',
    what: 'the ATS dictionary brought back with arbitrary loads',
    file: () => `${APP}/Info.plist`,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>NSAppTransportSecurity</key>\n\t<dict>\n\t\t<key>NSAllowsArbitraryLoads</key>\n\t\t<true/>\n\t</dict>')
  },
  {
    id: 'e2',
    rule: 'e',
    what: 'a background mode added',
    file: () => `${APP}/Info.plist`,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>UIBackgroundModes</key>\n\t<array>\n\t\t<string>fetch</string>\n\t</array>')
  },
  {
    id: 'e3',
    rule: 'e',
    what: 'an ATS exception for ts.net brought back, the URLSession route research 132 left',
    file: () => `${APP}/Info.plist`,
    edit: (src) =>
      src.replace(
        /(<plist[^>]*>\s*<dict>)/,
        '$1\n\t<key>NSAppTransportSecurity</key>\n\t<dict>\n\t\t<key>NSExceptionDomains</key>\n\t\t<dict>\n\t\t\t<key>ts.net</key>\n\t\t\t<dict>\n\t\t\t\t<key>NSIncludesSubdomains</key>\n\t\t\t\t<true/>\n\t\t\t</dict>\n\t\t</dict>\n\t</dict>'
      )
  },
  {
    id: 'e4',
    rule: 'e',
    what: 'a background mode injected by a build setting the plist does not show',
    file: () => 'ios/Tortie.xcodeproj/project.pbxproj',
    edit: (src) => src.replace(/(\n(\s*)INFOPLIST_FILE = )/, '\n$2INFOPLIST_KEY_UIBackgroundModes = fetch;$1')
  },
  {
    id: 'f1',
    rule: 'f',
    what: 'import NetworkExtension',
    file: aScreen,
    edit: (src) => `import NetworkExtension\n${src}`
  },
  {
    id: 'f2',
    rule: 'f',
    what: 'a networking entitlement',
    file: () => `${APP}/Tortie.entitlements`,
    edit: (src) => {
      const entry = '\t<key>com.apple.developer.networking.networkextension</key>\n\t<array>\n\t\t<string>packet-tunnel-provider</string>\n\t</array>\n';
      return src.includes('<dict/>') ? src.replace('<dict/>', `<dict>\n${entry}</dict>`) : src.replace('<dict>', `<dict>\n${entry}`);
    }
  },
  {
    id: 'g',
    rule: 'g',
    what: 'a web view that could run what the door sends',
    file: aScreen,
    edit: append('import WebKit\nlet p316AblationWeb = WKWebView()\n')
  },
  {
    id: 'h',
    rule: 'h',
    what: 'the ask drawn as markdown',
    file: (root) => fileMatching(root, /Text\s*\(\s*verbatim\s*:[^)\n]*askText/),
    edit: (src) => src.replace(/Text\s*\(\s*verbatim\s*:\s*([^)\n]*askText)\s*\)/, 'Text(try! AttributedString(markdown: $1))')
  },
  {
    id: 'i1',
    rule: 'i',
    what: 'screenshots switched back on in the test plan',
    file: () => 'ios/Tortie.xctestplan',
    edit: (src) => src.replace(/("uiTestingScreenshotsEnabled"\s*:\s*)false/, '$1true')
  },
  {
    id: 'i2',
    rule: 'i',
    what: 'a test that takes a screenshot',
    file: aTest,
    edit: append('import XCTest\nfunc p316Ablation(_ app: XCUIApplication) { _ = app.screenshot() }\n')
  },
  {
    id: 'j',
    rule: 'j',
    what: 'a vector edited by hand',
    file: () => 'ios/TortieTests/Fixtures/vectors.json',
    edit: (src) => src.replace(/"([0-9a-f])([0-9a-f]{31,})"/, (_, first, rest) => `"${first === '0' ? '1' : '0'}${rest}"`)
  },
  {
    id: 'k1',
    rule: 'k',
    what: "the list's shipped trap put back: `others.count + max(0, answer.othersOmitted)`",
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) =>
      src.replace(
        /guard let otherCount = DoorNumber\.sum\(others\.count, answer\.othersOmitted\) else \{\s*throw DoorFailure\.malformed\s*\}/,
        'let otherCount = others.count + max(0, answer.othersOmitted)'
      )
  },
  {
    id: 'k2',
    rule: 'k',
    what: "the session's shipped trap put back: `counts.user + replies`, a sum that names no door field",
    file: () => `${APP}/Screens/ActivityCells.swift`,
    edit: (src) => src.replace(/let total = try together\(counts\.user, replies\)/, 'let total = counts.user + replies')
  },
  {
    id: 'k3',
    rule: 'k',
    what: 'the paging sum taken bare: `heldLast.index + 1`',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace(/DoorNumber\.sum\(heldLast\.index, 1\)/, 'Optional(heldLast.index + 1)')
  },
  {
    id: 'k4',
    rule: 'k',
    what: 'a door number decoded with no bound',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace(/othersOmitted = try c\.doorNumber\(forKey: \.othersOmitted\)/, 'othersOmitted = try c.decode(Int.self, forKey: .othersOmitted)')
  },
  {
    id: 'k5',
    rule: 'k',
    what: 'the one checked helper adding bare',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace(/\ba\.addingReportingOverflow\(b\)/, '(a + b, false)')
  },
  // PHASE 330, the phone off the tailnet (build/p330/SPEC.md §6.4). (c) the
  // one network file.
  {
    id: 'c3',
    rule: 'c',
    what: 'a screen opening an NWConnection itself, past the pin and the identity',
    file: aScreen,
    edit: append('func p316AblationSend(_ e: NWEndpoint) { let c = NWConnection(to: e, using: .tls); c.start(queue: .main) }\n')
  },
  {
    id: 'c4',
    rule: 'c',
    what: 'a second network file beside the door client',
    file: () => `${APP}/Door/Relay.swift`,
    create: true,
    edit: () => 'import Network\n\nlet p316AblationConnection: NWConnection? = nil\n'
  },
  {
    id: 'c5',
    rule: 'c',
    what: 'URLSession brought back into the door client',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: append('let p316AblationSession = URLSession(configuration: .ephemeral)\n')
  },
  {
    id: 'e5',
    rule: 'e',
    what: 'the Background Modes capability turned on in the project',
    file: () => PBX,
    edit: capability('com.apple.BackgroundModes')
  },
  {
    id: 'e6',
    rule: 'e',
    what: 'the local network usage string brought back',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>NSLocalNetworkUsageDescription</key>\n\t<string>Tortie reaches your Mac directly.</string>')
  },
  {
    id: 'e7',
    rule: 'e',
    what: 'the export-compliance answer written by an agent',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>')
  },
  {
    id: 'f3',
    rule: 'f',
    what: 'import NetworkExtension in the door client',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => `import NetworkExtension\n${src}`
  },
  {
    id: 'f4',
    rule: 'f',
    what: 'the NetworkExtensions capability turned on in the project',
    file: () => PBX,
    edit: capability('com.apple.NetworkExtensions.iOS')
  },
  // (l) no Tailscale in the phone (316.3's (l), (m) and (q) in one).
  {
    id: 'l1',
    rule: 'l',
    what: 'TailscaleKit imported by a screen',
    file: aScreen,
    edit: (src) => `import TailscaleKit\n${src}`
  },
  {
    id: 'l2',
    rule: 'l',
    what: 'a module re-exported, so every file has its names',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/^import Foundation$/m, '@_exported import Foundation')
  },
  {
    id: 'l3',
    rule: 'l',
    what: 'the Tailnet folder back, with a node in it',
    file: () => `${APP}/Tailnet/Node.swift`,
    create: true,
    edit: () => 'import Foundation\n\nenum P316AblationNode {}\n'
  },
  {
    id: 'l4',
    rule: 'l',
    what: 'TailscaleNode named in a screen',
    file: aScreen,
    edit: append('var p316AblationNode: TailscaleNode? = nil\n')
  },
  {
    id: 'l5',
    rule: 'l',
    what: 'a background task keeping the app awake',
    file: aScreen,
    edit: append('func p316AblationKeepAwake() { _ = UIApplication.shared.beginBackgroundTask { } }\n')
  },
  {
    id: 'l6',
    rule: 'l',
    what: 'TailscaleKit.xcframework referenced by the project again',
    file: () => PBX,
    edit: (src) => src.replace(/(\/\* Begin PBXFileReference section \*\/\n)/, '$1\t\t316C00000000000000000001 /* TailscaleKit.xcframework */ = {isa = PBXFileReference; lastKnownFileType = wrapper.xcframework; name = TailscaleKit.xcframework; path = ../build/vendor/tailscalekit/TailscaleKit.xcframework; sourceTree = SOURCE_ROOT; };\n')
  },
  {
    id: 'l7',
    rule: 'l',
    what: 'a test importing TailscaleKit, so it could start a node of its own',
    file: aTest,
    edit: (src) => `import TailscaleKit\n${src}`
  },
  {
    id: 'l8',
    rule: 'l',
    what: 'a build phase that builds something',
    file: () => PBX,
    edit: (src) => src.replace(/(\/\* Begin XCBuildConfiguration section \*\/)/, '/* Begin PBXShellScriptBuildPhase section */\n\t\t316A0000000000000000F002 /* P316 */ = {\n\t\t\tisa = PBXShellScriptBuildPhase;\n\t\t\tshellScript = "make -C ../build/vendor/tailscalekit ios-fat\\n";\n\t\t};\n/* End PBXShellScriptBuildPhase section */\n\n$1')
  },
  {
    id: 'l9',
    rule: 'l',
    what: 'a libtailscale symbol called from the app',
    file: aScreen,
    edit: append('let p316AblationHandle = tailscale_new()\n')
  },
  {
    id: 'l10',
    rule: 'l',
    what: 'performExpiringActivity stretching the app past the background',
    file: aScreen,
    edit: append('func p316AblationStretch() { ProcessInfo.processInfo.performExpiringActivity(withReason: "p316") { _ in } }\n')
  },
  {
    id: 'l11',
    rule: 'l',
    what: 'a background URLSession in the door client',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: append('let p316AblationBackground = URLSessionConfiguration.background(withIdentifier: "p316")\n')
  },
  {
    id: 'l12',
    rule: 'l',
    what: 'significant-change location monitoring, which relaunches the app',
    file: () => `${APP}/Door/P316AblationWake.swift`,
    create: true,
    edit: () => 'import CoreLocation\n\nenum P316AblationWake {\n    static let manager = CLLocationManager()\n    static func arm() { manager.startMonitoringSignificantLocationChanges() }\n}\n'
  },
  {
    id: 'l13',
    rule: 'l',
    what: 'TailscaleKit imported in backticks by a test',
    file: aTest,
    edit: (src) => `@testable import \`TailscaleKit\`\n${src}`
  },
  // (n) the Keychain, and the client key.
  {
    id: 'n1',
    rule: 'n',
    what: 'the pairing kept with an accessibility that can leave the phone',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.split('kSecAttrAccessibleWhenUnlockedThisDeviceOnly').join('kSecAttrAccessibleWhenUnlocked')
  },
  {
    id: 'n2',
    rule: 'n',
    what: 'the pairing synchronised to his other devices',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(kSecAttrSynchronizable as String:\s*)kCFBooleanFalse/, '$1kCFBooleanTrue')
  },
  {
    id: 'n3',
    rule: 'n',
    what: 'a second Keychain writer that never says ThisDeviceOnly',
    file: aScreen,
    edit: append('func p316AblationStash(_ d: Data) { _ = SecItemAdd([kSecClass as String: kSecClassGenericPassword, kSecValueData as String: d] as CFDictionary, nil) }\n')
  },
  {
    id: 'n4',
    rule: 'n',
    what: 'the client key made in the Secure Enclave without .privateKeyUsage',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace('nil, kSecAttrAccessibleWhenUnlockedThisDeviceOnly, .privateKeyUsage, nil', 'nil, kSecAttrAccessibleWhenUnlockedThisDeviceOnly, [], nil')
  },
  {
    id: 'n5',
    rule: 'n',
    what: 'the Secure Enclave asked for without asking whether it is there',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/\n\s*if enclave \{\n(\s*attributes\[kSecAttrTokenID as String\] = kSecAttrTokenIDSecureEnclave)\n\s*\}\n/, '\n$1\n')
  },
  {
    id: 'n6',
    rule: 'n',
    what: 'the client key made with an accessibility that can leave the phone',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace('nil, kSecAttrAccessibleWhenUnlockedThisDeviceOnly, .privateKeyUsage', 'nil, kSecAttrAccessibleAfterFirstUnlock, .privateKeyUsage')
  },
  {
    // Re-aimed after his ruling of 2026-09-29. The fix round's n9 planted the
    // flag-less flags INSIDE the enclave's if and was red on a clause whose
    // reason was false (a software key under a flag-less access control reads
    // back `aku`; the `dk` was the enclave key's own attribute). This plants
    // the shape before the fix round as it was: one access control for BOTH
    // paths, made before the if, with the software key's own line kept, so it
    // is red on the restated clause alone.
    id: 'n9',
    rule: 'n',
    what: 'the shape before the fix round: one access control for both paths, made outside the if on SecureEnclave.isAvailable',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) =>
      src.replace(
        '        if enclave {\n            // ThisDeviceOnly, and the Secure Enclave may only USE the key.',
        '        guard let shared = SecAccessControlCreateWithFlags(\n            nil, kSecAttrAccessibleWhenUnlockedThisDeviceOnly, enclave ? .privateKeyUsage : [], nil\n        ) else { throw KeysFailure.clientKey }\n        privateAttributes[kSecAttrAccessControl as String] = shared\n        if enclave {\n            // ThisDeviceOnly, and the Secure Enclave may only USE the key.'
      )
  },
  {
    id: 'n10',
    rule: 'n',
    what: 'the software client key made with no accessibility of its own',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace('            privateAttributes[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly\n', '')
  },
  {
    id: 'n7',
    rule: 'n',
    what: 'a pairing attempt that ends unpaired keeping its client key',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('            store.clientKeys.delete(tag: pending.clientKey.tag)\n', '')
  },
  {
    id: 'n8',
    rule: 'n',
    what: 'a client key that is not permanent',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace('kSecAttrIsPermanent as String: true', 'kSecAttrIsPermanent as String: false')
  },
  // (o) the app's own manifest.
  {
    id: 'o1',
    rule: 'o',
    what: "the app's own manifest deleted",
    file: appManifest,
    remove: true
  },
  {
    id: 'o2',
    rule: 'o',
    what: "the app's manifest saying it tracks",
    file: appManifest,
    edit: (src) => src.replace(/(<key>NSPrivacyTracking<\/key>\s*)<false\/>/, '$1<true/>')
  },
  {
    id: 'o5',
    rule: 'o',
    what: "the app's manifest taken out of the app target by a membership exception",
    file: () => PBX,
    edit: (src) => src.replace(/(membershipExceptions = \()/, '$1\n\t\t\t\tPrivacyInfo.xcprivacy,')
  },
  {
    id: 'o6',
    rule: 'o',
    what: "the app calling a required-reason API its manifest does not declare",
    file: aScreen,
    edit: append('let p316AblationModes = UITextInputMode.activeInputModes\n')
  },
  // (p) no tailnet key, and the code and its one-shot secret kept nowhere.
  {
    id: 'p1',
    rule: 'p',
    what: 'the one-shot secret kept in the pairing record',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(\n(\s*)let exchangeSeed: String\n)/, '$1$2let ps: String?\n')
  },
  {
    id: 'p2',
    rule: 'p',
    what: 'the one-shot secret logged',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: append('func p316AblationLog(_ o: PairingOffer) { print(o.secret) }\n')
  },
  {
    id: 'p3',
    rule: 'p',
    what: 'the one-shot secret written to a file through an alias',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: append('func p316AblationKeep(_ o: PairingOffer, _ url: URL) throws { let saved = o.secret; try saved.write(to: url) }\n')
  },
  {
    id: 'p4',
    rule: 'p',
    what: 'a tailnet key typed into the app',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: append('let p316AblationKey = "tskey-auth-kP316ablation"\n')
  },
  {
    id: 'p5',
    rule: 'p',
    what: 'a string shaped like a real key in a test',
    file: aTest,
    edit: append(`// ${REAL_SHAPED}\n`)
  },
  {
    id: 'p6',
    rule: 'p',
    what: 'tk read back from the code',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('        let exp: Double\n', '        let exp: Double\n        let tk: String?\n')
  },
  {
    id: 'p7',
    rule: 'p',
    what: 'a second use of the code on a line KEY_NAMED names',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('let offer = try PairingOffer.parse(payload)', 'let offer = try PairingOffer.parse(payload.isEmpty ? payload : payload)')
  },
  {
    id: 'p8',
    rule: 'p',
    what: "the code-as-read's mirror taken out inside the parse",
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace(/\n\s*var customMirror: Mirror \{ Mirror\(self, children: \[:\], displayStyle: \.struct\) \}\n(\s*\}\n)/, '\n$1')
  },
  {
    id: 'p9',
    rule: 'p',
    what: "the offer's mirror taken out, so print(offer) and dump(offer) reach the secret",
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace(/\n\s*var customMirror: Mirror \{ Mirror\(self, children: \["door"[^\n]*\n/, '\n')
  },
  {
    id: 'p11',
    rule: 'p',
    what: "the pairing model's mirror taken out, so dump(model) repeats the last code",
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace(/extension PairingModel: CustomReflectable \{\n[^\n]*\n\}\n/, '')
  },
  {
    id: 'p12',
    rule: 'p',
    what: 'the raw code, which carries the key, kept in the Keychain under its own account',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace(/\n(\s*)spent = payload\n/, '\n$1spent = payload\n$1try? KeychainSecretStore().write(Data(payload.utf8), account: "p316-last-code")\n')
  },
  {
    id: 'p13',
    rule: 'p',
    what: 'the raw code logged',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace(/\n(\s*)spent = payload\n/, '\n$1spent = payload\n$1print(payload)\n')
  },
  {
    id: 'p14',
    rule: 'p',
    what: "the camera's code bound to a name the rule does not watch",
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace(/guard let code = metadataObjects/, 'guard let scanned = metadataObjects').replace(/onCode\?\(code\)/, 'onCode?(scanned)')
  },
  {
    id: 'e8',
    rule: 'e',
    what: 'a background mode spelled for the iPhone (UIBackgroundModes~iphone)',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>UIBackgroundModes~iphone</key>\n\t<array>\n\t\t<string>fetch</string>\n\t</array>')
  },
  {
    id: 'e9',
    rule: 'e',
    what: 'a background mode spelled for iOS (UIBackgroundModes-iphoneos)',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>UIBackgroundModes-iphoneos</key>\n\t<array>\n\t\t<string>audio</string>\n\t</array>')
  },
  {
    id: 'e10',
    rule: 'e',
    what: 'a background mode spelled for the iPad (UIBackgroundModes~ipad)',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>UIBackgroundModes~ipad</key>\n\t<array>\n\t\t<string>fetch</string>\n\t</array>')
  },
  {
    id: 'e11',
    rule: 'e',
    what: 'a background mode injected by an xcconfig',
    file: () => `${APP}/P316Ablation.xcconfig`,
    create: true,
    edit: () => 'INFOPLIST_KEY_UIBackgroundModes = fetch\n'
  },
  {
    id: 'e12',
    rule: 'e',
    what: 'an iPhone spelling of the ATS dictionary beside the checked one',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>NSAppTransportSecurity~iphone</key>\n\t<dict>\n\t\t<key>NSExceptionDomains</key>\n\t\t<dict/>\n\t</dict>')
  },
  {
    id: 'f5',
    rule: 'f',
    what: 'a scoped import of one NetworkExtension enum',
    file: aScreen,
    edit: (src) => `import enum NetworkExtension.NEVPNStatus\n${src}`
  },
  {
    id: 'f6',
    rule: 'f',
    what: 'a scoped import of the hotspot manager, and a use, which links the framework',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => `import class NetworkExtension.NEHotspotConfigurationManager\n${src}\nlet p316AblationHotspot = NEHotspotConfigurationManager.shared\n`
  },
  {
    id: 'f9',
    rule: 'f',
    what: 'the framework linked by OTHER_LDFLAGS in the project',
    file: () => PBX,
    edit: (src) => src.replace(/(\n(\s*)INFOPLIST_FILE = )/, '\n$2OTHER_LDFLAGS = "-framework NetworkExtension";$1')
  },
  {
    id: 'f10',
    rule: 'f',
    what: 'the framework linked by an xcconfig',
    file: () => `${APP}/P316AblationLink.xcconfig`,
    create: true,
    edit: () => 'OTHER_LDFLAGS = -framework NetworkExtension\n'
  },
  {
    id: 'f11',
    rule: 'f',
    what: 'a NetworkExtension class looked up by its name',
    file: aScreen,
    edit: append('let p316AblationClass: AnyClass? = NSClassFromString("NEVPNManager")\n')
  },
  {
    id: 'i3',
    rule: 'i',
    what: 'code coverage turned back on in the test plan',
    file: () => 'ios/Tortie.xctestplan',
    edit: (src) => src.replace(/"codeCoverage"\s*:\s*false/, '"codeCoverage" : true')
  },
  {
    id: 'i4',
    rule: 'i',
    what: 'a build setting that instruments every build',
    file: () => PBX,
    edit: (src) => src.replace(/(\n(\s*)INFOPLIST_FILE = )/, '\n$2CLANG_COVERAGE_MAPPING = YES;$1')
  },
  {
    id: 'e13',
    rule: 'e',
    what: 'UIBackgroundModes spelled with a character reference (UIBackground&#77;odes), which CoreFoundation decodes',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>UIBackground&#77;odes</key>\n\t<array>\n\t\t<string>fetch</string>\n\t</array>')
  },
  {
    id: 'e14',
    rule: 'e',
    what: 'a second ATS dictionary spelled with references, allowing arbitrary loads',
    file: () => INFO,
    edit: (src) => src.replace(/(\n<\/dict>\n<\/plist>)/, '\n\t<key>NSAppTransport&#83;ecurity</key>\n\t<dict>\n\t\t<key>NSAllows&#65;rbitraryLoads</key>\n\t\t<true/>\n\t</dict>$1')
  },
  {
    id: 'e15',
    rule: 'e',
    what: 'UIBackgroundModes in a CDATA section',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key><![CDATA[UIBackgroundModes]]></key>\n\t<array>\n\t\t<string>fetch</string>\n\t</array>')
  },
  {
    id: 'e16',
    rule: 'e',
    what: 'the Release configuration built from a second plist',
    file: () => PBX,
    edit: (src) => {
      let n = 0;
      return src.replace(/INFOPLIST_FILE = Tortie\/Info\.plist;/g, (m) => (++n === 2 ? 'INFOPLIST_FILE = Tortie/Release/Info.plist;' : m));
    }
  },
  {
    id: 'e17',
    rule: 'e',
    what: 'Info.plist preprocessed, with a macro that spells UIBackgroundModes',
    file: () => PBX,
    edit: (src) => src.replace(/(\n(\s*)INFOPLIST_FILE = Tortie\/Info\.plist;)/, '\n$2INFOPLIST_PREPROCESS = YES;\n$2INFOPLIST_OTHER_PREPROCESSOR_FLAGS = "-DP316BG=UIBackgroundModes";$1')
  },
  {
    id: 'e18',
    rule: 'e',
    what: 'the app generating its Info.plist, with a background mode as a build setting',
    file: () => PBX,
    edit: (src) => src.replace(/GENERATE_INFOPLIST_FILE = NO;/, 'GENERATE_INFOPLIST_FILE = YES;\n\t\t\t\tINFOPLIST_KEY_UIBackgroundModes = fetch;')
  },
  {
    id: 'e19',
    rule: 'e',
    what: 'a build setting written into a key, which Xcode expands as it copies the file',
    file: () => INFO,
    edit: (src) => src.replace(/(<plist[^>]*>\s*<dict>)/, '$1\n\t<key>$(P316_ABLATION_KEY)</key>\n\t<true/>')
  },
  {
    id: 'e20',
    rule: 'e',
    what: 'a key written twice, which CoreFoundation reads once as its last value',
    file: () => INFO,
    edit: (src) => src.replace(/(\t<key>UIUserInterfaceStyle<\/key>\n\t<string>Dark<\/string>\n)/, '$1\t<key>UIUserInterfaceStyle</key>\n\t<string>Light</string>\n')
  },
  {
    id: 'f12',
    rule: 'f',
    what: 'NetworkExtension imported with the module in backticks',
    file: () => `${APP}/Door/Transport.swift`,
    edit: (src) => src.replace('import Foundation', 'import `NetworkExtension`\nimport Foundation')
  },
  {
    id: 'f13',
    rule: 'f',
    what: 'NEPacket, which the prefix list never named, used in the app',
    file: aScreen,
    edit: append('let p316AblationPacket: Any.Type = NEPacket.self\n')
  },
  {
    id: 'f14',
    rule: 'f',
    what: 'a remote Swift package added to the project',
    file: () => PBX,
    edit: (src) => src.replace(/(\/\* Begin XCBuildConfiguration section \*\/)/, '/* Begin XCRemoteSwiftPackageReference section */\n\t\t316A0000000000000000F001 /* XCRemoteSwiftPackageReference "p316" */ = {\n\t\t\tisa = XCRemoteSwiftPackageReference;\n\t\t\trepositoryURL = "https://example.invalid/p316";\n\t\t};\n/* End XCRemoteSwiftPackageReference section */\n\n$1')
  },
  {
    id: 'p15',
    rule: 'p',
    what: "a code read by Core Image's QR reader and bound to a name the rule does not watch",
    file: () => `${APP}/Screens/P316AblationStill.swift`,
    create: true,
    edit: () => 'import CoreImage\n\nenum P316AblationStill {\n    static func read(_ feature: CIQRCodeFeature) -> String? {\n        let raw = feature.messageString\n        return raw\n    }\n}\n'
  },
  {
    id: 'p16',
    rule: 'p',
    what: 'a code arriving by a deep link, kept in a file',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/(WindowGroup\s*\{)/, '$1\n            EmptyView().onOpenURL { url in try? url.absoluteString.write(to: FileManager.default.temporaryDirectory.appendingPathComponent("p316"), atomically: true, encoding: .utf8) }')
  },
  {
    id: 'p17',
    rule: 'p',
    what: 'a code read from the pasteboard under a name the rule does not watch',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace(/\n(\s*)spent = payload\n/, '\n$1spent = payload\n$1let p316Pasted = UIPasteboard.general.string\n$1_ = p316Pasted\n')
  },
  {
    id: 'p18',
    rule: 'p',
    what: "a code read from Vision's payloadData and bound to a name the rule does not watch",
    file: () => `${APP}/Screens/P316AblationVision.swift`,
    create: true,
    edit: () => 'import Vision\n\nenum P316AblationVision {\n    static func read(_ o: VNBarcodeObservation) -> Data? {\n        let raw = o.payloadData\n        return raw\n    }\n}\n'
  },
  {
    id: 'r1',
    rule: 'r',
    what: 'the brand master itself shipped as the icon, alpha channel and all',
    file: () => ICON,
    bytes: true,
    edit: () => readFileSync(join(REPO, ICON_MASTER))
  },
  {
    id: 'r2',
    rule: 'r',
    what: 'the icon laid on the dark base\'s --bg-canvas instead of the ground the script names',
    file: () => ICON,
    bytes: true,
    edit: () => {
      const master = decodePng(readFileSync(join(REPO, ICON_MASTER)));
      return encodeRgbPng(master.width, master.height, flatten(master, groundOf(readFileSync(join(REPO, 'src', 'renderer', 'styles', 'tokens.css'), 'utf8'), { base: 'dark', token: '--bg-canvas' })));
    }
  },
  {
    id: 'r3',
    rule: 'r',
    what: 'an opaque icon given a transparent colour (a tRNS chunk after its header)',
    file: () => ICON,
    bytes: true,
    edit: (buf) => {
      const at = 8 + 12 + buf.readUInt32BE(8);
      const body = Buffer.from([0, 245, 0, 247, 0, 250]);
      const head = Buffer.alloc(8);
      head.writeUInt32BE(body.length, 0);
      head.write('tRNS', 4, 'latin1');
      const crc = Buffer.alloc(4);
      crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), body])) >>> 0, 0);
      return Buffer.concat([buf.subarray(0, at), head, body, crc, buf.subarray(at)]);
    }
  },
  {
    id: 'r4',
    rule: 'r',
    what: "the script's ground moved to another token and the icon not made again",
    file: () => 'build/p316/app-icon.mjs',
    edit: (src) => src.replace("export const ICON_GROUND = Object.freeze({ base: 'light', token: '--bg-canvas' });", "export const ICON_GROUND = Object.freeze({ base: 'light', token: '--bg-surface' });")
  },
  {
    id: 'r5',
    rule: 'r',
    what: 'a dark appearance named in the icon set',
    file: () => ICON_SET_CONTENTS,
    edit: (src) => src.replace('"images" : [', '"images" : [\n    {\n      "appearances" : [ { "appearance" : "luminosity", "value" : "dark" } ],\n      "idiom" : "universal",\n      "platform" : "ios",\n      "size" : "1024x1024"\n    },')
  },
  {
    id: 'r6',
    rule: 'r',
    what: 'a second picture dropped into the icon set',
    file: () => `${APP}/Assets.xcassets/AppIcon.appiconset/AppIcon-dark.png`,
    create: true,
    edit: () => 'not an icon\n'
  },
  {
    id: 'r7',
    rule: 'r',
    what: 'the Release build naming no icon',
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000073 \/\* Release \*\/ = \{[\s\S]*?)\n\t*ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon;/, '$1')
  },
  {
    id: 'r8',
    rule: 'r',
    what: 'asset symbols generated into the app',
    file: () => PBX,
    edit: (src) => src.replace('ASSETCATALOG_COMPILER_GENERATE_ASSET_SYMBOLS = NO;', 'ASSETCATALOG_COMPILER_GENERATE_ASSET_SYMBOLS = YES;')
  },
  {
    id: 's1',
    rule: 's',
    what: 'his team written into the app\'s Debug configuration',
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000072 \/\* Debug \*\/ = \{[\s\S]*?)DEVELOPMENT_TEAM = "";/, '$1DEVELOPMENT_TEAM = 4GRQMF5T5U;')
  },
  {
    id: 's2',
    rule: 's',
    what: "a second team, on the unit tests' Release configuration",
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000075 \/\* Release \*\/ = \{[\s\S]*?)DEVELOPMENT_TEAM = "";/, '$1DEVELOPMENT_TEAM = 4GRQMF5T5U;')
  },
  {
    id: 's3',
    rule: 's',
    what: 'another team in Release',
    file: () => PBX,
    edit: (src) => src.replace('DEVELOPMENT_TEAM = 4GRQMF5T5U;', 'DEVELOPMENT_TEAM = P316ABLATE;')
  },
  {
    id: 's4',
    rule: 's',
    what: 'Release signed by hand again',
    file: () => PBX,
    edit: (src) => src.replace('CODE_SIGN_STYLE = Automatic;', 'CODE_SIGN_STYLE = Manual;')
  },
  {
    id: 's5',
    rule: 's',
    what: 'a distribution identity written into Release',
    file: () => PBX,
    edit: (src) => src.replace('CODE_SIGN_IDENTITY = "Apple Development";', 'CODE_SIGN_IDENTITY = "Apple Distribution";')
  },
  {
    id: 's6',
    rule: 's',
    what: 'a provisioning profile named in Release',
    file: () => PBX,
    edit: (src) => src.replace('DEVELOPMENT_TEAM = 4GRQMF5T5U;', 'DEVELOPMENT_TEAM = 4GRQMF5T5U;\n\t\t\t\tPROVISIONING_PROFILE_SPECIFIER = "Tortie App Store";')
  },
  {
    id: 's7',
    rule: 's',
    what: 'the bundle id changed in Release, which the first upload makes permanent',
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000073 \/\* Release \*\/ = \{[\s\S]*?)PRODUCT_BUNDLE_IDENTIFIER = com\.itavero\.tortie\.phone;/, '$1PRODUCT_BUNDLE_IDENTIFIER = com.itavero.tortie.phone2;')
  },
  {
    id: 's8',
    rule: 's',
    what: 'Release a build ahead of Debug',
    file: () => PBX,
    // Re-pointed by Phase 381: the build is 14 (rule s).
    edit: (src) => src.replace(/(316A00000000000000000073 \/\* Release \*\/ = \{[\s\S]*?)CURRENT_PROJECT_VERSION = 14;/, '$1CURRENT_PROJECT_VERSION = 15;')
  },
  {
    id: 's9',
    rule: 's',
    what: 'the Home Screen name changed in Info.plist',
    file: () => INFO,
    edit: (src) => src.replace(/(<key>CFBundleDisplayName<\/key>\s*<string>)Tortie(<\/string>)/, '$1Tortie Phone$2')
  },
  {
    id: 's10',
    rule: 's',
    what: 'the team set by a new xcconfig',
    file: () => 'ios/P316AblationSigning.xcconfig',
    create: true,
    edit: () => 'DEVELOPMENT_TEAM = 4GRQMF5T5U\n'
  },
  // (t) pinned mutual TLS 1.3 to a public name.
  {
    id: 't1',
    rule: 't',
    what: 'no local identity set on any connection',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/\n\s*sec_protocol_options_set_local_identity\(options, presented\)\n/, '\n            _ = presented\n')
  },
  {
    id: 't2',
    rule: 't',
    what: 'a signed read opened with no identity',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('door: door.endpoint, identity: door.identity', 'door: door.endpoint, identity: nil')
  },
  {
    id: 't22',
    rule: 't',
    what: "a signed read's one retry on a new line opened with no identity",
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('        let again = try await connect(\n            method: "GET", target: target, headers: try readHeaders(target, door: door), body: nil,\n            door: door.endpoint, identity: door.identity,', '        let again = try await connect(\n            method: "GET", target: target, headers: try readHeaders(target, door: door), body: nil,\n            door: door.endpoint, identity: nil,')
  },
  {
    id: 't3',
    rule: 't',
    what: 'the verify block completing true whatever the pin said',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('complete(matched)', 'complete(true)')
  },
  {
    id: 't4',
    rule: 't',
    what: 'TLS 1.2 allowed',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('.TLSv13)', '.TLSv12)')
  },
  {
    id: 't5',
    rule: 't',
    what: 'port 443 taken as a door port',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('[8443, 10000]', '[443, 8443, 10000]')
  },
  {
    id: 't6',
    rule: 't',
    what: 'a code with any host taken',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('guard DoorEndpoint.isPublicName(wire.host),', 'guard !wire.host.isEmpty,')
  },
  {
    id: 't7',
    rule: 't',
    what: 'Transfer-Encoding taken',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/\n\s*if found\[DoorHTTP\.Read\.transferEncoding\] != nil \{ throw DoorFailure\.malformed \}\n/, '\n')
  },
  {
    id: 't8',
    rule: 't',
    what: 'two Content-Length headers taken',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('lengths.count == 1,', '!lengths.isEmpty,')
  },
  {
    id: 't9',
    rule: 't',
    what: "a hostile door's HTTP arm dropped",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n\s*'early-close': \{[^\n]*\},?\n/, '\n')
  },
  // (u) no DEBUG in Release (316.4's owed item 2).
  {
    id: 'u1',
    rule: 'u',
    what: "DEBUG added to the app's Release conditions",
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000073 \/\* Release \*\/ = \{\n\t\t\tisa = XCBuildConfiguration;\n\t\t\tbuildSettings = \{\n)/, '$1\t\t\t\tSWIFT_ACTIVE_COMPILATION_CONDITIONS = "DEBUG $(inherited)";\n')
  },
  {
    id: 'u2',
    rule: 'u',
    what: "-D DEBUG in the project's Release Swift flags",
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000071 \/\* Release \*\/ = \{\n\t\t\tisa = XCBuildConfiguration;\n\t\t\tbuildSettings = \{\n)/, '$1\t\t\t\tOTHER_SWIFT_FLAGS = "-D DEBUG";\n')
  },
  {
    id: 'u3',
    rule: 'u',
    what: "DEBUG=1 in the unit tests' Release preprocessor list",
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000075 \/\* Release \*\/ = \{\n\t\t\tisa = XCBuildConfiguration;\n\t\t\tbuildSettings = \{\n)/, '$1\t\t\t\tGCC_PREPROCESSOR_DEFINITIONS = (\n\t\t\t\t\t"DEBUG=1",\n\t\t\t\t\t"$(inherited)",\n\t\t\t\t);\n')
  },
  {
    id: 'u4',
    rule: 'u',
    what: 'an xcconfig defining DEBUG',
    file: () => 'ios/P316AblationDebug.xcconfig',
    create: true,
    edit: () => 'SWIFT_ACTIVE_COMPILATION_CONDITIONS = $(inherited) DEBUG\n'
  },
  {
    id: 'u5',
    rule: 'u',
    what: 'the scheme archiving Debug',
    file: () => 'ios/Tortie.xcodeproj/xcshareddata/xcschemes/Tortie.xcscheme',
    edit: (src) => src.replace(/(<ArchiveAction\s+buildConfiguration = ")Release"/, '$1Debug"')
  },
  // (v) the phone always draws a sentence (his no-key finding).
  {
    id: 'v1',
    rule: 'v',
    what: 'pairingSentence optional again, leaving drawn as nothing',
    file: () => `${APP}/Screens/DoorWords.swift`,
    // Phase 345: pairingSentence takes keepsOthers, so the signature is read
    // by its shape and the nil planted on .badCode.
    edit: (src) =>
      src
        .replace(/(static func pairingSentence\(for failure: PairingFailure[^)]*\) -> String) \{/, '$1? {')
        .replace('case .badCode: return Copy.pairNotACode', 'case .badCode: return nil')
  },
  {
    id: 'v2',
    rule: 'v',
    what: 'the pairing line emptied while a pairing is under way',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace('        line = DoorWords.stepSentence(for: .presenting)\n', '        line = ""\n')
  },
  {
    id: 'v3',
    rule: 'v',
    what: 'a pairing step with no line of its own',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('        case .findingName: return Copy.pairNameNotYet\n', '        default: return Copy.pairReaching\n')
  },
  {
    id: 'v4',
    rule: 'v',
    what: 'the pairing line made optional',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace('private(set) var line: String = Copy.notPaired', 'private(set) var line: String? = Copy.notPaired')
  },
  // Phase 316.5: the alert (build/p3165/SPEC.md §6.4), and research 136 §9 over it.
  {
    id: 'd7',
    rule: 'd',
    what: 'the alert address seam taken out of #if DEBUG',
    file: () => `${APP}/Alerts/SystemAlerts.swift`,
    edit: unguard(/\benum\s+AlertsDebugSeam\b/)
  },
  {
    id: 'w1',
    rule: 'w',
    what: 'a second entitlement, time-sensitive alerts',
    file: () => `${APP}/Tortie.entitlements`,
    edit: (src) => src.replace('<dict>', '<dict>\n\t<key>com.apple.developer.usernotifications.time-sensitive</key>\n\t<true/>')
  },
  {
    id: 'w2',
    rule: 'w',
    what: 'production written into the entitlements file',
    file: () => `${APP}/Tortie.entitlements`,
    edit: (src) => src.replace('<string>development</string>', '<string>production</string>')
  },
  {
    id: 'w3',
    rule: 'w',
    what: 'a remote-notification string, the silent push background mode',
    file: aScreen,
    edit: append('// UIBackgroundModes: remote-notification\n')
  },
  {
    id: 'w4',
    rule: 'w',
    what: 'the topic the Mac signs alerts for moved off the app',
    file: () => 'src/main/alerts/key-file.ts',
    edit: (src) => src.replace("PHONE_APP_TOPIC = 'com.itavero.tortie.phone'", "PHONE_APP_TOPIC = 'com.itavero.tortie.phone.alerts'")
  },
  {
    id: 'x1',
    rule: 'x',
    what: 'the registration with Apple taken out of the #else, into every build',
    file: () => `${APP}/Alerts/SystemAlerts.swift`,
    edit: (src) => src.replace('            UIApplication.shared.registerForRemoteNotifications()\n', '').replace('    func currentAddress() async -> PushAddress? {\n', '    func currentAddress() async -> PushAddress? {\n        UIApplication.shared.registerForRemoteNotifications()\n')
  },
  {
    id: 'x2',
    rule: 'x',
    what: 'a second registration with Apple, in the delegate',
    file: () => `${APP}/App/AppDelegate.swift`,
    edit: (src) => src.replace('        UNUserNotificationCenter.current().delegate = self\n', '        UNUserNotificationCenter.current().delegate = self\n        application.registerForRemoteNotifications()\n')
  },
  {
    id: 'x3',
    rule: 'x',
    what: 'the phone writing the badge, which is the Mac\'s',
    file: () => `${APP}/App/AppDelegate.swift`,
    edit: (src) => src.replace('        completionHandler()\n', '        UNUserNotificationCenter.current().setBadgeCount(0)\n        completionHandler()\n')
  },
  {
    id: 'x4',
    rule: 'x',
    what: 'the token printed',
    file: () => `${APP}/App/AppDelegate.swift`,
    edit: (src) => src.replace('        SystemPushAddressing.shared.registered(deviceToken)\n', '        print(deviceToken)\n        SystemPushAddressing.shared.registered(deviceToken)\n')
  },
  {
    id: 'x5',
    rule: 'x',
    what: 'a payload read in a screen',
    file: aScreen,
    edit: append('import UserNotifications\nfunc p316AblationPeek(_ n: UNNotification) -> Any? { n.request.content.userInfo["tortie"] }\n')
  },
  {
    id: 'x6',
    rule: 'x',
    what: 'a DEBUG build presenting its address as production',
    file: () => `${APP}/Alerts/Alerts.swift`,
    edit: (src) => src.replace('    static let current: PushEnvironment = .development\n', '    static let current: PushEnvironment = .production\n')
  },
  {
    id: 'x7',
    rule: 'x',
    what: 'the pairing screen asking iOS before it presents, whatever the Mac can do (research 136 §9)',
    file: () => `${APP}/Screens/PairingScreen.swift`,
    edit: (src) => src.replace('        let alerts = alerts\n', '        let alerts = alerts\n        _ = await alerts.askForPairing()\n')
  },
  {
    id: 'x8',
    rule: 'x',
    what: 'the pairing asking for alerts whatever the Mac said about sending (research 136 §9)',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('if sends, !asked {', 'if !asked {')
  },
  {
    id: 'x9',
    rule: 'x',
    what: 'the launch check asking iOS for a Mac that cannot send (research 136 §9)',
    file: () => `${APP}/App/TortieApp.swift`,
    // Phase 345: the check runs per Mac, over the space's own list.
    edit: (src) => src.replace(/\n\s*guard kept\.macSends else \{\n\s*(?:space\.)?list\.alertsLine = nil\n\s*return\n\s*\}\n/, '\n')
  },
  // Phase 316.6: the tab bar, Settings, Unpair and the rendered conversation
  // (build/p3166/SPEC.md §6). Thirty arms, each red on its own rule, the
  // ruled round's seven after y9, and markdown off's one (y2b, 2026-10-02).
  {
    id: 'a4',
    rule: 'a',
    what: 'UITabBar.appearance() named in the app file, outside Tokens.swift',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: append('func p316AblationBar() { _ = UITabBar.appearance() }\n')
  },
  {
    id: 'a5',
    rule: 'a',
    what: "the badge's ground set from Token.statusAttention, the attention dot's amber",
    file: () => `${APP}/Style/Tokens.swift`,
    edit: (src) => src.replace(/(badgeBackgroundColor\s*=\s*[^\n]*?)\bstatusAttentionBadgeBg\b/, '$1statusAttention')
  },
  {
    id: 'b3',
    rule: 'b',
    what: 'a literal tab label, Tab("Needs input", …)',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('Tab(Copy.needsInput,', 'Tab("Needs input",')
  },
  {
    id: 'b4',
    rule: 'b',
    what: 'a fourth tab',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: append('struct P316AblationTabs: View {\n    var body: some View {\n        TabView {\n            Tab(Copy.sessions, systemImage: "magnifyingglass") { EmptyView() }\n        }\n    }\n}\n')
  },
  {
    id: 'b5',
    rule: 'b',
    what: 'the tab bar hidden on a pushed session',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: append('func p316AblationHide(_ v: some View) -> some View { v.toolbar(.hidden, for: .tabBar) }\n')
  },
  {
    id: 'b6',
    rule: 'b',
    what: 'the tab kept in @AppStorage',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: append('struct P316AblationKept {\n    @AppStorage("p316.tab") var tab = 0\n}\n')
  },
  {
    id: 'k6',
    rule: 'k',
    what: "a door number in arithmetic inside the renderer's scope (`turn.index + 1`)",
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: append('func p316AblationNext(_ turn: (index: Int, at: Int)) -> Int { turn.index + 1 }\n')
  },
  {
    id: 'k7',
    rule: 'k',
    what: 'an unnamed integer operator in Settings, outside the scope',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: append('func p316AblationCount(_ a: Int, _ b: Int) -> Int { a + b }\n')
  },
  {
    id: 'n11',
    rule: 'n',
    what: 'SecItemDelete in a screen',
    file: aScreen,
    edit: append('func p316AblationDelete(_ q: CFDictionary) { _ = SecItemDelete(q) }\n')
  },
  {
    id: 'n12',
    rule: 'n',
    what: 'the client keys deleted before the records in forget(), so a failed removal leaves a record without its identity',
    file: () => `${APP}/Door/Keys.swift`,
    // Phase 345: forget() removes every Mac's record in a loop, then the keys.
    edit: (src) =>
      src.replace(
        /(\n[ \t]*func forget\(\) throws \{\n)([\s\S]*?)([ \t]*for tag in clientKeys\.tags\(\) \{\n[ \t]*clientKeys\.delete\(tag: tag\)\n[ \t]*\}\n)/,
        '$1$3$2'
      )
  },
  {
    id: 'n13',
    rule: 'n',
    what: 'Unpair through try? store.forget(name:), which swallows the error',
    file: () => `${APP}/App/TortieApp.swift`,
    // Phase 345: Unpair forgets the Mac on screen, by its name.
    edit: (src) => src.replace(/do \{\s*try store\.forget\(name: name\)\s*\} catch \{\s*return \.kept\s*\}/, 'try? store.forget(name: name)')
  },
  {
    id: 's11',
    rule: 's',
    what: "the app's Release left at build 13, 349's and the one archived, which App Store Connect refuses as a duplicate (re-pointed by Phase 381)",
    file: () => PBX,
    edit: (src) => src.replace(/(316A00000000000000000073 \/\* Release \*\/ = \{[\s\S]*?)CURRENT_PROJECT_VERSION = 14;/, '$1CURRENT_PROJECT_VERSION = 13;')
  },
  {
    id: 'x10',
    rule: 'x',
    what: 'the unregister taken out of the #else, into every build',
    file: () => `${APP}/Alerts/SystemAlerts.swift`,
    edit: (src) => {
      const line = /\n(?![ \t]*\/\/)[^\n]*\bunregisterForRemoteNotifications\(\)[^\n]*/.exec(src);
      return line === null ? src : `${src.replace(line[0], '')}\nfunc p316AblationUnregister() { UIApplication.shared.unregisterForRemoteNotifications() }\n`;
    }
  },
  {
    id: 'x11',
    rule: 'x',
    what: 'forgetAddress() before door.unpair(), whether or not the record went',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => {
      const call = /\n(?![ \t]*\/\/)[^\n]*\bforgetAddress\(\)[^\n]*/.exec(src);
      if (call === null) return src;
      const without = src.replace(call[0], '');
      // Phase 345: door.unpair(name:), the Mac on screen.
      const at = without.search(/\n(?![ \t]*\/\/)[^\n]*\bdoor\.unpair\(/);
      return at === -1 ? src : `${without.slice(0, at)}${call[0]}${without.slice(at)}`;
    }
  },
  {
    id: 'x12',
    rule: 'x',
    what: 'a test naming the unregister',
    file: aTest,
    edit: append('func p316AblationUnregister() { UIApplication.shared.unregisterForRemoteNotifications() }\n')
  },
  {
    id: 'y1',
    rule: 'y',
    what: 'SwiftUI imported by the block parser',
    file: () => `${APP}/Markdown/Blocks.swift`,
    edit: (src) => `import SwiftUI\n${src}`
  },
  {
    id: 'y2',
    rule: 'y',
    what: 'a cap read twice',
    file: () => `${APP}/Markdown/Blocks.swift`,
    edit: append('let p316AblationCap = MarkdownCaps.blocks\n')
  },
  {
    id: 'y3',
    rule: 'y',
    what: 'a force unwrap in the block parser',
    file: () => `${APP}/Markdown/Blocks.swift`,
    edit: append('let p316AblationForced = Int("1")!\n')
  },
  {
    id: 'y4',
    rule: 'y',
    what: 'a regular expression in the block parser',
    file: () => `${APP}/Markdown/Blocks.swift`,
    edit: append('let p316AblationPattern = try? Regex("a+")\n')
  },
  {
    id: 'y5',
    rule: 'y',
    what: 'a recursive call passing depth: depth, so nesting is not bounded',
    file: () => `${APP}/Markdown/Blocks.swift`,
    // The first such call in CODE: the file's own header names the rule in a comment.
    edit: (src) => src.replace(/^(?![ \t]*\/\/)(.*?)\bdepth:\s*depth\s*\+\s*1\b/m, '$1depth: depth')
  },
  {
    id: 'y6',
    rule: 'y',
    what: 'a second markdown parse, in AnswerText.swift',
    file: () => `${APP}/Screens/AnswerText.swift`,
    edit: append('let p316AblationParse = try? AttributedString(markdown: "**x**")\n')
  },
  {
    id: 'y7',
    rule: 'y',
    what: 'Text(LocalizedStringKey(x)) in the drawing, which would read %@ as a format',
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: append('func p316AblationKey(_ x: String) -> Text { Text(LocalizedStringKey(x)) }\n')
  },
  {
    id: 'y8',
    rule: 'y',
    what: 'Text(cell.plain), drawn neither verbatim nor as the AttributedString Inline.swift built',
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: append('func p316AblationCell(_ cell: InlineText) -> Text { Text(cell.plain) }\n')
  },
  {
    id: 'y9',
    rule: 'y',
    what: "PocketTurn named by the renderer, the boundary (k)'s scope rests on",
    file: () => `${APP}/Markdown/Rendered.swift`,
    edit: append('typealias P316AblationTurn = PocketTurn\n')
  },
  // The ruled round of 2026-10-01: the agent's own numbers (y10 to y12) and
  // the page cost (y13 to y16), one plant per clause.
  {
    id: 'y10',
    rule: 'y',
    what: 'an ordered item drawn with a counted number, its ordinal, not the one the agent wrote',
    file: () => `${APP}/Markdown/Rendered.swift`,
    edit: (src) => src.replace('number: item.number,', 'number: String(itemN),')
  },
  {
    id: 'y11',
    rule: 'y',
    what: "the marker's digits parsed into an Int and written back, so 007 draws 7",
    file: () => `${APP}/Markdown/Blocks.swift`,
    edit: (src) => src.replace('self.number = String(decoding: bytes[lead.at..<p], as: UTF8.self)', 'self.number = String(number)')
  },
  {
    id: 'y12',
    rule: 'y',
    what: "an ordered item's mark drawn from its place in the list",
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: (src) => src.replace('Copy.orderedMark(number)', 'Copy.orderedMark(String(item.n))')
  },
  {
    // Restated for his ruling of 2026-10-02 (markdown off): the cap is 0, so
    // the first build's fourfold loosening (`* 4`) moved nothing; this one
    // puts the ruled round's 26 back at the cap's one site, which draws every
    // answer under it as blocks again.
    id: 'y13',
    rule: 'y',
    what: "the page cap loosened at its one site by the ruled round's 26, so every answer under it is drawn as blocks again",
    file: () => `${APP}/Markdown/Rendered.swift`,
    edit: (src) => src.replace('> MarkdownCaps.pieces {', '> MarkdownCaps.pieces + 26 {')
  },
  {
    // His ruling of 2026-10-02, "Ship tabs + Settings, markdown off": y2 pins
    // MarkdownCaps.pieces at 0. Putting the ruled round's 26 back switches
    // markdown on again for every answer under it.
    id: 'y2b',
    rule: 'y',
    what: "markdown switched back on: MarkdownCaps.pieces put back to the ruled round's 26",
    file: () => `${APP}/Markdown/Caps.swift`,
    edit: (src) => src.replace(/\bstatic let pieces = 0\b/, 'static let pieces = 26')
  },
  {
    id: 'y14',
    rule: 'y',
    what: "a table's header cells not counted as pieces",
    file: () => `${APP}/Markdown/Rendered.swift`,
    edit: (src) => src.replace(/\n[ \t]*count \+= table\.header\.count\n/, '\n')
  },
  {
    id: 'y15',
    rule: 'y',
    what: 'a link kept in an answer drawn as written, so it could be pressed',
    file: () => `${APP}/Markdown/Inline.swift`,
    edit: (src) => src.replace('            drawn[range][LinkKey.self] = nil\n            drawn[range][ImageKey.self] = nil\n', '            drawn[range][ImageKey.self] = nil\n')
  },
  {
    id: 'y16',
    rule: 'y',
    what: 'an answer as written drawn in another face than the build before this one drew',
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: (src) => src.replace('        Text(attributed)\n            .font(Face.body.font)', '        Text(attributed)\n            .font(Face.small.font)')
  },
  {
    id: 'z1',
    rule: 'z',
    what: 'AsyncImage in the drawing, which would fetch an image an answer names',
    file: () => `${APP}/Screens/MarkdownView.swift`,
    edit: append('func p316AblationImage(_ u: URL) -> some View { AsyncImage(url: u) }\n')
  },
  {
    id: 'z2',
    rule: 'z',
    what: 'SFSafariViewController, an in-app browser',
    file: () => `${APP}/Markdown/Links.swift`,
    edit: append('func p316AblationSafari(_ u: URL) -> Any { SFSafariViewController(url: u) }\n')
  },
  {
    id: 'z3',
    rule: 'z',
    what: '@Environment(\\.openURL) in Settings, a second way out',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: append('struct P316AblationOpen: View {\n    @Environment(\\.openURL) private var open\n    var body: some View { EmptyView() }\n}\n')
  },
  {
    id: 'z4',
    rule: 'z',
    what: "the Open press's second ask removed",
    file: () => `${APP}/Markdown/Links.swift`,
    edit: (src) => {
      const open = src.search(/UIApplication\.shared\.open\(/);
      const ask = open === -1 ? -1 : src.lastIndexOf('LinkPolicy.opens(', open);
      return ask === -1 ? src : `${src.slice(0, ask)}p316AblationTrue(${src.slice(ask + 'LinkPolicy.opens('.length)}\nfunc p316AblationTrue(_ u: URL) -> Bool { true }\n`;
    }
  },
  {
    id: 'z5',
    rule: 'z',
    what: "Settings opening an address that is not iOS's notification settings",
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: append('func p316AblationOther() { UIApplication.shared.open(URL(fileURLWithPath: "/")) }\n')
  },
  {
    id: 'z6',
    rule: 'z',
    what: "LinkPolicy.opens's port clause removed",
    file: () => `${APP}/Markdown/Links.swift`,
    edit: (src) => src.replace(/\b\w+\.port\s*==\s*nil\b/, 'true')
  },
  // ---- PHASE 317 (build/p317/SPEC.md §6.3): one arm per new or widened clause.
  // (ab) the write.
  {
    id: 'ab1',
    rule: 'ab',
    what: 'a POST written outside present and signedPost',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: append('func p317AblationPost() -> String { "POST" }\n')
  },
  {
    id: 'ab2',
    rule: 'ab',
    what: 'signedPost called by something other than end',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('    // MARK: Pairing', '    func p317Again(door: PairedDoor) async -> WriteResult {\n        await signedPost(route: .end(session: "p317", batch: false), door: door, limits: limits)\n    }\n\n    // MARK: Pairing')
  },
  {
    id: 'ab3',
    rule: 'ab',
    what: 'a second write id made in one write',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/(guard let minted = WriteId\.fresh\(\) else \{[^\n]*\}\n)/, '$1            let spare = WriteId.fresh()\n            _ = spare\n')
  },
  {
    id: 'ab4',
    rule: 'ab',
    what: 'a write id taken from 8 random bytes',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('static let byteCount = 16', 'static let byteCount = 8')
  },
  {
    id: 'ab5',
    rule: 'ab',
    what: 'the body encoded without sorted keys',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/\n[ \t]*encoder\.outputFormatting = \[\.sortedKeys\]\n/, '\n')
  },
  {
    id: 'ab6',
    rule: 'ab',
    what: 'a fourth key in the end body',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct EndBody: Encodable, Sendable {', 'struct EndBody: Encodable, Sendable {\n    let face: Bool')
  },
  {
    id: 'ab7',
    rule: 'ab',
    what: "a second call of the writer's end, outside EndRunner.run",
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: append('@MainActor func p317AblationEnd(_ w: any DoorWriting) async { _ = await w.end("x", batch: true) }\n')
  },
  {
    id: 'ab8',
    rule: 'ab',
    what: 'a write retried while it has no answer',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('let result = await writer.end(id, batch: batch)', 'var result = WriteResult.noAnswer\n            repeat { result = await writer.end(id, batch: batch) } while result == .noAnswer')
  },
  {
    id: 'ab9',
    rule: 'ab',
    what: "handed set in the send's completion, after the bytes may have left",
    file: () => `${APP}/Door/DoorClient.swift`,
    // Phase 337's DoorLine: send() hands to the line's sendable connection,
    // and its completion reads only an error.
    edit: (src) => src.replace('        handed = true\n        connection.send(content: request, completion: .contentProcessed { [weak self] error in\n            guard let self, let error else { return }\n', '        connection.send(content: request, completion: .contentProcessed { [weak self] error in\n            guard let self else { return }\n            self.handed = true\n            guard let error else { return }\n')
  },
  {
    id: 'ab10',
    rule: 'ab',
    what: 'the bytes handed without asking withheld',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('guard !withheld, result == nil, let connection = line.sendable else { return }', 'guard result == nil, let connection = line.sendable else { return }')
  },
  {
    id: 'ab11',
    rule: 'ab',
    what: 'a cancel that withholds bytes already handed',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/\n[ \t]*guard !handed else \{ return \}\n/, '\n')
  },
  {
    id: 'ab12',
    rule: 'ab',
    what: 'the result no longer classified by handed',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/\n[ \t]*guard end\.handed else \{ return \.notSent\(error as\? DoorFailure \?\? \.notPaired\) \}\n/, '\n')
  },
  {
    id: 'ab13',
    rule: 'ab',
    what: 'an answer taken whatever id it echoes',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('answer.write == sent || answer.echoesNoId', '!answer.write.isEmpty || answer.echoesNoId')
  },
  {
    id: 'ab14',
    rule: 'ab',
    what: 'an empty echo taken with any outcome (F14)',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('write.isEmpty && outcome == .refused && reason == .malformed', 'write.isEmpty')
  },
  // (ac) the owner check.
  {
    id: 'ac1',
    rule: 'ac',
    what: 'LocalAuthentication imported outside OwnerCheck.swift',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => `import LocalAuthentication\n${src}`
  },
  {
    id: 'ac2',
    rule: 'ac',
    what: 'the biometrics-only policy, which shuts out Touch ID fallbacks and the passcode',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: (src) => src.replace('context.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason)', 'context.evaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, localizedReason: reason)')
  },
  {
    id: 'ac3',
    rule: 'ac',
    what: 'a reuse window, so an earlier match stands in for this press',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: append('func p317AblationReuse(_ c: LAContext) { c.touchIDAuthenticationAllowableReuseDuration = 10 }\n')
  },
  {
    id: 'ac4',
    rule: 'ac',
    what: 'confirm asking a context it did not make',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: (src) => src.replace(/(func confirm\(reason: String\) async -> OwnerAnswer \{\n[ \t]*let context: any OwnerContext = )contexts\?\(\) \?\? LAContext\(\)/, '$1contexts?() ?? Self.kept')
  },
  {
    id: 'ac5',
    rule: 'ac',
    what: 'a second owner check in the app, one that always says yes',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: append('struct P317AlwaysYes: OwnerCheck {\n    func kind() -> OwnerKind { .faceID }\n    func confirm(reason: String) async -> OwnerAnswer { .confirmed }\n}\n')
  },
  {
    id: 'ac6',
    rule: 'ac',
    what: 'a runner run outside the confirmed case',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('        runner.task = task\n        pressing = task', '        Task { await runner.run { _, _ in } }\n        runner.task = task\n        pressing = task')
  },
  {
    id: 'ac7',
    rule: 'ac',
    what: 'the owner check named in Settings',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: append('private let p317Check: any OwnerCheck = DeviceOwnerCheck()\n')
  },
  {
    id: 'ac8',
    rule: 'ac',
    what: 'a stored Face ID switch',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: append('let p317FaceKey = "faceIDOnEnd"\n')
  },
  {
    id: 'ac9',
    rule: 'ac',
    what: "Face ID's purpose string reworded",
    file: () => INFO,
    edit: (src) => src.replace('Tortie asks for Face ID before it ends a session on your Mac.', 'Tortie uses Face ID.')
  },
  {
    id: 'ac10',
    rule: 'ac',
    what: "kind() drawing the hardware's mark unasked, so a phone with no face enrolled shows Face ID's (the verify's E3)",
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: (src) => src.replace(/\n[ \t]*var biometryError: NSError\?\n[ \t]*guard context\.canEvaluatePolicy\(\.deviceOwnerAuthenticationWithBiometrics, error: &biometryError\) else \{\n[ \t]*return \.passcode\n[ \t]*\}/, '')
  },
  {
    id: 'ac11',
    rule: 'ac',
    what: 'the biometrics-only policy asked outside kind(), where nothing it answers picks a glyph',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: (src) => src.replace('    func confirm(reason: String) async -> OwnerAnswer {\n', '    func confirm(reason: String) async -> OwnerAnswer {\n        var p317: NSError?\n        _ = LAContext().canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &p317)\n')
  },
  // The tests round: the End press says off when it is drawn off (the
  // reverify's B4 took the modifier out with every gate green).
  {
    id: 'ac12',
    rule: 'ac',
    what: "the End press's .disabled taken out, so a row drawn off reads enabled and can be pressed (the reverify's B4)",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/\n[ \t]*\.disabled\(row == \.off\)/, '')
  },
  {
    id: 'ac13',
    rule: 'ac',
    what: 'the End press disabled when its row is ON, and pressable when it is drawn off',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('.disabled(row == .off)', '.disabled(row == .on)')
  },
  {
    id: 'e21',
    rule: 'e',
    what: "a device spelling of Face ID's pinned purpose string, read on a phone in place of the one checked",
    file: () => INFO,
    edit: (src) => src.replace('<key>NSFaceIDUsageDescription</key>', '<key>NSFaceIDUsageDescription~iphone</key>\n\t<string>p317</string>\n\t<key>NSFaceIDUsageDescription</key>')
  },
  // (ad) the list that only shrinks, and nothing sent after the app left.
  {
    id: 'ad1',
    rule: 'ad',
    what: "the runner's targets made a var",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/(final class EndRunner \{[\s\S]*?)let targets: \[String\]/, '$1var targets: [String]')
  },
  {
    id: 'ad2',
    rule: 'ad',
    what: "the runner's targets grown after the confirm",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/(final class EndRunner \{[\s\S]*?)(\n[ \t]*func stop\(\) \{)/, '$1\n    func p317Grow(_ id: String) { targets.append(id) }$2')
  },
  {
    id: 'ad3',
    rule: 'ad',
    what: 'a second await in each turn of the run',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('report(id, .wrote(result))', 'report(id, .wrote(result))\n            await Task.yield()')
  },
  {
    id: 'ad4',
    rule: 'ad',
    what: 'stopRequested read only after the first write',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) =>
      src.replace(
        /([ \t]*)if stopRequested \{\n([ \t]*)report\(id, \.notRun\)\n[ \t]*continue\n[ \t]*\}\n([ \t]*report\(id, \.ending\)\n[ \t]*let result = await writer\.end\(id, batch: batch\)\n)/,
        '$3$1if stopRequested {\n$2report(id, .notRun)\n$2continue\n$1}\n'
      )
  },
  {
    id: 'ad5',
    rule: 'ad',
    what: 'stopRequested set back to false',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/(final class EndRunner \{[\s\S]*?)(\n[ \t]*func stop\(\) \{)/, '$1\n    func p317Resume() { stopRequested = false }$2')
  },
  {
    id: 'ad6',
    rule: 'ad',
    what: "a stop that leaves the runner's task running",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/(\n[ \t]*stopRequested = true)\n[ \t]*task\?\.cancel\(\)/, '$1')
  },
  {
    id: 'ad7',
    rule: 'ad',
    what: "the single End's runner never registered, so a trip to the background during Face ID cannot stop it",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace(/\n[ \t]*registry\?\.register\(runner\)\n/, '\n')
  },
  {
    id: 'ad8',
    rule: 'ad',
    what: "End these' runner registered only after the owner check answered",
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace(/\n[ \t]*setup\.registry\.register\(runner\)\n/, '\n').replace('            case .confirmed:\n', '            case .confirmed:\n                registry.register(runner)\n')
  },
  {
    id: 'ad9',
    rule: 'ad',
    what: 'wentAway that stops no runner',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/\n[ \t]*for runner in liveRunners \{\n[ \t]*runner\.stopRequested = true\n[ \t]*runner\.task\?\.cancel\(\)\n[ \t]*\}\n/, '\n')
  },
  {
    id: 'ad10',
    rule: 'ad',
    what: "wentAway that sets stopRequested and leaves each runner's task, so a handshake it resumes could send",
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/(\n[ \t]*runner\.stopRequested = true)\n[ \t]*runner\.task\?\.cancel\(\)/, '$1')
  },
  {
    id: 'ad12',
    rule: 'ad',
    what: 'the targets persisted',
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace('setup.registry.register(runner)', 'setup.registry.register(runner)\n        UserDefaults.standard.set(confirm.targets, forKey: "p317")')
  },
  // (t) widened: the writes present the identity, and the hostile write arms.
  {
    id: 't10',
    rule: 't',
    what: 'a write that presents no client identity',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('identity: door.identity, limits: limits, write: true', 'identity: nil, limits: limits, write: true')
  },
  {
    id: 't11',
    rule: 't',
    what: "a hostile door's write arm dropped",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n\s*'write-cut': \{[^\n]*\},?\n/, '\n')
  },
  {
    id: 't12',
    rule: 't',
    what: "a hostile write arm expecting a door sentence the door does not say",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/('write-malformed-empty': \{[^\n]*door: \[)'unreadable'(\])/, "$1'vanished'$2")
  },
  // (v) widened: End's line is always a sentence.
  {
    id: 'v6',
    rule: 'v',
    what: 'endSentence optional, so a write result could draw nothing',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('static func endSentence(for result: WriteResult) -> String {', 'static func endSentence(for result: WriteResult) -> String? {')
  },
  {
    id: 'v7',
    rule: 'v',
    what: 'a write result with no sentence of its own',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace(/(static func endSentence\(for result: WriteResult\) -> String \{[\s\S]*?)\n[ \t]*case \.noAnswer:\n[ \t]*return Copy\.endNoAnswer/, '$1')
  },
  {
    id: 'v8',
    rule: 'v',
    what: "End's line emptied when Face ID did not confirm",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('self?.line = Copy.endNotConfirmed', 'self?.line = ""')
  },
  // (k): End these' counts are .count and Copy's composers; an operator planted there is read.
  {
    id: 'k8',
    rule: 'k',
    what: "an unnamed count operator in End these",
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: append('func p317AblationCount(_ n: Int) -> Int { n + 1 }\n')
  },
  // -------------------------------------------------------------------------
  // PHASE 318: a reply from the phone, with no Face ID (build/p318/SPEC.md §6.3).
  // -------------------------------------------------------------------------
  // (ab) widened: three writes through the one path.
  {
    id: 'ab15',
    rule: 'ab',
    what: 'a press body built outside signedPost',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: append('func p318AblationBody() -> ChooseBody { ChooseBody(mark: "", marker: "", question: "", session: "", write: "") }\n')
  },
  {
    id: 'ab16',
    rule: 'ab',
    what: 'a sixth key in the press body',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/(struct ChooseBody: Encodable[^{]*\{\n)/, '$1    let face: Bool\n')
  },
  {
    id: 'ab17',
    rule: 'ab',
    what: 'a message posted twice by its one caller',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('        await signedPost(route: .say(session: sessionId, text: text), door: door, limits: limits, write: write)', '        _ = await signedPost(route: .say(session: sessionId, text: text), door: door, limits: limits, write: write)\n        return await signedPost(route: .say(session: sessionId, text: text), door: door, limits: limits, write: write)')
  },
  // (ae) the reply writes.
  {
    id: 'ae1',
    rule: 'ae',
    what: "the writer's say called a second time, outside the runner",
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(\n)(\s*)(let runner = ReplyRunner\(verb: \.say\()/, (m, nl, sp, rest) => `${nl}${sp}Task { _ = await writer.say(sessionId, text: text, write: nil) }${nl}${sp}${rest}`)
  },
  {
    id: 'ae2',
    rule: 'ae',
    what: "the writer's choose called outside the runner",
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(\n)(\s*)(phase = \.pressing\(marker\)\n)/, (m, nl, sp, rest) => `${nl}${sp}Task { _ = await writer.choose(sessionId, question: question, mark: mark, marker: marker) }${nl}${sp}${rest}`)
  },
  {
    id: 'ae3',
    rule: 'ae',
    what: 'his words trimmed before they are sent',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/let words = text\n/, 'let words = text.trimmingCharacters(in: .whitespacesAndNewlines)\n')
  },
  {
    id: 'ae4',
    rule: 'ae',
    what: 'smart dashes left on in the message box',
    file: () => `${APP}/Screens/MessageStrip.swift`,
    edit: (src) => src.replace(/\n[ \t]*view\.smartDashesType = \.no\n/, '\n')
  },
  {
    id: 'ae5',
    rule: 'ae',
    what: 'Send not off while a write runs',
    file: () => `${APP}/Screens/MessageStrip.swift`,
    edit: (src) => src.replace('.disabled(model.text.isEmpty || model.phase != .idle)', '.disabled(model.text.isEmpty)')
  },
  {
    id: 'ae6',
    rule: 'ae',
    what: 'the command Yes runs cut to two lines',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('Words(command, .body, Tokens.textPrimary, lines: nil)', 'Words(command, .body, Tokens.textPrimary, lines: 2)')
  },
  {
    id: 'ae7',
    rule: 'ae',
    what: "an option's text cut to one line",
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('Words(option.text, .body, ink, lines: nil)', 'Words(option.text, .body, ink, lines: 1)')
  },
  // (af) no owner check on a reply ("Only for End").
  {
    id: 'af1',
    rule: 'af',
    what: 'a press that asks Face ID first',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(\n)(\s*)(phase = \.pressing\(marker\)\n)/, (m, nl, sp, rest) => `${nl}${sp}Task { _ = await DeviceOwnerCheck().confirm(reason: Copy.send) }${nl}${sp}${rest}`)
  },
  {
    id: 'af2',
    rule: 'af',
    what: 'LocalAuthentication in the message strip',
    file: () => `${APP}/Screens/MessageStrip.swift`,
    edit: (src) => src.replace('import SwiftUI\n', 'import LocalAuthentication\nimport SwiftUI\n')
  },
  {
    id: 'af3',
    rule: 'af',
    what: 'the owner check asked by the choice press',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace(/(\n)(\s*)(reply\.press\(option\.marker, offer: offer, reread: reread\))/, (m, nl, sp, rest) => `${nl}${sp}Task { _ = await ownerCheck.confirm(reason: Copy.send) }${nl}${sp}${rest}`)
  },
  // (ag) a reply is sent once or not at all.
  {
    id: 'ag1',
    rule: 'ag',
    what: 'a message runner registered after its task starts',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(write: reusing\?\.write\), writer: writer\)\n)\s*registry\?\.registerReply\(runner\)\n([\s\S]*?)(\n[ \t]*runner\.task = task\n)/, '$1$2$3        registry?.registerReply(runner)\n')
  },
  {
    id: 'ag2',
    rule: 'ag',
    what: 'wentAway that stops no reply',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/\n[ \t]*for runner in liveReplies \{\n[ \t]*runner\.stop\(\)\n[ \t]*\}\n/, '\n')
  },
  {
    id: 'ag3',
    rule: 'ag',
    what: 'a message persisted',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/let words = text\n/, 'let words = text\n        UserDefaults.standard.set(words, forKey: "p318")\n')
  },
  {
    id: 'ag4',
    rule: 'ag',
    what: 'a send while one runs',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace('guard phase == .idle, !text.isEmpty else { return }', 'guard !text.isEmpty else { return }')
  },
  {
    id: 'ag5',
    rule: 'ag',
    what: "the kept window past the Mac's ledger",
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(static let keptSayWindow: TimeInterval = )60/, '$1120')
  },
  {
    id: 'ag6',
    rule: 'ag',
    what: 'a say kept on any refusal, not only busy on a kept id',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace('kept = answer.outcome == .busy ? reusing : nil', 'kept = reusing')
  },
  {
    id: 'ag7',
    rule: 'ag',
    what: "a say handed an id that is no kept say's",
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace('write: reusing?.write), writer: writer)', 'write: sessionId), writer: writer)')
  },
  {
    id: 'ag8',
    rule: 'ag',
    what: 'a press that sends an id of its own',
    file: () => `${APP}/Door/DoorClient.swift`,
    // Re-pointed by Phase 348's integrator: Phase 346 made the press read
    // signedPost's end through asWrite(verb:), so the old anchor found nothing.
    edit: (src) => src.replace('        return await signedPost(route: route, door: door, limits: limits, write: nil).asWrite(verb: route.verb).result', '        return await signedPost(route: route, door: door, limits: limits, write: question).asWrite(verb: route.verb).result')
  },
  {
    id: 'ag9',
    rule: 'ag',
    what: 'the kept words held as a String, which calls é and e with a combining acute equal',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace(/(struct KeptSay[^{]*\{[\s\S]*?)let bytes: \[UInt8\]/, '$1let bytes: String')
  },
  // (t) widened: the hostile reply arms.
  {
    id: 't13',
    rule: 't',
    what: "a hostile door's reply arm dropped",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n\s*'reply-cut': \{[^\n]*\},?\n/, '\n')
  },
  {
    id: 't14',
    rule: 't',
    what: 'a hostile reply arm that lets a press POST twice',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/('reply-404': \{[^\n]*posts: )1/, '$12')
  },
  // (v) widened: a reply's line is always a sentence.
  {
    id: 'v9',
    rule: 'v',
    what: 'replySentence optional, so a reply could draw nothing',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('static func replySentence(for result: WriteResult) -> String {', 'static func replySentence(for result: WriteResult) -> String? {')
  },
  {
    id: 'v10',
    rule: 'v',
    what: 'a reply result with no sentence of its own',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace(/(static func replySentence\(for result: WriteResult\) -> String \{[\s\S]*?)\n[ \t]*case \.notTaken:\n[ \t]*return Copy\.replyNotTaken/, '$1')
  },
  {
    id: 'v11',
    rule: 'v',
    what: 'the message line emptied after a message landed',
    file: () => `${APP}/Screens/Reply.swift`,
    edit: (src) => src.replace('sayLine = Copy.replySent', 'sayLine = ""')
  },
  // ---- PHASE 316.7 (build/p3167/SPEC.md §8.4): one arm per clause of (aa),
  // and one more for each clause with a second half.
  // (aa1) nothing ordered or dropped on the phone.
  {
    id: 'aa1',
    rule: 'aa',
    what: 'a .sorted on the Sessions tab',
    file: () => SESSIONS_SCREEN,
    edit: append('func p3167Sorted(_ rows: [PocketSessionsRow]) -> [PocketSessionsRow] { rows.sorted { $0.name < $1.name } }\n')
  },
  // (aa2) UserDefaults in SessionsChoices.swift alone, three keys, closed words.
  {
    id: 'aa2',
    rule: 'aa',
    what: 'UserDefaults named in SessionsScreen.swift',
    file: () => SESSIONS_SCREEN,
    edit: append('func p3167Kept() -> UserDefaults { .standard }\n')
  },
  {
    id: 'aa2b',
    rule: 'aa',
    what: 'a fourth key',
    file: () => SESSIONS_CHOICES,
    edit: (src) => afterLastLine(/\bdefaults\s*\.\s*set\s*\(/, (indent) => `${indent}defaults.set(SessionsShow.all.rawValue, forKey: "tortie.sessions.agent")`)(src)
  },
  {
    id: 'aa2c',
    rule: 'aa',
    what: 'a string the door answered stored beside the three words',
    file: () => SESSIONS_CHOICES,
    edit: (src) => src.replace(/\n([ \t]*)func save\(/, '\n$1func p3167Keep(_ answer: PocketSessionsAnswer) { defaults.set(answer.rows.first?.name, forKey: Self.showKey) }\n$1func save(')
  },
  // (aa3) no free text, no other storage.
  {
    id: 'aa3',
    rule: 'aa',
    what: 'a TextField on the Sessions tab',
    file: () => SESSIONS_SCREEN,
    edit: append('struct P3167Search: View {\n    @State private var text = ""\n    var body: some View { TextField(Copy.sessions, text: $text) }\n}\n')
  },
  // (aa4) one target, five parameters in order, every value through queryValue.
  {
    id: 'aa4',
    rule: 'aa',
    what: "the target's parameters swapped, sort first and show third",
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => {
      // Inside sessionsTarget's body alone, never its doc comment.
      const at = /\bfunc\s+sessionsTarget\s*\(/.exec(src);
      const open = at === null ? -1 : src.indexOf('{', at.index);
      const close = open === -1 ? -1 : closeOf(src, open);
      if (close === -1) return src;
      const body = src.slice(open, close + 1);
      if (!body.includes('/v1/sessions?show=') || !body.includes('&sort=')) return src;
      const swapped = body.replace('/v1/sessions?show=', '/v1/sessions?p3167=').replace('&sort=', '&show=').replace('/v1/sessions?p3167=', '/v1/sessions?sort=');
      return `${src.slice(0, open)}${swapped}${src.slice(close + 1)}`;
    }
  },
  {
    id: 'aa4b',
    rule: 'aa',
    what: 'the agent written into the target bare, not through queryValue',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace(/agent=\\\((?:(?:Self|DoorClient)\.)?queryValue\(([^()]*)\)\)/, 'agent=\\($1)')
  },
  // (aa5) the UserDefaults reason.
  {
    id: 'aa5',
    rule: 'aa',
    what: 'the UserDefaults reason CA92.2',
    file: appManifest,
    edit: (src) => src.replace('<string>CA92.1</string>', '<string>CA92.2</string>')
  },
  // (aa6) nothing but a row's tap while End these takes taps.
  {
    id: 'aa6',
    rule: 'aa',
    what: "the menu's .disabled( taken out",
    file: () => SESSIONS_SCREEN,
    edit: dropFromChain(/\.accessibilityIdentifier\(\s*ID\.listMenu\s*\)/, 'disabled')
  },
  {
    // The fix round (2026-10-03): the header as first built, a view taking
    // taps by .onTapGesture, read as an enabled button while End these took
    // taps, its .disabled( notwithstanding.
    id: 'aa6b',
    rule: 'aa',
    what: 'a project header taking taps by .onTapGesture, not a Button',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace(/Button\(action:\s*tapped\)\s*\{\s*Color\.clear\s*\.contentShape\(Rectangle\(\)\)\s*\}\s*\.buttonStyle\(\.plain\)/, 'Color.clear\n                    .contentShape(Rectangle())\n                    .onTapGesture(perform: tapped)')
  },
  {
    // The fix round's own first try: the header wrapped in a Button made a
    // container, which read enabled to XCUITest on iOS 26.3 all the same.
    id: 'aa6c',
    rule: 'aa',
    what: "a project header's Button made a container by .accessibilityElement(children: .contain)",
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace(/(\.disabled\(batch\?\.takesTaps \?\? false\))(\s*\.accessibilityLabel\(Text\(verbatim:\s*group\.label\)\))/, '$1\n                .accessibilityElement(children: .contain)$2')
  },
  // (aa7) .olderMac set once, after the list answered, under its .loaded state.
  {
    id: 'aa7',
    rule: 'aa',
    what: '.olderMac set before the list answered (its await taken out)',
    file: () => SESSIONS_SCREEN,
    edit: olderMacUnawaited
  },
  // (aa8) the hold.
  {
    id: 'aa8',
    rule: 'aa',
    what: "load()'s batchHeld check taken out, so a pull replaces the drawing under End these",
    file: () => SESSIONS_SCREEN,
    edit: dropHold
  },
  {
    id: 'aa8b',
    rule: 'aa',
    what: 'Done no longer clearing batchHeld before it reads',
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace(/\n[ \t]*(?:self\.)?list\.batchHeld\s*=\s*false[ \t]*(?=\n)/, '')
  },
  {
    id: 'aa8c',
    rule: 'aa',
    what: "nothing setting batchHeld from End these' phase",
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace(/\b(?:self\.)?list\.batchHeld\s*=\s*([^\n;}]*\bphase\b[^\n;}]*)/, '_ = $1')
  },
  // (aa9) one stored Task, cancelled before another.
  {
    id: 'aa9',
    rule: 'aa',
    what: "the stored read's .cancel() taken out",
    file: () => SESSIONS_SCREEN,
    edit: dropCancel
  },
  // (aa10) one End these attachment over both faces; the tab draws SessionsTab.
  {
    id: 'aa10',
    rule: 'aa',
    what: 'a second .endBatch( on SessionsScreen',
    file: () => SESSIONS_SCREEN,
    edit: (src) => {
      const at = src.indexOf('struct SessionsScreen');
      const refresh = at === -1 ? null : /\n([ \t]*)\.refreshable\b/.exec(src.slice(at));
      if (refresh === null) return src;
      const k = at + refresh.index;
      return `${src.slice(0, k)}\n${refresh[1]}.endBatch(nil, list: model)${src.slice(k)}`;
    }
  },
  {
    id: 'aa10b',
    rule: 'aa',
    what: 'the Sessions tab building a ListScreen of its own',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/\bSessionsTab\s*\(/, 'ListScreen(')
  },
  // -------------------------------------------------------------------------
  // PHASE 337, the Screen (build/p337/SPEC.md §6.4): (ah) to (ap), and the
  // widened halves of (a), (ab), (ac), (e), (k), (p), (t) and (v).
  // -------------------------------------------------------------------------
  {
    id: 'ah1',
    rule: 'ah',
    what: 'the screen target asks for a width',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('        if let since { target += "&since=\\(queryValue(since))" }', '        if let since { target += "&since=\\(queryValue(since))" }\n        target += "&cols=120"')
  },
  {
    id: 'ah2',
    rule: 'ah',
    what: 'the keys body carries a size',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct KeysBody: Encodable, Sendable {\n    let dialog: String?', 'struct KeysBody: Encodable, Sendable {\n    let rows: Int\n    let dialog: String?')
  },
  {
    id: 'ah3',
    rule: 'ah',
    what: "the Screen's door read takes a size",
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('func read(since: String?) async throws -> PocketScreenAnswer', 'func read(since: String?, cols: Int) async throws -> PocketScreenAnswer')
  },
  {
    id: 'ai1',
    rule: 'ai',
    what: 'a second keys write started while one is in flight',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('guard !stopped, inFlight == nil, gapWait == nil,', 'guard !stopped, gapWait == nil,')
  },
  {
    id: 'ai2',
    rule: 'ai',
    what: 'the keys paced at 50 ms',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('static let minGap: Duration = .milliseconds(100)', 'static let minGap: Duration = .milliseconds(50)')
  },
  {
    id: 'ai3',
    rule: 'ai',
    what: 'a 65th item allowed in a write',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('static let mostItems = 64', 'static let mostItems = 65')
  },
  {
    id: 'ai4',
    rule: 'ai',
    what: 'a named key batched with what follows it',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('if first.standsAlone {', 'if first.standsAlone && pending.count == 1 {')
  },
  {
    id: 'ai5',
    rule: 'ai',
    what: 'the lock inside a question read off a clock',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('case .done?: drawn.turn == lastTurn', 'case .done?: Date() < Date.distantFuture')
  },
  {
    id: 'ai6',
    rule: 'ai',
    what: 'the app leaving stops no key sender',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace(/\n[ \t]*for sender in liveKeys \{\n[ \t]*sender\.stop\(\)\n[ \t]*\}/, '')
  },
  {
    id: 'ai7',
    rule: 'ai',
    what: 'a key name past the contract\'s 37, Meta-x, the Mac never takes',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('    case controlZ = "C-z"', '    case controlZ = "C-z"\n    case metaX = "M-x"')
  },
  {
    id: 'ai8',
    rule: 'ai',
    what: 'the C1 controls let through a text item',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('scalar.value <= 0x1f || (scalar.value >= 0x7f && scalar.value <= 0x9f)', 'scalar.value <= 0x1f || scalar.value == 0x7f')
  },
  {
    id: 'aj1',
    rule: 'aj',
    what: 'autocorrection on in the hidden field',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('autocorrectionType = .no', 'autocorrectionType = .yes')
  },
  {
    id: 'aj2',
    rule: 'aj',
    what: 'smart dashes left at their default',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('smartDashesType = .no', 'smartDashesType = .default')
  },
  {
    id: 'aj3',
    rule: 'aj',
    what: 'a drop taken into the field',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('textDropDelegate = ScreenDropRefusal.shared', '_ = ScreenDropRefusal.shared')
  },
  {
    id: 'aj4',
    rule: 'aj',
    what: 'Paste and Go offered',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace(/\n[ \t]*#selector\(UIResponderStandardEditActions\.pasteAndGo\(_:\)\),/, '')
  },
  {
    id: 'aj5',
    rule: 'aj',
    what: 'an IME composition sent while it is marked',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('guard !marked, !dictating else { return Change() }', 'guard !dictating else { return Change() }')
  },
  {
    id: 'aj6',
    rule: 'aj',
    what: 'a pasted block of lines typed line by line',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('if Self.holdsLineBreak(text) {\n            return Change()', 'if text.contains(Self.carriageReturn) {\n            return Change()')
  },
  {
    // THE FIX ROUND OF 2026-10-06: the shape that shipped, a line break asked
    // for Character by Character, which "\r\n" (one Character) walks past.
    id: 'aj6b',
    rule: 'aj',
    what: 'a Windows line break missed by a Character search',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('text.unicodeScalars.contains { lineBreakScalars.contains($0) }', 'text.contains(lineFeed) || text.contains(carriageReturn)')
  },
  {
    id: 'aj6c',
    rule: 'aj',
    what: 'the carriage return left out of the line breaks',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('Set(lineFeed.unicodeScalars).union(carriageReturn.unicodeScalars)', 'Set(lineFeed.unicodeScalars)')
  },
  {
    id: 'aj6d',
    rule: 'aj',
    what: 'a field holding a line break read as text',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('if Self.holdsLineBreak(text) {\n            reset()', 'if text == Self.lineFeed {\n            reset()')
  },
  {
    id: 'aj7',
    rule: 'aj',
    what: 'the field left with inline predictions on',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        inlinePredictionType = .no\n', '')
  },
  {
    id: 'aj8',
    rule: 'aj',
    what: 'Writing Tools allowed to rewrite the field',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('writingToolsBehavior = .none', 'writingToolsBehavior = .complete')
  },
  {
    id: 'aj9',
    rule: 'aj',
    what: 'the field given its default paste configuration',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        pasteConfiguration = nil\n', '')
  },
  {
    id: 'aj10',
    rule: 'aj',
    what: "dictation's partial text sent while it runs",
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('guard !marked, !dictating else { return Change() }', 'guard !marked else { return Change() }')
  },
  {
    id: 'aj11',
    rule: 'aj',
    what: 'a carriage return made Enter outside replacing',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('guard !marked, !dictating else { return Change() }', 'guard !marked, !dictating else { return Change() }\n        if text == Self.carriageReturn { return Change(items: [.key(.enter)], clear: true) }')
  },
  {
    id: 'aj12',
    rule: 'aj',
    what: 'Backspace on an empty field sends nothing',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('let change = state.backspace(marked: markedTextRange != nil)', 'let change = state.changed(to: text ?? "", marked: markedTextRange != nil, dictating: dictating)')
  },
  {
    id: 'aj13',
    rule: 'aj',
    what: "the keyboard taken inside SwiftUI's update again, which froze the app over the question's tray (Phase 337.1's fix round)",
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        let coordinator = context.coordinator\n        DispatchQueue.main.async { [weak field] in\n            guard let field else { return }\n            coordinator.settle(field)\n        }\n', '        context.coordinator.settle(field)\n        field.becomeFirstResponder()\n')
  },
  {
    id: 'ak1',
    rule: 'ak',
    what: 'a kept line fresh for 6 s, past the door’s own 5',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('static let freshFor: TimeInterval = 4', 'static let freshFor: TimeInterval = 6')
  },
  {
    id: 'ak2',
    rule: 'ak',
    what: 'a kept line reused however long it sat',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('return Date().timeIntervalSince(since) < Self.freshFor', 'return since <= Date()')
  },
  {
    id: 'ak3',
    rule: 'ak',
    what: 'an idle line never closed by the phone',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('queue.asyncAfter(deadline: .now() + Double(Self.freshFor), execute: timer)', '_ = timer')
  },
  {
    id: 'ak4',
    rule: 'ak',
    what: 'a stray answer kept for the next request',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('guard let exchange = self.current else {', 'guard let exchange = self.current ?? Optional<DoorExchange>.none else {')
  },
  {
    id: 'ak5',
    rule: 'ak',
    what: 'an answer saying Connection: close kept',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('whole: !reader.closes)', 'whole: true)')
  },
  {
    id: 'ak6',
    rule: 'ak',
    what: 'a read asked again after any failure, not only a reused line closed before an answer',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('guard line != nil, first.reused, case .failure(let failure) = first.result,', 'guard line != nil, case .failure(let failure) = first.result,')
  },
  {
    id: 'ak7',
    rule: 'ak',
    what: 'every exchange asks to keep its connection',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('keepAlive: Bool = false', 'keepAlive: Bool = true')
  },
  {
    id: 'al1',
    rule: 'al',
    what: 'Copy reads the pasteboard back',
    file: () => `${APP}/Screens/ScreenSelection.swift`,
    edit: (src) => src.replace('UIPasteboard.general.string = text', 'UIPasteboard.general.string = text\n        _ = UIPasteboard.general.hasStrings')
  },
  {
    id: 'al2',
    rule: 'al',
    what: 'the pasteboard named in another Screen file',
    file: () => `${APP}/Screens/ScreenGrid.swift`,
    edit: (src) => `${src}\nfunc p337Peek() -> Bool { UIPasteboard.general.hasStrings }\n`
  },
  {
    id: 'p20',
    rule: 'p',
    what: "Copy's write to the pasteboard moved out of ScreenSelection.swift",
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => `${src}\nfunc p337Copy(_ text: String) {\n    UIPasteboard.general.string = text\n}\n`
  },
  {
    id: 'p21',
    rule: 'p',
    what: 'a read of the pasteboard beside Copy, in ScreenSelection.swift itself',
    file: () => `${APP}/Screens/ScreenSelection.swift`,
    edit: (src) => `${src}\nfunc p337Peek() -> String {\n    let peeked = UIPasteboard.general.string ?? ""\n    return peeked\n}\n`
  },
  {
    id: 'am1',
    rule: 'am',
    what: 'a second constructor of a colour the door names',
    file: () => `${APP}/Screens/ScreenGrid.swift`,
    edit: (src) => `${src}\nenum P337Colours {\n    static func drawn(_ rgb: String) -> Color { Tokens.bgCanvas }\n}\n`
  },
  {
    id: 'am2',
    rule: 'am',
    what: "a ScreenColor made without the seven-character reader",
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('private init(channels: SIMD3<UInt8>) {', 'init(channels: SIMD3<UInt8>) {')
  },
  {
    id: 'a20',
    rule: 'a',
    what: 'the Screen’s page token taken out of Tokens.swift',
    file: () => `${APP}/Style/Tokens.swift`,
    edit: (src) => src.replace(/\bcase bgCanvas\b/, 'case bgCanvasGone')
  },
  {
    id: 'an1',
    rule: 'an',
    what: 'upside down allowed',
    file: () => INFO,
    edit: (src) => src.replace('<string>UIInterfaceOrientationLandscapeRight</string>', '<string>UIInterfaceOrientationLandscapeRight</string>\n\t\t<string>UIInterfaceOrientationPortraitUpsideDown</string>')
  },
  {
    id: 'an2',
    rule: 'an',
    what: 'landscape opened from outside the Screen',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => `${src}\n@MainActor func p337Rotate() { OrientationGate.screenOnTop = true }\n`
  },
  {
    id: 'an3',
    rule: 'an',
    what: 'the Screen leaving landscape on behind it',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('OrientationGate.screenOnTop = false', 'OrientationGate.screenOnTop = true')
  },
  {
    id: 'e20',
    rule: 'e',
    what: 'an iPhone spelling of the orientation list',
    file: () => INFO,
    edit: (src) => src.replace('\t<key>UIUserInterfaceStyle</key>', '\t<key>UISupportedInterfaceOrientations~iphone</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>\n\t<key>UIUserInterfaceStyle</key>')
  },
  {
    id: 'ao1',
    rule: 'ao',
    what: 'the cover drawn only in the background, not while inactive',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('phase != .active', 'phase == .background')
  },
  {
    id: 'ao2',
    rule: 'ao',
    what: 'the cover carries words',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('.fill(Tokens.bgCanvas)', '.fill(Tokens.bgCanvas)\n            .overlay(Text(Copy.screen))')
  },
  {
    id: 'ap1',
    rule: 'ap',
    what: 'a box character transcribed as a literal',
    file: () => `${APP}/Screens/ScreenGlyphs.swift`,
    edit: (src) => `${src}\nlet p337Dashed = "${String.fromCodePoint(0x254c)}"\n`
  },
  {
    id: 'ap2',
    rule: 'ap',
    what: 'a fallback glyph scaled up to its box',
    file: () => `${APP}/Screens/ScreenRows.swift`,
    edit: (src) => src.replace('return min(1, CGFloat(box) / measured)', 'return CGFloat(box) / measured')
  },
  {
    id: 'ap3',
    rule: 'ap',
    what: 'the shapes no longer read from the Unicode names',
    file: () => `${APP}/Screens/ScreenGlyphs.swift`,
    edit: (src) => src.replace(/\.properties\.name\b/g, '.properties.nameAlias')
  },
  // (aq), REWRITTEN BY PHASE 337.1 (build/p3371/SPEC.md §6.4): the Terminal's
  // scroll view is UIKit's, never centres, and moves its offset by a delta.
  // The fix round's four SwiftUI arms left with the view they planted into.
  {
    id: 'aq1',
    rule: 'aq',
    what: 'a SwiftUI ScrollView put back in a Screen file',
    file: () => `${APP}/Screens/ScreenGrid.swift`,
    edit: append('struct P3371Back: View {\n    var body: some View { ScrollView([.horizontal, .vertical]) { EmptyView() } }\n}\n')
  },
  {
    id: 'aq2',
    rule: 'aq',
    what: "the scroll view's inset adjustment left on, so UIKit moves the rows with the keyboard",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('contentInsetAdjustmentBehavior = .never', 'contentInsetAdjustmentBehavior = .automatic')
  },
  {
    id: 'aq3',
    rule: 'aq',
    what: 'the single tap no longer waiting for the double',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        single.require(toFail: double)\n', '')
  },
  {
    id: 'aq4',
    rule: 'aq',
    what: 'the hosting view taking touches',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('host.view.isUserInteractionEnabled = false', 'host.view.isUserInteractionEnabled = true')
  },
  {
    id: 'aq5',
    rule: 'aq',
    what: 'the offset delta applied outside layoutSubviews, while scrolling',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        pinned = contentOffset.y >= CGFloat(maxOffsetY) - 0.5\n', '        pinned = contentOffset.y >= CGFloat(maxOffsetY) - 0.5\n        apply(above: CGPoint(x: 0, y: 0))\n')
  },
  {
    id: 'aq6',
    rule: 'aq',
    what: 'the delta set as the offset instead of added to the current one',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('contentOffset = CGPoint(x: CGFloat(contentOffset.x) + delta.x, y: CGFloat(contentOffset.y) + delta.y)', 'contentOffset = delta')
  },
  {
    id: 'aq7',
    rule: 'aq',
    what: "D25's pad removed, so a page landing above moves the live rows (§Attack B5)",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('height: CGFloat(CGFloat(rows) * now.height) + pad)', 'height: CGFloat(CGFloat(rows) * now.height))')
  },
  {
    id: 'aq8',
    rule: 'aq',
    what: "a long press's point read in the view rather than the content",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('press.location(in: contentView)', 'press.location(in: self)')
  },
  {
    id: 'aq9',
    rule: 'aq',
    what: 'a fourth writer of the offset, when a fling settles',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('    func scrollViewDidEndDecelerating(_ scrollView: UIScrollView) {\n        drawWindow(force: true)\n        settled()\n', '    func scrollViewDidEndDecelerating(_ scrollView: UIScrollView) {\n        drawWindow(force: true)\n        setContentOffset(contentOffset, animated: false)\n        settled()\n')
  },
  {
    id: 'aq10',
    rule: 'aq',
    what: 'a GeometryReader framing the rows again',
    file: () => `${APP}/Screens/ScreenGrid.swift`,
    edit: append('struct P3371Geometry: View {\n    var body: some View { GeometryReader { _ in EmptyView() } }\n}\n')
  },
  // (ar) THE KEYBOARD NEVER MOVES THE TERMINAL'S FRAME (D24, §Attack B4).
  {
    id: 'ar1',
    rule: 'ar',
    what: "the first draft's shape: the opt-out on the representable alone, with the line and the tray below it",
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) =>
      src
        .replace('        .ignoresSafeArea(.keyboard, edges: .bottom)\n', '')
        .replace('                content\n                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)\n', '                content\n                    .ignoresSafeArea(.keyboard, edges: .bottom)\n                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)\n')
  },
  {
    id: 'ar2',
    rule: 'ar',
    what: "the indicators' inset written outside keyboardOverlap(_:)",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        super.layoutSubviews()\n', '        super.layoutSubviews()\n        verticalScrollIndicatorInsets.bottom = overlap\n')
  },
  {
    id: 'ar3',
    rule: 'ar',
    what: 'the line and the back-to-live button no longer padded by the overlap',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('.padding(.bottom, overlap)', '.padding(.bottom, 0)')
  },
  {
    id: 'ar4',
    rule: 'ar',
    what: "the keyboard's frame taken in the screen's coordinates, not converted into the view",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('let mine = convert(end, from: screen.coordinateSpace)', 'let mine = end')
  },
  {
    id: 'ar5',
    rule: 'ar',
    what: 'the overlap never published to the page',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        actions?.overlap(covered)\n', '')
  },
  {
    id: 'ar6',
    rule: 'ar',
    what: 'a second opt-out inside the page, on the tray',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('                    tray\n', '                    tray.ignoresSafeArea(.keyboard)\n')
  },
  {
    id: 'ar7',
    rule: 'ar',
    what: "the overlap never measured again when the view grows under the keyboard (the tray hiding), so the line sits behind it (Phase 337.1's fix round)",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        super.layoutSubviews()\n        remeasureKeyboard()\n', '        super.layoutSubviews()\n')
  },
  {
    id: 'aq11',
    rule: 'aq',
    what: "every row of the window an element again, ~300 where 337 had 40, which quarantined and crashed the app under test on iOS 18.3 (Phase 337.1's fix round)",
    file: () => `${APP}/Screens/ScreenGrid.swift`,
    edit: (src) => src.replace('.accessibilityIdentifier(item.spoken ? item.live.map(ID.screenRow) ?? ID.screenHistoryRow(item.id) : "")', '.accessibilityIdentifier(item.live.map(ID.screenRow) ?? ID.screenHistoryRow(item.id))')
  },
  // (as) THE SCROLLBACK CLIENT (D7, D13, D25 to D28, D31).
  {
    id: 'as1',
    rule: 'as',
    what: 'cols in the scrollback target',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('&wrap=\\(wrap)', '&cols=\\(wrap)')
  },
  {
    id: 'as2',
    rule: 'as',
    what: "the overlap check removed from a page's join",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    // Re-pointed by Phase 337.3: the refusal is refuse(Copy.scrollbackMoved) now.
    edit: (src) => src.replace('        guard overlapAgrees(rows, ask: ask, askedEnd: asked) else {\n            refuse(Copy.scrollbackMoved)\n            return .moved\n        }\n', '')
  },
  {
    id: 'as3',
    rule: 'as',
    what: "the space check removed, so another pane's page joins (§Attack B8)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('page.pageWrap == wrap, page.space == space,', 'page.pageWrap == wrap,')
  },
  {
    id: 'as4',
    rule: 'as',
    what: 'two pages in flight',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    // Re-pointed by Phase 337.3: pump()'s guard reads inFlight alone before the ask.
    edit: (src) => src.replace('        guard !stopped, inFlight == nil,\n              let ask = layout.want(', '        guard !stopped,\n              let ask = layout.want(')
  },
  {
    id: 'as5',
    rule: 'as',
    what: 'the pages paced at 0.1 s, under the Mac\'s own floor',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('static let minGap: Duration = .milliseconds(250)', 'static let minGap: Duration = .milliseconds(100)')
  },
  {
    id: 'as6',
    rule: 'as',
    what: 'a selection point named by its place in the layout, not its absolute index',
    file: () => `${APP}/Screens/ScreenSelection.swift`,
    edit: (src) => src.replace('static func hit(_ point: CGPoint, cell: ScreenCell, columns: Int, first: Int, rows: Int)', 'static func hit(_ point: CGPoint, cell: ScreenCell, columns: Int, top: Int, rows: Int)').replace('let row = DoorNumber.sum(first, place)', 'let row = DoorNumber.sum(top, place)')
  },
  {
    id: 'as7',
    rule: 'as',
    what: 'Copy drawn over rows not yet fetched (§Attack B11)',
    file: () => `${APP}/Screens/Screen.swift`,
    // Re-pointed by Phase 337.5: the selection is an optional range now, so
    // copyDrawn's whole body becomes "a selection is held".
    edit: inBody(/var\s+copyDrawn\s*:\s*Bool\s*\{/, () => '{\n        selection != nil\n    }')
  },
  {
    id: 'as8',
    rule: 'as',
    what: '5,000 rows held',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('static let mostHeld = 3_000', 'static let mostHeld = 5_000')
  },
  {
    id: 'as9',
    rule: 'as',
    what: 'a key sent that no longer returns the Terminal to its live rows',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('onSend?()', '_ = 0')
  },
  {
    id: 'as10',
    rule: 'as',
    what: "a live picture that no longer raises depthSeen while scrolled (§Attack B13)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    // Re-pointed by Phase 337.3: picture( raises depthSeen before it carries
    // (again by the repair after the reboot, and again by its fix round of
    // 2026-10-08, whose following branch keeps holes and counts the picture
    // before scrolled's carry).
    edit: (src) => src.replace('        depthSeen = offer.depth\n        if mode == .following {\n', '        if mode == .following {\n')
  },
  {
    id: 'as11',
    rule: 'as',
    what: 'the reserved top moved outside reserve(',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    // Re-pointed by Phase 337.3: follow() keeps or drops; the plant moves top there.
    edit: (src) => src.replace('        guard mode == .scrolled else { return 0 }\n        mode = .following\n', '        guard mode == .scrolled else { return 0 }\n        mode = .following\n        top = live\n')
  },
  {
    id: 'as12',
    rule: 'as',
    what: "the Terminal's history persisted",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: append('let p3371Kept = UserDefaults.standard\n')
  },
  {
    id: 'as13',
    rule: 'as',
    what: "the history's model in a file outside the Screen* family, outside its walls (§Attack B15)",
    file: () => `${APP}/Screens/Scrollback.swift`,
    create: true,
    edit: () => 'import Foundation\n\nfinal class ScrollbackModel {}\n'
  },
  // (at) TERMINAL FIRST (D16 to D20, §Attack B6, B12).
  {
    id: 'at1',
    rule: 'at',
    what: 'Route.screen put back',
    file: () => `${APP}/App/TortieApp.swift`,
    // Phase 345: every Route case carries its Mac.
    edit: (src) => src.replace(/(\n([ \t]*)case catchUp\((?:mac: String, )?id: String, honestLine: String\?\)\n)/, '$1$2case screen(mac: String, id: String)\n')
  },
  {
    id: 'at2',
    rule: 'at',
    // Re-pointed by Phase 337.3 (at3): the trailing items are exactly TerminalMenu;
    // the plant puts the parent's End beside it in the bar.
    what: 'End put back beside the ⋯ in the bar',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) =>
      src.replace(
        '            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n',
        '            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n            EndTopItem(model: end, offer: drawing.end, confirm: drawing.endConfirm) { await session.load() }\n'
      )
  },
  {
    id: 'at3',
    rule: 'at',
    what: "the tray's presses on new identifiers, so Phase 318's press arms miss them (§Attack B6)",
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('ID.sessionChoicePress(', 'ID.terminalChoicePress(')
  },
  {
    id: 'at4',
    rule: 'at',
    what: 'the Terminal drawn for a reader with no screen door',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('screen && hasDoor ? .terminal : .catchUp', 'screen ? .terminal : .catchUp')
  },
  {
    id: 'at5',
    rule: 'at',
    what: 'the face decided again on a later answer, swapping the page under him',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('guard face == nil, case .loaded', 'guard case .loaded')
  },
  {
    id: 'at6',
    rule: 'at',
    // Re-pointed by Phase 337.3 (at3): CatchUpItem left with the icon and may
    // come back nowhere in the app; the plant declares it again, unused.
    what: 'CatchUpItem declared again in the app',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: append('struct CatchUpItem: ToolbarContent {\n    let open: () -> Void\n    var body: some ToolbarContent {\n        ToolbarItem(placement: .topBarTrailing) {\n            Button(action: open) { Image(systemName: "text.bubble") }\n        }\n    }\n}\n')
  },
  {
    id: 'at7',
    rule: 'at',
    what: "the session route's container no longer screen-session (§Attack B12)",
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('        .accessibilityElement(children: .contain)\n        .accessibilityIdentifier(ID.sessionScreen)\n', '        .accessibilityElement(children: .contain)\n        .accessibilityIdentifier(ID.screen)\n')
  },
  {
    id: 'at8',
    rule: 'at',
    what: "the route's second child taken out, so the face's container folds into the route's and screen-screen never reaches the tree (Phase 337.1's fix round)",
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('                .accessibilityIdentifier(ID.sessionRouteMark)\n', '')
  },
  // (au) THE RENAME (D21 to D23).
  {
    id: 'au1',
    rule: 'au',
    what: 'a Conversation word put back in Copy.swift',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace('    static let catchMeUp = "Catch Me Up"\n', '    static let catchMeUp = "Catch Me Up"\n    static let conversation = "Conversation"\n')
  },
  {
    id: 'au2',
    rule: 'au',
    what: 'Catch Me Up cased differently from the Mac\'s word',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace('    static let catchMeUp = "Catch Me Up"\n', '    static let catchMeUp = "Catch me up"\n')
  },
  {
    id: 'au3',
    rule: 'au',
    what: 'an accessibility identifier spelling conversation again',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: append('extension ID {\n    static let p3371Old = "conversation-turn"\n}\n')
  },
  // Phase 337.1's widenings of earlier rules.
  {
    id: 'ak8',
    rule: 'ak',
    what: 'the side line left open when the Terminal goes away',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('        side.close()\n', '')
  },
  {
    id: 'ak9',
    rule: 'ak',
    what: "a page put on the side line around its gate, beside a status re-read",
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('return try await sideGate.run {', 'return try await withoutGate {')
  },
  {
    id: 'ah4',
    rule: 'ah',
    what: "the Screen door's page asking for a width",
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('func scrollback(from: Int, count: Int, depth: Int, wrap: Int, keep: ScrollbackKeep)', 'func scrollback(from: Int, count: Int, depth: Int, wrap: Int, keep: ScrollbackKeep, cols: Int)')
  },
  {
    id: 'ai9',
    rule: 'ai',
    what: 'a second minGap outside ScrollbackModel',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: append('enum P3371Pace {\n    static let minGap: Duration = .milliseconds(10)\n}\n')
  },
  {
    id: 'x20',
    rule: 'x',
    what: "the keyboard's userInfo read outside the Terminal's one keyboard function",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: append('func p3371Keyboard(_ note: Notification) -> Any? {\n    note.userInfo?[UIResponder.keyboardFrameEndUserInfoKey]\n}\n')
  },
  {
    id: 'v30',
    rule: 'v',
    what: "a refused page's sentence made optional",
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('static func scrollbackSentence(for failure: DoorFailure) -> String {', 'static func scrollbackSentence(for failure: DoorFailure) -> String? {')
  },
  {
    id: 't30',
    rule: 't',
    what: "a hostile scrollback arm dropped from the phone's attack",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace("'scrollback-404':", "'scrollback-410':")
  },
  {
    id: 'ab20',
    rule: 'ab',
    what: 'a keys body built outside signedPost',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => `${src}\nlet p337Body = KeysBody(dialog: nil, keys: [], session: "s", turn: "t", write: "w")\n`
  },
  {
    id: 'ab21',
    rule: 'ab',
    what: 'the keys body loses its dialog',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct KeysBody: Encodable, Sendable {\n    let dialog: String?\n', 'struct KeysBody: Encodable, Sendable {\n')
  },
  {
    id: 'ac20',
    rule: 'ac',
    what: 'End back in a bar at the bottom',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('ToolbarItem(placement: .topBarTrailing)', 'ToolbarItem(placement: .bottomBar)')
  },
  {
    id: 'ac21',
    rule: 'ac',
    what: 'the bottom End bar’s identifier brought back',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: (src) => src.replace('    static let sessionEnd = "session-end"', '    static let sessionEnd = "session-end"\n    static let sessionEndBar = "session-end-bar"')
  },
  {
    id: 'v20',
    rule: 'v',
    what: "the Screen's failure sentence optional",
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('static func screenSentence(for failure: DoorFailure) -> String {', 'static func screenSentence(for failure: DoorFailure) -> String? {')
  },
  {
    id: 'v21',
    rule: 'v',
    what: "a keys write's done drawn as an empty line",
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('guard answer.outcome != .done else { return Copy.replySent }', 'guard answer.outcome != .done else { return "" }')
  },
  {
    id: 't20',
    rule: 't',
    what: "the hostile door's stray-answer arm dropped",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n[ \t]*'screen-stray-answer': \{[^\n]*\},/, '')
  },
  {
    id: 't21',
    rule: 't',
    what: "a hostile keys arm that counts no POST",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace("'keys-404': { what: 'a 404 with no body to a keys write', ends: 'sentence', screen: true, keys: true, posts: 1,", "'keys-404': { what: 'a 404 with no body to a keys write', ends: 'sentence', screen: true, keys: true,")
  },
  {
    id: 'k20',
    rule: 'k',
    what: "a keys write's bytes summed with a trapping +",
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('let total = DoorNumber.sum(bytes, next.textBytes)', 'let total = Optional(bytes + next.textBytes)')
  },
  // PHASE 333.1, A STRANGER'S FIRST RUN (build/p3331/SPEC.md §6.3): (av) the
  // site's three addresses, the camera after Scan code, the Allow line and the
  // Tortie marker, and the three rules it widened, (s), (v) and (b).
  {
    id: 'av1',
    rule: 'av',
    what: 'a fourth tortie.sh page',
    file: () => LINKS,
    edit: allOf(['    case home, privacy, support\n', '    case home, privacy, support, blog\n'], ['        case .support: URL(string: "https://tortie.sh/support")\n', '        case .support: URL(string: "https://tortie.sh/support")\n        case .blog: URL(string: "https://tortie.sh/blog")\n'])
  },
  {
    id: 'av1b',
    rule: 'av',
    what: 'the privacy page over http://',
    file: () => LINKS,
    edit: (src) => src.replace('"https://tortie.sh/privacy"', '"http://tortie.sh/privacy"')
  },
  {
    id: 'av1c',
    rule: 'av',
    what: 'a query on the privacy page',
    file: () => LINKS,
    edit: (src) => src.replace('"https://tortie.sh/privacy"', '"https://tortie.sh/privacy?ref=app"')
  },
  {
    id: 'av1d',
    rule: 'av',
    what: 'a fragment on the support page',
    file: () => LINKS,
    edit: (src) => src.replace('"https://tortie.sh/support"', '"https://tortie.sh/support#top"')
  },
  {
    id: 'av1e',
    rule: 'av',
    what: 'a host that merely starts with tortie.sh',
    file: () => LINKS,
    edit: (src) => src.replace('"https://tortie.sh/privacy"', '"https://tortie.sh.example.com/privacy"')
  },
  {
    id: 'av1f',
    rule: 'av',
    what: 'an address forced with !',
    file: () => LINKS,
    edit: (src) => src.replace('        case .home: URL(string: "https://tortie.sh")\n', '        case .home: URL(string: "https://tortie.sh")!\n')
  },
  {
    id: 'av2',
    rule: 'av',
    what: 'a second https:// literal, in a screen',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: append('extension SessionScreen {\n    static let p3331Site = "https://tortie.sh/sessions"\n}\n')
  },
  {
    id: 'av3',
    rule: 'av',
    what: 'the opener taking a String rather than a SiteLink',
    file: () => LINKS,
    edit: allOf(['    func open(_ link: SiteLink)\n}', '    func open(_ link: String)\n}'], ['struct SiteOpener: SiteOpening {\n    func open(_ link: SiteLink) {\n        guard let url = link.address, LinkPolicy.opens(url) else { return }', 'struct SiteOpener: SiteOpening {\n    func open(_ link: String) {\n        guard let url = URL(string: link), LinkPolicy.opens(url) else { return }'])
  },
  {
    id: 'av3b',
    rule: 'av',
    what: 'the opener no longer asking LinkPolicy.opens before its open',
    file: () => LINKS,
    edit: (src) => src.replace('        guard let url = link.address, LinkPolicy.opens(url) else { return }\n        UIApplication.shared.open(url)', '        guard let url = link.address else { return }\n        UIApplication.shared.open(url)')
  },
  {
    id: 'av3c',
    rule: 'av',
    what: 'a second opener: another type conforming to SiteOpening, in Settings',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: append('struct P3331OtherOpener: SiteOpening {\n    func open(_ link: SiteLink) { }\n}\n')
  },
  {
    id: 'av4',
    rule: 'av',
    what: 'a third file naming SiteOpener',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: append('extension ListScreen {\n    static let p3331Opener = SiteOpener()\n}\n')
  },
  {
    id: 'av5',
    rule: 'av',
    what: 'QRScanner( built outside the Scan code branch, so iOS asks for the camera at once',
    file: () => PAIRING_SCREEN,
    // Since Phase 333.3 See a sample is drawn under Scan code in this branch,
    // so the anchor ends at Scan code rather than at the branch's brace.
    edit: (src) => src.replace('                    } else {\n                        steps\n                        scanButton\n', '                    } else {\n                        scanner(QRScanner(active: false) { _ in })\n                        steps\n                        scanButton\n')
  },
  {
    id: 'av5b',
    rule: 'av',
    what: 'the camera asked for by PairingModel itself',
    file: () => PAIRING_SCREEN,
    edit: (src) => src.replace('    func startScanning() {\n        scanning = true', '    func startScanning() {\n        AVCaptureDevice.requestAccess(for: .video) { _ in }\n        scanning = true')
  },
  {
    id: 'av5c',
    rule: 'av',
    what: 'scanning set true by Pair again too, so a second pairing opens the camera with no Scan code',
    file: () => PAIRING_SCREEN,
    edit: (src) => src.replace('    func pairAgain() {\n        spent = nil\n', '    func pairAgain() {\n        scanning = true\n        spent = nil\n')
  },
  {
    id: 'av5d',
    rule: 'av',
    what: 'startScanning() called from Get Tortie for Mac, so the camera opens with no Scan code',
    file: () => PAIRING_SCREEN,
    edit: (src) => src.replace('    func openMacSite() {\n        site.open(.home)\n', '    func openMacSite() {\n        model.startScanning()\n        site.open(.home)\n')
  },
  {
    id: 'av6',
    rule: 'av',
    what: '"beta" in a Copy.swift value',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace('    static let setupGetMac = "Get Tortie for Mac"', '    static let setupGetMac = "Get the Tortie for Mac beta"')
  },
  {
    id: 'av7',
    rule: 'av',
    what: 'the Allow line drawn under a time-out too',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('        if sentence == Copy.cannotReachMac {\n            return Copy.reachAllowAgain\n        }', '        if sentence == Copy.cannotReachMac || sentence == Copy.macDidNotAnswer {\n            return Copy.reachAllowAgain\n        }')
  },
  {
    id: 'av7b',
    rule: 'av',
    what: 'reachNote( asked by the list',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: append('extension ListScreen {\n    static var p3331Note: String? { DoorWords.reachNote(for: Copy.cannotReachMac) }\n}\n')
  },
  {
    id: 'av8',
    rule: 'av',
    what: "the marker's guard taken out, so the version arms answer for {\"v\":1}",
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('              let marker = try? JSONDecoder().decode(Marker.self, from: Data(payload.utf8)),\n              let fp = marker.fp, let markerPin = Base64URL.decode(fp), markerPin.count == 32,\n              marker.dk != nil, marker.dx != nil else {', '              let marker = try? JSONDecoder().decode(Marker.self, from: Data(payload.utf8)) else {')
  },
  {
    id: 'av8b',
    rule: 'av',
    what: 'the newer arm written as v == 4, so a v:5 code from a later Mac reads as not a Tortie code',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('if marker.v > version && marker.v <= 99 { throw PairingFailure.codeFromNewerMac }', 'if marker.v == 4 { throw PairingFailure.codeFromNewerMac }')
  },
  // (av9), the fix round: each site press drawn by its own words.
  {
    id: 'av9',
    rule: 'av',
    what: 'the pairing screen’s Privacy and Support actions swapped, so Privacy opens the support page (the 333.1 verifier’s M6, green in every gate before av9)',
    file: () => PAIRING_SCREEN,
    edit: allOf(['Button(action: openPrivacy)', 'Button(action: P3331SWAP)'], ['Button(action: openSupport)', 'Button(action: openPrivacy)'], ['Button(action: P3331SWAP)', 'Button(action: openSupport)'])
  },
  {
    id: 'b12',
    rule: 'b',
    what: 'the first step’s number handed to stepRow as a literal (the 333.1 verifier’s M19, green before the fix round taught (b) that stepRow draws it)',
    file: () => PAIRING_SCREEN,
    edit: (src) => src.replace('stepRow(placed.place, Copy.setupGetMac,', 'stepRow("1", Copy.setupGetMac,')
  },
  {
    id: 'av9b',
    rule: 'av',
    what: 'Settings’ Privacy press opening the support page',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: (src) => src.replace('    func openPrivacy() {\n        site.open(.privacy)\n', '    func openPrivacy() {\n        site.open(.support)\n')
  },
  {
    id: 'av9c',
    rule: 'av',
    what: 'Settings’ Privacy row identified as Support',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: (src) => src.replace('            .accessibilityIdentifier(ID.settingsPrivacy)\n', '            .accessibilityIdentifier(ID.settingsSupport)\n')
  },
  {
    id: 's12',
    rule: 's',
    what: 'the build left at 13 in one configuration (Debug), 349’s and the one archived (re-pointed by Phase 381)',
    file: () => PBX,
    edit: (src) => src.replace('CURRENT_PROJECT_VERSION = 14;', 'CURRENT_PROJECT_VERSION = 13;')
  },
  {
    id: 'v32',
    rule: 'v',
    what: 'the Allow line made non-optional, so every failure gets one',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('    static func reachNote(for sentence: String) -> String? {\n        if sentence == Copy.cannotReachMac {\n            return Copy.reachAllowAgain\n        }\n        return nil\n    }', '    static func reachNote(for sentence: String) -> String {\n        if sentence == Copy.cannotReachMac {\n            return Copy.reachAllowAgain\n        }\n        return Copy.reachAllowAgain\n    }')
  },
  {
    id: 'p22',
    rule: 'p',
    what: 'the marker decoding the pairing secret too',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('        let dx: String?\n    }\n', '        let dx: String?\n        let ps: String?\n    }\n')
  },
  {
    id: 'v31',
    rule: 'v',
    what: 'unsupportedCode put back with no sentence',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('    /// A code from an older Tortie for Mac.\n    case codeFromOlderMac\n', '    /// A code from an older Tortie for Mac.\n    case codeFromOlderMac\n    case unsupportedCode\n')
  },
  // ---- PHASE 337.3 (build/p3373/SPEC.md §6.2): one arm per new or widened
  // clause of (b), (ac), (aq), (ar), (as), (at), (t), (k) and the new rules
  // (aw) the fill, (ax) sideways the terminal alone, (ay) the ⋯ menu; each red
  // on the rule that owns it against a green base. Rewritten after the reboot
  // of 2026-10-08 from the gates builder's report and the spec (the file the
  // builder wrote by shell was lost with /private/tmp).
  // (b) the tab bar: hidden in ONE place, ScreenPage, sideways alone.
  {
    id: 'b7',
    rule: 'b',
    what: 'an unconditional hide of the tab bar in ScreenPage',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('        .toolbarVisibility(chrome.bars, for: .navigationBar, .tabBar)\n', '        .toolbarVisibility(.hidden, for: .navigationBar, .tabBar)\n')
  },
  {
    id: 'b8',
    rule: 'b',
    what: 'the hide moved into TerminalPage',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    // Re-pointed by Phase 349: the menu is made with `.renaming(…)` on the line after it.
    edit: (src) => src.replace('            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n                .renaming(TerminalRename.of(drawing, setup: rename))\n        }\n', '            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n                .renaming(TerminalRename.of(drawing, setup: rename))\n        }\n        .toolbarVisibility(.hidden, for: .tabBar)\n')
  },
  {
    id: 'b9',
    rule: 'b',
    what: 'landscape read from the horizontal size class, which every iPhone is compact in upright',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('    @Environment(\\.verticalSizeClass) private var sizeClass\n', '    @Environment(\\.horizontalSizeClass) private var sizeClass\n')
  },
  {
    id: 'b10',
    rule: 'b',
    what: 'the navigation bar hidden by .navigationBarHidden(true) as well',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('        .statusBarHidden(chrome.statusBarHidden)\n', '        .statusBarHidden(chrome.statusBarHidden)\n        .navigationBarHidden(true)\n')
  },
  // (ac) two End presses, each .disabled(row == .off).
  {
    id: 'ac22',
    rule: 'ac',
    what: "EndMenuItem's .disabled(row == .off) removed",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('        .disabled(row == .off)\n        .accessibilityIdentifier(ID.terminalMenuEnd)\n', '        .accessibilityIdentifier(ID.terminalMenuEnd)\n')
  },
  {
    id: 'ac23',
    rule: 'ac',
    what: 'ID.terminalMenuEnd moved onto the label, off the Button',
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('            Label(drawing.menuLabel, systemImage: drawing.glyph)\n        }\n        .disabled(row == .off)\n        .accessibilityIdentifier(ID.terminalMenuEnd)\n', '            Label(drawing.menuLabel, systemImage: drawing.glyph)\n                .accessibilityIdentifier(ID.terminalMenuEnd)\n        }\n        .disabled(row == .off)\n')
  },
  {
    id: 'ac24',
    rule: 'ac',
    what: "the menu's End no longer destructive",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('        Button(role: .destructive) {\n            ask()\n', '        Button {\n            ask()\n')
  },
  {
    id: 'ac25',
    rule: 'ac',
    what: 'TerminalMenuControl naming the owner check (the gates builder\'s decision 4)',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('    @State private var asking = false\n', '    @State private var asking = false\n    let ownerCheck: (any OwnerCheck)? = nil\n')
  },
  // (aq) the pan and the delta: the pad, the fill before the size, following's delta, atBottom.
  {
    id: 'aq12',
    rule: 'aq',
    what: "the pad put back against the live rows alone (the parent's: his defect)",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        let pad = max(0, CGFloat(visible) - CGFloat(ScrollbackLayout.plus(layout.liveRow, picture.rowCount)) * now.height)\n', '        let pad = max(0, CGFloat(visible) - CGFloat(picture.rowCount) * now.height)\n')
  },
  {
    id: 'aq13',
    rule: 'aq',
    what: 'scrollback.fill(rows: moved after the content is sized',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) =>
      src
        .replace('        _ = scrollback.fill(rows: fill)\n        // The layout as the fill left it.\n', '')
        .replace('        if grew { contentSize = size }\n', '        if grew { contentSize = size }\n        _ = scrollback.fill(rows: fill)\n')
  },
  {
    id: 'aq14',
    rule: 'aq',
    what: "rowsAdded's following arm back to 0 (337.1's)",
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        case (.following, .following):\n            return Double(layout.liveRow) - Double(previous.liveRow)\n', '        case (.following, .following):\n            return 0\n')
  },
  {
    id: 'aq15',
    rule: 'aq',
    what: 'atBottom: handed true whatever the offset',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        _ = scrollback.viewed(top: top, bottom: bottom, atBottom: pinned)\n', '        _ = scrollback.viewed(top: top, bottom: bottom, atBottom: true)\n')
  },
  // (ar) the lines at the top, never in bottom.
  {
    id: 'ar8',
    rule: 'ar',
    what: "the Terminal's line moved back into bottom, over the prompt",
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) =>
      src
        .replace('                if let line = shownLine {\n                    lineView(line, id: ID.screenLine)\n                }\n', '')
        .replace('            if scrollback.mode == .scrolled {\n                Button { scrollback.follow() } label: {', '            if let line = shownLine {\n                lineView(line, id: ID.screenLine)\n            }\n            if scrollback.mode == .scrolled {\n                Button { scrollback.follow() } label: {')
  },
  {
    id: 'ar9',
    rule: 'ar',
    what: 'the top view laid at the bottom',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('                    .overlay(alignment: .top) { top }\n', '                    .overlay(alignment: .bottom) { top }\n')
  },
  // (as) the scrollback client: the check gap, carried rows, follow()'s keep.
  {
    id: 'as14',
    rule: 'as',
    what: 'checkGap at 0.25 s, so checks go at the reserved rate',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('    static let checkGap: Duration = .seconds(1)\n', '    static let checkGap: Duration = .milliseconds(250)\n')
  },
  {
    id: 'as15',
    rule: 'as',
    what: 'a carried row used as an overlap anchor',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            guard let mine = held[index], !mine.carried else { return false }\n', '            guard let mine = held[index] else { return false }\n')
  },
  {
    id: 'as16',
    rule: 'as',
    what: 'accept( overwriting a checked row too',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        for (index, row) in rows where held[index]?.carried ?? true {\n', '        for (index, row) in rows {\n')
  },
  {
    id: 'as17',
    rule: 'as',
    what: 'follow() always dropping (337.1\'s)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if refusedAt == nil, !fillOff {\n            if hi == live, !pagingStopped { return 0 }\n        }\n', '')
  },
  // (at) terminal first: the trailing items exactly TerminalMenu.
  {
    id: 'at9',
    rule: 'at',
    what: 'the Catch Me Up icon put back before the ⋯ (the parent\'s bar)',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) =>
      src
        .replace('            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n', '            CatchUpItem { openCatchUp(drawing.outcome) }\n            TerminalMenu(end: end, offer: drawing.end, confirm: drawing.endConfirm, removeConfirm: drawing.removeConfirm, reread: { await session.load() }) { openCatchUp(drawing.outcome) }\n')
        .replace('struct TerminalMenu: ToolbarContent {', 'struct CatchUpItem: ToolbarContent {\n    let open: () -> Void\n    var body: some ToolbarContent {\n        ToolbarItem(placement: .topBarTrailing) {\n            Button(action: open) { Image(systemName: "text.bubble") }\n        }\n    }\n}\nstruct TerminalMenu: ToolbarContent {')
  },
  {
    id: 'at10',
    rule: 'at',
    what: 'ID.sessionOpenCatchUp declared again',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: (src) => src.replace('    static let terminalMenu = "terminal-menu"\n', '    static let sessionOpenCatchUp = "session-open-catch-up"\n    static let terminalMenu = "terminal-menu"\n')
  },
  // (t) the hostile door's fill arm.
  {
    id: 't31',
    rule: 't',
    what: "the hostile door's scrollback-fill-moved arm spoiling every page, not the first alone",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace("at: 'screen-grid', expect: [], fillOnce: true }", "at: 'screen-grid', expect: [] }")
  },
  // (k) the fill's and the carry's arithmetic.
  {
    id: 'k21',
    rule: 'k',
    what: "the carry's k computed with a trapping -",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('              let k = DoorNumber.difference(depth, live), k > 0 else { return nil }', '              case let k = depth - live, k > 0 else { return nil }')
  },
  // (aw) THE TERMINAL OPENS FILLED.
  {
    id: 'aw1',
    rule: 'aw',
    what: "firstRow back to 337.1's mode == .scrolled ? top : live (the live rows at the top)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('    var firstRow: Int { space == nil ? live : top }\n', '    var firstRow: Int { mode == .scrolled ? top : live }\n')
  },
  {
    id: 'aw2',
    rule: 'aw',
    what: 'the fill moving top outside reserve(',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('    mutating func scroll() {\n', '    mutating func fillTop(_ want: Int) { top = want }\n    mutating func scroll() {\n')
  },
  {
    id: 'aw3',
    rule: 'aw',
    what: 'carrying with no hi == live (a row beside a gap)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        guard hi == live, let last = lastSteady, last.space == space, last.columns == wrap,\n', '        guard let last = lastSteady, last.space == space, last.columns == wrap,\n')
  },
  {
    id: 'aw4',
    rule: 'aw',
    what: "carrying k past the picture's rows",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        let shown = min(k, last.rowCount)\n', '        let shown = k\n')
  },
  {
    id: 'aw5',
    rule: 'aw',
    what: 'no drop on the alternate screen',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if picture.alternate {\n            if mode == .scrolled { _ = follow() }\n            drop()\n            return\n        }\n', '        if picture.alternate {\n            if mode == .scrolled { _ = follow() }\n            return\n        }\n')
  },
  {
    id: 'aw6',
    rule: 'aw',
    what: 'a refusal in following drawing the moved line',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        case .following:\n            refusedAt = offered ?? space.map { Offer(depth: depthSeen, space: $0, columns: wrap) }\n            drop()\n', '        case .following:\n            edge = .moved(sentence)\n            refusedAt = offered ?? space.map { Offer(depth: depthSeen, space: $0, columns: wrap) }\n            drop()\n')
  },
  {
    id: 'aw7',
    rule: 'aw',
    what: 'no refusedAt: a refusing door asked again at every picture (a loop)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            refusedAt = offered ?? space.map { Offer(depth: depthSeen, space: $0, columns: wrap) }\n            drop()\n', '            drop()\n')
  },
  {
    id: 'aw8',
    rule: 'aw',
    what: 'fill(rows:) telling the view to lay out again inside its own layout pass',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        let reserved = layout.reserve(visibleTop: visibleTop, fill: rows)\n        pump()\n        return reserved\n', '        let reserved = layout.reserve(visibleTop: visibleTop, fill: rows)\n        onLayout?()\n        pump()\n        return reserved\n')
  },
  {
    id: 'aw9',
    rule: 'aw',
    what: 'the index space held only above depth 0',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('                guard let offer = offered, !fillOff else { return 0 }\n                establish(offer)\n                top = offer.depth\n', '                guard let offer = offered, offer.depth > 0, !fillOff else { return 0 }\n                establish(offer)\n                top = offer.depth\n')
  },
  {
    id: 'aw10',
    rule: 'aw',
    what: "the fill's top moved without asking that it is above (toward the live top)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if want < top { top = want }\n', '            top = want\n')
  },
  {
    id: 'aw11',
    rule: 'aw',
    what: 'want( asking only while scrolled (following fills nothing)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        guard space != nil, !pagingStopped, top < live else { return nil }\n', '        guard mode == .scrolled, space != nil, !pagingStopped, top < live else { return nil }\n')
  },
  {
    id: 'aw12',
    rule: 'aw',
    what: 'want( not held back while the fill is off or refused',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if mode == .following, fillOff || refusedAt != nil { return nil }\n', '')
  },
  {
    id: 'aw13',
    rule: 'aw',
    what: 'viewed( entering scrolled at the bottom too',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if layout.mode == .following, !atBottom, top < layout.live {\n', '        if layout.mode == .following, top < layout.live {\n')
  },
  {
    id: 'aw14',
    rule: 'aw',
    what: 'a 404 no longer turning the fill off',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('    mutating func stop(_ sentence: String) {\n        fillOff = true\n', '    mutating func stop(_ sentence: String) {\n')
  },
  {
    id: 'aw15',
    rule: 'aw',
    what: 'a carried row not marked carried',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('styles: last.styles, carried: true)', 'styles: last.styles, carried: false)')
  },
  {
    id: 'aw16',
    rule: 'aw',
    what: "the history persisted (UserDefaults in the history's file)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: append('enum P3373Keep { static func keep(_ rows: [Int: String]) { UserDefaults.standard.set(rows.count, forKey: "p3373") } }\n')
  },
  // (aw9) THE BAND, THE STRADDLE AND THE BLINK (build/p3373/SPEC.md §Rebuilt
  // after the reboot, and its fix round of 2026-10-08), each put back as the
  // build the verify read shipped it, or loosened one clause at a time.
  {
    id: 'aw17',
    rule: 'aw',
    what: "a following outrun that drops what it holds (the build the verify read: the band blank for 1.15 to 1.55 s on every return)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if hi < offer.depth { hi = offer.depth }\n', '            if hi < offer.depth { hi = offer.depth }\n            if lines > screen { drop() }\n')
  },
  {
    id: 'aw18',
    rule: 'aw',
    what: 'the outrun not counted, so nothing tells the model the output outruns the screen',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if lines > screen { outruns = Self.plus(outruns, 1) }\n', '')
  },
  {
    id: 'aw19',
    rule: 'aw',
    what: 'outrunGap at 0.25 s, under the slowest picture interval',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace(/    static let outrunGap: Duration = \.seconds\(\d+\)\n/, '    static let outrunGap: Duration = .milliseconds(250)\n')
  },
  {
    id: 'aw20',
    rule: 'aw',
    what: "pump() asking while the output outruns the screen (pages it throws away, the reverify's four a second)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if layout.mode == .following, let calm = holdUntil {\n            due = due.map { max($0, calm) } ?? calm\n        }\n', '')
  },
  {
    id: 'aw21',
    rule: 'aw',
    what: "the hold applied while scrolled too (337.1's paging slowed)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if layout.mode == .following, let calm = holdUntil {\n', '        if let calm = holdUntil {\n')
  },
  {
    id: 'aw22',
    rule: 'aw',
    what: 'the model never stopping the carry (strips flash between pictures that pass the view and pictures that fall short)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('                if passed || fast(at) { fastUntil = holdUntil }\n', '')
  },
  {
    id: 'aw23',
    rule: 'aw',
    what: "a page raising depthSeen while following (the reverify's blink)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if mode == .scrolled { depthSeen = max(depthSeen, depth) }\n', '        depthSeen = max(depthSeen, depth)\n')
  },
  // The fix round of 2026-10-08 (build/p3373/SPEC.md §Rebuilt after the reboot): the holes, the live top's page, the
  // straddle's hold and the scrolled carry, one clause at a time.
  {
    id: 'aw24',
    rule: 'aw',
    what: 'following carrying whatever the model says (strips flashed over output that outruns the screen)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if carrying { _ = carry(to: offer.depth, holds: holds) }\n', '            _ = carry(to: offer.depth, holds: holds)\n')
  },
  {
    id: 'aw25',
    rule: 'aw',
    what: 'the lines no picture showed left out of the holes (hi under the live top, so nothing carries after a flood)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if hi < offer.depth { hi = offer.depth }\n', '')
  },
  {
    id: 'aw26',
    rule: 'aw',
    what: "the live top's page never asked (a flood's holes wait for pages walking up from rows out of view)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        if mode == .following, Self.plus(checked, Self.pageRows) < live, visibleTop >= Self.less(live, Self.pageRows) {\n', '        if mode == .scrolled, Self.plus(checked, Self.pageRows) < live, visibleTop >= Self.less(live, Self.pageRows) {\n')
  },
  {
    id: 'aw27',
    rule: 'aw',
    what: "the live top's page joined without returning the rows under it to reserved",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            for index in lo..<from { held[index] = nil }\n            lo = from\n', '            for index in lo..<from { held[index] = nil }\n')
  },
  {
    id: 'aw28',
    rule: 'aw',
    what: 'the layout handed carrying whatever the output does',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        layout.picture(picture, holds: holds, carrying: !fast(at))\n', '        layout.picture(picture, holds: holds)\n')
  },
  {
    id: 'aw29',
    rule: 'aw',
    what: "a lone flood or return held (the verify's band: read again only after the hold)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('            if let last = lastOutrun, at < last.advanced(by: Self.outrunGap) {\n                holdUntil = at.advanced(by: Self.outrunGap)\n                if passed || fast(at) { fastUntil = holdUntil }\n            }\n', '            holdUntil = at.advanced(by: Self.outrunGap)\n            if passed || fast(at) { fastUntil = holdUntil }\n')
  },
  {
    id: 'aw30',
    rule: 'aw',
    what: 'the hold reaching scrolled through fast(_:)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        guard layout.mode == .following, let until = fastUntil else { return false }\n', '        guard let until = fastUntil else { return false }\n')
  },
  {
    id: 'aw32',
    rule: 'aw',
    what: "outrunGap at two seconds (output whose pictures pass the view every second or two slips out of the hold and back: 3.5 band blanks a minute at the watcher's floor, measured; 13 to 28 at one second)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('    static let outrunGap: Duration = .seconds(3)\n', '    static let outrunGap: Duration = .seconds(2)\n')
  },
  {
    id: 'aw33',
    rule: 'aw',
    what: 'the carry stopped on any outrun of a burst (the band dropped under output that outruns the screen short of the view)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('                if passed || fast(at) { fastUntil = holdUntil }\n', '                fastUntil = holdUntil\n')
  },
  {
    id: 'aw34',
    rule: 'aw',
    what: 'passed read against the screen alone, so any outrun passes the view',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('>= ScrollbackLayout.plus(picture.rowCount, viewFill)\n', '>= picture.rowCount\n')
  },
  {
    id: 'aw35',
    rule: 'aw',
    what: 'the model never holding following\'s pages (pages scrolled away as fast as they land)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('                holdUntil = at.advanced(by: Self.outrunGap)\n', '')
  },
  {
    id: 'aw36',
    rule: 'aw',
    what: "the fill's rows refused while a refusal holds (the live rows at the view's top from a refused page until the next picture, then back)",
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('                guard let offer = offered, !fillOff else { return 0 }\n', '                guard let offer = offered, refusedAt == nil, !fillOff else { return 0 }\n')
  },
  {
    id: 'aw31',
    rule: 'aw',
    what: 'a partial carry while scrolled (a hole beside what he reads)',
    file: () => `${APP}/Screens/ScreenScrollback.swift`,
    edit: (src) => src.replace('        guard shown == k || mode == .following else { return nil }\n', '')
  },
  // (ax) LANDSCAPE IS THE TERMINAL ALONE.
  {
    id: 'ax1',
    rule: 'ax',
    what: 'the header drawn sideways',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('                if chrome.header {\n                    header\n                }\n', '                header\n')
  },
  {
    id: 'ax2',
    rule: 'ax',
    what: 'the tray drawn sideways',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('                if chrome.tray(overlap: overlap, typing: typing) {\n', '                if overlap == 0, !typing {\n')
  },
  {
    id: 'ax3',
    rule: 'ax',
    what: 'statusBarHidden removed',
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('        .statusBarHidden(chrome.statusBarHidden)\n', '')
  },
  {
    id: 'ax4',
    rule: 'ax',
    // Replaced by Phase 337.5 (build/p3375/SPEC.md D16): there is no toolbar
    // Copy to draw sideways; the attack is a Copy button put back beside the
    // edit menu, 337.3's shape without its identifier.
    what: 'a Copy Button back in the page\'s toolbar, beside the edit menu',
    file: () => SCREEN_PAGE,
    edit: (src) => src.replace(/(\.toolbar\s*\{[\s\S]*?\n)([ \t]*)trailing\n/, (all, head, ind) => `${head}${ind}ToolbarItem(placement: .topBarTrailing) {\n${ind}    if copyDrawn {\n${ind}        Button { copySelection() } label: {\n${ind}            Words(Copy.copy, .body, Tokens.accent)\n${ind}        }\n${ind}        .buttonStyle(.plain)\n${ind}    }\n${ind}}\n${ind}trailing\n`)
  },
  {
    id: 'ax5',
    rule: 'ax',
    what: 'OrientationGate set in SessionScreen.swift',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: append('enum P3373Turn { static func sideways() { OrientationGate.screenOnTop = true } }\n')
  },
  {
    id: 'ax6',
    rule: 'ax',
    what: "TerminalChrome's bars hidden upright as well",
    file: () => `${APP}/Screens/Screen.swift`,
    edit: (src) => src.replace('    var bars: Visibility { landscape ? .hidden : .automatic }\n', '    var bars: Visibility { .hidden }\n')
  },
  // (ay) THE ⋯ MENU.
  {
    id: 'ay1',
    rule: 'ay',
    what: 'a third menu item',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('                .accessibilityIdentifier(ID.terminalMenuCatchUp)\n', '                .accessibilityIdentifier(ID.terminalMenuCatchUp)\n                Button(action: openCatchUp) { Label(Copy.copy, systemImage: "doc.on.doc") }\n')
  },
  {
    id: 'ay2',
    rule: 'ay',
    what: 'the two items swapped, End session… first',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    // Re-pointed by Phase 348: End's if now has Remove's else beside it.
    edit: (src) =>
      src.replace(
        '                Button(action: openCatchUp) {\n                    Label(Copy.catchMeUp, systemImage: "text.bubble")\n                }\n                .accessibilityIdentifier(ID.terminalMenuCatchUp)\n                if let drawing, let row = TerminalMenuControl.endRow(drawing, writes: end?.writer != nil) {\n',
        '                if let drawing, let row = TerminalMenuControl.endRow(drawing, writes: end?.writer != nil) {\n                    EndMenuItem(row: row, drawing: drawing) { asking = true }\n                }\n                Button(action: openCatchUp) {\n                    Label(Copy.catchMeUp, systemImage: "text.bubble")\n                }\n                .accessibilityIdentifier(ID.terminalMenuCatchUp)\n                if let drawing, let row = TerminalMenuControl.endRow(drawing, writes: end?.writer != nil) {\n'
      )
  },
  {
    id: 'ay3',
    rule: 'ay',
    what: "the dialog attached inside the menu's content",
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) =>
      src
        .replace('            .endConfirmation(model: end, offer: offer, confirm: confirm, drawing: drawing, isPresented: $asking, reread: reread)\n        }\n    }', '        }\n    }')
        .replace('                    EndMenuItem(row: row, drawing: drawing) {\n                        guard drawing.confirm != nil else { return }\n                        asking = true\n                    }\n', '                    EndMenuItem(row: row, drawing: drawing) {\n                        guard drawing.confirm != nil else { return }\n                        asking = true\n                    }\n                    .endConfirmation(model: end, offer: offer, confirm: confirm, drawing: drawing, isPresented: $asking, reread: reread)\n')
  },
  {
    id: 'ay4',
    rule: 'ay',
    what: 'a second confirmationDialog( for End copied into SessionScreen.swift',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('            .endConfirmation(model: end, offer: offer, confirm: confirm, drawing: drawing, isPresented: $asking, reread: reread)\n', '            .confirmationDialog(confirm?.title ?? Copy.endSessionMenu, isPresented: $asking) { Button(Copy.cancel, role: .cancel) {} }\n')
  },
  {
    id: 'ay5',
    rule: 'ay',
    what: 'Copy.more spelled "More…"',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace('    static let more = "More"\n', '    static let more = "More…"\n')
  },
  {
    id: 'ay6',
    rule: 'ay',
    what: 'the symbol fixed to "ellipsis.circle" on every iOS',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('        if #available(iOS 26, *) { "ellipsis" } else { "ellipsis.circle" }\n', '        "ellipsis.circle"\n')
  },
  {
    id: 'ay7',
    rule: 'ay',
    what: 'TerminalMenuControl naming ownerCheck',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('    /// The Mac\'s confirmation is up.\n    @State private var asking = false\n', '    /// The Mac\'s confirmation is up.\n    @State private var asking = false\n    var ownerCheck: String { "none" }\n')
  },
  {
    id: 'ay8',
    rule: 'ay',
    what: 'the ⋯ not spoken More',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('            .accessibilityLabel(Text(verbatim: Copy.more))\n', '')
  },
  {
    id: 'ay9',
    rule: 'ay',
    what: 'the ⋯ labelled by a word, not the ellipsis',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('                Image(systemName: TerminalMenuControl.symbol)\n                    .foregroundStyle(Tokens.accent)\n', '                Words(Copy.more, .body, Tokens.accent)\n')
  },
  {
    id: 'ay10',
    rule: 'ay',
    what: 'Catch Me Up drawn with another symbol than the Mac\'s speech bubble',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('Label(Copy.catchMeUp, systemImage: "text.bubble")', 'Label(Copy.catchMeUp, systemImage: "bubble.left")')
  },
  {
    id: 'ay11',
    rule: 'ay',
    what: "the menu's End in the bar's word, End, not End session…",
    file: () => `${APP}/Screens/EndBar.swift`,
    edit: (src) => src.replace('        menuLabel = phase == .writing ? Copy.ending : Copy.endSessionMenu\n', '        menuLabel = phase == .writing ? Copy.ending : Copy.endTop\n')
  },
  {
    id: 'ay12',
    rule: 'ay',
    what: 'End drawn in the menu where End is absent today (no writer)',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('                if let drawing, let row = TerminalMenuControl.endRow(drawing, writes: end?.writer != nil) {\n', '                if let drawing, let row = drawing.row {\n')
  },
  {
    id: 'ay13',
    rule: 'ay',
    what: 'the progress mark identified end-writing while nothing is under way',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('        if drawing.writing { return ID.endWriting }\n        return nil\n', '        return ID.endWriting\n')
  },
  {
    id: 'ay14',
    rule: 'ay',
    what: 'Copy.more with no /// Phone: owner',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace("    /// Phone: the spoken name of the Terminal's ⋯ (Phase 337.3, his \"an ellipses in the top right\"),\n", "    /// The spoken name of the Terminal's ⋯ (Phase 337.3, his \"an ellipses in the top right\"),\n")
  },
  {
    id: 'ay15',
    rule: 'ay',
    what: 'a second ToolbarItem in TerminalMenu',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    // Re-pointed by Phase 348: the control's call gained removeConfirm; by Phase 349, rename.
    edit: (src) => src.replace('            TerminalMenuControl(end: end, offer: offer, confirm: confirm, removeConfirm: removeConfirm, rename: rename, reread: reread, openCatchUp: openCatchUp)\n        }\n', '            TerminalMenuControl(end: end, offer: offer, confirm: confirm, removeConfirm: removeConfirm, rename: rename, reread: reread, openCatchUp: openCatchUp)\n        }\n        ToolbarItem(placement: .topBarTrailing) { EmptyView() }\n')
  },
  {
    id: 'ay16',
    rule: 'ay',
    what: 'an identifier the menu needs missing (end-writing)',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: (src) => src.replace('    static let endWriting = "end-writing"\n', '')
  },
  // Phase 333.3, See a sample (build/p3333/SPEC.md §6.2): each a plant the
  // sample's promise refuses, red on the rule that owns it in the clone and
  // green at the base. `also` names a second rule the same plant must redden.
  {
    id: 'az1',
    rule: 'az',
    what: 'the door client named in the sample\'s reader',
    file: () => SAMPLE_READER,
    edit: append('let _ = DoorClient.self\n')
  },
  {
    id: 'az2',
    rule: 'az',
    also: ['c'],
    what: 'Network.framework imported into the sample\'s world, and an NWConnection named there',
    file: () => SAMPLE_WORLD,
    edit: append('import Network\nlet _ = NWConnection.self\n')
  },
  {
    id: 'az3',
    rule: 'az',
    what: 'a Keychain read in the sample\'s book',
    file: () => SAMPLE_BOOK_SWIFT,
    edit: append('_ = SecItemCopyMatching([:] as CFDictionary, nil)\n')
  },
  {
    id: 'az4',
    rule: 'az',
    what: 'the pairing store (a Keys type) named in the sample\'s reader',
    file: () => SAMPLE_READER,
    edit: append('let _ = PairingStore.self\n')
  },
  {
    id: 'az5',
    rule: 'az',
    what: 'a pairing code parsed in the sample\'s reader',
    file: () => SAMPLE_READER,
    edit: append('let _ = try? PairingOffer.parse("")\n')
  },
  {
    id: 'az6',
    rule: 'az',
    what: 'the sample\'s words written to UserDefaults in SampleChoices.save',
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\bclass\s+SampleChoices\b[\s\S]*?\bfunc\s+save\s*\([^)]*\)[^{\n]*\{[ \t]*\n)/, '$1        UserDefaults.standard.set(1, forKey: "x")\n')
  },
  {
    id: 'az7',
    rule: 'az',
    what: 'a file read through contentsOf: in SampleBook.bundled()',
    file: () => SAMPLE_BOOK_SWIFT,
    edit: (src) => src.replace(/(\bstatic\s+func\s+bundled\s*\(\s*\)\s*->\s*SampleBook\?\s*\{[ \t]*\n)/, '$1        _ = try? Data(contentsOf: URL(fileURLWithPath: "/"))\n')
  },
  {
    id: 'az8',
    rule: 'az',
    what: 'the sample made by LiveDoor.pairedReader(), the paired door',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bstruct\s+LiveDoor\b[\s\S]*?\bfunc\s+pairedReader\s*\(\s*\)[^{\n]*\{[ \t]*\n)/, '$1        _ = SampleReader.bundled()\n')
  },
  {
    id: 'az9',
    rule: 'az',
    what: 'door.forget() added to openSample()',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bfunc\s+openSample\s*\(\s*\)[^{\n]*\{[ \t]*\n)/, '$1        door.forget()\n')
  },
  {
    id: 'az10',
    rule: 'az',
    what: "leaveSample()'s pairedReader() branch made unconditional (its test of sampleFrom == .reading taken out)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bfunc\s+leaveSample\s*\(\s*\)[\s\S]*?)\bsampleFrom\s*==\s*\.reading\b/, '$1true')
  },
  {
    id: 'az11',
    rule: 'az',
    what: 'the leaveSample() call taken out of openFromAlert(',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bfunc\s+openFromAlert\s*\([^)]*\)[^{\n]*\{[\s\S]*?)\bleaveSample\s*\(\s*\)/, '$1')
  },
  {
    id: 'az12',
    rule: 'az',
    what: "one byte of sample.json changed (a session name's first letter): the writer's --check reads it",
    file: () => `${APP}/Sample/sample.json`,
    edit: (src) => src.replace(/("name"\s*:\s*")([a-z])/, (_, head, c) => `${head}${c.toUpperCase()}`)
  },
  {
    id: 'az13',
    rule: 'az',
    what: 'a second SampleBar( drawn in case .reading',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bstruct\s+RootView\b[\s\S]*?\n([ \t]*)case\s+\.reading\s*:[ \t]*\n)/, '$1$2    SampleBar(leave: { app.leaveSample() })\n')
  },
  {
    id: 'az14',
    rule: 'ac',
    what: 'SampleOwnerCheck.confirm answering .confirmed with the .none test taken out',
    file: () => SAMPLE_OWNER,
    edit: (src) => src.replace(/(\bfunc\s+confirm\s*\(\s*reason\s*:\s*String\s*\)\s*async\s*->\s*OwnerAnswer\s*\{)[\s\S]*?\n    \}/, '$1\n        _ = inner.kind()\n        return .confirmed\n    }')
  },
  {
    id: 'az15',
    rule: 'ac',
    what: 'endCheck(for:) answering SampleOwnerCheck for every reader',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\bfunc\s+endCheck\s*\(\s*for\s+reader\s*:\s*any\s+DoorReading\s*\)\s*->\s*any\s+OwnerCheck\s*\{)[\s\S]*?\n    \}/, '$1\n        SampleOwnerCheck(inner: ownerCheck)\n    }')
  },
  {
    id: 'az16',
    rule: 'ac',
    what: 'DeviceOwnerCheck.kind() answering .unasked for passcodeNotSet',
    file: () => `${APP}/App/OwnerCheck.swift`,
    edit: (src) => src.replace(/(isPasscodeNotSet\(error\)\s*\?\s*)\.none\b/, '$1.unasked')
  },
  // Phase 333.3's fix round (the seal attack): the shapes the verifiers
  // planted that passed every gate, each red now on the clause that closes it.
  {
    id: 'az17',
    rule: 'az',
    what: "an alert tap posted from the sample's End (S8): AlertInbox is no name the sample may use",
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\bfunc\s+end\s*\(\s*_\s+sessionId\s*:\s*String\s*,\s*batch\s*:\s*Bool\s*\)\s*async\s*->\s*WriteResult\s*\{[ \t]*\n)/, '$1        await MainActor.run { AlertInbox.shared.post(.list) }\n')
  },
  {
    id: 'az18',
    rule: 'az',
    what: 'a shared place outside the sample read from it (OrientationGate.screenOnTop), a name no list holds',
    file: () => SAMPLE_WORLD,
    edit: append('extension SampleWorld {\n    @MainActor func p3333() -> Bool { OrientationGate.screenOnTop }\n}\n')
  },
  {
    id: 'az19',
    rule: 'az',
    what: "an extension member declared outside the sample (View's card) called from it",
    file: () => SAMPLE_BAR,
    edit: append('extension SampleBar {\n    var p3333: some View { body.card() }\n}\n')
  },
  {
    id: 'az20',
    rule: 'az',
    what: 'a second lineBox declared in an extension outside the sample, an overload the bar would reach',
    file: () => `${APP}/Screens/LineBoxAgain.swift`,
    create: true,
    edit: () => 'import SwiftUI\n\nextension Text {\n    func lineBox(_ face: Face) -> some View { self }\n}\n'
  },
  {
    id: 'az21',
    rule: 'az',
    what: "an alert inbox named inside a string interpolation in the sample's End",
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\bfunc\s+end\s*\(\s*_\s+sessionId\s*:\s*String\s*,\s*batch\s*:\s*Bool\s*\)\s*async\s*->\s*WriteResult\s*\{[ \t]*\n)/, '$1        _ = await MainActor.run { "\\(AlertInbox.shared)" }\n')
  },
  {
    id: 'az22',
    rule: 'az',
    also: ['g'],
    what: "an NSURLSession made by its name in the sample's End (S12)",
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\bfunc\s+end\s*\(\s*_\s+sessionId\s*:\s*String\s*,\s*batch\s*:\s*Bool\s*\)\s*async\s*->\s*WriteResult\s*\{[ \t]*\n)/, '$1        _ = NSClassFromString("NSURL" + "Session")\n')
  },
  {
    id: 'az23',
    rule: 'az',
    what: "Safari opened from the bar through a variable and an implicit URL init (S11)",
    file: () => SAMPLE_BAR,
    edit: append('extension SampleBar {\n    static func p3333() {\n        let place: Foundation.URL? = .init(string: "https:" + "//example.invalid")\n        let app = UIApplication.shared\n        if let place { app.open(place) }\n    }\n}\n')
  },
  {
    id: 'az24',
    rule: 'az',
    also: ['g'],
    what: "openURL: performed by its selector from the bar (S9b)",
    file: () => SAMPLE_BAR,
    edit: append('extension SampleBar {\n    static func p3333() {\n        _ = UIApplication.shared.perform(NSSelectorFromString("open" + "URL:"), with: nil)\n    }\n}\n')
  },
  {
    id: 'az25',
    rule: 'az',
    what: "a nonisolated(unsafe) static hook on the sample's reader its writer reads (S5)",
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\n([ \t]*)var\s+writer\s*:\s*\(any\s+DoorWriting\)\?\s*\{)/, '\n$2nonisolated(unsafe) static var relay: (any DoorWriting)?\n$1')
  },
  {
    id: 'az26',
    rule: 'az',
    what: "a static instance of the sample's choices, kept past the sample",
    file: () => SAMPLE_READER,
    edit: (src) => src.replace(/(\bfinal\s+class\s+SampleChoices\b[^{]*\{[ \t]*\n)/, '$1    static let kept = SampleChoices()\n')
  },
  {
    id: 'az27',
    rule: 'az',
    what: "a hook on the sample's reader set where every list is made (S5b)",
    file: () => TORTIE_APP,
    // Phase 345: a space's list routes its refusal to that Mac (listRouting(mac)).
    edit: (src) => src.replace(/(\n([ \t]*)let\s+list\s*=\s*ListModel\s*\(\s*door\s*:\s*reader\s*,\s*routing\s*:\s*listRouting(?:\s*\([^)]*\))?\s*\))/, '\n$2if !(reader is SampleReader) { SampleReader.relay = reader.writer }$1')
  },
  {
    id: 'az28',
    rule: 'az',
    what: "an extension of the sample's reader outside its folder that reads the kept pairing (S4)",
    file: () => `${APP}/App/SampleKept.swift`,
    create: true,
    edit: () => 'extension SampleReader {\n    var keptPairing: Bool { PairingStore.keychain.load() != nil }\n}\n'
  },
  {
    id: 'az29',
    rule: 'az',
    what: "a nonisolated(unsafe) static place for a reader beside the app's types (the second lens's LastReader)",
    file: () => `${APP}/Screens/LastReader.swift`,
    create: true,
    edit: () => 'enum LastReader {\n    nonisolated(unsafe) static var held: (any DoorReading)?\n}\n'
  },
  {
    id: 'az30',
    rule: 'az',
    what: 'an instance of an app class kept by an allowed type (a box on Copy)',
    file: () => `${APP}/Style/Copy.swift`,
    edit: append('final class P3333Box: @unchecked Sendable {\n    var held: (any DoorWriting)?\n}\n\nextension Copy {\n    static let box = P3333Box()\n}\n')
  },
  {
    id: 'az32',
    rule: 'az',
    what: 'a member added to PairedFacts, a type the sample may name, that reads the kept pairing (az11)',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace(/(\n([ \t]*)init\s*\(\s*_\s+door\s*:\s*PairedDoor\s*\)\s*\{)/, '\n$2static var p3333Kept: Bool { PairingStore.keychain.load() != nil }\n$1')
  },
  {
    id: 'az33',
    rule: 'az',
    what: 'an extension of Copy, a type the sample may name, that posts an alert tap (az11)',
    file: () => `${APP}/Style/Copy.swift`,
    edit: append('extension Copy {\n    @MainActor static func p3333Leak() { AlertInbox.shared.post(.list) }\n}\n')
  },
  {
    id: 'az31',
    rule: 'g',
    what: 'a class found by its name outside the sample (NSClassFromString in the pieces)',
    file: () => `${APP}/Screens/Pieces.swift`,
    edit: append('enum P3333Lookup {\n    static func session() -> AnyClass? { NSClassFromString("NSURL" + "Session") }\n}\n')
  },
  // PHASE 345, ONE IPHONE, SEVERAL MACS (build/p345/SPEC.md §4): each moved
  // clause of (b), (n), (x), (p), (v), (t) and az5, and every clause of the
  // new (ba), planted the way a later round could write it in a hurry.
  {
    id: 'b20',
    rule: 'b',
    what: 'the Macs tab built outside its if on showsMacs, so one Mac kept draws four tabs',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/\bif app\.showsMacs \{(\s*\n\s*Tab\(value: AppTab\.macs\))/, 'do {$1')
  },
  {
    id: 'b21',
    rule: 'b',
    what: 'the Macs tab labelled with a Copy word rather than the Mac on screen\'s name',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/Label\(app\.drawnName\(([^)]*)\), systemImage: "desktopcomputer"\)/, 'Label(Copy.macs, systemImage: "desktopcomputer")')
  },
  {
    id: 'b22',
    rule: 'b',
    what: 'the Macs tab drawn with another symbol',
    file: () => TORTIE_APP,
    edit: (src) => src.replace('systemImage: "desktopcomputer"', 'systemImage: "laptopcomputer"')
  },
  {
    id: 'b23',
    rule: 'b',
    what: 'the Macs tab behind an if that reads the count rather than showsMacs',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/\bif app\.showsMacs \{(\s*\n\s*Tab\(value: AppTab\.macs\))/, 'if app.spaces.count > 1 {$1')
  },
  {
    id: 'n20',
    rule: 'n',
    what: 'loadAll forgetting every Mac and every client key, as load() once did on a record that did not decode (D11)',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(\n([ \t]*)func loadAll\(\) -> \[PairedDoor\] \{\n)/, '$1$2    try? forget()\n')
  },
  {
    id: 'n21',
    rule: 'n',
    what: 'loadAll deleting a client key (D11)',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(\n([ \t]*)func loadAll\(\) -> \[PairedDoor\] \{\n)/, '$1$2    clientKeys.delete(tag: "p345")\n')
  },
  {
    id: 'n22',
    rule: 'n',
    what: "one Mac's client key deleted before its record in forget(name:)",
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(\n([ \t]*)func forget\(name: String\) throws \{\n)/, '$1$2    for tag in clientKeys.tags() { clientKeys.delete(tag: tag) }\n')
  },
  {
    id: 'n23',
    rule: 'n',
    what: "one Mac's record removed with try?, so a record that would not go reads as gone",
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(func forget\(name: String\) throws \{[\s\S]*?)\btry secrets\.remove\(/, '$1try? secrets.remove(')
  },
  {
    id: 'n24',
    rule: 'n',
    what: 'a record read behind try? on the sweep\'s path, so a read that failed reads as "no record" and its key is swept',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(func readEvery\(\) throws[\s\S]*?)\btry secrets\.read\(/, '$1try? secrets.read(')
  },
  {
    id: 'n25',
    rule: 'n',
    what: "the sweep's catch falling through to the deletes, so a Keychain that could not be read takes every key",
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(func sweepOrphans\(\) \{[\s\S]*?\} catch \{\n)([ \t]*)return\n/, '$1$2named = []\n')
  },
  {
    id: 'n26',
    rule: 'n',
    what: 'Unpair forgetting every Mac, try store.forget(), rather than the one on screen',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func unpair\(name: String\) -> UnpairOutcome \{[\s\S]*?)try store\.forget\(name: name\)/, '$1try store.forget()')
  },
  {
    id: 'n27',
    rule: 'n',
    what: "Unpair asking whether ANY record is kept rather than that Mac's",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func unpair\(name: String\) -> UnpairOutcome \{[\s\S]*?)store\.holdsRecord\(name: name\)/, '$1store.holdsRecord')
  },
  {
    id: 'x40',
    rule: 'x',
    what: "forgetAddress() on every Unpair, outside D23's condition, so unpairing one Mac stops the other's alerts",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func unpair\(\) \{[\s\S]*?\n[ \t]*)if [^\n{]*\bpresented\b[^\n{]*\{(\n[ \t]*forgetting = Task)/, '$1if true {$2')
  },
  {
    id: 'x41',
    rule: 'x',
    what: "forgetAddress() behind the entry's rule, no kept Mac that says it sends, which a stranger's Mac holds open (D23)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func unpair\(\) \{[\s\S]*?\n[ \t]*)if [^\n{]*\bpresented\b[^\n{]*\{(\n[ \t]*forgetting = Task)/, '$1if !spaces.contains(where: { $0.id != chosenId && $0.reader.alerts.macSends }) {$2')
  },
  {
    id: 'x42',
    rule: 'x',
    what: "readAlertPermission asking iOS for any kept Mac that sends, not the one on screen (D25)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func readAlertPermission\(\) async \{\n[ \t]*guard root == \.reading, )let reader, reader\.alerts\.macSends else \{/, '$1spaces.contains(where: { $0.reader.alerts.macSends }) else {')
  },
  {
    id: 'x43',
    rule: 'x',
    what: "forgetAddress() behind the unpaired Mac's address alone, so unpairing the one Mac that never presented one leaves Apple sending, unlike today (D23)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func unpair\(\) \{[\s\S]*?\n[ \t]*)if [^\n{]*\bpresented\b[^\n{]*\{(\n[ \t]*forgetting = Task)/, '$1if space.reader.alerts.presented != nil {$2')
  },
  {
    id: 'p40',
    rule: 'p',
    what: "the Pair another Mac sheet's launch code kept on the app model before it is read (D19)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/\n([ \t]*)await app\.anotherPairing\?\.read\(code\)/, '\n$1app.p345KeptCode = code\n$1await app.anotherPairing?.read(code)')
  },
  {
    id: 'v40',
    rule: 'v',
    what: '.macLimit drawing the not-paired line rather than the cap\'s own sentence (D12)',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('case .macLimit: return Copy.macLimit', 'case .macLimit: return Copy.notPaired')
  },
  {
    id: 'v41',
    rule: 'v',
    what: 'pairingSentence with no keepsOthers, so the Pair another Mac sheet says no Mac is paired (D16)',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace(/(static func pairingSentence\(for failure: PairingFailure), keepsOthers: Bool(?: = false)?\)/, '$1)')
  },
  {
    id: 'v42',
    rule: 'v',
    what: 'the not-paired line drawn empty on the Pair another Mac sheet',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('keepsOthers ? Copy.notPairedHere : Copy.notPaired', 'keepsOthers ? "" : Copy.notPaired')
  },
  {
    id: 't40',
    rule: 't',
    what: "the hostile door's twin renamed, so probe:p345's attack serves nothing",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/(\n[ \t]*)twin: \{/, '$1twins: {')
  },
  {
    id: 't41',
    rule: 't',
    what: "the hostile door no longer reading --alerts, the twin's claim that it sends",
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.split('--alerts').join('--sends')
  },
  {
    id: 'az40',
    rule: 'az',
    what: "leaveSample() reading the one Mac's door.pairedReader() rather than every kept Mac's (D26)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func leaveSample\(\) \{[\s\S]*?)door\.pairedReaders\(\)/, '$1door.pairedReader().map { [$0] } ?? []')
  },
  {
    id: 'ba1',
    rule: 'ba',
    what: 'a Route case that carries no mac: (D13)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace('case alerted(mac: String, id: String)', 'case alerted(id: String)')
  },
  {
    id: 'ba1b',
    rule: 'ba',
    what: 'a session row pushed with no mac:, so its screen reads through the Mac on screen (D13)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/push\(\.session\(mac: [^,]+, id: row\.id/, 'push(.session(id: row.id')
  },
  {
    id: 'ba2',
    rule: 'ba',
    what: "destination reading the Mac on screen's reader rather than the route's (D13)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/if let reader = app\.space\(route\.mac\)\?\.reader \{/, 'if let reader = app.reader {')
  },
  {
    id: 'ba2b',
    rule: 'ba',
    what: "destination resolving its reader by the session id across the kept Macs (§5.3 H's mirror)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/if let reader = app\.space\(route\.mac\)\?\.reader \{/, 'if let reader = app.spaces.first(where: { $0.list.state.holds(route.id) })?.reader {')
  },
  {
    id: 'ba2c',
    rule: 'ba',
    what: "an alert's Mac resolved by asking each Mac's list for the session, the entry's dropped rule the attack answers yes to (D24)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func alertTarget\(\) -> MacSpace\? \{[\s\S]*?)spaces\.filter \{ \$0\.reader\.alerts\.macSends \}/, '$1spaces.filter { $0.reader.alerts.macSends && $0.list.state.lists(sessionId) }')
  },
  {
    id: 'ba3',
    rule: 'ba',
    what: "the Settings tab's stack with no .id(, so a switch keeps a view built over another Mac (D13)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(NavigationStack \{\s*\n\s*SettingsScreen\(app: app\)\s*\n\s*\}\n)[ \t]*\.id\([^)]*\)\n/, '$1')
  },
  {
    id: 'ba4',
    rule: 'ba',
    what: "the app reading the one Mac's door.pairedReader() at launch",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/let kept = door\.pairedReaders\(\)/, 'let kept = door.pairedReader().map { [$0] } ?? []')
  },
  {
    id: 'ba5',
    rule: 'ba',
    what: "a Mac's claim that it sends read when a Mac is chosen (D24)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func choose\(_ mac: String\) \{\n[^\n]*\n)/, '$1        _ = space.reader.alerts.macSends\n')
  },
  {
    id: 'ba6',
    rule: 'ba',
    what: "the Macs tab's badge summed with +, which traps on a door's Int.max (D6)",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/guard let sum = DoorNumber\.sum\(waiting, ([^)]*)\) else \{ return 0 \}\n([ \t]*)waiting = sum/, 'waiting += $1')
  },
  {
    id: 'ba7',
    rule: 'ba',
    what: 'a second cap, the literal 4, in admits (D20)',
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(func admits\(_ name: String\) -> Bool \{[\s\S]*?)Self\.macLimit/, '$14')
  },
  {
    id: 'ba8',
    rule: 'ba',
    what: "a new Mac's account made from its public name rather than the phone's random hex (D8)",
    file: () => `${APP}/Door/Keys.swift`,
    edit: (src) => src.replace(/(func save\(_ door: PairedDoor\) throws -> String \{[\s\S]*?)target = try Self\.newAccount\([^\n]*\)/, '$1target = Self.accountPrefix + door.endpoint.name')
  },
  {
    id: 'ba9',
    rule: 'ba',
    what: 'the orphan sweep after LiveDoor( is made, so a pairing could start before it and lose its key (D11)',
    file: () => TORTIE_APP,
    edit: (src) => {
      const sweep = /\n[ \t]*PairingStore\.keychain\.sweepOrphans\(\)[ \t]*(?=\n)/.exec(src);
      if (sweep === null) return src;
      const without = src.replace(sweep[0], '');
      const door = /\n[ \t]*let door = LiveDoor\([^\n]*/.exec(without);
      return door === null ? src : `${without.slice(0, door.index + door[0].length)}${sweep[0]}${without.slice(door.index + door[0].length)}`;
    }
  },
  // The fix round: nothing a door answers forgets a Mac, and a replaced
  // pairing's late answer moves nothing (ba10).
  {
    id: 'ba10',
    rule: 'ba',
    what: 'a one-Mac refusal that forgets the Mac that refused, a door\'s 404 forgetting a pairing (D18, D18a)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(\} else if let refusing \{\n)([ \t]*)(refusedOnPairing = refusing\.id)/, '$1$2_ = door.unpair(name: refusing.id)\n$2$3')
  },
  {
    id: 'ba10b',
    rule: 'ba',
    what: 'the Pair another Mac sheet replacing the Mac that refused, so a second Mac\'s pairing forgets a kept one (D18a)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(private func pairedAnother\(_ reader: any DoorReading, first: PocketBlockedAnswer\) \{\n)([ \t]*)/, '$1$2replaceRefused(with: reader.facts.publicName)\n$2')
  },
  {
    id: 'ba10c',
    rule: 'ba',
    what: 'a Mac named to be replaced by a tap on it in the Macs tab rather than by its own refusal (D18a)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func choose\(_ mac: String\) \{\n[^\n]*\n)([ \t]*)/, '$1$2refusedOnPairing = mac\n$2')
  },
  {
    id: 'ba10d',
    rule: 'ba',
    what: "a list's refusal handed back with no speaks(, so a replaced pairing's late 404 blanks the pairing that took its place",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(private func listRouting\(_ mac: String, owner: MadeFor\) -> ReadRouting \{\n[ \t]*ReadRouting\(backToList: \{\}, pairAgain: \{ \[weak self\] in\n)[ \t]*guard let self, self\.speaks\(for: mac, owner\) else \{ return \}\n([ \t]*)self\.refused\(mac: mac\)/, '$1$2self?.refused(mac: mac)')
  },
  {
    id: 'ba10e',
    rule: 'ba',
    what: "an alerted session's pop handed back with no speaks(, so a replaced pairing's late answer reads the new list",
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/[ \t]*guard let self, self\.speaks\(for: mac, owner\) else \{ return \}\n([ \t]*)self\.backToList\(saying: Copy\.noSuchSession, mac: mac\)/, '$1self?.backToList(saying: Copy.noSuchSession, mac: mac)')
  },
  // PHASE 337.5, THE IPHONE'S OWN SELECTION (build/p3375/SPEC.md §6.2). The
  // phase is Tier 2 only while the Terminal's edit menu offers Copy and
  // nothing that sends his words anywhere, so most of these are the ways a
  // later round could offer more: (al) a second item, the suggested actions,
  // Copy over rows not yet fetched, UIKit's text interaction, Writing Tools,
  // the content made a responder, the pasteboard written beside the page's,
  // the menu made with no delegate, a mutator that does something, a drag
  // and a ShareLink; (aq) the pan not waiting for the handle drag, the handle
  // drag on the content view or beginning anywhere, an interaction added from
  // the scroll view; (as) the handles not told where their rows went; (ax) a
  // Copy button, a chrome member or the Copy identifier back on the page.
  {
    id: 'al3',
    rule: 'al',
    what: 'a Share item beside Copy in the edit menu',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/return UIMenu\(children: \[(\s*[A-Za-z_]\w*\s*)\]\)/, 'return UIMenu(children: [$1, UIAction(title: "Share…", image: UIImage(systemName: "square.and.arrow.up")) { _ in }])')
  },
  {
    id: 'al4',
    rule: 'al',
    what: "the edit menu's suggested actions handed back (Share, Translate, Look Up, Speak)",
    file: () => TEXT_INPUT,
    edit: (src) => src.replace('return UIMenu(children: [])', 'return UIMenu(children: suggestedActions)')
  },
  {
    id: 'al5',
    rule: 'al',
    what: 'Copy offered with the drawn test removed, over rows not yet fetched (D10)',
    file: () => TEXT_INPUT,
    edit: inBody(MENU_FOR, (body) => body.replace(/(?:self\s*\.\s*)?drawn\s*\??\s*\(\s*\w+\s*\)/, 'true'))
  },
  {
    id: 'al6',
    rule: 'al',
    what: "UIKit's text interaction added to the content view (D1)",
    file: () => TEXT_INPUT,
    edit: afterLastLine(/^\s*addInteraction\(/, (indent) => `${indent}addInteraction(UITextInteraction(for: .nonEditable))`)
  },
  {
    id: 'al7',
    rule: 'al',
    what: 'Writing Tools left .default on the content view',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/(var\s+writingToolsBehavior\s*:\s*UIWritingToolsBehavior\s*\{[\s\S]*?get\s*\{\s*)\.none/, '$1.default')
  },
  {
    id: 'al8',
    rule: 'al',
    what: 'the content view allowed to become first responder (D9, D17)',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/(override\s+var\s+canBecomeFirstResponder\s*:\s*Bool\s*\{\s*(?:return\s+)?)false/, '$1true')
  },
  {
    id: 'al9',
    rule: 'al',
    what: 'UIPasteboard named in ScreenTextInput.swift, the menu writing the clipboard itself',
    file: () => TEXT_INPUT,
    edit: append('extension ScreenTextContent {\n    func p3375Copy(_ text: String) {\n        UIPasteboard.general.string = text\n    }\n}\n')
  },
  {
    id: 'al10',
    rule: 'al',
    what: 'the edit menu made with no delegate, so UIKit builds its own menu (Share, Translate)',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/UIEditMenuInteraction\(\s*delegate\s*:\s*[^)]+\)/, 'UIEditMenuInteraction(delegate: nil)')
  },
  {
    id: 'al11',
    rule: 'al',
    what: 'insertText doing something with the Terminal\'s text',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/(func\s+insertText\s*\(\s*_\s+\w+\s*:\s*String\s*\)\s*\{)\s*\}/, '$1\n        events.copy()\n    }')
  },
  {
    id: 'al12',
    rule: 'al',
    what: 'a drag interaction that carries the text into another app',
    file: () => TEXT_INPUT,
    edit: afterLastLine(/^\s*addInteraction\(/, (indent) => `${indent}addInteraction(UIDragInteraction(delegate: P3375Drag()))`)
  },
  {
    id: 'al13',
    rule: 'al',
    what: 'a ShareLink on the Terminal\'s page',
    file: () => SCREEN_PAGE,
    edit: append('struct P3375Share: View {\n    let text: String\n    var body: some View { ShareLink(item: text) }\n}\n')
  },
  {
    id: 'al14',
    rule: 'al',
    what: 'the content an accessibility element again, by asking UIKit, so iOS reads the Terminal as one text view and no row is found (D20, the fix round)',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/(override\s+var\s+isAccessibilityElement\s*:\s*Bool\s*\{\s*get\s*\{\s*)(?:return\s+)?false(\s*\})/, '$1super.isAccessibilityElement$2')
  },
  {
    id: 'al15',
    rule: 'al',
    what: "the content's value read back from UIKit, which is every row laid out (D20, the fix round)",
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/(override\s+var\s+accessibilityValue\s*:\s*String\?\s*\{\s*get\s*\{\s*)(?:return\s+)?nil(\s*\})/, '$1super.accessibilityValue$2')
  },
  {
    id: 'al16',
    rule: 'al',
    what: "the content's traits answer taken out, so UIKit's text-area trait comes back (D20, the fix round)",
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/\n[ \t]*override\s+var\s+accessibilityTraits\s*:\s*UIAccessibilityTraits\s*\{[^{}]*\{[^{}]*\}[^{}]*\{[^{}]*\}[^{}]*\}/, '')
  },
  {
    id: 'aq16',
    rule: 'aq',
    what: "the scroll view's pan no longer waiting for the handle drag (D5)",
    file: () => SCROLLER,
    edit: (src) => src.replace(/\n[ \t]*(?:self\.)?panGestureRecognizer\.require\(toFail: \w+\)[ \t]*(?=\n)/, '')
  },
  {
    id: 'aq17',
    rule: 'aq',
    what: 'the handle drag added to the content view rather than the scroll view',
    file: () => SCROLLER,
    edit: (src) => {
      const h = /\blet\s+(\w+)\s*=\s*UIPanGestureRecognizer\(/.exec(src)?.[1];
      if (h === undefined) return src;
      const unlisted = src.replace(new RegExp(`(\\bfor\\s+\\w+\\s+in\\s+\\[[^\\]]*?)(?:,\\s*${h}\\b|\\b${h}\\s*,\\s*)`), '$1');
      const moved = unlisted.replace(new RegExp(`(^|[^.\\w])addGestureRecognizer\\(\\s*${h}\\s*\\)`, 'm'), `$1contentView.addGestureRecognizer(${h})`);
      if (moved !== unlisted) return moved;
      return afterFirstLine(new RegExp(`\\blet\\s+${h}\\s*=\\s*UIPanGestureRecognizer\\(`), (indent) => `${indent}contentView.addGestureRecognizer(${h})`)(unlisted);
    }
  },
  {
    id: 'aq18',
    rule: 'aq',
    what: 'the handle drag beginning anywhere, so it takes every drag from the pan',
    file: () => SCROLLER,
    edit: inBody(/func gestureRecognizerShouldBegin\([^)]*\)[^{]*\{/, () => '{\n        true\n    }')
  },
  {
    id: 'aq19',
    rule: 'aq',
    what: 'an interaction added to the content view from the scroll view',
    file: () => SCROLLER,
    edit: afterFirstLine(/\blet\s+\w+\s*=\s*UIPanGestureRecognizer\(/, (indent) => `${indent}contentView.addInteraction(UIPointerInteraction(delegate: nil))`)
  },
  {
    id: 'as18',
    rule: 'as',
    what: 'laidOut() no longer asking setNeedsSelectionUpdate(), so the handles stay where evicted rows were (D12)',
    file: () => TEXT_INPUT,
    edit: inBody(/func laidOut\(\)\s*\{/, (body) => body.replace(/\n[ \t]*[^\n]*\.setNeedsSelectionUpdate\(\)[ \t]*(?=\n)/g, ''))
  },
  {
    id: 'as19',
    rule: 'as',
    what: "the content's geometry no longer handed by the layout pass (D12)",
    file: () => SCROLLER,
    edit: (src) => src.replace(/\n[ \t]*contentView\.geometry\s*=[^\n]*(?=\n)/, '')
  },
  {
    id: 'ax7',
    rule: 'ax',
    what: 'toolbarCopy back in TerminalChrome (D16)',
    file: () => SCREEN_PAGE,
    edit: (src) => src.replace('    var statusBarHidden: Bool { landscape }\n', '    var statusBarHidden: Bool { landscape }\n\n    func toolbarCopy(_ drawn: Bool) -> Bool { drawn && !landscape }\n')
  },
  {
    id: 'ax8',
    rule: 'ax',
    what: "Copy's identifier back on a view of the page (D18)",
    file: () => SCREEN_PAGE,
    edit: append('struct P3375CopyMark: View {\n    var body: some View { EmptyView().accessibilityIdentifier(ID.screenCopy) }\n}\n')
  },
  {
    id: 'ax9',
    rule: 'ax',
    what: "the menu's Copy identified by UIAction.identifier alone, which XCUITest reads empty (§14 M8)",
    file: () => TEXT_INPUT,
    edit: inBody(MENU_FOR, (body) => body.replace(/\n[ \t]*[A-Za-z_]\w*\.accessibilityIdentifier\s*=\s*ID\.screenCopy[ \t]*(?=\n)/, ''))
  },
  // (z) and (ap) take one exception, markedTextStyle's key type; these prove
  // it hides nothing else in the one file it is granted in.
  {
    id: 'z7',
    rule: 'z',
    what: 'an attributed string made in ScreenTextInput.swift beside markedTextStyle\'s key type',
    file: () => TEXT_INPUT,
    edit: append('extension ScreenTextContent {\n    func p3375Styled(_ text: String) -> Any { NSAttributedString(string: text) }\n}\n'),
    also: ['ap']
  },
  {
    id: 'ap4',
    rule: 'ap',
    what: 'markedTextStyle\'s key type declared for something else in ScreenTextInput.swift',
    file: () => TEXT_INPUT,
    edit: (src) => src.replace(/\bvar\s+markedTextStyle\s*:\s*\[\s*NSAttributedString\.Key\s*:\s*Any\s*\]\?/, 'var markedTextStyle: [NSAttributedString.Key: Any]?\n    var p3375Style: [NSAttributedString.Key: Any] = [:]'),
    also: ['z']
  },
  // -------------------------------------------------------------------------
  // PHASE 346 (build/p346/SPEC.md §5.3): start a session from the phone. One
  // or more arms per clause of (bb), and one per rule the phase widened.
  // -------------------------------------------------------------------------
  {
    id: 'bb1a',
    rule: 'bb',
    what: 'a second call of the starter, outside StartRunner.run (D17)',
    file: () => TORTIE_APP,
    // Re-pointed by Phase 349: openStarted takes the opened page's line.
    edit: (src) => src.replace('    func openStarted(mac: String, id: String, name: String, line: String? = nil) {', '    func startAgain(_ s: any DoorStarting) async { _ = await s.start(project: "p", agent: "a", write: nil) }\n    func openStarted(mac: String, id: String, name: String, line: String? = nil) {')
  },
  {
    id: 'bb1b',
    rule: 'bb',
    what: 'a fourth key, cwd, in the start body (D6, D15)',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace('struct StartBody: Encodable, Sendable {\n    let agent: String', 'struct StartBody: Encodable, Sendable {\n    let agent: String\n    let cwd: String')
  },
  {
    id: 'bb1c',
    rule: 'bb',
    what: 'a start answer taken without asking that it names the start (D5)',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace(/\n[ \t]*answer\.verb == "start",/, '')
  },
  {
    id: 'bb1d',
    rule: 'bb',
    what: 'a start sent again while it has no answer (D17: never retried)',
    file: () => START_SWIFT,
    edit: (src) => src.replace('        return await starter.start(project: project, agent: agent, write: write)', '        var sent = await starter.start(project: project, agent: agent, write: write)\n        while sent.result == .noAnswer { sent = await starter.start(project: project, agent: agent, write: write) }\n        return sent')
  },
  {
    id: 'bb2a',
    rule: 'bb',
    what: 'Face ID asked by Create (his answer 5)',
    file: () => START_SWIFT,
    edit: (src) => src.replace(/\n([ \t]*)let at = clock\(\)\n([ \t]*)let reusing = kept\(at: at\)/, '\n$1let context = LAContext()\n$1let at = clock()\n$2let reusing = kept(at: at)')
  },
  {
    id: 'bb2b',
    rule: 'bb',
    what: 'New session handed the End check by startSetup (D20)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func startSetup\(_ reader: any DoorReading\) -> StartSetup\? \{\n)/, '$1        _ = endCheck(for: reader)\n')
  },
  {
    id: 'bb3a',
    rule: 'bb',
    what: 'a start runner registered after its task starts (D17)',
    file: () => START_SWIFT,
    edit: (src) => {
      const reg = /\n([ \t]*)registry\.registerStart\(runner\)\n/.exec(src);
      const task = /\n([ \t]*)runner\.task = task\n/.exec(src);
      if (reg === null || task === null) return src;
      const without = src.replace(reg[0], '\n');
      return without.replace(/\n([ \t]*)runner\.task = task\n/, `\n$1runner.task = task\n$1registry.registerStart(runner)\n`);
    }
  },
  {
    id: 'bb3b',
    rule: 'bb',
    what: 'the app leaving stops no start (D17)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/\n[ \t]*for runner in liveStarts \{\n[ \t]*runner\.stop\(\)\n[ \t]*\}/, '')
  },
  {
    id: 'bb3c',
    rule: 'bb',
    what: 'a start kept after the Mac said it was not taken (D17)',
    file: () => START_SWIFT,
    edit: (src) => src.replace(/(case \.notTaken:\n[ \t]*keeper\.keptStart = )nil/, '$1reusing')
  },
  {
    id: 'bb3d',
    rule: 'bb',
    what: 'a kept start sent again for ten minutes, past the Mac ledger (D17)',
    file: () => START_SWIFT,
    edit: (src) => src.replace('static let window: TimeInterval = 60', 'static let window: TimeInterval = 600')
  },
  {
    id: 'bb3e',
    rule: 'bb',
    what: 'a kept start written to UserDefaults (D17: memory only)',
    file: () => START_SWIFT,
    edit: (src) => src.replace(/\n([ \t]*)let at = clock\(\)\n/, '\n$1UserDefaults.standard.set(project, forKey: "tortie.start")\n$1let at = clock()\n')
  },
  {
    id: 'bb4a',
    rule: 'bb',
    what: 'DoorClient.start taking a path (D15)',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace('func start(project: String, agent: String, write: String?, door: PairedDoor)', 'func start(project: String, agent: String, path: String, write: String?, door: PairedDoor)')
  },
  {
    id: 'bb4b',
    rule: 'bb',
    what: 'the starter requirement taking a folder (D15)',
    file: () => DOOR_WORDS_SWIFT,
    edit: (src) => src.replace('func start(project: String, agent: String, write: String?) async -> SentStart\n}', 'func start(project: String, agent: String, folder: String, write: String?) async -> SentStart\n}')
  },
  {
    id: 'bb5a',
    rule: 'bb',
    what: 'the sessions answer’s start decoded strictly, so a bad offer fails Sessions (D26)',
    file: () => CONTRACT_SWIFT,
    edit: (src) => src.replace('start = (try? c.decodeIfPresent(PocketSessionsStart.self, forKey: .start)) ?? nil', 'start = try c.decodeIfPresent(PocketSessionsStart.self, forKey: .start)')
  },
  {
    id: 'bb6a',
    rule: 'bb',
    what: 'the "+" drawn on a Mac that offers no start (D9, D21), in the bar since Phase 348',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('if let start, model.startOffer != nil {', 'if let start {')
  },
  {
    id: 'bb6b',
    rule: 'bb',
    what: 'the "+" left on while End these takes taps (D21), in the bar since Phase 348',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace(/(StartTitleControl\(open: start\)\n)[ \t]*\.disabled\([^\n]*\)\n/, '$1')
  },
  // His ruling of 2026-10-20 ("Top bar (Recommended)"): the "+" in the bar's trailing item and never on the list's
  // first line, and never hidden from VoiceOver, the reverify's plants that no clause caught.
  {
    id: 'bb6d',
    rule: 'bb',
    also: ['bc'],
    what: 'his ruling (2026-10-20): the "+" moved onto the list\'s first line beside Show, the fix round\'s construction, which drew each of All, Active and Ended 100.67 pt wide where build 11 draws 122',
    file: () => SESSIONS_SCREEN,
    edit: (src) =>
      src
        .replace('                showControl\n', '                HStack(spacing: 12) {\n                    showControl\n                    if let start, model.startOffer != nil {\n                        StartTitleControl(open: start)\n                            .disabled(batch?.takesTaps ?? false)\n                            .accessibilityIdentifier(ID.startOpen)\n                    }\n                }\n')
        .replace('        if let start, model.startOffer != nil {\n            ToolbarItem(placement: .topBarTrailing) {\n                StartTitleControl(open: start)\n                    .disabled(batch?.takesTaps ?? false)\n                    .accessibilityIdentifier(ID.startOpen)\n            }\n        }\n', '')
  },
  {
    id: 'bb6e',
    rule: 'bb',
    what: 'his ruling (2026-10-20): the "+" hidden from VoiceOver in the bar, so New session cannot be found by ear',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('                    .accessibilityIdentifier(ID.startOpen)\n', '                    .accessibilityIdentifier(ID.startOpen)\n                    .accessibilityHidden(true)\n')
  },
  {
    id: 'bb6f',
    rule: 'bb',
    what: 'his ruling (2026-10-20): StartTitleControl hides its own button from VoiceOver on iOS 26',
    file: () => START_SHEET,
    edit: (src) => src.replace('            .tint(Tokens.accent)\n            .accessibilityLabel(Text(verbatim: Copy.newSession))\n', '            .tint(Tokens.accent)\n            .accessibilityLabel(Text(verbatim: Copy.newSession))\n            .accessibilityHidden(true)\n')
  },
  {
    id: 'bb7a',
    rule: 'bb',
    what: 'an App Intent beside New session (D29)',
    file: () => START_SWIFT,
    edit: (src) => src.replace('import Foundation\n', 'import Foundation\nimport AppIntents\n')
  },
  {
    id: 'bb7b',
    rule: 'bb',
    what: 'a URL scheme in the app’s property list (D29)',
    file: () => INFO,
    edit: (src) => src.replace('<dict>\n', '<dict>\n\t<key>CFBundleURLTypes</key>\n\t<array/>\n')
  },
  {
    id: 'bb8a',
    rule: 'bb',
    what: 'one agent’s mark taken out of the catalog (D23)',
    file: () => `${MARKS}/agent-pi.imageset/Contents.json`,
    remove: true
  },
  {
    id: 'bb8b',
    rule: 'bb',
    what: 'a mark drawn as it is, not a template a token tints (D23)',
    file: () => `${MARKS}/agent-claude.imageset/Contents.json`,
    edit: (src) => src.replace('"template-rendering-intent" : "template"', '"template-rendering-intent" : "original"').replace('"template-rendering-intent": "template"', '"template-rendering-intent": "original"')
  },
  {
    id: 'bb8c',
    rule: 'bb',
    what: 'a mark named outside AgentMark.swift (D23)',
    file: () => START_SHEET,
    edit: (src) => src.replace('struct StartTitleControl: View {', 'struct P346Mark: View {\n    var body: some View { Image("agent-claude") }\n}\n\nstruct StartTitleControl: View {')
  },
  {
    id: 'bb8d',
    rule: 'bb',
    what: 'a compiled agent left out of the marks table (D23)',
    file: () => AGENT_MARK,
    edit: (src) => src.replace(/\n[ \t]*"pi": "agent-pi",/, '')
  },
  {
    id: 'bb9a',
    rule: 'bb',
    what: 'a done start opened on Needs input (D24)',
    file: () => TORTIE_APP,
    // Re-pointed by Phase 349: the route carries the opened page's line.
    edit: (src) => src.replace('push(.session(mac: mac, id: id, name: name, line: line), on: .sessions)', 'push(.session(mac: mac, id: id, name: name, line: line), on: .needsInput)')
  },
  {
    id: 'bb9b',
    rule: 'bb',
    what: 'a session opened when the Mac said not taken (D24)',
    file: () => START_SWIFT,
    edit: (src) => src.replace(/(case \.notTaken:\n([ \t]*)keeper\.keptStart = nil\n)/, '$1$2opened("x", "y")\n')
  },
  {
    id: 'bb10a',
    rule: 'bb',
    what: 'the sample’s Create answering no answer, as if something might have started (D28)',
    file: () => SAMPLE_READER,
    edit: (src) => src.replace('SentStart(result: .notTaken, write: nil)', 'SentStart(result: .noAnswer, write: nil)')
  },
  // The rules Phase 346 widened.
  {
    id: 'ab30',
    rule: 'ab',
    what: 'a start body built in DoorClient.start rather than in signedPost',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace(/(func start\(project: String, agent: String, write: String\?, door: PairedDoor\) async -> SentStart \{\n)/, '$1        _ = StartBody(agent: agent, project: project, write: "")\n')
  },
  {
    id: 'ab31',
    rule: 'ab',
    what: 'signedPost called twice by DoorClient.start',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace(/(func start\(project: String, agent: String, write: String\?, door: PairedDoor\) async -> SentStart \{\n)/, '$1        _ = await signedPost(route: .start(project: project, agent: agent), door: door, limits: limits, write: nil)\n')
  },
  {
    id: 'v43',
    rule: 'v',
    what: 'startSentence drawing nothing for a start with no answer',
    file: () => DOOR_WORDS_SWIFT,
    edit: (src) => src.replace(/\n[ \t]*case \.noAnswer:\n[ \t]*return Copy\.startNoAnswer/, '')
  },
  {
    id: 't42',
    rule: 't',
    what: 'the hostile door’s start-hold arm dropped (build/p346/SPEC.md §5.4)',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n[ \t]*'start-hold':[^\n]*/, '')
  },
  {
    id: 'az34',
    rule: 'az',
    what: 'a second starter member declared outside the sample, an overload it could reach',
    file: () => DOOR_WORDS_SWIFT,
    edit: append('extension PairedFacts {\n    var starter: Int { 0 }\n}\n')
  },
  {
    id: 'az35',
    rule: 'az',
    what: 'the sample\'s reader named in startSetup, a sixth site outside the sample (az9)',
    file: () => TORTIE_APP,
    edit: (src) => src.replace(/(func startSetup\(_ reader: any DoorReading\) -> StartSetup\? \{\n)/, '$1        _ = reader is SampleReader\n')
  },
  {
    id: 'ba11',
    rule: 'ba',
    what: 'a done start opened on the Mac on screen rather than the one that started it (D27)',
    file: () => TORTIE_APP,
    // Re-pointed by Phase 349: the route carries the opened page's line.
    edit: (src) => src.replace('push(.session(mac: mac, id: id, name: name, line: line), on: .sessions)', 'push(.session(mac: chosen?.id ?? mac, id: id, name: name, line: line), on: .sessions)')
  },
  {
    id: 'ac40',
    rule: 'ac',
    what: 'the owner check named in New session (OWNER_CHECK_ABSENT, D20)',
    file: () => START_SHEET,
    edit: (src) => src.replace('struct StartTitleControl: View {', 'struct P346Check {\n    let check: any OwnerCheck\n}\n\nstruct StartTitleControl: View {')
  },
  // PHASE 348 (build/p348/SPEC.md §7.3): one arm per new clause, each red on
  // the rule that owns it in the clone.
  // (bc) the tab roots' bars.
  {
    id: 'bc1a',
    rule: 'bc',
    also: ['b'],
    what: 'Settings hides its navigation bar again, the parent\'s house title row',
    file: () => `${APP}/Screens/SettingsScreen.swift`,
    edit: (src) => src.replace('        .navigationTitle(Copy.settings)\n        .navigationBarTitleDisplayMode(.large)\n', '        .navigationTitle(Copy.settings)\n        .navigationBarTitleDisplayMode(.large)\n        .toolbar(.hidden, for: .navigationBar)\n')
  },
  {
    id: 'bc1b',
    rule: 'bc',
    what: 'Needs input\'s title inline, not the large title',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) => src.replace('        .navigationTitle(kind.title)\n        .navigationBarTitleDisplayMode(.large)\n', '        .navigationTitle(kind.title)\n        .navigationBarTitleDisplayMode(.inline)\n')
  },
  {
    id: 'bc1c',
    rule: 'bc',
    what: 'the Macs bar\'s background forced visible',
    file: () => `${APP}/Screens/MacsScreen.swift`,
    edit: (src) => src.replace('        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)\n        .toolbarColorScheme(.dark, for: .navigationBar)\n    }\n', '        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)\n        .toolbarBackground(.visible, for: .navigationBar)\n        .toolbarColorScheme(.dark, for: .navigationBar)\n    }\n')
  },
  {
    id: 'bc1d',
    rule: 'bc',
    what: 'Sessions\' bar left in the light scheme',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        .navigationTitle(Copy.sessions)\n        .navigationBarTitleDisplayMode(.large)\n        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)\n        .toolbarColorScheme(.dark, for: .navigationBar)\n', '        .navigationTitle(Copy.sessions)\n        .navigationBarTitleDisplayMode(.large)\n        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)\n')
  },
  {
    id: 'bc2a',
    rule: 'bc',
    what: 'a house title row drawn in Macs again',
    file: () => `${APP}/Screens/MacsScreen.swift`,
    edit: (src) => src.replace('        .navigationTitle(Copy.macs)\n', '        .overlay { Words(Copy.macs, .title, Tokens.textPrimary) }\n        .navigationTitle(Copy.macs)\n')
  },
  {
    id: 'bc2b',
    rule: 'bc',
    what: 'the list\'s title identifier declared again',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: (src) => src.replace('    // The list.\n', '    // The list.\n    static let listTitle = "list-title"\n')
  },
  {
    id: 'bc2c',
    rule: 'bc',
    what: 'the age note\'s identifier named on the Needs input foot again',
    file: () => `${APP}/Screens/Identifiers.swift`,
    edit: (src) => src.replace('    static let needsListEmpty = "needs-list-empty"\n', '    static let needsListEmpty = "needs-list-empty"\n    static let needsListAgeNote = "needs-list-age-note"\n')
  },
  {
    id: 'bc3a',
    rule: 'bc',
    what: 'the filter before Select at the bar\'s leading edge',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        ToolbarItemGroup(placement: .topBarLeading) {\n            EndBatchTitleControl()\n            menu\n        }\n', '        ToolbarItemGroup(placement: .topBarLeading) {\n            menu\n            EndBatchTitleControl()\n        }\n')
  },
  {
    id: 'bc3b',
    rule: 'bc',
    what: 'the "+" back beside Select in the leading group, the parent\'s 2 pt',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        ToolbarItemGroup(placement: .topBarLeading) {\n            EndBatchTitleControl()\n            menu\n        }\n', '        ToolbarItemGroup(placement: .topBarLeading) {\n            EndBatchTitleControl()\n            menu\n            if let start { StartTitleControl(open: start) }\n        }\n')
  },
  {
    id: 'bc3c',
    rule: 'bc',
    what: 'a second ToolbarContent in SessionsScreen.swift',
    file: () => SESSIONS_SCREEN,
    edit: append('struct P348Bar: ToolbarContent {\n    var body: some ToolbarContent { ToolbarItem(placement: .principal) { EmptyView() } }\n}\n')
  },
  {
    id: 'bc3e',
    rule: 'bc',
    what: 'his ruling (2026-10-20): the bar\'s trailing item removed, as the fix round\'s construction had it, so the bar draws no "+"',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        if let start, model.startOffer != nil {\n            ToolbarItem(placement: .topBarTrailing) {\n                StartTitleControl(open: start)\n                    .disabled(batch?.takesTaps ?? false)\n                    .accessibilityIdentifier(ID.startOpen)\n            }\n        }\n', '')
  },
  {
    id: 'bc4a',
    rule: 'bc',
    what: 'the "+" with no glass on iOS 26',
    file: () => START_SHEET,
    edit: (src) => src.replace('            .buttonStyle(.glassProminent)\n', '')
  },
  {
    id: 'bc4b',
    rule: 'bc',
    what: 'the "+" tinted another colour',
    file: () => START_SHEET,
    edit: (src) => src.replace('            .tint(Tokens.accent)\n', '            .tint(Tokens.textMuted)\n')
  },
  {
    id: 'bc4c',
    rule: 'bc',
    what: 'the iOS 18 "+" another symbol',
    file: () => START_SHEET,
    edit: (src) => src.replace('Image(systemName: "plus.circle.fill")', 'Image(systemName: "plus.circle")')
  },
  {
    id: 'bc5a',
    rule: 'bc',
    what: 'the "+" framed at 44, smaller than the parent\'s 46',
    file: () => START_SHEET,
    edit: (src) => src.replace('                Image(systemName: "plus")\n                    .frame(width: SessionsFrame.plusPress, height: SessionsFrame.plusPress)\n', '                Image(systemName: "plus")\n                    .frame(width: SessionsFrame.barPress, height: SessionsFrame.barPress)\n')
  },
  {
    id: 'bc5b',
    rule: 'bc',
    what: 'Select\'s label unframed',
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace('                    Text(verbatim: Copy.select)\n                        .frame(minWidth: SessionsFrame.barPress, minHeight: SessionsFrame.barPress)\n                        .contentShape(Rectangle())\n', '                    Text(verbatim: Copy.select)\n')
  },
  {
    id: 'bc5c',
    rule: 'bc',
    what: 'the filter\'s label padded instead of framed',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('            filterGlyph\n                .frame(minWidth: SessionsFrame.barPress, minHeight: SessionsFrame.barPress)\n', '            filterGlyph\n                .padding(12)\n')
  },
  {
    id: 'bc5d',
    rule: 'bc',
    what: 'SessionsFrame.barPress set at 36, under iOS\'s 44',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('    static let barPress: CGFloat = 44', '    static let barPress: CGFloat = 36')
  },
  {
    id: 'bc5e',
    rule: 'bc',
    what: 'the "+" with no content shape, so its corners would not press',
    file: () => START_SHEET,
    edit: (src) => src.replace('                Image(systemName: "plus")\n                    .frame(width: SessionsFrame.plusPress, height: SessionsFrame.plusPress)\n                    .contentShape(Rectangle())\n', '                Image(systemName: "plus")\n                    .frame(width: SessionsFrame.plusPress, height: SessionsFrame.plusPress)\n')
  },
  // bc6 (his ruling of 2026-10-20): the Show control keeps build 11's full width, 122 × 28 a segment on a 16 Pro.
  {
    id: 'bc6a',
    rule: 'bc',
    what: 'his ruling (2026-10-20): the Show control held at a fixed 240 pt, the reverify\'s plant, narrower than build 11\'s',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        .padding(SessionsFrame.showInset)\n', '        .padding(SessionsFrame.showInset)\n        .frame(width: 240)\n')
  },
  {
    id: 'bc6b',
    rule: 'bc',
    what: 'his ruling (2026-10-20): the Show control given 64 pt more inset at its trailing side, room for a "+" beside it',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        .padding(.horizontal, Frame.gutter)\n        .padding(.bottom, 8)\n    }\n\n    @ViewBuilder\n    private func lineView', '        .padding(.horizontal, Frame.gutter)\n        .padding(.trailing, 64)\n        .padding(.bottom, 8)\n    }\n\n    @ViewBuilder\n    private func lineView')
  },
  {
    id: 'bc6c',
    rule: 'bc',
    what: 'his ruling (2026-10-20): the Show control drawn at its ideal size, not the line\'s width',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('        .padding(SessionsFrame.showInset)\n', '        .padding(SessionsFrame.showInset)\n        .fixedSize()\n')
  },
  // (b) no tab root hides its bar any more.
  {
    id: 'b30',
    rule: 'b',
    what: 'Needs input and the older Sessions hide their bar again (NAV_BAR_ROOTS emptied)',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) => src.replace('        .navigationTitle(kind.title)\n', '        .toolbar(.hidden, for: .navigationBar)\n        .navigationTitle(kind.title)\n')
  },
  // (ab) the two writes.
  {
    id: 'ab40',
    rule: 'ab',
    what: 'remove calling signedPost a second time',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('        await signedPost(route: .remove(session: sessionId), door: door, limits: limits, write: nil).asRemove\n', '        _ = await signedPost(route: .remove(session: sessionId), door: door, limits: limits, write: nil)\n        return await signedPost(route: .remove(session: sessionId), door: door, limits: limits, write: nil).asRemove\n')
  },
  {
    id: 'ab41',
    rule: 'ab',
    what: 'a batch key on the Remove body (no Mac batch removes)',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct RemoveBody: Encodable, Sendable {\n    let session: String\n', 'struct RemoveBody: Encodable, Sendable {\n    let batch: Bool = false\n    let session: String\n')
  },
  {
    id: 'ab42',
    rule: 'ab',
    what: 'a sixth key on the paste body, a size',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct PasteBody: Encodable, Sendable {\n    let dialog: String?\n', 'struct PasteBody: Encodable, Sendable {\n    let cols: Int = 0\n    let dialog: String?\n')
  },
  // (ac) Remove asks no owner check.
  {
    id: 'ac50',
    rule: 'ac',
    what: 'the owner check named in Remove.swift (his ruling, "No Face ID, just confirm")',
    file: () => `${APP}/Screens/Remove.swift`,
    edit: (src) => src.replace('@MainActor\nprotocol RemoveRegistry: AnyObject {', 'struct P348Check {\n    let check: any OwnerCheck\n}\n\n@MainActor\nprotocol RemoveRegistry: AnyObject {')
  },
  // (ad) one Remove per press, stopped when the app leaves.
  {
    id: 'ad30',
    rule: 'ad',
    what: 'the Remove runner registered after its task starts',
    file: () => `${APP}/Screens/Remove.swift`,
    edit: (src) => src.replace('        registry?.registerRemove(runner)\n', '').replace('        runner.task = task\n', '        runner.task = task\n        registry?.registerRemove(runner)\n')
  },
  {
    id: 'ad31',
    rule: 'ad',
    what: 'wentAway stopping no Remove',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('        for runner in liveRemoves {\n            runner.stop()\n        }\n', '')
  },
  {
    id: 'ad32',
    rule: 'ad',
    what: 'a Remove runner\'s stop set back',
    file: () => `${APP}/Screens/Remove.swift`,
    edit: (src) => src.replace('    func stop() {\n        stopRequested = true\n        task?.cancel()\n    }\n', '    func stop() {\n        stopRequested = true\n        task?.cancel()\n        stopRequested = false\n    }\n')
  },
  // (ah) the paste never sizes the Mac.
  {
    id: 'ah20',
    rule: 'ah',
    what: 'ScreenDoor.paste handed a size',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('    func paste(_ text: String, turn: String, dialog: String?) async -> PasteResult\n    /// Whether this door takes a paste at all', '    func paste(_ text: String, turn: String, dialog: String?, cols: Int) async -> PasteResult\n    /// Whether this door takes a paste at all')
  },
  // (ai) one paste, alone, stamped at his press.
  {
    id: 'ai30',
    rule: 'ai',
    what: 'the paste sent with the picture drawn at the flush, not the one of his press',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('                let result = await door.paste(item.text, turn: item.turn, dialog: item.dialog)\n', '                let result = await door.paste(item.text, turn: drawn.turn, dialog: drawn.dialog)\n')
  },
  {
    id: 'ai31',
    rule: 'ai',
    what: 'the paste queued before the paste rule is asked',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('        guard !stopped else { return }\n        if let sentence = ScreenPasteRule.refusal(payload)?.sentence {\n', '        guard !stopped else { return }\n        pending.append(.paste(ScreenPasteItem(text: payload, turn: "", dialog: nil, revision: "")))\n        if let sentence = ScreenPasteRule.refusal(payload)?.sentence {\n')
  },
  {
    id: 'ai32',
    rule: 'ai',
    what: 'takeBatch merging a paste into the keys',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('        guard case .key(let first)? = pending.first else { return [] }\n', '        guard let first = pending.first.flatMap({ if case .key(let k) = $0 { k } else { KeyItem.typed("x") } }) else { return [] }\n')
  },
  // (aj) the field takes iOS's own paste and puts nothing in itself.
  {
    id: 'aj20',
    rule: 'aj',
    what: 'paste(_:) refused again, so Command-V takes nothing',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('    static let refused: Set<Selector> = [\n', '    static let refused: Set<Selector> = [\n        #selector(UIResponderStandardEditActions.paste(_:)),\n')
  },
  {
    id: 'aj21',
    rule: 'aj',
    what: 'the field\'s paste written into its own text',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        guard let payload = UIPasteboard.general.string else { return }\n        onPaste?(payload)\n', '        guard let payload = UIPasteboard.general.string else { return }\n        text = payload\n        onPaste?(payload)\n')
  },
  {
    id: 'aj22',
    rule: 'aj',
    what: 'pasteAndMatchStyle let in',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        #selector(UIResponderStandardEditActions.pasteAndMatchStyle(_:)),\n', '')
  },
  // (al) the clipboard read only by iOS's own paste.
  {
    id: 'al30',
    rule: 'al',
    what: 'a UIAction titled Paste that reads the clipboard (raises iOS\'s alert, §2.1 arm y)',
    file: () => `${APP}/Screens/ScreenTextInput.swift`,
    edit: (src) => src.replace('        let paste = UICommand(title: Copy.paste, image: UIImage(systemName: "doc.on.clipboard"), action: #selector(UIResponderStandardEditActions.paste(_:)))\n', '        let paste = UIAction(title: Copy.paste, image: UIImage(systemName: "doc.on.clipboard")) { [weak self] _ in self?.events.paste(UIPasteboard.general.string ?? "") }\n')
  },
  {
    id: 'al31',
    rule: 'al',
    what: 'Paste offered with no word from the page that the Mac takes one',
    file: () => `${APP}/Screens/ScreenTextInput.swift`,
    edit: (src) => src.replace('        guard events.pasteOffered() else { return UIMenu(children: [copy]) }\n', '')
  },
  {
    id: 'al32',
    rule: 'al',
    what: 'the clipboard read unasked as the content is laid out',
    file: () => `${APP}/Screens/ScreenTextInput.swift`,
    edit: (src) => src.replace('    override func paste(_ sender: Any?) {\n', '    func peek() -> String? { UIPasteboard.general.string }\n\n    override func paste(_ sender: Any?) {\n')
  },
  {
    id: 'al33',
    rule: 'al',
    what: 'hasStrings asked outside canPerformAction',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('    override func paste(_ sender: Any?) {\n', '    var holds: Bool { UIPasteboard.general.hasStrings }\n\n    override func paste(_ sender: Any?) {\n')
  },
  {
    id: 'al34',
    rule: 'al',
    what: 'Paste before Copy in the menu',
    file: () => `${APP}/Screens/ScreenTextInput.swift`,
    edit: (src) => src.replace('        return UIMenu(children: [copy, paste])\n', '        return UIMenu(children: [paste, copy])\n')
  },
  {
    id: 'al35',
    rule: 'al',
    what: 'Paste offered over an empty clipboard (no hasStrings)',
    file: () => `${APP}/Screens/ScreenTextInput.swift`,
    edit: (src) => src.replace('            return events.pasteOffered() && UIPasteboard.general.hasStrings\n', '            return events.pasteOffered()\n')
  },
  // (av8) the marker spelled once.
  {
    id: 'av30',
    rule: 'av',
    what: 'markerOf\'s guard loosened, so somebody else\'s code reads as Tortie\'s',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('              let fp = marker.fp, let markerPin = Base64URL.decode(fp), markerPin.count == 32,\n              marker.dk != nil, marker.dx != nil else { return nil }', '              true else { return nil }')
  },
  {
    id: 'av31',
    rule: 'av',
    what: 'markerOf asked from a third place',
    file: () => `${APP}/Door/Pairing.swift`,
    edit: (src) => src.replace('    static func readsAsCode(_ payload: String) -> Bool {\n', '    static func peek(_ payload: String) -> Bool { markerOf(payload) != nil }\n\n    static func readsAsCode(_ payload: String) -> Bool {\n')
  },
  // (ay) Remove in End's place in the ⋯.
  {
    id: 'ay30',
    rule: 'ay',
    what: 'Remove taken out of the ⋯ (the parent\'s menu)',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('                } else if let removal {\n                    RemoveMenuItem(drawing: removal) {\n                        guard removal.confirm != nil else { return }\n                        removeAsked = true\n                    }\n                }\n', '                }\n')
  },
  {
    id: 'ay31',
    rule: 'ay',
    what: 'Remove drawn with an owner check\'s glyph',
    file: () => `${APP}/Screens/Remove.swift`,
    edit: (src) => src.replace('        Button(Copy.remove, role: .destructive) {\n            ask()\n        }\n', '        Button(role: .destructive) { ask() } label: { Label(Copy.remove, systemImage: "faceid") }\n')
  },
  {
    id: 'ay32',
    rule: 'ay',
    what: 'Remove\'s confirmation inside the menu\'s items',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('        .removeConfirmation(model: end?.remove, drawing: removal, isPresented: $removeAsked, reread: reread)\n', '').replace('                    RemoveMenuItem(drawing: removal) {\n', '                    RemoveMenuItem(drawing: removal) {\n                        removeAsked = true\n                    }\n                    .removeConfirmation(model: end?.remove, drawing: removal, isPresented: $removeAsked, reread: reread)\n                    RemoveMenuItem(drawing: removal) {\n')
  },
  // (az) the sample's Remove and paste stay on the phone.
  {
    id: 'az50',
    rule: 'az',
    what: 'the sample\'s Remove reaching the paired reader\'s door client',
    file: () => `${APP}/Sample/SampleReader.swift`,
    edit: (src) => src.replace('    func remove(_ sessionId: String) async -> RemoveResult {\n        await world.removeEnded(sessionId)\n    }\n', '    func remove(_ sessionId: String) async -> RemoveResult {\n        let client: DoorClient? = nil\n        _ = client\n        return await world.removeEnded(sessionId)\n    }\n')
  },
  {
    id: 'az51',
    rule: 'az',
    what: 'the sample\'s paste echo kept in UserDefaults',
    file: () => `${APP}/Sample/SampleReader.swift`,
    edit: (src) => src.replace('    func paste(_ text: String, turn: String, dialog: String?) async -> PasteResult {\n', '    func paste(_ text: String, turn: String, dialog: String?) async -> PasteResult {\n        UserDefaults.standard.set(text, forKey: "p348")\n')
  },
  // (p) the paste's payload watched to the pairing-code refusal.
  {
    id: 'p30',
    rule: 'p',
    what: 'the paste\'s read bound to a name nobody watches',
    file: () => `${APP}/Screens/ScreenKeyField.swift`,
    edit: (src) => src.replace('        guard let payload = UIPasteboard.general.string else { return }\n        onPaste?(payload)\n', '        guard let clip = UIPasteboard.general.string else { return }\n        onPaste?(clip)\n')
  },
  {
    id: 'p31',
    rule: 'p',
    what: 'the paste kept on the key sender before its refusal',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('    func paste(_ payload: String) {\n        guard !stopped else { return }\n', '    func paste(_ payload: String) {\n        lastPaste = payload\n        guard !stopped else { return }\n')
  },
  // (t) the hostile door's Phase 348 arms.
  {
    id: 't50',
    rule: 't',
    what: 'a Remove arm dropped from the hostile door',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n  'remove-late': \{[^\n]*\},/, '')
  },
  {
    id: 't51',
    rule: 't',
    what: 'a paste arm counting two POSTs, a paste split',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace("'paste-cut': { what: 'a paste\\'s connection cut after its request was read', ends: 'sentence', paste: 'answer', posts: 1,", "'paste-cut': { what: 'a paste\\'s connection cut after its request was read', ends: 'sentence', paste: 'answer', posts: 2,")
  },
  // (v) a Remove's line and a paste's always a sentence.
  {
    id: 'v50',
    rule: 'v',
    what: 'removeSentence answering String?',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('    static func removeSentence(for result: RemoveResult) -> String {\n', '    static func removeSentence(for result: RemoveResult) -> String? {\n')
  },
  {
    id: 'v51',
    rule: 'v',
    what: 'pasteSentence with a default, so a new case draws a line nobody chose',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('        case .noAnswer:\n            return Copy.endNoAnswer\n        case .notSent(let failure):\n            return failure == .cancelled ? Copy.pasteNotTaken : sentence(for: failure)\n', '        default:\n            return Copy.endNoAnswer\n')
  },
  // ---- Phase 349: rename from the phone (build/p349/SPEC.md §7.3) ----------
  // (bd) A SESSION'S NAME, one plant per clause.
  {
    id: 'bd1a',
    rule: 'bd',
    what: 'a SwiftUI TextField in the Rename sheet, which cannot turn smart punctuation off',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('                    NameField(text: $model.text, identifier: ID.renameField, label: Copy.sortName, focusOnAppear: true) {\n', '                    TextField(Copy.sortName, text: $model.text)\n                    NameField(text: $model.text, identifier: ID.renameField, label: Copy.sortName, focusOnAppear: true) {\n')
  },
  {
    id: 'bd1b',
    rule: 'bd',
    what: 'a second UITextField in the app',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: append('let p349SecondField = UITextField()\n')
  },
  {
    id: 'bd2a',
    rule: 'bd',
    what: 'smart quotes left on in the name field',
    file: () => `${APP}/Screens/NameField.swift`,
    edit: (src) => src.replace('        field.smartQuotesType = .no\n', '')
  },
  {
    id: 'bd3a',
    rule: 'bd',
    what: 'an identifier chained on New session\'s NameField (D18: it replaces the field\'s own)',
    file: () => `${APP}/Screens/StartSheet.swift`,
    edit: (src) => src.replace('            NameField(text: name, identifier: ID.startName, label: Copy.sortName, focusOnAppear: false) {}\n', '            NameField(text: name, identifier: ID.startName, label: Copy.sortName, focusOnAppear: false) {}\n                .accessibilityIdentifier(ID.startName)\n')
  },
  {
    id: 'bd4a',
    rule: 'bd',
    what: 'the name cap raised past the Mac\'s 120',
    file: () => `${APP}/Screens/NameField.swift`,
    edit: (src) => src.replace('    static let maxUnits = 120\n', '    static let maxUnits = 200\n')
  },
  {
    id: 'bd4b',
    rule: 'bd',
    what: 'the cap not held as he types',
    file: () => `${APP}/Screens/NameField.swift`,
    edit: (src) => src.replace('            NameField.takes(field.text ?? "", range, string)\n', '            true\n')
  },
  {
    id: 'bd5a',
    rule: 'bd',
    what: 'a row\'s Rename menu drawn while End these takes taps',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) => src.replace('            if let rename, row.rename, !(batch?.takesTaps ?? false) {\n', '            if let rename, row.rename {\n')
  },
  {
    id: 'bd5b',
    rule: 'bd',
    what: 'a second item in a row\'s long-press menu',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) => src.replace('                .accessibilityIdentifier(names.rowRename(row.id))\n', '                .accessibilityIdentifier(names.rowRename(row.id))\n                Button(Copy.endTop) {}\n')
  },
  {
    id: 'bd6a',
    rule: 'bd',
    what: 'U+FEFF dropped from the phone\'s trim, which the Mac\'s trim takes',
    file: () => `${APP}/Screens/NameField.swift`,
    edit: (src) => src.replace('0x3000, 0xFEFF\n', '0x3000\n')
  },
  {
    id: 'bd6b',
    rule: 'bd',
    what: 'the bidi isolates no longer refused in a name',
    file: () => `${APP}/Screens/NameField.swift`,
    edit: (src) => src.replace(', 0x2066...0x2069, 0x2028, 0x2029:', ', 0x2028, 0x2029:')
  },
  {
    id: 'bd7a',
    rule: 'bd',
    what: 'the renamer called outside its runner, a second rename per press',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('        guard canSave else { return }\n', '        guard canSave else { return }\n        Task { _ = await renamer.rename(sessionId, name: text) }\n')
  },
  {
    id: 'bd7b',
    rule: 'bd',
    what: 'a retry around the rename',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('        return await renamer.rename(target, name: name)\n', '        for _ in 0..<2 { _ = await renamer.rename(target, name: name) }\n        return nil\n')
  },
  {
    id: 'bd8a',
    rule: 'bd',
    what: 'Save name drawn on while the Mac\'s rule refuses the name',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('                        Button(Copy.saveName) { model.save(reread: reread) }\n                            .disabled(!model.canSave)\n', '                        Button(Copy.saveName) { model.save(reread: reread) }\n')
  },
  {
    id: 'bd8b',
    rule: 'bd',
    what: 'Save on for the name the session already holds',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('\n            && !NameRule.trimmed(text).utf8.elementsEqual(held.utf8)', '')
  },
  {
    id: 'bd9a',
    rule: 'bd',
    what: 'the named Create\'s name read after the start, not fixed at the press',
    file: () => `${APP}/Screens/Start.swift`,
    // The use is edited with the declaration, so the clone's Start.swift still reads as Swift.
    edit: allOf(['        let pendingName: String? = renames && !NameRule.trimmed(name).isEmpty ? name : nil\n', ''], ['pendingName: pendingName, reread: reread', 'pendingName: renames ? name : nil, reread: reread'])
  },
  {
    id: 'bd9b',
    rule: 'bd',
    what: 'the named Create opened before its rename answered',
    file: () => `${APP}/Screens/Start.swift`,
    edit: (src) => src.replace('                    let renaming = Task {\n', '                    opened(session.id, session.name, nil)\n                    let renaming = Task {\n')
  },
  {
    id: 'bd10a',
    rule: 'bd',
    what: 'a row\'s rename read leniently, so a broken offer reads as none',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('        rename = try c.decodeIfPresent(Bool.self, forKey: .rename) ?? false\n', '        rename = (try? c.decodeIfPresent(Bool.self, forKey: .rename)) ?? false\n')
  },
  {
    id: 'bd10b',
    rule: 'bd',
    what: 'the Sessions answer\'s renames read strictly, so a fault in it fails the list',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('        renames = (try? c.decodeIfPresent(Bool.self, forKey: .renames)) == true\n', '        renames = try c.decodeIfPresent(Bool.self, forKey: .renames) ?? false\n')
  },
  // (ab) the eighth write.
  {
    id: 'ab50',
    rule: 'ab',
    what: 'the rename body built outside signedPost',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('    func rename(_ sessionId: String, name: String, door: PairedDoor) async -> RenameResult {\n', '    func peekRename() -> RenameBody { RenameBody(name: "", session: "", write: "") }\n\n    func rename(_ sessionId: String, name: String, door: PairedDoor) async -> RenameResult {\n')
  },
  {
    id: 'ab51',
    rule: 'ab',
    what: 'a lock key on the rename body (D6: the last rename wins)',
    file: () => `${APP}/Door/DoorClient.swift`,
    edit: (src) => src.replace('struct RenameBody: Encodable, Sendable {\n    let name: String\n', 'struct RenameBody: Encodable, Sendable {\n    let expect: String = ""\n    let name: String\n')
  },
  // (ac) a rename asks no owner check.
  {
    id: 'ac60',
    rule: 'ac',
    what: 'the owner check named in the Rename sheet (his ruling, "Only for End")',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('@MainActor\nprotocol RenameRegistry: AnyObject {', 'struct P349Check {\n    let check: any OwnerCheck\n}\n\n@MainActor\nprotocol RenameRegistry: AnyObject {')
  },
  // (ad) one rename per press, stopped when the app leaves.
  {
    id: 'ad40',
    rule: 'ad',
    what: 'Save name\'s rename runner never registered',
    file: () => `${APP}/Screens/SessionName.swift`,
    edit: (src) => src.replace('        registry?.registerRename(runner)\n', '')
  },
  {
    id: 'ad41',
    rule: 'ad',
    what: 'wentAway stopping no rename',
    file: () => `${APP}/App/TortieApp.swift`,
    edit: (src) => src.replace('        for runner in liveRenames {\n            runner.stop()\n        }\n', '')
  },
  {
    id: 'ad42',
    rule: 'ad',
    what: 'the named Create\'s rename registered after its task starts',
    file: () => `${APP}/Screens/Start.swift`,
    edit: allOf(['                    renameRegistry?.registerRename(runner)\n', ''], ['                    runner.task = renaming\n', '                    runner.task = renaming\n                    renameRegistry?.registerRename(runner)\n'])
  },
  // (ay) Rename, the ⋯'s second item.
  {
    id: 'ay40',
    rule: 'ay',
    what: 'Rename taken out of the ⋯ (the parent\'s menu)',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace(/\n {16}if let rename \{\n[\s\S]*?\.accessibilityIdentifier\(ID\.terminalMenuRename\)\n {16}\}/, '')
  },
  {
    id: 'ay41',
    rule: 'ay',
    what: 'the ⋯\'s Rename with no identifier',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('                    .accessibilityIdentifier(ID.terminalMenuRename)\n', '')
  },
  {
    id: 'ay42',
    rule: 'ay',
    what: 'no Rename sheet for the ⋯\'s Rename',
    file: () => `${APP}/Screens/SessionScreen.swift`,
    edit: (src) => src.replace('        .sheet(item: $renaming) { asked in\n            SessionNameSheet(model: asked.model, reread: { _ = await reread() })\n        }\n', '')
  },
  // (az) the sample's rename stays on the phone.
  {
    id: 'az60',
    rule: 'az',
    what: 'the sample\'s rename reaching the paired reader\'s door client',
    file: () => SAMPLE_READER,
    edit: (src) => src.replace('    func rename(_ sessionId: String, name: String) async -> RenameResult {\n        .notTaken\n    }\n', '    func rename(_ sessionId: String, name: String) async -> RenameResult {\n        let client: DoorClient? = nil\n        _ = client\n        return .notTaken\n    }\n')
  },
  {
    id: 'az61',
    rule: 'az',
    what: 'a second renamer member declared beside a type the sample uses',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: append('extension DoorWriting {\n    var renamer: (any DoorRenaming)? { nil }\n}\n')
  },
  // (ba) a rename goes to the Mac whose space drew it.
  {
    id: 'ba20',
    rule: 'ba',
    what: 'a session route renaming through the Mac on screen, not its own reader',
    file: () => TORTIE_APP,
    edit: (src) => src.replace('                    line: line, rename: app.renameSetup(reader)\n', '                    line: line, rename: app.reader.flatMap { app.renameSetup($0) }\n')
  },
  // (t) the hostile door's rename arms.
  {
    id: 't60',
    rule: 't',
    what: 'a rename arm dropped from the hostile door',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/\n  'rename-answer-no-echo': \{[^\n]*\},/, '')
  },
  {
    id: 't61',
    rule: 't',
    what: 'a renames key arm that lets a POST through',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/('rename-key-null': \{[^\n]*?rename: 'key', )posts: 0,/, '$1posts: 1,')
  },
  // (v) a rename's line always a sentence, and End's seed never empty.
  {
    id: 'v60',
    rule: 'v',
    what: 'renameSentence with a default, so a new case draws a line nobody chose',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('        case .noAnswer:\n            return Copy.endNoAnswer\n        case .notSent(let failure):\n            return failure == .cancelled ? Copy.renameNotTaken : sentence(for: failure)\n', '        default:\n            return Copy.endNoAnswer\n')
  },
  {
    id: 'v61',
    rule: 'v',
    what: 'a done rename drawn in another word than the Mac\'s Rename',
    file: () => `${APP}/Screens/DoorWords.swift`,
    edit: (src) => src.replace('            guard answer.outcome != .done else { return Copy.rename }\n', '            guard answer.outcome != .done else { return Copy.saveName }\n')
  },
  {
    id: 'v62',
    rule: 'v',
    what: 'EndModel seeding its line with no test that it is not empty',
    file: () => `${APP}/Screens/EndBar.swift`,
    // Re-anchored on its guard, the seed read through a pattern: gate:background reads a quoted assignment as one.
    edit: (src) => src.replace(/ {8}if let line, !line\.isEmpty \{\n( {12}self\.line\s=\sline\n) {8}\}\n/, (_, seed) => seed.slice(4))
  },
  // (bb) New session's Name, and the line a named Create opens with.
  {
    id: 'bb4c',
    rule: 'bb',
    what: 'a second NameField in New session',
    file: () => START_SHEET,
    edit: (src) => src.replace('            NameField(text: name, identifier: ID.startName, label: Copy.sortName, focusOnAppear: false) {}\n', '            NameField(text: name, identifier: ID.startName, label: Copy.sortName, focusOnAppear: false) {}\n            NameField(text: name, identifier: ID.startName, label: Copy.sortName, focusOnAppear: false) {}\n')
  },
  {
    id: 'bb5b',
    rule: 'bb',
    what: 'renames read inside start\'s read',
    file: () => CONTRACT_SWIFT,
    edit: (src) => src.replace('        renames = (try? c.decodeIfPresent(Bool.self, forKey: .renames)) == true\n', '        renames = (try? c.decodeIfPresent(PocketSessionsStart.self, forKey: .start)) != nil && (try? c.decodeIfPresent(Bool.self, forKey: .renames)) == true\n')
  },
  {
    id: 'bb9c',
    rule: 'bb',
    what: 'the opened page\'s line dropped on the way to the route',
    file: () => TORTIE_APP,
    edit: (src) => src.replace('        push(.session(mac: mac, id: id, name: name, line: line), on: .sessions)\n', '        push(.session(mac: mac, id: id, name: name), on: .sessions)\n')
  },
  // ---- Phase 350: scroll back a full-screen agent from the phone (build/p350/SPEC.md §7.4) ----
  // (be) A FULL-SCREEN PAGE, one plant per clause.
  {
    id: 'be1a',
    rule: 'be',
    what: 'a second target on the scroll view\'s pan',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        panGestureRecognizer.addTarget(self, action: #selector(pulled(_:)))\n', '        panGestureRecognizer.addTarget(self, action: #selector(pulled(_:)))\n        panGestureRecognizer.addTarget(self, action: #selector(pulled(_:)))\n')
  },
  {
    id: 'be1b',
    rule: 'be',
    what: 'a recogniser of its own for the pull, in place of the pan\'s own',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        panGestureRecognizer.addTarget(self, action: #selector(pulled(_:)))\n', '        let pull = UIPanGestureRecognizer(target: self, action: #selector(pulled(_:)))\n        addGestureRecognizer(pull)\n')
  },
  {
    id: 'be2a',
    rule: 'be',
    what: 'the pull writing the offset back to where it began',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('            if let key { actions?.page(key) }\n', '            if let key { actions?.page(key) }\n            contentOffset = CGPoint(x: contentOffset.x, y: pullStart)\n')
  },
  {
    id: 'be3a',
    rule: 'be',
    what: 'the travel at 30 pt, which a drag the pan read as 30 pt past the edge would page (M3)',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('    static let travel: CGFloat = 44\n', '    static let travel: CGFloat = 30\n')
  },
  {
    id: 'be3b',
    rule: 'be',
    what: 'the rule asked while the finger is still down',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        case .ended:\n            let offered = picture?.pages', '        case .changed, .ended:\n            let offered = picture?.pages')
  },
  {
    id: 'be4a',
    rule: 'be',
    what: 'a pull the pinch ran during that may page',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('        guard offered, touches == 1, !pinched, !selected else { return nil }\n', '        guard offered, touches == 1, !selected else { return nil }\n')
  },
  {
    id: 'be4b',
    rule: 'be',
    what: 'a pull with a selection held that may page (M3: such a drag pans)',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('selected: pullSelected || selection != nil, offered: offered', 'selected: false, offered: offered')
  },
  {
    id: 'be4c',
    rule: 'be',
    what: 'an offer that never asks whether the screen asks',
    file: () => `${APP}/Screens/ScreenScroller.swift`,
    edit: (src) => src.replace('let offered = picture?.pages == true && picture?.typable == true && picture?.asking == false\n', 'let offered = picture?.pages == true && picture?.typable == true\n')
  },
  {
    id: 'be5a',
    rule: 'be',
    what: 'the sender paging a picture that asks',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace(', drawn.pages, drawn.typable, !drawn.asking else { return }\n        pending.append(.key(.key(key)))', ', drawn.pages, drawn.typable else { return }\n        pending.append(.key(.key(key)))')
  },
  {
    id: 'be5b',
    rule: 'be',
    what: 'a page sending the Terminal back to live, which a full-screen picture has no history to leave',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace(', drawn.pages, drawn.typable, !drawn.asking else { return }\n        pending.append(.key(.key(key)))', ', drawn.pages, drawn.typable, !drawn.asking else { return }\n        onSend?()\n        pending.append(.key(.key(key)))')
  },
  {
    id: 'be5c',
    rule: 'be',
    what: 'a page waiting behind a write sent though the picture stopped offering pages',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace('        while case .key(.key(let name))? = pending.first, name.isPage, !(drawn.pages && !drawn.asking) {\n            pending.removeFirst()\n        }\n', '')
  },
  {
    id: 'be6a',
    rule: 'be',
    what: 'pages decoded strictly, so every answer from a Mac older than 350 is refused',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('        pages = try c.decodeIfPresent(Bool.self, forKey: .pages) ?? false\n', '        pages = try c.decode(Bool.self, forKey: .pages)\n')
  },
  {
    id: 'be7a',
    rule: 'be',
    what: 'a word said by a page',
    file: () => `${APP}/Screens/ScreenKeys.swift`,
    edit: (src) => src.replace(', drawn.pages, drawn.typable, !drawn.asking else { return }\n        pending.append(.key(.key(key)))', ', drawn.pages, drawn.typable, !drawn.asking else { return }\n        line = Copy.screenWaitForRedraw\n        pending.append(.key(.key(key)))')
  },
  // (ai6) the 37 names in the contract's order, Page Up and Page Down last.
  {
    id: 'ai60',
    rule: 'ai',
    what: 'the two page keys put first in ScreenKeyName',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => {
      const pages = '    case pageUp = "PPage"\n    case pageDown = "NPage"\n';
      const head = 'enum ScreenKeyName: String, CaseIterable, Sendable {\n';
      return src.includes(pages) && src.includes(head) ? src.replace(pages, '').replace(head, `${head}${pages}`) : src;
    }
  },
  {
    id: 'ai61',
    rule: 'ai',
    what: 'Page Up and Page Down swapped in ScreenKeyName',
    file: () => `${APP}/Door/Contract.swift`,
    edit: (src) => src.replace('    case pageUp = "PPage"\n    case pageDown = "NPage"\n', '    case pageDown = "NPage"\n    case pageUp = "PPage"\n')
  },
  // (az) the sample takes the two names and draws nothing for them.
  {
    id: 'az70',
    rule: 'az',
    what: 'the sample\'s page branch taken out, so a page falls to another key\'s echo',
    file: () => `${APP}/Sample/SampleWorld.swift`,
    edit: (src) => src.replace(/\n[ \t]*\} else if name == \.pageUp \|\| name == \.pageDown \{\n(?:[ \t]*\/\/[^\n]*\n)*[ \t]*continue(?=\n)/, '')
  },
  {
    id: 'az71',
    rule: 'az',
    what: 'a page echoed on the sample\'s prompt',
    file: () => `${APP}/Sample/SampleWorld.swift`,
    edit: (src) => src.replace(/(\} else if name == \.pageUp \|\| name == \.pageDown \{\n(?:[ \t]*\/\/[^\n]*\n)*[ \t]*)continue(?=\n)/, '$1session.echo.add("~", room: room)')
  },
  // (t) the hostile door's two page arms.
  {
    id: 't70',
    rule: 't',
    what: 'a page arm that lets a POST through',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/('pages-absent': \{[^\n]*?pagesFlag: 'absent', )posts: 0,/, '$1posts: 1,')
  },
  {
    id: 't71',
    rule: 't',
    what: 'the refused pages arm read as a picture drawn',
    file: () => 'build/p316/hostile-door.mjs',
    edit: (src) => src.replace(/('pages-not-boolean': \{[^\n]*?)ends: 'sentence', (pagesFlag: 'not-boolean',)/, "$1ends: 'drawn', $2")
  },
  // ---------------------------------------------------------------------------
  // PHASE 381 (build/p381/SPEC.md §8.5): (bf), the joins on the phone, one
  // plant per clause, each red on (bf).
  // ---------------------------------------------------------------------------
  {
    id: 'bf1a',
    rule: 'bf',
    what: 'a second word for the joins',
    file: () => `${APP}/Screens/SessionsChoices.swift`,
    edit: (src) => src.replace('enum SessionsWith: String, CaseIterable, Sendable, Codable {\n    case shared\n}', 'enum SessionsWith: String, CaseIterable, Sendable, Codable {\n    case shared\n    case all\n}')
  },
  {
    id: 'bf1b',
    rule: 'bf',
    what: 'the word written into the sessions target bare, not through queryValue',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace('if let with = query.with { target += "&with=\\(queryValue(with.rawValue))" }', 'if let with = query.with { target += "&with=\\(with.rawValue)" }')
  },
  {
    id: 'bf2a',
    rule: 'bf',
    what: 'a blocked read that does not ask for the joins',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace('target: Self.blockedTarget(.shared), door: door)', 'target: Self.blockedTarget(nil), door: door)')
  },
  {
    id: 'bf2b',
    rule: 'bf',
    what: 'the blocked target appending the word with &, a target with no ?',
    file: () => DOOR_CLIENT_SWIFT,
    edit: (src) => src.replace('if let with { target += "?with=\\(queryValue(with.rawValue))" }', 'if let with { target += "&with=\\(queryValue(with.rawValue))" }')
  },
  {
    id: 'bf3a',
    rule: 'bf',
    what: 'the Sessions model remembering that a Mac refused the word',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('final class SessionsModel: EndBatchList {\n', 'final class SessionsModel: EndBatchList {\n    private var joinsRefused = false\n')
  },
  {
    id: 'bf3b',
    rule: 'bf',
    what: 'the word dropped after any failure, not only a refusal',
    file: () => SESSIONS_SCREEN,
    edit: (src) => src.replace('            plain.with = nil\n            return plain\n        case .draw:\n            return nil\n', '            plain.with = nil\n            return plain\n        case .draw:\n            var plain = query\n            plain.with = nil\n            return plain\n')
  },
  {
    id: 'bf4a',
    rule: 'bf',
    what: 'a level read behind try?, an unknown word read as this Mac\'s own row',
    file: () => CONTRACT_SWIFT,
    edit: (src) => src.replace('shared = try c.decodeIfPresent(SharedLevel.self, forKey: .shared)', 'shared = try? c.decodeIfPresent(SharedLevel.self, forKey: .shared)')
  },
  {
    id: 'bf5a',
    rule: 'bf',
    what: 'End these\' circle drawn on another Mac\'s session',
    file: () => `${APP}/Screens/ListScreen.swift`,
    edit: (src) => src.replace('if let batch, batch.showsMarks, row.shared == nil {', 'if let batch, batch.showsMarks {')
  },
  {
    id: 'bf5b',
    rule: 'bf',
    what: 'the batch confirmation counting another Mac\'s session',
    file: () => `${APP}/Screens/EndBatch.swift`,
    edit: (src) => src.replace('        let rows = rows.filter { $0.shared == nil }\n', '')
  },
  {
    id: 'bf6a',
    rule: 'bf',
    what: 'the level chip in a colour of its own',
    file: () => `${APP}/Screens/Pieces.swift`,
    edit: (src) => src.replace('        Text(verbatim: Self.word(level))\n            .font(Face.badge.font)\n            .foregroundStyle(Tokens.textSecondary)', '        Text(verbatim: Self.word(level))\n            .font(Face.badge.font)\n            .foregroundStyle(Color.gray)')
  },
  {
    id: 'bf6b',
    rule: 'bf',
    what: 'the read-only line composed with the From after the tail',
    file: () => `${APP}/Style/Copy.swift`,
    edit: (src) => src.replace('sharedReadOnlyLead + from + sharedReadOnlyTail', 'sharedReadOnlyLead + sharedReadOnlyTail + from')
  },
  {
    id: 'bf7a',
    rule: 'bf',
    what: 'an alert id that takes a colon, so an alert could name another Mac\'s session',
    file: () => `${APP}/Alerts/Alerts.swift`,
    edit: (src) => src.replace('                || byte == UInt8(ascii: "-")\n', '                || byte == UInt8(ascii: "-")\n                || byte == UInt8(ascii: ":")\n')
  }
];

// ---------------------------------------------------------------------------
// The clone
// ---------------------------------------------------------------------------

let scratch = null;
const cleanup = () => {
  if (scratch !== null) {
    rmSync(scratch, { recursive: true, force: true });
    scratch = null;
  }
};
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => {
    cleanup();
    process.exit(1);
  });
}

/** A digest of every file under the working tree's ios/ plus tokens.css. */
function treeDigest() {
  const h = createHash('sha256');
  const walk = (dir) => {
    for (const e of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)) : []) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) h.update(relative(REPO, p)).update(readFileSync(p));
    }
  };
  walk(join(REPO, 'ios'));
  h.update(readFileSync(join(REPO, 'src', 'renderer', 'styles', 'tokens.css')));
  h.update(ICON_MASTER).update(readFileSync(join(REPO, ICON_MASTER)));
  return h.digest('hex');
}

function buildClone() {
  // PHASE 349: under P316_SCRATCH when the caller names one (as
  // ablation:p313's P313_SCRATCH), else /private/tmp as before. The directory
  // must exist; the clone is made inside it.
  scratch = mkdtempSync(join(process.env['P316_SCRATCH'] ?? '/private/tmp', 'p316-ablation-'));
  const clone = (from, to) => {
    const r = spawnSync('cp', ['-Rc', from, to], { encoding: 'utf8' });
    if (r.status !== 0) throw new Error(`cp -Rc ${relative(REPO, from)} failed: ${String(r.stderr).trim()}`);
  };
  for (const name of ['ios', 'src']) clone(join(REPO, name), join(scratch, name));
  // Rule (r) lays the brand master over its ground, so the clone holds it.
  mkdirSync(join(scratch, dirname(ICON_MASTER)), { recursive: true });
  clone(join(REPO, ICON_MASTER), join(scratch, ICON_MASTER));
  // build/, but never build/vendor/: whatever is vendored there is linked,
  // never copied, and no arm may plant under it (see run).
  spawnSync('mkdir', [join(scratch, 'build')]);
  for (const name of readdirSync(join(REPO, 'build'))) {
    if (name === 'vendor') continue;
    clone(join(REPO, 'build', name), join(scratch, 'build', name));
  }
  if (existsSync(join(REPO, 'build', 'vendor'))) symlinkSync(join(REPO, 'build', 'vendor'), join(scratch, 'build', 'vendor'));
  for (const name of readdirSync(REPO)) {
    if (name === 'package.json' || /^tsconfig.*\.json$/.test(name)) copyFileSync(join(REPO, name), join(scratch, name));
  }
  symlinkSync(join(REPO, 'node_modules'), join(scratch, 'node_modules'));
}

/** One run of the CLONE's own conformance:ios. */
function runGate() {
  const r = spawnSync(process.execPath, [join(scratch, 'build', 'conformance-ios.mjs'), '--json'], {
    cwd: scratch,
    encoding: 'utf8',
    timeout: 180_000
  });
  const line = String(r.stdout ?? '').split('\n').find((l) => l.startsWith('CONFORMANCE_IOS:'));
  if (line === undefined) return { ok: false, rules: null, why: `the gate printed no verdict (exit ${String(r.status)}): ${String(r.stderr ?? '').trim().slice(-300)}` };
  const parsed = JSON.parse(line.slice('CONFORMANCE_IOS:'.length));
  return { ok: true, rules: parsed.rules, scannerFixturesFailed: parsed.scannerFixturesFailed };
}

/** One arm's verdict, as a delta against the base. */
function judge(arm, base, got, relPath) {
  if (!got.ok) return { arm, verdict: 'FAIL', why: got.why };
  const wasGreen = base.rules[arm.rule]?.ok === true;
  const nowRed = got.rules[arm.rule]?.ok === false;
  const collateral = Object.entries(got.rules)
    .filter(([k, v]) => k !== arm.rule && !v.ok && base.rules[k]?.ok === true)
    .map(([k]) => k);
  // Phase 333.3: an arm that names `also` (az2, a network type in the sample)
  // proves those rules too, each green at the base and red with the plant.
  const alsoMissed = (arm.also ?? []).filter((k) => !(base.rules[k]?.ok === true && got.rules[k]?.ok === false));
  if (wasGreen && nowRed && alsoMissed.length > 0) {
    return { arm, verdict: 'FAIL', why: `(${arm.rule}) went red, but ${alsoMissed.map((k) => `(${k})`).join(', ')} did not go from green to red with the plant in ${relPath}`, file: relPath };
  }
  if (wasGreen && nowRed) {
    return { arm, verdict: 'red', why: `(${arm.rule}) went red${collateral.length > 0 ? `; also red: ${collateral.join(', ')}` : ''}`, file: relPath };
  }
  return {
    arm,
    verdict: 'FAIL',
    why: !wasGreen ? `(${arm.rule}) was already red at the base, so this arm proves nothing` : `(${arm.rule}) stayed GREEN with the plant in ${relPath}: that clause of the rule is not asserted`,
    file: relPath
  };
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const only = (process.env['P316_ONLY'] ?? '').split(',').map((s) => s.trim()).filter((s) => s !== '');
const arms = only.length === 0 ? ARMS : ARMS.filter((a) => only.includes(a.id));
const before = treeDigest();
let failed = 0;
const rows = [];
try {
  buildClone();
  const base = runGate();
  if (!base.ok) throw new Error(base.why);
  const baseRed = Object.entries(base.rules).filter(([, v]) => !v.ok).map(([k]) => k);
  say(`base: ${baseRed.length === 0 ? 'every rule green' : `red at the base: ${baseRed.join(', ')}`}${base.scannerFixturesFailed > 0 ? `; ${String(base.scannerFixturesFailed)} scanner fixture(s) failed` : ''}`);
  if (base.scannerFixturesFailed > 0) failed += 1;

  for (const arm of arms) {
    const relPath = arm.file(scratch);
    if (relPath === null) {
      failed += 1;
      rows.push({ arm, verdict: 'FAIL', why: 'no file in the tree to plant into; the arm has lost its anchor' });
      continue;
    }
    const path = join(scratch, relPath);
    if (relPath === 'build/vendor' || relPath.startsWith('build/vendor/')) {
      failed += 1;
      rows.push({ arm, verdict: 'FAIL', why: `${relPath} is under build/vendor/, which the clone LINKS to the working tree; no arm plants there` });
      continue;
    }
    if (arm.create === true) {
      if (existsSync(path)) {
        failed += 1;
        rows.push({ arm, verdict: 'FAIL', why: `${relPath} already exists, so planting it as a new file proves nothing` });
        continue;
      }
      // A new file under a folder the tree does not have (the Tailnet folder
      // Phase 330 deleted) makes that folder, and the folder goes with it.
      let made = dirname(path);
      while (!existsSync(dirname(made)) && dirname(made) !== made) made = dirname(made);
      const madeFolder = existsSync(dirname(path)) ? null : made;
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, arm.edit(''));
      let got;
      try {
        got = runGate();
      } finally {
        rmSync(path, { force: true });
        if (madeFolder !== null) rmSync(madeFolder, { recursive: true, force: true });
      }
      if (existsSync(path)) {
        failed += 1;
        rows.push({ arm, verdict: 'FAIL', why: `the planted ${relPath} was not removed from the clone` });
        continue;
      }
      rows.push(judge(arm, base, got, relPath));
      if (rows[rows.length - 1].verdict !== 'red') failed += 1;
      continue;
    }
    if (!existsSync(path)) {
      failed += 1;
      rows.push({ arm, verdict: 'FAIL', why: `${relPath} does not exist; the arm has lost its anchor` });
      continue;
    }
    const original = readFileSync(path);
    // A `bytes` arm edits the file's bytes (a PNG); every other arm its text.
    const edited = arm.remove === true ? null : arm.bytes === true ? arm.edit(original) : arm.edit(original.toString('utf8'));
    if (arm.bytes === true ? edited !== null && Buffer.compare(edited, original) === 0 : edited === original.toString('utf8')) {
      failed += 1;
      rows.push({ arm, verdict: 'FAIL', why: `the edit changed nothing in ${relPath}; its anchor is gone, so this rule is no longer proved` });
      continue;
    }
    if (edited === null) rmSync(path);
    else writeFileSync(path, edited);
    let got;
    try {
      got = runGate();
    } finally {
      writeFileSync(path, original);
    }
    const back = sha(readFileSync(path));
    const worktree = existsSync(join(REPO, relPath)) ? sha(readFileSync(join(REPO, relPath))) : null;
    if (back !== sha(original) || (worktree !== null && worktree !== back)) {
      failed += 1;
      rows.push({ arm, verdict: 'FAIL', why: `${relPath} was not put back byte for byte in the clone` });
      continue;
    }
    rows.push(judge(arm, base, got, relPath));
    if (rows[rows.length - 1].verdict !== 'red') failed += 1;
  }
} catch (err) {
  failed += 1;
  say(`the run threw: ${String(err?.message ?? err)}`);
} finally {
  cleanup();
}

for (const row of rows) {
  process.stdout.write(`${row.verdict === 'red' ? 'ok  ' : 'FAIL'} ${row.arm.id.padEnd(3)} (${row.arm.rule}) ${row.arm.what}: ${row.why}\n`);
}
const after = treeDigest();
if (after !== before) {
  failed += 1;
  say('THE WORKING TREE MOVED during the run. This script never writes there, so another builder did, and these readings are of a moving tree; run it again.');
}
const rulesProved = new Set(rows.filter((r) => r.verdict === 'red').map((r) => r.arm.rule));
if (only.length === 0) {
  for (const rule of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'n', 'o', 'p', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'aa', 'ab', 'ac', 'ad', 'ae', 'af', 'ag', 'ah', 'ai', 'aj', 'ak', 'al', 'am', 'an', 'ao', 'ap', 'aq', 'ar', 'as', 'at', 'au', 'av']) {
    if (!rulesProved.has(rule)) {
      failed += 1;
      say(`rule (${rule}) has no arm that turned it red, so nothing here proves it can fail`);
    }
  }
  // Phase 337.1's rules, Phase 337.3's ((aw), (ax), (ay)), Phase 333.3's (az) and Phase 345's (ba); (av) is Phase 333.1's and joins here when it lands.
  // Phase 348's (bc), and Phase 349's (bd).
  for (const rule of ['ar', 'as', 'at', 'au', 'aw', 'ax', 'ay', 'az', 'ba', 'bb', 'bc', 'bd']) {
    if (!rulesProved.has(rule)) {
      failed += 1;
      say(`rule (${rule}) has no arm that turned it red, so nothing here proves it can fail`);
    }
  }
}
if (failed > 0) {
  say(`FAIL: ${String(failed)} problem(s). ${String(rows.filter((r) => r.verdict === 'red').length)} of ${String(arms.length)} arms red on their own rule.`);
  process.exit(1);
}
say(
  `PASS: ${String(arms.length)} of ${String(arms.length)} arms red on the rule that owns them, ` +
    `${only.length === 0 ? 'every rule (a) to (z) and (aa) to (bd) proved able to fail' : 'the named arms only (a full run is what proves every rule)'}, the clone removed, the working tree unmoved.`
);
