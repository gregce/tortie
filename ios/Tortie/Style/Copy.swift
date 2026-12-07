// Every word the phone draws that the door does not send (build/p316/SPEC.md
// section 4.0, "Words"; `conformance:ios` rule (b); `conformance:phonecopy`).
//
// Most of what a person reads on the phone is NOT here. The status words and
// their raised titles, the agent's question and its choices, the Catch Me Up
// outcome, every age, the absence sentences and the empty line arrive in the
// door's answer, composed on the Mac (src/shared/ipc/pocket.ts).
// This file holds only the chrome around them, and each entry is one of two
// things, said in the comment directly above it:
//
//   `/// Mac: <file> ⟦<text>⟧`  The Mac already says it. <file> is the module
//        that owns the word and <text> is copied from that file byte for byte,
//        and the value below must appear inside <text> unchanged. Nothing is
//        re-cased here: a word the mock draws raised (`The agent`) is stored as
//        the Mac stores it (`the agent`) and the screen raises it with its
//        style, the way the Mac's own stylesheet does.
//   `/// Phone: <why>`  No Mac surface says it, because no Mac surface draws
//        this thing. The reason is the ledger entry. A phone line that names
//        a Mac control adds `/// Names: <file> ⟦<text>⟧`, and the word quoted
//        inside <text> must appear in the line, so a renamed button on the Mac
//        cannot leave the phone giving directions to a word that is gone.
//
// THE SHAPE, which the tests in ios/TortieTests/CopyTests.swift read as text:
// every string literal in this file is the whole right side of a one line
// `static let`, and the functions below compose those constants with the
// door's data and write no literal of their own. So every word is declared
// exactly once, next to its owner.
//
// DRAWING THEM. Each value is a `String`, so `Text(Copy.sessions)` takes
// SwiftUI's verbatim `StringProtocol` initialiser: no localisation lookup and
// no markdown. A string LITERAL passed to `Text` would be a
// `LocalizedStringKey` and would parse `**` and `[]`, which is one more reason
// none is written in a screen.
//
// Just enough words (CLAUDE.md UI rules): labels and one line each.

enum Copy {
    // MARK: - Shared

    /// Mac: src/renderer/overview/ProjectLines.tsx ⟦{' · '}⟧
    static let separator = " · "

    /// Mac: src/renderer/app/AttentionOverlay.tsx ⟦({rows.length})⟧
    static let countClose = ")"

    /// Mac: src/renderer/session-manager/copy.ts ⟦DASH = '—'⟧
    static let dash = "—"

    /// Mac: src/renderer/session-manager/copy.ts ⟦PENDING = '…'⟧
    static let pending = "…"

    /// Mac: src/renderer/settings/PhoneSection.tsx ⟦BTN_TRY_AGAIN = 'Try again'⟧
    static let tryAgain = "Try again"

    // MARK: - The tabs (Phase 316.6: NeedsInput.html, Main.html, Settings.html)

    /// Mac: src/renderer/session-manager/copy.ts ⟦label: 'Needs input'⟧
    /// The first tab and its title: the session manager's State filter says
    /// these words of exactly this list. Not status-words.ts's `needs input`,
    /// because a word here is the Mac's literal and nothing is re-cased.
    static let needsInput = "Needs input"

    /// Mac: src/main/settings/window.ts ⟦title: 'Settings'⟧
    /// The third tab and the Settings screen's title, as the Mac titles its
    /// own Settings window.
    static let settings = "Settings"

    // MARK: - The list (docs/design/phone/Main.html, the Sessions tab)

    /// Mac: src/renderer/session-manager/copy.ts ⟦SHEET_TITLE = 'Sessions'⟧
    static let sessions = "Sessions"

    /// Mac: src/renderer/app/AttentionOverlay.tsx ⟦Needs your input (⟧
    static let needsYourInputLead = "Needs your input ("

    /// Phone: the list's second header, for every session that is not waiting
    /// (his ruling of 2026-09-22, "Yes it should be able to open anything").
    /// The Mac's ⌘J draws only the blocked section, so no Mac surface has it.
    static let everythingElseLead = "Everything else ("

    /// Phone: said under the second section when the door left rows out
    /// (`othersOmitted`, capped at `POCKET_OTHERS_MAX`). No Mac list is capped.
    static let othersOmittedTail = " more not shown."

    /// Mac: src/shared/overview-copy.ts ⟦return `read ${clock}`⟧
    static let readLead = "read "

    // MARK: - Show, group, sort and filter (Phase 316.7: Main.html, SessionsMenu.html)
    //
    // Show is the session manager's lifecycle segment, word for word. Its third
    // word, `Ended`, is `ended` below (End these' outcome word, the same word in
    // the same module), because a word is declared once. The sort words and
    // Group by are the phone's own: no Mac surface offers that choice.

    /// Mac: src/renderer/session-manager/copy.ts ⟦label: 'All'⟧
    static let showAll = "All"

    /// Mac: src/renderer/session-manager/copy.ts ⟦label: 'Active'⟧
    static let showActive = "Active"

    /// Phone: the menu's grouping choice. No Mac surface offers a choice of
    /// grouping; the sheet always groups by project.
    static let groupBy = "Group by"

    /// Mac: src/renderer/session-manager/copy.ts ⟦project: 'Project'⟧
    static let groupProject = "Project"

    /// Mac: src/renderer/settings/fold-copy.ts ⟦FOLD_NONE_OPTION = 'None'⟧
    static let groupNone = "None"

    /// Phone: the menu's order choice. The sheet sorts by pressing a column
    /// heading, which a phone does not have.
    static let sortBy = "Sort by"

    /// Phone: the order today's list already has, waiting first, then output,
    /// then creation; no Mac column is that clock.
    static let sortRecent = "Recent activity"

    /// Phone: the sheet's column for it is headed `Session`, which as a sort
    /// reads as nothing.
    static let sortName = "Name"

    /// Phone: the sheet's Created column ascending, said as a direction
    /// because a menu has no arrow.
    static let sortOldest = "Oldest first"

    /// Mac: src/renderer/diagnostics/copy.ts ⟦COL_AGENT = 'Agent'⟧
    static let agent = "Agent"

    /// Mac: src/renderer/context/ContextHeader.tsx ⟦All agents`⟧
    static let allAgents = "All agents"

    /// Mac: src/renderer/machines/machine-choice.ts ⟦MACHINE_FIELD_LABEL = 'Machine'⟧
    static let machine = "Machine"

    /// Phone: the machine filter's no-filter value. No Mac surface filters
    /// sessions by machine.
    static let allMachines = "All machines"

    /// Mac: src/renderer/session-manager/copy.ts ⟦CLEAR_FILTERS = 'Clear filters'⟧
    static let clearFilters = "Clear filters"

    /// Mac: src/renderer/session-manager/copy.ts ⟦NO_MATCH_HEADING = 'No matching sessions'⟧
    static let noMatchingSessions = "No matching sessions"

    /// Mac: src/renderer/session-manager/copy.ts ⟦heading: 'No sessions to manage'⟧
    static let noSessions = "No sessions to manage"

    /// Phone: the menu button's spoken name; the button draws no words.
    static let sessionsOptions = "Group, sort and filter"

    // MARK: - One session (Session.html, Choice.html)

    /// Mac: src/shared/overview-copy.ts ⟦YOU_ASKED_LEAD = 'you asked '⟧
    static let youAskedLead = "you asked "

    /// Mac: src/renderer/overview/ProjectLines.tsx ⟦{'“'}⟧
    static let openQuote = "“"

    /// Mac: src/renderer/overview/ProjectLines.tsx ⟦{'”. '}⟧
    static let closeQuote = "”"

    /// Mac: src/renderer/session-manager/copy.ts ⟦messages: 'Messages'⟧
    static let messages = "Messages"

    /// Mac: src/renderer/session-manager/copy.ts ⟦lastMessage: 'Last message'⟧
    static let lastMessage = "Last message"

    /// Mac: src/renderer/session-manager/copy.ts ⟦ you · ${String(replies)}⟧
    static let youCountTail = " you"

    /// Mac: src/renderer/session-manager/copy.ts ⟦ agent`⟧
    static let agentCountTail = " agent"

    /// Mac: src/renderer/session-manager/copy.ts ⟦toLocaleString()}+`⟧
    static let atLeastMark = "+"

    /// Mac: src/renderer/session-manager/copy.ts ⟦SHELL_WORD = 'Shell'⟧
    static let shellWord = "Shell"

    /// Mac: src/renderer/session-manager/copy.ts ⟦UNAVAILABLE_WORD = 'Unavailable'⟧
    static let unavailableWord = "Unavailable"

    /// Mac: src/renderer/session-manager/copy.ts ⟦NOT_RECORDED_WORD = 'Not recorded'⟧
    static let notRecordedWord = "Not recorded"

    /// Mac: src/renderer/session-manager/copy.ts ⟦NOT_APPLICABLE_WORD = 'Not applicable'⟧
    static let notApplicableWord = "Not applicable"

    /// Mac: src/renderer/session-manager/copy.ts ⟦NO_MESSAGES_WORD = 'No messages yet'⟧
    static let noMessagesYetWord = "No messages yet"

    /// Mac: src/renderer/session-manager/copy.ts ⟦PARTIAL_WORD = 'Partial history'⟧
    static let partialHistoryWord = "Partial history"

    /// Mac: src/renderer/session-manager/copy.ts ⟦NO_REPLIES_WORD = 'Replies not recorded'⟧
    static let repliesNotRecordedWord = "Replies not recorded"

    /// Mac: src/renderer/session-manager/copy.ts ⟦YOUR_PROMPT_WORD = 'Your prompt'⟧
    static let yourPromptWord = "Your prompt"

    /// Mac: src/renderer/session-manager/copy.ts ⟦AGENT_REPLY_WORD = 'Agent reply'⟧
    static let agentReplyWord = "Agent reply"

    /// Mac: src/renderer/session-manager/copy.ts ⟦SESSION_UPDATED_WORD = 'Session updated'⟧
    static let sessionUpdatedWord = "Session updated"

    /// Mac: src/renderer/choice.ts ⟦CHOICE_NOT_PRESSABLE = 'Answer this in the session.'⟧
    static let answerInTheSession = "Answer this in the session."

    // MARK: - Catch Me Up (Phase 337.1: Conversation.html, build/p3371/SPEC.md D20, D21)

    /// Mac: src/main/menu.ts ⟦item('Catch Me Up', 'show-overview'⟧
    /// The page that reads the session's conversation and where it stands now
    /// (his ruling, "Yes, rename it"): the Mac's own View menu word for the
    /// record it reads. The Terminal's ⋯ draws it as its first item (Phase
    /// 337.3), and the page draws it under the session's name.
    static let catchMeUp = "Catch Me Up"

    // MARK: - The conversation (the desktop's turn block, drawn in the Session style)

    /// Mac: src/shared/overview-copy.ts ⟦YOU_LABEL = 'you'⟧
    static let youLabel = "you"

    /// Mac: src/shared/overview-copy.ts ⟦AGENT_LABEL = 'the agent'⟧
    static let agentLabel = "the agent"

    /// Mac: src/shared/overview-copy.ts ⟦REST_NOT_SHOWN = 'The rest of this message is not shown.'⟧
    static let restNotShown = "The rest of this message is not shown."

    /// Mac: src/shared/overview-copy.ts ⟦return `the session stopped: ${notice}`⟧
    static let sessionStoppedLead = "the session stopped: "

    /// Mac: src/shared/overview-copy.ts ⟦NO_CLOCK_NOTE = 'no clock on these turns'⟧
    static let noClockNote = "no clock on these turns"

    /// Phone: a page of older turns the phone refused (indexes that go
    /// backwards or overlap, or `more` on a page that added nothing).
    static let earlierTurnsUnreadable = "Tortie could not read the earlier turns."

    // MARK: - Pairing (Pairing.html at rest, PairingScan.html after Scan code)

    /// Phone: the pairing screen's title, owed to Phase 313 and now the phone's.
    static let pairTitle = "Pair with your Mac"

    // The three steps (Phase 333.1, build/p3331/SPEC.md D20, D25), each drawn
    // beside its place in the list, which is its position and never a word.

    /// Phone: the first step: Tortie for Mac is where the code comes from. No
    /// Mac surface sends a person to itself.
    static let setupGetMac = "Get Tortie for Mac"

    /// Phone: where the Mac app is, in words; the row opens it (research 140
    /// §8 row 3).
    static let freeAtSite = "Free at tortie.sh"

    /// Phone: the Mac app is arm64 only (electron-builder.yml:1), so an Intel
    /// Mac can never pair (research 140 §5 row 9).
    static let appleSilicon = "Apple silicon"

    /// Phone: the first Mac release with Settings then Phone; it moves with
    /// the tag (research 140 §10).
    static let macVersion = "0.111 or later"

    /// Phone: the second step.
    /// Names: src/main/settings/window.ts ⟦title: 'Settings'⟧
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦PHONE_TITLE = 'Phone'⟧
    static let setupOpenPhone = "Open Settings then Phone"

    /// Phone: the third step.
    static let setupScan = "Scan the code"

    /// Phone: the press that opens the camera, and only then asks for it.
    static let scanCode = "Scan code"

    /// Phone: under the camera, once Scan code opened it.
    static let pairStepScan = "Point this at the QR code in Tortie on your Mac."

    /// Phone: the label over the fingerprint. The Mac's side of the same match
    /// is `MATCH_LABEL`, "Match this on your iPhone".
    static let pairMatchLabel = "Check this matches your Mac"

    /// Phone: the promise that a person on the Mac allows every pairing.
    static let pairMatchNote = "Your Mac will ask you to allow this iPhone. Nothing is paired until you do."

    /// Phone: the phone needs nothing beside Tortie (Phase 330); replaces
    /// "There is nothing else to install.", which read as the Mac too. No
    /// Mac surface says it, because the Mac has its own Tailscale.
    static let pairNothingElse = "Nothing else to install on this phone."

    /// Phone: the privacy page on tortie.sh (research 136 §7, 5.1.1(i)). No
    /// Mac surface links it.
    static let privacy = "Privacy"

    /// Phone: the support page on tortie.sh (research 136 §7, 1.5). No Mac
    /// surface links it.
    static let support = "Support"

    /// Mac: src/renderer/settings/PhoneSection.tsx ⟦CODE_EXPIRED = 'The code expired. Nothing was paired.'⟧
    static let codeExpired = "The code expired. Nothing was paired."

    /// Phone: the door answered `refused` to this iPhone's presentation.
    static let pairRefused = "Your Mac did not allow this iPhone. Nothing was paired."

    /// Phone: `/pair` answered something that is not `pending`, `allowed` or
    /// `refused` (the hostile door's arm), OR pairing's first signed read came
    /// back in a shape this build cannot read: too large, not JSON, missing
    /// fields, or a status the door never sends. Either way nothing is kept,
    /// and the list's own words for those answers (`answerTooLarge`,
    /// `answerUnreadable`) are for a phone that is already paired.
    static let pairAnswerUnknown = "Your Mac answered in a way Tortie does not know. Nothing was paired."

    /// Phone: `allowed` is not success. Pairing is done only when the first
    /// SIGNED read comes back over the phone's new identity, and this is the
    /// line when the door refuses it.
    static let pairFirstReadRefused = "Your Mac refused this iPhone’s first read, so it is not paired."

    /// Phone: what was read is not a QR v:3 pairing payload. The TestFlight
    /// build of 316.4 says this to a v:3 code too.
    static let pairNotACode = "That is not a Tortie pairing code."

    /// Phone: a code whose version is above this app's (D24).
    static let pairNewerMac = "This code is from a newer Tortie for Mac. Update Tortie on this iPhone."

    /// Phone: a code whose version is below this app's (D24).
    static let pairOlderMac = "This code is from an older Tortie for Mac. Update Tortie on your Mac."

    /// Phone: the camera is off for Tortie, so the code cannot be read.
    static let cameraOff = "Allow the camera for Tortie in your iPhone’s Settings to scan the code."

    /// Phone: no pairing, the Mac removed this one, a pairing kept by an
    /// earlier build, or the person left the pairing screen.
    static let notPaired = "This iPhone is not paired with a Mac."

    /// Phone: presenting, the Mac has not answered yet (`PairingStep.presenting`).
    static let pairReaching = "Reaching your Mac."

    /// Phone: the Mac's public name does not resolve yet and the phone tries
    /// again inside the window (`PairingStep.findingName`). His measurement on
    /// 2026-09-29: the name reached public DNS about 8 minutes after Tailscale
    /// first published it.
    static let pairNameNotYet = "Your Mac’s name is not on the internet yet. The first time, this can take several minutes."

    /// Phone: the Mac has this iPhone and is asking him (`PairingStep.waitingForMac`).
    static let pairWaitingForAllow = "Waiting for you to allow this iPhone on your Mac."

    /// Phone: allowed; the first signed read is being made (`PairingStep.confirming`).
    static let pairConfirming = "Checking with your Mac."

    /// Phone: the window shut while the Mac's name still did not resolve. The
    /// Mac's button is named, because a new code is the way on.
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦BTN_PAIR = 'Pair'⟧
    static let pairNameNotFound = "Your Mac’s name did not reach the internet before the code shut. Press Pair on your Mac again in a few minutes."

    /// Phone: the press that goes back to pairing.
    static let pairAgain = "Pair again"

    // MARK: - Alerts (Phase 316.5)

    /// Mac: src/renderer/app/reach-copy.ts ⟦NO_SUCH_SESSION = 'Tortie no longer has a record of that session.'⟧
    static let noSuchSession = "Tortie no longer has a record of that session."

    /// Phone: this iPhone's alert address is not the one the Mac holds, and the
    /// Mac learns it only inside a pairing (build/p314/SPEC.md section 1.1 row 3:
    /// no route carries it). No Mac surface draws the phone's address. Drawn
    /// only for a Mac that said it could send (research 136 section 9).
    static let pairAgainForAlerts = "Pair again to get alerts."

    // MARK: - Settings (Phase 316.6: Settings.html, Unpair.html)

    /// Mac: src/renderer/machines/machine-choice.ts ⟦THIS_MAC = 'This Mac'⟧
    /// The machine filter's word for the Mac itself (Phase 316.7), which is
    /// what the Mac's own machine choice calls it, and the Settings card for
    /// the Mac on screen (Phase 316.6; one of several since Phase 345), the
    /// same Mac.
    static let thisMac = "This Mac"

    /// Phone: the label of Settings' row whose right side is the day this
    /// iPhone paired (a labelled row since Phase 348, D12, as Version is).
    /// No Mac surface says when a phone paired.
    static let paired = "Paired"

    /// Mac: src/renderer/settings/PhoneSection.tsx ⟦ALERTS_GROUP = 'Alerts'⟧
    static let alerts = "Alerts"

    /// Phone: the iOS setting the row opens, by iOS's own name for it.
    static let notifications = "Notifications"

    /// Phone: iOS allows Tortie's alerts. Never "On": the phone cannot see
    /// the Mac's switch, so it says only what iOS allows.
    static let notificationsAllowed = "Allowed"

    /// Phone: iOS does not allow Tortie's alerts.
    static let notificationsOff = "Off"

    /// Phone: iOS has not asked about Tortie's alerts yet.
    static let notificationsNotAsked = "Not asked"

    /// Phone: the press that forgets the pairing on this iPhone.
    static let unpairThisIPhone = "Unpair this iPhone"

    /// Phone: the question Unpair asks before it forgets anything.
    static let unpairQuestion = "Unpair this iPhone?"

    /// Phone: what Unpair does and does not do, until a signed verb tells the
    /// Mac (Phase 317's fix round took that verb out and queued it on its
    /// own). The Mac's own button and where it is are named.
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦BTN_REMOVE = 'Remove'⟧
    /// Names: src/main/settings/window.ts ⟦title: 'Settings'⟧
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦PHONE_TITLE = 'Phone'⟧
    static let unpairNote = "It forgets this Mac and its keys. Your Mac lists this iPhone until you press Remove in Settings then Phone."

    /// Phone: the question's destructive press.
    static let unpair = "Unpair"

    /// Mac: src/renderer/settings/PhoneSection.tsx ⟦BTN_CANCEL = 'Cancel'⟧
    static let cancel = "Cancel"

    /// Phone: the pairing record would not go, and the record goes FIRST, so
    /// nothing else was touched (Door/Keys.swift `PairingStore.forget`).
    static let unpairFailed = "This iPhone could not forget your Mac. Nothing was changed."

    /// Phone: the heading over the app's own facts: its version, and the three
    /// pages of Tortie's own site (Phase 333.1).
    static let about = "About"

    /// Phone: the row that says the app's version.
    static let version = "Version"

    /// Phone: About's row for the Mac app's page.
    static let macOnSite = "Tortie for Mac"

    /// Phone: the address that row opens, as words.
    static let siteName = "tortie.sh"

    /// Phone: between the version and its build, `1.0.0 (4)`, as Xcode and
    /// TestFlight write it; `countClose` closes it.
    static let buildOpen = " ("

    // MARK: - End (Phase 317: End.html, EndThese.html, build/p317/SPEC.md section 5.8.7)
    //
    // The confirmation itself is NOT here: the door sends the Mac's own
    // `endSessionConfirm` for the session, word for word. Every batch and
    // outcome word below is a piece of the Mac sheet's own composer in
    // src/renderer/session-manager/copy.ts, and the composers at the foot of
    // this file put the pieces together the Mac's way;
    // ios/TortieTests/Fixtures/batch-words.json holds what both sides compose.

    /// Mac: src/renderer/session-manager/copy.ts ⟦END_SESSION = 'End session…'⟧
    static let endSessionMenu = "End session…"

    /// Phone: the Sessions tab's press that starts End these, drawn only when
    /// the Mac offers End on at least one row. The Mac sheet selects with a
    /// checkbox on every row and has no such press.
    static let select = "Select"

    /// Mac: src/renderer/session-manager/copy.ts ⟦END_SELECTED = 'End selected sessions…'⟧
    static let endSelected = "End selected sessions…"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `${String(n)} selected`;⟧
    static let selectedTail = " selected"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `End ${String(n)} running ${sessionWord(n)}?`;⟧
    static let batchEndLead = "End "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `End ${String(n)} running ${sessionWord(n)}?`;⟧
    static let batchRunningMid = " running "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `End ${String(n)} running ${sessionWord(n)}?`;⟧
    static let questionMark = "?"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `End ${String(n)} ${sessionWord(n)}`;⟧
    static let space = " "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return n === 1 ? 'session' : 'sessions';⟧
    static let sessionSingular = "session"

    /// Mac: src/renderer/session-manager/copy.ts ⟦'sessions';⟧
    static let sessionPlural = "sessions"

    /// Mac: src/renderer/session-manager/copy.ts ⟦'This stops what is running in them, including sessions in closed projects. What each printed is saved first, and they stay in Managed as Ended.'⟧
    static let batchBodyLocal = "This stops what is running in them, including sessions in closed projects. What each printed is saved first, and they stay in Managed as Ended."

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `${local} For a session on another machine, bringing it back always returns the folder, and it returns the conversation only when Tortie recorded one for this agent.`;⟧
    static let batchBodyRemoteTail = " For a session on another machine, bringing it back always returns the folder, and it returns the conversation only when Tortie recorded one for this agent."

    /// Mac: src/renderer/session-manager/copy.ts ⟦'1 selected session stays unchanged:'⟧
    static let skippedOneHead = "1 selected session stays unchanged:"

    /// Mac: src/renderer/session-manager/copy.ts ⟦`${String(total)} selected sessions stay unchanged:`⟧
    static let skippedManyTail = " selected sessions stay unchanged:"

    /// Mac: src/renderer/session-manager/copy.ts ⟦parts.push(`${String(counts.ended)} already ended`);⟧
    static let alreadyEndedTail = " already ended"

    /// Mac: src/renderer/session-manager/copy.ts ⟦parts.push(`${String(counts.unreachable)} unreachable`);⟧
    static let unreachableTail = " unreachable"

    /// Mac: src/renderer/session-manager/copy.ts ⟦parts.push(`${String(gone)} no longer here`);⟧
    static let noLongerHereTail = " no longer here"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `${head} ${parts.join(', ')}`;⟧
    static let listSeparator = ", "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `Ending ${String(n)} ${sessionWord(n)}…`;⟧
    static let runningLead = "Ending "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `${String(ended)} of ${String(n)} ${sessionWord(n)} ended`;⟧
    static let doneMid = " of "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `${String(ended)} of ${String(n)} ${sessionWord(n)} ended`;⟧
    static let doneTail = " ended"

    /// Mac: src/renderer/session-manager/copy.ts ⟦BATCH_STOP = 'Stop'⟧
    static let stop = "Stop"

    /// Mac: src/renderer/session-manager/copy.ts ⟦BATCH_DONE = 'Done'⟧
    static let done = "Done"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return 'Ending…';⟧
    static let ending = "Ending…"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return 'Ended';⟧
    /// Also the Show control's third word (Phase 316.7), the lifecycle
    /// segment's `label: 'Ended'` in the same module.
    static let ended = "Ended"

    /// Mac: src/renderer/session-manager/copy.ts ⟦? 'Already ended'⟧
    static let alreadyEnded = "Already ended"

    /// Mac: src/renderer/session-manager/copy.ts ⟦? 'Unreachable'⟧
    static let unreachable = "Unreachable"

    /// Mac: src/renderer/session-manager/copy.ts ⟦: 'No longer here';⟧
    static let noLongerHere = "No longer here"

    /// Mac: src/renderer/session-manager/copy.ts ⟦return `Not ended. ${outcome.message}`;⟧
    static let notEndedLead = "Not ended. "

    /// Mac: src/renderer/session-manager/copy.ts ⟦return 'Not run';⟧
    static let notRun = "Not run"

    /// Phone: a target whose write went out and got no answer the phone can
    /// read, so the Mac may have ended it once. The Mac sheet calls its own
    /// verb in-process and always has an answer.
    static let noAnswer = "No answer"

    /// Phone: Face ID, Touch ID or the passcode was cancelled or failed, so
    /// nothing was sent. The Mac asks no owner check.
    static let endNotConfirmed = "Not confirmed. Nothing was changed."

    /// Phone: this iPhone has no passcode, so nothing can confirm its owner
    /// and End is drawn off (research 136 section 14).
    static let endNeedsPasscode = "Set a passcode on this iPhone to end a session from it."

    /// Phone: the door refused the write before acting (a 404), or the app
    /// left before its bytes were handed and it was never sent. Both are true
    /// of each: the Mac did not end it.
    static let endNotTaken = "Your Mac did not end it. Nothing was changed."

    /// Phone: the write went out and no answer came back; drawn only over a
    /// read of the session that came back after it, so "as it reads now" is
    /// true.
    static let endNoAnswer = "Your Mac did not answer. This is the session as it reads now."

    // MARK: - Remove (Phase 348: TerminalMenuRemove.html, build/p348/SPEC.md section 5.2)
    //
    // Once End is done, Remove takes End's place at Catch Me Up's top right
    // and in the Terminal's ⋯, and asks no Face ID (his ruling of 2026-10-18,
    // "No Face ID, just confirm"). The confirmation itself is NOT here: the
    // door sends the Mac's own `removeSessionConfirm` for the session, word
    // for word, and its refusals in the Mac's own sentences. A Remove whose
    // answer did not come draws `endNoAnswer`, which is true of any write.

    /// Mac: src/renderer/app/session-actions.tsx ⟦label: 'Remove',⟧
    static let remove = "Remove"

    /// Phone: the door refused the Remove before acting (a 404), or the app left before its bytes were handed
    static let removeNotTaken = "Your Mac did not remove it. Nothing was changed."

    // MARK: - Reply (Phase 318: Answer.html, Composer.html, build/p318/SPEC.md section 5.7.5)
    //
    // A press and a message ask no Face ID (his ruling, "Only for End"). The
    // options' words are the agent's own and the refusal sentences are the
    // Mac's (`src/shared/reply-copy.ts`), both drawn as the door sends them,
    // so neither is here. These are the message box's own words, which no Mac
    // surface draws: on the Mac a person types into the session itself.

    /// Phone: the message box's press. The Mac has no message box: a person
    /// types into the session's own terminal there.
    static let send = "Send"

    /// Phone: the message box's placeholder and its accessible name. The Mac
    /// has no message box to name.
    static let messagePlaceholder = "Message this session"

    /// Phone: under the message box, what Send does: one paste and Return,
    /// never queued and never split. The Mac types into the session directly.
    static let oneMessage = "Goes to this session as one message."

    /// Phone: under the message box while the message is on its way to the
    /// Mac. The Mac's own typing has no such wait.
    static let sending = "Sending…"

    /// Phone: the Mac answered that the message reached the session (`done`).
    /// The Mac's own typing needs no such word.
    static let replySent = "Sent"

    /// Phone: the door refused a press or a message before acting (a 404), or
    /// the app left before its bytes were handed and it was never sent. Both
    /// are true of each: nothing was sent.
    static let replyNotTaken = "Your Mac did not take it. Nothing was sent."

    // MARK: - The Terminal (Phase 337: Screen.html; Phase 337.1: Session.html, build/p3371/SPEC.md D21 to D23)
    //
    // The session's own terminal, opened at once from a list (his ruling,
    // "lets do B"), typed into with every key and no Face ID (337's rulings 1
    // and 3), and scrolled back through what it printed ("Yes, scroll back on
    // the Screen"). Every row on it is the session's own text, drawn as the
    // door sends it, so none of that is here; the Mac's refusals reach the
    // phone in the door's own sentences. These are the terminal's chrome,
    // which no Mac surface draws: on the Mac a person is in the terminal itself.

    /// Phone: what the app calls a session's own terminal (his word, "named
    /// Terminal in the app"), and the spoken name of its grid. The Mac draws
    /// the terminal itself and never needs to name it.
    static let terminal = "Terminal"

    /// Phone: the spoken name of the arrow that returns a terminal scrolled
    /// back to its live bottom (D27). The Mac's terminal follows its output
    /// when a person scrolls to the bottom and has no such button.
    static let backToLive = "Back to the live terminal"

    /// Mac: src/shared/screen-copy.ts ⟦SCROLLBACK_MOVED = 'Earlier lines changed on your Mac. Go back to the live terminal to read them again.'⟧
    /// Drawn where paging stopped when the phone's own check refuses a page
    /// (its overlap, its depth, its width or its pane), in the words the Mac
    /// sends when main refuses one itself.
    static let scrollbackMoved = "Earlier lines changed on your Mac. Go back to the live terminal to read them again."

    /// Phone: End's press, at the top right of a session's page since Phase
    /// 337 (D33), and of Catch Me Up's alone since Phase 337.3, whose Terminal
    /// draws the Mac's menu item `End session…` in its ⋯ instead. The phone's
    /// confirmation is still the Mac's own words; a top bar holds one word.
    static let endTop = "End"

    /// Mac: src/renderer/terminal/terminal-menu.ts ⟦label: 'Copy',⟧
    /// The press that puts a selection of the screen on the iPhone's
    /// clipboard: the Mac's own word for copying from a terminal.
    static let copy = "Copy"

    /// Mac: src/renderer/terminal/terminal-menu.ts ⟦label: 'Paste',⟧
    static let paste = "Paste"

    /// Phone: the poll did not come back, so the terminal drawn is the last
    /// picture the Mac sent (Phase 337.1, D23: the feature is the Terminal).
    /// The Mac never shows an old terminal.
    static let screenNotAnswering = "Your Mac is not answering. This is what the terminal last showed."

    /// Phone: inside a numbered question the phone sends one batch of keys per
    /// picture (337 D29), and a key typed before the next picture is not sent.
    /// The Mac draws every key at once, so it never waits.
    static let screenWaitForRedraw = "Waiting for the terminal to redraw."

    /// Phone: while a selection is held the Terminal keeps the picture it
    /// began on (337 D34). The Mac's terminal selects over the live screen.
    static let screenHeldWhileSelecting = "Showing the terminal as it was when you started selecting."

    /// Phone: the session does not take keys now (it is not running, its
    /// state is unknown, or its machine has no live connection). The Mac's
    /// own terminal says so by not drawing one.
    static let screenCannotType = "Keys cannot reach this session now."

    // A paste of his clipboard (Phase 348, build/p348/SPEC.md D19 to D22,
    // D53): iOS's own Paste beside Copy, Command-V or the three-finger pinch,
    // with no alert and no preview. The phone's own rule refuses these before
    // anything is sent, each in the Mac's words where the Mac has them; the
    // Mac's refusals arrive in its own sentences.

    /// Mac: src/shared/screen-copy.ts ⟦PASTE_EMPTY = 'There is nothing to paste.'⟧
    static let pasteEmpty = "There is nothing to paste."

    /// Mac: src/shared/screen-copy.ts ⟦PASTE_TOO_LONG = 'That is too long to paste. Nothing was pasted.'⟧
    static let pasteTooLong = "That is too long to paste. Nothing was pasted."

    /// Mac: src/shared/screen-copy.ts ⟦PASTE_CHARACTER = 'That holds a character Tortie does not paste. Nothing was pasted.'⟧
    static let pasteCharacter = "That holds a character Tortie does not paste. Nothing was pasted."

    /// Phone: the clipboard holds a Tortie pairing code, whose one-shot secret must reach no session (rule (p)); no Mac surface reads a pairing code from a clipboard
    static let pasteCode = "That looks like a Tortie pairing code, so it was not pasted."

    /// Phone: the door refused the paste before acting (a 404), or the app left before its bytes were handed
    static let pasteNotTaken = "Your Mac did not take it. Nothing was pasted."

    /// Phone: the key bar's Escape. The Mac has a keyboard.
    static let keyEsc = "esc"

    /// Phone: the key bar's Tab.
    static let keyTab = "tab"

    /// Phone: the key bar's Shift-Tab, as the key's own cap draws it.
    static let keyBackTab = "⇧tab"

    /// Phone: the key bar's one-shot Control: the next letter becomes that
    /// control key.
    static let keyCtrl = "ctrl"

    /// Phone: the key bar's Return.
    static let keyReturn = "return"

    /// Phone: the spoken name of the key bar's Escape.
    static let keyEscapeLabel = "Escape"

    /// Phone: the spoken name of the key bar's Tab.
    static let keyTabLabel = "Tab"

    /// Phone: the spoken name of the key bar's Shift-Tab.
    static let keyBackTabLabel = "Shift Tab"

    /// Phone: the spoken name of the key bar's left arrow, drawn as a symbol.
    static let keyLeftLabel = "Left"

    /// Phone: the spoken name of the key bar's up arrow, drawn as a symbol.
    static let keyUpLabel = "Up"

    /// Phone: the spoken name of the key bar's down arrow, drawn as a symbol.
    static let keyDownLabel = "Down"

    /// Phone: the spoken name of the key bar's right arrow, drawn as a symbol.
    static let keyRightLabel = "Right"

    /// Phone: the spoken name of the key bar's one-shot Control.
    static let keyControlLabel = "Control"

    /// Phone: the spoken name of the key bar's Return.
    static let keyReturnLabel = "Return"

    /// Phone: the spoken name of the key bar's last button, drawn as a
    /// symbol, which puts the keyboard away.
    static let hideKeyboard = "Hide keyboard"

    /// Phone: the spoken name of the Terminal's ⋯ (Phase 337.3, his "an ellipses in the top right"),
    /// iOS's own name for an ellipsis button. The Mac names its machine rows' ⋯ `More for <name>`
    /// (src/renderer/settings/machines-copy.ts moreLabel); the phone's one ⋯ sits beside the session's name.
    static let more = "More"

    // MARK: - The answer, drawn as markdown (Phase 316.6: Conversation.html, Link.html)

    /// Mac: src/renderer/arch/copy.ts ⟦ARCH_INSPECT_OPEN = 'Open'⟧
    /// The press that hands a link's whole address to iOS.
    static let open = "Open"

    /// Phone: an image an answer names, which the phone never loads, when it
    /// has no words of its own.
    static let image = "Image"

    /// Phone: after an ordered item's number, as CommonMark draws it; a `)`
    /// delimiter is drawn with it too.
    static let orderedMarkTail = "."

    /// Phone: under a code block cut at its line cap. No Mac block is cut.
    static let moreLineTail = " more line"

    /// Phone: the same, for more than one line.
    static let moreLinesTail = " more lines"

    // MARK: - Several Macs (Phase 345, build/p345/SPEC.md section 3.7)

    /// Phone: the title of the screen that lists the Macs this iPhone is paired with and switches between them. The Mac lists machines, not Macs, and no Mac surface switches between Macs.
    static let macs = "Macs"

    /// Phone: the Settings row that pairs this iPhone with one more Mac and keeps the ones it has. No Mac surface pairs a second Mac with a phone.
    static let pairAnotherMac = "Pair another Mac"

    /// Phone: the cap on the Macs one iPhone keeps (D12), said when a fifth Mac's code is read. The Mac does not know what else the phone keeps.
    static let macLimit = "This iPhone is paired with four Macs. Unpair one to pair another."

    /// Phone: a Mac this iPhone keeps refused it while another Mac is kept (D18), and the Pair another Mac sheet's not-paired line (D16), where `…with a Mac.` would be false.
    static let notPairedHere = "This iPhone is not paired with this Mac."

    // MARK: - See a sample (Phase 333.3)

    /// Phone: made-up sessions inside the app, before or without a Mac (research 136 §8; research 140 §8 row 4). No Mac surface has a sample.
    static let seeSample = "See a sample"

    /// Phone: said at the top of every page while the sample is open, so nothing in it reads as the person's own Mac.
    static let sample = "Sample"

    /// Phone: back to where See a sample was pressed, Pairing or the paired Mac's lists.
    static let leaveSample = "Leave sample"

    /// Phone: what Return draws on a sample's terminal in place of any answer, because nothing runs on the phone (guideline 2.5.2).
    static let sampleNothingRan = "Nothing ran: this is a sample."

    /// Phone: End's line in the sample on an iPhone with no passcode, where a paired Mac's End is off.
    static let sampleEndUnasked = "No passcode is set, so the sample ends without asking."

    // MARK: - The door, when it does not answer as it should

    /// Phone: no connection, or the connection was cut.
    static let cannotReachMac = "Tortie could not reach your Mac."

    /// Phone: under "could not reach", because a Mac update that adds a route
    /// shuts the door until Allow (research 140 §7.3).
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦BTN_ALLOW = 'Allow'⟧
    /// Names: src/main/settings/window.ts ⟦title: 'Settings'⟧
    /// Names: src/renderer/settings/PhoneSection.tsx ⟦PHONE_TITLE = 'Phone'⟧
    static let reachAllowAgain = "If Tortie on your Mac just updated, press Allow in its Settings then Phone."

    /// Phone: nothing came back inside the client's time limit.
    static let macDidNotAnswer = "Your Mac did not answer in time."

    /// Phone: the Mac's public key is not the one the QR pinned. Nothing was
    /// sent past the handshake.
    static let keyMismatch = "This Mac’s key is not the one this iPhone paired with. Nothing was read."

    /// Phone: the answer passed the client's size cap and was dropped unread.
    static let answerTooLarge = "Your Mac’s answer was too large to read."

    /// Phone: the answer was not JSON, or not the shape this build reads.
    static let answerUnreadable = "Tortie could not read your Mac’s answer."

    // MARK: - New session (Phase 346, build/p346/SPEC.md section 4.15)
    //
    // The sheet's two labels are the words already declared once above,
    // `groupProject` (`Project`) and `agent` (`Agent`), and its close is
    // `cancel`: a word is declared once (CopyTests), so the sheet reuses them.

    /// Mac: src/renderer/app/CreateSessionModal.tsx ⟦<h2 className="modal-title">New session</h2>⟧
    /// The sheet's title, as the Mac titles its own ⌘T sheet; and the "+"'s
    /// spoken name.
    static let newSession = "New session"

    /// Mac: src/renderer/app/CreateSessionModal.tsx ⟦'Create'}⟧
    static let create = "Create"

    /// Mac: src/renderer/app/CreateSessionModal.tsx ⟦{creating ? 'Creating…' : 'Create'}⟧
    static let creating = "Creating…"

    /// Phone: the lead of the one line under the marks naming the chosen
    /// agent's sealed safeguard-off launch defaults, which the Mac applies to
    /// a start from the phone (his answer 6). The ⌘T sheet shows each default
    /// as a switch, which the phone does not draw.
    static let startsWith = "Starts with"

    /// Phone: a start whose answer did not come (D25). It may have started,
    /// and Sessions, read again, says so; Try again sends the same id.
    static let startNoAnswer = "Your Mac did not answer. If it started the session, it is in Sessions."

    /// Phone: the door refused the start before anything was started (a 404,
    /// D25), or the app left before its bytes were handed. Both are true of
    /// each: nothing was started.
    static let startNotTaken = "Your Mac did not take it. Nothing was started."

    /// Phone: See a sample's Create (D28, his answer 11). Nothing leaves the
    /// phone, so nothing ran.
    static let startSample = "This is a sample, so nothing ran."

    /// Phone: the Mac offered no project, because none is open in Tortie
    /// there. The ⌘T sheet is reached from an open project, so no Mac surface
    /// says it.
    static let startNoProject = "Open a project in Tortie on your Mac first."

    /// Phone: the chosen project's place lists no installed agent (his answer
    /// 6: only the installed ones are drawn).
    static let startNoAgent = "No agent is installed there."

    /// Phone: Tortie has not yet read which agents are installed where the
    /// chosen project lives (D8: the offer starts nothing to find out).
    static let startNotRead = "Your Mac has not looked for agents there yet."

    /// Phone: a project on a machine Tortie is not connected to, listed dimmed
    /// in the sheet's Project menu (D22). It cannot be chosen.
    static let startNotConnected = "Not connected"

    // MARK: - Rename (Phase 349: Rename.html, RowMenu.html, build/p349/SPEC.md section 5.2)
    //
    // Rename is the Terminal's ⋯'s second item and the one item of a session
    // row's long-press menu, and New session's Name row sends one rename after
    // the start. A rename asks no Face ID (his ruling, "Only for End"; "No Face
    // ID, just confirm"). Its refusals are the Mac's own sentences: the three
    // name sentences below are the Mac's name rule's, word for word, and every
    // other refusal arrives in the door's answer. The sheet's other words are
    // declared once above and reused: `sortName` (`Name`, New session's label),
    // `cancel`, `endNoAnswer`, `startSample`, `creating` and `answerUnreadable`.

    /// Mac: src/renderer/app/session-actions.tsx ⟦label: 'Rename',⟧
    static let rename = "Rename"

    /// Mac: src/renderer/session-manager/copy.ts ⟦SAVE_NAME = 'Save name'⟧
    static let saveName = "Save name"

    /// Mac: src/shared/session-names.ts ⟦SESSION_NAME_EMPTY = 'Session name cannot be empty.'⟧
    static let nameEmpty = "Session name cannot be empty."

    /// Mac: src/shared/session-names.ts ⟦SESSION_NAME_TOO_LONG = 'That name is too long.'⟧
    static let nameTooLong = "That name is too long."

    /// Mac: src/shared/session-names.ts ⟦SESSION_NAME_CHARACTER = 'That name holds a character Tortie does not use.'⟧
    static let nameCharacter = "That name holds a character Tortie does not use."

    /// Phone: the door refused the rename before acting (a 404), or the app left before its bytes were handed
    static let renameNotTaken = "Your Mac did not rename it. Nothing was changed."

    // Another Mac's session, in a project this Mac joined (Phase 381,
    // build/p381/SPEC.md D24): the chip after that Mac's badge, and the
    // Terminal's one line where its owner allowed reading alone.

    /// Mac: src/renderer/sharing/sharing-copy.ts ⟦read: 'read',⟧
    static let sharedRead = "read"

    /// Mac: src/renderer/sharing/sharing-copy.ts ⟦'read and write'⟧
    static let sharedReadWrite = "read and write"

    /// Mac: src/renderer/sharing/sharing-copy.ts ⟦export const stripReadOnly = (from: string): string => `Read only. ${from} has not let this Mac write.`;⟧
    static let sharedReadOnlyLead = "Read only. "

    /// Mac: src/renderer/sharing/sharing-copy.ts ⟦export const stripReadOnly = (from: string): string => `Read only. ${from} has not let this Mac write.`;⟧
    static let sharedReadOnlyTail = " has not let this Mac write."

    // MARK: - Composed lines. No literal below this point.

    /// `Needs your input (3)`, as ⌘J draws it.
    static func needsYourInput(_ count: Int) -> String {
        needsYourInputLead + String(count) + countClose
    }

    /// `Everything else (9)`.
    static func everythingElse(_ count: Int) -> String {
        everythingElseLead + String(count) + countClose
    }

    /// `12 more not shown.`
    static func othersOmitted(_ count: Int) -> String {
        String(count) + othersOmittedTail
    }

    /// `read 4:32 PM`. The clock is the device's own formatter's.
    static func readAt(_ clock: String) -> String {
        readLead + clock
    }

    /// `you asked “make the session cookie httpOnly and…”`. The ask is the
    /// person's own words: draw the result with `Text(verbatim:)`.
    static func youAsked(_ ask: String) -> String {
        youAskedLead + openQuote + ask + closeQuote
    }

    /// `20 you · 21 agent`, the Messages cell's small line.
    static func messageCounts(you: Int, agent: Int) -> String {
        String(you) + youCountTail + separator + String(agent) + agentCountTail
    }

    /// `the session stopped: <the CLI's own notice>`.
    static func sessionStopped(_ notice: String) -> String {
        sessionStoppedLead + notice
    }

    /// Two facts on one line, the way the Mac joins them.
    static func joined(_ parts: [String]) -> String {
        parts.joined(separator: separator)
    }

    /// `1.0.0 (4)`: the app's version and its build, from its own bundle.
    static func versionLine(_ marketing: String, _ build: String) -> String {
        marketing + buildOpen + build + countClose
    }

    /// `40 more lines`, or `1 more line`.
    static func moreLines(_ count: Int) -> String {
        String(count) + (count == 1 ? moreLineTail : moreLinesTail)
    }

    /// `12.`, an ordered item's mark: the number as the agent wrote it.
    static func orderedMark(_ number: String) -> String {
        number + orderedMarkTail
    }

    /// A line or a cell cut short, ending in the Mac's own mark for it.
    static func cutShort(_ text: String) -> String {
        text + pending
    }

    // End these (Phase 317): each the Mac's composer of the same name, put
    // together from its pieces above (batch-words.json holds both sides').

    /// `session`, or `sessions` for any count but one.
    static func sessionWord(_ count: Int) -> String {
        count == 1 ? sessionSingular : sessionPlural
    }

    /// `3 selected`.
    static func selectedCount(_ count: Int) -> String {
        String(count) + selectedTail
    }

    /// `End 2 running sessions?`, the batch confirmation's title.
    static func batchHeading(_ count: Int) -> String {
        batchEndLead + String(count) + batchRunningMid + sessionWord(count) + questionMark
    }

    /// `End 2 sessions`, the batch confirmation's press.
    static func batchConfirmLabel(_ count: Int) -> String {
        batchEndLead + String(count) + space + sessionWord(count)
    }

    /// The batch confirmation's body, drawn FIRST in its message: the local
    /// sentence, and the remote tail when any target is on another machine.
    static func batchBody(_ anyRemote: Bool) -> String {
        anyRemote ? batchBodyLocal + batchBodyRemoteTail : batchBodyLocal
    }

    /// `1 selected session stays unchanged: 1 already ended`: the selected
    /// rows the confirmation will not end, counted with their reasons in the
    /// Mac's order and never listed. Nil when none was skipped.
    static func batchSkippedLine(_ skipped: [BatchSkip]) -> String? {
        guard !skipped.isEmpty else { return nil }
        let ended = skipped.filter { $0 == .ended }.count
        let unreachable = skipped.filter { $0 == .unreachable }.count
        let gone = skipped.filter { $0 == .gone }.count
        var parts: [String] = []
        if ended > 0 { parts.append(String(ended) + alreadyEndedTail) }
        if unreachable > 0 { parts.append(String(unreachable) + unreachableTail) }
        if gone > 0 { parts.append(String(gone) + noLongerHereTail) }
        let head = skipped.count == 1 ? skippedOneHead : String(skipped.count) + skippedManyTail
        return head + space + parts.joined(separator: listSeparator)
    }

    /// `Ending 2 sessions…`.
    static func batchRunningHeading(_ count: Int) -> String {
        runningLead + String(count) + space + sessionWord(count) + pending
    }

    /// `2 of 2 sessions ended`.
    static func batchDoneHeading(_ endedCount: Int, _ count: Int) -> String {
        String(endedCount) + doneMid + String(count) + space + sessionWord(count) + doneTail
    }

    /// `Starts with Skip permissions`: the chosen agent's sealed
    /// safeguard-off launch defaults, as the Mac labels them (Phase 346, D22).
    static func startsWithLabels(_ labels: String) -> String {
        startsWith + space + labels
    }

    /// `Not ended. <the reason, in its owner's words>`.
    static func notEnded(_ reason: String) -> String {
        notEndedLead + reason
    }

    /// `Read only. <From> has not let this Mac write.`: the Terminal's line on
    /// another Mac's session its owner allowed reading alone (Phase 381, D24),
    /// the Mac's `stripReadOnly`. `from` is that Mac's name, as its badge says.
    static func sharedReadOnly(_ from: String) -> String {
        sharedReadOnlyLead + from + sharedReadOnlyTail
    }
}
