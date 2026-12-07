// DoorClient.swift — THE ONE NETWORK FILE (Phase 316.2; an ordinary pinned TLS
// client since Phase 330).
//
// Every byte the phone sends to or reads from the Mac passes through this
// file, and no other file in the app names a network type (conformance:ios
// rule c). Since Phase 330 the Mac publishes its door on the internet through
// Tailscale Funnel as RAW TCP, so TLS still ends inside Tortie on the Mac, under
// the key the QR pins, and the phone is an ordinary TLS client with no tailnet
// of its own (build/p330/SPEC.md section 4.12, research 132 section 9). What
// it does, and why each part is here:
//
//   NWCONNECTION TO THE NAME. The door is `https://<publicName>:<publicPort>`,
//   and the client dials the NAME, never an address, so Network.framework races
//   every address the name resolves to (his measurement: one of Funnel's two
//   ingress addresses did not answer from his Mac, SPEC section 2.2 O1). App
//   Transport Security governs URLSession and not this, so the app carries no
//   ATS key at all (research 132 section 9 condition 8).
//
//   TLS 1.3 AT THE LEAST, with the name as SNI. Under 1.2 the phone's client
//   certificate would cross Funnel's relay in the clear.
//
//   THE PIN IS THE TRUST. The door's certificate is self-signed, so no
//   certificate authority vouches for it. The QR carries `fp`, the sha256 of
//   the door's public key (SubjectPublicKeyInfo), and the verify block
//   completes the handshake ONLY when the leaf's key hashes to it. Anything
//   else completes it false before a byte of the request is written, and this
//   file reports `wrongKey`.
//
//   A LOCAL IDENTITY ON EVERY PAIRED CONNECTION. Once paired, every connection
//   presents the phone's client certificate, which the Mac issued over the
//   P-256 key the phone made (Door/Keys.swift). The Mac destroys a connection
//   whose key is not a paired phone's before its HTTP parser sees a byte. The
//   one connection with no certificate is `POST /pair`, inside a window a
//   person opened.
//
//   ONE REQUEST PER CONNECTION, `Connection: close`, and a hand-written,
//   BOUNDED HTTP/1.1 exchange (`DoorHTTP`): the head is at most 16 KiB and 64
//   lines, `Content-Length` is required and read through `DoorNumber`, any
//   `Transfer-Encoding` is refused, an answer is at most 2 MiB, and the whole
//   exchange has 15 seconds. The door always writes an explicit length and
//   never streams (conformance:pocket C1).
//
//   EXCEPT THE TERMINAL'S KEPT LINES (Phase 337, build/p337/SPEC.md D25;
//   build/p3371/SPEC.md D30): the Terminal's long poll, its keys, and since
//   Phase 337.1 its side line (its pages of history and its status re-reads,
//   one exchange at a time) each keep their connection (`DoorLine`),
//   `Connection: keep-alive`, reused only while idle under 4 s and closed by
//   the phone at 4 s, on an answer saying `Connection: close` and on any byte
//   that is not the answer asked for. A READ whose reused connection ended
//   before an answer is asked once more on a new one, freshly signed; a WRITE
//   is never sent again. Every other exchange is still one request on one
//   connection that says `Connection: close`.
//
//   FIVE READS SINCE PHASE 337.1: `/v1/blocked`, `/v1/session`, `/v1/turns`,
//   `/v1/sessions`, whose query is five closed words the door refuses whole
//   when one is not its own, and `/v1/scrollback`, one page of a session's
//   history (the Terminal's poll, `/v1/screen`, is Phase 337's).
//   Since Phase 381 (build/p381/SPEC.md D1, D20, D22) `/v1/sessions` carries a
//   sixth word, `with=shared`, after the machine, and `/v1/blocked` carries the
//   same word as its only query, every time: the sessions of the projects the
//   Mac joined, beside its own. A Mac older than 381 ignores it on
//   `/v1/blocked` and refuses it on `/v1/sessions`, which the Sessions tab
//   then asks once more without it. A target built with the word left out is
//   build 13's, byte for byte.
//
//   EVERY READ IS SIGNED, exactly as src/main/pocket/server.ts verifies it:
//   the target signed is the path and query exactly as sent, whose query
//   values are percent-encoded here so the door's URL parser reads back the
//   same bytes (see `queryValue`).
//
//   FOUR WRITES SINCE PHASE 337, `POST /v1/end` (317), `/v1/choose` and
//   `/v1/say` (318) and `/v1/keys` (337), through ONE `signedPost`: a fresh
//   128-bit write id per call (`WriteId`), or for a message whose answer did
//   not come the id that message carried (build/p318/SPEC.md section 5.7.1,
//   Revision R13), a JSON body with sorted keys, the signature over the
//   method, the path and the body, and the phone's identity presented. A write is never retried:
//   the Mac answers a repeated id with its first answer and never acts twice,
//   and a new press is a new id (build/p317/SPEC.md D5, D6). Its result says
//   what is TRUE of it (`WriteResult`): answered (with the id it carried
//   echoed), not taken (a 404: the door's own refusal, nothing done), no
//   answer (it failed AFTER its bytes were handed to the connection, so it may
//   have landed), or not sent (it failed BEFORE, which includes a write
//   WITHHELD because the app left the screen before its bytes were handed:
//   nothing keeps the app running to finish one, conformance:ios rule l).
//
//   AND SINCE PHASE 346 A FIFTH, `POST /v1/start` (build/p346/SPEC.md D1, D5,
//   D6, D17): ask the Mac to start ONE session, naming a project it offered
//   and an agent installed where that project lives, through the same one
//   `signedPost`. Its body is exactly `{agent, project, write}`: it names no
//   path, flag, name, login or machine. A name typed in New session goes AFTER
//   it, as a rename of the id the start answered (Phase 349, D2). Its answer is
//   `PocketStartAnswer`, read by `StartResult` exactly as `WriteResult` reads
//   a session write's, by whether the bytes were handed. A start whose answer
//   did not come is the one other write ever sent again under its own id
//   (`KeptStart`, Screens/Start.swift), and only on his own press.
//
//   AND SINCE PHASE 348 TWO MORE, `POST /v1/remove` and `POST /v1/paste`
//   (build/p348/SPEC.md D27, D28, D54, D55), through the same one
//   `signedPost`: Remove names ONE session that has ended and nothing else
//   (`{session, write}`), with a fresh write id every press and none kept; a
//   paste is his clipboard's text as ONE write on the Terminal's kept typing
//   line, with the question id and the window's mark of the picture he
//   pasted against (`{dialog, session, text, turn, write}`). Each answer is a
//   shape of its own with an open reason (`PocketRemoveAnswer`,
//   `PocketPasteAnswer`), read by `RemoveResult` and `PasteResult` exactly as
//   `StartResult` reads a start's.
//
//   AND SINCE PHASE 349 AN EIGHTH, `POST /v1/rename` (build/p349/SPEC.md
//   §4.4, D2, D6, D9), through the same one `signedPost`: rename ONE session,
//   its body exactly `{name, session, write}`, the name the field's text as
//   he typed it (the Mac trims it and judges it by its own rule), with a fresh
//   write id every press and none kept, never retried. Its answer is a shape
//   of its own with an open reason and the name the Mac stored
//   (`PocketRenameAnswer`), read by `RenameResult` exactly as `RemoveResult`
//   reads a Remove's. A name typed in New session is sent this way too, once
//   the start answered the id it made.
//
// It never logs: not a header, not a key, not a signature, not a line of the
// conversation. Its failures are `DoorFailure` cases with no words in them;
// the screens draw each one with a sentence from Copy.swift.

import CryptoKit
import Foundation
import Network
import Security

// MARK: - What can go wrong, as cases and never as words

/// Why the door gave no answer. The screens say each one in Copy.swift's
/// words; nothing here is shown to a person as it is.
enum DoorFailure: Error, Equatable, Sendable {
    /// No pairing, or nothing this build can dial.
    case notPaired
    /// The door did not present the key the pairing pinned.
    case wrongKey
    /// The Mac's public name did not resolve (`NWError.dns`). The first time
    /// a Mac publishes, its name can take minutes to reach public DNS.
    case nameNotFound
    /// No connection: a POSIX or TLS status, or 0 when there is none.
    case unreachable(code: Int)
    /// No answer inside the timeout.
    case timedOut
    /// The door answered 404, which is every refusal it makes past the
    /// handshake: not paired any more, a session it no longer has, a pairing
    /// window that is shut.
    case refused
    /// The handshake finished and the door closed the connection before one
    /// byte of an answer. It is what the door does to a client key that is not
    /// a paired phone's, and to no certificate outside a pairing window.
    case closedBeforeAnswer
    /// A status the door never sends.
    case unexpectedStatus(Int)
    /// Over the 2 MiB cap.
    case tooLarge
    /// Not HTTP the door writes, or not the contract's shape.
    case malformed
    /// Pages of the conversation that go backwards or overlap.
    case badPage
    /// The person left the screen, or the app stopped asking.
    case cancelled
}

// MARK: - Where the door is

/// A door: its PUBLIC NAME, its public port and the key it must present. Never
/// an address (research 132 section 3.8).
struct DoorEndpoint: Equatable, Sendable {
    let name: String
    let port: Int
    /// base64url sha256 of the door's public key (the QR's `fp`).
    let pin: String

    /// The ports Tortie publishes on through Funnel: 8443, then 10000. 443 is
    /// the person's own (src/main/pocket/funnel.ts, research 132 section 9).
    static let publicPorts: Set<Int> = [8443, 10000]
    /// Every name Tailscale gives a Mac ends here.
    static let nameSuffix = ".ts.net"
    /// A DNS name's limits.
    static let nameMaxBytes = 253
    static let labelMaxBytes = 63
    /// `<mac>.<tailnet>.ts.net` has four; nothing shorter than three is a Mac.
    static let labelsAtLeast = 3

    /// A lowercase DNS name under `.ts.net`: at most 253 bytes, at least three
    /// labels, each `[a-z0-9-]{1,63}` that neither starts nor ends with `-`.
    static func isPublicName(_ text: String) -> Bool {
        guard text.utf8.count <= nameMaxBytes, text.hasSuffix(nameSuffix) else { return false }
        let labels = text.split(separator: ".", omittingEmptySubsequences: false)
        guard labels.count >= labelsAtLeast else { return false }
        for label in labels {
            guard (1...labelMaxBytes).contains(label.utf8.count),
                  label.utf8.allSatisfy(isNameByte),
                  label.first != "-", label.last != "-" else { return false }
        }
        return true
    }

    private static func isNameByte(_ byte: UInt8) -> Bool {
        switch byte {
        case UInt8(ascii: "a")...UInt8(ascii: "z"), UInt8(ascii: "0")...UInt8(ascii: "9"), UInt8(ascii: "-"):
            return true
        default:
            return false
        }
    }

    /// A name and a port the phone may dial.
    var isPublic: Bool {
        Self.isPublicName(name) && Self.publicPorts.contains(port)
    }
}

/// The caps every exchange holds to.
struct DoorLimits: Sendable {
    /// The most bytes one answer's body may carry.
    static let answerCap = 2 * 1024 * 1024
    /// Seconds, for the whole exchange: resolving, the handshake, the request
    /// and the answer.
    static let timeout: TimeInterval = 15

    static let standard = DoorLimits(cap: answerCap, timeout: timeout)

    let cap: Int
    let timeout: TimeInterval
}

/// A status and a body that stayed under the cap.
struct DoorReply: Sendable, Equatable {
    let status: Int
    let body: Data
}

/// What pairing asks of the door, so its order can be tested without one.
protocol DoorExchanging: Sendable {
    /// `POST /pair` with a sealed, signed presentation. The ONE connection
    /// that presents no client certificate.
    func present(_ presentation: Data, to door: DoorEndpoint) async throws -> PairAnswer
    /// The first signed read, which is what makes a pairing DONE.
    func blocked(_ door: PairedDoor) async throws -> PocketBlockedAnswer
}

// MARK: - The client

final class DoorClient: DoorExchanging {
    let transport: DoorTransport
    let limits: DoorLimits
    private let clock: @Sendable () -> Date

    init(
        transport: DoorTransport,
        limits: DoorLimits = .standard,
        clock: @escaping @Sendable () -> Date = { Date() }
    ) {
        self.transport = transport
        self.limits = limits
        self.clock = clock
    }

    // MARK: The three reads, each signed, each over the phone's identity

    /// `GET /v1/blocked?with=shared`: every session waiting on him, then
    /// everything else, the sessions of the projects the Mac joined among
    /// them (Phase 381, D22). Every blocked read asks the joins, the
    /// pairing's first one included; a Mac older than 381 answers it as
    /// `/v1/blocked`, so it needs no second read.
    func blocked(_ door: PairedDoor) async throws -> PocketBlockedAnswer {
        try await signedGet(PocketBlockedAnswer.self, target: Self.blockedTarget(.shared), door: door)
    }

    /// `GET /v1/session?id=`: one session. An answer about another session
    /// is not this answer. On a one-shot line, or (Phase 337.1, D30) on the
    /// Terminal's kept side line, where its status re-reads ride beside its
    /// pages.
    func session(_ sessionId: String, door: PairedDoor, line: DoorLine? = nil) async throws -> PocketSessionAnswer {
        let answer = try await signedGet(
            PocketSessionAnswer.self, target: Self.sessionTarget(sessionId), door: door, line: line
        )
        guard answer.session.sessionId == sessionId else { throw DoorFailure.malformed }
        return answer
    }

    /// `GET /v1/sessions?show=&group=&sort=[&agent=][&machine=]` (Phase
    /// 316.7): every session Tortie lists, shown, grouped and sorted as
    /// `query` asks, composed in main. The answer echoes the words it was
    /// asked with, and the Sessions tab refuses one that answers another
    /// question (Screens/SessionsScreen.swift `SessionsDrawing`).
    func sessions(_ query: SessionsQuery, door: PairedDoor) async throws -> PocketSessionsAnswer {
        try await signedGet(PocketSessionsAnswer.self, target: Self.sessionsTarget(query), door: door)
    }

    /// `GET /v1/turns?id=&limit=[&to=]`: the newest page when `to` is nil,
    /// else the newest `limit` turns at or below `to`. `TurnPages` checks it.
    func turns(
        _ sessionId: String,
        to: Int? = nil,
        limit: Int = TurnPages.pageSize,
        door: PairedDoor
    ) async throws -> PocketTurnsAnswer {
        try await signedGet(
            PocketTurnsAnswer.self, target: Self.turnsTarget(sessionId, limit: limit, to: to), door: door
        )
    }

    // MARK: The write (Phase 317), signed, over the identity

    /// `POST /v1/end`: ask the Mac to end ONE session. The Mac asks both of its
    /// End gates over its own row and ends it with its own verb; `batch` asks
    /// for End these' one narrowing (build/p317/SPEC.md D14). Never retried.
    func end(_ sessionId: String, batch: Bool, door: PairedDoor) async -> WriteResult {
        await signedPost(route: .end(session: sessionId, batch: batch), door: door, limits: limits, write: nil).asWrite(verb: .end).result
    }

    // MARK: The reply writes (Phase 318), signed, over the identity

    /// `POST /v1/choose`: press ONE option of the question the phone was
    /// shown. It echoes the question id and the mark that answer carried and
    /// names one of its pressable markers; the Mac reads the screen again and
    /// types the digit only when all three still hold (build/p318/SPEC.md
    /// section 5.6.1). Never retried, and never a kept id: the question id
    /// already refuses a second act.
    func choose(_ sessionId: String, question: String, mark: String, marker: String, door: PairedDoor) async -> WriteResult {
        let route = WriteRoute.choose(session: sessionId, question: question, mark: mark, marker: marker)
        return await signedPost(route: route, door: door, limits: limits, write: nil).asWrite(verb: route.verb).result
    }

    /// `POST /v1/say`: ONE message, exactly the words given. `write` is nil
    /// for a new message, which `signedPost` gives a fresh id; it is the id a
    /// message whose answer did not come carried, handed back by the reply
    /// model, so the Mac answers what it recorded instead of typing the words
    /// twice (Revision R13). A kept id that is not well formed is not used.
    /// The result carries the id the write went with, for the model to keep.
    func say(_ sessionId: String, text: String, write: String?, door: PairedDoor) async -> SentWrite {
        await signedPost(route: .say(session: sessionId, text: text), door: door, limits: limits, write: write).asWrite(verb: .say)
    }

    // MARK: The Screen (Phase 337), on its two kept lines

    /// `GET /v1/screen?id=<session>[&since=<revision>]`: the session's own
    /// screen, or `unchanged` when `since` is still it (the Mac holds the
    /// answer until the screen moves or about 10 s pass). On the poll's kept
    /// line. An answer about another session is not this answer.
    func screen(_ sessionId: String, since: String?, line: DoorLine, door: PairedDoor) async throws -> PocketScreenAnswer {
        let answer = try await signedGet(
            PocketScreenAnswer.self, target: Self.screenTarget(sessionId, since: since), door: door, line: line
        )
        guard answer.sessionId == sessionId else { throw DoorFailure.malformed }
        return answer
    }

    /// `POST /v1/keys`: ONE batch of keys, carrying the question id and the
    /// window's mark of the picture they were typed against, which the Mac
    /// compares while a question is drawn (D21). On the keys' kept line, a
    /// fresh write id, never retried and never a kept id.
    func keys(_ sessionId: String, keys: [KeyItem], turn: String, dialog: String?, line: DoorLine, door: PairedDoor) async -> WriteResult {
        let route = WriteRoute.keys(session: sessionId, keys: keys, turn: turn, dialog: dialog)
        return await signedPost(route: route, door: door, limits: limits, write: nil, line: line).asWrite(verb: route.verb).result
    }

    // MARK: The start (Phase 346), signed, over the identity

    /// `POST /v1/start`: ask the Mac to start ONE session in `project` with
    /// `agent`, each an id the Mac offered, sent back verbatim; the Mac re-reads
    /// both and builds everything else itself (build/p346/SPEC.md D12, D13).
    /// `write` is nil for a new start, which `signedPost` gives a fresh id; it
    /// is the id a start whose answer did not come carried (`KeptStart`), so
    /// the Mac answers what it recorded instead of starting a second session
    /// (D17). A kept id that is not well formed is not used. Never retried.
    func start(project: String, agent: String, write: String?, door: PairedDoor) async -> SentStart {
        await signedPost(route: .start(project: project, agent: agent), door: door, limits: limits, write: write).asStart
    }

    // MARK: Remove and paste (Phase 348), signed, over the identity

    /// `POST /v1/remove`: ask the Mac to remove ONE session that has ended,
    /// which it moves to Past Sessions after asking both of its gates again by
    /// id (build/p348/SPEC.md D48). A fresh write id every press and NONE kept,
    /// so a repeat is a new write, which the Mac answers `gone` once the first
    /// landed (D55). Never retried.
    func remove(_ sessionId: String, door: PairedDoor) async -> RemoveResult {
        await signedPost(route: .remove(session: sessionId), door: door, limits: limits, write: nil).asRemove
    }

    /// `POST /v1/paste`: ONE paste of his clipboard's text, exactly as it was
    /// read, carrying the question id and the window's mark of the picture he
    /// pasted against, which the Mac compares while a question is drawn
    /// (D50). On the Terminal's kept typing line, beside the keys, a fresh
    /// write id, never retried and never split (D54).
    func paste(_ sessionId: String, text: String, turn: String, dialog: String?, line: DoorLine, door: PairedDoor) async -> PasteResult {
        let route = WriteRoute.paste(session: sessionId, text: text, turn: turn, dialog: dialog)
        return await signedPost(route: route, door: door, limits: limits, write: nil, line: line).asPaste
    }

    // MARK: Rename (Phase 349), signed, over the identity

    /// `POST /v1/rename`: ask the Mac to rename ONE session to `name`, the
    /// field's text exactly as he typed it, which the Mac trims and judges by
    /// its own rule before its own rename stores it (build/p349/SPEC.md §4.3,
    /// D5). A fresh write id every press and NONE kept, so a press after an
    /// answer that did not come is a new write, which holds the same one name
    /// (D9). Never retried.
    func rename(_ sessionId: String, name: String, door: PairedDoor) async -> RenameResult {
        await signedPost(route: .rename(session: sessionId, name: name), door: door, limits: limits, write: nil).asRename
    }

    // MARK: The Terminal's history (Phase 337.1), on its side line

    /// `GET /v1/scrollback?id=&from=&count=&depth=&wrap=&keep=`
    /// (build/p3371/SPEC.md D7): ONE page of the session's history, `count`
    /// rows from index `from` of the index space whose newest history size
    /// the phone saw is `depth`, wrapped at `wrap` columns, keeping the end
    /// `keep` names when it cannot all be sent. A read: signed as every read,
    /// on the Terminal's kept side `line`, asked once more on a new one when a
    /// reused line ended before an answer. An answer about another session is
    /// not this answer; whether it joins the rows held is the Terminal's to
    /// decide (Screens/ScreenScrollback.swift).
    func scrollback(
        _ sessionId: String, from: Int, count: Int, depth: Int, wrap: Int, keep: ScrollbackKeep,
        line: DoorLine, door: PairedDoor
    ) async throws -> PocketScrollbackAnswer {
        let answer = try await signedGet(
            PocketScrollbackAnswer.self,
            target: Self.scrollbackTarget(sessionId, from: from, count: count, depth: depth, wrap: wrap, keep: keep),
            door: door, line: line
        )
        guard answer.sessionId == sessionId else { throw DoorFailure.malformed }
        return answer
    }

    // MARK: Pairing

    /// `POST /pair`. Unsigned by a request signature and with no client
    /// certificate, because a phone that has not paired has neither; the body
    /// is sealed under the QR's one-shot secret and signed over the window's
    /// challenge instead (Door/Pairing.swift). The answer is one word, and
    /// `allowed` carries the certificate.
    func present(_ presentation: Data, to door: DoorEndpoint) async throws -> PairAnswer {
        let reply = try await exchange(
            method: "POST", target: Self.pairTarget, headers: [], body: presentation, door: door, identity: nil
        )
        return try Self.decode(PairAnswer.self, from: reply)
    }

    // MARK: Targets, spelled once

    static let pairTarget = "/pair"

    /// The ONE builder of a `/v1/blocked` target (Phase 381, D22,
    /// conformance:ios rule bf2): the path, then `?with=` and the word only
    /// when it is set, so nil is build 13's target byte for byte and no
    /// target ends in a bare `?`.
    static func blockedTarget(_ with: SessionsWith?) -> String {
        var target = "/v1/blocked"
        if let with { target += "?with=\(queryValue(with.rawValue))" }
        return target
    }
    /// The writes' targets: a path and no query (the door refuses a query on
    /// a write).
    static let endTarget = "/v1/end"
    static let chooseTarget = "/v1/choose"
    static let sayTarget = "/v1/say"
    static let keysTarget = "/v1/keys"
    /// Phase 346: start one session.
    static let startTarget = "/v1/start"
    /// Phase 348: remove one ended session, and paste into one.
    static let removeTarget = "/v1/remove"
    static let pasteTarget = "/v1/paste"
    /// Phase 349: rename one session.
    static let renameTarget = "/v1/rename"

    static func sessionTarget(_ sessionId: String) -> String {
        "/v1/session?id=\(queryValue(sessionId))"
    }

    /// The ONE builder of a `/v1/screen` target (Phase 337, conformance:ios
    /// rule ah): the session's id, and the revision held when there is one.
    /// Nothing else, and never a size: the phone never sizes the Mac.
    static func screenTarget(_ sessionId: String, since: String?) -> String {
        var target = "/v1/screen?id=\(queryValue(sessionId))"
        if let since { target += "&since=\(queryValue(since))" }
        return target
    }

    /// The ONE builder of a `/v1/scrollback` target (Phase 337.1, D7,
    /// conformance:ios rules ah and as): exactly `id`, `from`, `count`,
    /// `depth`, `wrap` and `keep`, in that order, the id through `queryValue`
    /// and the rest whole numbers and one closed word. `wrap` is an ECHO of
    /// the width the phone's index space was read at, which the Mac compares
    /// and never acts on: nothing here sizes the Mac (his ruling 2).
    static func scrollbackTarget(_ sessionId: String, from: Int, count: Int, depth: Int, wrap: Int, keep: ScrollbackKeep) -> String {
        "/v1/scrollback?id=\(queryValue(sessionId))&from=\(from)&count=\(count)&depth=\(depth)&wrap=\(wrap)&keep=\(keep.rawValue)"
    }

    /// The ONE builder of a `/v1/sessions` target (Phase 316.7, conformance:ios
    /// rule aa): the three words always, in the order show, group, sort, then
    /// the agent and the machine only when a filter is set, then (Phase 381,
    /// D20) the joins' word only when it is asked, every value through
    /// `queryValue`, so the door reads back the bytes signed here. A query
    /// with no `with` is build 13's target, byte for byte.
    static func sessionsTarget(_ query: SessionsQuery) -> String {
        var target = "/v1/sessions?show=\(queryValue(query.show.rawValue))"
            + "&group=\(queryValue(query.group.rawValue))"
            + "&sort=\(queryValue(query.sort.rawValue))"
        if let agent = query.agent { target += "&agent=\(queryValue(agent))" }
        if let machine = query.machine { target += "&machine=\(queryValue(machine))" }
        if let with = query.with { target += "&with=\(queryValue(with.rawValue))" }
        return target
    }

    static func turnsTarget(_ sessionId: String, limit: Int, to: Int?) -> String {
        var target = "/v1/turns?id=\(queryValue(sessionId))&limit=\(max(1, limit))"
        if let to { target += "&to=\(to)" }
        return target
    }

    /// Every byte but the RFC 3986 unreserved set, percent-encoded with
    /// uppercase hex. The door's WHATWG URL parser leaves a `%XX` alone and
    /// encodes nothing in this set, so `url.pathname + url.search` on the Mac
    /// is byte for byte the target signed here.
    static func queryValue(_ value: String) -> String {
        let digits = Array("0123456789ABCDEF".utf8)
        var out = [UInt8]()
        for byte in value.utf8 {
            switch byte {
            case UInt8(ascii: "A")...UInt8(ascii: "Z"),
                 UInt8(ascii: "a")...UInt8(ascii: "z"),
                 UInt8(ascii: "0")...UInt8(ascii: "9"),
                 UInt8(ascii: "-"), UInt8(ascii: "."), UInt8(ascii: "_"), UInt8(ascii: "~"):
                out.append(byte)
            default:
                out.append(UInt8(ascii: "%"))
                out.append(digits[Int(byte >> 4)])
                out.append(digits[Int(byte & 0x0f)])
            }
        }
        return String(decoding: out, as: UTF8.self)
    }

    // MARK: The exchange

    /// A signed read. On a kept `line` (the Screen's poll, Phase 337), a read
    /// whose REUSED connection ended before a byte of an answer is asked once
    /// more, freshly signed, on a new connection: the door closes an idle
    /// connection at its own time, and a read changes nothing on the Mac.
    private func signedGet<T: Decodable>(_ type: T.Type, target: String, door: PairedDoor, line: DoorLine? = nil) async throws -> T {
        // A paired read ALWAYS presents the phone's identity (conformance:ios t).
        let first = try await connect(
            method: "GET", target: target, headers: try readHeaders(target, door: door), body: nil,
            door: door.endpoint, identity: door.identity, limits: limits, write: false, line: line
        )
        guard line != nil, first.reused, case .failure(let failure) = first.result,
              failure as? DoorFailure == .closedBeforeAnswer else {
            return try Self.decode(type, from: try first.result.get())
        }
        let again = try await connect(
            method: "GET", target: target, headers: try readHeaders(target, door: door), body: nil,
            door: door.endpoint, identity: door.identity, limits: limits, write: false, line: line
        )
        return try Self.decode(type, from: try again.result.get())
    }

    /// A read's four signature headers, with a fresh nonce and the clock now.
    private func readHeaders(_ target: String, door: PairedDoor) throws -> [(name: String, value: String)] {
        do {
            return try door.signer.headers(
                method: "GET",
                target: target,
                timestamp: DoorSignature.timestamp(clock()),
                nonce: DoorSignature.freshNonce()
            )
        } catch {
            throw DoorFailure.notPaired
        }
    }

    /// The one write path (build/p317/SPEC.md section 5.8.1, widened by
    /// build/p318/SPEC.md section 5.7.1 and build/p337/SPEC.md section 5.8.2):
    /// a write id, the body with sorted keys, the signature over `POST`, the
    /// path and the body, and the phone's identity presented. Called by `end`,
    /// `choose`, `say`, `keys`, since Phase 346 `start`, since Phase 348
    /// `remove` and `paste`, and since Phase 349 `rename` alone, once per
    /// press, and never in a loop: nothing retries a write. It answers how the
    /// exchange ended (`PostEnd`), which each verb reads as its own result. A keys write goes on the Screen's kept `line`,
    /// which carries it only while idle under 4 s (`DoorLine`), and is never
    /// sent again on another.
    ///
    /// THE ID. `end`, `choose`, `keys`, `remove`, `paste` and `rename` always pass nil, and so do a new
    /// message and a new start: `WriteId.fresh()` makes one here. The ids that
    /// are ever handed in are a message's or a start's whose answer did not
    /// come (Revision R13, build/p346/SPEC.md D17), used as they are when well
    /// formed; anything else gets a fresh one.
    private func signedPost(route: WriteRoute, door: PairedDoor, limits: DoorLimits, write kept: String?, line: DoorLine? = nil) async -> PostEnd {
        // Not one id per phone or per session: one per call, kept only by a
        // say whose answer did not come.
        let id: String
        if let kept, WriteId.isWellFormed(kept) {
            id = kept
        } else {
            guard let minted = WriteId.fresh() else { return .notSent(.notPaired, write: nil) }
            id = minted
        }
        let body: Data
        let headers: [(name: String, value: String)]
        do {
            let encoder = JSONEncoder()
            encoder.outputFormatting = [.sortedKeys]
            switch route {
            case .end(let session, let batch):
                body = try encoder.encode(EndBody(batch: batch, session: session, write: id))
            case .choose(let session, let question, let mark, let marker):
                body = try encoder.encode(ChooseBody(mark: mark, marker: marker, question: question, session: session, write: id))
            case .say(let session, let text):
                body = try encoder.encode(SayBody(session: session, text: text, write: id))
            case .keys(let session, let keys, let turn, let dialog):
                body = try encoder.encode(KeysBody(dialog: dialog, keys: keys, session: session, turn: turn, write: id))
            case .start(let project, let agent):
                body = try encoder.encode(StartBody(agent: agent, project: project, write: id))
            case .remove(let session):
                body = try encoder.encode(RemoveBody(session: session, write: id))
            case .paste(let session, let text, let turn, let dialog):
                body = try encoder.encode(PasteBody(dialog: dialog, session: session, text: text, turn: turn, write: id))
            case .rename(let session, let name):
                body = try encoder.encode(RenameBody(name: name, session: session, write: id))
            }
            headers = try door.signer.headers(
                method: "POST",
                target: route.target,
                body: body,
                timestamp: DoorSignature.timestamp(clock()),
                nonce: DoorSignature.freshNonce()
            )
        } catch {
            return .notSent(.notPaired, write: id)
        }
        // A write presents the phone's identity too (conformance:ios t).
        let ended: ExchangeEnd
        do {
            ended = try await connect(
                method: "POST", target: route.target, headers: headers, body: body,
                door: door.endpoint, identity: door.identity, limits: limits, write: true, line: line
            )
        } catch {
            // Nothing was dialled, so nothing was handed.
            return .notSent(error as? DoorFailure ?? .notPaired, write: id)
        }
        return .ended(ended, write: id)
    }

    /// One request over one new connection, one answer under the caps, or a
    /// `DoorFailure`. Every read and `POST /pair` reach the network through
    /// here. `identity` is nil for `POST /pair` alone.
    func exchange(
        method: String,
        target: String,
        headers: [(name: String, value: String)],
        body: Data?,
        door: DoorEndpoint,
        identity: ClientIdentity?
    ) async throws -> DoorReply {
        let ended = try await connect(
            method: method, target: target, headers: headers, body: body,
            door: door, identity: identity, limits: limits, write: false, line: nil
        )
        return try ended.result.get()
    }

    /// The connection under every exchange: the request built, the door
    /// routed, and one exchange run on a line: the kept `line` the Screen
    /// handed in, or a line for this one request (`DoorLine.once()`), which
    /// says `Connection: close`. It throws only for what fails BEFORE a
    /// connection is made; once one is, its end says whether the request's
    /// bytes were handed to it, which is what a write's result is classified
    /// by.
    private func connect(
        method: String,
        target: String,
        headers: [(name: String, value: String)],
        body: Data?,
        door: DoorEndpoint,
        identity: ClientIdentity?,
        limits: DoorLimits,
        write: Bool,
        line kept: DoorLine?
    ) async throws -> ExchangeEnd {
        let line = kept ?? DoorLine.once()
        guard let request = DoorHTTP.request(
            method: method, target: target, name: door.name, port: door.port, headers: headers, body: body, keepAlive: line.keeps
        ) else { throw DoorFailure.notPaired }
        let route: DoorRoute
        do {
            route = try transport.route(to: door)
        } catch let failure as DoorFailure {
            throw failure
        } catch {
            throw DoorFailure.notPaired
        }
        guard (1...65535).contains(route.port) else { throw DoorFailure.notPaired }
        if Task.isCancelled { throw DoorFailure.cancelled }
        let to = LineTarget(host: route.host, port: route.port, serverName: door.name, pin: door.pin, presents: identity?.identity)
        return await line.run(request, to: to, identity: identity, limits: limits, write: write)
    }

    /// The TLS the door is spoken to with: 1.3 at the least, the door's NAME
    /// as SNI, a verify block that completes true ONLY for the pinned key, and
    /// the phone's identity when it has one. `onPinRefused` is called on
    /// `queue` when the leaf is not the pinned key.
    static func parameters(
        serverName: String,
        pin: String,
        identity: ClientIdentity?,
        queue: DispatchQueue,
        onPinRefused: @escaping @Sendable () -> Void
    ) throws -> NWParameters {
        let tls = NWProtocolTLS.Options()
        let options = tls.securityProtocolOptions
        sec_protocol_options_set_min_tls_protocol_version(options, .TLSv13)
        sec_protocol_options_set_tls_server_name(options, serverName)
        sec_protocol_options_set_verify_block(options, { _, trust, complete in
            let matched = DoorPin.matches(sec_trust_copy_ref(trust).takeRetainedValue(), pin: pin)
            if !matched { onPinRefused() }
            complete(matched)
        }, queue)
        if let identity {
            guard let presented = sec_identity_create(identity.identity) else { throw DoorFailure.notPaired }
            sec_protocol_options_set_local_identity(options, presented)
        }
        let parameters = NWParameters(tls: tls, tcp: NWProtocolTCP.Options())
        // No system proxy between the phone and the door.
        parameters.preferNoProxies = true
        return parameters
    }

    /// 200 decodes, 404 is the door's one refusal, anything else is a status
    /// it never sends. A body that is not the shape refuses whole.
    static func decode<T: Decodable>(_ type: T.Type, from reply: DoorReply) throws -> T {
        switch reply.status {
        case 200:
            break
        case 404:
            throw DoorFailure.refused
        default:
            throw DoorFailure.unexpectedStatus(reply.status)
        }
        do {
            return try JSONDecoder().decode(type, from: reply.body)
        } catch {
            throw DoorFailure.malformed
        }
    }

    /// A connection's error as a failure. `ready` is whether the handshake had
    /// finished, `pinRefused` whether the verify block refused the leaf, and
    /// `answered` whether a byte of the answer had arrived.
    static func failure(for error: NWError, ready: Bool, pinRefused: Bool, answered: Bool) -> DoorFailure {
        if pinRefused { return .wrongKey }
        switch error {
        case .dns:
            return .nameNotFound
        case .tls(let status):
            return .unreachable(code: Int(status))
        case .posix(let code):
            if ready && !answered && (code == .ECONNRESET || code == .EPIPE || code == .ENOTCONN) {
                return .closedBeforeAnswer
            }
            return .unreachable(code: Int(code.rawValue))
        default:
            // Wi-Fi Aware (iOS 26) and anything a later SDK adds.
            return .unreachable(code: 0)
        }
    }
}

// MARK: - The writes (Phase 317, and Phase 318's two)

/// Which write, and what it carries. A write's target is its path alone.
enum WriteRoute: Equatable, Sendable {
    case end(session: String, batch: Bool)
    /// Phase 318: one option of a question, by the id and mark it was shown.
    case choose(session: String, question: String, mark: String, marker: String)
    /// Phase 318: one message, exactly the words given.
    case say(session: String, text: String)
    /// Phase 337: one batch of keys, with the question id and the window's
    /// mark of the picture they were typed against.
    case keys(session: String, keys: [KeyItem], turn: String, dialog: String?)
    /// Phase 346: one session, in a project the Mac offered, with an agent
    /// installed there. Two ids, and nothing else.
    case start(project: String, agent: String)
    /// Phase 348: remove ONE session that has ended. Its id, and nothing else.
    case remove(session: String)
    /// Phase 348: one paste of his clipboard's text, with the question id and
    /// the window's mark of the picture he pasted against.
    case paste(session: String, text: String, turn: String, dialog: String?)
    /// Phase 349: rename ONE session to the name he typed. Its id and the
    /// name, and nothing else.
    case rename(session: String, name: String)

    var target: String {
        switch self {
        case .end: DoorClient.endTarget
        case .choose: DoorClient.chooseTarget
        case .say: DoorClient.sayTarget
        case .keys: DoorClient.keysTarget
        case .start: DoorClient.startTarget
        case .remove: DoorClient.removeTarget
        case .paste: DoorClient.pasteTarget
        case .rename: DoorClient.renameTarget
        }
    }

    /// The verb a session write's answer must name. Nil for a start, a remove,
    /// a paste and a rename, whose answers are shapes of their own (Phase 346,
    /// 348, 349) and whose classifiers (`StartResult.of`, `RemoveResult.of`,
    /// `PasteResult.of`, `RenameResult.of`) read their own verbs and never this
    /// one.
    var verb: PocketWriteAnswer.Verb? {
        switch self {
        case .end: .end
        case .choose: .choose
        case .say: .say
        case .keys: .keys
        case .start, .remove, .paste, .rename: nil
        }
    }
}

/// `POST /v1/end`'s body: exactly these three keys, which the Mac reads
/// strictly (an unknown or missing key refuses the body whole). Encoded with
/// sorted keys, so its bytes are `{"batch":…,"session":"…","write":"…"}`.
struct EndBody: Encodable, Sendable {
    let batch: Bool
    let session: String
    let write: String
}

/// `POST /v1/choose`'s body (Phase 318): exactly these five keys, read
/// strictly by the Mac (`mark,marker,question,session,write`). `question` is
/// the id main minted and `mark` the reply's mark, both echoed as the session
/// answer gave them; `marker` is the option's own number. Encoded with sorted
/// keys.
struct ChooseBody: Encodable, Sendable {
    let mark: String
    let marker: String
    let question: String
    let session: String
    let write: String
}

/// `POST /v1/say`'s body (Phase 318): exactly these three keys
/// (`session,text,write`). `text` is his words exactly as typed, never
/// trimmed or rewritten; Swift's encoder writes `/` as `\/`, which the Mac's
/// JSON parse reads back, and the door's 32,768-byte cap holds the worst it
/// writes for a 4,096-byte message (build/p318/SPEC.md section 5.1.3).
struct SayBody: Encodable, Sendable {
    let session: String
    let text: String
    let write: String
}

/// `POST /v1/keys`'s body (Phase 337, D17): exactly these five keys
/// (`dialog,keys,session,turn,write`), read strictly by the Mac. `keys` is 1
/// to 64 items, each `{"t":…}` or `{"k":…}`; `turn` and `dialog` are the
/// picture's own, echoed; and NOTHING HERE IS A SIZE: the phone never sizes a
/// session on the Mac (his ruling 2, conformance:ios rule ah). `dialog` is
/// written as `null` when the picture had none, because the Mac reads the key
/// as always present. Encoded with sorted keys.
struct KeysBody: Encodable, Sendable {
    let dialog: String?
    let keys: [KeyItem]
    let session: String
    let turn: String
    let write: String

    enum CodingKeys: String, CodingKey { case dialog, keys, session, turn, write }

    func encode(to encoder: Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(dialog, forKey: .dialog)
        try c.encode(keys, forKey: .keys)
        try c.encode(session, forKey: .session)
        try c.encode(turn, forKey: .turn)
        try c.encode(write, forKey: .write)
    }
}

/// `POST /v1/start`'s body (Phase 346, D6): exactly these three keys
/// (`agent,project,write`), read strictly by the Mac, which refuses any other
/// key, an agent that is not one of its compiled launchable ids and a project
/// id that is not 1 to 64 of `[A-Za-z0-9-]`, all before its ledger. `project`
/// and `agent` are the ids the offer carried, sent back verbatim. No path,
/// flag, name, login or machine: nothing on the phone chooses one. Encoded
/// with sorted keys.
struct StartBody: Encodable, Sendable {
    let agent: String
    let project: String
    let write: String
}

/// `POST /v1/remove`'s body (Phase 348, D28): exactly these two keys
/// (`session,write`), read strictly by the Mac, which refuses any other key.
/// No batch: no Mac batch removes (conformance:manager T8). Encoded with
/// sorted keys.
struct RemoveBody: Encodable, Sendable {
    let session: String
    let write: String
}

/// `POST /v1/paste`'s body (Phase 348, D28): exactly these five keys
/// (`dialog,session,text,turn,write`), read strictly by the Mac. `text` is his
/// clipboard's text exactly as it was read, never trimmed or rewritten, which
/// the Mac takes as it is (at most 16,384 bytes of UTF-8, refused whole above
/// that and never split, D29); `turn` and `dialog` are the picture's own at
/// his press, echoed, so the Mac's question lock compares the picture he
/// pasted against (D31). `dialog` is written as `null` when the picture had
/// none, because the Mac reads the key as always present. Nothing here is a
/// size: the phone never sizes the Mac. Encoded with sorted keys.
struct PasteBody: Encodable, Sendable {
    let dialog: String?
    let session: String
    let text: String
    let turn: String
    let write: String

    enum CodingKeys: String, CodingKey { case dialog, session, text, turn, write }

    func encode(to encoder: Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(dialog, forKey: .dialog)
        try c.encode(session, forKey: .session)
        try c.encode(text, forKey: .text)
        try c.encode(turn, forKey: .turn)
        try c.encode(write, forKey: .write)
    }
}

/// `POST /v1/rename`'s body (Phase 349, build/p349/SPEC.md §4.2, D6): exactly
/// these three keys (`name,session,write`), read strictly by the Mac, which
/// refuses any other key. `name` is the field's text exactly as he typed it,
/// never trimmed or rewritten here: the Mac trims it as its own sheet does and
/// judges it by its own rule, and the answer says the name it stored. No old
/// name and no lock: the last rename wins, as between two Mac windows (D6).
/// Encoded with sorted keys; Swift's encoder writes `/` as `\/`, which the
/// Mac's JSON parse reads back, and the door's 2,048-byte cap holds the worst
/// it writes for a 120-unit name.
struct RenameBody: Encodable, Sendable {
    let name: String
    let session: String
    let write: String
}

/// A write's id: 128 bits from the system's random source, as 32 lowercase
/// hex. One per call and never reused for another write, so a press is a new
/// id and the Mac's ledger answers a repeat of an id with its first answer.
/// The one id ever sent twice is a message's whose answer did not come, sent
/// again with the same words (`SentWrite`, Screens/Reply.swift `KeptSay`).
enum WriteId {
    static let byteCount = 16
    static let hexCount = 32

    /// A fresh id, or nil when the system would not give random bytes, in
    /// which case nothing is sent.
    static func fresh() -> String? {
        var bytes = [UInt8](repeating: 0, count: byteCount)
        guard SecRandomCopyBytes(kSecRandomDefault, byteCount, &bytes) == errSecSuccess else { return nil }
        return Hex.encode(bytes)
    }

    /// 32 characters of `0-9a-f`, read one character at a time.
    static func isWellFormed(_ text: String) -> Bool {
        text.utf8.count == hexCount && text.utf8.allSatisfy { byte in
            switch byte {
            case UInt8(ascii: "0")...UInt8(ascii: "9"), UInt8(ascii: "a")...UInt8(ascii: "f"): true
            default: false
            }
        }
    }
}

/// What is TRUE of one write once it ended (build/p317/SPEC.md section 5.8.1).
/// Never retried, whatever it is.
enum WriteResult: Equatable, Sendable {
    /// 200, and the answer echoed the id this write carried (or `""` with
    /// `refused` `malformed`, the one answer the Mac makes when it could not
    /// read an id at all). What the Mac decided, in its own words.
    case answered(PocketWriteAnswer)
    /// 404: the door's own refusal, made before anything was acted on.
    case notTaken
    /// The bytes were handed to the connection and no answer this build can
    /// read came back: the Mac may have acted, once, and the phone reads again.
    case noAnswer
    /// It failed BEFORE its bytes were handed, so the Mac saw none of it.
    /// `.cancelled` is a write WITHHELD because the app left the screen.
    case notSent(DoorFailure)

    /// The write was withheld when the app left: never sent.
    var withheld: Bool {
        self == .notSent(.cancelled)
    }

    /// One exchange's end, read as a write's result. Classified by `handed`:
    /// a failure before the bytes were handed is `notSent`, after it
    /// `noAnswer`. A 200 is an answer only when its verb is this write's and
    /// it echoes the id this write carried.
    static func of(_ end: ExchangeEnd, verb: PocketWriteAnswer.Verb?, sent: String) -> WriteResult {
        switch end.result {
        case .failure(let error):
            guard end.handed else { return .notSent(error as? DoorFailure ?? .notPaired) }
            return .noAnswer
        case .success(let reply):
            switch reply.status {
            case 200:
                guard let answer = try? JSONDecoder().decode(PocketWriteAnswer.self, from: reply.body),
                      answer.verb == verb,
                      answer.write == sent || answer.echoesNoId else { return .noAnswer }
                return .answered(answer)
            case 404:
                return .notTaken
            default:
                return .noAnswer
            }
        }
    }
}

extension PocketWriteAnswer {
    /// The one answer that may carry an empty echo: the Mac could read no
    /// write id in the body, refused it `malformed`, and did nothing.
    var echoesNoId: Bool {
        write.isEmpty && outcome == .refused && reason == .malformed
    }
}

/// What one write came to, and the id it went with (Phase 318, Revision
/// R13). `say` answers this rather than a bare `WriteResult`, because a
/// message whose answer did not come is sent again under the SAME id, and
/// `.noAnswer` carries none: the reply model keeps `write` beside his words.
/// `write` is nil only when no id could be made, so nothing was sent.
struct SentWrite: Equatable, Sendable {
    let result: WriteResult
    let write: String?
}

/// How the one write path ended, before a verb reads it (Phase 346): it
/// failed before its bytes could be handed, so nothing was sent, or a
/// connection ran and its end says whether they were. Each verb reads it as
/// its own result: a session write as `WriteResult`, a start as
/// `StartResult`. `write` is the id it went with, nil only when none could
/// be made.
enum PostEnd: Sendable {
    case notSent(DoorFailure, write: String?)
    case ended(ExchangeEnd, write: String)

    /// A session write's result (Phase 317's `WriteResult.of`), read
    /// against the verb its route names.
    func asWrite(verb: PocketWriteAnswer.Verb?) -> SentWrite {
        switch self {
        case .notSent(let failure, let write):
            SentWrite(result: .notSent(failure), write: write)
        case .ended(let end, let write):
            SentWrite(result: WriteResult.of(end, verb: verb, sent: write), write: write)
        }
    }

    /// A start's result (Phase 346's `StartResult.of`).
    var asStart: SentStart {
        switch self {
        case .notSent(let failure, let write):
            SentStart(result: .notSent(failure), write: write)
        case .ended(let end, let write):
            SentStart(result: StartResult.of(end, sent: write), write: write)
        }
    }

    /// A Remove's result (Phase 348's `RemoveResult.of`). No id is handed
    /// back: none is kept.
    var asRemove: RemoveResult {
        switch self {
        case .notSent(let failure, _):
            .notSent(failure)
        case .ended(let end, let write):
            RemoveResult.of(end, sent: write)
        }
    }

    /// A paste's result (Phase 348's `PasteResult.of`). No id is handed back:
    /// a paste is never sent again.
    var asPaste: PasteResult {
        switch self {
        case .notSent(let failure, _):
            .notSent(failure)
        case .ended(let end, let write):
            PasteResult.of(end, sent: write)
        }
    }

    /// A rename's result (Phase 349's `RenameResult.of`). No id is handed
    /// back: none is kept (D9).
    var asRename: RenameResult {
        switch self {
        case .notSent(let failure, _):
            .notSent(failure)
        case .ended(let end, let write):
            RenameResult.of(end, sent: write)
        }
    }
}

/// What is TRUE of one start once it ended (Phase 346, D25), classified
/// exactly as `WriteResult` is. Never retried, whatever it is.
enum StartResult: Equatable, Sendable {
    /// 200, and the answer named the start and echoed the id this start
    /// carried (or `""` with `refused` `malformed`): what the Mac decided, in
    /// its own words, and on `done` the session it made.
    case answered(PocketStartAnswer)
    /// 404: the door's own refusal, made before anything was started.
    case notTaken
    /// The bytes were handed to the connection and no answer this build can
    /// read came back: the Mac may have started the session, once.
    case noAnswer
    /// It failed BEFORE its bytes were handed, so the Mac saw none of it.
    /// `.cancelled` is a start WITHHELD because the app left.
    case notSent(DoorFailure)

    /// The start was withheld when the app left: never sent.
    var withheld: Bool {
        self == .notSent(.cancelled)
    }

    /// One exchange's end, read as a start's result. Classified by `handed`:
    /// a failure before the bytes were handed is `notSent`, after it
    /// `noAnswer`. A 200 is an answer only when it names the start and echoes
    /// the id this start carried.
    static func of(_ end: ExchangeEnd, sent: String) -> StartResult {
        switch end.result {
        case .failure(let error):
            guard end.handed else { return .notSent(error as? DoorFailure ?? .notPaired) }
            return .noAnswer
        case .success(let reply):
            switch reply.status {
            case 200:
                guard let answer = try? JSONDecoder().decode(PocketStartAnswer.self, from: reply.body),
                      answer.verb == "start",
                      answer.write == sent || answer.echoesNoId else { return .noAnswer }
                return .answered(answer)
            case 404:
                return .notTaken
            default:
                return .noAnswer
            }
        }
    }
}

/// What one start came to, and the id it went with (Phase 346, D17): a start
/// whose answer did not come is sent again under the SAME id on his next
/// press of Try again, so the Mac answers what it recorded and starts nothing
/// twice. `write` is nil only when no id could be made, so nothing was sent.
struct SentStart: Equatable, Sendable {
    let result: StartResult
    let write: String?
}

/// What is TRUE of one Remove once it ended (Phase 348, D55), classified
/// exactly as `StartResult` is. Never retried, and no id is kept: a new press
/// is a new write id, and a repeat of a Remove that landed answers `gone`.
enum RemoveResult: Equatable, Sendable {
    /// 200, and the answer named the remove and echoed the id this write
    /// carried (or `""` with `refused` `malformed`): what the Mac decided, in
    /// its own words.
    case answered(PocketRemoveAnswer)
    /// 404: the door's own refusal, made before anything was removed. A Mac
    /// whose Allow of `remove` waits answers so before the body.
    case notTaken
    /// The bytes were handed to the connection and no answer this build can
    /// read came back: the Mac may have removed the session, once.
    case noAnswer
    /// It failed BEFORE its bytes were handed, so the Mac saw none of it.
    /// `.cancelled` is a Remove WITHHELD because the app left.
    case notSent(DoorFailure)

    /// The Remove was withheld when the app left: never sent.
    var withheld: Bool {
        self == .notSent(.cancelled)
    }

    /// One exchange's end, read as a Remove's result. Classified by `handed`:
    /// a failure before the bytes were handed is `notSent`, after it
    /// `noAnswer`. A 200 is an answer only when it names the remove and
    /// echoes the id this write carried.
    static func of(_ end: ExchangeEnd, sent: String) -> RemoveResult {
        switch end.result {
        case .failure(let error):
            guard end.handed else { return .notSent(error as? DoorFailure ?? .notPaired) }
            return .noAnswer
        case .success(let reply):
            switch reply.status {
            case 200:
                guard let answer = try? JSONDecoder().decode(PocketRemoveAnswer.self, from: reply.body),
                      answer.verb == "remove",
                      answer.write == sent || answer.echoesNoId else { return .noAnswer }
                return .answered(answer)
            case 404:
                return .notTaken
            default:
                return .noAnswer
            }
        }
    }
}

/// What is TRUE of one paste once it ended (Phase 348, D54), classified
/// exactly as `StartResult` is. Never retried and never split: the key sender
/// sends a paste once, and a new paste is a new write id.
enum PasteResult: Equatable, Sendable {
    /// 200, and the answer named the paste and echoed the id this write
    /// carried (or `""` with `refused` `malformed`).
    case answered(PocketPasteAnswer)
    /// 404: the door's own refusal, made before anything was pasted. A Mac
    /// whose Allow of `paste` waits answers so before the body.
    case notTaken
    /// The bytes were handed to the connection and no answer this build can
    /// read came back: the Mac may have pasted it, once.
    case noAnswer
    /// It failed BEFORE its bytes were handed, so the Mac saw none of it.
    /// `.cancelled` is a paste WITHHELD because the app left.
    case notSent(DoorFailure)

    /// The paste was withheld when the app left: never sent.
    var withheld: Bool {
        self == .notSent(.cancelled)
    }

    /// One exchange's end, read as a paste's result. Classified by `handed`,
    /// and a 200 is an answer only when it names the paste and echoes the id
    /// this write carried.
    static func of(_ end: ExchangeEnd, sent: String) -> PasteResult {
        switch end.result {
        case .failure(let error):
            guard end.handed else { return .notSent(error as? DoorFailure ?? .notPaired) }
            return .noAnswer
        case .success(let reply):
            switch reply.status {
            case 200:
                guard let answer = try? JSONDecoder().decode(PocketPasteAnswer.self, from: reply.body),
                      answer.verb == "paste",
                      answer.write == sent || answer.echoesNoId else { return .noAnswer }
                return .answered(answer)
            case 404:
                return .notTaken
            default:
                return .noAnswer
            }
        }
    }
}

/// What is TRUE of one rename once it ended (Phase 349, build/p349/SPEC.md
/// §4.4 step 2), classified EXACTLY as `RemoveResult` is. Never retried, and
/// no id is kept: a new press is a new write id, and the same name twice holds
/// one name (D9).
enum RenameResult: Equatable, Sendable {
    /// 200, and the answer named the rename and echoed the id this write
    /// carried (or `""` with `refused` `malformed`): what the Mac decided, in
    /// its own words, and on `done` the name it stored.
    case answered(PocketRenameAnswer)
    /// 404: the door's own refusal, made before anything was renamed. A Mac
    /// whose Allow of `rename` waits answers so before the body.
    case notTaken
    /// The bytes were handed to the connection and no answer this build can
    /// read came back: the Mac may have renamed the session, once.
    case noAnswer
    /// It failed BEFORE its bytes were handed, so the Mac saw none of it.
    /// `.cancelled` is a rename WITHHELD because the app left.
    case notSent(DoorFailure)

    /// The rename was withheld when the app left: never sent.
    var withheld: Bool {
        self == .notSent(.cancelled)
    }

    /// One exchange's end, read as a rename's result. Classified by `handed`:
    /// a failure before the bytes were handed is `notSent`, after it
    /// `noAnswer`. A 200 is an answer only when it names the rename and
    /// echoes the id this write carried.
    static func of(_ end: ExchangeEnd, sent: String) -> RenameResult {
        switch end.result {
        case .failure(let error):
            guard end.handed else { return .notSent(error as? DoorFailure ?? .notPaired) }
            return .noAnswer
        case .success(let reply):
            switch reply.status {
            case 200:
                guard let answer = try? JSONDecoder().decode(PocketRenameAnswer.self, from: reply.body),
                      answer.verb == "rename",
                      answer.write == sent || answer.echoesNoId else { return .noAnswer }
                return .answered(answer)
            case 404:
                return .notTaken
            default:
                return .noAnswer
            }
        }
    }
}

// MARK: - The pin

/// The QR's `fp`, computed the phone's way from the leaf the door served.
enum DoorPin {
    /// sha256 over the leaf's P-256 SubjectPublicKeyInfo, base64url. Nil for
    /// a key that is not P-256, because the door's never is (`tls.ts`) and a
    /// pin over anything else would be a hash of a guess.
    static func of(_ certificate: SecCertificate) -> String? {
        guard let key = SecCertificateCopyKey(certificate), let spki = SPKI.p256(key) else { return nil }
        return Base64URL.encode(Data(SHA256.hash(data: spki)))
    }

    /// Does the leaf of this trust carry the pinned key?
    static func matches(_ trust: SecTrust, pin: String) -> Bool {
        guard let chain = SecTrustCopyCertificateChain(trust) as? [SecCertificate],
              let leaf = chain.first,
              let found = of(leaf) else { return false }
        return found == pin
    }
}

// MARK: - HTTP/1.1, by hand and bounded

/// The request the phone writes and the answer it reads, with no HTTP library
/// between them: one request, one answer, then the connection is closed, or,
/// on the Screen's kept lines alone (Phase 337), kept for the next request.
enum DoorHTTP {
    /// The most bytes the answer's head may take, and its most lines.
    static let headCap = 16 * 1024
    static let headLineCap = 64
    /// Digits a length may have: far past 2 MiB, and far short of overflow.
    static let lengthDigitsCap = 16

    static let version = "HTTP/1.1"
    static let lineEnd = "\r\n"
    static let headEnd = Data("\r\n\r\n".utf8)

    /// Header names as the phone writes them. The door reads names in any case.
    enum Name {
        static let host = "Host"
        static let contentType = "Content-Type"
        static let contentLength = "Content-Length"
        static let connection = "Connection"
    }

    /// Header names as the phone reads them, lowercased.
    enum Read {
        static let contentLength = "content-length"
        static let contentType = "content-type"
        static let transferEncoding = "transfer-encoding"
        /// Phase 337: an answer saying `close` closes a kept line.
        static let connection = "connection"
    }

    static let json = "application/json"
    static let close = "close"
    /// Written only by a kept line's request (`DoorLine`, Phase 337).
    static let keepAlive = "keep-alive"

    /// The request's bytes, or nil when any part of it could not be written
    /// as one line of plain ASCII. `Connection: close`, except on a kept line
    /// (`keepAlive`), which asks the door to keep the connection.
    static func request(
        method: String,
        target: String,
        name: String,
        port: Int,
        headers: [(name: String, value: String)],
        body: Data?,
        keepAlive: Bool = false
    ) -> Data? {
        guard isToken(method), isTarget(target), isFieldValue(name) else { return nil }
        var lines = ["\(method) \(target) \(version)", "\(Name.host): \(name):\(port)"]
        for header in headers {
            guard isToken(header.name), isFieldValue(header.value) else { return nil }
            lines.append("\(header.name): \(header.value)")
        }
        if let body {
            lines.append("\(Name.contentType): \(json)")
            lines.append("\(Name.contentLength): \(body.count)")
        }
        lines.append("\(Name.connection): \(keepAlive ? Self.keepAlive : close)")
        var out = Data((lines.joined(separator: lineEnd) + lineEnd + lineEnd).utf8)
        if let body { out.append(body) }
        return out
    }

    /// An absolute path and query: no fragment, no space, no control byte and
    /// nothing outside printable ASCII, so it cannot become another request.
    static func isTarget(_ text: String) -> Bool {
        text.hasPrefix("/") && !text.hasPrefix("//") && !text.contains("#")
            && !text.utf8.contains(where: { $0 <= 0x20 || $0 >= 0x7f })
    }

    /// A header value the phone writes: printable ASCII, no line break.
    static func isFieldValue(_ text: String) -> Bool {
        !text.isEmpty && text.utf8.allSatisfy { $0 >= 0x21 && $0 <= 0x7e }
    }

    /// An RFC 9110 token: a method or a header name.
    static func isToken(_ text: String) -> Bool {
        !text.isEmpty && text.utf8.allSatisfy { byte in
            switch byte {
            case UInt8(ascii: "A")...UInt8(ascii: "Z"), UInt8(ascii: "a")...UInt8(ascii: "z"),
                 UInt8(ascii: "0")...UInt8(ascii: "9"):
                return true
            default:
                return Array("!#$%&'*+-.^_`|~".utf8).contains(byte)
            }
        }
    }

    /// A `Content-Length` value: digits only, a count `DoorNumber` holds, or
    /// nil.
    static func length(_ text: String) -> Int? {
        guard (1...lengthDigitsCap).contains(text.utf8.count),
              text.utf8.allSatisfy({ $0 >= UInt8(ascii: "0") && $0 <= UInt8(ascii: "9") }),
              let number = Int(text), DoorNumber.isCount(number) else { return nil }
        return number
    }
}

/// The answer, read as its bytes arrive. Every refusal is a `DoorFailure` the
/// moment the bytes make it one; nothing half-read is ever handed on.
struct DoorResponseReader: Sendable {
    let cap: Int
    private var head = Data()
    private var headRead = false
    private var status = 0
    private var expected = 0
    private var body = Data()
    /// Whether a byte of the answer arrived at all.
    private(set) var answered = false
    /// Whether the answer said `Connection: close`, which closes a kept line
    /// (Phase 337).
    private(set) var closes = false

    init(cap: Int) {
        self.cap = cap
    }

    /// The head is read, and the body holds exactly the declared length.
    var isComplete: Bool {
        headRead && body.count == expected
    }

    /// More bytes. Throws as soon as they cannot be the door's answer.
    mutating func feed(_ chunk: Data) throws {
        guard !chunk.isEmpty else { return }
        answered = true
        guard headRead else {
            head.append(chunk)
            guard let end = head.range(of: DoorHTTP.headEnd) else {
                if head.count > DoorHTTP.headCap { throw DoorFailure.malformed }
                return
            }
            if end.lowerBound > DoorHTTP.headCap { throw DoorFailure.malformed }
            let rest = Data(head[end.upperBound...])
            try readHead(Data(head[head.startIndex..<end.lowerBound]))
            headRead = true
            head = Data()
            try take(rest)
            return
        }
        try take(chunk)
    }

    /// The answer once the connection ended: whole, or a failure.
    func finish() throws -> DoorReply {
        guard answered else { throw DoorFailure.closedBeforeAnswer }
        guard headRead, body.count == expected else { throw DoorFailure.malformed }
        return DoorReply(status: status, body: body)
    }

    private mutating func take(_ chunk: Data) throws {
        body.append(chunk)
        // More than the door said it would send is not the door.
        if body.count > expected { throw DoorFailure.malformed }
    }

    private mutating func readHead(_ bytes: Data) throws {
        // Printable ASCII, tabs and line ends: a head is nothing else.
        guard bytes.allSatisfy({ $0 == 0x09 || $0 == 0x0d || $0 == 0x0a || ($0 >= 0x20 && $0 <= 0x7e) }),
              let text = String(data: bytes, encoding: .ascii) else { throw DoorFailure.malformed }
        let lines = text.components(separatedBy: DoorHTTP.lineEnd)
        // A lone CR or LF inside a line is not a line the door wrote.
        if lines.contains(where: { $0.utf8.contains(0x0d) || $0.utf8.contains(0x0a) }) { throw DoorFailure.malformed }
        guard let statusLine = lines.first else { throw DoorFailure.malformed }
        let fields = lines.dropFirst()
        if fields.count > DoorHTTP.headLineCap { throw DoorFailure.malformed }
        let code = try Self.statusCode(statusLine)

        var found: [String: [String]] = [:]
        for line in fields {
            // No folding and no empty name.
            guard let lead = line.first, lead != " ", lead != "\t",
                  let colon = line.firstIndex(of: ":") else { throw DoorFailure.malformed }
            let name = String(line[line.startIndex..<colon])
            guard DoorHTTP.isToken(name) else { throw DoorFailure.malformed }
            let value = line[line.index(after: colon)...].trimmingCharacters(in: CharacterSet(charactersIn: " \t"))
            found[name.lowercased(), default: []].append(value)
        }
        // The door never streams (conformance:pocket C1), so any
        // Transfer-Encoding is not the door.
        if found[DoorHTTP.Read.transferEncoding] != nil { throw DoorFailure.malformed }
        // Content-Length is required, once, and a count.
        guard let lengths = found[DoorHTTP.Read.contentLength], lengths.count == 1,
              let length = DoorHTTP.length(lengths[0]) else { throw DoorFailure.malformed }
        if length > cap { throw DoorFailure.tooLarge }
        switch code {
        case 200:
            // A 200 carries JSON, and says so once.
            guard let types = found[DoorHTTP.Read.contentType], types.count == 1,
                  types[0].split(separator: ";", maxSplits: 1).first?
                      .trimmingCharacters(in: .whitespaces).lowercased() == DoorHTTP.json
            else { throw DoorFailure.malformed }
        case 404:
            break
        default:
            throw DoorFailure.unexpectedStatus(code)
        }
        status = code
        expected = length
        // `Connection: close`, in any case, alone or in a list.
        closes = (found[DoorHTTP.Read.connection] ?? []).contains { value in
            value.split(separator: ",").contains { $0.trimmingCharacters(in: .whitespaces).lowercased() == DoorHTTP.close }
        }
    }

    /// `HTTP/1.1 <three digits>` and, optionally, a space and a reason.
    private static func statusCode(_ line: String) throws -> Int {
        let prefix = "\(DoorHTTP.version) "
        guard line.hasPrefix(prefix) else { throw DoorFailure.malformed }
        let rest = line.dropFirst(prefix.utf8.count)
        let digits = rest.prefix(3)
        guard digits.utf8.count == 3,
              digits.utf8.allSatisfy({ $0 >= UInt8(ascii: "0") && $0 <= UInt8(ascii: "9") }),
              let code = Int(digits) else { throw DoorFailure.malformed }
        let reason = rest.dropFirst(3)
        guard reason.isEmpty || reason.hasPrefix(" ") else { throw DoorFailure.malformed }
        return code
    }
}

// MARK: - One exchange

/// How one exchange ended: its answer or its failure, whether the request's
/// bytes had been HANDED to the connection by then, and (Phase 337) whether it
/// went on a connection an earlier exchange had already answered on. A
/// write's result is classified by `handed` (`WriteResult.of`); a read
/// ignores it, and asks once more on a new line only when `reused` and the
/// connection ended before an answer.
struct ExchangeEnd: Sendable {
    let result: Result<DoorReply, Error>
    let handed: Bool
    var reused = false
}

// MARK: - The line: where every exchange runs (Phase 337)

/// ONE CONNECTION AT A TIME, and the one place in the app a connection is
/// made. Every exchange runs on a line. Most lines carry one request with
/// `Connection: close` and are done (`DoorLine.once()`), exactly as every
/// exchange ran before Phase 337. The Terminal holds lines that KEEP their
/// connection (build/p337/SPEC.md D25, section 5.8.2), one for its poll, one
/// for its keys and, since Phase 337.1, one for its pages and its status
/// re-reads (build/p3371/SPEC.md D30), so a read every second or two is not a
/// new mutual-TLS handshake through Funnel each time. A kept line:
///
///   - sends `Connection: keep-alive` and carries ONE exchange at a time;
///   - is reused only while it has been idle less than `freshFor` (4 s) and
///     its last exchange ended with a whole answer, to the same door, name,
///     pin and identity;
///   - CLOSES ITSELF once idle `freshFor`, by a timer and not at its next use
///     (the door's own `keepAliveTimeout` is 5 s), so a Screen at rest holds
///     one connection and leaves room under the door's four per source
///     (§Attack A12);
///   - closes on an answer that says `Connection: close`;
///   - closes on ANY byte that arrives while no request is waiting, and an
///     answer whose bytes run past its `Content-Length` is refused whole: a
///     stray byte is never read as the next answer, so a kept line cannot
///     fall out of step with the door;
///   - closes when the task waiting on its exchange is cancelled, when the
///     exchange times out or fails, and when `close()` is called (the Screen
///     going away, the app leaving).
///
/// Everything a line holds is touched only on its own serial queue, which is
/// also the queue Network.framework calls it on.
final class DoorLine: @unchecked Sendable {
    /// Seconds a kept line may sit idle and still carry a request. At this
    /// age the phone closes it itself, before the door's 5 s (D25).
    static let freshFor: TimeInterval = 4

    /// Whether this line keeps its connection after an answer.
    let keeps: Bool

    private let queue = DispatchQueue(label: "tortie.door.line")
    // Everything below is touched on `queue` alone.
    private var connection: NWConnection?
    /// What `connection` was dialled for.
    private var dialled: LineTarget?
    /// The handshake on `connection` finished.
    private var ready = false
    /// Whether the verify block refused `connection`'s leaf.
    private var refusal = PinRefusal()
    /// The one exchange under way on `connection`.
    private var current: DoorExchange?
    /// When a whole answer last ended an exchange on `connection`, which may
    /// then carry another request: nil once anything else happened.
    private var idleSince: Date?
    /// Closes the connection once it has been idle `freshFor`.
    private var idleTimer: DispatchWorkItem?

    /// A kept line (`keeps` true), or a line for one request.
    init(keeps: Bool) {
        self.keeps = keeps
    }

    /// One request, one answer, `Connection: close`.
    static func once() -> DoorLine {
        DoorLine(keeps: false)
    }

    /// Close the connection now. The next exchange opens a new one.
    func close() {
        queue.async { self.drop() }
    }

    /// One request on this line, and how it ended. A cancelled task closes
    /// the line; a WRITE cancelled before its bytes were handed is withheld.
    func run(_ request: Data, to target: LineTarget, identity: ClientIdentity?, limits: DoorLimits, write: Bool) async -> ExchangeEnd {
        let exchange = DoorExchange(line: self, request: request, cap: limits.cap, timeout: limits.timeout, write: write)
        return await withTaskCancellationHandler {
            await withCheckedContinuation { (waiting: CheckedContinuation<ExchangeEnd, Never>) in
                queue.async { self.begin(exchange, waiting: waiting, target: target, identity: identity) }
            }
        } onCancel: {
            queue.async { exchange.cancelled() }
        }
    }

    private func begin(
        _ exchange: DoorExchange,
        waiting: CheckedContinuation<ExchangeEnd, Never>,
        target: LineTarget,
        identity: ClientIdentity?
    ) {
        guard exchange.wait(on: waiting) else { return }
        if let earlier = current {
            // One exchange at a time: a second request never shares the
            // first's connection, so the first ends and its line closes.
            earlier.fail(DoorFailure.cancelled)
        }
        exchange.arm(on: queue)
        if canReuse(for: target) {
            idleSince = nil
            idleTimer?.cancel()
            idleTimer = nil
            current = exchange
            exchange.reused = true
            exchange.send()
            return
        }
        drop()
        current = exchange
        open(for: target, identity: identity)
    }

    /// The connection is open, to this door, idle, and fresh.
    private func canReuse(for target: LineTarget) -> Bool {
        guard keeps, connection != nil, ready, dialled == target, let since = idleSince else { return false }
        return Date().timeIntervalSince(since) < Self.freshFor
    }

    private func open(for target: LineTarget, identity: ClientIdentity?) {
        guard let port = NWEndpoint.Port(rawValue: UInt16(clamping: target.port)) else {
            current?.fail(DoorFailure.notPaired)
            return
        }
        let refused = PinRefusal()
        let parameters: NWParameters
        do {
            parameters = try DoorClient.parameters(
                serverName: target.serverName, pin: target.pin, identity: identity, queue: queue, onPinRefused: { refused.mark() }
            )
        } catch {
            current?.fail(DoorFailure.notPaired)
            return
        }
        let made = NWConnection(to: .hostPort(host: NWEndpoint.Host(target.host), port: port), using: parameters)
        connection = made
        dialled = target
        refusal = refused
        ready = false
        made.stateUpdateHandler = { [weak self, weak made] state in
            guard let self, let made else { return }
            self.changed(state, on: made)
        }
        made.start(queue: queue)
    }

    private func changed(_ state: NWConnection.State, on made: NWConnection) {
        guard made === connection else { return }
        switch state {
        case .ready:
            ready = true
            receive(on: made)
            current?.send()
        case .waiting(let error), .failed(let error):
            // A connection that is waiting is not waited on: a name that does
            // not resolve, or a Mac that does not answer, is said now.
            current?.fail(failure(error))
            drop()
        case .cancelled:
            current?.fail(DoorFailure.cancelled)
            drop()
        default:
            break
        }
    }

    /// One receive at a time for as long as the connection lives: bytes for
    /// the exchange under way, or, with none under way, a stray that closes
    /// the line.
    private func receive(on made: NWConnection) {
        made.receive(minimumIncompleteLength: 1, maximumLength: 64 * 1024) { [weak self] data, _, isComplete, error in
            guard let self, made === self.connection else { return }
            if let data, !data.isEmpty {
                guard let exchange = self.current else {
                    // Nobody asked: never the next answer.
                    self.drop()
                    return
                }
                exchange.feed(data)
                guard made === self.connection else { return }
            }
            if let error {
                self.current?.fail(self.failure(error))
                self.drop()
                return
            }
            if isComplete {
                self.current?.closedByDoor()
                self.drop()
                return
            }
            self.receive(on: made)
        }
    }

    /// The bytes a sent request's connection failed with.
    fileprivate func sendFailed(_ exchange: DoorExchange, _ error: NWError) {
        guard exchange === current else { return }
        exchange.fail(failure(error))
        drop()
    }

    /// An exchange ended. A whole answer on a kept line that did not say
    /// close leaves the line idle for the next request; anything else
    /// closes it.
    fileprivate func ended(_ exchange: DoorExchange, whole: Bool) {
        guard exchange === current else { return }
        current = nil
        guard keeps, whole, connection != nil else {
            drop()
            return
        }
        idleSince = Date()
        let timer = DispatchWorkItem { [weak self] in self?.drop() }
        idleTimer = timer
        queue.asyncAfter(deadline: .now() + Double(Self.freshFor), execute: timer)
    }

    /// The connection as the exchange under way may send on it.
    fileprivate var sendable: NWConnection? {
        ready ? connection : nil
    }

    private func failure(_ error: NWError) -> DoorFailure {
        DoorClient.failure(for: error, ready: ready, pinRefused: refusal.happened, answered: current?.answered ?? false)
    }

    /// Close whatever is open, and end the exchange under way with it.
    private func drop() {
        idleTimer?.cancel()
        idleTimer = nil
        idleSince = nil
        let made = connection
        connection = nil
        dialled = nil
        ready = false
        made?.stateUpdateHandler = nil
        made?.cancel()
        if let exchange = current {
            current = nil
            exchange.fail(DoorFailure.cancelled)
        }
    }
}

/// Where a line's connection goes and what it presents: reused only for the
/// same route, name, pin and identity.
struct LineTarget: Equatable, @unchecked Sendable {
    let host: String
    let port: Int
    let serverName: String
    let pin: String
    /// The identity the connection presents, compared as the same Keychain
    /// object; nil for `POST /pair`.
    let presents: SecIdentity?

    static func == (lhs: LineTarget, rhs: LineTarget) -> Bool {
        lhs.host == rhs.host && lhs.port == rhs.port && lhs.serverName == rhs.serverName && lhs.pin == rhs.pin
            && lhs.presents === rhs.presents
    }
}

/// One request on a line, and its answer. Everything it holds is touched only
/// on its line's queue.
///
/// A WRITE IS WITHHELD WHEN ITS TASK IS CANCELLED BEFORE ITS BYTES ARE HANDED
/// (build/p317/SPEC.md section 5.8.1, D6). `AppModel.wentAway()` cancels every
/// live write when the app leaves the screen, and nothing keeps the app
/// running to finish one. A read's cancellation finishes it at once, as it
/// always has. A write's does exactly one thing: while `handed` is false it
/// sets `withheld` and finishes, so a handshake that completes later (iOS
/// resuming one on the way back in) sends nothing; once `handed` is true it
/// does nothing, and the exchange ends by its answer, its failure or its timer.
private final class DoorExchange: @unchecked Sendable {
    private let line: DoorLine
    private let request: Data
    private let timeout: TimeInterval
    /// A write (`POST /v1/end`, `/v1/choose`, `/v1/say` or `/v1/keys`), whose
    /// cancellation withholds rather than abandons.
    private let write: Bool
    private var reader: DoorResponseReader
    private var continuation: CheckedContinuation<ExchangeEnd, Never>?
    private var result: Result<DoorReply, Error>?
    private var timer: DispatchWorkItem?
    /// Set in `send()` alone, as the statement just before the bytes are
    /// handed to the connection, and never cleared.
    private var handed = false
    /// Set by a write's cancellation while `handed` is false; `send()` then
    /// hands nothing.
    private var withheld = false
    /// The request went on a connection an earlier exchange had answered on.
    var reused = false

    init(line: DoorLine, request: Data, cap: Int, timeout: TimeInterval, write: Bool) {
        self.line = line
        self.request = request
        self.timeout = timeout
        self.write = write
        reader = DoorResponseReader(cap: cap)
    }

    /// Whether a byte of the answer arrived.
    var answered: Bool { reader.answered }

    /// Keep the task waiting, or answer it now when the exchange already
    /// ended (cancelled before it began). True when it is still to run.
    func wait(on waiting: CheckedContinuation<ExchangeEnd, Never>) -> Bool {
        if let result {
            waiting.resume(returning: ExchangeEnd(result: result, handed: handed, reused: reused))
            return false
        }
        continuation = waiting
        return true
    }

    /// The whole exchange's deadline: the handshake, the request and the
    /// answer, on a new connection or a kept one.
    func arm(on queue: DispatchQueue) {
        let timer = DispatchWorkItem { [weak self] in self?.fail(DoorFailure.timedOut) }
        self.timer = timer
        queue.asyncAfter(deadline: .now() + timeout, execute: timer)
    }

    /// The task asking was cancelled. A read stops now. A write is withheld
    /// if its bytes were not handed yet, and otherwise runs to its end.
    func cancelled() {
        if write {
            guard !handed else { return }
            withheld = true
        }
        fail(DoorFailure.cancelled)
    }

    /// Hand the request to the line's connection.
    func send() {
        // Withheld, or already ended, or nothing to send on: hand nothing.
        guard !withheld, result == nil, let connection = line.sendable else { return }
        handed = true
        connection.send(content: request, completion: .contentProcessed { [weak self] error in
            guard let self, let error else { return }
            self.line.sendFailed(self, error)
        })
    }

    /// More of the answer.
    func feed(_ data: Data) {
        guard result == nil else { return }
        do {
            try reader.feed(data)
        } catch {
            fail(error)
            return
        }
        if reader.isComplete {
            finish(Result { try reader.finish() }, whole: !reader.closes)
        }
    }

    /// The door closed the connection: whatever the answer is by now.
    func closedByDoor() {
        finish(Result { try reader.finish() }, whole: false)
    }

    func fail(_ error: Error) {
        finish(.failure(error), whole: false)
    }

    private func finish(_ outcome: Result<DoorReply, Error>, whole: Bool) {
        guard result == nil else { return }
        result = outcome
        timer?.cancel()
        timer = nil
        let waiting = continuation
        continuation = nil
        line.ended(self, whole: whole && (try? outcome.get()) != nil)
        waiting?.resume(returning: ExchangeEnd(result: outcome, handed: handed, reused: reused))
    }
}

/// Whether the verify block refused the leaf, set on the line's queue and
/// read there.
private final class PinRefusal: @unchecked Sendable {
    private(set) var happened = false
    func mark() { happened = true }
}
