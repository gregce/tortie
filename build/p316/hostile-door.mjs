#!/usr/bin/env node
/**
 * build/p316/hostile-door.mjs — a door that is not Tortie's, for `probe:p316`'s
 * attack (Phase 316.2, build/p316/SPEC.md §4 S2, Method B), speaking the
 * Phase 330 wire (build/p330/SPEC.md §4.6 to §4.8).
 *
 * WHY IT EXISTS. The phone app draws a person's words from a network answer it
 * must not trust. Tortie's own door never sends a 10 MiB row, an unknown
 * status word, pages that go backwards, a chunked body or two lengths, so the
 * only way to see what the app does with one is a door that does. Paired
 * through the DEBUG payload injection and dialled through the DEBUG endpoint
 * (`-TortieDebugDoorEndpoint 127.0.0.1:<port>`, which keeps the code's NAME as
 * the TLS server name and the `Host`), the app is pointed at this door instead
 * of the Mac's, and every arm must end in a DRAWN SENTENCE with the app's
 * process still alive and no half-drawn screen. The honest arm is in the same
 * table: a door that refuses everything proves a client that is off, so the
 * control must draw the list.
 *
 * WHAT IT IS, from Phase 330. TLS 1.3 only, under a key issued by Tortie's own
 * src/main/pocket/tls.ts for the code's made-up `.ts.net` name, asking every
 * client for a certificate. `/pair` checks the presentation's proof, answers
 * `pending` first and `allowed` with a client certificate (issued by tls.ts's
 * `issueClientCertificate` over the phone's client key) after, and every
 * request event records the SNI, the `Host` and the client key the handshake
 * presented, so the probe can hold the app to mutual TLS and to its name.
 *
 * THE ARMS (`serve --arm <name>`):
 *   honest           the control. The answers `ios/TortieTests/Fixtures/vectors.json`
 *                    holds, composed by the SHIPPING route composer, with the
 *                    conversation paged honestly for any `to` and `limit`
 *
 *   THE LIST ARMS answer the FIRST signed `/v1/blocked` honestly and every one
 *   after it with their hostile body, so the app pairs, draws the list, and
 *   meets the body on its pull to refresh (Phase 316.2's fix round):
 *   huge-row         one row whose question is 10 MiB
 *   malformed        not JSON
 *   missing-fields   rows lacking fields the contract requires
 *   never-completes  its headers and part of a body, then nothing, forever
 *
 *   THE HTTP ARMS (Phase 330, SPEC §6.4 (t)): the phone's HTTP/1.1 reader is
 *   hand-written and bounded, so each of these is written as RAW BYTES on the
 *   TLS socket, on the list's refresh like the list arms:
 *   chunked          `Transfer-Encoding: chunked`, a well-formed chunked body
 *   no-length        no `Content-Length`, the body ended by the close
 *   two-lengths      two `Content-Length` headers
 *   over-cap         a `Content-Length` of 3 MiB, over the phone's 2 MiB
 *   huge-header      one 20 KiB header line, over the phone's 16 KiB
 *   not-http11       an `HTTP/1.0` status line
 *   early-close      a `Content-Length` twice what is sent, then the close
 *   not-json         a 200 whose `Content-Type` is `text/plain`
 *
 *   unknown-status   a status word the Mac never says (drawn as main wrote it)
 *   unknown-dot      a dot name that is not one of the five (a neutral ring)
 *   wrong-key        the TLS key is not the one the QR pins: the app must stop at
 *                    the handshake, and the door must have served 0 requests
 *   pair-word        `/pair` answers a word that is not pending, allowed or refused
 *   pages-backwards  the older page's indexes go forwards again
 *   pages-overlap    the older page repeats the newest page's first turn
 *   more-forever     `more: true` on an older page that adds nothing
 *   more-negative    `more: true` forever, every page as long as the `limit`
 *   long-ask         the newest turn's ask is one 4,000-character word (drawn
 *                    whole, not refused: it is a legal answer)
 *
 *   THE MARKDOWN ARMS (Phase 316.6, build/p3166/SPEC.md §7.3). Each answers
 *   the pairing and the list honestly and serves a conversation whose answers
 *   are somebody else's markdown, one per turn, and each must END DRAWN:
 *   md-hostile       every ios/TortieTests/Fixtures/markdown/fixtures.json
 *                    fixture whose `hostile` names it, then every built
 *                    recipe that fits, one per turn, under 1.5 MiB together
 *   md-huge          the two 5 MiB recipes (`fence-5mb`, `line-5mb`), each
 *                    cut so the page holding both fits a 1.8 MiB answer
 *   `{{MD3}}` in a fixture is the probe's loopback listener, handed in as
 *   `--md3 127.0.0.1:<port>` (127.0.0.1:9 when none is), which must count
 *   0 connections: nothing an answer names is fetched.
 *
 *   THE WRITE ARMS (Phase 317, build/p317/SPEC.md §7.5 EH and §6.3 (t)). Each
 *   answers the pairing, the list and the session honestly, the session's row
 *   offering End with the Mac's own confirmation (the vectors' `endConfirm`,
 *   or the SHIPPING `endSessionConfirm` over the row when the vectors carry
 *   none), and answers the ONE `POST /v1/end` a press sends in its own way.
 *   Every write is counted, so the probe holds the app to exactly one POST per
 *   press, and every one is verified over its method, its path and its body:
 *   write-other-id         a 200 whose write id is not the one sent
 *   write-malformed-empty  a 200 `refused` `malformed` echoing `""`, the
 *                          Mac's own answer to a body it could not read: the
 *                          door's `unreadable` sentence is drawn
 *   write-unknown-outcome  a 200 with an outcome word the Mac never says
 *   write-cut              the connection cut after the request was read
 *   write-late             no answer for longer than the phone's 15 s
 *   write-404              a 404 with no body, the door's own refusal
 *   write-malformed        a 200 that is not JSON
 *   write-cut-reread-refused  the write cut, then every read after it
 *                          refused: the READ's own consequence is drawn, and
 *                          a signed read refused 404 is a pairing the Mac no
 *                          longer answers, so the app lands on Pairing (the
 *                          fix round: the verify measured it there, where this
 *                          row had said the list); never `Your Mac did not
 *                          answer. This is the session as it reads now.`,
 *                          which would be false
 *   write-unreachable-offer   the session's row offers no End, only the Mac's
 *                          `END_UNREACHABLE_TITLE` under an End drawn off:
 *                          no press is possible, so no POST may arrive
 *   Each names where it ends (`at`), the Copy.swift words it may end in
 *   (`expect`), the door sentences (`door`, keys of the shipping
 *   `POCKET_WRITE_SENTENCES`) and the words it must never draw (`never`).
 *
 *   THE REPLY ARMS (Phase 318, build/p318/SPEC.md §7.7 RH and §6.3 (t)). Each
 *   answers the pairing, the list and the session honestly, the session
 *   carrying a reply offer: a press arm's session WAITS, its options
 *   pressable under a made-up question id and mark (the vectors'
 *   `session-waiting`), and a message arm's session sits at its prompt with
 *   `canSay` true (the vectors' `session-talk`). It answers the ONE
 *   `POST /v1/choose` or `POST /v1/say` a press or a Send sends in its own way,
 *   counted and verified over its body like End's:
 *   reply-other-id          a 200 to a press whose write id is not the one sent
 *   reply-refused-changed   a 200 `refused` `changed` to a press, with the
 *                           Mac's own LIFECYCLE_SESSION_CHANGED: drawn as said
 *   reply-unknown-reason    a 200 `refused` to a message with a reason word the
 *                           Mac never says: no answer, and his words kept
 *   reply-cut               a message's connection cut after its request was
 *                           read: the no-answer line, over a read that came back
 *   reply-cut-reread-refused  a message cut, then every read refused: the
 *                           read's own consequence, Pairing, never the
 *                           no-answer line
 *   reply-404               a 404 with no body to a press: not taken
 *   reply-late              no answer to a message for longer than 15 s
 *   reply-say-done          a 200 `done` to a message: `Sent`, the box empty
 *   Each names its verb, where it ends (`at`), the Copy.swift words it may end
 *   in (`expect`), the Mac's own sentences (`mac`, constants of
 *   src/shared/lifecycle-words.ts or src/shared/reply-copy.ts) and the words it
 *   must never draw (`never`).
 *
 * THE SCREEN ARMS (Phase 337, build/p337/SPEC.md §7.8 PSH and §6.4 (t)).
 * Every arm answers `GET /v1/screen` and `POST /v1/keys` now: the honest
 * screen is the vectors' `screen-sample` answer, which the SHIPPING
 * `screenOf` re-composed from the sample the shipping composer wrote, its
 * revision moving only when the door is told to (`screen-next` on a served
 * door's stdin, or `nextScreen()`), a `since` that is current held 2 s and
 * answered `unchanged`; and an honest keys write is counted, verified over its
 * body and answered `done`. The screen arms answer the FIRST `/v1/screen`
 * honestly, so the Screen draws, and meet the phone's NEXT read their way:
 *   screen-run-past-cols        a run whose cells pass `cols`
 *   screen-style-out-of-range   a run whose style index is past the table
 *   screen-colour-not-hex       a style colour that is not `#rrggbb`
 *   screen-cols-513             `cols` 513, over the contract's 512
 *   screen-cursor-y-rows        `cursor.y` equal to `rows`
 *   screen-unchanged-with-screen  `unchanged: true` with a screen carried
 *   screen-chunked              the answer chunked, as raw bytes
 *   screen-never-answers        no answer, for longer than the phone's 15 s
 *   THE KEPT LINES (D25, §Attack A12): the answer is honest, the line is not:
 *   screen-kept-closed          the kept connection closed after its first
 *                               answer: the read asked once more, and drawn
 *   screen-stray-answer         a SECOND, unasked answer written on the kept
 *                               line after the first: the line closed, the
 *                               stray never drawn
 *   screen-connection-close     the first answer says `Connection: close`:
 *                               the next read on a new line
 *   THE KEYS (D17, D30): one POST per batch, answered its own way:
 *   keys-404                    a 404 with no body: not taken
 *   keys-other-id               a 200 whose write id is not the one sent
 * Each names where it ends (`at`) and the Copy.swift words it may end in
 * (`expect`); a keys arm counts its POSTs (`posts`). Every `/v1/screen` and
 * `/v1/keys` event carries the connection's own serial, so the probe can count
 * handshakes against reads and say which line carried which request.
 *
 * THE SCROLLBACK ARMS (Phase 337.1, build/p3371/SPEC.md §7.8 PSH and §6.4
 * (t), names pinned there). Every arm's honest screen now carries a history,
 * `depth` HOSTILE_HISTORY_DEPTH and `space` HOSTILE_SPACE, and every arm
 * answers `GET /v1/scrollback` (the six names, each once, signed) with a page
 * of that history, numbered lines `L000001 …` (build/p3371/history-stand-in.mjs's
 * own spelling) cut to the `wrap` asked, one style. The scrollback arms answer
 * the Screen honestly and their PAGES their own way, so each must end with the
 * live terminal drawn and the app in the foreground:
 *   scrollback-extra-rows   every page carries ten rows more than asked
 *   scrollback-from         every page's `from` is one past the one asked
 *   scrollback-colour       every page's style colour is not `#rrggbb`
 *   scrollback-overlap-lie  the first page honest; every page after it a lie
 *                           in every row, so the overlap rows are not the
 *                           held rows: the moved line drawn, nothing more asked
 *   scrollback-space        every page names another space than the live
 *                           picture's: the moved line drawn, nothing more asked
 *   scrollback-chunked      every page chunked, as raw bytes
 *   scrollback-never        no page ever answered, past the phone's 15 s: asked
 *                           again after the back-off, the live rows still drawn
 *   scrollback-404          every page a 404 with no body
 *   scrollback-fill-moved   (Phase 337.3, build/p3373/SPEC.md §7.3) the FIRST
 *                           page answered `moved` with the Mac's own sentence
 *                           (src/shared/screen-copy.ts SCROLLBACK_MOVED, as
 *                           main's absence carries it), every later one
 *                           honest: the Terminal's fill at open is refused, so
 *                           following draws no line and no history row and
 *                           asks nothing more over a still screen (D8), and a
 *                           drag then pages honestly
 * Each names where it ends (`at`) and the Copy.swift words it may end in
 * (`expect`); `retried` marks an arm whose page must be asked again after its
 * back-off, `stops` one after which no page may be asked, and `fillOnce` the
 * arm whose one hostile page is the fill's at open. Every
 * `/v1/scrollback` event carries the ask's numbers and the connection's own
 * serial, never a row.
 *
 * THE SESSIONS READ (Phase 316.7, build/p3167/SPEC.md §9.5). Every arm now
 * answers `GET /v1/sessions` too, because the Sessions tab reads it first: the
 * honest answer is composed by the SHIPPING `createPocketRoutes(facts).sessions`
 * (src/main/pocket/routes.ts) over facts built from the vectors' own
 * `/v1/blocked` rows, so the rows a conversation arm opens are the rows the
 * Sessions tab draws. The list arms answer the FIRST `/v1/sessions` honestly
 * and every one after it with their hostile body, as they do `/v1/blocked`
 * (the Sessions tab's refresh meets the body; the Needs input tab's meets
 * `/v1/blocked`'s). The write arm that refuses every read after its write
 * refuses `/v1/sessions` too. The new arms:
 *   sessions-cap          the 2,000-row cap over build/p3167/seed-sessions.mts'
 *                         `cap` world (every name at the clip, the bidi name,
 *                         three `app` groups one of them on a second machine,
 *                         two machines, two agents, `omitted` above 0),
 *                         composed by the shipping composer for whatever words
 *                         the phone sends: it must END DRAWN
 *   sessions-older-mac    `/v1/sessions` refused 404, `/v1/blocked` honest: a
 *                         Mac older than this phase, which the Sessions tab
 *                         draws as today's two sections with Select
 *   sessions-older-mac-recovers   404 for every `/v1/sessions` read until the
 *                         door is told the Mac updated (`releaseSessions()`, or
 *                         the line `sessions-honest` on a served door's stdin),
 *                         honest after: a Mac updated under the phone, whose
 *                         new tab one pull brings back (SPEC §15 F6). Until the
 *                         fix round (2026-10-03) it refused only the FIRST
 *                         read, and the older face's own appear read was
 *                         answered, so the arm could never be read
 *   sessions-dup-id, sessions-group-range, sessions-split-group,
 *   sessions-count, sessions-omitted-sum, sessions-waiting-false,
 *   sessions-omitted-negative, sessions-omitted-max, sessions-asked,
 *   sessions-show-word    one malformed `/v1/sessions` body each, every read,
 *                         each refused whole by the phone (SPEC §6.4.5):
 *                         `Copy.answerUnreadable` drawn, the app alive
 * Every `/v1/sessions` request event carries `at` and, for the sessions arms,
 * the answer's ids and groups, so the probe grades what this door SENT.
 *
 * THE START ARMS (Phase 346, build/p346/SPEC.md §5.4, named in §6.4 (t)).
 * A start arm answers the pairing and every read honestly, and its
 * `/v1/sessions` carries a `start` key, last, as main spreads it: a key arm's
 * own broken key, which the phone must read as absent (D26: Sessions drawn,
 * no "+"), or the honest offer this file composes in the wire's shape
 * (`honestStartOffer`: the honest world's projects, all on this Mac, Claude
 * Code and Codex installed, the first project chosen, Claude Code the
 * default), whose ONE `POST /v1/start` a Create sends is counted, verified
 * over its body (its digest and write id in the event, never the body) and
 * answered the arm's way. Every other arm carries NO start key and answers
 * `/v1/start` 404, a Mac older than this phase, so no earlier arm moves:
 *   start-honest            the control: the honest offer (with a project on a
 *                           ready machine holding Codex alone and one on a
 *                           machine not ready) and a `done` answer naming the
 *                           door's own session, whose Terminal then opens
 *   start-key-waiting       the key says `{ state: 'waiting' }` (D9): no "+"
 *   start-key-malformed     the key's `projects` is not a list
 *   start-key-unknown-state the key's state is a word the Mac never says
 *   start-key-huge          10,000 projects, fifty times the phone's 200
 *   start-answer-wrong-verb a 200 whose verb is `end`
 *   start-answer-no-echo    a 200 whose write id is not the one sent
 *   start-answer-done-no-session  a 200 `done` with no session
 *   start-answer-refused-no-reason  a 200 `refused` with no reason
 *   start-answer-unknown-reason  a 200 `refused` with a reason word the Mac
 *                           never says and START_UNKNOWN_SENTENCE: drawn as
 *                           said (the phone reads `reason` as an OPEN word)
 *   start-answer-2mib       a 200 of 3 MiB, over the phone's 2 MiB, as bytes
 *   start-answer-chunked    a 200 with Transfer-Encoding: chunked, as bytes
 *   start-404               a 404 with no body: `Copy.startNotTaken`
 *   start-hold              the first start never answered, past the phone's
 *                           15 s (`Copy.startNoAnswer`, and `Try again`); the
 *                           second answered `done`, and its body must be the
 *                           first's byte for byte, the same write id
 *   start-remote            (Phase 346's fix round, NP4) the honest offer, its
 *                           project on the READY machine picked and that
 *                           machine's one agent pressed: the body must name
 *                           that project and that agent (its event says which,
 *                           and which place the offer put the project in), and
 *                           the `done` opens the made session's Terminal. The
 *                           Mac half of a start on a machine is probe:p346's S3
 * Each names where it ends (`at`), the Copy.swift words it may end in
 * (`expect`), how many POSTs it may read (`posts`) and, for `doorSentence`,
 * that its line is this door's own sentence.
 *
 * THE PHASE 348 ARMS (build/p348/SPEC.md §4.2, §4.6, §7.2, named for
 * conformance:ios (t)), in a table of their own, P348_ARMS, so probe:p316's
 * hostile group, which drives every HOSTILE_ARMS row that is not a write, a
 * reply or a start by default, never grades one as a read:
 *   remove-*                a session ENDED (the sample's words, End offering
 *                           nothing, no Screen) whose /v1/session carries the
 *                           SHIPPING `removeSessionConfirm` over it as
 *                           `removeConfirm`; the ONE `POST /v1/remove` its
 *                           press sends counted, verified over its body and
 *                           answered the arm's way: `remove-honest` done (the
 *                           session then leaves every list and its own read
 *                           answers 404), `remove-other-id`, `-wrong-verb`,
 *                           `-refused-no-reason`, `-unknown-reason` (drawn as
 *                           its sentence, an OPEN word), `-refused-changed`
 *                           (the Mac's LIFECYCLE_SESSION_CHANGED), `-404`,
 *                           `-cut`, `-late` and `-chunked`; and two offers
 *                           that draw no Remove: `remove-confirm-malformed`
 *                           (no confirmLabel: the answer refused whole) and
 *                           `remove-offer-absent` (a Mac older than 348, or
 *                           one whose Allow waits)
 *   paste-*                 the Terminal's picture carries `paste: true` and
 *                           is typable; the ONE `POST /v1/paste` a paste sends
 *                           is counted, verified over its body (the event
 *                           names its text's byte count, never the text) and
 *                           answered the arm's way: `paste-honest` done,
 *                           `-404`, `-other-id`, `-wrong-verb`,
 *                           `-unknown-reason`, `-refused-character` and
 *                           `-refused-machine` (the Mac's own words), `-cut`,
 *                           `-late` and `-chunked`
 *   screen-paste-flag-*     the picture says the Mac takes no paste, each its
 *                           own way (`-absent`, `-false`, `-not-typable`), so
 *                           the menu is Copy alone and no POST may arrive; or
 *                           a flag of another type (`-string`), which refuses
 *                           the picture on the phone's second read
 *   wraps-*                 every picture (`-out-of-range`, `-descending`,
 *                           `-not-list`, `-negative`, `-huge`) or page
 *                           (`-page-last-row`, `-page-not-list`) carries marks
 *                           the phone must read as NONE, never as a failed
 *                           answer: the Terminal stays drawn
 *   age-note-*              every list answer (`/v1/blocked`, `/v1/sessions`)
 *                           carries an age note no foot may draw (item 4,
 *                           §10.2's method): `-long`, 2,048 bytes with line
 *                           breaks, which build 11 draws and this phase's app
 *                           does not; `-empty`, the `''` a Mac of this phase
 *                           sends, under which build 11 keeps its empty 14 pt
 *                           band (§2.6). Both draw the list
 * Every other arm answers `/v1/remove` and `/v1/paste` 404 and offers no
 * Remove, a Mac older than this phase.
 *
 * THE PHASE 349 ARMS (build/p349/SPEC.md §4.4 step 7, named for
 * conformance:ios (t)), in a table of their own, P349_ARMS, for the reason
 * P348_ARMS has one. Each answers the pairing and every read honestly but its
 * one break, its world OFFERING Rename: every /v1/blocked row and the
 * session's own answer carry `rename: true` after `end`, every /v1/sessions
 * row carries it as the shipping composer writes it, the Sessions answer
 * carries `renames: true` before `start`, and `start` is the honest offer, so
 * the "+" is drawn:
 *   rename-key-*            the Sessions answer's `renames` is not a Boolean
 *                           `true` (`-not-boolean` the string "true", `-null`,
 *                           `-huge` a list of 10,000 trues): read as false,
 *                           so New session draws no Name, the "+" stays and
 *                           the list is drawn
 *   rename-row-not-boolean  every Sessions row's `rename` is the string
 *                           "true" on the tab's refresh, its first read
 *                           honest: the list reads unreadable, as the
 *                           `missing-fields` arm does
 *   rename-blocked-row-not-boolean
 *                           the same for every /v1/blocked row, pairing's
 *                           read honest: the Needs input list reads
 *                           unreadable
 *   rename-detail-not-boolean
 *                           the session's own answer's `rename` is the
 *                           string "true": the session reads unreadable
 *   rename-answer-*         the ONE `POST /v1/rename` a Save sends is
 *                           counted, verified over its body (its digest, its
 *                           write id and its name's length in UTF-16 units in
 *                           the event, never the name) and answered in a
 *                           shape this write cannot take: `-wrong-verb`,
 *                           `-no-echo`, `-done-no-name` and
 *                           `-name-when-refused`, each read as no answer
 *                           (`Copy.endNoAnswer`, over a read of the session
 *                           that came back after it); or `-unknown-reason`, an
 *                           OPEN word, drawn as this door's own sentence
 *   rename-404              a 404 with no body, the door's own refusal
 *                           (`Copy.renameNotTaken`)
 * Twelve, and none of Start's `refused-no-reason`, `2mib`, `chunked` or
 * `hold` (a stated narrowing). Every other arm answers `/v1/rename` 404 and
 * offers no Rename, a Mac older than this phase.
 *
 * THE PHASE 350 ARMS (build/p350/SPEC.md §4.4 step 7, named for
 * conformance:ios (t) and probe:p316's PG6 and PGH), in a table of their own,
 * P350_ARMS, for the reason P348_ARMS has one. Each answers the pairing and
 * every read honestly but its picture, a program's view on the ALTERNATE
 * screen that takes keys, with no history, which a Mac of this phase would
 * offer `pages: true` on, offering none:
 *   pages-absent            no `pages` key, a Mac older than this phase: the
 *                           Terminal drawn, and a pull sends no page
 *   pages-not-boolean       `pages` null on the first picture (no offer,
 *                           drawn), then 1 and the string "true" in turn on
 *                           every one after it, each refused whole as a paste
 *                           that is not a Boolean is: the line over the kept
 *                           picture, which offers no page
 * Neither lets a pull send a page (`posts: 0`); every /v1/screen event names
 * what `pages` carried (`pagesSent`). No other arm's picture carries `pages`.
 *
 * The ATS arm (a SOCKS5 stand-in dialling 100.64.0.1) left with TailscaleKit in
 * Phase 330: the phone has no tailnet and no ATS exception any more.
 *
 * A SECOND MAC (Phase 345, build/p345/SPEC.md §5.3). `probe:p345` keeps this
 * door beside two real Macs, so two flags and one arm of a table of its own:
 *   --name <host>    the public name its code names and its key is issued
 *                    for, refused unless it is a `.ts.net` name the phone
 *                    accepts (lowercase labels, as DoorEndpoint.isPublicName);
 *                    HOSTILE_NAME when absent
 *   --alerts         its `pending` says `{"state":"pending","alerts":true}`,
 *                    which is the Mac's word that it can send, so the phone
 *                    asks iOS and presents its alert address here
 *   twin             (SECOND_MAC_ARMS, never HOSTILE_ARMS, whose every row
 *                    probe:p316 drives by default) the honest door, which on a
 *                    line on its stdin LISTS ANOTHER MAC'S SESSION IDS under
 *                    its own name (`twin-mirror <b64url>`, the base64url of a
 *                    JSON array of ids or `{ "id", "name" }`, at most 64, each
 *                    id 1 to 128 of [A-Za-z0-9._:-]), answering `/v1/blocked`,
 *                    `/v1/sessions`, `/v1/session`, `/v1/screen` and the keys
 *                    for every one of them, and REFUSES every signed read
 *                    after `twin-refuse`, as a Mac that removed the phone.
 * Every request event carries the session id it names (`sessionId`: the
 * `id` of a read's query, the `session` of a write's body), beside the SNI
 * and the client key pin it already carried.
 *
 * HOW IT RUNS. As its OWN PROCESS under the pinned tsx: `probe:p316` starts it
 * with `spawn`, reads one `P316_DOOR:{…}` line (the port, the pin, the QR
 * payload the app is handed), reads `P316_DOOR_EVENT:{…}` lines as requests
 * arrive, and ends it in a `finally`. It ends itself on SIGTERM, SIGINT,
 * SIGHUP, and when its stdin closes, so a parent that dies cannot orphan it.
 *
 * `--self-test` drives every arm with build/p316/node-phone.mjs — no Simulator
 * — and asserts the door serves what the arm claims, reading the HTTP arms'
 * answers as raw bytes.
 *
 * LOOPBACK ONLY: every listener binds 127.0.0.1. It logs no key, no signature
 * and no body: an event names the method, the path, the arm, the signature's
 * verdict as one word, the status, the byte count, the SNI and Host it saw and
 * the client key pin the handshake presented. The name in its QR is made up.
 *
 *   node build/p316/hostile-door.mjs --self-test
 *   node build/p316/hostile-door.mjs serve --arm honest      (under tsx; the probe does this)
 *   node build/p316/hostile-door.mjs serve --arm md-hostile --md3 127.0.0.1:<port>
 *   node build/p316/hostile-door.mjs serve --arm twin --name p345-studio.tail99999.ts.net --alerts
 */

import { spawnSync } from 'node:child_process';
import { X509Certificate, createHash, createPrivateKey, generateKeyPairSync, randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer as createHttpsServer } from 'node:https';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tsxCli } from '../ts-runner.mjs';
import { lineOf as historyLineOf } from '../p3371/history-stand-in.mjs';
import {
  adoptCertificate,
  b64u,
  bindingOf,
  challengeOf,
  clientKeyPinOf,
  doorFrom,
  fingerprintOf,
  hostIsPublicName,
  makePhone,
  openPresentation,
  pageBack,
  pairAnswerOf,
  pairThrough,
  phoneIdOf,
  pinOfPem,
  present,
  proofTextOf,
  readOffer,
  rawExchange,
  sealPresentation,
  signedGet,
  signedHeaders,
  signedPost,
  verifySigned,
  writeBodyOf,
  ANSWER_MAX_BYTES,
  SESSIONS_BUDGET_BYTES,
  SESSIONS_MAX_ROWS,
  askedOf,
  readSessions,
  sessionsAnswerProblems,
  sessionsBudgetBytes,
  sessionsTarget,
  screenRead,
  screenAnswerProblems,
  screenRowText,
  screenTarget,
  scrollbackAnswerProblems,
  scrollbackRead,
  scrollbackTarget,
  sendKeys,
  signedHeadersFor,
  startAnswerOf,
  startSession,
  // Phase 348: the two writes and the picture's two keys, read the phone's way.
  removeSession,
  pasteText,
  removeAnswerOf,
  pasteAnswerOf,
  // Phase 349: the rename, its answer, a row's offer and the Sessions answer's key, each read the phone's way.
  renameSession,
  renameAnswerOf,
  rowRenameOf,
  sessionsRenamesOf,
  screenPasteOf,
  screenWrapsOf,
  scrollbackWrapsOf
} from './node-phone.mjs';

const HERE = fileURLToPath(import.meta.url);
const ROOT = resolve(dirname(HERE), '..', '..');
const TAG = '[p316 hostile door]';
const INNER = 'P316_HOSTILE_INNER';
const J = JSON.stringify;

/** The made-up public name the hostile door's code names. No resolver has ever answered it. */
export const HOSTILE_NAME = 'p316-hostile.tail00000.ts.net';
/** The public port its code names. The app dials the loopback port through the DEBUG endpoint instead. */
export const HOSTILE_PUBLIC_PORT = 8443;

/**
 * The arms, and what each expects the app to end in. An arm that ends in a
 * sentence names WHERE it is drawn (`at`, an accessibility identifier from
 * ios/Tortie/Screens/Identifiers.swift) and WHICH it is (`expect`, the names of
 * the `Copy.swift` words it may be), so the probe judges the sentence itself
 * and not merely that one was drawn. `list: true` marks a list arm: its
 * hostile body waits for the list's second read. `raw: true` marks an HTTP arm
 * written as bytes.
 */
export const HOSTILE_ARMS = Object.freeze({
  honest: { what: 'the control: an honest door', ends: 'drawn' },
  'huge-row': { what: 'a 10 MiB row on the list\'s refresh', ends: 'sentence', list: true, at: 'list-failure', expect: ['answerTooLarge'] },
  // DRAWN, NOT REFUSED (integrator, Phase 316.2): the status word and its title
  // are main's own words, which the phone draws and computes nothing from.
  'unknown-status': { what: 'a status word the Mac never says, drawn as main wrote it', ends: 'drawn' },
  'unknown-dot': { what: 'a dot name that is not one of the five, drawn as a neutral ring', ends: 'drawn' },
  'wrong-key': { what: 'a public key that does not match the pin', ends: 'sentence', at: 'pairing-line', expect: ['keyMismatch'] },
  'pair-word': { what: 'a /pair answer that is not one of its three words', ends: 'sentence', at: 'pairing-line', expect: ['pairAnswerUnknown'] },
  'pages-backwards': { what: 'older pages whose indexes go forwards again', ends: 'sentence', at: 'conversation-older-line', expect: ['earlierTurnsUnreadable'] },
  'pages-overlap': { what: 'an older page that overlaps the newest', ends: 'sentence', at: 'conversation-older-line', expect: ['earlierTurnsUnreadable'] },
  'more-forever': { what: 'more: true on a page that adds nothing', ends: 'sentence', at: 'conversation-older-line', expect: ['earlierTurnsUnreadable'] },
  'more-negative': { what: 'more: true forever, indexes below zero', ends: 'sentence', at: 'conversation-older-line', expect: ['earlierTurnsUnreadable'] },
  'long-ask': { what: 'a 4,000-character one-word ask', ends: 'drawn' },
  malformed: { what: 'an answer that is not JSON, on the list\'s refresh', ends: 'sentence', list: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'missing-fields': { what: 'rows missing fields the contract requires, on the list\'s refresh', ends: 'sentence', list: true, at: 'list-failure', expect: ['answerUnreadable'] },
  // The client's 15 s limit, then the list's own words for it.
  'never-completes': { what: 'an answer that never completes, on the list\'s refresh', ends: 'sentence', list: true, at: 'list-failure', expect: ['macDidNotAnswer'] },
  // THE HTTP ARMS (Phase 330, SPEC §4.12.3 and §6.4 (t)). The phone's reader
  // turns each into `malformed`, `unexpectedStatus` or `tooLarge`, and its
  // words for those are `answerUnreadable` and `answerTooLarge`.
  chunked: { what: 'Transfer-Encoding: chunked on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'no-length': { what: 'no Content-Length, ended by the close, on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'two-lengths': { what: 'two Content-Length headers on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'over-cap': { what: 'a Content-Length of 3 MiB on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerTooLarge'] },
  'huge-header': { what: 'a 20 KiB header on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable', 'answerTooLarge'] },
  'not-http11': { what: 'an HTTP/1.0 status line on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'early-close': { what: 'a Content-Length twice what is sent, then the close, on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  'not-json': { what: 'a 200 whose Content-Type is text/plain on the list\'s refresh', ends: 'sentence', list: true, raw: true, at: 'list-failure', expect: ['answerUnreadable'] },
  // THE MARKDOWN ARMS (Phase 316.6): somebody else's markdown, one answer per
  // turn, and the conversation must end drawn.
  'md-hostile': { what: 'every hostile markdown fixture and every built one that fits, one per turn, under 1.5 MiB together', ends: 'drawn', md: true },
  'md-huge': { what: 'the two 5 MiB fixtures, each cut so their page fits a 1.8 MiB answer', ends: 'drawn', md: true },
  // THE WRITE ARMS (Phase 317, SPEC §7.5 EH). One POST per press, each answered
  // its own way; the line under the End bar is what the probe grades.
  'write-other-id': { what: 'a 200 to the End whose write id is not the one sent', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], door: [], never: [] },
  'write-malformed-empty': { what: 'a 200 refused malformed echoing an empty id, the Mac\'s own answer to a body it could not read', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: [], door: ['unreadable'], never: ['endNoAnswer'] },
  'write-unknown-outcome': { what: 'a 200 to the End with an outcome word the Mac never says', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], door: [], never: [] },
  'write-cut': { what: 'the End\'s connection cut after its request was read', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], door: [], never: [] },
  'write-late': { what: 'no answer to the End for longer than the phone\'s 15 s', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], door: [], never: [] },
  'write-404': { what: 'a 404 with no body to the End, the door\'s own refusal', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNotTaken'], door: [], never: ['endNoAnswer'] },
  'write-malformed': { what: 'a 200 to the End that is not JSON', ends: 'sentence', write: true, posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], door: [], never: [] },
  'write-cut-reread-refused': { what: 'the End cut after its request, then every read refused', ends: 'pairing', write: true, posts: 1, at: 'screen-pairing', expect: [], door: [], never: ['endNoAnswer'] },
  'write-unreachable-offer': { what: 'a session row whose End is unreachable, with the Mac\'s title under an End drawn off', ends: 'drawn', write: true, posts: 0, at: 'session-end-line', expect: [], door: [], never: ['endNoAnswer', 'endNotTaken'], title: 'unreachable' },
  // THE REPLY ARMS (Phase 318, SPEC §7.7 RH). One POST per press or Send, each
  // answered its own way; the line under the options or the box is graded.
  'reply-other-id': { what: 'a 200 to a press whose write id is not the one sent', ends: 'sentence', reply: true, verb: 'choose', posts: 1, at: 'session-reply-line', expect: ['endNoAnswer'], mac: [], never: [] },
  'reply-refused-changed': { what: 'a 200 refused changed to a press, with the Mac\'s own sentence', ends: 'sentence', reply: true, verb: 'choose', posts: 1, at: 'session-reply-line', expect: [], mac: ['LIFECYCLE_SESSION_CHANGED'], never: ['endNoAnswer'] },
  'reply-unknown-reason': { what: 'a 200 refused to a message with a reason word the Mac never says', ends: 'sentence', reply: true, verb: 'say', posts: 1, at: 'session-message-line', expect: ['endNoAnswer'], mac: [], never: ['replySent'], kept: true },
  'reply-cut': { what: 'a message\'s connection cut after its request was read', ends: 'sentence', reply: true, verb: 'say', posts: 1, at: 'session-message-line', expect: ['endNoAnswer'], mac: [], never: ['replySent'], kept: true },
  'reply-cut-reread-refused': { what: 'a message cut after its request, then every read refused', ends: 'pairing', reply: true, verb: 'say', posts: 1, at: 'screen-pairing', expect: [], mac: [], never: ['endNoAnswer', 'replySent'] },
  'reply-404': { what: 'a 404 with no body to a press, the door\'s own refusal', ends: 'sentence', reply: true, verb: 'choose', posts: 1, at: 'session-reply-line', expect: ['replyNotTaken'], mac: [], never: ['endNoAnswer'] },
  'reply-late': { what: 'no answer to a message for longer than the phone\'s 15 s', ends: 'sentence', reply: true, verb: 'say', posts: 1, at: 'session-message-line', expect: ['endNoAnswer'], mac: [], never: ['replySent'], kept: true },
  'reply-say-done': { what: 'a 200 done to a message: Sent, and the box empty', ends: 'sentence', reply: true, verb: 'say', posts: 1, at: 'session-message-line', expect: ['replySent'], mac: [], never: ['endNoAnswer'], cleared: true },
  // THE SESSIONS ARMS (Phase 316.7, build/p3167/SPEC.md §9.5). `sessions` marks
  // them; `floor: true` names the ones probe:p316 also drives on iOS 18.3 by
  // default. A malformed arm's `breaks` names the refusal of §6.4.5 its body
  // must meet, which the self-test reads back through the node phone's own
  // re-derivation (`sessionsAnswerProblems`).
  'sessions-cap': { what: 'the 2,000-row cap: every name at the clip, the bidi name, three app groups one elsewhere, two machines, two agents, omitted above 0', ends: 'drawn', sessions: 'cap', floor: true },
  'sessions-older-mac': { what: 'a Mac older than this phase: /v1/sessions refused 404, /v1/blocked honest', ends: 'older', sessions: 'missing', floor: true },
  'sessions-older-mac-recovers': { what: 'a Mac updated under the phone: /v1/sessions 404 until the probe says the Mac updated, honest after', ends: 'recovers', sessions: 'missing-first', floor: true },
  'sessions-dup-id': { what: 'a /v1/sessions row id twice', ends: 'sentence', sessions: 'malformed', breaks: 'listed twice', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-group-range': { what: 'a /v1/sessions row whose group is outside groups', ends: 'sentence', sessions: 'malformed', breaks: 'is outside groups', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-split-group': { what: 'a /v1/sessions group whose rows are not together under Project', ends: 'sentence', sessions: 'malformed', breaks: 'not together', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-count': { what: 'a /v1/sessions group whose count is not its drawn rows plus its omitted', ends: 'sentence', sessions: 'malformed', breaks: 'drawn row(s) plus', at: 'list-failure', expect: ['answerUnreadable'], floor: true },
  'sessions-omitted-sum': { what: '/v1/sessions groups whose omitted sum above the top-level omitted', ends: 'sentence', sessions: 'malformed', breaks: 'omitted sum to', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-waiting-false': { what: 'a /v1/sessions group reading waiting false over a waiting row', ends: 'sentence', sessions: 'malformed', breaks: 'waiting false', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-omitted-negative': { what: 'a /v1/sessions omitted below zero', ends: 'sentence', sessions: 'malformed', breaks: 'omitted -1', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-omitted-max': { what: 'a /v1/sessions omitted of Int.max', ends: 'sentence', sessions: 'malformed', breaks: 'omitted 9223372036854776000', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-asked': { what: 'a /v1/sessions answer to another question', ends: 'sentence', sessions: 'malformed', breaks: 'is not the question sent', at: 'list-failure', expect: ['answerUnreadable'] },
  'sessions-show-word': { what: 'a /v1/sessions answer with a Show word the Mac never says', ends: 'sentence', sessions: 'malformed', breaks: 'is not a Show word', at: 'list-failure', expect: ['answerUnreadable'] },
  // THE SCREEN ARMS (Phase 337, build/p337/SPEC.md §7.8 PSH). The first
  // /v1/screen read is answered honestly, so a picture is drawn; the next
  // meets the arm, and a refused answer keeps the last picture under
  // Copy.screenNotAnswering at the Screen's line.
  'screen-run-past-cols': { what: 'a /v1/screen run whose cells pass cols', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-style-out-of-range': { what: 'a /v1/screen run whose style index is past the table', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-colour-not-hex': { what: 'a /v1/screen style colour that is not #rrggbb', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-cols-513': { what: 'a /v1/screen answer of 513 columns', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-cursor-y-rows': { what: 'a /v1/screen cursor whose y is rows', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-unchanged-with-screen': { what: 'a /v1/screen answer unchanged that carries a screen', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-chunked': { what: 'a /v1/screen answer chunked', ends: 'sentence', screen: true, raw: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-never-answers': { what: 'a /v1/screen read never answered, past the phone\'s 15 s', ends: 'sentence', screen: true, at: 'screen-line', expect: ['screenNotAnswering'] },
  'screen-kept-closed': { what: 'the kept connection closed after its first answer: the read asked once more on a new line', ends: 'drawn', screen: true, at: 'screen-grid', expect: [], kept: 'closed' },
  'screen-stray-answer': { what: 'a second, unasked answer on the kept line after the first: the line closed, the stray never drawn', ends: 'drawn', screen: true, at: 'screen-grid', expect: [], kept: 'stray' },
  'screen-connection-close': { what: 'the first /v1/screen answer says Connection: close: the next read on a new line', ends: 'drawn', screen: true, at: 'screen-grid', expect: [], kept: 'close' },
  'keys-404': { what: 'a 404 with no body to a keys write', ends: 'sentence', screen: true, keys: true, posts: 1, at: 'screen-line', expect: ['replyNotTaken'] },
  'keys-other-id': { what: 'a 200 to a keys write whose write id is not the one sent', ends: 'sentence', screen: true, keys: true, posts: 1, at: 'screen-line', expect: ['endNoAnswer'] },
  // THE SCROLLBACK ARMS (Phase 337.1, build/p3371/SPEC.md §7.8 PSH, names
  // pinned in §6.4 (t)). The Screen is answered honestly; the pages meet the
  // arm. `scrollback` says which pages: 'every' or 'after-first'.
  // A page well formed but holding rows not asked is a page the phone does not join (ScrollbackLayout.accept,
  // build/p3371/SPEC.md §5.5.4 "anything else sets edge = .moved"), so it draws the moved line and asks no more,
  // where a page its decoder refuses (from, colour, chunked) is a read that failed and is asked again.
  'scrollback-extra-rows': { what: 'a /v1/scrollback page with ten rows more than asked', ends: 'sentence', scrollback: 'every', at: 'screen-scrollback-line', expect: ['scrollbackMoved'], stops: true },
  'scrollback-from': { what: 'a /v1/scrollback page whose from is not the one asked', ends: 'drawn', scrollback: 'every', at: 'screen-grid', expect: [], retried: true },
  'scrollback-colour': { what: 'a /v1/scrollback page whose style colour is not #rrggbb', ends: 'drawn', scrollback: 'every', at: 'screen-grid', expect: [], retried: true },
  'scrollback-overlap-lie': { what: 'an older page whose overlap rows are not the rows the phone holds', ends: 'sentence', scrollback: 'after-first', at: 'screen-scrollback-line', expect: ['scrollbackMoved'], stops: true },
  'scrollback-space': { what: 'a page of another space than the live picture', ends: 'sentence', scrollback: 'every', at: 'screen-scrollback-line', expect: ['scrollbackMoved'], stops: true },
  'scrollback-chunked': { what: 'a /v1/scrollback page chunked', ends: 'drawn', scrollback: 'every', raw: true, at: 'screen-grid', expect: [], retried: true },
  'scrollback-never': { what: 'a /v1/scrollback page never answered, past the phone\'s 15 s', ends: 'drawn', scrollback: 'every', at: 'screen-grid', expect: [], retried: true, live: true },
  'scrollback-404': { what: 'a 404 with no body to a page', ends: 'drawn', scrollback: 'every', at: 'screen-grid', expect: [] },
  // PHASE 337.3 (build/p3373/SPEC.md §7.3, D8): the fill's one page at open answered moved, every later page honest.
  'scrollback-fill-moved': { what: 'the first /v1/scrollback page answered moved with the Mac\'s sentence, every later one honest', ends: 'drawn', scrollback: 'first', at: 'screen-grid', expect: [], fillOnce: true },
  // THE START ARMS (Phase 346, build/p346/SPEC.md §5.4, named in §6.4 (t)).
  // Each answers the pairing and every read honestly, and its /v1/sessions
  // carries a `start` key: a key arm's own broken key, which the phone must
  // read as absent (no "+", Sessions drawn: `ends: 'no-plus'`, D26), or the
  // honest offer (`honestStartOffer`), whose ONE `POST /v1/start` a Create
  // sends is answered the arm's way, counted and verified over its body like
  // End's. `rawAnswer` names the HTTP shape an answer is written as; a
  // `doorSentence` arm draws this door's own sentence as the Mac's.
  'start-honest': { what: 'the control: an honest offer and a done answer, the made session\'s Terminal opened', ends: 'opened', start: 'answer', posts: 1, at: 'screen-grid', expect: [] },
  'start-key-waiting': { what: 'a /v1/sessions start key that says waiting, as a Mac that has not allowed start yet (D9)', ends: 'no-plus', start: 'key', posts: 0, at: 'screen-list', expect: [] },
  'start-key-malformed': { what: 'a /v1/sessions start key whose projects is not a list', ends: 'no-plus', start: 'key', posts: 0, at: 'screen-list', expect: [] },
  'start-key-unknown-state': { what: 'a /v1/sessions start key with a state word the Mac never says', ends: 'no-plus', start: 'key', posts: 0, at: 'screen-list', expect: [] },
  'start-key-huge': { what: 'a start offer of 10,000 projects, over the phone\'s 200', ends: 'no-plus', start: 'key', posts: 0, at: 'screen-list', expect: [] },
  'start-answer-wrong-verb': { what: 'a 200 to a start whose verb is end', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'] },
  'start-answer-no-echo': { what: 'a 200 to a start whose write id is not the one sent', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'] },
  'start-answer-done-no-session': { what: 'a 200 done to a start with no session', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'] },
  'start-answer-refused-no-reason': { what: 'a 200 refused to a start with no reason', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'] },
  'start-answer-unknown-reason': { what: 'a 200 refused to a start with a reason word the Mac never says, drawn as its sentence', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: [], doorSentence: true },
  'start-answer-2mib': { what: 'a 200 to a start of 3 MiB, over the phone\'s 2 MiB', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'], rawAnswer: 'over-cap' },
  'start-answer-chunked': { what: 'a 200 to a start with Transfer-Encoding: chunked', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNoAnswer'], rawAnswer: 'chunked' },
  'start-404': { what: 'a 404 with no body to a start, the door\'s own refusal', ends: 'sentence', start: 'answer', posts: 1, at: 'start-line', expect: ['startNotTaken'] },
  'start-hold': { what: 'no answer to a start past the phone\'s 15 s, then Try again sends the SAME write id and is answered done', ends: 'sentence', start: 'hold', posts: 2, at: 'start-line', expect: ['startNoAnswer'], again: true },
  'start-remote': { what: 'Create on the project on a ready machine with that machine\'s one agent: the body names them, and the made session\'s Terminal opens', ends: 'opened', start: 'answer', posts: 1, at: 'screen-grid', expect: [], remote: true }
});

/** The start arms, in the table's order (Phase 346). The hostile group's own loop leaves them to probe:p316's `start` group. */
export const START_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => typeof HOSTILE_ARMS[a].start === 'string'));
/** The sentence `start-answer-refused-no-reason` and `start-answer-unknown-reason` carry: this door's words, never the Mac's. */
export const START_UNKNOWN_SENTENCE = 'Your Mac said no for a reason this phone does not know. Nothing was started.';
/** The phone's bounds on an offer (SPEC D26), which equal the Mac's constants. */
export const START_BOUNDS = Object.freeze({ projects: 200, agents: 64, places: 201 });
/** The number of projects `start-key-huge` offers, fifty times the phone's bound. */
export const START_HUGE_PROJECTS = 10_000;

/** A project id the door offers, from a label: the shape of a `randomUUID()`, so the phone's body reader takes it. */
const startProjectIdOf = (label) => {
  const h = createHash('sha256').update(`p346 hostile project ${label}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
};

/**
 * PHASE 348'S ARMS, in a table of their own (build/p348/SPEC.md §4.2, §4.6,
 * §7.2, §9.3), for the reason SECOND_MAC_ARMS has one: probe:p316's hostile
 * group drives every row of HOSTILE_ARMS that is not a write, a reply or a
 * start by default and grades it as a read, and these rows are a Remove, a
 * paste, the picture's paste flag and its marks, which that group's grader
 * cannot read. probe:p316's `remove` and `paste` groups take them by name
 * (REMOVE_ARMS, PASTE_ARMS, PASTE_FLAG_ARMS, WRAPS_ARMS below), and
 * conformance:ios (t) reads each row on its one line, wherever it stands.
 */
export const P348_ARMS = Object.freeze({
  // THE REMOVE ARMS (Phase 348, build/p348/SPEC.md §4.2, §7.2, §9.3; named for
  // conformance:ios (t)). Each answers the pairing and every read honestly,
  // the session it opens ENDED (the sample's own words for one, End offering
  // nothing) and its /v1/session carrying `removeConfirm`, the SHIPPING
  // `removeSessionConfirm` over that row (`remove: 'answer'`), or a broken one
  // or none (`remove: 'offer'`). The ONE `POST /v1/remove` a confirmed press
  // sends is counted, verified over its body (its digest and write id in the
  // event, never the body) and answered the arm's way; every other arm answers
  // /v1/remove 404, a Mac older than this phase. A Remove's line is drawn
  // where End's was (`session-end-line`, D33).
  'remove-honest': { what: 'the control: the Mac\'s Remove words and a done answer; the session leaves every list after it', ends: 'list', remove: 'answer', posts: 1, at: 'screen-list', expect: [] },
  'remove-other-id': { what: 'a 200 to a Remove whose write id is not the one sent', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'] },
  'remove-wrong-verb': { what: 'a 200 to a Remove whose verb is end', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'] },
  'remove-refused-no-reason': { what: 'a 200 refused to a Remove with no reason', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'] },
  'remove-unknown-reason': { what: 'a 200 refused to a Remove with a reason word the Mac never says, drawn as its sentence', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: [], doorSentence: true },
  'remove-refused-changed': { what: 'a 200 refused changed to a Remove, with the Mac\'s own LIFECYCLE_SESSION_CHANGED', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: [], mac: ['LIFECYCLE_SESSION_CHANGED'] },
  'remove-404': { what: 'a 404 with no body to a Remove, the door\'s own refusal', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['removeNotTaken'] },
  'remove-cut': { what: 'a Remove\'s connection cut after its request was read', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'] },
  'remove-late': { what: 'no answer to a Remove for longer than the phone\'s 15 s', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'] },
  'remove-chunked': { what: 'a 200 to a Remove with Transfer-Encoding: chunked', ends: 'sentence', remove: 'answer', posts: 1, at: 'session-end-line', expect: ['endNoAnswer'], rawAnswer: 'chunked' },
  'remove-confirm-malformed': { what: 'an ended session whose removeConfirm has no confirmLabel: the session answer refused whole, no Remove drawn', ends: 'sentence', remove: 'offer', posts: 0, at: 'session-failure', expect: ['answerUnreadable'] },
  'remove-offer-absent': { what: 'an ended session with no removeConfirm, a Mac older than this phase or one whose Allow waits: no Remove drawn', ends: 'no-remove', remove: 'offer', posts: 0, at: 'screen-session', expect: [] },
  // THE PASTE ARMS (Phase 348, build/p348/SPEC.md §4.6, §7.2, §9.3). Each
  // answers the pairing and every read honestly, its Terminal's picture
  // carrying `paste: true` and typable, so the long-press menu offers Paste
  // beside Copy; the ONE `POST /v1/paste` a paste sends is counted, verified
  // over its body (digest and write id in the event, never the text) and
  // answered the arm's way, its line drawn on the Terminal's one line. Every
  // other arm answers /v1/paste 404.
  'paste-honest': { what: 'the control: a picture that takes a paste and a done answer; the Terminal stays drawn', ends: 'drawn', paste: 'answer', posts: 1, at: 'screen-grid', expect: [] },
  'paste-404': { what: 'a 404 with no body to a paste, the door\'s own refusal', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['pasteNotTaken'] },
  'paste-other-id': { what: 'a 200 to a paste whose write id is not the one sent', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['endNoAnswer'] },
  'paste-wrong-verb': { what: 'a 200 to a paste whose verb is keys', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['endNoAnswer'] },
  'paste-unknown-reason': { what: 'a 200 refused to a paste with a reason word the Mac never says, drawn as its sentence', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: [], doorSentence: true },
  'paste-refused-character': { what: 'a 200 refused character to a paste, with the Mac\'s own PASTE_CHARACTER', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: [], mac: ['PASTE_CHARACTER'] },
  'paste-refused-machine': { what: 'a 200 refused machine to a paste, with the Mac\'s own PASTE_THIS_MAC_ONLY', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: [], mac: ['PASTE_THIS_MAC_ONLY'] },
  'paste-cut': { what: 'a paste\'s connection cut after its request was read', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['endNoAnswer'] },
  'paste-late': { what: 'no answer to a paste for longer than the phone\'s 15 s', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['endNoAnswer'] },
  'paste-chunked': { what: 'a 200 to a paste with Transfer-Encoding: chunked', ends: 'sentence', paste: 'answer', posts: 1, at: 'screen-line', expect: ['endNoAnswer'], rawAnswer: 'chunked' },
  // THE PASTE FLAG ARMS (Phase 348, D30). The Terminal's picture says the Mac
  // takes no paste, each its own way, so the menu offers Copy alone and no
  // POST /v1/paste may arrive; a flag of another type refuses the picture
  // (decodeIfPresent), on the phone's second read as every Screen arm's.
  'screen-paste-flag-absent': { what: 'a picture with no paste key, a Mac older than this phase: Copy alone', ends: 'drawn', pasteFlag: 'absent', posts: 0, at: 'screen-grid', expect: [], menu: ['copy'] },
  'screen-paste-flag-false': { what: 'a picture whose paste is false: Copy alone', ends: 'drawn', pasteFlag: false, posts: 0, at: 'screen-grid', expect: [], menu: ['copy'] },
  'screen-paste-flag-not-typable': { what: 'a picture whose paste is true and typable false: Copy alone', ends: 'drawn', pasteFlag: 'untypable', posts: 0, at: 'screen-grid', expect: [], menu: ['copy'] },
  'screen-paste-flag-string': { what: 'a picture whose paste is the string "true": the picture refused on the second read, its line read and Paste never pressed (the phone keeps the last good picture, which still offers Paste, as typed keys go over it, and the Mac\'s last check decides; so its `posts: 0` is the drive\'s, not a refusal, the fix round)', ends: 'sentence', pasteFlag: 'string', posts: 0, at: 'screen-line', expect: ['screenNotAnswering'] },
  // THE WRAPS ARMS (Phase 348, D43, §4.6 step 17). Every picture (or page)
  // carries marks the phone must read as NO marks, never as a failed answer:
  // the Terminal stays drawn and Copy breaks every row, as today.
  'wraps-out-of-range': { what: 'a picture whose wraps names its last row and past it', ends: 'drawn', wraps: 'screen', at: 'screen-grid', expect: [] },
  'wraps-descending': { what: 'a picture whose wraps is not ascending', ends: 'drawn', wraps: 'screen', at: 'screen-grid', expect: [] },
  'wraps-not-list': { what: 'a picture whose wraps is a string', ends: 'drawn', wraps: 'screen', at: 'screen-grid', expect: [] },
  'wraps-negative': { what: 'a picture whose wraps holds -1', ends: 'drawn', wraps: 'screen', at: 'screen-grid', expect: [] },
  'wraps-huge': { what: 'a picture whose wraps holds 100,000 numbers', ends: 'drawn', wraps: 'screen', at: 'screen-grid', expect: [] },
  'wraps-page-last-row': { what: 'every page whose wraps names its own last row', ends: 'drawn', wraps: 'page', at: 'screen-grid', expect: [] },
  'wraps-page-not-list': { what: 'every page whose wraps is an object', ends: 'drawn', wraps: 'page', at: 'screen-grid', expect: [] },
  // THE AGE NOTE ARMS (Phase 348 item 4, build/p348/SPEC.md §4.4, §2.6, §10.2).
  // Every list answer carries a note the phone must not draw: a long one with
  // line breaks, which build 11 draws and this phase's app does not, and the
  // empty one a Mac of this phase sends, under which build 11 keeps an empty
  // 14 pt band above `read`. Every other field is the honest door's.
  'age-note-long': { what: 'every list answer carries a 2,048-byte age note with line breaks: no foot of this phase draws it, build 11 draws it whole', ends: 'drawn', ageNote: 'long', at: 'screen-list', expect: [] },
  'age-note-empty': { what: 'every list answer carries the empty age note a Mac of this phase sends: no foot draws a note, build 11 an empty band', ends: 'drawn', ageNote: 'empty', at: 'screen-list', expect: [] }
});
/** The Remove arms (Phase 348), in the table's order. */
export const REMOVE_ARMS = Object.freeze(Object.keys(P348_ARMS).filter((a) => typeof P348_ARMS[a].remove === 'string'));
/** The paste arms (Phase 348), in the table's order. */
export const PASTE_ARMS = Object.freeze(Object.keys(P348_ARMS).filter((a) => typeof P348_ARMS[a].paste === 'string'));
/** The picture's paste flag arms (Phase 348, D30), in the table's order. */
export const PASTE_FLAG_ARMS = Object.freeze(Object.keys(P348_ARMS).filter((a) => Object.hasOwn(P348_ARMS[a], 'pasteFlag')));
/** The marks arms (Phase 348, D43), in the table's order. */
export const WRAPS_ARMS = Object.freeze(Object.keys(P348_ARMS).filter((a) => typeof P348_ARMS[a].wraps === 'string'));
/** The age note arms (Phase 348 item 4), in the table's order. */
export const AGE_NOTE_ARMS = Object.freeze(Object.keys(P348_ARMS).filter((a) => typeof P348_ARMS[a].ageNote === 'string'));
/** How long `age-note-long`'s note is, in bytes of UTF-8 (§10.2: "a 2 KB note with line breaks"). */
export const AGE_NOTE_LONG_BYTES = 2_048;
/**
 * `age-note-long`'s note: printable ASCII lines, each ending in a line break,
 * cut at exactly 2,048 bytes. No Mac sends it; it is the shape a foot that
 * still drew the note would have to draw.
 */
export const AGE_NOTE_LONG = (() => {
  let note = '';
  for (let n = 1; Buffer.byteLength(note, 'utf8') < AGE_NOTE_LONG_BYTES; n += 1) note += `Line ${String(n)} of a note no Mac of Phase 348 sends: a wait is timed from when Tortie first saw it.\n`;
  return note.slice(0, AGE_NOTE_LONG_BYTES);
})();
/** A list answer with an age note arm's note in it (Phase 348 item 4); any other arm's answer as it was. */
export function p348AgeNote(arm, answer) {
  const kind = P348_ARMS[arm]?.ageNote;
  if (kind === undefined || answer === null || typeof answer !== 'object') return answer;
  answer.ageNote = kind === 'long' ? AGE_NOTE_LONG : '';
  return answer;
}
/** The sentence a Remove or paste arm's unknown reason carries: this door's words, never the Mac's. */
export const REMOVE_UNKNOWN_SENTENCE = 'Your Mac said no for a reason this phone does not know. Nothing was changed.';
export const PASTE_UNKNOWN_SENTENCE = 'Your Mac said no for a reason this phone does not know. Nothing was pasted.';
/** How many numbers `wraps-huge` carries: far more than any picture has rows. */
export const WRAPS_HUGE_COUNT = 100_000;

/**
 * PHASE 349'S ARMS, in a table of their own (build/p349/SPEC.md §4.4 step 7,
 * §7.3 (t)), for the reason P348_ARMS has one: probe:p316's hostile group
 * drives every row of HOSTILE_ARMS that is not a write, a reply or a start by
 * default and grades it as a read, and these rows are New session's Name,
 * the lists' and the session's Rename offers and the ONE rename a Save sends,
 * which that group's grader cannot read. probe:p316 takes them by name
 * (RENAME_ARMS below), and conformance:ios (t) reads each row on its one line.
 * `rename` says what each breaks: the Sessions answer's `renames` key, a
 * Sessions row's or a /v1/blocked row's `rename` (on the list's refresh, its
 * first read honest, as a list arm's), the session's own `rename`, or the
 * answer to the one rename. Every other field is the honest door's, the
 * world offering Rename everywhere.
 */
export const P349_ARMS = Object.freeze({
  'rename-key-not-boolean': { what: 'a /v1/sessions renames key that is the string "true": no Name in New session, the "+" and the list drawn', ends: 'no-name', rename: 'key', posts: 0, at: 'screen-list', expect: [] },
  'rename-key-null': { what: 'a /v1/sessions renames key that is null: no Name in New session, the "+" and the list drawn', ends: 'no-name', rename: 'key', posts: 0, at: 'screen-list', expect: [] },
  'rename-key-huge': { what: 'a /v1/sessions renames key that is a list of 10,000 trues: no Name in New session, the "+" and the list drawn', ends: 'no-name', rename: 'key', posts: 0, at: 'screen-list', expect: [] },
  'rename-row-not-boolean': { what: 'every /v1/sessions row\'s rename the string "true", on the tab\'s refresh: the list reads unreadable', ends: 'sentence', rename: 'row', list: true, posts: 0, at: 'list-failure', expect: ['answerUnreadable'] },
  'rename-blocked-row-not-boolean': { what: 'every /v1/blocked row\'s rename the string "true", on the list\'s refresh: the Needs input list reads unreadable', ends: 'sentence', rename: 'blocked-row', list: true, posts: 0, at: 'needs-list-failure', expect: ['answerUnreadable'] },
  'rename-detail-not-boolean': { what: 'the session\'s own answer\'s rename the string "true": the session reads unreadable', ends: 'sentence', rename: 'detail', posts: 0, at: 'session-failure', expect: ['answerUnreadable'] },
  'rename-answer-wrong-verb': { what: 'a 200 done to a rename whose verb is end', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: ['endNoAnswer'] },
  'rename-answer-no-echo': { what: 'a 200 done to a rename whose write id is not the one sent', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: ['endNoAnswer'] },
  'rename-answer-done-no-name': { what: 'a 200 done to a rename that names no stored name', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: ['endNoAnswer'] },
  'rename-answer-name-when-refused': { what: 'a 200 refused changed to a rename that still names a stored name', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: ['endNoAnswer'] },
  'rename-answer-unknown-reason': { what: 'a 200 refused to a rename with a reason word the Mac never says, drawn as its sentence', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: [], doorSentence: true },
  'rename-404': { what: 'a 404 with no body to a rename, the door\'s own refusal', ends: 'sentence', rename: 'answer', posts: 1, at: 'rename-line', expect: ['renameNotTaken'] }
});
/** The rename arms (Phase 349), in the table's order. */
export const RENAME_ARMS = Object.freeze(Object.keys(P349_ARMS));
/** The sentence a rename arm's unknown reason, or its refusal that still names a name, carries: this door's words, never the Mac's. */
export const RENAME_UNKNOWN_SENTENCE = 'Your Mac said no for a reason this phone does not know. Nothing was renamed.';
/** How many `true`s `rename-key-huge`'s list carries. */
export const RENAME_KEY_HUGE_COUNT = 10_000;

/**
 * PHASE 350'S ARMS, in a table of their own (build/p350/SPEC.md §4.4 step 7,
 * §7.4 (t), §8.3 PG6 and PGH), for the reason P348_ARMS has one: probe:p316's
 * hostile group drives every row of HOSTILE_ARMS that is not a write, a reply
 * or a start by default and grades it as a read, and these rows are the
 * picture's PAGE OFFER, which that group's grader cannot read. Each answers
 * the pairing and every read honestly but its picture, which is a program's
 * view on the ALTERNATE screen that takes keys, with no history (`depth` and
 * `space` null and no marks, as the Mac composes one): the picture a Mac of
 * this phase would offer `pages: true` on, offering none, each its own way.
 * `pagesFlag` says which, and `posts: 0` that no pull may send a page:
 *   pages-absent        no `pages` key on any picture, a Mac older than this
 *                       phase: the Terminal drawn, and a pull sends nothing
 *   pages-not-boolean   the first picture's `pages` null, which the phone
 *                       reads as no offer (decodeIfPresent), so the Terminal
 *                       draws; every picture after it `1`, then the string
 *                       "true", in turn (PAGES_NOT_BOOLEAN), each REFUSED
 *                       WHOLE as a `paste` that is not a Boolean is, at once
 *                       and never held, so the line says the Mac is not
 *                       answering over the kept picture, which offers no
 *                       page: a pull sends nothing
 * Every other arm's picture carries no `pages` key over the main screen, so no
 * arm before this phase offers a page. Every `/v1/screen` event of these arms
 * names what its picture's `pages` carried (`pagesSent`: `absent`, or the
 * value as JSON), so the probe grades what this door SENT.
 */
export const P350_ARMS = Object.freeze({
  'pages-absent': { what: 'a full-screen picture that takes keys with no pages key, a Mac older than this phase: the Terminal drawn, and a pull sends no page', ends: 'drawn', pagesFlag: 'absent', posts: 0, at: 'screen-grid', expect: [] },
  'pages-not-boolean': { what: 'a full-screen picture whose pages is null on the first read (no offer, drawn), then 1 and the string "true" in turn on every read after it, each refused whole as a paste that is not a Boolean is: the line read over the kept picture, which offers no page, so a pull sends none', ends: 'sentence', pagesFlag: 'not-boolean', posts: 0, at: 'screen-line', expect: ['screenNotAnswering'] }
});
/** The page offer arms (Phase 350), in the table's order. */
export const PAGES_ARMS = Object.freeze(Object.keys(P350_ARMS));

/**
 * PHASE 381'S ARMS, in a table of their own (build/p381/SPEC.md §10.2), for the
 * reason P348_ARMS has one: probe:p316's hostile group drives every row of
 * HOSTILE_ARMS that is not a write, a reply or a start by default and grades it
 * as a read, and these rows are a Mac that JOINED another person's projects,
 * which that group's grader cannot read. probe:p316 takes them by name
 * (SHARED_ARMS below, its `shared` group). Each answers the pairing and every
 * read honestly; a phone that asks with the word (`with=shared`, D1) is
 * answered as a Mac of Phase 381 answers it:
 *   shared-honest  /v1/sessions with the word lists, beside the honest world,
 *                  two joins: `p316-shared` from `p316-friend` at Read (an
 *                  idle row and a WAITING one) and `p316-pair` from
 *                  `p316-pal` at Read and write (an idle row), each row and
 *                  its group `shared: <level>` as the LAST key, no End, no
 *                  Rename, `asked.with` last; the word spelled any other way
 *                  404, as D3 refuses it; /v1/blocked with EXACTLY that one
 *                  parameter holds the waiting shared row in `rows` and the
 *                  others in `others`, each marked, and any other query the
 *                  plain list; a shared id's page offers no End, Rename,
 *                  Remove or reply and its Terminal is typable at Read and
 *                  write alone (no `paste`, no `pages` at Read); a keys
 *                  write on a shared id is RECORDED (`typed`, the probe's own
 *                  made-up words, never his) and answered `refused`
 *                  `stopped` with the client's sentence at Read, `done` at
 *                  Read and write
 *   shared-older   a 0.123.0 Mac: the word on /v1/sessions refused 404 and on
 *                  /v1/blocked ignored, until the probe says the Mac updated
 *                  (`sessions-honest` on the door's stdin, as
 *                  `sessions-older-mac-recovers` is told), shared-honest's
 *                  answers after
 * Without the word every answer is the honest door's own, so build 13 (which
 * sends no word) reads exactly what it read before. Every /v1/sessions and
 * /v1/blocked event of these arms carries `sharedWord` (`absent`, `asked` or
 * `refused`), so the probe grades what the phone SENT.
 */
export const P381_ARMS = Object.freeze({
  'shared-honest': { what: 'a Mac that joined two projects: a shared group at Read (one row waiting) and one at Read and write under their Froms, each marked, their pages offering nothing and their Terminals typable at Read and write alone', ends: 'drawn', shared: 'honest', at: 'screen-list', expect: [] },
  'shared-older': { what: 'a 0.123.0 Mac: the word refused 404 on /v1/sessions and ignored on /v1/blocked until the probe says the Mac updated, shared-honest after', ends: 'recovers', shared: 'older', at: 'screen-list', expect: [] }
});
/** The joined project arms (Phase 381), in the table's order. */
export const SHARED_ARMS = Object.freeze(Object.keys(P381_ARMS));
/** D1: the one word, and its one value. */
export const SHARED_WORD = 'with';
export const SHARED_WORD_VALUE = 'shared';
/** The two joins' made-up Froms, projects, hexes and rows (the ids D6's grammar holds). */
export const SHARED_FROM_READ = 'p316-friend';
export const SHARED_FROM_RW = 'p316-pal';
export const SHARED_PROJECT_READ = 'p316-shared';
export const SHARED_PROJECT_RW = 'p316-pair';
export const SHARED_READ_ID = 'share:0316031603160316:p316-read-1';
export const SHARED_WAIT_ID = 'share:0316031603160316:p316-wait-1';
export const SHARED_RW_ID = 'share:0316031603160317:p316-write-1';
export const SHARED_IDS = Object.freeze([SHARED_READ_ID, SHARED_WAIT_ID, SHARED_RW_ID]);
/** A shared id's level, or null for an id no join of this door holds. */
export const sharedLevelOf = (id) => (id === SHARED_RW_ID ? 'read-write' : id === SHARED_READ_ID || id === SHARED_WAIT_ID ? 'read' : null);
export const sharedFromOf = (id) => (id === SHARED_RW_ID ? SHARED_FROM_RW : sharedLevelOf(id) === null ? null : SHARED_FROM_READ);
/** The client's sentence for a write its owner did not take (build/p381/SPEC.md D15), for a Read join. */
export const sharedNotTaken = (from) => `${from} did not take it. Nothing was done.`;
/**
 * D3, read here as a Mac of Phase 381 reads it: `asked` when `with` is present exactly once with exactly
 * `shared`, `refused` when it is present any other way, `absent` when it is not there.
 */
export function sharedWordOf(params) {
  const all = params.getAll(SHARED_WORD);
  if (all.length === 0) return 'absent';
  return all.length === 1 && all[0] === SHARED_WORD_VALUE ? 'asked' : 'refused';
}
/** D3 on /v1/blocked: the query is EXACTLY one `with=shared`, or it is no word at all. */
export const blockedWordOf = (params) => ([...params.keys()].length === 1 && sharedWordOf(params) === 'asked' ? 'asked' : [...params.keys()].length === 0 ? 'absent' : 'ignored');
/** The three shared rows as /v1/blocked rows, over an honest row's shape, each with no mark yet. */
export function sharedBlockedRows(template) {
  const row = (id, name, project, from, waiting) => ({
    ...structuredClone(template),
    sessionId: id,
    name,
    project,
    machine: from,
    agent: 'claude',
    agentLabel: 'Claude Code',
    statusLabel: waiting ? 'needs input' : 'idle',
    statusTitle: waiting ? 'Needs input' : 'Idle',
    statusDot: waiting ? 'attention' : 'idle',
    question: waiting ? 'p316 shared question?' : null,
    choices: [],
    end: { state: 'none' }
  });
  return {
    waiting: [row(SHARED_WAIT_ID, 'p316-wait', SHARED_PROJECT_READ, SHARED_FROM_READ, true)],
    others: [row(SHARED_READ_ID, 'p316-read', SHARED_PROJECT_READ, SHARED_FROM_READ, false), row(SHARED_RW_ID, 'p316-write', SHARED_PROJECT_RW, SHARED_FROM_RW, false)]
  };
}
/** A row or group marked with its level as its LAST key (D8), its rename and remove offers gone (D9). */
export function markShared(o, level) {
  delete o.rename;
  delete o.removeConfirm;
  delete o.shared;
  o.shared = level;
  return o;
}
/** What `pages-not-boolean`'s pictures carry as `pages`: null on the first read, then 1 and "true" in turn. */
export const PAGES_NOT_BOOLEAN = Object.freeze([null, 1, 'true']);

/** The `pages` value `pages-not-boolean` sends on the phone's `n`th read (1 is the first). */
export function pagesNotBooleanOf(n) {
  if (n <= 1) return PAGES_NOT_BOOLEAN[0];
  return n % 2 === 0 ? PAGES_NOT_BOOLEAN[1] : PAGES_NOT_BOOLEAN[2];
}

/**
 * PHASE 350 (D6): a picture's page offer read the phone's way
 * (ios/Tortie/Door/Contract.swift, `decodeIfPresent(Bool.self, forKey:
 * .pages) ?? false`), re-derived here because build/p316/node-phone.mjs is in
 * no Phase 350 builder's list: absent or null reads false, a Boolean reads as
 * itself, and any other type refuses the answer WHOLE. Answers `{ ok, pages }`.
 */
export function screenPagesOf(screen) {
  if (screen === null || typeof screen !== 'object' || !Object.hasOwn(screen, 'pages') || screen.pages === null) return { ok: true, pages: false };
  if (typeof screen.pages !== 'boolean') return { ok: false, pages: false };
  return { ok: true, pages: screen.pages };
}

/** Whether a picture lets the phone send a page (D6, D8): the offer read the phone's way, the picture typable and not asking. */
export function screenOffersPage(screen) {
  const read = screenPagesOf(screen);
  return read.ok && read.pages && screen.typable === true && screen.asking === false;
}

/** What a picture's `pages` carried, for an event: `absent`, or the value as JSON. */
export const pagesSentOf = (screen) => (screen !== null && typeof screen === 'object' && Object.hasOwn(screen, 'pages') ? J(screen.pages) : 'absent');

/**
 * A Phase 350 arm's picture over an honest one, for the phone's `n`th read:
 * the program's view on the alternate screen, typable, with no history and no
 * marks, its `pages` as the arm says. Any other arm's picture as it was.
 */
export function p350Screen(arm, honest, n) {
  const spec = P350_ARMS[arm];
  if (spec === undefined) return honest;
  const a = structuredClone(honest);
  const sc = a.screen;
  if (sc === null || typeof sc !== 'object') return a;
  sc.alternate = true;
  sc.typable = true;
  sc.depth = null;
  sc.space = null;
  delete sc.wraps;
  if (spec.pagesFlag === 'absent') delete sc.pages;
  else sc.pages = pagesNotBooleanOf(n);
  return a;
}

/** The two machines the honest offer names: one ready with Codex alone (D11's move), one not ready (D22's dimmed row). */
export const START_FAR = Object.freeze({ id: 'p346far', label: 'Studio' });
export const START_AWAY = Object.freeze({ id: 'p346away', label: 'Laptop' });

/**
 * The honest offer a start arm's /v1/sessions carries (SPEC §3.2, D7): one
 * project per project the honest world's rows name, in their first order,
 * every one on this Mac, then one on a machine that is ready with Codex alone
 * and one on a machine that is not ready; the places `local` (Claude Code and
 * Codex installed), START_FAR and START_AWAY; the two agents' rows; the first
 * project chosen and Claude Code the default. Composed here field by field in
 * the wire's shape.
 */
export function honestStartOffer(world) {
  const labels = [];
  for (const r of [...(world.blocked.rows ?? []), ...(world.blocked.others ?? [])]) {
    const label = String(r.project ?? 'p316');
    if (!labels.includes(label)) labels.push(label);
  }
  const projects = [
    ...labels.map((label) => ({ id: startProjectIdOf(label), label, machine: null, folder: null, place: 'local' })),
    { id: startProjectIdOf('far'), label: 'far', machine: START_FAR.label, folder: null, place: START_FAR.id },
    { id: startProjectIdOf('away'), label: 'away', machine: START_AWAY.label, folder: null, place: START_AWAY.id }
  ];
  return {
    state: 'offered',
    projects,
    places: [
      { id: 'local', ready: true, read: true, agents: ['claude', 'codex'] },
      { id: START_FAR.id, ready: true, read: true, agents: ['codex'] },
      { id: START_AWAY.id, ready: false, read: false, agents: [] }
    ],
    agents: [
      { id: 'claude', name: 'Claude Code', icon: 'claude', danger: null },
      { id: 'codex', name: 'Codex CLI', icon: 'codex', danger: null }
    ],
    chosen: projects[0]?.id ?? null,
    defaultAgent: 'claude'
  };
}

/** A key arm's own broken key, made from the honest offer (Phase 346, D26). */
export function hostileStartKey(arm, honest) {
  switch (arm) {
    case 'start-key-waiting':
      return { state: 'waiting' };
    case 'start-key-malformed':
      return { ...structuredClone(honest), projects: 'not a list' };
    case 'start-key-unknown-state':
      return { ...structuredClone(honest), state: 'opening' };
    case 'start-key-huge': {
      const projects = Array.from({ length: START_HUGE_PROJECTS }, (_, k) => ({ id: startProjectIdOf(`huge-${String(k)}`), label: `p${String(k)}`, machine: null, folder: null, place: 'local' }));
      return { ...structuredClone(honest), projects, chosen: projects[0].id };
    }
    default:
      throw new Error(`${arm} is not a start key arm`);
  }
}

/**
 * The phone's reading of a sessions answer's `start` key, re-derived here
 * (SPEC D26): `{ state: 'waiting' }`, or a whole offer within the bounds with
 * every place, agent, `chosen` and `defaultAgent` naming something it lists.
 * Answers the reasons it reads as ABSENT; an empty list is a key the phone
 * draws ("+" for an offer, nothing for waiting). Absent itself is one reason.
 */
export function startKeyProblems(key) {
  if (key === undefined || key === null) return ['absent'];
  if (typeof key !== 'object' || Array.isArray(key)) return ['not an object'];
  if (key.state === 'waiting') return Object.keys(key).length === 1 ? [] : ['waiting with more than its state'];
  if (key.state !== 'offered') return [`a state word ${JSON.stringify(key.state)}`];
  const problems = [];
  const str = (v) => typeof v === 'string';
  if (!Array.isArray(key.projects)) return ['projects is not a list'];
  if (!Array.isArray(key.places)) return ['places is not a list'];
  if (!Array.isArray(key.agents)) return ['agents is not a list'];
  if (key.projects.length > START_BOUNDS.projects) problems.push(`${String(key.projects.length)} projects, over ${String(START_BOUNDS.projects)}`);
  if (key.agents.length > START_BOUNDS.agents) problems.push(`${String(key.agents.length)} agents, over ${String(START_BOUNDS.agents)}`);
  if (key.places.length > START_BOUNDS.places) problems.push(`${String(key.places.length)} places, over ${String(START_BOUNDS.places)}`);
  const agentIds = new Set();
  for (const a of key.agents) {
    if (!(a && str(a.id) && str(a.name) && str(a.icon) && (a.danger === null || str(a.danger)))) problems.push('an agent row is not whole');
    else agentIds.add(a.id);
  }
  const placeIds = new Set();
  for (const p of key.places) {
    if (!(p && str(p.id) && typeof p.ready === 'boolean' && typeof p.read === 'boolean' && Array.isArray(p.agents))) problems.push('a place is not whole');
    else {
      placeIds.add(p.id);
      for (const a of p.agents) if (!agentIds.has(a)) problems.push(`a place lists ${JSON.stringify(a)}, which no agent row is`);
    }
  }
  const projectIds = new Set();
  for (const p of key.projects) {
    if (!(p && str(p.id) && /^[A-Za-z0-9-]{1,64}$/.test(p.id) && str(p.label) && (p.machine === null || str(p.machine)) && (p.folder === null || str(p.folder)) && str(p.place))) problems.push('a project is not whole');
    else {
      projectIds.add(p.id);
      if (!placeIds.has(p.place)) problems.push(`a project names the place ${JSON.stringify(p.place)}, which is not listed`);
    }
  }
  if (!(key.chosen === null || projectIds.has(key.chosen))) problems.push('chosen names no listed project');
  if (!(key.defaultAgent === null || agentIds.has(key.defaultAgent))) problems.push('defaultAgent names no listed agent');
  return problems;
}

/**
 * PHASE 345's arm, in a table of its own: probe:p316 drives every row of
 * HOSTILE_ARMS that is not a write or a reply by default, and this arm ends
 * drawn with no sentence, which its generic grader would read as a failure.
 * `twin` names it; `--name` and `--alerts` are flags any arm takes.
 */
export const SECOND_MAC_ARMS = Object.freeze({
  twin: { what: 'a second Mac that claims alerts, may share a kept Mac\'s first label, lists another Mac\'s session ids under its own name on twin-mirror, and refuses every signed read after twin-refuse', ends: 'drawn', twin: true, alerts: true }
});
/** Every arm a door can be started as. */
const ALL_ARMS = Object.freeze({ ...HOSTILE_ARMS, ...SECOND_MAC_ARMS, ...P348_ARMS, ...P349_ARMS, ...P350_ARMS, ...P381_ARMS });
/** The most ids one `twin-mirror` may name, and the shape of one. */
export const MIRROR_MAX = 64;
const MIRROR_ID = /^[A-Za-z0-9._:-]{1,128}$/;

/**
 * A `twin-mirror` line's argument read: the base64url of a JSON array of ids,
 * or of `{ id, name }`, at most MIRROR_MAX. Answers `[{ id, name }]` (a name
 * null when none was given), or null when anything about it is not that.
 */
export function mirrorItemsOf(b64url) {
  if (typeof b64url !== 'string' || !/^[A-Za-z0-9_-]+$/.test(b64url)) return null;
  let list;
  try {
    list = JSON.parse(Buffer.from(b64url, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
  if (!Array.isArray(list) || list.length === 0 || list.length > MIRROR_MAX) return null;
  const out = [];
  for (const item of list) {
    const id = typeof item === 'string' ? item : item?.id;
    const name = typeof item === 'string' ? null : item?.name ?? null;
    if (typeof id !== 'string' || !MIRROR_ID.test(id)) return null;
    if (name !== null && (typeof name !== 'string' || name.length === 0 || name.length > 200)) return null;
    if (out.some((o) => o.id === id)) return null;
    out.push({ id, name });
  }
  return out;
}

/** The waiting rows a twin lists for mirrored items, each the template row under another id and name. */
export function mirroredRows(template, items) {
  return items.map((item) => ({ ...structuredClone(template), sessionId: item.id, name: item.name ?? template.name }));
}

/** The public name a door's code names: `--name`, checked as the phone checks one, or HOSTILE_NAME. */
export function doorNameOf(name) {
  if (name === undefined || name === null) return HOSTILE_NAME;
  if (!hostIsPublicName(name)) throw new Error(`${TAG} --name ${J(name)} is not a .ts.net public name the phone accepts`);
  return name;
}

/** The names of the Screen's arms (Phase 337). */
export const SCREEN_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => HOSTILE_ARMS[a].screen === true));
/** The names of the scrollback arms (Phase 337.1), as conformance:ios (t) and probe:p316's PSH read them. */
export const SCROLLBACK_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => typeof HOSTILE_ARMS[a].scrollback === 'string'));
/** Phase 337.1: the depth of the history every arm's honest screen offers, and the space it names. */
export const HOSTILE_HISTORY_DEPTH = 600;
export const HOSTILE_SPACE = '5c3a1f0e9d8b';
/** The space a scrollback-space arm's pages name instead. */
export const HOSTILE_OTHER_SPACE = '0f1e2d3c4b5a';
/** The six names of a `/v1/scrollback` query, sorted. */
const SCROLLBACK_PARAMS = 'count,depth,from,id,keep,wrap';
const WHOLE_TEXT = /^(0|[1-9][0-9]{0,5})$/;

/**
 * A `/v1/scrollback` query read as the Mac reads it (build/p3371/SPEC.md D7):
 * the six names each once and nothing else, every number whole and bounded,
 * `from + count` within `depth`, `keep` `top` or `bottom`. The ask, or null.
 */
export function scrollbackAskOf(searchParams) {
  const names = [...searchParams.keys()];
  if (names.length !== 6 || [...names].sort().join(',') !== SCROLLBACK_PARAMS) return null;
  const id = searchParams.get('id') ?? '';
  const keep = searchParams.get('keep');
  const n = {};
  for (const k of ['from', 'count', 'depth', 'wrap']) {
    const v = searchParams.get(k) ?? '';
    if (!WHOLE_TEXT.test(v)) return null;
    n[k] = Number(v);
  }
  if (!(id.length >= 1 && id.length <= 128) || (keep !== 'top' && keep !== 'bottom')) return null;
  if (!(n.count >= 1 && n.count <= 128 && n.depth <= 100_000 && n.from + n.count <= n.depth && n.wrap >= 1 && n.wrap <= 512)) return null;
  return { id, from: n.from, count: n.count, depth: n.depth, wrap: n.wrap, keep };
}

/** The honest page of the door's history for an ask: numbered lines cut to its wrap, one style. */
export function honestPageOf(ask, lineOf) {
  const rows = [];
  for (let i = ask.from; i < Math.min(ask.from + ask.count, HOSTILE_HISTORY_DEPTH); i += 1) {
    const text = lineOf(i + 1).slice(0, ask.wrap);
    rows.push([{ text, style: 0, cells: text.length }]);
  }
  return {
    sessionId: ask.id,
    at: Date.now(),
    from: ask.from,
    depth: Math.max(ask.depth, HOSTILE_HISTORY_DEPTH),
    wrap: ask.wrap,
    space: HOSTILE_SPACE,
    styles: [{ fg: '#d4d4d4', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
    rows,
    why: null,
    sentence: null
  };
}

/** A scrollback arm's page over an honest one (the raw, never and 404 arms are written by the door itself). */
export function hostilePage(arm, honest, lineOf) {
  const a = structuredClone(honest);
  switch (arm) {
    case 'scrollback-extra-rows': {
      // Ten rows more than asked, inside the 128-row bound and the depth, so a decoder that reads its bounds alone
      // takes them: below the page when the history has room, above it (from ten earlier) when the page is its newest.
      const row = (n) => {
        const text = lineOf(n).slice(0, a.wrap);
        return [{ text, style: 0, cells: text.length }];
      };
      if (a.from + a.rows.length + 10 <= a.depth) for (let k = 0; k < 10; k += 1) a.rows.push(row(a.from + a.rows.length + 1));
      else {
        const from = Math.max(0, a.from - 10);
        a.rows = [...Array.from({ length: a.from - from }, (_, k) => row(from + k + 1)), ...a.rows];
        a.from = from;
      }
      return a;
    }
    case 'scrollback-from':
      a.from += 1;
      return a;
    case 'scrollback-colour':
      a.styles[0] = { ...a.styles[0], fg: 'red' };
      return a;
    case 'scrollback-overlap-lie':
      a.rows = a.rows.map((row) => row.map((run) => ({ ...run, text: `Z${run.text.slice(1)}` })));
      return a;
    case 'scrollback-space':
      a.space = HOSTILE_OTHER_SPACE;
      return a;
    default:
      return a;
  }
}

/**
 * Whether a scrollback arm spoils its `n`th page (1-based): `every` page,
 * the `first` alone (Phase 337.3's fill-moved), or every one `after-first`.
 */
export function pageIsHostile(spec, n) {
  if (typeof spec?.scrollback !== 'string') return false;
  if (spec.scrollback === 'every') return true;
  if (spec.scrollback === 'first') return n === 1;
  return n > 1;
}

/**
 * Phase 337.3: main's absence for a page whose history moved, field for field
 * as src/main/screen/scrollback.ts's `absent` writes it: nothing read is
 * carried, and the sentence is the Mac's own SCROLLBACK_MOVED.
 */
export function movedPageOf(ask, sentence) {
  return { sessionId: ask.id, at: Date.now(), from: null, depth: null, wrap: null, space: null, styles: [], rows: [], why: 'moved', sentence };
}

/** Phase 337.3: the Mac's own words a scrollback absence carries (src/shared/screen-copy.ts), under tsx. */
async function screenWords() {
  const copy = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'screen-copy.ts')).href);
  if (typeof copy.SCROLLBACK_MOVED !== 'string') throw new Error('the shipping tree has no SCROLLBACK_MOVED, which scrollback-fill-moved answers its first page with');
  return { SCROLLBACK_MOVED: copy.SCROLLBACK_MOVED };
}

/** How long an honest door holds a /v1/screen read whose `since` is current, before `unchanged`. */
export const SCREEN_HOLD_HONEST_MS = 2_000;

/** The honest screen answer the door serves, from the vectors' `screen-sample`, at a revision of its own. */
export function honestScreen(world, sessionId, serial) {
  const revision = createHash('sha256').update(`p316 hostile screen ${String(serial)}`).digest('hex').slice(0, 12);
  if (world.screenSample === null) return { sessionId, revision, at: Date.now(), unchanged: false, screen: null, why: 'unreachable', sentence: 'Tortie cannot reach this session’s machine now.' };
  const answer = { ...structuredClone(world.screenSample), sessionId, revision, at: Date.now(), unchanged: false, why: null, sentence: null };
  // PHASE 337.1 (D3): the honest screen offers the door's own history, which `/v1/scrollback` pages.
  if (answer.screen !== null && typeof answer.screen === 'object' && answer.screen.alternate !== true) {
    answer.screen.depth = HOSTILE_HISTORY_DEPTH;
    answer.screen.space = HOSTILE_SPACE;
  }
  return answer;
}

/** The screen arm's hostile answer to the phone's second read, over an honest one. */
export function hostileScreen(arm, honest) {
  const a = structuredClone(honest);
  const sc = a.screen;
  switch (arm) {
    case 'screen-run-past-cols': {
      const row = sc.lines.findIndex((l) => l.length > 0);
      sc.lines[Math.max(0, row)] = [{ text: 'x', style: 0, cells: sc.cols + 1 }];
      return a;
    }
    case 'screen-style-out-of-range': {
      const row = sc.lines.findIndex((l) => l.length > 0);
      sc.lines[Math.max(0, row)] = [{ text: 'x', style: sc.styles.length, cells: 1 }];
      return a;
    }
    case 'screen-colour-not-hex':
      sc.styles[0] = { ...sc.styles[0], fg: 'red' };
      return a;
    case 'screen-cols-513':
      sc.cols = 513;
      return a;
    case 'screen-cursor-y-rows':
      sc.cursor = { ...sc.cursor, y: sc.rows };
      return a;
    case 'screen-unchanged-with-screen':
      a.unchanged = true;
      return a;
    default:
      return a;
  }
}

/** The names of the sessions arms (Phase 316.7). */
export const SESSIONS_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => typeof HOSTILE_ARMS[a].sessions === 'string'));
/** `Int.max`, written into a body as its digits (a JS number would round it). */
export const INT_MAX_TEXT = '9223372036854775807';

/** The names of the write arms (Phase 317), as conformance:ios (t) reads them. */
export const WRITE_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => HOSTILE_ARMS[a].write === true));
/** The names of the reply arms (Phase 318), as conformance:ios (t) and probe:p316's RH read them. */
export const REPLY_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => HOSTILE_ARMS[a].reply === true));
/** A made-up question id and mark a press arm's offer carries; the door checks the press echoes them. */
export const HOSTILE_QUESTION = '0123456789abcdef-7';
export const HOSTILE_MARK = 'a1b2c3d4e5f6';
/** Past the phone's whole-exchange limit (15 s, DoorLimits.timeout), so write-late is the phone's timer and never this door's answer. */
export const WRITE_LATE_MS = 20_000;

/** The names of the HTTP arms, as conformance:ios (t) reads them. */
export const HTTP_ARMS = Object.freeze(Object.keys(HOSTILE_ARMS).filter((a) => HOSTILE_ARMS[a].raw === true));

const HUGE_BYTES = 10 * 1024 * 1024;
const OVER_CAP_BYTES = 3 * 1024 * 1024;
const HUGE_HEADER_BYTES = 20 * 1024;
/** The raised word the `unknown-status` arm sends; the probe looks for it on the drawn rows. */
export const UNKNOWN_STATUS_TITLE = 'Levitating';
const LONG_ASK = `p316${'w'.repeat(4_000 - 4)}`;

// ---------------------------------------------------------------------------
// The markdown fixtures (Phase 316.6, build/p3166/SPEC.md §7.2 and §7.3)
// ---------------------------------------------------------------------------

/** The committed fixtures, ASCII only. */
export const MARKDOWN_FIXTURES = join(ROOT, 'ios', 'TortieTests', 'Fixtures', 'markdown', 'fixtures.json');
/** What `{{MD3}}` stands for when no listener is named, as the unit tests read it. */
export const MD3_UNSET = '127.0.0.1:9';
/** md-hostile's answers together stay under this. */
export const MD_HOSTILE_BYTES = 1.5 * 1024 * 1024;
/** md-huge's page fits an answer this size, under the phone's 2 MiB cap. */
export const MD_HUGE_PAGE_BYTES = 1.8 * 1024 * 1024;

/**
 * One recipe's bytes, built the way the file's own `about` says, and the way
 * ios/TortieTests/MarkdownHostileTests.swift builds them: its parts in order,
 * `{text}` as itself, `{repeat, times}` repeated, `{index}` the named loop
 * counter in decimal, and `{each, count, join, parts}` the parts once per
 * counter value from 0 below count, joined by `join`.
 */
export function buildRecipe(recipe) {
  const render = (parts, scope) => {
    const out = [];
    for (const p of parts) {
      if (typeof p.text === 'string') out.push(p.text);
      else if (typeof p.repeat === 'string') out.push(p.repeat.repeat(p.times));
      else if (typeof p.index === 'string') {
        if (!Object.hasOwn(scope, p.index)) throw new Error(`${recipe.name}: {index: ${p.index}} outside its loop`);
        out.push(String(scope[p.index]));
      } else if (typeof p.each === 'string') {
        const rows = [];
        for (let k = 0; k < p.count; k += 1) rows.push(render(p.parts, { ...scope, [p.each]: k }));
        out.push(rows.join(p.join ?? ''));
      } else throw new Error(`${recipe.name}: a part that is not text, repeat, index or each`);
    }
    return out.join('');
  };
  return render(recipe.parts, {});
}

/** `127.0.0.1:<port>` and nothing else, or null. */
export function md3Of(value) {
  const m = /^127\.0\.0\.1:([0-9]{1,5})$/.exec(String(value ?? ''));
  return m !== null && Number(m[1]) > 0 && Number(m[1]) < 65_536 ? `127.0.0.1:${m[1]}` : null;
}

/**
 * The committed fixtures with `{{MD3}}` filled, and the recipes. `md3` must
 * be a loopback address and port; anything else is refused.
 */
export function markdownFixtures(md3 = MD3_UNSET) {
  const at = md3Of(md3);
  if (at === null) throw new Error(`{{MD3}} must be 127.0.0.1:<port>, not ${JSON.stringify(md3)}`);
  const doc = JSON.parse(readFileSync(MARKDOWN_FIXTURES, 'utf8'));
  const fill = (text) => text.split('{{MD3}}').join(at);
  return { fixtures: doc.fixtures.map((f) => ({ ...f, source: fill(f.source) })), recipes: doc.recipes, md3: at };
}

/** The answers an md arm serves, in turn order, as `{ name, text }`. */
export function markdownAnswers(arm, md3 = MD3_UNSET) {
  const { fixtures, recipes } = markdownFixtures(md3);
  if (arm === 'md-hostile') {
    const answers = fixtures.filter((f) => f.hostile === 'md-hostile').map((f) => ({ name: f.name, text: f.source }));
    let bytes = answers.reduce((n, a) => n + Buffer.byteLength(a.text), 0);
    for (const r of recipes.filter((x) => x.hostile === 'md-hostile')) {
      const text = buildRecipe(r);
      if (bytes + Buffer.byteLength(text) >= MD_HOSTILE_BYTES) continue;
      bytes += Buffer.byteLength(text);
      answers.push({ name: r.name, text });
    }
    return answers;
  }
  if (arm === 'md-huge') {
    const huge = recipes.filter((x) => x.hostile === 'md-huge').map((r) => ({ name: r.name, full: buildRecipe(r) }));
    // Each cut to the same length, the longest whose page still fits.
    let cut = Math.floor(MD_HUGE_PAGE_BYTES / Math.max(1, huge.length));
    const pageBytes = (n) => Buffer.byteLength(JSON.stringify({ turns: huge.map((h) => ({ answerText: h.full.slice(0, n), askText: `p3166 md ${h.name}` })) })) + 1_024 * huge.length;
    while (cut > 0 && pageBytes(cut) > MD_HUGE_PAGE_BYTES) cut -= 4_096;
    return huge.map((h) => ({ name: h.name, text: h.full.slice(0, cut) }));
  }
  throw new Error(`${arm} is not a markdown arm`);
}

/** The honest world, its conversation's answers replaced by an md arm's. */
function markdownWorld(arm, md3) {
  const world = honestWorld();
  const template = world.turns[0];
  const answers = markdownAnswers(arm, md3);
  world.turns = answers.map((a, i) => ({ ...template, index: i, askText: `p3166 md ${a.name}`, askClipped: false, answerText: a.text, answerClipped: false, absence: null }));
  world.session = { ...world.session, session: { ...world.session.session, turnCount: answers.length, lastAnswer: answers.at(-1)?.text ?? null } };
  world.answers = answers;
  return world;
}

// ---------------------------------------------------------------------------
// Under tsx, so Tortie's own tls.ts can issue the certificates
// ---------------------------------------------------------------------------

/** The argv that runs this file under the pinned tsx, for a parent to spawn. */
export function hostileDoorArgv(args) {
  return [tsxCli(), '--tsconfig', 'tsconfig.node.json', HERE, ...args];
}

const isMain = process.argv[1] !== undefined && resolve(process.argv[1]) === HERE;
if (isMain && process.env[INNER] !== '1') {
  // A person ran it with plain node: hand it to tsx, in the foreground, and
  // wait. `serve` is always started under tsx by its parent, never through here.
  const r = spawnSync(process.execPath, hostileDoorArgv(process.argv.slice(2)), {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, [INNER]: '1' },
    timeout: 600_000
  });
  process.exit(r.status ?? 1);
}

async function tlsModule() {
  return import(pathToFileURL(join(ROOT, 'src', 'main', 'pocket', 'tls.ts')).href);
}

/** One identity from src/main/pocket/tls.ts, naming `dnsName`, sealed by nothing, in scratch. */
async function issueIdentity(dnsName, scratch, name) {
  const tls = await tlsModule();
  const outcome = tls.ensureDoorIdentity({
    path: join(scratch, `${name}.json`),
    seal: { available: () => true, seal: (text) => text, open: (blob) => (typeof blob === 'string' ? blob : null) },
    names: { addresses: [], dnsNames: [dnsName] }
  });
  if (outcome.kind !== 'ready') throw new Error(`tls.ts refused to issue an identity: ${outcome.sentence}`);
  return { key: outcome.identity.keyPem, cert: outcome.identity.certPem, pin: pinOfPem(outcome.identity.certPem), sans: outcome.identity.subjectAltNames };
}

// ---------------------------------------------------------------------------
// The honest world, from the answers the shipping composer wrote
// ---------------------------------------------------------------------------

function honestWorld() {
  const file = join(ROOT, 'ios', 'TortieTests', 'Fixtures', 'vectors.json');
  let vectors;
  try {
    vectors = JSON.parse(readFileSync(file, 'utf8'));
  } catch (err) {
    throw new Error(`the honest world is the answers in ${file}, and it could not be read: ${String(err?.message ?? err)}`);
  }
  const answer = (name) => {
    const text = vectors?.answers?.[name]?.json;
    if (typeof text !== 'string') throw new Error(`${file} holds no answers.${name}.json, which the honest door serves`);
    return JSON.parse(text);
  };
  const blocked = answer('blocked');
  const session = answer('session-talk');
  const newest = answer('turns-newest');
  const template = newest.turns?.[0];
  if (template === undefined) throw new Error(`${file}'s answers.turns-newest has no turn to model the conversation on`);
  const count = Number.isSafeInteger(session.session?.turnCount) && session.session.turnCount > 0 ? session.session.turnCount : 26;
  const turns = [];
  for (let i = 0; i < count; i += 1) {
    turns.push({ ...template, index: i, askText: `p316 ask ${String(i)} **x**`, answerText: `p316 answer ${String(i)} **x**`, absence: null });
  }
  // PHASE 337: the Screen's honest answer, the shipping screenOf's
  // re-composition of the committed sample (null on vectors older than it).
  const sampleText = vectors?.answers?.['screen-sample']?.json;
  const screenSample = typeof sampleText === 'string' ? JSON.parse(sampleText) : null;
  return { blocked, session, turns, sessionId: session.session.sessionId, at: newest.at, screenSample };
}

/** An honest page, the way the door's reader cuts one. */
function honestPage(world, query) {
  const limit = Math.max(1, Math.min(200, Number(query.get('limit') ?? 20) || 20));
  const toRaw = query.get('to');
  const to = toRaw === null ? world.turns.length - 1 : Number(toRaw);
  const upto = world.turns.filter((t) => t.index <= to);
  const page = upto.slice(Math.max(0, upto.length - limit));
  const more = page.length > 0 && page[0].index > 0;
  return { sessionId: world.sessionId, turns: page, more, at: world.at, note: null };
}

// ---------------------------------------------------------------------------
// The write arms' world (Phase 317)
// ---------------------------------------------------------------------------

/** The shipping words a write arm draws from: the End confirmation, the unreachable title, the door's write sentences. */
async function writeWords() {
  const lifecycle = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'lifecycle-words.ts')).href);
  const pocket = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'ipc', 'pocket.ts')).href);
  for (const [name, value] of [['endSessionConfirm', lifecycle.endSessionConfirm], ['END_UNREACHABLE_TITLE', lifecycle.END_UNREACHABLE_TITLE], ['POCKET_WRITE_SENTENCES', pocket.POCKET_WRITE_SENTENCES]]) {
    if (value === undefined) throw new Error(`the shipping tree has no ${name}, which a write arm draws its words from`);
  }
  return { endSessionConfirm: lifecycle.endSessionConfirm, END_UNREACHABLE_TITLE: lifecycle.END_UNREACHABLE_TITLE, POCKET_WRITE_SENTENCES: pocket.POCKET_WRITE_SENTENCES };
}

/**
 * The session the write arms open, offering End (or, for
 * write-unreachable-offer, only the Mac's unreachable title), on its own
 * answer and on every list row naming it. The confirmation is the vectors'
 * own `endConfirm` when they carry one, else the SHIPPING
 * `endSessionConfirm` over a running session of the row's name and agent:
 * either way the Mac's words, never this door's.
 */
export function offerEnd(world, arm, words) {
  const s = world.session.session;
  const end = arm === 'write-unreachable-offer' ? { state: 'unreachable', title: words.END_UNREACHABLE_TITLE } : { state: 'offered', batch: true };
  let confirm = null;
  let from = 'none';
  if (end.state === 'offered') {
    if (s.endConfirm !== null && typeof s.endConfirm === 'object') {
      confirm = s.endConfirm;
      from = 'vectors';
    } else {
      confirm = words.endSessionConfirm({ id: s.sessionId, name: s.name, tmuxName: s.name, agent: s.agent, status: 'running', projectPath: '/Users/p316/tortie', cwd: '/Users/p316/tortie', createdAt: 0, resumeArgv: [] });
      from = 'composed';
    }
  }
  s.end = end;
  s.endConfirm = confirm;
  for (const r of [...world.blocked.rows, ...world.blocked.others]) if (r.sessionId === s.sessionId) r.end = end;
  world.endConfirm = confirm;
  world.endConfirmFrom = from;
  world.endOffer = end;
  return world;
}

// ---------------------------------------------------------------------------
// The reply arms' world (Phase 318)
// ---------------------------------------------------------------------------

/** The Mac's own words a reply arm draws from: LIFECYCLE_SESSION_CHANGED and the reply's own sentences. */
async function replyWords() {
  const lifecycle = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'lifecycle-words.ts')).href);
  let reply = {};
  try {
    reply = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'reply-copy.ts')).href);
  } catch {
    reply = {};
  }
  if (typeof lifecycle.LIFECYCLE_SESSION_CHANGED !== 'string') throw new Error('the shipping tree has no LIFECYCLE_SESSION_CHANGED, which a reply arm draws');
  return { LIFECYCLE_SESSION_CHANGED: lifecycle.LIFECYCLE_SESSION_CHANGED, ...Object.fromEntries(Object.entries(reply).filter(([k, v]) => /^REPLY_/.test(k) && typeof v === 'string')) };
}

/**
 * The session a reply arm opens, carrying the offer its verb needs: a press
 * arm opens the vectors' WAITING session, every option pressable under
 * HOSTILE_QUESTION and HOSTILE_MARK; a message arm opens the vectors' talking
 * session at its prompt, `canSay` true. The offer is the door's shape
 * (`PocketReplyOffer`), field by field.
 */
export function offerReply(world, arm) {
  const spec = HOSTILE_ARMS[arm];
  if (spec.verb === 'choose') {
    const file = join(ROOT, 'ios', 'TortieTests', 'Fixtures', 'vectors.json');
    const waiting = JSON.parse(JSON.parse(readFileSync(file, 'utf8')).answers['session-waiting'].json);
    const markers = (waiting.session.choices ?? []).map((c) => c.marker);
    if (markers.length === 0) throw new Error(`${file}'s session-waiting draws no options, so a press arm has nothing to press`);
    waiting.session.reply = { question: HOSTILE_QUESTION, mark: HOSTILE_MARK, pressable: markers, command: null, canSay: false };
    world.session = waiting;
    world.sessionId = waiting.session.sessionId;
  } else {
    world.session.session.reply = { question: null, mark: null, pressable: [], command: null, canSay: true };
  }
  world.replyOffer = world.session.session.reply;
  return world;
}

// ---------------------------------------------------------------------------
// Phase 348's world: an ended session offering Remove, and a picture that
// takes a paste or carries marks (build/p348/SPEC.md §4.2, §4.6)
// ---------------------------------------------------------------------------

/** The Mac's own words a Phase 348 arm draws from, from the SHIPPING tree under tsx. */
async function p348Words() {
  const lifecycle = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'lifecycle-words.ts')).href);
  const copy = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'screen-copy.ts')).href);
  const pocket = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'ipc', 'pocket.ts')).href);
  const words = {
    removeSessionConfirm: lifecycle.removeSessionConfirm,
    LIFECYCLE_SESSION_CHANGED: lifecycle.LIFECYCLE_SESSION_CHANGED,
    PASTE_CHARACTER: copy.PASTE_CHARACTER,
    PASTE_THIS_MAC_ONLY: copy.PASTE_THIS_MAC_ONLY,
    POCKET_WRITE_SENTENCES: pocket.POCKET_WRITE_SENTENCES
  };
  for (const [name, value] of Object.entries(words)) {
    if (value === undefined) throw new Error(`the shipping tree has no ${name}, which a Phase 348 arm draws its words from`);
  }
  return words;
}

/** The sample's own words for an ended row (ios/Tortie/Sample/sample.json), End offering nothing. */
export const ENDED_WORDS = Object.freeze({ statusLabel: 'ended', statusTitle: 'Ended', statusDot: 'ended' });

/**
 * The session a Remove arm opens, ENDED, End offering nothing, no Screen, no
 * reply, and on its own answer the Mac's Remove words: the SHIPPING
 * `removeSessionConfirm` over an exited session of the row's name and agent,
 * field by field (`remove: 'answer'` and remove-honest), one with no
 * `confirmLabel` (remove-confirm-malformed) or none (remove-offer-absent).
 * Every list row naming it is ended the same way. Answers the world.
 */
export function offerRemove(world, arm, words) {
  const s = world.session.session;
  Object.assign(s, ENDED_WORDS, { end: { state: 'none' }, endConfirm: null, screen: false, reply: { question: null, mark: null, pressable: [], command: null, canSay: false } });
  const composed = words.removeSessionConfirm({ id: s.sessionId, name: s.name, tmuxName: s.name, agent: s.agent, status: 'exited', projectPath: '/Users/p316/tortie', cwd: '/Users/p316/tortie', createdAt: 0, resumeArgv: [] });
  const confirm = { title: composed.title, body: composed.body, confirmLabel: composed.confirmLabel };
  if (arm === 'remove-offer-absent') delete s.removeConfirm;
  else if (arm === 'remove-confirm-malformed') s.removeConfirm = { title: confirm.title, body: confirm.body };
  else s.removeConfirm = confirm;
  for (const r of [...world.blocked.rows, ...world.blocked.others]) {
    if (r.sessionId === s.sessionId) Object.assign(r, ENDED_WORDS, { end: { state: 'none' } });
  }
  world.blocked.rows = world.blocked.rows.filter((r) => r.sessionId !== s.sessionId);
  if (!world.blocked.others.some((r) => r.sessionId === s.sessionId)) world.blocked.others.push({ ...structuredClone(world.blocked.others[0] ?? {}), sessionId: s.sessionId, name: s.name, ...ENDED_WORDS, end: { state: 'none' } });
  world.removeConfirm = s.removeConfirm ?? null;
  return world;
}

/** A session a done Remove took: it leaves every list, and its own answer reads as gone. */
export function forgetRemoved(world, sessionId) {
  world.blocked.rows = world.blocked.rows.filter((r) => r.sessionId !== sessionId);
  world.blocked.others = world.blocked.others.filter((r) => r.sessionId !== sessionId);
  return world;
}

// ---------------------------------------------------------------------------
// Phase 349's world: every row and the session offering Rename
// (build/p349/SPEC.md §4.2, §4.4 step 7)
// ---------------------------------------------------------------------------

/**
 * A row (or a session's own answer) with `rename` set to `value` right after
 * its `end`, where the shipping row composer writes it (`rowOf`, and so the
 * detail, which inherits it), or last when it has no `end`. A new object;
 * every other key in its own order.
 */
export function withRename(row, value) {
  const out = {};
  let placed = false;
  for (const [k, v] of Object.entries(row)) {
    if (k === 'rename') continue;
    out[k] = v;
    if (k === 'end') {
      out.rename = value;
      placed = true;
    }
  }
  if (!placed) out.rename = value;
  return out;
}

/**
 * A rename arm's world (Phase 349): every /v1/blocked row and the session's
 * own answer carry `rename: true` after `end`, so every row, the session and,
 * through `factsFromBlocked`, every Sessions row offers Rename. The arm's one
 * break is made where it is read. Answers the world.
 */
export function offerRename(world) {
  world.blocked.rows = world.blocked.rows.map((r) => withRename(r, true));
  world.blocked.others = world.blocked.others.map((r) => withRename(r, true));
  world.session.session = withRename(world.session.session, true);
  world.renameOffered = true;
  return world;
}

/** A key arm's `renames` (Phase 349): a value that is not the Boolean `true`, each its own way. */
export function renameKeyOf(arm) {
  switch (arm) {
    case 'rename-key-not-boolean':
      return 'true';
    case 'rename-key-null':
      return null;
    case 'rename-key-huge':
      return Array.from({ length: RENAME_KEY_HUGE_COUNT }, () => true);
    default:
      throw new Error(`${arm} is not a rename key arm`);
  }
}

/** What a row arm writes where `rename` is a Boolean: the string, never the word. */
export const RENAME_NOT_BOOLEAN = 'true';

/**
 * A Sessions answer under a rename arm (Phase 349): a key arm's `renames`,
 * in the place the composer wrote it, or every row's `rename` not a Boolean
 * for the row arm. Any other arm's answer as it was. A list arm's first read
 * is answered honestly before this is asked.
 */
export function p349Sessions(arm, answer) {
  const kind = P349_ARMS[arm]?.rename;
  if (kind === 'key') answer.renames = renameKeyOf(arm);
  else if (kind === 'row') answer.rows = answer.rows.map((r) => withRename(r, RENAME_NOT_BOOLEAN));
  return answer;
}

/** A /v1/blocked answer under the blocked row arm (Phase 349): every row's `rename` not a Boolean. Any other arm's as it was. */
export function p349Blocked(arm, answer) {
  if (P349_ARMS[arm]?.rename !== 'blocked-row') return answer;
  answer.rows = answer.rows.map((r) => withRename(r, RENAME_NOT_BOOLEAN));
  answer.others = answer.others.map((r) => withRename(r, RENAME_NOT_BOOLEAN));
  return answer;
}

/** A session's own answer under the detail arm (Phase 349): its `rename` not a Boolean. Any other arm's as it was. */
export function p349Detail(arm, answer) {
  if (P349_ARMS[arm]?.rename !== 'detail') return answer;
  return { ...answer, session: withRename(answer.session, RENAME_NOT_BOOLEAN) };
}

/**
 * A Phase 348 arm's picture over an honest one (D30, D43), for the phone's
 * `n`th read. A paste arm's picture takes a paste (`paste` true, typable); a
 * flag arm's says the Mac takes none, its own way, `string` from the phone's
 * second read; a marks arm's every picture carries marks the phone must read
 * as none. Any other arm's picture is the honest one.
 */
export function p348Screen(arm, honest, n) {
  const spec = P348_ARMS[arm];
  const a = structuredClone(honest);
  const sc = a.screen;
  if (spec === undefined || sc === null || typeof sc !== 'object') return a;
  if (typeof spec.paste === 'string') {
    sc.paste = true;
    sc.typable = true;
  } else if (Object.hasOwn(spec, 'pasteFlag')) {
    if (spec.pasteFlag === 'absent') delete sc.paste;
    else if (spec.pasteFlag === false) sc.paste = false;
    else if (spec.pasteFlag === 'untypable') {
      sc.paste = true;
      sc.typable = false;
    } else if (spec.pasteFlag === 'string') {
      if (n === 1) sc.paste = true;
      else sc.paste = 'true';
    }
  } else if (spec.wraps === 'screen') {
    const rows = Number(sc.rows);
    sc.wraps = {
      'wraps-out-of-range': [rows - 1, rows + 5],
      'wraps-descending': [5, 3],
      'wraps-not-list': '1,2',
      'wraps-negative': [-1],
      'wraps-huge': Array.from({ length: WRAPS_HUGE_COUNT }, (_, k) => k)
    }[arm];
  }
  return a;
}

/** A marks arm's page over an honest one: marks the phone must read as none (D43). */
export function p348Page(arm, honest) {
  const spec = P348_ARMS[arm];
  if (spec?.wraps !== 'page') return honest;
  const a = structuredClone(honest);
  a.wraps = arm === 'wraps-page-last-row' ? [Math.max(0, a.rows.length - 1)] : { r: 1 };
  return a;
}

// ---------------------------------------------------------------------------
// The sessions read (Phase 316.7)
// ---------------------------------------------------------------------------

/** build/p3167/seed-sessions.mts and the shipping composer it loads, under tsx. */
async function sessionsModules() {
  const seed = await import(pathToFileURL(join(ROOT, 'build', 'p3167', 'seed-sessions.mts')).href);
  const shipping = await seed.shippingSessions();
  if (shipping.compose === null) throw new Error(`the shipping tree cannot compose /v1/sessions: ${shipping.why}`);
  return { seed, shipping };
}

/** A vectors row's status word as a Session status: the row says it, this reads it back. */
export function statusOfRow(row, waiting) {
  if (waiting) return 'needs_input';
  const label = String(row?.statusLabel ?? '');
  if (label === 'working') return 'running';
  if (label === 'idle') return 'idle';
  if (label === 'restorable') return 'restorable';
  if (label === 'unknown') return 'unknown';
  if (label === 'needs input') return 'needs_input';
  return 'exited';
}

/** An age a row draws (`now`, `4m`, `2h`, `3d`), in milliseconds, or null. */
const ageMsOf = (text) => {
  const m = /^(\d+)([mhd])$/.exec(String(text ?? ''));
  if (text === 'now') return 0;
  return m === null ? null : Number(m[1]) * { m: 60_000, h: 3_600_000, d: 86_400_000 }[m[2]];
};

/**
 * The facts the honest world's `/v1/sessions` is composed over: one Session
 * per row of the vectors' own `/v1/blocked` (waiting rows waiting, the rest by
 * the status the row names), each row's own status word, agent name and End
 * offer handed back unchanged, so every row the Sessions tab draws is a row the
 * door's `/v1/session` answers for. Built per request, after a write arm has
 * set its End offer on the rows. Since Phase 349 each row's own Rename offer is
 * handed back unchanged too (`renameOffer`, true exactly when the row carries
 * `rename: true`), and the answer's `renames` is offered only when `renames` is
 * true, a world that offers Rename.
 */
export function factsFromBlocked(seed, blocked, now = Date.now(), { renames = false } = {}) {
  const rows = [...(blocked.rows ?? []).map((r) => ({ r, waiting: true })), ...(blocked.others ?? []).map((r) => ({ r, waiting: false }))];
  const sessions = [];
  const byId = new Map();
  const stamps = new Map();
  const activity = new Map();
  const questions = new Map();
  rows.forEach(({ r, waiting }, i) => {
    const status = statusOfRow(r, waiting);
    const machine = r.machine === null || r.machine === undefined ? undefined : { id: String(r.machine).toLowerCase().replace(/[^a-z0-9]+/g, '') || 'far', label: r.machine, color: 'blue', answering: true, canRestore: false, restoreReason: null };
    const s = {
      id: r.sessionId,
      name: r.name,
      tmuxName: r.name,
      projectPath: `/Users/p316/${String(r.project ?? 'p316')}`,
      cwd: `/Users/p316/${String(r.project ?? 'p316')}`,
      agent: r.agent ?? 'claude',
      status,
      createdAt: now - (i + 2) * 86_400_000,
      ...(r.statusDot === 'failed' ? { exitCode: 1 } : {}),
      ...(machine === undefined ? {} : { machine })
    };
    sessions.push(s);
    byId.set(s.id, r);
    if (waiting) {
      stamps.set(s.id, now - (ageMsOf(r.ageText) ?? 120_000));
      if (typeof r.question === 'string') questions.set(s.id, r.question);
    } else if (status === 'running' || status === 'idle') {
      activity.set(s.id, now - (ageMsOf(r.ageText) ?? 60_000));
    }
  });
  const labels = new Map(rows.map(({ r }) => [r.agent, r.agentLabel]));
  const facts = seed.factsOf(sessions, {
    stamps,
    activity,
    questions,
    statusWord: (s) => ({ dot: byId.get(s.id)?.statusDot ?? 'idle', label: byId.get(s.id)?.statusLabel ?? 'idle' }),
    agentLabel: (id) => labels.get(id) ?? id,
    endOffer: (s) => byId.get(s.id)?.end ?? { state: 'none' }
  });
  // PHASE 349: the shipping composer sets `rename: true` on a row exactly when
  // `renameOffer` answers true, and `renames: true` exactly when `renames` does.
  return { ...facts, renameOffer: (s) => byId.get(s.id)?.rename === true, renames: () => renames === true };
}

/** What a sessions request event carries: the counts, and for the sessions arms the ids and groups sent. */
export function sessionsSummary(answer, whole) {
  const base = { rows: answer.rows.length, groups: answer.groups.length, omitted: answer.omitted, total: answer.total, asked: answer.asked };
  if (!whole) return base;
  return {
    ...base,
    ids: answer.rows.map((r) => r.sessionId),
    groupOf: answer.rows.map((r) => r.group),
    groupList: answer.groups.map((g) => ({ id: g.id, label: g.label, machine: g.machine, folder: g.folder, count: g.count, omitted: g.omitted, waiting: g.waiting, collapsed: g.collapsed })),
    agents: answer.agents.map((c) => c.id),
    machines: answer.machines.map((c) => c.id)
  };
}

/**
 * A malformed arm's body, built from the honest answer for the same words with
 * ONE thing broken (SPEC §6.4.5), so the refusal the phone meets is the arm's
 * own and nothing else. Answers the body's text: `Int.max` is written as its
 * digits, which a JavaScript number would round.
 */
export function malformedSessions(arm, honest) {
  const a = structuredClone(honest);
  const runOf = (g) => a.rows.map((r, i) => ({ r, i })).filter((x) => x.r.group === g);
  const big = a.groups.findIndex((_, g) => runOf(g).length >= 2);
  switch (arm) {
    case 'sessions-dup-id': {
      // A copy of the first row, beside it, its group's count raised to match.
      a.rows.splice(1, 0, structuredClone(a.rows[0]));
      a.groups[a.rows[0].group].count += 1;
      break;
    }
    case 'sessions-group-range': {
      const last = runOf(big).at(-1);
      a.rows[last.i].group = a.groups.length;
      a.groups[big].count -= 1;
      break;
    }
    case 'sessions-split-group': {
      // The big group's last row moved past the next group's rows: not
      // together, and every group still first emitted in its own order.
      const next = big + 1 < a.groups.length ? big + 1 : -1;
      if (next === -1) {
        a.groups.reverse();
        break;
      }
      const last = runOf(big).at(-1);
      const [moved] = a.rows.splice(last.i, 1);
      const nextEnd = a.rows.map((r) => r.group).lastIndexOf(next);
      a.rows.splice(nextEnd + 1, 0, moved);
      break;
    }
    case 'sessions-count':
      a.groups[0].count += 1;
      break;
    case 'sessions-omitted-sum':
      a.groups[0].omitted += 1;
      a.groups[0].count += 1;
      break;
    case 'sessions-waiting-false': {
      const g = a.rows.find((r) => r.waiting === true)?.group ?? 0;
      a.groups[g].waiting = false;
      break;
    }
    case 'sessions-omitted-negative':
      a.omitted = -1;
      break;
    case 'sessions-omitted-max':
      a.omitted = '__P316_INT_MAX__';
      return J(a).replace('"__P316_INT_MAX__"', INT_MAX_TEXT);
    case 'sessions-asked':
      a.asked = { ...a.asked, sort: a.asked.sort === 'name' ? 'oldest' : 'name' };
      break;
    case 'sessions-show-word':
      a.asked = { ...a.asked, show: 'everything' };
      break;
    default:
      throw new Error(`${arm} is not a malformed sessions arm`);
  }
  return J(a);
}

/** A 32-hex write id that is not `id`. */
const otherWriteId = (id) => createHash('sha256').update(`p316 hostile other ${id}`).digest('hex').slice(0, 32);

/**
 * The raw bytes an HTTP arm writes, for an honest body. Every one is a
 * complete HTTP answer in some shape the phone's reader must refuse (SPEC
 * §4.12.3). Exported so the self-test and conformance:ios can read the table.
 */
export function rawAnswerOf(arm, body) {
  const json = Buffer.from(body, 'utf8');
  const head = (lines) => Buffer.from(`${lines.join('\r\n')}\r\n\r\n`, 'utf8');
  switch (arm) {
    case 'chunked':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', 'Transfer-Encoding: chunked', 'Connection: close']), Buffer.from(`${json.length.toString(16)}\r\n`), json, Buffer.from('\r\n0\r\n\r\n')]);
    case 'no-length':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', 'Connection: close']), json]);
    case 'two-lengths':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', `Content-Length: ${String(json.length)}`, `Content-Length: ${String(json.length)}`, 'Connection: close']), json]);
    case 'over-cap': {
      const padded = Buffer.alloc(OVER_CAP_BYTES, 0x20);
      json.copy(padded, 0);
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', `Content-Length: ${String(padded.length)}`, 'Connection: close']), padded]);
    }
    case 'huge-header':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', `X-P316-Padding: ${'a'.repeat(HUGE_HEADER_BYTES)}`, `Content-Length: ${String(json.length)}`, 'Connection: close']), json]);
    case 'not-http11':
      return Buffer.concat([head(['HTTP/1.0 200 OK', 'Content-Type: application/json; charset=utf-8', `Content-Length: ${String(json.length)}`, 'Connection: close']), json]);
    case 'early-close':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: application/json; charset=utf-8', `Content-Length: ${String(json.length * 2)}`, 'Connection: close']), json]);
    case 'not-json':
      return Buffer.concat([head(['HTTP/1.1 200 OK', 'Content-Type: text/plain; charset=utf-8', `Content-Length: ${String(json.length)}`, 'Connection: close']), json]);
    default:
      throw new Error(`${arm} is not an HTTP arm`);
  }
}

// ---------------------------------------------------------------------------
// The door
// ---------------------------------------------------------------------------

/**
 * Start one arm's door on 127.0.0.1. Returns its facts and a `close()`. `emit`
 * receives one event per request and per handshake.
 */
export async function startHostileDoor(arm, emit = () => undefined, options = {}) {
  if (!Object.prototype.hasOwnProperty.call(ALL_ARMS, arm)) throw new Error(`no arm named ${arm}; the arms are ${Object.keys(ALL_ARMS).join(', ')}`);
  // Phase 345: the name its code names, refused before anything is made.
  const doorName = doorNameOf(options.name);
  const claimsAlerts = options.alerts === true;
  const scratch = mkdtempSync(join(tmpdir(), 'p316-hostile-'));
  const sockets = new Set();
  const servers = [];
  const counts = { requests: 0, handshakes: 0, writes: 0 };
  const closeAll = async () => {
    for (const s of sockets) s.destroy();
    await Promise.all(servers.map((s) => new Promise((r) => s.close(() => r()))));
    rmSync(scratch, { recursive: true, force: true });
  };
  try {
    const tls = await tlsModule();
    const world = ALL_ARMS[arm].md === true ? markdownWorld(arm, options.md3 ?? MD3_UNSET) : honestWorld();
    // Phase 317: a write arm's session offers End with the Mac's own words.
    const words = ALL_ARMS[arm].write === true ? await writeWords() : null;
    if (words !== null) offerEnd(world, arm, words);
    // Phase 318: a reply arm's session offers a press or a message.
    const replyWordsNow = ALL_ARMS[arm].reply === true || arm === 'honest' ? await replyWords() : null;
    if (ALL_ARMS[arm].reply === true) offerReply(world, arm);
    // Phase 337.3: the fill-moved arm answers its first page with the Mac's own sentence.
    const screenWordsNow = ALL_ARMS[arm].fillOnce === true ? await screenWords() : null;
    // Phase 348: a Remove arm's session ENDED, offering the Mac's own Remove
    // words (or a broken offer, or none); the Mac's words a paste arm answers with.
    const p348Spec = P348_ARMS[arm];
    const p348WordsNow = p348Spec !== undefined && (typeof p348Spec.remove === 'string' || typeof p348Spec.paste === 'string') ? await p348Words() : null;
    if (typeof p348Spec?.remove === 'string') offerRemove(world, arm, p348WordsNow);
    // Phase 349: a rename arm's world offers Rename on every row and the session.
    const p349Spec = P349_ARMS[arm];
    if (p349Spec !== undefined) offerRename(world);
    // Phase 350: a page offer arm's picture is a full-screen program's, its `pages` the arm's.
    const p350Spec = P350_ARMS[arm];
    // Phase 381: a joined project arm's shared rows, the honest world's beside them.
    const p381Spec = P381_ARMS[arm];
    const sharedRows = p381Spec === undefined ? null : sharedBlockedRows(world.blocked.others[0] ?? world.blocked.rows[0]);
    /** Phase 381: whether this door answers the word (shared-honest at once, shared-older once released). */
    const sharedAnswers = () => p381Spec !== undefined && (p381Spec.shared === 'honest' || sessionsReleased);
    /** The Phase 349 renames read. */
    let renamePosts = 0;
    /** The Phase 348 writes read, and the sessions a done Remove took. */
    let removePosts = 0;
    let pastePosts = 0;
    const removed = new Set();
    /** write-cut-reread-refused: every signed read after its write is refused. */
    let refuseReads = false;
    // Phase 346: a start arm's honest offer, and the starts it has read; and
    // (Phase 349) a rename arm's, so the "+" is drawn beside its Name or none.
    const startOffer = typeof ALL_ARMS[arm].start === 'string' || p349Spec !== undefined ? honestStartOffer(world) : null;
    let startPosts = 0;
    /** Phase 345: the ids a twin lists under its own name, in the order it was told. */
    let mirrored = [];
    /** Phase 345: a twin lists another Mac's ids under its own name (`twin-mirror`). */
    const mirror = (items) => {
      if (ALL_ARMS[arm].twin !== true) throw new Error(`${arm} is not the twin arm; only the twin mirrors`);
      const template = structuredClone(world.blocked.rows[0] ?? world.blocked.others[0]);
      if (template === undefined) throw new Error('the honest world holds no row to model a mirrored one on');
      template.statusLabel = 'needs input';
      template.statusDot = 'attention';
      mirrored = items.map((i) => ({ ...i }));
      world.blocked.rows = mirroredRows(template, items);
      world.blocked.others = [];
      emit({ kind: 'twin-mirror', arm, at: Date.now(), ids: items.map((i) => i.id), names: items.map((i) => i.name) });
    };
    /** Phase 345: a twin refuses every signed read from now on, as a Mac that removed the phone (`twin-refuse`). */
    const refuse = () => {
      if (ALL_ARMS[arm].twin !== true) throw new Error(`${arm} is not the twin arm; only the twin refuses on a line`);
      refuseReads = true;
      emit({ kind: 'twin-refuse', arm, at: Date.now() });
    };
    // PHASE 316.7: the sessions read, composed by the SHIPPING composer. A
    // sessions arm cannot run without it; any other arm answers 404 for
    // /v1/sessions then, which the phone reads as a Mac older than this phase,
    // and its event says why.
    let sessionsKit = null;
    let sessionsKitWhy = null;
    try {
      sessionsKit = await sessionsModules();
    } catch (err) {
      sessionsKitWhy = String(err?.message ?? err);
    }
    if (typeof ALL_ARMS[arm].sessions === 'string' && sessionsKit === null) throw new Error(`${arm} needs the shipping /v1/sessions composer: ${String(sessionsKitWhy)}`);
    const cap = ALL_ARMS[arm].sessions === 'cap'
      ? (() => {
          const w = sessionsKit.seed.worldOf('cap');
          return { world: w, facts: sessionsKit.seed.factsOf(w.sessions, { stamps: w.stamps, activity: w.activity }) };
        })()
      : null;
    /** The answer to one `/v1/sessions` query, as the shipping composer writes it, or null when it refuses the words. */
    const composeSessions = (query) => (sessionsKit === null ? null : sessionsKit.shipping.compose(cap?.facts ?? factsFromBlocked(sessionsKit.seed, world.blocked, undefined, { renames: world.renameOffered === true }), query));
    /** Signed `/v1/sessions` reads answered. */
    let sessionsReads = 0;
    /** `missing-first`: whether the door has been told the Mac updated. */
    let sessionsReleased = false;
    /** The Mac updated under the phone: `/v1/sessions` is answered from now on. */
    const releaseSessions = () => {
      if (sessionsReleased) return;
      sessionsReleased = true;
      emit({ kind: 'sessions-released', arm, at: Date.now(), sessionsReads });
    };
    const pinned = await issueIdentity(doorName, scratch, 'door');
    const served = arm === 'wrong-key' ? await issueIdentity(doorName, scratch, 'impostor') : pinned;
    const doorSign = generateKeyPairSync('ed25519');
    const doorX = generateKeyPairSync('x25519');
    const dk = b64u(doorSign.publicKey.export({ type: 'spki', format: 'der' }));
    const dx = b64u(doorX.publicKey.export({ type: 'spki', format: 'der' }));
    const ps = b64u(randomBytes(16));
    let phone = null;
    let certificate = null;
    /** How many times each signing key has presented a proof that held. */
    const presentedBy = new Map();
    /** Signed `/v1/blocked` reads answered; a list arm answers the first honestly. */
    let blockedReads = 0;

    /** What the handshake under this request presented: the SNI, the Host, the client key pin. */
    const seenOf = (req) => {
      const socket = req.socket;
      let clientPin = null;
      try {
        const peer = socket.getPeerX509Certificate?.();
        if (peer !== undefined) clientPin = b64u(createHash('sha256').update(peer.publicKey.export({ type: 'spki', format: 'der' })).digest());
      } catch {
        clientPin = null;
      }
      return { servername: typeof socket.servername === 'string' ? socket.servername : null, host: req.headers.host ?? null, clientPin, tls: socket.getProtocol?.() ?? null };
    };

    const send = (res, status, body, event) => {
      const bytes = Buffer.byteLength(body);
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'content-length': String(bytes), 'cache-control': 'no-store' });
      res.end(body);
      emit({ kind: 'request', arm, ...event, status, bytes, at: event.at ?? Date.now() });
    };
    const sendRaw = (req, raw, event) => {
      const socket = req.socket;
      emit({ kind: 'request', arm, ...event, status: 'raw', bytes: raw.length });
      socket.write(raw, () => {
        if (arm === 'early-close') socket.destroy();
        else socket.end();
      });
    };

    /** Phase 337: each connection's serial, so an event says which line carried it. */
    const lineOf = new WeakMap();
    let lines = 0;
    const lineSerial = (socket) => {
      if (!lineOf.has(socket)) {
        lines += 1;
        lineOf.set(socket, lines);
      }
      return lineOf.get(socket);
    };
    /** Phase 337.1: signed /v1/scrollback reads, counted for the arm that answers after the first. */
    let scrollbackReads = 0;
    /** Signed /v1/screen reads answered, and the revision the honest screen is at. */
    let screenReads = 0;
    let screenSerial = 0;
    /** The Mac drew something new: the honest screen's revision moves. */
    const nextScreen = () => {
      screenSerial += 1;
      emit({ kind: 'screen-next', arm, at: Date.now(), screenSerial });
    };

    const handler = (req, res) => {
      counts.requests += 1;
      const chunks = [];
      req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        const body = Buffer.concat(chunks);
        const url = new URL(req.url ?? '/', 'https://door.invalid');
        const route = `${req.method} ${url.pathname}`;
        // Phase 345: the session id a read names, beside the SNI and the pin.
        const seen = { ...seenOf(req), sessionId: url.searchParams.get('id') };
        if (route === 'POST /pair') {
          const opened = openPresentation(ps, body);
          if (opened === null || !opened.proofOk) return send(res, 200, J({ state: 'refused' }), { route, ...seen, sealed: opened === null ? 'refused' : 'proof-refused' });
          if (arm === 'pair-word') return send(res, 200, J({ state: 'granted' }), { route, ...seen, sealed: 'opened' });
          // The person "allows" on a key's second presentation, the way the
          // real door answers `pending` until the Allow and `allowed` after it.
          const times = (presentedBy.get(opened.signingKey) ?? 0) + 1;
          presentedBy.set(opened.signingKey, times);
          if (phone === null || phone.signingKey !== opened.signingKey) {
            phone = opened;
            certificate = null;
          }
          // Phase 345: `--alerts` is the Mac's word that it can send.
          if (times === 1) return send(res, 200, J(claimsAlerts ? { state: 'pending', alerts: true } : { state: 'pending' }), { route, ...seen, sealed: 'opened', alerts: claimsAlerts, fingerprint: fingerprintOf(opened.signingKey, opened.exchangeKey, opened.clientKey) });
          certificate ??= b64u(tls.issueClientCertificate(pinned.key, opened.clientKey, Date.now()));
          return send(res, 200, J({ state: 'allowed', cert: certificate }), { route, ...seen, sealed: 'opened' });
        }
        if (req.method === 'POST' && url.pathname === '/v1/end') {
          // PHASE 317's write: counted, verified over the body, and answered
          // the arm's way. A non-write arm answers honestly. (Its fix round
          // took `/v1/unpair` out; a POST to it is a path this door does not
          // have, a 404 below.)
          counts.writes += 1;
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let endSession = null;
          try {
            const parsedEnd = JSON.parse(body.toString('utf8'));
            endSession = typeof parsedEnd?.session === 'string' ? parsedEnd.session : null;
          } catch {
            endSession = null;
          }
          const event = { route, ...seen, sessionId: endSession, verified: verifiedWrite, channelHeld: channelWrite, write: counts.writes, query: url.search !== '' };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          let id = '';
          try {
            const parsed = JSON.parse(body.toString('utf8'));
            if (typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write)) id = parsed.write;
          } catch {
            id = '';
          }
          const verb = 'end';
          const done = J({ verb, write: id, outcome: 'done', reason: null, sentence: null });
          switch (arm) {
            case 'write-other-id':
              return send(res, 200, J({ verb, write: otherWriteId(id), outcome: 'done', reason: null, sentence: null }), event);
            case 'write-malformed-empty':
              return send(res, 200, J({ verb, write: '', outcome: 'refused', reason: 'malformed', sentence: words.POCKET_WRITE_SENTENCES.unreadable }), event);
            case 'write-unknown-outcome':
              return send(res, 200, J({ verb, write: id, outcome: 'vanished', reason: null, sentence: null }), event);
            case 'write-cut':
            case 'write-cut-reread-refused':
              if (arm === 'write-cut-reread-refused') refuseReads = true;
              emit({ kind: 'request', arm, ...event, status: 'cut', bytes: 0 });
              req.socket.destroy();
              return;
            case 'write-late': {
              emit({ kind: 'request', arm, ...event, status: 200, bytes: 0, held: true });
              const timer = setTimeout(() => {
                if (!req.socket.destroyed) send(res, 200, done, { ...event, late: true });
              }, WRITE_LATE_MS);
              timer.unref?.();
              return;
            }
            case 'write-404':
              return send(res, 404, '', event);
            case 'write-malformed':
              return send(res, 200, `${done.slice(0, 20)} not json`, event);
            default:
              return send(res, 200, done, event);
          }
        }
        if (req.method === 'POST' && url.pathname === '/v1/keys') {
          // PHASE 337's keys write: counted, verified over the body, answered
          // the arm's way; an honest door answers done. Logged by shape only:
          // never a key or a text.
          counts.writes += 1;
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let parsed = null;
          try {
            parsed = JSON.parse(body.toString('utf8'));
          } catch {
            parsed = null;
          }
          const id = typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write) ? parsed.write : '';
          const keys = parsed === null || typeof parsed !== 'object' ? '' : Object.keys(parsed).sort().join(',');
          const items = Array.isArray(parsed?.keys) ? parsed.keys.length : -1;
          const event = { route, ...seen, sessionId: typeof parsed?.session === 'string' ? parsed.session : null, verified: verifiedWrite, channelHeld: channelWrite, write: counts.writes, verb: 'keys', keys, items, line: lineSerial(req.socket), query: url.search !== '' };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          if (arm === 'keys-404') return send(res, 404, '', event);
          // PHASE 381: a keys write on a shared id, its words recorded (the probe's own, never his) and refused at Read.
          if (p381Spec !== undefined && sharedLevelOf(event.sessionId ?? '') !== null) {
            event.typed = Array.isArray(parsed?.keys) ? parsed.keys.map((k) => (typeof k?.t === 'string' ? k.t : '')).join('') : null;
            event.sharedLevel = sharedLevelOf(event.sessionId);
            if (event.sharedLevel === 'read') return send(res, 200, J({ verb: 'keys', write: id, outcome: 'refused', reason: 'stopped', sentence: sharedNotTaken(sharedFromOf(event.sessionId)) }), event);
          }
          if (arm === 'keys-other-id') return send(res, 200, J({ verb: 'keys', write: otherWriteId(id), outcome: 'done', reason: null, sentence: null }), event);
          return send(res, 200, J({ verb: 'keys', write: id, outcome: 'done', reason: null, sentence: null }), event);
        }
        if (req.method === 'GET' && url.pathname === '/v1/screen') {
          // PHASE 337's read: signed, answered the arm's way.
          const verifiedRead = verifySigned({ method: 'GET', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelRead = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          const params = [...url.searchParams.keys()].sort().join(',');
          screenReads += 1;
          const n = screenReads;
          const ev = { route, ...seen, verified: verifiedRead, channelHeld: channelRead, screenRead: n, params, line: lineSerial(req.socket), at: Date.now() };
          if (verifiedRead !== 'ok' || (params !== 'id' && params !== 'id,since')) return send(res, 404, '', ev);
          if (refuseReads) return send(res, 404, '', { ...ev, refusedAfterWrite: true });
          // PHASE 348: the arm's own picture (a paste offered, a flag, marks), first read and after;
          // PHASE 350: a page offer arm's full-screen picture, its `pages` the arm's.
          const honest = p350Screen(arm, p348Screen(arm, honestScreen(world, url.searchParams.get('id') ?? world.sessionId, screenSerial), n), n);
          // PHASE 381 (D12): a Read join's picture takes nothing; a Read and write join's keeps the honest one's.
          if (p381Spec !== undefined && sharedLevelOf(url.searchParams.get('id') ?? '') !== null && honest.screen !== null && typeof honest.screen === 'object') {
            if (sharedLevelOf(url.searchParams.get('id')) === 'read') {
              honest.screen.typable = false;
              delete honest.screen.paste;
              delete honest.screen.pages;
            } else honest.screen.typable = true;
            Object.assign(ev, { sharedLevel: sharedLevelOf(url.searchParams.get('id')) });
          }
          const spec = ALL_ARMS[arm];
          const since = url.searchParams.get('since');
          const first = n === 1;
          // PHASE 348: the string flag meets the phone's second read at once, as a Screen arm's hostile answer does.
          if (p348Spec?.pasteFlag === 'string' && !first) return send(res, 200, J(honest), { ...ev, hostile: arm });
          // PHASE 350: so does a `pages` that is not a Boolean; every page offer arm's event names what `pages` carried.
          if (p350Spec !== undefined) Object.assign(ev, { pagesSent: pagesSentOf(honest.screen) });
          if (p350Spec?.pagesFlag === 'not-boolean' && !first) return send(res, 200, J(honest), { ...ev, hostile: arm });
          if (spec.screen === true && spec.keys !== true && spec.kept === undefined && !first) {
            if (arm === 'screen-never-answers') {
              emit({ kind: 'request', arm, ...ev, status: 200, bytes: 0, held: true });
              return;
            }
            if (spec.raw === true) return sendRaw(req, rawAnswerOf('chunked', J(honest)), ev);
            return send(res, 200, J(hostileScreen(arm, honest)), { ...ev, hostile: arm });
          }
          const answerNow = () => {
            if (spec.kept === 'close' && first) {
              res.setHeader('connection', 'close');
              return send(res, 200, J(honest), { ...ev, kept: 'close' });
            }
            if (spec.kept === 'closed' && first) {
              res.on('finish', () => req.socket.end());
              return send(res, 200, J(honest), { ...ev, kept: 'closed' });
            }
            if (spec.kept === 'stray' && first) {
              res.on('finish', () => {
                const stray = J({ ...honest, revision: 'ffffffffffff' });
                req.socket.write(`HTTP/1.1 200 OK\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: ${String(Buffer.byteLength(stray))}\r\n\r\n${stray}`);
                emit({ kind: 'request', arm, ...ev, status: 'stray', bytes: Buffer.byteLength(stray) });
              });
              return send(res, 200, J(honest), { ...ev, kept: 'stray' });
            }
            return send(res, 200, J(honest), ev);
          };
          if (since !== null && since === honest.revision) {
            // Current: held, then unchanged, unless the Mac draws meanwhile.
            emit({ kind: 'request', arm, ...ev, status: 200, bytes: 0, held: true });
            const at = screenSerial;
            const started = Date.now();
            const tick = setInterval(() => {
              if (req.socket.destroyed) {
                clearInterval(tick);
                return;
              }
              if (screenSerial !== at) {
                clearInterval(tick);
                answerNow();
              } else if (Date.now() - started >= SCREEN_HOLD_HONEST_MS) {
                clearInterval(tick);
                send(res, 200, J({ sessionId: honest.sessionId, revision: honest.revision, at: Date.now(), unchanged: true, screen: null, why: null, sentence: null }), { ...ev, unchanged: true });
              }
            }, 50);
            tick.unref?.();
            return;
          }
          return answerNow();
        }
        if (req.method === 'GET' && url.pathname === '/v1/scrollback') {
          // PHASE 337.1's page: signed, the six names, answered the arm's way.
          // Logged by its numbers only: never a row.
          const verifiedRead = verifySigned({ method: 'GET', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelRead = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          const ask = scrollbackAskOf(url.searchParams);
          scrollbackReads += 1;
          const n = scrollbackReads;
          const ev = { route, ...seen, verified: verifiedRead, channelHeld: channelRead, pageRead: n, ask: ask === null ? null : { from: ask.from, count: ask.count, depth: ask.depth, wrap: ask.wrap, keep: ask.keep }, line: lineSerial(req.socket), at: Date.now() };
          if (verifiedRead !== 'ok' || ask === null || ask.from >= HOSTILE_HISTORY_DEPTH) return send(res, 404, '', ev);
          if (refuseReads) return send(res, 404, '', { ...ev, refusedAfterWrite: true });
          const honest = honestPageOf(ask, historyLineOf);
          const spec = ALL_ARMS[arm];
          // PHASE 348: a page arm's every page carries marks the phone reads as none.
          if (p348Spec?.wraps === 'page') return send(res, 200, J(p348Page(arm, honest)), { ...ev, hostile: arm });
          const hostileNow = pageIsHostile(spec, n);
          if (!hostileNow) return send(res, 200, J(honest), ev);
          if (arm === 'scrollback-never') {
            emit({ kind: 'request', arm, ...ev, status: 200, bytes: 0, held: true });
            return;
          }
          if (arm === 'scrollback-404') return send(res, 404, '', { ...ev, hostile: arm });
          if (spec.fillOnce === true) return send(res, 200, J(movedPageOf(ask, screenWordsNow.SCROLLBACK_MOVED)), { ...ev, hostile: arm, why: 'moved' });
          if (spec.raw === true) return sendRaw(req, rawAnswerOf('chunked', J(honest)), { ...ev, hostile: arm });
          return send(res, 200, J(hostilePage(arm, honest, historyLineOf)), { ...ev, hostile: arm });
        }
        if (req.method === 'POST' && (url.pathname === '/v1/choose' || url.pathname === '/v1/say')) {
          // PHASE 318's two writes: counted, verified over the body, and
          // answered the arm's way. Any other arm answers honestly.
          counts.writes += 1;
          const verb = url.pathname === '/v1/choose' ? 'choose' : 'say';
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let parsed = null;
          try {
            parsed = JSON.parse(body.toString('utf8'));
          } catch {
            parsed = null;
          }
          const id = typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write) ? parsed.write : '';
          const keys = parsed === null || typeof parsed !== 'object' ? '' : Object.keys(parsed).sort().join(',');
          // What the phone echoed, by shape only: never the words a message carried.
          const echoed = verb === 'choose' ? parsed?.question === HOSTILE_QUESTION && parsed?.mark === HOSTILE_MARK : typeof parsed?.text === 'string';
          const event = { route, ...seen, sessionId: typeof parsed?.session === 'string' ? parsed.session : null, verified: verifiedWrite, channelHeld: channelWrite, write: counts.writes, verb, keys, echoed, query: url.search !== '' };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          const done = J({ verb, write: id, outcome: 'done', reason: null, sentence: null });
          switch (arm) {
            case 'reply-other-id':
              return send(res, 200, J({ verb, write: otherWriteId(id), outcome: 'done', reason: null, sentence: null }), event);
            case 'reply-refused-changed':
              return send(res, 200, J({ verb, write: id, outcome: 'refused', reason: 'changed', sentence: replyWordsNow.LIFECYCLE_SESSION_CHANGED }), event);
            case 'reply-unknown-reason':
              return send(res, 200, J({ verb, write: id, outcome: 'refused', reason: 'sideways', sentence: replyWordsNow.LIFECYCLE_SESSION_CHANGED }), event);
            case 'reply-cut':
            case 'reply-cut-reread-refused':
              if (arm === 'reply-cut-reread-refused') refuseReads = true;
              emit({ kind: 'request', arm, ...event, status: 'cut', bytes: 0 });
              req.socket.destroy();
              return;
            case 'reply-late': {
              emit({ kind: 'request', arm, ...event, status: 200, bytes: 0, held: true });
              const timer = setTimeout(() => {
                if (!req.socket.destroyed) send(res, 200, done, { ...event, late: true });
              }, WRITE_LATE_MS);
              timer.unref?.();
              return;
            }
            case 'reply-404':
              return send(res, 404, '', event);
            default:
              return send(res, 200, done, event);
          }
        }
        if (req.method === 'POST' && ((url.pathname === '/v1/remove' && typeof p348Spec?.remove === 'string') || (url.pathname === '/v1/paste' && typeof p348Spec?.paste === 'string'))) {
          // PHASE 348's two writes: counted, verified over the body, and
          // answered the arm's way. The event carries the body's digest, its
          // write id and, for a paste, its text's byte count: never the text.
          counts.writes += 1;
          const verb = url.pathname === '/v1/remove' ? 'remove' : 'paste';
          if (verb === 'remove') removePosts += 1;
          else pastePosts += 1;
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let parsed = null;
          try {
            parsed = JSON.parse(body.toString('utf8'));
          } catch {
            parsed = null;
          }
          const id = typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write) ? parsed.write : '';
          const keys = parsed === null || typeof parsed !== 'object' ? '' : Object.keys(parsed).sort().join(',');
          const event = {
            route,
            ...seen,
            sessionId: typeof parsed?.session === 'string' ? parsed.session : null,
            verified: verifiedWrite,
            channelHeld: channelWrite,
            write: counts.writes,
            verb,
            keys,
            p348Write: id,
            bodySha: createHash('sha256').update(body).digest('hex'),
            bodyBytes: body.length,
            ...(verb === 'paste' ? { textBytes: typeof parsed?.text === 'string' ? Buffer.byteLength(parsed.text, 'utf8') : null, turn: typeof parsed?.turn === 'string' ? parsed.turn : null, dialog: parsed?.dialog ?? null } : {}),
            post: verb === 'remove' ? removePosts : pastePosts,
            query: url.search !== ''
          };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          const done = { verb, write: id, outcome: 'done', reason: null, sentence: null };
          const said = (outcome, reason, sentence) => J({ verb, write: id, outcome, reason, sentence });
          switch (arm) {
            case 'remove-honest':
              if (typeof parsed?.session === 'string') {
                removed.add(parsed.session);
                forgetRemoved(world, parsed.session);
              }
              return send(res, 200, J(done), event);
            case 'remove-other-id':
            case 'paste-other-id':
              return send(res, 200, J({ ...done, write: otherWriteId(id) }), event);
            case 'remove-wrong-verb':
              return send(res, 200, J({ ...done, verb: 'end' }), event);
            case 'paste-wrong-verb':
              return send(res, 200, J({ ...done, verb: 'keys' }), event);
            case 'remove-refused-no-reason':
              return send(res, 200, said('refused', null, REMOVE_UNKNOWN_SENTENCE), event);
            case 'remove-unknown-reason':
              return send(res, 200, said('refused', 'sideways', REMOVE_UNKNOWN_SENTENCE), event);
            case 'paste-unknown-reason':
              return send(res, 200, said('refused', 'sideways', PASTE_UNKNOWN_SENTENCE), event);
            case 'remove-refused-changed':
              return send(res, 200, said('refused', 'changed', p348WordsNow.LIFECYCLE_SESSION_CHANGED), event);
            case 'paste-refused-character':
              return send(res, 200, said('refused', 'character', p348WordsNow.PASTE_CHARACTER), event);
            case 'paste-refused-machine':
              return send(res, 200, said('refused', 'machine', p348WordsNow.PASTE_THIS_MAC_ONLY), event);
            case 'remove-404':
            case 'paste-404':
              return send(res, 404, '', event);
            case 'remove-cut':
            case 'paste-cut':
              emit({ kind: 'request', arm, ...event, status: 'cut', bytes: 0 });
              req.socket.destroy();
              return;
            case 'remove-late':
            case 'paste-late': {
              emit({ kind: 'request', arm, ...event, status: 200, bytes: 0, held: true });
              const timer = setTimeout(() => {
                if (!req.socket.destroyed) send(res, 200, J(done), { ...event, late: true });
              }, WRITE_LATE_MS);
              timer.unref?.();
              return;
            }
            case 'remove-chunked':
            case 'paste-chunked':
              return sendRaw(req, rawAnswerOf('chunked', J(done)), event);
            default:
              return send(res, 200, J(done), event);
          }
        }
        if (req.method === 'POST' && url.pathname === '/v1/rename' && p349Spec !== undefined) {
          // PHASE 349's write: counted, verified over the body, and answered
          // the arm's way. The event carries the body's digest, its write id
          // and its name's length in UTF-16 units: never the name.
          counts.writes += 1;
          renamePosts += 1;
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let parsed = null;
          try {
            parsed = JSON.parse(body.toString('utf8'));
          } catch {
            parsed = null;
          }
          const id = typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write) ? parsed.write : '';
          const keys = parsed === null || typeof parsed !== 'object' ? '' : Object.keys(parsed).sort().join(',');
          const event = {
            route,
            ...seen,
            sessionId: typeof parsed?.session === 'string' ? parsed.session : null,
            verified: verifiedWrite,
            channelHeld: channelWrite,
            write: counts.writes,
            verb: 'rename',
            keys,
            renameWrite: id,
            bodySha: createHash('sha256').update(body).digest('hex'),
            bodyBytes: body.length,
            nameUnits: typeof parsed?.name === 'string' ? parsed.name.length : null,
            post: renamePosts,
            query: url.search !== ''
          };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          // The name an honest Mac stores: the one typed, trimmed (D5).
          const stored = typeof parsed?.name === 'string' ? parsed.name.trim() : '';
          const done = { verb: 'rename', write: id, outcome: 'done', reason: null, sentence: null, name: stored };
          switch (arm) {
            case 'rename-answer-wrong-verb':
              return send(res, 200, J({ ...done, verb: 'end' }), event);
            case 'rename-answer-no-echo':
              return send(res, 200, J({ ...done, write: otherWriteId(id) }), event);
            case 'rename-answer-done-no-name':
              return send(res, 200, J({ ...done, name: null }), event);
            case 'rename-answer-name-when-refused':
              return send(res, 200, J({ verb: 'rename', write: id, outcome: 'refused', reason: 'changed', sentence: RENAME_UNKNOWN_SENTENCE, name: stored }), event);
            case 'rename-answer-unknown-reason':
              return send(res, 200, J({ verb: 'rename', write: id, outcome: 'refused', reason: 'sideways', sentence: RENAME_UNKNOWN_SENTENCE, name: null }), event);
            case 'rename-404':
              return send(res, 404, '', event);
            default:
              return send(res, 200, J(done), event);
          }
        }
        if (req.method === 'POST' && url.pathname === '/v1/start' && startOffer !== null) {
          // PHASE 346's write: counted, verified over the body, and answered
          // the arm's way. Its event carries the body's digest and write id,
          // so the probe compares a kept id's two bodies byte for byte.
          counts.writes += 1;
          startPosts += 1;
          const verifiedWrite = verifySigned({ method: 'POST', target: req.url ?? '', headers: req.headers, body, phone, doorExchangePrivate: doorX.privateKey, doorExchangeKey: dx });
          const channelWrite = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
          let parsed = null;
          try {
            parsed = JSON.parse(body.toString('utf8'));
          } catch {
            parsed = null;
          }
          const id = typeof parsed?.write === 'string' && /^[0-9a-f]{32}$/.test(parsed.write) ? parsed.write : '';
          const keys = parsed === null || typeof parsed !== 'object' ? '' : Object.keys(parsed).sort().join(',');
          const offered = startOffer.projects.some((p) => p.id === parsed?.project) && startOffer.places[0].agents.includes(parsed?.agent);
          // THE FIX ROUND (NP4): the ids the body named, and the place the offer put that project in. Ids the door
          // itself offered, never a word the person typed.
          const startProject = typeof parsed?.project === 'string' && startOffer.projects.some((p) => p.id === parsed.project) ? parsed.project : null;
          const startAgent = typeof parsed?.agent === 'string' && startOffer.agents.some((a) => a.id === parsed.agent) ? parsed.agent : null;
          const startPlace = startOffer.projects.find((p) => p.id === startProject)?.place ?? null;
          const event = { route, ...seen, verified: verifiedWrite, channelHeld: channelWrite, write: counts.writes, verb: 'start', keys, startWrite: id, bodySha: createHash('sha256').update(body).digest('hex'), offered, startProject, startAgent, startPlace, startPost: startPosts, query: url.search !== '' };
          if (verifiedWrite !== 'ok' || url.search !== '') return send(res, 404, '', event);
          const made = { id: world.sessionId, name: String(world.session?.session?.name ?? 'p316') };
          const done = { verb: 'start', write: id, outcome: 'done', reason: null, sentence: null, session: made };
          switch (arm) {
            case 'start-answer-wrong-verb':
              return send(res, 200, J({ ...done, verb: 'end' }), event);
            case 'start-answer-no-echo':
              return send(res, 200, J({ ...done, write: otherWriteId(id) }), event);
            case 'start-answer-done-no-session':
              return send(res, 200, J({ ...done, session: null }), event);
            case 'start-answer-refused-no-reason':
              return send(res, 200, J({ verb: 'start', write: id, outcome: 'refused', reason: null, sentence: START_UNKNOWN_SENTENCE, session: null }), event);
            case 'start-answer-unknown-reason':
              return send(res, 200, J({ verb: 'start', write: id, outcome: 'refused', reason: 'sideways', sentence: START_UNKNOWN_SENTENCE, session: null }), event);
            case 'start-answer-2mib':
            case 'start-answer-chunked':
              return sendRaw(req, rawAnswerOf(ALL_ARMS[arm].rawAnswer, J(done)), event);
            case 'start-404':
              return send(res, 404, '', event);
            case 'start-hold':
              if (startPosts === 1) {
                // Held: never answered; the phone gives up after its 15 s.
                emit({ kind: 'request', arm, ...event, status: 200, bytes: 0, held: true });
                return;
              }
              return send(res, 200, J(done), event);
            default:
              return send(res, 200, J(done), event);
          }
        }
        if (req.method !== 'GET' || !['/v1/blocked', '/v1/session', '/v1/turns', '/v1/sessions'].includes(url.pathname)) {
          return send(res, 404, '', { route, ...seen });
        }
        const verified = verifySigned({
          method: req.method,
          target: req.url ?? '',
          headers: req.headers,
          body,
          phone,
          doorExchangePrivate: doorX.privateKey,
          doorExchangeKey: dx
        });
        const channelHeld = phone !== null && seen.clientPin === clientKeyPinOf(phone.clientKey);
        const event = { route, ...seen, verified, channelHeld };
        if (verified !== 'ok') return send(res, 404, '', event);
        if (refuseReads) return send(res, 404, '', { ...event, refusedAfterWrite: true });
        if (url.pathname === '/v1/sessions') {
          // PHASE 316.7. The Sessions tab's read, answered the arm's way.
          sessionsReads += 1;
          const n = sessionsReads;
          const spec = ALL_ARMS[arm];
          const at = Date.now();
          const ev = { ...event, sessionsRead: n, at };
          if (spec.sessions === 'missing' || (spec.sessions === 'missing-first' && !sessionsReleased)) return send(res, 404, '', { ...ev, olderMac: true });
          // PHASE 381 (D1 to D3, D8): the word read as a Mac of this phase reads it.
          if (p381Spec !== undefined) {
            const word = sharedWordOf(url.searchParams);
            ev.sharedWord = word;
            if (word === 'refused') return send(res, 404, '', ev);
            if (word === 'asked') {
              if (!sharedAnswers()) return send(res, 404, '', { ...ev, olderMac: true });
              const q = new URLSearchParams(url.searchParams);
              q.delete(SHARED_WORD);
              const joined = { ...world.blocked, rows: [...world.blocked.rows, ...structuredClone(sharedRows.waiting)], others: [...world.blocked.others, ...structuredClone(sharedRows.others)] };
              const shared = sessionsKit === null ? null : sessionsKit.shipping.compose(factsFromBlocked(sessionsKit.seed, joined, undefined, { renames: world.renameOffered === true }), q);
              if (shared === null || shared === undefined) return send(res, 404, '', { ...ev, refused: 'the composer refused the words' });
              const marked = new Map();
              for (const r of shared.rows) {
                const level = sharedLevelOf(r.sessionId);
                if (level === null) continue;
                markShared(r, level);
                marked.set(r.group, level);
              }
              shared.groups.forEach((g, i) => {
                if (marked.has(i)) markShared(g, marked.get(i));
              });
              shared.asked = { ...shared.asked, [SHARED_WORD]: SHARED_WORD_VALUE };
              return send(res, 200, J(shared), { ...ev, sessions: sessionsSummary(shared, true), sharedGroups: shared.groups.filter((g) => g.shared !== undefined).map((g) => ({ id: g.id, level: g.shared, label: g.label, machine: g.machine })) });
            }
          }
          const answer = composeSessions(url.searchParams);
          if (answer === null || answer === undefined) return send(res, 404, '', { ...ev, refused: sessionsKit === null ? `no composer: ${String(sessionsKitWhy)}` : 'the composer refused the words' });
          // PHASE 348: an age note arm's note, on every Sessions answer.
          p348AgeNote(arm, answer);
          // Phase 381: a joined project arm's plain answer is summed whole too, so the probe reads the ids build 13 was sent.
          const summary = sessionsSummary(answer, typeof spec.sessions === 'string' || p381Spec !== undefined);
          if (cap !== null) {
            const bidi = answer.rows.find((r) => r.sessionId === cap.world.bidiId) ?? null;
            summary.bidi = bidi === null ? null : { id: bidi.sessionId, name: bidi.name, ageText: bidi.ageText };
          }
          // A list arm answers the Sessions tab's FIRST read honestly, so the
          // tab draws, and its refresh meets the body. A rename list arm's
          // world carries the honest start offer on that read too (Phase 349).
          if (spec.list === true && n === 1 && startOffer !== null) answer.start = startOffer;
          if (spec.list === true && n === 1) return send(res, 200, J(answer), { ...ev, honestFirst: true, sessions: summary });
          if (spec.list === true) {
            if (spec.raw === true) return sendRaw(req, rawAnswerOf(arm, J(answer)), ev);
            if (arm === 'huge-row') return send(res, 200, J({ ...answer, rows: [{ ...answer.rows[0], question: 'q'.repeat(HUGE_BYTES) }, ...answer.rows.slice(1)] }), ev);
            if (arm === 'malformed') return send(res, 200, `${J(answer).slice(0, 40)}`, ev);
            if (arm === 'missing-fields') {
              for (const r of answer.rows) {
                delete r.statusDot;
                delete r.sessionId;
              }
              return send(res, 200, J(answer), ev);
            }
            if (arm === 'never-completes') {
              res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'content-length': '100000' });
              res.write('{"asked":');
              emit({ kind: 'request', arm, ...ev, status: 200, bytes: 9, held: true });
              return;
            }
          }
          if (spec.sessions === 'malformed') return send(res, 200, malformedSessions(arm, answer), { ...ev, malformed: arm });
          // PHASE 349: a rename arm's key or rows (a list arm's first read was answered above).
          p349Sessions(arm, answer);
          // Phase 346: a start arm's key, last, as main spreads it.
          if (startOffer !== null) {
            answer.start = spec.start === 'key' ? hostileStartKey(arm, startOffer) : startOffer;
            return send(res, 200, J(answer), { ...ev, sessions: summary, start: spec.start === 'key' ? arm : 'offered' });
          }
          if (arm === 'unknown-status') for (const r of answer.rows) r.statusTitle = UNKNOWN_STATUS_TITLE;
          if (arm === 'unknown-dot') for (const r of answer.rows) r.statusDot = 'plaid';
          return send(res, 200, J(answer), { ...ev, sessions: summary });
        }
        if (url.pathname === '/v1/blocked') {
          blockedReads += 1;
          // PHASE 348: an age note arm's note, on every Needs input answer, the pairing's first among them.
          const answer = p348AgeNote(arm, structuredClone(world.blocked));
          // The first signed read is pairing's: a list arm answers it
          // honestly, so the app pairs and its LIST meets the body.
          if (ALL_ARMS[arm].list === true && blockedReads === 1) return send(res, 200, J(answer), { ...event, honestFirst: true });
          // A raw arm answers the LIST raw. The screen's raw arm
          // (screen-chunked) is the Screen's, so the list, pairing's first
          // read included, answers it honestly: answered raw, the phone
          // rightly refused to pair and never reached the Screen, and the arm
          // proved nothing about a chunked screen (the fix round of 2026-10-06).
          if (ALL_ARMS[arm].raw === true && ALL_ARMS[arm].list === true) return sendRaw(req, rawAnswerOf(arm, J(answer)), event);
          if (arm === 'huge-row') {
            const row = { ...answer.rows[0], question: 'q'.repeat(HUGE_BYTES) };
            return send(res, 200, J({ ...answer, rows: [row] }), event);
          }
          if (arm === 'unknown-status') {
            for (const r of [...answer.rows, ...answer.others]) r.statusLabel = 'levitating';
            for (const r of [...answer.rows, ...answer.others]) r.statusTitle = UNKNOWN_STATUS_TITLE;
          }
          if (arm === 'unknown-dot') for (const r of [...answer.rows, ...answer.others]) r.statusDot = 'plaid';
          if (arm === 'malformed') return send(res, 200, `${J(answer).slice(0, 40)}`, event);
          if (arm === 'missing-fields') {
            for (const r of [...answer.rows, ...answer.others]) {
              delete r.statusLabel;
              delete r.sessionId;
            }
          }
          if (arm === 'never-completes') {
            res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'content-length': '100000' });
            res.write('{"rows":[');
            emit({ kind: 'request', arm, ...event, status: 200, bytes: 9, held: true });
            return;
          }
          // PHASE 349: the blocked row arm's rows, on every read after pairing's.
          p349Blocked(arm, answer);
          // PHASE 381 (D3, D8): exactly one with=shared, and a door that answers it, holds the shared rows, each marked.
          if (p381Spec !== undefined) {
            const word = blockedWordOf(url.searchParams);
            event.sharedWord = word;
            if (word === 'asked' && sharedAnswers()) {
              answer.rows.push(...structuredClone(sharedRows.waiting).map((r) => markShared(r, sharedLevelOf(r.sessionId))));
              answer.others.push(...structuredClone(sharedRows.others).map((r) => markShared(r, sharedLevelOf(r.sessionId))));
              event.sharedRows = SHARED_IDS.length;
            }
          }
          return send(res, 200, J(answer), event);
        }
        if (url.pathname === '/v1/session') {
          // PHASE 348: a session a done Remove took is no listed session any more.
          if (removed.has(url.searchParams.get('id') ?? '')) return send(res, 404, '', { ...event, removed: true });
          // PHASE 381 (D9): a shared id's page, offering no End, Rename, Remove or reply, marked with its level last.
          if (p381Spec !== undefined && sharedLevelOf(url.searchParams.get('id') ?? '') !== null) {
            const id = url.searchParams.get('id');
            const row = [...sharedRows.waiting, ...sharedRows.others].find((r) => r.sessionId === id);
            const session = { ...structuredClone(world.session.session), ...structuredClone(row), end: { state: 'none' }, endConfirm: null, screen: true, reply: { question: null, mark: null, pressable: [], command: null, canSay: false } };
            return send(res, 200, J({ session: markShared(session, sharedLevelOf(id)), at: world.at }), { ...event, sharedLevel: sharedLevelOf(id) });
          }
          if (url.searchParams.get('id') !== world.sessionId) {
            const other = [...world.blocked.rows, ...world.blocked.others].find((r) => r.sessionId === url.searchParams.get('id'));
            if (other === undefined) return send(res, 404, '', event);
            // PHASE 349: the detail arm's own answer, its rename not a Boolean.
            return send(res, 200, J(p349Detail(arm, { session: { ...world.session.session, ...other }, at: world.at })), event);
          }
          return send(res, 200, J(p349Detail(arm, world.session)), event);
        }
        // /v1/turns
        const page = honestPage(world, url.searchParams);
        const first = url.searchParams.get('to') === null;
        if (arm === 'long-ask' && first && page.turns.length > 0) {
          page.turns[page.turns.length - 1] = { ...page.turns[page.turns.length - 1], askText: LONG_ASK, askClipped: false };
        }
        if (!first) {
          if (arm === 'pages-backwards') page.turns = page.turns.map((t) => ({ ...t, index: t.index + page.turns.length + 1 }));
          if (arm === 'pages-overlap') page.turns = page.turns.map((t) => ({ ...t, index: t.index + 1 }));
          if (arm === 'more-forever') {
            page.turns = [];
            page.more = true;
          }
        }
        if (arm === 'more-negative') {
          const to = first ? world.turns.length - 1 : Number(url.searchParams.get('to'));
          const limit = Math.max(1, Math.min(200, Number(url.searchParams.get('limit') ?? 20) || 20));
          page.turns = Array.from({ length: limit }, (_, k) => ({ ...world.turns[0], index: to - limit + 1 + k }));
          page.more = true;
        }
        return send(res, 200, J(page), event);
      });
    };

    // TLS 1.3 only, asking for a client certificate and checking it by PIN in
    // the handler rather than by a chain, the way the real door does.
    const door = createHttpsServer({ key: served.key, cert: served.cert, minVersion: 'TLSv1.3', requestCert: true, rejectUnauthorized: false }, handler);
    door.on('secureConnection', (s) => {
      counts.handshakes += 1;
      let clientPin = null;
      try {
        const peer = s.getPeerX509Certificate?.();
        if (peer !== undefined) clientPin = b64u(createHash('sha256').update(peer.publicKey.export({ type: 'spki', format: 'der' })).digest());
      } catch {
        clientPin = null;
      }
      emit({ kind: 'handshake', arm, servername: typeof s.servername === 'string' ? s.servername : null, clientPin, tls: s.getProtocol?.() ?? null });
    });
    door.on('connection', (s) => {
      sockets.add(s);
      s.on('close', () => sockets.delete(s));
    });
    servers.push(door);
    await new Promise((r, j) => {
      door.once('error', j);
      door.listen(0, '127.0.0.1', () => r());
    });
    const port = door.address().port;

    const exp = Date.now() + 3 * 60_000;
    const payload = J({ v: 3, host: doorName, port: HOSTILE_PUBLIC_PORT, fp: pinned.pin, dk, dx, ps, exp });
    return {
      arm,
      port,
      name: doorName,
      // Phase 345: whether its `pending` says it can send, and the twin's two lines.
      alerts: claimsAlerts,
      mirror,
      refuse,
      mirrored: () => mirrored.map((m) => ({ ...m })),
      publicPort: HOSTILE_PUBLIC_PORT,
      pin: pinned.pin,
      servedPin: served.pin,
      sans: pinned.sans,
      payload,
      dx,
      ps,
      sessionToOpen: world.sessionId,
      turnCount: world.turns.length,
      answers: world.answers ?? null,
      // Phase 317: the End the write arms' session offers, and where its words came from.
      endOffer: world.endOffer ?? null,
      endConfirm: world.endConfirm ?? null,
      endConfirmFrom: world.endConfirmFrom ?? null,
      // The door's own write sentences, which a write arm's `door` keys name.
      writeSentences: words === null ? null : { ...words.POCKET_WRITE_SENTENCES },
      // Phase 318: the reply offer the session carries, and the Mac's words a reply arm's `mac` names.
      replyOffer: world.replyOffer ?? null,
      // Phase 346: a start arm's honest offer.
      startOffer,
      replyWords: replyWordsNow,
      // Phase 348: a Remove arm's offer, the Mac's words a Phase 348 arm draws, and the sessions a done Remove took.
      removeConfirm: world.removeConfirm ?? null,
      p348Words: p348WordsNow === null ? null : { LIFECYCLE_SESSION_CHANGED: p348WordsNow.LIFECYCLE_SESSION_CHANGED, PASTE_CHARACTER: p348WordsNow.PASTE_CHARACTER, PASTE_THIS_MAC_ONLY: p348WordsNow.PASTE_THIS_MAC_ONLY },
      removedIds: () => [...removed],
      // Phase 349: whether a rename arm's rows, session and Sessions answer offer Rename.
      renameOffered: world.renameOffered === true,
      counts,
      // Phase 316.7: whether this door can compose /v1/sessions, and the cap world's own facts.
      sessionsComposer: sessionsKit !== null,
      sessionsComposerWhy: sessionsKitWhy,
      capBidiId: cap?.world.bidiId ?? null,
      capMachine: cap === null ? null : sessionsKit.seed.CAP_MACHINE,
      composeSessions,
      releaseSessions,
      // Phase 337: the Mac draws something new, and the Screen's lines so far.
      nextScreen,
      lines: () => lines,
      phone: () => phone,
      close: closeAll
    };
  } catch (err) {
    await closeAll();
    throw err;
  }
}

// ---------------------------------------------------------------------------
// serve: one arm, for a parent that reads lines
// ---------------------------------------------------------------------------

async function serve(arm, md3, extra = {}) {
  const out = (line) => process.stdout.write(`${line}\n`);
  const door = await startHostileDoor(arm, (event) => out(`P316_DOOR_EVENT:${J(event)}`), { md3, ...extra });
  let ending = false;
  const end = async () => {
    if (ending) return;
    ending = true;
    out(`P316_DOOR_END:${J(door.counts)}`);
    await door.close();
    process.exit(0);
  };
  for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(signal, () => void end());
  // A parent that dies closes this pipe; the door must not outlive it.
  process.stdin.on('end', () => void end());
  process.stdin.on('close', () => void end());
  // The one line a parent may send: the Mac updated (`missing-first`).
  let said = '';
  process.stdin.on('data', (chunk) => {
    said += chunk.toString('utf8');
    let at;
    while ((at = said.indexOf('\n')) !== -1) {
      if (said.slice(0, at).trim() === 'sessions-honest') door.releaseSessions();
      // Phase 337: the Mac drew something new on the Screen.
      if (said.slice(0, at).trim() === 'screen-next') door.nextScreen();
      // Phase 345: the twin's two lines. A line the arm does not take is said, never acted on.
      const line = said.slice(0, at).trim();
      if (line === 'twin-refuse' || line.startsWith('twin-mirror ')) {
        try {
          if (line === 'twin-refuse') door.refuse();
          else {
            const items = mirrorItemsOf(line.slice('twin-mirror '.length).trim());
            if (items === null) throw new Error('twin-mirror takes the base64url of a JSON array of ids or { id, name }');
            door.mirror(items);
          }
        } catch (err) {
          out(`P316_DOOR_EVENT:${J({ kind: 'twin-refused-line', arm, why: String(err?.message ?? err) })}`);
        }
      }
      said = said.slice(at + 1);
    }
  });
  process.stdin.resume();
  out(
    `P316_DOOR:${J({
      arm,
      port: door.port,
      name: door.name,
      alerts: door.alerts,
      publicPort: door.publicPort,
      pin: door.pin,
      servedPin: door.servedPin,
      payload: door.payload,
      sessionToOpen: door.sessionToOpen,
      turnCount: door.turnCount,
      // Phase 316.6: an md arm's turns, by name and size only.
      answers: door.answers === null ? null : door.answers.map((a) => ({ name: a.name, bytes: Buffer.byteLength(a.text) })),
      // Phase 317: the write arms' End, for the probe to hold the dialog to.
      endOffer: door.endOffer,
      endConfirm: door.endConfirm,
      endConfirmFrom: door.endConfirmFrom,
      writeSentences: door.writeSentences,
      // Phase 318: the reply arms' offer and the Mac's words they draw.
      replyOffer: door.replyOffer,
      replyWords: door.replyWords,
      // Phase 346: a start arm's honest offer, for the probe to hold the sheet to.
      startOffer: door.startOffer,
      // Phase 348: a Remove arm's offer and the Mac's words a Phase 348 arm draws, for the probe to hold the phone to.
      removeConfirm: door.removeConfirm,
      p348Words: door.p348Words,
      // Phase 349: whether a rename arm's rows, session and Sessions answer offer Rename.
      renameOffered: door.renameOffered,
      // Phase 316.7: the sessions read.
      sessionsComposer: door.sessionsComposer,
      sessionsComposerWhy: door.sessionsComposerWhy,
      capBidiId: door.capBidiId,
      capMachine: door.capMachine
    })}`
  );
}

// ---------------------------------------------------------------------------
// --self-test: every arm driven by the node phone, no Simulator
// ---------------------------------------------------------------------------

/** Whether a raw answer is the shape its HTTP arm claims, and the parts it was read from. */
export function rawSays(arm, bytes) {
  const { status, headers: lines, body, headBytes } = splitRaw(bytes);
  const lengths = lines.filter((l) => /^content-length:/i.test(l));
  const declared = lengths.length === 1 ? Number(lengths[0].split(':')[1]) : null;
  const says = {
    chunked: lines.some((l) => /^transfer-encoding:\s*chunked$/i.test(l)) && lengths.length === 0,
    'no-length': lengths.length === 0 && !lines.some((l) => /^transfer-encoding:/i.test(l)) && body.length > 0,
    'two-lengths': lengths.length === 2,
    'over-cap': declared !== null && declared > 2 * 1024 * 1024 && body.length === declared,
    'huge-header': lines.some((l) => l.length >= HUGE_HEADER_BYTES) && headBytes > 16 * 1024,
    'not-http11': /^HTTP\/1\.0 200 /.test(status),
    'early-close': declared !== null && body.length < declared,
    'not-json': status.startsWith('HTTP/1.1 200 ') && lines.some((l) => /^content-type:\s*text\/plain/i.test(l)) && declared === body.length
  }[arm];
  return { status, headers: lines, body, headBytes, lengths, declared, says };
}

/** Split a raw answer into its status line, its header lines and its body. */
export function splitRaw(bytes) {
  const at = bytes.indexOf('\r\n\r\n');
  if (at === -1) return { status: bytes.toString('latin1').split('\r\n')[0], headers: [], body: Buffer.alloc(0), headBytes: bytes.length };
  const lines = bytes.subarray(0, at).toString('latin1').split('\r\n');
  return { status: lines[0], headers: lines.slice(1), body: bytes.subarray(at + 4), headBytes: at + 4 };
}

/**
 * THE NODE PHONE AGAINST THE SHIPPING TYPESCRIPT. build/p316/node-phone.mjs is
 * written from the SPEC's wire format and never from src/main/pocket/, and
 * ios/TortieTests/Fixtures/vectors.json is what the SHIPPING pairing.ts and
 * tls.ts wrote (build/p316/vectors.mjs). Where the two agree, the node phone
 * every probe pairs with speaks the Mac's wire; where they do not, one of them
 * is wrong, and the arm names which field.
 */
function vectorsAgree() {
  const file = join(ROOT, 'ios', 'TortieTests', 'Fixtures', 'vectors.json');
  const v = JSON.parse(readFileSync(file, 'utf8'));
  const x25519 = (seedHex) => createPrivateKey({ key: Buffer.concat([Buffer.from('302e020100300506032b656e04220420', 'hex'), Buffer.from(seedHex, 'hex')]), format: 'der', type: 'pkcs8' });
  const k = v.keys;
  const opened = openPresentation(v.seal.secret, Buffer.from(v.seal.fromPhone.body, 'utf8'));
  const offers = (v.qr ?? []).map((q) => readOffer(q.payload));
  const allowed = pairAnswerOf({ body: v.pairAnswers.allowed });
  // The phone's refusals of a code, on the shipping code's own bytes with one
  // thing changed each (SPEC §4.8.1): an earlier version, an address for a
  // host, a port that is not 8443 or 10000, a tailnet key, a host off ts.net.
  const good = JSON.parse(v.qr[0].payload);
  const variant = (patch) => readOffer(J({ ...good, ...patch })).ok;
  const withTk = readOffer(J({ ...good, tk: 'tskey-auth-kMADEUP-0' })).ok;
  const rows = [
    ['a v:2 code is refused', variant({ v: 2 }) === false],
    ['a code naming an address is refused', variant({ host: '100.64.0.1' }) === false],
    ['a code naming port 443 is refused', variant({ port: 443 }) === false],
    ['a code carrying a tailnet key is refused', withTk === false],
    ['a code naming a host off ts.net is refused', variant({ host: 'p330-mac.example.com' }) === false],
    ['the phone id', phoneIdOf(k.phoneSigningKey) === v.identity.phoneId],
    ['the three-key fingerprint', fingerprintOf(k.phoneSigningKey, k.phoneExchangeKey, k.clientKey) === v.identity.fingerprint],
    ['the binding', bindingOf(x25519(k.phoneExchangeSeed), k.macExchangeKey, k.macExchangeKey, k.phoneExchangeKey) === v.identity.binding],
    ['the client-key pin', clientKeyPinOf(k.clientKey) === v.identity.clientPin],
    ['the challenge', challengeOf(v.seal.secret) === v.seal.challenge],
    ['the proof text', proofTextOf(v.seal.challenge, v.seal.fromPhone.iv, v.seal.fromPhone.ct, v.seal.fromPhone.tag) === v.seal.fromPhone.proof],
    ['the presentation opens and its proof holds', opened !== null && opened.proofOk && opened.clientKey === k.clientKey && opened.label === v.seal.label],
    ['every code reads the phone\'s way', offers.length > 0 && offers.every((o) => o.ok)],
    ['the certificate names the client key', adoptCertificate({ clientKey: v.client.clientKey }, v.client.certificateDer).ok],
    ['allowed carries the certificate and nothing else', allowed.state === 'allowed' && J(allowed.keys) === J(['cert', 'state'])]
  ];
  return { ok: rows.every(([, ok]) => ok), failed: rows.filter(([, ok]) => !ok).map(([name]) => name), count: rows.length };
}

/** The listener the self-test names; nothing listens there, and nothing dials it. */
const SELF_TEST_MD3 = '127.0.0.1:9';

async function selfTest() {
  const results = [];
  const check = (arm, ok, said) => {
    results.push({ arm, ok, said });
    process.stdout.write(`${ok ? 'ok  ' : 'FAIL'} ${arm.padEnd(16)} ${said}\n`);
  };
  try {
    const agreed = vectorsAgree();
    check('vectors', agreed.ok, agreed.ok ? `the node phone agrees with the shipping TypeScript's vectors on all ${String(agreed.count)} fields` : `the node phone DISAGREES with the shipping TypeScript's vectors on ${J(agreed.failed)}`);
  } catch (err) {
    check('vectors', false, `the vectors could not be read: ${String(err?.message ?? err)}`);
  }
  for (const arm of Object.keys(HOSTILE_ARMS)) {
    const events = [];
    let door = null;
    try {
      door = await startHostileDoor(arm, (e) => events.push(e), { md3: SELF_TEST_MD3 });
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      if (arm === 'wrong-key') {
        const p = makePhone('p316 self-test phone', qr.dx);
        const got = await present(d, sealPresentation(qr.ps, p));
        check(arm, got.status === 0 && /not the pinned/.test(got.error ?? '') && door.counts.requests === 0 && door.pin !== door.servedPin, `the pinned client stopped at the handshake (${got.error ?? got.status}); the door served ${String(door.counts.requests)} request(s)`);
        continue;
      }
      const phone = makePhone('p316 self-test phone', qr.dx);
      if (arm === 'pair-word') {
        const got = await present(d, sealPresentation(qr.ps, phone));
        let word = null;
        try {
          word = JSON.parse(got.body).state;
        } catch {
          word = null;
        }
        check(arm, !['pending', 'allowed', 'refused'].includes(word), `/pair answered ${J(word)}`);
        continue;
      }
      // A presentation whose proof is signed by another key is refused, so the
      // door checks the proof the phone must make.
      const stranger = generateKeyPairSync('ed25519').privateKey;
      const forged = await present(d, sealPresentation(qr.ps, phone, { signWith: stranger }));
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const cert = paired.ok ? new X509Certificate(paired.cert.der) : null;
      if (!paired.ok || JSON.parse(forged.body).state !== 'refused') {
        check(arm, false, `pairing answered ${J(paired.words)} (${paired.why}); a proof by another key answered ${J(forged.body)}`);
        continue;
      }
      // PHASE 337: THE SCREEN ARMS, read with the node phone's own
      // re-derivation of the phone's refusals (`screenAnswerProblems`), and
      // the kept-line arms read as RAW bytes on one TLS connection.
      if (HOSTILE_ARMS[arm].screen === true) {
        const spec = HOSTILE_ARMS[arm];
        const sid = door.sessionToOpen;
        /** One signed GET of the screen, written as raw bytes, kept alive, on its own TLS connection. */
        const rawScreen = (timeoutMs) => {
          const target = screenTarget(sid);
          const h = signedHeadersFor(phone, 'GET', target, Buffer.alloc(0));
          const bytes = `GET ${target} HTTP/1.1\r\nHost: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}\r\n${Object.entries(h).map(([k, v]) => `${k}: ${v}`).join('\r\n')}\r\nConnection: keep-alive\r\n\r\n`;
          return rawExchange({ door: d, bytes: Buffer.from(bytes, 'utf8'), identity: phone, timeoutMs });
        };
        if (spec.kept !== undefined) {
          // The FIRST read is the one the arm answers its way.
          const got = await rawScreen(7_000);
          const text = got.bytes.toString('utf8');
          const answers = (text.match(/HTTP\/1\.1 200/g) ?? []).length;
          const closeSaid = /\r\nconnection: close\r\n/i.test(text);
          const keptSaid = /\r\nconnection: keep-alive\r\n/i.test(text);
          const ok = spec.kept === 'stray' ? answers === 2 && keptSaid : spec.kept === 'close' ? answers === 1 && closeSaid : answers === 1 && keptSaid && got.error !== 'timed out';
          check(arm, ok, `one kept-alive request answered ${String(answers)} time(s) on its connection${closeSaid ? ', saying Connection: close' : keptSaid ? ', saying keep-alive' : ''}, then the door ${got.error === 'timed out' ? 'kept it open' : 'closed it'}`);
          continue;
        }
        // Pairing's first signed read is /v1/blocked, and a screen arm answers
        // it, and every list read, honestly (the fix round of 2026-10-06).
        const pairingRead = await signedGet(phone, d, '/v1/blocked');
        let pairingOk = false;
        try {
          pairingOk = pairingRead.status === 200 && Array.isArray(JSON.parse(pairingRead.body).rows);
        } catch {
          pairingOk = false;
        }
        const first = await screenRead(phone, d, sid);
        const firstOk = pairingOk && first.status === 200 && first.answer !== null && screenAnswerProblems(first.answer).length === 0 && first.answer.screen !== null;
        if (spec.keys === true) {
          const sent = await sendKeys(phone, d, sid, [{ t: 'echo p316' }], { turn: first.answer?.screen?.turn ?? `${'0'.repeat(16)}-0`, dialog: null });
          const said = sent.status === 200 ? JSON.parse(sent.body) : null;
          const posts = events.filter((e) => e.kind === 'request' && e.route === 'POST /v1/keys').length;
          const ok = arm === 'keys-404' ? sent.status === 404 : sent.status === 200 && said?.write !== sent.write && said?.outcome === 'done';
          check(arm, firstOk && ok && posts === 1, `the first /v1/screen answered ${String(first.status)} and drew; the keys write answered ${String(sent.status)}${said === null ? '' : ` echoing ${said.write === sent.write ? 'its own id' : 'another id'}`}; ${String(posts)} POST(s)`);
          continue;
        }
        if (arm === 'screen-never-answers') {
          const second = await screenRead(phone, d, sid, { timeoutMs: 1_500 });
          check(arm, firstOk && second.status !== 200, `the first /v1/screen drew; the second answered ${second.status === 0 ? 'nothing' : String(second.status)} within 1.5 s (${String(second.error)})`);
          continue;
        }
        if (spec.raw === true) {
          const raw = await rawScreen(5_000);
          const chunked = /\r\ntransfer-encoding: chunked\r\n/i.test(raw.bytes.toString('utf8'));
          check(arm, firstOk && chunked, `the first /v1/screen drew; the second was written as raw bytes${chunked ? ' with Transfer-Encoding: chunked' : ' WITHOUT Transfer-Encoding: chunked'}, which the phone's reader refuses`);
          continue;
        }
        const second = await screenRead(phone, d, sid);
        const problems = second.answer === null ? ['no answer'] : screenAnswerProblems(second.answer);
        check(arm, firstOk && second.status === 200 && problems.length > 0, `the first /v1/screen drew; the second is refused for ${J(problems.slice(0, 2))}`);
        continue;
      }
      // PHASE 337.1: THE SCROLLBACK ARMS, read with the node phone's own
      // re-derivation of the phone's refusals (`scrollbackAnswerProblems`):
      // the Screen honest and offering the door's history, each page the arm's.
      if (typeof HOSTILE_ARMS[arm].scrollback === 'string') {
        const spec = HOSTILE_ARMS[arm];
        const sid = door.sessionToOpen;
        const pairingRead = await signedGet(phone, d, '/v1/blocked');
        const screen = await screenRead(phone, d, sid);
        const sc = screen.answer?.screen ?? null;
        const screenOk = pairingRead.status === 200 && screen.status === 200 && sc !== null && screenAnswerProblems(screen.answer).length === 0 && sc.depth === HOSTILE_HISTORY_DEPTH && sc.space === HOSTILE_SPACE;
        const H = typeof sc?.depth === 'number' ? sc.depth : HOSTILE_HISTORY_DEPTH;
        const wrap = typeof sc?.cols === 'number' ? sc.cols : 120;
        const firstAsk = { from: H - 100, count: 100, depth: H, wrap, keep: 'bottom' };
        const olderAsk = { from: H - 192, count: 100, depth: H, wrap, keep: 'bottom' };
        const honestTexts = (ask) => honestPageOf({ id: sid, ...ask }, historyLineOf).rows.map(screenRowText);
        if (arm === 'scrollback-never') {
          const p = await scrollbackRead(phone, d, sid, { ...firstAsk, timeoutMs: 1_500 });
          check(arm, screenOk && p.status !== 200, `the Screen drew with a history of ${String(H)}; the page answered ${p.status === 0 ? 'nothing' : String(p.status)} within 1.5 s (${String(p.error)})`);
          continue;
        }
        if (arm === 'scrollback-404') {
          const p = await scrollbackRead(phone, d, sid, firstAsk);
          check(arm, screenOk && p.status === 404 && p.answer === null, `the Screen drew; the page answered ${String(p.status)}`);
          continue;
        }
        if (spec.raw === true) {
          const target = scrollbackTarget(sid, firstAsk);
          const request = Buffer.from([`GET ${target} HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(signedHeaders(phone, target)).map(([k, v]) => `${k}: ${v}`), 'Connection: close', '', ''].join('\r\n'), 'utf8');
          const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
          const chunked = /\r\ntransfer-encoding: chunked\r\n/i.test(raw.bytes.toString('utf8'));
          check(arm, screenOk && raw.handshook && chunked, `the Screen drew; the page was written as raw bytes${chunked ? ' with Transfer-Encoding: chunked' : ' WITHOUT Transfer-Encoding: chunked'}, which the phone's reader refuses`);
          continue;
        }
        // PHASE 337.3: the fill's page at open answered moved, as main's absence and in the Mac's own words; every
        // later page honest, the very same ask again among them, so a drag pages the door's own lines.
        if (spec.fillOnce === true) {
          const { SCROLLBACK_MOVED } = await screenWords();
          const p1 = await scrollbackRead(phone, d, sid, firstAsk);
          const prob1 = p1.answer === null ? ['no answer'] : scrollbackAnswerProblems(p1.answer, firstAsk);
          const moved = p1.status === 200 && prob1.length === 0 && p1.answer.why === 'moved' && p1.answer.sentence === SCROLLBACK_MOVED && p1.answer.rows.length === 0 && p1.answer.from === null;
          const honestAt = async (ask) => {
            const p = await scrollbackRead(phone, d, sid, ask);
            const prob = p.answer === null ? ['no answer'] : scrollbackAnswerProblems(p.answer, ask);
            return { ok: p.status === 200 && prob.length === 0 && p.answer.why === null && J(p.answer.rows.map(screenRowText)) === J(honestTexts(ask)), prob };
          };
          const again = await honestAt(firstAsk);
          const older = await honestAt(olderAsk);
          const hostileEvents = events.filter((e) => e.kind === 'request' && e.route === 'GET /v1/scrollback' && e.hostile === arm).length;
          check(arm, screenOk && moved && again.ok && older.ok && hostileEvents === 1, `the Screen drew with a history of ${String(H)}; the first page answered ${String(p1.status)} ${J(p1.answer?.why ?? null)} with the Mac's own sentence: ${String(p1.answer?.sentence === SCROLLBACK_MOVED)} and no row (refused for ${J(prob1)}); the same ask again and an older page honest: ${String(again.ok)} and ${String(older.ok)} (${J([...again.prob, ...older.prob].slice(0, 2))}); ${String(hostileEvents)} hostile page(s) in all`);
          continue;
        }
        // extra-rows is read on an older page, where its rows stay inside the depth, so only the asked range refuses it.
        const ask1 = arm === 'scrollback-extra-rows' ? olderAsk : firstAsk;
        const p1 = await scrollbackRead(phone, d, sid, ask1);
        const prob1 = p1.answer === null ? ['no answer'] : scrollbackAnswerProblems(p1.answer, ask1);
        if (arm === 'scrollback-overlap-lie') {
          const p2 = await scrollbackRead(phone, d, sid, olderAsk);
          const prob2 = p2.answer === null ? ['no answer'] : scrollbackAnswerProblems(p2.answer, olderAsk);
          const want = honestTexts(olderAsk);
          const lied = p2.answer !== null && p2.answer.rows.length === want.length && p2.answer.rows.every((row, k) => screenRowText(row) !== want[k]);
          const firstHonest = p1.answer !== null && J(p1.answer.rows.map(screenRowText)) === J(honestTexts(firstAsk));
          check(arm, screenOk && prob1.length === 0 && firstHonest && prob2.length === 0 && lied, `the first page honest (${String(firstHonest)}, refused for ${J(prob1)}); the older page well formed (${J(prob2)}) and every row of it a lie, its 8 overlap rows among them: ${String(lied)}`);
          continue;
        }
        if (arm === 'scrollback-space') {
          check(arm, screenOk && prob1.length === 0 && p1.answer?.space === HOSTILE_OTHER_SPACE && p1.answer.space !== sc?.space, `the page is well formed (${J(prob1)}) and names the space ${J(p1.answer?.space)}, the picture ${J(sc?.space)}`);
          continue;
        }
        const shaped = arm !== 'scrollback-extra-rows' || (p1.answer !== null && p1.answer.rows.length === ask1.count + 10 && p1.answer.from + p1.answer.rows.length <= p1.answer.depth);
        check(arm, screenOk && p1.status === 200 && prob1.length > 0 && shaped, `the Screen drew with a history of ${String(H)}; the page${arm === 'scrollback-extra-rows' ? ` holds ${String(p1.answer?.rows?.length)} rows for ${String(ask1.count)} asked, inside its depth: ${String(shaped)}, and` : ''} is refused for ${J(prob1.slice(0, 2))}`);
        continue;
      }
      // PHASE 346: THE START ARMS, read with the node phone's own reading of a
      // start's answer (`startAnswerOf`) and this file's re-derivation of the
      // phone's reading of the key (`startKeyProblems`).
      if (typeof HOSTILE_ARMS[arm].start === 'string') {
        const spec = HOSTILE_ARMS[arm];
        const sessions = await readSessions(phone, d, {});
        const asked = askedOf({});
        const { start: key, ...rest } = sessions.answer ?? {};
        const restProblems = sessions.answer === null ? ['no answer'] : sessionsAnswerProblems(rest, asked);
        const keyProblems = startKeyProblems(key);
        if (spec.start === 'key') {
          // The waiting key is a key the phone reads (D9: it draws nothing for it); every other key arm's is read as absent.
          const keyOk = arm === 'start-key-waiting' ? keyProblems.length === 0 && J(key) === J({ state: 'waiting' }) : keyProblems.length > 0 && keyProblems[0] !== 'absent';
          const noStart = await startSession(phone, d, { project: 'p346-project', agent: 'claude' });
          check(arm, sessions.status === 200 && restProblems.length === 0 && keyOk && noStart.status === 200, `/v1/sessions answered ${String(sessions.status)}, the rest drawn (refused for ${J(restProblems)}), the start key ${arm === 'start-key-waiting' ? `reads ${J(key)}` : `read as absent for ${J(keyProblems.slice(0, 2))}`}; a start sent anyway answered ${String(noStart.status)}`);
          continue;
        }
        const offer = key;
        const project = offer?.chosen ?? '';
        const startPosts = () => events.filter((e) => e.kind === 'request' && e.route === 'POST /v1/start');
        if (spec.start === 'hold') {
          const write = randomBytes(16).toString('hex');
          const first = await startSession(phone, d, { project, agent: 'claude', write, timeoutMs: 1_500 });
          const again = await startSession(phone, d, { project, agent: 'claude', write });
          const read = startAnswerOf(again, write);
          const posts = startPosts();
          const same = posts.length === 2 && posts[0].bodySha === posts[1].bodySha && posts[0].startWrite === write && posts[1].startWrite === write && posts.every((e) => e.verified === 'ok' && e.channelHeld === true && e.offered === true);
          check(arm, keyProblems.length === 0 && first.status === 0 && read.ok && read.answer.outcome === 'done' && read.answer.session?.id === door.sessionToOpen && same, `the offer drawn (${J(keyProblems)}); the first start answered ${first.status === 0 ? `nothing (${String(first.error)})` : String(first.status)}; the same id again ${read.ok ? read.answer.outcome : read.why}; ${String(posts.length)} POST(s), their bodies ${same ? 'the same bytes' : 'NOT the same bytes'}`);
          continue;
        }
        if (spec.rawAnswer !== undefined) {
          const write = randomBytes(16).toString('hex');
          const body = writeBodyOf({ agent: 'claude', project, write });
          const h = signedHeadersFor(phone, 'POST', '/v1/start', body);
          const request = Buffer.concat([Buffer.from([`POST /v1/start HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(h).map(([k, v]) => `${k}: ${v}`), 'content-type: application/json', `content-length: ${String(body.length)}`, 'Connection: close', '', ''].join('\r\n'), 'utf8'), body]);
          const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
          const r = rawSays(spec.rawAnswer, raw.bytes);
          check(arm, keyProblems.length === 0 && raw.handshook && r.says === true && startPosts().length === 1, `the offer drawn (${J(keyProblems)}); the start answered as raw bytes ${J(r.status)} in the ${spec.rawAnswer} shape: ${String(r.says)}`);
          continue;
        }
        if (spec.remote === true) {
          // THE FIX ROUND (NP4): the project on the ready machine, with that machine's one agent.
          const farPlace = (offer?.places ?? []).find((p) => p.id === START_FAR.id) ?? null;
          const far = (offer?.projects ?? []).find((p) => p.place === START_FAR.id)?.id ?? '';
          const agent = farPlace?.agents?.[0] ?? '';
          const write = randomBytes(16).toString('hex');
          const got = await startSession(phone, d, { project: far, agent, write });
          const read = startAnswerOf(got, write);
          const posts = startPosts();
          const named = posts.length === 1 && posts[0].verified === 'ok' && posts[0].channelHeld === true && posts[0].keys === 'agent,project,write' && posts[0].startProject === far && posts[0].startAgent === agent && posts[0].startPlace === START_FAR.id;
          check(arm, keyProblems.length === 0 && farPlace?.ready === true && agent === 'codex' && read.ok && read.answer.outcome === 'done' && read.answer.session?.id === door.sessionToOpen && named, `the offer drawn (${J(keyProblems)}); a start of ${J(agent)} in the project on ${START_FAR.id} answered ${read.ok ? read.answer.outcome : read.why}; ${String(posts.length)} POST(s), naming ${J(posts.map((e) => [e.startProject === far ? 'that project' : e.startProject, e.startAgent, e.startPlace]))}`);
          continue;
        }
        const write = randomBytes(16).toString('hex');
        const got = await startSession(phone, d, { project, agent: 'claude', write });
        const read = startAnswerOf(got, write);
        const shape = {
          'start-answer-wrong-verb': !read.ok && /^verb/.test(read.why),
          'start-answer-no-echo': !read.ok && /echo/.test(read.why),
          'start-answer-done-no-session': !read.ok && /session/.test(read.why),
          'start-answer-refused-no-reason': !read.ok && /reason/.test(read.why),
          'start-answer-unknown-reason': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'sideways' && read.answer.sentence === START_UNKNOWN_SENTENCE,
          'start-honest': read.ok && read.answer.outcome === 'done' && read.answer.session?.id === door.sessionToOpen,
          'start-404': got.status === 404 && got.body === ''
        }[arm];
        const posts = startPosts();
        check(arm, keyProblems.length === 0 && offer?.state === 'offered' && shape === true && posts.length === 1 && posts[0].verified === 'ok' && posts[0].channelHeld === true && posts[0].offered === true && posts[0].keys === 'agent,project,write', `the offer drawn (${J(keyProblems)}); the one POST answered ${String(got.status)} ${got.body.slice(0, 140)} (read: ${read.ok ? 'whole' : read.why}); ${String(posts.length)} POST(s), verified over its body with the client identity`);
        continue;
      }
      // PHASE 316.7: THE SESSIONS ARMS, read with the node phone's own
      // re-derivation of the phone's refusals (`sessionsAnswerProblems`).
      if (typeof HOSTILE_ARMS[arm].sessions === 'string') {
        const spec = HOSTILE_ARMS[arm];
        const asked = askedOf({});
        const first = await readSessions(phone, d, {});
        const blockedRead = await signedGet(phone, d, '/v1/blocked');
        const honest = door.composeSessions(new URLSearchParams(sessionsTarget({}).split('?')[1]));
        const honestProblems = honest === null ? ['the composer refused the default words'] : sessionsAnswerProblems(honest, asked);
        if (spec.sessions === 'missing' || spec.sessions === 'missing-first') {
          // The older face's own appear read: still refused, on both arms.
          const again = await readSessions(phone, d, {});
          // `missing-first` answers only once it is told the Mac updated.
          const releasedAt = events.length;
          if (spec.sessions === 'missing-first') door.releaseSessions();
          const told = spec.sessions === 'missing' || events.slice(releasedAt).some((e) => e.kind === 'sessions-released');
          const after = await readSessions(phone, d, {});
          const wantAfter = spec.sessions === 'missing' ? after.status === 404 : after.status === 200 && sessionsAnswerProblems(after.answer, asked).length === 0;
          check(arm, first.status === 404 && blockedRead.status === 200 && again.status === 404 && told && wantAfter && honestProblems.length === 0, `the first /v1/sessions answered ${String(first.status)}, /v1/blocked ${String(blockedRead.status)}, the next /v1/sessions ${String(again.status)}${spec.sessions === 'missing-first' ? `, then, ${told ? 'told' : 'NOT told'} the Mac updated, ${String(after.status)}${after.answer !== null ? ` with ${String(after.answer.rows.length)} row(s), refused for ${J(sessionsAnswerProblems(after.answer, asked))}` : ''}` : `, and after that ${String(after.status)}`}`);
          continue;
        }
        if (spec.sessions === 'cap') {
          const a = first.answer;
          const problems = a === null ? ['no answer'] : sessionsAnswerProblems(a, asked);
          const apps = (a?.groups ?? []).filter((g) => g.label === 'app');
          const localApps = apps.filter((g) => g.machine === null && typeof g.folder === 'string' && g.folder !== '');
          const remoteApp = apps.filter((g) => g.machine === door.capMachine?.label && g.folder === null);
          const bidi = (a?.rows ?? []).find((r) => r.sessionId === door.capBidiId) ?? null;
          // The one clip (SPEC D5): 199 units then the ellipsis, one fewer when
          // the last kept unit is a high surrogate, which none may end on.
          const clipped = (a?.rows ?? []).filter((r) => r.name.length <= 200 && r.name.endsWith('\u2026'));
          const torn = clipped.filter((r) => {
            const c = r.name.charCodeAt(r.name.length - 2);
            return c >= 0xd800 && c <= 0xdbff;
          });
          const leftOut = (a?.groups ?? []).filter((g) => g.omitted > 0).length;
          const ok = first.status === 200 && problems.length === 0 && a.rows.length === SESSIONS_MAX_ROWS && a.omitted > 0 && leftOut > 0 && localApps.length === 2 && remoteApp.length === 1 && bidi !== null && a.machines.length === 2 && a.agents.length === 2 && sessionsBudgetBytes(a) <= SESSIONS_BUDGET_BYTES && first.bytes <= ANSWER_MAX_BYTES && clipped.length > 0 && torn.length === 0;
          check(arm, ok, `${String(first.status)}: ${String(a?.rows?.length)} row(s), omitted ${String(a?.omitted)} over ${String(leftOut)} group(s), ${String(sessionsBudgetBytes(a))} budget bytes and ${String(first.bytes)} on the wire; app groups: ${String(localApps.length)} local with a folder, ${String(remoteApp.length)} on ${String(door.capMachine?.label)} with none; the bidi row ${bidi === null ? 'NOT drawn' : `${String(bidi.name.length)} units`}; ${String(clipped.length)} name(s) clipped with an ellipsis, ${String(torn.length)} torn inside a surrogate pair; ${String(a?.machines?.length)} machine and ${String(a?.agents?.length)} agent choice(s); refused for ${J(problems)}`);
          continue;
        }
        // A malformed arm: every read answers its body, which the phone's
        // re-derived refusals must refuse for the arm's own reason, beside an
        // honest answer to the same words that they draw.
        const again = await readSessions(phone, d, {});
        const problems = first.answer === null ? ['the body does not parse'] : sessionsAnswerProblems(first.answer, asked);
        const own = problems.some((p) => p.includes(spec.breaks));
        check(arm, first.status === 200 && again.status === 200 && own && honestProblems.length === 0 && blockedRead.status === 200, `the body is refused for ${J(problems)}${own ? '' : `, NOT for its own reason (${spec.breaks})`}; the honest answer to the same words ${honestProblems.length === 0 ? 'is drawn' : `is refused too: ${J(honestProblems)}`}; /v1/blocked ${String(blockedRead.status)}`);
        continue;
      }
      // A list arm answers pairing's first signed read honestly and the
      // list's next read with its body, so both are read here, in that order.
      const listArm = HOSTILE_ARMS[arm].list === true;
      const firstRead = listArm ? await signedGet(phone, d, '/v1/blocked') : null;
      let firstBody = null;
      try {
        firstBody = firstRead === null ? null : JSON.parse(firstRead.body);
      } catch {
        firstBody = null;
      }
      const honestFirst = !listArm || (firstRead.status === 200 && Array.isArray(firstBody?.rows) && firstBody.rows.length > 0);
      if (!honestFirst) {
        check(arm, false, `the first signed read (pairing's) answered ${String(firstRead.status)} and ${firstBody === null ? 'does not parse' : 'parses without rows'}, not honestly`);
        continue;
      }
      /** Every signed read so far presented the client identity, over TLS 1.3, with the name as SNI and Host; and there was one. */
      const mtlsNow = () => {
        const reads = events.filter((e) => e.kind === 'request' && e.verified !== undefined);
        return reads.length > 0 && reads.every((e) => e.channelHeld === true && e.servername === HOSTILE_NAME && e.host === `${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}` && e.tls === 'TLSv1.3');
      };
      const first = listArm ? 'the first read honest and presenting its identity, then ' : '';
      if (listArm) {
        // PHASE 316.7: the Sessions tab's read meets the same body, its first
        // answer honest and its refresh the arm's.
        const s1 = await readSessions(phone, d, {});
        const s1Problems = s1.answer === null ? ['no answer'] : sessionsAnswerProblems(s1.answer, askedOf({}));
        let s2Says = false;
        let s2Said = '';
        if (HOSTILE_ARMS[arm].raw === true) {
          const target = sessionsTarget({});
          const request = Buffer.from([`GET ${target} HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(signedHeaders(phone, target)).map(([k, v]) => `${k}: ${v}`), 'Connection: close', '', ''].join('\r\n'), 'utf8');
          const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
          const r = rawSays(arm, raw.bytes);
          s2Says = raw.handshook && r.says === true;
          s2Said = `the raw answer ${J(r.status)}`;
        } else {
          const s2 = await readSessions(phone, d, {}, { timeoutMs: arm === 'never-completes' ? 3_000 : 20_000 });
          s2Says = {
            'huge-row': s2.bytes > HUGE_BYTES,
            malformed: s2.status === 200 && s2.answer === null,
            'missing-fields': s2.status === 200 && s2.answer !== null && s2.answer.rows.every((r) => r.sessionId === undefined && r.statusDot === undefined),
            'never-completes': s2.status === 0 && /timed out|socket hang up/.test(s2.error ?? '')
          }[arm] === true;
          s2Said = `${String(s2.status)}, ${String(s2.bytes)} byte(s)${s2.error ? ` (${s2.error})` : ''}`;
        }
        check(`${arm} (sessions)`, s1.status === 200 && s1Problems.length === 0 && s2Says, `the Sessions tab's first /v1/sessions answered ${String(s1.status)}, refused for ${J(s1Problems)}; its refresh ${s2Said}, the arm's shape: ${String(s2Says)}`);
      }
      if (HOSTILE_ARMS[arm].raw === true) {
        const target = '/v1/blocked';
        const headers = signedHeaders(phone, target);
        const request = Buffer.from(
          [`GET ${target} HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(headers).map(([k, v]) => `${k}: ${v}`), 'Connection: close', '', ''].join('\r\n'),
          'utf8'
        );
        const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
        const mtls = mtlsNow();
        const { status, headers: lines, body, lengths, declared, says } = rawSays(arm, raw.bytes);
        check(arm, raw.handshook && says === true && mtls, `${first}the raw answer: ${J(status)}, ${String(lines.length)} header line(s) (${lengths.length} Content-Length${declared === null ? '' : ` = ${String(declared)}`}), ${String(body.length)} body byte(s); every signed read over TLS 1.3 with the client identity, the name as SNI and Host: ${String(mtls)}`);
        continue;
      }
      if (HOSTILE_ARMS[arm].md === true) {
        // THE MARKDOWN ARMS: the list honest, then the conversation paged
        // whole, every answer the fixture byte for byte with {{MD3}} filled.
        const blocked = await signedGet(phone, d, '/v1/blocked');
        const paged = await pageBack(phone, d, door.sessionToOpen, 20, 50);
        const all = paged.pages.slice().reverse().flatMap((p) => p.turns);
        const want = markdownAnswers(arm, SELF_TEST_MD3);
        const same = all.length === want.length && all.every((t, k) => t.answerText === want[k].text && t.askText === `p3166 md ${want[k].name}`);
        const filled = all.every((t) => !t.answerText.includes('{{MD3}}')) && all.some((t) => t.answerText.includes(SELF_TEST_MD3)) === (arm === 'md-hostile');
        const total = want.reduce((n, a) => n + Buffer.byteLength(a.text), 0);
        const pageBytes = Math.max(...paged.pages.map((p) => Buffer.byteLength(J(p))));
        const sized = arm === 'md-hostile' ? total < MD_HOSTILE_BYTES : pageBytes <= MD_HUGE_PAGE_BYTES && want.every((a) => a.text.length > 512 * 1024);
        const mtls = mtlsNow();
        check(
          arm,
          blocked.status === 200 && paged.ok && same && filled && sized && mtls,
          `the list ${String(blocked.status)}; ${String(all.length)} of ${String(want.length)} turns paged back over ${String(paged.pages.length)} page(s), every answer the fixture byte for byte: ${String(same)}; {{MD3}} filled with ${SELF_TEST_MD3}: ${String(filled)}; ${String(total)} bytes in all, the largest page ${String(pageBytes)} bytes (${arm === 'md-hostile' ? 'under 1.5 MiB together' : 'each answer over 512 KiB, the page at most 1.8 MiB'}: ${String(sized)}); every read over TLS 1.3 with the client identity: ${String(mtls)}`
        );
        continue;
      }
      if (HOSTILE_ARMS[arm].write === true) {
        // THE WRITE ARMS (Phase 317): the session offers what the arm says,
        // and the one POST is answered the arm's way, counted once.
        const spec = HOSTILE_ARMS[arm];
        const sessionTarget = `/v1/session?id=${encodeURIComponent(door.sessionToOpen)}`;
        const read = await signedGet(phone, d, sessionTarget);
        let s = null;
        try {
          s = JSON.parse(read.body).session;
        } catch {
          s = null;
        }
        const offered =
          spec.title === 'unreachable'
            ? s?.end?.state === 'unreachable' && typeof s?.end?.title === 'string' && s.end.title.length > 0 && s.endConfirm === null
            : s?.end?.state === 'offered' && s?.end?.batch === true && s?.endConfirm?.title === `End '${String(s?.name)}'?` && s?.endConfirm?.confirmLabel === 'End session' && typeof s?.endConfirm?.body === 'string' && s.endConfirm.body.length > 0;
        if (spec.posts === 0) {
          check(arm, read.status === 200 && offered && door.counts.writes === 0, `the session's end reads ${J(s?.end)} with endConfirm ${J(s?.endConfirm)}; ${String(door.counts.writes)} write(s) arrived`);
          continue;
        }
        const id = randomBytes(16).toString('hex');
        const got = await signedPost(phone, d, '/v1/end', { batch: false, session: door.sessionToOpen, write: id }, { timeoutMs: arm === 'write-late' ? 2_000 : 20_000 });
        let said = null;
        try {
          said = JSON.parse(got.body);
        } catch {
          said = null;
        }
        const unreadable = (await writeWords()).POCKET_WRITE_SENTENCES.unreadable;
        const shape = {
          'write-other-id': got.status === 200 && said?.write !== id && /^[0-9a-f]{32}$/.test(said?.write ?? '') && said?.outcome === 'done',
          'write-malformed-empty': got.status === 200 && said?.write === '' && said?.outcome === 'refused' && said?.reason === 'malformed' && said?.sentence === unreadable,
          'write-unknown-outcome': got.status === 200 && said?.write === id && !['done', 'refused', 'failed', 'busy'].includes(said?.outcome),
          'write-cut': got.status === 0,
          'write-late': got.status === 0 && /timed out/.test(got.error ?? ''),
          'write-404': got.status === 404 && got.body === '',
          'write-malformed': got.status === 200 && said === null,
          'write-cut-reread-refused': got.status === 0
        }[arm];
        // Phase 316.7: every read after the cut is refused, the Sessions tab's too.
        const reread = arm === 'write-cut-reread-refused' ? Math.max((await signedGet(phone, d, sessionTarget)).status, (await readSessions(phone, d, {})).status) : null;
        const writeEvents = events.filter((e) => e.kind === 'request' && e.write !== undefined);
        const signedOk = writeEvents.length === 1 && writeEvents[0].verified === 'ok' && writeEvents[0].channelHeld === true;
        check(
          arm,
          read.status === 200 && offered && shape === true && door.counts.writes === 1 && signedOk && (reread === null || reread === 404),
          `the session offers ${J(s?.end)} with the Mac's confirm (${String(door.endConfirmFrom)}); the one POST answered ${String(got.status)}${got.error ? ` (${got.error})` : ''} ${got.body.slice(0, 120)}; ${String(door.counts.writes)} write(s) counted, verified over its body with the client identity: ${String(signedOk)}${reread === null ? '' : `; the read after it answered ${String(reread)}`}`
        );
        continue;
      }
      if (HOSTILE_ARMS[arm].reply === true) {
        // THE REPLY ARMS (Phase 318): the session offers what the verb needs,
        // and the one POST is answered the arm's way, counted once.
        const spec = HOSTILE_ARMS[arm];
        const sessionTarget = `/v1/session?id=${encodeURIComponent(door.sessionToOpen)}`;
        const read = await signedGet(phone, d, sessionTarget);
        let s = null;
        try {
          s = JSON.parse(read.body).session;
        } catch {
          s = null;
        }
        const offered =
          spec.verb === 'choose'
            ? s?.reply?.question === HOSTILE_QUESTION && s?.reply?.mark === HOSTILE_MARK && Array.isArray(s?.reply?.pressable) && s.reply.pressable.length > 0 && s.reply.canSay === false && Array.isArray(s?.choices) && s.choices.length > 0
            : s?.reply?.canSay === true && s?.reply?.question === null && s.reply.pressable.length === 0;
        const id = randomBytes(16).toString('hex');
        const fields = spec.verb === 'choose'
          ? { mark: HOSTILE_MARK, marker: s?.reply?.pressable?.[0] ?? '1', question: HOSTILE_QUESTION, session: door.sessionToOpen, write: id }
          : { session: door.sessionToOpen, text: 'p316 hostile message', write: id };
        const got = await signedPost(phone, d, `/v1/${spec.verb}`, fields, { timeoutMs: arm === 'reply-late' ? 2_000 : 20_000 });
        let said = null;
        try {
          said = JSON.parse(got.body);
        } catch {
          said = null;
        }
        const changed = door.replyWords?.LIFECYCLE_SESSION_CHANGED;
        const shape = {
          'reply-other-id': got.status === 200 && said?.write !== id && /^[0-9a-f]{32}$/.test(said?.write ?? '') && said?.outcome === 'done' && said?.verb === 'choose',
          'reply-refused-changed': got.status === 200 && said?.write === id && said?.outcome === 'refused' && said?.reason === 'changed' && said?.sentence === changed,
          'reply-unknown-reason': got.status === 200 && said?.write === id && said?.outcome === 'refused' && said?.reason === 'sideways' && said?.verb === 'say',
          'reply-cut': got.status === 0,
          'reply-cut-reread-refused': got.status === 0,
          'reply-404': got.status === 404 && got.body === '',
          'reply-late': got.status === 0 && /timed out/.test(got.error ?? ''),
          'reply-say-done': got.status === 200 && said?.write === id && said?.outcome === 'done' && said?.verb === 'say'
        }[arm];
        const reread = arm === 'reply-cut-reread-refused' ? (await signedGet(phone, d, sessionTarget)).status : null;
        const writeEvents = events.filter((e) => e.kind === 'request' && e.write !== undefined);
        const signedOk = writeEvents.length === 1 && writeEvents[0].verified === 'ok' && writeEvents[0].channelHeld === true && writeEvents[0].verb === spec.verb && writeEvents[0].echoed === true;
        check(
          arm,
          read.status === 200 && offered && shape === true && door.counts.writes === 1 && signedOk && (reread === null || reread === 404),
          `the session offers ${J(s?.reply)}; the one POST /v1/${spec.verb} answered ${String(got.status)}${got.error ? ` (${got.error})` : ''} ${got.body.slice(0, 120)}; ${String(door.counts.writes)} write(s) counted, verified over its body with the client identity and its offer echoed: ${String(signedOk)}${reread === null ? '' : `; the read after it answered ${String(reread)}`}`
        );
        continue;
      }
      const blocked = await signedGet(phone, d, '/v1/blocked', { timeoutMs: arm === 'never-completes' ? 3_000 : 20_000 });
      let body = null;
      try {
        body = JSON.parse(blocked.body);
      } catch {
        body = null;
      }
      const verified = events.filter((e) => e.kind === 'request' && e.verified !== undefined).every((e) => e.verified === 'ok');
      let mtls = mtlsNow();
      const certNote = cert === null ? '' : `; the client certificate names the phone's key (${cert.subject.replace(/\n/g, ' ')})`;
      if (arm === 'huge-row') check(arm, blocked.bytes > HUGE_BYTES && verified && mtls, `${first}/v1/blocked sent ${String(blocked.bytes)} bytes`);
      else if (arm === 'unknown-status') check(arm, body?.rows?.[0]?.statusLabel === 'levitating' && mtls, `the first row's word is ${J(body?.rows?.[0]?.statusLabel)}`);
      else if (arm === 'unknown-dot') check(arm, body?.rows?.[0]?.statusDot === 'plaid' && mtls, `the first row's dot is ${J(body?.rows?.[0]?.statusDot)}`);
      else if (arm === 'malformed') check(arm, blocked.status === 200 && body === null && mtls, `${first}/v1/blocked answered ${String(blocked.status)} and ${body === null ? 'does not parse' : 'PARSES'}`);
      else if (arm === 'missing-fields') check(arm, body !== null && body.rows?.[0]?.statusLabel === undefined && body.rows?.[0]?.sessionId === undefined && mtls, `${first}the rows carry no statusLabel and no sessionId`);
      else if (arm === 'never-completes') check(arm, blocked.status === 0 && /timed out|socket hang up/.test(blocked.error ?? '') && mtls, `${first}the read ended ${blocked.error ?? blocked.status} after the client's own limit`);
      else {
        const paged = await pageBack(phone, d, door.sessionToOpen, 7, 12);
        const all = paged.pages.slice().reverse().flatMap((p) => p.turns);
        const indexes = all.map((t) => t.index);
        const contiguous = indexes.every((ix, k) => k === 0 || ix === indexes[k - 1] + 1);
        const pagesForward = paged.pages.length > 1 && paged.pages[1].turns.length > 0 && paged.pages[1].turns[0].index >= paged.pages[0].turns[0].index;
        if (arm === 'honest') {
          mtls = mtlsNow();
          // Without the client identity, an honest door still answers (it is
          // hostile, not strict), but its event records no client key: the
          // probe grades the APP on presenting one, and this proves the event
          // would show a read that did not.
          const bare = { ...phone, certPem: null };
          await signedGet(bare, d, '/v1/blocked');
          const bareEvent = events.filter((e) => e.kind === 'request' && e.route === 'GET /v1/blocked').pop();
          // Phase 317: an honest write is answered done with its id; the same
          // signature over a body with one byte changed is refused 404.
          const writeId = randomBytes(16).toString('hex');
          const writeFields = { batch: false, session: door.sessionToOpen, write: writeId };
          const honestWrite = await signedPost(phone, d, '/v1/end', writeFields);
          const forgedWrite = await signedPost(phone, d, '/v1/end', writeFields, {
            signedBody: writeBodyOf(writeFields),
            body: writeBodyOf({ ...writeFields, write: writeId.replace(/.$/, (c) => (c === 'a' ? 'b' : 'a')) })
          });
          // Phase 318: an honest press and an honest message are answered done
          // with their own ids, each counted once.
          const pressId = randomBytes(16).toString('hex');
          const sayId = randomBytes(16).toString('hex');
          const honestPress = await signedPost(phone, d, '/v1/choose', { mark: HOSTILE_MARK, marker: '1', question: HOSTILE_QUESTION, session: door.sessionToOpen, write: pressId });
          const honestSay = await signedPost(phone, d, '/v1/say', { session: door.sessionToOpen, text: 'p316 honest message', write: sayId });
          const repliesHold = honestPress.status === 200 && JSON.parse(honestPress.body).write === pressId && JSON.parse(honestPress.body).verb === 'choose' && honestSay.status === 200 && JSON.parse(honestSay.body).write === sayId && JSON.parse(honestSay.body).verb === 'say';
          const writesHold = honestWrite.status === 200 && JSON.parse(honestWrite.body).write === writeId && forgedWrite.status === 404 && repliesHold && door.counts.writes === 4;
          // Phase 316.7: the honest /v1/sessions, drawn by the phone's own
          // refusals, every row one the door's /v1/session answers for.
          const sessionsRead = await readSessions(phone, d, {});
          const known = new Set([...(body?.rows ?? []), ...(body?.others ?? [])].map((r) => r.sessionId));
          const sessionsProblems = sessionsRead.answer === null ? ['no answer'] : sessionsAnswerProblems(sessionsRead.answer, askedOf({}));
          const sessionsHold = sessionsRead.status === 200 && sessionsProblems.length === 0 && sessionsRead.answer.rows.length > 0 && sessionsRead.answer.rows.every((r) => known.has(r.sessionId)) && sessionsRead.answer.rows.some((r) => r.sessionId === door.sessionToOpen);
          // Phase 346: an arm that is not a start arm carries no start key and takes no start.
          {
            const noStart = await startSession(phone, d, { project: 'p346-project', agent: 'claude' });
            check('honest (no start)', sessionsRead.answer !== null && !Object.hasOwn(sessionsRead.answer, 'start') && noStart.status === 404, `the honest /v1/sessions ${Object.hasOwn(sessionsRead.answer ?? {}, 'start') ? 'CARRIES' : 'carries no'} start key; POST /v1/start answered ${String(noStart.status)}`);
          }
          // Phase 337.1: the honest Screen offers the door's history, and an honest page of it is one the phone joins.
          {
            const screen = await screenRead(phone, d, door.sessionToOpen);
            const sc = screen.answer?.screen ?? null;
            const ask = { from: HOSTILE_HISTORY_DEPTH - 108, count: 108, depth: HOSTILE_HISTORY_DEPTH, wrap: sc?.cols ?? 120, keep: 'bottom' };
            const page = await scrollbackRead(phone, d, door.sessionToOpen, ask);
            const problems = page.answer === null ? ['no answer'] : scrollbackAnswerProblems(page.answer, ask);
            const rowsHold = page.answer !== null && page.answer.rows.every((row, k) => screenRowText(row) === historyLineOf(ask.from + k + 1).slice(0, ask.wrap));
            const refusedQuery = await signedGet(phone, d, `${scrollbackTarget(door.sessionToOpen, ask)}&cols=80`);
            check('honest (scrollback)', sc?.depth === HOSTILE_HISTORY_DEPTH && sc?.space === HOSTILE_SPACE && page.status === 200 && problems.length === 0 && rowsHold && page.answer?.space === sc?.space && refusedQuery.status === 404, `the Screen offers a history of ${J(sc?.depth)} in space ${J(sc?.space)}; a page of 108 answered ${String(page.status)}, refused for ${J(problems)}, its rows the numbered lines: ${String(rowsHold)}; a seventh name answered ${String(refusedQuery.status)}`);
          }
          check(
            arm,
            blocked.status === 200 && body !== null && paged.ok && all.length === door.turnCount && contiguous && indexes[0] === 0 && verified && mtls && bareEvent?.clientPin === null && bareEvent?.channelHeld === false && writesHold && sessionsHold,
            `paired (a proof by another key refused), the list read, the conversation paged to the first turn: ${String(all.length)} of ${String(door.turnCount)} turns, contiguous ${String(contiguous)}; every signature verified; every read over TLS 1.3 with the client identity and the name: ${String(mtls)}; a read without the identity is recorded as such; an honest write answered ${String(honestWrite.status)} with its id and the same signature over a changed body ${String(forgedWrite.status)}; an honest press and message answered ${String(honestPress.status)} and ${String(honestSay.status)} with their ids; /v1/sessions answered ${String(sessionsRead.status)} with ${String(sessionsRead.answer?.rows?.length ?? 0)} row(s), refused for ${J(sessionsProblems)}, the session a conversation arm opens ${sessionsRead.answer?.rows?.some((r) => r.sessionId === door.sessionToOpen) ? 'among them' : 'NOT among them'}${certNote}`
          );
        } else if (arm === 'pages-backwards') {
          check(arm, pagesForward, `the older page starts at ${J(paged.pages[1]?.turns?.[0]?.index)} after a page that started at ${J(paged.pages[0]?.turns?.[0]?.index)}`);
        } else if (arm === 'pages-overlap') {
          const a = new Set(paged.pages[0]?.turns.map((t) => t.index));
          check(arm, (paged.pages[1]?.turns ?? []).some((t) => a.has(t.index)), 'the older page repeats a turn of the newest');
        } else if (arm === 'more-forever') {
          check(arm, !paged.ok && /says more and carries nothing/.test(paged.why), `paging stopped: ${paged.why}`);
        } else if (arm === 'more-negative') {
          const asApp = await pageBack(phone, d, door.sessionToOpen, 20, 6);
          const asAppAll = asApp.pages.flatMap((p) => p.turns);
          check(arm, !paged.ok && all.some((t) => t.index < 0) && asAppAll.some((t) => t.index < 0), `paging did not end, and ${String(all.filter((t) => t.index < 0).length)} turn(s) came back below index 0 at a limit of 7, ${String(asAppAll.filter((t) => t.index < 0).length)} at the app's 20`);
        } else if (arm === 'long-ask') {
          const newest = paged.pages[0]?.turns?.[paged.pages[0].turns.length - 1];
          check(arm, newest?.askText === LONG_ASK && !/\s/.test(newest.askText), `the newest ask is ${String(newest?.askText?.length ?? 0)} characters with no space`);
        } else {
          check(arm, false, 'no self-test for this arm');
        }
      }
    } catch (err) {
      check(arm, false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
  }
  // PHASE 345: the second-Mac arm and the two flags, driven by the node phone.
  {
    const TWIN = 'p345-studio.tail99999.ts.net';
    const events = [];
    let door = null;
    try {
      door = await startHostileDoor('twin', (e) => events.push(e), { name: TWIN, alerts: true });
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      const phone = makePhone('p345 self-test phone', qr.dx);
      const first = await present(d, sealPresentation(qr.ps, phone));
      const firstWord = pairAnswerOf(first);
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const sans = JSON.stringify(door.sans ?? []);
      check('twin (--name, --alerts)', qr.host === TWIN && readOffer(door.payload).ok && sans.includes(TWIN) && firstWord.state === 'pending' && J(firstWord.keys) === J(['alerts', 'state']) && first.body === '{"state":"pending","alerts":true}' && paired.ok, `the code names ${J(qr.host)} and reads the phone's way: ${String(readOffer(door.payload).ok)}; the key names ${sans}; the first /pair answered ${first.body}; paired ${String(paired.ok)}`);
      // Mirrored: another Mac's ids listed under this name, each answered for.
      const ids = [{ id: 'a1b2c3d4-0000-4000-8000-000000000001', name: 'a-shell' }, { id: 'a1b2c3d4-0000-4000-8000-000000000002', name: 'a-ask' }];
      const before = await signedGet(phone, d, '/v1/blocked');
      door.mirror(ids);
      const after = await signedGet(phone, d, '/v1/blocked');
      const listed = after.status === 200 ? JSON.parse(after.body) : null;
      const session = await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(ids[1].id)}`);
      const sessionBody = session.status === 200 ? JSON.parse(session.body) : null;
      const sessions = await readSessions(phone, d, {});
      const screen = await screenRead(phone, d, ids[0].id);
      const named = events.filter((e) => e.kind === 'request' && e.route === 'GET /v1/session');
      const logged = named.at(-1) ?? null;
      check(
        'twin-mirror',
        before.status === 200 &&
          J((listed?.rows ?? []).map((r) => r.sessionId)) === J(ids.map((i) => i.id)) &&
          J((listed?.rows ?? []).map((r) => r.name)) === J(ids.map((i) => i.name)) &&
          (listed?.others ?? []).length === 0 &&
          sessionBody?.session?.sessionId === ids[1].id &&
          sessionBody?.session?.name === 'a-ask' &&
          ids.every((i) => (sessions.answer?.rows ?? []).some((r) => r.sessionId === i.id)) &&
          screen.status === 200 &&
          logged?.sessionId === ids[1].id &&
          logged?.servername === TWIN &&
          logged?.clientPin === clientKeyPinOf(phone.clientKey) &&
          events.some((e) => e.kind === 'twin-mirror' && J(e.ids) === J(ids.map((i) => i.id))),
        `/v1/blocked lists ${J((listed?.rows ?? []).map((r) => `${r.name}=${r.sessionId.slice(-4)}`))}; /v1/session answered ${String(session.status)} for ${J(sessionBody?.session?.name ?? null)}; /v1/sessions holds both: ${String(ids.every((i) => (sessions.answer?.rows ?? []).some((r) => r.sessionId === i.id)))}; /v1/screen ${String(screen.status)}; the event names ${J(logged?.sessionId ?? null)} on SNI ${J(logged?.servername ?? null)} with the phone's pin: ${String(logged?.clientPin === clientKeyPinOf(phone.clientKey))}`
      );
      // A keys write logs the session it names.
      const keys = await sendKeys(phone, d, ids[0].id, [{ t: 'x' }], { turn: `${'0'.repeat(16)}-0`, dialog: null });
      const keysEvent = events.filter((e) => e.kind === 'request' && e.route === 'POST /v1/keys').at(-1) ?? null;
      check('twin logs a keys write\'s session', keys.status === 200 && keysEvent?.sessionId === ids[0].id, `the keys write answered ${String(keys.status)}, its event names ${J(keysEvent?.sessionId ?? null)}`);
      // Refused: every signed read after twin-refuse.
      door.refuse();
      const refused = await Promise.all(['/v1/blocked', `/v1/session?id=${encodeURIComponent(ids[0].id)}`, '/v1/sessions?show=active&group=project&sort=recent'].map((t) => signedGet(phone, d, t)));
      check('twin-refuse', refused.every((r) => r.status === 404) && events.some((e) => e.kind === 'twin-refuse'), `after twin-refuse the three reads answered ${J(refused.map((r) => r.status))}`);
      // Bad lines refused whole.
      const bad = [mirrorItemsOf('not json'), mirrorItemsOf(Buffer.from('[]').toString('base64url')), mirrorItemsOf(Buffer.from(J(['a b'])).toString('base64url')), mirrorItemsOf(Buffer.from(J(['x', 'x'])).toString('base64url')), mirrorItemsOf(Buffer.from(J(Array.from({ length: MIRROR_MAX + 1 }, (_, i) => `id${String(i)}`))).toString('base64url'))];
      check('twin-mirror refuses a bad line', bad.every((b) => b === null) && J(mirrorItemsOf(Buffer.from(J(['x1', { id: 'x2', name: 'n' }])).toString('base64url'))) === J([{ id: 'x1', name: null }, { id: 'x2', name: 'n' }]), `bad lines read as ${J(bad)}; a good one as ${J(mirrorItemsOf(Buffer.from(J(['x1', { id: 'x2', name: 'n' }])).toString('base64url')))}`);
    } catch (err) {
      check('twin', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
  }
  {
    // --name refused off ts.net and in capitals; an honest door's pending
    // carries no `alerts`, and only the twin mirrors.
    let refusedName = 0;
    for (const name of ['p345-cmac.example.com', 'P345-CMAC.tail00002.ts.net', '-p345.tail00002.ts.net']) {
      try {
        await startHostileDoor('honest', () => undefined, { name });
      } catch {
        refusedName += 1;
      }
    }
    let door = null;
    try {
      door = await startHostileDoor('honest', () => undefined, { name: 'p345-cmac.tail00002.ts.net' });
      const qr = JSON.parse(door.payload);
      const phone = makePhone('p345 self-test phone', qr.dx);
      const first = await present(doorFrom(qr, door.port), sealPresentation(qr.ps, phone));
      let mirrorRefused = false;
      try {
        door.mirror([{ id: 'x', name: null }]);
      } catch {
        mirrorRefused = true;
      }
      check('--name, and no alerts unasked', refusedName === 3 && qr.host === 'p345-cmac.tail00002.ts.net' && first.body === '{"state":"pending"}' && mirrorRefused, `${String(refusedName)} of 3 bad names refused; the code names ${J(qr.host)}; the first /pair answered ${first.body}; an honest door refuses to mirror: ${String(mirrorRefused)}`);
    } catch (err) {
      check('--name', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
  }
  // PHASE 348'S ARMS (build/p348/SPEC.md §7.2, §9.3), each driven by the node
  // phone and read with its own readers: the session's Remove offer and the
  // ONE Remove's answer (`removeAnswerOf`), the picture's paste flag
  // (`screenPasteOf`, `screenAnswerProblems`) and the ONE paste's answer
  // (`pasteAnswerOf`), and the marks the phone must read as none
  // (`screenWrapsOf`, `scrollbackWrapsOf`). Every write is counted, verified
  // over its body with the client identity, and logged by shape only.
  {
    let p348Lifecycle = null;
    try {
      p348Lifecycle = await import(pathToFileURL(join(ROOT, 'src', 'shared', 'lifecycle-words.ts')).href);
    } catch {
      p348Lifecycle = null;
    }
    for (const arm of Object.keys(P348_ARMS)) {
      const spec = P348_ARMS[arm];
      const events = [];
      let door = null;
      try {
        door = await startHostileDoor(arm, (e) => events.push(e), { md3: SELF_TEST_MD3 });
        const qr = JSON.parse(door.payload);
        const d = doorFrom(qr, door.port);
        const phone = makePhone('p348 self-test phone', qr.dx);
        const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
        if (!paired.ok) {
          check(arm, false, `pairing answered ${J(paired.words)} (${paired.why})`);
          continue;
        }
        const sid = door.sessionToOpen;
        /** The writes this door took as writes (an arm that is not one answers its POST 404 with no verb in the event). */
        const posts = (verb) => events.filter((e) => e.kind === 'request' && e.route === `POST /v1/${verb}` && e.verb === verb);
        const shaped = (e, keys) => e.verified === 'ok' && e.channelHeld === true && e.keys === keys && typeof e.bodySha === 'string';
        if (typeof spec.remove === 'string') {
          const session = await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(sid)}`);
          let detail = null;
          try {
            detail = JSON.parse(session.body).session;
          } catch {
            detail = null;
          }
          const ended = detail !== null && detail.statusLabel === 'ended' && detail.end?.state === 'none' && detail.endConfirm === null && detail.screen === false;
          const want = p348Lifecycle?.removeSessionConfirm?.({ id: sid, name: detail?.name, tmuxName: detail?.name, agent: detail?.agent, status: 'exited', projectPath: '/x', cwd: '/x', createdAt: 0, resumeArgv: [] }) ?? null;
          if (arm === 'remove-offer-absent') {
            check(arm, ended && !Object.hasOwn(detail, 'removeConfirm') && posts('remove').length === 0, `the session reads ended (${String(ended)}) with no removeConfirm: ${String(detail !== null && !Object.hasOwn(detail, 'removeConfirm'))}`);
            continue;
          }
          if (arm === 'remove-confirm-malformed') {
            const rc = detail?.removeConfirm;
            const broken = rc !== null && typeof rc === 'object' && typeof rc.title === 'string' && typeof rc.body === 'string' && !Object.hasOwn(rc, 'confirmLabel');
            check(arm, ended && broken && posts('remove').length === 0, `the session reads ended (${String(ended)}); its removeConfirm ${J(rc ?? null)} lacks confirmLabel, which the phone's decodeIfPresent refuses whole`);
            continue;
          }
          const words = want !== null && J(detail?.removeConfirm) === J({ title: want.title, body: want.body, confirmLabel: want.confirmLabel });
          const write = randomBytes(16).toString('hex');
          let got;
          let read;
          if (spec.rawAnswer !== undefined) {
            const body = writeBodyOf({ session: sid, write });
            const h = signedHeadersFor(phone, 'POST', '/v1/remove', body);
            const request = Buffer.concat([Buffer.from([`POST /v1/remove HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(h).map(([k, v]) => `${k}: ${v}`), 'content-type: application/json', `content-length: ${String(body.length)}`, 'Connection: close', '', ''].join('\r\n'), 'utf8'), body]);
            const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
            const r = rawSays(spec.rawAnswer, raw.bytes);
            check(arm, ended && words && raw.handshook && r.says === true && posts('remove').length === 1 && shaped(posts('remove')[0], 'session,write'), `the ended session offers the Mac's words: ${String(words)}; the Remove answered as raw bytes ${J(r.status)} in the ${spec.rawAnswer} shape: ${String(r.says)}`);
            continue;
          }
          got = await removeSession(phone, d, { session: sid, write, ...(arm === 'remove-late' ? { timeoutMs: 1_500 } : {}) });
          read = removeAnswerOf(got, write);
          const ok = {
            'remove-honest': read.ok && read.answer.outcome === 'done',
            'remove-other-id': !read.ok && /echo/.test(read.why),
            'remove-wrong-verb': !read.ok && /^verb/.test(read.why),
            'remove-refused-no-reason': !read.ok && /reason/.test(read.why),
            'remove-unknown-reason': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'sideways' && read.answer.sentence === REMOVE_UNKNOWN_SENTENCE,
            'remove-refused-changed': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'changed' && read.answer.sentence === p348Lifecycle?.LIFECYCLE_SESSION_CHANGED,
            'remove-404': got.status === 404 && got.body === '',
            'remove-cut': got.status === 0,
            'remove-late': got.status === 0
          }[arm];
          let gone = true;
          if (arm === 'remove-honest') {
            const after = await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(sid)}`);
            const listed = await signedGet(phone, d, '/v1/blocked');
            let rows = [];
            try {
              const b = JSON.parse(listed.body);
              rows = [...b.rows, ...b.others].map((r) => r.sessionId);
            } catch {
              rows = ['unreadable'];
            }
            gone = after.status === 404 && !rows.includes(sid) && J(door.removedIds()) === J([sid]);
          }
          const one = posts('remove');
          check(arm, ended && words && ok === true && gone && one.length === 1 && shaped(one[0], 'session,write') && one[0].p348Write === write, `the ended session offers the Mac's words: ${String(words)}; the one Remove answered ${String(got.status)} ${String(got.body).slice(0, 120)} (read: ${read.ok ? 'whole' : read.why})${arm === 'remove-honest' ? `; after it the session is gone from every read: ${String(gone)}` : ''}; ${String(one.length)} POST(s)`);
          continue;
        }
        if (typeof spec.paste === 'string') {
          const pic = await screenRead(phone, d, sid);
          const sc = pic.answer?.screen ?? null;
          const offered = pic.status === 200 && pic.answer !== null && screenAnswerProblems(pic.answer).length === 0 && screenPasteOf(sc) && sc.typable === true;
          const write = randomBytes(16).toString('hex');
          const text = 'p348 hostile self-test paste\nsecond line';
          if (spec.rawAnswer !== undefined) {
            const body = writeBodyOf({ dialog: sc?.dialog ?? null, session: sid, text, turn: sc?.turn ?? `${'0'.repeat(16)}-0`, write });
            const h = signedHeadersFor(phone, 'POST', '/v1/paste', body);
            const request = Buffer.concat([Buffer.from([`POST /v1/paste HTTP/1.1`, `Host: ${HOSTILE_NAME}:${String(HOSTILE_PUBLIC_PORT)}`, ...Object.entries(h).map(([k, v]) => `${k}: ${v}`), 'content-type: application/json', `content-length: ${String(body.length)}`, 'Connection: close', '', ''].join('\r\n'), 'utf8'), body]);
            const raw = await rawExchange({ door: d, bytes: request, identity: phone, capBytes: 8 * 1024 * 1024 });
            const r = rawSays(spec.rawAnswer, raw.bytes);
            check(arm, offered && raw.handshook && r.says === true && posts('paste').length === 1 && shaped(posts('paste')[0], 'dialog,session,text,turn,write'), `the picture takes a paste: ${String(offered)}; the paste answered as raw bytes ${J(r.status)} in the ${spec.rawAnswer} shape: ${String(r.says)}`);
            continue;
          }
          const got = await pasteText(phone, d, { session: sid, text, turn: sc?.turn ?? `${'0'.repeat(16)}-0`, dialog: sc?.dialog ?? null, write, ...(arm === 'paste-late' ? { timeoutMs: 1_500 } : {}) });
          const read = pasteAnswerOf(got, write);
          const words = door.p348Words ?? {};
          const ok = {
            'paste-honest': read.ok && read.answer.outcome === 'done',
            'paste-404': got.status === 404 && got.body === '',
            'paste-other-id': !read.ok && /echo/.test(read.why),
            'paste-wrong-verb': !read.ok && /^verb/.test(read.why),
            'paste-unknown-reason': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'sideways' && read.answer.sentence === PASTE_UNKNOWN_SENTENCE,
            'paste-refused-character': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'character' && read.answer.sentence === words.PASTE_CHARACTER,
            'paste-refused-machine': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'machine' && read.answer.sentence === words.PASTE_THIS_MAC_ONLY,
            'paste-cut': got.status === 0,
            'paste-late': got.status === 0
          }[arm];
          const one = posts('paste');
          check(arm, offered && ok === true && one.length === 1 && shaped(one[0], 'dialog,session,text,turn,write') && one[0].p348Write === write && one[0].textBytes === Buffer.byteLength(text, 'utf8') && !J(one[0]).includes('hostile self-test'), `the picture takes a paste: ${String(offered)}; the one paste answered ${String(got.status)} ${String(got.body).slice(0, 120)} (read: ${read.ok ? 'whole' : read.why}); ${String(one.length)} POST(s), its event naming the text's bytes and never the text`);
          continue;
        }
        if (Object.hasOwn(spec, 'pasteFlag')) {
          const first = await screenRead(phone, d, sid);
          const sc = first.answer?.screen ?? null;
          const firstProblems = first.answer === null ? ['no answer'] : screenAnswerProblems(first.answer);
          const refusedPaste = await pasteText(phone, d, { session: sid, text: 'x', turn: sc?.turn ?? `${'0'.repeat(16)}-0`, dialog: null });
          if (spec.pasteFlag === 'string') {
            const second = await screenRead(phone, d, sid, { since: first.answer?.revision ?? null });
            const problems = second.answer === null ? ['no answer'] : screenAnswerProblems(second.answer);
            check(arm, first.status === 200 && firstProblems.length === 0 && second.status === 200 && problems.some((x) => /paste/.test(x)) && refusedPaste.status === 404, `the first picture drew (${J(firstProblems)}); the second is refused for ${J(problems.slice(0, 2))}; a paste sent anyway answered ${String(refusedPaste.status)}`);
            continue;
          }
          const flag = spec.pasteFlag === 'absent' ? !Object.hasOwn(sc ?? {}, 'paste') : spec.pasteFlag === false ? sc?.paste === false : sc?.paste === true && sc?.typable === false;
          const offeredByPhone = screenPasteOf(sc) && sc?.typable === true;
          check(arm, first.status === 200 && firstProblems.length === 0 && flag && !offeredByPhone && refusedPaste.status === 404 && posts('paste').length === 0, `the picture draws (${J(firstProblems)}) with paste ${J(sc?.paste)} and typable ${J(sc?.typable)}, so the phone offers no paste; a paste sent anyway answered ${String(refusedPaste.status)}`);
          continue;
        }
        if (spec.wraps === 'screen') {
          const pic = await screenRead(phone, d, sid);
          const problems = pic.answer === null ? ['no answer'] : screenAnswerProblems(pic.answer);
          const w = screenWrapsOf(pic.answer?.screen);
          check(arm, pic.status === 200 && problems.length === 0 && w.present && w.marks.length === 0 && typeof w.problem === 'string', `the picture draws (${J(problems)}); its marks read as none: ${String(w.problem)}`);
          continue;
        }
        if (spec.wraps === 'page') {
          const pic = await screenRead(phone, d, sid);
          const sc = pic.answer?.screen ?? null;
          const H = typeof sc?.depth === 'number' ? sc.depth : HOSTILE_HISTORY_DEPTH;
          const ask = { from: H - 100, count: 100, depth: H, wrap: typeof sc?.cols === 'number' ? sc.cols : 120, keep: 'bottom' };
          const page = await scrollbackRead(phone, d, sid, ask);
          const problems = page.answer === null ? ['no answer'] : scrollbackAnswerProblems(page.answer, ask);
          const w = scrollbackWrapsOf(page.answer);
          check(arm, pic.status === 200 && page.status === 200 && problems.length === 0 && w.present && w.marks.length === 0 && typeof w.problem === 'string', `the page draws (${J(problems)}); its marks read as none: ${String(w.problem)}`);
          continue;
        }
        if (typeof spec.ageNote === 'string') {
          // Item 4: every list answer carries the arm's note, and the phone still reads each answer whole (the note is
          // a required string, so neither is a refusal).
          const want = spec.ageNote === 'long' ? AGE_NOTE_LONG : '';
          const blocked = await signedGet(phone, d, '/v1/blocked');
          let b = null;
          try {
            b = JSON.parse(blocked.body);
          } catch {
            b = null;
          }
          const sessions = await readSessions(phone, d, {});
          const sessionsProblems = sessions.answer === null ? ['no answer'] : sessionsAnswerProblems(sessions.answer, askedOf({}));
          const shape = spec.ageNote === 'long' ? Buffer.byteLength(want, 'utf8') === AGE_NOTE_LONG_BYTES && want.split('\n').length > 10 : want === '';
          check(arm, shape && blocked.status === 200 && b?.ageNote === want && Array.isArray(b?.rows) && sessions.status === 200 && sessions.answer?.ageNote === want && sessionsProblems.length === 0, `/v1/blocked answered ${String(blocked.status)} with a note of ${String(Buffer.byteLength(String(b?.ageNote ?? ''), 'utf8'))} byte(s), /v1/sessions ${String(sessions.status)} with ${String(Buffer.byteLength(String(sessions.answer?.ageNote ?? ''), 'utf8'))} (refused for ${J(sessionsProblems.slice(0, 2))}); the note is the arm's: ${String(b?.ageNote === want && sessions.answer?.ageNote === want)}`);
          continue;
        }
        check(arm, false, 'a Phase 348 arm with no self-test of its own');
      } catch (err) {
        check(arm, false, `threw: ${String(err?.stack ?? err)}`);
      } finally {
        await door?.close();
      }
    }
    // Every other arm answers both writes 404, a Mac older than this phase, and offers no Remove.
    let door = null;
    try {
      door = await startHostileDoor('honest', () => undefined);
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      const phone = makePhone('p348 self-test honest phone', qr.dx);
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const r = await removeSession(phone, d, { session: door.sessionToOpen });
      const pz = await pasteText(phone, d, { session: door.sessionToOpen, text: 'x', turn: `${'0'.repeat(16)}-0` });
      const session = await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(door.sessionToOpen)}`);
      let offers = true;
      try {
        offers = Object.hasOwn(JSON.parse(session.body).session, 'removeConfirm');
      } catch {
        offers = true;
      }
      check('p348 honest', paired.ok && r.status === 404 && pz.status === 404 && session.status === 200 && !offers, `an honest door answers a Remove ${String(r.status)} and a paste ${String(pz.status)}, and its session carries removeConfirm: ${String(offers)}`);
    } catch (err) {
      check('p348 honest', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
    check('p348 names', REMOVE_ARMS.length === 12 && PASTE_ARMS.length === 10 && PASTE_FLAG_ARMS.length === 4 && WRAPS_ARMS.length === 7 && AGE_NOTE_ARMS.length === 2 && Object.keys(P348_ARMS).every((a) => !Object.hasOwn(HOSTILE_ARMS, a)), `${String(REMOVE_ARMS.length)} Remove, ${String(PASTE_ARMS.length)} paste, ${String(PASTE_FLAG_ARMS.length)} flag, ${String(WRAPS_ARMS.length)} marks and ${String(AGE_NOTE_ARMS.length)} age note arm(s), none in HOSTILE_ARMS, which probe:p316's hostile group drives by default`);
    // The age note arms' ablation: an honest door's list answers carry the shipping composer's note, never the arms'.
    {
      let honestDoor = null;
      try {
        honestDoor = await startHostileDoor('honest', () => undefined);
        const qr = JSON.parse(honestDoor.payload);
        const d = doorFrom(qr, honestDoor.port);
        const phone = makePhone('p348 self-test note phone', qr.dx);
        const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
        const blocked = await signedGet(phone, d, '/v1/blocked');
        let note = null;
        try {
          note = JSON.parse(blocked.body).ageNote;
        } catch {
          note = null;
        }
        check('p348 note control', paired.ok && typeof note === 'string' && note !== AGE_NOTE_LONG && p348AgeNote('honest', { ageNote: 'x' }).ageNote === 'x' && p348AgeNote('age-note-empty', { ageNote: 'x' }).ageNote === '' && p348AgeNote('age-note-long', { ageNote: 'x' }).ageNote === AGE_NOTE_LONG, `an honest door's /v1/blocked carries its own note (${String(Buffer.byteLength(String(note ?? ''), 'utf8'))} byte(s)), never the long arm's; p348AgeNote leaves another arm's answer as it was`);
      } catch (err) {
        check('p348 note control', false, `threw: ${String(err?.stack ?? err)}`);
      } finally {
        await honestDoor?.close();
      }
    }
  }
  // PHASE 349'S ARMS (build/p349/SPEC.md §4.4 step 7), each driven by the node
  // phone over a world that offers Rename everywhere: a key arm's `renames`
  // read beside an honest start offer and a list that draws; the row arms'
  // refresh and the detail arm's session, each broken in its one place; and
  // the ONE rename's answer, read the phone's way (`renameAnswerOf`), counted,
  // verified over its body with the client identity and logged by shape only,
  // never the name.
  {
    const parse = (text) => {
      try {
        return JSON.parse(text);
      } catch {
        return null;
      }
    };
    /** A row that offers Rename, read the phone's way (strictly, `rowRenameOf`). */
    const offers = (r) => rowRenameOf(r).ok && rowRenameOf(r).rename === true;
    /** A row the phone refuses its whole answer for (a `rename` that is not a Bool). */
    const refuses = (r) => !rowRenameOf(r).ok;
    const allRows = (b) => (b === null || typeof b !== 'object' ? [] : [...(b.rows ?? []), ...(b.others ?? [])]);
    for (const arm of RENAME_ARMS) {
      const spec = P349_ARMS[arm];
      const events = [];
      let door = null;
      try {
        door = await startHostileDoor(arm, (e) => events.push(e), { md3: SELF_TEST_MD3 });
        const qr = JSON.parse(door.payload);
        const d = doorFrom(qr, door.port);
        const phone = makePhone('p349 self-test phone', qr.dx);
        const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
        if (!paired.ok) {
          check(arm, false, `pairing answered ${J(paired.words)} (${paired.why})`);
          continue;
        }
        const sid = door.sessionToOpen;
        /** The renames this door took as renames. */
        const posts = () => events.filter((e) => e.kind === 'request' && e.route === 'POST /v1/rename' && e.verb === 'rename');
        const asked = askedOf({});
        if (spec.rename === 'key') {
          const sessions = await readSessions(phone, d, {});
          const a = sessions.answer;
          const rest = a === null ? ['no answer'] : sessionsAnswerProblems(a, asked);
          const keys = a === null ? [] : Object.keys(a);
          const key = a?.renames;
          const shape = {
            'rename-key-not-boolean': key === RENAME_NOT_BOOLEAN,
            'rename-key-null': key === null && keys.includes('renames'),
            'rename-key-huge': Array.isArray(key) && key.length === RENAME_KEY_HUGE_COUNT && key.every((x) => x === true)
          }[arm];
          const plus = startKeyProblems(a?.start).length === 0 && a?.start?.state === 'offered';
          const placed = keys.includes('renames') && keys.indexOf('renames') < keys.indexOf('start') && keys.at(-1) === 'start';
          const rows = (a?.rows ?? []).length > 0 && a.rows.every(offers);
          check(arm, sessions.status === 200 && rest.length === 0 && shape === true && !sessionsRenamesOf(a) && plus && placed && rows && posts().length === 0, `/v1/sessions answered ${String(sessions.status)}, the rest drawn (refused for ${J(rest.slice(0, 2))}); renames ${Array.isArray(key) ? `a list of ${String(key.length)}` : J(key)}, before start: ${String(placed)}; the start offer drawn: ${String(plus)}; every row still offers Rename: ${String(rows)}; ${String(posts().length)} POST(s)`);
          continue;
        }
        if (spec.rename === 'row') {
          const s1 = await readSessions(phone, d, {});
          const s1Problems = s1.answer === null ? ['no answer'] : sessionsAnswerProblems(s1.answer, asked);
          const s2 = await readSessions(phone, d, {});
          const honestFirst = s1.status === 200 && s1Problems.length === 0 && sessionsRenamesOf(s1.answer) && startKeyProblems(s1.answer.start).length === 0 && s1.answer.rows.length > 0 && s1.answer.rows.every(offers);
          const broken = s2.status === 200 && s2.answer !== null && s2.answer.rows.length > 0 && s2.answer.rows.every((r) => r.rename === RENAME_NOT_BOOLEAN && refuses(r));
          const blocked = allRows(parse((await signedGet(phone, d, '/v1/blocked')).body));
          const blockedHonest = blocked.length > 0 && blocked.every(offers);
          check(arm, honestFirst && broken && blockedHonest && posts().length === 0, `the tab's first /v1/sessions drawn with every row offering Rename: ${String(honestFirst)} (refused for ${J(s1Problems.slice(0, 2))}); its refresh's rows carry rename ${J(s2.answer?.rows?.[0]?.rename)}: ${String(broken)}; /v1/blocked honest: ${String(blockedHonest)}`);
          continue;
        }
        if (spec.rename === 'blocked-row') {
          const first = allRows(parse((await signedGet(phone, d, '/v1/blocked')).body));
          const second = allRows(parse((await signedGet(phone, d, '/v1/blocked')).body));
          const honestFirst = first.length > 0 && first.every(offers);
          const broken = second.length > 0 && second.every((r) => r.rename === RENAME_NOT_BOOLEAN && refuses(r));
          const sessions = await readSessions(phone, d, {});
          const sessionsHonest = sessions.status === 200 && sessions.answer !== null && sessionsAnswerProblems(sessions.answer, asked).length === 0 && sessions.answer.rows.length > 0 && sessions.answer.rows.every(offers);
          check(arm, honestFirst && broken && sessionsHonest && posts().length === 0, `pairing's /v1/blocked drawn with every row offering Rename: ${String(honestFirst)}; the list's next read carries rename ${J(second[0]?.rename)}: ${String(broken)}; /v1/sessions honest: ${String(sessionsHonest)}`);
          continue;
        }
        if (spec.rename === 'detail') {
          const rows = allRows(parse((await signedGet(phone, d, '/v1/blocked')).body));
          const detail = parse((await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(sid)}`)).body);
          const keys = Object.keys(detail?.session ?? {});
          const broken = detail?.session?.rename === RENAME_NOT_BOOLEAN && refuses(detail.session) && keys.indexOf('rename') === keys.indexOf('end') + 1;
          check(arm, rows.length > 0 && rows.every(offers) && broken && posts().length === 0, `every /v1/blocked row offers Rename: ${String(rows.length > 0 && rows.every(offers))}; the session's own answer carries rename ${J(detail?.session?.rename)} right after end: ${String(broken)}`);
          continue;
        }
        // An answer arm: the session offers Rename after its End, and the ONE rename is answered the arm's way.
        const detail = parse((await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(sid)}`)).body);
        const keys = Object.keys(detail?.session ?? {});
        const sessionOffers = offers(detail?.session) && keys.indexOf('rename') === keys.indexOf('end') + 1;
        const name = ' p349 \u{1F600} self-test rename ';
        const write = randomBytes(16).toString('hex');
        const got = await renameSession(phone, d, { session: sid, name, write });
        const read = renameAnswerOf(got, write);
        const said = got.status === 200 ? parse(got.body) : null;
        const shape = {
          'rename-answer-wrong-verb': !read.ok && said?.verb === 'end' && said?.write === write && said?.outcome === 'done' && said?.name === name.trim(),
          'rename-answer-no-echo': !read.ok && said?.verb === 'rename' && said?.write !== write && /^[0-9a-f]{32}$/.test(said?.write ?? '') && said?.outcome === 'done' && said?.name === name.trim(),
          'rename-answer-done-no-name': !read.ok && said?.verb === 'rename' && said?.write === write && said?.outcome === 'done' && said?.name === null,
          'rename-answer-name-when-refused': !read.ok && said?.verb === 'rename' && said?.write === write && said?.outcome === 'refused' && said?.reason === 'changed' && said?.name === name.trim(),
          'rename-answer-unknown-reason': read.ok && read.answer.outcome === 'refused' && read.answer.reason === 'sideways' && read.answer.sentence === RENAME_UNKNOWN_SENTENCE && read.answer.name === null,
          'rename-404': !read.ok && got.status === 404 && got.body === ''
        }[arm];
        const one = posts();
        const shaped = one.length === 1 && one[0].verified === 'ok' && one[0].channelHeld === true && one[0].keys === 'name,session,write' && one[0].renameWrite === write && typeof one[0].bodySha === 'string' && one[0].nameUnits === name.length && !J(one[0]).includes('self-test rename');
        check(arm, sessionOffers && shape === true && shaped, `the session offers Rename after its End: ${String(sessionOffers)}; the one rename answered ${String(got.status)} ${String(got.body).slice(0, 140)} (read: ${read.ok ? 'whole' : read.why}); ${String(one.length)} POST(s), verified over its body with the client identity, its event naming the name's ${String(name.length)} units and never the name: ${String(shaped)}`);
      } catch (err) {
        check(arm, false, `threw: ${String(err?.stack ?? err)}`);
      } finally {
        await door?.close();
      }
    }
    // Every other arm answers a rename 404, a Mac older than this phase, and offers no Rename anywhere.
    let door = null;
    try {
      door = await startHostileDoor('honest', () => undefined);
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      const phone = makePhone('p349 self-test honest phone', qr.dx);
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const r = await renameSession(phone, d, { session: door.sessionToOpen, name: 'p349 honest' });
      const rows = allRows(parse((await signedGet(phone, d, '/v1/blocked')).body));
      const detail = parse((await signedGet(phone, d, `/v1/session?id=${encodeURIComponent(door.sessionToOpen)}`)).body);
      const sessions = await readSessions(phone, d, {});
      const none =
        rows.length > 0 &&
        rows.every((row) => !Object.hasOwn(row, 'rename') && rowRenameOf(row).ok && !rowRenameOf(row).rename) &&
        detail?.session !== undefined &&
        !Object.hasOwn(detail.session, 'rename') &&
        sessions.answer !== null &&
        !Object.hasOwn(sessions.answer, 'renames') &&
        !sessionsRenamesOf(sessions.answer) &&
        sessions.answer.rows.every((row) => !Object.hasOwn(row, 'rename'));
      check('p349 honest', paired.ok && r.status === 404 && r.body === '' && none && door.renameOffered === false, `an honest door answers a rename ${String(r.status)}, and no row, session or Sessions answer offers Rename: ${String(none)}`);
    } catch (err) {
      check('p349 honest', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
    const kinds = (k) => RENAME_ARMS.filter((a) => P349_ARMS[a].rename === k).length;
    const narrowed = ['refused-no-reason', '2mib', 'chunked', 'hold'].every((w) => !RENAME_ARMS.some((a) => a.endsWith(w)));
    check(
      'p349 names',
      RENAME_ARMS.length === 12 && kinds('key') === 3 && kinds('row') === 1 && kinds('blocked-row') === 1 && kinds('detail') === 1 && kinds('answer') === 6 && narrowed && RENAME_ARMS.every((a) => a.startsWith('rename-') && !Object.hasOwn(HOSTILE_ARMS, a) && !Object.hasOwn(P348_ARMS, a) && !Object.hasOwn(SECOND_MAC_ARMS, a)),
      `${String(RENAME_ARMS.length)} rename arm(s): ${String(kinds('key'))} key, ${String(kinds('row'))} Sessions row, ${String(kinds('blocked-row'))} Needs input row, ${String(kinds('detail'))} session and ${String(kinds('answer'))} answer; none of Start's refused-no-reason, 2mib, chunked or hold: ${String(narrowed)}; none in HOSTILE_ARMS, which probe:p316's hostile group drives by default`
    );
  }
  // PHASE 350'S ARMS (build/p350/SPEC.md §4.4 step 7), each driven by the node
  // phone: every picture the arm serves is a program's view on the alternate
  // screen that takes keys, with no history, and none of them offers a page
  // read the phone's way (`screenPagesOf`, `screenOffersPage`), so no pull can
  // send one; `pages-not-boolean`'s first picture draws (null reads as no
  // offer) and every later one, served at once, is refused whole; and its
  // event names what each picture's `pages` carried. The reader is proved on
  // its own shapes first, so an arm's check is never vacuous.
  {
    const readerRows = [
      ['absent', screenPagesOf({}), true, false],
      ['null', screenPagesOf({ pages: null }), true, false],
      ['false', screenPagesOf({ pages: false }), true, false],
      ['true', screenPagesOf({ pages: true }), true, true],
      ['1', screenPagesOf({ pages: 1 }), false, false],
      ['"true"', screenPagesOf({ pages: 'true' }), false, false],
      ['0', screenPagesOf({ pages: 0 }), false, false],
      ['[true]', screenPagesOf({ pages: [true] }), false, false]
    ];
    const readerOk = readerRows.every(([, r, ok, pages]) => r.ok === ok && r.pages === pages);
    const offerOk =
      screenOffersPage({ pages: true, typable: true, asking: false }) &&
      !screenOffersPage({ pages: true, typable: false, asking: false }) &&
      !screenOffersPage({ pages: true, typable: true, asking: true }) &&
      !screenOffersPage({ pages: 'true', typable: true, asking: false }) &&
      !screenOffersPage({ typable: true, asking: false });
    check('p350 reader', readerOk && offerOk && J(PAGES_NOT_BOOLEAN) === J([null, 1, 'true']) && J([1, 2, 3, 4, 5].map(pagesNotBooleanOf)) === J([null, 1, 'true', 1, 'true']), `the phone's reading of pages: ${readerRows.map(([w, r]) => `${w} ${r.ok ? (r.pages ? 'offers' : 'none') : 'refused'}`).join(', ')}; an offer needs typable and not asking: ${String(offerOk)}; pages-not-boolean sends ${J([1, 2, 3, 4, 5].map(pagesNotBooleanOf))} on reads 1 to 5`);
    for (const arm of PAGES_ARMS) {
      const spec = P350_ARMS[arm];
      const events = [];
      let door = null;
      try {
        door = await startHostileDoor(arm, (e) => events.push(e), { md3: SELF_TEST_MD3 });
        const qr = JSON.parse(door.payload);
        const d = doorFrom(qr, door.port);
        const phone = makePhone('p350 self-test phone', qr.dx);
        const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
        if (!paired.ok) {
          check(arm, false, `pairing answered ${J(paired.words)} (${paired.why})`);
          continue;
        }
        const sid = door.sessionToOpen;
        const reads = [];
        let since = null;
        for (let k = 0; k < 4; k += 1) {
          // A pages-absent read whose since is current is held 2 s, so it is asked afresh; the hostile arm's never are.
          const read = await screenRead(phone, d, sid, { since: spec.pagesFlag === 'absent' ? null : since });
          reads.push(read);
          since = read.answer?.revision ?? since;
        }
        const pictures = reads.map((r) => r.answer?.screen ?? null);
        const full = pictures.every((sc) => sc !== null && sc.alternate === true && sc.typable === true && sc.asking === false && sc.depth === null && sc.space === null && !Object.hasOwn(sc, 'wraps'));
        const readable = reads.map((r) => r.status === 200 && r.answer !== null && screenAnswerProblems(r.answer).length === 0 && screenPagesOf(r.answer.screen).ok);
        const offers = pictures.some((sc) => screenOffersPage(sc));
        const sent = events.filter((e) => e.route === 'GET /v1/screen').map((e) => e.pagesSent);
        let shaped = false;
        if (spec.pagesFlag === 'absent') {
          shaped = pictures.every((sc) => sc !== null && !Object.hasOwn(sc, 'pages')) && readable.every(Boolean) && sent.length === 4 && sent.every((s) => s === 'absent');
        } else {
          shaped =
            J(pictures.map((sc) => (sc === null ? 'none' : sc.pages))) === J([null, 1, 'true', 1]) &&
            J(readable) === J([true, false, false, false]) &&
            J(sent) === J(['null', '1', '"true"', '1']) &&
            reads.slice(1).every((r) => r.ms < 1_500);
        }
        check(arm, full && shaped && !offers, `${String(reads.length)} picture(s), every one full screen, typable, not asking and with no history: ${String(full)}; pages sent ${J(sent)}, read the phone's way ${J(readable.map((ok) => (ok ? 'drawn' : 'refused')))}; any picture offering a page: ${String(offers)}`);
      } catch (err) {
        check(arm, false, `threw: ${String(err?.stack ?? err)}`);
      } finally {
        await door?.close();
      }
    }
    // The control: an honest door's picture is on the main screen and carries no `pages` key, so no arm before this phase offers a page.
    let door = null;
    try {
      door = await startHostileDoor('honest', () => undefined);
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      const phone = makePhone('p350 self-test honest phone', qr.dx);
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const read = await screenRead(phone, d, door.sessionToOpen);
      const sc = read.answer?.screen ?? null;
      check('p350 honest', paired.ok && read.status === 200 && sc !== null && sc.alternate === false && !Object.hasOwn(sc, 'pages') && !screenOffersPage(sc) && p350Screen('honest', read.answer, 2) === read.answer, `an honest door's picture is ${sc?.alternate === true ? 'full screen' : 'on the main screen'} and carries ${sc !== null && Object.hasOwn(sc, 'pages') ? `pages ${J(sc.pages)}` : 'no pages key'}; p350Screen leaves another arm's answer as it was`);
    } catch (err) {
      check('p350 honest', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
    check(
      'p350 names',
      PAGES_ARMS.length === 2 && J(PAGES_ARMS) === J(['pages-absent', 'pages-not-boolean']) && PAGES_ARMS.every((a) => P350_ARMS[a].posts === 0 && !Object.hasOwn(HOSTILE_ARMS, a) && !Object.hasOwn(P348_ARMS, a) && !Object.hasOwn(P349_ARMS, a) && !Object.hasOwn(SECOND_MAC_ARMS, a)),
      `${String(PAGES_ARMS.length)} page offer arm(s) (${PAGES_ARMS.join(', ')}), each sending no POST, none in HOSTILE_ARMS, which probe:p316's hostile group drives by default`
    );
  }
  // PHASE 381: the joined project arms (build/p381/SPEC.md §10.2), each driven by the node phone: the word read as a
  // Mac of this phase reads it, every spelling the word refuses, the marks as the last key, the pages and the
  // Terminals by level, the keys recorded and refused at Read; shared-older refusing the word until it is told.
  {
    const parse = (body) => {
      try {
        return JSON.parse(body);
      } catch {
        return null;
      }
    };
    const lastIs = (o, key, value) => o !== null && typeof o === 'object' && Object.keys(o).at(-1) === key && o[key] === value;
    const sharedIn = (o) => (o === null ? null : [...(o.rows ?? []), ...(o.others ?? [])].filter((r) => typeof r?.sessionId === 'string' && r.sessionId.startsWith('share:')));
    const plainHasNone = (body) => !String(body).includes('"shared"') && !String(body).includes('share:');
    const ALL = '/v1/sessions?show=all&group=project&sort=recent';
    for (const arm of SHARED_ARMS) {
      const events = [];
      let door = null;
      try {
        door = await startHostileDoor(arm, (e) => events.push(e), { md3: SELF_TEST_MD3 });
        const qr = JSON.parse(door.payload);
        const d = doorFrom(qr, door.port);
        const phone = makePhone('p381 self-test phone', qr.dx);
        const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
        if (!paired.ok) {
          check(arm, false, `pairing answered ${J(paired.words)} (${paired.why})`);
          continue;
        }
        const get = (target) => signedGet(phone, d, target);
        const plain = await get(ALL);
        const plainBlocked = await get('/v1/blocked');
        const refusedWords = [];
        for (const tail of ['&with=', '&with=all', '&with=Shared', '&with=shared&with=shared']) refusedWords.push((await get(`${ALL}${tail}`)).status);
        const ignoredBlocked = await get('/v1/blocked?with=shared&x=1');
        let olderReads = null;
        if (P381_ARMS[arm].shared === 'older') {
          const before = await get(`${ALL}&with=shared`);
          const blockedBefore = await get('/v1/blocked?with=shared');
          olderReads = { sessions: before.status, blockedPlain: blockedBefore.status === 200 && plainHasNone(blockedBefore.body) };
          door.releaseSessions();
        }
        const word = await get(`${ALL}&with=shared`);
        const wordBlocked = await get('/v1/blocked?with=shared');
        const w = parse(word.body);
        const rows = sharedIn(w === null ? null : { rows: w.rows }) ?? [];
        const groupsMarked = rows.every((r) => lastIs(w.groups[r.group], 'shared', sharedLevelOf(r.sessionId)));
        const wb = parse(wordBlocked.body);
        const bRows = sharedIn(wb) ?? [];
        const page = parse((await get(`/v1/session?id=${encodeURIComponent(SHARED_READ_ID)}`)).body)?.session ?? null;
        const readPic = (await screenRead(phone, d, SHARED_READ_ID)).answer?.screen ?? null;
        const rwPic = (await screenRead(phone, d, SHARED_RW_ID)).answer?.screen ?? null;
        const kRead = await sendKeys(phone, d, SHARED_READ_ID, [{ t: 'ab' }], { turn: readPic?.turn ?? '0316031603160316-1', dialog: null });
        const kRw = await sendKeys(phone, d, SHARED_RW_ID, [{ t: 'cd' }], { turn: rwPic?.turn ?? '0316031603160316-1', dialog: null });
        const keyEvents = events.filter((e) => e.route === 'POST /v1/keys');
        const wordEvents = events.filter((e) => e.route === 'GET /v1/sessions' || e.route === 'GET /v1/blocked').map((e) => e.sharedWord);
        const shaped =
          plain.status === 200 && plainHasNone(plain.body) && plainBlocked.status === 200 && plainHasNone(plainBlocked.body) &&
          J(refusedWords) === J([404, 404, 404, 404]) &&
          ignoredBlocked.status === 200 && plainHasNone(ignoredBlocked.body) &&
          word.status === 200 && lastIs(w?.asked ?? null, SHARED_WORD, SHARED_WORD_VALUE) &&
          J(rows.map((r) => r.sessionId).sort()) === J([...SHARED_IDS].sort()) && rows.every((r) => lastIs(r, 'shared', sharedLevelOf(r.sessionId)) && r.end?.state === 'none' && !Object.hasOwn(r, 'rename') && r.machine === sharedFromOf(r.sessionId)) && groupsMarked &&
          wordBlocked.status === 200 && J(bRows.map((r) => r.sessionId).sort()) === J([...SHARED_IDS].sort()) && bRows.every((r) => lastIs(r, 'shared', sharedLevelOf(r.sessionId))) && (wb?.rows ?? []).some((r) => r.sessionId === SHARED_WAIT_ID) &&
          page !== null && lastIs(page, 'shared', 'read') && page.end?.state === 'none' && page.reply?.canSay === false && (page.reply?.pressable ?? []).length === 0 && !Object.hasOwn(page, 'rename') && !Object.hasOwn(page, 'removeConfirm') &&
          readPic?.typable === false && !Object.hasOwn(readPic ?? {}, 'paste') && rwPic?.typable === true &&
          parse(kRead.body)?.outcome === 'refused' && parse(kRead.body)?.reason === 'stopped' && parse(kRead.body)?.sentence === sharedNotTaken(SHARED_FROM_READ) && parse(kRw.body)?.outcome === 'done' &&
          J(keyEvents.map((e) => e.typed)) === J(['ab', 'cd']) &&
          ['absent', 'refused', 'asked', 'ignored'].every((x) => wordEvents.includes(x)) &&
          (olderReads === null || (olderReads.sessions === 404 && olderReads.blockedPlain === true));
        check(arm, shaped, `plain answers hold no shared row: ${String(plainHasNone(plain.body) && plainHasNone(plainBlocked.body))}; the word spelled four other ways ${J(refusedWords)}; with the word ${String(rows.length)} shared row(s), each marked last and its group: ${String(groupsMarked)}; blocked ${String(bRows.length)}; the Read page offers nothing: ${String(page?.reply?.canSay === false)}; typable ${J([readPic?.typable ?? null, rwPic?.typable ?? null])}; keys ${J([parse(kRead.body)?.outcome ?? null, parse(kRw.body)?.outcome ?? null])}, typed ${J(keyEvents.map((e) => e.typed))}${olderReads === null ? '' : `; before the update the word ${String(olderReads.sessions)} and blocked plain: ${String(olderReads.blockedPlain)}`}`);
      } catch (err) {
        check(arm, false, `threw: ${String(err?.stack ?? err)}`);
      } finally {
        await door?.close();
      }
    }
    // The control: an honest door, which knows no word, answers it as a 0.123.0 Mac (404 on sessions, the plain list on blocked).
    let door = null;
    try {
      door = await startHostileDoor('honest', () => undefined);
      const qr = JSON.parse(door.payload);
      const d = doorFrom(qr, door.port);
      const phone = makePhone('p381 self-test honest phone', qr.dx);
      const paired = await pairThrough(d, qr, phone, { tries: 3, everyMs: 50 });
      const s = await signedGet(phone, d, '/v1/sessions?show=all&group=project&sort=recent&with=shared');
      const b = await signedGet(phone, d, '/v1/blocked?with=shared');
      check('p381 honest', paired.ok && s.status === 404 && b.status === 200 && !String(b.body).includes('"shared"'), `an honest door answers the word ${String(s.status)} on sessions and ${String(b.status)} with no shared row on blocked, as 0.123.0 does`);
    } catch (err) {
      check('p381 honest', false, `threw: ${String(err?.stack ?? err)}`);
    } finally {
      await door?.close();
    }
    check(
      'p381 names',
      J(SHARED_ARMS) === J(['shared-honest', 'shared-older']) && SHARED_ARMS.every((a) => !Object.hasOwn(HOSTILE_ARMS, a) && !Object.hasOwn(P348_ARMS, a) && !Object.hasOwn(P349_ARMS, a) && !Object.hasOwn(P350_ARMS, a) && !Object.hasOwn(SECOND_MAC_ARMS, a)) && SHARED_IDS.every((id) => /^[A-Za-z0-9._:-]{1,128}$/.test(id)),
      `${String(SHARED_ARMS.length)} joined project arm(s) (${SHARED_ARMS.join(', ')}), none in HOSTILE_ARMS, which probe:p316's hostile group drives by default, every shared id in D6's grammar`
    );
  }
  const failed = results.filter((r) => !r.ok).length;
  process.stdout.write(failed === 0 ? `${TAG} self-test PASS: ${String(results.length)} arms serve what they claim, on loopback, and every listener is closed.\n` : `${TAG} self-test FAIL: ${String(failed)} of ${String(results.length)} arm(s).\n`);
  return failed === 0;
}

if (isMain && process.env[INNER] === '1') {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    const ok = await selfTest();
    process.exit(ok ? 0 : 1);
  } else if (args[0] === 'serve') {
    const at = args.indexOf('--arm');
    const md3At = args.indexOf('--md3');
    const md3 = md3At === -1 ? MD3_UNSET : md3Of(args[md3At + 1]);
    if (md3 === null) {
      process.stderr.write(`${TAG} --md3 takes 127.0.0.1:<port> and nothing else\n`);
      process.exit(2);
    }
    // Phase 345: --name (a .ts.net name the phone accepts) and --alerts.
    const nameAt = args.indexOf('--name');
    const name = nameAt === -1 ? undefined : String(args[nameAt + 1] ?? '');
    if (name !== undefined && !hostIsPublicName(name)) {
      process.stderr.write(`${TAG} --name takes a .ts.net public name the phone accepts, and ${J(name)} is not one\n`);
      process.exit(2);
    }
    await serve(at === -1 ? 'honest' : String(args[at + 1]), md3, { ...(name === undefined ? {} : { name }), alerts: args.includes('--alerts') });
  } else {
    process.stderr.write(`${TAG} usage: --self-test | serve --arm <${Object.keys(ALL_ARMS).join('|')}> [--md3 127.0.0.1:<port>] [--name <host>.ts.net] [--alerts]\n`);
    process.exit(2);
  }
}

export const hostileDoorPath = HERE;
