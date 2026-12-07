import Foundation
import XCTest
@testable import Tortie

/// Phase 381, a project the Mac joined on the phone (build/p381/SPEC.md D20
/// to D27, section 8.1's S rows): the joins' word on both reads, the one more
/// read a Mac older than 381 is asked and never remembered, the level decoded
/// strictly and drawn in the Mac's own words, and another Mac's session never
/// one End these selects. Every test names its row and fails when that clause
/// is taken out of the app; nothing here reaches a network.
@MainActor
final class SharedRowsTests: XCTestCase {
    private func makeModel(_ reader: SessionsReader, routing: ReadRouting = .stay) -> SessionsModel {
        SessionsModel(door: reader, list: ListModel(door: reader, routing: routing), store: MemoryWords())
    }

    private var plain: SessionsQuery {
        var query = SessionsQuery.standard
        query.with = nil
        return query
    }

    private func decoded<T: Decodable>(_ type: T.Type, _ object: Any) -> T? {
        guard let data = try? JSONSerialization.data(withJSONObject: object) else { return nil }
        return try? JSONDecoder().decode(type, from: data)
    }

    // MARK: - S1, S2: the two targets

    /// S1: the joins' word is the sessions target's sixth piece, after the
    /// machine, through `queryValue`; with no word the target is build 13's,
    /// byte for byte, and the tab's question always carries it.
    func testS1TheSessionsTargetCarriesTheWordLast() {
        XCTAssertEqual(DoorClient.sessionsTarget(plain), "/v1/sessions?show=active&group=project&sort=recent")
        XCTAssertEqual(DoorClient.sessionsTarget(.standard), "/v1/sessions?show=active&group=project&sort=recent&with=shared")
        let every = SessionsQuery(show: .all, group: .none, sort: .name, agent: "codex", machine: "local", with: .shared)
        XCTAssertEqual(DoorClient.sessionsTarget(every), "/v1/sessions?show=all&group=none&sort=name&agent=codex&machine=local&with=shared")
        XCTAssertEqual(SessionsModel(door: SessionsReader(), list: ListModel(door: SessionsReader(), routing: .stay), store: MemoryWords()).query.with, .shared, "the tab's question does not ask the joins")
    }

    /// S2: `/v1/blocked` is spelled by one builder: nil is build 13's target,
    /// the word is its only query, and no target ends in a bare `?`.
    func testS2TheBlockedTarget() {
        XCTAssertEqual(DoorClient.blockedTarget(nil), "/v1/blocked")
        XCTAssertEqual(DoorClient.blockedTarget(.shared), "/v1/blocked?with=shared")
        XCTAssertFalse(DoorClient.blockedTarget(nil).hasSuffix("?"))
    }

    // MARK: - S3, S4: a Mac older than 381

    /// S3: a door that refuses the word and answers without it draws the list
    /// from the second read, never the older Mac's face, and the next read
    /// asks with the word again: nothing remembered the refusal.
    func testS3TheWordRefusedIsAskedOnceMoreAndNeverRemembered() async {
        let reader = SessionsReader(blocked: [.success(Answers.blocked()), .success(Answers.blocked())]) { query in
            query.with == nil ? .success(SessionsAnswers.honest(query)) : .failure(.refused)
        }
        let model = makeModel(reader)
        await model.load()
        var asked = await reader.asked
        XCTAssertEqual(asked.map(\.with), [.shared, nil], "the refused word was not asked again without it, once")
        guard case .loaded(let drawing) = model.state else { return XCTFail("\(model.state)") }
        XCTAssertNil(drawing.asked.with)
        XCTAssertEqual(drawing.groups.flatMap { $0.rows.map(\.id) }, ["w", "a", "r"])
        await model.load()
        asked = await reader.asked
        XCTAssertEqual(asked.map(\.with), [.shared, nil, .shared, nil], "the next read did not ask the word first")
        // A Mac updated while the app is open: the next pull draws the joins.
        await reader.answer { .success(SessionsAnswers.honest($0)) }
        await model.choose(sort: .name)
        asked = await reader.asked
        XCTAssertEqual(asked.last?.with, .shared)
        guard case .loaded(let updated) = model.state else { return XCTFail("\(model.state)") }
        XCTAssertEqual(updated.asked.with, .shared)
    }

    /// S4: a door that refuses both reads is today's path, unchanged (a Mac
    /// older than 316.7 reads the older Mac's face); a failure that is not a
    /// refusal is asked nothing more.
    func testS4ARefusalBothWaysAndAFailureAreTodays() async {
        let older = SessionsReader(blocked: [.success(Answers.blocked(others: [Answers.row("o")]))]) { _ in .failure(.refused) }
        let model = makeModel(older)
        await model.load()
        XCTAssertEqual(model.state, .olderMac)
        let asked = await older.asked
        XCTAssertEqual(asked.map(\.with), [.shared, nil])

        let slow = SessionsReader(blocked: [.success(Answers.blocked())]) { _ in .failure(.timedOut) }
        let far = makeModel(slow)
        await far.load()
        XCTAssertEqual(far.state, .failed(Copy.macDidNotAnswer))
        let once = await slow.asked
        XCTAssertEqual(once.map(\.with), [.shared], "a time-out was asked again without the word")
        XCTAssertNil(SessionsModel.withoutJoins(plain, after: DoorFailure.refused), "a read without the word is asked again")
        XCTAssertNil(SessionsModel.withoutJoins(.standard, after: DoorFailure.cancelled))
    }

    // MARK: - S5, S6: the decoders

    /// S5: `shared` is read strictly on a blocked row, the detail, a sessions
    /// row and a group: absent is nil, the two words are the levels, and any
    /// other word refuses the whole answer.
    func testS5TheLevelIsDecodedStrictly() throws {
        func blocked(_ shared: Any?) -> [String: Any] {
            var row: [String: Any] = [
                "sessionId": "share:0011223344556677:a", "name": "a", "project": "p1", "machine": "Mac Pro",
                "agent": "claude", "agentLabel": "Claude Code", "statusLabel": "working", "statusTitle": "Working",
                "statusDot": "working", "question": NSNull(), "choices": [], "blockedSince": 0, "seenAtWake": false,
                "ageText": "2m", "end": ["state": "none"]
            ]
            if let shared { row["shared"] = shared }
            return ["rows": [], "others": [row], "othersOmitted": 0, "at": 1.0, "emptyLine": "Nothing needs you", "ageNote": "note"]
        }
        XCTAssertNil(try XCTUnwrap(decoded(PocketBlockedAnswer.self, blocked(nil))).others[0].shared)
        XCTAssertEqual(try XCTUnwrap(decoded(PocketBlockedAnswer.self, blocked("read"))).others[0].shared, .read)
        XCTAssertEqual(try XCTUnwrap(decoded(PocketBlockedAnswer.self, blocked("read-write"))).others[0].shared, .readWrite)
        XCTAssertNil(decoded(PocketBlockedAnswer.self, blocked("owner")), "an unknown level was read")
        XCTAssertNil(decoded(PocketBlockedAnswer.self, blocked(true)))

        var answer = SessionsAnswers.answer(
            rows: [SessionsAnswers.row("s", machine: "Mac Pro", end: .none, shared: .readWrite)],
            groups: [SessionsAnswers.group("g0", label: "p1", count: 1, machine: "Mac Pro", shared: .readWrite)]
        )
        let written = try XCTUnwrap(try JSONSerialization.jsonObject(with: try JSONEncoder().encode(answer)) as? [String: Any])
        let row = try XCTUnwrap((written["rows"] as? [[String: Any]])?.first)
        let group = try XCTUnwrap((written["groups"] as? [[String: Any]])?.first)
        XCTAssertEqual(row["shared"] as? String, "read-write")
        XCTAssertEqual(group["shared"] as? String, "read-write")
        XCTAssertEqual((written["asked"] as? [String: Any])?["with"] as? String, "shared")
        XCTAssertEqual(decoded(PocketSessionsAnswer.self, written), answer)
        func edited(_ edit: (inout [String: Any]) -> Void) -> [String: Any] {
            var copy = written
            edit(&copy)
            return copy
        }
        XCTAssertNil(decoded(PocketSessionsAnswer.self, edited { $0["rows"] = [row.merging(["shared": "owner"]) { $1 }] }))
        XCTAssertNil(decoded(PocketSessionsAnswer.self, edited { $0["groups"] = [group.merging(["shared": "write"]) { $1 }] }))

        // This Mac's own writes no key at all, never `null`.
        answer = SessionsAnswers.honest(plain)
        let own = try XCTUnwrap(try JSONSerialization.jsonObject(with: try JSONEncoder().encode(answer)) as? [String: Any])
        XCTAssertFalse((own["rows"] as? [[String: Any]] ?? []).contains { $0["shared"] != nil })
        XCTAssertFalse((own["groups"] as? [[String: Any]] ?? []).contains { $0["shared"] != nil })
        XCTAssertNil((own["asked"] as? [String: Any])?["with"])
    }

    /// S6: the echoed `with` is compared, so an answer to the plain question
    /// is never drawn as the answer to the one that asked the joins, or the
    /// reverse; a word this build does not know refuses the answer.
    func testS6TheEchoedWordIsCompared() throws {
        XCTAssertThrowsError(try SessionsDrawing(SessionsAnswers.honest(plain), asked: .standard)) {
            XCTAssertEqual($0 as? SessionsDrawing.Refusal, .askedAnother)
        }
        XCTAssertThrowsError(try SessionsDrawing(SessionsAnswers.honest(.standard), asked: plain)) {
            XCTAssertEqual($0 as? SessionsDrawing.Refusal, .askedAnother)
        }
        XCTAssertNoThrow(try SessionsDrawing(SessionsAnswers.honest(.standard), asked: .standard))
        let asked: [String: Any] = ["show": "active", "group": "project", "sort": "recent", "agent": NSNull(), "machine": NSNull(), "with": "all"]
        XCTAssertNil(decoded(PocketSessionsAsked.self, asked), "a with this build does not know was read")
        XCTAssertEqual(decoded(PocketSessionsAsked.self, asked.merging(["with": "shared"]) { $1 })?.with, .shared)
    }

    // MARK: - S7: End these

    /// S7: another Mac's session is never a target and never counted, not
    /// even as "already ended", and a selection of it alone confirms nothing.
    func testS7EndTheseNeverHoldsASharedRow() throws {
        let group = SessionsAnswers.group("g0", count: 2)
        let own = RowDrawing(SessionsAnswers.row("a"), in: group, grouped: true)
        let joined = RowDrawing(SessionsAnswers.row("share:0011223344556677:b", machine: "Mac Pro", end: .none, shared: .read), in: group, grouped: true)
        XCTAssertEqual(joined.shared, .read)
        let confirm = try XCTUnwrap(BatchConfirm.of(selected: [own.id, joined.id], rows: [own, joined]))
        XCTAssertEqual(confirm.targets, [own.id])
        XCTAssertFalse(confirm.message.contains(joined.id))
        XCTAssertFalse(confirm.message.contains(Copy.alreadyEndedTail), "a shared row was called already ended")
        XCTAssertFalse(confirm.message.contains(Copy.noLongerHereTail), "a shared row was called no longer here")
        XCTAssertNil(BatchConfirm.of(selected: [joined.id], rows: [own, joined]))
        // Even one that says End is offered (a door that lied) is no target.
        let lying = RowDrawing(SessionsAnswers.row("share:0011223344556677:c", machine: "Mac Pro", end: .offered(batch: true), shared: .readWrite), in: group, grouped: true)
        XCTAssertNil(BatchConfirm.of(selected: [lying.id], rows: [lying]))
    }

    // MARK: - S8: the words

    /// S8: the chip is the Mac's `LEVEL_CHIP` word, and the Terminal's line on
    /// a session read alone is the Mac's `stripReadOnly` with that Mac's name;
    /// read and write keeps today's line.
    func testS8TheChipAndTheReadOnlyLine() throws {
        XCTAssertEqual(SharedChip.word(.read), "read")
        XCTAssertEqual(SharedChip.word(.readWrite), "read and write")
        XCTAssertEqual(Copy.sharedReadOnly("Mac Pro"), "Read only. Mac Pro has not let this Mac write.")
        func drawing(_ shared: SharedLevel?) throws -> SessionDrawing {
            var row = Answers.row("share:0011223344556677:a", machine: "Mac Pro")
            row.shared = shared
            return try SessionDrawing(Answers.detail(row))
        }
        XCTAssertEqual(try drawing(.read).cannotTypeLine, "Read only. Mac Pro has not let this Mac write.")
        XCTAssertEqual(try drawing(.readWrite).cannotTypeLine, Copy.screenCannotType)
        XCTAssertEqual(try drawing(nil).cannotTypeLine, Copy.screenCannotType)
        XCTAssertEqual(try drawing(.read).shared, .read)
        // The list's rows and the tab's groups carry the level to draw.
        var blockedRow = Answers.row("share:0011223344556677:a", machine: "Mac Pro")
        blockedRow.shared = .readWrite
        XCTAssertEqual(RowDrawing(blockedRow, waiting: true).shared, .readWrite)
        XCTAssertNil(RowDrawing(Answers.row("x"), waiting: false).shared)
        let answer = SessionsAnswers.answer(
            rows: [SessionsAnswers.row("s", machine: "Mac Pro", end: .none, shared: .read)],
            groups: [SessionsAnswers.group("g0", label: "p1", count: 1, machine: "Mac Pro", shared: .read)]
        )
        let drawn = try SessionsDrawing(answer, asked: .standard)
        XCTAssertEqual(drawn.groups.first?.shared, .read)
        XCTAssertEqual(drawn.groups.first?.rows.first?.shared, .read)
    }

    // MARK: - S9: the sample

    /// S9: the sample answers the word as a Mac that joined nothing: it echoes
    /// the word, draws, and no row or group is another Mac's.
    func testS9TheSampleJoinedNothing() throws {
        let book = SampleBookFixture.book()
        let answer = try book.sessions(state: "waiting.live.ended", query: .standard, at: 1)
        XCTAssertEqual(answer.asked.with, .shared)
        XCTAssertFalse(answer.rows.contains { $0.shared != nil })
        XCTAssertFalse(answer.groups.contains { $0.shared != nil })
        XCTAssertNoThrow(try SessionsDrawing(answer, asked: .standard))
        let own = try book.sessions(state: "waiting.live.ended", query: plain, at: 1)
        XCTAssertNil(own.asked.with)
        XCTAssertEqual(own.rows.map(\.sessionId), answer.rows.map(\.sessionId))
        let blocked = try book.blocked(state: "waiting.live.ended", at: 1)
        XCTAssertFalse((blocked.rows + blocked.others).contains { $0.shared != nil })
    }
}
