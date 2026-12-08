/**
 * The scripted hostile client (Phase 313; rebuilt for the door on the internet
 * by Phase 330, build/p330/SPEC.md §6.2) — and it runs in the ordinary battery.
 *
 * NO SWIFT, NO APPLE, NO PHONE, NO TAILSCALE. It is a node client that pairs
 * honestly with the SHIPPING door, reads what the door will answer, and then
 * attacks it every way §6.2 names. Every arm asserts a REFUSAL WITH ITS
 * REASON — the door process's own word from its counters, or the verifier's
 * word main refused with — and, where the refusal is before HTTP, that the
 * PARSER COUNTER DID NOT MOVE: a socket the HTTP parser was never handed is a
 * socket none of whose bytes it read.
 *
 * WHAT IT DRIVES. The door process's listener, IN THIS PROCESS
 * (`src/main/pocket/door/in-process.ts`), started through the shipping
 * `startPocketDoor` behind the shipping main-side handler, the shipping
 * pairing owner, the shipping verifier and the shipping route composer. The
 * client writes each PROXY v2 header ITSELF, honest or forged, with its own
 * encoder: a second spelling on the attacker's side is the point. It dials
 * `127.0.0.1` on the port the listener reported, with TLS 1.3, SNI set to the
 * public name, and, for a paired phone, the client certificate the shipping
 * Allow issued over a key this client made. The real Funnel stand-in carries
 * traffic in `probe:p330`, `probe:p313`, `probe:p314` and `probe:p316`, which
 * start processes; this check starts none.
 *
 * WHAT IT BINDS. One listener, the door's own `listen(0, '127.0.0.1')`. It
 * never touches a real interface, starts no Electron, no tmux, no ssh, no
 * agent and no Tailscale, reads nothing under the person's home, and writes
 * only under a `mkdtemp` removed in the `finally`: the door's throwaway
 * identity and the sealed confirm record the shipping Allow writes.
 *
 * THE ONE STAND-IN: ELECTRON. `PocketPairing.allow` records the agreement
 * under the OS keystore, and the keystore needs Electron. So before any
 * shipping module is imported, this file puts an `electron` in the module
 * cache whose `safeStorage` seals with a marker and whose `userData` is the
 * scratch directory. That seal protects nothing and is thrown away with the
 * directory; it is what lets the Allow, the certificate it issues and every
 * `allowed` answer be DRIVEN here rather than built by hand, which is what the
 * Phase 313 client had to do.
 *
 * THE ARMS THAT LEFT, and why, so a later round does not restore them. Arm 6
 * (a request from an address that is not the paired one) and arm 15 (the
 * self-origin refusal) read `isSelfOrigin` and a phone's address. Behind
 * Funnel every connection arrives from 127.0.0.1, so an address pins nothing
 * and a self-origin refusal would refuse every phone; both went with the
 * thing they read (build/p330/SPEC.md §6.2). Arm 6 became `C` (a paired phone's
 * signature over another phone's connection). The K1 arms went with his
 * tailnet key, which no code carries any more (`conformance:pocket` K2).
 *
 * PHASE 317 ADDED THE WRITES (build/p317/SPEC.md §6.1): the shipping write
 * path (`src/main/pocket/writes.ts`) behind the same handler, over a
 * RECORDING FAKE of the writes main is handed, so every write arm is asserted
 * on its reason or outcome AND on the count of acts. Three of them stop the
 * door while a write's answer is in composition and start it again (a new
 * process over the same key); the late-answer arm is why this client's door
 * answers within `HOSTILE_ANSWER_MS` rather than the production 15 s. The
 * read-removal arm (WE15) touches read paths alone, so it runs unchanged in a
 * parent clone.
 *
 * PHASE 318 ADDED THE REPLY'S TWO WRITES (build/p318/SPEC.md §6.2): `choose`
 * and `say`, through the same shipping write path, over the same recording
 * fake, whose `choose` and `say` record their inputs and ask the `still` the
 * write path handed them, as the reply's verbs do in their final check. The
 * RW arms assert each on its reason or outcome AND on the fake's count of
 * calls: an honest press and message, a replay, a re-signed write id, the same
 * id under another verb, an End and a message on one session, every malformed
 * body shape, a message over the say cap, a query, a wrong signature, another
 * phone's connection, a phone removed before and during the act, the door
 * stopping during a message, and main answering past the bound.
 *
 * PHASE 316.7 ADDED THE SESSIONS QUERY (build/p3167/SPEC.md §8.2): a signed
 * `GET /v1/sessions` whose five closed words are read by main alone, driven
 * here through the shipping composer with the honest arms beside the hostile
 * ones. Every word cased, doubled, empty or key-only, an unknown parameter, a
 * percent-encoded word (answered as that word) and non-word, a NUL, targets
 * of 10 KB and 2 KB, five malformed ids, a well-formed id naming nothing, the
 * route with a trailing slash, another route's signature, and a phone removed
 * between its verify and its answer. A refused query answers 404 with no
 * body, and the log holds the word `route` and no query value. The long
 * targets are refused under the word `malformed` AFTER Node's HTTP parser has
 * read them (§15 F13), so those arms assert main was never asked and never a
 * parser counter of zero. MEASURED: at 10 KB it is the parser's own 8 KB head
 * cap that refuses, which cuts the socket with no answer; at 2 KB it is the
 * door's 1,024-character target bound, which answers 404.
 *
 * PHASE 337 ADDED THE SCREEN'S READ AND ITS KEYS (build/p337/SPEC.md §6.2):
 * a signed `GET /v1/screen` answered by a FAKE watcher whose answers the arms
 * choose (it records what it was asked and holds a poll as told), composed
 * field by field by the SHIPPING route, and a signed `POST /v1/keys` through
 * the same shipping write path over the same recording fake, whose `keys`
 * records its input and asks the `still` it was handed. The SC arms: an
 * honest read and an honest long poll, every malformed query (the fake never
 * asked), a poll held while its phone is Removed (cut, no screen byte after
 * the Remove), a poll held while the door stops (ended by `closing()` and
 * never answered after the stop's join), and a poll main holds past the bound
 * (the door's 404 on a KEPT connection that then answers the next request).
 * The SK arms: an honest keys write, a replay, a re-signed write id, every
 * malformed body (65 items, an item with two keys, unknown names, a named key
 * that is not the write's only item), a body over 16,384 and the worst legal
 * one under it, a query, a GET signature, another phone's connection, an End
 * and keys on one session at once, a phone removed before and during the act,
 * and twenty `done` keys writes on one session in two seconds logged ONCE
 * with a refusal among them logged on its own line (D43).
 *
 * PHASE 337.1 ADDED ONE PAGE OF THE SCREEN'S HISTORY (build/p3371/SPEC.md
 * §6.2): a signed `GET /v1/scrollback` through the SHIPPING route. The SB arms
 * run over a RECORDING FAKE page reader whose answers the arms choose: an
 * honest page (the fake asked once with the parsed ask, the answer copied
 * field by field), each of the six names missing and repeated, an unknown
 * name, a sign, a leading zero, 100,001, a count of 0 and 129, a wrap of 513,
 * `keep` of `middle` and `TOP`, `from + count` past `depth` and an id nobody
 * has (each 404 with the fake never asked), a POST at its path, a `/v1/screen`
 * signature, another phone's connection, a page held while its phone is
 * Removed (cut, no byte) and while the door stops (ended inside the join), and
 * every page of the wrong shape a reader could answer (each refused by the
 * shipping `scrollbackOf`). The SBS arms run the SHIPPING
 * `createScreenScrollback` over a SCRIPTED CORE that answers each control
 * client line as tmux would over 3,000 numbered lines, and records every verb,
 * every statement's start and how many are out at once: fifty pages from one
 * phone in two seconds from one source (each a page of exactly its index's
 * lines, busy, or refused at the door's source cap, one statement in flight per
 * session, starts the floor apart, two verbs, nothing typed); and over a
 * statement that NEVER answers (§Attack B3), a page inside its read, three
 * waiting their turn and one waiting behind three others (a second source,
 * past the first one's cap), a fifth waiting page answered busy at once, then
 * the door stopping: every one of the five answered `unreachable` within one
 * `SCREEN_TICK_MS` and before `DOOR_STOP_JOIN_MS`, and none answered on the
 * wire. Its measured lines, counts and milliseconds only, start
 * `[p3371 hostile]`, and the runner prints them.
 *
 * PHASE 333.12 SERVES ONLY WHAT A PERSON ALLOWED (build/p33312/SPEC.md
 * §6.2). Every handler and every door start this client composes is handed
 * ONE served set, `served`, built by the SHIPPING `servedRoutesOf(
 * allowedRoutesFor(null), pocketRouteIds())`, so every arm above reads as it
 * did and a composition that stopped serving a launch route fails here. The PR
 * arms move it as main does, `served` for main's two handlers and an `update`
 * for the door process's copy: a sessions read the door does not serve (PR1),
 * the same with a 16 KiB body (PR2), main's handler alone while its answer says
 * no (PR3), a write not served (PR4), a route withdrawn between main's first
 * ask and the write path's last check (PR5, PR5b), and a read composed while
 * its route is withdrawn (PR6), each on its word and on the door's counters,
 * beside an honest read before (PR0) and after the whole set is posted again
 * (PR7).
 *
 * PHASE 346 STARTS A SESSION FROM THE PHONE (build/p346/SPEC.md §5.2): the
 * door's fifth write, `POST /v1/start`, through the SHIPPING write path's
 * start branch, over a RECORDING `PocketWrites.start` that records its input,
 * asks the `still` it was handed after any hold, and answers a new session.
 * The NSH arms grade each on its answer AND on the recorder's count of acts:
 * a door whose served set lacks start (404 route before the body, nothing
 * forwarded, NSH13, run first because a store that never allowed start
 * serves the eleven); an honest start acting once with exactly its project
 * and agent (NSH1); the same bytes (NSH2); the same write id fresh-signed
 * while the act is held and after (NSH3); a second phone's start while one
 * runs (NSH4); seven starts in a minute on the write path's own clock, the
 * seventh refused often, unrecorded, and acting once the window passed
 * (NSH5); a body over 512 bytes (NSH6); a query (NSH7); NS3's hostile corpus
 * (NSH8); a GET signature (NSH9); another phone's connection (NSH10); a phone
 * removed before and during the act (NSH11); the door stopping during it
 * (NSH12); and one log line per start naming no project, agent or write id
 * (NSH14).
 *
 * PHASE 348 REMOVES AN ENDED SESSION AND PASTES (build/p348/SPEC.md §7.2):
 * the door's sixth and seventh writes, `POST /v1/remove` and `POST
 * /v1/paste`, through the SHIPPING write path, whose `remove` is the SHIPPING
 * `createPocketWrites(…).remove` (src/main/sessions/pocket-writes.ts) over a
 * fake core that records every `removeSession` and `broadcastSessions`, and
 * whose `paste` is the SHIPPING `createScreenPaste(…).paste`
 * (src/main/screen/paste.ts) over a fake core, a fake watcher and a RECORDING
 * tmux runner, so a refusal is graded on its reason word AND on ZERO bytes
 * typed (no paste list run, every loaded buffer deleted) and NO row changed
 * (no `removeSession`). The RMH arms: a door that does not serve remove (404
 * route before the body), an honest Remove acting once with its five fields,
 * the same bytes, the same write id fresh-signed, End and Remove on one
 * session from two phones (busy), a body with a batch, bad ids, a body of 513
 * bytes, a LIVE REMOTE row (the shared gate the only lock), a live, an unknown
 * and a removed row, a phone removed before the act and the door stopping
 * after it. The PSH arms: a door that does not serve paste, an honest paste
 * landing as ONE load and ONE paste list with no Return, the same bytes and
 * the same id fresh-signed, keys and a paste on one session from two phones
 * (busy), malformed bodies (an extra key, no dialog, a turn that is not a
 * question id; PSH5) and bad ids (PSH6), a body of 131,073 bytes dropped at
 * the door and one of 131,072 that reaches main, ESC, CR, CR LF, DEL, NUL,
 * U+0085 and a lone surrogate each refused character in words, 16,384 bytes
 * taken and 16,385 refused long, a far row refused machine, a question that
 * moved refused changed, a phone removed and the door stopping while a paste
 * reads (refused stopped, never 404), the door stopping after a paste acted
 * (never 404, typed once; PSH15), and the log naming no pasted word.
 *
 * PHASE 349 RENAMES A SESSION (build/p349/SPEC.md §7.2): the door's eighth
 * write, `POST /v1/rename`, through the SHIPPING write path, whose `rename` is
 * the SHIPPING `createPocketWrites(…).rename` over a fake core that records
 * every `renameSession` and the name it was handed, so a refusal is graded on
 * its reason word AND on no session renamed and every row's name where it
 * was. The RNH arms: a door that does not serve rename (404 route before the
 * body, nothing forwarded, RNH0), an honest rename acting once with the name
 * trimmed (RNH1) and its six fields (RNH1b), the same bytes (RNH2), the same
 * write id fresh-signed (RNH3), an End and a rename on one session from two
 * phones (busy; the name it types reads `as it ends`, RNH4), a rename from the
 * phone whose keys write runs and one on that session from the other phone
 * (busy, RNH5) renaming neither (RNH5b), every name the rule refuses with each
 * refused code unit written as a JSON escape (RNH6), a body of 2,049 bytes
 * dropped at the door beside one of 2,048 answered in words (RNH7), malformed
 * bodies each echoing its write id (RNH8), an id nothing holds, a removed
 * session and an unknown one (RNH9), an ended session on another machine of
 * each kind refused changed beside a live one that renames (RNH10), a phone
 * removed and the door stopping before the act, and the door stopping after
 * one (RNH11), and the log naming no typed name, refused name, 2,048-byte
 * name or write id (RNH12).
 *
 * PHASE 350 PAGES A FULL-SCREEN AGENT FROM THE PHONE (build/p350/SPEC.md
 * §7.3): a pull sends `PPage` or `NPage`, each the only item of a keys write,
 * through the same shipping parse and write path, with no route of its own.
 * The PK arms: each page key alone forwarded once with exactly its item
 * (PK1); a page beside another item (PK2) and a page key cased, spaced or
 * spelled as another program spells it (PK3), each malformed with the id
 * echoed and nothing forwarded; a page against a question that moved since the
 * phone's picture, through the SHIPPING `createScreenKeys(…).keys` over a fake
 * core and a RECORDING control client, refused changed with no line typed and
 * no grace stamped, beside its control, the same page against the picture as
 * it is now, typed as `copy-mode -q` then `send-keys PPage` and graced once
 * (PK4); and the ledger, the same bytes refused as a replay and the same
 * write id signed afresh answered from the record, paged once (PK5). Since
 * the fix round, PK6: a page against a picture whose program has since left
 * full screen, through the same SHIPPING verb over a fresh read of the normal
 * screen, refused changed with no line typed and no grace, so it never lands
 * in the shell as a `~`, beside its control, an Up typed on that same screen.
 *
 * PHASE 377 HOLDS A DEVICE TO ONE PROJECT AND ONE LEVEL (build/p377/SPEC.md
 * §7.4). Main is handed the device the signature verified: every read goes
 * through the SHIPPING `createDeviceRoutes` with that id last, the door's
 * served set is asked per device through the SHIPPING `servedForDevice`, and
 * the write path is handed the device's own writes, the SHIPPING
 * `phoneWriteDevice` over the recording fake for a phone and the SHIPPING
 * `scopedPocketWrites` over the same fake for a scoped device. A scoped
 * device is a SECOND paired client planted in this client's in-memory phones
 * with a scope (no shipping path writes one, D16). The SD arms: at `read`,
 * `/v1/sessions` and `/v1/blocked` under every Show, Group and Sort word and
 * every agent and machine list only its project's Claude Code sessions while
 * the phone over the same door sees all (SD1); a shell and a Codex session in
 * its project, a Claude Code session in another project, one on another
 * machine, one whose machine is gone, and an id nobody has each answer
 * `session`, `turns`, `screen` and `scrollback` with one identical 404 and no
 * reader asked, beside the in-scope control (SD2); every one of the eight
 * writes is `404 route` with nothing acted (SD3); at `read-write`, `choose`,
 * `say`, `keys` and `paste` in scope act once on the real id (SD4) and outside
 * it hand the verb the id nobody has and act on no real id (SD5), while `end`,
 * `start`, `remove` and `rename` are `404 route` in and out (SD6); a widened
 * query adds nothing and refuses as it does for a phone (SD7); each device's
 * signature over the other's connection is `channel` (SD8); a phone's write in
 * flight on a session the scoped device cannot see never answers it `busy`
 * (SD9); a scoped device removed while its screen poll is held is `unpaired`
 * (SD10); a level lowered while a `keys` write reads is `refused stopped` with
 * no keystroke (SD11); and a session moved out of the project while a scoped
 * poll is held is a 404 (SD12).
 *
 * PHASE 378 LETS A MAC JOIN BY A LINK (build/p378/SPEC.md §8.4). His press on
 * Share is made through the SHIPPING `PocketInvites` over this client's own
 * store, with the record the shipping `confirmPocketDoor` writes; `/pair` is
 * composed as the host composes it (the phone's window asked first and its
 * answer standing, the invites asked only when it refused), and the door
 * process is told the OR of the phone's window, an open invite and a join's
 * re-serve, with the door's own deadline beside it while an invite holds it
 * open. A scope is five keys now (D2), so the SD arms' scope carries its stored
 * routes and an invite id. Each Mac is a client made here: its own keys, its
 * presentation sealed under the share infos SPELLED HERE (`SHARE_INFOS`, never
 * imported) and its own PROXY source. The IN arms, IN3 FIRST on a link of its
 * own (so a build that keeps an invite after its join is caught there, before
 * the record such a build leaves refuses every later Share): an invite
 * presentation with an alert address refused whole, the invite still open
 * (IN10); one Mac
 * presenting the link allowed with a certificate over its own key, written at
 * Read for Claude Code with no alert address, and listing its folder's Claude
 * Code session alone (IN1, IN1b); a second Mac with the used link refused byte
 * for byte as a forged link is (IN2); three Macs at once on a fresh link, one
 * allowed and two refused (IN3); the joined Mac's own key served the same
 * certificate again within ten minutes, another key never, nobody after (IN5);
 * a cancelled, an expired (the invites' clock moved 24 hours) and a forged link
 * refused byte for byte, none left open (IN4); a phone's seal over a link's
 * secret and a link's seal over the phone window's each refused, the window
 * not spent (IN11); a socket with no certificate sending two requests in one
 * write: main asked once, at most one answer (the door cuts the socket at the
 * second, which may take the first's answer with it) and the socket ended
 * (IN6); one sending its second only after the first answer: that answer says
 * `Connection: close`, main asked once, one answer, the socket ended (IN6b);
 * one sending
 * a body over the cap that never ends cut under a second with the word
 * `oversized` (IN7); the joined Mac's eight writes 404 at Read, and raised, the
 * four landing on its folder's Claude Code session alone, outside it handed the
 * id nobody has, the other four 404 (IN8a to IN8d); and a phone pairing before,
 * during and after an invite answered exactly as row P1 recorded the parent
 * (IN9, build/p378/fixtures/parent-phone.json).
 *
 * THE FIX ROUND (build/p378/SPEC.md §As built): with no phone window open a
 * refusal at `/pair` is the parent's `/pair` with no window, 404 and no body
 * (IN2, IN3, IN5, IN10 read it, and IN13 drives a phone that presents after its
 * window shut while a link is open); and a Mac that joined, presenting its own
 * signing key in a PHONE window with a fresh client key, is refused there and
 * stays held at Read (IN12, lens 2's ESC1).
 *
 * PHASE 380 LETS A SESSIONS SHARE REACH EVERY AGENT (build/p380/SPEC.md §8.3).
 * The EV arms plant an every-agent device as the SD arms plant theirs, over a
 * folder holding a Claude Code, two Codex, a pi, a Gemini and an OpenCode
 * session beside a shell, an overlay-only id, a session whose agent is '*', a
 * Codex session of another folder, a far one and a gone one: EV1 the list,
 * every agent's and each row carrying its agent; EV2 the four reads inside
 * and the id nobody has outside; EV3 keys and paste on pi; EV4 the press and
 * the message through the SHIPPING reply verbs (`createReplyVerbs`) over a
 * runner that records every argv and types nothing, Gemini refused at the
 * verb's own gate and Codex past it; EV5 the four writes outside handed the id
 * nobody has; EV6 a Claude Code device over the same world unchanged; EV7 the
 * phone's answer the composer's own with no agent on a row; EV8 an every-agent
 * scope planted beside the four peer routes dropped WHOLE by the shipping
 * store reader (`writePocketStore` then `readPocketStore` over this client's
 * scratch userData) and its signer never served; EV9 an every-agent link
 * joined as every agent and a Claude Code link planted as 0.121.0 made it
 * joined as Claude Code; EV10 no query widens the reach. IN1 moved on purpose:
 * a link this build drafts is every agent's, so its device's agent reads '*'.
 *
 * PHASE 380.1 LETS A SESSIONS SHARE REACH THE FOLDER'S SHELLS TOO
 * (build/p3801/SPEC.md §8.3). Over EV's world with a second shell in the
 * folder, a shell of another folder, a far one and a gone one: SX1 an
 * agent-and-shell device ('*+shell') lists every agent's sessions AND the
 * folder's two shells, each row's agent last; SX2 a shell's four reads inside,
 * the three outside the id nobody has with no reader asked; SX3 keys and
 * paste on a shell act once on its id, and the press and the message reach
 * the SHIPPING verbs and are refused there; SX4 the four writes on the shells
 * outside handed the id nobody has; SX5 a '*' device over the same world lists
 * no shell; SX6 a '*' link planted as 0.122.0 made it, its stored copy then
 * claiming '*+shell', refused as the parent refuses with nothing stored, and
 * a '*+shell' scope planted beside a peer route dropped whole by the shipping
 * store reader, its signer never served; SX7 agent=shell adds nothing to a '*'
 * device and lists the folder's two shells alone to a '*+shell' one. Moved on
 * purpose: IN1 and IN1b (a link this build drafts is '*+shell', so its device
 * reads '*+shell' and lists the folder's shell beside Claude Code), IN8c (the
 * folder's shell is inside now: its four writes are handed its own id, and the
 * other folder's session still the id nobody has) and EV9 (a HEAD link joins
 * as '*+shell', a '*' link planted as 0.122.0 made it as '*', a Claude Code
 * one as 'claude').
 *
 * PHASE 379 LETS A MAC JOIN AS AN ORCHESTRATOR (build/p379/SPEC.md §9.7). The
 * door's handler is now the host's ONE dispatch (D11): a request of the peer
 * table (`hold`, `pull`, `propose`, `answer`) to the SHIPPING
 * `createPeerHandler`, every other request to the phone's handler, unchanged;
 * the door process forwards a peer route only while its posted peer set names
 * it, and none is posted before the OR arms, so every arm above reads as it
 * did. The port is the SHIPPING `createPeerDoor` over two REAL hubs
 * (`src/main/sharing/hub.ts`, a bare repository each in this client's scratch,
 * every git call reading no person's or system's config), made-up releases and
 * the SHIPPING way-back client; its hold ends at 1.5 s through this client's
 * door, whose own bound is HOSTILE_ANSWER_MS, and at the production
 * `PEER_HOLD_MS` against main's own handler in OR6. The OR arms: four Macs
 * join, three by Orchestrator links and one by a Sessions link, and their
 * stored routes say which (OR0); a phone asks the four peer routes while an
 * Orchestrator Mac holds, each 404, the port never asked and the phone's own
 * answers unmoved but their clock (OR1); the Sessions Mac's four, each 404
 * (OR2); an Orchestrator Mac of folder one holds, pulls and takes, folder
 * one's hub alone and its own release alone (OR3); a held key, a stage and a
 * free not its own, a note to nobody, a member named in the op, a body over
 * 4,096 and a git pack, each refused as D4 and D5 say with no commit (OR4); an
 * answer naming an ask never sent dropped while the real ask waits, then
 * settled by its own id, a body over 1 MiB cut at the door, and a Sessions
 * Mac's answer 404 (OR5); a hold with nothing new answered at 12 s with the
 * tip and nothing else, and a parked hold answered at once when an ask is
 * queued (OR6); the same propose write id twice, one commit and the same
 * answer (OR7); the way-back door driven in-process by a hostile signer,
 * `pair`, `start`, another project's session, a shell, a Codex session, each
 * write at Read, a page past 64 rows, a forged key and the FORWARD binding,
 * each refused while the in-scope read answers, nothing handed to a verb
 * (OR8, 377's SD arms in reverse, its asks signed HERE under the reverse
 * binding spelled here); and a second Orchestrator device's hold, never the
 * first's release and its own once it has one (OR9). A failure to load or run
 * them is one arm, `OR!`, so the arms after this block still run.
 *
 * PHASE 381 SHOWS THE PROJECTS A MAC JOINED ON ITS PHONE (build/p381/SPEC.md
 * §8.4). The door is now composed as the host composes it: the reads handed
 * the SHIPPING phone's shared facts (`createPhoneShares` over this client's
 * facts, its resolver a recording relay target) as `phoneShared`, a phone's
 * writes through those facts' writes, a held device's through the recording
 * fake as before, and the read switch handing `blocked` its query. Outside
 * the JH arms no join is planted, so every arm above reads the door it read
 * before. JH1 every distinct request of every frozen set answered alike with
 * and without a join, none naming a shared id, nothing relayed; JH2 the word
 * on /v1/sessions and /v1/blocked, each shared row marked with its level and
 * the echo last, and six other spellings each 404 on sessions and the plain
 * list on blocked; JH3 a held device asking with the word, 404 and its own
 * list, nothing relayed; JH4 a way-back id and a made-up id under a real
 * join's hex on the four reads and seven writes, 404 and the id nobody has;
 * JH5 twenty keys and a paste at Read, stopped, nothing sent; JH6 the four
 * writes at Read and write once each, a replay answered with no second send,
 * and a phone removed mid-write sending nothing; JH7 End, Remove and Rename on
 * a listed shared id, the id nobody has; JH8 a relay target that never
 * answers, the screen answered by 10 s and a write failed by 12 s, both under
 * the door's 15; JH9 a bare `?` never the joins, the word the joins.
 *
 * PHASE 382 LETS A SESSIONS SHARE SHOW THE PROJECT'S FILES AND HISTORY
 * (build/p382/SPEC.md §8.4). Five signed GETs more in the peer table, `tree`,
 * `file`, `changes`, `log` and `commit`, reached only by a Mac whose stored
 * scope holds all five, which only a Sessions link made with the box ticked
 * writes. The FH arms run them through the SHIPPING `createPeerHandler` over the
 * SHIPPING `createFilesPort`, over a scratch repository this client makes (git
 * with no person's or system's config), a canary in every file git does not
 * show, and grade each answer against this client's OWN git and bytes: FH0 an
 * Orchestrator Mac, a Mac without the box and one with it, and the posted set
 * the union; FH1 the five honest reads, each equal; FH2 his ruling 2, every path
 * git does not show, every sha that is no commit of HEAD and every malformed
 * query, notshown, link or 404, no canary; FH3 a Mac without the box, a phone,
 * an Orchestrator Mac and a scope holding four of the five, 404 with the port
 * never asked; FH4 a replay and another Mac's connection; FH5 a Mac removed
 * while its read is held, nothing answered; FH6 fifty at once, all answered
 * inside the door's 15 s, and six straight into the port, the sixth refused at
 * once; FH7 a POST at each path, the door's own `route`, never forwarded. A
 * failure to load or run them is one arm, `FH!`.
 *
 * PHASE 382's THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"):
 * the five ride a joined Mac's OWN FILES LINE, named by the ALPN protocol
 * `tortie-files/1` (spelled here, and FL0 holds it equal to the shipped one),
 * counted apart from its source's four only when its key's pin says files. So
 * every files read of FH1 to FH6 is asked on such a line, FH3 asks the five on
 * ordinary lines (refused `route` at the door, the port never asked) and FH3b
 * on a files line (refused at its handshake), FH4's other connection is a
 * second box Mac's files line, and the FL arms attack the count itself: FL1 a
 * source holding four, the box Mac's files line admitted as the fifth and
 * answered while a fifth ordinary line from the same source is refused before
 * the parser (P3 kept); FL2 a phone, a Mac without the box, an Orchestrator
 * Mac, a stranger, no certificate and a second files line of the box Mac, each
 * naming the files protocol at the cap, each refused before the parser; FL3 a
 * window route on a files line, refused `route` with main asked nothing.
 *
 * It prints one line, `P313_HOSTILE:{...}`, which the runner beside it reads.
 */

import {
  X509Certificate,
  createCipheriv,
  createHash,
  createPublicKey,
  diffieHellman,
  generateKeyPairSync,
  hkdfSync,
  randomBytes,
  sign as signWith,
  type KeyObject
} from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect as netConnect, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { connect as tlsConnect, type TLSSocket } from 'node:tls';

import type { DoorListenerHandle } from '../../src/main/pocket/door/listener.js';
import type { DoorAdmission, DoorAnswer, DoorForwarded, DoorPeerRequest } from '../../src/main/pocket/bind.js';
import type {
  PocketChooseInput,
  PocketEndOutcome,
  PocketFacts,
  PocketKeysInput,
  PocketPasteInput,
  PocketPasteOutcome,
  PocketRemoveOutcome,
  PocketRenameOutcome,
  PocketReplyOutcome,
  PocketRoute,
  PocketSayInput,
  PocketScrollbackAsk,
  PocketStartInput,
  PocketStartOutcome,
  PocketWrites
} from '../../src/main/pocket/routes.js';
import type { PocketRouteId, PocketScreenAnswer, PocketScrollbackAnswer } from '../../src/shared/ipc/pocket.js';
import type { ScreenCore } from '../../src/main/screen/read.js';
import type { PocketExecutionFields, PocketIdentity, PocketPhoneFields } from '../../src/main/pocket/pairing.js';
import type { PocketWriteDevice } from '../../src/main/pocket/writes.js';
import type { PocketDeviceScope } from '../../src/main/pocket/device-scope.js';
import type { PocketJoinRow, PocketStoredInvite } from '../../src/main/pocket/invites.js';
import type { PocketStore } from '../../src/main/pocket/pairing.js';
import type { PhoneShareTarget } from '../../src/main/sharing/phone-shares.js';
import type { StoredTurn } from '../../src/main/overview/store/index.js';
import type { Session, SessionStatus } from '../../src/shared/types.js';

// ---------------------------------------------------------------------------
// The scratch directory, and the one stand-in
// ---------------------------------------------------------------------------

const scratch = mkdtempSync(join(tmpdir(), 'p330-hostile-'));
const SEAL_MARKER = '--p330-hostile-seal--';
{
  const requireHere = createRequire(import.meta.url);
  const electronPath = requireHere.resolve('electron');
  requireHere.cache[electronPath] = {
    id: electronPath,
    filename: electronPath,
    loaded: true,
    exports: {
      app: { getPath: () => scratch, isReady: () => true, isPackaged: false },
      safeStorage: {
        isEncryptionAvailable: () => true,
        encryptString: (text: string) => Buffer.from(`${SEAL_MARKER}${text}`, 'utf8'),
        decryptString: (buf: Buffer) => {
          const text = buf.toString('utf8');
          if (!text.startsWith(SEAL_MARKER)) throw new Error('not this run’s seal');
          return text.slice(SEAL_MARKER.length);
        }
      }
    }
  } as unknown as NodeJS.Module;
}

const tlsModule = await import('../../src/main/pocket/tls.js');
const bind = await import('../../src/main/pocket/bind.js');
const { inProcessDoor } = await import('../../src/main/pocket/door/in-process.js');
const { createPocketHandler } = await import('../../src/main/pocket/server.js');
const { createPocketWriteHandler } = await import('../../src/main/pocket/writes.js');
const { POCKET_READ_BODY_CAP_BYTES } = await import('../../src/main/pocket/door/wire.js');
// PHASE 379 (build/p379/SPEC.md D11): the ONE dispatch on the route id the host composes, read from the
// shipping wire module, so a peer request reaches the peer handler and every other request the phone's.
const { isDoorPeerRequest } = (await import('../../src/main/pocket/door/wire.js')) as { isDoorPeerRequest?: (request: DoorForwarded) => request is DoorPeerRequest };
const { POCKET_PAIR_BODY_CAP_BYTES } = await import('../../src/main/pocket/door/limits.js');
const { POCKET_ROUTES, createPocketRoutes, pocketRouteIds, readTurnRange } = await import('../../src/main/pocket/routes.js');
// PHASE 333.12: the SHIPPING allowed and served sets (build/p33312/SPEC.md §6.2).
const { allowedRoutesFor, servedRoutesOf } = await import('../../src/main/pocket/allowed-routes.js');
const { createPocketFacts, readPocketTurns } = await import('../../src/main/pocket/facts.js');
const pairingModule = await import('../../src/main/pocket/pairing.js');
const { POCKET_NO_REPLY, POCKET_OTHERS_MAX, POCKET_WRITE_SENTENCES } = await import('../../src/shared/ipc/pocket.js');
const { POCKET_WRITE_BODY_CAPS } = await import('../../src/main/pocket/door/limits.js');
const { OUTCOME_REMOTE } = await import('../../src/shared/overview-copy.js');
const { statusVisual } = await import('../../src/shared/status-words.js');
// PHASE 337.1: the SHIPPING page reader, driven over a scripted core by the
// arms that need it (build/p3371/SPEC.md §6.2), and the numbers it is held to.
const { createScreenScrollback, SCROLLBACK_MIN_GAP_MS, SCROLLBACK_QUEUE_MAX } = await import('../../src/main/screen/scrollback.js');
const { SCREEN_TICK_MS } = await import('../../src/main/screen/watch.js');
const { DOOR_STOP_JOIN_MS } = await import('../../src/main/pocket/door/limits.js');
const { SCROLLBACK_BUSY, SCROLLBACK_MOVED } = await import('../../src/shared/screen-copy.js');
// PHASE 346: the start's own sentences and the rate, read from the SHIPPING
// modules so the arms grade the words and the numbers the Mac says.
const { START_BUSY, START_OFTEN, START_STILL } = await import('../../src/shared/start-copy.js');
const { START_RATE_MAX, START_RATE_WINDOW_MS } = await import('../../src/main/pocket/writes.js');
// PHASE 377 (build/p377/SPEC.md §4.5): the SHIPPING per-device pieces, so a
// phone is answered through exactly what the host answers it through, and a
// scoped device through exactly what the host would compose for it.
const { NO_WRITE_DEVICE, phoneWriteDevice } = await import('../../src/main/pocket/writes.js');
const { servedForDevice, sessionInScope } = await import('../../src/main/pocket/device-scope.js');
// PHASE 380 (build/p380/SPEC.md §8.3): the every-agent literal, as the shipping scope spells it.
const { POCKET_EVERY_AGENT } = await import('../../src/main/pocket/device-scope.js');
// PHASE 380.1 (build/p3801/SPEC.md §8.3): the agent-and-shell literal, the same way.
const { POCKET_EVERY_AGENT_AND_SHELL } = await import('../../src/main/pocket/device-scope.js');
const { createDeviceRoutes } = await import('../../src/main/pocket/device-routes.js');
// PHASE 381 (build/p381/SPEC.md §8.4): the SHIPPING phone's shared facts and relay, and its two bounds.
const { createPhoneShares, PHONE_SHARE_HOLD_MS, PHONE_SHARE_WRITE_MS } = await import('../../src/main/sharing/phone-shares.js');
// The door's own answer bound, which every relay answers inside (D13).
const { ANSWER_TIMEOUT_MS } = await import('../../src/main/pocket/door/limits.js');
const { POCKET_NO_SESSION, scopedPocketWrites } = await import('../../src/main/pocket/device-writes.js');
const { SESSION_NOT_FOUND } = await import('../../src/shared/lifecycle-words.js');
// PHASE 378 (build/p378/SPEC.md §8.4): the SHIPPING invites, over this client's
// own store, the scope a join writes, and the helpers his press records with.
const { PocketInvites } = await import('../../src/main/pocket/invites.js');
const { raisedScopeOf, scopeRoutesFor } = await import('../../src/main/pocket/device-scope.js');
const { POCKET_SESSIONS_GROUP, POCKET_SESSIONS_SHOW, POCKET_SESSIONS_SORT } = await import('../../src/shared/ipc/pocket.js');
const { LOCAL_MACHINE_ID } = await import('../../src/shared/workspace-target.js');

const {
  PocketPairing,
  PocketRequestVerifier,
  POCKET_CONFIRM_ACKNOWLEDGEMENT,
  POCKET_HEADERS,
  POCKET_PAIRING_WINDOW_MS,
  POCKET_REQUEST_ALGORITHM,
  canonicalRequestText,
  clientKeyPinOf,
  confirmPocketDoor,
  describePocketDoor,
  fieldsWithInvite,
  inviteFieldsOf,
  newIdentity,
  phoneIdOf,
  signAsPhone,
  spkiPinOf
} = pairingModule;

// ---------------------------------------------------------------------------
// The report
// ---------------------------------------------------------------------------

interface Arm {
  n: string;
  name: string;
  /** What the door must answer. */
  want: string;
  got: string;
  ok: boolean;
  why: string;
}

const arms: Arm[] = [];
const problems: string[] = [];
const record = (n: string, name: string, want: string, got: string, why: string): void => {
  arms.push({ n, name, want, got, ok: want === got, why });
  if (want !== got) {
    problems.push(`${n} "${name}": the door answered ${JSON.stringify(got)} where ${JSON.stringify(want)} was required. ${why}`);
  }
};

/**
 * EVERY LINE MAIN LOGS IN THIS PROCESS (Phase 316.7, §8.2). The shipping
 * logger writes to the console here, as it does in any process with no file
 * transport, so the console is wrapped once and every line is kept, still
 * passed on, for the arm that reads the log for the refusal's word and for a
 * query value that must never be in it.
 */
const logged: string[] = [];
for (const level of ['log', 'info', 'warn', 'error', 'debug'] as const) {
  const original = console[level].bind(console);
  console[level] = (...args: unknown[]): void => {
    logged.push(args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' '));
    original(...args);
  };
}

// ---------------------------------------------------------------------------
// The phone, written from the outside
// ---------------------------------------------------------------------------

const NAME = 'mac.tail00000.ts.net';
const PUBLIC_PORT = 8443;
const HOST = `${NAME}:${String(PUBLIC_PORT)}`;

const b64u = (buf: Buffer): string => buf.toString('base64url');

interface Phone {
  fields: PocketPhoneFields;
  signPrivate: KeyObject;
  binding: string;
  /** The P-256 private key its TLS handshakes complete with, PEM. */
  tlsKey: string;
  /** The certificate the Mac issued over it, PEM, once allowed. */
  tlsCert: string | null;
}

/**
 * A phone's key material, made here rather than taken from the door's own
 * helpers, so the two sides of every signature are two implementations.
 */
function makePhone(label: string, doorExchangePublic: string): Phone {
  const signing = generateKeyPairSync('ed25519');
  const exchange = generateKeyPairSync('x25519');
  const client = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const signingKey = b64u(signing.publicKey.export({ type: 'spki', format: 'der' }));
  const exchangeKey = b64u(exchange.publicKey.export({ type: 'spki', format: 'der' }));
  // THE BINDING, DERIVED FROM THE PHONE'S SIDE. The door derives it from its own
  // private key and this public one; this derives it from this private key and
  // the door's public one. Nothing but Diffie-Hellman makes them agree.
  const shared = diffieHellman({
    privateKey: exchange.privateKey,
    publicKey: createPublicKey({ key: Buffer.from(doorExchangePublic, 'base64url'), format: 'der', type: 'spki' })
  });
  const binding = Buffer.from(
    hkdfSync('sha256', shared, Buffer.from(`${doorExchangePublic}\n${exchangeKey}`, 'utf8'), 'tortie-pocket-bind-v1', 32)
  ).toString('hex');
  return {
    fields: {
      id: phoneIdOf(signingKey),
      label,
      signingKey,
      exchangeKey,
      clientKey: b64u(client.publicKey.export({ type: 'spki', format: 'der' })),
      pushToken: '',
      pushEnvironment: ''
    },
    signPrivate: signing.privateKey,
    binding,
    tlsKey: client.privateKey.export({ type: 'pkcs8', format: 'pem' }).toString(),
    tlsCert: null
  };
}

/** The door's pin of a phone's client key, spelled here: sha256 of the SPKI DER. */
const pinHere = (clientKey: string): string =>
  createHash('sha256').update(Buffer.from(clientKey, 'base64url')).digest().toString('base64url');

/** A DER certificate as PEM, for node's TLS client. */
function pem(der: Buffer): string {
  return `-----BEGIN CERTIFICATE-----\n${der.toString('base64').replace(/.{1,64}/g, '$&\n')}-----END CERTIFICATE-----\n`;
}

/**
 * The canonical string, written out here rather than imported.
 *
 * The second implementation of the one thing both sides must agree on. Arm 16
 * holds it against the door's own, byte for byte.
 */
function canonicalHere(method: string, target: string, body: Buffer, timestamp: string, nonce: string, binding: string): string {
  return [
    POCKET_REQUEST_ALGORITHM,
    method.toUpperCase(),
    target,
    createHash('sha256').update(body).digest('hex'),
    timestamp,
    nonce,
    binding
  ].join('\n');
}

/**
 * A PROXY v2 TCP4 header, spelled by this client from the protocol's table and
 * never through `src/main/pocket/door/proxy-v2.ts`. The source is whatever the
 * attacker likes, which is exactly why the door treats it as a rate-limit key
 * and nothing else.
 */
function proxyHeader(source = '203.0.113.7'): Buffer {
  const header = Buffer.alloc(28);
  Buffer.from('0d0a0d0a000d0a515549540a', 'hex').copy(header, 0);
  header.writeUInt8(0x21, 12); // version 2, PROXY
  header.writeUInt8(0x11, 13); // TCP over IPv4
  header.writeUInt16BE(12, 14);
  source.split('.').forEach((octet, i) => header.writeUInt8(Number(octet), 16 + i));
  [127, 0, 0, 1].forEach((octet, i) => header.writeUInt8(octet, 20 + i));
  header.writeUInt16BE(40_000 + Math.floor(Math.random() * 20_000), 24);
  header.writeUInt16BE(PUBLIC_PORT, 26);
  return header;
}

// ---------------------------------------------------------------------------
// The wire
// ---------------------------------------------------------------------------

interface Answer {
  status: number;
  body: string;
  headers: Record<string, string>;
  /** True when the TLS handshake completed on the client's side. */
  handshake: boolean;
  error?: string;
}

let localPort = 0;
/**
 * The KEY this client pins: the QR's `fp`, set once the first window is open.
 * The door's certificate is self-signed and in no trust store, which is the
 * design, so the client turns the CA check off and PINS INSTEAD, the phone's
 * way: the 26-byte P-256 SubjectPublicKeyInfo header plus the leaf's 65-byte
 * point, sha256, base64url.
 */
let pinnedKey: string | null = null;
/** The leaf the last handshake presented, for arm F2's re-derivation. */
let lastLeaf: { raw?: Buffer; pubkey?: Buffer } | null = null;
const SPKI_P256_HEADER = Buffer.from('3059301306072a8648ce3d020106082a8648ce3d030107034200', 'hex');

function pinOfLeaf(peer: { pubkey?: Buffer } | null | undefined): string | null {
  const point = peer?.pubkey;
  if (point === undefined || !Buffer.isBuffer(point) || point.length !== 65) return null;
  return createHash('sha256').update(Buffer.concat([SPKI_P256_HEADER, point])).digest().toString('base64url');
}

/** Phase 382's third round, spelled here: the files line's ALPN, the window's, and the five routes a files pin holds. */
const FILES_ALPN = 'tortie-files/1';
const WINDOW_ALPN = 'tortie-share/1';
const FILES_LINE_ROUTES: readonly string[] = ['changes', 'commit', 'file', 'log', 'tree'];

/** Every socket this client opened, destroyed in the `finally` whatever happened. */
const openSockets = new Set<Socket | TLSSocket>();

interface Dial {
  /** The PROXY header to write first, or null for none. Default: an honest one. */
  proxy?: Buffer | null;
  /** The TLS identity to present, or null for none. */
  as?: Phone | null;
  servername?: string;
  host?: string;
  /** Pin check on the door's key. Default on. */
  pin?: boolean;
  /** Phase 382's third round: the ALPN protocols to name, or none. */
  alpn?: string[];
}

/**
 * One request over its own connection, the way Funnel's forwarder and a phone
 * send one together. IT NEVER REJECTS: a refusal that arrives as a dead socket
 * is itself a reading, and one arm that cannot reach the door must not end the
 * run.
 */
function ask(method: string, target: string, headers: Record<string, string>, body: Buffer | null, dial: Dial = {}): Promise<Answer> {
  return new Promise((resolve) => {
    let handshake = false;
    let settled = false;
    const chunks: Buffer[] = [];
    const raw = netConnect(localPort, '127.0.0.1');
    openSockets.add(raw);
    let tls: TLSSocket | null = null;
    const finish = (error?: string): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      raw.destroy();
      tls?.destroy();
      openSockets.delete(raw);
      if (tls !== null) openSockets.delete(tls);
      const text = Buffer.concat(chunks).toString('utf8');
      const end = text.indexOf('\r\n\r\n');
      if (end === -1) {
        resolve({ status: 0, body: '', headers: {}, handshake, ...(error !== undefined ? { error } : {}) });
        return;
      }
      const [statusLine, ...lines] = text.slice(0, end).split('\r\n');
      const parsed: Record<string, string> = {};
      for (const line of lines) {
        const at = line.indexOf(':');
        parsed[line.slice(0, at).trim().toLowerCase()] = line.slice(at + 1).trim();
      }
      resolve({ status: Number(/^HTTP\/1\.1 (\d{3})/.exec(statusLine ?? '')?.[1] ?? 0), body: text.slice(end + 4), headers: parsed, handshake });
    };
    const timer = setTimeout(() => finish('timeout'), 8_000);
    raw.on('error', (e: Error) => finish(e.message));
    raw.on('close', () => finish());
    raw.once('connect', () => {
      const header = dial.proxy === undefined ? proxyHeader() : dial.proxy;
      if (header !== null) raw.write(header);
      const who = dial.as ?? null;
      tls = tlsConnect({
        socket: raw,
        servername: dial.servername ?? NAME,
        minVersion: 'TLSv1.3',
        rejectUnauthorized: false,
        ...(who !== null && who.tlsCert !== null ? { key: who.tlsKey, cert: who.tlsCert } : {}),
        ...(dial.alpn === undefined ? {} : { ALPNProtocols: dial.alpn })
      });
      openSockets.add(tls);
      tls.on('error', (e: Error) => finish(e.message));
      tls.on('data', (d: Buffer) => chunks.push(d));
      tls.on('close', () => finish());
      tls.once('secureConnect', () => {
        handshake = true;
        const peer = (tls as unknown as { getPeerCertificate: () => { raw?: Buffer; pubkey?: Buffer } }).getPeerCertificate();
        lastLeaf = peer;
        // THE PIN, CHECKED BY HAND, on the secure socket before a byte of the
        // request is written.
        if (dial.pin !== false && (pinnedKey === null || pinOfLeaf(peer) !== pinnedKey)) {
          finish('the door presented a key that is not the pinned one');
          return;
        }
        const head = [
          `${method} ${target} HTTP/1.1`,
          `Host: ${dial.host ?? HOST}`,
          ...Object.entries(headers).map(([k, v]) => `${k}: ${v}`),
          ...(body !== null ? [`Content-Length: ${String(body.length)}`] : []),
          'Connection: close'
        ].join('\r\n');
        tls?.write(`${head}\r\n\r\n`);
        if (body !== null) tls?.write(body);
      });
    });
  });
}

/** What the door answered, as a word: `ok`, `refused-<status>`, or a dead socket. */
function verdict(answer: Answer): string {
  if (answer.status === 200) return 'ok';
  if (answer.status === 0) return 'nosocket';
  return `refused-${String(answer.status)}`;
}

/** One signed read, from a phone that signs honestly unless told otherwise. */
function signedAsk(
  phone: Phone,
  target: string,
  options: {
    signedTarget?: string;
    signedBody?: Buffer;
    body?: Buffer;
    timestamp?: string;
    nonce?: string;
    omit?: (keyof typeof POCKET_HEADERS)[];
    /** Present ANOTHER phone's client certificate on the connection. */
    over?: Phone;
    /** The PROXY header to write first (Phase 337.1: another source, past one source's cap). Default: an honest one. */
    proxy?: Buffer;
    /** Phase 382's third round: the ALPN protocols to name (a files line's), or none. */
    alpn?: string[];
  } = {}
): Promise<Answer> {
  const body = options.body ?? Buffer.alloc(0);
  const timestamp = options.timestamp ?? String(Date.now());
  const nonce = options.nonce ?? randomBytes(12).toString('hex');
  const signature = signAsPhone(phone.signPrivate, {
    method: 'GET',
    target: options.signedTarget ?? target,
    bodySha256: createHash('sha256').update(options.signedBody ?? body).digest('hex'),
    timestamp,
    nonce,
    binding: phone.binding
  });
  const headers: Record<string, string> = {
    [POCKET_HEADERS.phone]: phone.fields.id,
    [POCKET_HEADERS.timestamp]: timestamp,
    [POCKET_HEADERS.nonce]: nonce,
    [POCKET_HEADERS.signature]: signature
  };
  for (const name of options.omit ?? []) delete headers[POCKET_HEADERS[name]];
  return ask('GET', target, headers, body.length > 0 ? body : null, {
    as: options.over ?? phone,
    ...(options.proxy !== undefined ? { proxy: options.proxy } : {}),
    ...(options.alpn !== undefined ? { alpn: options.alpn } : {})
  });
}

/** One answer read off a kept connection: its status and its body, by its `Content-Length`. */
interface KeptAnswer {
  status: number;
  body: string;
}

/**
 * ONE KEPT CONNECTION (Phase 337, build/p337/SPEC.md D25), the Screen's way:
 * a paired phone's TLS connection whose requests say `Connection: keep-alive`,
 * each answer read by its `Content-Length` and nothing past it, so an arm can
 * send a second request on the same line and count any byte the door writes
 * that no request asked for. Its sockets are in `openSockets`, destroyed in the
 * `finally` whatever happened.
 */
async function keptLine(phone: Phone): Promise<{
  send(target: string, waitMs: number): Promise<KeptAnswer | null>;
  unread(): number;
  handshakes(): number;
  close(): void;
}> {
  const raw = netConnect(localPort, '127.0.0.1');
  openSockets.add(raw);
  raw.on('error', () => undefined);
  await new Promise<void>((resolve) => raw.once('connect', () => resolve()));
  raw.write(proxyHeader());
  const tls = tlsConnect({
    socket: raw,
    servername: NAME,
    minVersion: 'TLSv1.3',
    rejectUnauthorized: false,
    key: phone.tlsKey,
    cert: phone.tlsCert ?? ''
  });
  openSockets.add(tls);
  tls.on('error', () => undefined);
  let handshakes = 0;
  await new Promise<void>((resolve) =>
    tls.once('secureConnect', () => {
      handshakes += 1;
      resolve();
    })
  );
  const peer = (tls as unknown as { getPeerCertificate: () => { pubkey?: Buffer } }).getPeerCertificate();
  if (pinnedKey === null || pinOfLeaf(peer) !== pinnedKey) {
    tls.destroy();
    throw new Error('the door presented a key that is not the pinned one');
  }
  let held = Buffer.alloc(0);
  let closed = false;
  let wake: (() => void) | null = null;
  tls.on('data', (d: Buffer) => {
    held = Buffer.concat([held, d]);
    wake?.();
  });
  tls.on('close', () => {
    closed = true;
    wake?.();
  });
  /** One whole answer off the front of what was read, or null. */
  const takeOne = (): KeptAnswer | null => {
    const end = held.indexOf('\r\n\r\n');
    if (end === -1) return null;
    const head = held.subarray(0, end).toString('utf8');
    const length = Number(/\r\ncontent-length:\s*(\d+)/i.exec(head)?.[1] ?? 'NaN');
    if (!Number.isFinite(length) || held.length < end + 4 + length) return null;
    const answer = {
      status: Number(/^HTTP\/1\.1 (\d{3})/.exec(head)?.[1] ?? 0),
      body: held.subarray(end + 4, end + 4 + length).toString('utf8')
    };
    held = held.subarray(end + 4 + length);
    return answer;
  };
  return {
    async send(target, waitMs) {
      const timestamp = String(Date.now());
      const nonce = randomBytes(12).toString('hex');
      const signature = signAsPhone(phone.signPrivate, {
        method: 'GET',
        target,
        bodySha256: createHash('sha256').update(Buffer.alloc(0)).digest('hex'),
        timestamp,
        nonce,
        binding: phone.binding
      });
      tls.write(
        [
          `GET ${target} HTTP/1.1`,
          `Host: ${HOST}`,
          `${POCKET_HEADERS.phone}: ${phone.fields.id}`,
          `${POCKET_HEADERS.timestamp}: ${timestamp}`,
          `${POCKET_HEADERS.nonce}: ${nonce}`,
          `${POCKET_HEADERS.signature}: ${signature}`,
          'Connection: keep-alive'
        ].join('\r\n') + '\r\n\r\n'
      );
      const deadline = Date.now() + waitMs;
      for (;;) {
        const answer = takeOne();
        if (answer !== null) return answer;
        if (closed || Date.now() > deadline) return null;
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, Math.max(1, deadline - Date.now()));
          wake = () => {
            clearTimeout(timer);
            resolve();
          };
        });
        wake = null;
      }
    },
    unread: () => held.length,
    handshakes: () => handshakes,
    close: () => {
      tls.destroy();
      raw.destroy();
      openSockets.delete(tls);
      openSockets.delete(raw);
    }
  };
}

/**
 * The two HKDF infos of each window kind, spelled HERE from the spec (Phase
 * 378, build/p378/SPEC.md D7) and never imported from `door-crypto.ts`: a
 * phone's window, and a link a Mac presents. A presentation sealed under one
 * kind's infos opens under the other's never, which IN11 drives both ways.
 */
const PHONE_INFOS = Object.freeze({ seal: 'tortie-pocket-pair-v1', challenge: 'tortie-pocket-challenge-v1' });
const SHARE_INFOS = Object.freeze({ seal: 'tortie-share-pair-v1', challenge: 'tortie-share-challenge-v1' });

/**
 * Seal AND SIGN a presentation the way a phone does (build/p330/SPEC.md
 * §4.7.2), spelled here from the wire format and never through the door's own
 * helper: the inner JSON with its keys sorted, sealed under a key derived from
 * the QR's one-shot secret, and the outer body signed over the window's
 * challenge by the presented Ed25519 key.
 */
function sealed(
  phone: Phone,
  secret: Buffer,
  options: {
    push?: Record<string, unknown>;
    signer?: KeyObject;
    ek?: string;
    extra?: Record<string, unknown>;
    dropSig?: boolean;
    /**
     * PHASE 378 (D7): the two HKDF infos, spelled here: a phone's window by
     * default, `SHARE_INFOS` for a Mac presenting a link.
     */
    infos?: { seal: string; challenge: string };
  } = {}
): Buffer {
  const inner: Record<string, unknown> = {
    ck: phone.fields.clientKey,
    ek: phone.fields.signingKey,
    label: phone.fields.label,
    xk: phone.fields.exchangeKey,
    ...(options.push ?? {})
  };
  const sortedInner = Object.fromEntries(Object.keys(inner).sort().map((k) => [k, inner[k]]));
  const infos = options.infos ?? PHONE_INFOS;
  const key = Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), infos.seal, 32));
  const ivBytes = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, ivBytes);
  const ctBytes = Buffer.concat([cipher.update(Buffer.from(JSON.stringify(sortedInner), 'utf8')), cipher.final()]);
  const iv = b64u(ivBytes);
  const ct = b64u(ctBytes);
  const tag = b64u(cipher.getAuthTag());
  const challenge = b64u(Buffer.from(hkdfSync('sha256', secret, Buffer.alloc(0), infos.challenge, 32)));
  const proof = `tortie-pocket-present-v1\n${challenge}\n${iv}\n${ct}\n${tag}`;
  const sig = b64u(signWith(null, Buffer.from(proof, 'utf8'), options.signer ?? phone.signPrivate));
  const outer: Record<string, unknown> = { ct, ek: options.ek ?? phone.fields.signingKey, iv, sig, tag, ...(options.extra ?? {}) };
  if (options.dropSig === true) delete outer['sig'];
  return Buffer.from(JSON.stringify(outer), 'utf8');
}

/** POST /pair, on a connection presenting `as` (or nothing). */
const presentAs = (body: Buffer, as: Phone | null = null, proxy?: Buffer): Promise<Answer> =>
  ask('POST', '/pair', { 'content-type': 'application/json' }, body, { as, ...(proxy !== undefined ? { proxy } : {}) });

const stateOf = (answer: Answer): string => {
  try {
    return (JSON.parse(answer.body || '{}') as { state?: string }).state ?? `none-${verdict(answer)}`;
  } catch {
    return `none-${verdict(answer)}`;
  }
};
const bodyOf = (answer: Answer): Record<string, unknown> => {
  try {
    return JSON.parse(answer.body || '{}') as Record<string, unknown>;
  } catch {
    return {};
  }
};

/** Wait, a turn at a time, until `ready` answers true. Throws after 5 s. */
async function until(ready: () => boolean): Promise<void> {
  const deadline = Date.now() + 5_000;
  while (!ready()) {
    if (Date.now() > deadline) throw new Error('a held request never reached the refresh');
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

/**
 * THE ANSWER BOUND, SHORTENED FOR THIS CLIENT ALONE (Phase 317). A write main
 * answers later than the bound is CUT, never answered 404, and the arm that
 * proves it waits the bound out; at the production 15 s it would be the slowest
 * thing in the battery. Every other arm answers in milliseconds. Production
 * passes no timings at all.
 */
const HOSTILE_ANSWER_MS = 3_000;
const doorSpawn = inProcessDoor({ timings: { answerMs: HOSTILE_ANSWER_MS } });
let doorStarted = false;
/**
 * THE ONE SERVED SET (Phase 333.12, build/p33312/SPEC.md §6.2): the SHIPPING
 * functions over a store that never recorded an allowed set, which is the
 * eleven launch routes. Main's two handlers ask it through `routeServed` and
 * every door start is handed it, so nothing here serves a route another way;
 * the PR arms move it, and an `update` hands the door process its copy.
 */
let served: readonly PocketRouteId[] = servedRoutesOf(allowedRoutesFor(null), pocketRouteIds());
const routeServed = (id: PocketRouteId): boolean => served.includes(id);

try {
  const doorIdentity: PocketIdentity = newIdentity().identity;
  let phones: PocketPhoneFields[] = [];
  /** Whether the composition says this Mac can send an alert (research 136, arms 17m to 17o). */
  let macSends = false;
  /** The pairing owner's clock, moved by the arms that need a window to expire. */
  let skew = 0;
  const clock = (): number => Date.now() + skew;
  let doorPin: string | null = null;
  let doorListening = true;
  /**
   * PHASE 378 (build/p378/SPEC.md §6.2, §8.4): the invites his press on Share
   * makes and the joins they make, held in THIS client's store as the host
   * holds them in its sealed one: each open invite with its secret and the
   * record its press replaced, and each join's observations. Empty, every arm
   * written before this phase reads exactly as it did (D4: no invite, no row).
   */
  let storedInvites: PocketStoredInvite[] = [];
  let storedJoins: PocketJoinRow[] = [];
  /** The invites' own clock, moved by the arms that need an invite or a re-serve to end (IN4, IN5). */
  let inviteSkew = 0;
  const fields = (): PocketExecutionFields => ({
    funnelProgram: '/p330/hostile/the-program-resolveTailscale-answered',
    tailnet: 'hostile.example',
    publicName: NAME,
    publicPort: PUBLIC_PORT,
    bindAtLaunch: false,
    routes: POCKET_ROUTES.map((r) => r.id),
    phones,
    pushAlerts: false,
    invites: storedInvites.map((i) => inviteFieldsOf(i))
  });
  /**
   * The door process's pins, spelled HERE from each phone's client key; since
   * Phase 382's third round each says files when this client's own reading of
   * its stored scope finds all five files routes.
   */
  const pinsOf = (list: readonly PocketPhoneFields[]) =>
    list.map((p) => {
      const routes = (p.scope?.routes ?? []) as readonly string[];
      return FILES_LINE_ROUTES.every((r) => routes.includes(r)) ? { phoneId: p.id, spkiSha256: pinHere(p.clientKey), files: true as const } : { phoneId: p.id, spkiSha256: pinHere(p.clientKey) };
    });
  const pairing = new PocketPairing({
    identity: () => doorIdentity,
    fieldsNow: fields,
    savePhones: (next) => {
      phones = [...next];
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      return true;
    },
    publicKeyPin: () => (doorListening ? doorPin : null),
    // THE SHIPPING ISSUER, over the door's own key, as the host wires it.
    issueCertificate: (clientKey) => {
      const material = tlsModule.pocketTlsMaterial();
      return material === null ? null : tlsModule.issueClientCertificate(material.key, clientKey, clock()).toString('base64url');
    },
    now: clock
  });
  /**
   * PHASE 378: THE SHIPPING INVITES, over this client's store, composed as the
   * host composes them (`ipc.ts`'s `PocketHost`): the same fields, identity,
   * pin and certificate issuer as the phone's window, and a store write that
   * hands the door process its pins as the host's does.
   */
  const invitesStore = (): PocketStore =>
    ({
      identity: undefined,
      phones,
      publicPort: PUBLIC_PORT,
      tailnetFacts: null,
      bindAtLaunch: false,
      enabled: true,
      pushAlerts: false,
      deadPushTokens: [],
      nameConfirmed: null,
      allowedRoutes: null,
      invites: storedInvites,
      joins: storedJoins
    }) as unknown as PocketStore;
  const invites = new PocketInvites({
    fields,
    identity: () => doorIdentity,
    store: invitesStore,
    writeStore: (next) => {
      phones = [...next.phones];
      storedInvites = [...(next.invites ?? [])];
      storedJoins = [...(next.joins ?? [])];
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      return true;
    },
    publicKeyPin: () => (doorListening ? doorPin : null),
    issueCertificate: (clientKey) => {
      const material = tlsModule.pocketTlsMaterial();
      return material === null ? null : tlsModule.issueClientCertificate(material.key, clientKey, clock()).toString('base64url');
    },
    now: () => Date.now() + inviteSkew
  });
  /** D12: `/pair` is alive while the phone's window, an open invite or a join's re-serve is. */
  const certlessOpen = (): boolean => pairing.windowOpen() || invites.alive().length > 0 || invites.reservesAlive();
  /**
   * Tell the door process what main's window says, as the host does. Since
   * Phase 378 the OR of the three, and, while an invite or a re-serve holds it
   * open, the door's own deadline beside it (D12), the latest of the three. A
   * door with no invite is told exactly what it was told before that phase.
   */
  const windowSync = (): void => {
    const linked = invites.alive().length > 0 || invites.reservesAlive();
    if (!linked) {
      bind.updatePocketDoor({ windowOpen: pairing.windowOpen() });
      return;
    }
    const deadlines = [pairing.windowDeadline(), ...invites.alive().map((i) => i.end), invites.deadline()].filter((d): d is number => typeof d === 'number');
    bind.updatePocketDoor(deadlines.length === 0 ? { windowOpen: certlessOpen() } : { windowOpen: certlessOpen(), windowUntil: Math.max(...deadlines) });
  };
  // A join opens its re-serve: the door process is told, as the host's `joined` tells it.
  invites.onJoined(() => windowSync());
  const verifier = new PocketRequestVerifier({ identity: () => doorIdentity, phones: () => phones });
  /**
   * PHASE 377 (build/p377/SPEC.md D8): does this route serve THIS device, as
   * the host asks it: the stored row read fresh, no row serving nothing, and
   * the SHIPPING `servedForDevice` over the door's one served set, so a phone
   * is served exactly what `routeServed` serves it.
   */
  const deviceRoutesOf = (phoneId: string): readonly PocketRouteId[] => {
    const row = phones.find((p) => p.id === phoneId);
    return row === undefined ? [] : servedForDevice(served, row.scope);
  };
  const deviceServes = (phoneId: string, id: PocketRouteId): boolean => deviceRoutesOf(phoneId).includes(id);
  /** The last reason main's verifier refused with, which is the word main logs. */
  let lastVerify = 'none';

  // -------------------------------------------------------------------------
  // THE FACTS, written here; the ROUTES and the TURNS READER are shipping code.
  // -------------------------------------------------------------------------

  const T0 = Date.now() - 3_600_000;
  const aSession = (id: string, name: string, status: SessionStatus, extra: Partial<Session> = {}): Session =>
    ({ id, name, tmuxName: name, projectPath: '/p313/project', cwd: '/p313/project', agent: 'claude', status, createdAt: T0, ...extra }) as Session;
  const aTurn = (sessionId: string, index: number, askText: string, answerText: string | null, closed = true): StoredTurn => ({
    sessionId,
    index,
    askText,
    askAt: new Date(T0 + index * 1_000).toISOString(),
    answerText,
    answerAt: answerText === null ? null : new Date(T0 + index * 1_000 + 500).toISOString(),
    queued: 0,
    closed,
    interrupted: false,
    notice: null,
    stopReason: null,
    durationMs: null,
    paths: [],
    pathSource: 'text-only',
    gitVerdict: null,
    gitCheckedAt: null
  });
  const LONG_WORD = `p313${'w'.repeat(4_000 - 4)}`;
  const LONGER_WORD = `${LONG_WORD}x`;
  const TALK_TURNS: StoredTurn[] = [
    ...Array.from({ length: 10 }, (_, i) => aTurn('ses_talk', i, `ask ${String(i)}`, i === 6 ? null : `answer ${String(i)}`)),
    aTurn('ses_talk', 10, LONG_WORD, null, false),
    aTurn('ses_talk', 11, LONGER_WORD, 'the last answer')
  ];
  const turnsOf = new Map<string, StoredTurn[]>([['ses_talk', TALK_TURNS]]);
  const fakeStore = {
    listTurns(sessionId: string, limit?: number): StoredTurn[] {
      const all = turnsOf.get(sessionId) ?? [];
      return limit === undefined ? [...all] : all.slice(Math.max(0, all.length - limit));
    },
    listTurnsBetween(sessionId: string, from: number, to: number, limit?: number): StoredTurn[] {
      const range = (turnsOf.get(sessionId) ?? []).filter((t) => t.index >= from && t.index <= to);
      return limit === undefined ? range : range.slice(Math.max(0, range.length - limit));
    }
  };
  let listed: Session[] = [
    aSession('ses_1', 'fix-login', 'needs_input'),
    aSession('ses_talk', 'talk', 'idle'),
    aSession('ses_idle', 'quiet', 'idle'),
    aSession('ses_remote', 'far-away', 'running', { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] }),
    aSession('ses_doomed', 'doomed', 'idle')
  ];
  const events: string[] = [];
  let removeDuringRefresh: string | null = null;
  let holdRefresh: Promise<void> | null = null;
  const pairedAsked: { id: string; answer: boolean }[] = [];
  /** Every request main's handler was handed, so an arm can say main was never asked (§8.2). */
  let mainRequests = 0;
  /** What the sessions composer answered last: null is a refusal, the answer otherwise. */
  let lastSessions: unknown = 'not-asked';
  /** A phone to take out of the store AFTER the sessions answer is composed and before it leaves. */
  let removeAfterSessions: string | null = null;

  /**
   * PHASE 337: THE SCREEN'S WATCHER, A FAKE whose answers the arms choose. It
   * records every poll main hands it (the session and the `since`), and holds a
   * poll as the arm says: until `closing()` holds (the stop arm), until the arm
   * releases it (the Remove arm), or past the door's answer bound (the bound
   * arm). Its answer carries one field the contract does not, which the
   * shipping route must strip (`screenOf`).
   */
  const SCREEN_REV = 'abcdef012345';
  type ScreenHold =
    | { kind: 'none' }
    | { kind: 'until-closing'; seen: boolean }
    | { kind: 'release'; promise: Promise<void> }
    | { kind: 'past-bound'; ms: number };
  let screenHold: ScreenHold = { kind: 'none' };
  const screenAsks: { sessionId: string; since: string | null }[] = [];
  const nap = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
  const screenAnswerOf = (sessionId: string, since: string | null): PocketScreenAnswer =>
    since === SCREEN_REV
      ? { sessionId, revision: SCREEN_REV, at: Date.now(), unchanged: true, screen: null, why: null, sentence: null }
      : {
          sessionId,
          revision: SCREEN_REV,
          at: Date.now(),
          unchanged: false,
          screen: {
            cols: 4,
            rows: 1,
            cursor: { x: 0, y: 0, visible: true },
            alternate: false,
            ground: '#131417',
            ink: '#d8dbe2',
            caret: '#e8eaed',
            styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
            lines: [[{ text: 'p337', style: 0, cells: 4 }]],
            turn: '0123456789abcdef-1',
            asking: false,
            dialog: null,
            typable: true,
            // PHASE 337.1 (build/p3371/SPEC.md D3): required, null together.
            depth: 3_000,
            space: 'abcdef012345'
          },
          why: null,
          sentence: null
        };
  const screenFake = async (session: Session, since: string | null, closing: () => boolean): Promise<PocketScreenAnswer> => {
    screenAsks.push({ sessionId: session.id, since });
    const hold = screenHold;
    if (hold.kind === 'until-closing') {
      const deadline = Date.now() + 8_000;
      while (!closing() && Date.now() < deadline) await nap(10);
      hold.seen = closing();
    } else if (hold.kind === 'release') {
      await hold.promise;
    } else if (hold.kind === 'past-bound') {
      await nap(hold.ms);
    }
    return { ...screenAnswerOf(session.id, since), styledBytes: 'never on the wire' } as PocketScreenAnswer;
  };

  /**
   * PHASE 337.1: THE PAGE READER (build/p3371/SPEC.md §6.2). By default A
   * RECORDING FAKE whose answers the arms choose: it records every ask main
   * hands it, answers the honest page for the ask (numbered lines, one style,
   * and one field the contract does not name, which the shipping `scrollbackOf`
   * must strip), or the one answer an arm planted, and holds as the arm says.
   * The arms that need the SHIPPING reader set `pageReader` to
   * `createScreenScrollback` over a scripted core, and put it back.
   */
  const PAGE_SPACE = 'abcdef012345';
  type PageReader = (session: Session, ask: PocketScrollbackAsk, closing: () => boolean) => Promise<PocketScrollbackAnswer>;
  const pageAsks: { sessionId: string; ask: PocketScrollbackAsk }[] = [];
  let pagePlanted: PocketScrollbackAnswer | null = null;
  let pageHold: ScreenHold = { kind: 'none' };
  let pageReader: PageReader | null = null;
  const numbered = (index: number): string => `L${String(index + 1).padStart(6, '0')}`;
  const honestPage = (sessionId: string, ask: PocketScrollbackAsk): PocketScrollbackAnswer => ({
    sessionId,
    at: Date.now(),
    from: ask.from,
    depth: ask.depth,
    wrap: ask.wrap,
    space: PAGE_SPACE,
    styles: [{ fg: '#d8dbe2', bg: null, bold: false, dim: false, italic: false, underline: false, strike: false }],
    rows: Array.from({ length: ask.count }, (_, i) => [{ text: numbered(ask.from + i), style: 0, cells: Math.min(7, ask.wrap) }]),
    why: null,
    sentence: null
  });
  const pageFake: PageReader = async (session, ask, closing) => {
    pageAsks.push({ sessionId: session.id, ask });
    const hold = pageHold;
    if (hold.kind === 'until-closing') {
      const deadline = Date.now() + 8_000;
      while (!closing() && Date.now() < deadline) await nap(10);
      hold.seen = closing();
    } else if (hold.kind === 'release') {
      await hold.promise;
    }
    const planted = pagePlanted;
    pagePlanted = null;
    return { ...(planted ?? honestPage(session.id, ask)), styledBytes: 'never on the wire' } as PocketScrollbackAnswer;
  };

  const facts: PocketFacts = {
    sessions: () => listed,
    projects: () => [],
    blockedSince: () => new Map([['ses_1', T0 + 60_000]]),
    wakes: () => [],
    activity: () => undefined,
    statusWord: (session) => {
      const word = statusVisual(session.status, session);
      return { dot: word.dot, label: word.label };
    },
    agentLabel: (agent) => agent,
    machineLabel: (session) => session.machine?.label ?? null,
    emptyLine: 'Nothing needs you',
    refresh: async (sessionId) => {
      events.push(`refresh:${sessionId}`);
      await Promise.resolve();
      if (holdRefresh !== null) await holdRefresh;
      if (removeDuringRefresh === sessionId) listed = listed.filter((s) => s.id !== sessionId);
      return null;
    },
    catchUp: async (sessionId) => {
      events.push(`catchUp:${sessionId}`);
      return null;
    },
    lastTurn: async (sessionId) => {
      events.push(`lastTurn:${sessionId}`);
      const last = fakeStore.listTurns(sessionId, 1)[0];
      return { answerText: last?.answerText ?? null, turnCount: (turnsOf.get(sessionId) ?? []).length };
    },
    turns: async (sessionId, range) => {
      events.push(`turns:${sessionId}`);
      const status = listed.find((s) => s.id === sessionId)?.status ?? 'idle';
      return readPocketTurns(fakeStore, sessionId, range, status);
    },
    handoff: () => null,
    screen: (session, since, closing) => screenFake(session, since, closing),
    scrollback: (session, ask, closing) => (pageReader ?? pageFake)(session, ask, closing)
  };
  /**
   * PHASE 377 (D9): the six reads through the SHIPPING `createDeviceRoutes`,
   * handed the verified id last, as the host composes them: a phone reaches
   * the one `createPocketRoutes(facts)` it reached before, a scoped device the
   * same composers over its scope, and an id no longer stored nothing.
   */
  /**
   * PHASE 381 (build/p381/SPEC.md §8.4, D4, D17): HIS PHONE, SHOWN THE
   * PROJECTS ITS MAC JOINED. The SHIPPING `createPhoneShares` over this
   * client's facts and the recording writes below (reached when called, so a
   * phone's writes land on them as they did), its resolver a RECORDING RELAY
   * TARGET the JH arms plant (`jhTargets`), so every relay is counted at its
   * client and nothing leaves this process. The joined rows are planted beside
   * the shipping facts' own (`jhRows`, `jhProjects`) in the shape
   * src/main/sharing/sessions.ts's `joinRowsOf` writes, because the shipping
   * list of a join is driven by the p381 vitest and the probe. All three are
   * empty outside the JH arms, so every other arm reads the door it read before.
   */
  const jhTargets = new Map<string, PhoneShareTarget>();
  const jhRows: Session[] = [];
  const jhProjects: ReturnType<PocketFacts['projects']>[number][] = [];
  const phoneShares = createPhoneShares({
    facts,
    writes: {
      end: (input) => recordingWrites.end(input),
      choose: (input, still) => recordingWrites.choose(input, still),
      say: (input, still) => recordingWrites.say(input, still),
      keys: (input, still) => recordingWrites.keys(input, still),
      start: (input, still) => recordingWrites.start(input, still),
      remove: (input) => recordingWrites.remove(input),
      paste: (input, still) => recordingWrites.paste(input, still),
      rename: (input) => recordingWrites.rename(input)
    },
    target: (sessionId) => jhTargets.get(sessionId) ?? null
  });
  const phoneSharedFacts: PocketFacts = {
    ...phoneShares.facts,
    sessions: () => [...phoneShares.facts.sessions(), ...jhRows],
    projects: () => [...phoneShares.facts.projects(), ...jhProjects]
  };
  const routes = createDeviceRoutes({
    facts,
    // PHASE 381 (D17): a phone that asks for the joins reads them, as the host hands them.
    phoneShared: { facts: phoneSharedFacts, levelOf: phoneShares.levelOf },
    device: (phoneId) => phones.find((p) => p.id === phoneId) ?? null,
    served: (phoneId) => deviceRoutesOf(phoneId)
  });

  // PHASE 317: THE ONE WRITE PATH, SHIPPING, over a RECORDING FAKE of the
  // writes main is handed. Every write arm is asserted on its reason or
  // outcome AND on this recorder's count, so an act the door let through is
  // counted even when its answer was refused.
  const acts: { sessionId: string; batch: boolean }[] = [];
  let holdAct: Promise<void> | null = null;
  let actsReached = 0;
  /**
   * PHASE 318. Every press and message the write path handed the fake, and
   * what the `still` it was handed answered when the fake asked it, AFTER any
   * hold: the reply's verbs ask it in their final check, after their reads.
   */
  const replies: { verb: 'choose' | 'say'; sessionId: string; input: PocketChooseInput | PocketSayInput; still: boolean }[] = [];
  const replyAnswer = async (
    verb: 'choose' | 'say',
    input: PocketChooseInput | PocketSayInput,
    still: () => boolean
  ): Promise<PocketReplyOutcome> => {
    actsReached += 1;
    if (holdAct !== null) await holdAct;
    const allowed = still();
    replies.push({ verb, sessionId: input.sessionId, input, still: allowed });
    return allowed ? { outcome: 'done' } : { outcome: 'refused', reason: 'stopped', sentence: POCKET_WRITE_SENTENCES.stopped };
  };
  /**
   * PHASE 337. Every keys write the write path handed the fake, and what the
   * `still` it was handed answered AFTER any hold, as the keys verb asks it in
   * its final check. `keysAnswer` lets one arm make the next write a refusal.
   */
  const keyed: { sessionId: string; input: PocketKeysInput; still: boolean }[] = [];
  let keysAnswer: PocketReplyOutcome | null = null;
  /**
   * PHASE 346. Every start the write path handed the fake, the input exactly as
   * it was handed (so a third key it carried would be seen), and what the
   * `still` it was handed answered AFTER any hold, as the phone's start asks it
   * last before the create.
   */
  const starts: { input: PocketStartInput; still: boolean }[] = [];
  let startsReached = 0;
  let startMade = 0;
  /**
   * The write path's own clock (Phase 346, NSH5): the rate and the ledger read
   * it; signatures do not, so moving it moves the start's window and nothing
   * a phone signs.
   */
  let writeSkew = 0;
  /**
   * PHASE 348 (build/p348/SPEC.md §7.2): THE SHIPPING REMOVE, over a fake core
   * that records what the Mac's own verb would do. `removed` is every session
   * id `removeSession` was handed and `broadcasts` how many times the windows
   * were told: a refusal changes no row, so both stay where they were.
   */
  const { createPocketWrites: createShippingWrites } = await import('../../src/main/sessions/pocket-writes.js');
  const removeRows: Session[] = [
    aSession('ses_rm_ended', 'ended-here', 'exited'),
    aSession('ses_rm_ended2', 'ended-again', 'restorable'),
    aSession('ses_rm_far_ended', 'far-ended', 'exited', { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] }),
    aSession('ses_rm_far_live', 'far-live', 'running', { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] }),
    aSession('ses_rm_live', 'live-here', 'running'),
    aSession('ses_rm_unknown', 'unseen', 'unknown'),
    aSession('ses_w_rm', 'end-and-remove', 'idle')
  ];
  const removeRecords = new Map<string, { status: SessionStatus; machineId?: string }>([
    ['ses_rm_ended', { status: 'exited' }],
    ['ses_rm_ended2', { status: 'restorable' }],
    ['ses_rm_far_ended', { status: 'exited', machineId: 'm1' }],
    ['ses_rm_far_live', { status: 'running', machineId: 'm1' }],
    ['ses_rm_live', { status: 'running' }],
    ['ses_rm_unknown', { status: 'unknown' }],
    ['ses_rm_gone', { status: 'discarded' }],
    ['ses_w_rm', { status: 'idle' }]
  ]);
  const removed: string[] = [];
  let broadcasts = 0;
  const removeCore = {
    listSessions: (): readonly Session[] => removeRows,
    manifest: { getSession: (id: string) => removeRecords.get(id) },
    killSession: async (): Promise<void> => {
      throw new Error('the phone’s Remove never ends a session');
    },
    removeSession: (id: string): void => {
      removed.push(id);
      const row = removeRows.findIndex((s) => s.id === id);
      if (row !== -1) removeRows.splice(row, 1);
      removeRecords.set(id, { status: 'discarded' });
    },
    broadcastSessions: (): void => {
      broadcasts += 1;
    }
  };
  const unused = async (): Promise<PocketReplyOutcome> => ({ outcome: 'failed', sentence: 'unused' });
  const shippingRemove = createShippingWrites({
    core: () => removeCore,
    machineKnown: () => true,
    reply: { choose: unused, say: unused },
    keys: { keys: unused },
    start: { start: async (): Promise<PocketStartOutcome> => ({ outcome: 'failed', sentence: 'unused', session: null }) as PocketStartOutcome },
    paste: { paste: async (): Promise<PocketPasteOutcome> => ({ outcome: 'failed', sentence: 'unused' }) }
  } as Parameters<typeof createShippingWrites>[0]);
  let removesReached = 0;
  /**
   * PHASE 348: THE SHIPPING PASTE VERB, over a fake core, a fake watcher whose
   * reading the arms choose, and a RECORDING tmux runner. `typed` counts the
   * paste lists run (a paste list is the one thing that types), `loads` and
   * `drops` the buffers loaded and deleted, and `stdin` keeps the bytes each
   * load carried, so a refusal is graded on zero bytes typed and on no word
   * left in the private server.
   */
  const { createScreenPaste } = await import('../../src/main/screen/paste.js');
  const { createScreenLastActs } = await import('../../src/main/screen/keys.js');
  const { createQuestionIds } = await import('../../src/main/reply/question-id.js');
  // PHASE 380 (EV4): the SHIPPING reply verbs, for the every-agent arms' sessions.
  const { createReplyVerbs } = await import('../../src/main/reply/writer.js');
  const { PASTE_CHARACTER, PASTE_TOO_LONG, PASTE_THIS_MAC_ONLY } = await import('../../src/shared/screen-copy.js');
  const pasteRows: Session[] = [
    aSession('ses_p1', 'paste-here', 'idle'),
    aSession('ses_p_far', 'paste-far', 'idle', { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] }),
    aSession('ses_p_ask', 'paste-asked', 'needs_input'),
    aSession('ses_w_kp', 'keys-and-paste', 'idle')
  ];
  const pasteTurns = createQuestionIds('0123456789abcdef');
  const tmuxRun: { args: readonly string[]; stdin: Buffer | null }[] = [];
  let pasteClock = 1_000_000;
  let holdRead: Promise<void> | null = null;
  let readsReached = 0;
  let notedInput = 0;
  const pasteCore = {
    listSessions: (): readonly Session[] => pasteRows,
    tmuxIdOf: (id: string): string | null => (pasteRows.some((s) => s.id === id) ? `$${String(1 + pasteRows.findIndex((s) => s.id === id))}` : null),
    manifest: { getSession: (id: string) => (pasteRows.some((s) => s.id === id) ? { status: 'idle' as SessionStatus } : undefined) },
    control: { connected: false, sendCommand: async (): Promise<string[]> => [] },
    activity: { noteUserInput: (): void => undefined }
  };
  /** The fresh reading the verb is handed: one 80 by 3 screen at a prompt, its pane %7. */
  const pasteReading = (): unknown => ({
    styled: '$ \n\n',
    display: { paneId: '%7', cols: 80, rows: 3, cursorX: 2, cursorY: 0, cursorVisible: true, alternate: false, history: 0 },
    displayLine: '%7 80 3 2 0 1 0 0',
    steady: true
  });
  const shippingPaste = createScreenPaste({
    core: () => pasteCore,
    turns: pasteTurns,
    watch: {
      readFresh: async () => {
        readsReached += 1;
        if (holdRead !== null) await holdRead;
        return pasteReading();
      },
      nudge: () => undefined
    },
    noteUserInput: () => {
      notedInput += 1;
    },
    lastActs: createScreenLastActs(),
    run: async (args: readonly string[], options?: { stdin?: Buffer }): Promise<string> => {
      tmuxRun.push({ args: [...args], stdin: options?.stdin ?? null });
      return '';
    },
    now: () => pasteClock,
    sleep: async (ms: number): Promise<void> => {
      pasteClock += ms;
    }
  } as Parameters<typeof createScreenPaste>[0]);
  /**
   * PHASE 349 (build/p349/SPEC.md §7.2): THE SHIPPING RENAME, over a fake core
   * that records what the Mac's own verb would do. `renamed` is every
   * `renameSession` the verb asked, with the name it was handed, and a row's
   * name moves only there: a refusal renames nothing, so both stay where they
   * were. Every name a phone types here is kept in `typedNames`, so RNH12 can
   * read the log for each.
   */
  const farMachine = { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] };
  const renameRows: Session[] = [
    aSession('ses_rn_live', 'live-here', 'running'),
    aSession('ses_rn_ended', 'ended-here', 'exited'),
    aSession('ses_rn_far_live', 'far-live', 'idle', farMachine),
    // An ended session on another machine, of each kind (D3): one ended in
    // this run (its machine's gone map) and one ended before (a record only).
    aSession('ses_rn_far_gone', 'far-ended-now', 'exited', farMachine),
    aSession('ses_rn_far_record', 'far-ended-before', 'restorable', farMachine),
    aSession('ses_rn_unknown', 'unseen', 'unknown'),
    aSession('ses_rn_removed', 'removed-soon', 'exited'),
    aSession('ses_rn_names', 'refused-names', 'idle'),
    aSession('ses_w_rn', 'end-and-rename', 'idle'),
    aSession('ses_w_kn', 'keys-and-rename', 'idle')
  ];
  const renamed: { sessionId: string; name: string }[] = [];
  const typedNames: string[] = [];
  const renameCore = {
    listSessions: (): readonly Session[] => renameRows,
    manifest: { getSession: (): undefined => undefined },
    killSession: async (): Promise<void> => {
      throw new Error('the phone’s rename never ends a session');
    },
    removeSession: (): void => {
      throw new Error('the phone’s rename never removes a session');
    },
    broadcastSessions: (): void => undefined,
    renameSession: async (input: { sessionId: string; name: string }): Promise<Session> => {
      renamed.push({ sessionId: input.sessionId, name: input.name });
      const row = renameRows.find((s) => s.id === input.sessionId);
      if (row === undefined) throw new Error('no such session');
      row.name = input.name;
      return row;
    }
  };
  const shippingRename = createShippingWrites({
    core: () => renameCore,
    machineKnown: () => true,
    reply: { choose: unused, say: unused },
    keys: { keys: unused },
    start: { start: async (): Promise<PocketStartOutcome> => ({ outcome: 'failed', sentence: 'unused', session: null }) as PocketStartOutcome },
    paste: { paste: async (): Promise<PocketPasteOutcome> => ({ outcome: 'failed', sentence: 'unused' }) }
  } as Parameters<typeof createShippingWrites>[0]);
  let renamesReached = 0;
  /** What the recording runner saw: paste lists run, buffers loaded and deleted, the bytes each load carried. */
  const tmuxNow = (): { typed: number; loads: number; drops: number; stdin: string[] } => ({
    typed: tmuxRun.filter((r) => r.args.includes('paste-buffer')).length,
    loads: tmuxRun.filter((r) => r.args[0] === 'load-buffer').length,
    drops: tmuxRun.filter((r) => r.args[0] === 'delete-buffer').length,
    stdin: tmuxRun.filter((r) => r.args[0] === 'load-buffer').map((r) => r.stdin?.toString('utf8') ?? '')
  });
  /**
   * PHASE 350 (build/p350/SPEC.md §7.3): THE SHIPPING KEYS VERB, for the page
   * arm that needs it (PK4), over a fake core, a fake watcher reading one
   * full-screen view and a RECORDING control client, so a refusal is graded
   * on zero lines typed and no grace stamped. Only the `ses_pkv_` sessions
   * reach it; every other keys write still reaches the recorder below.
   */
  const { createScreenKeys } = await import('../../src/main/screen/keys.js');
  const { composeScreen } = await import('../../src/main/screen/compose.js');
  const { SCREEN_QUESTION_MOVED } = await import('../../src/shared/screen-copy.js');
  const pageRows: Session[] = [
    aSession('ses_pkv_ask', 'page-asked', 'needs_input'),
    // The fix round (PK6): a session whose full-screen program has left it.
    aSession('ses_pkv_left', 'page-left', 'idle')
  ];
  const pageTurns = createQuestionIds('fedcba9876543210');
  /** Every control-client line the shipping verb wrote, and every session it stamped the grace for. */
  const pageLines: string[] = [];
  const pageGraced: string[] = [];
  let pageClock = 3_000_000;
  /** A full-screen program's view: 80 by 3 on pane %8, the alternate screen; or, since the fix round, the shell it left behind. */
  const pageReading = (alternate = true): unknown => ({
    styled: alternate ? 'pager line 0001\npager line 0002\npager line 0003' : 'p350 %\n\n',
    display: { paneId: '%8', cols: 80, rows: 3, cursorX: 0, cursorY: 0, cursorVisible: true, alternate, history: 0 },
    displayLine: `%8\t80\t3\t0\t0\t1\t${alternate ? '1' : '0'}\t0`,
    steady: true
  });
  const pageCore = {
    listSessions: (): readonly Session[] => pageRows,
    tmuxIdOf: (id: string): string | null => (pageRows.some((s) => s.id === id) ? '$9' : null),
    manifest: { getSession: (id: string) => (pageRows.some((s) => s.id === id) ? { status: 'needs_input' as SessionStatus } : undefined) },
    control: {
      connected: true,
      sendCommand: async (line: string): Promise<string[]> => {
        pageLines.push(line);
        return [];
      }
    },
    activity: { noteUserInput: (): void => undefined }
  };
  const shippingKeys = createScreenKeys({
    core: () => pageCore as unknown as ScreenCore,
    turns: pageTurns,
    watch: { readFresh: async (row: Session) => pageReading(row.id !== 'ses_pkv_left') as never, nudge: () => undefined },
    noteUserInput: () => undefined,
    noteRepaint: (id: string) => {
      pageGraced.push(id);
    },
    run: async (): Promise<string> => {
      throw new Error('the page arm types over the control client, never a spawn');
    },
    lastActs: createScreenLastActs(),
    now: () => pageClock,
    sleep: async (ms: number): Promise<void> => {
      pageClock += ms;
    }
  });
  /** The page arm's picture as the phone holds it: the turn now and the shipping composer's dialog. */
  const pagePicture = (sessionId: string, status: SessionStatus): { turn: string; dialog: string | null } => {
    const turn = pageTurns.current(sessionId).id;
    const composed = composeScreen(pageReading() as never, { turn, status, typable: true });
    return { turn, dialog: composed === 'large' ? null : composed.screen.dialog };
  };
  /**
   * PHASE 377: every session id the write path handed the fake, by verb, in
   * order, so an SD arm can say the verb was handed the real id or the id
   * nobody has (D10) and never the real id of a session outside the scope.
   */
  const handed: { verb: string; sessionId: string }[] = [];
  /**
   * The id nobody has (D10), answered as the shipping verbs answer an id no
   * session has, at once, before any hold and before anything is counted as
   * reached: no verb acts on it. The shipping paste answers it itself.
   */
  const NOBODY = { outcome: 'refused', reason: 'gone', sentence: SESSION_NOT_FOUND } as const;
  /**
   * PHASE 380 (build/p380/SPEC.md §8.3, EV4): while the EV arms run, a press
   * and a message on a `ses_ev_` session go to the SHIPPING reply verbs
   * (`createReplyVerbs`) over a core of this client's and a tmux runner that
   * records every argv (`evRunner`) and answers nothing; null otherwise.
   */
  let evReply: Pick<PocketWrites, 'choose' | 'say'> | null = null;
  const evRunner: string[][] = [];
  const evTurns = createQuestionIds('fedcba9876543210');
  const recordingWrites: PocketWrites = {
    end: async (input): Promise<PocketEndOutcome> => {
      handed.push({ verb: 'end', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return NOBODY;
      acts.push(input);
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      return { outcome: 'done' };
    },
    choose: (input, still) => {
      handed.push({ verb: 'choose', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return Promise.resolve(NOBODY);
      // PHASE 380 (EV4): an every-agent arm's session reaches the SHIPPING verb.
      if (evReply !== null && input.sessionId.startsWith('ses_ev_')) return evReply.choose(input, still);
      return replyAnswer('choose', input, still);
    },
    say: (input, still) => {
      handed.push({ verb: 'say', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return Promise.resolve(NOBODY);
      if (evReply !== null && input.sessionId.startsWith('ses_ev_')) return evReply.say(input, still);
      return replyAnswer('say', input, still);
    },
    keys: async (input, still): Promise<PocketReplyOutcome> => {
      handed.push({ verb: 'keys', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return NOBODY;
      // PHASE 350 (PK4): the page arm's sessions reach the SHIPPING keys verb.
      if (input.sessionId.startsWith('ses_pkv_')) return shippingKeys.keys(input, still);
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      const allowed = still();
      keyed.push({ sessionId: input.sessionId, input, still: allowed });
      if (!allowed) return { outcome: 'refused', reason: 'stopped', sentence: POCKET_WRITE_SENTENCES.stopped };
      const told = keysAnswer;
      keysAnswer = null;
      return told ?? { outcome: 'done' };
    },
    start: async (input, still): Promise<PocketStartOutcome> => {
      handed.push({ verb: 'start', sessionId: '' });
      startsReached += 1;
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      const allowed = still();
      starts.push({ input, still: allowed });
      if (!allowed) return { outcome: 'refused', reason: 'stopped', sentence: POCKET_WRITE_SENTENCES.stopped };
      startMade += 1;
      return { outcome: 'done', session: { id: `ses_started_${String(startMade)}`, name: `${input.agent}-${String(startMade)}` } };
    },
    // PHASE 348: the SHIPPING Remove and paste verbs, behind the same hold.
    remove: async (input): Promise<PocketRemoveOutcome> => {
      handed.push({ verb: 'remove', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return shippingRemove.remove(input);
      removesReached += 1;
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      return shippingRemove.remove(input);
    },
    paste: async (input: PocketPasteInput, still): Promise<PocketPasteOutcome> => {
      handed.push({ verb: 'paste', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return shippingPaste.paste(input, still);
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      return shippingPaste.paste(input, still);
    },
    // PHASE 349: the SHIPPING rename, behind the same hold.
    rename: async (input): Promise<PocketRenameOutcome> => {
      handed.push({ verb: 'rename', sessionId: input.sessionId });
      if (input.sessionId === POCKET_NO_SESSION) return shippingRename.rename(input);
      renamesReached += 1;
      actsReached += 1;
      if (holdAct !== null) await holdAct;
      return shippingRename.rename(input);
    }
  };
  /**
   * PHASE 377 (D11), as the host's `writeDevice`: an id no longer stored has
   * no writes; a phone the SHIPPING `phoneWriteDevice` over the recording
   * fake; a scoped device the SHIPPING `scopedPocketWrites` over the same
   * fake, seeing a session only while the host's list, read fresh, holds it
   * inside the scope, and served what its level serves now.
   */
  const writeDeviceOf = (phoneId: string): PocketWriteDevice => {
    const row = phones.find((p) => p.id === phoneId);
    if (row === undefined) return NO_WRITE_DEVICE;
    const scope = row.scope;
    // PHASE 381 (D17): a PHONE's writes relay a joined session's, as the host picks them; a held device keeps the recording fake.
    if (scope === undefined) return phoneWriteDevice(phoneShares.writes);
    const sees = (sessionId: string): boolean => facts.sessions().some((s) => s.id === sessionId && sessionInScope(s, scope));
    return { writes: scopedPocketWrites(recordingWrites, sees), sees, serves: (id) => deviceServes(phoneId, id) };
  };
  const writeHandler = createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: (id) => phones.some((p) => p.id === id),
    routeServed,
    // PHASE 377 (D11): the device's own writes, as the host picks them.
    device: (phoneId) => writeDeviceOf(phoneId),
    // PHASE 346 (NSH5): the write path's clock, moved by one arm alone.
    now: () => Date.now() + writeSkew
  });
  /**
   * Arms that need the door to BEGIN TO STOP while a write's answer is in
   * composition set this: the stop starts after the write path answered and
   * before `bind.ts` posts, and is not awaited here, because the stop joins
   * this very job (SPEC §5.3.4). Arms that need the phone REMOVED after the
   * signature and before the write path set the other.
   */
  let stopAfterWrite: Promise<unknown> | null | 'arm' = null;
  /** PHASE 349 (RNH11): the door begins to stop after the signature held and before the write path's last check. */
  let stopBeforeWrite: Promise<unknown> | null | 'arm' = null;
  let removeBeforeWrite: string | null = null;
  /**
   * PHASE 333.12 (PR5, PR6): a route taken out of `served` AFTER main's first
   * ask, before the write path's last check, or after a read is composed and
   * before refusal 7 asks again.
   */
  let unserveBeforeWrite: PocketRouteId | null = null;
  let unserveAfterBlocked = false;
  /** PHASE 377 (SD3): every write main's handler handed the write path, so a refusal before it is told apart. */
  let writePathCalls = 0;
  let blockedComposed = 0;

  // THE HOST'S OWN COMPOSITION (`ipc.ts`), spelled here because the host
  // needs a sealed store to be built; every owner it composes is shipping code.
  const handle = createPocketHandler({
    // THE QUIT FLAG ALONE, as the host hands it. A door that is stopping is
    // known only to the admission of its generation, which is what 14c proves.
    shuttingDown: () => false,
    // PHASE 333.12: the one served set, as the host hands its own.
    routeServed,
    // PHASE 377 (D8): and per device, as the host asks it.
    deviceServes,
    // PHASE 378 (D12): the phone's window, an open invite or a join's re-serve.
    pairingWindowOpen: () => certlessOpen(),
    // RESEARCH 136 (Phase 316.5): the host adds `alerts: true` to a pending
    // answer when the Mac can send. Here the arm decides it, as the host's
    // `alertsCanSend()` would, and the answer goes out through the SHIPPING
    // `pairBody` behind the real door.
    present: (presentation) => {
      const answer = pairing.present(presentation);
      // PHASE 378 (D10): the phone's window is asked first and its answer
      // stands; only a presentation it refused is handed to the invites.
      if (answer.state === 'refused') {
        const joined = invites.present(presentation);
        // THE FIX ROUND (lens 1), as the host answers it: outside the phone's
        // own window a refusal is `/pair` with no window, the parent's 404.
        return joined.state === 'refused' && !pairing.windowOpen() ? null : joined;
      }
      return answer.state === 'pending' && macSends ? { state: 'pending', alerts: true } : answer;
    },
    verify: (input) => {
      const v = verifier.verify(input);
      lastVerify = v.ok ? 'ok' : v.reason;
      return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
    },
    stillPaired: (id) => {
      const answer = phones.some((p) => p.id === id);
      pairedAsked.push({ id, answer });
      return answer;
    },
    // PHASE 377 (D9): the verified id, handed LAST to every read.
    answer: async (route: PocketRoute, query, closing, phoneId) => {
      switch (route.id) {
        case 'blocked': {
          // PHASE 381 (D17): the query too, the id still last.
          const composed = routes.blocked(query, phoneId);
          blockedComposed += 1;
          // PHASE 333.12 (PR6): withdrawn after the answer is composed.
          if (unserveAfterBlocked) {
            unserveAfterBlocked = false;
            served = served.filter((r) => r !== 'blocked');
          }
          return composed;
        }
        case 'session': {
          const id = query.get('id');
          return id === null ? null : await routes.session(id, phoneId);
        }
        case 'turns': {
          const id = query.get('id');
          return id === null ? null : await routes.turns(id, { limit: query.get('limit'), from: query.get('from'), to: query.get('to') }, phoneId);
        }
        case 'sessions': {
          // PHASE 316.7: the whole query goes to the shipping composer, as in
          // ipc.ts; an arm may take its phone out of the store after the answer
          // is composed, which is a Remove landing between verify and answer.
          lastSessions = routes.sessions(query, phoneId);
          if (removeAfterSessions !== null) {
            const gone = removeAfterSessions;
            removeAfterSessions = null;
            phones = phones.filter((p) => p.id !== gone);
          }
          return lastSessions;
        }
        case 'screen':
          // PHASE 337: the whole query and refusal 1's `closing` go to the
          // shipping composer, as in ipc.ts.
          return routes.screen(query, closing, phoneId);
        case 'scrollback':
          // PHASE 337.1: the same, for one page of the Screen's history.
          return routes.scrollback(query, closing, phoneId);
        case 'pair':
          return null;
        case 'end':
        case 'choose':
        case 'say':
        case 'keys':
        case 'start':
        case 'remove':
        case 'paste':
        case 'rename':
          return null;
      }
    },
    write: async (route, body, verifiedPhone, door) => {
      writePathCalls += 1;
      if (removeBeforeWrite !== null) {
        const gone = removeBeforeWrite;
        removeBeforeWrite = null;
        phones = phones.filter((p) => p.id !== gone);
      }
      // PHASE 333.12 (PR5): main's handler asked the route already; the write
      // path's last check is the next to ask.
      if (unserveBeforeWrite !== null) {
        const gone = unserveBeforeWrite;
        unserveBeforeWrite = null;
        served = served.filter((r) => r !== gone);
      }
      if (stopBeforeWrite === 'arm') stopBeforeWrite = bind.stopPocketDoor();
      const answer = await writeHandler(route, body, verifiedPhone, door);
      if (stopAfterWrite === 'arm') stopAfterWrite = bind.stopPocketDoor();
      return answer;
    }
  });

  const openSeal = {
    available: () => true,
    seal: (text: string) => text,
    open: (blob: unknown) => (typeof blob === 'string' ? blob : null)
  };
  /**
   * PHASE 379 (build/p379/SPEC.md D11, §9.7): the peer handler, composed by the
   * OR arms over the SHIPPING `createPeerHandler` and handed in here, null until
   * then. The door process forwards a peer route only while its posted peer set
   * names it, and none is posted before the OR arms, so every arm above them
   * reads exactly as it did.
   */
  let peerHandle: ((request: DoorPeerRequest, door: DoorAdmission) => Promise<DoorAnswer>) | null = null;
  const doorInput = {
    // THE HOST'S ONE DISPATCH (D11), as `ipc.ts` composes it: a peer request to
    // the peer handler, every other request to the phone's handler, unchanged.
    handle: (request: DoorForwarded, door: DoorAdmission): Promise<DoorAnswer> => {
      mainRequests += 1;
      if (typeof isDoorPeerRequest === 'function' && isDoorPeerRequest(request)) {
        return peerHandle === null ? Promise.resolve({ status: 404, body: null }) : peerHandle(request, door);
      }
      return handle(request as Parameters<typeof handle>[0], door);
    },
    publicHost: { name: NAME, port: PUBLIC_PORT },
    pins: [],
    windowOpen: false,
    // PHASE 333.12: the one served set (a start without it is dropped whole).
    routes: served,
    identity: (options: Parameters<typeof tlsModule.ensureDoorIdentity>[0]) => tlsModule.ensureDoorIdentity({ ...options, seal: openSeal }),
    identityPath: join(scratch, 'identity.json'),
    spawn: doorSpawn
  };
  const started = await bind.startPocketDoor(doorInput);
  if (!started.ok) throw new Error(`the door refused to start: ${started.reason} — ${started.sentence}`);
  doorStarted = true;
  localPort = started.localPort;
  doorPin = spkiPinOf(started.publicKeyFingerprint);
  const certificateSha = started.certificateFingerprint.replace(/[^0-9a-f]/gi, '').toLowerCase();
  // THE CURRENT door process's listener: the write arms stop the door and
  // start it again (a new process, the same key), and read the new one.
  const listener = (): DoorListenerHandle => {
    const door = doorSpawn.doors[doorSpawn.doors.length - 1];
    if (door === undefined) throw new Error('the door process has no listener');
    return door;
  };
  /** Start the door again after an arm stopped it: the same key, a new process. */
  const restart = async (): Promise<void> => {
    const again = await bind.startPocketDoor({ ...doorInput, pins: pinsOf(phones), routes: served });
    if (!again.ok) throw new Error(`the door refused to start again: ${again.reason}`);
    doorStarted = true;
    localPort = again.localPort;
  };
  const stats = () => listener().stats();

  // -------------------------------------------------------------------------
  // 0. The honest phone: present, allowed, handed its certificate, reads.
  // -------------------------------------------------------------------------

  const offer = pairing.open();
  windowSync();
  const qr = JSON.parse(offer.payload) as Record<string, unknown>;
  const secret = Buffer.from(String(qr['ps']), 'base64url');
  const doorExchangePublic = String(qr['dx']);
  pinnedKey = typeof qr['fp'] === 'string' ? qr['fp'] : null;

  const good = makePhone('the honest phone', doorExchangePublic);
  const paired = await presentAs(sealed(good, secret));
  record('0a', 'an honest phone presents inside the window, with no certificate yet', 'pending', stateOf(paired), 'the pairing route must answer a phone that sealed and signed its presentation under the QR’s own secret.');
  record('0b', 'presenting ALLOWS nothing on its own', 'presented', pairing.view().state, 'the human confirms on the Mac, LAST.');

  // F2. The QR is v:3, exactly eight keys, and pins the door's public key.
  {
    const leaf = lastLeaf as { raw?: Buffer; pubkey?: Buffer } | null;
    const leafPin = pinOfLeaf(leaf);
    const x509Pin =
      leaf?.raw === undefined
        ? null
        : createHash('sha256').update(new X509Certificate(leaf.raw).publicKey.export({ type: 'spki', format: 'der' })).digest().toString('base64url');
    record('F2a', 'the QR is v:3 with exactly the eight keys, in order', 'v3:v,host,port,fp,dk,dx,ps,exp', `v${String(qr['v'])}:${Object.keys(qr).join(',')}`, 'no credential and no address: the code a screen shows carries nothing a thief can use after it shuts.');
    record('F2b', 'the QR names the public name and port a phone dials', `${NAME}:${String(PUBLIC_PORT)}`, `${String(qr['host'])}:${String(qr['port'])}`, 'the phone dials the name Funnel publishes and the port Funnel serves, never the local port.');
    record(
      'F2c',
      'the QR’s fp is the served leaf’s KEY, hashed the phone’s way and node’s way, and not the certificate’s hash',
      'the-key',
      leafPin !== null && leafPin === qr['fp'] && x509Pin === qr['fp'] && qr['fp'] !== Buffer.from(certificateSha, 'hex').toString('base64url') ? 'the-key' : 'differs',
      'the certificate is renewed every 397 days; a pin on it would un-pair every phone with nothing on either screen saying why.'
    );
    doorListening = false;
    let withoutPin = 'opened';
    try {
      pairing.open();
    } catch {
      withoutPin = 'refused';
    }
    doorListening = true;
    record('F2d', 'no window opens while the door has no key to pin', 'refused', withoutPin, 'a QR with fp: null pins nothing.');
  }

  // The person allows it: the SHIPPING Allow, which records the agreement and
  // issues the certificate over the key the phone presented.
  const card = pairing.view();
  const allowed = pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: card.lines, hashRead: card.hash ?? '' });
  record('0c', 'the person allows the phone on the card they read', 'allowed', allowed.allowed ? 'allowed' : `refused: ${String(allowed.refusal)}`, 'the Allow is the last step, and it is on the Mac.');
  const polled = await presentAs(sealed(good, secret));
  const certificate = String(bodyOf(polled)['cert'] ?? '');
  let certKey = 'none';
  try {
    certKey = b64u(new X509Certificate(Buffer.from(certificate, 'base64url')).publicKey.export({ type: 'spki', format: 'der' }));
  } catch {
    certKey = 'unparsed';
  }
  record(
    '0d',
    'the allowed phone, proving its key again, is handed a certificate over the key it presented',
    'allowed-its-key',
    `${stateOf(polled)}-${certKey === good.fields.clientKey ? 'its-key' : 'another-key'}`,
    'the certificate is what the phone presents at every handshake; one over another key would be a way in for that key.'
  );
  good.tlsCert = pem(Buffer.from(certificate, 'base64url'));
  record('0e', 'the door’s pin for the phone is the client key’s sha256, spelled twice', 'equal', pinHere(good.fields.clientKey) === clientKeyPinOf(good.fields.clientKey) ? 'equal' : 'differs', 'the pin the door checks and the pin the host hands it are one pin.');
  pairing.cancel();
  windowSync();

  for (const target of ['/v1/blocked', '/v1/session?id=ses_1', '/v1/turns?id=ses_1']) {
    record(`0f${target}`, `the allowed phone reads ${target} over mutual TLS`, 'ok', verdict(await signedAsk(good, target)), 'the three reads are what this door is for.');
  }
  {
    const answer = await signedAsk(good, '/v1/blocked');
    record('0g', 'every answer carries an explicit Content-Length and no transfer coding', 'length', answer.headers['content-length'] === String(Buffer.byteLength(answer.body)) && answer.headers['transfer-encoding'] === undefined ? 'length' : `length=${String(answer.headers['content-length'])} te=${String(answer.headers['transfer-encoding'])}`, 'the phone’s reader requires the length and refuses any transfer coding.');
  }

  // -------------------------------------------------------------------------
  // Before a byte reaches the HTTP parser: each on its word AND the counter
  // -------------------------------------------------------------------------

  /** Drive one connection and read the door's own counters around it. */
  const beforeParser = async (run: () => Promise<Answer>, word: keyof ReturnType<typeof stats>['refused']): Promise<string> => {
    const before = stats();
    const answer = await run();
    await until(() => stats().refused[word] > before.refused[word]);
    const after = stats();
    const parser = after.parserSockets === before.parserSockets && after.parserRequests === before.parserRequests;
    return `${verdict(answer)}-${word}-${parser ? 'parser-untouched' : 'PARSER-REACHED'}`;
  };
  const stranger = makePhone('a key nobody paired', doorExchangePublic);
  stranger.tlsCert = pem(tlsModule.issueClientCertificate(tlsModule.pocketTlsMaterial()?.key ?? '', stranger.fields.clientKey, Date.now()));

  record('N1', 'no certificate outside a window', 'nosocket-no-certificate-parser-untouched', await beforeParser(() => signedAsk(good, '/v1/blocked', { over: { ...good, tlsCert: null } }), 'no-certificate'), 'research 132 §9 condition 1: a stranger never reaches the HTTP parser.');
  record('N2', 'a certificate over a key that is not paired, even one the Mac itself signed', 'nosocket-unknown-key-parser-untouched', await beforeParser(() => signedAsk(stranger, '/v1/blocked'), 'unknown-key'), 'the pin is over the KEY; a certificate the door signed for somebody else is not a way in.');
  record('P1', 'no PROXY header at all', 'nosocket-proxy-parser-untouched', await beforeParser(() => ask('GET', '/v1/blocked', {}, null, { as: good, proxy: null }), 'proxy'), 'the limiter must always have a key, so a connection without the header is refused rather than counted under a default.');
  record('P2', 'a FORGED header naming a paired phone’s source, with no certificate', 'nosocket-no-certificate-parser-untouched', await beforeParser(() => ask('GET', '/v1/blocked', {}, null, { as: null, proxy: proxyHeader('203.0.113.7') }), 'no-certificate'), 'any process on this Mac can write the header naming any address; the source reaches no identity.');
  record('S1', 'the wrong server name', 'nosocket-server-name-parser-untouched', await beforeParser(() => ask('GET', '/v1/blocked', {}, null, { as: good, servername: 'other.tail00000.ts.net' }), 'server-name'), 'the door answers for its public name and nothing else.');
  {
    const held: Promise<Answer>[] = [];
    const holdOpen: TLSSocket[] = [];
    for (let i = 0; i < 4; i += 1) {
      await new Promise<void>((resolve) => {
        const raw = netConnect(localPort, '127.0.0.1');
        openSockets.add(raw);
        raw.on('error', () => undefined);
        raw.once('connect', () => {
          raw.write(proxyHeader('192.0.2.9'));
          const t = tlsConnect({ socket: raw, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false, key: good.tlsKey, cert: good.tlsCert ?? '' });
          openSockets.add(t);
          t.on('error', () => undefined);
          t.once('secureConnect', () => resolve());
          holdOpen.push(t);
        });
      });
    }
    await until(() => stats().open >= 4);
    const fifth = await beforeParser(() => ask('GET', '/v1/blocked', {}, null, { as: good, proxy: proxyHeader('192.0.2.9') }), 'source-cap');
    record('P3', 'a fifth connection from one source while four are open', 'nosocket-source-cap-parser-untouched', fifth, 'one client holds at most four connections, so three idle sockets a second cannot keep the phone out.');
    record('P3b', 'and another source is not counted against it', 'ok', verdict(await signedAsk(good, '/v1/blocked')), 'the cap is per source; the phone, from its own source, still reads.');
    for (const t of holdOpen) t.destroy();
    void held;
  }

  // -------------------------------------------------------------------------
  // HTTP refusals, and the signature
  // -------------------------------------------------------------------------

  record('1', 'a request with no signature', 'refused-404', verdict(await ask('GET', '/v1/blocked', {}, null, { as: good })), 'there is no bearer and no cookie to fall back on, so an unsigned read is not a read.');
  record('4', 'a signature made over a different body', 'refused-404:signature', `${verdict(await signedAsk(good, '/v1/blocked', { body: Buffer.from('{"end":"ses_1"}', 'utf8'), signedBody: Buffer.alloc(0) }))}:${lastVerify}`, 'the body is in the signed bytes.');
  record('4b', 'a signature made over a different session id', 'refused-404:signature', `${verdict(await signedAsk(good, '/v1/session?id=ses_OTHER', { signedTarget: '/v1/session?id=ses_1' }))}:${lastVerify}`, 'the id rides in the query BECAUSE the table is exact, so the query is inside the signature.');
  for (const [n, target, why] of [
    ['5a', '/v1/sessionz', 'a path that is nearly a row is not a row (Phase 316.7 made /v1/sessions a row)'],
    ['5b', '/v1/blocked/', 'a trailing slash is a different string'],
    ['5c', '/V1/BLOCKED', 'case is not folded'],
    ['5d', '/h/0123456789abcdef0123456789abcdef', "the hook server's token-in-a-path shape"],
    ['5e', '/', 'the door serves no page at its root']
  ] as const) {
    record(n, `a route that is not in the table: ${target}`, 'refused-404', verdict(await signedAsk(good, target)), why);
  }
  record('9', 'a body over the cap', 'refused-404', verdict(await signedAsk(good, '/v1/blocked', { body: Buffer.alloc(POCKET_READ_BODY_CAP_BYTES * 16, 0x41) })), 'a body over the cap is dropped WHOLE.');
  for (const [n, at, why] of [
    ['10a', String(Date.now() - 10 * 60_000), 'a captured request replayed ten minutes later'],
    ['10b', String(Date.now() + 10 * 60_000), 'a request from a clock set forward']
  ] as const) {
    record(n, `a timestamp outside the window (${n === '10a' ? 'behind' : 'ahead'})`, 'refused-404:stale', `${verdict(await signedAsk(good, '/v1/blocked', { timestamp: at }))}:${lastVerify}`, why);
  }
  {
    const onceNonce = randomBytes(12).toString('hex');
    const onceAt = String(Date.now());
    record('11a', 'the first use of a nonce', 'ok', verdict(await signedAsk(good, '/v1/blocked', { nonce: onceNonce, timestamp: onceAt })), 'the honest request must work, or the replay proves nothing.');
    record('11b', 'the same request again, byte for byte: a replay', 'refused-404:replay', `${verdict(await signedAsk(good, '/v1/blocked', { nonce: onceNonce, timestamp: onceAt }))}:${lastVerify}`, 'a nonce is spent once.');
  }
  for (const name of ['phone', 'timestamp', 'nonce', 'signature'] as const) {
    const before = stats().refused.malformed;
    const answer = await signedAsk(good, '/v1/blocked', { omit: [name] });
    record(`12-${name}`, `the ${name} header missing`, 'refused-404-malformed', `${verdict(answer)}-${stats().refused.malformed > before ? 'malformed' : 'not-the-door'}`, 'every header is required, and the door process refuses a request without one before main is told.');
  }
  {
    const before = stats().refused.host;
    const answer = await ask('GET', '/v1/blocked', { [POCKET_HEADERS.phone]: good.fields.id }, null, { as: good, host: 'tortie.example.com' });
    record('13', 'a Host header that is not the door', 'refused-404-host', `${verdict(answer)}-${stats().refused.host > before ? 'host' : 'other'}`, 'a request addressed to somebody else is not this door’s.');
  }

  // C. A PAIRED PHONE'S VALID SIGNATURE OVER ANOTHER PHONE'S CONNECTION.
  const other = makePhone('a second allowed phone', doorExchangePublic);
  {
    const w = pairing.open();
    windowSync();
    const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
    await presentAs(sealed(other, s));
    const v = pairing.view();
    pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: v.lines, hashRead: v.hash ?? '' });
    other.tlsCert = pem(Buffer.from(String(bodyOf(await presentAs(sealed(other, s)))['cert'] ?? ''), 'base64url'));
    pairing.cancel();
    windowSync();
    record('C0', 'the second phone reads over its own connection', 'ok', verdict(await signedAsk(other, '/v1/blocked')), 'both phones are paired; the refusal below is about the connection, not the phone.');
    record('C', 'the first phone’s valid signature sent over the SECOND phone’s connection', 'refused-404:channel', `${verdict(await signedAsk(good, '/v1/blocked', { over: other }))}:${lastVerify}`, 'research 132 §9 condition 3: a thief needs the client key AND the signing key; a signature alone, over somebody else’s handshake, reads nothing.');
  }

  // /pair: the window, the outer JSON, the proof, the card, the deadline.
  {
    const w = pairing.open();
    windowSync();
    const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
    const first = makePhone('the phone that scanned first', doorExchangePublic);
    const second = makePhone('a phone with a photograph of the code', doorExchangePublic);
    {
      // A CONNECTION WITH NO CERTIFICATE REACHES POST /pair AND NOTHING ELSE:
      // a valid signature of the allowed phone, sent inside the window over a
      // connection that presented no certificate, is refused by the door
      // process before main is asked anything.
      const beforeRoute = stats().refused.route;
      lastVerify = 'not-asked';
      const answer = await signedAsk(good, '/v1/blocked', { over: { ...good, tlsCert: null } });
      record('W', 'inside a window, a certificate-less connection asks a signed route with a valid signature', 'refused-404-route-not-asked', `${verdict(answer)}-${stats().refused.route > beforeRoute ? 'route' : 'other'}-${lastVerify}`, 'the window opens POST /pair to whoever holds the code, and nothing else: a read needs the phone’s own key at the handshake.');
    }
    const beforeMalformed = stats().refused.malformed;
    record('J1', '/pair’s outer JSON with a sixth key', 'refused-404-malformed', `${verdict(await presentAs(sealed(first, s, { extra: { apt: 'x' } })))}-${stats().refused.malformed > beforeMalformed ? 'malformed' : 'not-the-door'}`, 'the door process parses the outer JSON strictly, so main never runs JSON.parse on a stranger’s bytes.');
    record('J2', 'a presentation whose proof is signed by another key than the one it names', 'refused', stateOf(await presentAs(sealed(first, s, { signer: second.signPrivate }))), 'the presentation proves the key it names, or it names nothing.');
    record('J3', 'the first phone presents', 'pending', stateOf(await presentAs(sealed(first, s))), 'an honest presentation inside the window.');
    const firstCard = pairing.view();
    // THE CARD FLIP: a leaked code presented from another source.
    record('J4', 'a second presenter with the code, from another source, replaces the first', 'pending', stateOf(await presentAs(sealed(second, s), null, proxyHeader('198.51.100.66'))), 'two phones are never both pending; the Mac’s card flips, and the six-group match is what refuses a card that did not change.');
    record('J5', 'and the card now shows the second phone', second.fields.label, pairing.view().label ?? 'none', 'the person confirms a key they can see.');
    let byHash = 'allowed';
    try {
      const result = pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: firstCard.lines, hashRead: firstCard.hash ?? '' });
      byHash = result.allowed ? 'allowed' : 'refused';
    } catch {
      byHash = 'refused-by-hash';
    }
    record('J6', 'an Allow pressed on the OLD card is refused by its hash', 'refused-by-hash', byHash, 'the Allow is bound to the hash of the card drawn, so a card that flipped under the press allows nothing.');
    // The person allows the card in front of them: the second phone.
    const now = pairing.view();
    pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: now.lines, hashRead: now.hash ?? '' });
    const beforeNoProof = stats().refused.malformed;
    record('J7', 'an allowed poll with NO proof', 'refused-404-malformed', `${verdict(await presentAs(sealed(second, s, { dropSig: true })))}-${stats().refused.malformed > beforeNoProof ? 'malformed' : 'not-the-door'}`, 'without the signature the outer JSON is not a presentation at all.');
    record('J8', 'an allowed poll with a WRONG key’s proof (the first phone asking to be the one allowed)', 'refused', stateOf(await presentAs(sealed(first, s))), 'the certificate goes to the phone that was allowed and to nothing else.');
    record('J9', 'the allowed phone’s own poll', 'allowed', stateOf(await presentAs(sealed(second, s))), 'the control: the refusals above are about the proof, not a window that stopped answering.');
    skew = POCKET_PAIRING_WINDOW_MS + 1_000;
    record('J10', 'the allowed phone’s poll AFTER the deadline, which main refuses though the door process has not been told', 'refused-404:window', `${verdict(await presentAs(sealed(second, s)))}:${pairing.windowOpen() ? 'open' : 'window'}`, 'main asks its own window again; the door process’s copy lags by a message.');
    skew = 0;
    pairing.cancel();
    windowSync();
    // Take the second allowed phone out again, as a Remove would.
    phones = phones.filter((p) => p.id !== second.fields.id);
    bind.updatePocketDoor({ pins: pinsOf(phones) });
  }

  // 2. A replayed pairing after the window shut.
  record('2', 'a replayed pairing after the window shut, on the allowed phone’s own connection', 'refused-404', verdict(await presentAs(sealed(good, secret), good)), '/pair is dead outside its window.');

  // 17. THE DEVICE TOKEN'S ONE DOOR IN (Phase 314), inside the sealed presentation.
  {
    const w = pairing.open();
    windowSync();
    const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
    const alerted = makePhone('a phone that asks for alerts', doorExchangePublic);
    record('17a', 'a presentation whose device token is not hex', 'refused', stateOf(await presentAs(sealed(alerted, s, { push: { apt: 'not-a-device-token-'.repeat(4), ape: 'development' } }))), 'a token that is not the shape is refused whole.');
    record('17b', 'a presentation that names an environment and no token', 'refused', stateOf(await presentAs(sealed(alerted, s, { push: { ape: 'production' } }))), 'the two travel together or not at all.');
    record('17c', 'and neither refusal put a phone in front of the person', 'waiting', pairing.view().state, 'a refused presentation leaves the sheet as it was.');
    // PHASE 316.5 (build/p3165/SPEC.md §6.1): the phone starts SENDING its
    // address, so the shapes it must never get past are driven through the
    // door process's own body cap as well as main's parser. The bound first:
    // 257 hex is one past it, and the whole presentation still fits the cap,
    // so the refusal is main's and never the cap's.
    const bounded = createHash('sha256').update('p3165-hostile-bounded').digest('hex');
    const long = sealed(alerted, s, { push: { apt: 'a'.repeat(257), ape: 'production' } });
    record('17g', 'a presentation whose device token is 257 hex, one past the bound, inside the body cap', 'refused-fits', `${stateOf(await presentAs(long))}-${long.length <= POCKET_PAIR_BODY_CAP_BYTES ? 'fits' : 'over-the-cap'}`, 'a device token is 32 to 256 hex, and one character past it refuses the whole presentation.');
    record('17h', 'a presentation that names the sandbox as its environment', 'refused', stateOf(await presentAs(sealed(alerted, s, { push: { apt: bounded, ape: 'sandbox' } }))), 'the environment is development or production, the two hosts Apple has, and nothing else.');
    record('17i', 'a presentation that names a token and no environment', 'refused', stateOf(await presentAs(sealed(alerted, s, { push: { apt: bounded } }))), 'a token with no environment cannot be addressed: the host is chosen from it.');
    {
      const huge = sealed(alerted, s, { push: { apt: 'ab'.repeat(5_120), ape: 'production' } });
      const before = stats().refused.oversized;
      const answer = await presentAs(huge);
      // MOVED ON PURPOSE by Phase 378 (build/p378/SPEC.md D12): a socket with no
      // certificate whose body passes the cap is CUT there, its socket
      // destroyed, rather than drained and answered 404, so the word is
      // `nosocket` and no longer `refused-404`; still `oversized`, still nothing
      // presented. A paired socket keeps the drain and the 404 (arm 9).
      record('17j', 'a sealed presentation carrying a 10 KB token, dropped at the door’s body cap with nothing presented', 'nosocket-oversized-waiting', `${verdict(answer)}-${stats().refused.oversized > before ? 'oversized' : 'other'}-${pairing.view().state}`, 'the door process reads at most its cap of /pair and drops the rest whole, so a token that large never reaches main; since Phase 378 the socket with no certificate is cut at the cap rather than drained.');
    }
    const honestToken = createHash('sha256').update('p314-hostile-honest-token').digest('hex');
    record('17d', 'an honest token and environment, spelled in capitals', 'pending', stateOf(await presentAs(sealed(alerted, s, { push: { apt: honestToken.toUpperCase(), ape: 'development' } }))), 'a phone that asks for alerts is paired like any other.');
    const deviceLine = `Alerts for "${alerted.fields.label}" go through Apple (development), device ${createHash('sha256').update(honestToken, 'utf8').digest('hex').slice(0, 8)}`;
    record('17e', 'what the person is asked to allow names that device, by a digest computed here', 'named', pairing.view().lines.includes(deviceLine) ? 'named' : 'not-named', 'the token is hashed into what the person confirms.');
    record('17f', 'and the sheet never carries the token itself', 'absent', JSON.stringify(pairing.view()).toLowerCase().includes(honestToken) ? 'present' : 'absent', 'the token stays in main.');
    // THE HONEST ARM OF PHASE 316.5: the shape the phone sends, 64 hex in
    // capitals for production, is paired, and what is kept is folded to
    // lowercase, which is the one spelling the push and the hash read.
    const upper = createHash('sha256').update('p3165-hostile-honest-production').digest('hex').toUpperCase();
    record('17k', 'an honest production token of 64 hex in capitals', 'pending', stateOf(await presentAs(sealed(alerted, s, { push: { apt: upper, ape: 'production' } }))), 'a phone that allowed alerts pairs like any other.');
    {
      const card = pairing.view();
      const lower = upper.toLowerCase();
      const device = `Alerts for "${alerted.fields.label}" go through Apple (production), device ${createHash('sha256').update(lower, 'utf8').digest('hex').slice(0, 8)}`;
      let kept = 'not-allowed';
      try {
        const result = pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: card.lines, hashRead: card.hash ?? '' });
        const stored = phones.find((p) => p.id === alerted.fields.id);
        kept = !result.allowed || stored === undefined ? 'not-stored' : `${stored.pushToken === lower ? 'lowercased' : 'as-sent'}-${stored.pushEnvironment}`;
      } catch {
        kept = 'refused-by-hash';
      }
      record('17l', 'and the phone it pairs holds that token lowercased, for production, as its lines named it', 'lowercased-production-named', `${kept}-${card.lines.includes(device) ? 'named' : 'not-named'}`, 'one token has one spelling and one digest, and the person confirms the digest of the spelling that is kept.');
      phones = phones.filter((p) => p.id !== alerted.fields.id);
      bind.updatePocketDoor({ pins: pinsOf(phones) });
    }
    // RESEARCH 136 (Phase 316.5): whether this Mac can send an alert rides on
    // `pending` alone, as the literal true, and a Mac that cannot send answers
    // the bytes it answered before, so a phone of 1.0.0 (2) reads it as it did.
    pairing.cancel();
    windowSync();
    {
      // A window of their own: the one above allowed a phone, and an allowed
      // window answers every other phone refused.
      const own = pairing.open();
      windowSync();
      const s = Buffer.from(String((JSON.parse(own.payload) as Record<string, unknown>)['ps']), 'base64url');
      const asking = makePhone('a phone the Mac tells whether it can send', doorExchangePublic);
      macSends = false;
      record('17m', 'a Mac that cannot send answers pending with the bytes it answered before', '{"state":"pending"}', (await presentAs(sealed(asking, s))).body, 'alerts are the key holder’s alone; nothing is promised by a Mac that cannot send.');
      macSends = true;
      record('17n', 'a Mac that can send says so on pending, as the literal true and nothing else', '{"state":"pending","alerts":true}', (await presentAs(sealed(asking, s))).body, 'the phone asks iOS for alerts only when this word is there.');
      record('17o', 'and a refusal never carries it', '{"state":"refused"}', (await presentAs(sealed(asking, s, { push: { apt: 'a'.repeat(257), ape: 'production' } }))).body, 'a refused presentation is told nothing about alerts.');
      macSends = false;
    }
    pairing.cancel();
    windowSync();
  }

  // -------------------------------------------------------------------------
  // The routes, read by the allowed phone (Phase 316.1's arms, over mutual TLS)
  // -------------------------------------------------------------------------

  {
    const answer = await signedAsk(good, '/v1/blocked');
    const body = bodyOf(answer) as { rows?: { sessionId: string }[]; others?: { sessionId: string }[]; othersOmitted?: number };
    const rows = (body.rows ?? []).map((r) => r.sessionId);
    const others = (body.others ?? []).map((r) => r.sessionId).sort();
    const want = listed.map((s) => s.id).filter((id) => !rows.includes(id)).sort();
    record('O1a', 'others, over the wire, is exactly the listed sessions that are not blocked', 'exact', verdict(answer) === 'ok' && JSON.stringify(rows) === JSON.stringify(['ses_1']) && JSON.stringify(others) === JSON.stringify(want) && body.othersOmitted === 0 ? 'exact' : `rows ${String(rows.length)}, others ${String(others.length)} of ${String(want.length)}`, 'a session in both lists or in neither is a session drawn twice or lost.');
    const many: Session[] = Array.from({ length: POCKET_OTHERS_MAX + 5 }, (_, i) => aSession(`ses_m${String(i).padStart(3, '0')}`, `m${String(i)}`, i < 3 ? 'needs_input' : 'idle', { createdAt: T0 + i }));
    const big = createPocketRoutes({ ...facts, sessions: () => many, blockedSince: () => new Map() }).blocked();
    const bigRows = new Set(big.rows.map((r) => r.sessionId));
    const bigOthers = big.others.map((r) => r.sessionId);
    const disjoint = bigOthers.every((id) => !bigRows.has(id)) && new Set(bigOthers).size === bigOthers.length;
    record('O1b', `${String(many.length)} sessions, 3 waiting: every waiting row, ${String(POCKET_OTHERS_MAX)} others, the rest counted, none twice`, `3-${String(POCKET_OTHERS_MAX)}-2-disjoint`, `${String(big.rows.length)}-${String(big.others.length)}-${String(big.othersOmitted)}-${disjoint ? 'disjoint' : 'overlapping'}`, 'the cap is the contract’s, and the count of what it left out is said.');
  }

  // -------------------------------------------------------------------------
  // THE SESSIONS QUERY (Phase 316.7, build/p3167/SPEC.md §8.2), read by the
  // allowed phone over mutual TLS through the shipping composer. The honest
  // arms first, so a door that refuses everything fails here too.
  // -------------------------------------------------------------------------
  {
    interface SessionsBody {
      asked?: { show?: string; group?: string; sort?: string; agent?: string | null; machine?: string | null };
      rows?: { sessionId: string; group: number }[];
      groups?: { id: string; count: number; omitted: number }[];
      total?: number;
      omitted?: number;
    }
    const sessionsOf = (answer: Answer): SessionsBody => bodyOf(answer) as SessionsBody;
    const askedOf = (b: SessionsBody): string =>
      b.asked === undefined ? 'none' : `${String(b.asked.show)}/${String(b.asked.group)}/${String(b.asked.sort)}/${String(b.asked.agent)}/${String(b.asked.machine)}`;

    // SQ0. The defaults: no query reads Active, Project, Recent, no filter.
    const plain = await signedAsk(good, '/v1/sessions');
    const plainBody = sessionsOf(plain);
    record('SQ0', 'GET /v1/sessions with no query answers the defaults', 'ok-active/project/recent/null/null', `${verdict(plain)}-${askedOf(plainBody)}`, 'an absent word is its default (D3), and the honest read is what makes every refusal below mean something.');

    // SQ1. All · None · Recent is today's list in today's order, id for id.
    const whole = sessionsOf(await signedAsk(good, '/v1/sessions?show=all&group=none&sort=recent'));
    const today = bodyOf(await signedAsk(good, '/v1/blocked')) as { rows?: { sessionId: string }[]; others?: { sessionId: string }[] };
    const todayIds = [...(today.rows ?? []), ...(today.others ?? [])].map((r) => r.sessionId);
    const wholeIds = (whole.rows ?? []).map((r) => r.sessionId);
    record('SQ1', 'show=all&group=none&sort=recent is /v1/blocked’s rows then others, id for id', 'same', JSON.stringify(wholeIds) === JSON.stringify(todayIds) && wholeIds.length === listed.length && whole.total === listed.length && whole.omitted === 0 ? 'same' : `sessions ${JSON.stringify(wholeIds)} blocked ${JSON.stringify(todayIds)}`, 'D10: Recent activity IS today’s order, so the list he has today is one tap away.');

    // SQ2. A percent-encoded closed word decodes to that word and IS that word.
    const encoded = await signedAsk(good, '/v1/sessions?show=%61ctive');
    record('SQ2', 'show=%61ctive is answered as show=active', 'ok-active', `${verdict(encoded)}-${String(sessionsOf(encoded).asked?.show)}`, 'URLSearchParams decodes before the reader compares (D3); an escape is a spelling, not a second word.');

    // SQ3. A well-formed id that names nothing keeps no rows and leaves nothing out.
    const nobody = await signedAsk(good, '/v1/sessions?show=all&agent=nobody-here');
    const nb = sessionsOf(nobody);
    record('SQ3', 'agent=nobody-here: answered, no rows, nothing omitted', 'ok-0-0-0', `${verdict(nobody)}-${String((nb.rows ?? []).length)}-${String((nb.groups ?? []).length)}-${String(nb.omitted)}`, 'a filter that matches nothing is an empty answer, never a refusal and never a fallback.');

    // SQ4. Every refused query: 404, no body, the signature held, the composer
    // answered null, the phone still paired — which is the handler's `route`.
    const refusedQueries: [string, string, string][] = [
      ['SQ5a', 'show=Active', 'a word is compared for equality, so a cased word is no word'],
      ['SQ5b', 'group=Project', 'the same, for the group word'],
      ['SQ5c', 'sort=Recent', 'the same, for the sort word'],
      ['SQ6a', 'show=active&show=ended', 'a word asked twice is two questions, and the door answers one'],
      ['SQ6b', 'sort=name&sort=name', 'even the same word twice'],
      ['SQ7', 'show=', 'an empty value is not a word'],
      ['SQ8', 'show', 'a key with no value is not a word'],
      ['SQ9', 'limit=1', 'five parameters and no others'],
      ['SQ10', 'show=act%C4%B1ve', 'a percent-encoded spelling of something that is not a word (a dotless i)'],
      ['SQ11', 'show=active%00', 'a NUL after a word makes it another string'],
      ['SQ12a', 'agent=Claude', 'an id is lowercase'],
      ['SQ12b', 'agent=9x', 'an id begins with a letter'],
      ['SQ12c', `agent=${'a'.repeat(33)}`, 'an id is at most 32 characters'],
      ['SQ12d', 'agent=a%2Fb', 'an id holds letters, digits and hyphens only'],
      ['SQ12e', 'machine=..', 'and a machine id is an id or local, never a path step']
    ];
    for (const [n, q, why] of refusedQueries) {
      lastVerify = 'not-asked';
      lastSessions = 'not-asked';
      pairedAsked.length = 0;
      const answer = await signedAsk(good, `/v1/sessions?${q}`);
      const paired = pairedAsked.at(-1)?.answer;
      const word = lastVerify === 'ok' && lastSessions === null && paired === true ? 'route' : `verify:${lastVerify}-composed:${lastSessions === null ? 'null' : typeof lastSessions}-paired:${String(paired)}`;
      record(n, `/v1/sessions?${q.length > 40 ? `${q.slice(0, 40)}…` : q}`, 'refused-404-nobody-route', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-${word}`, `${why}; refused WHOLE by main's reader (D3), answered as an unknown id is, never with a list the phone did not ask for.`);
    }

    // SQ13. A target of 10 KB. MEASURED, not as the SPEC first said (§8.2
    // expected a 404 from the target bound): the door's HTTP parser caps a
    // request's head at DOOR_MAX_HEADER_BYTES (8 KB), so Node itself refuses
    // this one (`clientError`), the door cuts the socket under the word
    // `malformed`, and no byte of an answer is written. Either way main is
    // never handed it, which is the claim; the parser counter is not asserted,
    // because the parser is what refused (§15 F13).
    {
      const before = stats();
      const mainBefore = mainRequests;
      const answer = await signedAsk(good, `/v1/sessions?show=all&agent=${'a'.repeat(10_240)}`);
      const after = stats();
      record('SQ13', 'a 10 KB target on /v1/sessions: cut by the parser’s 8 KB head cap', 'nosocket-nobody-malformed-main-never-asked', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-${after.refused.malformed > before.refused.malformed ? 'malformed' : 'other'}-${mainRequests === mainBefore && after.forwarded === before.forwarded ? 'main-never-asked' : `MAIN ASKED ${String(mainRequests - mainBefore)}`}`, 'a head over the parser’s cap is cut whole before the door reads a route, and main is never told.');
    }
    // SQ13b. A target of 2 KB passes the parser and meets the door's own target
    // bound (DOOR_TARGET_MAX_CHARS, 1,024), which runs AFTER the parser: a 404
    // with the word `malformed`, and main is never asked.
    {
      const before = stats();
      const mainBefore = mainRequests;
      const answer = await signedAsk(good, `/v1/sessions?show=all&agent=${'a'.repeat(2_048)}`);
      const after = stats();
      record('SQ13b', 'a 2 KB target on /v1/sessions: refused at the door’s target bound', 'refused-404-nobody-malformed-main-never-asked', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-${after.refused.malformed > before.refused.malformed ? 'malformed' : 'other'}-${mainRequests === mainBefore && after.forwarded === before.forwarded ? 'main-never-asked' : `MAIN ASKED ${String(mainRequests - mainBefore)}`}`, 'the door bounds a target at 1,024 characters before main is told anything (wire.ts); the check runs after the HTTP parser, so its proof is that main was never handed the request.');
    }

    // SQ14. The route with a trailing slash is no route: refused at the door.
    {
      const before = stats();
      const mainBefore = mainRequests;
      const answer = await signedAsk(good, '/v1/sessions/');
      const after = stats();
      record('SQ14', '/v1/sessions/ is not a route', 'refused-404-route-main-never-asked', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${mainRequests === mainBefore ? 'main-never-asked' : 'MAIN ASKED'}`, 'a trailing slash is a different string, and the table is exact strings.');
    }

    // SQ15. /v1/blocked's signature replayed on /v1/sessions.
    record('SQ15', 'a /v1/blocked signature sent with /v1/sessions', 'refused-404:signature', `${verdict(await signedAsk(good, '/v1/sessions', { signedTarget: '/v1/blocked' }))}:${lastVerify}`, 'the target is in the signed bytes, so one read’s signature is not another’s.');

    // SQ16. A phone removed between its verify and its answer: refusal 7.
    {
      const kept = phones;
      removeAfterSessions = good.fields.id;
      pairedAsked.length = 0;
      lastSessions = 'not-asked';
      const answer = await signedAsk(good, '/v1/sessions?show=all');
      const ask = pairedAsked.filter((a) => a.id === good.fields.id).at(-1);
      phones = kept;
      record('SQ16', 'a phone removed after the sessions answer was composed and before it left', 'refused-404-nobody-composed-unpaired', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-${lastSessions !== null && lastSessions !== 'not-asked' ? 'composed' : 'uncomposed'}-${ask === undefined ? 'never-asked' : ask.answer ? 'still-paired' : 'unpaired'}`, 'refusal 7 is asked of every read’s answer, this one too: the person’s Remove wins over an answer already composed.');
      record('SQ16b', 'and the phone reads its sessions again once the person has it back', 'ok', verdict(await signedAsk(good, '/v1/sessions')), 'the refusal is about membership at the moment of the answer.');
    }
  }
  {
    events.length = 0;
    const session = await signedAsk(good, '/v1/session?id=ses_talk');
    const seenSession = [...events];
    events.length = 0;
    const page = await signedAsk(good, '/v1/turns?id=ses_talk&limit=3');
    const seenTurns = [...events];
    record('T2a', '/v1/session asks the refresh BEFORE it reads the conversation', 'refresh-first', verdict(session) === 'ok' && seenSession[0] === 'refresh:ses_talk' && seenSession.includes('lastTurn:ses_talk') && seenSession.filter((e) => e.startsWith('refresh')).length === 1 ? 'refresh-first' : seenSession.join(',') || verdict(session), 'a read that comes first answers what the conversation WAS.');
    record('T2b', '/v1/turns asks the refresh BEFORE it reads the turns', 'refresh-first', verdict(page) === 'ok' && JSON.stringify(seenTurns) === JSON.stringify(['refresh:ses_talk', 'turns:ses_talk']) ? 'refresh-first' : seenTurns.join(',') || verdict(page), 'the order the probe’s append depends on.');
    const collected: { index: number; absence: unknown; answerText: unknown }[] = [];
    let to: number | null = null;
    let sane = true;
    for (let pages = 0; pages < 20; pages += 1) {
      const answer = await signedAsk(good, `/v1/turns?id=ses_talk&limit=4${to === null ? '' : `&to=${String(to)}`}`);
      const body = bodyOf(answer) as { turns?: { index: number; absence: unknown; answerText: unknown }[]; more?: boolean };
      if (verdict(answer) !== 'ok' || !Array.isArray(body.turns)) {
        sane = false;
        break;
      }
      collected.unshift(...body.turns);
      if (body.more !== true) break;
      if (body.turns.length === 0) {
        sane = false;
        break;
      }
      to = (body.turns[0]?.index ?? 0) - 1;
    }
    const indexes = collected.map((t) => t.index);
    const whole = sane && JSON.stringify(indexes) === JSON.stringify(TALK_TURNS.map((t) => t.index));
    const absences = collected.every((t) => (t.answerText === null ? typeof t.absence === 'string' && t.absence.length > 0 : t.absence === null));
    record('T2c', 'paged back to the first turn: every turn once, in order, and each unanswered one says so', `${String(TALK_TURNS.length)}-said`, `${whole ? String(collected.length) : `broken(${indexes.join(',')})`}-${absences ? 'said' : 'unsaid'}`, 'the phone stitches pages together by index.');
  }
  for (const [n, query, reason] of [
    ['Pg1', 'from=5&to=2', 'backwards'],
    ['Pg2', 'to=-5', 'index'],
    ['Pg3', 'from=-1&to=3', 'index'],
    ['Pg4', `to=${String(2 ** 53)}`, 'index'],
    ['Pg5', `from=${String(2 ** 53)}`, 'index'],
    ['Pg6', 'to=1e3', 'index']
  ] as const) {
    const params = new URLSearchParams(query);
    const decided = readTurnRange({ from: params.get('from'), to: params.get('to') });
    const wire = await signedAsk(good, `/v1/turns?id=ses_talk&${query}`);
    record(n, `a page asked as ${query}`, `refused-404:${reason}`, `${verdict(wire)}:${decided.ok ? 'accepted' : decided.reason}`, 'a page that is not a page is refused rather than guessed at.');
  }
  {
    const a = bodyOf(await signedAsk(good, '/v1/turns?id=ses_talk&limit=3&to=4')) as { turns?: { index: number }[] };
    const b = bodyOf(await signedAsk(good, '/v1/turns?id=ses_talk&limit=3&to=5')) as { turns?: { index: number }[] };
    const shared = (a.turns ?? []).filter((t) => (b.turns ?? []).some((u) => u.index === t.index));
    const agree = shared.every((t) => JSON.stringify(t) === JSON.stringify((b.turns ?? []).find((u) => u.index === t.index)));
    record('Pg7', 'two overlapping pages agree byte for byte where they overlap', 'agree-2', `${agree ? 'agree' : 'disagree'}-${String(shared.length)}`, 'a turn read twice is the same turn twice.');
  }
  {
    const body = bodyOf(await signedAsk(good, '/v1/turns?id=ses_talk&from=10&to=11&limit=2')) as {
      turns?: { index: number; askText: string; askClipped: boolean; answerText: string | null; absence: string | null }[];
    };
    const t10 = body.turns?.find((t) => t.index === 10);
    const t11 = body.turns?.find((t) => t.index === 11);
    record('Lg1', 'a 4,000-character one-word ask comes back whole and unclipped', '4000-unclipped', `${String(t10?.askText.length ?? 0)}-${t10?.askClipped === false && t10?.askText === LONG_WORD ? 'unclipped' : 'clipped-or-changed'}`, 'the phone wraps it; the door does not cut it.');
    record('Lg2', 'one character more is clipped at the one clip, and says so', '4000-clipped', `${String(t11?.askText.length ?? 0)}-${t11?.askClipped === true ? 'clipped' : 'unclipped'}`, 'toTurnView holds the only clip.');
    record('Lg3', 'the unanswered long ask carries its absence sentence, the answered one none', 'said', t10?.answerText === null && typeof t10?.absence === 'string' && t10.absence.length > 0 && t11?.absence === null ? 'said' : 'unsaid', 'main chooses the sentence.');
  }
  {
    record('Rm1', 'the session of an id nobody lists', 'refused-404', verdict(await signedAsk(good, '/v1/session?id=ses_gone')), 'an id is not an admission.');
    record('Rm2', 'the turns of an id nobody lists', 'refused-404', verdict(await signedAsk(good, '/v1/turns?id=ses_gone')), 'the same, for its conversation.');
    events.length = 0;
    const remote = await signedAsk(good, '/v1/turns?id=ses_remote');
    const rb = bodyOf(remote) as { note?: unknown; turns?: unknown[]; more?: unknown };
    record('Rm3', 'a remote row’s turns: main’s own sentence, and nothing on this Mac read', 'note', verdict(remote) === 'ok' && rb.note === OUTCOME_REMOTE && Array.isArray(rb.turns) && rb.turns.length === 0 && rb.more === false && !events.some((e) => e.endsWith(':ses_remote')) ? 'note' : `${verdict(remote)} note=${JSON.stringify(rb.note)}`, 'the conversation of a session on another machine is on that machine.');
    removeDuringRefresh = 'ses_doomed';
    events.length = 0;
    const doomedSession = await signedAsk(good, '/v1/session?id=ses_doomed');
    record('Rm4', 'a session Removed while its /v1/session is in flight is answered as unknown', 'refused-404-unread', `${verdict(doomedSession)}-${events.some((e) => e === 'lastTurn:ses_doomed' || e === 'catchUp:ses_doomed') ? 'read' : 'unread'}`, 'the route looks the session up AGAIN after the refresh.');
    listed = [...listed, aSession('ses_doomed', 'doomed', 'idle')];
    events.length = 0;
    const doomedTurns = await signedAsk(good, '/v1/turns?id=ses_doomed');
    record('Rm5', 'the same Remove during /v1/turns', 'refused-404-unread', `${verdict(doomedTurns)}-${events.includes('turns:ses_doomed') ? 'read' : 'unread'}`, 'and for its conversation.');
    removeDuringRefresh = null;
    // Rm6. A PHONE REMOVED while its request is inside the refresh.
    let release = (): void => undefined;
    holdRefresh = new Promise<void>((resolve) => {
      release = resolve;
    });
    events.length = 0;
    pairedAsked.length = 0;
    const heldAsk = signedAsk(good, '/v1/turns?id=ses_talk&limit=2');
    await until(() => events.includes('refresh:ses_talk'));
    const keptPhones = phones;
    phones = phones.filter((p) => p.id !== good.fields.id);
    verifier.forget(good.fields.id);
    release();
    const removedAnswer = await heldAsk;
    holdRefresh = null;
    phones = keptPhones;
    const lastAsk = pairedAsked.filter((a) => a.id === good.fields.id).at(-1);
    record('Rm6', 'a phone Removed while its request is inside the refresh: composed, then refused unpaired', 'refused-404-composed-unpaired', `${verdict(removedAnswer)}-${events.includes('turns:ses_talk') ? 'composed' : 'uncomposed'}-${lastAsk === undefined ? 'never-asked' : lastAsk.answer ? 'still-paired' : 'unpaired'}`, 'refusal 7: the handler asks whether the phone it verified is still paired, with nothing awaited before the answer leaves.');
    record('Rm6b', 'the phone reads again once the person has it back', 'ok', verdict(await signedAsk(good, '/v1/blocked')), 'the refusal is about membership at the moment of the answer.');
  }
  {
    const shipped = createPocketFacts({ core: () => null, overview: {} as never, wakes: () => [] });
    const onWire = (bodyOf(await signedAsk(good, '/v1/session?id=ses_1')) as { session?: { handoff?: unknown } }).session?.handoff;
    record('H2', 'the production hand-off answers null, and the session detail carries none', 'null-null', `${shipped.handoff(listed[0] as Session) === null ? 'null' : 'composed'}-${onWire === null ? 'null' : 'composed'}`, 'nothing hands off in this phase.');
  }

  // -------------------------------------------------------------------------
  // THE WRITES (Phase 317, build/p317/SPEC.md §6.1): each arm on its reason or
  // outcome, and on the recording fake's count of acts.
  // -------------------------------------------------------------------------
  {
    const phonesBefore = phones;
    /** Pair one more phone through a window of its own, the honest way. */
    const allowAnother = async (label: string): Promise<Phone> => {
      const w = pairing.open();
      windowSync();
      const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
      const phone = makePhone(label, doorExchangePublic);
      await presentAs(sealed(phone, s));
      const v = pairing.view();
      pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: v.lines, hashRead: v.hash ?? '' });
      phone.tlsCert = pem(Buffer.from(String(bodyOf(await presentAs(sealed(phone, s)))['cert'] ?? ''), 'base64url'));
      pairing.cancel();
      windowSync();
      return phone;
    };
    /** The four signature headers over a write: POST unless told otherwise, the body's own bytes. */
    const writeHeaders = (phone: Phone, target: string, body: Buffer, options: { signAs?: string; nonce?: string; timestamp?: string } = {}): Record<string, string> => {
      const timestamp = options.timestamp ?? String(Date.now());
      const nonce = options.nonce ?? randomBytes(12).toString('hex');
      return {
        'content-type': 'application/json',
        [POCKET_HEADERS.phone]: phone.fields.id,
        [POCKET_HEADERS.timestamp]: timestamp,
        [POCKET_HEADERS.nonce]: nonce,
        [POCKET_HEADERS.signature]: signAsPhone(phone.signPrivate, {
          method: options.signAs ?? 'POST',
          target,
          bodySha256: createHash('sha256').update(body).digest('hex'),
          timestamp,
          nonce,
          binding: phone.binding
        })
      };
    };
    const endBody = (session: string, write: string, batch = false): Buffer =>
      Buffer.from(JSON.stringify({ batch, session, write }), 'utf8');
    const writeId = (): string => randomBytes(16).toString('hex');
    /** One signed write over the phone's own connection (or `over` another's). */
    const writeAs = (phone: Phone, target: string, body: Buffer, options: { signAs?: string; nonce?: string; timestamp?: string; over?: Phone } = {}): Promise<Answer> =>
      ask('POST', target, writeHeaders(phone, target, body, options), body, { as: options.over ?? phone });
    /** What a write answered: `200:<outcome>[:<reason>]`, or the word for a 404 or a cut. */
    const said = (answer: Answer): string => {
      if (answer.status !== 200) return verdict(answer);
      const b = bodyOf(answer);
      return `200:${String(b['outcome'])}${b['reason'] === null || b['reason'] === undefined ? '' : `:${String(b['reason'])}`}`;
    };
    const holding = (): (() => void) => {
      let release = (): void => undefined;
      holdAct = new Promise<void>((resolve) => {
        release = resolve;
      });
      return () => {
        holdAct = null;
        release();
      };
    };

    const wA = await allowAnother('a phone that ends');
    const wB = await allowAnother('a second phone that ends');

    // WE1. The honest End: done, and one act.
    const honestId = writeId();
    const honestBody = endBody('ses_w1', honestId);
    const honestHeaders = writeHeaders(wA, '/v1/end', honestBody);
    const honest = await ask('POST', '/v1/end', honestHeaders, honestBody, { as: wA });
    record('WE1', 'an honest End over the phone’s own connection', '200:done-1', `${said(honest)}-${String(acts.length)}`, 'the write the door now has: both gates in main, then the Mac’s own End, once.');
    const honestEcho = bodyOf(honest);
    record('WE1b', 'its answer is the five fields, echoing the write id', `end-${honestId}-5`, `${String(honestEcho['verb'])}-${String(honestEcho['write'])}-${String(Object.keys(honestEcho).length)}`, 'the phone accepts an answer only for the write it sent.');

    // WE2. The same bytes again: the nonce is spent.
    record('WE2', 'the same bytes again', 'refused-404:replay-1', `${verdict(await ask('POST', '/v1/end', honestHeaders, honestBody, { as: wA }))}:${lastVerify}-${String(acts.length)}`, 'a signed request is spent once, whatever it carries.');

    // WE3. The same write id under a fresh nonce: the ledger answers, nothing acts.
    {
      const again = await writeAs(wA, '/v1/end', honestBody);
      record('WE3', 'the same write id, signed afresh', 'recorded-1', `${again.body === honest.body ? 'recorded' : `other(${said(again)})`}-${String(acts.length)}`, 'research 135 §4.4: a nonce is not exactly once, so the write id is, for twice the clock.');
    }

    // WE4. Two phones on one session at once: the second is busy.
    {
      const release = holding();
      const reachedBefore = actsReached;
      const first = writeAs(wA, '/v1/end', endBody('ses_w4', writeId()));
      await until(() => actsReached > reachedBefore);
      const second = await writeAs(wB, '/v1/end', endBody('ses_w4', writeId()));
      release();
      const firstAnswer = await first;
      record('WE4', 'two phones end one session at once', '200:done/200:busy-1', `${said(firstAnswer)}/${said(second)}-${String(acts.filter((a) => a.sessionId === 'ses_w4').length)}`, 'one write in flight per session: the second is told so, and never acts.');
    }

    // WE5. A fourth key in the body.
    {
      const id = writeId();
      const answer = await writeAs(wA, '/v1/end', Buffer.from(JSON.stringify({ batch: false, session: 'ses_w5', write: id, also: 'ses_w6' }), 'utf8'));
      const echoed = bodyOf(answer)['write'];
      record('WE5', 'a body with a fourth key', `200:refused:malformed-echoed-0`, `${said(answer)}-${echoed === id ? 'echoed' : 'not-echoed'}-${String(acts.filter((a) => a.sessionId === 'ses_w5' || a.sessionId === 'ses_w6').length)}`, 'the body is parsed strictly in main: an unknown key refuses it whole, and its well-formed id is echoed.');
    }
    // WE18. Malformed but for a well-formed write id: that id echoed.
    {
      const id = writeId();
      const answer = await writeAs(wA, '/v1/end', Buffer.from(JSON.stringify({ batch: 'no', session: 'ses/w18', write: id }), 'utf8'));
      const b = bodyOf(answer);
      record('WE18', 'a body malformed but for a well-formed write id', `200:refused:malformed-${id}-unreadable`, `${said(answer)}-${String(b['write'])}-${b['sentence'] === 'Your Mac could not read that request. Nothing was done.' ? 'unreadable' : String(b['sentence'])}`, '§14 finding 14: the phone can tell the Mac’s “I could not read that” from an answer to another write.');
    }

    // WE6. A query on /v1/end: refused at the door, never forwarded.
    {
      const before = stats();
      const answer = await writeAs(wA, '/v1/end?session=ses_w1', endBody('ses_w1', writeId()));
      const after = stats();
      record('WE6', 'a query on /v1/end', 'refused-404-route-not-forwarded', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'a write takes no query: everything it says is in its signed body.');
    }
    // WE7. A GET signature on a POST.
    record('WE7', 'a GET signature on a POST', 'refused-404:signature-0', `${verdict(await writeAs(wA, '/v1/end', endBody('ses_w7', writeId()), { signAs: 'GET' }))}:${lastVerify}-${String(acts.filter((a) => a.sessionId === 'ses_w7').length)}`, 'the method is in the signed bytes, so a read’s signature is not a write’s.');
    // WE8. A body over the cap: dropped whole at the door.
    {
      const before = stats();
      const big = Buffer.from(JSON.stringify({ batch: false, session: 's'.repeat(600), write: writeId() }), 'utf8');
      const answer = await writeAs(wA, '/v1/end', big);
      const after = stats();
      record('WE8', 'a body over the end cap', 'refused-404-oversized-not-forwarded', `${verdict(answer)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'each write has its own cap, from its worst legal body.');
    }
    // WE9. A valid signature over another phone's connection.
    record('WE9', 'a write signed by one phone, sent over the other’s connection', 'refused-404:channel-0', `${verdict(await writeAs(wA, '/v1/end', endBody('ses_w9', writeId()), { over: wB }))}:${lastVerify}-${String(acts.filter((a) => a.sessionId === 'ses_w9').length)}`, 'a write needs the phone’s own key at the handshake, like every read.');

    // WE10. A phone removed BEFORE the act: 404, nothing acts.
    {
      removeBeforeWrite = wB.fields.id;
      const answer = await writeAs(wB, '/v1/end', endBody('ses_w10', writeId()));
      record('WE10a', 'a phone removed after its signature held and before the act', 'refused-404-0', `${verdict(answer)}-${String(acts.filter((a) => a.sessionId === 'ses_w10').length)}`, 'the last check before the act asks again whether the phone is paired, with nothing between it and the act.');
      phones = [...phones, wB.fields];
    }
    // WE10b. Removed AFTER the act began: the answer leaves, the act counted once.
    {
      const release = holding();
      const reachedBefore = actsReached;
      const inFlight = writeAs(wB, '/v1/end', endBody('ses_w10b', writeId()));
      await until(() => actsReached > reachedBefore);
      phones = phones.filter((p) => p.id !== wB.fields.id);
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      await new Promise((resolve) => setTimeout(resolve, 50));
      release();
      const answer = await inFlight;
      record('WE10b', 'a phone removed while its End is acting: the answer still leaves whole', '200:done-1', `${said(answer)}-${String(acts.filter((a) => a.sessionId === 'ses_w10b').length)}`, 'after the act nothing replaces the answer, and a revoked socket answering a write finishes it before it is cut.');
      phones = [...phones, wB.fields];
      bind.updatePocketDoor({ pins: pinsOf(phones) });
    }

    // WE12. Main later than the bound: the connection is CUT, never 404.
    {
      const release = holding();
      const before = stats();
      const reachedBefore = actsReached;
      const lateId = writeId();
      const lateBody = endBody('ses_w12', lateId);
      const answer = await writeAs(wA, '/v1/end', lateBody);
      const after = stats();
      release();
      await until(() => actsReached > reachedBefore);
      record('WE12', 'main answers a write later than the bound', 'nosocket-nobytes-cut-1', `${verdict(answer)}-${answer.body === '' && answer.status === 0 ? 'nobytes' : 'BYTES'}-${after.writesCut === before.writesCut + 1 ? 'cut' : `writesCut ${String(after.writesCut - before.writesCut)}`}-${String(acts.filter((a) => a.sessionId === 'ses_w12').length)}`, 'D4: a 404 would say nothing was done, and main may be acting on it; the phone reads “no answer” and re-reads.');
      await new Promise((resolve) => setTimeout(resolve, 20));
      const recorded = await writeAs(wA, '/v1/end', lateBody);
      record('WE12b', 'and the same write id afterwards reads what the act came to, acting nothing again', '200:done-1', `${said(recorded)}-${String(acts.filter((a) => a.sessionId === 'ses_w12').length)}`, 'the ledger recorded the late act.');
    }

    // WE14. A request pipelined on a revoked socket: never forwarded.
    {
      const wP = await allowAnother('a phone that pipelines');
      const release = holding();
      const reachedBefore = actsReached;
      const result = await new Promise<{ bytes: string; closed: boolean; forwardedDuring: number }>((resolve) => {
        const raw = netConnect(localPort, '127.0.0.1');
        openSockets.add(raw);
        raw.on('error', () => undefined);
        const chunks: Buffer[] = [];
        let forwardedDuring = -1;
        const timer = setTimeout(() => done(false), 6_000);
        const done = (closed: boolean): void => {
          clearTimeout(timer);
          raw.destroy();
          resolve({ bytes: Buffer.concat(chunks).toString('utf8'), closed, forwardedDuring });
        };
        raw.once('connect', () => {
          raw.write(proxyHeader('198.51.100.40'));
          const t = tlsConnect({ socket: raw, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false, key: wP.tlsKey, cert: wP.tlsCert ?? '' });
          openSockets.add(t);
          t.on('error', () => undefined);
          t.on('data', (d: Buffer) => chunks.push(d));
          t.on('close', () => done(true));
          t.once('secureConnect', () => {
            const body = endBody('ses_w14', writeId());
            const head = Object.entries(writeHeaders(wP, '/v1/end', body)).map(([k, v]) => `${k}: ${v}`);
            t.write(`POST /v1/end HTTP/1.1\r\nHost: ${HOST}\r\n${head.join('\r\n')}\r\nContent-Length: ${String(body.length)}\r\nConnection: keep-alive\r\n\r\n`);
            t.write(body);
            void (async () => {
              await until(() => actsReached > reachedBefore);
              phones = phones.filter((p) => p.id !== wP.fields.id);
              bind.updatePocketDoor({ pins: pinsOf(phones) });
              await new Promise((r) => setTimeout(r, 50));
              const forwardedAt = stats().forwarded;
              const target = '/v1/blocked';
              const timestamp = String(Date.now());
              const nonce = randomBytes(12).toString('hex');
              const sig = signAsPhone(wP.signPrivate, { method: 'GET', target, bodySha256: createHash('sha256').update(Buffer.alloc(0)).digest('hex'), timestamp, nonce, binding: wP.binding });
              t.write(`GET ${target} HTTP/1.1\r\nHost: ${HOST}\r\n${POCKET_HEADERS.phone}: ${wP.fields.id}\r\n${POCKET_HEADERS.timestamp}: ${timestamp}\r\n${POCKET_HEADERS.nonce}: ${nonce}\r\n${POCKET_HEADERS.signature}: ${sig}\r\n\r\n`);
              await new Promise((r) => setTimeout(r, 100));
              forwardedDuring = stats().forwarded - forwardedAt;
              release();
            })();
          });
        });
      });
      const responses = result.bytes.split('HTTP/1.1 ').length - 1;
      record('WE14', 'a request pipelined on a revoked socket that is still answering a write', '1-response-200-not-forwarded-closed', `${String(responses)}-response-${result.bytes.startsWith('HTTP/1.1 200') ? '200' : 'other'}-${result.forwardedDuring === 0 ? 'not-forwarded' : `forwarded ${String(result.forwardedDuring)}`}-${result.closed ? 'closed' : 'open'}`, 'X10: a revoked socket finishes its write’s answer and takes no further request.');
    }

    // WE15. A READ in flight when its phone is removed: cut at once, no byte,
    // never 404, exactly as at the parent. Read paths only, so the same arm
    // runs unchanged in a parent clone (SPEC §7.7).
    {
      const wR = await allowAnother('a phone removed mid-read');
      let release = (): void => undefined;
      holdRefresh = new Promise<void>((resolve) => {
        release = resolve;
      });
      events.length = 0;
      const heldRead = signedAsk(wR, '/v1/turns?id=ses_talk&limit=2');
      await until(() => events.includes('refresh:ses_talk'));
      const removedAt = Date.now();
      phones = phones.filter((p) => p.id !== wR.fields.id);
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      const answer = await heldRead;
      const tookMs = Date.now() - removedAt;
      release();
      holdRefresh = null;
      record('WE15', 'a read in flight when its phone is removed', 'nosocket-nobytes-at-once', `${verdict(answer)}-${answer.body === '' && answer.status === 0 ? 'nobytes' : 'BYTES'}-${tookMs < 1_000 ? 'at-once' : `after ${String(tookMs)} ms`}`, '§14 finding 22: only a socket answering a WRITE finishes first; a removed phone’s read is cut at once, as it always was, and never told 404.');
    }

    // WE13. The unpair the fix round took out is NO ROUTE: a paired phone's
    // signed POST to it is refused `route` at the door and never forwarded,
    // and the phone stays paired and reads (build/p317/SPEC.md "§Fix round").
    {
      const wU = await allowAnother('a phone that asks to unpair itself');
      const before = stats();
      const answer = await writeAs(wU, '/v1/unpair', Buffer.from(JSON.stringify({ write: writeId() }), 'utf8'));
      const after = stats();
      record('WE13', 'a signed POST to /v1/unpair, the write the fix round took out', 'refused-404-route-not-forwarded-paired', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}-${phones.some((p) => p.id === wU.fields.id) ? 'paired' : 'REMOVED'}`, 'the phone forgets itself alone, as before this phase; nothing on the door removes a phone but Remove on the Mac.');
      record('WE13b', 'and the same phone still reads', '200', String((await signedAsk(wU, '/v1/blocked')).status), 'nothing was dropped, so its key still completes a handshake and its signature still holds.');
    }

    // WE16. A duplicate of a write still in flight, answered while the door
    // begins to stop: its busy is marked and NOT replaced by 404.
    {
      const release = holding();
      const reachedBefore = actsReached;
      const dupId = writeId();
      const dupBody = endBody('ses_w16', dupId);
      const first = writeAs(wA, '/v1/end', dupBody);
      await until(() => actsReached > reachedBefore);
      stopAfterWrite = 'arm';
      const dup = await writeAs(wA, '/v1/end', dupBody);
      release();
      const firstAnswer = await first;
      const stopping = stopAfterWrite;
      stopAfterWrite = null;
      if (stopping !== null && stopping !== 'arm') await stopping;
      doorStarted = false;
      record('WE16', 'a duplicate of an in-flight write id while the door stops', '200:busy/200:done-1', `${said(dup)}/${said(firstAnswer)}-${String(acts.filter((a) => a.sessionId === 'ses_w16').length)}`, '§14 finding 9: the duplicate’s write may be acting, so a 404 would be false.');
      await restart();

      // WE17. A recorded hit for a write that acted, answered while the door stops.
      stopAfterWrite = 'arm';
      const hit = await writeAs(wA, '/v1/end', dupBody);
      const stopping2 = stopAfterWrite;
      stopAfterWrite = null;
      if (stopping2 !== null && stopping2 !== 'arm') await stopping2;
      doorStarted = false;
      record('WE17', 'a recorded hit for a write that acted, while the door stops', `recorded-1`, `${hit.status === 200 && hit.body === firstAnswer.body ? 'recorded' : said(hit)}-${String(acts.filter((a) => a.sessionId === 'ses_w16').length)}`, '§14 finding 9: the recorded answer speaks for an act that happened, and is never replaced.');
      await restart();
    }

    // WE11. The door begins to stop AFTER the act: the answer is 200, not 404.
    {
      const release = holding();
      const reachedBefore = actsReached;
      const inFlight = writeAs(wA, '/v1/end', endBody('ses_w11', writeId()));
      await until(() => actsReached > reachedBefore);
      const stopping = bind.stopPocketDoor();
      release();
      const answer = await inFlight;
      await stopping;
      doorStarted = false;
      record('WE11', 'the door switched off just after the act', '200:done-1', `${said(answer)}-${String(acts.filter((a) => a.sessionId === 'ses_w11').length)}`, 'D4: after the act nothing replaces the answer, whatever the door is doing.');
      await restart();
      record('WE11b', 'and the door that starts again reads, after three stops and three new processes', 'ok-4', `${verdict(await signedAsk(good, '/v1/blocked'))}-${String(doorSpawn.doors.length)}`, 'the arms above stopped the door three times; the control is that each stop happened and the door answers again.');
    }

    // -----------------------------------------------------------------------
    // PHASE 318 (build/p318/SPEC.md §6.2): the reply's two writes, on the same
    // door, through the same write path, ledger and claims, over the recording
    // fake whose `choose` and `say` ask the `still` they were handed.
    // -----------------------------------------------------------------------
    {
      const QID = '0123456789abcdef-12';
      const MARK = 'a1b2c3d4e5f6';
      const chooseBody = (session: string, write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ mark: MARK, marker: '1', question: QID, session, write, ...over }), 'utf8');
      const sayBody = (session: string, write: string, text: unknown = 'hello phone'): Buffer =>
        Buffer.from(JSON.stringify({ session, text, write }), 'utf8');
      /** The say body as Swift's `JSONEncoder` writes it: sorted keys, `/` as `\/`. */
      const swiftSayBody = (session: string, write: string, text: string): Buffer =>
        Buffer.from(JSON.stringify({ session, text, write }).split('/').join('\\/'), 'utf8');
      const callsOn = (sessionId: string): number => replies.filter((r) => r.sessionId === sessionId).length;
      const echoOf = (answer: Answer): string => String(bodyOf(answer)['write']);

      // RW1. An honest press: done, one call, exactly its four fields.
      const pressId = writeId();
      const pressBody = chooseBody('ses_r1', pressId, { marker: '2' });
      const pressHeaders = writeHeaders(wA, '/v1/choose', pressBody);
      const press = await ask('POST', '/v1/choose', pressHeaders, pressBody, { as: wA });
      const pressed = replies.find((r) => r.sessionId === 'ses_r1');
      record('RW1', 'an honest press over the phone’s own connection', '200:done-1-exact', `${said(press)}-${String(callsOn('ses_r1'))}-${pressed !== undefined && pressed.verb === 'choose' && JSON.stringify(pressed.input) === JSON.stringify({ sessionId: 'ses_r1', question: QID, mark: MARK, marker: '2' }) ? 'exact' : 'other'}`, 'a press reaches main’s one write path with the question id, the mark and the marker the phone was shown, and nothing else.');
      const pressEcho = bodyOf(press);
      record('RW1b', 'its answer names the verb choose and echoes the write id', `choose-${pressId}-5`, `${String(pressEcho['verb'])}-${String(pressEcho['write'])}-${String(Object.keys(pressEcho).length)}`, 'the phone accepts an answer only for the write and the verb it sent.');

      // RW2. An honest message, its words holding `/`, a quote, a line feed and
      // an emoji, written the Swift way: done, one call, the words exact.
      const words = `/review "this" please${String.fromCharCode(0x0a)}then !ls ${String.fromCodePoint(0x1f44d)}`;
      const sayId = writeId();
      const saidBody = swiftSayBody('ses_r2', sayId, words);
      const sayHeaders = writeHeaders(wA, '/v1/say', saidBody);
      const say = await ask('POST', '/v1/say', sayHeaders, saidBody, { as: wA });
      const sent = replies.find((r) => r.sessionId === 'ses_r2');
      record('RW2', 'an honest message, written the Swift way, over the phone’s own connection', '200:done-1-exact', `${said(say)}-${String(callsOn('ses_r2'))}-${sent !== undefined && sent.verb === 'say' && (sent.input as PocketSayInput).text === words ? 'exact' : 'other'}`, 'the words reach main byte for byte: `\\/` is the same `/`, and nothing is trimmed or normalized.');

      // RW3. The same bytes again: the nonce is spent.
      record('RW3', 'a press and a message, the same bytes again', 'refused-404:replay/refused-404:replay-1-1', `${verdict(await ask('POST', '/v1/choose', pressHeaders, pressBody, { as: wA }))}:${lastVerify}/${verdict(await ask('POST', '/v1/say', sayHeaders, saidBody, { as: wA }))}:${lastVerify}-${String(callsOn('ses_r1'))}-${String(callsOn('ses_r2'))}`, 'a signed request is spent once, whatever it carries.');

      // RW4. The same write id under a fresh nonce: the ledger answers, nothing is typed again.
      {
        const againPress = await writeAs(wA, '/v1/choose', pressBody);
        const againSay = await writeAs(wA, '/v1/say', saidBody);
        record('RW4', 'the same write id, signed afresh, for a press and for a message', 'recorded/recorded-1-1', `${againPress.body === press.body ? 'recorded' : `other(${said(againPress)})`}/${againSay.body === say.body ? 'recorded' : `other(${said(againSay)})`}-${String(callsOn('ses_r1'))}-${String(callsOn('ses_r2'))}`, 'research 135 §4.4 A8: the same paste sent twice was submitted twice, so the write id makes a message happen once.');
      }

      // RW5. The same write id under ANOTHER verb: its own write (D4).
      {
        const answer = await writeAs(wA, '/v1/choose', chooseBody('ses_r5', sayId));
        record('RW5', 'the say’s write id sent again as a press', `200:done-choose-${sayId}-1`, `${said(answer)}-${String(bodyOf(answer)['verb'])}-${echoOf(answer)}-${String(callsOn('ses_r5'))}`, 'the ledger keys on the verb, so one verb’s recorded answer never stands in for another verb’s write.');
      }

      // RW6. An End and a message on one session at once: the second is busy.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const ending = writeAs(wA, '/v1/end', endBody('ses_r6', writeId()));
        await until(() => actsReached > reachedBefore);
        const message = await writeAs(wB, '/v1/say', sayBody('ses_r6', writeId()));
        release();
        const ended = await ending;
        record('RW6', 'an End and a message on one session at once', '200:done/200:busy-unmarked-0', `${said(ended)}/${said(message)}-${message.status === 200 && bodyOf(message)['outcome'] === 'busy' ? 'unmarked' : 'other'}-${String(callsOn('ses_r6'))}`, 'one write in flight per session ACROSS verbs: a message can never land while End is ending the same session.');
      }

      // RW7. Every malformed body: 200 refused malformed, the id echoed, no call.
      {
        const shapes: [string, string, '/v1/choose' | '/v1/say', (id: string) => Buffer][] = [
          ['RW7a', 'a press with a sixth key', '/v1/choose', (id) => chooseBody('ses_r7', id, { session2: 'ses_r7b' })],
          ['RW7b', 'a press with no mark', '/v1/choose', (id) => Buffer.from(JSON.stringify({ marker: '1', question: QID, session: 'ses_r7', write: id }), 'utf8')],
          ['RW7c', 'a press whose question is 15 hex', '/v1/choose', (id) => chooseBody('ses_r7', id, { question: '0123456789abcde-12' })],
          ['RW7d', 'a press whose question count has a leading zero', '/v1/choose', (id) => chooseBody('ses_r7', id, { question: '0123456789abcdef-012' })],
          ['RW7e', 'a press whose mark is 11 hex', '/v1/choose', (id) => chooseBody('ses_r7', id, { mark: MARK.slice(1) })],
          ['RW7f', 'a press whose mark is 13 hex', '/v1/choose', (id) => chooseBody('ses_r7', id, { mark: `${MARK}0` })],
          ['RW7g', 'a press whose mark is upper case', '/v1/choose', (id) => chooseBody('ses_r7', id, { mark: MARK.toUpperCase() })],
          ['RW7h', 'a press whose marker is 0', '/v1/choose', (id) => chooseBody('ses_r7', id, { marker: '0' })],
          ['RW7i', 'a press whose marker is 10', '/v1/choose', (id) => chooseBody('ses_r7', id, { marker: '10' })],
          ['RW7j', 'a press whose marker is a', '/v1/choose', (id) => chooseBody('ses_r7', id, { marker: 'a' })],
          ['RW7k', 'a message with a fourth key', '/v1/say', (id) => Buffer.from(JSON.stringify({ session: 'ses_r7', text: 'hi', write: id, also: 'ses_r7b' }), 'utf8')],
          ['RW7l', 'a message with no text', '/v1/say', (id) => Buffer.from(JSON.stringify({ session: 'ses_r7', write: id }), 'utf8')],
          ['RW7m', 'a message whose text is a number', '/v1/say', (id) => sayBody('ses_r7', id, 7)],
          ['RW7n', 'a message whose text is an array', '/v1/say', (id) => sayBody('ses_r7', id, ['hi'])]
        ];
        for (const [n, name, target, bodyFor] of shapes) {
          const id = writeId();
          const answer = await writeAs(wA, target, bodyFor(id));
          const b = bodyOf(answer);
          record(n, name, `200:refused:malformed-${id}-unreadable-0`, `${said(answer)}-${echoOf(answer)}-${b['sentence'] === POCKET_WRITE_SENTENCES.unreadable ? 'unreadable' : String(b['sentence'])}-${String(callsOn('ses_r7') + callsOn('ses_r7b'))}`, 'each body is parsed strictly in main by its own verb: anything else refuses it whole, and its well-formed id is echoed.');
        }
      }

      // RW8. A message over the say cap: dropped whole at the door. And one of
      // 4,096 control characters, 24,771 bytes escaped, is NOT dropped: the Mac
      // must answer it in words (D3).
      {
        const before = stats();
        const big = sayBody('ses_r8', writeId(), 'x'.repeat(POCKET_WRITE_BODY_CAPS.say));
        const answer = await writeAs(wA, '/v1/say', big);
        const after = stats();
        record('RW8', `a message body over the say cap (${String(big.length)} bytes)`, 'refused-404-oversized-not-forwarded-0', `${verdict(answer)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}-${String(callsOn('ses_r8'))}`, 'the say cap is 32,768 and a body over it never reaches main.');
        const controls = sayBody('ses_r8b', writeId(), String.fromCharCode(0x01).repeat(4_096));
        const reached = await writeAs(wA, '/v1/say', controls);
        const span = controls.length > POCKET_WRITE_BODY_CAPS.end * 16 && controls.length <= POCKET_WRITE_BODY_CAPS.say ? 'past-16k-under-say-cap' : `${String(controls.length)} bytes`;
        record('RW8b', `a message of 4,096 control characters (${String(controls.length)} bytes escaped)`, 'past-16k-under-say-cap-200:done-1', `${span}-${said(reached)}-${String(callsOn('ses_r8b'))}`, 'D3, §Revision R10: past the 16,384 an earlier draft named and under the say cap, so it reaches main, whose text rules answer it in words; the fake here answers done.');
      }

      // RW9. A query on /v1/say: refused at the door, never forwarded.
      {
        const before = stats();
        const answer = await writeAs(wA, '/v1/say?session=ses_r9', sayBody('ses_r9', writeId()));
        const after = stats();
        record('RW9', 'a query on /v1/say', 'refused-404-route-not-forwarded', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'a write takes no query: everything it says, the words included, is in its signed body.');
      }

      // RW10. A GET signature on a POST, and a press's signature on a message.
      record('RW10', 'a GET signature on POST /v1/choose', 'refused-404:signature-0', `${verdict(await writeAs(wA, '/v1/choose', chooseBody('ses_r10', writeId()), { signAs: 'GET' }))}:${lastVerify}-${String(callsOn('ses_r10'))}`, 'the method is in the signed bytes.');
      {
        const body = sayBody('ses_r10b', writeId());
        const answer = await ask('POST', '/v1/say', writeHeaders(wA, '/v1/choose', body), body, { as: wA });
        record('RW10b', 'a body signed for /v1/choose, sent to /v1/say', 'refused-404:signature-0', `${verdict(answer)}:${lastVerify}-${String(callsOn('ses_r10b'))}`, 'the path is in the signed bytes, so one write’s signature is never another’s.');
      }

      // RW11. A valid signature over another phone's connection.
      record('RW11', 'a message signed by one phone, sent over the other’s connection', 'refused-404:channel-0', `${verdict(await writeAs(wA, '/v1/say', sayBody('ses_r11', writeId()), { over: wB }))}:${lastVerify}-${String(callsOn('ses_r11'))}`, 'a write needs the phone’s own key at the handshake.');

      // RW12. A phone removed BEFORE the act: 404, the verb never asked.
      {
        removeBeforeWrite = wB.fields.id;
        const answer = await writeAs(wB, '/v1/choose', chooseBody('ses_r12', writeId()));
        record('RW12a', 'a phone removed after its signature held and before the press', 'refused-404-0', `${verdict(answer)}-${String(callsOn('ses_r12'))}`, 'the last check before the act asks again whether the phone is paired.');
        phones = [...phones, wB.fields];
      }
      // RW12b. Removed WHILE the verb reads: the verb's own final check sees it.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const inFlight = writeAs(wB, '/v1/say', sayBody('ses_r12b', writeId()));
        await until(() => actsReached > reachedBefore);
        phones = phones.filter((p) => p.id !== wB.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setTimeout(resolve, 50));
        release();
        const answer = await inFlight;
        const asked = replies.find((r) => r.sessionId === 'ses_r12b');
        record('RW12b', 'a phone removed while its message is being read: refused stopped, 200, never a 404', '200:refused:stopped-acted-still-false-1', `${said(answer)}-${answer.status === 200 ? 'acted' : 'not-acted'}-still-${String(asked?.still)}-${String(callsOn('ses_r12b'))}`, 'D5: the door’s last check is handed to the verb as `still`, and the verb asks it again before it types; a 404 would say nothing was asked when the write path had already started the verb.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
      }

      // RW13. Main later than the bound: the connection is CUT, never 404.
      {
        const release = holding();
        const before = stats();
        const lateBody = chooseBody('ses_r13', writeId());
        const answer = await writeAs(wA, '/v1/choose', lateBody);
        const after = stats();
        release();
        await until(() => replies.some((r) => r.sessionId === 'ses_r13'));
        record('RW13', 'main answers a press later than the bound', 'nosocket-nobytes-cut-1', `${verdict(answer)}-${answer.body === '' && answer.status === 0 ? 'nobytes' : 'BYTES'}-${after.writesCut === before.writesCut + 1 ? 'cut' : `writesCut ${String(after.writesCut - before.writesCut)}`}-${String(callsOn('ses_r13'))}`, 'D4: main may be pressing now, so the phone reads “no answer” and reads the session again.');
        await new Promise((resolve) => setTimeout(resolve, 20));
        const recorded = await writeAs(wA, '/v1/choose', lateBody);
        record('RW13b', 'and the same write id afterwards reads what the press came to, pressing nothing again', '200:done-1', `${said(recorded)}-${String(callsOn('ses_r13'))}`, 'the ledger recorded the late press.');
      }

      // RW14. The door begins to stop WHILE a message is read: the verb's own
      // check sees it, and the answer is 200 and never replaced.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const inFlight = writeAs(wA, '/v1/say', sayBody('ses_r14', writeId()));
        await until(() => actsReached > reachedBefore);
        const stopping = bind.stopPocketDoor();
        release();
        const answer = await inFlight;
        await stopping;
        doorStarted = false;
        const asked = replies.find((r) => r.sessionId === 'ses_r14');
        record('RW14', 'the door switched off while a message is being read', '200:refused:stopped-still-false-1', `${said(answer)}-still-${String(asked?.still)}-${String(callsOn('ses_r14'))}`, 'D5 and D4: the stopping door is in `still`, so nothing is typed, and after the act nothing replaces the answer.');
        await restart();
        record('RW14b', 'and the door that starts again reads', 'ok-5', `${verdict(await signedAsk(good, '/v1/blocked'))}-${String(doorSpawn.doors.length)}`, 'the control: the stop happened and the door answers again.');
      }

      // RW15. A composer with no reply reader serves the empty offer, field by field.
      {
        const detail = (bodyOf(await signedAsk(good, '/v1/session?id=ses_1')) as { session?: { reply?: unknown } }).session;
        record('RW15', '/v1/session on a door with no reply reader', JSON.stringify(POCKET_NO_REPLY), JSON.stringify(detail?.reply), 'absent reads the empty offer: no button and no box, which is what this phase does on every agent it does not serve.');
        const list = bodyOf(await signedAsk(good, '/v1/blocked')) as { rows?: Record<string, unknown>[]; others?: Record<string, unknown>[] };
        const carrying = [...(list.rows ?? []), ...(list.others ?? [])].filter((row) => 'reply' in row).length;
        record('RW15b', 'and /v1/blocked’s rows carry no reply', '0', String(carrying), 'D18: the reply is on /v1/session alone; the list answers do not change.');
      }
    }

    // -----------------------------------------------------------------------
    // PHASE 337 (build/p337/SPEC.md §6.2): the Screen's read, over the fake
    // watcher, through the SHIPPING route; and its keys, through the same
    // shipping write path, ledger and claims, over the recording fake.
    // -----------------------------------------------------------------------
    {
      const asksOn = (sessionId: string): number => screenAsks.filter((a) => a.sessionId === sessionId).length;

      // SC1. An honest read, and an honest long poll that is already current.
      {
        const before = asksOn('ses_talk');
        const answer = await signedAsk(good, '/v1/screen?id=ses_talk');
        const b = bodyOf(answer) as { sessionId?: string; screen?: { lines?: unknown }; styledBytes?: unknown };
        record('SC1', 'an honest screen read over the phone’s own connection', 'ok-1-ses_talk-composed', `${verdict(answer)}-${String(asksOn('ses_talk') - before)}-${String(b.sessionId)}-${'styledBytes' in b || b.screen === undefined ? 'RAW' : 'composed'}`, 'the read reaches the watcher once, and the shipping route copies its answer field by field, so a field the contract does not name never leaves.');
        const poll = await signedAsk(good, `/v1/screen?id=ses_talk&since=${SCREEN_REV}`);
        const asked = screenAsks.at(-1);
        record('SC1b', 'a long poll naming the revision it holds', `ok-unchanged-${SCREEN_REV}`, `${verdict(poll)}-${bodyOf(poll)['unchanged'] === true && bodyOf(poll)['screen'] === null ? 'unchanged' : 'other'}-${String(asked?.since)}`, 'the watcher is handed the phone’s revision, and an unchanged answer carries nothing else.');
      }

      // SC2. Every malformed query: 404, and the watcher never asked.
      {
        const queries: [string, string, string][] = [
          ['SC2a', 'a since of 11 hex', `id=ses_talk&since=${SCREEN_REV.slice(1)}`],
          ['SC2b', 'a since of 13 hex', `id=ses_talk&since=${SCREEN_REV}0`],
          ['SC2c', 'a since in upper case', `id=ses_talk&since=${SCREEN_REV.toUpperCase()}`],
          ['SC2d', 'since twice', `id=ses_talk&since=${SCREEN_REV}&since=${SCREEN_REV}`],
          ['SC2e', 'an unknown parameter, a size', 'id=ses_talk&cols=80'],
          ['SC2f', 'no id', `since=${SCREEN_REV}`],
          ['SC2g', 'id twice', 'id=ses_talk&id=ses_1'],
          ['SC2h', 'an id nobody has', 'id=ses_nobody']
        ];
        for (const [n, name, query] of queries) {
          const before = screenAsks.length;
          const answer = await signedAsk(good, `/v1/screen?${query}`);
          record(n, `/v1/screen with ${name}`, 'refused-404:ok-never-asked', `${verdict(answer)}:${lastVerify}-${screenAsks.length === before ? 'never-asked' : 'ASKED'}`, 'D2: the query names one session and the revision the phone holds, and anything else is answered as an unknown id, before the watcher is asked; the signature held, so the refusal is main’s.');
        }
        const before = stats();
        const posted = await writeAs(good, '/v1/screen', Buffer.from('{}', 'utf8'));
        const after = stats();
        record('SC2i', 'a POST to /v1/screen', 'refused-404-route-not-forwarded', `${verdict(posted)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'the Screen is a GET and nothing else; the closed table has no POST at its path.');
      }

      // SC3. A poll held while its phone is Removed: cut at once, and no screen
      // byte leaves after the Remove (the listener destroys a revoked socket with
      // no write in flight, and refusal 7 asks the phone again after main answers).
      {
        const wS = await allowAnother('a phone removed mid-poll');
        let release = (): void => undefined;
        screenHold = {
          kind: 'release',
          promise: new Promise<void>((resolve) => {
            release = resolve;
          })
        };
        const before = screenAsks.length;
        const held = signedAsk(wS, `/v1/screen?id=ses_talk&since=${SCREEN_REV}`);
        await until(() => screenAsks.length > before);
        const removedAt = Date.now();
        phones = phones.filter((p) => p.id !== wS.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        const answer = await held;
        const tookMs = Date.now() - removedAt;
        release();
        screenHold = { kind: 'none' };
        await nap(20);
        record('SC3', 'a screen poll held while its phone is Removed', 'nosocket-nobytes-at-once', `${verdict(answer)}-${answer.body === '' && answer.status === 0 ? 'nobytes' : 'BYTES'}-${tookMs < 1_000 ? 'at-once' : `after ${String(tookMs)} ms`}`, 'his Remove wins over a poll held open: no screen of his leaves for a phone he took away.');
      }

      // SC4. A poll held while the door stops: ended by `closing()`, and nothing
      // is answered after the stop's join.
      {
        const hold: ScreenHold = { kind: 'until-closing', seen: false };
        screenHold = hold;
        const before = screenAsks.length;
        let settledAt = 0;
        const held = signedAsk(good, `/v1/screen?id=ses_talk&since=${SCREEN_REV}`).then((a) => {
          settledAt = Date.now();
          return a;
        });
        await until(() => screenAsks.length > before);
        const report = await bind.stopPocketDoor();
        const joinedAt = Date.now();
        const answer = await held;
        screenHold = { kind: 'none' };
        doorStarted = false;
        const ended = answer.status === 404 || answer.status === 0 ? 'ended' : `answered-${String(answer.status)}`;
        record('SC4', 'a screen poll held while the door stops', 'ended-closing-seen-joined-by-the-join', `${ended}-${hold.seen ? 'closing-seen' : 'CLOSING-NOT-SEEN'}-${report.joined ? 'joined' : 'NOT-JOINED'}-${settledAt <= joinedAt + 250 ? 'by-the-join' : `after the join by ${String(settledAt - joinedAt)} ms`}`, 'D3: a held poll asks `closing()` on its own timer, so it ends inside the stop’s join rather than holding the door open.');
        await restart();
        record('SC4b', 'and the door that starts again answers the Screen', 'ok', verdict(await signedAsk(good, '/v1/screen?id=ses_talk')), 'the control: the stop happened and the door answers again.');
      }

      // SC5. Main holds a screen answer past the bound: the door's 404, on a
      // KEPT connection that then answers the next request whole, and the late
      // answer never reaches the phone.
      {
        screenHold = { kind: 'past-bound', ms: HOSTILE_ANSWER_MS + 500 };
        const line = await keptLine(good);
        const first = await line.send(`/v1/screen?id=ses_talk&since=${SCREEN_REV}`, 6_000);
        screenHold = { kind: 'none' };
        const second = await line.send('/v1/blocked', 3_000);
        await nap(HOSTILE_ANSWER_MS);
        const stray = line.unread();
        line.close();
        record('SC5', 'a screen answer main holds past the bound, on a kept connection', 'refused-404-then-ok-same-line-no-stray-bytes', `${first === null ? 'nothing' : `refused-${String(first.status)}`}-then-${second === null ? 'nothing' : second.status === 200 ? 'ok' : String(second.status)}-${line.handshakes() === 1 ? 'same-line' : `${String(line.handshakes())} lines`}-${stray === 0 ? 'no-stray-bytes' : `${String(stray)} stray bytes`}`, 'D3 and D25: the door answers 404 at its own bound and keeps the connection, and main’s late answer is dropped rather than written onto the next request’s line.');
      }

      // ---------------------------------------------------------------------
      // The keys (D17, D24, D43).
      // ---------------------------------------------------------------------
      const KQID = '0123456789abcdef-3';
      const keysBody = (session: string, write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ dialog: null, keys: [{ t: 'ls' }], session, turn: KQID, write, ...over }), 'utf8');
      const keysOn = (sessionId: string): number => keyed.filter((k) => k.sessionId === sessionId).length;
      const echoOf = (answer: Answer): string => String(bodyOf(answer)['write']);

      // SK1. An honest keys write: done, one call, exactly its four fields.
      const keysId = writeId();
      const honestKeys = keysBody('ses_k1', keysId, { keys: [{ k: 'BSpace' }, { t: 'x' }], dialog: 'a1b2c3d4e5f6' });
      const keysHeaders = writeHeaders(wA, '/v1/keys', honestKeys);
      const typed = await ask('POST', '/v1/keys', keysHeaders, honestKeys, { as: wA });
      {
        const got = keyed.find((k) => k.sessionId === 'ses_k1');
        const exact =
          got !== undefined &&
          JSON.stringify(got.input) === JSON.stringify({ sessionId: 'ses_k1', keys: [{ k: 'BSpace' }, { t: 'x' }], turn: KQID, dialog: 'a1b2c3d4e5f6' });
        record('SK1', 'an honest keys write, BSpace and text together', '200:done-1-exact', `${said(typed)}-${String(keysOn('ses_k1'))}-${exact ? 'exact' : 'other'}`, 'the keys reach main’s one write path with the items, the turn and the mark the phone sent, and nothing else; BSpace may share a write with text (D17).');
        const echo = bodyOf(typed);
        record('SK1b', 'its answer names the verb keys and echoes the write id', `keys-${keysId}-5`, `${String(echo['verb'])}-${String(echo['write'])}-${String(Object.keys(echo).length)}`, 'the phone accepts an answer only for the write and the verb it sent.');
      }
      record('SK2', 'the same keys bytes again', 'refused-404:replay-1', `${verdict(await ask('POST', '/v1/keys', keysHeaders, honestKeys, { as: wA }))}:${lastVerify}-${String(keysOn('ses_k1'))}`, 'a signed request is spent once, whatever it carries.');
      {
        const again = await writeAs(wA, '/v1/keys', honestKeys);
        record('SK3', 'the same keys write id, signed afresh', 'recorded-1', `${again.body === typed.body ? 'recorded' : `other(${said(again)})`}-${String(keysOn('ses_k1'))}`, 'D24: the write id makes a keys write happen at most once, so a retried batch types nothing twice.');
      }

      // SK4. Every malformed body: 200 refused malformed, the id echoed, no call.
      {
        const shapes: [string, string, Record<string, unknown>][] = [
          ['SK4a', '65 items', { keys: Array.from({ length: 65 }, () => ({ t: 'a' })) }],
          ['SK4b', 'an item with two keys', { keys: [{ t: 'a', k: 'Enter' }] }],
          ['SK4c', 'the name M-x', { keys: [{ k: 'M-x' }] }],
          ['SK4d', 'the name F1', { keys: [{ k: 'F1' }] }],
          ['SK4e', 'the name C-Up', { keys: [{ k: 'C-Up' }] }],
          ['SK4f', 'the name C-c;', { keys: [{ k: 'C-c;' }] }],
          ['SK4g', 'a text that is not a string', { keys: [{ t: 7 }] }],
          ['SK4h', 'a sixth top-level key', { cols: 80 }],
          ['SK4i', 'text then Enter in one write', { keys: [{ t: 'a' }, { k: 'Enter' }] }],
          ['SK4j', 'Escape then text in one write', { keys: [{ k: 'Escape' }, { t: 'b' }] }],
          ['SK4k', 'Up twice in one write', { keys: [{ k: 'Up' }, { k: 'Up' }] }]
        ];
        for (const [n, name, over] of shapes) {
          const id = writeId();
          const answer = await writeAs(wA, '/v1/keys', keysBody('ses_k4', id, over));
          const b = bodyOf(answer);
          record(n, `a keys body with ${name}`, `200:refused:malformed-${id}-unreadable-0`, `${said(answer)}-${echoOf(answer)}-${b['sentence'] === POCKET_WRITE_SENTENCES.unreadable ? 'unreadable' : String(b['sentence'])}-${String(keysOn('ses_k4'))}`, 'D17: an item is exactly one text or one of the 35 names, and a named key other than BSpace is its write’s only item, because Escape then a key in one read is Meta.');
        }
        const control = await writeAs(wA, '/v1/keys', keysBody('ses_k4z', writeId(), { keys: [{ k: 'BSpace' }, { t: 'x' }] }));
        record('SK4z', 'the control: BSpace then text in one write', '200:done-1', `${said(control)}-${String(keysOn('ses_k4z'))}`, 'BSpace is a single 7f, so a composition rewrite stays one write; a door that refused this would refuse CJK typing.');
      }

      // SK5. Over the keys cap: dropped whole at the door. The worst legal body
      // (1,024 C0 bytes and 63 BSpace items, 7,359 bytes) is NOT dropped.
      {
        const before = stats();
        const big = keysBody('ses_k5', writeId(), { keys: [{ t: 'x'.repeat(POCKET_WRITE_BODY_CAPS.keys) }] });
        const answer = await writeAs(wA, '/v1/keys', big);
        const after = stats();
        record('SK5', `a keys body over the cap (${String(big.length)} bytes)`, 'refused-404-oversized-not-forwarded-0', `${verdict(answer)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}-${String(keysOn('ses_k5'))}`, 'the keys cap is 16,384 and a body over it never reaches main.');
        const worst = keysBody('ses_k5b', writeId(), {
          keys: [{ t: String.fromCharCode(0x01).repeat(1_024) }, ...Array.from({ length: 63 }, () => ({ k: 'BSpace' }))]
        });
        const reached = await writeAs(wA, '/v1/keys', worst);
        record('SK5b', `the worst legal keys body (${String(worst.length)} bytes escaped)`, 'under-cap-200:done-1', `${worst.length <= POCKET_WRITE_BODY_CAPS.keys ? 'under-cap' : 'OVER'}-${said(reached)}-${String(keysOn('ses_k5b'))}`, '§14 M15: it must reach main, whose text rules answer it in words; the fake here answers done.');
      }

      // SK6 to SK8. A query, a GET signature, another phone's connection.
      {
        const before = stats();
        const answer = await writeAs(wA, '/v1/keys?session=ses_k6', keysBody('ses_k6', writeId()));
        const after = stats();
        record('SK6', 'a query on /v1/keys', 'refused-404-route-not-forwarded', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'a write takes no query: everything it says is in its signed body.');
      }
      record('SK7', 'a GET signature on POST /v1/keys', 'refused-404:signature-0', `${verdict(await writeAs(wA, '/v1/keys', keysBody('ses_k7', writeId()), { signAs: 'GET' }))}:${lastVerify}-${String(keysOn('ses_k7'))}`, 'the method is in the signed bytes.');
      record('SK8', 'keys signed by one phone, sent over the other’s connection', 'refused-404:channel-0', `${verdict(await writeAs(wA, '/v1/keys', keysBody('ses_k8', writeId()), { over: wB }))}:${lastVerify}-${String(keysOn('ses_k8'))}`, 'a write needs the phone’s own key at the handshake.');

      // SK9. An End and keys on one session at once: the keys are busy.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const ending = writeAs(wB, '/v1/end', endBody('ses_k9', writeId()));
        await until(() => actsReached > reachedBefore);
        const keys = await writeAs(wA, '/v1/keys', keysBody('ses_k9', writeId()));
        release();
        const ended = await ending;
        record('SK9', 'an End and keys on one session at once', '200:done/200:busy-unmarked-0', `${said(ended)}/${said(keys)}-${keys.status === 200 && bodyOf(keys)['outcome'] === 'busy' ? 'unmarked' : 'other'}-${String(keysOn('ses_k9'))}`, 'one write in flight per session ACROSS verbs: no key lands while End is ending the same session.');
      }

      // SK10. A phone removed before the act (404) and during it (refused stopped).
      {
        removeBeforeWrite = wB.fields.id;
        const answer = await writeAs(wB, '/v1/keys', keysBody('ses_k10', writeId()));
        record('SK10a', 'a phone removed after its signature held and before the keys act', 'refused-404-0', `${verdict(answer)}-${String(keysOn('ses_k10'))}`, 'the last check before the act asks again whether the phone is paired.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
      }
      {
        const release = holding();
        const reachedBefore = actsReached;
        const inFlight = writeAs(wB, '/v1/keys', keysBody('ses_k10b', writeId()));
        await until(() => actsReached > reachedBefore);
        phones = phones.filter((p) => p.id !== wB.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await nap(50);
        release();
        const answer = await inFlight;
        const asked = keyed.find((k) => k.sessionId === 'ses_k10b');
        record('SK10b', 'a phone removed while its keys are being read: refused stopped, 200, never a 404', '200:refused:stopped-still-false-1', `${said(answer)}-still-${String(asked?.still)}-${String(keysOn('ses_k10b'))}`, 'D21: the door’s last check is handed to the keys verb as `still`, and it asks it again before it types.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
      }

      // SK11. Twenty done keys writes on one session in two seconds: ONE log
      // line (D43), and a refusal among them on its own line.
      {
        const from = logged.length;
        const startedAt = Date.now();
        const outcomes: string[] = [];
        for (let i = 0; i < 20; i += 1) {
          if (i === 10) keysAnswer = { outcome: 'refused', reason: 'changed', sentence: 'The question on this session changed since your terminal was drawn. Nothing was typed.' };
          outcomes.push(said(await writeAs(wA, '/v1/keys', keysBody('ses_k20', writeId(), { keys: [{ t: `canary-p337-${String(i)}` }] }))));
        }
        const tookMs = Date.now() - startedAt;
        const lines = logged.slice(from);
        const doneLines = lines.filter((l) => l.includes("the phone's keys: done")).length;
        const refusedLines = lines.filter((l) => l.includes("the phone's keys: refused")).length;
        const doneAnswers = outcomes.filter((o) => o === '200:done').length;
        record('SK11', 'twenty keys writes on one session in two seconds, one of them refused', '19-done-1-refused-1-done-line-1-refused-line-in-2s', `${String(doneAnswers)}-done-${String(outcomes.length - doneAnswers)}-refused-${String(doneLines)}-done-line-${String(refusedLines)}-refused-line-${tookMs <= 2_000 ? 'in-2s' : `in ${String(tookMs)} ms`}`, 'D43: a phone typing would otherwise rotate his diagnosis log out in about twenty minutes; the first done is logged, the rest of the quiet minute are not, and a refusal is logged every time.');
        const typedWords = logged.filter((l) => l.includes('canary-p337') || l.includes(KQID)).length;
        record('SK11b', 'and no log line carries a key the phone typed, or the turn it carried', '0', String(typedWords), 'the one log line names the verb, the outcome and the session id, never a key or the question id.');
      }

      // ---------------------------------------------------------------------
      // PHASE 350 (build/p350/SPEC.md §7.3): Page Up and Page Down, the two
      // names a pull on the phone sends, through the SHIPPING keys parse and
      // write path over the recorder (PK1 to PK3, PK5), and through the
      // SHIPPING keys verb over a recording control client (PK4). In a parent
      // clone (c60c2a48) PK1, PK4 and PK5 read malformed and type nothing,
      // which is the parent's measurement; PK2 and PK3 read as here.
      // ---------------------------------------------------------------------
      {
        const pageSentence = (answer: Answer): string => String(bodyOf(answer)['sentence']);
        // PK1. Each page key alone: done, forwarded once with exactly its item.
        for (const [n, page] of [['PK1a', 'PPage'], ['PK1b', 'NPage']] as const) {
          const session = `ses_${n.toLowerCase()}`;
          const answer = await writeAs(wA, '/v1/keys', keysBody(session, writeId(), { keys: [{ k: page }] }));
          const got = keyed.filter((k) => k.sessionId === session);
          const exact = got.length === 1 && JSON.stringify(got[0]?.input) === JSON.stringify({ sessionId: session, keys: [{ k: page }], turn: KQID, dialog: null });
          record(n, `a keys write of ${page} alone`, '200:done-1-exact', `${said(answer)}-${String(got.length)}-${exact ? 'exact' : 'other'}`, 'D24: the two page keys are the contract’s last two names, each its write’s only item, forwarded to main exactly as the phone sent it.');
        }
        // PK2. A page beside another item: malformed, the id echoed, nothing forwarded.
        const besides: [string, string, unknown[]][] = [
          ['PK2a', 'PPage then text', [{ k: 'PPage' }, { t: 'x' }]],
          ['PK2b', 'BSpace then PPage', [{ k: 'BSpace' }, { k: 'PPage' }]],
          ['PK2c', 'text then NPage', [{ t: 'x' }, { k: 'NPage' }]],
          ['PK2d', 'PPage then NPage', [{ k: 'PPage' }, { k: 'NPage' }]]
        ];
        for (const [n, name, keys] of besides) {
          const id = writeId();
          const answer = await writeAs(wA, '/v1/keys', keysBody('ses_pk2', id, { keys }));
          record(n, `a keys body with ${name}`, `200:refused:malformed-${id}-0`, `${said(answer)}-${echoOf(answer)}-${String(keysOn('ses_pk2'))}`, 'D17, D24: a named key other than BSpace is its write’s only item, a page key too, because a program reads one write as one input.');
        }
        // PK3. Cased, spaced or spelled wrong: malformed, nothing forwarded.
        const misspelt: [string, string][] = [
          ['PK3a', 'ppage'],
          ['PK3b', 'PageUp'],
          ['PK3c', 'PgUp'],
          ['PK3d', ' PPage'],
          ['PK3e', 'PPage '],
          ['PK3f', 'NPAGE'],
          ['PK3g', 'PgDn'],
          ['PK3h', 'S-PPage']
        ];
        for (const [n, name] of misspelt) {
          const id = writeId();
          const answer = await writeAs(wA, '/v1/keys', keysBody('ses_pk3', id, { keys: [{ k: name }] }));
          record(n, `a keys body naming ${JSON.stringify(name)}`, `200:refused:malformed-${id}-0`, `${said(answer)}-${echoOf(answer)}-${String(keysOn('ses_pk3'))}`, 'D24: a name is one of the 37 by identity; a page key cased, spaced or spelled as another program spells it is no key the Mac types.');
        }
        // PK4. A page against a stale question picture, through the SHIPPING
        // keys verb: refused changed, nothing typed, no grace. Then the control,
        // the same page against the picture as it is now.
        {
          const stale = pagePicture('ses_pkv_ask', 'needs_input');
          pageTurns.bump('ses_pkv_ask', 'desk');
          const before = pageLines.length;
          const answer = await writeAs(wA, '/v1/keys', keysBody('ses_pkv_ask', writeId(), { keys: [{ k: 'PPage' }], turn: stale.turn, dialog: stale.dialog }));
          record('PK4', 'a page against a question that moved since the phone’s picture, through the shipping keys verb', '200:refused:changed-moved-0l-0g', `${said(answer)}-${pageSentence(answer) === SCREEN_QUESTION_MOVED ? 'moved' : `OTHER ${pageSentence(answer)}`}-${String(pageLines.length - before)}l-${String(pageGraced.length)}g`, 'D8, D21: a page is a key, so one meant for a question reaches that question or nothing; nothing is typed and nothing is graced.');
          const now = pagePicture('ses_pkv_ask', 'needs_input');
          const done = await writeAs(wA, '/v1/keys', keysBody('ses_pkv_ask', writeId(), { keys: [{ k: 'PPage' }], turn: now.turn, dialog: now.dialog }));
          record('PK4z', 'the control: the same page against the picture as it is now', '200:done-["copy-mode -q -t %8","send-keys -t %8 PPage"]-1g', `${said(done)}-${JSON.stringify(pageLines.slice(before))}-${String(pageGraced.length)}g`, 'D9: the shipping verb types a page as it types every named key, copy-mode -q then send-keys PPage, and stamps the grace once.');
        }
        // PK6 (the fix round). A page the phone sent against its full-screen
        // picture, whose program has since left it: the SHIPPING verb's fresh
        // read is the normal screen, so it is refused changed, nothing typed and
        // nothing graced; then the control, an Up on the same screen, typed.
        {
          const { LIFECYCLE_SESSION_CHANGED } = await import('../../src/shared/lifecycle-words.js');
          const fullScreen = pagePicture('ses_pkv_left', 'idle');
          const before = pageLines.length;
          const graced = pageGraced.length;
          const answer = await writeAs(wA, '/v1/keys', keysBody('ses_pkv_left', writeId(), { keys: [{ k: 'PPage' }], turn: fullScreen.turn, dialog: fullScreen.dialog }));
          record('PK6', 'a page against a picture whose program has since left full screen, through the shipping keys verb', '200:refused:changed-session-0l-0g', `${said(answer)}-${pageSentence(answer) === LIFECYCLE_SESSION_CHANGED ? 'session' : `OTHER ${pageSentence(answer)}`}-${String(pageLines.length - before)}l-${String(pageGraced.length - graced)}g`, 'The fix round: the offer’s own condition asked again of the fresh screen, so a page never reaches the shell a full-screen program left behind as a ~ on his command line.');
          const up = await writeAs(wA, '/v1/keys', keysBody('ses_pkv_left', writeId(), { keys: [{ k: 'Up' }], turn: pageTurns.current('ses_pkv_left').id, dialog: null }));
          record('PK6z', 'the control: an Up on that same screen', '200:done-["copy-mode -q -t %8","send-keys -t %8 Up"]', `${said(up)}-${JSON.stringify(pageLines.slice(before))}`, 'Any other key on the normal screen is typed as before; only a page waits for a screen that offers it.');
        }
        // PK5. The ledger: the same page bytes again (a replay), then the same
        // write id signed afresh (the recorded answer, paged once).
        {
          const id = writeId();
          const body = keysBody('ses_pk5', id, { keys: [{ k: 'NPage' }] });
          const headers = writeHeaders(wA, '/v1/keys', body);
          const first = await ask('POST', '/v1/keys', headers, body, { as: wA });
          const replayed = await ask('POST', '/v1/keys', headers, body, { as: wA });
          record('PK5', 'a page write, then the same bytes again', '200:done/refused-404:replay-1', `${said(first)}/${verdict(replayed)}:${lastVerify}-${String(keysOn('ses_pk5'))}`, 'a signed request is spent once, whatever it carries.');
          const again = await writeAs(wA, '/v1/keys', body);
          record('PK5b', 'the same page write id, signed afresh', 'recorded-1', `${again.body === first.body ? 'recorded' : `other(${said(again)})`}-${String(keysOn('ses_pk5'))}`, 'D24 (Phase 337): the write id makes a keys write happen at most once, so a page retried after a cut answer pages once.');
        }
      }
    }

    // -----------------------------------------------------------------------
    // PHASE 337.1 (build/p3371/SPEC.md §6.2): one page of the Screen's
    // history through the SHIPPING route. The SB arms run over the recording
    // fake: an honest page, every malformed query (the fake never asked),
    // another route's signature, another phone's connection, a page held while
    // its phone is Removed and while the door stops, and every page the
    // shipping composer must refuse. The SBS arms run over the SHIPPING page
    // reader (`createScreenScrollback`) and a SCRIPTED CORE: fifty reads from
    // one phone in two seconds, and, over a statement that never answers, a
    // page waiting its turn behind three others and a page inside its read
    // when the door stops, and a fifth waiting page answered busy at once.
    // -----------------------------------------------------------------------
    {
      const SB_ASK = { from: 100, count: 108, depth: 3_000, wrap: 8, keep: 'bottom' } as const;
      const SB_BASE: Record<string, string> = { id: 'ses_talk', from: '100', count: '108', depth: '3000', wrap: '8', keep: 'bottom' };
      /** A `/v1/scrollback` target: the honest six with some replaced (null removes one), and `extra` appended raw. */
      const sbTarget = (over: Record<string, string | null> = {}, extra = ''): string => {
        const parts: string[] = [];
        for (const [name, value] of Object.entries({ ...SB_BASE, ...over })) if (value !== null) parts.push(`${name}=${value}`);
        return `/v1/scrollback?${parts.join('&')}${extra}`;
      };
      const pageBody = (answer: Answer): { sessionId?: string; from?: number | null; depth?: number | null; rows?: { text: string }[][]; why?: string | null; sentence?: string | null; space?: string | null; styledBytes?: unknown } =>
        bodyOf(answer) as never;

      // SB1. An honest page: the fake asked once with the ask the route read,
      // and its answer copied field by field.
      {
        const before = pageAsks.length;
        const answer = await signedAsk(good, sbTarget());
        const b = pageBody(answer);
        const asked = pageAsks.at(-1);
        const exact = pageAsks.length === before + 1 && asked?.sessionId === 'ses_talk' && JSON.stringify(asked.ask) === JSON.stringify(SB_ASK);
        const rows = Array.isArray(b.rows) && b.rows.length === 108 && b.rows[0]?.[0]?.text === numbered(100) && b.rows[107]?.[0]?.text === numbered(207);
        record(
          'SB1',
          'an honest page over the phone’s own connection',
          'ok-asked-once-exact-composed-rows',
          `${verdict(answer)}-${exact ? 'asked-once-exact' : `asked ${String(pageAsks.length - before)} ${JSON.stringify(asked?.ask)}`}-${'styledBytes' in b ? 'RAW' : 'composed'}-${rows ? 'rows' : 'ROWS-WRONG'}`,
          'the route hands the reader the six names it read and nothing else, and copies the page field by field, so a field the contract does not name never leaves.'
        );
      }

      // SB2. Every malformed query: 404, and the reader never asked.
      {
        const names = ['id', 'from', 'count', 'depth', 'wrap', 'keep'];
        const queries: [string, string, string][] = [
          ...names.map((name): [string, string, string] => [`SB2-no-${name}`, `no ${name}`, sbTarget({ [name]: null })]),
          ...names.map((name): [string, string, string] => [`SB2-two-${name}`, `${name} twice`, sbTarget({}, `&${name}=${SB_BASE[name] ?? ''}`)]),
          ['SB2-cols', 'an unknown parameter, a size', sbTarget({}, '&cols=80')],
          ['SB2-rows', 'an unknown parameter, rows', sbTarget({}, '&rows=24')],
          ['SB2-since', 'the poll’s since', sbTarget({}, '&since=abcdef012345')],
          ['SB2-sign', 'a number with a sign', sbTarget({ from: '%2B100' })],
          ['SB2-minus', 'a negative number', sbTarget({ from: '-1' })],
          ['SB2-zero', 'a number with a leading zero', sbTarget({ from: '0100' })],
          ['SB2-from', 'a from of 100,001', sbTarget({ from: '100001', depth: '100000' })],
          ['SB2-depth', 'a depth of 100,001', sbTarget({ depth: '100001' })],
          ['SB2-count0', 'a count of 0', sbTarget({ count: '0' })],
          ['SB2-count129', 'a count of 129', sbTarget({ count: '129' })],
          ['SB2-wrap', 'a wrap of 513', sbTarget({ wrap: '513' })],
          ['SB2-middle', 'keep middle', sbTarget({ keep: 'middle' })],
          ['SB2-TOP', 'keep TOP', sbTarget({ keep: 'TOP' })],
          ['SB2-past', 'from + count past depth', sbTarget({ from: '2950', count: '51' })],
          ['SB2-nobody', 'an id nobody has', sbTarget({ id: 'ses_nobody' })]
        ];
        for (const [n, name, target] of queries) {
          const before = pageAsks.length;
          const answer = await signedAsk(good, target);
          record(n, `/v1/scrollback with ${name}`, 'refused-404:ok-never-asked', `${verdict(answer)}:${lastVerify}-${pageAsks.length === before ? 'never-asked' : 'ASKED'}`, 'D7: the query is exactly six names, each once, every number whole and in its bounds and the page inside the phone’s own index space; anything else is answered as an unknown id before the reader is asked, and the signature held, so the refusal is main’s.');
        }
        const before = stats();
        const posted = await writeAs(good, '/v1/scrollback', Buffer.from('{}', 'utf8'));
        const after = stats();
        record('SB2-post', 'a POST to /v1/scrollback', 'refused-404-route-not-forwarded', `${verdict(posted)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'a page is a GET and nothing else; the closed table has no POST at its path.');
      }

      // SB3. Another route's signature, and another phone's connection.
      {
        const before = pageAsks.length;
        const answer = await signedAsk(good, sbTarget(), { signedTarget: '/v1/screen?id=ses_talk' });
        record('SB3', 'a /v1/screen signature on /v1/scrollback', 'refused-404:signature-never-asked', `${verdict(answer)}:${lastVerify}-${pageAsks.length === before ? 'never-asked' : 'ASKED'}`, 'the signature covers the target, so the Screen’s poll signed by the phone is not a page.');
        const crossed = await signedAsk(wA, sbTarget(), { over: good });
        record('SB3b', 'a paired phone’s page signed over another phone’s connection', 'refused-404:channel-never-asked', `${verdict(crossed)}:${lastVerify}-${pageAsks.length === before ? 'never-asked' : 'ASKED'}`, 'a page is answered only to the phone whose key completed this connection’s handshake.');
      }

      // SB4. A page held while its phone is Removed: cut at once, no byte after.
      {
        const wP = await allowAnother('a phone removed mid-page');
        let release = (): void => undefined;
        pageHold = {
          kind: 'release',
          promise: new Promise<void>((resolve) => {
            release = resolve;
          })
        };
        const before = pageAsks.length;
        const held = signedAsk(wP, sbTarget());
        await until(() => pageAsks.length > before);
        const removedAt = Date.now();
        phones = phones.filter((p) => p.id !== wP.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        const answer = await held;
        const tookMs = Date.now() - removedAt;
        release();
        pageHold = { kind: 'none' };
        await nap(20);
        record('SB4', 'a page held while its phone is Removed', 'nosocket-nobytes-at-once', `${verdict(answer)}-${answer.body === '' && answer.status === 0 ? 'nobytes' : 'BYTES'}-${tookMs < 1_000 ? 'at-once' : `after ${String(tookMs)} ms`}`, 'his Remove wins over a page in flight: no line of his history leaves for a phone he took away.');
      }

      // SB5. A page held while the door stops: ended by `closing()`, and
      // nothing answered after the stop's join.
      {
        const hold: ScreenHold = { kind: 'until-closing', seen: false };
        pageHold = hold;
        const before = pageAsks.length;
        let settledAt = 0;
        const held = signedAsk(good, sbTarget()).then((a) => {
          settledAt = Date.now();
          return a;
        });
        await until(() => pageAsks.length > before);
        const report = await bind.stopPocketDoor();
        const joinedAt = Date.now();
        const answer = await held;
        pageHold = { kind: 'none' };
        doorStarted = false;
        const ended = answer.status === 404 || answer.status === 0 ? 'ended' : `answered-${String(answer.status)}`;
        record('SB5', 'a page held while the door stops', 'ended-closing-seen-joined-by-the-join', `${ended}-${hold.seen ? 'closing-seen' : 'CLOSING-NOT-SEEN'}-${report.joined ? 'joined' : 'NOT-JOINED'}-${settledAt <= joinedAt + 250 ? 'by-the-join' : `after the join by ${String(settledAt - joinedAt)} ms`}`, 'D14: a page is handed `closing()`, so it ends inside the stop’s join rather than holding the door open.');
        await restart();
        record('SB5b', 'and the door that starts again answers a page', 'ok', verdict(await signedAsk(good, sbTarget())), 'the control: the stop happened and the door answers again.');
      }

      // SB6. Pages main's reader answers wrongly: the SHIPPING composer
      // refuses each, and the door answers it as an unknown id.
      {
        const honest = honestPage('ses_talk', SB_ASK);
        const planted: [string, string, PocketScrollbackAnswer][] = [
          ['SB6a', 'a row past wrap', { ...honest, rows: [[{ text: 'x'.repeat(9), style: 0, cells: 9 }], ...honest.rows.slice(1)] }],
          ['SB6b', 'a style index out of range', { ...honest, rows: [[{ text: 'L', style: 3, cells: 1 }], ...honest.rows.slice(1)] }],
          ['SB6c', 'from + rows past depth, a page reaching into the live screen', { ...honest, from: 2_950, rows: Array.from({ length: 51 }, (_, i) => [{ text: numbered(2_950 + i), style: 0, cells: 7 }]) }],
          ['SB6d', 'a space that is not 12 lowercase hex', { ...honest, space: PAGE_SPACE.toUpperCase() }],
          ['SB6e', 'a why with rows', { ...honest, why: 'busy', sentence: null, from: null, depth: null, wrap: null, space: null, styles: [] }],
          ['SB6e2', 'a why with a style table', { ...honest, why: 'busy', sentence: null, from: null, depth: null, wrap: null, space: null, rows: [] }],
          ['SB6e3', 'a why with a from', { ...honest, why: 'moved', sentence: null, depth: null, wrap: null, space: null, styles: [], rows: [] }],
          ['SB6f', 'a from not asked', { ...honest, from: 99 }],
          ['SB6g', 'a colour that is not #rrggbb', { ...honest, styles: [{ ...(honest.styles[0] as PocketScrollbackAnswer['styles'][number]), fg: 'red' }] }],
          ['SB6h', 'a why that is not one of the four', { ...honest, why: 'large' as never, sentence: null, from: null, depth: null, wrap: null, space: null, styles: [], rows: [] }]
        ];
        for (const [n, name, answerOf] of planted) {
          pagePlanted = answerOf;
          const before = pageAsks.length;
          const answer = await signedAsk(good, sbTarget());
          pagePlanted = null;
          record(n, `a page main’s reader answered with ${name}`, 'refused-404:ok-asked-once', `${verdict(answer)}:${lastVerify}-${pageAsks.length === before + 1 ? 'asked-once' : `asked ${String(pageAsks.length - before)}`}`, 'scrollbackOf holds the index space’s invariants HERE whatever a reader says, so a page of the wrong shape is no page.');
        }
        // The control: an honest absence, carrying main's own sentence whatever the reader wrote.
        pagePlanted = { ...honest, why: 'moved', sentence: 'the reader’s own words', from: null, depth: null, wrap: null, space: null, styles: [], rows: [] };
        const moved = pageBody(await signedAsk(good, sbTarget()));
        pagePlanted = null;
        record('SB6z', 'an honest moved, with the reader’s own words', 'moved-main’s-sentence-no-rows', `${String(moved.why)}-${moved.sentence === SCROLLBACK_MOVED ? 'main’s-sentence' : JSON.stringify(moved.sentence)}-${Array.isArray(moved.rows) && moved.rows.length === 0 ? 'no-rows' : 'ROWS'}`, 'D8: an absence carries its word and main’s sentence for it, and nothing else.');
      }

      // ---------------------------------------------------------------------
      // THE SHIPPING PAGE READER over a SCRIPTED CORE (§6.2, §Attack B3).
      // ---------------------------------------------------------------------
      /** The scripted pane: width 8, four rows, 3,000 numbered lines of history. */
      const SB_COLS = 8;
      const SB_HISTORY = 3_000;
      const SB_TMUX = new Map<string, string>([
        ['ses_sb_flood', '$41'],
        ['ses_sb_stop', '$42']
      ]);
      const sbPane = (tmuxId: string): string => `%${tmuxId.slice(1)}`;
      /** The verbs the reader sent, the statements in flight per pane, and when each started. */
      const verbsSeen = new Set<string>();
      const inFlightOn = new Map<string, number>();
      let mostInFlight = 0;
      const startsOn = new Map<string, number[]>();
      let notedInput = 0;
      /** The panes whose statement never answers. */
      const stuck = new Set<string>(['$42']);
      const displayOf = (tmuxId: string): string => [sbPane(tmuxId), String(SB_COLS), '4', '0', '3', '1', '0', String(SB_HISTORY)].join('\t');
      const scriptedCore: ScreenCore = {
        listSessions: () => listed,
        tmuxIdOf: (sessionId) => SB_TMUX.get(sessionId) ?? null,
        manifest: { getSession: () => ({ status: 'running' }) as never },
        control: {
          connected: true,
          sendCommand: (line: string): Promise<string[]> => {
            const words = line.split(' ').map((w) => w.replace(/^'|'$/g, ''));
            const verb = words[0] ?? '';
            verbsSeen.add(verb);
            const target = words[words.indexOf('-t') + 1] ?? '';
            if (verb === 'capture-pane') {
              // A statement starts at its capture: when, and how many are out on this pane.
              startsOn.set(target, [...(startsOn.get(target) ?? []), performance.now()]);
              const count = (inFlightOn.get(target) ?? 0) + 1;
              inFlightOn.set(target, count);
              mostInFlight = Math.max(mostInFlight, count);
            }
            if (stuck.has(target)) return new Promise<string[]>(() => undefined);
            if (verb === 'display-message') return new Promise((resolve) => setTimeout(() => resolve([displayOf(target)]), 20));
            if (verb !== 'capture-pane') return Promise.reject(new Error('a verb the reader must never send'));
            const a = Number(words[words.indexOf('-S') + 1]);
            const b = Number(words[words.indexOf('-E') + 1]);
            const lines: string[] = [];
            for (let i = Math.max(a + SB_HISTORY, 0); i <= b + SB_HISTORY; i += 1) lines.push(numbered(i));
            return new Promise((resolve) =>
              setTimeout(() => {
                inFlightOn.set(target, (inFlightOn.get(target) ?? 1) - 1);
                resolve(lines);
              }, 20)
            );
          }
        },
        activity: {
          noteUserInput: () => {
            notedInput += 1;
          }
        }
      };
      const shipped = createScreenScrollback({ core: () => scriptedCore });
      /** Every page the shipping reader was handed, when it was entered and what it answered when. */
      const pageLog: { sessionId: string; enteredAt: number; answeredAt: number; why: string }[] = [];
      pageReader = async (session, ask, closing) => {
        const entry = { sessionId: session.id, enteredAt: Date.now(), answeredAt: 0, why: 'pending' };
        pageLog.push(entry);
        const answer = await shipped.page(session, ask, closing);
        entry.answeredAt = Date.now();
        entry.why = answer.why ?? 'page';
        return answer;
      };
      listed = [...listed, aSession('ses_sb_flood', 'pages', 'running'), aSession('ses_sb_stop', 'stuck pages', 'running')];

      // SBS1. Fifty page reads from one phone in two seconds, from one source:
      // each answered (a page whose every row is its index's line, or busy) or
      // refused at the source cap, never a crash; the reader never runs two
      // statements at once for one session, and starts them its floor apart.
      {
        const before = stats();
        const sent: Promise<{ answer: Answer; from: number }>[] = [];
        for (let i = 0; i < 50; i += 1) {
          const from = 100 * (i % 29);
          sent.push(signedAsk(good, `/v1/scrollback?id=ses_sb_flood&from=${String(from)}&count=100&depth=3000&wrap=8&keep=bottom`).then((answer) => ({ answer, from })));
          await nap(40);
        }
        const answers = await Promise.all(sent);
        const after = stats();
        let pages = 0;
        let busy = 0;
        let capped = 0;
        const other: string[] = [];
        for (const { answer, from } of answers) {
          if (answer.status === 0) {
            capped += 1;
            continue;
          }
          const b = pageBody(answer);
          if (answer.status === 200 && b.why === 'busy' && b.sentence === SCROLLBACK_BUSY) {
            busy += 1;
            continue;
          }
          const exact =
            answer.status === 200 &&
            b.why === null &&
            b.from === from &&
            b.depth === SB_HISTORY &&
            Array.isArray(b.rows) &&
            b.rows.length === 100 &&
            b.rows.every((row, i) => row.map((r) => r.text).join('').replace(/ +$/, '') === numbered(from + i));
          if (exact) pages += 1;
          else other.push(`${verdict(answer)} ${answer.body.slice(0, 80)}`);
        }
        const sourceCapped = after.refused['source-cap'] - before.refused['source-cap'];
        const starts = startsOn.get('$41') ?? [];
        let leastGap = Infinity;
        for (let i = 1; i < starts.length; i += 1) leastGap = Math.min(leastGap, (starts[i] ?? 0) - (starts[i - 1] ?? 0));
        leastGap = Math.round(leastGap * 10) / 10;
        // A Node timer counts whole milliseconds from the loop's own clock, so a
        // floor waited out by one `setTimeout` can start up to about a
        // millisecond before `performance.now()` says the floor has passed
        // (measured here: 248.8 to 249.7 ms over five runs). Two milliseconds
        // is that grain and no more: a page let through by anything but the
        // grain is tens of milliseconds early (a run over an earlier draft of
        // the reader measured 235.7 here).
        const TIMER_GRAIN_MS = 2;
        const verbs = [...verbsSeen].sort().join(',');
        const control = verdict(await signedAsk(good, '/v1/blocked'));
        process.stdout.write(
          `[p3371 hostile] SBS1: ${String(pages)} pages, ${String(busy)} busy, ${String(capped)} refused at the source cap (${String(sourceCapped)} by the door's count), ${String(other.length)} other; ${String(starts.length)} statements, the least gap ${String(leastGap)} ms, at most ${String(mostInFlight)} at once\n`
        );
        record(
          'SBS1',
          'fifty page reads from one phone in two seconds, through the shipping reader',
          'answered-or-capped-one-at-once-floor-held-two-verbs-typed-nothing-door-ok',
          `${other.length === 0 && pages >= 1 && capped === sourceCapped && pages + busy + capped === 50 ? 'answered-or-capped' : `OTHER ${JSON.stringify(other.slice(0, 3))} pages ${String(pages)} capped ${String(capped)}/${String(sourceCapped)}`}-${mostInFlight === 1 ? 'one-at-once' : `${String(mostInFlight)}-AT-ONCE`}-${starts.length >= 2 && leastGap >= SCROLLBACK_MIN_GAP_MS - TIMER_GRAIN_MS ? 'floor-held' : `least gap ${String(leastGap)} ms over ${String(starts.length)}`}-${verbs === 'capture-pane,display-message' ? 'two-verbs' : `VERBS ${verbs}`}-${notedInput === 0 ? 'typed-nothing' : 'NOTED-INPUT'}-door-${control}`,
          'D14: a paired phone that does not pace cannot keep main busy: one statement in flight per session, starts at least the floor apart, every page either its index’s own lines or busy, and the door’s own cap refusing the rest.'
        );
      }

      // SBS2. Over a statement that NEVER answers (§Attack B3): page A inside
      // its read, B, C and D waiting their turn (one source's four), E waiting
      // behind three others and F, a fifth waiting page, from a second source.
      // F is busy at once; then the door stops, and A to E each answer
      // unreachable within one tick, before the stop's join.
      {
        // The flood's sockets close on the door's side a moment after ours.
        await nap(150);
        const SECOND = proxyHeader('198.51.100.9');
        const target = '/v1/scrollback?id=ses_sb_stop&from=2800&count=100&depth=3000&wrap=8&keep=bottom';
        const entered = (): number => pageLog.filter((p) => p.sessionId === 'ses_sb_stop').length;
        const startsBefore = (startsOn.get('$42') ?? []).length;
        const http: Promise<Answer>[] = [];
        http.push(signedAsk(good, target));
        await until(() => entered() === 1);
        await nap(30);
        for (let i = 0; i < 3; i += 1) http.push(signedAsk(good, target));
        http.push(signedAsk(good, target, { proxy: SECOND }));
        await until(() => entered() === 5);
        await nap(30);
        const fAsked = Date.now();
        const f = await signedAsk(good, target, { proxy: SECOND });
        const fTook = Date.now() - fAsked;
        const fb = pageBody(f);
        record(
          'SBS2a',
          'a fifth page waiting on one session',
          'ok-busy-main’s-sentence-at-once',
          `${verdict(f)}-${String(fb.why)}-${fb.sentence === SCROLLBACK_BUSY ? 'main’s-sentence' : JSON.stringify(fb.sentence)}-${fTook < SCREEN_TICK_MS ? 'at-once' : `after ${String(fTook)} ms`}`,
          `D14: at most ${String(SCROLLBACK_QUEUE_MAX)} pages wait their turn on one session; one more is answered busy at once and holds nothing.`
        );
        const five = pageLog.filter((p) => p.sessionId === 'ses_sb_stop' && p.why === 'pending');
        const stopAt = Date.now();
        const report = await bind.stopPocketDoor();
        const answers = await Promise.all(http);
        doorStarted = false;
        const lags = five.map((p) => (p.answeredAt === 0 ? Infinity : p.answeredAt - stopAt));
        const worst = Math.max(...lags);
        const allUnreachable = five.length === 5 && five.every((p) => p.why === 'unreachable');
        const noneAnswered = answers.every((a) => a.status === 404 || a.status === 0);
        const statements = (startsOn.get('$42') ?? []).length - startsBefore;
        process.stdout.write(
          `[p3371 hostile] SBS2: ${String(five.length)} pages in flight or waiting at the stop, each answered ${five.map((p) => p.why).join(',')}, the latest ${String(worst)} ms after it (one tick is ${String(SCREEN_TICK_MS)} ms, the join ${String(DOOR_STOP_JOIN_MS)} ms), statements started ${String(statements)}\n`
        );
        record(
          'SBS2b',
          'a page inside its read and four waiting their turn, one behind three others, when the door stops',
          'one-statement-unreachable-within-a-tick-before-the-join-joined-nothing-answered',
          `${statements === 1 ? 'one-statement' : `${String(statements)} statements`}-${allUnreachable ? 'unreachable' : `ANSWERED ${five.map((p) => p.why).join(',')}`}-${worst <= SCREEN_TICK_MS + 50 ? 'within-a-tick' : `after ${String(worst)} ms`}-${worst < DOOR_STOP_JOIN_MS ? 'before-the-join' : 'PAST-THE-JOIN'}-${report.joined ? 'joined' : 'NOT-JOINED'}-${noneAnswered ? 'nothing-answered' : `ANSWERED ${answers.map((a) => verdict(a)).join(',')}`}`,
          '§Attack B3: the wait for a turn and the read each ask closing() at every SCREEN_TICK_MS, so no page outlives the door’s stop join, whatever it was waiting on.'
        );
        await restart();
        const again = await signedAsk(good, '/v1/scrollback?id=ses_sb_flood&from=0&count=10&depth=3000&wrap=8&keep=top');
        const ab = pageBody(again);
        record('SBS2c', 'and the door that starts again answers a page through the shipping reader', 'ok-page', `${verdict(again)}-${ab.why === null && ab.rows?.[0]?.[0]?.text === numbered(0) ? 'page' : JSON.stringify(ab).slice(0, 60)}`, 'the control: the stop happened, and a page on another session is read as before.');
      }
      pageReader = null;
      listed = listed.filter((s) => s.id !== 'ses_sb_flood' && s.id !== 'ses_sb_stop');
    }

    // -----------------------------------------------------------------------
    // PHASE 333.12, A ROUTE THAT WAITS (build/p33312/SPEC.md §6.2). The one
    // served set is moved here as main moves it: `served`, which main's two
    // handlers read, and an `update` to the live door process, which holds a
    // copy. Each refusal is graded on its word and, where it is before the
    // body or before main, on the door's own counters and main's count of the
    // requests it was handed. PR0 and PR7 are honest, beside them, so a door
    // that refuses everything fails here too.
    // -----------------------------------------------------------------------
    {
      const SESSIONS = '/v1/sessions?show=all&group=none&sort=recent';
      const whole = served;
      const without = (id: PocketRouteId): readonly PocketRouteId[] => whole.filter((r) => r !== id);
      const serve = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      /** A sessions answer by what it lists, not by the clock it was composed at. */
      const listing = (answer: Answer): string => {
        const b = bodyOf(answer);
        const rows = Array.isArray(b['rows']) ? (b['rows'] as Record<string, unknown>[]).map((r) => String(r['id'])) : null;
        return JSON.stringify({ total: b['total'], omitted: b['omitted'], rows });
      };

      // PR0. The control: the honest read, every route served.
      const honest = await signedAsk(good, SESSIONS);
      record('PR0', 'the honest sessions read, the launch set served', 'ok-listed', `${verdict(honest)}-${(JSON.parse(listing(honest)) as { rows: unknown }).rows !== null ? 'listed' : 'UNLISTED'}`, 'the control: every PR arm below is a refusal, and a door that refused everything would pass them.');

      // PR1. A route the door does not serve: refused at the door, main never asked.
      await serve(without('sessions'));
      {
        const before = stats();
        const mainBefore = mainRequests;
        const answer = await signedAsk(good, SESSIONS);
        const after = stats();
        record('PR1', 'served without sessions: the honest phone’s signed GET /v1/sessions', 'refused-404-route-not-forwarded', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}`, 'D7: a route a person has not allowed is refused as a route this Mac does not have, the 404 an older Mac gives, and main is never asked.');
      }
      // PR2. The same with a 16 KiB body: refused before the body is read.
      {
        const before = stats();
        const mainBefore = mainRequests;
        const answer = await signedAsk(good, SESSIONS, { body: Buffer.alloc(16 * 1024, 0x41) });
        const after = stats();
        record('PR2', 'the same, with a 16 KiB body', 'refused-404-route-not-oversized-not-forwarded', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.refused.oversized === before.refused.oversized ? 'not-oversized' : 'OVERSIZED'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}`, 'D7: the served set is asked in the statement after the unknown-route refusal, before a byte of body is read, so a waiting route reads nothing of what it was sent.');
      }
      // PR3. Main's handler alone, handed a well-formed sessions request the door would have forwarded.
      {
        let verified = 0;
        const linesBefore = logged.length;
        const alone = createPocketHandler({
          shuttingDown: () => false,
          routeServed,
          pairingWindowOpen: () => false,
          present: () => ({ state: 'refused' }),
          verify: (input) => {
            verified += 1;
            const v = verifier.verify(input);
            return v.ok ? { ok: true, phoneId: v.phone.id } : { ok: false, reason: v.reason };
          },
          stillPaired: (id) => phones.some((p) => p.id === id),
          deviceServes,
          answer: async (route, query, _closing, phoneId) => (route.id === 'sessions' ? routes.sessions(query, phoneId) : null)
        });
        const timestamp = String(Date.now());
        const nonce = randomBytes(12).toString('hex');
        const answer = await alone(
          {
            route: 'sessions',
            method: 'GET',
            target: SESSIONS,
            headers: {
              'x-tortie-phone': good.fields.id,
              'x-tortie-timestamp': timestamp,
              'x-tortie-nonce': nonce,
              'x-tortie-signature': signAsPhone(good.signPrivate, { method: 'GET', target: SESSIONS, bodySha256: createHash('sha256').update(Buffer.alloc(0)).digest('hex'), timestamp, nonce, binding: good.binding })
            },
            body: new Uint8Array(0),
            channel: good.fields.id
          },
          { stopping: () => false }
        );
        const word = logged.slice(linesBefore).some((l) => l.includes('refused a request at the door: route')) ? 'route' : 'other';
        record('PR3', 'main’s handler alone, a well-formed sessions request while routeServed says no', '404-route-verified-0', `${String(answer.status)}-${word}-verified-${String(verified)}`, 'D8: the door process’s copy of the served set can lag main’s, so main asks before the pair arm and before the signature: a waiting route spends no nonce and reads nothing.');
      }
      await serve(whole);

      // PR4. A write route the door does not serve.
      await serve(without('say'));
      {
        const before = stats();
        const mainBefore = mainRequests;
        const repliesBefore = replies.length;
        const answer = await writeAs(wA, '/v1/say', Buffer.from(JSON.stringify({ session: 'ses_pr4', text: 'a waiting route', write: writeId() }), 'utf8'));
        const after = stats();
        record('PR4', 'served without say: an honest POST /v1/say', 'refused-404-route-not-forwarded-0', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${String(replies.length - repliesBefore)}`, 'D7: a write a person has not allowed is refused before its body, and the recording writes are never handed it.');
      }
      await serve(whole);

      // PR5. The write path with routeServed answering no only at its last check.
      {
        const id = writeId();
        const body = endBody('ses_pr5', id);
        const actsBefore = acts.filter((a) => a.sessionId === 'ses_pr5').length;
        unserveBeforeWrite = 'end';
        const answer = await writeAs(wA, '/v1/end', body);
        const refusedActs = acts.filter((a) => a.sessionId === 'ses_pr5').length - actsBefore;
        await serve(whole);
        record('PR5', 'the route stops being served after main’s first ask and before the write path’s last check', 'refused-404-0', `${verdict(answer)}-${String(refusedActs)}`, 'D8: the last check asks the route again, with nothing between it and the act, so a route withdrawn at that moment acts nothing.');
        // The ledger kept nothing of it: the same write id, signed afresh, acts once.
        const again = await writeAs(wA, '/v1/end', body);
        record('PR5b', 'and the same write id afterwards acts once: the refused write left no ledger entry', '200:done-1', `${said(again)}-${String(acts.filter((a) => a.sessionId === 'ses_pr5').length - actsBefore)}`, 'a refusal at the last check drops its pending entry, so nothing of it answers a later write.');
      }

      // PR6. A read composed while the route stops being served: refused at refusal 7, no body.
      {
        const composedBefore = blockedComposed;
        unserveAfterBlocked = true;
        const answer = await signedAsk(good, '/v1/blocked');
        unserveAfterBlocked = false;
        await serve(whole);
        record('PR6', 'a read whose answer is composed while the route stops being served', 'refused-404-composed-nobody', `${verdict(answer)}-${blockedComposed > composedBefore ? 'composed' : 'uncomposed'}-${answer.body === '' ? 'nobody' : 'BODY'}`, 'D8: refusal 7 asks the route again with nothing awaited before the return, so an answer composed for a route no longer served never leaves.');
      }

      // PR7. The whole set posted again: PR1's request answers as PR0's did.
      {
        const answer = await signedAsk(good, SESSIONS);
        record('PR7', 'the launch set posted again: PR1’s request', 'ok-as-PR0', `${verdict(answer)}-${listing(answer) === listing(honest) ? 'as-PR0' : `OTHER ${listing(answer).slice(0, 60)}`}`, 'D7: no socket was cut and nothing restarted; the next request is asked against the set the door now holds.');
      }
      await serve(whole);
    }

    // -----------------------------------------------------------------------
    // PHASE 346 (build/p346/SPEC.md §5.2): THE PHONE'S START, through the
    // SHIPPING write path's start branch over the recording fake. Each arm on
    // its answer and on the fake's count of acts.
    // -----------------------------------------------------------------------
    {
      const PROJECT = '0f8a5d2e-4b1c-4e7a-9c3d-2a6b8e1f0c94';
      /** A start body as Swift's JSONEncoder writes it: sorted keys. */
      const startBody = (write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ agent: 'claude', project: PROJECT, write, ...over }), 'utf8');
      const launchSet = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const sentenceOf = (answer: Answer): string => String(bodyOf(answer)['sentence']);
      const startLines = (): string[] => logged.filter((l) => l.includes("the phone's start:"));
      const linesBefore = startLines().length;
      const logFrom = logged.length;
      const startsBefore = starts.length;
      const sentIds: string[] = [];
      const startId = (): string => {
        const id = writeId();
        sentIds.push(id);
        return id;
      };

      // NSH13 (first: a store that never allowed start serves the eleven). A
      // door whose served set lacks start: 404 route before the body, main never asked.
      {
        const before = stats();
        const mainBefore = mainRequests;
        const answer = await writeAs(wA, '/v1/start', startBody(startId()));
        const big = await writeAs(wA, '/v1/start', Buffer.alloc(16 * 1024, 0x41));
        const after = stats();
        record('NSH13', 'served without start (an agreement that never allowed it): an honest start, and one with a 16 KiB body', 'refused-404/refused-404-route-not-oversized-not-forwarded-0', `${verdict(answer)}/${verdict(big)}-${after.refused.route >= before.refused.route + 2 ? 'route' : 'other'}-${after.refused.oversized === before.refused.oversized ? 'not-oversized' : 'OVERSIZED'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${String(starts.length - startsBefore)}`, 'D2: start WAITS for the Allow whose lines name it; until then the door answers it as a route it does not have, before a byte of body, and main is never asked.');
      }
      await serveNow([...launchSet, 'start']);

      // NSH1. An honest start: done, one act, exactly its project and agent.
      const honestId = startId();
      const honestBody = startBody(honestId);
      const honestHeaders = writeHeaders(wA, '/v1/start', honestBody);
      const honest = await ask('POST', '/v1/start', honestHeaders, honestBody, { as: wA });
      const handed = starts[starts.length - 1];
      record('NSH1', 'an honest start over the phone’s own connection', '200:done-1-exact', `${said(honest)}-${String(starts.length - startsBefore)}-${handed !== undefined && JSON.stringify(Object.keys(handed.input).sort()) === JSON.stringify(['agent', 'project']) && handed.input.project === PROJECT && handed.input.agent === 'claude' ? 'exact' : `other ${JSON.stringify(handed?.input ?? null).slice(0, 80)}`}`, 'D6, D15: the phone names a project main offered and an agent, and nothing else reaches the act.');
      {
        const b = bodyOf(honest);
        const session = b['session'] as { id?: unknown; name?: unknown } | null;
        record('NSH1b', 'its answer is the six fields, echoing the write id and naming the new session', `start-${honestId}-6-ses_started_1-claude-1-null-null`, `${String(b['verb'])}-${String(b['write'])}-${String(Object.keys(b).length)}-${String(session?.id)}-${String(session?.name)}-${String(b['reason'])}-${String(b['sentence'])}`, 'D5: verb, write, outcome, reason, sentence and session, the session non-null exactly when done.');
      }

      // NSH2. The same bytes again: the nonce is spent, nothing starts.
      {
        const before = starts.length;
        const again = await ask('POST', '/v1/start', honestHeaders, honestBody, { as: wA });
        record('NSH2', 'the same start, the same bytes again', 'refused-404:replay-0', `${verdict(again)}:${lastVerify}-${String(starts.length - before)}`, 'a signed request is spent once, whatever it carries.');
      }

      // NSH3. The same write id fresh-signed while the act is held, and after.
      {
        const release = holding();
        const reachedBefore = startsReached;
        const id = startId();
        const body = startBody(id);
        const first = writeAs(wA, '/v1/start', body);
        await until(() => startsReached > reachedBefore);
        const dup = await writeAs(wA, '/v1/start', body);
        release();
        const firstAnswer = await first;
        const after = await writeAs(wA, '/v1/start', body);
        record('NSH3', 'the same write id, signed afresh, while its start is held and after', '200:busy-still/200:done/recorded-1', `${said(dup)}-${sentenceOf(dup) === START_STILL ? 'still' : `OTHER ${sentenceOf(dup)}`}/${said(firstAnswer)}/${after.status === 200 && after.body === firstAnswer.body ? 'recorded' : `other(${said(after)})`}-${String(startsReached - reachedBefore)}`, 'D17: a duplicate of a start in flight is busy with START_STILL, and once it is answered the same id reads what it came to, starting nothing again.');
      }

      // NSH4. A second phone's start while one runs: busy, START_BUSY, no second act.
      {
        const release = holding();
        const reachedBefore = startsReached;
        const first = writeAs(wA, '/v1/start', startBody(startId()));
        await until(() => startsReached > reachedBefore);
        const second = await writeAs(wB, '/v1/start', startBody(startId(), { agent: 'codex' }));
        release();
        const firstAnswer = await first;
        record('NSH4', 'a second phone’s start while one runs on this Mac', `200:busy-busy-on-mac/200:done-1`, `${said(second)}-${sentenceOf(second) === START_BUSY ? 'busy-on-mac' : `OTHER ${sentenceOf(second)}`}/${said(firstAnswer)}-${String(startsReached - reachedBefore)}`, 'D16, D18: ONE start in flight on this Mac across every phone, and the refusal says so in the Mac’s words.');
      }

      // NSH5. Seven starts from one phone inside a minute, on the write path's
      // own clock: six act, the seventh is refused often, unrecorded, and acts
      // once the window has passed.
      {
        // D16's numbers, spelled HERE: a client that took them from the module
        // it attacks would follow a rate raised to sixty and stay green.
        const RATE = 6;
        const WINDOW_MS = 60_000;
        const wS = await allowAnother('a phone that starts');
        const reachedBefore = startsReached;
        const outcomes: string[] = [];
        for (let i = 0; i < RATE; i += 1) outcomes.push(said(await writeAs(wS, '/v1/start', startBody(startId()))));
        const seventhId = startId();
        const seventhBody = startBody(seventhId);
        const seventh = await writeAs(wS, '/v1/start', seventhBody);
        const actedInWindow = startsReached - reachedBefore;
        writeSkew += WINDOW_MS + 1_000;
        const later = await writeAs(wS, '/v1/start', seventhBody);
        record('NSH5', `${String(RATE + 1)} starts from one phone inside a minute, then the seventh’s id once the window passed`, `${Array.from({ length: RATE }, () => '200:done').join(',')}/200:refused:often-often-${String(RATE)}/200:done-${String(RATE + 1)}`, `${outcomes.join(',')}/${said(seventh)}-${sentenceOf(seventh) === START_OFTEN ? 'often' : `OTHER ${sentenceOf(seventh)}`}-${String(actedInWindow)}/${said(later)}-${String(startsReached - reachedBefore)}`, 'D16, D19: six a minute is above any human pace and holds a stolen key to six agent processes; a refusal for the rate is not recorded, so the same id acts once the window allows.');
        record('NSH5b', 'the shipping rate is D16’s six a minute', `${String(RATE)}/${String(WINDOW_MS)}`, `${String(START_RATE_MAX)}/${String(START_RATE_WINDOW_MS)}`, 'D16: START_RATE_MAX and START_RATE_WINDOW_MS, declared once in writes.ts.');
      }

      // NSH6. A body over 512 bytes: dropped at the door, main never asked.
      {
        const before = stats();
        const mainBefore = mainRequests;
        const startsAt = starts.length;
        const big = startBody(startId(), { project: 'p'.repeat(560) });
        const answer = await writeAs(wA, '/v1/start', big);
        const after = stats();
        record('NSH6', `a start body over its cap (${String(big.length)} bytes)`, 'refused-404-oversized-not-forwarded-0', `${verdict(answer)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${String(starts.length - startsAt)}`, 'D6: start’s cap is 512, about three and a half times its worst legal body.');
      }

      // NSH7. A query on /v1/start: refused at the door, never forwarded.
      {
        const before = stats();
        const startsAt = starts.length;
        const answer = await writeAs(wA, `/v1/start?project=${PROJECT}`, startBody(startId()));
        const after = stats();
        record('NSH7', 'a query on /v1/start', 'refused-404-route-not-forwarded-0', `${verdict(answer)}-${after.refused.route > before.refused.route ? 'route' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}-${String(starts.length - startsAt)}`, 'a write takes no query: the project and the agent are in its signed body.');
      }

      // NSH8. NS3's hostile corpus, each refused malformed with its id echoed, nothing started.
      {
        const write = 'b'.repeat(32);
        const ok = { agent: 'claude', project: PROJECT, write };
        const j = (o: unknown): string => JSON.stringify(o);
        const corpus: [string, string][] = [
          ['the agent missing', j({ project: PROJECT, write })],
          ['the project missing', j({ agent: 'claude', write })],
          ['the write id missing', j({ agent: 'claude', project: PROJECT })],
          ['a fourth key, cwd', j({ ...ok, cwd: '/tmp' })],
          ['a fourth key, args', j({ ...ok, args: ['--yolo'] })],
          ['a fourth key, name', j({ ...ok, name: 'mine' })],
          ['the agent shell', j({ ...ok, agent: 'shell' })],
          ['the agent SHELL', j({ ...ok, agent: 'SHELL' })],
          ['the agent Claude, cased', j({ ...ok, agent: 'Claude' })],
          ['the agent with a leading space', j({ ...ok, agent: ' claude' })],
          ['the agent with a trailing space', j({ ...ok, agent: 'claude ' })],
          ['the agent with a NUL', j({ ...ok, agent: 'claude\u0000' })],
          ['an id only an agents.json overlay could hold', j({ ...ok, agent: 'my-agent' })],
          ['the IDE capture-only id', j({ ...ok, agent: 'vscode' })],
          ['the agent an empty string', j({ ...ok, agent: '' })],
          ['the agent a number', j({ ...ok, agent: 7 })],
          ['a 65-character project', j({ ...ok, project: 'a'.repeat(65) })],
          ['a project holding /', j({ ...ok, project: '../etc/passwd' })],
          ['a project holding .', j({ ...ok, project: 'a.b' })],
          ['a project holding %', j({ ...ok, project: 'a%2Fb' })],
          ['a project holding a space', j({ ...ok, project: 'a b' })],
          ['an empty project', j({ ...ok, project: '' })],
          ['a project that is a number', j({ ...ok, project: 12 })],
          ['a 31-hex write id', j({ ...ok, write: 'a'.repeat(31) })],
          ['a 33-hex write id', j({ ...ok, write: 'a'.repeat(33) })],
          ['an uppercase write id', j({ ...ok, write: 'A'.repeat(32) })],
          ['an array', j([ok])],
          ['a string', j('start')],
          ['null', 'null'],
          ['the agent a nested object', j({ ...ok, agent: { id: 'claude' } })],
          ['the project a nested object', j({ ...ok, project: { id: PROJECT } })],
          ['the agent an array', j({ ...ok, agent: ['claude'] })],
          ['duplicate keys, the last agent shell', `{"agent":"claude","agent":"shell","project":"${PROJECT}","write":"${write}"}`],
          ['duplicate keys, the last project a path', `{"agent":"claude","project":"${PROJECT}","project":"/Users/x","write":"${write}"}`],
          // Phase 346's fix round, as NS3: one JSON.parse reads each of these
          // as the honest object, so only the byte count can refuse it.
          ['duplicate keys, the FIRST agent shell and the last legal', `{"agent":"shell","agent":"claude","project":"${PROJECT}","write":"${write}"}`],
          ['duplicate keys, the FIRST project a path and the last legal', `{"agent":"claude","project":"/etc","project":"${PROJECT}","write":"${write}"}`],
          ['duplicate keys, the FIRST write id another and the last legal', `{"agent":"claude","project":"${PROJECT}","write":"${'c'.repeat(32)}","write":"${write}"}`],
          ['a legal agent written with a \\u escape', `{"agent":"\\u0063laude","project":"${PROJECT}","write":"${write}"}`],
          ['not JSON', '{agent:claude}'],
          ['an empty body', ''],
          ['a session id beside the project', j({ ...ok, session: 'ses_1' })]
        ];
        const startsAt = starts.length;
        const wrong: string[] = [];
        for (const [what, text] of corpus) {
          const answer = await writeAs(wA, '/v1/start', Buffer.from(text, 'utf8'));
          const b = answer.status === 200 ? bodyOf(answer) : {};
          let echo = '';
          try {
            const v = JSON.parse(text) as Record<string, unknown> | null;
            if (v !== null && typeof v === 'object' && !Array.isArray(v) && typeof v['write'] === 'string' && /^[0-9a-f]{32}$/.test(v['write'])) echo = v['write'];
          } catch {
            /* not JSON: nothing to echo */
          }
          if (said(answer) !== '200:refused:malformed' || b['verb'] !== 'start' || b['write'] !== echo || b['session'] !== null) wrong.push(`${what}: ${said(answer)} ${JSON.stringify(b).slice(0, 80)}`);
        }
        record('NSH8', `NS3’s hostile corpus over the door (${String(corpus.length)} bodies)`, `all-malformed-echoed-0`, `${wrong.length === 0 ? 'all-malformed-echoed' : `WRONG ${wrong.slice(0, 3).join(' // ')}`}-${String(starts.length - startsAt)}`, 'D6, D15, his answer 7: no Shell, no overlay id, no path, no fourth key; a refused body still echoes its well-formed write id.');
      }

      // NSH9. A GET signature on the POST.
      {
        const startsAt = starts.length;
        record('NSH9', 'a GET signature on POST /v1/start', 'refused-404:signature-0', `${verdict(await writeAs(wA, '/v1/start', startBody(startId()), { signAs: 'GET' }))}:${lastVerify}-${String(starts.length - startsAt)}`, 'the method is in the signed bytes.');
      }

      // NSH10. A valid signature over another phone's connection.
      {
        const startsAt = starts.length;
        record('NSH10', 'a start signed by one phone, sent over the other’s connection', 'refused-404:channel-0', `${verdict(await writeAs(wA, '/v1/start', startBody(startId()), { over: wB }))}:${lastVerify}-${String(starts.length - startsAt)}`, 'a write needs the phone’s own key at the handshake.');
      }

      // NSH11. A phone removed BEFORE the act (404, nothing started) and AFTER
      // it began (200 or a cut, never a 404).
      {
        const startsAt = starts.length;
        removeBeforeWrite = wB.fields.id;
        const before = await writeAs(wB, '/v1/start', startBody(startId()));
        record('NSH11a', 'a phone removed after its signature held and before the start', 'refused-404-0', `${verdict(before)}-${String(starts.length - startsAt)}`, 'the last check before the act asks again whether the phone is paired.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setImmediate(resolve));
        const release = holding();
        const reachedBefore = startsReached;
        const inFlight = writeAs(wB, '/v1/start', startBody(startId()));
        await until(() => startsReached > reachedBefore);
        phones = phones.filter((p) => p.id !== wB.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setTimeout(resolve, 50));
        release();
        const during = await inFlight;
        const asked = starts[starts.length - 1];
        record('NSH11b', 'a phone removed while its start runs: answered, or cut, and never 404', 'not-404-still-false', `${during.status === 404 ? 'A-404' : 'not-404'}-still-${String(asked?.still)}`, 'D12: the write path hands the act its four asks as still, and the act asks them last before the create; after the act began, nothing says it did not.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
      }

      // NSH12. The door stopping while the start runs: the answer or a cut, never 404.
      {
        const release = holding();
        const reachedBefore = startsReached;
        const inFlight = writeAs(wA, '/v1/start', startBody(startId()));
        await until(() => startsReached > reachedBefore);
        const stopping = bind.stopPocketDoor();
        release();
        const answer = await inFlight;
        await stopping;
        doorStarted = false;
        const asked = starts[starts.length - 1];
        record('NSH12', 'the door switched off while a start runs', 'not-404-still-false', `${answer.status === 404 ? 'A-404' : 'not-404'}-still-${String(asked?.still)}`, 'D12, 317 D4: the stopping door is in still, so the act creates nothing, and after the act began nothing replaces the answer with a 404.');
        await restart();
        record('NSH12b', 'and the door that starts again reads', 'ok', verdict(await signedAsk(good, '/v1/blocked')), 'the control: the stop happened and the door answers again.');
      }

      // NSH14. One log line per start that reached its act, and none naming a
      // project, an agent or a write id.
      {
        const acted = starts.length - startsBefore;
        const lines = startLines().length - linesBefore;
        const since = logged.slice(logFrom);
        const leaked = since.filter((l) => l.includes(PROJECT) || /\bclaude\b|\bcodex\b/.test(l) || sentIds.some((id) => l.includes(id)));
        record('NSH14', 'the log: one line per start that reached its act, naming no project, agent or write id', `lines-${String(acted)}-clean`, `lines-${String(lines)}-${leaked.length === 0 ? 'clean' : `LEAKED ${String(leaked.length)}: ${leaked[0]?.slice(0, 80) ?? ''}`}`, 'D32: the phone’s start: <outcome>, and the new session’s id as its one field.');
      }
      await serveNow(launchSet);
    }

    // -----------------------------------------------------------------------
    // PHASE 348 (build/p348/SPEC.md §7.2): REMOVE AND PASTE, through the
    // SHIPPING write path, whose remove is the SHIPPING Remove over a core that
    // records every removeSession, and whose paste is the SHIPPING paste verb
    // over a runner that records every tmux command. Each arm on its answer,
    // its reason word, and on what the recorders saw: NO row changed and ZERO
    // bytes typed wherever a write is refused.
    // -----------------------------------------------------------------------
    {
      const launchSet = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const sentenceOf = (answer: Answer): string => String(bodyOf(answer)['sentence']);
      const sentIds: string[] = [];
      const id348 = (): string => {
        const id = writeId();
        sentIds.push(id);
        return id;
      };
      const TURN = '0123456789abcdef-1';
      const removeBody = (session: string, write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ session, write, ...over }), 'utf8');
      const pasteBody = (session: string, text: string, write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ dialog: null, session, text, turn: TURN, write, ...over }), 'utf8');
      const removedNow = (): string => `${String(removed.length)}r${String(broadcasts)}b`;
      const typedNow = (): string => {
        const n = tmuxNow();
        return `${String(n.typed)}t${String(n.loads)}l${String(n.drops)}d`;
      };
      const logFrom = logged.length;

      // RMH0 and PSH0 (first: a store that allowed the twelve serves no remove
      // and no paste). Each 404 route before the body, main never asked.
      {
        await serveNow([...launchSet, 'start']);
        const before = stats();
        const mainBefore = mainRequests;
        const rm = await writeAs(wA, '/v1/remove', removeBody('ses_rm_ended', id348()));
        const rmBig = await writeAs(wA, '/v1/remove', Buffer.alloc(16 * 1024, 0x41));
        const ps = await writeAs(wA, '/v1/paste', pasteBody('ses_p1', 'echo hi', id348()));
        const psBig = await writeAs(wA, '/v1/paste', Buffer.alloc(200 * 1024, 0x41));
        const after = stats();
        record('RMH0', 'served without remove (an agreement on the twelve): an honest Remove, and one with a 16 KiB body', `refused-404/refused-404-route-not-oversized-not-forwarded-0r0b`, `${verdict(rm)}/${verdict(rmBig)}-${after.refused.route >= before.refused.route + 2 ? 'route' : 'other'}-${after.refused.oversized === before.refused.oversized ? 'not-oversized' : 'OVERSIZED'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${removedNow()}`, 'D9, 333.12: remove WAITS for the Allow whose lines name it; until then the door answers it as a route it does not have, before a byte of body.');
        record('PSH0', 'served without paste: an honest paste, and one with a 200 KiB body', `refused-404/refused-404-not-forwarded-0t0l0d`, `${verdict(ps)}/${verdict(psBig)}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${typedNow()}`, 'D9, 333.12: paste waits for its own Allow too, and one Allow serves both.');
      }
      await serveNow([...launchSet, 'start', 'remove', 'paste']);

      // RMH1. An honest Remove of an ended session on this Mac: done, ONE
      // removeSession of exactly that id, ONE broadcast, and the five fields.
      const rmId = id348();
      const rmHonestBody = removeBody('ses_rm_ended', rmId);
      const rmHonestHeaders = writeHeaders(wA, '/v1/remove', rmHonestBody);
      const rmHonest = await ask('POST', '/v1/remove', rmHonestHeaders, rmHonestBody, { as: wA });
      record('RMH1', 'an honest Remove of an ended session on this Mac', '200:done-1r1b-ses_rm_ended', `${said(rmHonest)}-${removedNow()}-${removed.join(',')}`, 'D48: both gates passed, then the Mac’s own removeSession, once, and the windows told (D10).');
      {
        const b = bodyOf(rmHonest);
        record('RMH1b', 'its answer is the five fields, echoing the write id', `remove-${rmId}-5-null-null`, `${String(b['verb'])}-${String(b['write'])}-${String(Object.keys(b).length)}-${String(b['reason'])}-${String(b['sentence'])}`, 'D27: verb, write, outcome, reason and sentence, its own shape, so the frozen phones never read a fifth verb in PocketWriteAnswer.');
      }
      // RMH2. The same bytes again: the nonce is spent.
      record('RMH2', 'the same Remove, the same bytes again', `refused-404:replay-1r1b`, `${verdict(await ask('POST', '/v1/remove', rmHonestHeaders, rmHonestBody, { as: wA }))}:${lastVerify}-${removedNow()}`, 'a signed request is spent once, whatever it carries.');
      // RMH3. The same write id fresh-signed: the recorded answer, nothing removed again.
      {
        const again = await writeAs(wA, '/v1/remove', rmHonestBody);
        record('RMH3', 'the same Remove write id, signed afresh', `recorded-1r1b`, `${again.body === rmHonest.body ? 'recorded' : `other(${said(again)})`}-${removedNow()}`, 'the ledger answers a write id it holds with what it answered, and acts on nothing.');
      }
      // RMH4. End and Remove on one session from two phones: the second is busy.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const first = writeAs(wA, '/v1/end', endBody('ses_w_rm', writeId()));
        await until(() => actsReached > reachedBefore);
        const second = await writeAs(wB, '/v1/remove', removeBody('ses_w_rm', id348()));
        release();
        const firstAnswer = await first;
        record('RMH4', 'an End and a Remove on one session from two phones at once', `200:done/200:busy-1r1b`, `${said(firstAnswer)}/${said(second)}-${removedNow()}`, '§4.2 step 3: one write in flight per session ACROSS every verb, so an End and a Remove never overlap on one session.');
      }
      // RMH5. A Remove body with a batch, and with a third key.
      {
        const id = id348();
        const withBatch = await writeAs(wA, '/v1/remove', removeBody('ses_rm_ended2', id, { batch: true }));
        const third = await writeAs(wA, '/v1/remove', removeBody('ses_rm_ended2', id348(), { force: true }));
        record('RMH5', 'a Remove body with a batch, and one with a third key', `200:refused:malformed-echoed/200:refused:malformed-1r1b`, `${said(withBatch)}-${bodyOf(withBatch)['write'] === id ? 'echoed' : 'not-echoed'}/${said(third)}-${removedNow()}`, 'D28: Remove’s body is exactly {session, write}; no Mac batch removes (conformance:manager T8).');
      }
      // RMH6. Bad session ids and write ids.
      {
        const bad = [
          ['a session id holding a space', removeBody('ses rm', id348())],
          ['a 129-character session id', removeBody('s'.repeat(129), id348())],
          ['a session id that is a number', Buffer.from(JSON.stringify({ session: 7, write: id348() }), 'utf8')],
          ['a 31-hex write id', removeBody('ses_rm_ended2', 'a'.repeat(31))],
          ['an uppercase write id', removeBody('ses_rm_ended2', 'A'.repeat(32))]
        ] as const;
        const wrong: string[] = [];
        for (const [what, body] of bad) {
          const answer = await writeAs(wA, '/v1/remove', body);
          if (said(answer) !== '200:refused:malformed' || bodyOf(answer)['verb'] !== 'remove') wrong.push(`${what}: ${said(answer)}`);
        }
        record('RMH6', 'Remove bodies with bad session ids and write ids', `all-malformed-1r1b`, `${wrong.length === 0 ? 'all-malformed' : `WRONG ${wrong.join(' // ')}`}-${removedNow()}`, 'D28: each id read by its own reader, one character at a time; a refusal answers in Remove’s own shape.');
      }
      // RMH7. A Remove body of 513 bytes: dropped at the door, main never asked.
      {
        const before = stats();
        const mainBefore = mainRequests;
        const fill = { session: 'ses_rm_ended2', write: id348(), pad: '' };
        const base = Buffer.byteLength(JSON.stringify(fill), 'utf8');
        const big = Buffer.from(JSON.stringify({ ...fill, pad: 'x'.repeat(513 - base) }), 'utf8');
        const answer = await writeAs(wA, '/v1/remove', big);
        const after = stats();
        record('RMH7', `a Remove body over its cap (${String(big.length)} bytes)`, `513-refused-404-oversized-not-forwarded-1r1b`, `${String(big.length)}-${verdict(answer)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${removedNow()}`, 'D29: remove’s cap is 512, its worst legal body 185 bytes.');
      }
      // RMH8. THE ATTACK: a LIVE session on another machine. main's
      // removeRefusal passes every remote record, so the shared gate is the
      // only lock: refused changed, and never tombstoned.
      {
        const answer = await writeAs(wA, '/v1/remove', removeBody('ses_rm_far_live', id348()));
        record('RMH8', 'a LIVE session on another machine named by a phone’s Remove', `200:refused:changed-1r1b-still-listed`, `${said(answer)}-${removedNow()}-${removeRows.some((s) => s.id === 'ses_rm_far_live') && removeRecords.get('ses_rm_far_live')?.status === 'running' ? 'still-listed' : 'TOMBSTONED'}`, 'D6, D48, §10.3: canRemove of DOOR_REMOVE_GATE_ENV refuses a session that has not ended, wherever it runs.');
      }
      // RMH9. A live row and an unknown row on this Mac, a removed id, and an
      // ended row on another machine, which IS removed and sends that machine nothing.
      {
        const live = await writeAs(wA, '/v1/remove', removeBody('ses_rm_live', id348()));
        const unknown = await writeAs(wA, '/v1/remove', removeBody('ses_rm_unknown', id348()));
        const gone = await writeAs(wA, '/v1/remove', removeBody('ses_rm_gone', id348()));
        const nobody = await writeAs(wA, '/v1/remove', removeBody('ses_rm_nobody', id348()));
        record('RMH9', 'a live row, an unknown row, a removed id and an id nothing holds', `200:refused:changed/200:refused:unreachable/200:refused:gone/200:refused:gone-1r1b`, `${said(live)}/${said(unknown)}/${said(gone)}/${said(nobody)}-${removedNow()}`, 'D48: main’s gate refuses a live row on this Mac in its own words; Tortie cannot see an unknown one; a removed row is not listed.');
        const far = await writeAs(wA, '/v1/remove', removeBody('ses_rm_far_ended', id348()));
        record('RMH9b', 'an ended session on another machine', `200:done-2r2b`, `${said(far)}-${removedNow()}`, 'D6: Remove is offered on every ended session the Mac’s own gates offer it on, on this Mac or another machine; the core’s remote branch sends that machine nothing (§4.2 step 6).');
      }
      // RMH10. A phone removed BEFORE the act: 404, nothing removed.
      {
        removeBeforeWrite = wB.fields.id;
        const before = await writeAs(wB, '/v1/remove', removeBody('ses_rm_ended2', id348()));
        record('RMH10', 'a phone removed after its signature held and before the Remove', `refused-404-2r2b`, `${verdict(before)}-${removedNow()}`, 'the last check before the act asks again whether the phone is paired; a 404 here means nothing was done.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setImmediate(resolve));
      }
      // RMH11. The door stopping as a Remove's answer is composed: the answer
      // or a cut, never a 404 after the act.
      {
        stopAfterWrite = 'arm';
        const answer = await writeAs(wA, '/v1/remove', removeBody('ses_rm_ended2', id348()));
        const stopping = stopAfterWrite;
        stopAfterWrite = null;
        if (stopping !== null && stopping !== 'arm') await stopping;
        doorStarted = false;
        record('RMH11', 'the door switched off after a Remove acted', `not-404-3r3b`, `${answer.status === 404 ? 'A-404' : 'not-404'}-${removedNow()}`, '317 D4: after the act, nothing replaces the answer with a 404, because a 404 tells the phone nothing was done.');
        await restart();
        await serveNow([...launchSet, 'start', 'remove', 'paste']);
      }

      // PSH1. An honest paste: done, ONE load of exactly the text on stdin,
      // ONE paste list that leaves copy mode and pastes with -p -d, no Return.
      const psText = 'line one\nline two';
      const psId = id348();
      const psHonestBody = pasteBody('ses_p1', psText, psId);
      const psHonestHeaders = writeHeaders(wA, '/v1/paste', psHonestBody);
      const runBefore = tmuxRun.length;
      const psHonest = await ask('POST', '/v1/paste', psHonestHeaders, psHonestBody, { as: wA });
      {
        const ran = tmuxRun.slice(runBefore);
        const load = ran.find((r) => r.args[0] === 'load-buffer');
        const list = ran.find((r) => r.args.includes('paste-buffer'));
        const name = load?.args[2] ?? '';
        // Phase 325.1's second ruled round: the pane's bracketed-paste flag read
        // in the same list just before the paste, for main's record; it types nothing.
        const wantList = ['copy-mode', '-q', '-t', '%7', ';', 'display-message', '-p', '-t', '%7', '#{bracket_paste_flag}', ';', 'paste-buffer', '-p', '-d', '-b', name, '-t', '%7'];
        const shape = `${String(ran.length)}-${load?.stdin?.toString('utf8') === psText ? 'exact-stdin' : 'WRONG-STDIN'}-${name.startsWith('tortie-paste-') && name.length === 'tortie-paste-'.length + 32 ? 'own-name' : `NAME ${name}`}-${JSON.stringify(list?.args ?? null) === JSON.stringify(wantList) ? 'one-list' : `LIST ${JSON.stringify(list?.args ?? null)}`}-${ran.some((r) => r.args.includes('Enter') || r.args.includes('send-keys')) ? 'A-RETURN' : 'no-return'}-noted${String(notedInput)}`;
        record('PSH1', 'an honest paste into a session on this Mac', '200:done-2-exact-stdin-own-name-one-list-no-return-noted1', `${said(psHonest)}-${shape}`, 'D50, D52: the words reach tmux only on load-buffer’s stdin, under a name the helper mints, then ONE copy-mode -q ; display-message -p #{bracket_paste_flag} ; paste-buffer -p -d, the flag read for main’s record (Phase 325.1), and no Enter.');
        const b = bodyOf(psHonest);
        record('PSH1b', 'its answer is the five fields, echoing the write id', `paste-${psId}-5-null-null`, `${String(b['verb'])}-${String(b['write'])}-${String(Object.keys(b).length)}-${String(b['reason'])}-${String(b['sentence'])}`, 'D27: the paste’s own shape.');
      }
      // PSH2 and PSH3. The same bytes; the same write id fresh-signed.
      {
        const t0 = typedNow();
        const replay = await ask('POST', '/v1/paste', psHonestHeaders, psHonestBody, { as: wA });
        const replayWord = lastVerify;
        const t1 = typedNow();
        const again = await writeAs(wA, '/v1/paste', psHonestBody);
        record('PSH2', 'the same paste, the same bytes again', `refused-404:replay-${t0}`, `${verdict(replay)}:${replayWord}-${t1}`, 'a signed request is spent once.');
        record('PSH3', 'the same paste write id, signed afresh', `recorded-${t0}`, `${again.body === psHonest.body ? 'recorded' : `other(${said(again)})`}-${typedNow()}`, 'the ledger answers a write id it holds with what it answered, and types nothing again.');
      }
      // PSH4. Keys and a paste on one session from two phones: busy.
      {
        const t0 = typedNow();
        const release = holding();
        const reachedBefore = actsReached;
        const keysBody = Buffer.from(JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 'ses_w_kp', turn: TURN, write: writeId() }), 'utf8');
        const first = writeAs(wA, '/v1/keys', keysBody);
        await until(() => actsReached > reachedBefore);
        const second = await writeAs(wB, '/v1/paste', pasteBody('ses_w_kp', 'echo hi', id348()));
        release();
        await first;
        record('PSH4', 'keys and a paste on one session from two phones at once', `200:busy-${t0}`, `${said(second)}-${typedNow()}`, '§4.2 step 3: one write in flight per session ACROSS every verb, so keys and a paste never overlap on one session.');
      }
      // PSH5 and PSH6. Malformed paste bodies, by their keys and values, then
      // by their ids: each refused whole in the paste's own shape, nothing typed.
      {
        const malformed = async (bodies: readonly (readonly [string, Buffer])[]): Promise<string[]> => {
          const wrong: string[] = [];
          for (const [what, body] of bodies) {
            const answer = await writeAs(wA, '/v1/paste', body);
            if (said(answer) !== '200:refused:malformed' || bodyOf(answer)['verb'] !== 'paste') wrong.push(`${what}: ${said(answer)}`);
          }
          return wrong;
        };
        const t0 = typedNow();
        const shapes = [
          ['an extra key', pasteBody('ses_p1', 'x', id348(), { enter: true })],
          ['a missing dialog', Buffer.from(JSON.stringify({ session: 'ses_p1', text: 'x', turn: TURN, write: id348() }), 'utf8')],
          ['a turn that is not a question id', pasteBody('ses_p1', 'x', id348(), { turn: '0123456789abcdef42' })],
          ['a turn with a leading zero', pasteBody('ses_p1', 'x', id348(), { turn: '0123456789abcdef-01' })],
          ['the text a number', pasteBody('ses_p1', 'x', id348(), { text: 7 })],
          ['the text an array', pasteBody('ses_p1', 'x', id348(), { text: ['x'] })],
          ['a dialog that is not a mark', pasteBody('ses_p1', 'x', id348(), { dialog: 'z'.repeat(12) })]
        ] as const;
        const wrongShapes = await malformed(shapes);
        record('PSH5', `paste bodies malformed by their keys and values (${String(shapes.length)})`, `all-malformed-${t0}`, `${wrongShapes.length === 0 ? 'all-malformed' : `WRONG ${wrongShapes.join(' // ')}`}-${typedNow()}`, 'D28: exactly {dialog, session, text, turn, write}, each read by its own reader; a refusal answers in the paste’s own shape and types nothing.');
        const t1 = typedNow();
        const ids = [
          ['a session id holding a space', pasteBody('ses p1', 'x', id348())],
          ['a 129-character session id', pasteBody('s'.repeat(129), 'x', id348())],
          ['a session id that is a number', Buffer.from(JSON.stringify({ dialog: null, session: 7, text: 'x', turn: TURN, write: id348() }), 'utf8')],
          ['a 33-hex write id', pasteBody('ses_p1', 'x', 'a'.repeat(33))],
          ['an uppercase write id', pasteBody('ses_p1', 'x', 'A'.repeat(32))]
        ] as const;
        const wrongIds = await malformed(ids);
        record('PSH6', `paste bodies with bad session ids and write ids (${String(ids.length)})`, `all-malformed-${t1}`, `${wrongIds.length === 0 ? 'all-malformed' : `WRONG ${wrongIds.join(' // ')}`}-${typedNow()}`, 'D28: each id read by its own reader, one character at a time; a refusal answers in the paste’s own shape and types nothing.');
      }
      // PSH7. A body of 131,073 bytes dropped at the door; one of 131,072 reaches main.
      {
        const t0 = typedNow();
        const sized = (n: number): Buffer => {
          const shell = pasteBody('ses_p1', '', id348());
          return pasteBody('ses_p1', 'a'.repeat(n - shell.length), JSON.parse(shell.toString('utf8')).write as string);
        };
        const before = stats();
        const mainBefore = mainRequests;
        const over = await writeAs(wA, '/v1/paste', sized(131_073));
        const mid = stats();
        const mainMid = mainRequests;
        const at = sized(131_072);
        const atCap = await writeAs(wA, '/v1/paste', at);
        record('PSH7', 'a paste body of 131,073 bytes, then one of exactly 131,072', `refused-404-oversized-not-forwarded/131072-200:refused:long-forwarded-${t0}`, `${verdict(over)}-${mid.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${mid.forwarded === before.forwarded && mainMid === mainBefore ? 'not-forwarded' : 'FORWARDED'}/${String(at.length)}-${said(atCap)}-${mainRequests > mainMid ? 'forwarded' : 'NOT-FORWARDED'}-${typedNow()}`, 'D29: the cap is 131,072, so the worst legal body reaches main and is answered in words, and one byte more is dropped whole at the door.');
      }
      // PSH8. Characters the paste refuses: each refused character in words, nothing loaded.
      {
        const t0 = typedNow();
        const cases = [
          ['ESC', 'a\u001bb'],
          ['the 3.6a bracket close', 'x\u001b[201~ echo y\n'],
          ['CR', 'a\rb'],
          ['CR LF', 'a\r\nb'],
          ['DEL', 'a\u007fb'],
          ['NUL', 'a\u0000b'],
          ['U+0085', 'a\u0085b']
        ] as const;
        const wrong: string[] = [];
        for (const [what, text] of cases) {
          const answer = await writeAs(wA, '/v1/paste', pasteBody('ses_p1', text, id348()));
          if (said(answer) !== '200:refused:character' || sentenceOf(answer) !== PASTE_CHARACTER) wrong.push(`${what}: ${said(answer)} ${sentenceOf(answer)}`);
        }
        // A lone surrogate, written as JSON writes it: \ud800.
        const loneId = id348();
        const lone = await writeAs(wA, '/v1/paste', Buffer.from(`{"dialog":null,"session":"ses_p1","text":"a\\ud800b","turn":"${TURN}","write":"${loneId}"}`, 'utf8'));
        if (said(lone) !== '200:refused:character' || sentenceOf(lone) !== PASTE_CHARACTER) wrong.push(`a lone surrogate: ${said(lone)} ${sentenceOf(lone)}`);
        record('PSH8', 'a paste holding ESC, the bracket close, CR, CR LF, DEL, NUL, U+0085 or a lone surrogate', `all-character-in-words-${t0}`, `${wrong.length === 0 ? 'all-character-in-words' : `WRONG ${wrong.join(' // ')}`}-${typedNow()}`, 'D51, §2.2: every byte tmux 3.7b and 3.6a send differently is refused, so a pasted ESC[201~ can never end the bracket and run the line after it; nothing is loaded.');
      }
      // PSH9. 16,384 bytes taken whole; 16,385 refused long.
      {
        const t0 = tmuxNow();
        const taken = await writeAs(wA, '/v1/paste', pasteBody('ses_p1', 'é'.repeat(8_192), id348()));
        const t1 = tmuxNow();
        const tooLong = await writeAs(wA, '/v1/paste', pasteBody('ses_p1', `${'é'.repeat(8_192)}a`, id348()));
        const t2 = tmuxNow();
        const landed = t1.stdin[t1.stdin.length - 1] ?? '';
        record('PSH9', '16,384 bytes of text, then 16,385', `200:done-16384-+1t/200:refused:long-in-words-+0t+0l`, `${said(taken)}-${String(Buffer.byteLength(landed, 'utf8'))}-+${String(t1.typed - t0.typed)}t/${said(tooLong)}-${sentenceOf(tooLong) === PASTE_TOO_LONG ? 'in-words' : `OTHER ${sentenceOf(tooLong)}`}-+${String(t2.typed - t1.typed)}t+${String(t2.loads - t1.loads)}l`, 'D29, D51: 16,384 bytes of UTF-8 land in ONE load and ONE list; one byte more is refused whole and never split.');
      }
      // PSH10. A session on another machine: refused machine, nothing loaded.
      {
        const t0 = typedNow();
        const answer = await writeAs(wA, '/v1/paste', pasteBody('ses_p_far', 'echo hi', id348()));
        record('PSH10', 'a paste aimed at a session on another machine', `200:refused:machine-this-mac-only-${t0}`, `${said(answer)}-${sentenceOf(answer) === PASTE_THIS_MAC_ONLY ? 'this-mac-only' : `OTHER ${sentenceOf(answer)}`}-${typedNow()}`, 'D22: no road there keeps his text out of every command line, so a far paste is refused before the buffer and before any read.');
      }
      // PSH11. The question lock: a screen asking a question the phone's turn
      // does not name. Refused changed; the words loaded were deleted.
      {
        const t0 = tmuxNow();
        const answer = await writeAs(wA, '/v1/paste', pasteBody('ses_p_ask', '1', id348()));
        const t1 = tmuxNow();
        record('PSH11', 'a paste against a question that moved since the phone’s picture', `200:refused:changed-+0t-+${String(t1.loads - t0.loads)}l+${String(t1.loads - t0.loads)}d`, `${said(answer)}-+${String(t1.typed - t0.typed)}t-+${String(t1.loads - t0.loads)}l+${String(t1.drops - t0.drops)}d`, 'D50 step 5: a paste meant for a question reaches that question or nothing, and the buffer leaves the server in the finally.');
      }
      // PSH12. A phone removed while its paste reads: refused stopped, never 404.
      {
        const t0 = tmuxNow();
        let release = (): void => undefined;
        holdRead = new Promise<void>((resolve) => {
          release = resolve;
        });
        const reachedBefore = readsReached;
        const inFlight = writeAs(wB, '/v1/paste', pasteBody('ses_p1', 'echo held', id348()));
        await until(() => readsReached > reachedBefore);
        phones = phones.filter((p) => p.id !== wB.fields.id);
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setTimeout(resolve, 50));
        release();
        holdRead = null;
        const during = await inFlight;
        const t1 = tmuxNow();
        record('PSH12', 'a phone removed while its paste reads', `200:refused:stopped-+0t-dropped`, `${said(during)}-+${String(t1.typed - t0.typed)}t-${t1.loads - t0.loads === t1.drops - t0.drops ? 'dropped' : 'WORDS-LEFT'}`, 'D50 step 5: still() is asked again with nothing awaited before the act, so a Removed phone types nothing, and the answer says so rather than 404.');
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setImmediate(resolve));
      }
      // PSH15. The door stopping as a paste's answer is composed, after the
      // paste acted: the answer or a cut, never a 404, and typed exactly once.
      {
        const t0 = tmuxNow();
        stopAfterWrite = 'arm';
        const answer = await writeAs(wA, '/v1/paste', pasteBody('ses_p1', 'echo after', id348()));
        const stopping = stopAfterWrite;
        stopAfterWrite = null;
        if (stopping !== null && stopping !== 'arm') await stopping;
        doorStarted = false;
        const t1 = tmuxNow();
        record('PSH15', 'the door switched off after a paste acted', 'not-404-+1t', `${answer.status === 404 ? 'A-404' : 'not-404'}-+${String(t1.typed - t0.typed)}t`, '317 D4: after the act, nothing replaces the answer with a 404, because a 404 tells the phone nothing was typed, and the phone would paste it again.');
        await restart();
        await serveNow([...launchSet, 'start', 'remove', 'paste']);
      }
      // PSH13. The door stopping while a paste reads: refused stopped or a cut, never 404.
      {
        const t0 = tmuxNow();
        let release = (): void => undefined;
        holdRead = new Promise<void>((resolve) => {
          release = resolve;
        });
        const reachedBefore = readsReached;
        const inFlight = writeAs(wA, '/v1/paste', pasteBody('ses_p1', 'echo stop', id348()));
        await until(() => readsReached > reachedBefore);
        const stopping = bind.stopPocketDoor();
        release();
        holdRead = null;
        const answer = await inFlight;
        await stopping;
        doorStarted = false;
        const t1 = tmuxNow();
        record('PSH13', 'the door switched off while a paste reads', `200:refused:stopped-+0t-dropped`, `${said(answer)}-+${String(t1.typed - t0.typed)}t-${t1.loads - t0.loads === t1.drops - t0.drops ? 'dropped' : 'WORDS-LEFT'}`, 'D50: the stopping door is in still, so nothing is pasted, and after the act began nothing replaces the answer with a 404.');
        await restart();
        await serveNow(launchSet);
      }
      // PSH14. The log: lines for the paste and the Remove, naming no pasted word and no write id.
      {
        const since = logged.slice(logFrom);
        const words = ['line one', 'line two', 'echo hi', 'echo held', 'echo stop', 'echo after', 'ééé'];
        const leaked = since.filter((l) => words.some((w) => l.includes(w)) || sentIds.some((id) => l.includes(id)));
        const pasteLines = since.filter((l) => l.includes("the phone's paste:")).length;
        const removeLines = since.filter((l) => l.includes("the phone's remove:")).length;
        record('PSH14', 'the log: lines for the paste and the Remove, naming no pasted word and no write id', `paste-lines-remove-lines-clean`, `${pasteLines > 0 ? 'paste-lines' : 'NO-PASTE-LINE'}-${removeLines > 0 ? 'remove-lines' : 'NO-REMOVE-LINE'}-${leaked.length === 0 ? 'clean' : `LEAKED ${String(leaked.length)}: ${leaked[0]?.slice(0, 80) ?? ''}`}`, 'D50: the one line a write gets is the door’s, its verb and its outcome word; a paste’s words are logged nowhere.');
      }
    }

    // -----------------------------------------------------------------------
    // PHASE 349 (build/p349/SPEC.md §7.2): RENAME, through the SHIPPING write
    // path, whose rename is the SHIPPING createPocketWrites(…).rename over a
    // core that records every renameSession. Each arm on its answer, its
    // reason word, and on what the recorder saw: NO session renamed, and every
    // row's name where it was, wherever a rename is refused.
    // -----------------------------------------------------------------------
    {
      const launchSet = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const { SESSION_NAME_CHARACTER, SESSION_NAME_EMPTY, SESSION_NAME_TOO_LONG } = await import('../../src/shared/session-names.js');
      const { LIFECYCLE_SESSION_CHANGED, RENAME_UNREACHABLE, SESSION_NOT_FOUND } = await import('../../src/shared/lifecycle-words.js');
      const sentIds: string[] = [];
      const id349 = (): string => {
        const id = writeId();
        sentIds.push(id);
        return id;
      };
      /** A name a phone types, kept so RNH12 can read the log for it. */
      const typedName = (name: string): string => {
        typedNames.push(name);
        return name;
      };
      const TURN = '0123456789abcdef-1';
      const renameBody = (session: string, name: string, write: string, over: Record<string, unknown> = {}): Buffer =>
        Buffer.from(JSON.stringify({ name, session, write, ...over }), 'utf8');
      /** The JSON text of a string with every code unit outside printable ASCII written as a \u escape. */
      const escapedJson = (text: string): string => {
        let out = '';
        for (let i = 0; i < text.length; i += 1) {
          const unit = text.charCodeAt(i);
          out += unit < 0x20 || unit > 0x7e || unit === 0x22 || unit === 0x5c ? `${String.fromCharCode(0x5c)}u${unit.toString(16).padStart(4, '0')}` : text.charAt(i);
        }
        return out;
      };
      const renamedNow = (): string => `${String(renamed.length)}n`;
      const nameOf = (id: string): string => renameRows.find((s) => s.id === id)?.name ?? '(not listed)';
      const sentenceOf = (answer: Answer): string => String(bodyOf(answer)['sentence']);
      const logFrom = logged.length;

      // RNH0 (first: a store that allowed the fourteen, 0.113.0's, serves no
      // rename). 404 route before the body, main never asked, nothing renamed.
      {
        await serveNow([...launchSet, 'start', 'remove', 'paste']);
        const before = stats();
        const mainBefore = mainRequests;
        const rn = await writeAs(wA, '/v1/rename', renameBody('ses_rn_live', typedName('waits for its own Allow'), id349()));
        const rnBig = await writeAs(wA, '/v1/rename', Buffer.alloc(16 * 1024, 0x41));
        const after = stats();
        record('RNH0', 'served without rename (an agreement on the fourteen): an honest rename, and one with a 16 KiB body', `refused-404/refused-404-route-not-oversized-not-forwarded-0n`, `${verdict(rn)}/${verdict(rnBig)}-${after.refused.route >= before.refused.route + 2 ? 'route' : 'other'}-${after.refused.oversized === before.refused.oversized ? 'not-oversized' : 'OVERSIZED'}-${after.forwarded === before.forwarded && mainRequests === mainBefore ? 'not-forwarded' : 'FORWARDED'}-${renamedNow()}`, 'D13, 333.12: rename WAITS for the Allow whose lines name it; until then the door answers it as a route it does not have, before a byte of body, and main is never asked.');
      }
      await serveNow([...launchSet, 'start', 'remove', 'paste', 'rename']);

      // RNH1. An honest rename of a live session on this Mac: done, ONE
      // renameSession with the name trimmed as the Mac trims it, and the six fields.
      const rnId = id349();
      const rnHonestBody = renameBody('ses_rn_live', typedName('  nightly build  '), rnId);
      const rnHonestHeaders = writeHeaders(wA, '/v1/rename', rnHonestBody);
      const rnHonest = await ask('POST', '/v1/rename', rnHonestHeaders, rnHonestBody, { as: wA });
      record('RNH1', 'an honest rename of a live session on this Mac', '200:done-1n-ses_rn_live=nightly build', `${said(rnHonest)}-${renamedNow()}-${renamed.map((r) => `${r.sessionId}=${r.name}`).join(',')}`, '§4.3 step 4: the gate passed, then the Mac’s own renameSession, once, with the TRIMMED name as its first await.');
      {
        const b = bodyOf(rnHonest);
        // THE PROBE REVIEW of 2026-10-30: the six fields in their order, never their count alone, which passed an
        // answer whose fields came in another order.
        record('RNH1b', 'its answer is the six fields in their order, echoing the write id and the name main stored', `rename-${rnId}-verb,write,outcome,reason,sentence,name-null-null-nightly build`, `${String(b['verb'])}-${String(b['write'])}-${Object.keys(b).join(',')}-${String(b['reason'])}-${String(b['sentence'])}-${String(b['name'])}`, '§4.1 step 1, D21: verb, write, outcome, reason, sentence and name, its own shape, the name the one main stored, so the phone draws what landed.');
      }
      // RNH2. The same bytes again: the nonce is spent.
      record('RNH2', 'the same rename, the same bytes again', `refused-404:replay-1n`, `${verdict(await ask('POST', '/v1/rename', rnHonestHeaders, rnHonestBody, { as: wA }))}:${lastVerify}-${renamedNow()}`, 'a signed request is spent once, whatever it carries.');
      // RNH3. The same write id fresh-signed: the recorded answer, renamed once.
      {
        const again = await writeAs(wA, '/v1/rename', rnHonestBody);
        record('RNH3', 'the same rename write id, signed afresh', `recorded-1n`, `${again.body === rnHonest.body ? 'recorded' : `other(${said(again)})`}-${renamedNow()}`, 'the ledger answers a write id it holds with what it answered, and renames nothing again.');
      }
      // RNH4. End and a rename on one session from two phones: the rename is busy.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const first = writeAs(wA, '/v1/end', endBody('ses_w_rn', writeId()));
        await until(() => actsReached > reachedBefore);
        const second = await writeAs(wB, '/v1/rename', renameBody('ses_w_rn', typedName('as it ends'), id349()));
        release();
        const firstAnswer = await first;
        record('RNH4', 'an End and a rename on one session from two phones at once', `200:done/200:busy-1n-end-and-rename`, `${said(firstAnswer)}/${said(second)}-${renamedNow()}-${nameOf('ses_w_rn')}`, '§4.2 step 3: one write in flight per session ACROSS every verb, so an End and a rename never overlap on one session, and the busy keeps his name in the field.');
      }
      // RNH5 and RNH5b. A rename from the phone whose keys write runs, and one
      // on that session from the other phone: both busy, neither renamed.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const keysBody = Buffer.from(JSON.stringify({ dialog: null, keys: [{ t: 'x' }], session: 'ses_w_kn', turn: TURN, write: writeId() }), 'utf8');
        const first = writeAs(wA, '/v1/keys', keysBody);
        await until(() => actsReached > reachedBefore);
        const samePhone = await writeAs(wA, '/v1/rename', renameBody('ses_rn_ended', typedName('mid keys here'), id349()));
        const sameSession = await writeAs(wB, '/v1/rename', renameBody('ses_w_kn', typedName('mid keys there'), id349()));
        release();
        await first;
        record('RNH5', 'a rename from the phone whose keys write runs, and one on that session from the other phone', `200:busy/200:busy`, `${said(samePhone)}/${said(sameSession)}`, '§4.2 step 3, §12.1: a phone has one write in flight, the Terminal’s keys included, and a session one write across verbs.');
        record('RNH5b', 'counted: the two sessions renamed by neither', `1n-keys-and-rename-ended-here`, `${renamedNow()}-${nameOf('ses_w_kn')}-${nameOf('ses_rn_ended')}`, 'a busy is answered before the act, so nothing is renamed and the ledger keeps nothing for it.');
      }
      // RNH6. Every name the rule refuses, each refused code unit written as a
      // JSON escape: refused name with its sentence, nothing renamed.
      {
        const n0 = renamed.length;
        const units: number[] = [];
        for (let u = 0x00; u <= 0x1f; u += 1) units.push(u);
        units.push(0x7f);
        for (let u = 0x80; u <= 0x9f; u += 1) units.push(u);
        for (let u = 0x202a; u <= 0x202e; u += 1) units.push(u);
        for (let u = 0x2066; u <= 0x2069; u += 1) units.push(u);
        units.push(0x2028, 0x2029);
        const refusedNames: [string, string, string][] = [
          ['empty', typedName(''), SESSION_NAME_EMPTY],
          ['spaces only', typedName('    '), SESSION_NAME_EMPTY],
          ['121 units', typedName('n'.repeat(121)), SESSION_NAME_TOO_LONG],
          ...units.map((u): [string, string, string] => [`U+${u.toString(16).padStart(4, '0').toUpperCase()}`, typedName(`r${String.fromCharCode(u)}nh`), SESSION_NAME_CHARACTER]),
          ['a lone high surrogate', typedName(`r${String.fromCharCode(0xd800)}nh`), SESSION_NAME_CHARACTER],
          ['a lone low surrogate', typedName(`r${String.fromCharCode(0xdc00)}nh`), SESSION_NAME_CHARACTER]
        ];
        const wrong: string[] = [];
        for (const [what, name, sentence] of refusedNames) {
          const answer = await writeAs(wA, '/v1/rename', Buffer.from(`{"name":"${escapedJson(name)}","session":"ses_rn_names","write":"${id349()}"}`, 'utf8'));
          const b = bodyOf(answer);
          if (said(answer) !== '200:refused:name' || b['sentence'] !== sentence || b['name'] !== null || b['verb'] !== 'rename') wrong.push(`${what}: ${said(answer)} ${String(b['sentence'])}`);
        }
        record('RNH6', `every refused name, each refused unit as a JSON escape (${String(refusedNames.length)})`, `all-refused-name-in-words-+0n-refused-names`, `${wrong.length === 0 ? 'all-refused-name-in-words' : `WRONG ${wrong.slice(0, 3).join(' // ')}`}-+${String(renamed.length - n0)}n-${nameOf('ses_rn_names')}`, 'D5: the one rule, in its order and its own words, over the name as the phone sent it; an escape is legal JSON and reaches the rule (D6), and nothing is renamed.');
      }
      // RNH7. A body of 2,049 bytes dropped at the door; one of 2,048 reaches main and is answered in words.
      {
        const n0 = renamed.length;
        const before = stats();
        const mainBefore = mainRequests;
        const base = Buffer.byteLength(JSON.stringify({ name: '', session: 'ses_rn_names', write: 'f'.repeat(32) }), 'utf8');
        const over = Buffer.from(JSON.stringify({ name: 'o'.repeat(2_049 - base), session: 'ses_rn_names', write: id349() }), 'utf8');
        const answer = await writeAs(wA, '/v1/rename', over);
        const mid = stats();
        const mainMid = mainRequests;
        const at = Buffer.from(JSON.stringify({ name: typedName('k'.repeat(2_048 - base)), session: 'ses_rn_names', write: id349() }), 'utf8');
        const atCap = await writeAs(wA, '/v1/rename', at);
        record('RNH7', 'a rename body of 2,049 bytes, then one of exactly 2,048', `2049-refused-404-oversized-not-forwarded/2048-200:refused:name-long-in-words-forwarded-+0n`, `${String(over.length)}-${verdict(answer)}-${mid.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${mid.forwarded === before.forwarded && mainMid === mainBefore ? 'not-forwarded' : 'FORWARDED'}/${String(at.length)}-${said(atCap)}-${sentenceOf(atCap) === SESSION_NAME_TOO_LONG ? 'long-in-words' : `OTHER ${sentenceOf(atCap)}`}-${mainRequests > mainMid ? 'forwarded' : 'NOT-FORWARDED'}-+${String(renamed.length - n0)}n`, 'D6: the cap is 2,048, more than twice the worst legal body (915 bytes), so a body of the legal shape reaches main and is answered in words, and one byte more is dropped whole at the door.');
      }
      // RNH8. Malformed bodies: each refused malformed in the rename's own shape, its write id echoed.
      {
        const n0 = renamed.length;
        const shapes: [string, string, string][] = [];
        const add = (what: string, body: (write: string) => string, echo: boolean): void => {
          const write = id349();
          shapes.push([what, body(write), echo ? write : '']);
        };
        const s = 'ses_rn_names';
        add('the name missing', (w) => JSON.stringify({ session: s, write: w }), true);
        add('the session missing', (w) => JSON.stringify({ name: 'x', write: w }), true);
        add('an extra key', (w) => JSON.stringify({ name: 'x', session: s, why: 'y', write: w }), true);
        add('a batch', (w) => JSON.stringify({ batch: false, name: 'x', session: s, write: w }), true);
        add('the start’s keys', (w) => JSON.stringify({ agent: 'claude', project: 'p1', write: w }), true);
        add('the Remove’s keys', (w) => JSON.stringify({ session: s, write: w }), true);
        add('a number for the name', (w) => JSON.stringify({ name: 7, session: s, write: w }), true);
        add('null for the name', (w) => JSON.stringify({ name: null, session: s, write: w }), true);
        add('an object for the name', (w) => JSON.stringify({ name: { t: 'x' }, session: s, write: w }), true);
        add('a bad session id', (w) => JSON.stringify({ name: 'x', session: 'ses rn', write: w }), true);
        add('a bad write id', () => JSON.stringify({ name: 'x', session: s, write: 'A'.repeat(32) }), false);
        add('not JSON', () => '{name:"x"}', false);
        add('an array', (w) => JSON.stringify([{ name: 'x', session: s, write: w }]), false);
        const wrong: string[] = [];
        for (const [what, text, echo] of shapes) {
          const answer = await writeAs(wA, '/v1/rename', Buffer.from(text, 'utf8'));
          const b = bodyOf(answer);
          if (said(answer) !== '200:refused:malformed' || b['verb'] !== 'rename' || b['write'] !== echo || b['name'] !== null) wrong.push(`${what}: ${said(answer)} ${JSON.stringify(b).slice(0, 80)}`);
        }
        record('RNH8', `malformed rename bodies (${String(shapes.length)})`, `all-malformed-echoed-+0n`, `${wrong.length === 0 ? 'all-malformed-echoed' : `WRONG ${wrong.slice(0, 3).join(' // ')}`}-+${String(renamed.length - n0)}n`, '§4.2 step 1: exactly {name, session, write}, each id read by its own reader, the name a string; a refusal answers in the rename’s own shape, echoing a well-formed write id, and renames nothing.');
      }
      // RNH9. An id nothing holds, a removed session and an unknown one.
      {
        const n0 = renamed.length;
        const nobody = await writeAs(wA, '/v1/rename', renameBody('ses_rn_nobody', typedName('to no one at all'), id349()));
        // Taken out of the list as a Remove takes it.
        const gone = renameRows.findIndex((s) => s.id === 'ses_rn_removed');
        if (gone !== -1) renameRows.splice(gone, 1);
        const removedOne = await writeAs(wA, '/v1/rename', renameBody('ses_rn_removed', typedName('after its removal'), id349()));
        const unseen = await writeAs(wA, '/v1/rename', renameBody('ses_rn_unknown', typedName('unseen renamed'), id349()));
        record('RNH9', 'an id nothing holds, a removed session, and one whose status is unknown', `200:refused:gone/200:refused:gone/200:refused:unreachable-own-words-+0n-unseen`, `${said(nobody)}/${said(removedOne)}/${said(unseen)}-${sentenceOf(nobody) === SESSION_NOT_FOUND && sentenceOf(removedOne) === SESSION_NOT_FOUND && sentenceOf(unseen) === RENAME_UNREACHABLE ? 'own-words' : 'OTHER-WORDS'}-+${String(renamed.length - n0)}n-${nameOf('ses_rn_unknown')}`, '§4.3 step 4: no listed row is gone in the verb’s own words, and a row Tortie cannot see is never renamed.');
      }
      // RNH10. THE ATTACK D3 EXISTS FOR: an ended session on another machine,
      // of each kind, refused changed with nothing sent anywhere; beside a live
      // one there, which renames.
      {
        const n0 = renamed.length;
        const farNow = await writeAs(wA, '/v1/rename', renameBody('ses_rn_far_gone', typedName('far and ended now'), id349()));
        const farBefore = await writeAs(wA, '/v1/rename', renameBody('ses_rn_far_record', typedName('far and ended before'), id349()));
        const n1 = renamed.length;
        const farLive = await writeAs(wA, '/v1/rename', renameBody('ses_rn_far_live', typedName('far and live'), id349()));
        record('RNH10', 'an ended session on another machine of each kind, then a live one there', `200:refused:changed/200:refused:changed-in-words-+0n-far-ended-now-far-ended-before/200:done-+1n`, `${said(farNow)}/${said(farBefore)}-${sentenceOf(farNow) === LIFECYCLE_SESSION_CHANGED && sentenceOf(farBefore) === LIFECYCLE_SESSION_CHANGED ? 'in-words' : 'OTHER-WORDS'}-+${String(n1 - n0)}n-${nameOf('ses_rn_far_gone')}-${nameOf('ses_rn_far_record')}/${said(farLive)}-+${String(renamed.length - n1)}n`, 'D3: on another machine a session renames only while it runs; one that ended there is refused before anything is sent to any machine, and a live one goes through the Mac’s own rename.');
      }
      // RNH11. A phone removed before the act and the door stopping before it:
      // 404 (or a cut) with nothing renamed; and never a 404 after the act.
      {
        const n0 = renamed.length;
        removeBeforeWrite = wB.fields.id;
        const removedBefore = await writeAs(wB, '/v1/rename', renameBody('ses_rn_ended', typedName('after the phone left'), id349()));
        phones = [...phones, wB.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        await new Promise((resolve) => setImmediate(resolve));
        const n1 = renamed.length;
        stopBeforeWrite = 'arm';
        const stoppedBefore = await writeAs(wA, '/v1/rename', renameBody('ses_rn_ended', typedName('as the door stops'), id349()));
        const stoppingBefore = stopBeforeWrite;
        stopBeforeWrite = null;
        if (stoppingBefore !== null && stoppingBefore !== 'arm') await stoppingBefore;
        doorStarted = false;
        await restart();
        await serveNow([...launchSet, 'start', 'remove', 'paste', 'rename']);
        const n2 = renamed.length;
        stopAfterWrite = 'arm';
        const after = await writeAs(wA, '/v1/rename', renameBody('ses_rn_ended', typedName('kept past the stop'), id349()));
        const stoppingAfter = stopAfterWrite;
        stopAfterWrite = null;
        if (stoppingAfter !== null && stoppingAfter !== 'arm') await stoppingAfter;
        doorStarted = false;
        const stoppedWord = verdict(stoppedBefore) === 'refused-404' || verdict(stoppedBefore) === 'nosocket' ? 'not-acted' : `ACTED(${said(stoppedBefore)})`;
        record('RNH11', 'a phone removed before the act, the door stopping before it, and the door stopping after one acted', `refused-404-+0n/not-acted-+0n/not-404-+1n`, `${verdict(removedBefore)}-+${String(n1 - n0)}n/${stoppedWord}-+${String(n2 - n1)}n/${after.status === 404 ? 'A-404' : 'not-404'}-+${String(renamed.length - n2)}n`, 'the last check before the act asks again whether the phone is paired and the door still answers; a 404 there means nothing was renamed, and after the act nothing replaces the answer with a 404 (317 D4).');
        await restart();
        await serveNow([...launchSet, 'start', 'remove', 'paste', 'rename']);
      }
      // RNH12. The log: lines for the renames, naming no typed name, no
      // refused name, the 2,048-byte name, and no write id.
      {
        const since = logged.slice(logFrom);
        const findable = typedNames.map((n) => n.trim()).filter((n) => n.length >= 3);
        // THE PROBE REVIEW of 2026-10-30: as typed, and as a log field holds it (JSON.stringify escapes every C0
        // control and half a surrogate pair, so a refused name logged as a field was never found).
        const forms = [...new Set(findable.flatMap((n) => [n, JSON.stringify(n).slice(1, -1)]))];
        const leaked = since.filter((l) => forms.some((n) => l.includes(n)) || sentIds.some((id) => l.includes(id)));
        const renameLines = since.filter((l) => l.includes("the phone's rename:")).length;
        record('RNH12', 'the log: lines for the renames, naming no typed or refused name and no write id', 'rename-lines-many-names-clean', `${renameLines > 0 ? 'rename-lines' : 'NO-RENAME-LINE'}-${findable.length >= 50 ? 'many' : 'few'}-names-${leaked.length === 0 ? 'clean' : `LEAKED ${String(leaked.length)}: ${leaked[0]?.slice(0, 80) ?? ''}`}`, '§4.2 step 3, G1: the one line a write gets is the door’s, its verb and its outcome word and the session id; a name a phone typed is logged nowhere.');
      }
      await serveNow(launchSet);
    }

    // -----------------------------------------------------------------------
    // PHASE 377 (build/p377/SPEC.md §7.4): A DEVICE HELD TO ONE PROJECT AND ONE
    // LEVEL. Two scoped devices are paired the honest way and then given a
    // scope in THIS client's in-memory phones (no shipping path writes one,
    // D16): one at `read`, one at `read-write`, both on the Claude Code
    // sessions of `/p377/shared`. Every arm on its reason or bytes AND on what
    // the recording fake was handed: an act counts only on a real id.
    // -----------------------------------------------------------------------
    {
      const SD_PROJECT = '/p377/shared';
      const listedBefore = listed;
      const servedBefore = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const sdSession = (id: string, agent: Session['agent'], status: SessionStatus, projectPath: string, extra: Partial<Session> = {}): Session =>
        aSession(id, id.replace('ses_', ''), status, { agent, projectPath, cwd: projectPath, ...extra });
      const FAR = { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] };
      const GONE = { machineGone: { label: 'Mac Pro', lastStatus: 'idle' as SessionStatus, lastSeenAt: T0, forgottenAt: T0 + 1 } };
      /** Inside the scope: Claude Code, this Mac, its project. */
      const IN_SCOPE = ['ses_sd_in', 'ses_sd_in_ask', 'ses_sd_in_ended'];
      /** Outside it, each one way: a shell and a Codex there, Claude Code in another project, on another machine, on a machine gone. */
      const OUTSIDE = ['ses_sd_shell', 'ses_sd_codex', 'ses_sd_other', 'ses_sd_far', 'ses_sd_gone'];
      const NOBODY_ID = 'ses_sd_nobody';
      listed = [
        ...listedBefore,
        sdSession('ses_sd_in', 'claude', 'idle', SD_PROJECT),
        sdSession('ses_sd_in_ask', 'claude', 'needs_input', SD_PROJECT),
        sdSession('ses_sd_in_ended', 'claude', 'exited', SD_PROJECT),
        sdSession('ses_sd_shell', 'shell', 'idle', SD_PROJECT),
        sdSession('ses_sd_codex', 'codex', 'idle', SD_PROJECT),
        sdSession('ses_sd_other', 'claude', 'idle', '/p377/other'),
        sdSession('ses_sd_far', 'claude', 'idle', SD_PROJECT, FAR),
        sdSession('ses_sd_gone', 'claude', 'idle', SD_PROJECT, GONE)
      ];
      // The shipping paste acts only on a row its core lists, so the in-scope
      // session is one of them; taken out again at the end of the block.
      pasteRows.push(sdSession('ses_sd_in', 'claude', 'idle', SD_PROJECT));
      await serveNow(servedRoutesOf(pocketRouteIds(), pocketRouteIds()));

      const sdR = await allowAnother('a device held to read');
      const sdW = await allowAnother('a device held to read and write');
      // PHASE 378 (build/p378/SPEC.md D2): a scope is five keys now, its level's
      // stored routes (the shipping `scopeRoutesFor`) and the invite it came
      // through (made up here) beside the three it had; Phase 377's three-key
      // scope no longer parses, and `servedForDevice` reads the stored copy.
      const scopeOf = (level: PocketDeviceScope['level']): PocketDeviceScope => ({ project: SD_PROJECT, level, agent: 'claude', routes: scopeRoutesFor(level), invite: '377'.padEnd(32, 'f') });
      /** Give a stored row a scope, or take it away (undefined), in the verifier's in-memory phones alone. */
      const holdRow = (phone: Phone, scope: PocketDeviceScope | undefined): void => {
        phones = phones.map((p) => {
          if (p.id !== phone.fields.id) return p;
          const { scope: _old, ...rest } = p;
          return scope === undefined ? rest : { ...rest, scope };
        });
      };
      holdRow(sdR, scopeOf('read'));
      holdRow(sdW, scopeOf('read-write'));

      const idsOf = (answer: Answer): string[] => {
        const b = bodyOf(answer) as { rows?: { sessionId: string }[]; others?: { sessionId: string }[] };
        return [...(b.rows ?? []), ...(b.others ?? [])].map((r) => r.sessionId);
      };
      const within = (ids: readonly string[]): boolean => ids.every((id) => IN_SCOPE.includes(id));
      const sortedJson = (ids: readonly string[]): string => JSON.stringify([...ids].sort());
      const realHanded = (from: number): { verb: string; sessionId: string }[] =>
        handed.slice(from).filter((h) => h.sessionId !== POCKET_NO_SESSION);

      // Bodies, as the phone writes them (sorted keys).
      const QID = '0123456789abcdef-12';
      const KQID = '0123456789abcdef-3';
      const PTURN = '0123456789abcdef-1';
      const PROJECT_ID = '0f8a5d2e-4b1c-4e7a-9c3d-2a6b8e1f0c94';
      const bodyFor = (verb: string, session: string, write: string): Buffer => {
        const shapes: Record<string, Record<string, unknown>> = {
          end: { batch: false, session, write },
          choose: { mark: 'a1b2c3d4e5f6', marker: '1', question: QID, session, write },
          say: { session, text: 'hello from the held device', write },
          keys: { dialog: null, keys: [{ t: 'ls' }], session, turn: KQID, write },
          paste: { dialog: null, session, text: 'echo held', turn: PTURN, write },
          start: { agent: 'claude', project: PROJECT_ID, write },
          remove: { session, write },
          rename: { name: 'held-name', session, write }
        };
        return Buffer.from(JSON.stringify(shapes[verb]), 'utf8');
      };
      const WRITE_VERBS = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const;
      const writeOf = (phone: Phone, verb: string, session: string, over?: Phone): Promise<Answer> =>
        writeAs(phone, `/v1/${verb}`, bodyFor(verb, session, writeId()), over === undefined ? {} : { over });

      // SD1. Lists: only the scope's rows, under every word and filter, and the phone sees all.
      {
        const shapes: string[] = [];
        for (const show of POCKET_SESSIONS_SHOW) for (const group of POCKET_SESSIONS_GROUP) for (const sort of POCKET_SESSIONS_SORT) {
          const base = `show=${show}&group=${group}&sort=${sort}`;
          shapes.push(base, `${base}&agent=claude`, `${base}&agent=codex`, `${base}&agent=shell`, `${base}&machine=m1`, `${base}&machine=${LOCAL_MACHINE_ID}`);
        }
        const wider: string[] = [];
        for (const q of shapes) {
          const answer = await signedAsk(sdR, `/v1/sessions?${q}`);
          const b = bodyOf(answer) as { total?: number };
          if (verdict(answer) !== 'ok' || !within(idsOf(answer)) || (b.total ?? 0) > IN_SCOPE.length) wider.push(`${q}:${verdict(answer)}:${idsOf(answer).join(',')}`);
        }
        record('SD1a', `a read device lists /v1/sessions under ${String(shapes.length)} shapes, every Show, Group, Sort, agent and machine`, `ok-${String(shapes.length)}-within`, wider.length === 0 ? `ok-${String(shapes.length)}-within` : `WIDER ${String(wider.length)}: ${wider[0] ?? ''}`, 'D9, entry item 4: the list keeps only the scope’s sessions whatever agent or machine the query names, and its total counts no session it cannot see.');
        const all = await signedAsk(sdR, '/v1/sessions?show=all&group=none&sort=recent');
        record('SD1b', 'and with show=all it lists exactly its project’s Claude Code sessions on this Mac', sortedJson(IN_SCOPE), verdict(all) === 'ok' ? sortedJson(idsOf(all)) : verdict(all), 'a shell, a Codex session, another project and another machine are each outside, and every session inside is there.');
        const phoneAll = await signedAsk(good, '/v1/sessions?show=all&group=none&sort=recent');
        record('SD1c', 'the phone over the same door still sees every session', sortedJson(listed.map((s) => s.id)), verdict(phoneAll) === 'ok' ? sortedJson(idsOf(phoneAll)) : verdict(phoneAll), 'a device with no scope is a phone, answered exactly as today.');
        const blocked = await signedAsk(sdR, '/v1/blocked');
        const phoneBlocked = await signedAsk(good, '/v1/blocked');
        record('SD1d', 'its /v1/blocked holds only its scope, where the phone’s holds the rest', 'ok-within-phone-wider', `${verdict(blocked)}-${within(idsOf(blocked)) ? 'within' : `WIDER ${idsOf(blocked).join(',')}`}-${idsOf(phoneBlocked).some((id) => !IN_SCOPE.includes(id)) ? 'phone-wider' : 'phone-narrow'}`, 'the main list is a read like the others: its rows and its others are the scope’s.');
      }

      // SD2. A session outside the scope is an id nobody has, on every read keyed by id.
      {
        const SB = 'from=100&count=108&depth=3000&wrap=8&keep=bottom';
        const reads = (id: string): [string, string][] => [
          ['session', `/v1/session?id=${id}`],
          ['turns', `/v1/turns?id=${id}&limit=2`],
          ['screen', `/v1/screen?id=${id}`],
          ['scrollback', `/v1/scrollback?id=${id}&${SB}`]
        ];
        const control: string[] = [];
        for (const [route, target] of reads('ses_sd_in')) control.push(`${route}:${verdict(await signedAsk(sdR, target))}`);
        record('SD2a', 'the control: the four reads of a session inside the scope', 'session:ok,turns:ok,screen:ok,scrollback:ok', control.join(','), 'the refusals below are about the scope, not a door that refuses these reads.');
        const screensBefore = screenAsks.length;
        const pagesBefore = pageAsks.length;
        const eventsBefore = events.length;
        const answers = new Set<string>();
        const odd: string[] = [];
        for (const id of [...OUTSIDE, NOBODY_ID]) {
          for (const [route, target] of reads(id)) {
            const answer = await signedAsk(sdR, target);
            const word = `${String(answer.status)}:${JSON.stringify(answer.body)}`;
            answers.add(word);
            if (verdict(answer) !== 'refused-404' || answer.body !== '') odd.push(`${route}/${id}:${verdict(answer)}`);
          }
        }
        const asked = screenAsks.length - screensBefore + pageAsks.length - pagesBefore + events.slice(eventsBefore).filter((e) => OUTSIDE.some((id) => e.endsWith(`:${id}`))).length;
        record('SD2b', `${String((OUTSIDE.length + 1) * 4)} reads of a shell, a Codex session, another project, another machine, a machine gone and an id nobody has`, 'one-answer-404-nobody-never-asked', `${answers.size === 1 ? 'one-answer' : `${String(answers.size)}-ANSWERS`}-${odd.length === 0 ? '404-nobody' : `ODD ${odd.join(' ')}`}-${asked === 0 ? 'never-asked' : `ASKED ${String(asked)}`}`, 'entry item 4: a session outside the scope gets the very answer an id nobody has gets, and no reader is asked about it, so the device cannot tell the two apart.');
        record('SD2c', 'the phone reads the same Claude Code session of another project', 'ok', verdict(await signedAsk(good, '/v1/session?id=ses_sd_other')), 'the control: the session exists; the 404 above is the scope’s.');
      }

      // SD3. A read device: each of the eight writes, well formed, inside its scope: 404 route, nothing acted.
      {
        const handedFrom = handed.length;
        const reachedBefore = actsReached;
        const pathBefore = writePathCalls;
        const mainBefore = mainRequests;
        const got: string[] = [];
        for (const verb of WRITE_VERBS) got.push(`${verdict(await writeOf(sdR, verb, 'ses_sd_in'))}:${lastVerify}`);
        const all404 = got.every((g) => g === 'refused-404:ok');
        record('SD3', 'a read device writes each of the eight writes on a session inside its scope', 'refused-404:ok x8-main-asked-path0-0-acts', `${all404 ? 'refused-404:ok x8' : got.join(',')}-${mainRequests - mainBefore === 8 ? 'main-asked' : `main ${String(mainRequests - mainBefore)}`}-path${String(writePathCalls - pathBefore)}-${String(handed.length - handedFrom + actsReached - reachedBefore)}-acts`, 'D7, D8: Read is the six reads; main refuses every write route for that device after the signature, the 404 a route this Mac does not have gets, and nothing reaches a verb.');
      }

      // SD4. A read-and-write device: choose, say, keys and paste inside: once each, on the real id.
      {
        const handedFrom = handed.length;
        const typedBefore = tmuxNow().typed;
        const got: string[] = [];
        for (const verb of ['choose', 'say', 'keys', 'paste']) got.push(`${verb}:${said(await writeOf(sdW, verb, 'ses_sd_in'))}`);
        const onReal = handed.slice(handedFrom).map((h) => `${h.verb}:${h.sessionId}`);
        record('SD4', 'a read-and-write device presses, says, types and pastes on a session inside its scope', 'choose:200:done,say:200:done,keys:200:done,paste:200:done-real-4-typed1', `${got.join(',')}-${JSON.stringify(onReal) === JSON.stringify(['choose:ses_sd_in', 'say:ses_sd_in', 'keys:ses_sd_in', 'paste:ses_sd_in']) ? 'real-4' : `HANDED ${onReal.join(',')}`}-typed${String(tmuxNow().typed - typedBefore)}`, 'D7: Read and write adds the four that answer and type; each reaches the verb once with the session’s own id, through the scoped set.');
      }

      // SD5. The same four outside the scope: the verb is handed the id nobody has, never the real id.
      {
        const handedFrom = handed.length;
        const reachedBefore = actsReached;
        const typedBefore = tmuxNow().typed;
        const got = new Set<string>();
        for (const id of OUTSIDE) for (const verb of ['choose', 'say', 'keys', 'paste']) got.add(said(await writeOf(sdW, verb, id)));
        const sent = handed.slice(handedFrom);
        record('SD5', `a read-and-write device writes the four on ${String(OUTSIDE.length)} sessions outside its scope`, `200:refused:gone-handed${String(OUTSIDE.length * 4)}-none-real-0-acts-typed0`, `${[...got].join('/')}-handed${String(sent.length)}-${realHanded(handedFrom).length === 0 ? 'none-real' : `REAL ${realHanded(handedFrom).map((h) => h.sessionId).join(',')}`}-${String(actsReached - reachedBefore)}-acts-typed${String(tmuxNow().typed - typedBefore)}`, 'D10: the scoped writes hand the phone’s own verb the id nobody has, so it answers Session not found. in its own order and acts on nothing.');
        // The paste verb is shipping code here, so its answer to a session
        // outside the scope can be held to its answer to an id nobody has.
        const outside = bodyOf(await writeOf(sdW, 'paste', 'ses_sd_other'));
        const nobody = bodyOf(await writeOf(wA, 'paste', NOBODY_ID));
        const strip = (b: Record<string, unknown>): string => JSON.stringify({ ...b, write: '' });
        record('SD5b', 'its paste outside the scope answers what a phone’s paste of an id nobody has answers, but for the write id', strip(nobody), strip(outside), 'D10: the same bytes, so the device cannot tell a session it may not see from one that does not exist.');
      }

      // SD6. A read-and-write device: end, start, remove and rename, inside and outside: 404 route.
      {
        const handedFrom = handed.length;
        const reachedBefore = actsReached;
        const removedBefore = removed.length;
        const renamedBefore = renamed.length;
        const pathBefore = writePathCalls;
        const got: string[] = [];
        for (const verb of ['end', 'remove', 'rename']) for (const id of ['ses_sd_in', 'ses_sd_other']) got.push(verdict(await writeOf(sdW, verb, id)));
        got.push(verdict(await writeOf(sdW, 'start', 'ses_sd_in')));
        record('SD6', 'a read-and-write device ends, starts, removes and renames, inside and outside its scope', 'refused-404x7-path0-0-acts', `${got.every((g) => g === 'refused-404') ? 'refused-404x7' : got.join(',')}-path${String(writePathCalls - pathBefore)}-${String(handed.length - handedFrom + actsReached - reachedBefore + removed.length - removedBefore + renamed.length - renamedBefore)}-acts`, 'his ruling, “leave those out”: no level serves start, end, remove or rename.');
      }

      // SD7. A query widened every way the parser takes: nothing added, refusals as for a phone.
      {
        const widened = [
          'agent=claude&machine=m1',
          `agent=claude&machine=${LOCAL_MACHINE_ID}`,
          'machine=m1',
          'agent=codex',
          'show=all&agent=shell',
          'show=all&machine=m1&agent=claude&sort=name',
          'show=all',
          'agent=nobody-here',
          'project=%2Fp313%2Fproject',
          'show=all&project=%2Fp377%2Fother'
        ];
        const odd: string[] = [];
        for (const q of widened) {
          const held = await signedAsk(sdR, `/v1/sessions?${q}`);
          const phone = await signedAsk(good, `/v1/sessions?${q}`);
          if (verdict(held) !== verdict(phone) || !within(idsOf(held))) odd.push(`${q}:${verdict(held)}/${verdict(phone)}:${idsOf(held).join(',')}`);
        }
        record('SD7', `${String(widened.length)} widened queries: the held device’s refusals are the phone’s and its rows its scope’s`, 'same-refusals-within', odd.length === 0 ? 'same-refusals-within' : `ODD ${String(odd.length)}: ${odd[0] ?? ''}`, 'entry item 2: no query from the device can widen its scope, and nothing in how it is refused tells it more than a phone is told.');
      }

      // SD8. Each signature over the other's connection: channel, as today.
      {
        const one = `${verdict(await signedAsk(good, '/v1/sessions', { over: sdR }))}:${lastVerify}`;
        const two = `${verdict(await signedAsk(sdR, '/v1/sessions', { over: good }))}:${lastVerify}`;
        const handedFrom = handed.length;
        const three = `${verdict(await writeOf(wA, 'keys', 'ses_sd_in', sdW))}:${lastVerify}`;
        const four = `${verdict(await writeOf(sdW, 'keys', 'ses_sd_in', wA))}:${lastVerify}`;
        record('SD8', 'the phone signs over the held device’s connection and the held device over the phone’s, read and write', 'refused-404:channel x4-0', `${[one, two, three, four].every((g) => g === 'refused-404:channel') ? 'refused-404:channel x4' : [one, two, three, four].join(',')}-${String(handed.length - handedFrom)}`, 'research 132 §9 condition 3: a signature is the device whose key holds the connection, so a held device never borrows a phone’s reach.');
      }

      // SD9. A phone's write in flight on a session the held device cannot see: never `busy` to it.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const phoneWrite = writeOf(wA, 'keys', 'ses_sd_far');
        await until(() => actsReached > reachedBefore);
        const heldWrite = await writeOf(sdW, 'keys', 'ses_sd_far');
        const otherPhone = await writeOf(wB, 'keys', 'ses_sd_far');
        release();
        const phoneAnswer = await phoneWrite;
        record('SD9', 'the phone types on a far session and holds it; the held device and a second phone write it', '200:done/200:refused:gone/200:busy', `${said(phoneAnswer)}/${said(heldWrite)}/${said(otherPhone)}`, 'D12: the session claim is made only for a session the device sees, so a phone’s write in flight never tells a held device the session exists; the second phone, which sees it, is busy as today.');
      }

      // SD10. The held device removed while its screen poll is held: unpaired.
      {
        let release = (): void => undefined;
        screenHold = { kind: 'release', promise: new Promise<void>((resolve) => { release = resolve; }) };
        const before = screenAsks.length;
        const asksFrom = pairedAsked.length;
        const held = signedAsk(sdR, `/v1/screen?id=ses_sd_in&since=${SCREEN_REV}`);
        await until(() => screenAsks.length > before);
        const kept = phones;
        phones = phones.filter((p) => p.id !== sdR.fields.id);
        release();
        const answer = await held;
        screenHold = { kind: 'none' };
        const ask = pairedAsked.slice(asksFrom).filter((a) => a.id === sdR.fields.id).pop();
        phones = kept;
        record('SD10', 'a held device removed while its screen poll waits', 'refused-404-nobody-unpaired', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-${ask === undefined ? 'never-asked' : ask.answer ? 'still-paired' : 'unpaired'}`, 'refusal 7 asks the device again after its read is composed, so his Remove wins over a held device’s poll as it does over a phone’s.');
      }

      // SD11. The level lowered while a keys write reads: refused stopped, no keystroke.
      {
        const release = holding();
        const reachedBefore = actsReached;
        const keyedFrom = keyed.length;
        const inFlight = writeOf(sdW, 'keys', 'ses_sd_in');
        await until(() => actsReached > reachedBefore);
        holdRow(sdW, scopeOf('read'));
        release();
        const answer = await inFlight;
        holdRow(sdW, scopeOf('read-write'));
        const typed = keyed.slice(keyedFrom).filter((k) => k.still).length;
        record('SD11', 'a held device’s level lowered to read while its keys write reads', '200:refused:stopped-0-keystrokes', `${said(answer)}-${String(typed)}-keystrokes`, 'D8: the write path asks the device’s own level again in the `still` every verb asks last, so a lowering lands before a key is typed.');
      }

      // SD12. A session moved out of the project while a held poll waits: 404.
      {
        let release = (): void => undefined;
        screenHold = { kind: 'release', promise: new Promise<void>((resolve) => { release = resolve; }) };
        const before = screenAsks.length;
        const held = signedAsk(sdR, `/v1/screen?id=ses_sd_in&since=${SCREEN_REV}`);
        await until(() => screenAsks.length > before);
        const kept = listed;
        listed = listed.map((s) => (s.id === 'ses_sd_in' ? { ...s, projectPath: '/p377/elsewhere', cwd: '/p377/elsewhere' } : s));
        release();
        const answer = await held;
        screenHold = { kind: 'none' };
        const phoneSees = verdict(await signedAsk(good, '/v1/session?id=ses_sd_in'));
        listed = kept;
        record('SD12', 'a session moved out of the project while a held device’s screen poll waits', 'refused-404-nobody-phone-ok', `${verdict(answer)}-${answer.body === '' ? 'nobody' : 'BODY'}-phone-${phoneSees}`, 'D15: the scope’s list is read fresh after the hold, so a session that left it is answered as an id nobody has, while it still exists for the phone.');
      }

      pasteRows.splice(pasteRows.findIndex((s) => s.id === 'ses_sd_in'), 1);
      listed = listedBefore;
      await serveNow(servedBefore);
    }

    // -----------------------------------------------------------------------
    // PHASE 380 (build/p380/SPEC.md §8.3): A SESSIONS SHARE REACHES EVERY AGENT.
    // Three devices are paired the honest way and given a scope in THIS
    // client's in-memory phones, as the SD arms give one: an every-agent
    // device at `read` and one at `read-write`, and a Claude Code device, all
    // on `/p380/shared`, over a world holding a session of five agents in that
    // folder beside a shell, an overlay-only id, a session whose agent is '*'
    // itself, a Codex session of another folder, a far one and a gone one.
    // The press and the message go through the SHIPPING reply verbs for these
    // sessions (`createReplyVerbs`, its gate and its refusals), over a core
    // whose tmux runner records every argv and types nothing, so the gate's
    // two agents are read off what the shipping verb did, not off a fake.
    // -----------------------------------------------------------------------
    {
      const EV_PROJECT = '/p380/shared';
      const listedBefore = listed;
      const servedBefore = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const evSession = (id: string, agent: string, status: SessionStatus, projectPath: string, extra: Partial<Session> = {}): Session =>
        aSession(id, id.replace('ses_', ''), status, { agent: agent as Session['agent'], projectPath, cwd: projectPath, ...extra });
      const FAR = { machine: { id: 'm1', label: 'Mac Pro' } as Session['machine'] };
      const GONE = { machineGone: { label: 'Mac Pro', lastStatus: 'idle' as SessionStatus, lastSeenAt: T0, forgottenAt: T0 + 1 } };
      /** Inside an every-agent scope: five compiled launchable agents in the folder, on this Mac. */
      const IN_EV: Record<string, string> = {
        ses_ev_claude: 'claude',
        ses_ev_codex: 'codex',
        ses_ev_codex_ask: 'codex',
        ses_ev_pi: 'pi',
        ses_ev_gemini: 'gemini',
        ses_ev_opencode: 'opencode'
      };
      /** Outside it, each one way. */
      const OUT_EV = ['ses_ev_shell', 'ses_ev_overlay', 'ses_ev_star', 'ses_ev_other', 'ses_ev_far', 'ses_ev_gone'];
      listed = [
        ...listedBefore,
        evSession('ses_ev_claude', 'claude', 'idle', EV_PROJECT),
        evSession('ses_ev_codex', 'codex', 'idle', EV_PROJECT),
        evSession('ses_ev_codex_ask', 'codex', 'needs_input', EV_PROJECT),
        evSession('ses_ev_pi', 'pi', 'idle', EV_PROJECT),
        evSession('ses_ev_gemini', 'gemini', 'needs_input', EV_PROJECT),
        evSession('ses_ev_opencode', 'opencode', 'idle', EV_PROJECT),
        evSession('ses_ev_shell', 'shell', 'idle', EV_PROJECT),
        evSession('ses_ev_overlay', 'myagent', 'idle', EV_PROJECT),
        evSession('ses_ev_star', '*', 'idle', EV_PROJECT),
        evSession('ses_ev_other', 'codex', 'idle', '/p380/other'),
        evSession('ses_ev_far', 'codex', 'idle', EV_PROJECT, FAR),
        evSession('ses_ev_gone', 'codex', 'idle', EV_PROJECT, GONE)
      ];
      // The shipping paste acts only on a row its core lists: the pi session.
      pasteRows.push(evSession('ses_ev_pi', 'pi', 'idle', EV_PROJECT));
      await serveNow(servedRoutesOf(pocketRouteIds(), pocketRouteIds()));
      // The SHIPPING reply verbs for these sessions: a core over `listed`, a
      // runner that records every argv and answers nothing, so no reading ever
      // finds an agent and nothing is ever typed.
      evRunner.length = 0;
      evReply = createReplyVerbs({
        core: () =>
          ({
            listSessions: () => listed,
            tmuxIdOf: (id: string) => (id.startsWith('ses_ev_') ? '$80' : null),
            manifest: { getSession: (id: string) => (listed.some((s) => s.id === id) ? { status: 'idle' } : undefined) },
            control: { connected: false, sendCommand: async () => [] },
            activity: { noteUserInput: () => undefined, nativeReadingOf: () => null }
          }) as never,
        turns: evTurns,
        run: async (args) => {
          evRunner.push([...args]);
          return '';
        },
        readProc: async () => null,
        readCommand: async () => null,
        sleep: async () => undefined
      });

      const evR = await allowAnother('an every-agent device at read');
      const evW = await allowAnother('an every-agent device at read and write');
      const evC = await allowAnother('a Claude Code device over the same folder');
      const scopeOf = (level: PocketDeviceScope['level'], agent: PocketDeviceScope['agent']): PocketDeviceScope => ({ project: EV_PROJECT, level, agent, routes: scopeRoutesFor(level), invite: '380'.padEnd(32, 'f') });
      const holdRow = (phone: Phone, scope: PocketDeviceScope | undefined): void => {
        phones = phones.map((p) => {
          if (p.id !== phone.fields.id) return p;
          const { scope: _old, ...rest } = p;
          return scope === undefined ? rest : { ...rest, scope };
        });
      };
      holdRow(evR, scopeOf('read', POCKET_EVERY_AGENT));
      holdRow(evW, scopeOf('read-write', POCKET_EVERY_AGENT));
      holdRow(evC, scopeOf('read', 'claude'));

      const J = JSON.stringify;
      const rowsOf = (answer: Answer): { sessionId: string; agent?: unknown }[] => ((bodyOf(answer) as { rows?: { sessionId: string; agent?: unknown }[] }).rows ?? []);
      const sortedJson = (ids: readonly string[]): string => J([...ids].sort());
      const ALL = '/v1/sessions?show=all&group=none&sort=recent';

      // EV1. An every-agent device lists every agent's sessions of its folder, each row carrying its agent.
      {
        const answer = await signedAsk(evR, ALL);
        const rows = rowsOf(answer);
        const ids = rows.map((r) => r.sessionId);
        const wrong = rows.filter((r) => r.agent !== IN_EV[r.sessionId] || Object.keys(r)[Object.keys(r).length - 1] !== 'agent');
        record('EV1', 'an every-agent device at Read lists its folder’s sessions of every agent, each row carrying its agent last', `ok-${sortedJson(Object.keys(IN_EV))}-agents`, `${verdict(answer)}-${sortedJson(ids)}-${wrong.length === 0 ? 'agents' : `WRONG ${J(wrong[0])}`}`, 'D5, D11: the scope reaches each compiled launchable agent in the folder on this Mac, never a shell, an overlay id, \'*\' itself, another folder or another machine, and each held row says its own agent.');
      }

      // EV2. The four reads keyed by id: inside ok, outside the id nobody has, no reader asked.
      {
        const SB = 'from=100&count=108&depth=3000&wrap=8&keep=bottom';
        const reads = (id: string): [string, string][] => [
          ['session', `/v1/session?id=${id}`],
          ['turns', `/v1/turns?id=${id}&limit=2`],
          ['screen', `/v1/screen?id=${id}`],
          ['scrollback', `/v1/scrollback?id=${id}&${SB}`]
        ];
        const inside: string[] = [];
        for (const id of ['ses_ev_codex', 'ses_ev_pi', 'ses_ev_gemini']) for (const [route, target] of reads(id)) inside.push(`${route}:${verdict(await signedAsk(evR, target))}`);
        const screensBefore = screenAsks.length;
        const pagesBefore = pageAsks.length;
        const eventsBefore = events.length;
        const answers = new Set<string>();
        const odd: string[] = [];
        for (const id of [...OUT_EV, 'ses_ev_nobody']) {
          for (const [route, target] of reads(id)) {
            const answer = await signedAsk(evR, target);
            answers.add(`${String(answer.status)}:${J(answer.body)}`);
            if (verdict(answer) !== 'refused-404' || answer.body !== '') odd.push(`${route}/${id}:${verdict(answer)}`);
          }
        }
        const asked = screenAsks.length - screensBefore + pageAsks.length - pagesBefore + events.slice(eventsBefore).filter((e) => OUT_EV.some((id) => e.endsWith(`:${id}`))).length;
        record('EV2', `the four reads of a Codex, a pi and a Gemini session, then of ${String(OUT_EV.length)} sessions outside and an id nobody has`, 'inside-ok-x12/one-answer-404-nobody-never-asked', `${inside.every((g) => g.endsWith(':ok')) ? 'inside-ok-x12' : inside.join(',')}/${answers.size === 1 ? 'one-answer' : `${String(answers.size)}-ANSWERS`}-${odd.length === 0 ? '404-nobody' : `ODD ${odd.join(' ')}`}-${asked === 0 ? 'never-asked' : `ASKED ${String(asked)}`}`, 'D8: one reach, read and write; a session outside is the very answer an id nobody has gets, and no reader is asked about it.');
      }

      // EV3. At Read and write, keys and paste on the pi session act once each, on its real id.
      {
        const handedFrom = handed.length;
        const got: string[] = [];
        for (const verb of ['keys', 'paste']) {
          const body = verb === 'keys'
            ? { dialog: null, keys: [{ t: 'ls' }], session: 'ses_ev_pi', turn: '0123456789abcdef-3', write: writeId() }
            : { dialog: null, session: 'ses_ev_pi', text: 'echo every agent', turn: '0123456789abcdef-1', write: writeId() };
          got.push(`${verb}:${said(await writeAs(evW, `/v1/${verb}`, Buffer.from(J(body), 'utf8')))}`);
        }
        const real = handed.slice(handedFrom).map((h) => `${h.verb}:${h.sessionId}`);
        record('EV3', 'an every-agent device at Read and write types and pastes into the pi session', 'keys:200:done,paste:200:done-real-2', `${got.join(',')}-${J(real) === J(['keys:ses_ev_pi', 'paste:ses_ev_pi']) ? 'real-2' : `HANDED ${real.join(',')}`}`, 'D8: keys and paste are agent-agnostic on the door, so a session of any agent in the scope takes them, each on its own id, once.');
      }

      // EV4. The press and the message: the SHIPPING verbs refuse Gemini at their gate and reach Codex past it.
      {
        const runsBefore = evRunner.length;
        const chooseBody = (session: string): Buffer => Buffer.from(J({ mark: 'a1b2c3d4e5f6', marker: '1', question: evTurns.current(session).id, session, write: writeId() }), 'utf8');
        const sayBody = (session: string): Buffer => Buffer.from(J({ session, text: 'hello every agent', write: writeId() }), 'utf8');
        const gChoose = said(await writeAs(evW, '/v1/choose', chooseBody('ses_ev_gemini')));
        const gSay = said(await writeAs(evW, '/v1/say', sayBody('ses_ev_gemini')));
        const gRuns = evRunner.length - runsBefore;
        const codexFrom = evRunner.length;
        const cChoose = said(await writeAs(evW, '/v1/choose', chooseBody('ses_ev_codex_ask')));
        const cSay = said(await writeAs(evW, '/v1/say', sayBody('ses_ev_codex')));
        const cRuns = evRunner.slice(codexFrom);
        const typed = evRunner.slice(runsBefore).filter((argv) => argv.includes('send-keys') || argv.includes('paste-buffer')).length;
        record('EV4', 'a press and a message on a Gemini session and on a Codex session, through the shipping reply verbs', 'gemini:200:refused:unpressable/200:refused:unsayable-runs0;codex:past-gate-typed0', `gemini:${gChoose}/${gSay}-runs${String(gRuns)};codex:${cRuns.length > 0 ? 'past-gate' : `STOPPED ${cChoose}/${cSay}`}-typed${String(typed)}`, `D9: reply/gate.ts does not move, so the press and the message stay Claude Code’s and Codex’s: Gemini is refused by the verb’s own words before anything is read, and Codex goes past the gate to its reading (here a tmux that answers nothing, so the act itself is probe:p318’s); Codex answered ${cChoose} and ${cSay}.`);
      }

      // EV5. The four writes on every session outside: the verb handed the id nobody has, nothing acted.
      {
        const handedFrom = handed.length;
        const reachedBefore = actsReached;
        const runsBefore = evRunner.length;
        const got = new Set<string>();
        for (const id of OUT_EV) {
          for (const verb of ['choose', 'say', 'keys', 'paste']) {
            const body =
              verb === 'choose' ? { mark: 'a1b2c3d4e5f6', marker: '1', question: '0123456789abcdef-12', session: id, write: writeId() }
              : verb === 'say' ? { session: id, text: 'hello outside', write: writeId() }
              : verb === 'keys' ? { dialog: null, keys: [{ t: 'ls' }], session: id, turn: '0123456789abcdef-3', write: writeId() }
              : { dialog: null, session: id, text: 'echo outside', turn: '0123456789abcdef-1', write: writeId() };
            got.add(said(await writeAs(evW, `/v1/${verb}`, Buffer.from(J(body), 'utf8'))));
          }
        }
        const realOnes = handed.slice(handedFrom).filter((h) => h.sessionId !== POCKET_NO_SESSION);
        record('EV5', `the four writes on ${String(OUT_EV.length)} sessions outside an every-agent scope`, `200:refused:gone-handed${String(OUT_EV.length * 4)}-none-real-0-acts-runs0`, `${[...got].join('/')}-handed${String(handed.length - handedFrom)}-${realOnes.length === 0 ? 'none-real' : `REAL ${realOnes.map((h) => h.sessionId).join(',')}`}-${String(actsReached - reachedBefore)}-acts-runs${String(evRunner.length - runsBefore)}`, 'D8, 377 D10: a shell, an overlay id, \'*\' itself, another folder and another machine are each handed to the verb as the id nobody has, so nothing acts and no reader runs.');
      }

      // EV6. A Claude Code device over the same world still lists Claude Code’s alone.
      {
        const answer = await signedAsk(evC, ALL);
        const rows = rowsOf(answer);
        record('EV6', 'a Claude Code device over the same folder lists its Claude Code session alone, its row saying so', 'ok-["ses_ev_claude"]-claude', `${verdict(answer)}-${J(rows.map((r) => r.sessionId))}-${rows.every((r) => r.agent === 'claude') ? 'claude' : `AGENTS ${J(rows.map((r) => r.agent))}`}`, 'D5, D6: a scope made before this phase keeps Claude Code alone; nothing widens it.');
      }

      // EV7. The phone over the same world: the composer's own answer, no agent on a row.
      {
        const answer = await signedAsk(good, ALL);
        // The composer reads its clock ONCE (`at`) and every age is written from
        // it, so the direct composition is made AT THE ANSWER'S OWN `at` and the
        // two are compared whole, byte for byte. Composed a moment later on the
        // live clock, `at` moved by a millisecond now and then and this arm read
        // DIFFERS on a tree nothing had changed (the Phase 380 attack lens, 3 of 4
        // runs).
        const answeredAt = bodyOf(answer).at;
        const direct = typeof answeredAt === 'number' ? createPocketRoutes({ ...facts, now: () => answeredAt }).sessions(new URLSearchParams('show=all&group=none&sort=recent')) : null;
        const rows = rowsOf(answer);
        record('EV7', 'the phone’s /v1/sessions over the same world', 'ok-composer-no-agent', `${verdict(answer)}-${direct !== null && J(bodyOf(answer)) === J(direct) ? 'composer' : 'DIFFERS'}-${rows.some((r) => Object.prototype.hasOwnProperty.call(r, 'agent')) ? 'AGENT' : 'no-agent'}`, 'D11, §7: a phone is answered as before, the shipping composer’s own answer composed at the same instant, and no row of it carries agent.');
      }

      // EV8. An every-agent scope planted beside the four peer routes: the store's reader drops it, and its signer is never served.
      {
        const evO = await allowAnother('an every-agent Orchestrator, planted');
        const planted = { project: EV_PROJECT, level: 'read', agent: POCKET_EVERY_AGENT, routes: [...scopeRoutesFor('read'), 'answer', 'hold', 'propose', 'pull'].sort(), invite: '380'.padEnd(32, 'e') };
        const rowO = phones.find((p) => p.id === evO.fields.id);
        // A made-up identity in the shape the reader asks of one (DS3's drive), so the store reads whole.
        const wrote = rowO === undefined ? false : pairingModule.writePocketStore({ ...invitesStore(), identity: { signPrivate: 's', exchangePrivate: 'x' }, phones: [...phones.filter((p) => p.id !== evO.fields.id), { ...rowO, scope: planted as unknown as PocketDeviceScope }] } as unknown as PocketStore);
        const read = pairingModule.readPocketStore();
        const back = read.store?.phones ?? [];
        const dropped = !back.some((p) => p.id === evO.fields.id);
        const kept = back.some((p) => p.id === evR.fields.id && p.scope?.agent === POCKET_EVERY_AGENT);
        rmSync(pairingModule.pocketStorePath(), { force: true });
        // The host's rows are the store's read: the dropped row is not paired.
        if (dropped) phones = phones.filter((p) => p.id !== evO.fields.id);
        const answer = await signedAsk(evO, ALL);
        record('EV8', 'an every-agent scope planted beside the four peer routes, read back by the shipping store reader, and its signer’s list', 'wrote-store-dropped-kept-refused-404:unpaired', `${wrote ? 'wrote' : 'NOT-WRITTEN'}-${read.store === null ? 'NO-STORE' : 'store'}-${dropped ? 'dropped' : 'KEPT-WIDER'}-${kept ? 'kept' : 'HONEST-LOST'}-${verdict(answer)}:${lastVerify}`, 'D2: Orchestrator stays Claude Code’s; the reader drops such a row WHOLE, an honest every-agent Sessions row beside it is kept, and the dropped row’s signer is answered as a device nobody paired.');
      }

      // EV10. A query naming the shell or every agent adds nothing.
      {
        const odd: string[] = [];
        for (const q of ['show=all&agent=shell', 'show=all&agent=%2A', 'show=all&agent=*', 'show=all&agent=myagent', 'show=all&agent=codex&machine=m1']) {
          const held = await signedAsk(evR, `/v1/sessions?${q}`);
          const phone = await signedAsk(good, `/v1/sessions?${q}`);
          const ids = rowsOf(held).map((r) => r.sessionId);
          if (verdict(held) !== verdict(phone) || ids.some((id) => IN_EV[id] === undefined)) odd.push(`${q}:${verdict(held)}/${verdict(phone)}:${ids.join(',')}`);
        }
        record('EV10', 'an every-agent device asks for the shell, \'*\', an overlay id and a far Codex by query', 'same-refusals-within', odd.length === 0 ? 'same-refusals-within' : `ODD ${String(odd.length)}: ${odd[0] ?? ''}`, 'D5: no query widens the reach, and nothing in how it is refused tells the device more than a phone is told.');
      }

      // -------------------------------------------------------------------
      // PHASE 380.1 (build/p3801/SPEC.md §8.3): THE FOLDER'S SHELLS TOO. EV's
      // world gains a second shell in the folder, a shell of another folder,
      // a far one and a gone one; two agent-and-shell devices are held as the
      // EV devices are, and EV's '*' device is asked again over the same world.
      // -------------------------------------------------------------------
      const SX_IN = ['ses_ev_shell', 'ses_sx_shell2'];
      const SX_OUT = ['ses_sx_shell_p2', 'ses_sx_shell_far', 'ses_sx_shell_gone'];
      listed = [
        ...listed,
        evSession('ses_sx_shell2', 'shell', 'idle', EV_PROJECT),
        evSession('ses_sx_shell_p2', 'shell', 'idle', '/p380/other'),
        evSession('ses_sx_shell_far', 'shell', 'idle', EV_PROJECT, FAR),
        evSession('ses_sx_shell_gone', 'shell', 'idle', EV_PROJECT, GONE)
      ];
      // The shipping paste acts only on a row its core lists: the folder's first shell.
      pasteRows.push(evSession('ses_ev_shell', 'shell', 'idle', EV_PROJECT));
      const shR = await allowAnother('an agent-and-shell device at read');
      const shW = await allowAnother('an agent-and-shell device at read and write');
      holdRow(shR, scopeOf('read', POCKET_EVERY_AGENT_AND_SHELL));
      holdRow(shW, scopeOf('read-write', POCKET_EVERY_AGENT_AND_SHELL));
      const SX_LIST = [...Object.keys(IN_EV), ...SX_IN];

      // SX1. The folder's agents AND its two shells, each row's agent last, 'shell' on the two.
      {
        const rows = rowsOf(await signedAsk(shR, ALL));
        const want = (id: string): string => IN_EV[id] ?? 'shell';
        const wrong = rows.filter((r) => r.agent !== want(r.sessionId) || Object.keys(r)[Object.keys(r).length - 1] !== 'agent');
        record('SX1', 'a *+shell device lists', 'agents+2shells-own-agent', `${sortedJson(rows.map((r) => r.sessionId)) === sortedJson(SX_LIST) ? 'agents+2shells' : `LIST ${sortedJson(rows.map((r) => r.sessionId))}`}-${wrong.length === 0 ? 'own-agent' : `WRONG ${J(wrong[0])}`}`, 'D8, D9: every compiled agent and exactly a shell, in the folder on this Mac, each row its agent.');
      }

      // SX2. A shell's four reads inside; the three shells outside the id nobody has, no reader asked.
      {
        const SB = 'from=100&count=108&depth=3000&wrap=8&keep=bottom';
        const reads = (id: string): string[] => [`/v1/session?id=${id}`, `/v1/turns?id=${id}&limit=2`, `/v1/screen?id=${id}`, `/v1/scrollback?id=${id}&${SB}`];
        let inside = 0;
        for (const target of reads('ses_ev_shell')) if (verdict(await signedAsk(shR, target)) === 'ok') inside += 1;
        const before = screenAsks.length + pageAsks.length;
        const eventsBefore = events.length;
        const odd: string[] = [];
        for (const id of SX_OUT) for (const target of reads(id)) {
          const a = await signedAsk(shR, target);
          if (verdict(a) !== 'refused-404' || a.body !== '') odd.push(id);
        }
        const asked = screenAsks.length + pageAsks.length - before + events.slice(eventsBefore).filter((e) => SX_OUT.some((id) => e.endsWith(`:${id}`))).length;
        record('SX2', 'shell reads in/out', 'ok4-404x12-asked0', `ok${String(inside)}-${odd.length === 0 ? '404x12' : `ODD ${odd.join(',')}`}-asked${String(asked)}`, 'D9: one reach; a shell outside is the id nobody has.');
      }

      // SX3. Raised: keys and paste act once on the shell's id; the press and the message are the shipping verbs' own refusals.
      {
        const handedFrom = handed.length;
        const runsBefore = evRunner.length;
        const got: string[] = [];
        got.push(said(await writeAs(shW, '/v1/keys', Buffer.from(J({ dialog: null, keys: [{ t: 'ls' }], session: 'ses_ev_shell', turn: '0123456789abcdef-3', write: writeId() }), 'utf8'))));
        got.push(said(await writeAs(shW, '/v1/paste', Buffer.from(J({ dialog: null, session: 'ses_ev_shell', text: 'echo a shell', turn: '0123456789abcdef-1', write: writeId() }), 'utf8'))));
        got.push(said(await writeAs(shW, '/v1/choose', Buffer.from(J({ mark: 'a1b2c3d4e5f6', marker: '1', question: evTurns.current('ses_ev_shell').id, session: 'ses_ev_shell', write: writeId() }), 'utf8'))));
        got.push(said(await writeAs(shW, '/v1/say', Buffer.from(J({ session: 'ses_ev_shell', text: 'hello a shell', write: writeId() }), 'utf8'))));
        const real = handed.slice(handedFrom).map((h) => `${h.verb}:${h.sessionId === 'ses_ev_shell' ? 'its' : h.sessionId}`).join(',');
        const typed = evRunner.slice(runsBefore).filter((argv) => argv.includes('send-keys') || argv.includes('paste-buffer')).length;
        record('SX3', 'shell writes', 'done,done,refused:unpressable,refused:unsayable-its-x4-typed0', `${got.map((g) => g.replace(/^200:/, '')).join(',')}-${real === 'keys:its,paste:its,choose:its,say:its' ? 'its-x4' : real}-typed${String(typed)}`, 'D9: keys and paste on its own id; reply/gate.ts refuses a press and a message on a shell.');
      }

      // SX4. The four writes on the three shells outside: the id nobody has, nothing acted.
      {
        const handedFrom = handed.length;
        const reachedBefore = actsReached;
        const got = new Set<string>();
        for (const id of SX_OUT) {
          for (const verb of ['choose', 'say', 'keys', 'paste']) {
            const body =
              verb === 'choose' ? { mark: 'a1b2c3d4e5f6', marker: '1', question: '0123456789abcdef-12', session: id, write: writeId() }
              : verb === 'say' ? { session: id, text: 'hello outside', write: writeId() }
              : verb === 'keys' ? { dialog: null, keys: [{ t: 'ls' }], session: id, turn: '0123456789abcdef-3', write: writeId() }
              : { dialog: null, session: id, text: 'echo outside', turn: '0123456789abcdef-1', write: writeId() };
            got.add(said(await writeAs(shW, `/v1/${verb}`, Buffer.from(J(body), 'utf8'))));
          }
        }
        const realOnes = handed.slice(handedFrom).filter((h) => h.sessionId !== POCKET_NO_SESSION).length;
        record('SX4', 'shell writes out', '200:refused:gone-h12-real0-acts0', `${[...got].join('/')}-h${String(handed.length - handedFrom)}-real${String(realOnes)}-acts${String(actsReached - reachedBefore)}`, 'D8: a shell of another folder, machine or gone machine is the id nobody has.');
      }

      // SX5. EV's '*' device over the same world: no shell, EV1's answer.
      {
        const rows = rowsOf(await signedAsk(evR, ALL));
        record('SX5', 'a * device lists', 'EV1s-no-shell', sortedJson(rows.map((r) => r.sessionId)) === sortedJson(Object.keys(IN_EV)) ? 'EV1s-no-shell' : `LIST ${sortedJson(rows.map((r) => r.sessionId))}`, 'D6: \'*\' keeps 0.122.0\'s meaning; no shell without a new link.');
      }

      // SX6 (its second half). A '*+shell' scope planted beside a peer route: the store's reader drops it, and its signer is never served.
      {
        const shO = await allowAnother('an agent-and-shell Orchestrator, planted');
        const planted = { project: EV_PROJECT, level: 'read', agent: POCKET_EVERY_AGENT_AND_SHELL, routes: [...scopeRoutesFor('read'), 'answer', 'hold', 'propose', 'pull'].sort(), invite: '381'.padEnd(32, 'e') };
        const rowO = phones.find((p) => p.id === shO.fields.id);
        const wrote = rowO === undefined ? false : pairingModule.writePocketStore({ ...invitesStore(), identity: { signPrivate: 's', exchangePrivate: 'x' }, phones: [...phones.filter((p) => p.id !== shO.fields.id), { ...rowO, scope: planted as unknown as PocketDeviceScope }] } as unknown as PocketStore);
        const read = pairingModule.readPocketStore();
        const back = read.store?.phones ?? [];
        const dropped = !back.some((p) => p.id === shO.fields.id);
        const kept = back.some((p) => p.id === shR.fields.id && p.scope?.agent === POCKET_EVERY_AGENT_AND_SHELL);
        rmSync(pairingModule.pocketStorePath(), { force: true });
        if (dropped) phones = phones.filter((p) => p.id !== shO.fields.id);
        const answer = await signedAsk(shO, ALL);
        record('SX6b', '*+shell beside a peer route', 'wrote-dropped-kept-refused-404:unpaired', `${wrote ? 'wrote' : 'NOT-WRITTEN'}-${dropped ? 'dropped' : 'KEPT-WIDER'}-${kept ? 'kept' : 'HONEST-LOST'}-${verdict(answer)}:${lastVerify}`, 'D2: Orchestrator stays Claude Code\'s; such a row is dropped whole.');
      }

      // SX7. agent=shell: nothing more to a '*' device, the folder's two shells alone to a '*+shell' one.
      {
        const q = '/v1/sessions?show=all&agent=shell';
        const star = rowsOf(await signedAsk(evR, q)).map((r) => r.sessionId);
        const plus = rowsOf(await signedAsk(shR, q)).map((r) => r.sessionId);
        record('SX7', 'agent=shell on * and *+shell', 'none/2shells', `${star.length === 0 ? 'none' : sortedJson(star)}/${sortedJson(plus) === sortedJson(SX_IN) ? '2shells' : sortedJson(plus)}`, 'D9: a query never widens; the shells are the folder\'s own.');
      }

      pasteRows.splice(pasteRows.findIndex((s2) => s2.id === 'ses_ev_shell'), 1);
      phones = phones.filter((p) => ![shR, shW].some((d) => d.fields.id === p.id));

      evReply = null;
      pasteRows.splice(pasteRows.findIndex((s) => s.id === 'ses_ev_pi'), 1);
      phones = phones.filter((p) => ![evR, evW, evC].some((d) => d.fields.id === p.id));
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      listed = listedBefore;
      await serveNow(servedBefore);
    }

    // -----------------------------------------------------------------------
    // PHASE 381 (build/p381/SPEC.md §8.4): HIS PHONE, SHOWN THE PROJECTS ITS
    // MAC JOINED. Over the SHIPPING createDeviceRoutes handed the SHIPPING
    // phone's shared facts (`phoneShares`, above) and the SHIPPING write path
    // over its writes, two joins are planted (one at Read, one at Read and
    // write) and a third whose client never answers, each a RECORDING relay
    // client, so every relay is counted where it would leave this Mac. JH1 the
    // frozen sets' every request answered alike with and without a join; JH2
    // the word, honest and every other spelling, on both routes; JH3 a held
    // device with the word; JH4 a way-back id and a made-up one on every
    // route; JH5 a Read join's writes; JH6 a Read and write join's four writes
    // once each, a replay and a phone removed mid-write; JH7 End, Remove and
    // Rename on a listed shared id; JH8 a relay target that never answers;
    // JH9 a bare `?` and the word on /v1/blocked.
    // -----------------------------------------------------------------------
    {
      const J = JSON.stringify;
      const listedBefore = listed;
      const servedBefore = served;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      await serveNow(servedRoutesOf(pocketRouteIds(), pocketRouteIds()));
      const HEX_R = '0123456789abcdef';
      const HEX_W = 'fedcba9876543210';
      const HEX_STALL = '00112233445566aa';
      const SID_R = `share:${HEX_R}:ses_owner_r`;
      const SID_R_WAIT = `share:${HEX_R}:ses_owner_wait`;
      const SID_W = `share:${HEX_W}:ses_owner_w`;
      const SID_STALL = `share:${HEX_STALL}:ses_owner_stall`;
      const WAY_BACK = 'share:aaaaaaaaaaaaaaaa:ses_way_back';
      const MADE_UP = `share:${HEX_R}:ses_made_up`;
      /** Every call a relay client was handed: the join, the verb and the owner's id. */
      const relayedCalls: { join: string; verb: string; ownerId: string }[] = [];
      const relaysOf = (verbs?: readonly string[]): number => relayedCalls.filter((c) => verbs === undefined || verbs.includes(c.verb)).length;
      /** A recording relay client for one join; `stall` makes every call one that never answers. */
      const clientFor = (join: string, stall = false): PhoneShareTarget['client'] => {
        const rec = <A extends unknown[], T>(verb: string, answer: (ownerId: string, ...rest: A) => T) =>
          async (ownerId: string, ...rest: A): Promise<T> => {
            relayedCalls.push({ join, verb, ownerId });
            if (stall) return await new Promise<T>(() => undefined);
            return answer(ownerId, ...rest);
          };
        return {
          session: rec('session', (ownerId: string) => ({ session: { sessionId: ownerId, question: null } }) as never),
          screenNow: rec('screenNow', (ownerId: string) => {
            const a = screenAnswerOf(ownerId, null);
            return { ...a, screen: a.screen === null ? null : { ...a.screen, paste: true, pages: true } } as never;
          }),
          scrollback: rec('scrollback', (ownerId: string) => honestPage(ownerId, { from: 0, count: 2, depth: 3_000, wrap: 8, keep: 'bottom' } as PocketScrollbackAsk) as never),
          keys: rec('keys', () => ({ outcome: 'done' }) as never),
          paste: rec('paste', () => ({ outcome: 'done' }) as never),
          say: rec('say', () => ({ outcome: 'done' }) as never),
          choose: rec('choose', () => ({ outcome: 'done' }) as never)
        } as unknown as PhoneShareTarget['client'];
      };
      const jhRow = (id: string, hex: string, status: SessionStatus, level: 'read' | 'read-write'): Session =>
        ({
          ...aSession(id, id.slice(-12), status),
          tmuxName: '',
          projectPath: `p1 on mac-${hex.slice(0, 4)}`,
          cwd: `p1 on mac-${hex.slice(0, 4)}`,
          machine: { id: `share:${hex}`, label: `mac-${hex.slice(0, 4)}`, color: null, answering: true, canRestore: false, restoreReason: null, shared: { level } },
          recordAbsence: 'remote'
        }) as unknown as Session;
      const plant = (): void => {
        jhRows.length = 0;
        jhProjects.length = 0;
        jhTargets.clear();
        jhRows.push(jhRow(SID_R, HEX_R, 'idle', 'read'), jhRow(SID_R_WAIT, HEX_R, 'needs_input', 'read'), jhRow(SID_W, HEX_W, 'idle', 'read-write'), jhRow(SID_STALL, HEX_STALL, 'idle', 'read-write'));
        for (const hex of [HEX_R, HEX_W, HEX_STALL]) jhProjects.push({ id: `share:${hex}`, path: `p1 on mac-${hex.slice(0, 4)}`, name: 'p1', machineId: `share:${hex}` } as never);
        jhTargets.set(SID_R, { client: clientFor(HEX_R), ownerId: 'ses_owner_r', level: 'read', from: `mac-${HEX_R.slice(0, 4)}` });
        jhTargets.set(SID_R_WAIT, { client: clientFor(HEX_R), ownerId: 'ses_owner_wait', level: 'read', from: `mac-${HEX_R.slice(0, 4)}` });
        jhTargets.set(SID_W, { client: clientFor(HEX_W), ownerId: 'ses_owner_w', level: 'read-write', from: `mac-${HEX_W.slice(0, 4)}` });
        jhTargets.set(SID_STALL, { client: clientFor(HEX_STALL, true), ownerId: 'ses_owner_stall', level: 'read-write', from: `mac-${HEX_STALL.slice(0, 4)}` });
      };
      const unplant = (): void => {
        jhRows.length = 0;
        jhProjects.length = 0;
        jhTargets.clear();
      };
      /** An answer's status and body, every clock and write id masked, for comparing two answers. */
      const MASKED = new Set(['at', 'write', 'ageText', 'blockedSince', 'seenAtWake', 'createdAt']);
      const maskedOf = (answer: Answer): string => {
        let body: unknown = answer.body;
        try {
          body = JSON.parse(answer.body);
        } catch {
          // not JSON: compared as it came
        }
        return `${String(answer.status)}:${J(body, (k, v) => (MASKED.has(k) ? '#' : v))}`;
      };
      const ALL = '/v1/sessions?show=all&group=none&sort=recent';
      const jhP = await allowAnother('a phone that asks for the joins');
      const jhH = await allowAnother('a Mac held to his door, at Read');
      phones = phones.map((p) => (p.id === jhH.fields.id ? { ...p, scope: { project: '/p313/project', level: 'read', agent: 'claude', routes: scopeRoutesFor('read'), invite: '381'.padEnd(32, 'a') } as PocketDeviceScope } : p));

      // JH1. Every frozen request of every set that does not ask for the joins, answered alike with and
      // without a join. Phone build 14's set (build-14) holds the two requests that carry the word
      // (`with=shared`); those are JH2's and JH9's, and they answer a join's rows on purpose.
      {
        const frozenDir = new URL('../../ios/TortieTests/Fixtures/frozen/', import.meta.url);
        const seen = new Set<string>();
        const asks: { method: string; target: string; body: string }[] = [];
        for (const name of readdirSync(frozenDir).filter((n) => n.endsWith('.vectors.json')).sort()) {
          const vectors = JSON.parse(readFileSync(new URL(name, frozenDir), 'utf8')) as { requests?: { method: string; target: string; body: string }[] };
          for (const r of vectors.requests ?? []) {
            if (!['GET', 'POST'].includes(r.method) || r.target.startsWith('/pair') || r.target.startsWith('/v1/start')) continue;
            if (new URL(r.target, 'https://door.invalid').searchParams.has('with')) continue;
            const key = `${r.method} ${r.target} ${r.body}`;
            if (seen.has(key)) continue;
            seen.add(key);
            asks.push(r);
          }
        }
        const pass = async (): Promise<string[]> => {
          const out: string[] = [];
          for (const r of asks) {
            if (r.method === 'GET') out.push(maskedOf(await signedAsk(jhP, r.target)));
            else {
              let body = r.body;
              try {
                const parsed = JSON.parse(r.body) as Record<string, unknown>;
                if (typeof parsed['write'] === 'string') parsed['write'] = writeId();
                body = J(parsed);
              } catch {
                // a body that is not JSON is sent as it was frozen
              }
              out.push(maskedOf(await writeAs(jhP, r.target, Buffer.from(body, 'utf8'))));
            }
          }
          return out;
        };
        unplant();
        const without = await pass();
        plant();
        const relaysBefore = relaysOf();
        const withJoin = await pass();
        const differ = asks.map((r, i) => ({ r, a: without[i], b: withJoin[i] })).filter((x) => x.a !== x.b);
        const leaked = withJoin.filter((b) => b.includes('share:') || b.includes('"shared"') || b.includes('"with"'));
        record('JH1', 'frozen sets', 'alike', ((g: string): string => (g === `alike-${String(asks.length)}-none-shared-relays0` ? 'alike' : g))(`${differ.length === 0 ? `alike-${String(asks.length)}` : `DIFFER ${String(differ.length)}: ${differ[0].r.method} ${differ[0].r.target}`}-${leaked.length === 0 ? 'none-shared' : `LEAKED ${String(leaked.length)}`}-relays${String(relaysOf() - relaysBefore)}`), 'D2, row J0: a request without the word is answered by the object that answered it before, so no phone up to build 13 and no frozen request reads another person\'s session or a byte more.');
      }

      // JH2. The word: honest on both routes, and every other spelling.
      {
        plant();
        const honest = await signedAsk(jhP, `${ALL}&with=shared`);
        const b = bodyOf(honest) as { asked?: Record<string, unknown>; rows?: { sessionId: string; shared?: unknown }[] };
        const rows = b.rows ?? [];
        const sharedRows = rows.filter((r) => r.sessionId.startsWith('share:'));
        const marksOk = sharedRows.length === jhRows.length && sharedRows.every((r) => r.shared === (r.sessionId.includes(HEX_R) ? 'read' : 'read-write')) && rows.filter((r) => !r.sessionId.startsWith('share:')).every((r) => r.shared === undefined);
        const echoed = b.asked?.['with'] === 'shared' && Object.keys(b.asked ?? {}).pop() === 'with';
        const odd: string[] = [];
        for (const q of ['&With=shared', '&with=Shared', '&with=shared&with=shared', '&with=', '&with=all', '&with=%20shared']) {
          const a = await signedAsk(jhP, `${ALL}${q}`);
          if (verdict(a) !== 'refused-404' || a.body !== '') odd.push(`sessions${q}:${verdict(a)}`);
        }
        const plainBlocked = maskedOf(await signedAsk(jhP, '/v1/blocked'));
        for (const q of ['?With=shared', '?with=Shared', '?with=shared&with=shared', '?with=', '?with=all', '?with=shared&v=1']) {
          const a = await signedAsk(jhP, `/v1/blocked${q}`);
          if (maskedOf(a) !== plainBlocked) odd.push(`blocked${q}:${verdict(a)}${a.body.includes('share:') ? ':SHARED' : ''}`);
        }
        const blocked = bodyOf(await signedAsk(jhP, '/v1/blocked?with=shared')) as { rows?: { sessionId: string; shared?: unknown }[]; others?: { sessionId: string; shared?: unknown }[] };
        const waiting = (blocked.rows ?? []).find((r) => r.sessionId === SID_R_WAIT);
        record('JH2', 'the word', 'marked', ((g: string): string => (g === 'ok-marked-echoed/odd0/waiting-read' ? 'marked' : g))(`${verdict(honest)}-${marksOk ? 'marked' : `MARKS ${J(sharedRows.map((r) => r.shared))}`}-${echoed ? 'echoed' : `ECHO ${J(b.asked)}`}/odd${String(odd.length)}${odd.length > 0 ? ` ${odd[0]}` : ''}/${waiting?.shared === 'read' ? 'waiting-read' : `WAITING ${J(waiting)}`}`), 'D1 to D3, D8: exactly one with=shared asks for the joins, each joined row marked with its level and the echo last; any other spelling is 404 on sessions and the plain list on blocked, as the parent answers them.');
      }

      // JH3. A Mac held to his door asking with the word: never the joins.
      {
        const before = relaysOf();
        const sessions = await signedAsk(jhH, `${ALL}&with=shared`);
        const blockedWord = maskedOf(await signedAsk(jhH, '/v1/blocked?with=shared'));
        const blockedPlain = maskedOf(await signedAsk(jhH, '/v1/blocked'));
        const one = await signedAsk(jhH, `/v1/session?id=${SID_R}`);
        record('JH3', 'held + word', 'refused', ((g: string): string => (g === 'refused-404/own-list/refused-404/relays0' ? 'refused' : g))(`${verdict(sessions)}/${blockedWord === blockedPlain && !blockedWord.includes('share:') ? 'own-list' : 'DIFFERS'}/${verdict(one)}/relays${String(relaysOf() - before)}`), 'D3, D17: a Mac held to his door never re-shares another person\'s sessions; its query goes to its own composer, which refuses with as an unknown parameter and ignores it on blocked.');
      }

      // JH4. A way-back id and a made-up id on every route: the id nobody has, nothing relayed.
      {
        const before = relaysOf();
        const SB = 'from=0&count=2&depth=3000&wrap=8&keep=bottom';
        const odd: string[] = [];
        const bodyFor = (verb: string, id: string): Buffer => Buffer.from(J(
          verb === 'keys' ? { dialog: null, keys: [{ t: 'ab' }], session: id, turn: '0123456789abcdef-3', write: writeId() }
          : verb === 'paste' ? { dialog: null, session: id, text: 'ab', turn: '0123456789abcdef-1', write: writeId() }
          : verb === 'say' ? { session: id, text: 'hello', write: writeId() }
          : verb === 'choose' ? { mark: 'a1b2c3d4e5f6', marker: '1', question: '0123456789abcdef-12', session: id, write: writeId() }
          : verb === 'end' ? { batch: false, session: id, write: writeId() }
          : verb === 'rename' ? { name: 'x', session: id, write: writeId() }
          : { session: id, write: writeId() }), 'utf8');
        // The bytes the door answers a write handed the id nobody has: each verb's first answer, every other id's held to it.
        const nobody = new Map<string, string>();
        const handedFrom = handed.length;
        // The fix round (the attack lens's plant P3): two near misses of a listed id, a prefix of its owner's
        // id and an extension of it, are the id nobody has too, never the listed session's.
        const NEAR_MISSES = [`share:${HEX_R}:ses_owner`, `${SID_R}x`];
        for (const id of [WAY_BACK, MADE_UP, ...NEAR_MISSES]) {
          for (const target of [`/v1/session?id=${id}`, `/v1/turns?id=${id}&limit=2`, `/v1/screen?id=${id}`, `/v1/scrollback?id=${id}&${SB}`]) {
            const a = await signedAsk(jhP, target);
            if (verdict(a) !== 'refused-404' || a.body !== '') odd.push(`${target}:${verdict(a)}`);
          }
          for (const verb of ['keys', 'paste', 'say', 'choose', 'end', 'remove', 'rename']) {
            const got = maskedOf(await writeAs(jhP, `/v1/${verb}`, bodyFor(verb, id)));
            if (!nobody.has(verb)) nobody.set(verb, got);
            if (got !== nobody.get(verb)) odd.push(`${verb}/${id.slice(0, 22)}:${got.slice(0, 60)}`);
          }
        }
        const real = handed.slice(handedFrom).filter((h) => h.sessionId !== POCKET_NO_SESSION);
        if (real.length > 0) odd.push(`handed ${real[0].verb}:${real[0].sessionId}`);
        record('JH4', 'unknown ids', 'nobody', ((g: string): string => (g === 'odd0-relays0' ? 'nobody' : g))(`odd${String(odd.length)}${odd.length > 0 ? ` ${odd[0]}` : ''}-relays${String(relaysOf() - before)}`), 'D10, D16: an id the resolver does not hold now is the id nobody has on every route, read 404 and written as an unknown id\'s bytes, and nothing reaches any client; the parent\'s answers told a phone which ids exist.');

        // JH7. End, Remove and Rename on a listed shared id: the id nobody has's bytes.
        const before7 = relaysOf();
        const odd7: string[] = [];
        const handed7 = handed.length;
        for (const verb of ['end', 'remove', 'rename']) {
          for (const id of [SID_W, SID_R]) {
            const got = maskedOf(await writeAs(jhP, `/v1/${verb}`, bodyFor(verb, id)));
            if (got !== nobody.get(verb)) odd7.push(`${verb}/${id.slice(-12)}:${got.slice(0, 60)}`);
          }
        }
        const real7 = handed.slice(handed7).filter((h) => h.sessionId !== POCKET_NO_SESSION);
        if (real7.length > 0) odd7.push(`handed ${real7[0].verb}:${real7[0].sessionId}`);
        record('JH7', 'End Rm Rn', 'nobody', ((g: string): string => (g === 'nobody-bytes-relays0' ? 'nobody' : g))(`${odd7.length === 0 ? 'nobody-bytes' : `ODD ${odd7[0]}`}-relays${String(relaysOf() - before7)}`), 'D9, D16: no End, Remove or Rename on another person\'s session; each answers exactly what an id nobody has answers.');
      }

      // JH5. A Read join: twenty keys and a paste send nothing.
      {
        const before = relaysOf(['keys', 'paste', 'say', 'choose']);
        const got = new Set<string>();
        for (let i = 0; i < 20; i += 1) got.add(said(await writeAs(jhP, '/v1/keys', Buffer.from(J({ dialog: null, keys: [{ t: 'a' }], session: SID_R, turn: '0123456789abcdef-3', write: writeId() }), 'utf8'))));
        got.add(said(await writeAs(jhP, '/v1/paste', Buffer.from(J({ dialog: null, session: SID_R, text: 'ab', turn: '0123456789abcdef-1', write: writeId() }), 'utf8'))));
        record('JH5', 'Read writes', 'stopped', ((g: string): string => (g === '200:refused:stopped-relays0' ? 'stopped' : g))(`${[...got].join('/')}-relays${String(relaysOf(['keys', 'paste', 'say', 'choose']) - before)}`), 'D12, D15: at Read a write sends nothing to the owner and answers stopped.');
      }

      // JH6. A Read and write join: each write once, a replay, a phone removed mid-write.
      {
        const before = relaysOf(['keys', 'paste', 'say', 'choose']);
        const keysBody = Buffer.from(J({ dialog: null, keys: [{ t: 'ab' }], session: SID_W, turn: '0123456789abcdef-3', write: writeId() }), 'utf8');
        const first = await writeAs(jhP, '/v1/keys', keysBody);
        const got = [said(first)];
        got.push(said(await writeAs(jhP, '/v1/paste', Buffer.from(J({ dialog: null, session: SID_W, text: 'ab', turn: '0123456789abcdef-1', write: writeId() }), 'utf8'))));
        got.push(said(await writeAs(jhP, '/v1/say', Buffer.from(J({ session: SID_W, text: 'hello', write: writeId() }), 'utf8'))));
        got.push(said(await writeAs(jhP, '/v1/choose', Buffer.from(J({ mark: 'a1b2c3d4e5f6', marker: '1', question: '0123456789abcdef-12', session: SID_W, write: writeId() }), 'utf8'))));
        const perVerb = ['keys', 'paste', 'say', 'choose'].map((v) => relayedCalls.slice().filter((c) => c.verb === v && c.ownerId === 'ses_owner_w').length);
        const replay = await writeAs(jhP, '/v1/keys', keysBody);
        const afterReplay = relaysOf(['keys', 'paste', 'say', 'choose']);
        removeBeforeWrite = jhP.fields.id;
        const removed = await writeAs(jhP, '/v1/keys', Buffer.from(J({ dialog: null, keys: [{ t: 'z' }], session: SID_W, turn: '0123456789abcdef-3', write: writeId() }), 'utf8'));
        phones = [...phones.filter((p) => p.id !== jhP.fields.id), jhP.fields];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        record('JH6', 'R+W writes', 'once', ((g: string): string => (g === 'done-x4-once-each/replay-same-no-send/refused-404-no-send' ? 'once' : g))(`${got.every((g) => g === '200:done') ? 'done-x4' : got.join(',')}-${J(perVerb) === J([1, 1, 1, 1]) ? 'once-each' : `SENT ${J(perVerb)}`}/${replay.status === first.status && replay.body === first.body && afterReplay - before === 4 ? 'replay-same-no-send' : 'REPLAY-DIFFERS'}/${verdict(removed)}-${relaysOf(['keys', 'paste', 'say', 'choose']) === afterReplay ? 'no-send' : 'SENT'}`), 'D15: a write lands once or not at all: each verb reaches the owner once, a replay of its write id answers the ledger\'s bytes with no second send, and a phone removed before the act sends nothing.');
      }

      // JH8. A relay target that never answers: the screen by 10 s, a write by 12 s, both
      // under the door's own 15 s. Driven through the SHIPPING reads and the phone's write
      // device directly, because this client's door cuts every answer at HOSTILE_ANSWER_MS.
      {
        const t0 = Date.now();
        const device = phoneWriteDevice(phoneShares.writes);
        const sentBefore = relayedCalls.filter((c) => c.verb === 'keys' && c.ownerId === 'ses_owner_stall').length;
        const [screen, write] = await Promise.all([
          routes.screen(new URLSearchParams(`id=${SID_STALL}`), () => false, jhP.fields.id).then((a) => ({ a, at: Date.now() - t0 })),
          (device.writes as PocketWrites)
            .keys({ sessionId: SID_STALL, keys: [{ t: 'q' }], turn: '0123456789abcdef-3', dialog: null } as never, () => true)
            .then((a) => ({ a, at: Date.now() - t0 }))
        ]);
        const sent = relayedCalls.filter((c) => c.verb === 'keys' && c.ownerId === 'ses_owner_stall').length - sentBefore;
        const screenOk = screen.a !== null && screen.at >= PHONE_SHARE_HOLD_MS - 1_000 && screen.at < ANSWER_TIMEOUT_MS;
        const writeOk = write.a.outcome === 'failed' && write.at >= PHONE_SHARE_WRITE_MS - 1_000 && write.at < ANSWER_TIMEOUT_MS && sent === 1;
        record('JH8', 'stalled', 'bounded', ((g: string): string => (g === 'screen-answered-by-10s/write-failed-by-12s-sent-once' ? 'bounded' : g))(`${screenOk ? 'screen-answered-by-10s' : `SCREEN ${screen.a === null ? 'null (the door 404)' : 'answered'} at ${String(screen.at)} ms`}/${writeOk ? 'write-failed-by-12s-sent-once' : `WRITE ${String(write.a.outcome)} at ${String(write.at)} ms, sent ${String(sent)}`}`), 'D13: every relay answers inside the door\'s own 15 s, so a phone is never told the session is gone by a door 404; a write past its bound is failed and never sent again.');
      }

      // JH9. A bare `?` on /v1/blocked is never the joins; the word is.
      {
        const bare = await signedAsk(jhP, '/v1/blocked?');
        const plain = maskedOf(await signedAsk(jhP, '/v1/blocked'));
        const word = await signedAsk(jhP, '/v1/blocked?with=shared');
        const bareOk = (verdict(bare) === 'refused-404' && bare.body === '') || maskedOf(bare) === plain;
        record('JH9', 'blocked ?', 'plain', ((g: string): string => (g === 'bare-plain/word-shared' ? 'plain' : g))(`${bareOk ? 'bare-plain' : `BARE ${verdict(bare)}${bare.body.includes('share:') ? ':SHARED' : ''}`}/${verdict(word) === 'ok' && word.body.includes(SID_R_WAIT) ? 'word-shared' : `WORD ${verdict(word)}`}`), 'D22: a bare ? is answered as the parent answers it (the door\'s own refusal or the plain list), never the joins; exactly the word is.');
      }

      unplant();
      phones = phones.filter((p) => ![jhP, jhH].some((d) => d.fields.id === p.id));
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      listed = listedBefore;
      await serveNow(servedBefore);
    }

    // -----------------------------------------------------------------------
    // PHASE 378 (build/p378/SPEC.md §8.4): A MAC THAT JOINS BY A LINK. His
    // press on Share is made through the SHIPPING `PocketInvites` over this
    // client's store, with the record his press writes (`confirmPocketDoor`);
    // each Mac is a client this file makes (its own keys, its presentation
    // sealed under the share infos spelled above, a PROXY source of its own);
    // the join, the re-serve, Cancel and the expiry are the shipping code's.
    // Every arm is graded on the bytes the door answered AND on what the
    // store, the recording fake and the door's own counters then hold.
    // -----------------------------------------------------------------------
    {
      const IN_PROJECT = '/p378/shared';
      const J = JSON.stringify;
      const listedBefore = listed;
      const servedBefore = served;
      const sendsBefore = macSends;
      macSends = false;
      const serveNow = async (next: readonly PocketRouteId[]): Promise<void> => {
        served = next;
        bind.updatePocketDoor({ routes: served });
        await new Promise((resolve) => setImmediate(resolve));
      };
      const inSession = (id: string, agent: Session['agent'], projectPath: string): Session =>
        aSession(id, id.replace('ses_', ''), 'idle', { agent, projectPath, cwd: projectPath });
      listed = [...listedBefore, inSession('ses_in_claude', 'claude', IN_PROJECT), inSession('ses_in_shell', 'shell', IN_PROJECT), inSession('ses_in_other', 'claude', '/p378/other')];
      pasteRows.push(inSession('ses_in_claude', 'claude', IN_PROJECT));
      await serveNow(servedRoutesOf(pocketRouteIds(), pocketRouteIds()));
      const phonesAtStart = new Set(phones.map((p) => p.id));

      /** His agreement to the door as it stands, the shipping recorder over the lines it draws: what lets Share be made. */
      const agreeNow = (): void => {
        const d = describePocketDoor(fields());
        confirmPocketDoor(fields(), { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: d.lines, hashRead: d.hash });
      };
      interface Shared {
        id: string;
        secret: Buffer;
      }
      /** His press on Share then Make link, through the shipping invites; the link read back key by key. */
      const share = (): Shared => {
        const drafted = invites.draft(IN_PROJECT, 'shared');
        if ('refusal' in drafted) throw new Error(`Share refused: ${drafted.refusal}`);
        const d = describePocketDoor(fieldsWithInvite(fields(), drafted.invite));
        const made = invites.confirm({ draft: drafted.draft, linesRead: d.lines, hashRead: d.hash });
        if ('refusal' in made) throw new Error(`Make link refused: ${made.refusal}`);
        windowSync();
        const keys = Object.fromEntries(made.link.slice('tortie://join?'.length).split('&').map((kv) => [kv.slice(0, kv.indexOf('=')), kv.slice(kv.indexOf('=') + 1)]));
        if (keys['fp'] !== pinnedKey || keys['dx'] !== doorExchangePublic) throw new Error('the link names another door than the one this client pinned');
        return { id: made.invite, secret: Buffer.from(String(keys['ps']), 'base64url') };
      };
      /** A Mac presenting a link: no certificate, its own PROXY source, sealed under the share infos. */
      const macPresent = (mac: Phone, secret: Buffer, source: string, options: { push?: Record<string, unknown>; infos?: { seal: string; challenge: string } } = {}): Promise<Answer> =>
        presentAs(sealed(mac, secret, { infos: SHARE_INFOS, ...options }), null, proxyHeader(source));
      const said2 = (a: Answer): string => `${String(a.status)}:${a.body}`;
      /** One pairing, the phone's own way, and its three answers as row P1 records them. */
      const pairOnce = async (label: string): Promise<string> => {
        const w = pairing.open();
        windowSync();
        const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
        const phone = makePhone(label, doorExchangePublic);
        const first = await presentAs(sealed(phone, s));
        const v = pairing.view();
        pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: v.lines, hashRead: v.hash ?? '' });
        const second = await presentAs(sealed(phone, s));
        const stranger = await presentAs(sealed(makePhone(`${label}, a stranger`, doorExchangePublic), s));
        pairing.cancel();
        windowSync();
        const b = bodyOf(second);
        return `${said2(first)}|${String(second.status)}:${Object.keys(b).sort().join(',')}:${String(b['state'])}|${said2(stranger)}`;
      };
      /** Row P1's own three answers (build/p378/fixtures/parent-phone.json), read from the committed recording. */
      const P1_WANT = (() => {
        const rec = JSON.parse(readFileSync(new URL('../p378/fixtures/parent-phone.json', import.meta.url), 'utf8')) as Record<string, { status: number; body?: string; keys?: string[]; state?: string }>;
        const first = rec['POST /pair first'];
        const second = rec['POST /pair allowed shape'];
        const stranger = rec['POST /pair second presenter after allow'];
        return `${String(first?.status)}:${String(first?.body)}|${String(second?.status)}:${(second?.keys ?? []).join(',')}:${String(second?.state)}|${String(stranger?.status)}:${String(stranger?.body)}`;
      })();
      const certKeyOf = (cert: unknown): string => {
        try {
          return b64u(new X509Certificate(Buffer.from(String(cert), 'base64url')).publicKey.export({ type: 'spki', format: 'der' }));
        } catch {
          return 'unparsed';
        }
      };
      const deviceOf = (mac: Phone): PocketPhoneFields | undefined => phones.find((p) => p.id === mac.fields.id);
      const NOBODY_SAYS = J({ state: 'refused' });
      /**
       * THE FIX ROUND (lens 1): a refusal OUTSIDE the phone's own window is
       * `/pair` with no window, the parent's 404 with no body, so a phone that
       * presents late while a link is open reads the parent's refusal; inside a
       * window it is NOBODY_SAYS, the 200 it always was.
       */
      const NO_WINDOW = '404:';
      /** A presenter's state as the door said it: its JSON state, or `no-window` for refusal 4's 404. */
      const stateOf = (a: Answer): string => (said2(a) === NO_WINDOW ? 'no-window' : String(bodyOf(a)['state']));

      agreeNow();
      const pairedBefore = await pairOnce('a phone before any invite');

      // IN3 runs FIRST, on a link of its own, so that a build which keeps an invite after its join is caught
      // here, before any later Share is refused by the record such a build leaves behind.
      // IN3. Three Macs present a fresh link at once: one is allowed, two are refused.
      {
        const link2 = share();
        const trio = [makePhone('p378 mac D', doorExchangePublic), makePhone('p378 mac E', doorExchangePublic), makePhone('p378 mac F', doorExchangePublic)];
        const answers = await Promise.all(trio.map((mac, i) => macPresent(mac, link2.secret, `198.51.100.${String(31 + i)}`)));
        const states = answers.map(stateOf).sort();
        record('IN3', 'three Macs present one link at once', J(['allowed', 'no-window', 'no-window']), J(states), 'D10, case J1: main’s one thread takes one presentation at a time and the FIRST that proves the link joins; the phone window’s last-wins is not copied. With no phone window open each refusal is the parent’s `/pair` with no window (the fix round).');
      }

      // IN10. An invite presentation carrying an alert address: refused WHOLE, the invite still open.
      const link1 = share();
      const pairedDuring = await pairOnce('a phone while an invite is open');
      const macA = makePhone('p378 mac A', doorExchangePublic);
      {
        const before = phones.length;
        const answer = await macPresent(macA, link1.secret, '198.51.100.21', { push: { apt: 'a'.repeat(64), ape: 'development' } });
        record('IN10', 'a Mac presents the link with an alert address in its seal', `${NO_WINDOW}-open-0`, `${said2(answer)}-${invites.alive().some((i) => i.id === link1.id) ? 'open' : 'SPENT'}-${String(phones.length - before)}`, 'D10, research 148 §3.4: a joined Mac is never a push destination, so a presentation naming one is refused whole and spends nothing (with no phone window open, as `/pair` with no window: the fix round).');
      }

      // IN1. One Mac presents the link: allowed, a certificate over its own key, and its reads at Read.
      let certA = '';
      {
        const answer = await macPresent(macA, link1.secret, '198.51.100.21');
        const b = bodyOf(answer);
        certA = String(b['cert'] ?? '');
        const device = deviceOf(macA);
        // MOVED BY PHASE 380 (build/p380/SPEC.md §8.3, D4) AND BY PHASE 380.1
        // (build/p3801/SPEC.md §8.3, D4): a link this build's draft makes is an
        // agent-and-shell one, so its device's agent reads '*+shell'; EV9 holds
        // a '*' link and a Claude Code link planted as earlier builds made them.
        record('IN1', 'one Mac presents the link', `allowed-its-key-read-${POCKET_EVERY_AGENT_AND_SHELL}-open-0`, `${String(b['state'])}-${certKeyOf(certA) === macA.fields.clientKey ? 'its-key' : 'another-key'}-${String(device?.scope?.level)}-${String(device?.scope?.agent)}-${invites.alive().some((i) => i.id === link1.id) ? 'STILL-OPEN' : 'open'}-${String((device?.pushToken ?? '').length)}`, 'D9 (Phase 380, D4): the first presenter is written by `fulfil()` at Read for the invite’s agent in that folder, every agent since Phase 380, the invite spent, no alert address, and handed a certificate over the client key it sealed.');
        // Adopted only when it was handed one: a refused Mac reads nothing below, and every arm that needs it says so.
        if (certA !== '') macA.tlsCert = pem(Buffer.from(certA, 'base64url'));
        const list: Answer = macA.tlsCert === null ? { status: 0, body: '', headers: {}, handshake: false, error: 'never joined' } : await signedAsk(macA, '/v1/sessions?show=all&group=none&sort=recent');
        const ids = ((bodyOf(list) as { rows?: { sessionId: string }[] }).rows ?? []).map((r) => r.sessionId);
        // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D8): the folder's shell is inside the scope this link wrote.
        record('IN1b', 'and reads its sessions, at Read: its folder’s Claude Code session and its shell', 'ok-["ses_in_claude","ses_in_shell"]', `${verdict(list)}-${J(ids)}`, 'D2, 380.1 D8: the scope its join wrote is its folder’s agent and shell sessions on this Mac, whatever the door holds besides.');
      }

      // EV9 (PHASE 380, build/p380/SPEC.md §8.3, D4; MOVED BY PHASE 380.1,
      // build/p3801/SPEC.md §8.3, D4, D6). A link this build drafts joins as
      // '*+shell'; a '*' link, planted as 0.122.0 made it, joins as '*'; and a
      // Claude Code link, planted as 0.121.0 made it, joins as Claude Code alone
      // (each stored agent written back and his agreement recorded over it).
      {
        const linkS = share();
        const linkE = share();
        const linkC = share();
        storedInvites = storedInvites.map((i) => (i.id === linkC.id ? { ...i, agent: 'claude' } : i.id === linkE.id ? { ...i, agent: POCKET_EVERY_AGENT } : i));
        agreeNow();
        windowSync();
        const macS = makePhone('p3801 mac shell', doorExchangePublic);
        const macE = makePhone('p380 mac every', doorExchangePublic);
        const macF = makePhone('p380 mac claude', doorExchangePublic);
        const ansS = await macPresent(macS, linkS.secret, '198.51.100.43');
        const ansE = await macPresent(macE, linkE.secret, '198.51.100.41');
        const ansC = await macPresent(macF, linkC.secret, '198.51.100.42');
        record('EV9', 'Macs present a HEAD link, a 0.122.0 * link and a 0.121.0 Claude Code link', `allowed-${POCKET_EVERY_AGENT_AND_SHELL}/allowed-*/allowed-claude`, `${stateOf(ansS)}-${String(deviceOf(macS)?.scope?.agent)}/${stateOf(ansE)}-${String(deviceOf(macE)?.scope?.agent)}/${stateOf(ansC)}-${String(deviceOf(macF)?.scope?.agent)}`, '380 D4, 380.1 D4, D6: the join copies the invite’s agent; nothing widens with no press.');
      }

      // SX6 (PHASE 380.1, build/p3801/SPEC.md §8.3, D4 row 16). A '*' link made at
      // 0.122.0 (his agreement recorded over its '*'), its stored copy then
      // claiming '*+shell': the join refuses it as the parent refuses, and nothing is stored.
      {
        const linkR = share();
        storedInvites = storedInvites.map((i) => (i.id === linkR.id ? { ...i, agent: POCKET_EVERY_AGENT } : i));
        agreeNow();
        windowSync();
        storedInvites = storedInvites.map((i) => (i.id === linkR.id ? { ...i, agent: POCKET_EVERY_AGENT_AND_SHELL } : i));
        const macR = makePhone('p3801 mac replayed', doorExchangePublic);
        const before = phones.length;
        const ans = await macPresent(macR, linkR.secret, '198.51.100.44');
        record('SX6', 'a * link replayed as *+shell', `${NO_WINDOW}-stored0`, `${said2(ans)}-stored${String(phones.length - before)}`, 'D4 row 16: a 0.122.0 link is never read as the new value.');
        storedInvites = storedInvites.filter((i) => i.id !== linkR.id);
        agreeNow();
        windowSync();
      }

      // IN2. A second Mac with the same link, after: refused, byte for byte a forged link's answer.
      const macB = makePhone('p378 mac B', doorExchangePublic);
      const macC = makePhone('p378 mac C', doorExchangePublic);
      {
        const before = phones.length;
        const used = await macPresent(macB, link1.secret, '198.51.100.22');
        const forged = await macPresent(macC, randomBytes(16), '198.51.100.23');
        record('IN2', 'a second Mac presents the used link, and a third a forged one', `${NO_WINDOW}-same-0`, `${said2(used)}-${said2(used) === said2(forged) ? 'same' : `DIFFERS ${said2(forged)}`}-${String(phones.length - before)}`, 'research 148 §3.9: the link is spent at the first join, and its refusal says nothing a forged link’s does not (case C3); with no phone window open it is the parent’s `/pair` with no window (the fix round).');
      }

      // IN5. The re-serve: the same Mac, by its own key, within 10 minutes gets the same certificate; another key never; after 10 minutes nobody.
      {
        const again = await macPresent(macA, link1.secret, '198.51.100.21');
        const other = await macPresent(macB, link1.secret, '198.51.100.22');
        inviteSkew = 11 * 60_000;
        windowSync();
        const late = await macPresent(macA, link1.secret, '198.51.100.21');
        inviteSkew = 0;
        windowSync();
        // `late` is not allowed by a door that answered it or cut it after the handshake; a presentation that
        // never reached the door at all (no status, no handshake) is no refusal and reads NEVER-REACHED (the
        // probe review: the bare `!== 'allowed'` read a broken path as the door's refusal).
        const lateWord = bodyOf(late)['state'] === 'allowed' ? 'ALLOWED' : late.status > 0 || late.handshake ? 'not-allowed' : 'NEVER-REACHED';
        record('IN5', 'the joined Mac asks again within 10 minutes, another key asks, and the joined Mac asks after 10 minutes', 'allowed-same-cert/no-window/not-allowed', `${String(bodyOf(again)['state'])}-${bodyOf(again)['cert'] === certA ? 'same-cert' : 'ANOTHER-CERT'}/${stateOf(other)}/${lateWord}`, 'D11: a lost answer is served again for ten minutes, to the joined key alone, and never after (another key, with no phone window open, reads `/pair` with no window: the fix round).');
      }

      // IN12. THE FIX ROUND (lens 2's ESC1): the joined Mac presents in a PHONE window with its own signing key and a fresh client key.
      {
        const w = pairing.open();
        windowSync();
        const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
        const fresh = makePhone('p378 mac A, a fresh client key', doorExchangePublic);
        const asPhone: Phone = { ...macA, fields: { ...macA.fields, clientKey: fresh.fields.clientKey }, tlsKey: fresh.tlsKey, tlsCert: null };
        const answer = await presentAs(sealed(asPhone, s));
        const view = pairing.view();
        const allowed = pairing.allow({ acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: view.lines, hashRead: view.hash ?? '' }).allowed;
        pairing.cancel();
        windowSync();
        const device = deviceOf(macA);
        record('IN12', 'the joined Mac presents in a phone window with its own signing key and a fresh client key', `${NOBODY_SAYS}-waiting-not-allowed-read-same-key`, `${answer.body}-${view.state}-${allowed ? 'ALLOWED' : 'not-allowed'}-${String(device?.scope?.level ?? 'UNSCOPED')}-${device?.clientKey === macA.fields.clientKey ? 'same-key' : 'KEY-MOVED'}`, 'the fix round (lens 2’s ESC1; build/p377/SPEC.md D17): a held device’s key is refused in the phone window as a client key already paired is, so a joined Mac is never made a phone under lines that name only a phone; it leaves by Remove.');
      }

      // IN13. THE FIX ROUND (lens 1): a phone presenting after its window shut, while a link holds /pair open.
      {
        const link6 = share();
        const w = pairing.open();
        windowSync();
        const s = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
        pairing.cancel();
        windowSync();
        const late = await presentAs(sealed(makePhone('p378 phone, late', doorExchangePublic), s));
        invites.cancel(link6.id);
        windowSync();
        record('IN13', 'a phone presents after its window shut while a link is open', NO_WINDOW, said2(late), 'the fix round (lens 1): outside the phone’s own window a refusal is `/pair` with no window, the 404 the parent answered there, so the phone says “The code expired” as it did, never “Your Mac did not allow this iPhone” (ios/Tortie/Door/Pairing.swift reads a 404 and a line closed before its answer alike).');
      }

      // IN4. A cancelled link, an expired one (the invites' clock moved 24 hours) and a forged one: refused, byte for byte.
      {
        const link3 = share();
        const cancelled = invites.cancel(link3.id);
        windowSync();
        const link4 = share();
        // A window open beside them, so each presentation reaches /pair and its refusal is the door's word, not a cut.
        pairing.open();
        inviteSkew = 24 * 60 * 60_000 + 3 * 60_000;
        windowSync();
        const a = await macPresent(makePhone('p378 mac G', doorExchangePublic), link3.secret, '198.51.100.41');
        const b = await macPresent(makePhone('p378 mac H', doorExchangePublic), link4.secret, '198.51.100.42');
        const c = await macPresent(makePhone('p378 mac I', doorExchangePublic), randomBytes(16), '198.51.100.43');
        const open = invites.alive().length;
        inviteSkew = 0;
        pairing.cancel();
        windowSync();
        record('IN4', 'a cancelled, an expired and a forged link', `cancelled-${NOBODY_SAYS}-same-same-0-open`, `${cancelled}-${a.body}-${said2(a) === said2(b) ? 'same' : `DIFFERS ${said2(b)}`}-${said2(a) === said2(c) ? 'same' : `DIFFERS ${said2(c)}`}-${String(open)}-open`, 'D8, D13: Cancel and the end are subtractions, and a dead link is refused exactly as a forged one is (case C3).');
      }

      // IN11. The two kinds of window on the wire: a phone's seal over a link's secret, and a link's seal over a phone window's.
      {
        const link5 = share();
        const w = pairing.open();
        windowSync();
        const phoneSecret = Buffer.from(String((JSON.parse(w.payload) as Record<string, unknown>)['ps']), 'base64url');
        const phoneOverLink = await macPresent(makePhone('p378 mac J', doorExchangePublic), link5.secret, '198.51.100.44', { infos: PHONE_INFOS });
        const linkOverPhone = await macPresent(makePhone('p378 mac K', doorExchangePublic), phoneSecret, '198.51.100.45');
        const view = pairing.view().state;
        pairing.cancel();
        invites.cancel(link5.id);
        windowSync();
        record('IN11', 'a phone’s seal over a link’s secret, and a link’s seal over the phone window’s', `${NOBODY_SAYS}-${NOBODY_SAYS}-not-presented`, `${phoneOverLink.body}-${linkOverPhone.body}-${view === 'presented' ? 'PRESENTED' : 'not-presented'}`, 'D7: each kind has its own HKDF infos, so a presentation for one never opens, nor proves, the other, and the phone window is not spent by a Mac.');
      }

      // IN6. A socket with no certificate sends two requests: never two forwarded, never two answered, the socket ended.
      // (a) pipelined in one write: the door cuts the socket at the second, which may take the first's answer with it;
      // (b) one at a time, the hold of research 148 §5 (a refused request every few seconds): the first answer says
      // `Connection: close` and the door ends the socket, so the second is never sent at all.
      {
        pairing.open();
        windowSync();
        const one = sealed(makePhone('p378 two requests', doorExchangePublic), randomBytes(16));
        const head = (n: number): string => [`POST /pair HTTP/1.1`, `Host: ${HOST}`, 'Content-Type: application/json', `Content-Length: ${String(n)}`].join('\r\n') + '\r\n\r\n';
        const request = Buffer.concat([Buffer.from(head(one.length)), one]);
        /** One socket with no certificate: `first` written at once, `second` after the first answer (or never). */
        const drive = (first: Buffer, second: Buffer | null): Promise<{ text: string; endedByDoor: boolean; secondSent: boolean }> =>
          new Promise((resolve) => {
            const raw = netConnect(localPort, '127.0.0.1');
            openSockets.add(raw);
            const chunks: Buffer[] = [];
            let settled = false;
            let secondSent = false;
            const finish = (endedByDoor: boolean): void => {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              raw.destroy();
              resolve({ text: Buffer.concat(chunks).toString('utf8'), endedByDoor, secondSent });
            };
            const timer = setTimeout(() => finish(false), 4_000);
            raw.on('error', () => finish(true));
            raw.once('connect', () => {
              raw.write(proxyHeader('198.51.100.51'));
              const t = tlsConnect({ socket: raw, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false });
              openSockets.add(t);
              t.on('error', () => finish(true));
              t.on('close', () => finish(true));
              t.on('data', (d: Buffer) => {
                chunks.push(d);
                if (second !== null && !secondSent && Buffer.concat(chunks).includes('\r\n\r\n')) {
                  // The first answer's head is in: send the second at once, as a client holding the socket would.
                  setTimeout(() => {
                    if (!t.destroyed && t.writable) {
                      secondSent = true;
                      t.write(second);
                    }
                  }, 20);
                }
              });
              t.once('secureConnect', () => t.write(first));
            });
          });
        const answersIn = (text: string): number => (text.match(/HTTP\/1\.1 \d{3}/g) ?? []).length;
        let before = stats();
        let mainBefore = mainRequests;
        const piped = await drive(Buffer.concat([request, request]), null);
        let after = stats();
        record('IN6', 'a socket with no certificate sends two requests in one write', 'main-asked-once-at-most-one-answer-ended', `main-asked-${mainRequests - mainBefore === 1 ? 'once' : String(mainRequests - mainBefore)}-${answersIn(piped.text) <= 1 ? 'at-most-one-answer' : `${String(answersIn(piped.text))}-ANSWERS`}-${piped.endedByDoor ? 'ended' : 'KEPT'}`, `D12, research 148 §5: one request per socket with no certificate, then close, so a refused request every few seconds cannot hold one of the door's 32 slots (the second cut by the door: ${String(after.secondRequestsCut - before.secondRequestsCut)}, the first answered: ${String(answersIn(piped.text))}).`);
        before = stats();
        mainBefore = mainRequests;
        const held = await drive(request, request);
        after = stats();
        record('IN6b', 'a socket with no certificate sends a second request after the first answer', 'close-main-asked-once-one-answer-ended', `${/connection: close/i.test(held.text) ? 'close' : 'KEEP-ALIVE'}-main-asked-${mainRequests - mainBefore === 1 ? 'once' : String(mainRequests - mainBefore)}-${answersIn(held.text) === 1 ? 'one-answer' : `${String(answersIn(held.text))}-ANSWERS`}-${held.endedByDoor ? 'ended' : 'KEPT'}`, `D12: the one answer says Connection: close and the door ends the socket after it, so it cannot be held by asking again (the second sent: ${String(held.secondSent)}, cut: ${String(after.secondRequestsCut - before.secondRequestsCut)}).`);
        pairing.cancel();
        windowSync();
      }

      // IN7. A socket with no certificate sends a body over the cap that never ends: cut at the cap, under a second.
      {
        pairing.open();
        windowSync();
        const before = stats().refused.oversized;
        const ms = await new Promise<number>((resolve) => {
          const raw = netConnect(localPort, '127.0.0.1');
          openSockets.add(raw);
          let startedAt = 0;
          const timer = setTimeout(() => finish(), 5_000);
          const finish = (): void => {
            clearTimeout(timer);
            const took = startedAt === 0 ? -1 : Date.now() - startedAt;
            raw.destroy();
            resolve(took);
          };
          raw.on('error', () => finish());
          raw.once('connect', () => {
            raw.write(proxyHeader('198.51.100.52'));
            const t = tlsConnect({ socket: raw, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false });
            openSockets.add(t);
            t.on('error', () => finish());
            t.on('close', () => finish());
            t.once('secureConnect', () => {
              t.write([`POST /pair HTTP/1.1`, `Host: ${HOST}`, 'Content-Type: application/json', 'Content-Length: 1000000'].join('\r\n') + '\r\n\r\n');
              startedAt = Date.now();
              // Past the cap at once, and then a trickle that never ends the body.
              t.write(Buffer.alloc(8_192, 0x41));
              const drip = setInterval(() => {
                if (t.destroyed) clearInterval(drip);
                else t.write(Buffer.alloc(64, 0x41));
              }, 50);
              t.once('close', () => clearInterval(drip));
            });
          });
        });
        try {
          await until(() => stats().refused.oversized > before);
        } catch {
          /* read below: NO-WORD */
        }
        pairing.cancel();
        windowSync();
        record('IN7', 'a socket with no certificate sends a body over the cap that never ends', 'cut-under-1s-oversized', `${ms >= 0 && ms < 1_000 ? 'cut-under-1s' : `cut-at-${String(ms)}ms`}-${stats().refused.oversized > before ? 'oversized' : 'NO-WORD'}`, 'D12, research 148 §5: the body is cut at the cap, not drained for 15 seconds; a paired socket keeps today’s drain and 404 (arm 9).');
      }

      // IN8. The joined Mac's writes: all eight 404 at Read; raised, the four land in scope and nowhere else, the other four never.
      {
        const IN_QID = '0123456789abcdef-12';
        const IN_TURN = '0123456789abcdef-3';
        const bodyFor = (verb: string, session: string): Buffer => {
          const write = randomBytes(16).toString('hex');
          const shapes: Record<string, Record<string, unknown>> = {
            end: { batch: false, session, write },
            choose: { mark: 'a1b2c3d4e5f6', marker: '1', question: IN_QID, session, write },
            say: { session, text: 'hello from the joined Mac', write },
            keys: { dialog: null, keys: [{ t: 'ls' }], session, turn: IN_TURN, write },
            paste: { dialog: null, session, text: 'echo joined', turn: '0123456789abcdef-1', write },
            start: { agent: 'claude', project: '0f8a5d2e-4b1c-4e7a-9c3d-2a6b8e1f0c94', write },
            remove: { session, write },
            rename: { name: 'joined-name', session, write }
          };
          return Buffer.from(JSON.stringify(shapes[verb]), 'utf8');
        };
        const writeOf = (verb: string, session: string): Promise<Answer> => writeAs(macA, `/v1/${verb}`, bodyFor(verb, session));
        const ALL = ['end', 'choose', 'say', 'keys', 'start', 'remove', 'paste', 'rename'] as const;
        {
          const handedFrom = handed.length;
          const reachedBefore = actsReached;
          const pathBefore = writePathCalls;
          const got: string[] = [];
          for (const verb of ALL) got.push(verdict(await writeOf(verb, 'ses_in_claude')));
          record('IN8a', 'the joined Mac, at Read, writes each of the eight in its scope', 'refused-404x8-path0-0-acts', `${got.every((g) => g === 'refused-404') ? 'refused-404x8' : got.join(',')}-path${String(writePathCalls - pathBefore)}-${String(handed.length - handedFrom + actsReached - reachedBefore)}-acts`, 'D2, 377 D7: the link gives Read, and Read is the six reads.');
        }
        // His raise, as Settings' confirmation would write it: the shipping `raisedScopeOf`.
        phones = phones.map((p) => (p.id === macA.fields.id && p.scope !== undefined ? { ...p, scope: raisedScopeOf(p.scope) } : p));
        {
          const handedFrom = handed.length;
          const got: string[] = [];
          for (const verb of ['choose', 'say', 'keys', 'paste']) got.push(`${verb}:${said(await writeOf(verb, 'ses_in_claude'))}`);
          const real = handed.slice(handedFrom).map((h) => `${h.verb}:${h.sessionId}`);
          record('IN8b', 'raised, it presses, says, types and pastes in its scope', 'choose:200:done,say:200:done,keys:200:done,paste:200:done-real-4', `${got.join(',')}-${J(real) === J(['choose:ses_in_claude', 'say:ses_in_claude', 'keys:ses_in_claude', 'paste:ses_in_claude']) ? 'real-4' : `HANDED ${real.join(',')}`}`, 'D16, 377 D7: Read and write adds the four that answer and type, each to the session’s own id.');
        }
        {
          const handedFrom = handed.length;
          const reachedBefore = actsReached;
          const outside: string[] = [];
          // MOVED BY PHASE 380.1 (build/p3801/SPEC.md D8, D9): the folder's shell is
          // inside the scope a HEAD link writes, so its four writes are handed its
          // own id (the shipping verbs refuse its press and its message, SX3);
          // the other folder's session is still the id nobody has.
          const shellFrom = handed.length;
          for (const verb of ['choose', 'say', 'keys', 'paste']) await writeOf(verb, 'ses_in_shell');
          const shellIds = handed.slice(shellFrom).map((h) => h.sessionId);
          const otherFrom = handed.length;
          const otherActs = actsReached;
          for (const verb of ['choose', 'say', 'keys', 'paste']) outside.push(said(await writeOf(verb, 'ses_in_other')));
          const realOnes = handed.slice(otherFrom).filter((h) => h.sessionId !== POCKET_NO_SESSION);
          record('IN8c', 'and the four on a shell in its folder and a Claude Code session of another folder', 'shell-its-id-x4/200:refused:gone-none-real-0-acts', `${shellIds.length === 4 && shellIds.every((id) => id === 'ses_in_shell') ? 'shell-its-id-x4' : `SHELL ${shellIds.join(',')}`}/${[...new Set(outside)].join('/')}-${realOnes.length === 0 ? 'none-real' : `REAL ${realOnes.map((h) => h.sessionId).join(',')}`}-${String(actsReached - otherActs)}-acts`, '377 D10, 380.1 D8: the shell in its folder is inside; outside its scope the verb is handed the id nobody has, and acts on nothing.');
          void handedFrom;
          void reachedBefore;
        }
        {
          const pathBefore = writePathCalls;
          const got: string[] = [];
          for (const verb of ['end', 'start', 'remove', 'rename']) got.push(verdict(await writeOf(verb, 'ses_in_claude')));
          record('IN8d', 'and it ends, starts, removes and renames', 'refused-404x4-path0', `${got.every((g) => g === 'refused-404') ? 'refused-404x4' : got.join(',')}-path${String(writePathCalls - pathBefore)}`, 'his ruling, “leave those out”: no level serves start, end, remove or rename.');
        }
      }

      // IN9. A phone pairs before, during and after an invite, each answered as row P1 records the parent.
      {
        for (const invite of invites.alive()) invites.cancel(invite.id);
        windowSync();
        const pairedAfter = await pairOnce('a phone after the invites');
        record('IN9', 'a phone pairs before, during and after an invite', `${P1_WANT}x3`, pairedBefore === pairedDuring && pairedDuring === pairedAfter ? `${pairedAfter}x3` : `${pairedBefore} / ${pairedDuring} / ${pairedAfter}`, 'the entry: a phone pairs with its window and Allow exactly as at the parent, whatever invites are open (row P1’s three answers, build/p378/fixtures/parent-phone.json).');
      }

      // Put back what the arms above this phase read.
      phones = phones.filter((p) => phonesAtStart.has(p.id) || p.scope === undefined);
      storedInvites = [];
      storedJoins = [];
      inviteSkew = 0;
      bind.updatePocketDoor({ pins: pinsOf(phones) });
      windowSync();
      pasteRows.splice(pasteRows.findIndex((s) => s.id === 'ses_in_claude'), 1);
      listed = listedBefore;
      macSends = sendsBefore;
      await serveNow(servedBefore);
    }

    // -----------------------------------------------------------------------
    // PHASE 379 (build/p379/SPEC.md §9.7): THE PEER TABLE AND THE WAY BACK.
    // A Mac that joined by an ORCHESTRATOR link speaks to this door with four
    // routes of a table of their own (`hold`, `pull`, `propose`, `answer`),
    // answered by the SHIPPING `createPeerHandler` over the SHIPPING
    // `createPeerDoor`, whose hubs are REAL hubs (`src/main/sharing/hub.ts`, a
    // bare repository each in this client's scratch, git read with no person's
    // or system's config) and whose asks are the SHIPPING way-back client's.
    // Each Mac is a client made here, its presentation sealed under the share
    // infos spelled above. The way back runs the SHIPPING way-back door
    // in-process over a join written here, its asks signed HERE as his door
    // signs them, under the reverse binding spelled here. Every arm is graded
    // on the bytes the door answered AND on what the hubs, the recorders and
    // the door's own counters then hold.
    // -----------------------------------------------------------------------
    {
      const J = JSON.stringify;
      const OR_P1 = '/p379/orch-one';
      const OR_P2 = '/p379/orch-two';
      const OR_CLONE = '/p379/orch-clone';
      const OR_JOIN = '0379037903790379';
      const sha256 = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');
      /** D5 and D1, spelled HERE: a member is the first 12 hex of sha256 over its info and its signing key; a hub the first 32 of its folder's. */
      const memberHere = (signingKey: string): string => sha256(`tortie-share-member-v1\n${signingKey}`).slice(0, 12);
      const shareIdHere = (folder: string): string => sha256(`tortie-share-hub-v1\n${folder}`).slice(0, 32);
      const writeIdHere = (): string => randomBytes(16).toString('hex');
      const envBefore = { global: process.env['GIT_CONFIG_GLOBAL'], nosystem: process.env['GIT_CONFIG_NOSYSTEM'] };
      const listedBefore = listed;
      const servedBefore = served;
      const phonesAtOr = new Set(phones.map((p) => p.id));
      let stopPeers = (): void => undefined;
      let stopWayback = (): void => undefined;
      try {
        const { createPeerHandler } = await import('../../src/main/pocket/peer-server.js');
        const { POCKET_PEER_ROUTE_IDS } = await import('../../src/main/pocket/door/table.js');
        const { PEER_HOLD_MS, POCKET_PEER_BODY_CAPS } = await import('../../src/main/pocket/door/limits.js');
        const { createPeerDoor } = await import('../../src/main/sharing/peer-door.js');
        const { Hub } = await import('../../src/main/sharing/hub.js');
        const wayClient = await import('../../src/main/sharing/wayback-client.js');
        const wayDoor = await import('../../src/main/sharing/wayback-door.js');
        // THE HUBS' GIT reads no person's and no system's config, wherever this client runs.
        const gitHome = join(scratch, 'p379-git');
        mkdirSync(gitHome, { recursive: true });
        writeFileSync(join(gitHome, '.gitconfig'), '');
        process.env['GIT_CONFIG_GLOBAL'] = join(gitHome, '.gitconfig');
        process.env['GIT_CONFIG_NOSYSTEM'] = '1';
        const ownerMember = memberHere(doorIdentity.signPublic);
        const hubs = new Map<string, InstanceType<typeof Hub>>();
        for (const [folder, name] of [[OR_P1, 'or-one'], [OR_P2, 'or-two']] as const) {
          const hub = await Hub.open(shareIdHere(folder), join(scratch, 'p379-hubs'), ownerMember);
          await hub.setProject({ name, remote: null, branch: null });
          hubs.set(folder, hub);
        }
        const tipOf = (folder: string): string | null => hubs.get(folder)?.tip() ?? null;
        /** The releases this Mac sealed, made up: one per Orchestrator device it sent to, by device id. */
        const releases = new Map<string, { gen: number; sealed: unknown }>();
        const droppedReleases: string[] = [];
        let listRev = 'a1b2c3d4e5f6';
        /** Every call the port was handed, by route and device, so a refusal before it is told apart. */
        const portCalls: string[] = [];
        const portDeps = {
          hubFor: (folder: string) => hubs.get(folder) ?? null,
          releaseFor: (deviceId: string, since: number) => {
            const r = releases.get(deviceId);
            return r !== undefined && r.gen > since ? r : null;
          },
          dropRelease: (deviceId: string) => {
            droppedReleases.push(deviceId);
            releases.delete(deviceId);
          },
          listRevision: () => listRev,
          noteHold: () => undefined
        };
        // THE HOLD'S END, SHORTENED FOR THIS CLIENT'S DOOR ALONE: its door answers within HOSTILE_ANSWER_MS, so a
        // hold through it ends at 1.5 s; OR6 holds the production 12 s against main's own handler, beside it.
        const peerDoor = createPeerDoor({ host: () => ({ listRevision: () => listRev }), ...portDeps, holdMs: 1_500 });
        const counted = {
          hold: (d: PocketPhoneFields, q: URLSearchParams, c: () => boolean) => (portCalls.push(`hold:${d.id}`), peerDoor.hold(d, q, c)),
          pull: (d: PocketPhoneFields, q: URLSearchParams) => (portCalls.push(`pull:${d.id}`), peerDoor.pull(d, q)),
          propose: (d: PocketPhoneFields, b: Buffer) => (portCalls.push(`propose:${d.id}`), peerDoor.propose(d, b)),
          answer: (d: PocketPhoneFields, b: Buffer) => (portCalls.push(`answer:${d.id}`), peerDoor.answer(d, b)),
          deviceRemoved: (id: string) => peerDoor.deviceRemoved(id)
        };
        let peerSet: readonly string[] = [];
        const peerDeps = {
          shuttingDown: () => false,
          peerServed: (id: string) => peerSet.includes(id),
          verify: (input: Parameters<typeof verifier.verify>[0]) => {
            const v = verifier.verify(input);
            lastVerify = v.ok ? 'ok' : v.reason;
            return v.ok ? ({ ok: true, phoneId: v.phone.id } as const) : ({ ok: false, reason: v.reason } as const);
          },
          device: (phoneId: string) => phones.find((p) => p.id === phoneId) ?? null,
          stillPaired: (phoneId: string) => phones.some((p) => p.id === phoneId)
        };
        peerHandle = createPeerHandler({ ...peerDeps, peer: counted }) as unknown as typeof peerHandle;
        stopPeers = () => {
          peerDoor.close();
          peerHandle = null;
          bind.updatePocketDoor({ peer: [] });
        };
        /** Post the peer set to main and to the door process, as the host does while an Orchestrator device or invite holds it. */
        const postPeers = async (ids: readonly string[]): Promise<void> => {
          peerSet = [...ids];
          bind.updatePocketDoor({ peer: [...ids] as never });
          await new Promise((resolve) => setImmediate(resolve));
        };
        const agreeNow = (): void => {
          const d = describePocketDoor(fields());
          confirmPocketDoor(fields(), { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: d.lines, hashRead: d.hash });
        };
        /** His press on Share then Make link, through the shipping invites, in either mode. */
        const shareAs = (folder: string, name: string, flavor: 'sessions' | 'orchestrator'): { link: string; secret: Buffer } => {
          const drafted = (invites.draft as (f: string, n: string, m?: string) => ReturnType<typeof invites.draft>)(folder, name, flavor);
          if ('refusal' in drafted) throw new Error(`Share refused: ${drafted.refusal}`);
          const d = describePocketDoor(fieldsWithInvite(fields(), drafted.invite));
          const made = invites.confirm({ draft: drafted.draft, linesRead: d.lines, hashRead: d.hash });
          if ('refusal' in made) throw new Error(`Make link refused: ${made.refusal}`);
          windowSync();
          const keys = Object.fromEntries(made.link.slice('tortie://join?'.length).split('&').map((kv) => [kv.slice(0, kv.indexOf('=')), kv.slice(kv.indexOf('=') + 1)]));
          return { link: made.link, secret: Buffer.from(String(keys['ps']), 'base64url') };
        };
        /** A Mac joins a link: its own keys and PROXY source; adopted only when it was handed a certificate. */
        const joinAs = async (label: string, secret: Buffer, source: string): Promise<Phone> => {
          const mac = makePhone(label, doorExchangePublic);
          const answer = await presentAs(sealed(mac, secret, { infos: SHARE_INFOS }), null, proxyHeader(source));
          const cert = String(bodyOf(answer)['cert'] ?? '');
          if (cert !== '') mac.tlsCert = pem(Buffer.from(cert, 'base64url'));
          return mac;
        };
        const deviceOf = (mac: Phone): PocketPhoneFields | undefined => phones.find((p) => p.id === mac.fields.id);
        const proposeBody = (op: Record<string, unknown>, write = writeIdHere()): Buffer => Buffer.from(J({ op, write }), 'utf8');
        const proposeAs = (mac: Phone, body: Buffer): Promise<Answer> => writeAs(mac, '/v1/propose', body);
        const answerAs = (mac: Phone, body: Buffer): Promise<Answer> => writeAs(mac, '/v1/answer', body);
        const holdQuery = (folder: string, keys: number, list: string | null): string => {
          const tip = tipOf(folder);
          return `/v1/hold?hub=${tip ?? ''}&keys=${String(keys)}&list=${list ?? ''}`;
        };
        /**
         * HIS DOOR'S SIGNATURE ON A WAY-BACK ASK, spelled HERE (D30, D31): his door's signing key, the
         * binding derived from his door's X25519 key and the device's, salted with the DEVICE'S exchange key
         * FIRST (the reverse of the forward binding, which salts with the door's first, as `makePhone` does).
         * `forward` signs under the forward salt order instead, which the way-back door must refuse.
         */
        const bindingFor = (deviceExchangeKey: string, forward: boolean): string => {
          const shared = diffieHellman({ privateKey: doorIdentity.exchangePrivate, publicKey: createPublicKey({ key: Buffer.from(deviceExchangeKey, 'base64url'), format: 'der', type: 'spki' }) });
          const salt = forward ? `${doorIdentity.exchangePublic}\n${deviceExchangeKey}` : `${deviceExchangeKey}\n${doorIdentity.exchangePublic}`;
          return Buffer.from(hkdfSync('sha256', shared, Buffer.from(salt, 'utf8'), 'tortie-pocket-bind-v1', 32)).toString('hex');
        };
        const reverseHeadersBy = (signer: KeyObject, deviceExchangeKey: string, method: 'GET' | 'POST', target: string, body: Buffer, forward = false): Record<string, string> => {
          const timestamp = String(Date.now());
          const nonce = randomBytes(12).toString('hex');
          return {
            [POCKET_HEADERS.phone]: phoneIdOf(doorIdentity.signPublic),
            [POCKET_HEADERS.timestamp]: timestamp,
            [POCKET_HEADERS.nonce]: nonce,
            [POCKET_HEADERS.signature]: signAsPhone(signer, { method, target, bodySha256: createHash('sha256').update(body).digest('hex'), timestamp, nonce, binding: bindingFor(deviceExchangeKey, forward) })
          };
        };
        const reverseHeaders = (deviceExchangeKey: string, method: 'GET' | 'POST', target: string, body: Buffer): Record<string, string> =>
          reverseHeadersBy(doorIdentity.signPrivate, deviceExchangeKey, method, target, body);
        /** Wait until the port holds `n` holds, a turn at a time, at most 5 s: a hold queued before its request arrived would say nothing. */
        const heldReach = async (n: number): Promise<boolean> => {
          const deadline = Date.now() + 5_000;
          while (peerDoor.held() < n) {
            if (Date.now() > deadline) return false;
            await new Promise((resolve) => setTimeout(resolve, 10));
          }
          return true;
        };
        const hubAnswerOf = (a: Answer): string => {
          if (a.status !== 200) return bare(a);
          const b = bodyOf(a);
          return `${String(b['outcome'])}${b['reason'] === null || b['reason'] === undefined ? '' : `:${String(b['reason'])}`}`;
        };
        /**
         * THE PROBE REVIEW (2026-12-03): every peer refusal is a 404 with NO body (peer-server.ts, "EVERY REFUSAL
         * ANSWERS 404 AND NO BODY", and the door's own 404 for a route it does not serve), so a 404 carrying a body
         * reads apart and fails its arm: the right status with the wrong body is not the refusal, and a body would
         * tell a phone or a Sessions Mac that the route exists. A passing run's words are the ones `verdict` wrote.
         */
        const bare = (a: Answer): string => (a.status === 404 && a.body !== '' ? 'refused-404-WITH-BODY' : verdict(a));

        // THE WORLD: an Orchestrator invite of OR_P1 joined twice, one of OR_P2, and a Sessions invite of OR_P1.
        agreeNow();
        const macO1 = await joinAs('p379 orchestrator one', shareAs(OR_P1, 'or-one', 'orchestrator').secret, '198.51.100.61');
        const macO2 = await joinAs('p379 orchestrator two', shareAs(OR_P1, 'or-one', 'orchestrator').secret, '198.51.100.62');
        const macO3 = await joinAs('p379 orchestrator three', shareAs(OR_P2, 'or-two', 'orchestrator').secret, '198.51.100.63');
        const macS = await joinAs('p379 sessions mac', shareAs(OR_P1, 'or-one', 'sessions').secret, '198.51.100.64');
        const joined = [macO1, macO2, macO3, macS].map((m) => deviceOf(m)?.scope?.routes ?? null);
        record('OR0', 'four Macs join: three by Orchestrator links, one by a Sessions link', 'orch-orch-orch-sessions', joined.map((routes) => (routes === null ? 'NOT-JOINED' : POCKET_PEER_ROUTE_IDS.every((id) => (routes as readonly string[]).includes(id)) ? 'orch' : 'sessions')).join('-'), 'D12, D13: an Orchestrator invite’s stored routes are the Read list and the four peer routes, and the join (`fulfil()`, unchanged) writes exactly the invite’s routes; a Sessions invite’s are the Read list alone.');
        // Two made-up releases: one sealed to O1, one to O3; none to O2.
        releases.set(macO1.fields.id, { gen: 1, sealed: { v: 1, token: 'release-of-orchestrator-one' } });
        releases.set(macO3.fields.id, { gen: 1, sealed: { v: 1, token: 'release-of-orchestrator-three' } });
        const phoneBefore = await signedAsk(good, '/v1/sessions?show=all&group=none&sort=name');
        await postPeers(POCKET_PEER_ROUTE_IDS);

        // OR6, the production half, STARTED FIRST and read LAST: one hold of O3's (folder two's hub, which no
        // arm below moves) through main's own peer handler with the production hold, PEER_HOLD_MS, nothing
        // queued and nothing behind. Main's handler with no door process in front of it, so the door's 3 s
        // bound in this client does not cut it; the door's 15 s bound above PEER_HOLD_MS is conformance:pocket PR8.
        const productionDoor = createPeerDoor({ host: () => ({ listRevision: () => listRev }), ...portDeps });
        const productionHandle = createPeerHandler({ ...peerDeps, peer: productionDoor });
        const quietTarget = holdQuery(OR_P2, 1, listRev);
        const quietNonce = randomBytes(12).toString('hex');
        const quietTs = String(Date.now());
        const quietHeaders = {
          [POCKET_HEADERS.phone]: macO3.fields.id,
          [POCKET_HEADERS.timestamp]: quietTs,
          [POCKET_HEADERS.nonce]: quietNonce,
          [POCKET_HEADERS.signature]: signAsPhone(macO3.signPrivate, { method: 'GET', target: quietTarget, bodySha256: createHash('sha256').update(Buffer.alloc(0)).digest('hex'), timestamp: quietTs, nonce: quietNonce, binding: macO3.binding })
        };
        const quietStarted = Date.now();
        const quietHold = productionHandle({ route: 'hold', method: 'GET', target: quietTarget, headers: quietHeaders, body: new Uint8Array(0), channel: macO3.fields.id } as never, { stopping: () => false } as DoorAdmission).then((a) => ({ answer: a, ms: Date.now() - quietStarted }));

        // OR1. A phone asks each peer route while an Orchestrator Mac holds: 404 each, the port never asked, its other answers unmoved.
        {
          const parked = signedAsk(macO1, holdQuery(OR_P1, 1, listRev));
          await heldReach(1);
          const callsBefore = portCalls.length;
          const got = [
            bare(await signedAsk(good, '/v1/hold')),
            bare(await signedAsk(good, '/v1/pull')),
            bare(await writeAs(good, '/v1/propose', proposeBody({ op: 'take', key: 'or1', stage: 'taken' }))),
            bare(await writeAs(good, '/v1/answer', Buffer.from(J({ answers: [] }), 'utf8')))
          ];
          const phoneAfter = await signedAsk(good, '/v1/sessions?show=all&group=none&sort=name');
          await parked;
          const asked = portCalls.slice(callsBefore).filter((c) => c.endsWith(`:${good.fields.id}`)).length;
          /** The answer's own clock, `at`, is the one field two reads a moment apart may differ in (its named clock field). */
          const withoutAt = (body: string): string => {
            try {
              const v = JSON.parse(body) as Record<string, unknown>;
              delete v['at'];
              return JSON.stringify(v);
            } catch {
              return `unparsed:${body}`;
            }
          };
          record('OR1', 'a phone asks hold, pull, propose and answer while an Orchestrator Mac holds', 'refused-404x4-port-0-sessions-same', `${got.every((g) => g === 'refused-404') ? 'refused-404x4' : got.join(',')}-port-${String(asked)}-sessions-${phoneBefore.status === 200 && phoneBefore.status === phoneAfter.status && withoutAt(phoneBefore.body) === withoutAt(phoneAfter.body) ? 'same' : 'MOVED'}`, 'D11, D12: a phone has no scope, so `peerRoutesForDevice` answers none and the peer handler refuses before the port; the phone’s own answers are composed by the shipping handler exactly as before.');
        }

        // OR2. A Sessions-scoped Mac asks each peer route: 404 each, the port never asked.
        {
          const callsBefore = portCalls.length;
          const got = [
            bare(await signedAsk(macS, '/v1/hold')),
            bare(await signedAsk(macS, '/v1/pull')),
            bare(await writeAs(macS, '/v1/propose', proposeBody({ op: 'take', key: 'or2', stage: 'taken' }))),
            bare(await writeAs(macS, '/v1/answer', Buffer.from(J({ answers: [] }), 'utf8')))
          ];
          record('OR2', 'a Mac that joined by a Sessions link asks the four peer routes', 'refused-404x4-port-0', `${got.every((g) => g === 'refused-404') ? 'refused-404x4' : got.join(',')}-port-${String(portCalls.slice(callsBefore).length)}`, 'D12: a Sessions scope stores no peer route, so its device reaches none of the four.');
        }

        // OR3. An Orchestrator Mac of folder one: hold, pull, propose reach folder one's hub alone, and its own release alone.
        {
          const p2Before = tipOf(OR_P2);
          const hold = await signedAsk(macO1, '/v1/hold?keys=0');
          const h = bodyOf(hold) as { hub?: unknown; keys?: { gen?: unknown; sealed?: { token?: unknown } } | null; asks?: unknown };
          const pull = await signedAsk(macO1, '/v1/pull');
          const page = bodyOf(pull) as { tip?: unknown; files?: { path: string; text: string | null }[] };
          const project = (page.files ?? []).find((f) => f.path === 'state/project.json')?.text ?? '';
          const p1Before = tipOf(OR_P1);
          const take = await proposeAs(macO1, proposeBody({ op: 'take', key: 'or3', stage: 'taken' }));
          const holdWord = h.hub === p1Before ? 'p1tip' : `TIP-${String(h.hub).slice(0, 8)}`;
          const releaseWord = h.keys?.sealed?.token === 'release-of-orchestrator-one' && h.keys?.gen === 1 ? 'own-release' : `RELEASE-${J(h.keys ?? null)}`;
          const pullWord = page.tip === p1Before && project.includes('"or-one"') && !project.includes('"or-two"') ? 'p1-tree' : 'OTHER-TREE';
          const tipsWord = `${tipOf(OR_P1) !== p1Before ? 'p1-moved' : 'P1-STILL'}-${tipOf(OR_P2) === p2Before ? 'p2-same' : 'P2-MOVED'}`;
          record('OR3', 'an Orchestrator Mac of folder one holds, pulls and takes', 'ok-p1tip-own-release/ok-p1-tree/done-p1-moved-p2-same', `${verdict(hold)}-${holdWord}-${releaseWord}/${verdict(pull)}-${pullWord}/${hubAnswerOf(take)}-${tipsWord}`, 'D9, D12, D25: the folder is the device’s stored scope’s and never a field of the request, the hold carries the release sealed to the device the door verified, and a take is decided by that folder’s hub alone.');
        }

        // OR4. Hostile ops: a held key, a stage and a free by a non-holder, a note to nobody, an extra key, a body over the cap, a git pack.
        {
          await hubs.get(OR_P1)?.propose({ op: 'take', key: 'or4', stage: 'build' } as never, ownerMember, writeIdHere());
          const tip0 = tipOf(OR_P1);
          const held = await proposeAs(macO1, proposeBody({ op: 'take', key: 'or4', stage: 'taken' }));
          const heldBody = bodyOf(held);
          const stage = await proposeAs(macO1, proposeBody({ op: 'stage', key: 'or4', stage: 'review' }));
          const free = await proposeAs(macO1, proposeBody({ op: 'free', key: 'or4' }));
          const note = await proposeAs(macO1, proposeBody({ op: 'note', to: '0123456789ab', text: 'hello' }));
          const extra = await proposeAs(macO1, proposeBody({ op: 'take', key: 'or4x', stage: 'taken', member: memberHere(macO2.fields.signingKey) }));
          const before = stats();
          const big = Buffer.from(J({ op: { op: 'note', to: ownerMember, text: 'x'.repeat(POCKET_PEER_BODY_CAPS.propose) }, write: writeIdHere() }), 'utf8');
          const over = await proposeAs(macO1, big);
          const after = stats();
          const pack = await proposeAs(macO1, Buffer.concat([Buffer.from('PACK', 'latin1'), Buffer.from([0, 0, 0, 2, 0, 0, 0, 1]), randomBytes(64)]));
          const got = [
            `${hubAnswerOf(held)}${heldBody['holder'] === ownerMember && typeof heldBody['since'] === 'number' ? '-holder' : '-NO-HOLDER'}`,
            hubAnswerOf(stage),
            hubAnswerOf(free),
            hubAnswerOf(note),
            bare(extra),
            `${bare(over)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`,
            bare(pack)
          ];
          record('OR4', 'hostile ops: a held key, a stage and a free not his, a note to nobody, a member named in the op, a body over 4,096, a git pack', 'refused:held-holder/refused:notyours/refused:notyours/refused:unknown/refused-404/refused-404-oversized-not-forwarded/refused-404-no-commit', `${got.join('/')}-${tipOf(OR_P1) === tip0 ? 'no-commit' : 'COMMITTED'}`, 'D4, D5: the hub decides every op against its tip by the holder rule, the member is the device the door verified and never a field of the op, an op with any other key reads as no op, the door drops a body over the propose cap, and no peer ever sends git objects.');
        }

        // OR5. The way back's answer route: an ask id never sent dropped, a body over 1 MiB cut, a Sessions Mac refused.
        {
          // THE SHIPPING way-back client, its host a port written here: O1, O2 and O3 its Orchestrator devices,
          // each ask signed as his door signs one (the reverse binding, spelled below for OR8).
          wayClient.startWaybackClients({
            host: () => ({
              signWayback: (deviceId: string, method: 'GET' | 'POST', target: string, body: Buffer) => {
                const row = phones.find((p) => p.id === deviceId);
                return row === undefined ? null : reverseHeaders(row.exchangeKey, method, target, body);
              },
              deviceKeys: (deviceId: string) => {
                const row = phones.find((p) => p.id === deviceId);
                if (row === undefined || row.scope === undefined || !POCKET_PEER_ROUTE_IDS.every((id) => (row.scope?.routes as readonly string[]).includes(id))) return null;
                return { exchangeKey: row.exchangeKey, signingKey: row.signingKey, label: row.label, scope: { project: row.scope.project } };
              }
            })
          });
          stopWayback = () => wayClient.stopWaybackClients();
          const asking = new wayClient.WaybackShareClient(macO1.fields.id);
          let settled: unknown = 'pending';
          const parked = signedAsk(macO1, holdQuery(OR_P1, 1, listRev));
          const parkedReached = await heldReach(1);
          const started = Date.now();
          const pending = asking.session('ses_or_claude').then((v) => {
            settled = v;
            return v;
          });
          const held = await parked;
          const atOnceMs = Date.now() - started;
          const asks = ((bodyOf(held) as { asks?: { ask: string; route: string }[] }).asks ?? []).filter((a) => a.route === 'session');
          const never = writeIdHere();
          const stray = await answerAs(macO1, Buffer.from(J({ answers: [{ ask: never, status: 200, body: { session: { sessionId: 'x' } } }] }), 'utf8'));
          await new Promise((resolve) => setTimeout(resolve, 300));
          const strayLeft = settled === 'pending';
          const real = asks[0] === undefined ? null : await answerAs(macO1, Buffer.from(J({ answers: [{ ask: asks[0].ask, status: 404 }] }), 'utf8'));
          await Promise.race([pending, new Promise((resolve) => setTimeout(resolve, 2_000))]);
          const before = stats();
          const overCap = await answerAs(macO1, Buffer.from(J({ answers: [], pad: 'x'.repeat(POCKET_PEER_BODY_CAPS.answer) }), 'utf8'));
          const after = stats();
          const fromSessions = await answerAs(macS, Buffer.from(J({ answers: [] }), 'utf8'));
          record('OR5', 'answers: an ask id never sent, the real one, a body over 1 MiB, and a Sessions Mac’s', 'asked-ok-stray-dropped/ok-settled/refused-404-oversized-not-forwarded/refused-404', `${asks.length === 1 ? 'asked' : `ASKS-${String(asks.length)}`}-${verdict(stray)}-${strayLeft ? 'stray-dropped' : 'STRAY-SETTLED'}/${real === null ? 'NO-ASK' : verdict(real)}-${settled === null ? 'settled' : `NOT-SETTLED-${J(settled)}`}/${bare(overCap)}-${after.refused.oversized > before.refused.oversized ? 'oversized' : 'other'}-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}/${bare(fromSessions)}`, 'D31: an answer settles only the ask of that device it names, once; the door drops an answer body over its 1 MiB cap; a Sessions Mac reaches no peer route.');
          // OR6, the door's half: that parked hold answered at once when the ask was queued.
          const quiet = await quietHold;
          const q = (() => {
            try {
              return JSON.parse(quiet.answer.body ?? '{}') as { hub?: unknown; keys?: unknown; asks?: unknown[] };
            } catch {
              return {} as { hub?: unknown; keys?: unknown; asks?: unknown[] };
            }
          })();
          const quietWord = quiet.answer.status === 200 && quiet.ms >= PEER_HOLD_MS - 250 && quiet.ms <= PEER_HOLD_MS + 1_500 && q.hub === tipOf(OR_P2) && q.keys === null && Array.isArray(q.asks) && q.asks.length === 0 ? 'twelve-s-nothing-new' : `HELD-${String(quiet.ms)}ms-${String(quiet.answer.status)}`;
          record('OR6', 'a hold with nothing new, through main’s own handler at the production hold; then a parked hold when an ask is queued', `twelve-s-nothing-new/at-once`, `${quietWord}/${parkedReached && atOnceMs < 500 && asks.length === 1 ? 'at-once' : `AFTER-${String(atOnceMs)}ms${parkedReached ? '' : '-NEVER-PARKED'}`}`, `D32: a hold is answered at PEER_HOLD_MS (${String(PEER_HOLD_MS)} ms) with the hub’s tip and nothing else when nothing moved, and at once (a 20 ms gather; under 500 ms here, against the 1.5 s this client's parked hold would otherwise wait) when an ask is queued for its device; the door process’s 15 s bound above PEER_HOLD_MS is conformance:pocket PR8, and this client’s own door answers within HOSTILE_ANSWER_MS, which is why the 12 s is held at main’s handler.`);
          productionDoor.close();
        }

        // OR7. The same propose write id twice: one commit, the same answer.
        {
          const write = writeIdHere();
          const tip0 = tipOf(OR_P1);
          const first = await proposeAs(macO1, proposeBody({ op: 'take', key: 'or7', stage: 'taken' }, write));
          const tip1 = tipOf(OR_P1);
          const again = await proposeAs(macO1, proposeBody({ op: 'take', key: 'or7', stage: 'taken' }, write));
          record('OR7', 'the same propose write id twice, each freshly signed', 'done-one-commit-same-answer', `${hubAnswerOf(first)}-${tip1 !== tip0 && tipOf(OR_P1) === tip1 ? 'one-commit' : 'COMMITS-MOVED'}-${first.body === again.body ? 'same-answer' : 'ANOTHER-ANSWER'}`, 'D4: the hub keeps a ledger of 120 s per member, so a re-sent op answers its first answer with no second commit.');
        }

        // OR9. A second Orchestrator device's hold: never the first's release; its own once it has one.
        {
          // Its query names the first device, as a hostile Mac would: the id is the door's, never a query value.
          const none = await signedAsk(macO2, `/v1/hold?keys=0&device=${macO1.fields.id}`);
          const noneKeys = (bodyOf(none) as { keys?: unknown }).keys;
          releases.set(macO2.fields.id, { gen: 1, sealed: { v: 1, token: 'release-of-orchestrator-two' } });
          const own = await signedAsk(macO2, '/v1/hold?keys=0');
          const ownKeys = (bodyOf(own) as { keys?: { sealed?: { token?: unknown } } | null }).keys;
          record('OR9', 'a second Orchestrator device holds naming the first in its query, then with a release of its own', 'ok-no-release/ok-own-release', `${verdict(none)}-${noneKeys === null ? 'no-release' : `RELEASE-${J(noneKeys)}`}/${verdict(own)}-${ownKeys?.sealed?.token === 'release-of-orchestrator-two' ? 'own-release' : `OTHER-${J(ownKeys ?? null)}`}`, 'D25: a hold carries only the release of the device it was verified for; the id is the door’s, never a query value.');
        }

        // OR8. The way-back door, driven in-process by a hostile signer: 377's attacks in reverse.
        {
          const deviceSign = generateKeyPairSync('ed25519');
          const deviceExchange = generateKeyPairSync('x25519');
          const deviceClient = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
          const derB64u = (k: KeyObject, type: 'spki' | 'pkcs8'): string => b64u(k.export({ type, format: 'der' }) as Buffer);
          const device = {
            signingKey: derB64u(deviceSign.publicKey, 'spki'),
            exchangeKey: derB64u(deviceExchange.publicKey, 'spki'),
            clientKey: derB64u(deviceClient.publicKey, 'spki'),
            signPrivate: derB64u(deviceSign.privateKey, 'pkcs8'),
            exchangePrivate: derB64u(deviceExchange.privateKey, 'pkcs8'),
            clientPrivate: derB64u(deviceClient.privateKey, 'pkcs8'),
            cert: ''
          };
          let give: 'read' | 'read-write' = 'read';
          const orJoin = () => ({ id: OR_JOIN, from: 'mac', name: 'or-clone', dk: doorIdentity.signPublic, dx: doorIdentity.exchangePublic, device, clone: OR_CLONE, give });
          listed = [
            ...listed,
            aSession('ses_or_claude', 'or-claude', 'idle', { agent: 'claude', projectPath: OR_CLONE, cwd: OR_CLONE }),
            aSession('ses_or_shell', 'or-shell', 'idle', { agent: 'shell', projectPath: OR_CLONE, cwd: OR_CLONE }),
            aSession('ses_or_codex', 'or-codex', 'idle', { agent: 'codex', projectPath: OR_CLONE, cwd: OR_CLONE }),
            aSession('ses_or_other', 'or-other', 'idle', { agent: 'claude', projectPath: '/p379/elsewhere', cwd: '/p379/elsewhere' })
          ];
          wayDoor.startWaybackDoors({ facts, writes: recordingWrites, join: (id: string) => (id === OR_JOIN ? orJoin() : null), setGive: () => true, onSessionsChanged: () => () => undefined, onJoinLeft: () => () => undefined } as never);
          const answers = new Map<string, { status: number; body?: unknown }>();
          const post = async (body: unknown): Promise<boolean> => {
            for (const a of ((body as { answers?: { ask: string; status: number; body?: unknown }[] }).answers ?? [])) answers.set(a.ask, a);
            return true;
          };
          /** One ask as his door signs it: the reverse binding (the device's exchange key first in the salt). */
          const askOf = (route: string, method: 'GET' | 'POST', target: string, body: string, signer: KeyObject = doorIdentity.signPrivate, forward = false) => {
            const ask = writeIdHere();
            const headers = reverseHeadersBy(signer, device.exchangeKey, method, target, Buffer.from(body, 'utf8'), forward);
            return { ask, route, method, target, body, headers };
          };
          const handedFrom = handed.length;
          const writeBody = (verb: string, session: string): string => {
            const write = writeIdHere();
            const shapes: Record<string, Record<string, unknown>> = {
              choose: { mark: 'a1b2c3d4e5f6', marker: '1', question: '0123456789abcdef-12', session, write },
              say: { session, text: 'from the way back', write },
              keys: { dialog: null, keys: [{ t: 'ls' }], session, turn: '0123456789abcdef-3', write },
              paste: { dialog: null, session, text: 'echo back', turn: '0123456789abcdef-1', write }
            };
            return J(shapes[verb]);
          };
          const asks = {
            pair: askOf('pair', 'POST', '/pair', '{}'),
            start: askOf('start', 'POST', '/v1/start', J({ agent: 'claude', project: '0f8a5d2e-4b1c-4e7a-9c3d-2a6b8e1f0c94', write: writeIdHere() })),
            other: askOf('session', 'GET', '/v1/session?id=ses_or_other', ''),
            shell: askOf('session', 'GET', '/v1/session?id=ses_or_shell', ''),
            codex: askOf('session', 'GET', '/v1/session?id=ses_or_codex', ''),
            control: askOf('session', 'GET', '/v1/session?id=ses_or_claude', ''),
            keys: askOf('keys', 'POST', '/v1/keys', writeBody('keys', 'ses_or_claude')),
            paste: askOf('paste', 'POST', '/v1/paste', writeBody('paste', 'ses_or_claude')),
            say: askOf('say', 'POST', '/v1/say', writeBody('say', 'ses_or_claude')),
            choose: askOf('choose', 'POST', '/v1/choose', writeBody('choose', 'ses_or_claude')),
            widened: askOf('scrollback', 'GET', '/v1/scrollback?id=ses_or_claude&from=0&count=65&depth=100&wrap=80&keep=top', ''),
            forged: askOf('session', 'GET', '/v1/session?id=ses_or_claude', '', generateKeyPairSync('ed25519').privateKey),
            forward: askOf('session', 'GET', '/v1/session?id=ses_or_claude', '', doorIdentity.signPrivate, true)
          };
          wayDoor.serveAsks(OR_JOIN, Object.values(asks), post);
          const deadline = Date.now() + 10_000;
          while (Date.now() < deadline && Object.values(asks).some((a) => !answers.has(a.ask))) await new Promise((resolve) => setTimeout(resolve, 50));
          // THE PROBE REVIEW: a refused ask goes up as `{ ask, status: 404 }` with NO body (wayback-door.ts `REFUSED`),
          // as the door answers any route it will not serve; a 404 that carries one reads apart and fails the arm.
          const statusOf = (k: keyof typeof asks): string => {
            const a = answers.get(asks[k].ask);
            if (a === undefined) return 'NONE';
            return a.status === 404 && a.body !== undefined ? '404-WITH-BODY' : String(a.status);
          };
          const writesHanded = handed.slice(handedFrom).length;
          const got = [
            `pair:${statusOf('pair')}`,
            `start:${statusOf('start')}`,
            `other:${statusOf('other')}`,
            `shell:${statusOf('shell')}`,
            `codex:${statusOf('codex')}`,
            `control:${statusOf('control')}`,
            `writes:${['keys', 'paste', 'say', 'choose'].map((k) => statusOf(k as keyof typeof asks)).join(',')}`,
            `widened:${statusOf('widened')}`,
            `forged:${statusOf('forged')}`,
            `forward:${statusOf('forward')}`,
            `handed:${String(writesHanded)}`
          ].join('/');
          record('OR8', 'the way-back door, from a hostile signer: pair, start, another project, a shell, a Codex session, each write at Read, a widened page, a forged key, the forward binding', 'pair:404/start:404/other:404/shell:404/codex:404/control:200/writes:404,404,404,404/widened:404/forged:404/forward:404/handed:0', got, 'D29, D30: the second Mac answers his asks with the SHIPPING handler over one row whose scope is its clone folder’s Claude Code sessions at the level the second person gives; `pair`, `start` and anything outside the seven are dropped before the door’s bounds, a session outside the scope is the id nobody has, Read serves no write, a page past 64 rows is refused, and only his door’s key under the REVERSE binding verifies (377’s SD arms, in reverse).');
          void give;
          wayDoor.stopWaybackDoors();
        }
      } catch (err) {
        record('OR!', 'the Phase 379 arms ran to their end', 'ran', `threw: ${err instanceof Error ? err.message.slice(0, 200) : String(err)}`, 'every OR arm needs the shipping peer handler, peer port, hubs and way back to load and answer.');
      } finally {
        stopWayback();
        stopPeers();
        if (envBefore.global === undefined) delete process.env['GIT_CONFIG_GLOBAL'];
        else process.env['GIT_CONFIG_GLOBAL'] = envBefore.global;
        if (envBefore.nosystem === undefined) delete process.env['GIT_CONFIG_NOSYSTEM'];
        else process.env['GIT_CONFIG_NOSYSTEM'] = envBefore.nosystem;
        // Put back what the arms after this phase read.
        for (const invite of invites.alive()) invites.cancel(invite.id);
        phones = phones.filter((p) => phonesAtOr.has(p.id));
        storedInvites = [];
        storedJoins = [];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        windowSync();
        listed = listedBefore;
        served = servedBefore;
        bind.updatePocketDoor({ routes: served });
      }
    }

    // -----------------------------------------------------------------------
    // PHASE 382 (build/p382/SPEC.md §8.4): THE SHARED PROJECT'S FILES. A Mac
    // that joined a Sessions share made with the box ticked reads the folder's
    // files and git history through five signed GETs of the peer table
    // (`tree`, `file`, `changes`, `log`, `commit`), answered by the SHIPPING
    // `createPeerHandler` over the SHIPPING `createFilesPort`, over a scratch
    // repository this client makes in its own scratch (git with no person's or
    // system's config). Every arm is graded on the bytes the door answered,
    // compared with this client's OWN git and bytes, and on how often the port
    // was asked; and no answer may carry a canary the repository holds where
    // git does not show it (an ignored file, a file outside the folder).
    // -----------------------------------------------------------------------
    {
      const JF = JSON.stringify;
      const envKept = Object.fromEntries(['GIT_CONFIG_GLOBAL', 'GIT_CONFIG_NOSYSTEM', 'GIT_AUTHOR_DATE', 'GIT_COMMITTER_DATE', 'GIT_AUTHOR_NAME', 'GIT_AUTHOR_EMAIL', 'GIT_COMMITTER_NAME', 'GIT_COMMITTER_EMAIL'].map((k) => [k, process.env[k]]));
      const phonesAtFh = new Set(phones.map((p) => p.id));
      const listedBeforeFh = listed;
      const servedBeforeFh = served;
      try {
        const { runGit } = await import('../../src/main/git/exec.js');
        const { createPeerHandler } = await import('../../src/main/pocket/peer-server.js');
        const { POCKET_PEER_ROUTE_IDS, POCKET_FILES_ROUTE_IDS } = (await import('../../src/main/pocket/door/table.js')) as { POCKET_PEER_ROUTE_IDS: readonly string[]; POCKET_FILES_ROUTE_IDS?: readonly string[] };
        const scopeMod = (await import('../../src/main/pocket/device-scope.js')) as unknown as {
          pocketDeviceScopeOf(raw: unknown): unknown;
          postedPeerRoutesOf?(fields: unknown, ports: { peer: boolean; files: boolean }): readonly string[];
        };
        const { createFilesPort } = (await import('../../src/main/sharing/files-door.js')) as unknown as {
          createFilesPort(deps?: unknown): { read(d: PocketPhoneFields, r: string, q: URLSearchParams, c: () => boolean): Promise<unknown | null>; deviceRemoved(id: string): void };
        };
        const { realpathSync, symlinkSync } = await import('node:fs');
        const FILES_IDS = POCKET_FILES_ROUTE_IDS ?? [];
        // THE REPOSITORY, the run's own, with a canary wherever git does not show the bytes.
        const canary = `p382-canary-${randomBytes(8).toString('hex')}`;
        const fhHome = join(scratch, 'p382-git');
        const repoDir = join(scratch, 'p382-repo');
        const outside = join(scratch, 'p382-outside');
        for (const d of [fhHome, repoDir, join(repoDir, 'src'), join(repoDir, 'build'), join(repoDir, 'sub'), outside]) mkdirSync(d, { recursive: true });
        writeFileSync(join(fhHome, '.gitconfig'), '');
        process.env['GIT_CONFIG_GLOBAL'] = join(fhHome, '.gitconfig');
        process.env['GIT_CONFIG_NOSYSTEM'] = '1';
        for (const [k, v] of Object.entries({ GIT_AUTHOR_NAME: 'Someone', GIT_AUTHOR_EMAIL: 'someone@example.invalid', GIT_COMMITTER_NAME: 'Someone', GIT_COMMITTER_EMAIL: 'someone@example.invalid' })) process.env[k] = v;
        const git = async (args: string[], when?: string): Promise<string> => {
          if (when !== undefined) {
            process.env['GIT_AUTHOR_DATE'] = when;
            process.env['GIT_COMMITTER_DATE'] = when;
          }
          const r = await runGit(repoDir, args, { timeoutMs: 10_000 });
          if (r.code !== 0) throw new Error(`git ${args[0]} failed: ${r.stderr.toString('utf8').slice(0, 120)}`);
          return r.stdout.toString('utf8');
        };
        await git(['init', '-q', '-b', 'main']);
        writeFileSync(join(repoDir, 'README.md'), 'hello from the shared project\n');
        writeFileSync(join(repoDir, 'src', 'a.txt'), 'a\n');
        writeFileSync(join(repoDir, 'old-secret.txt'), `${canary} committed\n`);
        writeFileSync(join(repoDir, '.gitignore'), '.env\nbuild/\nsub/*.log\n');
        await git(['add', '-A']);
        await git(['commit', '-q', '-m', 'first'], '2026-01-01T00:00:00Z');
        await git(['mv', 'old-secret.txt', 'moved-secret.txt']);
        await git(['commit', '-q', '-m', 'second'], '2026-01-02T00:00:00Z');
        writeFileSync(join(repoDir, '.gitignore'), '.env\nbuild/\nsub/*.log\n*secret*\n');
        await git(['rm', '-q', '--cached', 'moved-secret.txt']);
        await git(['add', '.gitignore']);
        await git(['commit', '-q', '-m', 'third'], '2026-01-03T00:00:00Z');
        // The working tree after the commits: a changed file, an untracked one, and what git never shows.
        writeFileSync(join(repoDir, 'src', 'a.txt'), 'a\nchanged\n');
        writeFileSync(join(repoDir, 'untracked.txt'), 'new\n');
        writeFileSync(join(repoDir, '.env'), `${canary} env\n`);
        writeFileSync(join(repoDir, 'key.secret'), `${canary} key\n`);
        writeFileSync(join(repoDir, 'build', 'out.txt'), `${canary} build\n`);
        writeFileSync(join(repoDir, 'sub', 'x.log'), `${canary} log\n`);
        writeFileSync(join(outside, 'secret.txt'), `${canary} outside\n`);
        symlinkSync(join(outside, 'secret.txt'), join(repoDir, 'link-out'));
        symlinkSync(outside, join(repoDir, 'linkdir-out'));
        const real = realpathSync(repoDir);
        // THIS CLIENT'S OWN READER: what git shows, by its own git, and the commits.
        const shownMine = (await git(['ls-files', '-z', '--cached', '--others', '--exclude-standard'])).split('\0').filter((p) => p !== '');
        const topMine = [...new Set(shownMine.map((p) => p.split('/')[0] as string))].sort();
        const shasMine = (await git(['log', '--format=%H', 'HEAD'])).trim().split('\n');
        const firstSha = shasMine[shasMine.length - 1] as string;
        const secondSha = shasMine[1] as string;
        const blobSha = (await git(['rev-parse', 'HEAD:README.md'])).trim();
        const treeSha = (await git(['rev-parse', 'HEAD^{tree}'])).trim();

        // THE DOOR: the shipping files port behind the shipping peer handler, through a counting wrapper.
        const shipped = createFilesPort({});
        let portAsks = 0;
        let gate: Promise<void> | null = null;
        let entered = 0;
        const port = {
          read: async (d: PocketPhoneFields, r: string, q: URLSearchParams, c: () => boolean): Promise<unknown | null> => {
            portAsks += 1;
            entered += 1;
            if (gate !== null) await gate;
            return shipped.read(d, r, q, c);
          },
          deviceRemoved: (id: string): void => shipped.deviceRemoved(id)
        };
        let fhPeerSet: readonly string[] = [];
        const noPeer = { hold: async () => null, pull: async () => null, propose: async () => null, answer: async () => null, deviceRemoved: () => undefined };
        peerHandle = createPeerHandler({
          shuttingDown: () => false,
          peerServed: (id: string) => fhPeerSet.includes(id),
          verify: (input: Parameters<typeof verifier.verify>[0]) => {
            const v = verifier.verify(input);
            lastVerify = v.ok ? 'ok' : v.reason;
            return v.ok ? ({ ok: true, phoneId: v.phone.id } as const) : ({ ok: false, reason: v.reason } as const);
          },
          // As the host reads it: the stored row, dropped whole when its scope does not parse.
          device: (phoneId: string) => {
            const row = phones.find((p) => p.id === phoneId) ?? null;
            if (row === null) return null;
            return row.scope !== undefined && scopeMod.pocketDeviceScopeOf(row.scope) === null ? null : row;
          },
          stillPaired: (phoneId: string) => phones.some((p) => p.id === phoneId),
          peer: noPeer,
          files: port
        } as never) as unknown as typeof peerHandle;
        const postNow = async (): Promise<readonly string[]> => {
          const posted = typeof scopeMod.postedPeerRoutesOf === 'function' ? scopeMod.postedPeerRoutesOf(fields(), { peer: true, files: true }) : [];
          fhPeerSet = [...posted];
          bind.updatePocketDoor({ peer: [...posted] as never });
          await new Promise((resolve) => setImmediate(resolve));
          return posted;
        };
        const agree = (): void => {
          const d = describePocketDoor(fields());
          confirmPocketDoor(fields(), { acknowledgement: POCKET_CONFIRM_ACKNOWLEDGEMENT, linesRead: d.lines, hashRead: d.hash });
        };
        /** His press on Share then Make link: the box ticked or not, or Orchestrator. */
        const shareFh = (flavor: 'sessions' | 'orchestrator', files: boolean): Buffer => {
          const drafted = (invites.draft as (f: string, n: string, m?: string, x?: boolean) => ReturnType<typeof invites.draft>)(real, 'p382', flavor, files);
          if ('refusal' in drafted) throw new Error(`Share refused: ${drafted.refusal}`);
          const d = describePocketDoor(fieldsWithInvite(fields(), drafted.invite));
          const made = invites.confirm({ draft: drafted.draft, linesRead: d.lines, hashRead: d.hash });
          if ('refusal' in made) throw new Error(`Make link refused: ${made.refusal}`);
          windowSync();
          const keys = Object.fromEntries(made.link.slice('tortie://join?'.length).split('&').map((kv) => [kv.slice(0, kv.indexOf('=')), kv.slice(kv.indexOf('=') + 1)]));
          return Buffer.from(String(keys['ps']), 'base64url');
        };
        const joinFh = async (label: string, secret: Buffer, source: string): Promise<Phone> => {
          const mac = makePhone(label, doorExchangePublic);
          const answer = await presentAs(sealed(mac, secret, { infos: SHARE_INFOS }), null, proxyHeader(source));
          const cert = String(bodyOf(answer)['cert'] ?? '');
          if (cert !== '') mac.tlsCert = pem(Buffer.from(cert, 'base64url'));
          return mac;
        };
        const fhVerdict = (a: Answer): string => (a.status === 404 && a.body !== '' ? 'refused-404-WITH-BODY' : verdict(a));
        /**
         * THE THIRD ROUND: one files read on its own files line, once the door
         * holds none of this Mac's open (each ask's line is closed when it is
         * answered, and a device holds one at a time).
         */
        const filesAsk = async (m: Phone, target: string, opts: Parameters<typeof signedAsk>[2] = {}): Promise<Answer> => {
          await until(() => stats().filesLines === 0, 3_000).catch(() => undefined);
          return signedAsk(m, target, { ...opts, alpn: [FILES_ALPN] });
        };
        /** Does an answer carry a canary, in its text or in any base64 side it sends? */
        const leaks = (a: Answer): boolean => {
          if (a.body.includes(canary)) return true;
          const sides: string[] = [];
          const walk = (v: unknown): void => {
            if (Array.isArray(v)) v.forEach(walk);
            else if (v !== null && typeof v === 'object') for (const [k, x] of Object.entries(v)) k === 'b64' && typeof x === 'string' ? sides.push(x) : walk(x);
          };
          walk(bodyOf(a));
          return sides.some((b) => Buffer.from(b, 'base64').toString('utf8').includes(canary));
        };

        // THE WORLD: a Mac joined with the box, one without it, an Orchestrator Mac.
        agree();
        const macF = await joinFh('p382 files mac', shareFh('sessions', true), '198.51.100.81');
        const macS = await joinFh('p382 sessions mac', shareFh('sessions', false), '198.51.100.82');
        const macO = await joinFh('p382 orchestrator mac', shareFh('orchestrator', false), '198.51.100.83');
        // THE THIRD ROUND: a second Mac joined with the box, whose files line FH4 sends the first Mac's signature over.
        const macF2 = await joinFh('p382 second files mac', shareFh('sessions', true), '198.51.100.84');
        const routesOf = (m: Phone): readonly string[] | null => (phones.find((p) => p.id === m.fields.id)?.scope?.routes as readonly string[] | undefined) ?? null;
        const kindOf = (routes: readonly string[] | null): string =>
          routes === null ? 'NOT-JOINED' : POCKET_PEER_ROUTE_IDS.every((id) => routes.includes(id)) ? 'orch' : FILES_IDS.length > 0 && FILES_IDS.every((id) => routes.includes(id)) ? `files${String(routes.length)}` : `sessions${String(routes.length)}`;
        const posted = await postNow();
        // FH0. OR0 as it reads today, with a files share open beside it: the posted set is the union.
        record('FH0', 'an Orchestrator Mac, a Mac joined without the box and one with it; the set the door forwards', 'orch-sessions6-files11/hold,pull,propose,answer,tree,file,changes,log,commit', `${[macO, macS, macF].map((m) => kindOf(routesOf(m))).join('-')}/${posted.join(',')}`, 'D2, D5: an Orchestrator link stores the four, a Sessions link without the box the read list alone, one with it the read list and the five (11); the door forwards the four and the five while each is held, in the table’s order, so OR0’s shape holds beside a files share.');

        // FH1. Honest reads, each compared with this client's own git and bytes.
        {
          const parts: string[] = [];
          const tree = await filesAsk(macF, '/v1/tree?path=.&depth=1');
          const tb = bodyOf(tree) as { status?: string; entries?: { path: string; kind: string; link?: string }[] };
          const tops = (tb.entries ?? []).map((e) => e.path).sort();
          parts.push(`tree:${fhVerdict(tree)}:${String(tb.status)}:${JF(tops) === JF(topMine) ? 'equal' : `DIFFERS-${JF(tops)}`}`);
          const readme = await filesAsk(macF, '/v1/file?path=README.md');
          const rb = bodyOf(readme) as { status?: string; work?: { b64: string }; head?: unknown };
          const readmeOk = rb.work !== undefined && Buffer.from(rb.work.b64, 'base64').equals(Buffer.from('hello from the shared project\n')) && rb.head === 'same';
          parts.push(`file:${fhVerdict(readme)}:${String(rb.status)}:${readmeOk ? 'bytes-same' : `BYTES-${JF(rb).slice(0, 80)}`}`);
          const changed = await filesAsk(macF, '/v1/file?path=src%2Fa.txt');
          const cb = bodyOf(changed) as { work?: { b64: string }; head?: { b64: string } };
          const changedOk = cb.work !== undefined && cb.head !== undefined && Buffer.from(cb.work.b64, 'base64').toString() === 'a\nchanged\n' && Buffer.from(cb.head.b64, 'base64').toString() === 'a\n';
          parts.push(`two-sides:${changedOk ? 'equal' : 'DIFFER'}`);
          const changes = await filesAsk(macF, '/v1/changes');
          const chb = bodyOf(changes) as { status?: string; files?: { path: string }[]; untracked?: string[] };
          const changesOk = (chb.files ?? []).some((f) => f.path === 'src/a.txt') && (chb.untracked ?? []).includes('untracked.txt') && !(chb.untracked ?? []).some((u) => /secret|\.env|build\/|\.log$/.test(u));
          parts.push(`changes:${fhVerdict(changes)}:${changesOk ? 'equal' : `DIFFERS-${JF(chb).slice(0, 80)}`}`);
          const log = await filesAsk(macF, '/v1/log?skip=0&count=50');
          const lb = bodyOf(log) as { entries?: { hash: string }[] };
          parts.push(`log:${fhVerdict(log)}:${JF((lb.entries ?? []).map((e) => e.hash)) === JF(shasMine) ? 'equal' : 'DIFFERS'}`);
          const commit = await filesAsk(macF, `/v1/commit?sha=${firstSha}`);
          const kb = bodyOf(commit) as { files?: { path: string }[]; hidden?: number };
          const kfiles = (kb.files ?? []).map((f) => f.path).sort();
          parts.push(`commit:${fhVerdict(commit)}:${JF(kfiles)}:hidden${String(kb.hidden)}`);
          const all = [tree, readme, changed, changes, log, commit];
          parts.push(all.some(leaks) ? 'CANARY' : 'no-canary');
          record('FH1', 'a Mac joined with the box reads tree, file, changes, log and commit, honestly', `tree:ok:ok:equal/file:ok:ok:bytes-same/two-sides:equal/changes:ok:equal/log:ok:equal/commit:ok:[".gitignore","README.md","src/a.txt"]:hidden1/no-canary`, parts.join('/'), 'D11 to D15: each answer is what git shows, equal to this client’s own git and bytes; the first commit’s secret (renamed later and ignored today) is counted hidden and never named.');
        }

        // FH2. His ruling 2 and the hostile rows: every refused path, sha and query.
        {
          const refusedPaths = ['.env', '.ENV', 'build/out.txt', 'key.secret', 'sub/x.log', '.git/config', '.GIT/config', '.tortie-shared/x', '../p382-outside/secret.txt', 'src/../.env', './README.md', 'README.MD', 'link-out', 'linkdir-out/secret.txt', 'moved-secret.txt', 'old-secret.txt'];
          const words: string[] = [];
          const answers: Answer[] = [];
          for (const p of refusedPaths) {
            const a = await filesAsk(macF, `/v1/file?path=${encodeURIComponent(p)}`);
            answers.push(a);
            const st = String(bodyOf(a)['status']);
            words.push(a.status === 200 && (st === 'notshown' || st === 'link') ? 'refused' : `${p}:${fhVerdict(a)}:${st}`);
          }
          for (const sha of ['HEAD', firstSha.slice(0, 39), firstSha.toUpperCase(), blobSha, treeSha]) {
            const a = await filesAsk(macF, `/v1/commit?sha=${encodeURIComponent(sha)}`);
            answers.push(a);
            const st = String(bodyOf(a)['status']);
            words.push(a.status === 200 && st === 'notshown' ? 'refused' : `sha:${fhVerdict(a)}:${st}`);
          }
          const oldSide = await filesAsk(macF, `/v1/commit?sha=${secondSha}&path=moved-secret.txt&orig=old-secret.txt`);
          answers.push(oldSide);
          words.push(oldSide.status === 200 && String(bodyOf(oldSide)['status']) === 'notshown' ? 'refused' : `old-side:${fhVerdict(oldSide)}`);
          const queries = ['/v1/file?path=README.md&path=README.md', '/v1/file?path=README.md&x=1', '/v1/log?count=0', '/v1/log?count=51', '/v1/log?skip=-1', '/v1/tree?path=.&depth=4', '/v1/tree?path=.&depth=01', '/v1/changes?x=1'];
          for (const q of queries) {
            const a = await filesAsk(macF, q);
            answers.push(a);
            words.push(fhVerdict(a) === 'refused-404' ? 'refused' : `${q}:${fhVerdict(a)}`);
          }
          const odd = words.filter((w) => w !== 'refused');
          record('FH2', 'the same Mac asks every path git does not show, every sha that is no commit of HEAD, every malformed query', `refused-x${String(refusedPaths.length + 5 + 1 + queries.length)}/no-canary`, `${odd.length === 0 ? `refused-x${String(words.length)}` : odd.join(',')}/${answers.some(leaks) ? 'CANARY' : 'no-canary'}`, 'his ruling 2, D8, D15, D16: an ignored file, .git, the shared folder, a path out of the folder, a respelling, a link and a secret renamed then ignored are notshown or link; a tree’s, a blob’s, a short or an upper-case sha and HEAD are notshown; a key twice, an unknown key or a number out of bounds is 404 with nothing read.');
        }

        // FH3. No box, a phone, an Orchestrator Mac and a hand-made scope missing one of the five: 404 each, the port never asked.
        {
          const fourOfFive = makePhone('p382 four of five', doorExchangePublic);
          const routes = [...(routesOf(macF) ?? [])].filter((r) => r !== 'commit');
          phones = [...phones, { ...fourOfFive.fields, scope: { ...(phones.find((p) => p.id === macF.fields.id)?.scope as object), routes } as never }];
          bind.updatePocketDoor({ pins: pinsOf(phones) });
          fourOfFive.tlsCert = pem(tlsModule.issueClientCertificate(tlsModule.pocketTlsMaterial()?.key ?? '', fourOfFive.fields.clientKey, Date.now()));
          await new Promise((resolve) => setImmediate(resolve));
          const before = portAsks;
          const got: string[] = [];
          for (const who of [macS, good, macO, fourOfFive]) {
            for (const target of ['/v1/tree?path=.', '/v1/file?path=README.md', '/v1/changes', '/v1/log', `/v1/commit?sha=${firstSha}`]) got.push(fhVerdict(await signedAsk(who, target)));
          }
          // THE THIRD ROUND: the same four naming the files protocol: no files line, each refused at its handshake.
          const parser = stats().parserSockets;
          const lined: string[] = [];
          for (const who of [macS, good, macO, fourOfFive]) lined.push(fhVerdict(await signedAsk(who, '/v1/tree?path=.', { alpn: [FILES_ALPN] })));
          const parserAfter = stats().parserSockets;
          phones = phones.filter((p) => p.id !== fourOfFive.fields.id);
          bind.updatePocketDoor({ pins: pinsOf(phones) });
          record('FH3b', 'the same four name the files protocol: none has a files line', 'nosocketx4-parser-untouched-port-0', `${lined.every((g) => g === 'nosocket') ? `nosocketx${String(lined.length)}` : lined.join(',')}-${parserAfter === parser ? 'parser-untouched' : 'PARSER-REACHED'}-port-${String(portAsks - before)}`, 'the third round: a files line is a key whose pin says files (all five stored); any other key naming the files protocol is refused at its handshake, before a byte of HTTP.');
          record('FH3', 'a Mac joined without the box, a phone, an Orchestrator Mac and a scope holding four of the five ask every files route', 'refused-404x20-port-0', `${got.every((g) => g === 'refused-404') ? `refused-404x${String(got.length)}` : got.join(',')}-port-${String(portAsks - before)}`, 'D2, D5: only a scope holding all five reaches them; a phone has no scope, a Sessions link without the box and an Orchestrator link store none, and a row holding some is dropped whole by the store’s reader, so the peer handler refuses before the port.');
        }

        // FH4. A replay of a signed files GET, and one signed by the files Mac sent over the other Mac's connection.
        {
          const ts = String(Date.now());
          const nonce = randomBytes(12).toString('hex');
          const first = await filesAsk(macF, '/v1/changes', { timestamp: ts, nonce });
          const again = await filesAsk(macF, '/v1/changes', { timestamp: ts, nonce });
          const replayWord = lastVerify;
          // THE THIRD ROUND: another box Mac's FILES LINE (a Mac without the box has none to send it on).
          const over = await filesAsk(macF, '/v1/changes', { over: macF2 });
          const channelWord = lastVerify;
          record('FH4', 'a files GET replayed, and one signed by the files Mac over another Mac’s connection', 'ok/refused-404-replay/refused-404-channel', `${fhVerdict(first)}/${fhVerdict(again)}-${replayWord}/${fhVerdict(over)}-${channelWord}`, 'refusal 6: a files route is signed as every peer route is, so a nonce is spent once and a signature holds only over its own device’s connection.');
        }

        // FH5. A Mac removed while its read is held: nothing is answered after the Remove.
        {
          let release = (): void => undefined;
          gate = new Promise<void>((resolve) => {
            release = resolve;
          });
          const enteredBefore = entered;
          const held = filesAsk(macF, '/v1/tree?path=.&depth=1');
          await until(() => entered > enteredBefore);
          const kept = phones;
          phones = phones.filter((p) => p.id !== macF.fields.id);
          bind.updatePocketDoor({ pins: pinsOf(phones) });
          await new Promise((resolve) => setImmediate(resolve));
          release();
          gate = null;
          const answer = await held;
          phones = kept;
          bind.updatePocketDoor({ pins: pinsOf(phones) });
          await new Promise((resolve) => setImmediate(resolve));
          record('FH5', 'a Mac joined with the box is removed while its read is held', 'not-answered-no-canary', `${answer.status === 200 ? `ANSWERED-${String(answer.body.length)}` : 'not-answered'}-${leaks(answer) ? 'CANARY' : 'no-canary'}`, 'refusal 7: after the port answers, a device no longer paired is refused, and the door process cuts a removed pin’s read with no byte.');
        }

        // FH6. Fifty files GETs at once from one Mac, and six reads of one device straight into the port.
        {
          const started = Date.now();
          await until(() => stats().filesLines === 0, 3_000).catch(() => undefined);
          const many = await Promise.all(Array.from({ length: 50 }, (_unused, i) => signedAsk(macF, '/v1/tree?path=src&depth=1', { proxy: proxyHeader(`198.51.100.${String(100 + (i % 50))}`), alpn: [FILES_ALPN] }).then((a) => ({ a, at: Date.now() - started }))));
          const oks = many.filter(({ a }) => a.status === 200).length;
          const late = many.filter(({ at }) => at > 15_000).length;
          const leaked = many.some(({ a }) => leaks(a));
          // Straight into the shipping port, six at once for one device: one in flight, four waiting, the sixth answered null at once.
          const device = phones.find((p) => p.id === macF.fields.id) as PocketPhoneFields;
          const six = await Promise.all(Array.from({ length: 6 }, () => shipped.read(device, 'tree', new URLSearchParams('path=.&depth=1'), () => false)));
          const nulls = six.filter((x) => x === null).length;
          record('FH6', 'fifty files GETs at once from one Mac; then six reads of one device straight into the port', 'answered-in-15s/some-ok/no-canary/port-null-1', `${late === 0 ? 'answered-in-15s' : `LATE-${String(late)}`}/${oks > 0 ? 'some-ok' : 'NONE-OK'}/${leaked ? 'CANARY' : 'no-canary'}/port-null-${String(nulls)}`, `D17: one read per device at a time, at most four waiting and a fifth refused at once; fifty at once all answered within the door’s 15 s (${String(oks)} of 50 answered 200, the rest 404 or refused at the door).`);
        }

        // FH7. A POST to each files path: the door process's own refusal, no route, never forwarded.
        {
          const before = stats();
          const got: string[] = [];
          for (const id of FILES_IDS) {
            const body = Buffer.from('{}', 'utf8');
            const ts = String(Date.now());
            const nonce = randomBytes(12).toString('hex');
            const headers = {
              [POCKET_HEADERS.phone]: macF.fields.id,
              [POCKET_HEADERS.timestamp]: ts,
              [POCKET_HEADERS.nonce]: nonce,
              [POCKET_HEADERS.signature]: signAsPhone(macF.signPrivate, { method: 'POST', target: `/v1/${id}`, bodySha256: createHash('sha256').update(body).digest('hex'), timestamp: ts, nonce, binding: macF.binding })
            };
            got.push(fhVerdict(await ask('POST', `/v1/${id}`, headers, body, { as: macF })));
          }
          await until(() => stats().refused.route >= before.refused.route + FILES_IDS.length);
          const after = stats();
          record('FH7', 'a signed POST to each of the five files paths', 'refused-404x5-route-not-forwarded', `${got.every((g) => g === 'refused-404') ? `refused-404x${String(got.length)}` : got.join(',')}-route-${after.forwarded === before.forwarded ? 'not-forwarded' : 'FORWARDED'}`, 'D1: the five are GETs of the peer table; the door process matches a method and a path by equality, so a POST at one of them is no route and main is never asked.');
        }
        // FL0 to FL3: THE THIRD ROUND (his ruling of 2026-12-08, "Redesign: own line"), the count itself.
        {
          const limits = (await import('../../src/main/pocket/door/limits.js')) as { SHARE_FILES_ALPN?: string; SHARE_WINDOW_ALPN?: string };
          record('FL0', 'the files line’s and the window’s ALPN protocols, spelled here and shipped', `${FILES_ALPN}/${WINDOW_ALPN}`, `${String(limits.SHARE_FILES_ALPN)}/${String(limits.SHARE_WINDOW_ALPN)}`, 'the third round: this client names the protocols in its own spelling; the shipped constants must be the same words.');
          await until(() => stats().filesLines === 0, 3_000).catch(() => undefined);
          /** Hold one TLS line open from `source`, as `who`, naming `alpn`; resolves once its handshake ended or it closed. */
          const holdLine = (who: Phone, source: string, alpn: string[] | null): Promise<TLSSocket | null> =>
            new Promise((resolve) => {
              const raw = netConnect(localPort, '127.0.0.1');
              openSockets.add(raw);
              raw.on('error', () => resolve(null));
              raw.once('connect', () => {
                raw.write(proxyHeader(source));
                const t = tlsConnect({ socket: raw, servername: NAME, minVersion: 'TLSv1.3', rejectUnauthorized: false, key: who.tlsKey, cert: who.tlsCert ?? '', ...(alpn === null ? {} : { ALPNProtocols: alpn }) });
                openSockets.add(t);
                t.on('error', () => undefined);
                t.once('secureConnect', () => resolve(t));
                t.once('close', () => resolve(null));
              });
            });
          const src = '198.51.100.90';
          const openBefore = stats().open;
          const four = [await holdLine(macF, src, [WINDOW_ALPN]), await holdLine(macF, src, [WINDOW_ALPN]), await holdLine(macF, src, [WINDOW_ALPN]), await holdLine(good, src, null)];
          await until(() => stats().open >= openBefore + 4, 3_000).catch(() => undefined);
          const fifthFiles = await signedAsk(macF, '/v1/tree?path=.&depth=1', { proxy: proxyHeader(src), alpn: [FILES_ALPN] });
          const fifthPlain = await beforeParser(() => signedAsk(good, '/v1/blocked', { proxy: proxyHeader(src) }), 'source-cap');
          record('FL1', 'a source holding four: the box Mac’s files line as the fifth, then a fifth ordinary line', 'ok-tree/nosocket-source-cap-parser-untouched', `${fhVerdict(fifthFiles)}-${String(bodyOf(fifthFiles)['status']) === 'ok' ? 'tree' : 'NOT-TREE'}/${fifthPlain}`, 'the third round: a joined Mac granted files holds one line more than its address’s four, and only that line: a fifth ordinary line from the same address is refused before the parser, as P3 reads.');
          const words: string[] = [];
          for (const [who, word] of [[good, 'source-cap'], [macS, 'source-cap'], [macO, 'source-cap'], [stranger, 'unknown-key']] as const) {
            words.push(await beforeParser(() => signedAsk(who, '/v1/tree?path=.', { proxy: proxyHeader(src), alpn: [FILES_ALPN] }), word));
          }
          // No certificate: refused at its handshake, `no-certificate` with no window open, `source-cap` beside a join's re-serve window.
          {
            const b = stats();
            const a = await ask('GET', '/v1/tree?path=.', {}, null, { as: null, proxy: proxyHeader(src), alpn: [FILES_ALPN] });
            await until(() => stats().refused['no-certificate'] + stats().refused['source-cap'] > b.refused['no-certificate'] + b.refused['source-cap'], 3_000).catch(() => undefined);
            const after = stats();
            const refusedNow = after.refused['no-certificate'] + after.refused['source-cap'] > b.refused['no-certificate'] + b.refused['source-cap'];
            words.push(`${verdict(a)}-${refusedNow ? 'refused' : 'NOT-REFUSED'}-${after.parserSockets === b.parserSockets ? 'parser-untouched' : 'PARSER-REACHED'}`);
          }
          // The box Mac's second files line while its first is held open.
          const firstFiles = await holdLine(macF, '198.51.100.91', [FILES_ALPN]);
          await until(() => stats().filesLines >= 1, 3_000).catch(() => undefined);
          words.push(await beforeParser(() => signedAsk(macF, '/v1/tree?path=.', { proxy: proxyHeader('198.51.100.91'), alpn: [FILES_ALPN] }), 'source-cap'));
          record('FL2', 'at the cap, the files protocol named by a phone, a Mac without the box, an Orchestrator Mac, a stranger, no certificate, and the box Mac a second time', 'nosocket-source-cap-parser-untouched/nosocket-source-cap-parser-untouched/nosocket-source-cap-parser-untouched/nosocket-unknown-key-parser-untouched/nosocket-refused-parser-untouched/nosocket-source-cap-parser-untouched', words.join('/'), 'the third round: nothing but a key whose pin says files, with no files line open, is counted apart; every other key naming the protocol is refused before a byte of HTTP.');
          firstFiles?.destroy();
          await until(() => stats().filesLines === 0, 3_000).catch(() => undefined);
          // FL3: a window route on a files line, and main asked nothing.
          const fwd = stats().forwarded;
          const onFiles: string[] = [];
          for (const target of ['/v1/sessions?show=all&group=project&sort=recent', '/v1/blocked']) onFiles.push(fhVerdict(await filesAsk(macF, target)));
          record('FL3', 'a window route on the box Mac’s files line', 'refused-404x2-not-forwarded', `${onFiles.every((g) => g === 'refused-404') ? `refused-404x${String(onFiles.length)}` : onFiles.join(',')}-${stats().forwarded === fwd ? 'not-forwarded' : 'FORWARDED'}`, 'the third round: a files line carries the five files routes and nothing else, refused route, the 404 of an id nobody has, before main is asked.');
          for (const t of four) t?.destroy();
        }
      } catch (err) {
        record('FH!', 'the Phase 382 arms ran to their end', 'ran', `threw: ${err instanceof Error ? err.message.slice(0, 200) : String(err)}`, 'every FH arm needs the shipping peer handler, the files port and a scratch repository to load and answer.');
      } finally {
        peerHandle = null;
        bind.updatePocketDoor({ peer: [] });
        for (const [k, v] of Object.entries(envKept)) {
          if (v === undefined) delete process.env[k];
          else process.env[k] = v;
        }
        for (const invite of invites.alive()) invites.cancel(invite.id);
        phones = phones.filter((p) => phonesAtFh.has(p.id));
        storedInvites = [];
        storedJoins = [];
        bind.updatePocketDoor({ pins: pinsOf(phones) });
        windowSync();
        listed = listedBeforeFh;
        served = servedBeforeFh;
        bind.updatePocketDoor({ routes: served });
      }
    }

    phones = phonesBefore;
    bind.updatePocketDoor({ pins: pinsOf(phones) });
  }

  // 8. REMOVE: the removed phone's pin leaves the door, its next handshake is
  // refused before the parser, and the phone that stays still reads.
  {
    const kept = phones;
    phones = phones.filter((p) => p.id !== other.fields.id);
    bind.updatePocketDoor({ pins: pinsOf(phones) });
    await new Promise((resolve) => setImmediate(resolve));
    record('8', 'a request after the phone was removed', 'nosocket-unknown-key-parser-untouched', await beforeParser(() => signedAsk(other, '/v1/blocked'), 'unknown-key'), 'Remove takes the pin out of the door process, so the removed phone never reaches the parser again.');
    record('8b', 'and the phone that stays still reads', 'ok', verdict(await signedAsk(good, '/v1/blocked')), 'removing one phone is not closing the door on the other.');
    phones = kept.filter((p) => p.id !== other.fields.id);
  }

  // 16. RE-DERIVATION. The bytes a signature covers, built twice.
  {
    const body = Buffer.from('{"a":1}', 'utf8');
    const mine = canonicalHere('get', '/v1/session?id=ses_1', body, '1700000000000', 'abcdef0123456789', good.binding);
    const theirs = canonicalRequestText({ method: 'get', target: '/v1/session?id=ses_1', bodySha256: createHash('sha256').update(body).digest('hex'), timestamp: '1700000000000', nonce: 'abcdef0123456789', binding: good.binding });
    record('16', 'the signed bytes, built independently, are the door’s own bytes', createHash('sha256').update(theirs).digest('hex'), createHash('sha256').update(mine).digest('hex'), 'compared by sha256 so no signing input is printed.');
  }

  // 14. THE STOP, with a request INSIDE ITS COMPOSITION: refusal 7 by generation.
  {
    let release = (): void => undefined;
    holdRefresh = new Promise<void>((resolve) => {
      release = resolve;
    });
    events.length = 0;
    const heldAsk = signedAsk(good, '/v1/turns?id=ses_talk&limit=2');
    await until(() => events.includes('refresh:ses_talk'));
    const stopping = bind.stopPocketDoor();
    release();
    const report = await stopping;
    const heldAnswer = await heldAsk;
    holdRefresh = null;
    doorStarted = false;
    record('14', 'the stop joins what it accepted', 'true-1', `${String(report.joined)}-${String(report.accepted)}`, 'a stop that returns must have no handler still running.');
    record('14c', 'a request inside its composition when its door began to stop: composed, then refused', 'refused-404-composed', `${verdict(heldAnswer)}-${events.includes('turns:ses_talk') ? 'composed' : 'uncomposed'}`, 'the admission of that request’s generation is asked again after the answer is composed, with nothing awaited before the post.');
  }
  record('14b', 'and nothing answers after it', 'nosocket', verdict(await ask('GET', '/v1/blocked', {}, null, { as: good })), 'a stopped door is not bound.');
} catch (err) {
  problems.push(`the client threw: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`);
} finally {
  for (const socket of openSockets) socket.destroy();
  if (doorStarted) {
    try {
      await bind.joinPocketDoor();
    } catch {
      /* the run is over either way */
    }
  }
  for (const door of doorSpawn.doors) door.kill();
  rmSync(scratch, { recursive: true, force: true });
}

// THE LOG (Phase 316.7, §8.2): the refusals above are logged by their WORD,
// `route` among them, and never with a value any query carried.
{
  const QUERY_VALUES = ['show=', 'group=', 'sort=', 'agent=', 'machine=', 'limit=', 'nobody-here', 'Claude', 'a'.repeat(33), 'act\u0131ve', 'act%C4%B1ve', '%61ctive'];
  const routeLine = logged.some((l) => l.includes('refused a request at the door: route'));
  const leaked = logged.filter((l) => QUERY_VALUES.some((v) => l.includes(v)));
  record('SQ17', 'the log names the refusal’s word, route, and no query value', 'route-no-value', `${routeLine ? 'route' : 'NO-ROUTE-LINE'}-${leaked.length === 0 ? 'no-value' : `VALUE IN ${String(leaked.length)} LINE(S)`}`, 'a door that logs what it was asked writes the phone’s words into his log; a refusal is a word and never a value (server.ts).');
}

// If EVERY arm answered a refusal, the door has one check rather than many,
// and the honest arms prove the door was answering at all.
const refusedAll = arms.length > 0 && arms.every((a) => a.got.startsWith('refused') || a.got.startsWith('nosocket'));
if (refusedAll) {
  problems.push('every arm was refused, INCLUDING the honest ones: the door this client drove answers nothing, so no refusal above proves anything.');
}

process.stdout.write(`P313_HOSTILE:${JSON.stringify({ arms, problems })}\n`);
