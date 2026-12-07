import CryptoKit
import Foundation
import Security
import XCTest
@testable import Tortie

/// The door client against the SHIPPING TypeScript, byte for byte.
///
/// Every expected value below was written by `build/p316/vectors.mjs`, which
/// runs the door's own functions (src/main/pocket/pairing.ts, tls.ts,
/// routes.ts, facts.ts) and checks each one against the door's own verifier
/// or opener before it writes it. `node build/p316/vectors.mjs --check` holds
/// the file to the tree. The Swift is not the judge of the Swift here: the
/// door is.
///
/// Each test names the clause it holds and fails when that clause is taken
/// out of `ios/Tortie/Door/`.
final class DoorVectorTests: XCTestCase {
    private var v: DoorVectorFile!

    override func setUpWithError() throws {
        v = try DoorVectorFile.load()
    }

    private func data(hex: String) throws -> Data {
        try XCTUnwrap(Hex.decode(hex), "not hex")
    }

    private func phoneKeys() throws -> PhoneKeys {
        try PhoneKeys(
            signingSeed: try data(hex: v.keys.phoneSigningSeed),
            exchangeSeed: try data(hex: v.keys.phoneExchangeSeed)
        )
    }

    // MARK: Encodings

    /// Clause: base64url is Node's spelling: url-safe alphabet, no padding,
    /// and nothing else decodes.
    func testBase64URLIsNodesSpelling() {
        XCTAssertEqual(Base64URL.encode(Data([0xfb, 0xff])), "-_8")
        XCTAssertEqual(Base64URL.decode("-_8"), Data([0xfb, 0xff]))
        for text in ["+_8", "-/8", "-_8=", "a", "ab cd", "ab\ncd"] {
            XCTAssertNil(Base64URL.decode(text), text)
        }
        XCTAssertEqual(Hex.encode([0x00, 0xab, 0xff]), "00abff")
        XCTAssertEqual(Hex.decode("00ABff"), Data([0x00, 0xab, 0xff]))
        XCTAssertNil(Hex.decode("0g"))
        XCTAssertNil(Hex.decode("abc"))
    }

    // MARK: Keys and identity

    /// Clause: the phone's public keys are sent as base64url SPKI DER, the
    /// door's `export({ format: 'der', type: 'spki' })`.
    func testKeysAreSentAsTheDoorsSPKI() throws {
        let keys = try phoneKeys()
        XCTAssertEqual(keys.signingKey, v.keys.phoneSigningKey)
        XCTAssertEqual(keys.exchangeKey, v.keys.phoneExchangeKey)
        let macSigning = try Curve25519.Signing.PrivateKey(rawRepresentation: try data(hex: v.keys.macSigningSeed))
        let macExchange = try Curve25519.KeyAgreement.PrivateKey(rawRepresentation: try data(hex: v.keys.macExchangeSeed))
        XCTAssertEqual(SPKI.ed25519(macSigning.publicKey), v.keys.macSigningKey)
        XCTAssertEqual(SPKI.x25519(macExchange.publicKey), v.keys.macExchangeKey)
        XCTAssertNotNil(SPKI.ed25519Key(v.keys.macSigningKey))
        XCTAssertNil(SPKI.ed25519Key(v.keys.macExchangeKey), "an X25519 SPKI is not an Ed25519 key")
        XCTAssertNil(SPKI.x25519Key(v.keys.macSigningKey), "an Ed25519 SPKI is not an X25519 key")
    }

    /// Clause: `x-tortie-phone` is `phoneIdOf`, and the fingerprint is
    /// `pairFingerprint` over all three of the phone's keys, six groups of four.
    func testPhoneIdAndFingerprintAreTheDoors() throws {
        XCTAssertEqual(DoorSignature.phoneId(signingKey: v.keys.phoneSigningKey), v.identity.phoneId)
        XCTAssertEqual(
            DoorSignature.pairFingerprint(
                signingKey: v.keys.phoneSigningKey, exchangeKey: v.keys.phoneExchangeKey, clientKey: v.keys.clientKey
            ),
            v.identity.fingerprint
        )
        XCTAssertEqual(v.identity.fingerprint.split(separator: " ").count, 6)
    }

    /// Clause: the binding is HKDF-SHA256 over the X25519 secret with salt
    /// `<Mac xpub>\n<phone xpub>` and info `tortie-pocket-bind-v1`. The Mac
    /// derived the expected value from ITS side; this derives it from the
    /// phone's.
    func testBindingIsTheDoorsFromThePhonesSide() throws {
        let keys = try phoneKeys()
        XCTAssertEqual(
            DoorSignature.binding(phoneExchange: keys.exchange, macExchangeKey: v.keys.macExchangeKey),
            v.identity.binding
        )
    }

    /// Clause: a pairing made from these keys, the client key and the Mac's
    /// certificate derives the Mac's binding, phone id and fingerprint.
    func testAPairedDoorIsTheDoors() throws {
        let certificate = try XCTUnwrap(Data(base64Encoded: v.client.certificateDer))
        let clientKey = ClientKey(tag: TestIdentity.tag, spki: v.keys.clientKey)
        let door = try XCTUnwrap(PairedDoor(
            endpoint: DoorEndpoint(name: "p330-mac.tail00000.ts.net", port: 8443, pin: v.pins[0].pin),
            macSigningKey: v.keys.macSigningKey,
            macExchangeKey: v.keys.macExchangeKey,
            label: v.seal.label,
            pairedAt: 0,
            keys: try phoneKeys(),
            clientKey: clientKey,
            certificate: certificate,
            identity: try TestIdentity.vectors(),
            alerts: .nothing
        ))
        #if os(iOS)
        defer { TestIdentity.removeFromKeychain() }
        #endif
        XCTAssertEqual(door.binding, v.identity.binding)
        XCTAssertEqual(door.phoneId, v.identity.phoneId)
        XCTAssertEqual(door.fingerprint, v.identity.fingerprint)
    }

    // MARK: The signature

    /// Clause: the canonical text is seven lines, the method raised, exactly
    /// `canonicalRequestText`; and the body hash is sha256 hex.
    func testCanonicalTextIsTheDoorsByteForByte() throws {
        XCTAssertGreaterThanOrEqual(v.requests.count, 5)
        for r in v.requests {
            XCTAssertEqual(Hex.sha256(Data(r.body.utf8)), r.bodySha256, r.name)
            let text = DoorSignature.canonicalText(
                method: r.method, target: r.target, bodySha256: r.bodySha256,
                timestamp: r.timestamp, nonce: r.nonce, binding: v.identity.binding
            )
            XCTAssertEqual(Data(text.utf8), Data(r.canonical.utf8), r.name)
        }
    }

    /// Clause: the door's Ed25519 signature over that text verifies here, and
    /// the phone's own signature over the same text verifies under the same
    /// key. (CryptoKit signs with randomness, so its bytes are not Node's.)
    func testSignaturesVerifyBothWays() throws {
        let keys = try phoneKeys()
        let signer = RequestSigner(phoneId: v.identity.phoneId, binding: v.identity.binding, key: keys.signing)
        for r in v.requests {
            let fromDoor = try XCTUnwrap(Base64URL.decode(r.signature), r.name)
            XCTAssertTrue(keys.signing.publicKey.isValidSignature(fromDoor, for: Data(r.canonical.utf8)), r.name)
            let headers = try signer.headers(
                method: r.method, target: r.target, body: Data(r.body.utf8), timestamp: r.timestamp, nonce: r.nonce
            )
            XCTAssertEqual(headers.map(\.name), ["x-tortie-phone", "x-tortie-timestamp", "x-tortie-nonce", "x-tortie-signature"])
            XCTAssertEqual(headers[0].value, v.identity.phoneId)
            XCTAssertEqual(headers[1].value, r.timestamp)
            XCTAssertEqual(headers[2].value, r.nonce)
            let mine = try XCTUnwrap(Base64URL.decode(headers[3].value))
            XCTAssertEqual(mine.count, 64)
            XCTAssertTrue(keys.signing.publicKey.isValidSignature(mine, for: Data(r.canonical.utf8)), r.name)
        }
    }

    /// Clause: the target is covered. The door refused this signature for
    /// another target (`signature`), and so does CryptoKit.
    func testATargetTheSignatureWasNotMadeForDoesNotVerify() throws {
        XCTAssertEqual(v.tampered.doorSays, "signature")
        let keys = try phoneKeys()
        let signed = try XCTUnwrap(v.requests.first { $0.name == v.tampered.signedFor })
        let signature = try XCTUnwrap(Base64URL.decode(signed.signature))
        XCTAssertFalse(keys.signing.publicKey.isValidSignature(signature, for: Data(v.tampered.canonical.utf8)))
        let text = DoorSignature.canonicalText(
            method: "GET", target: v.tampered.target, bodySha256: signed.bodySha256,
            timestamp: signed.timestamp, nonce: signed.nonce, binding: v.identity.binding
        )
        XCTAssertEqual(text, v.tampered.canonical)
    }

    /// Clause: the client spells every target the way the vectors do, and the
    /// door's own URL parser read each back to the same bytes and the same id
    /// (vectors.mjs asserts that half).
    func testTargetsAreSpelledAsTheDoorReadsThem() throws {
        let byName = Dictionary(uniqueKeysWithValues: v.requests.map { ($0.name, $0) })
        XCTAssertEqual(DoorClient.blockedTarget(nil), byName["blocked"]?.target)
        // Phase 381 (D22): the read build 14 sends, as the door reads it.
        let blockedShared = try XCTUnwrap(byName["blocked-with-shared"], "vectors.json carries no blocked-with-shared read: run node build/p316/vectors.mjs")
        XCTAssertEqual(blockedShared.method, "GET")
        XCTAssertEqual(DoorClient.blockedTarget(.shared), blockedShared.target)
        let session = try XCTUnwrap(byName["session"])
        XCTAssertEqual(DoorClient.sessionTarget(try XCTUnwrap(session.id)), session.target)
        let older = try XCTUnwrap(byName["turns-older"])
        XCTAssertEqual(DoorClient.turnsTarget(try XCTUnwrap(older.id), limit: 20, to: 24), older.target)
        let odd = try XCTUnwrap(byName["odd-id"])
        XCTAssertEqual(DoorClient.sessionTarget(try XCTUnwrap(odd.id)), odd.target)
        XCTAssertEqual(DoorClient.pairTarget, byName["lowercase-method-with-body"]?.target)
    }

    /// Clause (Phase 316.7): every `/v1/sessions` target the vectors sign is
    /// the one the client's single builder spells for the same words, byte for
    /// byte, so the door reads back exactly what the phone signed. The words
    /// are read out of each vector's own query; at least one vector must hold
    /// a sessions read, or the file predates the route
    /// (`node build/p316/vectors.mjs`).
    func testTheSessionsTargetIsTheDoorsByteForByte() throws {
        let sessions = v.requests.filter { $0.target.hasPrefix("/v1/sessions?") }
        XCTAssertFalse(sessions.isEmpty, "vectors.json holds no /v1/sessions request: run node build/p316/vectors.mjs")
        for request in sessions {
            XCTAssertEqual(request.method, "GET")
            let query = try XCTUnwrap(Self.sessionsQuery(request.target), "\(request.name): \(request.target) is not five closed words")
            XCTAssertEqual(DoorClient.sessionsTarget(query), request.target, request.name)
        }
        // Phase 381 (D20): the read build 14 sends carries the joins' word
        // last, and the same words with it left out are build 13's target.
        let shared = try XCTUnwrap(sessions.first { $0.name == "sessions-with-shared" }, "vectors.json carries no sessions-with-shared read: run node build/p316/vectors.mjs")
        var asked = try XCTUnwrap(Self.sessionsQuery(shared.target))
        XCTAssertEqual(asked.with, .shared)
        XCTAssertTrue(shared.target.hasSuffix("&with=shared"), shared.target)
        asked.with = nil
        XCTAssertEqual(DoorClient.sessionsTarget(asked) + "&with=shared", shared.target)
    }

    /// The words a `/v1/sessions` target asks with, or nil when it is not
    /// spelled as the door reads one. A `with` that is not the contract's
    /// word is not a question this phone asks (Phase 381).
    static func sessionsQuery(_ target: String) -> SessionsQuery? {
        guard let question = target.split(separator: "?", maxSplits: 1).last, target.contains("?") else { return nil }
        var values: [String: String] = [:]
        for pair in question.split(separator: "&") {
            let parts = pair.split(separator: "=", maxSplits: 1).map(String.init)
            guard parts.count == 2, values[parts[0]] == nil, let value = parts[1].removingPercentEncoding else { return nil }
            values[parts[0]] = value
        }
        guard let show = values["show"].flatMap(SessionsShow.init(rawValue:)),
              let group = values["group"].flatMap(SessionsGroupBy.init(rawValue:)),
              let sort = values["sort"].flatMap(SessionsSortBy.init(rawValue:)) else { return nil }
        var with: SessionsWith?
        if let word = values["with"] {
            guard let known = SessionsWith(rawValue: word) else { return nil }
            with = known
        }
        return SessionsQuery(show: show, group: group, sort: sort, agent: values["agent"], machine: values["machine"], with: with)
    }

    // MARK: The writes (Phase 317)

    /// Clause: the write's request is the one the shipping verifier accepted:
    /// POST, the client's own target, and the body Swift's encoder writes with
    /// sorted keys, byte for byte (the signature loops above sign and verify
    /// it with the rest). The fix round took the unpair write out, so the
    /// vectors carry no request to `/v1/unpair`.
    func testTheWritesAreTheDoorsByteForByte() throws {
        let byName = Dictionary(uniqueKeysWithValues: v.requests.map { ($0.name, $0) })
        let end = try XCTUnwrap(byName["end"], "vectors.json carries no end write; run build/p316/vectors.mjs")
        XCTAssertNil(byName["unpair"])
        XCTAssertFalse(v.requests.contains { $0.target.hasPrefix("/v1/unpair") })
        XCTAssertEqual(end.method, "POST")
        XCTAssertEqual(end.target, DoorClient.endTarget)
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        let fields = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(end.body.utf8)) as? [String: Any])
        let body = EndBody(
            batch: try XCTUnwrap(fields["batch"] as? Bool),
            session: try XCTUnwrap(fields["session"] as? String),
            write: try XCTUnwrap(fields["write"] as? String)
        )
        XCTAssertEqual(String(decoding: try encoder.encode(body), as: UTF8.self), end.body)
        XCTAssertTrue(WriteId.isWellFormed(body.write))
        XCTAssertEqual(Array(fields.keys).sorted(), ["batch", "session", "write"])
    }

    /// Clause (Phase 318, build/p318/SPEC.md section 6.3): the press and the
    /// message are the requests the shipping verifier accepted over the
    /// phone's channel: POST, the client's own targets, and the bodies Swift's
    /// encoder writes with sorted keys, byte for byte, the message's text
    /// holding `/` (which Swift writes `\/`), `"`, a line break and an emoji.
    /// The signature loops above sign and verify both with the rest.
    func testTheReplyWritesAreTheDoorsByteForByte() throws {
        let byName = Dictionary(uniqueKeysWithValues: v.requests.map { ($0.name, $0) })
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]

        let choose = try XCTUnwrap(byName["choose"], "vectors.json carries no choose write; run build/p316/vectors.mjs")
        XCTAssertEqual(choose.method, "POST")
        XCTAssertEqual(choose.target, DoorClient.chooseTarget)
        let pressed = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(choose.body.utf8)) as? [String: String])
        XCTAssertEqual(Array(pressed.keys).sorted(), ["mark", "marker", "question", "session", "write"])
        let chooseBody = ChooseBody(
            mark: try XCTUnwrap(pressed["mark"]), marker: try XCTUnwrap(pressed["marker"]),
            question: try XCTUnwrap(pressed["question"]), session: try XCTUnwrap(pressed["session"]),
            write: try XCTUnwrap(pressed["write"])
        )
        XCTAssertEqual(String(decoding: try encoder.encode(chooseBody), as: UTF8.self), choose.body)
        XCTAssertTrue(WriteId.isWellFormed(chooseBody.write))
        XCTAssertTrue(PocketReplyOffer.isQuestionId(chooseBody.question), chooseBody.question)
        XCTAssertTrue(PocketReplyOffer.isMark(chooseBody.mark), chooseBody.mark)
        XCTAssertTrue(PocketReplyOffer.isMarker(chooseBody.marker), chooseBody.marker)

        let say = try XCTUnwrap(byName["say"], "vectors.json carries no say write; run build/p316/vectors.mjs")
        XCTAssertEqual(say.method, "POST")
        XCTAssertEqual(say.target, DoorClient.sayTarget)
        let said = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(say.body.utf8)) as? [String: String])
        XCTAssertEqual(Array(said.keys).sorted(), ["session", "text", "write"])
        let text = try XCTUnwrap(said["text"])
        let sayBody = SayBody(session: try XCTUnwrap(said["session"]), text: text, write: try XCTUnwrap(said["write"]))
        XCTAssertEqual(String(decoding: try encoder.encode(sayBody), as: UTF8.self), say.body)
        XCTAssertTrue(WriteId.isWellFormed(sayBody.write))
        XCTAssertTrue(text.contains("/") && say.body.contains(#"\/"#), "the vector's text has no slash written as Swift writes it")
        XCTAssertTrue(text.contains("\""), "the vector's text has no quote")
        XCTAssertTrue(text.contains("\n"), "the vector's text has no line break")
        XCTAssertTrue(text.unicodeScalars.contains { $0.properties.isEmoji && !$0.isASCII }, "the vector's text has no emoji")
    }

    /// Clause (Phase 337, build/p337/SPEC.md section 6.4, the vectors): the
    /// Screen's read and the keys write are the requests the shipping verifier
    /// accepted: `GET` the client's own `/v1/screen` target with `since`, and
    /// `POST /v1/keys` with the body Swift's encoder writes, sorted, byte for
    /// byte, its items holding `"`, `\`, `/`, an emoji and every key name.
    /// The signature loops above sign and verify both with the rest.
    func testTheScreenReadAndTheKeysWriteAreTheDoorsByteForByte() throws {
        let screen = try XCTUnwrap(
            v.requests.first { $0.target.hasPrefix("/v1/screen?") }, "vectors.json carries no screen read; run build/p316/vectors.mjs"
        )
        XCTAssertEqual(screen.method, "GET")
        let since = try XCTUnwrap(screen.target.split(separator: "=").last.map(String.init))
        XCTAssertEqual(DoorClient.screenTarget(try XCTUnwrap(screen.id), since: since), screen.target)
        XCTAssertTrue(screen.target.contains("&since="), "the read carries the revision it holds")

        let writes = v.requests.filter { $0.target == DoorClient.keysTarget }
        XCTAssertFalse(writes.isEmpty, "vectors.json carries no keys write; run build/p316/vectors.mjs")
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        var texts = ""
        var named = Set<ScreenKeyName>()
        for keys in writes {
            XCTAssertEqual(keys.method, "POST", keys.name)
            let fields = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(keys.body.utf8)) as? [String: Any])
            XCTAssertEqual(fields.keys.sorted(), ["dialog", "keys", "session", "turn", "write"], keys.name)
            let items = try XCTUnwrap(fields["keys"] as? [[String: String]])
            let read: [KeyItem] = try items.map { item in
                if let text = item["t"] { return .text(text) }
                return .key(try XCTUnwrap(ScreenKeyName(rawValue: try XCTUnwrap(item["k"]))))
            }
            let body = KeysBody(
                dialog: fields["dialog"] as? String, keys: read, session: try XCTUnwrap(fields["session"] as? String),
                turn: try XCTUnwrap(fields["turn"] as? String), write: try XCTUnwrap(fields["write"] as? String)
            )
            XCTAssertEqual(String(decoding: try encoder.encode(body), as: UTF8.self), keys.body, keys.name)
            XCTAssertTrue(WriteId.isWellFormed(body.write))
            XCTAssertTrue(PocketReplyOffer.isQuestionId(body.turn), body.turn)
            for item in read {
                switch item {
                case .text(let text): texts += text
                case .key(let name): named.insert(name)
                }
            }
        }
        for needed in ["\"", "\\", "/"] { XCTAssertTrue(texts.contains(needed), "the vectors' text has no \(needed)") }
        XCTAssertTrue(texts.unicodeScalars.contains { $0.properties.isEmoji && !$0.isASCII }, "the vectors' text has no emoji")
        XCTAssertEqual(named, Set(ScreenKeyName.allCases), "the vectors do not carry every key name")
    }

    /// Clause (Phase 337.1, build/p3371/SPEC.md section 6.4, the vectors): a
    /// page of the Terminal's history is the request the shipping verifier
    /// accepted: `GET` the client's own `/v1/scrollback` target, its six names
    /// in the one order the door's own reader read back (vectors.mjs asserts
    /// that half). The signature loops above sign and verify it with the rest.
    func testTheScrollbackReadIsTheDoorsByteForByte() throws {
        let page = try XCTUnwrap(
            v.requests.first { $0.target.hasPrefix("/v1/scrollback?") }, "vectors.json carries no scrollback read; run build/p316/vectors.mjs"
        )
        XCTAssertEqual(page.method, "GET")
        XCTAssertEqual(page.body, "")
        var values: [String: String] = [:]
        let query = try XCTUnwrap(page.target.split(separator: "?", maxSplits: 1).last)
        for pair in query.split(separator: "&") {
            let parts = pair.split(separator: "=", maxSplits: 1).map(String.init)
            XCTAssertEqual(parts.count, 2, page.target)
            XCTAssertNil(values[parts[0]], "\(parts[0]) is named twice")
            if parts.count == 2 { values[parts[0]] = parts[1] }
        }
        XCTAssertEqual(values.keys.sorted(), ["count", "depth", "from", "id", "keep", "wrap"])
        let number = { (name: String) throws -> Int in try XCTUnwrap(values[name].flatMap { Int($0) }, name) }
        let keep = try XCTUnwrap(values["keep"].flatMap(ScrollbackKeep.init(rawValue:)))
        let target = DoorClient.scrollbackTarget(
            try XCTUnwrap(page.id), from: try number("from"), count: try number("count"),
            depth: try number("depth"), wrap: try number("wrap"), keep: keep
        )
        XCTAssertEqual(target, page.target)
    }

    /// Clause (Phase 337.1): a page's target is covered. The door refused a
    /// page's signature presented with one byte of its target changed
    /// (`signature`), and so does CryptoKit.
    func testAScrollbackTargetTheSignatureWasNotMadeForDoesNotVerify() throws {
        let tampered = try XCTUnwrap(v.scrollbackTampered, "vectors.json carries no tampered page; run build/p316/vectors.mjs")
        XCTAssertEqual(tampered.doorSays, "signature")
        let signed = try XCTUnwrap(v.requests.first { $0.name == tampered.signedFor })
        XCTAssertNotEqual(signed.target, tampered.target)
        XCTAssertEqual(signed.target.utf8.count, tampered.target.utf8.count, "one byte changed, none added")
        let text = DoorSignature.canonicalText(
            method: "GET", target: tampered.target, bodySha256: signed.bodySha256,
            timestamp: signed.timestamp, nonce: signed.nonce, binding: v.identity.binding
        )
        XCTAssertEqual(text, tampered.canonical)
        let keys = try phoneKeys()
        let signature = try XCTUnwrap(Base64URL.decode(signed.signature))
        XCTAssertFalse(keys.signing.publicKey.isValidSignature(signature, for: Data(tampered.canonical.utf8)))
    }

    /// Clause (Phase 337): a keys body is covered too. The door refused a
    /// keys write's signature over its body with one byte changed
    /// (`signature`), and so does CryptoKit.
    func testAKeysBodyTheSignatureWasNotMadeForDoesNotVerify() throws {
        let tampered = try XCTUnwrap(v.keysTampered, "vectors.json carries no tampered keys write; run build/p316/vectors.mjs")
        XCTAssertEqual(tampered.doorSays, "signature")
        let signed = try XCTUnwrap(v.requests.first { $0.name == tampered.signedFor })
        XCTAssertEqual(signed.target, DoorClient.keysTarget)
        XCTAssertNotEqual(tampered.body, signed.body)
        XCTAssertEqual(Hex.sha256(Data(tampered.body.utf8)), tampered.bodySha256)
        let text = DoorSignature.canonicalText(
            method: signed.method, target: signed.target, bodySha256: tampered.bodySha256,
            timestamp: signed.timestamp, nonce: signed.nonce, binding: v.identity.binding
        )
        XCTAssertEqual(text, tampered.canonical)
        let keys = try phoneKeys()
        let signature = try XCTUnwrap(Base64URL.decode(signed.signature))
        XCTAssertFalse(keys.signing.publicKey.isValidSignature(signature, for: Data(tampered.canonical.utf8)))
        XCTAssertTrue(keys.signing.publicKey.isValidSignature(signature, for: Data(signed.canonical.utf8)))
    }

    /// Clause: the body is covered, not only the target. The door refused the
    /// end write's signature over its body with one byte changed
    /// (`signature`), and so does CryptoKit.
    func testABodyTheSignatureWasNotMadeForDoesNotVerify() throws {
        let tampered = try XCTUnwrap(v.writeTampered, "vectors.json carries no tampered write; run build/p316/vectors.mjs")
        XCTAssertEqual(tampered.doorSays, "signature")
        let signed = try XCTUnwrap(v.requests.first { $0.name == tampered.signedFor })
        XCTAssertNotEqual(tampered.body, signed.body)
        XCTAssertEqual(Hex.sha256(Data(tampered.body.utf8)), tampered.bodySha256)
        let text = DoorSignature.canonicalText(
            method: signed.method, target: signed.target, bodySha256: tampered.bodySha256,
            timestamp: signed.timestamp, nonce: signed.nonce, binding: v.identity.binding
        )
        XCTAssertEqual(text, tampered.canonical)
        let keys = try phoneKeys()
        let signature = try XCTUnwrap(Base64URL.decode(signed.signature))
        XCTAssertFalse(keys.signing.publicKey.isValidSignature(signature, for: Data(tampered.canonical.utf8)))
        XCTAssertTrue(keys.signing.publicKey.isValidSignature(signature, for: Data(signed.canonical.utf8)))
    }

    // MARK: The pin

    private func certificate(_ pin: DoorVectorFile.Pin) throws -> SecCertificate {
        let der = try XCTUnwrap(Data(base64Encoded: pin.certificateDer))
        return try XCTUnwrap(SecCertificateCreateWithData(nil, der as CFData))
    }

    private func trust(_ certificate: SecCertificate) throws -> SecTrust {
        var trust: SecTrust?
        let status = SecTrustCreateWithCertificates(certificate, SecPolicyCreateBasicX509(), &trust)
        XCTAssertEqual(status, errSecSuccess)
        return try XCTUnwrap(trust)
    }

    /// Clause: the pin is sha256 over the leaf's P-256 SPKI, base64url, which
    /// is `spkiPinOf(publicKeyFingerprint)` for a certificate `tls.ts` issued,
    /// and it is NOT the certificate's own hash.
    func testThePinIsThePublicKeysHashNotTheCertificates() throws {
        XCTAssertEqual(v.pins.count, 2)
        for pin in v.pins {
            let cert = try certificate(pin)
            XCTAssertEqual(DoorPin.of(cert), pin.pin, pin.name)
            let der = try XCTUnwrap(Data(base64Encoded: pin.certificateDer))
            XCTAssertNotEqual(DoorPin.of(cert), Base64URL.encode(Data(SHA256.hash(data: der))), pin.name)
        }
    }

    /// Clause: the delegate's question. The right leaf matches its pin; another
    /// door's leaf does not; nor does a pin of the wrong length.
    func testTheTrustMatchesOnlyItsOwnPin() throws {
        let first = try trust(try certificate(v.pins[0]))
        let second = try trust(try certificate(v.pins[1]))
        XCTAssertTrue(DoorPin.matches(first, pin: v.pins[0].pin))
        XCTAssertTrue(DoorPin.matches(second, pin: v.pins[1].pin))
        XCTAssertFalse(DoorPin.matches(first, pin: v.pins[1].pin))
        XCTAssertFalse(DoorPin.matches(second, pin: v.pins[0].pin))
        XCTAssertFalse(DoorPin.matches(first, pin: ""))
        XCTAssertFalse(DoorPin.matches(first, pin: String(v.pins[0].pin.dropLast())))
    }

    // MARK: The client key and its certificate

    /// Clause: the client key is the door's `ck`: the phone's P-256 key,
    /// imported from its X9.63 form, is the SPKI the Mac issued over, and the
    /// pin the door admits it by is sha256 over that SPKI, base64url.
    func testTheClientKeyIsTheDoors() throws {
        let x963 = try XCTUnwrap(Hex.decode(v.keys.clientKeyX963))
        var error: Unmanaged<CFError>?
        let key = try XCTUnwrap(SecKeyCreateWithData(x963 as CFData, [
            kSecAttrKeyType as String: kSecAttrKeyTypeECSECPrimeRandom,
            kSecAttrKeyClass as String: kSecAttrKeyClassPrivate,
            kSecAttrKeySizeInBits as String: 256
        ] as CFDictionary, &error))
        let publicKey = try XCTUnwrap(SecKeyCopyPublicKey(key))
        XCTAssertEqual(ClientKeys.spki(of: publicKey), v.keys.clientKey)
        let der = try XCTUnwrap(Base64URL.decode(v.keys.clientKey))
        XCTAssertEqual(Base64URL.encode(Data(SHA256.hash(data: der))), v.identity.clientPin)
    }

    /// Clause: the Mac's client certificate builds a SecCertificate whose key
    /// is `ck`, and a certificate over another key is not this phone's.
    func testTheClientCertificateCarriesTheClientKey() throws {
        let der = try XCTUnwrap(Data(base64Encoded: v.client.certificateDer))
        let certificate = try XCTUnwrap(SecCertificateCreateWithData(nil, der as CFData))
        let key = try XCTUnwrap(SecCertificateCopyKey(certificate))
        XCTAssertEqual(ClientKeys.spki(of: key), v.keys.clientKey)
        XCTAssertNotNil(ClientKeys.certificate(der, carrying: v.keys.clientKey))
        XCTAssertNil(ClientKeys.certificate(der, carrying: v.keys.phoneSigningKey))
        let doorDer = try XCTUnwrap(Data(base64Encoded: v.pins[0].certificateDer))
        XCTAssertNil(ClientKeys.certificate(doorDer, carrying: v.keys.clientKey), "the door's own certificate is not over the phone's key")
        XCTAssertNil(ClientKeys.certificate(Data("not DER".utf8), carrying: v.keys.clientKey))
    }

    // MARK: The sealed, signed presentation

    /// Clause: the AES-256-GCM key is HKDF-SHA256(`ps`, empty salt,
    /// `tortie-pocket-pair-v1`) and the sealed fields are `{iv, ct, tag}`:
    /// what the door's own sealer made opens here to its plaintext.
    func testTheDoorsSealOpensHere() throws {
        let secret = try XCTUnwrap(Base64URL.decode(v.seal.secret))
        let opened = try PresentationSeal.open(Data(v.seal.fromDoor.body.utf8), secret: secret)
        XCTAssertEqual(opened, Data(v.seal.fromDoor.plaintext.utf8))
        var wrong = secret
        wrong[0] ^= 0x01
        XCTAssertThrowsError(try PresentationSeal.open(Data(v.seal.fromDoor.body.utf8), secret: wrong))
    }

    /// Clause: the window's challenge is HKDF-SHA256(`ps`, empty salt,
    /// `tortie-pocket-challenge-v1`), and the proof text is the door's
    /// `presentationProofText`, byte for byte.
    func testTheChallengeAndTheProofAreTheDoors() throws {
        let secret = try XCTUnwrap(Base64URL.decode(v.seal.secret))
        XCTAssertEqual(PresentationSeal.challenge(secret: secret), v.seal.challenge)
        let phone = v.seal.fromPhone
        XCTAssertEqual(
            PresentationSeal.proofText(challenge: v.seal.challenge, iv: phone.iv, ct: phone.ct, tag: phone.tag),
            phone.proof
        )
    }

    /// Clause: the phone's plaintext, its seal at a fixed nonce, and the body
    /// it sends are the bytes the door's opener opened to these keys and this
    /// label, with the door's proof holding over them. Node's Ed25519 signature
    /// over the proof verifies here, and so does the phone's own over the same
    /// proof (CryptoKit signs with randomness, so its bytes are not Node's).
    func testThePhonesPresentationIsTheBodyTheDoorOpened() throws {
        let secret = try XCTUnwrap(Base64URL.decode(v.seal.secret))
        let keys = try phoneKeys()
        let inner = try PresentationSeal.inner(label: v.seal.label, keys: keys, clientKey: v.keys.clientKey, push: nil)
        XCTAssertEqual(inner, Data(v.seal.fromPhone.plaintext.utf8))
        let iv = try XCTUnwrap(Base64URL.decode(v.seal.fromPhone.iv))
        let sealed = try PresentationSeal.seal(inner, secret: secret, nonce: try AES.GCM.Nonce(data: iv))
        XCTAssertEqual(sealed, PresentationSeal.Sealed(iv: v.seal.fromPhone.iv, ct: v.seal.fromPhone.ct, tag: v.seal.fromPhone.tag))
        let nodeSig = try XCTUnwrap(Base64URL.decode(v.seal.fromPhone.sig))
        XCTAssertTrue(keys.signing.publicKey.isValidSignature(nodeSig, for: Data(v.seal.fromPhone.proof.utf8)))

        let body = try PresentationSeal.body(sealed, challenge: v.seal.challenge, keys: keys)
        let mine = try XCTUnwrap(JSONSerialization.jsonObject(with: body) as? [String: String])
        let theirs = try XCTUnwrap(JSONSerialization.jsonObject(with: Data(v.seal.fromPhone.body.utf8)) as? [String: String])
        for field in ["ct", "ek", "iv", "tag"] {
            XCTAssertEqual(mine[field], theirs[field], field)
        }
        XCTAssertEqual(Set(mine.keys), ["ct", "ek", "iv", "sig", "tag"])
        let mySig = try XCTUnwrap(Base64URL.decode(try XCTUnwrap(mine["sig"])))
        XCTAssertTrue(keys.signing.publicKey.isValidSignature(mySig, for: Data(v.seal.fromPhone.proof.utf8)))
        let written = String(decoding: body, as: UTF8.self)
        XCTAssertTrue(written.hasPrefix("{\"ct\":"), "the body's keys are written sorted, as the door's own sealer writes them")
    }

    /// Clause: every presentation gets a fresh nonce, so two seals of one
    /// plaintext differ and both open.
    func testEverySealHasAFreshNonce() throws {
        let secret = try XCTUnwrap(Base64URL.decode(v.seal.secret))
        let inner = try PresentationSeal.inner(label: v.seal.label, keys: try phoneKeys(), clientKey: v.keys.clientKey, push: nil)
        let one = try PresentationSeal.seal(inner, secret: secret)
        let two = try PresentationSeal.seal(inner, secret: secret)
        XCTAssertNotEqual(one, two)
        for sealed in [one, two] {
            let body = try PresentationSeal.body(sealed, challenge: v.seal.challenge, keys: try phoneKeys())
            XCTAssertEqual(try PresentationSeal.open(body, secret: secret), inner)
        }
    }

    // MARK: QR v:3

    /// Clause: the QR the shipping window mints parses to exactly its fields,
    /// at each public port.
    func testTheShippingQRParses() throws {
        XCTAssertEqual(Set(v.qr.map(\.name)), ["funnel-8443", "funnel-10000"])
        for qr in v.qr {
            let fields = try XCTUnwrap(
                JSONSerialization.jsonObject(with: Data(qr.payload.utf8)) as? [String: Any], qr.name
            )
            XCTAssertEqual(Set(fields.keys), ["v", "host", "port", "fp", "dk", "dx", "ps", "exp"], qr.name)
            let offer = try PairingOffer.parse(qr.payload)
            XCTAssertEqual(offer.door.name, fields["host"] as? String, qr.name)
            XCTAssertEqual(offer.door.port, fields["port"] as? Int, qr.name)
            XCTAssertEqual(offer.door.pin, fields["fp"] as? String, qr.name)
            XCTAssertEqual(offer.door.pin, v.pins[0].pin, qr.name)
            XCTAssertEqual(offer.macSigningKey, v.keys.macSigningKey, qr.name)
            XCTAssertEqual(offer.macExchangeKey, v.keys.macExchangeKey, qr.name)
            XCTAssertEqual(offer.secret, Base64URL.decode(try XCTUnwrap(fields["ps"] as? String)), qr.name)
            XCTAssertEqual(offer.secret.count, 16, qr.name)
            XCTAssertEqual(offer.expiresAt, (fields["exp"] as? NSNumber)?.doubleValue, qr.name)
            XCTAssertTrue(offer.door.isPublic, qr.name)
        }
    }

    // MARK: /pair's answers

    /// Clause: the shipping handler's three `/pair` answers decode, and
    /// `allowed` carries the client certificate the Mac issued.
    func testThePairAnswersAreTheDoors() throws {
        let decode = { (text: String) in try JSONDecoder().decode(PairAnswer.self, from: Data(text.utf8)) }
        XCTAssertEqual(try decode(v.pairAnswers.pending), .pending(macSends: false))
        // Research 136 section 9: the one cue on which the phone asks iOS.
        let sends = try XCTUnwrap(v.pairAnswers.pendingSends, "vectors.json holds no pendingSends: run node build/p316/vectors.mjs")
        XCTAssertEqual(try decode(sends), .pending(macSends: true))
        XCTAssertEqual(try decode(v.pairAnswers.refused), .refused)
        let der = try XCTUnwrap(Data(base64Encoded: v.client.certificateDer))
        XCTAssertEqual(try decode(v.pairAnswers.allowed), .allowed(certificate: der))
    }

    // MARK: The answers

    private func answer(_ name: String) throws -> DoorVectorFile.Answer {
        try XCTUnwrap(v.answers[name], "no answer vector \(name)")
    }

    /// Decode, re-encode, and compare with the door's bytes as JSON values,
    /// nulls dropped on both sides (an absent optional encodes as absent). A
    /// field read into the wrong property, or not read, fails here.
    private func assertRoundTrip<T: Codable>(_ type: T.Type, _ name: String) throws -> T {
        let vector = try answer(name)
        let decoded = try JSONDecoder().decode(type, from: Data(vector.json.utf8))
        let unknown = try JSONDecoder().decode(type, from: Data(vector.withUnknown.utf8))
        let again = try JSONEncoder().encode(decoded)
        let theirs = DoorVectorFile.withoutNulls(try JSONSerialization.jsonObject(with: Data(vector.json.utf8)))
        let ours = DoorVectorFile.withoutNulls(try JSONSerialization.jsonObject(with: again))
        XCTAssertEqual(ours as? NSObject, theirs as? NSObject, "\(name) does not read back as the door wrote it")
        let againUnknown = try JSONEncoder().encode(unknown)
        XCTAssertEqual(
            DoorVectorFile.withoutNulls(try JSONSerialization.jsonObject(with: againUnknown)) as? NSObject,
            theirs as? NSObject,
            "\(name): a field the phone does not know changed what it read"
        )
        return decoded
    }

    /// Clause: every field of all three answers is read, unknown fields are
    /// ignored, and the words are main's.
    func testEveryAnswerReadsBackAsTheDoorWroteIt() throws {
        let blocked = try assertRoundTrip(PocketBlockedAnswer.self, "blocked")
        XCTAssertEqual(blocked.rows.map(\.statusTitle), ["Needs input"])
        XCTAssertEqual(blocked.rows.first?.question, "Do you want to **proceed** with `rm -rf build`?")
        XCTAssertEqual(blocked.rows.first?.choices.map(\.marker), ["1", "2"])
        XCTAssertEqual(blocked.rows.first?.dot, .attention)
        XCTAssertEqual(blocked.others.map(\.statusTitle), ["Working", "Idle", "Idle", "Failed (exit 1)"])
        XCTAssertEqual(blocked.others.map(\.machine), [nil, nil, "Mac Pro", nil])
        XCTAssertEqual(blocked.others.last?.dot, .failed)
        XCTAssertEqual(blocked.emptyLine, "Nothing needs you")

        let talk = try assertRoundTrip(PocketSessionAnswer.self, "session-talk")
        XCTAssertEqual(talk.session.turnCount, 45)
        XCTAssertEqual(talk.session.activity?.userMessages, 45)
        XCTAssertEqual(talk.session.statusTitle, "Working")
        XCTAssertNil(talk.session.handoff)

        let waiting = try assertRoundTrip(PocketSessionAnswer.self, "session-waiting")
        XCTAssertNil(waiting.session.activity?.userMessages, "a null count is never a zero")
        XCTAssertNil(waiting.session.lastMessageText)
        XCTAssertEqual(waiting.session.choices.count, 2)

        for name in ["turns-newest", "turns-to-24", "turns-to-4", "turns-quiet", "turns-remote"] {
            _ = try assertRoundTrip(PocketTurnsAnswer.self, name)
        }
        let remote = try JSONDecoder().decode(PocketTurnsAnswer.self, from: Data(try answer("turns-remote").json.utf8))
        XCTAssertNotNil(remote.note, "a remote row's turns carry main's sentence, not an error")
    }

    /// Clause (Phase 316.7): every `/v1/sessions` answer the SHIPPING composer
    /// wrote reads back as the door wrote it, unknown fields ignored, and is
    /// one the Sessions tab draws for the words it echoes: never refused.
    /// vectors.mjs composes two (the integrator's addition to section 9.2),
    /// and since Phase 349 a third, drawn with Rename served; a file with
    /// none predates the route and fails here by name.
    func testTheSessionsAnswersReadBackAndDraw() throws {
        let names = v.answers.keys.filter { $0.hasPrefix("sessions") }.sorted()
        // Phase 349 adds the one drawn with Rename served (`sessions-renames`),
        // and Phase 381 the one a phone that asked for the joins is answered
        // (`sessions-shared`).
        XCTAssertEqual(names, ["sessions-active-none-name", "sessions-all-project", "sessions-renames", "sessions-shared"], "vectors.json holds no /v1/sessions answer: run node build/p316/vectors.mjs")
        for name in names {
            let answer = try assertRoundTrip(PocketSessionsAnswer.self, name)
            let asked = SessionsQuery(
                show: answer.asked.show, group: answer.asked.group, sort: answer.asked.sort,
                agent: answer.asked.agent, machine: answer.asked.machine, with: answer.asked.with
            )
            XCTAssertNoThrow(try SessionsDrawing(answer, asked: asked), "\(name): the shipping composer's answer is refused")
        }
    }

    /// Clause (Phase 381, build/p381/SPEC.md D8, D9, D23): the shipping device
    /// routes' answers to a phone that asked for the joins read back as the
    /// door wrote them, every shared row, group and page carrying its level and
    /// no End or Rename, this Mac's own carrying none, and the list drawn for
    /// the question that asked the joins.
    func testTheSharedAnswersReadBackMarked() throws {
        let sessions = try assertRoundTrip(PocketSessionsAnswer.self, "sessions-shared")
        XCTAssertEqual(sessions.asked.with, .shared)
        let joined = sessions.rows.filter { $0.shared != nil }
        XCTAssertEqual(Set(joined.compactMap(\.shared)), [.read, .readWrite], "the vectors' join is not one row at each level")
        XCTAssertTrue(sessions.rows.contains { $0.shared == nil }, "this Mac's own sessions are gone from the joins' answer")
        for row in joined {
            XCTAssertEqual(row.end, .none, row.sessionId)
            XCTAssertFalse(row.rename, row.sessionId)
            XCTAssertNotNil(sessions.groups[row.groupIndex].shared, "\(row.sessionId)'s group is not marked")
        }
        let drawing = try SessionsDrawing(sessions, asked: SessionsQuery(show: .all, group: .project, sort: .recent, agent: nil, machine: nil, with: .shared))
        XCTAssertEqual(drawing.groups.filter { $0.shared != nil }.count, 1)
        let blocked = try assertRoundTrip(PocketBlockedAnswer.self, "blocked-shared")
        XCTAssertTrue(blocked.rows.contains { $0.shared == .read }, "the joined session that waits is not among the rows that wait")
        let page = try assertRoundTrip(PocketSessionAnswer.self, "session-shared")
        XCTAssertEqual(page.session.shared, .read)
        XCTAssertEqual(page.session.end, .none)
        XCTAssertNil(page.session.endConfirm)
        XCTAssertFalse(page.session.rename)
        // An answer from before this phase carries no mark and no word.
        for name in ["blocked", "sessions-all-project", "session-talk"] {
            XCTAssertFalse(try answer(name).json.contains("\"shared\""), "\(name), an answer from before this phase, moved")
            XCTAssertFalse(try answer(name).json.contains("\"with\""), "\(name), an answer from before this phase, moved")
        }
    }

    /// Clause (Phase 346, build/p346/SPEC.md D6): the start's request is the
    /// one the shipping verifier accepted and the shipping `parseStartBody`
    /// read back: POST, the client's own target, and the body Swift's encoder
    /// writes from `StartBody` with sorted keys, byte for byte, exactly its
    /// three keys (the signature loops above sign and verify it with the rest).
    func testTheStartWriteIsTheDoorsByteForByte() throws {
        let start = try XCTUnwrap(v.requests.first { $0.name == "start" }, "vectors.json carries no start write; run build/p316/vectors.mjs")
        XCTAssertEqual(start.method, "POST")
        XCTAssertEqual(start.target, DoorClient.startTarget)
        let fields = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(start.body.utf8)) as? [String: String])
        XCTAssertEqual(Array(fields.keys).sorted(), ["agent", "project", "write"])
        let body = StartBody(
            agent: try XCTUnwrap(fields["agent"]), project: try XCTUnwrap(fields["project"]), write: try XCTUnwrap(fields["write"])
        )
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        XCTAssertEqual(String(decoding: try encoder.encode(body), as: UTF8.self), start.body)
        XCTAssertTrue(WriteId.isWellFormed(body.write))
    }

    /// Clause (Phase 346, D5): the four start answers the SHIPPING write path
    /// composed read back as the door wrote them, unknown fields ignored, each
    /// by its own rules; and the client takes each as a start's answer to the
    /// vector's request (its id echoed, or `""` with `refused` `malformed`).
    func testTheStartAnswersReadBackAsTheDoorWroteThem() throws {
        let done = try assertRoundTrip(PocketStartAnswer.self, "start-done")
        XCTAssertEqual(done.outcome, .done)
        XCTAssertNotNil(done.session)
        XCTAssertNil(done.sentence)
        let refused = try assertRoundTrip(PocketStartAnswer.self, "start-refused-project")
        XCTAssertEqual(refused.reason, "project")
        XCTAssertNotNil(refused.sentence)
        XCTAssertNil(refused.session)
        let busy = try assertRoundTrip(PocketStartAnswer.self, "start-busy")
        XCTAssertEqual(busy.outcome, .busy)
        XCTAssertNil(busy.reason)
        let malformed = try assertRoundTrip(PocketStartAnswer.self, "start-malformed")
        XCTAssertTrue(malformed.echoesNoId)
        let start = try XCTUnwrap(v.requests.first { $0.name == "start" })
        let sent = try XCTUnwrap((try JSONSerialization.jsonObject(with: Data(start.body.utf8)) as? [String: String])?["write"])
        for name in ["start-done", "start-refused-project", "start-busy", "start-malformed"] {
            let end = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            guard case .answered(let read) = StartResult.of(end, sent: sent) else { return XCTFail("\(name) is not read as the start's answer") }
            XCTAssertFalse(DoorWords.startSentence(for: .answered(read), sample: false).isEmpty, name)
        }
    }

    // MARK: Remove and paste (Phase 348)

    /// Clause (Phase 348, build/p348/SPEC.md D28, section 9.3): the remove and
    /// the paste are the requests the shipping verifier accepted and the
    /// shipping `parseRemoveBody` and `parsePasteBody` read back: POST, the
    /// client's own targets, and the bodies Swift's encoder writes from
    /// `RemoveBody` and `PasteBody` with sorted keys, byte for byte, exactly
    /// their keys. The paste's text holds `/` (which Swift writes `\/`), `"`, a
    /// line break, a tab and an emoji, every one a character the phone's rule
    /// lets through, and a picture with no dialog writes the key as `null`,
    /// because the Mac reads it as always present. The signature loops above
    /// sign and verify both with the rest.
    func testTheRemoveAndThePasteAreTheDoorsByteForByte() throws {
        let byName = Dictionary(uniqueKeysWithValues: v.requests.map { ($0.name, $0) })
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]

        let remove = try XCTUnwrap(byName["remove"], "vectors.json carries no remove write; run node build/p316/vectors.mjs")
        XCTAssertEqual(remove.method, "POST")
        XCTAssertEqual(remove.target, DoorClient.removeTarget)
        let removed = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(remove.body.utf8)) as? [String: String])
        XCTAssertEqual(Array(removed.keys).sorted(), ["session", "write"])
        let removeBody = RemoveBody(session: try XCTUnwrap(removed["session"]), write: try XCTUnwrap(removed["write"]))
        XCTAssertEqual(String(decoding: try encoder.encode(removeBody), as: UTF8.self), remove.body)
        XCTAssertTrue(WriteId.isWellFormed(removeBody.write))

        let paste = try XCTUnwrap(byName["paste"], "vectors.json carries no paste write; run node build/p316/vectors.mjs")
        XCTAssertEqual(paste.method, "POST")
        XCTAssertEqual(paste.target, DoorClient.pasteTarget)
        let pasted = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(paste.body.utf8)) as? [String: Any])
        XCTAssertEqual(pasted.keys.sorted(), ["dialog", "session", "text", "turn", "write"])
        let text = try XCTUnwrap(pasted["text"] as? String)
        let pasteBody = PasteBody(
            dialog: pasted["dialog"] as? String, session: try XCTUnwrap(pasted["session"] as? String), text: text,
            turn: try XCTUnwrap(pasted["turn"] as? String), write: try XCTUnwrap(pasted["write"] as? String)
        )
        XCTAssertEqual(String(decoding: try encoder.encode(pasteBody), as: UTF8.self), paste.body)
        XCTAssertTrue(WriteId.isWellFormed(pasteBody.write))
        XCTAssertTrue(PocketReplyOffer.isQuestionId(pasteBody.turn), pasteBody.turn)
        XCTAssertTrue(pasteBody.dialog.map(PocketReplyOffer.isMark) ?? false, "the vector's paste carries no dialog mark")
        XCTAssertTrue(text.contains("/") && paste.body.contains(#"\/"#), "the vector's text has no slash written as Swift writes it")
        XCTAssertTrue(text.contains("\""), "the vector's text has no quote")
        XCTAssertTrue(text.contains("\n"), "the vector's text has no line break")
        XCTAssertTrue(text.contains("\t"), "the vector's text has no tab")
        XCTAssertTrue(text.unicodeScalars.contains { $0.properties.isEmoji && !$0.isASCII }, "the vector's text has no emoji")
        XCTAssertNil(ScreenPasteRule.refusal(text), "the vector's text is one the phone refuses, so it proves nothing it sends")

        let none = PasteBody(dialog: nil, session: pasteBody.session, text: "x", turn: pasteBody.turn, write: pasteBody.write)
        let noneFields = try XCTUnwrap(try JSONSerialization.jsonObject(with: try encoder.encode(none)) as? [String: Any])
        XCTAssertEqual(noneFields.keys.sorted(), ["dialog", "session", "text", "turn", "write"])
        XCTAssertTrue(noneFields["dialog"] is NSNull, "a picture with no dialog leaves the key out, which the Mac refuses as malformed")
    }

    /// Clause (Phase 348, D39, D40, D54): the remove and paste answers the
    /// SHIPPING write path composed read back as the door wrote them, unknown
    /// fields ignored, each by its own rules (a reason exactly when refused, a
    /// sentence exactly when not done, its own verb); one write's answer is
    /// never read as the other's; the client takes each as its write's answer
    /// to the vector's request (its id echoed, or `""` with `refused`
    /// `malformed`); and the line the phone draws for a refusal is the Mac's
    /// own sentence.
    func testTheRemoveAndPasteAnswersReadBackAsTheDoorWroteThem() throws {
        let done = try assertRoundTrip(PocketRemoveAnswer.self, "remove-done")
        XCTAssertEqual(done.outcome, .done)
        XCTAssertNil(done.reason)
        XCTAssertNil(done.sentence)
        let refused = try assertRoundTrip(PocketRemoveAnswer.self, "remove-refused")
        XCTAssertEqual(refused.outcome, .refused)
        XCTAssertNotNil(refused.reason)
        XCTAssertNotNil(refused.sentence)
        let malformed = try assertRoundTrip(PocketRemoveAnswer.self, "remove-malformed")
        XCTAssertEqual(malformed.write, "")
        XCTAssertEqual(malformed.reason, PocketOpenAnswer.unreadable)

        let pasted = try assertRoundTrip(PocketPasteAnswer.self, "paste-done")
        XCTAssertEqual(pasted.outcome, .done)
        XCTAssertNil(pasted.sentence)
        let machine = try assertRoundTrip(PocketPasteAnswer.self, "paste-refused-machine")
        XCTAssertEqual(machine.outcome, .refused)
        XCTAssertEqual(machine.reason, "machine")
        XCTAssertNotNil(machine.sentence)
        let unread = try assertRoundTrip(PocketPasteAnswer.self, "paste-malformed")
        XCTAssertEqual(unread.write, "")
        XCTAssertEqual(unread.reason, PocketOpenAnswer.unreadable)

        for name in ["remove-done", "remove-refused"] {
            XCTAssertThrowsError(try JSONDecoder().decode(PocketPasteAnswer.self, from: Data(try answer(name).json.utf8)), "\(name) reads as a paste's answer")
        }
        for name in ["paste-done", "paste-refused-machine"] {
            XCTAssertThrowsError(try JSONDecoder().decode(PocketRemoveAnswer.self, from: Data(try answer(name).json.utf8)), "\(name) reads as a remove's answer")
        }

        let sentOf = { (request: String) throws -> String in
            let body = try XCTUnwrap(self.v.requests.first { $0.name == request }?.body, "no \(request) request")
            return try XCTUnwrap((try JSONSerialization.jsonObject(with: Data(body.utf8)) as? [String: Any])?["write"] as? String)
        }
        let removeSent = try sentOf("remove")
        for name in ["remove-done", "remove-refused", "remove-malformed"] {
            let end = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            guard case .answered(let read) = RemoveResult.of(end, sent: removeSent) else { return XCTFail("\(name) is not read as the remove's answer") }
            let line = DoorWords.removeSentence(for: .answered(read))
            XCTAssertEqual(line, read.outcome == .done ? Copy.remove : read.sentence, name)
            XCTAssertFalse(line.isEmpty, name)
            let other = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            if read.outcome != .refused || read.reason != PocketOpenAnswer.unreadable {
                XCTAssertEqual(RemoveResult.of(other, sent: String(repeating: "0", count: WriteId.hexCount)), .noAnswer, "\(name) is read as the answer to another write")
            }
        }
        let pasteSent = try sentOf("paste")
        for name in ["paste-done", "paste-refused-machine", "paste-malformed"] {
            let end = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            guard case .answered(let read) = PasteResult.of(end, sent: pasteSent) else { return XCTFail("\(name) is not read as the paste's answer") }
            let line = DoorWords.pasteSentence(for: .answered(read))
            XCTAssertEqual(line, read.outcome == .done ? Copy.replySent : read.sentence, name)
            XCTAssertFalse(line.isEmpty, name)
        }
        let crossed = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer("remove-done").json.utf8))), handed: true)
        XCTAssertEqual(PasteResult.of(crossed, sent: removeSent), .noAnswer, "a remove's answer is read as a paste's")
    }

    /// Clause (Phase 348, D39, D41, D43, D30): the session the SHIPPING
    /// composer drew with Remove offered reads back whole, carrying the Mac's
    /// own confirmation (title, body and label, Remove's own words), and a
    /// session with Remove not offered carries none; a picture of a session on
    /// this Mac whose Allow of `paste` holds says the Mac takes a paste and
    /// carries its marks, each a row with a row after it, which the phone
    /// draws as joined rows; and a page of history carries its own marks.
    func testTheRemoveConfirmTheMarksAndThePasteFlagArriveAsComposed() throws {
        let ended = try assertRoundTrip(PocketSessionAnswer.self, "session-ended")
        let confirm = try XCTUnwrap(ended.session.removeConfirm, "the ended session carries no remove confirmation")
        XCTAssertEqual(confirm.confirmLabel, Copy.remove)
        XCTAssertTrue(confirm.title.hasPrefix(Copy.remove), confirm.title)
        XCTAssertFalse(confirm.body.isEmpty)
        for live in ["session-talk", "session-waiting"] {
            let talk = try JSONDecoder().decode(PocketSessionAnswer.self, from: Data(try answer(live).json.utf8))
            XCTAssertNil(talk.session.removeConfirm, "\(live) offers Remove while it runs")
        }

        let screen = try JSONDecoder().decode(PocketScreenAnswer.self, from: Data(try answer("screen-paste").json.utf8))
        let drawn = try XCTUnwrap(screen.screen, "screen-paste carries no picture")
        XCTAssertTrue(drawn.paste, "screen-paste does not say the Mac takes a paste")
        XCTAssertFalse(drawn.wraps.isEmpty, "screen-paste carries no marks")
        let picture = ScreenPicture(drawn, revision: screen.revision, holds: { _ in true })
        XCTAssertTrue(picture.paste)
        XCTAssertEqual(picture.rows.indices.filter { picture.rows[$0].wrapped }, drawn.wraps)
        let older = try JSONDecoder().decode(PocketScreenAnswer.self, from: Data(try answer("screen-sample").json.utf8))
        XCTAssertFalse(try XCTUnwrap(older.screen).paste, "a picture that says nothing of paste is drawn with Paste")

        let page = try JSONDecoder().decode(PocketScrollbackAnswer.self, from: Data(try answer("scrollback-wraps").json.utf8))
        XCTAssertFalse(page.wraps.isEmpty, "scrollback-wraps carries no marks")
        XCTAssertTrue(page.wraps.allSatisfy { $0 >= 0 && $0 < page.rows.count - 1 }, "a page's mark names its last row or none")
    }

    // MARK: Rename (Phase 349)

    /// Clause (Phase 349, build/p349/SPEC.md D6, §9.3): the rename is the
    /// request the shipping verifier accepted and the shipping
    /// `parseRenameBody` read back: POST, the client's own target, and the
    /// body Swift's encoder writes from `RenameBody` with sorted keys, byte for
    /// byte, exactly its three keys. The signature loops above sign and verify
    /// it with the rest.
    func testTheRenameIsTheDoorsByteForByte() throws {
        let rename = try XCTUnwrap(v.requests.first { $0.name == "rename" }, "vectors.json carries no rename write; run node build/p316/vectors.mjs")
        XCTAssertEqual(rename.method, "POST")
        XCTAssertEqual(rename.target, DoorClient.renameTarget)
        let fields = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(rename.body.utf8)) as? [String: String])
        XCTAssertEqual(Array(fields.keys).sorted(), ["name", "session", "write"])
        let body = RenameBody(name: try XCTUnwrap(fields["name"]), session: try XCTUnwrap(fields["session"]), write: try XCTUnwrap(fields["write"]))
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        XCTAssertEqual(String(decoding: try encoder.encode(body), as: UTF8.self), rename.body)
        XCTAssertTrue(WriteId.isWellFormed(body.write))
    }

    /// Clause (Phase 349, D21): the eight rename answers the SHIPPING verb and
    /// write path composed read back as the door wrote them, unknown fields
    /// ignored, each by its own rules (a reason exactly when refused, a
    /// sentence exactly when not done, a name exactly when done); the client
    /// takes each as the rename's answer to the vector's request (its id
    /// echoed, or `""` with `refused` `malformed`) and never as the answer to
    /// another write's id; the line the phone draws is the Mac's own; and no
    /// other write's answer is ever a rename's.
    func testTheRenameAnswersReadBackAsTheDoorWroteThem() throws {
        let names = v.answers.keys.filter { $0.hasPrefix("rename-") }.sorted()
        XCTAssertEqual(names, [
            "rename-busy", "rename-done", "rename-failed", "rename-malformed",
            "rename-refused-changed", "rename-refused-gone", "rename-refused-name", "rename-refused-unreachable"
        ], "vectors.json holds no rename answers: run node build/p316/vectors.mjs")
        let request = try XCTUnwrap(v.requests.first { $0.name == "rename" }, "vectors.json carries no rename write")
        let sent = try XCTUnwrap((try JSONSerialization.jsonObject(with: Data(request.body.utf8)) as? [String: Any])?["write"] as? String)
        for name in names {
            let read = try assertRoundTrip(PocketRenameAnswer.self, name)
            XCTAssertEqual(read.verb, PocketRenameAnswer.verbWord, name)
            let end = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            guard case .answered(let taken) = RenameResult.of(end, sent: sent) else { return XCTFail("\(name) is not read as the rename's answer") }
            let line = DoorWords.renameSentence(for: .answered(taken), sample: false)
            XCTAssertEqual(line, taken.outcome == .done ? Copy.rename : taken.sentence, name)
            XCTAssertFalse(line.isEmpty, name)
            if !taken.echoesNoId {
                XCTAssertEqual(RenameResult.of(end, sent: String(repeating: "0", count: WriteId.hexCount)), .noAnswer, "\(name) is read as the answer to another write")
            }
        }
        let done = try JSONDecoder().decode(PocketRenameAnswer.self, from: Data(try answer("rename-done").json.utf8))
        XCTAssertEqual(done.outcome, .done)
        XCTAssertFalse(try XCTUnwrap(done.name).isEmpty)
        for (name, reason) in [("rename-refused-name", "name"), ("rename-refused-changed", "changed"), ("rename-refused-gone", "gone"), ("rename-refused-unreachable", "unreachable")] {
            let refused = try JSONDecoder().decode(PocketRenameAnswer.self, from: Data(try answer(name).json.utf8))
            XCTAssertEqual(refused.reason, reason, name)
            XCTAssertNil(refused.name, name)
        }
        XCTAssertTrue(try JSONDecoder().decode(PocketRenameAnswer.self, from: Data(try answer("rename-malformed").json.utf8)).echoesNoId)
        // Every other write's answer, refused as a rename's, and a rename's as theirs.
        let others = v.answers.keys.filter { key in ["end-", "choose-", "say-", "keys-", "start-", "remove-", "paste-"].contains { key.hasPrefix($0) } }.sorted()
        XCTAssertGreaterThanOrEqual(others.count, 15, "the vectors hold fewer write answers than Phase 348 left")
        for name in others {
            XCTAssertThrowsError(try JSONDecoder().decode(PocketRenameAnswer.self, from: Data(try answer(name).json.utf8)), "\(name) reads as a rename's answer")
            let end = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer(name).json.utf8))), handed: true)
            XCTAssertEqual(RenameResult.of(end, sent: sent), .noAnswer, "\(name) is taken as a rename's answer")
        }
        let renamed = ExchangeEnd(result: .success(DoorReply(status: 200, body: Data(try answer("rename-done").json.utf8))), handed: true)
        XCTAssertEqual(RemoveResult.of(renamed, sent: sent), .noAnswer, "a rename's answer is read as a remove's")
        XCTAssertEqual(StartResult.of(renamed, sent: sent), .noAnswer, "a rename's answer is read as a start's")
    }

    /// Clause (Phase 349, D3, D14, bb5): the offers the SHIPPING composers drew
    /// with `rename` served read back whole: a blocked row, the detail and a
    /// Sessions row carry `rename` exactly where the door wrote it (and a
    /// session ended on another machine none, D3), the Sessions answer
    /// carries `renames`, and every answer from before this phase carries
    /// neither, so it reads exactly as it did.
    func testTheRenameOffersArriveAsComposed() throws {
        let blocked = try assertRoundTrip(PocketBlockedAnswer.self, "blocked-rename")
        let session = try assertRoundTrip(PocketSessionAnswer.self, "session-rename")
        let sessions = try assertRoundTrip(PocketSessionsAnswer.self, "sessions-renames")
        XCTAssertTrue(session.session.rename, "the detail drawn with Rename served offers none")
        XCTAssertTrue(sessions.renames, "the Sessions answer drawn with Rename served does not say it renames")
        var offered = 0
        var plain = 0
        let rawBlocked = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(try answer("blocked-rename").json.utf8)) as? [String: Any])
        let blockedRows = ((rawBlocked["rows"] as? [[String: Any]]) ?? []) + ((rawBlocked["others"] as? [[String: Any]]) ?? [])
        for (row, raw) in zip(blocked.rows + blocked.others, blockedRows) {
            XCTAssertEqual(row.rename, (raw["rename"] as? Bool) ?? false, row.sessionId)
            if row.rename { offered += 1 } else { plain += 1 }
        }
        let rawSessions = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(try answer("sessions-renames").json.utf8)) as? [String: Any])
        for (row, raw) in zip(sessions.rows, (rawSessions["rows"] as? [[String: Any]]) ?? []) {
            XCTAssertEqual(row.rename, (raw["rename"] as? Bool) ?? false, row.sessionId)
            if row.rename { offered += 1 } else { plain += 1 }
        }
        XCTAssertGreaterThan(offered, 0, "no row offers Rename")
        XCTAssertGreaterThan(plain, 0, "every row offers Rename, the ended remote one among them")
        let asked = SessionsQuery(show: sessions.asked.show, group: sessions.asked.group, sort: sessions.asked.sort, agent: sessions.asked.agent, machine: sessions.asked.machine, with: sessions.asked.with)
        XCTAssertNoThrow(try SessionsDrawing(sessions, asked: asked), "the shipping composer's answer with Rename served is refused")
        for name in ["blocked", "sessions-all-project", "sessions-active-none-name"] {
            let raw = try answer(name).json
            XCTAssertFalse(raw.contains("\"rename\"") || raw.contains("\"renames\""), "\(name), an answer from before this phase, moved")
        }
        XCTAssertFalse(try JSONDecoder().decode(PocketBlockedAnswer.self, from: Data(try answer("blocked").json.utf8)).rows.contains { $0.rename })
        XCTAssertFalse(try JSONDecoder().decode(PocketSessionsAnswer.self, from: Data(try answer("sessions-all-project").json.utf8)).renames)
    }

    /// Clause (Phase 349, bd6, D5): the phone's `NameRule` IS the Mac's rule,
    /// held to what the SHIPPING `trimmedSessionName` and
    /// `sessionNameRefusal` wrote: the cap; over the whole BMP, the code units
    /// the trim takes and the ones the rule refuses, read one at a time as the
    /// Mac read them (a surrogate, which no Swift string holds alone, is the
    /// Mac's to judge); and every row a Swift string can hold judged as the
    /// Mac judged it: its reason, its sentence (Copy.swift's word, the Mac's
    /// own), and what the trim leaves, unit for unit. A row no Swift string can
    /// hold carries a lone surrogate, and only such a row carries no text.
    func testTheNameRuleIsTheMacsOwn() throws {
        let names = try XCTUnwrap(v.names, "vectors.json carries no names section: run node build/p316/vectors.mjs")
        XCTAssertEqual(names.maxUnits, NameRule.maxUnits, "the phone's cap is not the Mac's")
        var trimmed: [Int] = []
        var refused: [Int] = []
        for value in 0...0xFFFF {
            guard let scalar = UnicodeScalar(UInt32(value)) else { continue }
            let unit = String(scalar)
            if NameRule.trimmed(unit).isEmpty { trimmed.append(value) }
            if NameRule.refusal("a" + unit + "b")?.reason == .character { refused.append(value) }
        }
        let surrogates = 0xD800...0xDFFF
        XCTAssertEqual(trimmed, names.trimmed.sorted(), "the phone trims other code units than the Mac")
        XCTAssertEqual(Set(names.trimmed.map(UInt32.init)), NameRule.trimmedAway)
        XCTAssertEqual(trimmed.count, 25)
        XCTAssertEqual(refused, names.refused.filter { !surrogates.contains($0) }.sorted(), "the phone refuses other code units than the Mac")
        XCTAssertEqual(refused.count, 76)
        let macSurrogates = names.refused.filter { surrogates.contains($0) }.sorted()
        XCTAssertTrue(macSurrogates.isEmpty || macSurrogates == Array(surrogates), "the Mac refuses some lone surrogates and not others")

        let words = [Copy.nameEmpty, Copy.nameTooLong, Copy.nameCharacter]
        var judged = 0
        var macAlone = 0
        var reasons: Set<String> = []
        for (k, row) in names.rows.enumerated() {
            let wellFormed = String(decoding: row.units.map { UInt16($0) }, as: UTF16.self).utf16.map(Int.init) == row.units
            if let sentence = row.sentence { XCTAssertTrue(words.contains(sentence), "row \(k): the Mac's sentence \(sentence) is not Copy.swift's") }
            XCTAssertEqual(row.reason == nil, row.sentence == nil, "row \(k): a reason without a sentence, or a sentence without a reason")
            guard let text = row.text else {
                macAlone += 1
                XCTAssertFalse(wellFormed, "row \(k) carries no text but its units are a string Swift holds")
                continue
            }
            XCTAssertTrue(wellFormed, "row \(k) carries text, yet its units hold a lone surrogate")
            XCTAssertEqual(text.utf16.map(Int.init), row.units, "row \(k): its text is not its units")
            let refusal = NameRule.refusal(text)
            XCTAssertEqual(refusal?.reason.rawValue, row.reason, "row \(k) \(row.units.map { String($0, radix: 16) }): the phone's reason is not the Mac's")
            XCTAssertEqual(refusal?.sentence, row.sentence, "row \(k): the phone's sentence is not the Mac's")
            XCTAssertEqual(NameRule.trimmed(text).utf16.map(Int.init), row.trimmedUnits, "row \(k): the phone's trim leaves other units than the Mac's")
            reasons.insert(row.reason ?? "taken")
            judged += 1
        }
        XCTAssertGreaterThan(judged, 100, "the vectors judge too few names to hold the rule")
        XCTAssertGreaterThan(macAlone, 0, "no row holds a lone surrogate, which only the Mac can judge")
        XCTAssertEqual(reasons, ["taken", "empty", "long", "character"], "the rows do not reach every verdict")
    }

    /// Clause: the ask arrives exactly as he typed it, markdown characters and
    /// all, and so does the answer; the phone decodes and never rewrites.
    func testTheAskAndTheAnswerArriveVerbatim() throws {
        let page = try JSONDecoder().decode(PocketTurnsAnswer.self, from: Data(try answer("turns-to-24").json.utf8))
        let seven = try XCTUnwrap(page.turns.first { $0.index == 7 })
        XCTAssertEqual(seven.askText, "Keep **this** plain and _that_ `too`")
        XCTAssertEqual(seven.answerText, "**x** is bold here, and `code` is code")
        let newest = try JSONDecoder().decode(PocketTurnsAnswer.self, from: Data(try answer("turns-newest").json.utf8))
        let last = try XCTUnwrap(newest.turns.last)
        XCTAssertNil(last.answerText)
        XCTAssertNotNil(last.absence, "a turn with no answer carries main's sentence")
        XCTAssertNotNil(newest.turns.first { $0.index == 30 }?.notice)
    }

    /// Clause: paging back from the newest turn reaches the first, every turn
    /// once, in order, and then stops: 45 turns, the count on record.
    func testPagingTheDoorsPagesReachesTheFirstTurn() throws {
        let decode = { (name: String) -> PocketTurnsAnswer in
            try JSONDecoder().decode(PocketTurnsAnswer.self, from: Data(try self.answer(name).json.utf8))
        }
        let newest = try decode("turns-newest")
        var pages = TurnPages(sessionId: newest.sessionId)
        try pages.acceptNewest(newest)
        XCTAssertEqual(pages.olderBound, 24)
        try pages.acceptOlder(try decode("turns-to-24"), askedTo: 24)
        XCTAssertEqual(pages.olderBound, 4)
        try pages.acceptOlder(try decode("turns-to-4"), askedTo: 4)
        XCTAssertNil(pages.olderBound)
        XCTAssertFalse(pages.hasOlder)
        XCTAssertEqual(pages.turns.map(\.index), Array(0..<45))
        let talk = try JSONDecoder().decode(PocketSessionAnswer.self, from: Data(try answer("session-talk").json.utf8))
        XCTAssertEqual(pages.turns.count, talk.session.turnCount)
    }
}

// MARK: - The vector file

/// `ios/TortieTests/Fixtures/vectors.json`, typed.
struct DoorVectorFile: Decodable {
    struct Keys: Decodable {
        let phoneSigningSeed, phoneExchangeSeed, macSigningSeed, macExchangeSeed: String
        let phoneSigningKey, phoneExchangeKey, macSigningKey, macExchangeKey: String
        let clientKey, clientKeyX963, clientKeyPkcs8: String
    }
    struct Identity: Decodable {
        let phoneId, fingerprint, binding, clientPin: String
    }
    struct Client: Decodable {
        let clientKey, certificateDer: String
    }
    struct Request: Decodable {
        let name, method, target, body, bodySha256, timestamp, nonce, canonical, signature: String
        let id: String?
    }
    struct Tampered: Decodable {
        let signedFor, target, canonical, doorSays: String
    }
    /// Phase 317: the end write's signature over its body with one byte
    /// changed. Optional so a file written before it fails the one test that
    /// reads it, by name.
    struct WriteTampered: Decodable {
        let signedFor, body, bodySha256, canonical, doorSays: String
    }
    struct Pin: Decodable {
        let name, certificateDer, certificateFingerprint, publicKeyFingerprint, pin: String
    }
    struct Seal: Decodable {
        struct FromDoor: Decodable { let body, plaintext: String }
        struct FromPhone: Decodable { let iv, plaintext, ct, tag, proof, sig, body: String }
        let secret, challenge, label: String
        let fromDoor: FromDoor
        let fromPhone: FromPhone
    }
    struct PairAnswers: Decodable {
        let pending, refused, allowed: String
        /// Phase 316.5: the `pending` of a Mac that can send an alert. Optional
        /// so a file written before it fails the one test that reads it, by
        /// name, rather than every test that reads the file.
        let pendingSends: String?
    }
    struct QR: Decodable {
        let name, payload: String
    }
    struct Answer: Decodable {
        let json, withUnknown: String
    }
    /// Phase 316.5: the presentation with an alert address, and what the
    /// shipping opener read out of it.
    struct PushSeal: Decodable {
        struct Opened: Decodable { let pushToken, pushEnvironment: String }
        let token, environment, iv, plaintext, ct, tag, proof, sig, body: String
        let opened: Opened
    }
    /// Phase 316.5: one of Phase 314's alert shapes and the tap it is.
    struct Alert: Decodable {
        struct Tap: Decodable { let kind: String; let session: String? }
        let name, payload: String
        let tap: Tap
    }

    let keys: Keys
    let identity: Identity
    let requests: [Request]
    let tampered: Tampered
    let writeTampered: WriteTampered?
    /// Phase 337: a keys write's signature over its body with one byte
    /// changed. Optional so a file written before it fails the one test that
    /// reads it, by name.
    let keysTampered: WriteTampered?
    /// Phase 337.1: a page's signature presented with one byte of its target
    /// changed. Optional so a file written before it fails the one test that
    /// reads it, by name.
    let scrollbackTampered: Tampered?
    let pins: [Pin]
    let client: Client
    let seal: Seal
    let qr: [QR]
    let pairAnswers: PairAnswers
    let answers: [String: Answer]
    let pushSeal: PushSeal
    let alerts: [Alert]
    /// Phase 349 (D5): the one name rule as the SHIPPING `trimmedSessionName`
    /// and `sessionNameRefusal` judged it. Optional so a file written before
    /// it fails the one test that reads it, by name.
    let names: Names?

    /// Phase 349 (D5, bd6): the cap; every BMP code unit the trim takes from
    /// the ends of a name (`trimmed`) and every one the rule refuses inside one
    /// (`refused`), each read one code unit at a time; and the rows, each with
    /// its UTF-16 `units`, its `text` (null where no Swift string can hold it:
    /// a lone surrogate, which the Mac alone judges), what the trim leaves,
    /// and the rule's reason and sentence (both null for a name it takes).
    struct Names: Decodable {
        struct Row: Decodable {
            let units: [Int]
            let text: String?
            let trimmedUnits: [Int]
            let reason: String?
            let sentence: String?
        }
        let maxUnits: Int
        let trimmed: [Int]
        let refused: [Int]
        let rows: [Row]
    }

    /// The file beside this one in the checkout, which a Simulator process can
    /// read; the copy in the test bundle when there is one.
    static func load() throws -> DoorVectorFile {
        let beside = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent()
            .appendingPathComponent("Fixtures")
            .appendingPathComponent("vectors.json")
        let bundled = Bundle(for: DoorVectorTests.self).url(forResource: "vectors", withExtension: "json")
        let url = FileManager.default.fileExists(atPath: beside.path) ? beside : (bundled ?? beside)
        return try JSONDecoder().decode(DoorVectorFile.self, from: Data(contentsOf: url))
    }

    /// A JSON value with every null member removed, recursively.
    static func withoutNulls(_ value: Any) -> Any {
        if let object = value as? [String: Any] {
            var out: [String: Any] = [:]
            for (key, member) in object where !(member is NSNull) {
                out[key] = withoutNulls(member)
            }
            return out as NSDictionary
        }
        if let array = value as? [Any] {
            return array.map(withoutNulls) as NSArray
        }
        return value
    }
}
