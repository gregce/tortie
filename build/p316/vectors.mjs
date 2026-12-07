#!/usr/bin/env node
/**
 * `node build/p316/vectors.mjs [--check]` — the phone's test vectors, written
 * by the SHIPPING TypeScript (Phase 316.2, build/p316/SPEC.md §4 S2).
 *
 * WHY IT EXISTS. The iPhone app's door client is Swift, and the door is
 * TypeScript. Nothing in the tree may say what the door expects twice, so the
 * Swift is held to vectors that the door's own functions produce, byte for
 * byte, in `ios/TortieTests/Fixtures/vectors.json`:
 *
 *   keys      five keys from fixed, public seeds: the phone's two, the Mac's
 *             two, and the phone's P-256 CLIENT key (Phase 330). They are TEST
 *             KEYS that pair with nothing, derived from their labels so
 *             anybody can regenerate them; no key of anybody's is read.
 *   identity  `phoneIdOf`, `pairFingerprint` over all three of the phone's keys
 *             (`tortie-pocket-fp-v2`), `pairingBinding` (from the Mac's side;
 *             the Swift derives the same binding from the phone's) and
 *             `clientKeyPinOf`, the pin the door admits the client key by.
 *   requests  `canonicalRequestText` and `signAsPhone` (Node's Ed25519 is
 *             deterministic) for seven requests, each ACCEPTED by the shipping
 *             `PocketRequestVerifier` here over the phone's own channel, and
 *             one tampered target it refuses `signature`. The targets are
 *             spelled the way the Swift client spells them, and the door's own
 *             URL parser reads each back to the same bytes and the same `id`.
 *             Phase 317 adds the WRITE (build/p317/SPEC.md §6.3): `POST
 *             /v1/end` with a fixed body, the bytes Swift's JSONEncoder writes
 *             with `.sortedKeys`, at most its route's cap in the shipping
 *             `POCKET_WRITE_BODY_CAPS`. (Its fix round took `POST /v1/unpair`
 *             out, and its vector with it.) Phase 316.7 adds `GET
 *             /v1/sessions` (build/p3167/SPEC.md §6.4.2, §9.2): every
 *             parameter set, in the one order `DoorClient.sessionsTarget`
 *             writes them (show, group, sort, agent, machine), with the words
 *             it asks as `asked`; the shipping `readSessionsQuery` reads the
 *             door's own parse of the target back to exactly those words, and
 *             the route is one of the shipping `POCKET_ROUTE_IDS`. It is
 *             appended, so every earlier request keeps its clock and nonce.
 *   writeTampered  (Phase 317) the end write's signature presented over its
 *             body with ONE BYTE CHANGED, which the shipping verifier refuses
 *             `signature`: the body is covered, not only the target.
 *             Phase 318 adds the press and the message (build/p318/SPEC.md
 *             §6.3): `POST /v1/choose` and `POST /v1/say`, each body written
 *             AS SWIFT WRITES IT, keys sorted and every `/` escaped `\/`, the
 *             message's text holding `/`, `"`, a line break and an emoji (built
 *             from its code point here, so this file holds no such character);
 *             each accepted by the shipping verifier over the phone's channel,
 *             each at most its route's shipping cap, and each read back by
 *             JSON.parse, the Mac's own reader, to the same fields.
 *   replyTampered  (Phase 318) the say write's signature presented over its
 *             body with one byte changed: refused `signature`.
 *             Phase 346 adds the START (build/p346/SPEC.md D6, §4.17): `POST
 *             /v1/start` with `{agent, project, write}` as Swift writes it,
 *             keys sorted, accepted by the shipping verifier over the phone's
 *             channel, at most the route's shipping cap, and read back by the
 *             shipping `parseStartBody` to the very ids written; and four
 *             start answers (`start-done`, `start-refused-project`,
 *             `start-busy`, `start-malformed`), each the shipping write path's
 *             `startAnswer` over that body (or the body cut short) with a door
 *             whose served set holds `start`, the busy one a second phone's
 *             while the first start is still acting.
 *             Phase 348 adds REMOVE and PASTE (build/p348/SPEC.md D27, D28,
 *             §4.2, §4.6): `POST /v1/remove` with `{session, write}` and
 *             `POST /v1/paste` with `{dialog, session, text, turn, write}`,
 *             each as Swift writes it, keys sorted and every `/` escaped,
 *             the paste's text holding `/`, `"`, a line feed, a tab and an
 *             emoji (built from its code point); each accepted by the
 *             shipping verifier over the phone's channel, at most its route's
 *             shipping cap, and read back by the shipping `parseRemoveBody`
 *             and `parsePasteBody` to the very fields written; and their
 *             answers (`remove-done`, `remove-refused`, `remove-malformed`,
 *             `paste-done`, `paste-refused-machine`, `paste-malformed`), each
 *             from a fresh shipping write path whose served set holds the
 *             route, the act recorded.
 *             Phase 349 adds RENAME (build/p349/SPEC.md §4.1, §4.2, D6, D21):
 *             `POST /v1/rename` with `{name, session, write}` as Swift writes
 *             it, keys sorted and every `/` escaped, the name holding spaces at
 *             both ends, `/`, `"` and an emoji (built from its code point);
 *             accepted by the shipping verifier over the phone's channel, at
 *             most the route's shipping cap, and read back by the shipping
 *             `parseRenameBody` to the very fields written, the name AS SENT.
 *             Its eight answers (`rename-done`, `rename-failed`,
 *             `rename-busy`, `rename-malformed`, `rename-refused-name`,
 *             `rename-refused-changed`, `rename-refused-gone`,
 *             `rename-refused-unreachable`) are each a fresh shipping write
 *             path's over the SHIPPING verb itself
 *             (`createPocketWrites(...).rename`, src/main/sessions/pocket-writes.ts)
 *             over a fake core that records what the Mac's own rename was
 *             handed, so every word in them is the verb's own: the done one
 *             names what main stored (the name trimmed), every one echoes the
 *             request's write id but the malformed one, and
 *             `rename-refused-name` is the Mac's answer to a body no phone
 *             whose rule holds would send (a right-to-left override inside the
 *             name).
 *   names     (Phase 349, D5) the one name rule, read off the SHIPPING
 *             `trimmedSessionName` and `sessionNameRefusal`
 *             (src/shared/session-names.ts): `maxUnits`; `trimmed`, every BMP
 *             code unit the trim takes from the ends of a name, and `refused`,
 *             every BMP code unit the rule refuses inside one, each read ONE
 *             CODE UNIT AT A TIME and held to D5's list, which this file spells
 *             once; and `rows`, 157 names, each with its UTF-16 `units`, its
 *             `text` (null where Node's `isWellFormed` says no Swift string can
 *             hold it, the six lone-surrogate rows the Mac alone judges), the
 *             `trimmedUnits` the shipping trim leaves, and the shipping rule's
 *             `reason` and `sentence`, each verdict held to D5 re-derived here.
 *             The phone's `NameRule` is held to every row it can hold.
 *   pins      two door certificates issued by the shipping `tls.ts` for the
 *             public name, with the `publicKeyFingerprint` it reports and the
 *             QR pin `spkiPinOf` makes of it.
 *   client    the client certificate the shipping `issueClientCertificate`
 *             issued over the client key, signed by the first door's key. The
 *             Swift must build a SecCertificate from it and read back `ck`.
 *   pushSeal  the presentation carrying an alert address (Phase 316.5): the
 *             phone's plaintext with `ape` and `apt` (keys sorted, as Swift's
 *             JSONEncoder writes them) sealed at a fixed nonce and signed, which
 *             the SHIPPING `openPresentation` must open to exactly that token
 *             and environment. The Swift must write the same plaintext.
 *   alerts    Phase 314's three alert shapes, composed by the SHIPPING
 *             `composeAlert` and `composeBadge` (src/main/push/alert.ts) over
 *             the shipping `/v1/blocked` rows below, each with the tap the
 *             phone's `AlertTap.parse` must answer: the single alert opens the
 *             session its row names, the count alert and the badge the list.
 *   seal      the presentation v2 (Phase 330): the window's challenge
 *             (`pairingChallengeOf`), the proof text (`presentationProofText`),
 *             the shipping `sealPresentationAsPhone` output, which the Swift
 *             must OPEN to the same plaintext; and the phone's own sealing of
 *             its own plaintext under a fixed nonce, signed by Node over the
 *             same proof, which the shipping opener must open to the same keys
 *             and label and whose signature holds over the shipping proof.
 *   qr        two QR v:3 payloads from the shipping `PocketPairing.open`, one
 *             per public port.
 *   pairAnswers  `/pair`'s three answers as the shipping handler writes them:
 *             `pending` and `refused` from the shipping `present`, and
 *             `allowed` carrying the client certificate above; and (Phase
 *             316.5, research 136 §9) `pendingSends`, the `pending` a Mac that
 *             can send an alert answers, `{"state":"pending","alerts":true}`,
 *             the one cue on which the phone asks iOS for alerts. A Mac that
 *             cannot send answers `pending` byte for byte as before.
 *   answers   the three reads composed by the shipping `createPocketRoutes`,
 *             turns through the shipping `readPocketTurns`, over fixed facts
 *             at a fixed clock; each also with fields the phone does not know.
 *             Since Phase 317 every row carries the End the SHIPPING
 *             `endOfferOf` (src/main/sessions/pocket-writes.ts) decides over
 *             it, its manifest record and whether Tortie holds a row for its
 *             machine, and a session offered End carries the Mac's own
 *             `endConfirm`: a running, a waiting and an idle session are
 *             offered End and End these, the idle one on a machine Tortie
 *             holds no row for is offered End alone (`batch: false`, the Mac
 *             batch's one narrowing), and the exited one is offered nothing.
 *             Since Phase 318 every `/v1/session` answer carries `reply`,
 *             composed field by field by the SHIPPING `session()` over a fixed
 *             offer: the waiting session's options pressable under a question
 *             id and a mark, the talking session `canSay`.
 *             Since Phase 316.7, two `/v1/sessions` answers composed by the
 *             SHIPPING `routes.sessions` over the same facts (All under
 *             projects by Recent activity, and Active with no grouping by
 *             Name), so the phone's decoder and its SessionsDrawing meet main's
 *             own bytes in DoorVectorTests.
 *             Since Phase 333.11 (build/p33311/SPEC.md §7, D12), the answers
 *             the vectors never composed, so every route the phone calls has
 *             a shipping instance for the frozen set to hold: a page of
 *             history (`scrollback-page`) composed by the SHIPPING
 *             `routes.scrollback` over the scrollback request's own ask, its
 *             rows the committed screen sample's lines and styles cut to the
 *             ask's `wrap`, and the page's absence on an exited session
 *             (`scrollback-ended`); the screen `unchanged` for the sample's
 *             own revision (`screen-unchanged`) and its absence on an exited
 *             session (`screen-ended`), by the SHIPPING `routes.screen`, the
 *             facts deciding live or ended by the shipping `screenLive`; and
 *             Since Phase 348 (D30, D43, D49): `session-ended`, an exited
 *             session's answer from a door that serves `remove`, carrying the
 *             Mac's own `removeConfirm` (the shipping `removeVerdict` passing,
 *             in `removeSessionConfirm`'s words); `screen-paste`, the sample's
 *             screen from a door that serves `paste`, carrying `paste` and the
 *             rows marked wrapped as the route copies them; and
 *             `scrollback-wraps`, a page carrying its marks.
 *             Since Phase 349 (D3, D14, bb5): `blocked-rename`,
 *             `session-rename` and `sessions-renames`, from a SEPARATE
 *             composer whose facts carry the rename offer the shipping
 *             `renameOfferOf` decides over each row and `renames: true`, over
 *             the facts' sessions and ONE more, a session that ended on
 *             another machine, which D3 offers no Rename; so no earlier answer
 *             moves a byte.
 *             Since Phase 381 (build/p381/SPEC.md D1, D8, D22, D27): the two
 *             reads phone build 14 sends that build 13 did not,
 *             `blocked-with-shared` (`/v1/blocked?with=shared`) and
 *             `sessions-with-shared` (the sessions request's words with the
 *             joins' word last), each read back by the shipping
 *             `sharedWordOf` and, for the sessions one, the rest by the
 *             shipping `readSessionsQuery`; and three answers composed by the
 *             SHIPPING `createDeviceRoutes` for a phone over a SEPARATE
 *             `createPhoneShares` whose facts list the facts' sessions and two
 *             made-up sessions of a project the Mac joined, one at Read and
 *             waiting, one at Read and write (`sessions-shared`,
 *             `blocked-shared`, `session-shared`), each shared row and group
 *             marked with its level and offering no End or Rename; so no
 *             earlier answer moves a byte.
 *             five write answers (`end-done`, `choose-changed`, `say-failed`,
 *             `keys-done`, `end-malformed`), each from a FRESH shipping
 *             `createPocketWriteHandler` handed the very bodies the request
 *             vectors hold (and, for the last, a body that is not JSON) over
 *             a recording `writes` whose outcomes and sentences are the
 *             shipping verbs' own words. Appended, so every earlier answer and
 *             every request keeps its bytes. Each is read back against what
 *             its facts were chosen to produce, and what the route handed
 *             them. Every answer's name is its route id, a `-` and a label
 *             (or the route id alone), which is how the frozen set maps an
 *             instance to its route, and every route but `/pair` (whose
 *             answers are `pairAnswers`) has one.
 *
 * --check. Regenerates everything in memory and compares. The deterministic
 * vectors must match byte for byte. The ones that carry a random value (the
 * seal from the door's sealer, the door certificates, the client certificate
 * and the QR's one-shot secret) are held by RELATION instead: the recorded
 * seal must still open under the shipping opener with its signature holding,
 * each recorded door certificate must still hash to its recorded fingerprint
 * and pin, the recorded client certificate must still carry `ck` and verify
 * under the first door's key, and a freshly minted QR must equal the recorded
 * one with only `ps` differing. A write run keeps a recorded random value that
 * still holds, so regenerating an unchanged tree changes no byte.
 *
 * WHAT IT DOES NOT DO. It opens no socket, starts no Electron, binds nothing
 * and reads nothing under the person's home. Its one scratch directory (the
 * certificates' sealed file, sealed by a seal that seals nothing) is under
 * `os.tmpdir()` and removed in a `finally`. It prints no key, no signature and
 * no conversation line; the file it writes holds only the test keys above.
 * The public name, the tailnet and the program path are made up.
 *
 * It runs itself under the pinned tsx (`build/ts-runner.mjs`) so it can import
 * the TypeScript it is holding the Swift to.
 */

import { spawnSync } from 'node:child_process';
import {
  X509Certificate,
  createCipheriv,
  createECDH,
  createHash,
  createPrivateKey,
  createPublicKey,
  hkdfSync,
  sign as signWith,
  verify as verifyWith
} from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(import.meta.url);
const ROOT = resolve(dirname(HERE), '..', '..');
const OUT = join(ROOT, 'ios', 'TortieTests', 'Fixtures', 'vectors.json');
const TAG = '[p316 vectors]';
const CHECK = process.argv.includes('--check');

if (process.env.P316_VECTORS_INNER !== '1') {
  // THE OUTER RUN: the same file again, under the repository's pinned tsx.
  const { tsxCli } = await import('../ts-runner.mjs');
  const run = spawnSync(
    process.execPath,
    [tsxCli(), '--tsconfig', 'tsconfig.node.json', HERE, ...process.argv.slice(2)],
    {
      cwd: ROOT,
      encoding: 'utf8',
      timeout: 120_000,
      maxBuffer: 16 * 1024 * 1024,
      env: { ...process.env, P316_VECTORS_INNER: '1' }
    }
  );
  process.stdout.write(run.stdout ?? '');
  process.stderr.write(run.stderr ?? '');
  if (run.error !== undefined) {
    process.stdout.write(`${TAG} FAIL: ${String(run.error.message)}\n`);
    process.exit(1);
  }
  process.exit(run.status ?? 1);
}

// ---------------------------------------------------------------------------
// THE INNER RUN, under tsx: the shipping modules.
// ---------------------------------------------------------------------------

const pairing = await import('../../src/main/pocket/pairing.ts');
const tls = await import('../../src/main/pocket/tls.ts');
const { createPocketHandler } = await import('../../src/main/pocket/server.ts');
const { createPocketRoutes, readSessionsQuery, readScreenQuery, readScrollbackQuery, matchPocketRoute, screenLive, pocketWriteRouteIds, pocketRouteIds } = await import('../../src/main/pocket/routes.ts');
// PHASE 377 (build/p377/SPEC.md D11): a write path is handed the device's own
// writes; a phone's is the shipping `phoneWriteDevice`, so no vector moves.
const { parseKeysBody, createPocketWriteHandler, phoneWriteDevice } = await import('../../src/main/pocket/writes.ts');
const { readPocketTurns, pocketTurnOf } = await import('../../src/main/pocket/facts.ts');
const { statusVisual } = await import('../../src/shared/status-words.ts');
const { POCKET_ROUTE_IDS } = await import('../../src/shared/ipc/pocket.ts');
const { NOTHING_NEEDS_YOU } = await import('../../src/main/tray/attention.ts');
const { composeAlert, composeBadge } = await import('../../src/main/push/alert.ts');
// Phase 317: the End each row is offered, decided by the shipping pure verdict.
const pocketWrites = await import('../../src/main/sessions/pocket-writes.ts').catch((err) => ({ loadError: String(err?.message ?? err) }));
// PHASE 333.12 (build/p33312/SPEC.md §6.4): every handler below is handed the
// served set of a door set up with the LAUNCH allowed set, computed by the
// SHIPPING functions as gate:onlyadd's R2 and R5 compute it, so the vectors
// are what such a door answers. They must not move a byte (D17).
const { allowedRoutesFor, allowedRoutesOf, servedRoutesOf } = await import('../../src/main/pocket/allowed-routes.ts');
const LAUNCH_SERVED = servedRoutesOf(allowedRoutesFor(allowedRoutesOf(undefined)), pocketRouteIds());
const routeServed = (id) => LAUNCH_SERVED.includes(id);

const problems = [];
const fail = (what) => problems.push(what);

const b64u = (buf) => Buffer.from(buf).toString('base64url');
const sha256 = (data) => createHash('sha256').update(data).digest();
const sha256hex = (data) => sha256(data).toString('hex');
/** A 32-byte seed from a PUBLIC label. Test keys, reproducible by anybody. */
const seed = (label) => sha256(`tortie-p316-vector ${label}`);

const PKCS8_HEADER = {
  ed25519: Buffer.from('302e020100300506032b657004220420', 'hex'),
  x25519: Buffer.from('302e020100300506032b656e04220420', 'hex')
};
const pkcs8Of = (kind, raw) => Buffer.concat([PKCS8_HEADER[kind], raw]);
const privateOf = (kind, raw) =>
  createPrivateKey({ key: pkcs8Of(kind, raw), format: 'der', type: 'pkcs8' });
const spkiOf = (key) => b64u(createPublicKey(key).export({ format: 'der', type: 'spki' }));

/** The fixed clock every composed vector is read at. 2026-09-21T21:46:40Z. */
const T = 1_790_000_000_000;
const PHONE_LABEL = 'Tortie’s iPhone';
/** The made-up door every vector is for (Phase 330): a public name, a Funnel port, a tailnet and a program path. */
const PUBLIC_NAME = 'p330-mac.tail00000.ts.net';
const PUBLIC_PORT = 8443;
const TAILNET = 'p330-vectors.example';
const FUNNEL_PROGRAM = '/p330/vectors/tailscale';

// ---------------------------------------------------------------------------
// Keys
// ---------------------------------------------------------------------------

const seeds = {
  phoneSigning: seed('phone signing'),
  phoneExchange: seed('phone exchange'),
  macSigning: seed('mac signing'),
  macExchange: seed('mac exchange'),
  phoneClient: seed('phone client')
};
const phoneSignPrivate = privateOf('ed25519', seeds.phoneSigning);
const phoneExchangePrivate = privateOf('x25519', seeds.phoneExchange);
const ek = spkiOf(phoneSignPrivate);
const xk = spkiOf(phoneExchangePrivate);
// The phone's P-256 client key, from its seed as the private scalar. The
// Swift imports its X9.63 form (`04 || x || y || d`) where a test needs the
// identity the certificate below makes.
const clientEcdh = createECDH('prime256v1');
clientEcdh.setPrivateKey(seeds.phoneClient);
const clientPoint = clientEcdh.getPublicKey();
const clientPrivate = createPrivateKey({
  key: {
    kty: 'EC',
    crv: 'P-256',
    d: b64u(seeds.phoneClient),
    x: b64u(clientPoint.subarray(1, 33)),
    y: b64u(clientPoint.subarray(33, 65))
  },
  format: 'jwk'
});
const ck = spkiOf(clientPrivate);
if (!pairing.isClientKeySpki(ck)) fail('the client key is not a key the shipping door admits (isClientKeySpki)');
// THE SHIPPING identity reader, over the fixed Mac seeds.
const identity = pairing.openIdentity({
  signPrivate: b64u(pkcs8Of('ed25519', seeds.macSigning)),
  exchangePrivate: b64u(pkcs8Of('x25519', seeds.macExchange))
});
const phoneFields = {
  id: pairing.phoneIdOf(ek),
  label: PHONE_LABEL,
  signingKey: ek,
  exchangeKey: xk,
  clientKey: ck,
  pushToken: '',
  pushEnvironment: ''
};

const keys = {
  phoneSigningSeed: seeds.phoneSigning.toString('hex'),
  phoneExchangeSeed: seeds.phoneExchange.toString('hex'),
  macSigningSeed: seeds.macSigning.toString('hex'),
  macExchangeSeed: seeds.macExchange.toString('hex'),
  phoneSigningKey: ek,
  phoneExchangeKey: xk,
  macSigningKey: identity.signPublic,
  macExchangeKey: identity.exchangePublic,
  clientKey: ck,
  clientKeyX963: Buffer.concat([clientPoint, seeds.phoneClient]).toString('hex'),
  clientKeyPkcs8: clientPrivate.export({ format: 'der', type: 'pkcs8' }).toString('base64')
};

const binding = pairing.pairingBinding(identity, phoneFields);
const identityVectors = {
  phoneId: pairing.phoneIdOf(ek),
  fingerprint: pairing.pairFingerprint(ek, xk, ck),
  binding,
  clientPin: pairing.clientKeyPinOf(ck)
};
if (identityVectors.clientPin !== b64u(sha256(Buffer.from(ck, 'base64url')))) {
  fail('clientKeyPinOf is not sha256 over the client key\'s SPKI DER, base64url');
}

/** Every door's fields, as the shipping hash reads them, for one public port. */
const fieldsAt = (publicPort, phones = []) => ({
  funnelProgram: FUNNEL_PROGRAM,
  tailnet: TAILNET,
  publicName: PUBLIC_NAME,
  publicPort,
  bindAtLaunch: false,
  routes: [...POCKET_ROUTE_IDS],
  phones,
  pushAlerts: false
});

// ---------------------------------------------------------------------------
// Requests
// ---------------------------------------------------------------------------

/**
 * The Swift client's query encoding, spelled here only to name the target
 * the Swift must produce: every byte outside the RFC 3986 unreserved set as
 * `%XX` with uppercase hex. The door's URL parser is what judges it below.
 */
const queryValue = (value) =>
  [...Buffer.from(value, 'utf8')]
    .map((byte) =>
      (byte >= 0x41 && byte <= 0x5a) ||
      (byte >= 0x61 && byte <= 0x7a) ||
      (byte >= 0x30 && byte <= 0x39) ||
      byte === 0x2d || byte === 0x2e || byte === 0x5f || byte === 0x7e
        ? String.fromCharCode(byte)
        : `%${byte.toString(16).toUpperCase().padStart(2, '0')}`
    )
    .join('');

const SESSION_TALK = '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c02';
const ODD_ID = 'a b/c?d&e=f%g#h~i.j_k-l’';
/** Phase 317: a fixed write id, 32 lowercase hex, from a public label. */
const WRITE_END = sha256hex('tortie-p317-vector write end').slice(0, 32);
/** Phase 318: the press's and the message's write ids, a question id and a mark, from public labels. */
const WRITE_CHOOSE = sha256hex('tortie-p318-vector write choose').slice(0, 32);
const WRITE_SAY = sha256hex('tortie-p318-vector write say').slice(0, 32);
const QUESTION_ID = `${sha256hex('tortie-p318-vector question').slice(0, 16)}-41`;
const REPLY_MARK = sha256hex('tortie-p318-vector mark').slice(0, 12);
/** Phase 346: the start's write id, a project id of the shape every project id has (a uuid), and the session a done start made. */
const WRITE_START = sha256hex('tortie-p346-vector write start').slice(0, 32);
const START_PROJECT = '7c1e9a40-2b5d-4f6e-9a3c-0d8e1f2a3b4c';
const START_SESSION = { id: '9e2d4c6b-1a3f-4e5d-8c7b-6a5f4e3d2c1b', name: 'claude-3' };
/** The message: `/`, `"`, a line break and an emoji, the emoji from its code point. */
const SAY_TEXT = `run "ls /tmp" now\nthen /exit ${String.fromCodePoint(0x1f44d)}`;
/**
 * PHASE 348: Remove's and the paste's write ids, the ended session Remove
 * names (the exited row of the facts below, `S.failed`), and the paste's
 * stamp; the paste's text holds `/`, `"`, a line feed, a tab and an emoji,
 * the emoji from its code point, and nothing the phone's rule refuses.
 */
const WRITE_REMOVE = sha256hex('tortie-p348-vector write remove').slice(0, 32);
const WRITE_PASTE = sha256hex('tortie-p348-vector write paste').slice(0, 32);
const SESSION_ENDED = '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c05';
const PASTE_TEXT = `git log --oneline -- "src/main"\n\tcd ../build ${String.fromCodePoint(0x1f4cb)}`;
const PASTE_TURN = `${sha256hex('tortie-p348-vector turn').slice(0, 16)}-12`;
const PASTE_MARK = sha256hex('tortie-p348-vector mark').slice(0, 12);
/**
 * PHASE 349: the rename's write id, and the name it sends: two spaces at
 * each end (the verb trims them as the Mac trims a name, so the done answer
 * names what main stored), a quote, a slash and an emoji, the emoji from its
 * code point, and nothing the rule refuses.
 */
const WRITE_RENAME = sha256hex('tortie-p349-vector write rename').slice(0, 32);
const RENAME_NAME = `  fix "auth" / ${String.fromCodePoint(0x1f680)} build  `;
/**
 * PHASE 337 (build/p337/SPEC.md §6.4, the vectors): the Screen's read and its
 * keys. The revision the read holds, the keys write ids, and the text, which
 * holds a quote, a backslash, a slash and an emoji (built from its code point,
 * so this file holds no such character). Every key name rides in a write of
 * its own, because a named key other than BSpace is its write's one item (D17).
 */
const SCREEN_SINCE = sha256hex('tortie-p337-vector since').slice(0, 12);
const KEYS_TEXT = `echo "a\\b/c" ${String.fromCodePoint(0x1f44d)}`;
const KEYS_TURN = `${sha256hex('tortie-p337-vector turn').slice(0, 16)}-7`;
const KEYS_MARK = sha256hex('tortie-p337-vector mark').slice(0, 12);
const writeKeysId = (label) => sha256hex(`tortie-p337-vector write keys ${label}`).slice(0, 32);
// PHASE 337.1: one page of the Terminal's history, as DoorClient.scrollbackTarget
// writes it (build/p3371/SPEC.md D7): the 100 rows above a live screen at depth
// 2,969 and the 8 the phone holds under them, an older page keeping its bottom.
const SCROLLBACK_ASKED = Object.freeze({ from: 2861, count: 108, depth: 2969, wrap: 120, keep: 'bottom' });
const { POCKET_SCREEN_KEY_NAMES } = await import('../../src/shared/ipc/pocket.ts');
/**
 * A write's body AS SWIFT'S JSONEncoder WRITES IT with `.sortedKeys`: the keys
 * sorted, `/` escaped as `\/`, everything else as JSON.stringify writes it (a
 * quote `\"`, a line break `\n`, a non-ASCII character as itself). Only a
 * string holds a `/` in these bodies, so escaping every one is exact.
 */
const swiftJson = (fields) =>
  JSON.stringify(Object.fromEntries(Object.keys(fields).sort().map((k) => [k, fields[k]]))).replace(/\//g, '\\/');
/**
 * Phase 316.7: the words the sessions vector asks with, in the order
 * `PocketSessionsAsked` names them. The ids are made up and have the one
 * shape the door reads (`isSessionsId`).
 */
const SESSIONS_ASKED = Object.freeze({ show: 'ended', group: 'none', sort: 'oldest', agent: 'claude', machine: 'studio-mac' });

const requestShapes = [
  { name: 'blocked', method: 'GET', target: '/v1/blocked', body: '', id: null },
  { name: 'session', method: 'GET', target: `/v1/session?id=${queryValue(SESSION_TALK)}`, body: '', id: SESSION_TALK },
  {
    name: 'turns-older',
    method: 'GET',
    target: `/v1/turns?id=${queryValue(SESSION_TALK)}&limit=20&to=24`,
    body: '',
    id: SESSION_TALK
  },
  { name: 'odd-id', method: 'GET', target: `/v1/session?id=${queryValue(ODD_ID)}`, body: '', id: ODD_ID },
  // The door signs GETs only; this row holds the body hash and the raised
  // method, which `canonicalRequestText` owns whatever the route.
  { name: 'lowercase-method-with-body', method: 'post', target: '/pair', body: '{"x":1}', id: null },
  // PHASE 317: the write, signed over POST, its path and its body
  // (build/p317/SPEC.md §5.8.1). The body is what Swift's JSONEncoder writes
  // with `.sortedKeys`, a fresh 32-hex write id each time; the id here is
  // fixed so the vector is.
  { name: 'end', method: 'POST', target: '/v1/end', body: JSON.stringify({ batch: false, session: SESSION_TALK, write: WRITE_END }), id: null },
  // PHASE 318: the press and the message, each body as Swift writes it.
  { name: 'choose', method: 'POST', target: '/v1/choose', body: swiftJson({ mark: REPLY_MARK, marker: '2', question: QUESTION_ID, session: SESSION_TALK, write: WRITE_CHOOSE }), id: null },
  { name: 'say', method: 'POST', target: '/v1/say', body: swiftJson({ session: SESSION_TALK, text: SAY_TEXT, write: WRITE_SAY }), id: null },
  // PHASE 316.7: the Sessions tab's read (build/p3167/SPEC.md §6.4.2). Every
  // word other than its default and both filters set, so the target carries
  // all five parameters in the one order the Swift writes them; each value is
  // already in the unreserved set, so `queryValue` leaves it as it is.
  {
    name: 'sessions',
    method: 'GET',
    target: `/v1/sessions?show=${queryValue(SESSIONS_ASKED.show)}&group=${queryValue(SESSIONS_ASKED.group)}&sort=${queryValue(SESSIONS_ASKED.sort)}&agent=${queryValue(SESSIONS_ASKED.agent)}&machine=${queryValue(SESSIONS_ASKED.machine)}`,
    body: '',
    id: null,
    asked: SESSIONS_ASKED
  },
  // PHASE 337: the Screen's read, with the revision it holds (`since`), in
  // the one order DoorClient.screenTarget writes it; and the keys, each body
  // as Swift writes it. Appended, so every earlier request keeps its clock.
  { name: 'screen', method: 'GET', target: `/v1/screen?id=${queryValue(SESSION_TALK)}&since=${queryValue(SCREEN_SINCE)}`, body: '', id: SESSION_TALK, screen: { id: SESSION_TALK, since: SCREEN_SINCE } },
  {
    name: 'keys-text',
    method: 'POST',
    target: '/v1/keys',
    body: swiftJson({ dialog: KEYS_MARK, keys: [{ t: KEYS_TEXT }, { k: 'BSpace' }], session: SESSION_TALK, turn: KEYS_TURN, write: writeKeysId('text') }),
    id: null
  },
  ...(Array.isArray(POCKET_SCREEN_KEY_NAMES) ? POCKET_SCREEN_KEY_NAMES : [])
    .filter((name) => name !== 'BSpace')
    .map((name) => ({
      name: `keys-${name}`,
      method: 'POST',
      target: '/v1/keys',
      body: swiftJson({ dialog: null, keys: [{ k: name }], session: SESSION_TALK, turn: KEYS_TURN, write: writeKeysId(name) }),
      id: null
    })),
  // PHASE 337.1: the Terminal's page of history, the six names in the one order
  // DoorClient.scrollbackTarget writes them. Appended, so every earlier request
  // keeps its clock.
  {
    name: 'scrollback',
    method: 'GET',
    target: `/v1/scrollback?id=${queryValue(SESSION_TALK)}&from=${String(SCROLLBACK_ASKED.from)}&count=${String(SCROLLBACK_ASKED.count)}&depth=${String(SCROLLBACK_ASKED.depth)}&wrap=${String(SCROLLBACK_ASKED.wrap)}&keep=${SCROLLBACK_ASKED.keep}`,
    body: '',
    id: SESSION_TALK,
    page: { id: SESSION_TALK, ...SCROLLBACK_ASKED }
  },
  // PHASE 346: the start, its body as Swift writes it (build/p346/SPEC.md D6).
  // Appended, so every earlier request keeps its clock.
  { name: 'start', method: 'POST', target: '/v1/start', body: swiftJson({ agent: 'claude', project: START_PROJECT, write: WRITE_START }), id: null },
  // PHASE 348: Remove and the paste, each body as Swift writes it
  // (build/p348/SPEC.md D28). Appended, so every earlier request keeps its
  // clock.
  { name: 'remove', method: 'POST', target: '/v1/remove', body: swiftJson({ session: SESSION_ENDED, write: WRITE_REMOVE }), id: null },
  { name: 'paste', method: 'POST', target: '/v1/paste', body: swiftJson({ dialog: PASTE_MARK, session: SESSION_TALK, text: PASTE_TEXT, turn: PASTE_TURN, write: WRITE_PASTE }), id: null },
  // PHASE 349: the rename, its body as Swift writes it (build/p349/SPEC.md
  // §4.2 step 1). Appended, so every earlier request keeps its clock.
  { name: 'rename', method: 'POST', target: '/v1/rename', body: swiftJson({ name: RENAME_NAME, session: SESSION_TALK, write: WRITE_RENAME }), id: null },
  // PHASE 381: the two reads build 14 sends that build 13 did not, the joins'
  // word as `blockedTarget(.shared)` and `sessionsTarget` write it (D20, D22).
  // Appended, so every earlier request keeps its clock.
  { name: 'blocked-with-shared', method: 'GET', target: '/v1/blocked?with=shared', body: '', id: null, withShared: true },
  {
    name: 'sessions-with-shared',
    method: 'GET',
    target: `/v1/sessions?show=${queryValue(SESSIONS_ASKED.show)}&group=${queryValue(SESSIONS_ASKED.group)}&sort=${queryValue(SESSIONS_ASKED.sort)}&agent=${queryValue(SESSIONS_ASKED.agent)}&machine=${queryValue(SESSIONS_ASKED.machine)}&with=shared`,
    body: '',
    id: null,
    withShared: true,
    sharedAsked: SESSIONS_ASKED
  }
];
/** PHASE 381: the joins' word's reader, the device routes' own (`sharedWordOf`). */
const { createDeviceRoutes, sharedWordOf } = await import('../../src/main/pocket/device-routes.ts');

const requests = requestShapes.map((shape, i) => {
  const timestamp = String(T + i * 1_000);
  const nonce = sha256hex(`nonce ${shape.name}`).slice(0, 32);
  const facts = {
    method: shape.method,
    target: shape.target,
    bodySha256: sha256hex(Buffer.from(shape.body, 'utf8')),
    timestamp,
    nonce,
    binding
  };
  const canonical = pairing.canonicalRequestText(facts);
  const signature = pairing.signAsPhone(phoneSignPrivate, facts);
  // THE DOOR'S OWN VERIFIER accepts it, at the request's own clock.
  const verifier = new pairing.PocketRequestVerifier({
    identity: () => identity,
    phones: () => [phoneFields],
    now: () => Number(timestamp)
  });
  const verdict = verifier.verify({
    method: shape.method,
    target: shape.target,
    body: Buffer.from(shape.body, 'utf8'),
    // The phone's own connection: its client key completed the handshake.
    channel: identityVectors.phoneId,
    headers: {
      'x-tortie-phone': identityVectors.phoneId,
      'x-tortie-timestamp': timestamp,
      'x-tortie-nonce': nonce,
      'x-tortie-signature': signature
    }
  });
  if (!verdict.ok) fail(`request ${shape.name}: the shipping verifier refused it (${verdict.reason})`);
  // THE DOOR'S OWN URL PARSE reads the target back byte for byte, and the id.
  const url = new URL(shape.target, `https://${PUBLIC_NAME}:${String(PUBLIC_PORT)}`);
  if (`${url.pathname}${url.search}` !== shape.target) {
    fail(`request ${shape.name}: the door's URL parser reads the target as ${url.pathname}${url.search}`);
  }
  if (shape.id !== null && url.searchParams.get('id') !== shape.id) {
    fail(`request ${shape.name}: the door reads a different id`);
  }
  // PHASE 316.7: the door's own query reader reads the sessions target back
  // to exactly the words it was written from, and the route is the door's.
  if (shape.asked !== undefined) {
    if (typeof readSessionsQuery !== 'function') fail(`request ${shape.name}: the shipping routes.ts exports no readSessionsQuery to read it`);
    else {
      const read = readSessionsQuery(url.searchParams);
      if (!read.ok) fail(`request ${shape.name}: the shipping readSessionsQuery refused it (${read.reason})`);
      else if (JSON.stringify(read.asked) !== JSON.stringify(shape.asked)) fail(`request ${shape.name}: the shipping readSessionsQuery reads ${JSON.stringify(read.asked)}, not ${JSON.stringify(shape.asked)}`);
    }
    if (url.pathname !== '/v1/sessions' || !POCKET_ROUTE_IDS.includes('sessions')) fail(`request ${shape.name}: /v1/sessions is not one of the shipping POCKET_ROUTE_IDS`);
  }
  // PHASE 337: the door's own screen query reader reads the target back to
  // the id and the revision it was written from, and the route is the door's.
  if (shape.screen !== undefined) {
    const read = typeof readScreenQuery === 'function' ? readScreenQuery(url.searchParams) : null;
    if (read === null) fail(`request ${shape.name}: the shipping routes.ts exports no readScreenQuery to read it`);
    else if (!read.ok) fail(`request ${shape.name}: the shipping readScreenQuery refused it (${read.reason})`);
    else if (read.id !== shape.screen.id || read.since !== shape.screen.since) fail(`request ${shape.name}: the shipping readScreenQuery reads ${JSON.stringify({ id: read.id, since: read.since })}`);
    if (url.pathname !== '/v1/screen' || !POCKET_ROUTE_IDS.includes('screen')) fail(`request ${shape.name}: /v1/screen is not one of the shipping POCKET_ROUTE_IDS`);
  }
  // PHASE 337.1: the door's own page query reader reads the target back to the
  // id and the five numbers and word it was written from, and the route is the door's.
  if (shape.page !== undefined) {
    const read = typeof readScrollbackQuery === 'function' ? readScrollbackQuery(url.searchParams) : null;
    if (read === null) fail(`request ${shape.name}: the shipping routes.ts exports no readScrollbackQuery to read it`);
    else if (!read.ok) fail(`request ${shape.name}: the shipping readScrollbackQuery refused it (${read.reason})`);
    else if (JSON.stringify({ id: read.id, ...read.ask }) !== JSON.stringify(shape.page)) fail(`request ${shape.name}: the shipping readScrollbackQuery reads ${JSON.stringify({ id: read.id, ...read.ask })}, not ${JSON.stringify(shape.page)}`);
    if (url.pathname !== '/v1/scrollback' || !POCKET_ROUTE_IDS.includes('scrollback')) fail(`request ${shape.name}: /v1/scrollback is not one of the shipping POCKET_ROUTE_IDS`);
  }
  // PHASE 381: the device routes' own reader reads the joins' word as ASKED,
  // and, for the sessions read, the shipping query reader reads the rest back
  // to exactly the words it was written from.
  if (shape.withShared === true) {
    if (typeof sharedWordOf !== 'function') fail(`request ${shape.name}: the shipping device-routes.ts exports no sharedWordOf to read it`);
    else if (sharedWordOf(url.searchParams) !== 'asked') fail(`request ${shape.name}: the shipping sharedWordOf reads ${String(sharedWordOf(url.searchParams))}, not asked`);
    if (shape.sharedAsked !== undefined) {
      const rest = new URLSearchParams(url.searchParams);
      rest.delete('with');
      const read = typeof readSessionsQuery === 'function' ? readSessionsQuery(rest) : { ok: false, reason: 'no reader' };
      if (!read.ok) fail(`request ${shape.name}: the shipping readSessionsQuery refused the rest (${read.reason})`);
      else if (JSON.stringify(read.asked) !== JSON.stringify(shape.sharedAsked)) fail(`request ${shape.name}: the shipping readSessionsQuery reads ${JSON.stringify(read.asked)} of the rest`);
    }
    if (!POCKET_ROUTE_IDS.includes(url.pathname.slice('/v1/'.length))) fail(`request ${shape.name}: ${url.pathname} is not one of the shipping POCKET_ROUTE_IDS`);
  }
  return {
    name: shape.name,
    method: shape.method,
    target: shape.target,
    id: shape.id,
    ...(shape.asked === undefined ? {} : { asked: shape.asked }),
    ...(shape.page === undefined ? {} : { page: shape.page }),
    body: shape.body,
    bodySha256: facts.bodySha256,
    timestamp,
    nonce,
    canonical,
    signature
  };
});

/**
 * A GET's signature presented with another target, through the door's own
 * verifier at the request's own clock: refused `signature`, and the text the
 * phone would have had to sign for it. `what` names the vector in a failure.
 */
function refusedTarget(base, target, what) {
  const verifier = new pairing.PocketRequestVerifier({
    identity: () => identity,
    phones: () => [phoneFields],
    now: () => Number(base.timestamp)
  });
  const verdict = verifier.verify({
    method: 'GET',
    target,
    body: Buffer.alloc(0),
    channel: identityVectors.phoneId,
    headers: {
      'x-tortie-phone': identityVectors.phoneId,
      'x-tortie-timestamp': base.timestamp,
      'x-tortie-nonce': base.nonce,
      'x-tortie-signature': base.signature
    }
  });
  if (verdict.ok || verdict.reason !== 'signature') {
    fail(`${what} was not refused 'signature' (${verdict.ok ? 'accepted' : verdict.reason})`);
  }
  return {
    signedFor: base.name,
    target,
    canonical: pairing.canonicalRequestText({
      method: 'GET',
      target,
      bodySha256: base.bodySha256,
      timestamp: base.timestamp,
      nonce: base.nonce,
      binding
    }),
    doorSays: verdict.ok ? 'ok' : verdict.reason
  };
}

// A signature for one target presented with another: refused `signature`.
const tampered = refusedTarget(requests[1], `/v1/session?id=${queryValue('another-session')}`, 'the tampered target');

// PHASE 317: the write is within the shipping cap, written with sorted keys,
// and a body with one byte changed is refused `signature`.
// PHASE 337.1: the page's signature presented with ONE byte of its target
// changed (`from` one row lower): refused `signature`, so no page the phone did
// not ask can ride a signature it made.
const scrollbackTampered = (() => {
  const base = requests.find((r) => r.name === 'scrollback');
  if (base === undefined) {
    fail('no scrollback request to tamper with');
    return null;
  }
  const target = base.target.replace(`&from=${String(SCROLLBACK_ASKED.from)}&`, `&from=${String(SCROLLBACK_ASKED.from + 1)}&`);
  if (target === base.target || target.length !== base.target.length) fail('the tampered page target is not the signed one with one byte changed');
  return refusedTarget(base, target, 'the tampered page target');
})();

const { POCKET_WRITE_BODY_CAPS } = await import('../../src/main/pocket/door/limits.ts');
for (const r of requests.filter((x) => x.method === 'POST' && x.target !== '/pair')) {
  const name = r.target.slice('/v1/'.length);
  const cap = POCKET_WRITE_BODY_CAPS?.[name];
  if (typeof cap !== 'number') {
    fail(`write ${name}: the shipping door/limits.ts declares no POCKET_WRITE_BODY_CAPS.${name}`);
    continue;
  }
  if (Buffer.byteLength(r.body, 'utf8') > cap) fail(`write ${name}: its body is ${String(Buffer.byteLength(r.body, 'utf8'))} bytes, over the shipping cap of ${String(cap)}`);
  const keys = Object.keys(JSON.parse(r.body));
  if (keys.join() !== [...keys].sort().join()) fail(`write ${name}: its body's keys are not sorted, which is how Swift's JSONEncoder writes them with .sortedKeys`);
  if (!/^[0-9a-f]{32}$/.test(JSON.parse(r.body).write)) fail(`write ${name}: its write id is not 32 lowercase hex`);
}
// PHASE 337: every keys body is one the SHIPPING parse takes, as the Mac reads
// it, back to the very items written; together they carry every key name the
// contract lists, and the text holds a quote, a backslash, a slash and an emoji.
{
  const keysWrites = requests.filter((x) => x.target === '/v1/keys');
  const named = new Set();
  let texts = '';
  for (const r of keysWrites) {
    const parsed = typeof parseKeysBody === 'function' ? parseKeysBody(Buffer.from(r.body, 'utf8')) : null;
    if (parsed === null) fail('write keys: the shipping writes.ts exports no parseKeysBody to read it');
    else if (!parsed.ok) fail(`write ${r.name}: the shipping parseKeysBody refused the Swift bytes as malformed`);
    else {
      const sent = JSON.parse(r.body);
      if (JSON.stringify(parsed.keys) !== JSON.stringify(sent.keys) || parsed.turn !== sent.turn || parsed.dialog !== sent.dialog || parsed.session !== sent.session) fail(`write ${r.name}: the shipping parse reads other items, turn, dialog or session than were written`);
      for (const item of parsed.keys) {
        if ('k' in item) named.add(item.k);
        else texts += item.t;
      }
    }
  }
  const missing = (Array.isArray(POCKET_SCREEN_KEY_NAMES) ? POCKET_SCREEN_KEY_NAMES : []).filter((n) => !named.has(n));
  if (missing.length > 0 || named.size === 0) fail(`write keys: the vectors carry no write for the key name(s) ${JSON.stringify(missing)}`);
  if (!texts.includes('"') || !texts.includes('\\') || !texts.includes('/') || ![...texts].some((c) => (c.codePointAt(0) ?? 0) > 0xffff)) fail('write keys: the vectors\' text does not hold a quote, a backslash, a slash and an emoji');
  if (!keysWrites.some((r) => r.body.includes('\\/'))) fail('write keys: no keys body holds a slash written as Swift writes it');
}
// PHASE 346: the start body is one the SHIPPING parse takes, as the Mac reads
// it, back to the very ids written, and its keys are exactly the three.
{
  const { parseStartBody } = await import('../../src/main/pocket/writes.ts');
  const r = requests.find((x) => x.name === 'start');
  const parsed = typeof parseStartBody === 'function' ? parseStartBody(Buffer.from(r?.body ?? '', 'utf8')) : null;
  if (parsed === null) fail('write start: the shipping writes.ts exports no parseStartBody to read it');
  else if (!parsed.ok) fail('write start: the shipping parseStartBody refused the Swift bytes as malformed');
  else if (parsed.project !== START_PROJECT || parsed.agent !== 'claude' || parsed.write !== WRITE_START) fail('write start: the shipping parse reads other ids than were written');
  if (Object.keys(JSON.parse(r?.body ?? '{}')).join() !== 'agent,project,write') fail('write start: its body is not exactly agent, project and write');
}
// PHASE 348: Remove's and the paste's bodies are ones the SHIPPING parses
// take, as the Mac reads them, back to the very fields written, their keys
// exactly theirs; the paste's text arrives exactly, a slash written as Swift
// writes it among it.
{
  const { parseRemoveBody, parsePasteBody } = await import('../../src/main/pocket/writes.ts');
  const remove = requests.find((x) => x.name === 'remove');
  const removed = typeof parseRemoveBody === 'function' ? parseRemoveBody(Buffer.from(remove?.body ?? '', 'utf8')) : null;
  if (removed === null) fail('write remove: the shipping writes.ts exports no parseRemoveBody to read it');
  else if (!removed.ok) fail('write remove: the shipping parseRemoveBody refused the Swift bytes as malformed');
  else if (removed.session !== SESSION_ENDED || removed.write !== WRITE_REMOVE) fail('write remove: the shipping parse reads another session or write id than were written');
  if (Object.keys(JSON.parse(remove?.body ?? '{}')).join() !== 'session,write') fail('write remove: its body is not exactly session and write');
  const paste = requests.find((x) => x.name === 'paste');
  const pasted = typeof parsePasteBody === 'function' ? parsePasteBody(Buffer.from(paste?.body ?? '', 'utf8')) : null;
  if (pasted === null) fail('write paste: the shipping writes.ts exports no parsePasteBody to read it');
  else if (!pasted.ok) fail('write paste: the shipping parsePasteBody refused the Swift bytes as malformed');
  else if (pasted.text !== PASTE_TEXT || pasted.session !== SESSION_TALK || pasted.turn !== PASTE_TURN || pasted.dialog !== PASTE_MARK || pasted.write !== WRITE_PASTE) {
    fail('write paste: the shipping parse reads other fields than were written');
  }
  if (Object.keys(JSON.parse(paste?.body ?? '{}')).join() !== 'dialog,session,text,turn,write') fail('write paste: its body is not exactly dialog, session, text, turn and write');
  if (!(paste?.body ?? '').includes('\\/') || !PASTE_TEXT.includes('"') || !PASTE_TEXT.includes('\n') || !PASTE_TEXT.includes('\t') || ![...PASTE_TEXT].some((c) => (c.codePointAt(0) ?? 0) > 0xffff)) {
    fail('write paste: the vector does not hold a slash written as Swift writes it, a quote, a line feed, a tab and an emoji');
  }
}
// PHASE 349: the rename body is one the SHIPPING parse takes, as the Mac reads
// it, back to the very fields written, its keys exactly the three, and the
// name AS SENT, its spaces at both ends kept for the verb to trim.
{
  const { parseRenameBody } = await import('../../src/main/pocket/writes.ts');
  const rename = requests.find((x) => x.name === 'rename');
  const parsed = typeof parseRenameBody === 'function' ? parseRenameBody(Buffer.from(rename?.body ?? '', 'utf8')) : null;
  if (parsed === null) fail('write rename: the shipping writes.ts exports no parseRenameBody to read it');
  else if (!parsed.ok) fail('write rename: the shipping parseRenameBody refused the Swift bytes as malformed');
  else if (parsed.name !== RENAME_NAME || parsed.session !== SESSION_TALK || parsed.write !== WRITE_RENAME) fail('write rename: the shipping parse reads another name, session or write id than were written');
  if (Object.keys(JSON.parse(rename?.body ?? '{}')).join() !== 'name,session,write') fail('write rename: its body is not exactly name, session and write');
  if (!(rename?.body ?? '').includes('\\/') || !RENAME_NAME.includes('"') || RENAME_NAME.trim() === RENAME_NAME || ![...RENAME_NAME].some((c) => (c.codePointAt(0) ?? 0) > 0xffff)) {
    fail('write rename: the vector does not hold a slash written as Swift writes it, a quote, spaces at its ends and an emoji');
  }
}
// PHASE 318: the Mac's own reader (JSON.parse) reads the Swift bytes back to
// the very fields the phone wrote, the slash escapes included, and the text
// holds what the Swift test asks of it.
{
  const choose = JSON.parse(requests.find((x) => x.name === 'choose').body);
  if (choose.question !== QUESTION_ID || choose.mark !== REPLY_MARK || choose.marker !== '2' || choose.session !== SESSION_TALK || choose.write !== WRITE_CHOOSE) {
    fail('write choose: the Mac\'s JSON.parse does not read the Swift bytes back to the fields written');
  }
  const sayBody = requests.find((x) => x.name === 'say').body;
  const say = JSON.parse(sayBody);
  if (say.text !== SAY_TEXT || say.session !== SESSION_TALK || say.write !== WRITE_SAY) fail('write say: the Mac\'s JSON.parse does not read the Swift bytes back to the words written');
  if (!sayBody.includes('\\/') || !SAY_TEXT.includes('"') || !SAY_TEXT.includes('\n') || ![...SAY_TEXT].some((c) => (c.codePointAt(0) ?? 0) > 0xffff)) {
    fail('write say: the vector does not hold a slash written as Swift writes it, a quote, a line break and an emoji');
  }
}
/**
 * A write's signature presented over its body with one byte changed: the
 * shipping verifier must refuse it `signature`. One composition for every
 * write vector (Phase 317's end, Phase 318's say), so the two read the same
 * way and the vector's fields are the same five.
 */
function tamperedWrite(name, body) {
  const base = requests.find((x) => x.name === name);
  const verifier = new pairing.PocketRequestVerifier({
    identity: () => identity,
    phones: () => [phoneFields],
    now: () => Number(base.timestamp)
  });
  const verdict = verifier.verify({
    method: 'POST',
    target: base.target,
    body: Buffer.from(body(base.body), 'utf8'),
    channel: identityVectors.phoneId,
    headers: {
      'x-tortie-phone': identityVectors.phoneId,
      'x-tortie-timestamp': base.timestamp,
      'x-tortie-nonce': base.nonce,
      'x-tortie-signature': base.signature
    }
  });
  if (verdict.ok || verdict.reason !== 'signature') {
    fail(`the ${name} write with one body byte changed was not refused 'signature' (${verdict.ok ? 'accepted' : verdict.reason})`);
  }
  const changed = body(base.body);
  return {
    signedFor: base.name,
    body: changed,
    bodySha256: sha256hex(Buffer.from(changed, 'utf8')),
    canonical: pairing.canonicalRequestText({
      method: 'POST',
      target: base.target,
      bodySha256: sha256hex(Buffer.from(changed, 'utf8')),
      timestamp: base.timestamp,
      nonce: base.nonce,
      binding
    }),
    doorSays: verdict.ok ? 'ok' : verdict.reason
  };
}
// PHASE 318: the message's body with one byte changed (`now` to `NOW`).
const replyTampered = tamperedWrite('say', (body) => {
  const at = body.indexOf('now');
  return `${body.slice(0, at)}NOW${body.slice(at + 3)}`;
});
// PHASE 337: the keys write's body with one byte changed: the text's `echo`
// becomes `Echo`. The body is covered, not only the target.
const keysTampered = tamperedWrite('keys-text', (body) => {
  const at = body.indexOf('echo');
  return `${body.slice(0, at)}E${body.slice(at + 1)}`;
});
// PHASE 317: the end's body with one byte changed: the session id's last
// character.
const writeTampered = tamperedWrite('end', (body) => {
  const at = body.indexOf(SESSION_TALK) + SESSION_TALK.length - 1;
  return `${body.slice(0, at)}${body[at] === '3' ? '4' : '3'}${body.slice(at + 1)}`;
});

// ---------------------------------------------------------------------------
// The existing file, whose random-bearing parts are kept while they hold
// ---------------------------------------------------------------------------

let recorded = null;
try {
  recorded = JSON.parse(readFileSync(OUT, 'utf8'));
} catch {
  recorded = null;
}

// ---------------------------------------------------------------------------
// Pins: the shipping door certificates, their fingerprints and the QR's pin
// ---------------------------------------------------------------------------

/** A seal that seals nothing, for a throwaway identity in a scratch file. */
const openSeal = {
  available: () => true,
  seal: (text) => text,
  open: (blob) => (typeof blob === 'string' ? blob : null)
};
const colonHex = (buf) => (buf.toString('hex').toUpperCase().match(/.{2}/g) ?? []).join(':');

/** Does a recorded door certificate still hash to its recorded fingerprints and pin, for the public name? */
function pinHolds(entry) {
  try {
    const der = Buffer.from(entry.certificateDer, 'base64');
    const cert = new X509Certificate(der);
    const spki = cert.publicKey.export({ format: 'der', type: 'spki' });
    return (
      cert.publicKey.asymmetricKeyDetails?.namedCurve === 'prime256v1' &&
      cert.checkHost(PUBLIC_NAME) === PUBLIC_NAME &&
      colonHex(sha256(spki)) === entry.publicKeyFingerprint &&
      colonHex(sha256(der)) === entry.certificateFingerprint &&
      pairing.spkiPinOf(entry.publicKeyFingerprint) === entry.pin &&
      entry.pin !== b64u(sha256(der))
    );
  } catch {
    return false;
  }
}

/** Two fresh door identities for the public name, and the first one's key to issue with (never written). */
function freshPins() {
  const dir = mkdtempSync(join(tmpdir(), 'p330-vectors-'));
  try {
    const made = ['first', 'second'].map((label) => {
      const outcome = tls.ensureDoorIdentity({
        path: join(dir, `${label}.json`),
        seal: openSeal,
        now: T,
        names: { addresses: [], dnsNames: [PUBLIC_NAME] }
      });
      if (outcome.kind !== 'ready') throw new Error(`tls.ts refused: ${outcome.reason}`);
      const der = new X509Certificate(outcome.identity.certPem).raw;
      return {
        keyPem: outcome.identity.keyPem,
        entry: {
          name: label,
          certificateDer: der.toString('base64'),
          certificateFingerprint: outcome.identity.certificateFingerprint,
          publicKeyFingerprint: outcome.identity.publicKeyFingerprint,
          pin: pairing.spkiPinOf(outcome.identity.publicKeyFingerprint)
        }
      };
    });
    return { pins: made.map((m) => m.entry), firstKeyPem: made[0].keyPem };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Does a recorded client certificate carry `ck`, ask for client auth, and verify under the first door's key? */
function clientHolds(entry, doorPin) {
  try {
    const cert = new X509Certificate(Buffer.from(entry.certificateDer, 'base64'));
    const door = new X509Certificate(Buffer.from(doorPin.certificateDer, 'base64'));
    return (
      b64u(cert.publicKey.export({ format: 'der', type: 'spki' })) === ck &&
      entry.clientKey === ck &&
      cert.verify(door.publicKey) &&
      (cert.keyUsage ?? []).includes('1.3.6.1.5.5.7.3.2') &&
      cert.subject === 'CN=Tortie phone'
    );
  } catch {
    return false;
  }
}

const minted = freshPins();
for (const entry of minted.pins) {
  if (!pinHolds(entry)) fail(`a certificate the shipping tls.ts just issued does not hold its own pin (${entry.name})`);
}
if (minted.pins[0].pin === minted.pins[1].pin) fail('two fresh door identities share a pin');
const mintedClient = {
  clientKey: ck,
  certificateDer: tls.issueClientCertificate(minted.firstKeyPem, ck, T).toString('base64')
};
if (!clientHolds(mintedClient, minted.pins[0])) fail('the client certificate the shipping tls.ts just issued does not carry ck or verify under its door');
const recordedPins = Array.isArray(recorded?.pins) ? recorded.pins : null;
const recordedClient = recorded?.client ?? null;
const recordedHolds =
  recordedPins !== null &&
  recordedPins.length === 2 &&
  recordedPins.every(pinHolds) &&
  recordedPins[0].pin !== recordedPins[1].pin &&
  recordedClient !== null &&
  clientHolds(recordedClient, recordedPins[0]);
// The client certificate is signed by the first door's key, which is never
// written, so the two are kept, or minted, together.
const pins = recordedHolds ? recordedPins : minted.pins;
const client = recordedHolds ? recordedClient : mintedClient;
if (CHECK && !recordedHolds) fail('pins and client: the recorded certificates no longer hold their recorded fingerprints, pin, key and issuer');

// ---------------------------------------------------------------------------
// The sealed, signed presentation (v2, Phase 330)
// ---------------------------------------------------------------------------

const PAIR_SECRET = seed('pairing secret').subarray(0, 16);
const SEAL_IV = seed('pairing iv').subarray(0, 12);
const challenge = pairing.pairingChallengeOf(PAIR_SECRET);

/** THE SHIPPING OPENER, as `present` runs it. */
const opener = new pairing.PocketPairing({
  identity: () => identity,
  fieldsNow: () => fieldsAt(PUBLIC_PORT),
  savePhones: () => true,
  publicKeyPin: () => pins[0].pin,
  issueCertificate: () => client.certificateDer,
  now: () => T
});
/** Does the shipping proof text, over this body's own fields, verify under its `ek`? */
const proofHolds = (outer) => {
  try {
    const text = pairing.presentationProofText(challenge, outer.iv, outer.ct, outer.tag);
    return verifyWith(
      null,
      Buffer.from(text, 'utf8'),
      createPublicKey({ key: Buffer.from(outer.ek, 'base64url'), format: 'der', type: 'spki' }),
      Buffer.from(outer.sig, 'base64url')
    );
  } catch {
    return false;
  }
};
/** What the shipping opener reads out of a body, or null. */
const doorOpens = (bodyText) => {
  let outer;
  try {
    outer = JSON.parse(bodyText);
  } catch {
    return null;
  }
  if (Object.keys(outer).sort().join() !== 'ct,ek,iv,sig,tag') return null;
  // `openPresentation` is the method `present` calls; it is private to the
  // type and not to the runtime, and calling it names the exact code path.
  const opened = opener.openPresentation(PAIR_SECRET, outer);
  return opened === null
    ? null
    : { label: opened.label, signingKey: opened.signingKey, exchangeKey: opened.exchangeKey, clientKey: opened.clientKey, proof: proofHolds(outer) };
};
const presentedAs = { label: PHONE_LABEL, signingKey: ek, exchangeKey: xk, clientKey: ck };
const sameKeys = (opened) =>
  opened !== null &&
  opened.proof === true &&
  opened.label === presentedAs.label &&
  opened.signingKey === presentedAs.signingKey &&
  opened.exchangeKey === presentedAs.exchangeKey &&
  opened.clientKey === presentedAs.clientKey;

// (a) The door's own sealer, whose nonce is random. The Swift must OPEN it.
const doorPlaintext = JSON.stringify({ ck, ek, label: PHONE_LABEL, xk });
const freshDoorSeal = pairing
  .sealPresentationAsPhone(JSON.stringify({ ps: b64u(PAIR_SECRET) }), presentedAs, phoneSignPrivate)
  .toString('utf8');
if (!sameKeys(doorOpens(freshDoorSeal))) fail('the shipping opener cannot open, or the shipping proof does not hold over, the shipping sealer');
const recordedDoorSeal = recorded?.seal?.fromDoor;
const doorSealHolds = (entry) =>
  entry !== undefined &&
  entry !== null &&
  typeof entry.body === 'string' &&
  entry.plaintext === doorPlaintext &&
  sameKeys(doorOpens(entry.body));
const fromDoor = doorSealHolds(recordedDoorSeal)
  ? recordedDoorSeal
  : { body: freshDoorSeal, plaintext: doorPlaintext };
if (CHECK && fromDoor !== recordedDoorSeal) fail('seal.fromDoor: the recorded body no longer opens to the recorded plaintext with its proof holding');

// (b) The phone's sealing, at a fixed nonce, of the phone's own plaintext
// (keys sorted, as Swift's JSONEncoder writes them), signed over the shipping
// proof text. The DOOR must open it and its signature must hold. Node's
// Ed25519 is deterministic, so the signature is a vector; CryptoKit's is not,
// so the Swift is held to the proof text and to the signature verifying.
const phonePlaintext = JSON.stringify({ ck, ek, label: PHONE_LABEL, xk });
const sealKey = Buffer.from(hkdfSync('sha256', PAIR_SECRET, Buffer.alloc(0), 'tortie-pocket-pair-v1', 32));
const cipher = createCipheriv('aes-256-gcm', sealKey, SEAL_IV);
const phoneCt = Buffer.concat([cipher.update(phonePlaintext, 'utf8'), cipher.final()]);
const phoneSealed = { iv: b64u(SEAL_IV), ct: b64u(phoneCt), tag: b64u(cipher.getAuthTag()) };
const phoneProof = pairing.presentationProofText(challenge, phoneSealed.iv, phoneSealed.ct, phoneSealed.tag);
const phoneSig = b64u(signWith(null, Buffer.from(phoneProof, 'utf8'), phoneSignPrivate));
const phoneBody = JSON.stringify({ ct: phoneSealed.ct, ek, iv: phoneSealed.iv, sig: phoneSig, tag: phoneSealed.tag });
if (!sameKeys(doorOpens(phoneBody))) fail('the shipping opener cannot open, or the shipping proof does not hold over, the phone-shaped body');

const seal = {
  secret: b64u(PAIR_SECRET),
  challenge,
  label: PHONE_LABEL,
  fromDoor,
  fromPhone: { iv: phoneSealed.iv, plaintext: phonePlaintext, ct: phoneSealed.ct, tag: phoneSealed.tag, proof: phoneProof, sig: phoneSig, body: phoneBody }
};

// (c) Phase 316.5: the phone's presentation WITH an alert address. The token
// is a made-up test token from a public seed, 64 hex digits the way Apple's
// 32 bytes are written, and the environment is the one a DEBUG build presents.
// The plaintext is the Swift's (keys sorted, `ape` and `apt` first), sealed at
// a fixed nonce and signed; the SHIPPING opener must open it to exactly this
// address, and the body without the address must still open to none.
const PUSH_TOKEN = sha256hex('tortie-p3165-vector push token');
const PUSH_ENVIRONMENT = 'development';
const PUSH_IV = seed('pairing push iv').subarray(0, 12);
const pushPlaintext = JSON.stringify({ ape: PUSH_ENVIRONMENT, apt: PUSH_TOKEN, ck, ek, label: PHONE_LABEL, xk });
const pushCipher = createCipheriv('aes-256-gcm', sealKey, PUSH_IV);
const pushCt = Buffer.concat([pushCipher.update(pushPlaintext, 'utf8'), pushCipher.final()]);
const pushSealed = { iv: b64u(PUSH_IV), ct: b64u(pushCt), tag: b64u(pushCipher.getAuthTag()) };
const pushProof = pairing.presentationProofText(challenge, pushSealed.iv, pushSealed.ct, pushSealed.tag);
const pushSig = b64u(signWith(null, Buffer.from(pushProof, 'utf8'), phoneSignPrivate));
const pushBody = JSON.stringify({ ct: pushSealed.ct, ek, iv: pushSealed.iv, sig: pushSig, tag: pushSealed.tag });
/** The address the SHIPPING opener reads out of a body, or null when it refuses the body. */
const doorOpensPush = (bodyText) => {
  const outer = JSON.parse(bodyText);
  const opened = opener.openPresentation(PAIR_SECRET, outer);
  return opened === null ? null : { pushToken: opened.pushToken, pushEnvironment: opened.pushEnvironment, keys: sameKeys({ ...opened, proof: proofHolds(outer) }) };
};
const pushOpened = doorOpensPush(pushBody);
if (pushOpened === null || !pushOpened.keys || pushOpened.pushToken !== PUSH_TOKEN || pushOpened.pushEnvironment !== PUSH_ENVIRONMENT) {
  fail('the shipping opener does not open the phone-shaped body with an alert address to that address and those keys');
}
const plainOpened = doorOpensPush(phoneBody);
if (plainOpened === null || plainOpened.pushToken !== '' || plainOpened.pushEnvironment !== '') {
  fail('the shipping opener reads an alert address out of a body that carries none');
}
const pushSeal = {
  token: PUSH_TOKEN,
  environment: PUSH_ENVIRONMENT,
  iv: pushSealed.iv,
  plaintext: pushPlaintext,
  ct: pushSealed.ct,
  tag: pushSealed.tag,
  proof: pushProof,
  sig: pushSig,
  body: pushBody,
  opened: { pushToken: pushOpened?.pushToken ?? null, pushEnvironment: pushOpened?.pushEnvironment ?? null }
};

// ---------------------------------------------------------------------------
// QR v:3, from the shipping window
// ---------------------------------------------------------------------------

/** A shipping window over the public name at `publicPort`. */
const windowAt = (publicPort) =>
  new pairing.PocketPairing({
    identity: () => identity,
    fieldsNow: () => fieldsAt(publicPort),
    savePhones: () => true,
    publicKeyPin: () => pins[0].pin,
    issueCertificate: () => client.certificateDer,
    now: () => T
  });

/** The payload with its one random field, `ps`, replaced. */
const withPs = (payload, ps) => JSON.stringify({ ...JSON.parse(payload), ps });
const qrShapes = [
  { name: 'funnel-8443', publicPort: 8443 },
  { name: 'funnel-10000', publicPort: 10000 }
];
const qr = qrShapes.map((shape) => {
  const window = windowAt(shape.publicPort);
  const fresh = window.open().payload;
  window.cancel();
  const parsed = JSON.parse(fresh);
  if (
    parsed.v !== 3 ||
    parsed.host !== PUBLIC_NAME ||
    parsed.port !== shape.publicPort ||
    parsed.fp !== pins[0].pin ||
    parsed.dk !== identity.signPublic ||
    parsed.dx !== identity.exchangePublic ||
    Object.keys(parsed).join() !== 'v,host,port,fp,dk,dx,ps,exp'
  ) {
    fail(`qr ${shape.name}: the shipping window minted a payload this file does not describe`);
  }
  const old = Array.isArray(recorded?.qr) ? recorded.qr.find((q) => q.name === shape.name) : undefined;
  const oldPs = typeof old?.payload === 'string' ? JSON.parse(old.payload).ps : undefined;
  const keep = typeof oldPs === 'string' && withPs(fresh, oldPs) === old.payload;
  if (CHECK && !keep) fail(`qr ${shape.name}: the shipping window now mints a different payload`);
  return { name: shape.name, payload: keep ? old.payload : fresh };
});

// ---------------------------------------------------------------------------
// /pair's three answers, as the shipping handler writes them
// ---------------------------------------------------------------------------

/** The shipping handler's `/pair` answer for one presentation, with `present` given. */
const pairAnswerOf = async (present, presentation) => {
  const handle = createPocketHandler({
    shuttingDown: () => false,
    routeServed,
    pairingWindowOpen: () => true,
    present,
    verify: () => ({ ok: false, reason: 'unpaired' }),
    stillPaired: () => false,
    // PHASE 377 (D8): served per device; the vectors pair no scoped device.
    deviceServes: (_phone, id) => routeServed(id),
    answer: async () => null
  });
  const answer = await handle({ route: 'pair', presentation }, { stopping: () => false });
  if (answer.status !== 200 || typeof answer.body !== 'string') fail(`/pair answered ${String(answer.status)} to a presentation inside a window`);
  return answer.body;
};
const pairAnswers = await (async () => {
  // A live window: the phone's presentation through the SHIPPING present.
  const window = windowAt(PUBLIC_PORT);
  const offer = window.open();
  const body = JSON.parse(pairing.sealPresentationAsPhone(offer.payload, presentedAs, phoneSignPrivate).toString('utf8'));
  const pending = await pairAnswerOf((p) => window.present(p), body);
  // Another key's proof over the same seal: refused, whatever the seal holds.
  const stranger = privateOf('ed25519', seed('a stranger'));
  const forged = { ...body, ek: spkiOf(stranger), sig: b64u(signWith(null, Buffer.from(pairing.presentationProofText(pairing.pairingChallengeOf(Buffer.from(JSON.parse(offer.payload).ps, 'base64url')), body.iv, body.ct, body.tag), 'utf8'), stranger)) };
  const refused = await pairAnswerOf((p) => window.present(p), forged);
  window.cancel();
  // `allowed` is reached through `allow`, which records the person's agreement
  // on disk, so the vectors do not reach it through `present`: the handler is
  // handed the answer's own shape (`PocketPairAnswer`) with the certificate.
  const allowed = await pairAnswerOf(() => ({ state: 'allowed', cert: Buffer.from(client.certificateDer, 'base64').toString('base64url') }), body);
  // Phase 316.5 (research 136 §9): alerts are the push key holder's alone, so
  // a Mac that can send one says so on `pending`, and that word is the only
  // thing that makes the phone ask iOS. Handed the answer's own shape, as
  // `allowed` is: when to say it is the Mac's own rule, held by its own tests.
  const pendingSends = await pairAnswerOf(() => ({ state: 'pending', alerts: true }), body);
  if (pending !== '{"state":"pending"}') fail(`the shipping present answered the phone's presentation ${pending}`);
  if (refused !== '{"state":"refused"}') fail(`the shipping present answered a forged proof ${refused}`);
  if (pendingSends !== '{"state":"pending","alerts":true}') {
    fail(`the shipping handler answers a phone pairing with a Mac that can send ${pendingSends}; the phone asks iOS for alerts only on {"state":"pending","alerts":true} (research 136 §9), so this Mac's phone would never be asked`);
  }
  return { pending, refused, allowed, pendingSends };
})();

// ---------------------------------------------------------------------------
// The answers, from the shipping route composer
// ---------------------------------------------------------------------------

const PROJECT_PATH = '/Users/p316/tortie';
const S = {
  waiting: '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c01',
  talk: SESSION_TALK,
  quiet: '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c03',
  remote: '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c04',
  failed: '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c05'
};
const aSession = (id, name, status, createdAt, extra = {}) => ({
  id,
  name,
  tmuxName: name,
  projectPath: PROJECT_PATH,
  cwd: PROJECT_PATH,
  agent: 'claude',
  status,
  createdAt,
  ...extra
});
const sessions = [
  aSession(S.waiting, 'fix-login', 'needs_input', T - 3_600_000),
  aSession(S.talk, 'talk', 'running', T - 7_200_000),
  aSession(S.quiet, 'quiet', 'idle', T - 86_400_000),
  aSession(S.remote, 'far-away', 'idle', T - 600_000, { machine: { id: 'm1', label: 'Mac Pro' } }),
  aSession(S.failed, 'broken', 'exited', T - 900_000, { exitCode: 1 })
];

const aTurn = (index, askText, answerText, extra = {}) => ({
  sessionId: S.talk,
  index,
  askText,
  askAt: new Date(T - 7_000_000 + index * 60_000).toISOString(),
  answerText,
  answerAt: answerText === null ? null : new Date(T - 7_000_000 + index * 60_000 + 30_000).toISOString(),
  queued: 0,
  closed: answerText !== null,
  interrupted: false,
  notice: null,
  stopReason: null,
  durationMs: null,
  paths: [],
  pathSource: 'text-only',
  gitVerdict: null,
  gitCheckedAt: null,
  ...extra
});
const TALK = Array.from({ length: 45 }, (_, i) => {
  if (i === 7) return aTurn(i, 'Keep **this** plain and _that_ `too`', '**x** is bold here, and `code` is code');
  if (i === 20) return aTurn(i, 'stop that', null, { interrupted: true, closed: true });
  if (i === 30) return aTurn(i, 'squash it', 'Squashed.', { notice: 'The conversation was compacted here' });
  if (i === 44) return aTurn(i, 'and now the phone', null, { closed: false });
  return aTurn(i, `ask ${String(i)}`, `answer ${String(i)}`);
});
const turnsOf = new Map([[S.talk, TALK]]);
/** The store's two readers' semantics: ascending, the LAST `limit` of the range. */
const store = {
  listTurns(sessionId, limit) {
    const all = turnsOf.get(sessionId) ?? [];
    return limit === undefined ? [...all] : all.slice(Math.max(0, all.length - limit));
  },
  listTurnsBetween(sessionId, from, to, limit) {
    const range = (turnsOf.get(sessionId) ?? []).filter((t) => t.index >= from && t.index <= to);
    return limit === undefined ? range : range.slice(Math.max(0, range.length - limit));
  }
};
const statusOf = (id) => sessions.find((s) => s.id === id)?.status ?? 'idle';
/** The machine the remote session runs on, for which Tortie holds no machine row in these facts. */
const UNKNOWN_MACHINE = 'm1';
const endOfferOfRow = (session) => {
  if (typeof pocketWrites.endOfferOf !== 'function') {
    fail(`the shipping src/main/sessions/pocket-writes.ts exports no endOfferOf${pocketWrites.loadError === undefined ? '' : ` (${pocketWrites.loadError})`}, so no row's End can be composed`);
    return { state: 'none' };
  }
  return pocketWrites.endOfferOf(session, { status: session.status }, (machineId) => machineId !== UNKNOWN_MACHINE);
};

const facts = {
  sessions: () => sessions,
  projects: () => [{ path: PROJECT_PATH, name: 'tortie' }],
  blockedSince: () => new Map([[S.waiting, T - 120_000]]),
  wakes: () => [],
  activity: (id) =>
    ({
      [S.waiting]: {
        question: 'Do you want to **proceed** with `rm -rf build`?',
        choice: {
          atChoice: true,
          options: [
            { marker: '1', text: 'Yes' },
            { marker: '2', text: 'No, and tell Claude what to do differently' }
          ]
        },
        lastActivityAt: T - 60_000
      },
      [S.talk]: { lastActivityAt: T - 5_000 },
      [S.quiet]: { lastActivityAt: T - 3_600_000 }
    })[id],
  statusWord: (session) => {
    const word = statusVisual(session.status, session);
    return { dot: word.dot, label: word.label };
  },
  agentLabel: (agent) => (agent === 'claude' ? 'Claude Code' : agent),
  machineLabel: (session) => session.machine?.label ?? null,
  emptyLine: NOTHING_NEEDS_YOU,
  refresh: async (id) =>
    id === S.talk
      ? {
          sessionId: id,
          coverage: 'complete',
          reason: null,
          userMessages: 45,
          agentMessages: 42,
          lastMessageAt: T - 5_000,
          lastMessageBy: 'you',
          lastMessageClock: 'message',
          readAt: T
        }
      : {
          sessionId: id,
          coverage: 'not-applicable',
          reason: 'remote',
          userMessages: null,
          agentMessages: null,
          lastMessageAt: null,
          lastMessageBy: null,
          lastMessageClock: null,
          readAt: null
        },
  catchUp: async (id) => (id === S.talk ? { ask: 'and now the phone', outcome: 'Working on it' } : null),
  lastTurn: async (id) => {
    const last = store.listTurns(id, 1)[0];
    return {
      answerText: last === undefined ? null : pocketTurnOf(last, statusOf(id)).answerText,
      turnCount: (turnsOf.get(id) ?? []).length
    };
  },
  turns: async (id, range) => readPocketTurns(store, id, range, statusOf(id)),
  handoff: () => null,
  // PHASE 317: the shipping verdict over each row, its record (the manifest's
  // status, as written) and the one machine Tortie holds no row for here.
  endOffer: (session) => endOfferOfRow(session),
  // PHASE 318: a fixed reply offer, which the SHIPPING session() composes field
  // by field against what it draws: the waiting session's two options
  // pressable, the talking session at its prompt. The offer is FIXED, not
  // read: whether a session may take a message is main's reader's to decide
  // (build/p318/SPEC.md D14), which the vectors do not hold; they hold the
  // shape the phone decodes.
  replyOffer: async (session) =>
    session.id === S.waiting
      ? { question: QUESTION_ID, mark: REPLY_MARK, pressable: ['1', '2'], command: null, canSay: false }
      : session.id === S.talk
        ? { question: null, mark: null, pressable: [], command: null, canSay: true }
        : { question: null, mark: null, pressable: [], command: null, canSay: false },
  // PHASE 337: the Screen, answered by the shipping screenOf over the
  // committed sample answer the SHIPPING composer wrote
  // (build/fixtures/screen/sample-claude-2.1.287.json, the screen builder's
  // sample.test.ts), so every live row's session answer carries screen: true
  // and `screen-sample` is the door's re-composition of a real screen.
  screen: async () => {
    const sample = JSON.parse(readFileSync(join(ROOT, 'build', 'fixtures', 'screen', 'sample-claude-2.1.287.json'), 'utf8'));
    return { ...sample, sessionId: S.talk };
  },
  now: () => T
};
const routes = createPocketRoutes(facts);

/** The same answer with fields no phone knows, at three depths. */
function withUnknown(answer) {
  const copy = JSON.parse(JSON.stringify(answer));
  copy.futureField = { nested: [1, 2, 3], note: 'a newer Mac' };
  const row = copy.rows?.[0] ?? copy.others?.[0] ?? copy.session ?? copy.turns?.[0];
  // A page's row (Phase 333.11) is an ARRAY of runs, on which a named field
  // would be dropped by JSON.stringify without a word: its first run takes it.
  const holder = Array.isArray(row) ? row[0] : row;
  if (holder !== undefined) holder.futureRowField = 'ignored';
  return copy;
}

// ---------------------------------------------------------------------------
// PHASE 333.11 (build/p33311/SPEC.md §7, D12): the answers the vectors never
// composed, so every route the phone calls has an instance the SHIPPING code
// wrote, for the frozen set to hold every later Mac to.
// ---------------------------------------------------------------------------

/** The committed screen sample the SHIPPING composer wrote; `screen-sample` is its re-composition. */
const SAMPLE = JSON.parse(readFileSync(join(ROOT, 'build', 'fixtures', 'screen', 'sample-claude-2.1.287.json'), 'utf8'));
/**
 * The owners' words the new answers carry: the shipping reply writer's own
 * sentences for a question that moved and a message it could not type
 * (src/main/reply/writer.ts), handed back by the recording verbs below; and
 * the two the door composes itself, the write path's sentence for a body it
 * could not read and main's sentence for a session with no terminal, which
 * the checks below read off the composed answers.
 */
const { LIFECYCLE_SESSION_CHANGED } = await import('../../src/shared/lifecycle-words.ts');
const { REPLY_FAILED } = await import('../../src/shared/reply-copy.ts');
const { SCREEN_ENDED } = await import('../../src/shared/screen-copy.ts');
const { POCKET_WRITE_SENTENCES } = await import('../../src/shared/ipc/pocket.ts');
/** The route an answer's name names: the name up to its first `-`, or the whole name. */
const routeOfAnswer = (name) => (name.includes('-') ? name.slice(0, name.indexOf('-')) : name);
/** The revision an ended screen answers under: 12 lowercase hex, from a public label. */
const SCREEN_ENDED_REVISION = sha256hex('tortie-p33311-vector screen ended').slice(0, 12);
if (typeof screenLive !== 'function') fail('the shipping routes.ts exports no screenLive, so no screen or page can be told live from ended');
/**
 * One line of the sample cut to `wrap`: whole runs while they fit, each copied
 * field by field, never a run split or widened. The sample is as wide as the
 * request's `wrap` today, so nothing is cut; a wider sample still makes a page
 * the shipping `scrollbackOf` accepts (§Attack T19).
 */
const cutToWrap = (line, wrap) => {
  const row = [];
  let used = 0;
  for (const run of line) {
    if (used + run.cells > wrap) break;
    row.push({ text: run.text, style: run.style, cells: run.cells });
    used += run.cells;
  }
  return row;
};
/**
 * The facts above with a Screen and a page reader that answer as the shipping
 * watcher and page reader do: `ended` for a session the SHIPPING live
 * partition (`screenLive`) does not hold live, read from the row and never
 * from tmux; `unchanged` when the phone holds the sample's own revision; and a
 * page of the ask's own `count` rows at its `from`, `depth` and `wrap`, the
 * sample's lines in turn under the sample's own style table, in the sample's
 * index space. A separate composer, so no earlier answer moves. Each records
 * what the shipping route handed it, so the checks below can say the route
 * read the request's own query.
 */
const historyAsked = { screen: [], scrollback: [] };
const historyRoutes = createPocketRoutes({
  ...facts,
  screen: async (session, since) => {
    historyAsked.screen.push({ sessionId: session.id, since });
    if (!screenLive(session)) {
      return { sessionId: session.id, revision: SCREEN_ENDED_REVISION, at: T, unchanged: false, screen: null, why: 'ended', sentence: null };
    }
    if (since === SAMPLE.revision) {
      return { sessionId: session.id, revision: since, at: T, unchanged: true, screen: null, why: null, sentence: null };
    }
    return facts.screen(session, since);
  },
  scrollback: async (session, ask) => {
    historyAsked.scrollback.push({ sessionId: session.id, ask: { ...ask } });
    if (!screenLive(session)) {
      return { sessionId: session.id, at: T, from: null, depth: null, wrap: null, space: null, styles: [], rows: [], why: 'ended', sentence: null };
    }
    const lines = SAMPLE.screen.lines;
    return {
      sessionId: session.id,
      at: T,
      from: ask.from,
      depth: ask.depth,
      wrap: ask.wrap,
      space: SAMPLE.screen.space,
      styles: SAMPLE.screen.styles.map((style) => ({ ...style })),
      rows: Array.from({ length: ask.count }, (_, i) => cutToWrap(lines[i % lines.length], ask.wrap)),
      why: null,
      sentence: null
    };
  }
});
/** The scrollback request's own query, as the door's URL parser reads its signed target, with `id` set to `sessionId`. */
const scrollbackQueryFor = (sessionId) => {
  const query = new URL(requests.find((r) => r.name === 'scrollback').target, `https://${PUBLIC_NAME}:${String(PUBLIC_PORT)}`).searchParams;
  query.set('id', sessionId);
  return query;
};

/** The body a request vector holds, so each write answer answers a request the phone signed. */
const bodyOf = (name) => requests.find((r) => r.name === name).body;
/** The end request's body with its closing brace cut off: a body that is not JSON. */
const END_NOT_JSON = bodyOf('end').slice(0, -1);
/** What each write answer's verb was handed and what the door answered, by vector name, for the checks below. */
const writesSeen = new Map();
/**
 * One write answer from a FRESH shipping write path (`createPocketWriteHandler`,
 * src/main/pocket/writes.ts): the door's own route match for the path, the
 * body, the phone's own id, a door that is not stopping, the clock T, and a
 * recording `writes` whose every verb answers `outcome`. Its value is the
 * door's body parsed, whose bytes are exactly what JSON.stringify writes of
 * it, so the vector's `json` is the door's own bytes.
 */
async function writeVector(name, path, body, outcome) {
  if (typeof createPocketWriteHandler !== 'function' || typeof matchPocketRoute !== 'function') {
    fail(`answer ${name}: the shipping writes.ts or routes.ts exports no createPocketWriteHandler or matchPocketRoute`);
    return null;
  }
  const route = matchPocketRoute('POST', path);
  if (route === null) {
    fail(`answer ${name}: the shipping route table matches no POST ${path}`);
    return null;
  }
  const handed = [];
  const verb = (id) => async (input, still) => {
    handed.push({ verb: id, input, still: typeof still === 'function' ? still() : null });
    return outcome;
  };
  const handle = createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: () => true,
    routeServed,
    device: () => phoneWriteDevice({ end: verb('end'), choose: verb('choose'), say: verb('say'), keys: verb('keys') }),
    now: () => T
  });
  // Step 7's one log line goes to the console outside Electron, naming the
  // made-up session; the vectors print no line of a write's own.
  const consoleLog = console.log;
  console.log = () => {};
  let answer;
  try {
    answer = await handle(route, Buffer.from(body, 'utf8'), identityVectors.phoneId, { stopping: () => false });
  } finally {
    console.log = consoleLog;
  }
  writesSeen.set(name, { status: answer.status, acted: answer.acted ?? false, handed });
  if (answer.status !== 200 || typeof answer.body !== 'string') {
    fail(`answer ${name}: the shipping write path answered ${String(answer.status)} with no body`);
    return null;
  }
  const parsed = JSON.parse(answer.body);
  if (JSON.stringify(parsed) !== answer.body) fail(`answer ${name}: the door's bytes are not what JSON.stringify writes of them`);
  return parsed;
}
/**
 * PHASE 346: one start answer from a FRESH shipping write path whose served
 * set holds `start` (a door that allowed it), over the body its request vector
 * holds. `acts` is what the recording `writes.start` answers, in order; a
 * function there is held until the run releases it. `second`, when given, is
 * a second phone's start sent while the first is still acting: its answer is
 * the vector, and the first is then released and answered.
 */
async function startVector(name, body, acts, second = null) {
  if (typeof createPocketWriteHandler !== 'function' || typeof matchPocketRoute !== 'function') {
    fail(`answer ${name}: the shipping writes.ts or routes.ts exports no createPocketWriteHandler or matchPocketRoute`);
    return null;
  }
  const route = matchPocketRoute('POST', '/v1/start');
  if (route === null) {
    fail(`answer ${name}: the shipping route table matches no POST /v1/start`);
    return null;
  }
  const handed = [];
  let release = () => undefined;
  const start = async (input, still) => {
    handed.push({ verb: 'start', input, still: typeof still === 'function' ? still() : null });
    // An act this vector did not plan answers a failure, so the check below
    // names it (the handed list) rather than the run dying on it.
    const act = acts.length > 0 ? acts.shift() : { outcome: 'failed', sentence: 'acted more often than this vector planned' };
    if (typeof act === 'function') {
      await new Promise((resolve) => {
        release = resolve;
      });
      return act();
    }
    return act;
  };
  const verb = () => async () => ({ outcome: 'failed', sentence: 'not this verb' });
  const handle = createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: () => true,
    routeServed: (id) => id === 'start' || routeServed(id),
    device: () => phoneWriteDevice({ end: verb(), choose: verb(), say: verb(), keys: verb(), start }),
    now: () => T
  });
  const consoleLog = console.log;
  console.log = () => {};
  let answer;
  try {
    if (second === null) {
      answer = await handle(route, Buffer.from(body, 'utf8'), identityVectors.phoneId, { stopping: () => false });
    } else {
      const first = handle(route, Buffer.from(second.firstBody, 'utf8'), identityVectors.phoneId, { stopping: () => false });
      // The first start is acting: its act was handed and is held.
      for (let i = 0; i < 50 && handed.length === 0; i += 1) await new Promise((resolve) => setImmediate(resolve));
      answer = await handle(route, Buffer.from(body, 'utf8'), second.phone, { stopping: () => false });
      release();
      await first;
    }
  } finally {
    console.log = consoleLog;
  }
  writesSeen.set(name, { status: answer.status, acted: answer.acted ?? false, handed });
  if (answer.status !== 200 || typeof answer.body !== 'string') {
    fail(`answer ${name}: the shipping write path answered ${String(answer.status)} with no body`);
    return null;
  }
  const parsed = JSON.parse(answer.body);
  if (JSON.stringify(parsed) !== answer.body) fail(`answer ${name}: the door's bytes are not what JSON.stringify writes of them`);
  return parsed;
}
const { START_PROJECT_GONE, START_BUSY } = await import('../../src/shared/start-copy.ts');
const STARTED = { outcome: 'done', session: START_SESSION };
const START_GONE = { outcome: 'refused', reason: 'project', sentence: START_PROJECT_GONE };
/** The start body with its closing brace cut off: a body that is not JSON. */
const START_NOT_JSON = () => bodyOf('start').slice(0, -1);
/** The first start's body in the busy vector: another write id, so the second is its own. */
const START_FIRST = () => swiftJson({ agent: 'codex', project: START_PROJECT, write: sha256hex('tortie-p346-vector write start first').slice(0, 32) });

const WROTE = { outcome: 'done' };
const QUESTION_MOVED = { outcome: 'refused', reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED };
const COULD_NOT_TYPE = { outcome: 'failed', sentence: REPLY_FAILED };

// ---------------------------------------------------------------------------
// PHASE 348 (build/p348/SPEC.md D27, D30, D43, D49): Remove and the paste
// ---------------------------------------------------------------------------

const { PASTE_THIS_MAC_ONLY } = await import('../../src/shared/screen-copy.ts');
const { removeSessionConfirm } = await import('../../src/shared/lifecycle-words.ts');
if (SESSION_ENDED !== S.failed) fail('the Remove request names another session than the facts\' exited row');
const PASTE_FAR = { outcome: 'refused', reason: 'machine', sentence: PASTE_THIS_MAC_ONLY };
/** Remove's body with its closing brace cut off, and the paste's: bodies that are not JSON. */
const REMOVE_NOT_JSON = () => bodyOf('remove').slice(0, -1);
const PASTE_NOT_JSON = () => bodyOf('paste').slice(0, -1);
/**
 * One Remove or paste answer from a FRESH shipping write path whose served
 * set holds `remove` and `paste` (a door that allowed both), over `body`, a
 * recording `writes` whose `remove` and `paste` answer `outcome` (the others
 * are not this vector's).
 */
async function phoneWriteVector(name, path, body, outcome) {
  if (typeof createPocketWriteHandler !== 'function' || typeof matchPocketRoute !== 'function') {
    fail(`answer ${name}: the shipping writes.ts or routes.ts exports no createPocketWriteHandler or matchPocketRoute`);
    return null;
  }
  const route = matchPocketRoute('POST', path);
  if (route === null) {
    fail(`answer ${name}: the shipping route table matches no POST ${path}`);
    return null;
  }
  const handed = [];
  const verb = (id) => async (input, still) => {
    handed.push({ verb: id, input, still: typeof still === 'function' ? still() : null });
    return outcome;
  };
  const other = () => async () => ({ outcome: 'failed', sentence: 'not this verb' });
  const handle = createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: () => true,
    routeServed: (id) => id === 'remove' || id === 'paste' || routeServed(id),
    device: () => phoneWriteDevice({ end: other(), choose: other(), say: other(), keys: other(), start: other(), remove: verb('remove'), paste: verb('paste') }),
    now: () => T
  });
  const consoleLog = console.log;
  console.log = () => {};
  let answer;
  try {
    answer = await handle(route, Buffer.from(body, 'utf8'), identityVectors.phoneId, { stopping: () => false });
  } finally {
    console.log = consoleLog;
  }
  writesSeen.set(name, { status: answer.status, acted: answer.acted ?? false, handed });
  if (answer.status !== 200 || typeof answer.body !== 'string') {
    fail(`answer ${name}: the shipping write path answered ${String(answer.status)} with no body`);
    return null;
  }
  const parsed = JSON.parse(answer.body);
  if (JSON.stringify(parsed) !== answer.body) fail(`answer ${name}: the door's bytes are not what JSON.stringify writes of them`);
  return parsed;
}
/**
 * THE REMOVE OFFER (D49) as a door that serves `remove` composes it: the
 * SHIPPING `removeVerdict` over the row and its record (the manifest's
 * status, as written; every row here is on this Mac), passing, in the Mac's
 * own `removeSessionConfirm` words, copied field by field.
 */
const removeOfferOfRow = (session) => {
  if (typeof pocketWrites.removeVerdict !== 'function') {
    fail('the shipping src/main/sessions/pocket-writes.ts exports no removeVerdict, so no row\'s Remove can be composed');
    return null;
  }
  const verdict = pocketWrites.removeVerdict(session, { status: session.status, machineId: null });
  if (verdict?.ok !== true) return null;
  const confirm = removeSessionConfirm(session);
  return { title: confirm.title, body: confirm.body, confirmLabel: confirm.confirmLabel };
};
const removeRoutes = createPocketRoutes({ ...facts, removeConfirmOf: (session) => removeOfferOfRow(session) });
/**
 * THE PASTE FLAG AND THE MARKS (D30, D43): the sample's screen as the
 * composer would hand it on a session on this Mac that takes keys (`paste`
 * set, two rows marked), from a door that serves `paste`; and a page carrying
 * its marks, its last row never listed. The routes copy both field by field
 * after their own checks.
 */
const SCREEN_WRAPS = [1, 4];
const PAGE_WRAPS = [0, 2, 3];
const pasteRoutes = createPocketRoutes({
  ...facts,
  pasteAllowed: () => true,
  screen: async () => ({ ...SAMPLE, sessionId: S.talk, screen: { ...SAMPLE.screen, paste: true, wraps: SCREEN_WRAPS } })
});
const wrapsRoutes = createPocketRoutes({
  ...facts,
  scrollback: async (session, ask) => {
    const page = await historyRoutes.scrollback(scrollbackQueryFor(session.id), () => false);
    return page === null ? null : { ...page, from: ask.from, depth: ask.depth, wrap: ask.wrap, wraps: PAGE_WRAPS };
  }
});

// ---------------------------------------------------------------------------
// PHASE 349 (build/p349/SPEC.md §4.1, §4.2, D3, D5, D14, D21): the rename
// ---------------------------------------------------------------------------

const { RENAME_FAILED, RENAME_UNREACHABLE, SESSION_NOT_FOUND } = await import('../../src/shared/lifecycle-words.ts');
const names349 = await import('../../src/shared/session-names.ts');
/**
 * The rows the rename's fake core lists: the facts' five, a session that
 * ended on another machine (D3 renames it nowhere) and one whose status Tortie
 * cannot see. Only the rename's own vectors and the offers' composer read
 * them, so no earlier answer moves.
 */
const S_FAR_ENDED = '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c06';
const S_UNSEEN = '4d8f2c1a-9b7e-4c3d-8a21-5e6f7a8b9c07';
const FAR_ENDED_ROW = aSession(S_FAR_ENDED, 'far-ended', 'exited', T - 1_800_000, { machine: { id: 'm1', label: 'Mac Pro' } });
const UNSEEN_ROW = aSession(S_UNSEEN, 'unseen', 'unknown', T - 2_400_000);
const RENAME_ROWS = [...sessions, FAR_ENDED_ROW, UNSEEN_ROW];
/** The rename's body with another session or name, its write id the request's own, so every answer answers the request the phone signed. */
const renameBodyWith = (over) => swiftJson({ name: RENAME_NAME, session: SESSION_TALK, write: WRITE_RENAME, ...over });
/** The rename's body with its closing brace cut off: a body that is not JSON. */
const RENAME_NOT_JSON = () => bodyOf('rename').slice(0, -1);
/** A name no phone whose rule holds would send: a right-to-left override inside it. */
const RENAME_REFUSED_NAME = `a${String.fromCharCode(0x202e)}b`;
/** What each rename vector's fake core was handed: the Mac's own rename, by vector name. */
const renamesHanded = new Map();
/**
 * One rename answer from a FRESH shipping write path whose served set holds
 * `rename` (a door that allowed it), over `body`, through the SHIPPING verb
 * (`createPocketWrites(...).rename`) over a fake core that lists
 * {@link RENAME_ROWS} and records every `renameSession` it is handed. `fails`
 * makes the Mac's own rename throw a plain error; `second`, when given, is a
 * second phone's rename sent while the first, on the same session, is still
 * renaming: its answer is the vector, and the first is then released.
 */
async function renameVector(name, body, { fails = false, second = null } = {}) {
  if (typeof createPocketWriteHandler !== 'function' || typeof matchPocketRoute !== 'function' || typeof pocketWrites.createPocketWrites !== 'function') {
    fail(`answer ${name}: the shipping writes.ts, routes.ts or pocket-writes.ts exports no createPocketWriteHandler, matchPocketRoute or createPocketWrites`);
    return null;
  }
  const route = matchPocketRoute('POST', '/v1/rename');
  if (route === null) {
    fail(`answer ${name}: the shipping route table matches no POST /v1/rename`);
    return null;
  }
  const handed = [];
  let release = () => undefined;
  const held = second === null ? null : new Promise((resolve) => {
    release = resolve;
  });
  const core = {
    listSessions: () => RENAME_ROWS,
    manifest: { getSession: () => undefined },
    killSession: async () => {
      throw new Error('a rename ends nothing');
    },
    removeSession: () => {
      throw new Error('a rename removes nothing');
    },
    broadcastSessions: () => undefined,
    renameSession: async (input) => {
      handed.push({ sessionId: input.sessionId, name: input.name });
      if (fails) throw new Error('the far command failed');
      if (held !== null) await held;
      const row = RENAME_ROWS.find((s) => s.id === input.sessionId);
      return { ...row, name: input.name };
    }
  };
  const other = () => async () => ({ outcome: 'failed', sentence: 'not this verb' });
  const verb = pocketWrites.createPocketWrites({
    core: () => core,
    machineKnown: () => true,
    reply: { choose: other(), say: other() },
    keys: { keys: other() },
    start: { start: other() },
    paste: { paste: other() }
  });
  const handle = createPocketWriteHandler({
    shuttingDown: () => false,
    stillPaired: () => true,
    routeServed: (id) => id === 'rename' || routeServed(id),
    device: () => phoneWriteDevice({ end: other(), choose: other(), say: other(), keys: other(), start: other(), remove: other(), paste: other(), rename: (input) => verb.rename(input) }),
    now: () => T
  });
  const consoleLog = console.log;
  console.log = () => {};
  let answer;
  try {
    if (second === null) {
      answer = await handle(route, Buffer.from(body, 'utf8'), identityVectors.phoneId, { stopping: () => false });
    } else {
      const first = handle(route, Buffer.from(second.firstBody, 'utf8'), identityVectors.phoneId, { stopping: () => false });
      // The first rename is renaming: the Mac's own rename was handed it, and is held.
      for (let i = 0; i < 50 && handed.length === 0; i += 1) await new Promise((resolve) => setImmediate(resolve));
      answer = await handle(route, Buffer.from(body, 'utf8'), second.phone, { stopping: () => false });
      release();
      await first;
    }
  } finally {
    console.log = consoleLog;
  }
  writesSeen.set(name, { status: answer.status, acted: answer.acted ?? false, handed: [] });
  renamesHanded.set(name, handed);
  if (answer.status !== 200 || typeof answer.body !== 'string') {
    fail(`answer ${name}: the shipping write path answered ${String(answer.status)} with no body`);
    return null;
  }
  const parsed = JSON.parse(answer.body);
  if (JSON.stringify(parsed) !== answer.body) fail(`answer ${name}: the door's bytes are not what JSON.stringify writes of them`);
  return parsed;
}
/** The first rename's body in the busy vector: the same session, another write id, so the second is its own. */
const RENAME_FIRST = () => swiftJson({ name: 'first press', session: SESSION_TALK, write: sha256hex('tortie-p349-vector write rename first').slice(0, 32) });
/**
 * THE OFFERS (D14) as a door that serves `rename` composes them: the facts
 * above with the far ended session added, each row's `rename` the SHIPPING
 * `renameOfferOf` over it, and `renames: true`. A separate composer, so no
 * earlier answer moves.
 */
const renameOfferOfRow = (session) => {
  if (typeof pocketWrites.renameOfferOf !== 'function') {
    fail('the shipping src/main/sessions/pocket-writes.ts exports no renameOfferOf, so no row\'s Rename can be offered');
    return false;
  }
  return pocketWrites.renameOfferOf(session);
};
const renameRoutes = createPocketRoutes({
  ...facts,
  sessions: () => [...sessions, FAR_ENDED_ROW],
  renameOffer: (session) => renameOfferOfRow(session),
  renames: () => true
});

// ---------------------------------------------------------------------------
// PHASE 381 (build/p381/SPEC.md D4, D5, D8, D9): a project the Mac joined
// ---------------------------------------------------------------------------

const { createPhoneShares } = await import('../../src/main/sharing/phone-shares.ts');
const sharing381 = await import('../../src/main/sharing/sessions.ts');
/** A made-up join (16 hex), the project its owner shares, and that Mac's name. */
const JOIN_381 = sha256hex('tortie-p381-vector join').slice(0, 16);
const JOIN_381_NAME = 'shared-app';
const JOIN_381_FROM = 'Their Mac';
/** The owner's own ids of the two sessions, and this Mac's ids for them. */
const S_381_READ = sharing381.sharedSessionIdOf(JOIN_381, '9a1b2c3d-4e5f-4a6b-8c7d-0e1f2a3b4c5d');
const S_381_WRITE = sharing381.sharedSessionIdOf(JOIN_381, '9a1b2c3d-4e5f-4a6b-8c7d-0e1f2a3b4c5e');
/** Each shared session's level, as the owner's last list said it. */
const LEVEL_381 = new Map([
  [S_381_READ, 'read'],
  [S_381_WRITE, 'read-write']
]);
const FOLDER_381 = sharing381.folderTokenOf(JOIN_381_NAME, JOIN_381_FROM);
const MACHINE_381 = sharing381.sharedMachineIdOf(JOIN_381);
/** A session of the join, as the window's merge draws one (`joinRowsOf`): its folder the token, its machine the join's. */
const sharedRow381 = (id, name, status, level) => ({
  ...aSession(id, name, status, T - 1_200_000, { tmuxName: '' }),
  projectPath: FOLDER_381,
  cwd: FOLDER_381,
  machine: { id: MACHINE_381, label: JOIN_381_FROM, color: sharing381.sharedColorOf(JOIN_381), answering: true, canRestore: false, restoreReason: null, shared: { level } },
  recordAbsence: 'remote'
});
const ROWS_381 = [sharedRow381(S_381_READ, 'their-fix', 'needs_input', 'read'), sharedRow381(S_381_WRITE, 'their-build', 'running', 'read-write')];
/**
 * THE PHONE'S SHARED FACTS, made by the SHIPPING `createPhoneShares` over the
 * facts above with the two joined sessions and the join's project row added,
 * as the joins `joinSessionsForPhone` lists would add them; its resolver
 * answers no target, so nothing is relayed and every shared offer is the one
 * the phone's facts compose for a session it cannot reach. Its writes are
 * never called by a read.
 */
const notWritten = () => {
  throw new Error('a read writes nothing');
};
const phoneShares381 = createPhoneShares({
  facts: {
    ...facts,
    sessions: () => [...sessions, ...ROWS_381],
    projects: () => [...facts.projects(), { id: MACHINE_381, path: FOLDER_381, name: JOIN_381_NAME, machineId: MACHINE_381 }],
    blockedSince: () => new Map([[S.waiting, T - 120_000], [S_381_READ, T - 300_000]])
  },
  writes: { end: notWritten, choose: notWritten, say: notWritten, keys: notWritten, start: notWritten, remove: notWritten, paste: notWritten, rename: notWritten },
  now: () => T,
  target: () => null
});
/** A phone's reads through the SHIPPING device routes, the joins handed as `phoneShared` with each row's level. */
const PHONE_381 = 'p381-vector-phone';
const deviceRoutes381 = createDeviceRoutes({
  facts,
  device: (id) => (id === PHONE_381 ? {} : null),
  served: () => [...POCKET_ROUTE_IDS],
  phoneShared: { facts: phoneShares381.facts, levelOf: (id) => LEVEL_381.get(id) ?? null }
});

const answerShapes = [
  ['blocked', () => routes.blocked()],
  ['session-talk', () => routes.session(S.talk)],
  ['session-waiting', () => routes.session(S.waiting)],
  ['turns-newest', () => routes.turns(S.talk, { limit: '20' })],
  ['turns-to-24', () => routes.turns(S.talk, { limit: '20', to: '24' })],
  ['turns-to-4', () => routes.turns(S.talk, { limit: '20', to: '4' })],
  ['turns-quiet', () => routes.turns(S.quiet, { limit: '20' })],
  ['turns-remote', () => routes.turns(S.remote, { limit: '20' })],
  // PHASE 316.7: the Sessions tab's read, composed by the shipping composer.
  ['sessions-all-project', () => routes.sessions(new URLSearchParams('show=all&group=project&sort=recent'))],
  ['sessions-active-none-name', () => routes.sessions(new URLSearchParams('show=active&group=none&sort=name'))],
  // PHASE 337: the Screen's answer, as the shipping route re-composes it.
  ['screen-sample', () => (typeof routes.screen === 'function' ? routes.screen(new URLSearchParams(`id=${S.talk}`), () => false) : null)],
  // PHASE 333.11: the page over the scrollback request's own ask, and its
  // absence on the exited session; the screen held at the sample's revision,
  // and its absence on the exited session (the Terminal was showing the
  // sample when the session ended).
  ['scrollback-page', () => historyRoutes.scrollback(scrollbackQueryFor(S.talk), () => false)],
  ['scrollback-ended', () => historyRoutes.scrollback(scrollbackQueryFor(S.failed), () => false)],
  ['screen-unchanged', () => historyRoutes.screen(new URLSearchParams(`id=${S.talk}&since=${SAMPLE.revision}`), () => false)],
  ['screen-ended', () => historyRoutes.screen(new URLSearchParams(`id=${S.failed}&since=${SAMPLE.revision}`), () => false)],
  // PHASE 333.11: the write answers, each from a fresh shipping write path
  // over the body its request vector holds; the last over the end body with
  // its closing brace cut off, which is not JSON.
  ['end-done', () => writeVector('end-done', '/v1/end', bodyOf('end'), WROTE)],
  ['choose-changed', () => writeVector('choose-changed', '/v1/choose', bodyOf('choose'), QUESTION_MOVED)],
  ['say-failed', () => writeVector('say-failed', '/v1/say', bodyOf('say'), COULD_NOT_TYPE)],
  ['keys-done', () => writeVector('keys-done', '/v1/keys', bodyOf('keys-text'), WROTE)],
  ['end-malformed', () => writeVector('end-malformed', '/v1/end', END_NOT_JSON, WROTE)],
  // PHASE 346: the start's answers, each from a fresh shipping write path
  // whose door allowed `start`.
  ['start-done', () => startVector('start-done', bodyOf('start'), [STARTED])],
  ['start-refused-project', () => startVector('start-refused-project', bodyOf('start'), [START_GONE])],
  ['start-busy', () => startVector('start-busy', bodyOf('start'), [() => STARTED], { firstBody: START_FIRST(), phone: 'p346-vector-second-phone' })],
  ['start-malformed', () => startVector('start-malformed', START_NOT_JSON(), [STARTED])],
  // PHASE 348: Remove's and the paste's answers, each from a fresh shipping
  // write path whose door allowed both; the ended session's answer from a
  // door that serves `remove`; the screen and a page with their new keys.
  ['remove-done', () => phoneWriteVector('remove-done', '/v1/remove', bodyOf('remove'), WROTE)],
  ['remove-refused', () => phoneWriteVector('remove-refused', '/v1/remove', bodyOf('remove'), QUESTION_MOVED)],
  ['remove-malformed', () => phoneWriteVector('remove-malformed', '/v1/remove', REMOVE_NOT_JSON(), WROTE)],
  ['paste-done', () => phoneWriteVector('paste-done', '/v1/paste', bodyOf('paste'), WROTE)],
  ['paste-refused-machine', () => phoneWriteVector('paste-refused-machine', '/v1/paste', bodyOf('paste'), PASTE_FAR)],
  ['paste-malformed', () => phoneWriteVector('paste-malformed', '/v1/paste', PASTE_NOT_JSON(), WROTE)],
  ['session-ended', () => removeRoutes.session(S.failed)],
  ['screen-paste', () => pasteRoutes.screen(new URLSearchParams(`id=${S.talk}`), () => false)],
  ['scrollback-wraps', () => wrapsRoutes.scrollback(scrollbackQueryFor(S.talk), () => false)],
  // PHASE 349: the rename's answers, each from a fresh shipping write path
  // whose door allowed `rename`, through the shipping verb; and the offers,
  // from a door that serves it.
  ['rename-done', () => renameVector('rename-done', bodyOf('rename'))],
  ['rename-failed', () => renameVector('rename-failed', bodyOf('rename'), { fails: true })],
  ['rename-busy', () => renameVector('rename-busy', bodyOf('rename'), { second: { firstBody: RENAME_FIRST(), phone: 'p349-vector-second-phone' } })],
  ['rename-malformed', () => renameVector('rename-malformed', RENAME_NOT_JSON())],
  ['rename-refused-name', () => renameVector('rename-refused-name', renameBodyWith({ name: RENAME_REFUSED_NAME }))],
  ['rename-refused-changed', () => renameVector('rename-refused-changed', renameBodyWith({ session: S_FAR_ENDED }))],
  ['rename-refused-gone', () => renameVector('rename-refused-gone', renameBodyWith({ session: 'p349-vector-nobody' }))],
  ['rename-refused-unreachable', () => renameVector('rename-refused-unreachable', renameBodyWith({ session: S_UNSEEN }))],
  ['blocked-rename', () => renameRoutes.blocked()],
  ['session-rename', () => renameRoutes.session(S.talk)],
  ['sessions-renames', () => renameRoutes.sessions(new URLSearchParams('show=all&group=project&sort=recent'))],
  // PHASE 381: a phone that asked for the joins, through the shipping device
  // routes over the shipping phone's facts: every session, the join's two
  // marked; the blocked list, the join's waiting one marked; and the page of
  // the one read alone. Appended, so every earlier answer keeps its bytes.
  ['sessions-shared', () => deviceRoutes381.sessions(new URLSearchParams('show=all&group=project&sort=recent&with=shared'), PHONE_381)],
  ['blocked-shared', () => deviceRoutes381.blocked(new URLSearchParams('with=shared'), PHONE_381)],
  ['session-shared', () => deviceRoutes381.session(S_381_READ, PHONE_381)]
];
const answers = {};
for (const [name, compose] of answerShapes) {
  const answer = await compose();
  if (answer === null) {
    fail(`answer ${name}: the shipping composer answered nothing`);
    continue;
  }
  answers[name] = { json: JSON.stringify(answer), withUnknown: JSON.stringify(withUnknown(answer)) };
}
// PHASE 317: the offers the facts were chosen to produce, read back from the
// SHIPPING answers, so a vector set that drew no End is refused by name.
{
  const blockedAnswer = JSON.parse(answers.blocked?.json ?? '{}');
  const offerOf = (id) => [...(blockedAnswer.rows ?? []), ...(blockedAnswer.others ?? [])].find((r) => r.sessionId === id)?.end;
  const want = [
    [S.talk, { state: 'offered', batch: true }],
    [S.waiting, { state: 'offered', batch: true }],
    [S.quiet, { state: 'offered', batch: true }],
    [S.remote, { state: 'offered', batch: false }],
    [S.failed, { state: 'none' }]
  ];
  for (const [id, end] of want) {
    if (JSON.stringify(offerOf(id)) !== JSON.stringify(end)) fail(`the shipping /v1/blocked offers ${JSON.stringify(offerOf(id))} on ${id}, not ${JSON.stringify(end)}`);
  }
  // PHASE 318: the reply each session answer carries, composed by the shipping session().
  const waitingReply = JSON.parse(answers['session-waiting']?.json ?? '{}').session?.reply;
  const talkReply = JSON.parse(answers['session-talk']?.json ?? '{}').session?.reply;
  if (JSON.stringify(waitingReply) !== JSON.stringify({ question: QUESTION_ID, mark: REPLY_MARK, pressable: ['1', '2'], command: null, canSay: false })) {
    fail(`the shipping /v1/session answers ${JSON.stringify(waitingReply)} as the waiting session's reply, not its two options pressable under the question id and the mark`);
  }
  if (JSON.stringify(talkReply) !== JSON.stringify({ question: null, mark: null, pressable: [], command: null, canSay: true })) {
    fail(`the shipping /v1/session answers ${JSON.stringify(talkReply)} as the talking session's reply, not canSay alone`);
  }
  const talkConfirm = JSON.parse(answers['session-talk']?.json ?? '{}').session?.endConfirm;
  if (talkConfirm?.title !== "End 'talk'?" || talkConfirm?.confirmLabel !== 'End session' || typeof talkConfirm?.body !== 'string' || talkConfirm.body === '') {
    fail(`the shipping /v1/session answers ${JSON.stringify(talkConfirm)} as the talk session's endConfirm, not the Mac's own confirmation`);
  }
}
// PHASE 333.11 (build/p33311/SPEC.md §7, D12): each answer the vectors never
// composed before, read back against what its facts were chosen to produce, so
// a vector set that composed the wrong shape, read the wrong question or
// carried the wrong words is refused by name.
{
  const read = (name) => JSON.parse(answers[name]?.json ?? 'null');
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  /** What a page or write answer is, briefly, for a failure line: never 40 KB of rows. */
  const brief = (answer) =>
    JSON.stringify(
      answer === null || typeof answer !== 'object'
        ? answer
        : Object.fromEntries(Object.entries(answer).map(([k, v]) => [k, Array.isArray(v) ? `${String(v.length)} items` : v]))
    );
  // Every answer is named for the route it answers, and every route the phone
  // calls but `/pair` (whose answers are `pairAnswers`) has one the shipping
  // code composed: the frozen set maps an instance to its route by its name.
  const names = Object.keys(answers);
  for (const name of names) {
    if (!POCKET_ROUTE_IDS.includes(routeOfAnswer(name))) fail(`answer ${name}: its name names no shipping route (${routeOfAnswer(name)})`);
  }
  for (const id of POCKET_ROUTE_IDS) {
    if (id !== 'pair' && !names.some((name) => routeOfAnswer(name) === id)) fail(`route ${id}: the vectors hold no answer the shipping code composed for it`);
  }
  // The live partition the absences were decided by: the talking session has
  // a terminal and the exited one has none, by the SHIPPING screenLive.
  const rowOf = (id) => sessions.find((s) => s.id === id);
  if (screenLive(rowOf(S.talk)) !== true || screenLive(rowOf(S.failed)) !== false) {
    fail('the shipping screenLive does not hold the talking session live and the exited one ended, so the absences below were not decided by it');
  }

  // THE PAGE. The door's own query reader read the scrollback request's
  // signed target and handed the page reader exactly the ask the phone wrote;
  // the page is that ask's rows, the sample's lines in turn cut to its wrap,
  // under the sample's style table, in the sample's index space.
  const pageAsked = historyAsked.scrollback.find((a) => a.sessionId === S.talk)?.ask;
  if (!same(pageAsked, SCROLLBACK_ASKED)) fail(`answer scrollback-page: the shipping route handed the page reader ${JSON.stringify(pageAsked)}, not the request vector's own ask ${JSON.stringify(SCROLLBACK_ASKED)}`);
  const lines = SAMPLE.screen.lines;
  const wantRows = Array.from({ length: SCROLLBACK_ASKED.count }, (_, i) => cutToWrap(lines[i % lines.length], SCROLLBACK_ASKED.wrap));
  const page = read('scrollback-page');
  const wantPage = {
    sessionId: S.talk,
    at: T,
    from: SCROLLBACK_ASKED.from,
    depth: SCROLLBACK_ASKED.depth,
    wrap: SCROLLBACK_ASKED.wrap,
    space: SAMPLE.screen.space,
    styles: SAMPLE.screen.styles,
    rows: wantRows,
    why: null,
    sentence: null
  };
  if (!same(page, wantPage)) fail(`answer scrollback-page: the shipping routes.scrollback composed ${brief(page)}, not ${brief(wantPage)} with the sample's lines as its rows`);
  // Its copy with fields no phone knows carries one on a RUN, because a
  // page's row is an array, on which a named field would be lost unseen.
  if (JSON.parse(answers['scrollback-page']?.withUnknown ?? 'null')?.rows?.[0]?.[0]?.futureRowField !== 'ignored') {
    fail('answer scrollback-page: its copy with unknown fields carries none on a row\'s run');
  }
  // A page that proves something: rows that carry runs, in more than one style.
  const runs = wantRows.flat();
  if (runs.length === 0 || new Set(runs.map((run) => run.style)).size < 2) fail('answer scrollback-page: the page carries no runs, or runs in one style only, so it proves no style index');
  // THE PAGE'S ABSENCE. The exited session, asked the same page, has none, in
  // main's own sentence, and carries nothing beside it.
  if (historyAsked.scrollback.find((a) => a.sessionId === S.failed) === undefined) fail('answer scrollback-ended: the shipping route never asked the page reader for the exited session');
  const pageEnded = read('scrollback-ended');
  const wantPageEnded = { sessionId: S.failed, at: T, from: null, depth: null, wrap: null, space: null, styles: [], rows: [], why: 'ended', sentence: SCREEN_ENDED };
  if (!same(pageEnded, wantPageEnded)) fail(`answer scrollback-ended: the shipping routes.scrollback composed ${brief(pageEnded)}, not ${brief(wantPageEnded)}`);

  // THE SCREEN UNCHANGED. The phone holds the revision `screen-sample` sent;
  // the door's own query reader handed that revision on as `since`, and the
  // answer carries nothing else.
  if (read('screen-sample')?.revision !== SAMPLE.revision) fail(`answer screen-unchanged: screen-sample's revision is not the sample's ${SAMPLE.revision}, so no phone holds the revision it is unchanged for`);
  const screenAsked = historyAsked.screen.find((a) => a.sessionId === S.talk);
  if (!same(screenAsked, { sessionId: S.talk, since: SAMPLE.revision })) fail(`answer screen-unchanged: the shipping route handed the Screen ${JSON.stringify(screenAsked)}, not the sample's revision as since`);
  const unchanged = read('screen-unchanged');
  const wantUnchanged = { sessionId: S.talk, revision: SAMPLE.revision, at: T, unchanged: true, screen: null, why: null, sentence: null };
  if (!same(unchanged, wantUnchanged)) fail(`answer screen-unchanged: the shipping routes.screen composed ${brief(unchanged)}, not ${brief(wantUnchanged)}`);
  // THE SCREEN'S ABSENCE, in main's own sentence: the facts said `ended` and
  // no sentence, so the sentence is the door's.
  const screenEnded = read('screen-ended');
  const wantScreenEnded = { sessionId: S.failed, revision: SCREEN_ENDED_REVISION, at: T, unchanged: false, screen: null, why: 'ended', sentence: SCREEN_ENDED };
  if (!same(screenEnded, wantScreenEnded)) fail(`answer screen-ended: the shipping routes.screen composed ${brief(screenEnded)}, not ${brief(wantScreenEnded)}`);

  // THE WRITES. Each answer is the shipping write path's, over the body its
  // request vector holds; each verb was handed exactly what that body says,
  // once, with every ask of the last check still holding; and the body that is
  // not JSON reached no verb and echoes no write id.
  try {
    JSON.parse(END_NOT_JSON);
    fail('answer end-malformed: its body is JSON, so it proves nothing about a body the door cannot read');
  } catch {
    // Not JSON, as it must be.
  }
  const wantWrites = [
    ['end-done', { verb: 'end', write: WRITE_END, outcome: 'done', reason: null, sentence: null }, [{ verb: 'end', input: { sessionId: SESSION_TALK, batch: false }, still: null }]],
    [
      'choose-changed',
      { verb: 'choose', write: WRITE_CHOOSE, outcome: 'refused', reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED },
      [{ verb: 'choose', input: { sessionId: SESSION_TALK, question: QUESTION_ID, mark: REPLY_MARK, marker: '2' }, still: true }]
    ],
    ['say-failed', { verb: 'say', write: WRITE_SAY, outcome: 'failed', reason: null, sentence: REPLY_FAILED }, [{ verb: 'say', input: { sessionId: SESSION_TALK, text: SAY_TEXT }, still: true }]],
    [
      'keys-done',
      { verb: 'keys', write: writeKeysId('text'), outcome: 'done', reason: null, sentence: null },
      [{ verb: 'keys', input: { sessionId: SESSION_TALK, keys: [{ t: KEYS_TEXT }, { k: 'BSpace' }], turn: KEYS_TURN, dialog: KEYS_MARK }, still: true }]
    ],
    ['end-malformed', { verb: 'end', write: '', outcome: 'refused', reason: 'malformed', sentence: POCKET_WRITE_SENTENCES?.unreadable }, []]
  ];
  const writeRows = typeof pocketWriteRouteIds === 'function' ? pocketWriteRouteIds() : null;
  if (writeRows === null) fail('the shipping routes.ts exports no pocketWriteRouteIds, so no answer can be told a write answer');
  for (const [name, want, handed] of wantWrites) {
    if (writeRows !== null && !writeRows.includes(routeOfAnswer(name))) fail(`answer ${name}: ${routeOfAnswer(name)} is not one of the shipping table's write rows`);
    const got = read(name);
    if (!same(got, want)) fail(`answer ${name}: the shipping write path answered ${brief(got)}, not ${brief(want)}`);
    const seen = writesSeen.get(name);
    if (!same(seen?.handed, handed)) fail(`answer ${name}: the recording verbs were handed ${JSON.stringify(seen?.handed)}, not ${JSON.stringify(handed)}`);
    if (seen?.acted !== (handed.length > 0)) fail(`answer ${name}: the shipping write path says it ${seen?.acted ? 'acted' : 'did not act'}`);
  }

  // PHASE 346: THE STARTS. Each answer is the shipping write path's, its six
  // fields in their order; the act was handed exactly the two ids the body
  // says, with every ask of the last check holding; the busy answer is a
  // second phone's while the first acted, and acted on nothing; and the body
  // that is not JSON reached no act and echoes no write id.
  try {
    JSON.parse(START_NOT_JSON());
    fail('answer start-malformed: its body is JSON, so it proves nothing about a body the door cannot read');
  } catch {
    // Not JSON, as it must be.
  }
  const startInput = { project: START_PROJECT, agent: 'claude' };
  const wantStarts = [
    ['start-done', { verb: 'start', write: WRITE_START, outcome: 'done', reason: null, sentence: null, session: START_SESSION }, [{ verb: 'start', input: startInput, still: true }], true],
    ['start-refused-project', { verb: 'start', write: WRITE_START, outcome: 'refused', reason: 'project', sentence: START_PROJECT_GONE, session: null }, [{ verb: 'start', input: startInput, still: true }], true],
    ['start-busy', { verb: 'start', write: WRITE_START, outcome: 'busy', reason: null, sentence: START_BUSY, session: null }, [{ verb: 'start', input: { project: START_PROJECT, agent: 'codex' }, still: true }], false],
    ['start-malformed', { verb: 'start', write: '', outcome: 'refused', reason: 'malformed', sentence: POCKET_WRITE_SENTENCES?.unreadable, session: null }, [], false]
  ];
  for (const [name, want, handed, acted] of wantStarts) {
    if (writeRows !== null && !writeRows.includes(routeOfAnswer(name))) fail(`answer ${name}: ${routeOfAnswer(name)} is not one of the shipping table's write rows`);
    const got = read(name);
    if (!same(got, want)) fail(`answer ${name}: the shipping write path answered ${brief(got)}, not ${brief(want)}`);
    if (got !== null && Object.keys(got).join() !== 'verb,write,outcome,reason,sentence,session') fail(`answer ${name}: its fields are ${Object.keys(got).join()}, not the six in their order`);
    const seen = writesSeen.get(name);
    if (!same(seen?.handed, handed)) fail(`answer ${name}: the recording start was handed ${JSON.stringify(seen?.handed)}, not ${JSON.stringify(handed)}`);
    if ((seen?.acted ?? false) !== acted) fail(`answer ${name}: the shipping write path says it ${seen?.acted ? 'acted' : 'did not act'}`);
  }

  // PHASE 348: REMOVE AND THE PASTE. Each answer is the shipping write
  // path's, its five fields in their order; the act was handed exactly what
  // the body says (Remove its session alone, the paste its text exactly and
  // the stamp it carried, with every ask of the last check holding); and a
  // body that is not JSON reached no act and echoes no write id.
  for (const body of [REMOVE_NOT_JSON(), PASTE_NOT_JSON()]) {
    try {
      JSON.parse(body);
      fail('answer remove-malformed or paste-malformed: its body is JSON, so it proves nothing about a body the door cannot read');
    } catch {
      // Not JSON, as it must be.
    }
  }
  const pasteInput = { sessionId: SESSION_TALK, text: PASTE_TEXT, turn: PASTE_TURN, dialog: PASTE_MARK };
  const wantPhoneWrites = [
    ['remove-done', { verb: 'remove', write: WRITE_REMOVE, outcome: 'done', reason: null, sentence: null }, [{ verb: 'remove', input: { sessionId: SESSION_ENDED }, still: null }], true],
    ['remove-refused', { verb: 'remove', write: WRITE_REMOVE, outcome: 'refused', reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED }, [{ verb: 'remove', input: { sessionId: SESSION_ENDED }, still: null }], true],
    ['remove-malformed', { verb: 'remove', write: '', outcome: 'refused', reason: 'malformed', sentence: POCKET_WRITE_SENTENCES?.unreadable }, [], false],
    ['paste-done', { verb: 'paste', write: WRITE_PASTE, outcome: 'done', reason: null, sentence: null }, [{ verb: 'paste', input: pasteInput, still: true }], true],
    ['paste-refused-machine', { verb: 'paste', write: WRITE_PASTE, outcome: 'refused', reason: 'machine', sentence: PASTE_THIS_MAC_ONLY }, [{ verb: 'paste', input: pasteInput, still: true }], true],
    ['paste-malformed', { verb: 'paste', write: '', outcome: 'refused', reason: 'malformed', sentence: POCKET_WRITE_SENTENCES?.unreadable }, [], false]
  ];
  for (const [name, want, handed, acted] of wantPhoneWrites) {
    if (writeRows !== null && !writeRows.includes(routeOfAnswer(name))) fail(`answer ${name}: ${routeOfAnswer(name)} is not one of the shipping table's write rows`);
    const got = read(name);
    if (!same(got, want)) fail(`answer ${name}: the shipping write path answered ${brief(got)}, not ${brief(want)}`);
    if (got !== null && Object.keys(got).join() !== 'verb,write,outcome,reason,sentence') fail(`answer ${name}: its fields are ${Object.keys(got).join()}, not the five in their order`);
    const seen = writesSeen.get(name);
    if (!same(seen?.handed, handed)) fail(`answer ${name}: the recording verb was handed ${JSON.stringify(seen?.handed)}, not ${JSON.stringify(handed)}`);
    if ((seen?.acted ?? false) !== acted) fail(`answer ${name}: the shipping write path says it ${seen?.acted ? 'acted' : 'did not act'}`);
  }
  // THE REMOVE OFFER: the exited session's answer from a door that serves
  // `remove` carries the Mac's own words, the shipping verdict passing; a
  // running session's carries none; and the launch door's answers, which
  // serve no `remove`, carry none.
  const ended = read('session-ended')?.session;
  const wantConfirm = removeSessionConfirm(sessions.find((s) => s.id === S.failed));
  if (!same(ended?.removeConfirm, { title: wantConfirm.title, body: wantConfirm.body, confirmLabel: wantConfirm.confirmLabel })) {
    fail(`answer session-ended: the shipping /v1/session answers ${JSON.stringify(ended?.removeConfirm)} as the exited session's removeConfirm, not the Mac's own removeSessionConfirm`);
  }
  if (ended?.end?.state !== 'none') fail('answer session-ended: an exited session is offered End');
  const live = await removeRoutes.session(S.talk);
  if (live?.session?.removeConfirm !== undefined) fail('the shipping /v1/session offers Remove on a running session');
  for (const name of ['session-talk', 'session-waiting']) {
    if ('removeConfirm' in (read(name)?.session ?? {})) fail(`answer ${name}: a door that serves no remove sent removeConfirm`);
  }
  // THE PASTE FLAG AND THE MARKS: copied by the routes exactly, and absent
  // from the launch door's screen (it serves no paste).
  const pasted = read('screen-paste')?.screen;
  if (pasted?.paste !== true || !same(pasted?.wraps, SCREEN_WRAPS)) fail(`answer screen-paste: the shipping routes.screen copied paste ${JSON.stringify(pasted?.paste)} and wraps ${JSON.stringify(pasted?.wraps)}, not true and ${JSON.stringify(SCREEN_WRAPS)}`);
  if ('paste' in (read('screen-sample')?.screen ?? {})) fail('answer screen-sample: a door that serves no paste sent paste');
  const marked = read('scrollback-wraps');
  if (!same(marked?.wraps, PAGE_WRAPS) || (marked?.rows ?? []).length !== SCROLLBACK_ASKED.count) fail(`answer scrollback-wraps: the shipping routes.scrollback copied wraps ${JSON.stringify(marked?.wraps)} over ${String((marked?.rows ?? []).length)} rows`);

  // PHASE 349: THE RENAME. Each answer is the shipping write path's over the
  // shipping verb, its six fields in their order and in its owners' own words;
  // the Mac's own rename was handed the session and the name TRIMMED, once, for
  // a done or a failed rename and for the first of the busy pair, and nothing
  // for a refusal or a body it could not read; every answer after the act is
  // marked acted; and a body that is not JSON echoes no write id.
  try {
    JSON.parse(RENAME_NOT_JSON());
    fail('answer rename-malformed: its body is JSON, so it proves nothing about a body the door cannot read');
  } catch {
    // Not JSON, as it must be.
  }
  const stored = RENAME_NAME.trim();
  const once = [{ sessionId: SESSION_TALK, name: stored }];
  const wantRenames = [
    ['rename-done', { verb: 'rename', write: WRITE_RENAME, outcome: 'done', reason: null, sentence: null, name: stored }, once, true],
    ['rename-failed', { verb: 'rename', write: WRITE_RENAME, outcome: 'failed', reason: null, sentence: RENAME_FAILED, name: null }, once, true],
    ['rename-busy', { verb: 'rename', write: WRITE_RENAME, outcome: 'busy', reason: null, sentence: POCKET_WRITE_SENTENCES?.busy, name: null }, [{ sessionId: SESSION_TALK, name: 'first press' }], false],
    ['rename-malformed', { verb: 'rename', write: '', outcome: 'refused', reason: 'malformed', sentence: POCKET_WRITE_SENTENCES?.unreadable, name: null }, [], false],
    ['rename-refused-name', { verb: 'rename', write: WRITE_RENAME, outcome: 'refused', reason: 'name', sentence: names349.SESSION_NAME_CHARACTER, name: null }, [], true],
    ['rename-refused-changed', { verb: 'rename', write: WRITE_RENAME, outcome: 'refused', reason: 'changed', sentence: LIFECYCLE_SESSION_CHANGED, name: null }, [], true],
    ['rename-refused-gone', { verb: 'rename', write: WRITE_RENAME, outcome: 'refused', reason: 'gone', sentence: SESSION_NOT_FOUND, name: null }, [], true],
    ['rename-refused-unreachable', { verb: 'rename', write: WRITE_RENAME, outcome: 'refused', reason: 'unreachable', sentence: RENAME_UNREACHABLE, name: null }, [], true]
  ];
  for (const [name, want, handed, acted] of wantRenames) {
    if (writeRows !== null && !writeRows.includes(routeOfAnswer(name))) fail(`answer ${name}: ${routeOfAnswer(name)} is not one of the shipping table's write rows`);
    if (typeof want.sentence === 'undefined' || (want.outcome !== 'done' && typeof want.sentence !== 'string')) fail(`answer ${name}: the sentence it should carry is not one of its owners' words`);
    const got = read(name);
    if (!same(got, want)) fail(`answer ${name}: the shipping write path answered ${brief(got)}, not ${brief(want)}`);
    if (got !== null && Object.keys(got).join() !== 'verb,write,outcome,reason,sentence,name') fail(`answer ${name}: its fields are ${Object.keys(got).join()}, not the six in their order`);
    // D21: a name exactly when done.
    if (got !== null && (got.outcome === 'done') !== (typeof got.name === 'string' && got.name.length > 0)) fail(`answer ${name}: it carries a name ${JSON.stringify(got.name)} with the outcome ${String(got.outcome)}; a name is a non-empty string exactly when done (D21)`);
    if (!same(renamesHanded.get(name), handed)) fail(`answer ${name}: the Mac's own rename was handed ${JSON.stringify(renamesHanded.get(name))}, not ${JSON.stringify(handed)}`);
    if ((writesSeen.get(name)?.acted ?? false) !== acted) fail(`answer ${name}: the shipping write path says it ${writesSeen.get(name)?.acted ? 'acted' : 'did not act'}`);
  }
  // The refused name is one the shipping rule refuses, in the words it says.
  if (names349.sessionNameRefusal?.(RENAME_REFUSED_NAME)?.reason !== 'character') fail('answer rename-refused-name: the shipping rule does not refuse its name as a character Tortie does not use');
  // THE OFFERS. Every row of the three carries `rename` exactly where the
  // shipping renameOfferOf passes it, the far ended session none (D3) and the
  // exited one on this Mac one; the Sessions answer carries `renames`; and no
  // answer composed by the launch door's facts carries either.
  const offerRows = [
    ...(read('blocked-rename')?.rows ?? []),
    ...(read('blocked-rename')?.others ?? []),
    ...(read('sessions-renames')?.rows ?? [])
  ];
  const rowOf349 = (id) => [...sessions, FAR_ENDED_ROW].find((s) => s.id === id);
  let offered = 0;
  let plain = 0;
  for (const row of offerRows) {
    const session = rowOf349(row.sessionId);
    const want = session !== undefined && pocketWrites.renameOfferOf?.(session) === true;
    if (('rename' in row) !== want || (want && row.rename !== true)) fail(`answer blocked-rename or sessions-renames: the row ${row.sessionId} carries rename ${JSON.stringify(row.rename)}, where the shipping renameOfferOf answers ${String(want)}`);
    if (want) offered += 1;
    else plain += 1;
  }
  const farInBlocked = [...(read('blocked-rename')?.rows ?? []), ...(read('blocked-rename')?.others ?? [])].some((r) => r.sessionId === S_FAR_ENDED);
  const farInSessions = (read('sessions-renames')?.rows ?? []).some((r) => r.sessionId === S_FAR_ENDED);
  if (!farInBlocked || !farInSessions) fail('answer blocked-rename or sessions-renames: the far ended session is not a row of both, so D3\'s refusal is drawn nowhere');
  if (offered === 0 || plain === 0) fail(`the offers hold ${String(offered)} offered and ${String(plain)} plain rows; both are needed, so a phone that drew Rename everywhere or nowhere is caught`);
  if (pocketWrites.renameOfferOf?.(rowOf349(S.failed)) !== true) fail('the shipping renameOfferOf offers no Rename on an ended session on this Mac, which the Mac\'s own Rename offers');
  if (read('session-rename')?.session?.rename !== true) fail('answer session-rename: the talking session\'s detail offers no Rename from a door that serves it');
  const renamesAnswer = read('sessions-renames');
  if (renamesAnswer?.renames !== true) fail('answer sessions-renames: the Sessions answer from a door that serves rename carries no renames');
  if (renamesAnswer !== null && Object.keys(renamesAnswer).at(-1) !== 'renames' && Object.keys(renamesAnswer).at(-1) !== 'start') fail('answer sessions-renames: renames is neither the last key nor before start');
  for (const name of Object.keys(answers).filter((n) => !/^(?:rename-|blocked-rename$|session-rename$|sessions-renames$)/.test(n))) {
    const json = answers[name]?.json ?? '';
    if (json.includes('"rename":') || json.includes('"renames":')) fail(`answer ${name}: an answer from a door that serves no rename carries rename or renames, so it moved`);
  }
}

// PHASE 381 (build/p381/SPEC.md D3, D8, D9): the answers to a phone that
// asked for the joins, read back against what their facts were chosen to
// produce, so a vector set that marked nothing, marked this Mac's own, offered
// End on another Mac's session or echoed no word is refused by name.
{
  const read = (name) => JSON.parse(answers[name]?.json ?? 'null');
  const same381 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const brief381 = (answer) => JSON.stringify(answer?.session === undefined ? answer : { sessionId: answer.session.sessionId, shared: answer.session.shared, end: answer.session.end, endConfirm: answer.session.endConfirm });
  const shared = read('sessions-shared');
  const blocked = read('blocked-shared');
  const page = read('session-shared');
  if (shared?.asked?.with !== 'shared' || Object.keys(shared?.asked ?? {}).at(-1) !== 'with') fail(`answer sessions-shared: its asked is ${JSON.stringify(shared?.asked)}, not the words with \`with: 'shared'\` last`);
  const ownIds = new Set(sessions.map((s) => s.id));
  const sharedRows = [...(shared?.rows ?? []), ...(blocked?.rows ?? []), ...(blocked?.others ?? [])];
  for (const row of sharedRows) {
    const level = LEVEL_381.get(row.sessionId);
    if (ownIds.has(row.sessionId) && 'shared' in row) fail(`answer sessions-shared or blocked-shared: this Mac's own ${row.sessionId} carries shared`);
    if (level !== undefined && (row.shared !== level || Object.keys(row).at(-1) !== 'shared')) fail(`answer sessions-shared or blocked-shared: ${row.sessionId} carries shared ${JSON.stringify(row.shared)}, not ${level} as its last key`);
    if (level !== undefined && row.end?.state !== 'none') fail(`answer sessions-shared or blocked-shared: another Mac's ${row.sessionId} is offered End (${JSON.stringify(row.end)})`);
    if (level !== undefined && 'rename' in row) fail(`answer sessions-shared or blocked-shared: another Mac's ${row.sessionId} is offered Rename`);
  }
  for (const id of LEVEL_381.keys()) {
    if (!(shared?.rows ?? []).some((r) => r.sessionId === id)) fail(`answer sessions-shared: ${id} is not listed`);
  }
  if (!(blocked?.rows ?? []).some((r) => r.sessionId === S_381_READ)) fail('answer blocked-shared: the waiting joined session is not among the rows that wait');
  const joinedGroups = (shared?.groups ?? []).filter((g) => 'shared' in g);
  if (joinedGroups.length !== 1 || joinedGroups[0].machine !== JOIN_381_FROM || joinedGroups[0].label !== JOIN_381_NAME) fail(`answer sessions-shared: the joined groups are ${JSON.stringify(joinedGroups)}, not one under ${JOIN_381_NAME} with ${JOIN_381_FROM}'s badge`);
  if (page?.session?.sessionId !== S_381_READ || page?.session?.shared !== 'read' || page?.session?.end?.state !== 'none' || page?.session?.endConfirm !== null) fail(`answer session-shared: the page is ${brief381(page)}, not the session read alone, marked read, offering no End`);
  if (!same381(Object.keys(read('blocked') ?? {}), Object.keys(blocked ?? {}))) fail('answer blocked-shared: its keys are not the plain list\'s');
}

// ---------------------------------------------------------------------------
// PHASE 349 (build/p349/SPEC.md D5, §4.3 step 1): the one name rule, read off
// the SHIPPING functions one code unit at a time
// ---------------------------------------------------------------------------

/**
 * D5'S LIST, SPELLED ONCE, which the scans below are held to: the trim is
 * ECMAScript's own (WhiteSpace and LineTerminator, 25 code points), and a name
 * holding a C0 control (TAB, LF and CR included), DEL, a C1 control, a bidi
 * embedding or override, a bidi isolate, or a line or paragraph separator is
 * refused at that unit; so is half of a surrogate pair. Inclusive ranges.
 */
const D5_TRIM = [[0x09, 0x0d], [0x20, 0x20], [0xa0, 0xa0], [0x1680, 0x1680], [0x2000, 0x200a], [0x2028, 0x2029], [0x202f, 0x202f], [0x205f, 0x205f], [0x3000, 0x3000], [0xfeff, 0xfeff]];
const D5_REFUSED = [[0x00, 0x1f], [0x7f, 0x7f], [0x80, 0x9f], [0x202a, 0x202e], [0x2066, 0x2069], [0x2028, 0x2029]];
const inRanges = (ranges, unit) => ranges.some(([lo, hi]) => unit >= lo && unit <= hi);
const unitsOfRanges = (ranges) => ranges.flatMap(([lo, hi]) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).sort((a, b) => a - b);
const isSurrogate = (unit) => unit >= 0xd800 && unit <= 0xdfff;
const unitsOf = (text) => Array.from({ length: text.length }, (_, i) => text.charCodeAt(i));
const textOfUnits = (units) => String.fromCharCode(...units);
/** D5 re-derived HERE over the units, never by calling the rule under test: the trim, then empty, long, character. */
function d5Verdict(units) {
  let lo = 0;
  let hi = units.length;
  while (lo < hi && inRanges(D5_TRIM, units[lo])) lo += 1;
  while (hi > lo && inRanges(D5_TRIM, units[hi - 1])) hi -= 1;
  const kept = units.slice(lo, hi);
  if (kept.length === 0) return { trimmed: kept, reason: 'empty' };
  if (kept.length > 120) return { trimmed: kept, reason: 'long' };
  for (let i = 0; i < kept.length; i += 1) {
    const u = kept[i];
    if (u >= 0xd800 && u <= 0xdbff) {
      const next = kept[i + 1];
      if (next !== undefined && next >= 0xdc00 && next <= 0xdfff) {
        i += 1;
        continue;
      }
      return { trimmed: kept, reason: 'character' };
    }
    if ((u >= 0xdc00 && u <= 0xdfff) || inRanges(D5_REFUSED, u)) return { trimmed: kept, reason: 'character' };
  }
  return { trimmed: kept, reason: null };
}
const names = (() => {
  const refusal = names349.sessionNameRefusal;
  const trim = names349.trimmedSessionName;
  const sentenceOf = {
    empty: names349.SESSION_NAME_EMPTY,
    long: names349.SESSION_NAME_TOO_LONG,
    character: names349.SESSION_NAME_CHARACTER
  };
  if (typeof refusal !== 'function' || typeof trim !== 'function' || names349.SESSION_NAME_MAX_UNITS !== 120) {
    fail('names: the shipping src/shared/session-names.ts exports no sessionNameRefusal or trimmedSessionName, or its bound is not 120 (D5)');
    return null;
  }
  for (const [reason, sentence] of Object.entries(sentenceOf)) if (typeof sentence !== 'string' || sentence === '') fail(`names: the shipping rule has no sentence for ${reason}`);
  // THE SCANS: every BMP code unit but the surrogates, one at a time, through
  // the SHIPPING trim (the unit alone, trimmed to nothing) and the SHIPPING
  // rule (the unit between two letters, refused as a character).
  const trimmed = [];
  const refused = [];
  for (let u = 0; u <= 0xffff; u += 1) {
    if (isSurrogate(u)) continue;
    const alone = String.fromCharCode(u);
    if (trim(alone) === '') trimmed.push(u);
    if (refusal(`a${alone}b`)?.reason === 'character') refused.push(u);
  }
  if (JSON.stringify(trimmed) !== JSON.stringify(unitsOfRanges(D5_TRIM))) fail(`names: the shipping trim takes ${String(trimmed.length)} units, not ECMAScript's 25 (${JSON.stringify(trimmed.slice(0, 30))})`);
  if (JSON.stringify(refused) !== JSON.stringify(unitsOfRanges(D5_REFUSED))) fail(`names: the shipping rule refuses ${String(refused.length)} units, not D5's 76 (${JSON.stringify(refused.slice(0, 80))})`);
  const ch = (u) => String.fromCharCode(u);
  const astral = String.fromCodePoint(0x1f600);
  const corpus = [
    // The trim: each unit it takes, at both ends of a name, which is then a name.
    ...trimmed.map((u) => [`U+${u.toString(16).toUpperCase().padStart(4, '0')} at both ends`, `${ch(u)}x${ch(u)}`]),
    // The rule: each unit it refuses, inside a name.
    ...refused.map((u) => [`U+${u.toString(16).toUpperCase().padStart(4, '0')} inside`, `a${ch(u)}b`]),
    // Empty, in every way the trim leaves nothing.
    ['the empty name', ''],
    ['one space', ' '],
    ['spaces only', '    '],
    ['TAB, LF and CR only', `${ch(9)}${ch(10)}${ch(13)}`],
    ['every unit the trim takes, together', trimmed.map(ch).join('')],
    ['a line and a paragraph separator alone', `${ch(0x2028)}${ch(0x2029)}`],
    // The bound, in units, after the trim; long is said before character.
    ['one letter', 'a'],
    ['one astral character', astral],
    ['120 units', 'a'.repeat(120)],
    ['121 units', 'a'.repeat(121)],
    ['120 units padded by two spaces at each end', `  ${'a'.repeat(120)}  `],
    ['121 units padded by two spaces at each end', `  ${'a'.repeat(121)}  `],
    ['60 astral characters, 120 units', astral.repeat(60)],
    ['61 astral characters, 122 units', astral.repeat(61)],
    ['118 letters and an astral character, 120 units', `${'a'.repeat(118)}${astral}`],
    ['121 refused units, long before character', ch(1).repeat(121)],
    ['120 refused units', ch(1).repeat(120)],
    // What passes: letters of every script, marks, joins and what tmux reads.
    ['a valid pair inside', `a${astral}b`],
    ['a family joined by ZWJ', `${String.fromCodePoint(0x1f468, 0x200d, 0x1f469, 0x200d, 0x1f467, 0x200d, 0x1f466)} fam`],
    ['a combining acute', `e${ch(0x301)}`],
    ['a tower of 50 combining marks', `a${ch(0x301).repeat(50)}`],
    ['Hebrew letters', `${ch(0x5e9)}${ch(0x5dc)}${ch(0x5d5)}${ch(0x5dd)}`],
    ['Arabic letters', `${ch(0x645)}${ch(0x631)}${ch(0x62d)}${ch(0x628)}${ch(0x627)}`],
    ['CJK', `${ch(0x65e5)}${ch(0x672c)}${ch(0x8a9e)}`],
    ['a quote and a slash', 'fix "auth" / build'],
    ['an apostrophe', 'it\'s'],
    ['a tmux format', '#{session_id}'],
    ['a tmux job', '#(touch EVIL)'],
    ['a final semicolon', 'x;'],
    ['a leading dash', '-x'],
    ['a dollar', '$HOME x'],
    ['a backslash', 'a\\b'],
    ['a strftime word', '%Y'],
    ['the control session’s name', 'gmux-control'],
    ['a name another session holds', 'claude-3'],
    // The edges of D5's ranges, and the marks D5 does not name.
    ['U+2027 inside, below the embeddings', `a${ch(0x2027)}b`],
    ['U+2065 inside, below the isolates', `a${ch(0x2065)}b`],
    ['U+206A inside, above the isolates', `a${ch(0x206a)}b`],
    ['U+007E inside, below DEL', `a${ch(0x7e)}b`],
    ['U+00A1 inside, above C1', `a${ch(0xa1)}b`],
    ['U+00A0 inside', `a${ch(0xa0)}b`],
    ['U+202F inside', `a${ch(0x202f)}b`],
    ['U+3000 inside', `a${ch(0x3000)}b`],
    ['U+FEFF inside', `a${ch(0xfeff)}b`],
    ['U+200B inside', `a${ch(0x200b)}b`],
    ['U+200E inside', `a${ch(0x200e)}b`],
    ['U+200F inside', `a${ch(0x200f)}b`],
    ['U+061C inside', `a${ch(0x61c)}b`],
    ['U+2028 at the start, trimmed', `${ch(0x2028)}ab`],
    ['U+2029 at the end, trimmed', `ab${ch(0x2029)}`],
    // Half of a pair: the six names only the Mac can hold.
    ['a lone high surrogate inside', `a${ch(0xd800)}b`],
    ['a lone low surrogate inside', `a${ch(0xdc00)}b`],
    ['a high surrogate at the end', `ab${ch(0xdbff)}`],
    ['a low surrogate at the start', `${ch(0xdfff)}ab`],
    ['a pair written low first', `a${ch(0xde00)}${ch(0xd83d)}b`],
    ['a high surrogate before a whole pair', `a${ch(0xd800)}${astral}b`]
  ];
  const rows = [];
  for (const [what, text] of corpus) {
    const units = unitsOf(text);
    const shipped = refusal(text);
    const reason = shipped === null ? null : shipped?.reason;
    const trimmedUnits = unitsOf(trim(text));
    const d5 = d5Verdict(units);
    if (reason !== d5.reason) fail(`names: the shipping rule answers ${JSON.stringify(reason)} for ${what}, where D5 answers ${JSON.stringify(d5.reason)}`);
    if (JSON.stringify(trimmedUnits) !== JSON.stringify(d5.trimmed)) fail(`names: the shipping trim leaves ${JSON.stringify(trimmedUnits.slice(0, 12))} of ${what}, where D5 leaves ${JSON.stringify(d5.trimmed.slice(0, 12))}`);
    if (reason !== null && shipped?.sentence !== sentenceOf[reason]) fail(`names: the shipping rule says ${JSON.stringify(shipped?.sentence)} for ${what}, not its sentence for ${reason}`);
    // Only the Mac can hold a name no Swift string holds: decided by Node, not by the rule.
    const macOnly = !text.isWellFormed();
    rows.push({ what, text: macOnly ? null : text, units, macOnly, trimmedUnits, reason, sentence: reason === null ? null : sentenceOf[reason] });
  }
  // What the phone's test needs of the rows, so a thinner corpus is refused by name.
  const has = (pred) => rows.some(pred);
  const needs = [
    ['every reason', ['empty', 'long', 'character', null].every((r) => has((row) => row.reason === r))],
    ['both sides of the bound', has((row) => row.reason === null && row.trimmedUnits.length === 120) && has((row) => row.reason === 'long' && row.trimmedUnits.length === 121)],
    ['an astral name at the bound and past it', has((row) => row.what.startsWith('60 astral') && row.reason === null) && has((row) => row.what.startsWith('61 astral') && row.reason === 'long')],
    ['long said before character', has((row) => row.what.startsWith('121 refused units') && row.reason === 'long')],
    ['every unit the trim takes', trimmed.every((u) => has((row) => row.units[0] === u && row.units.at(-1) === u && row.reason === null))],
    ['every unit the rule refuses', refused.every((u) => has((row) => row.units.length === 3 && row.units[1] === u && row.reason === 'character'))],
    ['the six names only the Mac can hold', rows.filter((row) => row.macOnly).length === 6 && rows.filter((row) => row.macOnly).every((row) => row.reason === 'character' && row.text === null)],
    ['a text exactly where a Swift string holds one', rows.every((row) => (row.text === null) === row.macOnly && (row.text === null || JSON.stringify(unitsOf(row.text)) === JSON.stringify(row.units)))]
  ];
  for (const [what, held] of needs) if (!held) fail(`names: the rows do not hold ${what}`);
  if (rows.length !== 157) fail(`names: the corpus holds ${String(rows.length)} names; it holds 157 (25 trimmed, 76 refused and 56 more)`);
  return {
    about: 'The one name rule (build/p349/SPEC.md D5), read off the shipping src/shared/session-names.ts one code unit at a time. `text` is null where no Swift string can hold the name.',
    maxUnits: names349.SESSION_NAME_MAX_UNITS,
    trimmed,
    refused,
    rows
  };
})();

// ---------------------------------------------------------------------------
// Phase 314's alerts, and the tap each one is (Phase 316.5)
// ---------------------------------------------------------------------------

const blockedNow = await routes.blocked();
const waitingRow = blockedNow?.rows?.[0];
const otherRow = blockedNow?.others?.[0];
if (waitingRow === undefined || otherRow === undefined) fail('alerts: the shipping /v1/blocked answer has no waiting row and other row to compose from');
const alertShapes = [
  { name: 'single', plan: () => composeAlert({ announce: [waitingRow], blockedCount: 1 }), session: waitingRow?.sessionId ?? null },
  { name: 'count', plan: () => composeAlert({ announce: [waitingRow, otherRow], blockedCount: 2 }), session: null },
  { name: 'badge', plan: () => composeBadge(0), session: null }
];
const alerts = alertShapes.map((shape) => {
  const plan = shape.plan();
  if (plan.kind !== shape.name) fail(`alerts ${shape.name}: the shipping composer made a ${plan.kind} alert`);
  const tortie = JSON.parse(plan.payload).tortie;
  if (shape.name === 'single' && (tortie?.v !== 1 || tortie?.session !== shape.session)) fail('alerts single: the payload does not name its row\'s session as tortie.session');
  if (shape.name !== 'single' && tortie?.session !== undefined) fail(`alerts ${shape.name}: the payload names a session`);
  return { name: shape.name, payload: plan.payload, tap: shape.session === null ? { kind: 'list' } : { kind: 'session', session: shape.session } };
});

// ---------------------------------------------------------------------------
// Written or compared
// ---------------------------------------------------------------------------

const vectors = {
  about:
    'Written by build/p316/vectors.mjs from the shipping TypeScript. Test keys from public seeds; they pair with nothing. The public name, the tailnet and the program path are made up.',
  keys,
  identity: identityVectors,
  requests,
  tampered,
  writeTampered,
  replyTampered,
  keysTampered,
  scrollbackTampered,
  pins,
  client,
  seal,
  pushSeal,
  qr,
  pairAnswers,
  answers,
  alerts,
  // PHASE 349: the one name rule, read off the shipping functions.
  names
};
const text = `${JSON.stringify(vectors, null, 2)}\n`;

if (CHECK) {
  if (recorded === null) {
    fail(`${OUT} is missing or is not JSON; run node build/p316/vectors.mjs`);
  } else {
    const had = `${JSON.stringify(recorded, null, 2)}\n`;
    const onDisk = readFileSync(OUT, 'utf8');
    if (onDisk !== had) fail('the committed file is not in the form this script writes');
    for (const key of Object.keys(vectors)) {
      if (JSON.stringify(recorded[key]) !== JSON.stringify(vectors[key])) {
        fail(`"${key}" differs from what the shipping TypeScript produces now`);
      }
    }
    for (const key of Object.keys(recorded)) {
      if (!(key in vectors)) fail(`"${key}" is in the committed file and this script writes no such section`);
    }
  }
}

if (problems.length > 0) {
  process.stdout.write(`${TAG} FAIL, ${String(problems.length)}:\n`);
  for (const p of problems) process.stdout.write(`  - ${p}\n`);
  process.exit(1);
}

// PHASE 333.11: the answers counted by the routes they answer, and how many
// of them answer a write, by the shipping table's own write rows.
const answerNames = Object.keys(answers);
const writeRouteIds = typeof pocketWriteRouteIds === 'function' ? pocketWriteRouteIds() : [];
const answeredRoutes = new Set(answerNames.map(routeOfAnswer)).size;
const writeAnswers = answerNames.filter((name) => writeRouteIds.includes(routeOfAnswer(name))).length;
const counts =
  `${String(requests.length)} signed requests, ${String(requests.filter((r) => r.method === 'POST' && r.target !== '/pair').length)} of them writes (and 2 tampered targets, 3 tampered write bodies), ${String(pins.length)} pins, 1 client certificate, 3 seals (1 with an alert address), ` +
  `${String(qr.length)} QR payloads, ${String(Object.keys(pairAnswers).length)} /pair answers, ${String(answerNames.length)} answers to ${String(answeredRoutes)} routes (${String(writeAnswers)} of them to writes), ${String(alerts.length)} alerts, ${String(names?.rows.length ?? 0)} names (${String(names?.rows.filter((r) => r.macOnly).length ?? 0)} only the Mac can hold)`;
if (CHECK) {
  process.stdout.write(`${TAG} PASS: ios/TortieTests/Fixtures/vectors.json is what the shipping TypeScript produces: ${counts}.\n`);
} else {
  writeFileSync(OUT, text, 'utf8');
  process.stdout.write(`${TAG} wrote ios/TortieTests/Fixtures/vectors.json: ${counts}.\n`);
}
