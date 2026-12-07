// The Terminal: one session's own terminal, as the Mac shows it now, typed
// into with every key (Phase 337, build/p337/SPEC.md sections 5.8.3 to 5.8.5),
// and since Phase 337.1 scrolled back through what the session printed, and
// the page a session opens on (build/p3371/SPEC.md D16 to D33).
//
// HIS RULINGS. The session's own screen may be shown and typed into on the
// phone ("Yes, for a session's screen"). It scrolls back ("Yes, scroll back on
// the Screen", which lifts his Phase 316 "the raw terminal scrollback no" for
// it), and tapping a session opens it at once, full screen ("lets do B"), its
// name in the app Terminal. The phone never changes the size of a session on
// his Mac ("Never"): it draws the Mac's width and he zooms, pans or turns the
// phone. Every key, Ctrl-C included, and no Face ID on any ("Every key,
// including Ctrl-C"). And since Phase 348 PASTE, natively (his ruling of
// 2026-10-18, "i'd like to be able to paste natively as pasting will always
// be into a terminal of a session, just like how the clipboard normally works
// on a phone or on a computer", which lifts 337.1's "i don't think we need
// paste to start"): iOS's own Paste beside Copy in the long-press menu,
// Command-V and the three-finger paste, with no Allow Paste alert and no
// preview, landing as a paste at the desk does with no Return added, where
// the Mac says it takes one (a session on this Mac). The Mac composes the
// screen and each page of history, and the phone fetches them; no stream and
// no emulator on the phone ("simple delivery first").
//
// THE POLL (`ScreenModel`). One task, while the Screen is on top and the app
// in the foreground: read with the revision drawn; a new revision draws; an
// `unchanged` answer asks again at once (the Mac held it up to about 10 s);
// a failure keeps the last picture, says `Copy.screenNotAnswering`, and asks
// again after 1, 2, 4, then every 8 s; a
// 404 goes where the Session screen's own refusal goes. It stops when the
// Screen goes away and when the app leaves, and starts again when it comes
// back. While a selection is held the Screen keeps drawing the picture it
// began on, and draws the newest once the selection is copied or cleared.
//
// THE HISTORY (Phase 337.1) is Screens/ScreenScrollback.swift's, drawn by the
// UIKit scroll view of Screens/ScreenScroller.swift; this page holds both,
// feeds the history every picture it draws, and returns it to the live rows
// when he sends a key or presses the back-to-live button. A full-screen
// program has no history here: since Phase 350 the scroll view's pull past
// its rows hands Page Up or Page Down to the one key sender's `page(_:)`
// (build/p350/SPEC.md D7, D22), and the program pages its own view.
//
// THE SCREEN KEEPS NONE OF IT (D41). It is not redacted: any redaction would
// move cells off the Mac's. So nothing of it is stored: no file, no log, no
// pasteboard but his own Copy, and no app-switcher picture. iOS photographs
// an app as it leaves the foreground and keeps that picture on the device, so
// whenever the scene is not active this screen draws a plain `--bg-canvas`
// plate over the grid, with no text and no rows (`ScreenCover`,
// conformance:ios rule ao).
//
// LANDSCAPE ON THIS SCREEN ALONE (D27, rule an; D33 of 337.1): it says it is
// on top as it appears and that it is not as it goes, and App/AppDelegate.swift
// answers portrait whenever it is not (App/Orientation.swift), so Catch Me Up
// pushed over the Terminal is portrait.
//
// SIDEWAYS IT IS THE TERMINAL ALONE (Phase 337.3, build/p3373/SPEC.md D15 to
// D19; his words: "when you're in horiztonal mode, i want to show as much of
// the terminal as possible and not the top which shows you which session
// you're in or the different bottom needs input, sessions or settings
// menu"). While the vertical size class is compact, which on an iPhone is
// exactly landscape, the page hides the navigation bar and the tab bar with
// SwiftUI's own `toolbarVisibility`, and the status bar, and draws no header
// and no tray, inside the window's safe area. Upright every one of them is
// drawn as before. Every decision is one member of `TerminalChrome`.
//
// COPY IS THE EDIT MENU'S, upright and sideways (Phase 337.5,
// build/p3375/SPEC.md D8, D16): a long press selects a word with the iPhone's
// own handles and magnifier, and the iPhone's edit menu over the selection
// holds Copy and, where the Mac takes a paste and the clipboard holds text,
// iOS's own Paste (Phase 348, Screens/ScreenTextInput.swift). The page holds
// the selection and the picture it began on, writes the clipboard, and hands
// every paste, the menu's or the hidden field's, to its ONE paste (`pasted`).

import SwiftUI

// MARK: - The poll

@MainActor
@Observable
final class ScreenModel {
    enum Phase: Equatable {
        case loading
        case drawn(ScreenPicture)
        /// No screen to draw: the Mac's own sentence (`ended`, `unreachable`,
        /// `large`).
        case absent(String)
        /// Nothing came back and there is no picture to keep.
        case failed(String)
    }

    /// After a failure, the poll asks again after these, the last repeating.
    static let retryWaits: [Duration] = [.seconds(1), .seconds(2), .seconds(4), .seconds(8)]

    let sessionId: String
    private(set) var phase: Phase = .loading
    /// The revision drawn, which the next read holds.
    private(set) var revision: String?
    /// `Your Mac is not answering…` over a kept picture, or nil.
    private(set) var line: String?
    /// A selection holds the picture it began on.
    private(set) var selecting = false
    /// The newest picture, drawn once the selection lets go.
    @ObservationIgnored private var newest: ScreenPicture?
    @ObservationIgnored private(set) var loop: Task<Void, Never>?
    /// Told when a new picture is drawn: the keys' lock reads it.
    @ObservationIgnored var onPicture: (@MainActor () -> Void)?

    let door: any ScreenDoor
    private let routing: ReadRouting

    init(sessionId: String, door: any ScreenDoor, routing: ReadRouting) {
        self.sessionId = sessionId
        self.door = door
        self.routing = routing
    }

    /// The picture on screen: the one a selection holds, or the newest drawn.
    var picture: ScreenPicture? {
        if case .drawn(let drawn) = phase { return drawn }
        return nil
    }

    /// Start the poll, ending one already running.
    func start() {
        loop?.cancel()
        loop = Task { [weak self] in await self?.run() }
    }

    /// Stop the poll, and close the poll's kept connection.
    func stop() {
        loop?.cancel()
        loop = nil
        door.close()
    }

    /// A selection began: the picture drawn now stays until it lets go.
    func hold() {
        selecting = true
    }

    /// The selection was copied or cleared: the newest picture is drawn.
    func letGo() {
        selecting = false
        if let newest {
            self.newest = nil
            draw(newest)
        }
    }

    private func run() async {
        var waits = Self.retryWaits
        while !Task.isCancelled {
            do {
                let answer = try await door.read(since: revision)
                guard !Task.isCancelled else { return }
                waits = Self.retryWaits
                line = nil
                if answer.unchanged { continue }
                revision = answer.revision
                if let screen = answer.screen {
                    let drawn = ScreenPicture(screen, revision: answer.revision)
                    if selecting {
                        newest = drawn
                    } else {
                        draw(drawn)
                    }
                } else {
                    phase = .absent(answer.sentence ?? Copy.answerUnreadable)
                    onPicture?()
                }
            } catch {
                guard !Task.isCancelled, !DoorWords.isCancellation(error) else { return }
                switch DoorWords.consequence(of: error, reading: .oneSession) {
                case .backToList:
                    routing.backToList()
                    return
                case .pairAgain:
                    routing.pairAgain()
                    return
                case .draw(let sentence):
                    if picture == nil {
                        phase = .failed((error as? DoorFailure).map(DoorWords.screenSentence(for:)) ?? sentence)
                    } else {
                        line = Copy.screenNotAnswering
                    }
                }
                let wait = waits.count > 1 ? waits.removeFirst() : waits[0]
                try? await Task.sleep(for: wait)
            }
        }
    }

    private func draw(_ drawn: ScreenPicture) {
        phase = .drawn(drawn)
        onPicture?()
    }
}

// MARK: - The cover

/// The plate drawn over the Screen whenever the scene is not active, so the
/// picture iOS keeps of the app holds nothing of the session (D41): no text,
/// no row and no run.
struct ScreenCover: View {
    /// Whether the cover is drawn for a scene phase: always but when active.
    nonisolated static func drawn(for phase: ScenePhase) -> Bool {
        phase != .active
    }

    var body: some View {
        Rectangle()
            .fill(Tokens.bgCanvas)
            .ignoresSafeArea()
            .accessibilityElement()
            .accessibilityIdentifier(ID.screenCover)
    }
}

// MARK: - Upright and sideways

/// What the Terminal's page draws upright and sideways (Phase 337.3,
/// build/p3373/SPEC.md D15 to D17): every decision is one member here, which
/// `ScreenPage` asks and TerminalChromeTests reads. Sideways is a COMPACT
/// VERTICAL size class, which on an iPhone is exactly landscape; never the
/// horizontal one, which is compact upright on every iPhone and would hide
/// the bars upright. No size class (nil) is upright.
struct TerminalChrome {
    /// The phone is sideways.
    let landscape: Bool

    init(_ sizeClass: UserInterfaceSizeClass?) {
        landscape = sizeClass == .compact
    }

    /// The header (the status line and End's line): upright only.
    var header: Bool { !landscape }

    /// The question's tray: upright only, and only while the keyboard
    /// neither covers the terminal nor is wanted (Phase 337.1's fix round).
    func tray(overlap: CGFloat, typing: Bool) -> Bool {
        !landscape && overlap == 0 && !typing
    }

    /// The navigation bar and the tab bar: hidden sideways, the system's own
    /// upright.
    var bars: Visibility { landscape ? .hidden : .automatic }

    /// The status bar: hidden sideways, where the system allows it.
    var statusBarHidden: Bool { landscape }

    // Copy is no member since Phase 337.5 (D16): it is the edit menu's one
    // item over the selection, in both orientations, never a button here.
}

// MARK: - The screen

/// The Terminal's page (Phase 337, rebuilt by Phase 337.1, build/p3371/SPEC.md
/// D17, D19, D24, D27, D31 and section 5.5.4; Phase 337.3, build/p3373/SPEC.md
/// D13, D15 to D19): generic over the page that holds it, which hands it the
/// header under the navigation bar (the Terminal's status line), the tray
/// under the terminal (the question's buttons), and the trailing items of its
/// top bar (the Terminal's ⋯). Upright it draws the header, the terminal, its
/// lines (D23's words, or the scrollback edge's) over the terminal's TOP, the
/// back-to-live button over its bottom right, the tray while the keyboard is
/// down, and its toolbar: the principal title, then the trailing items.
/// Sideways (`TerminalChrome`) it draws the terminal alone: no navigation
/// bar, no tab bar, no status bar, no header and no tray. Copy is the edit
/// menu's, over the selection, in both (Phase 337.5, D8, D16).
///
/// THE KEYBOARD (D24, §Attack B4): the page's ROOT opts out of the keyboard's
/// safe area, ONCE, and nothing inside it does, so the terminal's frame never
/// follows the keyboard; the terminal's own scroll view reads the keyboard's
/// overlap and publishes it here, and the back-to-live button is placed just
/// above it. The lines sit at the terminal's top
/// since Phase 337.3 (D13): with the terminal filled, the live rows and the
/// prompt he types into sit just above the keyboard, where a line would cover
/// them.
struct ScreenPage<Header: View, Tray: View, Trailing: ToolbarContent>: View {
    let model: ScreenModel
    /// The keys, or nil for a pairing that writes nothing.
    let keys: ScreenKeySender?
    let name: String
    /// The line drawn while the session takes no keys: today's, or (Phase
    /// 381, D24) the Mac's own read-only line on another Mac's session its
    /// owner allowed reading alone.
    let cannotType: String
    let isTop: Bool
    let foregroundTick: Int
    let header: Header
    let tray: Tray
    let trailing: Trailing

    @Environment(\.scenePhase) private var scenePhase
    /// Compact while the phone is sideways (Phase 337.3, D15).
    @Environment(\.verticalSizeClass) private var sizeClass
    /// The keyboard is wanted.
    @State private var typing = false
    /// The selection, by absolute index (Phase 337.5, D2), or none.
    @State private var selection: ScreenSelectionRange?
    @State private var bar = ScreenKeyBarModel()
    /// What the Terminal holds of the session's history (D25 to D28).
    @State private var scrollback: ScrollbackModel
    /// The keyboard's overlap of the terminal, published by its scroll view.
    @State private var overlap: CGFloat = 0

    init(
        model: ScreenModel,
        keys: ScreenKeySender?,
        name: String,
        cannotType: String = Copy.screenCannotType,
        isTop: Bool,
        foregroundTick: Int,
        @ViewBuilder header: () -> Header,
        @ViewBuilder tray: () -> Tray,
        @ToolbarContentBuilder trailing: () -> Trailing
    ) {
        self.model = model
        self.keys = keys
        self.name = name
        self.cannotType = cannotType
        self.isTop = isTop
        self.foregroundTick = foregroundTick
        self.header = header()
        self.tray = tray()
        self.trailing = trailing()
        _scrollback = State(initialValue: ScrollbackModel(door: model.door))
    }

    /// What this page draws upright and sideways (Phase 337.3, D15 to D17).
    private var chrome: TerminalChrome { TerminalChrome(sizeClass) }

    var body: some View {
        ZStack {
            Tokens.bgCanvas.ignoresSafeArea()
            VStack(spacing: 0) {
                // Sideways the terminal is alone (D15): no header.
                if chrome.header {
                    header
                }
                content
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                    .overlay(alignment: .top) { top }
                    .overlay(alignment: .bottom) { bottom }
                // The tray is hidden while the keyboard is wanted as well as
                // while it covers the terminal (the fix round): a tray tall
                // enough to fill the space below the keyboard's top left the
                // terminal itself uncovered, so its overlap read 0 and the
                // tray stayed drawn under the keyboard (iOS 18.3, the fix
                // round's own drive). Sideways it is not drawn (D15, D26).
                if chrome.tray(overlap: overlap, typing: typing) {
                    tray
                }
            }
            if let keys {
                ScreenKeyField(
                    typing: $typing, bar: bar,
                    onKeys: { items in keys.send(items) },
                    pasteOffered: { keys.pasteOffered },
                    onPaste: { payload in pasted(payload) }
                )
                .frame(width: 1, height: 1)
                .opacity(0.01)
                .allowsHitTesting(false)
            }
            if ScreenCover.drawn(for: scenePhase) {
                ScreenCover()
            }
        }
        .ignoresSafeArea(.keyboard, edges: .bottom)
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier(ID.screen)
        .navigationTitle(name)
        .navigationBarTitleDisplayMode(.inline)
        .toolbarBackground(Tokens.bgSidebar, for: .navigationBar)
        .toolbarBackground(.visible, for: .navigationBar)
        .toolbarColorScheme(.dark, for: .navigationBar)
        .toolbar {
            ToolbarItem(placement: .principal) {
                Words(name, .navTitle, Tokens.textPrimary)
                    .accessibilityAddTraits(.isHeader)
            }
            trailing
        }
        // Sideways the terminal alone (D15, D16): the navigation bar and the
        // tab bar hidden by SwiftUI's own visibility, measured right on iOS
        // 26.3 and 18.3 (build/p3373/SPEC.md section 14 M2, M4), and the
        // status bar where the system allows; upright each is as before.
        .toolbarVisibility(chrome.bars, for: .navigationBar, .tabBar)
        .statusBarHidden(chrome.statusBarHidden)
        .onAppear {
            OrientationGate.screenOnTop = true
            OrientationGate.apply()
            let (screen, history) = (model, scrollback)
            model.onPicture = { [weak keys, weak screen, weak history] in
                keys?.pictureChanged()
                history?.picture(screen?.picture)
            }
            keys?.onSend = { [weak history] in history?.follow() }
            keys?.resume()
            scrollback.resume()
            model.start()
        }
        .onDisappear {
            OrientationGate.screenOnTop = false
            OrientationGate.apply()
            typing = false
            model.stop()
            keys?.stop()
            scrollback.stop()
        }
        .onChange(of: foregroundTick) {
            guard isTop else { return }
            keys?.resume()
            scrollback.resume()
            model.start()
        }
        .onChange(of: scenePhase) { _, phase in
            if phase == .background {
                typing = false
                model.stop()
                scrollback.stop()
            }
        }
        .onChange(of: scrollback.mode) { _, mode in
            // Back to live: a selection over rows of history that are no
            // longer held is let go, never copied half blank (D31).
            if mode == .following, selection != nil, !scrollback.drawn(selection, picture: model.picture) {
                selected(nil)
            }
        }
    }

    @ViewBuilder
    private var content: some View {
        switch model.phase {
        case .loading:
            LoadingView(id: ID.screenLoading)
            Spacer(minLength: 0)
        case .failed(let sentence):
            FailureView(sentence: sentence, id: ID.screenFailure) { model.start() }
            Spacer(minLength: 0)
        case .absent(let sentence):
            Words(sentence, .body, Tokens.textSecondary, lines: nil)
                .accessibilityIdentifier(ID.screenFailure)
                .padding(Frame.gutter)
                .frame(maxWidth: .infinity, alignment: .leading)
            Spacer(minLength: 0)
        case .drawn(let picture):
            ScreenScroller(
                picture: picture,
                scrollback: scrollback,
                selection: selection,
                actions: ScreenScrollerActions(
                    tap: { point in tapped(point, picture: picture) },
                    select: { selected($0) },
                    copy: { copySelection() },
                    overlap: { overlap = $0 },
                    page: { key in keys?.page(key) },
                    pasteOffered: { keys?.pasteOffered ?? false },
                    paste: { payload in pasted(payload) }
                )
            )
        }
    }

    /// The scrollback's line, then the Terminal's own, over the terminal's
    /// TOP edge (Phase 337.3, D13): under the status line upright, at the
    /// window's top sideways, an overlay that moves no row (337's fix round).
    /// With the terminal filled the live rows and the prompt sit at its
    /// bottom, just above the keyboard while he types, where 337.1 drew these
    /// lines. Drawn over a terminal only: over the sentence that says why
    /// there is none, or the loading mark, a line would cover it.
    @ViewBuilder
    private var top: some View {
        if model.picture != nil {
            VStack(spacing: 0) {
                if let said = scrollback.line {
                    lineView(said, id: ID.screenScrollbackLine)
                }
                if let line = shownLine {
                    lineView(line, id: ID.screenLine)
                }
            }
        }
    }

    /// The back-to-live button while scrolled back, at the terminal's bottom
    /// right, just above the keyboard's overlap (D24, D27 of 337.1). Copy is
    /// no button here since Phase 337.5 (D16): it is the edit menu's.
    @ViewBuilder
    private var bottom: some View {
        VStack(alignment: .trailing, spacing: 8) {
            if scrollback.mode == .scrolled {
                Button { scrollback.follow() } label: {
                    Image(systemName: "arrow.down.to.line")
                        .font(.body.weight(.semibold))
                        .foregroundStyle(Tokens.accent)
                        .frame(width: 44, height: 44)
                        .background(Circle().fill(Tokens.bgRaised))
                }
                .buttonStyle(.plain)
                .accessibilityLabel(Text(verbatim: Copy.backToLive))
                .accessibilityIdentifier(ID.screenToLive)
                .padding(.trailing, Frame.gutter)
            }
        }
        // At the right: with the lines at the top nothing else widens this
        // stack, and alone it would sit at the bottom's centre.
        .frame(maxWidth: .infinity, alignment: .trailing)
        .padding(.bottom, overlap)
    }

    private func lineView(_ text: String, id: String) -> some View {
        Words(text, .secondary, Tokens.textSecondary, lines: nil)
            .accessibilityIdentifier(id)
            .padding(.horizontal, Frame.gutter)
            .padding(.vertical, 8)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Tokens.bgCanvas)
    }

    /// The Terminal's one line, over its top since Phase 337.3 (D13): a held
    /// selection, the Mac not answering, what the keys came to, or that keys
    /// cannot reach the session now (on another Mac's session at Read, Phase
    /// 381's read-only line, which the page is handed as `cannotType`).
    private var shownLine: String? {
        if model.selecting { return Copy.screenHeldWhileSelecting }
        if let line = model.line { return line }
        if let said = keys?.line { return said }
        if keys != nil, let picture = model.picture, !picture.typable { return cannotType }
        return nil
    }

    /// Copy may be pressed while a selection is held and every row of it is
    /// drawn (D31): a selection that reaches rows not yet fetched waits for
    /// them, and the edit menu offers no Copy until they land (337.5 D10).
    private var copyDrawn: Bool {
        selection.map { scrollback.drawn($0, picture: model.picture) } ?? false
    }

    /// A tap with no selection: raise the keyboard, or say that keys cannot
    /// reach the session. A tap with a selection is the scroll view's
    /// (Phase 337.5, D11): on it the menu, elsewhere a clear.
    private func tapped(_ point: ScreenPoint?, picture: ScreenPicture) {
        // Not typable: the keyboard is not raised, and the line says so.
        typing = keys != nil && picture.typable
    }

    /// A selection made, grown or moved, or cleared (nil). Its points are
    /// absolute indices (D31); a selection beginning holds the picture it
    /// began on and evicts no row of history while it is held, and a clear
    /// lets both go (337.5 D13).
    private func selected(_ range: ScreenSelectionRange?) {
        guard range != selection else { return }
        let began = range != nil && selection == nil
        selection = range
        if began {
            model.hold()
            scrollback.selecting = true
        } else if range == nil {
            scrollback.selecting = false
            model.letGo()
        }
    }

    /// THE ONE PASTE (Phase 348, D40, D41, D54): the edit menu's Paste and
    /// the hidden field's (Command-V, the three-finger paste) both land here,
    /// so there is one sender. A selection held is let go first, so the
    /// paste's echo is drawn; Control is disarmed, as every key of the bar
    /// disarms it, so a paste never passes through it and the next letter he
    /// types is a letter; and the one key sender asks the phone's paste rule
    /// before anything is queued.
    private func pasted(_ payload: String) {
        selected(nil)
        bar.disarm?()
        keys?.paste(payload)
    }

    /// Copy: the selected text, read by absolute index from the held history
    /// and the live rows, onto the clipboard; the selection cleared, the
    /// newest picture drawn.
    private func copySelection() {
        guard let picture = model.picture, copyDrawn else { return }
        let held = scrollback
        ScreenSelecting.copy(ScreenSelecting.text(selection, columns: picture.columns) { held.row(at: $0, picture: picture) })
        selected(nil)
    }
}
