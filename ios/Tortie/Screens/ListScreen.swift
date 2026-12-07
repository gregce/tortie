// The list: every session, the ones waiting on him first (Phase 316.2).
//
// docs/design/phone/Main.html, frame for frame, less two things the SPEC
// takes out: the Settings gear and the per-agent glyph (S2's row is "its dot,
// name, the machine badge only when the session is elsewhere, `ageText`, and a
// second line"). `Select` is Phase 317's End these, on the Sessions tab only:
// ONE line below attaches it (`.endBatch`, Screens/EndBatch.swift), and the
// bar and the rows carry its hooks, which draw nothing where it is not
// attached.
//
// TWO TABS, ONE READ (Phase 316.6, build/p3166/SPEC.md section 5.2). The
// Sessions tab is the screen above, unchanged: both sections, every identifier
// it had. The Needs input tab (docs/design/phone/NeedsInput.html) is its first
// section alone, under a title of its own and a hairline, with no section
// header (the title and the tab's badge say it), or main's empty line when
// nothing waits. One `ListModel` feeds both, so the badge, the Needs input tab
// and the Sessions tab's first section are always one answer; and every
// identifier the Needs input tab draws carries `needs-`, so the two tabs never
// share one.
//
// "Needs your input (n)" then "Everything else (n)", his ruling of 2026-09-22:
// "Yes it should be able to open anything." Both lists are drawn in the order
// the door answered them. THE PHONE DOES NO ARITHMETIC ON STATUS, AGE OR ORDER
// (build/p316/SPEC.md section 4.0): which sessions wait, in what order, how old
// each is and what its status is called all arrive composed from main, and
// this file only lays them out.
//
// It reads on appear, on return to the foreground and on pull. No timer.
//
// SINCE PHASE 316.7 the Sessions tab is Screens/SessionsScreen.swift: every
// session, shown, grouped and sorted as the phone asks, composed in main. This
// screen's `.sessions` kind is that tab's OLDER-MAC FACE, drawn byte for byte
// as it was, Select included, when the paired Mac's door has no sessions read;
// its reads are then the Sessions model's (`reload`), which asks the new read
// first, so the first answer from an updated Mac brings the new tab back.
// End these is attached once, over both faces, by `SessionsTab`, which is why
// `ListModel` is still an `EndBatchList` and this file's own `.endBatch` line
// is handed nil there.
//
// Two lines of the phone's own may sit under the title (Phase 316.5):
// `Pair again to get alerts.` when this phone's alert address is not the one
// its Mac holds and that Mac said it could send, and the Mac's own sentence
// for a session it no longer has, after an alert naming one was tapped. The
// second is said only once the list's own read has answered, so it is never
// said over a phone the Mac no longer knows, and it goes when a row or another
// alert is opened or he leaves the app (not when he comes back: the tap that
// said it is what brings the app back).
//
// SEVERAL MACS (Phase 345, build/p345/SPEC.md D18). Each Mac this phone keeps
// has a list of its own. A list a Mac refuses, while another Mac is kept,
// draws `This iPhone is not paired with this Mac.` with Try again in place of
// its rows (`drawRefused`), and nothing else moves; with one Mac kept a
// refused list goes to Pairing, as it always has.
//
// THE IPHONE'S OWN BAR (Phase 348, build/p348/SPEC.md §4.5, D15, D16). The
// title is the system's large title over the navigation bar, no longer a row
// of the list, so the bar is never hidden here. The older-Mac face's bar holds
// Select alone, at its leading edge; Needs input's holds nothing. The foot is
// `read 4:32 PM` alone (§4.4, D14): main's age note is read and never drawn.
//
// RENAME (Phase 349, build/p349/SPEC.md §4.5 step 2, D1, D20). A row the Mac
// offers Rename on (`RowDrawing.rename`) takes the iPhone's own long-press
// menu, holding Rename alone with the Mac's pencil; a tap still opens the
// session, and while End these takes taps the menu is empty, which draws
// nothing. Its press opens the tab's ONE Rename sheet (`renameRows`), whose
// model is made at the press and reads `/v1/session` first, for the whole
// name (a list clips it at 200) and a fresh offer. It reaches the rows through
// the environment, as End these does, so the line that draws a row, which
// conformance:ios rule k pins, does not move. Nothing asks Face ID.
//
// ANOTHER MAC'S SESSION (Phase 381, build/p381/SPEC.md D24, D25). A session
// of a project the Mac joined arrives marked with the level its owner allowed
// (`shared`), its machine that Mac's name. Its row draws the level's chip
// after the badge wherever it draws the badge, Needs input included, and is
// never one End these selects: no circle is drawn for it and its tap ticks
// nothing. Everything it offers comes from the Mac (no End, no Rename).

import SwiftUI

// MARK: - What the list draws, decided before anything is laid out

/// One row, as drawn. Every string is the door's.
struct RowDrawing: Equatable, Identifiable, Sendable {
    let id: String
    let name: String
    let dot: StatusDot
    let statusTitle: String
    /// Nil on this Mac. A session elsewhere carries its machine's name.
    let machine: String?
    /// Whether the row draws the machine's badge. False under a project's
    /// header, which draws it once for the project (Phase 316.7); the name
    /// stays on the row, because End these' confirmation says the remote tail
    /// for a target on another machine.
    let drawsMachine: Bool
    let age: String
    let line: String
    /// A waiting row's name is drawn at weight 500, as Main.html draws it.
    let waiting: Bool
    /// Whether the Mac offers End on this row (Phase 317): End these selects
    /// over it, and decides nothing the Mac does not decide again.
    let end: PocketEndOffer
    /// Whether the Mac offers Rename on this row (Phase 349, D14): the row's
    /// long-press menu holds Rename only with it. A Mac older than 349, or one
    /// whose Allow for it waits, sends none, which is false. The sheet reads
    /// the session again first, so this decides what is drawn and nothing else.
    let rename: Bool
    /// Another Mac's session in a project this Mac joined, and the level its
    /// owner allowed (Phase 381, D24, D25): the chip after the badge wherever
    /// the row draws the badge, and never a row End these selects. Nil on
    /// this Mac's own.
    let shared: SharedLevel?

    /// A waiting row reads `project · question`, the way Main.html's first
    /// section does; with no question on the row it reads what every other row
    /// reads, `status · project`.
    init(_ row: PocketBlockedRow, waiting: Bool) {
        id = row.sessionId
        name = row.name
        dot = row.dot
        statusTitle = row.statusTitle
        machine = row.machine
        drawsMachine = true
        age = row.ageText
        self.waiting = waiting
        end = row.end
        rename = row.rename
        shared = row.shared
        if waiting, let question = row.question {
            line = Copy.joined([row.project, question])
        } else {
            line = Copy.joined([row.statusTitle, row.project])
        }
    }
}

/// The whole list, as drawn. Built from one answer, so everything on the
/// screen was read together.
struct ListDrawing: Equatable, Sendable {
    /// `Needs your input (n)`, or nil when nothing waits: ⌘J draws the empty
    /// line alone then, and so does the phone.
    let waitingHeader: String?
    let waiting: [RowDrawing]
    /// Main's `emptyLine`, drawn when nothing waits.
    let emptyLine: String?
    /// `Everything else (n)`, or nil when there is nothing else. The count is
    /// every other session, including any the door left out.
    let othersHeader: String?
    let others: [RowDrawing]
    /// `n more not shown.` when the door capped `others`.
    let othersOmitted: String?
    /// `read 4:32 PM`, the moment main composed the answer: the foot's one
    /// line. Main's `ageNote` is decoded strictly and never drawn (Phase 348,
    /// D14).
    let readLine: String

    /// A session that is in both lists, or twice in one, is not an answer the
    /// door can give (`others` is the complement of `rows`, by id), and two
    /// rows with one id cannot both be tapped. So it is refused whole, never
    /// half drawn. So is an omitted count no door could send
    /// (`DoorFailure.malformed`).
    struct Duplicate: Error, Equatable {}

    init(_ answer: PocketBlockedAnswer, clock: (Double) -> String = ReadClock.clock) throws {
        var seen = Set<String>()
        for row in answer.rows + answer.others where !seen.insert(row.sessionId).inserted {
            throw Duplicate()
        }
        waiting = answer.rows.map { RowDrawing($0, waiting: true) }
        others = answer.others.map { RowDrawing($0, waiting: false) }
        waitingHeader = waiting.isEmpty ? nil : Copy.needsYourInput(waiting.count)
        emptyLine = waiting.isEmpty ? answer.emptyLine : nil
        // Every other session, the ones the door left out included, through
        // the one checked sum (Door/Contract.swift `DoorNumber`). An omitted
        // count that is negative, past the door's bound, or that would
        // overflow the sum is an answer this build cannot read, never a trap:
        // `Int.max` here ended the app on the list's refresh.
        guard let otherCount = DoorNumber.sum(others.count, answer.othersOmitted) else {
            throw DoorFailure.malformed
        }
        othersHeader = otherCount == 0 ? nil : Copy.everythingElse(otherCount)
        othersOmitted = answer.othersOmitted > 0 ? Copy.othersOmitted(answer.othersOmitted) : nil
        readLine = Copy.readAt(clock(answer.at))
    }
}

/// The clock in `read 4:32 PM`: the moment the answer was composed, in the
/// phone's own time format. It is a moment, not an age: nothing is subtracted.
enum ReadClock {
    static func clock(_ epochMs: Double) -> String {
        Date(timeIntervalSince1970: epochMs / 1000).formatted(date: .omitted, time: .shortened)
    }
}

// MARK: - The model

/// What the list shows: the spinner, the drawing, or one sentence.
enum ListState: Equatable {
    case loading
    case loaded(ListDrawing)
    case failed(String)
}

@MainActor
@Observable
final class ListModel: EndBatchList {
    private(set) var state: ListState = .loading
    private let door: any DoorReading
    /// Told when the door no longer knows this iPhone, so the app goes back to
    /// pairing with one line (S3: "the phone goes to Pairing with one line").
    private let routing: ReadRouting
    /// Only the newest read may draw. A pull while a read is in flight asks
    /// again, and the older answer is dropped when it lands.
    private var generation = 0
    /// True between the pairing's first read being adopted and the list's
    /// first appearance, which then reads nothing.
    private var adoptedUnseen = false
    /// `Pair again to get alerts.`, or nil (App/TortieApp.swift decides).
    var alertsLine: String?
    /// The sentence drawn at the top of the list, or nil.
    private(set) var notice: String?
    /// A sentence waiting for the list's next read to answer.
    private var noticeAfterRead: String?
    /// `EndBatchList`'s hold. Never read here: since Phase 316.7 End these is
    /// attached over the Sessions model, never over this one, and the line in
    /// `ListScreen` that hands this model nil needs the conformance to compile.
    @ObservationIgnored var batchHeld = false

    /// Every row the Sessions tab drew before Phase 316.7, in drawn order: the
    /// older-Mac face's rows.
    var batchRows: [RowDrawing] {
        guard case .loaded(let drawing) = state else { return [] }
        return [drawing.waiting, drawing.others].flatMap { $0 }
    }

    init(door: any DoorReading, routing: ReadRouting) {
        self.door = door
        self.routing = routing
    }

    /// The answer the pairing's first signed read already fetched, so the list
    /// is not read twice in the first second.
    func adopt(_ answer: PocketBlockedAnswer) {
        generation += 1
        adoptedUnseen = true
        state = Self.drawn(answer)
    }

    /// The list came on screen: read, unless it is showing the answer the
    /// pairing's first read fetched a moment ago.
    func appeared() async {
        if adoptedUnseen {
            adoptedUnseen = false
            return
        }
        await load()
    }

    /// Say `sentence` once the list's next read answers. A read the door
    /// refuses goes to Pairing instead, and the sentence with it.
    func sayAfterRead(_ sentence: String) {
        notice = nil
        noticeAfterRead = sentence
    }

    func clearNotice() {
        notice = nil
        noticeAfterRead = nil
    }

    /// The Mac refused this phone while another Mac is kept (Phase 345, D18):
    /// the one sentence in place of the rows, with Try again, which reads
    /// again. Nothing is forgotten, as with any refusal.
    func drawRefused(_ sentence: String) {
        state = .failed(sentence)
    }

    func load() async {
        generation += 1
        adoptedUnseen = false
        let mine = generation
        do {
            let answer = try await door.blocked()
            guard mine == generation else { return }
            state = Self.drawn(answer)
            if let held = noticeAfterRead {
                notice = held
                noticeAfterRead = nil
            }
        } catch {
            guard mine == generation, !Task.isCancelled, !DoorWords.isCancellation(error) else { return }
            switch DoorWords.consequence(of: error, reading: .list) {
            case .pairAgain, .backToList:
                routing.pairAgain()
            case .draw(let sentence):
                state = .failed(sentence)
            }
        }
    }

    /// One answer as the list draws it, or the one sentence. Pure.
    nonisolated static func drawn(_ answer: PocketBlockedAnswer) -> ListState {
        guard let drawing = try? ListDrawing(answer) else {
            return .failed(Copy.answerUnreadable)
        }
        return .loaded(drawing)
    }
}

// MARK: - The two tabs

/// Which list a tab draws from the one answer.
enum ListKind: Equatable, Sendable {
    /// The first tab: the waiting rows alone (NeedsInput.html).
    case needsInput
    /// The second tab: both sections, as Phase 316.2 drew the list (Main.html).
    case sessions

    /// The screen's title, and the back button's word on a pushed screen.
    var title: String {
        switch self {
        case .needsInput: Copy.needsInput
        case .sessions: Copy.sessions
        }
    }

    /// The identifiers this tab's elements carry.
    var names: ListNames {
        switch self {
        case .needsInput: .needsInput
        case .sessions: .sessions
        }
    }
}

/// The identifiers one list tab draws (Screens/Identifiers.swift): the
/// Sessions tab keeps every one Phase 316.2 gave the list, and the Needs input
/// tab's carry `needs-`. Since Phase 348 neither draws a title row (the bar
/// draws the title) nor the age note. Since Phase 349 a row's long-press
/// Rename is `row-rename-<id>`, and `needs-row-rename-<id>` on Needs input.
struct ListNames: Sendable {
    let screen: String
    let alertsLine: String
    let notice: String
    let loading: String
    let failure: String
    let empty: String
    let read: String
    let row: @Sendable (String) -> String
    let rowDot: @Sendable (String) -> String
    let rowName: @Sendable (String) -> String
    let rowMachine: @Sendable (String) -> String
    let rowAge: @Sendable (String) -> String
    let rowLine: @Sendable (String) -> String
    /// The row's long-press Rename (Phase 349).
    let rowRename: @Sendable (String) -> String

    static let sessions = ListNames(
        screen: ID.listScreen, alertsLine: ID.listAlertsLine, notice: ID.listNotice,
        loading: ID.listLoading, failure: ID.listFailure, empty: ID.listEmpty, read: ID.listRead,
        row: { ID.row($0) }, rowDot: { ID.rowDot($0) }, rowName: { ID.rowName($0) },
        rowMachine: { ID.rowMachine($0) }, rowAge: { ID.rowAge($0) }, rowLine: { ID.rowLine($0) },
        rowRename: { ID.rowRename($0) }
    )

    static let needsInput = ListNames(
        screen: ID.needsInputScreen, alertsLine: ID.needsListAlertsLine, notice: ID.needsListNotice,
        loading: ID.needsListLoading, failure: ID.needsListFailure, empty: ID.needsListEmpty,
        read: ID.needsListRead,
        row: { ID.needsRow($0) }, rowDot: { ID.needsRowDot($0) }, rowName: { ID.needsRowName($0) },
        rowMachine: { ID.needsRowMachine($0) }, rowAge: { ID.needsRowAge($0) }, rowLine: { ID.needsRowLine($0) },
        rowRename: { ID.needsRowRename($0) }
    )
}

// MARK: - The screen

struct ListScreen: View {
    let model: ListModel
    let kind: ListKind
    /// True while this tab is the one on screen and no session is pushed over
    /// its list, so a return to the foreground reads the screen a person is
    /// looking at and nothing else: one return, one read.
    let isTop: Bool
    let foregroundTick: Int
    let open: (RowDrawing) -> Void
    /// End these (Phase 317), for the Sessions tab of a pairing that writes;
    /// nil draws no `Select`.
    var ends: EndBatchSetup?
    /// The read a pull, the appearance, the foreground and Try again ask for
    /// instead of this list's own (Phase 316.7): the Sessions model's, on the
    /// older-Mac face, which asks the Mac's sessions read first. Nil is the
    /// list's own reads.
    var reload: (() async -> Void)? = nil
    /// Rename on this tab's rows (Phase 349), for a pairing that renames; nil
    /// draws no row menu. The older-Mac face is handed none: `SessionsTab`
    /// attaches Rename once, over both of its faces, as it does End these.
    var renames: RenameSetup? = nil

    private var names: ListNames { kind.names }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                if let line = model.alertsLine {
                    Words(line, .secondary, Tokens.textSecondary, lines: nil)
                        .accessibilityIdentifier(names.alertsLine)
                        .padding(.horizontal, Frame.gutter)
                        .padding(.bottom, 8)
                }
                if let notice = model.notice {
                    Words(notice, .secondary, Tokens.textSecondary, lines: nil)
                        .accessibilityIdentifier(names.notice)
                        .padding(.horizontal, Frame.gutter)
                        .padding(.bottom, 8)
                }
                // NeedsInput.html: a hairline under the large title, where
                // Main.html draws its first section's header.
                if kind == .needsInput { Hairline() }
                switch model.state {
                case .loading:
                    LoadingView(id: names.loading)
                case .failed(let sentence):
                    FailureView(sentence: sentence, id: names.failure) {
                        Task { await read() }
                    }
                case .loaded(let drawing):
                    switch kind {
                    case .needsInput: waiting(drawing)
                    case .sessions: sections(drawing)
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .scrollIndicators(.hidden)
        .background(Tokens.bgSidebar.ignoresSafeArea())
        .refreshable { await read() }
        .task {
            if let reload {
                await reload()
            } else {
                await model.appeared()
            }
        }
        .onChange(of: foregroundTick) {
            guard isTop else { return }
            Task { await read() }
        }
        // End these, on the Sessions tab alone: the ONE line that attaches it.
        .endBatch(kind == .sessions ? ends : nil, list: model)
        // Rename (Phase 349): this tab's ONE sheet, where it was handed one.
        .renameRows(renames, reread: { await read() })
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier(names.screen)
        .navigationTitle(kind.title)
        .navigationBarTitleDisplayMode(.large)
        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)
        .toolbarColorScheme(.dark, for: .navigationBar)
        .toolbar {
            // The older-Mac face's bar holds Select alone, where the Sessions
            // bar holds it (Phase 348, D16); Needs input's holds nothing.
            if kind == .sessions {
                ToolbarItem(placement: .topBarLeading) {
                    EndBatchTitleControl()
                }
            }
        }
    }

    /// A pull, the foreground and Try again: `reload` when it is set, else
    /// the list's own read.
    private func read() async {
        if let reload {
            await reload()
        } else {
            await model.load()
        }
    }

    /// The Needs input tab: the waiting rows in the door's order, the last
    /// with no hairline (NeedsInput.html), or main's empty line, then the foot.
    @ViewBuilder
    private func waiting(_ drawing: ListDrawing) -> some View {
        if !drawing.waiting.isEmpty {
            rows(drawing.waiting, endsList: true)
        } else if let empty = drawing.emptyLine {
            Words(empty, .secondary, Tokens.textSecondary, lines: nil)
                .accessibilityIdentifier(names.empty)
                .padding(.horizontal, Frame.gutter)
                .padding(.vertical, Frame.rowVertical)
        }
        foot(drawing)
    }

    @ViewBuilder
    private func sections(_ drawing: ListDrawing) -> some View {
        if let header = drawing.waitingHeader {
            SectionHeader(text: header, id: ID.sectionBlocked, textID: ID.sectionBlockedText)
            rows(drawing.waiting, endsList: drawing.othersHeader == nil)
        } else if let empty = drawing.emptyLine {
            Words(empty, .secondary, Tokens.textSecondary, lines: nil)
                .accessibilityIdentifier(names.empty)
                .padding(.horizontal, Frame.gutter)
                .padding(.vertical, Frame.rowVertical)
        }
        if let header = drawing.othersHeader {
            SectionHeader(text: header, id: ID.sectionOthers, textID: ID.sectionOthersText)
                .padding(.top, Frame.headerGap)
            rows(drawing.others, endsList: true)
            if let omitted = drawing.othersOmitted {
                Words(omitted, .secondary, Tokens.textMuted)
                    .lineBox(.secondary)
                    .accessibilityIdentifier(ID.listOthersLeftOut)
                    .padding(.horizontal, Frame.gutter)
                    .padding(.vertical, Frame.rowVertical)
            }
        }
        foot(drawing)
    }

    /// Every row has its hairline but the very last one on the list, which is
    /// how Main.html draws it: the last waiting row keeps its line when the
    /// second section follows.
    private func rows(_ rows: [RowDrawing], endsList: Bool) -> some View {
        ForEach(Array(rows.enumerated()), id: \.element.id) { offset, row in
            RowView(row: row, last: endsList && offset == rows.count - 1) { open(row) }
                .named(names)
        }
    }

    /// `read 4:32 PM` alone, right aligned, 13 pt muted (Main.html's foot:
    /// `text-align: right; padding: 16px`; Phase 348, D14).
    private func foot(_ drawing: ListDrawing) -> some View {
        Words(drawing.readLine, .age, Tokens.textMuted)
            .frame(maxWidth: .infinity, alignment: .trailing)
            .accessibilityIdentifier(names.read)
            .padding(Frame.gutter)
    }
}

/// `.hdr`: 28 pt tall, `padding: 0 16px`, 13 pt medium raised, then its
/// hairline. The header is one element (its frame is the 28 pt box) that
/// contains its words as a second element (whose frame starts at the gutter).
private struct SectionHeader: View {
    let text: String
    let id: String
    let textID: String

    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 0) {
                RaisedLabel(text, .header)
                    .accessibilityIdentifier(textID)
                Spacer(minLength: 0)
            }
            .padding(.horizontal, Frame.gutter)
            .frame(height: Frame.headerHeight)
            .accessibilityElement(children: .contain)
            .accessibilityAddTraits(.isHeader)
            .accessibilityIdentifier(id)
            Hairline()
        }
    }
}

/// `.row`: `padding: 6px 16px`, two lines 2 pt apart, a hairline under every
/// row but the last. The row is a container, so XCUITest reads its frame and
/// each part's frame; tapping anywhere on it opens the session. Internal since
/// Phase 316.7: the Sessions tab draws its rows with it too.
///
/// A LONG PRESS (Phase 349, D1) is the iPhone's own menu, holding Rename
/// alone, the Mac's word and its pencil, on a row the Mac offers Rename on and
/// where a tab attached Rename. While End these takes taps its content is
/// empty, and a menu with nothing in it draws nothing (M3), so a long press
/// then does what it did before and the tap still ticks the row.
struct RowView: View {
    let row: RowDrawing
    let last: Bool
    let open: () -> Void
    /// The tab's identifiers: the Sessions tab's unless `named(_:)` says.
    private(set) var names = ListNames.sessions
    /// End these, where it is attached: a tap toggles the row while it
    /// selects, and opens nothing while it confirms or runs.
    @Environment(\.endBatch) private var batch
    /// Rename, where a tab attached it (Phase 349): the long press's one item.
    @Environment(\.renameRows) private var rename

    init(row: RowDrawing, last: Bool, open: @escaping () -> Void) {
        self.row = row
        self.last = last
        self.open = open
    }

    /// The same row, carrying `names`' identifiers.
    func named(_ names: ListNames) -> RowView {
        var copy = self
        copy.names = names
        return copy
    }

    var body: some View {
        VStack(spacing: 0) {
            VStack(alignment: .leading, spacing: Frame.rowLineGap) {
                HStack(spacing: Frame.rowGap) {
                    // End these' circle, drawn only while it selects: nothing
                    // is laid out for it otherwise, so the row is the row.
                    // Never on another Mac's session (Phase 381, D25).
                    if let batch, batch.showsMarks, row.shared == nil {
                        EndBatchRowMark(id: row.id, ticked: batch.selected.contains(row.id))
                    }
                    DotView(dot: row.dot, title: row.statusTitle)
                        .accessibilityIdentifier(names.rowDot(row.id))
                    Words(row.name, row.waiting ? .nameWaiting : .name, Tokens.textPrimary)
                        .lineBox(.name)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .accessibilityElement(children: .combine)
                        .accessibilityIdentifier(names.rowName(row.id))
                    if let machine = row.machine, row.drawsMachine {
                        MachineBadge(name: machine)
                            .accessibilityIdentifier(names.rowMachine(row.id))
                    }
                    // Phase 381 (D24): another Mac's session says the level
                    // its owner allowed, after that Mac's badge.
                    if let shared = row.shared, row.drawsMachine {
                        SharedChip(level: shared)
                            .accessibilityIdentifier(ID.sharedChip(names.row(row.id)))
                    }
                    Words(row.age, .age, Tokens.textMuted)
                        .fixedSize()
                        .accessibilityIdentifier(names.rowAge(row.id))
                    if let word = batch?.word(for: row.id) {
                        EndBatchOutcome(id: row.id, word: word)
                    }
                }
                Words(row.line, .secondary, Tokens.textSecondary)
                    .lineBox(.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .accessibilityElement(children: .combine)
                    .accessibilityIdentifier(names.rowLine(row.id))
            }
            .padding(.vertical, Frame.rowVertical)
            .padding(.horizontal, Frame.gutter)
            if !last { Hairline() }
        }
        .contentShape(Rectangle())
        .onTapGesture(perform: tapped)
        .contextMenu {
            if let rename, row.rename, !(batch?.takesTaps ?? false) {
                Button {
                    rename(row)
                } label: {
                    Label(Copy.rename, systemImage: "pencil")
                }
                .accessibilityIdentifier(names.rowRename(row.id))
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityAddTraits(.isButton)
        .accessibilityIdentifier(names.row(row.id))
        .accessibilityAction(.default, tapped)
    }

    /// While End these takes taps a tap ticks the row, but never another
    /// Mac's session, which End these never holds (Phase 381, D25): its tap
    /// does nothing then, as on a row End these is running over.
    private func tapped() {
        if let batch, batch.takesTaps {
            if row.shared == nil { batch.toggle(row.id) }
        } else {
            open()
        }
    }
}

// MARK: - Rename, from a row (Phase 349, build/p349/SPEC.md §4.5 step 2, D1, D20)

/// How the app makes a Rename sheet's model (Phase 349): App/TortieApp.swift
/// hands one only to a pairing whose reader renames, so a pairing that renames
/// nothing hands none and no Rename is drawn anywhere. The model is made at
/// the press, so the name is fixed when he presses: from a row it reads
/// `/v1/session` first (`readsFirst`), from the Terminal's ⋯ nothing more
/// (D20).
struct RenameSetup {
    /// The sheet's model for one session: its id, its name as drawn, and
    /// whether it reads the session first.
    let model: @MainActor (_ sessionId: String, _ name: String, _ readsFirst: Bool) -> RenameModel
}

/// One Rename sheet as it is presented: its model, made at the press. Its id
/// is the model's own identity, so a second press always gets a sheet of its
/// own and no sheet is ever handed another press's model.
struct RenameAsked: Identifiable {
    let model: RenameModel

    var id: ObjectIdentifier { ObjectIdentifier(model) }
}

/// A row's Rename, as a tab hands it to its rows through the environment, the
/// way End these reaches them: pressed, it opens the tab's one sheet over that
/// row's session. Nil where no tab attached it, which draws no row menu.
struct RenameRowsAction {
    let open: @MainActor (_ row: RowDrawing) -> Void

    /// Open the sheet over `row`'s session.
    @MainActor
    func callAsFunction(_ row: RowDrawing) {
        open(row)
    }
}

extension EnvironmentValues {
    /// A row's Rename, where a tab attached it (Phase 349).
    @Entry var renameRows: RenameRowsAction? = nil
}

extension View {
    /// Rename on this tab's rows (Phase 349), or nothing when `setup` is nil:
    /// the tab's ONE sheet, presented over the row he held, its model made at
    /// the press and reading the session first (D20). `reread` reads the tab
    /// again once a rename is done.
    func renameRows(_ setup: RenameSetup?, reread: @escaping @MainActor () async -> Void) -> some View {
        modifier(RenameRowsPiece(setup: setup, reread: reread))
    }
}

/// The tab's one Rename sheet, and the action its rows press.
private struct RenameRowsPiece: ViewModifier {
    let setup: RenameSetup?
    let reread: @MainActor () async -> Void
    /// The sheet up, over the model its press made.
    @State private var asked: RenameAsked?

    func body(content: Content) -> some View {
        if let setup {
            content
                .environment(\.renameRows, RenameRowsAction { row in
                    asked = RenameAsked(model: setup.model(row.id, row.name, true))
                })
                .sheet(item: $asked) { asked in
                    SessionNameSheet(model: asked.model, reread: reread)
                }
        } else {
            content
        }
    }
}
