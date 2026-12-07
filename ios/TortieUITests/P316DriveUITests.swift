import Foundation
import XCTest

/// `probe:p316`'s hands and eyes in the Simulator (Phase 316.2, build/p316/SPEC.md
/// section 4 S2, "Proof"). It launches the DEBUG app with the Mac's pairing code,
/// walks the steps the probe names, and PRINTS what it reads: labels and frames
/// from the accessibility tree, never a photograph (conformance:ios rule i).
///
/// IT ASSERTS NOTHING. The probe is the judge: its own node reader reads the door
/// and computes what each screen must say (Method A), so the Swift never grades
/// the Swift. A step that cannot find its screen prints a dump named
/// `<step>-missing` and stops, so a hostile arm ends in a reading, not a hang.
///
/// THE LINE PROTOCOL is written in build/p316/probe-p316.mjs's header, and this
/// file is its writer. Every line is `P316|<run>|<one JSON object>` on stdout,
/// written unbuffered, and ALSO appended to `P316_LINES` when the probe names a
/// file, because whether xcodebuild relays a runner's output as it happens is not
/// something this repository has measured. Each object carries `seq`, so the
/// probe reads each line once whichever way it arrived.
///
/// It skips itself unless `P316_RUN` is set: it has nothing to do without the
/// door and the probe on the other side.
///
/// THE ALERT (Phase 316.5, build/p3165/SPEC.md section 7.4). Two more inputs:
/// `P316_PUSH_TOKEN`, hex handed to every launch as `-TortieDebugPushToken`
/// (a DEBUG build's alert address, which never comes from Apple), and
/// `P316_NOTIFICATIONS`, `allow` (the default) or `deny`, the answer given to
/// iOS's question if it asks. It asks only when the Mac the app is pairing
/// with says it can send (research 136 section 9), so the `pair` step waits up
/// to 10 seconds for the question and says whether it came. The alert steps
/// press Home, say `ready-for-alert` so the probe delivers the payload it
/// queued, find the banner in SpringBoard by its label (Notification Center
/// is tried when no banner shows) and tap it, and read where the app went.
/// Labels and frames only, never a photograph.
///
/// THE TABS, SETTINGS AND THE RENDERED ANSWER (Phase 316.6, build/p3166/SPEC.md
/// section 7.4). Pairing landed on the Needs input tab until Phase 348, so
/// `pair` ended at `screen-needs-input` and `list` selects the Sessions tab
/// first; since Phase 348 (build/p348/SPEC.md D1) a pairing that finishes
/// lands on that Mac's Sessions, `pair` prints the tab bar it landed on
/// (`tabs`, each button's selected trait), and `list` finds Sessions there. A tab's
/// button has no identifier (SwiftUI gives a `Tab` none), so it is found by
/// its label, the Copy word spelled again here. New steps read the tab bar
/// and its badge, the answer drawn as markdown (every `md-` element and every
/// link), a link's alert and where Open takes it, Settings, Unpair's question
/// and its press, and a relaunch with no forget seam. `first` and the session
/// dump compose an answer from its `md-` labels, because `turn-answer-<i>` and
/// `session-answer` are now containers whose own label is empty. Since his
/// ruling of 2026-10-02 (markdown off) every answer is ONE element,
/// `md-<scope>-0`, drawn as written, and no answer holds a link, so the probe
/// asks for no `link:` step; the steps stay for the later phase.
///
/// END, BEHIND FACE ID (Phase 317, build/p317/SPEC.md section 7.5). More
/// steps press End on one session and on several and say when iOS's owner
/// check is up (`end-auth-up`), so the probe can answer Face ID
/// from the host through build/simulator-run.mjs's `biometry`. iOS's first-use
/// Face ID alert is accepted here, through SpringBoard (its allowing button read
/// by label, waited for up to 5 seconds), and `end-auth-up` is printed only
/// once that alert is gone. Where a step must wait for the probe (the host has
/// enrolled, answered or unenrolled), it waits for a file the probe writes into
/// `P316_ACKS`, named in the line it printed. Nothing here answers Face ID
/// itself: there is no seam that skips the owner check. (The fix round took
/// Unpair's Mac half out of the phase, and its steps `unpair-mac`,
/// `unpair-mac-down` and `repair` with it.) With nothing enrolled iOS asks
/// for the device's passcode in place of Face ID or Touch ID, and a Simulator
/// takes any passcode (Phase 333.4, build/p3334/SPEC.md section 3 F4).
/// `end-passcode:<digits>` presses End as `end` does and types those digits
/// where iOS draws its passcode field, then reads the screen as `end` does.
///
/// THE REPLY (Phase 318, build/p318/SPEC.md section 7.7, the `reply` group).
/// Steps that press an option the Mac offers (`reply-press:<n>`, n the
/// option's place from 0), send one message (`reply-say:<b64url>`,
/// `reply-refused:<b64url>`, `reply-again`, `reply-edit:<b64url>`), read that
/// nothing is offered (`reply-none`), leave at once (`reply-home:say:<b64url>`,
/// `reply-home:press:<n>`), focus the box (`reply-focus`) and wait for the
/// Mac (`reply-wait:<tag>`). The words come base64url, because the step list
/// is split on commas. Before every press and every Send the step prints
/// `reply-offer` or `reply-send-ready` and waits for the probe's file
/// `reply-<seq>` in P316_ACKS, so the probe reads the agent's screen, types
/// at the Mac or holds the relay at THAT moment. Nothing here asks Face ID,
/// and every reading is a label or a frame.
///
/// THE SESSIONS TAB (Phase 316.7, build/p3167/SPEC.md section 9.4). The tab
/// is a lazy list now, so a row off screen is not in the tree: `open:` and
/// `select:` bring a row into view before they press it, and `sessions-dump`
/// walks the list from its top to its end and prints every `row-`, `group-`
/// and `list-` element it met, in the order it met them. New steps press the
/// Show control (`show:`), choose in the one menu (`menu:<section>:<label>`,
/// found by the Copy words the probe hands in), read the menu (`menu-read`),
/// clear the filters, open or close a project (`group:`), mark a reading the
/// probe brackets (`sessions-mark:`, which waits for the probe's file), read
/// the face the tab draws with and without a pull, time the first row, pull
/// while End these is done, and relaunch keeping the pairing with an
/// optional planted defaults value (`relaunch-choices:<key>=<value>`, a launch
/// argument in UserDefaults' own argument domain, so no DEBUG seam is added).
/// Nothing here sorts, filters or decides what is drawn; it reads.
///
/// THE SCREEN (Phase 337, build/p337/SPEC.md section 7.8, the `screen`
/// group). Steps open a session's Screen (`screen-open`), pinch and drag it
/// (`screen-zoom`), turn the device and come back (`screen-rotate`), type
/// (`screen-type:<b64url>`, the words base64url because the step list is
/// split on commas), press one key of the bar (`screen-key:<name>`) or ctrl
/// then a letter (`screen-ctrl:<letter>`), press a key twice inside a question
/// (`screen-question:<name>:<ms>`), select a row and Copy it
/// (`screen-select:<n>`), type then leave at once (`screen-home:<b64url>`),
/// wait with the Screen up (`screen-wait:<tag>`) and read End in the top bar
/// (`end-top`). Before every key and every press of the bar the step prints a
/// `…-ready` line and waits for the probe's file `screen-<seq>` in P316_ACKS,
/// so the probe reads the pane, holds the relay or reads the pasteboard at
/// THAT moment. Every reading is a label or a frame: each `screen-row-<n>`'s
/// label is the row's text. Nothing here asks Face ID, and `auth` in a line
/// says whether iOS's owner check was up, which must never be so for a key.
///
/// THE PHONE POLISHED (Phase 348, build/p348/SPEC.md section 8.2). The tab
/// roots take the iPhone's own navigation bar with its large title, so the
/// four title identifiers are gone and a title is read as the bar whose
/// identifier is its title (`app.navigationBars["Sessions"]`); the list's top
/// is the Show control, its first line. New steps read Sessions' bar
/// (`bar-read`), read it at rest and after one swipe (`bar-swipe`), and tap
/// it on a grid (`bar-grid`: on iOS 26 every 4 pt across its controls' row at
/// its top, middle and bottom, and on both runtimes a cross every 2 pt through
/// Select's, the filter's and the "+"'s centre, each tap graded by what it
/// opened: New session, Select's selection, the filter's menu, or a Show
/// segment, put back; on iOS 18.3 the app is relaunched every 8 taps, the fix
/// round). The "+" is the bar's trailing item, by his ruling of 2026-10-20
/// ("Top bar (Recommended)"), and `bar-swipe` also reads All, Active and
/// Ended's frames at rest while the Mac offers Start. Remove is read and
/// pressed where End was (`remove-read`,
/// `remove`, `remove-cancel`, `remove-home`; `to-catch-up` presses Catch Me
/// Up and STAYS there, so the End and the Remove after it are Catch Me Up's
/// top right's, never the Terminal's ⋯), and paste natively
/// (`paste-write:<b64url>`, written by THIS runner, another app, to the
/// device's pasteboard; `paste-menu`, `paste-menu-read`, `paste-cmdv`,
/// `paste-pinch`, `paste-trip`, `paste-ctrl`, `paste-read`,
/// `paste-select:<from>:<to>`), each paste watching SpringBoard and the app
/// for iOS's Allow Paste alert for 8 s. A pairing that lands on Sessions
/// looks for its first row at once, before anything else is read
/// (`sessions-first-row` times the hostile cap arm from the landing). Nothing here logs per
/// event: a long drive on iOS 18.3 can end the app inside XCTAutomationSupport
/// (build/p348/SPEC.md section 0 rule 14).
///
/// A PROJECT THE MAC JOINED (Phase 381, build/p381/SPEC.md section 10.2). Six
/// steps read another Mac's sessions: `shared-list` walks Sessions as
/// `sessions-dump` does and prints the level's chips (`shared-chip-<owner>`)
/// beside every row and header, `shared-list:needs` reads Needs input's rows
/// and chips, `shared-open:<id>` opens a row as `open:` does and prints the
/// page's badge, chip and line, `shared-read-line` reads the Terminal's line
/// and whether a tap raised a keyboard, `shared-menu` reads the ⋯'s rows,
/// `shared-select:<id>+<id>` presses Select, taps each row, prints whether it
/// drew a circle or ticked, and reads End's confirmation and CANCELS it, and
/// `shared-keys:<b64url>` types the words with no Return after the probe's
/// file. Nothing here ends, renames or removes a session.
///
/// TERMINAL FIRST (Phase 337.1, build/p3371/SPEC.md section 7.8). A list row
/// now opens a running session on its Terminal at once, and an ended one on
/// Catch Me Up (the Conversation renamed). `open:` waits for the session's
/// route WHICHEVER face it draws and prints a `face` line saying which;
/// `screen-open` is a wait for the grid. Every earlier step that read the
/// session page's card, counts, last answer, message box or Conversation row
/// (`conversation`, `first`, `markdown`, `link:`, the `reply-` steps that send
/// a message or read the box, `idle:`, `end-read` and the alert taps' reads)
/// presses Catch Me Up first when the Terminal is the face (the icon until
/// Phase 337.3, its ⋯ menu's item since), through
/// ONE helper, `toCatchUp(for:)`, which does nothing when Catch Me Up already
/// is and prints its own `face` line; `reply-press:<n>` presses 318's
/// `session-choice-press-<n>` wherever it is drawn, which on a live session is
/// the Terminal's tray; End is pressed in the top bar of whichever face is up.
/// The new steps: `terminal-open:<id>` (a row tapped, the time to the first
/// row printed, the status line and the top bar read), `catch-up` (the icon,
/// Catch Me Up read, Back), `scroll-up:<n>` (n drags up, a reading after
/// each), `scroll-hold` (the finger lifted, readings until pages land),
/// `scroll-drag-hold` (a drag, then the hold as its finger lifts; the fix
/// round), `fling-up`, `to-live`, `scroll-key:<name>` (scrolled back, then a
/// key), `keyboard-glitch` (row 0 before, with and after the keyboard, a long
/// press along row 3 and Copy; section 14 M12), `tray-keyboard` (the keyboard
/// raised over the question's tray and put away; the fix round) and
/// `tray-press:<n>`. A reading is
/// every `screen-row-<n>` and `screen-history-<i>` with its label and frame,
/// never a photograph.
///
/// A STRANGER'S FIRST RUN (Phase 333.1, build/p3331/SPEC.md section 7.7). With
/// no code (`P316_PAYLOAD` empty) the launch leaves the payload seam out,
/// because an empty one reads as a code that is not Tortie's. The new steps:
/// `setup-read` (the resting pairing face dumped, with a `setup-inventory`
/// line: every label on the screen and each pairing, settings and failure
/// id with whether it is a button), `setup-scan` (Scan code pressed, whether
/// the camera's square was there before it, the screen after), `setup-settings`
/// (the Settings tab, About brought into view and dumped), `setup-failure:<tag>`
/// (the probe shuts or holds the door on `setup-failure-before` and writes
/// `setup-<tag>`; the list is asked again until it draws a failure that is
/// not the one before it) and `setup-code` (the pairing line after a code the
/// seam handed). THE UI DRIVE PRESSES NO LINK: Safari never opens and no
/// request leaves the Simulator; the presses are SiteLinkTests'.
///
/// THE TERMINAL FILLS THE PHONE (Phase 337.3, build/p3373/SPEC.md section
/// 7.3). The Terminal's top right is ONE ⋯ (`terminal-menu`), a native menu of
/// Catch Me Up then End session…, and sideways the Terminal draws the terminal
/// alone. So ONE helper, `openTerminalMenu(for:)`, opens the ⋯ and prints a
/// `terminal-menu` line (the ⋯'s frame, label and whether it can be pressed,
/// the navigation bar's frame, each item by identifier or, only when that is
/// absent, by its words with `via`, every row of the open menu, and the owner
/// check's glyph, the open menu's image named `faceid`, `touchid` or
/// `lock`); `closeTerminalMenu(for:)` puts it away with no press.
/// `toCatchUp(for:)` presses the menu's Catch Me Up; `end`, `end-cancel`,
/// `end-home`, `end-kill:` and `end-off:` press its End session… on the
/// Terminal (the dialog, iOS's first-use question, `end-confirming` and the
/// probe's answer exactly as before), and `end-bar` there reads the open menu
/// (`row` the ⋯'s frame, `enabled` the End item's, `glyphs` the menu's image,
/// `line` the Terminal's `session-end-line`); after `end`'s re-read the menu
/// is opened again so the probe reads whether End is still offered, never
/// from a closed menu. On Catch Me Up End is its top bar's, as before.
/// `end-top`, `terminal-open` (which also prints `first`, the Terminal read
/// from the very snapshot that first held a row) and `catch-up` print the ⋯
/// and its items in place of the icon and End; `screen-rotate` reads the
/// landscape chrome, turns UPRIGHT before Back (sideways there is no back
/// button), reads the upright chrome, presses Back, and on the list turns
/// sideways again to read the window. The new steps: `fill-hold:<s>` (a
/// reading every quarter second, the finger lifted), `stream-hold:<s>` (the
/// same after `stream-ready` and the probe's `screen-<seq>`, which starts the
/// stand-in's stream), `chrome` (the navigation bar, the ⋯, the status line,
/// the tray, the tab bar with its buttons and badge, the grid and the window
/// from ONE snapshot), `landscape` and `portrait` (the device turned, 3 s,
/// then `chrome` with SpringBoard's status bar as read and the Terminal),
/// `landscape-type:<b64url>` (sideways: the keyboard and the key bar read,
/// `landscape-type-ready`, the words typed, Return, the hide key),
/// `landscape-select:<n>` (sideways: a long press along live row n, Copy read
/// against the grid and pressed, `landscape-copied` for the pasteboard) and
/// `menu-sideways` (Catch Me Up through the menu, the device sideways, the
/// window read, upright again, Back). And, since the reverify of 2026-10-08,
/// `return-hold:<away>:<s>` (PF8: the stream started as `stream-hold` starts
/// it, Catch Me Up through the menu for `away` seconds while the session
/// prints, Back, then `fill-hold`'s readings with the return stamped).
///
/// SEE A SAMPLE (Phase 333.3, build/p3333/SPEC.md section 7.4, the `sample`
/// group). Four steps, appended: `sample-see` (Pairing dumped as
/// `sample-before`, See a sample pressed, the Sample bar waited for, then
/// `{"step":"sample-open"}` and a dump `sample-open` once the first tab has
/// read), `sample-see-settings` (the same from the Settings tab of a paired
/// phone, its row brought into view under Unpair first), `sample-leave`
/// (`{"step":"sample-leaving"}`, Leave sample pressed, a root page waited
/// for, then `{"step":"sample-left"}` saying where it landed, and a dump
/// `sample-left`) and `sample-inventory:<tag>` (every element on the screen
/// that has an identifier or a label, with its type and frame, as
/// `setup-inventory` reads). `sample-open` and `sample-leaving` each wait for
/// the probe's file `sample-<seq>` in P316_ACKS when one is named, so the
/// probe counts the relay's connections AT those moments: the leaving mark
/// comes BEFORE the press, because a paired phone reads its Mac again as soon
/// as it has left, and that read is not the sample's. Every dump taken while
/// the sample is open (and every `sessions-dump`) says whether `sample-label`
/// is in it (`sampleLabel`); `screen-type` inside the sample also reads the
/// Terminal between its words and its Return (`typedBeforeReturn`), because
/// the sample draws them on its own prompt and Return then clears it; and End's
/// glyph `lock.open` is read as `unasked`, the sample's End on an iPhone with
/// no passcode. Every other reading is an existing step. The drive asserts
/// nothing, and the sample's words are the probe's to read, from the
/// committed sample.json and Copy.swift.
///
/// SEVERAL MACS (Phase 345, build/p345/SPEC.md section 5.3, `probe:p345`). Six
/// steps, appended; every step above is unchanged. `pair-another:<b64url>`
/// ends the app and launches it again with the carried seams and the code
/// (base64url, because the step list is split on commas) and NO forget seam,
/// so a phone that keeps a Mac opens the Pair another Mac sheet over its lists
/// and reads the code there (D19): the sheet's fingerprint is printed as
/// `pair` prints it, iOS's alert question is answered as `pair` answers it,
/// and it waits for the sheet to close onto a list or for its Pair again; the
/// line `pair-another` says which, with the tab bar read, and a dump
/// `pair-another-end` follows. A sheet that stays (the cap, a key that does
/// not match) is then cancelled by its own Cancel, so the next step can reach
/// the bar. `pair-another-press` opens the sheet from Settings, dumps it and
/// presses its Cancel. `macs:<b64url label>` presses the Macs tab, found by
/// its label (the chosen Mac's drawn name; a tab has no identifier), and dumps
/// the Macs screen; with no such tab it prints `found: false` and a dump
/// `macs-absent`, and goes on, because no tab is a reading with one Mac kept.
/// `choose-mac:<i>` presses `macs-row-<i>` and waits for Needs input,
/// `macs-pull` pulls the Macs screen, and `unpair-one` answers Unpair's
/// question as `unpair` does and waits for the Needs input it lands on with a
/// Mac left. Every one of them prints the tab bar (`tabs`: the bar's buttons,
/// and the buttons along the bottom edge, because iOS 26's glass bar is not
/// always reported as a tab bar) and both badges (the Needs input tab's and
/// the Macs tab's), read and printed, never judged. `P345_KEEP_PAIRING=1`
/// makes the FIRST launch carry the seams and no forget seam and no code, so
/// a drive starts on the pairings the Keychain kept; unset, the first launch
/// is as it always was.
///
/// THE SMALL SCREENS (Phase 333.4.1, build/p33341/SPEC.md section 4.6,
/// `probe:p3334`). One input and two steps, appended; every step above is
/// unchanged. `P316_TEXT_SIZE`, when it names one of UIKit's own content size
/// categories (`UICTContentSizeCategory…`, letters only), is handed to every
/// launch as `-UIPreferredContentSizeCategoryName <value>`, so the K drive
/// reads the app at the largest text size with nothing on the device changed;
/// any other value prints `text-size-refused` once and is not used.
/// `keys-read` taps the grid, waits up to 5 s for the keyboard, passes iOS's
/// Slide to Type introduction, waits 1 s and prints ONE line: every key of
/// the key bar (`keyBarKeys()`), the bar's frame, the window, the orientation
/// and the text size it was launched with; then it presses the hide key.
/// `pan-sideways` double-taps the grid to the reading size, reads the
/// Terminal, makes ONE slow drag from 85 percent to 20 percent of the
/// window's width with 30 points of downward travel along the grid's middle
/// (above the key bar, if the double tap raised the keyboard), reads the
/// Terminal again, prints both, and double-taps back to the fitted size.
/// Each prints `<step>-missing` and stops when the grid is not there.
///
/// NEW SESSION (Phase 346, build/p346/SPEC.md section 6.2, `P316_ARMS=start`).
/// Seven steps, appended (the ruled round's `start-reach` is retired on
/// purpose by Phase 348, whose `bar-grid` measures the "+"'s press in the
/// iPhone's own bar); every step above is unchanged, and SPEC section
/// 4.16's identifiers are spelled again in `Seen`. `start-open` selects the
/// Sessions tab and waits for its list, reads the "+" (`start-open`: whether
/// it is drawn, its label, frame and state, beside the bar's other controls
/// `list-menu` and `list-select`, the bar and its large title, and the Show
/// control under the bar, Phase 348),
/// presses it when it can be pressed, and
/// reads the sheet: its marks, the agent's name, the danger line, the state
/// line and Create (`reading`), and the Project menu opened, every item's id,
/// label, state and whether it is the chosen one (`projects`), shut again by
/// pressing the chosen item; with no "+" it prints `found: false` and goes on.
/// `start-pick:<project id>` opens the menu and presses that project,
/// `start-agent:<id>` presses that agent's mark, `start-read` reads the sheet
/// again, and `start-close` presses Cancel. `start-create` prints
/// `start-ready` and waits for the probe's file `start-<seq>` in P316_ACKS (so
/// the probe holds or cuts the relay, closes a project or reads the Mac at
/// THAT moment), presses Create (or Try again), and prints `start-created`:
/// every label Create drew and every line the sheet drew until the sheet went
/// or a line stayed, whether iOS or End's own mark asked for an owner check at
/// any moment (`faceId`), and what is on top (the Terminal, its status line and
/// the navigation bar's words). `start-home` is the same press followed by
/// Home at once, 10 s away, back, and the sheet read (`start-home-read`). A
/// start step that finds no sheet prints `missing: true` and the drive goes
/// on, because a Mac with no "+" is a reading.
final class P316DriveUITests: XCTestCase {
    @MainActor
    func testDrive() throws {
        let env = ProcessInfo.processInfo.environment
        guard let run = env["P316_RUN"], !run.isEmpty else {
            throw XCTSkip("probe:p316 drives this test; on its own it has no door to read.")
        }
        continueAfterFailure = true
        Drive(run: run, env: env).go()
    }
}

// MARK: - The lines

/// One writer for the protocol. Nothing here holds a key or a signature: the
/// labels it prints are what the screen drew, and the probe keeps only their
/// digests in its report.
@MainActor
final class ProbeLines {
    let run: String
    let file: String?
    private var seq = 0

    init(run: String, file: String?) {
        self.run = run
        self.file = file
    }

    /// Writes one line and answers its `seq`, which a step names a file it
    /// waits for by (Phase 317).
    @discardableResult
    func emit(_ object: [String: Any]) -> Int {
        seq += 1
        var body = object
        body["seq"] = seq
        guard let json = try? JSONSerialization.data(withJSONObject: body, options: [.sortedKeys, .withoutEscapingSlashes]),
              let text = String(data: json, encoding: .utf8) else { return seq }
        let line = Data("P316|\(run)|\(text)\n".utf8)
        FileHandle.standardOutput.write(line)
        guard let file, !file.isEmpty else { return seq }
        if !FileManager.default.fileExists(atPath: file) {
            FileManager.default.createFile(atPath: file, contents: nil)
        }
        guard let handle = FileHandle(forWritingAtPath: file) else { return seq }
        defer { try? handle.close() }
        _ = try? handle.seekToEnd()
        try? handle.write(contentsOf: line)
        return seq
    }
}

// MARK: - The drive

/// The identifiers this file reads. They are ios/Tortie/Screens/Identifiers.swift's,
/// spelled again because a UI test cannot import the app; the probe reads the same
/// names, so a renamed identifier fails there by name.
private enum Seen {
    static let listScreen = "screen-list"
    static let listAlertsLine = "list-alerts-line"
    static let listNotice = "list-notice"
    static let listLoading = "list-loading"
    static let listFailure = "list-failure"
    /// A session's route, WHICHEVER face it draws (Phase 337.1, D16): the
    /// Terminal (`screenScreen` inside it) or Catch Me Up (`catchUpScreen`).
    static let sessionScreen = "screen-session"
    static let sessionLoading = "session-loading"
    static let sessionFailureId = "session-failure"
    /// Its Try again (the rename drive presses it once; the fix round of 2026-10-31).
    static let sessionFailureRetry = "session-failure-retry"
    /// Phase 337.1 (D21): Catch Me Up, the Conversation renamed: a face inside
    /// the session's route, or a page of its own pushed from the Terminal
    /// (since Phase 337.3 by its ⋯ menu's first item), which carries this alone.
    static let catchUpScreen = "screen-catch-up"
    static let catchUpLoading = "catch-up-loading"
    static let catchUpOlder = "catch-up-older"
    static let catchUpOlderLine = "catch-up-older-line"
    static let catchUpFailure = "catch-up-failure"
    static let pairingScreen = "screen-pairing"
    static let pairingFingerprint = "pairing-fingerprint"
    static let pairingAgain = "pairing-again"
    static let turn = "turn-"
    static let turnAsk = "turn-ask-"
    static let turnAnswer = "turn-answer-"
    static let turnAbsence = "turn-absence-"
    static let pairingLine = "pairing-line"
    static func row(_ id: String) -> String { "row-" + id }
    /// Where a screen says what it could not read: a `*-failure`, the pairing
    /// screen's line, or the line where older turns would be.
    static func isSentence(_ id: String) -> Bool {
        id.hasSuffix("-failure") || id == pairingLine || id == catchUpOlderLine || id == screenScrollbackLine
    }
    static func retry(_ failure: String) -> String { failure + "-retry" }

    // Phase 316.6: the Needs input tab, Settings and the drawn answer.
    static let needsScreen = "screen-needs-input"
    static let needsAlertsLine = "needs-list-alerts-line"
    static let needsNotice = "needs-list-notice"
    static let needsLoading = "needs-list-loading"
    static let needsFailure = "needs-list-failure"
    static let needsEmpty = "needs-list-empty"
    static let needsRead = "needs-list-read"
    static func needsRow(_ id: String) -> String { "needs-row-" + id }
    static func needsRowDot(_ id: String) -> String { "needs-row-dot-" + id }
    static func needsRowName(_ id: String) -> String { "needs-row-name-" + id }
    static func needsRowMachine(_ id: String) -> String { "needs-row-machine-" + id }
    static func needsRowAge(_ id: String) -> String { "needs-row-age-" + id }
    static func needsRowLine(_ id: String) -> String { "needs-row-line-" + id }
    static let settingsScreen = "screen-settings"
    static let settingsMac = "settings-mac"
    static let settingsMacName = "settings-mac-name"
    static let settingsMacAddress = "settings-mac-address"
    static let settingsMacRead = "settings-mac-read"
    static let settingsMatch = "settings-match"
    static let settingsFingerprint = "settings-fingerprint"
    static let settingsPaired = "settings-paired"
    static let settingsAlerts = "settings-alerts"
    static let settingsNotifications = "settings-notifications"
    static let settingsNotificationsState = "settings-notifications-state"
    static let settingsAlertsLine = "settings-alerts-line"
    static let settingsUnpair = "settings-unpair"
    static let settingsUnpairLine = "settings-unpair-line"
    static let settingsAbout = "settings-about"
    static let settingsVersion = "settings-version"
    static let sessionAnswer = "session-answer"
    static let md = "md-"
    static let mdLast = "last"
    // Phase 317: End and End these.
    static let sessionStatus = "session-status"
    static let sessionEndBar = "session-end-bar"
    static let sessionEnd = "session-end"
    static let sessionEndLine = "session-end-line"
    static let endConfirming = "end-confirming"
    static let listSelect = "list-select"
    static let listEndSelected = "list-end-selected"
    static let batchHeading = "batch-heading"
    static let batchDone = "batch-done"
    static let batchLine = "batch-line"
    static func rowSelect(_ id: String) -> String { "row-select-" + id }
    static func rowOutcome(_ id: String) -> String { "row-outcome-" + id }
    // Phase 318: the reply.
    static func sessionChoicePress(_ n: Int) -> String { "session-choice-press-" + String(n) }
    static let sessionChoicePressPrefix = "session-choice-press-"
    static let sessionChoicesNote = "session-choices-note"
    static let sessionReplyLine = "session-reply-line"
    static let sessionCommand = "session-command"
    static let sessionMessageStrip = "session-message-strip"
    static let sessionMessageField = "session-message-field"
    static let sessionMessageSend = "session-message-send"
    static let sessionMessageLine = "session-message-line"
    /// The strip's resting line and its line while a write runs: Copy.swift's
    /// `oneMessage` and `sending`, spelled again because a UI test cannot
    /// import the app. A line that is neither is a write's answer.
    static let oneMessage = "Goes to this session as one message."
    static let sending = "Sending…"
    // Phase 316.7: the Sessions tab's controls and its project headers.
    // (Phase 348, build/p348/SPEC.md D15: the tab roots' titles are the
    // iPhone's own bar, so `needs-input-title`, `list-title`,
    // `settings-title` and `macs-title` are gone, and so is the age note.)
    static let listShow = "list-show"
    static func showSegment(_ word: String) -> String { "list-show-" + word }
    static let listMenu = "list-menu"
    static let listClearFilters = "list-clear-filters"
    static let listNoMatch = "list-no-match"
    static let listNoSessions = "list-no-sessions"
    static let listSessionsLeftOut = "list-sessions-left-out"
    static func group(_ id: String) -> String { "group-" + id }
    /// The menu's Clear filters item, `Copy.clearFilters` spelled again (a UI
    /// test cannot import the app).
    static let clearFiltersWords = "Clear filters"
    /// The prefixes a sessions dump keeps: the rows, the headers, and the list's own.
    static let sessionsPrefixes = ["row-", "group-", "list-", "section-"]
    /// iOS's own first-use Face ID question's allowing press, by label, and
    /// the press that ends its failed-match prompt.
    static let faceIDAllow = ["OK", "Allow"]
    static let faceIDCancel = "Cancel"
    /// The three tabs' labels: Copy.swift's words, spelled again because a UI
    /// test cannot import the app (`Copy.needsInput`, `.sessions`, `.settings`).
    static let tabNeedsInput = "Needs input"
    static let tabSessions = "Sessions"
    static let tabSettings = "Settings"
    /// Unpair's question's presses (`Copy.unpair`, `Copy.cancel`) and the
    /// link alert's (`Copy.open`, `Copy.cancel`).
    static let unpairPress = "Unpair"
    static let cancelPress = "Cancel"
    /// iOS 26's own region around a popover, the way out of a confirmation
    /// dialog drawn as one (Phase 348's fix round): iOS's identifier, not ours.
    static let popoverDismiss = "PopoverDismissRegion"
    static let openPress = "Open"
    static let safari = "com.apple.mobilesafari"
    /// A screen the app is paired on: either list tab.
    static func paired(_ id: String) -> Bool { id == listScreen || id == needsScreen }
    /// The Screen (Phase 337, Identifiers.swift's section 5.8.7 names), the
    /// TERMINAL since Phase 337.1. `session-open-screen` is the parent's row,
    /// which this build never draws; a step that finds it presses it.
    static let sessionOpenScreen = "session-open-screen"
    static let screenScreen = "screen-screen"
    static let screenGrid = "screen-grid"
    static let screenLoading = "screen-loading"
    static let screenFailure = "screen-failure"
    static let screenRow = "screen-row-"
    static let screenCursor = "screen-cursor"
    static let screenLine = "screen-line"
    /// The Terminal's line while a selection is held (`Copy.screenHeldWhileSelecting`).
    static let heldWhileSelecting = "Showing the terminal as it was when you started selecting."
    static let screenKeyField = "screen-key-field"
    static let screenKeyBar = "screen-key-bar"
    static let screenKey = "screen-key-"
    static let screenCopy = "screen-copy"
    static let screenSelection = "screen-selection"
    static let screenCover = "screen-cover"
    /// End's glyph beside its press at the top right (Identifiers.swift's
    /// `sessionEndGlyph`): read by this prefix since Phase 337 moved End out
    /// of the bar it was read off (the fix round of 2026-10-06).
    static let sessionEndGlyph = "session-end-glyph-"
    /// iOS 26's one-time Slide to Type introduction, by the identifier UIKit
    /// gives its view, and its one press, by label. A fresh Simulator draws it
    /// over the keyboard and the key bar the first time a keyboard rises, and
    /// every key of the bar under it reads not hittable (the verify of
    /// 2026-10-06 read it in the app's own tree). Not a word Tortie says.
    static let keyboardIntroduction = "UIContinuousPathIntroductionView"
    static let keyboardIntroductionContinue = "Continue"
    /// Phase 337.1 (build/p3371/SPEC.md section 5.5.7): the Terminal's status
    /// line and its parts, a history row by its index from the oldest line the
    /// Mac holds, the button back to the live bottom, the line where paging
    /// back stopped, and the key bar's key that puts the keyboard away.
    static let terminalStatus = "terminal-status"
    static let sessionDot = "session-dot"
    static let sessionAgent = "session-agent"
    static let sessionMachine = "session-machine"
    static let screenHistory = "screen-history-"
    static let screenToLive = "screen-to-live"
    static let screenScrollbackLine = "screen-scrollback-line"
    static let keyHide = "hide"
    // Phase 333.1 (build/p3331/SPEC.md §5.5.6): the resting pairing face, its
    // camera after Scan code, and About's three pages of Tortie's own site.
    static let pairingTitle = "pairing-title"
    static let pairingScanner = "pairing-scanner"
    static let pairingPoint = "pairing-point"
    static let pairingGetMac = "pairing-get-mac"
    static let pairingStepOpen = "pairing-step-open"
    static let pairingStepScan = "pairing-step-scan"
    static let pairingScanCode = "pairing-scan-code"
    static let pairingNothingElse = "pairing-nothing-else"
    static let pairingPrivacy = "pairing-privacy"
    static let pairingSupport = "pairing-support"
    static let settingsMacSite = "settings-mac-site"
    static let settingsMacSiteName = "settings-mac-site-name"
    static let settingsPrivacy = "settings-privacy"
    static let settingsSupport = "settings-support"
    /// Copy.notPaired, spelled again: the pairing line before any code is read.
    static let notPairedLine = "This iPhone is not paired with a Mac."
    /// The ids `setup-inventory` prints with their element type, so the probe
    /// reads a press as a button and not only as a frame.
    static func isSetup(_ id: String) -> Bool {
        id.hasPrefix("pairing-") || id.hasPrefix("settings-") || id.hasSuffix("-failure") || id.hasSuffix("-failure-note")
    }
    /// Phase 337.3 (build/p3373/SPEC.md D21 to D24, D28): the Terminal's one ⋯
    /// at the top right, its two items, and End's mark while its write runs
    /// (Identifiers.swift's `terminalMenu`, `terminalMenuCatchUp`,
    /// `terminalMenuEnd` and `endWriting`).
    static let terminalMenu = "terminal-menu"
    static let terminalMenuCatchUp = "terminal-menu-catch-up"
    static let terminalMenuEnd = "terminal-menu-end"
    static let endWriting = "end-writing"
    /// The menu's words, Copy.swift's `more`, `catchMeUp`, `endSessionMenu`
    /// and `ending` spelled again, for an item whose identifier XCUITest does
    /// not hand over: it is found by its label then, and the line says `via`.
    static let moreWords = "More"
    static let catchMeUpWords = "Catch Me Up"
    static let endSessionWords = "End session…"
    static let endingWords = "Ending…"
    /// The owner check's glyph in the open menu: an image whose identifier is
    /// its SF Symbol's name (§14 M5), `EndBarDrawing.glyph`'s three, and since
    /// Phase 333.3 the sample's `lock.open` (OwnerKind.unasked: no passcode
    /// set, and the writer is the sample's).
    static let ownerGlyphs: Set<String> = ["faceid", "touchid", "lock", "lock.open"]
    /// Phase 333.3 (build/p3333/SPEC.md D13, D14, D22): See a sample on
    /// Pairing and in Settings, and the one strip above the three tabs while
    /// the sample is open (Identifiers.swift's `pairingSeeSample`,
    /// `settingsSeeSample`, `sampleBar`, `sampleLabel`, `sampleLeave`).
    static let pairingSeeSample = "pairing-see-sample"
    static let settingsSeeSample = "settings-see-sample"
    static let sampleBar = "sample-bar"
    static let sampleLabel = "sample-label"
    static let sampleLeave = "sample-leave"
    /// What clips what it holds, for the sample's inventory (the fix round):
    /// every scroll view, table and collection, and by name the Terminal's
    /// grid and Catch Me Up, whatever type iOS reports for them.
    static let scrollContainers: Set<XCUIElement.ElementType> = [.scrollView, .table, .collectionView]
    static let scrollContainerIds: Set<String> = ["screen-grid", "screen-catch-up"]
    /// The root pages Leave sample may land on, each by its screen id and the
    /// word the `sample-left` line says for it.
    static let sampleRoots: [(id: String, word: String)] = [
        (pairingScreen, "pairing"), (needsScreen, "needs-input"), (listScreen, "sessions"), (settingsScreen, "settings")
    ]
    /// The tab bar's three words, which a button outside the navigation bar
    /// carrying one of them is (the back button carries the list's title too).
    static var tabWords: [String] { [tabNeedsInput, tabSessions, tabSettings] }
}

/// One element read from a snapshot: its identifier, its label and its frame.
private struct Found {
    let id: String
    let label: String
    let frame: CGRect
}

/// One item of the Terminal's open ⋯ menu (Phase 337.3): the element to press,
/// how it was found (`id`, or `label` when XCUITest handed no identifier), and
/// what it read.
private struct MenuItemRead {
    let element: XCUIElement
    let via: String
    let identifier: String
    let label: String
    let enabled: Bool
    let frame: CGRect
}

/// What one opening of the ⋯ read: whether it was there and opened, its two
/// items by name, and the owner check's glyph the open menu holds.
private struct MenuRead {
    let found: Bool
    let opened: Bool
    let catchUp: MenuItemRead?
    let end: MenuItemRead?
    /// `faceid`, `touchid`, `lock`, or empty when the open menu held none.
    let glyph: String
    /// Every owner glyph the open menu held, each image's identifier and label.
    let glyphs: [[String: String]]
}

@MainActor
private final class Drive {
    private let app = XCUIApplication()
    private let lines: ProbeLines
    private let payload: String
    /// `127.0.0.1:<port>`, the stand-in funnel's forwarder on this Mac
    /// (Phase 330), or nil to dial the code's own name.
    private let endpoint: String?
    private let steps: [String]
    private let wait: TimeInterval
    /// The DEBUG build's alert address, handed to every launch, or nil.
    private let pushToken: String?
    /// The answer to iOS's alert question: true is Allow.
    private let allowNotifications: Bool
    /// SpringBoard, where iOS's question and the banners are drawn.
    private let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")
    /// Set when a step could not find its screen: nothing after it can run.
    private var stuck = false
    /// Phase 317: where the probe writes the files a step waits for, or nil.
    private let acks: String?
    /// The last `link:` step could not bring its link into view, so the
    /// presses that answer its alert print that and press nothing, and the
    /// drive goes on (the fix round: one unreached link cut a whole drive).
    private var linkUnreached = false
    /// iOS's Slide to Type introduction has been looked for once in this
    /// run, so a later keyboard looks for it only briefly.
    private var introductionLooked = false
    /// Phase 333.3: See a sample is open, from its `sample-open` line to its
    /// `sample-left` line, so every dump in between says whether the Sample
    /// bar's label is in it.
    private var inSample = false
    /// Phase 345: the first launch keeps what the Keychain holds (`P345_KEEP_PAIRING=1`).
    private let keepPairing: Bool
    /// Phase 348 (D1): when the last pairing landed on Sessions, and its first
    /// row as soon as it was drawn, by the clock (`sessions-first-row` times
    /// the hostile `sessions-cap` arm from the landing).
    private var landedAt: Double?
    private var landedFirstRow: (at: Double, id: String)?
    /// The Show segment chosen when `bar-grid` began (the fix round's guard,
    /// kept): a tap that chose another is put back and said, and the probe
    /// reads a bar tap that did as a problem.
    fileprivate var barShow: String?
    /// Phase 333.4.1: the content size category every launch carries, or nil.
    private let textSize: String?
    /// Phase 333.4.1: `P316_TEXT_SIZE` named something that is not a content
    /// size category, so it is not used and the drive says so once.
    private let textSizeRefused: Bool

    init(run: String, env: [String: String]) {
        lines = ProbeLines(run: run, file: env["P316_LINES"])
        payload = env["P316_PAYLOAD"] ?? ""
        endpoint = env["P330_DOOR_ENDPOINT"].flatMap { $0.isEmpty ? nil : $0 }
        steps = (env["P316_STEPS"] ?? "").split(separator: ",").map { String($0).trimmingCharacters(in: .whitespaces) }
        wait = TimeInterval(env["P316_WAIT_S"] ?? "") ?? 60
        pushToken = env["P316_PUSH_TOKEN"].flatMap { $0.isEmpty ? nil : $0 }
        allowNotifications = (env["P316_NOTIFICATIONS"] ?? "allow") != "deny"
        acks = env["P316_ACKS"].flatMap { $0.isEmpty ? nil : $0 }
        keepPairing = (env["P345_KEEP_PAIRING"] ?? "") == "1"
        let size = env["P316_TEXT_SIZE"] ?? ""
        let category = size.hasPrefix("UICTContentSizeCategory") && size.allSatisfy { $0.isASCII && $0.isLetter }
        textSize = category ? size : nil
        textSizeRefused = !size.isEmpty && !category
    }

    /// The seams every launch carries: the still dot, the forwarder and the
    /// alert address. The pairing code and the forget are the first launch's.
    private var carried: [String] {
        var arguments = ["-TortieDebugStill"]
        if let endpoint { arguments += ["-TortieDebugDoorEndpoint", endpoint] }
        if let pushToken { arguments += ["-TortieDebugPushToken", pushToken] }
        // Phase 333.4.1: UIKit's own argument for the text size, read by UIKit.
        if let textSize { arguments += ["-UIPreferredContentSizeCategoryName", textSize] }
        return arguments
    }

    func go() {
        // The DEBUG seams the app reads (Door/Pairing.swift, Screens/Pieces.swift,
        // Door/Transport.swift): start with no pairing kept, hold the attention
        // dot still so XCUITest can see the app go idle, take the Mac's code as
        // the camera would, and open every connection to the stand-in funnel's
        // forwarder on this Mac while the code's name stays the TLS name.
        // Since Phase 316.5 it also hands over the alert address, when the
        // probe names one.
        // Phase 333.1: with no code the seam is LEFT OUT, because an empty
        // one is read as a code that is not Tortie's and the resting face
        // would draw that sentence where it draws `notPaired`.
        // Phase 345: a drive that keeps the pairings launches with the carried seams alone.
        if textSizeRefused { lines.emit(["step": "text-size-refused"]) }
        app.launchArguments = keepPairing ? carried : ["-TortieDebugForgetPairing"] + (payload.isEmpty ? [] : ["-TortieDebugPairingPayload", payload]) + carried
        app.launch()
        for step in steps where !stuck {
            if step == "pair" {
                pair()
            } else if step == "list" {
                list()
            } else if step.hasPrefix("open:") {
                open(String(step.dropFirst("open:".count)))
            } else if step.hasPrefix("visit:") {
                open(String(step.dropFirst("visit:".count)), dumping: "visit")
            } else if step == "back" {
                back()
            } else if step == "conversation" {
                conversation()
            } else if step == "first" {
                first()
            } else if step == "unpaired" {
                unpaired()
            } else if step == "sentence" {
                sentence()
            } else if step == "alert" || step == "alert-gone" || step == "alert-list" {
                alert(step, cold: false)
            } else if step == "alert-cold" {
                alert(step, cold: true)
            } else if step.hasPrefix("relaunch-token:") {
                relaunch(token: String(step.dropFirst("relaunch-token:".count)))
            } else if step.hasPrefix("no-banner:") {
                noBanner(seconds: TimeInterval(String(step.dropFirst("no-banner:".count))) ?? 20)
            } else if step.hasPrefix("tab:") {
                tab(String(step.dropFirst("tab:".count)))
            } else if step == "bar" {
                bar()
            } else if step == "markdown" {
                markdown()
            } else if step.hasPrefix("link:") {
                link(String(step.dropFirst("link:".count)))
            } else if step == "link-cancel" {
                linkPress(Seen.cancelPress, step: "link-cancel")
            } else if step == "link-open" {
                linkOpen()
            } else if step == "settings" {
                settings()
            } else if step == "unpair-cancel" {
                unpair(press: Seen.cancelPress, step: "unpair-cancel")
            } else if step == "unpair" {
                unpair(press: Seen.unpairPress, step: "unpair")
            } else if step == "relaunch-keep" {
                relaunchKeep()
            } else if step.hasPrefix("idle:") {
                idle(seconds: TimeInterval(String(step.dropFirst("idle:".count))) ?? 20)
            } else if step == "end" {
                end(step: "end", after: .reread)
            } else if step.hasPrefix("end-passcode:") {
                // Phase 333.4: four to six digits, the step's own, or the
                // step is not one this drive knows.
                if let digits = Self.passcodeDigits(String(step.dropFirst("end-passcode:".count))) {
                    end(step: "end-passcode", after: .passcode(digits))
                } else {
                    lines.emit(["step": "unknown-step", "name": step])
                }
            } else if step == "end-cancel" {
                end(step: "end-cancel", after: .cancel)
            } else if step == "end-home" {
                end(step: "end-home", after: .home)
            } else if step.hasPrefix("end-kill:") {
                end(step: "end-kill", after: .kill(String(step.dropFirst("end-kill:".count))))
            } else if step == "end-read" {
                endRead()
            } else if step.hasPrefix("end-off:") {
                endOff(String(step.dropFirst("end-off:".count)))
            } else if step.hasPrefix("select:") {
                select(String(step.dropFirst("select:".count)).split(separator: "+").map(String.init))
            } else if step == "end-these" {
                endThese(homeAfter: nil)
            } else if step.hasPrefix("end-these-home:") {
                endThese(homeAfter: String(step.dropFirst("end-these-home:".count)))
            } else if step == "batch-done" {
                batchDone()
            } else if step.hasPrefix("reply-press:") {
                replyPress(Int(String(step.dropFirst("reply-press:".count))) ?? 0)
            } else if step.hasPrefix("reply-say:") {
                replySay(String(step.dropFirst("reply-say:".count)), step: "reply-say", fresh: true)
            } else if step.hasPrefix("reply-refused:") {
                replySay(String(step.dropFirst("reply-refused:".count)), step: "reply-refused", fresh: true)
            } else if step == "reply-again" {
                replySay(nil, step: "reply-again", fresh: false)
            } else if step.hasPrefix("reply-edit:") {
                replySay(String(step.dropFirst("reply-edit:".count)), step: "reply-edit", fresh: true)
            } else if step == "reply-none" {
                replyNone()
            } else if step.hasPrefix("reply-home:say:") {
                replyHome(say: String(step.dropFirst("reply-home:say:".count)), press: nil)
            } else if step.hasPrefix("reply-home:press:") {
                replyHome(say: nil, press: Int(String(step.dropFirst("reply-home:press:".count))) ?? 0)
            } else if step == "reply-focus" {
                replyFocus()
            } else if step.hasPrefix("reply-wait:") {
                replyWait(String(step.dropFirst("reply-wait:".count)))
            } else if step.hasPrefix("show:") {
                show(String(step.dropFirst("show:".count)))
            } else if step.hasPrefix("menu:") {
                let parts = step.dropFirst("menu:".count).split(separator: ":", maxSplits: 1, omittingEmptySubsequences: false).map(String.init)
                menu(section: parts.first ?? "", label: parts.count > 1 ? parts[1] : "")
            } else if step == "menu-read" {
                menuRead()
            } else if step == "clear-filters" {
                clearFilters()
            } else if step.hasPrefix("group:") {
                groupPress(String(step.dropFirst("group:".count)))
            } else if step.hasPrefix("sessions-mark:") {
                sessionsMark(String(step.dropFirst("sessions-mark:".count)))
            } else if step.hasPrefix("sessions-dump:") {
                sessionsDump(String(step.dropFirst("sessions-dump:".count)))
            } else if step == "sessions-face" {
                sessionsFace()
            } else if step == "sessions-pull" {
                sessionsPull()
            } else if step == "sessions-pull:ack" {
                sessionsPull(acked: true)
            } else if step == "sessions-first-row" {
                sessionsFirstRow()
            } else if step == "batch-pull" {
                batchPull()
            } else if step == "screen-open" {
                screenOpen()
            } else if step == "screen-zoom" {
                screenZoom()
            } else if step == "screen-rotate" {
                screenRotate()
            } else if step.hasPrefix("screen-type:") {
                screenType(String(step.dropFirst("screen-type:".count)))
            } else if step.hasPrefix("screen-key:") {
                screenKey(String(step.dropFirst("screen-key:".count)))
            } else if step.hasPrefix("screen-ctrl:") {
                screenCtrl(String(step.dropFirst("screen-ctrl:".count)))
            } else if step.hasPrefix("screen-question:") {
                screenQuestion(String(step.dropFirst("screen-question:".count)))
            } else if step.hasPrefix("screen-select:") {
                screenSelect(Int(String(step.dropFirst("screen-select:".count))) ?? 0)
            } else if step.hasPrefix("screen-home:") {
                screenHome(String(step.dropFirst("screen-home:".count)))
            } else if step.hasPrefix("screen-wait:") {
                screenWait(String(step.dropFirst("screen-wait:".count)))
            } else if step == "end-top" {
                endTop()
            } else if step.hasPrefix("terminal-open:") {
                terminalOpen(String(step.dropFirst("terminal-open:".count)))
            } else if step == "catch-up" {
                catchUp()
            } else if step == "to-catch-up" {
                toCatchUpStay()
            } else if step.hasPrefix("scroll-up:") {
                scrollUp(Int(String(step.dropFirst("scroll-up:".count))) ?? 1)
            } else if step.hasPrefix("pull:") {
                // Phase 350 (build/p350/SPEC.md §8.3): a pull, and never stuck.
                pull(String(step.dropFirst("pull:".count)), blind: false)
            } else if step.hasPrefix("pull-blind:") {
                pull(String(step.dropFirst("pull-blind:".count)), blind: true)
            } else if step.hasPrefix("pull-pinch:") {
                pullPinch(String(step.dropFirst("pull-pinch:".count)), blind: false)
            } else if step.hasPrefix("pull-pinch-blind:") {
                pullPinch(String(step.dropFirst("pull-pinch-blind:".count)), blind: true)
            } else if step.hasPrefix("pull-held:") {
                pullHeld(String(step.dropFirst("pull-held:".count)), blind: false)
            } else if step.hasPrefix("pull-held-blind:") {
                pullHeld(String(step.dropFirst("pull-held-blind:".count)), blind: true)
            } else if step.hasPrefix("pull-zoom:") {
                pullZoom(String(step.dropFirst("pull-zoom:".count)))
            } else if step == "scroll-hold" {
                scrollHold(seconds: 10, step: "scroll-hold")
            } else if step == "scroll-drag-hold" {
                // The hold begins as the drag's finger lifts (the 337.1 fix
                // round): read 1.2 s after a drag, as `scroll-up` reads, the
                // page that drag asked had already landed and no hold saw it.
                dragUp()
                scrollHold(seconds: 6, step: "scroll-hold", every: 0.25)
            } else if step == "fling-up" {
                flingUp()
            } else if step == "to-live" {
                toLive()
            } else if step.hasPrefix("scroll-key:") {
                scrollKey(String(step.dropFirst("scroll-key:".count)))
            } else if step == "keyboard-glitch" {
                keyboardGlitch()
            } else if step.hasPrefix("tray-press:") {
                trayPress(Int(String(step.dropFirst("tray-press:".count))) ?? 0)
            } else if step == "tray-keyboard" {
                trayKeyboard()
            } else if step.hasPrefix("fill-hold:") {
                fillHold(seconds: TimeInterval(String(step.dropFirst("fill-hold:".count))) ?? 3, step: "fill-hold")
            } else if step.hasPrefix("stream-hold:") {
                streamHold(seconds: TimeInterval(String(step.dropFirst("stream-hold:".count))) ?? 10)
            } else if step.hasPrefix("return-hold:") {
                let parts = step.dropFirst("return-hold:".count).split(separator: ":")
                returnHold(away: TimeInterval(String(parts.first ?? "5")) ?? 5, seconds: TimeInterval(String(parts.dropFirst().first ?? "6")) ?? 6)
            } else if step == "chrome" {
                emitChrome("chrome")
            } else if step == "landscape" {
                turn(to: .landscapeLeft, step: "landscape")
            } else if step == "portrait" {
                turn(to: .portrait, step: "portrait")
            } else if step.hasPrefix("landscape-type:") {
                landscapeType(String(step.dropFirst("landscape-type:".count)))
            } else if step.hasPrefix("landscape-select:") {
                landscapeSelect(Int(String(step.dropFirst("landscape-select:".count))) ?? 3)
            } else if step == "menu-sideways" {
                menuSideways()
            } else if step == "relaunch-choices" || step.hasPrefix("relaunch-choices:") {
                relaunchChoices(step.hasPrefix("relaunch-choices:") ? String(step.dropFirst("relaunch-choices:".count)) : nil)
            } else if step == "setup-read" {
                setupRead()
            } else if step == "setup-scan" {
                setupScan()
            } else if step == "setup-settings" {
                setupSettings()
            } else if step.hasPrefix("setup-failure:") {
                setupFailure(String(step.dropFirst("setup-failure:".count)))
            } else if step == "setup-code" {
                setupCode()
            } else if step == "sample-see" {
                sampleSee()
            } else if step == "sample-see-settings" {
                sampleSeeSettings()
            } else if step == "sample-leave" {
                sampleLeave()
            } else if step.hasPrefix("sample-inventory:") {
                sampleInventory(String(step.dropFirst("sample-inventory:".count)))
            } else if step.hasPrefix("pair-another:") {
                pairAnother(String(step.dropFirst("pair-another:".count)))
            } else if step == "pair-another-press" {
                pairAnotherPress()
            } else if step.hasPrefix("macs:") {
                macs(String(step.dropFirst("macs:".count)))
            } else if step.hasPrefix("choose-mac:") {
                chooseMac(Int(String(step.dropFirst("choose-mac:".count))) ?? -1)
            } else if step == "macs-pull" {
                macsPull()
            } else if step == "start-open" {
                startOpen()
            } else if step.hasPrefix("start-pick:") {
                startPick(String(step.dropFirst("start-pick:".count)))
            } else if step.hasPrefix("start-agent:") {
                startAgent(String(step.dropFirst("start-agent:".count)))
            } else if step == "start-create" {
                startCreate(home: false)
            } else if step == "start-home" {
                startCreate(home: true)
            } else if step == "start-read" {
                startRead()
            } else if step == "start-close" {
                startClose()
            } else if step == "unpair-one" {
                unpairOne()
            } else if step == "keys-read" {
                keysRead()
            } else if step == "pan-sideways" {
                panSideways()
            } else if step == "bar-read" {
                barRead()
            } else if step == "bar-grid" {
                barGrid()
            } else if step == "bar-swipe" {
                barSwipe()
            } else if step == "remove-read" {
                removeRead()
            } else if step == "remove" {
                removePress(mode: "press")
            } else if step == "remove-cancel" {
                removePress(mode: "cancel")
            } else if step == "remove-home" {
                removePress(mode: "home")
            } else if step.hasPrefix("paste-write:") {
                pasteWrite(String(step.dropFirst("paste-write:".count)))
            } else if step == "paste-empty" {
                pasteEmpty()
            } else if step == "paste-menu" {
                pasteMenu(press: true)
            } else if step == "paste-menu-read" {
                pasteMenu(press: false)
            } else if step == "paste-cmdv" {
                pasteCommandV()
            } else if step == "paste-pinch" {
                pastePinch()
            } else if step == "paste-trip" {
                pasteTrip()
            } else if step == "paste-read" {
                pasteRead()
            } else if step == "paste-ctrl" {
                pasteCtrl()
            } else if step.hasPrefix("paste-select:") {
                let parts = step.dropFirst("paste-select:".count).split(separator: ":").compactMap { Int($0) }
                pasteSelect(from: parts.first ?? 0, to: parts.dropFirst().first ?? (parts.first ?? 0))
            } else if step == "rename-menu-read" {
                // Phase 349 (build/p349/SPEC.md section 8.2): rename from the phone.
                renameMenuRead()
            } else if step == "rename-open" {
                renameOpen()
            } else if step.hasPrefix("row-rename:") {
                rowRename(String(step.dropFirst("row-rename:".count)))
            } else if step.hasPrefix("row-menu-read:") {
                rowMenuRead(String(step.dropFirst("row-menu-read:".count)))
            } else if step.hasPrefix("select-hold:") {
                selectHold(String(step.dropFirst("select-hold:".count)))
            } else if step.hasPrefix("rename-type:") {
                renameType(String(step.dropFirst("rename-type:".count)))
            } else if step == "rename-save" {
                renameSave(mode: "press")
            } else if step == "rename-save:ack" {
                renameSave(mode: "ack")
            } else if step == "rename-cancel" {
                renameSave(mode: "cancel")
            } else if step == "rename-home" {
                renameSave(mode: "home")
            } else if step == "start-name-read" {
                startNameRead()
            } else if step.hasPrefix("start-name:") {
                startName(String(step.dropFirst("start-name:".count)))
            } else if step == "shared-list" {
                // Phase 381 (build/p381/SPEC.md section 10.2): a project the Mac joined.
                sessionsDump("shared", step: "shared-list", also: [Seen.sharedChipPrefix])
            } else if step == "shared-list:needs" {
                sharedNeeds()
            } else if step.hasPrefix("shared-open:") {
                sharedOpen(String(step.dropFirst("shared-open:".count)))
            } else if step == "shared-read-line" {
                sharedReadLine()
            } else if step == "shared-menu" {
                sharedMenu()
            } else if step.hasPrefix("shared-select:") {
                sharedSelect(String(step.dropFirst("shared-select:".count)).split(separator: "+").map(String.init))
            } else if step.hasPrefix("shared-keys:") {
                sharedKeys(String(step.dropFirst("shared-keys:".count)))
            } else {
                lines.emit(["step": "unknown-step", "name": step])
            }
        }
        lines.emit(["step": "alive", "state": Int(app.state.rawValue)])
        lines.emit(["step": "done"])
    }

    // MARK: Steps

    private func pair() {
        _ = poll { has($0, Seen.pairingFingerprint) || has($0, Seen.pairingAgain) || has($0, Seen.listScreen) }
        let fingerprint = find(tree(), Seen.pairingFingerprint)
        lines.emit(["step": "fingerprint", "text": fingerprint.map { $0.label as Any } ?? NSNull()])
        // Phase 348 (D1): a pairing lands on Sessions, and the landing and its
        // first row are timed by the clock AS THEY HAPPEN, read on every look
        // below, the notification question's window included (the fix round,
        // 2026-10-19, the phone lens: they were looked for only after that
        // window, so a door that never makes iOS ask, the hostile
        // `sessions-cap` arm's, timed the UI test's own 10 s wait rather than
        // the app, and its first row read 8.5 s after the door's answer).
        landedAt = nil
        landedFirstRow = nil
        let noteLanding = { (found: [Found]) in
            guard self.landedFirstRow == nil, self.has(found, Seen.listScreen) else { return }
            let now = Date().timeIntervalSince1970 * 1000
            if self.landedAt == nil { self.landedAt = now }
            if let row = found.first(where: { $0.id.hasPrefix("row-") && Self.isRow($0.id) }) { self.landedFirstRow = (now, row.id) }
        }
        // iOS asks only when the Mac says it can send, and the phone hears
        // that on its first `pending`: 10 seconds for it, then said either way,
        // the landing read four times a second meanwhile. A question that comes
        // later (a name that took long to resolve) is still answered, marked
        // late, so the pairing never waits on it.
        var answered = true
        if fingerprint != nil {
            answered = false
            let deadline = Date().addingTimeInterval(10)
            while !answered, Date() < deadline {
                if springboard.alerts.firstMatch.exists {
                    answered = notifications(within: 0)
                    break
                }
                // The app is read only until its first row is seen, so a long
                // window asks SpringBoard alone (iOS 18.3's log volume, SPEC §0
                // rule 14).
                if landedFirstRow == nil { noteLanding(tree()) }
                Thread.sleep(forTimeInterval: 0.25)
            }
            if !answered { answered = notifications(within: 0) }
        }
        // Paired is a list, which only the first SIGNED read draws: since Phase
        // 316.6 the Needs input tab, where pairing landed until Phase 348 (the
        // Sessions tab's list since); stopped is `Pair again`, which only a
        // pairing that ended draws.
        _ = poll { found in
            if !answered, self.springboard.alerts.firstMatch.exists { answered = self.notifications(within: 0, late: true) }
            noteLanding(found)
            return found.contains { Seen.paired($0.id) } || self.has(found, Seen.pairingAgain)
        }
        // The first row, looked for for up to 3 s more when the landing was
        // seen and its row was not yet.
        if landedAt != nil, landedFirstRow == nil {
            let deadline = Date().addingTimeInterval(3)
            while landedFirstRow == nil, Date() < deadline {
                noteLanding(tree())
                if landedFirstRow == nil { Thread.sleep(forTimeInterval: 0.1) }
            }
        } else if landedAt == nil {
            noteLanding(tree())
        }
        dump("pair-end")
        // Phase 348 (D1): the tab a finished pairing landed on, by each tab
        // button's selected trait, which XCUITest may not read on iOS 26's
        // glass bar (then the probe grades it UNREADABLE, never a pass).
        lines.emit(["step": "tabs", "for": "pair-end", "tabs": tabsReading(), "system": UIDevice.current.systemVersion])
        if !tree().contains(where: { Seen.paired($0.id) }) { stuck = true }
    }

    private func list() {
        // Since Phase 316.6 the list is the Sessions tab; pairing landed on
        // Needs input until Phase 348, which lands it on Sessions. The tab is
        // selected first whenever it is not the one drawn.
        if !has(tree(), Seen.listScreen) { _ = selectTab(Seen.tabSessions) }
        guard poll({ has($0, Seen.listScreen) && !has($0, Seen.listLoading) }) else {
            return missing("list")
        }
        // The probe reads the door around this read, so an age that ticks over a
        // minute while the app reads is one of the two the probe saw.
        lines.emit(["step": "list-before"])
        Thread.sleep(forTimeInterval: 2)
        pull(Seen.listScreen)
        Thread.sleep(forTimeInterval: 3)
        _ = poll { has($0, Seen.listScreen) && !has($0, Seen.listLoading) }
        dump("list")
    }

    /// A row tapped from the list; the session screen dumped as `session`, or
    /// as `visit` for the screen an alert is then tapped over (N6b).
    private func open(_ sessionId: String, dumping name: String = "session") {
        // The row is on the Sessions tab, whose own path may still hold a
        // session from before (each tab keeps its place): back to its list.
        if !onSessionsList() {
            _ = selectTab(Seen.tabSessions)
            var tries = 0
            while !onSessionsList() && tries < 6 {
                let back = app.navigationBars.buttons.element(boundBy: 0)
                if back.exists { back.tap() }
                Thread.sleep(forTimeInterval: 1)
                tries += 1
            }
        }
        guard onSessionsList() else { return missing("open") }
        // Phase 316.7: the list is lazy, so the row is brought into view first.
        guard let row = reveal(Seen.row(sessionId)) else { return missing("open") }
        row.tap()
        // Phase 337.1: the session's route, whichever face its first answer
        // decided (the Terminal or Catch Me Up), and one line saying which.
        guard poll({ self.sessionSettled($0) }) else {
            return missing(name)
        }
        emitFace(name)
        dump(name)
    }

    /// Back to the list the way a person goes: the navigation bar's back
    /// button until the list is on top, then dumped as `back`. N6 taps its
    /// alert from here (the 316.5 fix round), because a tap over the very
    /// session it names changes nothing on screen, and that arrangement hid a
    /// defect every tap from the list showed.
    private func back() {
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let found = tree()
            if found.contains(where: { Seen.paired($0.id) }) && !onSessionPage(found) && !has(found, Seen.listLoading) && !has(found, Seen.needsLoading) {
                dump("back")
                return
            }
            let button = app.navigationBars.buttons.element(boundBy: 0)
            if button.exists { button.tap() }
            Thread.sleep(forTimeInterval: 1)
        }
        missing("back")
    }

    /// Catch Me Up (Phase 337.1): the Terminal's icon pressed when the
    /// Terminal is the face, nothing when Catch Me Up already is; dumped as
    /// `conversation`, the step's name since Phase 316.2.
    private func conversation() {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: "conversation") else {
            return missing("conversation")
        }
        dump("conversation")
    }

    /// Toward the oldest turn: swipe down until no older page remains to ask for
    /// and three swipes add nothing, or the screen says why it stopped.
    private func first() {
        guard toCatchUp(for: "first") else { return missing("first") }
        var asks: [String: String] = [:]
        var answers: [String: String] = [:]
        var absences: [String: String] = [:]
        var indexes = Set<Int>()
        var quiet = 0
        var lastCount = -1
        var mdSeen: [String: String] = [:]
        let scroll = element(Seen.catchUpScreen).scrollViews.firstMatch
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let found = tree()
            for item in found where item.id.hasPrefix(Seen.md) && mdSeen[item.id] == nil {
                mdSeen[item.id] = item.label
            }
            for item in found {
                if let i = index(item.id, after: Seen.turnAsk) {
                    asks[String(i)] = item.label
                } else if let i = index(item.id, after: Seen.turnAnswer) {
                    answers[String(i)] = item.label
                } else if let i = index(item.id, after: Seen.turnAbsence) {
                    absences[String(i)] = item.label
                } else if let i = index(item.id, after: Seen.turn) {
                    indexes.insert(i)
                }
            }
            if has(found, Seen.catchUpFailure) || has(found, Seen.catchUpOlderLine) { break }
            if !has(found, Seen.catchUpOlder) {
                quiet = indexes.count == lastCount ? quiet + 1 : 0
                if quiet >= 3 { break }
            }
            lastCount = indexes.count
            if scroll.exists { scroll.swipeDown() }
            Thread.sleep(forTimeInterval: 0.6)
        }
        let composed = MarkdownLabels.composeAll(mdSeen)
        // Since Phase 316.6 `turn-answer-<i>` is a container whose own label is
        // empty: each answer is composed from its `md-<i>-` labels in order.
        for (scope, text) in composed where !text.isEmpty {
            answers[scope] = text
        }
        lines.emit([
            "step": "turns",
            "indexes": indexes.sorted(),
            "asks": asks,
            "answers": answers,
            "absences": absences
        ])
        dump("conversation-top")
    }

    /// Wait for the one sentence a screen draws in place of what it could not
    /// read, and dump the screen with it. A list arm of the hostile door answers
    /// the list's refresh with its body, and a body that never completes is
    /// said only after the client's own time limit, so the `list` step's dump
    /// can come before the sentence does (Phase 316.2's fix round).
    private func sentence() {
        guard poll({ found in found.contains { Seen.isSentence($0.id) && !$0.label.isEmpty } }) else {
            return missing("sentence")
        }
        dump("sentence")
    }

    /// The Mac removes this iPhone once the probe reads `ready-for-remove`; the
    /// app must end on the pairing screen with its not-paired line. It is walked
    /// back to the list and the list is asked again, the way a person would.
    private func unpaired() {
        lines.emit(["step": "ready-for-remove"])
        Thread.sleep(forTimeInterval: 3)
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let found = tree()
            if has(found, Seen.pairingScreen) {
                dump("unpaired")
                return
            }
            if let screen = [Seen.listScreen, Seen.needsScreen].first(where: { has(found, $0) }) {
                let failure = screen == Seen.listScreen ? Seen.listFailure : Seen.needsFailure
                let retry = element(Seen.retry(failure))
                if has(found, Seen.retry(failure)) && retry.exists {
                    retry.tap()
                } else {
                    pull(screen)
                }
            } else {
                let back = app.navigationBars.buttons.element(boundBy: 0)
                if back.exists { back.tap() }
            }
            Thread.sleep(forTimeInterval: 2)
        }
        missing("unpaired")
    }

    // MARK: The alert (Phase 316.5)

    /// iOS's alert question, if it comes within `seconds`: what it says, and
    /// the press. It comes only when the Mac said it can send. Answers whether
    /// it was asked (and so needs no more watching).
    @discardableResult
    private func notifications(within seconds: TimeInterval, late: Bool = false) -> Bool {
        let question = springboard.alerts.firstMatch
        guard question.waitForExistence(timeout: seconds) else {
            if !late { lines.emit(["step": "notifications", "asked": false]) }
            return false
        }
        let buttons = question.buttons.allElementsBoundByIndex.map(\.label)
        var asked: [String: Any] = ["step": "notifications", "asked": true, "title": question.label, "buttons": buttons]
        if late { asked["late"] = true }
        lines.emit(asked)
        let labels = allowNotifications ? ["Allow"] : ["Don\u{2019}t Allow", "Don't Allow"]
        guard let label = labels.first(where: { question.buttons[$0].exists }) else {
            lines.emit(["step": "notifications", "answered": NSNull()])
            return true
        }
        question.buttons[label].tap()
        lines.emit(["step": "notifications", "answered": allowNotifications ? "allow" : "deny"])
        return true
    }

    /// Home, `ready-for-alert`, the banner tapped, and where the app went.
    /// `cold` ends the app first, so the tap is what launches it.
    private func alert(_ name: String, cold: Bool) {
        if cold {
            app.terminate()
            _ = app.wait(for: .notRunning, timeout: 10)
        } else {
            home()
        }
        lines.emit(["step": "ready-for-alert", "name": name, "cold": cold])
        guard let banner = findBanner(within: wait) else {
            lines.emit(["step": "banner", "name": name, "label": NSNull()])
            return missing(name)
        }
        lines.emit(["step": "banner", "name": name, "label": banner.found.label, "via": banner.via])
        tapSpringboard(banner.found.frame)
        let foreground = app.wait(for: .runningForeground, timeout: 30)
        lines.emit(["step": "opened", "name": name, "cold": cold, "foreground": foreground, "state": Int(app.state.rawValue)])
        guard foreground, poll({ settled($0) }) else { return missing(name) }
        // A session the Mac no longer has goes back to the list, which says so
        // once its own read answers: give it that read before reading.
        Thread.sleep(forTimeInterval: 3)
        _ = poll { settled($0) }
        // Phase 337.1: a live session's alert opens its Terminal; the reads
        // the alert taps make are Catch Me Up's, so its icon is pressed first
        // (`toCatchUpIfTerminal`, which leaves a list or Catch Me Up alone).
        toCatchUpIfTerminal(for: name)
        dump(name)
    }

    /// A delivered alert that must NOT show: Home, `ready-for-alert`, and
    /// `seconds` of looking. The app is brought back after.
    private func noBanner(seconds: TimeInterval) {
        home()
        lines.emit(["step": "ready-for-alert", "name": "no-banner", "cold": false])
        let banner = findBanner(within: seconds, center: false)
        lines.emit(["step": "banner", "name": "no-banner", "label": banner.map { $0.found.label as Any } ?? NSNull()])
        app.activate()
        _ = app.wait(for: .runningForeground, timeout: 30)
        _ = poll { settled($0) }
        dump("no-banner")
    }

    /// End the app and launch it again, still paired, with another alert
    /// address, and read the list once the launch's own check has run.
    private func relaunch(token: String) {
        app.terminate()
        _ = app.wait(for: .notRunning, timeout: 10)
        var arguments = ["-TortieDebugStill"]
        if let endpoint { arguments += ["-TortieDebugDoorEndpoint", endpoint] }
        arguments += ["-TortieDebugPushToken", token]
        app.launchArguments = arguments
        app.launch()
        // Since Phase 316.6 the app opens on the Needs input tab.
        guard poll({ found in settledList(found) }) else { return missing("relaunch") }
        Thread.sleep(forTimeInterval: 3)
        dump("relaunch")
    }

    /// Home, and the app out of the foreground, whichever background state
    /// iOS puts it in (suspended or not).
    private func home() {
        XCUIDevice.shared.press(.home)
        let deadline = Date().addingTimeInterval(10)
        while app.state == .runningForeground && Date() < deadline {
            Thread.sleep(forTimeInterval: 0.25)
        }
    }

    /// A screen the app settles on after a tap: the session read, or the list.
    private func settled(_ found: [Found]) -> Bool {
        sessionSettled(found) || settledList(found)
    }

    /// Either list tab, read: since Phase 316.6 an alert's tap selects the
    /// Needs input tab, so the list it lands on is that tab's.
    private func settledList(_ found: [Found]) -> Bool {
        (has(found, Seen.needsScreen) && !has(found, Seen.needsLoading))
            || (has(found, Seen.listScreen) && !has(found, Seen.listLoading))
    }

    /// The Sessions tab's list is the screen on top.
    private func onSessionsList() -> Bool {
        let found = tree()
        return has(found, Seen.listScreen) && !onSessionPage(found)
    }

    /// Tortie's banner in SpringBoard, looked for four times a second in ONE
    /// snapshot each time: the short look iOS draws a banner as, or an element
    /// whose label begins `Tortie,` (the app's name, then what it says), and
    /// never the app's icon, whose label is the app's name too. With none by
    /// the end, Notification Center, once.
    private func findBanner(within seconds: TimeInterval, center: Bool = true) -> (found: Found, via: String)? {
        let deadline = Date().addingTimeInterval(seconds)
        repeat {
            if let found = bannerElement() { return (found, "banner") }
            Thread.sleep(forTimeInterval: 0.25)
        } while Date() < deadline
        guard center else { return nil }
        // Notification Center: a drag down from the top edge.
        let top = springboard.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.001))
        let down = springboard.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.6))
        top.press(forDuration: 0.1, thenDragTo: down)
        let later = Date().addingTimeInterval(5)
        repeat {
            if let found = bannerElement() { return (found, "center") }
            Thread.sleep(forTimeInterval: 0.25)
        } while Date() < later
        return nil
    }

    private func bannerElement() -> Found? {
        guard let root = try? springboard.snapshot() else { return nil }
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            let named = node.identifier == "NotificationShortLookView" || node.label.lowercased().hasPrefix("tortie,")
            if named, node.elementType != .icon, node.frame.width > 0, node.frame.height > 0 {
                return Found(id: node.identifier, label: node.label, frame: node.frame)
            }
            stack.append(contentsOf: node.children.reversed())
        }
        return nil
    }

    /// A press at the middle of a frame SpringBoard drew.
    private func tapSpringboard(_ frame: CGRect) {
        springboard.coordinate(withNormalizedOffset: .zero)
            .withOffset(CGVector(dx: frame.midX, dy: frame.midY))
            .tap()
    }

    // MARK: The tabs, the answer, Settings and Unpair (Phase 316.6)

    /// A tab's button, by its label: the tab bar's own, or, where iOS 26's
    /// glass bar is not reported as a tab bar, the lowest button with that
    /// label (never a back button, which can carry the list's title too).
    private func tabButton(_ label: String) -> XCUIElement? {
        let inBar = app.tabBars.buttons[label]
        if inBar.waitForExistence(timeout: 3) { return inBar }
        let named = app.buttons.matching(NSPredicate(format: "label == %@", label)).allElementsBoundByIndex.filter { $0.exists }
        return named.max(by: { $0.frame.minY < $1.frame.minY })
    }

    /// Tap a tab by its label; answers whether there was one to tap.
    @discardableResult
    private func selectTab(_ label: String) -> Bool {
        guard let button = tabButton(label) else { return false }
        button.tap()
        return true
    }

    /// The Needs input button's badge, as XCUITest reports it: the button's
    /// label and its value, raw, the labels of every element inside it, and
    /// the system's version. The probe reads the number from the value, else
    /// from a label inside that is only a number; on iOS 26, whose tab bar
    /// gives XCUITest an empty value while UIKit draws the badge (the
    /// verifier's own read of the UITabBar, 2026-10-01), a badge it cannot
    /// read is UNREADABLE, never a pass and never a failure.
    private func badge() {
        let system = UIDevice.current.systemVersion
        guard let button = tabButton(Seen.tabNeedsInput) else {
            lines.emit(["step": "badge", "label": NSNull(), "value": NSNull(), "inside": [String](), "system": system, "found": false])
            return
        }
        let inside = button.descendants(matching: .any).allElementsBoundByIndex.map(\.label).filter { !$0.isEmpty }
        lines.emit(["step": "badge", "label": button.label, "value": (button.value as? String).map { $0 as Any } ?? NSNull(), "inside": inside, "system": system, "found": true])
    }

    /// `tab:<needs|sessions|settings>`: the bar's button tapped, its screen
    /// waited for, a dump named `tab-<name>`, and the badge read.
    private func tab(_ name: String) {
        let pick: (label: String, screen: String)?
        switch name {
        case "needs": pick = (Seen.tabNeedsInput, Seen.needsScreen)
        case "sessions": pick = (Seen.tabSessions, Seen.listScreen)
        case "settings": pick = (Seen.tabSettings, Seen.settingsScreen)
        default: pick = nil
        }
        guard let pick else { return missing("tab-" + name) }
        lines.emit(["step": "tab-before", "name": name])
        guard selectTab(pick.label) else { return missing("tab-" + name) }
        // Sessions keeps its place: a session pushed on it is on top again.
        guard poll({ found in
            has(found, pick.screen) || (name == "sessions" && onSessionPage(found))
        }) else { return missing("tab-" + name) }
        _ = poll { found in !has(found, Seen.needsLoading) && !has(found, Seen.listLoading) && !has(found, Seen.sessionLoading) }
        Thread.sleep(forTimeInterval: 1)
        dump("tab-" + name)
        badge()
    }

    /// The screen on top scrolled to its end, the tab bar's frame printed, and
    /// a dump named `bar`, so the probe can hold the screen's last element at
    /// or above the bar's top (T2d).
    private func bar() {
        let found = tree()
        guard let top = [Seen.catchUpScreen, Seen.sessionScreen, Seen.settingsScreen, Seen.listScreen, Seen.needsScreen].first(where: { has(found, $0) }) else {
            return missing("bar")
        }
        let screen = element(top)
        var last = ""
        for _ in 0..<12 {
            screen.swipeUp()
            Thread.sleep(forTimeInterval: 0.6)
            let now = tree().filter { !$0.id.isEmpty }.map { "\($0.id)@\(Int($0.frame.maxY))" }.joined(separator: ",")
            if now == last { break }
            last = now
        }
        var frame: CGRect?
        var via = "none"
        let bars = app.tabBars.firstMatch
        if bars.exists {
            frame = bars.frame
            via = "tabBar"
        } else {
            let buttons = [Seen.tabNeedsInput, Seen.tabSessions, Seen.tabSettings].compactMap(tabButton)
            if !buttons.isEmpty {
                frame = buttons.map(\.frame).reduce(buttons[0].frame) { $0.union($1) }
                via = "buttons"
            }
        }
        let f = frame ?? .zero
        lines.emit(["step": "bar", "screen": top, "via": via, "frame": frame == nil ? NSNull() : [f.origin.x, f.origin.y, f.size.width, f.size.height].map { Double($0) }])
        dump("bar")
    }

    /// On a conversation: from the newest turn toward the oldest, every `md-`
    /// element's identifier, label and first frame, and every link's label,
    /// the turn and block it sits in and its frame. One line, `markdown`.
    private func markdown() {
        guard toCatchUp(for: "markdown") else { return missing("markdown") }
        var elements: [String: [String: Any]] = [:]
        var links: [String: [String: Any]] = [:]
        var quiet = 0
        var lastCount = -1
        let scroll = element(Seen.catchUpScreen).scrollViews.firstMatch
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            walkAnswers { node, turn, block in
                let f = node.frame
                let frame = [f.origin.x, f.origin.y, f.size.width, f.size.height].map { $0.isFinite ? Double($0) : -1 }
                if node.identifier.hasPrefix(Seen.md), elements[node.identifier] == nil {
                    elements[node.identifier] = ["id": node.identifier, "label": node.label, "frame": frame]
                }
                if node.elementType == .link {
                    let key = (turn ?? "?") + "|" + node.label
                    if links[key] == nil {
                        links[key] = ["label": node.label, "turn": turn.map { $0 as Any } ?? NSNull(), "md": block.map { $0 as Any } ?? NSNull(), "frame": frame]
                    }
                }
            }
            let found = tree()
            if has(found, Seen.catchUpFailure) || has(found, Seen.catchUpOlderLine) { break }
            if !has(found, Seen.catchUpOlder) {
                quiet = elements.count == lastCount ? quiet + 1 : 0
                if quiet >= 3 { break }
            }
            lastCount = elements.count
            if scroll.exists { scroll.swipeDown() }
            Thread.sleep(forTimeInterval: 0.6)
        }
        lines.emit([
            "step": "markdown",
            "elements": elements.keys.sorted().compactMap { elements[$0] },
            "links": links.keys.sorted().compactMap { links[$0] }
        ])
        dump("markdown")
    }

    /// Every node of one snapshot, with the nearest `turn-<i>` and `md-` block
    /// identifiers above it (a link inside a Text has no identifier of its own).
    private func walkAnswers(_ visit: (XCUIElementSnapshot, String?, String?) -> Void) {
        guard let root = try? app.snapshot() else { return }
        var stack: [(XCUIElementSnapshot, String?, String?)] = [(root, nil, nil)]
        while let item = stack.popLast() {
            let (node, turnAbove, blockAbove) = item
            var turn = turnAbove
            var block = blockAbove
            if let i = index(node.identifier, after: Seen.turn) { turn = String(i) }
            if node.identifier.hasPrefix(Seen.md) { block = node.identifier }
            visit(node, turn, block)
            for child in node.children.reversed() { stack.append((child, turn, block)) }
        }
    }

    /// `link:<label>`: the link with those words brought into view and
    /// tapped, then the alert's title and presses printed. While XCUITest
    /// knows where the link is, each swipe goes TOWARD it (the fix round: the
    /// first build swiped blind, 60 one way then 60 the other, and on iOS 26.3
    /// never reached a link the markdown step had read 3,600 points up); while
    /// it does not, toward the top, then back. A link it cannot bring into view
    /// is said as that, `reached: false`, and the drive goes on.
    private func link(_ label: String) {
        guard toCatchUp(for: "link") else { return missing("link") }
        linkUnreached = false
        let target = app.links[label]
        let scroll = element(Seen.catchUpScreen).scrollViews.firstMatch
        var tries = 0
        var blind = 0
        while !(target.exists && target.isHittable) && tries < 160 && scroll.exists {
            let view = scroll.frame
            if target.exists && target.frame.height > 0 {
                if target.frame.midY < view.midY { scroll.swipeDown(velocity: .slow) } else { scroll.swipeUp(velocity: .slow) }
            } else {
                if blind < 60 { scroll.swipeDown() } else { scroll.swipeUp() }
                blind += 1
            }
            Thread.sleep(forTimeInterval: 0.5)
            tries += 1
        }
        guard target.exists && target.isHittable else {
            linkUnreached = true
            lines.emit(["step": "link", "label": label, "found": target.exists, "reached": false, "swipes": tries])
            dump("link-unreached")
            return
        }
        target.tap()
        let alert = app.alerts.firstMatch
        guard alert.waitForExistence(timeout: 10) else {
            lines.emit(["step": "link", "label": label, "found": true, "alert": NSNull(), "state": Int(app.state.rawValue)])
            return
        }
        let texts = alert.staticTexts.allElementsBoundByIndex.map(\.label)
        lines.emit(["step": "link", "label": label, "found": true, "alert": ["title": alert.label, "texts": texts, "buttons": alert.buttons.allElementsBoundByIndex.map(\.label)]])
    }

    /// A press in the link's alert, and whether Tortie is still in front.
    private func linkPress(_ press: String, step: String) {
        if linkUnreached {
            lines.emit(["step": step, "skipped": "the link before it could not be brought into view"])
            return
        }
        let alert = app.alerts.firstMatch
        guard alert.waitForExistence(timeout: 5), alert.buttons[press].exists else { return missing(step) }
        alert.buttons[press].tap()
        Thread.sleep(forTimeInterval: 1)
        lines.emit(["step": step, "state": Int(app.state.rawValue), "alertGone": !app.alerts.firstMatch.exists])
    }

    /// Open, then up to 10 seconds for Safari to come forward; its state
    /// printed, Safari ended, Tortie brought back.
    private func linkOpen() {
        if linkUnreached {
            lines.emit(["step": "link-open", "skipped": "the link before it could not be brought into view"])
            return
        }
        let alert = app.alerts.firstMatch
        guard alert.waitForExistence(timeout: 5), alert.buttons[Seen.openPress].exists else { return missing("link-open") }
        alert.buttons[Seen.openPress].tap()
        let safari = XCUIApplication(bundleIdentifier: Seen.safari)
        let forward = safari.wait(for: .runningForeground, timeout: 10)
        lines.emit(["step": "link-open", "safari": Int(safari.state.rawValue), "forward": forward, "tortie": Int(app.state.rawValue)])
        if safari.state != .notRunning { safari.terminate() }
        app.activate()
        _ = app.wait(for: .runningForeground, timeout: 30)
        _ = poll { has($0, Seen.catchUpScreen) }
        dump("link-open")
    }

    /// The Settings tab, read whole.
    private func settings() {
        guard selectTab(Seen.tabSettings), poll({ has($0, Seen.settingsScreen) }) else { return missing("settings") }
        // What iOS allows is read on appear: a moment for it to be drawn.
        Thread.sleep(forTimeInterval: 2)
        dump("settings")
    }

    /// Unpair's question: shown, read, and answered with `press`.
    private func unpair(press: String, step: String) {
        if !has(tree(), Seen.settingsScreen) { _ = selectTab(Seen.tabSettings) }
        let button = element(Seen.settingsUnpair)
        guard button.waitForExistence(timeout: 10) else { return missing(step) }
        var tries = 0
        while !button.isHittable && tries < 6 {
            element(Seen.settingsScreen).swipeUp()
            tries += 1
        }
        button.tap()
        // An action sheet on iOS 18; iOS 26 may draw the question another
        // way, so an alert is tried, then the presses themselves.
        var via = "sheet"
        var container: XCUIElement? = [app.sheets.firstMatch, app.alerts.firstMatch].first { $0.waitForExistence(timeout: 5) }
        if container?.elementType == .alert { via = "alert" }
        if container == nil, app.buttons[press].waitForExistence(timeout: 3) {
            container = app
            via = "app"
        }
        guard let sheet = container else { return missing(step) }
        let texts = via == "app" ? [] : sheet.staticTexts.allElementsBoundByIndex.map(\.label)
        let buttons = via == "app" ? [Seen.unpairPress, Seen.cancelPress].filter { app.buttons[$0].exists } : sheet.buttons.allElementsBoundByIndex.map(\.label)
        lines.emit(["step": "unpair-sheet", "for": step, "via": via, "title": via == "app" ? NSNull() : sheet.label as Any, "texts": texts, "buttons": buttons])
        guard sheet.buttons[press].exists else { return missing(step) }
        // Phase 317: when Unpair is pressed and when Pairing is drawn, by the
        // clock, so the probe reads how long Unpair took beside the parent's.
        if press == Seen.unpairPress { lines.emit(["step": "unpair-pressed", "for": step, "at": Date().timeIntervalSince1970 * 1000]) }
        sheet.buttons[press].tap()
        if press == Seen.unpairPress {
            guard poll({ has($0, Seen.pairingScreen) }) else { return missing(step) }
            lines.emit(["step": "unpair-landed", "for": step, "at": Date().timeIntervalSince1970 * 1000])
        } else {
            _ = poll { has($0, Seen.settingsScreen) && !$0.isEmpty }
            Thread.sleep(forTimeInterval: 1)
        }
        dump(step)
    }

    /// End the app and launch it again with the carried seams and NO forget
    /// seam and no code: what the Keychain kept decides the first screen.
    private func relaunchKeep() {
        app.terminate()
        _ = app.wait(for: .notRunning, timeout: 10)
        app.launchArguments = carried
        app.launch()
        guard poll({ found in has(found, Seen.pairingScreen) || settledList(found) }) else { return missing("relaunch-keep") }
        Thread.sleep(forTimeInterval: 2)
        dump("relaunch-keep")
    }

    /// Nothing pressed for `seconds`, bracketed by two lines, so the probe can
    /// count what the app sends while nobody touches it (U1's 20 s).
    private func idle(seconds: TimeInterval) {
        // Phase 337.1: a Terminal polls while it is up; the idle reading is
        // made where the session page's was, on Catch Me Up.
        toCatchUpIfTerminal(for: "idle")
        lines.emit(["step": "idle-start", "seconds": seconds])
        Thread.sleep(forTimeInterval: seconds)
        lines.emit(["step": "idle-end"])
    }

    // MARK: Phase 317: End and End these

    /// What an End step does once the owner check is up and the probe answered.
    private enum AfterAuth {
        /// The screen reads again; dumped as the step.
        case reread
        /// iOS's prompt cancelled after a failed match.
        case cancel
        /// Home at once, 10 s away, then back.
        case home
        /// The app ended at once, launched again and the session opened.
        case kill(String)
        /// Phase 333.4: iOS's passcode field found where iOS draws it, the
        /// prompt read once, these digits typed, then exactly `reread`.
        case passcode(String)
    }

    /// The digits an `end-passcode:` step carries: four to six ASCII digits,
    /// the lengths of a numeric passcode, or nil, and the step is unknown.
    static func passcodeDigits(_ text: String) -> String? {
        guard (4...6).contains(text.count), text.allSatisfy({ $0.isASCII && $0.isNumber }) else { return nil }
        return text
    }

    /// The probe's file `name` in P316_ACKS, waited for up to `seconds`.
    private func ack(_ name: String, within seconds: TimeInterval = 90) -> Bool {
        guard let acks else { return false }
        let path = (acks as NSString).appendingPathComponent(name)
        let deadline = Date().addingTimeInterval(seconds)
        while Date() < deadline {
            if FileManager.default.fileExists(atPath: path) { return true }
            Thread.sleep(forTimeInterval: 0.05)
        }
        return FileManager.default.fileExists(atPath: path)
    }

    private func frameOf(_ f: CGRect) -> [Double] {
        [f.origin.x, f.origin.y, f.size.width, f.size.height].map { $0.isFinite ? Double($0) : -1 }
    }

    /// The End bar as drawn: its frame and the tab bar's, the row's glyphs (an
    /// image's name, never a word), whether it can be pressed, its line, and
    /// what the owner check answered (`kind`).
    ///
    /// The glyph sits BESIDE the press since the fix round (the press is a
    /// plain button, so it reads off when it is off), so it is read off the
    /// bar. `kind` is read back from what the bar drew, which on an offered
    /// row is `kind()` exactly: the Face ID or Touch ID mark, the lock on a
    /// row that can be pressed (the passcode), or the lock on a row drawn off
    /// with the passcode line (no passcode at all).
    ///
    /// PHASE 337 MOVED END TO THE TOP RIGHT (the fix round of 2026-10-06):
    /// there is no bar to read the glyph off, so the glyph is read from ONE
    /// snapshot by its own identifier's prefix (`session-end-glyph-<name>`),
    /// and the navigation bar's frame is printed beside End's so the probe
    /// places End inside it. `bar` stays in the line, null on this build and
    /// a frame on a parent's.
    ///
    /// PHASE 337.3 PUT THE TERMINAL'S END IN ITS ⋯ MENU (build/p3373/SPEC.md
    /// section 7.3): on the Terminal the menu is OPENED and read, `row` is the
    /// ⋯'s frame, `enabled` the End item's, `glyphs` the owner check's image
    /// the open menu holds and `line` the Terminal's `session-end-line`, so
    /// nothing is read from a closed menu, where it would pass vacuously. The
    /// menu is put away again unless `keepOpen` (End is pressed next), and the
    /// reading is answered. On Catch Me Up End is its top bar's, as before.
    @discardableResult
    private func emitBar(_ step: String, keepOpen: Bool = false) -> MenuRead? {
        if faceOf(tree()) == "terminal" { return emitMenuBar(step, keepOpen: keepOpen) }
        let bar = element(Seen.sessionEndBar)
        let row = element(Seen.sessionEnd)
        let tabBar = app.tabBars.firstMatch
        let nav = app.navigationBars.firstMatch
        let line = element(Seen.sessionEndLine)
        var seenGlyph = Set<String>()
        let glyphs: [[String: String]] = tree()
            .filter { $0.id.hasPrefix(Seen.sessionEndGlyph) && seenGlyph.insert($0.id).inserted }
            .map { ["id": $0.id, "label": $0.label] }
        let glyph = glyphs.first?["id"] ?? ""
        let enabled = row.exists ? row.isEnabled : false
        let kind: String
        if glyph.hasSuffix("-faceid") {
            kind = "faceID"
        } else if glyph.hasSuffix("-touchid") {
            kind = "touchID"
        } else if glyph.hasSuffix("-lock") {
            kind = enabled ? "passcode" : "none"
        } else if glyph.hasSuffix("-lock.open") {
            // Phase 333.3: the sample's End on an iPhone with no passcode.
            kind = "unasked"
        } else {
            kind = "unread"
        }
        lines.emit([
            "step": "end-bar",
            "for": step,
            "face": faceOf(tree()),
            "via": "top",
            "bar": bar.exists ? frameOf(bar.frame) as Any : NSNull(),
            "nav": nav.exists ? frameOf(nav.frame) as Any : NSNull(),
            "row": row.exists ? frameOf(row.frame) as Any : NSNull(),
            "enabled": row.exists ? row.isEnabled as Any : NSNull(),
            "tabBar": tabBar.exists ? frameOf(tabBar.frame) as Any : NSNull(),
            "glyphs": glyphs,
            "glyph": glyph,
            "kind": kind,
            "line": line.exists ? line.label as Any : NSNull()
        ])
        return nil
    }

    /// `emitBar` on the Terminal (Phase 337.3): the ⋯ opened and read.
    private func emitMenuBar(_ step: String, keepOpen: Bool) -> MenuRead {
        let read = openTerminalMenu(for: step)
        let bar = element(Seen.sessionEndBar)
        let menu = menuButton()
        let nav = app.navigationBars.firstMatch
        let tabBar = app.tabBars.firstMatch
        let line = element(Seen.sessionEndLine)
        let enabled = read.end?.enabled
        let kind: String
        switch read.glyph {
        case "faceid": kind = "faceID"
        case "touchid": kind = "touchID"
        case "lock": kind = enabled == true ? "passcode" : "none"
        // Phase 333.3: the sample's End on an iPhone with no passcode.
        case "lock.open": kind = "unasked"
        default: kind = "unread"
        }
        lines.emit([
            "step": "end-bar",
            "for": step,
            "face": "terminal",
            "via": "menu",
            "opened": read.opened,
            "bar": bar.exists ? frameOf(bar.frame) as Any : NSNull(),
            "nav": nav.exists ? frameOf(nav.frame) as Any : NSNull(),
            "row": menu.exists ? frameOf(menu.frame) as Any : NSNull(),
            "endItem": read.end.map(itemLine) ?? NSNull(),
            "enabled": enabled.map { $0 as Any } ?? NSNull(),
            "tabBar": tabBar.exists ? frameOf(tabBar.frame) as Any : NSNull(),
            "glyphs": read.glyphs,
            "glyph": read.glyph,
            "kind": kind,
            "line": line.exists ? line.label as Any : NSNull()
        ])
        if !keepOpen { closeTerminalMenu(for: step) }
        return read
    }

    /// A confirmation, drawn as a sheet, an alert or loose buttons: read whole,
    /// then the press `pick` names pressed. Answers that press, or nil.
    private func confirmDialog(for step: String, pick: ([String]) -> String?) -> String? {
        var via = "sheet"
        var container: XCUIElement? = [app.sheets.firstMatch, app.alerts.firstMatch].first { $0.waitForExistence(timeout: 5) }
        if container?.elementType == .alert { via = "alert" }
        if container == nil {
            container = app
            via = "app"
        }
        guard let sheet = container else { return nil }
        let texts = via == "app" ? [] : sheet.staticTexts.allElementsBoundByIndex.map(\.label)
        let buttons = sheet.buttons.allElementsBoundByIndex.map(\.label)
        lines.emit(["step": "end-dialog", "for": step, "via": via, "title": via == "app" ? NSNull() : sheet.label as Any, "texts": texts, "buttons": via == "app" ? [] : buttons])
        guard let press = pick(buttons), sheet.buttons[press].exists else { return nil }
        sheet.buttons[press].tap()
        return press
    }

    /// iOS's first-use question about Face ID, accepted through SpringBoard.
    /// The question is found BY ITS OWN LABEL (it asks to allow Face ID), its
    /// allowing press read by label, and after the press THAT alert, found
    /// again by its label, is waited for up to 5 seconds to leave. The tests
    /// round: the step held `alerts.firstMatch`, a query that re-resolves, so
    /// on iOS 18.3 it found the Face ID prompt that follows Allow at once,
    /// read the question as still up, and the floor's End sent no match.
    /// Answers false when the question was still up after the press: the
    /// owner check behind it is not what the probe would answer, so the step
    /// stops there (the probe grades that UNREADABLE, never a failure).
    private func acceptFaceIDQuestion(for step: String) -> Bool {
        var found: (root: XCUIApplication, title: String)?
        let deadline = Date().addingTimeInterval(5)
        while found == nil && Date() < deadline {
            for root in [springboard, app] {
                let first = root.alerts.firstMatch
                if first.exists, Self.isFaceIDQuestion(first.label) {
                    found = (root, first.label)
                    break
                }
            }
            if found == nil { Thread.sleep(forTimeInterval: 0.1) }
        }
        guard let found else {
            lines.emit(["step": "faceid-permission", "for": step, "seen": false, "drew": promptLabels()])
            return true
        }
        // THE question, by its label, and never whatever alert comes next.
        let question = found.root.alerts.matching(NSPredicate(format: "label == %@", found.title)).firstMatch
        let buttons = question.buttons.allElementsBoundByIndex.map(\.label)
        let allow = Seen.faceIDAllow.first { question.buttons[$0].exists }
        lines.emit(["step": "faceid-permission", "for": step, "seen": true, "title": found.title, "buttons": buttons, "pressed": allow.map { $0 as Any } ?? NSNull()])
        guard let allow else {
            lines.emit(["step": "faceid-permission", "for": step, "stillUp": true])
            return false
        }
        // The question settled before the press: its press hittable, then a
        // moment for its presentation (the tests round's floor run pressed
        // Allow 0.2 s after the question was first seen, and it stayed up).
        let press = question.buttons[allow]
        let settle = Date().addingTimeInterval(2)
        while !press.isHittable && Date() < settle { Thread.sleep(forTimeInterval: 0.1) }
        Thread.sleep(forTimeInterval: 0.5)
        // Pressed, then THAT question waited on to leave; pressed again while
        // it stays, at most three presses, each one printed.
        var presses = 0
        var left = false
        while presses < 3 && !left {
            if question.exists && press.exists { press.tap() }
            presses += 1
            let until = Date().addingTimeInterval(5)
            while question.exists && Date() < until { Thread.sleep(forTimeInterval: 0.1) }
            left = !question.exists
            lines.emit(["step": "faceid-permission", "for": step, "press": presses, "left": left, "after": promptLabels(), "appState": Int(app.state.rawValue)])
        }
        if !left {
            lines.emit(["step": "faceid-permission", "for": step, "stillUp": true])
            return false
        }
        return true
    }

    /// Phase 333.4: what iOS's passcode prompt says, read from ONE snapshot
    /// of the surface that draws it: every element's label in the tree's
    /// order, the keyboard's keys left out, whitespace-only labels skipped,
    /// at most 40. A snapshot that cannot be taken reads as no text.
    static func promptTexts(_ root: XCUIApplication) -> [String] {
        guard let snapshot = try? root.snapshot() else { return [] }
        var texts: [String] = []
        var stack: [XCUIElementSnapshot] = [snapshot]
        while texts.count < 40, let node = stack.popLast() {
            if node.elementType == .keyboard || node.elementType == .key { continue }
            let label = node.label.trimmingCharacters(in: .whitespacesAndNewlines)
            if !label.isEmpty { texts.append(node.label) }
            stack.append(contentsOf: node.children.reversed())
        }
        return texts
    }

    /// iOS's first-use question asks to allow Face ID; the prompt that
    /// follows it does not ask to allow anything.
    static func isFaceIDQuestion(_ label: String) -> Bool {
        label.contains("Face ID") && label.range(of: "allow", options: .caseInsensitive) != nil
    }

    /// Every alert SpringBoard draws now, by label, with its buttons' labels:
    /// what iOS put up, read rather than assumed. SpringBoard ALONE: iOS's own
    /// questions and prompts are drawn there, and asking the app for its
    /// alerts needs the app's main thread, which on the iOS 18.3 floor was
    /// busy for 30 s while the owner check was up, and that query ended the
    /// whole drive (the tests round's floor run).
    private func promptLabels() -> [[String: Any]] {
        springboard.alerts.allElementsBoundByIndex.filter(\.exists).map { alert in
            ["in": "springboard", "label": alert.label, "buttons": alert.buttons.allElementsBoundByIndex.map(\.label)]
        }
    }

    /// End on the session on screen: the bar read, the Mac's confirmation read
    /// and pressed, iOS's first-use question accepted, then `end-auth-up`
    /// printed once the owner check is up, and the probe's answer waited for
    /// (`auth-<seq>`). What follows is `after`'s.
    private func end(step: String, after: AfterAuth) {
        // Phase 337.3: on the Terminal End is the ⋯ menu's End session…; on
        // Catch Me Up it is the top bar's End, as before.
        guard poll({ (self.has($0, Seen.sessionEnd) || self.has($0, Seen.terminalMenu)) && !self.has($0, Seen.sessionLoading) }) else { return missing(step) }
        let onTerminal = faceOf(tree()) == "terminal"
        if onTerminal {
            let read = emitBar(step, keepOpen: true)
            guard let item = read?.end else {
                if read?.opened == true { closeTerminalMenu(for: step) }
                return missing(step)
            }
            item.element.tap()
        } else {
            emitBar(step)
            element(Seen.sessionEnd).tap()
        }
        guard confirmDialog(for: step, pick: { labels in labels.first { $0 != Seen.cancelPress && !$0.isEmpty } }) != nil else { return missing(step) }
        guard acceptFaceIDQuestion(for: step) else { return missing(step) }
        let confirming = element(Seen.endConfirming).waitForExistence(timeout: 10)
        let seq = lines.emit(["step": "end-auth-up", "for": step, "confirming": confirming])
        let answered = ack("auth-\(seq)")
        lines.emit(["step": "end-auth-answered", "for": step, "acked": answered])
        switch after {
        case .passcode(let digits):
            // Phase 333.4 (build/p3334/SPEC.md section 3 F4, section 5.5.1).
            // With nothing enrolled iOS asks for the device's passcode. On
            // iOS 18.3 CoreAuthUI draws the prompt in the foreground; on 26.3
            // SpringBoard holds a secure field and CoreAuthUI does not run.
            // The field is looked for in that order, for up to 10 s in all,
            // by XCUITest's own wait on ONE query per surface. The prompt is
            // read ONCE, through a snapshot: never element by element by
            // index (that raced the prompt's own teardown in the spec step's
            // first drive and failed the test), and never by a loop of
            // snapshots (the spec step's 0.5 s loop is the shape that drew
            // F3's crash inside XCUITest twice).
            let coreAuth = XCUIApplication(bundleIdentifier: "com.apple.CoreAuthUI")
            let deadline = Date().addingTimeInterval(10)
            var surface: (name: String, root: XCUIApplication, field: XCUIElement)?
            if coreAuth.state != .notRunning {
                let field = coreAuth.secureTextFields.firstMatch
                if field.waitForExistence(timeout: 10) { surface = ("coreAuth", coreAuth, field) }
            }
            if surface == nil {
                let field = springboard.secureTextFields.firstMatch
                if field.waitForExistence(timeout: max(0, deadline.timeIntervalSinceNow)) { surface = ("springboard", springboard, field) }
            }
            // What the prompt says, from the surface that holds the field, or
            // (no field) CoreAuthUI's when it runs and SpringBoard's when not;
            // `read` names which.
            let readName = surface?.name ?? (coreAuth.state != .notRunning ? "coreAuth" : "springboard")
            let readRoot = surface?.root ?? (readName == "coreAuth" ? coreAuth : springboard)
            lines.emit([
                "step": "passcode-prompt", "for": step, "in": surface.map { $0.name as Any } ?? NSNull(),
                "read": readName, "texts": Self.promptTexts(readRoot), "field": surface != nil,
            ])
            if let surface {
                // The digits and Return; the line says typeText came back.
                surface.field.typeText(digits + "\n")
                lines.emit(["step": "passcode-typed", "for": step, "in": surface.name])
            }
            fallthrough
        case .reread:
            // End's press gone (the session ended) or its line drawn: the
            // bar's own question before Phase 337 moved End to the top right,
            // asked of the press, because a bar that is never drawn made it
            // true at once and EH write-late read the screen before the
            // phone's 15 s (the fix round of 2026-10-06).
            // Phase 337.3: on the Terminal End's press is inside the menu, so
            // its question is its marks beside the ⋯ (D24): neither the owner
            // check's nor the write's is drawn once End has ended its run.
            _ = poll { found in
                !self.has(found, Seen.endConfirming) && !self.has(found, Seen.endWriting) && self.onSessionPage(found)
                    && (onTerminal || !self.has(found, Seen.sessionEnd) || self.has(found, Seen.sessionEndLine))
            }
            Thread.sleep(forTimeInterval: 2)
            _ = poll { self.sessionSettled($0) }
            emitFace(step)
            dump(step)
            // End after the re-read, read by OPENING the menu (an ended
            // session's menu holds Catch Me Up alone), never from a closed one.
            if faceOf(tree()) == "terminal" {
                let after = openTerminalMenu(for: step + "-after")
                if after.opened { closeTerminalMenu(for: step + "-after") }
            }
        case .cancel:
            // What iOS drew after the failed match, read by its own labels
            // (the tests round: no Cancel was ever found, and no reading said
            // what was there instead).
            Thread.sleep(forTimeInterval: 1)
            lines.emit(["step": "faceid-after-nomatch", "for": step, "drew": promptLabels()])
            var pressed = false
            var gone = false
            var via = ""
            var seen: [String] = []
            var lineFirst = false
            let deadline = Date().addingTimeInterval(wait)
            while !pressed && Date() < deadline {
                // iOS may end its own prompt after the failed match: the End
                // line is drawn only once the owner check has answered.
                if has(tree(), Seen.sessionEndLine) {
                    lineFirst = true
                    break
                }
                for (name, root) in [("springboard", springboard), ("app", app)] {
                    // The press BY ITS LABEL, held as that query, never re-resolved onto another element.
                    let cancel = root.buttons.matching(NSPredicate(format: "label == %@", Seen.faceIDCancel)).firstMatch
                    guard cancel.exists, cancel.isHittable else { continue }
                    seen = root.alerts.firstMatch.exists ? root.alerts.firstMatch.buttons.allElementsBoundByIndex.map(\.label) : [Seen.faceIDCancel]
                    cancel.tap()
                    pressed = true
                    via = name
                    let until = Date().addingTimeInterval(5)
                    while cancel.exists && Date() < until { Thread.sleep(forTimeInterval: 0.1) }
                    gone = !cancel.exists
                    break
                }
                if !pressed { Thread.sleep(forTimeInterval: 0.25) }
            }
            lines.emit(["step": "faceid-cancel", "for": step, "found": pressed, "via": via, "gone": gone, "lineFirst": lineFirst, "buttons": seen])
            _ = poll { self.has($0, Seen.sessionEndLine) }
            dump(step)
        case .home:
            home()
            lines.emit(["step": "end-home-pressed", "state": Int(app.state.rawValue)])
            Thread.sleep(forTimeInterval: 10)
            app.activate()
            _ = app.wait(for: .runningForeground, timeout: 30)
            Thread.sleep(forTimeInterval: 3)
            _ = poll { self.sessionSettled($0) }
            emitFace(step)
            dump(step)
        case .kill(let id):
            app.terminate()
            _ = app.wait(for: .notRunning, timeout: 10)
            lines.emit(["step": "end-killed"])
            app.launchArguments = carried
            app.launch()
            guard poll({ found in self.settledList(found) }) else { return missing(step) }
            open(id, dumping: step)
        }
    }

    /// The End bar read on the session on screen, its row pressed if it can be,
    /// and whether a confirmation came: the hostile door's unreachable offer.
    private func endRead() {
        guard poll({ self.sessionSettled($0) }) else { return missing("end-read") }
        // Phase 337.1: read where the session page was read, on Catch Me Up.
        toCatchUpIfTerminal(for: "end-read")
        Thread.sleep(forTimeInterval: 1)
        emitBar("end-read")
        let row = element(Seen.sessionEnd)
        if row.exists && row.isHittable { row.tap() }
        let dialog = [app.sheets.firstMatch, app.alerts.firstMatch].contains { $0.waitForExistence(timeout: 2) }
        lines.emit(["step": "end-read-press", "dialog": dialog])
        dump("end-read")
    }

    /// E3: the probe unenrols Face ID (`unenrol-<seq>`), then the session is
    /// opened, so what the bar draws is what iOS answers now.
    private func endOff(_ sessionId: String) {
        let seq = lines.emit(["step": "ready-for-unenrol"])
        lines.emit(["step": "unenrolled", "acked": ack("unenrol-\(seq)")])
        open(sessionId, dumping: "end-off-open")
        guard onSessionPage(tree()) else { return }
        Thread.sleep(forTimeInterval: 1)
        if faceOf(tree()) == "terminal" {
            // Phase 337.3: the menu's End session…, read in the open menu and
            // pressed only when it can be; otherwise the menu is put away.
            let read = emitBar("end-off", keepOpen: true)
            if let item = read?.end, item.enabled, item.element.isHittable {
                item.element.tap()
            } else if read?.opened == true {
                closeTerminalMenu(for: "end-off")
            }
        } else {
            emitBar("end-off")
            let row = element(Seen.sessionEnd)
            if row.exists && row.isEnabled && row.isHittable { row.tap() }
        }
        let dialog = [app.sheets.firstMatch, app.alerts.firstMatch].contains { $0.waitForExistence(timeout: 2) }
        let prompt = springboard.alerts.firstMatch.waitForExistence(timeout: 2)
        lines.emit(["step": "end-off-press", "dialog": dialog, "prompt": prompt])
        if dialog, app.buttons[Seen.cancelPress].exists { app.buttons[Seen.cancelPress].tap() }
        dump("end-off")
    }

    /// Select on, and each of `ids` ticked, on the Sessions tab's list.
    private func select(_ ids: [String]) {
        if !onSessionsList() {
            _ = selectTab(Seen.tabSessions)
            var tries = 0
            while !onSessionsList() && tries < 6 {
                let back = app.navigationBars.buttons.element(boundBy: 0)
                if back.exists { back.tap() }
                Thread.sleep(forTimeInterval: 1)
                tries += 1
            }
        }
        // Phase 316.7: Select sits in the title, which scrolls with the lazy list.
        if !element(Seen.listSelect).exists { scrollToTop() }
        let press = element(Seen.listSelect)
        guard onSessionsList(), press.waitForExistence(timeout: 10) else { return missing("select") }
        press.tap()
        for id in ids {
            // Phase 316.7: the list is lazy, so each row is brought into view first.
            guard let row = reveal(Seen.row(id)) else { return missing("select") }
            row.tap()
            Thread.sleep(forTimeInterval: 0.3)
        }
        let ticked = ids.filter { element(Seen.rowSelect($0)).isSelected }
        // Phase 316.7: while End these takes taps, the Show control, the menu
        // and every project header are drawn off (SPEC section 6.4.5).
        lines.emit(["step": "select", "asked": ids, "ticked": ticked, "controls": controlsEnabled()])
        dump("select")
    }

    /// End these: the bar's press, the Mac sheet's confirmation read and
    /// pressed, iOS's first-use question accepted, `end-auth-up` and the
    /// probe's answer, then the run read to its end, or, with `homeAfter`,
    /// Home pressed at once when that row reads Ended.
    private func endThese(homeAfter first: String?) {
        let step = first == nil ? "end-these" : "end-these-home"
        let press = element(Seen.listEndSelected)
        guard press.waitForExistence(timeout: 10), press.isEnabled else { return missing(step) }
        press.tap()
        guard confirmDialog(for: step, pick: { labels in labels.first { $0.hasPrefix("End ") } }) != nil else { return missing(step) }
        guard acceptFaceIDQuestion(for: step) else { return missing(step) }
        // End these draws no mark of its own while iOS asks: the confirmation
        // is gone and no write has begun, so a moment for iOS's prompt.
        Thread.sleep(forTimeInterval: 1)
        let seq = lines.emit(["step": "end-auth-up", "for": step, "confirming": !has(tree(), Seen.batchHeading)])
        lines.emit(["step": "end-auth-answered", "for": step, "acked": ack("auth-\(seq)")])
        if let first {
            let deadline = Date().addingTimeInterval(wait)
            var label = ""
            while Date() < deadline {
                label = element(Seen.rowOutcome(first)).exists ? element(Seen.rowOutcome(first)).label : ""
                if label == "Ended" { break }
                Thread.sleep(forTimeInterval: 0.05)
            }
            home()
            lines.emit(["step": "end-these-home-pressed", "rowOne": label, "state": Int(app.state.rawValue)])
            Thread.sleep(forTimeInterval: 10)
            app.activate()
            _ = app.wait(for: .runningForeground, timeout: 30)
            Thread.sleep(forTimeInterval: 3)
        }
        _ = poll { self.has($0, Seen.batchDone) }
        let found = tree()
        var outcomes: [String: String] = [:]
        for item in found where item.id.hasPrefix("row-outcome-") {
            outcomes[String(item.id.dropFirst("row-outcome-".count))] = item.label
        }
        lines.emit(["step": "end-these", "for": step, "heading": find(found, Seen.batchHeading).map { $0.label as Any } ?? NSNull(), "outcomes": outcomes, "done": has(found, Seen.batchDone)])
        dump(step)
    }

    /// `Done` after End these, and the list read again.
    private func batchDone() {
        let done = element(Seen.batchDone)
        if done.waitForExistence(timeout: 10) { done.tap() }
        _ = poll { self.settledList($0) && !self.has($0, Seen.batchDone) }
        dump("batch-done")
    }

    // MARK: Phase 318: the reply

    /// A message's words, handed base64url (the step list is split on commas).
    private static func words(_ b64url: String) -> String? {
        var text = b64url.replacingOccurrences(of: "-", with: "+").replacingOccurrences(of: "_", with: "/")
        while text.count % 4 != 0 { text += "=" }
        guard let data = Data(base64Encoded: text) else { return nil }
        return String(data: data, encoding: .utf8)
    }

    /// The options as drawn: each press's place, label and whether it can be
    /// pressed, the note above them, the command line and the strip.
    private func replyReading() -> [String: Any] {
        let found = tree()
        var presses: [[String: Any]] = []
        for item in found {
            guard let n = index(item.id, after: Seen.sessionChoicePressPrefix) else { continue }
            presses.append(["n": n, "label": item.label, "enabled": element(item.id).isEnabled])
        }
        return [
            "presses": presses,
            "note": has(found, Seen.sessionChoicesNote),
            "strip": has(found, Seen.sessionMessageStrip),
            "command": find(found, Seen.sessionCommand).map { $0.label as Any } ?? NSNull(),
            "choices": found.filter { index($0.id, after: "session-choice-text-") != nil }.count
        ]
    }

    /// Prints `name` with `body` and waits for the probe's `reply-<seq>`.
    @discardableResult
    private func replyAck(_ name: String, _ body: [String: Any]) -> Bool {
        var object = body
        object["step"] = name
        let seq = lines.emit(object)
        let acked = ack("reply-\(seq)", within: 120)
        lines.emit(["step": name + "-acked", "acked": acked])
        return acked
    }

    /// Whether iOS is asking for Face ID, Touch ID or the passcode, or End's
    /// own confirming mark is drawn: a reply must never cause either.
    private func ownerCheckUp() -> Bool {
        if element(Seen.endConfirming).exists { return true }
        return springboard.alerts.allElementsBoundByIndex.contains { alert in
            let label = alert.label
            return label.contains("Face ID") || label.contains("Touch ID") || label.contains("Passcode")
        }
    }

    /// Press option `n`: the offer read, the probe told (it reads the agent's
    /// screen then), the press, and what the screen draws after it.
    private func replyPress(_ n: Int) {
        guard poll({ self.sessionSettled($0) }) else { return missing("reply-press") }
        Thread.sleep(forTimeInterval: 1)
        // Phase 337.1 (D19): the press is 318's `session-choice-press-<n>`
        // wherever it is drawn, which on a live session is the Terminal's tray.
        guard replyAck("reply-offer", ["for": "reply-press", "n": n, "reading": replyReading(), "face": faceOf(tree())]) else { return missing("reply-press") }
        let press = element(Seen.sessionChoicePress(n))
        guard press.exists, press.isHittable else { return missing("reply-press") }
        press.tap()
        var faceID = false
        var line: String?
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            if ownerCheckUp() { faceID = true }
            let found = tree()
            if let l = find(found, Seen.sessionReplyLine), !l.label.isEmpty { line = l.label }
            let pressesLeft = found.contains { index($0.id, after: Seen.sessionChoicePressPrefix) != nil }
            if line != nil || !pressesLeft { break }
            Thread.sleep(forTimeInterval: 0.1)
        }
        Thread.sleep(forTimeInterval: 2)
        _ = poll { self.sessionSettled($0) }
        lines.emit(["step": "reply-pressed", "faceId": faceID, "line": line.map { $0 as Any } ?? NSNull(), "after": replyReading(), "face": faceOf(tree())])
        dump("reply-press")
    }

    /// The box set to `text` (cleared first) when `text` is given.
    private func setBox(_ text: String) -> Bool {
        let field = element(Seen.sessionMessageField)
        guard field.waitForExistence(timeout: 10) else { return false }
        field.tap()
        let current = (field.value as? String) ?? ""
        if !current.isEmpty {
            field.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: current.count + 2))
        }
        field.typeText(text)
        return true
    }

    /// The strip, the End bar, the tab bar and the content's lowest edge, read
    /// with the session screen scrolled to its end.
    private func stripFrames() -> [String: Any] {
        let screen = pageElement()
        for _ in 0..<3 where screen.exists { screen.swipeUp() }
        Thread.sleep(forTimeInterval: 1)
        let found = tree()
        let strip = find(found, Seen.sessionMessageStrip)
        let skip: Set<String> = [Seen.sessionScreen, Seen.catchUpScreen, Seen.sessionMessageStrip, Seen.sessionMessageField, Seen.sessionMessageSend, Seen.sessionMessageLine, Seen.sessionEndBar, Seen.sessionEnd, Seen.sessionEndLine]
        var bottom: CGFloat = 0
        if let strip {
            for item in found where !skip.contains(item.id) && item.frame.minY < strip.frame.minY && item.frame.height > 0 {
                bottom = max(bottom, item.frame.maxY)
            }
        }
        let endBar = find(found, Seen.sessionEndBar)
        let tabBar = app.tabBars.firstMatch
        return [
            "strip": strip.map { frameOf($0.frame) as Any } ?? NSNull(),
            "endBar": endBar.map { frameOf($0.frame) as Any } ?? NSNull(),
            "tabBar": tabBar.exists ? frameOf(tabBar.frame) as Any : NSNull(),
            "contentBottom": strip == nil ? NSNull() : Double(bottom) as Any
        ]
    }

    /// Every distinct line the strip draws from the press of Send until one is
    /// a write's answer, and the box's words at the last moment it was drawn.
    private func sampleSay() -> (lines: [String], field: String?) {
        var seen: [String] = []
        var field: String?
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let box = element(Seen.sessionMessageField)
            if box.exists { field = (box.value as? String) ?? "" }
            let line = element(Seen.sessionMessageLine)
            if line.exists {
                let label = line.label
                if seen.last != label { seen.append(label) }
                if label != Seen.oneMessage && label != Seen.sending { break }
            } else if !seen.isEmpty {
                break
            }
            Thread.sleep(forTimeInterval: 0.1)
        }
        // The box and its line once the screen has read again after the answer.
        Thread.sleep(forTimeInterval: 2)
        let box = element(Seen.sessionMessageField)
        if box.exists { field = (box.value as? String) ?? "" }
        return (seen, field)
    }

    /// One message: the strip read (the first Send of a step that sets the
    /// box), the words typed, the probe told, Send, and every line after it.
    private func replySay(_ b64url: String?, step: String, fresh: Bool) {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: step) else { return missing(step) }
        let frames = step == "reply-say" ? stripFrames() : [:]
        if fresh {
            guard let b64url, let text = Self.words(b64url), setBox(text) else { return missing(step) }
        }
        guard replyAck("reply-send-ready", ["for": step, "frames": frames, "reading": replyReading()]) else { return missing(step) }
        let send = element(Seen.sessionMessageSend)
        guard send.waitForExistence(timeout: 10), send.isEnabled else { return missing(step) }
        send.tap()
        let said = sampleSay()
        lines.emit(["step": "reply-said", "for": step, "lines": said.lines, "fieldAfter": said.field.map { $0 as Any } ?? NSNull(), "faceId": ownerCheckUp(), "after": replyReading()])
        dump(step)
    }

    /// Nothing offered here: the options and the strip as drawn.
    private func replyNone() {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: "reply-none") else { return missing("reply-none") }
        Thread.sleep(forTimeInterval: 2)
        lines.emit(["step": "reply-none", "reading": replyReading()])
        dump("reply-none")
    }

    /// Send or press, then Home at once (Paseo #3464); 10 s away, back, and
    /// the screen read.
    private func replyHome(say b64url: String?, press n: Int?) {
        guard poll({ self.sessionSettled($0) }) else { return missing("reply-home") }
        // Phase 337.1: a message is sent from Catch Me Up's box; a press from wherever it is drawn.
        if b64url != nil, !toCatchUp(for: "reply-home") { return missing("reply-home") }
        if let b64url {
            guard let text = Self.words(b64url), setBox(text) else { return missing("reply-home") }
            guard replyAck("reply-send-ready", ["for": "reply-home", "reading": replyReading()]) else { return missing("reply-home") }
            let send = element(Seen.sessionMessageSend)
            guard send.exists, send.isEnabled else { return missing("reply-home") }
            send.tap()
        } else if let n {
            guard replyAck("reply-offer", ["for": "reply-home", "n": n, "reading": replyReading()]) else { return missing("reply-home") }
            let press = element(Seen.sessionChoicePress(n))
            guard press.exists, press.isHittable else { return missing("reply-home") }
            press.tap()
        }
        home()
        lines.emit(["step": "reply-home-pressed", "state": Int(app.state.rawValue)])
        Thread.sleep(forTimeInterval: 10)
        app.activate()
        _ = app.wait(for: .runningForeground, timeout: 30)
        Thread.sleep(forTimeInterval: 3)
        _ = poll { self.sessionSettled($0) }
        let found = tree()
        let line = find(found, Seen.sessionMessageLine)?.label ?? find(found, Seen.sessionReplyLine)?.label
        let box = element(Seen.sessionMessageField)
        lines.emit([
            "step": "reply-home-read",
            "line": line.map { $0 as Any } ?? NSNull(),
            "fieldAfter": box.exists ? ((box.value as? String) ?? "") as Any : NSNull(),
            "after": replyReading()
        ])
        dump("reply-home")
    }

    /// The box focused: whether End is drawn beside the keyboard, and where
    /// the strip and the keyboard are.
    private func replyFocus() {
        guard toCatchUp(for: "reply-focus") else { return missing("reply-focus") }
        let field = element(Seen.sessionMessageField)
        guard field.waitForExistence(timeout: 10) else { return missing("reply-focus") }
        field.tap()
        let keyboard = app.keyboards.firstMatch
        _ = keyboard.waitForExistence(timeout: 5)
        Thread.sleep(forTimeInterval: 1)
        let found = tree()
        lines.emit([
            "step": "reply-focus",
            "endBar": has(found, Seen.sessionEndBar),
            "strip": find(found, Seen.sessionMessageStrip).map { frameOf($0.frame) as Any } ?? NSNull(),
            "keyboard": keyboard.exists ? frameOf(keyboard.frame) as Any : NSNull()
        ])
        dump("reply-focus")
        // The keyboard away again: a press on the screen's title.
        let bar = app.navigationBars.firstMatch
        if bar.exists { bar.tap() }
        Thread.sleep(forTimeInterval: 1)
    }

    /// The probe sets the Mac up (`tag` names what), then the screen reads
    /// again, as a person pulls it.
    private func replyWait(_ tag: String) {
        guard replyAck("reply-wait", ["tag": tag]) else { return missing("reply-wait") }
        // Phase 337.1: the page on top is pulled, Catch Me Up's when it is up.
        pull(has(tree(), Seen.catchUpScreen) ? Seen.catchUpScreen : Seen.sessionScreen)
        Thread.sleep(forTimeInterval: 2)
        _ = poll { self.sessionSettled($0) }
        dump("reply-wait")
    }

    // MARK: Phase 316.7: the Sessions tab

    /// The Sessions tab's list, its own path's root: selected, and walked
    /// back past any session pushed on it.
    private func goToSessionsList() {
        if onSessionsList() { return }
        _ = selectTab(Seen.tabSessions)
        var tries = 0
        while !onSessionsList() && tries < 6 {
            let back = app.navigationBars.buttons.element(boundBy: 0)
            if back.exists { back.tap() }
            Thread.sleep(forTimeInterval: 1)
            tries += 1
        }
    }

    /// What one snapshot of the list holds, as one string: the identifiers and
    /// labels of its rows, headers and lines. Equal twice means it has settled.
    private func signature() -> String {
        tree().filter { f in Seen.sessionsPrefixes.contains { f.id.hasPrefix($0) } }.map { "\($0.id)=\($0.label)" }.joined(separator: "|")
    }

    /// A choice's read lands with no mark of its own (the old drawing is kept
    /// until the newest answer lands), so the list is read again until two
    /// readings three quarters of a second apart agree.
    private func settleSessions() {
        Thread.sleep(forTimeInterval: 1.5)
        var last = "\u{0}"
        let deadline = Date().addingTimeInterval(min(wait, 20))
        while Date() < deadline {
            let now = signature()
            if now == last { return }
            last = now
            Thread.sleep(forTimeInterval: 0.75)
        }
    }

    /// The element a list scrolls by: the screen itself when it is the scroll
    /// view, else the first scroll view inside it.
    private func scrollTarget() -> XCUIElement {
        let list = element(Seen.listScreen)
        guard list.exists else { return app.scrollViews.firstMatch }
        if list.elementType == .scrollView { return list }
        let inner = list.scrollViews.firstMatch
        return inner.exists ? inner : list
    }

    /// Up to the list's top: swiped down until the title is drawn and
    /// pressable, then until two readings agree, so the list is at its very
    /// top as before. The bound is the step's wait (at least two minutes),
    /// never a count of swipes: the walk over 2,000 rows takes about 175 to
    /// reach the end, and the 60 swipes this once allowed left the
    /// sessions-cap arm at the list's end with no menu to read (the fix round,
    /// 2026-10-03). A stop short of the title, by the clock or by a swipe
    /// that moved nothing, is said as `{"step":"scroll-to-top","reached":false}`
    /// rather than left for a later step to fail on silently.
    private func scrollToTop() {
        let scroll = scrollTarget()
        // Phase 348 (D15): the title is the bar's large title, which stays on
        // screen as the list scrolls, so the list's top is its first line,
        // the Show control (on the older-Mac face, the first section header).
        // Asked again at every swipe: the list is lazy, so the mark is in the
        // tree only once the top is near.
        let marks = [element(Seen.listShow), element(Seen.sectionBlockedHeader)]
        let atTop = { marks.contains { $0.exists && $0.isHittable } }
        var last = "\u{0}"
        var settling = 0
        let deadline = Date().addingTimeInterval(max(wait, 120))
        while Date() < deadline {
            if atTop() {
                // The first line is drawn: at most a few more swipes, until nothing moves.
                settling += 1
                if settling > 3 { return }
            }
            scroll.swipeDown(velocity: .fast)
            Thread.sleep(forTimeInterval: 0.3)
            let now = signature()
            if now == last { break }
            last = now
        }
        if atTop() { return }
        lines.emit(["step": "scroll-to-top", "reached": false])
    }

    /// The top of the tab bar, or the window's bottom when there is none.
    private func barTop() -> CGFloat {
        let bars = app.tabBars.firstMatch
        return bars.exists ? bars.frame.minY : app.frame.maxY
    }

    /// The element `id`, brought into view on the list: the tab is lazy, so
    /// a row off screen is not in the tree. Up to the top, then down a swipe
    /// at a time until it is there, above the tab bar and pressable.
    private func reveal(_ id: String) -> XCUIElement? {
        let target = element(id)
        let shown = { target.exists && target.isHittable && target.frame.midY < self.barTop() - 4 }
        if target.waitForExistence(timeout: 2) && shown() { return target }
        // The Sessions tab while End these takes taps is still the list, and a
        // snapshot that came back empty is no answer about it: both are
        // scrolled as the list is (the 337.1 fix round: a row under End
        // these' bar was handed back unrevealed and its tap found no point).
        let found = tree()
        guard has(found, Seen.listScreen) || has(found, Seen.listEndSelected) || found.isEmpty else { return target.exists ? target : nil }
        scrollToTop()
        let scroll = scrollTarget()
        var last = "\u{0}"
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            if shown() { return target }
            if target.exists && target.frame.midY >= barTop() - 4 {
                scroll.swipeUp(velocity: .slow)
            } else {
                scroll.swipeUp()
            }
            Thread.sleep(forTimeInterval: 0.4)
            let now = signature()
            if now == last && !target.exists { break }
            last = now
        }
        return shown() ? target : nil
    }

    /// Whether the Show control, the menu and the project headers on screen
    /// take presses, by identifier.
    private func controlsEnabled() -> [String: Bool] {
        var out: [String: Bool] = [:]
        guard let root = try? app.snapshot() else { return out }
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            let id = node.identifier
            // Phase 348 (D15, SL7): the "+" sits in the same bar as the menu,
            // so it is read off while End these takes taps, as the menu is.
            if id == Seen.listMenu || id == Seen.startOpen || id.hasPrefix(Seen.listShow + "-") || (id.hasPrefix("group-") && !Self.isGroupPart(id)) {
                out[id] = node.isEnabled
            }
            stack.append(contentsOf: node.children.reversed())
        }
        return out
    }

    /// A header's part (`group-label-<id>` and its kin), never the header.
    static func isGroupPart(_ id: String) -> Bool {
        ["group-label-", "group-count-", "group-machine-", "group-folder-", "group-waiting-", "group-left-out-"].contains { id.hasPrefix($0) }
    }

    /// `show:<word>`: the Show control's segment pressed, and the read it starts settled.
    private func show(_ word: String) {
        goToSessionsList()
        // The control scrolls with the list, which is lazy: up to the top when it is not drawn.
        if !element(Seen.showSegment(word)).exists { scrollToTop() }
        let segment = element(Seen.showSegment(word))
        guard segment.waitForExistence(timeout: 10) else { return missing("show") }
        let enabled = segment.isEnabled
        segment.tap()
        lines.emit(["step": "show", "word": word, "found": true, "enabled": enabled])
        settleSessions()
    }

    /// An item of the open menu by its words: a menu's own buttons first,
    /// then any button so named that is not a row or a header. A section
    /// drawn as a submenu reads its title and its current choice together, so
    /// a title is matched by its start.
    private func menuItem(_ label: String, prefix: Bool = false) -> XCUIElement? {
        let predicate = prefix ? NSPredicate(format: "label BEGINSWITH %@", label) : NSPredicate(format: "label == %@", label)
        let inMenu = app.collectionViews.buttons.matching(predicate).firstMatch
        if inMenu.waitForExistence(timeout: 2) { return inMenu }
        let named = app.buttons.matching(predicate).allElementsBoundByIndex.filter {
            $0.exists && !$0.identifier.hasPrefix("row-") && !$0.identifier.hasPrefix("group-") && !$0.identifier.hasPrefix("list-show")
        }
        return named.first
    }

    /// Every button the open menu draws, by its words.
    private func menuLabels() -> [String] {
        let inMenu = app.collectionViews.buttons.allElementsBoundByIndex.filter(\.exists).map(\.label)
        return inMenu.isEmpty ? app.buttons.allElementsBoundByIndex.filter(\.exists).map(\.label) : inMenu
    }

    /// An open menu put away. Since Phase 348 (D16) the filter is in the bar
    /// beside Select, where the old press on the title's row would land on
    /// Select: a press on the large title, which no menu covers and which
    /// does nothing, else on the bar's middle between the two edges' items.
    private func dismissMenu() {
        let bar = app.navigationBars[Seen.tabSessions]
        let title = bar.staticTexts[Seen.tabSessions]
        if bar.exists, title.exists, title.isHittable, title.frame.minX > 0 {
            title.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
        } else if bar.exists {
            bar.coordinate(withNormalizedOffset: CGVector(dx: 0.55, dy: 0.25)).tap()
        } else {
            app.coordinate(withNormalizedOffset: CGVector(dx: 0.06, dy: 0.12)).tap()
        }
        Thread.sleep(forTimeInterval: 0.6)
    }

    /// `menu:<section>:<label>`: the menu opened, the section's submenu opened
    /// when it is one, and the choice pressed; the read it starts settled.
    private func menu(section: String, label: String) {
        goToSessionsList()
        if !element(Seen.listMenu).exists { scrollToTop() }
        let button = element(Seen.listMenu)
        guard button.waitForExistence(timeout: 10) else { return missing("menu") }
        button.tap()
        Thread.sleep(forTimeInterval: 0.8)
        var path: [String] = []
        if !section.isEmpty, menuItem(label) == nil, let sub = menuItem(section, prefix: true) {
            sub.tap()
            path.append(section)
            Thread.sleep(forTimeInterval: 0.8)
        }
        guard let item = menuItem(label) else {
            lines.emit(["step": "menu", "section": section, "label": label, "found": false, "seen": menuLabels()])
            dismissMenu()
            return
        }
        item.tap()
        path.append(label)
        lines.emit(["step": "menu", "section": section, "label": label, "found": true, "path": path])
        settleSessions()
    }

    /// `menu-read`: the menu opened, every button it draws printed, and put away.
    private func menuRead() {
        goToSessionsList()
        if !element(Seen.listMenu).exists { scrollToTop() }
        let button = element(Seen.listMenu)
        guard button.waitForExistence(timeout: 10) else { return missing("menu-read") }
        button.tap()
        Thread.sleep(forTimeInterval: 1)
        lines.emit(["step": "menu-read", "labels": menuLabels(), "button": button.label])
        dismissMenu()
    }

    /// Clear filters: the "No matching sessions" face's button when it is
    /// drawn, else the menu's item; the read it starts settled.
    private func clearFilters() {
        goToSessionsList()
        scrollToTop()
        let face = element(Seen.listClearFilters)
        var via = "none"
        if face.waitForExistence(timeout: 2) && face.isHittable {
            face.tap()
            via = "face"
        } else {
            let button = element(Seen.listMenu)
            if button.waitForExistence(timeout: 10) {
                button.tap()
                Thread.sleep(forTimeInterval: 0.8)
                if let item = menuItem(Seen.clearFiltersWords) {
                    item.tap()
                    via = "menu"
                } else {
                    dismissMenu()
                }
            }
        }
        lines.emit(["step": "clear-filters", "via": via])
        settleSessions()
    }

    /// `group:<id>`: that project's header brought into view and pressed.
    private func groupPress(_ id: String) {
        goToSessionsList()
        guard let header = reveal(Seen.group(id)) else {
            lines.emit(["step": "group", "id": id, "found": false])
            return missing("group")
        }
        let enabled = header.isEnabled
        header.tap()
        lines.emit(["step": "group", "id": id, "found": true, "enabled": enabled])
        settleSessions()
    }

    /// `sessions-mark:<tag>`: the probe reads the door before the drive's own
    /// read, and the step goes on once its file `sessions-<seq>` is there.
    private func sessionsMark(_ tag: String) {
        let seq = lines.emit(["step": "sessions-before", "tag": tag])
        lines.emit(["step": "sessions-marked", "tag": tag, "acked": acks == nil ? false : ack("sessions-\(seq)", within: 60)])
    }

    /// `sessions-dump:<tag>`: the list settled, then walked from its top to its
    /// end, every row, header and line it met printed once, in the order it met
    /// them (a lazy list draws only what is on screen). `complete` is false when
    /// the step's wait ran out before the end.
    private func sessionsDump(_ tag: String, step: String = "sessions-dump", also: [String] = []) {
        goToSessionsList()
        guard poll({ self.has($0, Seen.listScreen) && !self.has($0, Seen.listLoading) }) else { return missing(step) }
        // Phase 381: `shared-list` walks the same list and prints the level's
        // chips too (`also`); every other dump prints what it always printed.
        let prefixes = Seen.sessionsPrefixes + also
        settleSessions()
        scrollToTop()
        var order: [String] = []
        var index: [String: Int] = [:]
        var items: [String: [String: Any]] = [:]
        var quiet = 0
        var swipes = 0
        var complete = false
        let scroll = scrollTarget()
        let deadline = Date().addingTimeInterval(wait)
        let rebuild = { index = Dictionary(uniqueKeysWithValues: order.enumerated().map { ($1, $0) }) }
        while Date() < deadline {
            guard let root = try? app.snapshot() else { break }
            var found: [XCUIElementSnapshot] = []
            var stack: [XCUIElementSnapshot] = [root]
            while let node = stack.popLast() {
                if prefixes.contains(where: { node.identifier.hasPrefix($0) }) { found.append(node) }
                stack.append(contentsOf: node.children.reversed())
            }
            found.sort { $0.frame.minY < $1.frame.minY }
            var anchor: Int?
            var added = 0
            for (k, node) in found.enumerated() {
                let id = node.identifier
                if let at = index[id] {
                    anchor = at
                    continue
                }
                // Before the first element of this snapshot already known, when
                // none came before it here; else after the last one that did.
                let before = anchor ?? found[(k + 1)...].compactMap { index[$0.identifier] }.first.map { $0 - 1 }
                if let before, before + 1 < order.count {
                    order.insert(id, at: before + 1)
                    rebuild()
                } else {
                    order.append(id)
                    index[id] = order.count - 1
                }
                anchor = index[id]
                added += 1
                let f = node.frame
                var item: [String: Any] = [
                    "id": id,
                    "label": node.label,
                    "frame": [f.origin.x, f.origin.y, f.size.width, f.size.height].map { $0.isFinite ? Double($0) : -1 }
                ]
                if id.hasPrefix(Seen.listShow) || (id.hasPrefix("group-") && !Self.isGroupPart(id)) || id == Seen.listMenu {
                    item["selected"] = node.isSelected
                    item["enabled"] = node.isEnabled
                    if let value = node.value as? String { item["value"] = value }
                }
                items[id] = item
            }
            quiet = added == 0 ? quiet + 1 : 0
            if quiet >= 2 {
                complete = true
                break
            }
            scroll.swipeUp()
            swipes += 1
            Thread.sleep(forTimeInterval: 0.35)
        }
        var walked: [String: Any] = [
            "step": step,
            "tag": tag,
            "complete": complete,
            "swipes": swipes,
            "window": [Double(app.frame.width), Double(app.frame.height)],
            "elements": order.compactMap { items[$0] }
        ]
        // Phase 333.3: inside the sample, whether the Sample bar's label is drawn at the walk's end.
        if inSample { walked["sampleLabel"] = has(tree(), Seen.sampleLabel) }
        lines.emit(walked)
    }

    /// `sessions-face`: the Sessions tab selected and its face read as drawn,
    /// with no pull: the older-Mac face or the new one (SPEC D9).
    private func sessionsFace() {
        goToSessionsList()
        guard poll({ self.has($0, Seen.listScreen) && !self.has($0, Seen.listLoading) }) else { return missing("sessions-face") }
        settleSessions()
        dump("sessions-face")
    }

    /// `sessions-pull`: one pull on the Sessions tab, and its face read again.
    /// `sessions-pull:ack` first says `sessions-pull-ready` and waits for the
    /// probe's file `pull-<seq>`: the hostile door refuses `/v1/sessions` until
    /// the probe tells it the Mac updated, so the older face is still the
    /// older face when this ONE pull is made (the fix round, 2026-10-03: a door
    /// that refused only its first read was answered by the older face's own
    /// appear read, and the arm could never be read).
    private func sessionsPull(acked: Bool = false) {
        goToSessionsList()
        // A pull refreshes only from the top of the list.
        scrollToTop()
        if acked {
            let seq = lines.emit(["step": "sessions-pull-ready"])
            lines.emit(["step": "sessions-pull-acked", "acked": ack("pull-\(seq)", within: 60)])
        }
        pull(Seen.listScreen)
        Thread.sleep(forTimeInterval: 3)
        _ = poll { self.has($0, Seen.listScreen) && !self.has($0, Seen.listLoading) }
        settleSessions()
        dump("sessions-pull")
    }

    /// `sessions-first-row`: the moment the Sessions tab is pressed, and the
    /// moment its first row is in the tree, by the clock (the probe holds them
    /// to the door's answer: within 2 s, SPEC section 9.5). Since Phase 348 a
    /// pairing lands on Sessions, so after one the moments are the landing and
    /// the first row `pair` saw drawn (build/p348/SPEC.md section 6, item 1).
    private func sessionsFirstRow() {
        // Phase 348 (D1): a pairing that landed on Sessions is timed from the
        // landing, and its first row from the moment pairing saw it drawn.
        if let landedAt {
            lines.emit(["step": "first-row-start", "at": landedAt, "landed": true])
            if let row = landedFirstRow {
                lines.emit(["step": "first-row", "at": row.at, "id": row.id, "landed": true])
                return
            }
        } else {
            lines.emit(["step": "first-row-start", "at": Date().timeIntervalSince1970 * 1000])
        }
        _ = selectTab(Seen.tabSessions)
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            if let row = tree().first(where: { $0.id.hasPrefix("row-") && Self.isRow($0.id) }) {
                lines.emit(["step": "first-row", "at": Date().timeIntervalSince1970 * 1000, "id": row.id])
                return
            }
            Thread.sleep(forTimeInterval: 0.1)
        }
        lines.emit(["step": "first-row", "at": NSNull(), "id": NSNull()])
    }

    /// A row's own identifier, never one of its parts.
    static func isRow(_ id: String) -> Bool {
        !["row-dot-", "row-name-", "row-machine-", "row-age-", "row-line-", "row-select-", "row-outcome-"].contains { id.hasPrefix($0) }
    }

    /// `batch-pull`: a pull while End these is done and before Done, and every
    /// row and outcome word read after it (SPEC section 15 F5).
    private func batchPull() {
        // A pull refreshes only from the top of the list.
        scrollToTop()
        pull(Seen.listScreen)
        Thread.sleep(forTimeInterval: 3)
        let found = tree()
        var outcomes: [String: String] = [:]
        for item in found where item.id.hasPrefix("row-outcome-") {
            outcomes[String(item.id.dropFirst("row-outcome-".count))] = item.label
        }
        let rows = found.filter { $0.id.hasPrefix("row-") && Self.isRow($0.id) }.map { String($0.id.dropFirst("row-".count)) }
        lines.emit(["step": "batch-pull", "outcomes": outcomes, "rows": rows, "done": has(found, Seen.batchDone)])
        dump("batch-pull")
    }

    /// `relaunch-choices[:<key>=<value>]`: the app ended and launched again
    /// with the carried seams and NO forget seam, so the pairing and the three
    /// remembered words stay, and with `-<key> <value>` when one is planted
    /// (UserDefaults' own argument domain). Then the Sessions tab, read.
    private func relaunchChoices(_ planted: String?) {
        app.terminate()
        _ = app.wait(for: .notRunning, timeout: 10)
        var arguments = carried
        if let planted, let eq = planted.firstIndex(of: "=") {
            arguments += ["-" + String(planted[..<eq]), String(planted[planted.index(after: eq)...])]
        }
        app.launchArguments = arguments
        app.launch()
        guard poll({ found in self.settledList(found) || self.has(found, Seen.pairingScreen) }) else { return missing("relaunch-choices") }
        goToSessionsList()
        _ = poll { self.has($0, Seen.listScreen) && !self.has($0, Seen.listLoading) }
        settleSessions()
        lines.emit(["step": "relaunched", "planted": planted.map { $0 as Any } ?? NSNull()])
    }

    // MARK: Reading

    // MARK: Phase 337: the Screen

    /// The grid's rows as drawn: each `screen-row-<n>`'s label and frame, the
    /// cursor's frame, the grid's, the line under it, the key bar's keys, and
    /// whether Copy and the selection are up, from ONE snapshot.
    private func screenReading() -> [String: Any] {
        let found = tree()
        var rows: [[String: Any]] = []
        for f in found {
            guard let n = index(f.id, after: Seen.screenRow) else { continue }
            rows.append(["n": n, "label": f.label, "frame": frameOf(f.frame)])
        }
        rows.sort { ($0["n"] as? Int ?? 0) < ($1["n"] as? Int ?? 0) }
        let keys = found.filter { $0.id.hasPrefix(Seen.screenKey) && $0.id != Seen.screenKeyBar && $0.id != Seen.screenKeyField }.map { ["id": $0.id, "label": $0.label, "frame": frameOf($0.frame)] as [String: Any] }
        let window = (try? app.snapshot())?.frame.size ?? .zero
        return [
            "rows": rows,
            "grid": find(found, Seen.screenGrid).map { frameOf($0.frame) as Any } ?? NSNull(),
            "cursor": find(found, Seen.screenCursor).map { frameOf($0.frame) as Any } ?? NSNull(),
            "line": find(found, Seen.screenLine).map { $0.label as Any } ?? NSNull(),
            "failure": find(found, Seen.screenFailure).map { $0.label as Any } ?? NSNull(),
            "keys": keys,
            "copy": has(found, Seen.screenCopy),
            "selection": has(found, Seen.screenSelection),
            "cover": has(found, Seen.screenCover),
            "window": [Double(window.width), Double(window.height)],
            "orientation": XCUIDevice.shared.orientation.rawValue,
            "endTop": has(found, Seen.sessionEnd),
            "endBar": has(found, Seen.sessionEndBar)
        ]
    }

    private func emitScreen(_ step: String, _ extra: [String: Any] = [:]) {
        var o = screenReading()
        o["step"] = step
        for (k, v) in extra { o[k] = v }
        lines.emit(o)
    }

    /// The Terminal's first picture drawn. Since Phase 337.1 a live session
    /// OPENS on its Terminal, so this is a wait for the grid; a page that still
    /// draws the parent's Screen row has it pressed first.
    private func screenOpen() {
        let button = element(Seen.sessionOpenScreen)
        if button.waitForExistence(timeout: 1) {
            var tries = 0
            while !button.isHittable && tries < 6 {
                element(Seen.sessionScreen).swipeUp()
                tries += 1
            }
            button.tap()
        }
        guard poll({ found in
            self.has(found, Seen.screenScreen) && !self.has(found, Seen.screenLoading)
                && (found.contains { self.index($0.id, after: Seen.screenRow) != nil } || self.has(found, Seen.screenFailure))
        }) else { return missing("screen-open") }
        emitScreen("screen-open")
    }

    /// Pinch out, then drag: the first row's frame before and after each.
    ///
    /// The fix round of 2026-10-06 adds the two drags the verify's bisect
    /// used, because a swipe alone is the gesture least likely to be held: a
    /// SLOW drag to the right (pressed 0.1 s, well under the selection's
    /// 450 ms, then moved at 300 pt a second) and a swipe up.
    private func screenZoom() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("screen-zoom") }
        let before = screenReading()
        grid.pinch(withScale: 2.5, velocity: 2)
        Thread.sleep(forTimeInterval: 1)
        let pinched = screenReading()
        grid.swipeLeft()
        Thread.sleep(forTimeInterval: 1)
        let dragged = screenReading()
        let from = grid.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.5))
        let to = grid.coordinate(withNormalizedOffset: CGVector(dx: 0.8, dy: 0.5))
        from.press(forDuration: 0.1, thenDragTo: to, withVelocity: XCUIGestureVelocity(300), thenHoldForDuration: 0)
        Thread.sleep(forTimeInterval: 1)
        let slow = screenReading()
        grid.swipeUp()
        Thread.sleep(forTimeInterval: 1)
        let up = screenReading()
        lines.emit([
            "step": "screen-zoom",
            "before": before["rows"] as Any,
            "pinched": pinched["rows"] as Any,
            "dragged": dragged["rows"] as Any,
            "slow": slow["rows"] as Any,
            "up": up["rows"] as Any,
            "selectionAfterDrags": up["selection"] as Any,
            "grid": dragged["grid"] as Any
        ])
    }

    /// Sideways and back: the fitted row width in each, and the session's
    /// page read upright again after Back.
    ///
    /// PHASE 337.3 (build/p3373/SPEC.md D15, D19): sideways the Terminal draws
    /// no navigation bar and so no back button, so the landscape chrome is
    /// read, the phone is turned UPRIGHT before Back, the upright chrome is
    /// read, and Back is pressed there. Then, on the list, the device is
    /// turned sideways again and the window read, which only the Terminal
    /// turns (rule (an)), and turned back. `pageWindow` is that list's window,
    /// read sideways, as the parent's Back sideways read it.
    private func screenRotate() {
        guard element(Seen.screenGrid).waitForExistence(timeout: 10) else { return missing("screen-rotate") }
        let portrait = screenReading()
        XCUIDevice.shared.orientation = .landscapeLeft
        Thread.sleep(forTimeInterval: 2)
        let landscape = screenReading()
        let landscapeChrome = chromeReading()
        XCUIDevice.shared.orientation = .portrait
        Thread.sleep(forTimeInterval: 2)
        let uprightChrome = chromeReading()
        let back = app.navigationBars.buttons.element(boundBy: 0)
        let backFound = back.exists
        if backFound { back.tap() }
        // Since Phase 337.1 Back from the Terminal is the list: any page with no Terminal on it.
        let backed = poll { !self.has($0, Seen.screenScreen) && !$0.isEmpty }
        Thread.sleep(forTimeInterval: 1)
        XCUIDevice.shared.orientation = .landscapeLeft
        Thread.sleep(forTimeInterval: 2)
        let page = (try? app.snapshot())?.frame.size ?? .zero
        lines.emit([
            "step": "screen-rotate",
            "portrait": portrait,
            "landscape": landscape,
            "landscapeChrome": landscapeChrome,
            "uprightChrome": uprightChrome,
            "backFound": backFound,
            "backed": backed,
            "pageWindow": [Double(page.width), Double(page.height)],
            "pageOrientation": XCUIDevice.shared.orientation.rawValue
        ])
        XCUIDevice.shared.orientation = .portrait
        Thread.sleep(forTimeInterval: 1)
    }

    /// Tap the grid (the keyboard comes up), type the words, press the key
    /// bar's return. Before typing it prints `screen-type-ready` and waits for
    /// the probe's file, so the probe reads the pane at that moment.
    private func screenType(_ b64url: String) {
        guard let text = Self.words(b64url) else { return missing("screen-type") }
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("screen-type") }
        grid.tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        passKeyboardIntroduction()
        let seq = lines.emit(["step": "screen-type-ready", "keyboard": up])
        _ = ack("screen-\(seq)")
        app.typeText(text)
        // Phase 333.3: the sample draws the words on its own prompt and Return
        // clears them, so inside it the Terminal is also read between the two,
        // with whether an owner check was up then. Outside the sample this
        // step is as it always was.
        var beforeReturn: [String: Any]?
        if inSample {
            Thread.sleep(forTimeInterval: 1.5)
            var reading = terminalReading()
            reading["auth"] = ownerCheckUp()
            beforeReturn = reading
        }
        let ret = element(Seen.screenKey + "return")
        if ret.waitForExistence(timeout: 5) { ret.tap() }
        Thread.sleep(forTimeInterval: 1.5)
        var extra: [String: Any] = ["typed": text.count, "auth": ownerCheckUp()]
        if let beforeReturn { extra["typedBeforeReturn"] = beforeReturn }
        emitScreen("screen-type", extra)
    }

    /// iOS's one-time Slide to Type introduction, passed by its own Continue
    /// once a keyboard is up (the fix round of 2026-10-06). On a fresh iOS 26
    /// Simulator it covers the keyboard and the key bar the first time any
    /// keyboard rises, so the bar's first press lands on it: PS4's return and
    /// keys-404's esc never reached the app. It shows once per device, so it
    /// is looked for 2 s the first time in a run and 0.3 s after; the line
    /// says whether it was seen and whether it left.
    private func passKeyboardIntroduction() {
        let intro = app.otherElements[Seen.keyboardIntroduction]
        let seen = intro.waitForExistence(timeout: introductionLooked ? 0.3 : 2)
        introductionLooked = true
        guard seen else { return }
        let go = intro.buttons[Seen.keyboardIntroductionContinue]
        if go.exists { go.tap() }
        var gone = false
        let deadline = Date().addingTimeInterval(5)
        while Date() < deadline {
            if !intro.exists {
                gone = true
                break
            }
            Thread.sleep(forTimeInterval: 0.2)
        }
        lines.emit(["step": "keyboard-introduction", "pressed": go.exists || gone, "gone": gone])
    }

    /// The key bar is the hidden field's inputAccessoryView, so it is on the
    /// screen only while the keyboard is up. A Screen just opened has neither:
    /// one tap on the grid raises them (Paseo's release table, `.focus`). Asked
    /// before every key, so a step works whether the step before it left the
    /// keyboard up or not.
    private func raiseKeys(_ name: String) -> XCUIElement {
        let key = element(Seen.screenKey + name)
        if key.exists {
            if app.otherElements[Seen.keyboardIntroduction].exists { passKeyboardIntroduction() }
            return key
        }
        let grid = element(Seen.screenGrid)
        if grid.waitForExistence(timeout: 10) {
            grid.tap()
            _ = app.keyboards.firstMatch.waitForExistence(timeout: 5)
            passKeyboardIntroduction()
        }
        return key
    }

    /// One key of the bar pressed by its short name (`esc`, `tab`, `btab`,
    /// `left`, `up`, `down`, `right`, `return`).
    private func screenKey(_ name: String) {
        let key = raiseKeys(name)
        guard key.waitForExistence(timeout: 10) else { return missing("screen-key") }
        let seq = lines.emit(["step": "screen-key-ready", "key": name])
        _ = ack("screen-\(seq)")
        key.tap()
        Thread.sleep(forTimeInterval: 1)
        emitScreen("screen-key", ["key": name, "auth": ownerCheckUp()])
    }

    /// ctrl on the key bar, then one letter on the keyboard: Control-letter.
    private func screenCtrl(_ letter: String) {
        let ctrl = raiseKeys("ctrl")
        guard ctrl.waitForExistence(timeout: 10) else { return missing("screen-ctrl") }
        let seq = lines.emit(["step": "screen-ctrl-ready", "letter": letter])
        _ = ack("screen-\(seq)")
        ctrl.tap()
        app.typeText(letter)
        Thread.sleep(forTimeInterval: 1)
        emitScreen("screen-ctrl", ["letter": letter, "auth": ownerCheckUp()])
    }

    /// Inside a question: the key pressed twice, `gapMs` apart, then the line
    /// under the grid read at once, and again once the next picture is drawn,
    /// and the key pressed a third time after it (PS5).
    private func screenQuestion(_ arg: String) {
        let parts = arg.split(separator: ":").map(String.init)
        let name = parts.first ?? "down"
        let gap = (Double(parts.count > 1 ? parts[1] : "") ?? 50) / 1000
        let key = raiseKeys(name)
        guard key.waitForExistence(timeout: 10) else { return missing("screen-question") }
        let seq = lines.emit(["step": "screen-question-ready", "key": name])
        _ = ack("screen-\(seq)")
        // Two presses as close together as XCUITest can make them. Two
        // `tap()` calls each wait for the app to go idle first, which can put
        // them further apart than the Mac's settle (300 ms, D4), and then the
        // second press would rightly go against the next picture; one
        // `doubleTap()` is one synthesized pair of touches. A gap asked for
        // past 200 ms is two taps with that sleep between.
        if gap <= 0.2 {
            key.doubleTap()
        } else {
            key.tap()
            Thread.sleep(forTimeInterval: gap)
            key.tap()
        }
        let waiting = screenReading()
        lines.emit(["step": "screen-question-pressed", "line": waiting["line"] as Any])
        let drawn = poll { found in self.find(found, Seen.screenLine)?.label != (waiting["line"] as? String) || !self.has(found, Seen.screenLine) }
        // The next picture is drawn: say so and wait for the probe's file
        // before the third press, so the probe counts the keys that reached
        // the agent BEFORE this picture by its own clock, never racing the
        // third press's bytes.
        let redrawn = lines.emit(["step": "screen-question-redrawn", "drawn": drawn])
        _ = ack("screen-\(redrawn)")
        let after = screenReading()
        key.tap()
        Thread.sleep(forTimeInterval: 1)
        emitScreen("screen-question", ["waitingLine": waiting["line"] as Any, "redrawn": drawn, "afterLine": after["line"] as Any])
    }

    /// Long press on row `n` and drag across it; while the selection is held
    /// the probe changes the Mac's screen (it waits for this step's file);
    /// then Copy, and the probe reads the device's pasteboard (another file);
    /// then a tap clears the selection and the grid reads again (PS6).
    private func screenSelect(_ n: Int) {
        let row = element(Seen.screenRow + String(n))
        guard row.waitForExistence(timeout: 10) else { return missing("screen-select") }
        let start = row.coordinate(withNormalizedOffset: CGVector(dx: 0.02, dy: 0.5))
        let end = row.coordinate(withNormalizedOffset: CGVector(dx: 0.6, dy: 0.5))
        start.press(forDuration: 1.0, thenDragTo: end)
        let copy = element(Seen.screenCopy).waitForExistence(timeout: 5)
        let held = screenReading()
        let seq = lines.emit(["step": "screen-select-held", "copy": copy, "line": held["line"] as Any, "rows": held["rows"] as Any])
        _ = ack("screen-\(seq)")
        Thread.sleep(forTimeInterval: 1.5)
        let whileHeld = screenReading()
        if element(Seen.screenCopy).exists { element(Seen.screenCopy).tap() }
        let copied = lines.emit(["step": "screen-copied", "rowsWhileHeld": whileHeld["rows"] as Any, "lineWhileHeld": whileHeld["line"] as Any])
        _ = ack("screen-\(copied)")
        element(Seen.screenGrid).tap()
        Thread.sleep(forTimeInterval: 1.5)
        emitScreen("screen-select")
    }

    /// Type, then Home at once (the probe holds the keys line before its
    /// handshake, waiting on `screen-home-ready`), away 20 s, back, and the
    /// Screen read again (PS7).
    private func screenHome(_ b64url: String) {
        guard let text = Self.words(b64url) else { return missing("screen-home") }
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("screen-home") }
        grid.tap()
        _ = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        passKeyboardIntroduction()
        // The keys line the keys before this step used is kept while it has
        // been idle under DoorLine.freshFor (4 s) and is closed by the phone
        // once it has (D25). Past that, the next write opens a NEW connection,
        // which is the one the probe's relay holds before its handshake; a
        // write on a line still kept would go out on a connection the relay
        // already forwarded, and the arm would read nothing about a held line.
        Thread.sleep(forTimeInterval: 5)
        let seq = lines.emit(["step": "screen-home-ready"])
        _ = ack("screen-\(seq)")
        app.typeText(text)
        home()
        lines.emit(["step": "screen-home-pressed", "state": Int(app.state.rawValue)])
        Thread.sleep(forTimeInterval: 20)
        let away = lines.emit(["step": "screen-home-away"])
        _ = ack("screen-\(away)")
        app.activate()
        _ = app.wait(for: .runningForeground, timeout: 30)
        _ = poll { found in found.contains { self.index($0.id, after: Seen.screenRow) != nil } }
        emitScreen("screen-home")
    }

    /// Wait for the probe's file `screen-wait-<tag>` with the Screen up, then read it.
    private func screenWait(_ tag: String) {
        let seq = lines.emit(["step": "screen-wait", "tag": tag])
        _ = ack("screen-\(seq)")
        Thread.sleep(forTimeInterval: 1)
        emitScreen("screen-wait", ["tag": tag])
    }

    /// The session's page: its top right and the navigation bar's frame, the
    /// End bar absent, and the parent's Screen row printed when drawn.
    ///
    /// PHASE 337.3 (PS1 re-pointed, build/p3373/SPEC.md D21): the Terminal's
    /// top right is ONE ⋯ (`menu`: its label, frame and whether it can be
    /// pressed), End and the Catch Me Up icon are no longer in the bar, so
    /// every identified element inside the bar (`navIds`) and on the page
    /// (`ids`, the rows left out) is printed for the probe to look for them;
    /// then the menu is opened, read (its own `terminal-menu` line) and put
    /// away. On Catch Me Up, `end` is its top bar's End, as before.
    private func endTop() {
        guard poll({ self.sessionSettled($0) && (self.has($0, Seen.sessionEnd) || self.has($0, Seen.terminalMenu)) }) else { return missing("end-top") }
        let found = tree()
        let nav = app.navigationBars.firstMatch
        let navFrame: CGRect? = nav.exists ? nav.frame : nil
        let window = (try? app.snapshot())?.frame.size ?? .zero
        let menu = menuButton()
        lines.emit([
            "step": "end-top",
            "face": faceOf(found),
            "menu": find(found, Seen.terminalMenu).map { ["label": $0.label, "frame": frameOf($0.frame), "hittable": menu.exists && menu.isHittable] as Any } ?? NSNull(),
            "end": find(found, Seen.sessionEnd).map { ["label": $0.label, "frame": frameOf($0.frame), "hittable": element(Seen.sessionEnd).isHittable] as Any } ?? NSNull(),
            "nav": navFrame.map { frameOf($0) as Any } ?? NSNull(),
            "navIds": navIds(found, navFrame),
            "ids": pageIds(found),
            "endBar": has(found, Seen.sessionEndBar),
            "screen": find(found, Seen.sessionOpenScreen).map { frameOf($0.frame) as Any } ?? NSNull(),
            "window": [Double(window.width), Double(window.height)]
        ])
        if faceOf(found) == "terminal", has(found, Seen.terminalMenu) {
            let read = openTerminalMenu(for: "end-top")
            if read.opened { closeTerminalMenu(for: "end-top") }
        }
    }

    // MARK: Phase 337.1: terminal first, scrollback, Catch Me Up

    /// A session's page is up: its route, whichever face it draws, or Catch
    /// Me Up pushed over the Terminal (which carries `screen-catch-up` alone).
    private func onSessionPage(_ found: [Found]) -> Bool {
        has(found, Seen.sessionScreen) || has(found, Seen.catchUpScreen)
    }

    /// ...and read: neither the route's first read nor Catch Me Up's is loading.
    private func sessionSettled(_ found: [Found]) -> Bool {
        onSessionPage(found) && !has(found, Seen.sessionLoading) && !has(found, Seen.catchUpLoading)
    }

    /// The face on top: `terminal`, `catch-up`, or `none`.
    private func faceOf(_ found: [Found]) -> String {
        if has(found, Seen.screenScreen) { return "terminal" }
        if has(found, Seen.catchUpScreen) { return "catch-up" }
        return "none"
    }

    /// The page to swipe and pull: Catch Me Up when it is up, else the route.
    private func pageElement() -> XCUIElement {
        element(has(tree(), Seen.catchUpScreen) ? Seen.catchUpScreen : Seen.sessionScreen)
    }

    /// The navigation bar's words (its static texts), in order: the title,
    /// and Catch Me Up's second line under it.
    private func navTexts() -> [String] {
        let nav = app.navigationBars.firstMatch
        guard nav.exists else { return [] }
        return nav.staticTexts.allElementsBoundByIndex.filter(\.exists).map(\.label).filter { !$0.isEmpty }
    }

    /// One line saying which face a step read (`face`), and the title's words.
    private func emitFace(_ step: String) {
        lines.emit(["step": "face", "for": step, "was": faceOf(tree()), "now": faceOf(tree()), "title": navTexts()])
    }

    /// THE ONE HELPER (build/p3371/SPEC.md section 7.8, section Attack B6):
    /// when the Terminal is the face, Catch Me Up pressed and waited for; when
    /// Catch Me Up already is, nothing. One line says which face the step
    /// found and which it read. False when Catch Me Up could not be reached.
    ///
    /// Since Phase 337.3 (build/p3373/SPEC.md D22) Catch Me Up is the first
    /// item of the Terminal's ⋯ menu, opened and read by `openTerminalMenu`
    /// (its own line), and the face line says `via`.
    @discardableResult
    private func toCatchUp(for step: String) -> Bool {
        let was = faceOf(tree())
        if was == "catch-up" {
            lines.emit(["step": "face", "for": step, "was": was, "now": was, "via": "already", "title": navTexts()])
            return true
        }
        let read = openTerminalMenu(for: step)
        guard let item = read.catchUp else {
            if read.opened { closeTerminalMenu(for: step) }
            lines.emit(["step": "face", "for": step, "was": was, "now": NSNull(), "via": "menu", "title": navTexts()])
            return false
        }
        item.element.tap()
        let ok = poll { self.has($0, Seen.catchUpScreen) && !self.has($0, Seen.catchUpLoading) }
        lines.emit(["step": "face", "for": step, "was": was, "now": ok ? "catch-up" : NSNull(), "via": "menu", "title": navTexts()])
        return ok
    }

    /// `toCatchUp`, only when a Terminal is the page on top: a list, Pairing
    /// or Catch Me Up are left as they are.
    private func toCatchUpIfTerminal(for step: String) {
        if faceOf(tree()) == "terminal" { _ = toCatchUp(for: step) }
    }

    /// Every label the app draws, identified or not, from ONE snapshot.
    private func allLabels() -> [String] {
        guard let root = try? app.snapshot() else { return [] }
        var out: [String] = []
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if !node.label.isEmpty { out.append(node.label) }
            stack.append(contentsOf: node.children.reversed())
        }
        return out
    }

    /// The Terminal as drawn, from ONE snapshot: every live row and every
    /// history row with its label and frame, the grid, the button back to
    /// live, the scrollback line, the line under the grid, the keyboard and
    /// the face, stamped by the clock. Since Phase 337.3 the key bar's frame
    /// too (PF6 holds the live bottom above it), and a snapshot already taken
    /// may be handed in, so the first frame is read from the very snapshot
    /// that first held a row.
    private func terminalReading(_ given: [Found]? = nil) -> [String: Any] {
        let found = given ?? tree()
        var live: [[String: Any]] = []
        var history: [[String: Any]] = []
        for f in found {
            if let n = index(f.id, after: Seen.screenRow) {
                live.append(["n": n, "label": f.label, "frame": frameOf(f.frame)])
            } else if let i = index(f.id, after: Seen.screenHistory) {
                history.append(["i": i, "label": f.label, "frame": frameOf(f.frame)])
            }
        }
        live.sort { ($0["n"] as? Int ?? 0) < ($1["n"] as? Int ?? 0) }
        history.sort { ($0["i"] as? Int ?? 0) < ($1["i"] as? Int ?? 0) }
        let keyboard = app.keyboards.firstMatch
        return [
            "at": Date().timeIntervalSince1970 * 1000,
            "face": faceOf(found),
            "live": live,
            "history": history,
            "grid": find(found, Seen.screenGrid).map { frameOf($0.frame) as Any } ?? NSNull(),
            "toLive": find(found, Seen.screenToLive).map { frameOf($0.frame) as Any } ?? NSNull(),
            "scrollbackLine": find(found, Seen.screenScrollbackLine).map { ["label": $0.label, "frame": frameOf($0.frame)] as Any } ?? NSNull(),
            "line": find(found, Seen.screenLine).map { ["label": $0.label, "frame": frameOf($0.frame)] as Any } ?? NSNull(),
            "keyboard": keyboard.exists ? frameOf(keyboard.frame) as Any : NSNull(),
            "keyBar": find(found, Seen.screenKeyBar).map { frameOf($0.frame) as Any } ?? NSNull(),
            "copy": has(found, Seen.screenCopy)
        ]
    }

    /// `terminal-open:<id>` (PS10): a list row tapped and the Terminal waited
    /// for, the tap-to-first-row time printed (it holds the one session read
    /// that decides the face); the status line's parts, the top bar's trailing
    /// items, every label the app draws, and whether the item is row-shaped.
    ///
    /// PHASE 337.3 (build/p3373/SPEC.md section 7.3): `first` is the Terminal
    /// read from the VERY snapshot that first held a row (the fill's first
    /// frame, PF1), every drawn row and the grid's frame; the top right is
    /// one ⋯ (`menu`) and every identified element inside the bar is printed
    /// (`navIds`), End's line beside them; after the dump the ⋯ is opened,
    /// its two items read (its own `terminal-menu` line) and put away.
    private func terminalOpen(_ sessionId: String) {
        if !onSessionsList() { goToSessionsList() }
        guard onSessionsList(), let row = reveal(Seen.row(sessionId)) else { return missing("terminal-open") }
        let tapped = Date()
        row.tap()
        var firstRowMs: Double?
        var first: [String: Any]?
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let found = tree()
            if found.contains(where: { index($0.id, after: Seen.screenRow) != nil }) {
                firstRowMs = Date().timeIntervalSince(tapped) * 1000
                first = terminalReading(found)
                break
            }
            if has(found, Seen.catchUpScreen) || has(found, Seen.sessionFailureId) { break }
            Thread.sleep(forTimeInterval: 0.05)
        }
        let found = tree()
        let window = (try? app.snapshot())?.frame.size ?? .zero
        let part = { (id: String) -> Any in self.find(found, id).map { ["label": $0.label, "frame": self.frameOf($0.frame)] as Any } ?? NSNull() }
        let menu = menuButton()
        let end = element(Seen.sessionEnd)
        let nav = app.navigationBars.firstMatch
        let navFrame: CGRect? = nav.exists ? nav.frame : nil
        lines.emit([
            "step": "terminal-open",
            "id": sessionId,
            "firstRowMs": firstRowMs.map { $0 as Any } ?? NSNull(),
            "face": faceOf(found),
            "status": part(Seen.terminalStatus),
            "dot": part(Seen.sessionDot),
            "statusWord": part(Seen.sessionStatus),
            "agent": part(Seen.sessionAgent),
            "machine": part(Seen.sessionMachine),
            "endLine": part(Seen.sessionEndLine),
            "menu": find(found, Seen.terminalMenu).map { ["label": $0.label, "frame": frameOf($0.frame), "hittable": menu.exists && menu.isHittable] as Any } ?? NSNull(),
            "end": find(found, Seen.sessionEnd).map { ["label": $0.label, "frame": frameOf($0.frame), "hittable": end.isHittable] as Any } ?? NSNull(),
            "nav": navFrame.map { frameOf($0) as Any } ?? NSNull(),
            "navIds": navIds(found, navFrame),
            "title": navTexts(),
            "labels": allLabels(),
            "window": [Double(window.width), Double(window.height)],
            "first": first.map { $0 as Any } ?? NSNull(),
            "reading": terminalReading()
        ])
        dump("terminal")
        if faceOf(found) == "terminal", has(found, Seen.terminalMenu) {
            let read = openTerminalMenu(for: "terminal-open")
            if read.opened { closeTerminalMenu(for: "terminal-open") }
        }
    }

    /// `catch-up` (PS15): Catch Me Up pressed (since Phase 337.3 the ⋯ menu's
    /// first item, through `toCatchUp`); Catch Me Up's turns, its now card,
    /// its message box, End and the title read; Back; the Terminal read.
    private func catchUp() {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: "catch-up") else { return missing("catch-up") }
        Thread.sleep(forTimeInterval: 1.5)
        let found = tree()
        var turns: [[String: Any]] = []
        for f in found {
            guard let i = index(f.id, after: Seen.turn) else { continue }
            turns.append(["i": i, "frame": frameOf(f.frame)])
        }
        let part = { (id: String) -> Any in self.find(found, id).map { ["label": $0.label, "frame": self.frameOf($0.frame)] as Any } ?? NSNull() }
        let nav = app.navigationBars.firstMatch
        let reading: [String: Any] = [
            "turns": turns,
            "status": part(Seen.sessionStatus),
            "dot": part(Seen.sessionDot),
            "strip": part(Seen.sessionMessageStrip),
            "end": part(Seen.sessionEnd),
            "nav": nav.exists ? frameOf(nav.frame) as Any : NSNull(),
            "title": navTexts(),
            "grid": has(found, Seen.screenGrid),
            "labels": allLabels()
        ]
        dump("catch-up")
        let back = app.navigationBars.buttons.element(boundBy: 0)
        if back.exists { back.tap() }
        let returned = poll { found in self.has(found, Seen.screenScreen) }
        lines.emit(["step": "catch-up", "reading": reading, "backToTerminal": returned, "after": terminalReading()])
    }

    /// `to-catch-up` (Phase 348's second fix round, the reverify's RV1
    /// finding): Catch Me Up pressed and STAYED on, never Back, so the End,
    /// the Remove read and its presses that follow are Catch Me Up's top
    /// right's, where `catch-up` above returns to the Terminal and they ran
    /// in its ⋯ instead.
    private func toCatchUpStay() {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: "to-catch-up") else { return missing("to-catch-up") }
        Thread.sleep(forTimeInterval: 1)
        emitFace("to-catch-up")
        dump("to-catch-up")
    }

    /// One drag of the finger DOWN the grid, which scrolls the terminal up
    /// into what it printed before: pressed briefly, moved at a person's
    /// speed, lifted.
    private func dragUp() {
        let grid = element(Seen.screenGrid)
        guard grid.exists else { return }
        let from = grid.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.3))
        let to = grid.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.75))
        from.press(forDuration: 0.05, thenDragTo: to, withVelocity: XCUIGestureVelocity(600), thenHoldForDuration: 0.3)
    }

    /// `scroll-up:<n>` (PS13): n drags up, a reading after each (the finger
    /// lifted, 1.2 s for a page to land).
    private func scrollUp(_ n: Int) {
        guard element(Seen.screenGrid).waitForExistence(timeout: 10) else { return missing("scroll-up") }
        let before = terminalReading()
        var readings: [[String: Any]] = []
        for _ in 0..<max(1, n) {
            dragUp()
            Thread.sleep(forTimeInterval: 1.2)
            readings.append(terminalReading())
        }
        lines.emit(["step": "scroll-up", "n": n, "before": before, "readings": readings])
    }

    // MARK: Phase 350, the pull on a full-screen picture (build/p350/SPEC.md §8.3)
    //
    // Every grade of these steps is read off the program's OWN log (the
    // stand-in writes down every byte it reads) and the dump, never off the
    // app: each step prints when it began (`startedAt`, the Mac's clock, which
    // the Simulator shares) so the probe can cut that log at it. None calls
    // `missing`, so a session with no grid (an ended one) is read and the drive
    // goes on. The `-blind` forms read nothing of the Terminal at all, for the
    // 18.3 floor (build/p350/SPEC.md §0.1 item 18, M3).

    /// The two points of one pull along the grid's middle, `from` and `to` of
    /// its height, kept above the key bar when the keyboard is up so the
    /// finger never lands on a key; nil when there is no grid.
    private func pullPoints(_ from: Double, _ to: Double) -> (a: XCUICoordinate, b: XCUICoordinate, p0: [Double], p1: [Double])? {
        let grid = element(Seen.screenGrid)
        guard grid.exists else { return nil }
        let frame = grid.frame
        let top = Double(frame.minY)
        var bottom = Double(frame.maxY)
        let bar = element(Seen.screenKeyBar)
        if bar.exists { bottom = min(bottom, Double(bar.frame.minY) - 20) }
        let height = max(1, bottom - top)
        let x = Double(frame.midX)
        let y0 = top + height * from
        let y1 = top + height * to
        let origin = app.coordinate(withNormalizedOffset: CGVector(dx: 0, dy: 0))
        return (origin.withOffset(CGVector(dx: x, dy: y0)), origin.withOffset(CGVector(dx: x, dy: y1)), [x, y0], [x, y1])
    }

    /// The Mac's clock now, in milliseconds, as the stand-in stamps its reads.
    private func nowMs() -> Double { Date().timeIntervalSince1970 * 1000 }

    /// `pull:<label>:<from>:<to>`: ONE drag along the grid from `from` to `to`
    /// of its height (a pull down past the top is a drag DOWN the grid, 0.3 to
    /// 0.75, PS16's drag, which M3 read at least 66 pt past the edge on every
    /// device; a pull up past the bottom the same drag the other way), pressed
    /// 0.05 s, moved at 600 pt a second, held 0.3 s and lifted, and the
    /// Terminal read before it and 1.2 s after, so the page it sent has landed.
    private func pull(_ spec: String, blind: Bool) {
        let parts = spec.split(separator: ":").map(String.init)
        let label = parts.first ?? "pull"
        let from = Double(parts.count > 1 ? parts[1] : "0.3") ?? 0.3
        let to = Double(parts.count > 2 ? parts[2] : "0.75") ?? 0.75
        let step = blind ? "pull-blind" : "pull"
        let startedAt = nowMs()
        guard element(Seen.screenGrid).waitForExistence(timeout: 5), let points = pullPoints(from, to) else {
            lines.emit(["step": step, "label": label, "grid": false, "startedAt": startedAt, "endedAt": nowMs()])
            return
        }
        let before: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        let dragAt = nowMs()
        points.a.press(forDuration: 0.05, thenDragTo: points.b, withVelocity: XCUIGestureVelocity(600), thenHoldForDuration: 0.3)
        Thread.sleep(forTimeInterval: 1.2)
        let after: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        lines.emit(["step": step, "label": label, "grid": true, "from": points.p0, "to": points.p1, "startedAt": startedAt, "dragAt": dragAt, "endedAt": nowMs(), "before": before, "after": after])
    }

    /// `pull-pinch:<label>`: a pinch out and back in on the grid, which begins
    /// no pan (M3), the Terminal read before and after.
    private func pullPinch(_ label: String, blind: Bool) {
        let step = blind ? "pull-pinch-blind" : "pull-pinch"
        let startedAt = nowMs()
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 5) else {
            lines.emit(["step": step, "label": label, "grid": false, "startedAt": startedAt, "endedAt": nowMs()])
            return
        }
        let before: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        grid.pinch(withScale: 1.6, velocity: 1.5)
        Thread.sleep(forTimeInterval: 0.8)
        grid.pinch(withScale: 0.62, velocity: -1.5)
        Thread.sleep(forTimeInterval: 1.2)
        let after: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        lines.emit(["step": step, "label": label, "grid": true, "startedAt": startedAt, "endedAt": nowMs(), "before": before, "after": after])
    }

    /// `pull-held:<label>`: a long press on row 3, which selects a word, then a
    /// drag down the grid well below it (0.45 to 0.9, clear of the
    /// selection's handles) with the selection held, which M3 measured does
    /// begin the pan. The selection is left as it is; the next step leaves
    /// the session.
    private func pullHeld(_ label: String, blind: Bool) {
        let step = blind ? "pull-held-blind" : "pull-held"
        let startedAt = nowMs()
        let row = element(Seen.screenRow + "3")
        guard row.waitForExistence(timeout: 5), let points = pullPoints(0.45, 0.9) else {
            lines.emit(["step": step, "label": label, "grid": false, "startedAt": startedAt, "endedAt": nowMs()])
            return
        }
        row.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.5)).press(forDuration: 1.0)
        let selected = element(Seen.screenCopy).waitForExistence(timeout: 5)
        let before: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        let dragAt = nowMs()
        points.a.press(forDuration: 0.05, thenDragTo: points.b, withVelocity: XCUIGestureVelocity(600), thenHoldForDuration: 0.3)
        Thread.sleep(forTimeInterval: 1.2)
        let heldAfter = element(Seen.screenCopy).exists
        let after: Any = blind ? (NSNull() as Any) : (terminalReading() as Any)
        lines.emit(["step": step, "label": label, "grid": true, "selected": selected, "heldAfter": heldAfter, "startedAt": startedAt, "dragAt": dragAt, "endedAt": nowMs(), "before": before, "after": after])
    }

    /// `pull-zoom:<label>`: the grid double-tapped to the reading size (the
    /// zoomed case of D21), the Terminal read before and after, and whether
    /// the key bar came up with it (a pull then stays above it).
    private func pullZoom(_ label: String) {
        let startedAt = nowMs()
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 5) else {
            lines.emit(["step": "pull-zoom", "label": label, "grid": false, "startedAt": startedAt, "endedAt": nowMs()])
            return
        }
        let before = terminalReading()
        grid.doubleTap()
        Thread.sleep(forTimeInterval: 1.5)
        let after = terminalReading()
        lines.emit(["step": "pull-zoom", "label": label, "grid": true, "keyBar": element(Seen.screenKeyBar).exists, "startedAt": startedAt, "endedAt": nowMs(), "before": before, "after": after])
    }

    /// `scroll-hold` (PS13): the finger lifted, a reading every half second (or
    /// `every`) for `seconds`, so pages landing are seen one by one.
    private func scrollHold(seconds: TimeInterval, step: String, every: TimeInterval = 0.5) {
        var readings: [[String: Any]] = []
        let deadline = Date().addingTimeInterval(seconds)
        while Date() < deadline {
            readings.append(terminalReading())
            Thread.sleep(forTimeInterval: every)
        }
        lines.emit(["step": step, "readings": readings])
    }

    /// `fling-up` (PS13): one fast swipe down the grid, then four seconds of readings.
    private func flingUp() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("fling-up") }
        let before = terminalReading()
        grid.swipeDown(velocity: .fast)
        lines.emit(["step": "fling-up", "before": before])
        scrollHold(seconds: 4, step: "fling-hold")
    }

    /// `to-live` (PS13): the button back to the live bottom pressed, then read.
    private func toLive() {
        let button = element(Seen.screenToLive)
        let found = button.waitForExistence(timeout: 5)
        let before = terminalReading()
        if found { button.tap() }
        Thread.sleep(forTimeInterval: 1.2)
        lines.emit(["step": "to-live", "found": found, "before": before, "after": terminalReading()])
    }

    /// `scroll-key:<name>` (PS13): scrolled back with one drag, then one key
    /// of the bar pressed (its ready line waits for the probe's file), and the
    /// Terminal read: typing returns it to the live bottom (D27).
    private func scrollKey(_ name: String) {
        guard element(Seen.screenGrid).waitForExistence(timeout: 10) else { return missing("scroll-key") }
        let key = raiseKeys(name)
        guard key.waitForExistence(timeout: 10) else { return missing("scroll-key") }
        dragUp()
        Thread.sleep(forTimeInterval: 1.2)
        let scrolled = terminalReading()
        let seq = lines.emit(["step": "scroll-key-ready", "key": name])
        _ = ack("screen-\(seq)")
        if key.exists { key.tap() }
        Thread.sleep(forTimeInterval: 1.2)
        lines.emit(["step": "scroll-key", "key": name, "scrolled": scrolled, "after": terminalReading(), "auth": ownerCheckUp()])
        let hide = element(Seen.screenKey + Seen.keyHide)
        if hide.exists { hide.tap() }
        Thread.sleep(forTimeInterval: 0.6)
    }

    /// `keyboard-glitch` (PS14, section 14 M12): row 0 and the grid read at
    /// rest, with the keyboard up (and the line under the grid against the
    /// keyboard's top), right after the bar's hide key, and 2 s later; then a
    /// long press and drag along row 3 with Copy and the ⋯ (Phase 337.3; the
    /// icon and End before it) read for whether each can be pressed, and
    /// where, while it is held, Copy pressed (the probe
    /// reads the pasteboard on its file), and row 0 read after. Then, with the
    /// keyboard up again and the terminal scrolled back, the button back to
    /// live against the keyboard's top, and the hide key.
    private func keyboardGlitch() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("keyboard-glitch") }
        let rest = terminalReading()
        grid.tap()
        _ = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        passKeyboardIntroduction()
        Thread.sleep(forTimeInterval: 1)
        let up = terminalReading()
        let hide = element(Seen.screenKey + Seen.keyHide)
        let hid = hide.waitForExistence(timeout: 5)
        if hid { hide.tap() }
        Thread.sleep(forTimeInterval: 0.6)
        let after = terminalReading()
        Thread.sleep(forTimeInterval: 2)
        let later = terminalReading()
        // The long press along row 3, read where the row is drawn now.
        let row = element(Seen.screenRow + "3")
        var copyHeld: [String: Any] = [:]
        var rowLabel: String?
        if row.waitForExistence(timeout: 5) {
            rowLabel = row.label
            let start = row.coordinate(withNormalizedOffset: CGVector(dx: 0.02, dy: 0.5))
            let end = row.coordinate(withNormalizedOffset: CGVector(dx: 0.9, dy: 0.5))
            start.press(forDuration: 1.0, thenDragTo: end)
            let copy = element(Seen.screenCopy)
            let copyUp = copy.waitForExistence(timeout: 5)
            // Phase 337.3: Copy beside the ⋯, the top right's one item.
            let menu = menuButton()
            copyHeld = [
                "copy": copyUp && copy.isHittable,
                "menu": menu.exists && menu.isHittable,
                "copyFrame": copyUp ? frameOf(copy.frame) as Any : NSNull(),
                "menuFrame": menu.exists ? frameOf(menu.frame) as Any : NSNull(),
                "end": element(Seen.sessionEnd).exists && element(Seen.sessionEnd).isHittable,
                "reading": terminalReading()
            ]
            if copyUp { copy.tap() }
        }
        let copied = lines.emit(["step": "glitch-copied", "row": rowLabel.map { $0 as Any } ?? NSNull(), "held": copyHeld])
        _ = ack("screen-\(copied)")
        Thread.sleep(forTimeInterval: 0.6)
        let afterPress = terminalReading()
        // The keyboard up again, scrolled back: the button over the keyboard's top.
        grid.tap()
        _ = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        Thread.sleep(forTimeInterval: 0.8)
        dragUp()
        Thread.sleep(forTimeInterval: 1.2)
        let scrolledUp = terminalReading()
        let hide2 = element(Seen.screenKey + Seen.keyHide)
        if hide2.exists { hide2.tap() }
        Thread.sleep(forTimeInterval: 0.6)
        let live = element(Seen.screenToLive)
        if live.exists { live.tap() }
        Thread.sleep(forTimeInterval: 1)
        lines.emit([
            "step": "keyboard-glitch",
            "hideKey": hid,
            "rest": rest,
            "up": up,
            "after": after,
            "later": later,
            "afterPress": afterPress,
            "scrolledUp": scrolledUp,
            "end": terminalReading()
        ])
    }

    /// `tray-keyboard` (PS12k, the 337.1 fix round): on the Terminal with the
    /// question's tray drawn, the terminal tapped so the keyboard rises, read,
    /// the bar's key that puts it away pressed, and read again. Raising the
    /// keyboard over the tray froze the 337.1 build (an AttributeGraph cycle
    /// reached from the key field taking the keyboard inside SwiftUI's own
    /// update). A line says the step began, so a step that began and never
    /// ended is told from one that never ran.
    private func trayKeyboard() {
        guard poll({ self.has($0, Seen.screenScreen) && $0.contains { self.index($0.id, after: Seen.sessionChoicePressPrefix) != nil } }) else { return missing("tray-keyboard") }
        let count = { (found: [Found]) in found.filter { self.index($0.id, after: Seen.sessionChoicePressPrefix) != nil }.count }
        let trayBefore = count(tree())
        lines.emit(["step": "tray-keyboard-start", "trayBefore": trayBefore])
        element(Seen.screenGrid).tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 10)
        passKeyboardIntroduction()
        Thread.sleep(forTimeInterval: 1)
        let trayUp = count(tree())
        let hide = element(Seen.screenKey + Seen.keyHide)
        let hid = hide.waitForExistence(timeout: 5)
        if hid { hide.tap() }
        Thread.sleep(forTimeInterval: 1.5)
        let trayAfter = count(tree())
        lines.emit(["step": "tray-keyboard", "keyboard": up, "hideKey": hid, "trayBefore": trayBefore, "trayUp": trayUp, "trayAfter": trayAfter, "state": Int(app.state.rawValue)])
    }

    /// `tray-press:<n>` (PS12): on the Terminal, the question's tray read (each
    /// press's label and frame, the command, the grid), the probe told, option
    /// `n` pressed, and the Terminal read after; no owner check at any moment.
    private func trayPress(_ n: Int) {
        guard poll({ self.has($0, Seen.screenScreen) && $0.contains { self.index($0.id, after: Seen.sessionChoicePressPrefix) != nil } }) else { return missing("tray-press") }
        let found = tree()
        var presses: [[String: Any]] = []
        for f in found {
            guard let i = index(f.id, after: Seen.sessionChoicePressPrefix) else { continue }
            presses.append(["n": i, "label": f.label, "frame": frameOf(f.frame), "enabled": element(f.id).isEnabled])
        }
        let tray: [String: Any] = [
            "face": faceOf(found),
            "presses": presses,
            "command": find(found, Seen.sessionCommand).map { $0.label as Any } ?? NSNull(),
            "grid": find(found, Seen.screenGrid).map { frameOf($0.frame) as Any } ?? NSNull()
        ]
        guard replyAck("tray-offer", ["n": n, "tray": tray]) else { return missing("tray-press") }
        let press = element(Seen.sessionChoicePress(n))
        guard press.exists, press.isHittable else { return missing("tray-press") }
        press.tap()
        var faceID = false
        var line: String?
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            if ownerCheckUp() { faceID = true }
            let now = tree()
            if let l = find(now, Seen.sessionReplyLine), !l.label.isEmpty { line = l.label }
            if line != nil || !now.contains(where: { index($0.id, after: Seen.sessionChoicePressPrefix) != nil }) { break }
            Thread.sleep(forTimeInterval: 0.1)
        }
        Thread.sleep(forTimeInterval: 1.5)
        lines.emit(["step": "tray-pressed", "n": n, "faceId": faceID, "line": line.map { $0 as Any } ?? NSNull(), "after": terminalReading()])
    }

    // MARK: Phase 333.1: a stranger's first run (build/p3331/SPEC.md §7.7)

    /// The resting pairing face, read before anything is pressed: the steps,
    /// Scan code and the foot, then every label on the screen and the setup
    /// ids with their element type (`setup-inventory`). Nothing is pressed,
    /// and no link ever is: the presses are SiteLinkTests'.
    private func setupRead() {
        guard poll({ has($0, Seen.pairingScreen) && has($0, Seen.pairingScanCode) }) else { return missing("setup-read") }
        Thread.sleep(forTimeInterval: 1)
        setupInventory("setup-read")
        dump("setup-read")
    }

    /// Scan code pressed, and nothing else: whether the camera's square was
    /// there before the press, and the screen after it. A Simulator has no
    /// camera, so iOS asks nothing here; the question is his checklist's C4.
    private func setupScan() {
        let press = element(Seen.pairingScanCode)
        guard press.waitForExistence(timeout: wait) else { return missing("setup-scan") }
        let before = tree()
        lines.emit(["step": "setup-scan-before", "scanner": has(before, Seen.pairingScanner), "point": has(before, Seen.pairingPoint)])
        press.tap()
        _ = poll { has($0, Seen.pairingScanner) }
        Thread.sleep(forTimeInterval: 1)
        dump("setup-scan")
    }

    /// The Settings tab's About card, brought into view: its version and the
    /// three pages of Tortie's own site, each printed with its type. Pressed:
    /// nothing.
    private func setupSettings() {
        guard selectTab(Seen.tabSettings), poll({ has($0, Seen.settingsScreen) && has($0, Seen.settingsSupport) }) else {
            return missing("setup-settings")
        }
        var tries = 0
        while !element(Seen.settingsSupport).isHittable && tries < 6 {
            element(Seen.settingsScreen).swipeUp()
            tries += 1
        }
        Thread.sleep(forTimeInterval: 1)
        setupInventory("setup-settings")
        dump("setup-settings")
    }

    /// The list's failure under a door the probe shuts (`shut`) or holds
    /// (`held`): the probe hears `setup-failure-before`, does it, and writes
    /// `setup-<tag>`; the list is then asked again (its Try again when drawn,
    /// else a pull) until it draws a failure whose words are not the ones it
    /// drew before this step, because the step before may have left its own
    /// sentence on screen. A held read is said only after the client's own
    /// 15 s, so it is asked again no sooner than 20 s apart.
    private func setupFailure(_ tag: String) {
        let name = "setup-failure-" + tag
        if !has(tree(), Seen.listScreen) { _ = selectTab(Seen.tabSessions) }
        guard poll({ has($0, Seen.listScreen) }) else { return missing(name) }
        let before = find(tree(), Seen.listFailure)?.label
        lines.emit(["step": "setup-failure-before", "tag": tag, "failure": before.map { $0 as Any } ?? NSNull()])
        guard ack("setup-" + tag) else { return missing(name) }
        let deadline = Date().addingTimeInterval(wait)
        var asked = Date.distantPast
        var asks = 0
        while Date() < deadline {
            let found = tree()
            if let failure = find(found, Seen.listFailure), !failure.label.isEmpty, failure.label != before { break }
            if Date().timeIntervalSince(asked) > 20 {
                let retry = element(Seen.retry(Seen.listFailure))
                if has(found, Seen.retry(Seen.listFailure)) && retry.exists {
                    retry.tap()
                } else {
                    pull(Seen.listScreen)
                }
                asked = Date()
                asks += 1
            }
            Thread.sleep(forTimeInterval: 0.5)
        }
        Thread.sleep(forTimeInterval: 1)
        lines.emit(["step": "setup-failure", "tag": tag, "asks": asks])
        setupInventory(name)
        dump(name)
    }

    /// The pairing line after a code the seam handed at launch: once it is
    /// no longer the not-paired line (a code from another version is said at
    /// once), or after the step's wait.
    private func setupCode() {
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            let found = tree()
            if let line = find(found, Seen.pairingLine), !line.label.isEmpty, line.label != Seen.notPairedLine { break }
            Thread.sleep(forTimeInterval: 0.25)
        }
        Thread.sleep(forTimeInterval: 1)
        dump("setup-code")
    }

    /// Every label on the screen, named or not, so a word the probe must never
    /// see (`sample`) is looked for everywhere; and each setup id with its
    /// element type, label and frame.
    private func setupInventory(_ name: String) {
        guard let root = try? app.snapshot() else {
            lines.emit(["step": "setup-inventory", "for": name, "labels": [String](), "elements": [[String: Any]]()])
            return
        }
        var labels: [String] = []
        var elements: [[String: Any]] = []
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if !node.label.isEmpty { labels.append(node.label) }
            if !node.identifier.isEmpty, Seen.isSetup(node.identifier) {
                elements.append([
                    "id": node.identifier,
                    "label": node.label,
                    "button": node.elementType == .button,
                    "frame": frameOf(node.frame)
                ])
            }
            stack.append(contentsOf: node.children.reversed())
        }
        lines.emit(["step": "setup-inventory", "for": name, "labels": labels, "elements": elements])
    }

    // MARK: Phase 333.3: See a sample (build/p3333/SPEC.md section 7.4)

    /// `sample-see`: See a sample pressed on Pairing (at rest under Scan code,
    /// or under the camera's line after it). Nothing about the sample is
    /// judged here; the probe reads the dumps.
    private func sampleSee() {
        guard poll({ self.has($0, Seen.pairingScreen) && self.has($0, Seen.pairingSeeSample) }) else { return missing("sample-see") }
        openSample(on: Seen.pairingScreen, press: Seen.pairingSeeSample, step: "sample-see")
    }

    /// `sample-see-settings`: the Settings tab of a paired phone, its See a
    /// sample row (under Unpair) brought into view and pressed.
    private func sampleSeeSettings() {
        guard selectTab(Seen.tabSettings), poll({ self.has($0, Seen.settingsScreen) }) else { return missing("sample-see-settings") }
        // What iOS allows is read on appear: a moment for the page to settle.
        Thread.sleep(forTimeInterval: 1)
        openSample(on: Seen.settingsScreen, press: Seen.settingsSeeSample, step: "sample-see-settings")
    }

    /// The press, brought into view on `screen` first, the page dumped as
    /// `sample-before` (the line Pairing drew, the rows Settings drew), the
    /// press, and the Sample bar waited for. Then `sample-open` and, when
    /// P316_ACKS names a directory, the probe's file `sample-<seq>`, so its
    /// count of the relay's connections is taken before anything else in
    /// the sample happens; then the first tab's read waited for and the page
    /// dumped as `sample-open`.
    private func openSample(on screen: String, press id: String, step: String) {
        let button = element(id)
        guard button.waitForExistence(timeout: 10) else { return missing(step) }
        var tries = 0
        while !(button.exists && button.isHittable) && tries < 6 {
            element(screen).swipeUp()
            Thread.sleep(forTimeInterval: 0.6)
            tries += 1
        }
        dump("sample-before")
        guard button.isHittable else { return missing(step) }
        button.tap()
        guard poll({ self.has($0, Seen.sampleBar) }) else { return missing(step) }
        inSample = true
        let seq = lines.emit(["step": "sample-open", "for": step, "from": screen])
        let acked = acks == nil ? false : ack("sample-\(seq)", within: 60)
        _ = poll { found in !self.has(found, Seen.needsLoading) && !self.has(found, Seen.listLoading) }
        Thread.sleep(forTimeInterval: 1)
        lines.emit(["step": "sample-opened", "for": step, "acked": acked])
        dump("sample-open")
    }

    /// `sample-leave`: `sample-leaving` printed and the probe's file waited
    /// for BEFORE the press (a paired phone reads its Mac as soon as it has
    /// left, and that read is not the sample's), Leave sample pressed, a root
    /// page with no Sample bar waited for, its first read waited for, then
    /// `sample-left` saying which page it is, and a dump `sample-left`.
    private func sampleLeave() {
        let button = element(Seen.sampleLeave)
        guard button.waitForExistence(timeout: 10) else { return missing("sample-leave") }
        let seq = lines.emit(["step": "sample-leaving"])
        let acked = acks == nil ? false : ack("sample-\(seq)", within: 60)
        button.tap()
        let landed = poll { found in
            !self.has(found, Seen.sampleBar) && Seen.sampleRoots.contains { self.has(found, $0.id) }
        }
        _ = poll { found in !self.has(found, Seen.needsLoading) && !self.has(found, Seen.listLoading) }
        Thread.sleep(forTimeInterval: 1)
        let found = tree()
        inSample = has(found, Seen.sampleBar)
        let page = Seen.sampleRoots.first { has(found, $0.id) }
        lines.emit([
            "step": "sample-left",
            "acked": acked,
            "landed": landed,
            "page": page.map { $0.word as Any } ?? NSNull(),
            "bar": has(found, Seen.sampleBar),
            "label": has(found, Seen.sampleLabel)
        ])
        dump("sample-left")
    }

    /// `sample-inventory:<tag>`: every element of ONE snapshot that has an
    /// identifier or a label, with its type, whether it is a button and its
    /// frame, beside the window and the orientation, so the probe can hold the
    /// Sample bar above everything else on the page and find any word
    /// anywhere on it. Each element inside a scroll container carries `clip`,
    /// the part of the window its containers show (the intersection of their
    /// frames), because XCUITest reports a row scrolled out of view at its
    /// unclipped frame (the fix round: Catch Me Up's turns scrolled above it
    /// read as over the bar). And the page says whether iOS can hit the bar's
    /// two words at their centres (`barHittable`), which is what a person's
    /// tap meets.
    private func sampleInventory(_ tag: String) {
        Thread.sleep(forTimeInterval: 1)
        guard let root = try? app.snapshot() else {
            lines.emit(["step": "sample-inventory", "for": tag, "read": false, "inSample": inSample, "elements": [[String: Any]]()])
            return
        }
        var elements: [[String: Any]] = []
        var stack: [(node: XCUIElementSnapshot, clip: CGRect?)] = [(root, nil)]
        while let next = stack.popLast() {
            let node = next.node
            let clip = next.clip
            if !node.identifier.isEmpty || !node.label.isEmpty {
                var entry: [String: Any] = [
                    "id": node.identifier,
                    "label": node.label,
                    "type": Int(node.elementType.rawValue),
                    "button": node.elementType == .button,
                    "frame": frameOf(node.frame)
                ]
                if let clip { entry["clip"] = frameOf(clip) }
                elements.append(entry)
            }
            let contains = Seen.scrollContainers.contains(node.elementType) || Seen.scrollContainerIds.contains(node.identifier)
            let inner = contains ? (clip.map { $0.intersection(node.frame) } ?? node.frame) : clip
            stack.append(contentsOf: node.children.reversed().map { ($0, inner) })
        }
        let hittable: [String: Any] = [
            "label": element(Seen.sampleLabel).exists && element(Seen.sampleLabel).isHittable,
            "leave": element(Seen.sampleLeave).exists && element(Seen.sampleLeave).isHittable
        ]
        lines.emit([
            "step": "sample-inventory",
            "for": tag,
            "read": true,
            "inSample": inSample,
            "sampleLabel": elements.contains { ($0["id"] as? String) == Seen.sampleLabel },
            "barHittable": hittable,
            "window": [Double(root.frame.width), Double(root.frame.height)],
            "orientation": XCUIDevice.shared.orientation.rawValue,
            "elements": elements
        ])
    }

    // MARK: Phase 337.3: the terminal fills the phone

    /// The ⋯ itself: a button carrying its identifier (SwiftUI hands the menu
    /// and its button the same one, build/p3373/SPEC.md section 14 M5), else
    /// any element that carries it.
    private func menuButton() -> XCUIElement {
        let button = app.buttons.matching(identifier: Seen.terminalMenu).firstMatch
        return button.exists ? button : element(Seen.terminalMenu)
    }

    /// An item of the open menu: by its identifier, and only when that is
    /// absent by one of its words (`via` says which).
    private func menuItem(id: String, words: [String]) -> (element: XCUIElement, via: String)? {
        let byId = app.buttons.matching(identifier: id).firstMatch
        if byId.exists { return (byId, "id") }
        for word in words {
            let byLabel = app.buttons.matching(NSPredicate(format: "label == %@", word)).firstMatch
            if byLabel.exists { return (byLabel, "label") }
        }
        return nil
    }

    /// An item read into the line the probe reads.
    private func itemLine(_ item: MenuItemRead) -> [String: Any] {
        ["id": item.identifier, "label": item.label, "enabled": item.enabled, "frame": frameOf(item.frame), "via": item.via]
    }

    /// THE ONE HELPER THAT OPENS THE ⋯ (build/p3373/SPEC.md section 7.3). Any
    /// confirmation still leaving is waited for first (section 14 M7: a menu
    /// opened one second after a dialog's Cancel on iOS 26.3 showed no item);
    /// then `terminal-menu` is tapped and its first item waited for up to 5 s,
    /// tapped once more if none came. It prints ONE `terminal-menu` line: the
    /// ⋯'s frame, label and whether it could be pressed, the navigation
    /// bar's frame, each of the two items (by identifier, else by its words,
    /// `via` printed), every row of the open menu from one snapshot (the
    /// buttons in the column its first item stands in, top first), and the
    /// owner check's glyph: the open menu's image whose identifier is
    /// `faceid`, `touchid` or `lock`. The menu is left OPEN; the caller
    /// presses an item or calls `closeTerminalMenu`.
    @discardableResult
    private func openTerminalMenu(for step: String) -> MenuRead {
        let settle = Date().addingTimeInterval(5)
        while (app.sheets.firstMatch.exists || app.alerts.firstMatch.exists) && Date() < settle {
            Thread.sleep(forTimeInterval: 0.2)
        }
        let menu = menuButton()
        let nav = app.navigationBars.firstMatch
        let found = menu.waitForExistence(timeout: 10)
        let menuFrame: Any = found ? frameOf(menu.frame) : NSNull()
        let menuLabel: Any = found ? menu.label : NSNull()
        let menuHittable = found && menu.isHittable
        let navFrame: Any = nav.exists ? frameOf(nav.frame) : NSNull()
        var opened = false
        var taps = 0
        while found && !opened && taps < 2 {
            taps += 1
            menu.tap()
            let deadline = Date().addingTimeInterval(5)
            while !opened && Date() < deadline {
                opened = menuItem(id: Seen.terminalMenuCatchUp, words: [Seen.catchMeUpWords]) != nil
                if !opened { Thread.sleep(forTimeInterval: 0.1) }
            }
        }
        var catchUp: MenuItemRead?
        var end: MenuItemRead?
        var rows: [[String: Any]] = []
        var glyphs: [[String: String]] = []
        var glyphVia = "none"
        if opened {
            for (id, words) in [(Seen.terminalMenuCatchUp, [Seen.catchMeUpWords]), (Seen.terminalMenuEnd, [Seen.endSessionWords, Seen.endingWords])] {
                guard let hit = menuItem(id: id, words: words) else { continue }
                let read = MenuItemRead(element: hit.element, via: hit.via, identifier: hit.element.identifier, label: hit.element.label, enabled: hit.element.isEnabled, frame: hit.element.frame)
                if id == Seen.terminalMenuCatchUp { catchUp = read } else { end = read }
            }
            // ONE snapshot: the menu's rows and the images inside them.
            if let anchor = catchUp?.frame ?? end?.frame, let root = try? app.snapshot() {
                var buttons: [XCUIElementSnapshot] = []
                var images: [XCUIElementSnapshot] = []
                var stack: [XCUIElementSnapshot] = [root]
                while let node = stack.popLast() {
                    if node.elementType == .button { buttons.append(node) }
                    if node.elementType == .image { images.append(node) }
                    stack.append(contentsOf: node.children.reversed())
                }
                let column = buttons.filter { abs($0.frame.minX - anchor.minX) <= 2 && abs($0.frame.width - anchor.width) <= 2 && $0.frame.height > 0 }
                var seenRows = Set<String>()
                for b in column.sorted(by: { $0.frame.minY < $1.frame.minY }) {
                    let key = "\(Int(b.frame.minY.rounded()))|\(b.identifier)|\(b.label)"
                    guard seenRows.insert(key).inserted else { continue }
                    rows.append(["id": b.identifier, "label": b.label, "enabled": b.isEnabled, "frame": frameOf(b.frame)])
                }
                let owner = images.filter { Seen.ownerGlyphs.contains($0.identifier) }
                let inRows = owner.filter { img in column.contains { $0.frame.contains(CGPoint(x: img.frame.midX, y: img.frame.midY)) } }
                let chosen = inRows.isEmpty ? owner : inRows
                glyphVia = chosen.isEmpty ? "none" : (inRows.isEmpty ? "app" : "row")
                var seenGlyph = Set<String>()
                for img in chosen where seenGlyph.insert(img.identifier).inserted {
                    glyphs.append(["id": img.identifier, "label": img.label])
                }
            }
        }
        let glyph = glyphs.first?["id"] ?? ""
        lines.emit([
            "step": "terminal-menu",
            "for": step,
            "found": found,
            "menu": found ? ["label": menuLabel, "frame": menuFrame, "hittable": menuHittable] as Any : NSNull(),
            "nav": navFrame,
            "taps": taps,
            "opened": opened,
            "catchUp": catchUp.map(itemLine) ?? NSNull(),
            "end": end.map(itemLine) ?? NSNull(),
            "rows": rows,
            "glyphs": glyphs,
            "glyph": glyph,
            "glyphVia": glyphVia,
            "orientation": XCUIDevice.shared.orientation.rawValue
        ])
        return MenuRead(found: found, opened: opened, catchUp: catchUp, end: end, glyph: glyph, glyphs: glyphs)
    }

    /// The open ⋯ menu put away with no item pressed: one press on the status
    /// line's leading edge, which the menu never covers (it hangs from the
    /// bar's trailing edge) and which does nothing if the press reaches it;
    /// with no status line, the bar between the back button and the menu.
    /// Waits up to 3 s for the menu to go and prints whether it went.
    private func closeTerminalMenu(for step: String) {
        guard let first = menuItem(id: Seen.terminalMenuCatchUp, words: [Seen.catchMeUpWords]) else { return }
        let items = [first.element.frame] + [menuItem(id: Seen.terminalMenuEnd, words: [Seen.endSessionWords, Seen.endingWords])?.element.frame].compactMap { $0 }
        var point: CGPoint?
        if let status = find(tree(), Seen.terminalStatus)?.frame, status.height > 0 {
            point = CGPoint(x: status.minX + 8, y: status.midY)
        } else {
            let nav = app.navigationBars.firstMatch
            if nav.exists {
                let back = nav.buttons.element(boundBy: 0)
                let left = back.exists ? back.frame.maxX + 8 : nav.frame.minX + 8
                point = CGPoint(x: left, y: nav.frame.midY)
            }
        }
        if let p = point, items.contains(where: { $0.contains(p) }) { point = nil }
        let at = point ?? CGPoint(x: 8, y: app.frame.height * 0.2)
        app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: at.x, dy: at.y)).tap()
        var gone = false
        let deadline = Date().addingTimeInterval(3)
        while !gone && Date() < deadline {
            gone = menuItem(id: Seen.terminalMenuCatchUp, words: [Seen.catchMeUpWords]) == nil
            if !gone { Thread.sleep(forTimeInterval: 0.1) }
        }
        lines.emit(["step": "terminal-menu-closed", "for": step, "gone": gone, "at": [Double(at.x), Double(at.y)]])
    }

    /// Every identified element inside the navigation bar's frame (a point of
    /// slack each way): what the Terminal's top bar holds, on any build.
    private func navIds(_ found: [Found], _ nav: CGRect?) -> [[String: Any]] {
        guard let nav, nav.height > 0 else { return [] }
        var seen = Set<String>()
        return found.filter { f in
            f.frame.minY >= nav.minY - 1 && f.frame.maxY <= nav.maxY + 1 && f.frame.height > 0 && seen.insert(f.id).inserted
        }.map { ["id": $0.id, "label": $0.label, "frame": frameOf($0.frame)] }
    }

    /// Every identifier on the page once, the terminal's rows and history and
    /// an answer's blocks left out, so a press that should be gone is looked for.
    private func pageIds(_ found: [Found]) -> [String] {
        var seen = Set<String>()
        return found.map(\.id).filter { id in
            !id.hasPrefix(Seen.screenRow) && !id.hasPrefix(Seen.screenHistory) && !id.hasPrefix(Seen.md) && seen.insert(id).inserted
        }
    }

    /// The Terminal's chrome from ONE snapshot (build/p3373/SPEC.md D15 to
    /// D17): the navigation bars, the first one's words and every identified
    /// element inside it, the ⋯, the status line, the tray's presses, the tab bars with
    /// their buttons (label, badge value, frame), any button outside a bar
    /// that carries a tab's word, every Copy (`screen-copy`, one at a time),
    /// the grid, End's line, the window and the orientation; and, beside the
    /// snapshot, whether the ⋯ can be pressed.
    private func chromeReading() -> [String: Any] {
        guard let root = try? app.snapshot() else { return ["read": false] }
        var navs: [CGRect] = []
        var tabs: [CGRect] = []
        var tabButtons: [[String: Any]] = []
        var buttons: [XCUIElementSnapshot] = []
        var found: [Found] = []
        var stack: [(XCUIElementSnapshot, Bool)] = [(root, false)]
        while let (node, inTab) = stack.popLast() {
            let isTab = node.elementType == .tabBar
            if node.elementType == .navigationBar { navs.append(node.frame) }
            if isTab { tabs.append(node.frame) }
            if node.elementType == .button {
                buttons.append(node)
                if inTab { tabButtons.append(["label": node.label, "value": (node.value as? String).map { $0 as Any } ?? NSNull(), "frame": frameOf(node.frame)]) }
            }
            if !node.identifier.isEmpty { found.append(Found(id: node.identifier, label: node.label, frame: node.frame)) }
            for child in node.children.reversed() { stack.append((child, inTab || isTab)) }
        }
        let navFrame = navs.first
        let inNav = { (f: CGRect) in navs.contains { $0.insetBy(dx: -1, dy: -1).contains(f) } }
        let tabWords = buttons.filter { b in Seen.tabWords.contains(b.label) && !inNav(b.frame) && b.identifier != "BackButton" }.map { ["label": $0.label, "frame": frameOf($0.frame)] as [String: Any] }
        let tray = found.compactMap { f -> [String: Any]? in
            guard let n = index(f.id, after: Seen.sessionChoicePressPrefix) else { return nil }
            return ["n": n, "label": f.label, "frame": frameOf(f.frame)]
        }
        let part = { (id: String) -> Any in self.find(found, id).map { ["label": $0.label, "frame": self.frameOf($0.frame)] as Any } ?? NSNull() }
        let menu = menuButton()
        return [
            "read": true,
            "navs": navs.count,
            "nav": navFrame.map { frameOf($0) as Any } ?? NSNull(),
            // The bar's words (PL4 holds the session's name among them upright again).
            "navTexts": navTexts(),
            "navIds": navIds(found, navFrame),
            "menu": part(Seen.terminalMenu),
            "menuHittable": menu.exists && menu.isHittable,
            "status": part(Seen.terminalStatus),
            "endLine": part(Seen.sessionEndLine),
            "tray": tray,
            "tabBars": tabs.count,
            "tabBar": tabs.first.map { frameOf($0) as Any } ?? NSNull(),
            "tabButtons": tabButtons,
            "tabWords": tabWords,
            "copies": found.filter { $0.id == Seen.screenCopy }.map { frameOf($0.frame) },
            "grid": part(Seen.screenGrid),
            "toLive": part(Seen.screenToLive),
            "window": [Double(root.frame.width), Double(root.frame.height)],
            "orientation": XCUIDevice.shared.orientation.rawValue
        ]
    }

    /// SpringBoard's status bar as XCUITest reads it: printed and never graded
    /// (section 14 M8, it is reported shown whether or not it is).
    private func statusBarFrame() -> Any {
        let bar = springboard.statusBars.firstMatch
        return bar.exists ? frameOf(bar.frame) : NSNull()
    }

    /// `chrome`: the chrome, the status bar and the Terminal, now.
    private func emitChrome(_ step: String) {
        lines.emit(["step": step, "chrome": chromeReading(), "statusBar": statusBarFrame(), "reading": terminalReading()])
    }

    /// `landscape` and `portrait`: the device turned, 3 s for the page to lay
    /// out, then the chrome, the status bar and the Terminal read.
    private func turn(to orientation: UIDeviceOrientation, step: String) {
        XCUIDevice.shared.orientation = orientation
        Thread.sleep(forTimeInterval: 3)
        emitChrome(step)
    }

    /// The device sideways when it is not already, for a step that runs there.
    private func sideways() {
        guard !XCUIDevice.shared.orientation.isLandscape else { return }
        XCUIDevice.shared.orientation = .landscapeLeft
        Thread.sleep(forTimeInterval: 3)
    }

    /// `fill-hold:<s>` (PF1, PF3, PF4): the finger lifted, the Terminal read
    /// every quarter second for `s` seconds, each reading the grid's frame and
    /// every drawn row with its label and frame, stamped by the clock.
    private func fillHold(seconds: TimeInterval, step: String, extra: [String: Any] = [:]) {
        var readings: [[String: Any]] = []
        let deadline = Date().addingTimeInterval(seconds)
        while Date() < deadline {
            readings.append(terminalReading())
            Thread.sleep(forTimeInterval: 0.25)
        }
        var object: [String: Any] = ["step": step, "seconds": seconds, "readings": readings]
        for (k, v) in extra { object[k] = v }
        lines.emit(object)
    }

    /// `stream-hold:<s>` (PF2): `stream-ready` printed and the probe's
    /// `screen-<seq>` waited for, which starts the stand-in's stream, then the
    /// readings of `fill-hold` for `s` seconds while it streams.
    private func streamHold(seconds: TimeInterval) {
        let seq = lines.emit(["step": "stream-ready", "reading": terminalReading()])
        let acked = ack("screen-\(seq)")
        fillHold(seconds: seconds, step: "stream-hold", extra: ["acked": acked])
    }

    /// `return-hold:<away>:<s>` (PF8, the Phase 337.3 reverify's band): with
    /// the session printing (`stream-ready` printed and the probe's ack
    /// waited for, which starts the stand-in's stream), Catch Me Up through
    /// the ⋯ menu, `away` seconds there while it prints, Back to the
    /// Terminal, then the readings of `fill-hold` for `s` seconds, with the
    /// moment of the return stamped by the same clock as each reading.
    private func returnHold(away: TimeInterval, seconds: TimeInterval) {
        let seq = lines.emit(["step": "stream-ready", "reading": terminalReading()])
        let acked = ack("screen-\(seq)")
        Thread.sleep(forTimeInterval: 1)
        let left = toCatchUp(for: "return-hold")
        Thread.sleep(forTimeInterval: away)
        let back = app.navigationBars.buttons.element(boundBy: 0)
        if back.exists { back.tap() }
        let returned = poll { self.has($0, Seen.screenScreen) }
        let backAt = Date().timeIntervalSince1970 * 1000
        fillHold(seconds: seconds, step: "return-hold", extra: ["acked": acked, "left": left, "returned": returned, "backAt": backAt, "away": away])
    }

    /// `keys-read` (Phase 333.4.1, G12): the grid tapped, the keyboard waited
    /// for, iOS's introduction passed, 1 s, then every key of the bar, the
    /// bar, the window, the orientation and the text size in ONE line, and
    /// the hide key pressed.
    private func keysRead() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("keys-read") }
        grid.tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        passKeyboardIntroduction()
        Thread.sleep(forTimeInterval: 1)
        let keys = keyBarKeys()
        let found = tree()
        let window = (try? app.snapshot())?.frame.size ?? .zero
        lines.emit([
            "step": "keys-read",
            "keyboard": up,
            "keys": keys,
            "bar": find(found, Seen.screenKeyBar).map { frameOf($0.frame) as Any } ?? NSNull(),
            "window": [Double(window.width), Double(window.height)],
            "orientation": XCUIDevice.shared.orientation.rawValue,
            "textSize": textSize.map { $0 as Any } ?? NSNull()
        ])
        let hide = element(Seen.screenKey + Seen.keyHide)
        if hide.waitForExistence(timeout: 3) { hide.tap() }
        Thread.sleep(forTimeInterval: 1)
    }

    /// `pan-sideways` (Phase 333.4.1, G14): the grid double-tapped to the
    /// reading size, the Terminal read, ONE slow drag from 85 to 20 percent of
    /// the window's width with 30 points of downward travel along the grid's
    /// middle (pressed 0.05 s, moved at 300 points a second, held 0.1 s), the
    /// Terminal read again, both printed, and a double tap back to the fitted
    /// size.
    private func panSideways() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("pan-sideways") }
        grid.doubleTap()
        Thread.sleep(forTimeInterval: 1.5)
        let before = terminalReading()
        let window = (try? app.snapshot())?.frame.size ?? .zero
        // Along the grid's middle; if a key bar is up (the double tap's first
        // tap raised the keyboard), above it, so the finger never ends on a key.
        var y = grid.frame.midY
        let bar = element(Seen.screenKeyBar)
        let barTop: Double? = bar.exists ? Double(bar.frame.minY) : nil
        if bar.exists, bar.frame.minY - 40 < y { y = max(grid.frame.minY + 10, bar.frame.minY - 40) }
        let origin = app.coordinate(withNormalizedOffset: CGVector(dx: 0, dy: 0))
        let from = CGVector(dx: window.width * 0.85, dy: y)
        let to = CGVector(dx: window.width * 0.2, dy: y + 30)
        origin.withOffset(from).press(forDuration: 0.05, thenDragTo: origin.withOffset(to), withVelocity: XCUIGestureVelocity(300), thenHoldForDuration: 0.1)
        Thread.sleep(forTimeInterval: 1.5)
        let after = terminalReading()
        lines.emit([
            "step": "pan-sideways",
            "before": before,
            "after": after,
            "from": [Double(from.dx), Double(from.dy)],
            "to": [Double(to.dx), Double(to.dy)],
            "barTop": barTop.map { $0 as Any } ?? NSNull(),
            "window": [Double(window.width), Double(window.height)],
            "orientation": XCUIDevice.shared.orientation.rawValue
        ])
        grid.doubleTap()
        Thread.sleep(forTimeInterval: 1)
    }

    /// Every key of the key bar: its identifier, label, frame and whether it
    /// can be pressed.
    private func keyBarKeys() -> [[String: Any]] {
        tree().filter { $0.id.hasPrefix(Seen.screenKey) && $0.id != Seen.screenKeyBar && $0.id != Seen.screenKeyField }.map { f in
            ["id": f.id, "label": f.label, "frame": frameOf(f.frame), "hittable": element(f.id).isHittable] as [String: Any]
        }
    }

    /// `landscape-type:<b64url>` (PL2): sideways, the grid tapped, the
    /// keyboard and the key bar's keys read, `landscape-type-ready` printed and
    /// the probe's file waited for (it marks the recorder there), the words
    /// typed, the key bar's return pressed, then its hide key, the Terminal
    /// read at each step.
    private func landscapeType(_ b64url: String) {
        guard let text = Self.words(b64url) else { return missing("landscape-type") }
        sideways()
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("landscape-type") }
        let before = terminalReading()
        grid.tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        passKeyboardIntroduction()
        Thread.sleep(forTimeInterval: 1)
        let withKeyboard = terminalReading()
        let keys = keyBarKeys()
        let seq = lines.emit(["step": "landscape-type-ready", "keyboard": up, "keys": keys])
        _ = ack("screen-\(seq)")
        app.typeText(text)
        let ret = element(Seen.screenKey + "return")
        let returned = ret.waitForExistence(timeout: 5)
        if returned { ret.tap() }
        Thread.sleep(forTimeInterval: 1.5)
        let typed = terminalReading()
        let hide = element(Seen.screenKey + Seen.keyHide)
        let hid = hide.waitForExistence(timeout: 5)
        if hid { hide.tap() }
        Thread.sleep(forTimeInterval: 1)
        lines.emit([
            "step": "landscape-type",
            "typed": text.count,
            "keyboard": up,
            "keys": keys,
            "returnFound": returned,
            "hideKey": hid,
            "keyboardAfter": app.keyboards.firstMatch.exists,
            "before": before,
            "withKeyboard": withKeyboard,
            "afterTyping": typed,
            "after": terminalReading(),
            "orientation": XCUIDevice.shared.orientation.rawValue,
            "auth": ownerCheckUp()
        ])
    }

    /// `landscape-select:<n>` (PL3): sideways, a long press along live row
    /// `n`, `screen-copy` read (every one drawn, its frame against the grid's,
    /// whether it can be pressed), Copy pressed, `landscape-copied` printed and
    /// the probe's file waited for (it reads the device's pasteboard), then the
    /// selection cleared with a tap and the keyboard put away if it rose.
    private func landscapeSelect(_ n: Int) {
        sideways()
        let row = element(Seen.screenRow + String(n))
        guard row.waitForExistence(timeout: 10) else { return missing("landscape-select") }
        let label = row.label
        let start = row.coordinate(withNormalizedOffset: CGVector(dx: 0.02, dy: 0.5))
        let end = row.coordinate(withNormalizedOffset: CGVector(dx: 0.6, dy: 0.5))
        start.press(forDuration: 1.0, thenDragTo: end)
        let copy = element(Seen.screenCopy)
        let copyUp = copy.waitForExistence(timeout: 5)
        let chrome = chromeReading()
        let hittable = copyUp && copy.isHittable
        let copyFrame: Any = copyUp ? frameOf(copy.frame) : NSNull()
        if hittable { copy.tap() }
        let seq = lines.emit(["step": "landscape-copied", "n": n, "row": label, "copy": copyUp, "hittable": hittable, "copyFrame": copyFrame, "chrome": chrome, "orientation": XCUIDevice.shared.orientation.rawValue])
        _ = ack("screen-\(seq)")
        element(Seen.screenGrid).tap()
        Thread.sleep(forTimeInterval: 1)
        let hide = element(Seen.screenKey + Seen.keyHide)
        if hide.exists { hide.tap() }
        Thread.sleep(forTimeInterval: 0.6)
        lines.emit(["step": "landscape-select", "n": n, "after": terminalReading()])
    }

    /// `menu-sideways` (PL5): Catch Me Up through the ⋯ menu, the device
    /// turned sideways and the window read (only the Terminal turns), turned
    /// upright again, and Back to the Terminal.
    private func menuSideways() {
        guard poll({ self.sessionSettled($0) }), toCatchUp(for: "menu-sideways") else { return missing("menu-sideways") }
        let upright = (try? app.snapshot())?.frame.size ?? .zero
        XCUIDevice.shared.orientation = .landscapeLeft
        Thread.sleep(forTimeInterval: 3)
        let window = (try? app.snapshot())?.frame.size ?? .zero
        let orientation = XCUIDevice.shared.orientation.rawValue
        let face = faceOf(tree())
        XCUIDevice.shared.orientation = .portrait
        Thread.sleep(forTimeInterval: 2)
        let back = app.navigationBars.buttons.element(boundBy: 0)
        if back.exists { back.tap() }
        let returned = poll { self.has($0, Seen.screenScreen) }
        lines.emit([
            "step": "menu-sideways",
            "face": face,
            "uprightWindow": [Double(upright.width), Double(upright.height)],
            "window": [Double(window.width), Double(window.height)],
            "orientation": orientation,
            "backToTerminal": returned
        ])
    }

    private func missing(_ step: String) {
        dump(step + "-missing")
        stuck = true
    }

    private func element(_ id: String) -> XCUIElement {
        app.descendants(matching: .any).matching(identifier: id).firstMatch
    }

    /// Every element with an identifier, from ONE snapshot of the app, so a
    /// reading is one moment and an absent element is an answer, not a failure.
    private func tree() -> [Found] {
        guard let root = try? app.snapshot() else { return [] }
        var out: [Found] = []
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if !node.identifier.isEmpty {
                out.append(Found(id: node.identifier, label: node.label, frame: node.frame))
            }
            stack.append(contentsOf: node.children.reversed())
        }
        return out
    }

    /// One snapshot of the app for `barTapOutcome` (the fix round): the
    /// identified elements, as `tree()` reads them, and whether any element,
    /// identified or not, is the filter menu's `Group by`, which is how its
    /// menu is known to be open.
    private func barSnapshot() -> (found: [Found], menuOpen: Bool) {
        guard let root = try? app.snapshot() else { return ([], false) }
        var out: [Found] = []
        var menuOpen = false
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if !node.identifier.isEmpty { out.append(Found(id: node.identifier, label: node.label, frame: node.frame)) }
            if !menuOpen, node.label.hasPrefix(Seen.groupByWords) { menuOpen = true }
            stack.append(contentsOf: node.children.reversed())
        }
        return (out, menuOpen)
    }

    private func has(_ found: [Found], _ id: String) -> Bool {
        found.contains { $0.id == id }
    }

    private func find(_ found: [Found], _ id: String) -> Found? {
        found.first { $0.id == id }
    }

    /// The number after `prefix` when the rest of the identifier is only digits.
    private func index(_ id: String, after prefix: String) -> Int? {
        guard id.hasPrefix(prefix) else { return nil }
        let rest = id.dropFirst(prefix.count)
        guard !rest.isEmpty, rest.allSatisfy(\.isNumber) else { return nil }
        return Int(rest)
    }

    /// Asks `condition` of a fresh snapshot four times a second until it holds
    /// or the step's wait runs out.
    private func poll(_ condition: ([Found]) -> Bool) -> Bool {
        let deadline = Date().addingTimeInterval(wait)
        repeat {
            if condition(tree()) { return true }
            Thread.sleep(forTimeInterval: 0.25)
        } while Date() < deadline
        return condition(tree())
    }

    /// Pull to refresh: a press near the top of the screen dragged down.
    private func pull(_ id: String) {
        let screen = element(id)
        guard screen.exists else { return }
        let from = screen.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.25))
        let to = screen.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.85))
        from.press(forDuration: 0.1, thenDragTo: to)
    }

    /// Every element with an identifier, its label and its frame in points.
    private func dump(_ name: String) {
        let root = try? app.snapshot()
        var elements: [[String: Any]] = []
        var stack: [XCUIElementSnapshot] = root.map { [$0] } ?? []
        while let node = stack.popLast() {
            if !node.identifier.isEmpty {
                let f = node.frame
                elements.append([
                    "id": node.identifier,
                    "label": node.label,
                    // A frame JSON cannot carry (an infinity) is written as -1.
                    "frame": [f.origin.x, f.origin.y, f.size.width, f.size.height].map { $0.isFinite ? Double($0) : -1 }
                ])
            }
            stack.append(contentsOf: node.children.reversed())
        }
        let window = root?.frame.size ?? .zero
        // Since Phase 316.6 `session-answer` is a container of `md-last-`
        // blocks whose own label is empty: the answer is composed from them.
        var drawn: [String: String] = [:]
        for e in elements {
            if let id = e["id"] as? String, id.hasPrefix(Seen.md), let label = e["label"] as? String, drawn[id] == nil { drawn[id] = label }
        }
        let composed = MarkdownLabels.composeAll(drawn)
        var object: [String: Any] = [
            "step": "screen",
            "name": name,
            "window": [Double(window.width), Double(window.height)],
            "elements": elements,
            "composed": composed
        ]
        // Phase 333.3: inside the sample, whether the Sample bar's label is in
        // this very snapshot. Outside it the line is as it always was.
        if inSample {
            object["sampleLabel"] = elements.contains { ($0["id"] as? String) == Seen.sampleLabel }
        }
        lines.emit(object)
    }
}

// MARK: - An answer composed from its drawn blocks

/// `md-<scope>-<n>`, `-mark`, `-r<i>c<j>`, `-more` and `md-<scope>-rest`, as
/// ios/Tortie/Screens/Identifiers.swift names them: each scope's labels in
/// pre-order (by `n`; within a block its mark, itself, its cells by row and
/// column, then its note; the cut last), joined with a new line.
enum MarkdownLabels {
    private struct Key: Comparable {
        let n: Int
        let part: Int
        let row: Int
        let column: Int

        static func < (a: Key, b: Key) -> Bool {
            (a.n, a.part, a.row, a.column) < (b.n, b.part, b.row, b.column)
        }
    }

    /// The scope and the place of one identifier, or nil when it is not a drawn block's.
    private static func parse(_ id: String) -> (scope: String, key: Key)? {
        guard id.hasPrefix(Seen.md) else { return nil }
        let rest = id.dropFirst(Seen.md.count)
        guard let dash = rest.firstIndex(of: "-") else { return nil }
        let scope = String(rest[..<dash])
        let tail = rest[rest.index(after: dash)...]
        if tail == "rest" { return (scope, Key(n: Int.max, part: 0, row: 0, column: 0)) }
        let digits = tail.prefix { $0.isNumber }
        guard let n = Int(digits) else { return nil }
        let after = tail.dropFirst(digits.count)
        if after.isEmpty { return (scope, Key(n: n, part: 1, row: 0, column: 0)) }
        if after == "-mark" { return (scope, Key(n: n, part: 0, row: 0, column: 0)) }
        if after == "-more" { return (scope, Key(n: n, part: 3, row: 0, column: 0)) }
        if after.hasPrefix("-r"), let c = after.firstIndex(of: "c"),
           let row = Int(after[after.index(after.startIndex, offsetBy: 2)..<c]),
           let column = Int(after[after.index(after: c)...]) {
            return (scope, Key(n: n, part: 2, row: row, column: column))
        }
        return nil
    }

    /// Every scope's composed answer, from identifier to label.
    static func composeAll(_ labels: [String: String]) -> [String: String] {
        var byScope: [String: [(Key, String)]] = [:]
        for (id, label) in labels {
            guard let (scope, key) = parse(id) else { continue }
            byScope[scope, default: []].append((key, label))
        }
        return byScope.mapValues { parts in
            parts.sorted { $0.0 < $1.0 }.map(\.1).filter { !$0.isEmpty }.joined(separator: "\n")
        }
    }
}

// MARK: - Several Macs (Phase 345, build/p345/SPEC.md section 5.3)

/// The identifiers Phase 345 adds (ios/Tortie/Screens/Identifiers.swift's
/// `settingsPairAnother`, `macsScreen`, `macsRow…`,
/// `pairAnotherSheet` and `pairAnotherCancel`), spelled again because a UI
/// test cannot import the app.
private extension Seen {
    static let settingsPairAnother = "settings-pair-another"
    static let macsScreen = "screen-macs"
    static let macsRow = "macs-row-"
    static let macsRowName = "macs-row-name-"
    static let macsRowLine = "macs-row-line-"
    static let macsRowChosen = "macs-row-chosen-"
    static let pairAnotherSheet = "pair-another-sheet"
    static let pairAnotherCancel = "pair-another-cancel"
    /// How far above the window's bottom edge a tab's button sits, at most.
    static let bottomBand: CGFloat = 120
}

extension Drive {
    /// The tab bar from ONE snapshot: every button inside a tab bar, and every
    /// labelled button along the bottom edge (iOS 26's glass bar is not always
    /// reported as a tab bar), each with its label, value, frame and whether it
    /// is selected. The probe counts and orders them; nothing here judges.
    fileprivate func tabsReading() -> [String: Any] {
        guard let root = try? app.snapshot() else { return ["read": false] }
        let height = root.frame.height
        var inBar: [[String: Any]] = []
        var bottom: [[String: Any]] = []
        var stack: [(XCUIElementSnapshot, Bool)] = [(root, false)]
        while let (node, inTab) = stack.popLast() {
            let isTab = node.elementType == .tabBar
            if node.elementType == .button {
                let item: [String: Any] = [
                    "label": node.label,
                    "value": (node.value as? String).map { $0 as Any } ?? NSNull(),
                    "frame": frameOf(node.frame),
                    "selected": node.isSelected
                ]
                if inTab { inBar.append(item) }
                if !node.label.isEmpty, node.frame.height > 0, node.frame.midY >= height - Seen.bottomBand { bottom.append(item) }
            }
            for child in node.children.reversed() { stack.append((child, inTab || isTab)) }
        }
        return ["read": true, "inBar": inBar, "bottom": bottom, "window": [Double(root.frame.width), Double(root.frame.height)]]
    }

    /// One tab's badge as XCUITest reports it, as `badge` reads Needs input's:
    /// the button's label and value, raw, every label inside it, and the system.
    fileprivate func badgeOf(_ label: String) -> [String: Any] {
        let system = UIDevice.current.systemVersion
        guard let button = tabButton(label) else {
            return ["tab": label, "label": NSNull(), "value": NSNull(), "inside": [String](), "system": system, "found": false]
        }
        let inside = button.descendants(matching: .any).allElementsBoundByIndex.map(\.label).filter { !$0.isEmpty }
        return ["tab": label, "label": button.label, "value": (button.value as? String).map { $0 as Any } ?? NSNull(), "inside": inside, "system": system, "found": true]
    }

    /// The Macs screen's rows, settled: two snapshots half a second apart that
    /// read the same, or the step's wait.
    fileprivate func settleMacs() {
        let signature = { () -> String in
            self.tree().filter { $0.id.hasPrefix("macs-") }.map { "\($0.id)=\($0.label)" }.joined(separator: "|")
        }
        let deadline = Date().addingTimeInterval(wait)
        var last = signature()
        while Date() < deadline {
            Thread.sleep(forTimeInterval: 0.5)
            let now = signature()
            if now == last, now.contains(Seen.macsRow) { return }
            last = now
        }
    }

    /// `pair-another:<b64url>`: the app ended and launched again with the
    /// carried seams and the code, no forget seam, so the Pair another Mac
    /// sheet opens over the kept lists and reads it (D19).
    fileprivate func pairAnother(_ b64url: String) {
        guard let code = Drive.words(b64url) else { return missing("pair-another") }
        app.terminate()
        _ = app.wait(for: .notRunning, timeout: 10)
        app.launchArguments = carried + ["-TortieDebugPairingPayload", code]
        app.launch()
        guard poll({ found in self.has(found, Seen.pairAnotherSheet) && (self.has(found, Seen.pairingFingerprint) || self.has(found, Seen.pairingAgain)) }) else {
            return missing("pair-another")
        }
        let fingerprint = find(tree(), Seen.pairingFingerprint)
        lines.emit(["step": "fingerprint", "for": "pair-another", "text": fingerprint.map { $0.label as Any } ?? NSNull()])
        // As `pair`: iOS asks only when the Mac says it can send.
        var answered = fingerprint != nil ? notifications(within: 10) : true
        _ = poll { found in
            if !answered, self.springboard.alerts.firstMatch.exists { answered = self.notifications(within: 0, late: true) }
            return (!self.has(found, Seen.pairAnotherSheet) && self.settledList(found)) || self.has(found, Seen.pairingAgain)
        }
        Thread.sleep(forTimeInterval: 1.5)
        let found = tree()
        let stayed = has(found, Seen.pairAnotherSheet)
        lines.emit([
            "step": "pair-another",
            "closed": !stayed,
            "line": find(found, Seen.pairingLine).map { $0.label as Any } ?? NSNull(),
            "again": has(found, Seen.pairingAgain),
            "tabs": tabsReading()
        ])
        dump("pair-another-end")
        guard stayed else { return }
        // A sheet that stays is put away by its own Cancel, so the bar can be reached.
        let cancel = element(Seen.pairAnotherCancel)
        if cancel.waitForExistence(timeout: 5) { cancel.tap() }
        let gone = poll { !self.has($0, Seen.pairAnotherSheet) }
        lines.emit(["step": "pair-another-cancelled", "gone": gone])
        if !gone { stuck = true }
    }

    /// `pair-another-press`: Settings, Pair another Mac, the sheet dumped,
    /// its Cancel, and Settings dumped again.
    fileprivate func pairAnotherPress() {
        guard selectTab(Seen.tabSettings), poll({ self.has($0, Seen.settingsScreen) }) else { return missing("pair-another-press") }
        let row = element(Seen.settingsPairAnother)
        guard row.waitForExistence(timeout: 10) else { return missing("pair-another-press") }
        var tries = 0
        while !row.isHittable && tries < 6 {
            element(Seen.settingsScreen).swipeUp()
            tries += 1
        }
        row.tap()
        guard poll({ self.has($0, Seen.pairAnotherSheet) }) else { return missing("pair-another-press") }
        Thread.sleep(forTimeInterval: 1)
        dump("pair-another-sheet")
        let cancel = element(Seen.pairAnotherCancel)
        let hadCancel = cancel.waitForExistence(timeout: 5)
        if hadCancel { cancel.tap() }
        let gone = poll { !self.has($0, Seen.pairAnotherSheet) && self.has($0, Seen.settingsScreen) }
        lines.emit(["step": "pair-another-press", "cancel": hadCancel, "gone": gone])
        guard gone else { return missing("pair-another-press") }
        Thread.sleep(forTimeInterval: 1)
        dump("pair-another-settings")
    }

    /// `macs:<b64url label>`: the Macs tab pressed by its label and the Macs
    /// screen dumped. No such tab is a reading (`found: false`, a dump
    /// `macs-absent`), and the drive goes on.
    fileprivate func macs(_ b64url: String) {
        guard let label = Drive.words(b64url) else { return missing("macs") }
        guard let button = tabButton(label) else {
            lines.emit(["step": "macs", "label": label, "found": false, "tabs": tabsReading()])
            dump("macs-absent")
            return
        }
        lines.emit(["step": "macs-before", "label": label])
        button.tap()
        guard poll({ self.has($0, Seen.macsScreen) }) else { return missing("macs") }
        settleMacs()
        lines.emit([
            "step": "macs",
            "label": label,
            "found": true,
            "tabs": tabsReading(),
            "needsBadge": badgeOf(Seen.tabNeedsInput),
            "macsBadge": badgeOf(label)
        ])
        dump("macs")
    }

    /// `choose-mac:<i>`: `macs-row-<i>` pressed; Needs input waited for and
    /// read once its list has answered.
    fileprivate func chooseMac(_ i: Int) {
        guard i >= 0, has(tree(), Seen.macsScreen) else { return missing("choose-mac") }
        let row = element(Seen.macsRow + String(i))
        guard row.waitForExistence(timeout: 10) else { return missing("choose-mac") }
        let name = find(tree(), Seen.macsRowName + String(i))?.label
        lines.emit(["step": "choose-mac-before", "i": i, "name": name.map { $0 as Any } ?? NSNull()])
        row.tap()
        guard poll({ found in self.has(found, Seen.needsScreen) && !self.has(found, Seen.needsLoading) && !self.has(found, Seen.macsScreen) }) else {
            return missing("choose-mac")
        }
        Thread.sleep(forTimeInterval: 1.5)
        _ = poll { !self.has($0, Seen.needsLoading) }
        // The chosen Mac's drawn name is the Macs tab's label now.
        let label = name ?? ""
        lines.emit([
            "step": "choose-mac",
            "i": i,
            "name": name.map { $0 as Any } ?? NSNull(),
            "tabs": tabsReading(),
            "needsBadge": badgeOf(Seen.tabNeedsInput),
            "macsBadge": label.isEmpty ? NSNull() as Any : badgeOf(label) as Any
        ])
        dump("choose-mac")
    }

    /// `macs-pull`: the Macs screen pulled (every Mac read, D7), then read.
    fileprivate func macsPull() {
        guard has(tree(), Seen.macsScreen) else { return missing("macs-pull") }
        lines.emit(["step": "macs-pull-before"])
        pull(Seen.macsScreen)
        Thread.sleep(forTimeInterval: 3)
        settleMacs()
        lines.emit(["step": "macs-pull", "tabs": tabsReading()])
        dump("macs-pull")
    }

    /// `unpair-one`: Unpair's question answered Unpair, as `unpair` answers it,
    /// and the Needs input it lands on with a Mac left (Pairing, if it comes,
    /// is read and dumped, never waited for).
    fileprivate func unpairOne() {
        let step = "unpair-one"
        if !has(tree(), Seen.settingsScreen) { _ = selectTab(Seen.tabSettings) }
        let button = element(Seen.settingsUnpair)
        guard button.waitForExistence(timeout: 10) else { return missing(step) }
        var tries = 0
        while !button.isHittable && tries < 6 {
            element(Seen.settingsScreen).swipeUp()
            tries += 1
        }
        let name = find(tree(), Seen.settingsMacName)?.label
        button.tap()
        var via = "sheet"
        var container: XCUIElement? = [app.sheets.firstMatch, app.alerts.firstMatch].first { $0.waitForExistence(timeout: 5) }
        if container?.elementType == .alert { via = "alert" }
        if container == nil, app.buttons[Seen.unpairPress].waitForExistence(timeout: 3) {
            container = app
            via = "app"
        }
        guard let sheet = container else { return missing(step) }
        let texts = via == "app" ? [] : sheet.staticTexts.allElementsBoundByIndex.map(\.label)
        let buttons = via == "app" ? [Seen.unpairPress, Seen.cancelPress].filter { app.buttons[$0].exists } : sheet.buttons.allElementsBoundByIndex.map(\.label)
        lines.emit(["step": "unpair-sheet", "for": step, "via": via, "title": via == "app" ? NSNull() : sheet.label as Any, "texts": texts, "buttons": buttons, "mac": name.map { $0 as Any } ?? NSNull()])
        guard sheet.buttons[Seen.unpairPress].exists else { return missing(step) }
        lines.emit(["step": "unpair-pressed", "for": step, "at": Date().timeIntervalSince1970 * 1000])
        sheet.buttons[Seen.unpairPress].tap()
        guard poll({ found in (self.has(found, Seen.needsScreen) && !self.has(found, Seen.needsLoading)) || self.has(found, Seen.pairingScreen) }) else { return missing(step) }
        Thread.sleep(forTimeInterval: 1.5)
        let found = tree()
        lines.emit([
            "step": "unpair-landed",
            "for": step,
            "at": Date().timeIntervalSince1970 * 1000,
            "where": has(found, Seen.pairingScreen) ? "pairing" : "needs-input",
            "tabs": tabsReading()
        ])
        dump(step)
    }
}

// MARK: - Phase 346: New session (build/p346/SPEC.md section 6.2)

/// SPEC section 4.16's identifiers, spelled again here, so the drive is held
/// to the app's own and a renamed one reads as missing, never as passed over.
extension Seen {
    static let startOpen = "start-open"
    static let startSheet = "start-sheet"
    static let startProject = "start-project"
    static let startProjectPrefix = "start-project-"
    static let startAgentPrefix = "start-agent-"
    static let startAgentName = "start-agent-name"
    static let startDanger = "start-danger"
    static let startCreate = "start-create"
    static let startLine = "start-line"
    static let startClose = "start-close"
    /// Copy.swift's `creating`, which Create reads while a start runs.
    static let creatingWords = "Creating…"
}

extension Drive {
    /// The window's size in points, from one snapshot.
    fileprivate func windowSize() -> [Double] {
        let size = (try? app.snapshot())?.frame.size ?? .zero
        return [Double(size.width), Double(size.height)]
    }

    /// The Terminal, or a session's page, is what is on top.
    fileprivate func onTerminal(_ found: [Found]) -> Bool {
        has(found, Seen.screenGrid) || has(found, Seen.screenScreen) || has(found, Seen.terminalMenu)
    }

    /// A start step that found no sheet: said, dumped, and the drive goes on.
    fileprivate func startMissing(_ step: String) {
        lines.emit(["step": step, "missing": true])
        dump(step + "-missing")
    }

    /// The sheet as drawn, from ONE snapshot: the Project menu's label, every
    /// mark once (its id, label, frame and whether it is the chosen one), the
    /// agent's name, the danger line, the state line and Create.
    fileprivate func startReading() -> [String: Any] {
        let found = tree()
        var agents: [[String: Any]] = []
        var seen = Set<String>()
        for item in found where item.id.hasPrefix(Seen.startAgentPrefix) && item.id != Seen.startAgentName && !seen.contains(item.id) {
            seen.insert(item.id)
            let mark = element(item.id)
            agents.append([
                "id": String(item.id.dropFirst(Seen.startAgentPrefix.count)),
                "label": item.label,
                "frame": frameOf(item.frame),
                "selected": mark.exists && mark.isSelected
            ])
        }
        let create = element(Seen.startCreate)
        return [
            "sheet": has(found, Seen.startSheet),
            "project": find(found, Seen.startProject).map { $0.label as Any } ?? NSNull(),
            "agents": agents,
            "agentName": find(found, Seen.startAgentName).map { $0.label as Any } ?? NSNull(),
            "danger": find(found, Seen.startDanger).map { $0.label as Any } ?? NSNull(),
            "line": find(found, Seen.startLine).map { $0.label as Any } ?? NSNull(),
            "create": create.exists ? ["label": create.label, "enabled": create.isEnabled] as [String: Any] : NSNull()
        ]
    }

    /// The Project menu opened and read: every item once, its id, label,
    /// whether it can be chosen and whether it is the chosen one; then `pick`
    /// pressed, or with none the chosen item pressed again, so the menu shuts
    /// and nothing moves. An item that cannot be pressed shuts the menu by a
    /// tap above it.
    fileprivate func startMenu(pick: String?) -> (items: [[String: Any]], picked: Bool) {
        let menu = element(Seen.startProject)
        guard menu.waitForExistence(timeout: 10), menu.isHittable else { return ([], false) }
        menu.tap()
        Thread.sleep(forTimeInterval: 1)
        var items: [[String: Any]] = []
        var seen = Set<String>()
        var chosen: String?
        for item in tree() where item.id.hasPrefix(Seen.startProjectPrefix) && !seen.contains(item.id) {
            seen.insert(item.id)
            let row = element(item.id)
            let id = String(item.id.dropFirst(Seen.startProjectPrefix.count))
            let selected = row.isSelected
            if selected { chosen = id }
            items.append(["id": id, "label": item.label, "enabled": row.isEnabled, "selected": selected, "frame": frameOf(item.frame)])
        }
        var picked = false
        if let target = pick ?? chosen {
            let row = element(Seen.startProjectPrefix + target)
            if row.exists, row.isEnabled, row.isHittable {
                row.tap()
                picked = true
            }
        }
        if !picked { app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.06)).tap() }
        Thread.sleep(forTimeInterval: 0.8)
        return (items, picked)
    }

    /// `start-open`: the Sessions tab, its "+" read and pressed, the sheet read.
    fileprivate func startOpen() {
        let before = tree()
        if !has(before, Seen.listScreen) || onSessionPage(before) || onTerminal(before) { _ = selectTab(Seen.tabSessions) }
        _ = poll { found in self.has(found, Seen.listScreen) && !self.has(found, Seen.listLoading) }
        Thread.sleep(forTimeInterval: 1)
        let plus = element(Seen.startOpen)
        let present = plus.waitForExistence(timeout: min(wait, 15))
        let found = tree()
        var object: [String: Any] = [
            "step": "start-open",
            "found": present,
            "label": present ? plus.label as Any : NSNull(),
            "frame": present ? frameOf(plus.frame) as Any : NSNull(),
            "enabled": present ? plus.isEnabled as Any : NSNull(),
            "hittable": present ? plus.isHittable as Any : NSNull(),
            // Phase 348 (D15, D16): the bar named Sessions and its large title.
            "title": barTitleFrame().map { frameOf($0) as Any } ?? NSNull(),
            "bar": app.navigationBars[Seen.tabSessions].exists ? frameOf(app.navigationBars[Seen.tabSessions].frame) as Any : NSNull(),
            "controls": [Seen.listMenu, Seen.listSelect].compactMap { id in find(found, id).map { ["id": id, "frame": frameOf($0.frame)] as [String: Any] } },
            // The Show control under the bar, at its full width (his ruling of 2026-10-20).
            "show": find(found, Seen.listShow).map { frameOf($0.frame) as Any } ?? NSNull(),
            "list": has(found, Seen.listScreen),
            "window": windowSize(),
            "tabs": tabsReading(),
            "faceId": ownerCheckUp()
        ]
        var opened = false
        if present, plus.isEnabled, plus.isHittable {
            plus.tap()
            opened = element(Seen.startSheet).waitForExistence(timeout: 10)
            if opened {
                Thread.sleep(forTimeInterval: 1)
                object["reading"] = startReading()
                object["projects"] = startMenu(pick: nil).items
                object["after"] = startReading()
            }
        }
        object["sheet"] = opened
        lines.emit(object)
        dump("start-open")
    }

    // `start-reach` (the ruled round's NP12, which tapped around the title
    // row's 18 × 16 glyph) is retired on purpose (Phase 348, build/p348/SPEC.md
    // item 5, D56): the "+" is a control in the iPhone's own bar, and its press
    // is measured by `bar-grid`, a tap grid across the whole bar.

    /// `start-pick:<project id>`: the menu opened and that project pressed.
    fileprivate func startPick(_ id: String) {
        guard element(Seen.startSheet).waitForExistence(timeout: 10) else { return startMissing("start-pick") }
        let menu = startMenu(pick: id)
        lines.emit(["step": "start-pick", "id": id, "picked": menu.picked, "items": menu.items, "reading": startReading()])
    }

    /// `start-agent:<id>`: that agent's mark pressed.
    fileprivate func startAgent(_ id: String) {
        let mark = element(Seen.startAgentPrefix + id)
        guard element(Seen.startSheet).waitForExistence(timeout: 10), mark.waitForExistence(timeout: 10) else { return startMissing("start-agent") }
        let pressed = mark.isHittable
        if pressed { mark.tap() }
        Thread.sleep(forTimeInterval: 0.6)
        lines.emit(["step": "start-agent", "id": id, "pressed": pressed, "reading": startReading()])
    }

    /// `start-read`: the sheet and its menu read again.
    fileprivate func startRead() {
        guard element(Seen.startSheet).waitForExistence(timeout: 10) else { return startMissing("start-read") }
        let reading = startReading()
        lines.emit(["step": "start-read", "reading": reading, "projects": startMenu(pick: nil).items, "after": startReading()])
    }

    /// `start-close`: Cancel pressed and the sheet gone.
    fileprivate func startClose() {
        let close = element(Seen.startClose)
        guard close.waitForExistence(timeout: 5), close.isHittable else {
            lines.emit(["step": "start-close", "found": false, "closed": !has(tree(), Seen.startSheet)])
            return
        }
        close.tap()
        let gone = poll { !self.has($0, Seen.startSheet) }
        lines.emit(["step": "start-close", "found": true, "closed": gone])
    }

    /// `start-create` and `start-home`: `start-ready` printed and the probe's
    /// `start-<seq>` waited for; Create (or Try again) pressed; then, for
    /// Create, every label it drew and every line the sheet drew until the
    /// sheet went or a new line stayed, and what is on top; for Home, the app
    /// sent away at once, 10 s, back, and the sheet read.
    fileprivate func startCreate(home: Bool) {
        let step = home ? "start-home" : "start-create"
        guard element(Seen.startSheet).waitForExistence(timeout: 10) else { return startMissing(step) }
        let create = element(Seen.startCreate)
        guard create.waitForExistence(timeout: 10) else { return startMissing(step) }
        let lineBefore = find(tree(), Seen.startLine)?.label
        let ready = lines.emit(["step": "start-ready", "for": step, "reading": startReading()])
        let acked = ack("start-\(ready)", within: 120)
        lines.emit(["step": "start-ready-acked", "for": step, "acked": acked])
        guard create.isEnabled, create.isHittable else { return startMissing(step) }
        let pressed = create.label
        create.tap()
        if home {
            self.home()
            lines.emit(["step": "start-home-pressed", "state": Int(app.state.rawValue)])
            Thread.sleep(forTimeInterval: 10)
            app.activate()
            _ = app.wait(for: .runningForeground, timeout: 30)
            Thread.sleep(forTimeInterval: 3)
            let found = tree()
            lines.emit([
                "step": "start-home-read",
                "pressed": pressed,
                "sheet": has(found, Seen.startSheet),
                "line": find(found, Seen.startLine).map { $0.label as Any } ?? NSNull(),
                "reading": startReading(),
                "terminal": onTerminal(found),
                "faceId": ownerCheckUp()
            ])
            dump("start-home")
            return
        }
        var labels: [String] = [pressed]
        var drawn: [String] = []
        var faceID = false
        var gone = false
        var sawCreating = false
        // THE RULED ROUND: Creating… left with no new line is a done start's
        // sheet closing, so the loop reads on until the sheet is gone (3 s at
        // most) rather than stopping on the label, which read a correct app's
        // dismissal as "the sheet stayed" (NP3 FAIL on 26.3).
        var settleBy: Date?
        let deadline = Date().addingTimeInterval(wait)
        while Date() < deadline {
            if ownerCheckUp() { faceID = true }
            let found = tree()
            if !has(found, Seen.startSheet) {
                gone = true
                break
            }
            // The label from the snapshot just read (the fix round): a second
            // query raced the sheet closing, and its `.label` on an element
            // gone between `exists` and the read failed the drive.
            let label = find(found, Seen.startCreate)?.label ?? ""
            if !label.isEmpty, labels.last != label { labels.append(label) }
            if label == Seen.creatingWords { sawCreating = true }
            let line = find(found, Seen.startLine)?.label
            if let line, !line.isEmpty, drawn.last != line { drawn.append(line) }
            let newLine = line != nil && line != lineBefore
            if !label.isEmpty, label != Seen.creatingWords, newLine { break }
            if !label.isEmpty, label != Seen.creatingWords, sawCreating {
                let by = settleBy ?? Date().addingTimeInterval(3)
                settleBy = by
                if Date() > by { break }
            }
            Thread.sleep(forTimeInterval: 0.1)
        }
        Thread.sleep(forTimeInterval: 2)
        if ownerCheckUp() { faceID = true }
        let found = tree()
        let bar = app.navigationBars.firstMatch
        let nav: [String] = bar.exists ? [bar.identifier] + bar.staticTexts.allElementsBoundByIndex.prefix(6).map { $0.label } : []
        lines.emit([
            "step": "start-created",
            "pressed": pressed,
            "labels": labels,
            "lines": drawn,
            "lineBefore": lineBefore.map { $0 as Any } ?? NSNull(),
            // Read at the FINAL read (the ruled round), beside whether the
            // loop saw it go.
            "sheetGone": !has(found, Seen.startSheet),
            "goneInLoop": gone,
            "faceId": faceID,
            "terminal": onTerminal(found),
            "status": find(found, Seen.terminalStatus).map { $0.label as Any } ?? NSNull(),
            "nav": nav,
            "reading": has(found, Seen.startSheet) ? startReading() as Any : NSNull(),
            "tabs": tabsReading()
        ])
        dump("start-create")
    }
}


// MARK: - The phone polished (Phase 348, build/p348/SPEC.md section 8.2)

/// The identifiers and words Phase 348 adds (ios/Tortie/Screens/Identifiers.swift's
/// `sessionRemove`, `terminalMenuRemove`, `removeWriting` and `screenPaste`;
/// Style/Copy.swift's `remove`, `paste` and `groupBy`), spelled again because
/// a UI test cannot import the app.
private extension Seen {
    static let sessionRemove = "session-remove"
    static let terminalMenuRemove = "terminal-menu-remove"
    static let removeWriting = "remove-writing"
    static let screenPaste = "screen-paste"
    static let removeWords = "Remove"
    static let pasteWords = "Paste"
    static let groupByWords = "Group by"
    /// The older-Mac face's first line, the waiting section's header.
    static let sectionBlockedHeader = "section-blocked"
}

extension Drive {
    /// The large title of the bar named Sessions, or nil when it is not drawn.
    fileprivate func barTitleFrame() -> CGRect? {
        let bar = app.navigationBars[Seen.tabSessions]
        guard bar.exists else { return nil }
        let title = bar.staticTexts[Seen.tabSessions]
        return title.exists ? title.frame : nil
    }

    /// `bar-read` (Phase 348, D15, D16, D56): on the Sessions list at its top,
    /// ONE snapshot of the bar named Sessions: its frame, its large title's,
    /// and each control's frame, label, whether it can be pressed and whether
    /// it is hittable (Select, the filter, the "+"), with the Show control
    /// under the title and the window's size.
    fileprivate func barRead() {
        goToSessionsList()
        _ = poll { found in self.has(found, Seen.listScreen) && !self.has(found, Seen.listLoading) }
        scrollToTop()
        Thread.sleep(forTimeInterval: 1)
        let found = tree()
        let control = { (id: String) -> Any in
            let e = self.element(id)
            guard e.exists else { return NSNull() }
            return ["frame": self.frameOf(e.frame), "label": e.label, "enabled": e.isEnabled, "hittable": e.isHittable] as [String: Any]
        }
        let bar = app.navigationBars[Seen.tabSessions]
        lines.emit([
            "step": "bar-read",
            "bar": bar.exists ? frameOf(bar.frame) as Any : NSNull(),
            "title": barTitleFrame().map { frameOf($0) as Any } ?? NSNull(),
            "select": control(Seen.listSelect),
            "menu": control(Seen.listMenu),
            "plus": control(Seen.startOpen),
            "show": find(found, Seen.listShow).map { frameOf($0.frame) as Any } ?? NSNull(),
            "titleRow": [Seen.listSelect, Seen.listMenu, Seen.startOpen].filter { self.has(found, $0) },
            "window": windowSize(),
            "system": UIDevice.current.systemVersion
        ])
    }

    /// iOS 18.3's taps a launch in `bar-grid` (SPEC section 0 rule 14; the
    /// phone lens saw the app end about 30 taps into one, and the fix round's
    /// own run saw it end 17 taps into a launch of Select's cross, each of
    /// whose taps is two presses, Select and its Cancel).
    static let barTapsPerLaunch = 8

    /// How long iOS 18.3's `bar-grid` waits, the app idle, after each relaunch
    /// (the fix round).
    static let barCooldown: TimeInterval = 20

    /// The app relaunched, still paired, and the Sessions list read again at
    /// its top, for `bar-grid` on iOS 18.3.
    fileprivate func relaunchForBar() {
        app.terminate()
        _ = app.wait(for: .notRunning, timeout: 10)
        app.launchArguments = carried
        app.launch()
        _ = poll { found in self.settledList(found) }
        goToSessionsList()
        _ = poll { found in self.has(found, Seen.listScreen) && !self.has(found, Seen.listLoading) && self.has(found, Seen.startOpen) }
        scrollToTop()
        Thread.sleep(forTimeInterval: 1)
    }

    /// What one tap on the bar opened (Phase 348, D56): New session's sheet
    /// (`plus`, closed again by its Cancel), Select's selection (`select`,
    /// Select's label turned Cancel, pressed again to end it), the filter's
    /// menu (`menu`, its Group by drawn, put away), or nothing (`none`).
    fileprivate func barTapOutcome() -> String {
        Thread.sleep(forTimeInterval: 0.6)
        // ONE snapshot says what the tap opened (the fix round): each of the
        // four `exists` this read before was a query of its own, and on iOS
        // 18.3 the app's own logging of XCTest's queries is what ends a long
        // tap drive (SPEC section 0 rule 14).
        let (found, menuOpen) = barSnapshot()
        if has(found, Seen.startSheet) {
            let close = element(Seen.startClose)
            if close.waitForExistence(timeout: 5), close.isHittable { close.tap() }
            _ = poll { !self.has($0, Seen.startSheet) }
            Thread.sleep(forTimeInterval: 0.5)
            return "plus"
        }
        if find(found, Seen.listSelect)?.label == Seen.cancelPress {
            element(Seen.listSelect).tap()
            Thread.sleep(forTimeInterval: 0.5)
            return "select"
        }
        if menuOpen {
            dismissMenu()
            return "menu"
        }
        // A tap that chose another Show segment is put back, and said (the
        // fix round's guard, kept: the "+" is the bar's again, his ruling of
        // 2026-10-20, so no bar tap should reach Show, and the probe reads one
        // that did as a problem).
        if let kept = barShow {
            let segment = element(Seen.showSegment(kept))
            if segment.exists, !segment.isSelected {
                segment.tap()
                Thread.sleep(forTimeInterval: 1)
                return "show"
            }
        }
        return "none"
    }

    /// `bar-grid` (Phase 348, build/p348/SPEC.md section 10.2 item 5, D56):
    /// the bar's controls, Select, the filter and the "+" (the bar's trailing
    /// item, his ruling of 2026-10-20), each pressed by taps graded by what
    /// they opened (`barTapOutcome`), never by a frame. On iOS 26 a tap every
    /// 4 pt across the whole bar's width at three heights of its controls'
    /// row (2 pt inside its top, its middle, 2 pt inside its bottom); on both
    /// runtimes a CROSS every 2 pt through each
    /// control's centre, from 8 pt outside its frame on one side to 8 pt
    /// outside on the other, across and down, a point outside the window
    /// recorded `offscreen` and never tapped. iOS 18.3 ends a long tap drive
    /// inside XCTest's own logging (SPEC section 0 rule 14), so there the full
    /// rows are not tapped and the app is relaunched, still paired, every
    /// `barTapsPerLaunch` taps, Sessions read again before the next. The bar
    /// is read before and after (`bar-read`'s fields), so the probe holds
    /// that nothing moved. One line at the end, never one per tap.
    fileprivate func barGrid() {
        let floor = (Int(UIDevice.current.systemVersion.split(separator: ".").first ?? "") ?? 0) < 26
        // iOS 18.3: a fresh launch and the idle pause BEFORE the first read, so
        // the steps before the grid (pairing, the list, the swipe, the floor's
        // starts) leave no log volume behind; the fix round's floor drive
        // ended in the quarantine inside this very read, after its starts.
        if floor {
            relaunchForBar()
            Thread.sleep(forTimeInterval: Self.barCooldown)
        }
        barRead()
        let bar = [Seen.listSelect, Seen.listMenu, Seen.startOpen].map { element($0) }.filter(\.exists).map(\.frame)
        guard let top = bar.map(\.minY).min(), let bottom = bar.map(\.maxY).max() else {
            lines.emit(["step": "bar-grid", "found": false])
            return
        }
        // And a fresh launch for the first taps, the read's own queries left
        // behind, as the SE's 18.3 grid that read whole had it.
        if floor { relaunchForBar() }
        barShow = ["all", "active", "ended"].first { element(Seen.showSegment($0)).isSelected }
        let size = (try? app.snapshot())?.frame.size ?? .zero
        let width = Double(size.width)
        let height = Double(size.height)
        let origin = app.coordinate(withNormalizedOffset: CGVector(dx: 0, dy: 0))
        var tapsThisLaunch = 0
        var relaunches = 0
        let press = { (x: Double, y: Double) -> String in
            guard x >= 0, y >= 0, x < width, y < height else { return "offscreen" }
            if floor, tapsThisLaunch >= Self.barTapsPerLaunch {
                self.relaunchForBar()
                // A pause with the app idle (the fix round): the quarantine
                // counted across launches, ending the fifth launch of 8 taps
                // at its fourth, so time is what spends it down.
                Thread.sleep(forTimeInterval: Self.barCooldown)
                tapsThisLaunch = 0
                relaunches += 1
            }
            origin.withOffset(CGVector(dx: x, dy: y)).tap()
            tapsThisLaunch += 1
            return self.barTapOutcome()
        }
        let heights = floor ? [] : [Double(top) + 2, Double(top + bottom) / 2, Double(bottom) - 2]
        var taps: [[Any]] = []
        for y in heights {
            var x = 2.0
            while x < width - 1 {
                taps.append([x, y, press(x, y)])
                x += 4
            }
        }
        // A CROSS through each control's centre every 2 pt (§2.5.1's
        // `test6PlusScan`, the way D56 was measured): its press's width and
        // height from the taps alone, at 2 pt. Each frame is read again before
        // its cross, after any relaunch.
        var crosses: [[String: Any]] = []
        for (name, id) in [("select", Seen.listSelect), ("menu", Seen.listMenu), ("plus", Seen.startOpen)] {
            let control = element(id)
            guard control.exists else { continue }
            let f = control.frame
            var across: [[Any]] = []
            var x = Double(f.minX) - 8
            while x <= Double(f.maxX) + 8 {
                across.append([x, Double(f.midY), press(x, Double(f.midY))])
                x += 2
            }
            var down: [[Any]] = []
            var y = Double(f.minY) - 8
            while y <= Double(f.maxY) + 8 {
                down.append([Double(f.midX), y, press(Double(f.midX), y)])
                y += 2
            }
            crosses.append(["control": name, "frame": frameOf(f), "across": across, "down": down])
        }
        barShow = nil
        // iOS 18.3: a fresh launch again before the closing read and the
        // steps after the grid.
        if floor { relaunchForBar() }
        lines.emit(["step": "bar-grid", "found": true, "heights": heights, "taps": taps, "crosses": crosses, "window": windowSize(), "system": UIDevice.current.systemVersion, "relaunches": relaunches, "faceId": ownerCheckUp()])
        barRead()
    }

    /// `bar-swipe` (Phase 348, NB, D15): the bar named Sessions at rest (its
    /// frame, every "Sessions" text in it, the controls and the Show control
    /// under it), then ONE swipe up on the list, read again, and the list put
    /// back at its top.
    fileprivate func barSwipe() {
        goToSessionsList()
        _ = poll { found in self.has(found, Seen.listScreen) && !self.has(found, Seen.listLoading) }
        scrollToTop()
        Thread.sleep(forTimeInterval: 1)
        let reading = { () -> [String: Any] in
            let found = self.tree()
            let bar = self.app.navigationBars[Seen.tabSessions]
            let titles = bar.exists ? bar.staticTexts.matching(NSPredicate(format: "label == %@", Seen.tabSessions)).allElementsBoundByIndex.filter(\.exists).map { self.frameOf($0.frame) } : []
            return [
                "bar": bar.exists ? self.frameOf(bar.frame) as Any : NSNull(),
                "titles": titles,
                "show": self.find(found, Seen.listShow).map { self.frameOf($0.frame) as Any } ?? NSNull(),
                "controls": [Seen.listSelect, Seen.listMenu, Seen.startOpen].compactMap { id in self.find(found, id).map { ["id": id, "frame": self.frameOf($0.frame)] as [String: Any] } },
                // His ruling of 2026-10-20: All, Active and Ended keep build
                // 11's full width while the Mac offers Start (the "+" drawn
                // in the bar), each segment's own frame read here.
                "segments": ["all", "active", "ended"].compactMap { word in self.find(found, Seen.showSegment(word)).map { ["id": Seen.showSegment(word), "frame": self.frameOf($0.frame)] as [String: Any] } }
            ]
        }
        let rest = reading()
        app.swipeUp()
        Thread.sleep(forTimeInterval: 1.5)
        let swiped = reading()
        scrollToTop()
        lines.emit(["step": "bar-swipe", "rest": rest, "swiped": swiped, "window": windowSize(), "system": UIDevice.current.systemVersion])
    }

    /// Remove where it is drawn on an ended session's page: Catch Me Up's top
    /// right (`session-remove`), or the Terminal's ⋯ in End session…'s place
    /// (`terminal-menu-remove`, read with the menu OPEN and left open).
    fileprivate func removeHere(_ step: String) -> (element: XCUIElement?, via: String, read: [String: Any]) {
        guard poll({ self.sessionSettled($0) }) else { return (nil, "none", ["settled": false]) }
        Thread.sleep(forTimeInterval: 1)
        let found = tree()
        let face = faceOf(found)
        if face == "terminal" {
            let menu = openTerminalMenu(for: step)
            let hit = menuItem(id: Seen.terminalMenuRemove, words: [Seen.removeWords])
            let read: [String: Any] = [
                "face": face,
                "opened": menu.opened,
                "end": menu.end.map(itemLine) ?? NSNull(),
                "remove": hit.map { ["id": $0.element.identifier, "label": $0.element.label, "enabled": $0.element.isEnabled, "frame": frameOf($0.element.frame), "via": $0.via] as Any } ?? NSNull()
            ]
            return (hit?.element, "menu", read)
        }
        let top = element(Seen.sessionRemove)
        let read: [String: Any] = [
            "face": face,
            "remove": top.exists ? ["id": top.identifier, "label": top.label, "enabled": top.isEnabled, "hittable": top.isHittable, "frame": frameOf(top.frame)] as Any : NSNull(),
            "end": has(found, Seen.sessionEnd),
            "line": find(found, Seen.sessionEndLine).map { $0.label as Any } ?? NSNull()
        ]
        return (top.exists ? top : nil, "top", read)
    }

    /// `remove-read`: where Remove is drawn on this page, End's absence, and
    /// the menu put away; nothing pressed.
    fileprivate func removeRead() {
        let here = removeHere("remove-read")
        if here.via == "menu" { closeTerminalMenu(for: "remove-read") }
        var object = here.read
        object["step"] = "remove-read"
        object["via"] = here.via
        object["faceId"] = ownerCheckUp()
        lines.emit(object)
        dump("remove-read")
    }

    /// `remove`, `remove-cancel` and `remove-home`: Remove pressed, the Mac's
    /// own confirmation read whole (`remove-dialog`: its title, its texts and
    /// its presses), then its destructive press, its Cancel, or (`home`) the
    /// destructive press after `remove-ready` and the probe's file, and Home at
    /// once, away 20 s, and back. iOS's owner check is watched throughout and
    /// never answered: Remove asks none (his ruling, "No Face ID, just
    /// confirm"). Then where the app went: the list (`landed: list`) or the
    /// page with Remove's line under the status.
    fileprivate func removePress(mode: String) {
        let step = mode == "press" ? "remove" : "remove-" + mode
        let here = removeHere(step)
        guard let press = here.element, press.isEnabled else {
            if here.via == "menu" { closeTerminalMenu(for: step) }
            var object = here.read
            object["step"] = step + "-missing"
            lines.emit(object)
            return missing(step)
        }
        press.tap()
        var faceID = ownerCheckUp()
        // The Mac's own words, in ONE confirmation.
        var via = "sheet"
        var container: XCUIElement? = [app.sheets.firstMatch, app.alerts.firstMatch].first { $0.waitForExistence(timeout: 5) }
        if container?.elementType == .alert { via = "alert" }
        if container == nil {
            container = app
            via = "app"
        }
        let sheet = container ?? app
        let texts = via == "app" ? [] : sheet.staticTexts.allElementsBoundByIndex.map(\.label)
        let buttons = sheet.buttons.allElementsBoundByIndex.map(\.label)
        // iOS 26 draws a confirmation dialog as a POPOVER, its destructive
        // press alone and the screen around it the way out (the fix round,
        // 2026-10-19, the phone lens), as End's and Unpair's are in both
        // builds: the region is read here and is what `cancel` presses there.
        let region = app.otherElements[Seen.popoverDismiss]
        let dismissable = via != "app" && region.exists
        lines.emit(["step": "remove-dialog", "for": step, "via": via, "title": via == "app" ? NSNull() : sheet.label as Any, "texts": texts, "buttons": buttons, "dismiss": dismissable, "system": UIDevice.current.systemVersion, "faceId": ownerCheckUp()])
        let destructive = buttons.first { $0 != Seen.cancelPress && !$0.isEmpty }
        if mode == "cancel" {
            var cancelVia = "none"
            if sheet.buttons[Seen.cancelPress].exists {
                sheet.buttons[Seen.cancelPress].tap()
                cancelVia = "cancel"
            } else if dismissable {
                // Low on the screen, away from the popover at the top right.
                region.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.75)).tap()
                cancelVia = "dismiss"
            }
            Thread.sleep(forTimeInterval: 2)
            lines.emit(["step": "remove-after", "for": step, "landed": landedAfterRemove(), "cancelVia": cancelVia, "faceId": faceID || ownerCheckUp(), "writing": element(Seen.removeWriting).exists])
            dump(step)
            return
        }
        guard let destructive, sheet.buttons[destructive].exists else { return missing(step) }
        if mode == "home" {
            // The relay holds the next connection before its handshake while
            // the probe answers this line, so the write is withheld by Home.
            let seq = lines.emit(["step": "remove-ready", "for": step])
            _ = ack("remove-\(seq)")
            sheet.buttons[destructive].tap()
            home()
            lines.emit(["step": "remove-home-pressed", "state": Int(app.state.rawValue)])
            Thread.sleep(forTimeInterval: 20)
            let away = lines.emit(["step": "remove-home-away"])
            _ = ack("remove-\(away)")
            app.activate()
            _ = app.wait(for: .runningForeground, timeout: 30)
        } else {
            sheet.buttons[destructive].tap()
        }
        // While the write runs: its mark, and never an owner check.
        var writing = false
        let deadline = Date().addingTimeInterval(min(wait, 20))
        while Date() < deadline {
            if element(Seen.removeWriting).exists { writing = true }
            if ownerCheckUp() { faceID = true }
            let found = tree()
            if !self.has(found, Seen.removeWriting) && (self.settledList(found) || self.has(found, Seen.sessionEndLine)) { break }
            Thread.sleep(forTimeInterval: 0.2)
        }
        Thread.sleep(forTimeInterval: 1.5)
        let found = tree()
        lines.emit([
            "step": "remove-after",
            "for": step,
            "pressed": destructive,
            "landed": landedAfterRemove(),
            "line": find(found, Seen.sessionEndLine).map { $0.label as Any } ?? NSNull(),
            "writing": writing,
            "faceId": faceID
        ])
        dump(step)
    }

    /// Where the app is after a Remove: the list, or the session's page.
    fileprivate func landedAfterRemove() -> String {
        let found = tree()
        if onSessionPage(found) { return "session" }
        if has(found, Seen.listScreen) { return "list" }
        if has(found, Seen.needsScreen) { return "needs-input" }
        if has(found, Seen.pairingScreen) { return "pairing" }
        return "unread"
    }

    /// `paste-write:<b64url>`: THIS runner, another app, writes the words to
    /// the device's pasteboard, so iOS's rule for another app's text applies
    /// (D24), and reads them back OFF ITS MAIN THREAD, at most 10 s, the main
    /// run loop turning meanwhile (the fix round, 2026-10-19 and 20, the phone
    /// lens's other fix). Its read on the main thread waited on a semaphore in
    /// `-[_UIConcretePasteboard string]` for the whole of a 15 minute 26.3
    /// drive; with no read back at all the app's own read in `paste(_:)`
    /// answered nothing on 2 to 7 of 10 hostile pastes (a scratch copy of the
    /// app that sent a nil read as its own text read nil on 2 of 20), so the
    /// read back is the barrier, bounded. `readBack` is true, false, or null
    /// when it never answered.
    fileprivate func pasteWrite(_ b64url: String) {
        guard let text = Self.words(b64url) else { return missing("paste-write") }
        UIPasteboard.general.string = text
        let readBack = Self.readBack(text, within: 10)
        Thread.sleep(forTimeInterval: 0.5)
        lines.emit(["step": "paste-written", "bytes": text.utf8.count, "readBack": readBack.map { $0 as Any } ?? NSNull()])
    }

    /// The runner's own read of what it wrote, on a background queue, while
    /// the main run loop keeps turning, so neither can hold the other: true
    /// when it read the same text, false otherwise, nil past `seconds`.
    private static func readBack(_ text: String, within seconds: TimeInterval) -> Bool? {
        final class Answer: @unchecked Sendable {
            private let lock = NSLock()
            private var value: Bool?
            func set(_ v: Bool) { lock.lock(); value = v; lock.unlock() }
            func get() -> Bool? { lock.lock(); defer { lock.unlock() }; return value }
        }
        let answer = Answer()
        DispatchQueue.global(qos: .userInitiated).async {
            answer.set(UIPasteboard.general.string == text)
        }
        let deadline = Date().addingTimeInterval(seconds)
        while Date() < deadline {
            if let v = answer.get() { return v }
            RunLoop.current.run(until: Date().addingTimeInterval(0.05))
        }
        return answer.get()
    }

    /// `paste-empty`: the runner empties the device's pasteboard.
    fileprivate func pasteEmpty() {
        UIPasteboard.general.items = []
        Thread.sleep(forTimeInterval: 0.5)
        lines.emit(["step": "paste-emptied", "hasStrings": UIPasteboard.general.hasStrings])
    }

    /// iOS's Allow Paste alert, watched for `seconds` in SpringBoard and the
    /// app; one found is answered Allow Paste so a read it blocks can end, and
    /// its words and presses are printed (§2.1's detector).
    fileprivate func pasteAlerts(_ seconds: TimeInterval) -> [[String: Any]] {
        let deadline = Date().addingTimeInterval(seconds)
        var seen: [[String: Any]] = []
        var answered = false
        while Date() < deadline {
            for (who, root) in [("springboard", springboard), ("app", app)] {
                for alert in root.alerts.allElementsBoundByIndex where alert.exists {
                    let buttons = alert.buttons.allElementsBoundByIndex.filter(\.exists).map(\.label)
                    seen.append(["in": who, "label": alert.label, "buttons": buttons])
                    if !answered, let allow = alert.buttons.allElementsBoundByIndex.first(where: { $0.exists && $0.label.contains("Allow") && !$0.label.contains("Don") }) {
                        allow.tap()
                        answered = true
                    }
                }
            }
            if !seen.isEmpty { break }
            Thread.sleep(forTimeInterval: 0.3)
        }
        return seen
    }

    /// The Terminal's grid is up, with its rows.
    fileprivate func terminalUp() -> Bool {
        poll { found in found.contains { self.index($0.id, after: Seen.screenRow) != nil } }
    }

    /// `paste-menu` and `paste-menu-read`: a long press on a row of the
    /// Terminal (it selects a word), the edit menu read (every item's label
    /// and identifier), and (`paste-menu`) its Paste pressed after
    /// `paste-ready` and the probe's file; then the alerts watched for 8 s
    /// and the selection put away.
    fileprivate func pasteMenu(press: Bool) {
        let step = press ? "paste-menu" : "paste-menu-read"
        guard terminalUp() else { return missing(step) }
        let row = element(Seen.screenRow + "0")
        row.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.5)).press(forDuration: 1.0)
        let deadline = Date().addingTimeInterval(5)
        while Date() < deadline, app.menuItems.count == 0 { Thread.sleep(forTimeInterval: 0.25) }
        Thread.sleep(forTimeInterval: 0.5)
        let items = app.menuItems.allElementsBoundByIndex.filter(\.exists).map { ["label": $0.label, "id": $0.identifier] as [String: String] }
        var pressed = false
        var alerts: [[String: Any]] = []
        var presses = 0
        if press {
            let seq = lines.emit(["step": "paste-ready", "for": step, "items": items])
            _ = ack("paste-\(seq)")
            let tapPaste = { () -> Bool in
                let paste = self.app.menuItems.matching(identifier: Seen.screenPaste).firstMatch
                let byWords = self.app.menuItems[Seen.pasteWords]
                if paste.exists { paste.tap(); return true }
                if byWords.exists { byWords.tap(); return true }
                return false
            }
            pressed = tapPaste()
            if pressed { presses = 1 }
            alerts = pasteAlerts(8)
            // A press that did not take (the fix round): the app lets the
            // selection go before it sends anything, so a selection still held
            // after the press means nothing was sent, and the menu is opened
            // and Paste pressed ONCE more, as Command-V is on `again` (D41).
            if pressed, element(Seen.screenLine).exists, element(Seen.screenLine).label == Seen.heldWhileSelecting {
                row.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.5)).press(forDuration: 1.0)
                let again = Date().addingTimeInterval(5)
                while Date() < again, app.menuItems.count == 0 { Thread.sleep(forTimeInterval: 0.25) }
                Thread.sleep(forTimeInterval: 0.5)
                if tapPaste() { presses = 2 }
                alerts += pasteAlerts(8)
            }
        }
        lines.emit(["step": step, "items": items, "pressed": pressed, "presses": presses, "alerts": alerts, "faceId": ownerCheckUp()])
        element(Seen.screenGrid).tap()
        Thread.sleep(forTimeInterval: 1)
    }

    /// The keyboard up over the Terminal (its key field takes first responder).
    fileprivate func keyboardUp() -> Bool {
        element(Seen.screenGrid).coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.3)).tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 6)
        if up { passKeyboardIntroduction() }
        Thread.sleep(forTimeInterval: 1)
        return app.keyboards.firstMatch.exists
    }

    /// `paste-cmdv`: the keyboard raised, `paste-ready` and the probe's file,
    /// then Command-V; `paste-sent` names the press, and the probe's file in
    /// answer says `again` when the recorder read no byte (the first Command-V
    /// after a return to the app may reach nothing, D41), which presses it once
    /// more. The alerts watched for 8 s after each press.
    fileprivate func pasteCommandV() {
        guard terminalUp() else { return missing("paste-cmdv") }
        let up = keyboardUp()
        let seq = lines.emit(["step": "paste-ready", "for": "paste-cmdv", "keyboard": up])
        _ = ack("paste-\(seq)")
        app.typeKey("v", modifierFlags: .command)
        var alerts = pasteAlerts(8)
        let sent = lines.emit(["step": "paste-sent", "for": "paste-cmdv", "press": 1])
        var presses = 1
        if again("paste-\(sent)") {
            app.typeKey("v", modifierFlags: .command)
            presses = 2
            alerts += pasteAlerts(8)
        }
        lines.emit(["step": "paste-cmdv", "keyboard": up, "presses": presses, "alerts": alerts, "faceId": ownerCheckUp()])
    }

    /// The probe's file `name`, waited for; true when it says `again`.
    fileprivate func again(_ name: String) -> Bool {
        guard ack(name), let acks else { return false }
        let path = (acks as NSString).appendingPathComponent(name)
        let text = (try? String(contentsOfFile: path, encoding: .utf8)) ?? ""
        return text.trimmingCharacters(in: .whitespacesAndNewlines) == "again"
    }

    /// `paste-pinch`: the keyboard raised, `paste-ready` and the probe's file,
    /// then three fingers spreading from the grid, through XCTest's own event
    /// record (XCUITest has no three-finger pinch of its own); the alerts
    /// watched for 8 s.
    fileprivate func pastePinch() {
        guard terminalUp() else { return missing("paste-pinch") }
        let up = keyboardUp()
        let seq = lines.emit(["step": "paste-ready", "for": "paste-pinch", "keyboard": up])
        _ = ack("paste-\(seq)")
        let result = pinchOut()
        let alerts = pasteAlerts(8)
        lines.emit(["step": "paste-pinch", "keyboard": up, "result": result, "alerts": alerts, "faceId": ownerCheckUp()])
    }

    /// `paste-read`: the Terminal read once a paste's answer drew its line,
    /// or after 20 s with none (a done paste draws no line).
    fileprivate func pasteRead() {
        let deadline = Date().addingTimeInterval(20)
        while Date() < deadline {
            let found = tree()
            if let line = find(found, Seen.screenLine), !line.label.isEmpty { break }
            if has(found, Seen.screenFailure) { break }
            Thread.sleep(forTimeInterval: 0.5)
        }
        emitScreen("paste-read")
    }

    /// `paste-trip`: to iOS's Settings and back (D24, "after a trip to
    /// another app").
    fileprivate func pasteTrip() {
        let settings = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
        XCUIDevice.shared.press(.home)
        Thread.sleep(forTimeInterval: 1.5)
        settings.activate()
        let there = settings.wait(for: .runningForeground, timeout: 15)
        Thread.sleep(forTimeInterval: 2)
        app.activate()
        let back = app.wait(for: .runningForeground, timeout: 15)
        Thread.sleep(forTimeInterval: 2)
        lines.emit(["step": "paste-trip", "settings": there, "back": back, "terminal": element(Seen.screenRow + "0").exists])
    }

    /// `paste-ctrl`: the key bar's one-shot Control armed, then Command-V:
    /// the paste is never a control key (D20). The probe's recorder reads the
    /// text's first byte.
    fileprivate func pasteCtrl() {
        guard terminalUp() else { return missing("paste-ctrl") }
        let up = keyboardUp()
        let ctrl = raiseKeys("ctrl")
        let armed = ctrl.waitForExistence(timeout: 5)
        if armed { ctrl.tap() }
        let seq = lines.emit(["step": "paste-ready", "for": "paste-ctrl", "keyboard": up, "armed": armed])
        _ = ack("paste-\(seq)")
        app.typeKey("v", modifierFlags: .command)
        let alerts = pasteAlerts(4)
        let sent = lines.emit(["step": "paste-sent", "for": "paste-ctrl", "press": 1])
        if again("paste-\(sent)") { app.typeKey("v", modifierFlags: .command) }
        lines.emit(["step": "paste-ctrl", "armed": armed, "alerts": alerts])
    }

    /// `paste-select:<from>:<to>`: rows `from` to `to` selected whole, Copy
    /// pressed, and the probe's file waited for (it reads the device's
    /// pasteboard through build/simulator-run.mjs's helper, never this runner).
    ///
    /// THE PRESS STARTS AT ROW `to`'s END AND IS DRAGGED BACK TO ROW `from`'s
    /// START (the fix round, 2026-10-19, the phone lens): a press that BEGAN
    /// 4 pt from the screen's left edge, as this one did, is iOS's own
    /// back-swipe, which popped the Terminal, so PA4, PA5 and PA2 read
    /// UNREADABLE on every run. A press that begins at the right and ends at
    /// the left edge is no back-swipe, and the selection grows to the cell the
    /// finger ends on in either direction (`ScreenSelectionRange.extending`),
    /// so the same cells, row `from`'s first to row `to`'s last, are selected.
    fileprivate func pasteSelect(from: Int, to: Int) {
        guard terminalUp() else { return missing("paste-select") }
        let first = element(Seen.screenRow + String(from))
        let last = element(Seen.screenRow + String(to))
        guard first.exists, last.exists else { return missing("paste-select") }
        let start = last.coordinate(withNormalizedOffset: CGVector(dx: 0.99, dy: 0.5))
        let end = first.coordinate(withNormalizedOffset: CGVector(dx: 0.01, dy: 0.5))
        start.press(forDuration: 1.0, thenDragTo: end)
        let copy = element(Seen.screenCopy)
        let shown = copy.waitForExistence(timeout: 5)
        if shown { copy.tap() }
        let seq = lines.emit(["step": "paste-copied", "from": from, "to": to, "copy": shown, "rows": [first.label, last.label]])
        _ = ack("paste-\(seq)")
        element(Seen.screenGrid).tap()
        Thread.sleep(forTimeInterval: 1)
    }

    /// Three fingers spreading from the grid's upper third, through XCTest's
    /// own event record (the spec step's M1 arm h, build/p348/SPEC.md section
    /// 2.1). Answers what XCTest said.
    fileprivate func pinchOut() -> String {
        guard let pathClass = NSClassFromString("XCPointerEventPath") as? NSObject.Type,
              let recordClass = NSClassFromString("XCSynthesizedEventRecord") as? NSObject.Type else { return "no-classes" }
        let grid = element(Seen.screenGrid).frame
        let centre = CGPoint(x: grid.midX, y: grid.minY + grid.height * 0.35)
        typealias InitPath = @convention(c) (AnyObject, Selector, CGPoint, Double) -> AnyObject
        typealias Move = @convention(c) (AnyObject, Selector, CGPoint, Double) -> Void
        typealias Lift = @convention(c) (AnyObject, Selector, Double) -> Void
        typealias InitRecord = @convention(c) (AnyObject, Selector, NSString, Int) -> AnyObject
        typealias Add = @convention(c) (AnyObject, Selector, AnyObject) -> Void
        typealias Synth = @convention(c) (AnyObject, Selector, AutoreleasingUnsafeMutablePointer<NSError?>?) -> Bool
        let initPathSel = NSSelectorFromString("initForTouchAtPoint:offset:")
        let moveSel = NSSelectorFromString("moveToPoint:atOffset:")
        let liftSel = NSSelectorFromString("liftUpAtOffset:")
        let initRecordSel = NSSelectorFromString("initWithName:interfaceOrientation:")
        let addSel = NSSelectorFromString("addPointerEventPath:")
        let synthSel = NSSelectorFromString("synthesizeWithError:")
        guard let ip = pathClass.instanceMethod(for: initPathSel), let mv = pathClass.instanceMethod(for: moveSel),
              let lf = pathClass.instanceMethod(for: liftSel), let ir = recordClass.instanceMethod(for: initRecordSel),
              let ad = recordClass.instanceMethod(for: addSel), let sy = recordClass.instanceMethod(for: synthSel) else { return "no-methods" }
        let initPath = unsafeBitCast(ip, to: InitPath.self)
        let move = unsafeBitCast(mv, to: Move.self)
        let lift = unsafeBitCast(lf, to: Lift.self)
        let initRecord = unsafeBitCast(ir, to: InitRecord.self)
        let add = unsafeBitCast(ad, to: Add.self)
        let synth = unsafeBitCast(sy, to: Synth.self)
        guard let recordRaw = (recordClass as AnyObject).perform(NSSelectorFromString("alloc"))?.takeUnretainedValue() else { return "no-alloc" }
        let record = initRecord(recordRaw, initRecordSel, "p348 pinch out" as NSString, 1)
        let starts = [CGPoint(x: centre.x - 18, y: centre.y), CGPoint(x: centre.x + 18, y: centre.y), CGPoint(x: centre.x, y: centre.y + 18)]
        let ends = [CGPoint(x: centre.x - 110, y: centre.y - 50), CGPoint(x: centre.x + 110, y: centre.y - 50), CGPoint(x: centre.x, y: centre.y + 130)]
        for (s, e) in zip(starts, ends) {
            guard let pathRaw = (pathClass as AnyObject).perform(NSSelectorFromString("alloc"))?.takeUnretainedValue() else { return "no-alloc" }
            let path = initPath(pathRaw, initPathSel, s, 0)
            for step in 1...12 {
                let t = Double(step) / 12
                move(path, moveSel, CGPoint(x: s.x + (e.x - s.x) * t, y: s.y + (e.y - s.y) * t), 0.025 * Double(step))
            }
            lift(path, liftSel, 0.34)
            add(record, addSel, path)
        }
        var error: NSError?
        return synth(record, synthSel, &error) ? "synthesized" : "failed: \(error?.localizedDescription ?? "?")"
    }
}

// MARK: - Rename from the phone (Phase 349, build/p349/SPEC.md section 8.2)

/// The identifiers and words Phase 349 adds (ios/Tortie/Screens/Identifiers.swift's
/// rename identifiers and `startName`; Style/Copy.swift's `rename`, `saveName`
/// and `renameNotTaken`), spelled again because a UI test cannot import the app.
private extension Seen {
    static let terminalMenuRename = "terminal-menu-rename"
    static func rowRename(_ id: String) -> String { "row-rename-" + id }
    static func needsRowRename(_ id: String) -> String { "needs-row-rename-" + id }
    static let startName = "start-name"
    static let renameSheet = "rename-sheet"
    static let renameField = "rename-field"
    static let renameSave = "rename-save"
    static let renameCancel = "rename-cancel"
    static let renameLine = "rename-line"
    static let renameWriting = "rename-writing"
    static let renameWords = "Rename"
    static let saveNameWords = "Save name"
}

extension Drive {
    /// A list row on its tab, brought into view: `row-<id>` on Sessions,
    /// `needs-row-<id>` on Needs input, with the identifier its long-press
    /// menu's Rename carries.
    fileprivate func renameRow(tab: String, id: String) -> (row: XCUIElement?, renameId: String) {
        if tab == "needs" {
            _ = selectTab(Seen.tabNeedsInput)
            _ = poll { self.has($0, Seen.needsScreen) }
            Thread.sleep(forTimeInterval: 1)
            let row = element(Seen.needsRow(id))
            return (row.waitForExistence(timeout: min(wait, 15)) ? row : nil, Seen.needsRowRename(id))
        }
        // Back to the list the way `open` goes, because the Sessions tab keeps
        // its place and may still hold a session page.
        goToSessionsList()
        _ = poll { found in self.has(found, Seen.listScreen) && !self.has(found, Seen.listLoading) }
        Thread.sleep(forTimeInterval: 1)
        return (reveal(Seen.row(id)), Seen.rowRename(id))
    }

    /// `<tab>:<id>` of a row step: the tab first (`sessions` or `needs`).
    fileprivate static func rowSpec(_ spec: String) -> (tab: String, id: String) {
        let parts = spec.split(separator: ":", maxSplits: 1, omittingEmptySubsequences: false).map(String.init)
        return parts.count > 1 ? (parts[0], parts[1]) : ("sessions", parts.first ?? "")
    }

    /// The rows of an open long-press menu: the buttons in the column its
    /// Rename stands in, top first, from ONE snapshot.
    fileprivate func menuColumn(anchor: CGRect) -> [[String: Any]] {
        guard let root = try? app.snapshot() else { return [] }
        var buttons: [XCUIElementSnapshot] = []
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if node.elementType == .button { buttons.append(node) }
            stack.append(contentsOf: node.children.reversed())
        }
        let column = buttons.filter { abs($0.frame.minX - anchor.minX) <= 2 && abs($0.frame.width - anchor.width) <= 2 && $0.frame.height > 0 }
        var seen = Set<String>()
        var rows: [[String: Any]] = []
        for b in column.sorted(by: { $0.frame.minY < $1.frame.minY }) {
            let key = "\(Int(b.frame.minY.rounded()))|\(b.identifier)|\(b.label)"
            guard seen.insert(key).inserted else { continue }
            rows.append(["id": b.identifier, "label": b.label, "enabled": b.isEnabled, "frame": frameOf(b.frame)])
        }
        return rows
    }

    /// A long-press menu put away with nothing pressed: one press high on the
    /// screen, above every row and away from the menu.
    fileprivate func dismissContextMenu() {
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.04)).tap()
        Thread.sleep(forTimeInterval: 1)
    }

    /// The long-press menu of a row read, ONE line: its Rename by identifier
    /// (else by its word, `byWord`), and every row of the menu in Rename's
    /// column, top first.
    fileprivate func heldMenu(_ renameId: String) -> [String: Any] {
        let byId = app.buttons.matching(identifier: renameId).firstMatch
        let shown = byId.waitForExistence(timeout: 3)
        let byWord = app.buttons.matching(NSPredicate(format: "label == %@", Seen.renameWords)).firstMatch
        let anchor: CGRect? = shown ? byId.frame : (byWord.exists ? byWord.frame : nil)
        return [
            "rename": shown ? ["id": byId.identifier, "label": byId.label, "enabled": byId.isEnabled, "frame": frameOf(byId.frame)] as Any : NSNull(),
            "byWord": byWord.exists,
            "items": anchor.map { menuColumn(anchor: $0) } ?? []
        ]
    }

    /// `row-menu-read:<tab>:<id>`: the row held, its long-press menu read and
    /// put away with nothing pressed; an absent menu is an answer.
    fileprivate func rowMenuRead(_ spec: String) {
        let (tab, id) = Self.rowSpec(spec)
        let here = renameRow(tab: tab, id: id)
        guard let row = here.row else {
            lines.emit(["step": "row-menu-read", "tab": tab, "id": id, "found": false])
            return
        }
        row.press(forDuration: 1.2)
        var object = heldMenu(here.renameId)
        object["step"] = "row-menu-read"
        object["tab"] = tab
        object["id"] = id
        object["found"] = true
        object["faceId"] = ownerCheckUp()
        lines.emit(object)
        if !(object["items"] as? [[String: Any]] ?? []).isEmpty || (object["byWord"] as? Bool) == true { dismissContextMenu() }
    }

    /// `select-hold:<id>`: while End these selects, the Sessions row held as
    /// long as a long-press menu needs: whether a menu with Rename came and
    /// whether the row's circle took the touch instead (Phase 349, D1).
    fileprivate func selectHold(_ id: String) {
        guard let row = reveal(Seen.row(id)) else {
            lines.emit(["step": "select-hold", "id": id, "found": false])
            return
        }
        let before = element(Seen.rowSelect(id)).isSelected
        row.press(forDuration: 1.2)
        var object = heldMenu(Seen.rowRename(id))
        if (object["byWord"] as? Bool) == true || !(object["items"] as? [[String: Any]] ?? []).isEmpty { dismissContextMenu() }
        Thread.sleep(forTimeInterval: 0.5)
        object["step"] = "select-hold"
        object["id"] = id
        object["found"] = true
        object["before"] = before
        object["after"] = element(Seen.rowSelect(id)).isSelected
        lines.emit(object)
    }

    /// Save name, as its BUTTON (the fix round, 2026-10-30): iOS draws an
    /// `Other` element at the button's frame carrying the same identifier,
    /// which always reads enabled, and `element(_:)`'s first match of any type
    /// found that wrapper, so Save read on over names the app keeps it off for.
    fileprivate func saveButton() -> XCUIElement {
        app.buttons.matching(identifier: Seen.renameSave).firstMatch
    }

    /// Every element carrying Save name's identifier, from ONE snapshot, each
    /// with its XCUIElement type's raw value (`button` is 9, `other` 1),
    /// whether it reads enabled and its label: the probe grades the button's
    /// own reading and never a wrapper's.
    fileprivate func saveReadings() -> [[String: Any]] {
        guard let root = try? app.snapshot() else { return [] }
        var out: [[String: Any]] = []
        var stack: [XCUIElementSnapshot] = [root]
        while let node = stack.popLast() {
            if node.identifier == Seen.renameSave {
                out.append(["type": Int(node.elementType.rawValue), "enabled": node.isEnabled, "label": node.label])
            }
            stack.append(contentsOf: node.children.reversed())
        }
        return out
    }

    /// The Rename sheet as drawn, ONE `rename-sheet` line, read once its field
    /// holds still (a row's sheet reads the session first, D20): its title,
    /// Cancel, Save name and whether it can be pressed (read off its button,
    /// with every element carrying its identifier in `saveAll`), the field's
    /// text and its length in UTF-16 units, the keyboard, the one line, and
    /// whether an owner check was drawn.
    fileprivate func renameSheetRead(via: String, tab: String?, id: String?) {
        let sheet = element(Seen.renameSheet)
        let up = sheet.waitForExistence(timeout: 10)
        let field = element(Seen.renameField)
        _ = field.waitForExistence(timeout: 10)
        let save = saveButton()
        var value = (field.value as? String) ?? ""
        // A row's sheet keeps Save off over the name it holds, so its loop
        // runs to the end unless a line is drawn: the whole time its first
        // read of the session has (the fix round; before it, the wrapper's
        // reading ended this loop at once).
        let settleBy = Date().addingTimeInterval(min(wait, 15))
        while Date() < settleBy {
            Thread.sleep(forTimeInterval: 0.5)
            let now = (field.value as? String) ?? ""
            if now == value && (via == "menu" || (save.exists && save.isEnabled) || element(Seen.renameLine).exists) { break }
            value = now
        }
        let found = tree()
        let cancel = element(Seen.renameCancel)
        lines.emit([
            "step": "rename-sheet",
            "via": via,
            "tab": tab.map { $0 as Any } ?? NSNull(),
            "id": id.map { $0 as Any } ?? NSNull(),
            "found": up,
            "title": app.navigationBars.staticTexts[Seen.renameWords].exists ? Seen.renameWords as Any : NSNull(),
            "cancel": cancel.exists ? cancel.label as Any : NSNull(),
            "save": save.exists ? ["label": save.label, "enabled": save.isEnabled, "type": Int(save.elementType.rawValue)] as Any : NSNull(),
            "saveAll": saveReadings(),
            "value": field.exists ? value as Any : NSNull(),
            "units": value.utf16.count,
            "keyboard": app.keyboards.firstMatch.exists,
            "line": find(found, Seen.renameLine).map { $0.label as Any } ?? NSNull(),
            "faceId": ownerCheckUp()
        ])
    }

    /// `rename-menu-read`: on the session's page, the Terminal's ⋯ opened (its
    /// `terminal-menu` line holds every row) and Rename read in it, then put
    /// away; nothing pressed, and an absent Rename is an answer.
    fileprivate func renameMenuRead() {
        guard poll({ self.sessionSettled($0) }) else {
            lines.emit(["step": "rename-menu-read", "settled": false])
            return
        }
        Thread.sleep(forTimeInterval: 1)
        let face = faceOf(tree())
        guard face == "terminal" else {
            lines.emit(["step": "rename-menu-read", "settled": true, "face": face])
            return
        }
        let menu = openTerminalMenu(for: "rename-menu-read")
        let hit = menu.opened ? menuItem(id: Seen.terminalMenuRename, words: [Seen.renameWords]) : nil
        lines.emit(["step": "rename-menu-read", "settled": true, "face": face, "opened": menu.opened, "rename": hit.map { ["id": $0.element.identifier, "label": $0.element.label, "enabled": $0.element.isEnabled, "via": $0.via] as Any } ?? NSNull()])
        if menu.opened { closeTerminalMenu(for: "rename-menu-read") }
    }

    /// `rename-open`: the Terminal's ⋯ opened, its Rename pressed, and the
    /// sheet read.
    fileprivate func renameOpen() {
        guard poll({ self.sessionSettled($0) }) else {
            lines.emit(["step": "rename-sheet", "via": "menu", "found": false])
            return missing("rename-open")
        }
        // A page that could not reach the Mac draws no ⋯ (the fix round,
        // 2026-10-31: the first fix run's 18.3 drive opened a session as the
        // door refused one TLS handshake, and its page drew "Tortie could not
        // reach your Mac."). Its Try again is pressed ONCE, as a person would,
        // and `rename-reach` says what the page drew and whether the press
        // cleared it; a page it did not clear is no reading of Rename.
        if let failure = find(tree(), Seen.sessionFailureId) {
            let retry = element(Seen.sessionFailureRetry)
            let pressed = retry.exists
            if pressed { retry.tap() }
            let cleared = pressed && poll({ self.sessionSettled($0) && !self.has($0, Seen.sessionFailureId) })
            lines.emit(["step": "rename-reach", "failure": failure.label, "retried": pressed, "cleared": cleared])
            if !cleared {
                lines.emit(["step": "rename-sheet", "via": "menu", "found": false, "reach": failure.label])
                return missing("rename-open")
            }
        }
        Thread.sleep(forTimeInterval: 1)
        let menu = openTerminalMenu(for: "rename-open")
        guard menu.opened, let hit = menuItem(id: Seen.terminalMenuRename, words: [Seen.renameWords]) else {
            if menu.opened { closeTerminalMenu(for: "rename-open") }
            lines.emit(["step": "rename-sheet", "via": "menu", "found": false, "opened": menu.opened])
            return missing("rename-open")
        }
        hit.element.tap()
        renameSheetRead(via: "menu", tab: nil, id: nil)
    }

    /// `row-rename:<tab>:<id>`: the row held, the menu's Rename pressed, and the
    /// sheet read once its first read of the session came back.
    fileprivate func rowRename(_ spec: String) {
        let (tab, id) = Self.rowSpec(spec)
        let here = renameRow(tab: tab, id: id)
        guard let row = here.row else {
            lines.emit(["step": "rename-sheet", "via": "row", "tab": tab, "id": id, "found": false])
            return missing("row-rename")
        }
        row.press(forDuration: 1.2)
        let press = app.buttons.matching(identifier: here.renameId).firstMatch
        guard press.waitForExistence(timeout: 3) else {
            lines.emit(["step": "rename-sheet", "via": "row", "tab": tab, "id": id, "found": false, "menu": false])
            return missing("row-rename")
        }
        press.tap()
        renameSheetRead(via: "row", tab: tab, id: id)
    }

    /// `rename-type:<b64url>`: the words typed into the sheet's field, which
    /// its first focus selected whole, so they replace the name; then what the
    /// field holds and whether Save can be pressed, read off its button
    /// (`saveAll` holds every element carrying its identifier).
    fileprivate func renameType(_ b64url: String) {
        guard let text = Self.words(b64url) else {
            lines.emit(["step": "unknown-step", "name": "rename-type"])
            return
        }
        let field = element(Seen.renameField)
        guard field.waitForExistence(timeout: 10) else {
            lines.emit(["step": "rename-typed", "found": false])
            return missing("rename-type")
        }
        if !app.keyboards.firstMatch.exists { field.tap() }
        field.typeText(text)
        Thread.sleep(forTimeInterval: 0.6)
        let value = (field.value as? String) ?? ""
        let save = saveButton()
        lines.emit(["step": "rename-typed", "found": true, "typed": text, "value": value, "units": value.utf16.count, "save": save.exists ? save.isEnabled as Any : NSNull(), "saveAll": saveReadings(), "line": find(tree(), Seen.renameLine).map { $0.label as Any } ?? NSNull()])
    }

    /// `rename-save`, `rename-save:ack`, `rename-cancel` and `rename-home`:
    /// Save name pressed (`:ack` prints `rename-ready` first and waits for the
    /// probe's file, which acts on the Mac before the press), Cancel pressed,
    /// or Save then Home at once after `rename-ready` and the file, away 20 s,
    /// and back. iOS's owner check is watched throughout and never answered:
    /// a rename asks none (his ruling, "Only for End"). Then whether the sheet
    /// closed, its one line, the mark while the write ran, and the title of
    /// the page under it. Save name is pressed and read as its BUTTON, and
    /// `saveAll` holds every element carrying its identifier at the press.
    fileprivate func renameSave(mode: String) {
        let step = mode == "cancel" ? "rename-cancel" : mode == "home" ? "rename-home" : "rename-save"
        if mode == "cancel" {
            let cancel = element(Seen.renameCancel)
            guard cancel.waitForExistence(timeout: 10) else { return missing(step) }
            cancel.tap()
            Thread.sleep(forTimeInterval: 1.5)
            lines.emit(["step": "rename-after", "for": step, "closed": !element(Seen.renameSheet).exists, "faceId": ownerCheckUp()])
            dump(step)
            return
        }
        let save = saveButton()
        guard save.waitForExistence(timeout: 10) else { return missing(step) }
        var faceID = ownerCheckUp()
        if mode == "home" || mode == "ack" {
            let seq = lines.emit(["step": "rename-ready", "for": step])
            _ = ack("rename-\(seq)")
        }
        let enabled = save.isEnabled
        let atPress = saveReadings()
        save.tap()
        if mode == "home" {
            home()
            lines.emit(["step": "rename-home-pressed", "state": Int(app.state.rawValue)])
            Thread.sleep(forTimeInterval: 20)
            let away = lines.emit(["step": "rename-home-away"])
            _ = ack("rename-\(away)")
            app.activate()
            _ = app.wait(for: .runningForeground, timeout: 30)
        }
        var writing = false
        let deadline = Date().addingTimeInterval(min(wait, 20))
        while Date() < deadline {
            if element(Seen.renameWriting).exists { writing = true }
            if ownerCheckUp() { faceID = true }
            let found = tree()
            if !has(found, Seen.renameSheet) || (!has(found, Seen.renameWriting) && has(found, Seen.renameLine)) { break }
            Thread.sleep(forTimeInterval: 0.2)
        }
        Thread.sleep(forTimeInterval: 1.5)
        let found = tree()
        let field = element(Seen.renameField)
        lines.emit([
            "step": "rename-after",
            "for": step,
            "enabled": enabled,
            "saveAll": atPress,
            "closed": !has(found, Seen.renameSheet),
            "line": find(found, Seen.renameLine).map { $0.label as Any } ?? NSNull(),
            "value": field.exists ? (field.value as? String).map { $0 as Any } ?? NSNull() : NSNull(),
            "title": app.navigationBars.firstMatch.exists ? app.navigationBars.firstMatch.staticTexts.allElementsBoundByIndex.map(\.label) as Any : NSNull(),
            "writing": writing,
            "faceId": faceID
        ])
        dump(step)
    }

    /// `start-name-read`: in New session (open), whether its Name is drawn,
    /// where, and Create's frame; `missing` when no sheet is up, which is no
    /// reading of the Name at all.
    fileprivate func startNameRead() {
        let found = tree()
        guard has(found, Seen.startSheet) else {
            lines.emit(["step": "start-name-read", "missing": true])
            return
        }
        let name = element(Seen.startName)
        let create = element(Seen.startCreate)
        lines.emit([
            "step": "start-name-read",
            "missing": false,
            "present": name.exists,
            "frame": name.exists ? frameOf(name.frame) as Any : NSNull(),
            "value": name.exists ? (name.value as? String).map { $0 as Any } ?? NSNull() : NSNull(),
            "focused": name.exists && app.keyboards.firstMatch.exists,
            "create": create.exists ? ["frame": frameOf(create.frame), "enabled": create.isEnabled] as Any : NSNull()
        ])
    }

    /// `start-name:<b64url>`: the words typed into New session's Name, the
    /// keyboard put away by Return (D19), and what the field and Create read.
    fileprivate func startName(_ b64url: String) {
        guard let text = Self.words(b64url) else {
            lines.emit(["step": "unknown-step", "name": "start-name"])
            return
        }
        let name = element(Seen.startName)
        guard name.waitForExistence(timeout: 10) else {
            lines.emit(["step": "start-name", "missing": true])
            return missing("start-name")
        }
        name.tap()
        name.typeText(text + "\n")
        Thread.sleep(forTimeInterval: 0.8)
        let create = element(Seen.startCreate)
        lines.emit(["step": "start-name", "missing": false, "typed": text, "value": (name.value as? String).map { $0 as Any } ?? NSNull(), "keyboard": app.keyboards.firstMatch.exists, "create": create.exists ? ["label": create.label, "enabled": create.isEnabled] as Any : NSNull(), "line": find(tree(), Seen.startLine).map { $0.label as Any } ?? NSNull()])
    }
}

// MARK: - A project the Mac joined (Phase 381, build/p381/SPEC.md section 10.2)

/// The identifiers Phase 381 adds (ios/Tortie/Screens/Identifiers.swift's
/// `sharedChip` and `sessionSharedChip`), spelled again because a UI test
/// cannot import the app.
private extension Seen {
    static let sharedChipPrefix = "shared-chip-"
    static func sharedChip(_ owner: String) -> String { sharedChipPrefix + owner }
    static let sessionSharedChip = "shared-chip-session"
    static let listSelectedCount = "list-selected-count"
}

extension Drive {
    /// `shared-list:needs`: the Needs input tab read as drawn, every row and
    /// every level chip on it with its label and frame, from one snapshot
    /// once two readings agree.
    fileprivate func sharedNeeds() {
        _ = selectTab(Seen.tabNeedsInput)
        guard poll({ self.has($0, Seen.needsScreen) && !self.has($0, Seen.needsLoading) }) else { return missing("shared-list:needs") }
        Thread.sleep(forTimeInterval: 1)
        let wanted = { (id: String) in id.hasPrefix("needs-row-") || id.hasPrefix(Seen.sharedChip("needs-row-")) }
        var found = tree().filter { wanted($0.id) }
        Thread.sleep(forTimeInterval: 0.75)
        let again = tree().filter { wanted($0.id) }
        if again.map(\.id) != found.map(\.id) { found = again }
        lines.emit([
            "step": "shared-list",
            "tag": "needs",
            "elements": found.map { ["id": $0.id, "label": $0.label, "frame": frameOf($0.frame)] as [String: Any] }
        ])
    }

    /// `shared-open:<id>`: the row opened as `open:` opens it (its face and
    /// dump printed as `shared-open`), then what the session's own page says
    /// of the other Mac: its badge, the level's chip and the Terminal's line.
    fileprivate func sharedOpen(_ id: String) {
        open(id, dumping: "shared-open")
        let found = tree()
        lines.emit([
            "step": "shared-open",
            "id": id,
            "face": faceOf(found),
            "machine": find(found, Seen.sessionMachine).map { $0.label as Any } ?? NSNull(),
            "chip": find(found, Seen.sessionSharedChip).map { ["label": $0.label, "frame": frameOf($0.frame)] as Any } ?? NSNull(),
            "line": find(found, Seen.screenLine).map { $0.label as Any } ?? NSNull()
        ])
    }

    /// `shared-read-line`: on the Terminal, its one line read, then the
    /// terminal tapped as a person would to type, and whether a keyboard came
    /// up within 3 s; the owner check is never asked.
    fileprivate func sharedReadLine() {
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("shared-read-line") }
        _ = poll { self.has($0, Seen.screenLine) }
        let before = find(tree(), Seen.screenLine)?.label
        grid.tap()
        let keyboard = app.keyboards.firstMatch.waitForExistence(timeout: 3)
        let after = find(tree(), Seen.screenLine)?.label
        lines.emit([
            "step": "shared-read-line",
            "line": before.map { $0 as Any } ?? NSNull(),
            "lineAfterTap": after.map { $0 as Any } ?? NSNull(),
            "keyboard": keyboard,
            "auth": ownerCheckUp()
        ])
    }

    /// `shared-menu`: the Terminal's ⋯ opened, its every row read (the
    /// `terminal-menu` line), one `shared-menu` line naming them, and the menu
    /// put away with nothing pressed.
    fileprivate func sharedMenu() {
        let menu = openTerminalMenu(for: "shared-menu")
        lines.emit([
            "step": "shared-menu",
            "found": menu.found,
            "opened": menu.opened,
            "catchUp": menu.catchUp.map { $0.label as Any } ?? NSNull(),
            "end": menu.end.map { $0.label as Any } ?? NSNull(),
            "rename": menu.opened ? (menuItem(id: Seen.terminalMenuRename, words: [Seen.renameWords]).map { $0.element.label as Any } ?? NSNull()) : NSNull()
        ])
        if menu.opened { closeTerminalMenu(for: "shared-menu") }
    }

    /// `shared-select:<id>+<id>`: Select pressed on Sessions, each row tapped,
    /// and for each whether it drew a circle and whether it is ticked, then
    /// the bar's count and End's press; when End can be pressed its
    /// confirmation is read and CANCELLED, never confirmed; then Select's
    /// Cancel. Nothing is ended.
    fileprivate func sharedSelect(_ ids: [String]) {
        goToSessionsList()
        if !element(Seen.listSelect).exists { scrollToTop() }
        let press = element(Seen.listSelect)
        guard onSessionsList(), press.waitForExistence(timeout: 10) else {
            lines.emit(["step": "shared-select", "asked": ids, "select": false])
            return
        }
        press.tap()
        Thread.sleep(forTimeInterval: 0.5)
        var marks: [String: Any] = [:]
        for id in ids {
            guard let row = reveal(Seen.row(id)) else {
                marks[id] = ["found": false]
                continue
            }
            row.tap()
            Thread.sleep(forTimeInterval: 0.3)
            let mark = element(Seen.rowSelect(id))
            marks[id] = ["found": true, "circle": mark.exists, "ticked": mark.exists && mark.isSelected]
        }
        let end = element(Seen.listEndSelected)
        let endEnabled = end.exists && end.isEnabled
        var dialog: Any = NSNull()
        if endEnabled {
            end.tap()
            dialog = confirmDialog(for: "shared-select", pick: { $0.contains(Seen.cancelPress) ? Seen.cancelPress : nil }).map { $0 as Any } ?? NSNull()
        }
        lines.emit([
            "step": "shared-select",
            "asked": ids,
            "select": true,
            "marks": marks,
            "count": find(tree(), Seen.listSelectedCount).map { $0.label as Any } ?? NSNull(),
            "endEnabled": endEnabled,
            "dialogPressed": dialog
        ])
        let cancel = element(Seen.listSelect)
        if cancel.exists { cancel.tap() }
    }

    /// `shared-keys:<b64url>`: on the Terminal, the terminal tapped, the
    /// probe's file waited for, the words typed with NO Return, and the
    /// Terminal read: the probe counts the keys bodies its door was sent.
    fileprivate func sharedKeys(_ b64url: String) {
        guard let text = Self.words(b64url) else { return missing("shared-keys") }
        let grid = element(Seen.screenGrid)
        guard grid.waitForExistence(timeout: 10) else { return missing("shared-keys") }
        grid.tap()
        let up = app.keyboards.firstMatch.waitForExistence(timeout: 5)
        if up { passKeyboardIntroduction() }
        let seq = lines.emit(["step": "shared-keys-ready", "keyboard": up])
        _ = ack("screen-\(seq)")
        if up { app.typeText(text) }
        Thread.sleep(forTimeInterval: 1.5)
        emitScreen("shared-keys", ["typed": up ? text.count : 0, "keyboard": up, "auth": ownerCheckUp()])
    }
}
